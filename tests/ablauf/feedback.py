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

# 2. und 3. Arbeitszeit verteilen, Berufsschule
def je_tag(): return ev("Object.fromEntries([...document.querySelectorAll('.jetag-feld input')].map(i => [i.dataset.feld.slice(-1), i.value]))")
go('#/eintritt'); stufe(2); klick('.wahl-knopf', 'Vollzeit'); stufe(3)
klick('[data-pfad="e.verteilung"][data-wert="fest"]'); klick('[data-akt=umschalten][data-pfad="e.jeTagAn"]'); w(0.3)
pruef('2: Knopf „Gleichmäßig verteilen“ steht unter den Stunden je Tag', da('.jetag [data-akt=verteilen]'))
pruef('2: 40 Std. auf 5 Tage sind je 8', je_tag() == {'1': '8', '2': '8', '3': '8', '4': '8', '5': '8'}, je_tag())
tippe('#f-e-stunden', '32'); verlasse('#f-e-stunden'); klick('[data-pfad="e.tageZahl"][data-wert="3"]'); w(0.3)
pruef('2: Ohne eigene Werte verteilt Kontor neu: 32 auf 3 Tage = 11, 10,5, 10,5', je_tag() == {'1': '11', '2': '10.5', '3': '10.5'}, je_tag())
klick('[data-akt=tagUm][data-pfad="e.tage"][data-wert="3"]'); klick('[data-akt=tagUm][data-pfad="e.tage"][data-wert="5"]'); w(0.3)
pruef('2: Tag abwählen und anderen wählen verteilt neu', je_tag() == {'1': '11', '2': '10.5', '5': '10.5'}, je_tag())
tippe('[data-feld="e.jeTag.1"]', '12'); verlasse('[data-feld="e.jeTag.1"]'); w(0.3)
klick('[data-akt=tagUm][data-pfad="e.tage"][data-wert="5"]'); klick('[data-akt=tagUm][data-pfad="e.tage"][data-wert="4"]'); w(0.3)
pruef('2: Mit eigenen Werten verteilt Kontor nicht von selbst', je_tag().get('1') == '12', je_tag())
pruef('2: Dezenter Hinweis, wenn die Summe nicht stimmt', da('.jetag .hinweis.achtung, .jetag .fehler'), text('.jetag'))
klick('[data-akt=verteilen]'); w(0.3)
pruef('2: Auf Knopfdruck wieder gleichmäßig, Summe stimmt', je_tag() == {'1': '11', '2': '10.5', '4': '10.5'}, je_tag())

go('#/eintritt'); stufe(2); klick('.wahl-knopf', 'Auszubildende'); stufe(3); w(0.3)
erste = ev("document.querySelector('#ansicht .felder .feld-label').textContent")
pruef('3: Erste Frage im Schritt Arbeitszeit: „Wie läuft die Berufsschule?“', erste.startswith('Wie läuft die Berufsschule?'), erste)
pruef('3: Drei Antworten', all(da('[data-pfad="e.schulForm"][data-wert="%s"]' % k) for k in ['block', 'woche', 'offen']))
klick('[data-pfad="e.schulForm"][data-wert="block"]'); w(0.3)
pruef('3: Blockunterricht fragt nur Wochen und Beginn, beides freiwillig', da('#f-e-blockWochen') and da('#f-e-blockStart') and not da('[data-pfad="e.schultage"]'))
klick('[data-pfad="e.schulForm"][data-wert="woche"]'); w(0.3)
pruef('3: Jede Woche fragt 1 oder 2 Tage und welche', da('[data-pfad="e.schulTageZahl"][data-wert="2"]') and da('[data-akt=tagUm][data-pfad="e.schultage"]'))
klick('[data-pfad="e.verteilung"][data-wert="fest"]'); klick('[data-akt=umschalten][data-pfad="e.jeTagAn"]')
klick('[data-akt=tagUm][data-pfad="e.schultage"][data-wert="3"]'); w(0.3)
pruef('3: Der Schultag ist bei den Stunden je Tag markiert und zählt mit', 'Schule' in text('.jetag') and je_tag().get('3') == '8', text('.jetag'))
klick('[data-pfad="e.schulForm"][data-wert="offen"]'); w(0.3)
pruef('3: „Weiß ich noch nicht“ ist gültig und kündigt die Erinnerung an', 'Erinnerung' in text('#ansicht') and not da('.feld.hat-fehler [data-pfad="e.schulForm"]'))

pruef('Keine Fehler in der Konsole', not fehler_konsole(), fehler_konsole()[:3])
ende('Feedback')
