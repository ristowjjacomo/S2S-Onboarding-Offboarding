# Durchgang durch den Prototyp

Stand: 03.12.2026, Abend

Dieser Durchgang prüft den Stand nach dem Lauf mit Vertraulichkeit und Filtern. Neu sind vertrauliche Austritte, Wechsel und Eintritte, die Filter auf der Personenseite, eine eigene Tour je Rolle und die Ausstattung je Team nach Unternehmen.

**So lief er:** Claude hat den Prototyp in jeder Rolle durchgeklickt, am Rechner und in Handybreite. Jeder Schritt wurde als Bild festgehalten und angesehen. Dazu liefen alle automatischen Tests. Ein neuer Test vergleicht für jede Demo-Person jede Seite, jeden Zähler, den Kalender und die Suche mit einer Welt, in der es die vertraulichen Vorgänge gar nicht gibt. **Menschen waren nicht dabei.** Ob die Personalabteilung die Begriffe und Abläufe so versteht, zeigt erst der Termin mit ihr.

## Was geprüft wurde

| Rolle oder Gerät | Was durchgeklickt wurde | Ergebnis |
|---|---|---|
| Personal, Rechner | Übersicht mit Warnung, vertraulicher Austritt, Rückfrage zur Bekanntgabe, vertraulicher Eintritt, Kalender mit Schloss, Austritt melden | alles geschafft, ohne Befund |
| Teamleitung Development, Rechner | eingeweihter Austritt von Martin Seifert | 1 Befund |
| Teamleitung Support | nicht eingeweihter Austritt von Stefan Roth | nichts zu sehen, wie gewollt |
| Admin Nordlicht Software | Übersicht und Personen ohne Freigabe | nichts zu sehen, wie gewollt |
| IT, Hardware, Lohn | Personen mit Status „Gehen“, Geräte, Kalender, Suche | 2 Lücken, vom Test gefunden |
| Mitarbeitende | eigenes Stammdatenblatt mit „Wer kommt, wer geht“ | 1 Befund |
| Geschäftsführung | Vorgänge mit Schloss | ohne Befund |
| Handy, 390 Pixel | Übersicht, Filter-Fenster, vertraulicher Austritt, Vorgänge | ohne Befund |

## Gefunden und behoben

| Nr. | Befund | Was jetzt gilt |
|---|---|---|
| 1 | Bei den reservierten Geräten der vertraulich eintretenden Person stand für IT und Hardware „Start Do, 01.04.2027“. Das verriet, dass bald jemand anfängt. | Ohne Recht steht dort nur „Reserviert“ und „für einen Eintritt reserviert“, ohne Namen und ohne Tag. |
| 2 | Beim Wechsel in die Rolle Teamleitung schlug Kontor die Leitung vor, in deren Team am meisten los ist. Dabei zählten vertrauliche Vorgänge mit. | Vertrauliche Vorgänge zählen beim Vorschlag nicht mehr. |
| 3 | Die eingeweihte Teamleitung sah „Gib den Austritt frei oder sprich die IT direkt an“. Freigeben kann aber nur Personal. | Die Warnung sieht nur Personal. |
| 4 | Mitarbeitende sahen auf ihrer Seite den Link „Alle Personen“, dürfen die Liste aber nicht öffnen. | Der Link steht nur da, wo die Rolle die Liste sehen darf. |
| 5 | Die Schalter „Vertraulich bis zur Unterschrift“ im Eintritt ließen die Seite am Rechner um 5 Pixel zur Seite scrollen. | Der Text im Schalter bricht um. |

## Die sieben offenen Befunde aus dem letzten Durchgang

| Nr. | Befund | Was jetzt gilt |
|---|---|---|
| 1 | Das Zeitraster im Kalender am Handy zeigte fünf Spalten auf 390 Pixeln. | Am Handy ist die Woche immer eine Liste. Das Zeitraster gibt es nur am Rechner. Entschieden vom Projektleiter (Entscheidung 1). |
| 2 | Die Begrüßung („Guten Abend“) folgte der echten Uhr, alles andere dem festen Heute. | Die Begrüßung lautet „Hallo“ und der Vorname, ohne Tageszeit. „Gespeichert um“ bleibt bei der echten Uhr, weil es sagt, wann du wirklich gespeichert hast. |
| 3 | Ausstattung je Team hatte 27 Karten. | Die Teams stehen nach Unternehmen gruppiert, oben gibt es eine Suche. Teams ohne Personen stehen unter „Noch ohne Personen“. Entscheidung 3. |
| 4 | Die Tour war für alle Rollen die von Personal. | Jede Rolle hat ihre eigene kurze Tour mit 3 bis 5 Schritten. Sie startet beim ersten Anmelden von selbst, der Browser merkt sich das je Rolle. Entscheidung 2. |
| 5 | Hinweise an Schritten sprachen immer Personal an. | Liegt ein Schritt bei einer anderen Rolle, beginnt der Hinweis mit „Für die IT:“, „Für das Hardware-Team:“ und so weiter. |
| 6 | Die Auswahl „Vorgesetzte Person“ und „Pate“ zeigte alle Personen. | Vorgesetzte Person: keine Werkstudenten, kein Praktikum, keine Ausbildung, kein Minijob. Wer schon ein Team führt, steht oben. Pate oder Patin: nur, wer seit mindestens drei Monaten da ist, das eigene Team oben. |
| 7 | Beim Wechsel auf 40 Stunden musste man erst auf „Vollzeit“ umstellen. | Tippst du bei Teilzeit die volle Stundenzahl ein, stellt Kontor die Art von selbst auf „Vollzeit“ und sagt es am Feld. Umgekehrt genauso. |

## Was gut funktioniert

- Ein vertraulicher Austritt hinterlässt für IT, Hardware, Lohn, die nicht eingeweihte Teamleitung, den Admin ohne Freigabe, Mitarbeitende und die neue Person keine Spur. Der Test vergleicht 18 Seiten, 8 Kalenderansichten und 8 Suchbegriffe je Rolle.
- Ein direkter Link auf einen vertraulichen Vorgang sieht genauso aus wie ein Link auf einen, den es nicht gibt.
- Die Rückfrage vor der Bekanntgabe nennt jede Stelle, die den Vorgang danach sieht. Im Verlauf steht, wer ihn wann freigegeben hat.
- Die Filter bleiben beim Neuladen, beim Teilen der Adresse und mit der Zurück-Taste erhalten. Mit 1500 zusätzlichen Personen dauert ein Filterklick unter 400 Millisekunden.
- Keine Seite scrollt seitlich, weder am Rechner noch am Handy. Keine Fehler in der Konsole, keine Anfrage an fremde Server.

## Offen

1. **Vertraulich nur im Browser.** Im Prototyp liegen alle Daten im Browser, die Oberfläche filtert. In Kontor muss der Server filtern, sonst sieht man alles in den Entwicklerwerkzeugen. Beschrieben in [`KONTOR-EINBAU.md`](KONTOR-EINBAU.md), Kapitel 4a.
2. **Die Warnung kommt 5 Werktage vorher.** Ob das der IT reicht, weiß nur die IT.
3. **„Wer kommt, wer geht“ für Mitarbeitende** zeigt Name, Position und Team. Ob das so gewollt ist, entscheidet die Personalabteilung.
4. **Die Zuordnung eines Teams zu einem Unternehmen** rechnet Kontor aus den Personen. 14 Teams haben im Prototyp niemanden und stehen unter „Noch ohne Personen“. In Kontor sollte das Team sein Unternehmen selbst kennen.

## Was der Durchgang nicht geprüft hat

- Ob die Personalabteilung, die Teamleitungen und die IT die Begriffe so verstehen.
- Bedienung mit Vorlesehilfe. Geprüft sind Tastatur, Kontrast, Beschriftungen und axe, nicht das Vorlesen selbst.
- Echte Handys und Safari auf dem Mac. Geprüft sind Handybreite, die Nachbildung von iPhone und Android und WebKit, die Technik von Safari.

## Frühere Durchgänge

Am Vormittag des 03.12.2026 haben vier KI-Testpersonen den Prototyp ohne Vorwissen bedient und 60 Befunde gefunden. Am Nachmittag folgte ein Durchgang mit Stellen, Bewerbungen und Anleitung mit 8 behobenen Befunden. Die sieben, die danach offen waren, stehen oben mit ihrer Lösung.
