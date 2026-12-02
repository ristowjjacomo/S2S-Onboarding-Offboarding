# Kontor Personal · Klick-Prototyp für Eintritt, Austritt und Wechsel

**Bericht vom 02.12.2026, 18:40 Uhr**

**Live-Seite:** https://ristowjjacomo.github.io/S2S-Onboarding-Offboarding/

Der Prototyp zeigt, wie die Personalabteilung in Kontor Eintritte, Austritte und Wechsel anlegt, den Zeitplan sieht und jederzeit weiß, was erledigt ist. Er läuft ohne Server, direkt im Browser. Alle Namen, Mailadressen und Seriennummern sind erfunden.

Der Bericht zum letzten Lauf steht in [`BERICHT.md`](BERICHT.md), dort auch die vollständige Liste aller Prüfregeln.

![Übersicht im hellen Design](docs/screenshots/01-uebersicht-hell.png)

## Aktueller Stand

Der Prototyp ist fertig zum Durchklicken und prüft jetzt jede Eingabe. Als Nächstes testet der Projektleiter am Handy, danach geht der Link an die Personalabteilung.

| Bereich | Was du dort tun kannst |
|---|---|
| **Übersicht** | Oben steht in einem Satz, was heute ansteht, mit der ersten Aufgabe direkt darunter. Darunter die eigenen Aufgaben nach Dringlichkeit, was bei IT und Hardware liegt, die kommenden 60 Tage und die Arbeitspläne der Werkstudenten |
| **Vorgänge** | Nach Offen, Überfällig, Eintritte, Austritte, Wechsel und Abgeschlossen filtern, nach Namen suchen |
| **Vorgang** | Zeitplan „wann muss was raus“ mit Datum, Zuständigkeit und einem erklärenden Satz je Schritt. Dazu Angaben und Verlauf |
| **Personen** | Liste mit Filter und Suche, Stammdatenblatt mit Vertrag, Zuordnung, „Gehört automatisch zu“, Ausstattung und Vorgängen |
| **Neuer Eintritt** | 6 Schritte. Rechts zeigt die Vorschau, was die IT daraus einrichtet |
| **Austritt melden** | 4 Schritte: Person, Übergabe, Geräte zurück, Prüfen |
| **Wechsel melden** | Neue Werte eintragen, alt und neu nebeneinander sehen |
| **Geräte** | Liste mit Seriennummer und Person, Gerät eintragen, bearbeiten, löschen, ausgeben und Status weiterschalten. Bestellung, Einrichtung und Rückgabe hängen am Zeitplan |
| **Checklisten** | Schritte je Vorgangsart an- und ausschalten und tageweise verschieben |

Dazu kommen:

- Logo und Farben von Solutions2Share, hell als Standard, dunkel über den Knopf oben rechts.
- Eine kurze Tour beim ersten Öffnen. Sie lässt sich überspringen und über das Fragezeichen wieder aufrufen.
- Rückfragen mit Zusammenfassung vor allem, was Folgen hat. Kleine Klicks haben „Rückgängig“.
- Angefangene Formulare bleiben als Entwurf erhalten. Wer eines verlässt, wird gefragt.
- Suche nach Person, Team, Gerät oder Seriennummer. Die Taste „/“ springt hinein.
- Jede Seite hat eine eigene Adresse, zum Beispiel `…/#/vorgang/5`.
- „Beispieldaten zurücksetzen“ unten in der Seitenleiste stellt den Anfang wieder her und startet die Tour neu.
- Am Handy bedienbar, ohne seitliches Scrollen.
- Die Seite lädt nichts von fremden Servern. Die Schrift liegt im Repo.
- Das „Heute“ des Prototyps ist fest der 02.12.2026.

## Neu in dieser Sitzung

- **Eingaben werden geprüft.** Namen, doppelte Personen, Mailadressen, Mobilnummern, Daten, Wochenstunden, Befristung und Probezeit, vorgesetzte Person, Land und Büro, offene Vorgänge, Seriennummern. Die Meldung steht am Feld und sagt, was zu tun ist. Die ganze Liste steht in `BERICHT.md`.
- **Die Rechnung stimmt am Monatsende.** 31.01. plus 1 Monat ist der 28.02., vorher rutschte das in den März.
- **Wochenenden und Feiertage.** Fällt ein Schritt auf einen freien Tag, liegt er auf einem Werktag, und der Zeitplan sagt warum. Das Bundesland ergibt sich aus dem Büro.
- **Zähler und Listen passen zusammen.** Zwei Stellen, an denen sie auseinanderliefen, sind behoben.
- **Rückfragen zeigen, was passiert.** Auch bei Checklisten, wenn laufende Vorgänge betroffen sind.
- **Schrift lokal, Sicherheitsregeln im Kopf der Seite, Fußzeile** mit dem Hinweis auf erfundene Daten.
- **Tests für die Rechenlogik** in `tests/logik.test.html`, 134 Fälle.

![Eingabeprüfung im Formular](docs/screenshots/12-eingabe-pruefung-hell.png)

## Getestet

- Ein Skript mit 107 Prüfungen spielt alle Abläufe in Chrome durch, jeweils auch mit falschen Eingaben. Lokal und auf der Live-Seite: 107 von 107 bestanden.
- `tests/logik.test.html`: 134 von 134 grün.
- Zehn Breiten von 360 bis 1440 Pixel in hell und dunkel, ohne seitliches Scrollen.
- Lokal keine Fehler in der Konsole und keine einzige Anfrage an fremde Adressen.

Auf dem Testrechner läuft ein Schutzprogramm, das sich in verschlüsselte Verbindungen einschaltet und an die Live-Seite ein eigenes Skript hängt. Der Test zählt das getrennt. Ein Test der Live-Seite ohne dieses Programm steht noch aus.

Nicht getestet: ein echtes Handy, Safari, Firefox und ein Vorleseprogramm.

Die Logiktests lassen sich jederzeit selbst öffnen: [tests/logik.test.html](https://ristowjjacomo.github.io/S2S-Onboarding-Offboarding/tests/logik.test.html)

## Offen

- Sieben Entscheidungen für den Projektleiter stehen als nummerierte Optionen in `BERICHT.md`.
- Feiertage gibt es nur für Deutschland. Für die Büros im Ausland gelten bisher nur Wochenenden.
- Bedeutung des Teamnamens „Development-Free“ klären.
- „Gerät nach Hause schicken“ im Zeitplan hängt noch nicht an der Geräteliste.
- Ideen für den Ausbau: Kalenderansicht, Willkommensmail als Vorschau, Signatur-Status beim Vertrag, Druckansicht, Rollenwechsel (Personal, IT, Teamleitung).

## Nächste Schritte

1. Test am echten Handy durch den Projektleiter, einmal auch ohne Schutzprogramm.
2. Link an die Personalabteilung geben und Rückmeldungen sammeln.
3. Nach der Abnahme den Einbau in Kontor vorbereiten.

## Aufbau

```
index.html             Rahmen der Seite
assets/                Logo, Favicon und die Schrift Inter (fonts/)
css/style.css          Gestaltung, hell und dunkel über Farbvariablen
js/daten.js            Beispieldaten, Listen, Checklisten-Vorlagen, das feste „Heute“
js/logik.js            Datum, Feiertage, Fälligkeiten, Prüfregeln, Zugehörigkeit
js/thema.js            setzt das gemerkte Farbschema, bevor die Seite gezeichnet wird
js/app.js              Oberfläche, Klicks, Seitenwechsel über die Adresse
tests/logik.test.html  Tests für logik.js, läuft im Browser
docs/screenshots/      Bilder der wichtigsten Seiten
```

Kein Build-Schritt und keine Abhängigkeiten.

## Verlauf

- **02.12.2026, 18:40 Uhr:** Qualitätslauf. Eingaben geprüft, Feiertage und Werktage, Rückfragen mit Zusammenfassung, Schrift lokal, Tests für die Logik.
- **02.12.2026, 18:00 Uhr:** Geräte bearbeiten und löschen, Zeitplan und Geräteliste verknüpft, alle Abläufe auf der Live-Seite geprüft.
- **02.12.2026, 17:00 Uhr:** Feinschliff. Logo und Farben, neue Startseite, Tour, Rückgängig, einfache Sprache, Tastatur und Handy.
- **02.12.2026, 16:20 Uhr:** Erster Stand. Repo angelegt, Prototyp neu gebaut, getestet und über GitHub Pages veröffentlicht.
