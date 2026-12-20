# DESIGN.md, Kapitałownia

Opis wdrożonego stylu kapitalownia.pl (stan 9.12.2026, źródło prawdy to `site/assets/css/style.css`). Czytasz go przed każdą zmianą strony, grafiką do Gemini albo Canvy, landingiem i materiałem do pobrania. Treść, ceny i ton zawsze z `.claude/skills/kapitalownia-asystent/`.

## Charakter

Spokojny, rzeczowy doradca od pieniędzy dla małych firm i organizacji. Granat i krem, dużo światła, mało ozdobników. Ma budzić zaufanie jak dobra kancelaria, a nie krzyczeć jak reklama dotacji. Zero wykrzykników, zero „100% skuteczności”, zero stockowych uścisków dłoni.

## Kolory

| Token | Wartość | Użycie |
|---|---|---|
| `--navy` | `#10192b` | główny kolor marki, przyciski główne, nagłówek, tło okładek |
| `--navy-hover` | `#26324a` | hover przycisków granatowych |
| `--blue` | `#2256ee` | linki, focus, akcenty interaktywne |
| `--blue-ink` | `#1a44c4` | eyebrow (małe nadtytuły), linki na jasnym tle |
| `--cream` | `#faf7f2` | sekcje wyróżnione, bloki pomocy |
| `--canvas` | `#f4f4f1` | tło strony |
| `--surface` | `#ffffff` | karty, formularze |
| `--ink` / `--ink-2` | `#10192b` / `#1e2532` | nagłówki / tekst |
| `--muted` | `#52545a` | opisy, podpisy |
| `--line` / `--line-strong` | `#eaeaea` / `#d6d5d1` | linie, ramki pól |
| złoto okładek | `#e0b86a` | tylko na granacie (OG, okładki, grafiki social), nigdy jako tło przycisku |

Etykiety statusu w parach pastel tło + ciemny tekst: niebieska `#e1f3fe/#1f5f8c`, zielona `#edf3ec/#346538`, czerwona `#fdebec/#9f2f2d`, żółta `#fbf3db/#7a5200`. Kolor nigdy nie jest jedynym nośnikiem znaczenia (zawsze też tekst).

## Typografia

- Krój Geist (sans) dla całej strony, nagłówki h1 i h2 w wadze 700, `letter-spacing: -.03em`, `text-wrap: balance`.
- Newsreader (serif) tylko w akcentach redakcyjnych, nie w nagłówkach.
- Tekst 17 px (`1.0625rem`), interlinia 1.6. h1 `clamp(2.4rem, …, 4rem)`, h2 `clamp(1.7rem, …, 2.4rem)`.
- Eyebrow: 0,82 rem, 600, wersaliki, odstęp liter .08em, kolor `--blue-ink`.
- Kwoty zawsze w zł ze spacją tysięcy („55 902 zł”), w tabelach z `font-variant-numeric: tabular-nums`.
- Fonty muszą mieć podzbiór latin-ext (ą, ę, ł, ś, ż). Dotyczy też generatorów grafik (`narzedzia/og/og.cjs`).

## Kształty i odstępy

- Zaokrąglenia małe i stałe, `--radius: 4px`, przyciski 3 px. Bez „pigułek” i dużych zaokrągleń.
- Kontener `--wrap: 1100px`, margines boczny na telefonie 16 do 20 px.
- Cienie prawie nie występują, głębię robi tło (`canvas`, `surface`, `cream`) i ramka `--line-strong`.

## Komponenty

- Przycisk główny: granat, biały tekst, min. wysokość 48 px, padding 12×22, waga 600. Na stronie jeden główny przycisk na sekcję, tekst „Zapytaj o wniosek” albo konkretna czynność.
- Przycisk drugorzędny (`btn--ghost`): ramka, bez wypełnienia.
- Formularze: etykieta nad polem, błąd pod polem w `--danger`, zgoda RODO jako osobny checkbox, honeypot `.hp`, status w `role="status"`.
- Karty naborów i poradników: białe na `canvas`, etykieta grupy, termin, bez cen.
- Hero ze zdjęciem: gradient granatu od lewej (`rgba(10,18,36,.94)` do przezroczystego), tekst po lewej.

## Zdjęcia i grafiki

- Seria okładek „mosiądz na granacie”: martwa natura, mosiężne przedmioty, ciepłe boczne światło, głęboki granatowy tło, nie szare. Bez ludzi, tekstu, logo i liczb. Prawa połowa motyw, lewa spokojna pod tytuł.
- Szablon promptu do Gemini: `Editorial still life photo, horizontal 3:2. [obiekt z mosiądzu i kontekst tematu], soft warm side light, shallow depth of field. Deep navy blue background and surface, not grey. Calm, premium, minimal, no people, no text, no logos, no numbers.`
- Na Facebook i Instagram kadr 4:5 albo 1:1, krótkie hasło na górze w Geist 700, złoty eyebrow.
- Wstawianie okładki: przycięcie 3:2, `-1600.webp` i `-800.webp`, wpis w `LICENCJA.txt`, `image:` we frontmatter.

## Zasady treści na stronie

- Bez cen na stronie (decyzja właściciela). Bez imienia i nazwiska właściciela. „Od 4 lat” i „211 wniosków ocenionych pozytywnie” wolno.
- Każda kwota i termin z aktualnego źródła, z nazwą urzędu albo programu.
- W tekstach do klientów bez dwukropków i myślników (styl.md).

## Czego nie robić

- Gradientów fioletowo-różowych, neonów, emoji w nagłówkach, ikon 3D.
- Szarych teł w grafikach (zawsze granat).
- Kopiowania stylu cudzych marek (Stripe, Revolut itd.).
- Więcej niż jednego głównego przycisku obok siebie.
- Tekstu na zdjęciach strony (tytuł jest w HTML).

## Responsywność

- Punkt łamania nawigacji 1060 px. Od 1061 do 1320 px ukryte ikony social, poniżej 480 px krótka etykieta przycisku w nagłówku („Zapytaj”).
- Brak poziomego przewijania przy 390 px, pola i przyciski min. 48 px wysokości.
- Każdą zmianę wyglądu sprawdzasz zrzutem 390 px i 1280 px przed scaleniem.
