// Jednorazowo: zamienia GeoJSON województw na ścieżki SVG w site/wojewodztwa.json.
// Źródło: github.com/ppatrzyk/polska-geojson (licencja MIT), plik wojewodztwa-min.geojson.
// Użycie: node narzedzia/nabory/mapa.mjs ścieżka/do/wojewodztwa-min.geojson
import { readFileSync, writeFileSync } from 'node:fs';

const geo = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const W = 600;
// Rzut równoodległościowy z poprawką na szerokość geograficzną Polski (cos 52°)
const k = Math.cos(52 * Math.PI / 180);
const pts = geo.features.flatMap(f => (f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates).flat(1).flat(1));
const minX = Math.min(...pts.map(p => p[0])), maxX = Math.max(...pts.map(p => p[0]));
const minY = Math.min(...pts.map(p => p[1])), maxY = Math.max(...pts.map(p => p[1]));
const s = W / ((maxX - minX) * k);
const H = Math.round((maxY - minY) * s);
const xy = ([lon, lat]) => [((lon - minX) * k * s).toFixed(1), ((maxY - lat) * s).toFixed(1)];
const slug = n => n.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l').replace(/[^a-z]+/g, '-');

const wojewodztwa = geo.features.map(f => {
  const polys = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates;
  // Uproszczenie: pomijamy punkty bliżej niż 1,5 px od poprzedniego
  const simplify = ring => {
    const a = ring.map(xy).map(p => p.map(Number)), kept = [a[0]];
    for (let i = 1; i < a.length; i++) {
      const q = kept[kept.length - 1];
      if (i === a.length - 1 || Math.hypot(a[i][0] - q[0], a[i][1] - q[1]) >= 1.5) kept.push(a[i]);
    }
    return kept.map(p => p.map(v => Math.round(v)));
  };
  const d = polys.map(poly => poly.map(ring => 'M' + simplify(ring).map(p => p.join(',')).join('L') + 'Z').join('')).join('');
  // Środek do podpisu: średnia punktów zewnętrznego pierścienia największego wielokąta
  const ring = polys.sort((a, b) => b[0].length - a[0].length)[0][0];
  const c = xy([ring.reduce((a, p) => a + p[0], 0) / ring.length, ring.reduce((a, p) => a + p[1], 0) / ring.length]);
  return { id: slug(f.properties.nazwa), nazwa: f.properties.nazwa, d, x: +c[0], y: +c[1] };
}).sort((a, b) => a.nazwa.localeCompare(b.nazwa, 'pl'));

writeFileSync(new URL('../../site/wojewodztwa.json', import.meta.url), JSON.stringify({ zrodlo: 'github.com/ppatrzyk/polska-geojson (MIT)', viewBox: `0 0 ${W} ${H}`, wojewodztwa }) + '\n');
console.log(`Zapisano ${wojewodztwa.length} województw, viewBox 0 0 ${W} ${H}`);
