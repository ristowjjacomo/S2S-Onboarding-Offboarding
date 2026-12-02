"""Formulare: Ausrichtung in jeder Breite, Schrift, freie Reihenfolge, Entwürfe.
Aufruf: python formulare.py [Adresse von index.html]"""
import json, os
from basis import *

c = start()
BREITEN = [(360, 800), (768, 900), (1024, 800), (1440, 900)]
if os.environ.get('KP_SCHNELL'): BREITEN = [(1440, 900)]

# ---------- 1. Ausrichtung: jedes Formular, jeder Schritt, jede Breite ----------
def pruefe_ausrichtung(name):
    s = ev("T.schief()"); h = ev("T.hoehen()")
    pruef('Ausrichtung ' + name, not s, s)
    pruef('Feldhöhen ' + name, len(h) <= 1, h)

def mit_erklaerungen(name):
    """Öffnet jede Erklärung einzeln. Kein Feld darf sich dabei bewegen."""
    n = zahl('.wofuer-knopf')
    for i in range(n):
        vor = ev("T.oben()")
        ev("document.querySelectorAll('.wofuer-knopf')[%d].click()" % i); w(0.25)
        offen = da('.popover'); nach = ev("T.oben()")
        pruef('Erklärung %d offen, nichts verrutscht, %s' % (i + 1, name), offen and vor == nach, [vor, nach])
        pruefe_ausrichtung(name + ', Erklärung %d offen' % (i + 1))
        ev("document.querySelectorAll('.wofuer-knopf')[%d].click()" % i); w(0.2)
        pruef('Erklärung %d wieder zu, %s' % (i + 1, name), not da('.popover'))

for b, hh in BREITEN:
    frisch('#/eintritt', b, hh)
    for nr in range(1, 7):
        klick('.stufe button[data-nr="%d"]' % nr); w(0.3)
        pruefe_ausrichtung('Eintritt Schritt %d, %d px' % (nr, b))
        mit_erklaerungen('Eintritt Schritt %d, %d px' % (nr, b))
        pruef('Kein seitliches Scrollen, Eintritt Schritt %d, %d px' % (nr, b), breit())
    # Befristung und Werkstudent blenden weitere Felder ein
    klick('.stufe button[data-nr="2"]'); klick('.wahl-knopf', 'Werkstudent'); klick('.wahl-knopf', 'Befristet'); w(0.2)
    pruefe_ausrichtung('Eintritt Vertrag mit Befristung, %d px' % b)
    # Alles als fehlend markieren: letzter Schritt, Anlegen
    klick('.stufe button[data-nr="6"]'); klick('.form-fuss .primaer'); w(0.3)
    pruef('Liste der fehlenden Angaben erscheint, %d px' % b, da('#fehl-kasten') and zahl('#fehl-kasten li') >= 5, zahl('#fehl-kasten li'))
    for nr in range(1, 6):
        klick('.stufe button[data-nr="%d"]' % nr); w(0.3)
        pruefe_ausrichtung('Eintritt Schritt %d mit Meldungen, %d px' % (nr, b))
        pruef('Kein seitliches Scrollen mit Meldungen, Schritt %d, %d px' % (nr, b), breit())
    # Falsches Format neben leerem Feld
    klick('.stufe button[data-nr="1"]'); tippe('#f-e-privatMail', 'nora@'); verlasse('#f-e-privatMail'); tippe('#f-e-mobil', '12'); verlasse('#f-e-mobil'); w(0.2)
    pruefe_ausrichtung('Eintritt Person mit falschem Format, %d px' % b)

    frisch('#/austritt', b, hh)
    for nr in range(1, 5):
        klick('.stufe button[data-nr="%d"]' % nr); w(0.3)
        pruefe_ausrichtung('Austritt Schritt %d, %d px' % (nr, b))
        mit_erklaerungen('Austritt Schritt %d, %d px' % (nr, b))
    klick('.stufe button[data-nr="4"]'); klick('.form-fuss .primaer'); w(0.3)
    for nr in range(1, 4):
        klick('.stufe button[data-nr="%d"]' % nr); w(0.3)
        pruefe_ausrichtung('Austritt Schritt %d mit Meldungen, %d px' % (nr, b))
        pruef('Kein seitliches Scrollen, Austritt Schritt %d, %d px' % (nr, b), breit())

    frisch('#/wechsel', b, hh)
    pruefe_ausrichtung('Wechsel leer, %d px' % b)
    klick('.form-fuss .primaer'); w(0.3)
    pruefe_ausrichtung('Wechsel mit Meldungen, %d px' % b)
    pid = ev("[...document.querySelectorAll('#f-x-pid option')].map(o => o.value).filter(v => v !== '0')[0]")
    waehle('#f-x-pid', pid); w(0.3)
    pruefe_ausrichtung('Wechsel mit Person, %d px' % b)
    mit_erklaerungen('Wechsel, %d px' % b)
    pruef('Kein seitliches Scrollen, Wechsel, %d px' % b, breit())

    frisch('#/geraete', b, hh)
    klick('[data-akt=gNeuAuf]'); w(0.3)
    pruefe_ausrichtung('Neues Gerät, %d px' % b)
    klick('form[data-form=g] .primaer'); w(0.3)
    pruefe_ausrichtung('Neues Gerät mit Meldungen, %d px' % b)

# ---------- 2. Schrift: Inter auf jedem sichtbaren Element ----------
frisch('#/uebersicht')
pruef('Inter ist geladen', ev("document.fonts.ready.then(() => document.fonts.check('14px Inter') && [...document.fonts].filter(f => f.status === 'loaded').length > 0)"))
SEITEN = ['#/uebersicht', '#/vorgaenge', '#/kalender', '#/personen', '#/eintritt', '#/austritt', '#/wechsel', '#/geraete', '#/wiederkehrend', '#/checklisten']
vid = daten("d.vorgaenge[0].id"); pid0 = daten("d.personen[0].id")
for s in SEITEN + ['#/vorgang/%s' % vid, '#/person/%s' % pid0]:
    go(s); w(0.3)
    f = ev("T.fremdeSchrift()")
    pruef('Schrift Inter auf ' + s, not f, f)
for thema in ['dunkel']:
    klick('#themaKnopf'); go('#/eintritt'); f = ev("T.fremdeSchrift()"); pruef('Schrift Inter, dunkel', not f, f); klick('#themaKnopf')
go('#/eintritt'); klick('.stufe button[data-nr="2"]')
f = ev("T.fremdeSchrift()"); pruef('Schrift Inter in Datumsfeld und Auswahl', not f, f)
klick('.stufe button[data-nr="1"]'); ev("document.querySelector('.wofuer-knopf').click()"); w(0.2)
f = ev("T.fremdeSchrift()"); pruef('Schrift Inter im Popover', da('.popover') and not f, f)
ev("document.querySelector('.wofuer-knopf').click()")
go('#/geraete'); klick('[data-akt=zuruecksetzen]'); w(0.3)
f = ev("T.fremdeSchrift()"); pruef('Schrift Inter im Dialog', da('.modal') and not f, f)
klick('[data-akt=modalZu]')
go('#/uebersicht'); klick('#tourKnopf'); w(0.6)
f = ev("T.fremdeSchrift()"); pruef('Schrift Inter in der Tour', da('.tour-karte') and not f, f)
klick('[data-akt=tourEnde]')
go('#/eintritt'); tippe('#f-e-vorname', 'Test'); go('#/uebersicht'); w(0.3)
f = ev("T.fremdeSchrift()"); pruef('Schrift Inter im Toast', bool(toast()) and not f, [toast(), f])
c.send('Emulation.setEmulatedMedia', {'media': 'print'}); go('#/vorgang/%s' % vid); w(0.3)
f = ev("T.fremdeSchrift()"); pruef('Schrift Inter in der Druckansicht', not f, f)
c.send('Emulation.setEmulatedMedia', {'media': ''})

# ---------- 3. Freie Reihenfolge ----------
frisch('#/eintritt')
pruef('Alle sechs Schritte sind Knöpfe', zahl('.stufe button') == 6, zahl('.stufe button'))
klick('.stufe button[data-nr="3"]')
pruef('Schritt 3 öffnet sich, obwohl 1 und 2 leer sind', text('#stufe-titel') == 'Zuordnung', text('#stufe-titel'))
waehle('#f-e-unternehmen', ev("document.querySelector('#f-e-unternehmen').options[1].value")); waehle('#f-e-team', ev("document.querySelector('#f-e-team').options[1].value"))
pruef('Schritt 3 steht auf „teilweise“', da('.stufe.teil button[data-nr="3"]'), liste('.stufe'))
pruef('Schritt 3 nennt, wie viel fehlt', 'fehlt noch' in text('.stufe button[data-nr="3"]') or 'fehlen noch' in text('.stufe button[data-nr="3"]'), text('.stufe button[data-nr="3"]'))
pruef('Fußzeile zeigt „Gespeichert um“', 'Gespeichert um' in text('.form-stand'), text('.form-stand'))
pruef('Entwurf heißt „Neuer Eintritt ohne Namen“ mit Datum', 'Neuer Eintritt ohne Namen' in text('.entwurf-marke') and '02.12.2026' in text('.entwurf-marke'), text('.entwurf-marke'))
klick('.form-fuss .primaer')
pruef('„Weiter“ geht weiter, obwohl Pflichtangaben fehlen', text('#stufe-titel') == 'Ausstattung', text('#stufe-titel'))
klick('.stufe button[data-nr="3"]')
pruef('Fehlende Pflichtangabe bleibt markiert, aber nicht rot', da('.feld.hat-fehlt') and not da('.feld.hat-fehler'), [zahl('.feld.hat-fehlt'), zahl('.feld.hat-fehler')])
neu_laden()
pruef('Nach dem Neuladen ist der Entwurf noch da, im selben Schritt', text('#stufe-titel') == 'Zuordnung' and ev("document.querySelector('#f-e-team').value") != '', text('#stufe-titel'))
klick('.stufe button[data-nr="1"]')
tippe('#f-e-privatMail', 'nora@'); verlasse('#f-e-privatMail')
pruef('Falsches Format wird sofort rot gemeldet', da('#f-e-privatMail[aria-invalid="true"]') and 'vollständig' in text('.feld.hat-fehler .fehler'), text('.feld.hat-fehler'))
tippe('#f-e-privatMail', 'nora@beispiel.de'); w(0.2)
pruef('Gültige Eingabe bekommt einen Haken', da('.feld.gut #f-e-privatMail') and not da('.feld.hat-fehler'))
klick('.stufe button[data-nr="6"]')
pruef('Knopf zum Anlegen ist gesperrt', da('.form-fuss .primaer.gesperrt[aria-disabled="true"]'))
n_vor = daten("d.vorgaenge.length")
klick('.form-fuss .primaer')
pruef('Klick auf den gesperrten Knopf legt nichts an und öffnet keinen Dialog', daten("d.vorgaenge.length") == n_vor and not da('.modal'))
pruef('Die Liste nennt die fehlenden Angaben als Knöpfe', zahl('#fehl-kasten li button') >= 4 and 'Vorname' in text('#fehl-kasten'), text('#fehl-kasten'))
klick('#fehl-kasten li button', 'Erster Arbeitstag'); w(0.4)
pruef('Die Zeile führt direkt ins Feld', text('#stufe-titel') == 'Vertrag' and ev("document.activeElement.id") == 'f-e-eintritt', [text('#stufe-titel'), ev("document.activeElement.id")])
klick('.stufe button[data-nr="6"]'); klick('#fehl-kasten li button', 'Mitarbeitertyp'); w(0.4)
pruef('Bei einer Auswahl landet der Fokus auf dem ersten Knopf', ev("document.activeElement.className").find('wahl-knopf') >= 0, ev("document.activeElement.className"))

# Alles ausfüllen, in bunter Reihenfolge
klick('.wahl-knopf', 'Mitarbeiter/in'); tippe('#f-e-eintritt', '2027-02-01'); klick('.wahl-knopf', 'Nein')
klick('.stufe button[data-nr="3"]'); klick('.wahl-knopf', 'Homeoffice')
klick('.stufe button[data-nr="1"]'); tippe('#f-e-vorname', 'Mira'); tippe('#f-e-nachname', 'Testfall')
pruef('Entwurf trägt jetzt den Namen', 'Eintritt von Mira Testfall' in text('.entwurf-marke'), text('.entwurf-marke'))
klick('.stufe button[data-nr="6"]')
pruef('Alles da: Knopf ist frei, keine Liste mehr', not da('.primaer.gesperrt') and not da('#fehl-kasten'), text('#fehl-kasten'))
pruef('Alle Schritte tragen einen Haken oder sind besucht', zahl('.stufe.voll') >= 4, liste('.stufe'))
klick('.form-fuss .primaer'); w(0.3)
pruef('Rückfrage vor dem Anlegen', 'Eintritt anlegen?' in modal(), modal())
ev("var b = document.querySelector('.modal .primaer'); b.click(); b.click();"); w(0.6)
pruef('Doppelklick legt nur einen Eintritt an', daten("d.vorgaenge.length") == n_vor + 1 and daten("d.personen.filter(function(p){return p.nachname==='Testfall'}).length") == 1, daten("d.vorgaenge.length"))
pruef('Der Entwurf ist nach dem Anlegen weg', len(entwuerfe()) == 0, entwuerfe())

# Austritt in freier Reihenfolge
frisch('#/austritt')
klick('.stufe button[data-nr="3"]'); klick('.stufe button[data-nr="2"]')
pruef('Austritt: Schritt 2 vor Schritt 1 erreichbar', text('#stufe-titel') == 'Übergabe', text('#stufe-titel'))
klick('.stufe button[data-nr="4"]'); klick('.form-fuss .primaer')
pruef('Austritt: Liste der fehlenden Angaben', zahl('#fehl-kasten li button') >= 3, text('#fehl-kasten'))
klick('#fehl-kasten li button', 'Person'); w(0.4)
pruef('Austritt: Link führt ins Feld Person', ev("document.activeElement.id") == 'f-a-pid', ev("document.activeElement.id"))

# Wechsel
frisch('#/wechsel')
klick('.form-fuss .primaer')
pruef('Wechsel: Liste der fehlenden Angaben', zahl('#fehl-kasten li button') >= 2, text('#fehl-kasten'))
klick('#fehl-kasten li button', 'Gilt ab'); w(0.3)
pruef('Wechsel: Link führt ins Feld', ev("document.activeElement.id") == 'f-x-datum', ev("document.activeElement.id"))

# Tastatur: Enter geht weiter, Esc schließt die Erklärung
frisch('#/eintritt')
ev("document.querySelector('.wofuer-knopf').focus(); document.querySelector('.wofuer-knopf').click()"); w(0.2)
c.send('Input.dispatchKeyEvent', {'type': 'keyDown', 'key': 'Escape', 'code': 'Escape', 'windowsVirtualKeyCode': 27}); c.send('Input.dispatchKeyEvent', {'type': 'keyUp', 'key': 'Escape', 'code': 'Escape', 'windowsVirtualKeyCode': 27}); w(0.2)
pruef('Esc schließt die Erklärung, der Fokus bleibt am Knopf', not da('.popover') and ev("document.activeElement.className").find('wofuer-knopf') >= 0, ev("document.activeElement.className"))
ev("document.querySelector('#f-e-vorname').focus()")
c.send('Input.dispatchKeyEvent', {'type': 'keyDown', 'key': 'Enter', 'code': 'Enter', 'windowsVirtualKeyCode': 13, 'text': '\r'}); c.send('Input.dispatchKeyEvent', {'type': 'keyUp', 'key': 'Enter', 'code': 'Enter', 'windowsVirtualKeyCode': 13}); w(0.4)
pruef('Enter im Feld geht zum nächsten Schritt', text('#stufe-titel') == 'Vertrag', text('#stufe-titel'))

pruef('Keine Fehler in der Konsole', not fehler_konsole(), fehler_konsole()[:3])
pruef('Keine fremden Anfragen', not fremde_anfragen(), fremde_anfragen()[:3])
ende('Formulare')
