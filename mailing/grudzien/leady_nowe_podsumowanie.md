# Leady NGO pod NIW 2027 i SPLOT 2.0: podsumowanie (bez adresów)

Stan na 04.12.2026. Plik z adresami e-mail jest tylko lokalnie w scratchpadzie sesji (nie w repo). Nic nie zostało wysłane, mailing zatwierdza właściciel.

## Terminy (z regulaminów i fakty.json)
- PROO 1a 2027 i NOWEFIO 2027 (priorytety 2 do 4): nabór do 16.12.2026, godz. 12.00.
- SPLOT 2.0, nabór 4/SPLOT/GD/2026: do 28.12.2026, godz. 12.00. Działa w całej Polsce (operatorzy pokrywają 16 województw, regulamin s. 14).

## Ile leadów
- Kandydaci (unikalne KRS ze wszystkich źródeł): 13228
- Sprawdzeni w API KRS: 4452 (bez danych jeszcze 8776)
- **Leady z e-mailem w KRS, po wszystkich wykluczeniach: 1523**
- Priorytet 1 (listy rezerwowe NIW 2026, lista wstępna 2027): 531
- Priorytet 2 (wnioski negatywne merytorycznie 2025 i 2026, rezerwa 2025, wnioskodawcy SPLOT GD 2025): 992
- Priorytet 3 (tylko wykaz OPP 2026): 0
- W tym wnioskodawcy SPLOT GD 2025 bez grantu, dopasowani po nazwie: 94

## Na program (organizacja może łapać się na kilka)
- PROO 1a ś1: 1341
- PROO 1a ś2/ś3: 1196
- NOWEFIO 2027: 1435
- SPLOT 2.0: 1459

## Na województwo
| województwo | razem | PROO 1a ś1 | NOWEFIO 2027 | SPLOT 2.0 |
|---|---|---|---|---|
| dolnośląskie | 147 | 129 | 138 | 136 |
| kujawsko-pomorskie | 57 | 51 | 54 | 55 |
| lubelskie | 94 | 84 | 86 | 89 |
| lubuskie | 34 | 31 | 29 | 34 |
| mazowieckie | 290 | 255 | 274 | 276 |
| małopolskie | 169 | 153 | 158 | 161 |
| opolskie | 22 | 19 | 22 | 21 |
| podkarpackie | 61 | 53 | 59 | 59 |
| podlaskie | 52 | 47 | 49 | 52 |
| pomorskie | 107 | 89 | 97 | 106 |
| warmińsko-mazurskie | 69 | 60 | 66 | 68 |
| wielkopolskie | 103 | 92 | 100 | 99 |
| zachodniopomorskie | 41 | 33 | 40 | 36 |
| łódzkie | 71 | 62 | 63 | 67 |
| śląskie | 158 | 138 | 155 | 153 |
| świętokrzyskie | 48 | 45 | 45 | 47 |

## Wykluczenia
- brak e-maila w KRS: 2743
- forma nieuprawniona/niepewna: 112
- mailing A już wysłany: 57
- likwidacja/wykreślenie: 14
- nie łapie się na żaden program: 2
- cech/izba/zw. zawodowy: 1


## Źródła
- NIW (niw.gov.pl): listy rezerwowe PROO 1a i NOWEFIO 2026 (repo), lista wstępna 2027 (repo), listy negatywne merytorycznie PROO 1a 2026, NOWEFIO 2025 i 2026, PROO 2025 (1a), rezerwa NOWEFIO 2025 i PROO 2025 (1a).
- Do wykluczeń: dofinansowani PROO 1a 2025 i 2026 (lista rankingowa i zał. 1 do decyzji z rezerwy) oraz NOWEFIO 2025 i 2026 (listy rankingowe i decyzje z rezerwy).
- Wykaz OPP NIW (aktualizacja 16.11.2026, 9591 organizacji).
- SPLOT (siecsplot.pl): ocena formalna GD 2025 (590), lista rankingowa GD 2025 z 25.08.2026, umowy GM 2025, ocena formalna GM 2026 z 1.12.2026. Na tych listach nie ma KRS, więc dopasowanie jest po nazwie (przybliżone).
- Dane każdej organizacji: API KRS (odpis aktualny), zapytania po kolei z przerwą 0,3 s, z cache.

## Filtry (z regulaminów w `regulaminy/`)
- PROO 1a ś1: wpis do KRS przed 1.11.2024. Ś2 i ś3: przed 1.11.2023 plus przychód co najmniej 150 tys. zł albo 500 tys. zł (przychodu nie ma w KRS, do sprawdzenia).
- PROO 1a: bez organizacji dofinansowanych w PROO 1a 2026 oraz w 2025 w ścieżkach 2 i 3 (projekty do 2027 lub 2028). Dofinansowani w 2025 w ś1 zostają, ale bez premii 5 pkt. Premia 5 pkt oznaczona jako „możliwa”, bo sprawdziłem tylko lata 2025 i 2026.
- NOWEFIO 2027: wpis najpóźniej 31.12.2025, bez dofinansowanych w NOWEFIO 2025 i 2026, przychód ponad 30 tys. zł do sprawdzenia.
- SPLOT 2.0: bez grantobiorców GM 2025 i GD 2025; organizacje, które złożyły GM 2026, oznaczone (czekają na wynik, przy grancie są wykluczone).
- Wykluczone: likwidacja albo wykreślenie, brak e-maila w KRS, forma nieuprawniona (cechy, izby, spółki, związki zawodowe), mailing A już wysłany, `nie_odpisuj.json`.

## Uwaga do mailingu A
- Decyzja nr 1 Dyrektora NIW-CRSO z 1.06.2026 dofinansowała 13 ofert z listy rezerwowej NOWEFIO 2026 (priorytet 2). Dwie z nich są na liście wysłanego mailingu A: OSP w Biesiadkach (KRS 0000035966) i Stowarzyszenie Inicjatyw Kulturalnych z Sierakowa (KRS 0000779502). Te 13 organizacji jest wykluczonych z nowej bazy. 14 wstrzymanych adresów NOWEFIO trzeba sprawdzić z tą decyzją.
