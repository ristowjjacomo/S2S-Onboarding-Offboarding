"""Schreibt docs/ANLEITUNG.md aus js/anleitung.js, damit Seite und Datei gleich sind.
Aufruf: python anleitung_md.py [Adresse von index.html]"""
import io, os
from basis import *
LIVE = 'https://ristowjjacomo.github.io/S2S-Onboarding-Offboarding/'
STAND = '03.12.2026'
ZIEL = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'docs', 'ANLEITUNG.md'))
c = start(); frisch()
md = ev("KP.anleitungMarkdown(%s, %s)" % (json.dumps(LIVE), json.dumps(STAND)))
io.open(ZIEL, 'w', encoding='utf-8', newline='\n').write(md + '\n')
print('geschrieben:', ZIEL, len(md.splitlines()), 'Zeilen')
