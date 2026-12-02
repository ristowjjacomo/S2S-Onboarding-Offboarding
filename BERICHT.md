# Lauf-Bericht: Großer Lauf „Fertiges Produkt“

**02.12.2026, 19:25 Uhr (Start des Laufs, der Bericht wächst mit jeder Etappe)**

**Live-Seite:** https://ristowjjacomo.github.io/S2S-Onboarding-Offboarding/

## Etappenplan

- [x] **Vorab (teils):** Entscheidungen aus dem letzten Lauf umsetzen (A = 3 Hinweis im Formular, C = 2 und 3), Ergänzung zum Nachweisgesetz in `docs/RECHERCHE.md`
- [x] **Etappe 1 Gestaltung:** Befunde je Seite, Typo-Skala, ruhige Flächen, Illustrationen, Avatare, Startseite als Tagesüberblick, dunkles Design
- [x] **Etappe 2 Übersichtlichkeit:** Phasen einklappen, Filter „nur Pflichtschritte“, Kalender (Woche und Monat), Druckansicht
- [ ] **Etappe 3 Rollen:** Umschalter „Ansicht als“ für Personal, IT, Hardware, Lohn und Buchhaltung, Teamleitung
- [ ] **Etappe 4 Fehlende Abläufe:** Versand mit Geräteliste, Arbeitserlaubnis als Frage, Willkommensmail mit Vorschau, Vertragsstatus, jährliche Wiederholungen
- [ ] **Etappe 5 Sprache und Hilfe:** Texte, „Was bedeutet das?“, Tour
- [ ] **Etappe 6 Qualität:** alle Prüfungen lokal und live, Firefox, WebKit, Handy-Emulation, Barrierefreiheit, Screenshots mit Galerie
- [ ] **Etappe 7 Bericht**

Der Skill `frontend-design` ist auf diesem Rechner nicht installiert. Die Gestaltung folgt deshalb den Regeln aus `CLAUDE.md` und eigenen Befunden. Der Skill `humanizer` ist geladen.

---

Stand des vorigen Laufs (wird in Etappe 7 ersetzt):


**02.12.2026, 19:15 Uhr**

**Live-Seite:** https://ristowjjacomo.github.io/S2S-Onboarding-Offboarding/

## Was in diesem Lauf gemacht wurde

Deine Entscheidungen aus dem letzten Lauf sind umgesetzt: A, B, C, E und F bleiben wie gebaut. Für D heißen die Unternehmen jetzt erfunden (zum Beispiel „Nordlicht Software“, „Pixelwerk“), die Mail-Endung ist `@nordlicht.example`. Der Aufbau der Listen ist gleich geblieben.

### 1. Recherche

[`docs/RECHERCHE.md`](docs/RECHERCHE.md) beschreibt, was beim Eintritt, Austritt und Wechsel üblich und in Deutschland vorgeschrieben ist. Jede Pflicht hat Quelle, Link und Stand. Am Ende steht der Abgleich mit unseren bisherigen Checklisten und eine Liste, was unsicher ist. Oben steht deutlich: keine Rechtsberatung, die Personalabteilung prüft es.

Die wichtigsten Ergebnisse:

- **Vertragsbedingungen:** Gehalt und Arbeitszeit müssen am ersten Arbeitstag schriftlich vorliegen, das meiste andere nach 7 Tagen, der Rest nach einem Monat. Seit 2025 reicht eine Datei per Mail mit Empfangsbestätigung.
- **Befristung und Kündigung brauchen Papier** mit Unterschrift. Eine Mail oder ein Scan reicht nicht. Bei der Befristung muss das vor dem ersten Arbeitstag erledigt sein.
- **Krankenkasse:** Anmeldung spätestens 6 Wochen nach dem ersten Tag, Abmeldung spätestens 6 Wochen nach dem letzten.
- **Arbeitsschutz:** Einweisung vor Aufnahme der Arbeit, auch für den Arbeitsplatz zuhause und bei neuen Aufgaben. Dazu das Angebot einer Augenuntersuchung.
- **Werkstudenten:** Die Immatrikulationsbescheinigung ist für jedes Semester neu nötig.
- **Wechsel:** Wesentliche Änderungen müssen spätestens am Tag des Wechsels schriftlich mitgeteilt sein.
- **Postfach nach dem Austritt:** Eine Datenschutzbehörde rät davon ab, dass andere das Postfach weiter lesen. Das betrifft unseren Schritt „Mails für das Team aufheben“. Siehe Entscheidung A.
- Ein Raster aus 30, 60 und 90 Tagen steht in keiner Quelle. Empfohlen sind Gespräche nach etwa zwei und sechs Wochen.

### 2. Checklisten erweitert

| Checkliste | Vorher | Jetzt | Davon Pflicht |
|---|---|---|---|
| Eintritt | 15 Schritte | 31 Schritte | 11 |
| Austritt | 13 Schritte | 26 Schritte | 8 |
| Wechsel | 6 Schritte | 9 Schritte | 2 |

- Jeder Schritt hat eine Phase, eine Zuständigkeit, eine Fälligkeit, eine Bedingung und einen Satz „Warum?“.
- Neue Zuständigkeit **Lohn und Buchhaltung**, zum Beispiel für die Anmeldung bei der Krankenkasse. Diese Schritte hakst du nicht selbst ab, du kannst erinnern.
- Neue Bedingungen: nur Angestellte mit Lohn bei uns, nur Freelancer, nur über Dienstleister im Ausland, nur bei Befristung, nur Homeoffice und Hybrid, nur Kündigung und Aufhebungsvertrag, nicht bei Ruhestand.
- Schritte, die das Gesetz vorgibt, tragen eine kleine Markierung **„§ Pflicht“**. Ein Klick zeigt Grund, Frist und Quelle in einfachen Worten, bei manchen auch die Termine für genau diese Person.
- Was in Kenjo passiert, trägt den Hinweis **„in Kenjo erledigen“**. Kontor speichert weiter keine Personaldaten.
- Wer einen Pflichtschritt aus der Checkliste nimmt, bekommt vorher einen Hinweis.
- **Werkstudenten:** Auf der Übersicht steht neben dem Arbeitsplan die Immatrikulation. 30 Tage vor dem neuen Semester wird sie gelb, ein Klick auf „Liegt vor“ notiert die neue Bescheinigung.
- **Fristen:** `logik.js` rechnet acht gesetzliche Fristen aus. Rutscht ein Schritt hinter seine Frist, zieht der Zeitplan ihn auf den letzten Werktag davor. Am Schritt steht „spätestens am …“.

### 3. Phasen in der Oberfläche

- Im Zeitplan stehen die Schritte nach Phasen gruppiert. Oben zeigt eine Leiste, welche Phase läuft, was vorbei ist und was kommt, mit einem Satz dazu. Ein Klick auf eine Phase springt zu ihren Schritten.
- Auf der Übersicht zeigt die neue Karte „Laufende Vorgänge“ bei jedem Vorgang die aktuelle Phase. Die Liste der Vorgänge zeigt sie auch.
- Die Checklisten sind nach Phasen sortiert.
- Eintritt: Vor dem ersten Tag, Erster Tag, Erste Woche, Orientierung, Bis Ende der Probezeit. Austritt: Austritt steht fest, Übergabe, Letzter Tag, Nachbereitung. Wechsel: Vorbereitung, Tag des Wechsels, Danach.

### 4. Beispieldaten

| Phase | Person im Beispiel |
|---|---|
| Vor dem ersten Tag | Lena Hoffmann (05.01.2027), Tim Becker, Werkstudent (28.12.2026) |
| Erste Woche | Elif Demir (seit 30.11.2026) |
| Orientierung | Hannah Scholz (seit 05.10.2026) |
| Kurz vor Ende der Probezeit | David Krüger (seit 22.06.2026) |
| Austritt in der Übergabe | Sara Yilmaz (letzter Tag 31.12.2026) |
| Austritt in der Nachbereitung | Oliver Sommer (letzter Tag 27.11.2026) |
| Wechsel in der Vorbereitung | Jonas Weber (16.12.2026) |

Alle Namen sind erfunden.

### Unterwegs gefunden und behoben

- Nach dem Umstellen der Daten hätte die Seite gespeicherte Klicks nicht wieder geladen. Der Ablauftest hat das gezeigt, es ist behoben.
- Die Phasenleiste ragte am Handy seitlich heraus. Sie bricht jetzt um und steht am Handy untereinander.

## Testergebnis

| Prüfung | Lokal | Live-Seite |
|---|---|---|
| Ablauftest mit falschen Eingaben (bisherige Prüfungen) | 107 von 107 | 107 von 107 |
| Neue Prüfungen für Phasen, Pflichtschritte, Fristen, Lohn, Immatrikulation | 51 von 51 | 51 von 51 |
| `tests/logik.test.html` (vorher 134 Fälle, jetzt 204) | 204 von 204 grün | 204 von 204 grün |
| Zehn Breiten von 360 bis 1440 Pixel, hell und dunkel, 15 Seiten und Formulare | 0 Probleme | fünf Breiten im neuen Test, 0 Probleme |
| Konsole und fremde Anfragen | keine Fehler, keine fremde Anfrage | siehe Hinweis |

Hinweis wie im letzten Lauf: Auf dem Testrechner schaltet sich ein Schutzprogramm in verschlüsselte Verbindungen ein und hängt an die Live-Seite ein eigenes Skript. Der Test zählt das getrennt (33 Anfragen, 4 Meldungen). Von der Seite selbst kommt keine fremde Anfrage.

Die Bilder in `docs/screenshots/` sind neu, dazu drei neue Motive: Austritt mit Phasen, Pflicht mit Grund und Quelle, Zeitplan am Handy.

Nicht getestet: ein echtes Handy, Safari, Firefox, ein Vorleseprogramm. Die Links zu den Quellen hat der Test nicht einzeln aufgerufen.

## Offene Punkte

- Die Recherche ist nicht juristisch geprüft. Was unsicher ist, steht in Abschnitt 8 von `docs/RECHERCHE.md`.
- Recht außerhalb Deutschlands ist nicht recherchiert. Feiertage gibt es weiter nur für Deutschland.
- Jährliche Wiederholungen (Arbeitsschutz, Augenuntersuchung) sind noch kein eigener Ablauf.
- Die Formulare fragen die Staatsangehörigkeit nicht ab. Der Schritt zur Arbeitserlaubnis erscheint deshalb bei allen Angestellten und wird abgehakt, wenn er nicht zutrifft.
- „Gerät nach Hause schicken“ hängt noch nicht an der Geräteliste.

## Offene Fragen an die Personalabteilung

1. Stimmt die Recherche mit eurer Praxis überein? Bitte `docs/RECHERCHE.md` gegenlesen, am besten mit Steuerberatung oder Rechtsberatung.
2. Macht ihr die Lohnabrechnung selbst oder ein Steuerbüro? Davon hängt ab, wer die Schritte von „Lohn und Buchhaltung“ erledigt und wie die Erinnerung dort ankommt.
3. Dürfen andere das Postfach einer ausgeschiedenen Person lesen? Was sagt euer Datenschutzbeauftragter? Wenn ja: wie lange?
4. Gibt es bei euch eine unterschriebene Verpflichtung auf Vertraulichkeit, und wann wird sie unterschrieben?
5. Wer führt die Einweisung in den Arbeitsschutz durch, und wo wird sie festgehalten? Gibt es sie auch für den Arbeitsplatz zuhause?
6. Bietet ihr die Augenuntersuchung schon an? Über welchen Betriebsarzt?
7. Wer erledigt bei Personen über einen Dienstleister im Ausland (EOR) was? Welche unserer Schritte übernimmt der Dienstleister?
8. Wie geht ihr mit Freelancern um: Gibt es eine Prüfung, ob jemand wirklich selbstständig ist?
9. Wie oft führt ihr Gespräche in der Probezeit, und wann fällt die Entscheidung? Im Prototyp: nach einer, sechs und zwölf Wochen, Einschätzung sechs Wochen vor dem Ende.
10. Wie lange bewahrt ihr Personalakten nach dem Austritt auf? Im Prototyp: Lohnunterlagen 6 Jahre, übrige Akte 3 Jahre.
11. Gibt es einen Betriebsrat? Dann fehlen Schritte bei Einstellung, Wechsel und Kündigung.
12. Gilt das Büro Cham für Deutschland oder die Schweiz? Im Prototyp ist beides wählbar.
13. Was bedeutet der Teamname „Development-Free“?
14. Wollt ihr ehemalige Kolleginnen und Kollegen als Kontakte behalten? Dafür braucht es eine Einwilligung.

## Entscheidungen für den Projektleiter

**A. Schritt „Mails für das Team aufheben“ beim Austritt**

1. So lassen wie jetzt: Der Schritt bleibt wählbar, mit Enddatum nach 90 Tagen und der Bitte, private Mails vorher zu löschen. Die Personalabteilung klärt es mit dem Datenschutz. *(empfohlen bis zur Klärung)*
2. Den Schritt streichen und nur noch die Abwesenheitsnotiz mit neuem Ansprechpartner anbieten. Das entspricht dem Rat der Behörde.
3. Den Schritt behalten, aber im Formular einen deutlichen Hinweis auf die Bedenken zeigen.

**B. Zuständigkeit „Lohn und Buchhaltung“**

1. Als eigene Zuständigkeit behalten. *(empfohlen, so gebaut)*
2. Mit „Personal“ zusammenlegen, falls dieselben Personen das erledigen.
3. In „extern“ umbenennen, falls ein Steuerbüro die Abrechnung macht.

**C. Wie viele Schritte soll ein Zeitplan zeigen?**

1. Alle Schritte zeigen, nach Phasen gruppiert. *(so gebaut)*
2. Vergangene Phasen eingeklappt zeigen, sobald dort alles erledigt ist. Das macht lange Zeitpläne kürzer. *(empfohlen für den nächsten Lauf)*
3. Zusätzlich einen Filter „nur Pflichtschritte“ anbieten.

**D. Gespräche in Orientierung und Probezeit**

1. Wie gebaut: nach einer, sechs und zwölf Wochen, Einschätzung sechs Wochen vor Ende der Probezeit, Entscheidung drei Wochen vorher. *(empfohlen)*
2. Zurück zum alten Raster mit 7 und 30 Tagen.
3. Die Personalabteilung nennt ihre eigenen Abstände, wir tragen sie ein.

**E. Wie streng ist die Pflicht-Markierung?**

1. Nur als Hinweis, wie gebaut. Pflichtschritte lassen sich nach einer Rückfrage aus der Checkliste nehmen. *(empfohlen für den Prototyp)*
2. Pflichtschritte lassen sich nicht herausnehmen.
3. Zusätzlich eine eigene Kachel „Pflichtschritte überfällig“ auf der Übersicht.

**F. Prüfung der Recherche**

1. Die Personalabteilung liest gegen und meldet Abweichungen. *(empfohlen als erster Schritt)*
2. Zusätzlich prüft eine Fachanwältin oder ein Fachanwalt für Arbeitsrecht vor dem Einbau in Kontor.
3. Die Pflicht-Markierungen bleiben bis zur Prüfung ausgeblendet.

**G. Nächster Lauf**

1. Rückmeldungen der Personalabteilung einarbeiten, sobald sie da sind. *(empfohlen)*
2. Rollenwechsel bauen: Ansicht für IT, Hardware, Lohn und Teamleitung mit jeweils eigenen Aufgaben.
3. Jährliche Wiederholungen aufnehmen (Arbeitsschutz, Augenuntersuchung), unabhängig von Eintritt und Austritt.
