# Prompty do Gemini: 6 grafik MKiDN 2027 (alternatywa dla gotowych PNG)

Stan na 16.12.2026. Gotowe grafiki są w katalogu `grafiki/` (PNG 1080×1350). Te prompty służą tylko wtedy, gdy właściciel chce wygenerować własną wersję w Gemini. Paleta i zasady z `DESIGN.md`.

Jak używać. Wklejasz część wspólną, a pod nią blok jednej grafiki. Po wygenerowaniu porównujesz tekst na obrazie znak po znaku z blokiem, bo Gemini myli polskie litery (ą, ę, ł, ó, ś, ż) i cyfry. Gdy tekst wychodzi z błędami, prosisz o samo tło bez napisów (prompt na końcu) i nakładasz napisy skryptem `gen.cjs`.

## Część wspólna (wklej przed każdym blokiem)

```
Zaprojektuj pionową grafikę typograficzną do mediów społecznościowych w formacie 4:5 (1080 × 1350 px). Ma wyglądać jak okładka rzetelnego raportu albo strona tytułowa analizy z kancelarii doradczej, a nie jak reklama.

Paleta, używaj wyłącznie tych kolorów:
- tło całej grafiki: głęboki granat #10192b, jednolity, płaski
- główny tekst: biały #ffffff i krem #faf7f2
- akcent (mały nadtytuł, krótka pozioma kreska, numery punktów): złoto #e0b86a
- cienkie linie oddzielające punkty: #26324a
- pasek z terminem: kremowe tło #faf7f2 i granatowy tekst #10192b
- drobny przypis: szaroniebieski #9aa1b0

Typografia: bezszeryfowy grotesk podobny do Geist albo Inter. Hasło główne w grubości 700, ciasne odstępy liter. Punkty w grubości 500. Tylko drobny przypis krojem szeryfowym podobnym do Newsreader.

Kompozycja od góry, wszystko wyrównane do lewej, marginesy boczne około 8% szerokości:
1. mały złoty nadtytuł wersalikami z szerokimi odstępami liter
2. krótka złota pozioma kreska
3. bardzo duże białe hasło główne (zajmuje około jednej szóstej wysokości)
4. pod nim kremowy podtytuł, wyraźnie mniejszy
5. lista punktów, każdy oddzielony cienką poziomą linią, przed każdym mały złoty numer 01, 02, 03
6. drobny szary przypis ze źródłem
7. na dole pasek przez całą szerokość, kremowy, z granatowym pogrubionym napisem
8. pod paskiem, w lewym dolnym rogu, mały biały podpis

Tekst przepisz dokładnie, znak po znaku, z polskimi literami. Nie dodawaj żadnego innego tekstu.

Czego unikać: gradientów, neonów, poświat, fioletu i różu, szarego tła, zdjęć, ludzi, uścisków dłoni, monet, banknotów, strzałek wzrostu, ikon, ikon 3D, emoji, wykrzykników, pieczątek, wstążek, cieni, zaokrąglonych „pigułek”, ozdobnych ramek, logo ministerstwa i godła, cudzych znaków towarowych, cen, słów „gwarancja” i „100%”, dodatkowych haseł reklamowych.
```

## 1. Post ogólny (01_ogolny)

```
Nadtytuł: "PROGRAMY MINISTRA KULTURY 2027"
Hasło główne: "4 nowe programy"
Podtytuł: "gry wideo, moda, design i nowe media"
Punkt 01: "Dotacja od 25 000 do 400 000 zł"
Punkt 02: "Dla firm, fundacji i stowarzyszeń z aktywną działalnością"
Punkt 03: "Standardowo 20% budżetu to wkład własny w pieniądzu"
Przypis: "Na podstawie regulaminów programów (MKiDN, 13.12.2026)"
Pasek: "Nabór do 18 stycznia 2027"
Podpis: "Kapitałownia"
```

## 2. Gry wideo (02_gry_wideo)

```
Nadtytuł: "GRY WIDEO 2027 · PROGRAM MINISTRA KULTURY"
Hasło główne: "15 mln zł"
Podtytuł: "na polskie gry w 2027 roku"
Punkt 01: "Prototyp, lokalizacja albo dostępność gry"
Punkt 02: "Pełna produkcja i zakup sprzętu odpadają"
Punkt 03: "W poprzedniej edycji dotację dostało 20 z 270 wniosków"
Przypis: "Na podstawie regulaminu MKiDN z 13.12.2026 i list wyników IPK z edycji 2026"
Pasek: "Nabór do 18 stycznia 2027"
Podpis: "Kapitałownia"
Dodatkowo unikaj: padów, joysticków, pikseli, postaci z gier, estetyki cyberpunk.
```

## 3. Moda (03_moda)

```
Nadtytuł: "MODA 2027 · PROGRAM MINISTRA KULTURY"
Hasło główne: "30 z 789"
Podtytuł: "tyle wniosków o dotację na modę przeszło w poprzedniej edycji"
Punkt 01: "Pula 2027 to 10 mln zł zamiast 4 mln zł"
Punkt 02: "Nowa kolekcja w krótkiej serii, targi i showroomy"
Punkt 03: "Regularna produkcja, sklep i zakup maszyn odpadają"
Przypis: "Na podstawie list wyników IPK z edycji 2026 i regulaminu MKiDN z 13.12.2026"
Pasek: "Nabór do 18 stycznia 2027"
Podpis: "Kapitałownia"
Dodatkowo unikaj: modelek, manekinów, wieszaków, szkiców sylwetek, wybiegu.
```

## 4. Design (04_design)

```
Nadtytuł: "DESIGN 2027 · PROGRAM MINISTRA KULTURY"
Hasło główne: "5 mln zł"
Podtytuł: "w pierwszym osobnym programie dla designu"
Punkt 01: "Prototyp produktu albo usługi z testami"
Punkt 02: "Targi, wystawy i szkolenia branżowe"
Punkt 03: "Masowa produkcja i wyposażenie pracowni odpadają"
Przypis: "Na podstawie regulaminu programu (MKiDN, 13.12.2026)"
Pasek: "Nabór do 18 stycznia 2027"
Podpis: "Kapitałownia"
Dodatkowo unikaj: krzeseł, lamp, ołówków, cyrkli, rysunków technicznych.
```

## 5. Nowe media (05_nowe_media)

```
Nadtytuł: "NOWE MEDIA 2027 · PROGRAM MINISTRA KULTURY"
Hasło główne: "3 mln zł"
Podtytuł: "to najmniejsza pula z czterech programów"
Punkt 01: "XR, animacja, VFX, instalacje interaktywne"
Punkt 02: "Prototyp, demo albo pokaz na festiwalu"
Punkt 03: "Podcasty i regularna produkcja treści są wyłączone"
Przypis: "Na podstawie regulaminu programu (MKiDN, 13.12.2026)"
Pasek: "Nabór do 18 stycznia 2027"
Podpis: "Kapitałownia"
Dodatkowo unikaj: gogli VR, hologramów, siatek 3D, mikrofonów, efektu glitch.
```

## 6. Pięć powodów (06_piec_bledow)

```
Nadtytuł: "PROGRAMY MINISTRA KULTURY 2027"
Hasło główne: "5 powodów"
Podtytuł: "przez które wniosek odpada"
Punkt 01: "Osoba prywatna albo zawieszona firma"
Punkt 02: "Zakup sprzętu w budżecie"
Punkt 03: "Honorarium właściciela jednoosobowej firmy"
Punkt 04: "Wkład własny liczony pracą zamiast pieniędzy"
Punkt 05: "Zwykła produkcja na sprzedaż"
Przypis: "Na podstawie regulaminów programów (MKiDN, 13.12.2026)"
Pasek: "Nabór do 18 stycznia 2027"
Podpis: "Kapitałownia"
Dodatkowo unikaj: czerwonych krzyżyków, znaków ostrzegawczych, pieczątki „odrzucono”.
```

## Wariant zapasowy: samo tło, napisy nakładane skryptem

Gdy Gemini psuje polskie litery, generujesz tylko tło w stylu serii „mosiądz na granacie” z `DESIGN.md`, a tekst nakłada skrypt (wzór w `scratchpad/grafiki/gemini/nakladka.cjs`).

```
Editorial still life photo, vertical 4:5. [obiekt z mosiądzu, np. mosiężny cyrkiel i arkusz papieru / mosiężna szpulka nici / mosiężny klucz], placed in the lower right third, soft warm side light, shallow depth of field. Deep navy blue background and surface (#10192b), not grey. Upper two thirds and the whole left side empty and calm for a headline. Calm, premium, minimal, no people, no text, no logos, no numbers.
```
