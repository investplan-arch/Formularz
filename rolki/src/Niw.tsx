import React from 'react';
import {
  AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig,
} from 'remotion';
import slowa from '../scenariusze/niw-slowa.json';

// Rolka „Masz fundację albo stowarzyszenie?”, nabór NIW (PROO 1a 2027), lektor Piper bass
// Fakty: regulaminy/proo_2027_regulamin.txt (ścieżka 1, 30 do 50 tys. zł, rejestracja przed 1.11.2024),
// fakty.json (nabór do 16.12.2026 do 12.00). Stan na 4.12.2026.
const C = { navy: '#10192b', navy2: '#18264a', blue: '#2256ee', cream: '#faf7f2', muted: '#aab6cd', green: '#2fbf71', red: '#e5484d' };
const FPS = 30;
const s = (sec: number) => Math.round(sec * FPS);
type Slowo = { w: string; s: number; e: number };

const SCENY = [
  { od: 0, do: 3.83 },
  { od: 3.83, do: 12.27 },
  { od: 12.27, do: 19.3 },
  { od: 19.3, do: 28.64 },
  { od: 28.64, do: 33.41 },
];
const KONIEC = 33.41;
export const NIW_DLUGOSC = s(35.1);

const fontCss = `
@font-face { font-family: "Geist"; src: url(${staticFile('fonts/geist-latin-wght-normal.woff2')}) format("woff2"); font-weight: 100 900; }
@font-face { font-family: "Geist"; src: url(${staticFile('fonts/geist-latin-ext-wght-normal.woff2')}) format("woff2"); font-weight: 100 900; unicode-range: U+0100-02AF; }
@font-face { font-family: "Newsreader"; src: url(${staticFile('fonts/newsreader-latin-wght-normal.woff2')}) format("woff2"); font-weight: 200 800; }
@font-face { font-family: "Newsreader"; src: url(${staticFile('fonts/newsreader-latin-ext-wght-normal.woff2')}) format("woff2"); font-weight: 200 800; unicode-range: U+0100-02AF; }
`;
const pop = (f: number, start: number, fps: number, d = 12) => spring({ frame: f - start, fps, config: { damping: d, stiffness: 180 } });

// Tło: granat z wolno płynącymi plamami światła i siatką
const Tlo: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const plama = (x: number, y: number, r: number, kolor: string) => (
    <div style={{ position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%', background: kolor, filter: 'blur(120px)' }} />
  );
  return (
    <AbsoluteFill style={{ background: `linear-gradient(170deg, ${C.navy2} 0%, ${C.navy} 60%)`, overflow: 'hidden' }}>
      {plama(200 + Math.sin(t / 2) * 160, 400 + Math.cos(t / 3) * 120, 360, 'rgba(34,86,238,0.55)')}
      {plama(900 + Math.cos(t / 2.5) * 140, 1500 + Math.sin(t / 2) * 160, 420, 'rgba(34,86,238,0.35)')}
      {plama(700 + Math.sin(t / 1.7) * 100, 900, 220, 'rgba(47,191,113,0.12)')}
      <AbsoluteFill style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.045) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,0.045) 2px, transparent 2px)',
        backgroundSize: '90px 90px', transform: `translateY(${(f * 0.6) % 90}px)`,
      }} />
    </AbsoluteFill>
  );
};

const Etykieta: React.FC<{ tekst: string; start?: number }> = ({ tekst, start = 0 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return <div style={{ alignSelf: 'center', background: C.blue, color: C.cream, borderRadius: 99, padding: '12px 34px', fontFamily: 'Geist', fontWeight: 700, fontSize: 42, letterSpacing: 2, transform: `scale(${pop(f, start, fps)})`, marginBottom: 30 }}>{tekst}</div>;
};

// Hook: dwie ikony organizacji wjeżdżają z boków, znak zapytania pulsuje
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a = pop(f, 0, fps, 10), b = pop(f, 6, fps, 10);
  const karta = (tekst: string, p: number, kier: number) => (
    <div style={{ transform: `translateX(${(1 - p) * 700 * kier}px) rotate(${kier * -4}deg)`, background: 'rgba(250,247,242,0.96)', color: C.navy, borderRadius: 30, padding: '26px 40px', fontFamily: 'Geist', fontWeight: 800, fontSize: 58, boxShadow: '0 24px 70px rgba(0,0,0,0.45)' }}>{tekst}</div>
  );
  return (
    <AbsoluteFill style={{ alignItems: 'center', paddingTop: 330, flexDirection: 'column', gap: 30 }}>
      {karta('Fundacja', a, -1)}
      {karta('Stowarzyszenie', b, 1)}
      <div style={{ marginTop: 10, fontFamily: 'Geist', fontWeight: 900, fontSize: 200, color: C.blue, transform: `scale(${pop(f, 14, fps, 8) * (1 + 0.06 * Math.sin(f / 4))})`, textShadow: '0 0 60px rgba(34,86,238,0.8)' }}>?</div>
    </AbsoluteFill>
  );
};

// Kalendarz z datą końca naboru
const Kalendarz: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = pop(f, 4, fps);
  const zegar = pop(f, s(6.68), fps);
  return (
    <AbsoluteFill style={{ alignItems: 'center', paddingTop: 300, flexDirection: 'column' }}>
      <Etykieta tekst="NABÓR NIW" />
      <div style={{ transform: `translateY(${(1 - p) * 140}px) rotate(${(1 - p) * 8}deg)`, opacity: p, width: 560, borderRadius: 40, overflow: 'hidden', boxShadow: '0 30px 90px rgba(0,0,0,0.5)', fontFamily: 'Geist' }}>
        <div style={{ background: C.red, color: C.cream, textAlign: 'center', fontWeight: 800, fontSize: 56, padding: '18px 0', letterSpacing: 6 }}>GRUDZIEŃ</div>
        <div style={{ background: C.cream, color: C.navy, textAlign: 'center', fontWeight: 900, fontSize: 260, lineHeight: 1.05, padding: '10px 0 24px' }}>16</div>
      </div>
      <div style={{ marginTop: 34, transform: `scale(${zegar})`, background: 'rgba(16,25,43,0.85)', border: `4px solid ${C.blue}`, color: C.cream, borderRadius: 24, padding: '12px 36px', fontFamily: 'Geist', fontWeight: 800, fontSize: 64 }}>do godz. 12.00</div>
    </AbsoluteFill>
  );
};

// Licznik do 50 000 zł zsynchronizowany ze słowem „50”
const Licznik: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const od = s(0.4), doo = s(3.1);
  const v = interpolate(f, [od, doo], [0, 50000], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
  const done = f >= doo;
  return (
    <AbsoluteFill style={{ alignItems: 'center', paddingTop: 380, flexDirection: 'column' }}>
      <Etykieta tekst="PROO 1a" start={2} />
      <div style={{ fontFamily: 'Geist', fontWeight: 900, fontSize: 168, color: C.cream, letterSpacing: -4, textShadow: '0 10px 40px rgba(0,0,0,0.5)', transform: `scale(${done ? 1 + 0.08 * (1 - pop(f, doo, fps)) : 1})` }}>
        {Math.round(v).toLocaleString('pl-PL').replace(/\s/g, ' ')} zł
      </div>
      <div style={{ fontFamily: 'Geist', fontWeight: 600, fontSize: 48, color: C.cream, marginTop: 14, background: 'rgba(34,86,238,0.35)', padding: '10px 30px', borderRadius: 20, opacity: pop(f, doo, fps) }}>od 30 do 50 tys. zł na rozwój</div>
    </AbsoluteFill>
  );
};

const Warunki: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const punkty: [string, number][] = [['Rejestracja przed 1.11.2024', 0.3], ['Bez progu przychodu', 7.1]];
  return (
    <AbsoluteFill style={{ paddingTop: 400, paddingLeft: 90, paddingRight: 70, flexDirection: 'column', gap: 40 }}>
      {punkty.map(([t, kiedy]) => {
        const st = s(kiedy);
        const p = pop(f, st, fps);
        const tick = pop(f, st + 8, fps, 9);
        return (
          <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 30, opacity: p, transform: `translateX(${(1 - p) * -90}px)`, background: 'rgba(16,25,43,0.75)', borderRadius: 30, padding: '24px 30px' }}>
            <div style={{ flex: '0 0 96px', height: 96, borderRadius: 26, background: C.green, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${tick})` }}>
              <svg width={56} height={56} viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6.5" stroke="#fff" strokeWidth={3.4} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </div>
            <div style={{ fontFamily: 'Geist', fontWeight: 800, fontSize: 60, lineHeight: 1.1, color: C.cream }}>{t}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

const Cta: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = pop(f, s(0.5), fps);
  const puls = 1 + 0.045 * Math.sin((f - s(1.2)) / 4) * (f > s(1.2) ? 1 : 0);
  return (
    <AbsoluteFill style={{ alignItems: 'center', paddingTop: 330, flexDirection: 'column' }}>
      <div style={{ fontFamily: 'Newsreader', fontSize: 66, color: C.cream, opacity: pop(f, 0, fps) }}>Napisz w wiadomości</div>
      <div style={{ marginTop: 30, transform: `scale(${p * puls})`, background: C.blue, color: C.cream, fontFamily: 'Geist', fontWeight: 900, fontSize: 210, letterSpacing: 12, padding: '10px 80px 24px', borderRadius: 50, boxShadow: '0 30px 90px rgba(34,86,238,0.6)' }}>NIW</div>
      <div style={{ marginTop: 34, display: 'flex', alignItems: 'center', gap: 18, opacity: pop(f, s(1.4), fps) }}>
        <Img src={staticFile('logo.png')} style={{ width: 70, height: 70 }} />
        <span style={{ fontFamily: 'Geist', fontWeight: 700, fontSize: 46, color: C.cream, letterSpacing: 2 }}>Kapitałownia</span>
      </div>
    </AbsoluteFill>
  );
};

// Napisy słowo po słowie, bieżące słowo na niebieskim tle
const Napisy: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const w = slowa as Slowo[];
  const strony: Slowo[][] = [];
  let cur: Slowo[] = [];
  w.forEach((x, i) => {
    cur.push(x);
    if (cur.length >= 3 || /[.,?]$/.test(x.w) || i === w.length - 1) { strony.push(cur); cur = []; }
  });
  const strona = strony.find((p, i) => t >= p[0].s - 0.05 && t < (strony[i + 1]?.[0].s ?? p[p.length - 1].e + 0.4) - 0.05);
  if (!strona || t > KONIEC) return null;
  const hook = t < SCENY[1].od;
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'flex-start', paddingTop: hook ? 1240 : 1290 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px 18px', padding: '0 70px', maxWidth: 1080 }}>
        {strona.map((x) => {
          const ostatnie = [...strona].reverse().find((y) => t >= y.s);
          const aktywne = ostatnie === x && t < x.e + 0.25;
          const wej = interpolate(t, [x.s - 0.02, x.s + 0.12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          return (
            <span key={x.s} style={{
              fontFamily: 'Geist', fontWeight: 900, fontSize: hook ? 86 : 84, lineHeight: 1.1, textTransform: hook ? 'uppercase' : 'none',
              color: C.cream, opacity: t >= x.s - 0.02 ? 1 : 0, transform: `scale(${0.7 + 0.3 * wej + (aktywne ? 0.06 : 0)})`,
              background: aktywne ? C.blue : 'transparent', borderRadius: 18, padding: '2px 16px',
              textShadow: aktywne ? 'none' : '0 6px 24px rgba(0,0,0,0.75)', whiteSpace: 'pre',
            }}>{x.w.replace(/[.,]$/, '')}</span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const Koniec: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a = (d: number) => spring({ frame: f - d * fps, fps, config: { damping: 200 } });
  return (
    <AbsoluteFill style={{ background: C.navy, alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
      <Img src={staticFile('logo.png')} style={{ width: 300, height: 300, opacity: a(0), transform: `scale(${0.85 + 0.15 * a(0)})` }} />
      <div style={{ marginTop: 50, fontFamily: 'Geist', fontWeight: 800, fontSize: 60, letterSpacing: 3, color: C.cream, opacity: a(0.2) }}>KAPITAŁOWNIA</div>
      <div style={{ marginTop: 20, fontFamily: 'Geist', fontSize: 42, color: C.muted, opacity: a(0.4) }}>kapitalownia.pl</div>
    </AbsoluteFill>
  );
};

const NAKLADKI: React.FC[] = [Hook, Kalendarz, Licznik, Warunki, Cta];

export const Niw: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: C.navy }}>
      <style>{fontCss}</style>
      <Tlo />
      {SCENY.map((sc, i) => {
        const N = NAKLADKI[i];
        return <Sequence key={i} from={s(sc.od)} durationInFrames={s(sc.do - sc.od)}><N /></Sequence>;
      })}
      <Sequence from={s(KONIEC)}><Koniec /></Sequence>
      <Napisy />
      <div style={{ position: 'absolute', left: 80, top: 120, display: 'flex', alignItems: 'center', gap: 18, opacity: f < s(KONIEC) ? 1 : 0 }}>
        <Img src={staticFile('logo.png')} style={{ width: 76, height: 76 }} />
        <span style={{ color: C.cream, fontFamily: 'Geist', fontWeight: 700, fontSize: 30, letterSpacing: 2 }}>KAPITAŁOWNIA</span>
      </div>
      <div style={{ position: 'absolute', left: 80, right: 80, top: 80, height: 7, borderRadius: 4, background: 'rgba(255,255,255,0.22)' }}>
        <div style={{ width: `${(f / NIW_DLUGOSC) * 100}%`, height: '100%', borderRadius: 4, background: C.blue }} />
      </div>
      <Audio src={staticFile('audio/niw.wav')} />
    </AbsoluteFill>
  );
};
