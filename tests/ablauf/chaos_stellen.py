"""Chaos für Stellen und Bewerbungen: doppelte Zusage, zwei Tabs, Neuladen mitten im Verschieben.
Ein zweiter Tab wird nachgestellt: Er schreibt in den Speicher, die Seite bekommt das Ereignis „storage“ wie im echten Browser.
Aufruf: python chaos_stellen.py [Adresse von index.html]"""
from basis import *

c = start()
def anderer_tab(js):
    ev("(function(){var x=JSON.parse(localStorage.getItem('%s')) || KP.beispieldaten(); (function(d){%s})(x); localStorage.setItem('%s', JSON.stringify(x)); window.dispatchEvent(new StorageEvent('storage', {key: '%s'}));})()" % (K, js, K, K)); w(0.3)
def zusagen(sid=1): return daten("d.bewerbungen.filter(function(b){return b.sid===%d && b.stufe==='zusage'}).length" % sid)
def plaetze(sid=1): return daten("Number(d.stellen.filter(function(s){return s.id===%d})[0].plaetze) || 1" % sid)
def stufe(bid): return daten("d.bewerbungen.filter(function(b){return b.id===%d})[0].stufe" % bid)
def reserviert(): return daten("d.geraete.filter(function(g){return /^b/.test(g.fuer||'')}).length")
def heil(): return da('#ansicht h1') and not fehler_konsole() and breit()

# 1. Doppelte Zusage: zweimal auf den Knopf, zweimal auf „Zusage geben“
frisch('#/stelle/1'); w(0.4)
e0 = len(entwuerfe())
ev("(function(){var k=document.querySelector('.b-karte[data-bid=\"1\"] [data-akt=bZusage]'); k.click(); k.click();})()"); w(0.4)
pruef('Doppelklick auf „Zusage“: nur eine Rückfrage', len(liste('.modal')) == 1)
ev("(function(){var k=document.querySelector('.modal .primaer'); k.click(); k.click();})()"); w(0.6)
pruef('Doppelklick auf „Zusage geben“: eine Zusage, ein Entwurf', zusagen() == 1 and len(entwuerfe()) == e0 + 1, [zusagen(), len(entwuerfe()), e0])
if da('.modal'): klick('.modal .sekundaer'); w(0.3)
pruef('Nach der Zusage gibt es keinen zweiten Zusage-Knopf an der Karte', not da('.b-karte[data-bid="1"] [data-akt="bZusage"]'))
pruef('Nach der doppelten Zusage ist alles heil', heil())

# 2. Zwei Tabs: Tab B vergibt den letzten Platz, während in Tab A die Rückfrage offen ist
frisch('#/stelle/1'); w(0.4)
p = plaetze()
klick('.b-karte[data-bid="1"] [data-akt="bZusage"]'); w(0.3)
pruef('Tab A: Rückfrage zur Zusage ist offen', da('.modal'))
anderer_tab("d.bewerbungen.forEach(function(b){ if (b.sid===1 && b.id!==1 && b.stufe!=='absage' && b.stufe!=='zusage' && %d > d.bewerbungen.filter(function(x){return x.sid===1 && x.stufe==='zusage'}).length) { b.stufe='zusage'; b.zusageAm='2026-12-02'; } });" % p)
pruef('Tab B hat alle Plätze vergeben', zusagen() == p, zusagen())
klick('.modal .primaer'); w(0.5)
if da('.modal'): klick('.modal .sekundaer'); w(0.3)
pruef('Tab A: keine Zusage über die Plätze hinaus', zusagen() <= p, [zusagen(), p])
pruef('Tab A: sagt, dass alle Plätze vergeben sind', 'Plätze' in toast() or 'schon' in toast(), toast())
pruef('Tab A: Änderung aus Tab B ist nicht verloren', zusagen() == p)
pruef('Nach dem Streit der Tabs ist alles heil', heil())

# 3. Zwei Tabs: Tab B sagt ab, während in Tab A die Bewerbung offen ist
frisch('#/stelle/1?bewerbung=4'); w(0.4)
anderer_tab("d.bewerbungen.forEach(function(b){ if (b.id===4) { b.stufe='absage'; b.absageAm='2026-12-02'; } });")
pruef('Tab A: Seitenfenster zeigt den neuen Stand', 'Absage' in text('#seitenfenster') and heil(), text('#seitenfenster')[:120])
if da('[data-pfad="bf.urteil"][data-wert="passt"]'):
    klick('[data-pfad="bf.urteil"][data-wert="passt"]'); tippe('#f-bf-grund', 'Gute Antworten im Gespräch.'); klick('[data-akt="bUrteil"]'); w(0.3)
    pruef('Tab A: Einschätzung landet bei der richtigen Bewerbung, die Absage bleibt', stufe(4) == 'absage' and heil())
else:
    pruef('Tab A: nach der Absage aus Tab B gibt es keine Einschätzung mehr', stufe(4) == 'absage' and heil())
klick('[data-akt="bZu"]'); w(0.2)

# 4. Zwei Tabs: Tab B löscht die Stelle aus dem Speicher (z. B. zurückgesetzt), Tab A ist auf der Stelle
frisch('#/stelle/2'); w(0.4)
anderer_tab("d.stellen = d.stellen.filter(function(s){return s.id!==2}); d.bewerbungen = d.bewerbungen.filter(function(b){return b.sid!==2});")
pruef('Stelle in Tab B weg: Tab A zeigt einen freundlichen Hinweis statt Fehler', heil() and ('nicht' in text('#ansicht') or 'Stellen' in text('#ansicht h1')), text('#ansicht')[:150])

# 5. Neuladen mitten im Verschieben
frisch('#/stelle/1'); w(0.4)
vor = stufe(8)
ev("(function(){var k=document.querySelector('.b-karte[data-bid=\"8\"]'); var dt=new DataTransfer(); k.dispatchEvent(new DragEvent('dragstart',{bubbles:true,dataTransfer:dt})); var z=document.querySelector('[data-spalte=\"gespraech\"], .b-spalte[data-stufe=\"gespraech\"]'); if (z) z.dispatchEvent(new DragEvent('dragover',{bubbles:true,dataTransfer:dt}));})()"); w(0.1)
neu_laden(); w(0.4)
pruef('Neuladen während des Ziehens: Karte bleibt, wo sie war', stufe(8) == vor and heil(), [vor, stufe(8)])
klick('.b-karte[data-bid="8"] [data-stufe="ansehen"]'); neu_laden(); w(0.4)
pruef('Neuladen direkt nach „Weiter“: neuer Stand ist gespeichert', stufe(8) == 'ansehen' and heil(), stufe(8))
ev("document.querySelector('.b-karte[data-bid=\"8\"] [data-akt=bZusage], .b-karte[data-bid=\"8\"] [data-stufe=gespraech]') && document.querySelector('.b-karte[data-bid=\"8\"] [data-stufe=gespraech]').click()"); w(0.05)
neu_laden(); w(0.4)
pruef('Neuladen mitten im Klick: Daten bleiben lesbar', daten("Array.isArray(d.bewerbungen) && d.bewerbungen.length") >= 10 and heil())

# 6. Zusage, dann Rückgängig in einem Tab und Zusage im anderen
frisch('#/stelle/1'); w(0.4)
r0 = reserviert()
klick('.b-karte[data-bid="1"] [data-akt="bZusage"]'); w(0.3); klick('.modal .primaer'); w(0.5)
if da('.modal'): klick('.modal .sekundaer'); w(0.3)
r1 = reserviert()
klick('#toast .toast-undo'); w(0.4)
pruef('Rückgängig nach der Zusage: Geräte wieder frei, Zusage weg', reserviert() == r0 and zusagen() == 0 and r1 > r0, [r0, r1, reserviert(), zusagen()])
pruef('Keine fremden Anfragen', not fremde_anfragen(), fremde_anfragen()[:3])
ende('Chaos Stellen')
