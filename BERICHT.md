# Lauf-Bericht: Großer Lauf „Von vorne bis hinten, produktreif, bereit für Kontor“

**02.12.2026, 22:55 Uhr. Zwischenstand: Der Lauf ist auf deinen Wunsch nach Etappe 3 unterbrochen und geht morgen weiter.**

**Live-Seite:** https://ristowjjacomo.github.io/S2S-Onboarding-Offboarding/

## Kurz gesagt

Drei von zehn Etappen sind fertig, getestet und gepusht. Alle Formulare stehen auf einer Höhe und lassen sich in freier Reihenfolge ausfüllen. Kontor kennt jetzt acht Beschäftigungsarten mit Stunden, Arbeitstagen und Urlaubsrechnung. Neu ist der Fragebogen, den die neue Person selbst ausfüllt und den Personal prüft und freigibt. Die Etappen 4 bis 10 stehen noch aus.

## Entscheidungen aus dem letzten Bericht

1 = 2 (Tests nach `tests/ablauf/`), 2 = 1, 3 = 2 (IT, Hardware und Lohn sehen nur Vorgänge mit eigenem Schritt), 4 = 1, 5 = 2 (Outlook-Entwurf), 6 = 3 (Feiertag am Standort der Person), 7 = Richtung behalten, moderner und klarer, 8 = Durchgang noch in diesem Lauf. Umgesetzt ist davon bisher nur Punkt 1 zum Teil: Drei Testdateien liegen im Repo. Die Punkte 3, 5, 6, 7 und 8 gehören zu den offenen Etappen.

## Etappenplan

- [x] **Etappe 1 Sichtbare Mängel:** alles auf einer Höhe, Inter überall, freie Reihenfolge in allen Formularen.
- [x] **Etappe 2 Beschäftigungsarten und Arbeitszeit:** Arten, Stunden, Verteilung, Urlaub, Azubis, Jugendarbeitsschutz, Wechsel der Art.
- [x] **Etappe 3 Stammdaten:** Fragebogen aus Sicht der neuen Person, Prüfziffern, Speicherort je Feld, verdeckte Anzeige, Prüfen und Freigeben.
- [x] **Etappe 4 Entwürfe:** Seite „Entwürfe“, mehrere Entwürfe, genau an der Stelle weitermachen (03.12.2026, Test 41 von 41)
- [x] **Etappe 5 Marktrecherche:** `docs/MARKT.md` mit sieben Produkten, Vergleichstabelle, Datenkatalog und Abgleich mit dem Prototyp (03.12.2026)
- [x] **Etappe 6 Gestaltung im S2S-Look:** Farben aus dem Logo, kühles Grau statt Beige, weiße Seitenleiste, hell und dunkel (03.12.2026)
- [x] **Etappe 7 Rechte und Kontor:** `docs/RECHTE.md`, `docs/KONTOR-EINBAU.md`, `js/speicher.js`, Rollenregel für IT, Hardware und Lohn, Feiertage je Standort im Kalender (03.12.2026, Logik 620 von 620)
- [ ] **Etappe 8 Durchgang mit Testpersonen:** `docs/DURCHGANG.md`
- [ ] **Etappe 9 Fehlerfreiheit:** alle Tests ins Repo, alle Browser, Chaos-Durchgang, neue Bilder
- [ ] **Etappe 10 Abschlussbericht**

## Was in diesem Lauf gemacht wurde

### Etappe 1: Sichtbare Mängel

- Erklärungen („Wofür brauchen wir das?“) öffnen als kleines Fenster über der Seite. Kein Feld verrutscht mehr. Fehlermeldungen verschieben das Nachbarfeld nicht.
- Alle einzeiligen Felder sind gleich hoch, auch Auswahllisten und Datumsfelder. Inter gilt überall, auch in Dialog, Toast, Tour und Druck.
- Freie Reihenfolge in Eintritt, Austritt und Wechsel: Jeder Schritt ist anklickbar, „Weiter“ prüft nicht hart. Die Schrittleiste zeigt Haken, halben Kreis oder leer und nennt, wie viele Angaben fehlen. Nur das Anlegen ist gesperrt. Ein Klick darauf zeigt die Liste der fehlenden Angaben, jede Zeile führt ins Feld.

### Etappe 2: Beschäftigungsarten und Arbeitszeit

- Acht Arten: Vollzeit, Teilzeit, Werkstudent, Azubi, Praktikum (Pflicht oder freiwillig), Minijob, Freelancer, EOR. Jede ist einem Kontor-Typ zugeordnet.
- Neuer Schritt „Arbeitszeit“ im Eintritt: Stunden mit Schnellauswahl und Prozent, Arbeitstage, feste oder frei verteilte Tage, auf Wunsch Stunden je Tag.
- Urlaub: anteilig nach Arbeitstagen, gesetzliches Minimum, Zwölftel im Eintritts- und Austrittsjahr. Die Rechnung steht nachvollziehbar unter dem Feld.
- Azubis mit Beruf, Dauer, Berufsschultagen und Probezeit von 1 bis 4 Monaten. Unter 18 erkennt Kontor am Geburtsdatum und plant Erstuntersuchung und kürzere Arbeitszeiten ein.
- Ein Wechsel kann Art, Stunden und Tage ändern und bringt die passenden Schritte mit.
- Neue Seite „Einstellungen“ für Vollzeit-Stunden und Urlaubstage. Alle Regeln liegen als reine Funktionen in `js/regeln.js`.

### Etappe 3: Stammdaten und Fragebogen

- Neue Rolle im Umschalter: „Neue Person (Fragebogen)“. Sie sieht nur ihren Fragebogen, sonst nichts.
- Der Fragebogen hat sechs Schritte in freier Reihenfolge: Zu dir, Anschrift, Steuer und Versicherung, Bank, Weitere Angaben, Absenden. Jede Eingabe wird sofort gespeichert, der Fuß zeigt „Gespeichert um“. Oben steht der Fortschritt in Prozent.
- Steuer-ID, Sozialversicherungsnummer und IBAN prüft Kontor mit Prüfziffer. Aus der IBAN schlägt es den BIC vor.
- Was gefragt wird, hängt von der Person ab: Hochschule nur bei Studierenden, erziehungsberechtigte Person nur unter 18, Urlaubstage nur bei einem alten Arbeitgeber in diesem Jahr.
- Jedes Feld trägt eine kleine Marke, wo die Angabe später liegt: Kenjo, Microsoft 365 oder Kontor.
- Personal sieht im Stammdatenblatt den Stand (nicht gesendet, gesendet, teilweise, wartet auf Prüfung, zurückgegeben, geprüft), kann senden, erinnern, selbst vom Papier eintragen, zurückgeben und freigeben. Jede Aktion hat Rückfrage und „Rückgängig“.
- Geschützte Angaben stehen verdeckt da. „Anzeigen“ deckt eine Angabe nach Rückfrage auf, Kontor vermerkt das im Verlauf. Nach einem Seitenwechsel ist alles wieder verdeckt. IT, Hardware und Teamleitung sehen die Angaben gar nicht.
- Zwei neue Schritte im Zeitplan: „Fragebogen an die neue Person senden“ und „Fragebogen prüfen und freigeben“. Die Übersicht meldet Fragebögen, die auf Prüfung warten.
- `docs/RECHERCHE.md` hat ein neues Kapitel 11 mit den Rechtsgrundlagen je Angabe.

## Testergebnis

Alles lokal in Chrome, in vier Breiten (360, 768, 1024, 1440 Pixel):

| Prüfung | Ergebnis |
|---|---|
| Logik (`tests/logik.test.html`) | 597 von 597 |
| Formulare (`tests/ablauf/formulare.py`) | 586 von 586 |
| Fragebogen (`tests/ablauf/fragebogen.py`) | 264 von 264 |

Nicht geprüft in diesem Zwischenstand: die Live-Seite nach dem letzten Push, Firefox, WebKit, iPhone und Android, axe-core, Tastatur-Durchgang. Die älteren Ablauf-Tests des vorigen Laufs liegen noch lokal und sind nicht an die neuen Formulare angepasst. Das gehört zu Etappe 9. Die Bilder in der Galerie zeigen noch den Stand vor diesem Lauf.

## Eigene Entscheidungen mit Begründung

1. **Erklärungen als kleines Fenster statt als ausklappender Text.** Nur so bleibt jede Zeile sicher auf einer Höhe.
2. **Fehlende Pflichtangaben gestrichelt in Gelb, falsche Formate in Rot.** „Fehlt noch“ ist kein Fehler, solange niemand anlegen will.
3. **Die neue Person als eigene Rolle im Umschalter.** So lässt sich ihre Sicht in der Demo zeigen, ohne eine zweite Seite zu bauen. In Kontor bekommt sie stattdessen einen Link.
4. **Kinder und Schwerbehinderung sind freiwillig.** Die Kinderzahl ruft die Lohnbuchhaltung seit Juli 2025 digital ab. Nach der Schwerbehinderung darf man vor dem Start nicht verpflichtend fragen.
5. **Keine Frage nach Konfession, Steuerklasse und Familienstand.** Die Steuermerkmale kommen aus dem Abruf beim Finanzamt, der Rest ist unzulässig.
6. **Freelancer und EOR bekommen keinen Fragebogen.** Freelancer schreiben Rechnungen, bei EOR führt der Dienstleister die Akte.
7. **Das Aufdecken einer geschützten Angabe steht im Verlauf.** Das schreckt vor Neugier ab und entspricht dem, was ein echtes System protokollieren sollte.
8. **Nach der Freigabe übernimmt Kontor nur Geburtsdatum, Mobilnummer, private Adresse und Immatrikulation.** Alles andere gehört nach Kenjo. Kontor speichert keine Personaldaten.
9. **Beispielwerte, die die Prüfungen bestehen und trotzdem erkennbar erfunden sind:** Steuer-IDs mit führender 0 (Testnummern), IBANs mit lauter Nullen, „Beispiel-Krankenkasse“, „Beispielweg“.

## Offene Punkte

- Etappen 4 bis 10, siehe Plan.
- Im Prototyp liegen die Angaben aus dem Fragebogen im Browser-Speicher. Das ist nur für die Demo so. Wie der echte Weg läuft (Kenjo oder Einmal-Link), klärt `docs/RECHTE.md` in Etappe 7.
- Die Rollenmatrix ist erst für den Fragebogen umgesetzt. Entscheidung 3 = 2 (IT, Hardware und Lohn sehen nur Vorgänge mit eigenem Schritt) fehlt noch.
- Der BIC-Vorschlag kennt nur wenige Beispiel-Bankleitzahlen.
- README-Bilder und Galerie sind noch nicht neu.

## Fragen an die Personalabteilung

1. Soll das Geschlecht immer abgefragt werden oder nur, wenn noch keine Sozialversicherungsnummer vorliegt?
2. Wollt ihr die freiwillige Frage nach der Schwerbehinderung schon vor dem ersten Tag stellen?
3. Reicht euch die Liste der Angaben, oder fehlt etwas aus eurem heutigen Personalfragebogen?

## Fragen an den Kontor-Entwickler

1. Kann Kenjo einen eigenen Fragebogen an Personen ohne Konto schicken, oder braucht Kontor dafür einen Einmal-Link?
2. Darf Kontor Geburtsdatum und private Adresse überhaupt halten, oder liest es beides jedes Mal aus Kenjo?

## Entscheidungen für dich

1. **Wie geht es morgen weiter?**
   1. In der geplanten Reihenfolge, Etappe 4 bis 10 (meine Empfehlung).
   2. Erst Etappe 6 (Gestaltung), damit du früh siehst, wohin der Look geht.
   3. Erst Etappe 7 (Rechte und Kontor-Dokumente), falls der Kontor-Entwickler darauf wartet.
2. **Verdeckte Angaben für die Rolle Lohn:**
   1. Lohn sieht sie verdeckt und deckt einzeln auf, wie Personal (so gebaut).
   2. Lohn sieht alles sofort offen, weil die Lohnbuchhaltung die Werte täglich braucht.
3. **Fragebogen für Minijob und Praktikum:**
   1. Gleicher Fragebogen wie für alle Angestellten (so gebaut).
   2. Eine kürzere Fassung ohne Angaben, die dort selten gebraucht werden.
