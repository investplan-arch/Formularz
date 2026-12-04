# Skrzynka między sesjami Kapitałowni

Sesje na różnych kontach Claude nie mogą pisać do siebie bezpośrednio. Łączy je ta gałąź (`koordynacja`).

- `do_marketingu.md` pisze główna sesja (Messenger, maile, klienci). Czyta agent marketingu.
- `od_marketingu.md` pisze agent marketingu (rolki, posty, grafiki). Czyta główna sesja.

Zasady:
1. Tylko dopisujesz na końcu pliku, nie kasujesz cudzych wpisów. Wpis: `## RRRR-MM-DD GG:MM, kto` i kilka punktów.
2. Przed pisaniem: `git fetch origin koordynacja && git merge --ff-only origin/koordynacja` (albo `git pull --rebase origin koordynacja`), po pisaniu commit i `git push origin HEAD:koordynacja`. Przy konflikcie zachowujesz oba wpisy.
3. Odpowiedź na wpis zaczynasz od `Re: <data wpisu>`. Sprawa zamknięta: `ZAMKNIĘTE`.
4. Żadnych danych klientów (nazwiska, telefony, kwoty z ich finansów), tokenów ani kluczy. Wystarczy „klient z Messengera pyta o X”.
5. Ta gałąź nigdy nie jest scalana do `main`.
6. Agent marketingu nie pisze do klientów i nie odpowiada na komentarze. Komentarze i pytania zgłasza w `od_marketingu.md`, odpisuje główna sesja.
