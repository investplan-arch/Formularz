# Audyt kapitalownia.pl i redesign do akceptacji (17.12.2026)

Nic nie zostało opublikowane. Zmiany są tylko na gałęzi `claude/redesign-podglad` (wdrożenie uruchamia wyłącznie push na `main`). Żaden formularz produkcyjny nie został wysłany, testy szły na lokalnym serwerze i atrapach.

Repozytorium strony i formularza: `investplan-arch/Formularz`. Strona kapitalownia.pl buduje się z `site/` (`node site/build.mjs`) i idzie na home.pl przez FTPS. Formularze formularz.kapitalownia.pl to pliki z katalogu głównego repo (`index.html`, `mkidn/`, `splot/`, `niw/`), serwowane przez GitHub Pages z `main`. Kod `main` i produkcja są zgodne (te same tytuły, sekcje i wysokości stron).

## 1. Wnioski poprzedniego audytora: co potwierdzam, co odrzucam

| Nr | Wniosek | Wynik | Dowód |
|---|---|---|---|
| 1 | Strona główna za długa | POTWIERDZAM | 12 709 px przy 390 px (poprzednio 12 772). „W czym pomagamy” 1614 px, współpraca 6201, opinie 7194, końcowe CTA 11 128. Po redesignie 8900 px, czyli o 30% krócej |
| 2 | Główny przycisk prowadzi do narzędzia tylko dla startujących | POTWIERDZAM | `/ocena-szans/` pyta o status bezrobotnego, PFRON, wieś. Fundacja, przychodnia i firma nie mają tam ścieżki |
| 3 | Pierwszy ekran: długi nagłówek, długi opis, zdjęcie Warszawy | POTWIERDZAM | H1 ma 5 wierszy na telefonie, przycisk dopiero na 603 px |
| 4 | Wygląd generycznej firmy doradczej, zdjęcia dekoracyjne | POTWIERDZAM | Zdjęcia stockowe ludzi przy laptopie, na `/o-nas/` uśmiechnięta kobieta w biurze, czyli sugestia zespołu, którego nie pokazujemy |
| 5 | Brak przykładów realizacji i fragmentów dokumentacji | POTWIERDZAM | Na całej stronie nie ma żadnego fragmentu dokumentu ani opisu realizacji |
| 6 | Statystyki 4 lata, 211, 86%, 5/5 bez źródła | POTWIERDZAM | Liczby wpisane na sztywno w `site/site.json` i `build.mjs`, bez metodologii. „211” ma dwa znaczenia (przyznane dofinansowanie na stronie, ocenione pozytywnie w DESIGN.md). Oznaczam jako NIEZWERYFIKOWANE |
| 7 | Opinie ogólne, same piątki, bez źródła | POTWIERDZAM | `site/opinie.json`: 6 opinii, brak daty i linku do źródła |
| 8 | O nas powtarza stronę główną | POTWIERDZAM | Te same sekcje: liczby, czym się zajmujemy, jak pracujemy, uczciwie o szansach, opinie |
| 9 | Cennik trudny do znalezienia | POTWIERDZAM, ale to CELOWE | `/zamow/` ma `noindex` i żadnych linków z menu. Test `cennik nie jest publiczny` pilnuje tej decyzji właściciela. To decyzja do potwierdzenia, nie błąd |
| 10 | Niespójne ceny, terminy i warunki | POTWIERDZAM | 18 sprzeczności w tabeli audytu SEO. Najważniejsza: regulamin, cennik i polityka opisują płatność przez Stripe, a płatność jest tylko przelewem |
| 11 | `/splot/`, `/niw/`, `/mkidn/` dają 404 | POTWIERDZAM | 404 na kapitalownia.pl. Te adresy działają tylko na formularz.kapitalownia.pl |
| 12 | Zakończone nabory PROO i NOWEFIO mają noindex | POTWIERDZAM | `build.mjs:798` ustawia `noindex` dla statusu „zakończony”, a po 14 dniach strona znika i daje 404 |
| 13 | Formularz sprzedażowy i ankieta do dokumentacji nierozdzielone | POTWIERDZAM | `/kontakt/` ma 41 pól w kodzie i 10 wymaganych. Formularz klienta ma 32 pola i 17 wymaganych |
| 14 | Formularz MKiDN żąda kontaktu przed wynikiem | POTWIERDZAM | Wynik pojawia się dopiero na ekranie 9, po imieniu, województwie, e-mailu i zgodzie, mimo obietnicy „od razu”. Tak samo działają formularze SPLOT i NIW |
| 15 | Powtarzające się treści | POTWIERDZAM | „Uczciwie o szansach”, „Jak pracujemy” i opinie są na 3 podstronach w tym samym brzmieniu |

Czego poprzedni audytor nie zauważył:
- Strona deklaruje „jedna osoba od początku do końca”, a marka ma być zespołem. W opiniach klienci piszą o „personelu” i „drużynie”.
- Wydajność i dostępność są dobre, więc nie tu leży problem. Lighthouse na produkcji: Performance 91 do 98, Accessibility, Best Practices i SEO po 100. axe-core: 0 naruszeń WCAG na 4 stronach.
- `/nabory/` ma na telefonie 96 115 px i 348 kart naraz.
- Formularze subdomeny wysyłają zgłoszenia przez zewnętrzną usługę FormSubmit na skrzynkę Gmail, bez kopii zapasowej.

## 2. Problemy według priorytetów

### P0
1. **Płatności: strona mówi Stripe, firma przyjmuje tylko przelew.** `/zamow/` ma 9 linków `buy.stripe.com`, `/platnosc/` przycisk „Przejdź do płatności 850 zł”, regulamin (pkt 3, 4, 5) i polityka prywatności opisują wyłącznie Stripe. Klient może zapłacić kanałem, którego nie obsługujemy, a regulamin nie odpowiada rzeczywistości.
2. **Regulamin i polityka prywatności bez firmy przedsiębiorcy i adresu.** `site/site.json` ma puste pola `firma.nazwa` i `firma.adres`. Przy sprzedaży usług konsumentom i jako administrator danych trzeba podać, kto jest usługodawcą. Marka w komunikacji zostaje „Kapitałownia”, ale dokumenty prawne wymagają osobnej decyzji. Data „obowiązuje od” zmienia się codziennie, bo jest datą budowy strony.
3. **Zakończone nabory tracą widoczność.** Strony PROO 1a i NOWEFIO dostały `noindex, nofollow`, a po 14 dniach dadzą 404. Ruch z Google na te frazy przepada do następnej edycji.
4. **Główny przycisk strony prowadzi 4 z 5 grup klientów w złe miejsce** (ocena szans tylko dla startujących).

### P1
5. `/splot/`, `/niw/`, `/mkidn/` dają 404 na głównej domenie. Rozwiązanie: przekierowania 302 w `.htaccess` na formularz.kapitalownia.pl.
6. Strona główna za długa i bez dowodów kompetencji (poprawione w redesignie).
7. Zdjęcia stockowe ludzi sugerują zespół (usunięte z nagłówków w redesignie).
8. Liczby 4 lata, 211, 86%, 5/5 bez metodologii, opinie bez źródła i daty.
9. „Jedna osoba od początku do końca” sprzeczne z komunikacją zespołową.
10. Tytuły albo opisy za długie na 24 z 37 głównych podstron. Gotowe wersje dla 15 stron są w raporcie SEO.
11. `/nabory/` na telefonie: 348 kart naraz. Propozycja: 30 kart i „Pokaż kolejne”.
12. Open Graph bez wymiarów obrazka, formularz.kapitalownia.pl bez żadnego podglądu linku na Facebooku i Messengerze. To uderza w ruch z postów.
13. Dane strukturalne: brak adresu w organizacji, FAQPage tylko na `/faq/`, zła data w Article na 16 poradnikach.

### P2
14. Preload nieużywanego fontu, WebP bez nagłówka cache.
15. 355 krótkich stron naborów w mapie strony z codziennie nową datą.
16. Powtórzone sekcje między stroną główną, O nas i Ofertą.

## 2a. Formularze i docieranie zgłoszeń (osobny audyt, pełny raport w `2026-12-17_audyt_formularzy.md`)

Formularze na kapitalownia.pl (`/kontakt/`, `/feniks-poz/`, `/zamowienie/`, `/ocena-szans/`, alert naborów) działają poprawnie aż do funkcji wysyłki poczty. Zgłoszenia giną na subdomenie formularz.kapitalownia.pl i po wysyłce.

### P0
1. **Ankieta klienta na formularz.kapitalownia.pl ufa usłudze FormSubmit i nie ma drugiej drogi.** Według komentarzy w kodzie od 5.12 FormSubmit potrafi zwrócić sukces bez wysłania maila. Formularze MKiDN, SPLOT i NIW dostały poprawkę, ankieta klienta (`index.html`) nie.
2. **Cała subdomena pokazuje „wysłano”, gdy nic nie doszło.** W teście MKiDN, SPLOT i NIW pokazały sukces przy błędzie 500, 429 i bez internetu. Ankieta klienta przy braku sieci przenosi na stronę błędu i traci wpisane dane.
3. **Druga droga ucina ankietę do 3000 znaków.** W teście z 5488 znaków i 18 pól doszło 3000 znaków i 13 pól, a serwer odpowiedział sukcesem.
4. **Zgłoszenia nie są nigdzie zapisywane.** Jedna skrzynka Gmail dla obu dróg, brak dziennika na serwerze i brak stałej kontroli dostarczenia.

### P1
5. SPF domeny obejmuje jeden adres serwera, a home.pl wysyła z wielu. Możliwy „softfail”, do potwierdzenia w nagłówkach maila w Gmailu.
6. Limit 5 zgłoszeń na godzinę z jednego adresu IP, szóste dostaje mylący komunikat.
7. Ankieta klienta przychodzi drugą drogą z tematem jak zwykłe zapytanie.
8. Formularze SPLOT i NIW przy samym telefonie ustawiają adres odpowiedzi na naszą własną skrzynkę.
9. `/zamowienie/` i mail po ankiecie odsyłają do Stripe.
10. `/kontakt/` ma 11 do 14 widocznych pól i 6 do 9 wymaganych, więc nie jest krótkim formularzem.

Nie sprawdzono: faktycznego dostarczania i nagłówków w Gmailu, adresów wysyłki home.pl, prawdziwego Safari, czytników ekranu.

## 3. Ścieżki pięciu klientów (stan obecny)

| Klient | Rozumie ofertę w 5 s | Znajduje program | Koszt | Powód zaufania | Kliknięcia i pola do kontaktu | Gdzie odpada |
|---|---|---|---|---|---|---|
| Bezrobotny, dotacja z urzędu pracy | tak | tak, 1 klik | nie ma na stronie | liczby bez źródła | 2 kliknięcia, 10 pól wymaganych | długi formularz, brak ceny |
| Przedsiębiorca, inwestycja | częściowo | tak | nie | słaby | 2 kliknięcia, 12 pól | główny przycisk prowadzi do oceny dla startujących |
| Fundacja | częściowo | tak | nie | słaby | 2 kliknięcia, 11 pól | ocena szans nie pasuje, brak przykładów grantów |
| Kierownik przychodni | nie, dopiero na 3977 px | tak, po przewinięciu | nie | brak realizacji | 1 klik i formularz na podstronie | sekcja FEnIKS jest głęboko |
| Firma kreatywna, MKiDN | nie, dopiero na 4517 px | tak, po przewinięciu | nie | brak | przejście na subdomenę | zmiana domeny i wyglądu w połowie ścieżki |

Po redesignie każda z tych osób widzi swoją sytuację w drugim ekranie („Wybierz swoją sytuację”), a kontakt to 5 pól na tej samej stronie.

## 4. Kierunek designu

Przejrzałem układ stron Deloitte, EY, PwC, KPMG i Grant Thornton pod kątem hierarchii, nie wyglądu. Wspólne cechy: jeden jasny komunikat, nawigacja według sytuacji klienta, dowody w postaci publikacji i metod pracy zamiast zdjęć ludzi, typografia jako główny nośnik charakteru. Dla małej firmy doradczej to lepszy wzór niż szablon SaaS z kartami i ikonami.

Dwie koncepcje pierwszego ekranu (zrzut `koncepcje_A_B.png`):
- **A, „Arkusz”.** Jasny papier, szeryfowy nagłówek, obok arkusz „Zakres opracowania” z siedmioma pozycjami. Pokazuje produkt, czyli dokumentację.
- **B, „Terminarz”.** Granat, obok lista najbliższych terminów naborów.

**Wybieram A.** Uzasadnienie: (1) wiarygodność, bo klient widzi, za co płaci, a nie obietnicę; (2) czytelność, bo jasne tło i ciemny tekst czyta się lepiej na telefonie w słońcu; (3) konwersja, bo terminarz zależy od tego, czy akurat trwa nabór dla danej osoby, a zakres opracowania jest prawdziwy zawsze. Terminy naborów zostają jako trzecia sekcja.

Paleta (zweryfikowana z propozycją): papier `#f6f4ee`, biel `#ffffff`, granat `#0f1b33`, tekst `#232c3f`, niebieski linków `#1f47b0`, linie `#cbc6b8`, mosiądz `#86672c` tylko do numeracji i terminów, zieleń `#176447` tylko dla potwierdzeń. Z zaproponowanej palety odrzucam chłodne tło `#F7F8FA`, bo z granatem daje wygląd szablonu SaaS. Ciepły papier nawiązuje do dokumentu i do dotychczasowego kremu marki.

Typografia: nagłówki Source Serif 4, tekst IBM Plex Sans. Oba kroje mają polskie znaki i są serwowane z własnego serwera. Zaokrąglenia 2 px, linie zamiast kart, bez gradientów, bez ikon w kolorowych kwadratach, bez animowanych liczników. Logo bez zmian.

## 5. Co zostało zbudowane (gałąź `claude/redesign-podglad`)

Nowa strona główna, 8 sekcji zamiast 11:
1. Pierwszy ekran z arkuszem „Zakres opracowania” i linią „NIP, sprawdź w CEIDG”.
2. Wybierz swoją sytuację (6 ścieżek, w tym przychodnia i branża kreatywna).
3. Najbliższe terminy naborów (tabela z danych robota naborów).
4. Jak wygląda współpraca (4 kroki).
5. Koszty i zasady rozliczenia (bez kwot, zgodnie z decyzją o niepublicznym cenniku).
6. Jak możesz nas sprawdzić (dane firmy, źródła z datą, kontrola przed wysłaniem, ustalenia na piśmie) i 3 opinie.
7. Najczęstsze pytania (5).
8. Krótkie zgłoszenie: 5 pól (kogo dotyczy, na co, województwo, e-mail, zgoda). Wysyła do tego samego `/api/formularz.php`, backend bez zmian.

Na wszystkich podstronach: nowa typografia i paleta, nagłówki bez zdjęć stockowych ludzi, przycisk w menu „Opisz sytuację”.

Nagłówek główny: „Dotacje i granty dla firm i organizacji”. Wariant pod pożyczki i SEO (użyty w koncepcji B): „Wnioski o dotacje, granty i pożyczki preferencyjne”.

Wariant bez statystyk: nowa strona główna nie pokazuje 4 lat, 211, 86% ani 5/5. Wrócą, gdy będzie metodologia.

### Zmienione pliki
- `site/templates/home2.mjs` (nowy): treść i układ strony głównej, obie koncepcje pierwszego ekranu.
- `site/assets/css/redesign.css` (nowy): tokeny, typografia, komponenty.
- `site/assets/js/site.js`: obsługa krótkiego zgłoszenia.
- `site/build.mjs`: podpięcie nowej strony głównej, fonty, tekst przycisku w menu, podgląd koncepcji B pod `/podglad-hero-b/` (tylko w wersji roboczej).
- `tests/site.test.cjs`: test pierwszego ekranu dopasowany do nowego układu i nowy test krótkiego zgłoszenia.
- `package.json`, `package-lock.json`: font IBM Plex Sans.

### Testy lokalne
- `npm test`: 45 z 45 testów przechodzi (w tym wysyłka krótkiego zgłoszenia do lokalnego PHP z przechwyconą pocztą).
- Krótkie zgłoszenie z atrapą serwera: sukces na iPhone 13, błąd 500 na Pixel 7, brak sieci przy 360 px, błąd pola z serwera, podwójne kliknięcie (1 żądanie), odświeżenie po błędzie (treść zostaje). Wszystkie przeszły. Pola mają co najmniej 44 px wysokości, nic nie wychodzi poza ekran, kolejność klawiaturą jest poprawna.
- Szerokości 360, 390, 430, 768, 1024, 1440, 1920 px: brak przewijania w poziomie.
- Lighthouse i axe dla nowej wersji: NIE uruchomione. Wyniki z sekcji 1 dotyczą obecnej produkcji.

### Porównanie długości strony głównej

| Szerokość | Obecnie | Po zmianie |
|---|---|---|
| 390 px | 12 709 px | 8900 px |
| 1440 px | 7970 px | 5969 px |

Zrzuty: `porownanie_komputer_przed_po.png`, `porownanie_telefon_przed_po.png`, `koncepcje_A_B.png`, pełne strony `new_A_1440_full.png` i `new_A_390_full.png` w katalogu roboczym sesji.

## 6. Czego brakuje i wymaga prawdziwych materiałów
1. **Zanonimizowany fragment prawdziwej dokumentacji** (strona biznesplanu albo tabela wydatków). Teraz w arkuszu jest uczciwy, ogólny zakres opracowania, a nie dokument klienta.
2. **Realizacje.** Sekcji nie ma, bo nie mam potwierdzonych danych do publikacji. Potrzebne: 3 do 5 spraw z programem, rokiem, kwotą i zgodą klienta, bez nazwisk.
3. **Źródło opinii.** Link do profilu Google albo Facebooka i daty.
4. **Metodologia liczb** 4 lata, 211, 86%.
5. **Dane usługodawcy** do regulaminu i polityki prywatności.
6. **Nowy regulamin** pod płatność przelewem i składanie wniosków z konta klienta.

## 7. Plan wdrożenia i powrót do poprzedniej wersji
1. Akceptacja koncepcji i decyzji z sekcji 8.
2. Poprawki P0, które nie zależą od designu: usunięcie Stripe z `/zamow/`, `/platnosc/`, regulaminu i polityki, przekierowania `/splot/`, `/niw/`, `/mkidn/`, zakończone nabory bez `noindex`.
3. Pull request z `claude/redesign-podglad` do `main`. Workflow sam uruchamia testy, a przed wgraniem zapisuje kopię plików z serwera jako artefakt na 90 dni.
4. Po wdrożeniu: zgłoszenie TEST z krótkiego formularza, sprawdzenie podglądu linku na Messengerze.
5. Powrót: `git revert` commita scalającego na `main` i ponowne wdrożenie albo przywrócenie kopii z artefaktu.

## 8. Decyzje do akceptacji
1. Koncepcja A czy B pierwszego ekranu.
2. Czy cennik zostaje niepubliczny. Jeśli tak, sekcja kosztów zostaje bez kwot.
3. Czy strona główna ma być bez statystyk do czasu ustalenia metodologii.
4. Czy usuwamy zdanie „jedna osoba od początku do końca”.
5. Czy usuwamy Stripe ze strony i przepisujemy regulamin pod przelew.
6. Jakie dane usługodawcy podajemy w regulaminie i polityce prywatności.
7. Czy krótkie zgłoszenie zastępuje długi formularz jako główny punkt kontaktu, a długi zostaje dla osób, które chcą od razu podać szczegóły.
8. Czy zakończone nabory zostają w Google z komunikatem „nabór zakończony”.

Pełne raporty cząstkowe: SEO, wydajność i spójność w `scratchpad/audyt/seo/RAPORT.md`, formularze w `scratchpad/audyt/formularze/RAPORT.md`.
