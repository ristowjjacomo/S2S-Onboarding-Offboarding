# Lauf-Bericht: Feedback vom Kontor-Entwickler

**Stand: 03.12.2026, 15:10 Uhr (Lauf läuft, Punkt 1 fertig)**

**Live-Seite:** https://ristowjjacomo.github.io/S2S-Onboarding-Offboarding/

## Worum es geht

Der Kontor-Entwickler und der Projektleiter haben den Prototyp getestet und elf Punkte zurückgemeldet. Dieser Lauf setzt sie um. Es gibt keine Rückfragen zwischendurch. Wo ich selbst entscheide, steht die Begründung am Ende des Berichts. Alle bisherigen Funktionen bleiben, außer wo das Feedback etwas ausdrücklich streicht.

Nach jedem Punkt laufen die Tests, dann wird committet und gepusht. Dieser Plan wird beim Arbeiten abgehakt.

## Plan

- [x] **1. Ausbildung:** Hinweis „Kontor plant drei Schritte ein“ entfernen. Kammer, Ausbildungsplan und Berufsschule werden einfache, abschaltbare Erinnerungen für Personal. Alle Texte auf versprochene Automatik prüfen und geänderte Stellen auflisten.
- [x] **5. Alter:** kein harter Stopp unter 15. Neue Art „Schülerpraktikum“ mit Checkliste. Altersregeln nach dem Jugendarbeitsschutzgesetz in `logik.js` mit Tests. Quelle in `docs/RECHERCHE.md`.
- [ ] **2. Arbeitszeit:** Knopf „Gleichmäßig verteilen“, auf halbe Stunden, Summe stimmt immer. Automatisch neu verteilen, solange niemand eigene Stunden eingetragen hat.
- [ ] **3. Berufsschule:** zuerst die Form (Blockunterricht, jede Woche, weiß ich noch nicht), danach nur die passenden Felder. Schultage zählen bei der Verteilung der Stunden.
- [ ] **6. Datumsauswahl:** eigene Auswahl für alle Datumsfelder, Tippen mit automatischen Punkten, Geburtsdatum mit Jahr zuerst. Einlesen in `logik.js` mit Tests.
- [ ] **10. Kleinigkeiten:** keine Umbrüche mitten im Wort, Hinweise zu verschobenen Terminen fachlich richtig und dezent.
- [ ] **8. Zeitplan nach Phasen filtern:** Phasen-Karten steuern die Liste, Wahl in der Adresse, offene Schritte aus früheren Phasen bleiben sichtbar.
- [ ] **7. Prüfen kurz und direkt:** eine Zeile statt langer Liste, Zeitplan im Seitenfenster, fehlende Angaben direkt in „Prüfen“ ausfüllen, Rücksprung nach „Prüfen“. Für Eintritt, Austritt, Wechsel und Fragebogen.
- [ ] **4. Ausstattung:** feste Vorlage je Team, Inventar je Büro, Reservieren beim Anlegen, Einkaufsliste, Stand je Teil überall. Logik in `logik.js` mit Tests. Datenmodell in `docs/KONTOR-EINBAU.md`.
- [ ] **9. Stellen und Bewerbungen:** neuer Bereich „Stellen“, Bewerbungen in Stufen, Zusage führt zum Eintritt, Absage mit Löschfrist, Rollen. Marktvergleich in `docs/MARKT.md`, Rechte in `docs/RECHTE.md`, Datenmodell in `docs/KONTOR-EINBAU.md`.
- [ ] **14. Entwürfe gehören zu den Vorgängen:** kein eigener Menüpunkt mehr. Entwürfe stehen in „Vorgänge“ mit Status „Entwurf“ und eigenem Filter. Alte Links auf die Entwürfe leiten weiter.
- [ ] **15. Geräte erst eingrenzen:** Übersicht nach Büro und Typ, Liste erst nach Filter, Filter in der Adresse, Beispieldaten für etwa 120 Personen.
- [ ] **11. Qualität und Bericht:** alle Tests in allen Browsern, Chaos auch für Stellen, Tour, Bilder und Galerie, `docs/DURCHGANG.md` neu, `README.md` und dieser Bericht.

Die Reihenfolge weicht von der Nummerierung ab. Kleine, unabhängige Punkte kommen zuerst, damit sie früh fertig und gepusht sind. Die Datumsauswahl (6) kommt vor „Prüfen“ (7) und vor „Stellen“ (9), weil beide sie brauchen. Die Ausstattung (4) kommt vor „Stellen“ (9), weil die Stelle die Team-Vorlage schon zeigt. Die Punkte 14 und 15 kamen während des Laufs dazu. Die Geräte-Übersicht (15) baue ich zusammen mit dem Inventar je Büro (4), die Entwürfe (14) vor „Stellen“, weil der Filter „Stellen“ in derselben Liste steht.

**Hinweis:** Die Punkte 14 und 15 verweisen auf einen Punkt 12 (Vertraulichkeit), und es gibt einen Filter für die Geschäftsführung. Die Punkte 12 und 13 habe ich nicht bekommen. Wie ich damit umgehe, steht bei Punkt 14 und 15.

## Stand vor diesem Lauf

Der Prototyp war nach dem großen Lauf „Von vorne bis hinten“ abgeschlossen. Alle Tests waren grün: Logik 640 von 640, Formulare 586 von 586, Fragebogen 266 von 266, Entwürfe 41 von 41, Austritt 16 von 16, Rollen 10 von 10, Chaos 19 von 19, alle fünf Browser 433 von 433. Der vorige Bericht steht im Verlauf der `README.md`.
