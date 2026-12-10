// Wspólne funkcje robota naborów.
export const UA = 'Mozilla/5.0 (compatible; KapitalowniaNabory/1.0; +https://kapitalownia.pl/nabory/)';
export const sleep = ms => new Promise(r => setTimeout(r, ms));

export async function pobierz(url, opts = {}, proby = 3) {
  for (let i = 1; ; i++) {
    try {
      const res = await fetch(url, { ...opts, headers: { 'User-Agent': UA, 'Accept-Language': 'pl', ...(opts.headers || {}) }, signal: AbortSignal.timeout(45000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res;
    } catch (e) {
      if (i >= proby) throw new Error(`${url}: ${e.message}`);
      await sleep(2000 * i);
    }
  }
}

const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', oacute: 'ó', Oacute: 'Ó', ndash: '–', mdash: '—', bdquo: '„', rdquo: '”', ldquo: '“', hellip: '…', bull: '•', middot: '·', sect: '§', deg: '°', euro: '€', laquo: '«', raquo: '»', lsquo: '‘', rsquo: '’', sbquo: '‚', shy: '', zwj: '', ensp: ' ', emsp: ' ', thinsp: ' ' };
export const dekoduj = s => String(s)
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
  .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&([a-z]+);/gi, (m, n) => ENT[n] ?? m);
export const tekst = html => dekoduj(String(html)
  .replace(/<(script|style)[\s\S]*?<\/\1>/gi, '')
  .replace(/<br\s*\/?>/gi, '\n').replace(/<\/(p|li|div|h\d|tr)>/gi, '\n')
  .replace(/<[^>]+>/g, ' '))
  .replace(/[ \t ]+/g, ' ').replace(/ *\n */g, '\n').replace(/\n{2,}/g, '\n').trim();

// 07.12.2026 -> 2026-12-07
export const dataISO = s => { const m = String(s || '').match(/(\d{2})\.(\d{2})\.(\d{4})/); return m ? `${m[3]}-${m[2]}-${m[1]}` : null; };

export const slug = t => {
  const s = t.replace(/^[\d.]+\s+/, '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ł/g, 'l')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  return s.length <= 70 ? s : s.slice(0, 71).replace(/-[^-]*$/, '');
};

// Województwa: identyfikatory zgodne z site/wojewodztwa.json
export const WOJ = {
  dolnoslaskie: ['dolnośląskie', /dolno[sś]l|dolnego [sś]l/i],
  'kujawsko-pomorskie': ['kujawsko-pomorskie', /kujaw/i],
  lubelskie: ['lubelskie', /lubelsk/i],
  lubuskie: ['lubuskie', /lubusk/i],
  lodzkie: ['łódzkie', /[łl][óo]dzk/i],
  malopolskie: ['małopolskie', /ma[łl]opol/i],
  mazowieckie: ['mazowieckie', /mazowsz|mazowieck/i],
  opolskie: ['opolskie', /(?<!wielk|ma[łl])opolsk|opolszczy/i],
  podkarpackie: ['podkarpackie', /podkarpac/i],
  podlaskie: ['podlaskie', /podlas/i],
  pomorskie: ['pomorskie', /(?<!zachodnio|kujawsko[ -]{1,3})pomor/i],
  slaskie: ['śląskie', /(?<!dolno)[sś]l[aą]sk/i],
  swietokrzyskie: ['świętokrzyskie', /[sś]wi[eę]tokrzy/i],
  'warminsko-mazurskie': ['warmińsko-mazurskie', /warmi/i],
  wielkopolskie: ['wielkopolskie', /wielkopol/i],
  zachodniopomorskie: ['zachodniopomorskie', /zachodniopomor|pomorza zachodniego/i]
};
// Najpierw nazwy złożone, żeby „Pomorza Zachodniego” nie trafiło do pomorskiego
const KOLEJNOSC = ['zachodniopomorskie', 'kujawsko-pomorskie', 'warminsko-mazurskie', 'dolnoslaskie', 'wielkopolskie', 'malopolskie', 'swietokrzyskie'];
export function wojZ(tekst) {
  const ids = [...KOLEJNOSC, ...Object.keys(WOJ).filter(k => !KOLEJNOSC.includes(k))];
  for (const id of ids) if (WOJ[id][1].test(tekst)) return id;
  return null;
}

// Kto może składać: rozpoznanie po słowach w ogłoszeniu
const ADRESACI = [
  ['start', /bezrobotn|os[oó]b(y|om)? (fizyczn\w+ )?(planuj|zamierzaj)|rozpocz[eę]ci\w* (dzia[łl]alno|w[łl]asnej)|za[łl]o[żz]eni\w* (firmy|dzia[łl]alno)|samozatrudni/i],
  ['firma', /przedsi[eę]bior|m[sś]p\b|mikro|ma[łl]ych i [sś]rednich|sp[oó][łl]k[ia]|dzia[łl]alno[sś][cć] gospodarcz/i],
  ['ngo', /organizacj\w* pozarz[aą]dow|stowarzysz|fundacj|ko[łl]\w* gospody|ochotnicz\w* stra[żz]|osp\b|podmiot\w* ekonomii spo[łl]/i],
  ['jst', /jednost\w* samorz[aą]du|\bjst\b|gmin[ayę]?\b|powiat|samorz[aą]d\w* wojew/i],
  ['rolnik', /rolni|gospodarstw\w* roln|producen\w* roln|ryb(ac|ołówst)/i],
  ['nauka', /uczelni|instytut\w* (badawcz|naukow)|jednost\w* naukow|szko[łl]\w* wy[żz]sz/i],
  ['zdrowie', /podmiot\w* leczniczy|szpital|opieki zdrowotnej|\bpoz\b/i]
];
export function adresaciZ(t) {
  return ADRESACI.filter(([, re]) => re.test(t)).map(([id]) => id);
}
export const ADRESACI_NAZWY = { start: 'Zakładam firmę', firma: 'Firmy', ngo: 'NGO, fundacje, OSP, KGW', jst: 'Samorządy', rolnik: 'Rolnicy', nauka: 'Uczelnie i nauka', zdrowie: 'Ochrona zdrowia' };

// Forma wsparcia
export function formaZ(t) {
  if (/po[żz]yczk/i.test(t) && !/dotacj|grant|dofinansowani/i.test(t)) return 'pozyczka';
  if (/por[eę]cze|gwarancj/i.test(t) && !/dotacj|grant/i.test(t)) return 'gwarancja';
  return 'dotacja';
}

export function status(od, doo, dzis = new Date().toISOString().slice(0, 10)) {
  if (od && od > dzis) return 'nadchodzacy';
  if (doo && doo < dzis) return 'zakonczony';
  return 'trwajacy';
}

// Komunikaty o wynikach, zamknięciu albo wstrzymaniu naboru to nie ogłoszenia naboru
export const NIE_NABOR = /rozpatrzeni|wynik|list[aąy] rankingow|rozstrzygni|zako[nń]czeni|zamkni[eę]ci|wstrzyma/i;

// Usuwa takie komunikaty, a ten sam nabór z urzędu pracy ogłoszony dwa razy
// (np. ogłoszenie i przedłużenie z tym samym terminem) zostawia raz, w nowszej wersji
export function oczyscNabory(lista) {
  const wynik = new Map();
  for (const n of lista) {
    if (NIE_NABOR.test(n.tytul)) continue;
    const k = n.powiat && n.rodzaj && n.do ? `${n.powiat}|${n.rodzaj}|${n.do}` : 'slug:' + n.slug + '|' + n.url;
    const byl = wynik.get(k);
    if (!byl || (n.dodano || '') > (byl.dodano || '')) wynik.set(k, n);
  }
  return [...wynik.values()];
}
