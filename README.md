# Kontor Personal · Klick-Prototyp für Eintritt, Austritt und Wechsel

**Bericht vom 02.12.2026, 18:00 Uhr**

**Live-Seite:** https://ristowjjacomo.github.io/S2S-Onboarding-Offboarding/

Der Prototyp zeigt, wie die Personalabteilung in Kontor Eintritte, Austritte und Wechsel anlegt, den Zeitplan sieht und jederzeit weiß, was erledigt ist. Er läuft ohne Server, direkt im Browser. Alle Namen, Mailadressen und Seriennummern sind erfunden.

Der Bericht zum letzten Lauf steht in [`BERICHT.md`](BERICHT.md).

![Übersicht im hellen Design](docs/screenshots/01-uebersicht-hell.png)

## Aktueller Stand

Der Prototyp ist fertig zum Durchklicken. Als Nächstes prüft der Projektleiter am Handy, danach geht der Link an die Personalabteilung.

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
- Jede Meldung unten hat „Rückgängig“.
- Angefangene Formulare bleiben als Entwurf erhalten.
- Suche nach Person, Team, Gerät oder Seriennummer. Die Taste „/“ springt hinein.
- Jede Seite hat eine eigene Adresse, zum Beispiel `…/#/vorgang/5`.
- „Beispieldaten zurücksetzen“ unten in der Seitenleiste stellt nach einer Rückfrage den Anfang wieder her und startet die Tour neu.
- Am Handy bedienbar, ohne seitliches Scrollen.
- Das „Heute“ des Prototyps ist fest der 02.12.2026.

## Neu in dieser Sitzung

- Geräte lassen sich bearbeiten (Art, Modell, Seriennummer, Person) und löschen, mit Rückfrage und „Rückgängig“.
- Neuer Status „Zu bestellen“. „Gerät bestellen“ und „Gerät einrichten“ im Zeitplan hängen in beide Richtungen an der Geräteliste, so wie die Rückgabe.
- Zurücksetzen startet auch die kurze Tour neu.
- Die Suche in der Geräteliste bleibt nicht mehr über den Seitenwechsel stehen.

## Getestet

Ein Skript mit 51 Prüfungen spielt alle Abläufe in Chrome durch. Es lief lokal und **auf der Live-Seite**, beide Male 51 von 51 bestanden, ohne Fehler in der Konsole. Dazu lokal zehn Breiten von 360 bis 1440 Pixel in hell und dunkel, ohne seitliches Scrollen. Einzelheiten stehen in `BERICHT.md`.

Nicht getestet: ein echtes Handy, Safari, Firefox und ein Vorleseprogramm.

## Offen

- Bedeutung des Teamnamens „Development-Free“ klären.
- „Gerät nach Hause schicken“ im Zeitplan hängt noch nicht an der Geräteliste.
- Ideen für den Ausbau: Kalenderansicht, Willkommensmail als Vorschau, Signatur-Status beim Vertrag, Druckansicht, Rollenwechsel (Personal, IT, Teamleitung).

## Nächste Schritte

1. Test am echten Handy durch den Projektleiter.
2. Link an die Personalabteilung geben und Rückmeldungen sammeln.
3. Nach der Abnahme den Einbau in Kontor vorbereiten.

## Aufbau

```
index.html         Rahmen der Seite
assets/            Logo und Favicon
css/style.css      Gestaltung, hell und dunkel über Farbvariablen
js/daten.js        Beispieldaten, Listen, Checklisten-Vorlagen, das feste „Heute“
js/logik.js        Datum, Fälligkeiten, Zugehörigkeit
js/app.js          Oberfläche, Klicks, Seitenwechsel über die Adresse
docs/screenshots/  Bilder der wichtigsten Seiten
```

Kein Build-Schritt und keine Abhängigkeiten, außer der Schrift Inter von Google Fonts.

## Verlauf

- **02.12.2026, 18:00 Uhr:** Geräte bearbeiten und löschen, Zeitplan und Geräteliste verknüpft, alle Abläufe auf der Live-Seite geprüft.
- **02.12.2026, 17:00 Uhr:** Feinschliff. Logo und Farben, neue Startseite, Tour, Rückgängig, einfache Sprache, Tastatur und Handy.
- **02.12.2026, 16:20 Uhr:** Erster Stand. Repo angelegt, Prototyp neu gebaut, getestet und über GitHub Pages veröffentlicht.
