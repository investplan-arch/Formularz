# Prompt dla sesji na drugim koncie: baza fundacji pod NIW i SPLOT + ruch na stronie

Wklej całość jako pierwszą wiadomość w nowej sesji (repo investplan-arch/formularz, gałąź `claude/epic-cannon-hnewxu`).

---

Pracujesz dla Kapitałowni. Najpierw przeczytaj CLAUDE.md i skill `.claude/skills/kapitalownia-asystent/` (wiedza.md, przepisy.md, fakty.json, regulaminy w `regulaminy/`). Ta sesja NIE jest główną sesją: nie wysyłasz niczego do klientów ani organizacji (żadnych maili, Messengera, komentarzy). Budujesz listy i analizy, wyniki pushujesz na gałąź `claude/leady-fundacje` i piszesz krótki raport po polsku, prosto, w punktach.

## Zadanie 1. Baza organizacji, które łapią się na NIW 2027 i SPLOT 2.0

Uwaga: fundacje i stowarzyszenia są w KRS, nie w CEIDG (CEIDG to jednoosobowe firmy). Źródła:
1. Listy NIW z naborów 2025 i 2026 (PROO 1a, NOWEFIO, FIO): wyniki oceny formalnej i merytorycznej, listy rankingowe i rezerwowe na niw.gov.pl. To najlepsze leady, bo te organizacje już składały wnioski. Masz gotowe: `mailing/niw-2026-listy-rezerwowe.json`, `mailing/niw-2027-lista-wstepna.json`.
2. Wykaz organizacji pożytku publicznego (OPP) publikowany przez NIW (plik z numerami KRS).
3. Bazy grantobiorców SPLOT i FIO regionalnych, listy z urzędów marszałkowskich i miast (konkursy dla NGO), jeśli są publiczne.
4. Dla każdego KRS dane z API KRS `https://api-krs.ms.gov.pl/api/krs/OdpisAktualny/{krs}?rejestr=S&format=json` (wzór w `mailing/grudzien/krs_fetch.py`): nazwa, forma, data wpisu, miasto, województwo, e-mail z KRS, likwidacja/wykreślenie. Zapytania z przerwą, z cache, bez równoległego zalewania API.

Filtry (sprawdź każdy w regulaminie w repo, nie z pamięci):
- PROO 1a ścieżka 1: wpis przed 1.11.2024, bez dotacji instytucjonalnej PROO wcześniej daje premię. Ścieżki 2 i 3: wpis przed 1.11.2023 i progi przychodu.
- NOWEFIO 2027: warunki przychodu i daty powstania z regulaminu.
- SPLOT 2.0: województwa operatora i warunki z regulaminu SPLOT.
- Wyklucz: w likwidacji, wykreślone, bez e-maila w KRS, już dofinansowane z rezerwy (`mailing/grudzien/dofinansowane_z_rezerwy_proo1a_2026_krs.txt`) i każdy, kto dostał już dotację w aktualnej edycji (sprawdź listy wyników!), organizacje, do których mailing już poszedł (numery KRS w `mailing/grudzien/wyslane_mailing_a_krs.txt`), osoby z `nie_odpisuj.json`.

Wynik zapisz lokalnie w scratchpadzie (adresy e-mail NIE idą do repo), a do repo wrzuć tylko `mailing/grudzien/leady_nowe_podsumowanie.md` bez adresów. Plik z adresami (krs, nazwa, forma, woj, miasto, data wpisu, mail, programy, dla których się łapie, źródło, punkty z poprzedniego naboru jeśli są) plus krótkie podsumowanie: ile na program i województwo. Nic nie wysyłasz, mailing zatwierdza właściciel.

## Zadanie 2. Skąd brać więcej klientów, czyli ruch na stronie

1. Strona to `site/` (opis w README.md, build `node site/build.mjs`, testy `npm test`). Sprawdź, czy jest jakakolwiek analityka (GA4, Meta Pixel, Plausible). Na dziś jej nie ma, więc nie wiemy, ile osób wchodzi i ile wypełnia formularz. Zaproponuj najprostsze wdrożenie (np. Plausible albo GA4 + zdarzenie wysłania formularza + Meta Pixel pod reklamy) jako zmianę na gałęzi, bez scalania do main.
2. Zrób audyt SEO podstron fundacji i NIW (skill seo-audit): tytuły, opisy, nagłówki, szybkość, dane strukturalne, frazy typu „dotacja dla fundacji”, „NOWEFIO 2027”, „PROO 1a wniosek”, „SPLOT 2.0”.
3. Sprawdź formularz `https://formularz.kapitalownia.pl/`: ile kroków, gdzie ludzie mogą odpadać, czy działa na telefonie (Playwright, zrzut 390 px).
4. Lista 5 konkretnych pomysłów na więcej zgłoszeń, od najtańszego, z szacunkiem efektu. Bez wymyślania liczb, których nie da się sprawdzić.

Każdy fakt o naborze sprawdzasz w regulaminie. Zmian w kodzie nie scalasz do main. Raport na koniec: ile leadów, top 3 pomysły, co wymaga decyzji właściciela.
