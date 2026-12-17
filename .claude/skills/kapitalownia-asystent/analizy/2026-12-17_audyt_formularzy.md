# Audyt formularzy Kapitałowni

Data: 17.12.2026. Stan kodu: gałąź `main`, commit `122e408`. Wszystkie testy wykonane lokalnie (serwery na 127.0.0.1, każde żądanie POST oraz każde żądanie do formsubmit.co i kapitalownia.pl przechwycone atrapą). Do produkcji nie wyszło żadne zgłoszenie. Plików repozytorium nie zmieniałem.

## 1. Najważniejsze w trzech zdaniach

1. Formularz danych klienta (`formularz.kapitalownia.pl/`) ufa odpowiedzi FormSubmit. Jeśli FormSubmit odpowie „sukces”, zgłoszenie nie idzie drugą drogą, a komentarze w kodzie mówią, że od 5.12.2026 FormSubmit zwraca sukces bez dostarczenia maila. To jest ankieta opłaconych klientów, więc ich dane mogą przepadać bez śladu.
2. Wszystkie cztery formularze subdomeny pokazują „wysłano” także wtedy, gdy nic nie doszło (błąd 500, limit 429, brak internetu). Zapasowa droga jest wysyłana na ślepo (`no-cors`), a serwer ucina treść do 3000 znaków.
3. Formularze na samej stronie (`/kontakt/`, `/feniks-poz/`, `/zamowienie/`, `/ocena-szans/`, alert naborów) działają poprawnie od przeglądarki do `mail()`. Słabym punktem jest to, co dzieje się po `mail()`: jedna skrzynka, brak kopii zgłoszenia, SPF domeny obejmuje tylko jeden adres IP, brak stałego monitoringu.

## 2. Mapa formularzy

| Formularz | Plik | Dokąd wysyła | Pola widoczne / wymagane | Potwierdzenie | Błąd 500 i brak sieci |
|---|---|---|---|---|---|
| `/kontakt/` | `site/templates/form.mjs`, `site/assets/js/site.js:319-537` | `POST /api/formularz.php` (ten sam serwer) | Przed wyborem „Kim jesteś”: 10 / 5. Po wyborze: start 13 / 7, firma 14 / 9, rolnik 12 / 6, ngo 14 / 8, poz 14 / 8, inne 11 / 6. W DOM 40 kontrolek, 28 pól, 19 z wymaganiem | Ekran „Dziękujemy” z adresem e-mail | Komunikat po polsku, dane zostają, przycisk wraca |
| `/feniks-poz/` | to samo, `rodzaj=poz` zaznaczony z góry | to samo | 14 / 8 | to samo | to samo |
| `/zamowienie/` | to samo, tryb `order` | to samo, temat `[ZAMÓWIENIE]` | o 1 pole więcej (usługa wymagana, zgoda na start przed 14 dniami): od 12 / 7 do 15 / 10 | to samo | to samo |
| `/ocena-szans/` | `site.js:133-265` | Quiz liczy się w przeglądarce, nic nie wysyła. Zapis wyniku: `POST /api/formularz.php`, `zrodlo=ocena-szans` | Quiz: 6 pytań, wszystkie wymagane. Zapis po wyniku: 7 / 4 (e-mail, województwo, powiat, zgoda) | Wynik od razu, bez kontaktu. Po zapisie komunikat z adresem | Komunikat po polsku, dane zostają |
| `/nabory/` alert | `site.js:4-49` | `POST /api/formularz.php`, `zrodlo=alert-naborow` | 5 / 4 | Komunikat „Zapisane” | Komunikat po polsku, dane zostają |
| `formularz.kapitalownia.pl/` | `index.html` | 1) `formsubmit.co/ajax` 2) tylko po błędzie: `kapitalownia.pl/api/formularz.php` w trybie `no-cors` 3) tylko po błędzie sieci: zwykłe wysłanie formularza na formsubmit.co | 4 kroki. Firma i start: 17 / 11 (ścieżka 1, kontakt 6 / 6, szczegóły 7 / 3, koniec 3 / 1). NGO: 25 / 14. W DOM 31 pól, 16 wymaganych plus ścieżka | Ekran „Formularz wysłany” | Patrz P0-2: sukces mimo błędu albo utrata danych |
| `/mkidn/` | `mkidn/index.html` | Zawsze obie drogi naraz: formsubmit.co/ajax i `formularz.php` (`no-cors`) | 9 ekranów. 7 pytań jednokrotnego wyboru, opis 2 / 0, kontakt 7 / 4 | Wynik plus „Zgłoszenie jest u nas” | Zawsze „Zgłoszenie jest u nas”, patrz P0-2 |
| `/splot/` | `splot/index.html` | to samo | 7 ekranów. Kontakt 5 pól, wymagane: organizacja, imię, zgoda oraz e-mail albo telefon | to samo | to samo |
| `/niw/` | `niw/index.html` | to samo, dodatkowo odczyt z `api-krs.ms.gov.pl` | 8 ekranów. Kontakt 7 pól, wymagane: organizacja, województwo, imię, zgoda oraz e-mail albo telefon | to samo | to samo |

### Droga maila

- Strona główna: przeglądarka → `formularz.php` na home.pl → funkcja `mail()` → serwer pocztowy home.pl → `kapitalownia@gmail.com`. Nadawca `kontakt@kapitalownia.pl`, Reply-To to adres klienta (`formularz.php:189-204`, `config.php:6-7`).
- Subdomena: przeglądarka → FormSubmit (usługa zewnętrzna, darmowa) → `kapitalownia@gmail.com`. Druga droga to ten sam `formularz.php`.

### Pojedyncze punkty awarii

| Punkt | Dowód | Skutek |
|---|---|---|
| Jedna skrzynka docelowa `kapitalownia@gmail.com` dla obu dróg | `config.php:6`, `index.html:207`, `mkidn/index.html:220` | Filtr spamu Gmaila, pełna skrzynka albo blokada konta zatrzymują wszystko naraz |
| Zgłoszenie nie jest nigdzie zapisywane | `formularz.php:3` („Zgłoszenia nie są zapisywane na serwerze”) | Gdy mail nie dojdzie, zgłoszenia nie da się odzyskać |
| `mail()` zwraca prawdę przy samym przyjęciu do kolejki | `formularz.php:211` | Strona pokazuje sukces, a dostarczenie nie jest sprawdzane |
| SPF domeny to `v=spf1 a mx ~all` | odczyt dns.google 17.12.2026 | Autoryzowany jest tylko adres 46.242.243.20. home.pl wysyła pocztę z wielu zakresów (`_spf.home.pl`, `_spf1-3.hosting.home.pl`). Jeśli `mail()` wychodzi innym adresem, SPF daje softfail |
| DKIM | selektor `dkim._domainkey` istnieje. Nie wiadomo, czy `mail()` z PHP podpisuje wiadomości | Bez SPF i bez DKIM Gmail może odrzucić albo wrzucić do spamu |
| DMARC `p=none`, raporty na `kontakt@kapitalownia.pl` | odczyt dns.google | Polityka niczego nie blokuje, ale też nikt nie czyta raportów |
| FormSubmit | komentarze `index.html:463` (522 od 4.11.2026), `mkidn/index.html:651`, `splot/index.html:543` (sukces bez maila od 5.12.2026) | Usługa bez umowy i bez logu, zawodna od sześciu tygodni |
| Limit 5 zgłoszeń na godzinę z jednego IP | `config.php:8`, `formularz.php:51-62`, test lokalny: szóste zgłoszenie dostaje 429 | Dotyczy także drugiej drogi z subdomeny. Sieci komórkowe dzielą jeden adres IP na wielu użytkowników |
| Brak stałego monitoringu | `.github/workflows/test-formularza.yml:6-10` (tylko ręcznie albo po zmianie pliku, ostatnie zlecenie w `site/TEST-FORMULARZA.txt` z 12.10.2026) | Awarię zauważa dopiero właściciel, gdy przestają przychodzić maile |

## 3. Problemy

### P0

**P0-1. Formularz klienta gubi zgłoszenia, gdy FormSubmit odpowie „sukces” bez wysłania maila.**
- Dowód: `index.html:452-461`. Po odpowiedzi `success` kod od razu pokazuje ekran sukcesu i nie używa drugiej drogi. Test lokalny `fs200`: 1 żądanie, tylko do formsubmit.co. Formularze mkidn, splot i niw dostały 15-16.12 poprawkę „zawsze obie drogi”, a `index.html` ostatnio zmieniano 4.11.2026.
- Skutek: opłacony klient widzi „Formularz wysłany”, a jego danych nie ma w skrzynce. Tego nie da się wykryć po stronie firmy.
- Poprawka: wysyłać zawsze przez `formularz.php` i dopiero jego potwierdzoną odpowiedź traktować jako sukces. FormSubmit najwyżej jako dodatkowa kopia.

**P0-2. Formularze subdomeny pokazują sukces, gdy nic nie doszło.**
- Dowód w kodzie: druga droga idzie w trybie `no-cors` (`index.html:474`, `mkidn/index.html:647`, `splot/index.html:539`, `niw/index.html:703`), więc przeglądarka nie widzi kodu odpowiedzi. W mkidn, splot i niw dodatkowo `zapas().catch(function () {})` połyka błąd (`mkidn:652`, `splot:544`, `niw:708`), przez co gałąź „zgłoszenie nie doszło” jest nieosiągalna.
- Dowód w testach (3 viewporty, wynik identyczny):

| Scenariusz | `/` formularz klienta | mkidn, splot, niw |
|---|---|---|
| FormSubmit 522, serwer 500 | „Formularz wysłany” | „Zgłoszenie jest u nas” |
| FormSubmit 522, serwer 429 (limit) | „Formularz wysłany” | „Zgłoszenie jest u nas” |
| FormSubmit 522, serwer 422 (błąd walidacji) | „Formularz wysłany” | nie testowano osobno |
| FormSubmit 522, serwer niedostępny | przejście na stronę błędu formsubmit.co, dane utracone | „Zgłoszenie jest u nas” |
| Brak internetu | strona błędu przeglądarki, dane utracone | „Zgłoszenie jest u nas” |

- Skutek: klient jest pewien, że wysłał. Firma nic nie dostaje i o tym nie wie.
- Poprawka: dodać w `formularz.php` nagłówek `Access-Control-Allow-Origin: https://formularz.kapitalownia.pl`, wysyłać zwykłym `fetch` z `Accept: application/json` i pokazywać sukces tylko przy `ok: true`. Przy błędzie zostawić dane i pokazać komunikat z adresem e-mail. Usunąć trzecią drogę (zwykłe wysłanie na formsubmit.co).

**P0-3. Druga droga ucina ankietę klienta do 3000 znaków.**
- Dowód: `formularz.php:156` (`clean('opis', 3000)`), a `index.html:466-472` pakuje całą ankietę w jedno pole `opis`. Test z lokalnym PHP i atrapą sendmail: przy około 600 znakach na pole wysłano 5488 znaków i 18 pól, w mailu było 3000 znaków i 13 pól. Zabrakło między innymi uwag i zgody. Serwer odpowiedział 200.
- Skutek: przy dłuższych opisach dokumentacja powstaje z niepełnych danych, a nikt nie widzi, że czegoś brakuje.
- Poprawka: osobny tryb w `formularz.php` dla ankiety klienta, z własną listą pól i limitem rzędu 20 000 znaków. Gdy treść przekracza limit, serwer ma zwrócić błąd, a nie ciąć.

**P0-4. Brak kopii zgłoszenia i brak potwierdzenia dostarczenia.**
- Dowód: `formularz.php:3` i `:211`, `error_log` tylko przy `mail() === false` (`:207`).
- Skutek: to jest najbardziej prawdopodobne źródło wcześniejszych kłopotów z docieraniem. Każda awaria po `mail()` jest niewidoczna.
- Poprawka w trzech krokach:
  1. Zapisywać każde zgłoszenie do pliku poza katalogiem publicznym (data, temat, treść, wynik `mail()`), z usuwaniem po 30-60 dniach i wpisem w polityce prywatności.
  2. Wysyłać kopię na drugi adres u innego dostawcy (osobne wywołanie `mail()` albo SMTP z uwierzytelnieniem zamiast `mail()`).
  3. Codzienny test z GitHub Actions: zgłoszenie `[TEST]` plus sprawdzenie w Gmailu, że doszło.

### P1

**P1-1. SPF nie obejmuje serwerów pocztowych home.pl.**
- Dowód: `kapitalownia.pl TXT = v=spf1 a mx ~all`, A i MX wskazują 46.242.243.20. Rekord SPF samego home.pl wymienia kilkanaście zakresów.
- Skutek: możliwy softfail, a przy braku podpisu DKIM odrzucenie albo spam w Gmailu.
- Poprawka: otworzyć w Gmailu dowolny mail z formularza, wybrać „Pokaż oryginał” i odczytać SPF, DKIM, DMARC. Jeśli SPF nie ma wyniku PASS, dopisać do rekordu zakresy zalecane przez home.pl i włączyć podpis DKIM dla poczty wysyłanej ze skryptów. W Gmailu dodać filtr „od: kontakt@kapitalownia.pl, nigdy nie wysyłaj do spamu”.

**P1-2. Limit 5 na godzinę z jednego IP blokuje prawdziwych klientów, a komunikat wprowadza w błąd.**
- Dowód: test lokalny, szóste zgłoszenie z `/kontakt/` dostaje 429. Użytkownik widzi „Spróbuj ponownie za chwilę”, choć blokada trwa do godziny (`site.js:530-532` pomija komunikat serwera). Przez drugą drogę z subdomeny szósty klient widzi sukces (P0-2).
- Poprawka: podnieść limit do 20-30 i liczyć osobno dla adresu e-mail. Pokazywać komunikat serwera. Zgłoszenie ponad limit zapisywać do pliku zamiast odrzucać.

**P1-3. Zgłoszenia z subdomeny przychodzą drugą drogą jako zwykłe zapytania.**
- Dowód: `index.html:467` wysyła `rodzaj: 'inne'`. Test: temat maila „Zgłoszenie ze strony: Inna sytuacja, mazowieckie”. Splot i niw trafiają jako „Fundacja lub stowarzyszenie”.
- Skutek: ankieta opłaconego klienta wygląda w skrzynce jak nowe zapytanie. Łatwo ją przeoczyć.
- Poprawka: osobny temat, na przykład „[ANKIETA KLIENTA] imię, ścieżka”, „SPLOT 2.0: wynik, organizacja”.

**P1-4. Przy samym telefonie (splot, niw) Reply-To wskazuje na własną skrzynkę.**
- Dowód: `splot/index.html:538`, `niw/index.html:702` (`email || 'kontakt@kapitalownia.pl'`).
- Skutek: „Odpowiedz” w Gmailu wysyła odpowiedź do siebie. Telefon jest tylko w treści.
- Poprawka: pozwolić serwerowi przyjąć zgłoszenie bez e-maila, gdy jest telefon, i wpisać telefon do tematu.

**P1-5. Formularz klienta traci wszystko po odświeżeniu i ma tylko dymki przeglądarki zamiast komunikatów.**
- Dowód: test `afterReload`: krok 0, pola puste, brak zapisu w pamięci przeglądarki (jest tylko `removeItem` w `index.html:422`). Walidacja przez `reportValidity()` (`index.html:395`): 0 komunikatów w treści strony, tekst dymka w języku przeglądarki. Telefon „abc” przechodzi.
- Skutek: klient na telefonie, który przełączy kartę albo dotknie „odśwież”, zaczyna 17-25 pól od nowa.
- Poprawka: szkic w `localStorage` jak w `/kontakt/`, komunikaty po polsku pod polem z `aria-describedby`, prosta kontrola telefonu.

**P1-6. mkidn, splot, niw: wynik dopiero po podaniu kontaktu, mimo obietnicy „od razu”.** Opis w rozdziale 5.

**P1-7. `/zamowienie/` i mail odsyłają do Stripe, którego firma nie używa.**
- Dowód: `formularz.php:175` („Sprawdź płatność w panelu Stripe”), `README.md:25` i `:50`.
- Skutek: mylący mail. Trzeba też sprawdzić, czy na `/zamowienie/` ktokolwiek jeszcze trafia, skoro płatność jest przelewem.
- Poprawka: zmienić treść albo wycofać stronę i kierować klientów do jednej ankiety.

### P2

| Nr | Problem | Dowód | Poprawka |
|---|---|---|---|
| P2-1 | Serwer odrzuca e-mail z polskim znakiem, a przeglądarka go przepuszcza | test: `żaneta@example.com` → 422, komunikat przy polu się pokazuje | Ujednolicić wzorzec albo dopisać podpowiedź |
| P2-2 | Wysłanie w mniej niż 3 s od załadowania strony daje 429 i ogólny błąd | test `fastSubmit`. Możliwe przy przywróconym szkicu | Liczyć czas od pierwszej interakcji |
| P2-3 | Brak wskaźnika postępu w `/kontakt/` (są tylko numery sekcji) | test `stepIndicator` | Przy skróconym formularzu zbędne |
| P2-4 | Formularz klienta: po „Dalej” fokus zostaje na ukrytym przycisku | test `focusAfterNext: BUTTON:next` | Przenosić fokus na nagłówek kroku |
| P2-5 | mkidn, splot, niw: Enter na pytaniu nic nie robi, błąd pokazuje się w ukrytym kroku | test `keyboard.enterAdvances: false` | Enter ma działać jak „Dalej” |
| P2-6 | mkidn, splot, niw: jeden wspólny komunikat błędu. W splot i niw bez `aria-invalid`, fokus zostaje na przycisku. Brak `aria-describedby` | test `emptyContact` | Komunikat pod polem i fokus na polu |
| P2-7 | `/ocena-szans/`: błędy zapisu bez `aria-describedby`, odpowiedzi quizu znikają po odświeżeniu | test `describedby: 0`, `afterReloadQuizAnswers: 0` | Dodać powiązanie i zapis w `sessionStorage` |
| P2-8 | mkidn, splot, niw i formularz klienta: przycisk Wstecz przeglądarki wychodzi ze strony, powrót zaczyna od kroku pierwszego | test `browserBack` | `history.pushState` na każdym kroku |
| P2-9 | `?wyslano=1` pokazuje ekran sukcesu każdemu | test `wyslanoParamShowsSuccess`, `index.html:492` | Zniknie po usunięciu trzeciej drogi |
| P2-10 | Link „polityka prywatności” w zgodzie ma 19 px wysokości na telefonie (alert naborów, zapis oceny szans, mkidn, niw). Etykieta zgody 24 px na komputerze | test `small` | Zwiększyć odstęp linii albo dać `padding` |
| P2-11 | Podsumowanie błędów w `/kontakt/` nie ma `role="alert"` (dostaje fokus, więc czytnik je odczyta) | test `summaryRole: null` | Dodać `role="alert"` |
| P2-12 | Test `tests/form.test.cjs` utrwala błąd: zakłada, że odpowiedź drugiej drogi jest czytelna | `tests/form.test.cjs:9,26-28` | Po poprawce P0-2 dopisać testy dla 500, 429 i braku sieci |
| P2-13 | Polityka prywatności i stopki formularzy wymieniają FormSubmit | `mkidn/index.html:350`, `index.html` (akapit przed zgodą) | Zaktualizować po rezygnacji z usługi |

## 4. Wyniki testów lokalnych

Skrypty: `lib.cjs`, `site.cjs`, `sub.cjs`, `shots.cjs`. Wyniki surowe: `wyniki-site.json`, `wyniki-sub.json`, `wyniki-sub-quiz-splot-niw.json`, `wyniki-sub-klient-x-desktop.json`. Viewporty: 360×740 (profil Pixel 7), 390×844 (profil iPhone 13, silnik Chromium), 1440×900.

### Co przeszło

- Żaden formularz na żadnym viewporcie nie wychodzi poza ekran (`scrollWidth` równe `innerWidth` na każdym kroku).
- Pola, przyciski i opcje wyboru mają co najmniej 44 px. Wyjątki są w P2-10.
- `/kontakt/`, `/feniks-poz/`, `/zamowienie/`: komunikaty po polsku przy polu, `aria-invalid` i `aria-describedby` poprawne, podsumowanie błędów z linkami dostaje fokus. Błąd 500 i brak sieci: komunikat, dane zostają, przycisk wraca. Potrójne kliknięcie daje 1 żądanie. Szkic wraca po odświeżeniu i po cofnięciu (poza zgodą, celowo). Fokus widoczny na wszystkich 18-19 przystankach klawiatury, pole pułapka nieosiągalne, Enter wysyła.
- Pełna droga z lokalnym PHP i atrapą sendmail: wszystkie 6 rodzajów w `/kontakt/`, `/feniks-poz/`, `/zamowienie/`, zapis oceny szans i alert naborów dały mail z poprawnym tematem, nadawcą i Reply-To.
- Backend sprawdza te same pola wymagane co frontend (rodzaj, pola rodzaju, województwo z listy, opis od 20 znaków, e-mail, zgoda). Pułapka `www` daje pozorny sukces, pułapka czasowa i limit działają.
- `/ocena-szans/`: wynik pokazuje się bez kontaktu i bez żadnego żądania. To dobry wzorzec.
- Subdomena: potrójne kliknięcie daje 1 zgłoszenie (po jednym żądaniu na każdą drogę). Pusty kontakt nie wysyła nic.

### Co nie przeszło

- Wszystkie scenariusze błędów na subdomenie (tabela w P0-2).
- Ucięcie treści do 3000 znaków (P0-3).
- Szóste zgłoszenie w godzinie (P1-2).
- Utrata danych po odświeżeniu na całej subdomenie (P1-5, P2-8).
- Pozycje z tabeli P2.

### Usterki samych testów

- Pierwszy przebieg splot i niw nie doszedł do kroku kontaktu (skrypt nie zaznaczał wymaganych pól wyboru). Poprawione, drugi przebieg pełny.
- Pierwszy test drugiej drogi z lokalnym PHP dostał 429 przez pułapkę 3 s. Powtórzony z dłuższą pauzą. Pierwszy wynik zostawiłem w `wyniki-sub.json`, bo pokazuje sukces na ekranie przy 429.
- Pola `bodyLines` i `stripeMention` w `wyniki-site.json` oraz `mailBodyChars` w wynikach subdomeny są błędne (zły podział nagłówków w skrypcie). Treść maili sprawdziłem osobno w Pythonie i z tego pochodzą liczby w P0-3.
- Dymki walidacji w teście były po angielsku, bo Chromium w kontenerze ma angielski interfejs. W polskiej przeglądarce będą po polsku.

## 5. Formularz `/mkidn/`: obietnica a rzeczywistość

**Co obiecuje.** „Sprawdź w dwie minuty” (opis strony), „Zajmie to około dwóch minut”, „Odpowiedz na kilka pytań, a od razu zobaczysz, czy projekt spełnia warunki naboru”.

**Co się dzieje.**
1. Ekrany 1-7: siedem pytań jednokrotnego wyboru (branża, forma, aktywność, zadanie, wkład, budżet, wykonanie). Kliknięcie przechodzi dalej.
2. Ekran 8: dwa pola opisowe, oba do pominięcia.
3. Ekran 9 „Gdzie wysłać odpowiedź?”: 7 pól. Wymagane przed wynikiem: **imię, województwo, e-mail, zgoda na kontakt**. Opcjonalne: nazwa firmy, NIP albo KRS, telefon. Przycisk nazywa się „Pokaż wynik”.
4. Dopiero po przejściu walidacji pojawia się werdykt i uzasadnienia (`mkidn/index.html:572-619`).

Wynik jest policzony w przeglądarce już po ekranie 7. Pasek nad formularzem pokazuje pięć znaczków (zielony, wykrzyknik, krzyżyk) na bieżąco, na telefonie bez objaśnień. Użytkownik widzi więc, że odpowiedź istnieje, i że jest zasłonięta. Splot i niw działają tak samo.

**Ocena.**
- Zaufanie: obietnica „od razu” zostaje złamana w ostatnim kroku. Firma, która w tekstach podkreśla uczciwość („Uczciwie o szansach”), zaczyna znajomość od warunku. Tekst „Wynik zobaczysz od razu po kliknięciu” łagodzi to tylko częściowo.
- Konwersja: zwykle największy odpływ jest właśnie na ekranie z danymi przed wynikiem. Część osób wpisze fałszywy adres, żeby zobaczyć wynik. Liczb dla tego formularza nie ma, bo brak pomiaru kroków.
- Jakość leadów: osoby z wynikiem „nie kwalifikuje się” też muszą zostawić kontakt, co daje zgłoszenia bez wartości.
- RODO: uzależnienie wyniku od zgody na kontakt osłabia dobrowolność zgody.

**Proponowany wariant.**
1. Po ekranie 7 od razu pełny wynik: werdykt, pięć warunków z uzasadnieniem, terminy.
2. Pod wynikiem blok zależny od werdyktu:
   - „kwalifikuje się” i „do sprawdzenia”: „Wyślij mi wynik i sprawdźcie mój projekt”, pola e-mail i zgoda, opcjonalnie imię i dwa zdania o projekcie.
   - „nie kwalifikuje się”: krótka informacja, co zmienić, plus opcjonalny e-mail „dajcie znać o innych programach”.
3. Województwo, NIP, nazwa firmy i telefon przenieść do rozmowy po kontakcie. Do oceny formalnej nie są potrzebne.
4. Pytania opisowe z ekranu 8 pokazać po wyniku, razem z kontaktem.
5. Dodać zliczanie kroków (GoatCounter jest już na stronie głównej), żeby porównać warianty.

Ten sam układ działa już na `/ocena-szans/`.

## 6. Rozdzielenie: krótki formularz pozyskania (A) i ankieta do dokumentacji (B)

**Stan obecny.** Formalnie są dwa formularze, w praktyce się mieszają.
- `/kontakt/` pełni rolę A, ale ma 11-14 widocznych pól i 6-9 wymaganych (w tym opis od 20 znaków, forma prawna, staż, branża, cel). To kwalifikacja, a nie pierwszy kontakt.
- `formularz.kapitalownia.pl/` pełni rolę B (17-25 pól, 11-14 wymaganych), ale jest publiczny, z nagłówkiem i menu jak strona sprzedażowa, i powtarza dane kontaktowe, które firma już ma.
- `/zamowienie/` to trzeci formularz o tej samej treści co `/kontakt/`, opisany jako „ankieta po płatności”.
- Ten sam klient może więc wypełnić `/kontakt/`, potem `/zamowienie/`, potem formularz klienta.

**Formularz A, proponowany skład (4 pola plus zgoda).**

| Pole | Typ | Wymagane | Uzasadnienie |
|---|---|---|---|
| Czego szukasz | 5 kafelków: zakładam firmę, mam firmę, organizacja, przychodnia POZ, inne | tak | Kieruje zgłoszenie. Na stronach programów zaznaczone z góry, więc pole znika |
| E-mail | e-mail | tak | Jedyny kanał odpowiedzi |
| Województwo i powiat | jedno pole tekstowe z podpowiedzią albo lista województw | tak | Nabory PUP i LGD zależą od powiatu |
| Kilka słów o planie | pole tekstowe, bez minimum znaków | nie | Kto chce, napisze. Reszta odpowie w mailu |
| Zgoda | pole wyboru | tak | Wymóg |

Imię, budżet, termin, forma prawna, staż, usługa i źródła finansowania przechodzą do pierwszej odpowiedzi mailowej albo do ankiety B. Serwer musi wtedy przestać wymagać pól rodzaju i opisu od 20 znaków (`formularz.php:86-92`, `:157`).

**Ankieta B.**
- Jeden formularz zamiast dwóch (`/zamowienie/` i formularz klienta), wysyłany linkiem po ustaleniu współpracy.
- Bez ponownego pytania o dane, które firma już ma. Wystarczy e-mail do połączenia ze sprawą.
- Szkic zapisywany w przeglądarce, osobny temat maila, limit treści dopasowany do długich opisów, kopia zgłoszenia na serwerze.

## 7. Czego nie udało się sprawdzić

1. Czy maile z produkcyjnego `formularz.php` faktycznie dochodzą do Gmaila i z jakim wynikiem SPF, DKIM, DMARC. Wymaga wglądu w nagłówki prawdziwej wiadomości albo w folder spamu.
2. Z jakiego adresu IP home.pl wysyła pocztę ze skryptów i czy podpisuje ją DKIM.
3. Czy FormSubmit dziś odpowiada i czy dostarcza. Nie wysyłałem tam niczego. Opieram się na komentarzach w kodzie.
4. Zachowanie produkcyjnego serwera: wersja PHP, czy katalog limitu jest zapisywalny, czy ostrzeżenia PHP nie psują odpowiedzi JSON, logi błędów.
5. Prawdziwy Safari na iPhonie. Profil iPhone 13 działał na silniku Chromium.
6. Czytniki ekranu (VoiceOver, TalkBack). Sprawdziłem tylko atrybuty ARIA i fokus.
7. Tryb bez JavaScriptu. Przeczytałem kod (`formularz.php:17-30`, `noscript` w mkidn), nie testowałem.
8. Wyszukiwanie w KRS w `/niw/`. Żądanie do `api-krs.ms.gov.pl` było blokowane, testowałem ścieżkę „Nie mamy KRS”.
9. Rzeczywisty odpływ użytkowników na krokach. Brak danych analitycznych.
10. Scenariusz 422 dla mkidn, splot i niw nie był osobnym testem. Wniosek wynika z kodu i z testów 500 i 429.
