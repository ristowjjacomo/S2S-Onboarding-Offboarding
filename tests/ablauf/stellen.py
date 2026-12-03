"""Stellen und Bewerbungen (Feedback 9 und 20): Stelle anlegen, Bewerbungen verschieben, einschätzen, Termine, Zusage, Absage, Rollen.
Aufruf: python stellen.py [Adresse von index.html]"""
from basis import *

c = start()
ZIEHEN = r"""
(function (bid, stufe) {
  var k = document.querySelector('.b-karte[data-bid="' + bid + '"]'), s = document.querySelector('.b-spalte[data-stufe="' + stufe + '"]');
  if (!k || !s) return 'fehlt';
  var dt = new DataTransfer();
  k.dispatchEvent(new DragEvent('dragstart', { bubbles: true, dataTransfer: dt }));
  s.dispatchEvent(new DragEvent('dragover', { bubbles: true, cancelable: true, dataTransfer: dt }));
  var ziel = s.classList.contains('ziel');
  s.dispatchEvent(new DragEvent('drop', { bubbles: true, cancelable: true, dataTransfer: dt }));
  document.dispatchEvent(new DragEvent('dragend', { bubbles: true }));
  return ziel ? 'ok' : 'kein Ziel';
})(%d, '%s')
"""
def stufe_von(bid): return daten("d.bewerbungen.filter(function(b){return b.id===%d})[0].stufe" % bid)
def spalte(k): return liste('.b-spalte[data-stufe="%s"] .b-name' % k)

# ---------- Menü und Liste ----------
frisch()
nav = liste('#nav .nav-punkt > span:not(.nav-zahl)')
pruef('Menü: „Stellen“ steht vor „Neuer Eintritt“', 'Stellen' in nav and nav.index('Stellen') + 1 == nav.index('Neuer Eintritt'), nav)
go('#/stellen'); w(0.4)
pruef('Stellen: Überschrift und Knopf „Neue Stelle“', text('#ansicht h1') == 'Stellen' and da('a[href="#/stelle/neu"]'))
z = liste('.stelle-zeile')
pruef('Stellen: beide Beispielstellen mit Countdown und Zahl', len(z) == 2 and any('Noch 9 Tage bis Einsendeschluss' in x and '10 Bewerbungen' in x for x in z) and any('Auswahl' in x and '4 Bewerbungen' in x for x in z), z)
pruef('Stellen: Hinweis auf Kenjo', 'Kenjo' in text('.kenjo-hinweis') and 'nur nachgebildet' in text('.kenjo-hinweis'))

# ---------- Eine Stelle ----------
go('#/stelle/1'); w(0.4)
pruef('Stelle: Titel und Kopfleiste', text('#ansicht h1') == 'Support-Spezialist (m/w/d)' and 'Noch 9 Tage bis Einsendeschluss' in text('#stelle-stand') and '10 Bewerbungen' in text('#stelle-stand'), text('#stelle-stand'))
k = [x.lower() for x in liste('.b-spalte h3')]
pruef('Stelle: sechs Spalten in der richtigen Reihenfolge', [x.split(' ')[0] for x in k] == ['eingegangen', 'ansehen', 'gespräch', 'zweites', 'zusage', 'absage'], k)
pruef('Stelle: Karten zeigen Name, Eingang und Einschätzung', 'Jana Petersen' in text('.b-karte[data-bid="1"]') and 'Eingegangen am 12.11.2026' in text('.b-karte[data-bid="1"]') and '2 Passt' in text('.b-karte[data-bid="1"]'))
pruef('Stelle: Absage zeigt das Löschdatum', 'Wird am 24.05.2027 gelöscht' in text('.b-karte[data-bid="9"]') and 'Talentpool bis 28.11.2028' in text('.b-karte[data-bid="10"]'))
pruef('Stelle: Ausstattung aus der Teamvorlage mit Büro-Abgleich', da('#stelle-ausstattung .ak-teile li') and 'Fürth' in text('#stelle-abgleich'), text('#stelle-ausstattung'))
pruef('Stelle: vor dem Einsendeschluss noch keine Auswahl-Meldung', not da('#auswahl-hinweis'))

# Per Knopf verschieben, mit Rückgängig
klick('.b-karte[data-bid="8"] [data-stufe="ansehen"]'); w(0.3)
pruef('Knopf: Finn rückt zu „Ansehen“', stufe_von(8) == 'ansehen' and 'Finn Larsen' in spalte('ansehen') and 'Ansehen' in toast(), toast())
klick('#toast .toast-undo'); w(0.3)
pruef('Knopf: Rückgängig holt Finn zurück', stufe_von(8) == 'eingegangen' and 'Finn Larsen' in spalte('eingegangen'))
# Per Ziehen verschieben, mit Rückgängig
r = ev(ZIEHEN % (7, 'gespraech')); w(0.3)
pruef('Ziehen: Spalte leuchtet als Ziel, Hanna landet bei „Gespräch“', r == 'ok' and stufe_von(7) == 'gespraech' and 'Hanna Kessler' in spalte('gespraech'), r)
klick('#toast .toast-undo'); w(0.3)
pruef('Ziehen: Rückgängig holt Hanna zurück', stufe_von(7) == 'eingegangen')
ev(ZIEHEN % (7, 'absage')); w(0.4)
pruef('Ziehen auf „Absage“ fragt erst nach und zeigt die Mail', 'Absage an Hanna Kessler' in modal() and 'Hallo Hanna' in text('#absage-text') and 'Im Prototyp wird nichts versendet' in modal(), modal()[:200])
klick('.modal [data-akt="modalNein"], .modal .sekundaer'); w(0.3)
pruef('Abbrechen lässt Hanna stehen', stufe_von(7) == 'eingegangen' and not da('.modal'))
pruef('Ansicht „Liste“ zeigt nur Stufen mit Karten', (klick('[data-pfad="bAnsicht"][data-wert="liste"]') or True) and da('.b-board.liste') and not da('.b-board.liste .b-spalte[data-stufe="zusage"]'))
klick('[data-pfad="bAnsicht"][data-wert="spalten"]')

# ---------- Seitenfenster: einschätzen, kommentieren, Termin ----------
klick('.b-karte[data-bid="4"] .b-name'); w(0.3)
pruef('Fenster: öffnet mit Name, Mail und Kenjo-Nummer', 'Tobias Brandt' in text('#sf-titel') and 'tobias.brandt@beispiel.example' in text('#seitenfenster') and 'BW-2026-0447' in text('#seitenfenster'))
klick('[data-akt="bUrteil"]'); w(0.2)
pruef('Fenster: ohne Urteil und Begründung gibt es Hinweise', 'Bitte wähle „Passt“' in text('#b-einschaetzung') and 'Bitte begründe kurz' in text('#b-einschaetzung'), text('#b-einschaetzung')[-300:])
klick('[data-pfad="bf.urteil"][data-wert="unsicher"]'); tippe('#f-bf-grund', 'Kenne das Produkt'); w(0.1)
pruef('Fenster: AGG-Hinweis steht beim Begründen dabei', 'Nach dem AGG zählt nur' in text('#b-einschaetzung'))
tippe('#f-bf-grund', 'Junger Bewerber, kennt das Produkt gut'); w(0.1)
pruef('Fenster: heikles Wort wird angemerkt', '„jung“' in text('#b-einschaetzung'), text('#b-einschaetzung')[-200:])
tippe('#f-bf-grund', 'Kennt das Produkt, aber wenig Vertrieb'); klick('[data-akt="bUrteil"]'); w(0.3)
pruef('Fenster: Einschätzung gespeichert, Summe auf der Karte', 'Unsicher' in toast() and '1 Unsicher' in text('.b-karte[data-bid="4"]'), [toast(), text('.b-karte[data-bid="4"]')])
tippe('#f-bf-kommentar', 'Bitte nach den Referenzen fragen.'); klick('[data-akt="bKommentar"]'); w(0.3)
pruef('Fenster: Kommentar steht drin', 'Bitte nach den Referenzen fragen.' in text('#b-kommentare') and '1 Kommentar' in text('.b-karte[data-bid="4"]'))
klick('[data-akt="bTermin"]'); w(0.2)
pruef('Fenster: Termin ohne Datum zeigt einen Hinweis', 'Bitte wähle ein Datum' in text('#b-termine'))
tippe('#f-bf-datum', '2026-12-09'); waehle('#f-bf-zeit', '14:30'); klick('[data-akt="bTermin"]'); w(0.3)
pruef('Fenster: Termin eingetragen, Karte rückt zu „Gespräch“', 'Termin eingetragen' in toast() and stufe_von(4) == 'gespraech' and '09.12., 14:30' in text('.b-karte[data-bid="4"]'), [toast(), stufe_von(4)])
pruef('Fenster: Hinweis auf Outlook', 'Outlook' in text('#b-termine'))
ev("document.dispatchEvent(new KeyboardEvent('keydown', {key: 'Escape', bubbles: true}))"); w(0.3)
pruef('Fenster: Escape schließt', not da('#seitenfenster'))
go('#/kalender'); w(0.4)
pruef('Kalender: Gespräche stehen drin', any('Tobias' in x for x in liste('.k-gespraech')) or 'Gespräch' in text('#ansicht'), liste('.k-gespraech')[:4])

# ---------- Zusage ----------
go('#/stelle/1'); w(0.3)
frei_vorher = daten("d.geraete.filter(function(g){return g.status==='Frei' && (g.buero||'Fürth')==='Fürth'}).length")
klick('.b-karte[data-bid="1"] [data-akt="bZusage"]'); w(0.3)
pruef('Zusage: fragt erst nach und erklärt die Folgen', 'Zusage an Jana Petersen' in modal() and 'Neuer Eintritt' in modal() and 'Reserviert' in modal(), modal()[:300])
n_vorher = len(entwuerfe())
klick('.modal .primaer'); w(0.6)
pruef('Zusage: Rückfrage „Alle Plätze sind besetzt“ für die übrigen', 'Alle Plätze sind besetzt' in modal() and 'Malte Iversen' in modal(), modal()[:200])
klick('.modal .sekundaer'); w(0.3)
e = [n for n in entwuerfe() if n.get('f', {}).get('vorname') == 'Jana']
pruef('Zusage: Eintritt liegt als Entwurf vor', len(entwuerfe()) == n_vorher + 1 and len(e) == 1, entwuerfe()[-1:] if entwuerfe() else '')
if e:
    v = e[0]['f']
    pruef('Zusage: Entwurf ist vorausgefüllt', [v.get('nachname'), v.get('privatMail'), v.get('unternehmen'), v.get('team'), v.get('buero'), v.get('art'), v.get('stunden'), v.get('eintritt'), v.get('chef')] ==
          ['Petersen', 'jana.petersen@beispiel.example', 'Nordlicht Software', 'Support', 'Fürth', 'vollzeit', 40, '2027-03-01', 13], v)
res = daten("d.geraete.filter(function(g){return g.fuer==='b1'}).map(function(g){return g.status})")
pruef('Zusage: Ausstattung ist reserviert', len(res) > 0 and all(x == 'Reserviert' for x in res), res)
pruef('Zusage: Stelle ist besetzt, Karte verlinkt zum Eintritt', 'Besetzt' in text('#stelle-stand') and 'Eintritt weiter ausfüllen' in text('.b-karte[data-bid="1"]'), text('#stelle-stand'))
klick('.b-karte[data-bid="1"] [data-akt="entwurfAuf"]'); w(0.5)
pruef('Zusage: „Eintritt weiter ausfüllen“ öffnet das Formular mit Jana', ev('location.hash').startswith('#/eintritt') and ev("document.querySelector('#f-e-vorname') ? document.querySelector('#f-e-vorname').value : ''") == 'Jana', ev('location.hash'))
go('#/stelle/1'); w(0.3)
# Absage einer weiteren Person, danach Talentpool
klick('.b-karte[data-bid="5"] .b-name'); w(0.3); klick('#b-entscheiden [data-akt="bAbsage"]'); w(0.3)
pruef('Absage: Vorschau mit Löschdatum', 'Hallo Lea' in text('#absage-text') and '02.06.2027' in modal(), modal()[-250:])
klick('.modal .gefahr'); w(0.4)
pruef('Absage: Lea steht bei „Absage“, wird am 02.06.2027 gelöscht', stufe_von(5) == 'absage' and 'Wird am 02.06.2027 gelöscht' in text('#b-loeschen'), text('#b-loeschen'))
klick('[data-akt="bTalentpool"]'); w(0.3)
pruef('Talentpool: nur mit Einwilligung, dann zwei Jahre', 'Talentpool bis 02.12.2028' in text('#b-loeschen'), text('#b-loeschen'))
AKT_ZU = "document.dispatchEvent(new KeyboardEvent('keydown', {key: 'Escape', bubbles: true}))"
ev(AKT_ZU); w(0.2)

# ---------- Stelle 2: nach dem Einsendeschluss ----------
go('#/stelle/2'); w(0.3)
pruef('Nach dem Einsendeschluss: „Zeit für die Auswahl“', 'Zeit für die Auswahl' in text('#auswahl-hinweis') and 'Einsendeschluss war am 20.11.2026' in text('#stelle-stand'))

# ---------- Neue Stelle ----------
frisch()
go('#/stelle/neu'); w(0.3)
pruef('Neu: Formular mit vier Schritten', text('#ansicht h1') == 'Neue Stelle' and len(liste('.stufe button')) >= 4)
anz = daten("(d.stellen||[]).length")
tippe('#f-s-titel', 'Support-Profi'); w(0.3)
pruef('Neu: sofort als Entwurf gespeichert', daten("(d.stellen||[]).length") == anz + 1 and daten("d.stellen[d.stellen.length-1].status") == 'entwurf' and ev('location.hash').startswith('#/stelle/3'), ev('location.hash'))
pruef('Neu: Hinweis auf (m/w/d) mit Knopf', '(m/w/d)' in text('.formular') and da('[data-akt="mwd"]'))
klick('[data-akt="mwd"]'); w(0.2)
pruef('Neu: (m/w/d) ergänzt', ev("document.querySelector('#f-s-titel').value") == 'Support-Profi (m/w/d)')
waehle('#f-s-unternehmen', 'Nordlicht Software'); waehle('#f-s-team', 'Sales'); klick('[data-pfad="s.modell"][data-wert="Office"]')
pruef('Neu: Büro aus dem Unternehmen vorbelegt', ev("document.querySelector('#f-s-buero').value") == 'Fürth')
klick('[data-akt="zuPruefen"][data-art="s"], .stufe button[data-nr="4"]'); w(0.3)
pruef('Neu: Prüfen nennt, was fehlt', 'Vorgesetzte Person' in text('.formular') and 'fehlt noch' in text('.formular'), text('.formular')[:300])
klick('.stufe button[data-nr="1"]'); waehle('#f-s-chef', '7')
klick('.stufe button[data-nr="2"]'); klick('[data-pfad="s.art"][data-wert="teilzeit"]'); w(0.2)
pruef('Neu: Stunden folgen der Beschäftigungsart', ev("Number(document.querySelector('#f-s-stunden').value)") < 40)
tippe('#f-s-start', '2027-04-01'); tippe('#f-s-plaetze', '2')
klick('.stufe button[data-nr="3"]'); tippe('#f-s-schluss', '2027-01-15')
tippe('#f-s-text', 'Wir suchen eine junge Person mit Muttersprache Deutsch für unseren Support am Telefon.'); w(0.2)
pruef('Neu: AGG-Hinweis nennt heikle Wörter', '„jung“' in text('#agg-hinweis') and '„Muttersprache“' in text('#agg-hinweis'), text('#agg-hinweis'))
tippe('#f-s-text', 'Du hilfst Kundinnen und Kunden am Telefon und per Mail. Sehr gute Deutschkenntnisse sind wichtig.'); w(0.2)
pruef('Neu: neutraler Text ohne Warnung', 'Kontor prüft den Text' in text('#agg-hinweis'))
klick('.stufe button[data-nr="4"]'); w(0.2)
pruef('Neu: Prüfen zeigt Ausstattung', da('#stelle-ausstattung') and 'Sales' in text('.formular'))
klick('.form-fuss .primaer'); w(0.3)
pruef('Neu: Rückfrage vor dem Ausschreiben', 'Stelle ausschreiben?' in modal())
klick('.modal .primaer'); w(0.5)
pruef('Neu: ausgeschrieben, Ansicht der Stelle', daten("d.stellen[2].status") == 'ausgeschrieben' and 'Support-Profi (m/w/d)' in text('#ansicht h1') and '2 von 2 Plätzen frei' in text('#stelle-stand'), text('#stelle-stand'))
pruef('Neu: leere Bewerbungen mit einem Satz, was passiert', 'Noch keine Bewerbung' in text('#bewerbungen'))

# ---------- Übersicht und Suche ----------
frisch()
pruef('Übersicht: offene Stellen und Gespräche der Woche', 'Support-Spezialist' in text('#stellen-kurz') and 'Jana Petersen' in text('#stellen-kurz') and '10 Bewerbungen' in text('#stellen-kurz'), text('#stellen-kurz')[:300])
tippe('#suchfeld', 'Petersen'); w(0.4)
pruef('Suche findet die Bewerbung', 'Jana Petersen' in text('#suchtreffer') and 'bewerbung' in text('#suchtreffer').lower(), text('#suchtreffer'))
tippe('#suchfeld', ''); w(0.2)

# ---------- Rollen ----------
frisch(); waehle('#sichtRolle', 'Teamleitung'); w(0.5)
go('#/stellen'); w(0.3)
pruef('Teamleitung: sieht nur ihre Stelle', liste('.stelle-zeile .z-haupt strong') == ['Support-Spezialist (m/w/d)'], liste('.stelle-zeile .z-haupt strong'))
go('#/stelle/1'); w(0.3)
pruef('Teamleitung: keine Knöpfe zum Verschieben, Zusagen oder Ändern', not da('[data-akt="bZusage"]') and not da('[data-akt="bStufe"]') and not da('a[href*="bearbeiten"]') and not da('.b-karte[draggable="true"]'))
pruef('Teamleitung: sieht ihre eigene Einschätzung', 'Deine Einschätzung: Passt' in text('.b-karte[data-bid="1"]') and 'Noch nicht eingeschätzt' in text('.b-karte[data-bid="5"]'))
klick('.b-karte[data-bid="5"] .b-name'); w(0.3)
pruef('Teamleitung: sieht nicht die Einschätzung von Personal', 'Lebenslauf passt gut' not in text('#seitenfenster') and 'Du hast noch nicht eingeschätzt' in text('#seitenfenster'))
klick('[data-pfad="bf.urteil"][data-wert="passt"]'); tippe('#f-bf-grund', 'Passt gut ins Team, viel Erfahrung'); klick('[data-akt="bUrteil"]'); w(0.3)
pruef('Teamleitung: kann einschätzen', daten("d.bewerbungen[4].urteile.filter(function(u){return u.von==='Teamleitung'}).length") == 1)
pruef('Teamleitung: Hinweis, dass Personal entscheidet', 'Zusagen und Absagen gibt Personal' in text('#seitenfenster'))
ev(AKT_ZU); w(0.2)
go('#/stelle/2'); w(0.3)
pruef('Teamleitung: fremde Stelle ist gesperrt', 'gehört nicht zu dir' in text('#ansicht'))
for r in ['IT', 'Hardware', 'Lohn']:
    frisch(); waehle('#sichtRolle', r); w(0.4)
    nav = liste('#nav .nav-punkt > span:not(.nav-zahl)')
    go('#/stelle/1'); w(0.3)
    pruef('%s: kein Menüpunkt, keine Bewerbung sichtbar' % r, 'Stellen' not in nav and 'Jana Petersen' not in text('#ansicht') and 'Petersen' not in text('#stellen-kurz'), nav)
    go('#/kalender'); w(0.3)
    pruef('%s: keine Gespräche im Kalender' % r, not da('.k-gespraech'))

# ---------- Breiten und Konsole ----------
frisch()
for b in [360, 390, 768, 1024, 1440]:
    c.size(b, 900, mobile=b < 800)
    for h in ['#/stellen', '#/stelle/1', '#/stelle/1?bewerbung=2', '#/stelle/neu']:
        go(h); w(0.3)
        if not breit(): pruef('Breite %d auf %s ohne seitliches Scrollen' % (b, h), False); break
    else: pruef('Breite %d: kein seitliches Scrollen' % b, True)
c.size(1440, 900)
pruef('Keine Fehler in der Konsole', not fehler_konsole(), fehler_konsole()[:2])
pruef('Keine fremden Anfragen', not fremde_anfragen(), fremde_anfragen()[:3])
ende('Stellen')
