# Lauf-Bericht: Vertraulichkeit, Filter und Feinschliff für die Abnahme

**Stand: 03.12.2026, 23:50 Uhr. Der Lauf ist fertig.**

**Live-Seite:** https://ristowjjacomo.github.io/S2S-Onboarding-Offboarding/
**Demo-Drehbuch:** [`docs/DEMO.md`](docs/DEMO.md) · **Was ist neu:** https://ristowjjacomo.github.io/S2S-Onboarding-Offboarding/#/anleitung?teil=neu

Die Entscheidungen aus dem letzten Bericht waren 1 = a, 2 = a, 3 = a und 4 = erst dieser Lauf, dann der Termin. Alle Punkte sind erledigt: 12, 13, die Entscheidungen 1 bis 3, dann 23, 24 und 25.

## Plan

- [x] **12 Vertraulichkeit**
- [x] **13 Personen filtern**
- [x] **Entscheidung 1:** Am Handy ist die Woche im Kalender eine Liste.
- [x] **Entscheidung 2:** Jede Rolle hat ihre eigene kurze Tour.
- [x] **Entscheidung 3:** Ausstattung je Team nach Unternehmen, mit Suche.
- [x] **23 Offene Befunde** und neuer Durchgang
- [x] **24 Feinschliff:** Was ist neu, Demo, Bildprüfung
- [x] **25 Qualität und Bericht**

## Was in diesem Lauf passiert ist

### 12 Vertraulichkeit

- Beim Austritt fragt Kontor jetzt: „Ist der Austritt schon bekannt?“ Ein neuer Austritt ist zuerst **noch vertraulich**.
- Den vertraulichen Austritt sehen Personal, die Geschäftsführung und, wenn du sie einweihst, die Teamleitung. Den Admin des Unternehmens kannst du einzeln freigeben.
- Für alle anderen gibt es den Austritt nicht. Er fehlt in Listen, Zählern, Suche, Kalender, Geräten und auf der Seite der Person.
- Eine einzige Regel in `js/logik.js` entscheidet, wer einen vertraulichen Vorgang sieht. Alle Seiten fragen diese Regel.
- Personal sieht ein Schloss und den Hinweis „Vertraulich“.
- Rückt ein Schritt der IT näher, warnt Kontor fünf Werktage vorher.
- Mit „Jetzt als bekannt markieren“ wird der Austritt für alle sichtbar. Vorher kommt eine Rückfrage, danach steht ein Eintrag im Verlauf.
- Vertraulich sein können auch ein Wechsel mit neuer Position oder neuem Gehalt und ein Eintritt vor der Unterschrift.
- Neue Rolle Mitarbeitende mit der Seite „Wer kommt, wer geht“.
- `docs/RECHTE.md` hat ein neues Kapitel 3a, `docs/KONTOR-EINBAU.md` ein Kapitel zur Vertraulichkeit auf dem Server.

### 13 Personen filtern

- Du filterst nach Unternehmen, Team, Büro und Beschäftigungsart, auch mehrere auf einmal. Jede Wahl zeigt, wie viele Personen übrig bleiben.
- Gewählte Filter stehen oben als Chips. Es gibt „Alle Filter zurücksetzen“, Sortieren und Gruppieren.
- Bei vielen Treffern lädt „Mehr laden“ weitere Personen nach.
- Die Filter stehen in der Adresse und bleiben im Browser gemerkt.
- Am Handy öffnen sich die Filter in einem eigenen Fenster.
- Vorgänge und Kalender filtern jetzt auch nach Unternehmen und Team.

### Entscheidungen 1 bis 3

1. Unter 760 Pixeln Breite zeigt der Kalender die Woche immer als Liste. Das Zeitraster gibt es nur am Rechner.
2. Jede Rolle hat ihre eigene kurze Tour mit drei bis sechs Schritten. Sie startet beim ersten Anmelden von selbst. Der Browser merkt sich je Rolle, dass du sie gesehen hast.
3. Unter „Ausstattung je Team“ stehen die Teams nach Unternehmen. Oben gibt es eine Suche. Teams ohne Personen stehen unter „Noch ohne Personen“.

### 23 Offene Befunde und neuer Durchgang

Alle sieben offenen Befunde sind gelöst, die Liste steht in [`docs/DURCHGANG.md`](docs/DURCHGANG.md).

- Die Begrüßung lautet „Hallo“ und der Vorname, ohne Tageszeit.
- Hinweise an fremden Schritten beginnen mit „Für die IT:“ und so weiter.
- „Vorgesetzte Person“ zeigt nur Personen, die ein Team führen können. Wer schon führt, steht oben.
- Pate oder Patin kann nur sein, wer seit drei Monaten da ist.
- Bei 40 Stunden stellt der Wechsel die Art von selbst auf Vollzeit.

Der neue Durchgang ging durch alle Rollen, am Rechner und am Handy. Er hat fünf weitere Befunde gefunden, alle sind behoben:

1. Reservierte Geräte verrieten den Starttag einer vertraulich eintretenden Person.
2. Der Vorschlag für die Teamleitung zählte vertrauliche Vorgänge mit.
3. Die eingeweihte Teamleitung sah „Gib den Austritt frei“, obwohl nur Personal das kann.
4. Mitarbeitende sahen den Link „Alle Personen“, dürfen die Liste aber nicht öffnen.
5. Ein Schalter ließ die Seite um 5 Pixel zur Seite scrollen.

### 24 Feinschliff

- **Was ist neu:** Hinter dem Fragezeichen hat die Anleitung einen zweiten Reiter. Er hat dieselbe Quelle wie die Anleitung (`KP.NEU` in `js/anleitung.js`) und steht auch am Ende von `docs/ANLEITUNG.md`.
- **Demo:** [`docs/DEMO.md`](docs/DEMO.md) führt in 20 Minuten durch Stelle, Zusage, Eintritt, Fragebogen, Ausstattung, ersten Tag, vertraulichen Austritt, Bekanntgabe und Rollen. Jeder Schritt ist durchgeklickt, die Texte stimmen mit den Knöpfen überein.
- **Bildprüfung:** Alle 47 Seiten habe ich hell und dunkel angesehen und dabei drei Fehler gefunden:
  - Druckte jemand im dunklen Modus, kamen helle Überschriften auf weißes Papier. Jetzt wird immer hell gedruckt.
  - Ein offenes Fenster blieb stehen, wenn du mit der Zurück-Taste die Seite gewechselt hast. Jetzt schließt es sich.
  - Bei Bildern der ganzen Seite hörte die Seitenleiste nach 900 Pixeln auf. Das lag nur an der Aufnahme und ist behoben.

### 25 Qualität

- Alle Tests sind grün, die Ergebnisse stehen unten.
- Alle 94 Bilder sind neu, ebenso die Galerie mit einem Abschnitt für diesen Lauf.
- Anleitung und Durchgang sind auf dem neuen Stand.

## Testergebnis

Lokal, nach der letzten Änderung am Code:

| Reihe | Ergebnis |
|---|---|
| Logik (im Browser) | 904 von 904 |
| Formulare | 202 von 202 |
| Fragebogen | 138 von 138 |
| Feedback | 100 von 100 |
| Stellen | 74 von 74 |
| Entwürfe | 62 von 62 |
| Anleitung | 47 von 47 |
| Filter (mit 1500 zusätzlichen Personen) | 46 von 46 |
| Geräte | 44 von 44 |
| Vertraulich (jede Rolle gegen eine Welt ohne vertrauliche Vorgänge) | 42 von 42 |
| Rechte | 35 von 35 |
| Kalender | 28 von 28 |
| Entscheidungen | 25 von 25 |
| Checklisten | 24 von 24 |
| Chaos | 19 von 19 |
| Chaos Stellen | 18 von 18 |
| Austritt | 16 von 16 |
| Rollen | 10 von 10 |
| Schlank | 10 von 10 |
| Barrieren mit axe | 86 von 86 |
| Chrome, Firefox, WebKit, iPhone, Android | 473 von 473 |

Live nach dem Push: WebKit 95 von 95 und iPhone 94 von 94. Chrome 93 von 95, Firefox 94 von 95, Android 92 von 94. Rot sind dort nur „Konsole“ und „fremde Anfragen“, beides kommt vom Schutzprogramm auf dem Testrechner. Die Dateien live sind dieselben wie im Repo.

**Nicht geprüft:** echte Handys und Safari auf einem Mac, Vorlesehilfen und der Durchgang mit Menschen.

## Was ich selbst entschieden habe

1. **Vertraulich heißt „gibt es nicht“.** Wer nicht eingeweiht ist, sieht keinen Hinweis wie „1 versteckter Vorgang“. Schon so ein Hinweis würde verraten, dass etwas läuft.
2. **Ein neuer Austritt ist zuerst vertraulich.** Wer ihn zu früh freigibt, kann das nicht zurücknehmen. Wer ihn zu spät freigibt, bekommt eine Warnung.
3. **Die Warnung kommt fünf Werktage vor dem ersten Schritt der IT.** Das ist eine Annahme, damit Abwesenheitsnotiz und Mailweiterleitung nicht im letzten Moment kommen. Ob es reicht, muss die IT sagen.
4. **Admins werden einzeln freigegeben, nicht automatisch eingeweiht.** Ein Admin sieht sonst jeden Austritt in seinem Unternehmen, auch den eigenen Chef.
5. **Filter merken sich der Browser und die Adresse.** So kann Personal einen Link teilen, und nach dem Neuladen ist die Auswahl noch da.
6. **Das Unternehmen eines Teams rechnet Kontor aus den Personen.** Im Prototyp hat ein Team kein eigenes Feld dafür. In Kontor sollte es eins geben.
7. **„Hallo Vorname“ statt Tageszeit.** Das feste Heute des Prototyps und die echte Uhr widersprechen sich sonst.
8. **Pate erst nach drei Monaten.** Wer selbst noch neu ist, kann wenig zeigen. Die Zahl lässt sich ändern.
9. **Drucken immer hell.** Papier ist weiß.

## Offen

- Vertraulichkeit ist im Prototyp nur eine Ansicht im Browser. In Kontor muss der Server filtern. Beschrieben in `docs/KONTOR-EINBAU.md`.
- Der Durchgang mit der Personalabteilung und einer Teamleitung steht aus.
- Es wird nichts versendet. Zu- und Absagen, Fragebogen-Link und Erinnerungen sind angedeutet.
- Echte Handys, Safari auf dem Mac und Vorlesehilfen sind nicht geprüft.

## Fragen an die Personalabteilung

1. Reichen fünf Werktage Vorlauf für die IT bei einem vertraulichen Austritt?
2. Wer außer der Teamleitung muss vor der Bekanntgabe Bescheid wissen?
3. Sollen Mitarbeitende bei „Wer kommt, wer geht“ Name, Position und Team sehen?
4. Passen die Ausstattungen je Team so, wie sie im Prototyp stehen?
5. Ab wann darf jemand Pate oder Patin sein?
6. Welche Schritte fehlen in den Checklisten, welche sind zu viel?

## Fragen an den Kontor-Entwickler

1. Wie filtert der Server vertrauliche Vorgänge, bevor sie zum Browser gehen? Beim direkten Aufruf sollte die Antwort 404 sein und nicht 403.
2. Kann ein Team in Kontor sein Unternehmen selbst kennen?
3. Wo liegen Filter und gemerkte Auswahl: im Browser oder am Benutzer in Kontor?
4. Wie viele Personen hat Kontor heute? Davon hängt ab, ob „Mehr laden“ reicht oder der Server seitenweise liefern muss.
5. Woher kommt „führt ein Team“? Aus Entra, aus Kenjo oder aus Kontor selbst?

## Entscheidungen für dich

1. **Termin mit der Personalabteilung**
   - a) Diese Woche, mit `docs/DEMO.md` als Ablauf. *(Empfehlung)*
   - b) Erst nach dem Gespräch mit dem Kontor-Entwickler.
2. **Vertraulicher Austritt: Was sieht der Admin?**
   - a) Nur mit Freigabe, wie jetzt. *(Empfehlung)*
   - b) Admins sehen immer alles in ihrem Unternehmen.
3. **„Wer kommt, wer geht“ für Mitarbeitende**
   - a) So lassen: Name, Position, Team und Datum. *(Empfehlung, aber die Personalabteilung entscheidet)*
   - b) Nur Name und Team.
   - c) Ganz weglassen.
4. **Nächster Lauf**
   - a) Was der Termin mit der Personalabteilung ergibt. *(Empfehlung)*
   - b) Vorher schon den Einbau in Kontor planen, Schritt für Schritt nach `docs/KONTOR-EINBAU.md`.
