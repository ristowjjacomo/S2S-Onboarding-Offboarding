"""Prüft die Punkte aus dem Feedback vom Kontor-Entwickler (03.12.2026) in der Oberfläche.
Aufruf: python feedback.py [Adresse von index.html]"""
from basis import *

c = start()

def stufe(n): klick('.stufe button[data-nr="%d"]' % n); w(0.4)

# 1. Ausbildung: keine vorgetäuschte Automatik
go('#/eintritt'); stufe(2); klick('.wahl-knopf', 'Auszubildende'); w(0.3)
t = text('#ansicht')
pruef('1: Kein Hinweis mehr, dass Kontor Schritte für die Ausbildung plant', 'plant für die Ausbildung' not in t and 'Kontor plant' not in t, t[:300])
go('#/checklisten'); w(0.3)
t = text('#ansicht')
pruef('1: Die Checkliste zeigt die drei Erinnerungen für Personal', all(x in t for x in ['Erinnerung: Ausbildungsvertrag bei der Kammer', 'Erinnerung: Ausbildungsplan', 'Erinnerung: Bei der Berufsschule anmelden']), t[:300])
pruef('1: Die Erinnerungen lassen sich ausschalten', zahl('.vorlage[data-key="Eintrittihk"] .schalter') == 1)
t = ev("document.body.innerText")
pruef('1: Nirgends steht, dass etwas „von allein“ passiert', 'von allein' not in t)

pruef('Keine Fehler in der Konsole', not fehler_konsole(), fehler_konsole()[:3])
ende('Feedback')
