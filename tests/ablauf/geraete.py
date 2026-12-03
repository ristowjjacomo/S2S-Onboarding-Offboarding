"""Ausstattung je Team, Inventar je Büro, Reservieren, Einkauf, Verschieben und die Geräteseite (Feedback 4, 15 und 18).
Aufruf: python geraete.py [Adresse von index.html]"""
from basis import *

c = start()

def stufe(n): klick('.stufe button[data-nr="%d"]' % n); w(0.3)
def eintritt(vorname, nachname, datum, firma, team, modell, land='Germany'):
    frisch('#/eintritt') if False else go('#/eintritt'); w(0.3)
    tippe('#f-e-vorname', vorname); tippe('#f-e-nachname', nachname); tippe('#f-e-privatMail', vorname.lower() + '@beispiel.de'); tippe('#f-e-geburt', '1994-04-12')
    stufe(2); klick('.wahl-knopf', 'Vollzeit'); tippe('#f-e-eintritt', datum); verlasse('#f-e-eintritt'); klick('.wahl-knopf', 'Nein')
    stufe(4); waehle('#f-e-land', land); waehle('#f-e-unternehmen', firma); waehle('#f-e-team', team); klick('.wahl-knopf', modell)
def anlegen():
    stufe(7); klick('.form-fuss .primaer'); w(0.3); klick('.modal .primaer'); w(0.7)
def person(nachname): return daten("d.personen.filter(function(p){return p.nachname==='%s'})[0]" % nachname)
def geraete_von(pid): return daten("d.geraete.filter(function(g){return g.pid===%d}).map(function(g){return [KP.logik.teilVon(g), g.status, g.buero]})" % pid)

# ---------- 4a: Ausstattung kommt aus der Vorlage ----------
frisch('#/eintritt')
eintritt('Nora', 'Lindquist', '2026-12-21', 'Gipfel 365', 'Development', 'Office')
pruef('4: Zuständiges Büro ist das Stammbüro Wismar', ev("document.querySelector('#f-e-buero').value") == 'Wismar')
stufe(5)
pruef('4: Im Schritt Ausstattung gibt es nichts zu wählen', not da('form [data-pfad="e.geraet"]') and not da('form [data-pfad^="e.zubehoer"]'))
pruef('4: „Das bekommt Nora, Vorlage Team Development“', 'Das bekommt Nora, Vorlage Team Development' in text('#ausstattung-vorlage') and da('#ausstattung-vorlage a[href*="checklisten?tab=Ausstattung"]'), text('#ausstattung-vorlage'))
pruef('4: Abgleich mit dem Lager in Wismar', text('#abgleich-satz') == 'Im Büro Wismar vorhanden: Monitor, Maus und Tastatur. Wird bestellt: Laptop Windows, Headset.', text('#abgleich-satz'))
stufe(4); waehle('#f-e-team', 'Sales'); stufe(5)
pruef('4: Team geändert, Vorlage neu gezogen', 'Vorlage Team Sales' in text('#ausstattung-vorlage') and 'Handy' in text('#ausstattung-vorlage'))
stufe(4); waehle('#f-e-team', 'Development')
n_vor = daten('d.geraete.length')
anlegen()
nora = person('Lindquist')
pruef('4: Eintritt angelegt', bool(nora) and ev('location.hash').startswith('#/vorgang/'), ev('location.hash'))
gv = geraete_von(nora['id'])
pruef('4: Monitor und Maus und Tastatur sind für Nora reserviert', sorted([g[0] for g in gv if g[1] == 'Reserviert']) == ['Maus und Tastatur', 'Monitor'], gv)
pruef('4: Nur Laptop und Headset werden bestellt, im Büro Wismar', sorted([g[0] for g in gv if g[1] == 'Zu bestellen']) == ['Headset', 'Laptop Windows'] and all(g[2] == 'Wismar' for g in gv), gv)
pruef('4: Schritt nennt genau die fehlenden Teile', 'Bestellen: Laptop Windows, Headset' in text('#ansicht'), text('#ansicht')[:500])
go('#/uebersicht'); w(0.4)
pruef('4: Übersicht weist auf den Einkauf in den nächsten 4 Wochen hin', 'Lindquist' in text('#einkauf-hinweis'), text('#einkauf-hinweis'))
go('#/person/%d' % nora['id']); w(0.4)
pruef('4: Stammdatenblatt zeigt die Ausstattung mit Stand', 'Vorhanden und reserviert' in text('#ausstattung') and 'Wird bestellt' in text('#ausstattung') and 'Vorlage Team Development' in text('#ausstattung'), text('#ausstattung'))

# ---------- 18: Verschieben statt bestellen ----------
go('#/geraete'); w(0.4)
pruef('15: Einkauf nötig nennt Wismar und Nora', 'Deutschland, Wismar' in text('#einkauf') and 'Nora Lindquist' in text('#einkauf'), text('#einkauf'))
pruef('18: Vorschlag „In Fürth sind 2 Windows-Laptops frei. Verschieben statt bestellen?“', 'In Fürth sind 2 Windows-Laptops frei. Verschieben statt bestellen?' in text('#einkauf'), text('#einkauf'))
ids = ev("[...document.querySelectorAll('#einkauf [data-akt=gVerschieben]')].map(b => b.dataset.id)")
nid = [i for i in ids if daten("d.geraete.filter(function(g){return g.id==='%s'})[0].pid" % i) == nora['id']]
for i in nid:
    klick('#einkauf [data-akt=gVerschieben][data-id="%s"]' % i); w(0.2)
    pruef('18: Rückfrage vor dem Verschieben', 'Verschieben statt bestellen?' in modal(), modal())
    klick('.modal .primaer'); w(0.5)
gv = geraete_von(nora['id'])
pruef('18: Beide Teile sind unterwegs zwischen Büros, nichts mehr zu bestellen', sorted([g[1] for g in gv]).count('Unterwegs zwischen Büros') == 2 and not any(g[1] == 'Zu bestellen' for g in gv), gv)
v_nora = daten("d.vorgaenge.filter(function(v){return v.pid===%d})[0].id" % nora['id'])
pruef('18: „Gerät bestellen“ ist damit erledigt', bool(daten("d.vorgaenge.filter(function(v){return v.id===%d})[0].done.bestellen" % v_nora)))
go('#/geraete?status=' + 'Unterwegs zwischen Büros'); w(0.4)
klick('.g-liste [data-akt=gWeiter]'); w(0.4)
pruef('18: „Ist angekommen“ macht daraus eine Reservierung', any(g[1] == 'Reserviert' and g[0] in ('Laptop Windows', 'Headset') for g in geraete_von(nora['id'])), geraete_von(nora['id']))
go('#/uebersicht'); w(0.4)
pruef('15: Ohne offenen Einkauf kein Hinweis auf der Übersicht für Nora', 'Lindquist' not in text('#ansicht .meldung.warn'))

# ---------- 4c: alles da, Schritt gleich erledigt ----------
eintritt('Lasha', 'Testadze', '2027-02-01', 'Nordlicht Software Georgia', 'Development-Free', 'Homeoffice')
stufe(5)
pruef('4: Homeoffice prüft gegen das Lager in Tbilisi', 'Nicht nötig, alles ist im Büro Tbilisi vorhanden.' == text('#abgleich-satz') and 'verschickt' in text('form'), text('form')[:500])
anlegen()
pruef('4: Alles vorhanden, „Gerät bestellen“ ist direkt erledigt mit dem Satz', 'Nicht nötig, alles ist im Büro Tbilisi vorhanden.' in text('#ansicht'), text('#ansicht')[:600])
lasha = person('Testadze')
pruef('4: Der Versand nach Hause bleibt im Zeitplan', 'versand' in daten("KP.logik.aufgaben(d, d.vorgaenge.filter(function(v){return v.pid===%d})[0]).map(function(t){return t.key})" % lasha['id']))

# ---------- 4c: Am ersten Tag wird aus Reserviert Ausgegeben ----------
pruef('4: Am ersten Tag wird „Reserviert“ zu „Ausgegeben“', daten("KP.logik.ersterTagFaellig(d, '2027-02-01').filter(function(g){return g.pid===%d}).length" % lasha['id']) == 2)

# ---------- 4e: Absagen gibt Reservierungen zurück ----------
go('#/vorgang/%d' % v_nora); w(0.4)
klick('[data-akt=absagen]'); w(0.2)
pruef('4: Rückfrage beim Absagen nennt, was zurück ins Lager geht', 'Zurück ins Lager' in modal() and 'Monitor' in modal(), modal())
klick('.modal .gefahr'); w(0.6)
pruef('4: Nach dem Absagen sind die Geräte wieder frei, die Person ist weg', not person('Lindquist') and daten("d.geraete.filter(function(g){return g.buero==='Wismar' && g.status==='Frei' && (g.art==='Monitor' || g.art==='Maus und Tastatur')}).length") >= 3)

# ---------- 4e: Wechsel in ein anderes Team ----------
go('#/wechsel'); w(0.3); waehle('#f-x-pid', '12'); w(0.3); waehle('#f-x-neu-team', 'Sales'); w(0.3)
pruef('4: Wechsel vergleicht die Vorlagen', 'Kommt dazu' in text('#x-ausstattung') and 'Handy' in text('#x-ausstattung'), text('#x-ausstattung'))

# ---------- 4a: Vorlagen pflegen ----------
go('#/checklisten?tab=Ausstattung&team=Sales'); w(0.4)
pruef('4: Checklisten haben „Ausstattung je Team“, das Team ist markiert', 'Ausstattung je Team' in text('.chips') and da('.vt.hervor') and 'Sales' in text('.vt.hervor h2'))
klick('.vt.hervor [data-akt=vorlageZub][data-wert="Monitor"]'); w(0.3)
pruef('4: Zubehör in der Vorlage lässt sich ändern', 'Monitor' in daten("KP.logik.vorlage(d, 'Sales').zubehoer"))

# ---------- 15: Geräteseite ----------
frisch('#/geraete')
pruef('15: Ohne Filter erst eingrenzen', 'Wähle ein Büro oder einen Typ' in text('#ansicht') and da('[data-akt=gAlle]') and not da('.g-liste'))
pruef('15: Übersicht je Büro mit Homeoffice', zahl('.g-ort') == 5 and 'Im Homeoffice' in text('#g-orte'))
pruef('15: Einkauf nötig steht oben', da('#einkauf'))
t_ms = ev("(function(){var t=performance.now(); document.querySelector('[data-akt=gAlle]').click(); return performance.now()-t})()")
pruef('15: Alle %d Geräte zeigen dauert unter 400 ms (%d ms)' % (daten('d.geraete.length'), t_ms), t_ms < 400, t_ms)
pruef('15: „Trotzdem alle anzeigen“ zeigt alle', zahl('.g-liste > li') == daten('d.geraete.length') and 'alle=1' in ev('location.hash'))
klick('[data-akt=gChip][data-gruppe=buero][data-wert=Paphos]'); w(0.2)
pruef('15: Filter steht im Link', ev('location.hash') == '#/geraete?buero=Paphos', ev('location.hash'))
klick('[data-akt=gChip][data-gruppe=buero][data-wert=Tbilisi]'); klick('[data-akt=gChip][data-gruppe=art][data-wert=Headset]'); w(0.2)
n_ph = daten("d.geraete.filter(function(g){return g.art==='Headset' && (KP.logik.geraetOrt(d,g)==='Paphos' || KP.logik.geraetOrt(d,g)==='Tbilisi')}).length")
pruef('15: Mehrfachwahl Büro und Typ', zahl('.g-liste > li') == n_ph and 'Paphos,Tbilisi' in ev('decodeURIComponent(location.hash)'), [zahl('.g-liste > li'), n_ph, ev('location.hash')])
go('#/uebersicht'); w(0.3); go('#/geraete'); w(0.4)
pruef('15: Das letzte Büro ist gemerkt', 'buero=Tbilisi' in ev('decodeURIComponent(location.hash)'), ev('location.hash'))
klick('[data-akt=gReset]'); w(0.3)
pruef('15: „Alle Filter zurücksetzen“', ev('location.hash') == '#/geraete' and da('[data-akt=gAlle]'))
klick('#g-orte a[href*="art=Monitor"][href*="status=Frei"]'); w(0.4)
pruef('15: Klick auf eine Zahl führt zur gefilterten Liste', 'art=Monitor' in ev('location.hash') and zahl('.g-liste > li') > 0 and all('Frei' in t for t in liste('.g-liste .z-status')), ev('location.hash'))

# ---------- 15: Vertraulichkeit ----------
anmelden = lambda r: (ev("localStorage.removeItem('kontor-personal-anmeldung')"), neu_laden(), w(0.5), klick('.demo-person[data-rolle="%s"]' % r), w(0.5))
anmelden('Hardware')
go('#/geraete?alle=1'); w(0.4)
sieht_austritt = daten("(function(){d.sicht={rolle:'Hardware',pid:0}; var a=d.vorgaenge.filter(function(v){return v.art==='Austritt' && v.pid===3})[0]; return KP.logik.darfSehen(d,a)})()")
pruef('15: „Rückgabe offen“ nur, wenn der Austritt sichtbar ist', ('Rückgabe offen' in text('.g-liste')) == bool(sieht_austritt), [sieht_austritt])

# ---------- 15: Handy ----------
anmelden('Personal')
c.size(390, 844, mobile=True); go('#/geraete?buero=Wismar&art=Laptop'); w(0.5)
pruef('15: Handy: Knopf „Filter (2)“, Filter erst nach Tippen', 'Filter (2)' in text('.g-filter-knopf') and not ev("document.querySelector('#g-filter').offsetParent"), text('.g-filter-knopf'))
klick('.g-filter-knopf'); w(0.3)
pruef('15: Handy: Filter klappen auf', bool(ev("!!document.querySelector('#g-filter').offsetParent")))
pruef('15: Handy: Büros als Liste ohne Tabellen', zahl('.g-ort-kopf') == 5 and not ev("document.querySelector('.g-tabelle').offsetParent"))
pruef('15: Handy: kein seitliches Scrollen', breit())
c.size(1440, 900)

pruef('Keine Fehler in der Konsole', not fehler_konsole(), fehler_konsole()[:3])
ende('Geräte')
