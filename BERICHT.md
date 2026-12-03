# Lauf-Bericht: Großer Lauf „Von vorne bis hinten, produktreif, bereit für Kontor“ · Abschluss

**Stand: 03.12.2026, 09:15 Uhr**

**Live-Seite:** https://ristowjjacomo.github.io/S2S-Onboarding-Offboarding/

## Kurz gesagt

Alle zehn Etappen sind fertig und gepusht. Der Prototyp ist bereit für den Durchgang mit der Personalabteilung. Für den Einbau in Kontor liegen drei Dokumente bereit: Rechte, Einbau und Marktvergleich. Offen sind fünf Entscheidungen, sie stehen am Ende.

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

Lokal, nach der letzten Änderung am Code:

| Prüfung | Ergebnis |
|---|---|
| Logik (`tests/logik.test.html`) | 620 von 620 |
| Formulare, vier Breiten (`formulare.py`) | 586 von 586 |
| Fragebogen, vier Breiten (`fragebogen.py`) | 266 von 266 |
| Entwürfe (`entwuerfe.py`) | 41 von 41 |
| Austritt (`austritt.py`) | 16 von 16 |
| Chaos, 250 Aktionen je Rolle in sechs Rollen (`chaos.py`) | 19 von 19 |
| Chrome, Firefox, WebKit, iPhone, Android (`browser.py`) | 432 von 433, nach Korrektur einer Testannahme WebKit allein 87 von 87 |

Die eine rote Zeile im Gesamtlauf der Browser war keine Schwäche der Seite: WebKit überspringt bei der Tab-Taste Links, wie Safari in der Grundeinstellung. Der Test prüft den Sprunglink dort jetzt direkt.

`browser.py` prüft je Browser: Laden, Schrift, 14 Seiten hell und dunkel ohne seitliches Scrollen und mit ausreichendem Kontrast, die Abläufe Eintritt, Austritt, Wechsel, Entwürfe und Fragebogen, Abhaken und Rückgängig, Tastatur oder Handy-Menü, die Logik-Tests, Konsole und fremde Anfragen.

Die Prüfung der Live-Seite nach dem letzten Push steht unten unter „Live-Seite“.

**Nicht geprüft:**

- Echte Geräte. iPhone und Android sind Nachbildungen im Browser. WebKit ist die Technik von Safari, aber nicht Safari auf einem Mac.
- Vorlesehilfen. Geprüft sind Tastatur, Kontrast und Beschriftungen.
- Der Kontrast auf Flächen mit Farbverlauf oder Durchsicht. Der Prüfer überspringt sie.
- Menschen. Der Durchgang mit der Personalabteilung steht aus.

## Live-Seite

Geprüft nach dem Push von Commit d8c7c36:

- Die sieben Hauptdateien der Live-Seite sind Byte für Byte gleich mit dem Repo.
- **Chrome live: 85 von 87.** Laden, alle 14 Seiten hell und dunkel, Kontrast, Eintritt, Austritt, Wechsel, Entwürfe, Fragebogen, Tastatur und die Logik-Tests (620 von 620) sind grün. Die zwei roten Zeilen sind „Keine Fehler in der Konsole“ und „Keine fremden Anfragen“. Beide kommen vom Schutzprogramm auf dem Testrechner. Es fügt in Chrome eigene Skripte in die Seite ein. Lokal sind beide Prüfungen grün.
- **Firefox, WebKit, iPhone und Android live: nicht geprüft.** Der Lauf wurde abgebrochen, weil dem Testrechner der Arbeitsspeicher ausging. Dabei wurden auch der lokale Testserver und der Test-Browser beendet. Ich habe den Lauf nicht neu gestartet. Lokal sind alle fünf Browser grün, und die Live-Dateien sind dieselben.

Zum Nachholen: `python tests/ablauf/browser.py https://ristowjjacomo.github.io/S2S-Onboarding-Offboarding/index.html firefox,webkit,iphone,android`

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

- Der Live-Test in Firefox, WebKit, iPhone und Android ist nachzuholen, siehe oben.
- Zehn Befunde aus dem Durchgang sind nicht behoben. Sie stehen in `docs/DURCHGANG.md` unter „Offen geblieben“. Vier davon brauchen eine Entscheidung, siehe unten.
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

1. **Was sehen IT, Hardware und Lohn im Zeitplan eines Vorgangs?**
   1. Alle Schritte, wie jetzt. Jeder sieht, wo der Vorgang steht (so gebaut).
   2. Nur die eigenen Schritte und die, auf die sie warten. Schritte wie „Entscheidung zur Probezeit“ bleiben Personal vorbehalten (meine Empfehlung).
   3. Nur die eigenen Schritte.
2. **Was sieht Lohn vom Fragebogen offen?**
   1. Wie jetzt: Geburtsdatum, Anschrift, Notfallkontakt, Geschlecht und Krankenkasse offen. Steuer-ID, Sozialversicherungsnummer, Kinder und IBAN verdeckt (so gebaut).
   2. Zusätzlich Anschrift und Notfallkontakt verdeckt, weil Lohn sie selten braucht (meine Empfehlung).
3. **Soll Lohn einen Wechsel sehen?**
   1. Nein, Personal gibt Bescheid (so gebaut).
   2. Ja, mit einem eigenen Schritt „Abrechnung anpassen“, wenn sich Stunden oder Art ändern (meine Empfehlung).
4. **Wer weist beim Wechsel in die neuen Aufgaben ein?**
   1. Beide Teamleitungen dürfen abhaken (so gebaut).
   2. Nur die neue Teamleitung (meine Empfehlung).
5. **Wie geht es weiter?**
   1. Durchgang mit der Personalabteilung am Prototyp, danach die Abnahme (meine Empfehlung).
   2. Erst die zehn offenen Befunde beheben, dann der Durchgang.
   3. Erst das Gespräch mit dem Kontor-Entwickler über `docs/KONTOR-EINBAU.md`, Kapitel 4.
