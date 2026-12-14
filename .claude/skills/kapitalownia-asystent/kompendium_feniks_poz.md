# FEnIKS dla POZ. Kompendium (III nabór, stan 8.12.2026)

**Zasada.** Każda reguła w tym pliku ma źródło w dokumencie NFZ (procedura, ogłoszenie, Zalecenia, załączniki) z numerem paragrafu albo rozdziału. Artykuły firm doradczych i posty z grup są tylko wskazówką, co sprawdzić. Zanim napiszesz regułę o zakupach, rozliczeniu albo kwalifikowalności, czytasz tekst źródłowy, a nie to streszczenie.

Granty NFZ dla przychodni podstawowej opieki zdrowotnej z programu Fundusze Europejskie na Infrastrukturę, Klimat, Środowisko 2021–2027. Projekt „Wsparcie podstawowej opieki zdrowotnej (POZ)”, nr FENX.06.01-IP.03-0001/23, priorytet FENX.06 Zdrowie. Operatorem (grantodawcą) jest NFZ Centrala, a wnioski oceniają oddziały wojewódzkie.

Źródła są w `regulaminy/feniks_poz_*`: ogłoszenie III naboru z 26.11.2026, procedura grantowa obowiązująca od 26.11.2026, załącznik 3 z kryteriami, załącznik 1 z zakresem rzeczowym i lista „białych plam” 2026. Strona projektu to feniks.nfz.gov.pl. Zwykłe pobieranie blokuje tam ochrona Incapsula, dlatego strony otwierasz w przeglądarce Playwright. Pliki PDF są w scratchpadzie sesji z 7.12.2026, w `feniks/pdf`.

## Najważniejsze w jednym miejscu

| Parametr | III nabór |
|---|---|
| Termin | 7.12.2026 od godz. 10.00 do 7.01.2027 do godz. 23.59 |
| Gdzie | wniosek w aplikacji granty.nfz.gov.pl, potem wysyłka z załącznikami na skrzynkę e-Doręczeń NFZ albo ePUAP /NFZ-Centrala/GrantyPOZ |
| Podpis | kwalifikowany podpis elektroniczny, a jeśli go nie ma, podpis zaufany albo osobisty. Pełnomocnictwo i KRS nie wymagają podpisu |
| Pula | 267 376 614,01 zł (może się zmienić za zgodą Ministerstwa Zdrowia) |
| Kolejność | nie ma znaczenia, decyduje liczba punktów po ocenie wszystkich wniosków |
| Dofinansowanie | 100% kosztów kwalifikowalnych, a VAT tylko wtedy, gdy nie można go odliczyć |
| Grant zależny od pacjentów na liście aktywnej w MUŚ (stan na 1. dzień miesiąca przed złożeniem) | do 5000 pacjentów do 300 tys. zł, od 5001 do 10 000 do 450 tys. zł, powyżej 10 000 do 600 tys. zł |
| Nowe miejsce udzielania świadczeń (umowa z NFZ najpóźniej w dniu umowy o grant) | do 300 tys. zł |
| Powódź z września 2024 (grupa IV) | do 200 tys. euro bez względu na liczbę pacjentów, roboty mogą zmieniać kubaturę |
| Limit na podmiot w całym projekcie | 200 tys. euro, kurs III naboru 4,3938 zł, czyli 878 760 zł |
| Realizacja | umowa na 12 miesięcy, przedłużenie najwyżej o 12 miesięcy, koniec projektu w czerwcu 2028 |
| Wydatki od | 1.01.2024. Procedura dopuszcza przedsięwzięcia rozpoczęte przed umową, jeśli spełniają warunki programu (§ 6 ust. 14). Zakup musi być zrobiony zgodnie z Zaleceniami Grantodawcy |
| Wypłata | zaliczka (pierwsza do 80%, więcej na uzasadniony wniosek) albo refundacja, środki na osobnym rachunku |
| Zabezpieczenie | weksel in blanco z deklaracją w ciągu 7 dni od umowy |
| Trwałość | 5 lat od ostatniej płatności na rzecz grantodawcy, a POZ w tym miejscu przez cały okres |
| Umowa | NFZ podpisuje umowy w ciągu 30 dni roboczych od publikacji listy |
| Wykorzystanie gospodarcze | do 20% wydajności infrastruktury rocznie |

## Kto może złożyć wniosek

- Podmiot leczniczy, publiczny albo prywatny, który ma umowę z NFZ na POZ (lekarz, pielęgniarka albo położna POZ). Może to być także podmiot, który dopiero zawrze taką umowę, najpóźniej w dniu podpisania umowy o grant.
- Jeden wniosek na jedno miejsce udzielania świadczeń (MUŚ) w danej gminie w jednym naborze. Kilka wniosków wolno złożyć tylko na MUŚ w różnych gminach.
- **Odrzuceni mogą wrócić.** Kto nie dostał grantu w poprzednim naborze, składa kolejny wniosek na to samo MUŚ, z tym samym albo innym zakresem (§ 5 ust. 9).
- Kto dostał grant na dane MUŚ, wraca na nie tylko wtedy, gdy wzrosła liczba pacjentów na liście aktywnej i jego poprzednia umowa nie została z tego powodu zwiększona (dostaje różnicę między grupami), albo gdy jest poszkodowany w powodzi. Na MUŚ w innej gminie może złożyć osobny wniosek, w granicach limitu 200 tys. euro (§ 5 ust. 7 i 8).

## Na co

Katalog jest zamknięty (`regulaminy/feniks_poz_zakres_rzeczowy.csv`). Nie trzeba realizować wszystkich kategorii, ale sprzęt IT i oprogramowanie nie mogą stanowić 100% wydatków (FAQ NFZ). Do 8.12.2026 pisaliśmy tu błędnie, że wolno wziąć sam sprzęt IT.

1. **Sprzęt medyczny.** Ponad 50 pozycji, między innymi USG (przenośne i wszechstronne), EKG, holtery EKG i ciśnieniowe, spirometr, system do prób wysiłkowych, KTG, dermatoskop, szybkie testy w tym CRP, koncentrator tlenu, wózki, fotel ginekologiczny, meble medyczne, lampy UV i oczyszczacze powietrza. Sprzęt do fizjoterapii (oznaczony gwiazdką) jest dostępny dopiero po nowelizacji rozporządzenia.
2. **IT.** Serwery z backupem i macierzą, komputery, laptopy, UPS, switche, drukarki, tablety i smartfony do kontaktu z pacjentem, centrala z IVR, chatboty do rejestracji (licencja bez abonamentu) i oprogramowanie, w tym do opieki koordynowanej.
3. **Roboty budowlane.** Dostosowanie pomieszczeń do nowych świadczeń, bez zmiany kubatury i bez dodatkowych pozwoleń. Wyjątek dotyczy powodzian.

Przy każdej pozycji harmonogramu (HRP) trzeba mieć szacowanie wartości zamówienia przed złożeniem wniosku, a oceniający może poprosić o dokumentację z szacowania (ogłoszenie III naboru). HRP staje się załącznikiem do umowy. Zasady zakupów są w sekcji „Szacowanie i zakupy” niżej, wyłącznie według tekstu Zaleceń.

## Szacowanie i zakupy (Zalecenia Grantodawcy z 3.03.2026, rozdział 4, i wzór procedury zakupów, załącznik 5)

Tekst źródłowy: `regulaminy/feniks_poz_zalecenia_2026-03-03.txt` i `regulaminy/feniks_poz_zal5_procedura_zakupow.txt`. Zalecenia NFZ może aktualizować, więc przed każdą odpowiedzią o zakupach sprawdzasz, czy na feniks.nfz.gov.pl nie ma nowszej wersji.

**Błąd z 8.12.2026, którego nie powtarzasz.** Napisaliśmy w grupie, że powyżej 80 tys. zł „potrzebne jest zapytanie ofertowe”. To nieprawda. Powyżej 80 tys. zł netto obowiązuje rozeznanie rynku, a jedną z trzech dopuszczalnych form są cenniki z co najmniej trzech stron internetowych. Poprawił nas publicznie Dariusz Kozakiewicz, który rozlicza projekty FEnIKS.

**Szacowanie (obowiązkowe przy każdej pozycji, przed zamówieniem i przed wnioskiem).** Trzy sposoby, można łączyć:
1. publikacja zapytania cenowego na stronie przychodni,
2. szacunek z cenników udostępnionych na stronach internetowych,
3. mailowe zapytanie cenowe do co najmniej 3 potencjalnych wykonawców.

Szacowanie jest skuteczne, gdy daje co najmniej 2 oferty cenowe spełniające wymagania. Dokumentacja to notatka z szacowania podpisana przez osobę, która szacowała (podpis własnoręczny, zaufany albo kwalifikowany), oraz oferty, korespondencja albo wydruki lub zrzuty ekranu z datą. Sam link do strony nie wystarcza. Zaniżenie wartości albo podział zamówienia, żeby zejść pod próg, oznacza nieprawidłowość i wydatki niekwalifikowalne.

**Próg 80 tys. zł netto liczy się osobno w każdej z trzech kategorii HRP** (sprzęt medyczny, IT, roboty budowlane), sumując wydatki tożsame przedmiotowo, podmiotowo i czasowo w ramach przedsięwzięcia.

**Do 80 tys. zł netto w kategorii** nie trzeba dokumentować sposobu wyboru dostawcy. Dokumentacja z szacowania jest jednak wymagana, a wydatek ma być przejrzysty, racjonalny i efektywny.

**Powyżej 80 tys. zł netto w kategorii** obowiązuje rozeznanie rynku:
- forma do wyboru: zapytanie ofertowe na stronie przychodni, mail do co najmniej 3 wykonawców z właściwej branży albo analiza cenników z co najmniej 3 stron internetowych (udokumentowana wydrukami lub zrzutami z datą),
- można wykorzystać szacowanie zrobione przy wniosku, jeśli oferty są nadal ważne. Gdy straciły aktualność, rozeznanie się powtarza,
- trzeba uzyskać co najmniej 2 ważne oferty. Oferta niezgodna z zapytaniem albo nieważna się nie liczy,
- notatka z rozmów telefonicznych nie zastępuje oferty,
- protokół z rozeznania: forma, wykaz ofert lub cenników (dołączone), wybrana oferta z uzasadnieniem według kryteriów, data i podpis,
- do zapytania dołącza się załącznik nr 8 do umowy (oświadczenie o braku powiązań z Rosją), który podpisuje wybrany wykonawca,
- do protokołu dołącza się oświadczenia o braku powiązań kapitałowych i osobowych, podpisane przez przychodnię i osoby oceniające oferty,
- zamówień nie wolno udzielać podmiotom powiązanym osobowo lub kapitałowo (wyjątki w pkt 12 rozdziału 4),
- jedno zapytanie może obejmować kilka pozycji HRP,
- zasada rozeznania obowiązuje też przy wydatkach poniesionych przed umową o grant, w całym okresie kwalifikowalności od 1.01.2024.

**Nie trzeba** stosować zasady konkurencyjności z Wytycznych 2021–2027 ani publikować w Bazie Konkurencyjności. Podmioty objęte Pzp stosują Pzp i własny regulamin zamówień.

**Opis przedmiotu zamówienia** bez nazw marek, chyba że inaczej się nie da, i wtedy z dopiskiem „lub równoważne”. NFZ zaleca kryteria poza ceną (serwis, koszty eksploatacji, termin).

**Konflikt interesów (ważne w sprzedaży).** Firma, która pomagała przy wniosku, nie może być wykonawcą (wzór procedury, rozdział IV). Zalecenia nazywają współpracę z firmą, która pisze wniosek i dostarcza sprzęt, nieprawidłową i grożącą niekwalifikowalnością. Kapitałownia nie sprzedaje sprzętu, więc to nasz atut wobec firm IT oferujących „wniosek gratis”.

## Czego grant nie pokryje (Zalecenia, rozdział 3)

- Sprzęt używany, powystawowy, poleasingowy, na raty z kredytu albo pożyczki, koszty kredytu na prefinansowanie.
- Dostawa i montaż sprzętu jako osobna usługa, monitoring wizyjny, wynagrodzenia, amortyzacja, koszty rachunku, prowizje walutowe.
- Przy robotach: dokumentacja techniczna, audyt energetyczny, klimatyzacja, fotowoltaika, winda, źródła ciepła i OZE, okna i drzwi zewnętrzne, prace na zewnątrz budynku, dach, ingerencja w ściany nośne, części wspólne z innymi osobami prawnymi, pomieszczenia tylko dla personelu (gospodarcze, biurowe, socjalne). Korytarze i klatki proporcjonalnie do powierzchni.
- Roboty w cudzym budynku wymagają pisemnej zgody właściciela. Budynki zabytkowe są wyłączone z zasady „bez pozwoleń”.
- Meble medyczne muszą spełniać rozporządzenie MZ z 26.03.2019, inaczej są niekwalifikowalne. USG wszechstronne zgodnie z rozporządzeniem o świadczeniach POZ.
- Oprogramowanie tylko dla MUŚ z umowy (inaczej proporcjonalnie), licencja płatna jednorazowo albo okresowo do końca przedsięwzięcia, chmura dopuszczalna. Chatbot ma działać na stronie przychodni.
- Sprzęt ma stać w MUŚ. Wyjątki to USG przenośne na wizyty domowe, tablet i smartfon do wizyt i teleporad, serwer backupowy poza MUŚ.
- Na sprzęcie z grantu nie wolno zarabiać. Gospodarcze wykorzystanie infrastruktury najwyżej 20% rocznie, z ewidencją.
- Trzeba zrealizować 100% zakresu z umowy. Wydatki ponad grant przychodnia pokrywa sama, wkład własny nie jest wymagany.

## Wypłata i rozliczenie (Zalecenia, rozdziały 5 i 6, procedura § 9 i § 11)

- Transza w 14 dni od złożenia zapotrzebowania (załącznik 1 do Zaleceń). HRP i HP nie są wnioskiem o wypłatę.
- Pierwsza zaliczka do 80% grantu, więcej na uzasadniony wniosek. Kolejna po rozliczeniu co najmniej 70% poprzedniej. Refundacja do 100%.
- Każdą transzę rozlicza się w 3 miesiące, sprawozdaniem okresowym w 5 dni po okresie sprawozdawczym. Pierwszy okres zawsze od 1.01.2024, kolejne po 1–3 pełne miesiące, ciągle.
- Do sprawozdania skany: faktura (pro forma się nie liczy), dowód zapłaty, wyciąg z ewidencji z kodem projektu (bez pełnej księgowości comiesięczne zestawienie w arkuszu), opis dowodu według załącznika 2, wyciągi z rachunku projektu, dokumentacja szacowania i wyboru oferty, umowa z wykonawcą, protokół odbioru, przy robotach protokół odbioru, BHP i PPOŻ, zgoda właściciela i oświadczenie wykonawcy o BHP i PPOŻ, przy sprzęcie OT albo oświadczenie o braku obowiązku OT. NFZ zaleca zdjęcia przed i po robotach.
- Na fakturze dopisek o finansowaniu z umowy o powierzenie grantu i numer księgowy. Fakturę z adnotacjami drukuje się tylko raz.
- Raport końcowy w 5 dni po zatwierdzeniu ostatniego sprawozdania, a przy niezrealizowanych wskaźnikach w 14 dni od końca umowy. Obejmuje promocję, plan profilaktyki (kryt. 23), plan antydyskryminacyjny (kryt. 28), DNSH, wykorzystanie komercyjne.
- Okres realizacji przedsięwzięć najpóźniej do 30.06.2028. W III naborze rozliczenie można wydłużyć do okresu pozwalającego rozliczyć grant przed końcem projektu (§ 11 ust. 6).
- Zmiany zakresu rzeczowego, wartości kategorii, kwoty i daty końcowej tylko aneksem. Inne zmiany HRP i HP na zgłoszenie. Zmiana nie może wpływać na ocenę kryteriów.
- Dokumentację przechowuje się przez realizację i 5 lat trwałości, łącznie z procesem wyceny z etapu wniosku.

## Placówki objęte Pzp (sprawdzone w ustawie 8.12.2026)

Źródło: tekst jednolity Pzp, Dz.U. 2026 poz. 793, wyciąg w `regulaminy/pzp_2026_wyciag_art2_28-31_91.txt`. Nie podawać tych przepisów z pamięci.
- Próg stosowania ustawy dla zamawiających publicznych to 170 000 zł netto od 1.01.2026 (art. 2 ust. 1 pkt 1). Wcześniej było 130 000 zł, ta kwota jest nieaktualna.
- Zakaz zaniżania wartości i dzielenia zamówienia w celu uniknięcia ustawy to art. 29 (nie art. 28, który mówi tylko, że podstawą jest wynagrodzenie netto ustalone z należytą starannością).
- Podobne dostawy sumuje się, nawet przy odrębnych postępowaniach albo ofertach częściowych (art. 30 ust. 2).
- Wyjątek dla małych części: część poniżej równowartości 80 000 euro (dostawy, usługi) można udzielić według przepisów właściwych dla jej wartości, jeśli takie części łącznie to najwyżej 20% wartości zamówienia (art. 30 ust. 4).
- Dwie drogi: odrębne postępowania na części albo jedno z ofertami częściowymi (art. 91 ust. 1). Brak podziału trzeba uzasadnić w dokumentach (art. 91 ust. 2).
- Zalecenia NFZ: placówka objęta Pzp szacuje wartość według ustawy z uwzględnieniem całej swojej podstawowej działalności, nie tylko przedsięwzięcia. Sumowanie w projekcie według tożsamości przedmiotowej, podmiotowej i czasowej (Zalecenia, przypis 3). Meble medyczne są w tej samej kategorii co sprzęt medyczny (załącznik 1 do Procedury).
- Definicji tożsamości czasowej nie ma w ustawie. Stanowiska UZP nie sprawdziłem, więc nie cytować go jako pewnika.

## Odpowiedzi NFZ z FAQ projektu (feniks.nfz.gov.pl/index.php/faq/, odczyt 8.12.2026)

FAQ to oficjalne stanowisko grantodawcy, ale nie zmienia procedury. Gdy FAQ i procedura się różnią, mówisz o tym klientowi i opierasz się na procedurze.

Wniosek i pacjenci
- Wniosek składa się tylko na główne MUŚ, ale do liczby pacjentów można doliczyć pacjentów z filii w tej samej gminie. Grantobiorca z I naboru może złożyć wniosek na kolejne MUŚ w tej samej gminie tylko wtedy, gdy jego pacjenci nie byli doliczeni wcześniej.
- Liczą się tylko pacjenci z listy aktywnej lekarza POZ, bez deklaracji do pielęgniarki i położnej. Minimum nie ma.
- Stan listy według FAQ i kryterium obowiązkowego nr 2: pierwszy dzień miesiąca poprzedzającego złożenie, w pkt 3.8 wniosku dane z ostatniego zestawienia zatwierdzonego przez NFZ. Procedura § 3 ust. 2 mówi o dniu złożenia, więc przy progu sprawdzasz obie daty.
- Limit 200 tys. euro dotyczy sumy wszystkich naborów i wszystkich MUŚ. Kurs III naboru 4,3938 zł, czyli 878 760 zł.
- Opieka koordynowana nie jest obowiązkowa, daje tylko punkty.
- Do wniosku nie dołącza się umowy z NFZ, zaświadczeń z ZUS ani US, ofert z szacowania. Rachunek bankowy potrzebny dopiero przy umowie (można użyć rachunku z poprzedniego grantu, jeśli nie służy niczemu innemu).
- Załączniki 3 (komplementarność) i 4 (plan antydyskryminacyjny) nie mają wzoru NFZ.
- Oświadczenie o pomocy publicznej musi wskazać, czy podmiot prowadzi działalność gospodarczą czy niegospodarczą, z danymi do oceny przesłanek z art. 107 ust. 1 TFUE. To kryterium obowiązkowe.
- Pełnomocnictwo w formie pisemnej (odręcznie albo e-podpisem, skan odręcznego wystarcza), z umocowaniem do złożenia wniosku. Warto dopisać składanie wyjaśnień.
- W HRP wpisuje się kwotę planowaną do rozliczenia, nie wyższą niż grant (np. dwa urządzenia po 180 tys. zł przy limicie 300 tys. zł wpisuje się po 150 tys. zł). Przy każdej pozycji cena jednostkowa. Kilka sztuk tego samego sprzętu wolno, jeśli to uzasadnione. Meble medyczne najlepiej jedną pozycją z uśrednioną ceną.
- Zakup w Polsce albo w innym kraju UE.

Wydatki
- Instalacja, konfiguracja i montaż sprzętu przez firmę są niekwalifikowalne. Zapytanie może je obejmować, ale do HRP wpisuje się tylko koszt kwalifikowalny.
- Doprowadzenie zasilania do stanowiska i ławki medyczne w poczekalni są kwalifikowalne (roboty i meble), montaż szaf serwerowych nie. Rolety i żaluzje montowane na stałe w silnie doświetlonych pomieszczeniach są dopuszczalne. Posadzka R10 wystarczy, R11 jest pożądana.
- Aktualizacja oprogramowania (np. rozszerzenie licencji istniejącego systemu) jest niekwalifikowalna, kwalifikowalny jest zakup.
- Sprzęt kupiony wcześniej (np. USG z października 2025) można rozliczyć, jeśli spełnia warunki, bo wydatki liczą się od 1.01.2024.
- Na sprzęcie z grantu nie wolno robić badań prywatnych ani zarabiać, także gdy część zapłacono z własnych środków. Sprzęt służy tylko świadczeniom POZ, nie AOS.
- VAT jest kwalifikowalny, jeśli nie można go odliczyć.
- Zestaw komputerowy to jednostka z systemem OEM, monitor, mysz i klawiatura, All in One bez monitora, notebook ze stacją dokującą i napędem.

Zakupy (uzupełnienie Zaleceń)
- Zapytania nie muszą być na wzorze NFZ. Dokumenty rozeznania po podpisaniu umowy powinny mieć logo UE.
- Szacowanie trzeba zrobić nawet przy jednym potencjalnym wykonawcy. Wydruk ceny z internetu ma zawierać nazwę sprzedawcy, nazwę towaru, parametry, cenę i datę.
- Do progu 80 tys. zł sumuje się wszystkie pozycje kategorii, nawet wysłane do różnych oferentów.

Umowa, weksel, rozliczenie
- Wzór umowy nie podlega negocjacjom. Załączniki do umowy przygotowuje grantobiorca.
- Weksel in blanco z deklaracją obowiązkowo w 7 dni po umowie (w uzasadnionych przypadkach 14 dni więcej), liczy się data wpływu do oddziału NFZ. Podpisy przy NFZ albo notariuszu. Małżonek osoby fizycznej wystawiającej weksel musi podpisać albo wyrazić zgodę, chyba że jest rozdzielność majątkowa.
- Przedłużenie umowy tylko przy opóźnieniu niezawinionym przez przychodnię.
- Trwałość według FAQ 5 lat od rozliczenia projektu przez NFZ, czyli mniej więcej do połowy 2033. Obowiązek trwałości ciąży na podmiocie (NIP), zmiana MUŚ w trwałości wymaga indywidualnej zgody, a przy robotach może być niemożliwa.
- Niewykorzystaną zaliczkę zwraca się w 7 dni od końca okresu sprawozdawczego. Z rachunku projektu płaci się tylko faktury projektu, bez lokat i przelewów na własne konto. Fakturę opłaconą po okresie sprawozdawczym rozlicza się w kolejnym. Sprawozdanie najwcześniej w ostatnim dniu okresu. Błędy na fakturze tylko korektą. (Ta część FAQ była odczytana w streszczeniu, przed cytowaniem klientowi sprawdź na stronie.)
- Kolejny, IV nabór będzie tylko, jeśli zostaną środki. Media nazywają III nabór ostatnim.

## Co piszą firmy doradcze (tylko do sprawdzenia, nie jako fakt)

Przegląd 8.12.2026: collect.pl, mdotacje.pl, dotacje-online.pl, rozliczeniamedyczne.pl, biznesmedical.pl (webinar 3.12), ekg24.pl (sklep ze sprzętem). Żadna nie podaje cen, wszystkie oferują bezpłatną konsultację. Rozbieżności, które mogą wracać w rozmowach:
- praktyki lekarskie jako wnioskodawcy (jedni piszą, że mogą, inni, że trzeba pytać NFZ),
- chatboty w chmurze (procedura i Zalecenia dopuszczają licencję bez abonamentu na stronie przychodni),
- część firm pisze, że 2 oferty potrzebne są zawsze, a Zalecenia mówią o 2 ofertach jako warunku skutecznego szacowania i rozeznania,
- collect.pl radzi powtarzać szacowanie po 3 miesiącach, Zalecenia mówią tylko o ważności ofert,
- NFZ na spotkaniu 25.02.2026 miał zalecać wycenę po cenie najwyższej albo średniej z ofert (dotacje-online.pl, II nabór, niesprawdzone).

## Jak liczą się punkty (załącznik 3)

Najpierw 18 kryteriów obowiązkowych, które mają postać TAK albo NIE. Jedno NIE oznacza ocenę negatywną. Wśród nich są pomoc publiczna, trwałość, zasada DNSH, standard dostępności POZ, równość szans, odporność na zmiany klimatu i poprawne przypisanie wydatków. Potem kryteria rankingujące, łącznie około 40 punktów, a dla powodzian więcej:

| Kryterium | Punkty |
|---|---|
| Opieka koordynowana (BPOK) | 10 za wszystkie grupy dziedzinowe (także deklarację na dzień umowy), 8 za 4 grupy, 7 za 3, 6 za 2, 5 za 1, 0 bez BPOK |
| Lokalizacja MUŚ (waga 2) | gmina miejska 2, miejsko-wiejska 4, wiejska 12, otwarcie placówki w gminie z listy „białych plam” 16 |
| Rozszerzenie diagnostyki | 1 |
| Telemedycyna, także współpraca z AOS lub szpitalem | 2 |
| Plan działań profilaktycznych (załącznik 5 do wniosku) | 1 |
| Rozwój infrastruktury i cyfryzacja | 1 |
| Zakresy POZ w umowie NFZ | 2 za wszystkie trzy (lekarz, pielęgniarka, położna), 1 za dwa |
| Akredytacja CMJ | 1 |
| Rozwiązania dla osób z niepełnosprawnościami ponad standard | 1 |
| Plan działań antydyskryminacyjnych (załącznik 4) | 1 |
| Komplementarność z innymi projektami (załącznik 3) | 1 |
| GOZ, adaptacja do klimatu, efektywność energetyczna lub OZE | po 1, razem do 3 |

Przy remisie decydują najpierw lokalizacja, a potem opieka koordynowana. Punkty łatwe do zdobycia samym dobrze napisanym wnioskiem to diagnostyka, telemedycyna, plan profilaktyki, cyfryzacja, dostępność, plan antydyskryminacyjny, komplementarność i klimat, razem około 11. Deklaracja BPOK we wszystkich grupach daje 10 punktów, ale wiąże przychodnię w dniu umowy.

## Wyniki poprzednich naborów (listy NFZ, policzone 7.12.2026)

| | I nabór (ogłoszony 6.08.2024, lista 20.03.2025) | II nabór (ogłoszony 20.02.2026, lista 28.05.2026, aktualizacja 29.07.2026) |
|---|---|---|
| Wnioski | 2368 | 1527 |
| Granty | 1786, razem 670,6 mln zł, średnio 376 tys. zł | 1253, razem 432,9 mln zł, średnio 345 tys. zł |
| Odrzucone (ocena negatywna albo bez rozpatrzenia) | 582 (25%): 531 negatywnych, 51 bez rozpoznania | 274 (18%): 177 negatywnych, 97 bez rozpoznania |
| Najniższa liczba punktów z grantem | 4 | 2 |

**Wniosek dla sprzedaży.** W I i II naborze grant dostał każdy wniosek oceniony pozytywnie. O porażce decydowały więc błędy w kryteriach obowiązkowych albo braki formalne, a nie punkty. W III naborze pula wynosi 267 mln zł, czyli mniej niż przyznano w II naborze (433 mln zł). Jeśli wniosków będzie podobnie dużo, o grancie zaczną decydować punkty. Nie piszesz tego jako pewnika, tylko jako ryzyko.

Lista 388 podmiotów, które składały wniosek i nie dostały żadnego grantu, jest w `mailing/feniks-poz-2027-odrzuceni.json` (NIP, nazwa, adres, województwo, nabór, powód, KRS i e-mail z KRS, jeśli jest). 53 z nich przegrały w obu naborach.

## Na co uważać w rozmowie

- Liczba pacjentów to lista aktywna w konkretnym MUŚ. Ogłoszenie: stan na 1. dzień miesiąca poprzedzającego złożenie, procedura § 3 ust. 2: stan na dzień złożenia. Przy progu 5000 albo 10 000 sprawdzić obie daty.
- Filia nie dostaje grantu, wniosek na filię zostaje bez rozpoznania (§ 2 ust. 2).
- NFZ wzywa do uzupełnień i wyjaśnień z terminem 3 dni roboczych, przez e-Doręczenia albo ePUAP (§ 7 ust. 11). Klient musi pilnować skrzynki, także w święta.
- Odwołanie do Prezesa NFZ w 14 dni kalendarzowych od publikacji listy (§ 8 ust. 1).
- Łącznie w I i II naborze 3039 grantów (w mailach z 8.12.2026 omyłkowo 3040).
- Remont w budynku wynajmowanym wymaga oświadczenia o prawie do dysponowania nieruchomością na cele budowlane (załącznik 2a).
- Pomoc publiczna to obowiązkowe uzasadnienie w oświadczeniu 2c. Przy działalności komercyjnej ponad 20% trzeba je dokładnie opisać.
- Weksel, osobny rachunek, wymogi przy zakupach, oznaczenia promocyjne i sprawozdania to obowiązki po przyznaniu. Możemy pomóc przy rozliczeniu, ale ceny tej usługi nie ma w `wiedza.md`.
- Odwołanie od wyniku składa się do grantodawcy (§ 8 procedury).
- Nie obiecujesz grantu i nie piszesz, że „wszyscy dostają”. Piszesz, jak było w poprzednich naborach i że pula w III naborze jest mniejsza.

## Cena

Ustalona przez właściciela 10.12.2026, pełny opis w `wiedza.md` (sekcja FEnIKS dla POZ): 2600 zł netto (3198 zł brutto) na start, 3% netto grantu po podpisaniu umowy o powierzenie grantu, zwrot całych 2600 zł netto, jeśli grant nie zostanie przyznany (właściciel 14.12.2026), rozliczenie za 2% netto, płatność przelewem po fakturze. Dla porównania (strona doradcy365.pl, 8.12.2026): 5500 zł + 4%, 2750 zł + 6% albo 0 zł + 9%, rozliczenie dodatkowo 2–4%.
