# Lauf-Bericht: Datensparsamkeit im Projekt und Transparenz für Beschäftigte

**Stand: 04.12.2026, 09:44 Uhr. Der Lauf ist fertig.**

**Live-Seite:** https://ristowjjacomo.github.io/S2S-Onboarding-Offboarding/
**Neue Seite:** https://ristowjjacomo.github.io/S2S-Onboarding-Offboarding/#/meinedaten

In diesem Lauf gab es zwei Punkte. Zuerst 27, die Datensparsamkeit, dann 26, die Transparenz für Beschäftigte. Beide sind erledigt.

## Plan

- [x] **27a** Namen in `BRIEFING.md` und `quellen/` durch Rollen ersetzen
- [x] **27b** Andere persönliche Angaben ersetzen oder löschen
- [x] **27c** Projektordner, Tests, Doku, Git-Historie, Notizen und Memory durchsuchen
- [x] **27d** Feste Regel in `CLAUDE.md`
- [x] **26a** Seite „Meine Daten“ mit „Auskunft anfragen“
- [x] **26b** Pflichtschritt „Datenschutzinformation übergeben (Art. 13 DSGVO)“ mit Vorschau
- [x] **26c** Verzeichnis der Verarbeitungstätigkeiten in `docs/KONTOR-EINBAU.md`
- [x] **26d** Anleitung, „Was ist neu“, Tests, Bilder, Bericht

## 27 Datensparsamkeit: was ich gefunden und ersetzt habe

Ich nenne hier keine Namen, nur Orte und Anzahl.

| Ort | Gefunden | Was ich gemacht habe |
|---|---|---|
| `BRIEFING.md` | sechs Personen mit Namen, dazu ein Firmenname, der einen Personennamen enthält | Personen ersetzt durch Personal, IT-Leitung, frühere IT-Betreuung, Kontor-Entwickler, Lohnbuchhaltung und Projektleitung (AI 365). Den Firmennamen in der Liste der Unternehmen ersetzt durch „eine weitere LTD“. Den Satz „vertraulich, weil echte Namen darin stehen“ angepasst. |
| `quellen/` (eine Datei) | dieselben Personen. Der Dateiname enthielt einen Vornamen. Dazu ein privates Detail, wo sich eine Person während des Termins aufhielt. | Namen durch Rollen ersetzt, die Datei umbenannt in `Meeting_Personal_30-11-2026_Zusammenfassung.md`, das private Detail gelöscht. |
| `referenz/prototyp-v4/` | derselbe Firmenname in zwei Dateien | ersetzt durch „Weitere LTD“. Ein Platzhalter mit einem häufigen Vornamen in einem Eingabefeld ist ein Beispielwert und keine Person, er bleibt. |
| Öffentliche Dateien heute (Code, `docs/`, `tests/`, Bilder) | keine echten Namen | nichts zu tun |
| Git-Historie, Inhalte | der Firmenname mit Personennamen in drei alten Commits in `js/daten.js`. Im heutigen Stand ist er nicht mehr drin. | **nicht** umgeschrieben, siehe Entscheidung 1 |
| Git-Historie, Nachrichten | keine Namen | nichts zu tun |
| Git, Metadaten | Autor jedes Commits ist dein eigener Name mit deiner Mailadresse. Dein Benutzername steckt in der Adresse der Live-Seite. | nicht geändert, das sind deine eigenen Angaben. Siehe Entscheidung 2 |
| `BRIEFING.md`, `quellen/`, `referenz/` in Git | waren nie committet | nichts zu tun |
| Memory zu diesem Projekt | keine Namen | neue Notiz „Datensparsamkeit“ mit der Regel, ohne Namen |
| Arbeitsordner der Sitzung (Testskripte, Kontaktbögen) | keine Namen. Treffer gab es nur in fremden Programmdateien, die nichts mit dem Projekt zu tun haben. | nichts zu tun |
| Sitzungsprotokolle von Claude Code auf deinem Rechner (`~/.claude/projects/…/*.jsonl`, zwei Dateien) | Beide enthalten die Namen, weil ich die Originaldateien in früheren Sitzungen gelesen habe. Eine davon ist diese laufende Sitzung. | **nicht** gelöscht, siehe Entscheidung 3 |

In `CLAUDE.md` steht die neue Regel 8 wörtlich so, wie du sie vorgegeben hast. Regel 4 sagt jetzt, dass die privaten Dateien anonymisiert sind, aber interne Angaben enthalten.

## 26 Transparenz für Beschäftigte

### a) Meine Daten

- Neue Seite [Meine Daten](https://ristowjjacomo.github.io/S2S-Onboarding-Offboarding/#/meinedaten) im Menü unter „Für dich“, für jede Rolle.
- Neun Bereiche: Name und Arbeit, Vertrag und Arbeitszeit, private Kontaktdaten, Steuer, Versicherung und Bank, besonders geschützte Angaben, Konto und Zugänge, Geräte, Eintritt, Wechsel und Austritt, dein Fragebogen.
- Jeder Bereich sagt, wo die Angaben liegen (Kenjo, Microsoft 365 oder Kontor), wofür, auf welcher Rechtsgrundlage, wer sie sieht und wie lange sie bleiben.
- Steuer-ID, Sozialversicherungsnummer, Bank, Anschrift, private Mail und Handynummer stehen nur als Status da: „Hinterlegt“, „Steht in Kenjo“ oder „Fehlt noch“. Nie im Klartext.
- Unten stehen die sechs Rechte mit Artikel.
- **Auskunft anfragen:** Nach einer Rückfrage legt Kontor eine Anfrage an. Personal sieht sie oben auf der Übersicht, mit Frist von einem Monat, und markiert sie als beantwortet. Die Person sieht den Stand auf ihrer Seite. Jede Aktion hat „Rückgängig“.
- Mitarbeitende haben im Menü jetzt „Mein Stammdatenblatt“ und „Meine Daten“. Die neue Person hat „Mein Fragebogen“ und „Meine Daten“.
- Rollen ohne eigenes Stammdatenblatt im Prototyp, zum Beispiel Personal, sehen die Bereiche ohne Stand und einen Hinweis dazu.

### b) Datenschutzinformation beim Eintritt

- Neuer Pflichtschritt „Datenschutzinformation übergeben (Art. 13 DSGVO)“ in der Phase „Vor dem ersten Tag“. Zuständig ist Personal, er steht direkt vor „Fragebogen an die neue Person senden“.
- Der Knopf „Information ansehen“ zeigt den Text in einfacher Sprache. Er entsteht aus derselben Liste wie „Meine Daten“. Mit „Als übergeben markieren“ ist der Schritt abgehakt, im Verlauf steht ein Eintrag.
- Die Pflicht-Markierung mit Quelle hing bisher am Fragebogen. Sie hängt jetzt am neuen Schritt.
- Ältere gespeicherte Stände im Browser bekommen den Schritt beim Laden von selbst. Wo der Fragebogen schon raus war, gilt die Information als übergeben, mit demselben Datum.

### c) Verzeichnis der Verarbeitungstätigkeiten

`docs/KONTOR-EINBAU.md` hat ein neues Kapitel 4b mit dem Eintrag für die Personalansicht:
- Bezeichnung, Verantwortlich, Zweck und Rechtsgrundlage
- Betroffene und Datenkategorien
- Empfänger intern und extern, Drittland
- Löschfristen und Maßnahmen

### d) Anleitung und Was ist neu

- Die Anleitung hat einen neuen Teil „Meine Daten“. Der Teil „Fragebogen“ beginnt jetzt mit der Datenschutzinformation, die Rolle Mitarbeitende nennt die neue Seite.
- „Was ist neu“ hat einen Eintrag vom 04.12.2026.
- Die Tour für Mitarbeitende zeigt die neue Seite.
- Neue Bilder: 48 Meine Daten, 49 Datenschutzinformation, 50 Meine Daten am Handy. Alle übrigen Bilder sind neu aufgenommen, weil das Menü überall den Teil „Für dich“ hat. Die Galerie hat einen eigenen Abschnitt.

## Testergebnis

| Reihe | Ergebnis |
|---|---|
| Logik (im Browser) | 904 von 904 |
| Formulare | 202 von 202 |
| Fragebogen | 138 von 138 |
| Feedback | 100 von 100 |
| Stellen | 74 von 74 |
| Entwürfe | 62 von 62 |
| Anleitung | 47 von 47 |
| Filter | 46 von 46 |
| Geräte | 44 von 44 |
| Vertraulich | 42 von 42 |
| Rechte | 35 von 35 |
| **Meine Daten (neu)** | **32 von 32** |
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

Der neue Test prüft unter anderem:
- Sensible Werte stehen nie im Klartext auf der Seite.
- Andere Rollen sehen keine Anfragen.
- Der neue Schritt steht vor dem Fragebogen.
- Ein alter Stand bekommt ihn beim Laden nachgetragen.
- Am Handy scrollt die Seite nicht zur Seite.

Drei Prüfungen habe ich bewusst angepasst:
- Zwei Eintritte haben jetzt einen Schritt mehr: 31 statt 30 und 27 statt 26.
- Die neue Person hat einen Menüpunkt mehr.
- Der Test für „Was ist neu“ prüft jetzt den neuesten Eintrag statt eines festen Titels.

Ehrlich vermerkt: Die Reihe Fragebogen war einmal mit 137 von 138 rot. Die erste Prüfung direkt nach dem Start fand den Hinweis nicht. Danach lief sie zweimal mit 138 von 138 durch. Das ist ein Zeitproblem im Test, kein Fehler der Seite.

Live nach dem Push sind `index.html`, `js/app.js`, `js/daten.js`, `js/anleitung.js` und `css/style.css` Byte für Byte die aus dem Repo. WebKit 95 von 95, iPhone 94 von 94. Chrome 93 von 95, Firefox 94 von 95, Android 92 von 94. Rot sind dort nur „Konsole“ und „fremde Anfragen“, beides kommt wie bisher vom Schutzprogramm auf dem Testrechner.

## Was ich selbst entschieden habe

1. **„Meine Daten“ und die Datenschutzinformation kommen aus einer einzigen Liste** (`KP.MEINE_DATEN` in `js/daten.js`). So können die Seite und der Text beim Eintritt nicht auseinanderlaufen. Daraus ist auch der Eintrag fürs Verzeichnis gebaut.
2. **Der neue Schritt gilt für jeden Eintritt**, auch für Freelancer und Schülerpraktika. Auch von ihnen speichern wir Daten. Den Fragebogen bekommen weiterhin nur Angestellte.
3. **Er ist am selben Tag fällig wie der Fragebogen und steht davor.** Art. 13 verlangt die Information spätestens beim Erheben. Ein eigener Tag davor hätte nur den Zeitplan länger gemacht.
4. **Drei Fristen sind als „Vorschlag, noch nicht abgestimmt“ markiert:** Konto in Microsoft 365, Geräte-Verlauf ein Jahr, Vorgänge ein Jahr. Dafür gibt es keine gesetzliche Zahl, das müssen Personal und IT festlegen. Die Fristen für Lohnunterlagen stammen aus § 41 EStG und § 147 AO, wie schon in `docs/RECHERCHE.md`.
5. **Die Anfrage auf Auskunft sieht nur Personal**, nicht Admin oder Geschäftsführung. Schon die Tatsache, dass jemand Auskunft will, ist eine persönliche Angabe.
6. **Keine Kontaktdaten einer Datenschutzperson.** Die Seite sagt „die Person, die bei uns für Datenschutz zuständig ist“. Eine erfundene Adresse wäre auf einer öffentlichen Seite missverständlich.
7. **Namen durch Rollen ersetzt, ohne Liste**, wie vorgegeben. Wo eine Rolle doppelt war, heißt die frühere Person „frühere IT-Betreuung“.

## Offen

- Die Git-Historie enthält noch einen Firmennamen mit Personennamen (Entscheidung 1).
- Die Sitzungsprotokolle von Claude Code auf deinem Rechner enthalten noch die Namen (Entscheidung 3).
- Die Texte auf „Meine Daten“ und die Datenschutzinformation sind ein Entwurf und keine Rechtsberatung. Sie muss die Person prüfen, die für Datenschutz zuständig ist.
- Verantwortlich bei mehreren Unternehmen auf einer Kontor-Instanz: gemeinsam verantwortlich oder je Unternehmen? Das ist im Verzeichnis als Frage vermerkt.
- Weiter offen aus dem letzten Lauf: Termin mit Personal und Teamleitung, Vertraulichkeit muss in Kontor der Server filtern.

## Fragen an die Personalabteilung

1. Passen die Fristen auf „Meine Daten“, besonders die drei Vorschläge?
2. Wer beantwortet Anfragen auf Auskunft: Personal allein oder zusammen mit der Datenschutzstelle?
3. Soll die Datenschutzinformation eine Bestätigung der neuen Person brauchen, oder reicht „übergeben“?
4. Wer ist bei uns für Datenschutz zuständig, und darf die Seite den Kontakt nennen?

## Fragen an den Kontor-Entwickler

1. Wo legt Kontor Anfragen auf Auskunft ab, und wie erfährt Personal davon (Mail, Teams, Übersicht)?
2. Kann Kontor für „Meine Daten“ den Status aus Kenjo lesen („hinterlegt“ ja oder nein), ohne die Werte selbst zu holen?
3. Wie löscht Kontor den Fragebogen, sobald Personal ihn in Kenjo eingetragen hat?
4. Wer pflegt den Eintrag im Verzeichnis der Verarbeitungstätigkeiten, wenn Kontor neue Felder bekommt?

## Entscheidungen für dich

1. **Firmenname mit Personennamen in der öffentlichen Git-Historie**
   - a) So lassen. Es ist ein Firmenname aus der eigenen Gruppe, im heutigen Stand ist er nicht mehr drin. *(Empfehlung)*
   - b) Historie umschreiben und mit Force-Push hochladen. Alle Commit-Kennungen ändern sich. Wer das Repo geklont hat, muss neu klonen.
2. **Dein Name und deine Mailadresse als Autor der Commits, dein Benutzername in der Adresse**
   - a) So lassen, das sind deine eigenen Angaben. *(Empfehlung)*
   - b) Für künftige Commits eine neutrale Autorenangabe nehmen, zum Beispiel die Noreply-Adresse von GitHub. Die alten Commits bleiben.
3. **Sitzungsprotokolle von Claude Code mit den Namen**
   - a) Du löschst das ältere Protokoll nach diesem Lauf selbst, das laufende nach dem Ende der Sitzung. *(Empfehlung)*
   - b) Beide bleiben.
4. **Nächster Lauf**
   - a) Termin mit der Personalabteilung, mit `docs/DEMO.md` und der neuen Seite „Meine Daten“. *(Empfehlung)*
   - b) Vorher die Texte zum Datenschutz von der Datenschutzstelle prüfen lassen.
