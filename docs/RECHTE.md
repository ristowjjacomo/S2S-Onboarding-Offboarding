# Rechte: wer sieht was, wer darf was

Stand: 03.12.2026

Diese Datei beschreibt die Rollen der Personalansicht, was jede Rolle sieht und abhaken darf, und wie daraus beim Einbau in Kontor echte Rechte werden. Sie ist die Vorlage für die Einrichtung in Entra und für die Prüfung durch den Datenschutz. Sie ist keine Rechtsberatung.

**Wichtig vorab:** Im Prototyp meldest du dich als Demo-Person an, ohne Passwort. Die Anmeldung blendet aus, sie schützt nichts. Alle Beispieldaten liegen im Browser und sind erfunden. Echter Schutz entsteht erst in Kontor, über die Anmeldung und über die Rechte in den Quellsystemen.

## 1. Die Rollen

| Rolle | Wer ist das | Aufgabe in der Personalansicht |
|---|---|---|
| Personal | Personalabteilung | Legt Eintritte, Austritte und Wechsel an, hakt eigene Schritte und Schritte für das Team ab, prüft Fragebögen, pflegt Checklisten und Geräte. |
| Geschäftsführung | Geschäftsführung der Gruppe | Sieht alle Vorgänge, alle Personen und den Stand. Hakt nichts ab und legt nichts an. |
| Admin | Wer die Personalarbeit für ein einzelnes Unternehmen macht | Darf alles wie Personal, aber nur für das eigene Unternehmen. Checklisten und Einstellungen gelten für alle und bleiben bei Personal. |
| IT | Wer Konten, Programme und Zugänge einrichtet | Sieht die eigenen Schritte und erledigt sie. |
| Hardware | Wer Geräte bestellt, einrichtet und zurücknimmt | Sieht die eigenen Schritte und die Geräteliste. |
| Lohn und Buchhaltung | Wer an- und abmeldet und abrechnet | Sieht die eigenen Schritte und die Angaben aus dem Fragebogen, verdeckt. |
| Teamleitung | Vorgesetzte Person | Sieht die Vorgänge des eigenen Teams und hakt Team-Schritte ab. |
| Mitarbeitende | Alle anderen im Unternehmen | Sehen das eigene Stammdatenblatt und „Wer kommt, wer geht“: wer neu anfängt und wer geht, sobald es bekannt gegeben ist. |
| Neue Person | Wer bald anfängt | Sieht nur den eigenen Fragebogen. |

Im Prototyp gibt es für jede Rolle eine Demo-Person (`KP.DEMO` in `js/daten.js`). Der Admin gehört zu Pixelwerk, einem kleinen Unternehmen mit drei Personen. In der Leiste oben steht „Angemeldet als“, daneben „Abmelden“ und „Als andere Demo-Person anmelden“.

### Unternehmen

Personal und Geschäftsführung sehen alle Unternehmen. Ein Admin sieht nur sein eigenes. Alle anderen Rollen hängen nicht am Unternehmen, sondern an ihrer Aufgabe.

| Rolle | Nordlicht Software | Pixelwerk | Andere Unternehmen der Gruppe |
|---|---|---|---|
| Personal | alles | alles | alles |
| Geschäftsführung | alles lesen | alles lesen | alles lesen |
| Admin Pixelwerk | nichts | alles wie Personal | nichts |
| Admin eines anderen Unternehmens | nichts | nichts | nur das eigene |
| Teamleitung | eigenes Team | eigenes Team | eigenes Team |
| IT, Hardware, Lohn | Vorgänge mit eigenem Schritt | Vorgänge mit eigenem Schritt | Vorgänge mit eigenem Schritt |
| Mitarbeitende | nur sich selbst | nur sich selbst | nur sich selbst |

Für den Admin gilt das überall: in den Listen, in der Suche, in den Zahlen im Menü, im Kalender, auf der Geräteseite, bei „Jedes Jahr“ und in den Auswahllisten der Formulare. Ein Vorgang gehört zum Unternehmen der Person. Bei einem Wechsel in ein anderes Unternehmen sieht ihn auch der Admin des neuen Unternehmens. Die Regel steht in `js/logik.js` (`imUnternehmen`, `darfSehen`, `darfPerson`, `darfGeraet`) und ist getestet.

## 2. Wer sieht welche Seite

| Seite | Personal | Geschäftsführung | Admin | IT | Hardware | Lohn | Teamleitung | Mitarbeitende | Neue Person |
|---|---|---|---|---|---|---|---|---|---|
| Übersicht | ja | ja, alles | ja, eigenes Unternehmen | ja, eigene Schritte | ja, eigene Schritte | ja, eigene Schritte | ja, eigenes Team | nein | nein |
| Vorgänge und Zeitplan | alle | alle, lesen | eigenes Unternehmen | nur mit eigenem Schritt | nur mit eigenem Schritt | nur mit eigenem Schritt | nur eigenes Team | nein | nein |
| Kalender | alle | alle | eigenes Unternehmen | eigene Vorgänge | eigene Vorgänge | eigene Vorgänge | eigenes Team | nein | nein |
| Personen und Stammdatenblatt | alle | alle, ohne geschützte Angaben | eigenes Unternehmen | alle, ohne geschützte Angaben | alle, ohne geschützte Angaben | alle, geschützte Angaben verdeckt | sich selbst und das eigene Team | nur sich selbst | nein |
| Neuer Eintritt, Austritt, Wechsel | ja | nein | ja, eigenes Unternehmen | nein | nein | nein | nein | nein | nein |
| Stellen | alle | alle, lesen | eigenes Unternehmen | nein | nein | nein | nur die, bei denen sie die vorgesetzte Person ist, ohne Entwürfe | nein | nein |
| Bewerbungen und Gespräche | alle der sichtbaren Stellen | alle, lesen | eigenes Unternehmen | nein | nein | nein | nur ihrer Stellen | nein | nein |
| Entwürfe (unter „Vorgänge“) | alle, auch die vom Admin | alle, nur ansehen | nur die eigenen | nein | nein | nein | nein | nein | nein |
| Geräte | ja | ja, lesen | eigenes Unternehmen | ja | ja | nein | nein | nein | nein |
| Jedes Jahr | ja | nein | eigenes Unternehmen | nein | nein | nein | nein | nein | nein |
| Checklisten | ja | nein | nein | nein | nein | nein | nein | nein | nein |
| Einstellungen | ja | nein | nein | nein | nein | nein | nein | nein | nein |
| Fragebogen | ausfüllen vom Papier, prüfen, freigeben | nein | wie Personal, eigenes Unternehmen | nein | nein | lesen, verdeckt | nein | nein | nur der eigene |

„Nur mit eigenem Schritt“ heißt: IT, Hardware und Lohn sehen einen Vorgang erst, wenn in seinem Zeitplan mindestens ein Schritt für sie steht. So entschieden am 02.12.2026. Die Regel steht in `js/logik.js` (`darfSehen`) und ist getestet.

Im Zeitplan, auf der Übersicht und im Kalender sehen IT, Hardware und Lohn nur ihre eigenen Schritte und die Schritte anderer, auf die sie warten. Die IT sieht zum Beispiel, ob der Vertrag unterschrieben ist, aber nicht die Entscheidung zur Probezeit. So entschieden am 03.12.2026. Welche Schritte das je Rolle sind, steht in `js/logik.js` (`WARTET`, `schrittSichtbar`). Personal, Admin, Geschäftsführung und Teamleitung sehen alle Schritte.

Lohn sieht einen Wechsel, wenn sich Stunden oder Beschäftigungsart ändern. Dann steht dort der Schritt „Abrechnung anpassen“ für Lohn. Einen reinen Teamwechsel sieht Lohn nicht.

## 3. Wer darf was tun

Der Admin darf hier alles, was Personal darf, aber nur im eigenen Unternehmen. Checklisten ändert er nicht. Die Geschäftsführung und Mitarbeitende dürfen nichts davon.

| Aktion | Personal | IT | Hardware | Lohn | Teamleitung | Neue Person |
|---|---|---|---|---|---|---|
| Vorgang anlegen oder melden | ja | nein | nein | nein | nein | nein |
| Eigenen Schritt abhaken | ja | ja | ja | ja | ja (Team-Schritte). Beim Wechsel in ein anderes Team weist nur die neue Teamleitung ein | nein |
| Schritt einer anderen Rolle abhaken | nur für das Team | nein | nein | nein | nein | nein |
| Andere Rolle erinnern | ja | nein | nein | nein | nein | nein |
| Gerät eintragen, ausgeben, zurücknehmen | ja | ja | ja | nein | nein | nein |
| Checkliste ändern | ja | nein | nein | nein | nein | nein |
| Fragebogen senden, zurückgeben, freigeben | ja | nein | nein | nein | nein | nein |
| Fragebogen ausfüllen und absenden | ja, vom Papier | nein | nein | nein | nein | ja, den eigenen |
| Stelle anlegen, ändern, abbrechen | ja | nein | nein | nein | nein | nein |
| Bewerbung verschieben, Termin eintragen | ja | nein | nein | nein | nein | nein |
| Bewerbung einschätzen und kommentieren | ja | nein | nein | nein | ja, nur ihre Stellen | nein |
| Zusage oder Absage geben | ja | nein | nein | nein | nein | nein |
| Geschützte Angabe aufdecken | ja, einzeln, mit Vermerk | nein | nein | ja, einzeln, mit Vermerk | nein | die eigenen bis zum Absenden |

Die Schritte der IT werden in Kontor nicht von Hand abgehakt. Sie werden grün, sobald die IT den Schritt in Kontor ausgeführt hat. Im Prototyp ersetzt ein Demo-Knopf diesen Weg.

### Stellen und Bewerbungen

Eine Bewerbung enthält Daten von Menschen, die noch nicht bei uns arbeiten. Deshalb sehen sie nur die, die mitentscheiden: Personal (der Admin nur im eigenen Unternehmen), die Geschäftsführung zum Lesen und die Teamleitung, die die Stelle führt. IT, Hardware und Lohn sehen weder Stellen noch Bewerbungen noch Gespräche, auch nicht im Kalender oder in der Suche.

Die private Mailadresse einer Bewerbung sieht nur Personal, weil nur Personal Zu- und Absagen schickt. Die Teamleitung sieht von den Einschätzungen nur ihre eigene, damit sie sich nicht von Personal leiten lässt. Personal sieht alle und die Summe („2 Passt, 1 Unsicher“). Einschätzen geht nur mit „Passt“, „Unsicher“ oder „Passt nicht“ und mit einer Begründung. Daneben steht ein Hinweis auf das AGG.

Eine abgesagte Bewerbung wird 6 Monate nach der Absage gelöscht. Mit Einwilligung bleibt sie 24 Monate im Talentpool. Die Regeln stehen in `js/logik.js` (`darfStelle`, `darfEntscheiden`, `darfEinschaetzen`, `loeschAm`).

## 3a. Vertrauliche Vorgänge

Ein Austritt ist oft erst bekannt, wenn das Gespräch geführt ist. Bis dahin darf ihn kaum jemand sehen. Dasselbe gilt für einen Wechsel mit neuer Position oder neuem Gehalt und für einen Eintritt vor der Unterschrift, zum Beispiel bei einer Führungsposition. Deshalb hat jeder Vorgang eine von drei Stufen.

| Stufe | Wann | Wer sieht den Vorgang |
|---|---|---|
| Vertraulich | Austritt: Standard beim Melden („Noch vertraulich“). Wechsel und Eintritt: nur wenn Personal es einschaltet | Personal und Geschäftsführung. Die direkte Teamleitung nur, wenn „Teamleitung ist eingeweiht“ gesetzt ist. Der Admin des Unternehmens nur mit Freigabe. Sonst niemand |
| Intern bekannt | Nach „Jetzt als bekannt markieren“ oder beim Melden „Intern bekannt gegeben am …“ | Alle Rollen nach den normalen Regeln aus Kapitel 2. Mitarbeitende sehen Name und Datum |
| Öffentlich | Was jede Person im Unternehmen sieht | Name, Team, Position und der Tag, an dem jemand anfängt oder geht. Keine Art des Austritts, kein Grund, kein Zeitplan |

Was „sieht nicht“ heißt: Für alle anderen gibt es den Vorgang nicht. Er fehlt in der Liste, im Kalender, in der Suche, auf der Übersicht, bei „Rückgabe offen“, in der Einkaufsliste, in jedem Zähler und jeder Filterzahl. Die Person steht ohne „Geht“ und ohne Datum in der Personenliste. Ein direkter Link sieht aus wie ein Link auf einen Vorgang, den es nicht gibt. Eine vertraulich eintretende Person gibt es für die anderen noch gar nicht. Ihre reservierten Geräte stehen ohne Namen als „für einen Eintritt reserviert“ da.

| Rolle | Vertraulicher Austritt | Nach der Bekanntgabe |
|---|---|---|
| Personal | sieht alles, mit Schloss und „Vertraulich“, darf einweihen, freigeben und bekannt geben | wie bisher |
| Geschäftsführung | sieht alles, mit Schloss, ändert nichts | wie bisher |
| Admin | nur mit Freigabe für sein Unternehmen. Ohne Freigabe kann er auch keinen zweiten Austritt melden, die Meldung verweist an die Personalabteilung | wie bisher |
| Teamleitung | nur wenn eingeweiht | eigenes Team |
| IT, Hardware, Lohn | nichts, auch keine Schritte | ihre Schritte erscheinen |
| Mitarbeitende | nichts | Name und letzter Tag unter „Wer kommt, wer geht“ |
| Neue Person | nichts | nichts |

Damit die IT nicht zu spät erfährt, dass sie ein Konto sperren muss, warnt Kontor Personal: Liegt ein Schritt von IT, Hardware oder Lohn weniger als 5 Werktage entfernt, steht auf der Übersicht und im Vorgang „Die IT braucht diese Info bis …, gib den Austritt frei oder sprich die IT direkt an.“

„Jetzt als bekannt markieren“ fragt vorher nach und nennt, wer den Vorgang danach zusätzlich sieht. Im Verlauf steht, wer ihn wann freigegeben hat. Auch Einweihen und Freigeben stehen im Verlauf. Die Regel steht in `js/logik.js` (`vertraulich`, `geheimOffen`, `verborgen`, `austrittVon`, `personName`, `geheimWarnung`, `nachBekanntgabe`, `oeffentlich`) und ist getestet: im Logiktest (Gruppe „Feedback 12“) und in `tests/ablauf/vertraulich.py`. Der Ablauftest vergleicht für jede Demo-Person jede Seite, jeden Zähler, den Kalender und die Suche mit einer Welt, in der es die vertraulichen Vorgänge gar nicht gibt. Sie müssen gleich aussehen.

Stellen und Bewerbungen bleiben wie in Kapitel 3: Personal, Geschäftsführung und die zuständige Teamleitung.

## 4. Angaben und ihr Schutz

Die Personalansicht teilt Angaben in drei Stufen.

| Stufe | Beispiele | Wer sieht sie | Wo sie liegen |
|---|---|---|---|
| Offen im Betrieb | Name, Team, Position, vorgesetzte Person, Büro, Arbeitsmodell, Firmenadresse | alle Rollen außer der neuen Person | Microsoft 365 |
| Personalsache | Erster und letzter Arbeitstag, Beschäftigungsart, Stunden, Arbeitstage, Befristung, Probezeit, Urlaub, private Mailadresse, Mobilnummer, Geburtsdatum | Personal ganz. Die IT sieht weder Probezeit und Urlaub noch private Mailadresse und Mobilnummer. Die Teamleitung sieht Probezeit und Urlaub, aber keine private Mailadresse und Mobilnummer. So entschieden am 03.12.2026 | Kenjo, einzelne Werte in Microsoft 365 |
| Geschützt | Steuer-ID, Sozialversicherungsnummer, Bankverbindung, Kinder, Schwerbehinderung, weitere Beschäftigung | Personal und Lohn, verdeckt, einzeln aufdeckbar | Kenjo |
| Für Lohn zusätzlich verdeckt | Private Anschrift, Notfallkontakt mit Telefon | Personal offen. Lohn verdeckt, einzeln aufdeckbar, weil die Abrechnung sie selten braucht | Kenjo |

Regeln für geschützte Angaben, so im Prototyp gebaut und so für Kontor empfohlen:

1. Sie stehen verdeckt da. Sichtbar bleibt nur das Ende, zum Beispiel die letzten vier Stellen der IBAN.
2. „Anzeigen“ deckt genau eine Angabe auf, nach einer Rückfrage.
3. Jedes Aufdecken steht im Verlauf: wer, wann, welche Angabe. Der Wert selbst steht nicht im Verlauf.
4. Nach einem Seitenwechsel ist alles wieder verdeckt.
5. Lohn deckt genauso einzeln auf wie Personal. Für Lohn sind zusätzlich Anschrift und Notfallkontakt verdeckt. So entschieden am 03.12.2026.
6. IT, Hardware und Teamleitung sehen nur den Hinweis, dass es die Angaben gibt.
7. Schickt die IT Zugangsdaten an die private Adresse oder per SMS, braucht sie Mailadresse und Mobilnummer. Dafür gibt es in `js/app.js` einen Schalter: `IT_KONTAKT_ZEIGEN = true` blendet beides für die IT wieder ein. Probezeit und Urlaub bleiben verborgen.

Welche Angabe auf welcher Rechtsgrundlage erhoben wird und wie lange sie aufzubewahren ist, steht im Datenkatalog in [`MARKT.md`](MARKT.md), Kapitel 4, und in [`RECHERCHE.md`](RECHERCHE.md), Kapitel 11.

## 5. Der Fragebogen der neuen Person: Prototyp und echter Weg

Im Prototyp füllt die neue Person den Fragebogen in derselben Seite aus, und die Angaben liegen im Browser. Das ist nur für die Vorführung so. Für alle Angestellten gilt derselbe Fragebogen, auch für Minijob und Praktikum (entschieden am 03.12.2026). Freelancer und Personen über einen Dienstleister im Ausland bekommen keinen.

Für Kontor gibt es drei Wege. Die Entscheidung trifft die Kontor-Entwicklung zusammen mit Personal und Datenschutz.

| Weg | So läuft es | Dafür | Dagegen |
|---|---|---|---|
| A. Kenjo fragt selbst | Kontor legt die Person in Kenjo an. Kenjo lädt sie an die private Adresse ein, sie füllt ihr Profil dort aus. Kontor zeigt nur den Stand. | Die Angaben liegen von Anfang an dort, wo sie hingehören. Kein zweiter Ort. | Die Fragen und Prüfungen bestimmt Kenjo. Ob Prüfziffern und bedingte Fragen so gehen wie im Prototyp, ist offen. |
| B. Kontor fragt, Kenjo speichert | Kontor schickt einen Link, der nur einmal gilt. Die Person füllt den Fragebogen in Kontor aus. Beim Absenden schreibt Kontor die Angaben über die Kenjo-Schnittstelle in das Profil und behält nichts. | Der Fragebogen ist genau der aus dem Prototyp. | Kontor verarbeitet geschützte Angaben, wenn auch kurz. Es braucht eine von außen erreichbare Seite, eine Schnittstelle zu Kenjo mit Schreibrecht und eine Prüfung durch den Datenschutz. |
| C. Papier oder PDF | Die Person bekommt den Fragebogen als Datei. Personal trägt die Angaben in Kenjo ein. Kontor zeigt nur den Stand. | Kein neuer Datenweg. | Abtippen, Fehler, kein Selbstservice. |

Empfehlung: Weg A, wenn Kenjo die Angaben vollständig abfragen kann. Sonst Weg B mit kurzer Verweildauer. Der Prototyp ist die Vorlage für die Fragen, die Prüfungen und den Ablauf „senden, erinnern, prüfen, zurückgeben, freigeben“, egal welcher Weg es wird.

## 6. So werden daraus Rechte in Kontor

Kontor meldet Personen über Entra an und kennt App-Rollen. Für die Personalansicht braucht es neue Rollen (Arbeitsnamen unten). Vergeben werden Rollen in Entra von der IT. Wie das technisch aussieht, steht in [`KONTOR-EINBAU.md`](KONTOR-EINBAU.md), Kapitel „Anmeldung und Rechte“.

| Rolle im Prototyp | In Kontor | Anmerkung |
|---|---|---|
| Personal | neue App-Rolle `Personal.Nutzen` | Sieht nur den Bereich „Personal“, keine Technikbereiche. |
| Geschäftsführung | neue App-Rolle `Personal.Lesen` | Nur lesen, alle Unternehmen. |
| Admin | neue App-Rolle `Personal.Admin` plus Unternehmen | Das Unternehmen kommt aus einer Gruppe in Entra oder dem Attribut „Firmenname“. Ohne Unternehmen sieht der Admin nichts. |
| Mitarbeitende | keine eigene Rolle | Wer angemeldet ist und keine andere Rolle hat, sieht das eigene Stammdatenblatt und „Wer kommt, wer geht“. |
| IT | vorhandene Rollen der IT | Die IT arbeitet weiter in ihren Bereichen. Die Personalansicht braucht sie nicht, ihre Schritte melden sich von selbst zurück. |
| Hardware | eigene App-Rolle oder Teil der IT | Zu klären: Gibt es das Hardware-Team als eigene Gruppe? |
| Lohn und Buchhaltung | eigene App-Rolle, nur lesend | Nur nötig, wenn Lohn in Kontor arbeiten soll. Sonst bleibt Lohn in Kenjo. |
| Teamleitung | keine eigene Rolle, ergibt sich aus „vorgesetzte Person“ im Verzeichnis | Wer bei jemandem als vorgesetzte Person eingetragen ist, sieht dessen Vorgänge. |
| Neue Person | keine Rolle in Kontor | Sie hat vor dem ersten Tag kein Konto. Sie kommt über Kenjo oder einen Einmal-Link (Kapitel 5). |

Grundsätze für den Einbau:

1. **Die Prüfung gehört auf den Server.** Was eine Rolle nicht sehen darf, schickt Kontor gar nicht erst an den Browser. Ausblenden in der Oberfläche reicht nicht.
2. **Kontor arbeitet im Namen der angemeldeten Person.** Wer in Microsoft 365 etwas nicht darf, darf es auch über Kontor nicht.
3. **Geschützte Angaben bleiben in Kenjo.** Kontor zeigt sie höchstens an und speichert sie nicht.
4. **Jedes Aufdecken und jede Änderung landet im Verlauf**, mit Person und Zeit.
5. **So wenig wie möglich.** Jede Rolle bekommt nur, was sie für ihren Schritt braucht.

## 7. Offene Fragen

An die Personalabteilung:

1. Soll Lohn und Buchhaltung in Kontor arbeiten oder weiter nur in Kenjo?
2. Darf die Teamleitung das Geburtsdatum sehen (für Glückwünsche) oder nicht?
3. Wer außer Personal darf sehen, warum jemand geht (Art des Austritts)? Im Prototyp sehen das nur Personal, Admin und Geschäftsführung. Teamleitung, IT, Hardware und Lohn sehen es nicht.
4. Welche Unternehmen bekommen einen eigenen Admin, und wer ist das?
5. Soll die Geschäftsführung geschützte Angaben sehen? Im Prototyp sieht sie sie nicht.
6. Reichen 5 Werktage Vorlauf für die Warnung bei vertraulichen Austritten, oder braucht die IT mehr?
7. Soll „Wer kommt, wer geht“ für alle Mitarbeitenden auch das Team und die Position zeigen oder nur den Namen?

An die Kontor-Entwicklung und die IT:

1. Welcher der drei Wege für den Fragebogen ist mit dem Kenjo-Tarif des Unternehmens möglich?
2. Gibt es Hardware als eigene Gruppe in Entra?
3. Woher kommt das Unternehmen eines Admins: aus einer Gruppe je Unternehmen oder aus dem Attribut „Firmenname“?
4. Wo liegt der Verlauf, wenn Kontor keinen eigenen Speicher hat? Siehe [`KONTOR-EINBAU.md`](KONTOR-EINBAU.md), Kapitel 4.

An den Datenschutz:

1. Reicht „verdeckt, einzeln aufdecken, Vermerk im Verlauf“ als Schutz für Steuer- und Bankdaten?
2. Wie lange darf der Verlauf mit den Vermerken aufbewahrt werden?
