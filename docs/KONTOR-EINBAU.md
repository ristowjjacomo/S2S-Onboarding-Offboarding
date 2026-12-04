# Einbau in Kontor: vom Klick-Prototyp zur echten Personalansicht

Stand: 03.12.2026

Diese Datei ist für die Kontor-Entwicklung geschrieben. Sie sagt, was der Prototyp ist, was sich daraus übernehmen lässt, welche Daten woher kommen und welche Entscheidungen vor dem Einbau fallen müssen. Annahmen über Kontor stehen als Annahmen da. Wo ich etwas nicht geprüft habe, steht das dabei.

## 1. Was der Prototyp ist und was nicht

- Reines HTML, CSS und JavaScript, ohne Build-Schritt und ohne Abhängigkeiten. Er läuft per Doppelklick und auf GitHub Pages.
- Alle Daten sind erfunden und liegen im Browser. Es wird nichts gesendet. Mails, Erinnerungen und der Fragebogen-Link sind nur angedeutet.
- Die Rollen sind eine Ansicht, kein Schutz. Siehe [`RECHTE.md`](RECHTE.md).
- Das „Heute“ ist fest der 02.12.2026, damit die Beispiele stimmen. Es steht in `js/daten.js` (`KP.HEUTE`).

Der Prototyp ist die Vorlage für Abläufe, Texte, Regeln und Aussehen. Er ist kein Code, der so in Kontor laufen soll.

## 2. Aufbau der Dateien

| Datei | Inhalt | Für Kontor |
|---|---|---|
| `js/logik.js` | Datum, Feiertage, Werktage, Fälligkeiten, Phasen, Zeitplan, Prüfregeln, Rollen. Nur reine Funktionen, kein Zugriff auf die Seite. | Lässt sich fast unverändert übernehmen oder Zeile für Zeile übersetzen. Die Tests gehen mit. |
| `js/regeln.js` | Beschäftigungsarten, Stunden, Urlaub, Prüfziffern (Steuer-ID, Sozialversicherungsnummer, IBAN), Regeln des Fragebogens. Nur reine Funktionen. | Wie oben. |
| `js/daten.js` | Beispieldaten, Auswahllisten, Checklisten-Vorlagen, Erklärtexte, Mailvorlage. | Die Beispieldaten entfallen. Listen und Vorlagen sind die fachliche Vorgabe. |
| `js/speicher.js` | Die eine Stelle, an der gelesen und geschrieben wird. Vier Einträge, tauschbarer Adapter. | Zeigt, welche Daten es gibt. Wird durch die Anbindung ersetzt, siehe Kapitel 4. |
| `js/app.js` | Oberfläche: Seiten, Formulare, Klicks, Seitenwechsel über die Adresse. | Wird in der Technik von Kontor neu gebaut. Texte, Reihenfolge und Verhalten sind die Vorgabe. |
| `css/style.css` | Gestaltung, hell und dunkel über Farbvariablen. | Farben und Abstände als Vorgabe. Kontor hat eigene Bausteine. |
| `tests/logik.test.html` | 640 Tests für Logik, Regeln und Speicher, laufen im Browser. | Sind die Abnahmeprüfung für die übernommene Logik. |
| `tests/ablauf/` | Ablauf-Tests, steuern Chrome von außen. | Beschreiben das erwartete Verhalten der Oberfläche Schritt für Schritt. |

## 3. Die Daten und woher sie in Kontor kommen

Der Prototyp hält alles in einem Objekt. In Kontor verteilt es sich auf die Systeme, in denen die Daten heute schon liegen.

| Im Prototyp | Felder (Auswahl) | Quelle in Kontor | Schreiben |
|---|---|---|---|
| `personen` | Name, Unternehmen, Team, Position, vorgesetzte Person, Land, Arbeitsmodell, Büro | Microsoft 365 über Graph (Benutzer und ihre Attribute) | Die IT über die vorhandenen Kontor-Abläufe „Konto anlegen“ und „Attribute“ |
| `personen` | Erster und letzter Arbeitstag | Graph: `employeeHireDate`, `employeeLeaveDateTime` | Personal über die Personalansicht. Die nötigen Berechtigungen stehen in [`MARKT.md`](MARKT.md), Abschnitt 1.7 |
| `personen` | Beschäftigungsart, Stunden, Arbeitstage, Befristung, Probezeit, Urlaub, private Mailadresse, Geburtsdatum | Kenjo | Kenjo. Kontor liest höchstens |
| `fragebogen` | Anschrift, Steuer, Sozialversicherung, Bank | Kenjo | Kenjo. Siehe [`RECHTE.md`](RECHTE.md), Kapitel 5 |
| `geraete` | Art, Modell, Seriennummer, Person, Status, Büro (`buero`), Herkunft beim Verschieben (`von`) | Zu klären: Geräteverwaltung in Microsoft 365 oder eine Liste | Hardware und Personal |
| `ausstattung` | Vorlage je Team: Gerät, Zubehör, besondere Programme | Gibt es heute nirgends. Liste wie die Checklisten, siehe Kapitel 4 | Personal und IT |
| `vorgaenge` | Art, Person, Stichtag, Angaben aus dem Formular, erledigte Schritte, Verlauf | Gibt es heute nirgends. Siehe Kapitel 4 | Personalansicht |
| `vorlagen` | Schritte je Vorgangsart mit Zuständigkeit, Abstand in Tagen, Bedingung, Pflicht | Gibt es heute nirgends. Siehe Kapitel 4 | Personal |
| `einstellungen` | Vollzeit-Stunden, Urlaubstage, Stammbüro je Unternehmen (`stammbuero`) | Kenjo oder Kontor-Einstellungen | Personal |
| `personen` | Zuständiges Büro (`buero`), Begründung bei Abweichung (`bueroGrund`) | Graph: `officeLocation`, Begründung in der Liste der Personalansicht | Personal. Vier Werte: Fürth, Wismar, Paphos, Tbilisi |
| Entwürfe | Angefangene Formulare mit Ersteller (`von`: Rolle, Person, Unternehmen), Schritt, letztes Feld, Zeitpunkt | Liste der Personalansicht, damit Personal auch Entwürfe aus anderen Browsern sieht | Personalansicht. Sichtbar für Ersteller, Personal und Geschäftsführung. Ein angefangener Austritt bleibt so vertraulich. |

Jede Person gehört zu genau einem Büro, auch im Homeoffice. Von dort kommt die Ausstattung, dort wird abgerechnet. Die Regel (Stammbüro, Vorschlag, wann eine Begründung nötig ist, Verschieben statt bestellen) steht in `js/logik.js` (`stammbuero`, `bueroVorschlag`, `bueroGrundNoetig`, `verschiebenVorschlag`) und ist getestet.

Die festen Auswahlwerte (Unternehmen, Team, Land, Büro) sind im Prototyp erfundene Namen in `KP.LISTEN`. In Kontor sind es die Werte aus dem Formular „Konto anlegen“. Sie steuern die dynamischen Gruppen und müssen genau so heißen wie dort.

## 3a. Ausstattung, Inventar und Einkauf

So hängen Vorlagen, Lager und Eintritt im Prototyp zusammen. Die Regeln stehen in `js/logik.js` und sind getestet (Gruppe „Feedback 4 und 15“ in `tests/logik.test.js`).

| Baustein | Im Prototyp | Was Kontor dafür braucht |
|---|---|---|
| Vorlage je Team | `d.ausstattung[team] = { geraet, zubehoer: [], software }`, Standard in `KP.AUSSTATTUNG` | Eine Liste mit einer Zeile je Team. Pflegen dürfen Personal und IT. |
| Teil | Ein Eintrag der Vorlage, zum Beispiel „Laptop Windows“ oder „Monitor“. `teilVon(gerät)` macht aus einem Gerät sein Teil. | Die gleiche Zuordnung, am besten als Feld am Gerät. |
| Inventar je Büro | Jedes Gerät hat `buero`. Frei ist, was `status: 'Frei'` hat und niemandem gehört. | Standort am Gerät. Vier Werte wie beim zuständigen Büro. |
| Abgleich | `abgleich(d, teile, buero)` sucht je Teil ein freies Gerät im Büro. Jedes Gerät zählt einmal. | Dieselbe Regel auf dem Server, damit zwei Eintritte nicht dasselbe Gerät bekommen. |
| Reservieren | Beim Anlegen bekommt das Gerät `pid` und `status: 'Reserviert'`. Fehlendes wird als `Zu bestellen` angelegt. Ist alles da, ist „Gerät bestellen“ erledigt. | Ein Schreibvorgang, der Vorgang und Geräte zusammen ändert. |
| Erster Tag | `ersterTagFaellig(d)` liefert, was an diesem Tag von „Reserviert“ zu „Ausgegeben“ wird. Der Prototyp stellt beim Laden um. | Ein täglicher Lauf auf dem Server. |
| Einkauf | `einkauf(d, tage)` sammelt je Büro, was für kommende Eintritte noch zu bestellen ist. | Eine Abfrage. Die Übersicht fragt mit 28 Tagen. |
| Verschieben | `verschiebenVorschlag(geraete, nach, teil)` findet das Büro mit den meisten freien Geräten dieser Art. Beim Verschieben wird das Gerät `Unterwegs zwischen Büros`, die Bestellung entfällt. | Dieselbe Regel. Wer verschickt, klickt „Ist angekommen“. |
| Absagen | Reservierte Geräte gehen zurück ins Lager, offene Bestellungen entfallen. | Ein Schreibvorgang mit Rückfrage. |
| Vertraulichkeit | `geraetStatus(d, g)` zeigt „Ausgegeben“ statt „Rückgabe offen“, wenn die angemeldete Person den Austritt nicht sehen darf. | Diese Regel gehört auf den Server. |

## 3b. Stellen und Bewerbungen

Heute kommen Bewerbungen über die Karriereseite in Kenjo. Der Prototyp bildet sie nur nach. Lebenslauf und Anhänge bleiben in Kenjo, Kontor speichert nur die Nummer und verlinkt. Die Regeln stehen in `js/logik.js` und sind getestet (Gruppe „Feedback 9 und 20“ in `tests/logik.test.js`, Ablauf in `tests/ablauf/stellen.py`).

| Baustein | Im Prototyp | Woher in Kontor |
|---|---|---|
| Stelle | `d.stellen[] = { id, titel, unternehmen, team, modell, buero, chef, art, stunden, start, plaetze, schluss, text, status, angelegt, ausgeschrieben }`. `status` ist `entwurf`, `ausgeschrieben`, `auswahl`, `besetzt` oder `abgebrochen`. „Bewerbungsschluss erreicht“ ergibt sich aus dem Datum (`stelleStatus`). | Kontor. Beim Ausschreiben geht die Stelle an Kenjo, damit sie auf der Karriereseite steht. |
| Bewerbung | `d.bewerbungen[] = { id, sid, vorname, nachname, mail, eingang, stufe, kenjo, urteile[], kommentare[], termine[], absageAm, talentpool, zusageAm, entwurf, pid }` | Name, Mail, Eingang und die Kenjo-Nummer aus Kenjo. Stufe, Einschätzungen, Kommentare und Termine in Kontor. |
| Stufe | `eingegangen`, `ansehen`, `gespraech`, `gespraech2`, `zusage`, `absage` | Kontor. Wenn Kenjo die Stufe auch kennt, in beide Richtungen abgleichen. |
| Einschätzung | `{ von: 'Personal' oder 'Teamleitung', pid, urteil: 'passt', 'unsicher' oder 'passtNicht', grund, am }`, je Rolle eine | Kontor. |
| Termin | `{ datum, zeit, art }`. Steht im Kalender, wer die Stelle sehen darf. | Kontor, später als Termin in Outlook (Microsoft Graph). Im Prototyp verschickt niemand eine Einladung. |
| Zusage | Legt einen Entwurf „Neuer Eintritt“ an (`eintrittAusBewerbung`) und reserviert freie Geräte mit `fuer: 'b' + id`. Beim Anlegen des Eintritts gehen sie auf die neue Person über. | Ein Schreibvorgang auf dem Server. |
| Absage | Mailvorlage mit Vorschau. Löschdatum 6 Monate nach der Absage, mit Einwilligung 24 Monate (Talentpool). | Die Mail schickt Kenjo oder Outlook. Das Löschen muss ein täglicher Lauf erledigen, in Kontor und in Kenjo. |

## 4. Die wichtigste offene Frage: Wo liegen Vorgänge, Checklisten und Verlauf?

Kontor hat nach meinem Stand keinen eigenen Datenspeicher. Es legt eine Ebene über Microsoft 365. Die Personalansicht braucht aber einen Ort für drei Dinge, die es heute nirgends gibt: den Vorgang mit seinem Stand, die Checklisten-Vorlagen und den Verlauf. Personaldaten gehören nicht dazu, nur Verweise auf Personen, Daten und Haken.

| Möglichkeit | So ginge es | Dafür | Dagegen |
|---|---|---|---|
| 1. Wie das heutige Offboarding | Kontor merkt sich beim Offboarding schon den Stand der Schritte. Derselbe Weg nimmt die Vorgänge der Personalansicht auf. | Kein neues System, ein Muster. | Ich weiß nicht, wo dieser Stand heute liegt und ob er Verlauf und Vorlagen tragen kann. |
| 2. SharePoint-Listen | Drei Listen: Vorgänge, Schritte, Vorlagen. Zugriff über Graph im Namen der angemeldeten Person. | Bleibt in Microsoft 365, Rechte und Verlauf sind eingebaut, Personal kann notfalls direkt hineinsehen. | Rechte je Zeile sind mühsam. Die Liste muss vor neugierigen Blicken geschützt sein. |
| 3. Entra Lifecycle Workflows für die IT-Schritte, Liste nur für den Rest | Konto, Gruppen und Lizenzen laufen als Workflow. Die Personalansicht zeigt deren Stand und führt nur die Schritte von Personal, Team, Hardware und Lohn selbst. | Die technischen Schritte laufen von allein und sind nachweisbar. | Braucht die Lizenz Entra ID Governance. Zwei Quellen für einen Zeitplan. |

Empfehlung: zuerst klären, wie Möglichkeit 1 heute gebaut ist. Trägt sie, ist sie der kürzeste Weg. Sonst Möglichkeit 2. Möglichkeit 3 ist eine spätere Ausbaustufe.

Was auch immer es wird: `js/speicher.js` zeigt die Schnittstelle, die die Oberfläche braucht. Im Prototyp ist sie bewusst klein und arbeitet sofort (`holen`, `legen`). In Kontor antwortet ein Dienst mit Verzögerung. Die Oberfläche muss dort also auf Antworten warten, Ladezustände zeigen und mit Fehlern umgehen. Das ist der größte Unterschied zum Prototyp.

## 4a. Anmeldung und Rechte

Im Prototyp meldest du dich als Demo-Person an (`KP.DEMO` in `js/daten.js`). Die Anmeldung liegt nur im Browser (`speicher.js`, Schlüssel `anmeldung`). In Kontor kommt beides aus Entra.

**Rollen als App-Rollen in Entra.** Kontor hat eine App-Registrierung. Dort legt die IT diese App-Rollen an und weist sie Personen oder Gruppen zu:

| App-Rolle (Arbeitsname) | Rolle im Prototyp | Bemerkung |
|---|---|---|
| `Personal.Nutzen` | Personal | Alle Unternehmen. |
| `Personal.Lesen` | Geschäftsführung | Nur lesen, alle Unternehmen. |
| `Personal.Admin` | Admin | Braucht zusätzlich ein Unternehmen, siehe unten. |
| `Personal.IT`, `Personal.Hardware`, `Personal.Lohn` | IT, Hardware, Lohn | Oder vorhandene Rollen der IT weiterverwenden. |
| keine | Teamleitung | Ergibt sich aus `manager` im Verzeichnis. |
| keine | Mitarbeitende | Jede angemeldete Person ohne andere Rolle. |

Die Rollen stehen im Anmelde-Token im Feld `roles`. Kontor liest sie beim Anmelden und gibt sie an die Personalansicht weiter. Das ersetzt `d.sicht`.

**Unternehmen des Admins.** Zwei Wege, beide funktionieren mit Graph:

1. **Gruppe je Unternehmen**, zum Beispiel „Personal-Admin Pixelwerk“. Wer in der Gruppe ist und die Rolle `Personal.Admin` hat, ist Admin für Pixelwerk. Vorteil: Die IT pflegt alles an einer Stelle. Gruppen kommen im Token als `groups` mit, bei vielen Gruppen über Graph (`/me/memberOf`).
2. **Attribut `companyName`** am Benutzer. Der Admin ist Admin für das Unternehmen, in dem er selbst angestellt ist. Vorteil: nichts zusätzlich zu pflegen. Nachteil: Wer für zwei Unternehmen arbeitet, geht so nicht.

Empfehlung: Weg 1, weil er auch einen Admin für mehrere Unternehmen erlaubt.

**Filter auf dem Server.** Im Prototyp filtern `darfSehen`, `darfPerson`, `darfGeraet` und `imUnternehmen` in `js/logik.js` im Browser. In Kontor gehört genau diese Regel auf den Server: Er schickt einem Admin nur Personen, Vorgänge und Geräte seines Unternehmens, auch in Suche, Zählern und Kalender. Ausblenden in der Oberfläche reicht nicht. Die Funktionen aus `logik.js` lassen sich dort als Vorlage übernehmen, die Tests in `tests/logik.test.js` (Gruppe „Feedback 19“) als Prüfliste.

**Vertraulichkeit auf dem Server.** Ein vertraulicher Austritt, Wechsel oder Eintritt (siehe [`RECHTE.md`](RECHTE.md), Kapitel 3a) darf den Browser von IT, Hardware, Lohn, Teamleitung und Mitarbeitenden gar nicht erreichen. Im Prototyp liegen alle Daten im Browser und die Oberfläche filtert. Das reicht in Kontor nicht: Wer die Entwicklerwerkzeuge öffnet, sähe sonst alles. Der Server muss deshalb:

1. Vorgänge mit `vertraulich` und ohne `vertraulich.bekannt` nur an Personal, Geschäftsführung, die eingeweihte Teamleitung und den freigegebenen Admin schicken.
2. Bei einem vertraulichen Austritt das Datum `austritt` der Person weglassen, Geräte nicht als „Rückgabe offen“ melden und die Person nicht als „Geht“ führen.
3. Eine vertraulich eintretende Person ganz weglassen und ihre reservierten Geräte ohne Namen schicken.
4. Alle Zahlen (Menü, Filter, Übersicht, Einkaufsliste) aus den bereits gefilterten Daten rechnen. Eine Zahl, die vor dem Filtern entsteht, verrät den Vorgang.
5. Auf einen Link zu einem verborgenen Vorgang genauso antworten wie auf einen, den es nicht gibt (404, nicht 403).
6. Die Schritte von IT, Hardware und Lohn erst nach der Bekanntgabe anlegen. Kommt die IT über Entra Lifecycle Workflows (Kapitel 4, Möglichkeit 3), startet der Workflow erst dann.

Als Vorlage dienen `geheimOffen`, `verborgen`, `austrittVon` und `personName` in `js/logik.js`. Als Prüfliste dient `tests/ablauf/vertraulich.py`: Für jede Rolle muss jede Antwort des Servers gleich aussehen wie ohne den vertraulichen Vorgang.

## 4b. Verzeichnis der Verarbeitungstätigkeiten

Jedes Unternehmen führt ein Verzeichnis darüber, welche personenbezogenen Daten es wofür verarbeitet (Art. 30 DSGVO). Die Personalansicht in Kontor ist eine eigene Verarbeitung und braucht dort einen Eintrag. Der Vorschlag unten passt zur Seite „Meine Daten“ im Prototyp: Beide kommen aus derselben Liste `KP.MEINE_DATEN` in `js/daten.js`. Den Eintrag prüfen die Person, die für Datenschutz zuständig ist, und die Personalabteilung. Fristen mit „Vorschlag“ sind noch nicht abgestimmt.

| Feld | Eintrag |
|---|---|
| Bezeichnung | Personalansicht in Kontor: Eintritte, Austritte und Wechsel planen und nachhalten |
| Verantwortlich | das jeweilige Unternehmen der Gruppe als Arbeitgeber. Arbeiten mehrere Unternehmen mit derselben Kontor-Instanz, ist zu klären, ob sie gemeinsam verantwortlich sind (Art. 26 DSGVO). |
| Zweck | Schritte beim Eintritt, Wechsel und Austritt planen, verteilen und nachweisen. Geräte zuordnen. Fragebogen der neuen Person bis zur Übergabe an Kenjo. Auskunft und Information der Beschäftigten (Art. 13 und 15 DSGVO). |
| Rechtsgrundlage | Art. 6 Abs. 1 Buchst. b DSGVO (Arbeitsvertrag), Art. 6 Abs. 1 Buchst. c DSGVO (Pflichten aus Steuer-, Sozial- und Arbeitsrecht), für besondere Kategorien Art. 9 Abs. 2 Buchst. b DSGVO mit § 26 Abs. 3 BDSG. Notfallkontakt freiwillig, Art. 6 Abs. 1 Buchst. a DSGVO. |
| Betroffene | Beschäftigte, Werkstudierende, Auszubildende, Praktikantinnen und Praktikanten, Freelancer, über Dienstleister Beschäftigte (EOR), Notfallkontakte. Bewerbungen bleiben in Kenjo und sind eine eigene Verarbeitung. |
| Datenkategorien | Name, Position, Team, Unternehmen, Büro, Arbeitsmodell. Vertragsdaten: erster Tag, Art, Stunden, Probezeit, Befristung. Private Kontaktdaten bis zum Start. Fragebogen: Anschrift, Geburtsdaten, Steuer-ID, Sozialversicherungsnummer, Krankenkasse, Kinder, Bankverbindung, freiwillig Schwerbehinderung. Geräte mit Seriennummer. Schritte, Fälligkeiten und Verlauf (wer hat was wann erledigt). Status der Vertraulichkeit. Anfragen auf Auskunft. |
| Empfänger intern | Personal (alles), Lohnbuchhaltung (Lohn und Vertrag), Geschäftsführung (lesend), Admin je Unternehmen (eigenes Unternehmen), IT und Hardware (nur ihre Schritte, keine privaten Kontaktdaten), Teamleitung (eigenes Team, keine privaten Kontaktdaten), alle Beschäftigten (Name, Position, Team und Datum bekannter Ein- und Austritte). Regeln in `docs/RECHTE.md`. |
| Empfänger extern | keine durch Kontor. Microsoft (Microsoft 365, Entra) und Kenjo als Auftragsverarbeiter mit bestehenden Verträgen. Krankenkassen, Finanzamt und Rentenversicherung erhalten Meldungen aus der Lohnabrechnung, nicht aus Kontor. |
| Drittland | nach den bestehenden Verträgen mit Microsoft und Kenjo. Kontor selbst überträgt nichts in ein Drittland. Für Beschäftigte in Georgien, Indien und anderen Ländern außerhalb der EU klärt die Datenschutzstelle die Grundlage der Übermittlung innerhalb der Gruppe. |
| Löschfristen | Fragebogen in Kontor: löschen, sobald Personal die Angaben in Kenjo eingetragen hat. Private Mail und Handynummer: beim Austritt. Vorgänge und Verlauf: ein Jahr nach dem letzten Schritt (Vorschlag). Geräte: bis zur Rückgabe, Verlauf ein Jahr (Vorschlag). Anfragen auf Auskunft: drei Jahre nach der Antwort, als Nachweis (Vorschlag). In Kenjo: Lohnkonto bis Ende des sechsten Jahres (§ 41 EStG), Buchungsbelege acht Jahre (§ 147 AO), übrige Akte üblich drei Jahre nach dem Austritt. Konto in Microsoft 365: Frist legt die IT fest. |
| Technische und organisatorische Maßnahmen | Anmeldung über Entra mit eigener Rolle `Personal.Nutzen`. Rechte und Vertraulichkeit filtert der Server, nicht der Browser (Kapitel 4a). Sensible Werte nur verdeckt, Aufdecken steht im Verlauf. Kein eigener Speicher für Lohn- und Steuerdaten: Sie liegen in Kenjo. Verschlüsselte Übertragung, Protokoll der Änderungen. |

Was im Prototyp dazu schon zu sehen ist:

- **Meine Daten:** Jede Rolle sieht für sich selbst, welche Angaben wo liegen, wofür, auf welcher Grundlage, wer sie sieht und wie lange sie bleiben. Sensible Werte stehen dort nur als Status.
- **Auskunft anfragen:** legt eine Anfrage an, die Personal oben auf der Übersicht sieht, mit Frist von einem Monat (Art. 12 Abs. 3 DSGVO). In Kontor braucht das eine eigene Ablage für Anfragen und eine Mail an Personal.
- **Datenschutzinformation übergeben:** Pflichtschritt im Eintritt vor dem Fragebogen. Der Text kommt aus derselben Liste. In Kontor geht er an die private Adresse, die Bestätigung kommt in den Verlauf.

## 5. Was sich fast eins zu eins übernehmen lässt

- **Fälligkeiten.** Jeder Schritt hat einen Abstand in Tagen zum Stichtag. Wochenenden und Feiertage verschieben den Termin: vor dem Stichtag nach vorn, danach nach hinten. Der Grund steht am Schritt. Gesetzliche Fristen bleiben als „spätestens am“ sichtbar.
- **Feiertage.** Bundesweite Feiertage und die der Länder. Für die Fristen einer Person zählt der Feiertag an ihrem Standort, im Homeoffice Bayern, im Ausland keiner. Der Kalender zeigt die Feiertage aller deutschen Standorte und schreibt dazu, wenn einer nur an einzelnen gilt. Feiertage im Ausland kennt der Prototyp nicht.
- **Bedingungen der Schritte.** „Nur mit Gerät“, „nur Homeoffice“, „nur Werkstudenten“, „nur unter 18“ und weitere. Sie hängen an den Angaben aus dem Formular.
- **Beschäftigungsarten.** Acht Arten mit Kontor-Typ, Standardstunden, Probezeit und zusätzlichen Schritten.
- **Urlaub.** Anteilig nach Arbeitstagen, gesetzliches Minimum, Zwölftel im Eintritts- und Austrittsjahr. In Kontor nur als Vorschau, die Wahrheit steht in Kenjo.
- **Prüfziffern.** Steuer-ID, Sozialversicherungsnummer und IBAN.
- **Vorschlag für die Mailadresse.** Aus Vor- und Nachname, mit Umlauten und mit Ausweichen, wenn die Adresse vergeben ist.
- **Zugehörigkeit.** Aus Unternehmen, Team, Land und Arbeitsmodell ergibt sich, zu welchen Gruppen jemand gehört. Im Prototyp ist das eine Vorschau mit Beispielgruppen. In Kontor kommt die echte Antwort aus den dynamischen Gruppen.

## 6. Was neu gebaut werden muss

1. **Anmeldung und Rechte.** Neue App-Rolle für Personal, Prüfung auf dem Server. Siehe [`RECHTE.md`](RECHTE.md), Kapitel 6.
2. **Lesen aus Graph.** Personen, vorgesetzte Person, Gruppen, Lizenzen, Geräte.
3. **Übergabe an die IT-Abläufe.** „Eintritt anlegen“ füllt das vorhandene Formular „Konto anlegen“ vor. „Austritt melden“ stößt das vorhandene Offboarding an. Die Schritte der IT melden ihren Stand zurück, damit sie im Zeitplan grün werden.
4. **Ablage für Vorgänge, Vorlagen und Verlauf.** Siehe Kapitel 4.
5. **Anbindung an Kenjo.** Mindestens Verweise („in Kenjo erledigen“ führt direkt in das Profil). Lesen und Schreiben über die Schnittstelle nur, wenn der Tarif sie enthält. Stand der Recherche in [`MARKT.md`](MARKT.md), Abschnitt 1.2.
6. **Benachrichtigungen.** Erinnern, Willkommensmail, Hinweis bei Überfälligkeit. Im Prototyp nur als Meldung. Entschieden ist ein Entwurf in Outlook statt einer selbst versendeten Mail.
7. **Mehrere Personen gleichzeitig.** Im Prototyp arbeitet eine Person in einem Browser. In Kontor ändern mehrere denselben Vorgang. Es braucht eine Regel, was bei gleichzeitigen Änderungen gilt.

## 7. Reihenfolge, die ich vorschlage

1. **Nur lesen.** Bereich „Personal“ mit eigener Rolle. Personenliste und Stammdatenblatt aus Graph, mit Verweis nach Kenjo. Kein Schreiben. Das zeigt früh, ob Rechte und Daten stimmen.
2. **Vorgänge und Zeitplan.** Ablage aus Kapitel 4, Checklisten, Abhaken, Verlauf. Eintritt, Austritt und Wechsel anlegen, noch ohne Übergabe an die IT-Abläufe.
3. **Übergabe an die IT.** Vorbefüllen von „Konto anlegen“, Anstoßen des Offboardings, Rückmeldung der Schritte.
4. **Geräte.** Liste und Verknüpfung mit dem Zeitplan.
5. **Fragebogen.** Nach der Entscheidung für einen der drei Wege.
6. **Kalender, Jedes Jahr, Benachrichtigungen.**

Jede Stufe ist für sich nutzbar. Nach Stufe 2 hat Personal schon den Überblick, den es sich gewünscht hat.

## 8. Was ich für den Einbau brauche

- Zugriff auf den Kontor-Code oder eine Beschreibung der Bausteine, damit die Personalansicht dazu passt.
- Eine Testumgebung oder eine Rolle, mit der sich der Bereich „Personal“ gefahrlos ausprobieren lässt.
- Die Antwort auf Kapitel 4.
- Die Antwort, welchen Kenjo-Tarif das Unternehmen hat und ob die Schnittstelle dazugehört.

## 9. Nicht geprüft

- Wie Kontor heute gebaut ist. Ich kenne die Oberfläche, nicht den Code.
- Welche Graph-Berechtigungen Kontor schon hat.
- Ob sich das Umwandeln in ein freigegebenes Postfach über Graph erledigen lässt oder weiter über die Exchange-Verwaltung laufen muss.
- Die Kenjo-Schnittstelle in der Praxis. Die Angaben in `MARKT.md` stammen aus der Dokumentation.
