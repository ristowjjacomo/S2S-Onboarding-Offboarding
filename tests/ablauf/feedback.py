"""Prüft die Punkte aus dem Feedback vom Kontor-Entwickler (03.12.2026) in der Oberfläche.
Aufruf: python feedback.py [Adresse von index.html]"""
from basis import *
import json

c = start()

def stufe(n): klick('.stufe button[data-nr="%d"]' % n); w(0.4)

# 1. Ausbildung: keine vorgetäuschte Automatik
go('#/eintritt'); stufe(2); klick('.wahl-knopf', 'Auszubildende'); w(0.3)
t = text('#ansicht')
pruef('1: Kein Hinweis mehr, dass Kontor Schritte für die Ausbildung plant', 'plant für die Ausbildung' not in t and 'Kontor plant' not in t, t[:300])
go('#/checklisten'); w(0.3)
t = text('#ansicht')
pruef('1: Die Checkliste zeigt die drei Erinnerungen für Personal', all(x in t for x in ['Erinnerung: Ausbildungsvertrag bei der Kammer', 'Erinnerung: Ausbildungsplan', 'Erinnerung: Bei der Berufsschule anmelden']), t[:300])
pruef('1: Die Erinnerungen lassen sich ausschalten', zahl('.vorlage[data-key="Eintrittihk"] .schalter') == 1)
t = ev("document.body.innerText")
pruef('1: Nirgends steht, dass etwas „von allein“ passiert', 'von allein' not in t)

# 5. Alter: kein harter Stopp unter 15
def geburt(wert):
    go('#/eintritt'); stufe(1); tippe('#f-e-geburt', wert); verlasse('#f-e-geburt'); w(0.3)
    return text('#ansicht')
t = geburt('2030-01-01')
pruef('5: Geburtsdatum in der Zukunft ist ein Fehler', 'Das Datum liegt in der Zukunft. Bitte prüfe das Jahr.' in t, t[:300])
t = geburt('2016-01-01')
pruef('5: Unter 13 ist ein Fehler', 'Das wäre unter 13 Jahren. Bitte prüfe das Jahr.' in t, t[:300])
t = geburt('2012-09-01')
pruef('5: Mit 14 kein Fehler, sondern ein Hinweis', 'Unter 15 Jahren dürfen wir' not in t and 'Schülerpraktikum' in t and not da('#f-e-geburt[aria-invalid="true"]'), t[:400])
pruef('5: Knopf „Als Schülerpraktikum anlegen“ ist da', da('[data-akt=setze][data-wert=schuelerpraktikum]'))
klick('[data-akt=setze][data-wert=schuelerpraktikum]'); w(0.3)
stufe(2); w(0.3); t = text('#ansicht')
pruef('5: Schritt Vertrag zeigt Schule, Ansprechperson und den Kasten', all(x in t for x in ['Schule', 'Ansprechperson der Schule', 'Kein Arbeitsvertrag']) and da('.wahl-knopf.an[data-wert=schuelerpraktikum]'), t[:400])
pruef('5: Keine Probezeit und keine Arbeitserlaubnis im Schülerpraktikum', not da('[data-pfad="e.probezeit"]') and not da('[data-pfad="e.erlaubnis"]'), t[:600])
t = geburt('1940-01-01')
pruef('5: Über 80 nur ein Hinweis', 'Bitte prüfe das Jahr' in t and not da('#f-e-geburt[aria-invalid="true"]'), t[:300])
go('#/checklisten'); w(0.3); t = text('#ansicht')
pruef('5: Checkliste hat die Schritte für das Schülerpraktikum', 'Praktikumsvereinbarung mit der Schule' in t and 'nur Schülerpraktikum' in t)

# 2. und 3. Arbeitszeit verteilen, Berufsschule
def je_tag(): return ev("Object.fromEntries([...document.querySelectorAll('.jetag-feld input')].map(i => [i.dataset.feld.slice(-1), i.value]))")
go('#/eintritt'); stufe(2); klick('.wahl-knopf', 'Vollzeit'); stufe(3)
klick('[data-pfad="e.verteilung"][data-wert="fest"]'); klick('[data-akt=umschalten][data-pfad="e.jeTagAn"]'); w(0.3)
pruef('2: Knopf „Gleichmäßig verteilen“ steht unter den Stunden je Tag', da('.jetag [data-akt=verteilen]'))
pruef('2: 40 Std. auf 5 Tage sind je 8', je_tag() == {'1': '8', '2': '8', '3': '8', '4': '8', '5': '8'}, je_tag())
tippe('#f-e-stunden', '32'); verlasse('#f-e-stunden'); klick('[data-pfad="e.tageZahl"][data-wert="3"]'); w(0.3)
pruef('2: Ohne eigene Werte verteilt Kontor neu: 32 auf 3 Tage = 11, 10,5, 10,5', je_tag() == {'1': '11', '2': '10.5', '3': '10.5'}, je_tag())
klick('[data-akt=tagUm][data-pfad="e.tage"][data-wert="3"]'); klick('[data-akt=tagUm][data-pfad="e.tage"][data-wert="5"]'); w(0.3)
pruef('2: Tag abwählen und anderen wählen verteilt neu', je_tag() == {'1': '11', '2': '10.5', '5': '10.5'}, je_tag())
tippe('[data-feld="e.jeTag.1"]', '12'); verlasse('[data-feld="e.jeTag.1"]'); w(0.3)
klick('[data-akt=tagUm][data-pfad="e.tage"][data-wert="5"]'); klick('[data-akt=tagUm][data-pfad="e.tage"][data-wert="4"]'); w(0.3)
pruef('2: Mit eigenen Werten verteilt Kontor nicht von selbst', je_tag().get('1') == '12', je_tag())
pruef('2: Dezenter Hinweis, wenn die Summe nicht stimmt', da('.jetag .hinweis.achtung, .jetag .fehler'), text('.jetag'))
klick('[data-akt=verteilen]'); w(0.3)
pruef('2: Auf Knopfdruck wieder gleichmäßig, Summe stimmt', je_tag() == {'1': '11', '2': '10.5', '4': '10.5'}, je_tag())

go('#/eintritt'); stufe(2); klick('.wahl-knopf', 'Auszubildende'); stufe(3); w(0.3)
erste = ev("document.querySelector('#ansicht .felder .feld-label').textContent")
pruef('3: Erste Frage im Schritt Arbeitszeit: „Wie läuft die Berufsschule?“', erste.startswith('Wie läuft die Berufsschule?'), erste)
pruef('3: Drei Antworten', all(da('[data-pfad="e.schulForm"][data-wert="%s"]' % k) for k in ['block', 'woche', 'offen']))
klick('[data-pfad="e.schulForm"][data-wert="block"]'); w(0.3)
pruef('3: Blockunterricht fragt nur Wochen und Beginn, beides freiwillig', da('#f-e-blockWochen') and da('#f-e-blockStart') and not da('[data-pfad="e.schultage"]'))
klick('[data-pfad="e.schulForm"][data-wert="woche"]'); w(0.3)
pruef('3: Jede Woche fragt 1 oder 2 Tage und welche', da('[data-pfad="e.schulTageZahl"][data-wert="2"]') and da('[data-akt=tagUm][data-pfad="e.schultage"]'))
klick('[data-pfad="e.verteilung"][data-wert="fest"]'); klick('[data-akt=umschalten][data-pfad="e.jeTagAn"]')
klick('[data-akt=tagUm][data-pfad="e.schultage"][data-wert="3"]'); w(0.3)
pruef('3: Der Schultag ist bei den Stunden je Tag markiert und zählt mit', 'Schule' in text('.jetag') and je_tag().get('3') == '8', text('.jetag'))
klick('[data-pfad="e.schulForm"][data-wert="offen"]'); w(0.3)
pruef('3: „Weiß ich noch nicht“ ist gültig und kündigt die Erinnerung an', 'Erinnerung' in text('#ansicht') and not da('.feld.hat-fehler [data-pfad="e.schulForm"]'))

# 6. Eigene Datumsauswahl
go('#/eintritt'); stufe(1)
pruef('6: Geburtsdatum ist ein Textfeld mit eigenem Kalenderknopf', ev("document.querySelector('#f-e-geburt').type") == 'text' and da('[data-akt=dpAuf][data-pfad="e.geburt"]'))
pruef('6: Kein Datumsfeld des Browsers mehr', zahl('input[type=date]') == 0)
for roh, soll in [('12032004', '12.03.2004'), ('12.3.2004', '12.03.2004'), ('12.3.04', '12.03.2004')]:
    ev("var e=document.querySelector('#f-e-geburt'); e.focus(); e.value=''; e.value=%s; e.dispatchEvent(new InputEvent('input',{bubbles:true,inputType:'insertText'}))" % json.dumps(roh)); w(0.2)
    verlasse('#f-e-geburt'); w(0.3)
    pruef('6: „%s“ wird zu %s' % (roh, soll), ev("document.querySelector('#f-e-geburt').value") == soll, ev("document.querySelector('#f-e-geburt').value"))
ev("var e=document.querySelector('#f-e-geburt'); e.focus(); e.value=''; e.value='1203'; e.dispatchEvent(new InputEvent('input',{bubbles:true,inputType:'insertText'}))"); w(0.2)
pruef('6: Die Punkte setzen sich beim Tippen', ev("document.querySelector('#f-e-geburt').value") == '12.03', ev("document.querySelector('#f-e-geburt').value"))
ev("var e=document.querySelector('#f-e-geburt'); e.value='31.02.2004'; e.dispatchEvent(new InputEvent('input',{bubbles:true,inputType:'insertText'}))"); verlasse('#f-e-geburt'); w(0.3)
pruef('6: 31.02. wird freundlich abgelehnt', 'Den 31.02. gibt es nicht' in text('.feld.hat-fehler'), text('#ansicht .felder')[:300])
klick('[data-akt=dpLeeren]') if da('[data-akt=dpLeeren]') else None
tippe('#f-e-geburt', ''); verlasse('#f-e-geburt')
klick('[data-akt=dpAuf][data-pfad="e.geburt"]'); w(0.5)
pruef('6: Geburtsdatum öffnet bei den Jahren', ev("document.querySelector('.datum-pop').dataset.ebene") == 'jahre')
lage = ev("(function(){var l=document.querySelector('.dp-jahre'),b=document.querySelector('.dp-18');var lr=l.getBoundingClientRect(),br=b.getBoundingClientRect();return [b.textContent, br.top+br.height/2-(lr.top+lr.height/2), br.height, br.top>=lr.top && br.bottom<=lr.bottom, b.classList.contains('gewaehlt')]})()")
pruef('6: Das 18-Jahre-Jahr 2008 steht mittig und sichtbar (eine Zeile Toleranz)', lage[0] == '2008' and abs(lage[1]) <= lage[2] + 6 and lage[3], lage)
pruef('6: 2008 ist hervorgehoben, aber nicht ausgewählt', ev("document.querySelector('.dp-18').classList.contains('dp-18')") and not lage[4])
klick('.dp-jahr[data-wert="2004"]'); w(0.3)
pruef('6: Nach dem Jahr kommen die 12 Monate', ev("document.querySelector('.datum-pop').dataset.ebene") == 'monate' and zahl('.dp-monat') == 12)
klick('.dp-monat[data-wert="2"]'); w(0.3)
pruef('6: Nach dem Monat kommen die Tage', ev("document.querySelector('.datum-pop').dataset.ebene") == 'tage' and 'März' in text('.dp-titel'))
klick('[data-akt=dpEbene][data-wert="monate"]'); w(0.2)
pruef('6: Klick auf den Monat oben führt eine Ebene hoch', ev("document.querySelector('.datum-pop').dataset.ebene") == 'monate')
klick('[data-akt=dpHoch]'); w(0.2)
pruef('6: Der Zurück-Pfeil führt zu den Jahren', ev("document.querySelector('.datum-pop').dataset.ebene") == 'jahre')
klick('.dp-jahr[data-wert="2004"]'); klick('.dp-monat[data-wert="2"]'); klick('.dp-tag[data-wert="2004-03-12"]'); w(0.3)
pruef('6: Klick auf den Tag trägt das Datum ein und schließt', ev("document.querySelector('#f-e-geburt').value") == '12.03.2004' and not da('.datum-pop') and ev("document.activeElement.id") == 'f-e-geburt')
klick('[data-akt=dpAuf][data-pfad="e.geburt"]'); w(0.4)
pruef('6: Mit eingetragenem Datum steht dessen Jahr in der Mitte', ev("document.activeElement.dataset.wert") == '2004')
ev("document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}))"); ev("document.activeElement.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}))"); w(0.3)
pruef('6: Esc schließt die Auswahl', not da('.datum-pop'))
stufe(2); klick('[data-akt=dpAuf][data-pfad="e.eintritt"]'); w(0.4)
pruef('6: Erster Arbeitstag öffnet bei den Tagen im aktuellen Monat', ev("document.querySelector('.datum-pop').dataset.ebene") == 'tage' and 'Dezember' in text('.dp-titel') and '2026' in text('.dp-titel'))
pruef('6: Tage vor heute sind ausgegraut, mit Grund', ev("(function(){var b=document.querySelector('.dp-tag[data-wert=\"2026-12-01\"]');return b.getAttribute('aria-disabled')==='true' && b.title.indexOf('Frühestens')>=0})()"))
pruef('6: Wochenende und Feiertage sind markiert', zahl('.dp-tag.we') >= 8 and ev("document.querySelector('.dp-tag[data-wert=\"2026-12-25\"]').classList.contains('ft')"))
pruef('6: Die Woche beginnt am Montag, deutsche Namen', liste('.dp-tage th')[:2] == ['Mo', 'Di'])
pruef('6: Knöpfe Heute und Leeren', da('.dp-fuss [data-akt=dpTag][data-wert="2026-12-02"]') and da('.dp-fuss [data-akt=dpLeeren]'))
ev("document.activeElement.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true}))"); w(0.2)
pruef('6: Pfeiltaste rechts geht einen Tag weiter', ev("document.activeElement.dataset.wert") == '2026-12-03', ev("document.activeElement.dataset.wert"))
ev("document.activeElement.dispatchEvent(new KeyboardEvent('keydown',{key:'PageDown',bubbles:true}))"); w(0.2)
pruef('6: Bild ab geht einen Monat weiter', ev("document.activeElement.dataset.wert") == '2027-01-03' and 'Januar' in text('.dp-titel'))
ev("document.activeElement.click()"); w(0.3)
pruef('6: Enter oder Klick wählt den Tag', ev("document.querySelector('#f-e-eintritt').value") == '03.01.2027')
pruef('6: Öffnen verschiebt nichts auf der Seite', (lambda v: (klick('[data-akt=dpAuf][data-pfad="e.eintritt"]'), w(0.3), ev("T.oben()") == v)[2])(ev("T.oben()")))
klick('[data-akt=dpZu]')
pruef('6: Datumsfeld ist so hoch wie die anderen Felder', len(ev("T.hoehen()")) == 1, ev("T.hoehen()"))
c.size(390, 844, mobile=True); w(0.4); klick('[data-akt=dpAuf][data-pfad="e.eintritt"]'); w(0.4)
pruef('6: Am Handy ragt nichts aus dem Bild, große Tippflächen', breit() and ev("(function(){var r=document.querySelector('.datum-pop').getBoundingClientRect();return r.left>=0 && r.right<=innerWidth && r.bottom<=innerHeight})()") and ev("document.querySelector('.dp-tag').getBoundingClientRect().height") >= 44)
klick('[data-akt=dpZu]'); c.size(1440, 900); w(0.3)

# 10. Keine Umbrüche mitten im Wort, Hinweis zu verschobenen Terminen
WORTBRUCH = r'''(function(){
  var raus = [], w = document.createTreeWalker(document.querySelector('#ansicht'), NodeFilter.SHOW_TEXT);
  while (w.nextNode()) {
    var n = w.currentNode, el = n.parentElement; if (!el || !el.getClientRects().length || el.closest('textarea, select, option, .unsichtbar, [hidden]')) continue;
    var re = /[A-Za-zÄÖÜäöüß0-9]{3,}/g, m;
    while ((m = re.exec(n.nodeValue))) { var r = document.createRange(); r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length);
      var tops = {}; [].forEach.call(r.getClientRects(), function (q) { if (q.width > 0) tops[Math.round(q.top)] = 1; });
      if (Object.keys(tops).length > 1) raus.push(m[0]); }
  }
  return raus.slice(0, 8);
})()'''
for breite in (360, 390, 1024, 1440):
    c.size(breite, 900, mobile=breite < 700); w(0.3)
    funde = []
    for ziel in ('#/uebersicht', '#/vorgaenge', '#/vorgang/1', '#/person/1', '#/personen', '#/geraete', '#/checklisten', '#/eintritt'):
        go(ziel); w(0.3); funde += [ziel + ': ' + x for x in ev(WORTBRUCH)]
    pruef('10: Bei %d Pixel bricht kein Wort mitten durch' % breite, not funde, funde[:6])
c.size(1440, 900); w(0.3)
go('#/eintritt'); stufe(1); tippe('#f-e-vorname', 'Maximiliane'); tippe('#f-e-nachname', 'Wittelsbacher-Hohenstaufen'); w(0.3)
pruef('10: Lange Mailadresse bricht nur vor @ oder Punkt', da('#vorschau-adresse wbr') and not ev(WORTBRUCH), ev(WORTBRUCH))
c.size(360, 800, mobile=True); w(0.3)
pruef('10: Lange Mailadresse auch am Handy ohne Wortbruch', not ev(WORTBRUCH), ev(WORTBRUCH))
c.size(1440, 900); w(0.3)
tippe('#f-e-vorname', ''); tippe('#f-e-nachname', '')
pruef('10: Hinweis zu Weihnachten nennt den 26.12. mit', 'und 27.12. (Sonntag) frei sind' in ev("KP.logik.verlegtSatz({soll:'2026-12-25',faellig:'2026-12-28',frei:KP.logik.freieTage('2026-12-25','2026-12-28','BY')})") and '26.12. (2. Weihnachtstag)' in ev("KP.logik.verlegtSatz({soll:'2026-12-25',faellig:'2026-12-28',frei:KP.logik.freieTage('2026-12-25','2026-12-28','BY')})"))
verl = ev("(function(){var e=document.querySelector('.verlegt');return e?[getComputedStyle(e).fontWeight,getComputedStyle(e).fontSize]:null})()")

# 8. Zeitplan nach Phasen filtern
go('#/vorgang/1'); w(0.5)
jetzt = text('.phase[aria-current] strong')
pruef('8: Beim Öffnen ist die laufende Phase gewählt', liste('.phase.gewaehlt [aria-pressed=true]') != [] and ev("document.querySelector('.phase.gewaehlt').hasAttribute('aria-current')"), [jetzt, liste('.phase.gewaehlt strong')])
pruef('8: Es gibt die Karte „Alle Phasen“', da('[data-akt=phaseWahl][data-wert=alle]'))
pruef('8: Nur eine Phasen-Gruppe im Zeitplan', zahl('.schritte .ph-kopf:not(.frueher)') == 1, liste('.schritte .ph-kopf .ph-name'))
n_alle = ev("Number(document.querySelector('.karte-leiste .chip .zahl').textContent)")
klick('[data-akt=phaseWahl][data-wert=alle]'); w(0.3)
pruef('8: „Alle Phasen“ zeigt alle Gruppen, Wahl steht im Link', zahl('.schritte .ph-kopf') >= 3 and 'phase=alle' in ev('location.hash'), [zahl('.schritte .ph-kopf'), ev('location.hash')])
n_gesamt = ev("Number(document.querySelector('.karte-leiste .chip .zahl').textContent)")
pruef('8: Die Zahlen an den Filtern beziehen sich auf die Phase', n_gesamt > n_alle, [n_alle, n_gesamt])
zweite = ev("document.querySelectorAll('.phase:not(.alle) button:not(:disabled)')[1].dataset.wert")
klick('[data-akt=phaseWahl][data-wert="%s"]' % zweite); w(0.3)
pruef('8: Klick auf eine spätere Phase filtert auf sie', 'phase=' + zweite in ev('location.hash') and zahl('.schritte .ph-kopf:not(.frueher)') == 1)
pruef('8: Block „Noch offen aus früheren Phasen“ erscheint', 'noch offen aus früheren phasen' in text('.schritte').lower(), text('.schritte')[:200])
neu_laden(); w(0.6)
pruef('8: Nach dem Neuladen bleibt die Wahl aus dem Link', ev("document.querySelector('.phase.gewaehlt [data-akt=phaseWahl]').dataset.wert") == zweite)
c.size(390, 844, mobile=True); w(0.4)
pruef('8: Am Handy liegen die Phasen nebeneinander und lassen sich wischen', ev("(function(){var l=document.querySelector('.phasen');return getComputedStyle(l).overflowX==='auto' && l.scrollWidth>l.clientWidth && getComputedStyle(l).flexDirection==='row'})()") and breit())
c.size(1440, 900); w(0.3)

pruef('Keine Fehler in der Konsole', not fehler_konsole(), fehler_konsole()[:3])
ende('Feedback')
