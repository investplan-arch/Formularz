#!/usr/bin/env python3
"""Odsiewa adresy z martwymi domenami przed mailingiem (mniej odbić, lepsza opinia domeny).

Użycie:
  python3 narzedzia/sprawdz_mx.py lista.json [--pole adresy] [--zapisz]

Plik JSON: lista słowników z polem "email" albo słownik z listą pod kluczem --pole.
Sprawdza tylko adresy bez pola "wyslano". Domena bez rekordu MX i bez A (albo NXDOMAIN)
jest martwa. Z --zapisz oznacza takie adresy polem "martwa_domena": true w tym samym pliku,
żeby kolejka ich nie wysłała. Adresów nie wypisuje na ekran, tylko liczby i domeny.
"""
import argparse
import collections
import concurrent.futures as cf
import json
import urllib.request


def stan_domeny(dom):
    try:
        r = json.load(urllib.request.urlopen(f"https://dns.google/resolve?name={dom}&type=MX", timeout=10))
        if r.get("Answer"):
            return "ok"
        if r.get("Status") == 3:
            return "martwa"
        a = json.load(urllib.request.urlopen(f"https://dns.google/resolve?name={dom}&type=A", timeout=10))
        return "ok" if a.get("Answer") else "martwa"
    except Exception:
        return "nieznany"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("plik")
    ap.add_argument("--pole", default="adresy")
    ap.add_argument("--zapisz", action="store_true")
    a = ap.parse_args()
    dane = json.load(open(a.plik, encoding="utf-8"))
    lista = dane if isinstance(dane, list) else dane[a.pole]
    do_wysylki = [x for x in lista if not x.get("wyslano") and "@" in x.get("email", "")]
    domeny = {x["email"].split("@")[-1].strip().lower() for x in do_wysylki}
    with cf.ThreadPoolExecutor(20) as ex:
        stan = dict(zip(domeny, ex.map(stan_domeny, domeny)))
    martwe = [x for x in do_wysylki if stan[x["email"].split("@")[-1].strip().lower()] == "martwa"]
    print(f"do wysyłki {len(do_wysylki)}, domen {len(domeny)}, stan {dict(collections.Counter(stan.values()))}")
    print(f"adresy z martwą domeną: {len(martwe)}")
    print("martwe domeny:", ", ".join(sorted({x['email'].split('@')[-1].lower() for x in martwe})))
    if a.zapisz:
        for x in martwe:
            x["martwa_domena"] = True
        json.dump(dane, open(a.plik, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
        print("oznaczono w pliku")


if __name__ == "__main__":
    main()
