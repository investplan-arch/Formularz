# Lejek sprzedaży na Messengerze (analiza 3.11.2026)

Ten plik powstał z analizy 471 rozmów z 45 dni (2653 wiadomości, w tym 1131 naszych). Etapy pochodzą z agentów sprzedażowych open source, ale są dopasowane do naszej ścieżki. SalesGPT zmienia zachowanie zależnie od etapu rozmowy. AgentSDR prowadzi kartę leada, oznacza odpowiedzi, planuje follow-upy i wymaga zatwierdzenia przez człowieka. Czytasz ten plik przed każdą serią odpowiedzi, razem z `glos.md` i sekcją „Sprzedaż na Messengerze” w `messenger.md`.

## Liczby, od których zaczynamy

| Etap | Liczba | Przejście |
|---|---|---|
| Rozmowy | 471 | |
| Klient odpisał chociaż raz | 235 | 50% (do komentujących tylko 18%) |
| Dostał cenę | 87 | 37% odpisujących |
| Dostał link do płatności | 52 | 60% tych z ceną |
| Napisał, że zapłacił | 1 | 2% tych z linkiem |

Cena nie jest problemem. Konkurencja bierze za wniosek do Wsparcia w starcie 1800 zł brutto, z czego 1100 zł przy naborze albo odbiorze dokumentów, niezależnie od wyniku (oferta na tally.so, 2026). U nas 1050 zł płaci się tylko po sukcesie. Problemem są zaufanie, czas i sposób prowadzenia rozmowy.

## Pięć przecieków (dowody z rozmów)

1. **Cisza.** W 58 rozmowach ostatnia wiadomość jest od klienta i nikt nie odpisał przez ponad 24 godziny. Wśród nich jest adres e-mail podany do kontaktu, numer telefonu do oddzwonienia, „ok, wypełnię i napiszę” i „jeśli jeszcze aktualne, proszę dać znać”. Po 24 godzinach Meta blokuje zwykłą wiadomość strony, więc taki lead przepada na zawsze. Badanie Lead Response Management (InsideSales, 2007) pokazuje, że szansa na zakwalifikowanie leada w pierwszych 5 minutach jest około 21 razy większa niż po 30 minutach.
2. **Brak zaufania przy płatności z góry.** Najczęstsze obiekcje to decyzja z kimś (41), zaufanie (25) i prośba o telefon (23). Klienci piszą wprost, że już raz zapłacili innej firmie i stracili kontakt, że chcą porozmawiać przez telefon „a nie od razu płacić”, że chcą umowy albo kogoś na miejscu. Jedyny lead, który po takiej obiekcji poszedł dalej, dostał umowę.
3. **Link za wcześnie, bez wartości.** Link padał w osobnej, suchej wiadomości „Płatność 850 zł tutaj…”, czasem przed ceną albo zaraz po jednym pytaniu kwalifikującym. Potem szło „czy wypełniał Pan formularz?”, choć formularz otwiera się dopiero po płatności. 20 z 52 osób po linku nie odpisało już ani słowa.
4. **Wykład zamiast rozmowy.** Mediana naszej wiadomości miała 295 znaków. 62 rozmowy urwały się po naszej informacji bez pytania, 51 po pytaniu kwalifikującym. Kwalifikacja ciągnęła się po 20 do 40 wiadomości. Było też co najmniej 8 sprostowań („muszę sprostować”, „poprawiam się”, „umknęło mi to”), a każde z nich obniża autorytet.
5. **Niechlujna forma.** 233 wiadomości były kopiami 6 szablonów. W naszych wiadomościach było 59 emotek, 77 dwukropków, 46 podwójnych spacji, zdania zaczynane małą literą i słowa bez polskich znaków („Poszlo”, „ktory”). Zdarzały się też odpowiedzi „Ok”, „Tak :)”, „Pan*” i „Hahaha :D” do osoby, która nas krytykowała. Wcześniejsze sesje podawały ceny spoza `wiedza.md` (1100 zł, 2350 zł, „zwracamy połowę”) i link do formularza z dopiskiem `utm_source=chatgpt.com`.

## Etapy i cel każdego

Na każdym etapie masz jeden cel i limit naszych wiadomości. Gdy limit się kończy, przechodzisz dalej z tym, co wiesz.

1. **Powitanie (1 wiadomość).** Reagujesz na to, co klient napisał, i zadajesz jedno pytanie, które najbardziej zawęża ścieżkę. Bez kwot i bez płatności (hook to pilnuje).
2. **Kwalifikacja (najwyżej 2 nasze wiadomości).** Potrzebujesz trzech rzeczy: status (bezrobotny, etat, działająca firma, organizacja), miejsce (powiat albo gmina) i cel z kwotą. Pytasz, nie wykładasz warunków programu. Jeśli klient sam podał dwie z trzech, od razu przechodzisz do rekomendacji.
3. **Rekomendacja z ceną (1 wiadomość).** Jedna droga i jedno zdanie, dlaczego właśnie ta. Do tego kwota, którą realnie można dostać, i zdanie z ceną z `CLAUDE.md` albo `glos.md` z informacją, że po stronie klienta jest tylko formularz. Kończysz „Zaczynamy?”.
4. **Obiekcje.** Według tabeli niżej, jedna obiekcja na wiadomość.
5. **Domknięcie.** Po „tak” podajesz dane do przelewu i jedno zdanie o tym, co dalej. Po wpływie przelewu wysyłasz formularz, a na jego podstawie piszemy kompletną dokumentację. Umowę wysyłasz tylko wtedy, gdy klient sam o nią poprosi (właściciel 3.11.2026), nie proponujesz jej z własnej inicjatywy.
6. **Po linku.** Jeden follow-up, tylko w oknie 24 godzin od ostatniej wiadomości klienta, najlepiej 20 do 23 godzin po niej. Pytasz o to, co go wstrzymuje, a nie o formularz. Nigdy nie piszesz „czy wypełniał Pan formularz”, bo formularz otwiera się dopiero po płatności (hook to blokuje).

## Obiekcje i odpowiedzi

Piszesz stylem z `glos.md`, czyli krótko, płynnie i z konkretem klienta. Poniżej jest treść, a nie gotowy tekst do skopiowania.

| Obiekcja | Co robisz |
|---|---|
| Złe doświadczenie, „jaką mam pewność” | Jedno zdanie zrozumienia, potem fakty. Gwarancji nikt nie daje, bo decyduje instytucja, dlatego 1050 zł płaci się tylko po przyznaniu. Za płatność wystawiamy fakturę, a firmę widać w CEIDG po NIP. Umowę wysyłasz wyłącznie na prośbę klienta. |
| „Chcę porozmawiać przez telefon” | Nie obiecujesz telefonu (właściciel 16.12.2026: nie dzwoni). Odpowiadasz, że pracujemy na piśmie, żeby wszystko zostało czarno na białym, odpowiadasz od razu na pytania klienta i proponujesz umowę do przeczytania przed wpłatą. Wzór w wiedza.md, „Rozmowa telefoniczna”. |
| „Nabór jeszcze nie ogłoszony” | Wyjaśniasz, że nabory na Wsparcie w starcie zamykały się po godzinie albo po jednym dniu, więc gotowy wniosek oznacza złożenie w pierwszej godzinie. Jeśli klient nie chce płacić teraz, nie naciskasz. Prosisz o e-mail albo telefon i zgodę na kontakt, gdy pośrednik ogłosi nabór, bo na Messengerze po 24 godzinach już nie napiszemy. |
| „Wolę dotację niż pożyczkę” | Pokazujesz rachunek: 0,25% rocznie, rok bez spłaty kapitału i umorzenie przy rejestracji w urzędzie. Jeśli klient nadal chce dotacji, uczciwie mówisz, co musiałby zmienić (np. rejestracja w urzędzie pracy). |
| „Muszę porozmawiać z mężem, zarządem albo wspólnikiem” | Pytasz, kiedy będzie rozmowa, i proponujesz, że odpowiesz na pytania tej osoby tutaj. Prosisz o kontakt na później, tak jak przy naborze. |
| „Drogo”, „napiszę sam” | Porównujesz 850 zł z kwotą 40 do 55 tys. zł i z tym, że odrzucony wniosek to zwykle pół roku do roku czekania na kolejny nabór. Druga część jest tylko po sukcesie. Bez nacisku, jedno zdanie. |
| „Czy to bot?” | Według C7b w `scenariusze.md`, czyli uczciwie, że pisze asystent Kapitałowni, a sprawy prowadzi zespół. |

## Czas

- **Nikt nie czeka.** Każda wiadomość klienta dostaje odpowiedź w tej samej serii. Nawet jeśli to tylko „dziękuję”, a rozmowa jest w toku, odpowiadasz następnym krokiem.
- **Automatyczny obchód (właściciel 4.11.2026).** Trzy zaplanowane zadania budzą główną sesję codziennie między 8 a 22 czasu polskiego, mniej więcej co godzinę, w nierównych odstępach (8.12, 9.19, 10.04, 11.12 i dalej w tym rytmie). Każdy obchód to `leady.py`, odpowiedzi według tego pliku, sprawdzenie Gmaila i krótki raport.
- **Okno 24 godzin.** Po ostatniej wiadomości klienta mamy 24 godziny na zwykłą wiadomość. Follow-up po linku wysyłasz w tym oknie, a nie „za kilka dni”.
- **Kontakt na później.** Gdy klient mówi „nie teraz”, zanim okno się zamknie, prosisz o e-mail albo telefon, za jego zgodą. Mail wysyłasz potem jako wersję roboczą w Gmailu, a wysyła go właściciel.

## Forma (pilnuje hook `narzedzia/hooks/sprawdz_wiadomosc.py`)

Wiadomość zaczynasz wielką literą i piszesz pełnymi zdaniami, z polskimi znakami. Nie wysyłasz jednowyrazowych odpowiedzi, emotek, dwukropków ani szablonów. Linku nie wysyłasz przed ceną. Sprostowanie to jedno krótkie zdanie z poprawnym faktem. Żeby sprostowań było mniej, fakt sprawdzasz przed wysłaniem.

## Tablica leadów

Na początku każdej serii uruchamiasz `python3 narzedzia/leady.py`. Skrypt pobiera rozmowy, ustala etap leada (zimny, do odpisania, kwalifikacja, cena, link, zgłoszona płatność, zamknięty, spam), rozpoznaje obiekcje i podaje następny krok. Pełna tablica z imionami zostaje lokalnie w `~/.cache/kapitalownia/leady.json`. W raporcie dla właściciela podajesz z niej cztery listy:
- do odpisania teraz,
- follow-up przed zamknięciem okna,
- zgłoszone przelewy do sprawdzenia przez właściciela na koncie,
- osoby, które utknęły na zaufaniu albo czekają na telefon.

## Zakazy potwierdzone w analizie

Do strony co kilka dni piszą osoby z propozycją wymiany albo zakupu opinii (7 rozmów, w dwóch padła odpowiedź). Nie odpowiadasz na nie i nie wymieniasz się opiniami ani obserwacjami. Zakazuje tego `CLAUDE.md`, a fałszywe opinie są nieuczciwą praktyką rynkową w świetle ustawy o przeciwdziałaniu nieuczciwym praktykom rynkowym.

## Formularz kwalifikacyjny SPLOT 2.0 (właściciel 3.11.2026)

Pod adresem https://formularz.kapitalownia.pl/splot/ jest bezpłatna wstępna kwalifikacja do naboru 4/SPLOT/GD/2026. Organizacja odpowiada na pytania o formę, siedzibę, wcześniejszy grant, wykluczenia i temat projektu, a potem zostawia kontakt i od razu widzi wynik (spełnia, do sprawdzenia, nie w tym naborze) z uzasadnieniem z regulaminu. Formularz nie podaje naszych cen i nie prowadzi do płatności. Zgłoszenie z wynikiem trafia na kapitalownia@gmail.com, a temat maila zawiera wynik i nazwę organizacji.

- Link wolno wysłać już w pierwszej wiadomości, bo nie jest płatnością (hook to przepuszcza). Na końcu adresu dopisujesz źródło, np. `?z=komentarz`, `?z=messenger` albo `?z=mail`.
- **Komentarze pod naszym postem.** Każdy komentujący ma dostać odpowiedź. Gdy komentarzy jest kilkadziesiąt, najpierw dodajesz pod postem jeden komentarz z linkiem do kwalifikacji, bez ceny. Potem piszesz na priv do każdej osoby, która skomentowała: jedno zdanie do tego, co napisała, i link. Nie wklejasz tego samego tekstu wszystkim, bo identyczny szablon miał 18% odpowiedzi.
- **Po zgłoszeniu z formularza.** Ta osoba sama zostawiła kontakt, więc wolno do niej napisać. Odpowiadasz w następny dzień roboczy, tak jak obiecuje formularz. Zaczynasz od jej wyniku i pomysłu, a cenę podajesz dopiero wtedy, gdy rozmowa dojdzie do etapu rekomendacji.

## Każdy fakt ze źródłem (właściciel 4.11.2026, bezwzględnie)

Właściciel: „nie sprawdzasz informacji”. Liczbę, datę, stan naboru albo warunek programu piszesz klientowi tylko wtedy, gdy masz na to źródło. Pilnuje tego hook. Wiadomość przejdzie, gdy fakt:
- jest w `fakty.json` (regulaminy SPLOT i Wsparcia w starcie, przepisy, cennik, każdy z plikiem i linią),
- albo sprawdziłeś go teraz i zapisałeś: `python3 narzedzia/fakt.py dodaj --psid <PSID> --tekst "…" --zrodlo <URL albo plik:linia> [--tagi nabor]`,
- albo podał go sam klient.

Nasze wcześniejsze wiadomości nie są źródłem.

- **Informacja od właściciela jest źródłem.** Zapisujesz ją z datą w `nabory.md` albo `wiedza.md` i dodajesz do `fakty.json` przez `fakt.py dodaj --trwale` ze wskazaniem tej linii.
- **Stan naboru** (ruszy, trwa, zamknięty, kolejny) sprawdzasz na stronie urzędu albo pośrednika. Zapis z tagiem `nabor` jest ważny 3 dni.
- **Kwoty w złotych z przeciętnego wynagrodzenia** (np. 184 tys. zł, 55 tys. zł, 9,2 tys. zł) bierzesz z aktualnego komunikatu GUS albo z ogłoszenia pośrednika. Bez tego piszesz krotność, np. „do 20-krotności przeciętnego wynagrodzenia”.
- **Warunek programu** (wymaga, nie można, odpada, wyklucza) bierzesz z regulaminu. Linię zapisujesz przez `fakt.py dodaj --psid`.
- **Przed wysłaniem** możesz sprawdzić wiadomość: `python3 narzedzia/fakt.py sprawdz --psid <PSID> "treść"`.

Analiza z 4.11.2026: ta kontrola zatrzymałaby 404 z 1131 naszych wcześniejszych wiadomości. Najczęściej chodziło o 184 tys. zł (145 razy), „umorzenie 40%” (39 razy, a regulamin Wsparcia w starcie mówi o 6-krotności, najwyżej 50%), 55 tys. zł (36 razy), 9,2 tys. zł (28 razy) i ceny spoza cennika, np. 1100 zł i 2350 zł. W 70 wiadomościach był stan naboru. Ta część, która opierała się na informacji właściciela (nabór Wsparcia w starcie jeszcze w tym roku), była prawdziwa, ale nie była zapisana jako fakt. Błędy brały się z mojego własnego szukania.

## Do decyzji właściciela (stan 3.11.2026)

1. (Nieaktualne od 16.12.2026: właściciel nie dzwoni.) Przy pierwszej obiekcji zaufania od razu pełny pakiet zaufania na piśmie: NIP, faktura, umowa do przeczytania przed wpłatą, druga część tylko po sukcesie.
2. Zbieranie e-maila albo telefonu przy „nie teraz”, z mailem w dniu ogłoszenia naboru.

Rozstrzygnięte 3.11.2026: umowa nie jest standardem i idzie tylko na prośbę klienta. Każdy komentujący dostaje odpowiedź. Kwalifikacja zaczyna się od bezpłatnego formularza, bez cen.

## Osoby, którym nie odpisujemy

Lista w `nie_odpisuj.json` (PSID, adresy e-mail, nazwy organizacji i powód). Blokada obowiązuje na każdym kanale: hook `sprawdz_wiadomosc.py` blokuje Messengera, hook `blokada_maili.py` blokuje maile i wersje robocze, `leady.py` daje etap `nie_odpisujemy`. Przed odpowiedzią na zgłoszenie z formularza sprawdzasz, czy to nie osoba z tej listy pod inną nazwą (6.11.2026 Paulina Pięta wróciła jako Fundacja Inspiruj Zdrowo i dostała maila, właściciel: nie odpisywać jej nigdzie). Dopisuje się tylko na polecenie właściciela (pierwszy wpis 5.11.2026, klientka starej marki).

## Maile bez linków (właściciel 6.11.2026)

Connector Gmaila zamienia każdy link i każdą domenę w treści maila (także kapitalownia.pl w stopce, także w HTML i bez https) na przekierowanie google.com/url. Dlatego w mailach nie ma żadnych linków ani domen, stopka to samo „Kapitałownia”. Dane do przelewu możesz podać w mailu, bo nie zawierają linku. Hook blokada_maili.py zatrzymuje mail z linkiem albo domeną.

## Wygląd maili z formularzy (7.11.2026)
Odpowiedzi na zgłoszenia z formularza robisz w HTML według `szablon_maila.html` (ciemny nagłówek na białym tle, tabela z kwotą i terminami, ramka „Kolejny krok”, bez teł, bo Gmail je wycina), z tym samym tekstem w `body`. Pierwszy mail bez ceny. Nadal bez linków i domen.

## Powracający z zagranicy (7.11.2026, poprawka właściciela)
Przy Wsparciu w starcie nie pytasz powracającego z zagranicy o rejestrację w urzędzie pracy jako warunek. Jest uprawniony bez niej (regulamin PFP pkt 11 definicji). Rejestracja jako bezrobotny ma znaczenie tylko dla umorzenia części pożyczki. O urząd pytasz wyłącznie w kontekście umorzenia albo dotacji z PUP.

## Po audycie 7.11.2026 (szczegóły w audyt_rozmow_2026-11-07.md)
- Przed odpowiedzią potwierdzasz, że nazwa organizacji i program w Twojej wiadomości są z TEJ rozmowy.
- SPLOT, opłata z grantu, jedna wersja: 850 zł z własnych środków, 1050 zł po przyznaniu da się pokryć z kosztów administracyjnych grantu (do 20%). Nigdy „naszej pracy nie da się opłacić z grantu”.
- Umorzenie WwS tylko według wiedza.md: do połowy pożyczki, maksymalnie 6-krotność przeciętnego wynagrodzenia, gdy przysługiwała dotacja z PUP. Bez „40%”, bez wyliczania raty po umorzeniu.
- Nie pytasz o nic, co klient już podał (KRS, NIP, miejscowość, praca). Gdy podał NIP, sprawdzasz sam.
- Telefonu nie obiecujesz w ogóle (właściciel 16.12.2026).
- Gdy klient jest zakwalifikowany, nie wysyłasz linku do formularza-quizu, tylko cenę, a po jej przyjęciu dane do przelewu.
- Po „Zaczynamy?” albo linku bez odpowiedzi jeden follow-up w oknie 24 h.
- Bez krótkich zapychaczy („Ok.”, „Bez problemu”) i bez emotek.

## Po przeglądzie 10.11.2026 (szczegóły w przeglad_sprzedazy_2026-11-10.md)
- Przed ceną albo razem z nią prosisz o e-mail („na jaki adres wysłać podsumowanie”). Bez e-maila po 24 h ciszy klient jest nie do odzyskania.
- Formularze: gdy organizacja nie odpowie na nasz mail, po 2 dniach robisz wersję roboczą krótkiego przypomnienia, po 5 dniach drugą i ostatnią. W raporcie podajesz listę.
- Po wysłaniu umowy: po 2 dniach wersja robocza maila z pytaniem, czy umowa jest w porządku.
- Wsparcie w starcie: w drugiej wiadomości pytasz o pracę i zarobki, bo od tego zależy, czy pożyczka w ogóle przysługuje. Gdy w regionie nie ma ogłoszonego naboru, mówisz to wprost.
- Gdy klient prosi o przelew, proformę albo dane firmy, w raporcie oznaczasz to jako pilne dla właściciela (klient gotowy do zapłaty).
- Raz w tygodniu `python3 narzedzia/lejek_stat.py --dni 14` i lista zostawionych kontaktów w raporcie.

## Lejek MKiDN 2027 (16.12.2026)

Programy Ministra Kultury 2027 mają własny, krótszy lejek, bo cena jest wyższa, klientem jest firma albo organizacja, a nabór kończy się 18.01.2027. Treści: wiedza.md (sekcja MKiDN), `scenariusze.md` część E, `mkidn_maile.md`, `mkidn_brief_klienta.md`.

Etapy.
1. **Wejście.** Komentarz GRY, MODA, DESIGN albo MEDIA pod postem, zgłoszenie z formularza albo dotychczasowy klient NGO. Komentarz dostaje priv z jednym pytaniem (E1), formularz od razu mail.
2. **Kwalifikacja (3 do 4 wymian albo jeden mail C).** Podmiot i aktywna działalność, co ma powstać w 2027 r., budżet i dostępny wkład w pieniądzu (zalecane 20%, nie warunek), na co pójdą pieniądze, de minimis i dorobek. Bez ceny, chyba że klient o nią pyta.
3. **Werdykt.** Trzy możliwe wyniki, każdy jest poprawny: pasuje (oferta), do sprawdzenia (mail C albo pytanie do IPK przez właściciela), odmowa (E5 albo mail D). **Odmowa po kwalifikacji to dobry wynik**, nie stracona sprzedaż: przy limicie 10–12 wniosków i wynagrodzeniu zależnym od dotacji słaby projekt zabiera miejsce mocnemu. Odmowy liczysz w review sprzedaży osobno od „zamilkł”.
4. **Oferta z ceną.** Mailem (A albo B), po zebraniu adresu e-mail na Messengerze. Cena w formie z wiedza.md, razem z informacją, że koszt wniosku nie jest kosztem kwalifikowanym.
5. **Zamknięcie.** Po „zaczynamy” mail E: umowa, faktura na część startową, brief, instrukcja konta SOP. Umowa idzie zawsze. Wpływ potwierdza właściciel.
6. **Produkcja.** Komplet danych, wersja 1 w 5 dni roboczych, kontrola według `kontrola_wnioskow.md`, mail G, wprowadzenie do SOP przez nas na koncie klienta (login i hasło z jego maila), akceptacja klienta, wysyłka przez nas, poprawki po liście błędów operatora.

Follow-up.
- Messenger: jeden, w oknie 24 godzin od ostatniej wiadomości klienta, z pytaniem, co wstrzymuje decyzję. Przed ceną albo razem z nią prosisz o e-mail, bo po 24 godzinach ciszy na Messengerze nie napiszesz.
- Mail po ofercie: wersja robocza przypomnienia po 2 dniach (mail F), druga i ostatnia po 5 dniach. Po 8.01.2027 nie przypominasz, bo nowych klientów już nie przyjmujemy.
- Po wysłaniu umowy bez odpowiedzi: po 2 dniach pytanie, czy umowa jest w porządku.
- Po briefie bez odpowiedzi: przypomnienie po 2 dniach z datą, do której komplet pozwala zdążyć (23.12 dla celu 4.01, 8.01 jako ostatni dzień).
- Pilność tylko prawdziwa: termin 18.01.2027, lista błędów formalnych dla wniosków złożonych do 4.01.2027, limit mocy przerobowej. Stan uruchomienia formularzy w SOP sprawdzasz przed każdą serią i nie obiecujesz złożenia do 4.01, dopóki nie działają.

Tablica. W `sprawy.md` prowadzisz sekcję MKiDN: licznik przyjętych wniosków (limit 10–12), dla każdego klienta program, rodzaj zadania, etap, data kompletu danych i termin wersji 1. W raporcie dla właściciela podajesz: nowe zgłoszenia, werdykty (pasuje, do sprawdzenia, odmowa z powodem), oferty bez odpowiedzi, wolne miejsca.

Uwaga do hooka. `sprawdz_wiadomosc.py` nie ma kwoty 3500 zł we wzorcu cen, więc wiadomość z ceną dla firmy przechodzi tylko w wersji 2 zdań i 220 znaków (krótka wersja w wiedza.md). Kwota 1500 zł jest we wzorcu i ma limit 3 zdań. Rozszerzenie wzorca wymaga zmiany w hooku, do decyzji właściciela.
