# Lauf-Bericht: Großer Lauf „Von vorne bis hinten, produktreif, bereit für Kontor“

**02.12.2026, 21:35 Uhr (Start des Laufs, der Bericht wächst mit jeder Etappe)**

**Live-Seite:** https://ristowjjacomo.github.io/S2S-Onboarding-Offboarding/

## Entscheidungen aus dem letzten Bericht

1 = 2 (Tests nach `tests/ablauf/`), 2 = 1, 3 = 2 (IT, Hardware und Lohn sehen nur Vorgänge mit eigenem Schritt), 4 = 1, 5 = 2 (Outlook-Entwurf), 6 = 3 (Feiertag am Standort der Person), 7 = Richtung behalten, moderner und klarer im S2S-Look, 8 = dieser Lauf, danach Abnahme.

## Etappenplan

- [x] **Etappe 1 Sichtbare Mängel:** alles auf einer Höhe, Inter überall, freie Reihenfolge in allen Formularen. Neuer Test `tests/ablauf/formulare.py`, lokal 363 von 363 in vier Breiten.
- [x] **Etappe 2 Beschäftigungsarten und Arbeitszeit:** Arten, Stunden, Verteilung, Urlaub, Azubis, Jugendarbeitsschutz, Wechsel der Art. Neue Datei `js/regeln.js`, neuer Schritt „Arbeitszeit“, Seite „Einstellungen“. Logik-Tests 502 von 502, Formulare 586 von 586 in vier Breiten.
- [ ] **Etappe 3 Stammdaten:** Fragebogen aus Sicht der neuen Person, Prüfziffern, Datenstufen, maskierte Anzeige
- [ ] **Etappe 4 Entwürfe:** mehrere Entwürfe, „Gespeichert um“, Seite „Entwürfe“, weitermachen
- [ ] **Etappe 5 Marktrecherche:** `docs/MARKT.md`
- [ ] **Etappe 6 Gestaltung im S2S-Look:** Farben aus dem Logo, Knopfsystem, Masken
- [ ] **Etappe 7 Rechte und Kontor:** `docs/RECHTE.md`, `docs/KONTOR-EINBAU.md`, `js/speicher.js`
- [ ] **Etappe 8 Durchgang mit Testpersonen:** `docs/DURCHGANG.md`
- [ ] **Etappe 9 Fehlerfreiheit:** Tests ins Repo, alle Browser, Chaos-Durchgang
- [ ] **Etappe 10 Bericht**

---

Stand des vorigen Laufs (wird in Etappe 10 ersetzt):

## Kurz gesagt

Alle sieben Etappen sind fertig, getestet und gepusht. Der Prototyp hat eine neue Gestaltung, einen Kalender, eine Druckansicht, fünf Rollen, fünf neue Abläufe, kleine Erklärungen an Fachbegriffen und eine neue Tour. Lokal bestehen alle Prüfungen in Chrome, Firefox, WebKit, auf dem iPhone und auf Android. Live gibt es eine einzige Abweichung, und die kommt vom Schutzprogramm auf dem Testrechner, nicht von der Seite (siehe „Testergebnis“).

## Etappenplan

- [x] **Vorab:** Entscheidungen aus dem letzten Lauf, Ergänzung zum Nachweisgesetz
- [x] **Etappe 1 Gestaltung**
- [x] **Etappe 2 Übersichtlichkeit**
- [x] **Etappe 3 Rollen**
- [x] **Etappe 4 Fehlende Abläufe**
- [x] **Etappe 5 Sprache und Hilfe**
- [x] **Etappe 6 Qualität**
- [x] **Etappe 7 Bericht**

## Was in diesem Lauf gemacht wurde

### Vorab

- **Entscheidung A = 3:** Der Schritt zum Postfach bleibt. Im Formular „Austritt melden“ steht jetzt ein freundlicher Hinweis zum Datenschutz: Im Postfach können private Mails liegen, deshalb liest nur eine Person mit, und nach drei Monaten schließt die IT das Postfach.
- **B, C, D, E, F:** bleiben wie entschieden und gebaut.
- **Nachweisgesetz:** `docs/RECHERCHE.md` nennt jetzt beide Ausnahmen von der Textform. Sie gilt nicht in den Branchen nach § 2a Schwarzarbeitsbekämpfungsgesetz, und die Person kann den Nachweis trotzdem schriftlich verlangen.

### Etappe 1: Gestaltung

Ich habe jede Seite als Bild angesehen und die Befunde aufgeschrieben, bevor ich etwas geändert habe.

| Befund vorher | Was jetzt anders ist |
|---|---|
| Jede Karte hatte einen Rahmen, dazu Trennlinien in den Listen. Die Seite wirkte wie ein Raster aus Kästen. | Karten liegen als ruhige weiße Flächen auf warmem Papierton. Rahmen gibt es im hellen Design keine mehr. |
| Auf der Startseite standen vier gleich laute Kennzahlen und eine Tabelle. | Die Startseite begrüßt mit Datum, nennt eine Hauptsache („Das steht heute an“) und zeigt Menschen als Karten mit Avatar, Phase und Fortschritt. |
| Im Zeitplan trug jede Zeile mehrere farbige Marken. Alles war gleich wichtig. | Eine Zeile zeigt Titel, Termin und Zuständigkeit. Nur Überfälliges fällt auf, mit einem roten Strich links. |
| Schrift 14 Pixel, Überschriften kaum größer als der Text. | Typo-Skala mit Inter: Text 15, Abschnitt 18, Seitentitel 32 Pixel. |
| Das Stammdatenblatt war durch eine alte Regel auf 46 Pixel gequetscht. | Fehler behoben, das Blatt nutzt die volle Breite. |
| Leere Zustände bestanden aus einem Symbol und einem Satz. | Acht eigene, einfarbige Zeichnungen in der Akzentfarbe (fertig, Pflanze, Kalender, Tür, Post, Gerät, Suche, leer). |
| Das dunkle Design war das helle mit umgedrehten Farben. | Eigene dunkle Töne, eigene Avatarfarben, geprüfte Kontraste. |

Vorher und nachher im Vergleich (hell):

| Seite | Vorher | Nachher |
|---|---|---|
| Übersicht | [Bild](docs/screenshots/vorher/01-uebersicht-hell.png) | [Bild](docs/screenshots/01-uebersicht-hell.png) |
| Übersicht, dunkel | [Bild](docs/screenshots/vorher/01-uebersicht-dunkel.png) | [Bild](docs/screenshots/01-uebersicht-dunkel.png) |
| Vorgänge | [Bild](docs/screenshots/vorher/02-vorgaenge-hell.png) | [Bild](docs/screenshots/02-vorgaenge-hell.png) |
| Zeitplan | [Bild](docs/screenshots/vorher/03-vorgang-zeitplan-hell.png) | [Bild](docs/screenshots/03-vorgang-zeitplan-hell.png) |
| Stammdatenblatt | [Bild](docs/screenshots/vorher/04-stammdatenblatt-hell.png) | [Bild](docs/screenshots/04-stammdatenblatt-hell.png) |
| Geräte | [Bild](docs/screenshots/vorher/08-geraete-hell.png) | [Bild](docs/screenshots/08-geraete-hell.png) |
| Checklisten | [Bild](docs/screenshots/vorher/09-checklisten-hell.png) | [Bild](docs/screenshots/09-checklisten-hell.png) |
| Übersicht am Handy | [Bild](docs/screenshots/vorher/10-handy-uebersicht-hell.png) | [Bild](docs/screenshots/10-handy-uebersicht-hell.png) |

Die [Galerie](docs/screenshots/index.html) zeigt die Paare nebeneinander.

### Etappe 2: Übersichtlichkeit

- **Phasen einklappen:** Erledigte Phasen sind im Zeitplan zu. Ein Klick auf die Zeile klappt sie auf.
- **Filter „Nur Pflichtschritte“** im Zeitplan.
- **Kalender** mit Monat und Woche: jede Fälligkeit, jeder erste und letzte Tag, jeder Wechsel. Ein Klick auf einen Termin öffnet den Vorgang. Am Handy startet der Kalender in der Wochenansicht. [Monat](docs/screenshots/17-kalender-monat-hell.png), [Woche](docs/screenshots/18-kalender-woche-hell.png)
- **Druckansicht:** Der Knopf „Drucken oder als PDF speichern“ öffnet den Druckdialog des Browsers. Das Druck-CSS blendet Menü und Knöpfe aus, klappt alle Phasen auf und setzt einen Kopf mit Name, Stand und Auswahl darüber. [Bild](docs/screenshots/23-druckansicht-hell.png)

### Etappe 3: Rollen

- Oben sitzt der Umschalter **„Ansicht als“**: Personal, IT, Hardware, Lohn und Buchhaltung, Teamleitung. Personal ist Standard.
- Jede Rolle sieht auf der Startseite ihre eigenen Aufgaben und hakt nur ihre Schritte ab. Seiten, die nicht zur Rolle gehören, erklären das freundlich und führen zurück.
- Die **Teamleitung** wählt zusätzlich ihren Namen und sieht dann nur ihr Team: wer kommt, wer geht, was sie selbst tun muss (Begrüßung, Einarbeitungsplan, Einweisung, Probezeitgespräch).
- Der Umschalter ist mit **„Nur im Prototyp“** gekennzeichnet. Daneben steht: „In Kontor gibt es diesen Umschalter nicht. Dort entscheidet deine Anmeldung, was du siehst und abhaken darfst.“
- Bilder: [IT](docs/screenshots/25-rolle-it-hell.png), [Hardware](docs/screenshots/26-rolle-hardware-hell.png), [Lohn](docs/screenshots/27-rolle-lohn-hell.png), [Teamleitung](docs/screenshots/28-rolle-teamleitung-hell.png), [gesperrte Seite](docs/screenshots/29-rolle-gesperrt-hell.png)

### Etappe 4: Fehlende Abläufe

- **Gerät nach Hause schicken:** Der Schritt ist mit der Geräteliste verknüpft. „Ist verschickt“ setzt das Gerät auf „Unterwegs“ und hakt den Schritt ab. „Ist angekommen“ setzt es auf „Ausgegeben“. Hakt das Hardware-Team den Schritt im Zeitplan ab, zieht die Geräteliste mit. [Bild](docs/screenshots/24-geraet-unterwegs-hell.png)
- **Arbeitserlaubnis:** Das Formular fragt „Braucht die Person eine Arbeitserlaubnis? Nein / Ja / Weiß ich noch nicht“. Der Schritt erscheint nur bei „Ja“ und „Weiß ich noch nicht“. Eine Staatsangehörigkeit steht nirgends. [Bild](docs/screenshots/05-neuer-eintritt-hell.png)
- **Willkommensmail:** „Mail ansehen“ zeigt die Vorschau mit gefüllten Platzhaltern (Vorname, erster Tag, Uhrzeit, Ort, vorgesetzte Person, Pate oder Patin). Personal passt den Text an oder ändert die Vorlage für alle. „Senden“ hakt den Schritt ab. Im Fenster steht, dass im Prototyp keine Mail rausgeht. [Bild](docs/screenshots/21-willkommensmail-hell.png)
- **Vertrag:** Am Schritt stehen drei Stufen (Entwurf, Zur Unterschrift, Unterschrieben). Bei Befristung erscheint der Hinweis „auf Papier unterschreiben, und zwar vor dem ersten Tag“. [Bild](docs/screenshots/20-vertrag-und-zeitplan-hell.png)
- **Jedes Jahr:** eigener Bereich mit Fälligkeit je Person für die Einweisung in den Arbeitsschutz, das Angebot der Augenuntersuchung, die Immatrikulation und den Arbeitsplan. Die Termine stehen auch im Kalender. [Bild](docs/screenshots/19-jedes-jahr-hell.png)

### Etappe 5: Sprache und Hilfe

- Alle neuen Texte sind kurz, in „du“ und ohne Fachsprache. Drei ältere Fehlermeldungen sagen jetzt, was zu tun ist („Bitte trage höchstens 48 ein“).
- **„Was bedeutet das?“:** 17 kurze Erklärungen, erreichbar direkt am Begriff, zum Beispiel Kenjo, Phase, Pflichtschritt, Probezeit, Befristung auf Papier, Arbeitsplan, Immatrikulation, Lizenz, Pate oder Patin. [Bild](docs/screenshots/22-was-bedeutet-das-hell.png)
- **Tour:** elf Stationen, neu dabei sind Kalender, „Jedes Jahr“ und „Ansicht als“.

### Etappe 6: Qualität

- `tests/logik.test.html` hat jetzt **281 Tests** (vorher 204). Neu sind Kalender, Rollen, Arbeitserlaubnis, Vertrag, Willkommensmail, „Jedes Jahr“, Geräte und Begriffe.
- Eine neue Ablaufprüfung mit 109 Punkten deckt alles aus diesem Lauf ab.
- Playwright mit Firefox und WebKit, dazu iPhone 14 und Pixel 7 in der Emulation. Die Browser liegen nur lokal im Benutzerordner, nichts davon ist im Repo.
- **axe-core** auf 16 Ansichten, hell und dunkel. Erster Lauf: drei Arten ernster Befunde. Alle sind behoben:
  - Kontrast: die Zahl im aktiven Filter, gedimmte Marken an erledigten Schritten, Tage des Nachbarmonats im Kalender
  - Beschriftung: Knöpfe, deren Name für Vorleseprogramme den sichtbaren Text nicht enthielt
  - Links im Fließtext waren nur an der Farbe erkennbar und sind jetzt unterstrichen
- **Tastatur:** Durchgang durch Abhaken, Mail-Fenster, Vertrag, Rollenwechsel, Kalender, „Jedes Jahr“, Suche und Tour. Dabei gefunden und behoben: Nach dem Rollenwechsel sprang der Fokus weg vom Umschalter.
- Am Handy war der Umschalter nur 36 Pixel hoch. Er hat jetzt 44.
- 62 neue Bilder in `docs/screenshots/` und die Galerie `docs/screenshots/index.html`.

## Testergebnis

### Lokal

| Prüfung | Ergebnis |
|---|---|
| Logik-Tests (`tests/logik.test.html`) | 281 von 281 |
| Abläufe, bisherige Prüfung | 108 von 108 |
| Phasen, Pflicht, Fristen, Lohn, Immatrikulation | 51 von 51 |
| Abläufe aus diesem Lauf | 109 von 109 |
| Chrome 158 | 51 von 51 |
| Firefox 159 | 51 von 51 |
| WebKit 27.2 (Safari-Engine) | 51 von 51 |
| iPhone 14 (WebKit, Emulation) | 43 von 43 |
| Pixel 7 (Chrome, Emulation) | 42 von 42 |
| axe-core, ernste Befunde | 0 |
| Breiten 360 bis 1440 Pixel, hell und dunkel | kein seitliches Scrollen |
| Konsole | keine Fehler |
| Fremde Anfragen | keine |

### Live

| Prüfung | Ergebnis |
|---|---|
| Logik-Tests | 281 von 281 |
| Abläufe, bisherige Prüfung | 108 von 108 |
| Phasen, Pflicht, Fristen, Lohn, Immatrikulation | 51 von 51 |
| Abläufe aus diesem Lauf | 108 von 109 |
| Chrome 158 | 50 von 51 |
| Firefox 159 | 50 von 51 |
| WebKit 27.2 | 51 von 51 |
| iPhone 14 | 43 von 43 |
| Pixel 7 | 41 von 42 |

Die fehlende Prüfung ist überall dieselbe: „Keine fremden Anfragen“. Ich bin dem nachgegangen:

- Auf dem Testrechner läuft ein Schutzprogramm, das verschlüsselte Verbindungen von Chrome und Firefox öffnet. Das Zertifikat der Live-Seite stammt in diesen Browsern vom Schutzprogramm, nicht von GitHub.
- Die Antwort, die Chrome und Firefox bekommen, ist 679 Zeichen länger als `index.html` im Repo. Der Unterschied ist ein eingefügtes Skript, das dann weitere Dateien nachlädt.
- WebKit läuft am Schutzprogramm vorbei, bekommt die Datei unverändert und meldet **null** fremde Anfragen. Lokal ist es in allen Browsern genauso.

Die Seite selbst macht also keine fremde Anfrage. Auf einem Rechner ohne dieses Programm habe ich das nicht geprüft.

### Was ich nicht geprüft habe

- **Echtes Safari, echtes iPhone, echtes Android-Gerät.** WebKit von Playwright ist die Safari-Engine, aber nicht Safari. Die Handys sind emuliert.
- **Vorleseprogramm.** axe findet nur, was sich automatisch erkennen lässt. Mit einem Screenreader hat niemand die Seite bedient.
- **Papierausdruck.** Die Druckansicht ist als PDF und mit Druck-CSS geprüft, nicht auf einem Drucker.
- **Tab-Reihenfolge in WebKit.** Die Engine überspringt Links beim Tabben, solange die Safari-Einstellung dafür aus ist. Der Sprunglink „Zum Inhalt springen“ ist dort deshalb nur direkt geprüft.

## Eigene Entscheidungen in diesem Lauf

Du warst nicht da, also habe ich entschieden. Alles lässt sich ändern.

1. **Warmer Papierton und größere Schrift.** Der Auftrag hieß „warm, ruhig, hochwertig“. Reines Weiß mit grauen Rahmen wirkt wie ein Admin-Werkzeug.
2. **Startseite mit Karten statt Tabelle,** Kennzahlen nur noch als leise Textlinks. Eine Hauptsache pro Seite.
3. **Die Begrüßung richtet sich nach der echten Uhrzeit,** das Datum bleibt das feste Heute des Prototyps. So wirkt die Seite lebendig, und die Beispiele bleiben stimmig.
4. **Phasen bleiben offen, solange du auf der Seite bist.** Im ersten Versuch klappte eine Phase zu, sobald ihr letzter Schritt abgehakt war. Das fühlte sich an, als verschwinde die Arbeit.
5. **Wochenansicht als Liste, nicht als sieben Spalten.** In Spalten waren die Texte abgeschnitten.
6. **Der Kalender zeigt Feiertage für Bayern.** Ein Kalender für alle Standorte gleichzeitig wäre unübersichtlich.
7. **Die Druckansicht übernimmt den gewählten Filter.** Wer „Nur Pflichtschritte“ wählt, druckt nur diese. Der Kopf nennt die Auswahl.
8. **Die Rolle wird gespeichert und bleibt nach dem Neuladen.** „Beispieldaten zurücksetzen“ stellt Personal wieder her.
9. **Personal hakt weiterhin auch Team-Schritte ab.** So war es bisher, und nicht jede Teamleitung wird Kontor nutzen.
10. **„Probezeitgespräch führen und Einschätzung an Personal geben“ liegt jetzt beim Team.** Im Auftrag stand das Probezeitgespräch bei der Teamleitung. Die Entscheidung zur Probezeit bleibt bei Personal.
11. **Wer sieht was:** Personen sehen alle Rollen, die Teamleitung nur ihr Team. Geräte sehen Personal, IT und Hardware. Formulare, Checklisten und „Jedes Jahr“ sieht nur Personal.
12. **Vorgewählte Teamleitung ist die, bei der gerade am meisten zu tun ist.** Sonst wäre die Ansicht beim ersten Umschalten leer.
13. **Arbeitserlaubnis ist Pflichtfeld,** aber „Weiß ich noch nicht“ ist eine gültige Antwort. So vergisst niemand die Frage.
14. **Der Vertragsstatus ist kein neues Feld.** Er ergibt sich aus den zwei vorhandenen Schritten (erstellt, abgelegt). Ein Klick auf eine Stufe setzt beide passend.
15. **Die Mail lässt sich nicht senden, solange ein Platzhalter in Klammern im Text steht.** Sonst ginge „Hallo {Vorname}“ raus.
16. **Die Vorlage der Mail gilt für alle** und liegt bei den Beispieldaten im Browser.
17. **Fristen bei „Jedes Jahr“:** Arbeitsschutz alle zwölf Monate. Augenuntersuchung nach dem ersten Jahr, danach alle drei Jahre. „Bald fällig“ heißt 30 Tage vorher, bei Immatrikulation und Arbeitsplan 14 Tage. Die Abstände für die Augenuntersuchung sind übliche Praxis, keine feste gesetzliche Frist. Siehe Entscheidung 4 unten.
18. **Am Handy startet der Kalender in der Wochenansicht.** Ein Monat mit Einträgen ist auf 390 Pixeln nicht lesbar.
19. **Der Skill `frontend-design` ist nicht installiert.** Die Gestaltung folgt `CLAUDE.md` und den Befunden oben. `humanizer` war geladen.
20. **Das Zertifikat des Schutzprogramms habe ich nicht umgangen.** Eine Abkürzung, die die Zertifikatsprüfung abschaltet, wurde abgelehnt. Die Live-Tests laufen mit normaler Prüfung.

## Offene Punkte

- **Die Ablaufprüfungen und die Playwright-Tests liegen nicht im Repo.** Sie brauchen Python und Playwright, und das Repo soll ohne Abhängigkeiten bleiben. Im Repo liegt nur `tests/logik.test.html`. Siehe Entscheidung 1.
- **Rollen sind eine Ansicht, kein Schutz.** Die Daten liegen im Browser, jeder kann umschalten. In Kontor muss die Anmeldung das regeln.
- **Die Willkommensmail wird nicht versendet** und „Jedes Jahr“ schickt keine Erinnerung. Beides ist im Prototyp nur angedeutet.
- **Die gespeicherten Beispieldaten haben eine neue Version.** Wer den Prototyp schon offen hatte, startet einmal mit frischen Beispieldaten. Eigene Klicks von vorher sind weg.
- **Die Fristen in „Jedes Jahr“ sollte die Personalabteilung bestätigen,** vor allem die Abstände bei der Augenuntersuchung.
- **Feiertage im Kalender gelten nur für Bayern.**
- Aus dem vorigen Lauf weiter offen: fachliche Abnahme der Checklisten durch die Personalabteilung und die rechtliche Prüfung der Pflicht-Markierungen. Der Prototyp ist keine Rechtsberatung.

## Entscheidungen für dich

**1. Wohin mit den Ablauf- und Browser-Tests?**
1. Nur lokal lassen, wie jetzt. Das Repo bleibt ohne Abhängigkeiten.
2. In einen Ordner `tests/ablauf/` legen, mit kurzer Anleitung. Die Seite selbst braucht sie nicht, aber das Repo enthält dann Python-Skripte.
3. Zusätzlich bei jedem Push automatisch auf GitHub laufen lassen.

Meine Empfehlung: 2. Die Tests sind die halbe Arbeit dieses Laufs und sollten nicht auf einem Rechner liegen.

**2. Rollen: Wer darf Team-Schritte abhaken?**
1. Personal und die Teamleitung, wie jetzt.
2. Nur die Teamleitung. Personal erinnert dann nur.
3. Nur Personal. Die Teamleitung sieht, hakt aber nichts ab.

Meine Empfehlung: 1, bis klar ist, ob alle Teamleitungen Kontor nutzen.

**3. Was sehen IT, Hardware und Lohn von den Personen?**
1. Die Personenliste und das Stammdatenblatt, wie jetzt.
2. Nur die Vorgänge, an denen sie einen Schritt haben.
3. Lohn sieht alles, IT und Hardware nur ihre Vorgänge.

Meine Empfehlung: 2. Das ist sparsamer mit Daten und passt zu „Kontor speichert keine Personaldaten“.

**4. Augenuntersuchung: welcher Abstand?**
1. Nach dem ersten Jahr, dann alle drei Jahre, wie jetzt.
2. Nur beim Eintritt anbieten, keine Wiederholung in Kontor.
3. Den Abstand legt die Personalabteilung mit dem Betriebsarzt fest, Kontor bekommt dafür ein Feld.

Meine Empfehlung: 3, sobald es in Kontor geht. Bis dahin 1.

**5. Willkommensmail in Kontor**
1. Kontor verschickt sie selbst von der Adresse der Person, die klickt.
2. Kontor öffnet einen fertigen Entwurf in Outlook, gesendet wird dort.
3. Kontor zeigt nur den Text zum Kopieren.

Meine Empfehlung: 2. Die Mail bleibt in den gesendeten Mails sichtbar, und Kontor braucht kein Recht zum Senden.

**6. Kalender: Feiertage**
1. Nur Bayern, wie jetzt.
2. Umschalter für das Bundesland.
3. Je Eintrag den Feiertag am Standort der Person zeigen.

Meine Empfehlung: 3. Die Fälligkeiten rechnen schon so, nur die Anzeige im Kalender nicht.

**7. Gestaltung: passt die Richtung?**
1. Ja, so weiter.
2. Kühler und näher am bisherigen Kontor (weißer Grund, weniger Rundung).
3. Erst der Personalabteilung zeigen und dann entscheiden.

Meine Empfehlung: 3. Die [Galerie](docs/screenshots/index.html) eignet sich dafür.

**8. Nächster Schritt**
1. Abnahme mit der Personalabteilung anhand der Live-Seite und der Galerie.
2. Vorher noch ein Lauf auf einem echten iPhone und mit einem Vorleseprogramm.
3. Direkt mit dem Einbau in Kontor beginnen.

Meine Empfehlung: 1, parallel dazu 2.
