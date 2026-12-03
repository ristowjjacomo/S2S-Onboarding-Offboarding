"""Entscheidungen 1 bis 3 und die offenen Befunde aus docs/DURCHGANG.md (Punkt 23).
Kalender am Handy, Tour je Rolle, Ausstattung je Team nach Unternehmen, Begrüßung, Hinweise an Schritten,
Auswahl der vorgesetzten Person und des Paten, Wechsel auf Vollzeit.
Aufruf: python entscheidungen.py [Adresse von index.html]"""
from basis import *
import json

c = start()

# ---------- Entscheidung 1: Zeitraster nur am Rechner ----------
frisch('#/kalender')
klick('[data-pfad="kSicht"][data-wert="woche"]'); w(0.2)
pruef('Rechner: Woche als Liste oder Zeitraster', da('[data-pfad="kForm"][data-wert="raster"]'))
klick('[data-pfad="kForm"][data-wert="raster"]'); w(0.3)
pruef('Rechner: Zeitraster sichtbar', da('.kal-raster'))
c.size(390, 844, mobile=True); w(0.6)
pruef('Handy: kein Zeitraster, keine Wahl, die Woche ist eine Liste', not da('.kal-raster') and not da('[data-pfad="kForm"]') and breit())
c.size(1440, 900, mobile=False); w(0.6)
pruef('Zurück am Rechner: das Zeitraster ist wieder da', da('.kal-raster'))

# ---------- Befund 2: Begrüßung ohne echte Uhr ----------
frisch('#/uebersicht')
pruef('Begrüßung ohne Tageszeit, mit Vornamen', text('.gruss h1') == 'Hallo Katrin', text('.gruss h1'))

# ---------- Befund 5: Hinweise an fremden Schritten nennen die Rolle ----------
vid = daten("d.vorgaenge.filter(function(v){return v.art==='Eintritt' && !KP.logik.vertraulich(v) && KP.logik.stand(d,v).offen>0})[0].id")
go('#/vorgang/%d?phase=alle' % vid); w(0.4)
h = liste('.schritt-hilfe')
pruef('Personal: Hinweise an Schritten der IT oder des Hardware-Teams sagen, für wen sie sind', any(x.startswith('Für die IT:') or x.startswith('Für das Hardware-Team:') for x in h) and any(not x.startswith('Für ') for x in h), h[:4])

# ---------- Befund 6: Auswahl vorgesetzte Person und Pate ----------
frisch('#/eintritt')
for n in range(2, 6):
    klick('.stufe button[data-nr="%d"]' % n); w(0.2)
    if da('#f-e-chef'): break
chef = ev("[...document.querySelectorAll('#f-e-chef option')].map(o => o.value).filter(Boolean).map(Number)")
ws = daten("d.personen.filter(function(p){return p.typ==='Werkstudent'}).map(function(p){return p.id})")
pruef('Vorgesetzte Person: keine Werkstudenten', chef and not set(chef) & set(ws), [len(chef), set(chef) & set(ws)])
le = daten("KP.logik.leitungen(d).filter(function(p){return KP.logik.darfPerson(d,p)}).map(function(p){return p.id})")
pruef('Vorgesetzte Person: wer schon führt, steht oben', set(chef[:len(le)]) <= set(le) or 'führt schon ein Team' in ev("document.querySelector('#f-e-chef option:nth-child(2)').textContent"))
for n in range(2, 8):
    if da('#f-e-buddy'): break
    klick('.stufe button[data-nr="%d"]' % n); w(0.2)
pate = ev("[...document.querySelectorAll('#f-e-buddy option')].map(o => o.value).filter(Boolean).map(Number)")
neu = daten("d.personen.filter(function(p){return p.eintritt > '2026-09-03'}).map(function(p){return p.id})")
pruef('Pate oder Patin: niemand, der erst seit kurzem da ist', pate and not set(pate) & set(neu), [len(pate), set(pate) & set(neu)])

# ---------- Befund 7: Wechsel auf 40 Stunden ----------
tz = daten("d.personen.filter(function(p){return p.typ==='Mitarbeiter' && p.stunden>0 && p.stunden<40 && !p.austritt && !d.vorgaenge.some(function(v){return v.pid===p.id && v.art!=='Eintritt'})})[0].id")
frisch('#/wechsel?person=%d' % tz); w(0.4)
tippe('#f-x-datum', '01.02.2027'); verlasse('#f-x-datum')
tippe('#f-x-neu-stunden', '40'); w(0.3)
pruef('Wechsel: 40 Std. bei Teilzeit stellen von selbst auf Vollzeit', ev("document.querySelector('#f-x-neu-art').value") == 'vollzeit' and 'steht jetzt auf „Vollzeit“' in text('#ansicht'), [ev("document.querySelector('#f-x-neu-art').value")])
pruef('Wechsel: kein Fehler an den Stunden', 'hat-fehler' not in (ev("document.querySelector('#f-x-neu-stunden').closest('.feld').className") or ''))

# ---------- Entscheidung 2: Tour je Rolle ----------
ev("localStorage.removeItem('kontor-personal-tour'); localStorage.removeItem('kontor-personal-anmeldung')"); neu_laden(); w(0.5)
klick('.demo-person[data-rolle="IT"]'); w(1.2)
pruef('IT bekommt beim ersten Mal ihre eigene Tour', da('.tour-karte') and 'Schritt für die IT' in text('.tour-karte'), text('.tour-karte')[:120])
n_it = int(text('.tour-karte .etikett').lower().split('von')[-1])
pruef('Die Tour der IT ist kurz', n_it <= 6, n_it)
klick('[data-akt=tourEnde]'); w(0.3)
ev("localStorage.removeItem('kontor-personal-anmeldung')"); neu_laden(); w(0.5)
klick('.demo-person[data-rolle="IT"]'); w(1.2)
pruef('Beim zweiten Mal kommt die Tour nicht wieder', not da('.tour-karte'))
ev("localStorage.removeItem('kontor-personal-anmeldung')"); neu_laden(); w(0.5)
klick('.demo-person[data-rolle="Hardware"]'); w(1.2)
pruef('Hardware bekommt ihre eigene Tour', da('.tour-karte') and 'Geräte' in text('.tour-karte'))
klick('[data-akt=tourEnde]'); w(0.3)
ev("localStorage.removeItem('kontor-personal-anmeldung')"); neu_laden(); w(0.5)
klick('.demo-person[data-rolle="Teamleitung"]'); w(1.2)
pruef('Teamleitung bekommt ihre eigene Tour', da('.tour-karte') and 'dein Team' in text('.tour-karte'))
for i in range(8):
    if not da('.tour-karte'): break
    klick('#tour-weiter'); w(0.3)
pruef('Die Tour der Teamleitung lässt sich bis zum Ende durchklicken', not da('.tour-karte') and breit())
klick('#tourKnopf'); w(0.4)
pruef('Der Knopf mit dem Dreieck startet die Tour der Rolle erneut', da('.tour-karte') and 'dein Team' in text('.tour-karte'))
klick('[data-akt=tourEnde]'); w(0.3)

# ---------- Entscheidung 3: Ausstattung je Team ----------
frisch('#/checklisten?tab=Ausstattung')
gruppen = liste('.ctw-gruppe h3')
pruef('Ausstattung: Teams nach Unternehmen gruppiert', len(gruppen) >= 3 and zahl('.ctw-team') == daten("KP.LISTEN ? KP.LISTEN.teams.length : 0") or zahl('.ctw-team') > 20, [gruppen[:4], zahl('.ctw-team')])
tippe('#clTSuche', 'Finance'); w(0.3)
pruef('Ausstattung: Suche findet das Team', zahl('.ctw-team') >= 1 and all('Finance' in t for t in liste('.ctw-team strong')), liste('.ctw-team strong'))
klick('.ctw-team'); w(0.4)
pruef('Ausstattung: Klick öffnet die Vorlage des Teams', 'team=Finance' in ev("location.hash") and 'Finance' in text('.vorlagen-teams h2'))
tippe('#clTSuche', 'gibtesnicht'); w(0.3)
pruef('Ausstattung: leere Suche sagt, was zu tun ist', 'Suche leeren' in text('#ansicht'))
c.size(390, 844, mobile=True); w(0.4)
pruef('Ausstattung am Handy: kein seitliches Scrollen', breit())
pruef('Keine Fehler in der Konsole', not fehler_konsole(), fehler_konsole()[:2])
pruef('Keine fremden Anfragen', not fremde_anfragen(), fremde_anfragen()[:2])
ende('Entscheidungen')
