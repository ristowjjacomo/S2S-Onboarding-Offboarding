"""Alle Browser: Chrome, Firefox, WebKit (Technik von Safari), dazu iPhone und Android als Nachbildung.
Prüft je Browser: Laden, Konsole, fremde Anfragen, jede Seite ohne seitliches Scrollen, hell und dunkel mit Kontrast,
die vier Abläufe Eintritt, Austritt, Wechsel und Fragebogen, Entwürfe, Tastatur und die Logik-Tests.

Braucht Playwright (nur für diesen Test, nicht für die Seite):
  pip install playwright && playwright install firefox webkit
Aufruf: python browser.py [Adresse von index.html] [chrome,firefox,webkit,iphone,android]"""
import json, os, sys
from playwright.sync_api import sync_playwright

BASE = sys.argv[1] if len(sys.argv) > 1 and sys.argv[1].startswith('http') else 'http://127.0.0.1:8765/index.html'
WURZEL = BASE.rsplit('/', 1)[0]
NUR = [a for a in sys.argv[1:] if not a.startswith('http')]
NUR = NUR[0].split(',') if NUR else ['chrome', 'firefox', 'webkit', 'iphone', 'android']
SEITEN = ['uebersicht', 'vorgaenge', 'vorgang/1', 'kalender', 'personen', 'person/1', 'stellen', 'stelle/1', 'stelle/neu', 'eintritt', 'austritt', 'wechsel', 'geraete', 'wiederkehrend', 'checklisten', 'einstellungen']
erg = []

def pruef(name, ok, info=''):
    erg.append((name, bool(ok)))
    print(('ok    ' if ok else 'FEHLT ') + name + ((' -> ' + str(info)[:500]) if not ok else '')); sys.stdout.flush()

KONTRAST_JS = r"""
() => {
  /* rgb(...) rechnet von 0 bis 255, color(srgb ...) von 0 bis 1. Beides kommt vor, zum Beispiel bei gemischten Farben. */
  const zahl = c => { const m = c.replace(/^color\(srgb/, '').match(/[\d.]+(e-?\d+)?/g).map(Number), f = c.indexOf('color(') === 0 ? 255 : 1; return { r: m[0] * f, g: m[1] * f, b: m[2] * f, a: m.length > 3 ? m[3] : 1 }; };
  const ueber = (o, u) => ({ r: o.r * o.a + u.r * (1 - o.a), g: o.g * o.a + u.g * (1 - o.a), b: o.b * o.a + u.b * (1 - o.a), a: 1 });
  const hell = c => { const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; return .2126 * f(c.r) + .7152 * f(c.g) + .0722 * f(c.b); };
  const grund = e => { const lagen = []; let unsicher = false;
    for (let x = e; x && x.nodeType === 1; x = x.parentElement) { const s = getComputedStyle(x); if (s.backgroundImage !== 'none' || Number(s.opacity) < 1) unsicher = true; const c = zahl(s.backgroundColor); if (c.a > 0) { lagen.push(c); if (c.a === 1) break; } }
    let b = { r: 255, g: 255, b: 255, a: 1 }; if (document.documentElement.dataset.theme === 'dunkel') b = { r: 20, g: 21, b: 31, a: 1 };
    lagen.reverse().forEach(l => { b = ueber(l, b); }); return { b, unsicher }; };
  const aus = {};
  document.querySelectorAll('body *').forEach(e => {
    if (e.closest('script, style, noscript, svg, [aria-hidden="true"], [aria-disabled="true"], :disabled, .unsichtbar, .sprung')) return;
    if (![...e.childNodes].some(n => n.nodeType === 3 && n.nodeValue.trim())) return;
    const r = e.getBoundingClientRect(); if (!r.width || !r.height) return;
    const s = getComputedStyle(e); if (s.visibility === 'hidden') return;
    const g = grund(e); if (g.unsicher) return;
    const f = ueber(zahl(s.color), g.b), l1 = hell(f), l2 = hell(g.b), k = (Math.max(l1, l2) + .05) / (Math.min(l1, l2) + .05);
    const gross = parseFloat(s.fontSize) >= 24 || (parseFloat(s.fontSize) >= 18.66 && Number(s.fontWeight) >= 700);
    if (k < (gross ? 3 : 4.5)) aus[e.tagName + '.' + String(e.className).slice(0, 40) + ' ' + s.color + ' auf ' + JSON.stringify(g.b)] = Math.round(k * 100) / 100 + ' „' + e.textContent.trim().slice(0, 30) + '“';
  });
  return Object.keys(aus).map(k => k + ' = ' + aus[k]).slice(0, 12);
}"""

def lauf(pw, name):
    P = lambda t: '%s: %s' % (name, t)
    if name == 'chrome': br = pw.chromium.launch(channel='chrome'); ctx = br.new_context(viewport={'width': 1440, 'height': 900})
    elif name == 'firefox': br = pw.firefox.launch(); ctx = br.new_context(viewport={'width': 1440, 'height': 900})
    elif name == 'webkit': br = pw.webkit.launch(); ctx = br.new_context(viewport={'width': 1440, 'height': 900})
    elif name == 'iphone': br = pw.webkit.launch(); ctx = br.new_context(**pw.devices['iPhone 13'])
    else: br = pw.chromium.launch(channel='chrome'); ctx = br.new_context(**pw.devices['Pixel 7'])
    handy = name in ('iphone', 'android')
    s = ctx.new_page(); fehler = []; fremd = []
    s.on('console', lambda m: fehler.append(m.text[:200]) if m.type == 'error' else None)
    s.on('pageerror', lambda e: fehler.append(str(e)[:200]))
    s.on('request', lambda r: fremd.append(r.url[:120]) if not r.url.startswith(WURZEL) and not r.url.startswith('data:') and not r.url.startswith('blob:') else None)
    def go(h):
        s.evaluate("h => { location.hash = h; }", h); s.wait_for_timeout(350)
    def frisch(h='#/uebersicht'):
        s.goto(BASE); s.evaluate("localStorage.clear(); localStorage.setItem('kontor-personal-tour', 'gesehen'); localStorage.setItem('kontor-personal-anmeldung', 'ja')"); s.goto(BASE + h); s.reload(); s.wait_for_selector('#ansicht .seiteninhalt'); s.wait_for_timeout(300)
    def breit(): return s.evaluate("document.documentElement.scrollWidth <= window.innerWidth + 1")
    def daten(js): return s.evaluate("() => { const d = JSON.parse(localStorage.getItem('kontor-personal-daten-v9')) || KP.beispieldaten(); return " + js + "; }")
    def stufe(n): s.click('.stufe button[data-nr="%d"]' % n); s.wait_for_timeout(200)
    def wahl(text): s.locator('.wahl-knopf', has_text=text).first.click(); s.wait_for_timeout(150)
    def rolle(r, pid=None):
        s.select_option('#sichtRolle', r); s.wait_for_timeout(400)
        if pid: s.select_option('#sichtNeu' if r == 'Neu' else '#sichtPid', str(pid)); s.wait_for_timeout(400)

    frisch()
    pruef(P('Seite lädt, Übersicht steht da'), s.locator('h1').first.inner_text() != '' and s.locator('#nav a').count() >= (0 if handy else 10))
    pruef(P('Inter ist geladen'), s.evaluate("document.fonts.ready.then(() => document.fonts.check('14px Inter'))"))
    # Jede Seite, hell und dunkel
    for thema in ['hell', 'dunkel']:
        if thema == 'dunkel': s.click('#themaKnopf'); s.wait_for_timeout(200)
        pruef(P('Design %s ist gesetzt' % thema), (s.evaluate("document.documentElement.dataset.theme || 'hell'") == thema))
        for seite in SEITEN:
            go('#/' + seite)
            pruef(P('%s, %s: Inhalt da, kein seitliches Scrollen' % (seite, thema)), s.locator('#ansicht h1').count() >= 1 and breit(), s.evaluate("document.documentElement.scrollWidth + ' > ' + innerWidth"))
            k = s.evaluate(KONTRAST_JS)
            pruef(P('%s, %s: Kontrast reicht' % (seite, thema)), not k, k)
    s.click('#themaKnopf'); s.reload(); s.wait_for_selector('#ansicht .seiteninhalt')
    pruef(P('Nach dem Neuladen wieder hell, wie zuletzt gewählt'), s.evaluate("document.documentElement.dataset.theme || 'hell'") == 'hell')

    # Eintritt
    frisch('#/eintritt'); n = daten("d.vorgaenge.length")
    s.fill('#f-e-vorname', 'Browser'); s.fill('#f-e-nachname', 'Probe' + name.capitalize()); s.fill('#f-e-privatMail', 'browser.probe@beispiel.example')
    stufe(2); wahl('Vollzeit'); s.fill('#f-e-eintritt', '2027-02-01'); wahl('Nein')
    stufe(4); s.select_option('#f-e-unternehmen', index=1); s.select_option('#f-e-team', index=1); wahl('Homeoffice')
    stufe(7)
    pruef(P('Eintritt: alles da, Knopf frei'), s.locator('.form-fuss .primaer.gesperrt').count() == 0, s.locator('#fehl-kasten').inner_text() if s.locator('#fehl-kasten').count() else '')
    s.click('.form-fuss .primaer'); s.wait_for_selector('.modal'); s.click('.modal .primaer'); s.wait_for_timeout(600)
    pruef(P('Eintritt: angelegt, Zeitplan steht da'), daten("d.vorgaenge.length") == n + 1 and s.evaluate("location.hash").startswith('#/vorgang/') and breit(), s.evaluate("location.hash"))
    # Abhaken und Rückgängig
    go('#/uebersicht'); kaestchen = s.locator('#ansicht button[role=checkbox], #ansicht .haken, #ansicht [data-akt=hake]').first
    if kaestchen.count():
        erledigt = daten("JSON.stringify(d.vorgaenge.map(v => v.done))"); kaestchen.click(); s.wait_for_timeout(500)
        pruef(P('Abhaken ändert den Stand'), daten("JSON.stringify(d.vorgaenge.map(v => v.done))") != erledigt)
        s.locator('#toast button', has_text='Rückgängig').click(); s.wait_for_timeout(500)
        pruef(P('Rückgängig stellt ihn wieder her'), daten("JSON.stringify(d.vorgaenge.map(v => v.done))") == erledigt)
    else: pruef(P('Abhaken: Kästchen gefunden'), False, 'kein Kästchen auf der Übersicht')
    # Austritt
    go('#/austritt'); n = daten("d.vorgaenge.length")
    pid = daten("d.personen.filter(p => !p.austritt && p.eintritt < '2026-06-01' && !d.vorgaenge.some(v => v.pid === p.id && v.art !== 'Eintritt'))[0].id")
    s.select_option('#f-a-pid', str(pid)); s.fill('#f-a-datum', '2027-03-31'); s.locator('form[data-form=a] .wahl-knopf').first.click()
    stufe(2); wer = s.evaluate("p => [...document.querySelectorAll('#f-a-zugriff option')].map(o => o.value).filter(v => v && v !== '0' && v !== String(p))[0]", pid); s.select_option('#f-a-zugriff', wer)
    stufe(4); s.click('.form-fuss .primaer'); s.wait_for_selector('.modal'); s.click('.modal .primaer'); s.wait_for_timeout(600)
    pruef(P('Austritt: gemeldet'), daten("d.vorgaenge.length") == n + 1 and daten("d.personen.filter(p => p.id === %d)[0].austritt" % pid) == '2027-03-31')
    # Wechsel
    go('#/wechsel'); n = daten("d.vorgaenge.length")
    pidx = daten("d.personen.filter(p => p.typ === 'Mitarbeiter' && p.stunden === 40 && !p.austritt && p.eintritt < '2026-06-01' && !d.vorgaenge.some(v => v.pid === p.id && v.art !== 'Eintritt'))[0].id")
    s.select_option('#f-x-pid', str(pidx)); s.fill('#f-x-datum', '2027-02-01'); s.select_option('#f-x-neu-art', 'teilzeit'); s.wait_for_timeout(200)
    pruef(P('Wechsel: Seite bleibt in der Breite'), breit())
    s.click('.form-fuss .primaer'); s.wait_for_selector('.modal'); s.click('.modal .primaer'); s.wait_for_timeout(600)
    pruef(P('Wechsel: gemeldet'), daten("d.vorgaenge.length") == n + 1 and daten("d.vorgaenge[d.vorgaenge.length - 1].art") == 'Wechsel')
    # Entwürfe
    go('#/eintritt'); s.fill('#f-e-vorname', 'Halb'); stufe(2); s.fill('#f-e-eintritt', '2027-04-01'); go('#/vorgaenge?filter=Entw%C3%BCrfe')
    pruef(P('Entwürfe: der angefangene Eintritt steht in der Liste'), s.locator('.entwurf-zeile', has_text='Eintritt von Halb').count() == 1 and breit())
    s.locator('.entwurf-zeile', has_text='Eintritt von Halb').locator('.entwurf-name').click(); s.wait_for_timeout(600)
    pruef(P('Entwürfe: Weitermachen im selben Schritt, Eingaben da'), s.locator('#stufe-titel').inner_text() == 'Vertrag' and s.input_value('#f-e-eintritt') == '2027-04-01', s.locator('#stufe-titel').inner_text())
    # Fragebogen
    frisch(); rolle('Neu', 2)
    pruef(P('Fragebogen: neue Person sieht nur ihren Fragebogen'), s.evaluate("location.hash") == '#/fragebogen' and 'Hallo Tim' in s.locator('h1').first.inner_text() and breit())
    stufe(4); s.fill('#f-f-iban', 'DE51 1000 0000 0000 0000 01'); s.locator('#f-f-iban').blur(); s.wait_for_timeout(250)
    pruef(P('Fragebogen: falsche IBAN wird gemeldet'), s.locator('.feld.hat-fehler #f-f-iban').count() == 1)
    s.fill('#f-f-iban', 'DE93 1000 0000 0000 0000 03'); s.locator('#f-f-iban').blur(); s.wait_for_timeout(250)
    pruef(P('Fragebogen: richtige IBAN wird angenommen und gespeichert'), s.locator('.feld.hat-fehler #f-f-iban').count() == 0 and daten("d.fragebogen[2].werte.iban").replace(' ', '') == 'DE93100000000000000003')
    for nr in range(1, 7):
        stufe(nr); pruef(P('Fragebogen Schritt %d: kein seitliches Scrollen' % nr), breit())
    rolle('Personal'); go('#/person/1')
    pruef(P('Fragebogen: Personal sieht die Angaben verdeckt'), s.locator('#fragebogen [data-akt=fbZeige]').count() >= 3 and 'DE50 1000' not in s.locator('#fragebogen').inner_text())
    s.click('[data-akt=fbFreigeben]'); s.wait_for_selector('.modal'); s.click('.modal .primaer'); s.wait_for_timeout(500)
    pruef(P('Fragebogen: Freigabe wirkt'), daten("d.fragebogen[1].geprueft") == '2026-12-02')
    # Tastatur
    if not handy:
        frisch()
        # Safari und WebKit überspringen Links bei Tab, solange man es in den Einstellungen nicht umstellt. Dort bekommt der Sprunglink den Fokus direkt.
        if name == 'webkit': s.locator('.sprung').focus()
        else: s.keyboard.press('Tab')
        pruef(P('Tastatur: „Zum Inhalt springen“ ist das erste Ziel und wird sichtbar'), s.evaluate("document.activeElement.className") == 'sprung' and s.evaluate("(() => { const r = document.activeElement.getBoundingClientRect(); return r.top >= 0 && r.left >= 0 && r.width > 0; })()"), s.evaluate("document.activeElement.outerHTML.slice(0, 80)"))
        s.keyboard.press('Enter'); s.wait_for_timeout(200)
        go('#/geraete'); s.locator('[data-akt=zuruecksetzen]').first.focus(); s.keyboard.press('Enter'); s.wait_for_timeout(300)
        pruef(P('Tastatur: Dialog öffnet mit Enter und schließt mit Esc'), s.locator('.modal').count() == 1)
        s.keyboard.press('Escape'); s.wait_for_timeout(300)
        pruef(P('Tastatur: nach Esc ist der Dialog zu und der Fokus zurück am Knopf'), s.locator('.modal').count() == 0 and s.evaluate("document.activeElement.dataset.akt") == 'zuruecksetzen', s.evaluate("document.activeElement.outerHTML.slice(0, 80)"))
    else:
        frisch(); s.click('[data-akt=menue]'); s.wait_for_timeout(350)
        pruef(P('Handy: Menü öffnet sich und zeigt die Bereiche'), s.locator('#nav a:visible').count() >= 10)
        s.locator('#nav a', has_text='Personen').click(); s.wait_for_timeout(400)
        pruef(P('Handy: Menü schließt nach der Wahl, Seite wechselt'), s.evaluate("location.hash") == '#/personen' and breit())
    # Logik-Tests
    s.goto(WURZEL + '/tests/logik.test.html'); s.wait_for_function("window.ERGEBNIS"); r = s.evaluate("window.ERGEBNIS")
    pruef(P('Logik-Tests: %d von %d' % (r['gesamt'] - len(r['rot']), r['gesamt'])), not r['rot'], r['rot'][:3])
    pruef(P('Keine Fehler in der Konsole'), not fehler, fehler[:3])
    pruef(P('Keine fremden Anfragen'), not fremd, fremd[:3])
    br.close()

with sync_playwright() as pw:
    for name in NUR:
        try: lauf(pw, name)
        except Exception as e: pruef('%s: Lauf bricht nicht ab' % name, False, repr(e)[:600])
rot = [n for n, ok in erg if not ok]
print('\nAlle Browser: %d von %d' % (len(erg) - len(rot), len(erg)))
try:
    ziel = os.environ.get('KP_ERGEBNIS')
    if ziel: open(ziel, 'a', encoding='utf-8').write(json.dumps({'name': 'Alle Browser', 'gesamt': len(erg), 'rot': rot}, ensure_ascii=False) + '\n')
except Exception: pass
sys.exit(1 if rot else 0)
