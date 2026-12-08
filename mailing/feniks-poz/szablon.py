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
    ('Wydatki', 'kwalifikowalne od 1 stycznia 2024'),
    ('Wypłata', 'zaliczka albo refundacja'),
]

CO_ROBIMY = [
    'Układamy zakres zakupów pod zamknięty katalog NFZ i harmonogram (HRP) z szacowaniem wartości każdej pozycji.',
    'Piszemy uzasadnienia do 18 kryteriów obowiązkowych, w tym pomocy publicznej, dostępności i zasady DNSH, bo tu odpadała większość wniosków.',
    'Przygotowujemy załączniki, które dają punkty. To plan działań profilaktycznych, plan działań antydyskryminacyjnych, opis komplementarności, telemedycyna i rozwiązania klimatyczne.',
    'Oddajemy komplet gotowy do podpisu i wysyłki na skrzynkę NFZ.',
]

STOPKA = ('<p style="margin-top:22px">Pozdrawiam<br><b>Kapitałownia</b></p>'
          '<p style="margin-top:22px;font-size:12px;color:#8a8f8c">Piszemy do Państwa, bo placówka figuruje na publicznej liście wniosków NFZ albo w publicznym rejestrze. '
          'Administratorem danych jest Kapitałownia. Jeśli nie chcą Państwo dostawać od nas wiadomości, wystarczy odpisać „nie”, a adres usuniemy.</p>')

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
    temat = f'FEnIKS POZ, III nabór do 7 stycznia. {nazwa_krotka(nazwa)} może złożyć wniosek ponownie'
    wstep = (f'<p>piszemy w sprawie grantu FEnIKS dla POZ. Według list NFZ {wniosek} {nab} {czas}. '
             'Trwa III nabór, a procedura grantowa pozwala złożyć kolejny wniosek na to samo miejsce udzielania świadczeń, z tym samym albo innym zakresem.</p>')
    ramka = _ramka('CO POKAZAŁY DWA POPRZEDNIE NABORY', [
        'Grant dostał każdy wniosek oceniony pozytywnie, razem 3040 grantów na ponad 1,1 mld zł.',
        'Odpadały wnioski z błędem w kryteriach obowiązkowych albo w formie. W II naborze było ich 274 na 1527.',
        'W III naborze pula wynosi 267 mln zł, mniej niż przyznano w samym II naborze. Tym razem o grancie mogą zdecydować punkty.',
    ], 'Drugie podejście ma sens, jeśli wiadomo, co zawiodło za pierwszym razem.')
    krok = ('<p>Wystarczy odpisać na tę wiadomość i dołączyć pismo z wynikiem oceny albo podać numer wniosku. '
            'Bezpłatnie sprawdzimy, co zdecydowało o odrzuceniu i ile punktów placówka może zdobyć w III naborze.</p>'
            '<p>Do końca naboru zostało mniej niż pięć tygodni, w tym święta, dlatego najlepiej zacząć w tym tygodniu.</p>')
    return temat, _html(wstep, ramka, krok)

def wariant_b():
    temat = 'Grant NFZ dla przychodni POZ do 600 tys. zł na sprzęt i IT, wnioski do 7 stycznia'
    wstep = ('<p>trwa III nabór grantów FEnIKS dla podstawowej opieki zdrowotnej. NFZ finansuje w nim w 100% sprzęt medyczny, sprzęt IT, '
             'oprogramowanie i remont pomieszczeń przychodni, która ma umowę z NFZ na POZ.</p>')
    ramka = _ramka('CO POKAZAŁY DWA POPRZEDNIE NABORY', [
        'Grant dostał każdy wniosek oceniony pozytywnie, razem 3040 grantów na ponad 1,1 mld zł.',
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
