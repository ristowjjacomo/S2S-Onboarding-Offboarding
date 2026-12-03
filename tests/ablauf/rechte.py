"""Anmeldung im Prototyp und Rechte je Demo-Person: Menü, Vorgänge, Suche, Zähler und Kalender.
Aufruf: python rechte.py [Adresse von index.html]"""
from basis import *

c = start()

def abmelden():
    ev("localStorage.removeItem('kontor-personal-anmeldung')"); neu_laden(); w(0.6)

def anmelden(rolle):
    abmelden()
    klick('.demo-person[data-rolle="%s"]' % rolle); w(0.7)

def suche(q):
    ev("var f=document.querySelector('#suchfeld'); f.value=%s; f.dispatchEvent(new Event('input',{bubbles:true}))" % json.dumps(q)); w(0.3)
    t = text('#suchtreffer'); ev("var f=document.querySelector('#suchfeld'); f.value=''; f.dispatchEvent(new Event('input',{bubbles:true}))"); return t

def nav(): return liste('#nav .nav-punkt > span:not(.nav-zahl)')
def zeilen_vorgaenge():
    go('#/vorgaenge?filter=Alle'); w(0.4)
    return zahl('#ansicht .vorgang-zeile:not(.entwurf-zeile)')
def kalender_namen():
    go('#/kalender'); w(0.4)
    return ev("[...document.querySelectorAll('#ansicht [href^=\"#/vorgang/\"]')].map(a => a.getAttribute('href'))")

import json
personen = daten("d.personen.map(function(p){return {id:p.id, name:p.vorname+' '+p.nachname, firma:p.unternehmen, chef:p.chef}})")
pixel = [p for p in personen if p['firma'] == 'Pixelwerk']
nordlicht = [p for p in personen if p['firma'] == 'Nordlicht Software']

# ---------- Ohne Anmeldung ----------
abmelden()
pruef('Ohne Anmeldung gibt es nur die Anmeldeseite', ev("location.hash") == '#/anmelden' and da('.anmelden') and not ev("document.querySelector('#seitenleiste').offsetParent"), ev("location.hash"))
pruef('Die Seite ist klar als Demo gekennzeichnet', 'Mit Microsoft anmelden (Demo)' in text('.anmelden') and 'kein Passwort' in text('.anmelden'))
pruef('Für jede Rolle gibt es eine Demo-Person', zahl('.demo-person') == 9 and set(liste_attr := ev("[...document.querySelectorAll('.demo-person')].map(b => b.dataset.rolle)")) == {'Personal', 'Geschaeftsfuehrung', 'Admin', 'Teamleitung', 'IT', 'Hardware', 'Lohn', 'Mitarbeitende', 'Neu'}, liste_attr)
go('#/vorgaenge'); w(0.4)
pruef('Ein direkter Link führt ohne Anmeldung zur Anmeldeseite', ev("location.hash") == '#/anmelden')
pruef('Kein Passwortfeld', not da('input[type=password]'))

# ---------- Personal ----------
anmelden('Personal')
pruef('Personal: angemeldet, Leiste sagt „Angemeldet als“', ev("location.hash") == '#/uebersicht' and 'Angemeldet als' in text('#sicht') and 'Katrin Albers' in text('#sicht') and da('[data-akt=abmelden]'), text('#sicht'))
pruef('Personal: „Als andere Demo-Person anmelden“ ist da', 'Als andere Demo-Person anmelden' in text('#sicht') and da('#sichtRolle'))
alle_v = daten("d.vorgaenge.length")
n_pers = zeilen_vorgaenge()
pruef('Personal sieht alle Vorgänge', n_pers == alle_v, [n_pers, alle_v])
pruef('Personal findet Personen aus allen Unternehmen', pixel[0]['name'] in suche(pixel[0]['name']) and nordlicht[0]['name'] in suche(nordlicht[0]['name']))

# ---------- Geschäftsführung ----------
anmelden('Geschaeftsfuehrung')
pruef('Geschäftsführung: Menü ohne Melden und Einstellungen', 'Neuer Eintritt' not in nav() and 'Einstellungen' not in nav() and 'Vorgänge' in nav(), nav())
pruef('Geschäftsführung sieht alle Vorgänge', zeilen_vorgaenge() == alle_v)
go('#/vorgang/1'); w(0.4)
pruef('Geschäftsführung hakt nichts ab', zahl('button.haken') == 0 and zahl('.haken.fremd') > 0)

# ---------- Admin Pixelwerk ----------
anmelden('Admin')
pruef('Admin: angemeldet als Admin bei Pixelwerk', 'Admin bei Pixelwerk' in text('#sicht'), text('#sicht'))
v_pixel = daten("d.vorgaenge.filter(function(v){var p=d.personen.filter(function(q){return q.id===v.pid})[0]; return p.unternehmen==='Pixelwerk' || (v.d.neu && v.d.neu.unternehmen==='Pixelwerk')}).length")
n_adm = zeilen_vorgaenge()
pruef('Admin sieht genau die Vorgänge von Pixelwerk', n_adm == v_pixel and n_adm > 0, [n_adm, v_pixel])
pruef('Admin findet Pixelwerk in der Suche', pixel[0]['name'] in suche(pixel[0]['name']))
pruef('Admin findet niemanden aus Nordlicht', all(p['name'] not in suche(p['name']) for p in nordlicht[:4]))
go('#/person/%d' % nordlicht[0]['id']); w(0.4)
pruef('Admin: fremdes Stammdatenblatt ist gesperrt', 'anderen' in text('h1').lower() or 'gehört' in text('h1'), text('h1'))
kal = kalender_namen()
ids_pixel = daten("d.vorgaenge.filter(function(v){var p=d.personen.filter(function(q){return q.id===v.pid})[0]; return p.unternehmen==='Pixelwerk'}).map(function(v){return '#/vorgang/'+v.id})")
pruef('Admin: Kalender zeigt nur Pixelwerk', all(h in ids_pixel for h in kal), [h for h in kal if h not in ids_pixel][:4])
zahl_nav = ev("(function(){var z=document.querySelector('#nav a[href=\"#/vorgaenge\"] .nav-zahl span');return z?Number(z.textContent):0})()")
offen_pixel = daten("d.vorgaenge.filter(function(v){var p=d.personen.filter(function(q){return q.id===v.pid})[0]; return p.unternehmen==='Pixelwerk' && KP.logik.stand(d,v).offen>0}).length")
pruef('Admin: Zahl an „Vorgänge“ zählt nur Pixelwerk', zahl_nav == offen_pixel, [zahl_nav, offen_pixel])
go('#/eintritt'); w(0.3); klick('.stufe button[data-nr="4"]'); w(0.3)
pruef('Admin: im Eintritt steht nur Pixelwerk zur Wahl', ev("[...document.querySelectorAll('#f-e-unternehmen option')].map(o=>o.value).filter(Boolean)") == ['Pixelwerk'])
go('#/einstellungen'); w(0.3)
pruef('Admin: Einstellungen für alle Unternehmen sind gesperrt', 'Einstellungen' not in nav() and not da('#ansicht form'), nav())
go('#/geraete'); w(0.3)
g_fremd = daten("d.geraete.filter(function(g){var p=d.personen.filter(function(q){return q.id===g.pid})[0]; return !p || p.unternehmen!=='Pixelwerk'}).map(function(g){return g.sn}).filter(function(s){return s && s!=='wird vergeben'})")
pruef('Admin: Geräte anderer Unternehmen sind nicht zu sehen', not any(sn in text('#ansicht') for sn in g_fremd[:20]))

# ---------- Teamleitung ----------
anmelden('Teamleitung')
team = [p for p in personen if p['chef'] == 13]
pruef('Teamleitung findet ihr Team, aber niemanden aus Pixelwerk', team[0]['name'] in suche(team[0]['name']) and pixel[0]['name'] not in suche(pixel[0]['name']))

# ---------- IT, Hardware, Lohn ----------
for r in ('IT', 'Hardware', 'Lohn'):
    anmelden(r)
    n = zeilen_vorgaenge()
    soll = daten("d.vorgaenge.filter(function(v){return !KP.logik.vertraulich(v) && KP.logik.aufgaben(d,v).some(function(t){return t.wer==='%s'})}).length" % r)
    pruef('%s sieht genau die Vorgänge mit eigenen Schritten' % r, n == soll, [n, soll])

# ---------- Mitarbeitende ----------
anmelden('Mitarbeitende')
pruef('Mitarbeitende landen auf dem eigenen Stammdatenblatt', ev("location.hash") == '#/person/4', ev("location.hash"))
go('#/vorgaenge'); w(0.4)
pruef('Mitarbeitende kommen nicht an die Vorgänge', ev("location.hash") == '#/person/4')
t_andere = suche('Lena')
pruef('Suche nach einer Kollegin bleibt leer', 'Lena Hoffmann' not in t_andere, t_andere)

# ---------- Neu ----------
anmelden('Neu')
pruef('Die neue Person landet im Fragebogen', ev("location.hash") == '#/fragebogen' and 'Hallo Tim' in text('h1'))

# ---------- Abmelden ----------
klick('[data-akt=abmelden]') if da('[data-akt=abmelden]') else None
anmelden('Personal'); klick('[data-akt=abmelden]'); w(0.5)
pruef('Abmelden führt zur Anmeldeseite', ev("location.hash") == '#/anmelden' and da('.anmelden'))
neu_laden(); w(0.5)
pruef('Nach dem Neuladen bleibt man abgemeldet', ev("location.hash") == '#/anmelden')
anmelden('Personal')
waehle('#sichtRolle', 'Admin'); w(0.5)
pruef('Umschalten über „Als andere Demo-Person anmelden“ geht', 'Admin bei Pixelwerk' in text('#sicht'))
waehle('#sichtFirma', 'KI365'); w(0.5)
pruef('Der Admin lässt sich auf ein anderes Unternehmen setzen', 'Admin bei KI365' in text('#sicht'), text('#sicht'))

pruef('Keine Fehler in der Konsole', not fehler_konsole(), fehler_konsole()[:3])
ende('Rechte')
