#!/usr/bin/env python3
"""Bramka przed wysłaniem wniosku. Bez zaliczonej kontroli hook nie wypuści maila z tym plikiem docx.

    python3 narzedzia/kontrola_wniosku.py wniosek.md wniosek.docx --zrodla zrodla.md --ocena ocena.md [--koncowa]

--zrodla   lista faktów z wniosku (dane klienta, statystyki, przepisy), po jednym w wierszu ze źródłem
--ocena    ślepa ocena eksperta tej wersji albo poprzedniej (poprawki po ocenie są dozwolone)
--robocza  wczesna wersja bez pliku md i bez oceny: python3 … --robocza plik.docx --zrodla zrodla.md
           (nazwa pliku musi mieć słowo „robocza”, takiej wersji klient nie składa)
--koncowa  wersja do złożenia, nie może mieć żadnego [DO POTWIERDZENIA]

Skrypt sprawdza rachunki, limity znaków, zgodność docx z md, numery wersji, źródła liczb i rejestr
pomyłek. Nie zastępuje czytania według kontrola_wnioskow.md.
"""
import argparse
import hashlib
import re
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import fakty_lib as fl  # noqa: E402
import kontrola_lib as kl  # noqa: E402

POLE = re.compile(r"<!-- pole:([^:]+):(\d+) -->\n(.*?)\n<!-- /pole -->(?:\n\*Liczba znaków: (\d+))?", re.S)


def gole(t):
    return re.sub(r"[\W_]+", "", t).lower()


def liczba(k):
    k = re.sub(r"[*\s  ]", "", k).replace(",", ".")
    return float(k) if re.fullmatch(r"\d+(\.\d+)?", k) else None


def rachunki(md):
    """Wiersze budżetu: ilość × stawka = kwota (tabele z kolumnami ilość, koszt jednostkowy, kwota)."""
    b, kol = [], None
    for nr, l in enumerate(md.splitlines(), 1):
        if not l.startswith("|"):
            kol = None
            continue
        c = [x.strip() for x in l.strip().strip("|").split("|")]
        if kol is None:
            n = [x.lower() for x in c]
            i = next((k for k, x in enumerate(n) if re.match(r"(ilość|liczba jedn)", x)), -1)
            s = next((k for k, x in enumerate(n) if re.search(r"jedn(ostkow|\.)", x) and re.search(r"koszt|cena|stawka", x)), -1)
            w = next((k for k, x in enumerate(n) if k > s and re.match(r"(kwota|wartość|razem|koszt cał)", x)), -1)
            kol = (i, s, w) if min(i, s, w) >= 0 else ()
            continue
        if kol and len(c) > max(kol):
            i, s, w = (liczba(c[k]) for k in kol)
            if None not in (i, s, w) and abs(i * s - w) > 0.01:
                b.append(f"wiersz {nr}: {c[kol[0]]} × {c[kol[1]]} to nie {c[kol[2]]}")
    return b


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("md", nargs="?")
    ap.add_argument("docx")
    ap.add_argument("--zrodla", required=True)
    ap.add_argument("--ocena")
    ap.add_argument("--robocza", action="store_true")
    ap.add_argument("--koncowa", action="store_true")
    a = ap.parse_args()
    if not a.robocza and not (a.md and a.ocena):
        ap.error("wersja dla klienta wymaga pliku md i oceny eksperta (--ocena)")
    dane = Path(a.docx).read_bytes()
    docx, b = kl.tekst_docx(dane), []
    md = docx if a.robocza else Path(a.md).read_text()
    if a.robocza and ("robocza" not in Path(a.docx).name.lower() or a.koncowa):
        b.append("tryb --robocza jest tylko dla plików ze słowem „robocza” w nazwie")

    if not a.robocza:
        b += rachunki(md)
        sumy = subprocess.run([sys.executable, str(Path(__file__).with_name("sumy_budzetu.py")), a.md], capture_output=True, text=True)
        b += ["suma w tabeli:" + l for l in sumy.stdout.splitlines()[1:]] + ([sumy.stderr[-200:]] if sumy.returncode else [])

    pola = POLE.findall(md)
    if not pola and not a.robocza:
        b.append("brak znaczników pól z limitami (<!-- pole:NAZWA:LIMIT -->), nie da się sprawdzić długości")
    calosc = gole(docx)
    for nazwa, limit, tresc, wpisane in pola:
        n = len(tresc.replace("**", ""))
        if n > int(limit):
            b.append(f"pole {nazwa}: {n} znaków, limit {limit}")
        if wpisane and int(wpisane) != n:
            b.append(f"pole {nazwa}: licznik mówi {wpisane}, a jest {n}")
        for akapit in tresc.split("\n"):
            if len(gole(akapit)) > 30 and gole(akapit) not in calosc:
                b.append(f"pole {nazwa}: docx ma inną treść niż md („{akapit[:50]}”), zbuduj go od nowa")
                break
    if kl.zla_wersja(Path(a.docx).name, docx):
        b.append("numer wersji w nazwie pliku jest inny niż w dokumencie")
    if not a.robocza and re.search("[–—]", md):
        b.append("długi myślnik albo półpauza w treści")
    b += kl.powtorki(docx)

    zrodla = Path(a.zrodla).read_text()
    for nr, l in enumerate(zrodla.splitlines(), 1):
        if fl.tokeny(l) and not re.search(r"https?://|poczta:|messenger:|regulaminy/|KRS|statut|własne wyliczenie", l, re.I):
            b.append(f"źródła, wiersz {nr}: liczba bez wskazania źródła")
    # Statystyki z opisów pól muszą być na liście źródeł. Budżet sprawdzają rachunki wyżej.
    opisy = "\n".join(t for _, _, t, _ in pola) if pola else docx
    brak = sorted(x for x in fl.tokeny(opisy) - fl.tokeny(zrodla) if x.endswith((" %", " tys", " mln", " tys zł", " mln zł")))
    if brak:
        b.append("statystyki spoza listy źródeł: " + ", ".join(brak))

    ocena = "" if a.robocza else Path(a.ocena).read_text()
    wer, oc = re.search(r"wersja[_ ]*(?:robocza[_ ]*)?(\d+)", Path(a.docx).name, re.I), re.search(r"wersj\w+\s+(\d+)", ocena, re.I)
    if a.robocza:
        pass
    elif len(ocena) < 1500 or not re.search(r"\d+\s*/\s*\d+", ocena):
        b.append("ocena eksperta jest pusta albo bez punktów")
    elif wer and (not oc or not int(wer.group(1)) - 1 <= int(oc.group(1)) <= int(wer.group(1))):
        b.append("ocena eksperta dotyczy innej wersji niż ta albo poprzednia")

    dp = md.count("[DO POTWIERDZENIA")
    if a.koncowa and dp:
        b.append(f"wersja końcowa ma {dp} miejsc [DO POTWIERDZENIA]")
    if b:
        print("NIE PRZESZŁO:\n- " + "\n- ".join(b))
        return 1
    kl.zapisz(kl.KONTROLE, {"sha256": hashlib.sha256(dane).hexdigest(), "plik": Path(a.docx).name, "koncowa": a.koncowa})
    print(f"PRZESZŁO: {Path(a.docx).name}, pól z limitem {len(pola)}, do potwierdzenia przez klienta {dp}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
