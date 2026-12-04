/* Anleitung: der Inhalt für die Seite „Anleitung“ und für docs/ANLEITUNG.md.
   Beide entstehen aus dieser einen Liste, damit sie nie auseinanderlaufen.
   Bausteine: p = Absatz, schritte = nummerierte Liste, punkte = Liste, bild = Bild aus docs/screenshots, rolle = Abschnitt für eine Rolle, frage = Frage und Antwort.
   Im Text: **fett** und [Text](#/seite) für einen Link in den Prototyp. */
(function () {
  'use strict';
  var KP = window.KP = window.KP || {};

  KP.ANLEITUNG = [
    { id: 'was', titel: 'Was ist Kontor Personal?', teile: [
      { t: 'p', x: 'Kontor Personal ist die Ansicht für die Personalarbeit in Kontor. Damit planst du Eintritte, Austritte und Wechsel, schreibst Stellen aus und siehst jederzeit, was erledigt ist und was noch fehlt.' },
      { t: 'p', x: 'Zu jedem Vorgang rechnet Kontor einen Zeitplan aus. Jeder Schritt hat ein Datum und eine Rolle, die ihn erledigt: Personal, IT, Hardware, Lohn oder die Teamleitung. Schritte, die das Gesetz vorgibt, tragen die Marke **Pflicht**. Ein Klick darauf zeigt den Grund und die Quelle.' },
      { t: 'p', x: '**Das hier ist ein Prototyp.** Alle Namen, Mailadressen und Seriennummern sind erfunden. Was du klickst, bleibt nur in deinem Browser. Mit „Beispieldaten zurücksetzen“ unten links fängst du von vorn an. Das „Heute“ des Prototyps ist der 02.12.2026.' }
    ] },
    { id: 'zurecht', titel: 'So findest du dich zurecht', teile: [
      { t: 'bild', name: '01-uebersicht', alt: 'Die Übersicht: links deine Aufgaben, in der Mitte der Kalender, rechts wer kommt, geht und wechselt' },
      { t: 'punkte', x: [
        '**Links** steht das Menü. Du siehst nur die Seiten, die zu deiner Rolle gehören.',
        '**Oben** suchst du nach Personen, Geräten und Seriennummern. Die Taste / springt direkt ins Suchfeld.',
        '**Oben rechts** öffnet das Fragezeichen diese Anleitung. Dort steht als zweiter Reiter auch [Was ist neu](#/anleitung?teil=neu). Daneben stellst du hell oder dunkel ein.',
        'Die **Übersicht** zeigt links deine Aufgaben, in der Mitte den Kalender und rechts, wer bald kommt, geht oder wechselt. Am Handy stehen deine Aufgaben zuerst.',
        'Die **kurze Tour** unten links zeigt dir die wichtigsten Stellen in einer Minute. Jede Rolle hat ihre eigene Tour. Sie startet beim ersten Anmelden von selbst.',
        'Im Prototyp wählst du oben in der Leiste, als wer du angemeldet bist. So siehst du die Seiten mit den Augen jeder Rolle.'
      ] }
    ] },
    { id: 'rollen', titel: 'Was du in deiner Rolle tust', teile: [
      { t: 'p', x: 'Jede Rolle sieht nur, was sie für ihre Arbeit braucht. Den Abschnitt zu deiner Rolle erkennst du an der Marke „Das bist du gerade“.' },
      { t: 'rolle', rolle: 'Personal', titel: 'Personal', x: [
        'Du legst Eintritte, Austritte und Wechsel an und schreibst Stellen aus.',
        'Du prüfst die Fragebögen der neuen Leute und gibst sie frei.',
        'Du hakst deine Schritte ab und erinnerst die anderen Rollen, wenn etwas liegen bleibt.',
        'Du pflegst die [Checklisten](#/checklisten) und die [Einstellungen](#/einstellungen).',
        'Du entscheidest, wann ein vertraulicher Austritt bekannt wird.'
      ] },
      { t: 'rolle', rolle: 'Teamleitung', titel: 'Teamleitung', x: [
        'Du siehst dein Team: wer kommt, wer geht, wer wechselt.',
        'Du hakst die Schritte für das Team ab, zum Beispiel die Begrüßung am ersten Tag und die Gespräche in der Probezeit.',
        'Bei deinen Stellen schätzt du Bewerbungen ein: „Passt“, „Unsicher“ oder „Passt nicht“, immer mit einer kurzen Begründung. Du siehst nur deine eigene Einschätzung.'
      ] },
      { t: 'rolle', rolle: 'IT', titel: 'IT', x: [
        'Du siehst einen Vorgang erst, wenn ein Schritt für dich darin steht.',
        'Du richtest Konten, Programme und Zugänge ein und sperrst sie am letzten Tag.',
        'Private Mailadresse, Mobilnummer, Probezeit, Gespräche und Bewerbungen siehst du nicht.',
        'Einen vertraulichen Austritt siehst du erst, wenn Personal ihn bekannt gibt. Dann stehen deine Schritte da.'
      ] },
      { t: 'rolle', rolle: 'Hardware', titel: 'Hardware', x: [
        'Du bestellst Geräte, richtest sie ein, gibst sie aus und nimmst sie zurück.',
        'Auf der Seite [Geräte](#/geraete) siehst du, was im Lager liegt und was gekauft werden muss.'
      ] },
      { t: 'rolle', rolle: 'Lohn', titel: 'Lohn und Buchhaltung', x: [
        'Du siehst deine Schritte, zum Beispiel die Anmeldung bei der Krankenkasse.',
        'Steuer, Sozialversicherung und Bank stehen verdeckt da. Du deckst eine Angabe nur auf, wenn du sie brauchst. Das steht dann im Verlauf.'
      ] },
      { t: 'rolle', rolle: 'Geschaeftsfuehrung', titel: 'Geschäftsführung', x: [
        'Du siehst alle Vorgänge, Personen und Stellen und den Stand.',
        'Du liest nur. Abhaken und Anlegen bleibt bei den anderen Rollen.'
      ] },
      { t: 'rolle', rolle: 'Admin', titel: 'Admin eines Unternehmens', x: [
        'Du machst die Personalarbeit für ein einzelnes Unternehmen der Gruppe.',
        'Du darfst alles wie Personal, siehst aber nur dein Unternehmen.',
        'Checklisten und Einstellungen gelten für alle Unternehmen. Die ändert nur Personal.',
        'Einen vertraulichen Austritt siehst du nur, wenn Personal ihn für dich freigibt.'
      ] },
      { t: 'rolle', rolle: 'Mitarbeitende', titel: 'Mitarbeitende', x: [
        'Du siehst dein eigenes Stammdatenblatt.',
        'Unter „Wer kommt, wer geht“ siehst du, wer neu anfängt und wer uns verlässt, sobald es bekannt gegeben ist.',
        'Unter [Meine Daten](#/meinedaten) siehst du, was über dich gespeichert ist, und kannst Auskunft anfragen.'
      ] }
    ] },
    { id: 'stelle', titel: 'Eine Stelle ausschreiben', teile: [
      { t: 'schritte', x: [
        'Öffne [Stellen](#/stellen) und klick auf „Neue Stelle“.',
        'Trag den Titel ein. Fehlt „(m/w/d)“, ergänzt ein Klick das. Kontor speichert ab dem ersten Wort als Entwurf.',
        'Wähl Unternehmen, Team und die vorgesetzte Person. Die Teamleitung sieht die Stelle dann bei sich.',
        'Gib Arbeitszeit, Start und Einsendeschluss an. Kontor prüft Wörter, die Menschen ausschließen könnten, und schlägt Besseres vor.',
        'Im letzten Schritt prüfst du alles und schreibst die Stelle aus.'
      ] },
      { t: 'bild', name: '38-stelle-ausschreiben', alt: 'Das Formular für eine neue Stelle mit dem Hinweis auf (m/w/d)' }
    ] },
    { id: 'bewerbungen', titel: 'Bewerbungen einschätzen', teile: [
      { t: 'p', x: 'Auf der Seite einer Stelle liegen die Bewerbungen in Spalten: Eingegangen, Ansehen, Gespräch, Zweites Gespräch, Zusage und Absage. Am Rechner ziehst du eine Karte in die nächste Spalte, sonst nimmst du den Knopf „Weiter“. Jeder Schritt lässt sich rückgängig machen.' },
      { t: 'bild', name: '39-bewerbungen', alt: 'Die Bewerbungen einer Stelle in Spalten' },
      { t: 'schritte', x: [
        'Klick auf einen Namen. Rechts öffnet sich die Bewerbung.',
        'Wähl „Passt“, „Unsicher“ oder „Passt nicht“ und schreib in einem Satz, warum. Alter, Herkunft, Familie oder Religion gehören nicht in die Begründung.',
        'Für ein Gespräch trägst du Datum und Uhrzeit ein. „Zeit vorschlagen“ findet die erste freie Stunde. Das Gespräch steht dann im Kalender.'
      ] },
      { t: 'bild', name: '40-bewerbung-einschaetzen', alt: 'Eine geöffnete Bewerbung mit Einschätzung und Termin' },
      { t: 'p', x: 'Personal sieht alle Einschätzungen und die Summe. Die Teamleitung sieht nur ihre eigene. So entscheidet jede Person für sich.' }
    ] },
    { id: 'zusage', titel: 'Zusage geben', teile: [
      { t: 'schritte', x: [
        'Klick bei der Bewerbung auf „Zusage“. Kontor fragt kurz nach und reserviert die Ausstattung aus der Vorlage des Teams.',
        'Sind alle Plätze vergeben, fragt Kontor, ob die übrigen Bewerbungen eine Absage bekommen. Du kannst das auch später entscheiden.',
        'Kontor legt dabei einen Entwurf für den Eintritt an. Name, private Mail, Team, Büro, Stunden und Start sind schon eingetragen. Du findest ihn unter [Vorgänge](#/vorgaenge) und machst dort weiter.'
      ] },
      { t: 'bild', name: '41-zusage', alt: 'Die Rückfrage vor einer Zusage' },
      { t: 'p', x: 'Eine Absage löscht Kontor nach 6 Monaten. Mit Einwilligung bleibt die Bewerbung 24 Monate im Talentpool.' }
    ] },
    { id: 'eintritt', titel: 'Einen Eintritt anlegen', teile: [
      { t: 'schritte', x: [
        'Klick auf [Neuer Eintritt](#/eintritt). Kommt die Person aus einer Zusage, öffnest du ihren Entwurf unter [Vorgänge](#/vorgaenge).',
        'Geh die Schritte durch: Person, Vertrag, Arbeitszeit, Zuordnung, Ausstattung, Erster Tag. Pflichtfelder werden rot, wenn etwas fehlt, und sagen dir, was.',
        'Rechts siehst du, was Kontor daraus macht. Am Ende prüfst du alles und legst den Eintritt nach einer Rückfrage an.',
        'Kontor rechnet den Zeitplan aus und verteilt die Schritte an die Rollen.'
      ] },
      { t: 'bild', name: '05-neuer-eintritt', alt: 'Das Formular für einen neuen Eintritt' },
      { t: 'p', x: 'Hörst du mittendrin auf, bleibt alles als Entwurf unter [Vorgänge](#/vorgaenge) liegen.' }
    ] },
    { id: 'fragebogen', titel: 'Der Fragebogen der neuen Person', teile: [
      { t: 'schritte', x: [
        'Vorher übergibst du die Datenschutzinformation. Im Zeitplan klickst du beim Schritt „Datenschutzinformation übergeben“ auf „Information ansehen“, liest den Text und klickst auf „Als übergeben markieren“.',
        'Dann klickst du im Zeitplan auf „Fragebogen senden“. Er geht an die private Mailadresse.',
        'Die neue Person füllt ihn aus: Anschrift, Steuer, Sozialversicherung, Bank, Notfallkontakt. Kontor prüft dabei Prüfziffern und fragt nur, was für ihre Beschäftigung nötig ist.',
        'Du prüfst die Angaben auf dem Stammdatenblatt. Passt etwas nicht, gibst du den Fragebogen mit einem Satz zurück. Passt alles, gibst du ihn frei.'
      ] },
      { t: 'bild', name: '32-fragebogen', alt: 'Der Fragebogen aus Sicht der neuen Person' },
      { t: 'bild', name: '33-fragebogen-pruefen', alt: 'Der Fragebogen beim Prüfen durch Personal' },
      { t: 'bild', name: '49-datenschutzinfo', alt: 'Die Vorschau der Datenschutzinformation vor dem Fragebogen' }
    ] },
    { id: 'meinedaten', titel: 'Meine Daten', teile: [
      { t: 'p', x: 'Jede Person sieht unter [Meine Daten](#/meinedaten), was über sie gespeichert ist: wo es liegt (Kenjo, Microsoft 365 oder Kontor), wofür, auf welcher Rechtsgrundlage, wer es sieht und wie lange es bleibt. Steuer-ID, Bankverbindung und andere sensible Angaben stehen dort nur als Status, zum Beispiel „Hinterlegt“, nie im Klartext.' },
      { t: 'schritte', x: [
        'Klick im Menü links unter „Für dich“ auf „Meine Daten“.',
        'Willst du eine Kopie aller Angaben, klickst du auf „Auskunft anfragen“ und bestätigst.',
        'Die Anfrage landet bei Personal oben auf der Übersicht. Personal hat einen Monat Zeit und klickt danach auf „Als beantwortet markieren“.'
      ] },
      { t: 'bild', name: '48-meine-daten', alt: 'Die Seite Meine Daten mit allen Bereichen und den Rechten' },
      { t: 'p', x: 'Fristen mit dem Zusatz „Vorschlag, noch nicht abgestimmt“ müssen Personal und IT noch bestätigen.' }
    ] },
    { id: 'austritt', titel: 'Einen Austritt melden', teile: [
      { t: 'schritte', x: [
        'Klick auf [Austritt melden](#/austritt) und wähl die Person, den letzten Arbeitstag und die Art des Austritts.',
        'Leg fest, wer die Mails weiter liest und wer die Dateien bekommt.',
        'Wähl, wie die Geräte zurückkommen: Abgabe im Büro oder Versandkarton nach Hause.',
        'Prüf alles und melde den Austritt.'
      ] },
      { t: 'bild', name: '06-austritt-melden', alt: 'Das Formular für einen Austritt' },
      { t: 'p', x: 'Warum jemand geht, sehen nur Personal, Admin und Geschäftsführung. Ein angefangener Austritt, der noch nicht gemeldet ist, liegt als Entwurf nur bei dir.' }
    ] },
    { id: 'vertraulich', titel: 'Vertrauliche Austritte', teile: [
      { t: 'p', x: 'Oft darf noch niemand wissen, dass jemand geht. Deshalb ist ein neuer Austritt zuerst **noch vertraulich**. Dann sehen ihn nur Personal und die Geschäftsführung, mit einem Schloss und „Vertraulich“. Für alle anderen gibt es ihn nicht: nicht in Listen, Zählern, Suche, Kalender oder bei den Geräten.' },
      { t: 'schritte', x: [
        'Beim Melden wählst du bei „Ist der Austritt schon bekannt?“ entweder „Noch vertraulich“ oder „Intern bekannt gegeben“ mit dem Tag.',
        'Soll die Teamleitung es schon wissen, setzt du „Teamleitung ist eingeweiht“. Den Admin des Unternehmens kannst du auch freigeben.',
        'Wird es für die IT knapp, warnt dich Kontor auf der Übersicht und im Vorgang.',
        'Ist das Gespräch geführt, klickst du im Vorgang auf „Jetzt als bekannt markieren“. Kontor sagt dir vorher, wer ihn danach sieht. Im Verlauf steht, wer ihn wann freigegeben hat.'
      ] },
      { t: 'bild', name: '45-vertraulich', alt: 'Ein vertraulicher Austritt mit Schloss, Warnung und dem Knopf zum Bekanntgeben' },
      { t: 'p', x: 'Dasselbe geht bei einem Wechsel mit neuer Position oder neuem Gehalt und bei einem Eintritt vor der Unterschrift, zum Beispiel für eine Führungsposition.' }
    ] },
    { id: 'wechsel', titel: 'Einen Wechsel melden', teile: [
      { t: 'p', x: 'Ein Wechsel ist alles, was sich für eine Person ändert, ohne dass sie geht: neues Team, neue Stunden, eine andere Beschäftigungsart oder das Ende des Studiums.' },
      { t: 'schritte', x: [
        'Klick auf [Wechsel melden](#/wechsel) und wähl die Person und den Tag.',
        'Trag ein, was sich ändert. Kontor zeigt dir sofort, welche Folgen das hat, zum Beispiel neue Rechte oder eine andere Anmeldung bei der Krankenkasse.',
        'Prüf alles und leg den Wechsel an.'
      ] },
      { t: 'bild', name: '07-wechsel-melden', alt: 'Das Formular für einen Wechsel' }
    ] },
    { id: 'personen', titel: 'Personen finden und filtern', teile: [
      { t: 'p', x: 'Unter [Personen](#/personen) stehen alle, die du sehen darfst. Oben wählst du den Status: Aktiv, Kommen, Gehen oder Werkstudenten. Daneben suchst du nach Name, Team oder Position.' },
      { t: 'schritte', x: [
        'Klick auf „Filter“. Wähl ein oder mehrere Unternehmen, Teams, Büros oder Beschäftigungsarten. Die Zahl an jedem Filter sagt, wie viele Personen dann übrig bleiben.',
        'Was du gewählt hast, steht oben als Chip. Ein Klick auf das Kreuz nimmt einen Filter heraus. „Alle Filter zurücksetzen“ nimmt alle heraus.',
        'Sortier nach Name, Team, Unternehmen oder Eintritt. Mit „Gruppieren“ fasst du die Liste nach Team oder Unternehmen zusammen. Jede Gruppe klappst du mit einem Klick auf und zu.'
      ] },
      { t: 'bild', name: '46-personen-filter', alt: 'Die Personenliste mit geöffnetem Filter und gewählten Chips' },
      { t: 'punkte', x: [
        'Die Filter stehen in der Adresse. Du kannst den Link also weitergeben, und „Zurück“ nimmt den letzten Klick zurück.',
        'Dein Browser merkt sich die Auswahl bis zum nächsten Mal.',
        'Bei sehr vielen Personen zeigt Kontor erst 50. „Mehr laden“ holt die nächsten.',
        'Unter [Vorgänge](#/vorgaenge) und im [Kalender](#/kalender) wählst du oben auch ein Unternehmen und ein Team.',
        'Am Handy öffnet „Filter“ ein Fenster von unten.'
      ] }
    ] },
    { id: 'geraete', titel: 'Geräte', teile: [
      { t: 'p', x: 'Ein Gerät läuft diesen Weg: zu bestellen, bestellt, reserviert, ausgegeben, Rückgabe offen, frei im Lager. Auf der Seite [Geräte](#/geraete) wählst du erst ein Büro oder einen Typ, dann erscheint die Liste.' },
      { t: 'punkte', x: [
        'Oben steht, was gekauft werden muss, weil es im Lager fehlt.',
        'Jedes Team hat eine feste Ausstattung. Du pflegst sie unter [Checklisten](#/checklisten?tab=Ausstattung). Dort stehen die Teams nach Unternehmen, und oben suchst du nach einem Team.',
        'Fehlt eine Seriennummer, trägst du sie direkt in der Liste ein.'
      ] },
      { t: 'bild', name: '08-geraete', alt: 'Die Geräteseite mit Lager je Büro' }
    ] },
    { id: 'kalender', titel: 'Der Kalender', teile: [
      { t: 'p', x: 'Der Kalender zeigt erste und letzte Tage, Wechsel, Aufgaben, Gespräche und Feiertage. Du findest ihn klein in der Mitte der Übersicht und groß unter [Kalender](#/kalender).' },
      { t: 'punkte', x: [
        'Mit den Schaltern blendest du einzelne Arten aus. Kontor merkt sich deine Wahl.',
        'Die Woche gibt es als Liste und am Rechner auch als Zeitraster von Montag bis Freitag. Am Handy ist die Woche immer eine Liste.',
        '„Zeit vorschlagen“ sucht die erste freie Stunde. In Kontor kommt später dein Outlook-Kalender dazu.',
        'Du siehst nur, was du sehen darfst. Gespräche mit Bewerbern sehen nur Personal, Geschäftsführung und die Teamleitung der Stelle.'
      ] },
      { t: 'bild', name: '18-kalender-woche', alt: 'Der Kalender in der Wochenansicht' }
    ] },
    { id: 'checklisten', titel: 'Checklisten einstellen', teile: [
      { t: 'schritte', x: [
        'Öffne [Checklisten](#/checklisten) und wähl oben Eintritt, Austritt, Wechsel, Schülerpraktikum oder Ausstattung je Team.',
        'Darunter stehen Karten für die Phasen. Jede sagt, wie viele Schritte darin sind und wie viele davon Pflicht.',
        'Klick auf eine Phase. Jetzt schaltest du Schritte an oder aus und verschiebst sie mit Minus und Plus um einen Tag.'
      ] },
      { t: 'bild', name: '09-checklisten', alt: 'Die Checklisten mit Karten für jede Phase' }
    ] },
    { id: 'fragen', titel: 'Häufige Fragen', teile: [
      { t: 'frage', f: 'Ich sehe eine Seite nicht, die meine Kollegin sieht. Warum?', a: 'Jede Rolle sieht nur ihre Seiten. Im Prototyp wechselst du die Rolle oben in der Leiste.' },
      { t: 'frage', f: 'Warum fehlt ein Austritt, von dem ich schon gehört habe?', a: 'Er ist vielleicht noch vertraulich. Dann siehst du ihn erst, wenn Personal ihn bekannt gibt.' },
      { t: 'frage', f: 'Was heißt „Pflicht“ bei einem Schritt?', a: 'Das Gesetz schreibt den Schritt vor. Ein Klick auf die Marke zeigt den Grund und die Quelle.' },
      { t: 'frage', f: 'Ich habe aus Versehen etwas abgehakt.', a: 'Unten erscheint eine Meldung mit „Rückgängig“. Später klickst du einfach noch einmal auf den Haken.' },
      { t: 'frage', f: 'Wo ist mein angefangener Eintritt?', a: 'Unter [Vorgänge](#/vorgaenge) bei den Entwürfen. Kontor speichert beim Tippen.' },
      { t: 'frage', f: 'Kann ich einen Zeitplan drucken?', a: 'Ja. Im Vorgang gibt es „Drucken“. Diese Anleitung druckst du mit dem Knopf oben, auch als PDF.' },
      { t: 'frage', f: 'Sind das echte Daten?', a: 'Nein. Alles im Prototyp ist erfunden. Was du änderst, bleibt in deinem Browser und betrifft niemanden sonst.' },
      { t: 'frage', f: 'Wie fange ich von vorn an?', a: 'Klick unten links auf „Beispieldaten zurücksetzen“.' }
    ] }
  ];

  KP.ANLEITUNG_ROLLE = { Personal: 'Personal', Teamleitung: 'Teamleitung', IT: 'IT', Hardware: 'Hardware', Lohn: 'Lohn', Geschaeftsfuehrung: 'Geschaeftsfuehrung', Admin: 'Admin' };

  /* Die Anleitung als Markdown, für docs/ANLEITUNG.md. live ist die Adresse der Live-Seite, damit Links in den Prototyp funktionieren. */
  /* Was ist neu: die Stände des Prototyps, das Neueste oben. Steht auf der Seite „Anleitung“ als eigener Reiter und am Ende von docs/ANLEITUNG.md. */
  KP.NEU = [
    { stand: '04.12.2026', titel: 'Meine Daten und Datenschutz', x: [
      'Neue Seite [Meine Daten](#/meinedaten) für jede Rolle: was über dich wo liegt, wofür, auf welcher Rechtsgrundlage, wer es sieht und wie lange. Sensible Angaben stehen nur als Status da.',
      'Mit „Auskunft anfragen“ legst du eine Anfrage an. Personal sieht sie oben auf der Übersicht, mit Frist.',
      'Neuer Pflichtschritt im Eintritt vor dem Fragebogen: „Datenschutzinformation übergeben (Art. 13 DSGVO)“, mit einer Vorschau des Textes in einfacher Sprache.'
    ] },
    { stand: '03.12.2026, Abend', titel: 'Vertraulichkeit und Filter', x: [
      'Ein neuer Austritt ist zuerst **noch vertraulich**. Ihn sehen nur Personal, Geschäftsführung, die eingeweihte Teamleitung und der freigegebene Admin. Mit „Jetzt als bekannt markieren“ sehen ihn alle anderen. Siehe [Vertrauliche Austritte](#/anleitung?k=vertraulich).',
      'Auch ein Wechsel mit neuer Position oder neuem Gehalt und ein Eintritt vor der Unterschrift können vertraulich sein.',
      'Mitarbeitende sehen auf ihrer Seite „Wer kommt, wer geht“.',
      '[Personen](#/personen) filterst du nach Unternehmen, Team, Büro und Beschäftigungsart, auch mehrere auf einmal. Sortieren, Gruppieren und „Mehr laden“ sind neu. Vorgänge und Kalender filtern nach Unternehmen und Team.',
      'Jede Rolle hat ihre eigene kurze Tour.',
      'Am Handy ist die Woche im Kalender immer eine Liste.',
      'Unter „Ausstattung je Team“ stehen die Teams nach Unternehmen, mit Suche.',
      'Bei „Vorgesetzte Person“ und „Pate oder Patin“ stehen nur passende Personen zur Wahl. 40 Stunden im Wechsel stellen von selbst auf Vollzeit.'
    ] },
    { stand: '03.12.2026, Nachmittag', titel: 'Stellen, Kalender und Anleitung', x: [
      '[Stellen](#/stellen) mit Bewerbungen in Spalten, Einschätzung der Teamleitung und Zusage. Aus der Zusage wird ein Entwurf für den Eintritt.',
      'Die Übersicht hat den Kalender in der Mitte. Gespräche, Feiertage und „Zeit vorschlagen“ sind dazugekommen.',
      'Checklisten: erst die Phase wählen, dann einstellen. Ausstattung je Team und Geräte je Büro mit Einkaufsliste.',
      'Diese Anleitung als Seite und als Datei.'
    ] },
    { stand: '03.12.2026, Vormittag', titel: 'Rollen und Rechte', x: [
      'Anmeldung als Demo-Person. Jede Rolle sieht nur, was sie braucht, der Admin nur sein Unternehmen.',
      'Das Stammdatenblatt zeigt je Rolle nur die erlaubten Angaben.',
      'Entwürfe liegen unter Vorgänge, du machst genau an der Stelle weiter.'
    ] },
    { stand: '02.12.2026', titel: 'Der erste Prototyp', x: [
      'Eintritt, Austritt und Wechsel mit Zeitplan, Phasen und Pflichtschritten aus dem Gesetz.',
      'Beschäftigungsarten mit Arbeitszeit und Urlaub. Fragebogen der neuen Person mit Prüfziffern.',
      'Geräte, Kalender, Jedes Jahr, Tour und Beispieldaten zum Zurücksetzen.'
    ] }
  ];

  KP.anleitungMarkdown = function (live, stand) {
    function inl(x) { return x.replace(/\[([^\]]+)\]\((#[^)]*)\)/g, function (m, t, h) { return '[' + t + '](' + live + h + ')'; }); }
    var md = ['# Anleitung: Kontor Personal', '', 'Stand: ' + stand + '. Diese Datei entsteht aus `js/anleitung.js`, genau wie die Seite „Anleitung“ im Prototyp. Live: ' + live, ''];
    md.push('## Inhalt', '');
    KP.ANLEITUNG.forEach(function (k, i) { md.push((i + 1) + '. [' + k.titel + '](#' + k.id + ')'); });
    md.push('');
    KP.ANLEITUNG.forEach(function (k, i) {
      md.push('<a id="' + k.id + '"></a>', '', '## ' + (i + 1) + '. ' + k.titel, '');
      k.teile.forEach(function (t) {
        if (t.t === 'p') md.push(inl(t.x), '');
        else if (t.t === 'schritte') { t.x.forEach(function (s, j) { md.push((j + 1) + '. ' + inl(s)); }); md.push(''); }
        else if (t.t === 'punkte') { t.x.forEach(function (s) { md.push('- ' + inl(s)); }); md.push(''); }
        else if (t.t === 'bild') md.push('![' + t.alt + '](screenshots/' + t.name + '-hell.png)', '');
        else if (t.t === 'rolle') { md.push('### ' + t.titel, ''); t.x.forEach(function (s) { md.push('- ' + inl(s)); }); md.push(''); }
        else if (t.t === 'frage') md.push('**' + t.f + '**', inl(t.a), '');
      });
    });
    md.push('<a id="neu"></a>', '', '## Was ist neu', '');
    KP.NEU.forEach(function (n) { md.push('### ' + n.stand + ': ' + n.titel, ''); n.x.forEach(function (x) { md.push('- ' + inl(x)); }); md.push(''); });
    return md.join('\n');
  };
})();
