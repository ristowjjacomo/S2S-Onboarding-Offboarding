# Kontor Personal · Klick-Prototyp für Eintritt, Austritt und Wechsel

**Bericht vom 02.12.2026, 21:10 Uhr**

**Live-Seite:** https://ristowjjacomo.github.io/S2S-Onboarding-Offboarding/
**Galerie mit allen Seiten:** https://ristowjjacomo.github.io/S2S-Onboarding-Offboarding/docs/screenshots/

Der Prototyp zeigt, wie die Personalabteilung in Kontor Eintritte, Austritte und Wechsel anlegt, den Zeitplan sieht und jederzeit weiß, was erledigt ist. Er läuft ohne Server, direkt im Browser. Alle Namen, Mailadressen und Seriennummern sind erfunden.

Der ausführliche Bericht zum letzten Lauf steht in [`BERICHT.md`](BERICHT.md), mit allen eigenen Entscheidungen und den Fragen an den Projektleiter. Was beim Eintritt, Austritt und Wechsel üblich und vorgeschrieben ist, steht mit Quellen in [`docs/RECHERCHE.md`](docs/RECHERCHE.md). Das ist keine Rechtsberatung, die Personalabteilung prüft es.

![Übersicht im hellen Design](docs/screenshots/01-uebersicht-hell.png)

## Aktueller Stand

Der Prototyp ist bereit für die Abnahme mit der Personalabteilung.

- **Übersicht:** Begrüßung, die eine Sache, die heute ansteht, und alle laufenden Vorgänge als Karten mit Avatar, Phase und Fortschritt.
- **Vorgänge und Zeitplan:** Schritte nach Phasen, erledigte Phasen eingeklappt, Filter nach Zuständigkeit und „Nur Pflichtschritte“, Pflicht-Markierung mit Grund und Quelle, Fristen aus dem Gesetz.
- **Kalender:** Monat und Woche mit allen Fälligkeiten, ersten und letzten Tagen.
- **Formulare:** Neuer Eintritt, Austritt melden, Wechsel melden. Jede Eingabe wird geprüft, vor dem Anlegen kommt eine Rückfrage.
- **Rollen:** Umschalter „Ansicht als“ für Personal, IT, Hardware, Lohn und Buchhaltung, Teamleitung. Er existiert nur im Prototyp.
- **Geräte:** Liste mit dem Weg eines Geräts, verknüpft mit den Zeitplänen, auch beim Versand nach Hause.
- **Jedes Jahr:** Arbeitsschutz, Augenuntersuchung, Immatrikulation und Arbeitsplan mit Fälligkeit je Person.
- **Hilfe:** kurze Tour, Erklärungen direkt an den Begriffen, „Rückgängig“ nach jedem Klick.
- **Drucken:** Jeder Zeitplan lässt sich drucken oder als PDF speichern.
- Hell und dunkel, bedienbar am Handy und mit der Tastatur.

## Neu in dieser Sitzung

Der große Lauf „Fertiges Produkt“ in sieben Etappen:

1. **Gestaltung:** warmer Papierton, ruhige Flächen statt Rahmen, größere Schrift, eigene Zeichnungen für leere Zustände, Avatare, Startseite als Tagesüberblick, eigenes dunkles Design. [Vorher](docs/screenshots/vorher/01-uebersicht-hell.png) und [nachher](docs/screenshots/01-uebersicht-hell.png).
2. **Übersichtlichkeit:** Phasen einklappen, Filter „Nur Pflichtschritte“, [Kalender](docs/screenshots/17-kalender-monat-hell.png), [Druckansicht](docs/screenshots/23-druckansicht-hell.png).
3. **Rollen:** [Ansicht als Teamleitung](docs/screenshots/28-rolle-teamleitung-hell.png), IT, Hardware, Lohn und Buchhaltung.
4. **Fehlende Abläufe:** Versand mit Status „Unterwegs“, Frage nach der Arbeitserlaubnis statt nach der Staatsangehörigkeit, [Willkommensmail mit Vorschau](docs/screenshots/21-willkommensmail-hell.png), Stand des Vertrags, Bereich [„Jedes Jahr“](docs/screenshots/19-jedes-jahr-hell.png).
5. **Sprache und Hilfe:** 17 Erklärungen „Was bedeutet das?“, neue Tour, klarere Fehlermeldungen.
6. **Qualität:** 281 Logik-Tests, Prüfung in Firefox, WebKit, iPhone und Android, Barrierefreiheit mit axe-core, 62 neue Bilder mit [Galerie](docs/screenshots/index.html).
7. **Bericht:** [`BERICHT.md`](BERICHT.md).

Dazu die Ergänzung zum Nachweisgesetz in der Recherche und der Hinweis zum Datenschutz beim Postfach im Formular „Austritt melden“.

## Was die Recherche ergeben hat

- Gehalt und Arbeitszeit müssen am ersten Arbeitstag schriftlich vorliegen. Seit 2025 reicht dafür eine Datei per Mail.
- Befristung und Kündigung gelten nur auf Papier mit Unterschrift.
- Anmeldung und Abmeldung bei der Krankenkasse haben je 6 Wochen Frist.
- Die Einweisung in den Arbeitsschutz ist vor Aufnahme der Arbeit Pflicht, auch für zuhause.
- Werkstudenten brauchen zu jedem Semester eine neue Immatrikulationsbescheinigung.
- Eine Datenschutzbehörde rät davon ab, dass andere das Postfach nach dem Austritt weiter lesen. Dazu gibt es eine Entscheidung in `BERICHT.md`.

Die Recherche ist nicht juristisch geprüft.

## Getestet

| Prüfung | Lokal | Live |
|---|---|---|
| Logik-Tests | 281 von 281 | 281 von 281 |
| Abläufe (drei Prüfungen, zusammen 268 Punkte) | 268 von 268 | 267 von 268 |
| Chrome 158 | 51 von 51 | 50 von 51 |
| Firefox 159 | 51 von 51 | 50 von 51 |
| WebKit 27.2 (Safari-Engine) | 51 von 51 | 51 von 51 |
| iPhone 14, emuliert | 43 von 43 | 43 von 43 |
| Pixel 7, emuliert | 42 von 42 | 41 von 42 |
| axe-core, ernste Befunde | 0 | 0 |

Der eine fehlende Punkt live heißt immer „Keine fremden Anfragen“. Auf dem Testrechner öffnet ein Schutzprogramm die verschlüsselte Verbindung von Chrome und Firefox und fügt ein eigenes Skript in die Seite ein. WebKit bekommt die Seite unverändert und meldet keine fremde Anfrage, lokal gilt das für alle Browser. Die Einzelheiten stehen in `BERICHT.md`.

Nicht geprüft: echtes Safari, echte Handys, Vorleseprogramm, Papierausdruck.

Die Logik-Tests laufen im Browser: [`tests/logik.test.html`](https://ristowjjacomo.github.io/S2S-Onboarding-Offboarding/tests/logik.test.html).

## Offen

- Die Ablauf- und Browser-Tests liegen nur lokal, nicht im Repo.
- Rollen sind eine Ansicht und kein Schutz. In Kontor regelt das die Anmeldung.
- Willkommensmail und Erinnerungen sind nur angedeutet, es wird nichts versendet.
- Die Fristen im Bereich „Jedes Jahr“ und die Pflicht-Markierungen muss die Personalabteilung bestätigen.
- Der Kalender zeigt Feiertage nur für Bayern.

## Nächste Schritte

1. Abnahme mit der Personalabteilung anhand der Live-Seite und der Galerie.
2. Die acht Entscheidungen in `BERICHT.md` treffen.
3. Ein Durchgang auf einem echten iPhone und mit einem Vorleseprogramm.
4. Danach der Einbau in Kontor.

## Aufbau

```
index.html                   Rahmen der Seite
assets/                      Logo, Favicon und die Schrift Inter (fonts/)
css/style.css                Gestaltung, hell und dunkel über Farbvariablen, Druck-CSS
js/daten.js                  Beispieldaten, Listen, Checklisten, Mailvorlage, Erklärungen, das feste „Heute“
js/logik.js                  Datum, Feiertage, Fälligkeiten, Prüfregeln, Kalender, Rollen
js/thema.js                  setzt das gemerkte Farbschema, bevor die Seite gezeichnet wird
js/app.js                    Oberfläche, Klicks, Seitenwechsel über die Adresse
tests/logik.test.html        Tests für logik.js, läuft im Browser
docs/RECHERCHE.md            Phasen, Pflichten und Fristen mit Quellen
docs/screenshots/            Bilder aller Seiten, hell und dunkel
docs/screenshots/index.html  Galerie zum Durchblättern
docs/screenshots/vorher/     Stand vor der neuen Gestaltung
```

Kein Build-Schritt und keine Abhängigkeiten.

## Verlauf

- **02.12.2026, 21:10 Uhr:** Großer Lauf „Fertiges Produkt“. Neue Gestaltung, Kalender, Druckansicht, Rollen, Versand, Arbeitserlaubnis, Willkommensmail, Vertragsstatus, „Jedes Jahr“, Erklärungen, Tests in fünf Browsern.
- **02.12.2026, 19:15 Uhr:** Fachliche Tiefe. Recherche mit Quellen, erweiterte Checklisten, Phasen, Pflicht-Markierung, Fristen aus dem Gesetz, erfundene Unternehmensnamen.
- **02.12.2026, 18:40 Uhr:** Qualitätslauf. Eingaben geprüft, Feiertage und Werktage, Rückfragen mit Zusammenfassung, Schrift lokal, Tests für die Logik.
- **02.12.2026, 18:00 Uhr:** Geräte bearbeiten und löschen, Zeitplan und Geräteliste verknüpft, alle Abläufe auf der Live-Seite geprüft.
- **02.12.2026, 17:00 Uhr:** Feinschliff. Logo und Farben, neue Startseite, Tour, Rückgängig, einfache Sprache, Tastatur und Handy.
- **02.12.2026, 16:20 Uhr:** Erster Stand. Repo angelegt, Prototyp neu gebaut, getestet und über GitHub Pages veröffentlicht.
