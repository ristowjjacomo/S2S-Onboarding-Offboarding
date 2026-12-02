/* Datum, Fälligkeiten und Zugehörigkeit. Keine Oberfläche, nur Rechnen. */
window.KP = window.KP || {};

KP.logik = (function () {
  'use strict';
  var TAGE = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  var TAGE_LANG = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
  var MONATE = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'];
  var MONATE_LANG = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];

  function dat(iso) { return new Date(iso + 'T12:00:00Z'); }
  function iso(d) { return d.toISOString().slice(0, 10); }
  function gueltig(s) { return /^\d{4}-\d{2}-\d{2}$/.test(s || '') && !isNaN(dat(s)); }
  function plusTage(s, n) { var d = dat(s); d.setUTCDate(d.getUTCDate() + n); return iso(d); }
  function plusMonate(s, n) { var d = dat(s); d.setUTCMonth(d.getUTCMonth() + n); return iso(d); }
  /* Abstand zum Heute des Prototyps in Tagen. Minus heißt: liegt zurück. */
  function tage(s) { return Math.round((dat(s) - dat(KP.HEUTE)) / 86400000); }
  function de(s) { if (!s) return ''; var t = s.split('-'); return t[2] + '.' + t[1] + '.' + t[0]; }
  function kurz(s) {
    if (!s) return '';
    var t = s.split('-');
    var jahr = t[0] === KP.HEUTE.slice(0, 4) ? '' : t[0];
    return TAGE[dat(s).getUTCDay()] + ', ' + t[2] + '.' + t[1] + '.' + jahr;
  }
  function lang(s) { var d = dat(s); return TAGE_LANG[d.getUTCDay()] + ', ' + d.getUTCDate() + '. ' + MONATE_LANG[d.getUTCMonth()] + ' ' + d.getUTCFullYear(); }
  function wochenende(s) { var n = dat(s).getUTCDay(); return n === 6 ? 'Samstag' : (n === 0 ? 'Sonntag' : ''); }
  function tagZahl(s) { return s.split('-')[2]; }
  function monat(s) { return MONATE[Number(s.split('-')[1]) - 1]; }
  function relativ(s) {
    var n = tage(s);
    if (n === 0) return 'heute';
    if (n === 1) return 'morgen';
    if (n === -1) return 'gestern';
    if (n < 0) return 'vor ' + (-n) + ' Tagen';
    return 'in ' + n + ' Tagen';
  }

  function person(d, id) {
    id = Number(id);
    for (var i = 0; i < d.personen.length; i++) if (d.personen[i].id === id) return d.personen[i];
    return null;
  }
  function name(d, id) { var p = person(d, id); return p ? p.vorname + ' ' + p.nachname : ''; }
  function kuerzel(p) { return p ? ((p.vorname || '?').charAt(0) + (p.nachname || '').charAt(0)).toUpperCase() : '?'; }
  function anmeldename(vor, nach) {
    var f = function (s) {
      return String(s || '').toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
        .normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '');
    };
    return (f(vor) || 'vorname') + '.' + (f(nach) || 'nachname') + '@solutions2share.net';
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
    if (p.buero) g.push({ name: 'Büro ' + p.buero, grund: 'Büro' });
    if (p.modell === 'Homeoffice') g.push({ name: 'Homeoffice', grund: 'Arbeitsmodell' });
    if (p.typ) g.push({ name: p.typ === 'Mitarbeiter' ? 'Mitarbeitende' : p.typ, grund: 'Mitarbeitertyp' });
    return g;
  }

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
    return true;
  }
  function faelligkeit(t, v, p) {
    if (t.tage === 'probezeit') return plusTage(plusMonate(v.datum, p.probezeit || 6), -14);
    return plusTage(v.datum, t.tage);
  }
  function lage(erledigt, faellig) {
    if (erledigt) return 'erledigt';
    var n = tage(faellig);
    return n < 0 ? 'ueberfaellig' : (n <= 7 ? 'bald' : 'geplant');
  }
  /* Der Zeitplan eines Vorgangs: alle Schritte mit Datum, Zuständigkeit und Status. */
  function aufgaben(d, v, pFest) {
    var p = pFest || person(d, v.pid) || {};
    return d.vorlagen[v.art].filter(function (t) { return t.aktiv && passt(t.bed, v, p); }).map(function (t, i) {
      var faellig = faelligkeit(t, v, p);
      var text = t.text;
      if (t.key === 'postfach' && v.d.zugriff) text = 'Postfach in ein freigegebenes Postfach umwandeln, Zugriff für ' + name(d, v.d.zugriff);
      if (t.key === 'dateien' && v.d.dateien) text = 'Dateien an ' + name(d, v.d.dateien) + ' übergeben';
      if (t.key === 'ersterTag' && p.chef && name(d, p.chef)) text = 'Begrüßung am ersten Tag durch ' + name(d, p.chef);
      var erledigt = (v.done || {})[t.key] || '';
      return { key: t.key, text: text, wer: t.wer, wo: t.wo, hilfe: t.hilfe || '', faellig: faellig, erledigt: erledigt, lage: lage(erledigt, faellig),
        eigen: t.wer === 'Personal' || t.wer === 'Team', nr: i };
    }).sort(function (a, b) { return a.faellig < b.faellig ? -1 : a.faellig > b.faellig ? 1 : a.nr - b.nr; });
  }
  function stand(d, v) {
    var a = aufgaben(d, v);
    var offen = a.filter(function (t) { return !t.erledigt; });
    return { gesamt: a.length, fertig: a.length - offen.length, offen: offen.length,
      ueber: offen.filter(function (t) { return t.lage === 'ueberfaellig'; }).length,
      naechste: offen[0] || null, prozent: a.length ? Math.round((a.length - offen.length) / a.length * 100) : 100 };
  }
  /* Wo steht die Person gerade: kommt, aktiv, wechselt, geht, ausgetreten. */
  function status(d, p) {
    if (p.austritt) return tage(p.austritt) < 0 ? { k: 'weg', t: 'Ausgetreten am ' + de(p.austritt) } : { k: 'geht', t: 'Geht am ' + de(p.austritt) };
    if (tage(p.eintritt) > 0) return { k: 'kommt', t: 'Kommt am ' + de(p.eintritt) };
    var w = d.vorgaenge.filter(function (v) { return v.pid === p.id && v.art === 'Wechsel' && stand(d, v).offen > 0; })[0];
    if (w) return { k: 'wechselt', t: 'Wechselt am ' + de(w.datum) };
    return { k: 'aktiv', t: 'Aktiv' };
  }
  function wannText(t) {
    if (t === 'probezeit') return '14 Tage vor Ende der Probezeit';
    if (t === 0) return 'am Tag selbst';
    var n = Math.abs(t);
    return n + (n === 1 ? ' Tag ' : ' Tage ') + (t < 0 ? 'vorher' : 'danach');
  }

  return { gueltig: gueltig, plusTage: plusTage, plusMonate: plusMonate, tage: tage, de: de, kurz: kurz, lang: lang, wochenende: wochenende, tagZahl: tagZahl, monat: monat, relativ: relativ,
    person: person, name: name, kuerzel: kuerzel, anmeldename: anmeldename, lizenzen: lizenzen, zugehoerigkeit: zugehoerigkeit,
    aufgaben: aufgaben, stand: stand, status: status, wannText: wannText };
})();
