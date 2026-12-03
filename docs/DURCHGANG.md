# Durchgang durch den Prototyp

Stand: 03.12.2026

Dieser Durchgang prüft den Stand nach dem Lauf mit dem Feedback des Kontor-Entwicklers. Neu sind vor allem Stellen und Bewerbungen, die Übersicht mit dem Kalender in der Mitte, die Checklisten nach Phasen und die Anleitung.

**So lief er:** Claude hat den Prototyp in jeder Rolle durchgeklickt, am Rechner und in Handybreite, hell und dunkel. Jeder Schritt wurde als Bild festgehalten und angesehen. Dazu liefen alle automatischen Tests, die Prüfung auf Barrieren mit axe und alle fünf Browser. **Menschen waren nicht dabei.** Der Durchgang findet Fehler, Widersprüche und unklare Stellen. Ob die Personalabteilung die Begriffe und Abläufe so versteht, zeigt erst der Durchgang mit ihr.

## Was geprüft wurde

| Rolle oder Gerät | Was durchgeklickt wurde | Ergebnis |
|---|---|---|
| Personal, Rechner | Stelle ansehen, Bewerbung öffnen, Zusage geben, Entwurf in „Vorgänge“ finden, Eintritt aus der Zusage bis „Prüfen“ | alles geschafft, 1 Befund |
| Teamleitung, Rechner | Übersicht, eigene Stelle, Bewerbung einschätzen, Checklisten (gesperrt) | alles geschafft, 1 Befund |
| IT, Rechner | Übersicht mit Kalender, Austritt mit Angaben, Stellen (gesperrt) | alles geschafft, 1 Befund |
| Admin, Rechner | Übersicht nur mit dem eigenen Unternehmen | ohne Befund |
| Handy, 390 Pixel | Übersicht, Stelle mit Bewerbungen, Anleitung, Kalender als Zeitraster | alles geschafft, 1 Hinweis |
| Zwei Tabs, Doppelklick, Neuladen | Zusage doppelt, letzter Platz in einem anderen Tab vergeben, Absage im anderen Tab, Neuladen mitten im Verschieben | 1 Befund |
| Barrieren (axe), hell und dunkel, 1440 und 390 Pixel | alle 19 Seiten und 5 offene Fenster | 4 Befunde |

## Gefunden und behoben

| Nr. | Befund | Was jetzt gilt |
|---|---|---|
| 1 | Die IT sah im Kalender auf der Übersicht fremde Schritte, zum Beispiel „Entscheidung zur Probezeit“. | Der Kalender zeigt der IT, der Hardware und Lohn nur eigene Schritte und die, auf die sie warten. Die Regel sitzt in der Logik und gilt für jeden Kalender. Zwei neue Tests. |
| 2 | Die Teamleitung sah die private Mailadresse von Bewerberinnen und Bewerbern. | Die Mailadresse sieht nur Personal, weil nur Personal Zu- und Absagen schickt. |
| 3 | Vergab ein zweiter Tab den letzten Platz, während im ersten die Rückfrage zur Zusage offen war, rechnete die Bestätigung mit dem alten Stand. | Vor der Zusage und der Absage holt Kontor den frischen Stand. Sind die Plätze inzwischen weg, steht das in einer Meldung, und es gibt keine weitere Zusage. |
| 4 | Die Knöpfe der Formularschritte hatten eine andere Beschriftung für Vorlesehilfen als sichtbar. | Die Beschriftung beginnt mit dem sichtbaren Text, der Stand („vollständig“, „noch offen“) folgt. |
| 5 | Links mitten im Text (Anleitung, Einkaufsliste) waren nur an der Farbe zu erkennen. | Sie sind unterstrichen. |
| 6 | Die kleinen Zahlen in den Reitern der Checklisten waren zu blass. | Sie haben vollen Kontrast. |
| 7 | Das Seitenfenster (Bewerbung, Zeitplan) war technisch als Randspalte ausgezeichnet. | Es ist ein Dialog, wie es sich verhält. |
| 8 | In der schmalen linken Spalte der Übersicht waren die Aufgaben gequetscht. | Der Stand rückt unter den Titel, der Titel bricht nicht mehr nach jedem Wort um. |

Dazu zwei Prüfungen im Browser-Test, die den neuen Aufbau noch nicht kannten. Sie waren falsch, nicht die Seite: Das erste Kästchen der Übersicht liegt jetzt in „Deine Aufgaben“, und ein Datum steht nach dem Verlassen des Feldes als 01.04.2027 da.

## Was gut funktioniert

- Der Weg von der Bewerbung zum ersten Arbeitstag ist durchgängig: Zusage, Entwurf mit Name, Team, Büro, Stunden und Start, dann der Eintritt mit Zeitplan.
- Jede Rolle sieht nur, was sie braucht. Die IT kommt weder über das Menü noch über die Adresse an Stellen und Bewerbungen. Den Grund für einen Austritt sehen nur Personal, Admin und Geschäftsführung.
- Die Teamleitung sieht nur ihre eigene Einschätzung, Personal alle und die Summe.
- Doppelklicks und zwei offene Tabs erzeugen keine doppelten Zusagen und keine kaputten Daten.
- Die Übersicht zeigt am Rechner Aufgaben, Kalender und wer kommt und geht nebeneinander, am Handy die Aufgaben zuerst.
- Die Checklisten sind mit den Karten je Phase deutlich kürzer. Am Handy lassen sich die Karten wischen.
- Die Anleitung druckt sauber mit Logo und ohne Menü.
- Keine Seite scrollt seitlich, weder am Rechner noch am Handy. Keine Fehler in der Konsole, keine Anfrage an fremde Server.

## Offen

1. **Das Zeitraster im Kalender am Handy** zeigt fünf Spalten auf 390 Pixeln. Es lässt sich in seinem Kasten zur Seite schieben, die Liste ist am Handy aber angenehmer. Vorschlag: Am Handy startet die Woche immer als Liste.
2. **Die Begrüßung** („Guten Abend“) und „Gespeichert um“ folgen der echten Uhr, alles andere dem festen Heute des Prototyps (02.12.2026).
3. **Ausstattung je Team** hat 27 Karten. Das ist lang. Wenn die Personalabteilung nur wenige Teams pflegt, hilft eine Suche oder eine Gruppierung nach Unternehmen.
4. **Die Tour ist für alle Rollen die von Personal.** Die IT liest zum Beispiel „Hier planst du Eintritte“. (offen seit dem ersten Durchgang)
5. **Hinweise an Schritten sprechen immer Personal an**, auch wenn eine andere Rolle sie liest. (offen seit dem ersten Durchgang)
6. **Auswahl „Vorgesetzte Person“ und „Pate“ zeigt alle Personen**, auch Werkstudenten und gerade Eingetretene. (offen seit dem ersten Durchgang)
7. **Beim Wechsel auf 40 Stunden** muss man erst oben auf „Vollzeit“ umstellen. Die Meldung sagt es, die Reihenfolge führt aber in den Fehler. (offen seit dem ersten Durchgang)

## Was der Durchgang nicht geprüft hat

- Ob die Personalabteilung, die Teamleitungen und die IT die Begriffe so verstehen. Das zeigt nur der Durchgang mit ihnen.
- Ob die Stufen der Bewerbung und die Phasen der Checklisten zum Alltag passen.
- Bedienung mit Vorlesehilfe. Geprüft sind Tastatur, Kontrast, Beschriftungen und axe, nicht das Vorlesen selbst.
- Echte Handys und Safari auf dem Mac. Geprüft sind Handybreite, die Nachbildung von iPhone und Android und WebKit, die Technik von Safari.

## Der erste Durchgang

Am Vormittag des 03.12.2026 haben vier KI-Testpersonen den Prototyp ohne Vorwissen bedient (Personal, die anderen Rollen, die neue Person, Handy). Sie fanden 60 Befunde. 24 wurden sofort behoben, vier nach einer Entscheidung des Projektleiters. Die übrigen stehen oben unter „Offen“ oder sind inzwischen erledigt: Die Suche findet jetzt auch Stellen und Bewerbungen, und „Development“ und „Development-Free“ stehen als eigene Karten mit ihrer Ausstattung unter „Ausstattung je Team“.
