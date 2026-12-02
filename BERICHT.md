# Lauf-Bericht · Feinschliff für die Personalabteilung

**02.12.2026, 17:00 Uhr**

**Live-Seite:** https://ristowjjacomo.github.io/S2S-Onboarding-Offboarding/

Ziel dieses Laufs: Der Prototyp soll für eine Person aus der Personalabteilung ohne IT-Kenntnisse sofort verständlich sein, bevor der Link dorthin geht.

## Was in diesem Lauf gemacht wurde

1. **Neue feste Regel** in `CLAUDE.md` eingetragen (Regel 0: `BERICHT.md` am Ende jedes Laufs).
2. **Entscheidungen aus der letzten Runde umgesetzt:** vier Mitarbeitertypen bleiben, als Lizenz steht überall „Microsoft 365 E5“, die E-Mail-Adresse wird immer mit der Hauptdomain gebildet.
3. **Logo und Farben:** Das Logo steht in der Seitenleiste, mit einer eigenen Fassung für das dunkle Design. Favicon und Handy-Symbol sind aus der Bildmarke erzeugt. Die Akzentfarbe ist jetzt das Violett aus dem Logo (#5357ae), im Dunkeln etwas heller (#6064c4).
4. **Kritischer Durchgang** aus Sicht der Personalabteilung, siehe unten. Alle Fundstellen sind behoben.
5. **Neue Startseite**, kurze Tour, Rückgängig in den Meldungen, leere Zustände mit nächstem Klick, einheitliche Sprache, Tastatur und Handy.
6. **Screenshots** der wichtigsten Seiten in hell und dunkel liegen in `docs/screenshots/`.

Hinweis: Der Ordner mit dem Logo hieß `assests/`. Er wurde in `assets/` umbenannt.

## Kritischer Durchgang: Wo man gezögert, gesucht oder geraten hätte

Durchgespielt wurden: Eintritt einer Werkstudentin im Homeoffice, Austritt mit Laptop-Rückgabe, Teamwechsel, Gerät eintragen, Aufgaben abhaken.

### Startseite

| Fundstelle | Jetzt |
|---|---|
| Vier Zahlen oben sagten nicht, was heute zu tun ist. In den Beispielen war für Personal heute gar nichts fällig. | Oben steht ein Satz wie „Heute steht 1 Schritt an, 1 ist überfällig“ und direkt darunter die Aufgabe, mit der man anfängt. Die Beispiele haben jetzt etwas für heute und etwas Überfälliges. |
| Begrüßung war immer „Guten Morgen“. | Richtet sich nach der Uhrzeit. |
| „Überfällig“ führte zur Liste aller offenen Vorgänge. | Führt zu einem eigenen Filter „Überfällig“. |
| Die Zahlen im Menü waren nicht erklärt. | Erklärung beim Darüberfahren und für Vorleseprogramme. |
| Aufgabenliste ohne Ordnung nach Dringlichkeit. | Gruppen „Überfällig“, „Heute“, „Diese Woche“, „Nächste Woche“, dazu Filter. |
| „Erinnern“: Wer bekommt was? | Erklärt im Kartentext und am Knopf. Die Meldung sagt, wer erinnert wurde. |
| Falsch abgehakt, was nun? | Jede Meldung hat 8 Sekunden lang „Rückgängig“. |

### Neuer Eintritt

| Fundstelle | Jetzt |
|---|---|
| „MFA“, „EOR-Anbieter“, „Anmeldename“, „Lizenzen“, „Gruppen“, „Verteiler“, „So entsteht das Konto“ | „Sichere Anmeldung“, „Dienstleister im Ausland“, „E-Mail-Adresse und Anmeldung“, „Programme“, „Gehört automatisch zu“, „Das richtet die IT daraus ein“ |
| Länder hießen „Germany“ und „Georgia nonEU“. | Angezeigt wird „Deutschland“ und „Georgien (nicht EU)“. Gespeichert bleibt der Kontor-Wert. |
| „Docking“ | „Dockingstation“ |
| Unklar, welche Felder Pflicht sind. | Pflichtfelder haben einen Stern, alle anderen den Zusatz „freiwillig“. |
| Erster Tag an einem Samstag fiel nicht auf. | Hinweis „Das ist ein Samstag. Passt das so?“ |
| Bei kurzfristigem Start standen Schritte mit Datum in der Vergangenheit im Plan, ohne Erklärung. | Hinweis in der Prüfung, die Zeilen sind markiert. |
| Nach dem Anlegen fehlte „und was mache ich jetzt?“. | Grüne Meldung mit dem nächsten eigenen Schritt. |
| Seite neu geladen: alle Eingaben weg. | Der Entwurf bleibt gespeichert, im Formular steht „Entwurf gespeichert“. |
| „Abbrechen“ löschte ohne Rückfrage. | Rückfrage, sobald etwas eingetragen ist. |
| Nach „Weiter“ blieb der Fokus unten. | Der Fokus springt auf die neue Überschrift. |

### Austritt

| Fundstelle | Jetzt |
|---|---|
| „Freigegebenes Postfach“ | „Aufheben und fürs Team lesbar machen (empfohlen)“. Der IT-Begriff steht klein darunter. |
| Datum in der Vergangenheit ohne Hinweis. | Hinweis, dass dann alle Schritte sofort fällig sind. |
| Rückgabe in der Geräteliste und der Schritt im Zeitplan hingen nicht zusammen. | Verknüpft. Im Zeitplan führt ein Knopf zu den Geräten. Ist das letzte Gerät zurück, ist der Schritt von selbst erledigt. |
| Schritte der IT wie „Lizenzen zurückgeben“ oder „Zugänge einsammeln“ waren Fachsprache. | Jeder Schritt hat einen Satz, der sagt, was passiert. |
| Person ohne Geräte: leere Seite. | Satz mit dem nächsten Klick. |

### Wechsel

| Fundstelle | Jetzt |
|---|---|
| „Gruppen vorher“ und „Gruppen nachher“ | „Gehört heute zu“ und „Gehört danach zu“ |
| Neues Team, alte vorgesetzte Person: leicht zu übersehen. | Hinweis am Feld. |
| Warum fehlen Personen in der Auswahl? | Erklärt unter dem Feld. |

### Geräte

| Fundstelle | Jetzt |
|---|---|
| Was bedeuten die Status, und in welcher Reihenfolge? | Zeile „Der Weg eines Geräts“ über der Liste. „Frei“ heißt „Frei (im Lager)“. |
| „Rückgabe anfordern“ ließ sich versehentlich anklicken. | Zurückhaltender Knopf, dazu „Rückgängig“. |
| Neues Gerät war in der Liste nicht zu erkennen. | Die neue Zeile leuchtet kurz auf. |
| „Seriennummer wird vergeben“ ließ sich nie nachtragen. | Knopf „Eintragen“ an der Zeile. |
| Wo steht die Seriennummer? | Hinweis im Formular. |

### Abhaken und Zeitplan

| Fundstelle | Jetzt |
|---|---|
| Die Knöpfe „Demo: IT erledigt“ sahen aus, als müsste Personal sie drücken. | Hinter einem Schalter „Zum Ausprobieren“ versteckt. |
| Kästchen am Handy klein. | Größer, mit größerer Tippfläche. |
| Abschluss eines Vorgangs ging unter. | Meldung „Geschafft!“ und etwas Konfetti. |
| Verlauf ohne klare Aussage. | Einträge beginnen mit „Erledigt:“. |

### Überall

| Fundstelle | Jetzt |
|---|---|
| Schalter in den Checklisten ohne Rückmeldung. | Meldung mit „Rückgängig“. |
| Leere Zustände ohne nächsten Schritt. | Jeder leere Zustand hat einen Satz und einen Knopf. |
| Mal „wähl“, mal „wähle“. | Durchgehend „wähle“, „trage ein“, „prüfe“. |
| Reiter nicht mit Pfeiltasten bedienbar, kein Kürzel für die Suche. | Pfeiltasten wechseln den Reiter, „/“ springt in die Suche. |
| Am Handy rutschten die Knöpfe „Zurück“ und „Weiter“ aus dem Bild. | Sie bleiben unten stehen. |

## Testergebnis

Getestet in Chrome, gesteuert per Skript, mit Prüfung der Konsole nach jedem Ablauf.

- **Abläufe:** Tour (alle 7 Schritte, überspringen, erneut aufrufen), abhaken und rückgängig, erinnern, Eintritt einer Werkstudentin im Homeoffice mit allen Fehlermeldungen, Entwurf über Neuladen hinweg, Austritt mit Laptop-Rückgabe bis zum Abschluss, Teamwechsel, Gerät eintragen, Gerät ausgeben, Checklisten, Suche, alle leeren Zustände, Abbrechen mit Rückfrage. **Alles bestanden.**
- **Breiten:** 360, 390, 480, 641, 768, 901, 1024, 1181, 1280 und 1440 Pixel, jeweils hell und dunkel, alle 12 Seiten und die Formularschritte. **Kein seitliches Scrollen, kein abgeschnittenes Element.**
- **Konsole:** keine Fehler.
- **Kontrast:** Weiß auf der Akzentfarbe 6,3 zu 1 (hell) und 5,1 zu 1 (dunkel). Akzent-Text auf Hintergrund mindestens 7,2 zu 1. Das Grün der Häkchen wurde nachgedunkelt.

**Nicht getestet:** Safari, Firefox, ein echtes Handy und ein Vorleseprogramm. Die Handybreite wurde in Chrome nachgestellt. Die veröffentlichte Seite wurde nach dem Push nur auf Erreichbarkeit geprüft, die Abläufe liefen lokal.

## Offene Punkte

- Das Team heißt in Kontor „Development-Free“. Für Außenstehende ist nicht klar, was das bedeutet. Der Wert ist unverändert übernommen.
- Das Logo ist im Original grau auf weiß und hat dort wenig Kontrast (3 zu 1). Das liegt am Logo selbst. Für das dunkle Design wurde es eingefärbt.
- Geräte lassen sich weder bearbeiten noch löschen. Eine falsche Eingabe lässt sich nur direkt danach zurücknehmen.
- „Gerät bestellen“ im Zeitplan ändert den Status in der Geräteliste noch nicht. Verknüpft ist bisher nur die Rückgabe.
- Wer bereits Daten aus der ersten Runde im Browser hatte, sieht wieder den Anfangsstand.

## Entscheidungen für den Projektleiter

**A. Logo im dunklen Design**
1. Eingefärbte Fassung behalten (heller, gut lesbar). So ist es jetzt.
2. Originallogo auf einer weißen Fläche zeigen.

**B. Teamname „Development-Free“**
1. So lassen, wie er in Kontor steht.
2. In der Oberfläche einen verständlichen Namen anzeigen. Dafür brauche ich die Bedeutung.

**C. Geräte bearbeiten und löschen**
1. Für den Prototyp reicht der jetzige Stand.
2. Bearbeiten und Löschen ergänzen.

**D. Wie geht es weiter?**
1. Link jetzt an die Personalabteilung geben und Rückmeldungen sammeln.
2. Vorher noch eine Runde: Kalenderansicht und Willkommensmail als Vorschau.
3. Vorher auf einem echten Handy und in Safari gegenprüfen.
