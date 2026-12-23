#!/usr/bin/env python3
"""Czy nasza wiedza jest aktualna: wygasłe fakty i zmiany na oficjalnych stronach programów.

    python3 narzedzia/aktualnosc.py            # pełny raport
    python3 narzedzia/aktualnosc.py --dzienny  # najwyżej raz na 20 godzin (woła to leady.py)

Zmiana strony nie znaczy, że zmieniły się zasady. Znaczy, że trzeba ją przeczytać przed
następną wiadomością o tym programie. Strona nieodczytana jest zgłaszana, nie pomijana.
"""
import argparse
import difflib
import html
import json
import re
import sys
import time
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from datetime import date, datetime, timedelta
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import fakty_lib as fl  # noqa: E402

STRONY = fl.TRWALE.with_name("strony_do_pilnowania.json")
# Stan leży w repo, bo kontener w chmurze znika razem z ~/.cache. Commitujesz go z obchodem.
STAN = fl.TRWALE.with_name("strony_stan.json")
OSTATNIO = Path.home() / ".cache" / "kapitalownia" / "aktualnosc_ostatnio"
WAZNE = re.compile(r"nab[oó]r|termin|korekt|regulamin|zmian|aktualizac|ogłosz|zawiesz|wstrzym|zakończ|przedłuż|"
                   r"\d{1,2}\.\d{2}\.20\d{2}|/attachment/|\.pdf", re.I)


def linie(tresc):
    t = re.sub(r"(?is)<(script|style|noscript)\b.*?</\1>", " ", tresc)
    t = html.unescape(re.sub(r"<[^>]+>", "\n", t))
    return [x for x in (re.sub(r"\s+", " ", l).strip() for l in t.splitlines()) if len(x) > 3]


def pobierz(s):
    for proba in range(2):
        try:
            z = urllib.request.Request(s["url"], headers={"User-Agent": "Mozilla/5.0"})
            tresc = urllib.request.urlopen(z, timeout=12).read().decode("utf-8", "ignore")
            # Adresy plików też, bo korekta regulaminu to często nowy plik pod tą samą nazwą.
            return [x[:300] for x in linie(tresc) if WAZNE.search(x)] + sorted(set(re.findall(r'(?:/attachment/[0-9a-f-]{36}|https?://[^"\s]+\.pdf)', tresc)))
        except Exception:
            time.sleep(1)
    return None


def koniec(f):
    if f.get("wazne_do"):
        return date.fromisoformat(f["wazne_do"])
    if not f.get("sprawdzono"):
        return date.min  # fakt bez daty sprawdzenia nigdy nie działa
    return datetime.fromisoformat(f["sprawdzono"]).date() + timedelta(days=f.get("waznosc_dni", 365))


def raport():
    dzis, out = date.today(), []
    for f in json.loads(fl.TRWALE.read_text())["fakty"]:
        k = koniec(f)
        if k < dzis and f.get("wazne_do"):
            continue  # nabór po prostu się skończył, fakt już nie działa
        if k < dzis:
            out.append(f"WYGASŁ {k}: {f['tekst'][:120]} (źródło: {f['zrodlo']})")
        elif k <= dzis + timedelta(days=5):
            out.append(f"wygasa {k}: {f['tekst'][:120]}")
    try:
        stan = json.loads(STAN.read_text())
    except Exception:
        stan = {}
    strony = json.loads(STRONY.read_text())["strony"]
    with ThreadPoolExecutor(8) as p:
        wyniki = list(p.map(pobierz, strony))
    for s, nowe in zip(strony, wyniki):
        if not nowe:
            out.append(f"NIE ODCZYTANO strony {s['nazwa']} ({s['url']}), sprawdź ręcznie przed pisaniem o programie")
            continue
        stare = stan.get(s["url"], {}).get("linie")
        if stare is None:
            out.append(f"pierwszy odczyt: {s['nazwa']}, od teraz śledzę zmiany")
        else:
            zm = [l for l in difflib.unified_diff(stare, nowe, n=0, lineterm="") if l[:1] in "+-" and l[:3] not in ("+++", "---")]
            if zm:
                out.append(f"ZMIANA na stronie {s['nazwa']} ({s['url']}): " + " | ".join(x[:140] for x in zm[:6]))
        stan[s["url"]] = {"linie": nowe}
    STAN.write_text(json.dumps(stan, ensure_ascii=False, indent=1) + "\n")
    OSTATNIO.parent.mkdir(parents=True, exist_ok=True)
    OSTATNIO.write_text(str(time.time()))
    return out


def dzienny():
    try:
        if time.time() - float(OSTATNIO.read_text()) < 20 * 3600:
            return []
    except Exception:
        pass
    return raport()


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--dzienny", action="store_true")
    w = dzienny() if ap.parse_args().dzienny else raport()
    print("\n".join(w) or "Aktualność: nic nowego.")
