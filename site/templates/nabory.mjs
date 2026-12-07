// Mapa naborów: strona /nabory/ (mapa województw, filtry, lista) i podstrony /nabory/<slug>/.
// Dane: site/nabory.json (robot narzedzia/nabory/zbierz.mjs), kształty województw: site/wojewodztwa.json.

const ADRESACI = { start: 'Zakładam firmę', firma: 'Firmy', ngo: 'NGO, fundacje, OSP, KGW', jst: 'Samorządy', rolnik: 'Rolnicy', nauka: 'Uczelnie i nauka', zdrowie: 'Ochrona zdrowia' };
const FORMY = { dotacja: 'Dotacja', pozyczka: 'Pożyczka', gwarancja: 'Gwarancja' };
const STATUSY = { trwajacy: 'Trwa', nadchodzacy: 'Wkrótce', ciagly: 'Nabór ciągły', zakonczony: 'Zakończony' };

export function naboryModul({ nabory, wojewodztwa, viewBox, esc, dzis }) {
  const nazwaWoj = Object.fromEntries(wojewodztwa.map(w => [w.id, w.nazwa]));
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
      ${wojewodztwa.map(w => `<a class="pl-map__woj" href="#woj-${w.id}" data-woj="${w.id}" aria-label="${esc(w.nazwa)}, ${liczWoj(w.id)} naborów"><path d="${w.d}"/></a>`).join('')}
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
        <p class="small nb-zrodla">Ilustracje: unDraw (MIT). Źródła: funduszeunijne.gov.pl, strony powiatowych urzędów pracy na praca.gov.pl, NIW, NFZ, BGK, sieć SPLOT. Zawsze sprawdź szczegóły w oficjalnym ogłoszeniu, bo instytucja może zmienić termin. Kształty województw: polska-geojson (MIT).</p>
      </div>
    </section>`;

  const szczegoly = n => {
    const podobne = aktywne.filter(m => m.slug !== n.slug && (m.program === n.program || m.adresaci.some(a => n.adresaci.includes(a))) && m.woj.some(w => n.woj.includes(w) || w === 'polska')).slice(0, 4);
    const wiersz = (k, v) => v ? `<div><dt>${k}</dt><dd>${v}</dd></div>` : '';
    const akapity = t => esc(t).split('\n').filter(Boolean).map(l => `<p>${l}</p>`).join('');
    const html = `<section class="section nb-detail"><div class="wrap nb-detail__grid">
        <div class="nb-detail__main">
          <p class="nb__tags">${tagi(n)} ${zostalo(n)}</p>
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
            <h2>Chcesz złożyć wniosek?</h2>
            <p>Sprawdzimy w regulaminie, czy spełniasz warunki, i napiszemy wniosek. Ocena szans jest bezpłatna.</p>
            <p><a class="btn btn--primary" href="/kontakt/?nabor=${encodeURIComponent(n.slug)}">Zapytaj o ten nabór</a></p>
            ${n.usluga ? `<p><a href="${n.usluga}">Zobacz, jak pomagamy w tym programie</a></p>` : ''}
          </div>
          <p><a href="/nabory/">Wszystkie nabory na mapie</a></p>
        </aside>
      </div></section>
      ${podobne.length ? `<section class="section section--white"><div class="wrap"><div class="section__head"><h2>Podobne nabory</h2></div><ol class="nb-list nb-list--grid">${podobne.map(karta).join('')}</ol></div></section>` : ''}`;
    return { html };
  };

  const opis = n => `${n.tytul}. ${termin(n)}. ${gdzie(n)}.${n.kwota ? ' Kwota ' + n.kwota + '.' : ''} Warunki, kto może składać i link do ogłoszenia.`.slice(0, 300);
  // Strona główna: najbliższe terminy w naborach dla naszych klientów (start, NGO, firmy)
  const wkrotce = ile => `<ol class="nb-list nb-list--grid">${aktywne.filter(n => n.status === 'trwajacy' && n.do && dniDo(n.do) >= 2 && (n.zrodloId === 'reczne' || ['start', 'kfs'].includes(n.rodzaj)))
    .sort((a, b) => a.do.localeCompare(b.do)).slice(0, ile).map(karta).join('')}</ol>`;
  return { strona, szczegoly, opis, aktywne, wkrotce };
}
