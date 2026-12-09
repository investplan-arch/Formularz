// Grafiki do udostępniania (1200x630) dla poradników: okładka z assets/img/foto + tytuł.
// Uruchom: node narzedzia/og/og.cjs  (wymaga Playwright i Chromium, zbudowanego dist-preview dla fontu)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..', '..', 'site');
const font = path.join(__dirname, '..', '..', 'dist-preview', 'assets', 'fonts', 'geist-latin-wght-normal.woff2');
const exe = fs.existsSync('/opt/pw-browsers/chromium') ? '/opt/pw-browsers/chromium' : undefined;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
(async () => {
  const b = await chromium.launch({ executablePath: exe });
  const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  for (const f of fs.readdirSync(path.join(root, 'content')).filter(f => /^wiedza-.+\.md$/.test(f))) {
    const file = path.join(root, 'content', f);
    let src = fs.readFileSync(file, 'utf8');
    const fm = src.split('---')[1];
    if (!/layout: article/.test(fm)) continue;
    const img = (fm.match(/^  image: (.+)$/m) || [])[1];
    const title = (fm.match(/^  title: (.+)$/m) || [])[1];
    const eyebrow = ((fm.match(/^  eyebrow: (.+)$/m) || [])[1] || 'Poradnik').replace(/^Wiedza$/, 'Poradnik');
    if (!img || !title) continue;
    const slug = f.replace(/^wiedza-|\.md$/g, '');
    const cover = path.join(root, 'assets', 'img', 'foto', img + '-1600.webp');
    const html = `<!doctype html><html><head><style>
@font-face{font-family:G;src:url(file://${font});unicode-range:U+0000-00FF}@font-face{font-family:G;src:url(file://${font.replace('latin-wght','latin-ext-wght')});unicode-range:U+0100-024F}
body{margin:0;width:1200px;height:630px;font-family:G;background:#0f1930 url(file://${cover}) right center/cover no-repeat;position:relative;overflow:hidden}
.s{position:absolute;inset:0;background:linear-gradient(90deg,rgba(13,22,42,1) 0%,rgba(13,22,42,.93) 45%,rgba(13,22,42,.15) 80%)}
.t{position:absolute;left:64px;top:80px;width:620px;color:#fff}
.e{color:#e0b86a;font-weight:600;letter-spacing:.14em;font-size:20px;text-transform:uppercase}
h1{font-size:${title.length > 70 ? 48 : 56}px;line-height:1.07;letter-spacing:-.03em;margin:18px 0 0;font-weight:700}
.b{position:absolute;left:64px;bottom:52px;color:#faf7f2;font-weight:600;font-size:22px}.b span{color:#e0b86a}
</style></head><body><div class="s"></div><div class="t"><div class="e">${esc(eyebrow)}</div><h1>${esc(title)}</h1></div><div class="b">Kapitałownia <span>·</span> kapitalownia.pl</div></body></html>`;
    const tmp = path.join(require('os').tmpdir(), 'og-' + slug + '.html');
    fs.writeFileSync(tmp, html);
    await p.goto('file://' + tmp); await p.waitForTimeout(250);
    const out = 'og-' + slug + '.png';
    if (slug !== 'feniks-poz') await p.screenshot({ path: path.join(root, 'assets', 'img', out) });
    if (!/^og: /m.test(fm)) { src = src.replace(/\n---\n/, `\nog: ${out}\n---\n`); fs.writeFileSync(file, src); }
    console.log(out);
  }
  await b.close();
})();
