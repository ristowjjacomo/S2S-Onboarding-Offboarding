# Lauf-Bericht: Großer Lauf „Von vorne bis hinten, produktreif, bereit für Kontor“ · Abschluss

**Stand: 03.12.2026, 10:57 Uhr**

**Live-Seite:** https://ristowjjacomo.github.io/S2S-Onboarding-Offboarding/

## Kurz gesagt

Alle zehn Etappen sind fertig und gepusht. Nach dem Abschluss kamen deine fünf Entscheidungen: Die vier zur Sicht der Rollen sind umgesetzt, getestet und gepusht (Commit a2132fd). Der Live-Test in Firefox, WebKit, iPhone und Android ist nachgeholt. Der Prototyp ist bereit für den Durchgang mit der Personalabteilung, das ist der nächste Schritt (Entscheidung 5 = a).

## Zweiter Nachtrag: Stammdatenblatt je Rolle (Entscheidung 1 = b)

Umgesetzt und gepusht (Commit b35a408):

- **IT:** sieht auf dem Stammdatenblatt weder Probezeit noch Urlaub, keine private Mailadresse und keine Mobilnummer. Auch im Vorgang unter „Angaben“ steht keine Probezeit mehr. Statt der Kontaktdaten steht der Satz „Private Kontaktdaten sind für deine Rolle nicht sichtbar.“
- **Teamleitung:** sieht Probezeit und Urlaub, aber keine private Mailadresse und keine Mobilnummer.
- **Hardware und Lohn:** unverändert, sie sehen alles wie bisher. Dazu gab es keine Entscheidung. Falls Hardware auch weniger sehen soll, ist das dieselbe Liste.
- **Schalter für die IT:** In `js/app.js` steht `var IT_KONTAKT_ZEIGEN = false;`. Auf `true` gesetzt, sieht die IT Mailadresse und Mobilnummer wieder, Probezeit und Urlaub bleiben verborgen. Ich habe das einmal umgestellt und geprüft: Die IT sah die Kontaktdaten dann wieder. Danach habe ich den Schalter zurückgestellt.
- `docs/RECHTE.md` und `docs/DURCHGANG.md` sind angepasst. Entscheidung 2 = a: Die sechs offenen Befunde aus dem Durchgang bleiben bis nach dem Durchgang mit der Personalabteilung liegen.

**Tests lokal:** Logik 640 von 640. Formulare 586 von 586 und Fragebogen 266 von 266, beide wieder in allen vier Breiten. Entwürfe 41 von 41, Austritt 16 von 16, Chaos 19 von 19. Neu ist `tests/ablauf/rollen.py`, es prüft je Rolle, was auf dem Stammdatenblatt und im Vorgang steht: 10 von 10. Alle fünf Browser einzeln nacheinander: 433 von 433.

**Live geprüft:** Die Hauptdateien der Live-Seite sind Byte für Byte gleich mit dem Repo. `rollen.py` gegen die Live-Seite in Chrome: 9 von 10. Die eine rote Zeile ist „Keine Fehler in der Konsole“ und kommt vom Schutzprogramm auf dem Testrechner. Alle Prüfungen zur Sicht der Rollen sind live grün. WebKit live, wo das Schutzprogramm nicht eingreift: 87 von 87.

## Nachtrag: vier Entscheidungen umgesetzt

| Entscheidung | Was jetzt gilt |
|---|---|
| 1 = b: IT, Hardware und Lohn sehen nur eigene Schritte und die, auf die sie warten | Gilt im Zeitplan, auf der Übersicht und im Kalender. Die Entscheidung zur Probezeit sehen nur noch Personal und Teamleitung. Der Zeitplan sagt dazu, wie viele Schritte es insgesamt sind, zum Beispiel „7 von 25“. |
| 2 = b: Für Lohn sind Anschrift und Notfallkontakt verdeckt | Lohn deckt sie einzeln auf, mit Rückfrage und Vermerk im Verlauf. Personal sieht sie weiter offen. |
| 3 = b: Lohn sieht einen Wechsel | Ändern sich Stunden oder Beschäftigungsart, steht „Abrechnung anpassen“ für Lohn im Zeitplan. Einen reinen Teamwechsel sieht Lohn weiterhin nicht. |
| 4 = b: Nur die neue Teamleitung weist ein | Beim Wechsel in ein anderes Team hakt nur die neue Teamleitung „In die neuen Aufgaben einweisen“ ab. Bleibt das Team gleich, die bisherige. |

Eigene Festlegung dabei: Auf welche Schritte eine Rolle „wartet“, habe ich selbst festgelegt, weil es dazu keine Vorgabe gab. Die IT sieht beim Eintritt zum Beispiel Vertrag, Unterschrift und die Geräte-Schritte. Lohn sieht Vertrag und Fragebogen. Die Liste steht in `js/logik.js` unter `WARTET` und lässt sich leicht ändern. Bitte einmal von der Personalabteilung ansehen lassen.

Dazu: Auf dem Stammdatenblatt steht für Rollen ohne eigenen Schritt jetzt „Es läuft ein Vorgang, für deine Rolle steht darin kein Schritt“ statt „läuft kein Vorgang“. `docs/RECHTE.md` und `docs/DURCHGANG.md` sind angepasst.

## Vorab erledigt

- **Shells von gestern:** Es lief keine mehr. Es gab nichts zu beenden.
- **Live-Seite nach Commit 41b6285:** Die Seite lud, die sechs Hauptdateien waren Byte für Byte gleich mit dem Repo. Eintritt, Austritt, Wechsel und Fragebogen liefen live durch (343 von 349 Prüfungen). Die sechs roten Prüfungen kamen vom Schutzprogramm auf dem Testrechner und von einer Schwäche im Testwerkzeug, nicht von der Seite.

## Deine Entscheidungen aus dem letzten Bericht

| Frage | Antwort | Umgesetzt |
|---|---|---|
| 1. Reihenfolge | a: Etappe 4 bis 10 wie geplant | ja |
| 2. Lohn und geschützte Angaben | a: verdeckt, einzeln aufdecken | ja, so gebaut und in `docs/RECHTE.md` festgehalten |
| 3. Fragebogen für Minijob und Praktikum | a: gleicher Fragebogen für alle Angestellten | ja, so gebaut und in `docs/RECHTE.md` festgehalten |

## Etappenplan

- [x] **Etappe 1 Sichtbare Mängel**
- [x] **Etappe 2 Beschäftigungsarten und Arbeitszeit**
- [x] **Etappe 3 Stammdaten und Fragebogen**
- [x] **Etappe 4 Entwürfe**
- [x] **Etappe 5 Marktrecherche**
- [x] **Etappe 6 Gestaltung im S2S-Look**
- [x] **Etappe 7 Rechte und Kontor**
- [x] **Etappe 8 Durchgang mit Testpersonen**
- [x] **Etappe 9 Fehlerfreiheit**
- [x] **Etappe 10 Abschlussbericht**

Etappen 1 bis 3 stehen im Verlauf der `README.md`. Dieser Bericht beschreibt den Lauf von heute.

## Was in diesem Lauf gemacht wurde

### Etappe 4: Entwürfe

- Neue Seite „Entwürfe“ im Menü, mit Zähler. Mehrere angefangene Formulare liegen nebeneinander.
- „Weitermachen“ führt genau in den Schritt und das Feld, in dem du aufgehört hast.
- Die Übersicht nennt das zuletzt angefangene Formular.
- Löschen mit Rückfrage und „Rückgängig“. Ein Beispiel-Entwurf zeigt beim ersten Besuch, wie es aussieht.

### Etappe 5: Marktrecherche

- `docs/MARKT.md`: sieben Produkte im Vergleich, Tabelle, Datenkatalog je Angabe und Abgleich mit dem Prototyp. Die Angaben stammen aus den Dokumentationen der Hersteller, nicht aus eigenen Tests.

### Etappe 6: Gestaltung im S2S-Look

- Farben aus dem Logo, kühles Grau statt Beige, weiße Seitenleiste. Hell und dunkel sind durchgezogen.

### Etappe 7: Rechte und Kontor

- `docs/RECHTE.md`: Rollen, wer welche Seite sieht, wer was tun darf, drei Schutzstufen für Angaben, drei Wege für den echten Fragebogen, Abbildung auf Rollen in Entra, offene Fragen.
- `docs/KONTOR-EINBAU.md`: Aufbau der Dateien, woher welche Daten in Kontor kommen, was sich übernehmen lässt, was neu gebaut werden muss, eine Reihenfolge in sechs Stufen.
- `js/speicher.js`: Die eine Stelle, an der der Prototyp liest und schreibt. Sie zeigt, welche Daten die Oberfläche braucht, und lässt sich tauschen.
- IT, Hardware und Lohn sehen nur noch Vorgänge, in denen ein eigener Schritt steht.
- Der Kalender zeigt die Feiertage aller deutschen Standorte und schreibt dazu, wenn einer nur an einzelnen gilt. Für Fristen zählt weiter der Standort der Person.

### Etappe 8: Durchgang mit Testpersonen

- Vier Testpersonen haben den Prototyp bedient, ohne ihn zu kennen: Personal am Rechner, IT mit Hardware, Lohn und Teamleitung, die neue Person, und ein Durchgang nur am Handy. Es waren KI-Agenten, keine Menschen. Sie durften nur sehen, klicken und tippen.
- Fast alle Aufgaben wurden geschafft. 60 Befunde, davon 24 behoben. Die wichtigsten:
  1. Beim Austritt zeigte die Vorschau andere Termine und einen Schritt weniger als der spätere Zeitplan. Behoben, und ein Test fängt das künftig ab.
  2. Lohn und Teamleitung konnten auf dem Stammdatenblatt Geräte ausgeben. Behoben.
  3. Im Verlauf stand bei Geräte-Schritten die falsche Rolle. Behoben.
  4. Den Fragebogen konnte man ohne Begründung zurückgeben. Jetzt verlangt die Rückfrage einen Satz, und die neue Person liest ihn.
  5. Am Handy nahmen der Prototyp-Kasten und der Fuß des Formulars den halben Bildschirm. Beides ist jetzt klein, und nach „Weiter“ steht das Formular im Blick.
- Alles Weitere steht in `docs/DURCHGANG.md`, auch was die Testpersonen gut fanden und was offen blieb.

### Etappe 9: Fehlerfreiheit

- Alle Tests liegen im Repo unter `tests/`. Neu sind `browser.py` (fünf Browser, Kontrast, Tastatur), `chaos.py` (wildes Klicken und Tippen in jeder Rolle), `austritt.py`, `entwuerfe.py` und `bilder.py` (nimmt die Galerie neu auf).
- Alle 37 Seiten der Galerie sind neu aufgenommen, hell und dunkel. Sechs Seiten sind neu dabei.

## Testergebnis

Lokal, nach der letzten Änderung am Code (Commit a2132fd):

| Prüfung | Ergebnis |
|---|---|
| Logik (`tests/logik.test.html`) | 640 von 640, davon 20 neu für die vier Entscheidungen |
| Formulare (`formulare.py`) | 202 von 202 |
| Fragebogen (`fragebogen.py`) | 134 von 134 |
| Entwürfe (`entwuerfe.py`) | 41 von 41 |
| Austritt (`austritt.py`) | 16 von 16 |
| Chaos, 250 Aktionen je Rolle in sechs Rollen (`chaos.py`) | 19 von 19 |
| Chrome, Firefox, WebKit, iPhone, Android, einzeln nacheinander (`browser.py`) | 433 von 433 |

Formulare und Fragebogen liefen nach dieser letzten Änderung in der schnellen Fassung mit einer Breite (1440 Pixel). In allen vier Breiten liefen sie zuletzt vor den vier Entscheidungen: 586 von 586 und 266 von 266. Die vier Änderungen habe ich zusätzlich von Hand in der Oberfläche nachgeprüft, je Rolle.

`browser.py` prüft je Browser: Laden, Schrift, 14 Seiten hell und dunkel ohne seitliches Scrollen und mit ausreichendem Kontrast, die Abläufe Eintritt, Austritt, Wechsel, Entwürfe und Fragebogen, Abhaken und Rückgängig, Tastatur oder Handy-Menü, die Logik-Tests, Konsole und fremde Anfragen.

**Nicht geprüft:**

- Echte Geräte. iPhone und Android sind Nachbildungen im Browser. WebKit ist die Technik von Safari, aber nicht Safari auf einem Mac.
- Vorlesehilfen. Geprüft sind Tastatur, Kontrast und Beschriftungen.
- Der Kontrast auf Flächen mit Farbverlauf oder Durchsicht. Der Prüfer überspringt sie.
- Menschen. Der Durchgang mit der Personalabteilung steht aus.

## Live-Seite

Geprüft nach dem Push von Commit a2132fd, jeder Browser einzeln nacheinander:

- Die acht geprüften Dateien der Live-Seite sind Byte für Byte gleich mit dem Repo.

| Browser | Live | Lokal |
|---|---|---|
| Firefox | 86 von 87 | 87 von 87 |
| WebKit (Technik von Safari) | 87 von 87 | 87 von 87 |
| iPhone (Nachbildung, WebKit) | 86 von 86 | 86 von 86 |
| Android (Nachbildung, Chrome) | 84 von 86 | 86 von 86 |
| Chrome | 85 von 87 | 87 von 87 |

- In jedem Browser liefen live durch: Laden, alle 14 Seiten hell und dunkel, Kontrast, Eintritt, Austritt, Wechsel, Entwürfe, Fragebogen und die Logik-Tests (640 von 640).
- Alle roten Zeilen sind dieselben zwei Prüfungen: „Keine Fehler in der Konsole“ und „Keine fremden Anfragen“. Sie kommen vom Schutzprogramm auf dem Testrechner. Es fügt in Chrome und Firefox eigene Skripte in die Seite ein. Die Android-Nachbildung läuft mit Chrome und ist deshalb auch betroffen. WebKit und die iPhone-Nachbildung zeigen die Seite unverändert und sind ganz grün. Lokal sind beide Prüfungen in allen Browsern grün.
- Der Speicher hat diesmal gereicht, kein Lauf wurde abgebrochen.

## Eigene Entscheidungen mit Begründung

1. **Vorschau und Zeitplan aus derselben Rechnung.** Was du bestätigst, muss das sein, was du bekommst.
2. **Zurückgeben nur mit Grund.** Sonst braucht es doch wieder eine Mail. Der Hinweis im Feld warnt davor, geschützte Angaben in den Satz zu schreiben.
3. **Geräte ausgeben nur für Personal, IT und Hardware.** Lohn und Teamleitung haben die Geräteliste nicht, also auch nicht das Ausgeben.
4. **Im Verlauf steht, wer geklickt hat,** nicht wem der Schritt gehört.
5. **Der Kalender zeigt alle deutschen Standorte.** Ein Feiertag, der nur an einem Standort gilt, steht mit Ortsangabe da und färbt den Tag nicht als frei.
6. **Am Handy ist die Erklärung im Prototyp-Kasten ausgeblendet.** Der Kasten kostete sonst ein Viertel des Bildschirms. In Kontor gibt es ihn nicht.
7. **„Später“ statt „Nächste Woche“** für alles, was mehr als sieben Tage entfernt ist.
8. **Testpersonen als KI-Agenten.** Das findet Widersprüche und kaputte Stellen schnell. Es ersetzt nicht den Durchgang mit Menschen, und so steht es auch in `docs/DURCHGANG.md`.

## Offene Punkte

- Sechs Befunde aus dem Durchgang sind nicht behoben. Sie stehen in `docs/DURCHGANG.md` unter „Offen geblieben“ und kommen nach dem Durchgang mit der Personalabteilung dran (Entscheidung 2 = a).
- Die Liste, auf welche Schritte IT, Hardware und Lohn warten, ist meine Festlegung und noch nicht von der Personalabteilung bestätigt.
- Die Tour ist für alle Rollen die von Personal.
- Hinweise an Schritten sprechen immer Personal an, auch wenn eine andere Rolle sie liest.
- Feiertage im Ausland kennt der Prototyp nicht.
- Der BIC-Vorschlag kennt nur wenige Beispiel-Bankleitzahlen.
- Mails, Erinnerungen und der Fragebogen-Link sind nur angedeutet. Es wird nichts versendet.
- Rollen sind im Prototyp eine Ansicht und kein Schutz.
- Die Marktrecherche und die Rechtsgrundlagen sind nicht juristisch geprüft.

## Fragen an die Personalabteilung

1. Soll das Geschlecht immer abgefragt werden oder nur, wenn noch keine Sozialversicherungsnummer vorliegt?
2. Wollt ihr die freiwillige Frage nach der Schwerbehinderung schon vor dem ersten Tag stellen?
3. Fehlt etwas aus eurem heutigen Personalfragebogen?
4. Soll Lohn und Buchhaltung in Kontor arbeiten oder weiter nur in Kenjo?
5. Darf die Teamleitung das Geburtsdatum sehen?
6. Wer außer Personal darf sehen, warum jemand geht?

## Fragen an den Kontor-Entwickler

1. Wo liegt heute der Stand der Schritte beim Offboarding, und kann dieser Ort auch Vorgänge, Vorlagen und Verlauf tragen? Siehe `docs/KONTOR-EINBAU.md`, Kapitel 4.
2. Welchen Kenjo-Tarif hat das Unternehmen, und gehört die Schnittstelle dazu?
3. Welche Graph-Berechtigungen hat Kontor schon?
4. Gibt es Hardware als eigene Gruppe in Entra?

## Entscheidungen für dich

Die zwei Entscheidungen aus dem letzten Nachtrag sind getroffen (1 = b, 2 = a), 1 ist umgesetzt. Offen bleibt eine kleine Frage:

1. **Soll Hardware auf dem Stammdatenblatt weniger sehen?** Hardware sieht heute Probezeit, Urlaub, private Mailadresse und Mobilnummer.
   1. So lassen (so gebaut).
   2. Wie die IT, nur mit Kontaktdaten, weil Hardware beim Versand nach Hause die Person erreichen muss (meine Empfehlung).
   3. Wie die IT, ganz ohne.
