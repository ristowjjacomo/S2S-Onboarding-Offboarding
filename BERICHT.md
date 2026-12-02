# Lauf-Bericht · Geräte bearbeiten, Zeitplan verknüpft, Test auf der Live-Seite

**02.12.2026, 18:00 Uhr**

**Live-Seite:** https://ristowjjacomo.github.io/S2S-Onboarding-Offboarding/

## Entscheidungen aus dem letzten Bericht

- A = 1: Das eingefärbte Logo bleibt im dunklen Design.
- B = 1: Der Teamname „Development-Free“ bleibt, wie er in Kontor steht.
- C = 2: Geräte lassen sich jetzt bearbeiten und löschen.
- D: Erst prüft der Projektleiter am Handy, dann geht der Link an die Personalabteilung.

## Was in diesem Lauf gemacht wurde

1. **Geräte bearbeiten und löschen.** Jede Zeile in der Geräteliste hat einen Stift und einen Papierkorb.
   - Bearbeiten öffnet das Formular mit Art, Modell, Seriennummer und Person. Eine doppelte Seriennummer wird abgefangen.
   - Wird die Person entfernt, liegt das Gerät wieder im Lager. Bekommt ein Gerät aus dem Lager eine Person, gilt es als ausgegeben.
   - Löschen fragt vorher nach und nennt die Person, bei der das Gerät eingetragen ist.
   - Beides lässt sich über „Rückgängig“ in der Meldung zurücknehmen.
2. **„Gerät bestellen“ hängt jetzt an der Geräteliste**, in beide Richtungen, so wie die Rückgabe.
   - Neuer Status **„Zu bestellen“**. Ein neuer Eintritt legt das Gerät mit diesem Status an.
   - „Ist bestellt“ in der Liste erledigt den Schritt „Gerät bestellen“ im Zeitplan.
   - Wird der Schritt im Zeitplan erledigt, springt das Gerät in der Liste auf „Bestellt“. Wird er wieder geöffnet, geht es zurück auf „Zu bestellen“.
   - Im Zeitplan führt ein Knopf „Zu den Geräten“ direkt zum passenden Gerät.
3. **„Beispieldaten zurücksetzen“** steht unten in der Seitenleiste, mit Rückfrage. Den Knopf gab es schon. Neu ist: Danach startet auch die kurze Tour noch einmal, damit jede Person wirklich von vorn beginnt. Am Handy liegt er im Menü oben links.
4. **Alle Abläufe auf der Live-Seite durchgespielt**, nicht nur lokal.

### Über den Auftrag hinaus

- „Gerät einrichten“ ist genauso verknüpft wie „Gerät bestellen“ („Ist da und eingerichtet“ in der Liste). Ohne das hätte die Liste „Vorbereitet“ gezeigt und der Zeitplan den Schritt noch offen.
- Wird „Geräte zurück“ im Zeitplan erledigt, liegen die Geräte in der Liste wieder im Lager.
- Die Suche in der Geräteliste blieb beim Wechsel über das Menü stehen und ließ die Liste leer aussehen. Sie wird jetzt geleert.
- Ein Beispielgerät steht auf „Zu bestellen“, damit der neue Status gleich zu sehen ist.

## Testergebnis

Ein Skript spielt 51 Prüfungen in Chrome durch. Es lief zuerst lokal und danach auf der veröffentlichten Seite.

| Wo | Ergebnis |
|---|---|
| Lokal | 51 von 51 bestanden |
| **Live-Seite** | **51 von 51 bestanden** |

Geprüft wurde auf der Live-Seite:

- Tour beim ersten Öffnen, Logo, Startseite, abhaken, rückgängig, erinnern
- Eintritt einer Werkstudentin im Homeoffice mit Fehlermeldungen, Entwurf über Neuladen hinweg, Rückfrage, Anlegen
- Verknüpfung „Gerät bestellen“ und „Gerät einrichten“ in beide Richtungen, samt Rückgängig
- Gerät eintragen, bearbeiten, doppelte Seriennummer, löschen mit Rückfrage, Rückgängig, ausgeben
- Austritt mit Laptop-Rückgabe bis zum Abschluss
- Teamwechsel, Checklisten, Suche, Stammdatenblatt, Filter, dunkles Design
- Handybreite 390 Pixel auf allen Seiten
- Zurücksetzen mit Rückfrage und Neustart der Tour
- Konsole ohne Fehler

Zusätzlich lokal: alle 12 Seiten und die Formularschritte bei zehn Breiten von 360 bis 1440 Pixel, hell und dunkel. Kein seitliches Scrollen.

**Nicht getestet:** ein echtes Handy, Safari, Firefox und ein Vorleseprogramm. Die Handybreite ist in Chrome nachgestellt. Das Bearbeiten und Löschen wurde in der Handybreite nur auf Überlauf geprüft, nicht mit dem Finger bedient.

## Offene Punkte

- Die Verknüpfung nimmt alle Geräte, die bei der Person eingetragen sind. Hat jemand schon vor dem Eintritt ein zweites Gerät mit Status „Zu bestellen“, springt es mit.
- „Gerät nach Hause schicken“ im Zeitplan hängt noch nicht an der Geräteliste.
- Ein Gerät fürs Lager, das auf „Bestellt“ oder „Vorbereitet“ steht, hat keinen Vorgang. Dort ändert sich nur der Status.
- Wer schon Klicks aus dem letzten Lauf im Browser hatte, sieht wieder den Anfangsstand, weil sich die Beispieldaten geändert haben.
- Die Screenshots in `docs/screenshots/` sind neu erzeugt.

## Entscheidungen für den Projektleiter

**A. Nach deinem Test am Handy**
1. Passt: Link geht an die Personalabteilung.
2. Es gibt Auffälligkeiten: Schick mir, was nicht passt, am besten mit Bildschirmfoto.

**B. „Gerät nach Hause schicken“**
1. So lassen, der Schritt wird im Zeitplan erledigt.
2. Auch mit der Geräteliste verknüpfen, zum Beispiel über einen Status „Unterwegs“.

**C. Tour nach dem Zurücksetzen**
1. Startet noch einmal (so ist es jetzt).
2. Nur die Daten zurücksetzen, die Tour bleibt aus.

**D. Nächste Runde**
1. Abwarten, was die Personalabteilung zurückmeldet.
2. Schon jetzt Kalenderansicht und Willkommensmail als Vorschau bauen.
