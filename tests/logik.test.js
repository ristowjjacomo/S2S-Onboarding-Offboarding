/* Tests für logik.js. Läuft im Browser, ohne Abhängigkeiten. Das Heute ist fest der 02.12.2026, ein Mittwoch. */
(function () {
  'use strict';
  var L = KP.logik, H = '2026-12-02', d = KP.beispieldaten();
  var gruppen = [], aktuell = null, gesamt = 0, rot = [];
  function gruppe(name) { aktuell = { name: name, zeilen: [] }; gruppen.push(aktuell); }
  function gleich(name, ist, soll) {
    gesamt++;
    var a = JSON.stringify(ist), b = JSON.stringify(soll), ok = a === b;
    if (!ok) rot.push(name + ': erwartet ' + b + ', bekommen ' + a);
    aktuell.zeilen.push({ ok: ok, text: name + (ok ? '' : ' · erwartet ' + b + ', bekommen ' + a) });
  }
  var BY = { land: 'Germany', modell: 'Hybrid', buero: 'Fürth' }, MV = { land: 'Germany', modell: 'Office', buero: 'Wismar' };

  gruppe('Tage und Monate addieren');
  gleich('31.01. plus 1 Monat ist der 28.02.', L.plusMonate('2027-01-31', 1), '2027-02-28');
  gleich('31.01. plus 1 Monat im Schaltjahr ist der 29.02.', L.plusMonate('2028-01-31', 1), '2028-02-29');
  gleich('31.12. plus 2 Monate ist der 28.02.', L.plusMonate('2026-12-31', 2), '2027-02-28');
  gleich('30.11. plus 3 Monate ist der 28.02.', L.plusMonate('2026-11-30', 3), '2027-02-28');
  gleich('31.03. minus 1 Monat ist der 28.02.', L.plusMonate('2027-03-31', -1), '2027-02-28');
  gleich('15.12. plus 1 Monat geht über den Jahreswechsel', L.plusMonate('2026-12-15', 1), '2027-01-15');
  gleich('29.02. plus 12 Monate ist der 28.02.', L.plusMonate('2028-02-29', 12), '2029-02-28');
  gleich('31.12. plus 1 Tag ist Neujahr', L.plusTage('2026-12-31', 1), '2027-01-01');
  gleich('28.02. plus 1 Tag im Schaltjahr', L.plusTage('2028-02-28', 1), '2028-02-29');
  gleich('28.02. plus 1 Tag ohne Schaltjahr', L.plusTage('2027-02-28', 1), '2027-03-01');
  gleich('Zeitumstellung im März verschluckt keinen Tag', L.plusTage('2027-03-27', 2), '2027-03-29');
  gleich('Zeitumstellung im Oktober verdoppelt keinen Tag', L.plusTage('2026-10-24', 2), '2026-10-26');
  gleich('Abstand über die Zeitumstellung', L.abstand('2027-03-27', '2027-03-29'), 2);
  gleich('Abstand über ein Schaltjahr', L.abstand('2028-01-01', '2029-01-01'), 366);

  gruppe('Datum prüfen und anzeigen');
  gleich('Den 30.02. gibt es nicht', L.gueltig('2027-02-30'), false);
  gleich('Den 29.02.2028 gibt es', L.gueltig('2028-02-29'), true);
  gleich('Den 29.02.2027 gibt es nicht', L.gueltig('2027-02-29'), false);
  gleich('Falsches Format fällt durch', L.gueltig('27-1-1'), false);
  gleich('Leer fällt durch', L.gueltig(''), false);
  gleich('heute', L.relativ('2026-12-02', H), 'heute');
  gleich('morgen', L.relativ('2026-12-03', H), 'morgen');
  gleich('gestern', L.relativ('2026-12-01', H), 'gestern');
  gleich('in 3 Tagen', L.relativ('2026-12-05', H), 'in 3 Tagen');
  gleich('vor 5 Tagen', L.relativ('2026-11-27', H), 'vor 5 Tagen');
  gleich('Samstag erkannt', L.wochenende('2026-12-05'), 'Samstag');
  gleich('Sonntag erkannt', L.wochenende('2026-12-06'), 'Sonntag');
  gleich('Montag ist kein Wochenende', L.wochenende('2026-12-07'), '');
  gleich('Datum deutsch', L.de('2027-01-05'), '05.01.2027');

  gruppe('Feiertage');
  gleich('Ostern 2026', L.ostern(2026), '2026-04-05');
  gleich('Ostern 2027', L.ostern(2027), '2027-03-28');
  gleich('Ostern 2028', L.ostern(2028), '2028-04-16');
  gleich('Neujahr gilt überall', L.feiertag('2027-01-01', 'MV'), 'Neujahr');
  gleich('Heilige Drei Könige in Bayern', L.feiertag('2027-01-06', 'BY'), 'Heilige Drei Könige');
  gleich('Heilige Drei Könige nicht in Mecklenburg-Vorpommern', L.feiertag('2027-01-06', 'MV'), '');
  gleich('Karfreitag 2027', L.feiertag('2027-03-26', 'BY'), 'Karfreitag');
  gleich('Ostermontag 2027', L.feiertag('2027-03-29', 'NW'), 'Ostermontag');
  gleich('Christi Himmelfahrt 2027', L.feiertag('2027-05-06', 'MV'), 'Christi Himmelfahrt');
  gleich('Pfingstmontag 2027', L.feiertag('2027-05-17', 'BY'), 'Pfingstmontag');
  gleich('Fronleichnam in Bayern', L.feiertag('2027-05-27', 'BY'), 'Fronleichnam');
  gleich('Fronleichnam nicht in Mecklenburg-Vorpommern', L.feiertag('2027-05-27', 'MV'), '');
  gleich('Reformationstag in Mecklenburg-Vorpommern', L.feiertag('2026-10-31', 'MV'), 'Reformationstag');
  gleich('Reformationstag nicht in Bayern', L.feiertag('2026-10-31', 'BY'), '');
  gleich('Allerheiligen in Nordrhein-Westfalen', L.feiertag('2026-11-01', 'NW'), 'Allerheiligen');
  gleich('Frauentag in Mecklenburg-Vorpommern', L.feiertag('2027-03-08', 'MV'), 'Internationaler Frauentag');
  gleich('Buß- und Bettag nur in Sachsen', [L.feiertag('2026-11-18', 'SN'), L.feiertag('2026-11-18', 'BY')], ['Buß- und Bettag', '']);
  gleich('Ohne Bundesland keine deutschen Feiertage', L.feiertag('2026-12-25', ''), '');
  gleich('Heiligabend ist kein gesetzlicher Feiertag', L.feiertag('2026-12-24', 'BY'), '');

  gruppe('Werktage');
  gleich('Vom 2. Weihnachtstag (Samstag) zurück auf den 24.12.', L.werktagDavor('2026-12-26', 'BY'), '2026-12-24');
  gleich('Vom 1. Weihnachtstag vor auf den 28.12.', L.werktagDanach('2026-12-25', 'BY'), '2026-12-28');
  gleich('Ein Werktag bleibt, wie er ist', L.werktagDavor('2026-12-07', 'BY'), '2026-12-07');
  gleich('06.01. in Bayern: Werktag davor ist der 05.01.', L.werktagDavor('2027-01-06', 'BY'), '2027-01-05');
  gleich('06.01. in Mecklenburg-Vorpommern ist ein Werktag', L.werktagDavor('2027-01-06', 'MV'), '2027-01-06');
  gleich('Homeoffice zählt als Bayern', L.region({ land: 'Germany', modell: 'Homeoffice', buero: '' }), 'BY');
  gleich('Büro Wismar ist Mecklenburg-Vorpommern', L.region(MV), 'MV');
  gleich('Büro Dortmund ist Nordrhein-Westfalen', L.region({ land: 'Germany', modell: 'Office', buero: 'Dortmund' }), 'NW');
  gleich('Standort im Ausland hat kein Bundesland', L.region({ land: 'Georgia nonEU', modell: 'Office', buero: 'Tbilisi' }), '');

  gruppe('Probezeit und Arbeitsplan');
  gleich('6 Monate ab 01.01. enden am 30.06.', L.probezeitEnde('2027-01-01', 6), '2027-06-30');
  gleich('6 Monate ab 31.08. enden am 27.02.', L.probezeitEnde('2026-08-31', 6), '2027-02-27');
  gleich('3 Monate ab 05.01. enden am 04.04.', L.probezeitEnde('2027-01-05', 3), '2027-04-04');
  gleich('Ohne Probezeit kein Ende', L.probezeitEnde('2027-01-05', 0), '');
  gleich('Arbeitsplan ab 14.12. gilt bis 13.03.', L.planEnde('2026-12-14'), '2027-03-13');
  gleich('Verlängern ab 28.02. gilt bis 31.05.', L.planVerlaengert('2027-02-28'), '2027-05-31');
  gleich('Verlängern ab 15.12. gilt bis 15.03.', L.planVerlaengert('2026-12-15'), '2027-03-15');

  gruppe('Status und Fälligkeit');
  gleich('Gestern fällig ist überfällig', L.lage('', '2026-12-01', H), 'ueberfaellig');
  gleich('Heute fällig ist heute', L.lage('', '2026-12-02', H), 'heute');
  gleich('In 7 Tagen fällig ist diese Woche', L.lage('', '2026-12-09', H), 'bald');
  gleich('In 8 Tagen fällig ist geplant', L.lage('', '2026-12-10', H), 'geplant');
  gleich('Erledigt bleibt erledigt, auch wenn das Datum vorbei ist', L.lage('2026-11-20', '2026-11-01', H), 'erledigt');
  gleich('Werktag bleibt', L.faelligkeit(-28, '2027-01-05', BY), { datum: '2026-12-08', soll: '2026-12-08', grund: '' });
  gleich('Feiertag vor dem Stichtag: Werktag davor', L.faelligkeit(-3, '2026-12-28', BY), { datum: '2026-12-24', soll: '2026-12-25', grund: '1. Weihnachtstag' });
  gleich('Samstag nach dem Stichtag: Werktag danach', L.faelligkeit(1, '2026-12-18', BY), { datum: '2026-12-21', soll: '2026-12-19', grund: 'Samstag' });
  gleich('Am Stichtag selbst wird nichts verlegt', L.faelligkeit(0, '2026-12-12', BY), { datum: '2026-12-12', soll: '2026-12-12', grund: '' });
  gleich('Neujahr in Wismar: zurück auf den 31.12.', L.faelligkeit(-7, '2027-01-08', MV), { datum: '2026-12-31', soll: '2027-01-01', grund: 'Neujahr' });
  gleich('Rückmeldung zur Probezeit 14 Tage vor dem Ende', L.faelligkeit('probezeit', '2027-01-01', { land: 'Germany', modell: 'Hybrid', buero: 'Fürth', probezeit: 6 }).datum, '2027-06-16');
  gleich('Text „3 Tage vorher“', L.wannText(-3), '3 Tage vorher');
  gleich('Text „1 Tag danach“', L.wannText(1), '1 Tag danach');
  gleich('Text „am Tag selbst“', L.wannText(0), 'am Tag selbst');

  gruppe('E-Mail-Adresse');
  gleich('Umlaute werden umgewandelt', L.mailTeil('Jörg'), 'joerg');
  gleich('ß wird zu ss', L.mailTeil('Weiß'), 'weiss');
  gleich('Akzente fallen weg', L.mailTeil('José'), 'jose');
  gleich('Bindestrich bleibt, Apostroph fällt weg', [L.mailTeil('Müller-Lüdenscheidt'), L.mailTeil("O'Brien")], ['mueller-luedenscheidt', 'obrien']);
  gleich('Nur der erste Vorname zählt', L.anmeldename('Anna Lena', 'Groß'), 'anna.gross@solutions2share.net');
  gleich('Freie Adresse bleibt', L.freieAdresse(d, 'Nora', 'Lindqvist'), { adresse: 'nora.lindqvist@solutions2share.net', basis: 'nora.lindqvist@solutions2share.net', vergeben: false });
  gleich('Vergebene Adresse bekommt eine Zahl', L.freieAdresse(d, 'Lena', 'Hoffmann').adresse, 'lena.hoffmann2@solutions2share.net');
  gleich('Mit zweitem Vornamen wird der genommen', L.freieAdresse(d, 'Lena Marie', 'Hoffmann').adresse, 'lena.marie.hoffmann@solutions2share.net');
  gleich('Die eigene Adresse zählt nicht als vergeben', L.freieAdresse(d, 'Lena', 'Hoffmann', 1).vergeben, false);

  gruppe('Eingaben prüfen');
  gleich('Name mit Bindestrich', L.nameOk('Anna-Lena'), true);
  gleich('Name mit Apostroph', L.nameOk("O'Brien"), true);
  gleich('Name mit mehreren Teilen', L.nameOk('de la Cruz'), true);
  gleich('Name mit Sonderbuchstaben', L.nameOk('Zoë'), true);
  gleich('Name mit Ziffer fällt durch', L.nameOk('Anna3'), false);
  gleich('Name mit Sonderzeichen fällt durch', L.nameOk('Anna_'), false);
  gleich('Name darf nicht mit Bindestrich anfangen', L.nameOk('-Anna'), false);
  gleich('Leerer Name fällt durch', L.nameOk(''), false);
  gleich('Vorschlag mit großem Anfangsbuchstaben', L.nameVorschlag('  nora '), 'Nora');
  gleich('Kein Vorschlag, wenn es schon passt', L.nameVorschlag('Nora'), '');
  gleich('Leerzeichen am Rand fallen weg', L.sauber('  Anna   Lena '), 'Anna Lena');
  gleich('Private Mail gültig', L.mailOk('nora@beispiel.de'), true);
  gleich('Private Mail ohne Endung', L.mailOk('nora@beispiel'), false);
  gleich('Private Mail mit zwei @', L.mailOk('nora@@beispiel.de'), false);
  gleich('Private Mail mit Leerzeichen', L.mailOk('no ra@beispiel.de'), false);
  gleich('Private Mail mit doppeltem Punkt', L.mailOk('nora..x@beispiel.de'), false);
  gleich('Mobilnummer mit 0 bekommt die deutsche Vorwahl', L.mobil('0151 2345678', 'Germany'), { ok: true, wert: '+49 1512345678' });
  gleich('Mobilnummer mit +49 (0)', L.mobil('+49 (0)151 2345678', 'Germany').wert, '+49 1512345678');
  gleich('Mobilnummer mit 0049', L.mobil('0049 151 2345678', 'Germany').wert, '+49 1512345678');
  gleich('Mobilnummer in Georgien', L.mobil('0599 123456', 'Georgia nonEU').wert, '+995 599123456');
  gleich('Mobilnummer ohne Vorwahl fällt durch', L.mobil('151 2345678', 'Germany').ok, false);
  gleich('Mobilnummer mit Buchstaben fällt durch', L.mobil('abc', 'Germany').ok, false);
  gleich('Zu kurze Mobilnummer fällt durch', L.mobil('012', 'Germany').ok, false);
  gleich('Leere Mobilnummer ist erlaubt', L.mobil('', 'Germany'), { ok: true, wert: '' });
  gleich('Seriennummer wird groß geschrieben', L.snForm(' bsp-t14-0300 '), 'BSP-T14-0300');
  gleich('Seriennummer gültig', L.snOk('BSP-T14-0300'), true);
  gleich('Seriennummer mit Unterstrich fällt durch', L.snOk('BSP_T14'), false);
  gleich('Seriennummer darf nicht mit Bindestrich anfangen', L.snOk('-BSP'), false);
  gleich('Zu kurze Seriennummer fällt durch', L.snOk('AB'), false);
  gleich('Büros in Deutschland', L.buerosFuer('Germany'), ['Fürth', 'Wismar', 'Dortmund', 'Cham']);
  gleich('In Spanien gibt es kein Büro', L.buerosFuer('Spanien'), []);
  gleich('Tbilisi passt nicht zu Deutschland', L.bueroPasst('Germany', 'Tbilisi'), false);
  gleich('Tbilisi passt zu Georgien', L.bueroPasst('Georgia nonEU', 'Tbilisi'), true);

  gruppe('Zeitplan und Zähler mit den Beispieldaten');
  var v2 = d.vorgaenge[1], v5 = d.vorgaenge[4], v6 = d.vorgaenge[5];
  var a2 = L.aufgaben(d, v2, null, H);
  gleich('Eintritt Werkstudent im Homeoffice hat 15 Schritte', a2.length, 15);
  gleich('Eintritt im Büro ohne Studium hat 13 Schritte', L.aufgaben(d, v5, null, H).length, 13);
  gleich('Der Zeitplan ist nach Datum sortiert', a2.every(function (t, i) { return i === 0 || a2[i - 1].faellig <= t.faellig; }), true);
  gleich('Kein Schritt vor oder nach dem Stichtag liegt auf einem freien Tag', a2.filter(function (t) { return t.soll !== v2.datum && L.freierTag(t.faellig, 'BY'); }).length, 0);
  gleich('Ein abgeschlossener Vorgang hat nichts Offenes', L.stand(d, v6, H).offen, 0);
  gleich('Erledigt plus offen ergibt die Gesamtzahl', d.vorgaenge.every(function (v) { var s = L.stand(d, v, H); return s.fertig + s.offen === s.gesamt; }), true);
  gleich('Status: kommt, geht, wechselt, aktiv', [1, 3, 4, 5].map(function (id) { return L.status(d, L.person(d, id), H).k; }), ['kommt', 'geht', 'wechselt', 'aktiv']);
  gleich('Nach dem letzten Tag gilt die Person als ausgetreten', L.status(d, L.person(d, 3), '2027-01-10').k, 'weg');
  gleich('Offener Austritt wird gefunden', !!L.offener(d, 3, 'Austritt', H), true);
  gleich('Kein offener Austritt, wo keiner ist', L.offener(d, 5, 'Austritt', H), null);
  var z = L.zahlen(d, H), eigen = { ueber: 0, heute: 0, woche: 0 }, wartet = 0;
  d.vorgaenge.forEach(function (v) { L.aufgaben(d, v, null, H).forEach(function (t) {
    if (t.erledigt) return;
    if (t.eigen && eigen[{ ueberfaellig: 'ueber', heute: 'heute', bald: 'woche' }[t.lage]] !== undefined) eigen[{ ueberfaellig: 'ueber', heute: 'heute', bald: 'woche' }[t.lage]]++;
    if (!t.eigen && t.lage !== 'geplant') wartet++;
  }); });
  gleich('Zähler für eigene Aufgaben passen zum Status der Schritte', [z.ueber, z.heute, z.woche], [eigen.ueber, eigen.heute, eigen.woche]);
  gleich('Zähler „wartet auf andere“ passt', z.wartet, wartet);
  gleich('5 offene Vorgänge in den Beispieldaten', z.offen, 5);
  gleich('Eintritte, Austritte und Wechsel ergeben zusammen die offenen Vorgänge', z.laufend.Eintritt + z.laufend.Austritt + z.laufend.Wechsel, z.offen);
  gleich('Heute ist in den Beispielen etwas fällig und etwas überfällig', z.heute > 0 && z.ueber > 0, true);

  /* Ausgabe */
  var html = gruppen.map(function (g) {
    return '<h2>' + g.name + '</h2><ul>' + g.zeilen.map(function (z) { return '<li class="' + (z.ok ? 'ok' : 'fehler') + '">' + z.text.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</li>'; }).join('') + '</ul>';
  }).join('');
  document.getElementById('liste').innerHTML = html;
  var s = document.getElementById('summe');
  s.className = rot.length ? 'rot' : 'gruen';
  s.textContent = rot.length ? rot.length + ' von ' + gesamt + ' Tests schlagen fehl.' : 'Alle ' + gesamt + ' Tests sind grün.';
  document.title = (rot.length ? rot.length + ' rot' : 'Alle grün') + ' · Tests für logik.js';
  window.ERGEBNIS = { gesamt: gesamt, rot: rot };
})();
