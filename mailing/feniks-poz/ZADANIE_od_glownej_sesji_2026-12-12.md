# Zadanie od głównej sesji (12.12.2026, polecenie właściciela)

Właściciel zdecydował, że mailing FEnIKS POZ prowadzi dalej ta sesja (nie główna). FEnIKS to teraz priorytet, III nabór NFZ kończy się 7.01.2027.

## Co robić
1. Wznowić wysyłkę z kolejki B (feniks-poz-2027-kolejka-b-rpwdl.json, 261 adresów) i wariantu B (feniks-poz-2027-wariant-b.json, 79 adresów), z pominięciem już wysłanych i listy osób, które odmówiły.
2. Tempo bezpieczne dla domeny: 30 do 40 maili dziennie z kontakt@kapitalownia.pl. 10.12 Gmail zwrócił 421-4.7.28 (ograniczenie przy masowej wysyłce w ukrytej kopii), więc:
   - każdy mail do jednej placówki, w polu Do, bez ukrytej kopii,
   - w treści nazwa placówki i gmina,
   - bez paczek wysyłanych naraz, rozłożone w ciągu dnia.
3. Po każdej wysyłce oznaczać wysłane w tych samych plikach JSON i pushować na tę gałąź, żeby nikt nie wysłał drugi raz.
4. Odpowiedzi przychodni (zainteresowanie, pytania) zgłaszać w raporcie. Odpowiedzi do klientów pisze główna sesja według CLAUDE.md, a odmowy dopisywać do listy „nie piszemy”.

## Cel strony i ceny
Link w mailach i stopce: kapitalownia.pl/feniks-poz/ (formularz zgłoszenia, źródło feniks-poz). Cena FEnIKS (właściciel 10.12): 2600 zł netto na start, 3% netto grantu po podpisaniu umowy z NFZ, gwarancja ponownego wniosku w kolejnym naborze, rozliczenie 2% netto osobno. Ceny w mailach do przychodni nie podajemy.
