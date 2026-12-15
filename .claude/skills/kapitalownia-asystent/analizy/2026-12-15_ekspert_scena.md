# Fundacja Scena Współczesna. Ocena eksperta przed złożeniem (15.12.2026)

Oceniane pliki: `Scena_Wspolczesna_PROO_1a_s3_2027_wersja_5.md` i `Scena_Wspolczesna_NOWEFIO_2027_wersja_2.md`. Regulaminy czytane z plików: `proo_2027_regulamin.txt`, `nowefio_2027_p2-4_regulamin.txt` i pola generatora.

## UWAGA NA POCZĄTEK: oceniane pliki mogą nie być tym, co jest w generatorze

Według `sprawy.md` po wersjach 5 i 2 powstały PROO v6 i NOWEFIO v3, a 14.12 wnioski wpisano do generatora (PROO nr 110273, NOWEFIO nr 109337) z nowymi danymi klienta. Tych wersji nie ma w katalogu `scena/`. Różnice, które widać w notatkach:

| Element | Wersja 5 (oceniana) | Notatki w sprawy.md |
|---|---|---|
| Czynsz z dotacji | 7 600 zł/mies. (29%) | 7 850 zł/mies. (30,2%) |
| Liczba spektakli | 180 | 200 |
| Aneks najmu Adgar | do 31.03.2027 | do końca lutego 2027 |
| List intencyjny Adgar | „wynajmujący potwierdził listem intencyjnym” | wydany tylko na konkurs m.st. Warszawy, nie załączać do NIW |
| Księgowa, koordynatorzy | [DO POTWIERDZENIA] | klient podał 13.12 |

Każdą poprawkę z tego pliku trzeba przed wklejeniem porównać z treścią w generatorze. Poprawki tekstowe nie ruszają kwot rocznych, więc dają się przenieść, ale liczby 7 600 / 29% / 180 trzeba zamienić na te z generatora.

---

# 1. PROO 1a, ścieżka 3 (wersja 5)

## 1.1 Ocena ślepa

| Kryterium | Punkty | Uzasadnienie |
|---|---|---|
| 1a. Problemy i potrzeby zidentyfikowane i uzasadnione (10) | 8 | Twarde liczby o strukturze przychodów i utracie dotacji miasta, ale potrzeby interesariuszy (szkoły, grupy, firmy) opisane bez danych i bez badania. |
| 1b. Adekwatność do celów PROO (10) | 8 | Strategia, dywersyfikacja i nowe stanowisko trafiają w cel, ale 47% dotacji to czynsz, czyli koszt bieżący. |
| 1c. Zgodność ze statutem (5) | 5 | Wskazany §5 statutu, zgodne z celami w KRS. |
| **1. Razem (25)** | **21** | |
| 2a. Działania odpowiadają na potrzeby misyjne (10) | 8 | Scena i spektakle szkolne wynikają z diagnozy, ale 16 spektakli szkolnych rocznie to mniej niż obecne 18. |
| 2b. Spójność i wpływ wzmocnienia instytucjonalnego (10) | 8 | Logiczny układ, ale specjalista na 1/2 etatu ma 7 zadań naraz bez kolejności i priorytetów. |
| 2c. Wykonalność harmonogramu (5) | 4 | Terminy realne, strategia przyjmowana dopiero w 12.2028 na okres zaczynający się w 2028 r. |
| **2. Razem (25)** | **20** | |
| 3a. Zasięg i znaczenie wpływu (5) | 4 | Wpływ na organizację wyraźny, na otoczenie opisany skrótowo. |
| 3b. Spójność działań i rezultatów (5) | 4 | Każde działanie ma rezultat, liczby zgodne z harmonogramem i budżetem. |
| 3c. Jakość wskaźników i pomiaru (5) | 3 | Kluczowy wskaźnik (udział przychodów własnych) wzrośnie sam, gdy spadnie dotacja miasta, i nie ma wartości kwotowej. Wskaźniki „jakościowe” są w praktyce ilościowe. |
| 3d. Trwałość i upowszechnianie (5) | 4 | Plan jest, ale bez kwoty kosztu utrzymania stanowiska i CRM po 2029 r. |
| **3. Razem (20)** | **15** | |
| 4a. Potencjał kadrowy, techniczny, ekonomiczny (5) | 4 | Mocna kadra artystyczna, najem sceny kończy się przed startem zadania, księgowość nieokreślona. |
| 4b. Doświadczenie (5) | 4 | 25 lat i duże dotacje rozliczone, brak doświadczenia w fundraisingu od firm. |
| 4c. Zarządzanie (5) | 4 | Podział ról, monitoring i decyzje opisane konkretnie. |
| 4d. Analiza ryzyka (5) | 4 | 6 ryzyk z odpowiedziami, brak ryzyka późnego rozstrzygnięcia konkursu. |
| **4. Razem (20)** | **16** | |
| 5a. Wydatki niezbędne (4) | 3 | Wszystkie powiązane z działaniami, czynsz słabo powiązany z rezultatem. |
| 5b. Racjonalne i efektywne (4) | 3 | Niskie koszty administracyjne (3,7%), brak wskaźników efektywności. |
| 5c. Ceny rynkowe (2) | 1 | „Cenniki dostawców” przy niewybranym dostawcy, audyt bez wyceny. |
| **5. Razem (10)** | **7** | |
| **SUMA** | **79 / 100** | **Próg 80 pkt. Wniosek jest 1 punkt pod progiem.** |

Kryterium strategiczne: **+5 pkt**, jeśli fundacja nie dostała dotacji PROO (2a, 3, 4 w latach 2019 do 2025 ani 1a ścieżka 3) ani dotacji z programów Uniwersytety Ludowe, Domy Spotkań, Organizacje Poradnicze. Wniosek deklaruje brak dotacji PROO, więc 5 pkt jest realne. Punkty strategiczne nie liczą się do progu 80.

Po poprawkach z punktu 1.4 szacuję **83 do 86 pkt**.

## 1.2 Kontrola formalna i rachunkowa

- `sumy_budzetu.py`: **brak rozbieżności** (skrypt wypisał tylko nazwę pliku). Sprawdzone też ręcznie: 2027 = 106 950, 2028 = 193 200, 2029 = 199 850, razem 500 000 zł.
- Kwota dotacji 300 do 500 tys. zł: OK (500 000). Limity roczne 100 do 200 tys. zł: OK (2029 r. ma tylko 150 zł zapasu).
- Okres 01.06.2027 do 31.12.2029: OK (start w 2027, koniec po 30.06.2029).
- Oba rodzaje działań są: statutowe (3, 4) 315 600 zł = 63,1%, rozwój (1, 2, 6 do 9) 165 800 zł = 33,2%, administracja 18 600 zł = 3,7%. Przeliczone, zgadza się.
- Strategia obowiązkowa: jest (działanie 1), uchwała do 12.2028, obejmuje lata do 2032, czyli ponad wymagany 1 rok po zadaniu. Audyt: jest (działanie 2), terminy zgodne z Załącznikiem 11 (70% kosztów będzie poniesione ok. 07.2029).
- Wydatki inwestycyjne powyżej 10 tys. zł: brak, wkład własny niewymagany. CRM jako abonament, poprawnie.
- Ścieżka 3, warunki wstępne: rejestracja 2001, przychód 2,1 mln zł, strona ze sprawozdaniami. **Link https://scenawspolczesna.pl/dyrekcja/ sprawdzony 15.12: działa i ma sprawozdania finansowe za 2024 i 2025 r.**
- KRS 0000037243 (odpis ze stanem na 30.11.2026, api-krs.ms.gov.pl): fundacja jest tylko w rejestrze stowarzyszeń, ma status OPP, a w odpłatnej działalności pożytku ma „realizację przedstawień teatralnych” i „rozprowadzanie biletów”. Spektakle szkolne za biletem są więc odpłatną DPP, nie działalnością gospodarczą.
- Limity znaków: syntetyczny opis 891 z 1000 (policzone). Plik pól generatora PROO nie podaje innych limitów.
- Spójność liczb: 8 + 16 + 16 = 40 spektakli szkolnych w opisie, rezultatach i budżecie. 2 500 uczniów / 40 = 62,5 na spektakl, tak samo w 2027 r. Szkolenia 2 + 2 dni. 7 600 / 26 000 = 29,2%. 256 663 / 2 045 716 = 12,5%. Bez rozbieżności.
- **Rozbieżność ze źródłem:** wniosek podaje „około 9 000 widzów rocznie”, a sprawozdanie merytoryczne za 2025 r. (`spr2025.txt`) mówi „ogólna liczba widzów na żywo to 7 000 osób”.
- Pozostałe znaczniki [DO POTWIERDZENIA]: 7 miejsc (dostępność sali, księgowość, wycena audytu w nazwie kosztu, dostawca CRM, deklaracja odpłatności, oświadczenia 5 i 6) oraz 2 pola „[uzupełnia fundacja]” (telefon, e-mail).

## 1.3 Błędy krytyczne

1. **Znaczniki [DO POTWIERDZENIA] w polach, które idą do generatora.** Najgroźniejszy jest w nazwie pozycji kosztorysu I.2.1 i w polu o dostępności. Wklejone do generatora wyglądają jak niedokończony wniosek. Gotowe zamienniki w poprawce 1.
2. **Wynik 79 pkt, próg 80.** Bez poprawek 2 do 5 wniosek może nie przejść oceny merytorycznej.
3. **Ryzyko, nie pewny błąd: powierzenie i płatne bilety szkolne.** Wniosek pobiera opłaty od odbiorców działania 4, a w V.B nie pokazuje „świadczeń pieniężnych od odbiorców zadania” (pole 3.3 wkładu własnego). Formalnie nie jest to kryterium odrzucenia, ale ekspert może to wytknąć. Bezpieczny opis w poprawce 1, punkt e. Decyzja, czy zmienić formę na „wsparcie” i wpisać wpływy z biletów w 3.3, wymaga ceny biletu od klienta.
4. **Ryzyko: podnajem sceny i oferta sponsorska.** Fundacja nie ma wpisu w rejestrze przedsiębiorców, a podnajem i sponsoring to zwykle działalność gospodarcza. Regulamin zakazuje finansowania działalności gospodarczej z dotacji. Sformułowanie „wpływy z podnajmu” w działaniu 5 warto złagodzić (poprawka 2).

Przekroczonych limitów, kosztów niekwalifikowalnych i brakujących elementów obowiązkowych nie ma.

## 1.4 Pięć poprawek (bez nowych danych od klienta, kwoty bez zmian)

### Poprawka 1. Usunąć wszystkie znaczniki (warunek złożenia, chroni 2 do 3 pkt w kryteriach 4 i 5)

a) Pole „Dostępność”, akapit „Rozwiązania architektoniczne”. Obecnie: „Scena działa w nowoczesnym kompleksie biurowym. [DO POTWIERDZENIA: wejście bez schodów…]”. Nowy tekst:

> **Rozwiązania architektoniczne.** Scena działa w nowoczesnym kompleksie biurowym Adgar Park West. Przed pierwszym spektaklem w zadaniu opiszemy na stronie fundacji drogę od wejścia do sali, toaletę i miejsca dla osób poruszających się na wózkach. Gdy widz zgłosi barierę, której nie da się usunąć, zapewnimy dostęp alternatywny opisany w procedurze poniżej.

Jeśli klient potwierdzi windę i toaletę, lepiej wpisać fakty zamiast tego tekstu.

b) Tabela kadry, wiersz „Obsługa księgowa i kadrowa”. Obecnie: „[DO POTWIERDZENIA: biuro rachunkowe albo osoba…]”. Nowy tekst (albo dane księgowej z maila klienta z 13.12):

> Podmiot prowadzący obecnie księgi fundacji, z doświadczeniem w rozliczaniu dotacji miasta stołecznego Warszawy, MKiDN i NIMiT.

c) Kosztorys 2029, pozycja I.2.1. Obecnie: „Działanie 2. Audyt zewnętrzny [DO POTWIERDZENIA: wycena audytora]”. Nowa nazwa: „Działanie 2. Audyt zewnętrzny zadania”. W części VI zamiast „Audyt 15 000 zł, wycena do potwierdzenia ofertą audytora przed złożeniem wniosku”:

> Audyt 15 000 zł to kwota szacunkowa. Audytora wybierzemy z zachowaniem zasady bezstronności, konkurencyjności i obiektywizmu, zgodnie z Załącznikiem 11 do regulaminu.

d) Część VI, CRM. Obecnie: „…wynikają z cenników dostawców. [DO POTWIERDZENIA: wybrany dostawca…]”. Nowy tekst:

> Abonament CRM 400 zł miesięcznie i kampania w internecie 800 zł miesięcznie to szacunek na podstawie cenników dostawców. Dostawcę systemu wybierzemy po porównaniu co najmniej trzech ofert.

e) Część VI, deklaracja odpłatności. Obecnie: „Spektakle szkolne są odpłatne… [DO POTWIERDZENIA: cena biletu…]”. Nowy tekst (fakt o odpłatnej DPP potwierdzony w KRS):

> Spektakle szkolne są realizowane w ramach odpłatnej działalności pożytku publicznego fundacji, wpisanej do KRS (realizacja przedstawień teatralnych i rozprowadzanie biletów). Szkoły płacą obniżoną cenę biletu. Dotacja pokrywa honoraria aktorów i obsługi technicznej, a wpływy z biletów fundacja przeznacza w całości na pozostałe koszty tych spektakli i sceny, których dotacja nie obejmuje. Pozostałe działania zadania są nieodpłatne.

f) Oświadczenia 5 i 6: klient zaznacza sam, znacznik nie trafia do generatora.

### Poprawka 2. Działanie 6 i działanie 5, kolejność pracy specjalisty (+2 pkt: kryteria 2b i 2c)

Obecnie (działanie 6): „Nowe stanowisko na 1/2 etatu. Zakres to sprzedaż grupowa dla szkół, firm i domów kultury, oferta sponsorska…”. Nowy opis działania 6:

> Nowe stanowisko na 1/2 etatu, z zadaniami ułożonymi etapami. W 2027 r. specjalista wdraża z menedżerką teatru system CRM, uruchamia sprzedaż grupową dla szkół i przygotowuje materiały ofertowe, a fundacja podpisuje 2 pierwsze umowy z firmami. W 2028 r. dochodzi oferta dla firm z Adgar Park West i Ochoty, sprzedaż występów gościnnych w Polsce, scena otwarta, program przyjaciół teatru i kampania 1,5% podatku. W 2029 r. specjalista utrzymuje i rozwija te źródła, tak żeby pokryły koszt stanowiska po zadaniu. Co miesiąc przygotowuje raport przychodów dla zarządu.

W działaniu 5 zamiast „Wpływy z podnajmu zasilają przychody własne (za zgodą wynajmującego).”:

> Grupy pokrywają część kosztów prezentacji, a wpływy fundacja przeznacza w całości na działalność statutową (udostępnianie sceny za zgodą wynajmującego).

Etapy zgadzają się z tabelą rezultatów (firmy 2 / 5 / 8, występy gościnne 0 / 4 / 10, grupy 0 / 3 / 6). Sprawdzić limit znaków pola opisu działania w generatorze.

### Poprawka 3. Wskaźnik przychodów własnych i spektakle szkolne (+2 pkt: kryteria 3c i 2a)

a) Tabela rezultatów, wiersz „Udział przychodów własnych w przychodach ogółem”, kolumna sposobu monitorowania. Obecnie: „sprawozdania finansowe, miesięczny raport specjalisty”. Nowy tekst:

> Przychody z biletów, warsztatów, sprzedaży grupowej, umów z firmami, udostępniania sceny, występów gościnnych i programu przyjaciół teatru podzielone przez przychody ogółem. Raportujemy też kwotę przychodów własnych, baza to 256 663 zł w 2025 r. Źródło: sprawozdania finansowe i miesięczny raport specjalisty.

Kwota 256 663 zł to suma biletów (157 228 zł) i warsztatów (99 435 zł) z diagnozy.

b) Pole „Miejsce realizacji”, akapit o młodzieży. Obecnie: „Bez stabilnej sceny fundacja nie utrzyma obecnej liczby 18 spektakli szkolnych rocznie.” Nowy tekst:

> W 2025 r. fundacja zagrała 18 spektakli szkolnych, w całości dzięki stałej dotacji miasta. Bez niej scena szkolna przestaje się bilansować. Dotacja PROO gwarantuje co najmniej 16 spektakli rocznie w latach 2028 i 2029, a sprzedaż grupowa prowadzona przez specjalistę ma tę liczbę zwiększać.

### Poprawka 4. Trwałość i efektywność kosztów (+2 pkt: kryteria 3d, 5a, 5b)

a) Pole „Trwałość rezultatów”, dopisać po pierwszym zdaniu:

> Roczny koszt utrzymania stanowiska i abonamentu CRM po zadaniu to 43 800 zł netto, czyli mniej niż wzrost przychodów z biletów i warsztatów, który fundacja osiągnęła między 2024 a 2025 r. (około 55 tys. zł).

43 800 zł = 39 000 zł (specjalista) + 4 800 zł (CRM) z kosztorysu 2029. Wzrost z około 202 do około 257 tys. zł jest w diagnozie.

b) Część VI, dopisać po punkcie o czynszu:

> Dotacja do czynszu to około 1 310 zł na jeden z co najmniej 180 spektakli. Honoraria w działaniu 4 to 32 zł dotacji na jednego ucznia. Bez sceny nie da się osiągnąć żadnego rezultatu statutowego zadania.

235 600 / 180 = 1 309 zł, 80 000 / 2 500 = 32 zł. **Przy 7 850 zł czynszu i 200 spektaklach z generatora: 243 350 / 200 = 1 217 zł.**

### Poprawka 5. Liczba widzów zgodna ze sprawozdaniem (wiarygodność, chroni 1 pkt w kryterium 4b)

Pola „Opis grupy docelowej” i IV.1 „Skala działania w 2025 r.”. Obecnie: „Około 9 000 widzów rocznie i około 2 000 uczestników zajęć”. Sprawozdanie za 2025 r., które ekspert może otworzyć ze strony fundacji, podaje 7 000 widzów na żywo. Nowy tekst w obu polach:

> Około 7 000 widzów na żywo i około 2 000 uczestników zajęć rocznie (sprawozdanie merytoryczne za 2025 r.)

Jeśli klient ma inne źródło liczby 9 000, zostawić 9 000 i dopisać źródło.

## 1.5 Czego nie da się poprawić bez klienta

1. Cena biletu szkolnego i szacowane wpływy z 40 spektakli (decyduje, czy zostaje „powierzenie”, czy trzeba „wsparcie” z polem 3.3).
2. Cel kwotowy przychodów własnych w 2029 r. (dziś jest tylko udział procentowy, który rośnie sam po spadku dotacji miasta).
3. Stan najmu sceny po 31.03.2027 i dokument, który można załączyć albo zacytować (list intencyjny z konkursu miasta się nie nadaje).
4. Czy fundacja odlicza VAT od czynszu i usług w tym zadaniu (kwoty netto są poprawne tylko wtedy).
5. Czy podnajem sceny i umowy sponsorskie fundacja prowadzi w formie zgodnej ze statutem bez działalności gospodarczej.
6. Dostępność architektoniczna sali, dane księgowej, wycena audytu.

Bez tych odpowiedzi wniosek **nadal warto złożyć**, pod warunkiem wprowadzenia poprawek 1 do 5.

## 1.6 Werdykt

**ZŁOŻYĆ PO POPRAWKACH:** obowiązkowo poprawka 1 (znaczniki) i poprawki 2 do 4 (bez nich wynik to około 79 pkt przy progu 80), poprawka 5 po sprawdzeniu źródła liczby widzów.

---

# 2. NOWEFIO 2027, Priorytet 2 (wersja 2)

## 2.1 Ocena ślepa

| Kryterium | Punkty | Uzasadnienie |
|---|---|---|
| 1a. Wpisuje się w cel Programu i Priorytet | tak | Samoorganizacja, więzi międzypokoleniowe, wolontariat. |
| 1b. Adekwatność do potrzeb, diagnoza (16) | 10 | Diagnoza ogólna, bez danych o seniorach i młodzieży w Warszawie, bez głosu uczestników, jedyne źródło to własne sprawozdanie. |
| 1c. Cele poprawne i realne (6) | 4 | Cel główny dobry, cele szczegółowe to lista produktów bez terminów i miary zmiany. |
| 1d. Grupa i liczba beneficjentów (6) | 5 | 120 osób uzasadnione wielkością grup i rotacją, rekrutacja opisana. |
| **1. Razem (28)** | **19** | |
| 2a. Spójność działań z problemami (12) | 9 | Logiczny ciąg od warsztatów do mikroinicjatyw, ale 3 pokazy w opisie a 5 w budżecie, moderator Rady płatny w roku, w którym Rada „sama prowadzi spotkania”. |
| 2b. Przejrzystość harmonogramu (6) | 5 | Czytelny, z liczbami na każdy rok. |
| 2c. Realność terminów (5) | 4 | 2 mikroinicjatywy już w 2027 r., 3 miesiące po starcie grup, to ambitne. |
| 2d. Trafność analizy ryzyka (3) | 2 | 5 ryzyk, brak ryzyka dla mikroinicjatyw i późnego rozstrzygnięcia. |
| 2e. Minimalizacja ryzyka (2) | 2 | Adekwatna. |
| **2. Razem (28)** | **22** | |
| 3a. Wpływ na uczestników i interesariuszy (10) | 7 | Realna zmiana roli uczestników, wpływ na partnerów i otoczenie opisany słabo. |
| 3b. Rezultaty mierzalne i realne (3) | 2 | Mierzalne, bez wartości bazowych. |
| 3c. Wskaźnik i pomiar (2) | 1 | Zmiana mierzona tylko deklaracją w ankiecie. |
| 3d. Rezultaty a cel (3) | 3 | Prowadzą do celu. |
| 3e. Trwałość (2) | 1 | Finansowanie „z dotacji miasta”, której fundacja od 2027 r. nie ma. |
| **3. Razem (20)** | **14** | |
| 4a. Zdolność oferenta i partnerów (15) | 12 | Duże doświadczenie artystyczne i edukacyjne, partnerzy nieformalni z wąską rolą. |
| 4b. Wymagania wobec kluczowych osób (5) | 3 | Koordynator wolontariatu nieznany i bez wymagań. |
| **4. Razem (20)** | **15** | |
| 5. Koszty (4) | 3 | Racjonalne, bez rozwoju instytucjonalnego (1 pkt z urzędu), ale pozycje „usługa, 1 szt.” bez kalkulacji. |
| **SUMA** | **73 / 100** | **Próg 80 pkt. Wniosek jest 7 punktów pod progiem.** |

Kryterium strategiczne: **+5 pkt** (cel główny nie wpisuje się wprost w Fundusz Młodzieżowy ani Korpus Solidarności). Ryzyko utraty: cel szczegółowy 4 mówi o „korpusie wolontariuszy”, a grupa to młodzież 15 do 25 lat. Poprawka 4 usuwa to słowo.

Po poprawkach z punktu 2.4 szacuję **78 do 82 pkt**. Pewne przejście progu wymaga wzmocnienia diagnozy danymi ze źródeł (punkt 2.5).

## 2.2 Kontrola formalna i rachunkowa

- `sumy_budzetu.py`: **brak rozbieżności**. Ręcznie: Kategoria I 52 500 / 86 250 / 86 250, razem z ryczałtem 70 000 / 115 000 / 115 000, łącznie 300 000 zł.
- Kwota 100 do 300 tys. zł: OK. Próg przychodu powyżej 150 tys. zł dla 300 tys. zł: OK (2,1 mln zł). Kwoty roczne 50 do 150 tys. zł: OK.
- Kategoria II: 17 500 / 70 000 = 25,0%, 28 750 / 115 000 = 25,0%, w każdym roku równo na limicie. Czynsz i media sali w Kategorii II są dopuszczone (pkt 4 katalogu).
- Rozwój instytucjonalny: 0%, limit 20% nie dotyczy. Sprzęt powyżej 10 tys. zł i wydatki majątkowe: brak.
- Okres 01.06.2027 do 31.12.2029: OK. Jedna oferta w konkursie NOWEFIO: OK (PROO to osobny konkurs).
- Limity znaków: tytuł 17 z 25, syntetyczny opis 843 z 1000, opis potrzeby 2 551 z 10 000 (policzone). Pole o dostępności ma faktycznie około 1 030 znaków, nie 1 138, limit 5 000.
- Rezultat obowiązkowy „Liczba wolontariuszy”: jest (30). Liczba partnerów 3, zgodna z częścią IV.3.
- Spójność: godziny 110 + 200 + 200 = 510, mikroinicjatywy 2 + 3 + 2 = 7, Rada 9 spotkań, koordynator 7 + 12 + 12 miesięcy. Zgodne z budżetem.
- **Rozbieżności:** (1) „3 pokazy” w rezultatach, a obsługa techniczna w budżecie na 5 pokazów (1 + 2 + 2). (2) Rada „w 2029 r. sama prowadzi spotkania”, a w 2029 r. jest koszt moderacji 2 000 zł. (3) Trwałość opiera się na „dotacji miasta”, a wniosek PROO tej samej fundacji mówi, że dotacji od 2027 r. nie ma.
- VAT: działania są bezpłatne dla uczestników, więc VAT od zakupów w tym projekcie zwykle nie podlega odliczeniu i koszty powinny być brutto. Kwoty netto nie grożą odrzuceniem, ale fundacja może dopłacić VAT z własnych środków (kostiumy, promocja, transport, materiały do mikroinicjatyw). Sprawa otwarta w `sprawy.md`.
- Pozostałe znaczniki [DO POTWIERDZENIA]: 6 miejsc (dostępność obu sal, koordynator wolontariatu, księgowość, finansowanie czynszu sali przy Wspólnej, oświadczenia 5 i 6) oraz 2 pola „[uzupełnia fundacja]”.

## 2.3 Błędy krytyczne

1. **Wynik 73 pkt, próg 80.** Bez poprawek wniosek najpewniej nie przejdzie oceny merytorycznej.
2. **Znaczniki [DO POTWIERDZENIA] w polach do generatora**, w tym w tabeli kadry przy kluczowej osobie i w akapicie o podwójnym finansowaniu czynszu.
3. **Ryzyko podwójnego finansowania:** czynsz sali przy ul. Wspólnej w ryczałcie, a pytanie „czy płaci go miasto” jest bez odpowiedzi. Wydatki sfinansowane z innych źródeł są niekwalifikowalne.
4. **Mikroinicjatywy opisane jak małe granty** („każda inicjatywa dostaje do 2 500 zł”). Regranting to mechanizm Priorytetu 1, w Priorytecie 2 ekspert może uznać koszt za niekwalifikowalny. Poprawka 3.

Limitów procentowych i kwotowych wniosek nie przekracza.

## 2.4 Pięć poprawek (bez nowych danych od klienta, kwoty bez zmian)

### Poprawka 1. Znaczniki i wymagania wobec kluczowych osób (warunek złożenia, +2 pkt w kryterium 4b)

a) Tabela kadry, wiersz „Koordynator wolontariatu”. Obecnie: „[DO POTWIERDZENIA: osoba]”. Nowy tekst w kolumnie „Doświadczenie” (albo dane osoby z maila klienta z 13.12 i te same wymagania):

> Osoba z zespołu współpracowników fundacji, wybrana przed startem zadania. Wymagania to co najmniej 2 lata pracy z grupami młodzieży albo seniorów, doświadczenie w organizacji wydarzeń kulturalnych i znajomość zasad zawierania porozumień wolontariackich.

Pod tabelą kadry dopisać:

> Wymagania wobec prowadzących warsztaty to wykształcenie kierunkowe albo praktyka sceniczna i co najmniej 2 lata pracy pedagogicznej z młodzieżą albo seniorami. Koordynatorka projektu ma 10 lat pracy w fundacji przy projektach edukacyjnych z oboma grupami.

b) Pole „Dostępność”, akapit pierwszy. Obecnie: „…a pokazy na scenie w Adgar Park West. [DO POTWIERDZENIA…] Gdy sala ma bariery…”. Nowy tekst:

> **Dostępność architektoniczna.** Zajęcia odbywają się w sali przy ul. Wspólnej 61/101, a pokazy na scenie w Adgar Park West. Przed rekrutacją opiszemy na stronie fundacji drogę do obu sal. Gdy uczestnik zgłosi barierę, której nie da się usunąć, zajęcia tej grupy, pokaz albo spotkanie organizujemy w dostępnym miejscu u partnera.

c) Zasoby finansowe. Obecnie: „Obsługa księgowa [DO POTWIERDZENIA…]”. Nowy tekst: „Księgi prowadzi podmiot obsługujący fundację przy dotacjach miasta stołecznego Warszawy, MKiDN i NIMiT, z wyodrębnioną ewidencją dla zadania.”

d) Część VI, rozdzielenie od PROO. Obecnie: „…w części niepokrytej z innych źródeł. [DO POTWIERDZENIA…]”. Nowy tekst:

> Koszty sali przy ul. Wspólnej są w tej ofercie wyłącznie w ryczałcie Kategorii II i tylko w części przypadającej na godziny zajęć projektu, której fundacja nie pokrywa z żadnego innego źródła.

### Poprawka 2. Cele szczegółowe z terminem i miarą zmiany (+2 pkt w kryterium 1c, +1 w 3c)

Obecnie: „1. Zbudowanie dwóch stałych grup międzypokoleniowych, w których co najmniej 120 osób weźmie udział…”. Nowy tekst celów (wszystkie liczby są już w rezultatach i harmonogramie):

> 1. Do grudnia 2029 r. co najmniej 120 osób, w tym co najmniej 50 seniorów i 50 osób młodych, weźmie udział w regularnych zajęciach dwóch stałych grup międzypokoleniowych, a co najmniej 70% uczestników zadeklaruje w ankiecie nowe relacje z osobami z innego pokolenia.
> 2. Od września 2027 r. działa Rada Pokoleń wybrana przez uczestników, która na 9 spotkaniach współdecyduje o tematach spektakli i wyborze inicjatyw.
> 3. Do listopada 2029 r. uczestnicy sami zaplanują i przeprowadzą co najmniej 7 mikroinicjatyw w swoich społecznościach, a co najmniej 40% uczestników współprowadzi inicjatywę albo działa w Radzie.
> 4. Do grudnia 2029 r. co najmniej 30 osób podpisze porozumienie wolontariackie i będzie stale pomagać przy pracy sceny, a fundacja przyjmie regulamin wolontariatu.

### Poprawka 3. Spójność pokazów, Rady i mikroinicjatyw (+2 pkt w kryterium 2a, chroni 1 pkt w kryterium 5)

a) Tabela rezultatów, wiersz „Pokazy i spektakle międzypokoleniowe”, wartość „3”. Nowy wiersz: nazwa „Pokazy i spektakle międzypokoleniowe (3 produkcje zagrane łącznie 5 razy)”, wartość docelowa „5”. W polu „Bezpośrednie efekty” zamiast „3 pokazy dla co najmniej 600 widzów” wpisać „3 produkcje zagrane 5 razy dla co najmniej 600 widzów”. W działaniu 2 po „premiery w 2028 i 2029 r.” dopisać „każda premiera grana dwa razy, na scenie fundacji i u partnera”. Zgodne z budżetem: obsługa techniczna 1 + 2 + 2 pokazy.

b) Działanie 3. Obecnie: „W 2029 r. sama prowadzi spotkania.” Nowy tekst: „W 2029 r. spotkania prowadzą członkowie Rady, a moderator tylko przygotowuje ich do tej roli i wspiera przy protokołach.” W polu trwałości zamiast „Rada Pokoleń działa dalej i sama prowadzi spotkania” wpisać „Rada Pokoleń działa dalej i prowadzi spotkania już bez moderatora”.

c) Działanie 4. Obecnie: „Każda inicjatywa dostaje do 2 500 zł.” Nowy tekst: „Na każdą inicjatywę fundacja przeznacza do 2 500 zł i sama ponosi oraz rozlicza wszystkie wydatki. Środków nie przekazujemy uczestnikom ani partnerom.” W części VI zamiast „Mikroinicjatywy do 2 500 zł każda, na materiały, transport i drobne koszty, rozliczane na podstawie dokumentów” wpisać „Mikroinicjatywy do 2 500 zł każda na materiały, transport i drobne koszty. Wydatki ponosi fundacja na podstawie faktur i rachunków, bez przekazywania środków uczestnikom.”

### Poprawka 4. Trwałość i słowo „korpus” (+1 pkt w kryterium 3e, chroni 5 pkt strategicznych)

a) Pole trwałości. Obecnie: „…do stałej oferty Akademii Tańca Zawirowania, finansowanej z opłat za zajęcia i dotacji miasta.” oraz „Regulamin wolontariatu i korpus wolontariuszy zostają w fundacji”. Nowy tekst całego pola:

> Po zakończeniu projektu fundacja włączy grupy międzypokoleniowe do stałej oferty Akademii Tańca Zawirowania, finansowanej z opłat za zajęcia i środków, które fundacja pozyskuje na działalność edukacyjną. Sala przy ul. Wspólnej ma umowę najmu do końca 2030 r., więc grupy mają gdzie pracować. Rada Pokoleń działa dalej i prowadzi spotkania już bez moderatora. Regulamin wolontariatu i zespół wolontariuszy zostają w fundacji, a koordynację przejmuje zespół etatowy. Za kontynuację odpowiada zarząd fundacji. Współpracę z partnerami utrzymujemy przy festiwalu i spektaklach szkolnych.

b) Słowa „korpus wolontariuszy” nie zostawiać nigdzie poza zdaniem o kryterium strategicznym. Cel 4 w brzmieniu z poprawki 2 już go nie zawiera.

### Poprawka 5. Analiza ryzyka i rola partnerów (+1 pkt w kryterium 2d, +1 w 4a)

a) Do tabeli ryzyk dopisać dwa wiersze:

| Ryzyko | Jak mu zapobiegamy |
|---|---|
| Uczestnicy nie zgłoszą pomysłów na mikroinicjatywy | Rada Pokoleń zbiera pomysły na zajęciach, moderator pomaga je rozpisać, a partnerzy wskazują miejsca, w których inicjatywa jest potrzebna |
| Późne rozstrzygnięcie konkursu | tydzień startowy i rekrutację przesuwamy na wrzesień 2027 r., liczba godzin w 2027 r. mieści się w okresie od września do grudnia dzięki dodatkowym spotkaniom weekendowym |

Drugi wiersz wpisać tylko wtedy, gdy klient zgadza się na zajęcia weekendowe. Bez tego zostawić sam pierwszy.

b) Część IV.3, dopisać do każdego partnera, w którym działaniu bierze udział (z harmonogramu): Fundacja Seniorwizacja „działanie 1 (rekrutacja seniorów) i 7 (promocja rekrutacji)”, Fundacja Wspólny Stół „działanie 1 (rekrutacja) i 4 (mikroinicjatywy)”, Korczakowskie LO „działanie 1 (rekrutacja uczniów), 2 (miejsce pokazu), 4 (mikroinicjatywa w szkole) i 5 (wolontariat)”.

## 2.5 Czego nie da się poprawić bez klienta albo bez źródeł

1. **Diagnoza (do 16 pkt, teraz około 10).** Potrzebne 2 do 3 liczby ze źródłem: udział osób 60+ i jednoosobowych gospodarstw seniorów w Śródmieściu (GUS, Bank Danych Lokalnych albo raport m.st. Warszawy) oraz wynik rozmów albo ankiety wśród uczestników zajęć fundacji. Limit pola to 10 000 znaków, wykorzystane 2 551. To największa pojedyncza rezerwa punktów, ale liczb nie wolno wpisać bez sprawdzenia w źródle.
2. Kto będzie koordynatorem wolontariatu i kto reżyseruje pokazy (jeśli prezes zarządu, to czy umowa z członkiem zarządu jest możliwa).
3. Czy czynsz sali przy ul. Wspólnej jest pokrywany z innej dotacji.
4. Czy koszty mają być netto, czy brutto (działania bezpłatne, VAT zwykle nie do odliczenia).
5. Dostępność architektoniczna obu sal.
6. Czy partnerzy podpisali deklaracje współpracy i czy zgadzają się na udostępnienie sali na pokaz.

Bez punktu 1 wniosek **warto złożyć, ale wynik będzie na granicy progu** (78 do 82 pkt po poprawkach). Koszt złożenia jest zerowy, a oferta jest formalnie poprawna.

## 2.6 Werdykt

**ZŁOŻYĆ PO POPRAWKACH:** obowiązkowo poprawki 1 do 4 (znaczniki, cele, spójność pokazów i mikroinicjatyw, trwałość), poprawka 5 w miarę czasu, a jeśli do 16.12 rano da się zweryfikować 2 do 3 liczby do diagnozy, dopisać je w pierwszej kolejności.
