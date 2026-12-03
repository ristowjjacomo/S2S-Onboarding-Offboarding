# Lauf-Bericht: Feedback vom Kontor-Entwickler

**Stand: 03.12.2026, 20:30 Uhr. Der Lauf ist fertig.**

**Live-Seite:** https://ristowjjacomo.github.io/S2S-Onboarding-Offboarding/
**Anleitung:** https://ristowjjacomo.github.io/S2S-Onboarding-Offboarding/#/anleitung
**Galerie:** https://ristowjjacomo.github.io/S2S-Onboarding-Offboarding/docs/screenshots/

## Was in diesem Lauf passiert ist

Der Kontor-Entwickler und der Projektleiter haben den Prototyp getestet und Punkte zurückgemeldet, erst elf, dann im Lauf weitere bis Nummer 22. Alle sind umgesetzt, getestet, committet und gepusht, jeder Punkt für sich. Rückfragen gab es keine. Wo ich selbst entschieden habe, steht unten der Grund. Alle bisherigen Funktionen sind geblieben.

**Die Punkte 12 und 13 habe ich nie bekommen.** Die Punkte 14 und 15 verweisen auf Punkt 12 (Vertraulichkeit). Ich habe Vertraulichkeit so gebaut, wie es die Punkte 14, 15, 17, 19 und 21 beschreiben. Falls 12 und 13 etwas anderes wollten, bitte nachreichen.

## Feedback Kontor-Entwickler: so umgesetzt

| Nr. | Wunsch | So umgesetzt |
|---|---|---|
| 1 | Ausbildung ohne vorgetäuschte Automatik | Kammer, Ausbildungsplan und Berufsschule sind abschaltbare Erinnerungen für Personal. Texte, die „von allein“ oder eine Übertragung nach Kenjo versprachen, sind ehrlich formuliert. |
| 2 | Arbeitszeit verteilen | Knopf „Gleichmäßig verteilen“ auf halbe Stunden, die Summe stimmt immer. Ohne eigene Werte verteilt Kontor beim An- und Abwählen der Tage neu. |
| 3 | Berufsschule | Erst die Form (Blockunterricht, jede Woche, weiß ich noch nicht), dann nur die passenden Felder. Schultage zählen als Arbeitszeit. |
| 4 | Ausstattung | Feste Vorlage je Team, Abgleich mit dem Lager des Büros, Vorhandenes wird reserviert, Fehlendes bestellt, Einkaufsliste mit „Verschieben statt bestellen“. |
| 5 | Kein harter Stopp unter 15 | Altersregeln nach dem Jugendarbeitsschutzgesetz, neue Art „Schülerpraktikum“ mit eigener Checkliste. Quelle in `docs/RECHERCHE.md`. |
| 6 | Datumsauswahl | Eigene Auswahl für alle Datumsfelder, Tippen mit automatischen Punkten, Geburtsdatum mit dem Jahr zuerst, Feiertage markiert. |
| 7 | Prüfen kurz und direkt | Eine Zeile statt langer Liste, Zeitplan im Seitenfenster, Fehlendes direkt in „Prüfen“ ausfüllen, Rücksprung nach „Prüfen“. |
| 8 | Zeitplan nach Phasen | Phasen-Karten steuern die Liste, Wahl im Link, offene Schritte aus früheren Phasen bleiben sichtbar, am Handy wischen. |
| 9 | Stellen und Bewerbungen | Neuer Bereich „Stellen“: Ausschreibung mit (m/w/d) und Wortprüfung, Bewerbungen in sechs Stufen, Gespräche im Kalender, Zusage legt den Eintritt als Entwurf an und reserviert Geräte, Absage mit Löschfrist, Talentpool nur mit Einwilligung. |
| 10 | Kleinigkeiten | Keine Umbrüche mitten im Wort, Hinweise zu verschobenen Terminen nennen alle freien Tage. |
| 14 | Entwürfe zu den Vorgängen | Kein eigener Menüpunkt mehr. Entwürfe stehen in „Vorgänge“ mit eigenem Filter. Alte Links leiten weiter. |
| 15 | Geräte erst eingrenzen | Übersicht nach Büro und Typ, die Liste kommt erst nach dem Filter, Filter im Link, rund 120 Personen und 200 Geräte als Beispiel. |
| 16 | Schlank für Personal | Gruppen, Programme und Speicherorte stehen für Personal unter „Mehr erfahren“. IT und Admin sehen sie offen. |
| 17 | Kalender als Herzstück | Übersicht in drei Spalten: Aufgaben, Kalender, wer kommt, geht, wechselt und offene Stellen. Mittlere Breite: Aufgaben oben. Handy: Aufgaben zuerst. Schalter je Art, Woche als Zeitraster, „Zeit vorschlagen“ mit Hinweis auf Outlook. |
| 18 | Standorte | Vier Büros (Fürth, Wismar, Paphos, Tbilisi), jede Person hängt an einem Büro, Stammbüro je Unternehmen, Ausnahme mit Begründung. |
| 19 | Anmeldung und Rechte | Demo-Anmeldung „Mit Microsoft“, Rollen Geschäftsführung, Admin je Unternehmen und Mitarbeitende dazu, Rechte in `docs/RECHTE.md`. |
| 20 | Einschätzung von Bewerbungen | Nur „Passt“, „Unsicher“ oder „Passt nicht“, immer mit Begründung und Hinweis auf das AGG. |
| 21 | Anleitung | Seite hinter dem Fragezeichen oben rechts und `docs/ANLEITUNG.md` aus einer Quelle (`js/anleitung.js`). Ein Abschnitt je Rolle, alle Abläufe mit Bildern, druckbar mit Logo. |
| 22 | Checklisten erst auswählen | Karten je Phase mit Satz, Zahl der Schritte und Pflicht, erst dann die Schritte. Gleich für Eintritt, Austritt, Wechsel, Schülerpraktikum und Ausstattung je Team. Wahl im Link, Zurück-Taste geht, am Handy wischen. |
| 11 | Qualität | Alle Tests grün, fünf Browser, axe ohne Befund, Chaos auch für Stellen, Tour mit Stellen und Kalender, Bilder und Galerie neu, `docs/DURCHGANG.md` neu. |

## Testergebnis

Lokal, nach der letzten Änderung am Code:

| Prüfung | Ergebnis |
|---|---|
| Logik (`tests/logik.test.html`) | 881 von 881 |
| Formulare, vier Breiten | 586 von 586 |
| Fragebogen, vier Breiten | 279 von 279 |
| Entwürfe | 62 von 62 |
| Austritt | 16 von 16 |
| Rollen | 10 von 10 |
| Rechte | 35 von 35 |
| Feedback 1 bis 10 | 100 von 100 |
| Geräte | 44 von 44 |
| Stellen und Bewerbungen | 74 von 74 |
| Schlank für Personal | 10 von 10 |
| Kalender | 28 von 28 |
| Checklisten | 24 von 24 |
| Anleitung (Inhalt, alle Links, alle Bilder, Druck) | 43 von 43 |
| Chaos, 250 Aktionen je Rolle | 19 von 19 |
| Chaos Stellen (Doppelklick, zwei Tabs, Neuladen) | 18 von 18 |
| Barrieren mit axe, 19 Seiten und 5 Fenster, hell und dunkel, 1440 und 390 Pixel | 86 von 86 |
| Chrome, Firefox, WebKit, iPhone, Android | 473 von 473 |

Der Durchgang durch alle Rollen fand acht Fehler, alle behoben, darunter zwei zur Sichtbarkeit (Kalender der IT, Mailadresse von Bewerbungen für die Teamleitung) und einen mit zwei Tabs bei der Zusage. Einzelheiten in [`docs/DURCHGANG.md`](docs/DURCHGANG.md).

Live geprüft nach dem Push: WebKit 95 von 95 und iPhone 94 von 94 ohne Befund. In Chrome, Firefox und Android sind nur „Konsole“ und „fremde Anfragen“ rot; das kommt vom Schutzprogramm auf dem Testrechner, die Seite live ist Byte für Byte die aus dem Repo. Einzelheiten in der `README.md`, Abschnitt „Live“.

## Meine Entscheidungen und warum

1. **Demo-Teamleitung ist überall Carla Vogt (Support).** Vorher führte die Anmeldeseite zu einer anderen Teamleitung als die Rollenwahl. Die Beispielstelle 1 ist deshalb „Support-Spezialist (m/w/d)“.
2. **Eine neue Stelle wird ab dem ersten Wort als Entwurf gespeichert**, wie Eintritte. Entwürfe von Stellen sieht nur Personal.
3. **Löschfrist für Absagen 6 Monate:** 2 Monate für Ansprüche nach § 15 Abs. 4 AGG, 3 Monate für die Klage nach § 61b ArbGG, dazu Luft für die Zustellung. Talentpool 24 Monate, nur mit Einwilligung.
4. **Die Teamleitung sieht nur ihre eigene Einschätzung**, damit sie sich nicht an Personal ausrichtet. Personal sieht alle und die Summe.
5. **Ein Termin mit Datum schiebt die Bewerbung mindestens auf „Gespräch“.** Ziehen geht nur am Rechner, Knöpfe gibt es immer. Alles mit „Rückgängig“.
6. **Sind alle Plätze vergeben, fragt Kontor, ob die übrigen eine Absage bekommen.** „Später entscheiden“ ist möglich.
7. **Das Schülerpraktikum ist ein Ausschnitt der Eintritts-Checkliste**, keine eigene Liste. So pflegt Personal jeden Schritt nur einmal. Ein Hinweis sagt, dass Änderungen auch beim Eintritt gelten.
8. **Den Grund für einen Austritt sehen nur Personal, Admin und Geschäftsführung.** Vorher sah ihn jeder, der den Vorgang sah. Das war eine offene Frage in `docs/RECHTE.md`; ich habe die vorsichtige Antwort gewählt.
9. **Die private Mailadresse einer Bewerbung sieht nur Personal**, weil nur Personal Zu- und Absagen schickt.
10. **Die Tour hat jetzt ein Dreieck, das Fragezeichen öffnet die Anleitung.** Die Aufgabe verlangte das Fragezeichen für die Anleitung.
11. **Der Text der Anleitung steht nur in `js/anleitung.js`.** Seite und `docs/ANLEITUNG.md` entstehen daraus, ein Test prüft, dass beide gleich sind. So laufen sie nie auseinander.
12. **„Zeit vorschlagen“ sucht von 9 bis 17 Uhr ohne Mittag (12 bis 13 Uhr), an Werktagen in Bayern, in halben Stunden.** Outlook kommt erst in Kontor dazu; das steht an jedem Vorschlag.
13. **Die Wahl der Kalender-Schalter merkt sich der Browser** und gilt auf der Übersicht und im ganzen Kalender gleich.

## Offene Punkte

- Sieben Befunde aus dem Durchgang, siehe `docs/DURCHGANG.md`, Abschnitt „Offen“. Der größte: Die Tour ist für alle Rollen die von Personal.
- Der Durchgang mit Menschen aus der Personalabteilung steht aus.
- Rollen und Anmeldung sind im Prototyp eine Ansicht, kein Schutz. In Kontor regeln das Entra und der Server.
- Es wird nichts versendet: Zu- und Absagen, Fragebogen-Link und Erinnerungen sind angedeutet.

## Fragen an die Personalabteilung

1. Passen die sechs Stufen einer Bewerbung (Eingegangen, Ansehen, Gespräch, Zweites Gespräch, Zusage, Absage) zu eurem Ablauf?
2. Soll die Teamleitung die Einschätzungen der anderen sehen, nachdem sie selbst eingeschätzt hat?
3. Wer außer euch darf den Grund für einen Austritt sehen? Im Prototyp nur Personal, Admin und Geschäftsführung.
4. Reicht für die Ausstattung je Team eine Vorlage pro Team, oder braucht es Ausnahmen je Position?
5. Sind 6 Monate Löschfrist und 24 Monate Talentpool so richtig?

## Fragen an den Kontor-Entwickler

1. Bewerbungen und Lebensläufe: Bleiben sie in Kenjo, und Kontor zeigt nur Stufe und Einschätzung? So ist es im Prototyp gedacht.
2. „Zeit vorschlagen“: Reicht die Frei-Gebucht-Abfrage aus Outlook über Graph, oder soll Kontor Termine selbst anlegen?
3. Wo liegen Stellen, Einschätzungen und Kommentare, wenn Kontor keinen eigenen Speicher hat? Siehe `docs/KONTOR-EINBAU.md`, Kapitel 3b und 4.
4. Kann die Rolle Teamleitung weiter aus „vorgesetzte Person“ im Verzeichnis kommen, auch für die Stellen?
5. Gibt es Hardware als eigene Gruppe in Entra?

## Entscheidungen für den Projektleiter

1. **Zeitraster am Handy**
   a) Am Handy startet die Woche immer als Liste, das Zeitraster gibt es nur am Rechner (Empfehlung).
   b) So lassen: Das Zeitraster lässt sich im Kasten zur Seite schieben.
2. **Tour je Rolle**
   a) Eigene kurze Tour für IT, Hardware, Lohn und Teamleitung, mit ihren Seiten (Empfehlung).
   b) Eine Tour für alle, die Texte neutral formulieren.
   c) So lassen.
3. **Ausstattung je Team mit 27 Karten**
   a) Gruppiert nach Unternehmen, mit Suchfeld (Empfehlung).
   b) So lassen.
4. **Durchgang mit Menschen**
   a) Termin mit der Personalabteilung und einer Teamleitung, 60 Minuten, mit der Anleitung als Leitfaden (Empfehlung).
   b) Erst die Punkte 1 bis 3 bauen, dann der Termin.
