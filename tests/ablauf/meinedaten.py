"""Meine Daten, Auskunft nach Art. 15 DSGVO und der Schritt „Datenschutzinformation übergeben“ (Art. 13 DSGVO).
Aufruf: python meinedaten.py [Adresse von index.html]"""
from basis import *

c = start()

def rolle(r, pid=None):
    waehle('#sichtRolle', r); w(0.5)
    if pid: waehle('#sichtPid', pid); w(0.5)

KARTEN = ['stamm', 'vertrag', 'kontakt', 'lohn', 'besonders', 'konto', 'geraete', 'vorgaenge', 'fragebogen']

# ---------- Mitarbeitende ----------
rolle('Mitarbeitende')
pid = ev("KP.DEMO.filter(function(x){return x.rolle==='Mitarbeitende'})[0].pid")
p = daten("d.personen.filter(function(p){return p.id===%d})[0]" % pid)
pruef('Mitarbeitende sehen im Menü „Meine Daten“ und ihr Stammdatenblatt', da('.nav-punkt[href="#/meinedaten"]') and da('.nav-punkt[href="#/person/%d"]' % pid))
go('#/meinedaten'); w(0.4)
pruef('Mitarbeitende bleiben auf „Meine Daten“', ev("location.hash") == '#/meinedaten' and 'Meine Daten' in text('#ansicht h1'), ev("location.hash"))
pruef('Alle neun Bereiche sind da', all(da('#md-' + k) for k in KARTEN), [k for k in KARTEN if not da('#md-' + k)])
t = text('#ansicht')
pruef('Jeder Bereich nennt Ort, Zweck, Rechtsgrundlage, wer es sieht und wie lange', zahl('.md-fakten dt') == 4 * len(KARTEN) and zahl('.md-ort') >= len(KARTEN))
pruef('Name, Team und Position stehen im Klartext', p['vorname'] in t and p['team'] in t)
geheim = [x for x in [p.get('mobil'), p.get('privatMail'), p.get('geburt')] if x]
pruef('Mobilnummer und private Mail stehen nicht im Klartext', not any(x in t for x in geheim), [x for x in geheim if x in t])
pruef('Sensible Bereiche sagen, dass sie nur einen Status zeigen', zahl('.md-sensibel') == 4)
pruef('Fristen, die noch nicht abgestimmt sind, sind markiert', zahl('.md-annahme') == 3)
pruef('Deine Rechte stehen mit Artikel', zahl('.md-rechte-liste li') == 6 and 'Art. 15 DSGVO' in text('#md-rechte'))
pruef('Die Seite passt am Rechner in die Breite', breit())

klick('[data-akt="auskunft"]'); w(0.3)
pruef('„Auskunft anfragen“ fragt vorher nach und nennt die Frist', 'Auskunft anfragen' in modal() and '02.01.2027' in modal(), modal()[:200])
klick('#modal-ok'); w(0.4)
pruef('Nach dem Senden kommt eine Meldung mit Rückgängig', 'Deine Anfrage ist bei Personal' in toast() and da('.toast-undo'), toast())
pruef('Die Seite zeigt die offene Anfrage, der Knopf ist weg', 'spätestens am 02.01.2027' in text('#md-anfrage') and not da('[data-akt="auskunft"]'), text('#md-anfrage'))
pruef('Die Anfrage ist gespeichert', daten("d.anfragen.length") == 1 and daten("d.anfragen[0].pid") == pid)

# ---------- Personal sieht die Anfrage ----------
rolle('Personal'); go('#/uebersicht'); w(0.4)
pruef('Personal sieht die Anfrage oben auf der Übersicht', da('.auskunft-hinweis') and p['vorname'] in text('.auskunft-hinweis') and 'Art. 15' in text('.auskunft-hinweis'), text('.auskunft-hinweis'))
klick('[data-akt="auskunftErledigt"]'); w(0.4)
pruef('„Als beantwortet markieren“ nimmt den Hinweis weg', not da('.auskunft-hinweis') and daten("d.anfragen[0].erledigt") == '2026-12-02')
rolle('IT'); go('#/uebersicht'); w(0.4)
daten_neu = ev("(function(){var d=JSON.parse(localStorage.getItem('" + K + "'));d.anfragen.push({id:9,wer:'x',name:'Testperson',pid:0,datum:'2026-12-02',bis:'2027-01-02',erledigt:''});localStorage.setItem('" + K + "',JSON.stringify(d));return 1})()")
neu_laden(); go('#/uebersicht'); w(0.4)
pruef('Andere Rollen sehen keine Anfragen', not da('.auskunft-hinweis'))
rolle('Mitarbeitende'); go('#/meinedaten'); w(0.4)
pruef('Mitarbeitende sehen, dass die Anfrage beantwortet ist', 'beantwortet' in text('#md-anfrage') and da('[data-akt="auskunft"]'), text('#md-anfrage'))

# ---------- Neue Person ----------
rolle('Neu'); go('#/meinedaten'); w(0.4)
npid = daten("d.sicht.pid")
fb = daten("(d.fragebogen[%d]||{}).werte||{}" % npid)
t = text('#ansicht')
pruef('Die neue Person kann „Meine Daten“ öffnen', ev("location.hash") == '#/meinedaten' and da('#md-fragebogen'))
pruef('Ihr Fragebogen steht mit Stand, aber ohne Werte', all(x not in t for x in [fb.get('steuerId'), fb.get('svNummer'), fb.get('iban')] if x) and text('#md-fragebogen .pille') != '', text('#md-lohn'))

# ---------- Rolle ohne Stammdatenblatt ----------
rolle('Personal'); go('#/meinedaten'); w(0.4)
pruef('Personal ohne Stammdatenblatt sieht die Bereiche und einen Hinweis', 'kein Stammdatenblatt' in text('#ansicht') and da('#md-lohn') and not da('.md-werte'))

# ---------- Schritt im Eintritt ----------
go('#/vorgang/1'); w(0.4)
titel = liste('.schritt .schritt-titel')
i_ds = next((i for i, x in enumerate(titel) if 'Datenschutzinformation übergeben' in x), -1)
i_fb = next((i for i, x in enumerate(titel) if 'Fragebogen an die neue Person senden' in x), -1)
pruef('Der Schritt steht im Eintritt vor dem Fragebogen', 0 <= i_ds < i_fb, (i_ds, i_fb))
pruef('Er ist ein Pflichtschritt mit Quelle Art. 13', daten("d.vorlagen.Eintritt.filter(function(t){return t.key==='dsInfo'})[0].pflicht") == 'dsInfo' and 'Art. 13' in ev("KP.PFLICHTEN.dsInfo.quelle"))
pruef('Wo der Fragebogen raus ist, ist die Information schon übergeben', daten("d.vorgaenge.filter(function(v){return v.art==='Eintritt'&&v.done&&v.done.unterlagen&&!v.done.dsInfo}).length") == 0)
vid = daten("(d.vorgaenge.filter(function(v){return v.art==='Eintritt'&&v.id>0&&!(v.done&&v.done.dsInfo)})[0]||{}).id")
go('#/vorgang/%s' % vid); w(0.4)
pruef('Personal hat am Schritt „Information ansehen“', da('[data-akt="dsInfo"]'))
klick('[data-akt="dsInfo"]'); w(0.3)
pruef('Die Vorschau ist in einfacher Sprache und nennt alle Bereiche und Rechte', 'So gehen wir mit deinen Daten um' in modal() and zahl('.ds-info h4') == len(KARTEN) + 1 and 'Art. 77' in modal(), modal()[:200])
klick('#modal-ok'); w(0.4)
pruef('„Als übergeben markieren“ hakt den Schritt ab und schreibt den Verlauf', daten("!!d.vorgaenge.filter(function(v){return v.id===%s})[0].done.dsInfo" % vid) and daten("d.vorgaenge.filter(function(v){return v.id===%s})[0].verlauf.slice(-1)[0][1]" % vid) == 'Datenschutzinformation übergeben')
rolle('IT'); go('#/vorgang/%s' % vid); w(0.4)
pruef('Die IT hat keinen Knopf für die Information', not da('[data-akt="dsInfo"]'))

# ---------- Älterer Stand ohne den Schritt ----------
ev("(function(){var d=JSON.parse(localStorage.getItem('" + K + "'));d.vorlagen.Eintritt=d.vorlagen.Eintritt.filter(function(t){return t.key!=='dsInfo'});d.vorgaenge.forEach(function(v){if(v.done)delete v.done.dsInfo});delete d.anfragen;localStorage.setItem('" + K + "',JSON.stringify(d));return 1})()")
neu_laden(); rolle('Personal'); go('#/uebersicht'); w(0.4)
pruef('Ein älterer Stand bekommt den Schritt vor dem Fragebogen', daten("d.vorlagen.Eintritt.map(function(t){return t.key}).indexOf('dsInfo')") == daten("d.vorlagen.Eintritt.map(function(t){return t.key}).indexOf('unterlagen')") - 1)
pruef('und übernimmt das Datum vom Fragebogen', daten("d.vorgaenge.filter(function(v){return v.done&&v.done.unterlagen&&v.done.dsInfo!==v.done.unterlagen}).length") == 0 and daten("Array.isArray(d.anfragen)"))

# ---------- Handy ----------
frisch('#/uebersicht', 390, 844); rolle('Mitarbeitende'); go('#/meinedaten'); w(0.5)
pruef('Am Handy ohne seitliches Scrollen', breit())

pruef('Keine Fehler in der Konsole', not fehler_konsole(), fehler_konsole()[:3])
ende('Meine Daten')
