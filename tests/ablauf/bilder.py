"""Nimmt die Bilder für docs/screenshots neu auf, jede Seite hell und dunkel.
Aufruf: python bilder.py [Adresse von index.html]"""
import os, sys
ZIEL = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'docs', 'screenshots'))
os.environ['KP_BILDER'] = ZIEL
NUR = [a for a in sys.argv[1:] if not a.startswith('http')]
sys.argv = [a for a in sys.argv if a == sys.argv[0] or a.startswith('http')]  # basis.py liest die Adresse aus den Argumenten
from basis import *

c = start()
B, H = 1440, 390

def rolle(r, pid=None):
    waehle('#sichtRolle', r); w(0.5)
    if pid: waehle('#sichtNeu' if r == 'Neu' else '#sichtPid', pid); w(0.5)
def stufe(n): klick('.stufe button[data-nr="%d"]' % n); w(0.4)
def chip(pfad, wert): klick('[data-pfad="%s"][data-wert="%s"]' % (pfad, wert)); w(0.4)
def austritt_id(): return daten("d.vorgaenge.filter(function(v){return v.art==='Austritt'})[0].id")
def eintritt_teil():
    tippe('#f-e-vorname', 'Clara'); tippe('#f-e-nachname', 'Beispiel'); tippe('#f-e-privatMail', 'clara.beispiel@beispiel.example')
def austritt_teil():
    pid = daten("d.personen.filter(function(p){return !p.austritt && p.eintritt < '2026-06-01' && !d.vorgaenge.some(function(v){return v.pid===p.id && v.art!=='Eintritt'}) && d.geraete.some(function(g){return g.pid===p.id})})[0].id")
    waehle('#f-a-pid', pid); tippe('#f-a-datum', '2027-03-31'); verlasse('#f-a-datum'); klick('form[data-form=a] .wahl-knopf')
def wechsel_teil():
    pid = daten("d.personen.filter(function(p){return p.typ==='Mitarbeiter' && p.stunden===40 && !p.austritt && p.eintritt < '2026-06-01' && !d.vorgaenge.some(function(v){return v.pid===p.id && v.art!=='Eintritt'})})[0].id")
    waehle('#f-x-pid', pid); tippe('#f-x-datum', '2027-02-01'); waehle('#f-x-neu-art', 'teilzeit')

# Name, Adresse, Breite, Vorbereitung, ganze Seite?
BILDER = [
    ('01-uebersicht', '#/uebersicht', B, None, True),
    ('02-vorgaenge', '#/vorgaenge', B, None, True),
    ('03-vorgang-zeitplan', '#/vorgang/1', B, None, True),
    ('04-stammdatenblatt', '#/person/1', B, None, True),
    ('05-neuer-eintritt', '#/eintritt', B, lambda: (eintritt_teil(), stufe(2)), True),
    ('06-austritt-melden', '#/austritt', B, austritt_teil, True),
    ('07-wechsel-melden', '#/wechsel', B, wechsel_teil, True),
    ('08-geraete', '#/geraete', B, None, True),
    ('09-checklisten', '#/checklisten', B, None, True),
    ('10-handy-uebersicht', '#/uebersicht', H, None, True),
    ('11-tour', '#/uebersicht', B, lambda: (klick('[data-akt=tour]'), w(0.5), klick('[data-akt=tourWeiter]'), w(0.5)), False),
    ('12-eingabe-pruefung', '#/eintritt', B, lambda: (tippe('#f-e-vorname', 'Clara'), tippe('#f-e-privatMail', 'clara@'), verlasse('#f-e-privatMail'), stufe(7)), True),
    ('13-rueckfrage', '#/austritt', B, lambda: (austritt_teil(), stufe(2), waehle('#f-a-zugriff', ev("[...document.querySelectorAll('#f-a-zugriff option')].map(o => o.value).filter(v => v && v !== '0')[1]")), stufe(4), klick('.form-fuss .primaer'), w(0.5)), False),
    ('14-austritt-phasen', None, B, lambda: go('#/vorgang/%s' % austritt_id()), True),
    ('15-pflicht-grund', '#/vorgang/1', B, lambda: (klick('[data-akt=pflicht]'), w(0.5)), False),
    ('16-handy-zeitplan', '#/vorgang/1', H, None, True),
    ('17-kalender-monat', '#/kalender', B, lambda: chip('kSicht', 'monat'), True),
    ('18-kalender-woche', '#/kalender', B, lambda: chip('kSicht', 'woche'), True),
    ('19-jedes-jahr', '#/wiederkehrend', B, None, True),
    ('20-vertrag-und-zeitplan', '#/vorgang/2', B, None, True),
    ('21-willkommensmail', '#/vorgang/1', B, lambda: (klick('[data-akt=mail]'), w(0.6)), False),
    ('22-was-bedeutet-das', '#/vorgang/1', B, lambda: (klick('[data-akt=wort]'), w(0.5)), False),
    ('23-druckansicht', '#/vorgang/1', B, lambda: c.send('Emulation.setEmulatedMedia', {'media': 'print'}), True),
    ('24-geraet-unterwegs', '#/geraete', B, lambda: chip('gFilter', 'Unterwegs') if da('[data-pfad="gFilter"][data-wert="Unterwegs"]') else None, True),
    ('25-rolle-it', '#/uebersicht', B, lambda: rolle('IT'), True),
    ('26-rolle-hardware', '#/uebersicht', B, lambda: rolle('Hardware'), True),
    ('27-rolle-lohn', '#/uebersicht', B, lambda: (rolle('Lohn'), go('#/person/1')), True),
    ('28-rolle-teamleitung', '#/uebersicht', B, lambda: rolle('Teamleitung'), True),
    ('29-rolle-gesperrt', '#/uebersicht', B, lambda: (rolle('Teamleitung'), go('#/person/%s' % daten("(function(){var s=JSON.parse(localStorage.getItem('%s')).sicht||{}; return d.personen.filter(function(p){return p.chef && p.chef!==s.pid && p.id!==s.pid})[0].id})()" % K))), True),
    ('30-handy-kalender', '#/kalender', H, None, True),
    ('31-handy-jedes-jahr', '#/wiederkehrend', H, None, True),
    ('32-fragebogen', '#/uebersicht', B, lambda: (rolle('Neu', 2), stufe(3)), True),
    ('33-fragebogen-pruefen', '#/person/1', B, lambda: (w(1.2), ev("var f = document.querySelector('#fragebogen'); if (f) { f.scrollIntoView({block:'start'}); window.scrollBy(0, -80); }")), False),
    ('34-entwuerfe', '#/eintritt', B, lambda: (eintritt_teil(), stufe(2), tippe('#f-e-eintritt', '2027-04-01'), go('#/vorgaenge?filter=Entw%C3%BCrfe')), True),
    ('35-einstellungen', '#/einstellungen', B, None, True),
    ('36-arbeitszeit', '#/eintritt', B, lambda: (eintritt_teil(), stufe(2), klick('.wahl-knopf', 'Werkstudent'), tippe('#f-e-eintritt', '2027-03-01'), stufe(3)), True),
    ('38-stelle-ausschreiben', '#/stelle/neu', B, lambda: (tippe('#f-s-titel', 'Support-Profi'), w(0.4)), False),
    ('39-bewerbungen', '#/stelle/1', B, None, True),
    ('40-bewerbung-einschaetzen', '#/stelle/1?bewerbung=4', B, lambda: (w(0.4), klick('[data-pfad="bf.urteil"][data-wert="passt"]'), tippe('#f-bf-grund', 'Kennt unser Produkt aus dem Support und erklärt ruhig und klar.'), w(0.3)), False),
    ('41-zusage', '#/stelle/1', B, lambda: (klick('.b-karte[data-bid="1"] [data-akt="bZusage"]'), w(0.5)), False),
    ('42-anleitung', '#/anleitung', B, None, False),
    ('43-handy-checklisten', '#/checklisten', H, None, False),
    ('44-ausstattung-je-team', '#/checklisten?tab=Ausstattung&team=Sales', B, None, False),
    ('45-vertraulich', '#/vorgang/11', B, None, False),
    ('46-personen-filter', '#/personen?u=Nordlicht%20Software&team=Development&status=Aktiv', B, lambda: (klick('.p-filter-knopf'), w(0.3)), False),
    ('47-was-ist-neu', '#/anleitung?teil=neu', B, None, False),
    ('48-meine-daten', '#/uebersicht', B, lambda: (rolle('Mitarbeitende'), go('#/meinedaten')), True),
    ('49-datenschutzinfo', '#/uebersicht', B, lambda: (go('#/vorgang/%s' % daten("d.vorgaenge.filter(function(v){return v.art==='Eintritt'&&v.id>0&&!(v.done&&v.done.dsInfo)})[0].id")), w(0.3), klick('[data-akt="dsInfo"]')), False),
    ('50-handy-meine-daten', '#/uebersicht', H, lambda: (rolle('Mitarbeitende'), go('#/meinedaten')), False),
    ('37-handy-fragebogen', '#/uebersicht', H, lambda: (rolle('Neu', 2), stufe(4)), False),
]
for name, adresse, breite, vor, ganz in BILDER:
    if NUR and not any(name.startswith(n) for n in NUR): continue
    for thema in ['hell', 'dunkel']:
        try:
            frisch(adresse or '#/uebersicht', breite, 844 if breite == H else 900)
            if breite == H: c.size(H, 844, mobile=True); w(0.3)
            ev("document.documentElement.dataset.theme = '%s'" % thema)
            if vor: vor(); w(0.4)
            ev("document.documentElement.dataset.theme = '%s'; var t = document.getElementById('toast'); if (t) t.innerHTML = ''" % thema); w(0.3)
            if ganz: ev("document.activeElement && document.activeElement.blur(); window.scrollTo(0, 0)"); w(0.3)
            print(os.path.basename(c.shot('%s-%s' % (name, thema), full=ganz)), text('h1')[:50], '| breit' if not breit() else '')
        except Exception as e:
            print('FEHLT', name, thema, repr(e)[:300])
        finally:
            c.send('Emulation.setEmulatedMedia', {'media': ''})
print(fehler_konsole())
