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
