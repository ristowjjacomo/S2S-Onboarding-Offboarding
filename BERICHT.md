# Lauf-Bericht: Feedback vom Kontor-Entwickler

**Stand: 03.12.2026 (Lauf läuft, Punkte 1, 2, 3 und 5 fertig)**

**Live-Seite:** https://ristowjjacomo.github.io/S2S-Onboarding-Offboarding/

## Worum es geht

Der Kontor-Entwickler und der Projektleiter haben den Prototyp getestet und elf Punkte zurückgemeldet. Dieser Lauf setzt sie um. Es gibt keine Rückfragen zwischendurch. Wo ich selbst entscheide, steht die Begründung am Ende des Berichts. Alle bisherigen Funktionen bleiben, außer wo das Feedback etwas ausdrücklich streicht.

Nach jedem Punkt laufen die Tests, dann wird committet und gepusht. Dieser Plan wird beim Arbeiten abgehakt.

## Plan

- [x] **1. Ausbildung:** Hinweis „Kontor plant drei Schritte ein“ entfernen. Kammer, Ausbildungsplan und Berufsschule werden einfache, abschaltbare Erinnerungen für Personal. Alle Texte auf versprochene Automatik prüfen und geänderte Stellen auflisten.
- [x] **5. Alter:** kein harter Stopp unter 15. Neue Art „Schülerpraktikum“ mit Checkliste. Altersregeln nach dem Jugendarbeitsschutzgesetz in `logik.js` mit Tests. Quelle in `docs/RECHERCHE.md`.
- [x] **2. Arbeitszeit:** Knopf „Gleichmäßig verteilen“, auf halbe Stunden, Summe stimmt immer. Automatisch neu verteilen, solange niemand eigene Stunden eingetragen hat.
- [x] **3. Berufsschule:** zuerst die Form (Blockunterricht, jede Woche, weiß ich noch nicht), danach nur die passenden Felder. Schultage zählen bei der Verteilung der Stunden.
- [x] **6. Datumsauswahl:** eigene Auswahl für alle Datumsfelder, Tippen mit automatischen Punkten, Geburtsdatum mit Jahr zuerst. Einlesen in `logik.js` mit Tests.
- [x] **10. Kleinigkeiten:** keine Umbrüche mitten im Wort, Hinweise zu verschobenen Terminen fachlich richtig und dezent.
- [x] **8. Zeitplan nach Phasen filtern:** Phasen-Karten steuern die Liste, Wahl in der Adresse, offene Schritte aus früheren Phasen bleiben sichtbar.
- [x] **7. Prüfen kurz und direkt:** eine Zeile statt langer Liste, Zeitplan im Seitenfenster, fehlende Angaben direkt in „Prüfen“ ausfüllen, Rücksprung nach „Prüfen“. Für Eintritt, Austritt, Wechsel und Fragebogen.
- [x] **4. Ausstattung:** feste Vorlage je Team, Inventar je Büro, Reservieren beim Anlegen, Einkaufsliste, Stand je Teil überall. Logik in `logik.js` mit Tests. Datenmodell in `docs/KONTOR-EINBAU.md`.
- [x] **9. Stellen und Bewerbungen:** neuer Bereich „Stellen“, Bewerbungen in Stufen, Zusage führt zum Eintritt, Absage mit Löschfrist, Rollen. Marktvergleich in `docs/MARKT.md`, Rechte in `docs/RECHTE.md`, Datenmodell in `docs/KONTOR-EINBAU.md`.
- [x] **14. Entwürfe gehören zu den Vorgängen:** kein eigener Menüpunkt mehr. Entwürfe stehen in „Vorgänge“ mit Status „Entwurf“ und eigenem Filter. Alte Links auf die Entwürfe leiten weiter.
- [x] **15. Geräte erst eingrenzen:** Übersicht nach Büro und Typ, Liste erst nach Filter, Filter in der Adresse, Beispieldaten für etwa 120 Personen.
- [x] **16. Schlank für Personal:** Technik für Personal nur unter „Mehr erfahren“ (Gruppen, Programme, Speicherorte), IT und Admin sehen sie offen. Eintritt gezählt: Vollzeit 24 Felder, davon 14 Pflicht, die meisten vorbelegt. „Deine Aufgaben“ oben kommt mit dem neuen Aufbau der Übersicht in Punkt 17.
- [x] **17. Kalender:** Herzstück der Übersicht in der Mitte, links „Deine Aufgaben“, rechts wer kommt, geht, wechselt und offene Stellen. Mittlere Breite: Aufgaben oben, Kalender darunter. Handy: alles untereinander, Aufgaben zuerst. Schalter je Art, Wochenansicht als Zeitraster, „Zeit vorschlagen“.
- [x] **22. Checklisten erst auswählen, dann einstellen:** Oben eine Karte je Phase mit Satz, Zahl der Schritte und davon Pflicht, dazu „Alle Phasen“. Beim Öffnen ist die erste Phase gewählt, darunter stehen nur ihre Schritte. Gleich für Eintritt, Austritt, Wechsel, Schülerpraktikum und Ausstattung je Team (eine Karte je Team mit Gerät und Zahl der Teile). Die Wahl steht in der Adresse, die Zurück-Taste geht. Am Handy wischen. Entscheidung: Das Schülerpraktikum ist keine eigene Liste, sondern ein Ausschnitt der Eintritts-Liste. Was du dort änderst, gilt auch beim Eintritt; ein Hinweis sagt das. Tests: 13 Logik, 24 Klicks.
- [x] **18. Standorte:** vier Büros (Fürth, Wismar, Paphos, Tbilisi), jede Person hängt an einem Büro, Stammbüro je Unternehmen unter Einstellungen, Ausnahme mit Begründung. Die Regel zum Verschieben steht in der Logik, die Knöpfe dazu kommen mit Punkt 4 und 15 auf die Geräteseite. Dortmund und Cham entfallen.
- [x] **19. Anmeldung und Rechte:** Demo-Anmeldung, Rechte je Rolle und je Unternehmen, Demo-Personen für jede Rolle.
- [x] **20. Bewerbungen:** nur „Passt“, „Passt nicht“, „Unsicher“ mit Begründung.
- [x] **21. Anleitung:** Neue Seite „Anleitung“ hinter dem Fragezeichen oben rechts (die Tour hat jetzt ein Dreieck). 14 Kapitel: was Kontor Personal ist, wie du dich zurechtfindest, ein Abschnitt je Rolle (der eigene ist markiert), die Abläufe Stelle, Bewerbungen, Zusage, Eintritt, Fragebogen, Austritt mit Vertraulichkeit, Wechsel, Geräte, Kalender, Checklisten, dazu häufige Fragen. Bilder hell und dunkel, druckbar mit Logo, als PDF zu sichern. Der Text steht nur in `js/anleitung.js`; daraus entstehen Seite und `docs/ANLEITUNG.md`. Regel 7 in `CLAUDE.md` sagt jetzt, wie. Entscheidung dabei: Den Grund für einen Austritt sehen nur noch Personal, Admin und Geschäftsführung (vorher alle, die den Vorgang sehen). Test `anleitung.py` prüft Inhalt, alle Links, alle Bilder, Druck, Rollen und Handy.
- [ ] **11. Qualität und Bericht:** alle Tests in allen Browsern, Chaos auch für Stellen, Tour, Bilder und Galerie, `docs/DURCHGANG.md` neu, `README.md` und dieser Bericht.

Die Reihenfolge weicht von der Nummerierung ab. Kleine, unabhängige Punkte kommen zuerst, damit sie früh fertig und gepusht sind. Die Datumsauswahl (6) kommt vor „Prüfen“ (7) und vor „Stellen“ (9), weil beide sie brauchen. Die Ausstattung (4) kommt vor „Stellen“ (9), weil die Stelle die Team-Vorlage schon zeigt. Die Punkte 14 und 15 kamen während des Laufs dazu. Die Geräte-Übersicht (15) baue ich zusammen mit dem Inventar je Büro (4), die Entwürfe (14) vor „Stellen“, weil der Filter „Stellen“ in derselben Liste steht.

**Hinweis:** Die Punkte 14 und 15 verweisen auf einen Punkt 12 (Vertraulichkeit), und es gibt einen Filter für die Geschäftsführung. Die Punkte 12 und 13 habe ich nicht bekommen. Ich baue Vertraulichkeit so, wie es die Punkte 14, 15, 17 und 19 beschreiben: Austritte sieht nur, wer sie angelegt hat, dazu Personal und Geschäftsführung, bis die anderen Rollen für ihre Schritte davon wissen müssen. Die Punkte 18 bis 21 kamen ebenfalls während des Laufs dazu. Die Anmeldung (19) baue ich vor Stellen und Kalender, weil fast alles andere von den Rechten abhängt. Die Standorte (18) baue ich vor der Ausstattung (4), weil das Inventar an den Büros hängt.

## Stand vor diesem Lauf

Der Prototyp war nach dem großen Lauf „Von vorne bis hinten“ abgeschlossen. Alle Tests waren grün: Logik 640 von 640, Formulare 586 von 586, Fragebogen 266 von 266, Entwürfe 41 von 41, Austritt 16 von 16, Rollen 10 von 10, Chaos 19 von 19, alle fünf Browser 433 von 433. Der vorige Bericht steht im Verlauf der `README.md`.
