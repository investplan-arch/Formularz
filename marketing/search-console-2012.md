# Search Console po wdrożeniu stron usług (gałąź claude/strony-uslugowe)

Robisz to dopiero po scaleniu do `main` i wdrożeniu strony. Usługa: https://search.google.com/search-console, właściwość kapitalownia.pl.

## 1. Mapa witryny

Indeksowanie → Mapy witryn → wpisz `sitemap.xml` → Prześlij (adres: https://kapitalownia.pl/sitemap.xml). Jeśli już jest, kliknij ją i sprawdź, czy data odczytu jest po wdrożeniu.

## 2. Sprawdzenie adresu URL → Poproś o zindeksowanie

Wklej każdy adres w pasek u góry, poczekaj na wynik, kliknij „Poproś o zindeksowanie”. Google pozwala na kilka do kilkunastu próśb dziennie, więc nowe strony idą pierwsze.

Nowe strony (dzień 1):
1. https://kapitalownia.pl/wniosek-pfron/
2. https://kapitalownia.pl/wniosek-lgd/
3. https://kapitalownia.pl/biznesplan-do-urzedu-pracy/
4. https://kapitalownia.pl/wniosek-kfs/
5. https://kapitalownia.pl/wiedza/programy-ministra-kultury-2027/

Zmienione strony (dzień 1 albo 2):
6. https://kapitalownia.pl/programy-ministra-kultury/ (nowy tytuł i H1 dla firm, fundacji i stowarzyszeń)
7. https://kapitalownia.pl/
8. https://kapitalownia.pl/oferta/
9. https://kapitalownia.pl/wiedza/srodki-pfron-na-dzialalnosc/
10. https://kapitalownia.pl/wiedza/premia-lgd-na-start/
11. https://kapitalownia.pl/wiedza/biznesplan-do-urzedu-pracy/
12. https://kapitalownia.pl/wiedza/kfs-2027/

Pozostałe zmienione (tylko linki, bez pośpiechu): /finansowanie-na-start/, /dotacja-z-urzedu-pracy/, /rozwoj-firmy/, /fundacje-i-stowarzyszenia/, /wiedza/dofinansowanie-dla-pracodawcow/, /wiedza/dotacja-z-urzedu-pracy-krok-po-kroku/, /wiedza/na-co-wydac-dotacje-z-urzedu-pracy/, /wiedza/pup-pfron-lgd-czy-pozyczka/, /wiedza/dofinansowanie-na-firme-dla-pracujacych/, /wiedza/zmiany-ngo-2027/.

## 3. Frazy do obserwowania

Skuteczność → Wyniki wyszukiwania → filtr „Strona” = adres, zakładka Zapytania. Sprawdzaj po 2, 4 i 8 tygodniach.

| Strona | Frazy |
|---|---|
| /wniosek-pfron/ | pisanie wniosków o dotacje pfron; wniosek pfron na działalność gospodarczą; dotacja pfron na założenie firmy; pomoc w napisaniu wniosku pfron; biznesplan pfron |
| /wniosek-lgd/ | wniosek lgd na start; przygotowanie wniosku lgd; dotacja z lgd na założenie firmy; biznesplan lgd; premia lgd 2027 |
| /biznesplan-do-urzedu-pracy/ | biznesplan do urzędu pracy; pisanie biznesplanów do urzędu pracy; napisanie biznesplanu do dotacji; biznesplan pup; biznesplan do dotacji z urzędu pracy cena |
| /wniosek-kfs/ | wniosek o dofinansowanie kfs; wniosek kfs 2027; pomoc w napisaniu wniosku kfs; dofinansowanie szkoleń kfs 2027; krajowy fundusz szkoleniowy wniosek |
| /programy-ministra-kultury/ | dotacje ministra kultury 2027; programy mkidn 2027 dla firm; dotacja ministerstwa kultury dla firm; edukacja kulturalna 2027 wniosek; programy ministra kultury dla fundacji |
| /wiedza/programy-ministra-kultury-2027/ | programy ministra kultury 2027; mkidn 2027 nabór; kto może złożyć wniosek mkidn; wkład własny mkidn; sop mkidn konto |

## 4. Co jeszcze sprawdzić po tygodniu

- Indeksowanie → Strony: czy nowe adresy są w „Zaindeksowane”, a nie w „Wykryta, obecnie nie zindeksowana”.
- Ulepszenia → Często zadawane pytania i Menu nawigacyjne: czy Google widzi FAQPage i BreadcrumbList na nowych stronach (bez błędów).
- Jeśli strona ma wyświetlenia, a CTR poniżej 2%, do poprawy jest tytuł i opis (pole `title` i `description` w pliku `site/content/<strona>.md`).
