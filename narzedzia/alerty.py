#!/usr/bin/env python3
"""Alert naborów: dopasowanie naborów do osób zapisanych na stronie.

Zapisy przychodzą mailem z formularza „Powiadom mnie” (temat „Alert naborów: rodzaj,
województwo, powiat”) na skrzynkę Kapitałowni. Źródłem listy zapisanych jest więc Gmail.
Adresów e-mail nie trzymamy w repozytorium (tak jak leady.py). Sesja buduje listę
z Gmaila do pliku poza repo, a skrypt zapisuje w repo tylko skróty adresów
(sha256) przy naborach, o których już powiadomiliśmy.

Użycie:
    python3 narzedzia/alerty.py sprawdz --zapisy ~/.cache/kapitalownia/alerty_zapisy.json
    python3 narzedzia/alerty.py sprawdz --zapisy plik.json --json
    python3 narzedzia/alerty.py wyslane --email adres@x.pl --slug slug1 slug2
    python3 narzedzia/alerty.py wypisz --email adres@x.pl      # rezygnacja, już nigdy nie dopasowujemy

Plik zapisów to lista obiektów:
    {"email": "...", "imie": "", "woj": "dolnośląskie", "miejsce": "Legnica",
     "rodzaj": "start|kfs|firma|ngo", "data": "2026-12-09"}

Wynik `sprawdz`: dla każdej osoby nowe pasujące nabory (najwyżej 5, najbliższy termin
najpierw) i gotowy tekst maila do wersji roboczej w Gmailu. Wysyłka zawsze po akceptacji
właściciela (CLAUDE.md). Po utworzeniu wersji roboczej oznacz nabory przez `wyslane`.
"""
import argparse
import hashlib
import json
import re
import sys
import unicodedata
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
NABORY = ROOT / "site" / "nabory.json"
DZIENNIK = ROOT / ".claude" / "skills" / "kapitalownia-asystent" / "alerty_wyslane.json"
MAX_NA_OSOBE = 5

WOJ = {
    "dolnośląskie": "dolnoslaskie", "kujawsko-pomorskie": "kujawsko-pomorskie", "lubelskie": "lubelskie",
    "lubuskie": "lubuskie", "łódzkie": "lodzkie", "małopolskie": "malopolskie", "mazowieckie": "mazowieckie",
    "opolskie": "opolskie", "podkarpackie": "podkarpackie", "podlaskie": "podlaskie", "pomorskie": "pomorskie",
    "śląskie": "slaskie", "świętokrzyskie": "swietokrzyskie", "warmińsko-mazurskie": "warminsko-mazurskie",
    "wielkopolskie": "wielkopolskie", "zachodniopomorskie": "zachodniopomorskie",
}
URZEDY = ROOT / "narzedzia" / "nabory" / "urzedy-pracy.json"
NIE_DLA_FIRM = re.compile(r"bon(u|y|ów)? na zasiedlenie|bon(u|y)? szkoleniow|bon(u|y)? stażow|staż", re.I)


def ascii_(s):
    s = unicodedata.normalize("NFKD", (s or "").lower().replace("ł", "l"))
    return "".join(c for c in s if not unicodedata.combining(c))


def slowa(s):
    s = re.sub(r"\b(powiat|pow|pup|mup|gup|urzad|pracy|ziemski|grodzki|miasto|gmina|m)\b\.?", " ", ascii_(s))
    return [w for w in re.findall(r"[a-z]+", s) if len(w) >= 3]


def ten_sam_powiat(nabor_powiat, miejsce):
    """Powiat w naborach to nazwa siedziby urzędu (np. Legnica). Klient pisze różnie:
    „Legnica”, „legnicki”, „powiat legnicki”. Porównujemy pierwsze 5 liter każdego słowa
    (dla krótszych nazw całość). Województwo sprawdzamy osobno, co rozróżnia np. Krosno."""
    if not nabor_powiat or not miejsce:
        return False
    a, b = slowa(nabor_powiat), slowa(miejsce)
    if not a or not b:
        return False
    rdzen = lambda w: w[:5] if len(w) >= 5 else w
    ra = [rdzen(w) for w in a]
    # wszystkie słowa nazwy urzędu muszą się znaleźć u klienta (Nowy Sącz ≠ Nowy Targ)
    return all(any(x.startswith(r) or r.startswith(rdzen(x)) for x in b) for r in ra)


def pasuje_rodzaj(n, rodzaj):
    tytul = n.get("tytul") or ""
    if rodzaj == "start":
        return n.get("rodzaj") in ("start", "pfron") or "start" in (n.get("adresaci") or [])
    if rodzaj == "kfs":
        return n.get("rodzaj") == "kfs"
    if rodzaj == "firma":
        return "firma" in (n.get("adresaci") or []) and n.get("rodzaj") != "kfs" and not NIE_DLA_FIRM.search(tytul)
    if rodzaj == "ngo":
        return "ngo" in (n.get("adresaci") or []) and not NIE_DLA_FIRM.search(tytul)
    return False


def aktywny(n, dzis):
    if n.get("status") not in ("trwajacy", "nadchodzacy", "ciagly"):
        return False
    return not n.get("do") or n["do"] >= dzis


def dopasuj(z, nabory, dzis):
    woj = WOJ.get((z.get("woj") or "").strip().lower())
    rodzaj = z.get("rodzaj") or "start"
    wynik, niepewne = [], False
    for n in nabory:
        if not aktywny(n, dzis) or not pasuje_rodzaj(n, rodzaj):
            continue
        nw = n.get("woj") or []
        if n.get("powiat"):
            if woj in nw and ten_sam_powiat(n["powiat"], z.get("miejsce")):
                wynik.append(n)
        elif woj and woj in nw and rodzaj in ("start", "ngo"):
            wynik.append(n)  # nabór regionalny w województwie (np. WUP, LGD, fundusze regionalne)
        elif "polska" in nw and rodzaj == "ngo" and (n.get("dodano") or "") >= (z.get("data") or "0000"):
            wynik.append(n)  # ogólnopolskie dla NGO tylko nowe po zapisie, żeby nie zasypać skrzynki
    urzedy = json.loads(URZEDY.read_text())["urzedy"]
    if woj and z.get("miejsce") and not any(u["woj"] == woj and ten_sam_powiat(u["nazwa"], z["miejsce"]) for u in urzedy):
        niepewne = True  # wpisana nazwa nie pasuje do żadnego urzędu pracy w województwie (np. miasto bez PUP), sprawdź ręcznie
    wynik.sort(key=lambda n: n.get("do") or "9999-12-31")
    return wynik, niepewne


def skrot(email):
    return hashlib.sha256(email.strip().lower().encode()).hexdigest()[:16]


def wczytaj_dziennik():
    if DZIENNIK.exists():
        return json.loads(DZIENNIK.read_text())
    return {"opis": "Alert naborów: skróty sha256 adresów (16 znaków) i slugi naborów, o których już powiadomiliśmy. Bez adresów e-mail.", "wyslane": {}, "wypisani": []}


def zapisz_dziennik(d):
    DZIENNIK.write_text(json.dumps(d, ensure_ascii=False, indent=1) + "\n")


def data_pl(d):
    return f"{int(d[8:10])}.{d[5:7]}.{d[:4]}" if d else ""


def termin(n):
    if n.get("status") == "ciagly":
        return "nabór ciągły, do wyczerpania środków"
    if n.get("od") and n.get("do"):
        return f"od {data_pl(n['od'])} do {data_pl(n['do'])}"
    if n.get("do"):
        return f"do {data_pl(n['do'])}"
    return "termin w ogłoszeniu"


def tekst_maila(z, lista):
    """Styl z kapitalownia-asystent/styl.md: bez dwukropków i myślników, bez cen, bez „chętnie pomogę”."""
    rodzaj_txt = {"start": "dotacji na założenie firmy", "kfs": "KFS", "firma": "dofinansowania dla firm", "ngo": "grantów dla organizacji"}[z.get("rodzaj") or "start"]
    jeden = len(lista) == 1
    linie = ["Dzień dobry" + (f" {z['imie']}" if z.get("imie") else "") + ",", "",
             f"ten adres zapisano na stronie Kapitałowni na powiadomienia o naborach {rodzaj_txt}. " + ("Ruszył nabór, który może pasować." if jeden else "Ruszyły nabory, które mogą pasować."), ""]
    for n in lista:
        kto = n.get("instytucja") or n.get("program") or ""
        t = n["tytul"]
        linie.append(t if len(t) <= 150 else t[:147].rsplit(" ", 1)[0] + "…")
        linie.append(f"Termin {termin(n)}" + (f". {kto}" if kto and kto not in n["tytul"] else "") + ".")
        linie.append(f"Szczegóły i link do ogłoszenia https://kapitalownia.pl/nabory/{n['slug']}/")
        linie.append("")
    linie += ["Kwotę i listę wydatków ustala urząd w regulaminie naboru, a wnioski często przyjmuje tylko kilka dni. "
              "Jeśli wniosek ma być złożony, przygotujemy go razem z biznesplanem. Wystarczy odpisać na tę wiadomość.", "",
              "Kapitałownia", "kapitalownia.pl", "",
              "Rezygnacja z powiadomień, wystarczy odpisać „rezygnuję”."]
    temat = ("Ruszył nabór " if jeden else "Ruszyły nabory ") + {"start": "na założenie firmy", "kfs": "KFS", "firma": "dla firm", "ngo": "dla organizacji"}[z.get("rodzaj") or "start"]
    return temat, "\n".join(linie)


def sprawdz(args):
    nabory = json.loads(NABORY.read_text())["nabory"]
    zapisy = json.loads(Path(args.zapisy).expanduser().read_text())
    dz = wczytaj_dziennik()
    dzis = args.dzis or date.today().isoformat()
    wyniki = []
    for z in zapisy:
        email = (z.get("email") or "").strip()
        if not email:
            continue
        h = skrot(email)
        if h in dz["wypisani"]:
            continue
        lista, niepewne = dopasuj(z, nabory, dzis)
        nowe = [n for n in lista if n["slug"] not in dz["wyslane"].get(h, [])][:MAX_NA_OSOBE]
        temat, tresc = tekst_maila(z, nowe) if nowe else ("", "")
        wyniki.append({"email": email, "woj": z.get("woj"), "miejsce": z.get("miejsce"), "rodzaj": z.get("rodzaj"),
                       "nowe": [{"slug": n["slug"], "tytul": n["tytul"], "do": n.get("do")} for n in nowe],
                       "powiat_nierozpoznany": niepewne, "temat": temat, "tresc": tresc})
    if args.json:
        print(json.dumps(wyniki, ensure_ascii=False, indent=1))
        return
    do_wyslania = [w for w in wyniki if w["nowe"]]
    print(f"Zapisanych {len(wyniki)}, z nowymi naborami {len(do_wyslania)}.")
    for w in wyniki:
        znak = "NOWE" if w["nowe"] else "brak"
        print(f"\n[{znak}] {w['email']} | {w['rodzaj']} | {w['woj']}, {w['miejsce']}" + ("  UWAGA: powiat nierozpoznany, sprawdź ręcznie" if w["powiat_nierozpoznany"] else ""))
        for n in w["nowe"]:
            print(f"   {n['do'] or 'bez terminu'}  {n['tytul']}")
        if w["nowe"]:
            print("   --- temat: " + w["temat"])
            print("   " + w["tresc"].replace("\n", "\n   "))


def wyslane(args):
    dz = wczytaj_dziennik()
    h = skrot(args.email)
    dz["wyslane"].setdefault(h, [])
    for s in args.slug:
        if s not in dz["wyslane"][h]:
            dz["wyslane"][h].append(s)
    zapisz_dziennik(dz)
    print(f"Oznaczono {len(args.slug)} naborów jako wysłane dla {h}.")


def wypisz(args):
    dz = wczytaj_dziennik()
    h = skrot(args.email)
    if h not in dz["wypisani"]:
        dz["wypisani"].append(h)
    zapisz_dziennik(dz)
    print(f"Wypisano {h}. Ten adres nie dostanie już powiadomień.")


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sp = p.add_subparsers(dest="cmd", required=True)
    a = sp.add_parser("sprawdz"); a.add_argument("--zapisy", required=True); a.add_argument("--json", action="store_true"); a.add_argument("--dzis")
    a.set_defaults(f=sprawdz)
    b = sp.add_parser("wyslane"); b.add_argument("--email", required=True); b.add_argument("--slug", nargs="+", required=True); b.set_defaults(f=wyslane)
    c = sp.add_parser("wypisz"); c.add_argument("--email", required=True); c.set_defaults(f=wypisz)
    args = p.parse_args()
    args.f(args)


if __name__ == "__main__":
    sys.exit(main())
