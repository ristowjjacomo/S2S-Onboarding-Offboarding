"""Was jede Rolle auf dem Stammdatenblatt und im Vorgang von den Personalangaben sieht.
Aufruf: python rollen.py [Adresse von index.html]"""
from basis import *

c = start()

def rolle(r, pid=None):
    waehle('#sichtRolle', r); w(0.5)
    if pid: waehle('#sichtPid', pid); w(0.5)

def blatt(pid):
    go('#/person/%s' % pid); w(0.4)
    return text('#ansicht')

# Lena Hoffmann (1): Eintritt mit Probezeit, Urlaub, Mobilnummer und privater Adresse. Teamleitung ist Person 7.
p = daten("d.personen.filter(function(p){return p.id===1})[0]")
mobil, privat = p['mobil'], p['privatMail']

rolle('Personal'); t = blatt(1)
pruef('Personal sieht Mobilnummer, private Mail, Probezeit und Urlaub', all(x in t for x in [mobil, privat, 'Probezeit', 'Urlaub im Jahr']), t[:300])

rolle('IT'); t = blatt(1)
pruef('IT sieht keine Mobilnummer und keine private Mail', mobil not in t and privat not in t, t[:300])
pruef('IT sieht weder Probezeit noch Urlaub', 'Probezeit' not in text('.raster.blatt') and 'Urlaub im Jahr' not in t, text('.raster.blatt')[:300])
pruef('IT liest, dass private Kontaktdaten für ihre Rolle nicht sichtbar sind', 'Private Kontaktdaten sind für deine Rolle nicht sichtbar' in t)
go('#/vorgang/1'); w(0.3); klick('.reiter-knopf', 'Angaben'); w(0.3)
pruef('IT sieht im Vorgang unter Angaben keine Probezeit', 'Probezeit' not in text('#ansicht .angaben'), text('#ansicht .angaben')[:300])

lid = daten("d.personen.filter(function(p){return p.id===1})[0].chef")
rolle('Teamleitung', lid); t = blatt(1)
pruef('Teamleitung sieht Probezeit und Urlaub', 'Probezeit' in text('.raster.blatt') and 'Urlaub im Jahr' in t, t[:300])
pruef('Teamleitung sieht keine Mobilnummer und keine private Mail', mobil not in t and privat not in t, t[:300])
go('#/vorgang/1'); w(0.3); klick('.reiter-knopf', 'Angaben'); w(0.3)
pruef('Teamleitung sieht im Vorgang die Probezeit', 'Probezeit' in text('#ansicht .angaben'), text('#ansicht .angaben')[:300])

rolle('Hardware'); t = blatt(1)
pruef('Hardware sieht wie bisher Probezeit und Urlaub', 'Probezeit' in text('.raster.blatt') and 'Urlaub im Jahr' in t)

pruef('Keine Fehler in der Konsole', not fehler_konsole(), fehler_konsole()[:3])
ende('Rollen')
