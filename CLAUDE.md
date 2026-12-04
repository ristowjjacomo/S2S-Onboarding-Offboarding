# CLAUDE.md · S2S Onboarding und Offboarding (Klick-Prototyp)

## Worum es geht
Wir bauen einen klickbaren HTML-Prototyp für die Personalansicht in Kontor, dem internen Admin-Werkzeug von Solutions2Share. Damit legt die Personalabteilung Eintritte, Austritte und Wechsel an, sieht den Zeitplan und weiß jederzeit, was erledigt ist. Der Prototyp läuft ohne Server über GitHub Pages, jede Person im Projekt bekommt einen Link und klickt sich durch. Erst nach der Abnahme bauen wir es in Kontor ein. Der Prototyp ist dann die Vorlage.

Vorgehen wie beim letzten Kundenprojekt: Assessment, dann Proof of Concept als HTML zum Durchklicken, nach der Abnahme in Betrieb nehmen.

Den ganzen fachlichen Hintergrund findest du in `BRIEFING.md`, die Originale (Transkripte, Notizen) in `quellen/`. Lies beides zu Beginn jeder Sitzung.

## Harte Regeln
0. **Lauf-Bericht:** Am Ende **jedes** Laufs zusätzlich `BERICHT.md` im Repo-Hauptordner komplett überschreiben: Überschrift, Datum und Uhrzeit, was in diesem Lauf gemacht wurde, Testergebnis, offene Punkte, Entscheidungen für den Projektleiter als nummerierte Optionen. `README.md` bleibt der Projektbericht auf der GitHub-Startseite. Beide sind öffentlich, also keine echten Namen. **Erst wenn `BERICHT.md` und `README.md` gepusht sind, ist der Lauf fertig.**
1. **Bericht:** Am Ende **jeder** Aufgabe `README.md` aktualisieren. Das ist der Bericht auf der GitHub-Startseite. Oben stehen Überschrift, Datum und Uhrzeit, dann der Link zur Live-Seite, der aktuelle Stand, was in dieser Sitzung neu ist, was offen ist und die nächsten Schritte. Den Bericht immer überschreiben, nicht endlos anhängen. Ältere Stände kommen kurz zusammengefasst unter „Verlauf“. **Erst wenn die README geschrieben, committet und gepusht ist, ist die Aufgabe fertig.**
2. **Sprache:** Deutsch, in der Oberfläche, im Bericht und in den Commit-Nachrichten. Die Oberfläche spricht die Nutzer mit „du“ an, in einfachen Worten und ohne IT-Fachbegriffe.
3. **Nur erfundene Daten.** Keine echten Namen, Mailadressen, Seriennummern oder Personaldaten von Solutions2Share. Die Seite ist öffentlich erreichbar.
4. **Öffentlich vs. privat:** `BRIEFING.md` und die Ordner `referenz/` und `quellen/` stehen in `.gitignore` und werden nie committet. Sie sind anonymisiert, enthalten aber interne Angaben.
5. **Kein Build-Schritt.** Reines HTML, CSS und JavaScript, keine Abhängigkeiten. Die Schrift liegt lokal in `assets/fonts/`, die Seite macht keine einzige externe Anfrage. `index.html` muss per Doppelklick und auf GitHub Pages laufen.
6. **Nach jeder Änderung** `git add`, `commit` und `push` auf `main`. GitHub Pages aktualisiert sich dann von selbst.
7. **Anleitung:** Nach jeder Änderung an Abläufen oder Oberfläche `docs/ANLEITUNG.md` und die Seite Anleitung aktualisieren, inklusive Screenshots. Der Text steht nur in `js/anleitung.js`. Danach `python tests/ablauf/bilder.py` (Bilder) und `python tests/ablauf/anleitung_md.py` (schreibt `docs/ANLEITUNG.md`) laufen lassen. `tests/ablauf/anleitung.py` prüft, dass Seite, Datei, Links und Bilder zusammenpassen.
8. **Datensparsamkeit:** Dieses Projekt läuft auf einem privaten Plan. Keine echten Personennamen oder personenbezogenen Daten in Dateien, Notizen oder Commits. Neue Quellen vor dem Ablegen anonymisieren. Personen nur über ihre Rolle benennen.

## Technik
- Struktur:
  - `index.html`
  - `assets/` (Logo, Favicon, `fonts/` mit Inter als woff2)
  - `docs/screenshots/` (Bilder der wichtigsten Seiten, hell und dunkel)
  - `docs/RECHERCHE.md` (was beim Eintritt, Austritt und Wechsel üblich und vorgeschrieben ist, mit Quellen; Grundlage der Checklisten und der Pflicht-Markierungen)
  - `css/style.css`
  - `js/daten.js` (Beispieldaten, Listen, Checklisten-Vorlagen)
  - `js/logik.js` (Datum, Feiertage, Fälligkeiten, Prüfregeln, Zugehörigkeit; nur reine Funktionen)
  - `js/thema.js` (setzt das gemerkte Farbschema, bevor die Seite gezeichnet wird)
  - `js/app.js` (Oberfläche, Routing per `#hash`, damit sich jede Seite direkt verlinken lässt)
  - `js/anleitung.js` (Text der Anleitung, Quelle für die Seite und `docs/ANLEITUNG.md`)
  - `tests/logik.test.html` (Tests für `logik.js`, läuft im Browser ohne Abhängigkeiten und muss grün sein)
- Stand der Klicks im `localStorage` speichern, mit try/catch. Ein Knopf „Beispieldaten zurücksetzen“ stellt den Anfang wieder her.
- Das „Heute“ des Prototyps ist fest der 02.12.2026, damit die Beispiele stimmig bleiben. Es lässt sich in `daten.js` ändern.
- Responsiv: Desktop zuerst, am Handy bedienbar, ohne seitliches Scrollen.
- Barrierearm: echte Buttons, Labels an jedem Feld, sichtbarer Fokus, Kontrast passend.

## Design
- Kontor-Stil: Seitenleiste links, oben eine Leiste mit Suche, ruhige Karten, Akzentfarbe ist das Violett aus dem Logo (#5357ae).
- **Hell ist Standard.** Oben rechts sitzt ein Hell/Dunkel-Knopf, der sich die Wahl merkt. Farben als CSS-Variablen auf `:root` und `[data-theme="dunkel"]`.
- Schrift Inter. Klare Hierarchie, viel Luft, keine schweren Kästen.
- Interaktiv und lebendig:
  - Abhaken mit kleiner Animation.
  - Rückmeldungen unten als Toast.
  - Vor dem Anlegen eine Rückfrage.
  - Pflichtfelder werden rot mit einem Hinweis, was fehlt.
- Leere Zustände immer mit einem Satz, was zu tun ist.

## Ausgangsbasis
In `referenz/prototyp-v4/` liegt der bisherige Prototyp aus Claude:
- `logic.js` enthält Daten, Checklisten und Fälligkeiten.
- `render.js` enthält die Aufbereitung für die Ansicht.
- `markup.html` ist die Oberfläche.

Das Format ist eine Claude-eigene Vorlagensprache mit `{{ }}`, `<sc-if>` und `<sc-for>`. Es läuft nicht eigenständig. Übernimm Inhalte, Abläufe und Logik, baue die Oberfläche aber neu in reinem HTML, CSS und JS und mach sie schöner. Abschreiben ist nicht das Ziel.
