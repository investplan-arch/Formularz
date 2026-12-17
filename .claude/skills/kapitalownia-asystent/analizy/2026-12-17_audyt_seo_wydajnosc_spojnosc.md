# Audyt SEO, wydajności, dostępności i spójności treści, kapitalownia.pl

Data: 17.12.2026. Zakres: zbudowana wersja `out/` (gałąź main, commit 122e408, 427 stron HTML) oraz produkcja https://kapitalownia.pl (tylko GET). Niczego nie zmieniałem w repo ani na produkcji, nie wysłałem żadnego formularza.

Ścieżki plików podaję względem kopii repo `scratchpad/wt-audyt/`. Skrypty i surowe wyniki są w `scratchpad/audyt/seo/` (lista na końcu).

Czego NIE sprawdziłem (żeby nie udawać wyników):
- stanu indeksu Google (brak dostępu do Search Console, nie odpytywałem Google), więc „widoczność w Google” stron PROO i NOWEFIO jest niepotwierdzona, potwierdzony jest tylko znacznik noindex,
- podglądu linku w Facebook Sharing Debugger ani Rich Results Test (oceniam po znacznikach w HTML),
- kontrastu tekstu na zdjęciach i gradientach: axe oznaczył te elementy jako „do ręcznej oceny” (7 do 24 na stronę), nie jako błąd,
- prawdziwości liczb „4 lata”, „211”, „86%”, „5/5” i opinii. W repo nie ma na nie dowodu, wszystkie oznaczam jako niezweryfikowane.

---

## 1. Lista problemów

### P0 (do decyzji i poprawy w pierwszej kolejności)

**P0-1. Płatność Stripe jest aktywna na stronie, choć właściciel zdecydował „tylko przelew”.**
- Dowód: https://kapitalownia.pl/zamow/ zawiera 9 linków `buy.stripe.com` (6 różnych), https://kapitalownia.pl/platnosc/ ma przycisk „Przejdź do płatności 850 zł” do `buy.stripe.com/eVq14p99K35A30z4QJ6Zy07`. Źródła: `site/uslugi.json:15,29,42,55,69,156,172,188,202`, `site/content/platnosc.md:11,24`, `site/content/zamow.md:3,42,60`, `site/content/faq.md:20`, `site/content/zamowienie.md:11`, `site/content/regulamin.md:24,45`, `site/content/polityka-prywatnosci.md:42,56`, `README.md:24,25,46,50-59`.
- Decyzja właściciela: `.claude/skills/kapitalownia-asystent/wiedza.md:24` („Jedyna forma płatności to przelew tradycyjny. Stripe nie jest używany”) i CLAUDE.md (9.12.2026).
- Skutek: klient z linku /zamow/ albo /platnosc/ może zapłacić kartą lub BLIK-iem kanałem, którego firma nie obsługuje. Regulamin i polityka prywatności opisują inny sposób zawarcia umowy i innego odbiorcę danych niż faktyczny. Zwrot „tą samą metodą” (`regulamin.md:40,59`) nie pasuje do przelewu.
- Poprawka: wyczyścić pola `stripe` w `site/uslugi.json` (przycisk sam zmieni się na „Zamawiam” do /kontakt/?usluga=…, `site/build.mjs:171-173`), zdjąć albo przepisać `/platnosc/` (dane do przelewu podawane prywatnie, nie na stronie), przepisać `regulamin.md` pkt 3, 3b, 4, 5, 6, `polityka-prywatnosci.md` sekcja „Płatności” i zdanie o cookies Stripe, `faq.md:20`, `zamowienie.md:11`, `zamow.md:3,42,60`. Linki w panelu Stripe wyłącza właściciel (operacja na pieniądzach).

**P0-2. Regulamin i polityka prywatności nie podają firmy przedsiębiorcy ani adresu, a data „obowiązuje od” zmienia się codziennie.**
- Dowód: `site/site.json:39-42` (`nazwa`, `adres`, `regon_krs` puste), `site/build.mjs:41-55` (wymagany tylko NIP). Produkcja, /regulamin/ pkt 1: „Usługi świadczy Kapitałownia, jednoosobowa działalność gospodarcza, NIP 7393982505 (pełne dane rejestrowe w CEIDG po numerze NIP)”. To samo jako administrator danych w /polityka-prywatnosci/.
- Dowód daty: `site/build.mjs:34-35,721` wstawia datę budowy. Produkcja dziś: „Regulamin obowiązuje od 17 grudnia 2026”, „Data ostatniej zmiany to 17 grudnia 2026”. Strona buduje się codziennie (robot naborów), więc data przesuwa się co dzień.
- Skutek: lista braków do sprawdzenia przez właściciela jest w rozdziale 6. Zmienna data utrudnia wykazanie, jaka wersja regulaminu obowiązywała klienta w dniu zamówienia.
- Poprawka: decyzja właściciela o publikacji pełnej firmy (imię i nazwisko plus nazwa) i adresu do doręczeń, wpis w `site/site.json`. Datę regulaminu i polityki wpisać na stałe we frontmatter (`obowiazuje: 2026-…`) i zmieniać tylko przy zmianie treści.

**P0-3. Zakończone nabory ręczne (PROO 1a, NOWEFIO) mają `noindex, nofollow`, wypadają z sitemapy, a po 14 dniach znikają (404).**
- Dowód kod: `site/build.mjs:798` (`noindex: n.status === 'zakonczony'`), `site/build.mjs:455` (noindex zawsze z nofollow), `site/build.mjs:528` (brak canonical przy noindex), `site/build.mjs:817` (sitemap bez noindex), `narzedzia/nabory/zbierz.mjs:63` (zakończony nabór zostaje w danych tylko 14 dni, potem strona przestaje istnieć).
- Dowód produkcja (GET 17.12.2026): https://kapitalownia.pl/nabory/niw-proo-1a-2027/ i https://kapitalownia.pl/nabory/niw-nowefio-2027/ zwracają 200 z `<meta name="robots" content="noindex, nofollow">`, etykieta „Zakończony”, termin 16.11.2026 do 16.12.2026. W produkcyjnej sitemap.xml 0 adresów z „proo” lub „nowefio”. Wcześniejszy audytor miał rację co do noindex. Razem 7 stron naborów ma dziś noindex.
- Dodatkowo: strona zakończonego naboru nadal pokazuje blok „Chcesz złożyć wniosek?” z przyciskiem „Zapytaj o ten nabór” (`site/templates/nabory.mjs:131-133`), bez słowa o następnej edycji.
- Skutek: strony, które zebrały ruch na frazy „PROO 1a 2027”, „NOWEFIO 2027”, wypadają z indeksu dzień po terminie, a 30.12.2026 zaczną zwracać 404. Co roku trzeba budować pozycję od zera. Około 300 stron naborów z urzędów pracy rotuje tak samo (ciągły dopływ 404 w Search Console).
- Poprawka:
  1. Nabory ręczne (`zrodloId === 'reczne'`): nie ustawiać noindex po zakończeniu i nie usuwać ich po 14 dniach. Strona zostaje pod tym samym adresem, zostaje w sitemap.
  2. Na górze strony komunikat „Nabór zakończony 16.12.2026” plus pole w `reczne.json` typu `nastepna` (tekst i link, np. „Następna edycja spodziewana jesienią 2027, zapisz się na powiadomienie”) i link do strony usługi (`n.usluga`, dziś /fundacje-i-stowarzyszenia/) oraz /duze-projekty/. Datę następnej edycji podawać tylko ze źródła.
  3. Przycisk zamienić na „Powiadom mnie o następnej edycji” (formularz alertu już istnieje, `alertForm`) i „Zapytaj o przygotowanie do kolejnego naboru”.
  4. Adres bez roku na przyszłość (np. /nabory/niw-proo-1a/) albo przekierowanie 301 ze starej edycji na nową, gdy powstanie.
  5. Nabory z robota (PUP): po zakończeniu `noindex, follow` zamiast `nofollow`, a po 14 dniach przekierowanie 301 na stronę urzędu (/nabory/pup-…/) albo województwa zamiast 404. Wymaga generowania reguł w `.htaccess` z listy usuniętych slugów.

### P1

**P1-1. /splot/, /niw/, /mkidn/ dają 404 na kapitalownia.pl.**
- Dowód: GET https://kapitalownia.pl/splot/, /niw/, /mkidn/ → HTTP 404. Te same ścieżki działają na formularz.kapitalownia.pl (GitHub Pages, `CNAME`, `splot/index.html`, `niw/index.html`, `mkidn/index.html`). Grafiki i posty podają „formularz.kapitalownia.pl/niw” (`rolki/grafiki/niw-2027.html:87`), więc ludzie wpisują z pamięci domenę główną.
- Skutek: utracone wejścia z postów i rolek, 404 w statystykach.
- Poprawka: w `site/public/.htaccess` dodać trzy przekierowania `Redirect 302 /splot https://formularz.kapitalownia.pl/splot/` (analogicznie /niw, /mkidn; 302, bo to formularze kampanii). Po zakończeniu naboru zmienić cel na stronę w domenie głównej: /mkidn → /programy-ministra-kultury/, /niw → /duze-projekty/, /splot → /nabory/splot-2-0/. Formularz /niw/ dotyczy naborów zakończonych 16.12.2026, warto dodać na nim komunikat.

**P1-2. Sprzeczne informacje o cenie i formie płatności w treściach publicznych.** Pełna tabela w rozdziale 4. Najważniejsze: `faq.md:14` „Cenę ustalamy indywidualnie” i `dotacja-z-urzedu-pracy.md:73`, `wsparcie-w-starcie.md:94` „Wycenę dostajesz po krótkim opisie sprawy” kontra stały cennik 850 + 1050 zł na /zamow/ i w `wiedza.md`.

**P1-3. Twierdzenia marketingowe bez metodologii i bez źródła.**
- „4 lata”, „211 wniosków z przyznanym dofinansowaniem”, „86% skuteczności złożonych wniosków”: zapisane na sztywno w `site/site.json:44-57` i `site/build.mjs:205-207`, tekstem w `site/content/index.md:89`, `o-nas.md:3`, `platnosc.md:27`, `site/build.mjs:826` (llms.txt). Jedyne źródło w repo to „podał właściciel” (`wiedza.md:18`). Brak okresu, brak definicji mianownika, brak daty stanu. Status: niezweryfikowane.
- Rozbieżność znaczenia: `DESIGN.md:59` i `wiedza.md:18` mówią „211 wniosków ocenionych pozytywnie”, strona mówi „z przyznanym dofinansowaniem”. Pozytywna ocena nie zawsze oznacza przyznanie środków (lista rezerwowa, brak limitu).
- Arytmetyka: 211 przy 86% oznacza około 245 złożonych wniosków. Strona tej liczby nie podaje.
- „5/5 średnia ocen w opiniach klientów” (`site/build.mjs:208,241`) liczona z 6 opinii w `site/opinie.json`. Plik nie ma pola źródła (Google, Facebook, e-mail), daty ani linku. `index.md:80` i `o-nas.md:51` twierdzą, że wszyscy opiniujący dali 5 gwiazdek. Status: niezweryfikowane. Od 2023 r. przedsiębiorca pokazujący opinie konsumentom ma informować, czy i jak sprawdza, że pochodzą od klientów (do oceny przez właściciela).
- Widoczne na: /, /o-nas/, /duze-projekty/ (86% i 5/5), /platnosc/ (211).
- Poprawka: dopisać pod liczbami jedno zdanie metodologii z datą stanu („stan na …, liczymy wnioski, dla których klient potwierdził decyzję”), ujednolicić sformułowanie „211”, dodać w `opinie.json` pola `zrodlo` i `data` i pokazać je przy opinii, a „5/5” opisać jako „6 opinii” z linkiem do źródła.

**P1-4. „Jedna osoba od początku do końca” kontra opinie o „pracownikach” i „zespole”.**
- Dowód: `index.md:94`, `o-nas.md:34`, `site/build.mjs:229` („Jednoosobowa działalność gospodarcza”) kontra `site/opinie.json:4` („Przemiły personel”), `:7` („wiedza pracowników”), `:9` („zgrana drużyna ludzi”), `:6` („pomocy podczas procesów szkoleniowych”, usługa nieobecna w ofercie). Do tego alt zdjęć „Rozmowa doradcy z klientką” (`index.md:20`) i liczba mnoga „my” w całym serwisie.
- Skutek: czytelnik widzi obok siebie „jedna osoba” i opinie o wieloosobowym zespole oraz szkoleniach. Podważa to wiarygodność opinii albo deklaracji.
- Poprawka: decyzja właściciela, która wersja jest prawdziwa. Jeśli opinie dotyczą wcześniejszej działalności właściciela, napisać to przy sekcji opinii albo wybrać opinie o wnioskach.

**P1-5. Niepoprawny format daty w danych strukturalnych Article (16 poradników).**
- Dowód: `site/build.mjs:757` `datePublished: String(page.date)`. W `out/wiedza/kfs-2027/index.html`: `"datePublished":"Mon Dec 07 2026 00:00:00 GMT+0000 (Coordinated Universal Time)"`. Wymagany jest ISO 8601.
- Skutek: Google może pominąć datę albo cały znacznik Article.
- Poprawka: `new Date(page.date).toISOString().slice(0,10)` dla obu dat.

**P1-6. Tytuły i opisy za długie.**
- Strony główne i poradniki: 24 z 37 indeksowanych mają title powyżej 60 znaków lub description powyżej 155 (lista w `static.json`, wynik `stat.py`). Najdłuższe: /wiedza/zmiany-ngo-2027/ T87 D196, /programy-ministra-kultury/ T84 D196, /wiedza/srodki-pfron-na-dzialalnosc/ T78, /finansowanie-na-start/ T76, strona główna D197, /duze-projekty/ D194.
- Strony naborów: 362 z 385 mają title powyżej 60 znaków (maks. 174), 344 mają description powyżej 160 (maks. 300). Źródło: `site/build.mjs:793-797` (tytuł cięty do 80 znaków plus „ | Nabory Kapitałownia”), `site/templates/nabory.mjs:144` (opis do 300 znaków).
- Duplikatów title i description nie ma (0).
- Poprawka: gotowe teksty dla 15 stron w rozdziale 5. Dla naborów ciąć tytuł do 45 znaków i skrócić sufiks do „ | Kapitałownia”, opis do 155.

**P1-7. /nabory/ na telefonie: 96 115 px wysokości, 348 kart naraz, 4606 elementów DOM.**
- Dowód: pomiar Playwright 390 px (`axe-local.json`): wysokość 96 115 px, 10 073 słowa, 355 kart w HTML, 348 widocznych. Lighthouse „dom-size” 4582 elementy (wynik 0 na mobile). Dokument 385 KB bez kompresji, 50 KB po gzip na produkcji. Lokalnie mobile Performance 79, LCP 4,2 s (bez kompresji), produkcja 98 i 1,9 s.
- Skutek: formularz alertu, blok pomocy i linki do województw są około 95 tys. px niżej, praktycznie nieosiągalne bez filtrów. Każda zmiana filtra przelicza 355 węzłów.
- Poprawka (kolejność od najprostszej):
  1. Domyślnie pokazać 30 kart posortowanych po terminie, pod listą przycisk „Pokaż kolejne 30” z licznikiem („30 z 348”). Filtry dalej działają na pełnym zbiorze. Pozostałe karty mogą zostać w HTML z atrybutem `hidden` (linki dalej widoczne dla robotów) albo w osobnym JSON.
  2. Blok alertu e-mail i „Bezpłatna ocena szans” przenieść nad listę albo po pierwszych 30 kartach.
  3. Na telefonie filtry przyklejone u góry (sticky) i szybkie przyciski „Mój region”, „Zakładam firmę”, „NGO”.
  4. Klasyczna paginacja /nabory/strona/2/ nie jest potrzebna: strony województw i rodzajów (20 stron zbiorczych) już pełnią rolę indeksowalnych list. Warto je mocniej podlinkować nad listą.
  5. Uzupełniająco `content-visibility: auto` na `.nb`, żeby przeglądarka nie rysowała kart poza ekranem.

**P1-8. Fonty: preload nieużywanego kroju, brak preloadu znaków polskich.**
- Dowód: `site/build.mjs:539-540` ładuje z wyprzedzeniem `newsreader-latin` (57 KB) i `geist-latin` (29 KB). Pomiar stylów obliczonych (`fonts.cjs`) na /, /kontakt/, /nabory/, /programy-ministra-kultury/, /faq/, /zamow/: 100% elementów tekstowych używa Geist, żaden Newsreader. Newsreader i tak jest pobierany na każdej stronie przez preload. `geist-latin-ext` (17 KB, litery ą ę ł ś ż) nie ma preloadu i ładuje się dopiero po CSS.
- Stan: 4 pliki woff2 w `out/assets/fonts/`, na stronie pobierane 3 (146 KB razem przed poprawką), `font-display: swap` we wszystkich `@font-face` (`site/assets/css/style.css:3-6`), cache 1 rok immutable.
- Skutek: 57 KB o wysokim priorytecie konkuruje ze zdjęciem LCP na telefonie, a polskie znaki migają (podmiana fontu po załadowaniu).
- Poprawka: usunąć preload Newsreadera (a jeśli krój wyszedł z projektu, także `@font-face` i `--serif`, `style.css:3-4,32` i 19 reguł z `var(--serif)`), dodać preload `geist-latin-ext-wght-normal.woff2`.

**P1-9. Zdjęcia WebP bez nagłówka Cache-Control na produkcji.**
- Dowód: `site/public/.htaccess:35` obejmuje tylko `svg|png`. GET https://kapitalownia.pl/assets/foto/hero-warszawa-800.webp nie zwraca Cache-Control. Lighthouse produkcja: „uses-long-cache-ttl” 6 zasobów na stronie głównej, oszczędność 288 do 440 KB przy powrocie.
- Poprawka: dopisać `webp|jpg|jpeg|ico` do reguły (np. 30 dni).

**P1-10. Open Graph niepełny, formularz.kapitalownia.pl bez żadnego OG.**
- Dowód domena główna: jest og:type, og:locale, og:site_name, og:title, og:description, og:url, og:image (`site/build.mjs:529-535`). Brakuje `og:image:width`, `og:image:height`, `og:image:alt` i `twitter:card`. `og.png` ma poprawne 1200×630 (48 KB). 410 z 427 stron używa tego samego ogólnego obrazka, w tym wszystkie strony usług poza /feniks-poz/.
- og:title i og:description to kopie title i description, więc w Messengerze pokazują się za długie teksty z P1-6. Dla /zamow/ podgląd linku w Messengerze pokaże „Płatność online przez Stripe” (`zamow.md:3`).
- Dowód formularz: `index.html:6-8`, `splot/index.html`, `niw/index.html`, `mkidn/index.html` mają tylko title, description i `robots noindex`. Zero znaczników `og:`. Link wysyłany klientom w Messengerze nie ma obrazka ani kontrolowanego tytułu.
- Poprawka: dodać brakujące znaczniki w `layout()`, osobne obrazki OG dla 6 do 8 stron usług (generator `narzedzia/og/og.cjs` już istnieje), a w czterech plikach formularza dodać og:title, og:description, og:image (pełny adres https://kapitalownia.pl/assets/og.png), og:url.

**P1-11. Dane strukturalne organizacji bez adresu i telefonu.**
- Dowód: strona główna ma `["ProfessionalService","Organization"]` z name, url, logo, image, email, taxID, areaServed, knowsAbout, hasOfferCatalog, sameAs (`site/build.mjs:500-512`). Brak `address`, `telephone`. Typ ProfessionalService dziedziczy po LocalBusiness, dla którego Google wymaga adresu.
- Poprawka: jeśli adres nie będzie publikowany, zostawić sam typ `Organization` (plus `Service` w katalogu). Jeśli będzie, dodać `address` (PostalAddress).
- Pozostałe typy, stan: BreadcrumbList na 414 stronach (poprawny, okruszki są też widoczne), Service na 8 stronach usług (brak na /feniks-poz/, /oferta/), FAQPage tylko na /faq/ (13 pytań), Article na 16 poradnikach. Wszystkie bloki JSON-LD parsują się poprawnie (0 błędów składni).
- Do dodania: FAQPage na /programy-ministra-kultury/ (6 pytań w H3, `programy-ministra-kultury.md:93-110`) i innych stronach z sekcją pytań, Service na /feniks-poz/, `logo` jako plik min. 112×112 (jest apple-touch-icon, wystarczy).

**P1-12. 355 stron pojedynczych naborów w sitemap, większość krótka i krótkotrwała.**
- Dowód: mediana 153 słów treści właściwej, 148 stron poniżej 120 słów (`stat.py`), żyją do końca naboru plus 14 dni. `lastmod` w sitemap dla 379 z 415 adresów to data dzisiejszej budowy (`site/build.mjs:781`), niezależnie od tego, czy treść się zmieniła.
- Skutek: ryzyko oceny części serwisu jako treści niskiej wartości i marnowanie budżetu indeksowania. Codzienny fałszywy `lastmod` uczy Google ignorować to pole.
- Poprawka: `lastmod` = data dodania lub ostatniej zmiany naboru (`n.dodano`). Rozważyć indeksowanie tylko naborów ręcznych i stron zbiorczych (województwa, urzędy, rodzaje), a pojedyncze ogłoszenia PUP zostawić z `noindex, follow`. To decyzja strategiczna, zależy od danych z Search Console (czy te strony mają wejścia).

### P2

- **P2-1. og:type „website” na poradnikach.** `site/build.mjs:529`. Dla `layout: article` ustawić `article` i `article:published_time`.
- **P2-2. Obrazki OG poradników ważą 635 do 877 KB (PNG).** `out/assets/og-*.png`. Facebook je przyjmie, ale część komunikatorów pomija ciężkie obrazki. Zapis jako JPG 80% da około 100 KB.
- **P2-3. H1 różni się od title na kluczowych stronach.** /oferta/ H1 „Zakres naszej pomocy”, /kontakt/ „Sprawdź, czy się kwalifikujesz”, /wspolpraca/ „Jak pracujemy”, /faq/ „Częste pytania”, /programy-ministra-kultury/ H1 bez słów „Ministra Kultury 2027”, /feniks-poz/ „Wniosek FEnIKS dla Twojej przychodni” (bez „POZ”). Warto dodać frazę do H1 albo do eyebrow.
- **P2-4. /kalkulator-dotacji/ ma w tytule „2026”,** pozostałe strony „2027” albo „2026 i 2027” (`kalkulator-dotacji.md`, title). Ujednolicić po sprawdzeniu, z którego komunikatu GUS liczy kalkulator.
- **P2-5. Strony zbiorcze /nabory/kfs/, /nabory/dla-firm/, /nabory/dla-organizacji/ mają po 1 linku wewnętrznym** (tylko z /nabory/). Dodać linki ze stron usług (/rozwoj-firmy/, /fundacje-i-stowarzyszenia/, poradnik KFS) i ze stopki.
- **P2-6. `noindex` zawsze w parze z `nofollow`** (`site/build.mjs:455`). Dla stron w domenie własnej lepsze `noindex, follow`.
- **P2-7. Wielkie litery w adresie dają 404** (https://kapitalownia.pl/OFERTA/). Mało istotne, ewentualnie reguła zamiany na małe litery.
- **P2-8. Martwe reguły CSS.** `style.css:45` ustawia nagłówki na `var(--serif)`, niżej jest to nadpisane na Geist (zgodnie z `DESIGN.md`). Lighthouse: nieużywany CSS 45 do 54 KB z 65 KB (bez kompresji), CSS i JS niezminifikowane (oszczędność 11 i 7 KB przed kompresją, 2 KB po). CSS blokuje renderowanie (150 do 470 ms na mobile wg Lighthouse na produkcji).
- **P2-9. Zdjęcie hero na desktopie: 1920 px, 223 KB.** Lighthouse „uses-responsive-images” 333 KB oszczędności na stronie głównej desktop, 86 KB mobile (karty `-900.webp` wyświetlane w mniejszym rozmiarze). Dodać wariant 600 px do kart i `sizes` zgodne z układem.
- **P2-10. formularz.kapitalownia.pl nie ma robots.txt ani sitemap** (404). Strony mają `noindex`, więc to tylko porządek.
- **P2-11. Adres skrzynki Gmail w kodzie formularza** (`index.html:208` i trzy podstrony, `action="https://formsubmit.co/kapitalownia@gmail.com"`), a polityka prywatności mówi o skrzynce kontakt@kapitalownia.pl (`polityka-prywatnosci.md:34`). Ujednolicić opis albo użyć aliasu FormSubmit.
- **P2-12. Cele dotykowe 24 px.** Link „albo napisz na Messengerze” w pasie CTA ma 190×24 px, pole wyboru zgody 22×22 px (cała etykieta jest klikalna, axe nie zgłasza błędu). Warto podnieść do 44 px wysokości.
- **P2-13. 19 komentarzy TODO w poradnikach** (`site/content/wiedza-*.md`, `dotacje-dla-osp.md:48,82`) oznacza fakty do potwierdzenia w źródłach. Nie trafiają na stronę, ale zdania obok nich są opublikowane.

### Co jest w porządku (sprawdzone)

- robots.txt poprawny (`Disallow: /api/`, wskazanie sitemap). Sitemap: 415 adresów, 0 stron noindex w sitemap, 0 indeksowalnych poza sitemap, 0 nieistniejących. Produkcyjna sitemap identyczna z `out/`.
- Canonical poprawny na wszystkich 415 stronach indeksowanych. Jedno H1 na każdej z 427 stron. 0 zdublowanych title i description. 0 uszkodzonych linków wewnętrznych. 0 obrazków bez `alt` i bez wymiarów.
- Przekierowania: http → https, www → bez www, brak ukośnika → ukośnik, /index.html → / (wszystkie jednym skokiem 301). Nieistniejące adresy zwracają prawdziwe 404 z własną stroną.
- Nagłówki bezpieczeństwa: HSTS, CSP, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy. Kompresja gzip działa.
- Głębokość kliknięć: wszystkie strony usług i programów są 1 kliknięcie od strony głównej (stopka, 426 linków przychodzących każda), poradniki i nabory 2, 10 stron 3. Brak indeksowalnych stron osieroconych.
- /zamow/ (cennik) jest celowo osierocone: 0 linków wewnętrznych, `noindex`, poza sitemap (`site/build.mjs:149`). /platnosc/ ma 1 link (z /zamow/), /zamowienie/ i /dziekujemy/ 0. Zgodne z decyzją „cennik niepubliczny”, ale patrz P0-1.
- Duplikacja treści: dokładnych powtórzeń jest mało. Strona główna i /o-nas/ dzielą 13 bloków, 153 słowa (19% strony głównej, 39% /o-nas/): 6 opinii, pasek liczb, pas CTA. /oferta/ nie powtarza bloków ze strony głównej ani z /o-nas/. Sekcja „Uczciwie o szansach” jest prawie identyczna w `index.md:124` i `o-nas.md:45`, „Jedna osoba od początku do końca” w `index.md:94` i `o-nas.md:34`. Pas CTA „Sprawdźmy, jakie finansowanie pasuje do Ciebie” jest na 14 z 16 badanych stron (element szablonu, bez znaczenia dla SEO). Zalecenie: na /o-nas/ zostawić opinie, a ze strony głównej pokazywać 3, żeby /o-nas/ miało więcej własnej treści.

---

## 2. Lighthouse

Narzędzie: Lighthouse z `node_modules`, Chromium `/opt/pw-browsers/chromium`, tryb headless. Lokalnie: `python3 -m http.server` na `out/` (bez gzip, bez .htaccess, więc waga i LCP są zawyżone). Produkcja: przez proxy sesji, co może lekko zmieniać czasy. Jedno uruchomienie na stronę, bez uśredniania. Surowe JSON-y w `lh/`.

### Produkcja (https://kapitalownia.pl)

| Strona | Profil | Perf | A11y | BP | SEO | LCP | CLS | TBT | Waga | Żądania | DOM |
|---|---|---|---|---|---|---|---|---|---|---|---|
| / | mobile | 93 | 100 | 100 | 100 | 3,0 s | 0 | 0 ms | 431 KB | 16 | 414 |
| / | desktop | 97 | 100 | 100 | 100 | 1,1 s | 0,024 | 0 ms | 583 KB | 16 | 414 |
| /programy-ministra-kultury/ | mobile | 96 | 100 | 100 | 100 | 2,6 s | 0 | 0 ms | 164 KB | 12 | 255 |
| /programy-ministra-kultury/ | desktop | 94 | 100 | 100 | 100 | 1,3 s | 0,001 | 0 ms | 199 KB | 12 | 255 |
| /kontakt/ | mobile | 96 | 100 | 100 | 100 | 2,6 s | 0,015 | 0 ms | 177 KB | 11 | 475 |
| /kontakt/ | desktop | 94 | 100 | 100 | 100 | 1,3 s | 0,001 | 0 ms | 213 KB | 11 | 475 |
| /nabory/ | mobile | 98 | 100 | 100 | 100 | 1,9 s | 0 | 100 ms | 189 KB | 11 | 4582 |
| /nabory/ | desktop | 91 | 100 | 100 | 100 | 1,5 s | 0 | 0 ms | 189 KB | 11 | 4582 |

### Lokalnie (out/, bez kompresji)

| Strona | Profil | Perf | A11y | BP | SEO | LCP | CLS | TBT | Waga | Żądania |
|---|---|---|---|---|---|---|---|---|---|---|
| / | mobile | 93 | 100 | 100 | 100 | 3,2 s | 0 | 0 ms | 525 KB | 15 |
| / | desktop | 100 | 100 | 100 | 100 | 0,8 s | 0 | 0 ms | 677 KB | 15 |
| /programy-ministra-kultury/ | mobile | 97 | 100 | 100 | 100 | 2,6 s | 0 | 0 ms | 249 KB | 11 |
| /programy-ministra-kultury/ | desktop | 100 | 100 | 100 | 100 | 0,6 s | 0 | 0 ms | 283 KB | 11 |
| /kontakt/ | mobile | 97 | 100 | 100 | 100 | 2,6 s | 0 | 20 ms | 269 KB | 10 |
| /kontakt/ | desktop | 100 | 100 | 100 | 100 | 0,5 s | 0 | 0 ms | 306 KB | 10 |
| /nabory/ | mobile | 79 | 100 | 100 | 100 | 4,2 s | 0 | 100 ms | 602 KB | 10 |
| /nabory/ | desktop | 99 | 100 | 100 | 100 | 0,8 s | 0 | 0 ms | 602 KB | 10 |

Wnioski:
- Jedyna metryka poza progiem „dobrze” (2,5 s) to LCP na telefonie: strona główna 3,0 s, /kontakt/ i /programy-ministra-kultury/ 2,6 s. Elementem LCP jest zdjęcie hero (`<img class="hero__bg">`), na /nabory/ akapit lead.
- Największe zasoby (produkcja): `hero-warszawa-1920.webp` 223 KB (desktop), `organizacje-900.webp` 74 KB, `hero-warszawa-800.webp` 71 KB, `rozwoj-firmy-900.webp` 68 KB, `newsreader-latin` 57 KB (nieużywany, P1-8), `rolnicy-900.webp` 41 KB, `start-firmy-900.webp` 33 KB, `geist-latin` 29 KB, CSS 14 KB (65 KB przed gzip), JS 10 KB (33 KB przed gzip).
- Fonty: 4 pliki w buildzie, 3 pobierane na każdej stronie (103 KB), 2 z preloadem, `font-display: swap`, własny hosting, cache 1 rok.
- Zewnętrzne żądania: tylko licznik GoatCounter (`gc.zgo.at`), stąd 16 zamiast 15 żądań na produkcji.
- Co da najwięcej dla LCP mobile: usunięcie preloadu Newsreadera (P1-8), `<link rel="preload" as="image" imagesrcset=…>` dla zdjęcia hero albo mniejszy wariant 640 px, wbudowanie krytycznego CSS (dziś 65 KB blokującego arkusza).

## 3. axe-core (WCAG 2.0, 2.1, 2.2 A i AA plus best-practice)

Narzędzie: axe-core z `node_modules` przez Playwright (Chromium). Uruchomione lokalnie i na produkcji, wyniki identyczne. Surowe dane: `axe-local.json`, `axe-prod.json`.

| Strona | 390 px: naruszenia | 390 px: do ręcznej oceny | 1440 px: naruszenia | 1440 px: do ręcznej oceny | Wysokość 390 / 1440 px |
|---|---|---|---|---|---|
| / | 0 | kontrast, 24 elementy | 0 | kontrast, 24 | 12 709 / 7 970 |
| /programy-ministra-kultury/ | 0 | kontrast, 7 | 0 | kontrast, 7 | 10 359 / 7 912 |
| /kontakt/ | 0 | kontrast, 11 | 0 | kontrast, 11 | 5 108 / 3 009 |
| /nabory/ | 0 | kontrast, 18 | 0 | kontrast, 18 | 96 115 / 55 632 |

- 0 naruszeń automatycznych na wszystkich 8 pomiarach. Brak poziomego przewijania przy 390 px (scrollWidth 390).
- „Do ręcznej oceny” to tekst na zdjęciach i gradientach (hero, pasy CTA), gdzie axe nie potrafi policzyć kontrastu. Trzeba to sprawdzić ręcznie na zrzutach, nie zrobiłem tego.
- axe nie wykrywa problemów z kolejnością fokusu, czytelnością komunikatów błędów formularza ani obsługą mapy SVG klawiaturą. Tych testów ręcznych nie wykonywałem.

---

## 4. Tabela sprzeczności cen, warunków i komunikatów

Źródło wzorcowe decyzji właściciela: `.claude/skills/kapitalownia-asystent/wiedza.md` i CLAUDE.md.

| Nr | Temat | Miejsce A (plik:linia) | Miejsce B (plik:linia) | Sprzeczność |
|---|---|---|---|---|
| 1 | Forma płatności | `wiedza.md:24` „Jedyna forma płatności to przelew tradycyjny. Stripe nie jest używany” | `uslugi.json:15,29,42,55,69,156,172,188,202`; `platnosc.md:11,24`; `zamow.md:3,42,60`; `faq.md:20`; `zamowienie.md:11`; `regulamin.md:24,45`; `polityka-prywatnosci.md:42,56` | Strona sprzedaje i opisuje płatność przez Stripe (BLIK, karta) |
| 2 | Ceny na stronie | `DESIGN.md:59` „Bez cen na stronie (decyzja właściciela)”; `build.mjs:149` „Cennik nie jest publiczny” | /zamow/ pokazuje 13 różnych kwot (149 do 3100 zł), /platnosc/ ma cenę w title „Opłata startowa 850 zł”, `platnosc.md:2,3,8-10` | Ceny są na stronie, tyle że na podstronach noindex. DESIGN.md nie opisuje tego wyjątku |
| 3 | Cena stała czy indywidualna | `faq.md:14` „Cenę ustalamy indywidualnie”; `dotacja-z-urzedu-pracy.md:73` i `wsparcie-w-starcie.md:94` „Wycenę dostajesz po krótkim opisie sprawy” | `uslugi.json` (pup, pfron, wws, lgd: 850 + 1050); `zamow.md:10`; `wiedza.md:86` „Koszt to 1900 zł” | Dla wniosków na start cena jest stała, a FAQ i strony usług mówią o wycenie |
| 4 | Wniosek grantowy NGO | `uslugi.json` id `ngo`: `cena: null` (wycena indywidualna) | `wiedza.md:66` 850 zł + 1050 zł | Cennik na stronie nie zna ceny, którą podaje asystent |
| 5 | PROO i NOWEFIO | brak w `uslugi.json` | `wiedza.md:187` (1500 zł, 650 + 850, 2250 + 1,5%) | Usługa sprzedawana, nieobecna w cenniku strony (do decyzji, czy ma być) |
| 6 | Dig.IT | `uslugi.json` id `digit`: „Nabór od 2 do 30 listopada 2026”, `nieaktywna: true` | dziś 17.12.2026 | Nieaktualny opis, ukryty flagą. Do usunięcia albo aktualizacji |
| 7 | Termin 7 dni, od kiedy | `faq.md:17`, `zamow.md:45`, `platnosc.md:35` „od wypełnienia formularza / ankiety” | `wspolpraca.md:19` i `wiedza.md:118` „od otrzymania kompletu informacji”; `index.md:71,93` bez punktu startu | Trzy różne punkty startu terminu. `regulamin.md:49` nie podaje żadnego terminu („ustala szczegóły i termin”) |
| 8 | Poprawki po wezwaniu | `wiedza.md:132` „W cenie wniosku do PUP i PFRON… Przy pożyczce i LGD tego nie obiecuj” | `finansowanie-na-start.md:30` „Poprawki dokumentów, jeśli instytucja poprosi o uzupełnienia” (dla wszystkich programów na start); `uslugi.json` zakres: poprawki tylko przy pup i pfron | Strona /finansowanie-na-start/ obiecuje szerzej niż cennik. `regulamin.md:51` „o ile opis usługi tak stanowi” |
| 9 | Kto składa wniosek | `regulamin.md:20` „Wniosek składa klient”; `wspolpraca.md:29` „to Ty składasz wniosek”; `wsparcie-w-starcie.md:74` | `programy-ministra-kultury.md:76` „my wprowadzamy tam cały wniosek i po Twojej akceptacji go składamy” | Dla MKiDN Kapitałownia składa wniosek z konta klienta, regulamin tego nie przewiduje |
| 10 | Co przy odmowie | `platnosc.md:9`, `faq.md:14`, `regulamin.md:35`: brak drugiej części, pierwsza bez zwrotu | `wiedza.md:194` „przygotowanie do kolejnego naboru… jest w cenie” | Korzyść dla klienta, której strona i regulamin nie podają |
| 11 | Druga płatność, termin | `regulamin.md:33` i `platnosc.md:36`: 14 dni od wezwania | `faq.md:20` „poprosimy e-mailem dopiero po pozytywnej decyzji” (bez terminu) | Spójne, FAQ mniej dokładne |
| 12 | Zwrot 249 zł | `regulamin.md:40` „zwraca tę kwotę tą samą metodą płatności” | decyzja „tylko przelew” | Przy przelewie potrzebny numer konta klienta, zapis do przeredagowania |
| 13 | Fundacja, opłaty | `uslugi.json:157-159`: 690 + 800 „po wpisie fundacji do KRS”, „Łącznie 1490 zł” | `regulamin.md:30-35` zna tylko „wynagrodzenie za sukces po przyznaniu środków” | Regulamin nie opisuje drugiej części płatnej po wpisie do KRS |
| 14 | Pożyczki, prowizja | `uslugi.json:70,113` „2% / 3% netto kwoty pożyczki” | `regulamin.md:26` „Ceny… są kwotami ostatecznymi w złotych” | Część cen jest netto i procentowa, regulamin mówi o kwotach ostatecznych |
| 15 | 211 wniosków | strona: „z przyznanym dofinansowaniem” (`site.json:52`, `build.mjs:206`, `platnosc.md:27`) | `DESIGN.md:59`, `wiedza.md:18` „ocenionych pozytywnie” | Dwa różne znaczenia tej samej liczby |
| 16 | Jedna osoba czy zespół | `index.md:94`, `o-nas.md:34`, `build.mjs:229` | `opinie.json:4,7,9` („personel”, „pracowników”, „drużyna ludzi”) | Patrz P1-4 |
| 17 | Dane zbierane | `polityka-prywatnosci.md:18` „Nie prosimy o numer telefonu” | `polityka-prywatnosci.md:34` formularz klienta zbiera telefon | Spójne po doczytaniu, ale pierwsze zdanie dotyczy tylko formularza kontaktowego. Warto doprecyzować |
| 18 | TODO o cenie OSP | `dotacje-dla-osp.md:82` komentarz „potwierdź cenę dla OSP” | brak ceny w `uslugi.json` i `wiedza.md` | Otwarta decyzja właściciela |

Nie znalazłem w treściach strony obietnicy przyznania środków. Zastrzeżenie „nikt nie może zagwarantować” jest na 9 stronach.

---

## 5. Gotowe title i meta description (15 stron)

Długości sprawdzone skryptem `meta.py` (title do 60, description do 155 znaków). Bez cen. Fakty tylko te, które już są na danej stronie. Liczby 211, 86% i „4 lata” usunąłem z opisu /o-nas/, dopóki nie mają metodologii.

| Strona | Title (znaki) | Description (znaki) |
|---|---|---|
| / | Dotacje i pożyczki, wnioski i biznesplany \| Kapitałownia (56) | Wnioski o dotacje i pożyczki dla osób zakładających firmę, firm i organizacji. Urząd pracy, PFRON, LGD, BGK, NIW, fundusze UE. Bezpłatna ocena szans. (149) |
| /finansowanie-na-start/ | Dofinansowanie na otwarcie firmy 2027 \| Kapitałownia (52) | Dotacja z urzędu pracy, środki PFRON, premia LGD i pożyczka BGK Wsparcie w starcie. Pomagamy wybrać źródło i przygotować wniosek z biznesplanem. (144) |
| /dotacja-z-urzedu-pracy/ | Dotacja z urzędu pracy 2027 na firmę \| Kapitałownia (51) | Jednorazowe środki z urzędu pracy na założenie firmy. Kto może je dostać, ile wynoszą, jakie są warunki i jak przygotować wniosek z biznesplanem. (145) |
| /wsparcie-w-starcie/ | Wsparcie w starcie 2027, pożyczka BGK \| Kapitałownia (52) | Pożyczka Wsparcie w starcie z BGK na 0,25%, z umorzeniem do 50%. Kto może ją dostać, jak wygląda spłata i jak przygotować biznesplan dla pośrednika. (148) |
| /rozwoj-firmy/ | Dotacje i pożyczki na rozwój firmy \| Kapitałownia (49) | Dotacje i pożyczki na inwestycje, maszyny, wyposażenie i rozwój usług. Przygotowujemy biznesplany i dokumentację dla firm jednoosobowych i spółek. (146) |
| /fundacje-i-stowarzyszenia/ | Założenie fundacji i granty dla NGO \| Kapitałownia (50) | Zakładamy fundacje od statutu po wpis do KRS i piszemy wnioski grantowe. Pomagamy stowarzyszeniom przygotować projekty, budżety i wnioski. (138) |
| /duze-projekty/ | Duże projekty grantowe dla NGO \| Kapitałownia (45) | Wnioski i obsługa dużych projektów dla fundacji i stowarzyszeń. NIW PROO, NOWEFIO, fundusze europejskie, konkursy ministerstw. Od diagnozy po rozliczenie. (154) |
| /programy-ministra-kultury/ | Dotacje Ministra Kultury 2027, gry i design \| Kapitałownia (58) | Programy Gry wideo, Moda, Design i Nowe media 2027. Dotacja od 25 do 400 tys. zł dla firm i organizacji, nabór do 18 stycznia 2027 r. Sprawdź warunki. (150) |
| /feniks-poz/ | FEnIKS dla POZ, wniosek o grant NFZ \| Kapitałownia (50) | Wniosek FEnIKS dla przychodni POZ, III nabór NFZ do 7 stycznia 2027 r. Zakres z katalogu NFZ, kryteria obowiązkowe, punkty i załączniki. Bezpłatna ocena. (153) |
| /dotacje-dla-osp/ | Dotacje dla OSP i granty Fundacji ORLEN \| Kapitałownia (54) | Pomagamy ochotniczym strażom pożarnym pozyskać środki na sprzęt, wyposażenie i szkolenia. Granty Fundacji ORLEN i inne źródła finansowania OSP. (143) |
| /nabory/ | Aktualne nabory dotacji, mapa naborów \| Kapitałownia (52) | Mapa trwających i nadchodzących naborów dotacji, grantów i pożyczek z funduszy UE, urzędów pracy, NIW, NFZ i BGK. Filtry, aktualizacja codziennie. (146) |
| /oferta/ | Pisanie wniosków o dotacje i biznesplany \| Kapitałownia (55) | Wnioski o dotacje z urzędu pracy, PFRON i LGD, dokumenty do pożyczki BGK, biznesplany i wnioski grantowe dla NGO i OSP. Pracujemy w całej Polsce. (145) |
| /o-nas/ | O nas, wnioski o dotacje i pożyczki \| Kapitałownia (50) | Kapitałownia przygotowuje wnioski o dotacje i pożyczki oraz biznesplany. Pracujemy zdalnie w całej Polsce, dane firmy sprawdzisz w CEIDG po numerze NIP. (152) |
| /kontakt/ | Kontakt i wstępna ocena szans na dotację \| Kapitałownia (55) | Opisz swoją sytuację w krótkim formularzu. Odpiszemy e-mailem, z jakich programów możesz skorzystać. Telefon nie jest wymagany. (127) |
| /ocena-szans/ | Czy dostanę dotację na firmę? Ocena szans \| Kapitałownia (56) | Odpowiedz na 6 pytań i sprawdź, czy możesz ubiegać się o dotację z urzędu pracy, środki PFRON, premię LGD albo pożyczkę BGK Wsparcie w starcie. (143) |

Uwagi: opis /nabory/ w buildzie zawiera licznik („348 trwających…”), w wersji skróconej go pominąłem, bo zmienia się codziennie. Opisy /feniks-poz/ i /programy-ministra-kultury/ zawierają terminy naborów (7.01.2027 i 18.01.2027) przepisane z obecnych opisów stron, po tych datach trzeba je zmienić.

---

## 6. Wymogi prawne: lista do sprawdzenia przez właściciela (to nie jest porada prawna)

Stan faktyczny w kodzie i na produkcji:

1. **Firma przedsiębiorcy.** Regulamin pkt 1 i polityka podają „Kapitałownia, jednoosobowa działalność gospodarcza, NIP 7393982505”. Brak imienia i nazwiska. `site/site.json:39` puste, `_uwaga` w linii 43 mówi, że to celowe. Do sprawdzenia: czy przy umowach zawieranych na odległość z konsumentami i przy świadczeniu usług drogą elektroniczną wystarczy odesłanie do CEIDG po NIP (ustawa o prawach konsumenta art. 12, ustawa o świadczeniu usług drogą elektroniczną art. 5, Kodeks cywilny art. 43(4) o firmie osoby fizycznej).
2. **Adres.** Brak adresu siedziby i adresu do korespondencji (`site/site.json:40` puste). Jest tylko e-mail. Brak numeru telefonu (jeśli firma go używa w obsłudze, do oceny, czy powinien być podany).
3. **Administrator danych (RODO art. 13).** Ten sam brak tożsamości i adresu administratora w polityce prywatności.
4. **Prawo odstąpienia.** Regulamin pkt 6 opisuje 14 dni i wyjątki. Brak wzoru formularza odstąpienia i brak opisu, jak klient wyraża „wyraźne żądanie” rozpoczęcia usługi przed upływem 14 dni (przy realizacji w 7 dni to sytuacja typowa). W procesie zamówienia nie widzę pola zgody na rozpoczęcie usługi przed terminem odstąpienia (`site/templates/form.mjs`, `zamowienie.md`).
5. **Reklamacje.** Regulamin pkt 7: e-mail, 14 dni na odpowiedź, wzmianka o rzeczniku i Inspekcji Handlowej. Brak adresu pocztowego do reklamacji i informacji o odpowiedzialności za zgodność usługi z umową.
6. **Sposób płatności i zawarcia umowy.** Regulamin pkt 3, 4, 5 opisuje wyłącznie Stripe (patrz P0-1). Po decyzji „tylko przelew” regulamin nie odpowiada rzeczywistości: moment zawarcia umowy, sposób płatności, zwroty.
7. **Ceny.** Regulamin pkt 3: „kwoty ostateczne w złotych”, a cennik ma ceny netto i prowizje procentowe (tabela, wiersz 14). Brak informacji o VAT (czy ceny dla konsumentów są brutto, czy firma jest płatnikiem VAT).
8. **Druga część wynagrodzenia.** Regulamin pkt 3a nie obejmuje fundacji (płatność po wpisie do KRS) ani prowizji od pożyczek po podpisaniu umowy. Nie określa, co gdy klient nie poinformuje o decyzji albo zrezygnuje z przyznanych środków.
9. **Kto składa wniosek.** Regulamin pkt 2 mówi, że składa klient. Dla MKiDN (i generatorów NIW, SPLOT) Kapitałownia loguje się na konto klienta i składa wniosek. Brak zapisu o pełnomocnictwie lub upoważnieniu i o postępowaniu z danymi logowania klienta, także w polityce prywatności.
10. **Data obowiązywania.** Zmienia się codziennie (P0-2). Brak archiwum poprzednich wersji regulaminu.
11. **Opinie.** Brak informacji, czy i jak weryfikowane jest pochodzenie opinii od klientów (ustawa o przeciwdziałaniu nieuczciwym praktykom rynkowym po zmianach z 2023 r.).
12. **Liczby skuteczności.** „86% skuteczności” i „211 wniosków” jako twierdzenia reklamowe powinny dać się udowodnić dokumentami na żądanie (do oceny właściciela).
13. **Polityka prywatności, odbiorcy.** Wymienia home.pl, Google, GitHub, FormSubmit, Stripe. Po rezygnacji ze Stripe sekcja do zmiany. FormSubmit przekazuje dane poza EOG, polityka wspomina o transferze tylko przy Google. GoatCounter opisany.
14. **Zgoda marketingowa.** Formularz alertu naborów ma osobną zgodę z linkiem do polityki (`nabory.mjs:21`). W porządku na poziomie formularza.
15. **Stopka.** Podaje „© 2026 Kapitałownia, NIP 7393982505” i e-mail. Brak nazwy przedsiębiorcy i adresu.

---

## 7. Pliki z wynikami (katalog `scratchpad/audyt/seo/`)

- `stat.py`, `static.json`: analiza statyczna 427 stron (title, description, robots, canonical, nagłówki, JSON-LD, OG, graf linków, sitemap).
- `dup.py`: powtórzenia bloków treści między stronami.
- `lh.sh`, `lhsum.js`, `lh/*.json`, `lh-summary.txt`: 16 raportów Lighthouse (lokalnie i produkcja, mobile i desktop).
- `axe.cjs`, `axe-prod.cjs`, `axe-local.json`, `axe-prod.json`: axe-core przy 390 i 1440 px.
- `fonts.cjs`: które kroje są faktycznie używane i pobierane.
- `meta.py`, `meta.json`: proponowane title i description z kontrolą długości.
- `prod/`: pobrane (GET) strony produkcyjne użyte jako dowód (PROO, NOWEFIO, regulamin, polityka, zamow, platnosc, faq, sitemap).
