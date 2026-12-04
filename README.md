# Kontor Personal · Klick-Prototyp für Eintritt, Austritt und Wechsel

**Bericht vom 04.12.2026, 10:20 Uhr**

**Live-Seite:** https://ristowjjacomo.github.io/S2S-Onboarding-Offboarding/
**Anleitung:** https://ristowjjacomo.github.io/S2S-Onboarding-Offboarding/#/anleitung
**Meine Daten:** https://ristowjjacomo.github.io/S2S-Onboarding-Offboarding/#/meinedaten
**Was ist neu:** https://ristowjjacomo.github.io/S2S-Onboarding-Offboarding/#/anleitung?teil=neu
**Galerie mit allen Seiten:** https://ristowjjacomo.github.io/S2S-Onboarding-Offboarding/docs/screenshots/

Der Prototyp zeigt, wie die Personalabteilung in Kontor Stellen ausschreibt, Eintritte, Austritte und Wechsel anlegt, den Zeitplan sieht und jederzeit weiß, was erledigt ist. Er läuft ohne Server, direkt im Browser. Alle Namen, Mailadressen und Seriennummern sind erfunden.

Der ausführliche Bericht zum letzten Lauf steht in [`BERICHT.md`](BERICHT.md). Dort stehen die eigenen Entscheidungen, die Fragen an die Personalabteilung und an den Kontor-Entwickler und die offenen Entscheidungen. Für den Termin mit der Personalabteilung gibt es das Drehbuch [`docs/DEMO.md`](docs/DEMO.md). Die Anleitung für alle Rollen steht in [`docs/ANLEITUNG.md`](docs/ANLEITUNG.md) und im Prototyp hinter dem Fragezeichen. Für den Einbau in Kontor gibt es [`docs/RECHTE.md`](docs/RECHTE.md), [`docs/KONTOR-EINBAU.md`](docs/KONTOR-EINBAU.md) und den Marktvergleich [`docs/MARKT.md`](docs/MARKT.md). Was der Durchgang gefunden hat, steht in [`docs/DURCHGANG.md`](docs/DURCHGANG.md). Was beim Eintritt, Austritt und Wechsel üblich und vorgeschrieben ist, steht mit Quellen in [`docs/RECHERCHE.md`](docs/RECHERCHE.md). Das ist keine Rechtsberatung, die Personalabteilung prüft es.

![Die Seite Meine Daten: was über dich wo liegt, wofür, wer es sieht und wie lange](docs/screenshots/48-meine-daten-hell.png)

## Aktueller Stand

Der Prototyp ist bereit für den Termin mit der Personalabteilung und einer Teamleitung.

- **Anmeldung und Rollen:** Demo-Anmeldung „Mit Microsoft“. Personal, Geschäftsführung, Admin je Unternehmen, IT, Hardware, Lohn, Teamleitung, Mitarbeitende und die neue Person sehen je nur, was sie brauchen. Jede Rolle hat ihre eigene kurze Tour.
- **Vertraulichkeit:** Austritte sind zuerst vertraulich. Wer nicht eingeweiht ist, sieht sie nirgends. Ein Knopf gibt sie frei.
- **Meine Daten:** Jede Rolle sieht, was über sie wo liegt, wofür, auf welcher Rechtsgrundlage, wer es sieht und wie lange. Sensible Angaben nur als Status. „Auskunft anfragen“ legt eine Anfrage bei Personal an.
- **Übersicht:** links deine Aufgaben, in der Mitte der Kalender, rechts wer kommt, geht und wechselt.
- **Personen:** Filter nach Unternehmen, Team, Büro und Beschäftigungsart, Sortieren, Gruppieren, „Mehr laden“.
- **Stellen und Bewerbungen:** Ausschreibung, Bewerbungen in Stufen, Einschätzung, Gespräche, Zusage führt zum Eintritt.
- **Vorgänge und Zeitplan:** Schritte nach Phasen, Pflicht-Markierung mit Grund und Quelle, Entwürfe in derselben Liste, Filter nach Unternehmen und Team.
- **Formulare:** Eintritt, Austritt, Wechsel und Stelle in freier Reihenfolge, „Prüfen“ zeigt, was fehlt.
- **Fragebogen:** Vorher bekommt die neue Person die Datenschutzinformation. Dann trägt sie ihre Angaben selbst ein, Personal prüft und gibt frei.
- **Geräte und Ausstattung:** vier Büros mit Lager, Ausstattung je Team nach Unternehmen, Einkaufsliste.
- **Hilfe:** Anleitung mit Bildern, „Was ist neu“, Tour je Rolle, Erklärungen an den Begriffen, „Rückgängig“ nach jedem Klick.
- Hell und dunkel, bedienbar am Handy und mit der Tastatur, axe ohne Befund. Gedruckt wird immer hell.

## Neu in dieser Sitzung

1. **Git-Historie bereinigt:** Ein Firmenname mit Personennamen ist in allen Commits durch den erfundenen Namen ersetzt, den der Prototyp heute nutzt. Alle Commits tragen statt der privaten Mailadresse die Noreply-Adresse von GitHub. Vorher wurde das Repo vollständig gesichert, danach geprüft und abgesichert gepusht. Wer das Repo schon geklont hat, sollte neu klonen, siehe `BERICHT.md`.
2. **Sitzungsprotokoll:** Das ältere lokale Protokoll mit Namen ist gelöscht.
3. **Mail an den Datenschutzbeauftragten:** Entwurf in [`docs/DATENSCHUTZ-PRUEFUNG.md`](docs/DATENSCHUTZ-PRUEFUNG.md), mit der Bitte um Prüfung von „Meine Daten“ und der Datenschutzinformation, den drei vorgeschlagenen Löschfristen und der Frage nach der Verantwortlichkeit.

Davor am selben Tag: Datensparsamkeit in den privaten Unterlagen, Seite „Meine Daten“ mit Auskunft, Pflichtschritt Datenschutzinformation, Verzeichnis der Verarbeitungstätigkeiten.

## Getestet

Lokal, nach der letzten Änderung am Code (in diesem Lauf hat sich am Code nichts geändert), alle grün: Logik 904, Formulare 202, Meine Daten 32 (neu), Fragebogen 138, Feedback 100, Stellen 74, Entwürfe 62, Anleitung 47, Filter 46, Geräte 44, Vertraulich 42, Rechte 35, Kalender 28, Entscheidungen 25, Checklisten 24, Chaos 19, Chaos Stellen 18, Austritt 16, Rollen 10, Schlank 10. Barrieren mit axe 86 von 86. Chrome, Firefox, WebKit, iPhone und Android 473 von 473.

### Live

Die Live-Seite nach dem letzten Push, jeder Browser einzeln (`browser.py` gegen die Live-Adresse). `index.html`, `js/app.js`, `js/daten.js`, `js/anleitung.js` und `css/style.css` sind live Byte für Byte die aus dem Repo.

| Browser | Live |
|---|---|
| WebKit (Technik von Safari) | 95 von 95 |
| iPhone (Nachbildung, WebKit) | 94 von 94 |
| Firefox | 94 von 95 |
| Chrome | 93 von 95 |
| Android (Nachbildung, Chrome) | 92 von 94 |

Rot sind live nur die Prüfungen „Konsole“ und „fremde Anfragen“. Sie kommen vom Schutzprogramm auf dem Testrechner, das in Chrome und Firefox eigene Skripte unter zufälligen Adressen einfügt. WebKit und die iPhone-Nachbildung laufen daran vorbei und zeigen die Seite ohne Befund.

Nicht geprüft: echte Handys und Safari auf einem Mac (iPhone und Android sind Nachbildungen im Browser), Vorlesehilfen und der Durchgang mit Menschen.

Die Logik-Tests laufen im Browser: [`tests/logik.test.html`](https://ristowjjacomo.github.io/S2S-Onboarding-Offboarding/tests/logik.test.html).

## Offen

- Die Mail an den Datenschutzbeauftragten ist vorbereitet, aber noch nicht verschickt.
- Die Texte zum Datenschutz sind ein Entwurf. Drei Fristen sind als Vorschlag markiert.
- Der Termin mit der Personalabteilung und einer Teamleitung steht aus.
- Vertraulichkeit und Rollen sind im Prototyp eine Ansicht und kein Schutz. In Kontor muss der Server filtern, siehe `docs/KONTOR-EINBAU.md`.
- Es wird nichts versendet. Zu- und Absagen, Fragebogen-Link, Datenschutzinformation und Erinnerungen sind angedeutet.
- Drei Entscheidungen für den Projektleiter stehen in `BERICHT.md`.

## Nächste Schritte

1. Die Mail aus `docs/DATENSCHUTZ-PRUEFUNG.md` verschicken.
2. Termin mit der Personalabteilung und einer Teamleitung, mit `docs/DEMO.md` als Ablauf, danach die Abnahme.
3. Gespräch mit dem Kontor-Entwickler über die Fragen in `BERICHT.md`, dann der Einbau in Stufen.

## Aufbau

```
index.html                   Rahmen der Seite
assets/                      Logo, Favicon und die Schrift Inter (fonts/)
css/style.css                Gestaltung, hell und dunkel über Farbvariablen, Druck-CSS
js/daten.js                  Beispieldaten, Listen, Checklisten, Mailvorlage, Erklärungen, das feste „Heute“
js/logik.js                  Datum, Feiertage, Fälligkeiten, Prüfregeln, Kalender, Rollen
js/regeln.js                 Beschäftigungsarten, Stunden, Urlaub, Prüfziffern, Fragebogen
js/speicher.js               die eine Stelle zum Lesen und Schreiben, tauschbar für Kontor
js/thema.js                  setzt das gemerkte Farbschema, bevor die Seite gezeichnet wird
js/app.js                    Oberfläche, Klicks, Seitenwechsel über die Adresse
js/anleitung.js              Text der Anleitung, Quelle für Seite und docs/ANLEITUNG.md
tests/logik.test.html        Tests für logik.js, regeln.js und speicher.js, läuft im Browser
tests/ablauf/                Ablauf-Tests (Python): Formulare, Fragebogen, Meine Daten, Stellen, Kalender, Checklisten, Anleitung, Chaos, Barrieren, alle Browser, Bilder
docs/ANLEITUNG.md            Anleitung für alle Rollen mit Bildern
docs/RECHERCHE.md            Phasen, Pflichten und Fristen mit Quellen
docs/MARKT.md                Marktvergleich, Datenkatalog, Abgleich mit dem Prototyp
docs/RECHTE.md               Rollen, Sichtbarkeit, Schutzstufen, Wege für den Fragebogen
docs/KONTOR-EINBAU.md        Was sich übernehmen lässt, woher die Daten kommen, Reihenfolge des Einbaus
docs/DURCHGANG.md            Durchgang durch alle Rollen: behoben und offen
docs/DEMO.md                 Drehbuch für eine Demo in 20 Minuten
docs/DATENSCHUTZ-PRUEFUNG.md Mail an den Datenschutzbeauftragten mit der Bitte um Prüfung
docs/screenshots/            Bilder aller Seiten, hell und dunkel
docs/screenshots/index.html  Galerie zum Durchblättern
docs/screenshots/vorher/     Stand vor der neuen Gestaltung
```

Kein Build-Schritt und keine Abhängigkeiten. Die Tests in `tests/ablauf/` brauchen Python und Chrome, `browser.py` zusätzlich Playwright. `barrieren.py` dazu axe. Die Seite selbst braucht nichts davon.

## Verlauf

- **04.12.2026, 10:20 Uhr:** Git-Historie bereinigt (Firmenname, Mailadresse), älteres Sitzungsprotokoll gelöscht, Mail an den Datenschutzbeauftragten vorbereitet.
- **04.12.2026, 09:44 Uhr:** Lauf „Datensparsamkeit und Transparenz“: Unterlagen nur noch mit Rollen, Regel 8, Seite „Meine Daten“ mit Auskunft, Pflichtschritt Datenschutzinformation, Verzeichnis der Verarbeitungstätigkeiten.
- **03.12.2026, 23:50 Uhr:** Lauf „Vertraulichkeit, Filter und Feinschliff“: vertrauliche Vorgänge, Personen filtern, Tour je Rolle, Woche am Handy als Liste, Ausstattung nach Unternehmen, sieben alte und fünf neue Befunde behoben, Was ist neu, Demo-Drehbuch, alle Bilder neu.
- **03.12.2026, 20:30 Uhr:** Lauf „Feedback vom Kontor-Entwickler“ abgeschlossen: Punkte 1 bis 11 und 14 bis 22, darunter Stellen und Bewerbungen, Anmeldung und Rechte, Standorte, Ausstattung je Team, Kalender als Herzstück, Checklisten nach Phasen, Anleitung, Test auf Barrieren, neuer Durchgang.
- **03.12.2026, 10:57 Uhr:** Stammdatenblatt je Rolle: IT ohne Probezeit, Urlaub und privaten Kontakt, Teamleitung ohne privaten Kontakt, Schalter für die IT.
- **03.12.2026, 09:51 Uhr:** Vier Entscheidungen zur Sicht der Rollen umgesetzt, Live-Test in allen fünf Browsern nachgeholt.
- **03.12.2026, 09:15 Uhr:** Großer Lauf abgeschlossen, Etappen 4 bis 10: Entwürfe, Marktrecherche, S2S-Look, Rechte und Kontor-Dokumente, Durchgang mit Testpersonen, alle Browser, neue Bilder.
- **02.12.2026, 22:55 Uhr:** Großer Lauf „Von vorne bis hinten“, Etappen 1 bis 3: Ausrichtung und freie Reihenfolge, Beschäftigungsarten mit Arbeitszeit und Urlaub, Fragebogen der neuen Person.
- **02.12.2026, 21:10 Uhr:** Großer Lauf „Fertiges Produkt“. Neue Gestaltung, Kalender, Druckansicht, Rollen, Versand, Arbeitserlaubnis, Willkommensmail, Vertragsstatus, „Jedes Jahr“, Erklärungen, Tests in fünf Browsern.
- **02.12.2026, 19:15 Uhr:** Fachliche Tiefe. Recherche mit Quellen, erweiterte Checklisten, Phasen, Pflicht-Markierung, Fristen aus dem Gesetz, erfundene Unternehmensnamen.
- **02.12.2026, 18:40 Uhr:** Qualitätslauf. Eingaben geprüft, Feiertage und Werktage, Rückfragen mit Zusammenfassung, Schrift lokal, Tests für die Logik.
- **02.12.2026, 18:00 Uhr:** Geräte bearbeiten und löschen, Zeitplan und Geräteliste verknüpft, alle Abläufe auf der Live-Seite geprüft.
- **02.12.2026, 17:00 Uhr:** Feinschliff. Logo und Farben, neue Startseite, Tour, Rückgängig, einfache Sprache, Tastatur und Handy.
- **02.12.2026, 16:20 Uhr:** Erster Stand. Repo angelegt, Prototyp neu gebaut, getestet und über GitHub Pages veröffentlicht.
