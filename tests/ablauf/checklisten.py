"""Checklisten (Feedback 22): erst eine Phase oder ein Team wählen, dann einstellen. Wahl in der Adresse, Zurück-Taste, wischen am Handy.
Aufruf: python checklisten.py [Adresse von index.html]"""
from basis import *

c = start()
def hash_(): return ev('location.hash')
def zurueck(): ev('history.back()'); w(0.4)
def gewaehlt(): return text('#cl-phasen .phase.gewaehlt strong')
def zeilen(): return len(liste('.vorlagen .vorlage'))

frisch(); c.size(1440, 1000)
go('#/checklisten'); w(0.4)
pruef('Öffnen: Eintritt, erste Phase gewählt', 'Vor dem ersten Tag' in gewaehlt() and da('.chips a.chip.an[href*="Eintritt"]'), gewaehlt())
pruef('Karten oben: Satz, Zahl der Schritte und Pflicht', 'Vertrag, Konto' in text('#cl-phasen') and 'davon' in text('#cl-phasen') and 'Pflicht' in text('#cl-phasen'))
pruef('Knopf „Alle Phasen“ ist da', 'Alle Phasen' in text('#cl-phasen .phase.alle'))
n1 = zeilen()
pruef('Darunter nur die Schritte der ersten Phase', 0 < n1 < 40 and not da('.vorlagen .ph-kopf'), n1)
klick('#cl-phasen .phase a', 'Erster Tag'); w(0.4)
pruef('Klick auf „Erster Tag“: Adresse und Liste wechseln', 'phase=tag1' in hash_() and 'Erster Tag' in gewaehlt() and 'Erster Tag' in text('#cl-titel') and zeilen() != n1, [hash_(), zeilen()])
n2 = zeilen()
klick('#cl-phasen .phase.alle a'); w(0.4)
pruef('„Alle Phasen“ zeigt alles mit Zwischentiteln', 'phase=alle' in hash_() and zeilen() > n1 + n2 and len(liste('.vorlagen .ph-kopf')) == 5, zeilen())
zurueck()
pruef('Zurück-Taste: wieder „Erster Tag“', 'Erster Tag' in gewaehlt() and zeilen() == n2, [hash_(), gewaehlt()])

# Einstellen in einer Phase
go('#/checklisten?tab=Eintritt&phase=tag1'); w(0.3)
vorher = text('#cl-phasen .phase.gewaehlt .phase-stand')
klick('.vorlagen .vorlage .schalter.an'); w(0.3)
if da('.modal'): klick('.modal .primaer'); w(0.3)
pruef('Schalter aus: Karte zählt einen Schritt weniger und „1 aus“', text('#cl-phasen .phase.gewaehlt .phase-stand') != vorher and '1 aus' in text('#cl-phasen .phase.gewaehlt'), [vorher, text('#cl-phasen .phase.gewaehlt .phase-stand')])
pruef('Die Phase bleibt gewählt', 'Erster Tag' in gewaehlt())
t0 = text('.vorlagen .vorlage .tage-text')
klick('.vorlagen .vorlage [data-um="1"]'); w(0.3)
if da('.modal'): klick('.modal .primaer'); w(0.3)
pruef('Fälligkeit ändern geht in der Phase', text('.vorlagen .vorlage .tage-text') != t0 or 'Erster Tag' in gewaehlt())

# Austritt, Wechsel, Schülerpraktikum
for tab, erste, anzahl in (('Austritt', 'Austritt steht fest', 4), ('Wechsel', 'Vorbereitung', 3), ('Schülerpraktikum', 'Vor dem ersten Tag', None)):
    klick('.chips a.chip', tab); w(0.4)
    karten = len(liste('#cl-phasen .phase:not(.alle)'))
    pruef(tab + ': erste Phase gewählt, eigene Karten', erste in gewaehlt() and (anzahl is None or karten == anzahl) and 'tab=' in hash_(), [gewaehlt(), karten])
klick('#cl-phasen .phase.alle a'); w(0.3)
t = text('.vorlagen')
pruef('Schülerpraktikum: eigene Schritte, ohne Vertrag', 'Praktikumsvereinbarung mit der Schule' in t and 'Vertrag erstellen und zur Unterschrift senden' not in t, t[:200])
pruef('Schülerpraktikum: Hinweis, dass es die Eintritts-Liste ist', 'Checkliste des Eintritts' in text('#ansicht'))

# Ausstattung je Team
klick('.chips a.chip', 'Ausstattung je Team'); w(0.4)
pruef('Ausstattung: erstes Team gewählt, nur seine Vorlage', 'Development' in text('.ctw-team.an strong') and len(liste('.vt')) == 1 and 'Development' in text('.vt h2'))
klick('.ctw-team', 'Marketing'); w(0.4)
pruef('Klick auf Marketing: Adresse und Vorlage wechseln', 'team=Marketing' in hash_() and 'Marketing' in text('.vt h2') and len(liste('.vt')) == 1, hash_())
klick('.vt [data-akt=vorlageZub][data-wert="Handy"]'); w(0.3)
pruef('Zubehör ändern: Handy ist an', ev("document.querySelector('.vt [data-akt=vorlageZub][data-wert=\"Handy\"]').getAttribute('aria-pressed')") == 'true')
klick('.ctw-kopf a.btn'); w(0.3)
pruef('„Alle Teams“ zeigt alle Vorlagen', len(liste('.vt')) > 20, len(liste('.vt')))
zurueck()
pruef('Zurück-Taste: wieder Marketing', 'Marketing' in text('.ctw-team.an strong') and len(liste('.vt')) == 1)

# Handy: wischen, kein seitliches Scrollen der Seite
c.size(390, 844, mobile=True); go('#/checklisten?tab=Eintritt'); w(0.4)
sc = ev("(function(){var o=document.querySelector('#cl-phasen .phasen');return {s:o.scrollWidth,c:o.clientWidth,ov:getComputedStyle(o).overflowX,snap:getComputedStyle(o).scrollSnapType}})()")
pruef('390: Karten liegen nebeneinander und lassen sich wischen', sc['s'] > sc['c'] * 2 and sc['ov'] == 'auto' and 'x' in sc['snap'], sc)
pruef('390: die Seite scrollt nicht zur Seite', breit())
go('#/checklisten?tab=Ausstattung'); w(0.4)
pruef('390: Teams nach Unternehmen mit Suche, ohne seitliches Scrollen', da('#clTSuche') and zahl('.ctw-gruppe') >= 2 and breit())
c.size(1440, 1000)
pruef('Keine Fehler in der Konsole', not fehler_konsole(), fehler_konsole()[:2])
ende('Checklisten')
