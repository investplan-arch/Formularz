# Ocena eksperta przed złożeniem, 15.12.2026

Podstawa: `proo_2027_regulamin.txt` (kryteria PROO 1a, próg 80% punktów, definicja wydatków majątkowych, koszty niekwalifikowalne, terminy), `proo_1a_2027_oferta_pola_generatora.txt`, ustalenia o generatorze z `sprawy.md`. Plików wniosków nie zmieniałem.

Uwaga o limitach znaków: plik `proo_1a_2027_oferta_pola_generatora.txt` NIE zawiera żadnych limitów znaków dla PROO (w części III jest tylko znacznik [TABLE], limity „Max. 10.000 znaków” są wyłącznie w pliku NOWEFIO). Sprawdziłem więc pola według tego, co wiadomo: tytuł do 100 znaków, nazwa działania min. 10, sposób monitorowania min. 20 (sprawy.md), oraz orientacyjnie 10 000 znaków na pole opisowe (ten sam generator co NOWEFIO, limit dla PROO niepotwierdzony).

---

# 1. Fundacja Wysłuchani, PROO 1a ścieżka 1 (wersja 3)

## 1.1 Ocena merytoryczna (ślepa)

| Kryterium | Punkty | Uzasadnienie |
|---|---|---|
| 1. Adekwatność (25): diagnoza 10, cele PROO 10, statut 5 | 8 + 8 + 5 = **21** | Sześć konkretnych potrzeb organizacji z liczbami (zespół 38, 25, 15), dane EZOP II, brak liczby osób, którym odmówiono bezpłatnego terminu. |
| 2. Jakość działań (25): misja 10, spójność 10, harmonogram 5 | 9 + 8 + 4 = **21** | Działania wprost odpowiadają na potrzeby, ale działanie 6 nie ma kosztu, a część pozycji to koszty bieżące (subskrypcje, hosting). |
| 3. Wpływ (20): zasięg 5, spójność 5, wskaźniki 5, trwałość 5 | 4 + 4 + 4 + 3 = **15** | Dużo wskaźników, część z bazą, jeden mierzony sprawozdaniem za 2028 r. (po zadaniu), trwałość oparta na decyzji zarządu, której jeszcze nie ma. |
| 4. Wykonalność (20): potencjał 5, doświadczenie 5, zarządzanie 5, ryzyko 5 | 3 + 4 + 4 + 5 = **16** | Przychód 19,7 tys. zł przy dotacji 50 tys. zł, zarząd jednoosobowy, psycholodzy bez nazwisk, bardzo dobra tabela ryzyk. |
| 5. Budżet (10): niezbędne 4, racjonalne 4, ceny 2 | 4 + 3 + 2 = **9** → **8** po błędzie 10 miesięcy | Kalkulacje jednostkowe i stawki poniżej rynkowych, ale obsługa strony liczona za 10 miesięcy przy 9 miesiącach zadania, materiały plastyczne także na webinary. |
| **Suma** | **81 / 100** | Próg pozytywnej oceny to 80 pkt. Wniosek jest na granicy. |

Kryterium strategiczne: **+5 pkt** (brak dotacji PROO na rozwój instytucjonalny 2019 do 2026, Fundacja działa od 2024 r., deklaracja z formularza z 1.12.2026). Razem 86.

Ocena zakłada, że znaczniki [DO POTWIERDZENIA] znikają. Jeśli trafią do generatora, odejmuję 3 do 4 pkt (kryteria 1, 3, 4) i wniosek spada poniżej progu.

## 1.2 Kontrola formalna i rachunkowa

- `sumy_budzetu.py`: **bez rozbieżności** (wypisana tylko nazwa pliku). Ręcznie: rozwój instytucjonalny 28 800, statutowa 21 200, razem 50 000. Wiersze jednostka × stawka zgadzają się.
- Kwota 50 000 zł mieści się w 30 000 do 50 000 zł. Okres 1.04 do 31.12.2027 zgodny (start nie później niż 1.06.2027).
- Sprzęt: laptop 3 000 zł, drukarka 900 zł, nic powyżej 10 tys. zł, wkład własny finansowy niewymagany. Poprawnie.
- Oba rodzaje działań są (57,6% i 42,4%). Strategia w ścieżce 1 nieobowiązkowa, zaplanowana do 30.11.2027, obejmuje lata 2028 do 2030.
- Podmiot uprawniony: KRS 12.06.2024 (przed 1.11.2024), przychód poniżej 10 mln zł, brak dotacji podmiotowej. Działalność gospodarcza opisana i oddzielona.
- Spójność liczb: 421 + 411 = 832, 421/832 = 50,6% („ponad połowa”, zgadza się). 100 konsultacji = 100 godzin gabinetu. 8 warsztatów × 2 h = 16 h, 4 stacjonarne × 2 h = 8 h sali. 3 superwizje. 900 zł × 12 = 10 800 zł (trwałość). 30 plakatów i 200 ulotek w opisie, rezultatach i budżecie. Wszystko się zgadza poza punktami niżej.
- **Niespójność 1:** budżet lp. 6 „Obsługa strony” 10 miesięcy × 250 zł, a zadanie trwa 9 miesięcy (IV do XII).
- **Niespójność 2:** pole I.2 „wsparcie realizacji zadania”, a wkład własny 0 zł i wkład osobowy bez wyceny. W generatorze „Wsparcie” oznacza planowany wkład własny, „Powierzenie” jego brak.
- **Niespójność 3:** ryzyko „Start zadania przed rozstrzygnięciem” mówi „do tego czasu działania bez kosztów”, a budżet liczy koordynację 9 miesięcy i płatne konsultacje od kwietnia. Rozstrzygnięcie jest planowane na I półrocze 2027.
- Pozostało **6 znaczników [DO POTWIERDZENIA]**: część 3 (konsultacje w latach, zlecenia DK Żoliborz), działanie 2 (promocja), działanie 8 (godziny gabinetów), część 9 (psycholodzy), część 10 (trwałość).
- Oświadczenia VII pkt 12 (AI) i 13 (zewnętrzny podmiot odpłatnie przygotowujący ofertę): zaznaczyć zgodnie z prawdą, przy pkt 12 jest pole opisowe.

### Limity znaków pól (zadanie dodatkowe)

Pola przekraczające limit: **żadne pole nie przekracza limitu maksymalnego** (przy zastrzeżeniu z początku pliku). Długości:

| Pole / część wniosku | Znaki | Limit | Wynik |
|---|---|---|---|
| Tytuł zadania | 94 | 100 | OK |
| 3. Opis Wnioskodawcy (IV.1) | 4 084 | ok. 10 000 | OK |
| 4. Diagnoza potrzeb | 2 279 | ok. 10 000 | OK |
| 5. Cele | 888 | ok. 10 000 | OK |
| 6. Działania, łącznie | 5 872 | | OK |
| pojedyncze działania 1 do 9 | 630, 673, 653, 356, 357, 382, 331, 930, 563 | | OK |
| 8. Rezultaty (cała tabela z opisem zmiany) | 2 326 | | OK |
| 9. Zarządzanie, potencjał, ryzyka | 3 602 (kadra i potencjał 1 964, ryzyka 1 678) | ok. 10 000 | OK |
| 10. Trwałość, upowszechnianie, ewaluacja | 1 987 | ok. 10 000 | OK |
| 11. Budżet, opis (VI. Inne informacje) | ok. 1 100 | ok. 10 000 | OK |

Pola **poniżej minimum** (generator ich nie przyjmie, sposób monitorowania min. 20 znaków):

| Rezultat | Obecny sposób pomiaru | Znaki | Tekst do wklejenia |
|---|---|---|---|
| Bezpłatne warsztaty psychoedukacyjne | listy obecności | 15 | listy obecności z każdego warsztatu, raport z webinaru |
| Osoby z zespołu, które zostają do końca 2027 r. | lista zespołu | 13 | lista zespołu na 1.04.2027 i na 31.12.2027 |
| Darczyńcy wpłacający przez stronę | raport wpłat | 12 | raport wpłat z modułu darowizn na stronie |

Blokady generatora inne niż znaki:
- **Działanie 6 „Współpraca i sieć” nie ma kosztu**, a w generatorze PROO każde działanie musi mieć wydatek większy od 0 (sprawy.md, Matusik 14.12). Poprawka 1 niżej.
- Rezultat „co najmniej 12 z 15 osób zostaje”: wartość docelowa (12) niższa od bazowej (15), generator tego nie przyjmie. Wpisać bazę 0, docelową 12, a stan wyjściowy 15 w nazwie albo w sposobie monitorowania.

## 1.3 Błędy krytyczne

1. **Działanie 6 bez kosztu**: generator nie pozwoli zapisać wniosku. Nie grozi odrzuceniem, ale blokuje dzisiejsze wprowadzanie.
2. **Sześć znaczników [DO POTWIERDZENIA]**: jeśli trafią do pól, wniosek wygląda na niedokończony i przy progu 80 pkt to realne ryzyko oceny negatywnej.
3. **10 miesięcy obsługi strony w 9-miesięcznym zadaniu**: 250 zł za miesiąc spoza okresu realizacji to koszt niekwalifikowalny i widoczny błąd rachunkowy.

Odrzucenia formalnego nic nie grozi (podmiot uprawniony, kwota i terminy w limitach).

## 1.4 Pięć poprawek bez nowych danych od klienta

**Poprawka 1. Działania 2 i 6: połączyć (blokada generatora, do +1 pkt w kryterium 2).**
Obecnie: „**6. Współpraca i sieć organizacji zdrowia psychicznego** … Prowadzi koordynatorka z Prezeską, bez kosztów z dotacji.”
Usunąć działanie 6 jako osobne. Nazwa działania 2: `Koordynacja psychoedukacji i promocji, współpraca z organizacjami`. Na końcu opisu działania 2 dokleić:

> Koordynatorka z Prezeską prowadzą też współpracę z otoczeniem (05.2027 do 11.2027). Fundacja nawiąże stałą współpracę z co najmniej trzema organizacjami albo instytucjami zdrowia psychicznego i pomocy społecznej w Warszawie (porozumienia o wzajemnym kierowaniu odbiorców i wymianie informacji o bezpłatnej pomocy) i przystąpi do sieci albo porozumienia organizacji działających na rzecz zdrowia psychicznego.

Nowa numeracja: 1 Strategia, 2 Koordynacja i współpraca, 3 Superwizja i szkolenie, 4 Strona, 5 Wyposażenie, 6 Promocja (dawne 7), 7 Konsultacje (dawne 8), 8 Warsztaty (dawne 9). W części 10 dwa razy zamienić „(działanie 6)” na „(działanie 2)”. W harmonogramie skasować wiersz 6. Przypisanie kosztów: działanie 1 lp. 1; działanie 2 lp. 2 i 3; działanie 3 lp. 4 i 5; działanie 4 lp. 6 i 7; działanie 5 lp. 8, 9, 10; działanie 6 lp. 11 i 12; działanie 7 lp. 13 i 14; działanie 8 lp. 15, 16, 17.

**Poprawka 2. Budżet lp. 6: 9 miesięcy zamiast 10 (+1 pkt w kryterium 5).**
Obecnie: „Obsługa strony, treści, aktualizacje i darowizny online | miesiąc | 10 | 250 | 2 500”.
Wariant A (zalecany, niczego nie dopisuje, dotacja 49 750 zł):

| Lp. | Koszt | Jednostka | Liczba | Stawka | Dotacja | Wkład własny | Razem |
|---|---|---|---|---|---|---|---|
| 6 | Obsługa strony, treści, aktualizacje i darowizny online | miesiąc | 9 | 250 | 2 250 | 0 | 2 250 |
| | **Razem rozwój instytucjonalny** | | | | **28 550** | **0** | **28 550** |
| | **Razem** (z działalnością statutową 21 200) | | | | **49 750** | **0** | **49 750** |

Sprawdzenie: 2 880 + 8 100 + 4 500 + 1 275 + 2 500 + 2 250 + 675 + 3 000 + 900 + 720 + 1 350 + 400 = 28 550. 28 550 + 21 200 = 49 750. Udziały 57,4% i 42,6%. Wnioskowana kwota w polu I: 49 750 zł.

Wariant B (kwota zostaje 50 000 zł, jeśli właściciel woli): lp. 6 „Obsługa strony, treści i aktualizacje | miesiąc | 9 | 250 | 2 250” oraz nowy wiersz „Uruchomienie modułu darowizn online i stałych wpłat | usługa | 1 | 250 | 250”. Suma rozwoju instytucjonalnego bez zmian 28 800, razem 50 000. Moduł darowizn jest w opisie działania 4, ale cena 250 zł za uruchomienie jest wtedy naszym podziałem, nie ofertą.

**Poprawka 3. Usunąć sześć znaczników [DO POTWIERDZENIA] (chroni 3 do 4 pkt).** Teksty po zmianie:

- Część 3, skala: `Liczba bezpłatnych terminów zależy od czasu wolontariuszy, który maleje razem z zespołem.`
- Część 3, źródła finansowania: `Fundacja zrealizowała też kilka małych zleceń za około 2 do 3 tys. zł dla Domu Kultury Żoliborz i gminy pod Warszawą.`
- Działanie 2: `Osoba odpowiedzialna za promocję i komunikację, na umowie zlecenia około 10 godzin w miesiącu, prowadzi media społecznościowe, przygotowuje materiały o bezpłatnej pomocy i kontakt z darczyńcami.`
- Działanie 8 (po zmianie 7): skasować sam znacznik, zdanie przed nim zostaje.
- Część 9: `2 lub 3 psychologów na umowie prowadzących bezpłatne konsultacje w zadaniu, z dyplomem magistra psychologii.`
- Część 10: `Z tych wpływów zarząd planuje utrzymać w 2028 r. koordynację psychoedukacji (około 10 800 zł rocznie), a promocję przejmie koordynatorka z wolontariuszami. Ostateczny podział zarząd zapisze w strategii przyjmowanej do 30.11.2027.`

**Poprawka 4. Rezultaty pod generator: baza, typ, działanie, źródło (+1 do 2 pkt w kryterium 3).**
Zadanie jednoroczne, więc „Rok 2027” = wartość docelowa. Numery działań po poprawce 1.

| Nazwa rezultatu | Typ | Działanie | Baza | Docelowa | Sposób monitorowania |
|---|---|---|---|---|---|
| Strategia na lata 2028 do 2030 z planem finansowania niepublicznego przyjęta uchwałą zarządu | jakościowy | 1 | 0 | 1 | uchwała zarządu, dokument strategii |
| Strategia zawiera cel przychodu niepublicznego na 2028 r., co najmniej 24 tys. zł z konsultacji i darowizn | jakościowy | 1 | 0 | 1 | dokument strategii z planem finansowania |
| Bezpłatne konsultacje psychologiczne w zadaniu | ilościowy | 7 | 0 | 100 | rejestr konsultacji, oświadczenia uczestników |
| Osoby objęte bezpłatnymi konsultacjami | ilościowy | 7 | 0 | 35 | rejestr konsultacji, oświadczenia uczestników |
| Odsetek osób z poprawą samopoczucia po cyklu konsultacji | jakościowy | 7 | 0 | 60 | anonimowa skala od 1 do 10 na pierwszej i ostatniej konsultacji |
| Bezpłatne warsztaty psychoedukacyjne | ilościowy | 8 | 0 | 8 | listy obecności z każdego warsztatu, raport z webinaru |
| Uczestnicy warsztatów | ilościowy | 8 | 0 | 80 | listy obecności z każdego warsztatu, raport z webinaru |
| Odsetek ankietowanych uczestników deklarujących wzrost wiedzy o dbaniu o zdrowie psychiczne | jakościowy | 8 | 0 | 70 | ankieta po każdym warsztacie |
| Superwizje grupowe zespołu | ilościowy | 3 | 0 | 3 | listy obecności, umowa z superwizorem |
| Osoby z zespołu przeszkolone | ilościowy | 3 | 0 | 8 | lista obecności, zaświadczenia |
| Osoby z zespołu (stan wyjściowy 15), które zostają w Fundacji do 31.12.2027 | ilościowy | 2 | 0 | 12 | lista zespołu na 1.04.2027 i na 31.12.2027 |
| Nowi wolontariusze w zespole | ilościowy | 2 | 0 | 3 | lista zespołu, porozumienia wolontariackie |
| Porozumienia o współpracy (3) i udział w sieci (1) | ilościowy | 2 | 0 | 4 | podpisane porozumienia, potwierdzenie członkostwa |
| Działająca strona z darowiznami online | jakościowy | 4 | 0 | 1 | zrzuty ekranu, raport z systemu |
| Darczyńcy wpłacający przez stronę | ilościowy | 4 | 0 | 10 | raport wpłat z modułu darowizn na stronie |
| Zapisy na konsultacje i warsztaty przez platformę Twój Psycholog i formularz | ilościowy | 4 | 0 | 100 | raport z platformy i formularza |
| Wyświetlenia kampanii o bezpłatnej pomocy | ilościowy | 6 | 0 | 20 000 | statystyki kampanii w mediach społecznościowych |

Zmiana wobec wersji 3: przy celu przychodu na 2028 r. znika „sprawozdanie finansowe za 2028 r.” (pomiar po zakończeniu zadania, a wzór NIW wymienia dokument księgowy jako błędne źródło). „30 plakatów i 200 ulotek” to produkt, zostaje w opisie działania i budżecie.

**Poprawka 5. Pole I.2 i wiersz ryzyka (spójność, do +1 pkt w kryterium 4).**
- Pole „Forma realizacji”: wpisać `Powierzenie` (brak wkładu własnego), a w tabeli V wkład własny 0 we wszystkich wierszach. Nagłówek „Wkład osobowy” w części 6 zmienić na `Praca wolontariuszy (poza budżetem zadania)`, ostatnie zdanie: `Tej pracy nie wyceniamy i nie wykazujemy jako wkładu własnego.` Wiersz „Wkład osobowy” w części 1: `praca wolontariuszy opisana w części 9, poza budżetem`.
- Ryzyko „Start zadania przed rozstrzygnięciem konkursu”, obecnie: „zakupy i zlecenie strony po podpisaniu umowy z NIW-CRSO, do tego czasu działania bez kosztów”. Nowy tekst: `zakupy sprzętu i zlecenie strony dopiero po podpisaniu umowy z NIW-CRSO, do tego czasu Fundacja prowadzi konsultacje i koordynację w skali, na jaką pozwalają jej własne wpływy, a koszty od 1.04.2027 są kwalifikowalne zgodnie z regulaminem`.

## 1.5 Czego nie da się poprawić bez klienta

1. Ile osób w 2026 r. nie dostało bezpłatnego terminu i ile bezpłatnych konsultacji było w każdym roku. To 1 do 2 pkt w diagnozie.
2. Imiona i kwalifikacje psychologów prowadzących konsultacje w zadaniu (2 czy 3) oraz kto prowadzi promocję. 1 pkt w potencjale.
3. Z czego Fundacja zapłaci koordynatorce i psychologom od kwietnia do podpisania umowy (wynik konkursu w I półroczu 2027).
4. Decyzja zarządu o utrzymaniu koordynacji w 2028 r.
5. Nazwy, lata i kwoty zleceń DK Żoliborz i gminy.
6. Czy „10 miesięcy” obsługi strony było życzeniem Fundacji (wtedy wariant B poprawki 2).

Bez tych danych wniosek nadal warto złożyć. Po poprawkach 1 do 5 oceniam go na 83 do 85 pkt plus 5 strategicznych.

## 1.6 Werdykt

**ZŁOŻYĆ PO POPRAWKACH**: połączyć działanie 6 z działaniem 2, poprawić 10 miesięcy obsługi strony, usunąć sześć znaczników, wpisać rezultaty z bazą i źródłem co najmniej 20 znaków, forma „Powierzenie”.

---

# 2. Stowarzyszenie Polskich Weteranów Szermierki, PROO 1a ścieżka 2 (wersja 2)

Zastrzeżenie: według sprawy.md właściciel 15.12 o 10.51 pisał do klienta o „niższej kwocie i zmianach w budżecie”. Tych zmian nie ma w ocenianym pliku. Oceniam wersję 2 z kwotą 300 000 zł.

## 2.1 Ocena merytoryczna (ślepa)

| Kryterium | Punkty | Uzasadnienie |
|---|---|---|
| 1. Adekwatność (25) | 8 + 8 + 5 = **21** | Siedem dobrze opisanych problemów z danymi finansowymi za 2025 r., ale dwa znaczniki i brak liczby uczestników zawodów. |
| 2. Jakość działań (25) | 7 + 8 + 3 = **18** | Działania logiczne, część statutowa (turnieje) opisana jednym zdaniem, harmonogram tylko w trzech wierszach rocznych, działanie 8 bez kosztu. |
| 3. Wpływ (20) | 4 + 3 + 3 + 2 = **12** | Wskaźniki bez wartości bazowych i pośrednich, „co najmniej 165 członków” równa się stanowi obecnemu, trwałość i upowszechnianie w trzech zdaniach, brak planu finansowania koordynatorów po 2029 r. |
| 4. Wykonalność (20) | 4 + 4 + 3 + 4 = **15** | Mocny zarząd i 20 lat doświadczenia, ale nierozstrzygnięta sprawa wykonawcy systemu i znacznik przy jedynym opisanym projekcie. |
| 5. Budżet (10) | 3 + 2 + 1 = **6** | Poza koordynatorami same ryczałty roczne bez kalkulacji, 46,5% budżetu na dwa wynagrodzenia, system 40 000 zł bez specyfikacji, błędna kwalifikacja wydatku inwestycyjnego. |
| **Suma** | **72 / 100** | **Poniżej progu 80 pkt.** |

Kryterium strategiczne (ścieżka 2): premia przysługuje, jeśli SPWS nie dostało w PROO dotacji na rozwój instytucjonalny w ścieżce 2 lub 3 w edycjach 2025 do 2026 ani powyżej 60 tys. zł w edycjach 2019 do 2024. We wniosku nie ma o tym ani słowa. Do potwierdzenia u klienta i zaznaczenia w generatorze.

## 2.2 Kontrola formalna i rachunkowa

- `sumy_budzetu.py`: **bez rozbieżności**. Ręcznie: kolumny 2027, 2028, 2029 po 100 000, wiersze 93 000 + 46 500 + 19 000 + 56 000 + 16 000 + 16 000 + 39 500 + 8 000 + 6 000 = 300 000.
- Kwota 300 000 zł w limicie 150 000 do 300 000 zł, lata po 100 000 zł w limicie 50 000 do 100 000 zł.
- Okres 1.06.2027 do 31.12.2029 zgodny (start w 2027 r., koniec nie wcześniej niż 30.06.2029). Koordynatorzy 7 miesięcy w 2027 r.: 3 000 × 7 = 21 000, 1 500 × 7 = 10 500. Zgadza się.
- Ścieżka 2: rejestracja 2007 (przed 1.11.2023), przychód 199 888,64 zł w 2025 r. (co najmniej 150 000 zł). 140 329,64 + 45 065 + 14 494 = 199 888,64. Darowizny 22,5% („około 23%”), przychody spoza działalności statutowej 29,8% („około 30%” we wskaźniku). Zgadza się.
- Strategia obowiązkowa w ścieżce 2: jest, przyjęcie uchwałą w 2028 r., zakres 2028 do 2031 (co najmniej rok po zadaniu). Zgodne.
- Oba rodzaje działań są (statutowe to działanie 6, 39 500 zł).
- **Wydatek inwestycyjny: błąd.** Patrz 2.3 pkt 1.
- **Tytuł ma 123 znaki**, generator przyjmuje do 100.
- Sposób monitorowania poniżej 20 znaków w 8 z 10 rezultatów („uchwała zarządu” 15, „raport z systemu” 16 dwa razy, „raport z bazy” 13, „statystyki profili” 18, „listy obecności” 15, „pismo przewodnie” 16, „dokument” 8).
- Długości pól: diagnoza 5 094, działania 2 924, cele 975, rezultaty 1 499, potencjał 1 660. Żadne nie przekracza 10 000.
- Pozostały **4 znaczniki [DO POTWIERDZENIA]** (uczestnicy zawodów, kto wskazał SPWS na ME 2030, wykonawca systemu, grantodawca ligi).
- Pole I.2 Powierzenie albo Wsparcie nie jest wskazane, zależy od decyzji w 2.3 pkt 1.
- Oświadczenia VII pkt 12 i 13 zaznaczyć zgodnie z prawdą.

## 2.3 Błędy krytyczne

1. **System za 40 000 zł w 2027 r. to wydatek inwestycyjny, a wniosek twierdzi „brak wydatków inwestycyjnych, wkład własny nie jest wymagany”.** Regulamin zalicza do wydatków majątkowych wartości niematerialne powyżej 10 tys. zł o okresie użytkowania dłuższym niż rok, w tym wprost „autorskie prawa majątkowe, licencje, oprogramowanie komputerowe”. Przy wydatku inwestycyjnym wymagany jest wkład własny finansowy min. 10% wartości wydatku. NIW wymienia „błędną kwalifikację wydatków inwestycyjnych” wśród najczęstszych błędów, a obowiązek prawidłowego podziału na bieżące i majątkowe „ma kluczowe znaczenie dla poprawności formalnej”. Potrzebna decyzja klienta (poprawka 2). Pozycja 10 000 zł w 2028 r. jest dokładnie na granicy (nie przekracza), 6 000 zł w 2029 r. poniżej.
2. **Działanie 8 „Współpraca i rzecznictwo” nie ma kosztu**: generator nie zapisze wniosku.
3. **Dojazdy koordynatora na umowie zlecenia (6 000 zł)**: koszt niekwalifikowalny, „chyba że umowa określa zasady i sposób podróży służbowych” (koszty niekwalifikowalne pkt 14). We wniosku brak tego zdania.
4. **Tytuł 123 znaki** przy limicie 100.
5. **Cztery znaczniki [DO POTWIERDZENIA]** i ocena 72 pkt przy progu 80: w obecnym kształcie wniosek dostanie ocenę negatywną.

## 2.4 Fakty od klienta z 15.12 do naniesienia (gotowy tekst)

Fakty: w Łomiankach 190 mężczyzn i 33 kobiety; Aleksander Atanassow nie jest i nie był członkiem zarządu, jest zewnętrznym wykonawcą systemu; komisję regulaminową zarząd powołał w celu wspólnego określenia wymagań systemu, wchodzi do niej przedstawiciel zarządu.

Uwaga do liczb: w notatce z 14.12 (sprawy.md) było „190 weteranów, w tym 43 kobiety”. Stosuję wersję z 15.12 i nie podaję sumy, bo nie wiadomo, czy 190 to sami mężczyźni (razem 223), czy wszyscy.

**Miejsce 1. Część 2, pod kalendarzem zawodów.** Zastąpić „**[DO POTWIERDZENIA: liczba uczestników na zawodach w 2026 r.]**” tekstem:

> W turnieju EVF Circuit w Łomiankach (12 do 13.12.2026), zaliczanym jako II Puchar Polski Weteranów, wystartowało 190 mężczyzn i 33 kobiety.

Opcjonalnie dalej, z odpowiedzi klienta z 14.12 (sprawdzić z mailem przed wklejeniem): `W zawodach krajowych startuje od 80 do 140 zawodników. W I Pucharze Polski Weteranów w Opolu (26 do 27.09.2026) wystartowało 70 osób w szpadzie, 30 we florecie i 33 w szabli.`

**Miejsce 2. Część 2, problem 6 „Mistrzostwa Europy 2030”.** Po zdaniu „Wydarzenie może zgromadzić około 600 zawodników z blisko 30 europejskich federacji.” dopisać:

> Dla porównania największy turniej Stowarzyszenia w 2026 r., EVF Circuit w Łomiankach, zgromadził 190 mężczyzn i 33 kobiety.

(Słowo „największy” tylko, jeśli klient potwierdzi; bezpieczniej: `Dla porównania w turnieju EVF Circuit w Łomiankach w grudniu 2026 r. wystartowało 190 mężczyzn i 33 kobiety.`)

**Miejsce 3. Część 4, działanie 3, koniec akapitu.** Zastąpić „Wykonawcę wybierzemy w rozeznaniu rynku. **[DO POTWIERDZENIA: czy prace prowadzi członek zarządu, Pan Przemysław Korona…]**” tekstem:

> Wymagania systemu określa komisja regulaminowa, którą zarząd powołał w celu wspólnego określenia wymagań systemu. W jej skład wchodzi przedstawiciel zarządu. Dotychczasowe prace nad narzędziem prowadzi zewnętrzny wykonawca, Aleksander Atanassow, który nie jest i nie był członkiem zarządu Stowarzyszenia. Zlecenie prac finansowanych z dotacji poprzedzi rozeznanie rynku, a kolejne etapy prac odbiera zarząd.

**Miejsce 4. Część 7, „Zarządzanie”.** Po zdaniu „Za zadanie odpowiada zarząd, bieżąco prowadzi je koordynator.” dopisać:

> Wymagania systemu zawodów ustala komisja regulaminowa powołana przez zarząd w celu wspólnego określenia wymagań systemu, z udziałem przedstawiciela zarządu. System rozwija zewnętrzny wykonawca, który nie jest i nie był członkiem zarządu, więc zarząd zamawia i odbiera prace bez konfliktu interesów.

**Miejsce 5. Część 7, tabela ryzyk, nowy wiersz.**

> | Konflikt interesów przy zamówieniu systemu | wykonawca zewnętrzny spoza zarządu, wymagania określa komisja regulaminowa z przedstawicielem zarządu, rozeznanie rynku przed zleceniem, odbiór prac przez zarząd |

**Miejsce 6. Część 7, lista zarządu, wiersz Przemysława Korony.** Skoro wykonawcą jest osoba z zewnątrz, opis „Konsultant i programista” bez wyjaśnienia nadal sugeruje, że to on pisze system. Według notatki z 14.12 koordynuje prace z ramienia zarządu. Tekst: `Przemysław Korona, członek zarządu. Konsultant i programista. Z ramienia zarządu koordynuje prace nad systemem, nie jest jego wykonawcą.`

**Miejsce 7. Poza wnioskiem.** Skasować w notatce dla Stowarzyszenia i w części 9 pytanie 3 o Pana Koronę oraz pytanie 1 o liczbę uczestników.

Do rozważenia: nazwisko wykonawcy w ofercie obok „rozeznania rynku” może wyglądać na przesądzony wybór. Wariant bez nazwiska w miejscu 3: `Dotychczasowe prace nad narzędziem prowadzi zewnętrzny wykonawca, który nie jest i nie był członkiem zarządu Stowarzyszenia.` Otwarte pytanie z 14.12: czy Aleksander Atanassow sam zasiada w komisji regulaminowej i czy jest członkiem Stowarzyszenia. Jeśli zasiada w komisji, odbiór prac musi robić zarząd (tak jest w tekście wyżej), nie komisja.

## 2.5 Pięć poprawek dających najwięcej punktów

**Poprawka 1. Tytuł, działanie 8, dojazdy (blokady generatora i koszt niekwalifikowalny, +1 do 2 pkt).**
- Tytuł (99 znaków): `Silni weterani, silna organizacja. Rozwój Stowarzyszenia Polskich Weteranów Szermierki 2027 do 2029`
- Działanie 8 skasować jako osobne i dokleić do działania 2. Nazwa: `Koordynacja, profesjonalizacja zarządzania, współpraca i rzecznictwo`. Tekst na końcu działania 2:

> Koordynator z zarządem prowadzi też współpracę z klubami szermierczymi, samorządami, organizacjami pozarządowymi i europejskimi federacjami weteranów. Stowarzyszenie przygotuje propozycję przejrzystych zasad kwalifikacji do reprezentacji Polski weteranów opartych na rankingu, przedstawi ją Polskiemu Związkowi Szermierczemu i upowszechni wiedzę o współzawodnictwie weteranów. Umowa zlecenia koordynatora określi zasady i sposób rozliczania dojazdów na zawody.

- Przypisanie kosztów: działanie 1 ekspert ds. strategii; działanie 2 koordynator i dojazdy; działanie 3 system; działanie 4 doradca finansowy; działanie 5 koordynator komunikacji i materiały promocyjne; działanie 6 turnieje; działanie 7 szkolenia.

**Poprawka 2. System jako wydatek inwestycyjny z wkładem własnym (usuwa błąd krytyczny 1, +1 do 2 pkt w kryterium 5). Wymaga zgody zarządu na 4 000 zł własnych środków w 2027 r.**
Obecnie: „Brak wydatków inwestycyjnych, więc wkład własny nie jest wymagany.” oraz wiersz „Zintegrowany system… | 40 000 | 10 000 | 6 000 | 56 000”.
Nowy tekst nad tabelą: `Kwoty brutto. Rozwój systemu w 2027 r. (40 000 zł) jest wydatkiem inwestycyjnym, bo Stowarzyszenie nabywa oprogramowanie o wartości powyżej 10 tys. zł. Stowarzyszenie wnosi do niego wkład własny finansowy 4 000 zł, czyli 10% wartości wydatku. Pozostałe wydatki są bieżące.`
Nowe wiersze (dotacja):

| Pozycja | 2027 | 2028 | 2029 | Razem |
|---|---:|---:|---:|---:|
| Zintegrowany system zawodów, rankingów i bazy członków, rozwój (2027, wydatek inwestycyjny, wartość 40 000 zł, w tym wkład własny finansowy 4 000 zł) i utrzymanie | 36 000 | 10 000 | 6 000 | 52 000 |
| **Razem dotacja** | **96 000** | **100 000** | **100 000** | **296 000** |
| Wkład własny finansowy | 4 000 | 0 | 0 | 4 000 |
| **Wartość zadania** | **100 000** | **100 000** | **100 000** | **300 000** |

Sprawdzenie 2027: 21 000 + 10 500 + 8 000 + 36 000 + 4 000 + 0 + 12 500 + 2 000 + 2 000 = 96 000. Razem: 93 000 + 46 500 + 19 000 + 52 000 + 16 000 + 16 000 + 39 500 + 8 000 + 6 000 = 296 000. Limity roczne (50 000 do 100 000) i łączny (150 000 do 300 000) zachowane. Pole I.2: `Wsparcie`. W części 1 wiersze: „Wnioskowana dotacja 296 000 zł (96 000, 100 000, 100 000)”, „Wkład własny finansowy 4 000 zł w 2027 r. (10% wydatku inwestycyjnego na system)”. W tabeli V generatora dla 2027 r.: wydatki inwestycyjne w ramach dotacji 36 000, wkład własny finansowy 4 000.
Jeśli zarząd nie chce wkładu własnego, jedyna alternatywa to rozbicie prac tak, żeby żaden nabywany składnik oprogramowania nie przekraczał 10 000 zł. Tego nie da się uczciwie zapisać bez wyceny wykonawcy, więc nie rekomenduję.

**Poprawka 3. Rezultaty z bazą, wartościami rocznymi narastająco i źródłem min. 20 znaków (+2 do 3 pkt w kryterium 3).**
Numery działań po poprawce 1. Generator nie przyjmuje wartości niższych od bazowej.

| Nazwa rezultatu | Typ | Działanie | Baza | 2027 | 2028 | Docelowa | Sposób monitorowania |
|---|---|---|---|---|---|---|---|
| Strategia rozwoju SPWS 2028 do 2031 przyjęta uchwałą zarządu | jakościowy | 1 | 0 | 0 | 1 | 1 | uchwała zarządu, dokument strategii z planem finansowania |
| Odsetek zawodów SPWS obsłużonych w zintegrowanym systemie | ilościowy | 3 | 0 | 0 | 100 | 100 | raport z systemu, kalendarz zawodów SPWS |
| Ranking weteranów prowadzony w systemie bez ręcznego przepisywania wyników | jakościowy | 3 | 0 | 0 | 1 | 1 | raport z systemu, opublikowany ranking krajowy |
| Członkowie w bazie systemu z aktualnymi danymi i statusem składki | ilościowy | 3 | 0 | 0 | 165 | 165 | raport z bazy członków w systemie |
| Odsetek turniejów z budżetem przed zapisami i rozliczeniem w 30 dni | ilościowy | 4 | 0 | 0 | 100 | 100 | budżety i rozliczenia turniejów, raporty półroczne dla zarządu |
| Udział przychodów spoza opłat startowych (procent) | ilościowy | 5 | 30 | 30 | [do decyzji zarządu, nie mniej niż 30] | 40 | sprawozdania finansowe, zestawienie przychodów według źródeł |
| Publikacje w mediach społecznościowych tygodniowo | ilościowy | 5 | 0 | 0 | 2 | 2 | statystyki profili na Facebooku i Instagramie |
| Przeszkoleni sędziowie i wolontariusze (narastająco) | ilościowy | 7 | 0 | 0 | 20 | 40 | listy obecności ze szkoleń, programy szkoleń |
| Propozycja zasad kwalifikacji do reprezentacji weteranów przekazana PZS | jakościowy | 2 | 0 | 0 | 1 | 1 | dokument propozycji, pismo przewodnie do PZS |
| Plan przygotowań do mistrzostw Europy 2030 z kosztorysem i harmonogramem | jakościowy | 6 | 0 | 0 | 0 | 1 | dokument planu przyjęty przez zarząd |

Dwie wartości są moją propozycją, nie ma ich we wniosku: 20 przeszkolonych w 2028 r. (połowa z 40, bo budżet szkoleń jest równy w 2028 i 2029 r.) i baza 0 dla członków w nowej bazie (dziś dane są w Excelu). Bazy 0 przy publikacjach nie potwierdzam, wniosek mówi tylko o „braku systematycznej komunikacji”.

**Poprawka 4. Trwałość i upowszechnianie (+1 do 2 pkt w kryterium 3).**
Obecnie: „**Trwałość.** System zawodów i baza członków będą utrzymywane po 2029 r. z opłat startowych i składek…” (trzy zdania). Nowy tekst:

> **Trwałość.** Po 2029 r. system zawodów, rankingów i bazy członków utrzymujemy z opłat startowych i składek, zgodnie z planem finansowania w strategii. System zastępuje opłaty licencyjne za zewnętrzne narzędzia i ręczne przepisywanie wyników, więc jego utrzymanie nie jest nowym kosztem stałym. Strategia na lata 2028 do 2031 sięga dwa lata poza zadanie i wskaże, z jakich przychodów (sponsorzy, darowizny, składki, granty) Stowarzyszenie sfinansuje koordynację po zakończeniu dotacji. Procedury, wzory budżetów turniejów i oferta sponsorska zostają w organizacji niezależnie od składu zarządu.
>
> **Upowszechnianie.** Rezultaty i strategię publikujemy na weteraniszermierki.pl i w mediach społecznościowych oraz przedstawiamy co roku na walnym zebraniu. Ranking i propozycję zasad kwalifikacji przekazujemy klubom, Polskiemu Związkowi Szermierczemu i europejskim organizacjom weteranów.

**Poprawka 5. Harmonogram z podziałem na działania (+1 do 2 pkt w kryterium 2).** Tylko z informacji, które już są we wniosku:

| Działanie | VI do XII 2027 | 2028 | 2029 |
|---|---|---|---|
| 1. Strategia | ankieta członków | dwa warsztaty, przyjęcie uchwałą | przegląd strategii |
| 2. Koordynacja, współpraca i rzecznictwo | start koordynacji, procedury | propozycja zasad kwalifikacji dla PZS | koordynacja, podsumowanie rezultatów |
| 3. Zintegrowany system | rozwój, test na jednym turnieju | pełne działanie, ranking i baza członków | utrzymanie |
| 4. Budżetowanie zawodów | wzór budżetu turnieju | budżet i rozliczenie każdego turnieju, raporty półroczne | jak w 2028 |
| 5. Komunikacja i sponsorzy | start komunikacji | oferta sponsorska, co najmniej 2 publikacje tygodniowo | raporty zasięgu, baza sponsorów |
| 6. Turnieje i przygotowanie do ME 2030 | turnieje jesienne | turnieje | turnieje, plan przygotowań do ME 2030 |
| 7. Szkolenia sędziów i wolontariuszy | | szkolenia | szkolenia |

## 2.6 Pozostałe znaczniki, teksty z odpowiedzi klienta z 14.12 (sprawy.md, sprawdzić z mailem)

- Problem 6, zamiast znacznika: `Europejska federacja weteranów EVF pismem z 4.12.2026 zaprosiła SPWS do organizacji drużynowych mistrzostw Europy weteranów w dniach 29.05 do 3.06.2030 (około 120 drużyn, 16 plansz). To zaproszenie, a nie przyznanie organizacji.` Wtedy w zdaniu wcześniej „zostało wstępnie wskazane jako kandydat” zamienić na „zostało zaproszone do organizacji”.
- Część 7, doświadczenie, zamiast znacznika: `W 2025 r. Stowarzyszenie zrealizowało projekt amatorskiej ligi szermierczej dofinansowany przez Ministerstwo Sportu i Turystyki w programie „Aktywność dla Każdego” (dotacja 45 000 zł, koszt całkowity 147 480 zł).`

## 2.7 Czego nie da się poprawić bez klienta

1. Zgoda zarządu na wkład własny finansowy 4 000 zł w 2027 r. (poprawka 2). **Bez tej decyzji nie składać.**
2. Kalkulacje jednostkowe: system (etapy albo godziny i stawka), ekspert ds. strategii, doradca finansowy, szkolenia (ile, dla ilu osób), turnieje (ilu sędziów, ile sal), dojazdy (ile wyjazdów). Bez nich kryterium 5 zostaje na 6 do 7 pkt, a w generatorze trzeba wpisać „usługa, 1 sztuka”.
3. Czy SPWS dostało kiedykolwiek dotację PROO (kryterium strategiczne).
4. Czy Aleksander Atanassow zasiada w komisji regulaminowej i czy jest członkiem Stowarzyszenia.
5. Czy 190 w Łomiankach to mężczyźni (razem 223), czy wszyscy uczestnicy.
6. Czy koordynatorem zadania albo komunikacji będzie członek zarządu (wynagrodzenie członka władz z dotacji ekspert odczyta jako konflikt interesów).
7. Ile kosztuje dziś COMPETIT i obsługa biura zawodów rocznie. Ta liczba najmocniej uzasadniłaby 56 000 zł na system.
8. Jaka jest ostateczna kwota po mailu właściciela z 10.51 (niższa kwota). Przy każdej zmianie trzymać 50 000 do 100 000 zł na rok i przeliczyć wkład własny 10% od wydatku na system.

Czy warto złożyć bez tych danych: tak, jeśli zarząd zgodzi się na pkt 1 i wejdą poprawki 1 do 5 oraz fakty z 2.4 i 2.6. Wtedy oceniam wniosek na 79 do 83 pkt, czyli na granicy progu. Z kalkulacjami z pkt 2 doszłyby 2 do 3 pkt.

## 2.8 Werdykt

**NIE SKŁADAĆ, dopóki** system nie zostanie wykazany jako wydatek inwestycyjny z wkładem własnym 4 000 zł (albo zarząd nie zdecyduje inaczej), tytuł nie zostanie skrócony do 100 znaków, działanie 8 nie dostanie kosztu, a znaczniki nie znikną; po tych zmianach i poprawkach 3 do 5 **ZŁOŻYĆ**.
