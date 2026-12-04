"""Szablony oferty NIW/SPLOT, grudzień 2026. render(wersja, **pola) -> (temat, html, tekst)."""
import html as H

NAVY = "#10192b"; BLUE = "#2256ee"

def _rows(rows):
    out = []
    for i, (k, v) in enumerate(rows):
        b = "" if i == len(rows) - 1 else "border-bottom:1px solid #eee9e1;"
        out.append(f'<tr><td style="padding:12px 16px;color:#5b6577;{b}vertical-align:top">{k}</td>'
                   f'<td style="padding:12px 16px;font-weight:bold;text-align:right;color:{BLUE};{b}">{v}</td></tr>')
    return "".join(out)

def _p(t, last=False):
    return f'<p style="margin:0 0 {20 if last else 14}px">{t}</p>'

def _mail(naglowek, intro, rows, sekcje, krok, link, przycisk, stopka):
    s = "".join(f'<p style="margin:0 0 6px;font-weight:bold">{t}</p>{b}' for t, b in sekcje)
    return f"""<div style="margin:0;padding:24px 12px;background:#f4f1ea;font-family:Arial,Helvetica,sans-serif;color:{NAVY}">
<table width="100%" cellpadding="0" cellspacing="0" bgcolor="#ffffff" style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:14px;overflow:hidden">
<tr><td bgcolor="{NAVY}" style="background:{NAVY};padding:22px 28px"><div style="font-size:15px;font-weight:bold;letter-spacing:2px;color:#faf7f2">KAPITAŁOWNIA</div><div style="margin-top:6px;font-size:13px;color:#aab6cd">{naglowek}</div></td></tr>
<tr><td style="padding:28px 28px 8px;font-size:16px;line-height:1.6">{intro}</td></tr>
<tr><td style="padding:0 28px"><table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e4e0d8;border-radius:10px;font-size:15px">{_rows(rows)}</table></td></tr>
<tr><td style="padding:22px 28px 0;font-size:16px;line-height:1.6">{s}</td></tr>
<tr><td style="padding:0 28px 28px"><div style="border-left:4px solid {BLUE};background:#f3f6fe;border-radius:8px;padding:16px 18px;font-size:16px;line-height:1.5"><b>Kolejny krok</b><br>{krok}</div>
<p style="margin:22px 0 0;font-size:16px">Pozdrawiamy<br><b>Kapitałownia</b></p>
<p style="font-size:11px;line-height:1.5;color:#8a919a;margin:26px 0 0;border-top:1px solid #e6e2d8;padding-top:10px">{stopka}</p></td></tr></table></div>"""

KTO = ("Kto co robi", _p("<b>My</b> weryfikujemy warunki w regulaminie, piszemy cały wniosek z budżetem, a przed złożeniem sprawdzamy go punkt po punkcie według karty oceny.") +
       _p("<b>Państwo</b> odpowiadają na kilka pytań o organizację i składają gotowy wniosek w generatorze.", True))
STOPKA_KRS = "Adres e-mail pochodzi z Krajowego Rejestru Sądowego{zrodlo}. Administratorem danych jest Kapitałownia, NIP 7393982505. Jeśli nie chcą Państwo otrzymywać od nas wiadomości, wystarczy odpisać „nie”, a adres usuniemy."
NIW_LINK = "https://formularz.kapitalownia.pl/niw/"
SPLOT_LINK = "https://formularz.kapitalownia.pl/splot/"
CZAS_NIW = "Nabór trwa do 16 grudnia 2026 r. do godz. 12.00. Dobry wniosek przygotowujemy około tygodnia, dlatego warto sprawdzić szanse już teraz, póki jest czas na spokojną pracę."

PROO = {
 "1": ("PROO 1a ścieżka 1", "od 30 do 50 tys. zł", "w 2027 r.", "organizacje zarejestrowane przed 1 listopada 2024 r., bez progu przychodu"),
 "2": ("PROO 1a ścieżka 2", "od 150 do 300 tys. zł, rocznie 50 do 100 tys. zł", "od 2027 r. do 2029 r.", "organizacje zarejestrowane przed 1 listopada 2023 r. z przychodem co najmniej 150 tys. zł w jednym z trzech ostatnich lat"),
 "3": ("PROO 1a ścieżka 3", "od 300 do 500 tys. zł, rocznie 100 do 200 tys. zł", "od 2027 r. do 2029 r.", "organizacje zarejestrowane przed 1 listopada 2023 r. z przychodem co najmniej 500 tys. zł w jednym z trzech ostatnich lat"),
}

def wersja_a(program, pkt, sciezka=None):
    """Lista rezerwowa NIW 2026. program 'PROO' albo 'NOWEFIO'."""
    if program == "PROO":
        nazwa, kwota, okres, kto = PROO[sciezka]
        na_co = "Na rozwój samej organizacji razem z jej działaniami, na przykład sprzęt, szkolenia zespołu, wynagrodzenia, promocję i strategię rozwoju."
        wklad = "10% tylko przy wydatkach inwestycyjnych powyżej 10 tys. zł"
    else:
        nazwa, kwota, okres = "NOWEFIO", "od 100 do 300 tys. zł, rocznie 50 do 150 tys. zł", "od 2027 r., najdłużej do końca 2029 r."
        kto = "organizacje zarejestrowane do końca 2025 r. z przychodem powyżej 30 tys. zł w jednym z trzech ostatnich lat"
        na_co = "Na projekty z udziałem mieszkańców, rodzin, dzieci, młodzieży i seniorów, aktywność obywatelską i rozwój lokalnych społeczności."
        wklad = "nie jest wymagany"
    krotka = nazwa.split(" ścieżka")[0]
    temat = f"{krotka} 2027, Państwa wniosek z listy rezerwowej, nabór do 16 grudnia"
    intro = (_p("Dzień dobry,") +
             _p(f"<b>Państwa wniosek złożony w 2026 r. do {nazwa.replace(' ścieżka', ', ścieżka') + (',' if ' ścieżka' in nazwa else '')} dostał {pkt} punktów i znalazł się na liście rezerwowej, czyli został oceniony pozytywnie, ale zabrakło pieniędzy w puli.</b> Narodowy Instytut Wolności przyjmuje teraz wnioski do edycji 2027. Przy takiej ocenie warto złożyć wniosek ponownie, poprawiony pod uwagi ekspertów.") +
             _p(CZAS_NIW, True))
    rows = [("Program", nazwa.replace(" ścieżka", " 2027, ścieżka") if " ścieżka" in nazwa else f"{nazwa} 2027"), ("Dotacja", kwota), ("Kto może składać", kto),
            ("Okres realizacji", okres), ("Wkład własny", wklad), ("Nabór", "do 16 grudnia 2026 r., do 12.00")]
    sek = [("Na co można przeznaczyć dotację", _p(na_co, True)), KTO]
    krok = "Wystarczy odpisać na ten mail. Bezpłatnie sprawdzimy w KRS i w regulaminie, czy organizacja spełnia tegoroczne warunki, a po otrzymaniu karty oceny z 2026 r. wskażemy, co poprawić, żeby wniosek wszedł na listę rankingową."
    html = _mail(f"NIW 2027, {nazwa.replace(' ścieżka', ', ścieżka')}", intro, rows, sek, krok, NIW_LINK, "Sprawdź szanse organizacji",
                 STOPKA_KRS.format(zrodlo=", a dane o ocenie wniosku z listy rezerwowej opublikowanej przez NIW"))
    return temat, html

def wersja_b():
    """Organizacje zarejestrowane przed 2025 r., bez historii NIW u nas."""
    temat = "Dotacje NIW 2027 dla fundacji i stowarzyszeń, nabór do 16 grudnia"
    intro = (_p("Dzień dobry,") +
             _p("<b>Narodowy Instytut Wolności przyjmuje wnioski do dwóch programów na 2027 r., z których organizacja może sfinansować swój rozwój albo projekt dla mieszkańców.</b> Wiele organizacji nie składa wniosku, bo nie wie, czy spełnia warunki. Sprawdzamy to bezpłatnie.") +
             _p(CZAS_NIW, True))
    rows = [("PROO 1a", "rozwój organizacji, od 30 do 500 tys. zł zależnie od stażu i przychodu"),
            ("NOWEFIO", "projekty społeczne, od 100 do 300 tys. zł na 2 lub 3 lata"),
            ("Kto może składać", "fundacje i stowarzyszenia zarejestrowane przed 1 listopada 2024 r. (PROO 1a) albo do końca 2025 r. z przychodem powyżej 30 tys. zł (NOWEFIO)"),
            ("Wkład własny", "w NOWEFIO nie jest wymagany, w PROO 1a tylko przy wydatkach inwestycyjnych"),
            ("Nabór", "do 16 grudnia 2026 r., do 12.00")]
    sek = [("Na co można przeznaczyć dotację", _p("W PROO 1a na rozwój samej organizacji, na przykład sprzęt, szkolenia, wynagrodzenia i strategię. W NOWEFIO na działania z udziałem mieszkańców, rodzin, dzieci, młodzieży i seniorów.", True)), KTO]
    krok = "Wystarczy odpisać na ten mail. W ciągu jednego dnia roboczego bezpłatnie sprawdzimy w KRS i w regulaminach, do którego programu i na jaką kwotę organizacja może złożyć wniosek. Jeśli NIW nie pasuje, wskażemy inne nabory, na przykład SPLOT 2.0."
    html = _mail("Dotacje NIW 2027", intro, rows, sek, krok, NIW_LINK, "Sprawdź szanse organizacji", STOPKA_KRS.format(zrodlo=""))
    return temat, html

def wersja_c():
    """Organizacje zarejestrowane w 2026 r., tylko SPLOT 2.0."""
    temat = "SPLOT 2.0, grant dla nowych organizacji, nabór do 28 grudnia"
    intro = (_p("Dzień dobry,") +
             _p("<b>Nowo zarejestrowana organizacja może już teraz złożyć wniosek o grant SPLOT Wartości 2.0, od 10 do 15 tys. euro, bez wymogu stażu i bez wkładu własnego.</b> Programy NIW na 2027 r. wymagają rejestracji najpóźniej w 2025 r., dlatego SPLOT to dla nowych fundacji i stowarzyszeń dobra okazja na start.") +
             _p("Wnioski przyjmowane są do 28 grudnia 2026 r. do godz. 12.00. Dobry wniosek przygotowujemy około tygodnia, więc warto sprawdzić szanse jeszcze przed świętami.", True))
    rows = [("Program", "SPLOT Wartości 2.0, granty duże"), ("Grant", "od 10 do 15 tys. euro"),
            ("Kto może składać", "fundacje, stowarzyszenia i inne organizacje pozarządowe z siedzibą w Polsce, także nowo zarejestrowane"),
            ("Okres realizacji", "od 6 do 12 miesięcy, start od 1 czerwca do 31 lipca 2027 r."),
            ("Wkład własny", "nie jest wymagany"), ("Nabór", "do 28 grudnia 2026 r., do 12.00")]
    sek = [("Na co można przeznaczyć grant", _p("Na projekty o prawach podstawowych i wartościach demokratycznych, na przykład warsztaty i kampanie o prawach i równości, dialog obywatelski w lokalnej społeczności, bezpłatne porady albo wsparcie osób doświadczających przemocy lub dyskryminacji. Część grantu może pójść na rozwój samej organizacji.", True)), KTO]
    krok = "Wystarczy odpisać na ten mail jednym lub dwoma zdaniami o tym, czym organizacja się zajmuje. W ciągu jednego dnia roboczego bezpłatnie ocenimy, czy pasuje do SPLOT 2.0, i zaproponujemy pomysł na projekt."
    html = _mail("SPLOT Wartości 2.0", intro, rows, sek, krok, SPLOT_LINK, "Sprawdź szanse organizacji", STOPKA_KRS.format(zrodlo=""))
    return temat, html
