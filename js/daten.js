/* Beispieldaten, Listen und Checklisten-Vorlagen.
   Alles hier ist erfunden. Es gibt keine echten Personen, Mailadressen oder Seriennummern. */
window.KP = window.KP || {};

/* Das „Heute“ des Prototyps. Hier ändern, wenn die Beispiele an einem anderen Tag spielen sollen. */
KP.HEUTE = '2026-12-02';

/* Feste Auswahlwerte, wie sie Kontor kennt. Daraus ergibt sich die Zugehörigkeit. */
KP.LISTEN = {
  unternehmen: ['Solutions2Share', 'Solutions2Share Georgia', 'Digital Touch', 'CG LTD', 'Summit 365', 'AI365', 'UC365', 'CloudPandas', 'DatenPioniere'],
  teams: ['Development', 'Development-Free', 'Sales', 'Verwaltung', 'Marketing', 'Testing', 'Support', 'Consulting', 'UX / UI', 'Billing / Backoffice', 'Controlling', 'Finance', 'Technical Documentation / Information Management', 'Backoffice Georgien', 'Controlling Georgien', 'Marketing Georgien', 'Sales Georgien', 'Support Georgien', 'Testing Georgien', 'UX/UI Georgien', 'HR', 'Legal', 'CEO', 'Geschäftsführung', 'Assistenz', 'Technical Services', 'Documentation Georgien'],
  laender: ['Germany', 'Cyprus', 'Georgia nonEU', 'India nonEU', 'Italy', 'Frankreich', 'Spanien', 'Finnland', 'Schweiz'],
  /* So heißen die Kontor-Werte in der Oberfläche. Gespeichert wird weiter der Kontor-Wert. */
  landText: { 'Germany': 'Deutschland', 'Cyprus': 'Zypern', 'Georgia nonEU': 'Georgien (nicht EU)', 'India nonEU': 'Indien (nicht EU)', 'Italy': 'Italien' },
  bueros: ['Fürth', 'Wismar', 'Tbilisi', 'Paphos', 'Dortmund', 'Cham'],
  /* In welchem Land liegt welches Büro? Danach richtet sich die Auswahl im Formular. */
  bueroLand: { 'Fürth': ['Germany'], 'Wismar': ['Germany'], 'Dortmund': ['Germany'], 'Cham': ['Germany', 'Schweiz'], 'Tbilisi': ['Georgia nonEU'], 'Paphos': ['Cyprus'] },
  /* Bundesland je Büro, für die gesetzlichen Feiertage. */
  bueroRegion: { 'Fürth': 'BY', 'Cham': 'BY', 'Wismar': 'MV', 'Dortmund': 'NW' },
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
    Homeoffice: 'Arbeitet von zuhause, kein Büro',
    Hybrid: 'Teils zuhause, teils im Büro',
    Office: 'Arbeitet im Büro'
  },
  geraeteArten: ['Laptop', 'Monitor', 'Headset', 'Dockingstation', 'Handy'],
  geraeteStatus: ['Frei', 'Zu bestellen', 'Bestellt', 'Vorbereitet', 'Ausgegeben', 'Rückgabe offen'],
  geraeteWahl: ['Laptop Windows', 'MacBook', 'Kein Gerät'],
  zubehoer: ['Monitor', 'Headset', 'Dockingstation', 'Maus und Tastatur'],
  austrittArten: ['Kündigung', 'Befristung endet', 'Aufhebungsvertrag', 'Ruhestand'],
  startZeiten: ['08:30', '09:00', '09:30', '10:00'],
  kenjo: ['Geburtsdatum', 'Anschrift', 'Steuer-ID und Sozialversicherung', 'Bankverbindung', 'Urlaub und Abwesenheiten', 'Vertrag und Dokumente'],
  bedingung: {
    geraet: 'nur mit Gerät',
    homeoffice: 'nur Homeoffice',
    student: 'nur Werkstudenten',
    probezeit: 'nur mit Probezeit',
    notiz: 'nur mit Abwesenheitsnotiz',
    shared: 'nur wenn die Mails aufgehoben werden'
  }
};

/* Checklisten-Vorlagen. „tage“ ist die Fälligkeit relativ zum Stichtag (minus = vorher). */
KP.vorlagenStandard = function () {
  /* „hilfe“ erklärt einen Schritt in einfachen Worten, vor allem die Schritte der IT. */
  var T = function (key, text, wer, tage, wo, bed, hilfe) {
    return { key: key, text: text, wer: wer, tage: tage, wo: wo, bed: bed || '', hilfe: hilfe || '', aktiv: true };
  };
  return {
    Eintritt: [
      T('vertrag', 'Vertrag erstellen und zur Unterschrift senden', 'Personal', -28, 'Kenjo'),
      T('signatur', 'Unterschriebenen Vertrag ablegen', 'Personal', -21, 'Kenjo'),
      T('bestellen', 'Gerät bestellen', 'Hardware', -21, 'Geräte', 'geraet', 'Früh genug, damit es vor dem ersten Tag da ist. Der Schritt wird grün, sobald das Gerät unter „Geräte“ als bestellt markiert ist.'),
      T('konto', 'Konto anlegen', 'IT', -7, 'Kontor', '', 'E-Mail-Adresse und Anmeldung für alle Programme.'),
      T('lizenzen', 'Lizenzen zuweisen', 'IT', -7, 'Kontor', '', 'Schaltet Outlook, Teams, Word und Excel frei.'),
      T('teams', 'Teams und Kanäle freigeben', 'IT', -5, 'Kontor', '', 'Die Person sieht ab dem ersten Tag die richtigen Teams-Kanäle.'),
      T('einrichten', 'Gerät einrichten', 'Hardware', -5, 'Geräte', 'geraet', 'Programme aufspielen und alles startklar machen. Der Schritt wird grün, sobald das Gerät unter „Geräte“ als eingerichtet markiert ist.'),
      T('versand', 'Gerät nach Hause schicken', 'Hardware', -5, 'Geräte', 'homeoffice', 'Die Adresse kommt aus Kenjo.'),
      T('plan', 'Arbeitsplan im Time Tracking hinterlegen', 'Personal', -3, 'Time Tracking', 'student'),
      T('willkommen', 'Willkommensmail an die private Adresse', 'Personal', -3, 'Outlook'),
      T('ersterTag', 'Begrüßung am ersten Tag', 'Team', 0, 'Im Team'),
      T('mfa', 'Sichere Anmeldung einrichten', 'IT', 0, 'Kontor', '', 'Anmelden mit Passwort und einer Bestätigung am Handy.'),
      T('feedback7', 'Feedback nach der ersten Woche', 'Personal', 7, 'Gespräch'),
      T('feedback30', 'Gespräch nach 30 Tagen', 'Personal', 30, 'Gespräch'),
      T('probezeit', 'Rückmeldung zur Probezeit einholen', 'Personal', 'probezeit', 'Kenjo', 'probezeit')
    ],
    Austritt: [
      T('kenjo', 'Austritt in Kenjo erfassen', 'Personal', -30, 'Kenjo'),
      T('uebergabe', 'Übergabe der Aufgaben im Team klären', 'Team', -14, 'Im Team'),
      T('zeugnis', 'Zeugnis schreiben', 'Personal', -7, 'Kenjo'),
      T('rueckgabeTermin', 'Termin für die Geräterückgabe vereinbaren', 'Personal', -7, 'Outlook', 'geraet'),
      T('abwesenheit', 'Abwesenheitsnotiz einrichten', 'IT', 0, 'Kontor', 'notiz', 'Wer danach schreibt, bekommt automatisch eine Antwort.'),
      T('rueckgabe', 'Geräte zurück', 'Hardware', 0, 'Geräte', 'geraet', 'Der Schritt wird grün, sobald du die Rückgabe unter „Geräte“ bestätigst.'),
      T('sperren', 'Konto sperren', 'IT', 1, 'Kontor', '', 'Ab dann kann sich die Person nicht mehr anmelden.'),
      T('postfach', 'Mails für das Team aufheben', 'IT', 1, 'Kontor', 'shared', 'Die IT macht daraus ein „freigegebenes Postfach“. Das passiert vor der Rückgabe der Lizenzen, sonst wären die Mails weg.'),
      T('zugaenge', 'Zugänge einsammeln', 'IT', 1, 'Kontor', '', 'Die IT entzieht Passwörter und Sonderrechte für Programme.'),
      T('lizenzen', 'Lizenzen zurückgeben', 'IT', 2, 'Kontor', '', 'Ab dann zahlen wir für dieses Konto nichts mehr.'),
      T('dateien', 'Dateien übergeben', 'IT', 2, 'Kontor', '', 'Die Dateien aus OneDrive gehen an die gewählte Person.'),
      T('reset', 'Gerät prüfen und zurücksetzen', 'Hardware', 7, 'Geräte', 'geraet', 'Daten löschen. Danach liegt das Gerät wieder im Lager.'),
      T('papiere', 'Arbeitspapiere versenden', 'Personal', 14, 'Kenjo')
    ],
    Wechsel: [
      T('vertrag', 'Vertrag anpassen', 'Personal', -14, 'Kenjo'),
      T('info', 'Person und beide Teams informieren', 'Personal', -7, 'Outlook'),
      T('attribute', 'Angaben in Kontor ändern', 'IT', 0, 'Kontor', '', 'Die IT stellt Team, Position und Büro um. Erst dann ändert sich das Stammdatenblatt.'),
      T('gruppen', 'Gruppen und Kanäle anpassen', 'IT', 0, 'Kontor', '', 'Die Person kommt in die neuen Teams-Kanäle und Verteiler und verlässt die alten.'),
      T('ausstattung', 'Ausstattung prüfen', 'Hardware', 0, 'Geräte', '', 'Braucht die Person im neuen Team ein anderes Gerät oder Zubehör?'),
      T('lizenzen', 'Lizenzen prüfen', 'IT', 1, 'Kontor', '', 'Braucht die Person im neuen Team andere Programme?')
    ]
  };
};

/* Der Anfangsstand. „Beispieldaten zurücksetzen“ stellt genau das wieder her. */
KP.beispieldaten = function () {
  return {
    version: 4,
    naechste: { p: 40, v: 20, g: 20 },
    erinnert: {},
    vorlagen: KP.vorlagenStandard(),
    personen: [
      { id: 1, vorname: 'Lena', nachname: 'Hoffmann', typ: 'Mitarbeiter', unternehmen: 'Solutions2Share', team: 'Sales', position: 'Account Executive', chef: 7, land: 'Germany', modell: 'Hybrid', buero: 'Fürth', eintritt: '2027-01-05', probezeit: 6, stunden: 40, mobil: '+49 151 555 0101', privatMail: 'lena.hoffmann@beispiel.example' },
      { id: 2, vorname: 'Tim', nachname: 'Becker', typ: 'Werkstudent', unternehmen: 'Solutions2Share', team: 'Development', position: 'Werkstudent Entwicklung', chef: 8, land: 'Germany', modell: 'Homeoffice', buero: '', eintritt: '2026-12-28', probezeit: 3, stunden: 16, planBis: '2027-03-27', mobil: '+49 151 555 0102', privatMail: 'tim.becker@beispiel.example' },
      { id: 3, vorname: 'Sara', nachname: 'Yilmaz', typ: 'Mitarbeiter', unternehmen: 'Digital Touch', team: 'Marketing', position: 'Marketing Managerin', chef: 6, land: 'Germany', modell: 'Office', buero: 'Fürth', eintritt: '2023-04-01', probezeit: 0, stunden: 40, austritt: '2026-12-31', mobil: '+49 151 555 0103' },
      { id: 4, vorname: 'Jonas', nachname: 'Weber', typ: 'Mitarbeiter', unternehmen: 'Solutions2Share', team: 'Support', position: 'Support Engineer', chef: 13, land: 'Germany', modell: 'Hybrid', buero: 'Fürth', eintritt: '2024-09-01', probezeit: 0, stunden: 40, mobil: '+49 151 555 0104' },
      { id: 5, vorname: 'Paul', nachname: 'Neumann', typ: 'Mitarbeiter', unternehmen: 'Solutions2Share', team: 'Consulting', position: 'Teamleitung Consulting', chef: 0, land: 'Germany', modell: 'Office', buero: 'Fürth', eintritt: '2021-02-01', probezeit: 0, stunden: 40 },
      { id: 6, vorname: 'Anna', nachname: 'Richter', typ: 'Mitarbeiter', unternehmen: 'Digital Touch', team: 'Marketing', position: 'Teamleitung Marketing', chef: 0, land: 'Germany', modell: 'Hybrid', buero: 'Fürth', eintritt: '2020-06-01', probezeit: 0, stunden: 40 },
      { id: 7, vorname: 'Markus', nachname: 'Lehmann', typ: 'Mitarbeiter', unternehmen: 'Solutions2Share', team: 'Sales', position: 'Teamleitung Sales', chef: 0, land: 'Germany', modell: 'Office', buero: 'Fürth', eintritt: '2019-10-01', probezeit: 0, stunden: 40 },
      { id: 8, vorname: 'Julia', nachname: 'Fuchs', typ: 'Mitarbeiter', unternehmen: 'Solutions2Share', team: 'Development', position: 'Teamleitung Development', chef: 0, land: 'Germany', modell: 'Hybrid', buero: 'Wismar', eintritt: '2020-01-15', probezeit: 0, stunden: 40 },
      { id: 9, vorname: 'Mia', nachname: 'Schuster', typ: 'Werkstudent', unternehmen: 'Solutions2Share', team: 'Development', position: 'Werkstudentin Entwicklung', chef: 8, land: 'Germany', modell: 'Hybrid', buero: 'Wismar', eintritt: '2025-10-01', probezeit: 0, stunden: 20, planBis: '2026-12-15' },
      { id: 10, vorname: 'Noah', nachname: 'Klein', typ: 'Werkstudent', unternehmen: 'Solutions2Share', team: 'Testing', position: 'Werkstudent Testing', chef: 8, land: 'Germany', modell: 'Homeoffice', buero: '', eintritt: '2026-03-01', probezeit: 0, stunden: 12, planBis: '2027-02-28' },
      { id: 11, vorname: 'Lukas', nachname: 'Brandt', typ: 'Mitarbeiter', unternehmen: 'Solutions2Share', team: 'Development', position: 'Developer', chef: 8, land: 'Germany', modell: 'Hybrid', buero: 'Wismar', eintritt: '2022-05-01', probezeit: 0, stunden: 40 },
      { id: 12, vorname: 'Elif', nachname: 'Demir', typ: 'Mitarbeiter', unternehmen: 'Solutions2Share', team: 'Support', position: 'Support Engineer', chef: 13, land: 'Germany', modell: 'Hybrid', buero: 'Fürth', eintritt: '2026-12-07', probezeit: 6, stunden: 40, mobil: '+49 151 555 0112', privatMail: 'elif.demir@beispiel.example' },
      { id: 13, vorname: 'Carla', nachname: 'Vogt', typ: 'Mitarbeiter', unternehmen: 'Solutions2Share', team: 'Support', position: 'Teamleitung Support', chef: 0, land: 'Germany', modell: 'Hybrid', buero: 'Fürth', eintritt: '2021-08-01', probezeit: 0, stunden: 40 },
      { id: 14, vorname: 'Nino', nachname: 'Beridze', typ: 'EOR', unternehmen: 'Solutions2Share Georgia', team: 'Support Georgien', position: 'Support Agent', chef: 13, land: 'Georgia nonEU', modell: 'Office', buero: 'Tbilisi', eintritt: '2025-02-01', probezeit: 0, stunden: 40 }
    ],
    vorgaenge: [
      { id: 1, art: 'Eintritt', pid: 1, datum: '2027-01-05',
        d: { geraet: 'Laptop Windows', zubehoer: ['Monitor', 'Headset'], buddy: 7, startZeit: '09:00' },
        done: { vertrag: '2026-11-24' },
        verlauf: [['2026-11-18', 'Eintritt angelegt', 'Personal'], ['2026-11-24', 'Erledigt: Vertrag erstellen und zur Unterschrift senden', 'Personal']] },
      { id: 2, art: 'Eintritt', pid: 2, datum: '2026-12-28',
        d: { geraet: 'MacBook', zubehoer: ['Headset'], buddy: 11, startZeit: '09:30' },
        done: { bestellen: '2026-11-30' },
        verlauf: [['2026-11-27', 'Eintritt angelegt', 'Personal'], ['2026-11-30', 'Erledigt: Gerät bestellen', 'Hardware']] },
      { id: 3, art: 'Austritt', pid: 3, datum: '2026-12-31',
        d: { postfach: 'shared', zugriff: 6, dateien: 6, notiz: true, austrittArt: 'Kündigung', geraete: true, rueckgabe: 'Büro' },
        done: { kenjo: '2026-11-20' },
        verlauf: [['2026-11-20', 'Austritt gemeldet', 'Personal'], ['2026-11-20', 'Erledigt: Austritt in Kenjo erfassen', 'Personal']] },
      { id: 4, art: 'Wechsel', pid: 4, datum: '2026-12-16',
        d: { aenderungen: [['Team', 'Support', 'Consulting'], ['Position', 'Support Engineer', 'Junior Consultant'], ['Vorgesetzte Person', 'Carla Vogt', 'Paul Neumann']],
             alt: { team: 'Support', position: 'Support Engineer', chef: 13 }, neu: { team: 'Consulting', position: 'Junior Consultant', chef: 5 } },
        done: {},
        verlauf: [['2026-11-25', 'Wechsel gemeldet: Team Support → Consulting', 'Personal']] },
      { id: 5, art: 'Eintritt', pid: 12, datum: '2026-12-07',
        d: { geraet: 'Laptop Windows', zubehoer: ['Monitor', 'Headset', 'Maus und Tastatur'], buddy: 4, startZeit: '09:00' },
        done: { vertrag: '2026-11-05', signatur: '2026-11-14', bestellen: '2026-11-15', lizenzen: '2026-11-29' },
        verlauf: [['2026-11-02', 'Eintritt angelegt', 'Personal'], ['2026-11-05', 'Erledigt: Vertrag erstellen und zur Unterschrift senden', 'Personal'], ['2026-11-14', 'Erledigt: Unterschriebenen Vertrag ablegen', 'Personal'], ['2026-11-15', 'Erledigt: Gerät bestellen', 'Hardware'], ['2026-11-29', 'Erledigt: Lizenzen zuweisen', 'IT']] },
      { id: 6, art: 'Wechsel', pid: 11, datum: '2026-11-01',
        d: { aenderungen: [['Arbeitsmodell', 'Homeoffice', 'Hybrid'], ['Büro', 'kein Büro', 'Wismar']],
             alt: { modell: 'Homeoffice', buero: '' }, neu: { modell: 'Hybrid', buero: 'Wismar' }, angewendet: true },
        done: { vertrag: '2026-10-16', info: '2026-10-23', attribute: '2026-11-02', gruppen: '2026-11-02', ausstattung: '2026-11-02', lizenzen: '2026-11-03' },
        verlauf: [['2026-10-12', 'Wechsel gemeldet: Arbeitsmodell Homeoffice → Hybrid', 'Personal'], ['2026-10-16', 'Erledigt: Vertrag anpassen', 'Personal'], ['2026-10-23', 'Erledigt: Person und beide Teams informieren', 'Personal'], ['2026-11-02', 'Erledigt: Angaben in Kontor ändern', 'IT'], ['2026-11-02', 'Erledigt: Gruppen und Kanäle anpassen', 'IT'], ['2026-11-02', 'Erledigt: Ausstattung prüfen', 'Hardware'], ['2026-11-03', 'Erledigt: Lizenzen prüfen', 'IT']] }
    ],
    geraete: [
      { id: 'g1', art: 'Laptop', modell: 'ThinkPad T14', sn: 'BSP-T14-0193', pid: 1, status: 'Zu bestellen' },
      { id: 'g2', art: 'Laptop', modell: 'MacBook Air 13', sn: 'BSP-MBA-7741', pid: 2, status: 'Bestellt' },
      { id: 'g3', art: 'Laptop', modell: 'ThinkPad T14', sn: 'BSP-T14-0102', pid: 3, status: 'Rückgabe offen' },
      { id: 'g4', art: 'Monitor', modell: 'Dell P2723', sn: 'BSP-MON-5520', pid: 0, status: 'Frei' },
      { id: 'g5', art: 'Headset', modell: 'Jabra Evolve2 65', sn: 'BSP-HS-3308', pid: 4, status: 'Ausgegeben' },
      { id: 'g6', art: 'Laptop', modell: 'ThinkPad T14', sn: 'BSP-T14-0207', pid: 12, status: 'Bestellt' },
      { id: 'g7', art: 'Dockingstation', modell: 'Lenovo USB-C Dock', sn: 'BSP-DCK-1142', pid: 0, status: 'Frei' },
      { id: 'g8', art: 'Laptop', modell: 'ThinkPad X1', sn: 'BSP-X1-0088', pid: 5, status: 'Ausgegeben' },
      { id: 'g9', art: 'Laptop', modell: 'ThinkPad T14', sn: 'BSP-T14-0155', pid: 4, status: 'Ausgegeben' },
      { id: 'g10', art: 'Laptop', modell: 'MacBook Pro 14', sn: 'BSP-MBP-2210', pid: 8, status: 'Ausgegeben' },
      { id: 'g11', art: 'Handy', modell: 'iPhone 15', sn: 'BSP-IPH-4471', pid: 7, status: 'Ausgegeben' },
      { id: 'g12', art: 'Laptop', modell: 'ThinkPad T14', sn: 'BSP-T14-0231', pid: 0, status: 'Frei' }
    ]
  };
};
