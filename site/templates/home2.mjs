// Strona główna, wersja „arkusz” (redesign 12.2026). Treść jest tutaj, a nie w index.md,
// bo układ sekcji różni się od bloków Markdown. Dane naborów i opinii pochodzą z plików JSON.
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const strzalka = '<svg class="ar" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const miesiace = ['stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca', 'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia'];
const dataPl = d => { const [r, m, dd] = d.split('-').map(Number); return `${dd} ${miesiace[m - 1]} ${r}`; };
const dla = { ngo: 'organizacje', firma: 'firmy', start: 'osoby zakładające firmę', poz: 'przychodnie POZ', rolnik: 'gospodarstwa', jst: 'samorządy' };

// Najbliższe terminy: tylko nabory sprawdzone ręcznie w regulaminach, trwające, co najmniej 2 dni do końca
function terminy(nb, dzis, ile = 5) {
  if (!nb) return [];
  const dni = d => Math.round((new Date(d) - new Date(dzis)) / 864e5);
  const ok = n => n.status === 'trwajacy' && n.do && dni(n.do) >= 2;
  const nasze = nb.aktywne.filter(n => ok(n) && n.zrodloId === 'reczne');
  const inne = nb.aktywne.filter(n => ok(n) && n.zrodloId !== 'reczne' && ['start', 'kfs'].includes(n.rodzaj)).sort((a, b) => a.do.localeCompare(b.do));
  return [...nasze, ...inne.slice(0, Math.max(0, ile - nasze.length))]
    .sort((a, b) => a.do.localeCompare(b.do)).slice(0, ile)
    .map(n => ({ ...n, dni: dni(n.do), krotko: n.zrodloId === 'reczne' ? n.tytul.split(/,| \(/)[0] : `${n.rodzaj === 'kfs' ? 'Krajowy Fundusz Szkoleniowy' : 'Dotacja na założenie firmy'}${n.instytucja ? ', ' + n.instytucja : ''}` }));
}

const ledger = (lista, cls = '') => lista.length ? `<table class="ledger${cls}">
  <caption class="vh">Najbliższe terminy naborów</caption>
  <thead><tr><th scope="col">Nabór</th><th scope="col" class="ledger__dla">Dla kogo</th><th scope="col" class="ledger__kw">Kwota</th><th scope="col" class="ledger__t">Termin</th></tr></thead>
  <tbody>${lista.map(n => `<tr>
    <th scope="row"><a href="/nabory/${esc(n.slug)}/">${esc(n.krotko)}</a></th>
    <td class="ledger__dla">${esc((n.adresaci || []).map(a => dla[a] || a).join(', '))}</td>
    <td class="ledger__kw">${esc(n.kwota || '')}</td>
    <td class="ledger__t"><span class="ledger__data">${dataPl(n.do)}</span><span class="ledger__dni">${n.dni === 1 ? 'został 1 dzień' : `zostało ${n.dni} dni`}</span></td>
  </tr>`).join('')}</tbody></table>` : '';

const zakres = `<aside class="arkusz" aria-label="Zakres opracowania, przykład">
  <p class="arkusz__nag">Zakres opracowania</p>
  <p class="arkusz__pod">Wniosek o dotację na start firmy z biznesplanem</p>
  <ol class="arkusz__lista">
    <li><span>Sprawdzenie warunków naboru w regulaminie urzędu</span></li>
    <li><span>Opis przedsięwzięcia i uzasadnienie wydatków</span></li>
    <li><span>Analiza rynku i konkurencji w powiecie</span></li>
    <li><span>Specyfikacja zakupów z harmonogramem</span></li>
    <li><span>Prognoza przychodów i kosztów na 12 miesięcy</span></li>
    <li><span>Wniosek na formularzu instytucji</span></li>
    <li><span>Lista załączników i instrukcja złożenia</span></li>
  </ol>
  <p class="arkusz__stopka">Przed wysłaniem sprawdzamy zgodność z regulaminem, spójność kwot i komplet załączników.</p>
</aside>`;

const weryfikacja = site => `<p class="hero2__dane">Kapitałownia, NIP ${esc(site.firma?.nip || '')}. Dane firmy sprawdzisz w <a href="https://aplikacja.ceidg.gov.pl/ceidg/ceidg.public.ui/search.aspx" rel="noopener">rejestrze CEIDG</a>.</p>`;

// Koncepcja A: jasny arkusz, produkt (dokumentacja) widoczny w pierwszym ekranie
export const heroA = ({ site }) => `<section class="hero2 hero2--a"><div class="wrap hero2__grid">
  <div class="hero2__tekst">
    <h1>Dotacje i granty dla&nbsp;firm i&nbsp;organizacji</h1>
    <p class="hero2__lead">Dobieramy finansowanie, przygotowujemy wnioski i biznesplany. Pracujemy z&nbsp;przedsiębiorcami, osobami zakładającymi działalność i organizacjami z całej Polski.</p>
    <p class="hero2__akcje"><a class="btn btn--primary btn--large" href="#zgloszenie">Sprawdź możliwości finansowania</a><a class="btn btn--ghost btn--large" href="/nabory/">Poznaj aktualne nabory</a></p>
    ${weryfikacja(site)}
  </div>
  ${zakres}
</div></section>`;

// Koncepcja B: granat i terminarz naborów w pierwszym ekranie
export const heroB = ({ site, nb, dzis }) => `<section class="hero2 hero2--b"><div class="wrap hero2__grid">
  <div class="hero2__tekst">
    <h1>Wnioski o dotacje, granty i pożyczki preferencyjne</h1>
    <p class="hero2__lead">Sprawdzamy, z którego programu możesz skorzystać, i przygotowujemy komplet dokumentów zgodny z regulaminem naboru. Dla firm, osób zakładających działalność i organizacji.</p>
    <p class="hero2__akcje"><a class="btn btn--light btn--large" href="#zgloszenie">Sprawdź możliwości finansowania</a><a class="btn btn--outline-light btn--large" href="/nabory/">Poznaj aktualne nabory</a></p>
    ${weryfikacja(site)}
  </div>
  <div class="hero2__terminarz"><p class="hero2__terminarz-nag">Najbliższe terminy</p>${ledger(terminy(nb, dzis, 4), ' ledger--ciemny')}</div>
</div></section>`;

const sytuacje = [
  ['Zakładam firmę', 'Dotacja z urzędu pracy, środki PFRON, premia z Lokalnej Grupy Działania, pożyczka Wsparcie w starcie', '/finansowanie-na-start/'],
  ['Prowadzę firmę', 'Dotacje i pożyczki na inwestycje, maszyny, wyposażenie i cyfryzację', '/rozwoj-firmy/'],
  ['Działam w fundacji albo stowarzyszeniu', 'Narodowy Instytut Wolności, SPLOT, fundusze europejskie, konkursy samorządów', '/fundacje-i-stowarzyszenia/'],
  ['Kieruję przychodnią POZ', 'Grant NFZ z programu FEnIKS na sprzęt medyczny, IT i dostosowanie gabinetów', '/feniks-poz/'],
  ['Pracuję w branży kreatywnej', 'Programy Ministra Kultury 2027 dla gier, mody, designu i nowych mediów', '/programy-ministra-kultury/'],
  ['Prowadzę gospodarstwo', 'Rozwój gospodarstwa i działalność pozarolnicza na wsi', '/oferta/#rolnicy']
];

const kroki = [
  ['Opisujesz sytuację', 'Krótkie zgłoszenie albo wiadomość. Odpisujemy, z których programów możesz skorzystać i czego brakuje.'],
  ['Ustalamy zakres', 'Dostajesz na piśmie, co przygotujemy, w jakim terminie i na jakich warunkach. Dopiero wtedy decydujesz.'],
  ['Odpowiadasz na pytania', 'Ankieta o planowanej działalności, wydatkach i doświadczeniu. Resztę opracowujemy sami.'],
  ['Dostajesz komplet dokumentów', 'Wniosek, biznesplan i załączniki sprawdzone z regulaminem, z instrukcją złożenia.']
];

const faq = [
  ['Ile kosztuje przygotowanie wniosku?', 'Koszt zależy od programu i zakresu dokumentacji. Wynagrodzenie dzielimy na dwie części, a drugą płacisz dopiero po przyznaniu środków. Kwotę poznasz przed rozpoczęciem pracy.'],
  ['Czy gwarantujecie przyznanie dotacji?', 'Nie. Decyzję podejmuje instytucja, która prowadzi nabór, i nikt nie może zagwarantować jej wyniku. Odpowiadamy za to, żeby wniosek był kompletny, spójny i zgodny z regulaminem.'],
  ['Ile trwa przygotowanie dokumentów?', 'Standardowy wniosek z biznesplanem przygotowujemy w ciągu 7 dni od otrzymania kompletu informacji. Przy dużych projektach termin ustalamy indywidualnie.'],
  ['Kto składa wniosek?', 'To zależy od programu. Wniosek do urzędu pracy składa osoba ubiegająca się o środki. W generatorach programów grantowych wprowadzamy wniosek z konta organizacji i wysyłamy go dopiero po pisemnej akceptacji wersji końcowej.'],
  ['Czy pracujecie zdalnie?', 'Tak. Całą współpracę prowadzimy mailowo i przez formularze, z klientami z całej Polski. Ustalenia zostają na piśmie.']
];

export function body({ site, nb, opinie, dzis, previewMode }) {
  const t = terminy(nb, dzis, 5);
  const op = (opinie || []).slice(0, 3);
  return `
<section class="sek sek--sytuacje" id="sytuacja"><div class="wrap">
  <h2>Wybierz swoją sytuację</h2>
  <ul class="wybor">${sytuacje.map(([a, b, h]) => `<li><a href="${h}"><span class="wybor__kto">${a}</span><span class="wybor__co">${b}</span>${strzalka}</a></li>`).join('')}</ul>
</div></section>

${t.length ? `<section class="sek sek--terminy"><div class="wrap">
  <div class="sek__glowa"><h2>Najbliższe terminy naborów</h2><p>Terminy pochodzą z ogłoszeń instytucji. Pełną listę z mapą województw aktualizujemy codziennie.</p></div>
  ${ledger(t)}
  <p class="sek__wiecej"><a class="link-ar" href="/nabory/">Wszystkie trwające nabory ${strzalka}</a></p>
</div></section>` : ''}

<section class="sek sek--kroki"><div class="wrap">
  <h2>Jak wygląda współpraca</h2>
  <ol class="kroki">${kroki.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ol>
  <p class="sek__wiecej"><a class="link-ar" href="/wspolpraca/">Szczegóły współpracy ${strzalka}</a></p>
</div></section>

<section class="sek sek--koszty"><div class="wrap koszty">
  <div class="koszty__tekst">
    <h2>Koszty i zasady rozliczenia</h2>
    <p>Wynagrodzenie dzielimy na dwie części. Większość ryzyka zostaje po naszej stronie, bo drugą część płacisz dopiero wtedy, gdy instytucja przyzna środki.</p>
    <p>Kwotę dla Twojego programu podajemy w odpowiedzi na zgłoszenie, zanim cokolwiek zamówisz.</p>
  </div>
  <dl class="zasady">
    <div><dt>Na start</dt><dd>Opłata za przygotowanie dokumentacji, ustalona przed rozpoczęciem pracy.</dd></div>
    <div><dt>Po przyznaniu środków</dt><dd>Druga część wynagrodzenia. Jeśli wniosek nie przejdzie, nie jest pobierana.</dd></div>
    <div><dt>Poprawki</dt><dd>Uzupełnienia, o które poprosi instytucja, wykonujemy w ramach ustalonego zakresu.</dd></div>
    <div><dt>Płatność</dt><dd>Przelewem na podstawie faktury.</dd></div>
    <div><dt>Wynik naboru</dt><dd>Decyduje instytucja. Nie obiecujemy przyznania środków.</dd></div>
  </dl>
</div></section>

<section class="sek sek--zaufanie"><div class="wrap">
  <h2>Jak możesz nas sprawdzić</h2>
  <div class="dowody">
    <div><h3>Dane firmy</h3><p>Działamy pod numerem NIP ${esc(site.firma?.nip || '')}. Wpis znajdziesz w rejestrze CEIDG, a każdą wpłatę potwierdzamy fakturą.</p></div>
    <div><h3>Źródła z datą</h3><p>Kwoty, terminy i warunki podajemy za regulaminem naboru i stroną instytucji. Przy programach widzisz datę sprawdzenia.</p></div>
    <div><h3>Kontrola przed wysłaniem</h3><p>Każdy wniosek przechodzi drugą kontrolę z regulaminem i kartą oceny, zanim trafi do klienta.</p></div>
    <div><h3>Ustalenia na piśmie</h3><p>Zakres, termin i wynagrodzenie potwierdzamy mailem albo umową. Nic nie zmienia się w trakcie.</p></div>
  </div>
  ${op.length ? `<div class="glosy" id="opinie">${op.map(o => `<figure><blockquote><p>${esc(o.tekst)}</p></blockquote><figcaption>${esc(o.autor)}</figcaption></figure>`).join('')}</div>
  <p class="sek__wiecej"><a class="link-ar" href="/o-nas/#opinie">Wszystkie opinie ${strzalka}</a></p>` : ''}
</div></section>

<section class="sek sek--faq"><div class="wrap faq2">
  <h2>Najczęstsze pytania</h2>
  <div class="faq2__lista">${faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}
  <p class="sek__wiecej"><a class="link-ar" href="/faq/">Więcej pytań ${strzalka}</a></p></div>
</div></section>

<section class="sek sek--zgloszenie" id="zgloszenie"><div class="wrap zgl">
  <div class="zgl__tekst">
    <h2>Opisz swoją sytuację</h2>
    <p>Odpiszemy mailem, z których programów możesz skorzystać i co będzie potrzebne. Wstępna ocena jest bezpłatna i do niczego nie zobowiązuje.</p>
    <p class="zgl__alt">Wolisz napisać od razu? <a href="mailto:${esc(site.email)}">${esc(site.email)}</a>${site.messenger ? ` albo <a href="${esc(site.messenger)}" rel="noopener">Messenger</a>` : ''}.</p>
  </div>
  <form class="kform" action="/api/formularz.php" method="post" novalidate data-krotki${previewMode ? ' data-mode="preview"' : ''}>
    <input type="hidden" name="rodzaj" value="inne"><input type="hidden" name="zrodlo" value="strona-glowna-krotki">
    <p class="hp" aria-hidden="true"><label>Nie wypełniaj tego pola <input type="text" name="www" tabindex="-1" autocomplete="off"></label></p>
    <div class="kform__pole"><label for="k-kto">Kogo dotyczy finansowanie</label>
      <select id="k-kto" name="inne_kto" required><option value="">Wybierz</option><option>Zakładam firmę</option><option>Prowadzę firmę</option><option>Fundacja albo stowarzyszenie</option><option>Przychodnia POZ</option><option>Branża kreatywna</option><option>Gospodarstwo rolne</option><option>Inna sytuacja</option></select><p class="kform__blad" hidden></p></div>
    <div class="kform__pole"><label for="k-opis">Na co potrzebujesz pieniędzy</label>
      <textarea id="k-opis" name="opis" rows="4" required minlength="20" aria-describedby="k-opis-h"></textarea><p class="kform__pomoc" id="k-opis-h">Wystarczą dwa, trzy zdania.</p><p class="kform__blad" hidden></p></div>
    <div class="kform__pole"><label for="k-woj">Województwo</label>
      <select id="k-woj" name="wojewodztwo" required autocomplete="address-level1"><option value="">Wybierz</option><option>dolnośląskie</option><option>kujawsko-pomorskie</option><option>lubelskie</option><option>lubuskie</option><option>łódzkie</option><option>małopolskie</option><option>mazowieckie</option><option>opolskie</option><option>podkarpackie</option><option>podlaskie</option><option>pomorskie</option><option>śląskie</option><option>świętokrzyskie</option><option>warmińsko-mazurskie</option><option>wielkopolskie</option><option>zachodniopomorskie</option></select><p class="kform__blad" hidden></p></div>
    <div class="kform__pole"><label for="k-email">Adres e-mail</label>
      <input id="k-email" name="email" type="email" autocomplete="email" inputmode="email" required><p class="kform__blad" hidden></p></div>
    <div class="kform__pole kform__zgoda"><label><input type="checkbox" name="zgoda" value="tak" required> <span>Zgadzam się na kontakt w sprawie tego zgłoszenia. Zasady opisuje <a href="/polityka-prywatnosci/">polityka prywatności</a>.</span></label><p class="kform__blad" hidden></p></div>
    <p class="kform__akcja"><button class="btn btn--primary btn--large" type="submit">Wyślij zgłoszenie</button></p>
    <div class="kform__status" role="status" aria-live="polite" hidden></div>
  </form>
</div></section>`;
}
