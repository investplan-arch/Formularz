# Ocena eksperta przed złożeniem, 15.12.2026

Oceniane pliki (tylko odczyt, nic nie zmieniono):
1. `maxdance/MaxDance_NOWEFIO_2027_wersja_generator.md` (NOWEFIO 2027, Priorytet 2)
2. `jemielnica/Jemielnica_PROO_1a_2027_wersja_2.md` (PROO 1a 2027, ścieżka 1)

Podstawa: `nowefio_2027_p2-4_regulamin.txt`, `proo_2027_regulamin.txt` i pliki pól generatora. Punktacja to ocena ślepa jednego eksperta, czyli szacunek, a nie wynik NIW. W obu konkursach próg to 80% punktów merytorycznych.

---

# 1. MAX DANCE, NOWEFIO 2027, Priorytet 2, „Tańczymy dla wspólnoty”

## 1.1 Ocena merytoryczna (ślepa)

| Kryterium (regulamin, tabela kryteriów merytorycznych) | Punkty | Max | Uzasadnienie |
|---|---|---|---|
| 1a. Wpisuje się w cel Programu | TAK | TAK/NIE | Zaangażowanie rodziców i wolontariuszy jest celem głównym. |
| 1b. Wpisuje się w Priorytet 2 | TAK | TAK/NIE | Rodziny, dzieci, wolontariat, więzi lokalne. |
| 1c. Adekwatność do potrzeb, diagnoza | 10 | 16 | Diagnoza ma 4 krótkie akapity bez źródeł i prawie bez liczb, a duża część budżetu (sala, stroje, turnieje) finansuje bieżącą działalność klubu. |
| 1d. Cele poprawnie sformułowane i realne | 4 | 6 | Cele szczegółowe to produkty bez wartości wyjściowych, a 300 dzieci rocznie to stan obecny (dziś „około 300”). |
| 1e. Grupa i liczba beneficjentów | 4 | 6 | Grupy opisane jasno, ale 1 500 odbiorców to szacunek bez podstawy, a rekrutacja nie pokazuje przyrostu. |
| 2a. Spójność działań z problemami | 8 | 12 | Rada Rodziców, asystenci i pokazy we wsiach odpowiadają na diagnozę, inicjatywy są opisane ogólnie, wyjazdy na turnieje słabo wiążą się z Priorytetem. |
| 2b. Przejrzystość harmonogramu | 4 | 6 | Większość działań ma termin „VI 2027 do XII 2029”, bez miesięcy wydarzeń i spotkań Rady. |
| 2c. Wykonalność terminów | 4 | 5 | Terminy realne, najem zgrany z rokiem szkolnym. |
| 2d. Trafność analizy ryzyka | 2 | 3 | 5 ryzyk, brak ryzyka niskiej rekrutacji wolontariuszy i pracy jednej trenerki w 18 grupach. |
| 2e. Sposoby minimalizacji ryzyka | 2 | 2 | Konkretne i adekwatne. |
| 3a. Wpływ na uczestników i interesariuszy | 6 | 10 | Zmiana „z odbiorców we współorganizatorów” jest dobra, ale opisana w 2 akapitach i bez miar zmiany. |
| 3b. Rezultaty mierzalne i realne | 2 | 3 | Liczby są, jedyny wskaźnik jakościowy ma znacznik [DO POTWIERDZENIA]. |
| 3c. Wskaźnik i sposób pomiaru | 1 | 2 | Brak wartości wyjściowych, „szacunek liczby odbiorców” jako źródło. |
| 3d. Rezultaty a cel projektu | 2 | 3 | Powiązane, ale większość mierzy działania, nie zmianę. |
| 3e. Trwałość | 2 | 2 | Sprzęt zostaje, Rada i asystenci działają dalej, wskazane źródła finansowania. |
| 4a. Zdolność realizacji (0 do 15) | 11 | 15 | 15 lat działalności i zadania publiczne trzech samorządów, ale bez kwot i lat, a dotacja 200 tys. zł przy przychodzie 141 tys. zł. |
| 4b. Wymagania wobec kluczowych osób | 3 | 5 | Kwalifikacje tylko trenerki, koordynator i sekretarz bez kompetencji, brak wymagań wobec asystentów i wykonawców. |
| 5a. Koszty racjonalne | 0 | 1 | Ryczałt 25% (50 000 zł) i operator kamery na 8 wydarzeniach (16 000 zł) bez uzasadnienia. |
| 5b. Stawki adekwatne i realne | 1 | 1 | Stawki rynkowe. |
| 5c. Brak kosztów niekwalifikowalnych | 1 | 1 | Brak, z zastrzeżeniem słowa „zestaw airtrack” (patrz 1.3). |
| 5d. Rozwój instytucjonalny | 1 | 1 | Nie zaplanowano, więc 1 punkt z urzędu (przypis 13 regulaminu). |
| **Razem** | **68** | **100** | **Próg 80. Wniosek w obecnej wersji jest poniżej progu.** |

Kryterium strategiczne (Priorytet 2): cel główny nie dotyczy Funduszu Młodzieżowego ani Korpusu Solidarności, zdanie jest w ofercie wprost. **5 z 5 punktów.**

## 1.2 Kontrola formalna i rachunkowa

- `python3 narzedzia/sumy_budzetu.py`: brak rozbieżności (skrypt nie wypisał żadnej linii). Sumy przeliczone też ręcznie: 2027 r. 37 500 + 12 500 = 50 000, 2028 r. 56 250 + 18 750 = 75 000, 2029 r. 56 250 + 18 750 = 75 000, razem 200 000 zł. Zgadza się.
- Kwota dotacji: przychód 141 054 zł, czyli powyżej 100 tys. zł, limit 200 000 zł. Zgodne. Kwoty roczne 50, 75 i 75 tys. zł mieszczą się w przedziale 50 do 150 tys. zł.
- Okres 1.06.2027 do 31.12.2029: start w 2027 r., koniec po 30.06.2029, powyżej 6 miesięcy. Zgodne.
- Kategoria II: 25,0% w każdym roku (limit 25%, liczony co roku). Zgodne, ale na samej granicy, więc przy każdym obcięciu dotacji przez NIW ryczałt trzeba przeliczyć. Ryczałt jest formą wymaganą przez regulamin.
- Rozwój instytucjonalny: 0 zł (limit 20%). Zgodne.
- Sprzęt powyżej 10 tys. zł: żadna pozycja nie przekracza (najwyższa 5 600 zł). Cztery elementy airtrack razem 14 600 zł, nazwane w tekście „zestawem” (ryzyko, patrz 1.3).
- Limity znaków: wszystkie liczniki w pliku przeliczone i zgodne (749/1000, 2222/10000, 609/1000, 1266/10000, 1055/10000, 1275/5000, 788, 341, 583, 854, 1770, 1177, 206). Tytuł 22 znaki (limit 25).
- Spójność liczb: rekwizyty 30 + 20 + 20 = 70, stroje 15 + 175 + 175 = 365, wydarzenia 2 + 3 + 3 = 8, pokazy 4 + 4 = 8, najem 5 + 10 + 10 miesięcy, organizacje 5 + 7 + 2 = 14, beneficjenci 300 + 1 500 = 1 800, Rada raz na kwartał od IX 2027 daje 10 spotkań. Zgadza się.
- Uwagi do spójności: 365 strojów przy 300 dzieciach bez wyjaśnienia; materiały do inicjatyw 2 550 zł i 1 550 zł bez kalkulacji; „wolontariat” jako jedna kwota roczna bez rozbicia.
- Znaczniki [DO POTWIERDZENIA]: 8 (data rejestracji, sfera w statucie, telefon organizacji, WWW, telefon osoby do wyjaśnień, dostępność sali w polu o dostępności, wskaźnik 60%, kwoty zadań publicznych w IV.1).

## 1.3 Błędy krytyczne

1. **Brak daty rejestracji** (pierwszy ekran generatora) i telefonów. Bez tego oferty nie da się złożyć. Regulamin wyklucza organizacje zarejestrowane po 31.12.2025, tu to nie grozi (działa od 2011 r.), ale pole jest obowiązkowe.
2. **Trzy znaczniki [DO POTWIERDZENIA] w polach opisowych** (dostępność, rezultat jakościowy, IV.1). Wklejone do generatora obniżą ocenę. Trzeba je usunąć albo zastąpić (gotowe teksty niżej).
3. **Ryzyko, nie pewny błąd: „zestaw airtrack” za 14 600 zł.** Wydatki majątkowe (środki trwałe powyżej 10 tys. zł) są w NOWEFIO niekwalifikowalne. Każdy element kosztuje mniej, ale słowo „zestaw” zachęca eksperta do potraktowania zakupu jako jednego środka trwałego. Słowo pada w trzech miejscach i trzeba je usunąć (poprawka 4).
4. **Merytorycznie: 68 punktów przy progu 80.** To nie jest błąd formalny, ale w tej wersji oferta nie przechodzi oceny.

Sfera pożytku w statucie: jeśli „kultura fizyczna” nie jest w statucie, zadanie wychodzi poza działalność statutową. Do sprawdzenia w statucie przed złożeniem.

## 1.4 Poprawki bez nowych danych od klienta

### Poprawka 1. Pole „Opis potrzeby wskazującej na zasadność realizacji zadania”, ostatni akapit (cele). Do 4 punktów (1c, 1d).

Obecnie: „Cel główny to zwiększenie zaangażowania dzieci, rodziców i wolontariuszy (...) Cele szczegółowe to udział co najmniej 300 dzieci rocznie (...)”

Nowy tekst w miejsce całego ostatniego akapitu (około 1 500 znaków, pole zostaje poniżej 4 000 z 10 000):

> Cel główny to zwiększenie zaangażowania dzieci, rodziców i wolontariuszy z powiatu węgrowskiego w życie lokalnych społeczności przez wspólne zajęcia taneczne i gimnastyczne, wydarzenia dla mieszkańców i inicjatywy organizowane przez samych uczestników, w okresie od 1.06.2027 do 31.12.2029.
>
> Cele szczegółowe.
>
> 1. Bezpłatny i regularny udział co najmniej 300 dzieci rocznie w zajęciach w 18 grupach w Węgrowie i w miejscowościach partnerskich, w każdym roku projektu. Dziś działalność finansują zadania publiczne, składki i wpłaty rodziców, brakuje strojów, rekwizytów i sprzętu, a część rodzin nie udźwignie kosztów wyjazdów.
>
> 2. Stała rola rodziców i wolontariuszy. Dziś stowarzyszenie opiera się na kilku wolontariuszach, a przy wydarzeniach pomagało 8 rodzin bez stałej roli. Do końca 2029 r. działa Rada Rodziców, która odbyła co najmniej 10 spotkań, a co najmniej 15 wolontariuszy ma porozumienia, w tym starsze tancerki i tancerze przeszkoleni jako asystenci.
>
> 3. Wydarzenia także poza Węgrowem. Dziś wydarzenia odbywają się głównie w Węgrowie. Do końca 2029 r. uczestnicy i rodzice współorganizują 8 wydarzeń dla co najmniej 1 500 mieszkańców, 8 pokazów w miejscowościach partnerskich i co najmniej 6 własnych inicjatyw.
>
> Osiągnięcie celów mierzymy listami obecności, protokołami Rady, porozumieniami wolontariackimi, dokumentacją wydarzeń i ankietami dla rodziców (startową w 2027 r., roczną w 2028 r. i końcową w 2029 r.). Cel główny nie dotyczy działań Funduszu Młodzieżowego ani Korpusu Solidarności.

### Poprawka 2. Tabela III.4, kolumna „Planowany termin realizacji”. Do 2 punktów (2b).

Obecnie: „VI 2027 do XII 2029” przy działaniach 1, 2, 3, 5 i 8.

Nowe wpisy:

| Lp. | Planowany termin realizacji |
|---|---|
| 1 | VI 2027, IX do XII 2027, I do VI i IX do XII 2028, I do VI i IX do XII 2029 |
| 2 | Elementy airtrack VI do XII 2027. Rekwizyty i stroje w każdym roku, 2027 do 2029 |
| 3 | Gala VI 2027, Mikołajki XII 2027. Dzień Tańca IV, Gala VI i Mikołajki XII w latach 2028 i 2029 |
| 4 | 2028 i 2029, po 4 pokazy w roku, terminy ustalane z wyprzedzeniem z ośrodkami kultury |
| 5 | Spotkania Rady raz na kwartał: IX i XII 2027, III, VI, IX i XII 2028, III, VI, IX i XII 2029. Szkolenie z pierwszej pomocy i porozumienia w każdym roku |
| 6 | 2028 i 2029, co najmniej 6 inicjatyw |
| 7 | Jesień 2027, wiosna i jesień 2028, wiosna i jesień 2029 |
| 8 | Informacja stale od VI 2027. Ankieta startowa 2027, ankieta roczna 2028, ewaluacja końcowa do XII 2029 |

Miesiące wydarzeń pochodzą z oferty (Dzień Tańca w kwietniu, Gala w czerwcu, Mikołajki). Miesiące spotkań Rady wynikają z zapisu „raz na kwartał, co najmniej 10 spotkań”; klient może je przesunąć.

### Poprawka 3. Tabela III.6 „Dodatkowe informacje dotyczące rezultatów”. Do 2 punktów (3b, 3c).

Obecnie: „[DO POTWIERDZENIA: proponujemy 60% ankietowanych rodziców]” oraz wartości bez punktu wyjścia.

Nowe wpisy w kolumnie „wartość docelowa” i „sposób monitorowania” (nazwy rezultatów bez zmian):

| Nazwa rezultatu | Wartość docelowa | Sposób monitorowania |
|---|---|---|
| Liczba wolontariuszy (obowiązkowy) | 15 (stan wyjściowy: kilku wolontariuszy) | Porozumienia wolontariackie, zestawienie na koniec każdego roku |
| Dzieci w regularnych zajęciach | co najmniej 300 w każdym roku, w 18 grupach | Listy obecności z każdej grupy |
| Spotkania Rady Rodziców | 10 (stan wyjściowy 0, Rada nie istnieje) | Protokoły spotkań z listą obecnych |
| Wydarzenia dla mieszkańców | 8, co najmniej 1 500 odbiorców łącznie | Dokumentacja zdjęciowa i wideo, liczenie odbiorców na każdym wydarzeniu |
| Rodzice deklarujący większe zaangażowanie w życie lokalne | co najmniej 60% rodziców, którzy wypełnili ankietę końcową | Porównanie ankiety startowej (2027), rocznej (2028) i końcowej (2029) |

Wskaźnik 60% jest już propozycją w ofercie, tu tylko znika znacznik. Klient musi go zaakceptować jednym słowem.

### Poprawka 4. Pole VI „Inne działania (...) kalkulacja” oraz słowo „zestaw”. Do 1 punktu (5a) i usunięcie ryzyka kosztu niekwalifikowalnego.

a) W trzech miejscach (opis działania 2 w III.4, pole „Co będzie bezpośrednim efektem” i pole VI) zamienić „zestaw airtrack” na:

> cztery elementy airtrack (ścieżka, kwadrat, skos i mata), każdy kupowany osobno

W polu VI zdanie „Zestaw airtrack to osobne produkty, czyli ścieżka 5 000 zł (...) każdy poniżej 10 000 zł.” zastąpić:

> Sprzęt airtrack to cztery osobne produkty kupowane i ewidencjonowane oddzielnie, czyli ścieżka 5 000 zł, kwadrat 5 600 zł, skos 2 000 zł i mata 2 000 zł. Każdy kosztuje mniej niż 10 000 zł, więc nie jest wydatkiem majątkowym.

b) Na końcu pierwszego akapitu pola VI dopisać:

> Rejestracja wideo służy upowszechnianiu rezultatów, bo relacje z wydarzeń publikujemy w mediach społecznościowych stowarzyszenia, przez szkoły partnerskie i ośrodki kultury. Materiały do inicjatyw dzieci i rodziców to razem 4 100 zł na co najmniej 6 inicjatyw, czyli do około 680 zł na jedną.

c) Zdanie „Koszty obsługi to ryczałt 25% dotacji w każdym roku. Pokrywa koordynację, księgowość i rozliczenie projektu oraz telefon i internet.” zastąpić:

> Koszty obsługi to ryczałt 25% dotacji w każdym roku, razem 50 000 zł na 31 miesięcy, czyli średnio około 1 613 zł miesięcznie. Pokrywa wynagrodzenie koordynatora, księgowość z wyodrębnioną ewidencją dotacji, rozliczenie i sprawozdania z trzech lat oraz telefon i internet. Ze względu na 13 miejsc zajęć, 14 placówek partnerskich i trzy lata rozliczeń jest to poziom niezbędny.

Liczba 13 miejsc wynika z pola „Miejsce realizacji” (sala w Węgrowie, 5 szkół, 7 przedszkoli). Pole po zmianach ma około 1 900 znaków z 10 000. Budżet bez zmian, sumy bez zmian.

### Poprawka 5. Pole IV.2 „Zasoby kadrowe (...)”, pole o dostępności i pole IV.1. Do 2 punktów (4b, 2d).

a) W IV.2 po akapicie „Zasoby kadrowe” dopisać:

> Wymagania wobec osób realizujących zadanie. Zajęcia prowadzi osoba z wykształceniem pedagogicznym i uprawnieniami instruktorskimi, które ma trenerka. Asystentami zostają starsi uczestnicy po szkoleniu z pierwszej pomocy i za zgodą rodziców. Szkolenie z pierwszej pomocy zamawiamy u wykonawcy uprawnionego do jego prowadzenia, a przewóz dzieci u licencjonowanego przewoźnika. Każdy wolontariusz podpisuje porozumienie i jest objęty ubezpieczeniem NNW.

b) W IV.2 w akapicie „Ryzyka i odpowiedzi” dopisać na końcu:

> Mniej chętnych wolontariuszy niż 15 (zaproszenie na pierwszym spotkaniu Rady Rodziców, nabór wśród starszych uczestników za zgodą rodziców, ponowne zaproszenie na początku każdego roku szkolnego).

c) W polu o dostępności usunąć zdanie ze znacznikiem „[DO POTWIERDZENIA: czy sala w Węgrowie (...)]”. Jeśli klient nie odpowie, w to miejsce:

> Potrzeby dzieci i rodziców związane z poruszaniem się zbieramy przy zapisach i przed każdym wydarzeniem ustalamy je z gospodarzem miejsca.

d) W IV.1 usunąć znacznik „[DO POTWIERDZENIA: kwoty wybranych zadań publicznych i lata realizacji]”, jeśli klient nie poda kwot.

Szacunek po poprawkach 1 do 5: około 76 do 79 punktów. Bez danych z punktu 1.5 próg 80 pozostaje niepewny.

## 1.5 Czego nie da się poprawić bez danych klienta

1. Data wpisu do ewidencji Starosty Węgrowskiego, telefon organizacji i osoby do wyjaśnień, adres strony albo profilu. **Bez daty i telefonu oferty nie da się złożyć.**
2. Czy sfera „wspieranie i upowszechnianie kultury fizycznej” jest w statucie.
3. Kto prowadzi 18 grup w 13 miejscach. Oferta wymienia jedną trenerkę bez wynagrodzenia, co ekspert uzna za słaby punkt wykonalności (4a). Jeśli są inni instruktorzy, trzeba ich nazwać.
4. Doświadczenie koordynatora i sekretarz w rozliczaniu dotacji (1 zdanie o każdej osobie).
5. Kwoty i lata 3 największych zadań publicznych (IV.1), liczba odbiorców Gali albo Mikołajek z ostatniego roku (podstawa dla 1 500 odbiorców).
6. Dlaczego 365 strojów przy 300 dzieciach.
7. Czy sala i miejsca wydarzeń są dostępne dla osób na wózku.

Ocena: z odpowiedziami na 3, 4 i 5 oferta realnie przekracza 80 punktów. Bez nich warto złożyć (koszt złożenia jest zerowy, kryterium strategiczne daje 5 punktów), ale szansa na próg jest niska.

## 1.6 Werdykt

**ZŁOŻYĆ PO POPRAWKACH 1 do 5, pod warunkiem uzupełnienia daty rejestracji i telefonów; w obecnej wersji oferta ma około 68 punktów i nie osiąga progu 80.**

---

# 2. Jemielnickie Stowarzyszenie Muzyczne, PROO 1a 2027, ścieżka 1

## 2.1 Ocena merytoryczna (ślepa)

| Kryterium (regulamin PROO, „Kryteria oceny merytorycznej wniosków PROO 1a”) | Punkty | Max | Uzasadnienie |
|---|---|---|---|
| 1a. Problemy i potrzeby zidentyfikowane i uzasadnione | 6 | 10 | Cztery bariery i SWOT są czytelne, ale bez liczb (koszt kopiowania, liczba utworów), ze znacznikami w treści i ze sprzecznością: tablety mają chronić przed deszczem i wiatrem. |
| 1b. Założenia adekwatne do celów PROO | 8 | 10 | Strategia, plan finansowania i nabór dobrze trafiają w cele PROO; 71% dotacji na sprzęt osłabia obraz zmiany organizacyjnej. |
| 1c. Działania w zakresie celów statutowych | 5 | 5 | Cele z KRS przywołane wprost. |
| 2a. Działania odpowiadają na potrzeby misyjne | 8 | 10 | Każda bariera ma swoje działanie; bariera „jedno źródło dotacji” ma tylko zapis w strategii. |
| 2b. Spójność i wpływ wzmocnienia na cele statutowe | 7 | 10 | Logika jest, ale wpływ tabletów na skuteczność i zasięg opisany jednym zdaniem; 108 godzin nie zgadza się z opisem. |
| 2c. Wykonalność harmonogramu | 4 | 5 | Realny, z zapasem; nauka gry startuje w wakacje. |
| 3a. Zasięg i znaczenie wpływu | 3 | 5 | Wpływ głównie wewnętrzny, otoczenie opisane ogólnie, znaczniki w diagnozie otoczenia. |
| 3b. Spójność działań i rezultatów | 4 | 5 | Każde działanie ma rezultat. |
| 3c. Jakość wskaźników i pomiaru | 3 | 5 | Wartości bazowe są, jeden wskaźnik jakościowy, jeden wiersz pusty ([DO POTWIERDZENIA]), większość mierzy produkty. |
| 3d. Trwałość i upowszechnianie | 4 | 5 | 5 lat bez zbycia, licencja bezterminowa, strategia do 2030; upowszechnianie tylko w polu o promocji. |
| 4a. Potencjał kadrowy, techniczny, ekonomiczny | 2 | 5 | Zarząd, instruktorzy i zasoby rzeczowe to same znaczniki; przychód 24 621 zł przy dotacji 50 000 zł. |
| 4b. Doświadczenie | 3 | 5 | Bogata działalność koncertowa, jedna dotacja 5 tys. zł. |
| 4c. Zarządzanie | 4 | 5 | Role, przeglądy miesięczne i kwartalne, decyzje uchwałą. |
| 4d. Analiza ryzyka | 4 | 5 | 8 ryzyk z odpowiedziami; brak ryzyka pracy z tabletem w plenerze. |
| 5a. Wydatki niezbędne | 3 | 4 | Wszystkie pozycje wynikają z działań; 20 tabletów to największa pozycja z krótkim uzasadnieniem. |
| 5b. Racjonalne i efektywne | 3 | 4 | Brak kosztów administracyjnych i praca społeczna na plus; brak porównania z tańszym modelem. |
| 5c. Ceny rynkowe | 2 | 2 | Ceny z oferty, zapowiedziane porównanie 3 sklepów. |
| **Razem** | **73** | **100** | **Próg 80. W obecnej wersji poniżej progu, głównie przez znaczniki w polach kadrowych.** |

Kryterium strategiczne (ścieżka 1): brak dotacji PROO na rozwój instytucjonalny w latach 2019 do 2026, zadeklarowane w polu VI. **5 z 5 punktów.**

## 2.2 Kontrola formalna i rachunkowa

- `python3 narzedzia/sumy_budzetu.py`: brak rozbieżności (skrypt nie wypisał żadnej linii). Ręcznie: 1 500 + 35 580 + 1 600 + 10 800 + 520 = 50 000 zł. Zgadza się. 20 × 1 779 = 35 580, 20 × 80 = 1 600, 108 × 100 = 10 800.
- Kwota 50 000 zł: przedział ścieżki 1 to 30 000 do 50 000 zł. Zgodne (górna granica).
- Okres 1.04.2027 do 31.12.2027: start nie później niż 1.06.2027, koniec do 31.12.2027. Zgodne.
- Uprawnienie: rejestracja 31.12.2013, czyli przed 1.11.2024. Zgodne. Link do sprawozdań finansowych regulamin wymaga tylko w ścieżce 3, więc znacznik przy tym pytaniu nie blokuje.
- Obowiązkowa strategia: zaplanowana, przyjęcie uchwałą do 30.11.2027 (przed końcem zadania), okres 2028 do 2030 (ponad 1 rok po zadaniu). Zgodne.
- Oba rodzaje działań: rozwój instytucjonalny 39 200 zł (78,4%), działalność statutowa 10 800 zł (21,6%). Zgodne, suma 100%.
- Wydatki inwestycyjne: tablet 1 779 zł za sztukę, żadna pozycja powyżej 10 tys. zł, wkład własny niewymagany. Zgodne. Koszty niekwalifikowalne: brak.
- Limity znaków: plik pól PROO nie podaje limitów. Syntetyczny opis 914 znaków (przeliczone, zgodne z limitem 1 000 z pliku). **Tytuł ma 114 znaków**; w generatorze NOWEFIO limit tytułu to 25 znaków, a to ten sam System Obsługi Dotacji, więc trzeba mieć gotowy krótki tytuł.
- Spójność liczb, rozbieżności:
  1. Działanie 4: „łącznie 108 godzin, 4 zajęcia w miesiącu na osobę przez około 5 miesięcy”. 5 osób × 4 × 5 = 100 godzin, nie 108.
  2. Grupa docelowa: „około 30 osób, w tym około 20 dzieci i młodzieży oraz około 15% dorosłych”. 20 z 30 to 67%, więc dorosłych jest około 33%, nie 15%.
  3. Podtytuł pliku mówi „Wersja 1”, plik to wersja 2 (nie wchodzi do wniosku).
- Znaczniki [DO POTWIERDZENIA]: 21 wystąpień, z czego 12 w polach, które ocenia ekspert (diagnoza, miejsce, komplementarność, działanie 5, dostępność, trwałość, rezultaty, kadra × 3, zasoby rzeczowe, pole VI × 2).
- Uwaga z regulaminu: beneficjent powinien ubezpieczyć środki trwałe kupione z dotacji. Tablety są poniżej 10 tys. zł za sztukę i budżet jest na limicie, więc nie proponuję zmiany, ale klient powinien o tym wiedzieć.

## 2.3 Błędy krytyczne

1. **Brak REGON i danych osoby do wyjaśnień** (telefon, e-mail). Pola obowiązkowe, bez nich wniosku nie da się złożyć.
2. **12 znaczników [DO POTWIERDZENIA] w polach ocenianych.** Wklejone do generatora obniżą ocenę, a w polu kadrowym dają praktycznie 2 z 5 punktów. Każdy trzeba wypełnić albo usunąć razem ze zdaniem.
3. **Tytuł 114 znaków** przy prawdopodobnym limicie 25 znaków. Gotowy krótki tytuł w poprawce 5.
4. **Sprzeczne liczby**: 108 godzin wobec opisu oraz „15% dorosłych”. Do poprawienia w 2 minuty (poprawki 1 i 2).
5. **Pusta wartość wskaźnika** „Utwory z repertuaru dostępne w cyfrowej bibliotece nut”. Pole z pustą wartością docelową nie przejdzie albo da 0 za wskaźnik (poprawka 3).

Brak błędów w kwotach, limitach i kwalifikowalności.

## 2.4 Poprawki bez nowych danych od klienta

### Poprawka 1. Tabela III.4, działanie 4, kolumna „Opis”. Około 1 punktu (2b) i usunięcie sprzeczności.

Obecnie: „łącznie 108 godzin, 4 zajęcia w miesiącu na osobę przez około 5 miesięcy”

Nowy tekst całej komórki:

> Indywidualne zajęcia nauki gry na instrumentach dętych dla co najmniej 5 nowych osób, prowadzone przez instruktorów, łącznie 108 godzin od lipca do grudnia 2027 r., czyli średnio około 21 godzin na osobę i około 4 zajęcia w miesiącu. Zajęcia są bezpłatne dla uczestników. Po kursie najlepiej przygotowani uczestnicy dołączają do prób orkiestry.

### Poprawka 2. Pole „Opis grupy docelowej”, punkt 1, oraz pole „Opis potrzeb”, bariera 2. Do 2 punktów (1a, 3a).

Obecnie: „około 30 osób, w tym około 20 dzieci i młodzieży oraz około 15% dorosłych”

Nowy tekst punktu 1:

> 1. Członkowie orkiestry, około 30 osób, w tym około 20 dzieci i młodzieży, pozostali to dorośli. Potrzebują wygodnego dostępu do nut, uporządkowanego repertuaru i jasnego planu rozwoju zespołu.

Obecnie (bariera 2): „(...) chronić przed wiatrem i deszczem na koncertach plenerowych, przemarszach i uroczystościach parafialnych. (...) [DO POTWIERDZENIA: przybliżony roczny koszt kopiowania nut i liczba utworów w repertuarze]”

Nowy tekst bariery 2 (bez znacznika i bez argumentu o deszczu, którego tablet nie rozwiązuje):

> 2. Papierowe nuty. Każdy muzyk korzysta z papierowych kopii partii. Nuty trzeba drukować i kompletować przed każdym koncertem, a zgubiona albo zniszczona kartka zatrzymuje próbę. Nowy utwór oznacza drukowanie i rozdawanie partii dla około 30 osób. Część czasu prób idzie na porządkowanie papierów zamiast na grę.

Do tabeli ryzyk (pole „Zarządzanie realizacją”) dopisać wiersz:

> Koncert w plenerze przy złej pogodzie albo przemarsz | etui w zestawie, wersja papierowa najważniejszych utworów jako zapas

### Poprawka 3. Tabela III.6, wiersz „Utwory z repertuaru dostępne w cyfrowej bibliotece nut”. Do 2 punktów (3c).

Obecnie: wartości „[DO POTWIERDZENIA]”.

Jeśli klient nie poda liczby utworów, wiersz zastąpić takim (liczba wynika z 20 tabletów):

> Muzycy korzystający z cyfrowych nut na próbach i koncertach | ilościowy | 2, 5 | wartość bazowa 0 | rok 2027: 20 | wartość docelowa 20 | protokoły użyczenia tabletów, listy obecności na próbach

W wierszu „Ocena wygody pracy z cyfrowymi nutami przez muzyków” w kolumnie wartości bazowej zamiast „brak” wpisać:

> 0 (dziś wszyscy grają z papierowych nut)

### Poprawka 4. Pole III.5, oba podpola rezultatów. Do 3 punktów (2b, 3a, 3d).

a) Na końcu podpola „Co będzie bezpośrednim efektem (...)” dopisać:

> Wzmocnienie instytucjonalne przekłada się na cele statutowe. Strategia z planem finansowania z kilku źródeł zmniejsza zależność od jednej dotacji i od pracy społecznej kilku osób z zarządu. Cyfrowa biblioteka nut skraca przygotowanie prób i wprowadzanie nowych utworów dla około 30 osób, więc więcej czasu zostaje na grę i podnoszenie poziomu artystycznego. Bezpłatna nauka gry i stały nabór w szkole odnawiają skład, z którego starsza młodzież odchodzi na studia i do pracy.

b) Na końcu podpola o trwałości dopisać (i usunąć znacznik „[DO POTWIERDZENIA: kto w stowarzyszeniu prowadzi repertuar]”, jeśli klient nie odpowie):

> Rezultaty upowszechniamy na koncertach i w mediach społecznościowych stowarzyszenia, a na koniec zadania publikujemy podsumowanie z liczbą nowych muzyków i koncertów zagranych z cyfrowych nut.

### Poprawka 5. Pole III.1 „Tytuł zadania publicznego” i znaczniki w polach opisowych. Chroni przed błędem formalnym, do 2 punktów (1a, 3a).

Obecnie: „Orkiestra w nowej odsłonie. Cyfrowe nuty, nowi muzycy i strategia rozwoju Jemielnickiego Stowarzyszenia Muzycznego” (114 znaków)

Jeśli generator ograniczy tytuł do 25 znaków:

> Cyfrowe nuty orkiestry

(22 znaki)

Znaczniki do usunięcia razem ze zdaniem, gdy klient nie odpowie przy przenoszeniu wniosku:
- Miejsce realizacji: zostawić „w siedzibie stowarzyszenia i w miejscu prób orkiestry, a nabór w szkole w Jemielnicy”, usunąć ostatnie zdanie ze znacznikiem o innych zespołach.
- Komplementarność: usunąć znacznik o przeznaczeniu dotacji „Działaj Lokalnie”.
- Działanie 5: usunąć znacznik o planie koncertów (wskaźnik 4 koncertów zostaje).
- Dostępność: usunąć znacznik o sali (zdanie o przeniesieniu zajęć do sali bez barier zostaje).
- Pole VI: usunąć znacznik o wycenie moderatora; zdanie „Stowarzyszenie nie prowadzi działalności gospodarczej” zostawić tylko po potwierdzeniu w KRS.

Szacunek po poprawkach 1 do 5: około 78 do 80 punktów. Z danymi kadrowymi z punktu 2.5: około 83 do 86 punktów.

## 2.5 Czego nie da się poprawić bez danych klienta

1. REGON, telefon i e-mail osoby do wyjaśnień, jej funkcja. **Bez tego wniosku nie da się złożyć.**
2. Imiona, nazwiska i funkcje zarządu. To pole decyduje o kryterium 4a.
3. Instruktorzy: kto, jakie instrumenty, jakie doświadczenie, czy to kapelmistrz. Bez nazwisk ryzyko „co najmniej dwóch instruktorów” wisi w powietrzu.
4. Czy stowarzyszenie ma instrumenty dla 5 nowych osób i gdzie są próby (adres).
5. Nazwa szkoły do naboru.
6. Liczba utworów w repertuarze i roczny koszt kopiowania nut (wzmacnia diagnozę o 1 do 2 punktów).
7. Na co była dotacja „Działaj Lokalnie” i czy została rozliczona.
8. Czy stowarzyszenie prowadzi działalność gospodarczą (do sprawdzenia w KRS).

Ocena: punkty 1 do 5 to pytania na 5 minut rozmowy i można je zebrać przy wspólnym przenoszeniu wniosku przez telefon. Bez punktów 2 i 3 wniosek nadal warto złożyć (kryterium strategiczne daje 5 punktów, formalnie wszystko się zgadza), ale wynik będzie na granicy progu 80.

## 2.6 Werdykt

**ZŁOŻYĆ PO POPRAWKACH 1 do 5 i po uzupełnieniu REGON, osoby do wyjaśnień oraz danych zarządu i instruktorów w trakcie przenoszenia do generatora; budżet i warunki formalne są poprawne.**
