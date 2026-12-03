# Kontor Personal · Klick-Prototyp für Eintritt, Austritt und Wechsel

**Bericht vom 03.12.2026, 10:57 Uhr**

**Live-Seite:** https://ristowjjacomo.github.io/S2S-Onboarding-Offboarding/
**Galerie mit allen Seiten:** https://ristowjjacomo.github.io/S2S-Onboarding-Offboarding/docs/screenshots/

Der Prototyp zeigt, wie die Personalabteilung in Kontor Eintritte, Austritte und Wechsel anlegt, den Zeitplan sieht und jederzeit weiß, was erledigt ist. Er läuft ohne Server, direkt im Browser. Alle Namen, Mailadressen und Seriennummern sind erfunden.

Der ausführliche Bericht zum letzten Lauf steht in [`BERICHT.md`](BERICHT.md), mit allen eigenen Entscheidungen und den Fragen an den Projektleiter. Für den Einbau in Kontor gibt es [`docs/RECHTE.md`](docs/RECHTE.md), [`docs/KONTOR-EINBAU.md`](docs/KONTOR-EINBAU.md) und den Marktvergleich [`docs/MARKT.md`](docs/MARKT.md). Was die Testpersonen gefunden haben, steht in [`docs/DURCHGANG.md`](docs/DURCHGANG.md). Was beim Eintritt, Austritt und Wechsel üblich und vorgeschrieben ist, steht mit Quellen in [`docs/RECHERCHE.md`](docs/RECHERCHE.md). Das ist keine Rechtsberatung, die Personalabteilung prüft es.

![Übersicht im hellen Design](docs/screenshots/01-uebersicht-hell.png)

## Aktueller Stand

Der große Lauf „Von vorne bis hinten“ ist abgeschlossen, alle zehn Etappen sind fertig und gepusht. Der Prototyp ist bereit für den Durchgang mit der Personalabteilung. Bilder und Galerie zeigen den aktuellen Stand.

- **Übersicht:** Begrüßung, die eine Sache, die heute ansteht, und alle laufenden Vorgänge als Karten mit Avatar, Phase und Fortschritt.
- **Vorgänge und Zeitplan:** Schritte nach Phasen, erledigte Phasen eingeklappt, Filter nach Zuständigkeit und „Nur Pflichtschritte“, Pflicht-Markierung mit Grund und Quelle, Fristen aus dem Gesetz.
- **Kalender:** Monat und Woche mit allen Fälligkeiten, ersten und letzten Tagen und den Feiertagen aller deutschen Standorte.
- **Formulare:** Neuer Eintritt, Austritt melden, Wechsel melden. Die Reihenfolge ist frei, jede Eingabe wird gespeichert und geprüft, vor dem Anlegen kommt eine Rückfrage.
- **Entwürfe:** Angefangene Formulare liegen auf einer eigenen Seite. „Weitermachen“ führt genau in den Schritt, in dem du aufgehört hast.
- **Beschäftigungsarten:** Vollzeit, Teilzeit, Werkstudent, Azubi, Praktikum, Minijob, Freelancer und EOR, mit Stunden, Arbeitstagen und Urlaubsrechnung.
- **Fragebogen:** Die neue Person trägt Anschrift, Steuer, Versicherung und Bank selbst ein. Personal prüft, gibt mit einem Satz zur Korrektur zurück oder gibt frei. Geschützte Angaben stehen verdeckt da.
- **Rollen:** Umschalter „Ansicht als“ für Personal, IT, Hardware, Lohn und Buchhaltung, Teamleitung und die neue Person. IT, Hardware und Lohn sehen nur Vorgänge mit eigenem Schritt und darin nur eigene Schritte und die, auf die sie warten. Der Umschalter existiert nur im Prototyp.
- **Geräte:** Liste mit dem Weg eines Geräts, verknüpft mit den Zeitplänen, auch beim Versand nach Hause.
- **Jedes Jahr:** Arbeitsschutz, Augenuntersuchung, Immatrikulation und Arbeitsplan mit Fälligkeit je Person.
- **Hilfe:** kurze Tour, Erklärungen direkt an den Begriffen, „Rückgängig“ nach jedem Klick.
- **Drucken:** Jeder Zeitplan lässt sich drucken oder als PDF speichern.
- Hell und dunkel, bedienbar am Handy und mit der Tastatur.

## Neu in dieser Sitzung

Auf dem Stammdatenblatt sieht die IT weder Probezeit und Urlaub noch private Kontaktdaten, die Teamleitung keine privaten Kontaktdaten. Ein Schalter in `js/app.js` (`IT_KONTAKT_ZEIGEN`) blendet die Kontaktdaten für die IT mit einer Zeile wieder ein.

Vorher am selben Tag umgesetzt:

1. IT, Hardware und Lohn sehen im Zeitplan, auf der Übersicht und im Kalender nur eigene Schritte und die, auf die sie warten.
2. Für Lohn sind Anschrift und Notfallkontakt verdeckt und einzeln aufdeckbar.
3. Ändern sich bei einem Wechsel Stunden oder Beschäftigungsart, bekommt Lohn den Schritt „Abrechnung anpassen“ und sieht den Wechsel.
4. Beim Wechsel in ein anderes Team weist nur die neue Teamleitung in die neuen Aufgaben ein.

Der Live-Test in Firefox, WebKit, iPhone und Android ist nachgeholt. Einzelheiten stehen in [`BERICHT.md`](BERICHT.md).

## Was die Recherche ergeben hat

- Gehalt und Arbeitszeit müssen am ersten Arbeitstag schriftlich vorliegen. Seit 2025 reicht dafür eine Datei per Mail.
- Befristung und Kündigung gelten nur auf Papier mit Unterschrift.
- Anmeldung und Abmeldung bei der Krankenkasse haben je 6 Wochen Frist.
- Die Einweisung in den Arbeitsschutz ist vor Aufnahme der Arbeit Pflicht, auch für zuhause.
- Werkstudenten brauchen zu jedem Semester eine neue Immatrikulationsbescheinigung.
- Eine Datenschutzbehörde rät davon ab, dass andere das Postfach nach dem Austritt weiter lesen. Dazu gibt es eine Entscheidung in `BERICHT.md`.

Die Recherche ist nicht juristisch geprüft.

## Getestet

Lokal, nach der letzten Änderung am Code:

| Prüfung | Ergebnis |
|---|---|
| Logik-Tests | 640 von 640 |
| Formulare, vier Breiten (`tests/ablauf/formulare.py`) | 586 von 586 |
| Fragebogen, vier Breiten (`tests/ablauf/fragebogen.py`) | 266 von 266 |
| Entwürfe (`tests/ablauf/entwuerfe.py`) | 41 von 41 |
| Austritt (`tests/ablauf/austritt.py`) | 16 von 16 |
| Rollen (`tests/ablauf/rollen.py`) | 10 von 10 |
| Chaos, 250 Aktionen je Rolle (`tests/ablauf/chaos.py`) | 19 von 19 |
| Chrome, Firefox, WebKit, iPhone, Android (`tests/ablauf/browser.py`) | 433 von 433 |

Live-Seite nach dem Push der vier Entscheidungen, jeder Browser einzeln. Nach der letzten Änderung am Stammdatenblatt live geprüft: Rollen-Test in Chrome 9 von 10 (rot nur die Konsole, Schutzprogramm), WebKit 87 von 87.

| Browser | Live | Lokal |
|---|---|---|
| Firefox | 86 von 87 | 87 von 87 |
| WebKit (Technik von Safari) | 87 von 87 | 87 von 87 |
| iPhone (Nachbildung, WebKit) | 86 von 86 | 86 von 86 |
| Android (Nachbildung, Chrome) | 84 von 86 | 86 von 86 |
| Chrome | 85 von 87 | 87 von 87 |

Die roten Zeilen live sind immer dieselben zwei Prüfungen (Konsole, fremde Anfragen). Sie kommen vom Schutzprogramm auf dem Testrechner, das in Chrome und Firefox eigene Skripte einfügt. WebKit und die iPhone-Nachbildung zeigen die Seite unverändert.

Nicht geprüft: echte Handys und Safari auf einem Mac (iPhone und Android sind Nachbildungen im Browser), Vorlesehilfen, und der Durchgang mit Menschen.

Die Logik-Tests laufen im Browser: [`tests/logik.test.html`](https://ristowjjacomo.github.io/S2S-Onboarding-Offboarding/tests/logik.test.html).

## Offen

- Sechs Befunde aus dem Durchgang, siehe `docs/DURCHGANG.md`. Sie werden nach dem Durchgang mit der Personalabteilung angegangen.
- Der Durchgang mit der Personalabteilung steht aus.
- Rollen sind eine Ansicht und kein Schutz. In Kontor regelt das die Anmeldung.
- Die Angaben aus dem Fragebogen liegen im Prototyp im Browser. In Kontor gehören sie nach Kenjo.
- Willkommensmail, Fragebogen-Link und Erinnerungen sind nur angedeutet, es wird nichts versendet.
- Wo Vorgänge, Checklisten und Verlauf in Kontor liegen, ist offen. Siehe `docs/KONTOR-EINBAU.md`, Kapitel 4.

## Nächste Schritte

1. Durchgang mit der Personalabteilung am Prototyp, danach die Abnahme.
2. Die offene Frage zu Hardware in `BERICHT.md` beantworten.
3. Gespräch mit dem Kontor-Entwickler über `docs/KONTOR-EINBAU.md`, dann der Einbau in Stufen.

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
tests/logik.test.html        Tests für logik.js, regeln.js und speicher.js, läuft im Browser
tests/ablauf/                Ablauf-Tests (Python): Formulare, Fragebogen, Entwürfe, Austritt, Chaos, alle Browser, Bilder
docs/RECHERCHE.md            Phasen, Pflichten und Fristen mit Quellen
docs/MARKT.md                Marktvergleich, Datenkatalog, Abgleich mit dem Prototyp
docs/RECHTE.md               Rollen, Sichtbarkeit, Schutzstufen, Wege für den Fragebogen
docs/KONTOR-EINBAU.md        Was sich übernehmen lässt, woher die Daten kommen, Reihenfolge des Einbaus
docs/DURCHGANG.md            Befunde der Testpersonen: behoben und offen
docs/screenshots/            Bilder aller Seiten, hell und dunkel
docs/screenshots/index.html  Galerie zum Durchblättern
docs/screenshots/vorher/     Stand vor der neuen Gestaltung
```

Kein Build-Schritt und keine Abhängigkeiten. Die Tests in `tests/ablauf/` brauchen Python und Chrome, `browser.py` zusätzlich Playwright. Die Seite selbst braucht nichts davon.

## Verlauf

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
