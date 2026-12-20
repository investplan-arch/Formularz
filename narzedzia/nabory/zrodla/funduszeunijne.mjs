// Źródło: lista ogłoszeń o naborach na funduszeunijne.gov.pl (Ministerstwo Funduszy i Polityki Regionalnej).
// Obejmuje programy krajowe (FENG, FERS, FEnIKS, FERC, FEPW), 16 programów regionalnych i inne.
import { pobierz, tekst, dekoduj, dataISO, wojZ, adresaciZ, formaZ, sleep } from '../wspolne.mjs';

const BAZA = 'https://www.funduszeunijne.gov.pl';
const LISTA = BAZA + '/strony/skorzystaj/nabory/';
const STATUS = { aktualny: 1198, planowany: 1197 };

async function sesja() {
  const res = await pobierz(LISTA);
  const html = await res.text();
  const token = html.match(/name="__RequestVerificationToken"[^>]*value="([^"]+)"/)?.[1];
  const id = html.match(/'id':\s*'?(\d+)/)?.[1] || '4073';
  const cookie = (res.headers.getSetCookie?.() || []).map(c => c.split(';')[0]).join('; ');
  if (!token) throw new Error('funduszeunijne: brak tokenu formularza');
  return { token, id, cookie };
}

async function strona(s, statusId, nr) {
  const body = new URLSearchParams({
    id: s.id, hashUrl: `domyslne=1/3762=${statusId}${nr > 1 ? `/strona=${nr}` : ''}`, typeOfDate: 'Data ostatniej publikacji',
    partialName: 'MIRNaboryWnioskow2Items', ctResultPagesAlias: 'MIRNaboryWnioskow', lang: 'pl',
    __RequestVerificationToken: s.token, reCaptchaToken: ''
  });
  const res = await pobierz(BAZA + '/umbraco/surface/FiltersSurface/GetNabory', {
    method: 'POST', body, headers: { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8', 'X-Requested-With': 'XMLHttpRequest', Cookie: s.cookie, Referer: LISTA }
  });
  const html = await res.text();
  const items = [...html.matchAll(/<li class="row">([\s\S]*?)<\/li>/g)].map(([, li]) => {
    const a = li.match(/<a href="([^"]+)" class="title">([\s\S]*?)<\/a>/);
    if (!a) return null;
    const daty = [...li.matchAll(/(\d{2}\.\d{2}\.\d{4})/g)].map(m => m[1]);
    return { url: new URL(a[1], BAZA).href, tytul: dekoduj(a[2]).replace(/\s+/g, ' ').trim(), od: dataISO(daty[0]), do: dataISO(daty[1]) };
  }).filter(Boolean);
  const stron = +(html.match(/STRONA NUMER[\s\S]*?\d+\s*z\s*(\d+)/i)?.[1] || html.match(/(\d+)\s*z\s*(\d+)\s*<\/span>/)?.[2] || 1);
  return { items, stron };
}

const sekcja = (t, od, ...doo) => {
  const i = t.indexOf(od); if (i < 0) return '';
  const reszta = t.slice(i + od.length);
  const k = Math.min(...doo.map(d => { const j = reszta.indexOf(d); return j < 0 ? Infinity : j; }));
  return reszta.slice(0, k === Infinity ? 1500 : k).trim();
};

async function szczegoly(n) {
  const html = await (await pobierz(n.url)).text();
  const t = tekst(html.match(/<main[\s\S]*?<\/main>/i)?.[0] || html);
  const kto = sekcja(t, 'Kto może składać wnioski?', 'Na co można otrzymać', 'Finanse', 'Niezbędne dokumenty');
  const naCo = sekcja(t, 'Na co można otrzymać dofinansowanie/wsparcie?', 'Finanse', 'Niezbędne dokumenty', 'Inne ważne');
  const finanse = sekcja(t, '\nFinanse\n', 'Niezbędne dokumenty', 'Inne ważne');
  const intro = t.match(/ogłasza nabór[^\n]{0,600}/)?.[0] || '';
  const numer = intro.match(/nr\s+([A-Z][A-Z0-9.\-/]+)/)?.[1] || null;
  const kwota = finanse.match(/(?:Kwota przeznaczona na dofinansowanie[^\n]*\n)?([\d\s.,]+(?:\d{3})(?:,\d{2})?\s*(?:PLN|zł|EUR|euro))/i)?.[1]?.replace(/\s+/g, ' ').trim() || null;
  return { kto, naCo, kwota, numer, intro };
}

export async function zbierz({ log = console.log, limitSzczegolow = Infinity } = {}) {
  const s = await sesja();
  const wynik = [];
  for (const [nazwa, statusId] of Object.entries(STATUS)) {
    let nr = 1, stron = 1;
    do {
      const r = await strona(s, statusId, nr);
      stron = Math.max(stron, r.stron);
      wynik.push(...r.items);
      log(`funduszeunijne ${nazwa}: strona ${nr}/${stron}, ${r.items.length} naborów`);
      nr++; await sleep(700);
    } while (nr <= stron && nr <= 60);
  }
  const unikalne = [...new Map(wynik.map(n => [n.url, n])).values()];
  const doSzczegolow = unikalne.slice(0, limitSzczegolow);
  let i = 0, gotowe = 0;
  // Szczegóły pobieramy w 4 wątkach, z krótką przerwą, żeby nie obciążać serwera ministerstwa
  await Promise.all(Array.from({ length: 4 }, async () => {
    while (i < doSzczegolow.length) {
      const n = doSzczegolow[i++];
      try {
        const d = await szczegoly(n);
        const program = n.tytul.split(', ').slice(1).join(', ') || null;
        const regionalny = program && !/Polski Wschodniej|Nowoczesnej|Rozwoju Społecznego|Infrastruktur|Cyfrow|Rybactw|Pomoc Techniczn|Interreg|Fundusz\w* Sprawiedliwej/i.test(program);
        const woj = regionalny ? wojZ(program) : null;
        Object.assign(n, {
          zrodlo: 'funduszeunijne.gov.pl', program, numer: d.numer, kwota: d.kwota,
          woj: woj ? [woj] : (/Polski Wschodniej/.test(program || '') ? ['lubelskie', 'podkarpackie', 'podlaskie', 'swietokrzyskie', 'warminsko-mazurskie'] : ['polska']),
          adresaci: adresaciZ(d.kto), forma: formaZ(n.tytul + ' ' + d.naCo.slice(0, 400)),
          kto: d.kto.slice(0, 700), naCo: d.naCo.slice(0, 700)
        });
      } catch (e) {
        log(`funduszeunijne: pominięto szczegóły ${n.url} (${e.message})`);
        Object.assign(n, { zrodlo: 'funduszeunijne.gov.pl', woj: ['polska'], adresaci: [], forma: 'dotacja' });
      }
      if (++gotowe % 25 === 0) log(`funduszeunijne: szczegóły ${gotowe}/${doSzczegolow.length}`);
      await sleep(300);
    }
  }));
  for (const n of unikalne.slice(limitSzczegolow)) Object.assign(n, { zrodlo: 'funduszeunijne.gov.pl', woj: [wojZ(n.tytul) || 'polska'], adresaci: [], forma: 'dotacja' });
  return unikalne;
}
