"""Maile FEnIKS POZ (III nabór). Wariant A: placówki odrzucone w I lub II naborze. Wariant B: placówki, które nie składały.
Bez linków i domen (hook blokada_maili). Bez dwukropków i myślników w zdaniach. Fakty: kompendium_feniks_poz.md."""

def _sekcja(t):
    return f'<div style="font-size:13px;font-weight:bold;letter-spacing:1px;color:#123a2e;border-bottom:2px solid #b98a3e;padding-bottom:4px;margin-top:24px">{t}</div>'

def _tabela(wiersze):
    w = ''.join(f'<tr><td style="padding:7px 0;color:#5d625f;width:38%;vertical-align:top">{a}</td><td style="padding:7px 0"><b>{b}</b></td></tr>' for a, b in wiersze)
    return f'<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;margin-top:8px">{w}</table>'

def _ramka(tytul, punkty, akcent):
    li = ''.join(f'<div style="margin-top:8px">{p}</div>' for p in punkty)
    return (f'<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;margin:18px 0"><tr>'
            f'<td style="background:#123a2e;color:#f7ead2;padding:16px 20px;border-radius:10px">'
            f'<div style="font-size:13px;font-weight:bold;letter-spacing:1px;color:#e0b86a;margin-bottom:4px">{tytul}</div>{li}'
            f'<div style="margin-top:12px;padding-top:10px;border-top:1px solid #2f5a4c"><b style="color:#e0b86a">{akcent}</b></div></td></tr></table>')

WARUNKI = [
    ('Termin', 'do 7 stycznia 2027, godz. 23.59'),
    ('Wysokość grantu', 'do 300, 450 albo 600 tys. zł, zależnie od liczby pacjentów na liście aktywnej'),
    ('Dofinansowanie', '100% kosztów kwalifikowalnych'),
    ('Na co', 'sprzęt medyczny, sprzęt IT i oprogramowanie, remont pomieszczeń bez zmiany kubatury'),
    ('Wydatki', 'od 1 stycznia 2024, także w przedsięwzięciach rozpoczętych przed podpisaniem umowy, jeśli spełniają warunki programu'),
    ('Wypłata', 'zaliczka albo refundacja'),
]

CO_ROBIMY = [
    '<b>Zakres i harmonogram.</b> Dobieramy zakupy z zamkniętego katalogu NFZ i przygotowujemy harmonogram z szacowaniem wartości każdej pozycji.',
    '<b>Kryteria obowiązkowe.</b> Piszemy uzasadnienia do wszystkich 18, w tym pomocy publicznej, dostępności i zasady „nie czyń poważnej szkody”. Tu odpadała większość odrzuconych wniosków.',
    '<b>Punkty.</b> Przygotowujemy załączniki, za które są punkty, czyli plan profilaktyki, plan działań antydyskryminacyjnych, opis komplementarności oraz elementy telemedycyny i klimatu.',
    '<b>Wysyłka.</b> Oddajemy komplet gotowy do podpisu i wysłania na skrzynkę NFZ.',
]

STOPKA = ('<p style="margin-top:22px">Pozdrawiam<br><b>Kapitałownia</b><br><span style="color:#5d625f">Doradztwo w pozyskiwaniu dotacji i grantów, NIP 7393982505</span></p>'
          '<p style="margin-top:22px;font-size:12px;color:#8a8f8c">Piszemy do Państwa, bo placówka figuruje na publicznej liście wniosków NFZ albo w publicznym rejestrze. '
          'Administratorem danych jest Kapitałownia. Jeśli nie chcą Państwo dostawać od nas wiadomości, wystarczy odpisać „nie”, a adres usuniemy z listy.</p>')

def _html(wstep, ramka, krok):
    return ('<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.55;color:#1d2622;max-width:620px">'
            '<p>Dzień dobry,</p>' + wstep + ramka + _sekcja('WARUNKI III NABORU') + _tabela(WARUNKI)
            + _sekcja('CO ROBIMY') + ''.join(f'<p style="margin:10px 0">{p}</p>' for p in CO_ROBIMY)
            + '<p style="margin:10px 0">Po stronie przychodni zostają dane o placówce, wybór sprzętu i podpis.</p>'
            + _sekcja('NASTĘPNY KROK') + krok + STOPKA + '</div>')

POWOD = {'ocena negatywna': 'został oceniony negatywnie', 'bez rozpatrzenia': 'pozostał bez rozpatrzenia',
         'negatywna i bez rozpatrzenia': 'nie przeszedł oceny'}

def wariant_a(nazwa, nabor, powod):
    """nabor: 'I', 'II' albo 'I i II'"""
    nab = 'w I i II naborze' if nabor == 'I i II' else f'w {nabor} naborze'
    wniosek = 'Państwa wnioski' if nabor == 'I i II' else 'Państwa wniosek'
    czas = POWOD[powod] if nabor != 'I i II' else 'nie dostały grantu'
    temat = 'Grant NFZ dla POZ. Drugie podejście w III naborze, wnioski do 7 stycznia'
    lista = {'I': 'z 20 marca 2025 r.', 'II': 'z 29 lipca 2026 r.', 'I i II': 'z obu naborów'}[nabor]
    if nabor == 'I i II': lista = 'z obu naborów'
    wstep = ('<p>jesteśmy Kapitałownią, przygotowujemy wnioski o dotacje i granty. Piszemy w sprawie grantu FEnIKS dla POZ, '
             f'bo według {"list" if nabor == "I i II" else "listy"} NFZ {wniosek} {nab} {czas}.</p>'
             '<p>Trwa III nabór i procedura pozwala złożyć kolejny wniosek na to samo miejsce udzielania świadczeń, z tym samym albo innym zakresem.</p>')
    ramka = _ramka('CO POKAZAŁY DWA POPRZEDNIE NABORY', [
        'Grant dostał każdy wniosek oceniony pozytywnie, razem ponad 3 tys. grantów na ponad 1,1 mld zł.',
        'Odpadały wnioski z błędem w kryteriach obowiązkowych albo w formie. W II naborze było ich 274 na 1527.',
        'W III naborze pula wynosi 267 mln zł, mniej niż przyznano w samym II naborze. Tym razem o grancie mogą zdecydować punkty.',
    ], 'Drugie podejście ma sens, jeśli wiadomo, co zawiodło za pierwszym razem.')
    krok = ('<p>Wystarczy odpisać na tę wiadomość i dołączyć pismo z wynikiem oceny albo podać numer wniosku. '
            'Bezpłatnie sprawdzimy, co zdecydowało o odrzuceniu i ile punktów placówka może zdobyć w III naborze.</p>'
            '<p>Do końca naboru zostało mniej niż pięć tygodni, w tym święta, dlatego najlepiej zacząć w tym tygodniu.</p>')
    return temat, _html(wstep, ramka, krok)

def wariant_b():
    temat = 'Grant NFZ dla przychodni POZ do 600 tys. zł na sprzęt i IT, wnioski do 7 stycznia'
    wstep = ('<p>jesteśmy Kapitałownią, przygotowujemy wnioski o dotacje i granty. Trwa III nabór grantów FEnIKS dla podstawowej opieki zdrowotnej. NFZ finansuje w nim w 100% sprzęt medyczny, sprzęt IT, '
             'oprogramowanie i remont pomieszczeń w podmiotach, które mają umowę z NFZ na POZ. Jeśli Państwa placówka prowadzi POZ, ten nabór jest dla niej. Prosimy o przekazanie tej wiadomości dyrekcji.</p>')
    ramka = _ramka('CO POKAZAŁY DWA POPRZEDNIE NABORY', [
        'Grant dostał każdy wniosek oceniony pozytywnie, razem ponad 3 tys. grantów na ponad 1,1 mld zł.',
        'Co piąty wniosek z II naboru odpadł przez błąd w kryteriach obowiązkowych albo w formie.',
        'W III naborze pula wynosi 267 mln zł, mniej niż przyznano w samym II naborze. Tym razem o grancie mogą zdecydować punkty.',
    ], 'Liczy się wniosek bez błędów i z kompletem punktów, które można zdobyć dokumentami.')
    krok = ('<p>Wystarczy odpisać na tę wiadomość i podać gminę placówki, przybliżoną liczbę pacjentów na liście aktywnej, '
            'czy przychodnia realizuje opiekę koordynowaną i co chciałaby kupić albo wyremontować. '
            'Bezpłatnie ocenimy, na jaki grant i ile punktów placówka może liczyć.</p>'
            '<p>Do końca naboru zostało mniej niż pięć tygodni, w tym święta, dlatego najlepiej zacząć w tym tygodniu.</p>')
    return temat, _html(wstep, ramka, krok)

def nazwa_krotka(n):
    import re
    n = re.sub(r'\s+', ' ', n).strip()
    return 'Placówka' if len(n) > 45 or not n else n

def tekst(html):
    import re, html as h
    t = re.sub(r'</(p|div|tr)>', '\n', html); t = re.sub(r'<br>', '\n', t); t = re.sub(r'</td><td[^>]*>', ' ', t)
    t = h.unescape(re.sub(r'<[^>]+>', '', t)); return re.sub(r'\n{3,}', '\n\n', t).strip()


# Wersja 2 (9.12.2026, po review skillem cold-email): krótki zwykły tekst, start od sytuacji placówki,
# jedno pytanie, bez tabel i HTML. Wysyłka po akceptacji właściciela, każdy mail osobno (bez UDW).
STOPKA_TXT = ('Kapitałownia\nDoradztwo w pozyskiwaniu dotacji i grantów, NIP 7393982505\n\n'
              'Piszemy, bo placówka jest na publicznej liście wniosków NFZ albo w publicznym rejestrze. '
              'Administratorem danych jest Kapitałownia. Jeśli nie chcą Państwo dostawać od nas wiadomości, wystarczy odpisać „nie”, a adres usuniemy.')

def wariant_a_v2(nabor, powod):
    nab = 'w I i II naborze' if nabor == 'I i II' else f'w {nabor} naborze'
    czas = 'nie dostały grantu' if nabor == 'I i II' else POWOD[powod]
    wniosek = 'wnioski placówki' if nabor == 'I i II' else 'wniosek placówki'
    temat = 'drugie podejście do grantu NFZ dla POZ'
    tresc = (f'Dzień dobry,\n\nWedług listy NFZ {wniosek} {nab} {czas}. W III naborze FEnIKS dla POZ można złożyć nowy wniosek '
             'na to samo miejsce udzielania świadczeń, a termin mija 7 stycznia 2027.\n\n'
             'W poprzednich naborach grant dostał każdy wniosek oceniony pozytywnie, więc o porażce decydował zwykle błąd '
             'w kryteriach obowiązkowych albo w formie. Te kryteria i załączniki punktowane przygotowujemy w całości.\n\n'
             'Czy sprawdzić bezpłatnie, co zdecydowało o odrzuceniu? Wystarczy odesłać pismo z wynikiem oceny albo numer wniosku.\n\n'
             + STOPKA_TXT)
    return temat, tresc

def wariant_b_v2():
    temat = 'grant NFZ dla POZ do 600 tys. zł'
    tresc = ('Dzień dobry,\n\nPrzychodnia z umową z NFZ na POZ może w III naborze FEnIKS dostać do 300, 450 albo 600 tys. zł, '
             'zależnie od liczby pacjentów, na sprzęt medyczny, IT i remont, ze 100% dofinansowaniem. Wnioski przyjmowane są do 7 stycznia 2027.\n\n'
             'Pula jest mniejsza niż w II naborze, więc tym razem o grancie mogą zdecydować punkty. Przygotowujemy cały wniosek '
             'z kryteriami i załącznikami punktowanymi, po stronie placówki zostaje wybór sprzętu i podpis.\n\n'
             'Czy przesłać krótką ocenę, na jaki grant i ile punktów może liczyć Państwa placówka? Wystarczy odpisać z przybliżoną liczbą pacjentów na liście aktywnej.\n\n'
             + STOPKA_TXT)
    return temat, tresc

# Stopka graficzna (decyzja właściciela 9.12.2026): obrazek stopka.png wstawiony inline jako cid:att0,
# adres strony jest narysowany na obrazku, więc w tekście nie ma linku. Zwykły tekst (body) zostaje bez zmian.
import hashlib as _h, html as _html, os as _os
STOPKA_PNG = _os.path.join(_os.path.dirname(_os.path.abspath(__file__)), 'stopka.png')

def html_v2(tresc):
    glowna, _, reszta = tresc.partition(STOPKA_TXT)
    rodo = STOPKA_TXT.split('\n\n', 1)[1]
    h = ''.join('<p>' + _html.escape(p).replace('\n', '<br>') + '</p>' for p in glowna.strip().split('\n\n'))
    h += ('<p style="margin:18px 0 0">Pozdrawiam</p><img src="cid:att0" width="348" height="95" alt="Kapitałownia" style="display:block;margin:8px 0 0">'
          f'<p style="font-size:12px;color:#8a8f8c;margin-top:18px">{_html.escape(rodo)}</p>')
    return h

def tekst_v2(tresc):
    glowna, _, _ = tresc.partition(STOPKA_TXT)
    return glowna.rstrip() + '\n\nPozdrawiam\n' + STOPKA_TXT

def zalacznik_stopki():
    sha = _h.sha256(open(STOPKA_PNG, 'rb').read()).hexdigest()
    return {'content': f'sha256:{sha}:{STOPKA_PNG}', 'filename': 'kapitalownia.png', 'mimeType': 'image/png', 'inline': True}
