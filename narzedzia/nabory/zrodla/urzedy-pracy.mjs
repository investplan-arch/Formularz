// Źródło: ogłoszenia powiatowych urzędów pracy na praca.gov.pl (wspólny system stron PSZ).
// Zbiera z aktualności nabory: KFS, środki na podjęcie działalności, refundacje, doposażenie, bony.
import { readFileSync } from 'node:fs';
import { pobierz, tekst, dekoduj, sleep, NIE_NABOR } from '../wspolne.mjs';

const { urzedy } = JSON.parse(readFileSync(new URL('../urzedy-pracy.json', import.meta.url), 'utf8'));

// Tytuł musi mówić o naborze wniosków na konkretną formę wsparcia
const NABOR = /nab[oó]r|przyjmowani\w* wniosk|sk[łl]adani\w* wniosk|wnioski (s[aą] )?przyjmowan|og[łl]asza\w*|termin\w* (sk[łl]adania|przyjmowania)/i;
const FORMA = [
  ['kfs', /KFS|Krajow\w+ Fundusz\w* Szkoleniow/i, 'Krajowy Fundusz Szkoleniowy', ['firma', 'ngo'], 'Dofinansowanie szkoleń, kursów i studiów pracowników oraz pracodawcy.'],
  ['start', /jednorazow\w+ [sś]rodk|podj[eę]ci\w* dzia[łl]alno|rozpocz[eę]ci\w* dzia[łl]alno|dotacj\w* na (otwarci|za[łl]o[żz]|dzia[łl]al)|[sś]rodk\w+ na podj/i, 'Środki na podjęcie działalności gospodarczej', ['start'], 'Bezzwrotne środki dla osób bezrobotnych na założenie firmy.'],
  ['doposazenie', /doposa[żz]|wyposa[żz]eni\w* (lub|i) doposa|wyposa[żz]eni\w* stanowisk/i, 'Refundacja wyposażenia stanowiska pracy', ['firma', 'ngo'], 'Zwrot kosztów wyposażenia stanowiska dla skierowanego bezrobotnego.'],
  ['refundacja', /refundacj|prace interwencyjn|roboty publiczn|sta[żz]\w*\b|bon\w* (zatrudnieniow|szkoleniow|na zasiedleni)|dofinansowani\w* wynagrodzeni/i, 'Refundacje i formy wsparcia dla pracodawców', ['firma', 'ngo', 'jst'], 'Refundacja kosztów zatrudnienia lub przygotowania zawodowego osób bezrobotnych.'],
  ['pfron', /PFRON|niepe[łl]nosprawn/i, 'Środki PFRON w urzędzie pracy', ['start', 'firma'], 'Środki dla osób z niepełnosprawnością na działalność albo dla pracodawców.']
];

const MIES = { stycznia: 1, lutego: 2, marca: 3, kwietnia: 4, maja: 5, czerwca: 6, lipca: 7, sierpnia: 8, wrze: 9, 'września': 9, pazdziernika: 10, 'października': 10, listopada: 11, grudnia: 12 };
function daty(t, rokDomyslny) {
  const wynik = [];
  const re = /(\d{1,2})[.\s](\d{1,2}|stycznia|lutego|marca|kwietnia|maja|czerwca|lipca|sierpnia|wrze[sś]nia|pa[zź]dziernika|listopada|grudnia)[.\s]*(\d{4})?/gi;
  for (const m of t.matchAll(re)) {
    const d = +m[1]; let mm = /^\d+$/.test(m[2]) ? +m[2] : MIES[m[2].toLowerCase().replace('wrześ', 'wrze').replace(/nia$/, 'nia')] || MIES[m[2].toLowerCase()];
    if (!mm && /^wrze/i.test(m[2])) mm = 9; if (!mm && /^pa/i.test(m[2])) mm = 10;
    const y = +(m[3] || rokDomyslny);
    if (d >= 1 && d <= 31 && mm >= 1 && mm <= 12 && y >= 2025 && y <= 2028) wynik.push(`${y}-${String(mm).padStart(2, '0')}-${String(d).padStart(2, '0')}`);
  }
  return wynik;
}

// Szuka zakresu „od … do …” albo „do dnia …” blisko słów o naborze
function termin(t, rok) {
  // „w dniach 28-29 października 2026” → „od 28 października 2026 do 29 października 2026”
  t = t.replace(/(\d{1,2})\s*[-–]\s*(\d{1,2})(\s+[a-ząćęłńóśźż]{4,}\s*(?:\d{4})?)/gi, (c, a, b, reszta) => daty('1' + reszta, rok).length ? `od ${a}${reszta} do ${b}${reszta}` : c);
  const zakres = t.match(/(?:w dniach|w terminie|w okresie|od dnia|od)\s+([^\n]{4,30}?)\s*(?:r\.)?\s*(?:do|–|-)\s*(?:dnia\s*)?([^\n]{4,30}?)(?:\s|r\.|,|$)/i);
  if (zakres) {
    const a = daty(zakres[1], rok)[0], b = daty(zakres[2], rok)[0];
    if (a && b && a <= b) {
      // „od 27.11 do 3.12.2027” przy literówce w roku: nabór w urzędzie pracy nie trwa ponad pół roku
      const dni = (new Date(b) - new Date(a)) / 864e5;
      return { od: a, do: dni > 200 ? a.slice(0, 4) + b.slice(4) : b };
    }
  }
  const doDnia = t.match(/(?:do dnia|do)\s+(\d{1,2}[.\s][^\n]{2,20})/i);
  if (doDnia) { const b = daty(doDnia[1], rok)[0]; if (b) return { od: null, do: b }; }
  return { od: null, do: null };
}

async function urzad(u, log) {
  const baza = `https://${u.sub}.praca.gov.pl`;
  const stron = [baza + '/', baza + '/rynek-pracy/aktualnosci'];
  const linki = new Map();
  for (const s of stron) {
    try {
      const html = await (await pobierz(s, {}, 2)).text();
      for (const [, href, tyt] of html.matchAll(/<a[^>]+href="((?:https?:\/\/[a-z0-9-]+\.praca\.gov\.pl)?\/-\/[^"#?]+)"[^>]*>([\s\S]{8,300}?)<\/a>/g)) {
        const tytul = dekoduj(tyt.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
        if (tytul.length < 12) continue;
        const url = new URL(href, baza).href;
        if (!linki.has(url)) linki.set(url, tytul);
      }
    } catch { /* brak strony aktualności w tym urzędzie */ }
  }
  const nabory = [];
  for (const [url, tytul] of linki) {
    const forma = FORMA.find(([, re]) => re.test(tytul));
    if (!forma || !NABOR.test(tytul + ' ' + url) || NIE_NABOR.test(tytul)) continue;
    try {
      const html = await (await pobierz(url, {}, 2)).text();
      const tresc = tekst(html.match(/<div[^>]+class="[^"]*journal-content-article[^"]*"[\s\S]*?<\/div>\s*<\/div>/i)?.[0] || html.match(/<main[\s\S]*?<\/main>/i)?.[0] || html);
      const opublikowano = html.match(/(\d{2}\.\d{2}\.\d{4})/)?.[1];
      const rok = opublikowano ? +opublikowano.slice(6) : new Date().getFullYear();
      const t = termin(tytul + '\n' + tresc.slice(0, 3000), rok);
      nabory.push({
        url, tytul: `${tytul}, PUP ${u.nazwa}`, od: t.od, do: t.do,
        zrodlo: `${u.sub}.praca.gov.pl`, program: forma[2], instytucja: `Powiatowy Urząd Pracy ${u.nazwa}`,
        woj: [u.woj], powiat: u.nazwa, adresaci: forma[3], forma: 'dotacja', rodzaj: forma[0],
        naCo: forma[4], kto: '', kwota: null, opublikowano: opublikowano ? opublikowano.split('.').reverse().join('-') : null
      });
    } catch (e) { log(`PUP ${u.sub}: pominięto ${url} (${e.message})`); }
    await sleep(250);
  }
  return nabory;
}

export async function zbierz({ log = console.log, rownolegle = 8, limit = Infinity } = {}) {
  const lista = urzedy.slice(0, limit);
  const wynik = []; let i = 0, bledy = 0;
  await Promise.all(Array.from({ length: rownolegle }, async () => {
    while (i < lista.length) {
      const u = lista[i++];
      try { wynik.push(...await urzad(u, log)); } catch (e) { bledy++; log(`PUP ${u.sub}: ${e.message}`); }
    }
  }));
  log(`Urzędy pracy: ${lista.length} sprawdzonych, ${wynik.length} ogłoszeń o naborach, ${bledy} błędów`);
  return [...new Map(wynik.map(n => [n.url, n])).values()];
}
