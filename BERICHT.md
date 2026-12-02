# Lauf-Bericht · Großer Qualitätslauf

**02.12.2026, 18:40 Uhr**

**Live-Seite:** https://ristowjjacomo.github.io/S2S-Onboarding-Offboarding/

Der Plan vom Anfang des Laufs ist abgearbeitet. Alle sieben Punkte sind umgesetzt, drei davon mit einer Abweichung, die unten unter „Abweichungen“ steht.

## Was in diesem Lauf gemacht wurde

### 1. Schrift und Sicherheit

- Die Schrift Inter liegt als woff2 in `assets/fonts/` (400, 500, 600, 700). Alle Verweise auf Google sind entfernt.
- Die Seite hat eine Content-Security-Policy und `no-referrer` als meta-Tags. Das kleine Skript im Kopf der Seite liegt dafür jetzt in `js/thema.js`.
- Unten auf jeder Seite steht: „Klick-Prototyp mit erfundenen Daten. Es wird nichts gespeichert oder gesendet, alles bleibt in deinem Browser.“
- Alle öffentlichen Dateien sind nach echten Personennamen, Mailadressen, Geheimnissen, Kontor-Adressen und Rollennamen durchsucht. Gefunden wurde nichts. Ein Unternehmensname in der Auswahlliste enthielt einen Personennamen und ist jetzt abgekürzt.

### 2. Eingaben absichern

Jedes Feld prüft, was hineinkommt. Die Meldung steht direkt am Feld und sagt, was zu tun ist. „Weiter“ springt zum ersten Fehler und setzt dort den Fokus. Die vollständige Liste steht unter „Alle Prüfregeln“.

### 3. Logik und Berechnungen

- `logik.js` enthält nur noch reine Funktionen. Das Heute lässt sich überall mitgeben, gerechnet wird mit Kalendertagen ohne Uhrzeit und Zeitzone.
- Die Monatsrechnung stimmt am Monatsende und im Schaltjahr (31.01. plus 1 Monat = 28.02.). Vorher rutschte so ein Datum in den März.
- Gesetzliche Feiertage werden berechnet, auch die beweglichen rund um Ostern. Das Bundesland ergibt sich aus dem Büro, bei Homeoffice gilt Bayern.
- Fällt eine Fälligkeit auf ein Wochenende oder einen Feiertag, liegt sie auf einem Werktag. Im Zeitplan steht dann zum Beispiel „vorgezogen, weil der 25.12. ein Feiertag ist“.
- Ein neuer Status „Heute“ steht zwischen „Überfällig“ und „Diese Woche“.
- Alle Zähler der Oberfläche kommen aus einer einzigen Funktion. Dabei sind zwei Unstimmigkeiten aufgefallen und behoben: Die Kennzahl „Überfällig“ zählte Schritte, die Liste dahinter zeigte Vorgänge. Und die Filter „Eintritte“, „Austritte“ und „Wechsel“ zeigten auch abgeschlossene Vorgänge, die Kennzahl daneben nur laufende.
- `tests/logik.test.html` prüft 134 Fälle im Browser, ohne weitere Programme.

### 4. Rückfragen und Sicherheitsnetz

- Anlegen, Austritt melden, Wechsel melden, Gerät löschen, Zurücksetzen und „Standard wiederherstellen“ fragen nach und zeigen eine Zusammenfassung, was genau passiert.
- Änderungen an einer Checkliste fragen nach, wenn laufende Vorgänge betroffen sind, und nennen die Personen. Beim tageweisen Verschieben kommt die Frage einmal je Checkliste, danach nicht mehr.
- Abhaken, Erinnern, Status weiterschalten, Ausgeben und Verlängern laufen ohne Rückfrage und lassen sich über „Rückgängig“ zurücknehmen. Das tageweise Verschieben hatte bisher kein „Rückgängig“, jetzt schon.
- Wer ein angefangenes Formular verlässt, wird gefragt: hier bleiben, als Entwurf behalten oder verwerfen. Beim Geräteformular gibt es keinen Entwurf, dort heißt die Frage „Verwerfen und gehen“.
- Nach jeder Aktion sagt die Meldung, was jetzt passiert und was der nächste Schritt ist.

### 5. Sprache und Gestaltung

- Mit dem Skill „humanizer“ überarbeitet: alle Texte in den drei Formularen, alle Fehlermeldungen, alle Rückfragen, die Tour und die Erklärungen an den Schritten. Die übrigen Seitentexte sind durchgesehen und an einzelnen Stellen geändert. Sie waren seit dem Feinschliff schon in einfacher Sprache.
- Jedes Textfeld hat ein Beispiel im Platzhalter. Bei privater Mail, Mobilnummer und vorgesetzter Person lässt sich „Wofür brauchen wir das?“ aufklappen.
- An der Gestaltung selbst hat sich wenig geändert: Fußzeile, ruhigere Hinweise, Zusammenfassung in den Rückfragen. Ein größerer Umbau des Layouts war nicht nötig und ist nicht passiert.

## Alle Prüfregeln

**Person**
- Vor- und Nachname: Pflicht. Nur Buchstaben, Bindestrich, Apostroph und Leerzeichen, höchstens 50 Zeichen. Leerzeichen am Rand fallen weg.
- Klein geschriebener Name: Vorschlag mit großem Anfangsbuchstaben, ein Klick übernimmt ihn.
- Gleicher Vor- und Nachname existiert schon: Hinweis mit Link zum Stammdatenblatt. Weiter geht es erst nach der Bestätigung „Das ist eine andere Person“.
- E-Mail-Adresse der Firma: Umlaute und ß werden umgewandelt, Akzente entfernt. Ist die Adresse vergeben, kommt ein Vorschlag mit dem zweiten Vornamen, sonst mit einer Zahl.
- Private E-Mail-Adresse: Pflicht, echtes Format, keine Firmenadresse.
- Mobilnummer: freiwillig. Nur Ziffern, Leerzeichen und ein Plus am Anfang, 8 bis 15 Ziffern. Sie wird mit der Vorwahl des Landes gespeichert.

**Vertrag**
- Mitarbeitertyp: Pflicht.
- Erster Arbeitstag: Pflicht, nicht in der Vergangenheit, höchstens zwei Jahre voraus. Hinweis bei Wochenende und gesetzlichem Feiertag.
- Wochenstunden: 1 bis 48, volle oder halbe Stunden. Werkstudenten höchstens 20, mit Hinweis zu den Semesterferien.
- Befristung: endet nach dem ersten Tag und frühestens mit dem Ende der Probezeit.
- Probezeit: keine, 3 oder 6 Monate. Bei Freelancern entfällt sie.

**Zuordnung**
- Unternehmen, Team, Land und Arbeitsmodell: Pflicht, nur aus den Listen.
- Vorgesetzte Person, Pate oder Patin: nur wer schon da ist und nicht geht. Hinweis, wenn die Person in einem anderen Team ist.
- Büro: nur bei Hybrid und Office, dort Pflicht. Zur Wahl stehen nur die Büros des gewählten Landes. Gibt es im Land kein Büro, bleibt nur Homeoffice.
- Position und Notizen: begrenzte Länge.

**Austritt**
- Person: Pflicht. Läuft schon ein Austritt oder hat die Person noch nicht angefangen, geht es nicht weiter. Ein Link führt zum laufenden Vorgang.
- Letzter Arbeitstag: Pflicht, nicht vor dem Eintritt der Person, höchstens zwei Jahre voraus. Hinweis bei Wochenende, Feiertag und bei einem Datum in der Vergangenheit.
- Art des Austritts: Pflicht.
- Wer die Mails weiter liest und wer die Dateien bekommt: nicht die Person selbst und niemand, der geht.

**Wechsel**
- Person: Pflicht. Kein zweiter Wechsel, solange einer läuft, und keiner für jemanden, der geht. Ein Link führt zum laufenden Vorgang.
- Gilt ab: Pflicht, nicht vor dem Eintritt, nicht nach einem geplanten Austritt, höchstens zwei Jahre voraus.
- Mindestens ein Wert muss sich ändern.
- Vorgesetzte Person und Büro: dieselben Regeln wie beim Eintritt. Die Person selbst steht nicht zur Wahl.

**Geräte**
- Modell: Pflicht, höchstens 60 Zeichen.
- Seriennummer: Pflicht, eindeutig, 3 bis 30 Zeichen, nur Großbuchstaben, Ziffern und Bindestrich. Beim Tippen wird sie groß geschrieben.
- Kein Gerät für jemanden, der ausgetreten ist.
- Ein Gerät mit offener Rückgabe lässt sich nicht neu ausgeben.

**Überall**
- Datumsfelder nehmen nur Daten an, die es gibt. Der 30.02. fällt durch.
- Wo es feste Werte gibt, steht eine Auswahlliste statt Freitext.

## Testergebnis

| Prüfung | Ergebnis |
|---|---|
| Abläufe mit Fehleingaben, lokal | 107 von 107 bestanden |
| Abläufe mit Fehleingaben, Live-Seite | 107 von 107 bestanden |
| `tests/logik.test.html` | 134 von 134 grün, lokal und live |
| Zehn Breiten von 360 bis 1440 Pixel, hell und dunkel | kein seitliches Scrollen, kein Element ragt hinaus |
| Konsole | lokal ohne Fehler |
| Externe Anfragen | lokal keine: 15 Anfragen, alle an die eigene Adresse |
| Screenshots | 26 Bilder neu erzeugt, dazu neu „Eingabeprüfung“ und „Rückfrage“ |

**Ein Befund auf dem Testrechner.** Beim Test der Live-Seite gab es zusätzliche Anfragen und eine Meldung in der Konsole. Beides kommt nicht von der Seite. Auf dem Testrechner läuft ein Schutzprogramm, das sich in verschlüsselte Verbindungen einschaltet. Es stellt das Zertifikat selbst aus, hängt ein eigenes Skript an fremde Seiten und ändert deren Sicherheitsregel. Die Datei auf dem Server ist Zeichen für Zeichen dieselbe wie im Repo. Der Test zählt diese Eingriffe getrennt (33 Anfragen, 4 Meldungen) und wertet nur, was die Seite selbst tut. Ein Test der Live-Seite ganz ohne dieses Programm steht deshalb noch aus.

**Nicht getestet:** ein echtes Handy, Safari, Firefox und ein Vorleseprogramm.

## Abweichungen vom Auftrag

1. **`frame-ancestors 'none'` fehlt im meta-Tag.** Browser beachten diese Angabe dort nicht und melden stattdessen einen Fehler in der Konsole. GitHub Pages kann die Regel nicht anders senden. Als Ersatz prüft `js/thema.js`, ob die Seite eingebettet ist, und bricht dann aus dem Rahmen aus.
2. **Schritte nach dem Stichtag wandern auf den Werktag danach, nicht davor.** Sonst würde „Konto sperren“ auf dem letzten Arbeitstag landen, wenn der Tag danach ein Samstag ist. Schritte vor dem Stichtag wandern wie gewünscht auf den Werktag davor, Schritte am Stichtag selbst bleiben.
3. **Die Fußzeile sagt „es wird nichts gespeichert“.** Der Satz steht wörtlich so da wie gewünscht. Genau genommen merkt sich der Browser die Klicks und Entwürfe, sonst wären sie nach dem Neuladen weg. Gesendet wird nichts.

## Offene Punkte

- Wer den Prototyp schon geöffnet hatte, startet einmalig wieder mit den Beispieldaten, weil sich das Format der gespeicherten Daten geändert hat.
- Feiertage gibt es nur für Deutschland. Für die Büros im Ausland gelten bisher nur Wochenenden.
- Das Büro Cham ist für Deutschland (Bayern) und für die Schweiz wählbar, weil nicht klar ist, welches gemeint ist.
- Ein letzter Arbeitstag oder ein Wechsel in der Vergangenheit ist erlaubt und bekommt einen Hinweis.
- Die Adresse der Live-Seite enthält den Namen des GitHub-Kontos. Das lässt sich nur mit einem anderen Konto oder einer eigenen Adresse ändern.
- Aus den früheren Läufen: Bedeutung des Teamnamens „Development-Free“ klären, „Gerät nach Hause schicken“ hängt noch nicht an der Geräteliste.

## Entscheidungen für den Projektleiter

**A. Schutz gegen Einbetten (`frame-ancestors`)**
1. So lassen: Prüfung im Skript. Im echten Kontor sendet der Server die Regel. (Empfehlung)
2. Den Prototyp zu einem Anbieter umziehen, der eigene Sicherheitsregeln senden kann.

**B. `connect-src 'none'`**
1. So lassen, wie beauftragt. Auf Rechnern mit einem Schutzprogramm wie auf dem Testrechner erscheint dann eine Meldung in der Konsole. (Empfehlung)
2. Auf `'self'` lockern. Die Meldung verschwindet, die Seite dürfte dann Daten an die eigene Adresse senden. Sie tut es nicht.

**C. Fälligkeit nach dem Stichtag an einem freien Tag**
1. Auf den Werktag danach legen, wie jetzt gebaut. (Empfehlung)
2. Wörtlich nach Auftrag immer auf den Werktag davor.

**D. Echte Unternehmensnamen und die Mail-Endung in der Auswahl**
1. So lassen. Es sind die Werte, die Kontor kennt, nur ein Name ist abgekürzt.
2. Durch erfundene Namen ersetzen, solange die Seite öffentlich ist.

**E. Büro Cham**
1. Für Deutschland und die Schweiz wählbar lassen.
2. Nur Deutschland (Bayern).
3. Nur Schweiz.

**F. Letzter Arbeitstag oder Wechsel in der Vergangenheit**
1. Erlauben, mit Hinweis, wie jetzt. So lassen sich versäumte Meldungen nachtragen. (Empfehlung)
2. Verbieten.

**G. Wie geht es weiter**
1. Test am echten Handy und einmal ohne Schutzprogramm, danach geht der Link an die Personalabteilung. (Empfehlung)
2. Vorher noch eine Runde zu einem der offenen Punkte.
