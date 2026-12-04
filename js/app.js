/* Oberfläche: Seiten, Klicks, Routing per #hash. Die Daten kommen aus daten.js, das Rechnen aus logik.js. */
(function () {
  'use strict';
  var L = KP.logik, LISTEN = KP.LISTEN, HEUTE = KP.HEUTE;
  var SP = KP.speicher, SPEICHER = SP.SCHLUESSEL.daten, THEMA = SP.SCHLUESSEL.thema, ENTWURF = SP.SCHLUESSEL.entwuerfe, TOUR = SP.SCHLUESSEL.tour, ANMELDUNG = SP.SCHLUESSEL.anmeldung;
  var $ = function (id) { return document.getElementById(id); };

  /* ---------- Kleine Helfer ---------- */
  function esc(s) { return String(s === undefined || s === null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var ICONS = {
    home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>',
    stelle: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5.500A1.500 1.500 0 0110.500 4h3A1.500 1.500 0 0115 5.500V7M3 12.500h18"/>',
    liste: '<path d="M8 6h13M8 12h13M8 18h13"/><path d="M3.500 6h.010M3.500 12h.010M3.500 18h.010"/>',
    personen: '<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c.600-3.600 3.200-5.500 6.500-5.500s5.900 1.900 6.500 5.500"/><path d="M16 4.600a3.500 3.500 0 010 6.800M18.500 14.800c1.700.800 2.700 2.500 3 5.200"/>',
    eintritt: '<circle cx="10" cy="8" r="3.500"/><path d="M3 20c.700-3.600 3.400-5.500 7-5.500 1.400 0 2.700.300 3.800.900"/><path d="M18 14v6M15 17h6"/>',
    austritt: '<path d="M10 4H6a2 2 0 00-2 2v12a2 2 0 002 2h4"/><path d="M15 8l4 4-4 4M19 12H9"/>',
    wechsel: '<path d="M7 4L3 8l4 4M3 8h14"/><path d="M17 12l4 4-4 4M21 16H7"/>',
    geraet: '<rect x="4" y="5" width="16" height="11" rx="2"/><path d="M2 20h20"/>',
    check: '<path d="M9 11l3 3 8-8"/><path d="M20 12v6a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h9"/>',
    haken: '<path d="M5 12.500l4.500 4.500L19 7.500"/>',
    pfeil: '<path d="M9 6l6 6-6 6"/>',
    zurueck: '<path d="M15 6l-6 6 6 6"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    glocke: '<path d="M6 16v-5a6 6 0 1112 0v5l1.500 2h-15z"/><path d="M10 20a2 2 0 004 0"/>',
    uhr: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    drucker: '<path d="M7 9V4h10v5"/><rect x="4" y="9" width="16" height="8" rx="2"/><path d="M7 14h10v6H7z"/>',
    kalender: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>',
    extern: '<path d="M14 5h5v5M19 5l-8 8"/><path d="M18 14v4a1 1 0 01-1 1H6a1 1 0 01-1-1V7a1 1 0 011-1h4"/>',
    schloss: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>',
    paragraf: '<path d="M15 6.5a3 3 0 00-6 0c0 3 6 3 6 6.500a3 3 0 01-3 3M9 17.500a3 3 0 006 0c0-3-6-3-6-6.500a3 3 0 013-3"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.010"/>',
    warn: '<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17h.010"/>',
    minus: '<path d="M6 12h12"/>',
    auge: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    ablage: '<path d="M4 7h16v12H4z"/><path d="M4 7l2-3h12l2 3M9 12h6"/>',
    regler: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
    halb: '<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 010 16z" fill="currentColor" stroke="none"/>',
    entwurf: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
    plus: '<path d="M12 6v12M6 12h12"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    sonne: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.900 4.900l1.400 1.400M17.700 17.700l1.400 1.400M4.900 19.100l1.400-1.400M17.700 6.300l1.400-1.400"/>',
    mond: '<path d="M20 14.500A8 8 0 019.500 4a8 8 0 1010.500 10.500z"/>',
    reset: '<path d="M4 12a8 8 0 108-8H7"/><path d="M10 1L7 4l3 3"/>',
    undo: '<path d="M9 7l-4 4 4 4"/><path d="M5 11h9a5 5 0 010 10h-3"/>',
    suche: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.500-3.500"/>',
    monitor: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M9 20h6M12 16v4"/>',
    headset: '<path d="M4 14v-2a8 8 0 0116 0v2"/><rect x="3" y="13" width="4" height="6" rx="1.500"/><rect x="17" y="13" width="4" height="6" rx="1.500"/>',
    handy: '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>',
    docking: '<rect x="3" y="9" width="18" height="6" rx="2"/><path d="M7 12h.010M11 12h6"/>',
    stift: '<path d="M4 20l4-1L19 8l-3-3L5 16z"/><path d="M14 7l3 3"/>',
    muell: '<path d="M4 7h16M10 11v6M14 11v6"/><path d="M6 7l1 12a2 2 0 002 2h6a2 2 0 002-2l1-12M9 7V4h6v3"/>'
  };
  function icon(n, extra) { return '<svg class="ic' + (extra ? ' ' + extra : '') + '" viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[n] || '') + '</svg>'; }
  function lese(obj, pfad) { return pfad.split('.').reduce(function (o, k) { return o ? o[k] : undefined; }, obj); }
  function setze(obj, pfad, wert) { var t = pfad.split('.'), o = obj; for (var i = 0; i < t.length - 1; i++) o = o[t[i]]; o[t[t.length - 1]] = wert; }
  function nachName(a, b) { return a.nachname.localeCompare(b.nachname, 'de'); }
  function schritteWort(n) { return n === 1 ? '1 Schritt' : n + ' Schritte'; }
  function landT(w) { return LISTEN.landText[w] || w; }
  function teamWort(wer) { return wer === 'IT' ? 'die IT' : (wer === 'Hardware' ? 'das Hardware-Team' : (wer === 'Lohn' ? 'die Lohnbuchhaltung' : 'das Team')); }
  function teamGross(wer) { var t = teamWort(wer); return t.charAt(0).toUpperCase() + t.slice(1); }

  /* Gleicht den vorhandenen Aufbau mit dem neuen ab, statt alles zu ersetzen.
     So bleibt der Fokus im Feld, und nur wirklich Neues wird animiert. */
  function gleicheAb(alt, neu) {
    var ak = Array.prototype.slice.call(alt.childNodes), nk = Array.prototype.slice.call(neu.childNodes);
    for (var i = 0; i < Math.max(ak.length, nk.length); i++) {
      var a = ak[i], n = nk[i];
      if (!a) { alt.appendChild(n); continue; }
      if (!n) { alt.removeChild(a); continue; }
      if (a.nodeType !== n.nodeType || a.nodeName !== n.nodeName || (a.nodeType === 1 && a.getAttribute('data-key') !== n.getAttribute('data-key'))) { alt.replaceChild(n, a); continue; }
      if (a.nodeType !== 1) { if (a.nodeValue !== n.nodeValue) a.nodeValue = n.nodeValue; continue; }
      var j, at = a.attributes, nt = n.attributes;
      for (j = at.length - 1; j >= 0; j--) if (!n.hasAttribute(at[j].name) && !(at[j].name === 'open' && a.nodeName === 'DETAILS')) a.removeAttribute(at[j].name);
      for (j = 0; j < nt.length; j++) if (a.getAttribute(nt[j].name) !== nt[j].value) a.setAttribute(nt[j].name, nt[j].value);
      var tag = a.nodeName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') {
        var w = tag === 'TEXTAREA' ? n.value : (n.getAttribute('value') || '');
        if (a !== document.activeElement && a.value !== w) a.value = w;
        continue;
      }
      gleicheAb(a, n);
      if (tag === 'SELECT' && a.value !== n.value) a.value = n.value;
    }
  }

  /* ---------- Speicher ---------- */
  /* Wo die Daten liegen, weiß nur js/speicher.js. Ohne Speicher läuft die Seite trotzdem, bis man sie schließt. */
  function hole(key) { return SP.holen(key); }
  function lege(key, wert) { SP.legen(key, wert); }
  function laden() {
    try { var x = JSON.parse(hole(SPEICHER)); if (x && x.version === 10 && x.personen && x.vorgaenge && x.geraete && x.vorlagen) { x.fragebogen = x.fragebogen || {}; x.anfragen = x.anfragen || []; dsInfoNachtragen(x); if (!x.stellen) { var bsp = KP.beispieldaten(); x.stellen = bsp.stellen; x.bewerbungen = bsp.bewerbungen; } return x; } } catch (err) { /* dann eben der Anfangsstand */ }
    return KP.beispieldaten();
  }
  function speichern() { lege(SPEICHER, JSON.stringify(d)); }
  var d = laden();
  /* Am ersten Tag wird aus „Reserviert“ von selbst „Ausgegeben“. */
  function ersterTag() { var f = L.ersterTagFaellig(d); f.forEach(function (g) { g.status = 'Ausgegeben'; }); return f.length; }
  ersterTag();
  var R = KP.regeln;
  function vollzeit() { return (d.einstellungen && Number(d.einstellungen.vollzeit)) || 40; }
  function urlaubStandard() { return (d.einstellungen && Number(d.einstellungen.urlaub)) || 30; }
  function artText(p) { return R.artName(R.artVon(p, vollzeit())) || p.typ || ''; }
  function tageVon(p) { return Number(p.tageZahl) || 5; }

  /* ---------- Zustand der Oberfläche ---------- */
  function leerE() {
    return { step: 1, vorname: '', nachname: '', privatMail: '', mobil: '', geburt: '', art: '', typ: '', eintritt: '', befristet: false, befristetBis: '', probezeit: 6, stunden: 40, erlaubnis: '',
      tageZahl: 5, verteilung: 'frei', tage: [], jeTagAn: false, jeTag: {}, urlaub: 30, beruf: '', dauer: 36, schultage: [], schulForm: '', schulTageZahl: 0, blockWochen: '', blockStart: '', jeTagEigen: false, praktikumArt: '', schule: '', schulKontakt: '',
      unternehmen: '', team: '', position: '', chef: 0, land: 'Germany', modell: '', buero: '', bueroGrund: '', bueroEigen: false,
      geraet: 'Laptop Windows', zubehoer: { 'Monitor': true, 'Headset': true, 'Dockingstation': false, 'Maus und Tastatur': true }, software: '',
      buddy: 0, startZeit: '09:00', notiz: '', doppeltOk: false, vertraulich: false };
  }
  function leerA() { return { step: 1, pid: 0, datum: '', austrittArt: '', bekannt: 'vertraulich', bekanntAm: '', geplant: '', tl: false, admin: false, postfach: 'shared', zugriff: 0, dateien: 0, notiz: true, rueckgabe: 'Büro', geraete: {} }; }
  function leerX() { return { pid: 0, datum: '', gehalt: false, vertraulich: false, neu: { unternehmen: '', team: '', position: '', chef: 0, modell: '', buero: '', bueroGrund: '', art: '', stunden: 0, tageZahl: 0 } }; }
  function leerG() { return { id: '', art: 'Laptop', modell: '', sn: '', pid: 0, versuch: false }; }
  function neuUi() {
    return { vFilter: 'Offen', vSuche: '', vTab: 'zeitplan', vWer: 'Alle', pFilter: 'Alle', pSuche: '', gFilter: 'Alle', gSuche: '', gNeu: null, clTab: 'Eintritt', hFilter: 'alle', vPflicht: false, zu: {}, druck: false, kSicht: (window.innerWidth || 1200) < 760 ? 'woche' : 'monat', kTag: HEUTE, kNur: 'alle', kErledigt: false, jFilter: 'alle', jSpaeter: false,
      e: leerE(), eVersuch: {}, a: leerA(), aVersuch: {}, x: leerX(), xVersuch: {}, s: leerS(), sVersuch: {}, sZeit: '', bf: {}, bAuf: 0, f: R.fragebogenLeer(), fVersuch: {}, fbOffen: {}, fZeit: '', beruehrt: {}, dp: null, datumFehler: {}, pruefSnap: {}, vonPruefen: null, planAuf: false, wofuer: '', letztesFeld: {}, zuw: '', gehalten: {}, frisch: '', demo: false, neuV: 0, neuG: '', modal: null, tour: null, clOk: {} };
  }
  var ui = neuUi();
  var route = { seite: 'uebersicht', id: '', q: new URLSearchParams('') };
  /* Angefangene Formulare bleiben als Entwürfe liegen. Es gibt mehrere nebeneinander, und sie überstehen das Neuladen. */
  var F_LEER = { e: leerE, a: leerA, x: leerX, s: function () { return leerS(); }, f: function () { return R.fragebogenLeer(); } };
  var EN = { akt: { e: '', a: '', x: '' }, zeit: {}, seit: {} };
  function uhr() { var t = new Date(); return ('0' + t.getHours()).slice(-2) + ':' + ('0' + t.getMinutes()).slice(-2); }
  function leseEntwuerfe() {
    var roh = hole(ENTWURF);
    try { var x = JSON.parse(roh); if (x && Array.isArray(x.liste)) return { liste: x.liste, akt: Object.assign({ e: '', a: '', x: '' }, x.akt) }; } catch (err) { /* kein Entwurf */ }
    return { liste: roh === null ? [beispielEntwurf()] : [], akt: { e: '', a: '', x: '' } };
  }
  /* Damit unter „Vorgänge“ gleich ein Entwurf zu sehen ist, liegt ein angefangener Eintritt bereit. Wer ihn löscht, ist ihn los. */
  function beispielEntwurf() {
    var f = Object.assign(leerE(), { step: 4, vorname: 'Frieda', nachname: 'Lorenz', privatMail: 'frieda.lorenz@beispiel.example', art: 'teilzeit', typ: 'Mitarbeiter', eintritt: '2027-02-01', probezeit: 6, stunden: 30, tageZahl: 4, unternehmen: LISTEN.unternehmen[0] });
    return { id: 'beispiel', beispiel: true, art: 'e', f: f, v: { 1: true, 2: true, 3: true }, seit: L.plusTage ? L.plusTage(HEUTE, -5) : HEUTE, am: L.plusTage ? L.plusTage(HEUTE, -2) : HEUTE, ms: 0, zeit: '16:42', feld: 'f-e-team' };
  }
  function schreibeEntwuerfe(liste) { var js = JSON.stringify({ liste: liste, akt: EN.akt }); if (hole(ENTWURF) !== js) lege(ENTWURF, js); }
  function ladeEntwurf() {
    var st = leseEntwuerfe();
    EN.akt = st.akt;
    ['e', 'a', 'x'].forEach(function (art) {
      var n = st.liste.filter(function (q) { return q.id === EN.akt[art] && q.art === art; })[0];
      if (n) { ui[art] = Object.assign(F_LEER[art](), n.f); ui[art + 'Versuch'] = n.v || {}; EN.zeit[art] = n.zeit; EN.seit[art] = n.seit; }
      else { EN.akt[art] = ''; ui[art] = F_LEER[art](); ui[art + 'Versuch'] = {}; }
    });
  }
  /* Schreibt die drei offenen Formulare in die Liste der Entwürfe. Leere Formulare stehen nicht in der Liste. */
  function speichereEntwurf() {
    var liste = leseEntwuerfe().liste;
    ['e', 'a', 'x'].forEach(function (art) {
      var id = EN.akt[art], i = -1, js = JSON.stringify(ui[art]);
      liste.forEach(function (n, k) { if (n.id === id) i = k; });
      if (!angefangen(ui[art], F_LEER[art])) { if (i >= 0) liste.splice(i, 1); EN.akt[art] = ''; EN.zeit[art] = ''; return; }
      if (i < 0) {
        id = EN.akt[art] = id || 'n' + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36);
        liste.push({ id: id, art: art, f: JSON.parse(js), v: ui[art + 'Versuch'], seit: HEUTE, am: HEUTE, ms: Date.now(), zeit: uhr(), feld: '', von: entwurfVon() });
        i = liste.length - 1;
      }
      var n = liste[i];
      if (JSON.stringify(n.f) !== js) { n.f = JSON.parse(js); n.ms = Date.now(); n.am = HEUTE; n.zeit = uhr(); }
      n.v = ui[art + 'Versuch']; if (ui.letztesFeld[art]) n.feld = ui.letztesFeld[art];
      EN.zeit[art] = n.zeit; EN.seit[art] = n.seit;
    });
    schreibeEntwuerfe(liste);
    return liste;
  }
  function angefangen(jetzt, leerFn) { var l = leerFn(); l.step = jetzt.step; return JSON.stringify(jetzt) !== JSON.stringify(l); }
  /* Legt das offene Formular zur Seite und fängt ein leeres an. Der alte Stand bleibt als Entwurf in der Liste. */
  function neuerEntwurf(art) { speichereEntwurf(); EN.akt[art] = ''; ui[art] = F_LEER[art](); ui[art + 'Versuch'] = {}; ui.beruehrt = {}; ui.letztesFeld[art] = ''; }
  function oeffneEntwurf(id) {
    var n = speichereEntwurf().filter(function (q) { return q.id === id; })[0];
    if (!n) return null;
    EN.akt[n.art] = id; ui[n.art] = Object.assign(F_LEER[n.art](), n.f); ui[n.art + 'Versuch'] = n.v || {}; ui.beruehrt = {}; ui.letztesFeld[n.art] = n.feld || '';
    speichereEntwurf();
    return n;
  }
  ladeEntwurf();

  /* ---------- Bausteine ---------- */
  var TON = { akzent: 'akzent', Eintritt: 'akzent', Austritt: 'warn', Wechsel: 'info', erledigt: 'ok', ueberfaellig: 'err', heute: 'akzent', bald: 'warn', geplant: 'neutral',
    kommt: 'akzent', geht: 'warn', aktiv: 'ok', wechselt: 'info', weg: 'neutral',
    Frei: 'neutral', Reserviert: 'akzent', 'Zu bestellen': 'warn', Bestellt: 'info', Vorbereitet: 'akzent', Unterwegs: 'info', 'Unterwegs zwischen Büros': 'info', Ausgegeben: 'ok', 'Rückgabe offen': 'err', vorhanden: 'ok', bestellen: 'warn', Entwurf: 'neutral', Ausgeschrieben: 'akzent', 'Bewerbungsschluss erreicht': 'warn', Auswahl: 'info', Besetzt: 'ok', Abgebrochen: 'neutral', 'Gespräch': 'info',
    Personal: 'akzent', Team: 'info', IT: 'neutral', Hardware: 'neutral', Lohn: 'neutral' };
  var LAGE = { erledigt: 'Erledigt', ueberfaellig: 'Überfällig', heute: 'Heute', bald: 'Diese Woche', geplant: 'Geplant' };
  var WER = { Personal: 'Personal', Team: 'Team', IT: 'IT', Hardware: 'Hardware', Lohn: 'Lohn' };
  /* Rollen: Was heißt die Rolle, was darf sie sehen, was steht in der Seitenleiste. */
  var ROLLE_NAME = { Personal: 'Personal', Geschaeftsfuehrung: 'Geschäftsführung', Admin: 'Admin', IT: 'IT', Hardware: 'Hardware', Lohn: 'Lohn und Buchhaltung', Teamleitung: 'Teamleitung', Mitarbeitende: 'Mitarbeitende', Neu: 'Neue Person (Fragebogen)' };
  var ROLLE_TEXT = {
    Personal: 'Du planst und behältst den Überblick. Konten, Programme und Zugänge richtet die IT ein.',
    Geschaeftsfuehrung: 'Du siehst alle Vorgänge und den Stand. Abhaken und Melden macht die Personalabteilung.',
    Admin: 'Du machst die Personalarbeit für ein Unternehmen und siehst nur dessen Personen, Vorgänge und Geräte.',
    Mitarbeitende: 'Du siehst dein eigenes Stammdatenblatt und wer neu anfängt oder geht, sobald es bekannt ist. Fragen beantwortet die Personalabteilung.',
    IT: 'Du richtest Konten, Programme und Zugänge ein. Geplant und gemeldet wird in der Personalabteilung.',
    Hardware: 'Du bestellst Geräte, richtest sie ein und nimmst sie am Ende zurück.',
    Lohn: 'Du meldest an und ab und stellst die Papiere aus.',
    Teamleitung: 'Du siehst dein Team: wer kommt, wer geht und was bei dir liegt.',
    Neu: 'Du füllst deinen Fragebogen aus. Mehr siehst du vor deinem ersten Tag nicht.' };
  var ROLLE_SEITEN = { IT: 'uebersicht vorgaenge vorgang kalender personen person geraete', Hardware: 'uebersicht vorgaenge vorgang kalender personen person geraete', Lohn: 'uebersicht vorgaenge vorgang kalender personen person', Teamleitung: 'uebersicht vorgaenge vorgang kalender personen person stellen stelle', Neu: 'fragebogen',
    Geschaeftsfuehrung: 'uebersicht vorgaenge vorgang kalender personen person geraete stellen stelle', Mitarbeitende: 'person' };
  /* Ein Admin darf alles wie Personal, aber nicht an den Vorlagen und Einstellungen, die für alle Unternehmen gelten. */
  var ADMIN_OHNE = ['checklisten', 'einstellungen'];
  /* Ältere gespeicherte Stände kennen den Schritt „Datenschutzinformation übergeben“ noch nicht. Er kommt vor den Fragebogen.
     Wo der Fragebogen schon raus ist, gilt die Information als übergeben. */
  function dsInfoNachtragen(x) {
    var e = x.vorlagen && x.vorlagen.Eintritt; if (!e || e.some(function (t) { return t.key === 'dsInfo'; })) return;
    var std = KP.vorlagenStandard().Eintritt.filter(function (t) { return t.key === 'dsInfo'; })[0], i = e.map(function (t) { return t.key; }).indexOf('unterlagen');
    e.splice(i < 0 ? 0 : i, 0, std);
    (x.vorgaenge || []).forEach(function (v) { if (v.art === 'Eintritt' && v.done && v.done.unterlagen && !v.done.dsInfo) v.done.dsInfo = v.done.unterlagen; });
  }
  function rolle() { return L.sicht(d); }
  function istPersonal() { return rolle().rolle === 'Personal'; }
  /* Steuer, Sozialversicherung, Bank und Gesundheit sehen nur Personal und Lohn. */
  function darfSensibel() { var r = rolle().rolle; return r === 'Personal' || r === 'Lohn'; }
  function navDarf(seite) { return seite === 'fragebogen' ? rolle().rolle === 'Neu' : (seite === 'ich' ? rolle().rolle === 'Mitarbeitende' : darfSeite(seite)); }
  function fbRec(pid) { return (d.fragebogen || {})[pid]; }
  function fbPersonen() { return d.personen.filter(function (p) { return !!fbRec(p.id); }).sort(nachName); }
  function fbCtx(p) { return { art: R.artVon(p, vollzeit()), eintritt: p.eintritt, heute: HEUTE, praktikumArt: p.praktikumArt }; }
  function fbPid() { var si = rolle(); return si.rolle === 'Neu' ? si.pid : Number(route.id) || 0; }
  function fbVorgang(pid) { return d.vorgaenge.filter(function (v) { return v.pid === pid && v.art === 'Eintritt'; })[0]; }
  function fbNotiz(pid, text, wer) { var v = fbVorgang(pid); if (v) v.verlauf.push([HEUTE, text, wer || ROLLE_NAME[rolle().rolle]]); }
  /* Welche Personalangaben eine Rolle auf dem Stammdatenblatt und im Vorgang nicht sieht. So entschieden am 03.12.2026:
     Die IT sieht weder Kontakt noch Probezeit und Urlaub, die Teamleitung sieht Probezeit und Urlaub, aber keinen privaten Kontakt. */
  var IT_KONTAKT_ZEIGEN = false; // Auf true setzen, wenn die IT Zugangsdaten an die private Adresse oder per SMS schickt.
  var AUSGEBLENDET = {
    IT: (IT_KONTAKT_ZEIGEN ? [] : ['privatMail', 'mobil']).concat(['probezeit', 'urlaub']),
    Teamleitung: ['privatMail', 'mobil']
  };
  function zeigtAngabe(k) { return (AUSGEBLENDET[rolle().rolle] || []).indexOf(k) < 0; }
  function darfSeite(seite) {
    var si = rolle(), r = si.rolle;
    if (seite === 'anmelden' || seite === 'anleitung' || seite === 'meinedaten') return true;
    if (si.anzeige === 'Admin' && ADMIN_OHNE.indexOf(seite) >= 0) return false;
    return r === 'Personal' || (ROLLE_SEITEN[r] || '').split(' ').indexOf(seite) >= 0;
  }
  /* ---------- Anmeldung im Prototyp ----------
     Wer nicht angemeldet ist, sieht nur die Anmeldeseite. Angemeldet wird als Demo-Person, ohne Passwort. */
  function angemeldet() { return !!hole(ANMELDUNG); }
  function demoFuer(si) {
    var x = KP.DEMO.filter(function (dm) { return dm.rolle === si.anzeige && (!dm.pid || si.rolle === 'Teamleitung' || si.rolle === 'Neu' || dm.pid === si.pid); })[0] || { titel: ROLLE_NAME[si.anzeige] };
    var p = (si.rolle === 'Teamleitung' || si.rolle === 'Neu' || si.rolle === 'Mitarbeitende') ? L.person(d, si.pid) : (x.pid ? L.person(d, x.pid) : null);
    return { name: p ? p.vorname + ' ' + p.nachname : (x.name || ROLLE_NAME[si.anzeige]), titel: si.anzeige === 'Admin' ? 'Admin bei ' + si.unternehmen : (si.rolle === 'Teamleitung' && p ? 'Teamleitung ' + p.team : x.titel), p: p };
  }
  function sAnmelden() {
    return '<section class="anmelden"><div class="anmelden-karte karte polster">' +
      '<img class="logo nur-hell" src="assets/logo-s2s-hell.png" alt="Solutions2Share" width="152" height="44"><img class="logo nur-dunkel" src="assets/logo-s2s-dunkel.png" alt="Solutions2Share" width="152" height="44">' +
      '<h1>Kontor Personal</h1><p class="unter">Eintritte, Austritte und Wechsel an einem Ort.</p>' +
      '<div class="meldung info demo-hinweis">' + icon('info') + '<span><strong>Demo.</strong> Das ist ein Klick-Prototyp mit erfundenen Daten. Es gibt kein Passwort und keine echte Anmeldung. Wähle eine Demo-Person, um Kontor mit ihren Rechten zu sehen.</span></div>' +
      '<h2 class="ms-titel">' + icon('schloss') + 'Mit Microsoft anmelden (Demo)</h2>' +
      '<ul class="demo-liste">' + KP.DEMO.map(function (dm) {
        var p = dm.pid ? L.person(d, dm.pid) : null, name = p ? p.vorname + ' ' + p.nachname : dm.name;
        return '<li><button type="button" class="demo-person" data-akt="anmelden" data-rolle="' + dm.rolle + '" data-pid="' + (dm.pid || 0) + '" data-firma="' + esc(dm.unternehmen || '') + '">' +
          '<span class="avatar" aria-hidden="true">' + esc(name.split(' ').map(function (t) { return t.charAt(0); }).join('').slice(0, 2)) + '</span><span class="demo-text"><strong>' + esc(name) + '</strong><span>' + esc(dm.titel) + '</span><small>' + esc(dm.text) + '</small></span>' + icon('pfeil') + '</button></li>';
      }).join('') + '</ul><p class="hinweis">In Kontor meldest du dich mit deinem Microsoft-Konto an. Rolle und Unternehmen kommen dann von dort.</p></div></section>';
  }
  /* „Du“ steht dort, wo die eigene Rolle dran ist. */
  function werKurz(wer, eigen) { var r = rolle().rolle; return (r === 'Teamleitung' ? wer === 'Team' && eigen !== false : wer === r) ? 'Du' : WER[wer]; }
  function rolleWer() { var r = rolle().rolle; return r === 'Teamleitung' ? 'Team' : r; }
  var HILFE_FUER = { Personal: 'die Personalabteilung', Team: 'die Teamleitung', IT: 'die IT', Hardware: 'das Hardware-Team', Lohn: 'die Lohnbuchhaltung' };
  var WER_LANG = { Personal: 'Personal', Team: 'Team', IT: 'IT', Hardware: 'Hardware', Lohn: 'Lohn und Buchhaltung' };
  var GERAET_ICON = { Laptop: 'geraet', Monitor: 'monitor', Headset: 'headset', Dockingstation: 'docking', Handy: 'handy', 'Maus und Tastatur': 'geraet' };
  var G_TEXT = { Frei: 'Frei (im Lager)' };

  function pille(text, ton) { return '<span class="pille t-' + (TON[ton || text] || 'neutral') + '">' + esc(text) + '</span>'; }
  /* Jede Person bekommt eine von sechs ruhigen Farben. Sie hängt an der Person, nicht am Zufall. */
  function avatarTon(p) { var n = Number(p && p.id) || ((p && (p.vorname || '') + (p.nachname || '')) || '').length; return 'av-' + (n % 6); }
  function avatar(p, gross) { return '<span class="avatar ' + avatarTon(p) + (gross ? ' ' + (gross === true ? 'gross' : gross) : '') + '" aria-hidden="true">' + esc(L.kuerzel(p)) + '</span>'; }
  /* Kleine, selbst gezeichnete Bilder für leere Zustände und Erfolge. Eine Farbe, wenige Linien. */
  var BILDER = {
    fertig: '<rect class="b-flaeche" x="34" y="18" width="52" height="64" rx="8"/><rect x="34" y="18" width="52" height="64" rx="8"/><path d="M50 14h20v10H50z" class="b-flaeche"/><path d="M50 14h20v10H50z"/><path d="M47 52l9 9 17-19"/><path d="M98 22v8M94 26h8M20 54v6M17 57h6M100 60l3 3M103 60l-3 3"/>',
    pflanze: '<path class="b-flaeche" d="M44 62h32l-4 22H48z"/><path d="M44 62h32l-4 22H48z"/><path d="M60 62V40"/><path class="b-flaeche" d="M60 44c-2-10-10-14-18-14 0 10 6 16 18 14z"/><path d="M60 44c-2-10-10-14-18-14 0 10 6 16 18 14z"/><path class="b-flaeche" d="M60 52c2-9 9-13 17-13 0 9-6 14-17 13z"/><path d="M60 52c2-9 9-13 17-13 0 9-6 14-17 13z"/><path d="M26 84h68"/><path d="M96 24v6M93 27h6"/>',
    leer: '<path class="b-flaeche" d="M28 46l10-18h44l10 18v30a6 6 0 01-6 6H34a6 6 0 01-6-6z"/><path d="M28 46l10-18h44l10 18v30a6 6 0 01-6 6H34a6 6 0 01-6-6z"/><path d="M28 46h22a10 10 0 0020 0h22"/><path d="M60 8v10M48 12l3 6M72 12l-3 6"/>',
    suche: '<circle class="b-flaeche" cx="54" cy="44" r="22"/><circle cx="54" cy="44" r="22"/><path d="M70 60l18 18"/><path d="M44 40h20M44 49h12"/><path d="M96 26v6M93 29h6M22 70l3 3M25 70l-3 3"/>',
    kalender: '<rect class="b-flaeche" x="26" y="22" width="68" height="60" rx="8"/><rect x="26" y="22" width="68" height="60" rx="8"/><path d="M26 40h68M44 14v14M76 14v14"/><path d="M42 54h8M56 54h8M70 54h8M42 68h8"/><circle class="b-punkt" cx="60" cy="68" r="5"/>',
    tuer: '<path d="M22 84h76"/><path class="b-flaeche" d="M40 84V22h28l14 8v54z"/><path d="M40 84V22h28v62"/><path d="M68 22l14 8v54H68"/><circle class="b-punkt" cx="74" cy="56" r="2.5"/><path d="M96 34l8-4M96 46h9M24 34l-8-4M24 46h-9"/>',
    post: '<rect class="b-flaeche" x="24" y="30" width="72" height="48" rx="8"/><rect x="24" y="30" width="72" height="48" rx="8"/><path d="M24 38l36 24 36-24"/><path d="M100 14v8M96 18h8M16 20l3 3M19 20l-3 3"/>',
    geraet: '<rect class="b-flaeche" x="30" y="24" width="60" height="40" rx="6"/><rect x="30" y="24" width="60" height="40" rx="6"/><path d="M20 76h80"/><path d="M52 76l2-12h12l2 12"/><path d="M50 44l6 6 14-14"/>'
  };
  function bild(name, klein) { return '<svg class="bild' + (klein ? ' klein' : '') + '" viewBox="0 0 120 96" aria-hidden="true">' + (BILDER[name] || BILDER.leer) + '</svg>'; }
  var BILD_FUER = { check: 'fertig', haken: 'pflanze', uhr: 'pflanze', liste: 'leer', personen: 'leer', kalender: 'kalender', suche: 'suche', geraet: 'geraet', mail: 'post' };
  function balken(st) { return '<span class="balken" role="img" aria-label="' + st.fertig + ' von ' + st.gesamt + ' Schritten erledigt"><span class="' + (st.offen === 0 ? 'voll' : '') + '" style="width:' + st.prozent + '%"></span></span>'; }
  /* Feedback 16: Technik (Gruppen, Lizenzen, Speicherorte) sieht Personal nur aufgeklappt. IT und Admin sehen sie offen. */
  function technikZu() { return rolle().anzeige === 'Personal'; }
  function technik(inhalt, titel) {
    if (!technikZu()) return inhalt;
    return '<details class="technik"><summary>' + icon('info') + '<span>' + (titel || 'Mehr erfahren: was die IT daraus macht') + '</span></summary><div class="technik-inhalt">' + inhalt + '</div></details>';
  }
  function leer(ic, text, knopf) { return '<div class="leer">' + bild(BILDER[ic] ? ic : BILD_FUER[ic]) + '<p>' + text + '</p>' + (knopf || '') + '</div>'; }
  function kopf(titel, unter, rechts) {
    return '<div class="kopf"><div><h1>' + titel + '</h1>' + (unter ? '<p class="unter">' + unter + '</p>' : '') + '</div>' + (rechts ? '<div class="kopf-rechts">' + rechts + '</div>' : '') + '</div>';
  }
  function chips(liste, aktiv, pfad, label) {
    return '<div class="chips" role="group" aria-label="' + esc(label) + '">' + liste.map(function (c) {
      var w = c.w === undefined ? c : c.w, t = c.t === undefined ? c : c.t;
      return '<button type="button" class="chip' + (w === aktiv ? ' an' : '') + (c.ton ? ' c-' + c.ton : '') + '" aria-pressed="' + (w === aktiv) + '" data-akt="setze" data-pfad="' + pfad + '" data-wert="' + esc(w) + '">' + esc(t) + (c.n !== undefined ? ' <span class="zahl">' + c.n + '</span>' : '') + '</button>';
    }).join('') + '</div>';
  }
  /* Ein Eingabefeld in drei festen Zeilen: Label, Feld, Meldungen. So stehen Felder in einer Reihe immer auf gleicher Höhe.
     Fehlt eine Pflichtangabe, ist das Feld ruhig markiert. Rot wird es erst bei einem falschen Format oder beim Anlegen. */
  var SANFT = {};
  function meldungen(id, o, sanft) {
    return '<div class="feld-unten">' + (o.schnell || '') + (o.fehler ? '<p class="' + (sanft ? 'fehlt-text' : 'fehler') + '" id="' + id + '-f">' + icon(sanft ? 'info' : 'warn') + '<span>' + esc(o.fehler) + '</span></p>' : '') +
      (o.hinweis ? '<p class="hinweis' + (o.achtung ? ' achtung' : '') + '" id="' + id + '-h">' + o.hinweis + '</p>' : '') + '</div>';
  }
  function feld(o) {
    if (o.typ === 'date' && o.fehler && o.wert && !L.gueltig(o.wert) && ui.datumFehler[o.pfad]) o.fehler = ui.datumFehler[o.pfad];
    var id = 'f-' + o.pfad.replace(/[^a-z0-9]/gi, '-'), sanft = !!(o.fehler && SANFT[o.pfad]), offen = ui.wofuer === id;
    var beschr = (o.fehler ? id + '-f ' : '') + (o.hinweis ? id + '-h' : '');
    var attr = ' id="' + id + '" data-feld="' + o.pfad + '"' + (o.zahl ? ' data-typ="zahl"' : '') + (o.fehler && !sanft ? ' aria-invalid="true"' : '') + (beschr ? ' aria-describedby="' + beschr.trim() + '"' : '') + (o.pflicht ? ' aria-required="true"' : '') + (o.gesperrt ? ' disabled' : '');
    var innen, text = !o.optionen && !o.mehrzeilig && (!o.typ || o.typ === 'text' || o.typ === 'email' || o.typ === 'tel');
    var gut = text && !o.fehler && o.gut !== false && String(o.wert || '').trim() !== '' && ui.beruehrt[o.pfad];
    if (o.optionen) {
      innen = '<select' + attr + '>' + (o.leer !== false ? '<option value="' + (o.zahl ? '0' : '') + '">' + esc(o.leer || 'Bitte wählen') + '</option>' : '') + o.optionen.map(function (x) {
        var w = x.w === undefined ? x : x.w, t = x.t === undefined ? x : x.t;
        return '<option value="' + esc(w) + '"' + (String(w) === String(o.wert) ? ' selected' : '') + '>' + esc(t) + '</option>';
      }).join('') + '</select>';
    } else if (o.mehrzeilig) {
      innen = '<textarea' + attr + (o.mehr || '') + ' rows="3" placeholder="' + esc(o.platz || '') + '">' + esc(o.wert) + '</textarea>';
    } else if (o.typ === 'date') {
      innen = datumFeld(o, attr, id);
    } else {
      innen = '<input' + attr + ' type="' + (o.typ || 'text') + '" value="' + esc(o.wert) + '"' + (o.platz ? ' placeholder="' + esc(o.platz) + '"' : '') + (o.mehr || '') + '>';
    }
    return '<div class="feld f3' + (o.fehler ? (sanft ? ' hat-fehlt' : ' hat-fehler') : '') + (gut ? ' gut' : '') + (o.breit ? ' breit' : '') + (o.klasse ? ' ' + o.klasse : '') + '">' +
      '<div class="feld-kopf"><label for="' + id + '">' + esc(o.label) + (o.pflicht ? ' <span class="stern" aria-hidden="true">*</span>' : (o.ohneFreiwillig ? '' : ' <span class="freiwillig">freiwillig</span>')) + '</label>' + (o.ort || '') +
        (o.wofuer ? '<button type="button" class="wofuer-knopf" data-akt="wofuer" data-id="' + id + '" aria-expanded="' + offen + '">' + icon('info') + 'Wofür brauchen wir das?</button>' : '') + '</div>' +
      '<div class="feld-mitte">' + innen + (gut ? '<span class="gut-haken" aria-hidden="true">' + icon('haken') + '</span>' : '') +
        (offen ? '<div class="popover" id="' + id + '-w" role="note"><p>' + esc(o.wofuer) + '</p><button type="button" class="rund klein" data-akt="wofuer" data-id="' + id + '" aria-label="Erklärung schließen">' + icon('x') + '</button></div>' : '') + '</div>' +
      meldungen(id, o, sanft) + '</div>';
  }

  /* ---------- Eigene Datumsauswahl ----------
     Tippen geht immer: „12032004“, „12.3.2004“ oder „12.3.04“. Die Punkte setzen sich beim Tippen selbst.
     Beim Geburtsdatum öffnet die Auswahl bei den Jahren, sonst bei den Tagen im passenden Monat. */
  var MONATE = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
  var TAGNAMEN = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
  function dpModus(pfad) { return /\.geburt$/.test(pfad) ? 'geburt' : 'tag'; }
  function dpId(pfad) { return 'f-' + pfad.replace(/[^a-z0-9]/gi, '-'); }
  function dpGrenzen(mehr) { var a = /\smin="([\d-]+)"/.exec(mehr || ''), b = /\smax="([\d-]+)"/.exec(mehr || ''); return { min: a ? a[1] : '', max: b ? b[1] : '' }; }
  function jahr18() { return Number(HEUTE.slice(0, 4)) - 18; }
  function datumFeld(o, attr, id) {
    var g = dpGrenzen(o.mehr), modus = dpModus(o.pfad), offen = !!(ui.dp && ui.dp.pfad === o.pfad);
    var mehr = (o.mehr || '').replace(/\s(min|max|autocomplete)="[^"]*"/g, '');
    var wert = L.gueltig(o.wert) ? L.de(o.wert) : (o.wert || '');
    return '<div class="datum-feld' + (offen ? ' offen' : '') + '"><input' + attr + ' type="text" inputmode="numeric" autocomplete="' + (modus === 'geburt' ? 'bday' : 'off') + '" maxlength="12" data-datum="' + modus + '" data-min="' + g.min + '" data-max="' + g.max + '" value="' + esc(wert) + '" placeholder="TT.MM.JJJJ"' + mehr + '>' +
      '<button type="button" class="datum-knopf" data-akt="dpAuf" data-pfad="' + o.pfad + '" aria-label="' + esc(o.label) + ': Kalender ' + (offen ? 'schließen' : 'öffnen') + '" aria-haspopup="dialog" aria-expanded="' + offen + '"' + (offen ? ' aria-controls="' + id + '-dp"' : '') + (o.gesperrt ? ' disabled' : '') + '>' + icon('kalender') + '</button>' +
      (offen ? dpPanel(o, id) : '') + '</div>';
  }
  function dpErlaubt(iso) { var p = ui.dp; if (p.min && iso < p.min) return 'Früher geht nicht. Frühestens am ' + L.de(p.min) + '.'; if (p.max && iso > p.max) return 'Später geht nicht. Spätestens am ' + L.de(p.max) + '.'; return ''; }
  function dpTagLabel(iso) { var t = new Date(iso + 'T12:00:00'); return TAGNAMEN[t.getDay()] + ', ' + Number(iso.slice(8)) + '. ' + MONATE[Number(iso.slice(5, 7)) - 1] + ' ' + iso.slice(0, 4); }
  function dpPanel(o, id) {
    var p = ui.dp, kopf = '', inhalt = '', wert = L.gueltig(o.wert) ? o.wert : '';
    var knopf = function (akt, wert2, label, text, extra) { return '<button type="button" class="dp-k" data-akt="' + akt + '"' + (wert2 !== '' ? ' data-wert="' + wert2 + '"' : '') + ' aria-label="' + esc(label) + '"' + (extra || '') + '>' + text + '</button>'; };
    if (p.ebene === 'jahre') {
      var von = p.modus === 'geburt' ? 1930 : Number(HEUTE.slice(0, 4)) - 10, bis = p.modus === 'geburt' ? Number(HEUTE.slice(0, 4)) : Number(HEUTE.slice(0, 4)) + 10;
      if (p.min) von = Math.max(von, Number(p.min.slice(0, 4))); if (p.max) bis = Math.min(bis, Number(p.max.slice(0, 4)));
      kopf = '<span class="dp-titel" id="' + id + '-dp-t">Jahr wählen</span>';
      var jahre = [];
      for (var j = von; j <= bis; j++) jahre.push('<button type="button" class="dp-jahr' + (p.modus === 'geburt' && j === jahr18() ? ' dp-18' : '') + (wert && Number(wert.slice(0, 4)) === j ? ' gewaehlt' : '') + '" data-akt="dpJahr" data-wert="' + j + '" tabindex="' + (j === p.jahr ? '0' : '-1') + '"' + (j === p.jahr ? ' data-fokus="1"' : '') + (p.modus === 'geburt' && j === jahr18() ? ' title="Wer ' + j + ' geboren ist, wird dieses Jahr 18."' : '') + (wert && Number(wert.slice(0, 4)) === j ? ' aria-pressed="true"' : '') + '>' + j + '</button>');
      inhalt = '<div class="dp-jahre" role="group" aria-label="Jahre">' + jahre.join('') + '</div>';
    } else if (p.ebene === 'monate') {
      kopf = knopf('dpHoch', '', 'Zurück zu den Jahren', icon('zurueck')) + '<span class="dp-titel" id="' + id + '-dp-t">' + p.jahr + '</span>' + knopf('dpBlaettern', -12, 'Ein Jahr zurück', icon('pfeil', 'dreh')) + knopf('dpBlaettern', 12, 'Ein Jahr weiter', icon('pfeil'));
      inhalt = '<div class="dp-monate" role="group" aria-label="Monate ' + p.jahr + '">' + MONATE.map(function (m, i) {
        var erster = p.jahr + '-' + ('0' + (i + 1)).slice(-2) + '-01', letzter = L.monatEnde(erster), aus = (p.min && letzter < p.min) || (p.max && erster > p.max);
        return '<button type="button" class="dp-monat' + (wert && wert.slice(0, 7) === erster.slice(0, 7) ? ' gewaehlt' : '') + '" data-akt="dpMonat" data-wert="' + i + '" tabindex="' + (i === p.monat ? '0' : '-1') + '"' + (i === p.monat ? ' data-fokus="1"' : '') + (aus ? ' disabled title="' + esc(dpErlaubt(aus && p.min && letzter < p.min ? letzter : erster)) + '"' : '') + '>' + m.slice(0, 3) + '<span class="unsichtbar">' + m.slice(3) + '</span></button>';
      }).join('') + '</div>';
    } else {
      var erster1 = p.jahr + '-' + ('0' + (p.monat + 1)).slice(-2) + '-01', start = L.wocheStart(erster1), zeilen = [];
      kopf = knopf('dpBlaettern', -1, 'Ein Monat zurück', icon('pfeil', 'dreh')) + '<span class="dp-titel" id="' + id + '-dp-t">' + knopf('dpEbene', 'monate', 'Monat wählen, jetzt ' + MONATE[p.monat], MONATE[p.monat]) + knopf('dpEbene', 'jahre', 'Jahr wählen, jetzt ' + p.jahr, String(p.jahr)) + '</span>' + knopf('dpBlaettern', 1, 'Ein Monat weiter', icon('pfeil'));
      for (var w = 0; w < 6; w++) {
        var zelle = [];
        for (var t = 0; t < 7; t++) {
          var iso = L.plusTage(start, w * 7 + t), grund = dpErlaubt(iso), ft = L.feiertagOrte(iso, ['BY', 'MV']), wochenende = t >= 5, fremd = iso.slice(0, 7) !== erster1.slice(0, 7);
          var titel = grund || (ft ? 'Feiertag: ' + ft.name + (ft.ueberall ? '' : ' (nur ' + ft.wo.join(', ') + ')') : (wochenende ? 'Wochenende' : ''));
          zelle.push('<td><button type="button" class="dp-tag' + (fremd ? ' fremd' : '') + (wochenende ? ' we' : '') + (ft ? ' ft' : '') + (iso === HEUTE ? ' heute' : '') + (iso === wert ? ' gewaehlt' : '') + '" data-akt="dpTag" data-wert="' + iso + '" tabindex="' + (iso === p.fokus ? '0' : '-1') + '"' + (iso === p.fokus ? ' data-fokus="1"' : '') +
            ' aria-label="' + esc(dpTagLabel(iso) + (ft ? ', Feiertag ' + ft.name : '') + (iso === HEUTE ? ', heute' : '')) + '"' + (iso === wert ? ' aria-pressed="true"' : '') + (iso === HEUTE ? ' aria-current="date"' : '') + (grund ? ' aria-disabled="true"' : '') + (titel ? ' title="' + esc(titel) + '"' : '') + '>' + Number(iso.slice(8)) + '</button></td>');
        }
        zeilen.push('<tr>' + zelle.join('') + '</tr>');
        if (L.plusTage(start, (w + 1) * 7).slice(0, 7) !== erster1.slice(0, 7) && w >= 3) break;
      }
      inhalt = '<table class="dp-tage"><thead><tr>' + ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'].map(function (k, i) { return '<th scope="col" abbr="' + TAGNAMEN[(i + 1) % 7] + '">' + k + '</th>'; }).join('') + '</tr></thead><tbody>' + zeilen.join('') + '</tbody></table>';
    }
    var heuteGrund = dpErlaubt(HEUTE);
    return '<div class="datum-pop" id="' + id + '-dp" role="dialog" aria-modal="false" aria-labelledby="' + id + '-dp-t" data-ebene="' + p.ebene + '"><div class="dp-kopf">' + kopf + '</div>' + inhalt +
      '<div class="dp-fuss">' + (p.modus === 'geburt' ? '' : '<button type="button" class="btn sekundaer klein" data-akt="dpTag" data-wert="' + HEUTE + '"' + (heuteGrund ? ' disabled title="' + esc(heuteGrund) + '"' : '') + '>Heute</button>') +
      '<button type="button" class="btn sekundaer klein" data-akt="dpLeeren">Leeren</button><button type="button" class="btn sekundaer klein" data-akt="dpZu">Schließen</button></div></div>';
  }
  function dpOeffnen(pfad) {
    var inp = $(dpId(pfad)); if (!inp) return;
    var wert = lese(ui, pfad), modus = dpModus(pfad), min = inp.dataset.min || '', max = inp.dataset.max || '';
    var fokus = L.gueltig(wert) ? wert : (modus === 'geburt' ? jahr18() + '-01-01' : HEUTE);
    if (!L.gueltig(wert) && min && fokus < min) fokus = min; if (!L.gueltig(wert) && max && fokus > max) fokus = max;
    ui.dp = { pfad: pfad, modus: modus, min: min, max: max, ebene: modus === 'geburt' ? 'jahre' : 'tage', jahr: Number(fokus.slice(0, 4)), monat: Number(fokus.slice(5, 7)) - 1, fokus: fokus, neu: true, erst: true };
    zeichne();
  }
  function dpSchliessen(zumFeld) { var pfad = ui.dp && ui.dp.pfad; ui.dp = null; zeichne(); if (zumFeld && pfad && $(dpId(pfad))) $(dpId(pfad)).focus({ preventScroll: true }); }
  function dpWaehle(iso) {
    var p = ui.dp; if (!p || dpErlaubt(iso)) return;
    setze(ui, p.pfad, iso); ui.beruehrt[p.pfad] = true; ui.datumFehler[p.pfad] = ''; nachSetzen(p.pfad, iso); dpSchliessen(true);
  }
  function dpFokus(iso) { var p = ui.dp; p.fokus = iso; p.jahr = Number(iso.slice(0, 4)); p.monat = Number(iso.slice(5, 7)) - 1; p.neu = true; zeichne(); }
  /* Nach dem Zeichnen: Fokus in die Auswahl, das Jahr in die Mitte der Liste. */
  function dpNachZeichnen() {
    var p = ui.dp; if (!p || !p.neu) return; p.neu = false;
    var pop = document.querySelector('.datum-pop'); if (!pop) return;
    if (p.erst) { p.erst = false; if (pop.scrollIntoView && getComputedStyle(pop).position === 'absolute') pop.scrollIntoView({ block: 'nearest' }); }
    var f = pop.querySelector('[data-fokus="1"]') || pop.querySelector('.dp-k');
    if (p.ebene === 'jahre' && f) { var liste = pop.querySelector('.dp-jahre'); liste.scrollTop = f.offsetTop - liste.clientHeight / 2 + f.offsetHeight / 2; }
    if (f) f.focus({ preventScroll: true });
  }
  function dpTaste(ev) {
    var p = ui.dp, k = ev.key; if (!p) return false;
    if (k === 'Escape') { dpSchliessen(true); return true; }
    var schritt = 0;
    if (p.ebene === 'tage') {
      schritt = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[k] || 0;
      if (schritt) { dpFokus(L.plusTage(p.fokus, schritt)); return true; }
      if (k === 'PageUp' || k === 'PageDown') { dpFokus(L.plusMonate(p.fokus, k === 'PageUp' ? -1 : 1)); return true; }
      if (k === 'Home' || k === 'End') { dpFokus(L.plusTage(p.fokus, k === 'Home' ? -((new Date(p.fokus + 'T12:00:00').getDay() + 6) % 7) : 6 - (new Date(p.fokus + 'T12:00:00').getDay() + 6) % 7)); return true; }
    } else if (p.ebene === 'monate') {
      schritt = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -3, ArrowDown: 3 }[k] || 0;
      if (schritt) { p.monat = Math.max(0, Math.min(11, p.monat + schritt)); p.neu = true; zeichne(); return true; }
      if (k === 'PageUp' || k === 'PageDown') { p.jahr += k === 'PageUp' ? -1 : 1; p.neu = true; zeichne(); return true; }
    } else {
      schritt = { ArrowUp: -1, ArrowDown: 1, ArrowLeft: -1, ArrowRight: 1, PageUp: -10, PageDown: 10 }[k] || 0;
      if (schritt) { var b = [].map.call(document.querySelectorAll('.dp-jahr'), function (x) { return Number(x.dataset.wert); }); p.jahr = Math.max(b[0], Math.min(b[b.length - 1], p.jahr + schritt)); p.neu = true; zeichne(); var f = document.querySelector('.dp-jahr[data-fokus="1"]'); if (f) f.scrollIntoView({ block: 'nearest' }); return true; }
    }
    return false;
  }
  /* Auswahl als Knöpfe oder Karten. */
  function wahl(o) {
    var id = 'w-' + o.pfad.replace(/[^a-z0-9]/gi, '-'), sanft = !!(o.fehler && SANFT[o.pfad]);
    return '<div class="feld f3' + (o.schmal ? '' : ' breit') + (o.fehler ? (sanft ? ' hat-fehlt' : ' hat-fehler') : '') + '"><div class="feld-kopf"><span class="feld-label" id="' + id + '">' + esc(o.label) + (o.pflicht ? ' <span class="stern" aria-hidden="true">*</span>' : '') + '</span>' + (o.ort || '') + '</div>' +
      '<div class="feld-mitte"><div class="wahl' + (o.karten ? ' karten' : '') + '" role="group" aria-labelledby="' + id + '">' + o.optionen.map(function (x) {
        var w = x.w === undefined ? x : x.w, t = x.t === undefined ? x : x.t, an = w === o.wert;
        return '<button type="button" class="wahl-knopf' + (an ? ' an' : '') + '" aria-pressed="' + an + '" data-akt="setze" data-pfad="' + o.pfad + '" data-wert="' + esc(w) + '"' + (typeof w === 'number' ? ' data-typ="zahl"' : typeof w === 'boolean' ? ' data-typ="bool"' : '') + (o.gesperrt ? ' disabled' : '') + '>' +
          '<span class="wahl-titel">' + esc(t) + '</span>' + (x.text ? '<span class="wahl-text">' + esc(x.text) + '</span>' : '') + '</button>';
      }).join('') + '</div></div>' + meldungen(id, o, sanft) + '</div>';
  }
  /* Schnellauswahl: kleine Knöpfe, die einen Wert ins Feld setzen. */
  function schnell(pfad, werte, aktiv, einheit, label) {
    return '<div class="schnell" role="group" aria-label="' + esc(label) + '">' + werte.map(function (w) { return '<button type="button" class="chip klein' + (Number(aktiv) === w ? ' an' : '') + '" aria-pressed="' + (Number(aktiv) === w) + '" data-akt="setze" data-pfad="' + pfad + '" data-wert="' + w + '" data-typ="zahl">' + R.zahlText(w) + (einheit ? ' ' + einheit : '') + '</button>'; }).join('') + '</div>';
  }
  /* Wochentage zum An- und Abwählen. */
  function tageWahl(o) {
    var id = 'w-' + o.pfad.replace(/[^a-z0-9]/gi, '-'), sanft = !!(o.fehler && SANFT[o.pfad]), liste = o.wert || [];
    return '<div class="feld f3 breit' + (o.fehler ? (sanft ? ' hat-fehlt' : ' hat-fehler') : '') + '"><div class="feld-kopf"><span class="feld-label" id="' + id + '">' + esc(o.label) + (o.pflicht ? ' <span class="stern" aria-hidden="true">*</span>' : ' <span class="freiwillig">freiwillig</span>') + '</span></div>' +
      '<div class="feld-mitte"><div class="wahl wochentage" role="group" aria-labelledby="' + id + '">' + R.WOCHENTAGE.map(function (t) { var an = liste.indexOf(t.k) >= 0; return '<button type="button" class="wahl-knopf tag' + (an ? ' an' : '') + '" aria-pressed="' + an + '" aria-label="' + t.name + '" data-akt="tagUm" data-pfad="' + o.pfad + '" data-wert="' + t.k + '"><span class="wahl-titel">' + t.kurz + '</span></button>'; }).join('') + '</div></div>' + meldungen(id, o, sanft) + '</div>';
  }
  /* Mailadressen brechen nur vor dem @ und vor einem Punkt um, nie mitten im Wort. */
  function mailHtml(s) { return esc(s).replace(/([@.])/g, '<wbr>$1'); }
  function dl(zeilen) {
    return '<dl class="angaben">' + zeilen.filter(function (z) { return z && z[1] !== undefined && z[1] !== ''; }).map(function (z) { return '<div><dt>' + esc(z[0]) + '</dt><dd>' + (z[2] ? z[1] : (/^[^\s@]+@[^\s@]+$/.test(String(z[1])) ? mailHtml(z[1]) : esc(z[1]))) + '</dd></div>'; }).join('') + '</dl>';
  }
  /* Für welche Unternehmen darf die angemeldete Person anlegen? Ein Admin nur für seins. */
  function meineFirmen() { var u = rolle().unternehmen; return u ? [u] : LISTEN.unternehmen; }
  function personOptionen(filter) {
    return d.personen.filter(function (p) { return filter(p) && L.darfPerson(d, p); }).sort(nachName).map(function (p) { return { w: p.id, t: p.vorname + ' ' + p.nachname + ' · ' + p.team }; });
  }
  function istIntern(p) { var k = L.status(d, p).k; return k === 'aktiv' || k === 'wechselt'; }
  /* Vorgesetzt sein kann, wer fest angestellt ist und nicht in Ausbildung, Praktikum, Minijob oder Werkstudium. Wer schon führt, steht oben. */
  var NICHT_FUEHREN = ['werkstudent', 'praktikum', 'ausbildung', 'minijob', 'schueler', 'freelancer', 'eor'];
  function chefOptionen(gewaehlt, ohne) {
    var le = {}; L.leitungen(d).forEach(function (p) { le[p.id] = 1; });
    return d.personen.filter(function (p) { return L.darfPerson(d, p) && p.id !== ohne && (p.id === Number(gewaehlt) || (istIntern(p) && NICHT_FUEHREN.indexOf(R.artVon(p, vollzeit())) < 0)); })
      .sort(function (a, b) { return (le[b.id] || 0) - (le[a.id] || 0) || nachName(a, b); })
      .map(function (p) { return { w: p.id, t: p.vorname + ' ' + p.nachname + ' · ' + p.team + (le[p.id] ? ' · führt schon ein Team' : '') }; });
  }
  /* Pate oder Patin: seit mindestens drei Monaten da. Das eigene Team steht oben. */
  function pateOptionen(gewaehlt, team) {
    var grenze = L.plusTage(HEUTE, -90);
    return d.personen.filter(function (p) { return L.darfPerson(d, p) && (p.id === Number(gewaehlt) || (istIntern(p) && p.eintritt <= grenze)); })
      .sort(function (a, b) { return ((b.team === team) - (a.team === team)) || nachName(a, b); })
      .map(function (p) { return { w: p.id, t: p.vorname + ' ' + p.nachname + ' · ' + p.team }; });
  }
  /* ---------- Formulare in freier Reihenfolge ---------- */
  function fPfad(art, k) { return art === 'x' ? (k === 'pid' || k === 'datum' ? 'x.' + k : 'x.neu.' + k) : art + '.' + k; }
  function fLeer(art, k) {
    if (k === 'doppelt' || k === 'nichts') return true;
    var w = lese(ui, fPfad(art, k));
    return w === '' || w === 0 || w === null || w === undefined || w === false || (typeof w === 'number' && isNaN(w)) || (Array.isArray(w) && !w.length);
  }
  function fStufe(art, k) { var fe = FORM[art].felder; return Number(Object.keys(fe).filter(function (n) { return fe[n].indexOf(k) >= 0; })[0]) || 1; }
  /* Welche Meldung steht am Feld? Falsche Formate sofort nach dem Verlassen, fehlende Pflichtangaben erst, wenn der Schritt einmal verlassen wurde. */
  function zeigeFehler(art, alle) {
    var F = {}, v = ui[art + 'Versuch'] || {};
    Object.keys(alle).forEach(function (k) {
      var pfad = fPfad(art, k), leer = fLeer(art, k);
      var zeigen = !!alle[k] && (v.alle || v[fStufe(art, k)] || (!leer && ui.beruehrt[pfad]));
      F[k] = zeigen ? alle[k] : '';
      SANFT[pfad] = !!(zeigen && leer && !v.alle);
    });
    return F;
  }
  /* Stand je Schritt: voll, teil oder leer, dazu die Angaben, die noch fehlen. */
  function fStand(art) {
    var cfg = FORM[art], f = cfg.fehler(), v = ui[art + 'Versuch'] || {}, leer = F_LEER[art](), jetzt = ui[art], summe = 0;
    var st = Object.keys(cfg.felder).map(function (n) {
      var keys = cfg.felder[n], fehl = keys.filter(function (k) { return f[k]; });
      var anders = keys.some(function (k) { var pf = fPfad(art, k).split('.').slice(1).join('.'); return JSON.stringify(lese(jetzt, pf)) !== JSON.stringify(lese(leer, pf)); });
      summe += fehl.length;
      return { nr: Number(n), fehl: fehl, z: fehl.length ? (anders ? 'teil' : 'offen') : (keys.length && (anders || v[n] || v.alle) ? 'voll' : 'offen') };
    });
    st.forEach(function (x) { if (!cfg.felder[x.nr].length) x.z = summe === 0 && st.every(function (y) { return y === x || y.z === 'voll'; }) ? 'voll' : 'offen'; });
    return st;
  }
  function fehlListe(art) {
    var cfg = FORM[art], f = cfg.fehler(), liste = [];
    Object.keys(cfg.felder).forEach(function (n) { cfg.felder[n].forEach(function (k) { if (f[k]) liste.push({ k: k, nr: Number(n), schritt: cfg.namen[n - 1], label: cfg.label[k] || k, text: f[k] }); }); });
    return liste;
  }
  function fehlWort(n) { return n === 1 ? '1 Angabe fehlt noch' : n + ' Angaben fehlen noch'; }
  function schritteLeiste(art) {
    var cfg = FORM[art], step = ui[art].step, st = fStand(art);
    return '<ol class="stufen" aria-label="Schritte im Formular. Du kannst jeden Schritt jederzeit öffnen.">' + cfg.namen.map(function (n, i) {
      var x = st[i], nr = i + 1, fehlt = x.fehl.length, unter = fehlt ? fehlWort(fehlt) : '';
      var zeichen = x.z === 'voll' ? icon('haken') : (x.z === 'teil' ? icon('halb') : nr);
      return '<li class="stufe ' + x.z + (nr === step ? ' jetzt' : '') + '"><button type="button" data-akt="' + art + 'Stufe" data-nr="' + nr + '"' + (nr === step ? ' aria-current="step"' : '') +
        '><span class="unsichtbar">Schritt </span><span class="stufe-nr">' + zeichen + '</span><span class="stufe-text"><span class="stufe-name">' + (typeof zeichen === 'number' ? '' : '<span class="unsichtbar">' + nr + ' </span>') + n + '</span>' + (unter ? '<small>' + unter + '</small>' : '<span class="unsichtbar">, ' + (x.z === 'voll' ? 'vollständig' : 'noch offen') + '</span>') + '</span></button></li>';
    }).join('') + '</ol>';
  }
  /* Die freundliche Liste vor dem Anlegen: was noch fehlt, jede Zeile führt direkt ins Feld. */
  function fehlKasten(art, satz, inline) {
    var liste = fehlListe(art), mehrere = FORM[art].namen.length > 1;
    if (inline) return fehlKastenInline(art, liste, inline);
    if (!liste.length) return '';
    return '<div class="fehl-kasten" id="fehl-kasten" tabindex="-1" role="group" aria-labelledby="fehl-titel"><h3 id="fehl-titel">' + icon('info') + fehlWort(liste.length) + '</h3><p>' + satz + ' Ein Klick auf eine Zeile bringt dich direkt ins Feld.</p><ul>' +
      liste.map(function (x) { return '<li><button type="button" data-akt="zuFeld" data-art="' + art + '" data-key="' + x.k + '"><strong>' + esc(x.label) + '</strong><span>' + esc(x.text) + '</span>' + (mehrere ? '<small>Schritt ' + x.nr + ', ' + esc(x.schritt) + '</small>' : '') + icon('pfeil') + '</button></li>'; }).join('') + '</ul></div>';
  }
  /* Auf „Prüfen“: Was fehlt, füllst du gleich hier aus. Die Zeilen bleiben stehen, bis du den Schritt verlässt,
     damit ein Feld nicht unter der Hand verschwindet, sobald es gültig ist. Der Zähler oben zählt mit. */
  function fehlKastenInline(art, liste, inline) {
    var snap = ui.pruefSnap[art] || (ui.pruefSnap[art] = []);
    liste.forEach(function (x) { if (snap.indexOf(x.k) < 0) snap.push(x.k); });
    if (!snap.length) return '';
    var offen = {}; liste.forEach(function (x) { offen[x.k] = x; });
    var cfg = FORM[art], zeilen = snap.map(function (k) {
      var x = offen[k], nr = fStufe(art, k), schritt = cfg.namen[nr - 1], label = cfg.label[k] || k, html = inline(k);
      var stift = '<button type="button" class="rund klein still fk-stift" data-akt="vonPruefen" data-art="' + art + '" data-nr="' + nr + '" data-key="' + k + '" title="Im Schritt „' + esc(schritt) + '“ ändern">' + icon('stift') + '<span class="unsichtbar">' + esc(label) + ' im Schritt ' + esc(schritt) + ' ändern</span></button>';
      if (!html) return '<li data-key="fk-' + k + '" class="' + (x ? '' : 'fertig') + '"><button type="button" data-akt="vonPruefen" data-art="' + art + '" data-nr="' + nr + '" data-key="' + k + '" data-fehlt="1"><strong>' + esc(label) + '</strong><span>' + esc(x ? x.text : 'erledigt') + '</span><small>Im Schritt ' + nr + ', ' + esc(schritt) + ' ausfüllen</small>' + icon(x ? 'pfeil' : 'haken') + '</button></li>';
      return '<li data-key="fk-' + k + '" class="fk-feld' + (x ? '' : ' fertig') + '"><div class="felder">' + html + '</div>' + stift + '</li>';
    }).join('');
    var n = liste.length;
    return '<div class="fehl-kasten inline' + (n ? '' : ' alles-da') + '" id="fehl-kasten" tabindex="-1" role="group" aria-labelledby="fehl-titel"><h3 id="fehl-titel" aria-live="polite">' + icon(n ? 'info' : 'haken') + '<span class="fk-zahl">' + (n ? fehlWort(n) : 'Alles da') + '</span></h3><p>' +
      (n ? 'Trag es gleich hier ein. Mit dem Stift kommst du in den passenden Schritt.' : 'Du kannst jetzt bestätigen.') + '</p><ul>' + zeilen + '</ul></div>';
  }
  /* Eine Zeile statt der langen Liste: wie viele Schritte geplant werden und wann der erste ist. Der Link öffnet den Plan im Seitenfenster. */
  function planZeile(plan, ohne) {
    if (!plan.length) return '<p class="plan-zeile leise">' + icon('kalender') + '<span>' + ohne + '</span></p>';
    return '<p class="plan-zeile" id="plan-zeile">' + icon('kalender') + '<span><strong>' + schritteWort(plan.length) + '</strong> ' + (plan.length === 1 ? 'wird' : 'werden') + ' geplant, der erste am ' + L.kurz(plan[0].faellig).replace(/\.$/, '') + '.</span> ' +
      '<button type="button" class="link-knopf" data-akt="planAuf" aria-haspopup="dialog">Zeitplan ansehen</button></p>' + planHinweis(plan);
  }
  function planFenster(plan) {
    if (!ui.planAuf) return '';
    return '<div class="sf-hg" data-akt="planZu"></div><div class="seitenfenster" id="seitenfenster" role="dialog" aria-modal="true" aria-labelledby="sf-titel"><header class="sf-kopf"><div><h2 id="sf-titel">So geht es weiter</h2><p>' + schritteWort(plan.length) + ', jeder mit Datum und Zuständigkeit</p></div>' +
      '<button type="button" class="rund" data-akt="planZu" aria-label="Zeitplan schließen">' + icon('x') + '</button></header><div class="sf-inhalt">' + (plan.length ? miniPlan(plan) : '<p class="hinweis">Noch kein Zeitplan.</p>') + '</div></div>';
  }
  /* Kommst du von „Prüfen“, sagt der Schritt das, und der Hauptknopf bringt dich zurück. */
  function vonPruefenHinweis(art) {
    var vp = ui.vonPruefen, f = ui[art], letzte = FORM[art].namen.length;
    if (!vp || vp.art !== art || f.step === letzte) return '';
    var fertig = !fStand(art)[f.step - 1].fehl.length;
    return '<div class="meldung ' + (vp.fehlt && fertig ? 'ok' : 'info') + ' von-pruefen" role="status">' + icon(vp.fehlt && fertig ? 'haken' : 'zurueck') + '<span>' + (vp.fehlt && fertig ? '<strong>Alles da, zurück zur Prüfung.</strong> ' : '<strong>Du kommst von Prüfen.</strong> ') +
      '<button type="button" class="link-knopf" data-akt="zuPruefen" data-art="' + art + '">Zurück zu Prüfen</button></span></div>';
  }
  function pruefStift(art, nr, name) {
    return '<button type="button" class="btn still klein pruef-stift" data-akt="vonPruefen" data-art="' + art + '" data-nr="' + nr + '" title="' + esc(name) + ' ändern">' + icon('stift') + '<span class="unsichtbar">' + esc(name) + ' ändern</span></button>';
  }
  function fokusFeld(art, k) {
    var id = fPfad(art, k).replace(/[^a-z0-9]/gi, '-'), a = $('ansicht');
    var f = $('f-' + id) || a.querySelector('[aria-labelledby="w-' + id + '"] button') || (k === 'doppelt' ? a.querySelector('.feld.doppelt button') : null) || (k === 'nichts' ? $('f-x-neu-team') : null) || $('stufe-titel');
    if (f) { f.focus({ preventScroll: true }); f.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
  }
  function zeigeFehlKasten() { var k = $('fehl-kasten'); if (k) { k.classList.remove('wackel'); void k.offsetWidth; k.classList.add('wackel'); k.focus({ preventScroll: true }); k.scrollIntoView({ block: 'center', behavior: 'smooth' }); } }
  function geheStufe(art, nr) { var f = ui[art]; if (art === 'e') eSauber(); ui[art + 'Versuch'][f.step] = true; if (f.step !== nr) ui.pruefSnap[art] = null; if (nr === FORM[art].namen.length) ui.vonPruefen = null; f.step = nr; ui.wofuer = ''; ui.planAuf = false; neueStufe(); }
  /* Name eines Entwurfs. Ohne Namen heißt er „Neuer Eintritt ohne Namen“. */
  function entwurfName(art, f) {
    var p;
    if (art === 'e') { var n = (L.sauber(f.vorname) + ' ' + L.sauber(f.nachname)).trim(); return n ? 'Eintritt von ' + n : 'Neuer Eintritt ohne Namen'; }
    p = L.person(d, f.pid);
    return p ? (art === 'a' ? 'Austritt von ' : 'Wechsel von ') + p.vorname + ' ' + p.nachname : (art === 'a' ? 'Austritt ohne Person' : 'Wechsel ohne Person');
  }
  function entwurfMarke(art) {
    var andere = leseEntwuerfe().liste.filter(function (n) { return n.art === art && n.id !== EN.akt[art]; }).length;
    var mehr = andere ? '<a class="btn still klein" id="entwurf-mehr" href="#/vorgaenge?filter=Entw%C3%BCrfe">' + icon('entwurf') + (andere === 1 ? '1 ' + (angefangen(ui[art], F_LEER[art]) ? 'weiterer ' : '') + 'Entwurf' : andere + ' ' + (angefangen(ui[art], F_LEER[art]) ? 'weitere ' : '') + 'Entwürfe') + '</a>' : '';
    if (!angefangen(ui[art], F_LEER[art])) return mehr;
    return mehr + '<div class="entwurf-marke">' + icon('entwurf') + '<span><strong>' + esc(entwurfName(art, ui[art])) + '</strong><small>Entwurf, begonnen am ' + L.de(EN.seit[art] || HEUTE) + '</small></span>' +
      '<button type="button" class="btn still klein" data-akt="neuerEntwurf" data-art="' + art + '" title="Dieser Entwurf bleibt liegen, und du fängst ein leeres Formular an.">' + icon('plus') + 'Neu anfangen</button></div>';
  }
  function fehltWert(label, wert) { return wert ? [label, wert] : [label, '<span class="fehlt-wert">fehlt noch</span>', true]; }
  /* Sagt kurz, warum ein Termin nicht auf dem rechnerischen Tag liegt. */
  function verlegtText(t) { return L.verlegtSatz(t); }
  function miniPlan(aufg) {
    return '<ol class="miniplan">' + aufg.map(function (t) {
      return '<li' + (t.faellig < HEUTE ? ' class="vorbei"' : '') + '><span class="mp-datum">' + L.kurz(t.faellig) + '</span><span class="mp-text">' + esc(t.text) + (t.faellig < HEUTE ? ' <span class="mp-marke">schon fällig</span>' : '') + (t.verlegt ? ' <span class="mp-marke ruhig">' + esc(verlegtText(t)) + '</span>' : '') + '</span>' + pille(werKurz(t.wer), t.wer) + '</li>';
    }).join('') + '</ol>';
  }
  function lizenzMarken(liz) { return '<ul class="marken schlicht">' + liz.map(function (l) { return '<li data-key="' + esc(l.name) + '"><span>' + esc(l.name) + '</span><small>' + esc(l.text) + '</small></li>'; }).join('') + '</ul>'; }
  function gruppenMarken(g) { return '<ul class="marken">' + g.map(function (x) { return '<li data-key="' + esc(x.name) + '"><span>' + esc(x.name) + '</span><small>wegen ' + x.grund + '</small></li>'; }).join('') + '</ul>'; }

  /* „Was bedeutet das?“: ein kleines Fragezeichen an Begriffen, die neu sein könnten. */
  function wort(key, text) { var w = KP.WORTE[key]; return w ? '<button type="button" class="wort" data-akt="wort" data-key="' + key + '"' + (text ? '' : ' aria-label="Was bedeutet ' + esc(w.titel) + '?"') + '>' + (text ? esc(text) : icon('info')) + '</button>' : ''; }
  /* Dezente Markierung für Schritte, die das Gesetz vorgibt. Ein Klick zeigt Grund und Quelle. */
  function pflichtKnopf(key, text, mehr) {
    return '<button type="button" class="pflicht" data-akt="pflicht" data-key="' + esc(key) + '"' + (mehr || '') + ' aria-label="Pflicht. Grund und Quelle zeigen für: ' + esc(text) + '">' + icon('paragraf') + 'Pflicht</button>';
  }
  /* Zeitraum einer Phase in Worten. */
  function phaseZeit(x) {
    if (!x.von) return 'bis ' + L.de(x.bis).slice(0, 6);
    if (!x.bis) return 'ab ' + L.de(x.von).slice(0, 6);
    return x.von === x.bis ? L.de(x.von) : L.de(x.von).slice(0, 6) + ' bis ' + L.de(x.bis);
  }
  function phaseMarke(v, p, kurz) {
    var ph = L.phaseJetzt(v, p);
    return '<span class="phase-marke' + (ph.key === 'ende' ? ' ende' : '') + '">' + (ph.key === 'ende' ? '' : (kurz ? '<span class="unsichtbar">Phase: </span>' : 'Phase: ')) + esc(ph.name) + '</span>';
  }
  /* Die Leiste über dem Zeitplan: wo stehen wir, was kommt als Nächstes. */
  function phasenLeiste(v, p, aufg, wahl) {
    var liste = L.phasen(v, p), jetzt = L.phaseJetzt(v, p);
    var satz = jetzt.key === 'ende' ? 'Alle Phasen sind durchlaufen.' + (aufg.some(function (t) { return !t.erledigt; }) ? ' Ein paar Schritte sind noch offen.' : '')
      : 'Gerade läuft „' + esc(jetzt.name) + '“' + (jetzt.bis ? ' (bis ' + L.de(jetzt.bis) + ')' : '') + '.' + (jetzt.naechste ? ' Danach kommt „' + esc(jetzt.naechste.name) + '“.' : ' Das ist die letzte Phase.');
    return '<div class="phasen-box" id="phasen"><p class="phasen-satz">' + satz + ' ' + wort('phase') + '</p><ol class="phasen" aria-label="Phasen dieses Vorgangs">' + liste.map(function (x, i) {
      var a = aufg.filter(function (t) { return t.phase === x.key; }), fertig = a.filter(function (t) { return t.erledigt; }).length;
      return '<li class="phase p-' + x.lage + (wahl === x.key ? ' gewaehlt' : '') + '"' + (x.lage === 'jetzt' ? ' aria-current="step"' : '') + ' data-key="pl-' + x.key + '"><button type="button" data-akt="phaseWahl" data-wert="' + x.key + '" aria-pressed="' + (wahl === x.key) + '"' + (a.length ? '' : ' disabled') + '>' +
        '<span class="phase-nr">' + (x.lage === 'vorbei' && fertig === a.length ? icon('haken') : (i + 1)) + '</span><span class="phase-text"><strong>' + esc(x.name) + (x.lage === 'jetzt' ? ' <span class="phase-jetzt">Jetzt</span>' : '') + '</strong><span>' + phaseZeit(x) + '</span>' +
        '<span class="phase-stand">' + (a.length ? fertig + ' von ' + a.length + ' erledigt' : 'keine Schritte') + '</span></span></button></li>';
    }).join('') + '<li class="phase alle' + (wahl === 'alle' ? ' gewaehlt' : '') + '" data-key="pl-alle"><button type="button" data-akt="phaseWahl" data-wert="alle" aria-pressed="' + (wahl === 'alle') + '"><span class="phase-nr">' + icon('liste') + '</span><span class="phase-text"><strong>Alle Phasen</strong><span>' + aufg.length + ' Schritte</span><span class="phase-stand">' + aufg.filter(function (t) { return t.erledigt; }).length + ' erledigt</span></span></button></li></ol>' +
      '<p class="phasen-tipp">Tipp auf eine Phase, um nur ihre Schritte zu sehen.</p></div>';
  }

  /* Eine Zeile im Zeitplan. */
  function schritt(v, t, o) {
    o = o || {};
    var p = L.person(d, v.pid) || {}, schluessel = v.id + '-' + t.key, an = !!t.erledigt;
    var wann = an ? 'erledigt am ' + L.de(t.erledigt) : L.kurz(t.faellig) + ' · ' + L.relativ(t.faellig);
    var box = t.eigen
      ? '<button type="button" class="haken' + (an ? ' an' : '') + (ui.frisch === schluessel ? ' frisch' : '') + '" data-akt="haken" data-vid="' + v.id + '" data-schritt="' + t.key + '" aria-pressed="' + an + '" aria-label="' + (an ? 'Wieder öffnen: ' : 'Abhaken: ') + esc(t.text) + '">' + icon('haken') + '</button>'
      : '<span class="haken fremd' + (an ? ' an' : '') + (ui.frisch === schluessel ? ' frisch' : '') + '" title="' + (an ? 'Erledigt' : (t.wer === 'Personal' ? 'Wird grün, sobald die Personalabteilung fertig ist.' : 'Wird grün, sobald ' + teamWort(t.wer) + ' fertig ist.')) + '">' + icon(an ? 'haken' : 'uhr') + '</span>';
    var aktion = '';
    if (o.geraete && !an && ((v.art === 'Austritt' && t.key === 'rueckgabe') || (v.art === 'Eintritt' && (t.key === 'bestellen' || t.key === 'einrichten' || t.key === 'versand')))) aktion += '<a class="btn sekundaer klein" href="#/geraete?suche=' + encodeURIComponent(p.vorname + ' ' + p.nachname) + '">' + icon('geraet') + 'Zu den Geräten</a>';
    if (v.art === 'Eintritt' && t.key === 'unterlagen' && !an && v.id > 0 && istPersonal() && fbRec(v.pid) && R.fragebogenStand(fbRec(v.pid)) === 'offen') aktion += '<button type="button" class="btn sekundaer klein" data-akt="fbSenden" data-pid="' + v.pid + '">' + icon('mail') + 'Fragebogen senden</button>';
    if (v.art === 'Eintritt' && t.key === 'dsInfo' && v.id > 0 && istPersonal()) aktion += '<button type="button" class="btn sekundaer klein" data-akt="dsInfo" data-vid="' + v.id + '">' + icon('schloss') + 'Information ansehen</button>';
    if (v.art === 'Eintritt' && t.key === 'willkommen' && t.eigen && !an && v.id > 0) aktion += '<button type="button" class="btn sekundaer klein" data-akt="mail" data-vid="' + v.id + '">' + icon('mail') + 'Mail ansehen</button>';
    var extra = '';
    if (v.art === 'Eintritt' && t.key === 'vertrag' && o.hilfe) {
      var vs = L.vertragStand(v);
      extra = '<div class="vstatus" role="group" aria-label="Stand des Vertrags"><span class="vstatus-label">Vertrag:</span>' + L.VERTRAG_STUFEN.map(function (n, i) {
        return t.eigen ? '<button type="button" class="vstufe' + (i === vs ? ' an' : '') + (i < vs ? ' vorbei' : '') + '" aria-pressed="' + (i === vs) + '" data-akt="vertrag" data-vid="' + v.id + '" data-stufe="' + i + '">' + (i < vs ? icon('haken') : '') + n + '</button>'
          : '<span class="vstufe' + (i === vs ? ' an' : '') + (i < vs ? ' vorbei' : '') + '">' + n + '</span>';
      }).join('') + '</div>' + (p.befristetBis && vs < 2 ? '<div class="schritt-achtung">' + icon('warn') + '<span>Befristet bis ' + L.de(p.befristetBis) + ': auf Papier unterschreiben, und zwar vor dem ersten Tag. ' + wort('befristung', 'Warum?') + '</span></div>' : '');
    }
    if (!t.eigen && o.erinnern && !an && istPersonal()) {
      aktion += d.erinnert[schluessel] ? '<span class="still-text">' + icon('haken') + 'Erinnert</span>' : '<button type="button" class="btn sekundaer klein" data-akt="erinnern" data-vid="' + v.id + '" data-schritt="' + t.key + '" title="' + teamGross(t.wer) + ' bekommt eine kurze Nachricht.">' + icon('glocke') + 'Erinnern</button>';
    }
    if (!t.eigen && o.demo && ui.demo && istPersonal()) aktion += '<button type="button" class="btn demo klein" data-akt="demo" data-vid="' + v.id + '" data-schritt="' + t.key + '">' + (an ? 'Zurücknehmen' : 'Als ' + t.wer + ' erledigen') + '</button>';
    var marken = (t.pflicht ? pflichtKnopf(t.pflicht, t.text, ' data-vid="' + v.id + '" data-schritt="' + t.key + '"') : '') + (t.wo === 'Kenjo' ? '<span class="ort-kenjo">' + (o.hilfe ? wort('kenjo', 'in Kenjo erledigen') : 'in Kenjo erledigen') + '</span>' : '');
    var frist = t.frist && !an && t.frist !== t.faellig ? '<span class="frist">spätestens am ' + L.de(t.frist) + '</span>' : '';
    return '<li class="schritt l-' + t.lage + '" data-key="' + schluessel + '">' + box +
      '<div class="schritt-mitte"><div class="schritt-titel">' + esc(t.text) + '</div><div class="schritt-meta">' +
      (o.person ? '<a href="#/vorgang/' + v.id + '">' + esc(p.vorname + ' ' + p.nachname) + ' · ' + v.art + '</a><span class="trenn">·</span>' : pille(werKurz(t.wer, t.eigen), t.wer)) +
      '<span>' + wann + '</span>' + frist + marken + (t.verlegt && !an ? '<span class="verlegt">' + icon('kalender') + esc(verlegtText(t)) + '</span>' : '') + (t.zusatz ? '<span class="zusatz">' + icon(t.erledigt ? 'haken' : 'geraet') + esc(t.zusatz) + '</span>' : '') + (o.person && !t.eigen ? '<span class="trenn">·</span><span>' + WER_LANG[t.wer] + '</span>' : '') + '</div>' +
      (o.hilfe && t.hilfe && !an ? '<div class="schritt-hilfe">' + (t.eigen ? '' : '<b>Für ' + HILFE_FUER[t.wer] + ':</b> ') + esc(t.hilfe) + '</div>' : '') + extra + '</div>' +
      '<div class="schritt-rechts">' + pille(LAGE[t.lage], t.lage) + aktion + '</div></li>';
  }

  /* ---------- Rahmen: Menü, Suche, Thema ---------- */
  var NAV = [
    ['fragebogen', 'Mein Fragebogen', 'entwurf'], ['uebersicht', 'Übersicht', 'home'], ['vorgaenge', 'Vorgänge', 'liste'], ['kalender', 'Kalender', 'kalender'], ['personen', 'Personen', 'personen'],
    ['-', 'Melden'], ['stellen', 'Stellen', 'stelle'], ['eintritt', 'Neuer Eintritt', 'eintritt'], ['austritt', 'Austritt melden', 'austritt'], ['wechsel', 'Wechsel melden', 'wechsel'],
    ['-', 'Verwalten'], ['geraete', 'Geräte', 'geraet'], ['wiederkehrend', 'Jedes Jahr', 'reset'], ['checklisten', 'Checklisten', 'check'], ['einstellungen', 'Einstellungen', 'regler'],
    ['-', 'Für dich'], ['ich', 'Mein Stammdatenblatt', 'personen'], ['meinedaten', 'Meine Daten', 'schloss']
  ];
  var TITEL = { meinedaten: 'Meine Daten', anleitung: 'Anleitung', stellen: 'Stellen', stelle: 'Stelle', anmelden: 'Anmelden', uebersicht: 'Übersicht', vorgaenge: 'Vorgänge', vorgang: 'Vorgang', kalender: 'Kalender', personen: 'Personen', person: 'Stammdatenblatt', eintritt: 'Neuer Eintritt', austritt: 'Austritt melden', wechsel: 'Wechsel melden', geraete: 'Geräte', wiederkehrend: 'Jedes Jahr', checklisten: 'Checklisten', einstellungen: 'Einstellungen', fragebogen: 'Fragebogen', entwuerfe: 'Entwürfe' };
  function alleAufgaben() { var a = []; d.vorgaenge.forEach(function (v) { if (!L.darfSehen(d, v)) return; L.aufgaben(d, v).forEach(function (t) { if (L.schrittSichtbar(d, v, t)) a.push({ v: v, t: t }); }); }); return a; }
  function zeichneRahmen() {
    var aktiv = route.seite === 'person' && rolle().rolle === 'Mitarbeitende' ? 'ich' : ({ vorgang: 'vorgaenge', person: 'personen', stelle: 'stellen' }[route.seite] || route.seite);
    var zz = L.zahlen(d), meine = zz.ueber + zz.heute, offen = zz.offen;
    var ne = sichtbareEntwuerfe().length;
    var zahl = { uebersicht: [meine, 'für dich heute fällig oder überfällig'], vorgaenge: [offen + ne, ne ? 'offene Vorgänge und Entwürfe' : 'offene Vorgänge'] };
    var sichtbar = NAV.filter(function (n, i) { return n[0] === '-' ? NAV.slice(i + 1).some(function (m, j, rest) { return m[0] !== '-' && navDarf(m[0]) && !rest.slice(0, j).some(function (x) { return x[0] === '-'; }); }) : navDarf(n[0]); });
    var html = sichtbar.map(function (n) {
      if (n[0] === '-') return '<div class="nav-gruppe">' + n[1] + '</div>';
      var z = zahl[n[0]];
      return '<a class="nav-punkt' + (aktiv === n[0] ? ' an' : '') + '" href="' + (n[0] === 'ich' ? '#/person/' + rolle().pid : '#/' + n[0]) + '"' + (aktiv === n[0] ? ' aria-current="page"' : '') + '>' + icon(n[2]) + '<span>' + n[1] + '</span>' +
        (z && z[0] ? '<span class="nav-zahl" title="' + z[0] + ' ' + z[1] + '"><span aria-hidden="true">' + z[0] + '</span><span class="unsichtbar">, ' + z[0] + ' ' + z[1] + '</span></span>' : '') + '</a>';
    }).join('');
    var t = document.createElement('div'); t.innerHTML = html; gleicheAb($('nav'), t);
    var kr = '<span class="kr-start">Personal</span>' + icon('pfeil');
    if (route.seite === 'vorgang') kr += '<a href="#/vorgaenge">Vorgänge</a>' + icon('pfeil') + '<span class="kr-jetzt">' + esc(vorgangName()) + '</span>';
    else if (route.seite === 'stelle') { var krS = L.stelle(d, route.id); kr += '<a href="#/stellen">Stellen</a>' + icon('pfeil') + '<span class="kr-jetzt">' + esc(krS && L.darfStelle(d, krS) ? (krS.titel || 'Stelle ohne Titel') : 'Neue Stelle') + '</span>'; }
    else if (route.seite === 'person') kr += '<a href="#/personen">Personen</a>' + icon('pfeil') + '<span class="kr-jetzt">' + esc(L.name(d, route.id) || 'Person') + '</span>';
    else kr += '<span class="kr-jetzt">' + (TITEL[route.seite] || 'Übersicht') + '</span>';
    $('kruemel').innerHTML = kr;
    zeichneSicht();
  }
  /* Der Umschalter „Ansicht als“. Er wird nur neu gebaut, wenn sich etwas ändert, damit der Fokus bleibt. */
  function zeichneSicht() {
    var si = rolle(), le = L.leitungen(d), neue = fbPersonen(), an = angemeldet(), sig = an + '|' + si.anzeige + '|' + si.unternehmen + '|' + si.pid + '|' + le.map(function (p) { return p.id; }).join(',') + '|' + neue.map(function (p) { return p.id; }).join(',');
    if (ui.sichtSig === sig) return;
    ui.sichtSig = sig;
    document.body.classList.toggle('abgemeldet', !an);
    if (!an) { $('sicht').innerHTML = ''; $('rolleBox').innerHTML = ''; return; }
    var dm = demoFuer(si);
    $('sicht').innerHTML = '<div class="sicht-innen"><span class="sicht-marke">Demo</span><span class="sicht-wer">Angemeldet als <strong>' + esc(dm.name) + '</strong> · ' + esc(dm.titel) + '</span>' +
      '<button type="button" class="btn still klein" data-akt="abmelden">' + icon('zurueck') + 'Abmelden</button>' +
      '<label for="sichtRolle" class="sicht-label">Als andere Demo-Person anmelden</label>' +
      '<select id="sichtRolle">' + L.ROLLEN.map(function (r) { var x = KP.DEMO.filter(function (y) { return y.rolle === r; })[0], p = x && x.pid ? L.person(d, x.pid) : null; return '<option value="' + r + '"' + (r === si.anzeige ? ' selected' : '') + '>' + ROLLE_NAME[r] + (x && r !== 'Teamleitung' && r !== 'Neu' ? ' · ' + esc(p ? p.vorname + ' ' + p.nachname : x.name) : '') + '</option>'; }).join('') + '</select>' +
      (si.anzeige === 'Admin' ? '<label class="unsichtbar" for="sichtFirma">Welches Unternehmen?</label><select id="sichtFirma">' + LISTEN.unternehmen.map(function (u) { return '<option' + (u === si.unternehmen ? ' selected' : '') + '>' + esc(u) + '</option>'; }).join('') + '</select>' : '') +
      (si.rolle === 'Teamleitung' ? '<label class="unsichtbar" for="sichtPid">Welche Teamleitung?</label><select id="sichtPid">' + le.map(function (p) { return '<option value="' + p.id + '"' + (p.id === si.pid ? ' selected' : '') + '>' + esc(p.vorname + ' ' + p.nachname + ' · ' + p.team) + '</option>'; }).join('') + '</select>' : '') +
      (si.rolle === 'Neu' ? '<label class="unsichtbar" for="sichtNeu">Welche neue Person?</label><select id="sichtNeu">' + neue.map(function (p) { return '<option value="' + p.id + '"' + (p.id === si.pid ? ' selected' : '') + '>' + esc(p.vorname + ' ' + p.nachname) + '</option>'; }).join('') + '</select>' : '') +
      '<span class="sicht-text">Nur im Prototyp. In Kontor meldest du dich mit Microsoft an. ' + wort('rolle', 'Mehr dazu') + '</span></div>';
    $('rolleBox').innerHTML = '<strong>Deine Rolle: ' + ROLLE_NAME[si.anzeige] + (si.unternehmen ? ', ' + esc(si.unternehmen) : '') + '</strong>' + ROLLE_TEXT[si.anzeige];
    document.body.classList.toggle('andere-rolle', si.anzeige !== 'Personal');
  }
  function setzeSicht(r, pid, feld) {
    var le = L.leitungen(d);
    if (r === 'Teamleitung' && !le.some(function (p) { return p.id === pid; })) {
      /* Vorschlag: die Leitung, in deren Team gerade am meisten läuft. */
      var beste = le.map(function (p) {
        var n = 0; d.vorgaenge.forEach(function (v) { var vp = L.person(d, v.pid); if (L.vertraulich(v) || !L.imTeam(v, vp, p.id)) return; n += L.stand(d, v).offen > 0 ? 1 : 0; L.aufgaben(d, v).forEach(function (t) { if (t.wer === 'Team' && !t.erledigt && L.tage(t.faellig) <= 14) n += 10; }); });
        return [n, p.id];
      }).sort(function (a, b) { return b[0] - a[0]; })[0];
      pid = beste ? beste[1] : 0;
    }
    if (r === 'Neu') {
      /* Vorschlag: jemand, dessen Fragebogen gerade offen ist. */
      var neue = fbPersonen();
      if (!neue.some(function (p) { return p.id === pid; })) pid = (neue.filter(function (p) { var st = R.fragebogenStand(fbRec(p.id)); return st === 'gesendet' || st === 'teilweise' || st === 'zurueck'; })[0] || neue[0] || { id: 0 }).id;
    }
    if (r === 'Mitarbeitende') pid = (KP.DEMO.filter(function (x) { return x.rolle === 'Mitarbeitende'; })[0] || {}).pid || 0;
    var firma = r === 'Admin' ? (feld === 'sichtFirma' ? $('sichtFirma').value : ((d.sicht && d.sicht.unternehmen) || 'Pixelwerk')) : '';
    d.sicht = { rolle: r, pid: r === 'Teamleitung' || r === 'Neu' || r === 'Mitarbeitende' ? pid : 0, unternehmen: firma }; speichern(); ui.fVersuch = {}; ui.fbOffen = {};
    ui.vWer = 'Alle'; ui.hFilter = 'alle'; ui.demo = false; ui.gehalten = {};
    var si = rolle(), dm = demoFuer(si), wer = dm.name + ' (' + dm.titel + ')';
    if (si.rolle === 'Neu') { if (route.seite === 'fragebogen' && !route.id) zeichne(true); else geheZu('#/fragebogen'); }
    else if (si.rolle === 'Mitarbeitende') { if (route.seite === 'person' && Number(route.id) === si.pid) zeichne(true); else geheZu('#/person/' + si.pid); }
    else if (route.seite === 'fragebogen' && !route.id) geheZu('#/uebersicht');
    else if (!darfSeite(route.seite) || route.seite === 'vorgang' || route.seite === 'person') { if (route.seite === 'uebersicht') zeichne(true); else geheZu('#/uebersicht'); } else zeichne(true);
    toast('Du bist jetzt angemeldet als ' + wer + '.', 'info');
    /* Wer mit der Tastatur umschaltet, bleibt am Umschalter. */
    if (feld) { ui.fokusNach = feld; if ($(feld)) $(feld).focus({ preventScroll: true }); }
  }
  /* Freundliche Seite für alles, was zu einer anderen Rolle gehört. */
  function sGesperrt(was) {
    var si = rolle();
    return kopf(was || 'Das liegt bei der Personalabteilung', 'Als ' + ROLLE_NAME[si.rolle] + ' brauchst du diese Seite nicht.') +
      '<div class="karte">' + leer('tuer', 'In Kontor siehst du später nur, was zu deiner Rolle gehört. Hier im Prototyp kannst du die Ansicht oben umschalten.', '<a class="btn primaer" href="#/uebersicht">Zur Übersicht</a><button type="button" class="btn sekundaer" data-akt="sichtPersonal">Als Personal ansehen</button>') + '</div>';
  }
  function vorgangName() { var v = findeV(route.id); return v ? L.name(d, v.pid) : 'Vorgang'; }
  function findeV(id) { return d.vorgaenge.filter(function (v) { return v.id === Number(id); })[0]; }
  function findeG(id) { return d.geraete.filter(function (g) { return g.id === id; })[0]; }
  function zeichneThema() {
    var dunkel = document.documentElement.getAttribute('data-theme') === 'dunkel';
    var k = $('themaKnopf');
    k.innerHTML = icon(dunkel ? 'sonne' : 'mond');
    k.setAttribute('aria-label', dunkel ? 'Zum hellen Design wechseln' : 'Zum dunklen Design wechseln');
    k.title = dunkel ? 'Helles Design' : 'Dunkles Design';
  }
  function zeichneSuche() {
    var q = $('suchfeld').value.trim().toLowerCase(), box = $('suchtreffer');
    if (q.length < 2) { box.hidden = true; box.innerHTML = ''; return; }
    var treffer = [];
    d.personen.forEach(function (p) {
      if (L.darfPerson(d, p) && (p.vorname + ' ' + p.nachname + ' ' + p.team + ' ' + p.position + ' ' + p.unternehmen).toLowerCase().indexOf(q) >= 0)
        treffer.push('<a href="#/person/' + p.id + '">' + avatar(p) + '<span class="tr-text"><strong>' + esc(p.vorname + ' ' + p.nachname) + '</strong><span>' + esc(p.position + ' · ' + p.team) + '</span></span>' + personGeheim(p) + '<span class="tr-art">Person</span></a>');
    });
    sichtbareEntwuerfe().forEach(function (n) {
      var st = entwurfStand(n);
      if ((st.name + ' entwurf').toLowerCase().indexOf(q) >= 0)
        treffer.push('<a href="#/vorgaenge?filter=Entw%C3%BCrfe&entwurf=' + encodeURIComponent(n.id) + '"><span class="avatar eckig" aria-hidden="true">' + icon(E_ICON[n.art]) + '</span><span class="tr-text"><strong>' + esc(st.name) + '</strong><span>' + entwurfFehlt(n, st) + ', ' + (st.fehl.length ? st.prozent + ' % ausgefüllt' : 'vollständig') + '</span></span><span class="tr-art">Entwurf</span></a>');
    });
    if (darfSeite('stellen')) {
      (d.stellen || []).forEach(function (s) {
        if (L.darfStelle(d, s) && (s.titel + ' ' + s.team + ' stelle').toLowerCase().indexOf(q) >= 0)
          treffer.push('<a href="#/stelle/' + s.id + '"><span class="avatar eckig" aria-hidden="true">' + icon('stelle') + '</span><span class="tr-text"><strong>' + esc(s.titel) + '</strong><span>' + esc(L.stelleStatus(d, s) + ' · ' + s.team) + '</span></span><span class="tr-art">Stelle</span></a>');
      });
      (d.bewerbungen || []).forEach(function (b) {
        var s = L.stelle(d, b.sid);
        if (s && L.darfStelle(d, s) && (b.vorname + ' ' + b.nachname).toLowerCase().indexOf(q) >= 0)
          treffer.push('<a href="#/stelle/' + s.id + '?bewerbung=' + b.id + '">' + avatar(b) + '<span class="tr-text"><strong>' + esc(b.vorname + ' ' + b.nachname) + '</strong><span>' + esc(L.stufeName(b.stufe) + ' · ' + L.titelOhneMwd(s.titel)) + '</span></span><span class="tr-art">Bewerbung</span></a>');
      });
    }
    d.geraete.forEach(function (g) {
      if (darfSeite('geraete') && L.darfGeraet(d, g) && (g.art + ' ' + g.modell + ' ' + g.sn).toLowerCase().indexOf(q) >= 0)
        treffer.push('<a href="#/geraete?suche=' + encodeURIComponent(g.sn === 'wird vergeben' ? L.personName(d, g.pid) : g.sn) + '"><span class="avatar eckig" aria-hidden="true">' + icon(GERAET_ICON[g.art] || 'geraet') + '</span><span class="tr-text"><strong>' + esc(g.art + ' ' + g.modell) + '</strong><span>' + esc(g.sn + ' · ' + (g.pid ? L.personName(d, g.pid) || 'für einen Eintritt reserviert' : 'Lager')) + '</span></span><span class="tr-art">Gerät</span></a>');
    });
    box.innerHTML = treffer.length ? treffer.slice(0, 8).join('') : '<p class="tr-leer">Nichts gefunden. Versuche es mit einem Namen, einem Team oder einer Seriennummer.</p>';
    box.hidden = false;
  }
  function sucheZu() { $('suchfeld').value = ''; $('suchtreffer').hidden = true; }

  /* Immatrikulationsbescheinigung eines Werkstudenten: liegt vor, bald fällig oder fehlt. */
  function immaText(p) {
    var im = L.imma(p);
    if (im.lage === 'ok') return 'liegt vor bis ' + L.de(im.bis);
    if (im.lage === 'bald') return 'für das ' + im.naechstes.name + ' fällig bis ' + L.de(im.faellig);
    return 'für das ' + im.naechstes.name + ' fehlt noch';
  }
  function immaZeile(p) {
    var im = L.imma(p), gelb = im.lage !== 'ok';
    return '<li class="plan imma' + (gelb ? ' bald' : '') + '" data-key="im' + p.id + '"><div><strong>Immatrikulation</strong> · ' + esc(p.vorname) + '<span class="plan-status">' + (gelb ? icon('warn') : '') + 'Bescheinigung ' + immaText(p) + '</span></div>' +
      (gelb ? '<button type="button" class="btn primaer klein" data-akt="immaDa" data-pid="' + p.id + '" aria-label="Bescheinigung von ' + esc(p.vorname) + ' für das ' + im.naechstes.name + ' liegt vor">Liegt vor</button>' : '') + '</li>';
  }

  /* ---------- Seite: Übersicht ---------- */
  /* Der Prototyp lebt am festen Heute. Eine Begrüßung nach der echten Uhr passte nicht dazu, deshalb ohne Tageszeit. */
  function gruss() { var v = (demoFuer(rolle()).name || '').split(' ')[0]; return 'Hallo' + (v ? ' ' + v : ''); }
  function topf(t) { var n = L.tage(t.faellig); return n < 0 ? 'ueber' : (n === 0 ? 'heute' : (n <= 7 ? 'woche' : 'spaeter')); }
  function einkaufHinweis() {
    var ek = L.einkauf(d, 28); if (!ek.length) return '';
    var pers = []; ek.forEach(function (b) { b.personen.forEach(function (x) { pers.push(x); }); });
    var x = pers[0];
    return '<div class="meldung warn" id="einkauf-hinweis">' + icon('geraet') + '<span>' + (pers.length === 1 ? 'Für den Eintritt von ' + esc(x.name) + ' am ' + L.kurz(x.start) + ' muss noch bestellt werden: ' + esc(x.teile.join(', ')) + '.' : 'Für die Eintritte von ' + pers.sort(function (a, b) { return a.start < b.start ? -1 : 1; }).map(function (y) { return esc(y.name) + ' (' + L.kurz(y.start) + ')'; }).join(', ').replace(/, ([^,]*)$/, ' und $1') + ' muss noch etwas bestellt werden.') + ' <a href="#/geraete?einkauf=1">Zum Einkauf</a></span></div>';
  }
  function fbHinweis() {
    var wartet = fbPersonen().filter(function (p) { return L.darfPerson(d, p) && R.fragebogenStand(fbRec(p.id)) === 'vollstaendig'; });
    if (!wartet.length) return '';
    return '<div class="meldung info" id="fb-hinweis">' + icon('entwurf') + '<span>' + (wartet.length === 1 ? 'Der Fragebogen von ' + esc(wartet[0].vorname + ' ' + wartet[0].nachname) + ' wartet auf deine Prüfung. <a href="#/person/' + wartet[0].id + '">Jetzt prüfen</a>' : wartet.length + ' Fragebögen warten auf deine Prüfung: ' + wartet.map(function (p) { return '<a href="#/person/' + p.id + '">' + esc(p.vorname + ' ' + p.nachname) + '</a>'; }).join(', ')) + '</span></div>';
  }
  function sUebersicht() {
    var alle = alleAufgaben();
    var nachDatum = function (a, b) { return a.t.faellig < b.t.faellig ? -1 : a.t.faellig > b.t.faellig ? 1 : 0; };
    var sichtbar = function (x) { return !x.t.erledigt || ui.gehalten[x.v.id + '-' + x.t.key]; };
    var meine = alle.filter(function (x) { return x.t.eigen && L.tage(x.t.faellig) <= 14 && sichtbar(x); }).sort(nachDatum);
    var offen = meine.filter(function (x) { return !x.t.erledigt; });
    var n = { ueber: 0, heute: 0, woche: 0, spaeter: 0 };
    offen.forEach(function (x) { n[topf(x.t)]++; });
    var it = alle.filter(function (x) { return !x.t.eigen && L.tage(x.t.faellig) <= 7 && sichtbar(x); }).sort(nachDatum);
    var itOffen = it.filter(function (x) { return !x.t.erledigt; }).length;
    var zz = L.zahlen(d), ueberAlle = zz.mitUeber;
    var si = rolle(), pers = si.rolle === 'Personal', tl = si.rolle === 'Teamleitung';
    var kommend = d.vorgaenge.filter(function (v) { return L.darfSehen(d, v) && L.stand(d, v).offen > 0; }).sort(function (a, b) { return a.datum < b.datum ? -1 : 1; });
    var plaene = d.personen.filter(function (p) { return p.typ === 'Werkstudent' && p.planBis && !L.austrittVon(d, p) && L.darfPerson(d, p); }).sort(function (a, b) { return a.planBis < b.planBis ? -1 : 1; });

    /* Der Satz, der in 5 Sekunden sagt, was heute los ist. */
    var titel, unter;
    if (n.ueber + n.heute === 0) {
      titel = offen.length ? 'Heute steht für dich nichts an.' : 'Alles erledigt.';
      unter = n.woche ? 'Diese Woche ' + (n.woche === 1 ? 'kommt noch 1 Schritt' : 'kommen noch ' + n.woche + ' Schritte') + '. Als Nächstes ist das dran:' : (offen.length ? 'Der nächste Schritt hat noch etwas Zeit:' : 'In den nächsten 14 Tagen wartet nichts auf dich.');
    } else {
      titel = n.heute ? (n.heute === 1 ? 'Heute steht 1 Schritt an' : 'Heute stehen ' + n.heute + ' Schritte an') + (n.ueber ? ', ' + (n.ueber === 1 ? '1 ist' : n.ueber + ' sind') + ' überfällig.' : '.') : (n.ueber === 1 ? '1 Schritt ist überfällig.' : n.ueber + ' Schritte sind überfällig.');
      unter = 'Am besten fängst du hiermit an:';
    }
    var erster = offen[0];
    var kacheln = [['ueber', 'Überfällig', n.ueber, 'err'], ['heute', 'Heute', n.heute, 'akzent'], ['woche', 'Diese Woche', n.woche, 'neutral']];
    var filter = [{ w: 'alle', t: 'Alle', n: offen.length }, { w: 'ueber', t: 'Überfällig', n: n.ueber }, { w: 'heute', t: 'Heute', n: n.heute }, { w: 'woche', t: 'Diese Woche', n: n.woche }];
    var gruppen = [['ueber', 'Überfällig'], ['heute', 'Heute'], ['woche', 'Diese Woche'], ['spaeter', 'Später']].filter(function (g) { return ui.hFilter === 'alle' || ui.hFilter === g[0]; }).map(function (g) {
      var z = meine.filter(function (x) { return topf(x.t) === g[0]; });
      return z.length ? '<li class="gruppe g-' + g[0] + '" data-key="gr-' + g[0] + '"><span>' + g[1] + '</span></li>' + z.map(function (x) { return schritt(x.v, x.t, { person: true }); }).join('') : '';
    }).join('');
    var leerText = { alle: 'Alles erledigt. In den nächsten 14 Tagen wartet nichts auf dich.', ueber: 'Nichts überfällig. Du bist auf dem Laufenden.', heute: 'Für heute ist alles erledigt.', woche: 'Diese Woche steht sonst nichts mehr an.' }[ui.hFilter];
    var kpis = [[zz.laufend.Eintritt === 1 ? 'Eintritt' : 'Eintritte', zz.laufend.Eintritt, '#/vorgaenge?filter=Eintritt', ''], [zz.laufend.Austritt === 1 ? 'Austritt' : 'Austritte', zz.laufend.Austritt, '#/vorgaenge?filter=Austritt', ''], ['Wechsel', zz.laufend.Wechsel, '#/vorgaenge?filter=Wechsel', ''], [ueberAlle === 1 ? 'mit Verzug' : 'mit Verzug', ueberAlle, '#/vorgaenge?filter=' + encodeURIComponent('Überfällig'), ueberAlle ? 'rot' : '']];

    /* Menschen statt Tabellen: wer kommt, wer neu ist, wer geht, wer wechselt. */
    function mensch(v) {
      var p = L.person(d, v.pid), st = L.stand(d, v), tage = L.tage(v.datum);
      var wann = v.art === 'Eintritt' ? (tage > 0 ? 'kommt ' + L.relativ(v.datum) : (tage === 0 ? 'fängt heute an' : 'ist seit ' + L.de(v.datum) + ' da'))
        : v.art === 'Austritt' ? (tage > 0 ? 'geht ' + L.relativ(v.datum) : (tage === 0 ? 'hat heute den letzten Tag' : 'ist seit ' + L.de(v.datum) + ' weg'))
        : (tage > 0 ? 'wechselt ' + L.relativ(v.datum) : (tage === 0 ? 'wechselt heute' : 'hat am ' + L.de(v.datum) + ' gewechselt'));
      var art = v.art === 'Eintritt' ? (v.datum > HEUTE ? ['Kommt bald', 'akzent'] : ['Neu im Team', 'ok']) : (v.art === 'Austritt' ? ['Geht', 'warn'] : ['Wechselt', 'info']);
      return '<li data-key="k' + v.id + '"><a class="mensch" href="#/vorgang/' + v.id + '">' + avatar(p, 'mittel') +
        '<span class="mensch-text"><span class="mensch-art m-' + art[1] + '">' + art[0] + '</span>' + geheimMarke(v, true) + '<strong>' + esc(p.vorname + ' ' + p.nachname) + '</strong><span class="mensch-wann">' + wann + (tage > 0 ? ' · ' + L.kurz(v.datum) : '') + '</span>' +
        '<span class="mensch-unter">' + esc(p.position) + '</span>' + phaseMarke(v, p, true) +
        '<span class="termin-stand">' + balken(st) + '<span>' + st.fertig + ' von ' + st.gesamt + '</span>' + (st.ueber ? '<span class="rot">' + st.ueber + ' überfällig</span>' : '') + '</span></span></a></li>';
    }
    /* Zuerst, was bald ansteht. Was schon war, kommt danach. */
    var reihe = kommend.filter(function (v) { return v.datum >= HEUTE; }).concat(kommend.filter(function (v) { return v.datum < HEUTE; }).reverse());
    var ents = sichtbareEntwuerfe();
    if (ents.length) kpis.push([ents.length === 1 ? 'Entwurf' : 'Entwürfe', ents.length, '#/vorgaenge?filter=Entw%C3%BCrfe', 'entwurf']);

    return '<header class="gruss"><div><p class="gruss-datum">' + L.lang(HEUTE) + '</p><h1>' + gruss() + '</h1></div>' + (pers ? '<a class="btn primaer" href="#/eintritt">' + icon('plus') + 'Neuer Eintritt</a>' : '') + '</header>' + (pers ? geheimHinweise() + (istPersonal() ? auskunftHinweis() : '') + fbHinweis() + einkaufHinweis() : '') +
      '<div class="ueb-raster"><div class="ueb-links">' +
      '<section class="heute" id="heute" aria-labelledby="heute-titel"><div class="heute-links"><h2 id="heute-titel">' + titel + '</h2><p>' + unter + '</p>' +
        (erster ? '<ul class="schritte frei">' + schritt(erster.v, erster.t, { person: true }) + '</ul>' : '<a class="btn sekundaer" href="#/vorgaenge">' + icon('liste') + 'Alle Vorgänge ansehen</a>') + '</div>' +
        (erster ? '' : '<div class="heute-bild">' + bild('pflanze') + '</div>') +
        '<div class="heute-zahlen">' + kacheln.map(function (k) {
          return '<button type="button" class="kachel k-' + k[3] + (k[2] ? '' : ' null') + '" data-akt="hFilter" data-wert="' + k[0] + '"><b>' + k[2] + '</b> <span>' + k[1] + '</span><span class="unsichtbar">, in der Liste zeigen</span></button>';
        }).join('') + '<button type="button" class="kachel k-warten' + (itOffen ? '' : ' null') + '" data-akt="rolleZu" data-ziel="warten"><b>' + itOffen + '</b> <span>' + (pers ? 'Wartet auf andere' : 'Bei den anderen') + '</span><span class="unsichtbar">, dorthin springen</span></button></div></section>' +
      '<section class="karte" id="aufgaben"><header class="karte-kopf"><div><h2>Deine Aufgaben</h2><p>Alles, was in den nächsten 14 Tagen bei dir liegt. Klick auf das Kästchen, wenn es erledigt ist.</p></div></header>' +
            '<div class="karte-leiste">' + chips(filter, ui.hFilter, 'hFilter', 'Aufgaben filtern') + '</div>' +
            (gruppen ? '<ul class="schritte">' + gruppen + '</ul>' : leer('check', leerText, ui.hFilter === 'alle' ? '<a class="btn sekundaer" href="#/vorgaenge">Alle Vorgänge ansehen</a>' : '<button type="button" class="btn sekundaer" data-akt="setze" data-pfad="hFilter" data-wert="alle">Alle Aufgaben zeigen</button>')) +
          '</section>' +
      '</div><div class="ueb-mitte">' + kalKurz() + '</div><div class="ueb-rechts">' +
      '<section class="menschen" id="laufend" aria-labelledby="laufend-titel"><header class="abschnitt-kopf"><div><h2 id="laufend-titel">' + (tl ? 'Dein Team: wer kommt, wer geht' : 'Wer kommt, wer geht, wer wechselt') + '</h2><p>' + (tl ? 'Alles, was in deinem Team gerade läuft. Das Nächste zuerst.' : 'Das Nächste zuerst. Ein Klick öffnet den Zeitplan.') + '</p></div>' +
        '<p class="kpis">' + kpis.map(function (k) { return '<a class="kpi ' + k[3] + '" href="' + k[2] + '"><span class="kpi-wert">' + k[1] + '</span> <span class="kpi-label">' + k[0] + '</span></a>'; }).join('') + '</p></header>' +
        (reihe.length || ents.length ? '<ul class="menschen-liste">' + reihe.slice(0, 6).map(mensch).join('') + ents.map(entwurfKarte).join('') + '</ul>' + (reihe.length > 6 ? '<p class="karte-hinweis mehr-menschen"><a href="#/vorgaenge">Und ' + (reihe.length - 6) + ' weitere unter „Vorgänge“</a></p>' : '')
          : '<div class="karte">' + leer('tuer', tl ? 'In deinem Team steht gerade kein Eintritt, Austritt oder Wechsel an. Sobald sich das ändert, siehst du es hier.' : 'Gerade läuft kein Vorgang. Sobald jemand kommt, geht oder wechselt, siehst du es hier.', pers ? '<a class="btn sekundaer" href="#/eintritt">' + icon('plus') + 'Neuen Eintritt anlegen</a>' : '') + '</div>') +
      '</section>' +
      stellenKurz() +
      '</div></div>' +
      '<div class="raster zwei ruhig">' +
        '<div class="spalte">' +
          '<section class="karte" id="warten"><header class="karte-kopf"><div><h2>' + (pers ? 'Wartet auf andere' : 'Was die anderen gerade tun') + '</h2><p>' + (pers ? 'Was diese Woche bei IT, Hardware oder Lohn liegt. Nachfragen musst du nicht. Ein Klick auf „Erinnern“ schickt eine kurze Nachricht.' : 'Was diese Woche bei den anderen Stellen liegt. Du musst nichts tun. Du siehst nur, wie es läuft.') + '</p></div></header>' +
            (it.length ? '<ul class="schritte">' + it.slice(0, pers ? 99 : 6).map(function (x) { return schritt(x.v, x.t, { person: true, erinnern: true }); }).join('') + '</ul>' + (!pers && it.length > 6 ? '<p class="karte-hinweis">Und ' + (it.length - 6) + ' weitere. Du findest sie im <a href="#/kalender">Kalender</a>.</p>' : '')
              : leer('haken', pers ? 'Bei IT, Hardware und Lohn ist diese Woche nichts offen.' : 'Bei den anderen Stellen ist diese Woche nichts offen.', '<a class="btn sekundaer" href="#/vorgaenge">Alle Vorgänge ansehen</a>')) +
          '</section>' +
          (!pers ? '' : '<section class="karte" id="studenten"><header class="karte-kopf"><div><h2>Werkstudenten</h2><p>Der Arbeitsplan gilt immer 3 Monate. Die Immatrikulationsbescheinigung brauchst du zu jedem Semester neu. Was bald fällig ist, wird gelb. Alles Wiederkehrende steht unter <a href="#/wiederkehrend">Jedes Jahr</a>. ' + wort('arbeitsplan', 'Arbeitsplan?') + ' ' + wort('imma', 'Immatrikulation?') + '</p></div></header>' +
            (plaene.length ? '<ul class="plaene">' + plaene.map(function (p) {
              var bald = L.tage(p.planBis) <= 14;
              return '<li class="plan' + (bald ? ' bald' : '') + '" data-key="pl' + p.id + '"><div><a href="#/person/' + p.id + '"><strong>' + esc(p.vorname + ' ' + p.nachname) + '</strong></a> · ' + p.stunden + ' Std. pro Woche<span class="plan-status">' + (bald ? icon('warn') + 'Läuft ' + L.relativ(p.planBis) + ' ab (' + L.de(p.planBis) + ')' : 'Gilt bis ' + L.de(p.planBis)) + '</span></div>' +
                '<button type="button" class="btn ' + (bald ? 'primaer' : 'sekundaer') + ' klein" data-akt="planVerlaengern" data-pid="' + p.id + '" aria-label="Arbeitsplan von ' + esc(p.vorname) + ' verlängern bis ' + L.de(L.planVerlaengert(p.planBis)) + '">Verlängern bis ' + L.de(L.planVerlaengert(p.planBis)) + '</button></li>' + immaZeile(p);
            }).join('') + '</ul>' : leer('uhr', 'Zurzeit gibt es keine Werkstudenten mit Arbeitsplan.', '<a class="btn sekundaer" href="#/personen">Zu den Personen</a>')) +
          '</section>') +
        '</div>' +
      '</div>';
  }

  /* ---------- Seite: Vorgänge ---------- */
  /* Feiertage im Kalender: an allen deutschen Standorten oder nur an einzelnen. Für die Fristen zählt immer der Standort der Person. */
  /* Wer erst nächstes Jahr anfängt, sieht den Urlaub des Eintrittsjahrs, nicht 0 Tage für das laufende. */
  function urlaubsJahr(p) { return Number((p.eintritt > HEUTE ? p.eintritt : HEUTE).slice(0, 4)); }
  function kalFeiertag(s) {
    var regionen = Object.keys(LISTEN.regionText), f = L.feiertagOrte(s, regionen);
    if (!f) return { text: '', ueberall: false };
    return { text: f.ueberall ? f.name : f.name + ' · nur ' + f.wo.map(function (r) { return LISTEN.regionText[r]; }).join(' und '), ueberall: f.ueberall };
  }
  function sVorgaenge() {
    var q = ui.vSuche.trim().toLowerCase();
    function passtFilter(v, f) {
      var st = L.stand(d, v);
      if (f === 'Offen') return st.offen > 0;
      if (f === 'Überfällig') return st.ueber > 0;
      if (f === 'Abgeschlossen') return st.offen === 0;
      if (f === 'Alle') return true;
      return v.art === f && st.offen > 0;
    }
    var alleV = d.vorgaenge.filter(function (v) { return L.darfSehen(d, v); }), pers = istPersonal();
    var meineV = alleV.filter(function (v) { return !orgAktiv() || orgPasst(L.person(d, v.pid)); });
    /* Entwürfe gehören dazu: Sie zählen als offen und stehen oben. */
    var meineE = orgAktiv() ? [] : sichtbareEntwuerfe();
    function passtEntwurf(n, f) { return f === 'Offen' || f === 'Alle' || f === 'Entwürfe' || f === E_ART[n.art]; }
    var zaehle = function (f) { return meineV.filter(function (v) { return passtFilter(v, f); }).length + meineE.filter(function (n) { return passtEntwurf(n, f); }).length; };
    var ents = meineE.filter(function (n) { return passtEntwurf(n, ui.vFilter) && (!q || (entwurfStand(n).name + ' entwurf').toLowerCase().indexOf(q) >= 0); });
    var zeilen = meineV.filter(function (v) {
      var p = L.person(d, v.pid) || {};
      return passtFilter(v, ui.vFilter) && (!q || (p.vorname + ' ' + p.nachname + ' ' + p.team + ' ' + v.art).toLowerCase().indexOf(q) >= 0);
    }).sort(function (a, b) { return a.datum < b.datum ? -1 : 1; });
    var filter = [['Offen', 'Offen'], ['Entwürfe', 'Entwürfe'], ['Überfällig', 'Überfällig'], ['Eintritt', 'Eintritte'], ['Austritt', 'Austritte'], ['Wechsel', 'Wechsel'], ['Abgeschlossen', 'Abgeschlossen'], ['Alle', 'Alle']].map(function (f) { return { w: f[0], t: f[1], n: zaehle(f[0]) }; });
    var leerKnopf = q ? '<button type="button" class="btn sekundaer" data-akt="setze" data-pfad="vSuche" data-wert="">Suche leeren</button>' : (ui.vFilter === 'Alle' || ui.vFilter === 'Offen' ? (pers ? '<a class="btn primaer" href="#/eintritt">' + icon('plus') + 'Neuen Eintritt anlegen</a>' : '') : '<button type="button" class="btn sekundaer" data-akt="setze" data-pfad="vFilter" data-wert="Alle">Alle Vorgänge zeigen</button>');
    var leerSatz = q ? 'Zu „' + esc(ui.vSuche) + '“ gibt es hier keinen Vorgang.' : ({ 'Entwürfe': 'Du hast gerade nichts angefangen. Sobald du ein Formular beginnst und die Seite verlässt, findest du es hier wieder.', 'Überfällig': 'Nichts überfällig. Alles liegt im Plan.', Abgeschlossen: 'Noch ist kein Vorgang abgeschlossen.', Offen: rolle().rolle === 'Teamleitung' ? 'In deinem Team läuft gerade kein Eintritt, Austritt oder Wechsel.' : 'Gerade läuft kein Vorgang.' }[ui.vFilter] || 'Dazu gibt es gerade keinen Vorgang.');
    if (orgAktiv()) leerKnopf = '<button type="button" class="btn sekundaer" data-akt="orgReset">Alle Unternehmen und Teams zeigen</button>';
    if (!q && !orgAktiv() && ui.vFilter === 'Entwürfe') leerKnopf = pers ? '<div class="leer-knoepfe">' + neuLinks() + '</div>' : '';
    return kopf('Vorgänge', rolle().rolle === 'Teamleitung' ? 'Eintritte, Austritte und Wechsel in deinem Team.' : 'Jeder Eintritt, Austritt und Wechsel mit seinem Zeitplan. ' + wort('vorgang', 'Was ist ein Vorgang?'), pers ? '<a class="btn primaer" href="#/eintritt">' + icon('plus') + 'Neuer Eintritt</a>' : '') +
      '<div class="werkzeug">' + chips(filter, ui.vFilter, 'vFilter', 'Vorgänge filtern') +
        '<div class="filterfeld">' + icon('suche') + '<label class="unsichtbar" for="vSuche">Vorgänge nach Name durchsuchen</label><input id="vSuche" type="search" data-feld="vSuche" value="' + esc(ui.vSuche) + '" placeholder="Name oder Team"></div>' + orgWahl(alleV.map(function (v) { return L.person(d, v.pid); })) + '</div>' +
      (orgAktiv() ? '<p class="org-hinweis">Nur ' + esc([ui.oU, ui.oT].filter(Boolean).join(', Team ')) + '. Entwürfe stehen nur ohne diesen Filter da. <button type="button" class="link-knopf" data-akt="orgReset">Alle zeigen</button></p>' : '') +
      (zeilen.length || ents.length ? '<ul class="liste">' + ents.map(entwurfZeile).join('') + zeilen.map(function (v) {
        var p = L.person(d, v.pid), st = L.stand(d, v), n = st.naechste;
        return '<li data-key="v' + v.id + '"><a class="zeile vorgang-zeile" href="#/vorgang/' + v.id + '">' + avatar(p) +
          '<span class="z-haupt"><strong>' + esc(p.vorname + ' ' + p.nachname) + '</strong><span>' + esc(p.position + ' · ' + p.team) + '</span></span>' +
          '<span class="z-art">' + pille(v.art) + geheimMarke(v, true) + '<span class="z-datum">' + L.de(v.datum) + ' · ' + L.relativ(v.datum) + '</span>' + (st.offen ? phaseMarke(v, p) : '') + '</span>' +
          '<span class="z-naechste"><span class="z-klein">Als Nächstes</span>' + (n ? '<span>' + esc(n.text) + '</span><span class="z-klein">' + werKurz(n.wer, n.eigen) + ' · ' + L.relativ(n.faellig) + '</span>' : '<span class="gruen">' + icon('haken') + 'Alles erledigt</span>') + '</span>' +
          '<span class="z-stand">' + balken(st) + '<span>' + st.fertig + ' von ' + st.gesamt + '</span>' + (st.ueber ? '<span class="rot">' + st.ueber + ' überfällig</span>' : '') + '</span>' + icon('pfeil', 'weiter') + '</a></li>';
      }).join('') + '</ul>' : '<div class="karte">' + leer('liste', leerSatz, leerKnopf) + '</div>');
  }

  /* ---------- Seite: Kalender ---------- */
  var WOCHENTAGE = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
  function kalEintrag(x, lang) {
    if (x.art === 'gespraech') {
      var zielG = '#/stelle/' + x.sid + '?bewerbung=' + x.bid;
      if (!lang) return '<a class="kal-eintrag k-gespraech" href="' + zielG + '" title="' + esc(x.text + ' mit ' + x.name + ', ' + x.stelle) + '"><span class="unsichtbar">' + L.de(x.datum) + ': </span>' + esc((x.zeit ? x.zeit + ' ' : '') + x.vorname + ': ' + x.vorgang) + '</a>';
      return '<a class="kal-zeile k-gespraech" href="' + zielG + '"><span class="avatar eckig" aria-hidden="true">' + icon('stelle') + '</span><span class="kal-zeile-text"><strong>' + esc(x.text + ' mit ' + x.name) + '</strong><span>' + esc(x.stelle) + '</span></span>' + pille('Gespräch') + '</a>';
    }
    var ton = x.art === 'tag' ? 'k-' + x.vorgang.toLowerCase() : 'k-schritt l-' + x.lage + (x.eigen ? ' eigen' : '');
    var kurzText = x.art === 'tag' ? x.vorname + ': ' + (x.text === 'Wechsel' ? x.text : x.text.charAt(0).toLowerCase() + x.text.slice(1)) : x.vorname + ' · ' + x.text;
    var voll = x.name + ', ' + x.vorgang + ': ' + x.text + (x.art !== 'tag' ? ' (' + (x.erledigt ? 'erledigt' : LAGE[x.lage].toLowerCase()) + ', ' + WER_LANG[x.wer] + ')' : '');
    var ziel = x.art === 'jahr' ? '#/wiederkehrend' : '#/vorgang/' + x.vid;
    var gv = x.vid ? findeV(x.vid) : null, geheim = !!gv && L.vertraulich(gv);
    if (geheim) voll = 'Vertraulich. ' + voll;
    if (!lang) return '<a class="kal-eintrag ' + ton + (geheim ? ' geheim' : '') + '" href="' + ziel + '" title="' + esc(voll) + '"><span class="unsichtbar">' + L.de(x.datum) + ': ' + (geheim ? 'Vertraulich. ' : '') + '</span>' + (geheim ? icon('schloss') : '') + esc(kurzText) + '</a>';
    return '<a class="kal-zeile ' + ton + '" href="' + ziel + '">' + avatar(L.person(d, x.pid)) + '<span class="kal-zeile-text"><strong>' + esc(x.art === 'tag' ? x.text + ' von ' + x.name : x.text) + '</strong>' +
      '<span>' + (x.art === 'tag' ? x.vorgang : esc(x.name) + ' · ' + x.vorgang + ' · ' + (x.eigen ? 'bei dir' : WER_LANG[x.wer])) + '</span></span>' + geheimMarke(gv, true) + (x.art !== 'tag' ? pille(x.erledigt ? 'Erledigt' : LAGE[x.lage], x.erledigt ? 'erledigt' : x.lage) : pille(x.vorgang)) + icon('pfeil', 'weiter') + '</a>';
  }
  /* ---------- Kalender: Schalter, Zeitraster, kompakt auf der Übersicht (Feedback 17) ---------- */
  /* Welche Arten abgeschaltet sind, merkt sich der Browser. */
  function kAus() {
    if (!ui.kAus) { var g = null; try { g = JSON.parse(hole(SP.SCHLUESSEL.kalender) || 'null'); } catch (err) { g = null; } ui.kAus = g && typeof g === 'object' ? g : {}; }
    return ui.kAus;
  }
  function kalFt(s) { return kAus().feiertag ? { text: '', ueberall: false } : kalFeiertag(s); }
  function kalSchalter() {
    var aus = kAus();
    return '<div class="chips kal-arten" role="group" aria-label="Was der Kalender zeigt">' + L.KAL_ARTEN.filter(function (a) { return a.k !== 'gespraech' || darfSeite('stellen'); }).map(function (a) {
      return '<button type="button" class="chip kal-art ka-' + a.k + (aus[a.k] ? '' : ' an') + '" aria-pressed="' + !aus[a.k] + '" data-akt="kalArt" data-art="' + a.k + '"><i aria-hidden="true"></i>' + a.t + '</button>';
    }).join('') + '</div>';
  }
  function kalDaten(von, bis) { return L.kalFilter(L.termine(d, von, bis), kAus()); }
  /* Zeitraster Montag bis Freitag. Einträge ohne Uhrzeit stehen oben als ganzer Tag. */
  function kalZeitraster(von, am) {
    var tage = []; for (var i = 0; i < 5; i++) tage.push(L.plusTage(von, i));
    var zr = tage.map(function (s) { return L.zeitraster(am(s), 8, 18); }), stunden = []; for (var h = 8; h < 18; h++) stunden.push(h);
    var wochenende = am(L.plusTage(von, 5)).length + am(L.plusTage(von, 6)).length;
    return '<div class="karte kal-raster-karte"><div class="kal-raster-rahmen"><table class="kal-raster" aria-labelledby="kal-titel"><thead><tr><th scope="col"><span class="unsichtbar">Uhrzeit</span></th>' + tage.map(function (s) {
        var ft = kalFt(s);
        return '<th scope="col" class="' + (s === HEUTE ? 'ist-heute' : '') + (ft.ueberall ? ' frei' : '') + '"><span>' + L.lang(s).split(',')[0].slice(0, 2) + '</span> <b>' + L.de(s).slice(0, 6) + '</b>' + (s === HEUTE ? '<em>heute</em>' : '') + (ft.text ? '<small>' + esc(ft.text) + '</small>' : '') + '</th>';
      }).join('') + '</tr></thead><tbody>' +
      '<tr class="kr-ganz"><th scope="row">Ganzer Tag</th>' + zr.map(function (z, i) { return '<td class="' + (tage[i] === HEUTE ? 'ist-heute' : '') + '">' + z.ganz.map(function (x) { return kalEintrag(x); }).join('') + '</td>'; }).join('') + '</tr>' +
      stunden.map(function (h) {
        return '<tr' + (h === 12 ? ' class="kr-pause"' : '') + '><th scope="row">' + L.uhrzeit(h * 60) + '</th>' + zr.map(function (z, i) { return '<td class="' + (tage[i] === HEUTE ? 'ist-heute' : '') + '">' + z.stunden[h].map(function (x) { return kalEintrag(x); }).join('') + '</td>'; }).join('') + '</tr>';
      }).join('') + '</tbody></table></div>' +
      (wochenende ? '<p class="karte-hinweis">Am Wochenende ' + (wochenende === 1 ? 'steht 1 Eintrag' : 'stehen ' + wochenende + ' Einträge') + '. Du siehst sie in der Liste.</p>' : '') + '</div>';
  }
  /* Freie Zeit aus den eingetragenen Gesprächen. In Kontor kommen später die Kalender aus Outlook dazu. */
  function vorschlag(ab) { return L.zeitVorschlag(L.gespraeche(d, HEUTE).map(function (g) { return { datum: g.datum, zeit: g.zeit }; }), ab || HEUTE); }
  var OUTLOOK_SATZ = 'Kontor schaut hier nur auf die Gespräche, die schon eingetragen sind. Beim Einbau prüft Kontor auch die Kalender in Outlook.';
  /* Die Übersicht: der Kalender in der Mitte, kompakt, Woche oder Monat. */
  function kalKurz() {
    var monat = ui.kuSicht === 'monat', tag = L.gueltig(ui.kuTag) ? ui.kuTag : HEUTE;
    var von = monat ? L.monatsRaster(tag)[0][0] : L.wocheStart(tag), bis = monat ? L.monatsRaster(tag).slice(-1)[0][6] : L.plusTage(von, 6);
    var alle = kalDaten(von, bis).filter(function (x) { return !x.erledigt; }), am = function (s) { return alle.filter(function (x) { return x.datum === s; }); };
    var zurueck = monat ? L.plusMonate(L.monatStart(tag), -1) : L.plusTage(von, -7), vor = monat ? L.plusMonate(L.monatStart(tag), 1) : L.plusTage(von, 7);
    var titel = monat ? L.monatName(tag) : 'Woche ' + L.kw(von) + ' · ' + L.de(von).slice(0, 6) + ' bis ' + L.de(bis).slice(0, 6);
    var inhalt;
    if (monat) {
      var tagListe = am(tag);
      inhalt = '<table class="kk-monat" aria-label="' + esc(L.monatName(tag)) + '"><thead><tr>' + WOCHENTAGE.map(function (w) { return '<th scope="col">' + w + '</th>'; }).join('') + '</tr></thead><tbody>' +
        L.monatsRaster(tag).map(function (woche) {
          return '<tr>' + woche.map(function (s) {
            var e = am(s), ft = kalFt(s);
            return '<td class="' + (s.slice(0, 7) !== tag.slice(0, 7) ? 'fremd' : '') + (s === HEUTE ? ' ist-heute' : '') + (L.wochenende(s) || ft.ueberall ? ' frei' : '') + (s === tag ? ' gewaehlt' : '') + '"><button type="button" data-akt="setze" data-pfad="kuTag" data-wert="' + s + '" aria-pressed="' + (s === tag) + '" aria-label="' + L.lang(s) + ', ' + (e.length === 1 ? '1 Eintrag' : e.length + ' Einträge') + (ft.text ? ', ' + esc(ft.text) : '') + '"' + (ft.text ? ' title="' + esc(ft.text) + '"' : '') + '>' + Number(s.slice(8)) +
              (e.length ? '<i class="kk-punkt' + (e.some(function (x) { return x.lage === 'ueberfaellig'; }) ? ' rot' : '') + '" aria-hidden="true">' + (e.length > 1 ? e.length : '') + '</i>' : '') + '</button></td>';
          }).join('') + '</tr>';
        }).join('') + '</tbody></table>' +
        '<div class="kk-tag" aria-live="polite"><h3>' + L.lang(tag) + (kalFt(tag).text ? ' <small>' + esc(kalFt(tag).text) + '</small>' : '') + '</h3>' + (tagListe.length ? '<div class="kk-liste">' + tagListe.map(function (x) { return kalEintrag(x); }).join('') + '</div>' : '<p class="leise">An diesem Tag steht nichts an.</p>') + '</div>';
    } else {
      var tage = []; for (var i = 0; i < 7; i++) tage.push(L.plusTage(von, i));
      inhalt = '<ul class="kk-woche">' + tage.filter(function (s) { return !L.wochenende(s) || am(s).length; }).map(function (s) {
        var e = am(s), ft = kalFt(s);
        return '<li class="kk-wtag' + (s === HEUTE ? ' ist-heute' : '') + (ft.ueberall ? ' frei' : '') + '"><span class="kk-datum"><b>' + L.lang(s).split(',')[0].slice(0, 2) + '</b><span>' + L.de(s).slice(0, 6) + '</span>' + (s === HEUTE ? '<em>heute</em>' : '') + '</span>' +
          '<div class="kk-liste">' + (ft.text ? '<span class="kk-feiertag">' + esc(ft.text) + '</span>' : '') + (e.length ? e.slice(0, 4).map(function (x) { return kalEintrag(x); }).join('') + (e.length > 4 ? '<a class="kal-mehr" href="#/kalender">+ ' + (e.length - 4) + ' weitere</a>' : '') : (ft.text ? '' : '<span class="kal-nichts">nichts</span>')) + '</div></li>';
      }).join('') + '</ul>';
    }
    return '<section class="karte kal-kurz" id="kal-kurz" aria-labelledby="kk-titel"><header class="kk-kopf"><div class="kk-zeile"><h2 id="kk-titel">Kalender</h2><a class="btn still klein" href="#/kalender">Ganzer Kalender' + icon('pfeil') + '</a></div>' +
      '<div class="kk-zeile"><div class="kal-nav"><button type="button" class="rund klein" data-akt="setze" data-pfad="kuTag" data-wert="' + zurueck + '" aria-label="' + (monat ? 'Vorheriger Monat' : 'Vorherige Woche') + '">' + icon('zurueck') + '</button>' +
      '<button type="button" class="rund klein" data-akt="setze" data-pfad="kuTag" data-wert="' + vor + '" aria-label="' + (monat ? 'Nächster Monat' : 'Nächste Woche') + '">' + icon('pfeil') + '</button><strong id="kk-zeit" aria-live="polite">' + titel + '</strong>' +
      (tag === HEUTE ? '' : '<button type="button" class="link-knopf" data-akt="setze" data-pfad="kuTag" data-wert="' + HEUTE + '">Heute</button>') + '</div>' +
      chips([{ w: 'woche', t: 'Woche' }, { w: 'monat', t: 'Monat' }], monat ? 'monat' : 'woche', 'kuSicht', 'Kalender auf der Übersicht') + '</div>' + kalSchalter() + '</header>' +
      (alle.length || monat ? inhalt : '<div class="kk-leer">' + leer('kalender', 'In dieser Woche steht nichts an' + (Object.keys(kAus()).some(function (k) { return kAus()[k]; }) ? ', oder du hast es oben ausgeblendet' : '') + '.') + '</div>') + '</section>';
  }
  /* Am Handy ist die Woche immer eine Liste. Das Zeitraster gibt es nur am Rechner (Entscheidung 1). */
  function kalSchmal() { return (window.innerWidth || 1200) < 760; }
  function sKalender() {
    var tag = L.gueltig(ui.kTag) ? ui.kTag : HEUTE, monat = ui.kSicht === 'monat';
    var von = monat ? L.monatsRaster(tag)[0][0] : L.wocheStart(tag), bis = monat ? L.monatsRaster(tag).slice(-1)[0][6] : L.plusTage(von, 6);
    var alle = kalDaten(von, bis).filter(function (x) { return (ui.kErledigt || !x.erledigt) && (ui.kNur === 'alle' || x.art === 'tag' || x.eigen) && (!orgAktiv() || (x.pid && orgPasst(L.person(d, x.pid)))); });
    var am = function (s) { return alle.filter(function (x) { return x.datum === s; }); };
    var titel = monat ? L.monatName(tag) : 'Woche ' + L.kw(tag) + ' · ' + L.de(von).slice(0, 6) + ' bis ' + L.de(bis);
    var schritt = monat ? null : 7;
    var zurueck = monat ? L.plusMonate(L.monatStart(tag), -1) : L.plusTage(tag, -7), vor = monat ? L.plusMonate(L.monatStart(tag), 1) : L.plusTage(tag, 7);
    var imBlick = monat ? alle.filter(function (x) { return x.datum.slice(0, 7) === tag.slice(0, 7); }) : alle;
    var kopfzeile = '<div class="kal-kopf"><div class="kal-nav"><button type="button" class="rund" data-akt="setze" data-pfad="kTag" data-wert="' + zurueck + '" aria-label="' + (monat ? 'Vorheriger Monat' : 'Vorherige Woche') + '">' + icon('zurueck') + '</button>' +
      '<button type="button" class="rund" data-akt="setze" data-pfad="kTag" data-wert="' + vor + '" aria-label="' + (monat ? 'Nächster Monat' : 'Nächste Woche') + '">' + icon('pfeil') + '</button>' +
      '<h2 id="kal-titel" aria-live="polite">' + titel + '</h2>' + (tag === HEUTE || (monat && tag.slice(0, 7) === HEUTE.slice(0, 7)) ? '' : '<button type="button" class="btn sekundaer klein" data-akt="setze" data-pfad="kTag" data-wert="' + HEUTE + '">Heute</button>') + '</div>' +
      '<div class="kal-wahl">' + chips([{ w: 'monat', t: 'Monat' }, { w: 'woche', t: 'Woche' }], ui.kSicht, 'kSicht', 'Ansicht wählen') + chips([{ w: 'alle', t: 'Alles' }, { w: 'meine', t: 'Nur meine Schritte' }], ui.kNur, 'kNur', 'Einträge filtern') +
      (monat || kalSchmal() ? '' : chips([{ w: 'liste', t: 'Liste' }, { w: 'raster', t: 'Zeitraster' }], ui.kForm === 'raster' ? 'raster' : 'liste', 'kForm', 'Woche als Liste oder Zeitraster')) +
      '<button type="button" class="chip' + (ui.kErledigt ? ' an' : '') + '" aria-pressed="' + ui.kErledigt + '" data-akt="umschalten" data-pfad="kErledigt">Erledigtes zeigen</button></div></div>' +
      '<div class="kal-leiste">' + kalSchalter() + orgWahl(d.personen.filter(function (p) { return L.darfPerson(d, p); })) + (darfSeite('stellen') && L.darfEntscheiden(d) ? '<button type="button" class="btn sekundaer klein" data-akt="zeitVorschlag">' + icon('uhr') + 'Zeit vorschlagen</button>' : '') + '</div>';
    var raster;
    if (monat) {
      raster = '<div class="karte kal-karte"><table class="kal-monat" aria-labelledby="kal-titel"><thead><tr>' + WOCHENTAGE.map(function (w, i) { return '<th scope="col"><abbr title="' + ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'][i] + '">' + w + '</abbr></th>'; }).join('') + '</tr></thead><tbody>' +
        L.monatsRaster(tag).map(function (woche) {
          return '<tr>' + woche.map(function (s) {
            var e = am(s), fremd = s.slice(0, 7) !== tag.slice(0, 7), ft = kalFt(s), frei = ft.text, we = L.wochenende(s);
            return '<td class="kal-tag' + (s === HEUTE ? ' ist-heute' : '') + (fremd ? ' fremd' : '') + (we || ft.ueberall ? ' frei' : '') + (s === tag ? ' gewaehlt' : '') + '"><button type="button" class="kal-nr" data-akt="setze" data-pfad="kTag" data-wert="' + s + '" aria-label="' + L.lang(s) + ', ' + (e.length === 1 ? '1 Eintrag' : e.length + ' Einträge') + (s === HEUTE ? ', heute' : '') + '" aria-pressed="' + (s === tag) + '"><span>' + Number(s.slice(8)) + '</span>' + (e.length ? '<i class="kal-punkt' + (e.some(function (x) { return x.lage === 'ueberfaellig'; }) ? ' rot' : '') + '" aria-hidden="true"></i>' : '') + '</button>' +
              (frei ? '<span class="kal-frei">' + esc(frei) + '</span>' : '') +
              '<div class="kal-liste">' + e.slice(0, 3).map(function (x) { return kalEintrag(x); }).join('') + (e.length > 3 ? '<button type="button" class="kal-mehr" data-akt="setze" data-pfad="kTag" data-wert="' + s + '">+ ' + (e.length - 3) + ' weitere</button>' : '') + '</div></td>';
          }).join('') + '</tr>';
        }).join('') + '</tbody></table></div>';
      var heuteListe = am(tag);
      raster += '<section class="karte kal-tagesliste" id="kal-tag" aria-live="polite"><header class="karte-kopf"><div><h2>' + L.lang(tag) + '</h2><p>' + (heuteListe.length ? (heuteListe.length === 1 ? '1 Eintrag' : heuteListe.length + ' Einträge') + '. Ein Klick öffnet den Vorgang.' : 'An diesem Tag steht nichts an.') + (kalFt(tag).text ? ' Feiertag: ' + esc(kalFt(tag).text) + '. Für Fristen zählt der Standort der Person.' : '') + '</p></div></header>' +
        (heuteListe.length ? '<div class="kal-zeilen">' + heuteListe.map(function (x) { return kalEintrag(x, true); }).join('') + '</div>' : '') + '</section>';
    } else if (ui.kForm === 'raster' && !kalSchmal()) {
      raster = kalZeitraster(von, am);
    } else {
      var tageW = []; for (var i = 0; i < 7; i++) tageW.push(L.plusTage(von, i));
      raster = '<div class="kal-woche">' + tageW.map(function (s) {
        var e = am(s), ft = kalFt(s), frei = ft.text;
        return '<section class="karte kal-wtag' + (s === HEUTE ? ' ist-heute' : '') + (L.wochenende(s) || ft.ueberall ? ' frei' : '') + '" aria-label="' + L.lang(s) + '"><h3><span>' + L.lang(s).split(',')[0] + '</span><b>' + Number(s.slice(8)) + '. ' + L.monat(s) + '</b>' + (s === HEUTE ? '<em>heute</em>' : '') + (frei ? '<small>' + esc(frei) + '</small>' : '') + '</h3>' +
          '<div class="kal-wliste">' + (e.length ? e.map(function (x) { return kalEintrag(x, true); }).join('') : '<p class="kal-nichts">nichts fällig</p>') + '</div></section>';
      }).join('') + '</div>';
    }
    return kopf('Kalender', 'Alle Fälligkeiten, ersten und letzten Tage' + (darfSeite('stellen') ? ' und Gespräche' : '') + '. Ein Klick auf einen Eintrag öffnet ihn. Oben schaltest du einzelne Arten aus.') + kopfzeile +
      (imBlick.length ? '' : '<div class="karte kal-leer">' + leer('kalender', (monat ? 'Im ' + L.monatName(tag) : 'In dieser Woche') + ' steht nichts an' + (ui.kNur === 'meine' ? ', das bei dir liegt' : '') + '.', tag.slice(0, 7) === HEUTE.slice(0, 7) && ui.kNur === 'alle' ? '' : '<button type="button" class="btn sekundaer" data-akt="kalHeute">Zurück zu heute</button>') + '</div>') + raster;
  }

  /* ---------- Seite: Vorgang ---------- */
  function sVorgang() {
    var v = findeV(route.id);
    /* Ein vertraulicher Vorgang existiert für alle, die ihn nicht sehen dürfen, nicht. Auch nicht über den Link. */
    if (v && !L.geheimOffen(d, v)) v = null;
    if (!v) return kopf('Diesen Vorgang gibt es nicht', 'Vielleicht hat ihn jemand zurückgenommen, oder der Link ist alt.') + '<div class="karte">' + leer('liste', 'In der Liste findest du alle Vorgänge.', '<a class="btn primaer" href="#/vorgaenge">Zu den Vorgängen</a>') + '</div>';
    if (!L.darfSehen(d, v)) return sGesperrt('Dieser Vorgang gehört zu einem anderen Team');
    var p = L.person(d, v.pid) || {}, st = L.stand(d, v), aufgAlle = L.aufgaben(d, v), aufg = aufgAlle.filter(function (t) { return L.schrittSichtbar(d, v, t); }), pers = istPersonal();
    var tagWort = { Eintritt: 'Erster Tag', Austritt: 'Letzter Tag', Wechsel: 'Wechsel zum' }[v.art];
    var umfang = 2 * Math.PI * 26;
    var tabs = [['zeitplan', 'Zeitplan'], ['angaben', 'Angaben'], ['verlauf', 'Verlauf']];
    var innen = '';
    if (ui.vTab === 'zeitplan') {
      var phListe = L.phasen(v, p), phKeys = phListe.map(function (x) { return x.key; });
      var pa = L.phasenAuswahl(aufg, phKeys, L.phaseJetzt(v, p).key, route.q.get('phase') || '', ui.vWer, ui.vPflicht), basis = pa.basis, wahl = pa.wahl;
      var wer = ['Alle', 'Personal', 'Team', 'IT', 'Hardware', 'Lohn'].filter(function (w) { return w === 'Alle' || aufg.some(function (t) { return t.wer === w; }); })
        .map(function (w) { return { w: w, t: w === 'Alle' ? 'Alle' : werKurz(w), n: basis.filter(function (t) { return (w === 'Alle' || t.wer === w) && !t.erledigt; }).length }; });
      if (!wer.some(function (w) { return w.w === ui.vWer; })) { ui.vWer = 'Alle'; pa = L.phasenAuswahl(aufg, phKeys, L.phaseJetzt(v, p).key, wahl, 'Alle', ui.vPflicht); }
      var sicht = pa.sicht, frueher = pa.frueher;
      var nPflicht = basis.filter(function (t) { return t.pflicht && !t.erledigt && (ui.vWer === 'Alle' || t.wer === ui.vWer); }).length, zuZahl = 0;
      var phName = wahl === 'alle' ? '' : phListe[phKeys.indexOf(wahl)].name;
      /* Was vorbei und ganz erledigt ist, klappt von selbst zu. So steht oben, was jetzt zählt. */
      var zeilen = (frueher.length ? '<li class="gruppe ph-kopf frueher" data-key="ph-frueher"><span class="ph-name">' + icon('warn') + 'Noch offen aus früheren Phasen</span><span class="ph-stand">' + frueher.length + (frueher.length === 1 ? ' Schritt' : ' Schritte') + '</span></li>' +
          frueher.map(function (t) { return schritt(v, t, { demo: true, hilfe: true, geraete: true, erinnern: true }); }).join('') : '') +
        phListe.map(function (x) {
        var a = sicht.filter(function (t) { return t.phase === x.key; }), alle = aufg.filter(function (t) { return t.phase === x.key; });
        if (!a.length) return '';
        var fertig = alle.filter(function (t) { return t.erledigt; }).length, std = wahl === 'alle' && x.lage === 'vorbei' && fertig === alle.length, k = v.id + '-' + x.key;
        /* Der Zustand gilt für den ganzen Besuch. Sonst klappt eine Phase zu, sobald du ihren letzten Schritt abhakst. */
        if (ui.zu[k] === undefined) ui.zu[k] = std;
        var zu = !ui.druck && ui.zu[k];
        if (zu) zuZahl++;
        return '<li class="gruppe ph-kopf p-' + x.lage + (zu ? ' zu' : '') + '" id="ph-' + x.key + '" data-key="ph-' + x.key + '"><button type="button" class="ph-knopf" data-akt="phaseAuf" data-k="' + k + '" data-std="' + std + '" aria-expanded="' + !zu + '">' + icon('pfeil') +
          '<span class="ph-name">' + esc(x.name) + '</span><span class="ph-zeit">' + phaseZeit(x) + '</span><span class="ph-stand' + (fertig === alle.length ? ' fertig' : '') + '">' + (fertig === alle.length ? icon('haken') + 'alles erledigt' : fertig + ' von ' + alle.length + ' erledigt') + '</span></button>' + (x.lage === 'jetzt' ? '<span class="ph-jetzt">Jetzt</span>' : '') + '</li>' +
          (zu ? '' : a.map(function (t) { return schritt(v, t, { demo: true, hilfe: true, geraete: true, erinnern: t.lage === 'ueberfaellig' || t.lage === 'heute' || t.lage === 'bald' }); }).join(''));
      }).join('');
      innen = '<section class="karte"><header class="karte-kopf"><div><h2>Zeitplan: wann muss was raus</h2><p>' + (pers ? 'Deine Schritte hakst du selbst ab, auch für das Team. Was bei IT, Hardware oder Lohn liegt, wird grün, sobald es dort erledigt ist.' : 'Du hakst nur deine eigenen Schritte ab. Sie tragen das Zeichen „Du“. Alles andere wird grün, sobald es dort erledigt ist.' + (aufg.length < aufgAlle.length ? ' Du siehst deine Schritte und die, auf die du wartest: ' + aufg.length + ' von ' + aufgAlle.length + '.' : '')) + ' Fällt ein Termin auf ein Wochenende oder einen Feiertag, legen wir ihn auf einen Werktag. ' + wort('pflicht', 'Was ist ein Pflichtschritt?') + '</p></div></header>' +
        phasenLeiste(v, p, aufg, wahl) +
        '<div class="karte-leiste"><span class="leiste-label">Wer ist dran?</span>' + chips(wer, ui.vWer, 'vWer', 'Nach Zuständigkeit filtern') +
          '<button type="button" class="chip nur-pflicht' + (ui.vPflicht ? ' an' : '') + '" aria-pressed="' + ui.vPflicht + '" data-akt="umschalten" data-pfad="vPflicht" title="Zeigt nur, was das Gesetz vorgibt.">' + icon('paragraf') + 'Nur Pflichtschritte <span class="zahl">' + nPflicht + '</span></button></div>' +
        (sicht.length || frueher.length ? '<ul class="schritte' + (ui.druck ? ' druck' : '') + '">' + zeilen + '</ul>' : leer('check', ui.vPflicht ? 'In dieser Auswahl gibt es keinen Pflichtschritt.' : (wahl === 'alle' ? 'Für diese Auswahl gibt es keine Schritte.' : 'In der Phase „' + esc(phName) + '“ gibt es für diese Auswahl keine Schritte.'), '<button type="button" class="btn sekundaer" data-akt="alleSchritte">Alle Schritte zeigen</button>')) +
        (!pers ? '' : '<div class="karte-hinweis vorfuehren"><button type="button" class="schalter' + (ui.demo ? ' an' : '') + '" role="switch" aria-checked="' + ui.demo + '" aria-labelledby="demo-text" data-akt="umschalten" data-pfad="demo"><span></span></button><span id="demo-text"><strong>Zum Ausprobieren:</strong> Schritte von IT, Hardware und Lohn selbst erledigen. Im echten Kontor haken sie ihre Schritte selbst ab.</span></div>') + '</section>';
    } else if (ui.vTab === 'angaben') {
      var z = [[tagWort.replace(' zum', ' am'), L.de(v.datum) + ' (' + L.relativ(v.datum) + ')']];
      if (v.vertraulich && (istPersonal() || rolle().rolle === 'Geschaeftsfuehrung')) z.push(['Bekannt', L.vertraulich(v) ? 'noch vertraulich' + (v.vertraulich.geplant ? ', Bekanntgabe geplant am ' + L.de(v.vertraulich.geplant) : '') : 'seit ' + L.de(v.vertraulich.bekannt) + (v.vertraulich.freigabe ? ', freigegeben von ' + v.vertraulich.freigabe.name : '')]);
      if (v.art === 'Wechsel') {
        innen = '<section class="karte polster"><h2>Was sich ändert</h2>' + aenderungsListe((v.d.aenderungen || []).map(function (a) { return { feld: a[0], alt: a[1], neu: a[2] }; })) + dl(z) + '</section>';
      } else {
        z.push(['Beschäftigungsart', artText(p)], ['Wochenstunden', R.zahlText(Number(p.stunden)) + ' Std. an ' + tageVon(p) + (tageVon(p) === 1 ? ' Tag' : ' Tagen')], ['Unternehmen', p.unternehmen], ['Team', p.team], ['Position', p.position], ['Vorgesetzte Person', p.chef ? L.name(d, p.chef) : 'keine'], ['Arbeitsmodell', p.modell + (p.buero ? ', Büro ' + p.buero : '')]);
        if (v.art === 'Eintritt') {
          z.push(['Gerät', v.d.geraet], ['Zubehör', (v.d.zubehoer || []).join(', ') || 'keins'], v.d.ausstattung ? ['Aus dem Lager', L.abgleichSatz({ buero: v.d.ausstattung.buero, vorhanden: v.d.ausstattung.vorhanden.map(function (t) { return { teil: t }; }), fehlt: v.d.ausstattung.bestellen })] : null, ['Programme und Zugänge', v.d.software || 'das Übliche'], ['Beginn am ersten Tag', v.d.startZeit ? v.d.startZeit + ' Uhr' : ''], ['Pate oder Patin', v.d.buddy ? L.name(d, v.d.buddy) : 'noch offen'],
            zeigtAngabe('probezeit') ? ['Probezeit', p.probezeit ? p.probezeit + ' Monate, bis ' + L.de(L.probezeitEnde(v.datum, p.probezeit)) : 'keine'] : null, ['Arbeitserlaubnis', ERLAUBNIS[v.d.erlaubnis] || ''], ['Vertrag', L.VERTRAG_STUFEN[L.vertragStand(v)]]);
          if (fbRec(p.id)) z.push(['Fragebogen', darfSensibel() ? '<a href="#/person/' + p.id + '">' + esc(R.FB_STAND[R.fragebogenStand(fbRec(p.id))]) + '</a>' : esc(R.FB_STAND[R.fragebogenStand(fbRec(p.id))]), true]);
          if (p.typ === 'Werkstudent') z.push(['Arbeitsplan', p.stunden + ' Std. pro Woche, gilt bis ' + L.de(p.planBis)]);
          z.push(['Notiz für IT und Team', v.d.notiz || '']);
        } else {
          /* Warum jemand geht, sehen nur Personal, Admin und Geschäftsführung. */
          if (istPersonal() || rolle().rolle === 'Geschaeftsfuehrung') z.push(['Art des Austritts', v.d.austrittArt]);
          z.push(['Postfach', v.d.postfach === 'shared' ? 'bleibt für das Team lesbar' : 'wird nach 30 Tagen gelöscht'], ['Liest die Mails weiter', v.d.zugriff ? L.name(d, v.d.zugriff) : ''], ['Dateien gehen an', v.d.dateien ? L.name(d, v.d.dateien) : 'niemanden'], ['Abwesenheitsnotiz', v.d.notiz ? 'ja' : 'nein'], ['Geräte zurück', v.d.geraete === false ? 'keine Geräte' : (v.d.rueckgabe === 'Versand' ? 'per Versandkarton' : 'Abgabe im Büro')]);
        }
        innen = '<section class="karte polster"><h2>Angaben zum ' + v.art + '</h2>' + dl(z) + '</section>';
      }
    } else {
      innen = '<section class="karte polster"><h2>Verlauf</h2><p class="unter">Wer hat wann was erledigt. Das Neueste steht oben.</p><ol class="verlauf">' + v.verlauf.slice().reverse().map(function (e) {
        return '<li><span class="verlauf-punkt"></span><div><strong>' + esc(e[1]) + '</strong><span>' + L.de(e[0]) + ' · ' + esc((WER_LANG[e[2]] || e[2]) + (e[2] === rolleWer() ? ' (du)' : '')) + '</span></div></li>';
      }).join('') + '</ol></section>';
    }
    var eigene = aufg.filter(function (t) { return t.eigen && !t.erledigt; })[0];
    var phW = route.q.get('phase'), auswahl = (ui.vWer === 'Alle' ? 'alle Schritte' : 'Schritte für ' + WER_LANG[ui.vWer]) + (ui.vPflicht ? ', nur Pflichtschritte' : '') + (phW && phW !== 'alle' && ui.vTab === 'zeitplan' && typeof phName === 'string' && phName ? ', Phase ' + phName : '');
    return '<a class="zurueck" href="#/vorgaenge">' + icon('zurueck') + 'Alle Vorgänge</a>' +
      '<div class="druck-kopf nur-druck"><strong>Checkliste: ' + v.art + ' von ' + esc(p.vorname + ' ' + p.nachname) + '</strong><span>' + tagWort + ' ' + L.de(v.datum) + ' · ' + esc(p.position + ' · ' + p.team) + '</span><span>Stand ' + L.de(HEUTE) + ' · ' + st.fertig + ' von ' + st.gesamt + ' erledigt · Auswahl: ' + auswahl + '</span></div>' +
      '<section class="held"><div class="held-links">' + avatar(p, true) + '<div><div class="held-zeile"><h1>' + esc(p.vorname + ' ' + p.nachname) + '</h1>' + pille(v.art) + geheimMarke(v) + '</div>' +
        '<p class="unter">' + tagWort + ' ' + L.kurz(v.datum) + ' (' + L.relativ(v.datum) + ') · ' + esc(p.position + ' · ' + p.team) + '</p>' + (st.offen ? '<p class="held-phase">' + phaseMarke(v, p) + '</p>' : '') +
        '<div class="held-knoepfe">' + (v.art === 'Eintritt' && pers && !v.abgesagt && v.datum > HEUTE ? '<button type="button" class="btn still klein" data-akt="absagen" data-vid="' + v.id + '">' + icon('x') + 'Eintritt absagen</button>' : '') + (L.darfPerson(d, p) ? '<a class="btn sekundaer klein" href="#/person/' + p.id + '">' + icon('personen') + 'Stammdatenblatt</a>' : '') + '<button type="button" class="btn sekundaer klein" data-akt="drucken" title="Im Druckfenster kannst du auch „Als PDF speichern“ wählen.">' + icon('drucker') + 'Drucken oder als PDF speichern</button></div></div></div>' +
        '<div class="ring" id="ring" role="img" aria-label="' + st.fertig + ' von ' + st.gesamt + ' Schritten erledigt"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="26" class="ring-bahn"/><circle cx="32" cy="32" r="26" class="ring-wert' + (st.offen === 0 ? ' voll' : '') + '" stroke-dasharray="' + umfang.toFixed(1) + '" stroke-dashoffset="' + (umfang * (1 - st.prozent / 100)).toFixed(1) + '"/></svg><span class="ring-text"><b>' + st.fertig + '</b>von ' + st.gesamt + '</span></div></section>' +
      geheimKasten(v, p) +
      (ui.neuV === v.id ? '<div class="meldung ok einblenden">' + icon('haken') + '<span><strong>' + (v.art === 'Eintritt' ? 'Angelegt' : 'Gemeldet') + '.</strong> Der Zeitplan läuft, und alle Beteiligten sehen ihre Schritte.' + (eigene ? ' Als Nächstes bist du dran: „' + esc(eigene.text) + '“ (fällig ' + L.de(eigene.faellig) + ').' : '') + '</span></div>' : '') +
      (st.offen === 0 ? '<div class="meldung ok">' + icon('haken') + '<span>Alles erledigt. Dieser Vorgang ist abgeschlossen.</span></div>' : '') +
      (st.ueber ? '<div class="meldung err">' + icon('warn') + '<span>' + (st.ueber === 1 ? '1 Schritt ist' : st.ueber + ' Schritte sind') + ' überfällig. Du findest ' + (st.ueber === 1 ? 'ihn' : 'sie') + ' rot markiert im Zeitplan.</span></div>' : '') +
      '<div class="reiter" role="tablist" aria-label="Ansichten des Vorgangs">' + tabs.map(function (t) { return '<button type="button" role="tab" id="tab-' + t[0] + '" aria-selected="' + (ui.vTab === t[0]) + '" tabindex="' + (ui.vTab === t[0] ? '0' : '-1') + '" class="reiter-knopf' + (ui.vTab === t[0] ? ' an' : '') + '" data-akt="setze" data-pfad="vTab" data-wert="' + t[0] + '">' + t[1] + (t[0] === 'zeitplan' ? ' <span class="zahl">' + st.offen + ' offen</span>' : '') + '</button>'; }).join('') + '</div>' + innen;
  }
  function aenderungsListe(aend) {
    return '<ul class="aenderungen">' + aend.map(function (a) { return '<li data-key="' + esc(a.feld) + '"><span class="ae-feld">' + esc(a.feld) + '</span><span class="ae-alt">' + esc(a.alt) + '</span>' + icon('pfeil') + '<span class="ae-neu">' + esc(a.neu) + '</span></li>'; }).join('') + '</ul>';
  }

  /* ---------- Seite: Personen (Feedback 13: viele Personen filtern) ----------
     Alle Filter stehen in der Adresse. So gehen Zurück, Neuladen und Links. Der Browser merkt sich die letzte Auswahl. */
  var P_SCHRITT = 50;
  var P_TITEL = { u: 'Unternehmen', team: 'Team', buero: 'Büro', art: 'Beschäftigungsart' };
  var P_STATUS = ['Alle', 'Aktiv', 'Kommen', 'Gehen', 'Werkstudenten'];
  function pFilter() {
    var q = route.q;
    var f = { status: P_STATUS.indexOf(q.get('status')) >= 0 ? q.get('status') : 'Alle', q: ui.pSuche || '', sort: L.P_SORT[q.get('sort')] ? q.get('sort') : 'name', gruppe: ['team', 'u'].indexOf(q.get('gruppe')) >= 0 ? q.get('gruppe') : '' };
    L.P_FACETTEN.forEach(function (k) { f[k] = q.getAll(k).filter(Boolean); });
    return f;
  }
  function pQuery(f) {
    var t = new URLSearchParams();
    if (f.status !== 'Alle') t.append('status', f.status);
    L.P_FACETTEN.forEach(function (k) { f[k].forEach(function (w) { t.append(k, w); }); });
    if (f.q) t.append('q', f.q);
    if (f.sort !== 'name') t.append('sort', f.sort);
    if (f.gruppe) t.append('gruppe', f.gruppe);
    return t.toString();
  }
  /* Neuer Stand: in die Adresse (bei Klicks als neuer Eintrag für „Zurück“, beim Tippen ersetzt) und in den Browser. */
  function pSetze(f, neuEintrag) {
    var qs = pQuery(f), ziel = '#/personen?' + (qs || 'alle=1');
    try { history[neuEintrag ? 'pushState' : 'replaceState'](null, '', ziel); } catch (err) { /* geht auch ohne */ }
    route.q = new URLSearchParams(qs); lege(SP.SCHLUESSEL.personenFilter, qs); ui.pMehr = P_SCHRITT;
  }
  function pStatus(p) {
    var k = L.status(d, p).k, s = ['Alle'];
    if (k === 'aktiv' || k === 'wechselt') s.push('Aktiv');
    if (k === 'kommt') s.push('Kommen');
    if (k === 'geht' || k === 'weg') s.push('Gehen');
    if (p.typ === 'Werkstudent') s.push('Werkstudenten');
    return s;
  }
  function pWert(p, k) {
    if (k === 'u') return p.unternehmen;
    if (k === 'team') return p.team;
    if (k === 'buero') return L.bueroVon(d, p);
    if (k === 'art') return artText(p);
    if (k === 'status') return pStatus(p);
    return p.vorname + ' ' + p.nachname + ' ' + p.team + ' ' + p.position + ' ' + p.unternehmen;
  }
  function pZeile(p) {
    var st = L.status(d, p);
    return '<li data-key="p' + p.id + '"><a class="zeile person-zeile" href="#/person/' + p.id + '">' + avatar(p) +
      '<span class="z-haupt"><strong>' + esc(p.vorname + ' ' + p.nachname) + '</strong><span>' + esc(p.position) + '</span></span>' +
      '<span class="z-zwei"><span>' + esc(p.team) + '</span><span class="z-klein">' + esc(p.unternehmen) + '</span></span>' +
      '<span class="z-zwei"><span>' + esc(artText(p)) + '</span><span class="z-klein">' + esc(p.modell + ' · ' + L.bueroVon(d, p)) + '</span></span>' +
      '<span class="z-status">' + pille(st.t, st.k) + personGeheim(p) + '</span>' + icon('pfeil', 'weiter') + '</a></li>';
  }
  function sPersonen() {
    var f = pFilter(), pers = istPersonal(), meineP = d.personen.filter(function (p) { return L.darfPerson(d, p); });
    var r = L.personenFilter(meineP, f, pWert), z = r.zahlen, zeilen = L.personenSortieren(r.treffer, f.sort);
    var gewaehlt = L.P_FACETTEN.reduce(function (n, k) { return n + f[k].length; }, 0), mehr = ui.pMehr || P_SCHRITT;
    /* Die Werte eines Filters kommen aus allen Personen, die du sehen darfst. Sie verschwinden nicht, wenn ein anderer Filter sie auf 0 bringt. */
    var werte = {};
    L.P_FACETTEN.forEach(function (k) {
      var m = {}; meineP.forEach(function (p) { m[pWert(p, k)] = 1; }); f[k].forEach(function (w) { m[w] = 1; });
      werte[k] = Object.keys(m).sort(function (a, b) { return a.localeCompare(b, 'de'); });
    });
    var gruppe = function (k) {
      return '<div class="p-gruppe-filter"><span class="g-gruppe-titel" id="pg-' + k + '">' + P_TITEL[k] + '</span><div class="chips" role="group" aria-labelledby="pg-' + k + '">' + werte[k].map(function (w) {
        var an = f[k].indexOf(w) >= 0, n = z[k][w] || 0;
        return '<button type="button" class="chip' + (an ? ' an' : '') + (!n && !an ? ' null' : '') + '" aria-pressed="' + an + '" data-akt="pChip" data-k="' + k + '" data-wert="' + esc(w) + '">' + esc(w) + ' <span class="zahl">' + n + '</span></button>';
      }).join('') + '</div></div>';
    };
    var statusChips = '<div class="chips" role="group" aria-label="Personen nach Status filtern">' + P_STATUS.map(function (w) {
      var an = f.status === w;
      return '<button type="button" class="chip' + (an ? ' an' : '') + '" aria-pressed="' + an + '" data-akt="pChip" data-k="status" data-wert="' + w + '">' + w + ' <span class="zahl">' + (z.status[w] || 0) + '</span></button>';
    }).join('') + '</div>';
    var wahl = function (pfad, label, wert, optionen) {
      return '<label class="p-wahl"><span>' + label + '</span><select data-feld="' + pfad + '">' + optionen.map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === wert ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></label>';
    };
    var aktivChips = [];
    if (f.status !== 'Alle') aktivChips.push(['status', f.status, 'Status']);
    L.P_FACETTEN.forEach(function (k) { f[k].forEach(function (w) { aktivChips.push([k, w, P_TITEL[k]]); }); });
    var filterAn = aktivChips.length || f.q;
    var leiste = '<div class="p-leiste"><button type="button" class="btn sekundaer p-filter-knopf' + (gewaehlt ? ' an' : '') + '" data-akt="pFilterAuf" aria-expanded="' + !!ui.pFilterAuf + '" aria-controls="p-filter">' + icon('regler') + 'Filter' + (gewaehlt ? ' (' + gewaehlt + ')' : '') + '</button>' +
      wahl('pSort', 'Sortieren', f.sort, Object.keys(L.P_SORT).map(function (k) { return [k, L.P_SORT[k]]; })) +
      wahl('pGruppe', 'Gruppieren', f.gruppe, [['', 'nicht gruppieren'], ['team', 'nach Team'], ['u', 'nach Unternehmen']]) + '</div>';
    var panel = ui.pFilterAuf ? '<div class="p-schleier" data-akt="pFilterAuf" aria-hidden="true"></div><section class="p-filter" id="p-filter" role="dialog" aria-label="Personen filtern"><header class="p-filter-kopf"><h2>Filter</h2><button type="button" class="rund klein" data-akt="pFilterAuf" aria-label="Filter schließen">' + icon('x') + '</button></header>' +
      '<div class="p-filter-innen">' + L.P_FACETTEN.map(gruppe).join('') + '</div>' +
      '<footer class="p-filter-fuss">' + (gewaehlt ? '<button type="button" class="btn still klein" data-akt="pReset">' + icon('reset') + 'Alle Filter zurücksetzen</button>' : '<span></span>') + '<button type="button" class="btn primaer" data-akt="pFilterAuf">' + (zeilen.length === 1 ? '1 Person zeigen' : zeilen.length + ' Personen zeigen') + '</button></footer></section>' : '';
    var aktiv = filterAn ? '<div class="p-aktiv" aria-label="Gewählte Filter">' + aktivChips.map(function (a) {
      return '<button type="button" class="chip an p-weg" data-akt="pChip" data-k="' + a[0] + '" data-wert="' + esc(a[1]) + '" aria-label="Filter ' + esc(a[2] + ' ' + a[1]) + ' entfernen"><span class="p-weg-art">' + esc(a[2]) + ':</span> ' + esc(a[1]) + icon('x') + '</button>';
    }).join('') + (f.q ? '<button type="button" class="chip an p-weg" data-akt="setze" data-pfad="pSuche" data-wert="" aria-label="Suche nach ' + esc(f.q) + ' entfernen"><span class="p-weg-art">Suche:</span> „' + esc(f.q) + '“' + icon('x') + '</button>' : '') +
      '<button type="button" class="link-knopf" data-akt="pReset">Alle Filter zurücksetzen</button></div>' : '';
    var zahlSatz = '<p class="liste-zahl" id="p-zahl" aria-live="polite">' + (zeilen.length === 1 ? '1 Person' : zeilen.length + ' Personen') + (zeilen.length !== meineP.length ? ' von ' + meineP.length : '') + '</p>';
    var gezeigt = zeilen.slice(0, mehr), liste;
    if (!zeilen.length) liste = '<div class="karte">' + leer('personen', f.q && !aktivChips.length ? 'Zu „' + esc(f.q) + '“ gibt es hier niemanden.' : 'Niemand passt zu diesen Filtern. Nimm einen Filter oben heraus oder setz alle zurück.', '<button type="button" class="btn sekundaer" data-akt="pReset">Alle Filter zurücksetzen</button>') + '</div>';
    else if (f.gruppe) {
      var gr = {}, namen = [];
      zeilen.forEach(function (p) { var g = pWert(p, f.gruppe); if (!gr[g]) { gr[g] = []; namen.push(g); } gr[g].push(p); });
      namen.sort(function (a, b) { return a.localeCompare(b, 'de'); });
      liste = namen.map(function (g) {
        var key = f.gruppe + ':' + g, zu = !!(ui.pZu || {})[key], ganz = !!(ui.pGanz || {})[key], teil = zu ? [] : ganz ? gr[g] : gr[g].slice(0, P_SCHRITT);
        return '<section class="p-gruppe" data-key="pg-' + esc(g) + '"><h2 class="p-gruppe-titel"><button type="button" class="p-gruppe-kopf" data-akt="pGruppeAuf" data-name="' + esc(f.gruppe + ':' + g) + '" aria-expanded="' + !zu + '">' + icon('pfeil', 'p-gruppe-pfeil') + '<span>' + esc(g) + '</span><span class="zahl">' + gr[g].length + '</span></button></h2>' +
          (zu ? '' : '<ul class="liste">' + teil.map(pZeile).join('') + '</ul>' + (teil.length < gr[g].length ? '<div class="p-mehr"><button type="button" class="btn sekundaer klein" data-akt="pGruppeGanz" data-name="' + esc(key) + '">Alle ' + gr[g].length + ' in ' + esc(g) + ' zeigen</button></div>' : '')) + '</section>';
      }).join('');
    } else liste = '<ul class="liste">' + gezeigt.map(pZeile).join('') + '</ul>';
    var mehrKnopf = !f.gruppe && zeilen.length > mehr ? '<div class="p-mehr"><button type="button" class="btn sekundaer" data-akt="pMehr">Mehr laden <span class="zahl">noch ' + (zeilen.length - mehr) + '</span></button></div>' : '';
    return kopf('Personen', rolle().rolle === 'Teamleitung' ? 'Dein Team, mit Zuordnung und Ausstattung.' : 'Das Stammdatenblatt jeder Person, mit Zuordnung und Ausstattung.', pers ? '<a class="btn primaer" href="#/eintritt">' + icon('plus') + 'Neuer Eintritt</a>' : '') +
      '<div class="werkzeug">' + statusChips +
        '<div class="filterfeld">' + icon('suche') + '<label class="unsichtbar" for="pSuche">Personen durchsuchen</label><input id="pSuche" type="search" data-feld="pSuche" value="' + esc(ui.pSuche) + '" placeholder="Name, Team oder Position"></div></div>' +
      leiste + panel + aktiv + zahlSatz + liste + mehrKnopf;
  }

  /* Unternehmen und Team als Filter für Vorgänge und Kalender. Steht in der Adresse als u= und team=. */
  function orgPasst(p) { return !!p && (!ui.oU || p.unternehmen === ui.oU) && (!ui.oT || p.team === ui.oT); }
  function orgAktiv() { return !!(ui.oU || ui.oT); }
  function orgWahl(personen) {
    var us = {}, ts = {}; personen.forEach(function (p) { if (!p) return; us[p.unternehmen] = 1; if (!ui.oU || p.unternehmen === ui.oU) ts[p.team] = 1; });
    if (ui.oU) us[ui.oU] = 1; if (ui.oT) ts[ui.oT] = 1;
    var sel = function (pfad, label, alle, m, wert) {
      return '<label class="p-wahl org-wahl"><span class="unsichtbar">' + label + '</span><select data-feld="' + pfad + '" aria-label="' + label + '"><option value="">' + alle + '</option>' + Object.keys(m).sort(function (a, b) { return a.localeCompare(b, 'de'); }).map(function (w) { return '<option value="' + esc(w) + '"' + (w === wert ? ' selected' : '') + '>' + esc(w) + '</option>'; }).join('') + '</select></label>';
    };
    return '<div class="org-filter">' + sel('oU', 'Unternehmen', 'Alle Unternehmen', us, ui.oU) + sel('oT', 'Team', 'Alle Teams', ts, ui.oT) + '</div>';
  }
  function orgInAdresse() {
    var q = new URLSearchParams(route.q.toString());
    if (ui.oU) q.set('u', ui.oU); else q.delete('u');
    if (ui.oT) q.set('team', ui.oT); else q.delete('team');
    route.q = q; var qs = q.toString();
    try { history.replaceState(null, '', '#/' + route.seite + (qs ? '?' + qs : '')); } catch (err) { /* geht auch ohne */ }
  }

  /* Was alle Mitarbeitenden sehen: wer neu anfängt und wer geht, sobald es bekannt ist (Feedback 12). */
  function oeffentlichKarte() {
    var l = L.oeffentlich(d), neu = l.filter(function (x) { return x.art === 'Eintritt'; }), weg = l.filter(function (x) { return x.art === 'Austritt'; });
    var zeile = function (x) {
      return '<li data-key="oe' + x.pid + x.art + '">' + avatar(L.person(d, x.pid)) + '<span class="z-haupt"><strong>' + esc(x.name) + '</strong><span>' + esc(x.position + ' · ' + x.team) + '</span></span><span class="z-klein">' +
        (x.art === 'Eintritt' ? (x.datum > HEUTE ? 'fängt am ' + L.de(x.datum) + ' an' : 'ist seit ' + L.de(x.datum) + ' da') : (x.datum >= HEUTE ? 'letzter Tag am ' + L.de(x.datum) : 'seit ' + L.de(x.datum) + ' nicht mehr da')) + '</span></li>';
    };
    return '<section class="karte polster" id="oeffentlich"><h2>Wer kommt, wer geht</h2><p class="unter">Was alle bei uns wissen dürfen. Ein Abschied steht hier erst, wenn er bekannt gegeben ist.</p><div class="oe-spalten">' +
      '<div><h3>Neu bei uns</h3>' + (neu.length ? '<ul class="oe-liste">' + neu.map(zeile).join('') + '</ul>' : '<p class="hinweis">Gerade fängt niemand neu an.</p>') + '</div>' +
      '<div><h3>Abschied</h3>' + (weg.length ? '<ul class="oe-liste">' + weg.map(zeile).join('') + '</ul>' : '<p class="hinweis">Gerade verlässt uns niemand.</p>') + '</div></div></section>';
  }

  /* ---------- Seite: Meine Daten ----------
     Jede Rolle sieht hier, was über sie selbst gespeichert ist. Sensible Werte stehen nur als Status da, nie im Klartext.
     Grundlage ist KP.MEINE_DATEN, daraus entsteht auch die Datenschutzinformation beim Eintritt. */
  function ich() {
    var si = rolle(), dm = demoFuer(si), x = KP.DEMO.filter(function (y) { return y.rolle === si.anzeige; })[0] || {};
    var pid = si.pid || x.pid || 0, p = pid ? L.person(d, pid) : null;
    return { p: p, name: dm.name, schluessel: p ? 'p' + p.id : 'r' + si.anzeige + (si.unternehmen ? '-' + si.unternehmen : '') };
  }
  function mdStatus(w, offen) { return { status: w ? 'Hinterlegt' : (offen || 'Fehlt noch'), ton: w ? 'erledigt' : 'bald' }; }
  function mdWerte(k, p) {
    var fb = fbRec(p.id), fw = fb && fb.werte || fb || {}, kenjo = { status: 'Steht in Kenjo', ton: 'geplant' };
    var vonFb = function (feld) { return fb ? mdStatus(fw[feld], fb.eingereicht ? 'Nicht angegeben' : 'Fehlt noch') : kenjo; };
    if (k === 'stamm') return [['Name', p.vorname + ' ' + p.nachname], ['Position', p.position || 'noch offen'], ['Team', p.team], ['Unternehmen', p.unternehmen], ['Arbeitsort', p.modell === 'Homeoffice' ? 'Homeoffice' : (p.modell || '') + (p.buero ? ', Büro ' + p.buero : '')]];
    if (k === 'vertrag') return [['Erster Tag', L.de(p.eintritt)], ['Art', p.typ], ['Stunden pro Woche', String(p.stunden || '')], ['Probezeit', p.probezeit ? p.probezeit + ' Monate' : 'keine'], ['Befristet bis', p.befristetBis ? L.de(p.befristetBis) : 'unbefristet']];
    if (k === 'kontakt') return [['Anschrift', vonFb('strasse')], ['Private Mail', p.privatMail ? mdStatus(true) : kenjo], ['Handynummer', p.mobil ? mdStatus(true) : kenjo], ['Notfallkontakt', vonFb('notfallName')]];
    if (k === 'lohn') return [['Steuer-ID', vonFb('steuerId')], ['Sozialversicherungsnummer', vonFb('svNummer')], ['Krankenkasse', vonFb('kasse')], ['Bankverbindung', vonFb('iban')]];
    if (k === 'besonders') return [['Schwerbehinderung', fb ? { status: fw.schwerbehindert && fw.schwerbehindert !== 'nein' ? 'Angegeben' : 'Keine Angabe', ton: 'geplant' } : kenjo], ['Merkmal für die Kirchensteuer', { status: 'Kommt vom Finanzamt', ton: 'geplant' }]];
    if (k === 'konto') return [['Firmenadresse', L.adresse(p)], ['Lizenzen', L.lizenzen(p.typ).map(function (l) { return l.name; }).join(', ') || 'keine'], ['Gruppen', 'ergeben sich aus Team, Büro und Unternehmen']];
    if (k === 'geraete') { var g = d.geraete.filter(function (x) { return x.pid === p.id; }); return g.length ? g.map(function (x) { return [x.art, x.modell + ' · ' + x.sn]; }) : [['Geräte', 'Du hast gerade kein Gerät von uns.']]; }
    if (k === 'vorgaenge') { var vs = d.vorgaenge.filter(function (v) { return v.pid === p.id && L.darfSehen(d, v); }); return vs.length ? vs.map(function (v) { return [v.art, (v.art === 'Austritt' ? 'letzter Tag ' : 'Stichtag ') + L.de(v.datum)]; }) : [['Vorgänge', 'Gerade läuft nichts für dich.']]; }
    if (k === 'fragebogen') return [['Stand', fb ? { status: R.FB_STAND[R.fragebogenStand(fb)], ton: 'geplant' } : { status: 'Nicht mehr in Kontor', ton: 'erledigt' }]];
    return [];
  }
  function mdWert(w) { return typeof w === 'string' ? '<span class="md-wert">' + esc(w) + '</span>' : pille(w.status, w.ton); }
  function meineAnfrage(schluessel) { return (d.anfragen || []).filter(function (a) { return a.wer === schluessel; }).slice(-1)[0]; }
  function sMeineDaten() {
    var i = ich(), p = i.p, a = meineAnfrage(i.schluessel);
    var karten = KP.MEINE_DATEN.map(function (c) {
      var werte = p ? mdWerte(c.k, p) : [];
      return '<section class="karte polster md-karte" id="md-' + c.k + '" aria-labelledby="md-' + c.k + '-t"><div class="md-kopf"><h2 id="md-' + c.k + '-t">' + esc(c.titel) + '</h2><span class="md-orte">' + c.ort.map(function (o) { return '<span class="md-ort">' + esc(o) + '</span>'; }).join('') + '</span></div>' +
        '<p class="unter">' + esc(c.was) + '</p>' +
        (werte.length ? '<ul class="md-werte">' + werte.map(function (w) { return '<li><span class="md-label">' + esc(w[0]) + '</span>' + mdWert(w[1]) + '</li>'; }).join('') + '</ul>' : '') +
        (c.sensibel ? '<p class="md-sensibel">' + icon('schloss') + 'Steht hier nur als Status. Den Inhalt sehen nur die Stellen unten.</p>' : '') +
        '<dl class="md-fakten"><div><dt>Wofür</dt><dd>' + esc(c.wofuer) + '</dd></div><div><dt>Wer es sieht</dt><dd>' + esc(c.wer) + '</dd></div>' +
        '<div><dt>Wie lange</dt><dd>' + esc(c.dauer) + (c.annahme ? ' <span class="md-annahme">Vorschlag, noch nicht abgestimmt</span>' : '') + '</dd></div><div><dt>Rechtsgrundlage</dt><dd>' + esc(c.grundlage) + '</dd></div></dl></section>';
    }).join('');
    var stand = a ? (a.erledigt ? '<div class="meldung ok" id="md-anfrage">' + icon('haken') + '<span>Personal hat deine Anfrage vom ' + L.de(a.datum) + ' am ' + L.de(a.erledigt) + ' beantwortet.</span></div>'
      : '<div class="meldung info" id="md-anfrage">' + icon('uhr') + '<span>Du hast am ' + L.de(a.datum) + ' Auskunft angefragt. Personal antwortet spätestens am ' + L.de(a.bis) + '.</span></div>') : '';
    var knopf = a && !a.erledigt ? '' : '<button type="button" class="btn primaer" data-akt="auskunft">' + icon('mail') + 'Auskunft anfragen</button>';
    return kopf('Meine Daten', 'Was wir über dich speichern, wo es liegt, wofür und wer es sieht. Angaben wie Steuer-ID oder Bankverbindung stehen hier nur als Status, nie im Klartext.', knopf) + stand +
      (p ? '' : '<div class="meldung info">' + icon('info') + '<span>' + esc(i.name) + ' hat im Prototyp kein Stammdatenblatt. Darum siehst du nur, welche Angaben es gibt, aber keinen Stand.</span></div>') +
      '<div class="md-raster">' + karten + '</div>' +
      '<section class="karte polster md-rechte" id="md-rechte" aria-labelledby="md-rechte-t"><h2 id="md-rechte-t">Deine Rechte</h2><p class="unter">Verantwortlich ist dein Arbeitgeber' + (p ? ', ' + esc(p.unternehmen) : '') + '. Fragen beantwortet die Personalabteilung oder die Person, die bei uns für Datenschutz zuständig ist.</p>' +
      '<ul class="md-rechte-liste">' + KP.MEINE_RECHTE.map(function (r) { return '<li><strong>' + esc(r[0]) + '</strong><span>' + esc(r[1]) + '</span><span class="md-quelle">' + esc(r[2]) + '</span></li>'; }).join('') + '</ul>' +
      (knopf ? '<p class="md-auskunft">' + knopf + '<span>Personal schickt dir innerhalb eines Monats eine Kopie aller Angaben über dich.</span></p>' : '') + '</section>';
  }
  /* Die Datenschutzinformation für eine neue Person, in einfacher Sprache. */
  function dsInfoHtml(p) {
    return '<h3>So gehen wir mit deinen Daten um</h3><p>Hallo ' + esc(p.vorname) + ', bevor du uns Angaben für deinen Start gibst, sagen wir dir, was wir speichern, wofür, wer es sieht und wie lange. Verantwortlich ist ' + esc(p.unternehmen) + '.</p>' +
      KP.MEINE_DATEN.map(function (c) { return '<h4>' + esc(c.titel) + '</h4><p>' + esc(c.was) + '. ' + esc(c.wofuer) + '</p><p><b>Wer es sieht:</b> ' + esc(c.wer) + ' <b>Wie lange:</b> ' + esc(c.dauer) + '</p><p class="ds-grund">Rechtsgrundlage: ' + esc(c.grundlage) + '</p>'; }).join('') +
      '<h4>Deine Rechte</h4><ul>' + KP.MEINE_RECHTE.map(function (r) { return '<li><b>' + esc(r[0]) + ':</b> ' + esc(r[1]) + ' (' + esc(r[2]) + ')</li>'; }).join('') + '</ul>' +
      '<p>Was über dich gespeichert ist, siehst du nach deinem Start jederzeit in Kontor unter „Meine Daten“. Fragen beantwortet die Personalabteilung.</p>';
  }
  /* Offene Anfragen nach Art. 15 DSGVO. Personal sieht sie oben auf der Übersicht. */
  function auskunftHinweis() {
    var offen = (d.anfragen || []).filter(function (a) { return !a.erledigt; });
    return offen.map(function (a) {
      return '<div class="meldung info auskunft-hinweis" data-key="ak' + a.id + '">' + icon('schloss') + '<span>' + esc(a.name) + ' möchte Auskunft über die eigenen Daten (Art. 15 DSGVO). Antwort bis ' + L.de(a.bis) + '.</span>' +
        '<button type="button" class="btn sekundaer klein" data-akt="auskunftErledigt" data-id="' + a.id + '">Als beantwortet markieren</button></div>';
    }).join('');
  }

  /* ---------- Seite: Stammdatenblatt ---------- */
  function sPerson() {
    var p = L.person(d, route.id);
    if (p && L.verborgen(d, p, 'Eintritt')) p = null;
    if (!p) return kopf('Diese Person gibt es hier nicht', 'Vielleicht ist der Link alt.') + '<div class="karte">' + leer('personen', 'In der Liste findest du alle Personen.', '<a class="btn primaer" href="#/personen">Zu den Personen</a>') + '</div>';
    if (!L.darfPerson(d, p)) return sGesperrt('Diese Person gehört zu einem anderen Team');
    var st = L.status(d, p), name = p.vorname + ' ' + p.nachname;
    var geraete = d.geraete.filter(function (g) { return g.pid === p.id; });
    var lager = d.geraete.filter(function (g) { return !g.pid && g.status === 'Frei'; });
    var vorg = d.vorgaenge.filter(function (v) { return v.pid === p.id && L.darfSehen(d, v, p); });
    var wechsel = vorg.filter(function (v) { return v.art === 'Wechsel' && L.stand(d, v).offen > 0 && !v.d.angewendet; })[0];
    var probeEnde = p.probezeit ? L.probezeitEnde(p.eintritt, p.probezeit) : '';
    var gruppen = L.zugehoerigkeit(p), liz = L.lizenzen(p.typ);
    var knoepfe = '';
    if (!istPersonal()) knoepfe = '';
    else if (st.k === 'aktiv') knoepfe = '<a class="btn sekundaer" href="#/wechsel?person=' + p.id + '">' + icon('wechsel') + 'Wechsel melden</a><a class="btn sekundaer" href="#/austritt?person=' + p.id + '">' + icon('austritt') + 'Austritt melden</a>';
    else if (st.k === 'wechselt') knoepfe = '<a class="btn sekundaer" href="#/austritt?person=' + p.id + '">' + icon('austritt') + 'Austritt melden</a>';
    return (darfSeite('personen') ? '<a class="zurueck" href="#/personen">' + icon('zurueck') + 'Alle Personen</a>' : '') +
      '<section class="held"><div class="held-links">' + avatar(p, true) + '<div><div class="held-zeile"><h1>' + esc(name) + '</h1>' + pille(st.t, st.k) + personGeheim(p) + '</div>' +
        '<p class="unter">' + esc(p.position + ' · ' + p.team + ' · ' + p.unternehmen) + '</p><p class="mono-zeile">' + icon('mail') + '<span>' + mailHtml(L.adresse(p)) + '</span></p></div></div>' +
        (knoepfe ? '<div class="held-knoepfe rechts">' + knoepfe + '</div>' : '') + '</section>' +
      (wechsel ? '<div class="meldung info">' + icon('wechsel') + '<span>Wechsel zum ' + L.de(wechsel.datum) + ' ist gemeldet: ' + esc((wechsel.d.aenderungen || []).map(function (a) { return a[0] + ' ' + a[1] + ' → ' + a[2]; }).join(', ')) + '. Die Angaben unten ändern sich, sobald die IT den Wechsel eingetragen hat. <a href="#/vorgang/' + wechsel.id + '">Zum Vorgang</a></span></div>' : '') +
      (rolle().rolle === 'Mitarbeitende' ? oeffentlichKarte() : '') +
      '<div class="raster blatt">' + fbKarte(p) +
        '<section class="karte polster"><h2>Stammdaten</h2>' + dl([['Vorname', p.vorname], ['Nachname', p.nachname], ['E-Mail und Anmeldung', L.adresse(p)], ['Beschäftigungsart', artText(p) + ' (Kontor-Typ ' + p.typ + ')'], zeigtAngabe('mobil') ? ['Mobilnummer', p.mobil || 'nicht angegeben'] : null, zeigtAngabe('privatMail') ? ['Private E-Mail', p.privatMail || ''] : null]) + (zeigtAngabe('mobil') && zeigtAngabe('privatMail') ? '' : '<p class="hinweis">Private Kontaktdaten sind für deine Rolle nicht sichtbar.</p>') + '</section>' +
        '<section class="karte polster"><h2>Vertrag und Arbeitszeit</h2>' + dl([['Eintritt', L.de(p.eintritt)], ['Befristung', p.befristetBis ? 'befristet bis ' + L.de(p.befristetBis) : 'unbefristet'], ['Austritt', L.austrittVon(d, p) ? L.de(L.austrittVon(d, p)) : ''],
          !zeigtAngabe('probezeit') ? null : ['Probezeit', probeEnde ? (L.tage(probeEnde) >= 0 ? p.probezeit + ' Monate, bis ' + L.de(probeEnde) : 'vorbei seit ' + L.de(probeEnde)) : 'keine oder schon vorbei'], ['Wochenstunden', R.zahlText(Number(p.stunden)) + ' Std.' + (R.artVon(p, vollzeit()) === 'teilzeit' ? ', ' + R.prozent(p.stunden, vollzeit()) + ' % von Vollzeit' : '')], ['Arbeitstage', R.verteilungText({ tageZahl: tageVon(p), verteilung: p.verteilung, tage: p.tage })],
          R.angestellt(R.artVon(p, vollzeit())) && zeigtAngabe('urlaub') ? ['Urlaub im Jahr', R.urlaubText(R.urlaubJahr(p.urlaub || urlaubStandard(), tageVon(p))) + ', in ' + urlaubsJahr(p) + ': ' + R.urlaubText(R.urlaubImJahr({ jahr: urlaubsJahr(p), eintritt: p.eintritt, austritt: L.austrittVon(d, p), vertrag5: p.urlaub || urlaubStandard(), tageZahl: tageVon(p), geburt: p.geburt }).tage)] : null,
          p.beruf ? ['Ausbildung', p.beruf + (p.ausbildungBis ? ', bis ' + L.de(p.ausbildungBis) : '')] : null, p.schulForm || (p.schultage && p.schultage.length) ? ['Berufsschule', schulText({ schulForm: p.schulForm || 'woche', schultage: p.schultage || [], blockWochen: p.blockWochen, blockStart: p.blockStart, schulTageZahl: (p.schultage || []).length })] : null,
          R.unter18(p.geburt, HEUTE) ? ['Jugendarbeitsschutz', 'unter 18 bis ' + L.de(L.plusTage(R.achtzehnAm(p.geburt), -1))] : null,
          ['Arbeitsplan', p.typ === 'Werkstudent' ? (p.planBis ? 'gilt bis ' + L.de(p.planBis) : 'noch keiner') : 'Standard'], ['Immatrikulation', p.typ === 'Werkstudent' ? 'Bescheinigung ' + immaText(p) : '']]) + '</section>' +
        (fbRec(p.id) ? '' : '<section class="karte polster kenjo"><h2>' + icon('schloss') + 'Bleibt in Kenjo</h2><p class="unter">Diese Daten speichert Kontor nicht. Sie bleiben dort, wo sie heute schon liegen.</p><ul class="kenjo-liste">' + LISTEN.kenjo.map(function (k) { return '<li>' + icon('schloss') + esc(k) + '</li>'; }).join('') + '</ul>' +
          '<button type="button" class="btn sekundaer klein" data-akt="kenjo">' + icon('extern') + 'Profil in Kenjo öffnen</button></section>') +
        '<section class="karte polster"><h2>Zuordnung</h2>' + dl([['Unternehmen', p.unternehmen], ['Team', p.team], ['Position', p.position || 'nicht angegeben'], ['Vorgesetzte Person', p.chef ? '<a href="#/person/' + p.chef + '">' + esc(L.name(d, p.chef)) + '</a>' : 'keine', !!p.chef], ['Land', landT(p.land)], ['Arbeitsmodell', p.modell], ['Zuständiges Büro', esc(L.bueroText(L.bueroVon(d, p))) + (p.bueroGrund ? '<span class="dl-zusatz">' + esc(p.bueroGrund) + '</span>' : '') + '<span class="dl-zusatz">Von hier kommt die Ausstattung, und hier wird abgerechnet.</span>', true]]) +
          (istPersonal() ? '<p class="hinweis">Etwas ändert sich? Dann oben „Wechsel melden“. Gruppen und Kanäle ziehen dann mit um.</p>' : '') + '</section>' +
        '<section class="karte polster" id="automatisch"><h2>Gehört automatisch zu</h2><p class="unter">Das ergibt sich aus der Zuordnung. Du musst nichts auswählen.</p>' + technik('<h3>Gruppen und Teams-Kanäle</h3>' + gruppenMarken(gruppen) +
          '<h3>Programme <small>Lizenz, vergibt die IT</small></h3>' + lizenzMarken(liz), 'Mehr erfahren: Gruppen, Kanäle und Programme') + '</section>' +
        '<section class="karte polster" id="ausstattung"><h2>Ausstattung</h2><p class="unter">Vorlage Team ' + esc(p.team) + ' · ' + (istPersonal() ? vorlageLink(p.team) + ' · ' : '') + 'zuständig: Büro ' + esc(L.bueroVon(d, p)) + '</p>' +
          (geraete.length ? '<ul class="geraete-klein">' + geraete.map(function (g) { var st = L.geraetStatus(d, g); return '<li data-key="' + g.id + '"><span class="avatar eckig" aria-hidden="true">' + icon(GERAET_ICON[g.art] || 'geraet') + '</span><span class="z-haupt"><strong>' + esc(g.art + ' ' + g.modell) + '</strong><span class="mono">' + esc(g.sn) + '</span></span>' + pille(STAND_TEXT[st] ? STAND_TEXT[st](p, g) : st, st) + '</li>'; }).join('') + '</ul>'
            : leer('geraet', esc(p.vorname) + ' hat noch kein Gerät.' + (st.k !== 'weg' && lager.length ? ' Wähle unten eins aus dem Lager.' : ''))) +
          (st.k !== 'weg' && darfSeite('geraete') ? (lager.length ? '<div class="ausgabe">' + feld({ label: 'Gerät aus dem Lager ausgeben', pfad: 'zuw', wert: ui.zuw, pflicht: true, optionen: lager.map(function (g) { return { w: g.id, t: g.art + ' ' + g.modell + ' (' + g.sn + ')' }; }), leer: 'Gerät wählen' }) +
            '<button type="button" class="btn primaer" data-akt="zuweisen" data-pid="' + p.id + '">Ausgeben</button></div>' : '<p class="hinweis">Im Lager liegt gerade kein freies Gerät.</p><a class="btn sekundaer klein" href="#/geraete">' + icon('plus') + 'Gerät eintragen</a>') : '') + '</section>' +
        '<section class="karte polster breit"><h2>Vorgänge von ' + esc(p.vorname) + '</h2>' +
          (vorg.length ? '<ul class="liste eng">' + vorg.map(function (v) { var s = L.stand(d, v); return '<li data-key="pv' + v.id + '"><a class="zeile mini-zeile" href="#/vorgang/' + v.id + '">' + pille(v.art) + '<span class="z-datum">' + L.de(v.datum) + '</span><span class="z-stand">' + balken(s) + '<span>' + s.fertig + ' von ' + s.gesamt + ' erledigt</span></span>' + icon('pfeil', 'weiter') + '</a></li>'; }).join('') + '</ul>'
            : leer('liste', d.vorgaenge.some(function (v) { return v.pid === p.id && L.geheimOffen(d, v, p) && L.stand(d, v).offen > 0; }) ? 'Zu ' + esc(p.vorname) + ' läuft ein Vorgang. Für deine Rolle steht darin kein Schritt.' : 'Zu ' + esc(p.vorname) + ' läuft kein Vorgang.', st.k === 'aktiv' && istPersonal() ? '<a class="btn sekundaer" href="#/wechsel?person=' + p.id + '">' + icon('wechsel') + 'Wechsel melden</a>' : '')) + '</section>' +
      '</div>';
  }

  /* ---------- Gemeinsames für die Formulare: Prüfregeln und Hinweise ---------- */
  var FIRMA = { test: function (m) { return String(m).toLowerCase().slice(-L.DOMAIN.length) === L.DOMAIN; } };
  var MOBIL_FEHLER = {
    zeichen: 'In der Mobilnummer sind nur Ziffern, Leerzeichen und ein Plus am Anfang möglich. Bitte nimm die anderen Zeichen heraus.',
    vorwahl: 'Bitte beginne mit 0 oder mit der Ländervorwahl, zum Beispiel 0151 2345678 oder +49 151 2345678.',
    laenge: 'Die Nummer ist zu kurz oder zu lang. Bitte prüfe sie noch einmal.'
  };
  function uebernehmen(pfad, wert, text) { return ' <button type="button" class="link-knopf" data-akt="setze" data-pfad="' + pfad + '" data-wert="' + esc(wert) + '">' + esc(text) + '</button>'; }
  function gleicherName(a, b) { return L.sauber(a).toLocaleLowerCase('de') === L.sauber(b).toLocaleLowerCase('de'); }
  function nameFehler(wert, was) {
    if (!L.sauber(wert)) return 'Bitte trage den ' + was + ' ein.';
    if (!L.nameOk(wert)) return 'Im ' + was + ' sind nur Buchstaben, Bindestrich, Apostroph und Leerzeichen möglich. Bitte nimm Ziffern und andere Zeichen heraus.';
    if (L.sauber(wert).length > 50) return 'Der ' + was + ' ist sehr lang. Bitte kürze ihn auf höchstens 50 Zeichen.';
    return '';
  }
  function nameHinweis(pfad, wert) { var v = L.nameVorschlag(wert); return v ? 'Meinst du „' + esc(v) + '“ mit großem Anfangsbuchstaben?' + uebernehmen(pfad, v, 'Übernehmen') : ''; }
  function zuLang(wert, n, was) { return String(wert || '').length > n ? was + ' ist zu lang. Bitte kürze auf höchstens ' + n + ' Zeichen.' : ''; }
  /* Fällt ein Datum auf ein Wochenende oder einen gesetzlichen Feiertag? Das Bundesland ergibt sich aus dem Büro. */
  function freiText(datum, p) {
    var reg = L.region(p), ft = L.feiertag(datum, reg), we = L.wochenende(datum);
    if (ft) return 'Das ist ein gesetzlicher Feiertag in ' + LISTEN.regionText[reg] + ' (' + ft + ').';
    return we ? 'Das ist ein ' + we + '.' : '';
  }
  function datumHinweis(datum, p, zusatz) {
    if (!L.gueltig(datum)) return { hinweis: '' };
    var f = freiText(datum, p);
    return f ? { hinweis: f + ' Wenn das so stimmt, kannst du es stehen lassen.', achtung: true } : { hinweis: L.lang(datum) + ', ' + L.relativ(datum) + '.' + (zusatz || '') };
  }
  function zuWeit(datum) { return L.gueltig(datum) && datum > L.plusMonate(HEUTE, 24); }
  var DATUM_GRENZEN = ' max="' + L.plusMonate(HEUTE, 24) + '"';
  /* Vorgesetzte, Patinnen und Vertretungen müssen da sein und dürfen nicht gerade gehen. */
  function werFehler(id, selbst) {
    if (!id) return '';
    var c = L.person(d, id);
    if (!c) return 'Diese Person gibt es hier nicht mehr. Bitte wähle neu.';
    if (c.id === selbst) return 'Das ist die Person selbst. Bitte wähle jemand anderen.';
    var k = L.status(d, c).k;
    if (k === 'geht' || k === 'weg') return c.vorname + ' ' + c.nachname + ' verlässt uns am ' + L.de(c.austritt) + '. Bitte wähle jemand anderen.';
    if (k === 'kommt') return c.vorname + ' ' + c.nachname + ' fängt erst am ' + L.de(c.eintritt) + ' an. Bitte wähle jemanden, der schon da ist.';
    return '';
  }
  function teamHinweis(id, team) { var c = L.person(d, id); return c && team && c.team !== team ? esc(c.vorname) + ' ist im Team ' + esc(c.team) + ', nicht im Team ' + esc(team) + '. Wenn das so stimmt, kannst du es stehen lassen.' : ''; }
  function modellFehler(land, modell) {
    if (!modell) return 'Bitte wähle das Arbeitsmodell.';
    if (modell !== 'Homeoffice' && !L.buerosFuer(land).length) return 'In ' + landT(land) + ' haben wir kein Büro. Bitte wähle Homeoffice.';
    return '';
  }
  function bueroFehler(land, modell, buero) {
    if (!buero) return 'Bitte wähle das zuständige Büro.';
    if (modell && modell !== 'Homeoffice' && L.buerosFuer(land).length && !L.bueroPasst(land, buero)) return 'Das Büro ' + L.bueroText(buero) + ' liegt nicht in ' + landT(land) + '. Wer vor Ort arbeitet, braucht ein Büro im selben Land.';
    return '';
  }
  function bueroGrundFehler(u, land, modell, buero, grund) {
    if (!L.bueroGrundNoetig(d, u, land, modell, buero)) return '';
    if (!String(grund || '').trim()) return 'Bitte schreib kurz, warum nicht ' + L.bueroText(L.bueroVorschlag(d, u, land, modell)) + '.';
    return zuLang(grund, 120, 'Die Begründung');
  }
  /* Auswahl „Zuständiges Büro“ mit Stammbüro-Kennzeichen und, wenn nötig, dem Feld für die Begründung. */
  function bueroFelder(pfad, wert, grund, u, land, modell, F) {
    var vorschlag = L.bueroVorschlag(d, u, land, modell), stamm = u ? L.stammbuero(d, u) : '';
    var hinweis = 'Von hier kommt die Ausstattung, und hier wird abgerechnet.' + (u ? ' Stammbüro von ' + esc(u) + ': ' + esc(L.bueroText(stamm)) + '.' : ' Wähle zuerst das Unternehmen, dann schlägt Kontor das Büro vor.');
    return feld({ label: 'Zuständiges Büro', pfad: pfad + '.buero', wert: wert, optionen: LISTEN.bueros.map(function (b) { return { w: b, t: L.bueroText(b) + (b === vorschlag ? ' (Vorschlag)' : '') }; }), pflicht: true, fehler: F.buero, breit: true, hinweis: hinweis }) +
      (L.bueroGrundNoetig(d, u, land, modell, wert) ? feld({ label: 'Warum dieses Büro?', pfad: pfad + '.bueroGrund', wert: grund, pflicht: true, fehler: F.bueroGrund, breit: true, platz: 'z. B. wohnt bei Wismar, Geräte kommen von dort', mehr: ' maxlength="120"', hinweis: 'Kontor schlägt ' + esc(L.bueroText(vorschlag)) + ' vor. Ein Satz reicht.' }) : '');
  }
  function fehlerBox(an) { return an ? '<div class="meldung err" role="alert">' + icon('warn') + '<span>Hier stimmt noch etwas nicht. Die Felder sind rot markiert, und darunter steht, was zu tun ist.</span></div>' : ''; }

  /* ---------- Seite: Neuer Eintritt ---------- */
  var ERLAUBNIS = { nein: 'nicht nötig', ja: 'nötig, wird geprüft', offen: 'noch unklar, wird geprüft' };
  var E_NAMEN = ['Person', 'Vertrag', 'Arbeitszeit', 'Zuordnung', 'Ausstattung', 'Erster Tag', 'Prüfen'];
  var E_FELDER = { 1: ['vorname', 'nachname', 'doppelt', 'privatMail', 'mobil', 'geburt'], 2: ['art', 'eintritt', 'beruf', 'dauer', 'praktikumArt', 'befristetBis', 'probezeit', 'erlaubnis'], 3: ['schulForm', 'blockWochen', 'blockStart', 'schultage', 'stunden', 'tageZahl', 'tage', 'jeTag', 'urlaub'], 4: ['unternehmen', 'team', 'position', 'chef', 'land', 'modell', 'buero', 'bueroGrund'], 5: [], 6: ['buddy', 'notiz'], 7: [] };
  function eDoppelt() {
    var e = ui.e;
    if (!L.sauber(e.vorname) || !L.sauber(e.nachname)) return null;
    return d.personen.filter(function (p) { return gleicherName(p.vorname, e.vorname) && gleicherName(p.nachname, e.nachname); })[0] || null;
  }
  /* Hinweis unter dem Geburtsdatum: Alter am ersten Tag, Jugendarbeitsschutz, bei 13 und 14 der Knopf zum Schülerpraktikum. */
  function alterHinweis(e) {
    var ap = L.altersPruefung(e.geburt, e.eintritt, e.art, HEUTE);
    if (!ap.hinweis) return '';
    return esc(ap.hinweis) + (ap.schuelerKnopf ? uebernehmen('e.art', 'schuelerpraktikum', 'Als Schülerpraktikum anlegen') : '') + (ap.stufe === 'jugend' || ap.stufe === 'kind' ? ' ' + wort('jugend', 'Was heißt das?') : '');
  }
  function eFehler() {
    var e = ui.e, mob = L.mobil(e.mobil, e.land), mail = L.sauber(e.privatMail), probeEnde = L.gueltig(e.eintritt) ? L.probezeitEnde(e.eintritt, e.probezeit) : '';
    var u18 = R.unter18(e.geburt, L.gueltig(e.eintritt) ? e.eintritt : HEUTE), jahr = L.gueltig(e.eintritt) ? Number(e.eintritt.slice(0, 4)) : Number(HEUTE.slice(0, 4));
    var ap = L.altersPruefung(e.geburt, e.eintritt, e.art, HEUTE), gr = L.stundenGrenze(e.art, ap.alter);
    var sp = R.stundenPruefung(e.art, e.stunden, { vollzeit: vollzeit(), unter18: u18, jahr: jahr, kind: ap.stufe === 'kind' });
    var vp = R.verteilungPruefung({ stunden: e.stunden, tageZahl: e.tageZahl, verteilung: e.verteilung, tage: e.tage, jeTag: e.jeTagAn ? e.jeTag : null, unter18: u18 || e.art === 'schuelerpraktikum', tagMax: gr.tag });
    var alt = R.alter(e.geburt, L.gueltig(e.eintritt) ? e.eintritt : HEUTE);
    return {
      geburt: !e.geburt ? (e.art === 'azubi' ? 'Bitte trage das Geburtsdatum ein. Für Auszubildende unter 18 gelten eigene Regeln.' : (e.art === 'schuelerpraktikum' ? 'Bitte trage das Geburtsdatum ein. Im Schülerpraktikum hängen die Regeln vom Alter ab.' : '')) : L.altersPruefung(e.geburt, e.eintritt, e.art, HEUTE).fehler,
      art: !e.art ? 'Bitte wähle die Beschäftigungsart.' : '',
      beruf: e.art === 'azubi' ? (!L.sauber(e.beruf) ? 'Bitte trage den Ausbildungsberuf ein.' : zuLang(e.beruf, 80, 'Der Beruf')) : '',
      dauer: e.art === 'azubi' && !(e.dauer >= 12 && e.dauer <= 48) ? 'Bitte wähle die Dauer der Ausbildung.' : '',
      praktikumArt: e.art === 'praktikum' && !e.praktikumArt ? 'Bitte wähle, ob das Praktikum vorgeschrieben oder freiwillig ist. Davon hängt der Mindestlohn ab.' : '',
      probezeit: e.art && !R.probezeitOk(e.art, e.probezeit) ? (e.art === 'azubi' ? 'In der Ausbildung dauert die Probezeit 1 bis 4 Monate. Bitte wähle eine davon.' : 'Bitte wähle eine Probezeit.') : '',
      tageZahl: vp.feld === 'tageZahl' ? vp.text : '',
      tage: vp.feld === 'tage' ? vp.text : schulTagFehlt(e),
      schulForm: e.art === 'azubi' && !e.schulForm ? 'Bitte wähle, wie die Berufsschule läuft. „Weiß ich noch nicht“ ist auch in Ordnung.' : '',
      blockWochen: e.art === 'azubi' && e.schulForm === 'block' && e.blockWochen !== '' && e.blockWochen !== null && !(e.blockWochen >= 1 && e.blockWochen <= 12 && e.blockWochen === Math.round(e.blockWochen)) ? 'Bitte trage 1 bis 12 ganze Wochen ein oder lass das Feld leer.' : '',
      blockStart: e.art === 'azubi' && e.schulForm === 'block' && e.blockStart && !L.gueltig(e.blockStart) ? 'Das Datum gibt es so nicht. Bitte prüfe Tag, Monat und Jahr.' : '',
      schultage: e.art === 'azubi' && e.schulForm === 'woche' && e.schultage.length > (e.schulTageZahl || 2) ? 'Es sind ' + e.schultage.length + ' Tage gewählt, vereinbart ' + (e.schulTageZahl === 1 ? 'ist einer' : 'sind ' + (e.schulTageZahl || 2)) + '. Bitte wähle einen ab.' : '',
      jeTag: vp.feld === 'jeTag' ? vp.text : '',
      urlaub: !R.angestellt(e.art) ? '' : (!(e.urlaub >= 1) ? 'Bitte trage die Urlaubstage aus dem Vertrag ein.' : (e.urlaub < 20 ? 'Das Gesetz verlangt bei einer 5-Tage-Woche mindestens 20 Tage. Bitte trage 20 oder mehr ein.' : (e.urlaub > 60 ? 'Mehr als 60 Tage sind ungewöhnlich. Bitte prüfe die Zahl.' : (e.urlaub * 2 !== Math.round(e.urlaub * 2) ? 'Bitte trage ganze oder halbe Tage ein.' : '')))),
      vorname: nameFehler(e.vorname, 'Vornamen'),
      nachname: nameFehler(e.nachname, 'Nachnamen'),
      doppelt: eDoppelt() && !e.doppeltOk ? 'Bitte bestätige, dass es eine andere Person ist.' : '',
      privatMail: !mail ? 'Bitte trage die private E-Mail-Adresse ein. Dorthin geht die Willkommensmail.' : (!L.mailOk(mail) ? 'Die Adresse ist noch nicht vollständig. Sie braucht ein @ und eine Endung, zum Beispiel nora@beispiel.de.' : (FIRMA.test(mail) ? 'Das ist eine Firmenadresse. Bitte trage die private Adresse ein, denn das Firmenkonto gibt es am Anfang noch nicht.' : '')),
      mobil: mob.ok ? '' : MOBIL_FEHLER[mob.grund],
      erlaubnis: R.angestellt(e.art) && !e.erlaubnis ? 'Bitte wähle eine Antwort. „Weiß ich noch nicht“ ist auch in Ordnung.' : '',
      eintritt: !L.gueltig(e.eintritt) ? 'Bitte wähle den ersten Arbeitstag.' : (L.tage(e.eintritt) < 0 ? 'Der erste Tag liegt in der Vergangenheit. Bitte wähle ein Datum ab heute.' : (zuWeit(e.eintritt) ? 'Der erste Tag liegt mehr als zwei Jahre in der Zukunft. Bitte prüfe das Jahr.' : '')),
      stunden: sp.ok ? '' : sp.text,
      befristetBis: !e.befristet || e.art === 'azubi' ? '' : (!L.gueltig(e.befristetBis) ? (e.art === 'praktikum' || e.art === 'schuelerpraktikum' ? 'Bitte wähle den letzten Tag des Praktikums.' : 'Bitte wähle, wann die Befristung endet.') : (L.gueltig(e.eintritt) && e.befristetBis <= e.eintritt ? 'Die Befristung muss nach dem ersten Tag enden. Bitte wähle ein späteres Datum.' : (probeEnde && e.befristetBis < probeEnde ? 'Die Befristung endet vor der Probezeit (' + L.de(probeEnde) + '). Bitte verlängere die Befristung oder verkürze die Probezeit.' : (e.befristetBis > L.plusMonate(HEUTE, 120) ? 'Das Ende liegt sehr weit in der Zukunft. Bitte prüfe das Jahr.' : '')))),
      unternehmen: !e.unternehmen ? 'Bitte wähle das Unternehmen.' : '',
      team: !e.team ? 'Bitte wähle das Team.' : '',
      position: zuLang(e.position, 80, 'Die Position'),
      chef: werFehler(e.chef),
      land: !e.land ? 'Bitte wähle das Land.' : '',
      modell: modellFehler(e.land, e.modell),
      buero: bueroFehler(e.land, e.modell, e.buero),
      bueroGrund: bueroGrundFehler(e.unternehmen, e.land, e.modell, e.buero, e.bueroGrund),
      software: zuLang(e.software, 300, 'Der Text'),
      buddy: werFehler(e.buddy),
      notiz: zuLang(e.notiz, 300, 'Die Notiz')
    };
  }
  /* Schultage zählen als Arbeitszeit. Bei festen Tagen muss jeder Schultag unter den Arbeitstagen sein. */
  function schulTage(e) { return e.art === 'azubi' && e.schulForm === 'woche' ? e.schultage : []; }
  function schulTagFehlt(e) {
    if (e.verteilung !== 'fest' || !e.tage.length) return '';
    var fehlt = schulTage(e).filter(function (t) { return e.tage.indexOf(t) < 0; });
    return fehlt.length ? 'Der Schultag ' + R.WOCHENTAGE.filter(function (t) { return fehlt.indexOf(t.k) >= 0; }).map(function (t) { return t.name; }).join(' und ') + ' fehlt bei den Arbeitstagen. Schultage zählen als Arbeitszeit. Bitte wähle ihn mit aus.' : '';
  }
  function schulText(e) {
    if (e.schulForm === 'block') return 'Blockunterricht' + (e.blockWochen ? ', ' + e.blockWochen + (Number(e.blockWochen) === 1 ? ' Woche' : ' Wochen') + ' am Stück' : '') + (L.gueltig(e.blockStart) ? ', erster Block ab ' + L.de(e.blockStart) : '');
    if (e.schulForm === 'woche') return 'Jede Woche' + (e.schultage.length ? ', ' + R.tageText(e.schultage) : (e.schulTageZahl ? ', ' + e.schulTageZahl + (e.schulTageZahl === 1 ? ' Tag' : ' Tage') : ''));
    if (e.schulForm === 'offen') return 'Noch offen, im Zeitplan steht eine Erinnerung';
    return '';
  }
  /* Verteilt die Wochenstunden neu, solange niemand eigene Stunden je Tag eingetragen hat. */
  function eAutoVerteilen() { var e = ui.e; if (e.verteilung === 'fest' && e.jeTagAn && !e.jeTagEigen) e.jeTag = L.verteile(e.stunden, e.tage, schulTage(e)); }
  function schulFelder(e, F) {
    return wahl({ label: 'Wie läuft die Berufsschule?', pfad: 'e.schulForm', wert: e.schulForm, pflicht: true, karten: true, fehler: F.schulForm, optionen: [{ w: 'block', t: 'Blockunterricht', text: 'Mehrere Wochen am Stück in der Schule' }, { w: 'woche', t: 'Jede Woche', text: 'Ein oder zwei feste Schultage' }, { w: 'offen', t: 'Weiß ich noch nicht', text: 'Dann erinnert dich der Zeitplan' }], hinweis: 'Das klärst du am besten zuerst. Davon hängt ab, wie die Stunden verteilt werden.' }) +
      (e.schulForm === 'block' ? feld({ label: 'Wochen je Block', pfad: 'e.blockWochen', wert: e.blockWochen || '', typ: 'number', zahl: true, fehler: F.blockWochen, platz: 'z. B. 2', mehr: ' min="1" max="12" step="1" inputmode="numeric"', hinweis: F.blockWochen ? '' : 'In Wismar sind es oft rund 2 Wochen am Stück. Es reicht zu wissen, dass es Block ist.' }) +
        feld({ label: 'Beginn des ersten Blocks', pfad: 'e.blockStart', wert: e.blockStart, typ: 'date', fehler: F.blockStart, mehr: L.gueltig(e.eintritt) ? ' min="' + e.eintritt + '"' : '' }) : '') +
      (e.schulForm === 'woche' ? wahl({ label: 'Wie viele Schultage pro Woche?', pfad: 'e.schulTageZahl', wert: e.schulTageZahl, zahl: true, optionen: [{ w: 1, t: '1 Tag' }, { w: 2, t: '2 Tage' }] }) +
        tageWahl({ label: 'An welchen Tagen?', pfad: 'e.schultage', wert: e.schultage, fehler: F.schultage, hinweis: F.schultage ? '' : 'Schultage zählen als Arbeitszeit. Ein langer Schultag zählt wie ein durchschnittlicher Arbeitstag.' }) : '') +
      (e.schulForm === 'offen' ? '<div class="feld breit"><div class="meldung info">' + icon('info') + '<span>In Ordnung. Im Zeitplan steht dann eine Erinnerung für dich, das mit der Schule zu klären.</span></div></div>' : '');
  }
  function eStufeOk(n) { var f = eFehler(); return E_FELDER[n].every(function (k) { return !f[k]; }); }
  /* Räumt Eingaben auf: Leerzeichen am Rand weg, Mobilnummer mit Ländervorwahl. */
  function eSauber() {
    var e = ui.e, mob = L.mobil(e.mobil, e.land);
    e.vorname = L.sauber(e.vorname); e.nachname = L.sauber(e.nachname); e.privatMail = L.sauber(e.privatMail); e.position = L.sauber(e.position);
    if (mob.ok) e.mobil = mob.wert;
  }
  function ePerson() { var e = ui.e; return { id: -1, vorname: e.vorname, nachname: e.nachname, art: e.art, geburt: e.geburt, praktikumArt: e.praktikumArt, tageZahl: e.tageZahl, befristetBis: e.befristet ? e.befristetBis : '', typ: e.typ, unternehmen: e.unternehmen, team: e.team, position: e.position, chef: e.chef, land: e.land, modell: e.modell, buero: e.buero, eintritt: e.eintritt, probezeit: e.probezeit, stunden: e.stunden }; }
  function ePlan() {
    var e = ui.e;
    if (!L.gueltig(e.eintritt)) return [];
    return L.aufgaben(d, { id: -1, art: 'Eintritt', pid: -1, datum: e.eintritt, d: { geraet: e.geraet, buddy: e.buddy, erlaubnis: e.erlaubnis || 'nein' }, done: {}, verlauf: [[HEUTE, '', '']] }, ePerson());
  }
  function planHinweis(plan) {
    var vorbei = plan.filter(function (t) { return t.faellig < HEUTE; }).length;
    return vorbei ? '<div class="meldung info">' + icon('info') + '<span>' + (vorbei === 1 ? '1 Schritt wäre' : vorbei + ' Schritte wären') + ' schon fällig, weil der Termin so nah ist. Nach dem Anlegen ' + (vorbei === 1 ? 'steht er' : 'stehen sie') + ' als überfällig ganz oben auf der Übersicht.</span></div>' : '';
  }
  function formFuss(art, fertigText) {
    var f = ui[art], von = FORM[art].namen.length, step = f.step || 1, letzter = step === von, fehlt = letzter ? fehlListe(art).length : 0, dirty = angefangen(f, F_LEER[art]);
    return '<div class="form-fuss"><button type="button" class="btn sekundaer" data-akt="' + art + 'Zurueck">' + (step === 1 ? 'Abbrechen' : icon('zurueck') + 'Zurück') + '</button>' +
      (dirty ? '<button type="button" class="btn still" data-akt="spaeter" data-art="' + art + '">' + icon('uhr') + 'Später weitermachen</button>' : '') +
      '<span class="form-stand">' + (dirty && (art === 's' ? ui.sZeit : EN.zeit[art]) ? '<span class="gespeichert">' + icon('haken') + 'Gespeichert um ' + (art === 's' ? ui.sZeit : EN.zeit[art]) + '</span>' : (von > 1 ? 'Schritt ' + step + ' von ' + von : '')) + '</span>' +
      '<button type="submit" class="btn primaer' + (fehlt ? ' gesperrt' : '') + '"' + (fehlt ? ' aria-disabled="true"' : '') + '>' + (letzter ? icon(fehlt ? 'schloss' : 'haken') + fertigText : (ui.vonPruefen && ui.vonPruefen.art === art ? icon('zurueck') + 'Zurück zu Prüfen' : 'Weiter' + icon('pfeil'))) + '</button></div>';
  }
  /* Die Ausstattung kommt fest aus der Vorlage des Teams. Ändert sich das Team, zieht Kontor die Vorlage neu. */
  function eAusstattung() {
    var e = ui.e; if (!e.team) return null;
    var v = L.vorlage(d, e.team); e.geraet = v.geraet; e.zubehoer = {}; (v.zubehoer || []).forEach(function (z) { e.zubehoer[z] = true; }); e.software = v.software || ''; return v;
  }
  function eAbgleich() { var e = ui.e, v = e.team ? L.vorlage(d, e.team) : null; return v && e.buero ? L.abgleich(d, L.teileVon(v), e.buero) : null; }
  function teileHtml(teile, vorhanden, mitStand) {
    var rest = (vorhanden || []).slice();
    return '<ul class="ak-teile">' + teile.map(function (t) {
      var i = rest.indexOf(t), da = i >= 0; if (da) rest.splice(i, 1);
      return '<li><span class="ak-ic" aria-hidden="true">' + icon(GERAET_ICON[L.teilArt(t)] || 'geraet') + '</span><span class="ak-name">' + esc(t) + '</span>' + (mitStand ? pille(da ? 'vorhanden' : 'wird bestellt', da ? 'vorhanden' : 'bestellen') : '') + '</li>';
    }).join('') + '</ul>';
  }
  function vorlageLink(team) { return '<a href="#/checklisten?tab=Ausstattung&team=' + encodeURIComponent(team) + '">Vorlage ansehen</a>'; }
  function sEintritt() {
    eAusstattung();
    var e = ui.e, F = zeigeFehler('e', eFehler());
    var intern = personOptionen(istIntern), plan = ePlan(), ep = ePerson(), doppelt = eDoppelt(), fa = L.freieAdresse(d, e.vorname, e.nachname);
    var probeEnde = L.gueltig(e.eintritt) && e.probezeit ? L.de(L.probezeitEnde(e.eintritt, e.probezeit)) : '';
    var mob = L.mobil(e.mobil, e.land), bueros = L.buerosFuer(e.land), inhalt = '';
    if (e.step === 1) {
      inhalt = '<h2 id="stufe-titel" tabindex="-1">Wer kommt?</h2><p class="unter">Nur das Nötigste. Anschrift, Steuer- und Bankdaten trägt die Person später selbst im Fragebogen ein.</p><div class="felder">' +
        feld({ label: 'Vorname', pfad: 'e.vorname', wert: e.vorname, pflicht: true, fehler: F.vorname, platz: 'z. B. Nora', hinweis: F.vorname ? '' : nameHinweis('e.vorname', e.vorname), mehr: ' autocomplete="off" maxlength="60"' }) +
        feld({ label: 'Nachname', pfad: 'e.nachname', wert: e.nachname, pflicht: true, fehler: F.nachname, platz: 'z. B. Lindqvist', hinweis: F.nachname ? '' : nameHinweis('e.nachname', e.nachname), mehr: ' autocomplete="off" maxlength="60"' }) +
        (doppelt ? '<div class="feld breit doppelt' + (F.doppelt ? ' hat-fehler' : '') + '"><div class="meldung warn">' + icon('warn') + '<span><strong>' + esc(doppelt.vorname + ' ' + doppelt.nachname) + ' gibt es schon.</strong> ' + esc(doppelt.position + ', Team ' + doppelt.team) + ', ' + esc(L.status(d, doppelt).t.toLowerCase()) + '. <a href="#/person/' + doppelt.id + '">Stammdatenblatt ansehen</a></span></div>' +
          '<div class="wahl"><button type="button" class="wahl-knopf' + (e.doppeltOk ? ' an' : '') + '" aria-pressed="' + !!e.doppeltOk + '" data-akt="umschalten" data-pfad="e.doppeltOk"><span class="wahl-titel">' + icon(e.doppeltOk ? 'haken' : 'plus') + 'Das ist eine andere Person mit demselben Namen</span></button></div>' +
          (F.doppelt ? '<p class="fehler">' + icon('warn') + esc(F.doppelt) + '</p>' : '') + '</div>' : '') +
        feld({ label: 'Private E-Mail-Adresse', pfad: 'e.privatMail', wert: e.privatMail, typ: 'email', pflicht: true, fehler: F.privatMail, platz: 'z. B. nora@beispiel.de', wofuer: 'Das Firmenkonto gibt es erst kurz vor dem Start. Bis dahin erreichen wir die Person nur privat. Dorthin geht auch die Willkommensmail.', mehr: ' autocomplete="off" maxlength="254" inputmode="email"' }) +
        feld({ label: 'Mobilnummer', pfad: 'e.mobil', wert: e.mobil, typ: 'tel', fehler: F.mobil, platz: 'z. B. 0151 2345678', hinweis: !F.mobil && mob.ok && mob.wert && mob.wert !== L.sauber(e.mobil) ? 'Wir speichern sie mit Ländervorwahl: ' + esc(mob.wert) : '', wofuer: 'Für die sichere Anmeldung am ersten Tag. Die Bestätigung dafür kommt aufs Handy.', mehr: ' autocomplete="off" maxlength="24" inputmode="tel"' }) +
        feld({ label: 'Geburtsdatum', pfad: 'e.geburt', wert: e.geburt, typ: 'date', pflicht: e.art === 'azubi' || e.art === 'schuelerpraktikum', fehler: F.geburt, mehr: ' max="' + HEUTE + '" min="1940-01-01"', hinweis: F.geburt ? '' : alterHinweis(e), achtung: true, wofuer: 'Wichtig bei Auszubildenden und allen, die unter 18 sein könnten. Dann gelten kürzere Arbeitszeiten und mehr Urlaub, und vor dem Start ist eine ärztliche Untersuchung nötig. Sonst kannst du das Feld leer lassen, die Person trägt es im Fragebogen ein.' }) + '</div>';
    } else if (e.step === 2) {
      var dh = F.eintritt ? { hinweis: '' } : datumHinweis(e.eintritt, ep), ar = R.art(e.art), u18 = R.unter18(e.geburt, L.gueltig(e.eintritt) ? e.eintritt : HEUTE);
      var ausbEnde = e.art === 'azubi' ? R.ausbildungsEnde(e.eintritt, e.dauer) : '', pm = e.art === 'praktikum' && e.praktikumArt ? R.praktikumMindestlohn(e.praktikumArt, e.eintritt, e.befristetBis) : null;
      inhalt = '<h2 id="stufe-titel" tabindex="-1">Vertrag</h2><p class="unter">Aus diesen Angaben rechnet Kontor alle Termine im Zeitplan aus.</p><div class="felder">' +
        wahl({ label: 'Beschäftigungsart', pfad: 'e.art', wert: e.art, pflicht: true, karten: true, fehler: F.art, optionen: R.ARTEN.map(function (a) { return { w: a.k, t: a.name, text: a.text }; }), hinweis: (ar ? 'In Kontor läuft das als Typ „' + ar.typ + '“. Danach richten sich Lizenzen und Gruppen. ' : '') + wort('art', 'Was ist der Unterschied?') }) +
        feld({ label: 'Erster Arbeitstag', pfad: 'e.eintritt', wert: e.eintritt, typ: 'date', pflicht: true, fehler: F.eintritt, breit: e.art !== 'azubi', mehr: ' min="' + HEUTE + '"' + DATUM_GRENZEN, achtung: dh.achtung, hinweis: dh.hinweis }) +
        (e.art === 'azubi' ? feld({ label: 'Ausbildungsberuf', pfad: 'e.beruf', wert: e.beruf, pflicht: true, fehler: F.beruf, platz: 'z. B. Fachinformatiker/in Anwendungsentwicklung', mehr: ' maxlength="80"' }) +
          wahl({ label: 'Dauer der Ausbildung', pfad: 'e.dauer', wert: e.dauer, pflicht: true, fehler: F.dauer, optionen: [{ w: 24, t: '2 Jahre' }, { w: 30, t: '2,5 Jahre' }, { w: 36, t: '3 Jahre' }, { w: 42, t: '3,5 Jahre' }], hinweis: (ausbEnde ? 'Die Ausbildung endet laut Vertrag am ' + L.de(ausbEnde) + '. ' : '') + (L.gueltig(e.eintritt) ? 'Mindestvergütung im ersten Jahr bei Beginn ' + e.eintritt.slice(0, 4) + ': ' + R.mindestverguetung(e.eintritt.slice(0, 4), 1) + ' Euro im Monat.' : '') }) : '') +
        (e.art === 'praktikum' ? wahl({ label: 'Art des Praktikums', pfad: 'e.praktikumArt', wert: e.praktikumArt, pflicht: true, karten: true, fehler: F.praktikumArt, optionen: [{ w: 'pflicht', t: 'Pflichtpraktikum', text: 'Von der Hochschule oder Schule vorgeschrieben' }, { w: 'freiwillig', t: 'Freiwilliges Praktikum', text: 'Zur Orientierung oder neben dem Studium' }], hinweis: pm ? esc(pm.text) : '' }) : '') +
        (e.art === 'azubi' || e.art === 'praktikum' || e.art === 'schuelerpraktikum' ? '' : wahl({ label: 'Befristung', pfad: 'e.befristet', wert: e.befristet, optionen: [{ w: false, t: 'Unbefristet' }, { w: true, t: 'Befristet' }] })) +
        (e.befristet && e.art !== 'azubi' ? feld({ label: e.art === 'praktikum' || e.art === 'schuelerpraktikum' ? 'Letzter Tag des Praktikums' : 'Befristet bis', pfad: 'e.befristetBis', wert: e.befristetBis, typ: 'date', pflicht: true, fehler: F.befristetBis, breit: true, mehr: L.gueltig(e.eintritt) ? ' min="' + L.plusTage(e.eintritt, 1) + '"' : '', hinweis: !F.befristetBis && L.gueltig(e.befristetBis) ? 'Letzter Tag des Vertrags: ' + L.lang(e.befristetBis) + '.' : '' }) : '') +
        (!e.art || e.art === 'freelancer' || e.art === 'eor' || e.art === 'schuelerpraktikum' ? '' : wahl({ label: 'Probezeit', pfad: 'e.probezeit', wert: e.probezeit, fehler: F.probezeit, optionen: R.probezeitWahl(e.art).map(function (m) { return { w: m, t: m ? m + (m === 1 ? ' Monat' : ' Monate') : 'Keine' }; }), hinweis: (probeEnde ? 'Die Probezeit endet am ' + probeEnde + '. Drei Wochen vorher steht die Entscheidung in deinen Aufgaben.' : (e.art === 'azubi' ? 'In der Ausbildung sind 1 bis 4 Monate vorgeschrieben.' : 'Länger als 6 Monate geht nicht.')) + ' ' + wort('probezeit', 'Was bedeutet das?') })) +
        (R.angestellt(e.art) ? wahl({ label: 'Braucht die Person eine Arbeitserlaubnis?', pfad: 'e.erlaubnis', wert: e.erlaubnis, pflicht: true, fehler: F.erlaubnis, optionen: [{ w: 'nein', t: 'Nein' }, { w: 'ja', t: 'Ja' }, { w: 'offen', t: 'Weiß ich noch nicht' }], hinweis: 'Bei „Ja“ oder „Weiß ich noch nicht“ kommt ein Schritt zum Prüfen in den Zeitplan.' }) : '') +
        '<div class="feld breit geheim-schalter-feld">' + schalterZeile('e.vertraulich', e.vertraulich, 'Vertraulich bis zur Unterschrift', 'Zum Beispiel bei Führungspositionen. Dann sehen den Eintritt nur Personal und Geschäftsführung. Die anderen bekommen ihre Schritte, sobald du ihn als bekannt markierst.') + '</div>' +
        '</div>' + (e.art === 'werkstudent' ? '<div class="meldung info">' + icon('uhr') + '<span>Der erste Arbeitsplan gilt ' + (L.gueltig(e.eintritt) ? 'bis ' + L.de(L.planEnde(e.eintritt)) : 'drei Monate ab dem Start') + '. 14 Tage vor dem Ende erinnert dich die Übersicht an den nächsten. Die Immatrikulationsbescheinigung brauchen wir zu jedem Semester.</span></div>' : '') +
        (e.art === 'minijob' ? '<div class="meldung info">' + icon('info') + '<span>' + esc(R.stundenHinweis('minijob', e.stunden, { jahr: L.gueltig(e.eintritt) ? Number(e.eintritt.slice(0, 4)) : 2026 })) + ' Die Anmeldung läuft über die Minijob-Zentrale.</span></div>' : '') +
        (e.art === 'schuelerpraktikum' ? '<div class="felder">' + feld({ label: 'Schule', pfad: 'e.schule', wert: e.schule, platz: 'z. B. Regionale Schule am Hafen', mehr: ' maxlength="100"' }) + feld({ label: 'Ansprechperson der Schule', pfad: 'e.schulKontakt', wert: e.schulKontakt, platz: 'Name und Telefon', mehr: ' maxlength="100"' }) + '</div>' +
          '<div class="meldung info">' + icon('info') + '<span><strong>Schülerpraktikum.</strong> Kein Arbeitsvertrag, kein Lohn vorgeschrieben, keine Anmeldung zur Sozialversicherung. Versichert ist die Person über die Schule. Die Eltern müssen einverstanden sein. Höchstens 7 Std. am Tag und 35 in der Woche, nur leichte Aufgaben. ' + wort('schueler', 'Was heißt das?') + '</span></div>' : '') +
        (u18 && e.art !== 'schuelerpraktikum' ? '<div class="meldung warn">' + icon('warn') + '<span><strong>Unter 18 am ersten Tag.</strong> Es gilt der Jugendarbeitsschutz: höchstens 8 Std. am Tag und 40 in der Woche, an 5 Tagen, zwischen 6 und 20 Uhr. Vor dem Start brauchen wir die Bescheinigung über die ärztliche Erstuntersuchung. Die Schritte dazu stehen im Zeitplan.</span></div>' : '');
    } else if (e.step === 3) {
      var u18b = R.unter18(e.geburt, L.gueltig(e.eintritt) ? e.eintritt : HEUTE), mitUrlaub = R.angestellt(e.art), vz = vollzeit();
      var jahrE = L.gueltig(e.eintritt) ? Number(e.eintritt.slice(0, 4)) : Number(HEUTE.slice(0, 4));
      var uJ = mitUrlaub && e.urlaub >= 1 && e.tageZahl >= 1 ? R.urlaubImJahr({ jahr: jahrE + 1, eintritt: L.gueltig(e.eintritt) ? e.eintritt : HEUTE, vertrag5: e.urlaub, tageZahl: e.tageZahl, geburt: e.geburt }) : null;
      var uE = uJ && L.gueltig(e.eintritt) ? R.urlaubImJahr({ jahr: jahrE, eintritt: e.eintritt, austritt: e.befristet && L.gueltig(e.befristetBis) ? e.befristetBis : '', vertrag5: e.urlaub, tageZahl: e.tageZahl, geburt: e.geburt }) : null;
      var vp3 = R.verteilungPruefung({ stunden: e.stunden, tageZahl: e.tageZahl, verteilung: 'frei', unter18: u18b });
      inhalt = '<h2 id="stufe-titel" tabindex="-1">Arbeitszeit</h2><p class="unter">Stunden, Arbeitstage und Urlaub. Den Urlaubsanspruch rechnet Kontor gleich mit aus.</p><div class="felder">' +
        (e.art === 'azubi' ? schulFelder(e, F) : '') +
        feld({ label: 'Wochenstunden', pfad: 'e.stunden', wert: e.stunden || '', typ: 'number', zahl: true, pflicht: true, fehler: F.stunden, platz: 'z. B. ' + R.standardStunden(e.art, vz), mehr: ' min="1" max="48" step="0.5" inputmode="decimal"',
          schnell: e.art ? schnell('e.stunden', R.stundenVorschlaege(e.art, vz), e.stunden, 'Std.', 'Wochenstunden schnell wählen') : '', hinweis: F.stunden ? '' : esc(e.art ? R.stundenHinweis(e.art, e.stunden, { vollzeit: vz, jahr: jahrE }) : 'Wähle zuerst im Schritt „Vertrag“ die Beschäftigungsart. Dann schlägt Kontor passende Stunden vor.') }) +
        feld({ label: 'Arbeitstage pro Woche', pfad: 'e.tageZahl', wert: e.tageZahl || '', typ: 'number', zahl: true, pflicht: true, fehler: F.tageZahl, mehr: ' min="1" max="6" step="1" inputmode="numeric"', schnell: schnell('e.tageZahl', u18b ? [1, 2, 3, 4, 5] : [1, 2, 3, 4, 5, 6], e.tageZahl, '', 'Arbeitstage schnell wählen'),
          hinweis: F.tageZahl ? '' : (e.stunden > 0 && e.tageZahl > 0 ? 'Im Schnitt ' + R.zahlText(e.stunden / e.tageZahl) + ' Std. am Tag.' + (vp3.achtStunden ? ' Über 8 Std. am Tag geht nur, wenn es sich über das halbe Jahr ausgleicht.' : '') : ''), achtung: !!vp3.achtStunden }) +
        wahl({ label: 'Wie sind die Tage verteilt?', pfad: 'e.verteilung', wert: e.verteilung, karten: true, optionen: [{ w: 'fest', t: 'Feste Tage', text: 'Immer dieselben Wochentage' }, { w: 'frei', t: 'Frei verteilt', text: 'Die Tage wechseln, die Zahl bleibt' }] }) +
        (e.verteilung === 'fest' ? tageWahl({ label: 'An welchen Tagen?', pfad: 'e.tage', wert: e.tage, pflicht: true, fehler: F.tage, hinweis: F.tage ? '' : (e.tage.length ? esc(R.verteilungText(e)) + '.' : '') }) +
          '<div class="feld breit"><div class="wahl"><button type="button" class="wahl-knopf' + (e.jeTagAn ? ' an' : '') + '" aria-pressed="' + !!e.jeTagAn + '" data-akt="umschalten" data-pfad="e.jeTagAn"><span class="wahl-titel">' + icon(e.jeTagAn ? 'haken' : 'plus') + 'Stunden je Tag festlegen</span></button></div></div>' +
          (e.jeTagAn ? '<div class="feld breit jetag' + (F.jeTag ? ' hat-fehler' : '') + '"><div class="jetag-reihe">' + R.WOCHENTAGE.filter(function (t) { return e.tage.indexOf(t.k) >= 0; }).map(function (t) { return '<label class="jetag-feld"><span>' + t.name + (schulTage(e).indexOf(t.k) >= 0 ? ' <small>Schule</small>' : '') + '</span><input type="number" data-feld="e.jeTag.' + t.k + '" data-typ="zahl" value="' + esc(e.jeTag[t.k] || '') + '" min="0.5" max="10" step="0.5" inputmode="decimal" placeholder="Std."' + (F.jeTag ? ' aria-invalid="true"' : '') + '></label>'; }).join('') + '</div>' +
            (F.jeTag ? '<p class="fehler">' + icon('warn') + '<span>' + esc(F.jeTag) + '</span></p>' : (e.jeTagEigen && e.stunden > 0 && Math.abs(L.summeJeTag(e.jeTag, e.tage) - e.stunden) > 0.001 ? '<p class="hinweis achtung">Die Tage ergeben zusammen ' + R.zahlText(L.summeJeTag(e.jeTag, e.tage)) + ' Std., vereinbart sind ' + R.zahlText(e.stunden) + ' Std.</p>' : '<p class="hinweis">Zusammen müssen die Tage ' + R.zahlText(e.stunden) + ' Std. ergeben.' + (e.jeTagEigen ? '' : ' Solange du nichts selbst einträgst, verteilt Kontor die Stunden gleichmäßig.') + '</p>')) +
            '<button type="button" class="btn sekundaer klein" data-akt="verteilen">' + icon('reset') + 'Gleichmäßig verteilen</button></div>' : '') : '') +
        (mitUrlaub ? feld({ label: 'Urlaubstage im Jahr bei einer 5-Tage-Woche', pfad: 'e.urlaub', wert: e.urlaub || '', typ: 'number', zahl: true, pflicht: true, fehler: F.urlaub, breit: true, mehr: ' min="20" max="60" step="0.5" inputmode="decimal"', schnell: schnell('e.urlaub', [24, 25, 28, 30], e.urlaub, 'Tage', 'Urlaubstage schnell wählen'), hinweis: F.urlaub ? '' : 'So steht es im Vertrag. Kontor rechnet auf die Arbeitstage um. ' + wort('urlaub', 'Wie wird gerechnet?') }) : '') +
        '</div>' + (uJ && !F.urlaub && !F.tageZahl ? '<div class="rechnung" id="urlaub-rechnung"><div class="rechnung-zahl"><strong>' + R.zahlText(uJ.jahresurlaub) + '</strong><span>Urlaubstage im vollen Jahr</span></div><div class="rechnung-text"><p>' +
          (e.tageZahl === 5 ? 'Bei 5 Arbeitstagen gilt der Vertrag unverändert.' : R.zahlText(e.urlaub) + ' Tage bei 5 Tagen, umgerechnet auf ' + e.tageZahl + (e.tageZahl === 1 ? ' Arbeitstag' : ' Arbeitstage') + ' pro Woche.') + ' Gesetzliches Minimum: ' + R.zahlText(uJ.minimum) + ' Tage.' + (u18b ? ' Für unter 18-Jährige liegt es höher.' : '') + '</p>' +
          (uE ? '<p><strong>Im Eintrittsjahr ' + jahrE + ': ' + R.urlaubText(uE.tage) + '.</strong> ' + esc(R.URLAUB_REGEL[uE.regel]) + (uE.monate ? ' Es sind ' + uE.monate + (uE.monate === 1 ? ' voller Monat.' : ' volle Monate.') : '') + '</p>' : '<p>Trag im Schritt „Vertrag“ den ersten Arbeitstag ein, dann rechnet Kontor auch das Eintrittsjahr aus.</p>') + '</div></div>' : '') +
        (!mitUrlaub && e.art ? '<div class="meldung info">' + icon('info') + '<span>' + (e.art === 'freelancer' ? 'Freelancer haben keinen Urlaubsanspruch bei uns. Stunden und Tage sind nur ein Richtwert für die Planung.' : 'Urlaub und Arbeitszeit regelt der Dienstleister im Ausland. Die Angaben hier dienen der Planung im Team.') + '</span></div>' : '');
    } else if (e.step === 4) {
      inhalt = '<h2 id="stufe-titel" tabindex="-1">Zuordnung</h2><p class="unter">' + (technikZu() ? 'Wohin gehört die Person? Daraus ergibt sich alles Weitere, auch die Ausstattung.' : 'Wohin gehört die Person? Daraus ergibt sich, in welchen Teams-Kanälen und Mail-Verteilern sie landet. Rechts siehst du es sofort.') + '</p><div class="felder">' +
        feld({ label: 'Unternehmen', pfad: 'e.unternehmen', wert: e.unternehmen, optionen: meineFirmen(), pflicht: true, fehler: F.unternehmen, hinweis: rolle().unternehmen ? 'Als Admin legst du nur für ' + esc(rolle().unternehmen) + ' an.' : '' }) +
        feld({ label: 'Team', pfad: 'e.team', wert: e.team, optionen: LISTEN.teams, pflicht: true, fehler: F.team }) +
        feld({ label: 'Position', pfad: 'e.position', wert: e.position, fehler: F.position, platz: 'z. B. Account Executive', mehr: ' maxlength="80"' }) +
        feld({ label: 'Vorgesetzte Person', pfad: 'e.chef', wert: e.chef, zahl: true, optionen: chefOptionen(e.chef), leer: 'Noch offen', fehler: F.chef, hinweis: F.chef ? '' : teamHinweis(e.chef, e.team), achtung: true, wofuer: 'Sie begrüßt die Person am ersten Tag und steht so im Zeitplan.' }) +
        feld({ label: 'Land', pfad: 'e.land', wert: e.land, optionen: LISTEN.laender.map(function (l) { return { w: l, t: landT(l) }; }), pflicht: true, fehler: F.land, leer: false, hinweis: 'Das Land, in dem die Person arbeitet.' }) +
        wahl({ label: 'Arbeitsmodell', pfad: 'e.modell', wert: e.modell, pflicht: true, karten: true, fehler: F.modell, optionen: LISTEN.modelle.map(function (m) { return { w: m, t: m, text: LISTEN.modellText[m] }; }), hinweis: !F.modell && !bueros.length ? 'In ' + esc(landT(e.land)) + ' haben wir kein Büro, deshalb geht hier nur Homeoffice.' : '' }) +
        bueroFelder('e', e.buero, e.bueroGrund, e.unternehmen, e.land, e.modell, F) +
        '</div>' + (e.modell === 'Homeoffice' && e.buero ? '<div class="meldung info">' + icon('info') + '<span>Im Homeoffice schicken wir das Gerät nach Hause. Zuständig bleibt das Büro ' + esc(L.bueroText(e.buero)) + '.</span></div>' : '');
    } else if (e.step === 5) {
      var vo = e.team ? L.vorlage(d, e.team) : null, teile = vo ? L.teileVon(vo) : [], ab = eAbgleich();
      var lieferung = !teile.length ? 'Laut Vorlage braucht es kein Gerät. Die Schritte für die Hardware fallen im Zeitplan weg.' : (e.modell === 'Homeoffice' ? 'Im Homeoffice verschickt das Büro ' + esc(e.buero || '') + ' alles rechtzeitig nach Hause. Der Schritt „Gerät nach Hause schicken“ bleibt im Zeitplan.' : 'Am ersten Tag liegt alles im Büro ' + esc(e.buero || '') + ' bereit.');
      inhalt = '<h2 id="stufe-titel" tabindex="-1">Ausstattung</h2><p class="unter">Die Ausstattung steht fest in der Vorlage des Teams. Du musst nichts auswählen.</p>' +
        (!vo ? '<div class="meldung info">' + icon('info') + '<span>Wähle im Schritt „Zuordnung“ das Team. Dann steht hier, was die Person bekommt.</span></div>' :
          '<div class="ausstattung-karte" id="ausstattung-vorlage"><p class="ak-titel"><strong>Das bekommt ' + esc(e.vorname || 'die neue Person') + '</strong>, Vorlage Team ' + esc(e.team) + ' · ' + vorlageLink(e.team) + '</p>' +
            (teile.length ? teileHtml(teile, ab ? ab.vorhanden.map(function (x) { return x.teil; }) : [], !!ab) : '<p>Kein Gerät und kein Zubehör.</p>') +
            '<p class="ak-programme"><span>Besondere Programme:</span> ' + esc(vo.software || 'keine, nur das Übliche') + '</p></div>' +
            (ab && teile.length ? '<p class="ak-satz" id="abgleich-satz">' + icon(ab.fehlt.length ? 'info' : 'haken') + '<span>' + esc(L.abgleichSatz(ab)) + '</span></p>' : '') +
            '<div class="meldung info">' + icon('geraet') + '<span>' + lieferung + ' Was da ist, reserviert Kontor beim Anlegen für ' + esc(e.vorname || 'die Person') + '.</span></div>');
    } else if (e.step === 6) {
      inhalt = '<h2 id="stufe-titel" tabindex="-1">Erster Tag</h2><p class="unter">Damit die Person gut ankommt.</p><div class="felder">' +
        wahl({ label: 'Beginn', pfad: 'e.startZeit', wert: e.startZeit, optionen: LISTEN.startZeiten.map(function (z) { return { w: z, t: z + ' Uhr' }; }) }) +
        feld({ label: 'Pate oder Patin', pfad: 'e.buddy', wert: e.buddy, zahl: true, optionen: pateOptionen(e.buddy, e.team), leer: 'Noch offen', breit: true, fehler: F.buddy, hinweis: 'Begleitet die ersten Wochen und beantwortet Fragen. ' + wort('pate', 'Wozu ist das gut?') }) +
        feld({ label: 'Notiz für IT und Team', pfad: 'e.notiz', wert: e.notiz, mehrzeilig: true, breit: true, fehler: F.notiz, platz: 'z. B. kommt erst um 10 Uhr, braucht einen höhenverstellbaren Tisch', mehr: ' maxlength="300"' }) + '</div>';
    } else {
      var frei = L.gueltig(e.eintritt) ? freiText(e.eintritt, ep) : '';
      var bloecke = [
        ['Person', 1, [fehltWert('Name', e.vorname && e.nachname ? (e.vorname + ' ' + e.nachname).trim() : ''), fehltWert('Private E-Mail-Adresse', e.privatMail), ['Mobilnummer', e.mobil || 'keine'], e.geburt || e.art === 'azubi' ? fehltWert('Geburtsdatum', L.gueltig(e.geburt) ? L.de(e.geburt) + (R.unter18(e.geburt, L.gueltig(e.eintritt) ? e.eintritt : HEUTE) ? ', unter 18 am ersten Tag' : '') : '') : null]],
        ['Vertrag', 2, [fehltWert('Beschäftigungsart', R.artName(e.art) + (e.art ? ' (Kontor-Typ ' + e.typ + ')' : '')), e.art === 'azubi' ? fehltWert('Ausbildungsberuf', e.beruf) : null, e.art === 'azubi' ? ['Dauer', (e.dauer / 12 + ' Jahre').replace('.', ',') + (L.gueltig(e.eintritt) ? ', bis ' + L.de(R.ausbildungsEnde(e.eintritt, e.dauer)) : '')] : null, e.art === 'praktikum' ? fehltWert('Art des Praktikums', e.praktikumArt === 'pflicht' ? 'Pflichtpraktikum' : (e.praktikumArt ? 'freiwillig' : '')) : null, fehltWert('Erster Tag', L.gueltig(e.eintritt) ? L.lang(e.eintritt) : ''), ['Befristung', e.befristet ? (L.gueltig(e.befristetBis) ? 'bis ' + L.de(e.befristetBis) : 'befristet, das Ende fehlt noch') : 'unbefristet'], ['Probezeit', e.probezeit ? e.probezeit + ' Monate' + (probeEnde ? ', bis ' + probeEnde : '') : 'keine'], ['Arbeitserlaubnis', ERLAUBNIS[e.erlaubnis] || '']]],
        ['Arbeitszeit', 3, [fehltWert('Wochenstunden', e.stunden ? R.zahlText(e.stunden) + ' Std.' + (e.art === 'teilzeit' ? ', ' + R.prozent(e.stunden, vollzeit()) + ' %' : '') : ''), fehltWert('Arbeitstage', R.verteilungText(e)), R.angestellt(e.art) ? fehltWert('Urlaub', e.urlaub >= 20 && e.tageZahl >= 1 ? R.urlaubText(R.urlaubJahr(e.urlaub, e.tageZahl)) + ' im Jahr' + (L.gueltig(e.eintritt) ? ', im Eintrittsjahr ' + R.urlaubText(R.urlaubImJahr({ jahr: Number(e.eintritt.slice(0, 4)), eintritt: e.eintritt, austritt: e.befristet && L.gueltig(e.befristetBis) ? e.befristetBis : '', vertrag5: e.urlaub, tageZahl: e.tageZahl, geburt: e.geburt }).tage) : '') : '') : null, e.art === 'azubi' ? fehltWert('Berufsschule', schulText(e)) : null]],
        ['Zuordnung', 4, [fehltWert('Unternehmen', e.unternehmen), fehltWert('Team', e.team), ['Position', e.position || 'nicht angegeben'], ['Vorgesetzte Person', e.chef ? L.name(d, e.chef) : 'noch offen'], ['Land', landT(e.land)], fehltWert('Arbeitsmodell', e.modell), fehltWert('Zuständiges Büro', e.buero ? L.bueroText(e.buero) + (e.bueroGrund && L.bueroGrundNoetig(d, e.unternehmen, e.land, e.modell, e.buero) ? ' (' + e.bueroGrund + ')' : '') : '')]],
        ['Ausstattung', 5, [['Vorlage', e.team ? 'Team ' + e.team : 'noch kein Team'], ['Gerät', e.geraet], ['Zubehör', LISTEN.zubehoer.filter(function (z) { return e.zubehoer[z]; }).join(', ') || 'keins'], ['Besondere Programme', e.software || 'keine'], eAbgleich() ? ['Im Lager', L.abgleichSatz(eAbgleich())] : null]],
        ['Erster Tag', 6, [['Beginn', e.startZeit + ' Uhr'], ['Pate oder Patin', e.buddy ? L.name(d, e.buddy) : 'noch offen'], ['Notiz', e.notiz || 'keine']]]
      ];
      var EIN = {
        vorname: { label: 'Vorname', mehr: ' autocomplete="off" maxlength="60"' }, nachname: { label: 'Nachname', mehr: ' autocomplete="off" maxlength="60"' },
        privatMail: { label: 'Private E-Mail-Adresse', typ: 'email', mehr: ' autocomplete="off" maxlength="120"' }, mobil: { label: 'Mobilnummer', typ: 'tel' },
        geburt: { label: 'Geburtsdatum', typ: 'date', mehr: ' min="1940-01-01"' }, eintritt: { label: 'Erster Arbeitstag', typ: 'date', mehr: ' min="' + HEUTE + '"' + DATUM_GRENZEN },
        art: { label: 'Beschäftigungsart', optionen: R.ARTEN.map(function (a) { return { w: a.k, t: a.name }; }) }, beruf: { label: 'Ausbildungsberuf', mehr: ' maxlength="80"' },
        stunden: { label: 'Wochenstunden', typ: 'number', zahl: true, mehr: ' min="1" max="48" step="0.5" inputmode="decimal"' }, tageZahl: { label: 'Arbeitstage pro Woche', typ: 'number', zahl: true, mehr: ' min="1" max="6" step="1" inputmode="numeric"' },
        unternehmen: { label: 'Unternehmen', optionen: meineFirmen() }, team: { label: 'Team', optionen: LISTEN.teams }, position: { label: 'Position', mehr: ' maxlength="80"' },
        erlaubnis: { label: 'Braucht die Person eine Arbeitserlaubnis?', optionen: [{ w: 'nein', t: 'Nein' }, { w: 'ja', t: 'Ja' }, { w: 'offen', t: 'Weiß ich noch nicht' }] },
        land: { label: 'Land', optionen: LISTEN.laender.map(function (l) { return { w: l, t: landT(l) }; }) }, modell: { label: 'Arbeitsmodell', optionen: LISTEN.modelle }, buero: { label: 'Zuständiges Büro', optionen: LISTEN.bueros.map(function (b) { return { w: b, t: L.bueroText(b) }; }) }, bueroGrund: { label: 'Warum dieses Büro?' }
      };
      var eInline = function (k) { var o = EIN[k]; if (!o) return ''; return feld({ label: o.label, pfad: 'e.' + k, wert: e[k], typ: o.typ, zahl: o.zahl, optionen: o.optionen, mehr: o.mehr, pflicht: true, fehler: F[k], breit: true }); };
      inhalt = '<h2 id="stufe-titel" tabindex="-1">Stimmt alles?</h2><p class="unter">Mit dem Stift änderst du einen Block. Angelegt wird erst, wenn du bestätigst.</p>' + fehlKasten('e', '', eInline) +
        (frei ? '<div class="meldung warn">' + icon('warn') + '<span>Der erste Tag ist der ' + L.de(e.eintritt) + '. ' + frei + ' Wenn das ein Versehen ist, ändere das Datum im Schritt „Vertrag“.</span></div>' : '') +
        planZeile(plan, 'Den Zeitplan rechnen wir aus, sobald der erste Arbeitstag feststeht.') + formFuss('e', 'Eintritt anlegen') +
        '<div class="pruefen">' + bloecke.map(function (b) {
          return '<div class="pruef-block"><div class="pruef-kopf"><h3>' + b[0] + '</h3>' + pruefStift('e', b[1], b[0]) + '</div>' + dl(b[2]) + '</div>';
        }).join('') + '</div>' + planFenster(plan);
    }
    var gruppen = L.zugehoerigkeit(ep), liz = L.lizenzen(e.typ);
    return kopf('Neuer Eintritt', 'Trag ein, was du schon weißt. Die Reihenfolge ist frei, und alles wird sofort gespeichert.', entwurfMarke('e')) +
      schritteLeiste('e') +
      '<div class="raster assistent"><form class="karte polster formular' + (e.step === 7 ? ' auf-pruefen' : '') + '" novalidate data-form="e"><div class="einblenden" data-key="e' + e.step + '">' + vonPruefenHinweis('e') + inhalt + '</div>' +
        (e.step === 7 ? '' : formFuss('e', 'Eintritt anlegen')) + '</form>' +
      '<aside class="karte polster vorschau" aria-label="Vorschau"><div class="vorschau-kopf"><span class="etikett">Vorschau</span><h2>' + (technikZu() ? 'So sieht die neue Person aus' : 'Das richtet die IT daraus ein') + '</h2></div>' +
        '<div class="vorschau-person">' + avatar(e.vorname || e.nachname ? ep : { vorname: '?', nachname: '' }, true) + '<div><strong>' + esc((e.vorname + ' ' + e.nachname).trim() || 'Vorname Nachname') + '</strong><span class="mono" id="vorschau-adresse">' + mailHtml(fa.adresse) + '</span><small>E-Mail-Adresse und Anmeldung</small></div></div>' +
        (fa.vergeben ? '<p class="hinweis achtung">' + esc(fa.basis) + ' ist schon vergeben. Deshalb schlagen wir diese Adresse vor.</p>' : '') +
        technik('<h3>Gehört automatisch zu</h3>' + (gruppen.length ? gruppenMarken(gruppen) : '<p class="hinweis">Erscheint, sobald du im Schritt „Zuordnung“ Unternehmen und Team gewählt hast.</p>') +
        '<h3>Programme <small>Lizenz, vergibt die IT</small> ' + wort('lizenz') + '</h3>' + (liz.length ? lizenzMarken(liz) : '<p class="hinweis">Erscheint, sobald du im Schritt „Vertrag“ die Beschäftigungsart gewählt hast.</p>'), 'Mehr erfahren: Gruppen und Programme') +
        '<div class="vorschau-fuss">' + icon('schloss') + '<span><strong>Was du nicht ausfüllen musst:</strong> Anschrift, Steuer- und Bankdaten kommen über den Fragebogen und liegen in Kenjo.</span></div></aside></div>';
  }

  /* ---------- Vertraulichkeit (Feedback 12) ---------- */
  function schalterZeile(pfad, an, titel, text, akt, extra) {
    return '<button type="button" class="auswahl-zeile geheim-schalter' + (an ? ' an' : '') + '" aria-pressed="' + !!an + '" data-akt="' + (akt || 'umschalten') + '" data-pfad="' + pfad + '"' + (extra || '') + '><span class="haken klein' + (an ? ' an' : '') + '">' + icon('haken') + '</span><span class="z-haupt"><strong>' + esc(titel) + '</strong>' + (text ? '<span>' + esc(text) + '</span>' : '') + '</span></button>';
  }
  var GEHEIM_DEN = { Eintritt: 'den Eintritt', Austritt: 'den Austritt', Wechsel: 'den Wechsel' };
  /* Schloss und „Vertraulich“, überall wo ein vertraulicher Vorgang für Eingeweihte auftaucht. */
  function geheimMarke(v, klein) { return v && L.vertraulich(v) && L.darfSehen(d, v) ? '<span class="geheim-marke' + (klein ? ' klein' : '') + '" title="Noch nicht bekannt gegeben. Nur Eingeweihte sehen es.">' + icon('schloss') + 'Vertraulich</span>' : ''; }
  function personGeheim(p) { return geheimMarke(d.vorgaenge.filter(function (v) { return v.pid === p.id && L.vertraulich(v) && L.darfSehen(d, v); })[0], true); }
  function und(w) { return w.length < 2 ? w.join('') : w.slice(0, -1).join(', ') + ' und ' + w[w.length - 1]; }
  function geheimLeser(v, p) { var c = v.vertraulich || {}, w = ['Personal', 'die Geschäftsführung']; if (c.teamleitung && p && p.chef) w.push('die Teamleitung ' + L.name(d, p.chef)); if (c.admin && p) w.push('der Admin von ' + p.unternehmen); return w; }
  function geheimKasten(v, p) {
    if (!L.vertraulich(v)) return '';
    var c = v.vertraulich, w = L.geheimWarnung(d, v), darf = istPersonal(), was = GEHEIM_DEN[v.art];
    var gp = ui.gpVid === v.id ? ui.gp : (c.geplant || ''), gpF = gp && !L.gueltig(gp) ? 'Bitte prüfe das Datum oder lass das Feld leer.' : (gp && gp < HEUTE ? 'Dieser Tag ist schon vorbei.' : '');
    return '<section class="geheim-kasten" id="geheim" aria-labelledby="geheim-titel"><div class="geheim-kopf"><span class="geheim-bild">' + icon('schloss') + '</span><div><h2 id="geheim-titel">Vertraulich</h2><p>' + esc(was.charAt(0).toUpperCase() + was.slice(1)) + ' sehen nur ' + esc(und(geheimLeser(v, p))) + '. Für alle anderen gibt es ihn noch nicht, auch nicht in Listen, Zählern, Suche oder Kalender. ' +
        (v.art === 'Eintritt' ? 'Sobald der Vertrag unterschrieben ist, markierst du ihn als bekannt.' : 'IT, Hardware und Lohn bekommen ihre Schritte erst nach der Bekanntgabe.') + '</p></div></div>' +
      (w && darf ? '<div class="meldung warn" id="geheim-warnung">' + icon('warn') + '<span><strong>Bald wird es knapp.</strong> ' + esc(w.text) + '</span></div>' : '') +
      (darf ? '<div class="geheim-wahl">' + (p.chef ? schalterZeile('teamleitung', !!c.teamleitung, 'Teamleitung ist eingeweiht', L.name(d, p.chef) + ' sieht ' + was + ' und die Schritte fürs Team.', 'geheimSchalter', ' data-vid="' + v.id + '"') : '') +
          (rolle().anzeige === 'Admin' ? '' : schalterZeile('admin', !!c.admin, 'Admin von ' + p.unternehmen + ' darf ihn sehen', 'Gilt nur für dieses Unternehmen.', 'geheimSchalter', ' data-vid="' + v.id + '"')) +
          '<div class="felder">' + feld({ label: 'Bekanntgabe geplant am', pfad: 'gp', wert: gp, typ: 'date', fehler: gpF, breit: true, hinweis: gpF ? '' : 'Nur zur Erinnerung. Bekannt wird es erst mit dem Knopf unten.', mehr: ' min="' + HEUTE + '"' + DATUM_GRENZEN }) + '</div></div>' +
          '<div class="geheim-fuss"><button type="button" class="btn primaer" data-akt="bekanntGeben" data-vid="' + v.id + '">' + icon('personen') + 'Jetzt als bekannt markieren</button></div>'
        : (c.geplant ? '<p class="geheim-plan">Bekanntgabe geplant am ' + L.lang(c.geplant) + '.</p>' : '')) + '</section>';
  }
  /* Auf der Übersicht: Wird es für die IT knapp, steht das oben. */
  function geheimHinweise() {
    return d.vorgaenge.filter(function (v) { return L.darfSehen(d, v) && L.geheimWarnung(d, v); }).map(function (v) {
      var w = L.geheimWarnung(d, v), p = L.person(d, v.pid);
      return '<div class="meldung warn geheim-hinweis" data-key="gh' + v.id + '">' + icon('schloss') + '<span><strong>Vertraulich: ' + esc(p.vorname + ' ' + p.nachname) + '.</strong> ' + esc(w.text) + ' <a href="#/vorgang/' + v.id + '">Zum ' + v.art + '</a></span></div>';
    }).join('');
  }

  /* ---------- Seite: Austritt ---------- */
  var A_NAMEN = ['Person', 'Übergabe', 'Geräte', 'Prüfen'];
  var A_FELDER = { 1: ['pid', 'datum', 'austrittArt', 'bekanntAm', 'geplant'], 2: ['zugriff', 'dateien'], 3: [], 4: [] };
  /* Darf für diese Person ein Austritt oder Wechsel gemeldet werden? Gibt Text und Link zurück, wenn nicht. */
  function sperre(p, art) {
    if (!p) return null;
    var k = L.status(d, p).k, name = p.vorname + ' ' + p.nachname, v;
    if (k === 'geht' || k === 'weg') {
      v = d.vorgaenge.filter(function (q) { return q.pid === p.id && q.art === 'Austritt'; })[0];
      return { text: art === 'Austritt' ? 'Für ' + name + ' ist schon ein Austritt zum ' + L.de(p.austritt) + ' gemeldet. Einen zweiten brauchst du nicht.' : name + ' verlässt uns am ' + L.de(p.austritt) + '. Ein Wechsel ist deshalb nicht mehr möglich.', link: v ? '<a href="#/vorgang/' + v.id + '">Zum Austritt von ' + esc(p.vorname) + '</a>' : '' };
    }
    if (k === 'kommt') return { text: name + ' fängt erst am ' + L.de(p.eintritt) + ' an. Das geht erst ab dem ersten Tag.', link: '<a href="#/person/' + p.id + '">Zum Stammdatenblatt</a>' };
    if (art === 'Wechsel' && k === 'wechselt') {
      v = L.offener(d, p.id, 'Wechsel');
      return { text: 'Für ' + name + ' läuft schon ein Wechsel zum ' + L.de(v.datum) + '. Schließe ihn erst ab, dann kannst du den nächsten melden.', link: '<a href="#/vorgang/' + v.id + '">Zum Wechsel von ' + esc(p.vorname) + '</a>' };
    }
    return null;
  }
  function aFehler() {
    var a = ui.a, p = L.person(d, a.pid), sp = sperre(p, 'Austritt');
    return {
      pid: !p ? 'Bitte wähle die Person.' : (sp ? sp.text : (L.verborgen(d, p, 'Austritt') ? 'Für ' + p.vorname + ' ' + p.nachname + ' kannst du gerade keinen Austritt melden. Bitte sprich mit der Personalabteilung.' : '')),
      datum: !L.gueltig(a.datum) ? 'Bitte wähle den letzten Arbeitstag.' : (p && a.datum < p.eintritt ? 'Der letzte Tag liegt vor dem Eintritt von ' + p.vorname + ' (' + L.de(p.eintritt) + '). Bitte wähle ein späteres Datum.' : (zuWeit(a.datum) ? 'Der letzte Tag liegt mehr als zwei Jahre in der Zukunft. Bitte prüfe das Jahr.' : '')),
      austrittArt: !a.austrittArt ? 'Bitte wähle die Art des Austritts.' : '',
      bekanntAm: a.bekannt !== 'bekannt' ? '' : (!L.gueltig(a.bekanntAm) ? 'Bitte wähle den Tag, an dem der Austritt bekannt gegeben wurde.' : (a.bekanntAm > HEUTE ? 'Dieser Tag liegt in der Zukunft. Dann ist der Austritt noch vertraulich: Wähle „Noch vertraulich“ und trag den Tag bei „Bekanntgabe geplant am“ ein.' : '')),
      geplant: a.bekannt === 'bekannt' || !a.geplant ? '' : (!L.gueltig(a.geplant) ? 'Bitte prüfe das Datum oder lass das Feld leer.' : (a.geplant < HEUTE ? 'Dieser Tag ist schon vorbei. Wähle einen späteren Tag oder lass das Feld leer.' : (L.gueltig(a.datum) && a.geplant > a.datum ? 'Die Bekanntgabe liegt nach dem letzten Tag. Bitte wähle einen Tag davor.' : ''))),
      zugriff: a.postfach !== 'shared' ? '' : (!a.zugriff ? 'Bitte wähle, wer die Mails weiter lesen darf.' : werFehler(a.zugriff, a.pid)),
      dateien: werFehler(a.dateien, a.pid)
    };
  }
  function aStufeOk(n) { var f = aFehler(); return A_FELDER[n].every(function (k) { return !f[k]; }); }
  function aPlan() {
    var a = ui.a, p = L.person(d, a.pid);
    if (!p || !L.gueltig(a.datum)) return [];
    var hat = d.geraete.some(function (g) { return g.pid === p.id && a.geraete[g.id]; });
    return L.aufgaben(d, { id: -2, art: 'Austritt', pid: p.id, datum: a.datum, d: { postfach: a.postfach, zugriff: a.postfach === 'shared' ? a.zugriff : 0, dateien: a.dateien, notiz: a.notiz, austrittArt: a.austrittArt, geraete: hat, rueckgabe: a.rueckgabe }, done: {}, verlauf: [[HEUTE, '', '']] });
  }
  function sAustritt() {
    var a = ui.a, p = L.person(d, a.pid), F = zeigeFehler('a', aFehler()), sp = sperre(p, 'Austritt');
    var vor = p ? p.vorname : 'die Person';
    var andere = personOptionen(function (x) { return istIntern(x) && x.id !== a.pid; });
    var geraete = p ? d.geraete.filter(function (g) { return g.pid === p.id; }) : [];
    var plan = aPlan(), inhalt = '';
    if (a.step === 1) {
      var dh = F.datum || !L.gueltig(a.datum) ? { hinweis: '' } : (L.tage(a.datum) < 0 ? { hinweis: 'Das war ' + L.relativ(a.datum) + '. Alle Schritte sind dann sofort fällig.', achtung: true } : datumHinweis(a.datum, p, ' Am Werktag danach sperrt die IT das Konto.'));
      var wx = p && !sp ? L.offener(d, p.id, 'Wechsel') : null;
      inhalt = '<h2 id="stufe-titel" tabindex="-1">Wer geht?</h2><p class="unter">Daraus planen wir Übergabe, Kontosperre, Postfach und die Rückgabe der Geräte.</p><div class="felder">' +
        feld({ label: 'Person', pfad: 'a.pid', wert: a.pid, zahl: true, optionen: personOptionen(function (q) { return istIntern(q) || q.id === a.pid; }), pflicht: true, fehler: sp ? sp.text : F.pid, breit: true, hinweis: sp ? sp.link : (p ? esc(p.position + ' · ' + p.team + ' · ' + p.unternehmen + ' · dabei seit ' + L.de(p.eintritt)) + (wx ? '<br>Für ' + esc(p.vorname) + ' läuft noch ein Wechsel zum ' + L.de(wx.datum) + '. <a href="#/vorgang/' + wx.id + '">Ansehen</a>' : '') : 'In der Liste stehen alle, die gerade bei uns arbeiten.') }) +
        feld({ label: 'Letzter Arbeitstag', pfad: 'a.datum', wert: a.datum, typ: 'date', pflicht: true, fehler: F.datum, achtung: dh.achtung, hinweis: dh.hinweis, mehr: (p ? ' min="' + p.eintritt + '"' : '') + DATUM_GRENZEN }) +
        wahl({ label: 'Art des Austritts', pfad: 'a.austrittArt', wert: a.austrittArt, pflicht: true, fehler: F.austrittArt, optionen: LISTEN.austrittArten }) +
        wahl({ label: 'Ist der Austritt schon bekannt?', pfad: 'a.bekannt', wert: a.bekannt, karten: true, optionen: [
          { w: 'vertraulich', t: 'Noch vertraulich', text: 'Nur Personal und Geschäftsführung sehen ihn. IT, Hardware und Lohn bekommen ihre Schritte erst nach der Bekanntgabe.' },
          { w: 'bekannt', t: 'Intern bekannt gegeben', text: 'Alle Stellen sehen ihre Schritte sofort.' }] }) +
        (a.bekannt === 'bekannt' ? feld({ label: 'Bekannt gegeben am', pfad: 'a.bekanntAm', wert: a.bekanntAm, typ: 'date', pflicht: true, fehler: F.bekanntAm, breit: true, mehr: ' max="' + HEUTE + '"' + DATUM_GRENZEN })
          : feld({ label: 'Bekanntgabe geplant am', pfad: 'a.geplant', wert: a.geplant, typ: 'date', fehler: F.geplant, breit: true, hinweis: F.geplant ? '' : 'Freiwillig. Wird es knapp für die IT, warnt dich Kontor.', mehr: ' min="' + HEUTE + '"' + DATUM_GRENZEN }) +
            '<div class="feld breit geheim-schalter-feld">' + (p && p.chef ? schalterZeile('a.tl', a.tl, 'Teamleitung ist eingeweiht', L.name(d, p.chef) + ' sieht den Austritt und die Schritte fürs Team.') : '') +
            (rolle().anzeige === 'Admin' ? '' : schalterZeile('a.admin', a.admin, 'Admin ' + (p ? 'von ' + p.unternehmen + ' ' : '') + 'darf ihn sehen', 'Sonst sieht ihn dort niemand.')) + '</div>') + '</div>';
    } else if (a.step === 2) {
      var notizText = 'Vielen Dank für Ihre Nachricht. Ich bin nicht mehr im Unternehmen tätig. Bitte wenden Sie sich an ' + (a.zugriff ? L.name(d, a.zugriff) : 'meine Kolleginnen und Kollegen') + '.';
      inhalt = '<h2 id="stufe-titel" tabindex="-1">Übergabe</h2><p class="unter">Was passiert mit den Mails und Dateien von ' + esc(vor) + '?</p><div class="felder">' +
        wahl({ label: 'Mails von ' + vor, pfad: 'a.postfach', wert: a.postfach, karten: true, optionen: [
          { w: 'shared', t: 'Aufheben und fürs Team lesbar machen (empfohlen)', text: 'Die Mails bleiben erhalten, und wir zahlen nichts mehr für das Konto. Die IT nennt das „freigegebenes Postfach“.' },
          { w: 'loeschen', t: 'Nach 30 Tagen löschen', text: 'Nur wenn sicher nichts Wichtiges darin liegt.' }] }) +
        (a.postfach === 'shared' ? '<div class="feld breit"><div class="meldung info sanft" id="postfach-hinweis">' + icon('schloss') + '<span><strong>Kurz zum Datenschutz:</strong> Im Postfach können auch private Mails liegen. Deshalb liest nur eine Person mit, und nur das Geschäftliche. Nach drei Monaten schließt die IT das Postfach. Sag ' + esc(vor) + ' vorher Bescheid, damit Privates rechtzeitig rauskommt. ' + wort('postfach', 'Was heißt „aufheben“ genau?') + '</span></div></div>' : '') +
        (a.postfach === 'shared' ? feld({ label: 'Wer darf die Mails weiter lesen?', pfad: 'a.zugriff', wert: a.zugriff, zahl: true, optionen: andere, pflicht: true, fehler: F.zugriff, hinweis: 'Meist die vorgesetzte Person.' }) : '') +
        feld({ label: 'Wer bekommt die Dateien (OneDrive)?', pfad: 'a.dateien', wert: a.dateien, zahl: true, optionen: andere, leer: 'Niemand', fehler: F.dateien }) +
        wahl({ label: 'Automatische Antwort auf neue Mails einrichten?', pfad: 'a.notiz', wert: a.notiz, optionen: [{ w: true, t: 'Ja' }, { w: false, t: 'Nein' }] }) +
        (a.notiz ? '<div class="feld breit"><span class="feld-label">So sieht die Abwesenheitsnotiz aus</span><div class="mailvorschau">' + icon('mail') + '<p>' + esc(notizText) + '</p></div></div>' : '') + '</div>';
    } else if (a.step === 3) {
      inhalt = '<h2 id="stufe-titel" tabindex="-1">Geräte zurück</h2><p class="unter">' + (geraete.length ? 'Diese Geräte hat ' + esc(vor) + '. Ein Haken heißt: kommt zurück.' : '') + '</p>' +
        (geraete.length ? '<ul class="auswahl-liste">' + geraete.map(function (g) { var an = !!a.geraete[g.id]; return '<li><button type="button" class="auswahl-zeile' + (an ? ' an' : '') + '" aria-pressed="' + an + '" data-akt="umschalten" data-pfad="a.geraete.' + g.id + '"><span class="haken klein' + (an ? ' an' : '') + '">' + icon('haken') + '</span><span class="z-haupt"><strong>' + esc(g.art + ' ' + g.modell) + '</strong><span class="mono">' + esc(g.sn) + '</span></span><span class="z-klein">' + (an ? 'kommt zurück' : 'bleibt bei ' + esc(vor)) + '</span></button></li>'; }).join('') + '</ul><div class="felder">' +
          wahl({ label: 'Wie kommen die Geräte zurück?', pfad: 'a.rueckgabe', wert: a.rueckgabe, optionen: [{ w: 'Büro', t: 'Abgabe im Büro' }, { w: 'Versand', t: 'Versandkarton nach Hause' }] }) + '</div><div class="meldung info">' + icon('info') + '<span>Sobald ein Gerät da ist, bestätigst du die Rückgabe unter „Geräte“. Der Schritt im Zeitplan wird dann grün.</span></div>'
          : leer('geraet', esc(vor) + ' hat keine Geräte von uns. Hier gibt es nichts zu tun. Mit „Weiter“ geht es zur Zusammenfassung.'));
    } else {
      var zurueck = geraete.filter(function (g) { return a.geraete[g.id]; });
      var aInline = function (k) {
        if (k === 'pid') return feld({ label: 'Person', pfad: 'a.pid', wert: a.pid, zahl: true, optionen: personOptionen(function (q) { return L.status(d, q).k === 'aktiv' || q.id === a.pid; }), pflicht: true, fehler: F.pid, breit: true });
        if (k === 'datum') return feld({ label: 'Letzter Arbeitstag', pfad: 'a.datum', wert: a.datum, typ: 'date', pflicht: true, fehler: F.datum, breit: true, mehr: (p ? ' min="' + p.eintritt + '"' : '') + DATUM_GRENZEN });
        if (k === 'austrittArt') return feld({ label: 'Art des Austritts', pfad: 'a.austrittArt', wert: a.austrittArt, pflicht: true, fehler: F.austrittArt, breit: true, optionen: LISTEN.austrittArten });
        if (k === 'zugriff') return feld({ label: 'Wer die Mails weiter liest', pfad: 'a.zugriff', wert: a.zugriff, zahl: true, pflicht: true, fehler: F.zugriff, breit: true, optionen: personOptionen(function (q) { return istIntern(q) && q.id !== a.pid; }) });
        return '';
      };
      inhalt = '<h2 id="stufe-titel" tabindex="-1">Stimmt alles?</h2><p class="unter">Gemeldet wird erst, wenn du bestätigst. Mit dem Stift änderst du einen Schritt.</p>' + fehlKasten('a', '', aInline) +
        planZeile(plan, 'Den Zeitplan rechnen wir aus, sobald Person und letzter Arbeitstag feststehen.') + formFuss('a', 'Austritt melden') +
        '<div class="pruef-block einzeln"><div class="pruef-kopf"><h3>Angaben</h3>' + pruefStift('a', 1, 'Person') + pruefStift('a', 2, 'Übergabe') + pruefStift('a', 3, 'Geräte') + '</div>' + dl([fehltWert('Person', p ? p.vorname + ' ' + p.nachname : ''), fehltWert('Letzter Arbeitstag', L.gueltig(a.datum) ? L.lang(a.datum) : ''), fehltWert('Art', a.austrittArt), ['Bekannt', a.bekannt === 'bekannt' ? (L.gueltig(a.bekanntAm) ? 'seit ' + L.de(a.bekanntAm) : 'ja') : 'noch vertraulich' + (L.gueltig(a.geplant) ? ', Bekanntgabe geplant am ' + L.de(a.geplant) : '')],
        a.postfach === 'shared' ? fehltWert('Mails', a.zugriff ? 'bleiben lesbar für ' + L.name(d, a.zugriff) : '') : ['Mails', 'werden nach 30 Tagen gelöscht'], ['Dateien gehen an', a.dateien ? L.name(d, a.dateien) : 'niemanden'], ['Abwesenheitsnotiz', a.notiz ? 'ja' : 'nein'],
        ['Geräte zurück', zurueck.map(function (g) { return g.art + ' ' + g.modell; }).join(', ') || 'keine'], ['Rückgabe', zurueck.length ? (a.rueckgabe === 'Büro' ? 'Abgabe im Büro' : 'per Versandkarton') : '']]) + '</div>' + planFenster(plan);
    }
    return kopf('Austritt melden', 'Vier kurze Schritte in freier Reihenfolge. Danach weiß jede Stelle, was wann zu tun ist.', entwurfMarke('a')) + schritteLeiste('a') +
      '<div class="raster assistent"><form class="karte polster formular' + (a.step === 4 ? ' auf-pruefen' : '') + '" novalidate data-form="a"><div class="einblenden" data-key="a' + a.step + '">' + vonPruefenHinweis('a') + inhalt + '</div>' +
      (a.step === 4 ? '' : formFuss('a', 'Austritt melden')) + '</form>' +
      '<aside class="karte polster vorschau"><div class="vorschau-kopf"><span class="etikett">Gut zu wissen</span><h2>Das passiert danach</h2></div><ul class="ablauf">' +
        '<li>' + icon('personen') + '<span><strong>Vorher:</strong> Übergabe im Team, Zeugnis und der Termin für die Geräte.</span></li>' +
        '<li>' + icon('schloss') + '<span><strong>Am Werktag danach:</strong> Die IT sperrt das Konto und entzieht alle Zugänge.</span></li>' +
        '<li>' + icon('mail') + '<span><strong>Erst die Mails sichern, dann die Lizenz freigeben:</strong> So geht nichts verloren, und wir zahlen nicht für Konten, die niemand mehr nutzt.</span></li>' +
        '<li>' + icon('geraet') + '<span><strong>Zum Schluss:</strong> Geräte prüfen, Daten löschen und zurück ins Lager.</span></li></ul></aside></div>';
  }

  /* ---------- Seite: Wechsel ---------- */
  var X_FELDER = [['unternehmen', 'Unternehmen'], ['team', 'Team'], ['position', 'Position'], ['chef', 'Vorgesetzte Person'], ['modell', 'Arbeitsmodell'], ['buero', 'Zuständiges Büro'], ['bueroGrund', 'Grund für das Büro'], ['art', 'Beschäftigungsart'], ['stunden', 'Wochenstunden'], ['tageZahl', 'Arbeitstage pro Woche']];
  var X_REIHE = ['pid', 'datum', 'position', 'chef', 'modell', 'buero', 'bueroGrund', 'stunden', 'tageZahl', 'nichts'];
  /* Der heutige Wert einer Person. Art und Arbeitstage leiten wir ab, wenn sie noch nicht gespeichert sind. */
  function xHeute(p, k) { if (k === 'buero') return L.bueroVon(d, p); return k === 'art' ? R.artVon(p, vollzeit()) : (k === 'tageZahl' ? tageVon(p) : (k === 'stunden' ? Number(p.stunden) || 0 : (p[k] || (k === 'chef' ? 0 : '')))); }
  var E_LABEL = { schulForm: 'Berufsschule', blockWochen: 'Wochen je Block', blockStart: 'Beginn des ersten Blocks', schultage: 'Schultage', vorname: 'Vorname', nachname: 'Nachname', doppelt: 'Gleicher Name', privatMail: 'Private E-Mail-Adresse', mobil: 'Mobilnummer', geburt: 'Geburtsdatum', art: 'Beschäftigungsart', beruf: 'Ausbildungsberuf', dauer: 'Dauer der Ausbildung', praktikumArt: 'Art des Praktikums', probezeit: 'Probezeit', tageZahl: 'Arbeitstage pro Woche', tage: 'Feste Arbeitstage', jeTag: 'Stunden je Tag', urlaub: 'Urlaubstage', eintritt: 'Erster Arbeitstag', stunden: 'Wochenstunden', befristetBis: 'Befristet bis', erlaubnis: 'Arbeitserlaubnis', unternehmen: 'Unternehmen', team: 'Team', position: 'Position', chef: 'Vorgesetzte Person', land: 'Land', modell: 'Arbeitsmodell', buero: 'Büro', software: 'Besondere Programme', buddy: 'Pate oder Patin', notiz: 'Notiz' };
  var A_LABEL = { pid: 'Person', datum: 'Letzter Arbeitstag', austrittArt: 'Art des Austritts', bekanntAm: 'Bekannt gegeben am', geplant: 'Bekanntgabe geplant am', zugriff: 'Wer die Mails weiter liest', dateien: 'Wer die Dateien bekommt' };
  var X_LABEL = { pid: 'Person', datum: 'Gilt ab', position: 'Position', chef: 'Vorgesetzte Person', modell: 'Arbeitsmodell', buero: 'Zuständiges Büro', bueroGrund: 'Warum dieses Büro', stunden: 'Wochenstunden', tageZahl: 'Arbeitstage pro Woche', nichts: 'Neue Werte' };
  /* ---------- Stellen und Bewerbungen (Feedback 9 und 20) ----------
     Eine Stelle ist von Anfang an gespeichert, als Entwurf. Ausgeschrieben wird sie erst nach dem Prüfen. */
  function leerS() { return { step: 1, id: 0, titel: '', unternehmen: '', team: '', modell: '', buero: '', chef: 0, art: '', stunden: 40, start: '', plaetze: 1, schluss: '', text: '' }; }
  var S_NAMEN = ['Stelle', 'Vertrag', 'Ausschreibung', 'Prüfen'];
  var S_FELDER = { 1: ['titel', 'unternehmen', 'team', 'modell', 'buero', 'chef'], 2: ['art', 'stunden', 'start', 'plaetze'], 3: ['schluss', 'text'], 4: [] };
  var S_LABEL = { titel: 'Titel der Stelle', unternehmen: 'Unternehmen', team: 'Team', modell: 'Arbeitsmodell', buero: 'Zuständiges Büro', chef: 'Vorgesetzte Person', art: 'Beschäftigungsart', stunden: 'Stunden pro Woche', start: 'Gewünschter Start', plaetze: 'Anzahl Plätze', schluss: 'Einsendeschluss', text: 'Beschreibung und Anforderungen' };
  var S_KEYS = ['titel', 'unternehmen', 'team', 'modell', 'buero', 'chef', 'art', 'stunden', 'start', 'plaetze', 'schluss', 'text'];
  var ZEITEN = (function () { var z = []; for (var h = 8; h <= 17; h++) { z.push(('0' + h).slice(-2) + ':00'); z.push(('0' + h).slice(-2) + ':30'); } return z; })();
  function sAlt() { return ui.s.id ? L.stelle(d, ui.s.id) : null; }
  function sLive() { var a = sAlt(); return !!a && a.status !== 'entwurf'; }
  function sFehler() {
    var s = ui.s, neu = !sLive(), jahr = L.gueltig(s.start) ? Number(s.start.slice(0, 4)) : Number(HEUTE.slice(0, 4));
    return {
      titel: !L.sauber(s.titel) ? 'Bitte gib der Stelle einen Titel.' : zuLang(s.titel, 80, 'Der Titel'),
      unternehmen: !s.unternehmen ? 'Bitte wähle das Unternehmen.' : '',
      team: !s.team ? 'Bitte wähle das Team.' : '',
      modell: !s.modell ? 'Bitte wähle das Arbeitsmodell.' : '',
      buero: !s.buero ? 'Bitte wähle das zuständige Büro.' : '',
      chef: !Number(s.chef) ? 'Bitte wähle, wer die neue Person führt.' : werFehler(Number(s.chef), 0),
      art: !s.art ? 'Bitte wähle die Beschäftigungsart.' : '',
      stunden: s.art ? R.stundenPruefung(s.art, Number(s.stunden), { vollzeit: vollzeit(), unter18: false, jahr: jahr }).text : '',
      start: !L.gueltig(s.start) ? 'Bitte wähle, ab wann die Stelle besetzt sein soll.' : (neu && s.start <= HEUTE ? 'Der Start muss in der Zukunft liegen.' : ''),
      plaetze: !(Number(s.plaetze) >= 1 && Number(s.plaetze) <= 20) ? 'Bitte gib 1 bis 20 Plätze an.' : '',
      schluss: !L.gueltig(s.schluss) ? 'Bitte wähle den Einsendeschluss.' : (neu && s.schluss < HEUTE ? 'Der Einsendeschluss liegt in der Vergangenheit.' : (L.gueltig(s.start) && s.schluss >= s.start ? 'Der Einsendeschluss muss vor dem Start liegen.' : '')),
      text: L.sauber(s.text).length < 40 ? 'Beschreib die Stelle in ein paar Sätzen, mindestens 40 Zeichen.' : zuLang(s.text, 2000, 'Die Beschreibung')
    };
  }
  function neueId(liste) { return (liste || []).reduce(function (m, x) { return Math.max(m, Number(x.id) || 0); }, 0) + 1; }
  /* Schreibt das Formular in die Stelle. Entwürfe sofort, ausgeschriebene Stellen erst beim Speichern. */
  function sMerken(immer) {
    var s = ui.s, alt = sAlt();
    if (alt && alt.status !== 'entwurf' && !immer) return alt;
    if (!alt) {
      if (!angefangen(s, leerS)) return null;
      d.stellen = d.stellen || [];
      alt = { id: neueId(d.stellen), status: 'entwurf', angelegt: HEUTE, von: entwurfVon() }; d.stellen.push(alt); s.id = alt.id;
      if (route.seite === 'stelle' && route.id === 'neu') { route.id = String(alt.id); try { history.replaceState(null, '', '#/stelle/' + alt.id); } catch (err) { /* geht auch ohne */ } }
    }
    S_KEYS.forEach(function (k) { alt[k] = k === 'chef' || k === 'plaetze' || k === 'stunden' ? Number(s[k]) || 0 : (typeof s[k] === 'string' ? s[k] : s[k]); });
    alt.step = s.step; alt.am = HEUTE; alt.zeit = uhr(); ui.sZeit = alt.zeit;
    speichern();
    return alt;
  }
  function sLaden(st) { ui.s = leerS(); S_KEYS.forEach(function (k) { if (st[k] !== undefined) ui.s[k] = st[k]; }); ui.s.id = st.id; ui.s.step = st.status === 'entwurf' ? (st.step || 1) : 4; ui.sVersuch = st.status === 'entwurf' ? {} : { 1: true, 2: true, 3: true }; ui.sZeit = st.zeit || ''; }
  function stellePille(s) { return pille(L.stelleStatus(d, s)); }
  function stelleAusstattung(team, buero) {
    var vo = team ? L.vorlage(d, team) : null, teile = vo ? L.teileVon(vo) : [], ab = vo && buero ? L.abgleich(d, teile, buero) : null;
    if (!vo) return '<p class="leise">Wähle das Team, dann steht hier die Ausstattung.</p>';
    return '<p>Das bekommt die neue Person, Vorlage Team ' + esc(team) + '. ' + vorlageLink(team) + '</p>' + teileHtml(teile, ab ? ab.vorhanden.map(function (x) { return x.teil; }) : [], !!ab) +
      (ab ? '<p class="ak-satz" id="stelle-abgleich">' + esc(L.abgleichSatz(ab)) + '</p>' : '<p class="leise">Wähle das Büro, dann prüft Kontor, was dort schon liegt.</p>');
  }
  function sStelleForm() {
    var s = ui.s, F = zeigeFehler('s', sFehler()), live = sLive(), inhalt = '', intern = personOptionen(istIntern);
    var a = sAlt(); if (a && a.status === 'entwurf' && a.step !== s.step) { a.step = s.step; speichern(); }
    if (s.step === 1) {
      inhalt = '<h2 id="stufe-titel" tabindex="-1">Stelle</h2><p class="unter">Worum geht es, und wohin gehört die Stelle?</p><div class="felder">' +
        feld({ label: 'Titel der Stelle', pfad: 's.titel', wert: s.titel, pflicht: true, fehler: F.titel, breit: true, platz: 'z. B. Account Executive (m/w/d)', mehr: ' maxlength="80" autocomplete="off"',
          hinweis: F.titel || !L.sauber(s.titel) || L.titelNeutral(s.titel) ? '' : 'Im Titel fehlt (m/w/d). So sprichst du alle an. <button type="button" class="link-knopf" data-akt="mwd">(m/w/d) ergänzen</button>', achtung: true }) +
        feld({ label: 'Unternehmen', pfad: 's.unternehmen', wert: s.unternehmen, optionen: meineFirmen(), pflicht: true, fehler: F.unternehmen }) +
        feld({ label: 'Team', pfad: 's.team', wert: s.team, optionen: LISTEN.teams, pflicht: true, fehler: F.team }) +
        wahl({ label: 'Arbeitsmodell', pfad: 's.modell', wert: s.modell, pflicht: true, karten: true, fehler: F.modell, optionen: LISTEN.modelle.map(function (m) { return { w: m, t: m, text: LISTEN.modellText[m] }; }) }) +
        feld({ label: 'Zuständiges Büro', pfad: 's.buero', wert: s.buero, optionen: LISTEN.bueros.map(function (b) { return { w: b, t: L.bueroText(b) }; }), pflicht: true, fehler: F.buero, hinweis: 'Von hier kommt die Ausstattung.' + (s.modell === 'Homeoffice' ? ' Im Homeoffice schickt das Büro alles nach Hause.' : '') }) +
        feld({ label: 'Vorgesetzte Person', pfad: 's.chef', wert: s.chef, zahl: true, optionen: chefOptionen(s.chef), pflicht: true, fehler: F.chef, hinweis: F.chef ? '' : (teamHinweis(s.chef, s.team) || (Number(s.chef) ? 'Sie sieht die Bewerbungen und kann sie einschätzen.' : '')) }) +
        '</div>';
    } else if (s.step === 2) {
      var ar = R.art(s.art);
      inhalt = '<h2 id="stufe-titel" tabindex="-1">Vertrag</h2><p class="unter">Bei einer Zusage übernimmt Kontor diese Angaben in den Eintritt.</p><div class="felder">' +
        wahl({ label: 'Beschäftigungsart', pfad: 's.art', wert: s.art, pflicht: true, karten: true, fehler: F.art, optionen: R.ARTEN.map(function (x) { return { w: x.k, t: x.name, text: x.text }; }), hinweis: ar ? 'In Kontor läuft das als Typ „' + ar.typ + '“.' : '' }) +
        feld({ label: 'Stunden pro Woche', pfad: 's.stunden', wert: s.stunden, zahl: true, typ: 'number', pflicht: true, fehler: F.stunden, mehr: ' min="1" max="48" step="0.5"' }) +
        feld({ label: 'Gewünschter Start', pfad: 's.start', wert: s.start, typ: 'date', pflicht: true, fehler: F.start, mehr: ' min="' + L.plusTage(HEUTE, 1) + '"' + DATUM_GRENZEN }) +
        feld({ label: 'Anzahl Plätze', pfad: 's.plaetze', wert: s.plaetze, zahl: true, typ: 'number', pflicht: true, fehler: F.plaetze, mehr: ' min="1" max="20"', hinweis: 'Sind alle Plätze zugesagt, ist die Stelle besetzt.' }) +
        '</div>';
    } else if (s.step === 3) {
      var agg = L.aggHinweise(s.titel + ' ' + s.text);
      inhalt = '<h2 id="stufe-titel" tabindex="-1">Ausschreibung</h2><p class="unter">Kurz und klar: Was macht die Person, und was soll sie mitbringen?</p><div class="felder">' +
        feld({ label: 'Einsendeschluss', pfad: 's.schluss', wert: s.schluss, typ: 'date', pflicht: true, fehler: F.schluss, mehr: ' min="' + HEUTE + '"' + (L.gueltig(s.start) ? ' max="' + L.plusTage(s.start, -1) + '"' : DATUM_GRENZEN), hinweis: !F.schluss && L.gueltig(s.schluss) ? esc(L.countdown(s).text) + '.' : '' }) +
        feld({ label: 'Beschreibung und Anforderungen', pfad: 's.text', wert: s.text, mehrzeilig: true, pflicht: true, breit: true, klasse: 'hoch', fehler: F.text, platz: 'Was macht die Person? Was soll sie können? Was bieten wir?', mehr: ' maxlength="2000"' }) +
        '</div><div class="meldung ' + (agg.length ? 'warn' : 'info') + '" id="agg-hinweis">' + icon(agg.length ? 'warn' : 'paragraf') + '<span><strong>Neutral ausschreiben.</strong> Das verlangt das AGG: (m/w/d) im Titel, keine Altersangaben, keine Wörter wie „jung“ oder „Muttersprache“.' +
          (agg.length ? '<br>Bitte prüfe: ' + agg.map(function (x) { return '<strong>' + esc(x.wort) + '</strong>: ' + esc(x.text); }).join(' ') : ' Kontor prüft den Text beim Tippen.') + '</span></div>';
    } else {
      inhalt = '<h2 id="stufe-titel" tabindex="-1">Prüfen</h2><p class="unter">' + (live ? 'So steht die Stelle nach dem Speichern da.' : 'Alles auf einen Blick. Mit „Ausschreiben“ ist die Stelle offen für Bewerbungen.') + '</p>' +
        fehlKasten('s', 'Bevor du ausschreibst, fehlt noch etwas.') +
        '<section class="pruef-block"><h3>Stelle' + pruefStift('s', 1, 'Stelle') + '</h3>' + dl([['Titel', s.titel], ['Unternehmen', s.unternehmen], ['Team', s.team], ['Arbeitsmodell', s.modell], ['Zuständiges Büro', s.buero ? L.bueroText(s.buero) : ''], ['Vorgesetzte Person', Number(s.chef) ? L.name(d, s.chef) : '']]) + '</section>' +
        '<section class="pruef-block"><h3>Vertrag' + pruefStift('s', 2, 'Vertrag') + '</h3>' + dl([['Beschäftigungsart', R.artName(s.art) || ''], ['Stunden', s.stunden ? R.zahlText(Number(s.stunden)) + ' Std. pro Woche' : ''], ['Start', L.gueltig(s.start) ? L.lang(s.start) : ''], ['Plätze', s.plaetze ? String(s.plaetze) : '']]) + '</section>' +
        '<section class="pruef-block"><h3>Ausschreibung' + pruefStift('s', 3, 'Ausschreibung') + '</h3>' + dl([['Einsendeschluss', L.gueltig(s.schluss) ? L.lang(s.schluss) + ' · ' + L.countdown(s).text : ''], ['Beschreibung', s.text ? '<span class="pre">' + esc(L.sauber(s.text)) + '</span>' : '', true]]) + '</section>' +
        '';
    }
    var titel = live ? 'Stelle ändern' : (s.id ? 'Stelle ausschreiben' : 'Neue Stelle');
    return kopf(titel, live ? esc(s.titel) : 'Trag ein, was du schon weißt. Die Reihenfolge ist frei, und alles wird sofort als Entwurf gespeichert.', s.id && !live ? '<span class="entwurf-marke">' + icon('entwurf') + '<span><strong>' + esc(L.sauber(s.titel) || 'Stelle ohne Titel') + '</strong><small>Entwurf' + (ui.sZeit ? ', gespeichert um ' + ui.sZeit : '') + '</small></span></span>' : '') +
      schritteLeiste('s') +
      '<div class="raster assistent"><form class="karte polster formular' + (s.step === 4 ? ' auf-pruefen' : '') + '" novalidate data-form="s"><div class="einblenden" data-key="s' + s.step + '">' + vonPruefenHinweis('s') + inhalt + '</div>' +
        formFuss('s', live ? 'Änderungen speichern' : 'Ausschreiben') + '</form>' +
      '<aside class="karte polster vorschau" aria-label="So geht es weiter"><div class="vorschau-kopf"><span class="etikett">Gut zu wissen</span><h2>So geht es weiter</h2></div><ul class="ablauf">' +
        '<li>' + icon('mail') + '<span><strong>Ausschreiben:</strong> Die Stelle steht unter „Stellen“. Die Bewerbungen kommen über Kenjo.</span></li>' +
        '<li>' + icon('personen') + '<span><strong>Auswählen:</strong> Personal und die vorgesetzte Person schätzen ein. Gespräche stehen im Kalender.</span></li>' +
        '<li>' + icon('eintritt') + '<span><strong>Zusagen:</strong> Kontor legt den Eintritt als Entwurf an und reserviert die Ausstattung.</span></li></ul>' +
        '<div class="ausstattung-karte" id="stelle-ausstattung"><h3>Ausstattung</h3>' + stelleAusstattung(s.team, s.buero) + '<p class="leise">So ist früh klar, was gekauft werden muss. Reserviert wird erst bei der Zusage.</p></div></aside></div>';
  }

  /* ---------- Seite: Stellen ---------- */
  function sStellen() {
    var alle = (d.stellen || []).filter(function (s) { return L.darfStelle(d, s); }), pers = L.darfEntscheiden(d);
    var gruppe = function (s) { var st = L.stelleStatus(d, s); return st === 'Entwurf' ? 'Entwürfe' : (st === 'Besetzt' || st === 'Abgebrochen' ? 'Abgeschlossen' : 'Offen'); };
    var f = ui.stFilter || 'Offen', liste = alle.filter(function (s) { return f === 'Alle' || gruppe(s) === f; }).sort(function (a, b) { return (a.schluss || '9') < (b.schluss || '9') ? -1 : 1; });
    var filter = ['Offen', 'Entwürfe', 'Abgeschlossen', 'Alle'].filter(function (x) { return pers || x !== 'Entwürfe'; }).map(function (x) { return { w: x, t: x, n: alle.filter(function (s) { return x === 'Alle' || gruppe(s) === x; }).length }; });
    var neu = pers ? '<a class="btn primaer" href="#/stelle/neu">' + icon('plus') + 'Neue Stelle</a>' : '';
    var unter = rolle().rolle === 'Teamleitung' ? 'Die Stellen, bei denen du die vorgesetzte Person bist. Du schätzt die Bewerbungen ein, Personal entscheidet.' : 'Hier beginnt alles: Stelle ausschreiben, Bewerbungen sichten, zusagen. Aus der Zusage wird der Eintritt.';
    return kopf('Stellen', unter, neu) + chips(filter, f, 'stFilter', 'Stellen filtern') +
      (liste.length ? '<ul class="liste stellen-liste">' + liste.map(function (s) {
        var bs = L.bewerbungenVon(d, s.id), cd = L.countdown(s), st = L.stelleStatus(d, s), gs = L.gespraeche(d, HEUTE).filter(function (g) { return g.s.id === s.id; });
        var aktiv = bs.filter(function (b) { return b.stufe !== 'absage'; }).length;
        return '<li data-key="st' + s.id + '"><a class="zeile stelle-zeile' + (st === 'Entwurf' ? ' entwurf-zeile' : '') + '" href="#/stelle/' + s.id + '"><span class="entwurf-bild t-akzent">' + icon('stelle') + '</span>' +
          '<span class="z-haupt"><strong>' + esc(s.titel || 'Stelle ohne Titel') + '</strong><span>' + esc([s.team, s.unternehmen, s.buero ? L.bueroText(s.buero) : ''].filter(Boolean).join(' · ')) + '</span></span>' +
          '<span class="z-art">' + stellePille(s) + '<span class="z-datum">' + (st === 'Entwurf' ? 'zuletzt bearbeitet ' + wannText(s) : esc(cd.text)) + '</span></span>' +
          '<span class="z-naechste"><span class="z-klein">Bewerbungen</span><span><strong>' + bs.length + '</strong> ' + (bs.length === 1 ? 'Bewerbung' : 'Bewerbungen') + (bs.length ? ', ' + aktiv + ' im Rennen' : '') + '</span>' + (gs.length ? '<span class="z-klein">Nächstes Gespräch: ' + L.kurz(gs[0].datum) + (gs[0].zeit ? ', ' + gs[0].zeit : '') + '</span>' : '') + '</span>' +
          '<span class="z-stand">' + (s.plaetze ? '<span>' + (L.plaetzeFrei(d, s) ? L.plaetzeFrei(d, s) + ' von ' + s.plaetze + (Number(s.plaetze) === 1 ? ' Platz' : ' Plätzen') + ' frei' : 'Alle Plätze besetzt') + '</span>' : '') + '</span>' + icon('pfeil', 'weiter') + '</a></li>';
      }).join('') + '</ul>' : '<div class="karte">' + leer('liste', f === 'Entwürfe' ? 'Keine angefangene Stelle. Mit „Neue Stelle“ fängst du eine an.' : (alle.length ? 'Hier ist gerade keine Stelle.' : (pers ? 'Noch keine Stelle. Schreib die erste aus, die Bewerbungen kommen dann über Kenjo.' : 'Gerade gibt es keine Stelle, bei der du mitentscheidest.')), pers ? neu : '') + '</div>') +
      kenjoHinweis();
  }
  function kenjoHinweis() { return '<p class="hinweis kenjo-hinweis">' + icon('info') + '<span>Die Bewerbungen kommen heute über die Karriereseite in Kenjo. Hier im Prototyp sind sie nur nachgebildet. Lebenslauf und Anhänge bleiben in Kenjo, Kontor verlinkt nur.</span></p>'; }
  function sStelle() {
    if (route.id === 'neu') return L.darfEntscheiden(d) ? sStelleForm() : kopf('Neue Stelle', '') + '<section class="karte">' + leer('liste', 'Stellen legt Personal an.', '<a class="btn sekundaer" href="#/stellen">Zu den Stellen</a>') + '</section>';
    var st = L.stelle(d, route.id);
    if (!st || !L.darfStelle(d, st)) return kopf('Stelle', '') + '<section class="karte">' + leer('liste', 'Diese Stelle gibt es nicht, oder sie gehört nicht zu dir.', '<a class="btn sekundaer" href="#/stellen">Zu den Stellen</a>') + '</section>';
    if (L.darfEntscheiden(d) && (st.status === 'entwurf' || route.q.get('bearbeiten'))) { if (ui.s.id !== st.id) sLaden(st); return sStelleForm(); }
    return sStelleAnsicht(st);
  }
  function zusageZeile(b) {
    var n = b.entwurf && leseEntwuerfe().liste.filter(function (q) { return q.id === b.entwurf; })[0];
    var v = b.pid && d.vorgaenge.filter(function (x) { return x.pid === b.pid && x.art === 'Eintritt'; })[0];
    if (v) return '<a class="b-weiter" href="#/vorgang/' + v.id + '">' + icon('haken') + 'Eintritt angelegt, zum Zeitplan</a>';
    if (n && L.darfEntscheiden(d)) return '<button type="button" class="link-knopf b-weiter" data-akt="entwurfAuf" data-id="' + esc(n.id) + '">' + icon('entwurf') + 'Eintritt weiter ausfüllen</button>';
    return '<span class="b-weiter">' + icon('haken') + 'Zusage am ' + L.de(b.zusageAm || HEUTE) + '</span>';
  }
  function bKarte(s, b, pers) {
    var nr = L.stufeNr(b.stufe), tl = rolle().rolle === 'Teamleitung', mein = tl ? L.urteilVon(b, 'Teamleitung') : null, summe = L.einschaetzungSumme(b);
    var termin = (b.termine || []).filter(function (t) { return t.datum >= HEUTE; }).sort(function (x, y) { return (x.datum + x.zeit) < (y.datum + y.zeit) ? -1 : 1; })[0];
    var vor = pers && nr < 3 ? L.STUFEN[nr + 1] : null, zur = pers && nr > 0 && nr <= 3 ? L.STUFEN[nr - 1] : null, name = b.vorname + ' ' + b.nachname;
    return '<li class="b-karte' + (ui.neuB === b.id ? ' neu' : '') + '" data-key="b' + b.id + '" data-bid="' + b.id + '"' + (pers && nr <= 3 ? ' draggable="true"' : '') + '>' +
      '<button type="button" class="b-name" data-akt="bAuf" data-id="' + b.id + '">' + esc(name) + '</button>' +
      '<span class="b-eingang">Eingegangen am ' + L.de(b.eingang) + '</span>' +
      (tl ? (mein ? '<span class="b-urteil u-' + mein.urteil + '">Deine Einschätzung: ' + L.URTEILE[mein.urteil] + '</span>' : '<span class="b-urteil offen">Noch nicht eingeschätzt</span>') : (summe ? '<span class="b-urteil">' + esc(summe) + '</span>' : '')) +
      (termin ? '<span class="b-termin">' + icon('kalender') + esc((termin.art || 'Gespräch') + ' ' + L.kurz(termin.datum) + (termin.zeit ? ', ' + termin.zeit : '')) + '</span>' : '') +
      ((b.kommentare || []).length ? '<span class="b-notiz">' + icon('entwurf') + (b.kommentare.length === 1 ? '1 Kommentar' : b.kommentare.length + ' Kommentare') + '</span>' : '') +
      (b.stufe === 'absage' ? '<span class="b-loesch">' + icon('schloss') + esc(L.loeschText(b)) + '</span>' : '') +
      (b.stufe === 'zusage' ? zusageZeile(b) : '') +
      (pers && nr <= 3 ? '<span class="b-knoepfe">' + (zur ? '<button type="button" class="rund klein" data-akt="bStufe" data-id="' + b.id + '" data-stufe="' + zur.k + '" aria-label="' + esc(name) + ' zurück zu ' + zur.name + '" title="Zurück zu ' + zur.name + '">' + icon('zurueck') + '</button>' : '') +
        (vor ? '<button type="button" class="btn sekundaer klein" data-akt="bStufe" data-id="' + b.id + '" data-stufe="' + vor.k + '" aria-label="' + esc(name) + ' weiter zu ' + vor.name + '" title="Weiter zu ' + vor.name + '">Weiter' + icon('pfeil') + '</button>' : '') +
        (nr >= 2 ? '<button type="button" class="btn primaer klein" data-akt="bZusage" data-id="' + b.id + '" aria-label="Zusage an ' + esc(name) + '">Zusage</button>' : '') + '</span>' : '') +
      '</li>';
  }
  function sStelleAnsicht(s) {
    var bs = L.bewerbungenVon(d, s.id), status = L.stelleStatus(d, s), cd = L.countdown(s), pers = L.darfEntscheiden(d), frei = L.plaetzeFrei(d, s);
    var knoepfe = pers ? '<a class="btn sekundaer" href="#/stelle/' + s.id + '?bearbeiten=1">' + icon('stift') + 'Angaben ändern</a>' + (status !== 'Besetzt' && status !== 'Abgebrochen' ? '<button type="button" class="btn still gefahr-text" data-akt="stelleAbbrechen" data-id="' + s.id + '">Stelle abbrechen</button>' : '') : '';
    var ansicht = ui.bAnsicht || ((window.innerWidth || 1200) < 900 ? 'liste' : 'spalten');
    var leiste = '<section class="stelle-leiste" id="stelle-stand">' + stellePille(s) +
      '<p class="sl-countdown' + (cd.vorbei ? ' vorbei' : '') + '">' + icon('uhr') + '<span>' + esc(cd.text) + '</span></p>' +
      '<p class="sl-zahl"><strong>' + bs.length + '</strong> ' + (bs.length === 1 ? 'Bewerbung' : 'Bewerbungen') + '</p>' +
      '<p class="sl-zahl">' + (frei ? '<strong>' + frei + '</strong> von ' + s.plaetze + (Number(s.plaetze) === 1 ? ' Platz' : ' Plätzen') + ' frei' : 'Alle Plätze besetzt') + '</p></section>';
    var auswahl = L.auswahlZeit(d, s) ? '<div class="meldung ok" id="auswahl-hinweis">' + icon('haken') + '<span><strong>Zeit für die Auswahl.</strong> Der Einsendeschluss ist vorbei. ' + (pers ? 'Lade die Passenden zum Gespräch ein und gib eine Zusage.' : 'Schätz die Bewerbungen ein, damit Personal entscheiden kann.') +
      (pers && status === 'Bewerbungsschluss erreicht' ? ' <button type="button" class="link-knopf" data-akt="stelleAuswahl" data-id="' + s.id + '">Status auf „Auswahl“ setzen</button>' : '') + '</span></div>' : '';
    var board = '<section class="bewerbungen" id="bewerbungen"><header class="abschnitt-kopf"><div><h2>Bewerbungen</h2><p>' + (pers ? 'Verschieb eine Karte per Knopf oder zieh sie in eine andere Spalte. Ein Klick auf den Namen öffnet die Bewerbung.' : 'Ein Klick auf den Namen öffnet die Bewerbung. Dort schätzt du ein und kommentierst.') + '</p></div>' +
      chips([{ w: 'spalten', t: 'Spalten' }, { w: 'liste', t: 'Liste' }], ansicht, 'bAnsicht', 'Ansicht der Bewerbungen') + '</header>' +
      (bs.length ? '<div class="b-board ' + ansicht + '">' + L.STUFEN.map(function (st) {
        var drin = bs.filter(function (b) { return b.stufe === st.k; }).sort(function (x, y) { return x.eingang < y.eingang ? 1 : -1; });
        if (ansicht === 'liste' && !drin.length) return '';
        return '<section class="b-spalte s-' + st.k + '" data-stufe="' + st.k + '" aria-labelledby="bs-' + st.k + '"><h3 id="bs-' + st.k + '">' + st.name + ' <span class="b-zahl">' + drin.length + '</span></h3><ul class="b-karten">' +
          drin.map(function (b) { return bKarte(s, b, pers); }).join('') + (drin.length ? '' : '<li class="b-leer">' + (pers ? 'Zieh eine Karte hierher.' : 'Keine') + '</li>') + '</ul></section>';
      }).join('') + '</div>' : '<div class="karte">' + leer('liste', 'Noch keine Bewerbung. Sobald sich jemand über Kenjo bewirbt, steht sie hier.') + '</div>') + '</section>';
    var angaben = '<section class="karte" id="stelle-angaben"><header class="karte-kopf"><div><h2>Die Stelle</h2></div></header><div class="raster zwei eng">' +
      dl([['Beschäftigungsart', R.artName(s.art) || ''], ['Stunden', s.stunden ? R.zahlText(Number(s.stunden)) + ' Std. pro Woche' : ''], ['Start', L.gueltig(s.start) ? L.lang(s.start) : ''], ['Einsendeschluss', L.gueltig(s.schluss) ? L.lang(s.schluss) : ''], ['Vorgesetzte Person', Number(s.chef) ? L.name(d, s.chef) : ''], ['Beschreibung', s.text ? '<span class="pre">' + esc(s.text) + '</span>' : '', true]]) +
      '<div class="ausstattung-karte" id="stelle-ausstattung"><h3>Ausstattung</h3>' + stelleAusstattung(s.team, s.buero) + '</div></div></section>';
    return kopf(esc(s.titel), esc([s.team, s.unternehmen, L.bueroText(s.buero), s.modell].filter(Boolean).join(' · ')), knoepfe) + leiste + auswahl + board + angaben + kenjoHinweis() + bFenster(s);
  }
  /* ---------- Eine Bewerbung im Seitenfenster ---------- */
  function bFenster(s) {
    var b = ui.bAuf ? L.bewerbung(d, ui.bAuf) : null; if (!b || b.sid !== s.id) return '';
    var r = rolle().rolle, tl = r === 'Teamleitung', pers = L.darfEntscheiden(d), darfE = L.darfEinschaetzen(d, s) && b.stufe !== 'absage', bf = ui.bf || {}, name = b.vorname + ' ' + b.nachname;
    var mein = L.urteilVon(b, tl ? 'Teamleitung' : 'Personal'), urteile = tl ? (mein ? [mein] : []) : (b.urteile || []);
    var aggG = L.aggHinweise(bf.grund);
    var ein = '<section class="b-abschnitt" id="b-einschaetzung"><h3>Einschätzung</h3>' +
      (!tl && (b.urteile || []).length ? '<p class="b-summe">' + esc(L.einschaetzungSumme(b)) + '</p>' : '') +
      (urteile.length ? '<ul class="b-urteile">' + urteile.map(function (u) {
        return '<li><span class="b-urteil u-' + u.urteil + '">' + L.URTEILE[u.urteil] + '</span><span><strong>' + esc(u.von === 'Teamleitung' ? (u.pid ? L.name(d, u.pid) + ', Teamleitung' : 'Teamleitung') : 'Personal') + '</strong> <span class="leise">am ' + L.de(u.am) + '</span><br>' + esc(u.grund) + '</span></li>';
      }).join('') + '</ul>' : '<p class="leise">' + (tl ? 'Du hast noch nicht eingeschätzt.' : 'Noch niemand hat eingeschätzt.') + '</p>') +
      (darfE ? '<div class="b-form felder">' + wahl({ label: mein ? 'Deine Einschätzung ändern' : 'Deine Einschätzung', pfad: 'bf.urteil', wert: bf.urteil, pflicht: true, fehler: bf.versuch && !bf.urteil ? 'Bitte wähle „Passt“, „Unsicher“ oder „Passt nicht“.' : '', optionen: [{ w: 'passt', t: 'Passt' }, { w: 'unsicher', t: 'Unsicher' }, { w: 'passtNicht', t: 'Passt nicht' }] }) +
        feld({ label: 'Begründung', pfad: 'bf.grund', wert: bf.grund, mehrzeilig: true, pflicht: true, breit: true, fehler: bf.versuch && L.sauber(bf.grund).length < 10 ? 'Bitte begründe kurz, mindestens zehn Zeichen.' : '', platz: 'Was spricht dafür oder dagegen? Nur, was mit der Stelle zu tun hat.', mehr: ' maxlength="500"',
          hinweis: 'Nach dem AGG zählt nur, was mit der Arbeit zu tun hat. Nicht Alter, Herkunft, Geschlecht, Religion, Behinderung oder Familienplanung.' + (aggG.length ? ' <strong>Bitte prüfe: ' + aggG.map(function (x) { return esc(x.wort); }).join(', ') + '.</strong>' : ''), achtung: !!aggG.length }) +
        '</div><button type="button" class="btn primaer klein" data-akt="bUrteil" data-id="' + b.id + '">Einschätzung speichern</button>' : '') + '</section>';
    var kom = '<section class="b-abschnitt" id="b-kommentare"><h3>Kommentare</h3>' + ((b.kommentare || []).length ? '<ul class="b-kommentare">' + b.kommentare.map(function (k) { return '<li><strong>' + esc(k.name) + '</strong> <span class="leise">am ' + L.de(k.am) + '</span><p>' + esc(k.text) + '</p></li>'; }).join('') + '</ul>' : '<p class="leise">Noch keine Kommentare.</p>') +
      (L.darfEinschaetzen(d, s) ? '<div class="felder">' + feld({ label: 'Neuer Kommentar', pfad: 'bf.kommentar', wert: bf.kommentar, mehrzeilig: true, breit: true, ohneFreiwillig: true, platz: 'z. B. Fragen für das Gespräch', mehr: ' maxlength="500"' }) + '</div><button type="button" class="btn sekundaer klein" data-akt="bKommentar" data-id="' + b.id + '">Kommentar speichern</button>' : '') + '</section>';
    var ter = '<section class="b-abschnitt" id="b-termine"><h3>Gespräche</h3>' + ((b.termine || []).length ? '<ul class="b-termine">' + b.termine.map(function (t, i) {
        return '<li>' + icon('kalender') + '<span><strong>' + esc(t.art || 'Gespräch') + '</strong> ' + L.lang(t.datum) + (t.zeit ? ', ' + t.zeit + ' Uhr' : '') + '</span>' + (pers ? '<button type="button" class="rund klein still" data-akt="bTerminWeg" data-id="' + b.id + '" data-nr="' + i + '" aria-label="Termin am ' + L.de(t.datum) + ' löschen">' + icon('x') + '</button>' : '') + '</li>';
      }).join('') + '</ul>' : '<p class="leise">Noch kein Termin.</p>') +
      (pers && b.stufe !== 'absage' && b.stufe !== 'zusage' ? '<div class="felder b-termin-form">' + feld({ label: 'Datum', pfad: 'bf.datum', wert: bf.datum, typ: 'date', pflicht: true, fehler: bf.tVersuch && !L.gueltig(bf.datum) ? 'Bitte wähle ein Datum.' : '', mehr: ' min="' + HEUTE + '"' + DATUM_GRENZEN }) +
        feld({ label: 'Uhrzeit', pfad: 'bf.zeit', wert: bf.zeit, optionen: ZEITEN, leer: false, ohneFreiwillig: true }) + feld({ label: 'Art', pfad: 'bf.art', wert: bf.art, optionen: ['Gespräch', 'Zweites Gespräch', 'Probetag'], leer: false, ohneFreiwillig: true }) + '</div>' +
        '<div class="b-akt-knoepfe"><button type="button" class="btn sekundaer klein" data-akt="bZeitVorschlag">' + icon('uhr') + 'Zeit vorschlagen</button><button type="button" class="btn sekundaer klein" data-akt="bTermin" data-id="' + b.id + '">' + icon('kalender') + 'Termin eintragen</button></div><p class="hinweis">Die Einladung verschickst du wie bisher aus Outlook. Kontor trägt den Termin hier und im Kalender ein. ' + OUTLOOK_SATZ + '</p>' : '') + '</section>';
    var akt = pers ? '<section class="b-abschnitt b-aktionen" id="b-entscheiden"><h3>Entscheiden</h3>' +
      (b.stufe === 'zusage' ? '<p>' + zusageZeile(b) + '</p><button type="button" class="btn still gefahr-text klein" data-akt="bAbsage" data-id="' + b.id + '">Zusage zurückziehen und absagen</button>' :
        (b.stufe === 'absage' ? '<button type="button" class="btn sekundaer klein" data-akt="bStufe" data-id="' + b.id + '" data-stufe="ansehen">' + icon('undo') + 'Absage zurücknehmen</button>' :
          '<div class="chips" role="group" aria-label="Stufe wählen">' + L.STUFEN.slice(0, 4).map(function (st) { return '<button type="button" class="chip' + (b.stufe === st.k ? ' an' : '') + '" aria-pressed="' + (b.stufe === st.k) + '" data-akt="bStufe" data-id="' + b.id + '" data-stufe="' + st.k + '">' + st.name + '</button>'; }).join('') + '</div>' +
          '<div class="b-akt-knoepfe"><button type="button" class="btn primaer" data-akt="bZusage" data-id="' + b.id + '"' + (L.plaetzeFrei(d, s) ? '' : ' aria-disabled="true"') + '>' + icon('haken') + 'Zusage geben</button><button type="button" class="btn sekundaer gefahr-text" data-akt="bAbsage" data-id="' + b.id + '">Absage</button></div>' +
          (L.plaetzeFrei(d, s) ? '' : '<p class="hinweis">Alle Plätze sind schon zugesagt.</p>'))) + '</section>' :
      '<p class="hinweis b-nur">' + icon('schloss') + '<span>Zusagen und Absagen gibt Personal. Deine Einschätzung hilft bei der Entscheidung.</span></p>';
    return '<div class="sf-hg" data-akt="bZu"></div><div class="seitenfenster b-fenster" id="seitenfenster" role="dialog" aria-modal="true" aria-labelledby="sf-titel"><header class="sf-kopf"><div><h2 id="sf-titel">' + esc(name) + '</h2><p>' + esc(L.stufeName(b.stufe)) + ' · eingegangen am ' + L.de(b.eingang) + '</p></div>' +
      '<button type="button" class="rund" data-akt="bZu" aria-label="Bewerbung schließen">' + icon('x') + '</button></header><div class="sf-inhalt">' +
      /* Die private Mailadresse braucht nur, wer Zu- oder Absage schickt. Die Teamleitung sieht sie nicht. */
      dl([L.darfEntscheiden(d) ? ['Private E-Mail-Adresse', b.mail || ''] : null, ['Stelle', s.titel], ['In Kenjo', 'Nr. ' + (b.kenjo || 'offen') + '. Lebenslauf und Anhänge liegen dort.']]) +
      (b.stufe === 'absage' ? '<div class="meldung ruhig" id="b-loeschen">' + icon('schloss') + '<span><strong>' + esc(L.loeschText(b)) + '.</strong> Absage am ' + L.de(b.absageAm) + '.' +
        (pers ? ' <button type="button" class="link-knopf" data-akt="bTalentpool" data-id="' + b.id + '">' + (b.talentpool ? 'Einwilligung zurückgezogen' : 'Einwilligung für den Talentpool liegt vor') + '</button>' : '') + '</span></div>' : '') +
      ein + kom + ter + akt + '</div></div>';
  }
  /* Was eine Zusage reserviert hat, geht zurück ins Lager. */
  function bZusageLoesen(b) { L.reserviertFuer(d, b.id).forEach(function (g) { g.status = 'Frei'; delete g.fuer; }); }
  function bVerschieben(bid, stufe) {
    var b = L.bewerbung(d, bid), s = b && L.stelle(d, b.sid);
    if (!b || !s || !L.darfEntscheiden(d) || b.stufe === stufe || L.stufeNr(stufe) < 0) return;
    if (stufe === 'zusage') { AKT.bZusage({ dataset: { id: bid } }); return; }
    if (stufe === 'absage') { AKT.bAbsage({ dataset: { id: bid } }); return; }
    var vorher = merke();
    if (b.stufe === 'zusage') bZusageLoesen(b);
    b.stufe = stufe; delete b.absageAm; b.talentpool = false;
    if (s.status === 'besetzt' && L.plaetzeFrei(d, s)) s.status = 'ausgeschrieben';
    speichern(); ui.neuB = b.id; zeichne();
    toast(b.vorname + ' ' + b.nachname + ' steht jetzt bei „' + L.stufeName(stufe) + '“.', 'ok', zurueckAuf(vorher));
  }
  var ABSAGE_VORLAGE = 'Hallo {vorname},\n\nvielen Dank für deine Bewerbung als {stelle} und dein Interesse an uns.\n\nWir haben uns für eine andere Person entschieden. Das sagt nichts über dich als Mensch, nur über das, was wir für diese Stelle gerade brauchen.\n\nDeine Unterlagen löschen wir am {loeschen}. Wenn wir dich bei einer passenden Stelle wieder ansprechen dürfen, antworte einfach kurz auf diese Mail.\n\nViele Grüße\nDein Personalteam';
  function absageText(s, vorname) { return ABSAGE_VORLAGE.replace('{vorname}', vorname).replace('{stelle}', L.titelOhneMwd(s.titel)).replace('{loeschen}', L.de(L.plusMonate(HEUTE, 6))); }
  function absageVorschau(s, b) {
    return '<div class="mail-kopf"><span><b>An:</b> ' + (b ? (b.mail ? mailHtml(b.mail) : 'Adresse aus Kenjo') : 'jede Person einzeln') + '</span><span><b>Betreff:</b> Deine Bewerbung als ' + esc(L.titelOhneMwd(s.titel)) + '</span></div>' +
      '<div class="mail-text mail-vorschau" id="absage-text">' + esc(absageText(s, b ? b.vorname : '{Vorname}')) + '</div>';
  }
  /* Alle Plätze sind zugesagt: Bekommen die übrigen eine Absage? */
  function restAbsagen(s) {
    var rest = L.bewerbungenVon(d, s.id).filter(function (b) { return b.stufe !== 'zusage' && b.stufe !== 'absage'; });
    s.status = 'besetzt'; speichern(); zeichne();
    if (!rest.length) return;
    frage({ titel: 'Alle Plätze sind besetzt', text: 'Sollen die übrigen ' + (rest.length === 1 ? 'Bewerbung' : rest.length + ' Bewerbungen') + ' jetzt eine Absage bekommen?', okLabel: rest.length === 1 ? 'Absage senden' : 'Allen ' + rest.length + ' absagen', neinLabel: 'Später entscheiden',
      inhalt: '<ul class="modal-liste">' + rest.map(function (b) { return '<li>' + esc(b.vorname + ' ' + b.nachname) + ' <span class="leise">· ' + L.stufeName(b.stufe) + '</span></li>'; }).join('') + '</ul>' + absageVorschau(s, null) +
        '<p class="modal-danach">Die Bewerbungen werden 6 Monate nach der Absage gelöscht, am ' + L.de(L.plusMonate(HEUTE, 6)) + '. Im Prototyp geht keine Mail raus.</p>',
      ok: function () {
        var vorher = merke();
        rest.forEach(function (b) { b.stufe = 'absage'; b.absageAm = HEUTE; b.talentpool = false; });
        speichern(); zeichne();
        toast((rest.length === 1 ? 'Eine Absage ist raus.' : rest.length + ' Absagen sind raus.') + ' Die Stelle ist besetzt.', 'ok', zurueckAuf(vorher));
      } });
  }
  /* Übersicht: offene Stellen und Gespräche dieser Woche. */
  function stellenKurz() {
    if (!darfSeite('stellen')) return '';
    var offen = (d.stellen || []).filter(function (s) { return L.darfStelle(d, s) && s.status !== 'entwurf' && L.stelleOffen(d, s); }).sort(function (a, b) { return (a.schluss || '') < (b.schluss || '') ? -1 : 1; });
    var gs = L.gespraeche(d, HEUTE, L.wocheVon(HEUTE).bis);
    if (!offen.length && !gs.length) return '';
    return '<section class="karte stellen-kurz" id="stellen-kurz"><header class="karte-kopf"><div><h2>Offene Stellen</h2><p>Mit Einsendeschluss und den Gesprächen dieser Woche.</p></div><a class="btn still klein" href="#/stellen">Alle Stellen' + icon('pfeil') + '</a></header><div class="sk-raster">' +
      '<div><h3>Offene Stellen</h3>' + (offen.length ? '<ul class="sk-liste">' + offen.map(function (s) {
        var n = L.bewerbungenVon(d, s.id).length, cd = L.countdown(s);
        return '<li><a href="#/stelle/' + s.id + '"><strong>' + esc(s.titel) + '</strong><span>' + esc(cd.vorbei ? L.stelleStatus(d, s) : cd.text) + ' · ' + n + (n === 1 ? ' Bewerbung' : ' Bewerbungen') + '</span></a></li>';
      }).join('') + '</ul>' : '<p class="leise">Gerade ist keine Stelle offen.</p>') + '</div>' +
      '<div><h3>Gespräche diese Woche</h3>' + (gs.length ? '<ul class="sk-liste">' + gs.map(function (g) {
        return '<li><a href="#/stelle/' + g.s.id + '?bewerbung=' + g.b.id + '"><strong>' + esc(g.name) + '</strong><span>' + L.kurz(g.datum) + (g.zeit ? ', ' + g.zeit + ' Uhr' : '') + ' · ' + esc(g.art) + ' · ' + esc(L.titelOhneMwd(g.s.titel)) + '</span></a></li>';
      }).join('') + '</ul>' : '<p class="leise">Diese Woche steht kein Gespräch an.</p>') + '</div></div></section>';
  }
  function bOeffnen(id) {
    var b = L.bewerbung(d, id); if (!b) return;
    var m = L.urteilVon(b, rolle().rolle === 'Teamleitung' ? 'Teamleitung' : 'Personal');
    ui.bAuf = b.id; ui.bf = { urteil: m ? m.urteil : '', grund: m ? m.grund : '', kommentar: '', datum: '', zeit: '10:00', art: b.stufe === 'gespraech' || b.stufe === 'gespraech2' ? 'Zweites Gespräch' : 'Gespräch', versuch: false, tVersuch: false };
  }

  var FORM = {
    e: { namen: E_NAMEN, felder: E_FELDER, fehler: function () { return eFehler(); }, label: E_LABEL },
    a: { namen: A_NAMEN, felder: A_FELDER, fehler: function () { return aFehler(); }, label: A_LABEL },
    x: { namen: ['Wechsel'], felder: { 1: X_REIHE }, fehler: function () { return xFehler(); }, label: X_LABEL },
    s: { namen: S_NAMEN, felder: S_FELDER, fehler: function () { return sFehler(); }, label: S_LABEL },
    f: { namen: KP.FRAGEBOGEN.schritte.map(function (x) { return x.name; }), felder: (function () { var o = {}; KP.FRAGEBOGEN.schritte.forEach(function (x, i) { o[i + 1] = x.felder; }); return o; })(),
      fehler: function () { var p = L.person(d, ui.fPid); return p ? R.fragebogenFehler(ui.f, fbCtx(p)) : {}; }, label: (function () { var o = {}; Object.keys(KP.FRAGEBOGEN.felder).forEach(function (k) { o[k] = KP.FRAGEBOGEN.felder[k].label; }); return o; })() }
  };
  function xAenderungen() {
    var x = ui.x, p = L.person(d, x.pid);
    if (!p) return [];
    var zeige = function (k, w) { if (k === 'buero') return L.bueroText(w); if (k === 'bueroGrund') return w || 'keiner'; return k === 'chef' ? (Number(w) ? L.name(d, w) : 'keine') : (k === 'art' ? R.artName(w) : (k === 'stunden' ? R.zahlText(Number(w)) + ' Std.' : (k === 'tageZahl' ? w + (Number(w) === 1 ? ' Tag' : ' Tage') : (w || (k === 'buero' ? 'kein Büro' : 'nicht angegeben'))))); };
    return X_FELDER.filter(function (f) { return String(xHeute(p, f[0]) || '') !== String(x.neu[f[0]] || ''); }).map(function (f) { return { k: f[0], feld: f[1], alt: zeige(f[0], xHeute(p, f[0])), neu: zeige(f[0], x.neu[f[0]]) }; });
  }
  function xFehler() {
    var x = ui.x, p = L.person(d, x.pid), sp = sperre(p, 'Wechsel');
    return {
      pid: !p ? 'Bitte wähle die Person.' : (sp ? sp.text : ''),
      datum: !L.gueltig(x.datum) ? 'Bitte wähle, ab wann der Wechsel gilt.' : (p && x.datum < p.eintritt ? 'Der Wechsel liegt vor dem Eintritt von ' + p.vorname + ' (' + L.de(p.eintritt) + '). Bitte wähle ein späteres Datum.' : (p && p.austritt && x.datum > p.austritt ? 'Der Wechsel liegt nach dem letzten Tag von ' + p.vorname + ' (' + L.de(p.austritt) + '). Bitte wähle ein früheres Datum.' : (zuWeit(x.datum) ? 'Das Datum liegt mehr als zwei Jahre in der Zukunft. Bitte prüfe das Jahr.' : ''))),
      position: zuLang(x.neu.position, 80, 'Die Position'),
      chef: p && !sp ? werFehler(Number(x.neu.chef), p.id) : '',
      modell: p && !sp ? modellFehler(p.land, x.neu.modell) : '',
      buero: p && !sp ? bueroFehler(p.land, x.neu.modell, x.neu.buero) : '',
      bueroGrund: p && !sp && x.neu.buero !== L.bueroVon(d, p) ? bueroGrundFehler(x.neu.unternehmen, p.land, x.neu.modell, x.neu.buero, x.neu.bueroGrund) : '',
      stunden: p && !sp ? R.stundenPruefung(x.neu.art, x.neu.stunden, { vollzeit: vollzeit(), unter18: R.unter18(p.geburt, L.gueltig(x.datum) ? x.datum : HEUTE), jahr: L.gueltig(x.datum) ? Number(x.datum.slice(0, 4)) : 2026 }).text : '',
      tageZahl: p && !sp ? (function () { var r = R.verteilungPruefung({ stunden: x.neu.stunden, tageZahl: x.neu.tageZahl, verteilung: 'frei', unter18: R.unter18(p.geburt, L.gueltig(x.datum) ? x.datum : HEUTE) }); return r.ok ? '' : r.text; })() : '',
      nichts: p && !sp && xAenderungen().length === 0 ? 'Du hast noch nichts geändert. Wähle unter „Neue Werte“ mindestens einen neuen Wert.' : ''
    };
  }
  function xGeheimMoeglich() { return !!ui.x.gehalt || xAenderungen().some(function (a) { return a.k === 'position'; }); }
  function xFolgenText(p) {
    var x = ui.x, fo = R.wechselFolgen({ art: xHeute(p, 'art'), stunden: xHeute(p, 'stunden'), tageZahl: xHeute(p, 'tageZahl') }, { art: x.neu.art, stunden: Number(x.neu.stunden), tageZahl: Number(x.neu.tageZahl) }), z = [];
    if (fo.uebernahme) z.push('Übernahme nach der Ausbildung: Im Zeitplan stehen Erinnerungen an den neuen Arbeitsvertrag und an die Meldung bei der Kammer. Beides erledigst du selbst.');
    if (fo.studentEnde) z.push('Der Werkstudentenstatus endet. Die Lohnbuchhaltung meldet bei der Krankenkasse um.');
    if (fo.studentNeu) z.push('Als Werkstudent brauchen wir die Immatrikulationsbescheinigung und einen Arbeitsplan.');
    if (fo.minijobNeu || fo.minijobEnde) z.push('Die Meldung bei der Minijob-Zentrale ändert sich.');
    if (fo.arbeitszeit) z.push('Urlaub und Soll-Stunden werden ab dem Stichtag neu gerechnet. Schon erworbener Urlaub bleibt.');
    if (fo.typNeu) z.push((technikZu() ? 'Die Beschäftigungsart ändert sich. Die IT passt den Rest an.' : 'Der Kontor-Typ wechselt zu „' + R.kontorTyp(x.neu.art) + '“. Lizenzen und Gruppen ziehen mit.'));
    return z.length ? '<h3>Das plant Kontor dazu ein</h3><ul class="folgen">' + z.map(function (t) { return '<li>' + icon('haken') + '<span>' + esc(t) + '</span></li>'; }).join('') + '</ul>' : '';
  }
  function xAusstattung(p, x) {
    if (!x.neu.team || x.neu.team === p.team) return '';
    var vg = L.vorlagenVergleich(L.vorlage(d, p.team), L.vorlage(d, x.neu.team));
    return '<div class="meldung info" id="x-ausstattung">' + icon('geraet') + '<span><strong>Ausstattung im Team ' + esc(x.neu.team) + ':</strong> ' +
      (!vg.dazu.length && !vg.zurueck.length ? 'gleich wie bisher, es ändert sich nichts.' : (vg.dazu.length ? 'Kommt dazu: ' + esc(vg.dazu.join(', ')) + '. ' : '') + (vg.zurueck.length ? 'Kann zurück ins Lager: ' + esc(vg.zurueck.join(', ')) + '. ' : '')) + ' ' + vorlageLink(x.neu.team) + '</span></div>';
  }
  function sWechsel() {
    var x = ui.x, p = L.person(d, x.pid), sp = sperre(p, 'Wechsel'), aend = sp ? [] : xAenderungen(), alleF = xFehler(), F = zeigeFehler('x', alleF);
    var gAlt = p ? L.zugehoerigkeit(p).map(function (g) { return g.name; }) : [];
    var gNeu = p ? L.zugehoerigkeit(Object.assign({}, p, x.neu, { chef: Number(x.neu.chef) })).map(function (g) { return g.name; }) : [];
    var marken = function (liste, andere, klasse) { return '<ul class="marken schlicht">' + liste.map(function (g) { return '<li class="' + (andere.indexOf(g) < 0 ? klasse : '') + '" data-key="' + esc(g) + '"><span>' + esc(g) + '</span></li>'; }).join('') + '</ul>'; };
    var teamNeu = p && x.neu.team !== p.team, chefGleich = p && Number(x.neu.chef) === Number(p.chef || 0);
    var chefHinweis = F.chef ? '' : (teamNeu && chefGleich ? (p.chef ? 'Neues Team: Bleibt ' + esc(L.name(d, p.chef)) + ' die vorgesetzte Person? Sonst ändere es hier.' : 'Neues Team: Gibt es jetzt eine vorgesetzte Person?') : (p ? teamHinweis(Number(x.neu.chef), x.neu.team) : ''));
    var dh = F.datum || !L.gueltig(x.datum) ? { hinweis: '' } : (L.tage(x.datum) < 0 ? { hinweis: 'Das war ' + L.relativ(x.datum) + '. Alle Schritte sind dann sofort fällig.', achtung: true } : datumHinweis(x.datum, p ? Object.assign({}, p, x.neu) : null));
    var bueros = p ? L.buerosFuer(p.land) : [];
    return kopf('Wechsel melden', 'Neues Team, neue Position, anderes Büro, andere Stunden oder eine neue Beschäftigungsart. Ändere nur, was sich ändert.', entwurfMarke('x')) +
      '<div class="raster assistent"><form class="karte polster formular" novalidate data-form="x">' +
        (ui.xVersuch.alle ? fehlKasten('x', 'Melden geht, sobald alles da ist.') : '') +
        '<h2>Wer wechselt, und ab wann?</h2><div class="felder">' +
        feld({ label: 'Person', pfad: 'x.pid', wert: x.pid, zahl: true, optionen: personOptionen(function (q) { return L.status(d, q).k === 'aktiv' || q.id === x.pid; }), pflicht: true, fehler: sp ? sp.text : F.pid, hinweis: sp ? sp.link : (p ? esc(p.position + ' · ' + p.team + ' · ' + p.unternehmen) : 'Wer schon einen Wechsel oder Austritt laufen hat, steht nicht in der Liste.') }) +
        feld({ label: 'Gilt ab', pfad: 'x.datum', wert: x.datum, typ: 'date', pflicht: true, fehler: F.datum, hinweis: dh.hinweis, achtung: dh.achtung, mehr: (p ? ' min="' + p.eintritt + '"' : '') + DATUM_GRENZEN }) + '</div>' +
        (p && !sp ? '<h2 class="abstand">Neue Werte</h2><p class="unter">Hier steht der heutige Stand. Ändere nur, was neu ist. Rechts siehst du sofort den Unterschied.</p><div class="felder">' +
          feld({ label: 'Unternehmen', pfad: 'x.neu.unternehmen', wert: x.neu.unternehmen, optionen: LISTEN.unternehmen, leer: false, pflicht: true }) +
          feld({ label: 'Team', pfad: 'x.neu.team', wert: x.neu.team, optionen: LISTEN.teams, leer: false, pflicht: true }) +
          feld({ label: 'Position', pfad: 'x.neu.position', wert: x.neu.position, fehler: F.position, platz: 'z. B. Junior Consultant', mehr: ' maxlength="80"' }) +
          feld({ label: 'Vorgesetzte Person', pfad: 'x.neu.chef', wert: x.neu.chef, zahl: true, optionen: chefOptionen(x.neu.chef, p.id), leer: 'Keine', fehler: F.chef, hinweis: chefHinweis, achtung: !!chefHinweis }) +
          feld({ label: 'Arbeitsmodell', pfad: 'x.neu.modell', wert: x.neu.modell, optionen: LISTEN.modelle, leer: false, pflicht: true, fehler: F.modell, hinweis: !F.modell && !bueros.length ? 'In ' + esc(landT(p.land)) + ' haben wir kein Büro, deshalb geht hier nur Homeoffice.' : '' }) +
          bueroFelder('x.neu', x.neu.buero, x.neu.bueroGrund, x.neu.unternehmen, p.land, x.neu.modell, F) + '</div>' + xAusstattung(p, x) +
          '<h2 class="abstand">Beschäftigung und Arbeitszeit</h2><p class="unter">Zum Beispiel: Werkstudent wird Teilzeit, eine Ausbildung endet mit der Übernahme, oder Vollzeit wird 32 Stunden.</p><div class="felder">' +
          feld({ label: 'Beschäftigungsart', pfad: 'x.neu.art', wert: x.neu.art, optionen: R.ARTEN.filter(function (a) { return a.k !== 'schuelerpraktikum' || x.neu.art === a.k; }).map(function (a) { return { w: a.k, t: a.name }; }), leer: false, pflicht: true, breit: true, hinweis: x.neu.art !== xHeute(p, 'art') ? 'Heute: ' + esc(R.artName(xHeute(p, 'art'))) + '. In Kontor läuft die neue Art als Typ „' + R.kontorTyp(x.neu.art) + '“.' : '' }) +
          feld({ label: 'Wochenstunden', pfad: 'x.neu.stunden', wert: x.neu.stunden || '', typ: 'number', zahl: true, pflicht: true, fehler: F.stunden, mehr: ' min="1" max="48" step="0.5" inputmode="decimal"', schnell: schnell('x.neu.stunden', R.stundenVorschlaege(x.neu.art, vollzeit()), x.neu.stunden, 'Std.', 'Wochenstunden schnell wählen'), hinweis: F.stunden ? '' : (ui.xArtAuto ? esc(ui.xArtAuto) + ' ' : '') + esc(R.stundenHinweis(x.neu.art, x.neu.stunden, { vollzeit: vollzeit(), jahr: L.gueltig(x.datum) ? Number(x.datum.slice(0, 4)) : 2026 })) }) +
          feld({ label: 'Arbeitstage pro Woche', pfad: 'x.neu.tageZahl', wert: x.neu.tageZahl || '', typ: 'number', zahl: true, pflicht: true, fehler: F.tageZahl, mehr: ' min="1" max="6" step="1" inputmode="numeric"', schnell: schnell('x.neu.tageZahl', [1, 2, 3, 4, 5, 6], x.neu.tageZahl, '', 'Arbeitstage schnell wählen'),
            hinweis: F.tageZahl ? '' : (R.angestellt(x.neu.art) && x.neu.tageZahl >= 1 ? 'Urlaub im vollen Jahr: ' + R.urlaubText(R.urlaubJahr(p.urlaub || urlaubStandard(), x.neu.tageZahl)) + (Number(x.neu.tageZahl) !== tageVon(p) ? ', bisher ' + R.urlaubText(R.urlaubJahr(p.urlaub || urlaubStandard(), tageVon(p))) + '.' : '.') : '') }) + '</div>'
          : '<div class="leer klein">' + icon('wechsel') + '<p>' + (sp ? 'Für diese Person kannst du gerade keinen Wechsel melden. Wähle oben jemand anderen.' : 'Wähle zuerst oben die Person. Dann erscheinen hier ihre heutigen Werte zum Ändern.') + '</p></div>') +
        (p && !sp ? '<h2 class="abstand">Wer darf es wissen?</h2><p class="unter">Neue Position oder neues Gehalt sollen manchmal erst nach einem Gespräch bekannt werden.</p><div class="felder"><div class="feld breit geheim-schalter-feld">' +
          schalterZeile('x.gehalt', x.gehalt, 'Das Gehalt ändert sich auch', 'Den Betrag trägst du in Kenjo ein. Hier geht es nur darum, wer davon weiß.') +
          (xGeheimMoeglich() ? schalterZeile('x.vertraulich', x.vertraulich, 'Vertraulich bis zur Bekanntgabe', 'Dann sehen den Wechsel nur Personal und Geschäftsführung. Die anderen bekommen ihre Schritte, sobald du ihn als bekannt markierst.') : '<p class="hinweis">Vertraulich geht nur bei neuer Position oder neuem Gehalt.</p>') + '</div></div>' : '') +
        formFuss('x', 'Wechsel melden') + '</form>' +
      '<aside class="karte polster vorschau" aria-label="Vorschau"><div class="vorschau-kopf"><span class="etikett">Vorschau</span><h2>Was sich ändert</h2></div>' +
        (aend.length ? aenderungsListe(aend) : '<p class="hinweis">' + (p && !sp ? 'Noch nichts geändert. Sobald du links einen Wert änderst, siehst du hier alt und neu.' : 'Hier siehst du alt und neu nebeneinander, sobald du eine Person gewählt hast.') + '</p>') +
        (p && !sp ? xFolgenText(p) + '<h3>Gehört heute zu</h3>' + marken(gAlt, gNeu, 'raus') + '<h3>Gehört danach zu</h3>' + marken(gNeu, gAlt, 'rein') +
          '<div class="vorschau-fuss">' + icon('info') + '<span>Teams-Kanäle und Verteiler stellen sich um, sobald die IT den Wechsel eingetragen hat. Du musst nichts einzeln bestellen.</span></div>' : '') + '</aside></div>';
  }

  /* ---------- Seite: Fragebogen der neuen Person ---------- */
  function ortMarke(k) {
    if (technikZu() && !ui.fbOrte) return '';
    var f = KP.FRAGEBOGEN.felder[k], o = KP.DATENORT[f.ort];
    return '<span class="ort-marke o-' + f.ort + '" title="' + esc(o.text) + '">' + icon(f.ort === 'kenjoS' ? 'schloss' : 'ablage') + '<span class="unsichtbar">Speicherort: </span>' + o.name + '</span>';
  }
  function fbFeld(k, F, H, c, gesperrt) {
    var f = KP.FRAGEBOGEN.felder[k], w = ui.f, sicht = R.fbSicht(k, w, c), pfad = 'f.' + k;
    if (!sicht) return '';
    var o = { label: k === 'kasse' && w.kassenart === 'privat' ? 'Krankenversicherung' : f.label, pfad: pfad, wert: w[k] === undefined || w[k] === null ? '' : w[k], pflicht: sicht === 2, fehler: F[k], hinweis: F[k] ? '' : esc(H[k] || '') || f.hinweis || '', platz: f.platz, typ: f.typ === 'zahl' ? 'number' : f.typ, zahl: f.typ === 'zahl', mehr: f.mehr, wofuer: f.wofuer, breit: f.breit, ort: ortMarke(k), gesperrt: gesperrt, mehrzeilig: f.mehrzeilig, achtung: !!H[k] && k !== 'bic' };
    if (f.typ === 'schalter') return '<div class="feld breit schalter-feld"><div class="wahl"><button type="button" class="wahl-knopf' + (w[k] ? ' an' : '') + '" aria-pressed="' + !!w[k] + '" data-akt="umschalten" data-pfad="' + pfad + '"' + (gesperrt ? ' disabled' : '') + '><span class="wahl-titel">' + icon(w[k] ? 'haken' : 'plus') + esc(f.label) + '</span></button></div>' + (w[k] ? '<p class="hinweis">' + esc(f.hinweis) + '</p>' : '') + '</div>';
    if (f.typ === 'wahl') { o.optionen = f.optionen; o.schmal = f.schmal; if (f.frei) o.label = f.label + ' (freiwillig)'; return wahl(o); }
    if (f.typ === 'liste') { o.optionen = f.optionen; o.leer = false; o.typ = undefined; }
    if (k === 'bic') { var b = R.bicVorschlag(w.iban); if (b && L.sauber(w.bic).toUpperCase() !== b.bic && !gesperrt) o.schnell = '<div class="schnell"><button type="button" class="chip klein" data-akt="setze" data-pfad="f.bic" data-wert="' + b.bic + '">' + icon('haken') + b.bic + ' übernehmen</button></div>'; }
    if (k === 'geburt') o.mehr = (f.mehr || '') + ' max="' + HEUTE + '"';
    return feld(o);
  }
  function fbUebersicht(p, w, c, offenAlle, mitKnopf) {
    return (technikZu() ? '<p class="fb-orte-schalter"><button type="button" class="link-knopf" data-akt="fbOrte" aria-pressed="' + !!ui.fbOrte + '">' + icon('info') + (ui.fbOrte ? 'Speicherorte ausblenden' : 'Mehr erfahren: wo welche Angabe liegt') + '</button></p>' : '') + KP.FRAGEBOGEN.schritte.filter(function (x) { return x.felder.length; }).map(function (x, i) {
      var zeilen = x.felder.filter(function (k) { return (R.fbSicht(k, w, c) || (k === 'svNummer' && w.svKeine)) && k !== 'svKeine'; }).map(function (k) {
        var fRoh = KP.FRAGEBOGEN.felder[k], streng = rolle().rolle === 'Lohn', f = streng && fRoh.sensibelLohn ? Object.assign({}, fRoh, { sensibel: true }) : fRoh, auf = offenAlle || !!ui.fbOffen[p.id + ':' + k], wert = R.fragebogenAnzeige(k, w, auf, streng), leerW = wert === '';
        var knopf = mitKnopf === true && f.sensibel && !leerW && !(k === 'svNummer' && w.svKeine) ? (auf ? '<button type="button" class="btn still klein" data-akt="fbVerdecken" data-pid="' + p.id + '" data-key="' + k + '">' + icon('schloss') + 'Verdecken</button>' : '<button type="button" class="btn still klein" data-akt="fbZeige" data-pid="' + p.id + '" data-key="' + k + '" aria-label="' + esc(f.label) + ' anzeigen">' + icon('auge') + 'Anzeigen</button>') : '';
        return '<tr' + (leerW && R.fbSicht(k, w, c) === 2 ? ' class="fehlt"' : '') + '><th scope="row">' + esc(k === 'kasse' && w.kassenart === 'privat' ? 'Krankenversicherung' : f.label) + '</th><td><span class="fb-wert' + (f.sensibel && !auf && !leerW && !(k === 'svNummer' && w.svKeine) ? ' verdeckt' : '') + '">' + (leerW ? (R.fbSicht(k, w, c) === 2 ? '<span class="fehlt-wert">fehlt noch</span>' : '<span class="leise">keine Angabe</span>') : esc(wert)) + '</span>' + knopf + '</td><td class="fb-ort">' + ortMarke(k) + '</td></tr>';
      }).join('');
      return '<h3 class="fb-gruppe">' + esc(x.name) + (mitKnopf === 'form' ? ' <button type="button" class="btn still klein" data-akt="fStufe" data-nr="' + (i + 1) + '">' + icon('stift') + 'Ändern</button>' : '') + '</h3><div class="tabelle-rahmen"><table class="tabelle fb-tabelle"><tbody>' + zeilen + '</tbody></table></div>';
    }).join('');
  }
  function fbBalken(fo, fertigText) { return '<div class="fb-fortschritt"><div class="fb-fortschritt-kopf"><strong>' + fo.prozent + ' %</strong><span>' + (fo.fertig ? (fertigText || 'Alles da. Du kannst absenden.') : fehlWort(fo.fehlt.length)) + '</span></div><span class="balken gross" role="img" aria-label="' + fo.prozent + ' Prozent der Pflichtangaben sind da"><span class="' + (fo.fertig ? 'voll' : '') + '" style="width:' + fo.prozent + '%"></span></span></div>'; }
  function sFragebogen() {
    var si = rolle(), neu = si.rolle === 'Neu', pid = fbPid(), p = L.person(d, pid), rec = fbRec(pid);
    if (!p || !rec) {
      return kopf(neu ? 'Dein Fragebogen' : 'Fragebogen', neu ? 'Für dich liegt gerade kein Fragebogen bereit.' : 'Zu dieser Person gibt es keinen Fragebogen.') + '<div class="karte">' + leer('entwurf', neu ? 'Die Personalabteilung schickt dir den Link, sobald dein Vertrag steht.' : 'Einen Fragebogen gibt es für alle, die bei uns angestellt sind. Du findest ihn im Stammdatenblatt der Person.', neu ? '<button type="button" class="btn sekundaer" data-akt="sichtPersonal">Als Personal ansehen</button>' : '<a class="btn primaer" href="#/personen">Zu den Personen</a>') + '</div>';
    }
    ui.f = rec.werte; ui.fPid = pid;
    var w = ui.f, c = fbCtx(p), stand = R.fragebogenStand(rec), fo = R.fragebogenFortschritt(w, c), schritte = KP.FRAGEBOGEN.schritte, step = Math.min(Math.max(w.step || 1, 1), schritte.length);
    w.step = step;
    var zurueckLink = neu ? '' : '<a class="zurueck" href="#/person/' + p.id + '">' + icon('zurueck') + 'Stammdatenblatt von ' + esc(p.vorname + ' ' + p.nachname) + '</a>';
    if (neu && !rec.gesendet) return kopf('Hallo ' + esc(p.vorname), 'Dein Fragebogen ist noch nicht freigeschaltet.') + '<div class="karte">' + leer('entwurf', 'Die Personalabteilung schickt dir den Link, sobald dein Vertrag steht. Du musst jetzt nichts tun.', '<button type="button" class="btn sekundaer" data-akt="sichtPersonal">Als Personal ansehen</button>') + '</div>';
    if ((neu && (rec.eingereicht || rec.geprueft)) || (!neu && rec.geprueft)) {
      return zurueckLink + kopf(neu ? 'Danke, ' + esc(p.vorname) + '. Deine Angaben sind da.' : 'Fragebogen von ' + esc(p.vorname + ' ' + p.nachname), rec.geprueft ? 'Geprüft am ' + L.de(rec.geprueft) + '. Die Personalabteilung trägt die Angaben in Kenjo ein.' : 'Abgeschickt am ' + L.de(rec.eingereicht) + '. Die Personalabteilung sieht sie durch und meldet sich, falls etwas fehlt.', pille(R.FB_STAND[stand], rec.geprueft ? 'erledigt' : 'akzent')) +
        '<section class="karte polster fb-fertig"><div class="meldung ok">' + icon('haken') + '<span>' + (neu ? 'Du musst nichts weiter tun. Ändert sich etwas, zum Beispiel deine Bankverbindung, sag der Personalabteilung Bescheid.' : 'Nach der Freigabe ändert man die Angaben in Kenjo. Nimm die Freigabe im Stammdatenblatt zurück, wenn hier noch etwas falsch ist.') + '</span></div>' + fbUebersicht(p, w, c, false, neu ? false : true) + '</section>';
    }
    var F = zeigeFehler('f', R.fragebogenFehler(w, c)), H = R.fragebogenHinweise(w), sch = schritte[step - 1], letzter = step === schritte.length, inhalt;
    if (!letzter) {
      inhalt = '<h2 id="stufe-titel" tabindex="-1">' + esc(sch.name) + '</h2><p class="unter">' + esc(sch.text) + '</p>' +
        (step === 3 ? '<div class="meldung info">' + icon('schloss') + '<span>Diese Angaben sind besonders geschützt. Sie liegen später in Kenjo, und nur Personal und Lohnbuchhaltung dürfen sie sehen. ' + wort('datenort', 'Mehr dazu') + '</span></div>' : '') +
        '<div class="felder">' + sch.felder.map(function (k) { return fbFeld(k, F, H, c, false); }).join('') + '</div>' +
        (step === 1 && R.unter18(w.geburt, c.eintritt) ? '<div class="meldung info">' + icon('info') + '<span>Du bist an deinem ersten Tag unter 18. Dann gelten kürzere Arbeitszeiten und mehr Urlaub, und wir brauchen vor dem Start die Bescheinigung über die ärztliche Erstuntersuchung.</span></div>' : '') +
        (step === 5 && !R.fbSicht('hochschule', w, c) ? '' : '');
    } else {
      inhalt = '<h2 id="stufe-titel" tabindex="-1">' + (fo.fertig ? 'Alles da. Bitte sieh noch einmal drüber.' : 'Fast geschafft') + '</h2><p class="unter">' + (neu ? 'Mit dem Absenden gehen deine Angaben an die Personalabteilung. Sie trägt sie in Kenjo ein.' : 'Mit dem Absenden gilt der Fragebogen als ausgefüllt. Danach prüfst du ihn und gibst ihn frei.') + '</p>' +
        fehlKasten('f', '', function (k) { return fbFeld(k, F, H, c, false); }) + '%%FUSS%%' + fbUebersicht(p, w, c, true, 'form') +
        '<p class="hinweis fb-legende">' + icon('schloss') + ' Besonders geschützte Angaben sehen später nur Personal und Lohnbuchhaltung. ' + wort('datenort', 'Wo liegt was?') + '</p>';
    }
    var fehlt = letzter ? fehlListe('f').length : 0;
    var fuss = '<div class="form-fuss">' + (step > 1 ? '<button type="button" class="btn sekundaer" data-akt="fZurueck">' + icon('zurueck') + 'Zurück</button>' : '') +
      '<button type="button" class="btn still" data-akt="fSpaeter">' + icon('uhr') + 'Später weitermachen</button>' +
      '<span class="form-stand">' + (ui.fZeit ? '<span class="gespeichert">' + icon('haken') + 'Gespeichert um ' + ui.fZeit + '</span>' : 'Schritt ' + step + ' von ' + schritte.length) + '</span>' +
      '<button type="submit" class="btn primaer' + (fehlt ? ' gesperrt' : '') + '"' + (fehlt ? ' aria-disabled="true"' : '') + '>' + (letzter ? icon(fehlt ? 'schloss' : 'haken') + 'Absenden' : (ui.vonPruefen && ui.vonPruefen.art === 'f' ? icon('zurueck') + 'Zurück zu Prüfen' : 'Weiter' + icon('pfeil'))) + '</button></div>';
    if (letzter) { inhalt = inhalt.replace('%%FUSS%%', fuss); fuss = ''; }
    return zurueckLink + kopf(neu ? 'Hallo ' + esc(p.vorname) + ', schön, dass du kommst' : 'Fragebogen für ' + esc(p.vorname + ' ' + p.nachname), neu ? 'Ein paar Angaben für deinen Start am ' + L.lang(p.eintritt) + '. Die Reihenfolge ist frei, und alles wird sofort gespeichert. Du kannst jederzeit aufhören und später weitermachen.' : 'Du trägst die Angaben ein, die du auf Papier bekommen hast. Die Reihenfolge ist frei, und alles wird sofort gespeichert.', pille(R.FB_STAND[stand] === R.FB_STAND.teilweise && fo.fertig ? 'Fertig zum Absenden' : R.FB_STAND[stand], stand === 'zurueck' ? 'bald' : 'akzent')) +
      (rec.zurueck && neu ? '<div class="meldung warn">' + icon('warn') + '<span>Die Personalabteilung hat den Fragebogen am ' + L.de(rec.zurueck) + ' zurückgegeben.' + (rec.zurueckGrund ? ' Ihre Nachricht: „' + esc(rec.zurueckGrund) + '“' : ' Bitte sieh deine Angaben noch einmal durch.') + ' Sende ihn danach wieder ab.</span></div>' : '') +
      fbBalken(fo) + schritteLeiste('f') +
      '<form class="karte polster formular fb-form' + (letzter ? ' auf-pruefen' : '') + '" novalidate data-form="f"><div class="einblenden" data-key="f' + step + '">' + vonPruefenHinweis('f') + inhalt + '</div>' + fuss + '</form>';
  }
  /* Die Karte im Stammdatenblatt: Stand, Prüfung und Freigabe. */
  function fbKarte(p) {
    var rec = fbRec(p.id), r = rolle().rolle;
    if (!rec) return '';
    if (!darfSensibel()) return '<section class="karte polster kenjo breit"><h2>' + icon('schloss') + 'Persönliche Angaben</h2><p class="unter">Anschrift, Steuer, Sozialversicherung und Bank liegen in Kenjo. Für deine Rolle sind sie nicht sichtbar, und du brauchst sie für deine Schritte nicht.</p></section>';
    var c = fbCtx(p), w = rec.werte, stand = R.fragebogenStand(rec), fo = R.fragebogenFortschritt(w, c), pers = r === 'Personal', knoepfe = '', satz;
    if (stand === 'offen') { satz = 'Noch nicht gesendet. Die Person bekommt einen Link an ihre private Adresse.'; knoepfe = '<button type="button" class="btn primaer" data-akt="fbSenden" data-pid="' + p.id + '">' + icon('mail') + 'Fragebogen senden</button><a class="btn sekundaer" href="#/fragebogen/' + p.id + '">' + icon('stift') + 'Selbst eintragen</a>'; }
    else if (stand === 'gesendet' || stand === 'teilweise' || stand === 'zurueck') { satz = (stand === 'gesendet' ? 'Gesendet am ' + L.de(rec.gesendet) + '. Die Person hat noch nicht angefangen.' : (stand === 'zurueck' ? 'Am ' + L.de(rec.zurueck) + ' zur Korrektur zurückgegeben.' : 'Die Person ist dabei. ' + fehlWort(fo.fehlt.length) + '.')); knoepfe = '<button type="button" class="btn sekundaer" data-akt="fbErinnern" data-pid="' + p.id + '">' + icon('glocke') + 'Erinnern</button><a class="btn sekundaer" href="#/fragebogen/' + p.id + '">' + icon('stift') + 'Selbst eintragen</a>'; }
    else if (stand === 'vollstaendig') { satz = 'Abgeschickt am ' + L.de(rec.eingereicht) + (pers ? '. Sieh die Angaben durch und gib sie frei.' : '. Die Personalabteilung sieht die Angaben durch und gibt sie frei.'); knoepfe = '<button type="button" class="btn primaer" data-akt="fbFreigeben" data-pid="' + p.id + '">' + icon('haken') + 'Geprüft, freigeben</button><button type="button" class="btn sekundaer" data-akt="fbZurueck" data-pid="' + p.id + '">' + icon('zurueck') + 'Zur Korrektur zurückgeben</button><a class="btn still" href="#/fragebogen/' + p.id + '">' + icon('stift') + 'Selbst ändern</a>'; }
    else { satz = 'Geprüft und freigegeben am ' + L.de(rec.geprueft) + '. Die Angaben gehören jetzt in Kenjo.'; knoepfe = '<button type="button" class="btn sekundaer klein" data-akt="kenjo">' + icon('extern') + 'Profil in Kenjo öffnen</button>'; }
    return '<section class="karte polster fb-karte breit" id="fragebogen"><div class="fb-karte-kopf"><div><h2>Fragebogen und persönliche Angaben ' + wort('fragebogen') + '</h2><p class="unter">' + esc(satz) + '</p></div>' + pille(R.FB_STAND[stand], stand === 'geprueft' ? 'erledigt' : (stand === 'vollstaendig' ? 'akzent' : (stand === 'zurueck' ? 'bald' : 'geplant'))) + '</div>' +
      (stand === 'geprueft' ? '' : fbBalken(fo, 'Alle Pflichtangaben sind da.')) + (pers ? '<div class="fb-knoepfe">' + knoepfe + '</div>' : '') +
      '<details class="fb-details"' + (stand === 'vollstaendig' || ui.fbAuf === p.id ? ' open' : '') + '><summary>' + icon('pfeil') + 'Angaben ansehen</summary><p class="hinweis">' + icon('schloss') + ' Geschützte Angaben sind verdeckt. Ein Klick auf „Anzeigen“ deckt sie nach einer Rückfrage auf, und Kontor vermerkt das im Verlauf. Alle Werte hier sind erfunden.</p>' + fbUebersicht(p, w, c, false, true) + '</details></section>';
  }

  /* ---------- Seite: Einstellungen ---------- */
  function sEinstellungen() {
    var vz = vollzeit(), ur = urlaubStandard(), g26 = R.groessen(2026), g27 = R.groessen(2027), eur = function (n) { return String(n.toFixed(2)).replace('.', ',') + ' Euro'; };
    var wahlReihe = function (key, werte, aktiv, einheit, label) { return '<div class="wahl" role="group" aria-label="' + label + '">' + werte.map(function (w) { return '<button type="button" class="wahl-knopf' + (w === aktiv ? ' an' : '') + '" aria-pressed="' + (w === aktiv) + '" data-akt="einstellung" data-key="' + key + '" data-wert="' + w + '"><span class="wahl-titel">' + R.zahlText(w) + ' ' + einheit + '</span></button>'; }).join('') + '</div>'; };
    return kopf('Einstellungen', 'Werte, mit denen Kontor rechnet. Sie gelten für neue Einträge.') +
      '<div class="raster zwei"><section class="karte polster"><h2>Vollzeit</h2><p class="unter">So viele Stunden pro Woche sind bei uns Vollzeit. Darunter ist es Teilzeit, und Kontor zeigt den Anteil in Prozent.</p>' + wahlReihe('vollzeit', [35, 37.5, 38, 38.5, 39, 40], vz, 'Std.', 'Vollzeit-Stunden') + '</section>' +
      '<section class="karte polster"><h2>Urlaub</h2><p class="unter">Mit so vielen Urlaubstagen bei einer 5-Tage-Woche startet ein neuer Vertrag. Im Formular lässt sich das je Person ändern.</p>' + wahlReihe('urlaub', [24, 25, 26, 28, 30], ur, 'Tage', 'Urlaubstage') +
        '<p class="hinweis">Bei 3 Arbeitstagen pro Woche sind das ' + R.urlaubText(R.urlaubJahr(ur, 3)) + ', bei 4 Arbeitstagen ' + R.urlaubText(R.urlaubJahr(ur, 4)) + '. ' + wort('urlaub', 'Wie wird gerechnet?') + '</p></section>' +
      '<section class="karte polster breit-karte" id="stammbueros"><h2>Stammbüro je Unternehmen</h2><p class="unter">Jede Person gehört zu einem Büro, auch im Homeoffice. Von dort kommt die Ausstattung, und dort wird abgerechnet. Kontor schlägt beim Eintritt das Stammbüro des Unternehmens vor, das die Person bezahlt. Im Einzelfall wählst du ein anderes, mit kurzer Begründung.</p>' +
        '<div class="felder">' + LISTEN.unternehmen.map(function (u, i) { var id = 'stamm-' + i; return '<div class="feld"><label for="' + id + '">' + esc(u) + '</label><select id="' + id + '" data-stamm="' + esc(u) + '">' + LISTEN.bueros.map(function (b) { var an = L.stammbuero(d, u) === b; return '<option value="' + esc(b) + '"' + (an ? ' selected' : '') + '>' + esc(L.bueroText(b)) + '</option>'; }).join('') + '</select></div>'; }).join('') + '</div>' +
        '<p class="hinweis">Gilt für neue Einträge. Wer schon da ist, behält sein Büro.</p></section>' +
      '<section class="karte polster breit-karte"><h2>Werte aus dem Gesetz</h2><p class="unter">Diese Zahlen ändern sich zum Jahreswechsel. Kontor nimmt je Vertrag das Jahr des Starts. Stand der Recherche: 02.12.2026.</p>' +
        '<div class="tabelle-rahmen"><table class="tabelle"><thead><tr><th scope="col">Wert</th><th scope="col">2026</th><th scope="col">2027</th></tr></thead><tbody>' +
        '<tr><th scope="row">Mindestlohn je Stunde</th><td>' + eur(g26.mindestlohn) + '</td><td>' + eur(g27.mindestlohn) + '</td></tr>' +
        '<tr><th scope="row">Verdienstgrenze im Minijob je Monat</th><td>' + g26.minijob + ' Euro</td><td>' + g27.minijob + ' Euro</td></tr>' +
        '<tr><th scope="row">Minijob: höchstens Stunden pro Woche mit Mindestlohn</th><td>' + R.zahlText(R.minijobMaxStunden(2026)) + ' Std.</td><td>' + R.zahlText(R.minijobMaxStunden(2027)) + ' Std.</td></tr>' +
        '<tr><th scope="row">Mindestvergütung in der Ausbildung, 1. bis 4. Jahr</th><td>' + g26.azubi.join(', ') + ' Euro</td><td>' + g27.azubi.join(', ') + ' Euro</td></tr>' +
        '<tr><th scope="row">Gesetzlicher Mindesturlaub bei 5 Arbeitstagen</th><td>20 Tage</td><td>20 Tage</td></tr>' +
        '<tr><th scope="row">Werkstudenten in der Vorlesungszeit</th><td>höchstens 20 Std.</td><td>höchstens 20 Std.</td></tr>' +
        '</tbody></table></div><p class="hinweis">Quellen und Paragrafen stehen in der Recherche. Das ist keine Rechtsberatung, die Personalabteilung prüft die Werte.</p></section></div>';
  }

  /* ---------- Seite: Geräte ---------- */
  var G_WEITER = { Reserviert: ['Ausgegeben', 'An die Person übergeben'], 'Unterwegs zwischen Büros': ['Frei', 'Ist angekommen'], 'Zu bestellen': ['Bestellt', 'Ist bestellt'], Bestellt: ['Vorbereitet', 'Ist da und eingerichtet'], Vorbereitet: ['Ausgegeben', 'An die Person übergeben'], Unterwegs: ['Ausgegeben', 'Ist angekommen'], Ausgegeben: ['Rückgabe offen', 'Rückgabe anfordern'], 'Rückgabe offen': ['Frei', 'Ist zurück'] };
  var SN_REGEL = 'In der Seriennummer sind nur Großbuchstaben, Ziffern und Bindestriche möglich, zum Beispiel BSP-T14-0300.';
  function snFehler(sn, ausserId, darfLeer) {
    if (!sn) return darfLeer ? '' : 'Bitte trage die Seriennummer ein.';
    if (!L.snOk(sn)) return sn.length < 3 ? 'Die Seriennummer ist zu kurz. Bitte trage mindestens 3 Zeichen ein.' : SN_REGEL;
    if (d.geraete.some(function (g) { return g.id !== ausserId && g.sn === sn; })) return 'Diese Seriennummer gibt es schon. Bitte prüfe die Eingabe.';
    return '';
  }
  function darfBekommen(pid) { var p = L.person(d, pid); if (!p) return 'Diese Person gibt es hier nicht mehr. Bitte wähle neu.'; return L.status(d, p).k === 'weg' ? p.vorname + ' ' + p.nachname + ' ist am ' + L.de(p.austritt) + ' ausgetreten. Bitte wähle jemand anderen.' : ''; }
  function gFehler(n) {
    var alt = n.id ? findeG(n.id) : null;
    return {
      modell: !L.sauber(n.modell) ? 'Bitte trage das Modell ein.' : zuLang(L.sauber(n.modell), 60, 'Das Modell'),
      sn: snFehler(L.snForm(n.sn), n.id, !!(alt && alt.sn === 'wird vergeben')),
      pid: n.pid && darfBekommen(n.pid) ? darfBekommen(n.pid) : (alt && alt.status === 'Rückgabe offen' && n.pid !== alt.pid ? 'Dieses Gerät ist noch nicht zurück. Bestätige erst die Rückgabe, dann kannst du es neu ausgeben.' : '')
    };
  }
  /* Wartet für dieses Gerät ein Versand nach Hause? Dann gibt es den Vorgang zurück. */
  function versandFuer(g) {
    return d.vorgaenge.filter(function (v) { return v.art === 'Eintritt' && v.pid === g.pid && !v.done.versand && L.aufgaben(d, v).some(function (t) { return t.key === 'versand'; }); })[0] || null;
  }
  var STAND_TEXT = {
    Reserviert: function (p, g) { return 'Vorhanden und reserviert' + (p.eintritt > HEUTE ? ', Start ' + L.kurz(p.eintritt) : ''); },
    'Zu bestellen': function () { return 'Wird bestellt'; },
    'Unterwegs zwischen Büros': function (p, g) { return 'Unterwegs ' + (g.von ? 'von ' + g.von + ' ' : '') + 'nach ' + g.buero; }
  };
  /* Filter der Geräteseite stehen im Link: #/geraete?buero=Wismar,Fürth&art=Laptop&status=Frei. */
  function gFilterAusLink() {
    var q = route.q, liste = function (k) { return (q.get(k) || '').split(',').filter(Boolean); };
    return { buero: liste('buero'), art: liste('art'), status: liste('status'), alle: q.get('alle') === '1', einkauf: q.get('einkauf') === '1', q: ui.gSuche };
  }
  function gLink(f) {
    var t = []; ['buero', 'art', 'status'].forEach(function (k) { if (f[k] && f[k].length) t.push(k + '=' + f[k].map(encodeURIComponent).join(',')); });
    if (f.alle && !t.length) t.push('alle=1');
    return '#/geraete' + (t.length ? '?' + t.join('&') : '');
  }
  function gSetzeLink(f) {
    var neu = gLink(f);
    try { history.replaceState(null, '', neu); } catch (err) { /* geht auch ohne */ }
    route.q = new URLSearchParams(neu.split('?')[1] || '');
    if (f.buero && f.buero.length) lege(SP.SCHLUESSEL.geraeteBuero, f.buero[f.buero.length - 1]);
  }
  function gChipGruppe(titel, gruppe, werte, aktiv, zahlen) {
    return '<div class="g-gruppe"><span class="g-gruppe-titel" id="gg-' + gruppe + '">' + titel + '</span><div class="chips" role="group" aria-labelledby="gg-' + gruppe + '">' + werte.map(function (w) {
      var an = aktiv.indexOf(w.w) >= 0;
      return '<button type="button" class="chip' + (an ? ' an' : '') + '" aria-pressed="' + an + '" data-akt="gChip" data-gruppe="' + gruppe + '" data-wert="' + esc(w.w) + '">' + esc(w.t) + (zahlen ? ' <span class="zahl">' + (zahlen[w.w] || 0) + '</span>' : '') + '</button>';
    }).join('') + '</div></div>';
  }
  function einkaufKarte(sichtbar) {
    var ek = L.einkauf(d);
    if (!ek.length) return '<section class="einkauf ok" id="einkauf">' + icon('haken') + '<span><strong>Einkauf nötig:</strong> nichts. Für alle kommenden Eintritte ist die Ausstattung da.</span></section>';
    return '<section class="einkauf" id="einkauf" aria-labelledby="einkauf-titel"><h2 id="einkauf-titel">' + icon('geraet') + 'Einkauf nötig</h2><p class="unter">Was für kommende Eintritte noch gekauft werden muss, je Büro.</p><ul class="einkauf-liste">' + ek.map(function (b) {
      var teile = Object.keys(b.teile).map(function (t) { return b.teile[t] + ' × ' + t; }).join(', ');
      return '<li data-key="ek-' + esc(b.buero) + '"><div class="ek-kopf"><strong>' + esc(L.bueroText(b.buero)) + '</strong><span>' + esc(teile) + '</span></div><ul class="ek-personen">' + b.personen.map(function (x) {
        var vs = x.teile.map(function (t, k) { var vv = L.verschiebenVorschlag(d.geraete, b.buero, t); return vv ? '<span class="ek-schieben">' + esc(L.verschiebenSatz(vv)) + ' <button type="button" class="btn sekundaer klein" data-akt="gVerschieben" data-id="' + x.ids[k] + '" data-von="' + esc(vv.von) + '">Verschieben</button></span>' : ''; }).filter(Boolean);
        return '<li><a href="#/person/' + x.pid + '">' + esc(x.name) + '</a>, Start ' + L.kurz(x.start) + ': ' + esc(x.teile.join(', ')) + (vs.length ? vs.join('') : '') + '</li>';
      }).join('') + '</ul></li>';
    }).join('') + '</ul></section>';
  }
  var G_SPALTEN = [['frei', 'Frei', ['Frei'], 'Frei'], ['reserviert', 'Reserviert', ['Reserviert'], 'Reserv.'], ['ausgegeben', 'Ausgegeben', ['Ausgegeben', 'Unterwegs', 'Rückgabe offen'], 'Ausgeg.'], ['bestellen', 'Zu bestellen', ['Zu bestellen', 'Bestellt', 'Vorbereitet', 'Unterwegs zwischen Büros'], 'Bestellen']];
  function gUebersicht(sichtbar) {
    var z = L.geraeteZahlen(d, sichtbar), orte = LISTEN.bueros.concat(['Homeoffice']);
    return '<section class="g-orte" id="g-orte" aria-label="Geräte je Büro">' + orte.map(function (o) {
      var oz = z[o], arten = Object.keys(oz.arten).sort(function (a, b) { return LISTEN.geraeteArten.indexOf(a) - LISTEN.geraeteArten.indexOf(b); });
      var name = o === 'Homeoffice' ? 'Im Homeoffice' : L.bueroText(o);
      return '<article class="g-ort karte" data-key="ort-' + esc(o) + '"><a class="g-ort-kopf" href="' + gLink({ buero: [o] }) + '"><strong>' + esc(name) + '</strong><span>' + (oz.gesamt.frei + oz.gesamt.reserviert + oz.gesamt.ausgegeben + oz.gesamt.bestellen) + ' Geräte</span></a>' +
        (arten.length ? '<table class="g-tabelle"><caption class="unsichtbar">' + esc(name) + ' nach Art</caption><thead><tr><th scope="col">Art</th>' + G_SPALTEN.map(function (sp) { return '<th scope="col"><abbr title="' + sp[1] + '">' + sp[3] + '</abbr></th>'; }).join('') + '</tr></thead><tbody>' +
          arten.map(function (a) { return '<tr><th scope="row">' + esc(a) + '</th>' + G_SPALTEN.map(function (sp) { var n = oz.arten[a][sp[0]]; return '<td>' + (n ? '<a href="' + gLink({ buero: [o], art: [a], status: sp[2] }) + '" aria-label="' + n + ' ' + esc(a) + ', ' + sp[1] + ', ' + esc(name) + '">' + n + '</a>' : '<span class="null">0</span>') + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>'
          : '<p class="hinweis">Hier liegt nichts.</p>') + '</article>';
    }).join('') + '</section>';
  }
  function sGeraete() {
    var n = ui.gNeu, f = gFilterAusLink(), sichtbar = d.geraete.filter(function (g) { return L.darfGeraet(d, g); });
    var aktiv = f.buero.length + f.art.length + f.status.length, q = ui.gSuche.trim();
    var zeigen = aktiv || f.alle || q;
    var zeilen = zeigen ? L.geraeteFiltern(d, sichtbar, f) : [];
    var form = '';
    if (n) {
      var gf = n.versuch ? gFehler(n) : {}, altG = n.id ? findeG(n.id) : null, ohne = altG && altG.sn === 'wird vergeben';
      form = '<form class="karte polster formular einblenden" novalidate data-form="g"><h2>' + (n.id ? 'Gerät bearbeiten' : 'Gerät eintragen') + '</h2><p class="unter">Die Seriennummer steht meist auf der Unterseite des Geräts oder auf dem Karton, oft hinter „S/N“.</p>' +
        fehlerBox(gf.modell || gf.sn || gf.pid) + '<div class="felder vier">' +
        feld({ label: 'Was ist es?', pfad: 'gNeu.art', wert: n.art, optionen: LISTEN.geraeteArten, leer: false, pflicht: true }) +
        feld({ label: 'Modell', pfad: 'gNeu.modell', wert: n.modell, pflicht: true, fehler: gf.modell, platz: 'z. B. ThinkPad T14', mehr: ' maxlength="60" autocomplete="off"' }) +
        feld({ label: 'Seriennummer', pfad: 'gNeu.sn', wert: n.sn, pflicht: !ohne, fehler: gf.sn, platz: 'z. B. BSP-T14-0300', hinweis: gf.sn ? '' : (ohne ? 'Noch nicht bekannt? Dann lass das Feld leer.' : 'Großbuchstaben, Ziffern und Bindestriche.'), mehr: ' maxlength="30" autocomplete="off" autocapitalize="characters" spellcheck="false"' }) +
        feld({ label: 'Wo liegt es?', pfad: 'gNeu.buero', wert: n.buero, optionen: LISTEN.bueros.map(function (b) { return { w: b, t: L.bueroText(b) }; }), leer: false, pflicht: true }) +
        feld({ label: 'Für wen?', pfad: 'gNeu.pid', wert: n.pid, zahl: true, optionen: personOptionen(function (p) { return L.status(d, p).k !== 'weg' || p.id === n.pid; }), leer: 'Für niemanden, kommt ins Lager', fehler: gf.pid }) +
        '</div><div class="form-fuss"><button type="button" class="btn sekundaer" data-akt="gNeuZu">Abbrechen</button><span class="form-stand"></span><button type="submit" class="btn primaer">' + icon('haken') + (n.id ? 'Änderungen speichern' : 'Gerät eintragen') + '</button></div></form>';
    }
    var zahl = function (gruppe, w) { return sichtbar.filter(function (g) { return gruppe === 'buero' ? L.geraetOrt(d, g) === w : gruppe === 'art' ? g.art === w : L.geraetStatus(d, g) === w; }).length; };
    var zm = function (gruppe, werte) { var o = {}; werte.forEach(function (w) { o[w.w] = zahl(gruppe, w.w); }); return o; };
    var bW = LISTEN.bueros.map(function (b) { return { w: b, t: b }; }).concat([{ w: 'Homeoffice', t: 'Homeoffice' }]);
    var aW = LISTEN.geraeteArten.map(function (a) { return { w: a, t: a }; });
    var sW = LISTEN.geraeteStatus.map(function (st) { return { w: st, t: G_TEXT[st] || st }; });
    var filter = '<div class="g-filter' + (ui.gFilterAuf ? ' auf' : '') + '" id="g-filter">' +
      gChipGruppe('Büro', 'buero', bW, f.buero, zm('buero', bW)) + gChipGruppe('Typ', 'art', aW, f.art, zm('art', aW)) + gChipGruppe('Status', 'status', sW, f.status, zm('status', sW)) +
      '<div class="g-gruppe g-suche"><label class="g-gruppe-titel" for="gSuche">Person oder Gerät</label><div class="filterfeld">' + icon('suche') + '<input id="gSuche" type="search" data-feld="gSuche" value="' + esc(ui.gSuche) + '" placeholder="Name, Modell oder Nummer"></div></div>' +
      (aktiv || q ? '<button type="button" class="btn still klein" data-akt="gReset">' + icon('reset') + 'Alle Filter zurücksetzen</button>' : '') + '</div>';
    var liste = !zeigen ? '<div class="karte g-erst">' + leer('geraet', 'Wähle ein Büro oder einen Typ. Dann zeigt Kontor die passenden Geräte.', '<button type="button" class="btn sekundaer" data-akt="gAlle">Trotzdem alle anzeigen</button>') + '</div>'
      : '<p class="liste-zahl" id="g-zahl">' + (zeilen.length === 1 ? '1 Gerät' : zeilen.length + ' Geräte') + (zeilen.length !== sichtbar.length ? ' von ' + sichtbar.length : '') + '</p>' +
        (zeilen.length ? '<ul class="liste g-liste">' + zeilen.map(gZeile).join('') + '</ul>' : '<div class="karte">' + leer('geraet', q ? 'Zu „' + esc(ui.gSuche) + '“ gibt es mit diesen Filtern kein Gerät.' : 'Mit diesen Filtern gibt es kein Gerät.', '<button type="button" class="btn sekundaer" data-akt="gReset">Alle Filter zurücksetzen</button>') + '</div>');
    return kopf('Geräte', 'Was liegt in welchem Büro, wer hat was, und was muss noch gekauft werden.', n ? '' : '<button type="button" class="btn primaer" data-akt="gNeuAuf">' + icon('plus') + 'Gerät eintragen</button>') + form +
      (istPersonal() || rolle().rolle === 'Hardware' || rolle().rolle === 'IT' || rolle().rolle === 'Admin' ? einkaufKarte(sichtbar) : '') +
      gUebersicht(sichtbar) +
      '<div class="werkzeug g-werkzeug"><button type="button" class="btn sekundaer g-filter-knopf" data-akt="gFilterAuf" aria-expanded="' + !!ui.gFilterAuf + '" aria-controls="g-filter">' + icon('regler') + 'Filter' + (aktiv ? ' (' + aktiv + ')' : '') + '</button>' + filter + '</div>' +
      '<p class="weg-eines-geraets" aria-label="So läuft ein Gerät durch">' + ['Zu bestellen', 'Bestellt', 'Reserviert', 'Ausgegeben', 'Rückgabe offen', 'Frei (im Lager)'].map(function (st, i) { return (i ? icon('pfeil') : '<span class="weg-label">Der Weg eines Geräts:</span>') + '<span>' + st + '</span>'; }).join('') + '</p>' +
      liste;
  }
  function gZeile(g) {
    var st = L.geraetStatus(d, g), w = st === 'Unterwegs zwischen Büros' ? [g.pid ? 'Reserviert' : 'Frei', 'Ist angekommen'] : G_WEITER[st], ohneSn = g.sn === 'wird vergeben', p = g.pid && L.personName(d, g.pid) ? L.person(d, g.pid) : null;
    var akt = st === 'Frei' ? '<button type="button" class="btn sekundaer klein" data-akt="gAusgeben" data-id="' + g.id + '">Ausgeben</button>'
      : (st === 'Vorbereitet' && versandFuer(g) ? '<button type="button" class="btn sekundaer klein" data-akt="gVersand" data-id="' + g.id + '">Ist verschickt</button>' : (w ? '<button type="button" class="btn ' + (st === 'Ausgegeben' ? 'still' : 'sekundaer') + ' klein" data-akt="gWeiter" data-id="' + g.id + '">' + w[1] + '</button>' : ''));
    var wo = L.geraetOrt(d, g);
    return '<li data-key="' + g.id + '"><div class="zeile geraet-zeile' + (ui.neuG === g.id ? ' neu' : '') + '"><span class="avatar eckig" aria-hidden="true">' + icon(GERAET_ICON[g.art] || 'geraet') + '</span>' +
      '<span class="z-haupt"><strong>' + esc(g.modell) + '</strong><span>' + esc(g.art) + ' · ' + esc(wo === 'Homeoffice' ? 'Homeoffice' : wo) + '</span></span>' +
      '<span class="z-zwei"><span class="z-klein">Seriennummer</span>' + (ohneSn ? '<button type="button" class="link-knopf" data-akt="gSn" data-id="' + g.id + '">' + icon('stift') + 'Eintragen</button>' : '<span class="mono">' + esc(g.sn) + '</span>') + '</span>' +
      '<span class="z-zwei"><span class="z-klein">Bei</span>' + (g.pid && !L.personName(d, g.pid) ? '<span>für einen Eintritt reserviert</span>' : g.pid ? (L.darfPerson(d, p) ? '<a href="#/person/' + g.pid + '">' + esc(L.name(d, g.pid)) + '</a>' : '<span>' + esc(L.name(d, g.pid)) + '</span>') : '<span>Lager ' + esc(g.buero || '') + '</span>') + '</span>' +
      '<span class="z-status">' + pille(STAND_TEXT[st] && p ? STAND_TEXT[st](p, g) : (G_TEXT[st] || st), st) + '</span><span class="z-aktion">' + akt + '<button type="button" class="rund klein" data-akt="gBearbeiten" data-id="' + g.id + '" aria-label="' + esc(g.art + ' ' + g.modell) + ' bearbeiten" title="Bearbeiten">' + icon('stift') + '</button><button type="button" class="rund klein" data-akt="gLoeschen" data-id="' + g.id + '" aria-label="' + esc(g.art + ' ' + g.modell) + ' löschen" title="Löschen">' + icon('muell') + '</button></span></div></li>';
  }

  /* ---------- Checklisten: Ausstattung je Team (Feedback 4) ---------- */
  function sAusstattung() {
    var wahl = ui.clTeam === 'alle' ? 'alle' : (LISTEN.teams.indexOf(ui.clTeam) >= 0 ? ui.clTeam : LISTEN.teams[0]), hl = ui.clTeam && ui.clTeam !== 'alle' ? ui.clTeam : '';
    var karten = LISTEN.teams.map(function (t) { var v = L.vorlage(d, t), teile = L.teileVon(v); return { key: t, name: t, satz: v.geraet || 'Kein Gerät', href: clLink('Ausstattung', '', t), stand: teile.length === 1 ? '1 Teil' : teile.length + ' Teile' }; });
    karten.alleHref = clLink('Ausstattung', '', 'alle'); karten.alleStand = LISTEN.teams.length + ' Teams';
    return kopf('Checklisten', 'Wähl oben die Checkliste und darunter das Team. Dann stellst du nur dessen Ausstattung ein.', '<button type="button" class="btn sekundaer" data-akt="clStandard">' + icon('reset') + 'Standard wiederherstellen</button>') +
      clTabs() +
      clTeamWahl(wahl) +
      '<div class="meldung info">' + icon('info') + '<span>Jedes Team hat eine feste Vorlage. Beim Eintritt zieht Kontor sie über das Team und gleicht sie mit dem Lager im zuständigen Büro ab. Änderungen gelten für neue Eintritte. Pflegen dürfen Personal und IT.</span></div>' +
      '<ul class="vorlagen-teams' + (wahl === 'alle' ? '' : ' eins') + '">' + LISTEN.teams.map(function (t, i) {
        if (wahl !== 'alle' && t !== wahl) return '';
        var v = L.vorlage(d, t), id = 'vt-' + i;
        return '<li class="karte polster vt' + (hl === t ? ' hervor' : '') + '" id="' + id + '" data-key="vt-' + esc(t) + '"><h2>' + esc(t) + '</h2>' +
          '<div class="feld"><label for="' + id + '-g">Gerät</label><select id="' + id + '-g" data-vorlage-team="' + esc(t) + '" data-vorlage-feld="geraet">' + LISTEN.geraeteWahl.map(function (w) { return '<option' + (w === v.geraet ? ' selected' : '') + '>' + esc(w) + '</option>'; }).join('') + '</select></div>' +
          '<div class="feld"><span class="feld-label" id="' + id + '-zl">Zubehör</span><div class="chips" role="group" aria-labelledby="' + id + '-zl">' + LISTEN.zubehoer.map(function (z) { var an = (v.zubehoer || []).indexOf(z) >= 0; return '<button type="button" class="chip' + (an ? ' an' : '') + '" aria-pressed="' + an + '" data-akt="vorlageZub" data-team="' + esc(t) + '" data-wert="' + esc(z) + '">' + esc(z) + '</button>'; }).join('') + '</div></div>' +
          '<div class="feld"><label for="' + id + '-s">Besondere Programme</label><input id="' + id + '-s" type="text" maxlength="120" value="' + esc(v.software || '') + '" data-vorlage-team="' + esc(t) + '" data-vorlage-feld="software" placeholder="keine"></div></li>';
      }).join('') + '</ul>';
  }


  /* ---------- Seite: Anleitung (Feedback 21). Inhalt in js/anleitung.js ---------- */
  function anlText(x) {
    return esc(x).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/\[([^\]]+)\]\((#[^)]*)\)/g, function (m, t, h) { return '<a href="' + h.replace(/&amp;/g, '&') + '">' + t + '</a>'; });
  }
  function anlBild(t) {
    var pfad = 'docs/screenshots/' + t.name;
    return '<figure class="anl-bild"><img class="nur-hell" src="' + pfad + '-hell.png" alt="' + esc(t.alt) + '" loading="lazy"><img class="nur-dunkel" src="' + pfad + '-dunkel.png" alt="' + esc(t.alt) + '" loading="lazy"><figcaption>' + esc(t.alt) + '</figcaption></figure>';
  }
  /* Was ist neu (Punkt 24). Gleiche Quelle wie die Anleitung: KP.NEU in js/anleitung.js. */
  function anlNeu() {
    return '<div class="anl-neu">' + (KP.NEU || []).map(function (n, i) {
      return '<section class="karte polster neu-stand" data-key="neu' + i + '"><p class="neu-datum">' + esc(n.stand) + (i === 0 ? ' <span class="pille ton-info">Neu</span>' : '') + '</p><h2>' + esc(n.titel) + '</h2><ul class="anl-punkte">' + n.x.map(function (x) { return '<li>' + anlText(x) + '</li>'; }).join('') + '</ul></section>';
    }).join('') + '</div>';
  }
  function sAnleitung() {
    var meine = rolle().anzeige, kap = KP.ANLEITUNG || [], neuSeite = route.q.get('teil') === 'neu';
    var inhalt = '<nav class="anl-inhalt" aria-label="Inhalt der Anleitung"><h2>Inhalt</h2><ol>' + kap.map(function (k) { return '<li><a href="#/anleitung?k=' + k.id + '" data-akt="anlSprung" data-ziel="anl-' + k.id + '">' + esc(k.titel) + '</a></li>'; }).join('') + '</ol></nav>';
    var text = kap.map(function (k, i) {
      return '<section class="anl-kapitel" id="anl-' + k.id + '" aria-labelledby="anl-h-' + k.id + '"><h2 id="anl-h-' + k.id + '"><span class="anl-nr">' + (i + 1) + '</span>' + esc(k.titel) + '</h2>' + k.teile.map(function (t) {
        if (t.t === 'p') return '<p>' + anlText(t.x) + '</p>';
        if (t.t === 'schritte') return '<ol class="anl-schritte">' + t.x.map(function (x) { return '<li>' + anlText(x) + '</li>'; }).join('') + '</ol>';
        if (t.t === 'punkte') return '<ul class="anl-punkte">' + t.x.map(function (x) { return '<li>' + anlText(x) + '</li>'; }).join('') + '</ul>';
        if (t.t === 'bild') return anlBild(t);
        if (t.t === 'rolle') { var ich = t.rolle === meine; return '<div class="anl-rolle' + (ich ? ' ich' : '') + '"><h3>' + esc(t.titel) + (ich ? ' <span class="pille ton-info">Das bist du gerade</span>' : '') + '</h3><ul class="anl-punkte">' + t.x.map(function (x) { return '<li>' + anlText(x) + '</li>'; }).join('') + '</ul></div>'; }
        if (t.t === 'frage') return '<details class="anl-frage"' + (ui.druck ? ' open' : '') + '><summary>' + esc(t.f) + '</summary><p>' + anlText(t.a) + '</p></details>';
        return '';
      }).join('') + '</section>';
    }).join('');
    return '<div class="druck-kopf nur-druck anl-druck"><img src="assets/logo-s2s.png" alt="Solutions2Share" width="180"><strong>Anleitung: Kontor Personal</strong><span>Prototyp mit erfundenen Daten · Stand ' + L.de(HEUTE) + '</span></div>' +
      kopf(neuSeite ? 'Was ist neu' : 'Anleitung', neuSeite ? 'Was sich im Prototyp geändert hat, das Neueste oben.' : 'So arbeitest du mit Kontor Personal: was jede Rolle tut und wie die wichtigsten Abläufe gehen. Alles im Prototyp ist erfunden.', '<button type="button" class="btn sekundaer" data-akt="drucken" title="Im Druckfenster kannst du auch „Als PDF speichern“ wählen.">' + icon('drucker') + 'Drucken oder als PDF sichern</button>') +
      '<nav class="reiter anl-reiter" aria-label="Anleitung oder Neuigkeiten"><a class="reiter-knopf' + (neuSeite ? '' : ' an') + '" href="#/anleitung"' + (neuSeite ? '' : ' aria-current="page"') + '>Anleitung</a><a class="reiter-knopf' + (neuSeite ? ' an' : '') + '" href="#/anleitung?teil=neu"' + (neuSeite ? ' aria-current="page"' : '') + '>Was ist neu</a></nav>' +
      (neuSeite ? anlNeu() : '<div class="anleitung">' + inhalt + '<div class="anl-text">' + text + '</div></div>');
  }

  /* ---------- Seite: Jedes Jahr wieder ---------- */
  var JAHR_ART = { unterweisung: 'Arbeitsschutz', vorsorge: 'Augenuntersuchung', imma: 'Immatrikulation', plan: 'Arbeitsplan' };
  var JAHR_KNOPF = { unterweisung: 'Einweisung war heute', vorsorge: 'Heute angeboten', imma: 'Liegt vor', plan: 'Verlängern' };
  function sWiederkehrend() {
    var alle = L.wiederkehrend(d), zeigen = alle.filter(function (w) { return ui.jFilter === 'alle' || w.art === ui.jFilter; });
    var jetzt = zeigen.filter(function (w) { return w.lage !== 'ok'; }), spaeter = zeigen.filter(function (w) { return w.lage === 'ok'; });
    var filter = [{ w: 'alle', t: 'Alles', n: alle.filter(function (w) { return w.lage !== 'ok'; }).length }].concat(Object.keys(JAHR_ART).map(function (k) { return { w: k, t: JAHR_ART[k], n: alle.filter(function (w) { return w.art === k && w.lage !== 'ok'; }).length }; }));
    function zeile(w) {
      var p = L.person(d, w.pid), n = L.tage(w.faellig);
      return '<li data-key="j' + w.pid + w.art + '"><div class="zeile jahr-zeile l-' + w.lage + '">' + avatar(p) +
        '<span class="z-haupt"><strong>' + esc(w.titel) + '</strong><span><a href="#/person/' + w.pid + '">' + esc(w.name) + '</a> · ' + esc(p.team) + (w.letzte && w.art !== 'imma' ? ' · zuletzt am ' + L.de(w.letzte) : '') + '</span></span>' +
        '<span class="z-zwei"><span class="z-klein">' + (w.art === 'plan' ? 'Läuft ab' : 'Fällig') + '</span><span>' + L.de(w.faellig) + ' · ' + L.relativ(w.faellig) + '</span></span>' +
        '<span class="z-status">' + pille(w.lage === 'ueberfaellig' ? 'Überfällig' : (w.lage === 'bald' ? 'Bald fällig' : 'Im Plan'), w.lage === 'ok' ? 'geplant' : w.lage) + (w.pflicht ? pflichtKnopf(w.pflicht, w.titel) : '') + '</span>' +
        '<span class="z-aktion"><button type="button" class="btn ' + (w.lage === 'ok' ? 'still' : 'sekundaer') + ' klein" data-akt="jahrErledigt" data-pid="' + w.pid + '" data-art="' + w.art + '" aria-label="' + JAHR_KNOPF[w.art] + ': ' + esc(w.titel) + ' für ' + esc(w.name) + '">' + JAHR_KNOPF[w.art] + '</button></span></div></li>';
    }
    return kopf('Jedes Jahr wieder', 'Was sich wiederholt, je Person mit Fälligkeit: die Einweisung in den Arbeitsschutz, das Angebot der Augenuntersuchung und bei Werkstudenten Immatrikulation und Arbeitsplan.') +
      '<div class="werkzeug">' + chips(filter, ui.jFilter, 'jFilter', 'Nach Art filtern') + '</div>' +
      '<section class="jahr-block"><h2 class="block-titel">Jetzt dran <small>überfällig oder in den nächsten 30 Tagen fällig</small></h2>' +
        (jetzt.length ? '<ul class="liste">' + jetzt.map(zeile).join('') + '</ul>' : '<div class="karte">' + leer('haken', 'Gerade ist nichts fällig. Die nächste Erinnerung kommt von selbst.') + '</div>') + '</section>' +
      '<section class="jahr-block"><h2 class="block-titel">Später <small>' + (spaeter.length === 1 ? '1 Termin' : spaeter.length + ' Termine') + ' im Plan</small></h2>' +
        (spaeter.length ? '<button type="button" class="btn sekundaer klein" aria-expanded="' + ui.jSpaeter + '" data-akt="umschalten" data-pfad="jSpaeter">' + (ui.jSpaeter ? 'Ausblenden' : 'Alle ' + spaeter.length + ' zeigen') + '</button>' + (ui.jSpaeter ? '<ul class="liste abstand-oben">' + spaeter.map(zeile).join('') + '</ul>' : '') : '<p class="hinweis">Für diese Auswahl ist nichts geplant.</p>') + '</section>' +
      '<p class="fussnote">' + wort('unterweisung', 'Wie oft ist was fällig?') + '</p>';
  }

  /* ---------- Seite: Checklisten ---------- */
  function clLink(tab, phase, team) { return '#/checklisten?tab=' + encodeURIComponent(tab) + (phase ? '&phase=' + encodeURIComponent(phase) : '') + (team ? '&team=' + encodeURIComponent(team) : ''); }
  function clTabs() {
    var tabs = L.CL_ARTEN.map(function (t) { return { w: t, t: t, n: L.clSchritte(d, t).filter(function (x) { return x.t.aktiv; }).length }; }).concat([{ w: 'Ausstattung', t: 'Ausstattung je Team', n: LISTEN.teams.length }]);
    return '<div class="werkzeug"><div class="chips" role="group" aria-label="Checkliste wählen">' + tabs.map(function (x) {
      var an = ui.clTab === x.w;
      return '<a class="chip' + (an ? ' an' : '') + '" href="' + clLink(x.w) + '"' + (an ? ' aria-current="page"' : '') + '>' + esc(x.t) + ' <span class="chip-zahl">' + x.n + '</span></a>';
    }).join('') + '</div></div>';
  }
  /* Karten wie die Phasen im Zeitplan. Am Handy wischbar. */
  /* Zu welchem Unternehmen gehört ein Team? Zu dem, in dem die meisten seiner Leute arbeiten. */
  function teamFirma(t) {
    var z = {}; d.personen.forEach(function (p) { if (p.team === t) z[p.unternehmen] = (z[p.unternehmen] || 0) + 1; });
    var k = Object.keys(z).sort(function (a, b) { return z[b] - z[a] || a.localeCompare(b, 'de'); });
    return k[0] || 'Noch ohne Personen';
  }
  /* Statt 27 Karten: Suche und Teams nach Unternehmen gruppiert (Entscheidung 3). */
  function clTeamWahl(wahl) {
    var q = (ui.clTSuche || '').trim().toLowerCase(), gr = {}, namen = [];
    LISTEN.teams.forEach(function (t) {
      var f = teamFirma(t), v = L.vorlage(d, t);
      if (q && (t + ' ' + f + ' ' + (v.geraet || '')).toLowerCase().indexOf(q) < 0) return;
      if (!gr[f]) { gr[f] = []; namen.push(f); } gr[f].push(t);
    });
    namen.sort(function (a, b) { return a === 'Noch ohne Personen' ? 1 : b === 'Noch ohne Personen' ? -1 : a.localeCompare(b, 'de'); });
    return '<section class="karte polster cl-teamwahl" id="cl-phasen" aria-labelledby="ctw-titel"><div class="ctw-kopf"><h2 id="ctw-titel">Team wählen</h2>' +
      '<div class="filterfeld">' + icon('suche') + '<label class="unsichtbar" for="clTSuche">Team suchen</label><input id="clTSuche" type="search" data-feld="clTSuche" value="' + esc(ui.clTSuche || '') + '" placeholder="Team, Unternehmen oder Gerät"></div>' +
      '<a class="btn ' + (wahl === 'alle' ? 'primaer' : 'sekundaer') + ' klein" href="' + clLink('Ausstattung', '', 'alle') + '"' + (wahl === 'alle' ? ' aria-current="true"' : '') + '>' + icon('liste') + 'Alle ' + LISTEN.teams.length + ' Teams</a></div>' +
      (namen.length ? namen.map(function (f) {
        return '<div class="ctw-gruppe" data-key="ctw-' + esc(f) + '"><h3>' + esc(f) + ' <span class="zahl">' + gr[f].length + '</span></h3><ul class="ctw-teams">' + gr[f].map(function (t) {
          var v = L.vorlage(d, t), an = wahl === t;
          return '<li data-key="ctw-' + esc(t) + '"><a class="ctw-team' + (an ? ' an' : '') + '" href="' + clLink('Ausstattung', '', t) + '"' + (an ? ' aria-current="true"' : '') + '><strong>' + esc(t) + '</strong><span>' + esc(v.geraet || 'Kein Gerät') + '</span></a></li>';
        }).join('') + '</ul></div>';
      }).join('') : '<p class="hinweis">Zu „' + esc(ui.clTSuche) + '“ gibt es kein Team. <button type="button" class="link-knopf" data-akt="setze" data-pfad="clTSuche" data-wert="">Suche leeren</button></p>') + '</section>';
  }
  function clKarten(karten, wahl, alleText, team) {
    return '<div class="phasen-box cl-phasen' + (team ? ' cl-teams' : '') + '" id="cl-phasen"><ol class="phasen" aria-label="Erst auswählen, dann einstellen">' + karten.map(function (x, i) {
      var an = wahl === x.key;
      return '<li class="phase' + (an ? ' gewaehlt' : '') + '" data-key="clk-' + esc(x.key) + '"><a href="' + x.href + '"' + (an ? ' aria-current="true"' : '') + '>' + (team ? '' : '<span class="phase-nr">' + (i + 1) + '</span>') + '<span class="phase-text"><strong>' + esc(x.name) + '</strong>' +
        '<span class="cl-satz">' + esc(x.satz) + '</span><span class="phase-stand">' + x.stand + '</span></span></a></li>';
    }).join('') + '<li class="phase alle' + (wahl === 'alle' ? ' gewaehlt' : '') + '" data-key="clk-alle"><a href="' + karten.alleHref + '"' + (wahl === 'alle' ? ' aria-current="true"' : '') + '><span class="phase-nr">' + icon('liste') + '</span><span class="phase-text"><strong>' + alleText + '</strong><span class="cl-satz">Für alle, die doch die ganze Liste wollen.</span><span class="phase-stand">' + karten.alleStand + '</span></span></a></li></ol></div>';
  }
  function clZeile(art, t, i) {
    return '<li class="vorlage' + (t.aktiv ? '' : ' aus') + '" data-key="' + art + t.key + '">' +
      '<button type="button" class="schalter' + (t.aktiv ? ' an' : '') + '" role="switch" aria-checked="' + t.aktiv + '" aria-label="' + esc(t.text) + (t.aktiv ? ' ausschalten' : ' einschalten') + '" data-akt="clSchalter" data-nr="' + i + '"><span></span></button>' +
      '<div class="vorlage-mitte"><strong>' + esc(t.text) + '</strong><span class="schritt-meta">' + pille(WER_LANG[t.wer], t.wer) + (t.pflicht ? pflichtKnopf(t.pflicht, t.text) : '') + (t.wo === 'Kenjo' ? '<span class="ort-kenjo">in Kenjo erledigen</span>' : '') +
        (t.bed ? '<span class="bedingung">' + LISTEN.bedingung[t.bed] + '</span>' : '') + (t.aktiv ? '' : '<span class="bedingung">ausgeschaltet</span>') + '</span>' +
        (t.hilfe ? '<span class="vorlage-warum"><b>Warum?</b> ' + esc(t.hilfe) + '</span>' : '') + '</div>' +
      '<div class="tage">' +
        '<button type="button" class="rund klein" data-akt="clTage" data-nr="' + i + '" data-um="-1" aria-label="' + esc(t.text) + ': einen Tag früher">' + icon('minus') + '</button>' +
        '<span class="tage-text">' + L.wannText(t) + '</span>' +
        '<button type="button" class="rund klein" data-akt="clTage" data-nr="' + i + '" data-um="1" aria-label="' + esc(t.text) + ': einen Tag später">' + icon('plus') + '</button>' + '</div></li>';
  }
  function sChecklisten() {
    var art = L.CL_ARTEN.indexOf(ui.clTab) >= 0 || ui.clTab === 'Ausstattung' ? ui.clTab : 'Eintritt';
    if (art === 'Ausstattung') return sAusstattung();
    var basis = L.clBasis(art), schritte = L.clSchritte(d, art), phasen = L.clPhasen(d, art), wahl = L.clWahl(phasen, ui.clPhase);
    var laufend = d.vorgaenge.filter(function (v) { return v.art === basis && L.stand(d, v).offen > 0; }).length;
    var bezug = { Eintritt: 'ersten Arbeitstag', Austritt: 'letzten Arbeitstag', Wechsel: 'Tag des Wechsels' }[basis];
    var karten = phasen.map(function (x) { return { key: x.key, name: x.name, satz: x.satz, href: clLink(art, x.key), stand: schritteWort(x.anzahl) + (x.pflicht ? ', davon ' + x.pflicht + ' Pflicht' : '') + (x.aus ? ' · ' + x.aus + ' aus' : '') }; });
    karten.alleHref = clLink(art, 'alle');
    karten.alleStand = schritteWort(schritte.filter(function (x) { return x.t.aktiv; }).length) + ', davon ' + schritte.filter(function (x) { return x.t.aktiv && x.t.pflicht; }).length + ' Pflicht';
    var sortiert = function (drin) { return drin.slice().sort(function (a, b) { var o = { meldung: 0, '': 1, probezeit: 2 }; return (o[a.t.ab || ''] - o[b.t.ab || '']) || (a.t.tage - b.t.tage) || (a.i - b.i); }); };
    var zeigen = (wahl === 'alle' ? phasen : phasen.filter(function (x) { return x.key === wahl; })).map(function (ph) {
      var drin = sortiert(schritte.filter(function (x) { return x.t.phase === ph.key; }));
      return (wahl === 'alle' ? '<li class="gruppe ph-kopf" data-key="clph-' + art + ph.key + '"><span>' + esc(ph.name) + '</span><span class="ph-zeit">' + schritteWort(ph.anzahl) + '</span></li>' : '') + drin.map(function (x) { return clZeile(basis, x.t, x.i); }).join('');
    }).join('');
    var gewaehlt = phasen.filter(function (x) { return x.key === wahl; })[0];
    return kopf('Checklisten', 'Wähl oben die Checkliste und darunter die Phase. Dann stellst du nur die Schritte dieser Phase ein.', '<button type="button" class="btn sekundaer" data-akt="clStandard">' + icon('reset') + 'Standard wiederherstellen</button>') +
      clTabs() +
      (art === 'Schülerpraktikum' ? '<div class="meldung info">' + icon('info') + '<span>Das Schülerpraktikum nutzt die Checkliste des Eintritts. Hier stehen nur die Schritte, die dafür gelten. Was du hier änderst, gilt auch beim Eintritt.</span></div>' : '') +
      clKarten(karten, wahl, 'Alle Phasen') +
      '<section class="karte cl-liste" aria-labelledby="cl-titel"><header class="karte-kopf"><div><h2 id="cl-titel">' + (gewaehlt ? esc(gewaehlt.name) : 'Alle Phasen') + '</h2><p>' + (gewaehlt ? esc(gewaehlt.satz) + ' ' : '') +
        'Änderungen gelten sofort für alle Zeitpläne' + (laufend ? ', auch für ' + (laufend === 1 ? 'den einen laufenden ' + basis : 'die ' + laufend + ' laufenden ' + (basis === 'Wechsel' ? 'Wechsel' : basis + 'e')) : '') + '. Gezählt wird ab dem ' + bezug + '. Mit dem Schalter nimmst du einen Schritt heraus, mit Minus und Plus verschiebst du ihn um einen Tag.</p></div></header>' +
        (zeigen ? '<ul class="vorlagen">' + zeigen + '</ul>' : leer('liste', 'In dieser Phase gibt es keinen Schritt.')) + '</section>';
  }


  /* Welche laufenden Vorgänge trifft eine Änderung an der Checkliste? */
  function clBetroffen(art, key) {
    return d.vorgaenge.filter(function (v) { return v.art === art && !v.done[key] && L.stand(d, v).offen > 0; }).map(function (v) { return L.name(d, v.pid); });
  }

  /* ---------- Seite: Entwürfe ---------- */
  var E_SEITE = { e: 'eintritt', a: 'austritt', x: 'wechsel' }, E_ART = { e: 'Eintritt', a: 'Austritt', x: 'Wechsel' }, E_ICON = { e: 'eintritt', a: 'austritt', x: 'wechsel' };
  /* Rechnet für einen Entwurf, der gerade nicht offen ist, was noch fehlt. Dafür liegt er kurz im Formular und danach ist alles wie vorher. */
  function mitEntwurf(n, fn) {
    var alt = ui[n.art], altV = ui[n.art + 'Versuch'], aus;
    ui[n.art] = Object.assign(F_LEER[n.art](), n.f); ui[n.art + 'Versuch'] = n.v || {};
    try { aus = fn(); } finally { ui[n.art] = alt; ui[n.art + 'Versuch'] = altV; }
    return aus;
  }
  function entwurfStand(n) {
    return mitEntwurf(n, function () {
      var cfg = FORM[n.art], fehl = fehlListe(n.art), alle = 0, f = ui[n.art];
      Object.keys(cfg.felder).forEach(function (k) { alle += cfg.felder[k].filter(function (x) { return x !== 'doppelt' && x !== 'nichts'; }).length; });
      var pflicht = Math.max(fehl.length, n.art === 'e' ? 9 : (n.art === 'a' ? 4 : 3));
      var p = L.person(d, f.pid), sp = n.art !== 'e' && p ? sperre(p, E_ART[n.art]) : null;
      return { fehl: fehl, prozent: Math.max(5, Math.round(100 * (1 - fehl.length / pflicht))), step: f.step || 1, von: cfg.namen.length, schritt: cfg.namen[(f.step || 1) - 1], name: entwurfName(n.art, f), sperre: sp, weg: n.art !== 'e' && f.pid && !p };
    });
  }
  /* Aus der Kennung des Feldes wird wieder sein Name, etwa „Team“. */
  function feldName(n) {
    var key = String(n.feld || '').split('-').pop(), lab = FORM[n.art].label[key];
    return lab || '';
  }
  function wannText(n) {
    var am = n.am || n.seit || HEUTE, t = L.tage(am);
    return (t === 0 ? 'heute' : (t === -1 ? 'gestern' : 'am ' + L.de(am))) + (n.zeit ? ' um ' + n.zeit + ' Uhr' : '');
  }
  function entwurfListe() { return leseEntwuerfe().liste.slice().sort(function (a, b) { var x = (a.am || a.seit || '') + (a.zeit || ''), y = (b.am || b.seit || '') + (b.zeit || ''); return x < y ? 1 : (x > y ? -1 : (b.ms || 0) - (a.ms || 0)); }); }

  /* Wer hat den Entwurf angefangen? Daran hängt, wer ihn sieht. */
  function entwurfVon() { var si = rolle(); return { anzeige: si.anzeige, pid: si.pid, unternehmen: si.unternehmen }; }
  /* Personal und Geschäftsführung sehen alle Entwürfe. Alle anderen nur die eigenen. Ein angefangener Austritt bleibt so vertraulich. */
  function entwurfSichtbar(n) {
    var si = rolle(), v = n.von || { anzeige: 'Personal' };
    if (si.anzeige === 'Personal' || si.anzeige === 'Geschaeftsfuehrung') return true;
    return v.anzeige === si.anzeige && (v.pid || 0) === si.pid && (v.unternehmen || '') === si.unternehmen;
  }
  function sichtbareEntwuerfe() { return entwurfListe().filter(entwurfSichtbar); }
  function entwurfDarfAuf(n, st) { return darfSeite(E_SEITE[n.art]) && !st.weg && !st.sperre; }
  function entwurfBalken(st) {
    return '<span class="balken" role="img" aria-label="' + (st.fehl.length ? st.prozent + ' Prozent ausgefüllt' : 'Alle Pflichtangaben sind da') + '"><span class="' + (st.fehl.length ? '' : 'voll') + '" style="width:' + (st.fehl.length ? st.prozent : 100) + '%"></span></span>';
  }
  function entwurfFehlt(n, st) { return st.fehl.length ? fehlWort(st.fehl.length).replace(' noch', '') : 'Alles da, bereit zum ' + (n.art === 'e' ? 'Anlegen' : 'Melden'); }
  /* Ein Entwurf als Zeile in den Vorgängen: gestrichelter Rand, Stand in Prozent, was fehlt und wann zuletzt bearbeitet. */
  function entwurfZeile(n) {
    var st = entwurfStand(n), feld = feldName(n), darf = entwurfDarfAuf(n, st), gf = rolle().anzeige === 'Geschaeftsfuehrung';
    var wo = st.von > 1 ? 'Schritt ' + st.step + ' von ' + st.von + ', ' + st.schritt : '';
    if (feld && feld === st.schritt) wo = 'Schritt ' + st.step + ' von ' + st.von;
    var bei = feld ? 'Zuletzt bei „' + esc(feld) + '“' + (wo ? ' · ' + esc(wo) : '') : esc(wo);
    var warn = st.weg ? 'Die Person gibt es nicht mehr. Du kannst den Entwurf nur noch verwerfen.' : (st.sperre ? st.sperre.text : '');
    var fehlt = st.fehl.length ? '<span>' + entwurfFehlt(n, st) + '</span><span class="z-klein">' + esc(st.fehl.slice(0, 3).map(function (x) { return x.label; }).join(', ')) + (st.fehl.length > 3 ? ' und ' + (st.fehl.length - 3) + ' weitere' : '') + '</span>' : '<span class="gruen">' + icon('haken') + entwurfFehlt(n, st) + '</span>';
    return '<li class="entwurf-eintrag" data-key="' + esc(n.id) + '"><div class="zeile vorgang-zeile entwurf-zeile' + (darf ? ' klickbar' : '') + '"' + (darf ? ' data-akt="entwurfAuf" data-id="' + esc(n.id) + '"' : '') + '>' +
      '<span class="entwurf-bild t-' + TON[E_ART[n.art]] + '">' + icon(E_ICON[n.art]) + '</span>' +
      '<span class="z-haupt">' + (darf ? '<button type="button" class="entwurf-name" data-akt="entwurfAuf" data-id="' + esc(n.id) + '">' + esc(st.name) + '<span class="unsichtbar">, Entwurf, weitermachen</span></button>' : '<strong>' + esc(st.name) + '</strong>') +
        '<span>' + (bei || 'Gerade angefangen') + (n.beispiel ? ' · Beispiel' : '') + '</span></span>' +
      '<span class="z-art">' + pille('Entwurf', 'Entwurf') + '<span class="z-datum">' + E_ART[n.art] + ' · zuletzt bearbeitet ' + wannText(n) + '</span><span class="phase-marke entwurf">Phase: Entwurf</span></span>' +
      '<span class="z-naechste"><span class="z-klein">Was noch fehlt</span>' + fehlt + (warn ? '<span class="entwurf-warn">' + icon('warn') + '<span>' + esc(warn) + '</span></span>' : '') + '</span>' +
      '<span class="z-stand">' + entwurfBalken(st) + '<span>' + (st.fehl.length ? st.prozent + ' % ausgefüllt' : 'Vollständig') + '</span>' +
        (gf ? '' : '<button type="button" class="btn still gefahr-text klein entwurf-weg" data-akt="entwurfWeg" data-id="' + esc(n.id) + '" aria-label="' + esc(st.name) + ' verwerfen">' + icon('muell') + 'Verwerfen</button>') + '</span>' +
      (darf ? icon('pfeil', 'weiter') : '<span></span>') + '</div></li>';
  }
  /* Ein Entwurf als Karte auf der Übersicht, zwischen den laufenden Vorgängen. */
  function entwurfKarte(n) {
    var st = entwurfStand(n), darf = entwurfDarfAuf(n, st), tag = darf ? 'button' : 'div';
    return '<li data-key="ek-' + esc(n.id) + '"><' + tag + (darf ? ' type="button" data-akt="entwurfAuf" data-id="' + esc(n.id) + '"' : '') + ' class="mensch mensch-entwurf">' +
      '<span class="avatar mittel entwurf-bild t-' + TON[E_ART[n.art]] + '" aria-hidden="true">' + icon(E_ICON[n.art]) + '</span>' +
      '<span class="mensch-text"><span class="mensch-art m-neutral">Entwurf</span><strong>' + esc(st.name) + '</strong><span class="mensch-wann">' + entwurfFehlt(n, st) + '</span>' +
      '<span class="mensch-unter">Zuletzt bearbeitet ' + wannText(n) + '</span><span class="phase-marke entwurf"><span class="unsichtbar">Phase: </span>Entwurf</span>' +
      '<span class="termin-stand">' + entwurfBalken(st) + '<span>' + (st.fehl.length ? st.prozent + ' %' : 'Vollständig') + '</span></span></span></' + tag + '></li>';
  }
  var NEU_LINKS = '<a class="btn sekundaer" href="#/eintritt" data-akt="entwurfNeu" data-art="e">' + '{e}Neuer Eintritt</a><a class="btn sekundaer" href="#/austritt" data-akt="entwurfNeu" data-art="a">{a}Austritt melden</a><a class="btn sekundaer" href="#/wechsel" data-akt="entwurfNeu" data-art="x">{x}Wechsel melden</a>';
  function neuLinks() { return NEU_LINKS.replace('{e}', icon('eintritt')).replace('{a}', icon('austritt')).replace('{x}', icon('wechsel')); }

  /* ---------- Ungespeicherte Eingaben ---------- */
  function formJson(s) {
    s = s || route.seite;
    if (s === 'eintritt') return JSON.stringify(Object.assign({}, ui.e, { step: 0 }));
    if (s === 'austritt') return JSON.stringify(Object.assign({}, ui.a, { step: 0 }));
    if (s === 'wechsel') return JSON.stringify(ui.x);
    if (s === 'geraete') return ui.gNeu ? JSON.stringify(Object.assign({}, ui.gNeu, { versuch: false })) : '';
    return '';
  }
  function ungespeichert() {
    if (route.seite === 'geraete') return !!ui.gNeu && formJson() !== ui.gEingang;
    return false;
  }
  function formGeaendert() { return !!FORMULARE[route.seite] && formJson() !== ui.eingang && angefangen(ui[{ eintritt: 'e', austritt: 'a', wechsel: 'x' }[route.seite]], F_LEER[{ eintritt: 'e', austritt: 'a', wechsel: 'x' }[route.seite]]); }
  function zielSeite(h) { var t = decodeURI(h).replace(/^#\/?/, '').split('?')[0].split('/')[0]; return SEITEN[t] ? t : 'uebersicht'; }
  /* Fragt nach, bevor angefangene Eingaben liegen bleiben. */
  function fragVerlassen(ziel) {
    var st = route.seite, weg = function () { ui.darfWeg = true; geheZu(ziel); };
    if (st === 'geraete') {
      frage({ titel: 'Gerät nicht speichern?', text: 'Du hast ein Gerät angefangen und noch nicht gespeichert. Wenn du die Seite verlässt, gehen diese Eingaben verloren.', okLabel: 'Verwerfen und gehen', neinLabel: 'Hier bleiben', gefahr: true, ok: function () { ui.gNeu = null; weg(); } });
      return;
    }
  }

  /* ---------- Zeichnen ---------- */
  var SEITEN = { meinedaten: sMeineDaten, anleitung: sAnleitung, stellen: sStellen, stelle: sStelle, anmelden: sAnmelden, uebersicht: sUebersicht, vorgaenge: sVorgaenge, vorgang: sVorgang, kalender: sKalender, personen: sPersonen, person: sPerson, eintritt: sEintritt, austritt: sAustritt, wechsel: sWechsel, geraete: sGeraete, wiederkehrend: sWiederkehrend, checklisten: sChecklisten, einstellungen: sEinstellungen, fragebogen: sFragebogen };
  var FORMULARE = { eintritt: 1, austritt: 1, wechsel: 1 };
  /* Während gezeichnet wird, darf kein zweites Zeichnen dazwischenkommen, etwa wenn ein Feld beim Umbau den Fokus verliert. */
  var zeichnet = false, zeichneNochmal = false;
  function zeichne(neu) {
    if (zeichnet) { zeichneNochmal = true; return; }
    zeichnet = true;
    try { zeichneJetzt(neu); } finally { zeichnet = false; }
    if (zeichneNochmal) { zeichneNochmal = false; zeichne(); }
  }
  function zeichneJetzt(neu) {
    if (FORMULARE[route.seite]) speichereEntwurf();
    if (!angemeldet()) { if (route.seite !== 'anmelden') { location.hash = '#/anmelden'; return; } }
    else if (route.seite === 'anmelden') { location.hash = rolle().rolle === 'Neu' ? '#/fragebogen' : (rolle().rolle === 'Mitarbeitende' ? '#/person/' + rolle().pid : '#/uebersicht'); return; }
    else if (rolle().rolle === 'Neu' && route.seite !== 'meinedaten' && (route.seite !== 'fragebogen' || route.id)) { location.hash = '#/fragebogen'; return; }
    else if (rolle().rolle === 'Mitarbeitende' && route.seite !== 'meinedaten' && (route.seite !== 'person' || Number(route.id) !== rolle().pid)) { location.hash = '#/person/' + rolle().pid; return; }
    var html = !angemeldet() ? sAnmelden() : (darfSeite(route.seite) ? (SEITEN[route.seite] || sUebersicht)() : sGesperrt());
    var ziel = $('ansicht');
    if (neu) { ziel.innerHTML = '<div class="seiteninhalt einblenden">' + html + '</div>'; }
    else { var t = document.createElement('div'); t.innerHTML = '<div class="seiteninhalt">' + html + '</div>'; gleicheAb(ziel, t); }
    ui.frisch = '';
    zeichneRahmen();
    dpNachZeichnen();
  }
  function zeichneModal() {
    var m = ui.modal, ort = $('modal');
    if (!m) { ort.innerHTML = ''; document.body.classList.remove('modal-offen'); return; }
    ort.innerHTML = '<div class="modal-hintergrund" data-akt="modalZu"></div><div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-titel" aria-describedby="modal-text">' +
      '<h2 id="modal-titel">' + esc(m.titel) + '</h2><p id="modal-text">' + esc(m.text) + '</p>' + (m.inhalt || '') +
      '<div class="modal-fuss' + (m.dritt ? ' drei' : '') + '">' + (m.dritt ? '<button type="button" class="btn still gefahr-text" data-akt="modalDritt">' + esc(m.dritt.label) + '</button>' : '') + (m.nurOk ? '' : '<button type="button" class="btn sekundaer" data-akt="modalZu">' + (m.neinLabel || 'Abbrechen') + '</button>') + '<button type="button" class="btn ' + (m.gefahr ? 'gefahr' : 'primaer') + '" data-akt="modalOk" id="modal-ok">' + esc(m.okLabel) + '</button></div></div>';
    document.body.classList.add('modal-offen');
    (ort.querySelector('select, input') || $('modal-ok')).focus();
  }
  function frage(m) { ui.modal = m; ui.modalZurueck = document.activeElement; zeichneModal(); }
  function modalZu() { var z = ui.modalZurueck; ui.modal = null; zeichneModal(); if (z && document.body.contains(z)) z.focus(); }

  /* Kurze Meldung unten. Mit „Rückgängig“, wenn sich der Schritt zurücknehmen lässt. */
  var toastUhr, toastZurueck = null;
  function toastWeg() { var ort = $('toast'), t = ort.firstChild; toastZurueck = null; if (t) { t.classList.add('weg'); setTimeout(function () { if (ort.firstChild === t) ort.innerHTML = ''; }, 250); } }
  function toastStart(ms) { clearTimeout(toastUhr); toastUhr = setTimeout(toastWeg, ms); }
  function toast(text, ton, zurueck) {
    var ort = $('toast');
    toastZurueck = zurueck || null;
    ort.innerHTML = '<div class="toast ' + (ton || 'ok') + '">' + icon(ton === 'info' ? 'info' : 'haken') + '<span>' + esc(text) + '</span>' +
      (zurueck ? '<button type="button" class="toast-undo" data-akt="toastUndo">' + icon('undo') + 'Rückgängig</button>' : '') +
      '<button type="button" class="toast-zu" data-akt="toastZu" aria-label="Meldung schließen">' + icon('x') + '</button></div>';
    toastStart(zurueck ? 8000 : 4500);
  }
  /* Merkt sich den Stand vor einer Änderung. Damit lässt sich jede Aktion zurücknehmen. */
  function merke() { return JSON.stringify(d); }
  function zurueckAuf(stand, hash) {
    return function () { var si = d.sicht; d = JSON.parse(stand); if (si) d.sicht = si; else delete d.sicht; speichern(); ui.neuV = 0; ui.neuG = ''; if (hash) geheZu(hash); else zeichne(); toast('Zurückgenommen. Alles ist wieder wie vorher.', 'info'); };
  }
  function feier() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var ring = $('ring'); if (!ring) return;
    var r = ring.getBoundingClientRect(), box = document.createElement('div');
    box.className = 'konfetti'; box.style.left = (r.left + r.width / 2) + 'px'; box.style.top = (r.top + r.height / 2) + 'px';
    var farben = ['var(--akzent)', 'var(--ok)', '#f2b84b', 'var(--akzent-text)', '#e8789a'];
    for (var i = 0; i < 22; i++) {
      var s = document.createElement('span'), w = Math.random() * Math.PI * 2, weit = 50 + Math.random() * 90;
      s.style.setProperty('--x', Math.cos(w) * weit + 'px'); s.style.setProperty('--y', (Math.sin(w) * weit - 30) + 'px'); s.style.setProperty('--d', Math.round(Math.random() * 540 - 270) + 'deg');
      s.style.background = farben[i % farben.length]; s.style.animationDelay = Math.round(Math.random() * 120) + 'ms';
      box.appendChild(s);
    }
    document.body.appendChild(box); setTimeout(function () { box.remove(); }, 1600);
  }
  function geheZu(hash) { if (location.hash === hash) seitenwechsel(); else location.hash = hash; }
  function zumFehler() {
    var f = $('ansicht').querySelector('[aria-invalid="true"], .feld.hat-fehler .wahl-knopf');
    if (f) { f.focus(); f.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function neueStufe() { zeichne(); var leiste = (window.innerWidth || 1200) < 760 ? document.querySelector('#ansicht .stufen') : null; /* Am Handy bis zur Schrittleiste, damit das Formular gleich im Blick ist. */ if (leiste) leiste.scrollIntoView({ block: 'start' }); else window.scrollTo({ top: 0, behavior: 'smooth' }); var h = $('stufe-titel'); if (h) h.focus({ preventScroll: true }); }

  /* ---------- Was nach einer Eingabe mitgezogen wird ---------- */
  function nachSetzen(pfad, wert) {
    var e = ui.e, a = ui.a, x = ui.x, p;
    if (pfad === 'pSuche' || pfad === 'pSort' || pfad === 'pGruppe') {
      var pf = pFilter(); if (pfad === 'pSort') pf.sort = wert; if (pfad === 'pGruppe') pf.gruppe = wert;
      pSetze(pf, pfad !== 'pSuche'); return;
    }
    if (pfad === 'oU' || pfad === 'oT') {
      if (pfad === 'oU' && ui.oT && !d.personen.some(function (pp) { return pp.team === ui.oT && (!ui.oU || pp.unternehmen === ui.oU); })) ui.oT = '';
      orgInAdresse(); return;
    }
    if (pfad === 'gp') {
      var gv = route.seite === 'vorgang' ? findeV(route.id) : null; ui.gpVid = gv ? gv.id : 0;
      if (gv && L.vertraulich(gv) && istPersonal() && (wert === '' || (L.gueltig(wert) && wert >= HEUTE)) && gv.vertraulich.geplant !== wert) {
        gv.vertraulich.geplant = wert; gv.verlauf.push([HEUTE, wert ? 'Bekanntgabe geplant am ' + L.de(wert) : 'Geplante Bekanntgabe entfernt', rolleWer()]); speichern();
      }
      return;
    }
    if (pfad.indexOf('s.') === 0) {
      if (pfad === 's.unternehmen' && wert && !ui.s.buero) ui.s.buero = L.stammbuero(d, wert);
      if (pfad === 's.art' && wert) ui.s.stunden = R.standardStunden(wert, vollzeit());
      sMerken(); return;
    }
    if (pfad.indexOf('f.') === 0) {
      var rec = fbRec(ui.fPid);
      if (rec) { rec.angefangen = true; ui.fZeit = uhr(); if (pfad === 'f.svKeine' && wert) { rec.werte.svNummer = ''; } speichern(); }
      return;
    }
    if (pfad === 'e.art') {
      var ea = R.art(wert);
      e.typ = ea ? ea.typ : ''; e.stunden = R.standardStunden(wert, vollzeit()); e.probezeit = ea ? ea.probe : 6;
      e.tageZahl = wert === 'werkstudent' || wert === 'minijob' ? 2 : 5; e.verteilung = 'frei'; e.tage = []; e.jeTag = {}; e.jeTagAn = false; e.jeTagEigen = false; e.urlaub = urlaubStandard();
      e.befristet = wert === 'praktikum' || wert === 'schuelerpraktikum' ? true : (wert === 'azubi' ? false : e.befristet);
      if (wert !== 'praktikum') e.praktikumArt = '';
    }
    if (pfad === 'e.tageZahl' && e.verteilung === 'fest' && e.tage.length !== wert) { e.tage = R.tageVorschlag(wert); e.jeTag = {}; }
    if (pfad === 'e.verteilung' && wert === 'fest' && !e.tage.length) e.tage = R.tageVorschlag(e.tageZahl);
    if (pfad === 'x.neu.stunden' && x.pid) {
      var xp = L.person(d, x.pid), xa = x.neu.art || (xp ? xHeute(xp, 'art') : ''), xv = vollzeit(), xn = Number(wert) || 0;
      ui.xArtAuto = '';
      if (xa === 'teilzeit' && xn >= xv) { x.neu.art = 'vollzeit'; ui.xArtAuto = 'Mit ' + R.zahlText(xn) + ' Std. ist das Vollzeit. Die Beschäftigungsart steht jetzt auf „Vollzeit“.'; }
      else if (xa === 'vollzeit' && xn > 0 && xn < xv) { x.neu.art = 'teilzeit'; ui.xArtAuto = 'Mit ' + R.zahlText(xn) + ' Std. ist das Teilzeit. Die Beschäftigungsart steht jetzt auf „Teilzeit“.'; }
    }
    if (pfad === 'x.neu.art') { ui.xArtAuto = ''; var xs = R.stundenPruefung(wert, x.neu.stunden, { vollzeit: vollzeit() }); if (!xs.ok) x.neu.stunden = R.standardStunden(wert, vollzeit()); if (x.neu.stunden / (x.neu.tageZahl || 5) > 10) x.neu.tageZahl = 5; }
    if (/^e\.jeTag\.\d$/.test(pfad)) e.jeTagEigen = true;
    if (pfad === 'e.schulTageZahl' && e.schultage.length > wert) e.schultage = e.schultage.slice(0, wert);
    if (['e.stunden', 'e.tageZahl', 'e.tage', 'e.verteilung', 'e.jeTagAn', 'e.schulForm', 'e.schultage', 'e.schulTageZahl'].indexOf(pfad) >= 0) eAutoVerteilen();
    if (pfad === 'e.vorname' || pfad === 'e.nachname') e.doppeltOk = false;
    /* Ohne Büro im Land geht nur Homeoffice. Das zuständige Büro folgt dem Unternehmen, solange Personal es nicht selbst gewählt hat. */
    if (pfad === 'e.buero') e.bueroEigen = true;
    if (pfad === 'e.land' || pfad === 'e.modell' || pfad === 'e.unternehmen') {
      if (!L.buerosFuer(e.land).length && e.modell && e.modell !== 'Homeoffice') e.modell = 'Homeoffice';
      var vorOrt = e.modell && e.modell !== 'Homeoffice' && L.buerosFuer(e.land).length;
      if (!e.bueroEigen || !e.buero || (vorOrt && !L.bueroPasst(e.land, e.buero))) { e.buero = L.bueroVorschlag(d, e.unternehmen, e.land, e.modell); e.bueroEigen = false; }
    }
    if (pfad === 'a.pid') {
      p = L.person(d, wert);
      a.zugriff = p && p.chef ? p.chef : 0; a.dateien = a.zugriff; a.geraete = {};
      if (p) d.geraete.forEach(function (g) { if (g.pid === p.id) a.geraete[g.id] = true; });
    }
    if (pfad === 'x.pid') { p = L.person(d, wert); x.neu = p ? { unternehmen: p.unternehmen, team: p.team, position: p.position, chef: p.chef || 0, modell: p.modell, buero: L.bueroVon(d, p), bueroGrund: p.bueroGrund || '', art: R.artVon(p, vollzeit()), stunden: Number(p.stunden) || 0, tageZahl: tageVon(p) } : leerX().neu; }
    if ((pfad === 'x.neu.modell' || pfad === 'x.neu.unternehmen') && x.pid) { var xp = L.person(d, x.pid); if (xp && x.neu.modell !== 'Homeoffice' && L.buerosFuer(xp.land).length && !L.bueroPasst(xp.land, x.neu.buero)) x.neu.buero = L.bueroVorschlag(d, x.neu.unternehmen, xp.land, x.neu.modell); }
    if (pfad === 'vTab' || pfad === 'clTab') ui.vWer = 'Alle';
  }

  /* ---------- Aktionen ---------- */
  function hake(vid, key, wer) {
    var v = findeV(vid); if (!v) return;
    var t = L.aufgaben(d, v).filter(function (q) { return q.key === key; })[0]; if (!t) return;
    var vorher = merke(), schluessel = v.id + '-' + key, jetzt = !v.done[key];
    if (jetzt) { v.done[key] = HEUTE; v.verlauf.push([HEUTE, 'Erledigt: ' + t.text, wer]); ui.frisch = schluessel; }
    else { delete v.done[key]; v.verlauf.push([HEUTE, 'Wieder geöffnet: ' + t.text, wer]); }
    ui.gehalten[schluessel] = true;
    /* Beim Wechsel ändern sich die Angaben der Person erst, wenn die IT sie in Kontor einträgt. */
    if (v.art === 'Wechsel' && key === 'attribute' && v.d.neu) {
      var p = L.person(d, v.pid);
      if (p && jetzt) { Object.assign(p, v.d.neu); v.d.angewendet = true; }
      else if (p && v.d.angewendet) { Object.assign(p, v.d.alt); v.d.angewendet = false; }
    }
    /* Zeitplan und Geräteliste gehören zusammen: Der Schritt zieht den Status des Geräts mit. */
    var gp = d.geraete.filter(function (g) { return g.pid === v.pid; });
    if (v.art === 'Eintritt' && key === 'bestellen') gp.forEach(function (g) { if (jetzt && g.status === 'Zu bestellen') g.status = 'Bestellt'; else if (!jetzt && g.status === 'Bestellt') g.status = 'Zu bestellen'; });
    if (v.art === 'Eintritt' && key === 'einrichten') {
      if (jetzt) setzeSchritt(v, 'bestellen', true);
      gp.forEach(function (g) { if (jetzt && (g.status === 'Zu bestellen' || g.status === 'Bestellt')) g.status = 'Vorbereitet'; else if (!jetzt && g.status === 'Vorbereitet') g.status = 'Bestellt'; });
    }
    /* Verschickt: Das Gerät ist unterwegs, bis es in der Geräteliste als angekommen bestätigt ist. */
    if (v.art === 'Eintritt' && key === 'versand') {
      if (jetzt) { setzeSchritt(v, 'bestellen', true); setzeSchritt(v, 'einrichten', true); }
      gp.forEach(function (g) { if (jetzt && (g.status === 'Zu bestellen' || g.status === 'Bestellt' || g.status === 'Vorbereitet')) g.status = 'Unterwegs'; else if (!jetzt && g.status === 'Unterwegs') g.status = 'Vorbereitet'; });
    }
    /* Die Bescheinigung aus dem Eintritt gilt für das Semester, in dem die Person anfängt. */
    if (v.art === 'Eintritt' && key === 'imma') {
      var st = L.person(d, v.pid);
      if (st && jetzt) { st.immaVor = st.immaBis || ''; st.immaBis = L.semester(v.datum > HEUTE ? v.datum : HEUTE).bis; }
      else if (st) st.immaBis = st.immaVor || '';
    }
    if (v.art === 'Austritt' && key === 'rueckgabe' && jetzt) gp.forEach(function (g) { if (g.status === 'Rückgabe offen') { g.status = 'Frei'; g.pid = 0; } });
    speichern(); zeichne();
    var fertig = jetzt && L.stand(d, v).offen === 0;
    if (fertig && route.seite === 'vorgang') feier();
    toast(jetzt ? (fertig ? 'Geschafft. Der ' + v.art + ' von ' + L.name(d, v.pid) + ' ist abgeschlossen.' : 'Erledigt: ' + t.text) : 'Wieder geöffnet: ' + t.text, jetzt ? 'ok' : 'info', zurueckAuf(vorher));
  }
  /* Hakt einen Schritt von der Geräteliste aus ab. Gibt den Text zurück, wenn sich etwas geändert hat. */
  function setzeSchritt(v, key, an) {
    if (!v || !!v.done[key] === an) return '';
    var t = L.aufgaben(d, v).filter(function (q) { return q.key === key; })[0]; if (!t) return '';
    /* Im Verlauf steht, wer wirklich geklickt hat, auch wenn der Schritt einer anderen Rolle gehört. */
    var r = rolle().rolle, wer = r === 'Personal' || r === t.wer || (r === 'Teamleitung' && t.wer === 'Team') ? t.wer : ROLLE_NAME[r];
    if (an) { v.done[key] = HEUTE; v.verlauf.push([HEUTE, 'Erledigt: ' + t.text, wer]); } else { delete v.done[key]; v.verlauf.push([HEUTE, 'Wieder geöffnet: ' + t.text, wer]); }
    return t.text;
  }
  var AKT = {
    haken: function (el) { hake(el.dataset.vid, el.dataset.schritt, rolleWer()); },
    demo: function (el) { var v = findeV(el.dataset.vid); var t = v && L.aufgaben(d, v).filter(function (q) { return q.key === el.dataset.schritt; })[0]; if (t) hake(v.id, t.key, t.wer); },
    erinnern: function (el) {
      var v = findeV(el.dataset.vid); if (!v) return;
      var t = L.aufgaben(d, v).filter(function (q) { return q.key === el.dataset.schritt; })[0]; if (!t) return;
      var vorher = merke();
      d.erinnert[v.id + '-' + t.key] = HEUTE; v.verlauf.push([HEUTE, 'Erinnerung an ' + teamWort(t.wer) + ': ' + t.text, 'Personal']);
      speichern(); zeichne(); toast(teamGross(t.wer) + ' hat eine Erinnerung bekommen: ' + t.text, 'ok', zurueckAuf(vorher));
    },
    setze: function (el) {
      var w = el.dataset.wert; if (el.dataset.typ === 'zahl') w = Number(w); if (el.dataset.typ === 'bool') w = w === 'true';
      setze(ui, el.dataset.pfad, w); ui.beruehrt[el.dataset.pfad] = true; nachSetzen(el.dataset.pfad, w); zeichne();
      var f = $('ansicht').querySelector('input[data-feld="' + el.dataset.pfad + '"]'); if (f && f.value !== String(w)) f.value = w;
      /* Am Handy steht die Liste des Tages unter dem Monat. Nach der Wahl eines Tages kommt sie in den Blick. */
      if (el.dataset.pfad === 'kTag' && el.classList.contains('kal-nr') && (window.innerWidth || 1200) < 760 && $('kal-tag')) $('kal-tag').scrollIntoView({ block: 'nearest' });
    },
    phaseAuf: function (el) { var k = el.dataset.k, zu = ui.zu[k] === undefined ? el.dataset.std === 'true' : ui.zu[k]; ui.zu[k] = !zu; zeichne(); },
    phaseWahl: function (el) {
      var w = el.dataset.wert, neu = '#/vorgang/' + route.id + '?phase=' + w;
      try { history.replaceState(null, '', neu); } catch (err) { /* ohne Verlauf geht es trotzdem */ }
      route.q = new URLSearchParams('phase=' + w); zeichne();
      var b = $('ansicht').querySelector('[data-akt=phaseWahl][data-wert="' + w + '"]'); if (b) { b.focus({ preventScroll: true }); if (b.scrollIntoView) b.scrollIntoView({ block: 'nearest', inline: 'center' }); }
    },
    alleSchritte: function () { ui.vWer = 'Alle'; ui.vPflicht = false; if (route.seite === 'vorgang') { try { history.replaceState(null, '', '#/vorgang/' + route.id + '?phase=alle'); } catch (err) { /* egal */ } route.q = new URLSearchParams('phase=alle'); } zeichne(); },
    kalHeute: function () { ui.kTag = HEUTE; ui.kNur = 'alle'; zeichne(); },
    drucken: function () { window.print(); },
    anlSprung: function (el, e) { if (e) e.preventDefault(); var z = $(el.dataset.ziel); if (z) { var h = z.querySelector('h2'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } z.scrollIntoView({ block: 'start' }); } },
    sichtPersonal: function () { setzeSicht('Personal', 0); },
    umschalten: function (el) { var neu = !lese(ui, el.dataset.pfad); setze(ui, el.dataset.pfad, neu); nachSetzen(el.dataset.pfad, neu); zeichne(); },
    hFilter: function (el) { ui.hFilter = ui.hFilter === el.dataset.wert ? 'alle' : el.dataset.wert; zeichne(); AKT.rolleZu({ dataset: { ziel: 'aufgaben' } }); },
    rolleZu: function (el) { var z = $(el.dataset.ziel); if (z) { z.scrollIntoView({ behavior: 'smooth', block: 'start' }); z.classList.remove('aufblitzen'); void z.offsetWidth; z.classList.add('aufblitzen'); } },
    planVerlaengern: function (el) {
      var p = L.person(d, el.dataset.pid); if (!p) return;
      var vorher = merke();
      p.planBis = L.planVerlaengert(p.planBis); speichern(); zeichne();
      toast('Der Arbeitsplan von ' + p.vorname + ' gilt jetzt bis ' + L.de(p.planBis) + '.', 'ok', zurueckAuf(vorher));
    },
    immaDa: function (el) {
      var p = L.person(d, el.dataset.pid); if (!p) return;
      var vorher = merke(), sem = L.imma(p).naechstes;
      p.immaBis = sem.bis; setzeSchritt(L.offener(d, p.id, 'Eintritt'), 'imma', true); speichern(); zeichne();
      toast('Notiert: Die Bescheinigung von ' + p.vorname + ' für das ' + sem.name + ' liegt vor. Leg sie in Kenjo ab.', 'ok', zurueckAuf(vorher));
    },
    /* Zeigt, warum ein Schritt Pflicht ist, mit Quelle. */
    pflicht: function (el) {
      var q = KP.PFLICHTEN[el.dataset.key]; if (!q) return;
      var v = el.dataset.vid ? findeV(el.dataset.vid) : null, t = v ? L.aufgaben(d, v).filter(function (x) { return x.key === el.dataset.schritt; })[0] : null;
      var zeilen = [];
      if (t) zeilen.push(['Schritt', t.text], ['Bei uns fällig', L.de(t.faellig)]);
      if (t && t.frist) zeilen.push(['Spätestens laut Gesetz', L.de(t.frist)]);
      if (q.frist) zeilen.push(['Frist', q.frist]);
      if (v && el.dataset.key === 'arbeitsuchend') zeilen.push(['Die Person meldet sich bis', L.de(L.fristen.arbeitsuchend(v.datum, L.gemeldet(v)))]);
      if (v && el.dataset.key === 'loeschen') zeilen.push(['Lohnunterlagen bleiben bis', L.de(L.fristen.aufbewahrung(v.datum, 6))], ['Übrige Akte üblich bis', L.de(L.fristen.aufbewahrung(v.datum, 3))]);
      if (v && el.dataset.key === 'nachweis') { var nf = L.fristen.nachweis(v.datum); zeilen.push(['Für diesen Eintritt', L.de(nf.erster) + ', ' + L.de(nf.siebter) + ' und ' + L.de(nf.monat)]); }
      zeilen.push(['Quelle', '<a href="' + esc(q.url) + '" target="_blank" rel="noopener noreferrer">' + esc(q.quelle) + '</a>', true], ['Stand', q.stand || 'Dezember 2026']);
      frage({ titel: q.titel, text: q.grund, okLabel: 'Verstanden', nurOk: true,
        inhalt: dl(zeilen) + '<p class="modal-danach">Das ist keine Rechtsberatung. Die Personalabteilung prüft, was im Einzelfall gilt.</p>', ok: function () { var z = ui.modalZurueck; setTimeout(function () { if (z && document.body.contains(z)) z.focus(); }, 0); } });
    },
    kenjo: function () { toast('Hier öffnet sich später das Profil in Kenjo. Die vertraulichen Daten bleiben dort.', 'info'); },
    zuweisen: function (el) {
      if (!darfSeite('geraete')) return;
      var g = findeG(ui.zuw), p = L.person(d, el.dataset.pid);
      if (!g || !p) { toast('Wähle zuerst ein Gerät aus der Liste.', 'info'); var s = $('f-zuw'); if (s) s.focus(); return; }
      if (darfBekommen(p.id)) { toast(darfBekommen(p.id), 'info'); return; }
      var vorher = merke();
      g.pid = p.id; g.status = 'Ausgegeben'; ui.zuw = ''; speichern(); zeichne(); toast(g.art + ' ' + g.modell + ' ist jetzt bei ' + p.vorname + '.', 'ok', zurueckAuf(vorher));
    },
    /* Eintritt */
    eStufe: function (el) { geheStufe('e', Number(el.dataset.nr)); },
    fStufe: function (el) { geheStufe('f', Number(el.dataset.nr)); speichern(); },
    fZurueck: function () { if (ui.f.step > 1) { geheStufe('f', ui.f.step - 1); speichern(); } },
    fSpaeter: function () {
      speichern();
      if (rolle().rolle === 'Neu') toast('Alles ist gespeichert. Mit deinem Link machst du weiter, wann es passt.', 'ok');
      else { geheZu('#/person/' + ui.fPid); toast('Der Stand ist gespeichert. Du machst im Stammdatenblatt weiter.', 'ok'); }
    },
    fWeiter: function () {
      var w = ui.f, pid = ui.fPid, rec = fbRec(pid), p = L.person(d, pid), neu = rolle().rolle === 'Neu', von = KP.FRAGEBOGEN.schritte.length;
      if (!rec || !p) return;
      if (w.step < von) { geheStufe('f', w.step + 1); speichern(); return; }
      if (fehlListe('f').length) { ui.fVersuch.alle = true; zeichne(); zeigeFehlKasten(); return; }
      frage({ titel: 'Fragebogen absenden?', text: neu ? 'Deine Angaben gehen an die Personalabteilung. Danach kannst du sie hier nicht mehr ändern.' : 'Der Fragebogen von ' + p.vorname + ' ' + p.nachname + ' gilt dann als ausgefüllt. Du prüfst ihn im Stammdatenblatt und gibst ihn frei.', okLabel: 'Absenden', ok: function () {
        if (rec.eingereicht) return;
        rec.eingereicht = HEUTE; rec.zurueck = ''; rec.angefangen = true; rec.quelle = neu ? 'person' : 'papier'; if (!rec.gesendet && !neu) rec.gesendet = HEUTE;
        fbNotiz(pid, neu ? 'Fragebogen ausgefüllt' : 'Fragebogen vom Papier eingetragen', neu ? 'Neue Person' : 'Personal');
        ui.fVersuch = {}; ui.fZeit = ''; speichern();
        if (neu) { zeichne(true); window.scrollTo(0, 0); toast('Danke. Deine Angaben sind bei der Personalabteilung.', 'ok'); }
        else { ui.fbAuf = pid; geheZu('#/person/' + pid); toast('Eingetragen. Jetzt kannst du prüfen und freigeben.', 'ok'); }
      } });
    },
    fbSenden: function (el) {
      var pid = Number(el.dataset.pid), p = L.person(d, pid), rec = fbRec(pid); if (!p || !rec || !istPersonal()) return;
      if (!p.privatMail) { toast('Für ' + p.vorname + ' fehlt die private E-Mail-Adresse. Trag die Angaben selbst ein oder ergänze die Adresse.', 'warn'); return; }
      frage({ titel: 'Fragebogen senden?', text: p.vorname + ' bekommt einen Link, der nur einmal gilt und nach 14 Tagen abläuft.', okLabel: 'Link senden',
        inhalt: dl([['An', p.privatMail], ['Darin', 'Anschrift, Steuer, Sozialversicherung, Bank'], ['Dazu', 'Infoblatt zum Datenschutz']]) + '<p class="modal-danach">Im Prototyp geht keine Mail raus. Sieh dir den Fragebogen oben über „Ansicht als: Neue Person“ an.</p>',
        ok: function () {
          var vorher = merke(), v = fbVorgang(pid);
          rec.gesendet = HEUTE; fbNotiz(pid, 'Fragebogen gesendet', 'Personal'); if (v) { setzeSchritt(v, 'unterlagen', true); ui.gehalten[v.id + '-unterlagen'] = true; }
          speichern(); zeichne(); toast('Der Link ist unterwegs zu ' + p.vorname + '.', 'ok', zurueckAuf(vorher));
        } });
    },
    fbErinnern: function (el) { var p = L.person(d, Number(el.dataset.pid)); if (!p || !istPersonal()) return; fbNotiz(p.id, 'An den Fragebogen erinnert', 'Personal'); speichern(); toast(p.vorname + ' hat eine Erinnerung bekommen (im Prototyp nur angedeutet).', 'ok'); },
    fbFreigeben: function (el) {
      var pid = Number(el.dataset.pid), p = L.person(d, pid), rec = fbRec(pid); if (!p || !rec || !istPersonal() || !rec.eingereicht) return;
      var fo = R.fragebogenFortschritt(rec.werte, fbCtx(p));
      if (!fo.fertig) { toast('Es fehlen noch Angaben. Gib den Fragebogen zurück oder trag sie selbst ein.', 'warn'); return; }
      frage({ titel: 'Angaben freigeben?', text: 'Du bestätigst, dass du die Angaben von ' + p.vorname + ' ' + p.nachname + ' durchgesehen hast.', okLabel: 'Freigeben',
        inhalt: '<p class="modal-danach">Danach trägst du sie in Kenjo ein, und die Lohnbuchhaltung kann anmelden. Geburtsdatum und Mobilnummer stehen dann auch im Stammdatenblatt.</p>',
        ok: function () {
          var vorher = merke(), v = fbVorgang(pid), w = rec.werte, mob = L.mobil(w.mobil, p.land);
          rec.geprueft = HEUTE; p.geburt = w.geburt; if (mob.ok && mob.wert) p.mobil = mob.wert; if (w.privatMail) p.privatMail = L.sauber(w.privatMail); if (w.immaBis) p.immaBis = w.immaBis;
          fbNotiz(pid, 'Fragebogen geprüft und freigegeben', 'Personal'); if (v) { setzeSchritt(v, 'unterlagen', true); setzeSchritt(v, 'fbPruefen', true); }
          ui.fbOffen = {}; speichern(); zeichne(); toast('Freigegeben. Trag die Angaben von ' + p.vorname + ' jetzt in Kenjo ein.', 'ok', zurueckAuf(vorher));
        } });
    },
    fbZurueck: function (el) {
      var pid = Number(el.dataset.pid), p = L.person(d, pid), rec = fbRec(pid); if (!p || !rec || !istPersonal()) return;
      frage({ titel: 'Zur Korrektur zurückgeben?', text: p.vorname + ' kann den Fragebogen dann wieder bearbeiten und noch einmal absenden.', okLabel: 'Zurückgeben',
        inhalt: '<div class="feld modal-feld"><label for="fb-grund">Was soll ' + esc(p.vorname) + ' ändern?</label><textarea id="fb-grund" rows="3" maxlength="300" aria-describedby="fb-grund-hinweis"></textarea><p class="feld-hinweis" id="fb-grund-hinweis">' + esc(p.vorname) + ' liest genau diesen Satz. Schreib hier keine geschützten Angaben hinein.</p><p class="feld-fehler" id="fb-grund-fehler" hidden>Bitte schreib kurz, was nicht stimmt. Sonst weiß ' + esc(p.vorname) + ' nicht, was zu tun ist.</p></div>',
        ok: function () {
        var feld = $('fb-grund'), grund = feld ? feld.value.trim() : '';
        if (feld && !grund) { feld.setAttribute('aria-invalid', 'true'); feld.closest('.feld').classList.add('hat-fehler'); $('fb-grund-fehler').hidden = false; feld.focus(); return false; }
        var vorher = merke(); rec.eingereicht = ''; rec.zurueck = HEUTE; rec.zurueckGrund = grund; fbNotiz(pid, 'Fragebogen zur Korrektur zurückgegeben', 'Personal'); speichern(); zeichne();
        toast(p.vorname + ' kann den Fragebogen wieder bearbeiten.', 'ok', zurueckAuf(vorher));
      } });
    },
    fbZeige: function (el) {
      var pid = Number(el.dataset.pid), k = el.dataset.key, p = L.person(d, pid), f = KP.FRAGEBOGEN.felder[k]; if (!p || !f || !darfSensibel()) return;
      frage({ titel: f.label + ' anzeigen?', text: 'Du siehst gleich die Angabe von ' + p.vorname + ' ' + p.nachname + ' im Klartext. Kontor vermerkt im Verlauf, dass du sie angesehen hast.', okLabel: 'Anzeigen', ok: function () {
        ui.fbOffen[pid + ':' + k] = true; ui.fbAuf = pid; fbNotiz(pid, 'Angesehen: ' + f.label); speichern(); zeichne();
        var b = $('ansicht').querySelector('[data-akt="fbVerdecken"][data-key="' + k + '"]'); if (b) b.focus({ preventScroll: true });
      } });
    },
    fbVerdecken: function (el) { delete ui.fbOffen[el.dataset.pid + ':' + el.dataset.key]; zeichne(); var b = $('ansicht').querySelector('[data-akt="fbZeige"][data-key="' + el.dataset.key + '"]'); if (b) b.focus({ preventScroll: true }); },
    verteilen: function () {
      var e = ui.e; e.jeTag = L.verteile(e.stunden, e.tage, schulTage(e)); e.jeTagEigen = false; ui.beruehrt['e.jeTag'] = true; zeichne();
      toast('Verteilt: ' + R.WOCHENTAGE.filter(function (t) { return e.tage.indexOf(t.k) >= 0; }).map(function (t) { return t.kurz + ' ' + R.zahlText(e.jeTag[t.k]); }).join(', ') + ' Std.', 'ok');
    },
    dpAuf: function (el) { if (ui.dp && ui.dp.pfad === el.dataset.pfad) dpSchliessen(true); else dpOeffnen(el.dataset.pfad); },
    dpZu: function () { dpSchliessen(true); },
    dpTag: function (el) { if (el.getAttribute('aria-disabled') === 'true') return; dpWaehle(el.dataset.wert); },
    dpJahr: function (el) { var p = ui.dp; p.jahr = Number(el.dataset.wert); p.ebene = 'monate'; p.neu = true; zeichne(); },
    dpMonat: function (el) { var p = ui.dp; p.monat = Number(el.dataset.wert); p.ebene = 'tage'; var t = Math.min(Number(p.fokus.slice(8)), Number(L.monatEnde(p.jahr + '-' + ('0' + (p.monat + 1)).slice(-2) + '-01').slice(8))); p.fokus = p.jahr + '-' + ('0' + (p.monat + 1)).slice(-2) + '-' + ('0' + t).slice(-2); p.neu = true; zeichne(); },
    dpEbene: function (el) { ui.dp.ebene = el.dataset.wert; ui.dp.neu = true; zeichne(); },
    dpHoch: function () { var p = ui.dp; p.ebene = p.ebene === 'tage' ? 'monate' : 'jahre'; p.neu = true; zeichne(); },
    dpBlaettern: function (el) { var p = ui.dp, n = Number(el.dataset.wert); if (p.ebene === 'monate') { p.jahr += n / 12; p.neu = false; zeichne(); return; } dpFokus(L.plusMonate(p.jahr + '-' + ('0' + (p.monat + 1)).slice(-2) + '-01', n)); var b = document.querySelector('.dp-k[data-akt=dpBlaettern][data-wert="' + n + '"]'); if (b) b.focus({ preventScroll: true }); },
    dpLeeren: function () { var p = ui.dp; setze(ui, p.pfad, ''); ui.beruehrt[p.pfad] = true; ui.datumFehler[p.pfad] = ''; nachSetzen(p.pfad, ''); dpSchliessen(true); },
    tagUm: function (el) {
      var pfad = el.dataset.pfad, liste = (lese(ui, pfad) || []).slice(), w = Number(el.dataset.wert), i = liste.indexOf(w);
      if (i >= 0) liste.splice(i, 1); else liste.push(w);
      liste.sort(); setze(ui, pfad, liste); ui.beruehrt[pfad] = true; nachSetzen(pfad, liste); zeichne();
    },
    einstellung: function (el) {
      var k = el.dataset.key, w = Number(el.dataset.wert), vorher = merke();
      d.einstellungen = d.einstellungen || { vollzeit: 40, urlaub: 30 }; d.einstellungen[k] = w; speichern(); zeichne();
      toast(k === 'vollzeit' ? 'Vollzeit sind jetzt ' + R.zahlText(w) + ' Std. pro Woche. Das gilt für neue Einträge.' : 'Neue Verträge starten jetzt mit ' + R.zahlText(w) + ' Urlaubstagen.', 'ok', zurueckAuf(vorher));
    },
    wofuer: function (el) { ui.wofuer = ui.wofuer === el.dataset.id ? '' : el.dataset.id; zeichne(); var k = $('ansicht').querySelector('.wofuer-knopf[data-id="' + el.dataset.id + '"]'); if (k) k.focus({ preventScroll: true }); },
    anmelden: function (el) {
      lege(ANMELDUNG, 'ja'); ui.sichtSig = '';
      setzeSicht(el.dataset.rolle, Number(el.dataset.pid) || 0, '');
      if (el.dataset.firma) { d.sicht.unternehmen = el.dataset.firma; speichern(); }
      var r = rolle().rolle; if (r !== 'Neu' && r !== 'Mitarbeitende') geheZu('#/uebersicht');
      ui.sichtSig = ''; zeichne(true);
      if (!tourGesehen(rolle().anzeige)) setTimeout(function () { if (ui.tour === null && !ui.modal && angemeldet()) tourZeige(0); }, 450);
    },
    abmelden: function () { if (FORMULARE[route.seite]) speichereEntwurf(); lege(ANMELDUNG, null); ui.sichtSig = ''; menue(false); geheZu('#/anmelden'); toast('Du bist abgemeldet.', 'info'); },
    vonPruefen: function (el) {
      var art = el.dataset.art, k = el.dataset.key;
      ui.vonPruefen = { art: art, fehlt: !!el.dataset.fehlt };
      geheStufe(art, Number(el.dataset.nr)); if (art === 'f') speichern();
      if (k) fokusFeld(art, k);
    },
    zuPruefen: function (el) { var art = el.dataset.art; geheStufe(art, FORM[art].namen.length); if (art === 'f') speichern(); },
    planAuf: function () { ui.planAuf = true; zeichne(); var b = document.querySelector('#seitenfenster .rund'); if (b) b.focus(); },
    planZu: function () { ui.planAuf = false; zeichne(); var b = document.querySelector('[data-akt=planAuf]'); if (b) b.focus({ preventScroll: true }); },
    zuFeld: function (el) { var art = el.dataset.art, k = el.dataset.key; if (ui[art].step !== undefined) ui[art].step = fStufe(art, k); zeichne(); fokusFeld(art, k); },
    spaeter: function (el) {
      if (el && el.dataset.art === 's') { sMerken(); ui.darfWeg = true; geheZu('#/stellen?filter=Entw%C3%BCrfe'); toast('Die Stelle ist als Entwurf gespeichert. Du findest sie unter „Stellen“.', 'ok'); return; }
      speichereEntwurf(); ui.darfWeg = true; geheZu('#/vorgaenge?filter=Entw%C3%BCrfe'); toast('Dein Entwurf ist gespeichert. Er steht unter „Vorgänge“. Du machst weiter, wann es passt.', 'ok'); },
    entwurfAuf: function (el) {
      var n = oeffneEntwurf(el.dataset.id);
      if (!n) { zeichne(); toast('Diesen Entwurf gibt es nicht mehr.', 'info'); return; }
      var feld = feldName(n), cfg = FORM[n.art], f = ui[n.art];
      ui.darfWeg = true; ui.fokusNach = n.feld || 'stufe-titel'; geheZu('#/' + E_SEITE[n.art]);
      toast('Du machst weiter' + (feld ? ' bei „' + feld + '“' : '') + (cfg.namen.length > 1 ? ' im Schritt „' + cfg.namen[(f.step || 1) - 1] + '“' : '') + '.', 'info');
    },
    entwurfNeu: function (el, ev) { ev.preventDefault(); var art = el.dataset.art; neuerEntwurf(art); ui.darfWeg = true; geheZu('#/' + E_SEITE[art]); },
    entwurfWeg: function (el) {
      var id = el.dataset.id, n = leseEntwuerfe().liste.filter(function (q) { return q.id === id; })[0];
      if (!n) { zeichne(); return; }
      var st = entwurfStand(n);
      frage({ titel: 'Entwurf verwerfen?', text: '„' + st.name + '“ wird verworfen. Angelegt oder gemeldet wurde damit noch nichts. Direkt danach kannst du es unten noch zurücknehmen.', okLabel: 'Entwurf verwerfen', neinLabel: 'Behalten', gefahr: true, ok: function () {
        var vorher = JSON.stringify({ liste: leseEntwuerfe().liste, akt: EN.akt });
        var liste = leseEntwuerfe().liste.filter(function (q) { return q.id !== id; });
        if (EN.akt[n.art] === id) { EN.akt[n.art] = ''; ui[n.art] = F_LEER[n.art](); ui[n.art + 'Versuch'] = {}; EN.zeit[n.art] = ''; }
        lege(ENTWURF, JSON.stringify({ liste: liste, akt: EN.akt }));
        zeichne();
        toast('Der Entwurf „' + st.name + '“ ist verworfen.', 'ok', function () { lege(ENTWURF, vorher); ladeEntwurf(); zeichne(); toast('Zurückgenommen. Der Entwurf ist wieder da.', 'info'); });
        var z = $('ansicht').querySelector('.entwurf-name, .vorgang-zeile, .leer .btn'); if (z) z.focus({ preventScroll: true });
      } });
    },
    neuerEntwurf: function (el) { var art = el.dataset.art; neuerEntwurf(art); ui.eingang = formJson(); zeichne(true); window.scrollTo(0, 0); toast('Der alte Stand liegt als Entwurf unter „Vorgänge“. Hier ist ein leeres Formular.', 'info'); },
    eZurueck: function () {
      if (ui.e.step > 1) { geheStufe('e', ui.e.step - 1); return; }
      var raus = function () { ui.e = leerE(); ui.eVersuch = {}; speichereEntwurf(); ui.darfWeg = true; geheZu('#/uebersicht'); };
      if (!angefangen(ui.e, leerE)) { raus(); return; }
      frage({ titel: 'Eintritt nicht anlegen?', text: 'Wenn du abbrichst, löschen wir deine Eingaben für diesen Eintritt. Angelegt wurde noch nichts.', okLabel: 'Eingaben löschen', neinLabel: 'Weiter ausfüllen', gefahr: true, ok: raus });
    },
    eWeiter: function () {
      var e = ui.e;
      eSauber();
      if (e.step < 7) { geheStufe('e', e.step + 1); return; }
      if (fehlListe('e').length) { ui.eVersuch.alle = true; zeichne(); zeigeFehlKasten(); return; }
      var name = e.vorname + ' ' + e.nachname, plan = ePlan(), fa = L.freieAdresse(d, e.vorname, e.nachname), mob = L.mobil(e.mobil, e.land);
      frage({ titel: 'Eintritt anlegen?', text: 'Das passiert, wenn du bestätigst:', okLabel: 'Eintritt anlegen',
        inhalt: dl([['Person', name + ', ' + e.team], ['Erster Tag', L.lang(e.eintritt)], ['E-Mail-Adresse', fa.adresse], ['Ausstattung', eAbgleich() ? L.abgleichSatz(eAbgleich()) : 'keine'], ['Zeitplan', plan.length + ' Schritte, der erste am ' + L.de(plan[0].faellig)]]) +
          '<p class="modal-danach">IT, Hardware, Lohn und Team sehen danach ihre Schritte. Deine eigenen stehen auf der Übersicht.</p>',
        ok: function () {
          var vorher = merke(), pid = d.naechste.p++, vid = d.naechste.v++;
          var p = { id: pid, vorname: e.vorname, nachname: e.nachname, typ: e.typ, unternehmen: e.unternehmen, team: e.team, position: e.position || (e.art === 'azubi' && e.beruf ? 'Auszubildende/r ' + L.sauber(e.beruf) : R.artName(e.art)), chef: e.chef, land: e.land, modell: e.modell, buero: e.buero, bueroGrund: L.bueroGrundNoetig(d, e.unternehmen, e.land, e.modell, e.buero) ? L.sauber(e.bueroGrund) : '', eintritt: e.eintritt, probezeit: e.art === 'freelancer' || e.art === 'eor' ? 0 : e.probezeit, stunden: e.stunden, mobil: mob.wert, privatMail: e.privatMail,
            art: e.art, tageZahl: e.tageZahl, verteilung: e.verteilung, tage: e.verteilung === 'fest' ? e.tage.slice().sort() : [] };
          if (e.verteilung === 'fest' && e.jeTagAn) p.jeTag = e.jeTag;
          if (R.angestellt(e.art)) p.urlaub = e.urlaub;
          if (e.geburt) p.geburt = e.geburt;
          if (e.art === 'azubi') { p.beruf = L.sauber(e.beruf); p.ausbildungBis = R.ausbildungsEnde(e.eintritt, e.dauer); p.schulForm = e.schulForm; p.schultage = e.schulForm === 'woche' ? e.schultage.slice().sort() : []; if (e.schulForm === 'block') { p.blockWochen = e.blockWochen || ''; p.blockStart = e.blockStart || ''; } }
          if (e.art === 'praktikum') p.praktikumArt = e.praktikumArt;
          if (e.art === 'schuelerpraktikum') { p.schule = L.sauber(e.schule); p.schulKontakt = L.sauber(e.schulKontakt); }
          if (fa.vergeben) p.mail = fa.adresse;
          if (e.typ === 'Werkstudent') p.planBis = L.planEnde(e.eintritt);
          if (e.befristet && e.art !== 'azubi') p.befristetBis = e.befristetBis;
          d.personen.push(p);
          if (R.fbNoetig(e.art)) { d.fragebogen = d.fragebogen || {}; d.fragebogen[pid] = { werte: R.fragebogenVorbelegt(p, e.erlaubnis) }; }
          d.vorgaenge.push({ id: vid, art: 'Eintritt', pid: pid, datum: e.eintritt, d: { geraet: e.geraet, zubehoer: LISTEN.zubehoer.filter(function (z) { return e.zubehoer[z]; }), software: e.software.trim(), buddy: e.buddy, startZeit: e.startZeit, notiz: e.notiz.trim(), erlaubnis: e.erlaubnis || 'nein' }, done: {}, verlauf: [[HEUTE, 'Eintritt angelegt und an die IT übergeben', 'Personal']] });
          /* Kommt der Eintritt aus einer Zusage, gibt Kontor deren Reservierung frei und reserviert gleich neu für die Person. */
          if (e.bewerbung) { L.reserviertFuer(d, e.bewerbung).forEach(function (g) { g.status = 'Frei'; delete g.fuer; }); var bw = L.bewerbung(d, e.bewerbung); if (bw) { bw.pid = pid; delete bw.entwurf; } }
          /* Was im Büro frei ist, wird sofort reserviert. Nur das Fehlende wird bestellt. Ist alles da, ist „Gerät bestellen“ gleich erledigt. */
          var ab = L.abgleich(d, L.teileVon(L.vorlage(d, e.team)), e.buero), nv = d.vorgaenge[d.vorgaenge.length - 1];
          ab.vorhanden.forEach(function (x) { var g = findeG(x.id); if (g) { g.pid = pid; g.status = 'Reserviert'; } });
          ab.fehlt.forEach(function (t) { d.geraete.unshift({ id: 'g' + (d.naechste.g++), art: L.teilArt(t), modell: L.standardModell(t), sn: 'wird vergeben', pid: pid, status: 'Zu bestellen', buero: e.buero }); });
          nv.d.ausstattung = { buero: e.buero, vorhanden: ab.vorhanden.map(function (x) { return x.teil; }), bestellen: ab.fehlt.slice() };
          if (!ab.fehlt.length && (ab.vorhanden.length || L.aufgaben(d, nv).some(function (t) { return t.key === 'bestellen'; }))) { nv.done.bestellen = HEUTE; nv.verlauf.push([HEUTE, 'Erledigt: Gerät bestellen. ' + L.abgleichSatz(ab), 'Kontor']); }
          else if (ab.vorhanden.length) nv.verlauf.push([HEUTE, 'Reserviert im Büro ' + e.buero + ': ' + nv.d.ausstattung.vorhanden.join(', '), 'Kontor']);
          ui.e = leerE(); ui.eVersuch = {}; speichereEntwurf(); speichern(); ui.neuVNaechster = vid; ui.darfWeg = true; geheZu('#/vorgang/' + vid);
          toast('Der Eintritt von ' + p.vorname + ' ' + p.nachname + ' ist angelegt. Dein nächster Schritt steht oben im Zeitplan.', 'ok', zurueckAuf(vorher, '#/vorgaenge'));
        } });
    },
    kalArt: function (el) {
      var aus = kAus(), k = el.dataset.art; aus[k] = !aus[k]; if (!aus[k]) delete aus[k];
      lege(SP.SCHLUESSEL.kalender, JSON.stringify(aus)); zeichne();
      var b = document.querySelector('[data-akt="kalArt"][data-art="' + k + '"]'); if (b) b.focus({ preventScroll: true });
    },
    zeitVorschlag: function () {
      var v = vorschlag();
      if (!v) { toast('In den nächsten Wochen ist zwischen 9 und 17 Uhr nichts frei.', 'info'); return; }
      frage({ titel: 'Zeit vorschlagen', text: 'Frei für ein Gespräch von einer Stunde:', okLabel: 'Im Kalender zeigen', neinLabel: 'Schließen',
        inhalt: '<p class="vorschlag-zeit" id="vorschlag-zeit"><strong>' + L.lang(v.datum) + '</strong>, ' + v.zeit + ' bis ' + v.bis + ' Uhr</p><p class="modal-danach">' + icon('info') + ' ' + OUTLOOK_SATZ + '</p>',
        ok: function () { ui.kTag = v.datum; ui.kSicht = 'woche'; ui.kForm = 'raster'; zeichne(); } });
    },
    bZeitVorschlag: function () {
      var v = vorschlag(); if (!v) { toast('In den nächsten Wochen ist zwischen 9 und 17 Uhr nichts frei.', 'info'); return; }
      ui.bf.datum = v.datum; ui.bf.zeit = v.zeit; zeichne();
      toast('Frei ist ' + L.lang(v.datum) + ' um ' + v.zeit + ' Uhr. Prüf die Zeit kurz in Outlook.', 'info');
    },
    fbOrte: function () { ui.fbOrte = !ui.fbOrte; zeichne(); },
    /* Stellen und Bewerbungen */
    sStufe: function (el) { geheStufe('s', Number(el.dataset.nr)); },
    sZurueck: function () {
      if (ui.s.step > 1) { geheStufe('s', ui.s.step - 1); return; }
      ui.darfWeg = true; geheZu(sLive() ? '#/stelle/' + ui.s.id : '#/stellen');
    },
    sWeiter: function () {
      var s = ui.s;
      if (s.step < 4) { geheStufe('s', s.step + 1); return; }
      if (fehlListe('s').length) { ui.sVersuch.alle = true; zeichne(); zeigeFehlKasten(); return; }
      var live = sLive(), heikel = L.aggHinweise(s.titel + ' ' + s.text).length || !L.titelNeutral(s.titel);
      frage({ titel: live ? 'Änderungen speichern?' : 'Stelle ausschreiben?', text: live ? 'Die Stelle bekommt die neuen Angaben.' : 'Die Stelle ist dann offen für Bewerbungen. Sie steht unter „Stellen“, und die Bewerbungen kommen über Kenjo.', okLabel: live ? 'Speichern' : 'Ausschreiben',
        inhalt: dl([['Stelle', s.titel], ['Einsendeschluss', L.lang(s.schluss) + ' · ' + L.countdown(s).text], ['Start', L.lang(s.start)], ['Vorgesetzte Person', L.name(d, s.chef)]]) +
          (heikel ? '<p class="modal-danach">' + icon('warn') + ' Im Titel oder Text steht noch etwas, das nach dem AGG heikel sein kann. Du kannst trotzdem ausschreiben.</p>' : ''),
        ok: function () {
          var vorher = merke(), st = sMerken(true);
          if (!live) { st.status = 'ausgeschrieben'; st.ausgeschrieben = HEUTE; }
          delete st.step; speichern(); ui.s = leerS(); ui.sVersuch = {}; ui.sZeit = ''; ui.darfWeg = true; geheZu('#/stelle/' + st.id);
          toast(live ? 'Die Änderungen sind gespeichert.' : 'Die Stelle „' + st.titel + '“ ist ausgeschrieben.', 'ok', zurueckAuf(vorher, '#/stellen'));
        } });
    },
    mwd: function () { ui.s.titel = L.sauber(ui.s.titel) + ' (m/w/d)'; ui.beruehrt['s.titel'] = true; sMerken(); zeichne(); var f = $('f-s-titel'); if (f) { f.value = ui.s.titel; f.focus({ preventScroll: true }); } },
    stelleAuswahl: function (el) { var s = L.stelle(d, el.dataset.id); if (!s) return; var vorher = merke(); s.status = 'auswahl'; speichern(); zeichne(); toast('Die Stelle ist jetzt in der Auswahl.', 'ok', zurueckAuf(vorher)); },
    stelleAbbrechen: function (el) {
      var s = L.stelle(d, el.dataset.id); if (!s) return;
      var offen = L.bewerbungenVon(d, s.id).filter(function (b) { return b.stufe !== 'absage' && b.stufe !== 'zusage'; }).length;
      frage({ titel: 'Stelle abbrechen?', text: '„' + s.titel + '“ wird nicht besetzt.' + (offen ? ' Die ' + (offen === 1 ? 'offene Bewerbung bleibt' : offen + ' offenen Bewerbungen bleiben') + ' stehen, bis du absagst.' : ''), okLabel: 'Stelle abbrechen', neinLabel: 'Behalten', gefahr: true,
        ok: function () { var vorher = merke(); s.status = 'abgebrochen'; speichern(); zeichne(); toast('Die Stelle ist abgebrochen.', 'ok', zurueckAuf(vorher)); } });
    },
    bAuf: function (el) { bOeffnen(Number(el.dataset.id)); zeichne(); var z = document.querySelector('#seitenfenster .sf-kopf .rund'); if (z) z.focus({ preventScroll: true }); },
    bZu: function () {
      var id = ui.bAuf; ui.bAuf = 0;
      if (route.q.get('bewerbung')) { route.q.delete('bewerbung'); try { history.replaceState(null, '', '#/stelle/' + route.id); } catch (err) { /* geht auch ohne */ } }
      zeichne(); var k = document.querySelector('.b-karte[data-bid="' + id + '"] .b-name'); if (k) k.focus({ preventScroll: true });
    },
    bStufe: function (el) { bVerschieben(Number(el.dataset.id), el.dataset.stufe); },
    bUrteil: function (el) {
      var b = L.bewerbung(d, el.dataset.id), s = b && L.stelle(d, b.sid); if (!b || !s || !L.darfEinschaetzen(d, s)) return;
      var bf = ui.bf; bf.versuch = true;
      if (!bf.urteil || L.sauber(bf.grund).length < 10) { zeichne(); var f = document.querySelector('#b-einschaetzung .hat-fehler textarea, #b-einschaetzung .hat-fehler button'); if (f) f.focus(); return; }
      var si = rolle(), von = si.rolle === 'Teamleitung' ? 'Teamleitung' : 'Personal', vorher = merke();
      b.urteile = (b.urteile || []).filter(function (u) { return u.von !== von; });
      b.urteile.push({ von: von, pid: si.pid || 0, urteil: bf.urteil, grund: L.sauber(bf.grund), am: HEUTE });
      bf.versuch = false; speichern(); zeichne();
      toast('Deine Einschätzung ist gespeichert: ' + L.URTEILE[bf.urteil] + '.', 'ok', zurueckAuf(vorher));
    },
    bKommentar: function (el) {
      var b = L.bewerbung(d, el.dataset.id), s = b && L.stelle(d, b.sid); if (!b || !s || !L.darfEinschaetzen(d, s)) return;
      var t = L.sauber(ui.bf.kommentar);
      if (!t) { toast('Schreib zuerst etwas in das Feld.', 'info'); var f = $('f-bf-kommentar'); if (f) f.focus(); return; }
      var si = rolle(), vorher = merke();
      b.kommentare = b.kommentare || [];
      b.kommentare.push({ name: (si.pid && L.name(d, si.pid)) || ROLLE_NAME[si.anzeige] || 'Personal', von: si.rolle, text: t, am: HEUTE });
      ui.bf.kommentar = ''; speichern(); zeichne(); toast('Dein Kommentar ist gespeichert.', 'ok', zurueckAuf(vorher));
    },
    bTermin: function (el) {
      var b = L.bewerbung(d, el.dataset.id); if (!b || !L.darfEntscheiden(d)) return;
      var bf = ui.bf; bf.tVersuch = true;
      if (!L.gueltig(bf.datum)) { zeichne(); var f = $('f-bf-datum'); if (f) f.focus(); return; }
      var vorher = merke(), t = { datum: bf.datum, zeit: bf.zeit, art: bf.art };
      b.termine = b.termine || []; b.termine.push(t);
      if (L.stufeNr(b.stufe) < 2) b.stufe = 'gespraech';
      if (t.art === 'Zweites Gespräch' && b.stufe === 'gespraech') b.stufe = 'gespraech2';
      bf.datum = ''; bf.tVersuch = false; speichern(); zeichne();
      toast('Termin eingetragen: ' + t.art + ' am ' + L.de(t.datum) + ' um ' + t.zeit + ' Uhr. Er steht jetzt im Kalender.', 'ok', zurueckAuf(vorher));
    },
    bTerminWeg: function (el) {
      var b = L.bewerbung(d, el.dataset.id); if (!b || !L.darfEntscheiden(d)) return;
      var vorher = merke(); b.termine.splice(Number(el.dataset.nr), 1); speichern(); zeichne(); toast('Der Termin ist gelöscht.', 'ok', zurueckAuf(vorher));
    },
    bTalentpool: function (el) {
      var b = L.bewerbung(d, el.dataset.id); if (!b || !L.darfEntscheiden(d)) return;
      var vorher = merke(); b.talentpool = !b.talentpool; speichern(); zeichne();
      toast((b.talentpool ? 'Mit Einwilligung im Talentpool. ' : 'Ohne Einwilligung. ') + L.loeschText(b) + '.', 'ok', zurueckAuf(vorher));
    },
    bZusage: function (el) {
      var b = L.bewerbung(d, el.dataset.id), s = b && L.stelle(d, b.sid); if (!b || !s || !L.darfEntscheiden(d)) return;
      if (b.stufe === 'zusage') { toast(b.vorname + ' ' + b.nachname + ' hat die Zusage schon.', 'info'); return; }
      if (!L.plaetzeFrei(d, s)) { toast('Alle Plätze dieser Stelle sind schon zugesagt.', 'info'); return; }
      var name = b.vorname + ' ' + b.nachname, ab = L.abgleich(d, L.teileVon(L.vorlage(d, s.team)), s.buero), rest = L.plaetzeFrei(d, s) - 1;
      frage({ titel: 'Zusage an ' + name + '?', text: 'Das passiert, wenn du bestätigst:', okLabel: 'Zusage geben',
        inhalt: dl([['Eintritt', 'Kontor legt einen Entwurf „Neuer Eintritt“ an. Name, private Mail, Unternehmen, Team, Büro, Art, Stunden, Start und vorgesetzte Person sind schon eingetragen.'],
          ['Ausstattung', (ab.vorhanden.length ? 'Reserviert im Büro ' + L.bueroText(s.buero) + ': ' + ab.vorhanden.map(function (x) { return x.teil; }).join(', ') + '.' : 'Im Büro ist gerade nichts frei.') + (ab.fehlt.length ? ' Bestellt wird beim Anlegen: ' + ab.fehlt.join(', ') + '.' : '')],
          ['Plätze', rest ? 'Danach ' + (rest === 1 ? 'ist noch 1 Platz' : 'sind noch ' + rest + ' Plätze') + ' frei.' : 'Danach sind alle Plätze besetzt.']]) +
          '<p class="modal-danach">Die Zusage selbst schickst du wie bisher. Im Prototyp geht keine Mail raus.</p>',
        ok: function () {
          /* Ein anderer Tab kann inzwischen etwas geändert haben. Darum mit dem frischen Stand prüfen. */
          b = L.bewerbung(d, b.id); s = b && L.stelle(d, b.sid);
          if (!b || !s) { toast('Die Bewerbung gibt es nicht mehr.', 'info'); zeichne(); return; }
          if (b.stufe === 'zusage') { toast(name + ' hat die Zusage schon.', 'info'); zeichne(); return; }
          if (!L.plaetzeFrei(d, s)) { toast('Inzwischen sind alle Plätze dieser Stelle vergeben. Es gab keine weitere Zusage.', 'info'); zeichne(); return; }
          var vorher = merke(), entwuerfeVorher = hole(ENTWURF);
          b.stufe = 'zusage'; b.zusageAm = HEUTE; delete b.absageAm;
          L.abgleich(d, L.teileVon(L.vorlage(d, s.team)), s.buero).vorhanden.forEach(function (x) { var g = findeG(x.id); if (g) { g.status = 'Reserviert'; g.fuer = 'b' + b.id; } });
          var vor = L.eintrittAusBewerbung(d, s, b);
          neuerEntwurf('e'); ui.e.art = vor.art; nachSetzen('e.art', vor.art); Object.assign(ui.e, vor); ui.e.step = 1;
          speichereEntwurf(); b.entwurf = EN.akt.e;
          speichern(); ui.neuB = b.id; zeichne();
          toast('Zusage für ' + name + '. Der Eintritt liegt als Entwurf unter „Vorgänge“.', 'ok', function () { lege(ENTWURF, entwuerfeVorher); ladeEntwurf(); zurueckAuf(vorher)(); });
          if (!L.plaetzeFrei(d, s)) setTimeout(function () { restAbsagen(s); }, 0);
        } });
    },
    bAbsage: function (el) {
      var b = L.bewerbung(d, el.dataset.id), s = b && L.stelle(d, b.sid); if (!b || !s || !L.darfEntscheiden(d) || b.stufe === 'absage') return;
      var name = b.vorname + ' ' + b.nachname;
      frage({ titel: 'Absage an ' + name + '?', text: 'So geht die Mail raus. Im Prototyp wird nichts versendet.', okLabel: 'Absage senden', gefahr: true,
        inhalt: absageVorschau(s, b) + (b.stufe === 'zusage' ? '<p class="modal-danach">' + icon('warn') + ' Die Zusage wird zurückgezogen. Reservierte Geräte gehen zurück ins Lager.</p>' : '') +
          '<p class="modal-danach">' + icon('schloss') + ' Die Bewerbung wird am ' + L.de(L.plusMonate(HEUTE, 6)) + ' gelöscht. Länger bleibt sie nur mit Einwilligung im Talentpool.</p>',
        ok: function () {
          b = L.bewerbung(d, b.id); s = b && L.stelle(d, b.sid);
          if (!b || !s || b.stufe === 'absage') { zeichne(); return; }
          var vorher = merke();
          if (b.stufe === 'zusage') { bZusageLoesen(b); if (s.status === 'besetzt') s.status = 'auswahl'; }
          b.stufe = 'absage'; b.absageAm = HEUTE; b.talentpool = false;
          speichern(); zeichne();
          toast('Die Absage an ' + name + ' ist raus. ' + L.loeschText(b) + '.', 'ok', zurueckAuf(vorher));
        } });
    },
    /* Austritt */
    aStufe: function (el) { geheStufe('a', Number(el.dataset.nr)); },
    aZurueck: function () {
      if (ui.a.step > 1) { geheStufe('a', ui.a.step - 1); return; }
      var raus = function () { ui.a = leerA(); ui.aVersuch = {}; speichereEntwurf(); ui.darfWeg = true; geheZu('#/uebersicht'); };
      if (!angefangen(ui.a, leerA)) { raus(); return; }
      frage({ titel: 'Austritt nicht melden?', text: 'Wenn du abbrichst, löschen wir deine Eingaben für diesen Austritt. Gemeldet wurde noch nichts.', okLabel: 'Eingaben löschen', neinLabel: 'Weiter ausfüllen', gefahr: true, ok: raus });
    },
    aWeiter: function () {
      var a = ui.a;
      if (a.step < 4) { geheStufe('a', a.step + 1); return; }
      if (fehlListe('a').length) { ui.aVersuch.alle = true; zeichne(); zeigeFehlKasten(); return; }
      var p = L.person(d, a.pid), plan = aPlan(), sperrTag = plan.filter(function (t) { return t.key === 'sperren'; })[0];
      var zurueck = d.geraete.filter(function (g) { return g.pid === p.id && a.geraete[g.id]; });
      frage({ titel: 'Austritt melden?', text: 'Das passiert, wenn du bestätigst:', okLabel: 'Austritt melden',
        inhalt: dl([['Person', p.vorname + ' ' + p.nachname + ', ' + p.team], ['Letzter Arbeitstag', L.lang(a.datum)], ['Konto', sperrTag ? 'wird am ' + L.de(sperrTag.faellig) + ' gesperrt' : ''], ['Mails', a.postfach === 'shared' ? 'bleiben lesbar für ' + L.name(d, a.zugriff) : 'werden nach 30 Tagen gelöscht'], ['Geräte zurück', zurueck.map(function (g) { return g.art + ' ' + g.modell; }).join(', ') || 'keine'], ['Zeitplan', plan.length + ' Schritte']]) +
          (a.bekannt === 'bekannt' ? '<p class="modal-danach">' + esc(p.vorname) + ' steht danach als „Geht am ' + L.de(a.datum) + '“ in der Liste. IT, Hardware und Team sehen ihre Schritte.</p>'
            : '<p class="modal-danach">' + icon('schloss') + ' Der Austritt bleibt vertraulich. Ihn sehen nur ' + esc(und(geheimLeser({ vertraulich: { teamleitung: a.tl, admin: a.admin } }, p))) + '. IT, Hardware und Lohn bekommen ihre Schritte erst, wenn du ihn als bekannt markierst.</p>'),
        ok: function () {
          var vorher = merke(), vid = d.naechste.v++;
          var bek = a.bekannt === 'bekannt', ich = demoFuer(rolle()).name;
          d.vorgaenge.push({ id: vid, art: 'Austritt', pid: p.id, datum: a.datum, d: { postfach: a.postfach, zugriff: a.postfach === 'shared' ? a.zugriff : 0, dateien: a.dateien, notiz: a.notiz, austrittArt: a.austrittArt, geraete: zurueck.length > 0, rueckgabe: a.rueckgabe },
            vertraulich: { bekannt: bek ? a.bekanntAm : '', geplant: bek ? '' : (L.gueltig(a.geplant) ? a.geplant : ''), teamleitung: !bek && !!a.tl, admin: !bek && !!a.admin, freigabe: bek ? { name: ich, am: a.bekanntAm } : null },
            done: {}, verlauf: [[HEUTE, bek ? 'Austritt gemeldet und an die IT übergeben' : 'Austritt gemeldet, noch vertraulich', rolleWer()]].concat(!bek && a.tl ? [[HEUTE, 'Teamleitung eingeweiht', rolleWer()]] : []) });
          p.austritt = a.datum; zurueck.forEach(function (g) { g.status = 'Rückgabe offen'; });
          ui.a = leerA(); ui.aVersuch = {}; speichereEntwurf(); speichern(); ui.neuVNaechster = vid; ui.darfWeg = true; geheZu('#/vorgang/' + vid);
          toast('Der Austritt von ' + p.vorname + ' ' + p.nachname + ' ist gemeldet' + (bek ? '' : ' und bleibt vertraulich') + '. Dein nächster Schritt steht oben im Zeitplan.', 'ok', zurueckAuf(vorher, '#/vorgaenge'));
        } });
    },
    /* Vertraulich: Teamleitung einweihen, Admin freigeben, bekannt geben (Feedback 12) */
    geheimSchalter: function (el) {
      var v = findeV(el.dataset.vid); if (!v || !L.vertraulich(v) || !istPersonal()) return;
      var k = el.dataset.pfad, p = L.person(d, v.pid) || {}, vorher = merke(), an = !v.vertraulich[k];
      v.vertraulich[k] = an;
      var satz = k === 'teamleitung' ? (an ? 'Teamleitung eingeweiht' : 'Teamleitung nicht mehr eingeweiht') : (an ? 'Freigegeben für den Admin von ' + p.unternehmen : 'Freigabe für den Admin von ' + p.unternehmen + ' zurückgenommen');
      v.verlauf.push([HEUTE, satz, rolleWer()]); speichern(); zeichne();
      toast(k === 'teamleitung' ? (an ? L.name(d, p.chef) + ' sieht ' + GEHEIM_DEN[v.art] + ' jetzt.' : L.name(d, p.chef) + ' sieht ' + GEHEIM_DEN[v.art] + ' nicht mehr.') : (an ? 'Der Admin von ' + p.unternehmen + ' sieht ' + GEHEIM_DEN[v.art] + ' jetzt.' : 'Der Admin von ' + p.unternehmen + ' sieht ' + GEHEIM_DEN[v.art] + ' nicht mehr.'), 'ok', zurueckAuf(vorher));
    },
    bekanntGeben: function (el) {
      var v = findeV(el.dataset.vid); if (!v || !L.vertraulich(v) || !istPersonal()) return;
      var p = L.person(d, v.pid) || {}, wer = L.nachBekanntgabe(d, v);
      frage({ titel: GEHEIM_DEN[v.art].charAt(0).toUpperCase() + GEHEIM_DEN[v.art].slice(1) + ' von ' + p.vorname + ' als bekannt markieren?', text: 'Danach ist er nicht mehr vertraulich. Zusätzlich sehen ihn dann:', okLabel: 'Jetzt als bekannt markieren',
        inhalt: '<ul class="modal-liste">' + wer.map(function (w) { return '<li>' + icon('personen') + '<span>' + esc(w.charAt(0).toUpperCase() + w.slice(1)) + '</span></li>'; }).join('') + '</ul>' +
          '<p class="modal-danach">Ab dann verhält sich alles wie bei jedem anderen Vorgang. Im Verlauf steht, wer ihn wann freigegeben hat.</p>',
        ok: function () {
          var vorher = merke(), ich = demoFuer(rolle()).name;
          v.vertraulich.bekannt = HEUTE; v.vertraulich.freigabe = { name: ich, am: HEUTE };
          v.verlauf.push([HEUTE, 'Als bekannt markiert von ' + ich, rolleWer()]); speichern(); zeichne();
          toast(GEHEIM_DEN[v.art].charAt(0).toUpperCase() + GEHEIM_DEN[v.art].slice(1) + ' von ' + p.vorname + ' ' + p.nachname + ' ist jetzt bekannt. Alle Stellen sehen ihre Schritte.', 'ok', zurueckAuf(vorher));
        } });
    },
    /* Wechsel */
    xZurueck: function () {
      var raus = function () { ui.x = leerX(); ui.xVersuch = {}; speichereEntwurf(); ui.darfWeg = true; geheZu('#/uebersicht'); };
      if (!angefangen(ui.x, leerX)) { raus(); return; }
      frage({ titel: 'Wechsel nicht melden?', text: 'Wenn du abbrichst, löschen wir deine Eingaben für diesen Wechsel. Gemeldet wurde noch nichts.', okLabel: 'Eingaben löschen', neinLabel: 'Weiter ausfüllen', gefahr: true, ok: raus });
    },
    xMelden: function () {
      var x = ui.x, f = xFehler();
      x.neu.position = L.sauber(x.neu.position);
      if (Object.keys(f).some(function (k) { return f[k]; })) { ui.xVersuch.alle = true; zeichne(); zeigeFehlKasten(); return; }
      var p = L.person(d, x.pid), aend = xAenderungen();
      frage({ titel: 'Wechsel melden?', text: 'Das passiert, wenn du bestätigst:', okLabel: 'Wechsel melden',
        inhalt: dl([['Person', p.vorname + ' ' + p.nachname], ['Gilt ab', L.lang(x.datum)]].concat(aend.map(function (a) { return [a.feld, a.alt + ' → ' + a.neu]; }))) +
          (xGeheimMoeglich() && x.vertraulich ? '<p class="modal-danach">' + icon('schloss') + ' Der Wechsel bleibt vertraulich. Ihn sehen nur Personal und die Geschäftsführung, bis du ihn als bekannt markierst.</p>'
            : '<p class="modal-danach">Das Stammdatenblatt ändert sich erst, wenn die IT den Wechsel eingetragen hat. Teams-Kanäle und Verteiler stellen sich dann mit um.</p>'),
        ok: function () {
          var vorher = merke(), vid = d.naechste.v++, alt = {}, neu = {};
          aend.forEach(function (a) { alt[a.k] = a.k === 'art' ? (p.art || '') : (a.k === 'tageZahl' ? (p.tageZahl || 0) : (p[a.k] || (a.k === 'chef' || a.k === 'stunden' ? 0 : ''))); neu[a.k] = a.k === 'chef' || a.k === 'stunden' || a.k === 'tageZahl' ? Number(x.neu[a.k]) : x.neu[a.k]; });
          var folgen = R.wechselFolgen({ art: xHeute(p, 'art'), stunden: xHeute(p, 'stunden'), tageZahl: xHeute(p, 'tageZahl') }, { art: x.neu.art, stunden: Number(x.neu.stunden), tageZahl: Number(x.neu.tageZahl) });
          if (folgen.art) { alt.typ = p.typ; neu.typ = R.kontorTyp(x.neu.art); if (folgen.studentNeu) { alt.planBis = p.planBis || ''; neu.planBis = L.planEnde(x.datum); } }
          if (folgen.tage && p.verteilung === 'fest') { alt.verteilung = 'fest'; alt.tage = p.tage || []; neu.verteilung = 'frei'; neu.tage = []; }
          var geheimW = xGeheimMoeglich() && x.vertraulich;
          d.vorgaenge.push({ id: vid, art: 'Wechsel', pid: p.id, datum: x.datum, d: { aenderungen: aend.map(function (a) { return [a.feld, a.alt, a.neu]; }), alt: alt, neu: neu, folgen: folgen, gehalt: !!x.gehalt }, done: {}, verlauf: [[HEUTE, 'Wechsel gemeldet' + (geheimW ? ', noch vertraulich' : '') + ': ' + aend.map(function (a) { return a.feld + ' ' + a.alt + ' → ' + a.neu; }).join(', ') + (x.gehalt ? ', neues Gehalt' : ''), rolleWer()]] });
          if (geheimW) d.vorgaenge[d.vorgaenge.length - 1].vertraulich = { bekannt: '', geplant: '', teamleitung: false, admin: false, freigabe: null };
          ui.x = leerX(); ui.xVersuch = {}; speichereEntwurf(); speichern(); ui.neuVNaechster = vid; ui.darfWeg = true; geheZu('#/vorgang/' + vid);
          toast('Der Wechsel von ' + p.vorname + ' ' + p.nachname + ' ist gemeldet. Dein nächster Schritt steht oben im Zeitplan.', 'ok', zurueckAuf(vorher, '#/vorgaenge'));
        } });
    },
    /* Geräte */
    gNeuAuf: function () { ui.gNeu = leerG(); ui.gNeu.buero = gFilterAusLink().buero.filter(function (b) { return b !== 'Homeoffice'; })[0] || hole(SP.SCHLUESSEL.geraeteBuero) || LISTEN.bueros[0]; if (LISTEN.bueros.indexOf(ui.gNeu.buero) < 0) ui.gNeu.buero = LISTEN.bueros[0]; ui.gEingang = formJson('geraete'); zeichne(); window.scrollTo({ top: 0, behavior: 'smooth' }); var f = $('f-gNeu-modell'); if (f) f.focus({ preventScroll: true }); },
    gNeuZu: function () {
      var zu = function () { ui.gNeu = null; zeichne(); };
      if (!ungespeichert()) { zu(); return; }
      frage({ titel: 'Eingaben verwerfen?', text: 'Du hast das Gerät noch nicht gespeichert. Wenn du abbrichst, gehen diese Eingaben verloren.', okLabel: 'Verwerfen', neinLabel: 'Weiter ausfüllen', gefahr: true, ok: zu });
    },
    gNeuSpeichern: function () {
      var n = ui.gNeu, f = gFehler(n), sn = L.snForm(n.sn);
      if (f.modell || f.sn || f.pid) { n.versuch = true; zeichne(); zumFehler(); return; }
      var vorher = merke();
      if (n.id) {
        var alt = findeG(n.id);
        if (!alt) { ui.gNeu = null; zeichne(); return; }
        if (alt.pid !== n.pid) { if (!n.pid) alt.status = 'Frei'; else if (alt.status === 'Frei') alt.status = 'Ausgegeben'; }
        alt.art = n.art; alt.modell = L.sauber(n.modell); alt.sn = sn || 'wird vergeben'; alt.pid = n.pid; alt.buero = n.buero || alt.buero;
        ui.gNeu = null; ui.neuG = alt.id; speichern(); zeichne();
        toast('Die Änderungen an ' + alt.art + ' ' + alt.modell + ' sind gespeichert.', 'ok', zurueckAuf(vorher)); return;
      }
      var g = { id: 'g' + (d.naechste.g++), art: n.art, modell: L.sauber(n.modell), sn: sn, pid: n.pid, status: n.pid ? 'Ausgegeben' : 'Frei', buero: n.buero || LISTEN.bueros[0] };
      d.geraete.unshift(g); ui.gNeu = null; ui.gFilter = 'Alle'; ui.gSuche = ''; ui.neuG = g.id; gSetzeLink({ buero: [g.buero] }); speichern(); zeichne();
      toast(g.art + ' ' + g.modell + ' ist eingetragen' + (g.pid ? ' und bei ' + L.name(d, g.pid) + '.' : ' und liegt im Lager. Du kannst es jetzt ausgeben.'), 'ok', zurueckAuf(vorher));
    },
    gWeiter: function (el) {
      var g = findeG(el.dataset.id); if (!g) return;
      if (g.status === 'Unterwegs zwischen Büros') {
        var vor0 = merke(), ziel = g.pid ? 'Reserviert' : 'Frei'; g.status = ziel; delete g.von; speichern(); zeichne();
        toast(g.art + ' ' + g.modell + ' ist im Büro ' + g.buero + ' angekommen' + (g.pid ? ' und für ' + L.name(d, g.pid) + ' reserviert.' : ' und liegt dort im Lager.'), 'ok', zurueckAuf(vor0)); return;
      }
      var w = G_WEITER[g.status]; if (!w) return;
      if (w[0] === 'Ausgegeben' && !g.pid) { AKT.gAusgeben(el); return; }
      if (w[0] === 'Ausgegeben' && darfBekommen(g.pid)) { toast(darfBekommen(g.pid).replace('Bitte wähle jemand anderen.', 'Über den Stift kannst du das Gerät jemand anderem zuordnen.'), 'info'); return; }
      var vorher = merke(), pid = g.pid, wer = pid ? L.name(d, pid) : '', dazu = '', vorStatus = g.status;
      g.status = w[0];
      /* Bestellt oder eingerichtet: Der passende Schritt im Eintritt wird gleich mit erledigt. */
      if (pid && (w[0] === 'Bestellt' || w[0] === 'Vorbereitet')) {
        var ev = d.vorgaenge.filter(function (v) { return v.art === 'Eintritt' && v.pid === pid; })[0];
        var gemacht = (w[0] === 'Vorbereitet' ? ['bestellen', 'einrichten'] : ['bestellen']).map(function (k) { return setzeSchritt(ev, k, true); }).filter(Boolean);
        if (gemacht.length) dazu = ' Im Eintritt von ' + wer + ' ist „' + gemacht[gemacht.length - 1] + '“ damit erledigt.';
      }
      if (w[0] === 'Frei') {
        g.pid = 0;
        /* Sind alle Geräte der Person zurück, ist der Schritt im Austritt erledigt. */
        var av = d.vorgaenge.filter(function (v) { return v.art === 'Austritt' && v.pid === pid && !v.done.rueckgabe; })[0];
        if (av && !d.geraete.some(function (q) { return q.pid === pid && q.status === 'Rückgabe offen'; })) { av.done.rueckgabe = HEUTE; av.verlauf.push([HEUTE, 'Erledigt: Geräte zurück', 'Personal']); dazu = ' Im Austritt von ' + wer + ' ist „Geräte zurück“ damit erledigt.'; }
      }
      speichern(); zeichne();
      toast(g.modell + ': ' + (w[0] === 'Frei' ? 'ist zurück und liegt wieder im Lager.' + dazu : w[0] === 'Rückgabe offen' ? 'Rückgabe bei ' + wer + ' angefordert. Sobald das Gerät da ist, klickst du auf „Ist zurück“.' : w[0] === 'Bestellt' ? 'ist bestellt.' + dazu : w[0] === 'Vorbereitet' ? 'ist da und eingerichtet.' + dazu : (vorStatus === 'Unterwegs' ? 'ist bei ' + wer + ' angekommen.' : 'an ' + wer + ' übergeben.')), 'ok', zurueckAuf(vorher));
    },
    gChip: function (el) {
      var f = gFilterAusLink(), k = el.dataset.gruppe, w = el.dataset.wert, i = f[k].indexOf(w);
      if (i >= 0) f[k].splice(i, 1); else f[k].push(w);
      f.alle = false; gSetzeLink(f); zeichne();
      var b = $('ansicht').querySelector('[data-akt=gChip][data-gruppe="' + k + '"][data-wert="' + w + '"]'); if (b) b.focus({ preventScroll: true });
    },
    gAlle: function () { gSetzeLink({ buero: [], art: [], status: [], alle: true }); zeichne(); var z = $('g-zahl'); if (z) z.scrollIntoView({ block: 'nearest' }); },
    gReset: function () { lege(SP.SCHLUESSEL.geraeteBuero, null); ui.gSuche = ''; gSetzeLink({ buero: [], art: [], status: [] }); zeichne(); toast('Alle Filter sind zurückgesetzt.', 'info'); },
    gFilterAuf: function () { ui.gFilterAuf = !ui.gFilterAuf; zeichne(); },
    /* Personen filtern (Feedback 13) */
    pChip: function (el) {
      var f = pFilter(), k = el.dataset.k, w = el.dataset.wert, weg = el.classList.contains('p-weg');
      if (k === 'status') f.status = f.status === w && w !== 'Alle' ? 'Alle' : w;
      else { var i = f[k].indexOf(w); if (i >= 0) f[k].splice(i, 1); else f[k].push(w); }
      if (weg && k === 'status') f.status = 'Alle';
      pSetze(f, true); zeichne();
      var b = $('ansicht').querySelector(weg ? '#pSuche' : '[data-akt="pChip"][data-k="' + k + '"][data-wert="' + (window.CSS && CSS.escape ? CSS.escape(w) : w) + '"]:not(.p-weg)');
      if (b) b.focus({ preventScroll: true });
    },
    pReset: function () {
      var f = pFilter(); f.status = 'Alle'; f.q = ''; ui.pSuche = ''; L.P_FACETTEN.forEach(function (k) { f[k] = []; });
      pSetze(f, true); zeichne(); toast('Alle Filter sind zurückgesetzt.', 'ok');
    },
    pFilterAuf: function () {
      ui.pFilterAuf = !ui.pFilterAuf; zeichne();
      var ziel = ui.pFilterAuf ? $('ansicht').querySelector('#p-filter [data-akt="pChip"]') : $('ansicht').querySelector('.p-filter-knopf');
      if (ziel) ziel.focus({ preventScroll: !ui.pFilterAuf });
    },
    pMehr: function () {
      ui.pMehr = (ui.pMehr || P_SCHRITT) + P_SCHRITT; var n = $('ansicht').querySelectorAll('.person-zeile').length; zeichne();
      var z = $('ansicht').querySelectorAll('.person-zeile')[n]; if (z) z.focus({ preventScroll: true });
    },
    pGruppeAuf: function (el) { ui.pZu = ui.pZu || {}; var k = el.dataset.name; ui.pZu[k] = !ui.pZu[k]; zeichne(); var b = $('ansicht').querySelector('[data-akt="pGruppeAuf"][data-name="' + (window.CSS && CSS.escape ? CSS.escape(k) : k) + '"]'); if (b) b.focus({ preventScroll: true }); },
    pGruppeGanz: function (el) { ui.pGanz = ui.pGanz || {}; ui.pGanz[el.dataset.name] = true; zeichne(); },
    orgReset: function () { ui.oU = ''; ui.oT = ''; orgInAdresse(); zeichne(); },
    /* Verschieben statt bestellen: Ein freies Gerät aus einem anderen Büro geht los, die Bestellung entfällt. */
    gVerschieben: function (el) {
      var platz = findeG(el.dataset.id), von = el.dataset.von; if (!platz) return;
      var teil = L.teilVon(platz), quelle = d.geraete.filter(function (g) { return L.imLager(g, von) && L.teilVon(g) === teil; })[0];
      if (!quelle) { toast('In ' + von + ' ist gerade kein passendes Gerät mehr frei.', 'info'); zeichne(); return; }
      var wer = L.name(d, platz.pid);
      frage({ titel: 'Verschieben statt bestellen?', text: quelle.art + ' ' + quelle.modell + ' (' + quelle.sn + ') geht von ' + von + ' nach ' + platz.buero + ' und ist dort für ' + wer + ' reserviert.', okLabel: 'Verschieben',
        inhalt: '<p class="modal-danach">Die Bestellung für ' + esc(teil) + ' entfällt. Sobald das Gerät da ist, klickst du auf „Ist angekommen“.</p>',
        ok: function () {
          var vorher = merke();
          quelle.von = von; quelle.buero = platz.buero; quelle.pid = platz.pid; quelle.status = 'Unterwegs zwischen Büros';
          d.geraete = d.geraete.filter(function (g) { return g.id !== platz.id; });
          var v = d.vorgaenge.filter(function (x) { return x.art === 'Eintritt' && x.pid === quelle.pid; })[0];
          if (v && v.d.ausstattung) { var i = v.d.ausstattung.bestellen.indexOf(teil); if (i >= 0) v.d.ausstattung.bestellen.splice(i, 1); v.d.ausstattung.vorhanden.push(teil); v.verlauf.push([HEUTE, teil + ' kommt aus ' + von + ' statt neu bestellt', rolleWer()]); if (!v.d.ausstattung.bestellen.length && !v.done.bestellen) setzeSchritt(v, 'bestellen', true); }
          ui.neuG = quelle.id; speichern(); zeichne(); toast(quelle.art + ' ist unterwegs von ' + von + ' nach ' + quelle.buero + '. Die Bestellung entfällt.', 'ok', zurueckAuf(vorher));
        } });
    },
    vorlageZub: function (el) {
      var t = el.dataset.team, z = el.dataset.wert, v = JSON.parse(JSON.stringify(L.vorlage(d, t))), vorher = merke();
      var i = v.zubehoer.indexOf(z); if (i >= 0) v.zubehoer.splice(i, 1); else v.zubehoer.push(z);
      d.ausstattung = d.ausstattung || {}; d.ausstattung[t] = v; speichern(); zeichne();
      toast('Team ' + t + ': ' + z + (i >= 0 ? ' gehört nicht mehr zur Vorlage.' : ' gehört jetzt zur Vorlage.'), 'ok', zurueckAuf(vorher));
    },
    /* Ein Eintritt wird abgesagt: Reservierungen gehen zurück ins Lager, offene Bestellungen entfallen. */
    absagen: function (el) {
      var v = findeV(el.dataset.vid), p = v && L.person(d, v.pid); if (!v || !p) return;
      var res = d.geraete.filter(function (g) { return g.pid === p.id && (g.status === 'Reserviert' || g.status === 'Vorbereitet' || g.status === 'Bestellt' || g.status === 'Unterwegs zwischen Büros'); });
      var weg = d.geraete.filter(function (g) { return g.pid === p.id && g.status === 'Zu bestellen'; });
      frage({ titel: 'Eintritt von ' + p.vorname + ' absagen?', text: p.vorname + ' ' + p.nachname + ' fängt am ' + L.de(v.datum) + ' nicht an. Das passiert:', okLabel: 'Eintritt absagen', gefahr: true,
        inhalt: dl([['Zurück ins Lager', res.length ? res.map(function (g) { return g.art + ' (' + (g.buero || '') + ')'; }).join(', ') : 'nichts'], ['Bestellung entfällt', weg.length ? weg.map(function (g) { return L.teilVon(g); }).join(', ') : 'nichts'], ['Zeitplan', 'wird beendet, niemand muss mehr etwas tun']]) +
          '<p class="modal-danach">Direkt danach kannst du das Absagen noch zurücknehmen.</p>',
        ok: function () {
          var vorher = merke();
          res.forEach(function (g) { g.pid = 0; g.status = 'Frei'; delete g.von; });
          d.geraete = d.geraete.filter(function (g) { return weg.indexOf(g) < 0; });
          d.vorgaenge = d.vorgaenge.filter(function (x) { return x.id !== v.id; });
          d.personen = d.personen.filter(function (x) { return x.id !== p.id; });
          if (d.fragebogen) delete d.fragebogen[p.id];
          speichern(); ui.darfWeg = true; geheZu('#/vorgaenge');
          toast('Der Eintritt von ' + p.vorname + ' ' + p.nachname + ' ist abgesagt.' + (res.length ? ' ' + (res.length === 1 ? '1 Gerät ist' : res.length + ' Geräte sind') + ' zurück im Lager.' : ''), 'ok', zurueckAuf(vorher, '#/vorgang/' + v.id));
        } });
    },
    gVersand: function (el) {
      var g = findeG(el.dataset.id), v = g && versandFuer(g); if (!g || !v) return;
      var vorher = merke();
      g.status = 'Unterwegs'; setzeSchritt(v, 'versand', true); speichern(); zeichne();
      toast(g.modell + ' ist unterwegs zu ' + L.name(d, g.pid) + '. Im Eintritt ist „Gerät nach Hause schicken“ damit erledigt. Sobald es da ist, klickst du auf „Ist angekommen“.', 'ok', zurueckAuf(vorher));
    },
    /* Vertrag: Ein Klick auf die Stufe setzt die beiden Schritte dazu passend. */
    vertrag: function (el) {
      var v = findeV(el.dataset.vid), n = Number(el.dataset.stufe); if (!v || !istPersonal()) return;
      var vorher = merke();
      setzeSchritt(v, 'vertrag', n >= 1); setzeSchritt(v, 'signatur', n >= 2); ui.gehalten[v.id + '-vertrag'] = true; ui.gehalten[v.id + '-signatur'] = true;
      speichern(); zeichne(); toast('Vertrag: ' + L.VERTRAG_STUFEN[n] + '.' + (n === 2 ? ' Leg ihn in Kenjo ab.' : ''), 'ok', zurueckAuf(vorher));
    },
    /* Datenschutzinformation ansehen und als übergeben markieren. Im Prototyp geht nichts raus. */
    dsInfo: function (el) {
      var v = findeV(el.dataset.vid), p = v && L.person(d, v.pid); if (!v || !p) return;
      var schon = !!(v.done && v.done.dsInfo);
      frage({ titel: 'Datenschutzinformation für ' + p.vorname, text: schon ? 'Diese Information hat ' + p.vorname + ' am ' + L.de(v.done.dsInfo) + ' bekommen.' : 'So bekommt ' + p.vorname + ' die Information, bevor der Fragebogen kommt. Der Text entsteht aus der Liste unter „Meine Daten“.',
        okLabel: schon ? 'Schließen' : 'Als übergeben markieren', nurOk: schon,
        inhalt: '<div class="ds-info" tabindex="0" role="region" aria-label="Vorschau der Datenschutzinformation">' + dsInfoHtml(p) + '</div><p class="modal-danach">Im Prototyp geht nichts raus. In Kontor geht die Information an die private Adresse. Der Link zum Fragebogen kommt erst danach.</p>',
        ok: function () {
          if (schon) return;
          var vorher = merke();
          setzeSchritt(v, 'dsInfo', true); v.verlauf.push([HEUTE, 'Datenschutzinformation übergeben', 'Personal']); ui.gehalten[v.id + '-dsInfo'] = true;
          speichern(); zeichne(); toast(p.vorname + ' hat die Datenschutzinformation. Der Schritt ist abgehakt.', 'ok', zurueckAuf(vorher));
        } });
    },
    /* Auskunft nach Art. 15 DSGVO anfragen. Im Prototyp landet die Anfrage bei Personal auf der Übersicht. */
    auskunft: function () {
      var i = ich(), bis = L.plusMonate(HEUTE, 1);
      frage({ titel: 'Auskunft anfragen', text: 'Personal bekommt deine Anfrage und schickt dir eine Kopie aller Angaben über dich, spätestens am ' + L.de(bis) + '.', okLabel: 'Anfrage senden',
        inhalt: '<p class="modal-danach">Im Prototyp geht keine Mail raus. Die Anfrage erscheint bei Personal auf der Übersicht.</p>',
        ok: function () {
          var vorher = merke(); d.anfragen = d.anfragen || [];
          d.anfragen.push({ id: d.anfragen.reduce(function (m, a) { return Math.max(m, a.id); }, 0) + 1, wer: i.schluessel, name: i.name, pid: i.p ? i.p.id : 0, datum: HEUTE, bis: bis, erledigt: '' });
          speichern(); zeichne(); toast('Deine Anfrage ist bei Personal. Die Antwort kommt spätestens am ' + L.de(bis) + '.', 'ok', zurueckAuf(vorher));
        } });
    },
    auskunftErledigt: function (el) {
      var a = (d.anfragen || []).filter(function (x) { return x.id === Number(el.dataset.id); })[0]; if (!a) return;
      var vorher = merke(); a.erledigt = HEUTE; speichern(); zeichne(); toast('Erledigt. ' + a.name + ' sieht unter „Meine Daten“, dass die Auskunft beantwortet ist.', 'ok', zurueckAuf(vorher));
    },
    /* Willkommensmail: ansehen, anpassen, senden. Im Prototyp geht keine Mail raus. */
    mail: function (el) {
      var v = findeV(el.dataset.vid), p = v && L.person(d, v.pid); if (!v || !p) return;
      var vorlage = d.mailVorlage || KP.MAIL_VORLAGE;
      frage({ titel: 'Willkommensmail an ' + p.vorname, text: 'So geht die Mail raus. Du kannst den Text vorher anpassen.', okLabel: 'Senden',
        inhalt: '<div class="mail-kopf"><span><b>An:</b> ' + (p.privatMail ? mailHtml(p.privatMail) : 'private Adresse aus Kenjo') + '</span><span><b>Betreff:</b> Willkommen bei uns, ' + esc(p.vorname) + '</span></div>' +
          '<label class="unsichtbar" for="mail-text">Text der Mail</label><textarea id="mail-text" class="mail-text" rows="12" data-vid="' + v.id + '">' + esc(L.mailText(vorlage, d, v, p)) + '</textarea>' +
          '<details class="mail-vorlage"><summary>Vorlage für alle künftigen Mails ändern</summary><p>Die Wörter in Klammern füllt Kontor für jede Person: ' + KP.MAIL_PLATZHALTER.map(function (k) { return '<code>{' + k + '}</code>'; }).join(' ') + '</p>' +
          '<label class="unsichtbar" for="mail-vorlage">Vorlage</label><textarea id="mail-vorlage" class="mail-text" rows="9">' + esc(vorlage) + '</textarea>' +
          '<div class="mail-knoepfe"><button type="button" class="btn sekundaer klein" data-akt="mailVorlage" data-vid="' + v.id + '">Vorlage speichern und Text neu füllen</button><button type="button" class="btn still klein" data-akt="mailStandard" data-vid="' + v.id + '">Unsere Standardvorlage nehmen</button></div></details>' +
          '<p class="modal-danach">Im Prototyp geht keine Mail raus. In Kontor kommt sie von deiner Adresse.</p>',
        ok: function () {
          var text = ($('mail-text') || {}).value || '';
          if (!text.trim()) { toast('Die Mail ist leer. Schreib ein paar Zeilen oder nimm die Vorlage.', 'info'); return false; }
          if (/\{[^{}]+\}/.test(text)) { toast('Im Text steht noch ein Platzhalter in Klammern. Bitte ersetze ihn.', 'info'); $('mail-text').focus(); return false; }
          var vorher = merke();
          setzeSchritt(v, 'willkommen', true); v.verlauf.push([HEUTE, 'Willkommensmail gesendet (im Prototyp nur angedeutet)', 'Personal']); ui.gehalten[v.id + '-willkommen'] = true;
          speichern(); zeichne(); toast('Die Willkommensmail an ' + p.vorname + ' ist raus. Der Schritt ist abgehakt.', 'ok', zurueckAuf(vorher));
        } });
    },
    mailVorlage: function (el) {
      var v = findeV(el.dataset.vid), p = v && L.person(d, v.pid), t = ($('mail-vorlage') || {}).value || ''; if (!v || !p) return;
      if (!t.trim()) { toast('Die Vorlage ist leer. Schreib ein paar Zeilen oder nimm unsere Standardvorlage.', 'info'); return; }
      d.mailVorlage = t; speichern(); $('mail-text').value = L.mailText(t, d, v, p); toast('Vorlage gespeichert. Sie gilt ab jetzt für alle Willkommensmails.', 'ok');
    },
    mailStandard: function (el) {
      var v = findeV(el.dataset.vid), p = v && L.person(d, v.pid); if (!v || !p) return;
      d.mailVorlage = KP.MAIL_VORLAGE; speichern(); $('mail-vorlage').value = KP.MAIL_VORLAGE; $('mail-text').value = L.mailText(KP.MAIL_VORLAGE, d, v, p); toast('Die Standardvorlage ist wieder da.', 'info');
    },
    wort: function (el) {
      var w = KP.WORTE[el.dataset.key]; if (!w) return;
      frage({ titel: w.titel, text: w.text, okLabel: 'Verstanden', nurOk: true, inhalt: w.mehr ? '<p class="modal-danach">' + esc(w.mehr) + '</p>' : '', ok: function () { var z = ui.modalZurueck; setTimeout(function () { if (z && document.body.contains(z)) z.focus(); }, 0); } });
    },
    /* Jedes Jahr wieder: erledigt heißt, die Uhr läuft neu. */
    jahrErledigt: function (el) {
      var p = L.person(d, el.dataset.pid), art = el.dataset.art; if (!p) return;
      if (art === 'imma') { AKT.immaDa(el); return; }
      if (art === 'plan') { AKT.planVerlaengern(el); return; }
      var vorher = merke();
      p[art] = HEUTE; speichern(); zeichne();
      var naechste = L.wiederkehrend(d).filter(function (w) { return w.pid === p.id && w.art === art; })[0];
      toast((art === 'unterweisung' ? 'Einweisung von ' + p.vorname + ' notiert.' : 'Angebot an ' + p.vorname + ' notiert.') + (naechste ? ' Das nächste Mal am ' + L.de(naechste.faellig) + '.' : ''), 'ok', zurueckAuf(vorher));
    },
    gAusgeben: function (el) {
      var g = findeG(el.dataset.id); if (!g) return;
      if (g.status === 'Rückgabe offen') { toast('Dieses Gerät ist noch nicht zurück. Bestätige erst die Rückgabe.', 'info'); return; }
      var opt = personOptionen(function (p) { return L.status(d, p).k !== 'weg'; });
      frage({ titel: 'Gerät ausgeben', text: g.art + ' ' + g.modell + ' (' + g.sn + ') geht an:', okLabel: 'Ausgeben',
        inhalt: '<div class="feld"><label for="modal-person">Person</label><select id="modal-person"><option value="0">Bitte wählen</option>' + opt.map(function (o) { return '<option value="' + o.w + '">' + esc(o.t) + '</option>'; }).join('') + '</select><p class="fehler" id="modal-fehler" hidden></p><p class="hinweis">Wer ausgetreten ist, steht nicht in der Liste.</p></div>',
        ok: function () {
          var pid = Number($('modal-person').value), f = !pid ? 'Bitte wähle eine Person.' : darfBekommen(pid);
          if (f) { $('modal-fehler').innerHTML = icon('warn') + esc(f); $('modal-fehler').hidden = false; $('modal-person').setAttribute('aria-invalid', 'true'); $('modal-person').focus(); return false; }
          var vorher = merke();
          g.pid = pid; g.status = 'Ausgegeben'; speichern(); zeichne(); toast(g.art + ' ' + g.modell + ' ist jetzt bei ' + L.name(d, pid) + '.', 'ok', zurueckAuf(vorher));
        } });
    },
    gBearbeiten: function (el) {
      var g = findeG(el.dataset.id); if (!g) return;
      var auf = function () { ui.gNeu = { id: g.id, art: g.art, modell: g.modell, sn: g.sn === 'wird vergeben' ? '' : g.sn, pid: g.pid || 0, buero: g.buero || LISTEN.bueros[0], versuch: false }; ui.gEingang = formJson('geraete'); zeichne(); window.scrollTo({ top: 0, behavior: 'smooth' }); var f = $('f-gNeu-modell'); if (f) f.focus({ preventScroll: true }); };
      if (!ungespeichert()) { auf(); return; }
      frage({ titel: 'Eingaben verwerfen?', text: 'Du hast oben ein Gerät angefangen und noch nicht gespeichert. Wenn du jetzt ein anderes bearbeitest, gehen diese Eingaben verloren.', okLabel: 'Verwerfen', neinLabel: 'Zurück zu meinen Eingaben', gefahr: true, ok: auf });
    },
    gLoeschen: function (el) {
      var g = findeG(el.dataset.id); if (!g) return;
      var offen = g.status === 'Rückgabe offen';
      frage({ titel: 'Gerät löschen?', text: 'Das Gerät verschwindet aus der Liste:', okLabel: 'Gerät löschen', gefahr: true,
        inhalt: dl([['Gerät', g.art + ' ' + g.modell], ['Seriennummer', g.sn], ['Eingetragen bei', g.pid ? L.name(d, g.pid) : 'Lager'], ['Status', g.status]]) +
          '<p class="modal-danach">' + (offen ? 'Die Rückgabe ist noch offen. Den Schritt „Geräte zurück“ im Austritt hakst du danach selbst ab. ' : '') + 'Direkt danach kannst du das Löschen noch zurücknehmen.</p>',
        ok: function () {
          var vorher = merke();
          d.geraete = d.geraete.filter(function (q) { return q.id !== g.id; });
          if (ui.gNeu && ui.gNeu.id === g.id) ui.gNeu = null;
          speichern(); zeichne(); toast(g.art + ' ' + g.modell + ' ist gelöscht.', 'ok', zurueckAuf(vorher));
        } });
    },
    gSn: function (el) {
      var g = findeG(el.dataset.id); if (!g) return;
      frage({ titel: 'Seriennummer eintragen', text: g.art + ' ' + g.modell + (g.pid ? ' für ' + L.name(d, g.pid) : '') + '. Die Nummer steht meist auf der Unterseite oder auf dem Karton.', okLabel: 'Speichern',
        inhalt: '<div class="feld"><label for="modal-sn">Seriennummer</label><input id="modal-sn" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="30" placeholder="z. B. BSP-T14-0300"><p class="fehler" id="modal-fehler" hidden></p><p class="hinweis">Großbuchstaben, Ziffern und Bindestriche.</p></div>',
        ok: function () {
          var sn = L.snForm($('modal-sn').value), f = snFehler(sn, g.id, false);
          if (f) { $('modal-fehler').innerHTML = icon('warn') + esc(f); $('modal-fehler').hidden = false; $('modal-sn').setAttribute('aria-invalid', 'true'); $('modal-sn').focus(); return false; }
          var vorher = merke();
          g.sn = sn; speichern(); zeichne(); toast('Seriennummer ' + g.sn + ' gespeichert.', 'ok', zurueckAuf(vorher));
        } });
    },
    /* Checklisten */
    clSchalter: function (el) {
      var art = L.clBasis(ui.clTab), t = d.vorlagen[art][Number(el.dataset.nr)], wen = clBetroffen(art, t.key);
      var tun = function () {
        var vorher = merke(); t.aktiv = !t.aktiv; speichern(); zeichne();
        toast('„' + t.text + '“ ' + (t.aktiv ? 'gehört wieder zu allen Zeitplänen.' : 'ist aus allen Zeitplänen herausgenommen.'), t.aktiv ? 'ok' : 'info', zurueckAuf(vorher));
      };
      if (!wen.length && !(t.pflicht && t.aktiv)) { tun(); return; }
      frage({ titel: t.aktiv ? 'Schritt herausnehmen?' : 'Schritt wieder aufnehmen?', text: t.aktiv ? (wen.length ? 'Der Schritt verschwindet auch aus Zeitplänen, die schon laufen:' : 'Der Schritt fehlt dann in allen künftigen Zeitplänen:') : 'Der Schritt kommt auch in Zeitpläne, die schon laufen:', okLabel: t.aktiv ? 'Herausnehmen' : 'Aufnehmen',
        inhalt: dl([['Schritt', t.text], ['Zuständig', WER_LANG[t.wer]], t.pflicht && t.aktiv ? ['Achtung', 'Diesen Schritt gibt das Gesetz vor.'] : null, ['Betrifft', wen.join(', ') || 'gerade keinen laufenden Vorgang']]) + '<p class="modal-danach">Künftige Vorgänge bekommen die Änderung ebenfalls. Mit dem Schalter machst du sie jederzeit rückgängig.</p>', ok: tun });
    },
    clTage: function (el) {
      var art = L.clBasis(ui.clTab), t = d.vorlagen[art][Number(el.dataset.nr)], um = Number(el.dataset.um);
      if (Math.abs(t.tage + um) > 120) { toast('Mehr als 120 Tage Abstand gehen nicht. Bitte trage höchstens 120 ein.', 'info'); return; }
      if (t.ab === 'meldung' && t.tage + um < 0) { toast('Früher als am Tag der Meldung geht es nicht.', 'info'); return; }
      var wen = clBetroffen(art, t.key);
      var tun = function () {
        var vorher = merke(); t.tage += um; ui.clOk[art] = true; speichern(); zeichne();
        var k = $('ansicht').querySelector('[data-akt="clTage"][data-nr="' + el.dataset.nr + '"][data-um="' + um + '"]'); if (k) k.focus();
        toast('„' + t.text + '“ ist jetzt ' + L.wannText(t) + ' fällig.', 'ok', zurueckAuf(vorher));
      };
      if (!wen.length || ui.clOk[art]) { tun(); return; }
      frage({ titel: 'Fälligkeit verschieben?', text: 'Das Datum ändert sich auch in Zeitplänen, die schon laufen:', okLabel: 'Verschieben',
        inhalt: dl([['Schritt', t.text], ['Bisher', L.wannText(t)], ['Neu', L.wannText({ ab: t.ab, tage: t.tage + um })], ['Betrifft', wen.join(', ')]]) + '<p class="modal-danach">Für weitere Änderungen an dieser Checkliste fragen wir heute nicht noch einmal.</p>', ok: tun });
    },
    clStandard: function () {
      var std = KP.vorlagenStandard(), anders = 0;
      Object.keys(std).forEach(function (a) { std[a].forEach(function (s, i) { var t = d.vorlagen[a][i]; if (!t || t.key !== s.key || t.aktiv !== s.aktiv || t.tage !== s.tage) anders++; }); });
      if (!anders) { toast('Die Checklisten stehen schon auf dem Standard.', 'info'); return; }
      var laufend = d.vorgaenge.filter(function (v) { return L.stand(d, v).offen > 0; }).length;
      frage({ titel: 'Standard wiederherstellen?', text: 'Alle drei Checklisten gehen zurück auf den Anfang:', okLabel: 'Wiederherstellen',
        inhalt: dl([['Geänderte Schritte', String(anders)], ['Laufende Vorgänge', laufend + ', ihre Termine rechnen sich neu'], ['Bleibt erhalten', 'alle Vorgänge und abgehakten Schritte']]),
        ok: function () { var vorher = merke(); d.vorlagen = KP.vorlagenStandard(); speichern(); zeichne(); toast('Die Checklisten sind wieder auf dem Standard.', 'ok', zurueckAuf(vorher)); } });
    },
    /* Rahmen */
    thema: function () {
      var neu = document.documentElement.getAttribute('data-theme') === 'dunkel' ? 'hell' : 'dunkel';
      document.documentElement.setAttribute('data-theme', neu);
      lege(THEMA, neu);
      zeichneThema();
    },
    menue: function () { menue(!document.body.classList.contains('menue-offen')); },
    menueZu: function () { menue(false); },
    zuruecksetzen: function () {
      var anf = KP.beispieldaten(), mehr = function (jetzt, start, eins, viele) { var n = jetzt.length - start.length; return n > 0 ? (n === 1 ? eins : n + ' ' + viele) : ''; };
      var weg = [mehr(d.personen, anf.personen, '1 Person', 'Personen'), mehr(d.vorgaenge, anf.vorgaenge, '1 Vorgang', 'Vorgänge'), mehr(d.geraete, anf.geraete, '1 Gerät', 'Geräte')].filter(Boolean);
      frage({ titel: 'Beispieldaten zurücksetzen?', text: 'Danach ist alles wieder wie beim ersten Öffnen:', okLabel: 'Zurücksetzen', gefahr: true,
        inhalt: dl([['Von dir angelegt', weg.length ? weg.join(', ') + ' werden gelöscht' : 'nichts'], ['Abgehakte Schritte', 'gehen zurück auf den Anfang'], ['Checklisten', 'gehen zurück auf den Standard'], ['Entwürfe', 'werden gelöscht']]) + '<p class="modal-danach">Das lässt sich nicht zurücknehmen. Danach startet die kurze Tour noch einmal.</p>', ok: function () {
        d = KP.beispieldaten(); ui = neuUi(); speichern(); lege(ENTWURF, null); EN.akt = { e: '', a: '', x: '' }; EN.zeit = {}; EN.seit = {}; lege(TOUR, null); menue(false); ui.tourNachWechsel = true; ui.darfWeg = true; geheZu('#/uebersicht'); toast('Die Beispieldaten sind wieder auf dem Anfangsstand.');
      } });
    },
    modalZu: function () { modalZu(); },
    modalDritt: function () { var m = ui.modal; if (!m || !m.dritt) return; ui.modal = null; zeichneModal(); m.dritt.fn(); },
    modalOk: function () { var m = ui.modal; if (!m) return; if (m.ok() === false) return; ui.modal = null; zeichneModal(); },
    toastZu: function () { clearTimeout(toastUhr); toastWeg(); },
    toastUndo: function () { var f = toastZurueck; toastZurueck = null; clearTimeout(toastUhr); if (f) f(); },
    tour: function () { menue(false); if (route.seite !== 'uebersicht') { ui.tourNachWechsel = true; geheZu('#/uebersicht'); } else tourZeige(0); },
    tourWeiter: function () { if (ui.tour >= TOUR_SCHRITTE.length - 1) tourEnde(); else tourZeige(ui.tour + 1); },
    tourZurueck: function () { if (ui.tour > 0) tourZeige(ui.tour - 1); },
    tourEnde: function () { tourEnde(); }
  };
  function menue(auf) {
    document.body.classList.toggle('menue-offen', auf);
    document.querySelector('.schleier').hidden = !auf;
    document.querySelector('[data-akt="menue"]').setAttribute('aria-expanded', String(auf));
  }

  /* ---------- Kurze Tour beim ersten Öffnen ---------- */
  var TOUR_PERSONAL = [
    { titel: 'Willkommen bei Kontor Personal', text: 'Hier planst du Eintritte, Austritte und Wechsel und siehst jederzeit, was schon erledigt ist. Die Tour dauert eine halbe Minute. Alle Namen sind erfunden, du kannst also nichts kaputt machen.' },
    { ziel: ['#heute'], titel: 'Das steht heute an', text: 'Ganz oben steht, womit du am besten anfängst. Daneben siehst du, was überfällig ist und was diese Woche noch kommt. Ein Klick auf eine Zahl zeigt dir genau diese Aufgaben.' },
    { ziel: ['#heute .haken', '#aufgaben .haken'], titel: 'Abhaken mit einem Klick', text: 'Erledigt? Dann klick auf das Kästchen. Falsch geklickt? Unten erscheint für ein paar Sekunden „Rückgängig“.' },
    { ziel: ['#laufend .mensch', '#laufend'], titel: 'Wer kommt, wer geht, wer wechselt', text: 'Jede Karte ist eine Person mit ihrem Eintritt, Austritt oder Wechsel. Du siehst die Phase und wie weit ihr seid. Ein Klick öffnet den Zeitplan. Dort kannst du ihn auch drucken.' },
    { ziel: ['#warten'], titel: 'Nicht mehr hinterherlaufen', text: 'Hier steht, was gerade bei der IT, beim Hardware-Team oder bei der Lohnbuchhaltung liegt. Dauert es zu lange, erinnerst du mit einem Klick.' },
    { ziel: ['#kal-kurz', '.nav-punkt[href="#/kalender"]'], titel: 'Der Kalender in der Mitte', text: 'Hier siehst du die Woche oder den Monat: erste und letzte Tage, Aufgaben, Gespräche und Feiertage. Mit den Schaltern blendest du einzelne Arten aus, Kontor merkt sich die Wahl. Im ganzen Kalender gibt es die Woche auch als Zeitraster und den Knopf „Zeit vorschlagen“.' },
    { ziel: ['.nav-punkt[href="#/stellen"]', '[data-akt="menue"]'], titel: 'Vor dem Eintritt: Stellen', text: 'Unter „Stellen“ schreibst du eine Stelle aus und siehst, wie viele Tage bis zum Einsendeschluss bleiben. Die Bewerbungen sortierst du in Spalten, die Teamleitung schätzt mit ein. Gibst du eine Zusage, legt Kontor den Eintritt als Entwurf an und reserviert die Ausstattung.' },
    { ziel: ['.nav-punkt[href="#/eintritt"]', '[data-akt="menue"]'], titel: 'Etwas Neues melden', text: 'Im Menü findest du „Neuer Eintritt“, „Austritt melden“ und „Wechsel melden“. Du füllst ein kurzes Formular aus. Daraus entsteht der Zeitplan für alle Beteiligten. Was du nicht fertig machst, bleibt als Entwurf unter „Vorgänge“ liegen.' },
    { ziel: ['.nav-punkt[href="#/wiederkehrend"]', '[data-akt="menue"]'], titel: 'Was jedes Jahr wiederkommt', text: 'Unter „Jedes Jahr“ steht, wann die nächste Einweisung in den Arbeitsschutz oder die nächste Immatrikulation fällig ist.' },
    { ziel: ['#sicht'], titel: 'Mit anderen Augen sehen', text: 'Mit „Ansicht als“ schaust du dir Kontor aus Sicht der IT, des Hardware-Teams, der Lohnbuchhaltung oder einer Teamleitung an. Den Umschalter gibt es nur hier im Prototyp.' },
    { ziel: ['.suche'], titel: 'Schnell finden', text: 'Tippe einen Namen, ein Team oder eine Seriennummer ein, um direkt zur Person oder zum Gerät zu springen.' },
    { ziel: ['#tourKnopf', '#anleitungKnopf'], titel: 'Das war es schon', text: 'Über den runden Knopf mit dem Dreieck siehst du dir die Tour jederzeit noch einmal an. Das Fragezeichen daneben öffnet die Anleitung mit allen Abläufen und Bildern. Mit „Beispieldaten zurücksetzen“ unten links fängst du wieder von vorn an.' }
  ];
  var TOUR_ENDE = { ziel: ['#tourKnopf', '#anleitungKnopf'], titel: 'Das war es schon', text: 'Über den runden Knopf mit dem Dreieck siehst du dir die Tour jederzeit noch einmal an. Das Fragezeichen daneben öffnet die Anleitung mit allen Abläufen und Bildern.' };
  var TOUR_HAKEN = { ziel: ['#heute .haken', '#aufgaben .haken', '#heute'], titel: 'Abhaken mit einem Klick', text: 'Erledigt? Dann klick auf das Kästchen. Falsch geklickt? Unten erscheint für ein paar Sekunden „Rückgängig“.' };
  var TOUR_SUCHE = { ziel: ['.suche'], titel: 'Schnell finden', text: 'Tippe einen Namen oder ein Team ein, um direkt zur Person zu springen.' };
  /* Jede Rolle bekommt ihre eigene kurze Tour (Entscheidung 2). Sie zeigt nur, was diese Rolle sieht und tut. */
  var TOUREN = {
    Personal: TOUR_PERSONAL,
    Admin: [
      { titel: 'Willkommen bei Kontor Personal', text: 'Du machst die Personalarbeit für dein Unternehmen. Du siehst und meldest nur dort Eintritte, Austritte und Wechsel. Alle Namen sind erfunden.' },
      { ziel: ['#heute'], titel: 'Das steht heute an', text: 'Ganz oben steht, womit du am besten anfängst. Es geht nur um dein Unternehmen.' },
      TOUR_HAKEN,
      { ziel: ['.nav-punkt[href="#/eintritt"]', '[data-akt="menue"]'], titel: 'Etwas Neues melden', text: 'Im Menü findest du „Neuer Eintritt“, „Austritt melden“ und „Wechsel melden“. Checklisten und Einstellungen gelten für alle Unternehmen, die pflegt die Personalabteilung.' },
      TOUR_ENDE
    ],
    Geschaeftsfuehrung: [
      { titel: 'Willkommen bei Kontor Personal', text: 'Du siehst alle Eintritte, Austritte, Wechsel und Stellen und wie weit sie sind. Du liest nur, abhaken und anlegen machen die anderen. Alle Namen sind erfunden.' },
      { ziel: ['#laufend .mensch', '#laufend'], titel: 'Wer kommt, wer geht', text: 'Jede Karte ist eine Person mit ihrem Vorgang. Ein Schloss heißt: noch vertraulich, das sehen nur Personal und du.' },
      { ziel: ['#kal-kurz', '.nav-punkt[href="#/kalender"]'], titel: 'Der Kalender', text: 'Erste und letzte Tage, Aufgaben, Gespräche und Feiertage auf einen Blick.' },
      TOUR_ENDE
    ],
    Teamleitung: [
      { titel: 'Willkommen bei Kontor Personal', text: 'Du siehst dein Team: wer kommt, wer geht und wer wechselt. Alle Namen sind erfunden.' },
      { ziel: ['#heute'], titel: 'Deine Aufgaben fürs Team', text: 'Hier stehen die Schritte, die bei dir liegen, zum Beispiel die Begrüßung am ersten Tag oder ein Gespräch in der Probezeit.' },
      TOUR_HAKEN,
      { ziel: ['.nav-punkt[href="#/stellen"]', '[data-akt="menue"]'], titel: 'Deine Stellen', text: 'Unter „Stellen“ siehst du die Bewerbungen für dein Team und schätzt sie ein: „Passt“, „Unsicher“ oder „Passt nicht“, immer mit einem Satz dazu.' },
      TOUR_ENDE
    ],
    IT: [
      { titel: 'Willkommen bei Kontor Personal', text: 'Du siehst einen Eintritt, Austritt oder Wechsel erst, wenn ein Schritt für die IT darin steht. Alle Namen sind erfunden.' },
      { ziel: ['#heute'], titel: 'Deine Schritte', text: 'Konten, Programme und Zugänge: Hier steht, was bald fällig ist. In Kontor werden deine Schritte von selbst grün, sobald du sie in Kontor ausgeführt hast.' },
      { ziel: ['#kal-kurz', '.nav-punkt[href="#/kalender"]'], titel: 'Der Kalender', text: 'Du siehst deine Schritte und die der anderen, auf die du wartest, zum Beispiel den unterschriebenen Vertrag.' },
      TOUR_SUCHE, TOUR_ENDE
    ],
    Hardware: [
      { titel: 'Willkommen bei Kontor Personal', text: 'Du bestellst Geräte, richtest sie ein, gibst sie aus und nimmst sie zurück. Alle Namen sind erfunden.' },
      { ziel: ['#heute'], titel: 'Deine Schritte', text: 'Hier steht, welches Gerät wann bestellt, eingerichtet oder zurückgenommen werden muss.' },
      TOUR_HAKEN,
      { ziel: ['.nav-punkt[href="#/geraete"]', '[data-akt="menue"]'], titel: 'Die Geräte', text: 'Unter „Geräte“ siehst du, was in welchem Büro liegt und was für kommende Eintritte gekauft werden muss.' },
      TOUR_SUCHE, TOUR_ENDE
    ],
    Lohn: [
      { titel: 'Willkommen bei Kontor Personal', text: 'Du siehst deine Schritte, zum Beispiel die Anmeldung bei der Krankenkasse und die letzte Abrechnung. Alle Namen sind erfunden.' },
      { ziel: ['#heute'], titel: 'Deine Schritte', text: 'Hier steht, was bald fällig ist. Ein Klick öffnet den Zeitplan der Person.' },
      TOUR_HAKEN,
      { ziel: ['.nav-punkt[href="#/personen"]', '[data-akt="menue"]'], titel: 'Geschützte Angaben', text: 'Steuer, Sozialversicherung und Bank stehen auf dem Stammdatenblatt verdeckt. Du deckst eine Angabe nur auf, wenn du sie brauchst. Das steht dann im Verlauf.' },
      TOUR_ENDE
    ],
    Mitarbeitende: [
      { titel: 'Willkommen bei Kontor Personal', text: 'Hier siehst du dein eigenes Stammdatenblatt. Alle Namen sind erfunden.' },
      { ziel: ['#oeffentlich'], titel: 'Wer kommt, wer geht', text: 'Hier steht, wer neu anfängt und wer uns verlässt, sobald es bekannt gegeben ist.' },
      { ziel: ['.nav-punkt[href="#/meinedaten"]', '[data-akt="menue"]'], titel: 'Meine Daten', text: 'Hier siehst du, was über dich gespeichert ist, wo es liegt und wer es sieht. Dort kannst du auch Auskunft anfragen.' },
      { ziel: ['#tourKnopf'], titel: 'Das war es schon', text: 'Fragen beantwortet die Personalabteilung. Die Tour siehst du über den runden Knopf mit dem Dreieck noch einmal.' }
    ],
    Neu: [
      { titel: 'Willkommen', text: 'Schön, dass du bald bei uns anfängst. Hier füllst du deinen Fragebogen aus. Alle Namen sind erfunden.' },
      { ziel: ['.fb-stufen', '.stufe', '#ansicht h1'], titel: 'Schritt für Schritt', text: 'Du gehst die Schritte nacheinander durch. Kontor speichert beim Tippen. Fehlt etwas, sagt dir das Feld, was.' },
      { ziel: ['#tourKnopf'], titel: 'Das war es schon', text: 'Fragen beantwortet die Personalabteilung. Die Tour siehst du über den runden Knopf mit dem Dreieck noch einmal.' }
    ]
  };
  var TOUR_SCHRITTE = TOUR_PERSONAL;
  function tourFuer() { var r = rolle(); return TOUREN[r.anzeige] || TOUREN[r.rolle] || TOUR_PERSONAL; }
  /* „gesehen“ heißt: alle Touren gesehen. Sonst merkt sich der Browser je Rolle, wer die Tour schon kennt. */
  function tourGesehen(r) { var h = hole(TOUR); if (h === 'gesehen') return true; try { return (JSON.parse(h || '[]') || []).indexOf(r) >= 0; } catch (err) { return false; } }
  function tourMerken(r) { var h = hole(TOUR); if (h === 'gesehen') return; var l = []; try { l = JSON.parse(h || '[]') || []; } catch (err) { l = []; } if (l.indexOf(r) < 0) l.push(r); lege(TOUR, JSON.stringify(l)); }
  function tourZiel(liste) {
    for (var i = 0; i < (liste || []).length; i++) {
      var el = document.querySelector(liste[i]); if (!el) continue;
      var r = el.getBoundingClientRect(), stil = getComputedStyle(el);
      if (r.width > 0 && r.height > 0 && stil.visibility !== 'hidden' && r.right > 0 && r.left < window.innerWidth) return el;
    }
    return null;
  }
  function tourZeige(nr) {
    if (ui.tour === null) TOUR_SCHRITTE = tourFuer();
    var s = TOUR_SCHRITTE[nr], ort = $('tour'), erst = ui.tour === null;
    ui.tour = nr;
    if (erst) ui.tourZurueck = document.activeElement;
    var ziel = tourZiel(s.ziel);
    if (ziel) ziel.scrollIntoView({ block: 'center', behavior: 'auto' });
    ort.innerHTML = '<div class="tour-sperre"></div><div class="tour-licht' + (ziel ? '' : ' ohne') + '"></div>' +
      '<div class="tour-karte" role="dialog" aria-modal="true" aria-labelledby="tour-titel" aria-describedby="tour-text"><span class="etikett">Kurze Tour · ' + (nr + 1) + ' von ' + TOUR_SCHRITTE.length + '</span>' +
      '<h2 id="tour-titel">' + s.titel + '</h2><p id="tour-text">' + s.text + '</p>' +
      '<div class="tour-punkte" aria-hidden="true">' + TOUR_SCHRITTE.map(function (x, i) { return '<span class="' + (i === nr ? 'an' : '') + '"></span>'; }).join('') + '</div>' +
      '<div class="tour-fuss">' + (nr < TOUR_SCHRITTE.length - 1 ? '<button type="button" class="btn still klein" data-akt="tourEnde">Überspringen</button>' : '<span></span>') + '<span class="tour-rechts">' +
      (nr > 0 ? '<button type="button" class="btn sekundaer klein" data-akt="tourZurueck">Zurück</button>' : '') +
      '<button type="button" class="btn primaer klein" id="tour-weiter" data-akt="tourWeiter">' + (nr === 0 ? 'Tour starten' : (nr === TOUR_SCHRITTE.length - 1 ? 'Fertig' : 'Weiter')) + '</button></span></div></div>';
    document.body.classList.add('tour-offen');
    tourLage();
    $('tour-weiter').focus({ preventScroll: true });
  }
  function tourLage() {
    if (ui.tour === null) return;
    var ort = $('tour'), licht = ort.querySelector('.tour-licht'), karte = ort.querySelector('.tour-karte'); if (!karte) return;
    var ziel = tourZiel(TOUR_SCHRITTE[ui.tour].ziel), bw = window.innerWidth, bh = window.innerHeight, kw = karte.offsetWidth, kh = karte.offsetHeight, rand = 12;
    if (!ziel) { karte.style.left = Math.max(rand, (bw - kw) / 2) + 'px'; karte.style.top = Math.max(rand, (bh - kh) / 2) + 'px'; return; }
    var r = ziel.getBoundingClientRect(), p = 6;
    licht.style.left = (r.left - p) + 'px'; licht.style.top = (r.top - p) + 'px'; licht.style.width = (r.width + 2 * p) + 'px'; licht.style.height = (r.height + 2 * p) + 'px';
    var oben = r.bottom + p + 12;
    if (oben + kh > bh - rand) oben = r.top - p - 12 - kh;
    if (oben < rand) oben = Math.max(rand, bh - kh - rand);
    karte.style.top = oben + 'px';
    karte.style.left = Math.min(Math.max(rand, r.left), bw - kw - rand) + 'px';
  }
  function tourEnde() {
    ui.tour = null; $('tour').innerHTML = ''; document.body.classList.remove('tour-offen'); tourMerken(rolle().anzeige);
    var z = ui.tourZurueck; if (z && document.body.contains(z)) z.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  window.addEventListener('resize', tourLage);
  var kalBreit = !kalSchmal();
  window.addEventListener('resize', function () { var b = !kalSchmal(); if (b !== kalBreit) { kalBreit = b; if (route.seite === 'kalender' && !ui.modal) zeichne(); } });
  window.addEventListener('scroll', tourLage, { passive: true });

  /* Kam man von „Prüfen“, um etwas Fehlendes einzutragen, geht es von selbst zurück, sobald der Schritt vollständig ist. */
  function autoZurueck(formArt) {
    var vp = ui.vonPruefen; if (!vp || !vp.fehlt || vp.art !== formArt) return;
    setTimeout(function () {
      var art = vp.art; if (ui.vonPruefen !== vp || ui.dp || ui.modal || ui[art].step === FORM[art].namen.length) return;
      if (!fStand(art)[ui[art].step - 1].fehl.length) { AKT.zuPruefen({ dataset: { art: art } }); toast('Alles da, zurück zur Prüfung.', 'ok'); }
    }, 0);
  }
  /* ---------- Ereignisse ---------- */
  document.addEventListener('click', function (ev) {
    var el = ev.target.closest('[data-akt]');
    if (ui.dp && !ev.target.closest('.datum-feld')) { ui.dp = null; zeichne(); }
    if (ui.wofuer && !ev.target.closest('.wofuer-knopf, .popover')) { ui.wofuer = ''; zeichne(); }
    if (el && el.getAttribute('aria-busy') === 'true') return;
    if (el && AKT[el.dataset.akt]) {
      var fmA = el.closest('form[data-form]');
      AKT[el.dataset.akt](el, ev);
      if (fmA && /^(setze|umschalten|tagUm|verteilen)$/.test(el.dataset.akt)) autoZurueck(fmA.dataset.form);
      return;
    }
    if (!ev.target.closest('.suche')) $('suchtreffer').hidden = true;
  });
  /* Seriennummern schreiben wir beim Tippen groß, die Schreibmarke bleibt an ihrer Stelle. */
  function grossTippen(el) {
    var w = el.value.toUpperCase().replace(/\s+/g, '');
    if (w !== el.value) { var pos = Math.min(el.selectionStart || w.length, w.length); el.value = w; try { el.setSelectionRange(pos, pos); } catch (err) { /* manche Felder kennen das nicht */ } }
    return w;
  }
  document.addEventListener('input', function (ev) {
    var el = ev.target;
    if (el.id === 'suchfeld') { zeichneSuche(); return; }
    if (el.id === 'modal-sn') { grossTippen(el); return; }
    var pfad = el.dataset && el.dataset.feld; if (!pfad) return;
    var w = el.dataset.typ === 'zahl' ? Number(el.value) : el.value;
    if (pfad === 'gNeu.sn') w = grossTippen(el);
    if (el.dataset.datum) {
      if (!ev.inputType || ev.inputType.indexOf('insert') === 0) { var m = L.datumMaske(el.value); if (m !== el.value) { el.value = m; try { el.setSelectionRange(m.length, m.length); } catch (err) { /* egal */ } } }
      var r = L.datumLesen(el.value, { vergangen: el.dataset.datum === 'geburt', heute: HEUTE });
      w = r.ok ? r.wert : el.value.trim(); ui.datumFehler[pfad] = r.ok ? '' : r.fehler;
    }
    if (el.tagName === 'SELECT' || el.type === 'date') ui.beruehrt[pfad] = true;
    setze(ui, pfad, w); nachSetzen(pfad, w); zeichne();
  });
  /* Ein Feld gilt als berührt, sobald man es verlässt. Erst dann prüfen wir das Format. Während eines Klicks zeichnen wir nicht neu, sonst verrutscht das Ziel. */
  var zeigerUnten = false, zeichneNachKlick = false;
  document.addEventListener('pointerdown', function () { zeigerUnten = true; });
  function zeigerHoch() { zeigerUnten = false; if (zeichneNachKlick) { zeichneNachKlick = false; setTimeout(function () { if (!ui.modal) zeichne(); }, 0); } }
  document.addEventListener('pointerup', zeigerHoch);
  document.addEventListener('pointercancel', zeigerHoch);
  document.addEventListener('focusout', function (ev) {
    var el = ev.target, pfad = el.dataset && el.dataset.feld;
    /* Kam man von „Prüfen“, um etwas Fehlendes einzutragen, geht es von selbst zurück, sobald der Schritt vollständig ist. */
    var fm = el.closest && el.closest('form[data-form]');
    if (pfad && fm) autoZurueck(fm.dataset.form);
    /* Ein getipptes Datum steht nach dem Verlassen immer als TT.MM.JJJJ da. */
    if (pfad && el.dataset.datum) { var dw = lese(ui, pfad); if (L.gueltig(dw) && el.value !== L.de(dw)) el.value = L.de(dw); }
    if (!pfad || ui.beruehrt[pfad] || !el.closest('form[data-form]')) return;
    ui.beruehrt[pfad] = true;
    if (zeigerUnten) zeichneNachKlick = true; else zeichne();
  });
  document.addEventListener('focusin', function (ev) {
    var el = ev.target, fm = el.closest && el.closest('form[data-form]');
    if (fm && el.id && F_LEER[fm.dataset.form]) ui.letztesFeld[fm.dataset.form] = el.id;
  });
  /* Ändert ein anderer Tab die Daten oder die Entwürfe, zieht dieser Tab nach. So geht nichts verloren und nichts wird doppelt angelegt. */
  window.addEventListener('storage', function (ev) {
    if (ev.key === SPEICHER) { d = laden(); if (!ui.modal) zeichne(); }
    if (ev.key === ENTWURF) { ladeEntwurf(); ui.eingang = formJson(); if (!ui.modal) zeichne(); }
  });
  document.addEventListener('change', function (ev) {
    if (ev.target.id === 'sichtRolle') setzeSicht(ev.target.value, rolle().pid, 'sichtRolle');
    if (ev.target.id === 'sichtPid') setzeSicht('Teamleitung', Number(ev.target.value), 'sichtPid');
    if (ev.target.id === 'sichtNeu') setzeSicht('Neu', Number(ev.target.value), 'sichtNeu');
    if (ev.target.id === 'sichtFirma') setzeSicht('Admin', 0, 'sichtFirma');
    if (ev.target.dataset && ev.target.dataset.vorlageTeam) {
      var vt = ev.target.dataset.vorlageTeam, vf = ev.target.dataset.vorlageFeld, vv = JSON.parse(JSON.stringify(L.vorlage(d, vt))), vvor = merke();
      vv[vf] = vf === 'software' ? L.sauber(ev.target.value) : ev.target.value; d.ausstattung = d.ausstattung || {}; d.ausstattung[vt] = vv; speichern(); zeichne();
      toast('Team ' + vt + ': ' + (vf === 'geraet' ? 'Gerät ist jetzt ' + vv.geraet : 'Programme gespeichert') + '. Das gilt für neue Eintritte.', 'ok', zurueckAuf(vvor));
    }
    if (ev.target.dataset && ev.target.dataset.stamm) {
      var su = ev.target.dataset.stamm, sb = ev.target.value, svor = merke();
      d.einstellungen = d.einstellungen || { vollzeit: 40, urlaub: 30 }; d.einstellungen.stammbuero = Object.assign({}, d.einstellungen.stammbuero || {}); d.einstellungen.stammbuero[su] = sb;
      speichern(); zeichne(); toast('Stammbüro von ' + su + ' ist jetzt ' + L.bueroText(sb) + '. Das gilt für neue Einträge.', 'ok', zurueckAuf(svor));
    }
  });
  /* Bewerbungen per Ziehen verschieben, nur am Rechner. Knöpfe gibt es immer. */
  document.addEventListener('dragstart', function (ev) {
    var k = ev.target.closest && ev.target.closest('.b-karte[draggable="true"]'); if (!k) return;
    ui.zieht = Number(k.dataset.bid); k.classList.add('zieht');
    try { ev.dataTransfer.effectAllowed = 'move'; ev.dataTransfer.setData('text/plain', k.dataset.bid); } catch (err) { /* manche Browser wollen das nicht */ }
  });
  document.addEventListener('dragend', function () { ui.zieht = 0; [].forEach.call(document.querySelectorAll('.b-spalte.ziel, .b-karte.zieht'), function (x) { x.classList.remove('ziel'); x.classList.remove('zieht'); }); });
  document.addEventListener('dragover', function (ev) {
    var sp = ui.zieht && ev.target.closest && ev.target.closest('.b-spalte'); if (!sp) return;
    ev.preventDefault(); [].forEach.call(document.querySelectorAll('.b-spalte.ziel'), function (x) { if (x !== sp) x.classList.remove('ziel'); }); sp.classList.add('ziel');
  });
  document.addEventListener('drop', function (ev) {
    var sp = ui.zieht && ev.target.closest && ev.target.closest('.b-spalte'); if (!sp) return;
    ev.preventDefault(); var bid = ui.zieht; ui.zieht = 0; sp.classList.remove('ziel'); bVerschieben(bid, sp.dataset.stufe);
  });
  document.addEventListener('submit', function (ev) {
    var f = ev.target.dataset.form; if (!f) return;
    ev.preventDefault();
    if (ui.vonPruefen && ui.vonPruefen.art === f && FORM[f] && ui[f].step !== FORM[f].namen.length) { AKT.zuPruefen({ dataset: { art: f } }); return; }
    ({ e: AKT.eWeiter, a: AKT.aWeiter, x: AKT.xMelden, g: AKT.gNeuSpeichern, f: AKT.fWeiter, s: AKT.sWeiter })[f]();
  });
  function fangeTab(ev, ort) {
    var f = ort.querySelectorAll('button, select, input, textarea, summary, a[href]'); if (!f.length) return;
    var erst = f[0], letzt = f[f.length - 1];
    if (!ort.contains(document.activeElement)) { ev.preventDefault(); erst.focus(); }
    else if (ev.shiftKey && document.activeElement === erst) { ev.preventDefault(); letzt.focus(); }
    else if (!ev.shiftKey && document.activeElement === letzt) { ev.preventDefault(); erst.focus(); }
  }
  document.addEventListener('keydown', function (ev) {
    var ziel = ev.target, tippt = ziel.tagName === 'INPUT' || ziel.tagName === 'TEXTAREA' || ziel.tagName === 'SELECT';
    if (ui.dp && ziel.closest && ziel.closest('.datum-pop')) { if (dpTaste(ev)) { ev.preventDefault(); return; } }
    if (ziel.dataset && ziel.dataset.datum) {
      if (ev.key === 'Escape' && ui.dp) { ev.preventDefault(); dpSchliessen(true); return; }
      if (ev.key === 'ArrowDown' && (ev.altKey || !ui.dp)) { ev.preventDefault(); dpOeffnen(ziel.dataset.feld); return; }
    }
    if (ui.tour !== null) {
      if (ev.key === 'Escape') { tourEnde(); return; }
      if (ev.key === 'ArrowRight') { AKT.tourWeiter(); return; }
      if (ev.key === 'ArrowLeft') { AKT.tourZurueck(); return; }
      if (ev.key === 'Tab') fangeTab(ev, $('tour').querySelector('.tour-karte'));
      return;
    }
    if (ui.planAuf && !ui.modal) {
      if (ev.key === 'Escape') { AKT.planZu(); return; }
      if (ev.key === 'Tab' && $('seitenfenster')) fangeTab(ev, $('seitenfenster'));
    }
    if (ui.bAuf && !ui.modal && $('seitenfenster')) {
      if (ev.key === 'Escape') { AKT.bZu(); return; }
      if (ev.key === 'Tab') fangeTab(ev, $('seitenfenster'));
    }
    if (ev.key === 'Escape') {
      if (ui.modal) { modalZu(); return; }
      if (ui.wofuer) { var wk = ui.wofuer; ui.wofuer = ''; zeichne(); var wb = $('ansicht').querySelector('.wofuer-knopf[data-id="' + wk + '"]'); if (wb) wb.focus({ preventScroll: true }); return; }
      if (!$('suchtreffer').hidden) { sucheZu(); return; }
      if (document.body.classList.contains('menue-offen')) menue(false);
    }
    if (ui.modal) {
      if (ev.key === 'Tab') fangeTab(ev, $('modal').querySelector('.modal'));
      if (ev.key === 'Enter' && (ziel.tagName === 'SELECT' || ziel.tagName === 'INPUT')) { ev.preventDefault(); AKT.modalOk(); }
      return;
    }
    /* Mit „/“ springst du von überall in die Suche. */
    if (ev.key === '/' && !tippt && !ev.ctrlKey && !ev.metaKey) { ev.preventDefault(); $('suchfeld').focus(); return; }
    /* Reiter lassen sich mit den Pfeiltasten wechseln. */
    if (ziel.getAttribute && ziel.getAttribute('role') === 'tab' && (ev.key === 'ArrowRight' || ev.key === 'ArrowLeft')) {
      var nachbarTab = ev.key === 'ArrowRight' ? ziel.nextElementSibling : ziel.previousElementSibling;
      if (nachbarTab) { ev.preventDefault(); var id = nachbarTab.id; nachbarTab.click(); var neuTab = $(id); if (neuTab) neuTab.focus(); }
      return;
    }
    if (ziel.id === 'suchfeld') {
      var links = $('suchtreffer').querySelectorAll('a');
      if (ev.key === 'Enter' && links[0]) { ev.preventDefault(); links[0].click(); }
      if (ev.key === 'ArrowDown' && links[0]) { ev.preventDefault(); links[0].focus(); }
    } else if (ziel.closest && ziel.closest('#suchtreffer') && (ev.key === 'ArrowDown' || ev.key === 'ArrowUp')) {
      ev.preventDefault();
      var nachbar = ev.key === 'ArrowDown' ? ziel.nextElementSibling : ziel.previousElementSibling;
      (nachbar || $('suchfeld')).focus();
    }
  });
  /* Vor dem Drucken klappen alle Phasen auf, danach ist alles wie vorher. */
  window.addEventListener('beforeprint', function () { ui.druck = true; zeichne(); });
  window.addEventListener('afterprint', function () { ui.druck = false; zeichne(); });
  $('suchfeld').addEventListener('focus', zeichneSuche);
  $('toast').addEventListener('mouseenter', function () { clearTimeout(toastUhr); });
  $('toast').addEventListener('mouseleave', function () { if ($('toast').firstChild) toastStart(2500); });
  $('toast').addEventListener('focusin', function () { clearTimeout(toastUhr); });
  $('toast').addEventListener('focusout', function () { if ($('toast').firstChild) toastStart(4000); });

  /* ---------- Routing ---------- */
  /* Öffnet den Entwurf für diese Person oder fängt einen neuen an. Ein anderer offener Entwurf bleibt in der Liste. */
  function entwurfFuer(art, pid) {
    var da = speichereEntwurf().filter(function (n) { return n.art === art && n.f.pid === pid; })[0];
    if (da) { oeffneEntwurf(da.id); return; }
    neuerEntwurf(art); ui[art].pid = pid; nachSetzen(art + '.pid', pid);
  }
  function seitenwechsel() {
    var h = decodeURI(location.hash).replace(/^#\/?/, ''), teile = h.split('?'), pfad = teile[0].split('/').filter(Boolean);
    /* Die alte Seite „Entwürfe“ gibt es nicht mehr. Alte Links landen bei den Entwürfen unter „Vorgänge“. */
    if (pfad[0] === 'entwuerfe') { pfad = ['vorgaenge']; teile = ['vorgaenge', 'filter=Entwürfe']; try { history.replaceState(null, '', '#/vorgaenge?filter=Entw%C3%BCrfe'); } catch (err) { /* geht auch ohne */ } }
    route = { seite: SEITEN[pfad[0]] ? pfad[0] : 'uebersicht', id: pfad[1] || '', q: new URLSearchParams(teile[1] || '') };
    var q = route.q, pid = Number(q.get('person'));
    ui.gehalten = {}; ui.zuw = ''; ui.neuG = ''; ui.hFilter = 'alle'; ui.planAuf = false; ui.dp = null;
    ui.neuV = ui.neuVNaechster || 0; ui.neuVNaechster = 0;
    if (route.seite === 'vorgaenge' && q.get('filter')) { ui.vFilter = q.get('filter'); ui.vSuche = ''; }
    if (route.seite === 'vorgaenge' && q.get('entwurf')) { var eid = q.get('entwurf'); setTimeout(function () { AKT.entwurfAuf({ dataset: { id: eid } }); }, 0); }
    if (route.seite === 'stellen' && q.get('filter')) ui.stFilter = q.get('filter');
    if (route.seite === 'stelle') {
      ui.bAuf = 0;
      if (route.id === 'neu') { if (ui.s.id) { ui.s = leerS(); ui.sVersuch = {}; ui.sZeit = ''; } }
      else { var stl = L.stelle(d, route.id); if (stl && (stl.status === 'entwurf' || q.get('bearbeiten')) && ui.s.id !== stl.id) sLaden(stl); if (stl && q.get('bewerbung')) bOeffnen(Number(q.get('bewerbung'))); }
    }
    if (route.seite === 'vorgang') { ui.vTab = 'zeitplan'; ui.vWer = 'Alle'; ui.vPflicht = false; ui.zu = {}; }
    if (route.seite === 'kalender' && L.gueltig(q.get('tag'))) ui.kTag = q.get('tag');
    if (route.seite === 'vorgaenge' || route.seite === 'kalender') { ui.oU = q.get('u') || ''; ui.oT = q.get('team') || ''; }
    if (route.seite === 'personen') {
      /* Ohne Angaben in der Adresse gilt die letzte Auswahl dieses Browsers. „alle=1“ heißt ausdrücklich: ohne Filter. */
      if (!teile[1]) { var pg = hole(SP.SCHLUESSEL.personenFilter); if (pg) { route.q = new URLSearchParams(pg); try { history.replaceState(null, '', '#/personen?' + pg); } catch (err) { /* geht auch ohne */ } } }
      ui.pSuche = route.q.get('q') || ''; ui.pMehr = P_SCHRITT; ui.pFilterAuf = false;
    }
    if (route.seite === 'geraete') {
      ui.gSuche = q.get('suche') || ''; ui.gNeu = null; ui.gFilterAuf = false;
      var gb = hole(SP.SCHLUESSEL.geraeteBuero);
      if (!teile[1] && gb && (LISTEN.bueros.indexOf(gb) >= 0 || gb === 'Homeoffice')) gSetzeLink({ buero: [gb] });
    }
    /* Checkliste, Phase und Team stehen in der Adresse. So geht die Zurück-Taste. */
    if (route.seite === 'checklisten') { ui.clTab = q.get('tab') || 'Eintritt'; ui.clPhase = q.get('phase') || ''; ui.clTeam = q.get('team') || ''; }
    if (route.seite === 'austritt' && pid && L.person(d, pid) && ui.a.pid !== pid) { entwurfFuer('a', pid); }
    if (route.seite === 'wechsel' && pid && L.person(d, pid) && ui.x.pid !== pid) { entwurfFuer('x', pid); }
    /* Wer die Rolle wechselt, sieht nicht den offenen Entwurf einer anderen Person im Formular. */
    ['e', 'a', 'x'].forEach(function (art) {
      var n = EN.akt[art] && leseEntwuerfe().liste.filter(function (x) { return x.id === EN.akt[art]; })[0];
      if (n && !entwurfSichtbar(n)) { EN.akt[art] = ''; ui[art] = F_LEER[art](); ui[art + 'Versuch'] = {}; }
    });
    /* Ein Entwurf, der auf jemanden zeigt, den es nicht mehr gibt, wird verworfen. */
    if (ui.a.pid && !L.person(d, ui.a.pid)) ui.a = leerA();
    if (ui.x.pid && !L.person(d, ui.x.pid)) ui.x = leerX();
    document.title = (route.seite === 'vorgang' ? vorgangName() + ' · ' : route.seite === 'person' ? (L.name(d, route.id) || 'Person') + ' · ' : '') + (TITEL[route.seite] || 'Übersicht') + ' · Kontor Personal';
    document.body.classList.toggle('mit-formfuss', !!FORMULARE[route.seite] || route.seite === 'fragebogen');
    sucheZu(); menue(false);
    ui.eingang = formJson();
    zeichne(true);
    window.scrollTo(0, 0);
    if (ui.tourNachWechsel) { ui.tourNachWechsel = false; tourZeige(0); }
  }
  var aktHash = location.hash || '#/uebersicht';
  /* Drucken immer hell: Papier ist weiß. Danach kommt das gewählte Farbschema zurück. */
  window.addEventListener('beforeprint', function () { var h = document.documentElement; if (h.dataset.theme === 'dunkel') { h.dataset.druckDunkel = '1'; h.dataset.theme = 'hell'; } });
  window.addEventListener('afterprint', function () { var h = document.documentElement; if (h.dataset.druckDunkel) { delete h.dataset.druckDunkel; h.dataset.theme = 'dunkel'; } });
  window.addEventListener('hashchange', function () {
    if (ui.hashStumm) { ui.hashStumm = false; return; }
    ui.fbOffen = {};
    var ziel = location.hash;
    if (ui.modal && zielSeite(ziel) !== route.seite) { ui.modal = null; zeichneModal(); }
    if (!ui.darfWeg && ungespeichert() && zielSeite(ziel) !== route.seite) {
      try { history.replaceState(null, '', aktHash); } catch (err) { ui.hashStumm = true; location.hash = aktHash; }
      fragVerlassen(ziel); return;
    }
    var liegt = !ui.darfWeg && formGeaendert() && zielSeite(ziel) !== route.seite;
    if (FORMULARE[route.seite]) speichereEntwurf();
    ui.darfWeg = false; aktHash = ziel || '#/uebersicht'; ui.wofuer = '';
    if (liegt) toast('Dein Entwurf ist gespeichert. Du findest ihn unter „Vorgänge“ und machst später weiter.', 'info');
    if (ui.tour !== null && !ui.tourNachWechsel) tourEnde(); seitenwechsel(); if (ui.fokusNach && $(ui.fokusNach)) { $(ui.fokusNach).focus({ preventScroll: true }); if (FORMULARE[route.seite]) $(ui.fokusNach).scrollIntoView({ block: 'center' }); } else if (ui.tour === null) $('ansicht').focus({ preventScroll: true }); ui.fokusNach = '';
  });
  /* Ein Gerät, das noch nicht gespeichert ist, geht beim Schließen des Fensters verloren. Davor warnt der Browser. */
  window.addEventListener('beforeunload', function (ev) { if (route.seite === 'geraete' && ungespeichert()) { ev.preventDefault(); ev.returnValue = ''; } });

  zeichneThema();
  seitenwechsel();
  aktHash = location.hash || '#/uebersicht';
  /* Beim allerersten Öffnen der Übersicht startet die Tour von selbst. */
  if (angemeldet() && !tourGesehen(rolle().anzeige)) setTimeout(function () { if (ui.tour === null && !ui.modal) tourZeige(0); }, 450);
})();
