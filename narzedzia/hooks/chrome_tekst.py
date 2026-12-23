#!/usr/bin/env python3
"""Hook dla Claude in Chrome: tekst wpisywany w przeglądarce (posty i komentarze w grupach)
przechodzi tę samą kontrolę faktów co Messenger. Krótkie wpisy, adresy i hasła pomija."""
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))


def teksty(x):
    if isinstance(x, dict):
        for k, v in x.items():
            if k in ("text", "value") and isinstance(v, str):
                yield v
            else:
                yield from teksty(v)
    elif isinstance(x, list):
        for v in x:
            yield from teksty(v)


def main():
    t = json.load(sys.stdin).get("tool_input") or {}
    dlugie = [x for x in teksty(t) if len(x) >= 40 and " " in x and not x.startswith("http")]
    if not dlugie:
        return 0
    import fakty_lib as fl
    import kontrola_lib as kl
    b = []
    for x in dlugie:
        b += kl.powtorki(x) + fl.sprawdz(x, None, (), kontekst=x)
    if b:
        print("Tekst w przeglądarce zatrzymany: " + "; ".join(b) + ". Sprawdź w źródle i zapisz przez "
              "python3 narzedzia/fakt.py dodaj --tekst \"…\" --zrodlo <URL>, albo usuń ten fakt.", file=sys.stderr)
        return 2
    return 0


if __name__ == "__main__":
    sys.exit(main())
