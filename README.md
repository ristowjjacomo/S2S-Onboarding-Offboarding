# Kontor Personal · Klick-Prototyp für Eintritt, Austritt und Wechsel

**Bericht vom 03.12.2026, 09:15 Uhr**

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
- **Rollen:** Umschalter „Ansicht als“ für Personal, IT, Hardware, Lohn und Buchhaltung, Teamleitung und die neue Person. IT, Hardware und Lohn sehen nur Vorgänge mit eigenem Schritt. Der Umschalter existiert nur im Prototyp.
- **Geräte:** Liste mit dem Weg eines Geräts, verknüpft mit den Zeitplänen, auch beim Versand nach Hause.
- **Jedes Jahr:** Arbeitsschutz, Augenuntersuchung, Immatrikulation und Arbeitsplan mit Fälligkeit je Person.
- **Hilfe:** kurze Tour, Erklärungen direkt an den Begriffen, „Rückgängig“ nach jedem Klick.
- **Drucken:** Jeder Zeitplan lässt sich drucken oder als PDF speichern.
- Hell und dunkel, bedienbar am Handy und mit der Tastatur.

## Neu in dieser Sitzung

Etappen 4 bis 10 des großen Laufs:

1. **Entwürfe:** eigene Seite, mehrere Entwürfe, Weitermachen an genau der Stelle.
2. **Marktrecherche:** sieben Produkte im Vergleich, Datenkatalog, Abgleich mit dem Prototyp in `docs/MARKT.md`.
3. **Gestaltung im S2S-Look:** Farben aus dem Logo, kühles Grau, weiße Seitenleiste, hell und dunkel.
4. **Rechte und Kontor:** `docs/RECHTE.md`, `docs/KONTOR-EINBAU.md`, eine tauschbare Speicher-Schicht in `js/speicher.js`, Sichtregel für IT, Hardware und Lohn, Feiertage je Standort.
5. **Durchgang mit Testpersonen:** vier KI-Testpersonen, 60 Befunde, 24 behoben. Darunter: Die Vorschau beim Austritt stimmte nicht mit dem Zeitplan überein, und Lohn und Teamleitung konnten Geräte ausgeben.
6. **Fehlerfreiheit:** alle Tests im Repo, fünf Browser mit Kontrastprüfung, Chaos-Durchgang, 37 Seiten neu aufgenommen.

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

Lokal, nach der letzten Änderung am Code:

| Prüfung | Ergebnis |
|---|---|
| Logik-Tests | 620 von 620 |
| Formulare, vier Breiten (`tests/ablauf/formulare.py`) | 586 von 586 |
| Fragebogen, vier Breiten (`tests/ablauf/fragebogen.py`) | 266 von 266 |
| Entwürfe (`tests/ablauf/entwuerfe.py`) | 41 von 41 |
| Austritt (`tests/ablauf/austritt.py`) | 16 von 16 |
| Chaos, 250 Aktionen je Rolle (`tests/ablauf/chaos.py`) | 19 von 19 |
| Chrome, Firefox, WebKit, iPhone, Android (`tests/ablauf/browser.py`) | 432 von 433, nach Korrektur einer Testannahme WebKit allein 87 von 87 |

Live-Seite nach dem letzten Push: Die Hauptdateien sind Byte für Byte gleich mit dem Repo. Chrome live 85 von 87, die zwei roten Zeilen (Konsole, fremde Anfragen) kommen vom Schutzprogramm auf dem Testrechner, das in Chrome eigene Skripte einfügt. Firefox, WebKit, iPhone und Android wurden live nicht geprüft, weil dem Testrechner der Arbeitsspeicher ausging und der Lauf abbrach. Lokal sind alle fünf Browser grün.

Nicht geprüft: echte Handys und Safari auf einem Mac (iPhone und Android sind Nachbildungen im Browser), Vorlesehilfen, und der Durchgang mit Menschen.

Die Logik-Tests laufen im Browser: [`tests/logik.test.html`](https://ristowjjacomo.github.io/S2S-Onboarding-Offboarding/tests/logik.test.html).

## Offen

- Zehn Befunde aus dem Durchgang, siehe `docs/DURCHGANG.md`. Vier brauchen eine Entscheidung, sie stehen in `BERICHT.md`.
- Der Durchgang mit der Personalabteilung steht aus.
- Rollen sind eine Ansicht und kein Schutz. In Kontor regelt das die Anmeldung.
- Die Angaben aus dem Fragebogen liegen im Prototyp im Browser. In Kontor gehören sie nach Kenjo.
- Willkommensmail, Fragebogen-Link und Erinnerungen sind nur angedeutet, es wird nichts versendet.
- Wo Vorgänge, Checklisten und Verlauf in Kontor liegen, ist offen. Siehe `docs/KONTOR-EINBAU.md`, Kapitel 4.

## Nächste Schritte

1. Die fünf Entscheidungen in `BERICHT.md` treffen.
2. Durchgang mit der Personalabteilung am Prototyp, danach die Abnahme.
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

- **03.12.2026, 09:15 Uhr:** Großer Lauf abgeschlossen, Etappen 4 bis 10: Entwürfe, Marktrecherche, S2S-Look, Rechte und Kontor-Dokumente, Durchgang mit Testpersonen, alle Browser, neue Bilder.
- **02.12.2026, 22:55 Uhr:** Großer Lauf „Von vorne bis hinten“, Etappen 1 bis 3: Ausrichtung und freie Reihenfolge, Beschäftigungsarten mit Arbeitszeit und Urlaub, Fragebogen der neuen Person.
- **02.12.2026, 21:10 Uhr:** Großer Lauf „Fertiges Produkt“. Neue Gestaltung, Kalender, Druckansicht, Rollen, Versand, Arbeitserlaubnis, Willkommensmail, Vertragsstatus, „Jedes Jahr“, Erklärungen, Tests in fünf Browsern.
- **02.12.2026, 19:15 Uhr:** Fachliche Tiefe. Recherche mit Quellen, erweiterte Checklisten, Phasen, Pflicht-Markierung, Fristen aus dem Gesetz, erfundene Unternehmensnamen.
- **02.12.2026, 18:40 Uhr:** Qualitätslauf. Eingaben geprüft, Feiertage und Werktage, Rückfragen mit Zusammenfassung, Schrift lokal, Tests für die Logik.
- **02.12.2026, 18:00 Uhr:** Geräte bearbeiten und löschen, Zeitplan und Geräteliste verknüpft, alle Abläufe auf der Live-Seite geprüft.
- **02.12.2026, 17:00 Uhr:** Feinschliff. Logo und Farben, neue Startseite, Tour, Rückgängig, einfache Sprache, Tastatur und Handy.
- **02.12.2026, 16:20 Uhr:** Erster Stand. Repo angelegt, Prototyp neu gebaut, getestet und über GitHub Pages veröffentlicht.
