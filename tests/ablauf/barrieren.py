"""Barrieren: axe prüft jede Seite hell und dunkel, dazu offene Fenster (Bewerbung, Rückfrage, Tour) und das Handy.
Braucht Playwright und axe (nur für diesen Test, nicht für die Seite):
  pip install playwright axe-playwright-python && playwright install
Aufruf: python barrieren.py [Adresse von index.html]"""
import sys
from playwright.sync_api import sync_playwright
from axe_playwright_python.sync_playwright import Axe

BASE = sys.argv[1] if len(sys.argv) > 1 and sys.argv[1].startswith('http') else 'http://127.0.0.1:8765/index.html'
SEITEN = ['anmelden', 'uebersicht', 'vorgaenge', 'vorgang/1', 'kalender', 'personen', 'person/1', 'stellen', 'stelle/1', 'stelle/neu', 'eintritt', 'austritt', 'wechsel',
          'geraete', 'wiederkehrend', 'checklisten', 'checklisten?tab=Ausstattung', 'einstellungen', 'anleitung']
FENSTER = [('Bewerbung offen', 'stelle/1?bewerbung=4', None), ('Rückfrage Zusage', 'stelle/1', '.b-karte[data-bid="1"] [data-akt="bZusage"]'),
           ('Tour', 'uebersicht', '#tourKnopf'), ('Pflicht-Grund', 'vorgang/1', '[data-akt=pflicht]'), ('Zeit vorschlagen', 'kalender', '[data-akt=zeitVorschlag]')]
erg = []
def pruef(name, ok, info=''):
    erg.append(bool(ok)); print(('ok    ' if ok else 'FEHLT ') + name + ('' if ok else ' -> ' + str(info)[:900])); sys.stdout.flush()

axe = Axe()
def befunde(page):
    r = axe.run(page)
    return [(v['id'], v['impact'], len(v['nodes']), v['nodes'][0]['target']) for v in r.response['violations']]

with sync_playwright() as pw:
    b = pw.chromium.launch(channel='chrome')
    for thema in ['hell', 'dunkel']:
        for breite in [1440, 390]:
            ctx = b.new_context(viewport={'width': breite, 'height': 900}, is_mobile=breite < 500, has_touch=breite < 500)
            ctx.add_init_script("try{localStorage.setItem('kontor-personal-thema','%s')}catch(e){}" % thema)
            page = ctx.new_page()
            page.goto(BASE + '#/anmelden'); page.wait_for_timeout(300)
            pruef('%s %d: anmelden' % (thema, breite), not befunde(page), befunde(page))
            page.evaluate("localStorage.setItem('kontor-personal-tour', 'gesehen'); localStorage.setItem('kontor-personal-anmeldung', 'ja')"); page.reload(); page.wait_for_timeout(400)
            for s in SEITEN[1:]:
                page.goto(BASE + '#/' + s); page.wait_for_timeout(350)
                f = befunde(page)
                pruef('%s %d: %s' % (thema, breite, s), not f, f)
            if breite == 1440:
                for name, s, knopf in FENSTER:
                    page.goto(BASE + '#/' + s); page.wait_for_timeout(350)
                    if knopf: page.click(knopf); page.wait_for_timeout(450)
                    f = befunde(page)
                    pruef('%s: %s' % (thema, name), not f, f)
                    page.keyboard.press('Escape'); page.wait_for_timeout(200)
            ctx.close()
    b.close()
print('Barrieren: %d von %d' % (sum(erg), len(erg)))
