#!/usr/bin/env python3
"""Umowa SPLOT 2.0 dla organizacji albo Wsparcie w starcie dla osoby fizycznej (--program wws) (wysyłana tylko na prośbę klienta, właściciel 3.11.2026).

Programy Ministra Kultury 2027 (właściciel 16.12.2026, umowa idzie zawsze po zgodzie na cenę):
    WYKONAWCA="Imię Nazwisko" python3 narzedzia/umowa.py --program mkidn --wariant firma --nazwa-programu "Gry wideo" --krs 0000000000 --out ~/umowa.docx
    WYKONAWCA="Imię Nazwisko" python3 narzedzia/umowa.py --program mkidn --wariant ngo --nazwa-programu "Edukacja kulturalna" --operator "Narodowe Centrum Kultury" --krs ... --out ...
    (JDG: --jdg --zamawiajacy "Janem Kowalskim prowadzącym działalność gospodarczą pod firmą ..., NIP ...")

    WYKONAWCA="Imię Nazwisko" python3 narzedzia/umowa.py --krs 0001259532 --out ~/umowa.docx
    WYKONAWCA="Imię Nazwisko" python3 narzedzia/umowa.py --zamawiajacy "Fundacją X z siedzibą w ..., KRS ..." --out ...

Dane organizacji pobiera z KRS (API Ministerstwa Sprawiedliwości) po numerze KRS.
Imię i nazwisko właściciela podaje się w zmiennej WYKONAWCA, nie zapisuje w repozytorium.
Wynik to mały plik .docx (pandoc), który mieści się jako załącznik w Gmailu.
"""
import argparse, io, json, os, subprocess, sys, tempfile, urllib.request, zipfile
from pathlib import Path

SZABLONY = Path(__file__).resolve().parent / "szablony"


def z_krs(krs):
    url = f"https://api-krs.ms.gov.pl/api/krs/OdpisAktualny/{krs.zfill(10)}?rejestr=S&format=json"
    try:
        d = json.load(urllib.request.urlopen(url, timeout=30))
    except Exception:
        url = url.replace("rejestr=S", "rejestr=P")
        d = json.load(urllib.request.urlopen(url, timeout=30))
    dz1 = d["odpis"]["dane"]["dzial1"]
    slowa = dz1["danePodmiotu"]["nazwa"].replace('"', "").replace("„", "").replace("”", "").title().split()
    male = {"I", "W", "Na", "Dla", "Oraz", "Z", "Ze", "Do", "Od", "Im.", "Imienia"}
    nazwa = " ".join(w.lower() if k and w in male else w for k, w in enumerate(slowa))
    nazwa = nazwa.replace("Fundacja", "Fundacją", 1).replace("Stowarzyszenie", "Stowarzyszeniem", 1)
    ident = dz1["danePodmiotu"].get("identyfikatory", {})
    adr = dz1["siedzibaIAdres"]["adres"]
    adres = f"ul. {adr.get('ulica', '').title().replace('Ul. ', '')} {adr.get('nrDomu', '')}{'/' + adr['nrLokalu'] if adr.get('nrLokalu') else ''}, {adr.get('kodPocztowy', '')} {adr.get('miejscowosc', '').title()}"
    czesci = [f"{nazwa} z siedzibą pod adresem {adres}",
              f"wpisaną do Krajowego Rejestru Sądowego pod numerem KRS {krs.zfill(10)}"]
    if ident.get("nip"): czesci.append(f"NIP {ident['nip']}")
    if ident.get("regon"): czesci.append(f"REGON {ident['regon'][:9]}")
    return ", ".join(czesci)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--krs"); ap.add_argument("--zamawiajacy"); ap.add_argument("--out", required=True)
    ap.add_argument("--program", default="splot", choices=["splot", "wws", "proo", "niw", "mkidn"], help="szablon umowy: splot, wws (Wsparcie w starcie, osoba fizyczna), proo (PROO 1a), niw albo mkidn (Programy Ministra Kultury 2027)")
    ap.add_argument("--start", default="2250 zł", help="proo: kwota pierwszej części, np. \"1500 zł\"")
    ap.add_argument("--przedmiot", default="", help="niw: lista wniosków (markdown)")
    ap.add_argument("--wynagrodzenie", default="", help="niw: kwoty (markdown)")
    ap.add_argument("--sciezka", default="ścieżka 2", help="proo: ścieżka, np. \"ścieżka 2\"")
    ap.add_argument("--wariant", choices=["firma", "ngo"], default="firma", help="mkidn: firma (3500 zł netto + 3% netto) albo ngo (1500 zł netto + 2,5% netto), właściciel 16.12.2026")
    ap.add_argument("--nazwa-programu", default="", help="mkidn: nazwa programu, np. \"Gry wideo\"")
    ap.add_argument("--operator", default="", help="mkidn: instytucja zarządzająca programem; dla Gry wideo, Moda, Design, Nowe media domyślnie IPK")
    ap.add_argument("--kwoty", choices=["netto", "brutto"], help="mkidn: domyślnie netto (właściciel 16.12.2026)")
    ap.add_argument("--procent", help="mkidn: nadpisuje część procentową, np. \"3% netto\" (gdy start jest brutto, a procent netto)")
    ap.add_argument("--zdanie-kwoty", dest="zdanie_kwoty", help="mkidn: nadpisuje zdanie o netto/brutto w umowie")
    ap.add_argument("--jdg", action="store_true", help="mkidn: zamawiający to osoba prowadząca jednoosobową działalność (bez reprezentacji)")
    a = ap.parse_args()
    wyk = os.environ.get("WYKONAWCA")
    if not wyk:
        print("Ustaw WYKONAWCA (imię i nazwisko właściciela w narzędniku).", file=sys.stderr); return 1
    zam = a.zamawiajacy or (z_krs(a.krs) if a.krs else None)
    if not zam:
        print("Podaj --krs albo --zamawiajacy.", file=sys.stderr); return 1
    mk = {}
    if a.program == "mkidn":
        kreatywne = {"gry wideo": "Gry wideo", "moda": "Moda", "design": "Design", "nowe media": "Nowe media"}
        prog = a.nazwa_programu.strip()
        if not prog:
            print("Podaj --nazwa-programu, np. \"Gry wideo\".", file=sys.stderr); return 1
        ipk = prog.lower().rstrip(".") in kreatywne
        operator = a.operator or ("Instytut Przemysłów Kreatywnych z siedzibą w Warszawie" if ipk else "")
        if not operator:
            print("Podaj --operator (instytucja zarządzająca tym programem, ze specyfikacji programu).", file=sys.stderr); return 1
        if a.wariant == "firma":
            start, procent, kwoty = a.start if a.start != "2250 zł" else "3500 zł netto", "3% netto", a.kwoty or "netto"
        else:
            a.kwoty = a.kwoty or "netto"
            start, procent, kwoty = a.start if a.start != "2250 zł" else f"1500 zł {a.kwoty}", f"2,5% {a.kwoty}", a.kwoty
        if a.procent: procent = a.procent
        zdanie = ("Wszystkie kwoty w umowie są kwotami netto, do których Wykonawca doliczy podatek VAT według obowiązującej stawki."
                  if kwoty == "netto" else "Wszystkie kwoty w umowie są kwotami brutto.")
        if a.zdanie_kwoty: zdanie = a.zdanie_kwoty
        mk = {"{PROGRAM}": kreatywne.get(prog.lower().rstrip("."), prog), "{OPERATOR}": operator, "{PROCENT}": procent, "{KWOTY}": zdanie,
              "{START}": start,
              "{ZAL_GRY}": ", a w przypadku zadania polegającego na tworzeniu prototypu gry także załącznik „Analiza marketingowa” według szablonu Programu" if prog.lower() == "gry wideo" else "",
              "{REPREZENTACJA}": ", zwanym dalej Zamawiającym." if a.jdg else ", reprezentowaną przez ................................................................, zwaną dalej Zamawiającym."}
    szablon = (SZABLONY / f"umowa_{a.program}.md").read_text()
    if zam.startswith("Stowarzyszeniem"):
        szablon = szablon.replace(", reprezentowaną przez", ", reprezentowanym przez").replace("zwaną dalej Zamawiającym", "zwanym dalej Zamawiającym")
    for k, v in mk.items():
        szablon = szablon.replace(k, v)
    md = szablon.replace("{WYKONAWCA}", wyk).replace("{ZAMAWIAJACY}", zam).replace("{START}", a.start).replace("{SCIEZKA}", a.sciezka).replace("{PRZEDMIOT}", a.przedmiot).replace("{WYNAGRODZENIE}", a.wynagrodzenie)
    with tempfile.TemporaryDirectory() as t:
        src, dst = Path(t) / "u.md", Path(t) / "u.docx"
        src.write_text(md)
        subprocess.run(["pandoc", str(src), "-o", str(dst)], check=True)
        z = zipfile.ZipFile(dst); out = io.BytesIO(); w = zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED, compresslevel=9)
        for i in z.infolist():
            if not i.filename.startswith("docProps/thumbnail"): w.writestr(i.filename, z.read(i.filename))
        w.close()
        Path(a.out).expanduser().write_bytes(out.getvalue())
    print("Zapisano", a.out, "| Zamawiający:", zam)
    return 0


if __name__ == "__main__":
    sys.exit(main())
