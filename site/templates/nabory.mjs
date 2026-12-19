// Mapa naborów: strona /nabory/ (mapa województw, filtry, lista) i podstrony /nabory/<slug>/.
// Dane: site/nabory.json (robot narzedzia/nabory/zbierz.mjs), kształty województw: site/wojewodztwa.json.

const ADRESACI = { start: 'Zakładam firmę', firma: 'Firmy', ngo: 'NGO, fundacje, OSP, KGW', jst: 'Samorządy', rolnik: 'Rolnicy', nauka: 'Uczelnie i nauka', zdrowie: 'Ochrona zdrowia' };
const FORMY = { dotacja: 'Dotacja', pozyczka: 'Pożyczka', gwarancja: 'Gwarancja' };
const STATUSY = { trwajacy: 'Trwa', nadchodzacy: 'Wkrótce', ciagly: 'Nabór ciągły', zakonczony: 'Zakończony' };

export function naboryModul({ nabory, wojewodztwa, viewBox, esc, dzis, urzedy = [], pilot = [] }) {
  const nazwaWoj = Object.fromEntries(wojewodztwa.map(w => [w.id, w.nazwa]));
  // Alert naborów: zapis na e-mail o naborze w powiecie (wysyłka przez /api/formularz.php, zrodlo alert-naborow)
  const RODZAJE_ALERTU = { start: 'Dotacja na start firmy', kfs: 'KFS, szkolenia', firma: 'Dla działającej firmy', ngo: 'Dla fundacji i NGO' };
  const alertForm = (wojId = '', rodzaj = 'start', miejsce = '') => `<section class="nb-alert" aria-labelledby="a-h">
      <div class="nb-alert__txt"><h2 id="a-h">Powiadomimy Cię, gdy ruszy nabór w Twoim powiecie</h2>
      <p>Urzędy pracy często przyjmują wnioski tylko kilka dni. Zostaw e-mail i powiat, a napiszemy, gdy Twój urząd ogłosi nabór. Bezpłatnie, możesz zrezygnować w każdej chwili.</p></div>
      <form class="nb-alert__form" id="alert-naborow" novalidate>
        <div class="field-row">
          <div class="field"><label for="a-email">Adres e-mail</label><input id="a-email" name="email" type="email" required maxlength="160" autocomplete="email" inputmode="email" spellcheck="false" autocapitalize="off"><p class="field__error" id="a-email-error" hidden></p></div>
          <div class="field"><label for="a-rodzaj">Jaki nabór</label><select id="a-rodzaj" name="alert_rodzaj">${Object.entries(RODZAJE_ALERTU).map(([k, v]) => `<option value="${k}"${k === rodzaj ? ' selected' : ''}>${v}</option>`).join('')}</select></div>
        </div>
        <div class="field-row">
          <div class="field"><label for="a-woj">Województwo</label><select id="a-woj" name="wojewodztwo" required><option value="">Wybierz</option>${wojewodztwa.map(w => `<option value="${esc(w.nazwa)}"${w.id === wojId ? ' selected' : ''}>${esc(w.nazwa)}</option>`).join('')}</select><p class="field__error" id="a-woj-error" hidden></p></div>
          <div class="field"><label for="a-miejsce">Powiat albo miejscowość</label><input id="a-miejsce" name="miejscowosc" type="text" required maxlength="100" autocomplete="address-level2"${miejsce ? ` value="${esc(miejsce)}"` : ''}><p class="field__error" id="a-miejsce-error" hidden></p></div>
        </div>
        <div class="field field--consent"><label class="check"><input type="checkbox" name="zgoda" value="tak" id="a-zgoda" required> Chcę dostawać od Kapitałowni e-mailem informacje o naborach w moim powiecie. Znam <a href="/polityka-prywatnosci/">politykę prywatności</a> i wiem, że zgodę mogę wycofać w każdej chwili.</label><p class="field__error" id="a-zgoda-error" hidden></p></div>
        <div class="hp" aria-hidden="true"><label for="a-www">Nie wypełniaj tego pola</label><input id="a-www" name="www" type="text" tabindex="-1" autocomplete="off"></div>
        <p><button class="btn btn--primary btn--large" type="submit">Powiadom mnie</button></p>
        <p class="form-status" id="alert-naborow-status" role="status" hidden></p>
      </form>
    </section>`;
  const dataPL = d => d ? `${d.slice(8, 10)}.${d.slice(5, 7)}.${d.slice(0, 4)}` : '';
  const dniDo = d => d ? Math.round((new Date(d) - new Date(dzis)) / 864e5) : null;
  const gdzie = n => n.woj.includes('polska') ? 'Cała Polska' : n.woj.map(w => nazwaWoj[w] || w).join(', ') + (n.powiat ? `, ${n.powiat}` : '');
  const termin = n => n.status === 'ciagly' ? 'Nabór ciągły, do wyczerpania środków'
    : n.od && n.do ? `${dataPL(n.od)} do ${dataPL(n.do)}${n.godzina ? `, godz. ${n.godzina}` : ''}`
    : n.do ? `do ${dataPL(n.do)}${n.godzina ? `, godz. ${n.godzina}` : ''}` : 'termin w ogłoszeniu';
  const zostalo = n => {
    if (n.status === 'nadchodzacy') return `<span class="nb__left nb__left--soon">rusza ${dataPL(n.od)}</span>`;
    if (n.status !== 'trwajacy' || !n.do) return '';
    const d = dniDo(n.do);
    return `<span class="nb__left${d <= 7 ? ' nb__left--hot' : ''}">${d <= 0 ? 'ostatni dzień' : d === 1 ? 'został 1 dzień' : `zostało ${d} dni`}</span>`;
  };
  const tagi = n => [
    `<span class="tag tag--${n.status === 'zakonczony' ? 'red' : n.status === 'nadchodzacy' ? 'yellow' : 'green'}">${STATUSY[n.status]}</span>`,
    `<span class="tag">${FORMY[n.forma] || 'Dotacja'}</span>`,
    ...n.adresaci.slice(0, 3).map(a => `<span class="tag tag--plain">${ADRESACI[a]}</span>`)
  ].join('');

  const karta = n => `<li class="nb" data-woj="${n.woj.join(' ')}" data-kto="${n.adresaci.join(' ')}" data-forma="${n.forma}" data-status="${n.status}" data-do="${n.do || '9999-12-31'}" data-szukaj="${esc((n.tytul + ' ' + (n.program || '') + ' ' + (n.instytucja || '') + ' ' + (n.powiat || '')).toLowerCase())}">
      <a class="nb__link" href="/nabory/${n.slug}/">
        <span class="nb__tags">${zostalo(n)}${tagi(n)}</span>
        <span class="nb__title">${esc(n.tytul)}</span>
        <span class="nb__meta"><span>${esc(gdzie(n))}</span><span>${esc(termin(n))}</span>${n.kwota ? `<span>${esc(n.kwota)}</span>` : ''}</span>
      </a>
    </li>`;

  const aktywne = nabory.filter(n => n.status !== 'zakonczony');
  const liczWoj = id => aktywne.filter(n => n.woj.includes(id) || n.woj.includes('polska')).length;
  const tylkoWoj = id => aktywne.filter(n => n.woj.includes(id)).length;
  const mapa = `<svg class="pl-map" viewBox="${viewBox}" role="group" aria-label="Mapa województw, wybierz województwo">
      ${wojewodztwa.map(w => `<a class="pl-map__woj" href="/nabory/${w.id}/" data-woj="${w.id}" aria-label="${esc(w.nazwa)}, ${liczWoj(w.id)} naborów"><path d="${w.d}"/></a>`).join('')}
      ${wojewodztwa.map(w => `<g class="pl-map__lbl" transform="translate(${w.x},${w.y})" aria-hidden="true"><circle r="15"/><text dy="4">${tylkoWoj(w.id)}</text></g>`).join('')}
    </svg>`;

  const opcje = (obj, pusta) => `<option value="">${pusta}</option>` + Object.entries(obj).map(([k, v]) => `<option value="${k}">${v}</option>`).join('');
  const licz = s => nabory.filter(n => n.status === s).length;
  const zebrano = nabory.length ? dataPL(dzis) : '';
  const najblizsze = aktywne.filter(n => n.status === 'trwajacy' && n.do && dniDo(n.do) <= 14).length;

  const strona = `<section class="nb-hero">
      <div class="wrap nb-hero__grid">
        <div class="nb-hero__text">
          <p class="eyebrow">Mapa naborów</p>
          <h1>Wszystkie aktualne nabory w jednym miejscu</h1>
          <p class="lead">Dotacje, granty i pożyczki z funduszy europejskich, urzędów pracy, NIW, NFZ i BGK. Robot sprawdza oficjalne strony instytucji codziennie rano, a każdy nabór ma link do ogłoszenia.</p>
          <dl class="nb-stats">
            <div><dt>Trwające</dt><dd>${licz('trwajacy') + licz('ciagly')}</dd></div>
            <div><dt>Wkrótce</dt><dd>${licz('nadchodzacy')}</dd></div>
            <div><dt>Kończą się w 14 dni</dt><dd>${najblizsze}</dd></div>
          </dl>
          <p class="small">Ostatnia aktualizacja ${zebrano}. Kliknij województwo na mapie albo użyj filtrów.</p>
        </div>
        <div class="nb-hero__map">${mapa}</div>
      </div>
    </section>
    <section class="section section--nabory" id="lista">
      <div class="wrap">
        <form class="nb-filters" id="nb-filtry" role="search" aria-label="Filtry naborów">
          <label class="nb-filters__q"><span>Szukaj</span><input type="search" name="q" placeholder="np. KFS, cyfryzacja, OZE, powiat" autocomplete="off"></label>
          <label><span>Województwo</span><select name="woj">${opcje(nazwaWoj, 'Wszystkie')}</select></label>
          <label><span>Kto się stara</span><select name="kto">${opcje(ADRESACI, 'Wszyscy')}</select></label>
          <label><span>Forma</span><select name="forma">${opcje(FORMY, 'Wszystkie')}</select></label>
          <label><span>Status</span><select name="status"><option value="aktywne">Trwające i wkrótce</option><option value="trwajacy">Tylko trwające</option><option value="nadchodzacy">Tylko wkrótce</option><option value="zakonczony">Zakończone</option><option value="">Wszystkie</option></select></label>
          <label><span>Kolejność</span><select name="sort"><option value="do">Najbliższy termin</option><option value="nowe">Najnowsze</option></select></label>
        </form>
        <p class="nb-count" id="nb-licznik" aria-live="polite">Znaleziono ${aktywne.length} naborów</p>
        <ol class="nb-list" id="nb-lista">${nabory.map(karta).join('')}</ol>
        <p class="nb-empty" id="nb-pusto" hidden>Brak naborów dla tych filtrów. Zmień województwo albo <a href="/kontakt/">napisz do nas</a>, sprawdzimy, co rusza wkrótce.</p>
        <aside class="nb-help">
          <img class="nb-help__img" src="/assets/ilustracje/file-searching.svg" alt="" width="220" height="160" decoding="async">
          <div><h2>Znalazłeś nabór i nie wiesz, czy się łapiesz?</h2><p>Sprawdzimy warunki z regulaminu i powiemy wprost, czy warto składać wniosek. Ocena jest bezpłatna.</p></div>
          <p><a class="btn btn--primary btn--large" href="/ocena-szans/">Bezpłatna ocena szans</a></p>
        </aside>
        ${alertForm()}
        <p class="nb-links">Nabory według województw: ${wojewodztwa.map(w => `<a href="/nabory/${w.id}/">${esc(w.nazwa)}</a>`).join(', ')}. Według rodzaju: <a href="/nabory/dotacje-na-start/">dotacje na założenie firmy</a>, <a href="/nabory/kfs/">KFS</a>, <a href="/nabory/dla-firm/">dla firm</a>, <a href="/nabory/dla-organizacji/">dla organizacji</a>.</p>
        <p class="small nb-zrodla">Ilustracje: unDraw (MIT). Źródła: funduszeunijne.gov.pl, strony powiatowych urzędów pracy na praca.gov.pl, NIW, NFZ, BGK, sieć SPLOT. Zawsze sprawdź szczegóły w oficjalnym ogłoszeniu, bo instytucja może zmienić termin. Kształty województw: polska-geojson (MIT).</p>
      </div>
    </section>`;

  const szczegoly = n => {
    const podobne = aktywne.filter(m => m.slug !== n.slug && (m.program === n.program || m.adresaci.some(a => n.adresaci.includes(a))) && m.woj.some(w => n.woj.includes(w) || w === 'polska')).slice(0, 4);
    const wiersz = (k, v) => v ? `<div><dt>${k}</dt><dd>${v}</dd></div>` : '';
    const zakonczonyProgram = n.status === 'zakonczony' && n.zrodloId === 'reczne';
    const akapity = t => esc(t).split('\n').filter(Boolean).map(l => `<p>${l}</p>`).join('');
    const html = `<section class="section nb-detail"><div class="wrap nb-detail__grid">
        <div class="nb-detail__main">
          <p class="nb__tags">${tagi(n)} ${zostalo(n)}</p>
          ${zakonczonyProgram ? `<p class="nb-ended"><strong>Ten nabór jest zakończony.</strong> Opis zostawiamy, bo pomaga przygotować się do kolejnej edycji. Warunki następnego naboru poda instytucja w nowym ogłoszeniu.</p>` : ''}
          <dl class="nb-facts">
            ${wiersz('Termin', esc(termin(n)))}
            ${wiersz('Gdzie', esc(gdzie(n)))}
            ${wiersz('Kto może składać', n.adresaci.map(a => ADRESACI[a]).join(', '))}
            ${wiersz('Kwota', n.kwota ? esc(n.kwota) : '')}
            ${wiersz('Program', n.program ? esc(n.program) : '')}
            ${wiersz('Instytucja', n.instytucja ? esc(n.instytucja) : '')}
            ${wiersz('Numer naboru', n.numer ? esc(n.numer) : '')}
          </dl>
          ${n.naCo ? `<h2>Na co można dostać pieniądze</h2>${akapity(n.naCo)}` : ''}
          ${n.kto ? `<h2>Kto może składać wnioski</h2>${akapity(n.kto)}` : ''}
          <p class="nb-detail__src"><a class="btn btn--ghost" href="${esc(n.url)}" rel="noopener nofollow">Oficjalne ogłoszenie</a> <span class="small">Źródło: ${esc(n.zrodlo)}. Opis skróciliśmy z ogłoszenia, wiążący jest regulamin naboru.</span></p>
        </div>
        <aside class="nb-detail__aside">
          <div class="nb-cta">
            ${zakonczonyProgram ? `<h2>Chcesz zdążyć na kolejną edycję?</h2>
            <p>Napisz, czym zajmuje się Twoja organizacja albo firma. Odezwiemy się, gdy ruszy następny nabór, i podpowiemy, co warto przygotować wcześniej.</p>
            <p><a class="btn btn--primary" href="/kontakt/?nabor=${encodeURIComponent(n.slug)}">Daj znać o kolejnej edycji</a></p>` : `<h2>Chcesz złożyć wniosek?</h2>
            <p>Sprawdzimy w regulaminie, czy spełniasz warunki, i napiszemy wniosek. Ocena szans jest bezpłatna.</p>
            <p><a class="btn btn--primary" href="/kontakt/?nabor=${encodeURIComponent(n.slug)}">Zapytaj o ten nabór</a></p>`}
            ${n.usluga ? `<p><a href="${n.usluga}">Zobacz, jak pomagamy w tym programie</a></p>` : ''}
          </div>
          <p><a href="/nabory/">Wszystkie nabory na mapie</a></p>
          ${(u => u ? `<p><a href="${u.path}">Wszystkie nabory: urząd pracy ${esc(u.nazwa)}</a></p>` : '')(urzedyPilot.find(u => u.host === n.zrodlo))}
          ${n.woj.filter(w => w !== 'polska').map(w => `<p><a href="/nabory/${w}/">Nabory: ${esc(nazwaWoj[w] || w)}</a></p>`).join('')}
          ${n.rodzaj === 'kfs' ? '<p><a href="/wiedza/kfs-2027/">Poradnik: KFS 2027</a></p>' : ''}${n.rodzaj === 'start' ? '<p><a href="/wiedza/dotacja-z-urzedu-pracy-krok-po-kroku/">Poradnik: dotacja z urzędu pracy krok po kroku</a></p>' : ''}${n.adresaci.includes('ngo') ? '<p><a href="/duze-projekty/">Duże projekty grantowe</a></p>' : ''}
        </aside>
      </div></section>
      ${['start', 'kfs', 'pfron'].includes(n.rodzaj) ? `<section class="section"><div class="wrap">${alertForm(n.woj.find(w => w !== 'polska') || '', n.rodzaj === 'kfs' ? 'kfs' : 'start')}</div></section>` : ''}
      ${podobne.length ? `<section class="section section--white"><div class="wrap"><div class="section__head"><h2>Podobne nabory</h2></div><ol class="nb-list nb-list--grid">${podobne.map(karta).join('')}</ol></div></section>` : ''}`;
    return { html };
  };

  const opis = n => `${n.tytul}. ${termin(n)}. ${gdzie(n)}.${n.kwota ? ' Kwota ' + n.kwota + '.' : ''} Warunki, kto może składać i link do ogłoszenia.`.slice(0, 300);
  // Strona główna: najbliższe terminy w naborach dla naszych klientów (start, NGO, firmy)
  const wkrotce = ile => `<ol class="nb-list nb-list--grid">${aktywne.filter(n => n.status === 'trwajacy' && n.do && dniDo(n.do) >= 2 && (n.zrodloId === 'reczne' || ['start', 'kfs'].includes(n.rodzaj)))
    .sort((a, b) => a.do.localeCompare(b.do)).slice(0, ile).map(karta).join('')}</ol>`;
  // Strony zbiorcze pod wyszukiwania: województwa i rodzaje naborów
  const rok = Number(dzis.slice(0, 4)) + (Number(dzis.slice(5, 7)) >= 11 ? 1 : 0);
  const sekcjaListy = (tytul, lista) => lista.length ? `<h2 class="nb-group">${tytul} <span>${lista.length}</span></h2><ol class="nb-list">${lista.map(karta).join('')}</ol>` : '';
  const zbiorcza = ({ path, title, description, eyebrow, h1, lead, regionalne, krajowe, tekst, alertWoj = '', alertRodzaj = 'start' }) => ({
    path, title, description,
    html: `<section class="nb-hero nb-hero--sub"><div class="wrap">
        <p class="eyebrow">${esc(eyebrow)}</p><h1>${esc(h1)}</h1><p class="lead">${esc(lead)}</p>
        <dl class="nb-stats"><div><dt>Trwające i wkrótce</dt><dd>${regionalne.length + (krajowe || []).length}</dd></div><div><dt>Kończą się w 14 dni</dt><dd>${[...regionalne, ...(krajowe || [])].filter(n => n.status === 'trwajacy' && n.do && dniDo(n.do) <= 14).length}</dd></div></dl>
        <p class="small">Aktualizacja ${dataPL(dzis)}. Dane z oficjalnych stron instytucji, sprawdzane codziennie.</p>
      </div></section>
      <section class="section section--nabory"><div class="wrap">
        ${tekst ? `<div class="nb-intro prose">${tekst}</div>` : ''}
        ${sekcjaListy(regionalne === null ? '' : 'Nabory w regionie', regionalne)}
        ${krajowe ? sekcjaListy('Nabory ogólnopolskie, dostępne także w tym województwie', krajowe) : ''}
        ${!regionalne.length && !(krajowe || []).length ? '<p class="nb-empty">W tej chwili nie ma tu trwających naborów. Zajrzyj za kilka dni albo <a href="/kontakt/">napisz do nas</a>.</p>' : ''}
        <aside class="nb-help"><img class="nb-help__img" src="/assets/ilustracje/file-searching.svg" alt="" width="220" height="160" decoding="async"><div><h2>Znalazłeś nabór i nie wiesz, czy się łapiesz?</h2><p>Sprawdzimy warunki z regulaminu i powiemy wprost, czy warto składać wniosek. Ocena jest bezpłatna.</p></div><p><a class="btn btn--primary btn--large" href="/ocena-szans/">Bezpłatna ocena szans</a></p></aside>
        ${alertForm(alertWoj, alertRodzaj)}
        <p class="nb-links">Inne województwa: ${wojewodztwa.map(w => `<a href="/nabory/${w.id}/">${esc(w.nazwa)}</a>`).join(', ')}. <a href="/nabory/">Mapa wszystkich naborów</a>.</p>
      </div></section>`
  });
  const posortuj = l => l.slice().sort((a, b) => String(a.do || '9999').localeCompare(String(b.do || '9999')));
  const podstrony = [
    ...wojewodztwa.map(w => {
      const reg = posortuj(aktywne.filter(n => n.woj.includes(w.id)));
      const kraj = posortuj(aktywne.filter(n => n.woj.includes('polska')));
      return zbiorcza({
        path: `/nabory/${w.id}/`, eyebrow: `Województwo ${w.nazwa}`,
        title: `Dotacje ${w.nazwa} ${rok}, aktualne nabory | Kapitałownia`,
        description: `Aktualne nabory dotacji, grantów i pożyczek w województwie ${w.nazwa}: ${reg.length} naborów regionalnych, w tym urzędy pracy i fundusze europejskie, oraz programy ogólnopolskie. Aktualizacja codziennie.`,
        h1: `Dotacje i nabory, województwo ${w.nazwa}`,
        lead: `Trwające i nadchodzące nabory z urzędów pracy, programu regionalnego funduszy europejskich i programów ogólnopolskich dostępnych w województwie ${w.nazwa}.`,
        regionalne: reg, krajowe: kraj, alertWoj: w.id
      });
    }),
    zbiorcza({ path: '/nabory/kfs/', eyebrow: 'Krajowy Fundusz Szkoleniowy', title: `Nabory KFS ${rok}, lista urzędów pracy | Kapitałownia`,
      description: 'Aktualne nabory wniosków o środki Krajowego Funduszu Szkoleniowego w powiatowych urzędach pracy w całej Polsce. Terminy i linki do ogłoszeń, aktualizacja codziennie.',
      h1: `Nabory KFS ${rok} w urzędach pracy`, lead: 'Dofinansowanie szkoleń, kursów i studiów pracowników oraz pracodawcy. Każdy urząd ogłasza własny nabór, tu zbieramy je w jednym miejscu.',
      tekst: '<p>Zasady, priorytety i limity dofinansowania opisujemy w poradniku <a href="/wiedza/kfs-2027/">KFS 2027</a>.</p>', alertRodzaj: 'kfs',
      regionalne: posortuj(aktywne.filter(n => n.rodzaj === 'kfs')) }),
    zbiorcza({ path: '/nabory/dotacje-na-start/', eyebrow: 'Dotacje na założenie firmy', title: `Dotacje na założenie firmy ${rok}, nabory w urzędach pracy | Kapitałownia`,
      description: 'Aktualne nabory wniosków o jednorazowe środki na podjęcie działalności gospodarczej w powiatowych urzędach pracy oraz pożyczki na start. Terminy i linki do ogłoszeń.',
      h1: `Dotacje na założenie firmy, nabory ${rok}`, lead: 'Jednorazowe środki z urzędów pracy, środki PFRON i pożyczki na start. Robot sprawdza ogłoszenia wszystkich urzędów pracy codziennie rano.',
      tekst: '<p>Jak wygląda cała procedura, opisujemy w poradniku <a href="/wiedza/dotacja-z-urzedu-pracy-krok-po-kroku/">dotacja z urzędu pracy krok po kroku</a>. Przygotowujemy wnioski razem z biznesplanem, <a href="/dotacja-z-urzedu-pracy/">zobacz, jak pracujemy</a>.</p>',
      regionalne: posortuj(aktywne.filter(n => n.rodzaj === 'start' || n.rodzaj === 'pfron' || n.adresaci.includes('start'))) }),
    zbiorcza({ path: '/nabory/dla-organizacji/', eyebrow: 'Fundacje i stowarzyszenia', title: `Granty dla fundacji i stowarzyszeń ${rok}, aktualne nabory | Kapitałownia`,
      description: 'Aktualne nabory grantów i dotacji dla organizacji pozarządowych: NIW, SPLOT, fundusze europejskie i konkursy. Terminy, kwoty i linki do ogłoszeń.',
      h1: `Granty dla organizacji, nabory ${rok}`, lead: 'Nabory dla fundacji, stowarzyszeń, kół gospodyń wiejskich i OSP. Od małych grantów po duże projekty wieloletnie.',
      tekst: '<p>Przygotowujemy wnioski dla organizacji, także <a href="/duze-projekty/">duże projekty grantowe</a>.</p>', alertRodzaj: 'ngo',
      regionalne: posortuj(aktywne.filter(n => n.adresaci.includes('ngo'))) }),
    zbiorcza({ path: '/nabory/dla-firm/', eyebrow: 'Dotacje i pożyczki dla firm', title: `Dotacje dla firm ${rok}, aktualne nabory | Kapitałownia`,
      description: 'Aktualne nabory dotacji i pożyczek dla przedsiębiorców: fundusze europejskie, refundacje z urzędów pracy, doposażenie stanowisk i KFS. Terminy i linki do ogłoszeń.',
      h1: `Dotacje dla firm, nabory ${rok}`, lead: 'Programy dla działających firm: inwestycje, wyposażenie, szkolenia i zatrudnienie.',
      tekst: '<p>Sprawdzamy, który program pasuje do inwestycji, i przygotowujemy dokumentację, <a href="/rozwoj-firmy/">zobacz rozwój firmy</a>.</p>', alertRodzaj: 'firma',
      regionalne: posortuj(aktywne.filter(n => n.adresaci.includes('firma'))) })
  ];
  // Pilotaż stron powiatowych: urząd pracy, jego nabory (trwające i ostatnie zakończone) i nabory z województwa
  const RODZAJE = { start: ['dotacja na założenie firmy', 'dotacje na założenie firmy', 'dotacji na założenie firmy'], refundacja: ['nabór dla pracodawców', 'nabory dla pracodawców', 'naborów dla pracodawców'],
    doposazenie: ['doposażenie stanowiska pracy', 'nabory na doposażenie stanowisk', 'naborów na doposażenie stanowisk'], kfs: ['nabór KFS', 'nabory KFS', 'naborów KFS'], pfron: ['nabór ze środków PFRON', 'nabory ze środków PFRON', 'naborów ze środków PFRON'] };
  const odm = (k, l) => { const f = RODZAJE[k] || ['inny nabór', 'inne nabory', 'innych naborów']; return `${l} ${l === 1 ? f[0] : l % 10 >= 2 && l % 10 <= 4 && (l % 100 < 12 || l % 100 > 14) ? f[1] : f[2]}`; };
  const naborWord = l => l === 1 ? 'nabór' : l % 10 >= 2 && l % 10 <= 4 && (l % 100 < 12 || l % 100 > 14) ? 'nabory' : 'naborów';
  const urzedyPilot = pilot.map(sub => urzedy.find(u => u.sub === sub)).filter(Boolean).map(u => {
    const host = `${u.sub}.praca.gov.pl`;
    const wszystkie = nabory.filter(n => n.zrodlo === host || (n.powiat === u.nazwa && !String(n.zrodlo).endsWith('praca.gov.pl')));
    return { ...u, host, path: `/nabory/pup-${u.sub}/`, akt: posortuj(wszystkie.filter(n => n.status !== 'zakonczony')), zak: wszystkie.filter(n => n.status === 'zakonczony').sort((a, b) => String(b.do || '').localeCompare(String(a.do || ''))).slice(0, 5) };
  });
  const linkiPowiatow = (wojId, bez = '') => urzedyPilot.filter(u => u.woj === wojId && u.sub !== bez).map(u => `<a href="${u.path}">urząd pracy ${esc(u.nazwa)}</a>`).join(', ');
  const powiatowe = urzedyPilot.map(u => {
    const woj = nazwaWoj[u.woj] || u.woj;
    const ileR = Object.entries(u.akt.reduce((a, n) => (a[n.rodzaj || 'inne'] = (a[n.rodzaj || 'inne'] || 0) + 1, a), {})).sort((a, b) => b[1] - a[1]);
    const najblizszy = u.akt.find(n => n.status === 'trwajacy' && n.do);
    const reg = posortuj(aktywne.filter(n => n.woj.includes(u.woj) && !n.powiat)).slice(0, 6);
    const sasiedzi = linkiPowiatow(u.woj, u.sub);
    const tekst = `<p>Powiatowy urząd pracy, ${esc(u.nazwa)} (województwo ${esc(woj)}), ogłasza nabory wniosków na swojej stronie ${esc(u.host)}. ${u.akt.length
      ? `Według ogłoszeń z ${dataPL(dzis)} przyjmuje teraz ${u.akt.length} ${naborWord(u.akt.length)}: ${ileR.map(([k, l]) => odm(k, l)).join(', ')}.${najblizszy ? ` Najbliższy termin mija ${dataPL(najblizszy.do)}.` : ''}`
      : `Według ogłoszeń z ${dataPL(dzis)} urząd nie przyjmuje teraz wniosków.`} Każdy nabór ma podstronę z terminem i linkiem do oficjalnego ogłoszenia.</p>
      <p>Urzędy pracy często przyjmują wnioski tylko kilka dni. Jak przygotować wniosek o dotację na start, opisujemy w poradniku <a href="/wiedza/dotacja-z-urzedu-pracy-krok-po-kroku/">dotacja z urzędu pracy krok po kroku</a>, a dofinansowanie szkoleń w poradniku <a href="/wiedza/kfs-2027/">KFS ${rok}</a>.</p>`;
    return {
      path: u.path, noindex: !u.akt.length, sub: u.sub,
      title: `Urząd pracy ${u.nazwa}, nabory ${rok} i dotacje | Kapitałownia`,
      description: `Aktualne nabory w powiatowym urzędzie pracy, ${u.nazwa}${u.akt.length ? `: ${ileR.map(([k, l]) => odm(k, l)).join(', ')}` : ''}. Terminy i linki do oficjalnych ogłoszeń, aktualizacja codziennie, powiadomienie e-mailem o nowym naborze.`,
      html: `<section class="nb-hero nb-hero--sub"><div class="wrap">
        <p class="eyebrow">Powiat ${esc(u.nazwa)}, województwo ${esc(woj)}</p><h1>Urząd pracy ${esc(u.nazwa)}, aktualne nabory</h1>
        <p class="lead">Dotacje na założenie firmy, nabory dla pracodawców i KFS z powiatowego urzędu pracy, ${esc(u.nazwa)}, oraz nabory regionalne. Dane z oficjalnej strony urzędu.</p>
        <dl class="nb-stats"><div><dt>Trwające w urzędzie</dt><dd>${u.akt.length}</dd></div><div><dt>Kończą się w 14 dni</dt><dd>${u.akt.filter(n => n.status === 'trwajacy' && n.do && dniDo(n.do) <= 14).length}</dd></div></dl>
        <p class="small">Aktualizacja ${dataPL(dzis)}. Robot sprawdza stronę ${esc(u.host)} codziennie rano.</p>
      </div></section>
      <section class="section section--nabory"><div class="wrap">
        <div class="nb-intro prose">${tekst}</div>
        ${sekcjaListy(`Nabory w urzędzie pracy, ${esc(u.nazwa)}`, u.akt)}
        ${!u.akt.length ? `<p class="nb-empty">W tej chwili urząd nie ma trwających naborów. Zostaw e-mail niżej, napiszemy, gdy ogłosi nowy.</p>` : ''}
        ${alertForm(u.woj, 'start', u.nazwa)}
        ${u.zak.length ? sekcjaListy('Ostatnio zakończone nabory w tym urzędzie', u.zak) : ''}
        ${sekcjaListy(`Nabory regionalne, województwo ${esc(woj)}`, reg)}
        <aside class="nb-help"><img class="nb-help__img" src="/assets/ilustracje/file-searching.svg" alt="" width="220" height="160" decoding="async"><div><h2>Nie wiesz, czy się łapiesz?</h2><p>Sprawdzimy warunki z regulaminu urzędu i powiemy wprost, czy warto składać wniosek. Ocena jest bezpłatna.</p></div><p><a class="btn btn--primary btn--large" href="/ocena-szans/">Bezpłatna ocena szans</a></p></aside>
        <p class="nb-links">Strona urzędu: <a href="https://${esc(u.host)}/" rel="noopener nofollow">${esc(u.host)}</a>. <a href="/nabory/${u.woj}/">Wszystkie nabory, województwo ${esc(woj)}</a>${sasiedzi ? `. Inne urzędy w województwie: ${sasiedzi}` : ''}. <a href="/nabory/dotacje-na-start/">Dotacje na założenie firmy w całej Polsce</a>.</p>
      </div></section>`
    };
  });
  for (const p of podstrony) {
    const w = wojewodztwa.find(x => p.path === `/nabory/${x.id}/`);
    const l = w && linkiPowiatow(w.id);
    if (l) p.html = p.html.replace('<p class="nb-links">Inne województwa:', `<p class="nb-links">Urzędy pracy w województwie: ${l}.</p>\n        <p class="nb-links">Inne województwa:`);
  }
  const powiatNaboru = n => urzedyPilot.find(u => u.host === n.zrodlo);
  return { strona, szczegoly, opis, aktywne, wkrotce, podstrony, powiatowe, powiatNaboru };
}
