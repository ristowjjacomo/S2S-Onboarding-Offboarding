# Durchgang mit Testpersonen

Stand: 03.12.2026

Vier Testpersonen haben den Prototyp bedient, ohne ihn vorher zu kennen. Sie durften nur sehen, klicken und tippen, so wie ein Mensch am Bildschirm. Den Code haben sie nicht gelesen. Jede bekam Aufgaben und sollte aufschreiben, wo sie stolpert.

**Wichtig:** Die Testpersonen waren KI-Agenten, keine Menschen. Sie finden Widersprüche, kaputte Stellen und unklare Texte zuverlässig. Sie ersetzen nicht den Durchgang mit der Personalabteilung. Der steht noch aus.

## Wer was getestet hat

| Testperson | Gerät | Aufgaben | Ergebnis |
|---|---|---|---|
| Personal | Rechner, 1440 Pixel | Tour, Eintritt mit Unterbrechung, Fragebogen senden, abhaken, Austritt, Entwurf löschen und zurückholen, Urlaub nachschlagen | 7 von 7 geschafft, 16 Befunde |
| IT, Hardware, Lohn, Teamleitung | Rechner, hell und dunkel | Eigene Schritte finden, fremde Schritte nicht abhaken können, geschützte Angaben nicht sehen, Gerät eintragen, Kalender, versteckte Seiten suchen | 7 von 7 geschafft, 20 Befunde |
| Neue Person und Personal | erst Rechner, dann Handy | Fragebogen ausfüllen mit falschen Werten, absenden, prüfen, zurückgeben, freigeben, Wechsel melden | 5 von 7 ganz, 2 teilweise, 12 Befunde |
| Handy | 390 Pixel, hell und dunkel | Tour, Menü, Zeitplan, Fragebogen, Eintritt, Kalender, Geräte, Suche | 5 von 7 ganz, 2 teilweise, 12 Befunde |

Der erste Handy-Durchgang lief versehentlich in Rechnerbreite. Der Fehler lag im Testwerkzeug. Er wurde behoben und der Handy-Teil wiederholt.

## Was gut ankam

- Die Übersicht sagt sofort, womit man anfängt.
- Ein unterbrochenes Formular findet man wieder und landet im selben Schritt.
- Vor jedem Anlegen, Melden, Senden und Löschen kommt eine Rückfrage mit Zusammenfassung, danach „Rückgängig“.
- Fehlermeldungen sagen, was falsch ist und was zu tun ist, zum Beispiel bei IBAN und Steuer-ID.
- Geschützte Angaben sind für die IT nicht sichtbar. Für Personal und Lohn sind sie verdeckt, und das Aufdecken steht im Verlauf.
- Die Teamleitung sieht nur ihr Team. Über die Suche kommt man nicht an fremde Vorgänge.
- Als IT ist keine Seite erreichbar, die nicht im Menü steht.
- Am Handy sind Menü, Suche, Listen, Tour und Rückfragen gut bedienbar, hell wie dunkel.

## Behoben nach dem Durchgang

| Nr. | Befund | Was jetzt gilt |
|---|---|---|
| 1 | Beim Austritt zeigte die Vorschau andere Termine und einen Schritt weniger als der spätere Zeitplan. | Vorschau und Zeitplan rechnen mit denselben Angaben. |
| 2 | Lohn und Teamleitung konnten auf dem Stammdatenblatt Geräte ausgeben. | Ausgeben können nur Personal, IT und Hardware. |
| 3 | Hakte die IT über die Geräteliste einen Hardware-Schritt ab, stand im Verlauf „Hardware“. | Im Verlauf steht, wer wirklich geklickt hat. |
| 4 | Zurückgeben des Fragebogens ging ohne Begründung. Die neue Person wusste nicht, was sie ändern soll. | Die Rückfrage verlangt einen Satz. Die neue Person liest ihn oben im Fragebogen. |
| 5 | Am Schritt „Fragebogen senden“ im Zeitplan fehlte der Knopf zum Senden. | Der Knopf steht direkt am Schritt. |
| 6 | Wer erst nächstes Jahr anfängt, sah beim Urlaub „in 2026: 0 Tage“. | Es steht der Urlaub im Eintrittsjahr da. |
| 7 | Nach einem Austritt stand „Angelegt.“ | Es steht „Gemeldet.“ |
| 8 | Bei 100 Prozent stand im Fragebogen noch „Teilweise ausgefüllt“. | Es steht „Fertig zum Absenden“. |
| 9 | Lohn las „Sieh die Angaben durch und gib sie frei“, kann aber nicht freigeben. | Lohn liest, dass die Personalabteilung prüft und freigibt. |
| 10 | Andere Rollen lasen „Dann oben Wechsel melden“ und fanden den Menüpunkt nicht. | Den Hinweis sieht nur Personal. |
| 11 | Der Link zum Fragebogen führte IT und Teamleitung auf eine Seite ohne Fragebogen. | Für diese Rollen ist es Text, kein Link. |
| 12 | Die neue Teamleitung landete beim Wechsel über „Stammdatenblatt“ auf einer Sperrseite. | Den Knopf sieht nur, wer die Seite öffnen darf. |
| 13 | Unter „Nächste Woche“ standen Schritte in 14 Tagen. | Die Gruppe heißt „Später“. |
| 14 | „Alle 8“ neben „Nur Pflichtschritte 9“. | Beide zählen nur offene Schritte. |
| 15 | Die Rückfrage beim Löschen eines Entwurfs sagte nicht, dass man es zurücknehmen kann. | Sie sagt es. |
| 16 | Text zum Arbeitsplan las sich, als hätte die Person 20 Stunden. | „Höchstens 20 Stunden in der Vorlesungszeit“. |
| 17 | Wechsel nur der Stunden enthielt „beide Teams informieren“. | „Person und betroffene Teams informieren“. |
| 18 | Handy: Der Prototyp-Kasten und der Fuß des Formulars nahmen den halben Bildschirm. | Der Kasten ist klein, der Fuß hat zwei Zeilen statt drei. |
| 19 | Handy: Nach „Weiter“ stand die Seite wieder ganz oben, das Formular war nicht zu sehen. | Die Seite springt zur Schrittleiste, das Formular ist im Blick. |
| 20 | Handy: Der Name des offenen Schritts war abgeschnitten. | Er bricht um. |
| 21 | Handy: Im Monatskalender änderte ein Tipp auf einen Tag nichts Sichtbares. | Die Liste des Tages kommt in den Blick. |
| 22 | Handy: Neben den Reitern im Vorgang stand ein grauer Balken. | Er ist weg. |
| 23 | Handy: Platzhalter der Suchfelder mitten im Wort abgeschnitten. | Sie enden mit Auslassungspunkten. |
| 24 | Handy: Meldungen lagen über dem Fuß des Formulars. | Sie stehen darüber. |

## Entschieden und umgesetzt am 03.12.2026

Vier Befunde brauchten eine Entscheidung des Projektleiters. Sie sind entschieden und gebaut.

| Befund | Entscheidung | Was jetzt gilt |
|---|---|---|
| IT, Hardware und Lohn sahen im Zeitplan alle Schritte, auch „Entscheidung zur Probezeit“. | Nur eigene Schritte und die, auf die sie warten. | Zeitplan, Übersicht und Kalender zeigen diesen Rollen nur das. Der Zeitplan sagt dazu, wie viele Schritte es insgesamt sind. |
| Lohn sah Anschrift und Notfallkontakt offen. | Zusätzlich verdeckt. | Für Lohn stehen beide verdeckt da und lassen sich einzeln aufdecken, mit Vermerk im Verlauf. |
| Lohn sah einen Wechsel nicht. | Eigener Schritt für Lohn. | Ändern sich Stunden oder Beschäftigungsart, steht „Abrechnung anpassen“ für Lohn im Zeitplan, und Lohn sieht den Wechsel. |
| „In die neuen Aufgaben einweisen“ gehörte beiden Teamleitungen. | Nur die neue Teamleitung. | Beim Wechsel in ein anderes Team hakt nur die neue Teamleitung ab. Bleibt das Team gleich, die bisherige. |

Ebenfalls am 03.12.2026 entschieden: Auf dem Stammdatenblatt sieht die IT weder Probezeit und Urlaub noch private Mailadresse und Mobilnummer. Die Teamleitung sieht Probezeit und Urlaub, aber keinen privaten Kontakt.

Auf dem Stammdatenblatt steht für Rollen ohne eigenen Schritt jetzt „Es läuft ein Vorgang, für deine Rolle steht darin kein Schritt“ statt „läuft kein Vorgang“.

## Offen geblieben

Diese Punkte sind richtig beobachtet, aber nicht behoben.

1. **Die Tour ist für alle Rollen die von Personal.** IT liest „Hier planst du Eintritte“.
2. **Hinweise an Schritten sprechen immer Personal an**, auch wenn eine andere Rolle sie liest („Nach deiner Freigabe …“).
3. **Die neue Person kann nach dem Absenden ihre geschützten Angaben nicht mehr im Klartext prüfen** und sieht keinen Kontaktweg zur Personalabteilung.
4. **Auswahl „Vorgesetzte Person“ und „Pate“ zeigt alle Personen**, auch Werkstudenten und gerade Eingetretene.
5. **Beim Wechsel auf 40 Stunden** muss man erst oben auf „Vollzeit“ umstellen. Die Meldung sagt es, die Reihenfolge führt aber in den Fehler.
6. **Kleinigkeiten:** Seriennummer wird ohne Hinweis umgeschrieben. Im Wochenkalender steht bei „Erster Tag“ das Wort „Eintritt“ doppelt. Der Titel eines Pflicht-Dialogs heißt anders als der Schritt. Die Suche findet nur Personen und Geräte, keine Begriffe wie „Urlaub“. Auf der Geräteseite steht am Handy viel vor der Liste. „Gespeichert um“ zeigt die echte Uhrzeit, alles andere das feste Prototyp-Datum. „Development“ und „Development-Free“ stehen ohne Erklärung nebeneinander.

## Was der Durchgang nicht geprüft hat

- Ob echte Sachbearbeiterinnen die Begriffe so verstehen. Das zeigt nur der Durchgang mit der Personalabteilung.
- Ob die Reihenfolge und die Abstände der Schritte zum Alltag passen.
- Bedienung mit Vorlesehilfe. Geprüft sind Tastatur, Kontrast und Beschriftungen, nicht das Vorlesen selbst.
- Echte Handys. Geprüft ist die Handybreite im Browser und die Nachbildung von iPhone und Android.
