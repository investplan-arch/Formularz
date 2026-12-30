"""Wspólna kontrola wszystkiego, co wychodzi do ludzi: mail, Messenger, komentarz, załącznik.

Opis całego systemu: .claude/skills/kapitalownia-asystent/system_kontroli.md
"""
import base64
import hashlib
import io
import json
import re
import shutil
import subprocess
import zipfile
from datetime import datetime
from pathlib import Path
from xml.etree import ElementTree as ET

import fakty_lib as fl

SKILL = fl.REPO / ".claude/skills/kapitalownia-asystent"
BLEDY = SKILL / "bledy.json"
CACHE = Path.home() / ".cache" / "kapitalownia"
KONTROLE = CACHE / "kontrole.jsonl"
MAILE = CACHE / "maile_sprawdzone.jsonl"
W = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"
IBAN = re.compile(r"(?<!\d)(?:PL ?)?(\d{2}(?:[  -]?\d{4}){6})(?!\d)")
DOKUMENT = re.compile(r"wersja|wniosek|oferta|biznesplan|splot|nowefio|proo", re.I)
FAKTURA = re.compile(r"faktur|(^|[^a-z])fv([^a-z]|$)", re.I)


def powtorki(tekst):
    """Pomyłki z rejestru, które wróciły w tekście."""
    wynik = []
    for b in json.loads(BLEDY.read_text())["bledy"]:
        for m in re.finditer(b["wzor"], tekst or "", re.I | re.M):
            pocz = max((tekst or "").rfind(z, 0, m.start()) for z in (".", "\n")) + 1
            kon = min([i for i in ((tekst or "").find(z, m.end()) for z in (".", "\n")) if i >= 0] or [len(tekst)])
            if b.get("chyba_ze") and re.search(b["chyba_ze"], tekst[pocz:kon], re.I):
                continue
            wynik.append(f"powtórka pomyłki „{b['id']}” („{m.group(0).strip()[:80]}”). Poprawnie: {b['poprawnie']}")
            break
    return wynik


def tekst_docx(dane):
    korzen = ET.fromstring(zipfile.ZipFile(io.BytesIO(dane)).read("word/document.xml"))
    return "\n".join("".join(t.text or "" for t in p.iter(W + "t")) for p in korzen.iter(W + "p"))


def tekst_pdf(dane):
    if not shutil.which("pdftotext"):
        return None
    w = subprocess.run(["pdftotext", "-layout", "-", "-"], input=dane, capture_output=True, timeout=60)
    return w.stdout.decode("utf-8", "ignore") if w.returncode == 0 else None


def odczytaj(zal):
    """(nazwa, sha256, tekst albo None) załącznika z wywołania Gmaila."""
    nazwa, tresc = zal.get("filename") or "", zal.get("content") or ""
    m = re.match(r"sha256:([0-9a-f]{64}):(.+)$", tresc, re.S)
    dane = Path(m.group(2)).read_bytes() if m else base64.b64decode(tresc)
    if m and hashlib.sha256(dane).hexdigest() != m.group(1):
        raise ValueError(f"plik {m.group(2)} zmienił się od czasu policzenia skrótu")
    nazwa = nazwa or (Path(m.group(2)).name if m else "bez nazwy")
    tekst = None
    if dane[:2] == b"PK" and nazwa.lower().endswith(".docx"):
        tekst = tekst_docx(dane)
    elif dane[:4] == b"%PDF":
        tekst = tekst_pdf(dane)
    return nazwa, hashlib.sha256(dane).hexdigest(), tekst


def ma_konto(tekst):
    for m in IBAN.finditer(tekst or ""):
        c = re.sub(r"\D", "", m.group(1))
        if int(c[2:] + "2521" + c[:2]) % 97 == 1:
            return True
    return False


def oplacona(tekst):
    """Faktura zapłacona w całości: jest wpłata, a do zapłaty zostało zero. Numer konta jest wtedy zbędny."""
    t = re.sub(r"\s+", " ", tekst or "")
    zostalo = re.findall(r"Do zapłaty:? (\d[\d ]*,\d\d)", t, re.I)
    return bool(zostalo) and all(re.fullmatch(r"0,00", z) for z in zostalo) and bool(re.search(r"Kwota opłacona:? [1-9]", t, re.I))


def zla_wersja(nazwa, tekst):
    """Wersja w nazwie pliku musi być tą samą, która stoi na początku dokumentu."""
    n = re.search(r"wersja[_ -]*(?:robocza[_ -]*)?(\d+)", nazwa, re.I)
    w = re.search(r"wersja\s+(?:robocza\s+)?(\d+)", (tekst or "")[:800], re.I)
    return bool(n and w and n.group(1) != w.group(1))


def skontrolowany(sha):
    try:
        return any(json.loads(l)["sha256"] == sha for l in KONTROLE.read_text().splitlines())
    except Exception:
        return False


def bez_cytatu(tekst):
    """Nasza treść bez cytowanej historii wątku."""
    return re.split(r"\n\s*(?:On .{5,80} wrote:|W dniu .{5,120} napisał|From: |Od: |-{3,} ?Original)", tekst or "")[0]


def mail(adresy, temat, tresc, zalaczniki):
    b, teksty = [], []
    nasza = bez_cytatu(tresc)
    for z in zalaczniki or []:
        if z.get("inline"):
            continue
        try:
            nazwa, sha, tekst = odczytaj(z)
        except Exception as e:
            b.append(f"załącznika „{z.get('filename')}” nie da się odczytać ({e})")
            continue
        if FAKTURA.search(nazwa):
            if tekst is None:
                b.append(f"faktury „{nazwa}” nie da się odczytać, sprawdź ją ręcznie")
            elif not ma_konto(tekst) and not oplacona(tekst):
                b.append(f"na fakturze „{nazwa}” nie ma poprawnego numeru konta")
        elif nazwa.lower().endswith(".docx") and DOKUMENT.search(nazwa) and "umowa" not in nazwa.lower():
            if zla_wersja(nazwa, tekst):
                b.append(f"numer wersji w nazwie „{nazwa}” jest inny niż w środku dokumentu")
            if not skontrolowany(sha):
                b.append(f"dokument „{nazwa}” nie przeszedł kontroli. Uruchom: python3 narzedzia/kontrola_wniosku.py "
                         "wniosek.md wniosek.docx --zrodla zrodla.md --ocena ocena.md")
        if tekst:
            # W tabelach budżetu kwoty stoją bez „zł”, dlatego gołe liczby też się liczą.
            gole = {re.sub(r"\s", "", n) for n in re.findall(r"(?<![\d,.])\d{1,3}(?:[  ]\d{3})+(?!\d)|(?<![\d,.])\d{3,}(?![\d,])", tekst)}
            teksty += [tekst, " ; ".join(f"{n} zł ; {n} euro" for n in gole)]
            b += [f"w załączniku „{nazwa}”: {p}" for p in powtorki(tekst)]
    if re.search(r"w załącznik\w+|załącza(m|my)", nasza, re.I) and not zalaczniki:
        b.append("mail zapowiada załącznik, a żadnego nie ma")
    b += powtorki(nasza)
    if "—" in nasza or "–" in nasza:
        b.append("długi myślnik albo półpauza")
    if re.search(r"\[DO POTWIERDZENIA", nasza):
        b.append("w treści maila jest znacznik [DO POTWIERDZENIA], zamień go na zwykłe pytanie")
    # Liczby z załącznika, który przeszedł kontrolę, są źródłem dla maila. Dzięki temu
    # kwota w mailu inna niż we wniosku zostaje zatrzymana.
    klucze = [a.lower() for a in adresy]
    braki = fl.sprawdz(nasza, klucze, teksty, kontekst=f"{temat}\n{nasza}")
    if braki:
        b.append("FAKTY BEZ ŹRÓDŁA: " + "; ".join(braki) + ". Sprawdź je w regulaminie, w oficjalnym ogłoszeniu albo w mailu "
                 "klienta i zapisz: python3 narzedzia/fakt.py dodaj --mail ADRES --tekst \"…\" --zrodlo <URL | plik:linia | "
                 "poczta:ID wiadomości>. Czego nie da się sprawdzić, usuń")
    return b


def skrot(adresy, temat, tresc):
    return hashlib.sha256("\n".join([*sorted(a.lower() for a in adresy), temat or "", bez_cytatu(tresc).strip()]).encode()).hexdigest()


def zapisz(plik, wpis):
    plik.parent.mkdir(parents=True, exist_ok=True)
    with plik.open("a") as f:
        f.write(json.dumps({**wpis, "czas": datetime.now().isoformat(timespec="seconds")}, ensure_ascii=False) + "\n")
