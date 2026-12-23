# Kontrola wniosku przed wysłaniem klientowi

Polecenie właściciela z 4.12.2026: każdy wniosek przed wysłaniem przechodzi pełny double check i ma być gotowy pod klucz. Bez tego nie robisz wersji roboczej maila.

## 1. Rachunki
- `python3 narzedzia/sumy_budzetu.py wniosek.md`, żadnych rozbieżności.
- Każdy wiersz: stawka × liczba = kwota, liczba jednostek całkowita i zgodna z działaniami i harmonogramem.
- Sumy roczne mieszczą się w limitach rocznych programu, suma całkowita w limicie przychodowym.
- Przychód liczony bez salda z poprzedniego roku.

## 2. Regulamin (czytasz właściwy plik w `regulaminy/`, nie z pamięci)
- Uprawniony podmiot, data rejestracji, próg przychodu, wykluczenia (dotacja podmiotowa, limit wniosków).
- Okres realizacji, start i koniec zgodne z regulaminem.
- Koszty niekwalifikowalne. Sprzęt powyżej 10 tys. zł za sztukę:
  - NOWEFIO: nie wolno (wydatek majątkowy),
  - PROO: wydatek inwestycyjny, wkład własny co najmniej 10% wartości wydatku, czyli co najmniej 1/9 kwoty z dotacji.
- Limity procentowe (NOWEFIO kat. II do 25% i rozwój instytucjonalny do 20% dotacji w każdym roku; SPLOT administracja i rozwój po 20%).
- PROO 1a: strategia przyjęta uchwałą do końca zadania, obejmująca co najmniej rok po zadaniu; oba rodzaje działań (statutowe i rozwój).
- SPLOT: budżet w euro, stawki godzinowe zamiast „usługa” czy „zestaw”, powiązanie z Kartą praw podstawowych, równość płci i dostępność.

## 3. Kryteria oceny (każde musi mieć swoje miejsce we wniosku)
- Diagnoza z liczbami i źródłem, cele mierzalne, grupa i liczba odbiorców.
- Harmonogram spójny z budżetem i rezultatami.
- Kluczowe osoby z wymaganiami wobec nich.
- Analiza ryzyka z odpowiedzią na każde ryzyko.
- Rezultaty z miarą i źródłem weryfikacji, trwałość, upowszechnianie, ewaluacja.

## 4. Treść i styl
- Żadnych faktów bez źródła. Czego nie wiemy, jest oznaczone [DO POTWIERDZENIA] i trafia do pytań w mailu.
- Zgodność liczb między wnioskiem a mailem (kwoty, wkład, terminy).
- Bez myślników w tekście dla klienta, w mailu bez linków, na końcu „Pozdrawiamy / Kapitałownia”.
- Po każdej poprawce budujesz docx od nowa i robisz nową wersję roboczą z nowym załącznikiem. Starą wersję roboczą, którą sam zrobiłeś, usuwasz, żeby nie poszła zła wersja, a zaplanowane wysyłki przepinasz na nowy draft.

## 5. Ocena oczami eksperta (polecenie właściciela z 7.12.2026)
Po krokach 1 do 4, a przed wersją roboczą maila, osobny pomocnik (subagent) czyta wniosek jak ekspert oceniający instytucji.
- Dostaje tylko gotowy wniosek i tabelę kryteriów oceny merytorycznej i strategicznych z właściwego regulaminu w `regulaminy/` (z liczbą punktów). Nie dostaje rozmowy z klientem ani naszych notatek, żeby oceniał tak jak ekspert, z samego tekstu.
- Zwraca punktację przy każdym kryterium z krótkim uzasadnieniem i 5 miejsc, w których wniosek traci najwięcej punktów: cytat, kryterium, dlaczego traci, konkretna poprawka.
- Poprawki wprowadzasz sam, tylko na faktach od klienta i z regulaminu. Czego nie da się poprawić bez nowych danych, idzie jako [DO POTWIERDZENIA] do pytań w mailu. Nie dopisujesz liczb ani działań, których klient nie podał.
- Po poprawkach jeszcze raz kroki 1 i 4 (sumy i styl), potem nowy docx.
- Właściciel dostaje krótkie zestawienie przed i po (punkty i 5 zmian).

## 5b. Druga para oczu: Gemini (polecenie właściciela z 14.12.2026)
Po ocenie eksperta (krok 5) i poprawkach, a przed wersją roboczą maila:
1. `python3 narzedzia/gemini.py --plik <regulamin z regulaminy/> --plik <wniosek .md> --pytanie "Sprawdź fakty, kwoty, terminy, limity znaków i zgodność z regulaminem. Wypisz rozbieżności z cytatem."` Skrypt sam usuwa e-maile, telefony i PESEL. Imion, nazwisk i adresów klientów nie wysyłasz, a jeśli są w treści, wysyłasz kopię z nazwą „Organizacja X”.
2. Każdą uwagę Gemini sprawdzasz sam w regulaminie albo w danych od klienta. Uwagę przyjmujesz tylko wtedy, gdy źródło ją potwierdza. Gemini nie jest źródłem faktów.
3. Wynik zapisujesz w pliku `<wniosek>_gemini.md` obok wniosku: uwaga, decyzja (przyjęta / odrzucona) i dlaczego, ze wskazaniem źródła.
4. Po przyjętych zmianach jeszcze raz sumy (sumy_budzetu.py) i limity znaków. W raporcie dla właściciela jedno zdanie: ile uwag Gemini, ile przyjętych.
Gdy klucza Gemini nie ma (błąd 400/403), pomijasz ten krok i piszesz to w raporcie.

## 6. Układ jak w generatorze (polecenie właściciela z 12.12.2026)
Każdy wniosek dla klienta ma układ 1:1 z polami generatora, z tymi samymi nazwami i numeracją pól oraz licznikiem znaków przy polach z limitem, żeby klient kopiował pole po polu.
- PROO 1a: `regulaminy/proo_1a_2027_oferta_pola_generatora.txt` (materiał pomocniczy NIW).
- NOWEFIO: `regulaminy/nowefio_2027_oferta_pola_generatora.txt` (tytuł do 25 znaków, syntetyczny opis do 1000, opis potrzeby do 10 000, dostępność do 5000).
- SPLOT: `regulaminy/splot_4_GD_2026_wzor_wniosku.txt` (pola 1 do 23c).
- Oświadczenia NIW nr 12 (AI) i nr 13 (wsparcie zewnętrznego podmiotu przygotowującego oferty odpłatnie): klient zaznacza zgodnie z prawdą.

## 7. Bramka (polecenie właściciela z 23.12.2026)
Na końcu uruchamiasz `python3 narzedzia/kontrola_wniosku.py wniosek.md wniosek.docx --zrodla zrodla.md --ocena ocena.md`. Bez zaliczonej kontroli hook nie wypuści maila z tym plikiem. W `zrodla.md` każda liczba z diagnozy ma wiersz ze źródłem i datą. Opis: `system_kontroli.md`.
