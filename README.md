# Kontor Personal · Klick-Prototyp für Eintritt, Austritt und Wechsel

**Bericht vom 02.12.2026, 16:20 Uhr**

**Live-Seite:** https://ristowjjacomo.github.io/S2S-Onboarding-Offboarding/

Der Prototyp zeigt, wie die Personalabteilung in Kontor Eintritte, Austritte und Wechsel anlegt, den Zeitplan sieht und jederzeit weiß, was erledigt ist. Er läuft ohne Server, direkt im Browser. Alle Namen, Mailadressen und Seriennummern sind erfunden.

## Aktueller Stand

Der Prototyp ist komplett neu gebaut, in reinem HTML, CSS und JavaScript, und zum Durchklicken bereit. Alle Bereiche sind enthalten:

| Bereich | Was du dort tun kannst |
|---|---|
| **Übersicht** | Eigene Schritte der nächsten 14 Tage abhaken, die IT mit einem Klick erinnern, kommende Ein- und Austritte der nächsten 60 Tage mit Fortschritt sehen, Kennzahlen mit überfälligen Schritten, Arbeitspläne der Werkstudenten verlängern |
| **Vorgänge** | Nach Offen, Eintritte, Austritte, Wechsel, Abgeschlossen und Alle filtern, nach Namen suchen |
| **Vorgang** | Zeitplan „wann muss was raus“ mit Datum, Zuständigkeit und Status, dazu die Reiter Angaben und Verlauf. Eigene Schritte abhaken, Schritte der IT über einen Demo-Knopf grün schalten |
| **Personen** | Liste mit Filter und Suche, Stammdatenblatt mit Stammdaten, Vertrag und Arbeitszeit, „Bleibt in Kenjo“, Zuordnung, Zugehörigkeit, Ausstattung und Vorgängen. Von dort Wechsel oder Austritt melden |
| **Neuer Eintritt** | 6 Schritte: Person, Vertrag, Zuordnung, Ausstattung, Erster Tag, Prüfen. Rechts läuft die Vorschau mit Anzeigename, Anmeldename, Gruppen und Lizenzen mit |
| **Austritt melden** | 4 Schritte: Person, Übergabe (Postfach, Dateien, Abwesenheitsnotiz mit Vorschau), Geräte zurück, Prüfen |
| **Wechsel melden** | Neue Werte eintragen, „Was sich ändert“ mit alt und neu, Gruppen vorher und nachher |
| **Geräte** | Liste mit Seriennummer und Person, Filter nach Status, Gerät eintragen, Status weiterschalten, Gerät ausgeben |
| **Checklisten** | Schritte je Vorgangsart an- und ausschalten, Fälligkeit tageweise verschieben. Wirkt sofort auf alle Zeitpläne |

Dazu kommen:

- Helles Design als Standard, oben rechts ein Knopf für Hell und Dunkel. Die Wahl bleibt gespeichert.
- Suche oben nach Person, Team, Gerät oder Seriennummer.
- Jede Seite hat eine eigene Adresse und lässt sich direkt verlinken, zum Beispiel `…/#/vorgang/5` oder `…/#/geraete`.
- Vor dem Anlegen kommt eine Rückfrage. Pflichtfelder werden rot und sagen, was fehlt. Rückmeldungen erscheinen unten als kurze Meldung.
- Was du anklickst, bleibt im Browser gespeichert. „Beispieldaten zurücksetzen“ unten links stellt den Anfang wieder her.
- Am Handy bedienbar, ohne seitliches Scrollen.
- Das „Heute“ des Prototyps ist fest der 02.12.2026, damit die Beispiele stimmig bleiben.

## Neu in dieser Sitzung

- Git-Repo angelegt und als öffentliches Repo auf GitHub erstellt. `BRIEFING.md`, `referenz/` und `quellen/` sind über `.gitignore` ausgeschlossen. Das wurde vor dem ersten Commit geprüft.
- Prototyp aus der bisherigen Vorlage (v4) neu gebaut. Inhalte, Abläufe und Fälligkeiten sind übernommen, die Oberfläche ist neu.
- Gegenüber v4 verbessert:
  - Ein Wechsel ändert die Angaben der Person erst, wenn die IT ihn in Kontor einträgt. Bis dahin zeigt das Stammdatenblatt einen Hinweis.
  - Im Zeitplan trennt eine Linie „Heute“ das Vergangene vom Kommenden. Die Schritte lassen sich nach Zuständigkeit filtern.
  - Abgehakte Schritte bleiben auf der Übersicht sichtbar, bis du die Seite verlässt. So lässt sich ein Versehen gleich zurücknehmen.
  - Geräte lassen sich direkt aus der Liste ausgeben. Doppelte Seriennummern werden abgefangen.
  - Die Checklisten haben einen Knopf „Standard wiederherstellen“.
  - Ein abgeschlossener Wechsel und zwei weitere Personen sind als Beispiele dazugekommen, damit kein Filter leer ist.
- GitHub Pages für `main` eingeschaltet.

## Getestet

Alle Seiten und Abläufe wurden in Chrome durchgeklickt, jeweils mit Prüfung auf Fehler in der Konsole (keine):

- Übersicht: abhaken, erinnern, Arbeitsplan verlängern, Speichern über Neuladen hinweg
- Vorgänge: alle sechs Filter, Suche, leerer Zustand
- Vorgang: Zeitplan, Demo-Knopf, Filter nach Zuständigkeit, Angaben, Verlauf, Abschluss
- Neuer Eintritt: alle 6 Schritte mit jeder Fehlermeldung, Werkstudent über 20 Stunden, Datum in der Vergangenheit, Befristung, Homeoffice ohne Büro, Vorschau, „Ändern“, Rückfrage, Anlegen
- Austritt: alle 4 Schritte, Postfach-Varianten, Abwesenheitsnotiz, Geräte, Anlegen
- Wechsel: Fehler, alt und neu, Gruppen vorher und nachher, Anlegen, Übernahme der neuen Werte
- Geräte: Filter, Suche, Eintragen mit Fehlern, alle Statuswechsel, Ausgeben
- Checklisten: verschieben, ausschalten, Wirkung auf laufende Zeitpläne, Standard
- Suche, Hell und Dunkel, Zurücksetzen, unbekannte Adressen
- Breiten 360, 390, 641, 768, 900, 1024, 1180 und 1440 Pixel ohne seitliches Scrollen
- Öffnen per Doppelklick auf `index.html`

Nicht getestet: Safari, Firefox und ein echtes Handy. Die Handybreite wurde in Chrome nachgestellt.

## Offen

- **Mitarbeitertyp:** Kontor kennt fünf Typen. Der Prototyp bietet vier an (Mitarbeiter, Freelancer, Werkstudent, EOR). „Funktions- oder Agentenaccount“ fehlt bewusst, weil das kein Eintritt einer Person ist. Bitte bestätigen.
- **Lizenzen:** Die Vorschau zeigt die Werte aus dem Kontor-Formular (Office 365, Teams, Win11 Enterprise) als Beispiel. Laut IT ist E5 der Standard. Welche Bezeichnung soll Personal sehen?
- **Anmeldename:** wird immer mit der Hauptdomain gebildet. Die Auswahl der Domain und das Nutzungsland sind weggelassen, weil das Technik ist.
- **Geräte und Zeitplan** sind noch nicht verknüpft. „Gerät bestellen“ im Zeitplan ändert den Status in der Geräteliste nicht.
- **Ideen für den Ausbau** sind noch nicht gebaut und müssen abgestimmt werden: Kalenderansicht, Willkommensmail als Vorschau, Signatur-Status beim Vertrag, Druckansicht, kurze Tour beim ersten Öffnen, Rollenwechsel (Personal, IT, Teamleitung).

## Nächste Schritte

1. Link an die Personalabteilung geben und durchklicken lassen. Rückmeldungen sammeln.
2. Die offenen Punkte oben klären.
3. Entscheiden, welche Ausbau-Ideen in die nächste Runde kommen.
4. Nach der Abnahme: Einbau in Kontor vorbereiten (Zugriff auf den Code, Rolle oder Testumgebung).

## Aufbau

```
index.html      Rahmen der Seite
css/style.css   Gestaltung, hell und dunkel über Farbvariablen
js/daten.js     Beispieldaten, Listen, Checklisten-Vorlagen, das feste „Heute“
js/logik.js     Datum, Fälligkeiten, Zugehörigkeit
js/app.js       Oberfläche, Klicks, Seitenwechsel über die Adresse
```

Kein Build-Schritt und keine Abhängigkeiten, außer der Schrift Inter von Google Fonts.

## Verlauf

- **02.12.2026:** Erster Stand. Repo angelegt, Prototyp neu gebaut, getestet und über GitHub Pages veröffentlicht.
