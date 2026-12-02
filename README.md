# Kontor Personal · Klick-Prototyp für Eintritt, Austritt und Wechsel

**Bericht vom 02.12.2026, 22:55 Uhr**

**Live-Seite:** https://ristowjjacomo.github.io/S2S-Onboarding-Offboarding/
**Galerie mit allen Seiten:** https://ristowjjacomo.github.io/S2S-Onboarding-Offboarding/docs/screenshots/

Der Prototyp zeigt, wie die Personalabteilung in Kontor Eintritte, Austritte und Wechsel anlegt, den Zeitplan sieht und jederzeit weiß, was erledigt ist. Er läuft ohne Server, direkt im Browser. Alle Namen, Mailadressen und Seriennummern sind erfunden.

Der ausführliche Bericht zum letzten Lauf steht in [`BERICHT.md`](BERICHT.md), mit allen eigenen Entscheidungen und den Fragen an den Projektleiter. Was beim Eintritt, Austritt und Wechsel üblich und vorgeschrieben ist, steht mit Quellen in [`docs/RECHERCHE.md`](docs/RECHERCHE.md). Das ist keine Rechtsberatung, die Personalabteilung prüft es.

![Übersicht im hellen Design](docs/screenshots/01-uebersicht-hell.png)

## Aktueller Stand

Der große Lauf „Von vorne bis hinten“ läuft. Drei von zehn Etappen sind fertig und gepusht, der Rest folgt. Die Bilder in diesem Bericht und in der Galerie zeigen noch den Stand davor.

- **Übersicht:** Begrüßung, die eine Sache, die heute ansteht, und alle laufenden Vorgänge als Karten mit Avatar, Phase und Fortschritt.
- **Vorgänge und Zeitplan:** Schritte nach Phasen, erledigte Phasen eingeklappt, Filter nach Zuständigkeit und „Nur Pflichtschritte“, Pflicht-Markierung mit Grund und Quelle, Fristen aus dem Gesetz.
- **Kalender:** Monat und Woche mit allen Fälligkeiten, ersten und letzten Tagen.
- **Formulare:** Neuer Eintritt, Austritt melden, Wechsel melden. Die Reihenfolge ist frei, jede Eingabe wird gespeichert und geprüft, vor dem Anlegen kommt eine Rückfrage.
- **Beschäftigungsarten:** Vollzeit, Teilzeit, Werkstudent, Azubi, Praktikum, Minijob, Freelancer und EOR, mit Stunden, Arbeitstagen und Urlaubsrechnung.
- **Fragebogen:** Die neue Person trägt Anschrift, Steuer, Versicherung und Bank selbst ein. Personal prüft und gibt frei. Geschützte Angaben stehen verdeckt da.
- **Rollen:** Umschalter „Ansicht als“ für Personal, IT, Hardware, Lohn und Buchhaltung, Teamleitung und die neue Person. Er existiert nur im Prototyp.
- **Geräte:** Liste mit dem Weg eines Geräts, verknüpft mit den Zeitplänen, auch beim Versand nach Hause.
- **Jedes Jahr:** Arbeitsschutz, Augenuntersuchung, Immatrikulation und Arbeitsplan mit Fälligkeit je Person.
- **Hilfe:** kurze Tour, Erklärungen direkt an den Begriffen, „Rückgängig“ nach jedem Klick.
- **Drucken:** Jeder Zeitplan lässt sich drucken oder als PDF speichern.
- Hell und dunkel, bedienbar am Handy und mit der Tastatur.

## Neu in dieser Sitzung

Zwischenstand des großen Laufs, Etappen 1 bis 3 von 10:

1. **Sichtbare Mängel:** Felder einer Zeile stehen auf gleicher Höhe, Erklärungen öffnen als kleines Fenster, Inter gilt überall. Alle Formulare lassen sich in freier Reihenfolge ausfüllen, nur das Anlegen ist gesperrt, solange etwas fehlt.
2. **Beschäftigungsarten und Arbeitszeit:** acht Arten, neuer Schritt „Arbeitszeit“, Urlaub anteilig nach Arbeitstagen, Azubis und Jugendarbeitsschutz, Wechsel der Art und der Stunden, Seite „Einstellungen“. Die Regeln liegen in `js/regeln.js`.
3. **Fragebogen:** neue Ansicht „Neue Person (Fragebogen)“, Prüfziffern für Steuer-ID, Sozialversicherungsnummer und IBAN, Speicherort an jedem Feld, Prüfen und Freigeben im Stammdatenblatt, verdeckte Anzeige mit Vermerk im Verlauf.

Einzelheiten, eigene Entscheidungen und offene Fragen stehen in [`BERICHT.md`](BERICHT.md).

## Was die Recherche ergeben hat

- Gehalt und Arbeitszeit müssen am ersten Arbeitstag schriftlich vorliegen. Seit 2025 reicht dafür eine Datei per Mail.
- Befristung und Kündigung gelten nur auf Papier mit Unterschrift.
- Anmeldung und Abmeldung bei der Krankenkasse haben je 6 Wochen Frist.
- Die Einweisung in den Arbeitsschutz ist vor Aufnahme der Arbeit Pflicht, auch für zuhause.
- Werkstudenten brauchen zu jedem Semester eine neue Immatrikulationsbescheinigung.
- Eine Datenschutzbehörde rät davon ab, dass andere das Postfach nach dem Austritt weiter lesen. Dazu gibt es eine Entscheidung in `BERICHT.md`.

Die Recherche ist nicht juristisch geprüft.

## Getestet

Stand dieses Zwischenberichts, lokal in Chrome bei 360, 768, 1024 und 1440 Pixel:

| Prüfung | Ergebnis |
|---|---|
| Logik-Tests | 597 von 597 |
| Formulare (`tests/ablauf/formulare.py`) | 586 von 586 |
| Fragebogen (`tests/ablauf/fragebogen.py`) | 264 von 264 |

Noch nicht wiederholt nach diesen Änderungen: die Prüfung der Live-Seite, Firefox, WebKit, iPhone und Android, axe-core. Das folgt in Etappe 9. Im vorigen Lauf waren diese Prüfungen grün, bis auf den Punkt „Keine fremden Anfragen“ live in Chrome und Firefox: Dort fügt ein Schutzprogramm auf dem Testrechner ein eigenes Skript ein, WebKit zeigte die Seite ohne fremde Anfragen.

Die Logik-Tests laufen im Browser: [`tests/logik.test.html`](https://ristowjjacomo.github.io/S2S-Onboarding-Offboarding/tests/logik.test.html).

## Offen

- Etappen 4 bis 10: Entwürfe, Marktrecherche, Gestaltung im S2S-Look, Rechte und Kontor-Dokumente, Durchgang mit Testpersonen, alle Browser, Abschlussbericht.
- Bilder und Galerie zeigen noch den Stand vor diesem Lauf.
- Rollen sind eine Ansicht und kein Schutz. In Kontor regelt das die Anmeldung.
- Die Angaben aus dem Fragebogen liegen im Prototyp im Browser. In Kontor gehören sie nach Kenjo.
- Willkommensmail, Fragebogen-Link und Erinnerungen sind nur angedeutet, es wird nichts versendet.
- Der Kalender zeigt Feiertage nur für Bayern.

## Nächste Schritte

1. Den großen Lauf mit Etappe 4 fortsetzen.
2. Die drei Entscheidungen in `BERICHT.md` treffen.
3. Nach Etappe 10: Abnahme mit der Personalabteilung, danach der Einbau in Kontor.

## Aufbau

```
index.html                   Rahmen der Seite
assets/                      Logo, Favicon und die Schrift Inter (fonts/)
css/style.css                Gestaltung, hell und dunkel über Farbvariablen, Druck-CSS
js/daten.js                  Beispieldaten, Listen, Checklisten, Mailvorlage, Erklärungen, das feste „Heute“
js/logik.js                  Datum, Feiertage, Fälligkeiten, Prüfregeln, Kalender, Rollen
js/regeln.js                 Beschäftigungsarten, Stunden, Urlaub, Prüfziffern, Fragebogen
js/thema.js                  setzt das gemerkte Farbschema, bevor die Seite gezeichnet wird
js/app.js                    Oberfläche, Klicks, Seitenwechsel über die Adresse
tests/logik.test.html        Tests für logik.js und regeln.js, läuft im Browser
tests/ablauf/                Ablauf-Tests für Formulare und Fragebogen (Python, steuert Chrome)
docs/RECHERCHE.md            Phasen, Pflichten und Fristen mit Quellen
docs/screenshots/            Bilder aller Seiten, hell und dunkel
docs/screenshots/index.html  Galerie zum Durchblättern
docs/screenshots/vorher/     Stand vor der neuen Gestaltung
```

Kein Build-Schritt und keine Abhängigkeiten.

## Verlauf

- **02.12.2026, 22:55 Uhr:** Großer Lauf „Von vorne bis hinten“, Etappen 1 bis 3: Ausrichtung und freie Reihenfolge, Beschäftigungsarten mit Arbeitszeit und Urlaub, Fragebogen der neuen Person.
- **02.12.2026, 21:10 Uhr:** Großer Lauf „Fertiges Produkt“. Neue Gestaltung, Kalender, Druckansicht, Rollen, Versand, Arbeitserlaubnis, Willkommensmail, Vertragsstatus, „Jedes Jahr“, Erklärungen, Tests in fünf Browsern.
- **02.12.2026, 19:15 Uhr:** Fachliche Tiefe. Recherche mit Quellen, erweiterte Checklisten, Phasen, Pflicht-Markierung, Fristen aus dem Gesetz, erfundene Unternehmensnamen.
- **02.12.2026, 18:40 Uhr:** Qualitätslauf. Eingaben geprüft, Feiertage und Werktage, Rückfragen mit Zusammenfassung, Schrift lokal, Tests für die Logik.
- **02.12.2026, 18:00 Uhr:** Geräte bearbeiten und löschen, Zeitplan und Geräteliste verknüpft, alle Abläufe auf der Live-Seite geprüft.
- **02.12.2026, 17:00 Uhr:** Feinschliff. Logo und Farben, neue Startseite, Tour, Rückgängig, einfache Sprache, Tastatur und Handy.
- **02.12.2026, 16:20 Uhr:** Erster Stand. Repo angelegt, Prototyp neu gebaut, getestet und über GitHub Pages veröffentlicht.
