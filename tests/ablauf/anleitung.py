"""Anleitung (Feedback 21): Seite und docs/ANLEITUNG.md. Prüft Inhalt, alle Links und Bilder, Rollen, Druck und Handy.
Aufruf: python anleitung.py [Adresse von index.html]"""
import io, os, re
from basis import *
from anleitung_md import LIVE, STAND, ZIEL

c = start()
DOCS = os.path.dirname(ZIEL)
frisch(); c.size(1440, 1000)
go('#/uebersicht'); w(0.3)
pruef('Fragezeichen oben rechts führt zur Anleitung', ev("document.querySelector('#anleitungKnopf').getAttribute('href')") == '#/anleitung' and da('#tourKnopf'))
klick('#anleitungKnopf'); w(0.5)
pruef('Die Seite heißt „Anleitung“', text('#ansicht h1') == 'Anleitung' and 'Anleitung' in text('.brotkrumen, nav[aria-label="Brotkrumen"], header') if da('.brotkrumen') else text('#ansicht h1') == 'Anleitung')
kap = ev("KP.ANLEITUNG.map(function(k){return k.id})")
pruef('Alle Kapitel auf der Seite und im Inhalt', len(kap) >= 14 and all(da('#anl-' + k) for k in kap) and len(liste('.anl-inhalt li')) == len(kap), kap)
t = text('.anl-text')
for wort in ['Personal', 'Teamleitung', 'IT', 'Hardware', 'Lohn und Buchhaltung', 'Geschäftsführung', 'Admin eines Unternehmens']:
    pruef('Kapitel für die Rolle ' + wort, wort.lower() in text('#anl-rollen').lower())
for k in ['stelle', 'bewerbungen', 'zusage', 'eintritt', 'fragebogen', 'austritt', 'wechsel', 'geraete', 'kalender', 'fragen']:
    pruef('Ablauf vorhanden: ' + k, da('#anl-' + k))
pruef('Austritt erklärt die Vertraulichkeit', 'Warum jemand geht' in text('#anl-austritt') and 'Noch vertraulich' in text('#anl-vertraulich') and 'Jetzt als bekannt markieren' in text('#anl-vertraulich'))
pruef('Hinweis: Prototyp mit erfundenen Daten', 'erfunden' in text('#anl-was') and 'Prototyp' in text('#anl-was'))
pruef('Keine Gedankenstriche im Text', '—' not in t and '–' not in t)
pruef('„Das bist du gerade“ bei Personal', 'Personal' in text('.anl-rolle.ich h3') and len(liste('.anl-rolle.ich')) == 1)

# Bilder: jedes Bild lädt, hell und dunkel
def bilder_ok(sel):
    ev("document.querySelectorAll(%s).forEach(function(i){i.loading='eager'})" % json.dumps(sel)); w(1.2)
    return ev("[...document.querySelectorAll(%s)].filter(function(i){return !(i.complete && i.naturalWidth>0)}).map(function(i){return i.getAttribute('src')})" % json.dumps(sel))
fehlt = bilder_ok('.anl-bild img.nur-hell')
pruef('Alle Bilder hell laden', not fehlt and len(liste('.anl-bild img.nur-hell')) >= 12, fehlt)
klick('#themaKnopf'); w(0.3)
pruef('Dunkel: die dunklen Bilder sind zu sehen', ev("getComputedStyle(document.querySelector('.anl-bild img.nur-dunkel')).display") != 'none' and ev("getComputedStyle(document.querySelector('.anl-bild img.nur-hell')).display") == 'none')
fehlt = bilder_ok('.anl-bild img.nur-dunkel')
pruef('Alle Bilder dunkel laden', not fehlt, fehlt)
klick('#themaKnopf'); w(0.2)

# Inhalt: Sprung zum Kapitel
klick('.anl-inhalt a[data-ziel="anl-austritt"]'); w(0.8)
pruef('Klick im Inhalt springt zum Kapitel', abs(ev("document.querySelector('#anl-austritt').getBoundingClientRect().top")) < 200 and ev("document.activeElement.id") == 'anl-h-austritt')

# Links in den Prototyp: jeder führt auf eine Seite ohne Fehler
links = ev("[...new Set([...document.querySelectorAll('.anl-text a[href^=\"#/\"]')].map(function(a){return a.getAttribute('href')}))]")
schlecht = []
for h in links:
    go(h); w(0.3)
    if not da('#ansicht h1') or 'Kein Zugang' in text('#ansicht') or fehler_konsole(): schlecht.append(h)
pruef('Alle %d Links in den Prototyp funktionieren' % len(links), len(links) >= 8 and not schlecht, schlecht)

# Druck: Logo oben, kein Inhaltsverzeichnis, Fragen aufgeklappt, helle Bilder
go('#/anleitung'); w(0.3)
c.send('Emulation.setEmulatedMedia', {'media': 'print'}); ev("window.dispatchEvent(new Event('beforeprint'))"); w(0.4)
pruef('Druck: Logo oben sichtbar', ev("(function(){var i=document.querySelector('.anl-druck img');return !!i && i.complete && i.naturalWidth>0 && getComputedStyle(document.querySelector('.anl-druck')).display!=='none'})()"))
pruef('Druck: ohne Inhaltsverzeichnis und Seitenleiste', ev("getComputedStyle(document.querySelector('.anl-inhalt')).display") == 'none')
pruef('Druck: Fragen aufgeklappt', len(liste('.anl-frage')) == len(liste('.anl-frage[open]')) > 0)
ev("window.dispatchEvent(new Event('afterprint'))"); c.send('Emulation.setEmulatedMedia', {'media': ''}); w(0.2)
pruef('Knopf „Drucken oder als PDF sichern“', 'als PDF' in text('#ansicht .kopf-rechts'))

# Rollen
for r in ['IT', 'Teamleitung', 'Lohn', 'Hardware']:
    frisch(); waehle('#sichtRolle', r); w(0.4); go('#/anleitung'); w(0.3)
    pruef(r + ': darf die Anleitung lesen, eigener Abschnitt markiert', text('#ansicht h1') == 'Anleitung' and len(liste('.anl-rolle.ich')) == 1, text('.anl-rolle.ich h3'))

# Handy
c.size(390, 844, mobile=True); go('#/anleitung'); w(0.4)
pruef('390: kein seitliches Scrollen, Inhalt oben', breit() and ev("document.querySelector('.anl-inhalt').getBoundingClientRect().top < document.querySelector('#anl-was').getBoundingClientRect().top"))
c.size(1440, 1000)

# docs/ANLEITUNG.md
soll = ev("KP.anleitungMarkdown(%s, %s)" % (json.dumps(LIVE), json.dumps(STAND))) + '\n'
ist = io.open(ZIEL, encoding='utf-8').read() if os.path.exists(ZIEL) else ''
pruef('docs/ANLEITUNG.md ist auf dem Stand der Seite (sonst anleitung_md.py laufen lassen)', ist == soll)
bilder = re.findall(r'\]\((screenshots/[^)]+)\)', ist)
pruef('Alle Bilder der Datei liegen in docs/screenshots', bilder and all(os.path.exists(os.path.join(DOCS, b)) for b in bilder), [b for b in bilder if not os.path.exists(os.path.join(DOCS, b))])
anker = re.findall(r'\]\(#([a-z]+)\)', ist)
pruef('Alle Sprungmarken der Datei gibt es', anker and all(('<a id="%s"></a>' % a) in ist for a in anker))
pruef('Links der Datei zeigen auf die Live-Seite', all(l.startswith(LIVE + '#/') for l in re.findall(r'\]\((https?://[^)]+)\)', ist) if l.startswith(LIVE)))
pruef('Keine Fehler in der Konsole', not fehler_konsole(), fehler_konsole()[:2])
# Was ist neu (Punkt 24)
frisch('#/anleitung')
pruef('Anleitung: Reiter „Was ist neu“', da('.anl-reiter a[href="#/anleitung?teil=neu"]'))
klick('.anl-reiter a[href="#/anleitung?teil=neu"]'); w(0.4)
pruef('Was ist neu: Überschrift und alle Stände aus KP.NEU', text('#ansicht h1') == 'Was ist neu' and zahl('.neu-stand') == ev("KP.NEU.length") and ev("KP.NEU[0].titel") in text('.neu-stand'))
pruef('Was ist neu steht auch in docs/ANLEITUNG.md', '## Was ist neu' in io.open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'docs', 'ANLEITUNG.md'), encoding='utf-8').read())
klick('.anl-reiter a[href="#/anleitung"]'); w(0.3)
pruef('Zurück zur Anleitung', text('#ansicht h1') == 'Anleitung' and da('.anl-inhalt'))
ende('Anleitung')
