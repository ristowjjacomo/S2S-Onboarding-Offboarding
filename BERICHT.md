# Lauf-Bericht · Großer Qualitätslauf

**02.12.2026, 18:30 Uhr · Lauf begonnen, dieser Stand ist der Plan**

**Live-Seite:** https://ristowjjacomo.github.io/S2S-Onboarding-Offboarding/

## Plan für diesen Lauf

1. **Schrift und Sicherheit**
   - Inter als woff2 (400, 500, 600, 700) nach `assets/fonts/`, alle Verbindungen zu Google entfernen.
   - Content-Security-Policy und Referrer-Policy als meta-Tags. Das kleine Skript im Kopf der Seite wandert dafür in eine eigene Datei.
   - Fußzeile mit dem Hinweis, dass nichts gespeichert oder gesendet wird.
   - Alle Dateien nach echten Namen, Adressen, Rollennamen und Geheimnissen durchsuchen.
2. **Eingaben absichern**
   - Namen, doppelte Person, E-Mail-Adresse mit Vorschlag, private Mail, Mobilnummer.
   - Datumsregeln mit Wochenende und Feiertagen, Befristung, Probezeit, Wochenstunden.
   - Vorgesetzte Person, Land und Büro, offene Vorgänge, Geräte und Seriennummern.
3. **Logik und Berechnungen**
   - Datumsrechnung in `logik.js` als reine Funktionen bündeln, Monatsende und Schaltjahr richtig rechnen.
   - Fälligkeiten vom Wochenende oder Feiertag auf einen Werktag legen und kennzeichnen.
   - `tests/logik.test.html` mit mindestens 40 Fällen.
   - Zähler und Listen gegeneinander prüfen.
4. **Rückfragen und Sicherheitsnetz**
   - Rückfragen mit Zusammenfassung, auch bei Checklisten, die laufende Vorgänge betreffen.
   - Nachfrage beim Verlassen eines angefangenen Formulars.
5. **Sprache und Gestaltung**
   - Alle Texte der Oberfläche überarbeiten, Beispiele in den Feldern, kurze Erklärungen.
6. **Testen**
   - Skript lokal und auf der Live-Seite, mit Fehleingaben. Hell und dunkel, 360 bis 1440 Pixel, keine externen Anfragen.
   - Screenshots neu erzeugen.
7. **Bericht**
   - Diese Datei und `README.md` am Ende vollständig schreiben.
