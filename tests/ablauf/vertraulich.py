"""Vertraulichkeit (Feedback 12): Wer einen vertraulichen Vorgang nicht sehen darf, merkt nichts davon.
Für jede Demo-Person vergleicht der Test jede Seite mit einer Welt, in der es die verborgenen Vorgänge gar nicht gibt.
Ist der Text gleich, verrät weder eine Liste noch ein Zähler, eine Suche, ein Filter oder der Kalender etwas.
Danach: Schloss und Warnung für Personal, Bekanntgabe mit Rückfrage, Formulare.
Aufruf: python vertraulich.py [Adresse von index.html]"""
from basis import *
import json

c = start()
GEHEIM = {10: ('Austritt', 18), 11: ('Austritt', 19), 12: ('Eintritt', 20)}

def abmelden():
    ev("localStorage.removeItem('kontor-personal-anmeldung')"); neu_laden(); w(0.5)

def anmelden(rolle, pid=None, firma=None):
    abmelden(); klick('.demo-person[data-rolle="%s"]' % rolle); w(0.6)
    if pid: waehle('#sichtPid', pid); w(0.4)
    if firma: waehle('#sichtFirma', firma); w(0.4)

def welt(verbergen):
    """Beispieldaten, aus denen die genannten vertraulichen Vorgänge spurlos entfernt sind. Die Anmeldung bleibt."""
    ev("""(function(){ var s=(JSON.parse(localStorage.getItem('%s'))||{}).sicht; var d=KP.beispieldaten(); d.sicht=s; var weg=%s;
      d.vorgaenge.filter(function(v){return weg.indexOf(v.id)>=0}).forEach(function(v){
        if (v.art==='Austritt') { d.personen.forEach(function(p){ if(p.id===v.pid) delete p.austritt; }); d.geraete.forEach(function(g){ if(g.pid===v.pid && g.status==='Rückgabe offen') g.status='Ausgegeben'; }); }
        if (v.art==='Eintritt') { d.personen=d.personen.filter(function(p){return p.id!==v.pid}); d.geraete.forEach(function(g){ if(g.pid===v.pid) g.pid=9999; }); }
      });
      d.vorgaenge=d.vorgaenge.filter(function(v){return weg.indexOf(v.id)<0});
      localStorage.setItem('%s', JSON.stringify(d)); })()""" % (K, json.dumps(verbergen), K))
    neu_laden(); w(0.4)

def echt():
    welt([])

SEITEN = ['#/uebersicht', '#/vorgaenge?filter=Alle', '#/vorgaenge?filter=Offen', '#/vorgaenge?filter=Austritt', '#/vorgaenge?filter=Eintritt',
          '#/personen', '#/geraete?alle=1', '#/geraete?buero=W%C3%BCrth', '#/geraete?einkauf=1', '#/wiederkehrend', '#/stellen',
          '#/person/18', '#/person/19', '#/person/20', '#/vorgang/10', '#/vorgang/11', '#/vorgang/12', '#/person/4']
KAL = ['2026-12-02', '2026-12-08', '2027-03-31', '2027-04-01']
SUCHE = ['Roth', 'Seifert', 'Brandes', 'Stefan', 'Ulrike', 'Finance', 'BSP-X1-0094', 'Austritt']

def schnappschuss():
    """Alles, was die Person sehen kann: jede Seite, Menü mit Zählern, Kalender in Woche und Monat, Suchtreffer."""
    s = {}
    for h in SEITEN:
        go(h); w(0.25)
        s[h] = text('#ansicht') + ' || ' + text('#nav')
    for sicht in ('woche', 'monat'):
        for t in KAL:
            go('#/kalender?tag=' + t); w(0.2)
            if da('[data-pfad="kSicht"][data-wert="%s"]' % sicht): klick('[data-pfad="kSicht"][data-wert="%s"]' % sicht); w(0.2)
            s['kal-%s-%s' % (sicht, t)] = text('#ansicht')
    go('#/uebersicht'); w(0.2)
    for q in SUCHE:
        ev("var f=document.querySelector('#suchfeld'); f.value=%s; f.dispatchEvent(new Event('input',{bubbles:true}))" % json.dumps(q)); w(0.15)
        s['suche-' + q] = text('#suchtreffer')
    ev("var f=document.querySelector('#suchfeld'); f.value=''; f.dispatchEvent(new Event('input',{bubbles:true}))")
    return s

def gleich_wie_ohne(name, verbergen, anmeldung):
    anmelden(*anmeldung); echt(); a = schnappschuss()
    welt(verbergen); b = schnappschuss(); echt()
    anders = [k for k in a if a[k] != b[k]]
    pruef('%s: keine Spur der vertraulichen Vorgänge %s (Seiten, Zähler, Kalender, Suche)' % (name, verbergen), not anders, [(k, a[k][:160], b[k][:160]) for k in anders[:2]])

# ---------- 1. Wer nichts wissen darf, merkt nichts ----------
import os
VERGLEICH = os.environ.get('KP_OHNE_VERGLEICH') != '1'
if not VERGLEICH: print('Hinweis: Vergleich der zwei Welten übersprungen (KP_OHNE_VERGLEICH=1)')
_g = gleich_wie_ohne
def gleich_wie_ohne(*a):
    if VERGLEICH: _g(*a)
gleich_wie_ohne('IT', [10, 11, 12], ('IT',))
gleich_wie_ohne('Hardware', [10, 11, 12], ('Hardware',))
gleich_wie_ohne('Lohn', [10, 11, 12], ('Lohn',))
gleich_wie_ohne('Teamleitung Support (nicht eingeweiht)', [10, 11, 12], ('Teamleitung', 13))
gleich_wie_ohne('Teamleitung Development (bei Martin eingeweiht)', [10, 12], ('Teamleitung', 8))
gleich_wie_ohne('Admin Nordlicht Software (ohne Freigabe)', [10, 11, 12], ('Admin', None, 'Nordlicht Software'))
gleich_wie_ohne('Admin Pixelwerk', [10, 11, 12], ('Admin',))
gleich_wie_ohne('Mitarbeitende', [10, 11, 12], ('Mitarbeitende',))
gleich_wie_ohne('Neue Person', [10, 11, 12], ('Neu',))

# ---------- 2. Direkte Links verraten nichts ----------
anmelden('IT')
go('#/vorgang/10'); w(0.3)
t10 = text('#ansicht h1')
go('#/vorgang/999'); w(0.3)
pruef('IT: Link auf einen vertraulichen Vorgang sieht aus wie ein Link ins Leere', t10 == text('#ansicht h1') and 'gibt es nicht' in t10, t10)
go('#/person/20'); w(0.3)
pruef('IT: Die vertraulich eintretende Person gibt es noch nicht', 'gibt es hier nicht' in text('#ansicht h1'))
go('#/geraete?alle=1'); w(0.3)
pruef('Hardware und IT: reservierte Geräte ohne Namen', 'für einen Eintritt reserviert' in text('#ansicht') and 'Brandes' not in text('#ansicht'))

# ---------- 3. Personal sieht alles, mit Schloss ----------
anmelden('Personal'); echt()
go('#/uebersicht'); w(0.4)
pruef('Personal: Warnung auf der Übersicht, weil die IT bald etwas tun muss', 'Vertraulich: Martin Seifert' in text('#ansicht') and 'braucht diese Info bis' in text('#ansicht') and 'Gib den Austritt frei' in text('#ansicht'))
go('#/vorgaenge?filter=Alle'); w(0.3)
pruef('Personal: drei Vorgänge mit Schloss in der Liste', zahl('.vorgang-zeile .geheim-marke') == 3, zahl('.vorgang-zeile .geheim-marke'))
go('#/personen?status=Gehen'); w(0.3)
pruef('Personal: Stefan steht als „Geht“ mit „Vertraulich“ in der Liste', 'Geht am 31.03.2027' in text('#ansicht') and zahl('.person-zeile .geheim-marke') >= 2)
go('#/kalender?tag=2026-12-08'); w(0.3)
pruef('Personal: Kalender zeigt vertrauliche Einträge mit Schloss', zahl('#ansicht .geheim') + zahl('#ansicht .kal-zeile .geheim-marke') >= 1)
go('#/vorgang/10'); w(0.4)
pruef('Personal: Kasten „Vertraulich“ nennt, wer es sieht', da('#geheim') and 'sehen nur Personal und die Geschäftsführung' in text('#geheim'))
pruef('Personal: keine Warnung, wenn noch Zeit ist', not da('#geheim-warnung'))
klick('[data-akt="geheimSchalter"][data-pfad="teamleitung"]'); w(0.3)
pruef('Personal: Teamleitung einweihen steht im Verlauf und im Toast', 'Carla Vogt sieht den Austritt jetzt' in toast() and daten("d.vorgaenge.filter(function(v){return v.id===10})[0].vertraulich.teamleitung") is True)
anmelden('Teamleitung', 13)
go('#/vorgang/10'); w(0.3)
pruef('Teamleitung Support sieht den Austritt nach dem Einweihen, mit Schloss, ohne Knopf', da('.held .geheim-marke') and not da('[data-akt="bekanntGeben"]') and 'Roth' in text('#ansicht h1'))
go('#/vorgaenge?filter=Alle'); w(0.3)
pruef('Teamleitung: Stefan steht jetzt in den Vorgängen', 'Stefan Roth' in text('#ansicht'))

# ---------- 4. Bekanntgabe ----------
anmelden('Personal')
go('#/vorgang/11'); w(0.4)
pruef('Personal: Warnung im Vorgang, wenn die IT die Info bald braucht', da('#geheim-warnung') and 'Die IT braucht diese Info bis' in text('#geheim-warnung'))
klick('[data-akt="bekanntGeben"]'); w(0.3)
m = modal()
pruef('Rückfrage nennt, wer es danach sieht', 'als bekannt markieren' in m and 'Die IT' in m and 'Das Hardware-Team' in m and 'Die Lohnbuchhaltung' in m and 'Alle Mitarbeitenden' in m, m[:300])
klick('.modal .primaer'); w(0.4)
pruef('Nach der Bekanntgabe: kein Kasten mehr, Verlauf nennt wer und wann', not da('#geheim') and daten("d.vorgaenge.filter(function(v){return v.id===11})[0].verlauf.some(function(e){return e[1]==='Als bekannt markiert von Katrin Albers' && e[0]==='2026-12-02'})"))
klick('#tab-angaben'); w(0.2)
pruef('Angaben: „seit 02.12.2026, freigegeben von Katrin Albers“', 'seit 02.12.2026, freigegeben von Katrin Albers' in text('#ansicht'))
anmelden('IT')
go('#/vorgaenge?filter=Alle'); w(0.3)
pruef('IT sieht den Austritt nach der Bekanntgabe', 'Martin Seifert' in text('#ansicht') and not da('.geheim-marke'))
go('#/personen?q=Seifert'); w(0.3)
pruef('IT: Martin steht jetzt als „Geht am 08.12.2026“ in der Liste', 'Geht am 08.12.2026' in text('#ansicht'))
go('#/geraete?alle=1'); w(0.3)
pruef('IT: das Gerät von Martin steht jetzt auf „Rückgabe offen“', 'Rückgabe offen' in text('#ansicht'))
anmelden('Mitarbeitende')
pruef('Mitarbeitende sehen den Abschied nach der Bekanntgabe, Vertrauliches nicht', 'Martin Seifert' in text('#oeffentlich') and 'Stefan Roth' not in text('#oeffentlich') and 'Ulrike Brandes' not in text('#oeffentlich') and 'Lena Hoffmann' in text('#oeffentlich'))

# ---------- 5. Formulare ----------
anmelden('Personal'); frisch('#/austritt')
pruef('Austritt: „Noch vertraulich“ ist vorgewählt', da('[data-pfad="a.bekannt"][data-wert="vertraulich"].an'))
waehle('#f-a-pid', 4); w(0.2)
pruef('Austritt: Schalter für Teamleitung und Admin', da('[data-pfad="a.tl"]') and da('[data-pfad="a.admin"]') and 'Carla Vogt' in text('[data-pfad="a.tl"]'))
klick('[data-pfad="a.bekannt"][data-wert="bekannt"]'); w(0.2)
tippe('#f-a-bekanntAm', '10.12.2026'); verlasse('#f-a-bekanntAm')
pruef('Austritt: Bekanntgabe in der Zukunft wird abgelehnt', 'in der Zukunft' in text('#ansicht'))
klick('[data-pfad="a.bekannt"][data-wert="vertraulich"]'); w(0.2)
tippe('#f-a-datum', '31.01.2027'); verlasse('#f-a-datum')
klick('[data-pfad="a.austrittArt"][data-wert="Kündigung"]')
klick('[data-akt="aStufe"][data-nr="2"]'); w(0.2)
waehle('#f-a-zugriff', 13); w(0.2)
klick('[data-akt="aStufe"][data-nr="4"]'); w(0.3)
pruef('Prüfen: „Bekannt: noch vertraulich“', 'noch vertraulich' in text('#ansicht'))
klick('form[data-form=a] button[type=submit]'); w(0.3)
pruef('Rückfrage sagt: bleibt vertraulich, nur Personal und Geschäftsführung', 'bleibt vertraulich' in modal() and 'Personal und die Geschäftsführung' in modal(), modal()[:200])
klick('.modal .primaer'); w(0.5)
vid = daten("d.vorgaenge[d.vorgaenge.length-1].id")
pruef('Neuer Austritt ist vertraulich angelegt', daten("KP.logik.vertraulich(d.vorgaenge[d.vorgaenge.length-1]) && d.vorgaenge[d.vorgaenge.length-1].pid===4") and da('#geheim'))
anmelden('IT')
go('#/vorgang/%d' % vid); w(0.3)
pruef('IT: der neue vertrauliche Austritt existiert nicht', 'gibt es nicht' in text('#ansicht h1'))
go('#/personen?q=Jonas'); w(0.3)
pruef('IT: Jonas steht weiter als „Wechselt“, nicht als „Geht“', 'Geht am 31.01.2027' not in text('#ansicht'))
anmelden('Personal'); frisch('#/eintritt')
klick('[data-akt="eStufe"][data-nr="2"]'); w(0.2)
pruef('Eintritt: Schalter „Vertraulich bis zur Unterschrift“', da('[data-pfad="e.vertraulich"]'))
frisch('#/wechsel?person=15'); w(0.4)
pruef('Wechsel: vertraulich erst bei neuer Position oder neuem Gehalt', not da('[data-pfad="x.vertraulich"]') and da('[data-pfad="x.gehalt"]'))
klick('[data-pfad="x.gehalt"]'); w(0.2)
pruef('Wechsel: mit neuem Gehalt erscheint „Vertraulich bis zur Bekanntgabe“', da('[data-pfad="x.vertraulich"]'))
pruef('Keine Fehler in der Konsole', not fehler_konsole(), fehler_konsole()[:2])
pruef('Keine fremden Anfragen', not fremde_anfragen(), fremde_anfragen()[:2])
ende('Vertraulich')
