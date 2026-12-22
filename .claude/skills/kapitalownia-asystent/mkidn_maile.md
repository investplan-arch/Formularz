# Maile: Programy Ministra Kultury 2027 (MKiDN)

Dodane 16.12.2026. Szablony do wersji roboczych w Gmailu (kontakt@kapitalownia.pl). Wysyła właściciel. Fakty z `kompendium_mkidn_kreatywne_2027.md`, cena z wiedza.md (właściciel 16.12.2026).

Zasady techniczne.
- Przed każdą wersją roboczą sprawdzasz wątek, wysłane i kosz, czy odpowiedź już nie poszła i czy klient nie napisał czegoś nowego.
- W mailu nie ma żadnego linku ani domeny (hook `blokada_maili.py`), także adresu SOP i adresów stron ministerstwa. Adres systemu SOP jest w załączonej instrukcji albo podaje go właściciel. Podpis to „Pozdrawiam” i „Kapitałownia”.
- Oferty (A, B, H) robisz w HTML według `szablon_maila.html` z tym samym tekstem w `body`. Nagłówki sekcji wielkimi literami to etykiety, nie zdania.
- „Dzień dobry” tylko w pierwszym mailu do danej osoby. Szablony C do G, gdy idą w tym samym wątku, zaczynasz od treści.
- Nawiasy kwadratowe wypełniasz danymi klienta i nigdy ich nie wysyłasz. Liczby w nawiasach liczysz (zalecany wkład to 20% całego budżetu, czyli dotacja podzielona przez 4).
- Pierwsza odpowiedź na formularz przy pozostałych usługach idzie bez ceny. Tu oferta z ceną idzie od razu po pozytywnej kwalifikacji, bo czasu jest mało, a klient z formularza podał już dane projektu (decyzja właściciela z 16.12.2026 o cenie; gdy właściciel woli pierwszy mail bez ceny, usuwasz sekcję KOSZT i kończysz pytaniem o brakujące dane).
- Nie obiecujesz dotacji, terminu wyników ani złożenia do 4 stycznia, dopóki formularze w SOP nie działają.

## A. Odpowiedź na formularz: firma kwalifikuje się (Gry wideo, Moda, Design, Nowe media)

Temat: Wniosek do programu [Gry wideo] 2027, ocena projektu i warunki

```
Dzień dobry,

Projekt [nazwa albo jedno zdanie opisu] mieści się w programie [Gry wideo] jako zadanie [rodzaj zadania, np. tworzenie prototypu]. Przygotujemy cały wniosek, od koncepcji pod kryteria oceny, przez harmonogram i budżet, po wprowadzenie do systemu SOP.

DLA KOGO
Wniosek może złożyć firma z CEIDG albo KRS z aktywną działalnością, fundacja, stowarzyszenie albo samorządowa instytucja kultury. Z opisu wynika, że [firma / spółka] spełnia ten warunek.

WARUNKI
Dotacja od 25 000 do 400 000 zł
Udział dotacji standardowo do 80% budżetu
Zalecany wkład własny to 20% budżetu, wyłącznie w pieniądzu. O wyższy udział dotacji można wnioskować z uzasadnieniem
Realizacja od 1 stycznia do 31 grudnia 2027 r.
Nabór wnioski są przyjmowane w systemie SOP do 18 stycznia 2027 r.
Przy dotacji [kwota] zł potrzebny wkład to [kwota] zł

Trzy rzeczy, które trzeba wiedzieć przed decyzją. Z dotacji nie wolno kupować sprzętu ani oprogramowania na własność. [Tylko JDG] Właściciel jednoosobowej firmy nie może wypłacić sobie z dotacji wynagrodzenia. To konkurs z oceną ekspertów, w poprzedniej edycji programów Instytutu Przemysłów Kreatywnych dotację dostał mniej więcej 1 wniosek na 16, dlatego nie obiecujemy przyznania środków i bierzemy tylko projekty, które pasują do kryteriów.

KTO CO ROBI
My piszemy komplet treści wniosku, harmonogram i budżet w układzie kosztów kwalifikowanych[, a przy prototypie gry także analizę marketingową według szablonu ministerstwa]. Wprowadzamy wniosek do SOP na Państwa koncie, po Państwa akceptacji go składamy i przygotowujemy poprawki formalne, jeśli operator je wskaże.
Po Państwa stronie są odpowiedzi na nasze pytania, założenie konta w SOP na NIP firmy i akceptacja ostatecznej wersji. Wniosek musi wyjść z konta wnioskodawcy, dlatego składamy go z Państwa konta.

KOSZT
Na start 3500 zł netto za przygotowanie całego wniosku z budżetem. Resztę, czyli 3% netto przyznanej dotacji, płacą Państwo dopiero po podpisaniu umowy z operatorem. Jeśli dotacja nie zostanie przyznana, nic więcej Państwo nie płacą. Płatność przelewem na podstawie faktury. Koszt przygotowania wniosku nie jest kosztem kwalifikowanym dotacji, więc pokrywa się go z własnych środków.

NASTĘPNY KROK
Pierwszą wersję wniosku oddajemy w 5 dni roboczych od wpłaty i kompletu danych. Wnioski złożone do 4 stycznia 2027 r. dostają od operatora informację o błędach formalnych i można je poprawić przed końcem naboru, dlatego warto zacząć przed świętami. Po odpowiedzi „zaczynamy” wyślemy umowę, fakturę i listę pytań do wniosku.

Pozdrawiam
Kapitałownia
```

## B. Odpowiedź na formularz: fundacja albo stowarzyszenie w innym programie Ministra

Przed tym mailem czytasz pełną specyfikację programu (`regulaminy/mkidn_2027_<program>_regulamin.txt`) i zapisujesz fakty przez `narzedzia/fakt.py`. Kwoty, limit wniosków, operator i okres realizacji różnią się między programami (rozpoznanie w kompendium 11).

Temat: Wniosek do programu [Edukacja kulturalna] 2027, ocena projektu i warunki

```
Dzień dobry,

Projekt [nazwa albo jedno zdanie opisu] pasuje do programu Ministra Kultury [nazwa programu]. Przygotujemy cały wniosek, od koncepcji pod kryteria oceny, przez harmonogram i budżet, po wprowadzenie do systemu SOP.

DLA KOGO
[Kto może składać według specyfikacji programu]. [Fundacja / Stowarzyszenie] spełnia ten warunek.

WARUNKI
Dotacja [od–do ze specyfikacji]
Udział dotacji standardowo do 80% budżetu
Zalecany wkład własny to 20% budżetu, wyłącznie w pieniądzu. O wyższy udział dotacji można wnioskować z uzasadnieniem
Realizacja [okres ze specyfikacji]
Nabór wnioski są przyjmowane w systemie SOP do 18 stycznia 2027 r.
Przy dotacji [kwota] zł potrzebny wkład to [kwota] zł

Wkładem nie może być praca wolontariuszy ani wkład rzeczowy. Liczą się pieniądze, które przejdą przez konto i księgi organizacji, na przykład środki własne, dotacja samorządu albo wpłata sponsora. To konkurs z oceną ekspertów, dlatego nie obiecujemy przyznania środków.

KTO CO ROBI
My piszemy komplet treści wniosku, harmonogram i budżet w układzie kosztów kwalifikowanych. Wprowadzamy wniosek do SOP na Państwa koncie, po Państwa akceptacji go składamy i przygotowujemy poprawki formalne, jeśli operator je wskaże.
Po Państwa stronie są odpowiedzi na nasze pytania, założenie konta w SOP na NIP organizacji i akceptacja ostatecznej wersji. Wniosek musi wyjść z konta wnioskodawcy, dlatego składamy go z Państwa konta.

KOSZT
Na start 1500 zł netto za przygotowanie całego wniosku z budżetem. Resztę, czyli 2,5% netto przyznanej dotacji, płacą Państwo dopiero po podpisaniu umowy z operatorem. Jeśli dotacja nie zostanie przyznana, nic więcej Państwo nie płacą. Płatność przelewem na podstawie faktury. Koszt przygotowania wniosku nie jest kosztem kwalifikowanym dotacji, więc pokrywa się go z własnych środków.

NASTĘPNY KROK
Pierwszą wersję wniosku oddajemy w 5 dni roboczych od wpłaty i kompletu danych. Po odpowiedzi „zaczynamy” wyślemy umowę, fakturę i listę pytań do wniosku.

Pozdrawiam
Kapitałownia
```

## C. Odpowiedź „do sprawdzenia” z 2 albo 3 pytaniami

Bez ceny. Wybierasz tylko te pytania, od których zależy kwalifikacja, najwyżej trzy.

Temat: Program [Moda] 2027, trzy pytania przed oceną projektu

```
Dzień dobry,

Przygotowujemy wnioski do programu [Moda] od koncepcji i budżetu po wprowadzenie do systemu SOP. Żeby uczciwie ocenić, czy projekt się mieści, potrzebujemy jeszcze kilku informacji.

1. [Na kogo będzie wniosek, firma z CEIDG, spółka, fundacja czy stowarzyszenie, i czy działalność jest aktywna?]
2. [Ile ma kosztować cały projekt i jaka część tej kwoty jest dostępna w pieniądzu? Standardowo dotacja pokrywa do 80% budżetu, a sprzęt, lokal i własna praca nie liczą się jako wkład.]
3. [Na co pójdą pieniądze? Proszę wymienić największe wydatki. Zakupu sprzętu i wynagrodzenia właściciela jednoosobowej firmy nie można sfinansować z dotacji.]

Odpowiedź w kilku zdaniach wystarczy. Wnioski są przyjmowane do 18 stycznia 2027 r., więc ocenę odeślemy od razu po odpowiedzi.

Pozdrawiam
Kapitałownia
```

Pytania zamienne: co dokładnie ma powstać do 31 grudnia 2027 r.; czy to nowa kolekcja czy uzupełnienie obecnej; czy gra ma już grywalny prototyp; czy jest potwierdzenie udziału w targach; jaką pomoc publiczną firma dostała w ostatnich 3 latach; jakim dorobkiem i partnerami można się wykazać.

## D. Uczciwa odmowa

Jeden powód z regulaminu, bez listy wszystkich wad projektu. Inna droga tylko wtedy, gdy jest w wiedza.md i stan naboru sprawdziłeś w `nabory.md`. Bez ceny.

Temat: Program [Gry wideo] 2027, ocena projektu

```
Dzień dobry,

Dziękujemy za opis projektu. Po sprawdzeniu regulaminu odradzamy składanie wniosku do programu [Gry wideo] i wolimy napisać to od razu, zamiast brać opłatę za wniosek bez szans.

Powód jest jeden. [Wybierz właściwy akapit.]

[Osoba bez firmy] Wniosek może złożyć tylko firma z CEIDG albo KRS, fundacja, stowarzyszenie albo samorządowa instytucja kultury. Osoba prywatna bez działalności nie jest uprawniona.

[Sprzęt] Z dotacji nie wolno finansować zakupu sprzętu ani oprogramowania na własność, niezależnie od wartości, a to główna część opisanego budżetu.

[Pełna produkcja] Program nie finansuje [pełnej produkcji gry / regularnej produkcji kolekcji / standardowej produkcji filmowej], a opisany projekt na tym polega.

[JDG] W jednoosobowej działalności właściciel nie może wypłacić sobie wynagrodzenia z dotacji, a w projekcie nie ma innych kosztów, na które dałoby się ją wydać.

[Wkład] Standardowo dotacja pokrywa do 80% budżetu, a pozostałe 20% to zalecany wkład w pieniądzu. O wyższy udział można wnioskować z uzasadnieniem, ale bez żadnego wkładu ryzyko odrzucenia oceniamy jako zbyt duże.

[Opcjonalnie] Jeśli [da się wydzielić z projektu grywalny prototyp do zrobienia w 2027 r. / w planach jest założenie firmy / organizacja ma projekt obywatelski], warto wrócić do rozmowy, bo wtedy pasuje [ten program / dotacja z urzędu pracy / SPLOT 2.0].

Pozdrawiam
Kapitałownia
```

## E. Po zgodzie na cenę: umowa, faktura, brief

Załączniki: umowa (.docx z `narzedzia/umowa.py --program mkidn`), faktura na część startową (wystawia właściciel, dane do przelewu są tylko na fakturze), instrukcja założenia konta SOP. Pytania wklejasz z `mkidn_brief_klienta.md`: blok wspólny i blok programu, bez pytań, na które klient już odpowiedział.

Temat: Wniosek do programu [Gry wideo] 2027, umowa, faktura i pytania do wniosku

```
Dziękujemy za decyzję. W załącznikach są umowa, faktura na część startową i instrukcja założenia konta w systemie SOP.

Co teraz, w tej kolejności.
1. Podpisana umowa wraca do nas mailem jako skan albo z podpisem elektronicznym.
2. Przelew części startowej według danych z faktury.
3. Konto w SOP na NIP [firmy / organizacji]. Link aktywacyjny działa tylko godzinę, więc rejestrację warto zrobić wtedy, gdy skrzynka jest pod ręką. Po aktywacji prosimy o login i hasło w odpowiedzi na tego maila. Wprowadzimy wniosek i złożymy go z Państwa konta po Państwa akceptacji, a po złożeniu hasło warto zmienić.
4. Odpowiedzi na pytania poniżej. Można pisać roboczo, w punktach, i dołączać to, co już istnieje (prezentacje, wyceny, poprzedni wniosek).

Pierwszą wersję wniosku oddajemy w 5 dni roboczych od wpłaty i kompletu odpowiedzi. [Jeśli przed 23.12] Komplet do [data] pozwala celować w złożenie do 4 stycznia 2027 r., czyli w termin, po którym operator odsyła informację o błędach formalnych.

PYTANIA DO WNIOSKU
[blok wspólny i blok programu z mkidn_brief_klienta.md]

Pozdrawiam
Kapitałownia
```

## F. Follow-up po 2 dniach bez odpowiedzi

Jeden, po 2 dniach od oferty A albo B. Drugi i ostatni po 5 dniach (lejek.md), z innym konkretem, najpóźniej 8 stycznia 2027 r. Powód pośpiechu tylko prawdziwy.

Temat: w tym samym wątku

```
Wracam do wniosku do programu [Gry wideo], bo czasu jest coraz mniej. Wnioski złożone do 4 stycznia 2027 r. dostają od operatora informację o błędach formalnych do poprawy, a pierwszą wersję przygotowujemy w 5 dni roboczych od kompletu danych.

Jeśli coś w ofercie budzi wątpliwości, proszę napisać co, odpowiemy konkretnie. Nowych klientów do tego naboru przyjmujemy do 8 stycznia 2027 r.

Pozdrawiam
Kapitałownia
```

Wersja druga i ostatnia.

```
Ostatni raz przypominam się w sprawie wniosku do programu [Gry wideo]. Zgłoszenia do tego naboru przyjmujemy do 8 stycznia 2027 r., później nie zdążymy przygotować wniosku rzetelnie.

Pozdrawiam
Kapitałownia
```

## G. Wersja 1 wniosku i instrukcja SOP

Dopiero po pełnej kontroli według `kontrola_wnioskow.md` i liście formalnej z `mkidn_szablon_wniosku.md`. Załączniki: wniosek (.docx w układzie pól SOP, gdy są znane), budżet, w Grach przy prototypie analiza marketingowa jako osobny plik, instrukcja wprowadzenia do SOP. Liczby w mailu muszą się zgadzać z wnioskiem.

Temat: Wniosek do programu [Gry wideo] 2027, wersja 1 do sprawdzenia

```
W załączniku jest pierwsza wersja wniosku „[nazwa zadania]”. Dotacja [kwota] zł, budżet całkowity [kwota] zł, wkład własny [kwota] zł, realizacja od [miesiąc] do [miesiąc] 2027 r.

Prosimy o trzy rzeczy.
1. Przeczytanie całości i poprawienie wszystkiego, co nie zgadza się z faktami. Każde zdanie o firmie i zespole musi być prawdziwe, bo operator może zażądać dokumentów.
2. Odpowiedzi na pytania poniżej. W tekście są oznaczone jako [DO POTWIERDZENIA].
3. Potwierdzenie wkładu własnego [kwota] zł i jego źródła.

PYTANIA
1. [...]
2. [...]

JAK WPROWADZIĆ WNIOSEK DO SOP
1. Logowanie na konto [firmy / organizacji] w systemie SOP, wybór programu [Gry wideo] i nowego wniosku.
2. Treść, budżet i załączniki wprowadzamy do SOP na Państwa koncie, dokładnie w wersji z załącznika.
3. Po wprowadzeniu wyślemy podgląd całego wniosku z SOP.
4. Prosimy o odpowiedź z akceptacją albo uwagami. Bez Państwa akceptacji niczego nie wysyłamy.
5. Po akceptacji składamy wniosek z Państwa konta i przesyłamy potwierdzenie ze statusem „Wysłany” oraz numerem wniosku.
6. Po złożeniu prosimy o zmianę hasła do konta.

[Jeśli realne] Wysyłka do 4 stycznia 2027 r. oznacza, że operator odeśle informację o błędach formalnych i będzie czas na poprawki. Ostateczny termin to 18 stycznia 2027 r., a system wyłącza składanie o północy.

Pozdrawiam
Kapitałownia
```

## H. Oferta łączona SPLOT 2.0 i program Ministra dla dotychczasowego klienta NGO

Tylko dla organizacji, która jest już naszym klientem albo dostała od nas ofertę SPLOT. Wysyłka wyłącznie po zgodzie właściciela. Dopasowanie klientów do programów jest w `analizy/2026-12-16_mkidn_dopasowanie_klientow.md`. Zanim zaproponujesz program Ministra, czytasz jego specyfikację i sprawdzasz, czy organizacja ma realne zadanie kulturalne i jaki wkład w pieniądzu (20% to poziom zalecany, nie warunek). Każda usługa ma cenę podaną osobno (review 9.12.2026). Organizacja, która dostała wcześniej cenę SPLOT 850 + 1050, zostaje przy niej (wiedza.md). Termin SPLOT sprawdzasz w `nabory.md`.

Temat: Dwa nabory dla [nazwa organizacji], SPLOT 2.0 i program Ministra Kultury [nazwa]

```
Dzień dobry,

Poza SPLOT 2.0 jest teraz otwarty drugi nabór, który pasuje do [nazwa organizacji]. To program Ministra Kultury [nazwa programu], z dotacją [od–do ze specyfikacji] na [rodzaj zadań]. Możemy przygotować oba wnioski, każdy na inne działania.

SPLOT 2.0
Grant bez wkładu własnego na projekt obywatelski. Wnioski są przyjmowane do [termin z nabory.md]. Wniosek wprowadzamy do generatora i składamy za organizację.
Koszt to 2450 zł, płatne w dwóch częściach. 1100 zł na start, a 1350 zł dopiero po przyznaniu grantu. Jeśli grant nie zostanie przyznany, druga część nie jest pobierana.

PROGRAM MINISTRA KULTURY [NAZWA]
Dotacja na [zadanie kulturalne organizacji]. Wnioski są przyjmowane w systemie SOP do 18 stycznia 2027 r. Wniosek przygotowujemy w całości i prowadzimy przez wprowadzenie do SOP, a wysyła go organizacja ze swojego konta.
Na start 1500 zł netto za przygotowanie całego wniosku z budżetem. Resztę, czyli 2,5% netto przyznanej dotacji, płacą Państwo dopiero po podpisaniu umowy z operatorem. Jeśli dotacja nie zostanie przyznana, nic więcej Państwo nie płacą.

DWA ZASTRZEŻENIA
Po pierwsze, ten sam wydatek nie może być sfinansowany z obu źródeł. Dlatego każdy wniosek obejmie inne działania i inny budżet, a podział zaproponujemy sami.
Po drugie, w programie Ministra liczy się wkład własny. Standardowo dotacja pokrywa do 80% budżetu, a zalecany wkład w pieniądzu to 20%. Przy dotacji [kwota] zł to [kwota] zł. O wyższy udział dotacji można wnioskować z uzasadnieniem. Praca wolontariuszy i wkład rzeczowy się nie liczą. SPLOT 2.0 wkładu nie wymaga.

Jeśli zostaną przyznane oba wsparcia, razem to 2450 zł za SPLOT oraz 1500 zł netto i 2,5% netto dotacji ministra. Jeśli żadne, 1100 zł i 1500 zł netto. Koszt przygotowania wniosku do programu Ministra pokrywa się z własnych środków, bo nie jest kosztem kwalifikowanym dotacji.

Proszę o odpowiedź, czy przygotować oba wnioski, jeden z nich, czy na razie żaden.

Pozdrawiam
Kapitałownia
```
