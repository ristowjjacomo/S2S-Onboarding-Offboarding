/* Datum, Fälligkeiten, Prüfregeln und Zugehörigkeit. Keine Oberfläche, nur Rechnen.
   Alle Funktionen sind rein: Sie hängen nur von dem ab, was man ihnen gibt.
   „heute“ lässt sich überall mitgeben. Fehlt es, gilt das feste Heute des Prototyps (KP.HEUTE).
   Gerechnet wird mit Kalendertagen in UTC, die Uhrzeit und die Zeitzone des Geräts spielen keine Rolle. */
window.KP = window.KP || {};

KP.logik = (function () {
  'use strict';
  var TAGE = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  var TAGE_LANG = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
  var MONATE = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'];
  var MONATE_LANG = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
  function jetzt(heute) { return heute || KP.HEUTE; }

  /* ---------- Datum ---------- */
  function dat(iso) { return new Date(iso + 'T12:00:00Z'); }
  function iso(d) { return d.toISOString().slice(0, 10); }
  /* Gültig ist nur ein Datum, das es wirklich gibt. Der 30.02. fällt durch. */
  function gueltig(s) { return /^\d{4}-\d{2}-\d{2}$/.test(s || '') && !isNaN(dat(s)) && iso(dat(s)) === s; }
  function plusTage(s, n) { var d = dat(s); d.setUTCDate(d.getUTCDate() + n); return iso(d); }
  /* Monate addieren. Gibt es den Tag im Zielmonat nicht, gilt der letzte Tag des Monats (31.01. plus 1 Monat = 28.02.). */
  function plusMonate(s, n) {
    var t = s.split('-').map(Number), m = t[1] - 1 + n;
    var jahr = t[0] + Math.floor(m / 12), monat = ((m % 12) + 12) % 12;
    var letzter = new Date(Date.UTC(jahr, monat + 1, 0)).getUTCDate();
    return iso(new Date(Date.UTC(jahr, monat, Math.min(t[2], letzter), 12)));
  }
  /* Tage von „von“ bis „bis“. Minus heißt: „bis“ liegt davor. */
  function abstand(von, bis) { return Math.round((dat(bis) - dat(von)) / 86400000); }
  /* Abstand zum Heute in Tagen. Minus heißt: liegt zurück. */
  function tage(s, heute) { return abstand(jetzt(heute), s); }
  function de(s) { if (!s) return ''; var t = s.split('-'); return t[2] + '.' + t[1] + '.' + t[0]; }
  function kurz(s, heute) {
    if (!s) return '';
    var t = s.split('-');
    var jahr = t[0] === jetzt(heute).slice(0, 4) ? '' : t[0];
    return TAGE[dat(s).getUTCDay()] + ', ' + t[2] + '.' + t[1] + '.' + jahr;
  }
  function lang(s) { var d = dat(s); return TAGE_LANG[d.getUTCDay()] + ', ' + d.getUTCDate() + '. ' + MONATE_LANG[d.getUTCMonth()] + ' ' + d.getUTCFullYear(); }
  function wochenende(s) { var n = dat(s).getUTCDay(); return n === 6 ? 'Samstag' : (n === 0 ? 'Sonntag' : ''); }
  function tagZahl(s) { return s.split('-')[2]; }
  function monat(s) { return MONATE[Number(s.split('-')[1]) - 1]; }
  function relativ(s, heute) {
    var n = tage(s, heute);
    if (n === 0) return 'heute';
    if (n === 1) return 'morgen';
    if (n === -1) return 'gestern';
    if (n < 0) return 'vor ' + (-n) + ' Tagen';
    return 'in ' + n + ' Tagen';
  }

  /* ---------- Feiertage und Werktage ---------- */
  /* Ostersonntag nach Gauß. */
  function ostern(jahr) {
    var a = jahr % 19, b = Math.floor(jahr / 100), c = jahr % 100, d = Math.floor(b / 4), e = b % 4;
    var f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
    var i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
    var mon = Math.floor((h + l - 7 * m + 114) / 31), tag = ((h + l - 7 * m + 114) % 31) + 1;
    return iso(new Date(Date.UTC(jahr, mon - 1, tag, 12)));
  }
  var NUR_IN = {
    '01-06': ['Heilige Drei Könige', 'BW BY ST'], '03-08': ['Internationaler Frauentag', 'BE MV'], '08-15': ['Mariä Himmelfahrt', 'BY SL'],
    '09-20': ['Weltkindertag', 'TH'], '10-31': ['Reformationstag', 'BB HB HH MV NI SN ST SH TH'], '11-01': ['Allerheiligen', 'BW BY NW RP SL']
  };
  var UEBERALL = { '01-01': 'Neujahr', '05-01': 'Tag der Arbeit', '10-03': 'Tag der Deutschen Einheit', '12-25': '1. Weihnachtstag', '12-26': '2. Weihnachtstag' };
  /* Name des gesetzlichen Feiertags oder ''. „region“ ist das Kürzel des Bundeslands, zum Beispiel BY.
     Ohne Region (Standort im Ausland) gibt es hier keine Feiertage. */
  function feiertag(s, region) {
    if (!region) return '';
    var md = s.slice(5), o = ostern(Number(s.slice(0, 4)));
    if (UEBERALL[md]) return UEBERALL[md];
    if (s === plusTage(o, -2)) return 'Karfreitag';
    if (s === plusTage(o, 1)) return 'Ostermontag';
    if (s === plusTage(o, 39)) return 'Christi Himmelfahrt';
    if (s === plusTage(o, 50)) return 'Pfingstmontag';
    if (s === plusTage(o, 60) && 'BW BY HE NW RP SL'.indexOf(region) >= 0) return 'Fronleichnam';
    if (NUR_IN[md] && NUR_IN[md][1].split(' ').indexOf(region) >= 0) return NUR_IN[md][0];
    if (region === 'SN' && md >= '11-16' && md <= '11-22' && dat(s).getUTCDay() === 3) return 'Buß- und Bettag';
    return '';
  }
  /* Feiertag an den Standorten: Name, ob er an allen gilt, und wenn nicht, wo. Für den Kalender, der alle Standorte zeigt. */
  function feiertagOrte(s, regionen) {
    var name = '', wo = [];
    (regionen || []).forEach(function (r) { var n = feiertag(s, r); if (n) { name = name || n; wo.push(r); } });
    return name ? { name: name, ueberall: wo.length === regionen.length, wo: wo } : null;
  }
  /* Warum ist das kein Werktag? '' heißt: Es ist einer. */
  function freierTag(s, region) { return wochenende(s) || feiertag(s, region); }
  function werktag(s, region) { return !freierTag(s, region); }
  function werktagDavor(s, region) { var t = s; while (!werktag(t, region)) t = plusTage(t, -1); return t; }
  function werktagDanach(s, region) { var t = s; while (!werktag(t, region)) t = plusTage(t, 1); return t; }
  /* Welches Bundesland gilt für eine Person? Nach Büro, bei Homeoffice Bayern, im Ausland keins. */
  function region(p) {
    if (!p || (p.land && p.land !== 'Germany')) return '';
    if (p.modell === 'Homeoffice' || !p.buero) return 'BY';
    return (KP.LISTEN.bueroRegion || {})[p.buero] || 'BY';
  }

  /* ---------- Vertrag ---------- */
  /* Letzter Tag der Probezeit: 6 Monate ab dem 01.01. enden am 30.06. */
  function probezeitEnde(eintritt, monate) { return monate > 0 ? plusTage(plusMonate(eintritt, monate), -1) : ''; }
  /* Ein Arbeitsplan für Werkstudenten gilt drei Monate. */
  function planEnde(start) { return plusTage(plusMonate(start, 3), -1); }
  function planVerlaengert(bis) { return planEnde(plusTage(bis, 1)); }

  /* ---------- Fristen, die das Gesetz vorgibt ---------- */
  /* Quellen und Stand stehen in docs/RECHERCHE.md. Jede Funktion gibt den letzten erlaubten Tag zurück. */
  function jahresende(s, jahre) { return (Number(s.slice(0, 4)) + (jahre || 0)) + '-12-31'; }
  var fristen = {
    /* Anmeldung bei der Krankenkasse: mit der ersten Abrechnung, spätestens sechs Wochen nach Beginn (§ 6 DEÜV). */
    svAnmeldung: function (eintritt) { return plusTage(eintritt, 42); },
    /* Abmeldung: mit der nächsten Abrechnung, spätestens sechs Wochen nach dem Ende (§ 8 DEÜV). */
    svAbmeldung: function (austritt) { return plusTage(austritt, 42); },
    /* Vertragsbedingungen aushändigen (§ 2 NachwG): gestaffelt am ersten Tag, am siebten Kalendertag und nach einem Monat. */
    nachweis: function (eintritt) { return { erster: eintritt, siebter: plusTage(eintritt, 7), monat: plusMonate(eintritt, 1) }; },
    /* Eine Änderung muss spätestens an dem Tag mitgeteilt sein, an dem sie gilt (§ 3 NachwG). */
    aenderung: function (wechsel) { return wechsel; },
    /* Eine Befristung muss unterschrieben sein, bevor die Arbeit beginnt (§ 14 Abs. 4 TzBfG): spätestens am Tag davor. */
    befristung: function (eintritt) { return plusTage(eintritt, -1); },
    /* Arbeitsuchend melden (§ 38 SGB III): drei Monate vor dem Ende. Ist bis dahin weniger Zeit, innerhalb von drei Tagen, nachdem das Ende feststeht. */
    arbeitsuchend: function (ende, kenntnis) { var drei = plusMonate(ende, -3), kurz = plusTage(kenntnis, 3); return drei >= kurz ? drei : kurz; },
    /* Lohnsteuerbescheinigung an das Finanzamt: bis Ende Februar des Folgejahres (§ 41b EStG). */
    lohnsteuerbescheinigung: function (austritt) { return plusTage((Number(austritt.slice(0, 4)) + 1) + '-03-01', -1); },
    /* Aufbewahren bis zum Ende des Kalenderjahres plus die genannten Jahre. */
    aufbewahrung: function (austritt, jahre) { return jahresende(austritt, jahre); }
  };
  /* Die Frist eines Schritts für einen bestimmten Vorgang. '' heißt: keine feste Frist. */
  function fristFuer(key, v) {
    if (key === 'svAnmeldung') return fristen.svAnmeldung(v.datum);
    if (key === 'svAbmeldung') return fristen.svAbmeldung(v.datum);
    if (key === 'nachweis') return fristen.nachweis(v.datum).erster;
    if (key === 'aenderung') return fristen.aenderung(v.datum);
    if (key === 'befristung') return fristen.befristung(v.datum);
    if (key === 'lohnsteuerbescheinigung') return fristen.lohnsteuerbescheinigung(v.datum);
    return '';
  }

  /* ---------- Semester (für die Immatrikulationsbescheinigung) ---------- */
  /* Sommersemester 01.04. bis 30.09., Wintersemester 01.10. bis 31.03. */
  function semester(s) {
    var j = Number(s.slice(0, 4)), md = s.slice(5);
    if (md >= '04-01' && md <= '09-30') return { name: 'Sommersemester ' + j, von: j + '-04-01', bis: j + '-09-30' };
    var start = md >= '10-01' ? j : j - 1;
    return { name: 'Wintersemester ' + start + '/' + String(start + 1).slice(2), von: start + '-10-01', bis: (start + 1) + '-03-31' };
  }
  /* Bis wann gilt die Bescheinigung, die vorliegt? Danach braucht es eine neue für das nächste Semester.
     lage: fehlt (Semester läuft schon ohne Bescheinigung), bald (in den nächsten 30 Tagen fällig) oder ok. */
  function imma(p, heute) {
    var bis = p.immaBis || '';
    if (!bis) { var jetztSem = semester(jetzt(heute)); return { lage: 'fehlt', naechstes: jetztSem, faellig: jetztSem.von, bis: '' }; }
    var naechstes = semester(plusTage(bis, 1)), n = tage(naechstes.von, heute);
    return { lage: n <= 0 ? 'fehlt' : (n <= 30 ? 'bald' : 'ok'), naechstes: naechstes, faellig: naechstes.von, bis: bis };
  }
  function immaVerlaengert(p, heute) { return imma(p, heute).naechstes.bis; }

  /* ---------- Phasen ---------- */
  var PHASEN = {
    Eintritt: [['pre', 'Vor dem ersten Tag'], ['tag1', 'Erster Tag'], ['woche1', 'Erste Woche'], ['orient', 'Orientierung'], ['integ', 'Bis Ende der Probezeit']],
    Austritt: [['meldung', 'Austritt steht fest'], ['uebergabe', 'Übergabe'], ['letzter', 'Letzter Tag'], ['nach', 'Nachbereitung']],
    Wechsel: [['vor', 'Vorbereitung'], ['tag', 'Tag des Wechsels'], ['nach', 'Danach']]
  };
  /* Wann wurde der Vorgang gemeldet? Daran hängen die ersten Schritte beim Austritt. */
  function gemeldet(v) { return v.gemeldet || ((v.verlauf || [])[0] || [])[0] || v.datum; }
  /* Die Phasen eines Vorgangs mit Zeitraum und Lage (vorbei, jetzt, kommt). Ein leeres „von“ oder „bis“ heißt: offen. */
  function phasen(v, p, heute) {
    var s = v.datum, h = jetzt(heute), roh;
    if (v.art === 'Eintritt') {
      var drei = plusTage(plusMonate(s, 3), -1), probe = probezeitEnde(s, (p || {}).probezeit || 0);
      roh = [['', plusTage(s, -1)], [s, s], [plusTage(s, 1), plusTage(s, 7)], [plusTage(s, 8), drei], [plusTage(drei, 1), probe > drei ? probe : '-']];
    } else if (v.art === 'Austritt') {
      var g = gemeldet(v), ende = plusTage(g, 7) < s ? plusTage(g, 7) : plusTage(s, -1);
      roh = [['', ende], [plusTage(ende, 1), plusTage(s, -1)], [s, s], [plusTage(s, 1), '']];
    } else {
      roh = [['', plusTage(s, -1)], [s, s], [plusTage(s, 1), '']];
    }
    return PHASEN[v.art].map(function (ph, i) {
      var von = roh[i][0], bis = roh[i][1];
      return { key: ph[0], name: ph[1], von: von, bis: bis, lage: bis && h > bis ? 'vorbei' : (von && h < von ? 'kommt' : 'jetzt') };
    }).filter(function (ph) { return ph.bis !== '-' && !(ph.von && ph.bis && ph.von > ph.bis); });
  }
  /* In welcher Phase steht der Vorgang heute? Nach der letzten Phase: key „ende“. */
  function phaseJetzt(v, p, heute) {
    var liste = phasen(v, p, heute), da = liste.filter(function (ph) { return ph.lage === 'jetzt'; })[0];
    if (da) { var i = liste.indexOf(da); return { key: da.key, name: da.name, bis: da.bis, naechste: liste[i + 1] || null }; }
    return { key: 'ende', name: 'Zeitplan durchlaufen', bis: '', naechste: null };
  }

  /* Zeitplan nach Phase filtern. wahl ist ein Phasen-Schlüssel oder 'alle'. Ohne gültige Wahl gilt die laufende Phase.
     Die Zahlen an „Wer ist dran?“ und „Nur Pflichtschritte“ beziehen sich auf die gewählte Phase.
     „frueher“ sind offene Schritte aus Phasen davor, damit nichts Liegengebliebenes aus dem Blick gerät. */
  function phasenAuswahl(aufg, keys, jetzt, wahl, wer, nurPflicht) {
    if (wahl !== 'alle' && keys.indexOf(wahl) < 0) {
      wahl = keys.indexOf(jetzt) >= 0 && aufg.some(function (t) { return t.phase === jetzt; }) ? jetzt : 'alle';
    }
    var idx = keys.indexOf(wahl), passt = function (t) { return (wer === 'Alle' || !wer || t.wer === wer) && (!nurPflicht || t.pflicht); };
    var basis = wahl === 'alle' ? aufg : aufg.filter(function (t) { return t.phase === wahl; });
    var frueher = wahl === 'alle' ? [] : aufg.filter(function (t) { return keys.indexOf(t.phase) < idx && !t.erledigt && passt(t); });
    return { wahl: wahl, basis: basis, sicht: basis.filter(passt), frueher: frueher };
  }

  /* ---------- Personen ---------- */
  function person(d, id) {
    id = Number(id);
    for (var i = 0; i < d.personen.length; i++) if (d.personen[i].id === id) return d.personen[i];
    return null;
  }
  function name(d, id) { var p = person(d, id); return p ? p.vorname + ' ' + p.nachname : ''; }
  function kuerzel(p) { return p ? ((p.vorname || '?').charAt(0) + (p.nachname || '').charAt(0)).toUpperCase() : '?'; }
  /* Macht aus einem Namen den Teil vor dem @: Umlaute und ß umwandeln, Akzente entfernen. */
  function mailTeil(s) {
    return String(s || '').toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
      .normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9-]+/g, '').replace(/^-+|-+$/g, '');
  }
  /* Erfundene Mail-Endung, solange die Seite öffentlich ist. */
  var DOMAIN = '@nordlicht.example';
  function vornamen(vor) { return String(vor || '').trim().split(/\s+/).filter(Boolean); }
  /* Die übliche Adresse: erster Vorname, Punkt, Nachname. */
  function anmeldename(vor, nach) { return (mailTeil(vornamen(vor)[0]) || 'vorname') + '.' + (mailTeil(nach) || 'nachname') + DOMAIN; }
  function adresse(p) { return p.mail || anmeldename(p.vorname, p.nachname); }
  /* Sucht eine freie Adresse. Ist die übliche vergeben, kommt erst der zweite Vorname dazu, dann eine Zahl. */
  function freieAdresse(d, vor, nach, ausserId) {
    var belegt = {};
    d.personen.forEach(function (p) { if (p.id !== ausserId) belegt[adresse(p)] = true; });
    var basis = anmeldename(vor, nach), v = vornamen(vor);
    if (!belegt[basis]) return { adresse: basis, basis: basis, vergeben: false };
    if (v.length > 1 && mailTeil(v[1])) {
      var zwei = mailTeil(v[0]) + '.' + mailTeil(v[1]) + '.' + (mailTeil(nach) || 'nachname') + DOMAIN;
      if (!belegt[zwei]) return { adresse: zwei, basis: basis, vergeben: true };
    }
    for (var n = 2; n < 100; n++) {
      var mit = basis.replace('@', n + '@');
      if (!belegt[mit]) return { adresse: mit, basis: basis, vergeben: true };
    }
    return { adresse: basis, basis: basis, vergeben: true };
  }
  function lizenzen(typ) {
    /* Standard laut IT: Microsoft 365 E5 für alle. */
    return typ ? [{ name: 'Microsoft 365 E5', text: 'Outlook, Teams, Word, Excel' }] : [];
  }
  /* Aus den festen Werten ergeben sich die Gruppen von selbst. */
  function zugehoerigkeit(p) {
    if (!p || !p.unternehmen) return [];
    var g = [{ name: 'Alle bei ' + p.unternehmen, grund: 'Unternehmen' }];
    if (p.team) g.push({ name: 'Team ' + p.team, grund: 'Team' });
    if (p.buero && p.modell !== 'Homeoffice') g.push({ name: 'Büro ' + p.buero, grund: 'Büro' });
    if (p.modell === 'Homeoffice') g.push({ name: 'Homeoffice', grund: 'Arbeitsmodell' });
    if (p.typ) g.push({ name: p.typ === 'Mitarbeiter' ? 'Mitarbeitende' : p.typ, grund: 'Mitarbeitertyp' });
    return g;
  }

  /* ---------- Prüfregeln für Eingaben ---------- */
  function sauber(s) { return String(s || '').replace(/\s+/g, ' ').trim(); }
  /* Namen: Buchstaben, dazu Bindestrich, Apostroph und Leerzeichen. */
  function nameOk(s) { return /^[A-Za-zÀ-ÖØ-öø-ÿĀ-ž]+([ '’-][A-Za-zÀ-ÖØ-öø-ÿĀ-ž]+)*$/.test(sauber(s)); }
  /* Vorschlag mit großem Anfangsbuchstaben. '' heißt: passt schon. */
  function nameVorschlag(s) { var t = sauber(s); if (!t || !nameOk(t)) return ''; var v = t.charAt(0).toLocaleUpperCase('de') + t.slice(1); return v === t ? '' : v; }
  function mailOk(s) { var t = sauber(s); return t.length <= 254 && /^[A-Za-z0-9._%+-]+@([A-Za-z0-9-]+\.)+[A-Za-z]{2,}$/.test(t) && t.indexOf('..') < 0 && !/^\.|\.@/.test(t); }
  /* Mobilnummer mit Ländervorwahl. Eine führende 0 wird durch die Vorwahl des Landes ersetzt. */
  function mobil(s, land) {
    var t = sauber(s);
    if (!t) return { ok: true, wert: '' };
    if (!/^[+0-9 ()\/.-]+$/.test(t)) return { ok: false, wert: '', grund: 'zeichen' };
    var plus = t.charAt(0) === '+', z = t.replace(/\(0\)/g, '').replace(/\D/g, '');
    var vw = (KP.LISTEN.vorwahl || {})[land] || '49';
    if (!plus && z.indexOf('00') === 0) { z = z.slice(2); plus = true; }
    if (!plus) { if (z.charAt(0) !== '0') return { ok: false, wert: '', grund: 'vorwahl' }; z = vw + z.slice(1); }
    if (!/^[1-9]\d{7,14}$/.test(z)) return { ok: false, wert: '', grund: 'laenge' };
    var alle = Object.keys(KP.LISTEN.vorwahl || {}).map(function (k) { return KP.LISTEN.vorwahl[k]; }).sort(function (a, b) { return b.length - a.length; });
    var code = alle.filter(function (c) { return z.indexOf(c) === 0; })[0];
    return { ok: true, wert: '+' + (code ? code + ' ' + z.slice(code.length) : z) };
  }
  /* Seriennummer: Großbuchstaben, Ziffern und Bindestrich. */
  function snForm(s) { return sauber(s).toUpperCase().replace(/\s+/g, ''); }
  function snOk(s) { return /^[A-Z0-9]+(-[A-Z0-9]+)*$/.test(s) && s.length >= 3 && s.length <= 30; }
  /* Welche Büros gibt es in einem Land? */
  function buerosFuer(land) { var m = KP.LISTEN.bueroLand || {}; return KP.LISTEN.bueros.filter(function (b) { return (m[b] || []).indexOf(land) >= 0; }); }
  function bueroPasst(land, buero) { return !buero || buerosFuer(land).indexOf(buero) >= 0; }

  /* ---------- Zuständiges Büro (Feedback 18) ----------
     Jede Person gehört zu einem Büro, auch im Homeoffice. Maßgeblich ist das Unternehmen, das sie bezahlt: sein Stammbüro.
     Wer vor Ort arbeitet und das Stammbüro liegt in einem anderen Land, bekommt das erste Büro im eigenen Land vorgeschlagen.
     Weicht Personal vom Vorschlag ab, braucht es eine kurze Begründung. */
  function bueroText(b) { return (KP.LISTEN.bueroName || {})[b] || b || ''; }
  function stammbuero(d, u) {
    var e = (d && d.einstellungen && d.einstellungen.stammbuero) || {};
    return e[u] || (KP.LISTEN.stammbuero || {})[u] || KP.LISTEN.bueros[0];
  }
  function bueroVon(d, p) { return !p ? '' : (p.buero || stammbuero(d, p.unternehmen)); }
  function bueroVorschlag(d, u, land, modell) {
    if (!u) return '';
    var s = stammbuero(d, u), im = buerosFuer(land);
    return modell && modell !== 'Homeoffice' && im.length && im.indexOf(s) < 0 ? im[0] : s;
  }
  function bueroGrundNoetig(d, u, land, modell, buero) { return !!(u && buero && buero !== bueroVorschlag(d, u, land, modell)); }
  /* Fehlt ein Gerät in einem Büro und ist es woanders frei, schlägt Kontor das Verschieben vor: das Büro mit den meisten freien Geräten. */
  function verschiebenVorschlag(geraete, nach, art, anzahl) {
    anzahl = anzahl || 1;
    var frei = {};
    (geraete || []).forEach(function (g) { if (g.status === 'Frei' && !g.pid && (g.art === art || teilVon(g) === art) && g.buero && g.buero !== nach) frei[g.buero] = (frei[g.buero] || 0) + 1; });
    var von = Object.keys(frei).filter(function (b) { return frei[b] >= anzahl; }).sort(function (a, b) { return frei[b] - frei[a] || KP.LISTEN.bueros.indexOf(a) - KP.LISTEN.bueros.indexOf(b); })[0];
    return von ? { von: von, nach: nach, art: art, frei: frei[von] } : null;
  }
  function verschiebenSatz(v) {
    if (!v) return '';
    var name = v.frei === 1 ? v.art : ((KP.LISTEN.geraeteMehrzahl || {})[v.art] || v.art);
    return 'In ' + v.von + (v.frei === 1 ? ' ist 1 ' : ' sind ' + v.frei + ' ') + name + ' frei. Verschieben statt bestellen?';
  }

  /* ---------- Ausstattung je Team und Inventar je Büro (Feedback 4 und 15) ----------
     Jedes Team hat eine feste Vorlage: Gerät, Zubehör, besondere Programme. Ein Teil ist zum Beispiel „Laptop Windows“ oder „Monitor“.
     Kontor gleicht die Vorlage mit den freien Geräten im zuständigen Büro ab. Was da ist, wird reserviert, der Rest bestellt. */
  var STANDARD_MODELL = { 'Laptop Windows': 'ThinkPad T14', MacBook: 'MacBook Air 13', Monitor: 'Dell P2723', Headset: 'Jabra Evolve2 65', Dockingstation: 'Lenovo USB-C Dock', 'Maus und Tastatur': 'Logitech MK295', Handy: 'iPhone 15' };
  function vorlage(d, team) {
    var eigen = d && d.ausstattung && d.ausstattung[team];
    return eigen || (KP.AUSSTATTUNG || {})[team] || { geraet: 'Laptop Windows', zubehoer: ['Monitor', 'Headset'], software: '' };
  }
  function teileVon(v) { return (v && v.geraet && v.geraet !== 'Kein Gerät' ? [v.geraet] : []).concat((v && v.zubehoer) || []); }
  function teilArt(teil) { return teil === 'Laptop Windows' || teil === 'MacBook' ? 'Laptop' : teil; }
  function teilVon(g) { return g.art === 'Laptop' ? (/^MacBook/.test(g.modell || '') ? 'MacBook' : 'Laptop Windows') : g.art; }
  function standardModell(teil) { return STANDARD_MODELL[teil] || teil; }
  /* Liegt das Gerät frei im Lager dieses Büros? */
  function imLager(g, buero) { return g.status === 'Frei' && !g.pid && (g.buero || KP.LISTEN.bueros[0]) === buero; }
  /* Vorlage gegen das Lager des Büros: was ist da (mit Gerät), was fehlt. Jedes Gerät zählt nur einmal. */
  function abgleich(d, teile, buero) {
    var frei = (d.geraete || []).filter(function (g) { return imLager(g, buero); }), belegt = {}, vorhanden = [], fehlt = [];
    teile.forEach(function (teil) {
      var g = frei.filter(function (x) { return !belegt[x.id] && teilVon(x) === teil; })[0];
      if (g) { belegt[g.id] = true; vorhanden.push({ teil: teil, id: g.id }); } else fehlt.push(teil);
    });
    return { buero: buero, vorhanden: vorhanden, fehlt: fehlt };
  }
  function abgleichSatz(a) {
    var ort = 'Im Büro ' + a.buero;
    if (!a.vorhanden.length && !a.fehlt.length) return 'Laut Vorlage braucht es kein Gerät.';
    if (!a.fehlt.length) return 'Nicht nötig, alles ist im Büro ' + a.buero + ' vorhanden.';
    return (a.vorhanden.length ? ort + ' vorhanden: ' + a.vorhanden.map(function (x) { return x.teil; }).join(', ') + '. ' : 'Im Büro ' + a.buero + ' ist davon nichts frei. ') + 'Wird bestellt: ' + a.fehlt.join(', ') + '.';
  }
  /* Was ändert sich bei einem Teamwechsel? */
  function vorlagenVergleich(alt, neu) {
    var a = teileVon(alt), n = teileVon(neu);
    var rest = a.slice(), dazu = [];
    n.forEach(function (t) { var i = rest.indexOf(t); if (i >= 0) rest.splice(i, 1); else dazu.push(t); });
    return { dazu: dazu, zurueck: rest };
  }
  /* Am ersten Tag wird aus „Reserviert“ „Ausgegeben“. Gibt die Geräte zurück, die umgestellt werden. */
  function ersterTagFaellig(d, heute) {
    var h = jetzt(heute);
    return (d.geraete || []).filter(function (g) { var p = g.status === 'Reserviert' && person(d, g.pid); return p && p.eintritt <= h; });
  }
  /* Wo steht ein Gerät? Im Büro, oder zuhause bei jemandem im Homeoffice. */
  function geraetOrt(d, g) {
    var p = g.pid ? person(d, g.pid) : null;
    if (p && p.modell === 'Homeoffice' && (g.status === 'Ausgegeben' || g.status === 'Unterwegs' || g.status === 'Rückgabe offen')) return 'Homeoffice';
    return g.buero || (p ? bueroVon(d, p) : KP.LISTEN.bueros[0]);
  }
  /* Welchen Status sieht die angemeldete Person? „Rückgabe offen“ verrät einen Austritt. Wer den Austritt nicht sehen darf, sieht „Ausgegeben“. */
  function geraetStatus(d, g) {
    if (g.status !== 'Rückgabe offen') return g.status;
    var a = (d.vorgaenge || []).filter(function (v) { return v.art === 'Austritt' && v.pid === g.pid; })[0];
    return a && darfSehen(d, a) ? g.status : 'Ausgegeben';
  }
  var G_SPALTEN = { frei: ['Frei'], reserviert: ['Reserviert'], ausgegeben: ['Ausgegeben', 'Unterwegs', 'Rückgabe offen'], bestellen: ['Zu bestellen', 'Bestellt', 'Vorbereitet', 'Unterwegs zwischen Büros'] };
  /* Zahlen je Ort und Art: frei, reserviert, ausgegeben, zu bestellen. */
  function geraeteZahlen(d, liste) {
    var orte = KP.LISTEN.bueros.concat(['Homeoffice']), z = {};
    orte.forEach(function (o) { z[o] = { gesamt: { frei: 0, reserviert: 0, ausgegeben: 0, bestellen: 0 }, arten: {} }; });
    (liste || d.geraete).forEach(function (g) {
      var o = geraetOrt(d, g), st = geraetStatus(d, g), sp = Object.keys(G_SPALTEN).filter(function (k) { return G_SPALTEN[k].indexOf(st) >= 0; })[0];
      if (!z[o] || !sp) return;
      var a = z[o].arten[g.art] = z[o].arten[g.art] || { frei: 0, reserviert: 0, ausgegeben: 0, bestellen: 0 };
      a[sp]++; z[o].gesamt[sp]++;
    });
    return z;
  }
  /* Filter der Geräteliste. f = { buero: [], art: [], status: [], q: '' }. Leere Listen heißen: egal. */
  function geraeteFiltern(d, liste, f) {
    var q = String(f.q || '').trim().toLowerCase();
    return liste.filter(function (g) {
      var st = geraetStatus(d, g);
      if (f.buero && f.buero.length && f.buero.indexOf(geraetOrt(d, g)) < 0) return false;
      if (f.art && f.art.length && f.art.indexOf(g.art) < 0) return false;
      if (f.status && f.status.length && f.status.indexOf(st) < 0) return false;
      if (q && (g.art + ' ' + g.modell + ' ' + g.sn + ' ' + (g.pid ? personName(d, g.pid) : 'Lager')).toLowerCase().indexOf(q) < 0) return false;
      return true;
    });
  }
  /* Einkauf nötig: Teile, die für kommende Eintritte noch bestellt werden müssen, je Büro. Mit „tage“ nur Eintritte bis dahin. */
  function einkauf(d, tage, heute) {
    var h = jetzt(heute), bis = tage ? plusTage(h, tage) : '9999-12-31', je = {};
    (d.geraete || []).forEach(function (g) {
      if (g.status !== 'Zu bestellen' || !g.pid) return;
      var p = person(d, g.pid);
      if (!p || p.eintritt < h || p.eintritt > bis || !darfPerson(d, p)) return;
      var b = g.buero || bueroVon(d, p), e = je[b] = je[b] || { buero: b, personen: {}, teile: {} };
      var t = teilVon(g); e.teile[t] = (e.teile[t] || 0) + 1;
      var pe = e.personen[p.id] = e.personen[p.id] || { pid: p.id, name: p.vorname + ' ' + p.nachname, start: p.eintritt, teile: [], ids: [] };
      pe.teile.push(t); pe.ids.push(g.id);
    });
    return KP.LISTEN.bueros.filter(function (b) { return je[b]; }).map(function (b) {
      var e = je[b];
      return { buero: b, teile: e.teile, personen: Object.keys(e.personen).map(function (k) { return e.personen[k]; }).sort(function (a, c) { return a.start < c.start ? -1 : 1; }) };
    });
  }

  /* ---------- Zeitplan ---------- */
  /* Gilt ein Schritt für diesen Vorgang? */
  function passt(bed, v, p) {
    var d = v.d || {};
    var mitGeraet = !!d.geraet && d.geraet !== 'Kein Gerät';
    if (!bed) return true;
    if (bed === 'geraet') return v.art === 'Eintritt' ? mitGeraet : (v.art === 'Austritt' ? d.geraete !== false : true);
    if (bed === 'homeoffice') return p.modell === 'Homeoffice' && mitGeraet;
    if (bed === 'student') return p.typ === 'Werkstudent';
    if (bed === 'probezeit') return p.probezeit > 0;
    if (bed === 'notiz') return !!d.notiz;
    if (bed === 'shared') return d.postfach === 'shared';
    /* Angestellt bei uns, mit Lohnabrechnung in Deutschland: fest Angestellte und Werkstudenten. */
    if (bed === 'angestellt') return p.typ === 'Mitarbeiter' || p.typ === 'Werkstudent';
    if (bed === 'intern') return p.typ !== 'Freelancer';
    /* Wir fragen nicht nach der Staatsangehörigkeit. Der Schritt kommt nur, wenn eine Erlaubnis nötig oder noch unklar ist. */
    if (bed === 'erlaubnis') return (d.erlaubnis === 'ja' || d.erlaubnis === 'offen') && (p.typ === 'Mitarbeiter' || p.typ === 'Werkstudent');
    if (bed === 'freelancer') return p.typ === 'Freelancer';
    if (bed === 'eor') return p.typ === 'EOR';
    if (bed === 'befristet') return !!p.befristetBis && (p.typ === 'Mitarbeiter' || p.typ === 'Werkstudent');
    if (bed === 'zuhause') return (p.modell === 'Homeoffice' || p.modell === 'Hybrid') && p.typ !== 'Freelancer';
    if (bed === 'schrift') return (d.austrittArt === 'Kündigung' || d.austrittArt === 'Aufhebungsvertrag') && p.typ !== 'Freelancer' && p.typ !== 'EOR';
    if (bed === 'agentur') return d.austrittArt !== 'Ruhestand' && (p.typ === 'Mitarbeiter' || p.typ === 'Werkstudent');
    /* Beschäftigungsart, Alter und die Folgen eines Wechsels. Die Regeln dazu stehen in regeln.js. */
    var RG = window.KP.regeln, ar = RG ? RG.artVon(p) : '', fo = d.folgen || {};
    if (bed === 'azubi') return ar === 'azubi';
    if (bed === 'schueler') return ar === 'schuelerpraktikum';
    if (bed === 'schulOffen') return ar === 'azubi' && p.schulForm === 'offen';
    if (bed === 'jugend') return !!RG && ar !== 'schuelerpraktikum' && RG.unter18(p.geburt, v.datum);
    if (bed === 'jugendNach') return !!RG && RG.unter18(p.geburt, plusMonate(v.datum, 12));
    if (bed === 'minijob') return ar === 'minijob';
    if (bed === 'kasse') return (p.typ === 'Mitarbeiter' || p.typ === 'Werkstudent') && ar !== 'minijob' && ar !== 'schuelerpraktikum';
    if (bed === 'pflichtpraktikum') return ar === 'praktikum' && p.praktikumArt === 'pflicht';
    if (bed === 'praktikumFrei') return ar === 'praktikum' && p.praktikumArt !== 'pflicht';
    if (bed === 'xArbeitszeit') return !!fo.arbeitszeit;
    if (bed === 'xArt') return !!fo.art;
    if (bed === 'xStunden') return !!fo.stunden && !fo.art;
    if (bed === 'xUebernahme') return !!fo.uebernahme;
    if (bed === 'xStudentEnde') return !!fo.studentEnde;
    if (bed === 'xStudentNeu') return !!fo.studentNeu;
    if (bed === 'xMinijob') return !!fo.minijobNeu || !!fo.minijobEnde;
    return true;
  }
  /* Wann ist ein Schritt fällig?
     „soll“ ist der rechnerische Tag. Fällt er auf ein Wochenende oder einen Feiertag, wird er verlegt:
     Schritte vor dem Bezugstag auf den Werktag davor, Schritte danach auf den Werktag danach
     (ein Konto darf nicht gesperrt werden, bevor der letzte Arbeitstag vorbei ist). Schritte am Bezugstag selbst bleiben.
     Bezugstag ist der Stichtag des Vorgangs. Mit ab = 'probezeit' ist es das Ende der Probezeit, mit ab = 'meldung' der Tag der Meldung. */
  function verlegt(soll, davor, reg) {
    var grund = freierTag(soll, reg), datum = grund ? (davor ? werktagDavor(soll, reg) : werktagDanach(soll, reg)) : soll;
    return { datum: datum, soll: soll, grund: grund, frei: freieTage(soll, datum, reg) };
  }
  /* Alle freien Tage zwischen dem rechnerischen und dem verlegten Termin, damit der Hinweis stimmt:
     Fällt ein Schritt auf den 25.12., ist auch der 26.12. frei, und das gehört in den Satz. */
  function freieTage(soll, datum, reg) {
    var r = [], t = soll, schritt = datum < soll ? -1 : 1;
    while (t !== datum && r.length < 10) { r.push({ tag: t, grund: feiertag(t, reg) || wochenende(t) }); t = plusTage(t, schritt); }
    return schritt < 0 ? r.reverse() : r;
  }
  /* Kurzer Satz für den Zeitplan: „verschoben, weil der 25.12. (1. Weihnachtstag) und der 26.12. (2. Weihnachtstag) frei sind“. */
  function verlegtSatz(t) {
    var frei = t.frei && t.frei.length ? t.frei : [{ tag: t.soll, grund: t.grund }], wort = t.faellig < t.soll ? 'vorgezogen' : 'verschoben';
    var tag = function (x) { return x.tag.slice(8) + '.' + x.tag.slice(5, 7) + '.'; };
    if (frei.length === 1) { var w = frei[0].grund === 'Samstag' || frei[0].grund === 'Sonntag'; return wort + ', weil der ' + tag(frei[0]) + ' ein ' + (w ? frei[0].grund : 'Feiertag (' + frei[0].grund + ')') + ' ist'; }
    var teile = frei.map(function (x) { return tag(x) + ' (' + x.grund + ')'; });
    return wort + ', weil ' + teile.slice(0, -1).join(', ') + ' und ' + teile[teile.length - 1] + ' frei sind';
  }
  function faelligkeit(tageOffset, stichtag, p) {
    var reg = region(p);
    if (tageOffset === 'probezeit') return verlegt(plusTage(probezeitEnde(stichtag, p.probezeit || 6), -14), true, reg);
    var soll = plusTage(stichtag, tageOffset);
    return tageOffset === 0 ? { datum: soll, soll: soll, grund: '' } : verlegt(soll, tageOffset < 0, reg);
  }
  /* Der Termin eines Schritts aus der Checkliste für einen Vorgang. Hat der Schritt eine gesetzliche Frist,
     liegt er nie dahinter: Die Frist zieht ihn notfalls nach vorn, immer auf einen Werktag. */
  function termin(t, v, p) {
    var reg = region(p), f, frist = '';
    if (t.ab === 'probezeit') f = verlegt(plusTage(probezeitEnde(v.datum, p.probezeit || 6), t.tage), true, reg);
    else if (t.ab === 'meldung') { var soll = plusTage(gemeldet(v), t.tage); f = t.tage === 0 ? { datum: soll, soll: soll, grund: '' } : verlegt(soll, false, reg); }
    else f = faelligkeit(t.tage, v.datum, p);
    if (t.frist) {
      frist = fristFuer(t.frist, v);
      if (frist) { var spaetestens = werktagDavor(frist, reg); if (f.datum > spaetestens) f = { datum: spaetestens, soll: f.soll, grund: f.grund, gekappt: true }; }
    }
    f.frist = frist;
    return f;
  }
  /* Status eines Schritts: erledigt, ueberfaellig, heute, bald (in den nächsten 7 Tagen) oder geplant. */
  function lage(erledigt, faellig, heute) {
    if (erledigt) return 'erledigt';
    var n = tage(faellig, heute);
    return n < 0 ? 'ueberfaellig' : (n === 0 ? 'heute' : (n <= 7 ? 'bald' : 'geplant'));
  }
  /* ---------- Rollen ---------- */
  /* Im Prototyp lässt sich die Ansicht umschalten. In Kontor regelt das später die Anmeldung. */
  /* Rollen in Kontor. „Admin“ ist die Personalarbeit für genau ein Unternehmen: gleiche Rechte wie Personal, aber nur dort.
     Die Geschäftsführung sieht alles und hakt nichts ab. Mitarbeitende sehen nur das eigene Stammdatenblatt. „Neu“ ist die neue Person mit ihrem Fragebogen. */
  var ROLLEN = ['Personal', 'Geschaeftsfuehrung', 'Admin', 'Teamleitung', 'IT', 'Hardware', 'Lohn', 'Mitarbeitende', 'Neu'];
  function sicht(d) {
    var s = (d && d.sicht) || {}, r = ROLLEN.indexOf(s.rolle) >= 0 ? s.rolle : 'Personal';
    return { rolle: r === 'Admin' ? 'Personal' : r, anzeige: r, pid: Number(s.pid) || 0, unternehmen: r === 'Admin' ? (s.unternehmen || 'Pixelwerk') : '' };
  }
  /* Gehört die Person (oder beim Wechsel ihr neues Ziel) zum Unternehmen des Admins? Ohne Unternehmen gilt: ja. */
  function imUnternehmen(s, p, v) {
    if (!s.unternehmen) return true;
    if (!p) return false;
    return p.unternehmen === s.unternehmen || (!!v && v.art === 'Wechsel' && !!v.d && !!v.d.neu && v.d.neu.unternehmen === s.unternehmen);
  }
  function darfGeraet(d, g) {
    var s = sicht(d);
    if (!s.unternehmen) return true;
    var p = g.pid ? person(d, g.pid) : null;
    return !!p && !verborgen(d, p, 'Eintritt') && imUnternehmen(s, p);
  }
  /* Wer führt gerade ein Team? Alle, die bei jemandem als vorgesetzte Person stehen. */
  function leitungen(d) {
    var ids = {}; d.personen.forEach(function (p) { if (p.chef && !(p.austritt && p.austritt < KP.HEUTE)) ids[p.chef] = true; });
    return d.personen.filter(function (p) { return ids[p.id]; }).sort(function (a, b) { return a.nachname.localeCompare(b.nachname, 'de'); });
  }
  /* Gehört der Vorgang zum Team dieser Leitung? Beim Wechsel zählt auch die neue Leitung. */
  function imTeam(v, p, pid) { return !!pid && !!p && (p.chef === pid || (!!v && v.art === 'Wechsel' && !!v.d && !!v.d.neu && Number(v.d.neu.chef) === pid)); }
  /* ---------- Vertraulichkeit (Feedback 12) ----------
     Ein Vorgang kann vertraulich sein, bis er intern bekannt gegeben ist. Dann steht an ihm
     v.vertraulich = { bekannt: '', geplant: '', teamleitung: false, admin: false, freigabe: null }.
     Ohne dieses Feld oder mit Datum in „bekannt“ ist er intern bekannt und verhält sich wie jeder andere Vorgang.
     Solange er vertraulich ist, sehen ihn nur Personal und Geschäftsführung, die direkte Teamleitung nur, wenn sie eingeweiht ist,
     und der Admin des Unternehmens nur mit Freigabe. Für alle anderen gibt es ihn nicht: keine Liste, kein Zähler, kein Kalender.
     In Kontor muss diese Regel auf dem Server gelten, nicht nur in der Oberfläche. */
  function vertraulich(v) { return !!v && !!v.vertraulich && !v.vertraulich.bekannt; }
  function geheimOffen(d, v, p) {
    if (!vertraulich(v)) return true;
    var s = sicht(d), c = v.vertraulich;
    if (s.anzeige === 'Admin') return !!c.admin && imUnternehmen(s, p || person(d, v.pid), v);
    if (s.rolle === 'Personal' || s.rolle === 'Geschaeftsfuehrung') return true;
    if (s.rolle === 'Teamleitung') return !!c.teamleitung && imTeam(v, p || person(d, v.pid), s.pid);
    return false;
  }
  /* Hat die Person einen Vorgang dieser Art, den die angemeldete Rolle nicht sehen darf? */
  function verborgen(d, p, art) {
    return !!p && (d.vorgaenge || []).some(function (v) { return v.pid === p.id && (!art || v.art === art) && !geheimOffen(d, v, p); });
  }
  /* ---------- Personen filtern (Feedback 13) ----------
     wert(p, k) liefert für k = u, team, buero, art einen Text, für status eine Liste der passenden Status und für text den Suchtext.
     Jede Zahl an einem Filter zählt, was mit allen anderen Filtern übrig bleibt. So stimmt sie, egal wie man kombiniert. */
  var P_FACETTEN = ['u', 'team', 'buero', 'art'];
  function personenFilter(liste, f, wert) {
    var q = String(f.q || '').trim().toLowerCase(), zahlen = { status: {} };
    P_FACETTEN.forEach(function (k) { zahlen[k] = {}; });
    var zeilen = liste.map(function (p) { var o = { p: p, status: wert(p, 'status'), text: String(wert(p, 'text')).toLowerCase() }; P_FACETTEN.forEach(function (k) { o[k] = wert(p, k); }); return o; });
    function passt(o, ohne) {
      if (ohne !== 'status' && f.status && f.status !== 'Alle' && o.status.indexOf(f.status) < 0) return false;
      for (var i = 0; i < P_FACETTEN.length; i++) { var k = P_FACETTEN[i]; if (k !== ohne && f[k] && f[k].length && f[k].indexOf(o[k]) < 0) return false; }
      return !q || o.text.indexOf(q) >= 0;
    }
    var treffer = [];
    zeilen.forEach(function (o) {
      if (passt(o)) treffer.push(o.p);
      if (passt(o, 'status')) o.status.forEach(function (st) { zahlen.status[st] = (zahlen.status[st] || 0) + 1; });
      P_FACETTEN.forEach(function (k) { if (passt(o, k)) zahlen[k][o[k]] = (zahlen[k][o[k]] || 0) + 1; });
    });
    return { treffer: treffer, zahlen: zahlen };
  }
  var P_SORT = { name: 'Name', team: 'Team', unternehmen: 'Unternehmen', eintritt: 'Eintritt, neueste zuerst' };
  function personenSortieren(liste, sort) {
    var nm = function (p) { return (p.nachname + ' ' + p.vorname).toLowerCase(); };
    var vgl = function (a, b) { return a < b ? -1 : a > b ? 1 : 0; };
    return liste.slice().sort(function (a, b) {
      if (sort === 'team') return vgl(a.team, b.team) || vgl(nm(a), nm(b));
      if (sort === 'unternehmen') return vgl(a.unternehmen, b.unternehmen) || vgl(nm(a), nm(b));
      if (sort === 'eintritt') return vgl(b.eintritt || '', a.eintritt || '') || vgl(nm(a), nm(b));
      return vgl(nm(a), nm(b));
    });
  }
  /* Name einer Person, außer sie tritt vertraulich ein und die Rolle darf das nicht wissen. Dann leer. */
  function personName(d, pid) { var p = person(d, pid); return !p || verborgen(d, p, 'Eintritt') ? '' : p.vorname + ' ' + p.nachname; }
  /* Der letzte Tag, so wie ihn die angemeldete Rolle sehen darf. Bei einem vertraulichen Austritt: keiner. */
  function austrittVon(d, p) { return p && p.austritt && !verborgen(d, p, 'Austritt') ? p.austritt : ''; }
  /* Werktage nach heute bis zum Tag selbst. Morgen ist 1, heute oder früher 0. */
  function werktageBis(bis, reg, heute) {
    var h = jetzt(heute), n = 0, t = h;
    while (t < bis && n < 400) { t = plusTage(t, 1); if (werktag(t, reg)) n++; }
    return n;
  }
  var GEHEIM_WARNUNG = 5;
  /* Rückt bei einem vertraulichen Vorgang ein Schritt von IT, Hardware oder Lohn näher (weniger als 5 Werktage),
     muss Personal handeln. Gibt den ersten solchen Schritt zurück, sonst null. */
  function geheimWarnung(d, v, heute) {
    if (!vertraulich(v)) return null;
    var p = person(d, v.pid) || {}, reg = region(p);
    var t = aufgaben(d, v, null, heute).filter(function (x) { return !x.erledigt && (x.wer === 'IT' || x.wer === 'Hardware' || x.wer === 'Lohn') && werktageBis(x.faellig, reg, heute) < GEHEIM_WARNUNG; })[0];
    if (!t) return null;
    var wer = t.wer === 'IT' ? 'Die IT' : (t.wer === 'Hardware' ? 'Das Hardware-Team' : 'Die Lohnbuchhaltung');
    var was = v.art === 'Austritt' ? 'den Austritt' : (v.art === 'Eintritt' ? 'den Eintritt' : 'den Wechsel');
    var an = t.wer === 'IT' ? 'die IT' : (t.wer === 'Hardware' ? 'das Hardware-Team' : 'die Lohnbuchhaltung');
    return { schritt: t, wer: t.wer, faellig: t.faellig, text: wer + ' braucht diese Info bis ' + lang(t.faellig) + ' (' + t.text + '). Gib ' + was + ' frei oder sprich ' + an + ' direkt an.' };
  }
  /* Wer sieht einen vertraulichen Vorgang nach der Bekanntgabe zusätzlich? Für die Rückfrage vor „Jetzt als bekannt markieren“. */
  function nachBekanntgabe(d, v) {
    var p = person(d, v.pid) || {}, a = aufgaben(d, v), wer = [];
    if (p.chef && !(v.vertraulich || {}).teamleitung) wer.push('die Teamleitung ' + name(d, p.chef));
    if (v.art === 'Wechsel' && v.d && v.d.neu && Number(v.d.neu.chef) && Number(v.d.neu.chef) !== p.chef) wer.push('die neue Teamleitung ' + name(d, Number(v.d.neu.chef)));
    ['IT', 'Hardware', 'Lohn'].forEach(function (r) { if (a.some(function (t) { return t.wer === r; })) wer.push(r === 'IT' ? 'die IT' : (r === 'Hardware' ? 'das Hardware-Team' : 'die Lohnbuchhaltung')); });
    if (!(v.vertraulich || {}).admin && p.unternehmen) wer.push('der Admin von ' + p.unternehmen);
    wer.push('alle Mitarbeitenden auf ihrer Seite „Wer kommt, wer geht“');
    return wer;
  }
  /* Was alle Mitarbeitenden sehen dürfen: wer bald anfängt und wer geht, sobald es bekannt ist. Nur Name, Team und Datum. */
  function oeffentlich(d, heute) {
    var h = jetzt(heute), von = plusTage(h, -14), bis = plusTage(h, 90);
    return (d.vorgaenge || []).filter(function (v) { return (v.art === 'Eintritt' || v.art === 'Austritt') && !vertraulich(v) && v.datum >= von && v.datum <= bis && person(d, v.pid); })
      .map(function (v) { var p = person(d, v.pid); return { art: v.art, datum: v.datum, pid: p.id, name: p.vorname + ' ' + p.nachname, vorname: p.vorname, nachname: p.nachname, team: p.team, position: p.position }; })
      .sort(function (a, b) { return a.datum < b.datum ? -1 : a.datum > b.datum ? 1 : 0; });
  }
  /* Eine Teamleitung sieht nur ihr Team. Alle anderen Rollen sehen jeden Vorgang. */
  /* Wer sieht einen Vorgang? Personal alle. Die Teamleitung die aus ihrem Team. IT, Hardware und Lohn nur die, in denen ein eigener Schritt steht. Die neue Person keinen.
     Vor allem anderen gilt die Vertraulichkeit. */
  function darfSehen(d, v, p) {
    var s = sicht(d);
    if (s.rolle === 'Neu' || s.rolle === 'Mitarbeitende') return false;
    if (!geheimOffen(d, v, p)) return false;
    if (s.rolle === 'Teamleitung') return imTeam(v, p || person(d, v.pid), s.pid);
    if (s.rolle === 'Personal') return imUnternehmen(s, p || person(d, v.pid), v);
    if (s.rolle === 'Geschaeftsfuehrung') return true;
    return aufgaben(d, v).some(function (t) { return t.wer === s.rolle; });
  }
  function darfPerson(d, p) {
    var s = sicht(d);
    if (s.rolle === 'Neu' || s.rolle === 'Mitarbeitende') return !!p && p.id === s.pid;
    /* Wer vertraulich eintritt, existiert für die anderen noch nicht. */
    if (verborgen(d, p, 'Eintritt')) return false;
    if (s.unternehmen) return imUnternehmen(s, p);
    return s.rolle !== 'Teamleitung' || (!!p && (p.chef === s.pid || p.id === s.pid));
  }
  /* Darf die Rolle diesen Schritt abhaken? Personal hakt auch für das Team ab, alle anderen nur das Eigene. */
  function eigenFuer(d, wer, v, p, key) {
    var s = sicht(d);
    if (s.rolle === 'Personal') return wer === 'Personal' || wer === 'Team';
    if (s.rolle === 'Geschaeftsfuehrung' || s.rolle === 'Mitarbeitende' || s.rolle === 'Neu') return false;
    if (s.rolle === 'Teamleitung') return wer === 'Team' && imTeam(v, p, s.pid) && (!nurNeueLeitung(v, p, key) || Number(v.d.neu.chef) === s.pid);
    return wer === s.rolle;
  }
  /* Beim Wechsel in ein anderes Team weist nur die neue Teamleitung in die neuen Aufgaben ein. So entschieden am 03.12.2026. */
  function nurNeueLeitung(v, p, key) { return !!v && v.art === 'Wechsel' && key === 'unterweisung' && !!v.d && !!v.d.neu && Number(v.d.neu.chef) > 0 && !!p && Number(v.d.neu.chef) !== p.chef; }
  /* Auf welche Schritte anderer wartet eine Rolle? IT, Hardware und Lohn sehen im Zeitplan nur ihre eigenen Schritte und diese hier.
     So entschieden am 03.12.2026. Schritte wie die Entscheidung zur Probezeit bleiben damit bei Personal und Teamleitung. */
  var WARTET = {
    Eintritt: { IT: ['vertrag', 'signatur', 'einrichten', 'versand'], Hardware: ['vertrag', 'signatur', 'konto'], Lohn: ['vertrag', 'signatur', 'unterlagen', 'fbPruefen'] },
    Austritt: { IT: ['kuendigung', 'kenjo'], Hardware: ['rueckgabeTermin'], Lohn: ['kuendigung', 'kenjo', 'lohnInfo', 'urlaub'] },
    Wechsel: { IT: ['vertrag', 'info'], Hardware: ['info', 'attribute'], Lohn: ['vertrag', 'lohn'] }
  };
  function schrittSichtbar(d, v, t) {
    var r = sicht(d).rolle;
    if (r === 'Personal' || r === 'Teamleitung' || r === 'Geschaeftsfuehrung') return true;
    if (r === 'Mitarbeitende') return false;
    if (r === 'Neu') return false;
    return t.wer === r || (((WARTET[v.art] || {})[r]) || []).indexOf(t.key) >= 0;
  }

  /* Im Schülerpraktikum gibt es keinen Arbeitsvertrag, keinen Lohn und keine Anmeldung zur Sozialversicherung. Diese Schritte fallen weg. */
  var SCHUELER_OHNE = ['vertrag', 'signatur', 'unterlagen', 'fbPruefen', 'aufenthalt', 'befristet', 'vorsorge', 'elstam', 'minijobAn', 'svAn', 'feedback30', 'feedback90', 'rvBefreiung', 'praktikumNachweis', 'praktikumLohn', 'nachuntersuchung'];
  /* Der Zeitplan eines Vorgangs: alle Schritte mit Datum, Phase, Zuständigkeit und Status. */
  function aufgaben(d, v, pFest, heute) {
    var p = pFest || person(d, v.pid) || {};
    var ph = phasen(v, p, heute), keys = ph.map(function (x) { return x.key; }), letzte = keys[keys.length - 1];
    var schueler = v.art === 'Eintritt' && window.KP.regeln && window.KP.regeln.artVon(p) === 'schuelerpraktikum';
    return d.vorlagen[v.art].filter(function (t) { return t.aktiv && passt(t.bed, v, p) && !(schueler && SCHUELER_OHNE.indexOf(t.key) >= 0); }).map(function (t, i) {
      var f = termin(t, v, p);
      var text = t.text;
      if (t.key === 'postfach' && v.d.zugriff) text = 'Mails für das Team aufheben, ' + name(d, v.d.zugriff) + ' darf sie lesen';
      if (t.key === 'dateien' && v.d.dateien) text = 'Dateien an ' + name(d, v.d.dateien) + ' übergeben';
      if (t.key === 'ersterTag' && p.chef && name(d, p.chef)) text = 'Begrüßung am ersten Tag durch ' + name(d, p.chef);
      if (t.key === 'kuendigung' && v.d.austrittArt === 'Aufhebungsvertrag') text = 'Aufhebungsvertrag von beiden Seiten auf Papier unterschreiben';
      var zusatz = '';
      if (t.key === 'bestellen' && v.d.ausstattung) { var au = v.d.ausstattung; if (au.bestellen && au.bestellen.length) { text = 'Bestellen: ' + au.bestellen.join(', '); if (au.vorhanden && au.vorhanden.length) zusatz = 'Im Büro ' + au.buero + ' vorhanden und reserviert: ' + au.vorhanden.join(', ') + '.'; } else zusatz = 'Nicht nötig, alles ist im Büro ' + au.buero + ' vorhanden.'; }
      var erledigt = (v.done || {})[t.key] || '';
      return { key: t.key, text: text, wer: t.wer, wo: t.wo, hilfe: t.hilfe || '', pflicht: t.pflicht || '', phase: keys.indexOf(t.phase) >= 0 ? t.phase : letzte,
        faellig: f.datum, soll: f.soll, verlegt: f.datum !== f.soll && !f.gekappt, grund: f.grund, frei: f.frei || [], frist: f.frist || '',
        erledigt: erledigt, lage: lage(erledigt, f.datum, heute), eigen: eigenFuer(d, t.wer, v, p, t.key), nr: i, zusatz: zusatz };
    }).sort(function (a, b) { return a.faellig < b.faellig ? -1 : a.faellig > b.faellig ? 1 : a.nr - b.nr; });
  }
  function stand(d, v, heute) {
    var a = aufgaben(d, v, null, heute);
    var offen = a.filter(function (t) { return !t.erledigt; });
    return { gesamt: a.length, fertig: a.length - offen.length, offen: offen.length,
      ueber: offen.filter(function (t) { return t.lage === 'ueberfaellig'; }).length,
      naechste: offen[0] || null, prozent: a.length ? Math.round((a.length - offen.length) / a.length * 100) : 100 };
  }
  /* Offener Vorgang einer Art für eine Person, sonst null. */
  function offener(d, pid, art, heute) {
    return d.vorgaenge.filter(function (v) { return v.pid === Number(pid) && v.art === art && stand(d, v, heute).offen > 0; })[0] || null;
  }
  /* Wo steht die Person gerade: kommt, aktiv, wechselt, geht, ausgetreten. */
  /* Ein vertraulicher Austritt oder Wechsel zeigt sich hier nur, wer ihn sehen darf. */
  function status(d, p, heute) {
    var aus = austrittVon(d, p);
    if (aus) return tage(aus, heute) < 0 ? { k: 'weg', t: 'Ausgetreten am ' + de(aus) } : { k: 'geht', t: 'Geht am ' + de(aus) };
    if (tage(p.eintritt, heute) > 0) return { k: 'kommt', t: 'Kommt am ' + de(p.eintritt) };
    var w = offener(d, p.id, 'Wechsel', heute);
    if (w && geheimOffen(d, w, p)) return { k: 'wechselt', t: 'Wechselt am ' + de(w.datum) };
    return { k: 'aktiv', t: 'Aktiv' };
  }
  /* „3 Tage vorher“. Nimmt eine Zahl oder einen Schritt aus der Checkliste. */
  function wannText(t) {
    var ab = '', n = t;
    if (t === 'probezeit') { ab = 'probezeit'; n = -14; }
    else if (t && typeof t === 'object') { ab = t.ab || ''; n = t.tage; }
    var z = Math.abs(n), tageWort = z + (z === 1 ? ' Tag' : ' Tage');
    if (ab === 'probezeit') return n === 0 ? 'am Ende der Probezeit' : tageWort + (n < 0 ? ' vor' : ' nach') + ' Ende der Probezeit';
    if (ab === 'meldung') return n === 0 ? 'am Tag der Meldung' : tageWort + ' nach der Meldung';
    if (n === 0) return 'am Tag selbst';
    return tageWort + (n < 0 ? ' vorher' : ' danach');
  }
  /* Alle Zähler der Oberfläche an einer Stelle, damit Zahlen und Listen nie auseinanderlaufen. */
  /* ---------- Vertrag und Willkommensmail ---------- */
  /* Der Stand des Vertrags ergibt sich aus den beiden Schritten: erstellt und abgelegt. */
  function vertragStand(v) { var done = (v && v.done) || {}; return done.signatur ? 2 : (done.vertrag ? 1 : 0); }
  var VERTRAG_STUFEN = ['Entwurf', 'Zur Unterschrift', 'Unterschrieben'];
  /* Füllt die Platzhalter der Willkommensmail für eine Person. */
  function mailWerte(d, v, p) {
    var buddy = v.d && v.d.buddy ? name(d, v.d.buddy) : '', chef = p.chef ? name(d, p.chef) : '';
    return { 'Vorname': p.vorname, 'Erster Tag': lang(v.datum), 'Uhrzeit': (v.d && v.d.startZeit) || '09:00',
      'Ort': p.modell === 'Homeoffice' ? 'online im Homeoffice. Den Link schicken wir dir vorher' : 'im Büro' + (p.buero ? ' ' + p.buero : ''),
      'Vorgesetzte Person': chef || 'Dein Team', 'Pate oder Patin': buddy || 'Eine Kollegin oder ein Kollege aus dem Team' };
  }
  function mailText(vorlage, d, v, p) {
    var w = mailWerte(d, v, p);
    return String(vorlage || '').replace(/\{([^{}]+)\}/g, function (ganz, k) { return w[k] !== undefined ? w[k] : ganz; });
  }

  /* ---------- Jedes Jahr wieder ---------- */
  /* Was sich je Person wiederholt: Einweisung in den Arbeitsschutz (jährlich), Angebot der Augenuntersuchung
     (das erste Mal nach einem Jahr, dann alle drei Jahre), bei Werkstudenten Immatrikulation und Arbeitsplan. */
  function wiederkehrend(d, heute) {
    var h = jetzt(heute), liste = [];
    function dazu(p, art, titel, faellig, letzte, pflicht, bald) {
      var n = abstand(h, faellig);
      liste.push({ pid: p.id, name: p.vorname + ' ' + p.nachname, art: art, titel: titel, faellig: faellig, letzte: letzte || '', pflicht: pflicht, lage: n < 0 ? 'ueberfaellig' : (n <= (bald || 30) ? 'bald' : 'ok') });
    }
    d.personen.forEach(function (p) {
      if (!darfPerson(d, p)) return;
      var aus = austrittVon(d, p); if (aus && aus < h) return;
      if (p.eintritt > h) return;
      if (p.typ !== 'Freelancer') dazu(p, 'unterweisung', 'In den Arbeitsschutz einweisen', plusMonate(p.unterweisung || p.eintritt, 12), p.unterweisung || p.eintritt, 'arbeitsschutz');
      if (p.typ === 'Mitarbeiter' || p.typ === 'Werkstudent') dazu(p, 'vorsorge', 'Augenuntersuchung anbieten', plusMonate(p.vorsorge || p.eintritt, p.vorsorge ? 36 : 12), p.vorsorge || p.eintritt, 'vorsorge');
      if (p.typ === 'Werkstudent') {
        var im = imma(p, h);
        dazu(p, 'imma', 'Immatrikulation für das ' + im.naechstes.name, im.lage === 'ok' ? plusTage(im.bis, 1) : im.faellig, im.bis || '', 'imma', 14);
        if (p.planBis) dazu(p, 'plan', 'Arbeitsplan verlängern', p.planBis, '', '', 14);
      }
    });
    return liste.sort(function (a, b) { return a.faellig < b.faellig ? -1 : a.faellig > b.faellig ? 1 : a.name.localeCompare(b.name, 'de'); });
  }

  /* ---------- Kalender ---------- */
  function wocheStart(s) { return plusTage(s, -((dat(s).getUTCDay() + 6) % 7)); }
  function monatStart(s) { return s.slice(0, 8) + '01'; }
  function monatEnde(s) { return plusTage(plusMonate(monatStart(s), 1), -1); }
  function monatName(s) { return MONATE_LANG[Number(s.slice(5, 7)) - 1] + ' ' + s.slice(0, 4); }
  /* Die Wochen eines Monats, jede von Montag bis Sonntag. Am Rand stehen Tage der Nachbarmonate. */
  function monatsRaster(s) {
    var a = wocheStart(monatStart(s)), ende = monatEnde(s), wochen = [];
    while (a <= ende) { var z = []; for (var i = 0; i < 7; i++) z.push(plusTage(a, i)); wochen.push(z); a = plusTage(a, 7); }
    return wochen;
  }
  /* Kalenderwoche nach ISO 8601: Die erste Woche ist die mit dem ersten Donnerstag des Jahres. */
  function kw(s) {
    var d = dat(s); d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7) + 3);
    var j = new Date(Date.UTC(d.getUTCFullYear(), 0, 4));
    return 1 + Math.round(((d - j) / 86400000 - 3 + ((j.getUTCDay() + 6) % 7)) / 7);
  }
  /* Alles, was zwischen zwei Tagen im Kalender steht: erste und letzte Tage, Wechsel und jeder Schritt mit seinem Datum. */
  function termine(d, von, bis, heute) {
    var liste = [];
    d.vorgaenge.forEach(function (v) {
      var p = person(d, v.pid); if (!p || !darfSehen(d, v, p)) return;
      if (v.datum >= von && v.datum <= bis) liste.push({ datum: v.datum, art: 'tag', vorgang: v.art, vid: v.id, pid: p.id, name: p.vorname + ' ' + p.nachname, vorname: p.vorname,
        text: v.art === 'Eintritt' ? 'Erster Tag' : (v.art === 'Austritt' ? 'Letzter Tag' : 'Wechsel'), erledigt: '', lage: '', eigen: false, wer: '', key: '' });
      aufgaben(d, v, null, heute).forEach(function (t) {
        if (t.faellig < von || t.faellig > bis || !schrittSichtbar(d, v, t)) return;
        liste.push({ datum: t.faellig, art: 'schritt', vorgang: v.art, vid: v.id, pid: p.id, name: p.vorname + ' ' + p.nachname, vorname: p.vorname, text: t.text, erledigt: t.erledigt, lage: t.lage, eigen: t.eigen, wer: t.wer, key: t.key, pflicht: t.pflicht });
      });
    });
    /* Gespräche mit Bewerberinnen und Bewerbern. Nur für alle, die die Stelle sehen dürfen. */
    gespraeche(d, von, bis).forEach(function (g) {
      liste.push({ datum: g.datum, art: 'gespraech', vorgang: 'Gespräch', vid: 0, sid: g.s.id, bid: g.b.id, pid: 0, name: g.name, vorname: g.b.vorname, text: g.art + (g.zeit ? ' um ' + g.zeit : ''), zeit: g.zeit, stelle: titelOhneMwd(g.s.titel), erledigt: '', lage: 'geplant', eigen: true, wer: 'Personal', key: 'gespraech' });
    });
    if (sicht(d).rolle === 'Personal') wiederkehrend(d, heute).forEach(function (w) {
      if (!darfPerson(d, person(d, w.pid))) return;
      if (w.faellig < von || w.faellig > bis) return;
      liste.push({ datum: w.faellig, art: 'jahr', vorgang: 'Jedes Jahr', vid: 0, pid: w.pid, name: w.name, vorname: w.name.split(' ')[0], text: w.titel, erledigt: '', lage: w.lage === 'ok' ? 'geplant' : w.lage, eigen: true, wer: 'Personal', key: w.art });
    });
    return liste.sort(function (a, b) { return a.datum < b.datum ? -1 : a.datum > b.datum ? 1 : (a.art === b.art ? 0 : (a.art === 'tag' ? -1 : (b.art === 'tag' ? 1 : 0))); });
  }

  function zahlen(d, heute) {
    var z = { ueber: 0, heute: 0, woche: 0, wartet: 0, offen: 0, mitUeber: 0, laufend: { Eintritt: 0, Austritt: 0, Wechsel: 0 } };
    d.vorgaenge.forEach(function (v) {
      if (!darfSehen(d, v)) return;
      var st = stand(d, v, heute);
      if (st.offen > 0) { z.offen++; z.laufend[v.art]++; }
      if (st.ueber > 0) z.mitUeber++;
      aufgaben(d, v, null, heute).forEach(function (t) {
        if (t.erledigt) return;
        var n = tage(t.faellig, heute);
        if (t.eigen) { if (n < 0) z.ueber++; else if (n === 0) z.heute++; else if (n <= 7) z.woche++; }
        else if (n <= 7) z.wartet++;
      });
    });
    return z;
  }

  /* ---------- Alter am ersten Arbeitstag (Jugendarbeitsschutzgesetz) ----------
     Maßgeblich ist das Alter am ersten Arbeitstag. Wer am 29.02. Geburtstag hat, ist in Jahren ohne Schalttag ab dem 01.03. ein Jahr älter.
     Unter 15 ist man Kind, von 15 bis 17 Jugendliche oder Jugendlicher (§ 2 JArbSchG). Kinder dürfen nur im Schülerpraktikum (§ 5 Abs. 2)
     oder ab 13 mit Einverständnis der Eltern leichte Arbeit machen, höchstens 2 Std. am Tag (§ 5 Abs. 3). */
  function schaltjahr(j) { return (j % 4 === 0 && j % 100 !== 0) || j % 400 === 0; }
  function alterAm(geburt, stichtag) {
    if (!gueltig(geburt) || !gueltig(stichtag) || geburt > stichtag) return null;
    var g = geburt.split('-').map(Number), s = stichtag.split('-').map(Number), a = s[0] - g[0], gm = g[1], gt = g[2];
    if (gm === 2 && gt === 29 && !schaltjahr(s[0])) { gm = 3; gt = 1; }
    if (s[1] < gm || (s[1] === gm && s[2] < gt)) a--;
    return a;
  }
  /* Prüft ein Geburtsdatum. Gibt die Stufe, einen Fehler (sperrt), einen Hinweis (sperrt nicht) und ob der Knopf „Als Schülerpraktikum anlegen“ passt. */
  function altersPruefung(geburt, erster, art, heute) {
    var r = { alter: null, stufe: '', fehler: '', hinweis: '', schuelerKnopf: false };
    if (!geburt) return r;
    if (!gueltig(geburt)) { r.fehler = 'Das Datum gibt es so nicht. Bitte prüfe Tag, Monat und Jahr.'; return r; }
    if (geburt >= heute) { r.stufe = 'zukunft'; r.fehler = 'Das Datum liegt in der Zukunft. Bitte prüfe das Jahr.'; return r; }
    var stich = gueltig(erster) && erster >= heute ? erster : heute, a = alterAm(geburt, stich), schueler = art === 'schuelerpraktikum';
    r.alter = a;
    if (a < 13) { r.stufe = 'unter13'; r.fehler = 'Das wäre unter 13 Jahren. Bitte prüfe das Jahr.'; return r; }
    if (a < 15) {
      r.stufe = 'kind';
      r.hinweis = schueler ? 'Am ersten Tag ' + a + ' Jahre. Im Schülerpraktikum gilt: höchstens 7 Std. am Tag und 35 in der Woche, nur leichte Aufgaben, zwischen 6 und 20 Uhr. Die Eltern müssen einverstanden sein.'
        : 'Am ersten Tag ' + a + ' Jahre. In diesem Alter geht nur ein Schülerpraktikum oder eine leichte Tätigkeit mit Einverständnis der Eltern, höchstens 2 Std. am Tag und nicht zwischen 18 und 8 Uhr.';
      r.schuelerKnopf = !schueler;
      return r;
    }
    if (a < 18) {
      r.stufe = 'jugend';
      r.hinweis = schueler ? 'Am ersten Tag ' + a + ' Jahre. Wer noch zur Schule geht, ist im Praktikum wie ein Kind geschützt: höchstens 7 Std. am Tag und 35 in der Woche, nur leichte Aufgaben. Die Eltern müssen einverstanden sein.'
        : 'Am ersten Tag ' + a + ' Jahre. Es gilt der Jugendarbeitsschutz: vor dem Start eine ärztliche Erstuntersuchung, höchstens 8 Std. am Tag und 40 in der Woche. Die Schritte dazu stehen im Zeitplan.';
      return r;
    }
    if (a > 80) { r.stufe = 'alt'; r.hinweis = 'Am ersten Tag ' + a + ' Jahre. Bitte prüfe das Jahr.'; return r; }
    r.stufe = 'erwachsen';
    return r;
  }
  /* Höchstgrenzen für Stunden je Woche und je Tag nach Art und Alter. */
  function stundenGrenze(art, alter) {
    if (art === 'schuelerpraktikum') return { woche: 35, tag: 7, tage: 5, grund: 'schueler' };
    if (alter !== null && alter !== undefined && alter < 15) return { woche: 10, tag: 2, tage: 5, grund: 'kind' };
    if (alter !== null && alter !== undefined && alter < 18) return { woche: 40, tag: 8.5, tage: 5, grund: 'jugend' };
    return { woche: 48, tag: 10, tage: 6, grund: '' };
  }

  /* ---------- Wochenstunden auf Tage verteilen ----------
     Auf halbe Stunden genau. Geht es nicht glatt auf, bekommen die ersten Tage je eine halbe Stunde mehr. Die Summe stimmt immer.
     Schultage zählen als Arbeitszeit, und zwar wie ein durchschnittlicher Arbeitstag (§ 15 Abs. 2 BBiG, § 9 Abs. 2 JArbSchG).
     Sie bekommen diesen Durchschnitt, der Rest verteilt sich auf die übrigen Tage. */
  function verteile(stunden, tage, schultage) {
    var liste = (tage || []).map(Number).filter(function (t, i, a) { return t >= 1 && t <= 7 && a.indexOf(t) === i; }).sort(function (a, b) { return a - b; });
    var halbe = Math.round(Number(stunden) * 2), aus = {};
    if (!liste.length || !(halbe > 0)) return aus;
    var schule = (schultage || []).map(Number).filter(function (t) { return liste.indexOf(t) >= 0; });
    var schnitt = Math.round(halbe / liste.length);
    schule.forEach(function (t) { aus[t] = schnitt / 2; });
    var rest = liste.filter(function (t) { return schule.indexOf(t) < 0; }), uebrig = halbe - schnitt * schule.length;
    if (!rest.length) { if (schule.length) aus[schule[0]] += uebrig / 2; return aus; }
    var je = Math.floor(uebrig / rest.length), mehr = uebrig - je * rest.length;
    rest.forEach(function (t, i) { aus[t] = (je + (i < mehr ? 1 : 0)) / 2; });
    return aus;
  }
  function summeJeTag(jeTag, tage) { return Math.round((tage || []).reduce(function (s, t) { return s + (Number((jeTag || {})[t]) || 0); }, 0) * 100) / 100; }

  /* ---------- Getippte Daten einlesen ----------
     Nimmt „12032004“, „12.3.2004“, „12.3.04“, „12-3-2004“, „12/3/2004“, „12 3 2004“ und „2004-03-12“. Gibt das Datum als JJJJ-MM-TT zurück.
     Zweistellige Jahre: beim Geburtsdatum das letzte passende Jahrhundert, sonst 20xx. */
  var MONATSTAGE = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  function datumLesen(roh, o) {
    o = o || {};
    var t = String(roh === undefined || roh === null ? '' : roh).trim().replace(/\s+/g, ' ');
    var f = function (text) { return { ok: false, wert: '', fehler: text }; };
    if (!t) return { ok: true, wert: '', fehler: '' };
    var m, tag, mon, jahr, jt;
    if ((m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(t))) { jahr = +m[1]; mon = +m[2]; tag = +m[3]; jt = m[1]; }
    else if ((m = /^(\d{1,2})\s*[.\-\/, ]\s*(\d{1,2})\s*[.\-\/, ]\s*(\d{2}|\d{4})\.?$/.exec(t))) { tag = +m[1]; mon = +m[2]; jt = m[3]; }
    else if ((m = /^(\d{2})(\d{2})(\d{4}|\d{2})$/.exec(t))) { tag = +m[1]; mon = +m[2]; jt = m[3]; }
    else if (/^[\d.\-\/, ]+$/.test(t)) return f('Das Datum ist noch nicht vollständig. Bitte tippe Tag, Monat und Jahr, zum Beispiel 12.03.2004.');
    else return f('Bitte tippe das Datum als Tag.Monat.Jahr, zum Beispiel 12.03.2004.');
    if (jahr === undefined) {
      jahr = +jt;
      if (jt.length === 2) {
        var heuteJ = Number(String(o.heute || '2026-12-02').slice(0, 4)), hundert = Math.floor(heuteJ / 100) * 100;
        jahr = hundert + jahr;
        if (o.vergangen && jahr > heuteJ) jahr -= 100;
      }
    }
    if (mon < 1 || mon > 12) return f('Einen ' + mon + '. Monat gibt es nicht. Bitte prüfe den Monat.');
    var max = mon === 2 && schaltjahr(jahr) ? 29 : MONATSTAGE[mon - 1];
    if (tag < 1) return f('Den Tag 0 gibt es nicht. Bitte prüfe den Tag.');
    if (tag > max) {
      if (mon === 2 && tag === 29) return f('Den 29.02. gibt es ' + jahr + ' nicht, denn ' + jahr + ' ist kein Schaltjahr.');
      return f('Den ' + ('0' + tag).slice(-2) + '.' + ('0' + mon).slice(-2) + '. gibt es nicht. Der ' + ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'][mon - 1] + ' hat ' + (mon === 2 ? jahr + ' ' : '') + 'nur ' + max + ' Tage.');
    }
    if (jahr < 1900 || jahr > 2100) return f('Das Jahr ' + jahr + ' ist unwahrscheinlich. Bitte prüfe das Jahr.');
    return { ok: true, wert: jahr + '-' + ('0' + mon).slice(-2) + '-' + ('0' + tag).slice(-2), fehler: '' };
  }
  /* Setzt beim Tippen die Punkte: aus „1203“ wird „12.03“, aus „12032004“ wird „12.03.2004“. Wer selbst Trenner tippt, behält sie. */
  function datumMaske(roh) {
    var t = String(roh || '');
    if (!/^\d+$/.test(t)) return t;
    t = t.slice(0, 8);
    if (t.length <= 2) return t;
    if (t.length <= 4) return t.slice(0, 2) + '.' + t.slice(2);
    return t.slice(0, 2) + '.' + t.slice(2, 4) + '.' + t.slice(4);
  }

  /* ---------- Stellen und Bewerbungen (Feedback 9 und 20) ---------- */
  var STELLE_STATUS = ['Entwurf', 'Ausgeschrieben', 'Bewerbungsschluss erreicht', 'Auswahl', 'Besetzt', 'Abgebrochen'];
  var STUFEN = [{ k: 'eingegangen', name: 'Eingegangen' }, { k: 'ansehen', name: 'Ansehen' }, { k: 'gespraech', name: 'Gespräch' }, { k: 'gespraech2', name: 'Zweites Gespräch' }, { k: 'zusage', name: 'Zusage' }, { k: 'absage', name: 'Absage' }];
  var URTEILE = { passt: 'Passt', unsicher: 'Unsicher', passtNicht: 'Passt nicht' };
  /* Abgelehnte Bewerbungen werden nach 6 Monaten gelöscht: 2 Monate für Ansprüche nach § 15 Abs. 4 AGG, 3 Monate für die Klage nach § 61b ArbGG, dazu Luft für die Zustellung. */
  var LOESCH_MONATE = 6, TALENTPOOL_MONATE = 24;
  function stufeName(k) { for (var i = 0; i < STUFEN.length; i++) if (STUFEN[i].k === k) return STUFEN[i].name; return ''; }
  function stufeNr(k) { for (var i = 0; i < STUFEN.length; i++) if (STUFEN[i].k === k) return i; return -1; }
  function stelle(d, id) { id = Number(id); return (d.stellen || []).filter(function (s) { return s.id === id; })[0] || null; }
  function bewerbung(d, id) { id = Number(id); return (d.bewerbungen || []).filter(function (b) { return b.id === id; })[0] || null; }
  function bewerbungenVon(d, sid) { return (d.bewerbungen || []).filter(function (b) { return b.sid === sid; }); }
  function zusagenVon(d, s) { return bewerbungenVon(d, s.id).filter(function (b) { return b.stufe === 'zusage'; }).length; }
  function plaetzeFrei(d, s) { return Math.max(0, (Number(s.plaetze) || 1) - zusagenVon(d, s)); }
  /* Der Status ergibt sich zum Teil aus dem Datum: Nach dem Einsendeschluss heißt „Ausgeschrieben“ „Bewerbungsschluss erreicht“. Sind alle Plätze zugesagt, ist die Stelle besetzt. */
  function stelleStatus(d, s, heute) {
    if (s.status === 'entwurf') return 'Entwurf';
    if (s.status === 'abgebrochen') return 'Abgebrochen';
    if (s.status === 'besetzt' || plaetzeFrei(d, s) === 0) return 'Besetzt';
    if (s.status === 'auswahl') return 'Auswahl';
    if (gueltig(s.schluss) && s.schluss < jetzt(heute)) return 'Bewerbungsschluss erreicht';
    return 'Ausgeschrieben';
  }
  function stelleOffen(d, s, heute) { var st = stelleStatus(d, s, heute); return st !== 'Besetzt' && st !== 'Abgebrochen'; }
  /* „Noch 9 Tage bis Einsendeschluss“. Der Einsendeschluss zählt als ganzer Tag. */
  function countdown(s, heute) {
    if (!gueltig(s.schluss)) return { tage: null, vorbei: false, text: 'Noch kein Einsendeschluss' };
    var t = tage(s.schluss, heute);
    return { tage: t, vorbei: t < 0, text: t > 1 ? 'Noch ' + t + ' Tage bis Einsendeschluss' : (t === 1 ? 'Noch 1 Tag bis Einsendeschluss' : (t === 0 ? 'Heute ist Einsendeschluss' : 'Einsendeschluss war am ' + de(s.schluss))) };
  }
  /* Nach dem Einsendeschluss ist Zeit für die Auswahl, solange noch Plätze frei sind. */
  function auswahlZeit(d, s, heute) { var st = stelleStatus(d, s, heute); return st === 'Bewerbungsschluss erreicht' || st === 'Auswahl'; }
  function loeschAm(b) { return b.stufe === 'absage' && gueltig(b.absageAm) ? plusMonate(b.absageAm, b.talentpool ? TALENTPOOL_MONATE : LOESCH_MONATE) : ''; }
  function loeschText(b) {
    var am = loeschAm(b);
    if (!am) return '';
    return b.talentpool ? 'Mit Einwilligung im Talentpool bis ' + de(am) : 'Wird am ' + de(am) + ' gelöscht';
  }
  /* Eine Einschätzung je Person. Wer neu einschätzt, ersetzt die eigene alte. */
  function urteilVon(b, von) { return (b.urteile || []).filter(function (u) { return u.von === von; })[0] || null; }
  function einschaetzungSumme(b) {
    var n = { passt: 0, unsicher: 0, passtNicht: 0 };
    (b.urteile || []).forEach(function (u) { if (n[u.urteil] !== undefined) n[u.urteil]++; });
    return ['passt', 'unsicher', 'passtNicht'].filter(function (k) { return n[k]; }).map(function (k) { return n[k] + ' ' + URTEILE[k]; }).join(', ');
  }
  /* Wörter, die in einer Ausschreibung nach dem AGG heikel sind. Das ist eine Hilfe zum Nachdenken, kein Verbot. */
  var AGG_REGELN = [
    [/\bjung(e|en|er|es|em)?\b/i, '„jung“', 'Das liest sich als Altersgrenze. Schreib lieber, was die Person können soll.'],
    [/\bdynamisch/i, '„dynamisch“', 'Zusammen mit „jung“ hat das Bundesarbeitsgericht darin einen Hinweis auf das Alter gesehen.'],
    [/\b\d{2}\s*(bis|-)\s*\d{2}\s*jahr/i, 'eine Altersspanne', 'Altersangaben gehören nicht in die Ausschreibung.'],
    [/\b(höchstens|maximal|max\.?|nicht älter als|unter)\s*\d{2}\s*jahr/i, 'eine Altersgrenze', 'Altersangaben gehören nicht in die Ausschreibung.'],
    [/\bberufseinsteiger|\bdigital native/i, '„Berufseinsteiger“ oder „Digital Native“', 'Das schließt Ältere aus. Beschreib lieber die Erfahrung, die du brauchst.'],
    [/muttersprach/i, '„Muttersprache“', 'Das benachteiligt wegen der Herkunft. Besser: „sehr gute Deutschkenntnisse“.'],
    [/\b(belastbar und gesund|gesund)\b/i, '„gesund“', 'Das kann Menschen mit Behinderung ausschließen.'],
    [/\b(mann|frau|männlich|weiblich)\b/i, 'ein Geschlecht', 'Die Stelle richtet sich an alle. Im Titel steht dafür (m/w/d).']
  ];
  function aggHinweise(text) {
    var t = String(text || '');
    return AGG_REGELN.filter(function (r) { return r[0].test(t); }).map(function (r) { return { wort: r[1], text: r[2] }; });
  }
  var MWD = /\((m\/w\/d|w\/m\/d|m\/w\/x|w\/m\/x|d\/w\/m|m\/f\/d|alle)\)/i;
  function titelNeutral(titel) { return MWD.test(String(titel || '')); }
  function titelOhneMwd(titel) { return String(titel || '').replace(MWD, '').replace(/\s+/g, ' ').trim(); }
  /* Wer darf eine Stelle sehen? Personal und Geschäftsführung alle, der Admin die seines Unternehmens, die Teamleitung nur die, bei denen sie die vorgesetzte Person ist. IT, Hardware, Lohn und alle anderen keine. */
  function darfStelle(d, s) {
    var si = sicht(d);
    if (si.rolle === 'Personal') return !si.unternehmen || s.unternehmen === si.unternehmen;
    if (si.rolle === 'Geschaeftsfuehrung') return true;
    if (si.rolle === 'Teamleitung') return s.status !== 'entwurf' && Number(s.chef) === si.pid;
    return false;
  }
  /* Zusagen, absagen, verschieben und Stellen anlegen darf nur Personal. Einschätzen und kommentieren darf auch die Teamleitung. */
  function darfEntscheiden(d) { return sicht(d).rolle === 'Personal'; }
  function darfEinschaetzen(d, s) { var r = sicht(d).rolle; return (r === 'Personal' || r === 'Teamleitung') && darfStelle(d, s); }
  /* Was aus der Stelle und der Bewerbung in den Eintritt wandert. */
  function eintrittAusBewerbung(d, s, b) {
    var land = (KP.LISTEN.bueroLand[s.buero] || ['Germany'])[0];
    return { vorname: b.vorname, nachname: b.nachname, privatMail: b.mail || '', unternehmen: s.unternehmen, team: s.team, position: titelOhneMwd(s.titel), chef: Number(s.chef) || 0,
      land: land, modell: s.modell, buero: s.buero, art: s.art, stunden: Number(s.stunden) || 0, eintritt: s.start || '', bewerbung: b.id, stelle: s.id };
  }
  /* Alle Gespräche mit Datum, für Kalender und Übersicht. Nur aus Stellen, die die angemeldete Person sehen darf. */
  function gespraeche(d, von, bis) {
    var aus = [];
    (d.bewerbungen || []).forEach(function (b) {
      var s = stelle(d, b.sid);
      if (!s || !darfStelle(d, s) || b.stufe === 'absage') return;
      (b.termine || []).forEach(function (t) {
        if (!gueltig(t.datum) || (von && t.datum < von) || (bis && t.datum > bis)) return;
        aus.push({ datum: t.datum, zeit: t.zeit || '', art: t.art || 'Gespräch', b: b, s: s, name: b.vorname + ' ' + b.nachname });
      });
    });
    return aus.sort(function (a, b) { return (a.datum + a.zeit) < (b.datum + b.zeit) ? -1 : 1; });
  }
  /* Montag bis Sonntag der Woche, in der „heute“ liegt. */
  function wocheVon(heute) { var h = jetzt(heute), wt = (dat(h).getUTCDay() + 6) % 7; return { von: plusTage(h, -wt), bis: plusTage(h, 6 - wt) }; }
  /* Die Ausstattung, die eine Zusage schon reserviert hat. */
  function reserviertFuer(d, bid) { return (d.geraete || []).filter(function (g) { return g.fuer === 'b' + bid; }); }

  /* ---------- Kalender (Feedback 17) ---------- */
  /* Die sechs Schalter im Kalender. Feiertage sind keine Einträge, sondern die Markierung am Tag. */
  var KAL_ARTEN = [{ k: 'eintritt', t: 'Eintritte' }, { k: 'austritt', t: 'Austritte' }, { k: 'wechsel', t: 'Wechsel' }, { k: 'aufgabe', t: 'Aufgaben' }, { k: 'gespraech', t: 'Gespräche' }, { k: 'feiertag', t: 'Feiertage' }];
  function kalArt(x) {
    if (x.art === 'tag') return x.vorgang === 'Eintritt' ? 'eintritt' : (x.vorgang === 'Austritt' ? 'austritt' : 'wechsel');
    return x.art === 'gespraech' ? 'gespraech' : 'aufgabe';
  }
  /* aus: die abgeschalteten Arten, z. B. { aufgabe: true }. */
  function kalFilter(liste, aus) { aus = aus || {}; return (liste || []).filter(function (x) { return !aus[kalArt(x)]; }); }
  function minuten(z) { var m = /^(\d{1,2}):(\d{2})$/.exec(String(z || '')); return m ? Number(m[1]) * 60 + Number(m[2]) : null; }
  function uhrzeit(n) { return ('0' + Math.floor(n / 60)).slice(-2) + ':' + ('0' + n % 60).slice(-2); }
  var GESPRAECH_MIN = 60;
  /* Freie Zeit für ein Gespräch: der erste Werktag nach „ab“, zwischen 9 und 17 Uhr, nicht in der Mittagspause, ohne Überschneidung mit eingetragenen Terminen.
     belegt: [{ datum, zeit, dauer }]. Ohne Uhrzeit gilt ein Termin als ganzer Tag. */
  function zeitVorschlag(belegt, ab, opt) {
    opt = opt || {};
    var dauer = opt.dauer || GESPRAECH_MIN, von = minuten(opt.von || '09:00'), bis = minuten(opt.bis || '17:00'), region = opt.region || 'BY', tag = jetzt(ab);
    for (var i = 0; i < (opt.tage || 20); i++) {
      tag = plusTage(tag, 1);
      if (!werktag(tag, region)) continue;
      var amTag = (belegt || []).filter(function (b) { return b.datum === tag; });
      if (amTag.some(function (b) { return minuten(b.zeit) === null; })) continue;
      for (var m = von; m + dauer <= bis; m += 30) {
        if (m < 13 * 60 && m + dauer > 12 * 60) continue;
        var frei = amTag.every(function (b) { var a = minuten(b.zeit), e = a + (b.dauer || GESPRAECH_MIN); return m + dauer <= a || m >= e; });
        if (frei) return { datum: tag, zeit: uhrzeit(m), bis: uhrzeit(m + dauer) };
      }
    }
    return null;
  }
  /* Für das Zeitraster: Einträge mit Uhrzeit nach Stunde, alle anderen als ganzer Tag. */
  function zeitraster(liste, ab, bisStunde) {
    var r = { ganz: [], stunden: {} };
    for (var h = ab; h < bisStunde; h++) r.stunden[h] = [];
    (liste || []).forEach(function (x) {
      var m = minuten(x.zeit), h = m === null ? null : Math.floor(m / 60);
      if (h === null) r.ganz.push(x); else r.stunden[Math.min(Math.max(h, ab), bisStunde - 1)].push(x);
    });
    return r;
  }

  /* ---------- Checklisten: erst auswählen, dann einstellen (Feedback 22) ---------- */
  var CL_ARTEN = ['Eintritt', 'Austritt', 'Wechsel', 'Schülerpraktikum'];
  var PHASE_SATZ = {
    Eintritt: { pre: 'Vertrag, Konto, Gerät und Anmeldungen, damit am ersten Tag alles bereitliegt.', tag1: 'Begrüßen, Gerät ausgeben, die ersten Einweisungen.', woche1: 'Ankommen im Team und die Unterweisungen der ersten Woche.', orient: 'Einarbeitung und das erste Feedback.', integ: 'Gespräche bis zum Ende der Probezeit und die Entscheidung.' },
    Austritt: { meldung: 'Austritt bestätigen, Fristen klären, Zeugnis anstoßen.', uebergabe: 'Aufgaben und Wissen übergeben, Termin für die Geräte.', letzter: 'Geräte zurück, Zugänge sperren, verabschieden.', nach: 'Mails sichern, Lizenzen freigeben, abmelden.' },
    Wechsel: { vor: 'Neue Rechte, Ausstattung und Gespräche vorbereiten.', tag: 'Am Tag des Wechsels umstellen.', nach: 'Alte Zugänge entfernen und nachfragen, wie es läuft.' }
  };
  function clBasis(art) { return art === 'Schülerpraktikum' ? 'Eintritt' : art; }
  /* Die Schritte einer Checkliste mit ihrer Nummer in d.vorlagen. Für das Schülerpraktikum die Schritte des Eintritts, die dafür gelten. */
  function clSchritte(d, art) {
    var basis = clBasis(art), alle = ((d.vorlagen || {})[basis] || []).map(function (t, i) { return { t: t, i: i }; });
    if (art !== 'Schülerpraktikum') return alle;
    var p = { art: 'schuelerpraktikum', typ: 'Praktikant', geburt: '2011-06-01', modell: 'Office' }, v = { art: 'Eintritt', datum: '2027-03-01', d: { geraet: 'Laptop Windows', notiz: 'x' } };
    var jeNachFall = ['geraet', 'homeoffice', 'zuhause', 'notiz'];
    return alle.filter(function (x) { return SCHUELER_OHNE.indexOf(x.t.key) < 0 && (!x.t.bed || jeNachFall.indexOf(x.t.bed) >= 0 || passt(x.t.bed, v, p)); });
  }
  /* Eine Karte je Phase: Satz, Zahl der Schritte (eingeschaltet) und wie viele davon Pflicht sind. Phasen ohne Schritte fallen weg. */
  function clPhasen(d, art) {
    var basis = clBasis(art), s = clSchritte(d, art);
    return (PHASEN[basis] || []).map(function (ph) {
      var drin = s.filter(function (x) { return x.t.phase === ph[0]; }), an = drin.filter(function (x) { return x.t.aktiv; });
      return { key: ph[0], name: ph[1], satz: (PHASE_SATZ[basis] || {})[ph[0]] || '', anzahl: an.length, gesamt: drin.length, aus: drin.length - an.length, pflicht: an.filter(function (x) { return !!x.t.pflicht; }).length };
    }).filter(function (x) { return x.gesamt; });
  }
  /* Welche Phase ist gewählt? Unbekanntes wird zur ersten Phase. */
  function clWahl(phasen, wunsch) {
    if (wunsch === 'alle') return 'alle';
    return phasen.some(function (x) { return x.key === wunsch; }) ? wunsch : (phasen[0] ? phasen[0].key : 'alle');
  }

  return { CL_ARTEN: CL_ARTEN, PHASE_SATZ: PHASE_SATZ, clBasis: clBasis, clSchritte: clSchritte, clPhasen: clPhasen, clWahl: clWahl,
    KAL_ARTEN: KAL_ARTEN, kalArt: kalArt, kalFilter: kalFilter, minuten: minuten, uhrzeit: uhrzeit, zeitVorschlag: zeitVorschlag, zeitraster: zeitraster, GESPRAECH_MIN: GESPRAECH_MIN,
    STELLE_STATUS: STELLE_STATUS, STUFEN: STUFEN, URTEILE: URTEILE, LOESCH_MONATE: LOESCH_MONATE, stufeName: stufeName, stufeNr: stufeNr, stelle: stelle, bewerbung: bewerbung, bewerbungenVon: bewerbungenVon, zusagenVon: zusagenVon, plaetzeFrei: plaetzeFrei, stelleStatus: stelleStatus, stelleOffen: stelleOffen, countdown: countdown, auswahlZeit: auswahlZeit, loeschAm: loeschAm, loeschText: loeschText, urteilVon: urteilVon, einschaetzungSumme: einschaetzungSumme, aggHinweise: aggHinweise, titelNeutral: titelNeutral, titelOhneMwd: titelOhneMwd, darfStelle: darfStelle, darfEntscheiden: darfEntscheiden, darfEinschaetzen: darfEinschaetzen, eintrittAusBewerbung: eintrittAusBewerbung, gespraeche: gespraeche, wocheVon: wocheVon, reserviertFuer: reserviertFuer,
    phasenAuswahl: phasenAuswahl, freieTage: freieTage, verlegtSatz: verlegtSatz, gueltig: gueltig, plusTage: plusTage, plusMonate: plusMonate, abstand: abstand, tage: tage, de: de, kurz: kurz, lang: lang, wochenende: wochenende, tagZahl: tagZahl, monat: monat, relativ: relativ,
    ostern: ostern, feiertag: feiertag, feiertagOrte: feiertagOrte, freierTag: freierTag, werktag: werktag, werktagDavor: werktagDavor, werktagDanach: werktagDanach, region: region,
    probezeitEnde: probezeitEnde, planEnde: planEnde, planVerlaengert: planVerlaengert,
    fristen: fristen, fristFuer: fristFuer, semester: semester, imma: imma, immaVerlaengert: immaVerlaengert, PHASEN: PHASEN, gemeldet: gemeldet, phasen: phasen, phaseJetzt: phaseJetzt, termin: termin, passt: passt, DOMAIN: DOMAIN,
    person: person, name: name, kuerzel: kuerzel, mailTeil: mailTeil, anmeldename: anmeldename, adresse: adresse, freieAdresse: freieAdresse, lizenzen: lizenzen, zugehoerigkeit: zugehoerigkeit,
    sauber: sauber, nameOk: nameOk, nameVorschlag: nameVorschlag, mailOk: mailOk, mobil: mobil, snForm: snForm, snOk: snOk, buerosFuer: buerosFuer, bueroPasst: bueroPasst, bueroText: bueroText, stammbuero: stammbuero, bueroVon: bueroVon, bueroVorschlag: bueroVorschlag, bueroGrundNoetig: bueroGrundNoetig, verschiebenVorschlag: verschiebenVorschlag, verschiebenSatz: verschiebenSatz, vorlage: vorlage, teileVon: teileVon, teilArt: teilArt, teilVon: teilVon, standardModell: standardModell, imLager: imLager, abgleich: abgleich, abgleichSatz: abgleichSatz, vorlagenVergleich: vorlagenVergleich, ersterTagFaellig: ersterTagFaellig, geraetOrt: geraetOrt, geraetStatus: geraetStatus, geraeteZahlen: geraeteZahlen, geraeteFiltern: geraeteFiltern, einkauf: einkauf,
    wocheStart: wocheStart, monatStart: monatStart, monatEnde: monatEnde, monatName: monatName, monatsRaster: monatsRaster, kw: kw, termine: termine,
    vertragStand: vertragStand, VERTRAG_STUFEN: VERTRAG_STUFEN, mailWerte: mailWerte, mailText: mailText, wiederkehrend: wiederkehrend,
    vertraulich: vertraulich, geheimOffen: geheimOffen, verborgen: verborgen, personName: personName, P_FACETTEN: P_FACETTEN, personenFilter: personenFilter, P_SORT: P_SORT, personenSortieren: personenSortieren, austrittVon: austrittVon, werktageBis: werktageBis, GEHEIM_WARNUNG: GEHEIM_WARNUNG, geheimWarnung: geheimWarnung, nachBekanntgabe: nachBekanntgabe, oeffentlich: oeffentlich,
    ROLLEN: ROLLEN, sicht: sicht, imUnternehmen: imUnternehmen, darfGeraet: darfGeraet, leitungen: leitungen, imTeam: imTeam, darfSehen: darfSehen, darfPerson: darfPerson, eigenFuer: eigenFuer, schrittSichtbar: schrittSichtbar, WARTET: WARTET,
    schaltjahr: schaltjahr, alterAm: alterAm, altersPruefung: altersPruefung, stundenGrenze: stundenGrenze, verteile: verteile, summeJeTag: summeJeTag, datumLesen: datumLesen, datumMaske: datumMaske,
    faelligkeit: faelligkeit, lage: lage, aufgaben: aufgaben, stand: stand, offener: offener, status: status, wannText: wannText, zahlen: zahlen };
})();
