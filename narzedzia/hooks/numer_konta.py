#!/usr/bin/env python3
"""Hook PreToolUse dla Bash: zatrzymuje git commit i git push z numerem konta.

Numer konta w repozytorium zostaje w historii gita na stałe, dlatego pilnuje
tego skrypt, a nie samo zdanie w CLAUDE.md. Sprawdza zmiany względem HEAD
i nowe pliki, bo `git add` bywa w tym samym poleceniu co `git commit`.
Numer rozpoznaje po sumie kontrolnej IBAN, więc zwykłe ciągi cyfr przechodzą.
"""
import json
import os
import re
import subprocess
import sys

WZOR = re.compile(r"(?<![\dA-Za-z])(?:PL[ \xa0]?)?(\d{2}(?:[ \xa0-]?\d{4}){6})(?!\d)")


def numery(tekst):
    wynik = []
    for m in WZOR.finditer(tekst):
        c = re.sub(r"\D", "", m.group(1))
        if int(c[2:] + "2521" + c[:2]) % 97 == 1:
            wynik.append(c)
    return wynik


def git(*a):
    return subprocess.run(["git", *a], capture_output=True, text=True, errors="ignore", timeout=20).stdout


def main():
    wejscie = json.load(sys.stdin)
    if not re.search(r"\bgit\b[^\n;|&]*\b(commit|push)\b", wejscie.get("tool_input", {}).get("command", "")):
        return 0
    os.chdir(wejscie.get("cwd") or os.environ.get("CLAUDE_PROJECT_DIR") or ".")
    gora = git("rev-parse", "--show-toplevel").strip()
    if not gora:
        return 0
    os.chdir(gora)
    zrodla = [("zmiany", git("diff", "HEAD")), ("niewypchnięte commity", git("log", "-p", "--no-merges", "HEAD", "--not", "--remotes"))]
    for p in git("ls-files", "-o", "--exclude-standard").splitlines():
        if os.path.isfile(p) and os.path.getsize(p) < 2_000_000:
            zrodla.append((p, "".join("+" + w for w in open(p, encoding="utf-8", errors="ignore"))))
    for nazwa, tekst in zrodla:
        dodane = "\n".join(w[1:] for w in tekst.splitlines() if w.startswith("+"))
        if numery(dodane):
            print(f"Zatrzymane: numer konta bankowego w repozytorium ({nazwa}). Usuń go z pliku przed commitem.", file=sys.stderr)
            return 2
    return 0


if __name__ == "__main__":
    sys.exit(main())
