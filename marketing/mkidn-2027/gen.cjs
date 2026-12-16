// Grafiki 1080x1350 do postów MKiDN 2027. Uruchom: cd /home/user/Formularz && node <ten plik> <katalog wyjściowy>
const { chromium } = require('playwright');
const fs=require('fs'),path=require('path');
const F='/home/user/Formularz/formularz-zasoby/';
const out=process.argv[2];
const SRC4='Na podstawie regulaminów programów (MKiDN, 13.12.2026)';
const SRC27='Na podstawie regulaminu programu (MKiDN, 13.12.2026)';
const nb=t=>t.replace(/(\d) (?=\d)/g,'$1&nbsp;').replace(/ (zł|mln|tys\.|roku|r\.)/g,'&nbsp;$1').replace(/(^| )([wzioaWZIOA]) /g,'$1$2&nbsp;').replace(/(\d) z&nbsp;/g,'$1&nbsp;z&nbsp;');
const posts=[
 {f:'01_ogolny',e:'Programy Ministra Kultury 2027',big:'4 nowe programy',h:'gry wideo, moda, design i nowe media',
  pts:['Dotacja od 25 000 do 400 000 zł','Dla firm, fundacji i stowarzyszeń z aktywną działalnością','Standardowo 20% budżetu to wkład własny w pieniądzu'],s:SRC4},
 {f:'02_gry_wideo',e:'Gry wideo 2027 · Program Ministra Kultury',big:'15 mln zł',h:'na polskie gry w 2027 roku',
  pts:['Prototyp, lokalizacja albo dostępność gry','Pełna produkcja i zakup sprzętu odpadają','W poprzedniej edycji dotację dostało 20 z 270 wniosków'],s:'Na podstawie regulaminu MKiDN z 13.12.2026 i list wyników IPK z edycji 2026'},
 {f:'03_moda',e:'Moda 2027 · Program Ministra Kultury',big:'30 z 789',h:'tyle wniosków o dotację na modę przeszło w poprzedniej edycji',
  pts:['Pula 2027 to 10 mln zł zamiast 4 mln zł','Nowa kolekcja w krótkiej serii, targi i showroomy','Regularna produkcja, sklep i zakup maszyn odpadają'],s:'Na podstawie list wyników IPK z edycji 2026 i regulaminu MKiDN z 13.12.2026'},
 {f:'04_design',e:'Design 2027 · Program Ministra Kultury',big:'5 mln zł',h:'w pierwszym osobnym programie dla designu',
  pts:['Prototyp produktu albo usługi z testami','Targi, wystawy i szkolenia branżowe','Masowa produkcja i wyposażenie pracowni odpadają'],s:SRC27},
 {f:'05_nowe_media',e:'Nowe media 2027 · Program Ministra Kultury',big:'3 mln zł',h:'to najmniejsza pula z czterech programów',
  pts:['XR, animacja, VFX, instalacje interaktywne','Prototyp, demo albo pokaz na festiwalu','Podcasty i regularna produkcja treści są wyłączone'],s:SRC27},
 {f:'06_piec_bledow',e:'Programy Ministra Kultury 2027',big:'5 powodów',h:'przez które wniosek odpada',sm:1,
  pts:['Osoba prywatna albo zawieszona firma','Zakup sprzętu w budżecie','Honorarium właściciela jednoosobowej firmy','Wkład własny liczony pracą zamiast pieniędzy','Zwykła produkcja na sprzedaż'],s:SRC4},
];
(async()=>{
 const b=await chromium.launch({executablePath:fs.existsSync('/opt/pw-browsers/chromium')?'/opt/pw-browsers/chromium':undefined});
 const pg=await b.newPage({viewport:{width:1080,height:1350}});
 for(const x of posts){
  const big=x.big.length>12?116:(x.big.length>8?164:176);
  const ps=x.sm?38:40, pp=x.sm?22:28;
  const html=`<!doctype html><html lang="pl"><head><meta charset="utf-8"><style>
@font-face{font-family:G;src:url(file://${F}geist-latin-wght-normal.woff2);font-weight:100 900;unicode-range:U+0000-00FF}
@font-face{font-family:G;src:url(file://${F}geist-latin-ext-wght-normal.woff2);font-weight:100 900;unicode-range:U+0100-024F,U+2000-206F}
@font-face{font-family:N;src:url(file://${F}newsreader-latin-wght-normal.woff2);font-weight:200 800;unicode-range:U+0000-00FF}
@font-face{font-family:N;src:url(file://${F}newsreader-latin-ext-wght-normal.woff2);font-weight:200 800;unicode-range:U+0100-024F,U+2000-206F}
*{box-sizing:border-box}body{margin:0;width:1080px;height:1350px;background:#10192b;font-family:G;color:#fff;position:relative;overflow:hidden}
.w{position:absolute;left:88px;right:88px;top:96px}
.e{color:#e0b86a;font-weight:600;letter-spacing:.11em;text-transform:uppercase;font-size:27px}
.r{width:96px;height:4px;background:#e0b86a;margin:38px 0 46px}
.big{font-weight:700;font-size:${big}px;line-height:1;letter-spacing:-.045em;font-variant-numeric:tabular-nums;white-space:nowrap}
.h{font-weight:600;font-size:50px;line-height:1.14;letter-spacing:-.02em;margin-top:22px;color:#faf7f2;text-wrap:balance;max-width:880px}
ol{list-style:none;margin:${x.sm?44:54}px 0 0;padding:0;border-bottom:2px solid #26324a}
li{display:flex;gap:30px;align-items:baseline;border-top:2px solid #26324a;padding:${pp}px 0;font-size:${ps}px;line-height:1.26;color:#e9e6df;font-weight:500}
li b{flex:0 0 52px;color:#e0b86a;font-weight:600;font-size:${ps-10}px;font-variant-numeric:tabular-nums;letter-spacing:.02em}
li span{text-wrap:balance}
.s{position:absolute;left:88px;right:88px;bottom:232px;font-family:N;font-size:24px;color:#9aa1b0}
.bar{position:absolute;left:0;right:0;bottom:92px;height:112px;background:#faf7f2;color:#10192b;display:flex;align-items:center;padding:0 88px;font-size:46px;font-weight:700;letter-spacing:-.025em}
.f{position:absolute;left:88px;bottom:32px;font-size:27px;font-weight:600;color:#faf7f2;letter-spacing:-.01em}
</style></head><body><div class="w"><div class="e">${x.e}</div><div class="r"></div><div class="big">${nb(x.big)}</div><div class="h">${nb(x.h)}</div>
<ol>${x.pts.map((p,i)=>`<li><b>0${i+1}</b><span>${nb(p)}</span></li>`).join('')}</ol></div>
<div class="s">${x.s}</div><div class="bar">Nabór do 18 stycznia 2027</div><div class="f">Kapitałownia</div></body></html>`;
  const t=path.join(out,x.f+'.html');fs.writeFileSync(t,html);
  await pg.goto('file://'+t);await pg.evaluate(()=>document.fonts.ready);await pg.waitForTimeout(300);
  await pg.evaluate(()=>{const w=document.querySelector('.w'),s=document.querySelector('.s');const gap=s.getBoundingClientRect().top-w.getBoundingClientRect().bottom;const lis=[...document.querySelectorAll('li')];if(gap>70){const add=Math.min(18,Math.floor((gap-50)/(lis.length*2+2)));lis.forEach(l=>{const c=parseFloat(getComputedStyle(l).paddingTop);l.style.padding=(c+add)+'px 0'});const ol=document.querySelector('ol');ol.style.marginTop=(parseFloat(getComputedStyle(ol).marginTop)+add*2)+'px'}});
  await pg.screenshot({path:path.join(out,x.f+'.png')});
  const ov=await pg.evaluate(()=>{const w=document.querySelector('.w').getBoundingClientRect(),s=document.querySelector('.s').getBoundingClientRect(),bg=document.querySelector('.big');return {dolTresci:Math.round(w.bottom),goraZrodla:Math.round(s.top),bigSzer:Math.round(bg.scrollWidth),fonty:[...document.fonts].filter(f=>f.status==='loaded').length}});
  console.log(x.f,JSON.stringify(ov));
 }
 await b.close();
})();
