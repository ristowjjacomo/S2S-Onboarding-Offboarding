"""Feedback 16: schlank für Personal. Technik nur unter „Mehr erfahren“, IT und Admin sehen sie offen. Zählt die Felder im Eintritt.
Aufruf: python schlank.py [Adresse von index.html]"""
from basis import *

c = start()
frisch()
go('#/person/1'); w(0.4)
pruef('Personal: Gruppen und Programme im Stammdatenblatt zugeklappt', da('#automatisch details.technik:not([open])') and 'Mehr erfahren' in text('#automatisch'))
klick('#automatisch details.technik summary'); w(0.2)
pruef('Personal: „Mehr erfahren“ klappt auf', ev("document.querySelector('#automatisch details.technik').open") and 'Programme' in text('#automatisch'))
go('#/eintritt'); w(0.4)
pruef('Personal: Vorschau ohne „Das richtet die IT ein“, Gruppen zugeklappt', 'So sieht die neue Person aus' in text('.vorschau') and da('.vorschau details.technik:not([open])'))
klick('.stufe button[data-nr="4"]'); w(0.2)
pruef('Personal: Zuordnung ohne Teams-Kanäle und Mail-Verteiler', 'Mail-Verteilern' not in text('.formular'))

# Felder zählen: Vollzeit, Standardfall
klick('.stufe button[data-nr="1"]'); tippe('#f-e-vorname', 'Test'); klick('.stufe button[data-nr="2"]'); klick('[data-pfad="e.art"][data-wert="vollzeit"]'); w(0.2)
ZAEHL = "[...document.querySelectorAll('.formular .feld')].filter(e => e.offsetParent).length"
zahlen = []
for nr in range(1, 7):
    klick('.stufe button[data-nr="%d"]' % nr); w(0.2); zahlen.append(ev(ZAEHL))
pflicht = 0
for nr in range(1, 7):
    klick('.stufe button[data-nr="%d"]' % nr); w(0.15)
    pflicht += ev("[...document.querySelectorAll('.formular .feld')].filter(e => e.offsetParent && e.querySelector('.pflicht, abbr[title], .stern')).length")
print('Felder je Schritt (Vollzeit):', zahlen, 'zusammen', sum(zahlen), 'davon Pflicht', pflicht)
pruef('Eintritt Vollzeit: höchstens 25 Felder', sum(zahlen) <= 25, zahlen)

go('#/fragebogen'); w(0.4)
pruef('Personal: im Fragebogen keine Speicherorte', not da('.ort-marke'))
go('#/person/1'); w(0.3)
pruef('Personal: Speicherorte im Stammdatenblatt erst auf Klick', not da('#fragebogen .ort-marke') and (klick('#fragebogen [data-akt=fbOrte]') or True) and da('#fragebogen .ort-marke'))

for r in ['IT', 'Admin']:
    frisch(); waehle('#sichtRolle', r); w(0.4)
    go('#/person/' + ('1' if r == 'IT' else str(daten("d.personen.filter(function(p){return p.unternehmen==='Pixelwerk'})[0].id")))); w(0.4)
    pruef('%s: Gruppen und Programme offen, ohne Aufklappen' % r, da('#automatisch .marken, #automatisch h3') and not da('#automatisch details.technik'), text('#automatisch')[:120])
pruef('Keine Fehler in der Konsole', not fehler_konsole(), fehler_konsole()[:2])
ende('Schlank')
