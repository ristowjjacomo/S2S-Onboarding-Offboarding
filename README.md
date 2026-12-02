# Kontor Personal · Klick-Prototyp für Eintritt, Austritt und Wechsel

**Bericht vom 02.12.2026, 19:15 Uhr**

**Live-Seite:** https://ristowjjacomo.github.io/S2S-Onboarding-Offboarding/

Der Prototyp zeigt, wie die Personalabteilung in Kontor Eintritte, Austritte und Wechsel anlegt, den Zeitplan sieht und jederzeit weiß, was erledigt ist. Er läuft ohne Server, direkt im Browser. Alle Namen, Mailadressen und Seriennummern sind erfunden.

Der Bericht zum letzten Lauf steht in [`BERICHT.md`](BERICHT.md). Was beim Eintritt, Austritt und Wechsel üblich und vorgeschrieben ist, steht mit Quellen in [`docs/RECHERCHE.md`](docs/RECHERCHE.md). Das ist keine Rechtsberatung, die Personalabteilung prüft es.

![Übersicht im hellen Design](docs/screenshots/01-uebersicht-hell.png)

## Aktueller Stand

Der Prototyp ist fertig zum Durchklicken. Die Checklisten bilden jetzt ab, was üblich und in Deutschland vorgeschrieben ist, und jeder Vorgang zeigt, in welcher Phase er steckt. Als Nächstes liest die Personalabteilung die Recherche gegen.

| Bereich | Was du dort tun kannst |
|---|---|
| **Übersicht** | Oben steht in einem Satz, was heute ansteht, mit der ersten Aufgabe direkt darunter. Darunter die eigenen Aufgaben nach Dringlichkeit, was bei IT, Hardware oder Lohn liegt, alle laufenden Vorgänge mit ihrer Phase und die Werkstudenten mit Arbeitsplan und Immatrikulation |
| **Vorgänge** | Nach Offen, Überfällig, Eintritte, Austritte, Wechsel und Abgeschlossen filtern, nach Namen suchen |
| **Vorgang** | Zeitplan „wann muss was raus“, nach Phasen gruppiert, mit einer Leiste, die zeigt, wo der Vorgang steht. Je Schritt Datum, Zuständigkeit, ein erklärender Satz, bei Pflichtschritten Grund und Quelle per Klick. Dazu Angaben und Verlauf |
| **Personen** | Liste mit Filter und Suche, Stammdatenblatt mit Vertrag, Zuordnung, „Gehört automatisch zu“, Ausstattung und Vorgängen |
| **Neuer Eintritt** | 6 Schritte. Rechts zeigt die Vorschau, was die IT daraus einrichtet |
| **Austritt melden** | 4 Schritte: Person, Übergabe, Geräte zurück, Prüfen |
| **Wechsel melden** | Neue Werte eintragen, alt und neu nebeneinander sehen |
| **Geräte** | Liste mit Seriennummer und Person, Gerät eintragen, bearbeiten, löschen, ausgeben und Status weiterschalten. Bestellung, Einrichtung und Rückgabe hängen am Zeitplan |
| **Checklisten** | Schritte je Vorgangsart nach Phasen sortiert, mit „Warum?“ und Pflicht-Markierung. An- und ausschalten und tageweise verschieben |

Dazu kommen:

- Logo und Farben von Solutions2Share, erfundene Unternehmensnamen in den Listen, hell als Standard, dunkel über den Knopf oben rechts.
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

- **Recherche mit Quellen.** [`docs/RECHERCHE.md`](docs/RECHERCHE.md) nennt Phasen, Pflichten und Fristen in Deutschland, jeweils mit Quelle und Stand, und vergleicht sie mit unseren bisherigen Checklisten.
- **Checklisten erweitert.** Eintritt 31 Schritte (vorher 15), Austritt 26 (vorher 13), Wechsel 9 (vorher 6). Jeder Schritt hat Phase, Zuständigkeit, Fälligkeit, Bedingung und einen Satz „Warum?“.
- **Pflicht mit Grund.** Was das Gesetz vorgibt, trägt eine kleine Markierung. Ein Klick zeigt Grund, Frist und Quelle in einfachen Worten.
- **Fristen aus dem Gesetz.** Der Zeitplan rechnet zum Beispiel die Abmeldung bei der Krankenkasse aus und zeigt „spätestens am …“.
- **Phasen.** Eine Leiste im Zeitplan zeigt, wo der Vorgang steht. Die Übersicht nennt bei jedem laufenden Vorgang die Phase.
- **Lohn und Buchhaltung** als neue Zuständigkeit. Was in Kenjo passiert, ist als „in Kenjo erledigen“ gekennzeichnet.
- **Werkstudenten:** Erinnerung an die Immatrikulationsbescheinigung zu jedem Semester.
- **Beispiele für jede Phase**, vom Eintritt in vier Wochen bis zum Austritt in der Nachbereitung.

![Zeitplan mit Phasen](docs/screenshots/03-vorgang-zeitplan-hell.png)

![Pflicht mit Grund und Quelle](docs/screenshots/15-pflicht-grund-hell.png)

## Was die Recherche ergeben hat

- Gehalt und Arbeitszeit müssen am ersten Arbeitstag schriftlich vorliegen. Seit 2025 reicht dafür eine Datei per Mail.
- Befristung und Kündigung gelten nur auf Papier mit Unterschrift.
- Anmeldung und Abmeldung bei der Krankenkasse haben je 6 Wochen Frist.
- Die Einweisung in den Arbeitsschutz ist vor Aufnahme der Arbeit Pflicht, auch für zuhause.
- Werkstudenten brauchen zu jedem Semester eine neue Immatrikulationsbescheinigung.
- Eine Datenschutzbehörde rät davon ab, dass andere das Postfach nach dem Austritt weiter lesen. Dazu gibt es eine Entscheidung in `BERICHT.md`.

Die Recherche ist nicht juristisch geprüft.

## Getestet

- Ablauftest mit falschen Eingaben: 107 von 107, lokal und auf der Live-Seite.
- Neue Prüfungen für Phasen, Pflichtschritte, Fristen, Lohn und Immatrikulation: 51 von 51, lokal und live.
- `tests/logik.test.html`: 204 von 204 grün, lokal und live.
- Zehn Breiten von 360 bis 1440 Pixel in hell und dunkel, ohne seitliches Scrollen.
- Lokal keine Fehler in der Konsole und keine einzige Anfrage an fremde Adressen.

Auf dem Testrechner läuft ein Schutzprogramm, das sich in verschlüsselte Verbindungen einschaltet und an die Live-Seite ein eigenes Skript hängt. Der Test zählt das getrennt.

Nicht getestet: ein echtes Handy, Safari, Firefox und ein Vorleseprogramm.

Die Logiktests lassen sich jederzeit selbst öffnen: [tests/logik.test.html](https://ristowjjacomo.github.io/S2S-Onboarding-Offboarding/tests/logik.test.html)

## Offen

- Sieben Entscheidungen für den Projektleiter und 14 Fragen an die Personalabteilung stehen in `BERICHT.md`.
- Die Recherche gilt nur für Deutschland. Feiertage gibt es ebenfalls nur für Deutschland.
- Jährliche Wiederholungen wie die Einweisung in den Arbeitsschutz sind noch kein eigener Ablauf.
- „Gerät nach Hause schicken“ im Zeitplan hängt noch nicht an der Geräteliste.
- Ideen für den Ausbau: Rollenwechsel (Personal, IT, Lohn, Teamleitung), Kalenderansicht, Willkommensmail als Vorschau, Druckansicht.

## Nächste Schritte

1. Die Personalabteilung liest `docs/RECHERCHE.md` gegen und beantwortet die offenen Fragen.
2. Test am echten Handy durch den Projektleiter, einmal auch ohne Schutzprogramm.
3. Rückmeldungen einarbeiten, danach den Einbau in Kontor vorbereiten.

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
docs/RECHERCHE.md      Phasen, Pflichten und Fristen mit Quellen
docs/screenshots/      Bilder der wichtigsten Seiten
```

Kein Build-Schritt und keine Abhängigkeiten.

## Verlauf

- **02.12.2026, 19:15 Uhr:** Fachliche Tiefe. Recherche mit Quellen, erweiterte Checklisten, Phasen, Pflicht-Markierung, Fristen aus dem Gesetz, erfundene Unternehmensnamen.
- **02.12.2026, 18:40 Uhr:** Qualitätslauf. Eingaben geprüft, Feiertage und Werktage, Rückfragen mit Zusammenfassung, Schrift lokal, Tests für die Logik.
- **02.12.2026, 18:00 Uhr:** Geräte bearbeiten und löschen, Zeitplan und Geräteliste verknüpft, alle Abläufe auf der Live-Seite geprüft.
- **02.12.2026, 17:00 Uhr:** Feinschliff. Logo und Farben, neue Startseite, Tour, Rückgängig, einfache Sprache, Tastatur und Handy.
- **02.12.2026, 16:20 Uhr:** Erster Stand. Repo angelegt, Prototyp neu gebaut, getestet und über GitHub Pages veröffentlicht.
