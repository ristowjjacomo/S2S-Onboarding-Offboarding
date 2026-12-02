# Kontor Personal · Klick-Prototyp für Eintritt, Austritt und Wechsel

**Bericht vom 02.12.2026, 17:00 Uhr**

**Live-Seite:** https://ristowjjacomo.github.io/S2S-Onboarding-Offboarding/

Der Prototyp zeigt, wie die Personalabteilung in Kontor Eintritte, Austritte und Wechsel anlegt, den Zeitplan sieht und jederzeit weiß, was erledigt ist. Er läuft ohne Server, direkt im Browser. Alle Namen, Mailadressen und Seriennummern sind erfunden.

Der Bericht zum letzten Lauf mit dem kritischen Durchgang steht in [`BERICHT.md`](BERICHT.md).

![Übersicht im hellen Design](docs/screenshots/01-uebersicht-hell.png)

## Aktueller Stand

Der Prototyp ist fertig zum Durchklicken und hat den Feinschliff für die Personalabteilung hinter sich.

| Bereich | Was du dort tun kannst |
|---|---|
| **Übersicht** | Oben steht in einem Satz, was heute ansteht, mit der ersten Aufgabe direkt darunter. Darunter die eigenen Aufgaben nach Dringlichkeit, was bei IT und Hardware liegt, die kommenden 60 Tage und die Arbeitspläne der Werkstudenten |
| **Vorgänge** | Nach Offen, Überfällig, Eintritte, Austritte, Wechsel und Abgeschlossen filtern, nach Namen suchen |
| **Vorgang** | Zeitplan „wann muss was raus“ mit Datum, Zuständigkeit und einem erklärenden Satz je Schritt. Dazu Angaben und Verlauf |
| **Personen** | Liste mit Filter und Suche, Stammdatenblatt mit Vertrag, Zuordnung, „Gehört automatisch zu“, Ausstattung und Vorgängen |
| **Neuer Eintritt** | 6 Schritte. Rechts zeigt die Vorschau, was die IT daraus einrichtet |
| **Austritt melden** | 4 Schritte: Person, Übergabe, Geräte zurück, Prüfen |
| **Wechsel melden** | Neue Werte eintragen, alt und neu nebeneinander sehen |
| **Geräte** | Liste mit Seriennummer und Person, Gerät eintragen, Status weiterschalten, ausgeben, Seriennummer nachtragen |
| **Checklisten** | Schritte je Vorgangsart an- und ausschalten und tageweise verschieben |

Dazu kommen:

- Logo und Farben von Solutions2Share, hell als Standard, dunkel über den Knopf oben rechts.
- Eine kurze Tour beim ersten Öffnen. Sie lässt sich überspringen und über das Fragezeichen wieder aufrufen.
- Jede Meldung unten hat „Rückgängig“.
- Angefangene Formulare bleiben als Entwurf erhalten.
- Suche nach Person, Team, Gerät oder Seriennummer. Die Taste „/“ springt hinein.
- Jede Seite hat eine eigene Adresse, zum Beispiel `…/#/vorgang/5`.
- „Beispieldaten zurücksetzen“ unten links stellt den Anfang wieder her.
- Am Handy bedienbar, ohne seitliches Scrollen.
- Das „Heute“ des Prototyps ist fest der 02.12.2026.

## Neu in dieser Sitzung

- Logo in der Seitenleiste, Favicon, Akzentfarben aus dem Logo abgeleitet und auf Kontrast geprüft.
- Neue Startseite „Das steht heute an“.
- Kurze Tour in 7 Schritten.
- „Rückgängig“ für abhaken, erinnern, anlegen, Geräte und Checklisten.
- IT-Begriffe durch einfache Worte ersetzt, Länder auf Deutsch, jeder Schritt der IT mit Erklärung.
- Rückgabe eines Geräts erledigt den Schritt im Austritt von selbst.
- Entwurf speichern, Rückfrage beim Abbrechen, Hinweise bei Wochenende und kurzfristigem Termin.
- Jeder leere Zustand hat einen Satz und den nächsten Klick.
- Tastatur: Pfeiltasten in den Reitern, Fokus auf der neuen Überschrift, „/“ für die Suche.
- Handy: größere Kästchen, Knöpfe im Formular bleiben unten sichtbar.
- Als Lizenz steht überall „Microsoft 365 E5“.
- Screenshots in `docs/screenshots/`, jeweils hell und dunkel.

## Getestet

Alle Abläufe in Chrome per Skript durchgeklickt, in hell und dunkel, bei zehn Breiten von 360 bis 1440 Pixel. Kein seitliches Scrollen, keine Fehler in der Konsole. Einzelheiten stehen in `BERICHT.md`.

Nicht getestet: Safari, Firefox, ein echtes Handy und ein Vorleseprogramm.

## Offen

- Bedeutung des Teamnamens „Development-Free“ klären.
- Geräte lassen sich nicht bearbeiten oder löschen.
- „Gerät bestellen“ im Zeitplan ist noch nicht mit der Geräteliste verknüpft.
- Ideen für den Ausbau: Kalenderansicht, Willkommensmail als Vorschau, Signatur-Status beim Vertrag, Druckansicht, Rollenwechsel (Personal, IT, Teamleitung).

## Nächste Schritte

1. Die Entscheidungen in `BERICHT.md` treffen.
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

- **02.12.2026, 17:00 Uhr:** Feinschliff. Logo und Farben, neue Startseite, Tour, Rückgängig, einfache Sprache, Tastatur und Handy.
- **02.12.2026, 16:20 Uhr:** Erster Stand. Repo angelegt, Prototyp neu gebaut, getestet und über GitHub Pages veröffentlicht.
