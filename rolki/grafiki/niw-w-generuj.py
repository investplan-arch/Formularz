import os
os.chdir('/home/user/Formularz/rolki/grafiki')
src=open('nowefio-2027-post.html').read()
ff="\n".join(l for l in src.splitlines() if '@font-face' in l)
logo_svg=src.split('<div class="marka">')[1].split('KAPITAŁOWNIA</div>')[0]
def fnt(name,file,w=400):
    return f'@font-face{{font-family:"{name}";src:url(fonty/{file}-latin-{w}-normal.woff2);font-weight:{w}}}@font-face{{font-family:"{name}";src:url(fonty/{file}-latin-ext-{w}-normal.woff2);font-weight:{w};unicode-range:U+0100-02AF}}'
F=ff+fnt("Anton","anton")+fnt("Caveat","caveat",700)+fnt("Caveat","caveat",400)+fnt("Kalam","kalam",700)
def page(css,body):
    return f'<!doctype html><html lang="pl"><head><meta charset="utf-8"><style>{F}*{{margin:0;padding:0;box-sizing:border-box}}html,body{{width:1080px;height:1350px;overflow:hidden}}body{{position:relative;font-family:Geist}}{css}</style></head><body>{body}</body></html>'
def marka(color):
    return f'<div class="marka">{logo_svg.replace("#faf7f2",color)}KAPITAŁOWNIA</div>'
MK='.marka{display:flex;align-items:center;gap:12px;font-size:22px;letter-spacing:3px;font-weight:700}.marka svg{height:32px;width:auto}'

# 1 KALENDARZ
c1=MK+'''
body{background:#e9e4da;background-image:radial-gradient(circle at 30% 20%,#f3efe7,#ddd6ca 80%)}
.cal{position:absolute;left:190px;top:90px;width:700px;height:740px;background:#fffdf8;transform:rotate(-3deg);box-shadow:0 2px 0 #e6e0d4,0 30px 60px rgba(40,30,10,.22),0 6px 14px rgba(40,30,10,.12);border-radius:6px}
.cal .head{height:150px;background:#c8312b;border-radius:6px 6px 0 0;color:#fff;display:flex;align-items:center;justify-content:center;font-family:Anton;font-size:70px;letter-spacing:6px}
.cal .rings{position:absolute;top:-26px;left:0;right:0;display:flex;justify-content:space-around;padding:0 110px}
.cal .rings i{width:22px;height:60px;border-radius:12px;background:linear-gradient(90deg,#777,#ddd,#888);display:block}
.cal .d{font-family:Anton;font-size:420px;line-height:1;text-align:center;color:#1a1a1a;margin-top:30px}
.cal .w{text-align:center;font-family:Anton;font-size:56px;letter-spacing:8px;color:#c8312b;margin-top:-10px}
.circle{position:absolute;left:170px;top:240px;width:740px;height:520px}
.note{position:absolute;left:600px;top:770px;transform:rotate(-7deg);font-family:Caveat;font-weight:700;font-size:66px;color:#1d4ed8;line-height:.95;text-align:center}
.bot{position:absolute;left:80px;right:80px;bottom:70px;color:#10192b}
.bot h1{font-size:54px;line-height:1.08;letter-spacing:-1.5px;font-weight:800}
.bot h1 span{color:#c8312b}
.bot .r{display:flex;justify-content:space-between;align-items:center;margin-top:26px}
.bot .cta{font-size:28px;font-weight:700;background:#10192b;color:#fff;padding:16px 24px}
'''
b1='''<div class="cal"><div class="rings"><i></i><i></i><i></i></div><div class="head">GRUDZIEŃ</div><div class="d">16</div><div class="w">ŚRODA</div></div>
<svg class="circle" viewBox="0 0 740 520"><path d="M120 300 C 90 130, 330 40, 470 70 C 640 105, 690 260, 600 380 C 520 480, 250 500, 150 410 C 100 360, 110 300, 180 250" fill="none" stroke="#1d4ed8" stroke-width="11" stroke-linecap="round"/></svg>
<div class="note">wniosek NIW<br>do 12.00 !!</div>
<div class="bot"><h1>Fundacje i stowarzyszenia, zakreślcie ten dzień. Wtedy mija termin na <span>nawet 500&nbsp;tys.&nbsp;zł</span> z&nbsp;NIW</h1><div class="r">MARKA<span class="cta">Bezpłatna weryfikacja, link w komentarzu ↓</span></div></div>'''.replace("MARKA",marka("#10192b"))

# 2 KARTKA Z NOTESU / CHECKLISTA
c2=MK+'''
body{background:#2b2a28}
.paper{position:absolute;left:70px;top:60px;width:940px;height:1170px;background:#fdfbf4;transform:rotate(-1.2deg);box-shadow:0 30px 60px rgba(0,0,0,.45);
background-image:repeating-linear-gradient(#fdfbf4 0 67px,#b9cbe6 67px 69px);background-position:0 150px;padding:60px 70px 0 150px}
.paper:before{content:"";position:absolute;left:115px;top:0;bottom:0;width:3px;background:#e7a3a3}
.paper .holes{position:absolute;left:38px;top:120px;display:flex;flex-direction:column;gap:300px}
.paper .holes i{width:40px;height:40px;border-radius:50%;background:#2b2a28;display:block}
h1{font-family:Kalam;font-weight:700;font-size:58px;line-height:69px;color:#1b2a4a;height:207px;padding-top:16px}
ul{list-style:none;margin-top:4px}
li{font-family:Caveat;font-size:58px;line-height:69px;height:138px;padding-top:4px;color:#1b2a4a;display:flex;gap:24px;align-items:flex-start}
li svg{flex:none;width:60px;height:60px;margin-top:6px}
.wynik{font-family:Kalam;font-weight:700;font-size:60px;color:#c8312b;line-height:69px;padding-top:8px;transform:rotate(-2deg)}
.foot{position:absolute;left:150px;right:70px;bottom:46px;display:flex;flex-direction:column;align-items:flex-start;gap:30px;color:#1b2a4a}
.foot .cta{font-family:Caveat;font-weight:700;font-size:72px;color:#1d4ed8;transform:rotate(-3deg)}
'''
tick='<svg viewBox="0 0 60 60"><rect x="4" y="6" width="50" height="50" fill="none" stroke="#1b2a4a" stroke-width="4" rx="4"/><path d="M12 30 L26 46 L58 4" fill="none" stroke="#1d4ed8" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
b2=f'''<div class="paper"><div class="holes"><i></i><i></i><i></i></div>
<h1>Czy Twoja fundacja może<br>dostać pieniądze z NIW?</h1>
<ul>
<li>{tick}<span>jest w KRS przed 1.11.2024</span></li>
<li>{tick}<span>potrzebuje ludzi, sprzętu, szkoleń</span></li>
<li>{tick}<span>zdąży z wnioskiem do 16.12</span></li>
</ul>
<p class="wynik">= nawet 50 tys. zł</p><p class="wynik" style="font-size:44px;color:#1b2a4a;transform:none">na rozwój, bez progu przychodu</p>
<div class="foot"><span class="cta">napisz NIW w komentarzu ↓</span>{marka("#1b2a4a")}</div>
</div>'''

# 3 MOCNA TYPOGRAFIA, ZOLTE TLO
c3=MK+'''
body{background:#ffd60a;color:#111;padding:80px}
.t{font-family:Anton;font-size:212px;line-height:.9;text-transform:uppercase;letter-spacing:-1px}
.t span{color:#fff;-webkit-text-stroke:0;background:#111;padding:0 18px;display:inline-block;line-height:.95;margin:6px 0}
.s{font-size:44px;font-weight:600;line-height:1.2;margin-top:44px;max-width:860px;letter-spacing:-.5px}
.bot{position:absolute;left:80px;right:80px;bottom:80px;display:flex;justify-content:space-between;align-items:flex-end;border-top:5px solid #111;padding-top:28px}
.bot .cta{font-family:Anton;font-size:64px;text-transform:uppercase;line-height:1}
'''
b3=f'''<p class="t">Fundacjo,<br>masz<br><span>11 dni</span><br>na NIW</p>
<p class="s">Do 16 grudnia możesz złożyć wniosek o nawet 500 tys. zł na rozwój organizacji albo 300 tys. zł na projekt.</p>
<div class="bot">{marka("#111")}<span class="cta">Komentarz „NIW”</span></div>'''

# 4 POST-IT NA TABLICY
c4=MK+'''
body{background:#10192b}
.pi{position:absolute;width:420px;height:420px;padding:40px 38px;font-family:Caveat;font-weight:700;color:#222;box-shadow:0 18px 30px rgba(0,0,0,.4);line-height:1}
.pi:after{content:"";position:absolute;top:-16px;left:50%;width:150px;height:44px;margin-left:-75px;background:rgba(255,255,255,.45);transform:rotate(-4deg)}
.a{left:80px;top:150px;background:#ffe66d;transform:rotate(-5deg)}
.b{left:560px;top:120px;background:#ff9fb2;transform:rotate(4deg)}
.c{left:110px;top:640px;background:#9be7c4;transform:rotate(3deg)}
.d{left:580px;top:620px;background:#a8d1ff;transform:rotate(-3deg)}
.pi .k{font-size:40px;font-weight:400;white-space:nowrap}
.pi .v{font-size:118px;margin-top:10px;letter-spacing:-2px}
.pi .m{font-size:42px;font-weight:400;margin-top:6px}
.top{position:absolute;left:80px;right:80px;top:56px;display:flex;justify-content:space-between;color:#faf7f2;align-items:center}
.top b{font-size:28px;color:#aab6cd;font-weight:500}
.bot{position:absolute;left:80px;right:80px;bottom:70px;color:#faf7f2}
.bot h1{font-size:58px;line-height:1.05;letter-spacing:-1.5px;font-weight:800}
.bot p{font-size:32px;color:#ffe66d;margin-top:16px;font-weight:600}
'''
b4=f'''<div class="top">{marka("#faf7f2")}<b>NIW 2027</b></div>
<div class="pi a"><p class="k">mała fundacja</p><p class="v">50 tys.</p><p class="m">na rozwój, bez progu przychodu</p></div>
<div class="pi b"><p class="k">większa organizacja</p><p class="v">500 tys.</p><p class="m">na rozwój, przy przychodzie od 500 tys.</p></div>
<div class="pi c"><p class="k">projekt na 2 albo 3 lata</p><p class="v">300 tys.</p><p class="m">NOWEFIO, bez wkładu własnego</p></div>
<div class="pi d"><p class="k">termin</p><p class="v">16.12</p><p class="m">do godz. 12.00<br>zostało 11 dni</p></div>
<div class="bot"><h1>Która karteczka jest Twoja?</h1><p>Sprawdź bezpłatnie, link w pierwszym komentarzu ↓</p></div>'''

for n,(c,b) in enumerate([(c1,b1),(c2,b2),(c3,b3),(c4,b4)],1):
    open(f'niw-w{n}.html','w').write(page(c,b))
