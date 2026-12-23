# System kontroli: zero faktów bez źródła

Polecenie właściciela z 23.12.2026: żadnych błędów w dokumentacji, mailach, wiadomościach i komentarzach, zawsze aktualne informacje, a gdy czegoś nie wiesz, robisz research. Zasady pilnują skrypty, bo sam zapis bywa pomijany.

## Kolejność pracy przy każdym tekście
1. **Czytasz całą sprawę**: wątek, maile, dokumenty klienta, `sprawy.md`. Nie pytasz o to, co już mamy.
2. **Sprawdzasz fakty u źródła, zanim napiszesz tekst.** Wersję roboczą dla właściciela też, bo on ją kopiuje i wysyła.
3. **Zapisujesz fakt ze źródłem** (`narzedzia/fakt.py dodaj`), potem piszesz.
4. **Hook sprawdza tekst.** Zatrzymał? Poprawiasz fakt albo dopisujesz prawdziwe źródło. Nie szukasz obejścia i nie podajesz źródła, którego nie przeczytałeś.

## Gdy czegoś nie wiesz
| Poziom | Kiedy | Co robisz |
|---|---|---|
| 1. Regulamin w repo | program znany | czytasz fragment w `regulaminy/`, sprawdzasz na stronie programu, czy nie ma nowszej korekty |
| 2. Strona instytucji | stan naboru, termin, kwota | otwierasz oficjalną stronę dziś, nie portal z dotacjami |
| 3. Deep research | nowy program, nowa branża, brak jasnej odpowiedzi | skill `deep-research`, co najmniej dwa niezależne źródła, w tym jedno urzędowe, z datami |
| 4. Nadal nie wiadomo | źródła milczą albo się różnią | nie piszesz tego jako faktu. Pytasz instytucję albo piszesz klientowi, że to sprawdzamy |

Wynik wyszukiwarki i streszczenie AI to wskazówka, gdzie szukać, a nie źródło.
Przy kampanii, przebudowie strony i zmianie strategii research tego, co działa dziś (Meta, Google, konkurencja), robisz przed pierwszym projektem i zapisujesz daty źródeł.

## Źródła dla `fakt.py --zrodlo`
- adres URL albo plik z linią: `regulaminy/…txt:582` (pełna ścieżka w repo),
- wiadomość klienta: `poczta:ID` albo `messenger:ID`,
- wyliczenie, które skrypt sam liczy: `wyliczenie:25000+20000=45000`,
- nasz własny termin: `plan:opis`. Nie używasz go do terminów urzędów.
`--mail adres` albo `--psid` przypina fakt do jednego klienta.

## Co pilnuje czego
| Kanał | Skrypt | Zatrzymuje |
|---|---|---|
| Mail i wersja robocza | `hooks/blokada_maili.py` | fakt bez źródła, kwotę inną niż we wniosku, brak zapowiedzianego załącznika, fakturę bez numeru konta, wniosek bez kontroli, zły numer wersji |
| Messenger i komentarze na stronie | `hooks/sprawdz_wiadomosc.py` | fakt bez źródła albo z innego programu, nieprzeczytany wątek, błędy stylu |
| Posty i komentarze w grupach (Chrome) | `hooks/chrome_tekst.py` | fakt bez źródła |
| Wniosek | `kontrola_wniosku.py` | złe rachunki, limity znaków, docx inny niż md, statystyki bez źródła, brak oceny eksperta |
| Aktualność | `aktualnosc.py`, raz dziennie z `leady.py` | nie zatrzymuje, zgłasza wygasłe fakty i zmiany na stronach programów |

Wniosek: `python3 narzedzia/kontrola_wniosku.py wniosek.md wniosek.docx --zrodla zrodla.md --ocena ocena.md`, wersja do złożenia z `--koncowa`, wczesna wersja robocza z `--robocza`. Każda zmiana pliku wymaga nowej kontroli.

## Gdy pojawi się pomyłka
Nieważne, kto ją znalazł. Tego samego dnia:
1. prostujesz ją u klienta jednym zdaniem (po zgodzie właściciela, jeśli to mail),
2. dopisujesz wzór: `python3 narzedzia/blad.py dodaj` (wymaga złego i dobrego przykładu),
3. sprawdzasz, kto jeszcze dostał ten błąd, i podajesz listę właścicielowi,
4. uruchamiasz `python3 -m unittest tests/test_kontroli.py`.

## Granice systemu
Skrypty łapią liczby, daty, terminy, warunki i znane pomyłki. Nie poznają złej rady, błędnego nazwiska ani źle zrozumianego przepisu. To wychwytuje czytanie źródła, ślepa ocena eksperta i właściciel. Tekstu wklejonego w czacie żaden hook nie widzi, więc wersję roboczą dla właściciela sprawdzasz przez `fakt.py sprawdz` przed pokazaniem.
