"""Personen filtern (Feedback 13): Mehrfachwahl mit Zahlen, Kombinationen, Adresse, Zurück, Neuladen, Gruppen, Mehr laden, Geschwindigkeit,
Vertraulichkeit in den Zahlen, Unternehmen und Team in Vorgängen und Kalender, Filter-Fenster am Handy.
Aufruf: python filter.py [Adresse von index.html]"""
from basis import *
import json, time

c = start()

def abmelden():
    ev("localStorage.removeItem('kontor-personal-anmeldung')"); neu_laden(); w(0.5)
def anmelden(rolle, pid=None):
    abmelden(); klick('.demo-person[data-rolle="%s"]' % rolle); w(0.6)
    if pid: waehle('#sichtPid', pid); w(0.4)
def zeilen(): return int(text('#p-zahl').split()[0]) if da('#p-zahl') else 0
def dom_zeilen(): return zahl('#ansicht .person-zeile')
def namen(): return liste('#ansicht .person-zeile .z-haupt strong')
def chip_zahl(k, w):
    t = ev("(function(){var b=[...document.querySelectorAll('#ansicht [data-akt=pChip][data-k=%s]:not(.p-weg)')].filter(x=>x.dataset.wert===%s)[0]; return b ? b.querySelector('.zahl').textContent : null})()" % (k, json.dumps(w)))
    return int(t) if t is not None else None
def chip(k, w):
    ev("[...document.querySelectorAll('#ansicht [data-akt=pChip][data-k=%s]:not(.p-weg)')].filter(x=>x.dataset.wert===%s)[0].click()" % (k, json.dumps(w))); w_(0.3)
def w_(t): time.sleep(t)
def sichtbar_personen(js_filter):
    return daten("d.personen.filter(function(p){return KP.logik.darfPerson(d,p) && (%s)}).length" % js_filter)

ev("localStorage.removeItem('kontor-personal-personen-filter')")
anmelden('Personal')
go('#/personen'); w(0.4)
alle = zeilen()
pruef('Ohne Filter stehen alle sichtbaren Personen da', alle == sichtbar_personen('true'), [alle])
klick('.p-filter-knopf'); w(0.3)
pruef('„Filter“ öffnet die Gruppen Unternehmen, Team, Büro und Beschäftigungsart', zahl('.p-gruppe-filter') == 4 and 'Beschäftigungsart' in text('#p-filter'))
n_pixel = sichtbar_personen("p.unternehmen==='Pixelwerk'")
pruef('Zahl am Filter stimmt: Pixelwerk', chip_zahl('u', 'Pixelwerk') == n_pixel, [chip_zahl('u', 'Pixelwerk'), n_pixel])
chip('u', 'Pixelwerk')
pruef('Pixelwerk gewählt: nur Pixelwerk in der Liste', zeilen() == n_pixel and 'Pixelwerk' in ev("location.hash") and 'u=Pixelwerk' in ev("location.hash"), [zeilen(), ev("location.hash")])
pruef('Knopf heißt jetzt „Filter (1)“', 'Filter (1)' in text('.p-filter-knopf'))
n_dev = sichtbar_personen("p.team==='Development'")
chip('u', 'Nordlicht Software')
n_beide = sichtbar_personen("p.unternehmen==='Pixelwerk' || p.unternehmen==='Nordlicht Software'")
pruef('Mehrfachwahl: Pixelwerk oder Nordlicht', zeilen() == n_beide, [zeilen(), n_beide])
pruef('Teamzahl rechnet mit dem Unternehmensfilter', chip_zahl('team', 'Development') == sichtbar_personen("p.team==='Development' && (p.unternehmen==='Pixelwerk' || p.unternehmen==='Nordlicht Software')"))
chip('team', 'Development')
soll = sichtbar_personen("p.team==='Development' && (p.unternehmen==='Pixelwerk' || p.unternehmen==='Nordlicht Software')")
pruef('Kombination Unternehmen und Team', zeilen() == soll, [zeilen(), soll])
klick('.p-filter-fuss .primaer'); w(0.3)
pruef('„Personen zeigen“ schließt das Fenster', not da('#p-filter'))
klick('[data-akt=pChip][data-k=status][data-wert=Gehen]'); w(0.3)
soll_g = daten("d.personen.filter(function(p){var k=KP.logik.status(d,p).k; return KP.logik.darfPerson(d,p) && p.team==='Development' && (p.unternehmen==='Pixelwerk' || p.unternehmen==='Nordlicht Software') && (k==='geht'||k==='weg')}).length")
pruef('Status und Filter kombiniert', zeilen() == soll_g, [zeilen(), soll_g])
pruef('Gewählte Filter stehen oben als Chips', zahl('.p-aktiv .p-weg') == 4, liste('.p-aktiv .p-weg'))
h_vorher = ev("location.hash")
neu_laden(); w(0.6)
pruef('Neuladen behält alle Filter', ev("location.hash") == h_vorher and zeilen() == soll_g and zahl('.p-aktiv .p-weg') == 4)
ev("history.back()"); w(0.6)
pruef('Zurück nimmt den letzten Klick zurück (Status)', 'status=' not in ev("location.hash") and zeilen() == soll, [ev("location.hash"), zeilen()])
ev("history.forward()"); w(0.6)
klick('.p-aktiv .p-weg[data-k=team]'); w(0.3)
pruef('Ein Chip lässt sich einzeln entfernen', 'team=' not in ev("location.hash") and zahl('.p-aktiv .p-weg') == 3)
go('#/uebersicht'); w(0.3); go('#/personen'); w(0.4)
pruef('Der Browser merkt sich die Filter (Menü „Personen“ ohne Angaben)', 'u=Pixelwerk' in ev("location.hash") and zahl('.p-aktiv .p-weg') == 3, ev("location.hash"))
klick('.p-aktiv [data-akt=pReset]'); w(0.3)
pruef('„Alle Filter zurücksetzen“', zeilen() == alle and not da('.p-aktiv') and 'alle=1' in ev("location.hash"))
go('#/uebersicht'); w(0.3); go('#/personen'); w(0.4)
pruef('Nach dem Zurücksetzen bleibt es ohne Filter', zeilen() == alle)
tippe('#pSuche', 'Development'); w(0.3)
pruef('Suche steht in der Adresse und als Chip', 'q=Development' in ev("location.hash") and 'Suche' in text('.p-aktiv'))
ev("var f=document.querySelector('#pSuche'); f.value=''; f.dispatchEvent(new Event('input',{bubbles:true}))"); w(0.3)

# Sortieren und Gruppieren
waehle('[data-feld=pSort]', 'team'); w(0.3)
teams = ev("[...document.querySelectorAll('#ansicht .person-zeile')].map(a => a.querySelector('.z-zwei > span').textContent)")
pruef('Sortieren nach Team', teams == sorted(teams, key=lambda x: x) and 'sort=team' in ev("location.hash"), teams[:5])
waehle('[data-feld=pSort]', 'eintritt'); w(0.3)
ein = daten("d.personen.filter(function(p){return KP.logik.darfPerson(d,p)}).sort(function(a,b){return a.eintritt<b.eintritt?1:a.eintritt>b.eintritt?-1:0})[0].vorname")
pruef('Sortieren nach Eintritt, neueste zuerst', namen()[0].startswith(ein), [namen()[:2], ein])
waehle('[data-feld=pSort]', 'name'); w(0.3)
waehle('[data-feld=pGruppe]', 'u'); w(0.3)
n_u = daten("Object.keys(d.personen.filter(function(p){return KP.logik.darfPerson(d,p)}).reduce(function(o,p){o[p.unternehmen]=1;return o},{})).length")
pruef('Gruppieren nach Unternehmen', zahl('.p-gruppe') == n_u and 'gruppe=u' in ev("location.hash"), [zahl('.p-gruppe'), n_u])
vorher = dom_zeilen()
klick('.p-gruppe-kopf[data-name="u:Pixelwerk"]'); w(0.3)
pruef('Eine Gruppe lässt sich einklappen', dom_zeilen() == vorher - n_pixel and ev("document.querySelector('.p-gruppe-kopf[data-name=\"u:Pixelwerk\"]').getAttribute('aria-expanded')") == 'false')
klick('.p-gruppe-kopf[data-name="u:Pixelwerk"]'); w(0.3)
waehle('[data-feld=pGruppe]', ''); w(0.3)

# Vertraulichkeit in den Zahlen
for r, pid in (('IT', None), ('Teamleitung', 13), ('Admin', None)):
    anmelden(r, pid); go('#/personen?alle=1'); w(0.4)
    g = int(ev("document.querySelector('[data-akt=pChip][data-k=status][data-wert=Gehen] .zahl').textContent"))
    soll = daten("d.personen.filter(function(p){var k=KP.logik.status(d,p).k; return KP.logik.darfPerson(d,p) && (k==='geht'||k==='weg')}).length")
    ohne = daten("d.personen.filter(function(p){return KP.logik.darfPerson(d,p) && p.austritt && !KP.logik.verborgen(d,p,'Austritt')}).length")
    pruef('%s: „Gehen“ zählt keinen vertraulichen Austritt' % r, g == soll, [g, soll, ohne])
    klick('.p-filter-knopf'); w(0.3)
    pruef('%s: Team Finance zählt die vertraulich eintretende Leitung nicht' % r, (chip_zahl('team', 'Finance') or 0) == sichtbar_personen("p.team==='Finance'"), [chip_zahl('team', 'Finance'), sichtbar_personen("p.team==='Finance'")])
    klick('.p-filter-knopf'); w(0.3)
    klick('[data-akt=pChip][data-k=status][data-wert=Gehen]'); w(0.3)
    pruef('%s: unter „Gehen“ steht weder Stefan noch Martin' % r, 'Roth' not in text('#ansicht .liste') and 'Seifert' not in text('#ansicht .liste'))
anmelden('Personal'); go('#/personen?status=Gehen'); w(0.4)
pruef('Personal: unter „Gehen“ stehen die vertraulichen Austritte mit Schloss', 'Stefan Roth' in text('#ansicht') and zahl('.person-zeile .geheim-marke') >= 2)

# Vorgänge und Kalender
go('#/vorgaenge?filter=Alle'); w(0.4)
alle_v = zahl('#ansicht .vorgang-zeile:not(.entwurf-zeile)')
waehle('[data-feld=oU]', 'Pixelwerk'); w(0.3)
soll_v = daten("d.vorgaenge.filter(function(v){var p=KP.logik.person(d,v.pid); return KP.logik.darfSehen(d,v) && p && p.unternehmen==='Pixelwerk'}).length")
pruef('Vorgänge: Filter Unternehmen', zahl('#ansicht .vorgang-zeile:not(.entwurf-zeile)') == soll_v and soll_v < alle_v and 'u=Pixelwerk' in ev("location.hash"), [soll_v, alle_v])
neu_laden(); w(0.5)
pruef('Vorgänge: Unternehmen bleibt nach dem Neuladen', ev("document.querySelector('[data-feld=oU]').value") == 'Pixelwerk' and zahl('#ansicht .vorgang-zeile:not(.entwurf-zeile)') == soll_v)
klick('[data-akt=orgReset]'); w(0.3)
pruef('Vorgänge: „Alle zeigen“', zahl('#ansicht .vorgang-zeile:not(.entwurf-zeile)') == alle_v)
go('#/kalender?tag=2027-04-01'); w(0.4)
klick('[data-pfad="kSicht"][data-wert="monat"]'); w(0.3)
vor_k = zahl('#ansicht .kal-eintrag')
waehle('[data-feld=oT]', 'Finance'); w(0.3)
nach_k = zahl('#ansicht .kal-eintrag')
pruef('Kalender: Filter Team', 0 < nach_k < vor_k and 'team=Finance' in ev("location.hash"), [vor_k, nach_k])
waehle('[data-feld=oT]', ''); w(0.3)

# Geschwindigkeit mit vielen Personen
ev("""(function(){ var d=JSON.parse(localStorage.getItem('%s'))||KP.beispieldaten(); var teams=['Development','Support','Sales','Marketing','Finance','Consulting']; var firmen=['Nordlicht Software','Pixelwerk','Datenhafen','Brückenbau IT'];
  for (var i=0;i<1500;i++) d.personen.push({id:5000+i, vorname:'Test'+i, nachname:'Person'+(i%%97), team:teams[i%%6], unternehmen:firmen[i%%4], position:'Fachkraft', typ:'Mitarbeiter', stunden:40, eintritt:'2020-0'+(1+i%%9)+'-01', modell:'Hybrid', land:'DE', standort:'Würth', chef:0, tage:['mo','di','mi','do','fr'], probezeit:0});
  localStorage.setItem('%s', JSON.stringify(d)); })()""" % (K, K))
neu_laden(); w(0.6)
go('#/personen?alle=1'); w(0.8)
zeit = ev("(function(){var t=performance.now(); [...document.querySelectorAll('[data-akt=pChip][data-k=status]')].filter(b=>b.dataset.wert==='Aktiv')[0].click(); return performance.now()-t})()")
pruef('1500 Personen mehr: ein Filterklick dauert unter 400 ms', zeit < 400, round(zeit))
pruef('Erst 50 Zeilen, dann „Mehr laden“', dom_zeilen() == 50 and da('[data-akt=pMehr]'), dom_zeilen())
klick('[data-akt=pMehr]'); w(0.4)
pruef('„Mehr laden“ zeigt 50 weitere', dom_zeilen() == 100)
klick('.p-filter-knopf'); w(0.3)
zeit2 = ev("(function(){var t=performance.now(); [...document.querySelectorAll('#p-filter [data-akt=pChip][data-k=team]')].filter(b=>b.dataset.wert==='Sales')[0].click(); return performance.now()-t})()")
pruef('Auch die Zahlen an allen Filtern rechnen schnell', zeit2 < 400, round(zeit2))
ev("localStorage.removeItem('%s')" % K)

# Handy
frisch('#/personen?alle=1', 390, 844); c.size(390, 844, mobile=True); w(0.4)
pruef('Handy: keine seitliche Rollbalken', breit())
klick('.p-filter-knopf'); w(0.3)
pruef('Handy: Filter öffnet als Fenster von unten', ev("getComputedStyle(document.querySelector('#p-filter')).position") == 'fixed' and breit())
chip('u', 'Pixelwerk'); chip('team', 'Design') if chip_zahl('team', 'Design') else None
pruef('Handy: Knopf zeigt „Filter (n)“', 'Filter (' in text('.p-filter-knopf'))
klick('.p-filter-fuss .primaer'); w(0.3)
pruef('Handy: nach „zeigen“ ist das Fenster zu, die Liste gefiltert', not da('#p-filter') and breit())
ev("localStorage.removeItem('kontor-personal-personen-filter')")
pruef('Keine Fehler in der Konsole', not fehler_konsole(), fehler_konsole()[:2])
pruef('Keine fremden Anfragen', not fremde_anfragen(), fremde_anfragen()[:2])
ende('Filter')
