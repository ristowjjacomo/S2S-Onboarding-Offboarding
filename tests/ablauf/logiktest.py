"""Lädt tests/logik.test.html im Browser und zeigt das Ergebnis.
Aufruf: python logiktest.py [Adresse von tests/logik.test.html]"""
import sys, time, json
from cdp import CDP

ADRESSE = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8765/tests/logik.test.html'
c = CDP(); c.events = []
c.load(ADRESSE); time.sleep(1); c.send('Page.reload', {'ignoreCache': True}); time.sleep(2)
r = c.ev("window.ERGEBNIS || null")
if not r: raise SystemExit('Kein Ergebnis von ' + ADRESSE)
for zeile in r['rot']: print('FEHLT ' + zeile)
print('Logik: %d von %d' % (r['gesamt'] - len(r['rot']), r['gesamt']))
fehler = c.errors()
if fehler: print('Konsole:', fehler[:3])
sys.exit(1 if r['rot'] or fehler else 0)
