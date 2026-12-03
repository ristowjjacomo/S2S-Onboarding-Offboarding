# Kontor Personal · Klick-Prototyp für Eintritt, Austritt und Wechsel

**Bericht vom 03.12.2026, 20:30 Uhr**

**Live-Seite:** https://ristowjjacomo.github.io/S2S-Onboarding-Offboarding/
**Anleitung:** https://ristowjjacomo.github.io/S2S-Onboarding-Offboarding/#/anleitung
**Galerie mit allen Seiten:** https://ristowjjacomo.github.io/S2S-Onboarding-Offboarding/docs/screenshots/

Der Prototyp zeigt, wie die Personalabteilung in Kontor Stellen ausschreibt, Eintritte, Austritte und Wechsel anlegt, den Zeitplan sieht und jederzeit weiß, was erledigt ist. Er läuft ohne Server, direkt im Browser. Alle Namen, Mailadressen und Seriennummern sind erfunden.

Der ausführliche Bericht zum letzten Lauf steht in [`BERICHT.md`](BERICHT.md), mit allen eigenen Entscheidungen, den Fragen an die Personalabteilung und an den Kontor-Entwickler. Die Anleitung für alle Rollen steht in [`docs/ANLEITUNG.md`](docs/ANLEITUNG.md) und im Prototyp hinter dem Fragezeichen. Für den Einbau in Kontor gibt es [`docs/RECHTE.md`](docs/RECHTE.md), [`docs/KONTOR-EINBAU.md`](docs/KONTOR-EINBAU.md) und den Marktvergleich [`docs/MARKT.md`](docs/MARKT.md). Was der Durchgang gefunden hat, steht in [`docs/DURCHGANG.md`](docs/DURCHGANG.md). Was beim Eintritt, Austritt und Wechsel üblich und vorgeschrieben ist, steht mit Quellen in [`docs/RECHERCHE.md`](docs/RECHERCHE.md). Das ist keine Rechtsberatung, die Personalabteilung prüft es.

![Übersicht mit Aufgaben, Kalender und wer kommt, geht und wechselt](docs/screenshots/01-uebersicht-hell.png)

## Aktueller Stand

Alle Punkte aus dem Feedback des Kontor-Entwicklers sind umgesetzt (1 bis 11 und 14 bis 22; 12 und 13 kamen nie an). Der Prototyp ist bereit für den Durchgang mit der Personalabteilung.

- **Anmeldung und Rollen:** Demo-Anmeldung „Mit Microsoft“. Personal, Geschäftsführung, Admin je Unternehmen, IT, Hardware, Lohn, Teamleitung, Mitarbeitende und die neue Person sehen je nur, was sie brauchen.
- **Übersicht:** links deine Aufgaben, in der Mitte der Kalender (Woche oder Monat, Schalter je Art), rechts wer kommt, geht und wechselt und die offenen Stellen. Am Handy die Aufgaben zuerst.
- **Stellen und Bewerbungen:** Ausschreibung mit (m/w/d) und Wortprüfung, Bewerbungen in Stufen, Einschätzung mit Begründung, Gespräche mit „Zeit vorschlagen“, Zusage führt zum Eintritt, Absage mit Löschfrist.
- **Vorgänge und Zeitplan:** Schritte nach Phasen, Phasen-Karten als Filter, Pflicht-Markierung mit Grund und Quelle, Entwürfe in derselben Liste.
- **Formulare:** Eintritt, Austritt, Wechsel und Stelle in freier Reihenfolge, eigene Datumsauswahl, „Prüfen“ in einer Zeile mit Fehlendem direkt zum Ausfüllen.
- **Beschäftigungsarten:** Vollzeit, Teilzeit, Werkstudent, Azubi mit Berufsschule, Praktikum, Schülerpraktikum, Minijob, Freelancer und EOR.
- **Fragebogen:** Die neue Person trägt ihre Angaben selbst ein, Personal prüft und gibt frei. Geschützte Angaben stehen verdeckt da.
- **Geräte:** vier Büros mit Lager, Ausstattung je Team, Reservieren beim Anlegen, Einkaufsliste, Übersicht nach Büro und Typ.
- **Checklisten:** erst die Phase oder das Team wählen, dann einstellen.
- **Hilfe:** Anleitung mit Bildern (druckbar), kurze Tour, Erklärungen an den Begriffen, „Rückgängig“ nach jedem Klick.
- Hell und dunkel, bedienbar am Handy und mit der Tastatur, axe ohne Befund.

## Neu in dieser Sitzung

1. **Kalender als Herzstück der Übersicht** (Punkt 17): drei Spalten, Schalter je Art, Woche als Zeitraster, „Zeit vorschlagen“.
2. **Checklisten erst auswählen, dann einstellen** (Punkt 22): Karten je Phase und je Team, Wahl im Link.
3. **Anleitung** (Punkt 21): neue Seite und `docs/ANLEITUNG.md` aus einer Quelle, mit Bildern hell und dunkel.
4. **Qualität** (Punkt 11): neuer Test auf Barrieren mit axe, Chaos-Test für Stellen, neuer Durchgang durch alle Rollen. Dabei behoben: Die IT sah im Kalender fremde Schritte, die Teamleitung sah Mailadressen von Bewerbungen, zwei Tabs konnten bei der Zusage mit altem Stand rechnen.
5. Vorher im selben Lauf: Stellen und Bewerbungen, Entwürfe in den Vorgängen, Geräte erst eingrenzen, schlank für Personal, Standorte, Anmeldung und Rechte, Ausstattung je Team, Prüfen kurz und direkt, Zeitplan nach Phasen, Datumsauswahl, Arbeitszeit und Berufsschule, Schülerpraktikum, Ausbildung ohne vorgetäuschte Automatik.

### Feedback Kontor-Entwickler: so umgesetzt

Die Tabelle mit jedem Punkt steht in [`BERICHT.md`](BERICHT.md#feedback-kontor-entwickler-so-umgesetzt).

## Getestet

Lokal, nach der letzten Änderung am Code: Logik 881 von 881, Formulare 586 von 586, Fragebogen 279 von 279, Entwürfe 62, Austritt 16, Rollen 10, Rechte 35, Feedback 100, Geräte 44, Stellen 74, Schlank 10, Kalender 28, Checklisten 24, Anleitung 43, Chaos 19, Chaos Stellen 18, alle grün. Barrieren mit axe 86 von 86. Chrome, Firefox, WebKit, iPhone und Android 473 von 473.

### Live

Die Live-Seite nach dem letzten Push, jeder Browser einzeln (`browser.py` gegen die Live-Adresse). Die `index.html` live ist Byte für Byte die aus dem Repo.

| Browser | Live |
|---|---|
| WebKit (Technik von Safari) | 95 von 95 |
| iPhone (Nachbildung, WebKit) | 94 von 94 |
| Firefox | 94 von 95 |
| Chrome | 93 von 95 |
| Android (Nachbildung, Chrome) | 92 von 94 |

Rot sind live nur die Prüfungen „Konsole“ und „fremde Anfragen“. Sie kommen vom Schutzprogramm auf dem Testrechner, das in Chrome und Firefox eigene Skripte unter zufälligen Adressen einfügt. WebKit und die iPhone-Nachbildung laufen daran vorbei und zeigen die Seite unverändert und ohne Befund.

Nicht geprüft: echte Handys und Safari auf einem Mac (iPhone und Android sind Nachbildungen im Browser), Vorlesehilfen und der Durchgang mit Menschen.

Die Logik-Tests laufen im Browser: [`tests/logik.test.html`](https://ristowjjacomo.github.io/S2S-Onboarding-Offboarding/tests/logik.test.html).

## Offen

- Sieben Befunde aus dem Durchgang, siehe `docs/DURCHGANG.md`. Für drei davon gibt es Entscheidungen in `BERICHT.md`.
- Der Durchgang mit der Personalabteilung steht aus.
- Rollen und Anmeldung sind eine Ansicht und kein Schutz. In Kontor regeln das Entra und der Server.
- Es wird nichts versendet. Zu- und Absagen, Fragebogen-Link und Erinnerungen sind angedeutet.
- Wo Vorgänge, Stellen und Verlauf in Kontor liegen, ist offen. Siehe `docs/KONTOR-EINBAU.md`, Kapitel 4.

## Nächste Schritte

1. Die vier Entscheidungen in `BERICHT.md` treffen.
2. Durchgang mit der Personalabteilung und einer Teamleitung, mit der Anleitung als Leitfaden, danach die Abnahme.
3. Gespräch mit dem Kontor-Entwickler über die Fragen in `BERICHT.md` und `docs/KONTOR-EINBAU.md`, dann der Einbau in Stufen.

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
tests/ablauf/                Ablauf-Tests (Python): Formulare, Fragebogen, Stellen, Kalender, Checklisten, Anleitung, Chaos, Barrieren, alle Browser, Bilder
docs/ANLEITUNG.md            Anleitung für alle Rollen mit Bildern
docs/RECHERCHE.md            Phasen, Pflichten und Fristen mit Quellen
docs/MARKT.md                Marktvergleich, Datenkatalog, Abgleich mit dem Prototyp
docs/RECHTE.md               Rollen, Sichtbarkeit, Schutzstufen, Wege für den Fragebogen
docs/KONTOR-EINBAU.md        Was sich übernehmen lässt, woher die Daten kommen, Reihenfolge des Einbaus
docs/DURCHGANG.md            Durchgang durch alle Rollen: behoben und offen
docs/screenshots/            Bilder aller Seiten, hell und dunkel
docs/screenshots/index.html  Galerie zum Durchblättern
docs/screenshots/vorher/     Stand vor der neuen Gestaltung
```

Kein Build-Schritt und keine Abhängigkeiten. Die Tests in `tests/ablauf/` brauchen Python und Chrome, `browser.py` zusätzlich Playwright. `barrieren.py` dazu axe. Die Seite selbst braucht nichts davon.

## Verlauf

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
