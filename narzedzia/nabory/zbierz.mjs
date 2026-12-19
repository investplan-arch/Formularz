// Robot naborów Kapitałowni. Zbiera aktualne nabory ze wszystkich źródeł i zapisuje site/nabory.json.
// Uruchamiany codziennie przez .github/workflows/nabory.yml, ręcznie: node narzedzia/nabory/zbierz.mjs
// Opcje: --szybko (mało stron, do testów), --bez=funduszeunijne,urzedy-pracy
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { slug, status, oczyscNabory } from './wspolne.mjs';
import * as funduszeunijne from './zrodla/funduszeunijne.mjs';
import * as urzedyPracy from './zrodla/urzedy-pracy.mjs';

const args = process.argv.slice(2);
const szybko = args.includes('--szybko');
const bez = (args.find(a => a.startsWith('--bez=')) || '').slice(6).split(',');
const plik = new URL('../../site/nabory.json', import.meta.url);
const dzis = new Date().toISOString().slice(0, 10);
const log = m => console.log(m);

const poprzednie = existsSync(plik) ? JSON.parse(readFileSync(plik, 'utf8')).nabory : [];
const zrodla = [
  ['funduszeunijne', () => funduszeunijne.zbierz({ log, limitSzczegolow: szybko ? 15 : Infinity })],
  ['urzedy-pracy', () => urzedyPracy.zbierz({ log: m => /pominięto/.test(m) || log(m), limit: szybko ? 25 : Infinity })]
];

const zebrane = [];
const raport = {};
for (const [nazwa, fn] of zrodla) {
  if (bez.includes(nazwa)) continue;
  try {
    const r = await fn();
    zebrane.push(...r); raport[nazwa] = r.length;
  } catch (e) {
    // Gdy źródło nie odpowiada, zostawiamy jego nabory z poprzedniego dnia
    log(`Źródło ${nazwa} nie odpowiedziało (${e.message}), zostają dane z poprzedniego zbierania`);
    const stare = poprzednie.filter(n => n.zrodloId === nazwa);
    zebrane.push(...stare); raport[nazwa] = `błąd, ${stare.length} z poprzedniego dnia`;
  }
}
const reczne = JSON.parse(readFileSync(new URL('./reczne.json', import.meta.url), 'utf8')).nabory.map(n => ({ ...n, zrodlo: 'Kapitałownia, sprawdzone ręcznie', zrodloId: 'reczne' }));

const zrodloId = n => n.zrodloId || (n.zrodlo === 'funduszeunijne.gov.pl' ? 'funduszeunijne' : /praca\.gov\.pl/.test(n.zrodlo) ? 'urzedy-pracy' : 'inne');
const pierwszeWidziane = new Map(poprzednie.map(n => [n.url, n.dodano]));
// Adresy zarezerwowane dla stron zbiorczych (województwa i rodzaje naborów)
const uzyte = new Set([...JSON.parse(readFileSync(new URL('../../site/wojewodztwa.json', import.meta.url), 'utf8')).wojewodztwa.map(w => w.id), 'kfs', 'dotacje-na-start', 'dla-organizacji', 'dla-firm']);
// Myślniki wtrąceniowe z ogłoszeń zamieniamy na przecinki (styl strony)
const czysc = t => t ? String(t).replace(/\s+[–—]\s+/g, ', ').replace(/\s+-\s+/g, ', ').replace(/[ \t]+/g, ' ').trim() : t;
const tytuly = new Map();
// Ten sam tytuł w dwóch naborach (np. dwa nabory KFS w jednym urzędzie) dostaje numer
const unikalny = t => { const k = (tytuly.get(t) || 0) + 1; tytuly.set(t, k); return k > 1 ? `${t} (${k})` : t; };
const naboryWszystkie = [...reczne, ...zebrane].map(n => {
  const st = n.ciagly ? 'ciagly' : status(n.od, n.do, dzis);
  let s = n.id || slug(n.tytul);
  while (uzyte.has(s)) s = s.replace(/(-\d+)?$/, m => '-' + ((+m.slice(1) || 1) + 1));
  uzyte.add(s);
  return {
    slug: s, tytul: unikalny(czysc(n.tytul)), program: czysc(n.program) || null, instytucja: n.instytucja || null, numer: n.numer || null,
    od: n.od || null, do: n.do || null, godzina: n.godzina || null, status: st,
    woj: n.woj?.length ? n.woj : ['polska'], powiat: n.powiat || null,
    adresaci: n.adresaci || [], forma: n.forma || 'dotacja', rodzaj: n.rodzaj || null,
    kwota: czysc(n.kwota) || null, naCo: czysc(n.naCo) || '', kto: czysc(n.kto) || '',
    url: n.url, zrodlo: n.zrodlo, zrodloId: zrodloId(n), usluga: n.usluga || null,
    dodano: pierwszeWidziane.get(n.url) || dzis
  };
})
  // Zakończone pokazujemy jeszcze 14 dni, nabory z urzędów pracy bez terminu tylko 45 dni od pierwszego zobaczenia.
  // Programy krajowe dodane ręcznie (PROO, NOWEFIO, SPLOT, FEnIKS) zostają do roku po terminie: ich strony mają ruch z Google
  // i wracają w kolejnych edycjach, więc nie mogą znikać ani wypadać z indeksu.
  .filter(n => n.status !== 'zakonczony' || (n.do && (new Date(dzis) - new Date(n.do)) / 864e5 <= (n.zrodloId === 'reczne' ? 365 : 14)))
  .filter(n => n.do || n.status === 'ciagly' || n.zrodloId !== 'urzedy-pracy' || (new Date(dzis) - new Date(n.dodano)) / 864e5 <= 45)
  .sort((a, b) => (a.status === 'zakonczony') - (b.status === 'zakonczony') || String(a.do || '9999').localeCompare(String(b.do || '9999')) || a.tytul.localeCompare(b.tytul, 'pl'));

const nabory = oczyscNabory(naboryWszystkie);
const licz = s => nabory.filter(n => n.status === s).length;
writeFileSync(plik, JSON.stringify({ zebrano: new Date().toISOString(), raport, nabory }, null, 0) + '\n');
log(`Zapisano ${nabory.length} naborów: trwające ${licz('trwajacy')}, nadchodzące ${licz('nadchodzacy')}, ciągłe ${licz('ciagly')}, zakończone ${licz('zakonczony')}. Źródła: ${JSON.stringify(raport)}`);
