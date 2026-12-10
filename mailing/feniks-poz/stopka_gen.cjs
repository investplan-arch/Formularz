// Stopka graficzna do maili FEnIKS v2. Uruchom: node mailing/feniks-poz/stopka_gen.cjs mailing/feniks-poz/stopka.png (wymaga dist-preview z fontami).
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const R='/home/user/Formularz';const f=R+'/dist-preview/assets/fonts/geist-latin-wght-normal.woff2';
const logo=fs.readFileSync(R+'/site/assets/img/logo-znak-jasny.svg','utf8');
const html=`<html><head><meta charset=utf-8><style>@font-face{font-family:G;src:url(file://${f});unicode-range:U+0000-00FF}@font-face{font-family:G;src:url(file://${f.replace('latin-wght','latin-ext-wght')});unicode-range:U+0100-024F}
body{margin:0;background:#fff}#s{display:inline-flex;align-items:center;gap:16px;padding:14px 18px;font-family:G;background:#fff}
.l{width:54px;height:54px;background:#10192b;border-radius:4px;display:flex;align-items:center;justify-content:center}.l svg{width:34px;height:38px}
.bar{width:2px;height:54px;background:#e0b86a}.n{font-weight:700;font-size:20px;color:#10192b;letter-spacing:-.01em}
.t{font-size:13px;color:#52545a;margin-top:2px}.w{font-size:14px;font-weight:600;color:#1a44c4;margin-top:4px}</style></head><body>
<div id=s><div class=l>${logo}</div><div class=bar></div><div><div class=n>Kapitałownia</div><div class=t>Wnioski o dotacje i pożyczki dla firm</div><div class=w>kapitalownia.pl</div></div></div></body></html>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({deviceScaleFactor:2});fs.writeFileSync(require('os').tmpdir()+'/stopka.html',html);await p.goto('file://'+require('os').tmpdir()+'/stopka.html');await p.waitForTimeout(400);
await (await p.$('#s')).screenshot({path:process.argv[2]});await b.close();})();
