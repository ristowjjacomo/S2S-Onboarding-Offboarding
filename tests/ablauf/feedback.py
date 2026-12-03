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

# 5. Alter: kein harter Stopp unter 15
def geburt(wert):
    go('#/eintritt'); stufe(1); tippe('#f-e-geburt', wert); verlasse('#f-e-geburt'); w(0.3)
    return text('#ansicht')
t = geburt('2030-01-01')
pruef('5: Geburtsdatum in der Zukunft ist ein Fehler', 'Das Datum liegt in der Zukunft. Bitte prüfe das Jahr.' in t, t[:300])
t = geburt('2016-01-01')
pruef('5: Unter 13 ist ein Fehler', 'Das wäre unter 13 Jahren. Bitte prüfe das Jahr.' in t, t[:300])
t = geburt('2012-09-01')
pruef('5: Mit 14 kein Fehler, sondern ein Hinweis', 'Unter 15 Jahren dürfen wir' not in t and 'Schülerpraktikum' in t and not da('#f-e-geburt[aria-invalid="true"]'), t[:400])
pruef('5: Knopf „Als Schülerpraktikum anlegen“ ist da', da('[data-akt=setze][data-wert=schuelerpraktikum]'))
klick('[data-akt=setze][data-wert=schuelerpraktikum]'); w(0.3)
stufe(2); w(0.3); t = text('#ansicht')
pruef('5: Schritt Vertrag zeigt Schule, Ansprechperson und den Kasten', all(x in t for x in ['Schule', 'Ansprechperson der Schule', 'Kein Arbeitsvertrag']) and da('.wahl-knopf.an[data-wert=schuelerpraktikum]'), t[:400])
pruef('5: Keine Probezeit und keine Arbeitserlaubnis im Schülerpraktikum', not da('[data-pfad="e.probezeit"]') and not da('[data-pfad="e.erlaubnis"]'), t[:600])
t = geburt('1940-01-01')
pruef('5: Über 80 nur ein Hinweis', 'Bitte prüfe das Jahr' in t and not da('#f-e-geburt[aria-invalid="true"]'), t[:300])
go('#/checklisten'); w(0.3); t = text('#ansicht')
pruef('5: Checkliste hat die Schritte für das Schülerpraktikum', 'Praktikumsvereinbarung mit der Schule' in t and 'nur Schülerpraktikum' in t)

pruef('Keine Fehler in der Konsole', not fehler_konsole(), fehler_konsole()[:3])
ende('Feedback')
