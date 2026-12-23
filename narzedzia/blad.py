#!/usr/bin/env python3
"""Rejestr pomyłek: dopisanie nowej i sprawdzenie dowolnego tekstu.

    python3 narzedzia/blad.py dodaj --id wklad-20 --wzor "regex" --zle "co było źle" --poprawnie "jak jest" \\
        --przyklad "zdanie, które ma być zatrzymane" --dobry "zdanie, które ma przejść"
    python3 narzedzia/blad.py sprawdz plik.md
"""
import argparse
import json
import re
import sys
from datetime import date
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import kontrola_lib as kl  # noqa: E402


def main():
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest="cmd", required=True)
    d = sub.add_parser("dodaj")
    for n in ("id", "wzor", "zle", "poprawnie", "przyklad", "dobry"):
        d.add_argument("--" + n, required=True)
    d.add_argument("--chyba-ze", default="")
    sub.add_parser("sprawdz").add_argument("plik")
    a = ap.parse_args()
    if a.cmd == "sprawdz":
        w = kl.powtorki(Path(a.plik).read_text())
        print("\n".join(w) or "OK, brak znanych pomyłek.")
        return 1 if w else 0
    if not re.search(a.wzor, a.przyklad, re.I | re.M):
        print("Wzór nie łapie złego przykładu.", file=sys.stderr)
        return 1
    if re.search(a.wzor, a.dobry, re.I | re.M) and not (a.chyba_ze and re.search(a.chyba_ze, a.dobry, re.I)):
        print("Wzór zatrzymuje też poprawne zdanie.", file=sys.stderr)
        return 1
    dane = json.loads(kl.BLEDY.read_text())
    if any(b["id"] == a.id for b in dane["bledy"]):
        print("Taki id już jest.", file=sys.stderr)
        return 1
    b = {"id": a.id, "data": date.today().isoformat(), "wzor": a.wzor, "co_bylo_zle": a.zle, "poprawnie": a.poprawnie}
    if a.chyba_ze:
        b["chyba_ze"] = a.chyba_ze
    dane["bledy"].append(b)
    kl.BLEDY.write_text(json.dumps(dane, ensure_ascii=False, indent=1) + "\n")
    print("Zapisano pomyłkę:", a.id)
    return 0


if __name__ == "__main__":
    sys.exit(main())
