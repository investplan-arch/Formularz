# Dotacje na start firmy: czy w to wchodzić (31.12.2026)

Pytanie właściciela: czy iść w start firmy, ile naborów rusza z nowym rokiem i czy każdy urząd pracy ogłasza nabór. Terminy bieżące są w `nabory.md`, sekcja „Aktualizacja 31.12.2026”.

## Jak sprawdzano

- Strony główne i aktualności urzędów pracy z listy `narzedzia/nabory/urzedy-pracy.json` (340 adresów). 9 adresów z listy przekierowuje na stronę Jędrzejowa (błędne: gorzowwielkopolski, nowydworgdanski, olsztyn, ostrowiecswietokrzyski, pupbydgoszcz, pupbytom, pupdabrowagornicza, pupostroleka, puptarnobrzeg; poprawne to m.in. gorzow, mupolsztyn, ostrowiec, bydgoszcz, bytom), a Prudnik nie oddał treści. Nowy Dwór Gdański nie ma znalezionego poprawnego adresu.
- Przeczytane 345 ogłoszeń o starcie firmy i 160 innych z 2027 w tytule.
- Kiedy ruszało w 2026: losowo po 4 urzędy z województwa (64), z czego 54 z pełnym archiwum od początku roku, a w 36 dało się odczytać datę pierwszego naboru. Ograniczenie: urząd mógł ogłosić nabór poza aktualnościami.

## Wyniki

1. **Nie każdy urząd rusza w styczniu.** W próbie 36 urzędów pierwszy nabór w 2026 to luty 7, marzec 14, kwiecień 9, maj 5, czerwiec 1. Styczeń 0. Dwa z nich (Oleśnica, Nowa Sól) to nabory PFRON.
2. **Na 2027 daty dotacji podały cztery urzędy pracy:** Turek 11 do 15.01 (tylko uczestnicy projektu dla zwalnianych z grupy ZE PAK), Leszno od 14.01, Zabrze 22 do 26.02, Kielce 22 do 24.03. Reszta czeka na podział pieniędzy.
3. **Nabory są krótkie.** PUP Łódź 9.03.2026 otworzył nabór na 10 mln zł o 8.30 i wstrzymał go tego samego dnia o 15.00, bo wniosków było więcej niż pieniędzy. Gliwice 30 i 31.03 (70 dotacji po 38 tys. zł), Opole 14 i 15.04 (199 wniosków, 80 dotacji, czyli 40%).
4. **Pożyczki Wsparcie w starcie 11.01.2027 o 8.00:** małopolskie i podkarpackie (frrr.pl), śląskie i opolskie (fgsa.pl). FRW 27.08.2026 wstrzymał nabór tego samego dnia, a wniosków było dużo więcej niż środków.

## Wielkość rynku

- Z rejestru bezrobotnych wyrejestrowano z powodu dotowanej działalności 32,6 tys. osób w 2023, 33,1 tys. w 2024 i 20,1 tys. od stycznia do września 2025 (odpowiedź ministerstwa na interpelację 13155 z 22.12.2025, api.sejm.gov.pl).
- Pieniądze na aktywizację w projekcie budżetu 2027: 2,3 mld zł, o 150 mln więcej niż w 2026, ale mniej niż 3,65 mld w 2025 (Konwent Marszałków, zyciepw.pl). To pula na wszystkie formy, nie tylko dotacje.

## Konkurencja

- Wniosek do urzędu pracy to najczęściej 1000 do 1500 zł płatne niezależnie od wyniku (`2026-12-15_ceny_konkurencji.md`). Nasze 850 zł na start i 1050 zł po przyznaniu odpowiada na obawę „zapłacę i zostanę z niczym”.
- Urzędy pomagają za darmo i odradzają płatne firmy. PUP Sosnowiec pisał 12.10 i 9.11.2026 o „wątpliwej jakości płatnych usługach firm zewnętrznych” i zapraszał na bezpłatny instruktaż.

## Nasze liczby

- Wsparcie w starcie: 82 rozmowy, 49 podanych cen, 34 linki, 0 wpłat. Wszyscy płacący w tym okresie to organizacje (`2026-12-15_nowe_rynki.md`).
- Komentarze pod postem o starcie nie są więc dowodem, że ludzie zapłacą.

## Wniosek

Nie przestawiać firmy na start działalności. Zrobić jeden tani test przez formularz, bo popyt jest masowy, a sezon to luty do kwietnia. Do 18.01 pierwszeństwo mają wnioski do ministerstwa i organizacje.

Test: jeden post z formularzem, pytania o powiat, status w urzędzie pracy, firmę w ostatnich 12 miesiącach, pomysł i kwotę. Odpowiadamy tylko osobom, które spełniają warunki. Próg: 2 wpłaty z pierwszych 20 pasujących zgłoszeń, inaczej kończymy.

## Do poprawy na naszej stronie

Zbieracz naborów urzędów pracy zwrócił 0 pozycji 24, 25, 26, 27, 28 i 30.12, więc strona nie pokazuje dotacji z urzędów. Pomija też adresy z `/-/asset_publisher/`, a 9 adresów w liście urzędów jest błędnych. Zmiana wymaga scalenia do `main`, czyli zgody właściciela.
