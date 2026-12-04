# Ruch na stronie: audyt i pomysły (4.12.2026)

## 1. Analityka

- Na kapitalownia.pl i formularz.kapitalownia.pl nie ma żadnej analityki (GA4, Pixel, Plausible).
- Nie ma też kodu Google Search Console (`site.json`, pole `weryfikacja.google` puste).
- Gałąź `claude/leady-fundacje` ma gotowe Plausible, domyślnie wyłączone:
  - strona: wpisać domenę w `site/site.json` → `analityka.plausible`; build sam dodaje skrypt i poprawia CSP w `.htaccess`,
  - formularze (główny, /niw/, /splot/): wpisać domenę w `formularz-zasoby/analityka.js` → `DOMENA`,
  - zdarzenia: `Zgloszenie` (każdy formularz, z rodzajem i wynikiem testu), `Formularz krok` (który krok formularza klienta, widać, gdzie ludzie odpadają), `Messenger`, `Platnosc`, `Email`.
- Dlaczego Plausible, a nie GA4: bez cookies, więc bez banera zgód. GA4 i Meta Pixel wymagają banera zgód (cookies), to osobna praca.
- Koszt: Plausible jest płatne (abonament miesięczny, cena na plausible.io). Darmowa alternatywa to GA4 z banerem.

## 2. SEO podstron NGO

| Strona | Tytuł | Opis | H1 | Dane strukturalne | NIW/PROO/NOWEFIO/SPLOT w treści |
|---|---|---|---|---|---|
| kapitalownia.pl/fundacje-i-stowarzyszenia/ | 60 zn., OK | OK | 1, OK | Service, Breadcrumb | 0 razy |
| kapitalownia.pl/wiedza/jak-zalozyc-fundacje/ | 56 zn., OK | OK | 1, OK | Article, Breadcrumb | 0 razy |
| kapitalownia.pl/dotacje-dla-osp/ | 54 zn., OK | OK | 1, OK | Service, Breadcrumb | 0 razy |
| formularz.kapitalownia.pl/niw/ | 59 zn. | 117 zn. | 1 | brak | jest, ale **noindex** |
| formularz.kapitalownia.pl/splot/ | 52 zn. | 135 zn. | 1 | brak | jest, ale **noindex** |

Najważniejsze:
- Na kapitalownia.pl nie ma żadnej strony pod frazy „NOWEFIO 2027”, „PROO 1a wniosek”, „SPLOT 2.0”, „dotacja dla fundacji”. Google nie ma czego pokazać.
- Testy /niw/ i /splot/ mają noindex i nie ma do nich ani jednego linku z kapitalownia.pl. Na gałęzi dodałem akapit z linkami w sekcji „Źródła grantów” na /fundacje-i-stowarzyszenia/ (do usunięcia po 28.12).
- formularz.kapitalownia.pl nie ma robots.txt ani sitemap (GitHub Pages zwraca 404). Przy noindex to nie szkodzi.
- Szybkość: strony lekkie (ok. 140 KB, 8 zapytań). Pierwszy bajt z home.pl raz 0,15 s, raz 0,9 s (pojedynczy pomiar, bez PageSpeed).
- Techniczne podstawy są dobre: canonical, sitemap, robots, OG, jeden H1, JSON-LD.

## 3. Formularz klienta (formularz.kapitalownia.pl, telefon 390 px)

- 4 kroki: ścieżka → kontakt (6 pól wymaganych) → szczegóły → zgoda.
- Na telefonie działa: brak przewijania w bok, przyciski duże, szkic zapisuje się w przeglądarce.
- Ścieżka NGO, krok 3: 15 pól, w tym 6 wymaganych dużych pól tekstowych (misja, projekt, odbiorcy, działania, budżet). Na telefonie to ok. 2300 px przewijania. Tu ludzie najpewniej odpadają (bez analityki nie da się tego potwierdzić).
- Pierwszy wybór ścieżki zaczyna się dopiero ok. 510 px od góry, pod nagłówkiem i trzema „ptaszkami”.
- Zrzuty: lokalnie w scratchpadzie sesji (`audyt/f0_start.png`, `f1_kontakt.png`, `f2_ngo.png`).

## 4. Pięć pomysłów na więcej zgłoszeń (od najtańszego)

1. **Mailing do nowej bazy NGO z linkiem do testów /niw/ i /splot/** (koszt: czas, baza gotowa). Efekt: w `sprawy.md` jest ok. 26 wpisów o zgłoszeniach z formularza /niw/ od listopada, więc test już działa jako wejście do sprzedaży. Ile z tego dał mailing, a ile posty, nie wiemy (brak analityki). Terminy 16.12 i 28.12, więc to najpilniejsze.
2. **Linki do testów z kapitalownia.pl** (gotowe na gałęzi, 0 zł). Efekt: każdy, kto wejdzie na stronę NGO, trafia do testu, a nie tylko do cennika. Skali nie znamy bez analityki.
3. **Plausible + Search Console** (abonament Plausible, Search Console za darmo). Efekt: nie daje zgłoszeń wprost, ale pokaże, skąd przychodzą i na którym kroku odpadają. Bez tego reszta to zgadywanie.
4. **Krótszy krok NGO w formularzu klienta**: zostawić wymagane tylko „czym się zajmujecie” i „pomysł na projekt”, resztę opcjonalnie albo dopytać na Messengerze; KRS z automatycznym pobraniem danych jak w /niw/. Efekt: mniej porzuceń na telefonie, skali nie da się podać bez pomiaru.
5. **Indeksowane strony pod frazy** „NOWEFIO 2028”, „PROO 1a”, „SPLOT”, „dotacja dla fundacji” na kapitalownia.pl (z treścią z regulaminów). Efekt dopiero po tygodniach, więc na ten nabór nie zdąży, ale na kolejny rok tak.

Później: Meta Pixel i reklamy z retargetingiem, po banerze zgód.
