"""Sprawdzanie faktów w wiadomościach do klientów (właściciel 4.11.2026: „nie sprawdzasz informacji”).

Każda liczba z jednostką (zł, tys., euro, %, miesiące, lata, dni, krotność), każda data
i każde twierdzenie o naborze albo o warunku programu musi mieć źródło:
- trwały fakt z `.claude/skills/kapitalownia-asystent/fakty.json` (regulamin, cennik), albo
- fakt sprawdzony w tej sprawie i zapisany przez `narzedzia/fakt.py dodaj` (lokalnie
  w ~/.cache/kapitalownia/fakty_sesja.jsonl), albo
- liczba, którą podał sam klient w tej rozmowie, albo stojąca w załączniku po kontroli.
Trwały fakt pokrywa liczbę tylko wtedy, gdy rozmowa dotyczy jego tematu (pole „slowa”), żeby
20% z regulaminu SPLOT nie przepuszczało 20% w innym programie (pomyłka z 22.12.2026).
Klucz sprawy (psid) to identyfikator z Messengera albo adres e-mail, może być też lista.
Nasze wcześniejsze wiadomości NIE są źródłem, bo mogły zawierać błąd.
"""
import json
import re
import time
from datetime import date, datetime
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
TRWALE = REPO / ".claude" / "skills" / "kapitalownia-asystent" / "fakty.json"
SESJA = Path.home() / ".cache" / "kapitalownia" / "fakty_sesja.jsonl"

MIESIACE = "stycznia|lutego|marca|kwietnia|maja|czerwca|lipca|sierpnia|września|października|listopada|grudnia"
LICZBA = r"(\d{1,3}(?:[  ]\d{3})+|\d+(?:[.,]\d+)?)"
JEDNOSTKA = (r"(-?\s?krotno\w*|-?\s?krotn\w*|tys\.?\s?zł|tys\.?\s?(?:euro|eur\b|€)|tys\.?|mln\s?zł|mln|zł|pln\b|euro|eur\b|€|%|proc\w*|"
             r"ha\b|miesi\w*|mies\.|lat\w*|lata|roku|dni|dzień|tygodni\w*|tydzień|godzin\w*)")
TOKEN = re.compile(LICZBA + r"\s?" + JEDNOSTKA, re.I)
DATA = re.compile(r"\b(\d{1,2})\s(" + MIESIACE + r")\b", re.I)
DATA_CYFRY = re.compile(r"(?<![\d.,])(\d{1,2})\.(\d{2})(?:\.20\d{2}(?!\d)|(?=\sr\.))")
NABOR = re.compile(
    r"(nab[oó]r\w*\s+(\w+\s+){0,2}(rusz\w*|trwa|jest otwart\w*|otwier\w*|zamkni\w*|zamyk\w*|zakończ\w*|ogłosz\w*|"
    r"ogłasza\w*|planowan\w*|ma ruszyć|będzie)|kolejn\w* nab[oó]r|najbliższ\w* nab[oó]r|wnioski (są )?przyjmowan\w*|"
    r"przyjmuj\w* wnioski|skończyły się (pieniądze|środki)|pula (się )?wyczerpa)", re.I)
WARUNEK = re.compile(
    r"\b(regulamin\w*|warun\w*|wymag\w*|nie (można|wolno|przysługuje|da się)|można (dostać|umorzyć|złożyć|sfinansować|"
    r"kupić|przeznaczyć|pokryć)|przysługuj\w*|dopuszcza\w*|wyklucz\w*|blokuje|odpada|kwalifikuj\w*|uprawnion\w*|"
    r"niekwalifikowaln\w*|umorzeni\w*|limit\w*)\b", re.I)


def norm_jednostka(j):
    j = j.lower().replace(" ", " ").strip().lstrip("-").strip()
    j = "zł" if j == "pln" else re.sub(r"(€|\beur\b)", "euro", j)
    if j.startswith("krotn"):
        return "x"
    if j.startswith("tys") and "euro" in j:
        return "tys euro"
    if j.startswith("tys") and "zł" in j:
        return "tys zł"
    if j.startswith("tys"):
        return "tys"
    if j.startswith("mln"):
        return "mln"
    if j.startswith("proc") or j == "%":
        return "%"
    if j.startswith("miesi") or j.startswith("mies"):
        return "mies"
    if j.startswith("lat") or j in ("lata", "roku"):
        return "lat"
    if j in ("dni", "dzień"):
        return "dni"
    if j.startswith("tydz") or j.startswith("tygod"):
        return "tyg"
    if j.startswith("godzin"):
        return "godz"
    return j


def tokeny(tekst):
    """Zbiór faktów liczbowych z tekstu w postaci znormalizowanej, np. {'850 zł', '28 grudnia'}."""
    t = re.sub(r"https?://\S+", " ", tekst or "")
    wynik = set()
    for m in TOKEN.finditer(t):
        liczba = re.sub(r",0+$", "", re.sub(r"\s", "", m.group(1)).replace(".", ","))
        wynik.add(f"{liczba} {norm_jednostka(m.group(2))}")
    for m in DATA.finditer(t):
        wynik.add(f"{int(m.group(1))} {m.group(2).lower()}")
    for m in DATA_CYFRY.finditer(t):
        if 1 <= int(m.group(1)) <= 31 and 1 <= int(m.group(2)) <= 12:
            wynik.add(f"{int(m.group(1))} {MIESIACE.split('|')[int(m.group(2)) - 1]}")
    return wynik


def _waznosc_ok(f, teraz):
    do = f.get("wazne_do")
    if do:
        try:
            return date.fromisoformat(do) >= date.fromtimestamp(teraz)
        except ValueError:
            return False
    sprawdzono = f.get("sprawdzono")
    dni = f.get("waznosc_dni", 365)
    try:
        return (teraz - datetime.fromisoformat(sprawdzono).timestamp()) / 86400 <= dni
    except Exception:
        return False


def _klucze(psid):
    if not psid:
        return set()
    return {str(k).lower() for k in (psid if isinstance(psid, (list, tuple, set)) else [psid])}


def ma_slowo(slowo, tekst):
    """Słowo od początku wyrazu: „Ministra” nie siedzi w „administracyjne”."""
    return re.search(r"(?<!\w)" + re.escape(slowo), tekst, re.I) is not None


def _na_temat(f, kontekst):
    """Czy trwały fakt dotyczy tego, o czym jest rozmowa."""
    if f["rodzaj"] == "sesja" or kontekst is None:
        return True
    k = kontekst.lower()
    slowa = f.get("slowa") or []
    nazwy = [s for s in slowa if s != s.lower()]  # nazwa programu waży więcej niż „20%” czy „wkład”
    return not slowa or any(ma_slowo(s, k) for s in nazwy or slowa)


def fakty(psid=None, teraz=None):
    """Trwałe fakty z fakty.json i fakty sesji (dla tego klienta albo ogólne), które są ważne."""
    teraz = teraz or time.time()
    klucze = _klucze(psid)
    lista = []
    try:
        lista += [dict(f, rodzaj="trwały") for f in json.loads(TRWALE.read_text())["fakty"]]
    except Exception:
        pass
    try:
        for linia in SESJA.read_text().splitlines():
            f = json.loads(linia)
            if f.get("psid") and f["psid"].lower() not in klucze:
                continue
            lista.append(dict(f, rodzaj="sesja"))
    except Exception:
        pass
    return [f for f in lista if _waznosc_ok(f, teraz)]


def pokryte(f):
    return {w for v in f.get("wartosci", []) for w in (tokeny(v) or {v.lower()})}


def sprawdz(tekst, psid=None, klient_teksty=(), teraz=None, kontekst=None):
    """Lista braków: fakty z wiadomości bez źródła. Kontekst to cała rozmowa albo temat z treścią maila."""
    teraz = teraz or time.time()
    zbior = [f for f in fakty(psid, teraz) if _na_temat(f, kontekst)]
    znane = set().union(*[pokryte(f) for f in zbior]) if zbior else set()
    od_klienta = set().union(*[tokeny(k) for k in klient_teksty]) if klient_teksty else set()
    braki = []
    bez = sorted(tokeny(tekst) - znane - od_klienta)
    if bez:
        braki.append("liczby albo daty bez sprawdzonego źródła: " + ", ".join(f"„{b}”" for b in bez))
    t = tekst.lower()
    if NABOR.search(tekst):
        ok = any("nabor" in f.get("tagi", []) and (
            f["rodzaj"] == "sesja" or any(ma_slowo(s, t) for s in f.get("slowa", []))) for f in zbior)
        if not ok:
            braki.append("twierdzenie o naborze („" + NABOR.search(tekst).group(0) + "”) bez sprawdzenia aktualnego "
                         "ogłoszenia w ostatnich dniach")
    if WARUNEK.search(tekst):
        ok = any(f["rodzaj"] == "sesja" and str(f.get("psid", "")).lower() in _klucze(psid) for f in zbior) or any(
            f["rodzaj"] == "trwały" and "warunek" in f.get("tagi", []) and any(ma_slowo(s, t) for s in f.get("slowa", []))
            for f in zbior)
        if not ok:
            braki.append("warunek programu („" + WARUNEK.search(tekst).group(0) + "”) bez sprawdzenia w regulaminie "
                         "dla tej sprawy")
    return braki


def poprawne_zrodlo(z):
    if re.match(r"https?://\S+\.\S+", z or ""):
        return True
    if re.match(r"plan:.{5,}", z or ""):  # nasz własny termin, np. „wersję wyślemy 29 grudnia”
        return True
    m = re.match(r"wyliczenie:([\d\s.,+*/()x×-]+)=([\d\s.,]+)$", z or "")  # działanie, które skrypt sam liczy
    if m:
        licz = lambda s: re.sub(r"\s", "", s).replace(",", ".").replace("x", "*").replace("×", "*")
        try:
            return "**" not in licz(m.group(1)) and abs(eval(licz(m.group(1)), {"__builtins__": {}}) - float(licz(m.group(2)))) < 0.01
        except Exception:
            return False
    if re.match(r"(poczta|messenger):[A-Za-z0-9_-]{8,}$", z or ""):  # wiadomość od klienta
        return True
    sciezka = (z or "").split(":")[0]
    return bool(sciezka) and (REPO / sciezka).exists()
