# Narzędzia dla Kapitałowni: jeden przegląd (stan na 15.12.2026)

Tylko research. Nic nie zainstalowano, żadnego konta nie połączono, w repo nic nie zmieniono.

## Co robisz (właściciel)

1. Przeczytaj sekcję „Dodaj teraz” (5 pozycji, razem ok. 15 minut bez punktu 5).
2. Zrób punkty 1–3 w przeglądarce na claude.ai (nie w aplikacji na telefonie, tam dodawanie konektorów jest w becie).
3. Odpisz „tak” na punkt 4, resztę zrobi Claude.
4. Zdecyduj o poczcie (punkt 5) przed 1.01.2027.

## Co jest podłączone dziś (sprawdzone w tej sesji)

- Konektory claude.ai: Gmail, Shopify, Claude Docs, Swoop (odrzucony, ale nadal podłączony razem z 3 skillami).
- Z repo: `meta-inbox` (Messenger, komentarze, posty strony).
- Środowisko „Default”: sieć bez ograniczeń, sekret sieciowy tylko dla `api.apify.com`, zmienne `META_PAGE_ACCESS_TOKEN`, `META_PAGE_ID`, `STRIPE_SECRET_KEY`.
- Wtyczki z katalogu claude.ai: żadna nie jest włączona.
- Nie ma: Google Calendar, Google Drive, Canva, Notion, Todoist, reklam Meta, Google Ads, Gemini.
- Skille w repo (17): ads, ai-seo, citation-grounding-pl, cold-email, humanizer-pl, i-have-adhd, impeccable, kapitalownia-asystent, kapitalownia-marketing, lead-magnets, marko-pl-content, offers, programmatic-seo, referrals, rodo-dsar-pl, seo-audit, web-design-guidelines.

Uwaga: narzędzi rejestru konektorów (SearchMcpRegistry, ListConnectors) w tej sesji nie było. Przeszukałem katalog wtyczek (SearchPlugins) i skille (SearchSkills, ListSkills). Nazwy konektorów spoza katalogu wtyczek (Google Calendar, Google Drive, Todoist) znam z claude.com, nie z rejestru.

## Tabela: prośba, stan, narzędzie

| # | Prośba | Stan dziś | Najlepsze narzędzie | Koszt | Ty (kroki, minuty) | Claude | Ryzyko |
|---|---|---|---|---|---|---|---|
| 1 | X bez Chrome'a | działa | Apify `altimis~scweet`, token jako sekret sieciowy | do 5 USD/mies. (plan FREE) | 0 | radar 2 razy w tygodniu | brak danych klientów; Swoop nadal podłączony, do odłączenia |
| 2 | Reklamy Meta z Claude | brak | oficjalny konektor Meta `https://mcp.facebook.com/ads` | 0 zł od Meta (otwarta beta) | 6 kroków, 5 min | raporty, kampanie tworzone jako wstrzymane, zmiany po Twojej zgodzie | dostęp do konta reklam, czyli do pieniędzy; beta, nie każde konto ma dostęp |
| 3 | Google Ads (FEnIKS, wyszukiwarka) | częściowo | bez konektora: Claude pisze kampanię do importu albo klika ją w sesji z Chrome | 0 zł | 0–2 kroki | słowa kluczowe, reklamy, wykluczenia, plik do Google Ads Editor | brak; konektory zewnętrzne dostają dostęp do konta reklam |
| 4 | Gemini: druga para oczu i grafiki | brak (nie ma klucza) | klucz z AI Studio jako sekret sieciowy, `narzedzia/gemini.py` już jest | 0 zł (modele Flash) albo kredyt 10 USD/mies. z AI Pro po wpłacie 5 USD | 6 kroków, 5–10 min | sprawdza każdy wniosek przez Gemini i weryfikuje jego uwagi | teksty idą do Google (skrypt usuwa maile, telefony, PESEL, nazwisk nie usuwa) |
| 5 | Prompty graficzne | raport gotowy, nic nie wdrożone | własny skill `grafika-gemini` (poradnik Google NB3 + banana-claude, MIT) | 0 zł | 1 słowo „tak” | buduje skill | brak |
| 6 | Skille marketingowe | w większości są | dołożyć tylko wybrane z `Jakeschincariol/instagram-agent-skill` (MIT) | 0 zł | 1 słowo „tak” | przegląd kodu i kopia 3–4 skilli dla agenta marketingu | cudzy kod, czytam przed skopiowaniem |
| 7 | Trendy do sklepu | częściowo (jest Shopify i Apify) | aktorzy Apify na tym samym tokenie | w limicie 5 USD/mies. | 0 | cotygodniowy raport trendów | brak danych klientów |
| 8 | Przypomnienia | działa, ale kruche | konektor Google Calendar | 0 zł | 3 kroki, 2 min | wpisuje terminy z alertami do kalendarza | dostęp do kalendarza konta |
| 9 | Zadania między dwoma kontami | działa ręcznie (plik w repo) | zostać przy repo, dodać hook SessionStart | 0 zł | 1 słowo „tak” | hook czyta plik zadań na starcie każdej sesji | brak |
| 10 | Cold mailing z nowej domeny | brak (domena jeszcze nieaktywna) | ręczne rozgrzewanie według planu z repo; płatne dopiero później | 0 zł albo ok. 19–47 USD/mies. | DNS w home.pl, ok. 10 min po aktywacji | rekordy SPF, DKIM, DMARC, plan rozgrzewania, `sprawdz_mx.py` | art. 398 PKE; narzędzia rozgrzewające dostają hasło do skrzynki |
| 11 | Gmail „Wyślij jako” (koniec 01.2027) | pilne, brak decyzji | Google Workspace Business Starter dla kapitalownia.pl | ok. 22–38 zł/mies. za 1 konto (do potwierdzenia przy zakupie) | ok. 30–40 min, raz | rekordy DNS, kolejność kroków, test formularza | przeniesienie poczty; błąd w MX zatrzymuje pocztę |
| 12 | Głosówki, KRS/CEIDG | działa | jest w repo | 0 zł | 0 | bez zmian | brak |

## Szczegóły weryfikacji

### 2. Reklamy Meta
- Serwer istnieje. Dokumentacja Meta dla deweloperów (Ads MCP Server, Get started i Overview) podaje adres `https://mcp.facebook.com/ads`, serwer hostowany przez Meta.
- Zakres według Meta: raporty, tworzenie i edycja kampanii, zestawów i reklam, katalogi, jakość sygnałów (piksel), testy A/B, dziennik zmian, pomoc.
- Logowanie: Facebook Login for Business, przy logowaniu wybierasz portfolio firmowe i konta reklam. Własna aplikacja Meta nie jest wymagana („Owning a Meta app is not a prerequisite”).
- Uprawnienia: minimum `ads_mcp_management` plus `ads_read` albo `ads_management`. Opcjonalnie `catalog_management`, `business_management`, `pages_show_list`, `instagram_basic`.
- Źródła trzecie (Jon Loomer, 5.05.2026): 29 narzędzi, nowe kampanie powstają jako wstrzymane, otwarta beta, nie każdy reklamodawca ma dostęp. Tego Meta w dokumentacji deweloperskiej nie potwierdza wprost.
- Dokumentacja Meta opisuje Claude Code i ChatGPT, a nie własny konektor w claude.ai. Dodawanie przez Customize > Connectors opisują tylko strony trzecie.
- Czy konektor pojawi się w sesji w chmurze: konektory z claude.ai (Gmail, Shopify, Swoop) są w tej sesji widoczne, więc własny też powinien. Dla tego konkretnego nie sprawdziłem, bo wymaga Twojego logowania. Konektory wczytują się przy starcie sesji, więc potrzebna nowa sesja.
- Konektor jest na koncie claude.ai, na którym go dodasz. Dodaj na koncie, gdzie pracuje sesja od reklam.
- Alternatywy z katalogu wtyczek (nie polecam, pośrednik dostaje dostęp do konta reklam): „Meta Ads Audit & Management by HYPD for Facebook & Instagram Ads” (społeczność), „AdWhispr Ads & Marketing Agent” (partner), „Windsor.ai Ads and Marketing Data” (partner), „Supermetrics Ads & Marketing Analytics” (partner, płatny), „Hyper Marketing” (społeczność), „AdCopilot for Meta Ads” (sam pisze, że nie ma jeszcze dostępu do API Meta).

### 3. Google Ads
- Oficjalny serwer Google (`googleads/google-ads-mcp`, dokumentacja developers.google.com) nie tworzy i nie zmienia kampanii, grup, reklam, budżetów ani stawek. Czyta dane, tworzy zasoby i etykiety.
- Nie ma adresu hostowanego przez Google. Trzeba go samemu postawić w Cloud Run albo lokalnie, mieć projekt Google Cloud i wystąpić o dostęp produkcyjny. Token dewelopera wycofano 9.09.2026.
- Wniosek: dla jednej kampanii na FEnIKS to za dużo pracy. Szybciej: Claude przygotowuje kampanię (skill `ads` jest w repo), a wgrywa ją sesja z Chrome albo Ty przez import w Google Ads Editor.
- Konektory z katalogu, które deklarują tworzenie kampanii Google: „AdCopilot for Google Ads, Google Analytics, Google Search Console & Google Tag Manager” (społeczność, ceny nie znalazłem), „AdWhispr Ads & Marketing Agent” (partner, „freemium” według jednego katalogu, niepotwierdzone), „AdvisorPPC” (zarządzanie tylko w płatnych planach), „Ryze AI Marketing Skills” (Google Ads i GA4). Tylko odczyt: „Adspirer Marketing Analytics”. Żadnego nie testowałem.

### 4. Gemini
- Sama subskrypcja Google AI Pro nie daje limitów w API. Daje 10 USD kredytu Google Cloud miesięcznie (Ultra 40 albo 100 USD), ważne 12 miesięcy. Warunek: konto rozliczeniowe z przedpłatą i wpłata co najmniej 5 USD, saldo musi być powyżej 0. Kredyt dostaje tylko główny subskrybent na koncie @gmail.com, nie konto Workspace (strona „Korzystanie z subskrypcji z AI od Google w AI Studio”).
- Cennik (aistudio.google.com/docs/pricing): `gemini-4-neon` bez darmowego limitu, 3 USD za 1 mln tokenów wejścia i 15 USD wyjścia. `gemini-3.8-flash` i `gemini-3.6-flash` mają darmowy limit. Obraz `gemini-nano-banana-3` tylko płatnie: 0,0336 USD (1K), 0,0504 USD (2K).
- `narzedzia/gemini.py` ma domyślnie `gemini-4-neon` i sam przechodzi na modele Flash, więc z darmowym kluczem zadziała na Flash. Do Neon i do grafik potrzebny klucz płatny (kredyt z AI Pro).
- Szacunek: sprawdzenie wniosku z regulaminem (ok. 30 tys. tokenów) na Neon to ok. 0,10–0,15 USD. 10 USD kredytu to ok. 70–100 sprawdzeń albo ok. 300 grafik 1K miesięcznie.
- Dane: aktualne warunki Gemini API mówią, że dla EOG, Szwajcarii i UK zasady płatnej usługi („How Google uses Your Data”) obowiązują we wszystkich usługach, czyli treści z darmowego limitu nie służą do ulepszania produktów. Google może je krótko logować pod kątem nadużyć.
- Host `generativelanguage.googleapis.com` jest z tej sesji osiągalny (odpowiedź 403 bez klucza).
- Oficjalnego konektora ani serwera MCP Gemini w katalogu nie znalazłem. Nie jest potrzebny, skrypt w repo wystarcza.
- Subskrypcji AI Pro nie wolno podpinać pod cudze narzędzia przez logowanie (FAQ Gemini CLI i forum Google: naruszenie warunków, ryzyko automatycznej blokady konta). Jedyna wspierana droga to klucz API.
- Radar z 14.12 radził zakładać klucz na innym koncie Google niż kapitalownia@gmail.com (ryzyko blokady razem z Gmailem). Kredyt 10 USD jest jednak przypisany do konta z subskrypcją. Darmowy klucz można założyć na dowolnym koncie.

### 5. Prompty graficzne
- Rekomendacja z raportu zostaje: własny skill `grafika-gemini`, 0 zł, bez klucza.
- Nowość z katalogu wtyczek: „Image Prompt Engineer: detailed AI image prompts” (Steven Smith, społeczność, dodana 10.12.2026, pisze prompty do wklejenia w aplikację Gemini, bez klucza) oraz „image-generation” (Ahmed Raza, ten sam skill co w raporcie). To gotowce na jedno kliknięcie, ale ogólne, bez naszej czarnej listy motywów. Treści nie czytałem.

### 6. Skille marketingowe
- Duplikaty, których nie dodawać: „Cold Email, LinkedIn Outreach & Deliverability” (mamy `cold-email`), „Marketing” od Anthropic (mamy seo-audit i własne), Unslop i podobne (mamy `impeccable`, dotyczą stron, nie postów).
- Warte dołożenia: `Jakeschincariol/instagram-agent-skill`, MIT, 13,3 tys. gwiazdek, 13 skilli, bez kluczy i bez sieci. Repo ma tylko 2 commity, więc przed kopią trzeba przeczytać kod. Dla agenta marketingu przydatne `/ig-reel`, `/ig-carousel`, `/ig-viral`, `/ig-audit`.
- „Social Media Skills” (106 skilli, społeczność) ma m.in. `facebook-groups`, `social-selling-and-dm`, `hook-writer`. Całość zapcha kontekst, więc najwyżej podpatrzeć 2–3.
- „Canva” (partner, canva-sdks) z konektorem i skillami do postów na Instagram: sensowne tylko, jeśli masz konto Canva i chcesz szablonów. Dziś grafiki robimy w HTML i Remotion.
- find-skills, grill-me, superpowers: licencji i stanu nie sprawdziłem (GitHub API do obcych repo jest w tej sesji zablokowane). Są dla programistów, nam niepotrzebne.

### 7. Trendy do sklepu
Aktorzy znalezieni w sklepie Apify (wszyscy w modelu płatności za zdarzenie, dokładnej ceny API nie zwróciło, sprawdzić na stronie aktora przed pierwszym uruchomieniem):
- `apify~google-trends-scraper` (oficjalny Apify, 23,7 tys. użytkowników)
- `clockworks~tiktok-trends-scraper` (3,9 tys.), `data_xplorer~tiktok-trends` (3,1 tys.)
- `lergassy~tiktok-shop-top-products-scraper` (1,5 tys.)
- `junglee~amazon-bestsellers` (7 tys.)
- `memo23~allegro-scraper` (688), `e-commerce~allegro-fast-product-scraper` (749)
- `piotrv1001~aliexpress-product-details-scraper` (10,9 tys.)
Jedna ze stron aktorów ostrzega, że TikTok wyłączył część punktów Creative Center, więc wyniki bywają puste. Darmowo i ręcznie: trends.google.com oraz TikTok Creative Center. Konektor Shopify ma narzędzie do szukania produktów od dostawców (`search-collective-product-candidates`). Konektora Allegro w katalogu nie ma.

### 8. Przypomnienia
- Dziś 13 zaplanowanych zadań wysyła powiadomienia przez jedną sesję na drugim koncie (tę, która 13.12 doszła do limitu). Gdy sesja stanie, przypomnienia też.
- Kalendarz Google działa niezależnie od Claude: Claude raz wpisuje termin z alertem, telefon przypomina sam.
- Dodatkowo, bez Twoich kroków: zadania uruchamiane w świeżej sesji mogą mieć powiadomienie push o wyniku. To odciąża główną sesję.
- Todoist ma konektor w katalogu claude.com. Nie polecam drugiego miejsca z zadaniami.
- Wtyczka „pushnotifime - human in the loop” (społeczność) wymaga osobnej aplikacji i konta. Niepotrzebna.

### 9. Zadania między kontami
- Wiadomości między sesjami działają tylko w obrębie jednego konta, więc między dwoma kontami zostaje wspólne repo.
- Basic Memory: licencja AGPL-3.0, ok. 4,9 tys. gwiazdek. Chmura od 19 USD/mies. (strona projektu; inne źródło podaje 15 USD), jest w katalogu konektorów jako „Basic Memory Cloud”, adres `https://cloud.basicmemory.com/mcp`. Wersja lokalna jest darmowa, ale w sesjach w chmurze nie ma wspólnego dysku. Wniosek: płacić 19 USD za to, co robi git, nie warto, a dane klientów trafiłyby do kolejnej firmy.
- Lepsze i darmowe: hook SessionStart, który sam robi `git fetch` gałęzi `koordynacja` i pokazuje `ZADANIA_DLA_SESJI_CHROME.md`. Każda sesja widzi zadania bez Twojego przypominania.
- W katalogu są też „Cobrain – Shared memory for all your AIs” i „handoff” (społeczność). Nie rozwiązują dwóch kont lepiej niż repo.

### 10. Cold mailing
- Domena `kapitalownia-dotacje.pl` w chwili sprawdzenia nie ma żadnych rekordów (MX, TXT, DMARC puste). Zadanie sprawdzające jest ustawione na 15.12.
- Prawdziwie darmowego rozgrzewania nie potwierdziłem. TrulyInbox jest opisywany jako darmowy, limitów nie sprawdziłem. Ceny z porównań (sprzedawcy, rozbieżne): Warmup Inbox ok. 19 USD za skrzynkę, MailReach ok. 19,5–25 USD za skrzynkę, Smartlead 39 USD, Instantly 47 USD (37,6 USD rocznie), Warmy od 49 USD.
- Czy te narzędzia działają ze skrzynką home.pl (IMAP i SMTP `post.pl`, porty 993 i 587): nie potwierdziłem. Limitu wysyłki home.pl nie znalazłem w oficjalnym źródle.
- Weryfikacja adresów za darmo: ZeroBounce 100 kredytów miesięcznie, Hunter ok. 100 sprawdzeń, Verifalia 25 dziennie, SendPulse 100. Na listę 3 tys. adresów to za mało. W repo jest `sprawdz_mx.py` (martwe domeny). W katalogu wtyczek jest „ClearBounce Email Verification” (społeczność, ceny nie znam).
- Rekomendacja: pierwsze 4 tygodnie rozgrzewać ręcznie według planu z `cold_mailing_analiza.md` (0 zł). Płatne rozgrzewanie dopiero, gdy kampania styczniowa pokaże odpowiedzi powyżej 1%.

### 11. Gmail „Wyślij jako”

**NIEAKTUALNE, 31.12.2026: Google zostawia „Wyślij jako”, znika tylko POP i Gmailify. Workspace nie jest do tego potrzebny.**
- Potwierdzone na support.google.com/mail/answer/17101213: od stycznia 2027 znika „Wyślij jako” dla kont spoza Google, Gmailify i pobieranie POP. Zostaje „Wyślij jako” dla adresów Gmail i Google Workspace oraz obce konta w aplikacji Gmail na telefonie.
- Poczta hostingu z własnym konektorem IMAP/SMTP w chmurze nie zadziała: z tej sesji porty 993, 587 i 465 do `post.pl` są zablokowane (sprawdzone, „Connection refused”). Zostałaby poczta home.pl przez Chrome, czyli wolno i ręcznie.
- Google Workspace Business Starter: konektor Gmail działa dalej, tyle że na koncie kontakt@kapitalownia.pl. Cena na polskiej stronie Google jest podawana niespójnie (22,05, 31,50 i 37,80 zł za użytkownika miesięcznie), w dokumentacji 7 USD rocznie albo 8,40 USD elastycznie. 14 dni próbnych.
- Uwaga techniczna: formularz na stronie wysyła pocztę przez PHP z serwera home.pl (README). Po zmianie MX na Google w SPF musi zostać `a`, do tego dochodzi `include:_spf.google.com`, inaczej zgłoszenia z formularza trafią do spamu.
- Wyjście awaryjne bez kosztów: dodać skrzynkę home.pl w aplikacji Gmail na telefonie. Ty wyślesz jako kontakt@, ale Claude już nie zrobi wersji roboczych z tego adresu.

## Dodaj teraz (kolejność: największa korzyść przy najmniejszym wysiłku)

### 1. Konektor reklam Meta (5 minut)
1. Otwórz w przeglądarce https://claude.ai/customize/connectors na koncie, na którym pracuje sesja od reklam.
2. Kliknij „+” (albo „Add”), potem „Add custom connector” („Custom” > „Web”).
3. Nazwa: `Meta Ads`. Adres: `https://mcp.facebook.com/ads`. Pola OAuth Client ID i Secret zostaw puste. Kliknij „Add”.
4. Kliknij „Connect” i zaloguj się na Facebooku.
5. W oknie Meta zaznacz tylko portfolio i konto reklam Kapitałowni. Zatwierdź.
6. Otwórz nową sesję Claude Code i napisz „sprawdź konektor Meta Ads”.
Jeśli Meta pokaże, że konto nie ma dostępu, to ograniczenie bety. Wtedy zostaje Ads Manager przez Chrome.
Zasada dla Claude: raporty i szkice kampanii sam, każda zmiana budżetu i włączenie kampanii po Twoim „tak” (operacja na pieniądzach).

### 2. Klucz Gemini (5–10 minut)
Wariant szybki, 0 zł (weryfikacja tekstów na modelach Flash):
1. Otwórz https://aistudio.google.com/apikey i zaloguj się kontem Google.
2. Kliknij „Create API key” i skopiuj klucz.
3. W claude.ai/code otwórz menu środowiska w pasku tytułu sesji, kliknij „Edit”.
4. W sekcji „Network secrets” dodaj: host `generativelanguage.googleapis.com`, nagłówek `x-goog-api-key`, wartość: wklejony klucz. Zapisz.
5. Otwórz nową sesję i napisz „test Gemini”.
Klucza nie wklejaj do czatu.
Wariant pełny (Neon i grafiki, kredyt 10 USD miesięcznie z AI Pro): przed krokiem 2 w AI Studio kliknij „Claim monthly credits”, „Set up billing”, wpłać 5 USD, „Redeem”, potem „Select key”. To wpłata, więc Twoja decyzja.

### 3. Kalendarz Google do przypomnień (2 minuty)
1. Otwórz https://claude.ai/customize/connectors.
2. Kliknij „+”, wyszukaj „Google Calendar”, kliknij „Connect”.
3. Wybierz konto Google, którego kalendarz masz w telefonie, i zatwierdź.
Potem Claude wpisze terminy (NIW 16.12, SPLOT 18, 22 i 28.12, FEnIKS 5 i 7.01) z alertami.

### 4. Jedno „tak” na cztery rzeczy bez Twojej pracy (0 minut)
Claude zrobi sam, na gałęzi roboczej, bez scalania do `main`:
1. Skill `grafika-gemini` według raportu o promptach.
2. Hook SessionStart, który na starcie każdej sesji pokazuje zadania z gałęzi `koordynacja`.
3. Kopia 3–4 skilli Instagrama (MIT) dla agenta marketingu, po przeczytaniu kodu.
4. Cotygodniowy raport trendów produktowych z Apify w limicie 5 USD.

### 5. Poczta kontakt@ przed 1.01.2027 (30–40 minut, decyzja)
1. Wejdź na https://workspace.google.com/intl/pl/pricing i wybierz Business Starter (14 dni próbnych).
2. Podaj domenę `kapitalownia.pl` i utwórz użytkownika `kontakt`.
3. Napisz Claude „Workspace założony”. Dostaniesz gotowe rekordy do wklejenia w panelu home.pl (weryfikacja TXT, MX, SPF z `a` i Google, DKIM) w kolejności, która nie przerwie poczty.
4. Po zmianie MX odłącz i podłącz konektor Gmail na nowym koncie (claude.ai/customize/connectors).
5. Claude wyśle testowe zgłoszenie z formularza i sprawdzi nagłówki.

## Czego nie znalazłem albo się nie da

- Rejestru konektorów nie mogłem przeszukać (brak narzędzi SearchMcpRegistry i ListConnectors w tej sesji). Dokładnych nazw konektorów Google Calendar, Google Drive i Todoist z rejestru nie mam.
- KSeF, Fakturownia, Allegro: w katalogu wtyczek nic.
- Gemini: brak oficjalnego konektora. Subskrypcji AI Pro nie da się użyć w Claude inaczej niż przez klucz API.
- Google Ads: brak oficjalnego sposobu na tworzenie kampanii przez MCP.
- Meta: listy 29 narzędzi, limitów i informacji o becie nie ma w dokumentacji deweloperskiej, którą przeczytałem. Pochodzą ze stron trzecich. Strony pomocy Meta dla firm nie udało się otworzyć.
- Cold mailing: nie ma potwierdzonego darmowego rozgrzewania. Limit wysyłki home.pl nieznany.
- Poczta przez IMAP i SMTP z sesji w chmurze: zablokowane porty.
- Ceny konektorów reklamowych z katalogu (AdCopilot, AdWhispr, HYPD) i dokładne ceny aktorów Apify: nie ustaliłem.
- GitHub API do obcych repozytoriów jest zablokowane, więc licencje i daty sprawdziłem tylko dla basic-memory i instagram-agent-skill (ze stron GitHub).
- Cena Workspace w złotych: trzy różne kwoty na stronach Google, pewna będzie dopiero w koszyku.

## Czego nie warto dodawać

- Swoop: płatny, odrzucony, a nadal podłączony (ok. 18 narzędzi i 3 skille w każdej sesji). Warto odłączyć w claude.ai/customize/connectors.
- Pośrednicy reklamowi (Ryze, Windsor, Supermetrics, Hyper, HYPD): kolejna firma z dostępem do konta reklam, a Meta ma własny darmowy konektor.
- Oficjalny Google Ads MCP: wymaga własnego serwera i nie tworzy kampanii.
- Basic Memory Cloud, Cobrain, Notion jako pamięć: płatne albo zbędne, repo robi to samo.
- find-skills: sam instaluje cudzy kod.
- Zestawy po 50–100 skilli (Social Media Skills, marketing-engineering-skills): zapychają kontekst, a sesje już dochodzą do limitu.
- banana-claude jako wtyczka: płatne API za każdy obraz. Wystarczy jego plik z zasadami.
- Todoist i pushnotifime: drugie miejsce z zadaniami i kolejna aplikacja.
- Płatne rozgrzewanie skrzynki przed pierwszą kampanią z nowej domeny.

## Przy okazji (do decyzji)

- W środowisku jest zmienna `STRIPE_SECRET_KEY`, choć Stripe nie jest używany. Każda sesja i każde polecenie może ją odczytać. Warto usunąć w ustawieniach środowiska.
- Wszystkie zaplanowane zadania (3 obchody skrzynki, poranna lista, radar, przypomnienia) trafiają do sesji na drugim koncie, a CLAUDE.md wskazuje jako główną sesję na pierwszym koncie.

## Źródła

- Meta: https://developers.facebook.com/documentation/ads-commerce/ads-ai-connectors/ads-mcp-server/ads-mcp-server-get-started , https://developers.facebook.com/documentation/ads-commerce/ads-ai-connectors/ads-mcp-server/ads-mcp-server-overview , https://www.jonloomer.com/meta-ads-ai-connectors-claude/
- Google Ads: https://developers.google.com/google-ads/api/docs/developer-toolkit/mcp-server
- Gemini: https://aistudio.google.com/docs/google-ai-plans?hl=pl , https://aistudio.google.com/docs/pricing , https://aistudio.google.com/docs/terms
- Gmail: https://support.google.com/mail/answer/17101213
- Konektory Claude: https://support.claude.com/en/articles/11724452-use-the-connectors-directory-to-extend-claude-s-capabilities , https://claude.com/marketplace/connectors/todoist
- Basic Memory: https://github.com/basicmachines-co/basic-memory , https://docs.basicmemory.com/guides/cloud
- Instagram: https://github.com/Jakeschincariol/instagram-agent-skill
- Workspace: https://workspace.google.com/intl/pl/pricing
- Apify: https://api.apify.com/v2/store (zapytania 15.12.2026)
- Rozgrzewanie i weryfikacja (porównania sprzedawców): https://www.instantly.ai/blog/email-warmup-tools/ , https://www.smartlead.ai/blog/email-warmup-service-cost , https://www.zerobounce.net/pricing , https://verifalia.com/pricing
