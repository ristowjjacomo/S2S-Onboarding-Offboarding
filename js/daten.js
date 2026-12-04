/* Beispieldaten, Listen und Checklisten-Vorlagen.
   Alles hier ist erfunden. Es gibt keine echten Personen, Firmen, Mailadressen oder Seriennummern. */
window.KP = window.KP || {};

/* Das „Heute“ des Prototyps. Hier ändern, wenn die Beispiele an einem anderen Tag spielen sollen. */
KP.HEUTE = '2026-12-02';

/* Feste Auswahlwerte. Der Aufbau entspricht dem in Kontor, die Unternehmensnamen sind erfunden. Daraus ergibt sich die Zugehörigkeit. */
KP.LISTEN = {
  unternehmen: ['Nordlicht Software', 'Nordlicht Software Georgia', 'Pixelwerk', 'KM LTD', 'Gipfel 365', 'KI365', 'Talk365', 'WolkenBären', 'DatenLotsen'],
  teams: ['Development', 'Development-Free', 'Sales', 'Verwaltung', 'Marketing', 'Testing', 'Support', 'Consulting', 'UX / UI', 'Billing / Backoffice', 'Controlling', 'Finance', 'Technical Documentation / Information Management', 'Backoffice Georgien', 'Controlling Georgien', 'Marketing Georgien', 'Sales Georgien', 'Support Georgien', 'Testing Georgien', 'UX/UI Georgien', 'HR', 'Legal', 'CEO', 'Geschäftsführung', 'Assistenz', 'Technical Services', 'Documentation Georgien'],
  laender: ['Germany', 'Cyprus', 'Georgia nonEU', 'India nonEU', 'Italy', 'Frankreich', 'Spanien', 'Finnland', 'Schweiz'],
  /* So heißen die Kontor-Werte in der Oberfläche. Gespeichert wird weiter der Kontor-Wert. */
  landText: { 'Germany': 'Deutschland', 'Cyprus': 'Zypern', 'Georgia nonEU': 'Georgien (nicht EU)', 'India nonEU': 'Indien (nicht EU)', 'Italy': 'Italien' },
  /* Vier Büros. Jede Person gehört zu einem davon, auch im Homeoffice. Von dort kommt die Ausstattung, dort wird abgerechnet. */
  bueros: ['Fürth', 'Wismar', 'Paphos', 'Tbilisi'],
  bueroName: { 'Fürth': 'Deutschland, Fürth', 'Wismar': 'Deutschland, Wismar', 'Paphos': 'Zypern, Paphos', 'Tbilisi': 'Georgien, Tbilisi' },
  /* Stammbüro je Unternehmen. Unter Einstellungen änderbar. */
  stammbuero: { 'Nordlicht Software': 'Fürth', 'Nordlicht Software Georgia': 'Tbilisi', 'Pixelwerk': 'Fürth', 'KM LTD': 'Paphos', 'Gipfel 365': 'Wismar', 'KI365': 'Fürth', 'Talk365': 'Wismar', 'WolkenBären': 'Fürth', 'DatenLotsen': 'Wismar' },
  geraeteMehrzahl: { Laptop: 'Laptops', 'Laptop Windows': 'Windows-Laptops', MacBook: 'MacBooks', Monitor: 'Monitore', Headset: 'Headsets', Dockingstation: 'Dockingstationen', 'Maus und Tastatur': 'Sets aus Maus und Tastatur', Handy: 'Handys' },
  /* In welchem Land liegt welches Büro? Danach richtet sich die Auswahl im Formular. */
  bueroLand: { 'Fürth': ['Germany'], 'Wismar': ['Germany'], 'Paphos': ['Cyprus'], 'Tbilisi': ['Georgia nonEU'] },
  /* Bundesland je Büro, für die gesetzlichen Feiertage. */
  bueroRegion: { 'Fürth': 'BY', 'Wismar': 'MV' },
  regionText: { BY: 'Bayern', MV: 'Mecklenburg-Vorpommern', NW: 'Nordrhein-Westfalen' },
  /* Ländervorwahl für Mobilnummern. */
  vorwahl: { 'Germany': '49', 'Cyprus': '357', 'Georgia nonEU': '995', 'India nonEU': '91', 'Italy': '39', 'Frankreich': '33', 'Spanien': '34', 'Finnland': '358', 'Schweiz': '41' },
  typen: ['Mitarbeiter', 'Freelancer', 'Werkstudent', 'EOR'],
  typText: {
    Mitarbeiter: 'Fest angestellt',
    Freelancer: 'Externe Person mit eigenem Vertrag',
    Werkstudent: 'Studium, höchstens 20 Std. pro Woche',
    EOR: 'Angestellt über einen Dienstleister im Ausland'
  },
  modelle: ['Homeoffice', 'Hybrid', 'Office'],
  modellText: {
    Homeoffice: 'Arbeitet von zuhause',
    Hybrid: 'Teils zuhause, teils im Büro',
    Office: 'Arbeitet im Büro'
  },
  geraeteArten: ['Laptop', 'Monitor', 'Headset', 'Dockingstation', 'Maus und Tastatur', 'Handy'],
  geraeteStatus: ['Frei', 'Reserviert', 'Zu bestellen', 'Bestellt', 'Vorbereitet', 'Unterwegs', 'Ausgegeben', 'Rückgabe offen', 'Unterwegs zwischen Büros'],
  geraeteWahl: ['Laptop Windows', 'MacBook', 'Kein Gerät'],
  zubehoer: ['Monitor', 'Headset', 'Dockingstation', 'Maus und Tastatur', 'Handy'],
  austrittArten: ['Kündigung', 'Befristung endet', 'Aufhebungsvertrag', 'Ruhestand'],
  startZeiten: ['08:30', '09:00', '09:30', '10:00'],
  kenjo: ['Geburtsdatum', 'Anschrift', 'Steuer-ID und Sozialversicherung', 'Bankverbindung', 'Urlaub und Abwesenheiten', 'Vertrag und Dokumente'],
  bedingung: {
    geraet: 'nur mit Gerät',
    homeoffice: 'nur Homeoffice',
    student: 'nur Werkstudenten',
    probezeit: 'nur mit Probezeit',
    notiz: 'nur mit Abwesenheitsnotiz',
    shared: 'nur wenn die Mails aufgehoben werden',
    angestellt: 'nur Angestellte mit Lohn bei uns',
    erlaubnis: 'nur wenn eine Arbeitserlaubnis nötig oder noch unklar ist',
    intern: 'nicht für Freelancer',
    freelancer: 'nur Freelancer',
    eor: 'nur über Dienstleister im Ausland',
    befristet: 'nur bei Befristung',
    zuhause: 'nur Homeoffice und Hybrid',
    schrift: 'nur Kündigung und Aufhebungsvertrag',
    agentur: 'nicht bei Ruhestand',
    azubi: 'nur Auszubildende',
    schueler: 'nur Schülerpraktikum',
    schulOffen: 'nur wenn offen ist, wie die Berufsschule läuft',
    jugend: 'nur unter 18 Jahren',
    jugendNach: 'nur wenn nach einem Jahr noch unter 18',
    minijob: 'nur Minijob',
    kasse: 'nur Angestellte mit Krankenkasse, nicht Minijob',
    pflichtpraktikum: 'nur Pflichtpraktikum',
    praktikumFrei: 'nur freiwilliges Praktikum',
    xArbeitszeit: 'nur wenn sich Stunden oder Arbeitstage ändern',
    xArt: 'nur wenn sich die Beschäftigungsart ändert',
    xStunden: 'nur wenn sich die Stunden ändern, die Beschäftigungsart aber nicht',
    xUebernahme: 'nur bei Übernahme nach der Ausbildung',
    xStudentEnde: 'nur wenn der Werkstudentenstatus endet',
    xStudentNeu: 'nur wenn die Person Werkstudent wird',
    xMinijob: 'nur bei Wechsel in den oder aus dem Minijob'
  }
};

/* Was das Gesetz vorgibt, in einfachen Worten. Ausführlich mit allen Quellen: docs/RECHERCHE.md.
   Keine Rechtsberatung. Die Personalabteilung prüft, was im Einzelfall gilt. */
KP.PFLICHTEN = {
  nachweis: { titel: 'Vertragsbedingungen aushändigen',
    grund: 'Die Person muss die wichtigsten Punkte ihres Vertrags in der Hand haben: Gehalt und Arbeitszeit am ersten Arbeitstag, das meiste andere nach sieben Tagen, den Rest nach einem Monat. Steht alles im Vertrag, ist das mit dem Vertrag erledigt. Seit 2025 reicht dafür eine Datei per Mail, wenn die Person sie speichern und drucken kann und den Empfang bestätigt.',
    frist: 'erster Arbeitstag, 7 Tage, 1 Monat (gestaffelt)', quelle: 'Nachweisgesetz § 2', url: 'https://www.gesetze-im-internet.de/nachwg/__2.html' },
  befristung: { titel: 'Befristung braucht Papier und Unterschrift',
    grund: 'Eine Befristung gilt nur, wenn sie schriftlich vereinbart ist, also auf Papier mit beiden Unterschriften. Nach der Rechtsprechung muss das vor dem ersten Arbeitstag passiert sein. Sonst gilt der Vertrag als unbefristet. Eine Mail oder ein Scan reicht hier nicht.',
    frist: 'vor dem ersten Arbeitstag', quelle: 'Teilzeit- und Befristungsgesetz § 14 Abs. 4 und § 16', url: 'https://www.gesetze-im-internet.de/tzbfg/__14.html' },
  dsInfo: { titel: 'Über den Umgang mit den Daten informieren',
    grund: 'Wer persönliche Daten abfragt, muss spätestens im selben Moment sagen, wofür er sie braucht, wer sie sieht, wie lange er sie aufbewahrt und welche Rechte die Person hat. Deshalb kommt die Information vor dem Fragebogen. Kontor hat dafür eine Vorlage in einfacher Sprache.',
    frist: 'wenn die Daten abgefragt werden', quelle: 'Datenschutz-Grundverordnung Art. 13', url: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj' },
  aufenthalt: { titel: 'Arbeitserlaubnis prüfen',
    grund: 'Wer keinen Pass aus der EU hat, braucht in Deutschland einen Aufenthaltstitel, der das Arbeiten erlaubt. Der Arbeitgeber muss das prüfen und eine Kopie aufbewahren, solange die Person bei ihm arbeitet.',
    frist: 'vor dem ersten Arbeitstag', quelle: 'Aufenthaltsgesetz § 4a Abs. 5', url: 'https://www.gesetze-im-internet.de/aufenthg_2004/__4a.html' },
  imma: { titel: 'Immatrikulationsbescheinigung zu jedem Semester',
    grund: 'Werkstudenten zahlen weniger Sozialabgaben, aber nur, solange sie eingeschrieben sind. Die Krankenkassen verlangen deshalb für jedes Semester eine neue Bescheinigung bei den Lohnunterlagen. Fehlt sie bei einer Prüfung, können Beiträge nachgefordert werden.',
    frist: 'zu jedem Semester neu', quelle: 'Techniker Krankenkasse, Nachweise für beschäftigte Studenten (nach dem Rundschreiben der Spitzenverbände vom 23.11.2016)', url: 'https://www.tk.de/firmenkunden/versicherung/versicherung-richtig-einstufen/haeufige-fragen-zu-studenten-und-praktikanten/welche-nachweise-fuer-beschaeftigte-studenten-aufbewahren-2036722' },
  datenschutz: { titel: 'Auf Vertraulichkeit verpflichten',
    grund: 'Wer mit persönlichen Daten arbeitet, darf das nur nach Anweisung tun. Der Arbeitgeber muss dafür sorgen. Wie, schreibt das Gesetz nicht vor. Die Datenschutzbehörden empfehlen eine unterschriebene Erklärung mit kurzer Belehrung, am besten am ersten Arbeitstag.',
    frist: 'bei Aufnahme der Tätigkeit', quelle: 'Datenschutzkonferenz, Kurzpapier Nr. 19 (zu Art. 29 und 32 Abs. 4 DSGVO)', url: 'https://www.datenschutzkonferenz-online.de/media/kp/dsk_kpnr_19.pdf' },
  arbeitsschutz: { titel: 'In den Arbeitsschutz einweisen',
    grund: 'Bevor jemand anfängt zu arbeiten, muss er wissen, worauf er achten soll: Bildschirmplatz richtig einstellen, Fluchtwege, Erste Hilfe, Brandschutz. Das gilt auch bei neuen Aufgaben und für den Arbeitsplatz zuhause. Die Einweisung wird einmal im Jahr wiederholt und notiert.',
    frist: 'vor Aufnahme der Tätigkeit, danach jährlich', quelle: 'Arbeitsschutzgesetz § 12', url: 'https://www.gesetze-im-internet.de/arbschg/__12.html' },
  vorsorge: { titel: 'Augenuntersuchung anbieten',
    grund: 'Wer am Bildschirm arbeitet, bekommt vom Arbeitgeber eine Untersuchung der Augen angeboten, vor dem Start und danach regelmäßig. Die Person muss nicht hingehen, das Angebot ist aber Pflicht.',
    frist: 'vor Aufnahme der Tätigkeit', quelle: 'Verordnung zur arbeitsmedizinischen Vorsorge § 5', url: 'https://www.gesetze-im-internet.de/arbmedvv/__5.html' },
  lohnsteuer: { titel: 'Für die Lohnsteuer anmelden',
    grund: 'Zu Beginn ruft die Lohnbuchhaltung die Steuermerkmale der Person elektronisch beim Finanzamt ab. Dafür braucht sie Steuer-ID und Geburtsdatum. Fehlt die Steuer-ID, wird mit der teuersten Steuerklasse abgerechnet.',
    frist: 'bei Beginn, praktisch vor der ersten Abrechnung', quelle: 'Einkommensteuergesetz § 39e Abs. 4', url: 'https://www.gesetze-im-internet.de/estg/__39e.html' },
  svAnmeldung: { titel: 'Bei der Krankenkasse anmelden',
    grund: 'Jede neue Beschäftigung wird der Krankenkasse gemeldet. Darüber laufen Kranken-, Pflege-, Renten- und Arbeitslosenversicherung. Die Meldung geht mit der ersten Abrechnung raus, spätestens sechs Wochen nach dem ersten Tag.',
    frist: 'spätestens 6 Wochen nach Beginn', quelle: 'Datenerfassungs- und -übermittlungsverordnung § 6', url: 'https://www.gesetze-im-internet.de/de_v/__6.html' },
  schriftform: { titel: 'Kündigung nur auf Papier',
    grund: 'Eine Kündigung oder ein Aufhebungsvertrag gilt nur auf Papier mit Unterschrift im Original. Mail, PDF oder Scan sind unwirksam. Deshalb zuerst prüfen, ob das Papier da ist.',
    frist: 'sofort prüfen', quelle: 'Bürgerliches Gesetzbuch § 623', url: 'https://www.gesetze-im-internet.de/bgb/__623.html' },
  arbeitsuchend: { titel: 'Auf die Agentur für Arbeit hinweisen',
    grund: 'Wer seine Stelle verliert, muss sich drei Monate vor dem Ende arbeitsuchend melden. Ist weniger Zeit, dann innerhalb von drei Tagen. Sonst droht eine Sperre beim Arbeitslosengeld. Der Arbeitgeber soll darauf früh hinweisen und für die Stellensuche freigeben. Das Gesetz sagt „soll“, eine feste Form gibt es nicht.',
    frist: 'früh, am besten gleich schriftlich', quelle: 'Sozialgesetzbuch III § 2 Abs. 2 und § 38', url: 'https://www.gesetze-im-internet.de/sgb_3/__2.html' },
  urlaub: { titel: 'Resturlaub klären',
    grund: 'Urlaub soll bis zum letzten Tag genommen werden. Was nicht mehr geht, muss ausgezahlt werden. Wer das früh klärt, kann die Übergabe darum herum planen.',
    frist: 'bis zum letzten Arbeitstag', quelle: 'Bundesurlaubsgesetz § 7 Abs. 4', url: 'https://www.gesetze-im-internet.de/burlg/__7.html' },
  zeugnis: { titel: 'Zeugnis ausstellen',
    grund: 'Zum Ende gibt es ein Zeugnis. Auf Wunsch mit Bewertung von Leistung und Verhalten. Es kommt auf Papier mit Unterschrift, elektronisch nur, wenn die Person zustimmt. Eine feste Frist gibt es nicht, üblich ist bis zum letzten Tag.',
    frist: 'zum Ende, zeitnah', quelle: 'Gewerbeordnung § 109', url: 'https://www.gesetze-im-internet.de/gewo/__109.html' },
  svAbmeldung: { titel: 'Bei Krankenkasse und Finanzamt abmelden',
    grund: 'Das Ende der Beschäftigung wird der Krankenkasse mit der nächsten Abrechnung gemeldet, spätestens sechs Wochen nach dem letzten Tag. Beim Finanzamt wird die Person sofort abgemeldet.',
    frist: 'spätestens 6 Wochen nach dem letzten Tag', quelle: 'Datenerfassungs- und -übermittlungsverordnung § 8', url: 'https://www.gesetze-im-internet.de/de_v/__8.html' },
  papiere: { titel: 'Arbeitspapiere mitgeben',
    grund: 'Am Ende bekommt die Person eine Bescheinigung über den Urlaub im laufenden Jahr und einen Ausdruck ihrer Lohnsteuerbescheinigung. Das Zeugnis geht meist im selben Umschlag mit.',
    frist: 'mit der letzten Abrechnung', quelle: 'Bundesurlaubsgesetz § 6 Abs. 2, Einkommensteuergesetz § 41b', url: 'https://www.gesetze-im-internet.de/burlg/__6.html' },
  arbeitsbescheinigung: { titel: 'Arbeitsbescheinigung für die Agentur für Arbeit',
    grund: 'Verlangt die Person oder die Agentur für Arbeit eine Bescheinigung über die Beschäftigung, muss der Arbeitgeber sie liefern. Das geht seit 2023 nur noch elektronisch. Ohne Anfrage ist nichts zu tun.',
    frist: 'nur auf Verlangen, dann zügig', quelle: 'Sozialgesetzbuch III § 312', url: 'https://www.gesetze-im-internet.de/sgb_3/__312.html' },
  loeschen: { titel: 'Aufbewahren und löschen',
    grund: 'Nach dem Austritt dürfen persönliche Daten nur so lange bleiben, wie es einen Grund gibt. Lohnunterlagen müssen sechs Jahre bleiben. Für den Rest der Personalakte gibt es keine feste Frist, üblich sind drei Jahre. Danach wird gelöscht. Wer die Termine jetzt vormerkt, vergisst sie nicht.',
    frist: 'Lohnunterlagen 6 Jahre, übrige Akte üblich 3 Jahre', quelle: 'Einkommensteuergesetz § 41 Abs. 1, Datenschutz-Grundverordnung Art. 17', url: 'https://www.gesetze-im-internet.de/estg/__41.html' },
  aenderung: { titel: 'Änderung schriftlich mitteilen',
    grund: 'Ändert sich etwas Wesentliches am Vertrag, zum Beispiel Tätigkeit, Arbeitsort, Arbeitszeit oder Gehalt, muss die Person das spätestens an dem Tag schwarz auf weiß haben, an dem es gilt. Ein unterschriebener Zusatz zum Vertrag erfüllt das.',
    frist: 'spätestens am Tag des Wechsels', quelle: 'Nachweisgesetz § 3', url: 'https://www.gesetze-im-internet.de/nachwg/__3.html' }
};

KP.PFLICHTEN.schuelerZeit = { titel: 'Grenzen im Schülerpraktikum',
  grund: 'Kinder dürfen nicht beschäftigt werden. Ein Betriebspraktikum während der Schulzeit ist die Ausnahme. Dann gelten höchstens 7 Stunden am Tag und 35 in der Woche, nur leichte und geeignete Tätigkeiten. Das gilt auch für Jugendliche, die noch zur Schule gehen.',
  frist: 'vor dem ersten Tag', quelle: 'Jugendarbeitsschutzgesetz § 5 Abs. 2 und § 7', url: 'https://www.gesetze-im-internet.de/jarbschg/__5.html' };
KP.PFLICHTEN.schuelerEltern = { titel: 'Eltern informieren',
  grund: 'Wer ein Kind beschäftigt, unterrichtet die Eltern über mögliche Gefahren und über alles, was zur Sicherheit getan wird. Das Einverständnis der Eltern und die Vereinbarung mit der Schule legen wir ab.',
  frist: 'vor dem ersten Tag', quelle: 'Jugendarbeitsschutzgesetz § 5 Abs. 4b', url: 'https://www.gesetze-im-internet.de/jarbschg/__5.html' };
KP.PFLICHTEN.ihk = { titel: 'Ausbildungsvertrag eintragen lassen',
  grund: 'Der Betrieb beantragt die Eintragung in das Verzeichnis der Ausbildungsverhältnisse gleich nach dem Vertragsschluss, bei der Industrie- und Handelskammer oder der Handwerkskammer. Ohne Eintragung wird die Person nicht zur Abschlussprüfung zugelassen.',
  frist: 'unverzüglich nach Vertragsschluss', quelle: 'Berufsbildungsgesetz § 36', url: 'https://www.gesetze-im-internet.de/bbig_2005/__36.html' };
KP.PFLICHTEN.ausbildungsplan = { titel: 'Ausbildung planmäßig gliedern',
  grund: 'Zum Vertrag gehört die sachliche und zeitliche Gliederung der Ausbildung. Der Betrieb muss die Ausbildung so planen, dass das Ziel in der vorgesehenen Zeit erreicht wird.',
  frist: 'mit dem Vertrag, vor Beginn', quelle: 'Berufsbildungsgesetz § 11 und § 14', url: 'https://www.gesetze-im-internet.de/bbig_2005/__11.html' };
KP.PFLICHTEN.berufsschule = { titel: 'Für die Berufsschule freistellen',
  grund: 'Auszubildende werden für den Unterricht in der Berufsschule freigestellt. Die Zeit dort zählt mit den Pausen als Arbeitszeit, und die Vergütung läuft weiter.',
  frist: 'laufend', quelle: 'Berufsbildungsgesetz § 15', url: 'https://www.gesetze-im-internet.de/bbig_2005/__15.html' };
KP.PFLICHTEN.erstuntersuchung = { titel: 'Ärztliche Untersuchung bei unter 18-Jährigen',
  grund: 'Wer unter 18 ist, darf nur beschäftigt werden, wenn in den letzten 14 Monaten eine ärztliche Erstuntersuchung stattfand und die Bescheinigung dem Betrieb vorliegt. Ein Jahr nach dem Start folgt die Nachuntersuchung.',
  frist: 'vor dem ersten Arbeitstag, Nachuntersuchung nach einem Jahr', quelle: 'Jugendarbeitsschutzgesetz § 32 und § 33', url: 'https://www.gesetze-im-internet.de/jarbschg/__32.html' };
KP.PFLICHTEN.jugendzeit = { titel: 'Arbeitszeit für unter 18-Jährige',
  grund: 'Jugendliche arbeiten höchstens 8 Stunden am Tag und 40 in der Woche, an 5 Tagen und nur zwischen 6 und 20 Uhr. Dazu kommen feste Pausen und mehr Urlaub als bei Erwachsenen.',
  frist: 'ab dem ersten Tag', quelle: 'Jugendarbeitsschutzgesetz § 8, § 11, § 14, § 15 und § 19', url: 'https://www.gesetze-im-internet.de/jarbschg/__8.html' };
KP.PFLICHTEN.praktikum = { titel: 'Mindestlohn im Praktikum',
  grund: 'Praktikantinnen und Praktikanten haben Anspruch auf den Mindestlohn. Ausgenommen sind Pflichtpraktika und freiwillige Praktika bis zu drei Monaten, die der Orientierung dienen oder das Studium begleiten. Dauert ein freiwilliges Praktikum länger, gilt der Mindestlohn vom ersten Tag an.',
  frist: 'vor Beginn klären', quelle: 'Mindestlohngesetz § 22', url: 'https://www.gesetze-im-internet.de/milog/__22.html' };
KP.PFLICHTEN.uebernahme = { titel: 'Weiterarbeit nach der Ausbildung',
  grund: 'Wird die Person nach dem Ende der Ausbildung weiter beschäftigt, ohne dass etwas vereinbart ist, entsteht ein unbefristetes Arbeitsverhältnis.',
  frist: 'vor dem Ende der Ausbildung', quelle: 'Berufsbildungsgesetz § 24', url: 'https://www.gesetze-im-internet.de/bbig_2005/__24.html' };

/* Der Fragebogen der neuen Person. ort: wo die Angabe später liegt. sensibel: in Kontor nur verdeckt sichtbar. sensibelLohn: für Lohn zusätzlich verdeckt, weil die Abrechnung die Angabe selten braucht. */
KP.DATENORT = {
  kenjo: { name: 'Kenjo', text: 'Liegt später in Kenjo. Sehen dürfen es Personal und Lohn.' },
  kenjoS: { name: 'Kenjo', text: 'Wird in Kenjo gespeichert und ist besonders geschützt. Sehen dürfen es nur Personal und Lohn.' },
  m365: { name: 'Microsoft 365', text: 'Steht später im Adressbuch. Sehen können es alle im Unternehmen.' },
  kontor: { name: 'Kontor', text: 'Merkt sich Kontor, bis du dein Konto hast. Sehen darf es nur Personal.' }
};
KP.FRAGEBOGEN = {
  schritte: [
    { k: 'person', name: 'Zu dir', text: 'So stehst du später in den Unterlagen.', felder: ['vorname', 'nachname', 'geburtsname', 'geburt', 'geburtsort', 'geburtsland', 'geschlecht', 'staat', 'vertreter'] },
    { k: 'kontakt', name: 'Anschrift', text: 'Wohin die Post geht und wie wir dich erreichen.', felder: ['strasse', 'plz', 'ort', 'wohnland', 'privatMail', 'mobil', 'notfallName', 'notfallTel'] },
    { k: 'steuer', name: 'Steuer und Versicherung', text: 'Das braucht die Lohnbuchhaltung für deine erste Abrechnung.', felder: ['steuerId', 'hauptjob', 'svNummer', 'svKeine', 'kassenart', 'kasse', 'kinder', 'schwerbehindert', 'weitere', 'weitereText'] },
    { k: 'bank', name: 'Bank', text: 'Auf dieses Konto kommt dein Gehalt.', felder: ['inhaber', 'iban', 'bic'] },
    { k: 'weiteres', name: 'Weitere Angaben', text: 'Ein paar letzte Fragen.', felder: ['hochschule', 'immaBis', 'vorjob', 'vorUrlaub', 'vorBescheinigung', 'erlaubnis'] },
    { k: 'absenden', name: 'Absenden', text: '', felder: [] }
  ],
  felder: {
    vorname: { label: 'Vorname', ort: 'm365', platz: 'z. B. Nora', mehr: ' autocomplete="given-name" maxlength="60"' },
    nachname: { label: 'Nachname', ort: 'm365', platz: 'z. B. Lindqvist', mehr: ' autocomplete="family-name" maxlength="60"' },
    geburtsname: { label: 'Geburtsname', ort: 'kenjo', platz: 'falls anders als der Nachname', mehr: ' maxlength="60"', wofuer: 'Die Sozialversicherungsnummer hängt am Geburtsnamen. Heißt du heute anders, brauchen wir beide Namen.' },
    geburt: { label: 'Geburtsdatum', ort: 'kenjo', typ: 'date', mehr: ' min="1940-01-01" autocomplete="bday"' },
    geburtsort: { label: 'Geburtsort', ort: 'kenjo', platz: 'z. B. Rostock', mehr: ' maxlength="60"', wofuer: 'Geburtsort und Geburtsland braucht die Rentenversicherung, wenn sie dir zum ersten Mal eine Nummer gibt.' },
    geburtsland: { label: 'Geburtsland', ort: 'kenjo', platz: 'z. B. Deutschland', mehr: ' maxlength="60"' },
    geschlecht: { label: 'Geschlecht', ort: 'kenjo', typ: 'wahl', optionen: [{ w: 'w', t: 'Weiblich' }, { w: 'm', t: 'Männlich' }, { w: 'd', t: 'Divers' }, { w: 'x', t: 'Ohne Angabe' }], hinweis: 'So wie es im Ausweis oder im Geburtenregister steht. Die Krankenkasse verlangt die Angabe für die Anmeldung.' },
    staat: { label: 'Staatsangehörigkeit', ort: 'kenjo', platz: 'z. B. deutsch', mehr: ' maxlength="60"', wofuer: 'Die Angabe gehört zur Meldung an die Krankenkasse. Sie hat keinen Einfluss auf deinen Vertrag.' },
    vertreter: { label: 'Erziehungsberechtigte Person', ort: 'kenjo', platz: 'Vorname und Nachname', mehr: ' maxlength="80"', breit: true },
    strasse: { sensibelLohn: true, label: 'Straße und Hausnummer', ort: 'kenjo', platz: 'z. B. Hafenstraße 12', mehr: ' autocomplete="street-address" maxlength="80"', breit: true },
    plz: { sensibelLohn: true, label: 'Postleitzahl', ort: 'kenjo', platz: 'z. B. 18055', mehr: ' autocomplete="postal-code" inputmode="numeric" maxlength="10"' },
    ort: { sensibelLohn: true, label: 'Ort', ort: 'kenjo', platz: 'z. B. Rostock', mehr: ' autocomplete="address-level2" maxlength="60"' },
    wohnland: { label: 'Land', ort: 'kenjo', typ: 'liste', optionen: ['Deutschland', 'Österreich', 'Schweiz', 'Frankreich', 'Niederlande', 'Polen', 'Dänemark', 'Anderes Land'], breit: true },
    privatMail: { label: 'Private E-Mail-Adresse', ort: 'kontor', typ: 'email', platz: 'name@beispiel.de', mehr: ' autocomplete="email" maxlength="254"', wofuer: 'Bis zu deinem ersten Tag hast du noch keine Adresse von uns. An die private Adresse gehen die Willkommensmail und der Link zu diesem Fragebogen.' },
    mobil: { label: 'Mobilnummer', ort: 'm365', typ: 'tel', platz: '+49 151 5550100', mehr: ' autocomplete="tel" inputmode="tel" maxlength="24"', wofuer: 'Für die Anmeldung mit zwei Schritten und falls am ersten Tag etwas dazwischenkommt.' },
    notfallName: { sensibelLohn: true, label: 'Notfallkontakt', ort: 'kenjo', platz: 'Wen sollen wir anrufen?', mehr: ' maxlength="80"', wofuer: 'Falls dir bei der Arbeit etwas passiert. Die Angabe ist freiwillig, und du kannst sie jederzeit löschen lassen.' },
    notfallTel: { sensibelLohn: true, label: 'Telefon des Notfallkontakts', ort: 'kenjo', typ: 'tel', platz: '+49 30 5550100', mehr: ' inputmode="tel" maxlength="24"' },
    steuerId: { label: 'Steuer-ID', ort: 'kenjoS', sensibel: true, maske: 'steuer', platz: '11 Ziffern', breit: true, mehr: ' inputmode="numeric" maxlength="16" autocomplete="off"', wofuer: 'Mit der Steuer-ID ruft die Lohnbuchhaltung deine Steuerklasse beim Finanzamt ab. Du findest sie auf der letzten Lohnabrechnung oder im Brief vom Bundeszentralamt für Steuern.' },
    hauptjob: { label: 'Ist das deine Hauptbeschäftigung?', ort: 'kenjoS', typ: 'wahl', optionen: [{ w: 'haupt', t: 'Ja, Hauptbeschäftigung' }, { w: 'neben', t: 'Nein, Nebenjob' }], hinweis: 'Bei einem Nebenjob rechnet das Finanzamt mit Steuerklasse 6.' },
    svNummer: { label: 'Sozialversicherungsnummer', ort: 'kenjoS', sensibel: true, maske: 'sv', platz: 'z. B. 65 010100 T 008', breit: true, mehr: ' maxlength="18" autocomplete="off"', wofuer: 'Unter dieser Nummer führt die Rentenversicherung dein Konto. Sie steht auf dem Sozialversicherungsausweis und auf jeder Lohnabrechnung.' },
    svKeine: { label: 'Ich habe noch keine Nummer', ort: 'kenjoS', typ: 'schalter', hinweis: 'Dann beantragt die Lohnbuchhaltung sie für dich. Dafür brauchen wir Geburtsort und Geburtsname.' },
    kassenart: { label: 'Wie bist du krankenversichert?', ort: 'kenjoS', typ: 'wahl', optionen: [{ w: 'gesetzlich', t: 'Gesetzlich' }, { w: 'privat', t: 'Privat' }] },
    kasse: { label: 'Krankenkasse', ort: 'kenjoS', platz: 'Name der Kasse', mehr: ' maxlength="80"', breit: true, wofuer: 'Bei deiner Krankenkasse melden wir dich an. Sie zieht auch die Beiträge zur Renten- und Arbeitslosenversicherung ein.' },
    kinder: { label: 'Kinder', ort: 'kenjoS', sensibel: true, typ: 'zahl', platz: 'Anzahl', breit: true, mehr: ' min="0" max="15" step="1" inputmode="numeric"', wofuer: 'Mit Kindern sinkt dein Beitrag zur Pflegeversicherung. Seit Juli 2025 ruft die Lohnbuchhaltung die Zahl digital ab. Du kannst sie hier schon nennen, musst es aber nicht.' },
    schwerbehindert: { label: 'Schwerbehinderung', ort: 'kenjoS', sensibel: true, typ: 'wahl', frei: true, optionen: [{ w: '', t: 'Keine Angabe' }, { w: 'nein', t: 'Nein' }, { w: 'ja', t: 'Ja' }], hinweis: 'Freiwillig. Bei „Ja“ bekommst du zusätzliche Urlaubstage. Niemand außer Personal und Lohn sieht die Angabe.' },
    weitere: { label: 'Arbeitest du noch woanders?', ort: 'kenjoS', typ: 'wahl', optionen: [{ w: 'nein', t: 'Nein' }, { w: 'ja', t: 'Ja' }], hinweis: 'Auch Minijobs zählen. Die Sozialversicherung rechnet alle Jobs zusammen.' },
    weitereText: { label: 'Wo und mit welchem Verdienst?', ort: 'kenjoS', sensibel: true, mehrzeilig: true, platz: 'z. B. Minijob im Café, 400 Euro im Monat', mehr: ' maxlength="300"', breit: true },
    inhaber: { label: 'Kontoinhaber/in', ort: 'kenjoS', platz: 'Vorname und Nachname', mehr: ' maxlength="80"', breit: true },
    iban: { label: 'IBAN', ort: 'kenjoS', sensibel: true, maske: 'iban', platz: 'DE00 0000 0000 0000 0000 00', mehr: ' maxlength="42" autocomplete="off" autocapitalize="characters"' },
    bic: { label: 'BIC', ort: 'kenjoS', platz: 'z. B. MARKDEF1100', mehr: ' maxlength="11" autocomplete="off" autocapitalize="characters"' },
    hochschule: { label: 'Hochschule', ort: 'kenjo', platz: 'z. B. Universität Rostock', mehr: ' maxlength="100"' },
    immaBis: { label: 'Eingeschrieben bis', ort: 'kenjo', typ: 'date', hinweis: 'Das Ende des Semesters auf deiner Bescheinigung.' },
    vorjob: { label: 'Warst du in diesem Jahr schon woanders angestellt?', ort: 'kenjo', typ: 'wahl', optionen: [{ w: 'nein', t: 'Nein' }, { w: 'ja', t: 'Ja' }], hinweis: 'Urlaub, den du dort schon hattest, zählt für dieses Jahr mit.' },
    vorUrlaub: { label: 'Urlaubstage dort in diesem Jahr', ort: 'kenjo', typ: 'zahl', platz: 'z. B. 12', mehr: ' min="0" max="40" step="0.5" inputmode="decimal"' },
    vorBescheinigung: { label: 'Urlaubsbescheinigung', ort: 'kenjo', typ: 'wahl', schmal: true, optionen: [{ w: 'da', t: 'Habe ich' }, { w: 'spaeter', t: 'Reiche ich nach' }] },
    erlaubnis: { label: 'Brauchst du eine Arbeitserlaubnis?', ort: 'kenjo', typ: 'wahl', optionen: [{ w: 'nein', t: 'Nein' }, { w: 'ja', t: 'Ja' }, { w: 'offen', t: 'Weiß ich noch nicht' }], hinweis: 'Bei „Ja“ oder „Weiß ich noch nicht“ meldet sich die Personalabteilung bei dir.' }
  }
};

/* „Was bedeutet das?“: kurze Erklärungen für Begriffe, die neu sein könnten. */
/* Demo-Personen für die Anmeldung im Prototyp. Alle Namen sind erfunden. Wer eine pid hat, steht auch in den Beispieldaten.
   In Kontor kommt die Rolle aus der Anmeldung mit Microsoft (App-Rollen in Entra), das Unternehmen aus einer Gruppe oder einem Attribut. */
KP.DEMO = [
  { rolle: 'Personal', name: 'Katrin Albers', titel: 'Personalabteilung', text: 'Plant Eintritte, Austritte und Wechsel. Sieht alles.' },
  { rolle: 'Geschaeftsfuehrung', name: 'Robert Hahn', titel: 'Geschäftsführung', text: 'Sieht alles, hakt aber nichts ab.' },
  { rolle: 'Admin', name: 'Felix Moser', unternehmen: 'Pixelwerk', titel: 'Admin bei Pixelwerk', text: 'Macht die Personalarbeit für Pixelwerk. Sieht nur Pixelwerk.' },
  { rolle: 'Teamleitung', pid: 13, titel: 'Teamleitung Support', text: 'Sieht nur das eigene Team.' },
  { rolle: 'IT', name: 'Selin Arslan', titel: 'IT', text: 'Richtet Konten, Programme und Zugänge ein.' },
  { rolle: 'Hardware', name: 'Ben Kraus', titel: 'Hardware', text: 'Bestellt Geräte und nimmt sie zurück.' },
  { rolle: 'Lohn', name: 'Ute Lorenz', titel: 'Lohn und Buchhaltung', text: 'Meldet an und ab und stellt Papiere aus.' },
  { rolle: 'Mitarbeitende', pid: 4, titel: 'Mitarbeiter', text: 'Sieht das eigene Stammdatenblatt und wer kommt oder geht, sobald es bekannt ist.' },
  { rolle: 'Neu', pid: 2, titel: 'Neu bei uns', text: 'Füllt vor dem ersten Tag den Fragebogen aus.' }
];

KP.WORTE = {
  kenjo: { titel: 'Kenjo', text: 'Kenjo ist unser Personalsystem. Dort liegen Verträge, Anschrift, Bankdaten und Urlaub. Kontor speichert davon nichts.', mehr: 'Steht an einem Schritt „in Kenjo erledigen“, dann machst du ihn dort und hakst ihn hier nur ab.' },
  phase: { titel: 'Phase', text: 'Ein Vorgang läuft in Abschnitten ab, zum Beispiel „Vor dem ersten Tag“ oder „Erste Woche“. Die Phase zeigt, wo ihr gerade steht.', mehr: 'Was vorbei und erledigt ist, klappt im Zeitplan zu. Ein Klick auf die Zeile klappt es wieder auf.' },
  pflicht: { titel: 'Pflichtschritt', text: 'Diesen Schritt gibt ein Gesetz vor. Ein Klick auf „Pflicht“ zeigt dir den Grund, die Frist und die Quelle.', mehr: 'Die Markierung ist ein Hinweis und keine Rechtsberatung.' },
  vorgang: { titel: 'Vorgang', text: 'Ein Vorgang ist ein Eintritt, ein Austritt oder ein Wechsel einer Person, mit allen Schritten und Terminen dazu. Was du angefangen und noch nicht angelegt hast, steht als Entwurf mit gestricheltem Rand dabei.' },
  stammdatenblatt: { titel: 'Stammdatenblatt', text: 'Die wichtigsten Angaben zu einer Person auf einer Seite: Team, Vertrag, Geräte und wozu sie automatisch gehört.', mehr: 'Vertrauliches wie Anschrift oder Bankdaten steht nicht darauf. Das bleibt in Kenjo.' },
  eor: { titel: 'EOR (Dienstleister im Ausland)', text: 'Arbeitet jemand in einem Land, in dem wir keine Firma haben, stellt ein Dienstleister die Person dort für uns an. Vertrag und Lohn laufen über ihn.', mehr: 'EOR steht für „Employer of Record“.' },
  probezeit: { titel: 'Probezeit', text: 'In den ersten Monaten können beide Seiten mit kurzer Frist kündigen. Länger als sechs Monate darf die Probezeit nicht dauern.', mehr: 'Kontor erinnert dich rechtzeitig vor dem Ende an Gespräch und Entscheidung.' },
  befristung: { titel: 'Befristung auf Papier', text: 'Ein befristeter Vertrag gilt nur, wenn beide ihn auf Papier unterschrieben haben, und zwar vor dem ersten Arbeitstag.', mehr: 'Fehlt die Unterschrift oder kommt sie zu spät, gilt der Vertrag als unbefristet. Eine eingescannte Unterschrift reicht nicht.' },
  arbeitsplan: { titel: 'Arbeitsplan', text: 'Werkstudenten arbeiten nach einem Plan, der festhält, an welchen Tagen sie wie viele Stunden da sind. Er gilt immer drei Monate.' },
  imma: { titel: 'Immatrikulationsbescheinigung', text: 'Die Hochschule bestätigt damit, dass jemand eingeschrieben ist. Wir brauchen sie zu jedem Semester neu, sonst gilt die Person nicht mehr als Werkstudent.' },
  mfa: { titel: 'Sichere Anmeldung', text: 'Zusätzlich zum Passwort bestätigt die Person die Anmeldung auf ihrem Handy. Die IT richtet das am ersten Tag mit ihr ein.' },
  lizenz: { titel: 'Lizenz', text: 'Für Programme wie Outlook, Teams und Word zahlen wir pro Person. Die IT vergibt die Lizenz beim Eintritt und gibt sie beim Austritt zurück.' },
  postfach: { titel: 'Aufgehobenes Postfach', text: 'Die Mails einer Person, die geht, bleiben für eine begrenzte Zeit lesbar. Eine Person aus dem Team darf hineinschauen.', mehr: 'Die IT nennt das „freigegebenes Postfach“. Nach drei Monaten wird es geschlossen.' },
  pate: { titel: 'Pate oder Patin', text: 'Eine Kollegin oder ein Kollege begleitet die ersten Wochen und beantwortet Fragen, die man der Teamleitung nicht stellen mag.' },
  unterwegs: { titel: 'Unterwegs', text: 'Das Gerät ist verschickt und noch nicht angekommen. Sobald die Person es hat, klickst du in der Geräteliste auf „Ist angekommen“.' },
  art: { titel: 'Beschäftigungsart und Kontor-Typ', text: 'Die Beschäftigungsart sagt, wie jemand bei uns arbeitet: Vollzeit, Teilzeit, als Werkstudent, in Ausbildung, im Praktikum, im Schülerpraktikum, im Minijob, als Freelancer oder über einen Dienstleister im Ausland.', mehr: 'Kontor selbst kennt vier Typen: Mitarbeiter, Werkstudent, Freelancer und EOR. Jede Art gehört zu einem davon. Danach richten sich Lizenzen und Gruppen.' },
  urlaub: { titel: 'So rechnet Kontor den Urlaub', text: 'Im Vertrag steht der Urlaub für eine 5-Tage-Woche. Arbeitet jemand an weniger Tagen, rechnen wir um: 30 Tage bei 5 Tagen sind 18 Tage bei 3 Tagen. Die freie Zeit in Wochen bleibt gleich.', mehr: 'Im Eintrittsjahr und im Austrittsjahr gibt es ein Zwölftel je vollem Monat. Ab einem halben Tag runden wir auf. Unter das gesetzliche Minimum von 4 Tagen je Arbeitstag pro Woche geht es nie.' },
  schueler: { titel: 'Schülerpraktikum', text: 'Ein Betriebspraktikum, das die Schule vorschreibt, meist ein bis drei Wochen. Kinder ab 13 dürfen es machen, ebenso Jugendliche, die noch zur Schule gehen.', mehr: 'Es gelten höchstens 7 Std. am Tag und 35 in der Woche, nur leichte Aufgaben. Es gibt keinen Arbeitsvertrag, Lohn ist nicht vorgeschrieben, und die Person ist über die Schule unfallversichert. Wir brauchen das Einverständnis der Eltern und eine Ansprechperson an der Schule.' },
  jugend: { titel: 'Unter 18 Jahren', text: 'Für Jugendliche gilt der Jugendarbeitsschutz: höchstens 8 Stunden am Tag und 40 in der Woche, 5 Tage, zwischen 6 und 20 Uhr, mehr Urlaub.', mehr: 'Vor dem ersten Tag brauchen wir die Bescheinigung über die ärztliche Erstuntersuchung. Kontor erkennt das am Geburtsdatum, das du im Eintritt einträgst. Die Schritte dazu stehen dann im Zeitplan.' },
  fragebogen: { titel: 'Fragebogen', text: 'Die neue Person trägt ihre Angaben selbst ein: Anschrift, Steuer-ID, Krankenkasse, Bankverbindung. Du prüfst sie und gibst sie frei.', mehr: 'Vor dem ersten Tag hat die Person noch kein Konto bei uns. Sie bekommt deshalb einen Link an ihre private Adresse, der nur einmal gilt. Bringt sie die Angaben auf Papier, trägst du sie selbst ein.' },
  datenort: { titel: 'Wo die Angabe später liegt', text: 'Kenjo ist das Personalsystem. Dort liegen alle sensiblen Angaben wie Steuer-ID, Sozialversicherung, Bank und Gesundheit. Sehen dürfen sie nur Personal und Lohn.', mehr: 'In Microsoft 365 stehen Name und dienstliche Nummer, die sieht jeder im Unternehmen. Kontor merkt sich nur die private Adresse, bis die Person ihr Konto hat.' },
  rolle: { titel: 'Angemeldet als', text: 'Hier im Prototyp meldest du dich als Demo-Person an, ohne Passwort. So siehst du, wie Kontor für Personal, Geschäftsführung, einen Admin, eine Teamleitung, IT, Hardware, Lohn oder Mitarbeitende aussieht.', mehr: 'In Kontor meldest du dich mit deinem Microsoft-Konto an. Deine Rolle und dein Unternehmen kommen von dort.' },
  unterweisung: { titel: 'Wie oft ist was fällig?', text: 'Die Einweisung in den Arbeitsschutz wiederholt sich jedes Jahr. Die Augenuntersuchung bieten wir nach dem ersten Jahr und danach alle drei Jahre an. Die Immatrikulation brauchen wir zu jedem Semester, den Arbeitsplan alle drei Monate.', mehr: 'Grundlagen und Quellen stehen in docs/RECHERCHE.md. Was im Einzelfall gilt, prüft die Personalabteilung.' }
};

/* Die Willkommensmail. In geschweiften Klammern stehen Platzhalter, die Kontor für jede Person füllt. */
KP.MAIL_PLATZHALTER = ['Vorname', 'Erster Tag', 'Uhrzeit', 'Ort', 'Vorgesetzte Person', 'Pate oder Patin'];
/* Meine Daten: was Kontor Personal und die verbundenen Systeme über eine Person speichern.
   Daraus entstehen die Seite „Meine Daten“ und die Datenschutzinformation beim Eintritt (Art. 13 DSGVO).
   sensibel: Werte stehen nur als Status da, nie im Klartext. annahme: Die Frist ist ein Vorschlag, den Personal und IT bestätigen. */
KP.MEINE_DATEN = [
  { k: 'stamm', titel: 'Name und Arbeit', was: 'Name, Position, Team, Unternehmen, Büro und wie du arbeitest', ort: ['Microsoft 365', 'Kenjo'],
    wofuer: 'Damit dich alle finden und dein Konto zu deiner Arbeit passt.', grundlage: 'Art. 6 Abs. 1 Buchst. b DSGVO, weil wir es für deinen Arbeitsvertrag brauchen.',
    wer: 'Alle im Unternehmen sehen Name, Position und Team im Adressbuch. Personal und deine Teamleitung sehen mehr.', dauer: 'Solange du bei uns bist. Danach wie dein Konto und deine Akte.' },
  { k: 'vertrag', titel: 'Vertrag und Arbeitszeit', was: 'Erster Tag, Art der Beschäftigung, Stunden, Probezeit, Befristung', ort: ['Kenjo'],
    wofuer: 'Für deinen Vertrag, deinen Urlaub und deine Arbeitszeit.', grundlage: 'Art. 6 Abs. 1 Buchst. b und c DSGVO, für den Vertrag und weil das Nachweisgesetz es verlangt.',
    wer: 'Personal und Lohnbuchhaltung. Deine Teamleitung sieht den ersten Tag und die Stunden.', dauer: 'Bis drei Jahre nach deinem Austritt. Das ist die übliche Frist für die Personalakte.' },
  { k: 'kontakt', titel: 'Private Kontaktdaten', was: 'Anschrift, private Mail, Handynummer, Notfallkontakt', ort: ['Kenjo'], sensibel: true,
    wofuer: 'Für Post an dich, die Willkommensmail vor deinem Start und damit wir im Notfall jemanden erreichen.', grundlage: 'Art. 6 Abs. 1 Buchst. b DSGVO. Den Notfallkontakt gibst du freiwillig an (Art. 6 Abs. 1 Buchst. a DSGVO).',
    wer: 'Personal und Lohnbuchhaltung. IT und Teamleitung sehen sie nicht.', dauer: 'Private Mail, Handynummer und Notfallkontakt löschen wir beim Austritt. Die Anschrift bleibt bei den Lohnunterlagen.' },
  { k: 'lohn', titel: 'Steuer, Versicherung und Bank', was: 'Steuer-ID, Sozialversicherungsnummer, Krankenkasse, Kinder, Bankverbindung', ort: ['Kenjo'], sensibel: true,
    wofuer: 'Damit du dein Gehalt bekommst und wir dich bei Krankenkasse und Finanzamt anmelden.', grundlage: 'Art. 6 Abs. 1 Buchst. c DSGVO, weil Steuer- und Sozialrecht es verlangen.',
    wer: 'Nur Personal und Lohnbuchhaltung.', dauer: 'Das Lohnkonto bleibt bis Ende des sechsten Jahres nach der letzten Abrechnung, Buchungsbelege acht Jahre. So verlangen es § 41 EStG und § 147 AO.' },
  { k: 'besonders', titel: 'Besonders geschützte Angaben', was: 'Schwerbehinderung, wenn du sie angibst, und das Merkmal für die Kirchensteuer vom Finanzamt', ort: ['Kenjo'], sensibel: true,
    wofuer: 'Für Zusatzurlaub, Schutzrechte und die richtige Lohnsteuer.', grundlage: 'Art. 9 Abs. 2 Buchst. b DSGVO mit § 26 Abs. 3 BDSG, für Pflichten aus Arbeits- und Sozialrecht.',
    wer: 'Nur Personal und Lohnbuchhaltung.', dauer: 'Wie die Lohnunterlagen.' },
  { k: 'konto', titel: 'Konto und Zugänge', was: 'Firmenadresse, Gruppen, Lizenzen und Anmeldungen', ort: ['Microsoft 365'],
    wofuer: 'Damit du arbeiten kannst: Mail, Teams und Dateien.', grundlage: 'Art. 6 Abs. 1 Buchst. b DSGVO, für deinen Arbeitsvertrag.',
    wer: 'Die IT. Kolleginnen und Kollegen sehen nur deine Adresse und deinen Status in Teams.', dauer: 'Am Tag nach deinem letzten Tag sperrt die IT das Konto. Dein Postfach bleibt für dein Team, bis die Übergabe fertig ist. Die genaue Frist legt die IT fest.', annahme: true },
  { k: 'geraete', titel: 'Geräte', was: 'Welches Gerät du hast, mit Seriennummer und Ausgabedatum', ort: ['Kontor'],
    wofuer: 'Damit wir wissen, wer welches Gerät hat, und es beim Austritt zurückkommt.', grundlage: 'Art. 6 Abs. 1 Buchst. b DSGVO, für deinen Arbeitsvertrag.',
    wer: 'Personal, Hardware und IT.', dauer: 'Bis das Gerät zurück ist. Danach bleibt der Eintrag ein Jahr im Verlauf.', annahme: true },
  { k: 'vorgaenge', titel: 'Eintritt, Wechsel und Austritt', was: 'Die Schritte deines Eintritts, Wechsels oder Austritts und wer sie wann erledigt hat', ort: ['Kontor'],
    wofuer: 'Damit nichts vergessen wird und sich später zeigen lässt, was passiert ist.', grundlage: 'Art. 6 Abs. 1 Buchst. b und c DSGVO, für deinen Vertrag und gesetzliche Pflichten.',
    wer: 'Personal und alle, die einen Schritt erledigen: IT, Hardware, Lohnbuchhaltung und deine Teamleitung.', dauer: 'Ein Jahr nach dem letzten Schritt.', annahme: true },
  { k: 'fragebogen', titel: 'Dein Fragebogen', was: 'Die Angaben, die du vor deinem Start selbst eingetragen hast', ort: ['Kontor'], sensibel: true,
    wofuer: 'Nur für die Übergabe an Kenjo. Dann musst du nichts zweimal sagen.', grundlage: 'Wie die einzelnen Angaben oben.',
    wer: 'Nur Personal.', dauer: 'Kontor löscht die Angaben, sobald Personal sie in Kenjo eingetragen hat.' }
];
KP.MEINE_RECHTE = [
  ['Auskunft', 'Du bekommst eine Kopie aller Angaben über dich.', 'Art. 15 DSGVO'],
  ['Berichtigung', 'Ist etwas falsch, korrigieren wir es.', 'Art. 16 DSGVO'],
  ['Löschung', 'Was wir nicht mehr brauchen und nicht aufbewahren müssen, löschen wir.', 'Art. 17 DSGVO'],
  ['Einschränkung', 'Wir sperren Angaben, solange geklärt wird, ob sie stimmen.', 'Art. 18 DSGVO'],
  ['Widerspruch', 'Freiwillige Angaben wie den Notfallkontakt kannst du jederzeit zurückziehen.', 'Art. 7 Abs. 3 und Art. 21 DSGVO'],
  ['Beschwerde', 'Du kannst dich bei der Aufsichtsbehörde für Datenschutz beschweren.', 'Art. 77 DSGVO']
];

KP.MAIL_VORLAGE = 'Hallo {Vorname},\n\nschön, dass du bald bei uns anfängst. Hier ist das Wichtigste für deinen Start.\n\nDein erster Tag ist {Erster Tag}. Wir beginnen um {Uhrzeit} Uhr {Ort}.\n{Vorgesetzte Person} begrüßt dich. {Pate oder Patin} begleitet dich durch die ersten Wochen und beantwortet deine Fragen.\n\nDein Gerät und deine Zugänge sind dann fertig. Mitbringen musst du nichts.\n\nWenn vorher etwas unklar ist, antworte einfach auf diese Mail.\n\nViele Grüße\ndein Personal-Team';

/* Checklisten-Vorlagen.
   „phase“ ordnet den Schritt ein. „tage“ ist die Fälligkeit relativ zum Stichtag (minus = vorher).
   Mit ab = 'meldung' zählen die Tage ab dem Tag der Meldung, mit ab = 'probezeit' ab dem Ende der Probezeit.
   „hilfe“ ist der Satz „Warum?“. „pflicht“ verweist auf KP.PFLICHTEN, „frist“ auf eine Frist, die logik.js ausrechnet. */
KP.vorlagenStandard = function () {
  var T = function (key, phase, text, wer, tage, wo, bed, hilfe, mehr) {
    var t = { key: key, phase: phase, text: text, wer: wer, tage: tage, ab: '', wo: wo, bed: bed || '', hilfe: hilfe || '', pflicht: '', frist: '', aktiv: true };
    Object.keys(mehr || {}).forEach(function (k) { t[k] = mehr[k]; });
    return t;
  };
  return {
    Eintritt: [
      T('vertrag', 'pre', 'Vertrag erstellen und zur Unterschrift senden', 'Personal', -28, 'Kenjo', '', 'Im Vertrag stehen alle Punkte, die das Gesetz verlangt. Dann ist der Nachweis damit erledigt.', { pflicht: 'nachweis', frist: 'nachweis' }),
      T('signatur', 'pre', 'Unterschriebenen Vertrag ablegen', 'Personal', -21, 'Kenjo', '', 'Erst mit beiden Unterschriften steht der Start fest. Vorher lohnt keine Bestellung.'),
      T('dsInfo', 'pre', 'Datenschutzinformation übergeben (Art. 13 DSGVO)', 'Personal', -21, 'Kontor', '', 'Bevor die Person Angaben macht, erfährt sie, was wir speichern, wofür, wer es sieht und wie lange. Unter „Information ansehen“ steht der Text in einfacher Sprache.', { pflicht: 'dsInfo' }),
      T('unterlagen', 'pre', 'Fragebogen an die neue Person senden', 'Personal', -21, 'Kontor', 'angestellt', 'Die Person trägt Anschrift, Steuer-ID, Krankenkasse, Sozialversicherungsnummer und Bankverbindung selbst ein. Die Datenschutzinformation hat sie vorher bekommen.'),
      T('fbPruefen', 'pre', 'Fragebogen prüfen und freigeben', 'Personal', -10, 'Kontor', 'angestellt', 'Nach deiner Freigabe trägst du die Angaben in Kenjo ein. Dann kann die Lohnbuchhaltung anmelden.'),
      T('status', 'pre', 'Prüfen, ob die Person wirklich selbstständig arbeitet', 'Personal', -21, 'Gespräch', 'freelancer', 'Feste Arbeitszeiten, Anweisungen und ein fester Platz im Team sprechen dagegen. Im Zweifel klärt das die Rentenversicherung, sonst drohen Nachzahlungen.'),
      T('eor', 'pre', 'Vertrag und Start mit dem Dienstleister abstimmen', 'Personal', -21, 'Outlook', 'eor', 'Arbeitgeber ist der Dienstleister im Ausland. Er macht Vertrag, Lohn und Anmeldung dort. Wir kümmern uns um Zugänge, Gerät und Einarbeitung.'),
      T('bestellen', 'pre', 'Gerät bestellen', 'Hardware', -21, 'Geräte', 'geraet', 'Früh genug, damit es vor dem ersten Tag da ist. Der Schritt wird grün, sobald das Gerät unter „Geräte“ als bestellt markiert ist.'),
      T('aufenthalt', 'pre', 'Arbeitserlaubnis prüfen und Kopie ablegen', 'Personal', -14, 'Kenjo', 'erlaubnis', 'Ohne gültige Erlaubnis darf die Person nicht anfangen. Achte auf das Ablaufdatum und lege eine Kopie in Kenjo ab.', { pflicht: 'aufenthalt' }),
      T('ihk', 'pre', 'Erinnerung: Ausbildungsvertrag bei der Kammer eintragen lassen', 'Personal', -21, 'Kammer', 'azubi', 'Das machst du selbst bei der IHK oder der Handwerkskammer, gleich nach dem Vertragsschluss. Ohne Eintragung gibt es keine Zulassung zur Prüfung. Kontor erinnert nur daran.', { pflicht: 'ihk', erinnerung: true }),
      T('ausbPlan', 'pre', 'Erinnerung: Ausbildungsplan dem Vertrag beilegen', 'Personal', -21, 'Kammer', 'azubi', 'Den Plan schreibt die Teamleitung. Er zeigt, was die Person wann lernt. Du legst ihn dem Vertrag bei, wenn du ihn bei der Kammer einreichst. Kontor erinnert nur daran.', { pflicht: 'ausbildungsplan', erinnerung: true }),
      T('schulForm', 'pre', 'Erinnerung: Klären, wie die Berufsschule läuft', 'Personal', -14, 'Berufsschule', 'schulOffen', 'Frag bei der Schule nach: Blockunterricht oder feste Schultage? Sag es danach der Teamleitung, damit sie die Einsätze planen kann. Kontor erinnert nur daran.', { erinnerung: true }),
      T('berufsschule', 'pre', 'Erinnerung: Bei der Berufsschule anmelden', 'Personal', -14, 'Berufsschule', 'azubi', 'Das machst du selbst bei der Schule. Sie nennt dir die Schultage oder die Blöcke. Diese Zeit zählt als Arbeitszeit. Kontor erinnert nur daran.', { pflicht: 'berufsschule', erinnerung: true }),
      T('schuelerVereinbarung', 'pre', 'Praktikumsvereinbarung mit der Schule abschließen', 'Personal', -21, 'Kenjo', 'schueler', 'Meist schickt die Schule ein eigenes Formular. Darin stehen Zeitraum, Arbeitszeit und die Ansprechperson der Schule. Lohn ist nicht vorgeschrieben, und es gibt keine Anmeldung zur Sozialversicherung.'),
      T('schuelerEltern', 'pre', 'Eltern informieren und ihr Einverständnis ablegen', 'Personal', -14, 'Kenjo', 'schueler', 'Die Eltern erfahren, was die Person bei uns macht, welche Gefahren es gibt und wie wir schützen. Ihr schriftliches Einverständnis kommt in die Akte.', { pflicht: 'schuelerEltern' }),
      T('schuelerZeit', 'pre', 'Arbeitszeiten und leichte Aufgaben für das Schülerpraktikum festlegen', 'Team', -7, 'Im Team', 'schueler', 'Höchstens 7 Std. am Tag und 35 in der Woche, an höchstens 5 Tagen, zwischen 6 und 20 Uhr. Nur leichte Aufgaben, die nicht gefährlich sind.', { pflicht: 'schuelerZeit' }),
      T('erstuntersuchung', 'pre', 'Bescheinigung über die ärztliche Erstuntersuchung einholen', 'Personal', -14, 'Kenjo', 'jugend', 'Wer unter 18 ist, darf erst anfangen, wenn die Bescheinigung vorliegt. Sie darf höchstens 14 Monate alt sein.', { pflicht: 'erstuntersuchung' }),
      T('jugendZeit', 'pre', 'Arbeitszeiten für unter 18 einplanen', 'Team', -7, 'Im Team', 'jugend', 'Höchstens 8 Std. am Tag und 40 in der Woche, an 5 Tagen, zwischen 6 und 20 Uhr. Pausen: 30 Minuten ab 4,5 Std., 60 Minuten ab 6 Std.', { pflicht: 'jugendzeit' }),
      T('praktikumNachweis', 'pre', 'Nachweis für das Pflichtpraktikum ablegen', 'Personal', -14, 'Kenjo', 'pflichtpraktikum', 'Die Bescheinigung der Hochschule oder Schule zeigt, dass das Praktikum vorgeschrieben ist. Nur dann gilt der Mindestlohn nicht.', { pflicht: 'praktikum' }),
      T('praktikumLohn', 'pre', 'Dauer und Vergütung des Praktikums prüfen', 'Personal', -14, 'Kenjo', 'praktikumFrei', 'Ein freiwilliges Praktikum ist nur bis zu drei Monaten vom Mindestlohn ausgenommen. Dauert es länger, gilt er vom ersten Tag an.', { pflicht: 'praktikum' }),
      T('rvBefreiung', 'pre', 'Befreiung von der Rentenversicherung anbieten', 'Personal', -14, 'Kenjo', 'minijob', 'Im Minijob zahlt die Person einen eigenen Anteil zur Rente. Sie kann sich schriftlich befreien lassen. Der Antrag gehört zu den Lohnunterlagen.'),
      T('imma', 'pre', 'Immatrikulationsbescheinigung anfordern', 'Personal', -14, 'Kenjo', 'student', 'Ohne Bescheinigung gilt die günstige Regel für Werkstudenten nicht. Sie gehört zu den Lohnunterlagen.', { pflicht: 'imma' }),
      T('befristet', 'pre', 'Prüfen: Befristung auf Papier unterschrieben', 'Personal', -7, 'Kenjo', 'befristet', 'Fehlt die Unterschrift auf Papier am ersten Tag, gilt der Vertrag als unbefristet.', { pflicht: 'befristung', frist: 'befristung' }),
      T('konto', 'pre', 'Konto anlegen', 'IT', -7, 'Kontor', '', 'E-Mail-Adresse und Anmeldung für alle Programme.'),
      T('lizenzen', 'pre', 'Lizenzen zuweisen', 'IT', -7, 'Kontor', '', 'Schaltet Outlook, Teams, Word und Excel frei.'),
      T('einarbeitung', 'pre', 'Einarbeitungsplan schreiben und Patin oder Paten einweihen', 'Team', -7, 'Im Team', '', 'Wer in der ersten Woche weiß, was ansteht und wen er fragen kann, kommt schneller an.'),
      T('teams', 'pre', 'Teams und Kanäle freigeben', 'IT', -5, 'Kontor', '', 'Die Person sieht ab dem ersten Tag die richtigen Teams-Kanäle.'),
      T('einrichten', 'pre', 'Gerät einrichten', 'Hardware', -5, 'Geräte', 'geraet', 'Programme aufspielen und alles startklar machen. Der Schritt wird grün, sobald das Gerät unter „Geräte“ als eingerichtet markiert ist.'),
      T('versand', 'pre', 'Gerät nach Hause schicken', 'Hardware', -5, 'Geräte', 'homeoffice', 'Im Homeoffice muss das Gerät vor dem ersten Tag ankommen. Die Adresse steht in Kenjo. In der Geräteliste steht es dann als „Unterwegs“.'),
      T('plan', 'pre', 'Arbeitsplan im Time Tracking hinterlegen', 'Personal', -3, 'Time Tracking', 'student', 'Der Plan zeigt, dass es in der Vorlesungszeit bei höchstens 20 Stunden pro Woche bleibt. Er gilt drei Monate.'),
      T('willkommen', 'pre', 'Willkommensmail an die private Adresse', 'Personal', -3, 'Outlook', '', 'Wann, wo, bei wem: Das nimmt die Aufregung vor dem ersten Tag. Mit „Mail ansehen“ passt du den Text an.'),
      T('ersterTag', 'tag1', 'Begrüßung am ersten Tag', 'Team', 0, 'Im Team', '', 'Arbeitsplatz zeigen, Team vorstellen, Gerät übergeben.'),
      T('mfa', 'tag1', 'Sichere Anmeldung einrichten', 'IT', 0, 'Kontor', '', 'Anmelden mit Passwort und einer Bestätigung am Handy.'),
      T('unterweisung', 'tag1', 'In den Arbeitsschutz einweisen', 'Team', 0, 'Im Team', 'intern', 'Bildschirmplatz, Fluchtwege, Erste Hilfe. Kurz notieren, dass es stattgefunden hat.', { pflicht: 'arbeitsschutz' }),
      T('datenschutz', 'tag1', 'Auf Datenschutz und Vertraulichkeit verpflichten', 'Personal', 0, 'Kenjo', '', 'Kurz erklären, unterschreiben lassen, ablegen. Gilt auch für Freelancer.', { pflicht: 'datenschutz' }),
      T('vorsorge', 'tag1', 'Augenuntersuchung anbieten', 'Personal', 0, 'Outlook', 'angestellt', 'Ein Angebot reicht. Ob die Person hingeht, entscheidet sie selbst.', { pflicht: 'vorsorge' }),
      T('zeit', 'woche1', 'Zeiterfassung erklären', 'Team', 1, 'Time Tracking', 'intern', 'Beginn, Ende und Pausen werden erfasst. Am besten gleich am zweiten Tag zeigen.'),
      T('zuhause', 'woche1', 'Arbeitsplatz zuhause besprechen', 'Team', 3, 'Gespräch', 'zuhause', 'Tisch, Stuhl, Bildschirm, Licht: Die Einweisung gilt auch für zuhause.', { pflicht: 'arbeitsschutz' }),
      T('elstam', 'woche1', 'Für die Lohnsteuer anmelden', 'Lohn', 5, 'Kenjo', 'angestellt', 'Damit die erste Abrechnung mit der richtigen Steuerklasse läuft.', { pflicht: 'lohnsteuer' }),
      T('minijobAn', 'woche1', 'Bei der Minijob-Zentrale anmelden', 'Lohn', 7, 'Kenjo', 'minijob', 'Minijobs meldet die Lohnbuchhaltung bei der Minijob-Zentrale an, nicht bei der Krankenkasse.', { pflicht: 'svAnmeldung', frist: 'svAnmeldung' }),
      T('svAn', 'woche1', 'Bei der Krankenkasse anmelden', 'Lohn', 7, 'Kenjo', 'kasse', 'Die Meldung geht mit der ersten Abrechnung raus.', { pflicht: 'svAnmeldung', frist: 'svAnmeldung' }),
      T('schuelerBescheinigung', 'woche1', 'Bescheinigung und kurze Beurteilung für die Schule schreiben', 'Team', 9, 'Im Team', 'schueler', 'Die Schule bekommt am Ende eine Bescheinigung über den Zeitraum. Ein paar Sätze, was die Person gemacht hat, freuen alle.'),
      T('feedback7', 'woche1', 'Feedback nach der ersten Woche', 'Personal', 7, 'Gespräch', '', 'Was fehlt noch, was lief gut? Kleine Dinge lassen sich jetzt leicht beheben.'),
      T('feedback30', 'orient', 'Gespräch nach sechs Wochen', 'Personal', 42, 'Gespräch', '', 'Ein ausführliches Gespräch: Wie läuft die Einarbeitung, und wie war der Start?'),
      T('feedback90', 'orient', 'Gespräch nach zwölf Wochen', 'Personal', 84, 'Gespräch', '', 'Zwischenstand zu den Zielen aus dem Einarbeitungsplan.'),
      T('nachuntersuchung', 'integ', 'An die ärztliche Nachuntersuchung erinnern', 'Personal', 300, 'Outlook', 'jugendNach', 'Ein Jahr nach dem Start muss die Bescheinigung über die Nachuntersuchung vorliegen, solange die Person unter 18 ist. Nach 14 Monaten ohne Bescheinigung dürfen wir sie nicht weiter beschäftigen.', { pflicht: 'erstuntersuchung' }),
      T('probezeit', 'integ', 'Probezeitgespräch führen und Einschätzung an Personal geben', 'Team', -42, 'Gespräch', 'probezeit', 'Sechs Wochen vor dem Ende ist noch Zeit, über offene Punkte zu sprechen.', { ab: 'probezeit' }),
      T('probeEnt', 'integ', 'Entscheidung zur Probezeit treffen und mitteilen', 'Personal', -21, 'Kenjo', 'probezeit', 'In der Probezeit gilt eine Kündigungsfrist von zwei Wochen. Wer früh entscheidet, lässt beiden Seiten Zeit.', { ab: 'probezeit' })
    ],
    Austritt: [
      T('kuendigung', 'meldung', 'Kündigung auf Papier prüfen und Eingang bestätigen', 'Personal', 1, 'Kenjo', 'schrift', 'Nur das Papier mit Unterschrift zählt. Eine Mail reicht nicht.', { ab: 'meldung', pflicht: 'schriftform' }),
      T('eorInfo', 'meldung', 'Dienstleister informieren', 'Personal', 1, 'Outlook', 'eor', 'Arbeitgeber ist der Dienstleister. Er kündigt formal und kümmert sich um Lohn und Abmeldung.', { ab: 'meldung' }),
      T('arbeitsuchend', 'meldung', 'Auf die Meldung bei der Agentur für Arbeit hinweisen', 'Personal', 1, 'Outlook', 'agentur', 'Wer sich zu spät meldet, bekommt eine Woche kein Arbeitslosengeld. Ein Satz in der Bestätigung genügt.', { ab: 'meldung', pflicht: 'arbeitsuchend' }),
      T('kenjo', 'meldung', 'Austritt in Kenjo erfassen', 'Personal', 2, 'Kenjo', '', 'Damit Urlaub, Lohn und Dokumente zum richtigen Datum enden.', { ab: 'meldung' }),
      T('lohnInfo', 'meldung', 'Lohn und Buchhaltung Bescheid geben', 'Personal', 2, 'Outlook', 'angestellt', 'Die letzte Abrechnung und die Abmeldungen brauchen Vorlauf.', { ab: 'meldung' }),
      T('urlaub', 'meldung', 'Resturlaub und Überstunden klären', 'Personal', 5, 'Kenjo', 'angestellt', 'Wer das früh klärt, kann die Übergabe darum herum planen.', { ab: 'meldung', pflicht: 'urlaub' }),
      T('uebergabe', 'uebergabe', 'Übergabe der Aufgaben im Team klären', 'Team', -14, 'Im Team', '', 'Wer übernimmt was, und bis wann?'),
      T('wissen', 'uebergabe', 'Wissen aufschreiben: offene Aufgaben, Abläufe, Ansprechpartner', 'Team', -10, 'Im Team', '', 'Was nur im Kopf der Person steckt, ist nach dem letzten Tag weg.'),
      T('zeugnis', 'uebergabe', 'Zeugnis schreiben', 'Personal', -7, 'Kenjo', 'angestellt', 'Das Team liefert den Inhalt, du die fertige Fassung. Am besten liegt es vor dem Austrittsgespräch vor.', { pflicht: 'zeugnis' }),
      T('rueckgabeTermin', 'uebergabe', 'Termin für die Geräterückgabe vereinbaren', 'Personal', -7, 'Outlook', 'geraet', 'Im Büro abgeben oder Versandkarton schicken.'),
      T('gespraech', 'uebergabe', 'Austrittsgespräch führen', 'Personal', -5, 'Gespräch', '', 'Freiwillig, aber wertvoll: Warum geht die Person, und was können wir besser machen?'),
      T('mails', 'uebergabe', 'Kontakte umleiten und private Mails löschen lassen', 'Team', -3, 'Im Team', '', 'Kunden erfahren, wer künftig zuständig ist. Private Mails gehören nicht ins Postfach, das später andere lesen.'),
      T('abwesenheit', 'letzter', 'Abwesenheitsnotiz einrichten', 'IT', 0, 'Kontor', 'notiz', 'Wer danach schreibt, bekommt automatisch eine Antwort.'),
      T('rueckgabe', 'letzter', 'Geräte zurück', 'Hardware', 0, 'Geräte', 'geraet', 'Der Schritt wird grün, sobald du die Rückgabe unter „Geräte“ bestätigst.'),
      T('abschied', 'letzter', 'Verabschieden und fragen, ob wir in Kontakt bleiben dürfen', 'Team', 0, 'Im Team', '', 'Ein guter Abschied bleibt in Erinnerung. Manche kommen später zurück oder empfehlen uns weiter.'),
      T('sperren', 'nach', 'Konto sperren', 'IT', 1, 'Kontor', '', 'Ab dann kann sich die Person nicht mehr anmelden. Bei einer Befristung besonders wichtig: Wer danach weiterarbeitet, gilt als unbefristet angestellt.'),
      T('postfach', 'nach', 'Mails für das Team aufheben', 'IT', 1, 'Kontor', 'shared', 'Die IT macht daraus ein „freigegebenes Postfach“. Das passiert vor der Rückgabe der Lizenzen, sonst wären die Mails weg.'),
      T('zugaenge', 'nach', 'Zugänge einsammeln', 'IT', 1, 'Kontor', '', 'Die IT entzieht Passwörter und Sonderrechte für Programme.'),
      T('lizenzen', 'nach', 'Lizenzen zurückgeben', 'IT', 2, 'Kontor', '', 'Ab dann zahlen wir für dieses Konto nichts mehr.'),
      T('dateien', 'nach', 'Dateien übergeben', 'IT', 2, 'Kontor', '', 'Die Dateien aus OneDrive gehen an die gewählte Person.'),
      T('reset', 'nach', 'Gerät prüfen und zurücksetzen', 'Hardware', 7, 'Geräte', 'geraet', 'Daten löschen. Danach liegt das Gerät wieder im Lager.'),
      T('svAb', 'nach', 'Bei Krankenkasse und Finanzamt abmelden', 'Lohn', 14, 'Kenjo', 'angestellt', 'Die Meldung geht mit der letzten Abrechnung raus.', { pflicht: 'svAbmeldung', frist: 'svAbmeldung' }),
      T('papiere', 'nach', 'Arbeitspapiere versenden', 'Personal', 14, 'Kenjo', 'angestellt', 'Zeugnis, Urlaubsbescheinigung und Ausdruck der Lohnsteuerbescheinigung in einem Umschlag.', { pflicht: 'papiere' }),
      T('bescheinigung', 'nach', 'Arbeitsbescheinigung liefern, falls die Agentur für Arbeit fragt', 'Lohn', 14, 'Kenjo', 'agentur', 'Nur auf Anfrage und nur elektronisch. Kam keine Anfrage, hakt die Lohnbuchhaltung den Schritt ab.', { pflicht: 'arbeitsbescheinigung' }),
      T('loeschen', 'nach', 'Löschtermine für die Personalakte vormerken', 'Personal', 30, 'Kenjo', '', 'Lohnunterlagen bleiben sechs Jahre, der Rest der Akte üblicherweise drei. Danach wird gelöscht.', { pflicht: 'loeschen' }),
      T('postfachEnde', 'nach', 'Aufgehobenes Postfach schließen', 'IT', 90, 'Kontor', 'shared', 'Datenschutzbehörden sehen es kritisch, wenn andere das Postfach weiter lesen. Deshalb bleibt es höchstens drei Monate. Die Dauer legt die Personalabteilung fest.')
    ],
    Wechsel: [
      T('vertrag', 'vor', 'Änderung schriftlich festhalten', 'Personal', -14, 'Kenjo', '', 'Ein kurzer Zusatz zum Vertrag, von beiden unterschrieben. Reicht eine Anweisung, genügt eine Mitteilung.', { pflicht: 'aenderung', frist: 'aenderung' }),
      T('info', 'vor', 'Person und betroffene Teams informieren', 'Personal', -7, 'Outlook', '', 'Damit niemand vom Wechsel überrascht wird und die Übergabe geplant werden kann.'),
      T('lohn', 'vor', 'Lohn und Buchhaltung Bescheid geben', 'Personal', -7, 'Outlook', '', 'Nötig, wenn sich Unternehmen, Kostenstelle, Beschäftigungsart, Stunden oder Gehalt ändern.'),
      T('uebernahme', 'vor', 'Arbeitsvertrag für die Zeit nach der Ausbildung schließen', 'Personal', -14, 'Kenjo', 'xUebernahme', 'Arbeitet die Person nach der bestandenen Prüfung einfach weiter, gilt sie als unbefristet angestellt. Besser ist ein Vertrag, der vorher steht.', { pflicht: 'uebernahme' }),
      T('kammerEnde', 'vor', 'Ende der Ausbildung an die Kammer melden', 'Personal', -7, 'Outlook', 'xUebernahme', 'Die Ausbildung endet mit dem Bestehen der Abschlussprüfung, auch wenn im Vertrag ein späteres Datum steht.'),
      T('immaNeu', 'vor', 'Immatrikulationsbescheinigung anfordern', 'Personal', -7, 'Kenjo', 'xStudentNeu', 'Ohne Bescheinigung gilt die günstige Regel für Werkstudenten nicht.', { pflicht: 'imma' }),
      T('urlaubNeu', 'tag', 'Urlaubsanspruch neu ausrechnen und mitteilen', 'Personal', 0, 'Kenjo', 'xArbeitszeit', 'Ändern sich die Arbeitstage, rechnet man jeden Abschnitt des Jahres einzeln. Urlaub, der schon erworben ist, wird nicht gekürzt.', { pflicht: 'urlaub' }),
      T('zeitNeu', 'tag', 'Arbeitszeit im Time Tracking umstellen', 'Personal', 0, 'Time Tracking', 'xArbeitszeit', 'Damit Soll-Stunden und Arbeitstage ab dem Stichtag stimmen.'),
      T('lohnStunden', 'tag', 'Abrechnung anpassen: neue Stunden', 'Lohn', 0, 'Kenjo', 'xStunden', 'Mit den Stunden ändern sich Gehalt und Beiträge. Die Lohnbuchhaltung stellt die Abrechnung zum Stichtag um.'),
      T('lohnArt', 'tag', 'Abrechnung anpassen: neue Beschäftigungsart', 'Lohn', 0, 'Kenjo', 'xArt', 'Mit der Art ändern sich oft Beiträge und Meldungen, zum Beispiel beim Wechsel vom Werkstudenten in die Teilzeit.'),
      T('kasseUm', 'tag', 'Bei der Krankenkasse ummelden', 'Lohn', 7, 'Kenjo', 'xStudentEnde', 'Mit dem Ende des Werkstudentenstatus wird die Person voll versicherungspflichtig. Die Lohnbuchhaltung meldet um.', { pflicht: 'svAnmeldung' }),
      T('minijobUm', 'tag', 'Bei der Minijob-Zentrale an- oder abmelden', 'Lohn', 7, 'Kenjo', 'xMinijob', 'Beginnt oder endet ein Minijob, wechselt die Stelle, bei der die Person gemeldet ist.', { pflicht: 'svAnmeldung' }),
      T('attribute', 'tag', 'Angaben in Kontor ändern', 'IT', 0, 'Kontor', '', 'Die IT stellt Team, Position und Büro um. Erst dann ändert sich das Stammdatenblatt.'),
      T('gruppen', 'tag', 'Gruppen und Kanäle anpassen', 'IT', 0, 'Kontor', '', 'Die Person kommt in die neuen Teams-Kanäle und Verteiler und verlässt die alten.'),
      T('ausstattung', 'tag', 'Ausstattung prüfen', 'Hardware', 0, 'Geräte', '', 'Braucht die Person im neuen Team ein anderes Gerät oder Zubehör?'),
      T('unterweisung', 'tag', 'In die neuen Aufgaben einweisen', 'Team', 0, 'Im Team', '', 'Bei neuen Aufgaben oder einem neuen Arbeitsplatz gehört auch der Arbeitsschutz noch einmal dazu.', { pflicht: 'arbeitsschutz' }),
      T('lizenzen', 'nach', 'Lizenzen prüfen', 'IT', 1, 'Kontor', '', 'Braucht die Person im neuen Team andere Programme?'),
      T('nachfragen', 'nach', 'Nachfragen: Wie läuft es im neuen Team?', 'Personal', 30, 'Gespräch', '', 'Nach einem Monat zeigt sich, ob noch etwas fehlt.')
    ]
  };
};

/* Ausstattung je Team (Feedback 4). Feste Vorlage: Gerät, Zubehör, besondere Programme. Personal oder IT pflegen sie unter Checklisten. */
KP.AUSSTATTUNG = (function () {
  var V = function (geraet, zubehoer, software) { return { geraet: geraet, zubehoer: zubehoer, software: software || '' }; };
  var buero = ['Monitor', 'Maus und Tastatur', 'Headset'];
  return {
    'Development': V('Laptop Windows', ['Monitor', 'Headset', 'Maus und Tastatur'], 'Visual Studio, Docker Desktop'),
    'Development-Free': V('Laptop Windows', ['Headset'], 'Visual Studio'),
    'Sales': V('Laptop Windows', ['Headset', 'Handy'], 'Zugang zum CRM'),
    'Verwaltung': V('Laptop Windows', buero),
    'Marketing': V('MacBook', ['Monitor', 'Headset'], 'Adobe Creative Cloud'),
    'Testing': V('Laptop Windows', ['Monitor', 'Headset'], 'Testumgebung'),
    'Support': V('Laptop Windows', ['Headset', 'Monitor'], 'Ticketsystem'),
    'Consulting': V('Laptop Windows', ['Headset', 'Dockingstation'], 'Zugang zum CRM'),
    'UX / UI': V('MacBook', ['Monitor', 'Headset'], 'Figma'),
    'Billing / Backoffice': V('Laptop Windows', buero, 'Buchhaltungsprogramm'),
    'Controlling': V('Laptop Windows', buero, 'Buchhaltungsprogramm'),
    'Finance': V('Laptop Windows', buero, 'Buchhaltungsprogramm'),
    'Technical Documentation / Information Management': V('Laptop Windows', ['Monitor', 'Headset']),
    'Backoffice Georgien': V('Laptop Windows', buero),
    'Controlling Georgien': V('Laptop Windows', buero, 'Buchhaltungsprogramm'),
    'Marketing Georgien': V('MacBook', ['Monitor', 'Headset'], 'Adobe Creative Cloud'),
    'Sales Georgien': V('Laptop Windows', ['Headset', 'Handy'], 'Zugang zum CRM'),
    'Support Georgien': V('Laptop Windows', ['Headset', 'Monitor'], 'Ticketsystem'),
    'Testing Georgien': V('Laptop Windows', ['Monitor', 'Headset'], 'Testumgebung'),
    'UX/UI Georgien': V('MacBook', ['Monitor', 'Headset'], 'Figma'),
    'HR': V('Laptop Windows', buero, 'Zugang zu Kenjo'),
    'Legal': V('Laptop Windows', buero),
    'CEO': V('MacBook', ['Handy', 'Headset']),
    'Geschäftsführung': V('MacBook', ['Handy', 'Headset']),
    'Assistenz': V('Laptop Windows', buero),
    'Technical Services': V('Laptop Windows', ['Monitor', 'Dockingstation', 'Headset']),
    'Documentation Georgien': V('Laptop Windows', ['Monitor', 'Headset'])
  };
})();

/* Der Anfangsstand. „Beispieldaten zurücksetzen“ stellt genau das wieder her.
   Die Beispiele zeigen jede Phase einmal: vor dem ersten Tag, erste Woche, Orientierung, kurz vor Ende der Probezeit,
   Austritt in der Übergabe, Austritt in der Nachbereitung, Wechsel in der Vorbereitung. */
KP.beispieldaten = function () {
  var FB = function (o) { var w = KP.regeln.fragebogenLeer(); Object.keys(o).forEach(function (k) { w[k] = o[k]; }); return w; };
  var N = 'Nordlicht Software', L = KP.logik;
  var d = {
    version: 10,
    einstellungen: { vollzeit: 40, urlaub: 30 },
    /* Erfundene Werte. Die Steuer-IDs beginnen mit 0, das sind Testnummern. Die IBANs gehören zu keinem echten Konto. */
    fragebogen: {
      1: { gesendet: '2026-11-25', angefangen: true, eingereicht: '2026-11-30', werte: FB({ step: 6, vorname: 'Lena', nachname: 'Hoffmann', geburt: '1998-03-14', geburtsort: 'Musterstadt', geburtsland: 'Deutschland', geschlecht: 'w', staat: 'deutsch', strasse: 'Beispielweg 1', plz: '90762', ort: 'Fürth', privatMail: 'lena.hoffmann@beispiel.example', mobil: '+49 151 555 0101', notfallName: 'Petra Hoffmann', notfallTel: '+49 151 555 0191',
        steuerId: '01234567888', hauptjob: 'haupt', svNummer: '12140398H518', kassenart: 'gesetzlich', kasse: 'Beispiel-Krankenkasse', kinder: 0, weitere: 'nein', inhaber: 'Lena Hoffmann', iban: 'DE50100000000000000001', bic: 'MARKDEF1100', vorjob: 'ja', vorUrlaub: 0, vorBescheinigung: 'spaeter', erlaubnis: 'nein' }) },
      2: { gesendet: '2026-11-28', angefangen: true, werte: FB({ step: 3, vorname: 'Tim', nachname: 'Becker', geburt: '2003-07-23', geburtsort: 'Musterstadt', geburtsland: 'Deutschland', geschlecht: 'm', staat: 'deutsch', strasse: 'Beispielweg 2', plz: '23966', ort: 'Wismar', privatMail: 'tim.becker@beispiel.example', kassenart: 'gesetzlich', inhaber: 'Tim Becker', erlaubnis: 'offen' }) },
      12: { gesendet: '2026-10-27', angefangen: true, eingereicht: '2026-11-02', geprueft: '2026-11-04', werte: FB({ step: 6, vorname: 'Elif', nachname: 'Demir', geburt: '1995-09-09', geburtsort: 'Musterstadt', geburtsland: 'Deutschland', geschlecht: 'w', staat: 'deutsch', strasse: 'Beispielweg 12', plz: '90762', ort: 'Fürth', privatMail: 'elif.demir@beispiel.example', mobil: '+49 151 555 0112',
        steuerId: '09876543220', hauptjob: 'haupt', svNummer: '13090995D524', kassenart: 'gesetzlich', kasse: 'Beispiel-Krankenkasse', kinder: 1, schwerbehindert: 'nein', weitere: 'nein', inhaber: 'Elif Demir', iban: 'DE23100000000000000002', bic: 'MARKDEF1100', vorjob: 'ja', vorUrlaub: 22, vorBescheinigung: 'da', erlaubnis: 'ja' }) }
    },
    mailVorlage: KP.MAIL_VORLAGE,
    naechste: { p: 400, v: 30, g: 1000 },
    /* Stellen und Bewerbungen. Alle Namen sind erfunden. Die Bewerbungen kämen in Kontor aus Kenjo. */
    stellen: [
      { id: 1, titel: 'Support-Spezialist (m/w/d)', unternehmen: N, team: 'Support', modell: 'Hybrid', buero: 'Fürth', chef: 13, art: 'vollzeit', stunden: 40, start: '2027-03-01', plaetze: 1, schluss: '2026-12-11', status: 'ausgeschrieben', angelegt: '2026-11-02', ausgeschrieben: '2026-11-03',
        text: 'Du hilfst Kundinnen und Kunden, die unsere Lösungen für Microsoft Teams nutzen, am Telefon, per Mail und im Chat. Knifflige Fälle klärst du mit der Entwicklung.\n\nDas bringst du mit: Erfahrung im Support von Software, Geduld und klare Worte, sehr gute Deutsch- und gute Englischkenntnisse.\n\nDas bieten wir: ein festes Team in Fürth, zwei Tage Homeoffice in der Woche und eine gründliche Einarbeitung.' },
      { id: 2, titel: 'Werkstudent Marketing (m/w/d)', unternehmen: 'Pixelwerk', team: 'Marketing', modell: 'Hybrid', buero: 'Fürth', chef: 6, art: 'werkstudent', stunden: 20, start: '2027-01-15', plaetze: 1, schluss: '2026-11-20', status: 'auswahl', angelegt: '2026-10-20', ausgeschrieben: '2026-10-21',
        text: 'Du hilfst bei Texten für unsere Website, bei Beiträgen für LinkedIn und bei der Planung von Webinaren.\n\nDas bringst du mit: ein Studium in Marketing, Medien oder etwas Ähnlichem, Freude am Schreiben und 20 Stunden pro Woche neben dem Studium.' }
    ],
    bewerbungen: [
      { id: 1, sid: 1, vorname: 'Jana', nachname: 'Petersen', mail: 'jana.petersen@beispiel.example', eingang: '2026-11-12', stufe: 'gespraech', kenjo: 'BW-2026-0412',
        termine: [{ datum: '2026-12-03', zeit: '10:00', art: 'Gespräch' }],
        urteile: [{ von: 'Teamleitung', pid: 13, urteil: 'passt', grund: 'Fünf Jahre Support im Mittelstand, kennt Microsoft 365 aus Kundensicht.', am: '2026-11-20' }, { von: 'Personal', pid: 0, urteil: 'passt', grund: 'Die Gehaltsvorstellung passt zur Stelle, Start im März ist möglich.', am: '2026-11-21' }],
        kommentare: [{ name: 'Carla Vogt', von: 'Teamleitung', text: 'Im Gespräch bitte einen schwierigen Kundenfall durchspielen.', am: '2026-11-20' }] },
      { id: 2, sid: 1, vorname: 'Malte', nachname: 'Iversen', mail: 'malte.iversen@beispiel.example', eingang: '2026-11-08', stufe: 'gespraech2', kenjo: 'BW-2026-0398',
        termine: [{ datum: '2026-11-26', zeit: '14:00', art: 'Gespräch' }, { datum: '2026-12-04', zeit: '11:30', art: 'Zweites Gespräch' }],
        urteile: [{ von: 'Teamleitung', pid: 13, urteil: 'passt', grund: 'Sehr gutes erstes Gespräch, hat schon ein kleines Support-Team geführt.', am: '2026-11-26' }, { von: 'Personal', pid: 0, urteil: 'unsicher', grund: 'Möchte nur an einem Tag ins Büro, die Stelle sieht drei vor.', am: '2026-11-27' }] },
      { id: 3, sid: 1, vorname: 'Selin', nachname: 'Aksoy', mail: 'selin.aksoy@beispiel.example', eingang: '2026-11-18', stufe: 'gespraech', kenjo: 'BW-2026-0431',
        termine: [{ datum: '2026-12-08', zeit: '09:30', art: 'Gespräch' }],
        urteile: [{ von: 'Teamleitung', pid: 13, urteil: 'unsicher', grund: 'Wenig Erfahrung mit Technik, dafür sehr freundlich und geduldig am Telefon.', am: '2026-11-24' }] },
      { id: 4, sid: 1, vorname: 'Tobias', nachname: 'Brandt', mail: 'tobias.brandt@beispiel.example', eingang: '2026-11-25', stufe: 'ansehen', kenjo: 'BW-2026-0447' },
      { id: 5, sid: 1, vorname: 'Lea', nachname: 'Sommerfeld', mail: 'lea.sommerfeld@beispiel.example', eingang: '2026-11-23', stufe: 'ansehen', kenjo: 'BW-2026-0440',
        urteile: [{ von: 'Personal', pid: 0, urteil: 'passt', grund: 'Lebenslauf passt gut, drei Jahre Support für eine Buchhaltungssoftware.', am: '2026-11-28' }] },
      { id: 6, sid: 1, vorname: 'Kerem', nachname: 'Ateş', mail: 'kerem.ates@beispiel.example', eingang: '2026-11-30', stufe: 'eingegangen', kenjo: 'BW-2026-0458' },
      { id: 7, sid: 1, vorname: 'Hanna', nachname: 'Kessler', mail: 'hanna.kessler@beispiel.example', eingang: '2026-12-01', stufe: 'eingegangen', kenjo: 'BW-2026-0461' },
      { id: 8, sid: 1, vorname: 'Finn', nachname: 'Larsen', mail: 'finn.larsen@beispiel.example', eingang: '2026-12-02', stufe: 'eingegangen', kenjo: 'BW-2026-0463' },
      { id: 9, sid: 1, vorname: 'Mia', nachname: 'Schuster', mail: 'mia.schuster@beispiel.example', eingang: '2026-11-10', stufe: 'absage', absageAm: '2026-11-24', kenjo: 'BW-2026-0405',
        urteile: [{ von: 'Personal', pid: 0, urteil: 'passtNicht', grund: 'Sucht eine Stelle im Einkauf, nicht im Support.', am: '2026-11-17' }] },
      { id: 10, sid: 1, vorname: 'Paul', nachname: 'Grünberg', mail: 'paul.gruenberg@beispiel.example', eingang: '2026-11-14', stufe: 'absage', absageAm: '2026-11-28', talentpool: true, kenjo: 'BW-2026-0419',
        urteile: [{ von: 'Teamleitung', pid: 13, urteil: 'unsicher', grund: 'Guter Eindruck, aber noch ohne Erfahrung im Support von Software.', am: '2026-11-25' }] },
      { id: 11, sid: 2, vorname: 'Clara', nachname: 'Weiß', mail: 'clara.weiss@beispiel.example', eingang: '2026-11-02', stufe: 'gespraech2', kenjo: 'BW-2026-0377',
        termine: [{ datum: '2026-11-27', zeit: '10:00', art: 'Gespräch' }, { datum: '2026-12-03', zeit: '15:00', art: 'Zweites Gespräch' }],
        urteile: [{ von: 'Personal', pid: 0, urteil: 'passt', grund: 'Schreibt sehr klar, Arbeitsproben passen zu unseren Themen.', am: '2026-11-27' }] },
      { id: 12, sid: 2, vorname: 'Niklas', nachname: 'Albrecht', mail: 'niklas.albrecht@beispiel.example', eingang: '2026-11-06', stufe: 'gespraech', kenjo: 'BW-2026-0388',
        termine: [{ datum: '2026-11-30', zeit: '13:00', art: 'Gespräch' }],
        urteile: [{ von: 'Personal', pid: 0, urteil: 'unsicher', grund: 'Kann erst ab Februar, die Stelle soll im Januar starten.', am: '2026-11-30' }] },
      { id: 13, sid: 2, vorname: 'Ella', nachname: 'Brenner', mail: 'ella.brenner@beispiel.example', eingang: '2026-11-19', stufe: 'ansehen', kenjo: 'BW-2026-0428' },
      { id: 14, sid: 2, vorname: 'Lukas', nachname: 'Henning', mail: 'lukas.henning@beispiel.example', eingang: '2026-11-04', stufe: 'absage', absageAm: '2026-11-25', kenjo: 'BW-2026-0381',
        urteile: [{ von: 'Personal', pid: 0, urteil: 'passtNicht', grund: 'Studiert nicht mehr, Werkstudent ist deshalb nicht möglich.', am: '2026-11-20' }] }
    ],
    erinnert: {},
    vorlagen: KP.vorlagenStandard(),
    anfragen: [],
    personen: [
      { id: 1, vorname: 'Lena', nachname: 'Hoffmann', typ: 'Mitarbeiter', unternehmen: N, team: 'Sales', position: 'Account Executive', chef: 7, land: 'Germany', modell: 'Hybrid', buero: 'Fürth', eintritt: '2027-01-05', probezeit: 6, stunden: 40, mobil: '+49 151 555 0101', privatMail: 'lena.hoffmann@beispiel.example', geburt: '1998-03-14' },
      { id: 2, vorname: 'Tim', nachname: 'Becker', typ: 'Werkstudent', unternehmen: N, team: 'Development', position: 'Werkstudent Entwicklung', chef: 8, land: 'Germany', modell: 'Homeoffice', buero: 'Fürth', eintritt: '2026-12-28', befristetBis: '2027-09-30', probezeit: 3, stunden: 16, tageZahl: 2, verteilung: 'fest', tage: [2, 4], planBis: '2027-03-27', immaBis: '', mobil: '+49 151 555 0102', privatMail: 'tim.becker@beispiel.example' },
      { id: 3, vorname: 'Sara', nachname: 'Yilmaz', typ: 'Mitarbeiter', unternehmen: 'Pixelwerk', team: 'Marketing', position: 'Marketing Managerin', chef: 6, land: 'Germany', modell: 'Office', buero: 'Fürth', eintritt: '2023-04-01', probezeit: 0, stunden: 40, austritt: '2026-12-31', mobil: '+49 151 555 0103' },
      { id: 4, vorname: 'Jonas', nachname: 'Weber', typ: 'Mitarbeiter', unternehmen: N, team: 'Support', position: 'Support Engineer', chef: 13, land: 'Germany', modell: 'Hybrid', buero: 'Fürth', eintritt: '2024-09-01', probezeit: 0, stunden: 40, mobil: '+49 151 555 0104' },
      { id: 5, vorname: 'Paul', nachname: 'Neumann', typ: 'Mitarbeiter', unternehmen: N, team: 'Consulting', position: 'Teamleitung Consulting', chef: 0, land: 'Germany', modell: 'Office', buero: 'Fürth', eintritt: '2021-02-01', probezeit: 0, stunden: 40 },
      { id: 6, vorname: 'Anna', nachname: 'Richter', typ: 'Mitarbeiter', unternehmen: 'Pixelwerk', team: 'Marketing', position: 'Teamleitung Marketing', chef: 0, land: 'Germany', modell: 'Hybrid', buero: 'Fürth', eintritt: '2020-06-01', probezeit: 0, stunden: 40 },
      { id: 7, vorname: 'Markus', nachname: 'Lehmann', typ: 'Mitarbeiter', unternehmen: N, team: 'Sales', position: 'Teamleitung Sales', chef: 0, land: 'Germany', modell: 'Office', buero: 'Fürth', eintritt: '2019-10-01', probezeit: 0, stunden: 40 },
      { id: 8, vorname: 'Julia', nachname: 'Fuchs', typ: 'Mitarbeiter', unternehmen: N, team: 'Development', position: 'Teamleitung Development', chef: 0, land: 'Germany', modell: 'Hybrid', buero: 'Wismar', eintritt: '2020-01-15', probezeit: 0, stunden: 40 },
      { id: 9, vorname: 'Mia', nachname: 'Schuster', typ: 'Werkstudent', unternehmen: N, team: 'Development', position: 'Werkstudentin Entwicklung', chef: 8, land: 'Germany', modell: 'Hybrid', buero: 'Wismar', eintritt: '2025-10-01', probezeit: 0, stunden: 20, tageZahl: 3, verteilung: 'fest', tage: [1, 2, 3], planBis: '2026-12-15', immaBis: '2027-03-31' },
      { id: 10, vorname: 'Noah', nachname: 'Klein', typ: 'Werkstudent', unternehmen: N, team: 'Testing', position: 'Werkstudent Testing', chef: 8, land: 'Germany', modell: 'Homeoffice', buero: 'Fürth', eintritt: '2026-03-01', probezeit: 0, stunden: 12, tageZahl: 2, verteilung: 'frei', planBis: '2027-02-28', immaBis: '2026-09-30' },
      { id: 11, vorname: 'Lukas', nachname: 'Brandt', typ: 'Mitarbeiter', unternehmen: N, team: 'Development', position: 'Developer', chef: 8, land: 'Germany', modell: 'Hybrid', buero: 'Wismar', eintritt: '2022-05-01', probezeit: 0, stunden: 40 },
      { id: 12, vorname: 'Elif', nachname: 'Demir', typ: 'Mitarbeiter', unternehmen: N, team: 'Support', position: 'Support Engineer', chef: 13, land: 'Germany', modell: 'Hybrid', buero: 'Fürth', eintritt: '2026-11-30', probezeit: 6, stunden: 40, mobil: '+49 151 555 0112', privatMail: 'elif.demir@beispiel.example', geburt: '1995-09-09' },
      { id: 13, vorname: 'Carla', nachname: 'Vogt', typ: 'Mitarbeiter', unternehmen: N, team: 'Support', position: 'Teamleitung Support', chef: 0, land: 'Germany', modell: 'Hybrid', buero: 'Fürth', eintritt: '2021-08-01', probezeit: 0, stunden: 40 },
      { id: 14, vorname: 'Nino', nachname: 'Beridze', typ: 'EOR', unternehmen: 'Nordlicht Software Georgia', team: 'Support Georgien', position: 'Support Agent', chef: 13, land: 'Georgia nonEU', modell: 'Office', buero: 'Tbilisi', eintritt: '2025-02-01', probezeit: 0, stunden: 40 },
      { id: 15, vorname: 'David', nachname: 'Krüger', typ: 'Mitarbeiter', unternehmen: N, team: 'Consulting', position: 'Consultant', chef: 5, land: 'Germany', modell: 'Hybrid', buero: 'Fürth', eintritt: '2026-06-22', probezeit: 6, stunden: 40 },
      { id: 16, vorname: 'Hannah', nachname: 'Scholz', typ: 'Mitarbeiter', unternehmen: 'Pixelwerk', team: 'Marketing', position: 'Content Managerin', chef: 6, land: 'Germany', modell: 'Hybrid', buero: 'Fürth', eintritt: '2026-10-05', probezeit: 6, stunden: 32, tageZahl: 4, verteilung: 'fest', tage: [1, 2, 3, 4] },
      { id: 17, vorname: 'Oliver', nachname: 'Sommer', typ: 'Mitarbeiter', unternehmen: N, team: 'Development', position: 'Developer', chef: 8, land: 'Germany', modell: 'Hybrid', buero: 'Wismar', eintritt: '2022-03-01', probezeit: 0, stunden: 40, austritt: '2026-11-27' },
      /* Drei vertrauliche Vorgänge (Feedback 12): ein Austritt, den noch niemand kennt, ein Austritt, bei dem die IT bald etwas tun muss, und der Eintritt einer Führungskraft vor der Unterschrift. */
      { id: 18, vorname: 'Stefan', nachname: 'Roth', typ: 'Mitarbeiter', unternehmen: N, team: 'Support', position: 'Support Engineer', chef: 13, land: 'Germany', modell: 'Hybrid', buero: 'Fürth', eintritt: '2022-04-01', probezeit: 0, stunden: 40, austritt: '2027-03-31' },
      { id: 19, vorname: 'Martin', nachname: 'Seifert', typ: 'Mitarbeiter', unternehmen: N, team: 'Development', position: 'Developer', chef: 8, land: 'Germany', modell: 'Hybrid', buero: 'Wismar', eintritt: '2021-09-01', probezeit: 0, stunden: 40, austritt: '2026-12-08' },
      { id: 20, vorname: 'Ulrike', nachname: 'Brandes', typ: 'Mitarbeiter', unternehmen: N, team: 'Finance', position: 'Leitung Finance', chef: 0, land: 'Germany', modell: 'Office', buero: 'Fürth', eintritt: '2027-04-01', probezeit: 6, stunden: 40 }
    ],
    vorgaenge: [
      { id: 1, art: 'Eintritt', pid: 1, datum: '2027-01-05',
        d: { geraet: 'Laptop Windows', zubehoer: ['Monitor', 'Headset'], buddy: 7, startZeit: '09:00', erlaubnis: 'nein', ausstattung: { buero: 'Fürth', vorhanden: ['Laptop Windows', 'Monitor'], bestellen: ['Headset'] } },
        done: { vertrag: '2026-11-24', dsInfo: '2026-11-25', unterlagen: '2026-11-25' },
        verlauf: [['2026-11-18', 'Eintritt angelegt', 'Personal'], ['2026-11-24', 'Erledigt: Vertrag erstellen und zur Unterschrift senden', 'Personal'], ['2026-11-25', 'Fragebogen gesendet', 'Personal'], ['2026-11-30', 'Fragebogen ausgefüllt', 'Neue Person']] },
      { id: 2, art: 'Eintritt', pid: 2, datum: '2026-12-28',
        d: { geraet: 'MacBook', zubehoer: ['Headset'], buddy: 11, startZeit: '09:30', erlaubnis: 'offen', ausstattung: { buero: 'Fürth', vorhanden: [], bestellen: ['MacBook', 'Headset'] } },
        done: { bestellen: '2026-11-30', dsInfo: '2026-11-28', unterlagen: '2026-11-28' },
        verlauf: [['2026-11-27', 'Eintritt angelegt', 'Personal'], ['2026-11-28', 'Fragebogen gesendet', 'Personal'], ['2026-11-30', 'Erledigt: Gerät bestellen', 'Hardware']] },
      { id: 3, art: 'Austritt', pid: 3, datum: '2026-12-31', gemeldet: '2026-11-20',
        d: { postfach: 'shared', zugriff: 6, dateien: 6, notiz: true, austrittArt: 'Kündigung', geraete: true, rueckgabe: 'Büro' },
        vertraulich: { bekannt: '2026-11-23', geplant: '', teamleitung: true, admin: false, freigabe: { name: 'Katrin Albers', am: '2026-11-23' } },
        done: {}, verlauf: [['2026-11-20', 'Austritt gemeldet, noch vertraulich', 'Personal'], ['2026-11-23', 'Als bekannt markiert von Katrin Albers', 'Personal']] },
      { id: 4, art: 'Wechsel', pid: 4, datum: '2026-12-16',
        d: { aenderungen: [['Team', 'Support', 'Consulting'], ['Position', 'Support Engineer', 'Junior Consultant'], ['Vorgesetzte Person', 'Carla Vogt', 'Paul Neumann']],
             alt: { team: 'Support', position: 'Support Engineer', chef: 13 }, neu: { team: 'Consulting', position: 'Junior Consultant', chef: 5 } },
        done: {},
        verlauf: [['2026-11-25', 'Wechsel gemeldet: Team Support → Consulting', 'Personal']] },
      { id: 5, art: 'Eintritt', pid: 12, datum: '2026-11-30',
        d: { geraet: 'Laptop Windows', zubehoer: ['Monitor', 'Headset', 'Maus und Tastatur'], buddy: 4, startZeit: '09:00', erlaubnis: 'ja' },
        done: { dsInfo: '2026-10-27', unterlagen: '2026-10-27', fbPruefen: '2026-11-04' }, verlauf: [['2026-10-26', 'Eintritt angelegt', 'Personal'], ['2026-10-27', 'Fragebogen gesendet', 'Personal'], ['2026-11-02', 'Fragebogen ausgefüllt', 'Neue Person'], ['2026-11-04', 'Fragebogen geprüft und freigegeben', 'Personal']] },
      { id: 6, art: 'Wechsel', pid: 11, datum: '2026-11-01',
        d: { aenderungen: [['Arbeitsmodell', 'Homeoffice', 'Hybrid'], ['Zuständiges Büro', 'Deutschland, Fürth', 'Deutschland, Wismar']],
             alt: { modell: 'Homeoffice', buero: 'Fürth' }, neu: { modell: 'Hybrid', buero: 'Wismar' }, angewendet: true },
        done: {}, verlauf: [['2026-10-12', 'Wechsel gemeldet: Arbeitsmodell Homeoffice → Hybrid', 'Personal']] },
      { id: 7, art: 'Eintritt', pid: 15, datum: '2026-06-22',
        d: { geraet: 'Laptop Windows', zubehoer: ['Monitor', 'Headset'], buddy: 5, startZeit: '09:00', erlaubnis: 'nein' },
        done: {}, verlauf: [['2026-05-18', 'Eintritt angelegt', 'Personal']] },
      { id: 8, art: 'Eintritt', pid: 16, datum: '2026-10-05',
        d: { geraet: 'MacBook', zubehoer: ['Monitor'], buddy: 6, startZeit: '09:00', erlaubnis: 'nein' },
        done: {}, verlauf: [['2026-09-01', 'Eintritt angelegt', 'Personal']] },
      { id: 9, art: 'Austritt', pid: 17, datum: '2026-11-27', gemeldet: '2026-10-20',
        d: { postfach: 'shared', zugriff: 8, dateien: 8, notiz: true, austrittArt: 'Kündigung', geraete: true, rueckgabe: 'Büro' },
        done: {}, verlauf: [['2026-10-20', 'Austritt gemeldet', 'Personal']] },
      { id: 10, art: 'Austritt', pid: 18, datum: '2027-03-31', gemeldet: '2026-11-30',
        d: { postfach: 'shared', zugriff: 13, dateien: 13, notiz: true, austrittArt: 'Kündigung', geraete: true, rueckgabe: 'Büro' },
        vertraulich: { bekannt: '', geplant: '2026-12-15', teamleitung: false, admin: false, freigabe: null },
        done: {}, verlauf: [['2026-11-30', 'Austritt gemeldet, noch vertraulich', 'Personal']] },
      { id: 11, art: 'Austritt', pid: 19, datum: '2026-12-08', gemeldet: '2026-11-26',
        d: { postfach: 'shared', zugriff: 8, dateien: 8, notiz: true, austrittArt: 'Aufhebungsvertrag', geraete: true, rueckgabe: 'Büro' },
        vertraulich: { bekannt: '', geplant: '2026-12-07', teamleitung: true, admin: false, freigabe: null },
        done: {}, verlauf: [['2026-11-26', 'Austritt gemeldet, noch vertraulich', 'Personal'], ['2026-11-26', 'Teamleitung eingeweiht', 'Personal']] },
      { id: 12, art: 'Eintritt', pid: 20, datum: '2027-04-01',
        d: { geraet: 'Laptop Windows', zubehoer: ['Monitor'], buddy: 0, startZeit: '09:00', erlaubnis: 'nein', ausstattung: { buero: 'Fürth', vorhanden: ['Laptop Windows', 'Monitor'], bestellen: [] } },
        vertraulich: { bekannt: '', geplant: '', teamleitung: false, admin: false, freigabe: null },
        done: {}, verlauf: [['2026-12-01', 'Eintritt angelegt, vertraulich bis zur Unterschrift', 'Personal']] }
    ],
    geraete: [
      { id: 'g1', art: 'Laptop', modell: 'ThinkPad T14', sn: 'BSP-T14-0193', pid: 1, status: 'Reserviert', buero: 'Fürth' },
      { id: 'g2', art: 'Laptop', modell: 'MacBook Air 13', sn: 'BSP-MBA-7741', pid: 2, status: 'Bestellt', buero: 'Fürth' },
      { id: 'g3', art: 'Laptop', modell: 'ThinkPad T14', sn: 'BSP-T14-0102', pid: 3, status: 'Rückgabe offen', buero: 'Fürth' },
      { id: 'g4', art: 'Monitor', modell: 'Dell P2723', sn: 'BSP-MON-5520', pid: 0, status: 'Frei', buero: 'Fürth' },
      { id: 'g5', art: 'Headset', modell: 'Jabra Evolve2 65', sn: 'BSP-HS-3308', pid: 4, status: 'Ausgegeben', buero: 'Fürth' },
      { id: 'g6', art: 'Laptop', modell: 'ThinkPad T14', sn: 'BSP-T14-0207', pid: 12, status: 'Ausgegeben', buero: 'Fürth' },
      { id: 'g7', art: 'Dockingstation', modell: 'Lenovo USB-C Dock', sn: 'BSP-DCK-1142', pid: 0, status: 'Frei', buero: 'Fürth' },
      { id: 'g8', art: 'Laptop', modell: 'ThinkPad X1', sn: 'BSP-X1-0088', pid: 5, status: 'Ausgegeben', buero: 'Fürth' },
      { id: 'g9', art: 'Laptop', modell: 'ThinkPad T14', sn: 'BSP-T14-0155', pid: 4, status: 'Ausgegeben', buero: 'Fürth' },
      { id: 'g10', art: 'Laptop', modell: 'MacBook Pro 14', sn: 'BSP-MBP-2210', pid: 8, status: 'Ausgegeben', buero: 'Wismar' },
      { id: 'g11', art: 'Handy', modell: 'iPhone 15', sn: 'BSP-IPH-4471', pid: 7, status: 'Ausgegeben', buero: 'Fürth' },
      { id: 'g12', art: 'Laptop', modell: 'ThinkPad T14', sn: 'BSP-T14-0231', pid: 0, status: 'Frei', buero: 'Fürth' },
      { id: 'g13', art: 'Laptop', modell: 'ThinkPad T14', sn: 'BSP-T14-0164', pid: 15, status: 'Ausgegeben', buero: 'Fürth' },
      { id: 'g14', art: 'Laptop', modell: 'MacBook Air 13', sn: 'BSP-MBA-7802', pid: 16, status: 'Ausgegeben', buero: 'Fürth' },
      { id: 'g15', art: 'Laptop', modell: 'ThinkPad T14', sn: 'BSP-T14-0119', pid: 0, status: 'Frei', buero: 'Tbilisi' },
      { id: 'g16', art: 'Monitor', modell: 'Dell P2723', sn: 'BSP-MON-5531', pid: 1, status: 'Reserviert', buero: 'Fürth' },
      { id: 'g17', art: 'Headset', modell: 'Jabra Evolve2 65', sn: 'wird vergeben', pid: 1, status: 'Zu bestellen', buero: 'Fürth' },
      { id: 'g18', art: 'Headset', modell: 'Jabra Evolve2 65', sn: 'wird vergeben', pid: 2, status: 'Zu bestellen', buero: 'Fürth' },
      { id: 'g19', art: 'Laptop', modell: 'ThinkPad T14', sn: 'BSP-T14-0240', pid: 0, status: 'Frei', buero: 'Fürth' },
      { id: 'g20', art: 'Monitor', modell: 'Dell P2723', sn: 'BSP-MON-5544', pid: 0, status: 'Frei', buero: 'Fürth' },
      { id: 'g21', art: 'Maus und Tastatur', modell: 'Logitech MK295', sn: 'BSP-MT-0011', pid: 0, status: 'Frei', buero: 'Fürth' },
      { id: 'g22', art: 'Maus und Tastatur', modell: 'Logitech MK295', sn: 'BSP-MT-0012', pid: 0, status: 'Frei', buero: 'Fürth' },
      { id: 'g23', art: 'Monitor', modell: 'Dell P2723', sn: 'BSP-MON-5601', pid: 0, status: 'Frei', buero: 'Wismar' },
      { id: 'g24', art: 'Monitor', modell: 'Dell P2723', sn: 'BSP-MON-5602', pid: 0, status: 'Frei', buero: 'Wismar' },
      { id: 'g25', art: 'Maus und Tastatur', modell: 'Logitech MK295', sn: 'BSP-MT-0021', pid: 0, status: 'Frei', buero: 'Wismar' },
      { id: 'g26', art: 'Headset', modell: 'Jabra Evolve2 65', sn: 'BSP-HS-3401', pid: 0, status: 'Frei', buero: 'Paphos' },
      { id: 'g27', art: 'Headset', modell: 'Jabra Evolve2 65', sn: 'BSP-HS-3402', pid: 0, status: 'Frei', buero: 'Paphos' },
      { id: 'g28', art: 'Laptop', modell: 'ThinkPad T14', sn: 'BSP-T14-0251', pid: 0, status: 'Frei', buero: 'Paphos' },
      { id: 'g29', art: 'Monitor', modell: 'Dell P2723', sn: 'BSP-MON-5701', pid: 0, status: 'Frei', buero: 'Paphos' },
      { id: 'g30', art: 'Laptop', modell: 'ThinkPad T14', sn: 'BSP-T14-0262', pid: 0, status: 'Frei', buero: 'Tbilisi' },
      { id: 'g31', art: 'Headset', modell: 'Jabra Evolve2 65', sn: 'BSP-HS-3501', pid: 0, status: 'Frei', buero: 'Tbilisi' },
      { id: 'g32', art: 'Laptop', modell: 'ThinkPad T14', sn: 'BSP-T14-0177', pid: 18, status: 'Ausgegeben', buero: 'Fürth' },
      { id: 'g33', art: 'Laptop', modell: 'ThinkPad T14', sn: 'BSP-T14-0181', pid: 19, status: 'Rückgabe offen', buero: 'Wismar' },
      { id: 'g34', art: 'Laptop', modell: 'ThinkPad X1', sn: 'BSP-X1-0094', pid: 20, status: 'Reserviert', buero: 'Fürth' },
      { id: 'g35', art: 'Monitor', modell: 'Dell P2723', sn: 'BSP-MON-5560', pid: 20, status: 'Reserviert', buero: 'Fürth' }
    ]
  };
  /* Rund 100 weitere erfundene Personen mit ihren Geräten, damit die Geräteseite zeigt, wie sie mit vielen Einträgen arbeitet (Feedback 15).
     Alle sind schon lange da und haben keinen laufenden Vorgang. Pixelwerk bleibt klein, damit der Admin-Filter sichtbar ist. */
  (function () {
    var vor = ['Amelie', 'Bastian', 'Clara', 'Dominik', 'Emma', 'Finn', 'Greta', 'Henrik', 'Ida', 'Jannik', 'Klara', 'Leon', 'Marie', 'Nils', 'Olivia', 'Philipp', 'Rosa', 'Simon', 'Theresa', 'Valentin', 'Wiebke', 'Yannick', 'Zoe', 'Anton', 'Lotta', 'Malte', 'Pia', 'Ruben', 'Sophie', 'Tilda'];
    var nach = ['Albrecht', 'Bauer', 'Dietrich', 'Engel', 'Frank', 'Graf', 'Haas', 'Jansen', 'Kaiser', 'Lang', 'Marx', 'Nowak', 'Otto', 'Pohl', 'Ritter', 'Seidel', 'Thiel', 'Ulrich', 'Voigt', 'Winter', 'Ziegler', 'Arnold', 'Busch', 'Dörr', 'Ebert', 'Fiedler', 'Götz', 'Hesse', 'Jung', 'Kuhn', 'Lindner', 'Martens', 'Peters'];
    var georgisch = [['Ana', 'Kapanadze'], ['Giorgi', 'Lomidze'], ['Mariam', 'Tsiklauri'], ['Levan', 'Gelashvili'], ['Salome', 'Chikovani'], ['Davit', 'Abashidze'], ['Tamar', 'Kvaratskhelia'], ['Irakli', 'Dolidze'], ['Nana', 'Javakhishvili'], ['Luka', 'Mchedlishvili'], ['Keti', 'Bakradze'], ['Sandro', 'Japaridze']];
    var zyprisch = [['Eleni', 'Christodoulou'], ['Andreas', 'Georgiou'], ['Maria', 'Ioannou'], ['Nikos', 'Papadopoulos'], ['Sofia', 'Charalambous'], ['Costas', 'Constantinou'], ['Elena', 'Demetriou'], ['Marios', 'Kyriakou']];
    var firmen = ['Nordlicht Software', 'Nordlicht Software', 'Nordlicht Software', 'Gipfel 365', 'KI365', 'Talk365', 'WolkenBären', 'DatenLotsen'];
    var teams = [['Development', 'Developer'], ['Sales', 'Account Executive'], ['Support', 'Support Agent'], ['Consulting', 'Consultant'], ['Marketing', 'Marketing Managerin'], ['Testing', 'Tester'], ['UX / UI', 'Designer'], ['Finance', 'Buchhaltung'], ['Verwaltung', 'Sachbearbeitung']];
    var chefs = { Development: 8, Sales: 7, Support: 13 };
    var schon = {}; d.personen.forEach(function (p) { schon[p.vorname + ' ' + p.nachname] = true; });
    var id = 101, gnr = 500, sn = 5000;
    function geraet(art, modell, code, p, status) { d.geraete.push({ id: 'g' + (gnr++), art: art, modell: modell, sn: 'BSP-' + code + '-' + (sn++), pid: p.id, status: status || 'Ausgegeben', buero: p.buero }); }
    function neu(vn, nn, u, team, pos, land, modell, buero, i) {
      var p = { id: id++, vorname: vn, nachname: nn, typ: u === 'Nordlicht Software Georgia' ? 'EOR' : 'Mitarbeiter', unternehmen: u, team: team, position: pos, chef: u === 'Nordlicht Software' ? (chefs[team] || 0) : 0,
        land: land, modell: modell, buero: buero, eintritt: (2018 + i % 8) + '-' + ('0' + (1 + (i * 5) % 12)).slice(-2) + '-01', probezeit: 0, stunden: 40 };
      d.personen.push(p); schon[vn + ' ' + nn] = true;
      var vorl = KP.AUSSTATTUNG[team] || {};
      if (vorl.geraet === 'MacBook') geraet('Laptop', 'MacBook Air 13', 'MBA', p); else geraet('Laptop', i % 4 ? 'ThinkPad T14' : 'ThinkPad X1', i % 4 ? 'T14' : 'X1', p);
      (vorl.zubehoer || []).forEach(function (z, k) { if ((i + k) % 3 === 0) geraet(z, KP.logik.standardModell(z), { Monitor: 'MON', Headset: 'HS', Dockingstation: 'DCK', 'Maus und Tastatur': 'MT', Handy: 'IPH' }[z] || 'X', p); });
    }
    for (var i = 0, n = 0; n < 82 && i < 400; i++) {
      var vn = vor[(i * 7) % vor.length], nn = nach[(i * 11 + Math.floor(i / vor.length)) % nach.length];
      if (schon[vn + ' ' + nn]) continue;
      var u = firmen[n % firmen.length], t = teams[(n * 5 + Math.floor(n / 9)) % teams.length], m = ['Hybrid', 'Office', 'Homeoffice', 'Hybrid', 'Office'][n % 5];
      neu(vn, nn, u, t[0], t[1], 'Germany', m, KP.logik.stammbuero(d, u), n); n++;
    }
    georgisch.forEach(function (x, k) { var t = [['Support Georgien', 'Support Agent'], ['Testing Georgien', 'Tester'], ['Sales Georgien', 'Account Executive'], ['Backoffice Georgien', 'Backoffice']][k % 4]; neu(x[0], x[1], 'Nordlicht Software Georgia', t[0], t[1], 'Georgia nonEU', k % 3 ? 'Office' : 'Homeoffice', 'Tbilisi', k); });
    zyprisch.forEach(function (x, k) { var t = [['Support', 'Support Agent'], ['Finance', 'Buchhaltung'], ['Sales', 'Account Executive']][k % 3]; neu(x[0], x[1], 'KM LTD', t[0], t[1], 'Cyprus', k % 2 ? 'Office' : 'Hybrid', 'Paphos', k); });
  })();
  /* Hakt alles ab, was bis zu einem Tag fällig war, außer den genannten Schritten. So passen die Beispiele zu jeder Checkliste. */
  function erledige(id, bis, ausser, nurWer) {
    var v = d.vorgaenge.filter(function (x) { return x.id === id; })[0];
    L.aufgaben(d, v).forEach(function (t) {
      if (t.faellig > bis || (ausser || []).indexOf(t.key) >= 0 || v.done[t.key] || (nurWer && nurWer.indexOf(t.wer) < 0)) return;
      v.done[t.key] = t.faellig; v.verlauf.push([t.faellig, 'Erledigt: ' + t.text, t.wer]);
    });
    v.verlauf = v.verlauf.map(function (e, i) { return [e, i]; }).sort(function (a, b) { return a[0][0] < b[0][0] ? -1 : a[0][0] > b[0][0] ? 1 : a[1] - b[1]; }).map(function (x) { return x[0]; });
  }
  /* Letzte Einweisung in den Arbeitsschutz und letztes Angebot der Augenuntersuchung. So ist im Bereich „Jedes Jahr“ von allem etwas dabei. */
  d.personen.forEach(function (p) {
    if (p.eintritt >= '2026-01-01' || p.typ === 'Freelancer') return;
    var m = String((p.id * 5) % 9 + 2); if (m.length < 2) m = '0' + m;
    p.unterweisung = '2026-' + m + '-15';
    if (p.typ !== 'EOR') p.vorsorge = '2025-' + m + '-20';
  });
  L.person(d, 4).unterweisung = '2025-12-10';
  L.person(d, 8).unterweisung = '2025-11-20';
  L.person(d, 5).vorsorge = '2023-12-15';
  erledige(3, '2026-12-01');
  erledige(5, '2026-12-01', ['datenschutz']);
  erledige(6, '2099-12-31');
  erledige(7, '2026-11-27');
  erledige(8, '2026-12-01');
  erledige(9, '2026-12-01', ['lizenzen']);
  /* Bei vertraulichen Vorgängen hat nur Personal etwas erledigt. Die anderen wissen noch nichts davon. */
  erledige(10, '2026-12-01', [], ['Personal']);
  erledige(11, '2026-12-01', [], ['Personal', 'Team']);
  return d;
};
