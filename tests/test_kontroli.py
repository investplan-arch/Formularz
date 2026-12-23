"""Testy systemu kontroli: każda prawdziwa pomyłka z przeszłości musi zostać zatrzymana.

    python3 -m unittest tests/test_kontroli.py
"""
import hashlib
import io
import json
import os
import subprocess
import sys
import tempfile
import unittest
import zipfile
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
HOOKI = REPO / "narzedzia/hooks"


def docx(sciezka, akapity):
    x = "".join(f"<w:p><w:r><w:t>{a}</w:t></w:r></w:p>" for a in akapity)
    b = io.BytesIO()
    with zipfile.ZipFile(b, "w") as z:
        z.writestr("word/document.xml", '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">'
                   f"<w:body>{x}</w:body></w:document>")
    Path(sciezka).write_bytes(b.getvalue())


class Kontrola(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.d = Path(self.tmp.name)
        # Osobny katalog domowy: testy nie ruszają prawdziwych dzienników ani tokenu Facebooka.
        self.env = {**os.environ, "HOME": self.tmp.name, "META_PAGE_ACCESS_TOKEN": ""}

    def tearDown(self):
        self.tmp.cleanup()

    def hook(self, plik, narzedzie, **wejscie):
        w = subprocess.run([sys.executable, HOOKI / plik], env=self.env, capture_output=True, text=True,
                           input=json.dumps({"tool_name": narzedzie, "tool_input": wejscie}))
        return w.returncode, w.stderr

    def mail(self, body, **k):
        return self.hook("blokada_maili.py", "mcp__Gmail__create_draft",
                         **{"to": ["klient@firma.example"], "subject": "Sprawa", "body": body, **k})

    def fakt(self, *a):
        return subprocess.run([sys.executable, REPO / "narzedzia/fakt.py", "dodaj", *a], env=self.env,
                              capture_output=True, text=True).returncode

    def zal(self, p):
        return {"filename": Path(p).name, "content": f"sha256:{hashlib.sha256(Path(p).read_bytes()).hexdigest()}:{p}"}

    def stoi(self, wynik, fragment):
        self.assertEqual(wynik[0], 2, wynik)
        self.assertIn(fragment, wynik[1])

    def test_zwykly_mail_przechodzi(self):
        self.assertEqual(self.mail("Dzień dobry,\n\ndziękujemy za odpowiedź.\n\nPozdrawiamy\nKapitałownia")[0], 0)

    def test_liczba_bez_zrodla(self):
        self.stoi(self.mail("Dotacja wyniesie 123 456 zł."), "FAKTY BEZ ŹRÓDŁA")

    def test_liczba_ze_zrodlem_tylko_u_tego_klienta(self):
        self.assertEqual(self.fakt("--mail", "klient@firma.example", "--tekst", "Budżet 123 456 zł",
                                   "--zrodlo", "poczta:1a2a27ad4de70dfc"), 0)
        self.assertEqual(self.mail("Budżet to 123 456 zł.")[0], 0)
        self.stoi(self.mail("Budżet to 123 456 zł.", to=["inny@firma.example"]), "FAKTY BEZ ŹRÓDŁA")

    def test_procent_ze_splotu_nie_przechodzi_w_innym_programie(self):
        self.assertEqual(self.mail("W SPLOT 2.0 do 20% grantu to koszty administracyjne.")[0], 0)
        self.stoi(self.mail("W programie PFRON do 20% kwoty to koszty administracyjne."), "20 %")

    def test_ministra_to_nie_administracyjne(self):
        sys.path.insert(0, str(REPO / "narzedzia"))
        import fakty_lib as fl
        self.assertFalse(fl.ma_slowo("Ministra", "koszty administracyjne"))
        self.assertTrue(fl.ma_slowo("Ministra", "programy Ministra Kultury"))

    def test_data_cyframi_i_euro_skrotem(self):
        self.stoi(self.mail("Wniosek składamy do 17.02.2027."), "17 lutego")
        self.stoi(self.mail("Grant to 77 000 EUR."), "77000 euro")

    def test_wklad_20_jako_warunek(self):
        self.stoi(self.mail("Wkład własny 20% jest obowiązkowy."), "wklad-20-warunek")

    def test_wklad_zalecany_to_nie_pomylka(self):
        self.assertNotIn("wklad-20-warunek", self.mail("Wkład 20% jest zalecany, a nie obowiązkowy.")[1])

    def test_tekst_testowy(self):
        self.stoi(self.mail("TEST"), "tekst-testowy")

    def test_zapowiedziany_zalacznik(self):
        self.stoi(self.mail("Umowa jest w załączniku."), "żadnego nie ma")

    def test_niesprawdzony_wniosek_i_zla_wersja(self):
        p = self.d / "Fundacja_SPLOT_wersja_6.docx"
        docx(p, ["Wniosek. Wersja 5", "Treść"])
        w = self.mail("Wniosek jest w załączniku.", attachments=[self.zal(p)])
        self.stoi(w, "nie przeszedł kontroli")
        self.assertIn("numer wersji", w[1])

    def test_podmieniony_plik(self):
        p = self.d / "umowa.docx"
        docx(p, ["Umowa"])
        z = self.zal(p)
        docx(p, ["Inna umowa"])
        self.stoi(self.mail("Umowa jest w załączniku.", attachments=[z]), "zmienił się")

    def test_uszkodzone_wejscie_zatrzymuje(self):
        self.stoi(self.mail("Dobrze.", to=5), "kontrola nie zadziałała")

    def wniosek(self, stawka=100, statystyka="62% uczniów", limit=200):
        tresc = f"Diagnoza pokazuje, że {statystyka} doświadcza przemocy w szkole."
        md = (f"Wersja 2\n\n<!-- pole:14:{limit} -->\n{tresc}\n<!-- /pole -->\n\n| Lp. | Nazwa kosztu | Jednostka | Ilość | "
              f"Koszt jedn. EURO | Kwota |\n|---|---|---|---|---|---|\n| 1 | Trener | godz. | 10 | {stawka} | 1000 |\n")
        (self.d / "w.md").write_text(md)
        docx(self.d / "Org_SPLOT_wersja_2.docx", ["Wersja 2", tresc])
        (self.d / "z.md").write_text("62% uczniów, https://swps.example/raport")
        (self.d / "o.md").write_text("Ocena, wersja 2. Razem 46/60. " + "Uzasadnienie. " * 120)
        w = subprocess.run([sys.executable, REPO / "narzedzia/kontrola_wniosku.py", self.d / "w.md",
                            self.d / "Org_SPLOT_wersja_2.docx", "--zrodla", self.d / "z.md", "--ocena", self.d / "o.md"],
                           env=self.env, capture_output=True, text=True)
        return w.returncode, w.stdout + w.stderr

    def test_dobry_wniosek_przechodzi_do_maila(self):
        self.assertEqual(self.wniosek()[0], 0, self.wniosek()[1])
        z = [self.zal(self.d / "Org_SPLOT_wersja_2.docx")]
        self.assertEqual(self.mail("Wniosek jest w załączniku. Problem dotyczy 62% uczniów.", attachments=z)[0], 0)
        self.stoi(self.mail("Wniosek jest w załączniku. Problem dotyczy 26% uczniów.", attachments=z), "26 %")

    def test_wniosek_zly_rachunek_statystyka_i_limit(self):
        self.assertIn("to nie 1000", self.wniosek(stawka=99)[1])
        self.assertIn("66 %", self.wniosek(statystyka="66% uczniów")[1])
        self.assertIn("limit 20", self.wniosek(limit=20)[1])

    def test_wyliczenie_jest_liczone(self):
        self.assertEqual(self.fakt("--tekst", "Razem 45 000 zł", "--zrodlo", "wyliczenie:25 000 + 20 000 = 45 000"), 0)
        self.assertEqual(self.fakt("--tekst", "Razem 46 000 zł", "--zrodlo", "wyliczenie:25 000 + 20 000 = 46 000"), 1)

    def test_faktura_bez_konta(self):
        import base64
        from unittest import mock
        sys.path.insert(0, str(REPO / "narzedzia"))
        import kontrola_lib as kl
        z = {"filename": "faktura-9-12-2026.pdf", "content": base64.b64encode(b"%PDF-1").decode()}
        with mock.patch.object(kl, "tekst_pdf", return_value="Platnosc: Przelew"):
            self.assertTrue(any("numeru konta" in x for x in kl.mail(["a@b.example"], "Faktura", "Faktura w załączniku.", [z])))

    def test_komentarz(self):
        self.stoi(self.hook("sprawdz_wiadomosc.py", "mcp__meta-inbox__reply_to_comment",
                            message="Można dostać nawet 777 000 zł."), "FAKTY BEZ ŹRÓDŁA")

    def test_chrome(self):
        k = "mcp__claude-in-chrome__computer"
        self.stoi(self.hook("chrome_tekst.py", k, action="type",
                            text="W tym programie można dostać nawet 777 000 zł na start firmy."), "777000")
        self.assertEqual(self.hook("chrome_tekst.py", k, action="type", text="dotacje")[0], 0)

    def test_kazda_pomylka_ma_dzialajacy_wzor(self):
        import re
        for b in json.loads((REPO / ".claude/skills/kapitalownia-asystent/bledy.json").read_text())["bledy"]:
            re.compile(b["wzor"])
            self.assertTrue(b["poprawnie"])


if __name__ == "__main__":
    unittest.main()
