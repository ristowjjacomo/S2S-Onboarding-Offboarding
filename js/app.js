/* Oberfläche: Seiten, Klicks, Routing per #hash. Die Daten kommen aus daten.js, das Rechnen aus logik.js. */
(function () {
  'use strict';
  var L = KP.logik, LISTEN = KP.LISTEN, HEUTE = KP.HEUTE;
  var SPEICHER = 'kontor-personal-daten-v1', THEMA = 'kontor-personal-thema';
  var $ = function (id) { return document.getElementById(id); };

  /* ---------- Kleine Helfer ---------- */
  function esc(s) { return String(s === undefined || s === null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var ICONS = {
    home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>',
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
    kalender: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>',
    extern: '<path d="M14 5h5v5M19 5l-8 8"/><path d="M18 14v4a1 1 0 01-1 1H6a1 1 0 01-1-1V7a1 1 0 011-1h4"/>',
    schloss: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.010"/>',
    warn: '<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17h.010"/>',
    minus: '<path d="M6 12h12"/>',
    plus: '<path d="M12 6v12M6 12h12"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    sonne: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.900 4.900l1.400 1.400M17.700 17.700l1.400 1.400M4.900 19.100l1.400-1.400M17.700 6.300l1.400-1.400"/>',
    mond: '<path d="M20 14.500A8 8 0 019.500 4a8 8 0 1010.500 10.500z"/>',
    reset: '<path d="M4 12a8 8 0 108-8H7"/><path d="M10 1L7 4l3 3"/>',
    suche: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.500-3.500"/>',
    monitor: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M9 20h6M12 16v4"/>',
    headset: '<path d="M4 14v-2a8 8 0 0116 0v2"/><rect x="3" y="13" width="4" height="6" rx="1.500"/><rect x="17" y="13" width="4" height="6" rx="1.500"/>',
    handy: '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>',
    docking: '<rect x="3" y="9" width="18" height="6" rx="2"/><path d="M7 12h.010M11 12h6"/>'
  };
  function icon(n, extra) { return '<svg class="ic' + (extra ? ' ' + extra : '') + '" viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[n] || '') + '</svg>'; }
  function lese(obj, pfad) { return pfad.split('.').reduce(function (o, k) { return o ? o[k] : undefined; }, obj); }
  function setze(obj, pfad, wert) { var t = pfad.split('.'), o = obj; for (var i = 0; i < t.length - 1; i++) o = o[t[i]]; o[t[t.length - 1]] = wert; }
  function nachName(a, b) { return a.nachname.localeCompare(b.nachname, 'de'); }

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
      for (j = at.length - 1; j >= 0; j--) if (!n.hasAttribute(at[j].name)) a.removeAttribute(at[j].name);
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
  function laden() {
    try {
      var roh = window.localStorage.getItem(SPEICHER);
      if (roh) { var x = JSON.parse(roh); if (x && x.version === 1 && x.personen && x.vorgaenge && x.geraete && x.vorlagen) return x; }
    } catch (err) { /* ohne Speicher läuft der Prototyp trotzdem */ }
    return KP.beispieldaten();
  }
  function speichern() { try { window.localStorage.setItem(SPEICHER, JSON.stringify(d)); } catch (err) { /* egal */ } }

  var d = laden();

  /* ---------- Zustand der Oberfläche ---------- */
  function leerE() {
    return { step: 1, vorname: '', nachname: '', privatMail: '', mobil: '', typ: '', eintritt: '', befristet: false, befristetBis: '', probezeit: 6, stunden: 40,
      unternehmen: '', team: '', position: '', chef: 0, land: 'Germany', modell: '', buero: '',
      geraet: 'Laptop Windows', zubehoer: { 'Monitor': true, 'Headset': true, 'Docking': false, 'Maus und Tastatur': true }, software: '',
      buddy: 0, startZeit: '09:00', notiz: '' };
  }
  function leerA() { return { step: 1, pid: 0, datum: '', austrittArt: '', postfach: 'shared', zugriff: 0, dateien: 0, notiz: true, rueckgabe: 'Büro', geraete: {} }; }
  function leerX() { return { pid: 0, datum: '', neu: { unternehmen: '', team: '', position: '', chef: 0, modell: '', buero: '' } }; }
  function leerG() { return { art: 'Laptop', modell: '', sn: '', pid: 0, versuch: false }; }
  function neuUi() {
    return { vFilter: 'Offen', vSuche: '', vTab: 'zeitplan', vWer: 'Alle', pFilter: 'Alle', pSuche: '', gFilter: 'Alle', gSuche: '', gNeu: null, clTab: 'Eintritt',
      e: leerE(), eVersuch: {}, a: leerA(), aVersuch: {}, x: leerX(), xVersuch: false, zuw: '', gehalten: {}, frisch: '', mehrMeine: false, modal: null };
  }
  var ui = neuUi();
  var route = { seite: 'uebersicht', id: '', q: new URLSearchParams('') };

  /* ---------- Bausteine ---------- */
  var TON = { Eintritt: 'akzent', Austritt: 'warn', Wechsel: 'info', erledigt: 'ok', ueberfaellig: 'err', bald: 'warn', geplant: 'neutral',
    kommt: 'akzent', geht: 'warn', aktiv: 'ok', wechselt: 'info', weg: 'neutral',
    Frei: 'neutral', Bestellt: 'warn', Vorbereitet: 'akzent', Ausgegeben: 'ok', 'Rückgabe offen': 'err',
    Personal: 'akzent', Team: 'info', IT: 'neutral', Hardware: 'neutral' };
  var LAGE = { erledigt: 'Erledigt', ueberfaellig: 'Überfällig', bald: 'Diese Woche', geplant: 'Geplant' };
  var WER = { Personal: 'Du', Team: 'Team', IT: 'IT', Hardware: 'Hardware' };
  var GERAET_ICON = { Laptop: 'geraet', Monitor: 'monitor', Headset: 'headset', Docking: 'docking', Handy: 'handy' };

  function pille(text, ton) { return '<span class="pille t-' + (TON[ton || text] || 'neutral') + '">' + esc(text) + '</span>'; }
  function avatar(p, gross) { return '<span class="avatar' + (gross ? ' gross' : '') + '" aria-hidden="true">' + esc(L.kuerzel(p)) + '</span>'; }
  function balken(st) { return '<span class="balken" role="img" aria-label="' + st.fertig + ' von ' + st.gesamt + ' Schritten erledigt"><span class="' + (st.offen === 0 ? 'voll' : '') + '" style="width:' + st.prozent + '%"></span></span>'; }
  function leer(ic, text, knopf) { return '<div class="leer">' + icon(ic) + '<p>' + text + '</p>' + (knopf || '') + '</div>'; }
  function kopf(titel, unter, rechts) {
    return '<div class="kopf"><div><h1>' + titel + '</h1>' + (unter ? '<p class="unter">' + unter + '</p>' : '') + '</div>' + (rechts ? '<div class="kopf-rechts">' + rechts + '</div>' : '') + '</div>';
  }
  function chips(liste, aktiv, pfad, label) {
    return '<div class="chips" role="group" aria-label="' + esc(label) + '">' + liste.map(function (c) {
      var w = c.w === undefined ? c : c.w, t = c.t === undefined ? c : c.t;
      return '<button type="button" class="chip' + (w === aktiv ? ' an' : '') + '" aria-pressed="' + (w === aktiv) + '" data-akt="setze" data-pfad="' + pfad + '" data-wert="' + esc(w) + '">' + esc(t) + (c.n !== undefined ? ' <span class="zahl">' + c.n + '</span>' : '') + '</button>';
    }).join('') + '</div>';
  }
  /* Ein Eingabefeld mit Label, Hinweis und roter Meldung, wenn etwas fehlt. */
  function feld(o) {
    var id = 'f-' + o.pfad.replace(/[^a-z0-9]/gi, '-');
    var beschr = (o.fehler ? id + '-f ' : '') + (o.hinweis ? id + '-h' : '');
    var attr = ' id="' + id + '" data-feld="' + o.pfad + '"' + (o.zahl ? ' data-typ="zahl"' : '') + (o.fehler ? ' aria-invalid="true"' : '') + (beschr ? ' aria-describedby="' + beschr.trim() + '"' : '') + (o.pflicht ? ' aria-required="true"' : '');
    var innen;
    if (o.optionen) {
      innen = '<select' + attr + '>' + (o.leer !== false ? '<option value="' + (o.zahl ? '0' : '') + '">' + esc(o.leer || 'Bitte wählen') + '</option>' : '') + o.optionen.map(function (x) {
        var w = x.w === undefined ? x : x.w, t = x.t === undefined ? x : x.t;
        return '<option value="' + esc(w) + '"' + (String(w) === String(o.wert) ? ' selected' : '') + '>' + esc(t) + '</option>';
      }).join('') + '</select>';
    } else if (o.mehrzeilig) {
      innen = '<textarea' + attr + ' rows="3" placeholder="' + esc(o.platz || '') + '">' + esc(o.wert) + '</textarea>';
    } else {
      innen = '<input' + attr + ' type="' + (o.typ || 'text') + '" value="' + esc(o.wert) + '"' + (o.platz ? ' placeholder="' + esc(o.platz) + '"' : '') + (o.mehr || '') + '>';
    }
    return '<div class="feld' + (o.fehler ? ' hat-fehler' : '') + (o.breit ? ' breit' : '') + '"><label for="' + id + '">' + esc(o.label) + (o.pflicht ? ' <span class="stern" aria-hidden="true">*</span>' : '') + '</label>' + innen +
      (o.fehler ? '<p class="fehler" id="' + id + '-f">' + icon('warn') + esc(o.fehler) + '</p>' : '') + (o.hinweis ? '<p class="hinweis" id="' + id + '-h">' + o.hinweis + '</p>' : '') + '</div>';
  }
  /* Auswahl als Knöpfe oder Karten. */
  function wahl(o) {
    var id = 'w-' + o.pfad.replace(/[^a-z0-9]/gi, '-');
    return '<div class="feld breit' + (o.fehler ? ' hat-fehler' : '') + '"><span class="feld-label" id="' + id + '">' + esc(o.label) + (o.pflicht ? ' <span class="stern" aria-hidden="true">*</span>' : '') + '</span>' +
      '<div class="wahl' + (o.karten ? ' karten' : '') + '" role="group" aria-labelledby="' + id + '">' + o.optionen.map(function (x) {
        var w = x.w === undefined ? x : x.w, t = x.t === undefined ? x : x.t, an = w === o.wert;
        return '<button type="button" class="wahl-knopf' + (an ? ' an' : '') + '" aria-pressed="' + an + '" data-akt="setze" data-pfad="' + o.pfad + '" data-wert="' + esc(w) + '"' + (typeof w === 'number' ? ' data-typ="zahl"' : typeof w === 'boolean' ? ' data-typ="bool"' : '') + '>' +
          '<span class="wahl-titel">' + esc(t) + '</span>' + (x.text ? '<span class="wahl-text">' + esc(x.text) + '</span>' : '') + '</button>';
      }).join('') + '</div>' +
      (o.fehler ? '<p class="fehler">' + icon('warn') + esc(o.fehler) + '</p>' : '') + (o.hinweis ? '<p class="hinweis">' + o.hinweis + '</p>' : '') + '</div>';
  }
  function dl(zeilen) {
    return '<dl class="angaben">' + zeilen.filter(function (z) { return z && z[1] !== undefined && z[1] !== ''; }).map(function (z) { return '<div><dt>' + esc(z[0]) + '</dt><dd>' + (z[2] ? z[1] : esc(z[1])) + '</dd></div>'; }).join('') + '</dl>';
  }
  function personOptionen(filter) {
    return d.personen.filter(filter).sort(nachName).map(function (p) { return { w: p.id, t: p.vorname + ' ' + p.nachname + ' · ' + p.team }; });
  }
  function istIntern(p) { var k = L.status(d, p).k; return k === 'aktiv' || k === 'wechselt'; }
  function schritteLeiste(namen, step, akt) {
    return '<ol class="stufen">' + namen.map(function (n, i) {
      var nr = i + 1, zust = nr === step ? 'jetzt' : (nr < step ? 'fertig' : 'offen');
      var innen = '<span class="stufe-nr">' + (nr < step ? icon('haken') : nr) + '</span><span class="stufe-name">' + n + '</span>';
      return '<li class="stufe ' + zust + '"' + (nr === step ? ' aria-current="step"' : '') + '>' + (nr < step ? '<button type="button" data-akt="' + akt + '" data-nr="' + nr + '" aria-label="Zurück zu Schritt ' + nr + ': ' + n + '">' + innen + '</button>' : '<span class="stufe-innen">' + innen + '</span>') + '</li>';
    }).join('') + '</ol>';
  }
  function miniPlan(aufg) {
    return '<ol class="miniplan">' + aufg.map(function (t) {
      return '<li><span class="mp-datum">' + L.kurz(t.faellig) + '</span><span class="mp-text">' + esc(t.text) + '</span>' + pille(WER[t.wer], t.wer) + '</li>';
    }).join('') + '</ol>';
  }

  /* Eine Zeile im Zeitplan. */
  function schritt(v, t, o) {
    o = o || {};
    var p = L.person(d, v.pid) || {}, schluessel = v.id + '-' + t.key, an = !!t.erledigt;
    var wann = an ? 'erledigt am ' + L.de(t.erledigt) : L.kurz(t.faellig) + ' · ' + L.relativ(t.faellig);
    var box = t.eigen
      ? '<button type="button" class="haken' + (an ? ' an' : '') + (ui.frisch === schluessel ? ' frisch' : '') + '" data-akt="haken" data-vid="' + v.id + '" data-schritt="' + t.key + '" aria-pressed="' + an + '" aria-label="' + (an ? 'Wieder öffnen: ' : 'Abhaken: ') + esc(t.text) + '">' + icon('haken') + '</button>'
      : '<span class="haken fremd' + (an ? ' an' : '') + (ui.frisch === schluessel ? ' frisch' : '') + '" title="' + (an ? 'Von der ' + t.wer + ' erledigt' : 'Wird grün, sobald die ' + t.wer + ' es in Kontor erledigt.') + '">' + icon(an ? 'haken' : 'uhr') + '</span>';
    var aktion = '';
    if (!t.eigen && o.erinnern && !an) {
      var schon = d.erinnert[schluessel];
      aktion += schon ? '<span class="still-text">' + icon('haken') + 'Erinnert</span>' : '<button type="button" class="btn sekundaer klein" data-akt="erinnern" data-vid="' + v.id + '" data-schritt="' + t.key + '">' + icon('glocke') + 'Erinnern</button>';
    }
    if (!t.eigen && o.demo) aktion += '<button type="button" class="btn demo klein" data-akt="demo" data-vid="' + v.id + '" data-schritt="' + t.key + '" title="Nur im Prototyp: so sieht es aus, wenn die ' + t.wer + ' den Schritt in Kontor erledigt.">' + (an ? 'Demo: zurücknehmen' : 'Demo: ' + t.wer + ' erledigt') + '</button>';
    return '<li class="schritt l-' + t.lage + '" data-key="' + schluessel + '">' + box +
      '<div class="schritt-mitte"><div class="schritt-titel">' + esc(t.text) + '</div><div class="schritt-meta">' +
      (o.person ? '<a href="#/vorgang/' + v.id + '">' + esc(p.vorname + ' ' + p.nachname) + ' · ' + v.art + '</a><span class="trenn">·</span>' : '') +
      (o.person ? '' : pille(WER[t.wer], t.wer)) + '<span>' + wann + '</span>' + (o.person && !t.eigen ? '<span class="trenn">·</span><span>' + t.wer + '</span>' : '') + '</div></div>' +
      '<div class="schritt-rechts">' + pille(LAGE[t.lage], t.lage) + aktion + '</div></li>';
  }

  /* ---------- Rahmen: Menü, Suche, Thema ---------- */
  var NAV = [
    ['uebersicht', 'Übersicht', 'home'], ['vorgaenge', 'Vorgänge', 'liste'], ['personen', 'Personen', 'personen'],
    ['-', 'Melden'], ['eintritt', 'Neuer Eintritt', 'eintritt'], ['austritt', 'Austritt melden', 'austritt'], ['wechsel', 'Wechsel melden', 'wechsel'],
    ['-', 'Verwalten'], ['geraete', 'Geräte', 'geraet'], ['checklisten', 'Checklisten', 'check']
  ];
  var TITEL = { uebersicht: 'Übersicht', vorgaenge: 'Vorgänge', vorgang: 'Vorgang', personen: 'Personen', person: 'Stammdatenblatt', eintritt: 'Neuer Eintritt', austritt: 'Austritt melden', wechsel: 'Wechsel melden', geraete: 'Geräte', checklisten: 'Checklisten' };
  function alleAufgaben() { var a = []; d.vorgaenge.forEach(function (v) { L.aufgaben(d, v).forEach(function (t) { a.push({ v: v, t: t }); }); }); return a; }
  function zeichneRahmen() {
    var aktiv = { vorgang: 'vorgaenge', person: 'personen' }[route.seite] || route.seite;
    var meine = alleAufgaben().filter(function (x) { return x.t.eigen && !x.t.erledigt && L.tage(x.t.faellig) <= 7; }).length;
    var offen = d.vorgaenge.filter(function (v) { return L.stand(d, v).offen > 0; }).length;
    var zahl = { uebersicht: meine, vorgaenge: offen };
    var html = NAV.map(function (n) {
      if (n[0] === '-') return '<div class="nav-gruppe">' + n[1] + '</div>';
      return '<a class="nav-punkt' + (aktiv === n[0] ? ' an' : '') + '" href="#/' + n[0] + '"' + (aktiv === n[0] ? ' aria-current="page"' : '') + '>' + icon(n[2]) + '<span>' + n[1] + '</span>' +
        (zahl[n[0]] ? '<span class="nav-zahl" title="' + (n[0] === 'uebersicht' ? 'Deine Schritte in den nächsten 7 Tagen' : 'Offene Vorgänge') + '">' + zahl[n[0]] + '</span>' : '') + '</a>';
    }).join('');
    var t = document.createElement('div'); t.innerHTML = html; gleicheAb($('nav'), t);
    var kr = '<span class="kr-start">Personal</span>' + icon('pfeil');
    if (route.seite === 'vorgang') kr += '<a href="#/vorgaenge">Vorgänge</a>' + icon('pfeil') + '<span class="kr-jetzt">' + esc(vorgangName()) + '</span>';
    else if (route.seite === 'person') kr += '<a href="#/personen">Personen</a>' + icon('pfeil') + '<span class="kr-jetzt">' + esc(L.name(d, route.id) || 'Person') + '</span>';
    else kr += '<span class="kr-jetzt">' + (TITEL[route.seite] || 'Übersicht') + '</span>';
    $('kruemel').innerHTML = kr;
  }
  function vorgangName() { var v = findeV(route.id); return v ? L.name(d, v.pid) : 'Vorgang'; }
  function findeV(id) { return d.vorgaenge.filter(function (v) { return v.id === Number(id); })[0]; }
  function zeichneThema() {
    var dunkel = document.documentElement.getAttribute('data-theme') === 'dunkel';
    var k = $('themaKnopf');
    k.innerHTML = icon(dunkel ? 'sonne' : 'mond');
    k.setAttribute('aria-label', dunkel ? 'Zum hellen Design wechseln' : 'Zum dunklen Design wechseln');
    k.title = dunkel ? 'Hell' : 'Dunkel';
  }
  function zeichneSuche() {
    var q = $('suchfeld').value.trim().toLowerCase(), box = $('suchtreffer');
    if (q.length < 2) { box.hidden = true; box.innerHTML = ''; return; }
    var treffer = [];
    d.personen.forEach(function (p) {
      if ((p.vorname + ' ' + p.nachname + ' ' + p.team + ' ' + p.position + ' ' + p.unternehmen).toLowerCase().indexOf(q) >= 0)
        treffer.push('<a href="#/person/' + p.id + '">' + avatar(p) + '<span class="tr-text"><strong>' + esc(p.vorname + ' ' + p.nachname) + '</strong><span>' + esc(p.position + ' · ' + p.team) + '</span></span><span class="tr-art">Person</span></a>');
    });
    d.geraete.forEach(function (g) {
      if ((g.art + ' ' + g.modell + ' ' + g.sn).toLowerCase().indexOf(q) >= 0)
        treffer.push('<a href="#/geraete?suche=' + encodeURIComponent(g.sn) + '"><span class="avatar eckig" aria-hidden="true">' + icon(GERAET_ICON[g.art] || 'geraet') + '</span><span class="tr-text"><strong>' + esc(g.art + ' ' + g.modell) + '</strong><span>' + esc(g.sn + ' · ' + (g.pid ? L.name(d, g.pid) : 'Lager')) + '</span></span><span class="tr-art">Gerät</span></a>');
    });
    box.innerHTML = treffer.length ? treffer.slice(0, 8).join('') : '<p class="tr-leer">Nichts gefunden. Versuch es mit einem Namen, einem Team oder einer Seriennummer.</p>';
    box.hidden = false;
  }
  function sucheZu() { $('suchfeld').value = ''; $('suchtreffer').hidden = true; }

  /* ---------- Seite: Übersicht ---------- */
  function sUebersicht() {
    var alle = alleAufgaben();
    var nachDatum = function (a, b) { return a.t.faellig < b.t.faellig ? -1 : a.t.faellig > b.t.faellig ? 1 : 0; };
    var sichtbar = function (x) { return !x.t.erledigt || ui.gehalten[x.v.id + '-' + x.t.key]; };
    var meine = alle.filter(function (x) { return x.t.eigen && L.tage(x.t.faellig) <= 14 && sichtbar(x); }).sort(nachDatum);
    var meineOffen = meine.filter(function (x) { return !x.t.erledigt; }).length;
    var it = alle.filter(function (x) { return !x.t.eigen && L.tage(x.t.faellig) <= 7 && sichtbar(x); }).sort(nachDatum);
    var ueber = alle.filter(function (x) { return x.t.lage === 'ueberfaellig'; }).length;
    var laufend = function (art) { return d.vorgaenge.filter(function (v) { return v.art === art && L.stand(d, v).offen > 0; }).length; };
    var kpis = [
      ['Eintritte', laufend('Eintritt'), 'in Vorbereitung', '#/vorgaenge?filter=Eintritt', 'eintritt', ''],
      ['Austritte', laufend('Austritt'), 'laufen gerade', '#/vorgaenge?filter=Austritt', 'austritt', ''],
      ['Wechsel', laufend('Wechsel'), 'laufen gerade', '#/vorgaenge?filter=Wechsel', 'wechsel', ''],
      ['Überfällig', ueber, ueber === 1 ? 'Schritt über der Frist' : 'Schritte über der Frist', '#/vorgaenge?filter=Offen', 'warn', ueber ? 'rot' : 'gruen']
    ];
    var kommend = d.vorgaenge.filter(function (v) { var n = L.tage(v.datum); return n >= 0 && n <= 60; }).sort(function (a, b) { return a.datum < b.datum ? -1 : 1; });
    var plaene = d.personen.filter(function (p) { return p.typ === 'Werkstudent' && p.planBis && !p.austritt; }).sort(function (a, b) { return a.planBis < b.planBis ? -1 : 1; });
    var zeige = ui.mehrMeine ? meine : meine.slice(0, 6);

    return kopf('Guten Morgen', 'Heute ist ' + L.lang(HEUTE) + '. ' + (meineOffen ? 'In den nächsten 14 Tagen ' + (meineOffen === 1 ? 'wartet 1 Schritt' : 'warten ' + meineOffen + ' Schritte') + ' auf dich.' : 'Bei dir steht gerade nichts an.'),
        '<a class="btn primaer" href="#/eintritt">' + icon('plus') + 'Neuer Eintritt</a>') +
      '<div class="kpis">' + kpis.map(function (k) {
        return '<a class="kpi ' + k[5] + '" href="' + k[3] + '"><span class="kpi-icon">' + icon(k[4]) + '</span><span class="kpi-wert">' + k[1] + '</span><span class="kpi-label">' + k[0] + '</span><span class="kpi-unter">' + k[2] + '</span></a>';
      }).join('') + '</div>' +
      '<div class="raster zwei">' +
        '<div class="spalte">' +
          '<section class="karte"><header class="karte-kopf"><div><h2>Für dich</h2><p>Deine Schritte der nächsten 14 Tage. Einfach abhaken.</p></div><span class="zaehler">' + meineOffen + ' offen</span></header>' +
            (meine.length ? '<ul class="schritte">' + zeige.map(function (x) { return schritt(x.v, x.t, { person: true }); }).join('') + '</ul>' +
              (meine.length > 6 ? '<div class="karte-fuss"><button type="button" class="btn still klein" data-akt="umschalten" data-pfad="mehrMeine">' + (ui.mehrMeine ? 'Weniger zeigen' : 'Alle ' + meine.length + ' zeigen') + '</button></div>' : '')
              : leer('check', 'Alles erledigt. In den nächsten 14 Tagen steht für dich nichts an.')) +
          '</section>' +
          '<section class="karte"><header class="karte-kopf"><div><h2>Wartet auf die IT</h2><p>Schritte von IT und Hardware, die diese Woche fällig sind. Du musst nicht nachfragen, ein Klick erinnert.</p></div></header>' +
            (it.length ? '<ul class="schritte">' + it.map(function (x) { return schritt(x.v, x.t, { person: true, erinnern: true }); }).join('') + '</ul>'
              : leer('haken', 'Bei der IT ist diese Woche nichts offen.')) +
          '</section>' +
        '</div>' +
        '<div class="spalte">' +
          '<section class="karte"><header class="karte-kopf"><div><h2>Die kommenden 60 Tage</h2><p>Wer kommt, wer geht, wer wechselt.</p></div></header>' +
            (kommend.length ? '<ul class="termine">' + kommend.map(function (v) {
              var p = L.person(d, v.pid), st = L.stand(d, v);
              return '<li data-key="k' + v.id + '"><a class="termin" href="#/vorgang/' + v.id + '"><span class="blatt"><b>' + L.tagZahl(v.datum) + '</b><span>' + L.monat(v.datum) + '</span></span>' +
                '<span class="termin-mitte"><span class="termin-name">' + esc(p.vorname + ' ' + p.nachname) + ' ' + pille(v.art) + '</span><span class="termin-unter">' + esc(p.position) + ' · ' + L.relativ(v.datum) + '</span>' +
                '<span class="termin-stand">' + balken(st) + '<span>' + st.fertig + ' von ' + st.gesamt + '</span>' + (st.ueber ? '<span class="rot">' + st.ueber + ' überfällig</span>' : '') + '</span></span>' + icon('pfeil', 'weiter') + '</a></li>';
            }).join('') + '</ul>' : leer('kalender', 'In den nächsten 60 Tagen kommt und geht niemand. Einen neuen Eintritt legst du oben rechts an.')) +
          '</section>' +
          '<section class="karte"><header class="karte-kopf"><div><h2>Arbeitspläne der Werkstudenten</h2><p>Gelten immer 3 Monate. 14 Tage vor Ablauf erinnert dich Kontor.</p></div></header>' +
            (plaene.length ? '<ul class="plaene">' + plaene.map(function (p) {
              var bald = L.tage(p.planBis) <= 14;
              return '<li class="plan' + (bald ? ' bald' : '') + '" data-key="pl' + p.id + '"><div><a href="#/person/' + p.id + '"><strong>' + esc(p.vorname + ' ' + p.nachname) + '</strong></a> · ' + p.stunden + ' Std. pro Woche<span class="plan-status">' + (bald ? icon('warn') + 'Läuft ' + L.relativ(p.planBis) + ' ab (' + L.de(p.planBis) + ')' : 'Gültig bis ' + L.de(p.planBis)) + '</span></div>' +
                '<button type="button" class="btn ' + (bald ? 'primaer' : 'sekundaer') + ' klein" data-akt="planVerlaengern" data-pid="' + p.id + '">Verlängern bis ' + L.de(L.plusMonate(p.planBis, 3)) + '</button></li>';
            }).join('') + '</ul>' : leer('uhr', 'Zurzeit gibt es keine Werkstudenten mit Arbeitsplan.')) +
          '</section>' +
        '</div>' +
      '</div>';
  }

  /* ---------- Seite: Vorgänge ---------- */
  function sVorgaenge() {
    var q = ui.vSuche.trim().toLowerCase();
    var zaehle = function (f) { return d.vorgaenge.filter(function (v) { return passtFilter(v, f); }).length; };
    function passtFilter(v, f) {
      var offen = L.stand(d, v).offen > 0;
      if (f === 'Offen') return offen;
      if (f === 'Abgeschlossen') return !offen;
      if (f === 'Alle') return true;
      return v.art === f;
    }
    var zeilen = d.vorgaenge.filter(function (v) {
      var p = L.person(d, v.pid) || {};
      return passtFilter(v, ui.vFilter) && (!q || (p.vorname + ' ' + p.nachname + ' ' + p.team + ' ' + v.art).toLowerCase().indexOf(q) >= 0);
    }).sort(function (a, b) { return a.datum < b.datum ? -1 : 1; });
    var filter = [['Offen', 'Offen'], ['Eintritt', 'Eintritte'], ['Austritt', 'Austritte'], ['Wechsel', 'Wechsel'], ['Abgeschlossen', 'Abgeschlossen'], ['Alle', 'Alle']].map(function (f) { return { w: f[0], t: f[1], n: zaehle(f[0]) }; });
    return kopf('Vorgänge', 'Jeder Eintritt, Austritt und Wechsel mit seinem Zeitplan.', '<a class="btn primaer" href="#/eintritt">' + icon('plus') + 'Neuer Eintritt</a>') +
      '<div class="werkzeug">' + chips(filter, ui.vFilter, 'vFilter', 'Vorgänge filtern') +
        '<div class="filterfeld">' + icon('suche') + '<label class="unsichtbar" for="vSuche">Vorgänge nach Name durchsuchen</label><input id="vSuche" type="search" data-feld="vSuche" value="' + esc(ui.vSuche) + '" placeholder="Name oder Team"></div></div>' +
      (zeilen.length ? '<ul class="liste">' + zeilen.map(function (v) {
        var p = L.person(d, v.pid), st = L.stand(d, v), n = st.naechste;
        return '<li data-key="v' + v.id + '"><a class="zeile vorgang-zeile" href="#/vorgang/' + v.id + '">' + avatar(p) +
          '<span class="z-haupt"><strong>' + esc(p.vorname + ' ' + p.nachname) + '</strong><span>' + esc(p.position + ' · ' + p.team) + '</span></span>' +
          '<span class="z-art">' + pille(v.art) + '<span class="z-datum">' + L.de(v.datum) + ' · ' + L.relativ(v.datum) + '</span></span>' +
          '<span class="z-naechste"><span class="z-klein">Als Nächstes</span>' + (n ? '<span>' + esc(n.text) + '</span><span class="z-klein">' + WER[n.wer] + ' · ' + L.relativ(n.faellig) + '</span>' : '<span class="gruen">' + icon('haken') + 'Alles erledigt</span>') + '</span>' +
          '<span class="z-stand">' + balken(st) + '<span>' + st.fertig + ' von ' + st.gesamt + '</span>' + (st.ueber ? '<span class="rot">' + st.ueber + ' überfällig</span>' : '') + '</span>' + icon('pfeil', 'weiter') + '</a></li>';
      }).join('') + '</ul>' : '<div class="karte">' + leer('liste', q ? 'Zu „' + esc(ui.vSuche) + '“ gibt es hier keinen Vorgang. Prüf die Schreibweise oder wähl einen anderen Filter.' : 'Für diesen Filter gibt es gerade keinen Vorgang. Wähl einen anderen Filter oder leg einen neuen Eintritt an.') + '</div>');
  }

  /* ---------- Seite: Vorgang ---------- */
  function sVorgang() {
    var v = findeV(route.id);
    if (!v) return kopf('Vorgang nicht gefunden', 'Diesen Vorgang gibt es nicht mehr.') + '<div class="karte">' + leer('liste', 'Geh zurück zur Liste und wähl einen Vorgang aus.', '<a class="btn primaer" href="#/vorgaenge">Zu den Vorgängen</a>') + '</div>';
    var p = L.person(d, v.pid) || {}, st = L.stand(d, v), aufg = L.aufgaben(d, v);
    var tagWort = { Eintritt: 'Erster Tag', Austritt: 'Letzter Tag', Wechsel: 'Wechsel zum' }[v.art];
    var umfang = 2 * Math.PI * 26;
    var tabs = [['zeitplan', 'Zeitplan'], ['angaben', 'Angaben'], ['verlauf', 'Verlauf']];
    var innen = '';
    if (ui.vTab === 'zeitplan') {
      var wer = ['Alle', 'Personal', 'Team', 'IT', 'Hardware'].filter(function (w) { return w === 'Alle' || aufg.some(function (t) { return t.wer === w; }); })
        .map(function (w) { return { w: w, t: w === 'Alle' ? 'Alle' : (w === 'Personal' ? 'Du (Personal)' : w), n: aufg.filter(function (t) { return (w === 'Alle' || t.wer === w) && !t.erledigt; }).length }; });
      if (!wer.some(function (w) { return w.w === ui.vWer; })) ui.vWer = 'Alle';
      var sicht = aufg.filter(function (t) { return ui.vWer === 'Alle' || t.wer === ui.vWer; });
      var heuteDrin = false, zeilen = '';
      sicht.forEach(function (t) {
        if (!heuteDrin && t.faellig >= HEUTE) { heuteDrin = true; zeilen += '<li class="heute-marke" data-key="heute"><span>Heute, ' + L.de(HEUTE) + '</span></li>'; }
        zeilen += schritt(v, t, { demo: true, erinnern: t.lage === 'ueberfaellig' || t.lage === 'bald' });
      });
      innen = '<section class="karte"><header class="karte-kopf"><div><h2>Zeitplan: wann muss was raus</h2><p>Deine Schritte hakst du selbst ab. Schritte von IT und Hardware werden grün, sobald sie in Kontor erledigt sind.</p></div></header>' +
        '<div class="karte-leiste">' + chips(wer, ui.vWer, 'vWer', 'Nach Zuständigkeit filtern') + '</div>' +
        (sicht.length ? '<ul class="schritte">' + zeilen + '</ul>' : leer('check', 'Für diese Auswahl gibt es keine Schritte.')) +
        '<p class="karte-hinweis">' + icon('info') + 'Die grauen Demo-Knöpfe gibt es nur im Prototyp. Später meldet Kontor von selbst, was die IT erledigt hat.</p></section>';
    } else if (ui.vTab === 'angaben') {
      var z = [[tagWort.replace(' zum', ' am'), L.de(v.datum) + ' (' + L.relativ(v.datum) + ')']];
      if (v.art === 'Wechsel') {
        innen = '<section class="karte polster"><h2>Was sich ändert</h2>' + aenderungsListe((v.d.aenderungen || []).map(function (a) { return { feld: a[0], alt: a[1], neu: a[2] }; })) + dl(z) + '</section>';
      } else {
        z.push(['Mitarbeitertyp', p.typ], ['Unternehmen', p.unternehmen], ['Team', p.team], ['Position', p.position], ['Vorgesetzte Person', p.chef ? L.name(d, p.chef) : 'keine'], ['Arbeitsmodell', p.modell + (p.buero ? ', Büro ' + p.buero : '')]);
        if (v.art === 'Eintritt') {
          z.push(['Gerät', v.d.geraet], ['Zubehör', (v.d.zubehoer || []).join(', ') || 'keins'], ['Software und Zugänge', v.d.software || 'Standard'], ['Beginn am ersten Tag', v.d.startZeit ? v.d.startZeit + ' Uhr' : ''], ['Pate oder Patin', v.d.buddy ? L.name(d, v.d.buddy) : 'noch offen'],
            ['Probezeit', p.probezeit ? p.probezeit + ' Monate, bis ' + L.de(L.plusMonate(v.datum, p.probezeit)) : 'keine']);
          if (p.typ === 'Werkstudent') z.push(['Arbeitsplan', p.stunden + ' Std. pro Woche, gültig bis ' + L.de(p.planBis)]);
          z.push(['Notiz für die IT', v.d.notiz || '']);
        } else {
          z.push(['Art des Austritts', v.d.austrittArt], ['Postfach', v.d.postfach === 'shared' ? 'wird freigegebenes Postfach' : 'wird nach 30 Tagen gelöscht'], ['Zugriff auf das Postfach', v.d.zugriff ? L.name(d, v.d.zugriff) : ''], ['Dateien gehen an', v.d.dateien ? L.name(d, v.d.dateien) : 'niemanden'], ['Abwesenheitsnotiz', v.d.notiz ? 'ja' : 'nein'], ['Geräte zurück', v.d.geraete === false ? 'keine Geräte' : (v.d.rueckgabe === 'Versand' ? 'per Versandkarton' : 'Abgabe im Büro')]);
        }
        innen = '<section class="karte polster"><h2>Angaben zum ' + v.art + '</h2>' + dl(z) + '</section>';
      }
    } else {
      innen = '<section class="karte polster"><h2>Verlauf</h2><p class="unter">Wer hat wann was erledigt. Das Neueste steht oben.</p><ol class="verlauf">' + v.verlauf.slice().reverse().map(function (e) {
        return '<li><span class="verlauf-punkt"></span><div><strong>' + esc(e[1]) + '</strong><span>' + L.de(e[0]) + ' · ' + esc(e[2] === 'Personal' ? 'Personal (du)' : e[2]) + '</span></div></li>';
      }).join('') + '</ol></section>';
    }
    return '<a class="zurueck" href="#/vorgaenge">' + icon('zurueck') + 'Alle Vorgänge</a>' +
      '<section class="held"><div class="held-links">' + avatar(p, true) + '<div><div class="held-zeile"><h1>' + esc(p.vorname + ' ' + p.nachname) + '</h1>' + pille(v.art) + '</div>' +
        '<p class="unter">' + tagWort + ' ' + L.kurz(v.datum) + ' (' + L.relativ(v.datum) + ') · ' + esc(p.position + ' · ' + p.team) + '</p>' +
        '<div class="held-knoepfe"><a class="btn sekundaer klein" href="#/person/' + p.id + '">' + icon('personen') + 'Stammdatenblatt</a></div></div></div>' +
        '<div class="ring" role="img" aria-label="' + st.fertig + ' von ' + st.gesamt + ' Schritten erledigt"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="26" class="ring-bahn"/><circle cx="32" cy="32" r="26" class="ring-wert' + (st.offen === 0 ? ' voll' : '') + '" stroke-dasharray="' + umfang.toFixed(1) + '" stroke-dashoffset="' + (umfang * (1 - st.prozent / 100)).toFixed(1) + '"/></svg><span class="ring-text"><b>' + st.fertig + '</b>von ' + st.gesamt + '</span></div></section>' +
      (st.offen === 0 ? '<div class="meldung ok">' + icon('haken') + '<span>Alles erledigt. Dieser Vorgang ist abgeschlossen.</span></div>' : '') +
      (st.ueber ? '<div class="meldung err">' + icon('warn') + '<span>' + (st.ueber === 1 ? '1 Schritt ist' : st.ueber + ' Schritte sind') + ' überfällig. Du findest ' + (st.ueber === 1 ? 'ihn' : 'sie') + ' rot markiert im Zeitplan.</span></div>' : '') +
      '<div class="reiter" role="tablist">' + tabs.map(function (t) { return '<button type="button" role="tab" aria-selected="' + (ui.vTab === t[0]) + '" class="reiter-knopf' + (ui.vTab === t[0] ? ' an' : '') + '" data-akt="setze" data-pfad="vTab" data-wert="' + t[0] + '">' + t[1] + (t[0] === 'zeitplan' ? ' <span class="zahl">' + st.offen + '</span>' : '') + '</button>'; }).join('') + '</div>' + innen;
  }
  function aenderungsListe(aend) {
    return '<ul class="aenderungen">' + aend.map(function (a) { return '<li><span class="ae-feld">' + esc(a.feld) + '</span><span class="ae-alt">' + esc(a.alt) + '</span>' + icon('pfeil') + '<span class="ae-neu">' + esc(a.neu) + '</span></li>'; }).join('') + '</ul>';
  }

  /* ---------- Seite: Personen ---------- */
  function sPersonen() {
    var q = ui.pSuche.trim().toLowerCase();
    function passtFilter(p, f) {
      var k = L.status(d, p).k;
      if (f === 'Aktiv') return k === 'aktiv' || k === 'wechselt';
      if (f === 'Kommen') return k === 'kommt';
      if (f === 'Gehen') return k === 'geht' || k === 'weg';
      if (f === 'Werkstudenten') return p.typ === 'Werkstudent';
      return true;
    }
    var filter = ['Alle', 'Aktiv', 'Kommen', 'Gehen', 'Werkstudenten'].map(function (f) { return { w: f, t: f, n: d.personen.filter(function (p) { return passtFilter(p, f); }).length }; });
    var zeilen = d.personen.filter(function (p) { return passtFilter(p, ui.pFilter) && (!q || (p.vorname + ' ' + p.nachname + ' ' + p.team + ' ' + p.position + ' ' + p.unternehmen).toLowerCase().indexOf(q) >= 0); }).sort(nachName);
    return kopf('Personen', 'Das Stammdatenblatt jeder Person, mit Zuordnung und Ausstattung.', '<a class="btn primaer" href="#/eintritt">' + icon('plus') + 'Neuer Eintritt</a>') +
      '<div class="werkzeug">' + chips(filter, ui.pFilter, 'pFilter', 'Personen filtern') +
        '<div class="filterfeld">' + icon('suche') + '<label class="unsichtbar" for="pSuche">Personen durchsuchen</label><input id="pSuche" type="search" data-feld="pSuche" value="' + esc(ui.pSuche) + '" placeholder="Name, Team oder Position"></div></div>' +
      (zeilen.length ? '<ul class="liste">' + zeilen.map(function (p) {
        var st = L.status(d, p);
        return '<li data-key="p' + p.id + '"><a class="zeile person-zeile" href="#/person/' + p.id + '">' + avatar(p) +
          '<span class="z-haupt"><strong>' + esc(p.vorname + ' ' + p.nachname) + '</strong><span>' + esc(p.position) + '</span></span>' +
          '<span class="z-zwei"><span>' + esc(p.team) + '</span><span class="z-klein">' + esc(p.unternehmen) + '</span></span>' +
          '<span class="z-zwei"><span>' + esc(p.typ) + '</span><span class="z-klein">' + esc(p.modell + (p.buero ? ' · ' + p.buero : '')) + '</span></span>' +
          '<span class="z-status">' + pille(st.t, st.k) + '</span>' + icon('pfeil', 'weiter') + '</a></li>';
      }).join('') + '</ul>' : '<div class="karte">' + leer('personen', 'Niemand passt zu dieser Auswahl. Ändere den Filter oder den Suchtext.') + '</div>');
  }

  /* ---------- Seite: Stammdatenblatt ---------- */
  function sPerson() {
    var p = L.person(d, route.id);
    if (!p) return kopf('Person nicht gefunden', 'Diese Person gibt es hier nicht.') + '<div class="karte">' + leer('personen', 'Geh zurück zur Liste und wähl eine Person aus.', '<a class="btn primaer" href="#/personen">Zu den Personen</a>') + '</div>';
    var st = L.status(d, p), name = p.vorname + ' ' + p.nachname;
    var geraete = d.geraete.filter(function (g) { return g.pid === p.id; });
    var lager = d.geraete.filter(function (g) { return !g.pid && g.status === 'Frei'; });
    var vorg = d.vorgaenge.filter(function (v) { return v.pid === p.id; });
    var wechsel = vorg.filter(function (v) { return v.art === 'Wechsel' && L.stand(d, v).offen > 0 && !v.d.angewendet; })[0];
    var probeEnde = p.probezeit ? L.plusMonate(p.eintritt, p.probezeit) : '';
    var gruppen = L.zugehoerigkeit(p), liz = L.lizenzen(p.typ);
    var knoepfe = '';
    if (st.k === 'aktiv') knoepfe = '<a class="btn sekundaer" href="#/wechsel?person=' + p.id + '">' + icon('wechsel') + 'Wechsel melden</a><a class="btn sekundaer" href="#/austritt?person=' + p.id + '">' + icon('austritt') + 'Austritt melden</a>';
    return '<a class="zurueck" href="#/personen">' + icon('zurueck') + 'Alle Personen</a>' +
      '<section class="held"><div class="held-links">' + avatar(p, true) + '<div><div class="held-zeile"><h1>' + esc(name) + '</h1>' + pille(st.t, st.k) + '</div>' +
        '<p class="unter">' + esc(p.position + ' · ' + p.team + ' · ' + p.unternehmen) + '</p><p class="mono-zeile">' + icon('mail') + esc(L.anmeldename(p.vorname, p.nachname)) + '</p></div></div>' +
        (knoepfe ? '<div class="held-knoepfe rechts">' + knoepfe + '</div>' : '') + '</section>' +
      (wechsel ? '<div class="meldung info">' + icon('wechsel') + '<span>Wechsel zum ' + L.de(wechsel.datum) + ' ist gemeldet: ' + esc((wechsel.d.aenderungen || []).map(function (a) { return a[0] + ' ' + a[1] + ' → ' + a[2]; }).join(', ')) + '. Die Angaben unten ändern sich, sobald die IT den Wechsel in Kontor einträgt. <a href="#/vorgang/' + wechsel.id + '">Zum Vorgang</a></span></div>' : '') +
      '<div class="raster blatt">' +
        '<section class="karte polster"><h2>Stammdaten</h2>' + dl([['Vorname', p.vorname], ['Nachname', p.nachname], ['Anzeigename', name], ['Anmeldename', L.anmeldename(p.vorname, p.nachname)], ['Mitarbeitertyp', p.typ], ['Mobilnummer', p.mobil || 'nicht angegeben'], ['Private E-Mail', p.privatMail || '']]) + '</section>' +
        '<section class="karte polster"><h2>Vertrag und Arbeitszeit</h2>' + dl([['Eintritt', L.de(p.eintritt)], ['Befristung', p.befristetBis ? 'befristet bis ' + L.de(p.befristetBis) : 'unbefristet'], ['Austritt', p.austritt ? L.de(p.austritt) : ''],
          ['Probezeit', probeEnde ? (L.tage(probeEnde) >= 0 ? p.probezeit + ' Monate, bis ' + L.de(probeEnde) : 'vorbei seit ' + L.de(probeEnde)) : 'keine oder schon vorbei'], ['Wochenstunden', p.stunden + ' Std.'],
          ['Arbeitsplan', p.typ === 'Werkstudent' ? (p.planBis ? 'gültig bis ' + L.de(p.planBis) : 'noch keiner') : 'Standard']]) + '</section>' +
        '<section class="karte polster kenjo"><h2>' + icon('schloss') + 'Bleibt in Kenjo</h2><p class="unter">Diese Daten speichert Kontor nicht. Sie bleiben dort, wo sie heute schon liegen.</p><ul class="kenjo-liste">' + LISTEN.kenjo.map(function (k) { return '<li>' + icon('schloss') + esc(k) + '</li>'; }).join('') + '</ul>' +
          '<button type="button" class="btn sekundaer klein" data-akt="kenjo">' + icon('extern') + 'Profil in Kenjo öffnen</button></section>' +
        '<section class="karte polster"><h2>Zuordnung</h2>' + dl([['Unternehmen', p.unternehmen], ['Team', p.team], ['Position', p.position || 'nicht angegeben'], ['Vorgesetzte Person', p.chef ? '<a href="#/person/' + p.chef + '">' + esc(L.name(d, p.chef)) + '</a>' : 'keine', !!p.chef], ['Land', p.land], ['Arbeitsmodell', p.modell], ['Büro', p.buero || 'kein Büro (Homeoffice)']]) +
          '<p class="hinweis">Ändern geht über „Wechsel melden“. Dann passen sich Gruppen und Kanäle von selbst an.</p></section>' +
        '<section class="karte polster"><h2>Zugehörigkeit</h2><p class="unter">Ergibt sich automatisch aus der Zuordnung. Du musst nichts auswählen.</p><h3>Gruppen</h3><ul class="marken">' + gruppen.map(function (g) { return '<li><span>' + esc(g.name) + '</span><small>aus ' + g.grund + '</small></li>'; }).join('') + '</ul>' +
          '<h3>Lizenzen <small>Beispiel, vergibt die IT</small></h3><ul class="marken schlicht">' + liz.map(function (l) { return '<li><span>' + esc(l) + '</span></li>'; }).join('') + '</ul></section>' +
        '<section class="karte polster"><h2>Ausstattung</h2>' +
          (geraete.length ? '<ul class="geraete-klein">' + geraete.map(function (g) { return '<li data-key="' + g.id + '"><span class="avatar eckig" aria-hidden="true">' + icon(GERAET_ICON[g.art] || 'geraet') + '</span><span class="z-haupt"><strong>' + esc(g.art + ' ' + g.modell) + '</strong><span class="mono">' + esc(g.sn) + '</span></span>' + pille(g.status) + '</li>'; }).join('') + '</ul>'
            : leer('geraet', 'Noch kein Gerät ausgegeben. Wähl unten eins aus dem Lager.')) +
          (st.k !== 'weg' ? (lager.length ? '<div class="ausgabe">' + feld({ label: 'Gerät aus dem Lager ausgeben', pfad: 'zuw', wert: ui.zuw, optionen: lager.map(function (g) { return { w: g.id, t: g.art + ' ' + g.modell + ' (' + g.sn + ')' }; }), leer: 'Gerät wählen' }) +
            '<button type="button" class="btn primaer" data-akt="zuweisen" data-pid="' + p.id + '">Ausgeben</button></div>' : '<p class="hinweis">Im Lager liegt gerade kein freies Gerät. Unter „Geräte“ kannst du eins eintragen.</p>') : '') + '</section>' +
        '<section class="karte polster breit"><h2>Vorgänge von ' + esc(p.vorname) + '</h2>' +
          (vorg.length ? '<ul class="liste eng">' + vorg.map(function (v) { var s = L.stand(d, v); return '<li data-key="pv' + v.id + '"><a class="zeile mini-zeile" href="#/vorgang/' + v.id + '">' + pille(v.art) + '<span class="z-datum">' + L.de(v.datum) + '</span><span class="z-stand">' + balken(s) + '<span>' + s.fertig + ' von ' + s.gesamt + ' erledigt</span></span>' + icon('pfeil', 'weiter') + '</a></li>'; }).join('') + '</ul>'
            : leer('liste', 'Zu ' + esc(p.vorname) + ' läuft kein Vorgang. Oben kannst du einen Wechsel oder Austritt melden.')) + '</section>' +
      '</div>';
  }

  /* ---------- Seite: Neuer Eintritt ---------- */
  var E_NAMEN = ['Person', 'Vertrag', 'Zuordnung', 'Ausstattung', 'Erster Tag', 'Prüfen'];
  var E_FELDER = { 1: ['vorname', 'nachname', 'privatMail'], 2: ['typ', 'eintritt', 'befristetBis', 'stunden'], 3: ['unternehmen', 'team', 'land', 'modell', 'buero'], 4: [], 5: [], 6: [] };
  function eFehler() {
    var e = ui.e;
    return {
      vorname: !e.vorname.trim() ? 'Bitte trag den Vornamen ein.' : '',
      nachname: !e.nachname.trim() ? 'Bitte trag den Nachnamen ein.' : '',
      privatMail: !e.privatMail.trim() ? 'Bitte trag die private E-Mail ein. Dorthin geht die Willkommensmail.' : (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e.privatMail.trim()) ? 'Die Adresse ist unvollständig. Beispiel: name@beispiel.de' : ''),
      typ: !e.typ ? 'Bitte wähl den Mitarbeitertyp.' : '',
      eintritt: !L.gueltig(e.eintritt) ? 'Bitte trag den ersten Arbeitstag ein.' : (L.tage(e.eintritt) < 0 ? 'Der erste Tag liegt in der Vergangenheit. Bitte wähl ein Datum ab heute.' : ''),
      befristetBis: e.befristet && !L.gueltig(e.befristetBis) ? 'Bitte trag ein, wann die Befristung endet.' : (e.befristet && L.gueltig(e.eintritt) && e.befristetBis <= e.eintritt ? 'Das Ende muss nach dem ersten Tag liegen.' : ''),
      stunden: !(e.stunden > 0) ? 'Bitte trag die Wochenstunden ein.' : (e.stunden > 48 ? 'Mehr als 48 Std. pro Woche sind nicht möglich.' : (e.typ === 'Werkstudent' && e.stunden > 20 ? 'Werkstudenten dürfen höchstens 20 Std. pro Woche arbeiten.' : '')),
      unternehmen: !e.unternehmen ? 'Bitte wähl das Unternehmen.' : '',
      team: !e.team ? 'Bitte wähl das Team.' : '',
      land: !e.land ? 'Bitte wähl das Land.' : '',
      modell: !e.modell ? 'Bitte wähl das Arbeitsmodell.' : '',
      buero: e.modell && e.modell !== 'Homeoffice' && !e.buero ? 'Bei Hybrid und Office brauchen wir ein Büro.' : ''
    };
  }
  function eStufeOk(n) { var f = eFehler(); return E_FELDER[n].every(function (k) { return !f[k]; }); }
  function ePerson() { var e = ui.e; return { id: -1, vorname: e.vorname, nachname: e.nachname, typ: e.typ, unternehmen: e.unternehmen, team: e.team, position: e.position, chef: e.chef, land: e.land, modell: e.modell, buero: e.buero, eintritt: e.eintritt, probezeit: e.probezeit, stunden: e.stunden }; }
  function ePlan() {
    var e = ui.e;
    if (!L.gueltig(e.eintritt)) return [];
    return L.aufgaben(d, { id: -1, art: 'Eintritt', pid: -1, datum: e.eintritt, d: { geraet: e.geraet, buddy: e.buddy }, done: {} }, ePerson());
  }
  function sEintritt() {
    var e = ui.e, alleF = eFehler(), F = {};
    Object.keys(alleF).forEach(function (k) { var stufe = Object.keys(E_FELDER).filter(function (n) { return E_FELDER[n].indexOf(k) >= 0; })[0]; F[k] = ui.eVersuch[stufe] ? alleF[k] : ''; });
    var intern = personOptionen(istIntern), plan = ePlan(), ep = ePerson();
    var probeEnde = L.gueltig(e.eintritt) && e.probezeit ? L.de(L.plusMonate(e.eintritt, e.probezeit)) : '';
    var inhalt = '';
    if (e.step === 1) {
      inhalt = '<h2>Wer kommt?</h2><p class="unter">Nur das Nötigste. Geburtsdatum, Adresse und Bankdaten bleiben in Kenjo.</p><div class="felder">' +
        feld({ label: 'Vorname', pfad: 'e.vorname', wert: e.vorname, pflicht: true, fehler: F.vorname, mehr: ' autocomplete="off"' }) +
        feld({ label: 'Nachname', pfad: 'e.nachname', wert: e.nachname, pflicht: true, fehler: F.nachname, mehr: ' autocomplete="off"' }) +
        feld({ label: 'Private E-Mail', pfad: 'e.privatMail', wert: e.privatMail, typ: 'email', pflicht: true, fehler: F.privatMail, platz: 'name@beispiel.de', hinweis: 'Dorthin geht die Willkommensmail mit den ersten Zugangsdaten.', mehr: ' autocomplete="off"' }) +
        feld({ label: 'Mobilnummer', pfad: 'e.mobil', wert: e.mobil, typ: 'tel', platz: '+49 …', hinweis: 'Freiwillig. Hilft bei der sicheren Anmeldung am ersten Tag.', mehr: ' autocomplete="off"' }) + '</div>';
    } else if (e.step === 2) {
      inhalt = '<h2>Vertrag</h2><p class="unter">Daraus berechnet Kontor die Termine im Zeitplan.</p><div class="felder">' +
        wahl({ label: 'Mitarbeitertyp', pfad: 'e.typ', wert: e.typ, pflicht: true, karten: true, fehler: F.typ, optionen: LISTEN.typen.map(function (t) { return { w: t, t: t, text: LISTEN.typText[t] }; }) }) +
        feld({ label: 'Erster Arbeitstag', pfad: 'e.eintritt', wert: e.eintritt, typ: 'date', pflicht: true, fehler: F.eintritt, mehr: ' min="' + HEUTE + '"' }) +
        feld({ label: 'Wochenstunden', pfad: 'e.stunden', wert: e.stunden, typ: 'number', zahl: true, pflicht: true, fehler: F.stunden, mehr: ' min="1" max="48" inputmode="numeric"', hinweis: e.typ === 'Werkstudent' ? 'Werkstudenten: höchstens 20 Std. pro Woche.' : '' }) +
        wahl({ label: 'Befristung', pfad: 'e.befristet', wert: e.befristet, optionen: [{ w: false, t: 'Unbefristet' }, { w: true, t: 'Befristet' }] }) +
        (e.befristet ? feld({ label: 'Befristet bis', pfad: 'e.befristetBis', wert: e.befristetBis, typ: 'date', pflicht: true, fehler: F.befristetBis, breit: true }) : '') +
        wahl({ label: 'Probezeit', pfad: 'e.probezeit', wert: e.probezeit, optionen: [{ w: 0, t: 'Keine' }, { w: 3, t: '3 Monate' }, { w: 6, t: '6 Monate' }], hinweis: probeEnde ? 'Die Probezeit endet am ' + probeEnde + '. 14 Tage vorher erinnert dich Kontor an die Rückmeldung.' : '' }) +
        '</div>' + (e.typ === 'Werkstudent' ? '<div class="meldung info">' + icon('uhr') + '<span>Der erste Arbeitsplan gilt ' + (L.gueltig(e.eintritt) ? 'bis ' + L.de(L.plusMonate(e.eintritt, 3)) : 'drei Monate ab dem Start') + '. Kontor erinnert dich rechtzeitig an den nächsten.</span></div>' : '');
    } else if (e.step === 3) {
      inhalt = '<h2>Zuordnung</h2><p class="unter">Feste Werte aus Kontor. Daraus entstehen Gruppen, Kanäle und Verteiler von selbst.</p><div class="felder">' +
        feld({ label: 'Unternehmen', pfad: 'e.unternehmen', wert: e.unternehmen, optionen: LISTEN.unternehmen, pflicht: true, fehler: F.unternehmen }) +
        feld({ label: 'Team', pfad: 'e.team', wert: e.team, optionen: LISTEN.teams, pflicht: true, fehler: F.team }) +
        feld({ label: 'Position', pfad: 'e.position', wert: e.position, platz: 'z. B. Account Executive' }) +
        feld({ label: 'Vorgesetzte Person', pfad: 'e.chef', wert: e.chef, zahl: true, optionen: intern, leer: 'Noch offen' }) +
        feld({ label: 'Land', pfad: 'e.land', wert: e.land, optionen: LISTEN.laender, pflicht: true, fehler: F.land, leer: false }) +
        wahl({ label: 'Arbeitsmodell', pfad: 'e.modell', wert: e.modell, pflicht: true, karten: true, fehler: F.modell, optionen: LISTEN.modelle.map(function (m) { return { w: m, t: m, text: LISTEN.modellText[m] }; }) }) +
        (e.modell === 'Hybrid' || e.modell === 'Office' ? feld({ label: 'Büro', pfad: 'e.buero', wert: e.buero, optionen: LISTEN.bueros, pflicht: true, fehler: F.buero, breit: true }) : '') +
        '</div>' + (e.modell === 'Homeoffice' ? '<div class="meldung info">' + icon('info') + '<span>Bei Homeoffice gibt es kein Büro. Das Gerät wird nach Hause geschickt.</span></div>' : '');
    } else if (e.step === 4) {
      var lieferung = e.geraet === 'Kein Gerät' ? 'Kein Gerät nötig. Die Schritte für die Hardware entfallen im Zeitplan.' : (e.modell === 'Homeoffice' ? 'Das Gerät wird rechtzeitig nach Hause geschickt. Die Adresse kommt aus Kenjo.' : 'Das Gerät liegt am ersten Tag im Büro' + (e.buero ? ' ' + e.buero : '') + ' bereit.');
      inhalt = '<h2>Ausstattung</h2><p class="unter">Was soll am ersten Tag bereitstehen?</p><div class="felder">' +
        wahl({ label: 'Gerät', pfad: 'e.geraet', wert: e.geraet, optionen: LISTEN.geraeteWahl }) +
        '<div class="feld breit"><span class="feld-label" id="w-zub">Zubehör</span><div class="wahl" role="group" aria-labelledby="w-zub">' + LISTEN.zubehoer.map(function (z) { var an = !!e.zubehoer[z]; return '<button type="button" class="wahl-knopf' + (an ? ' an' : '') + '" aria-pressed="' + an + '" data-akt="umschalten" data-pfad="e.zubehoer.' + z + '"><span class="wahl-titel">' + icon(an ? 'haken' : 'plus') + z + '</span></button>'; }).join('') + '</div></div>' +
        feld({ label: 'Software und Zugänge', pfad: 'e.software', wert: e.software, mehrzeilig: true, breit: true, platz: 'z. B. Figma, Zugang zum CRM', hinweis: 'Freiwillig. Die IT sieht das als Hinweis im Vorgang.' }) +
        '</div><div class="meldung info">' + icon('geraet') + '<span>' + lieferung + '</span></div>';
    } else if (e.step === 5) {
      inhalt = '<h2>Erster Tag</h2><p class="unter">Damit der Start gut klappt.</p><div class="felder">' +
        wahl({ label: 'Beginn', pfad: 'e.startZeit', wert: e.startZeit, optionen: LISTEN.startZeiten.map(function (z) { return { w: z, t: z + ' Uhr' }; }) }) +
        feld({ label: 'Pate oder Patin', pfad: 'e.buddy', wert: e.buddy, zahl: true, optionen: intern, leer: 'Noch offen', breit: true, hinweis: 'Begleitet die ersten Wochen und beantwortet Fragen.' }) +
        feld({ label: 'Notiz für IT und Team', pfad: 'e.notiz', wert: e.notiz, mehrzeilig: true, breit: true, platz: 'z. B. kommt erst um 10 Uhr, braucht einen höhenverstellbaren Tisch' }) + '</div>';
    } else {
      var bloecke = [
        ['Person', 1, [['Name', (e.vorname + ' ' + e.nachname).trim()], ['Private E-Mail', e.privatMail], ['Mobilnummer', e.mobil || 'keine']]],
        ['Vertrag', 2, [['Mitarbeitertyp', e.typ], ['Erster Tag', L.de(e.eintritt)], ['Befristung', e.befristet ? 'bis ' + L.de(e.befristetBis) : 'unbefristet'], ['Probezeit', e.probezeit ? e.probezeit + ' Monate, bis ' + probeEnde : 'keine'], ['Wochenstunden', e.stunden + ' Std.']]],
        ['Zuordnung', 3, [['Unternehmen', e.unternehmen], ['Team', e.team], ['Position', e.position || 'nicht angegeben'], ['Vorgesetzte Person', e.chef ? L.name(d, e.chef) : 'noch offen'], ['Land', e.land], ['Arbeitsmodell', e.modell + (e.buero ? ', Büro ' + e.buero : '')]]],
        ['Ausstattung', 4, [['Gerät', e.geraet], ['Zubehör', LISTEN.zubehoer.filter(function (z) { return e.zubehoer[z]; }).join(', ') || 'keins'], ['Software und Zugänge', e.software || 'Standard']]],
        ['Erster Tag', 5, [['Beginn', e.startZeit + ' Uhr'], ['Pate oder Patin', e.buddy ? L.name(d, e.buddy) : 'noch offen'], ['Notiz', e.notiz || 'keine']]]
      ];
      inhalt = '<h2>Alles richtig?</h2><p class="unter">Mit „Ändern“ springst du zurück in den Schritt. Angelegt wird erst nach deiner Bestätigung.</p><div class="pruefen">' + bloecke.map(function (b) {
        return '<div class="pruef-block"><div class="pruef-kopf"><h3>' + b[0] + '</h3><button type="button" class="btn still klein" data-akt="eStufe" data-nr="' + b[1] + '">Ändern</button></div>' + dl(b[2]) + '</div>';
      }).join('') + '</div><h3 class="abstand">So sieht der Zeitplan aus <small>' + plan.length + ' Schritte</small></h3>' + miniPlan(plan);
    }
    var fehlerBox = ui.eVersuch[e.step] && !eStufeOk(e.step) ? '<div class="meldung err" role="alert">' + icon('warn') + '<span>Es fehlt noch etwas. Bitte ergänze die rot markierten Felder.</span></div>' : '';
    var gruppen = L.zugehoerigkeit(ep), liz = L.lizenzen(e.typ);
    return kopf('Neuer Eintritt', 'Einmal ausfüllen. Kontor macht daraus Konto, Gruppen und den Zeitplan.') +
      schritteLeiste(E_NAMEN, e.step, 'eStufe') +
      '<div class="raster assistent"><form class="karte polster formular" novalidate data-form="e">' + fehlerBox + '<div class="einblenden" data-key="e' + e.step + '">' + inhalt + '</div>' +
        '<div class="form-fuss"><button type="button" class="btn sekundaer" data-akt="eZurueck">' + (e.step === 1 ? 'Abbrechen' : icon('zurueck') + 'Zurück') + '</button><span class="form-stand">Schritt ' + e.step + ' von 6</span>' +
        '<button type="submit" class="btn primaer">' + (e.step === 6 ? icon('haken') + 'Eintritt anlegen' : 'Weiter' + icon('pfeil')) + '</button></div></form>' +
      '<aside class="karte polster vorschau" aria-label="Vorschau"><div class="vorschau-kopf"><span class="etikett">Vorschau</span><h2>So entsteht das Konto</h2></div>' +
        '<div class="vorschau-person">' + avatar(e.vorname || e.nachname ? ep : { vorname: '?', nachname: '' }, true) + '<div><strong>' + esc((e.vorname + ' ' + e.nachname).trim() || 'Vorname Nachname') + '</strong><span class="mono">' + esc(L.anmeldename(e.vorname, e.nachname)) + '</span></div></div>' +
        '<h3>Gruppen</h3>' + (gruppen.length ? '<ul class="marken">' + gruppen.map(function (g) { return '<li data-key="' + esc(g.name) + '"><span>' + esc(g.name) + '</span><small>aus ' + g.grund + '</small></li>'; }).join('') + '</ul>' : '<p class="hinweis">Erscheinen, sobald du in Schritt 3 Unternehmen und Team gewählt hast.</p>') +
        '<h3>Lizenzen <small>Beispiel, vergibt die IT</small></h3>' + (liz.length ? '<ul class="marken schlicht">' + liz.map(function (l) { return '<li data-key="' + l + '"><span>' + l + '</span></li>'; }).join('') + '</ul>' : '<p class="hinweis">Ergeben sich aus dem Mitarbeitertyp in Schritt 2.</p>') +
        '<div class="vorschau-fuss">' + icon('schloss') + '<span><strong>Was du nicht ausfüllen musst:</strong> Geburtsdatum, Adresse, Steuer- und Bankdaten bleiben in Kenjo. Konto und Lizenzen legt die IT in Kontor an.</span></div></aside></div>';
  }

  /* ---------- Seite: Austritt ---------- */
  var A_NAMEN = ['Person', 'Übergabe', 'Geräte', 'Prüfen'];
  var A_FELDER = { 1: ['pid', 'datum', 'austrittArt'], 2: ['zugriff'], 3: [], 4: [] };
  function aFehler() {
    var a = ui.a;
    return { pid: !a.pid ? 'Bitte wähl die Person.' : '', datum: !L.gueltig(a.datum) ? 'Bitte trag den letzten Arbeitstag ein.' : '', austrittArt: !a.austrittArt ? 'Bitte wähl die Art des Austritts.' : '',
      zugriff: a.postfach === 'shared' && !a.zugriff ? 'Bitte wähl, wer Zugriff auf das Postfach bekommt.' : '' };
  }
  function aStufeOk(n) { var f = aFehler(); return A_FELDER[n].every(function (k) { return !f[k]; }); }
  function aPlan() {
    var a = ui.a, p = L.person(d, a.pid);
    if (!p || !L.gueltig(a.datum)) return [];
    var hat = d.geraete.some(function (g) { return g.pid === p.id && a.geraete[g.id]; });
    return L.aufgaben(d, { id: -2, art: 'Austritt', pid: p.id, datum: a.datum, d: { postfach: a.postfach, zugriff: a.zugriff, dateien: a.dateien, notiz: a.notiz, geraete: hat }, done: {} });
  }
  function sAustritt() {
    var a = ui.a, p = L.person(d, a.pid), alleF = aFehler(), F = {};
    Object.keys(alleF).forEach(function (k) { var stufe = Object.keys(A_FELDER).filter(function (n) { return A_FELDER[n].indexOf(k) >= 0; })[0]; F[k] = ui.aVersuch[stufe] ? alleF[k] : ''; });
    var vor = p ? p.vorname : 'die Person';
    var andere = personOptionen(function (x) { return istIntern(x) && x.id !== a.pid; });
    var geraete = p ? d.geraete.filter(function (g) { return g.pid === p.id; }) : [];
    var plan = aPlan(), inhalt = '';
    if (a.step === 1) {
      inhalt = '<h2>Wer geht?</h2><p class="unter">Kontor plant daraus Übergabe, Sperre, Postfach und Geräterückgabe.</p><div class="felder">' +
        feld({ label: 'Person', pfad: 'a.pid', wert: a.pid, zahl: true, optionen: personOptionen(function (x) { return L.status(d, x).k === 'aktiv'; }), pflicht: true, fehler: F.pid, breit: true, hinweis: p ? esc(p.position + ' · ' + p.team + ' · ' + p.unternehmen + ' · dabei seit ' + L.de(p.eintritt)) : '' }) +
        feld({ label: 'Letzter Arbeitstag', pfad: 'a.datum', wert: a.datum, typ: 'date', pflicht: true, fehler: F.datum, hinweis: L.gueltig(a.datum) ? 'Das ist ' + L.relativ(a.datum) + '. Das Konto wird am Tag danach gesperrt.' : '' }) +
        wahl({ label: 'Art des Austritts', pfad: 'a.austrittArt', wert: a.austrittArt, pflicht: true, fehler: F.austrittArt, optionen: LISTEN.austrittArten }) + '</div>';
    } else if (a.step === 2) {
      var notizText = 'Vielen Dank für Ihre Nachricht. Ich bin nicht mehr im Unternehmen tätig. Bitte wenden Sie sich an ' + (a.zugriff ? L.name(d, a.zugriff) : 'meine Kolleginnen und Kollegen') + '.';
      inhalt = '<h2>Übergabe</h2><p class="unter">Was passiert mit den Mails und Dateien von ' + esc(vor) + '?</p><div class="felder">' +
        wahl({ label: 'Postfach', pfad: 'a.postfach', wert: a.postfach, karten: true, optionen: [
          { w: 'shared', t: 'In ein freigegebenes Postfach umwandeln (empfohlen)', text: 'Die Mails bleiben erhalten, die Lizenz wird trotzdem frei. Ohne diesen Schritt wären die Mails mit der Lizenz weg.' },
          { w: 'loeschen', t: 'Nach 30 Tagen löschen', text: 'Nur wenn sicher nichts Wichtiges darin liegt.' }] }) +
        (a.postfach === 'shared' ? feld({ label: 'Zugriff auf das Postfach für', pfad: 'a.zugriff', wert: a.zugriff, zahl: true, optionen: andere, pflicht: true, fehler: F.zugriff }) : '') +
        feld({ label: 'OneDrive-Dateien gehen an', pfad: 'a.dateien', wert: a.dateien, zahl: true, optionen: andere, leer: 'Niemanden' }) +
        wahl({ label: 'Abwesenheitsnotiz einrichten?', pfad: 'a.notiz', wert: a.notiz, optionen: [{ w: true, t: 'Ja' }, { w: false, t: 'Nein' }] }) +
        (a.notiz ? '<div class="feld breit"><span class="feld-label">Vorschau der Abwesenheitsnotiz</span><div class="mailvorschau">' + icon('mail') + '<p>' + esc(notizText) + '</p></div></div>' : '') + '</div>';
    } else if (a.step === 3) {
      inhalt = '<h2>Geräte zurück</h2><p class="unter">Diese Geräte sind ' + esc(vor) + ' zugeordnet. Abgehakt heißt: kommt zurück.</p>' +
        (geraete.length ? '<ul class="auswahl-liste">' + geraete.map(function (g) { var an = !!a.geraete[g.id]; return '<li><button type="button" class="auswahl-zeile' + (an ? ' an' : '') + '" aria-pressed="' + an + '" data-akt="umschalten" data-pfad="a.geraete.' + g.id + '"><span class="haken klein' + (an ? ' an' : '') + '">' + icon('haken') + '</span><span class="z-haupt"><strong>' + esc(g.art + ' ' + g.modell) + '</strong><span class="mono">' + esc(g.sn) + '</span></span></button></li>'; }).join('') + '</ul><div class="felder">' +
          wahl({ label: 'Wie kommen die Geräte zurück?', pfad: 'a.rueckgabe', wert: a.rueckgabe, optionen: [{ w: 'Büro', t: 'Abgabe im Büro' }, { w: 'Versand', t: 'Versandkarton nach Hause' }] }) + '</div>'
          : leer('geraet', esc(vor) + ' hat keine Geräte. Hier gibt es nichts zu tun, geh einfach weiter.'));
    } else {
      var zurueck = geraete.filter(function (g) { return a.geraete[g.id]; });
      inhalt = '<h2>Alles richtig?</h2><p class="unter">Gemeldet wird erst nach deiner Bestätigung.</p>' + dl([['Person', p ? p.vorname + ' ' + p.nachname : ''], ['Letzter Arbeitstag', L.de(a.datum)], ['Art', a.austrittArt],
        ['Postfach', a.postfach === 'shared' ? 'freigegebenes Postfach für ' + L.name(d, a.zugriff) : 'nach 30 Tagen löschen'], ['Dateien gehen an', a.dateien ? L.name(d, a.dateien) : 'niemanden'], ['Abwesenheitsnotiz', a.notiz ? 'ja' : 'nein'],
        ['Geräte zurück', zurueck.map(function (g) { return g.art + ' ' + g.modell; }).join(', ') || 'keine'], ['Rückgabe', zurueck.length ? (a.rueckgabe === 'Büro' ? 'Abgabe im Büro' : 'per Versandkarton') : '']]) +
        '<h3 class="abstand">So sieht der Zeitplan aus <small>' + plan.length + ' Schritte</small></h3>' + miniPlan(plan);
    }
    var fehlerBox = ui.aVersuch[a.step] && !aStufeOk(a.step) ? '<div class="meldung err" role="alert">' + icon('warn') + '<span>Es fehlt noch etwas. Bitte ergänze die rot markierten Felder.</span></div>' : '';
    return kopf('Austritt melden', 'Vier kurze Schritte. Danach weiß jede Stelle, was wann zu tun ist.') + schritteLeiste(A_NAMEN, a.step, 'aStufe') +
      '<div class="raster assistent schmal"><form class="karte polster formular" novalidate data-form="a">' + fehlerBox + '<div class="einblenden" data-key="a' + a.step + '">' + inhalt + '</div>' +
      '<div class="form-fuss"><button type="button" class="btn sekundaer" data-akt="aZurueck">' + (a.step === 1 ? 'Abbrechen' : icon('zurueck') + 'Zurück') + '</button><span class="form-stand">Schritt ' + a.step + ' von 4</span>' +
      '<button type="submit" class="btn primaer">' + (a.step === 4 ? icon('haken') + 'Austritt melden' : 'Weiter' + icon('pfeil')) + '</button></div></form>' +
      '<aside class="karte polster vorschau"><div class="vorschau-kopf"><span class="etikett">Gut zu wissen</span><h2>Das passiert danach</h2></div><ul class="ablauf">' +
        '<li>' + icon('personen') + '<span><strong>Vorher:</strong> Übergabe im Team, Zeugnis und der Termin für die Geräte.</span></li>' +
        '<li>' + icon('schloss') + '<span><strong>Am Tag danach:</strong> Die IT sperrt das Konto und sammelt die Zugänge ein.</span></li>' +
        '<li>' + icon('mail') + '<span><strong>Erst das Postfach, dann die Lizenz:</strong> So gehen keine Mails verloren, und es bleiben keine Lizenzen an gesperrten Konten hängen.</span></li>' +
        '<li>' + icon('geraet') + '<span><strong>Zum Schluss:</strong> Geräte prüfen, zurücksetzen und wieder ins Lager.</span></li></ul></aside></div>';
  }

  /* ---------- Seite: Wechsel ---------- */
  var X_FELDER = [['unternehmen', 'Unternehmen'], ['team', 'Team'], ['position', 'Position'], ['chef', 'Vorgesetzte Person'], ['modell', 'Arbeitsmodell'], ['buero', 'Büro']];
  function xAenderungen() {
    var x = ui.x, p = L.person(d, x.pid);
    if (!p) return [];
    var zeige = function (k, w) { return k === 'chef' ? (Number(w) ? L.name(d, w) : 'keine') : (w || (k === 'buero' ? 'kein Büro' : 'nicht angegeben')); };
    return X_FELDER.filter(function (f) { return String(p[f[0]] || '') !== String(x.neu[f[0]] || ''); }).map(function (f) { return { k: f[0], feld: f[1], alt: zeige(f[0], p[f[0]]), neu: zeige(f[0], x.neu[f[0]]) }; });
  }
  function xFehler() {
    var x = ui.x, p = L.person(d, x.pid);
    return { pid: !p ? 'Bitte wähl die Person.' : '', datum: !L.gueltig(x.datum) ? 'Bitte trag ein, ab wann der Wechsel gilt.' : '',
      buero: p && x.neu.modell !== 'Homeoffice' && !x.neu.buero ? 'Bei Hybrid und Office brauchen wir ein Büro.' : '',
      nichts: p && xAenderungen().length === 0 ? 'Du hast noch nichts geändert. Wähl links mindestens einen neuen Wert.' : '' };
  }
  function sWechsel() {
    var x = ui.x, p = L.person(d, x.pid), aend = xAenderungen(), alleF = xFehler(), F = {};
    Object.keys(alleF).forEach(function (k) { F[k] = ui.xVersuch ? alleF[k] : ''; });
    var fehlt = ui.xVersuch && Object.keys(alleF).some(function (k) { return alleF[k]; });
    var gAlt = p ? L.zugehoerigkeit(p).map(function (g) { return g.name; }) : [];
    var gNeu = p ? L.zugehoerigkeit(Object.assign({}, p, x.neu, { chef: Number(x.neu.chef) })).map(function (g) { return g.name; }) : [];
    var marken = function (liste, andere, klasse) { return '<ul class="marken schlicht">' + liste.map(function (g) { return '<li class="' + (andere.indexOf(g) < 0 ? klasse : '') + '" data-key="' + esc(g) + '"><span>' + esc(g) + '</span></li>'; }).join('') + '</ul>'; };
    return kopf('Wechsel melden', 'Neues Team, neue Position oder anderes Büro. Ändere nur, was sich ändert.') +
      '<div class="raster assistent"><form class="karte polster formular" novalidate data-form="x">' +
        (fehlt ? '<div class="meldung err" role="alert">' + icon('warn') + '<span>' + esc(alleF.pid || alleF.datum || alleF.buero || alleF.nichts) + '</span></div>' : '') +
        '<h2>Wer wechselt, und ab wann?</h2><div class="felder">' +
        feld({ label: 'Person', pfad: 'x.pid', wert: x.pid, zahl: true, optionen: personOptionen(function (q) { return L.status(d, q).k === 'aktiv'; }), pflicht: true, fehler: F.pid, hinweis: p ? esc(p.position + ' · ' + p.team + ' · ' + p.unternehmen) : '' }) +
        feld({ label: 'Gilt ab', pfad: 'x.datum', wert: x.datum, typ: 'date', pflicht: true, fehler: F.datum }) + '</div>' +
        (p ? '<h2 class="abstand">Neue Werte</h2><p class="unter">Vorausgefüllt mit dem heutigen Stand.</p><div class="felder">' +
          feld({ label: 'Unternehmen', pfad: 'x.neu.unternehmen', wert: x.neu.unternehmen, optionen: LISTEN.unternehmen, leer: false }) +
          feld({ label: 'Team', pfad: 'x.neu.team', wert: x.neu.team, optionen: LISTEN.teams, leer: false }) +
          feld({ label: 'Position', pfad: 'x.neu.position', wert: x.neu.position }) +
          feld({ label: 'Vorgesetzte Person', pfad: 'x.neu.chef', wert: x.neu.chef, zahl: true, optionen: personOptionen(function (q) { return istIntern(q) && q.id !== p.id; }), leer: 'Keine' }) +
          feld({ label: 'Arbeitsmodell', pfad: 'x.neu.modell', wert: x.neu.modell, optionen: LISTEN.modelle, leer: false }) +
          (x.neu.modell !== 'Homeoffice' ? feld({ label: 'Büro', pfad: 'x.neu.buero', wert: x.neu.buero, optionen: LISTEN.bueros, pflicht: true, fehler: F.buero }) : '') + '</div>'
          : '<div class="leer klein">' + icon('wechsel') + '<p>Wähl zuerst die Person. Dann erscheinen hier ihre heutigen Werte zum Ändern.</p></div>') +
        '<div class="form-fuss"><a class="btn sekundaer" href="#/uebersicht">Abbrechen</a><span class="form-stand"></span><button type="submit" class="btn primaer">' + icon('haken') + 'Wechsel melden</button></div></form>' +
      '<aside class="karte polster vorschau" aria-label="Vorschau"><div class="vorschau-kopf"><span class="etikett">Vorschau</span><h2>Was sich ändert</h2></div>' +
        (aend.length ? aenderungsListe(aend) : '<p class="hinweis">' + (p ? 'Noch nichts geändert. Sobald du links einen Wert änderst, siehst du hier alt und neu.' : 'Hier siehst du alt und neu nebeneinander, sobald du eine Person gewählt hast.') + '</p>') +
        (p ? '<h3>Gruppen vorher</h3>' + marken(gAlt, gNeu, 'raus') + '<h3>Gruppen nachher</h3>' + marken(gNeu, gAlt, 'rein') +
          '<div class="vorschau-fuss">' + icon('info') + '<span>Gruppen und Kanäle passen sich an, sobald die IT den Wechsel in Kontor einträgt. Du musst nichts einzeln bestellen.</span></div>' : '') + '</aside></div>';
  }

  /* ---------- Seite: Geräte ---------- */
  var G_WEITER = { Bestellt: ['Vorbereitet', 'Ist vorbereitet'], Vorbereitet: ['Ausgegeben', 'Ist ausgegeben'], Ausgegeben: ['Rückgabe offen', 'Rückgabe anfordern'], 'Rückgabe offen': ['Frei', 'Rückgabe bestätigen'] };
  function sGeraete() {
    var q = ui.gSuche.trim().toLowerCase(), n = ui.gNeu;
    var filter = ['Alle'].concat(LISTEN.geraeteStatus).map(function (s) { return { w: s, t: s, n: d.geraete.filter(function (g) { return s === 'Alle' || g.status === s; }).length }; });
    var zeilen = d.geraete.filter(function (g) { return (ui.gFilter === 'Alle' || g.status === ui.gFilter) && (!q || (g.art + ' ' + g.modell + ' ' + g.sn + ' ' + (g.pid ? L.name(d, g.pid) : 'Lager')).toLowerCase().indexOf(q) >= 0); });
    var form = '';
    if (n) {
      var fm = n.versuch && !n.modell.trim() ? 'Bitte trag das Modell ein.' : '';
      var fs = n.versuch ? (!n.sn.trim() ? 'Bitte trag die Seriennummer ein.' : (d.geraete.some(function (g) { return g.sn.toLowerCase() === n.sn.trim().toLowerCase(); }) ? 'Diese Seriennummer gibt es schon.' : '')) : '';
      form = '<form class="karte polster formular einblenden" novalidate data-form="g"><h2>Gerät eintragen</h2><p class="unter">Die Seriennummer steht meist auf der Unterseite oder auf dem Karton.</p>' +
        (fm || fs ? '<div class="meldung err" role="alert">' + icon('warn') + '<span>Es fehlt noch etwas. Bitte ergänze die rot markierten Felder.</span></div>' : '') + '<div class="felder vier">' +
        feld({ label: 'Art', pfad: 'gNeu.art', wert: n.art, optionen: LISTEN.geraeteArten, leer: false }) +
        feld({ label: 'Modell', pfad: 'gNeu.modell', wert: n.modell, pflicht: true, fehler: fm, platz: 'z. B. ThinkPad T14' }) +
        feld({ label: 'Seriennummer', pfad: 'gNeu.sn', wert: n.sn, pflicht: true, fehler: fs, platz: 'z. B. BSP-T14-0300' }) +
        feld({ label: 'Für wen?', pfad: 'gNeu.pid', wert: n.pid, zahl: true, optionen: personOptionen(function (p) { return L.status(d, p).k !== 'weg'; }), leer: 'Niemand, kommt ins Lager' }) +
        '</div><div class="form-fuss"><button type="button" class="btn sekundaer" data-akt="gNeuZu">Abbrechen</button><span class="form-stand"></span><button type="submit" class="btn primaer">' + icon('haken') + 'Gerät eintragen</button></div></form>';
    }
    return kopf('Geräte', 'Wer hat welches Gerät, mit Seriennummer. Neue Geräte trägst du selbst ein.', n ? '' : '<button type="button" class="btn primaer" data-akt="gNeuAuf">' + icon('plus') + 'Gerät eintragen</button>') + form +
      '<div class="werkzeug">' + chips(filter, ui.gFilter, 'gFilter', 'Geräte nach Status filtern') +
        '<div class="filterfeld">' + icon('suche') + '<label class="unsichtbar" for="gSuche">Geräte durchsuchen</label><input id="gSuche" type="search" data-feld="gSuche" value="' + esc(ui.gSuche) + '" placeholder="Modell, Seriennummer oder Person"></div></div>' +
      (zeilen.length ? '<ul class="liste">' + zeilen.map(function (g) {
        var w = G_WEITER[g.status], akt = g.status === 'Frei' ? '<button type="button" class="btn sekundaer klein" data-akt="gAusgeben" data-id="' + g.id + '">Ausgeben</button>'
          : '<button type="button" class="btn ' + (g.status === 'Ausgegeben' ? 'still' : 'sekundaer') + ' klein" data-akt="gWeiter" data-id="' + g.id + '">' + w[1] + '</button>';
        return '<li data-key="' + g.id + '"><div class="zeile geraet-zeile"><span class="avatar eckig" aria-hidden="true">' + icon(GERAET_ICON[g.art] || 'geraet') + '</span>' +
          '<span class="z-haupt"><strong>' + esc(g.modell) + '</strong><span>' + esc(g.art) + '</span></span>' +
          '<span class="z-zwei"><span class="z-klein">Seriennummer</span><span class="mono">' + esc(g.sn) + '</span></span>' +
          '<span class="z-zwei"><span class="z-klein">Bei</span>' + (g.pid ? '<a href="#/person/' + g.pid + '">' + esc(L.name(d, g.pid)) + '</a>' : '<span>Lager</span>') + '</span>' +
          '<span class="z-status">' + pille(g.status) + '</span><span class="z-aktion">' + akt + '</span></div></li>';
      }).join('') + '</ul>' : '<div class="karte">' + leer('geraet', q ? 'Zu „' + esc(ui.gSuche) + '“ gibt es kein Gerät. Prüf die Seriennummer oder wähl „Alle“.' : 'Kein Gerät hat diesen Status. Wähl einen anderen Filter oder trag ein neues Gerät ein.') + '</div>');
  }

  /* ---------- Seite: Checklisten ---------- */
  function sChecklisten() {
    var art = ui.clTab, liste = d.vorlagen[art];
    var laufend = d.vorgaenge.filter(function (v) { return v.art === art && L.stand(d, v).offen > 0; }).length;
    var bezug = { Eintritt: 'ersten Arbeitstag', Austritt: 'letzten Arbeitstag', Wechsel: 'Tag des Wechsels' }[art];
    var tabs = ['Eintritt', 'Austritt', 'Wechsel'].map(function (t) { return { w: t, t: t, n: d.vorlagen[t].filter(function (s) { return s.aktiv; }).length }; });
    return kopf('Checklisten', 'Hier legst du fest, welche Schritte zu einem Vorgang gehören und wann sie fällig sind.', '<button type="button" class="btn sekundaer" data-akt="clStandard">' + icon('reset') + 'Standard wiederherstellen</button>') +
      '<div class="werkzeug">' + chips(tabs, art, 'clTab', 'Vorgangsart wählen') + '</div>' +
      '<div class="meldung info">' + icon('info') + '<span>Änderungen gelten sofort für alle Zeitpläne' + (laufend ? ', auch für ' + (laufend === 1 ? 'den einen laufenden ' + art : 'die ' + laufend + ' laufenden ' + (art === 'Wechsel' ? 'Wechsel' : art + 'e')) : '') + '. Die Fälligkeit zählt ab dem ' + bezug + '.</span></div>' +
      '<section class="karte"><ul class="vorlagen">' + liste.map(function (t, i) {
        var fest = t.tage === 'probezeit';
        return '<li class="vorlage' + (t.aktiv ? '' : ' aus') + '" data-key="' + art + t.key + '">' +
          '<button type="button" class="schalter' + (t.aktiv ? ' an' : '') + '" role="switch" aria-checked="' + t.aktiv + '" aria-label="' + esc(t.text) + (t.aktiv ? ' ausschalten' : ' einschalten') + '" data-akt="clSchalter" data-nr="' + i + '"><span></span></button>' +
          '<div class="vorlage-mitte"><strong>' + esc(t.text) + '</strong><span class="schritt-meta">' + pille(t.wer === 'Personal' ? 'Personal' : t.wer, t.wer) + (t.bed ? '<span class="bedingung">' + LISTEN.bedingung[t.bed] + '</span>' : '') + '</span></div>' +
          '<div class="tage"' + (fest ? ' title="Hängt an der Probezeit und lässt sich nicht verschieben."' : '') + '>' +
            (fest ? '' : '<button type="button" class="rund klein" data-akt="clTage" data-nr="' + i + '" data-um="-1" aria-label="' + esc(t.text) + ': einen Tag früher">' + icon('minus') + '</button>') +
            '<span class="tage-text' + (fest ? ' fest' : '') + '">' + L.wannText(t.tage) + '</span>' +
            (fest ? '' : '<button type="button" class="rund klein" data-akt="clTage" data-nr="' + i + '" data-um="1" aria-label="' + esc(t.text) + ': einen Tag später">' + icon('plus') + '</button>') + '</div></li>';
      }).join('') + '</ul></section>';
  }

  /* ---------- Zeichnen ---------- */
  var SEITEN = { uebersicht: sUebersicht, vorgaenge: sVorgaenge, vorgang: sVorgang, personen: sPersonen, person: sPerson, eintritt: sEintritt, austritt: sAustritt, wechsel: sWechsel, geraete: sGeraete, checklisten: sChecklisten };
  function zeichne(neu) {
    var html = (SEITEN[route.seite] || sUebersicht)();
    var ziel = $('ansicht');
    if (neu) { ziel.innerHTML = '<div class="seiteninhalt einblenden">' + html + '</div>'; }
    else { var t = document.createElement('div'); t.innerHTML = '<div class="seiteninhalt">' + html + '</div>'; gleicheAb(ziel, t); }
    ui.frisch = '';
    zeichneRahmen();
  }
  function zeichneModal() {
    var m = ui.modal, ort = $('modal');
    if (!m) { ort.innerHTML = ''; document.body.classList.remove('modal-offen'); return; }
    ort.innerHTML = '<div class="modal-hintergrund" data-akt="modalZu"></div><div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-titel" aria-describedby="modal-text">' +
      '<h2 id="modal-titel">' + esc(m.titel) + '</h2><p id="modal-text">' + esc(m.text) + '</p>' + (m.inhalt || '') +
      '<div class="modal-fuss"><button type="button" class="btn sekundaer" data-akt="modalZu">' + (m.neinLabel || 'Abbrechen') + '</button><button type="button" class="btn ' + (m.gefahr ? 'gefahr' : 'primaer') + '" data-akt="modalOk" id="modal-ok">' + esc(m.okLabel) + '</button></div></div>';
    document.body.classList.add('modal-offen');
    var erstes = ort.querySelector('select, input') || $('modal-ok');
    erstes.focus();
  }
  function frage(m) { ui.modal = m; ui.modalZurueck = document.activeElement; zeichneModal(); }
  function modalZu() { var z = ui.modalZurueck; ui.modal = null; zeichneModal(); if (z && document.body.contains(z)) z.focus(); }
  var toastUhr;
  function toast(text, ton) {
    var ort = $('toast');
    ort.innerHTML = '<div class="toast ' + (ton || 'ok') + '">' + icon(ton === 'info' ? 'info' : 'haken') + '<span>' + esc(text) + '</span><button type="button" class="toast-zu" data-akt="toastZu" aria-label="Meldung schließen">' + icon('x') + '</button></div>';
    clearTimeout(toastUhr);
    toastUhr = setTimeout(function () { var t = ort.firstChild; if (t) { t.classList.add('weg'); setTimeout(function () { ort.innerHTML = ''; }, 250); } }, 4500);
  }
  function geheZu(hash) { if (location.hash === hash) seitenwechsel(); else location.hash = hash; }
  function zumFehler() {
    var f = $('ansicht').querySelector('[aria-invalid="true"], .feld.hat-fehler .wahl-knopf');
    if (f) { f.focus(); f.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function nachOben() { window.scrollTo({ top: 0, behavior: 'smooth' }); }

  /* ---------- Was nach einer Eingabe mitgezogen wird ---------- */
  function nachSetzen(pfad, wert) {
    var e = ui.e, a = ui.a, x = ui.x, p;
    if (pfad === 'e.typ') { e.stunden = wert === 'Werkstudent' ? 16 : 40; e.probezeit = wert === 'Freelancer' ? 0 : (wert === 'Werkstudent' ? 3 : 6); }
    if (pfad === 'e.modell' && wert === 'Homeoffice') e.buero = '';
    if (pfad === 'a.pid') {
      p = L.person(d, wert);
      a.zugriff = p && p.chef ? p.chef : 0; a.dateien = a.zugriff; a.geraete = {};
      if (p) d.geraete.forEach(function (g) { if (g.pid === p.id) a.geraete[g.id] = true; });
    }
    if (pfad === 'x.pid') { p = L.person(d, wert); x.neu = p ? { unternehmen: p.unternehmen, team: p.team, position: p.position, chef: p.chef || 0, modell: p.modell, buero: p.buero } : leerX().neu; }
    if (pfad === 'x.neu.modell' && wert === 'Homeoffice') x.neu.buero = '';
    if (pfad === 'vTab' || pfad === 'clTab') ui.vWer = 'Alle';
  }

  /* ---------- Aktionen ---------- */
  function hake(vid, key, wer) {
    var v = findeV(vid); if (!v) return;
    var t = L.aufgaben(d, v).filter(function (q) { return q.key === key; })[0]; if (!t) return;
    var schluessel = v.id + '-' + key, jetzt = !v.done[key];
    if (jetzt) { v.done[key] = HEUTE; v.verlauf.push([HEUTE, t.text, wer]); ui.frisch = schluessel; }
    else { delete v.done[key]; v.verlauf.push([HEUTE, 'Wieder geöffnet: ' + t.text, wer]); }
    ui.gehalten[schluessel] = true;
    /* Beim Wechsel ändern sich die Angaben der Person erst, wenn die IT sie in Kontor einträgt. */
    if (v.art === 'Wechsel' && key === 'attribute' && v.d.neu) {
      var p = L.person(d, v.pid);
      if (p && jetzt) { Object.assign(p, v.d.neu); v.d.angewendet = true; }
      else if (p && v.d.angewendet) { Object.assign(p, v.d.alt); v.d.angewendet = false; }
    }
    speichern(); zeichne();
    if (jetzt) { var st = L.stand(d, v); toast(st.offen === 0 ? 'Geschafft! Der ' + v.art + ' von ' + L.name(d, v.pid) + ' ist abgeschlossen.' : 'Erledigt: ' + t.text); }
    else toast('Wieder geöffnet: ' + t.text, 'info');
  }
  var AKT = {
    haken: function (el) { hake(el.dataset.vid, el.dataset.schritt, 'Personal'); },
    demo: function (el) { var v = findeV(el.dataset.vid); var t = v && L.aufgaben(d, v).filter(function (q) { return q.key === el.dataset.schritt; })[0]; if (t) hake(v.id, t.key, t.wer); },
    erinnern: function (el) {
      var v = findeV(el.dataset.vid); if (!v) return;
      var t = L.aufgaben(d, v).filter(function (q) { return q.key === el.dataset.schritt; })[0]; if (!t) return;
      d.erinnert[v.id + '-' + t.key] = HEUTE; v.verlauf.push([HEUTE, 'Erinnerung an ' + (t.wer === 'IT' ? 'die IT' : 'die Hardware') + ': ' + t.text, 'Personal']);
      speichern(); zeichne(); toast('Erinnerung an ' + (t.wer === 'IT' ? 'die IT' : 'die Hardware') + ' geschickt: ' + t.text);
    },
    setze: function (el) {
      var w = el.dataset.wert; if (el.dataset.typ === 'zahl') w = Number(w); if (el.dataset.typ === 'bool') w = w === 'true';
      setze(ui, el.dataset.pfad, w); nachSetzen(el.dataset.pfad, w); zeichne();
    },
    umschalten: function (el) { setze(ui, el.dataset.pfad, !lese(ui, el.dataset.pfad)); zeichne(); },
    planVerlaengern: function (el) {
      var p = L.person(d, el.dataset.pid); if (!p) return;
      p.planBis = L.plusMonate(p.planBis, 3); speichern(); zeichne();
      toast('Arbeitsplan von ' + p.vorname + ' gilt jetzt bis ' + L.de(p.planBis) + '. Kontor trägt ihn ins Time Tracking ein.');
    },
    kenjo: function () { toast('Im echten Kontor öffnet sich hier das Profil in Kenjo. Die sensiblen Daten bleiben dort.', 'info'); },
    zuweisen: function (el) {
      var g = d.geraete.filter(function (q) { return q.id === ui.zuw; })[0], p = L.person(d, el.dataset.pid);
      if (!g || !p) { toast('Wähl zuerst ein Gerät aus dem Lager.', 'info'); var s = $('f-zuw'); if (s) s.focus(); return; }
      g.pid = p.id; g.status = 'Ausgegeben'; ui.zuw = ''; speichern(); zeichne(); toast(g.art + ' ' + g.modell + ' an ' + p.vorname + ' ausgegeben.');
    },
    /* Eintritt */
    eStufe: function (el) { ui.e.step = Number(el.dataset.nr); zeichne(); nachOben(); },
    eZurueck: function () { if (ui.e.step === 1) { ui.e = leerE(); ui.eVersuch = {}; geheZu('#/uebersicht'); } else { ui.e.step--; zeichne(); nachOben(); } },
    eWeiter: function () {
      var e = ui.e;
      if (!eStufeOk(e.step)) { ui.eVersuch[e.step] = true; zeichne(); zumFehler(); return; }
      if (e.step < 6) { e.step++; zeichne(); nachOben(); return; }
      var name = (e.vorname.trim() + ' ' + e.nachname.trim()), plan = ePlan();
      frage({ titel: 'Eintritt anlegen?', text: name + ' startet am ' + L.de(e.eintritt) + '. Die IT bekommt den Vorgang in Kontor, und der Zeitplan mit ' + plan.length + ' Schritten beginnt.', okLabel: 'Eintritt anlegen', ok: function () {
        var pid = d.naechste.p++, vid = d.naechste.v++;
        var p = { id: pid, vorname: e.vorname.trim(), nachname: e.nachname.trim(), typ: e.typ, unternehmen: e.unternehmen, team: e.team, position: e.position.trim() || e.typ, chef: e.chef, land: e.land, modell: e.modell, buero: e.buero, eintritt: e.eintritt, probezeit: e.probezeit, stunden: e.stunden, mobil: e.mobil.trim(), privatMail: e.privatMail.trim() };
        if (e.typ === 'Werkstudent') p.planBis = L.plusMonate(e.eintritt, 3);
        if (e.befristet) p.befristetBis = e.befristetBis;
        d.personen.push(p);
        d.vorgaenge.push({ id: vid, art: 'Eintritt', pid: pid, datum: e.eintritt, d: { geraet: e.geraet, zubehoer: LISTEN.zubehoer.filter(function (z) { return e.zubehoer[z]; }), software: e.software.trim(), buddy: e.buddy, startZeit: e.startZeit, notiz: e.notiz.trim() }, done: {}, verlauf: [[HEUTE, 'Eintritt angelegt und an die IT übergeben', 'Personal']] });
        if (e.geraet !== 'Kein Gerät') d.geraete.unshift({ id: 'g' + (d.naechste.g++), art: 'Laptop', modell: e.geraet === 'MacBook' ? 'MacBook Air 13' : 'ThinkPad T14', sn: 'wird vergeben', pid: pid, status: 'Bestellt' });
        ui.e = leerE(); ui.eVersuch = {}; speichern(); geheZu('#/vorgang/' + vid);
        toast('Eintritt von ' + p.vorname + ' ' + p.nachname + ' angelegt. Die IT ist informiert.');
      } });
    },
    /* Austritt */
    aStufe: function (el) { ui.a.step = Number(el.dataset.nr); zeichne(); nachOben(); },
    aZurueck: function () { if (ui.a.step === 1) { ui.a = leerA(); ui.aVersuch = {}; geheZu('#/uebersicht'); } else { ui.a.step--; zeichne(); nachOben(); } },
    aWeiter: function () {
      var a = ui.a;
      if (!aStufeOk(a.step)) { ui.aVersuch[a.step] = true; zeichne(); zumFehler(); return; }
      if (a.step < 4) { a.step++; zeichne(); nachOben(); return; }
      var p = L.person(d, a.pid);
      frage({ titel: 'Austritt melden?', text: p.vorname + ' ' + p.nachname + ' geht am ' + L.de(a.datum) + '. Die IT sperrt das Konto am Tag danach' + (a.postfach === 'shared' ? ' und wandelt das Postfach um, bevor die Lizenzen zurückgehen.' : '.'), okLabel: 'Austritt melden', ok: function () {
        var vid = d.naechste.v++, zurueck = d.geraete.filter(function (g) { return g.pid === p.id && a.geraete[g.id]; });
        d.vorgaenge.push({ id: vid, art: 'Austritt', pid: p.id, datum: a.datum, d: { postfach: a.postfach, zugriff: a.postfach === 'shared' ? a.zugriff : 0, dateien: a.dateien, notiz: a.notiz, austrittArt: a.austrittArt, geraete: zurueck.length > 0, rueckgabe: a.rueckgabe }, done: {}, verlauf: [[HEUTE, 'Austritt gemeldet und an die IT übergeben', 'Personal']] });
        p.austritt = a.datum; zurueck.forEach(function (g) { g.status = 'Rückgabe offen'; });
        ui.a = leerA(); ui.aVersuch = {}; speichern(); geheZu('#/vorgang/' + vid);
        toast('Austritt von ' + p.vorname + ' ' + p.nachname + ' gemeldet.');
      } });
    },
    /* Wechsel */
    xMelden: function () {
      var x = ui.x, f = xFehler();
      if (Object.keys(f).some(function (k) { return f[k]; })) { ui.xVersuch = true; zeichne(); zumFehler(); return; }
      var p = L.person(d, x.pid), aend = xAenderungen();
      frage({ titel: 'Wechsel melden?', text: p.vorname + ' ' + p.nachname + ' wechselt zum ' + L.de(x.datum) + ': ' + aend.map(function (a) { return a.feld + ' ' + a.neu; }).join(', ') + '. Gruppen und Kanäle passen sich danach von selbst an.', okLabel: 'Wechsel melden', ok: function () {
        var vid = d.naechste.v++, alt = {}, neu = {};
        aend.forEach(function (a) { alt[a.k] = p[a.k] || (a.k === 'chef' ? 0 : ''); neu[a.k] = a.k === 'chef' ? Number(x.neu.chef) : x.neu[a.k]; });
        d.vorgaenge.push({ id: vid, art: 'Wechsel', pid: p.id, datum: x.datum, d: { aenderungen: aend.map(function (a) { return [a.feld, a.alt, a.neu]; }), alt: alt, neu: neu }, done: {}, verlauf: [[HEUTE, 'Wechsel gemeldet: ' + aend.map(function (a) { return a.feld + ' ' + a.alt + ' → ' + a.neu; }).join(', '), 'Personal']] });
        ui.x = leerX(); ui.xVersuch = false; speichern(); geheZu('#/vorgang/' + vid);
        toast('Wechsel von ' + p.vorname + ' ' + p.nachname + ' gemeldet.');
      } });
    },
    /* Geräte */
    gNeuAuf: function () { ui.gNeu = leerG(); zeichne(); var f = $('f-gNeu-modell'); if (f) f.focus(); },
    gNeuZu: function () { ui.gNeu = null; zeichne(); },
    gNeuSpeichern: function () {
      var n = ui.gNeu, sn = n.sn.trim();
      if (!n.modell.trim() || !sn || d.geraete.some(function (g) { return g.sn.toLowerCase() === sn.toLowerCase(); })) { n.versuch = true; zeichne(); zumFehler(); return; }
      var g = { id: 'g' + (d.naechste.g++), art: n.art, modell: n.modell.trim(), sn: sn.toUpperCase(), pid: n.pid, status: n.pid ? 'Ausgegeben' : 'Frei' };
      d.geraete.unshift(g); ui.gNeu = null; ui.gFilter = 'Alle'; ui.gSuche = ''; speichern(); zeichne();
      toast(g.art + ' ' + g.modell + ' (' + g.sn + ') eingetragen' + (g.pid ? ' und an ' + L.name(d, g.pid) + ' ausgegeben.' : '. Es liegt jetzt im Lager.'));
    },
    gWeiter: function (el) {
      var g = d.geraete.filter(function (q) { return q.id === el.dataset.id; })[0]; if (!g) return;
      var w = G_WEITER[g.status]; if (!w) return;
      var wer = g.pid ? L.name(d, g.pid) : '';
      g.status = w[0]; if (w[0] === 'Frei') g.pid = 0;
      speichern(); zeichne();
      toast(g.modell + ': ' + (w[0] === 'Frei' ? 'Rückgabe bestätigt, liegt wieder im Lager.' : w[0] === 'Rückgabe offen' ? 'Rückgabe bei ' + wer + ' angefordert.' : 'jetzt „' + w[0] + '“.'));
    },
    gAusgeben: function (el) {
      var g = d.geraete.filter(function (q) { return q.id === el.dataset.id; })[0]; if (!g) return;
      var opt = personOptionen(function (p) { return L.status(d, p).k !== 'weg'; });
      frage({ titel: 'Gerät ausgeben', text: g.art + ' ' + g.modell + ' (' + g.sn + ') geht an:', okLabel: 'Ausgeben',
        inhalt: '<div class="feld"><label for="modal-person">Person</label><select id="modal-person"><option value="0">Bitte wählen</option>' + opt.map(function (o) { return '<option value="' + o.w + '">' + esc(o.t) + '</option>'; }).join('') + '</select><p class="fehler" id="modal-fehler" hidden>' + icon('warn') + 'Bitte wähl eine Person.</p></div>',
        ok: function () {
          var pid = Number($('modal-person').value);
          if (!pid) { $('modal-fehler').hidden = false; $('modal-person').setAttribute('aria-invalid', 'true'); $('modal-person').focus(); return false; }
          g.pid = pid; g.status = 'Ausgegeben'; speichern(); zeichne(); toast(g.art + ' ' + g.modell + ' an ' + L.name(d, pid) + ' ausgegeben.');
        } });
    },
    /* Checklisten */
    clSchalter: function (el) {
      var t = d.vorlagen[ui.clTab][Number(el.dataset.nr)]; t.aktiv = !t.aktiv; speichern(); zeichne();
      toast('„' + t.text + '“ ist ' + (t.aktiv ? 'wieder Teil aller Zeitpläne.' : 'aus allen Zeitplänen entfernt.'), t.aktiv ? 'ok' : 'info');
    },
    clTage: function (el) {
      var t = d.vorlagen[ui.clTab][Number(el.dataset.nr)]; if (t.tage === 'probezeit') return;
      t.tage += Number(el.dataset.um); speichern(); zeichne();
    },
    clStandard: function () {
      frage({ titel: 'Standard wiederherstellen?', text: 'Alle drei Checklisten gehen zurück auf den Anfang. Deine Vorgänge und abgehakten Schritte bleiben erhalten.', okLabel: 'Wiederherstellen', ok: function () { d.vorlagen = KP.vorlagenStandard(); speichern(); zeichne(); toast('Die Checklisten sind wieder auf dem Standard.'); } });
    },
    /* Rahmen */
    thema: function () {
      var neu = document.documentElement.getAttribute('data-theme') === 'dunkel' ? 'hell' : 'dunkel';
      document.documentElement.setAttribute('data-theme', neu);
      try { window.localStorage.setItem(THEMA, neu); } catch (err) { /* egal */ }
      zeichneThema();
    },
    menue: function () { menue(!document.body.classList.contains('menue-offen')); },
    menueZu: function () { menue(false); },
    zuruecksetzen: function () {
      frage({ titel: 'Beispieldaten zurücksetzen?', text: 'Alles, was du im Prototyp angeklickt und angelegt hast, wird gelöscht. Danach ist wieder der Anfangsstand da.', okLabel: 'Zurücksetzen', gefahr: true, ok: function () {
        d = KP.beispieldaten(); ui = neuUi(); speichern(); menue(false); geheZu('#/uebersicht'); toast('Die Beispieldaten sind wieder auf dem Anfangsstand.');
      } });
    },
    modalZu: function () { modalZu(); },
    modalOk: function () { var m = ui.modal; if (!m) return; if (m.ok() === false) return; ui.modal = null; zeichneModal(); },
    toastZu: function () { $('toast').innerHTML = ''; }
  };
  function menue(auf) {
    document.body.classList.toggle('menue-offen', auf);
    document.querySelector('.schleier').hidden = !auf;
    document.querySelector('[data-akt="menue"]').setAttribute('aria-expanded', String(auf));
  }

  /* ---------- Ereignisse ---------- */
  document.addEventListener('click', function (ev) {
    var el = ev.target.closest('[data-akt]');
    if (el && AKT[el.dataset.akt]) { AKT[el.dataset.akt](el, ev); return; }
    if (!ev.target.closest('.suche')) $('suchtreffer').hidden = true;
  });
  document.addEventListener('input', function (ev) {
    var el = ev.target;
    if (el.id === 'suchfeld') { zeichneSuche(); return; }
    var pfad = el.dataset && el.dataset.feld; if (!pfad) return;
    var w = el.dataset.typ === 'zahl' ? Number(el.value) : el.value;
    setze(ui, pfad, w); nachSetzen(pfad, w); zeichne();
  });
  document.addEventListener('submit', function (ev) {
    var f = ev.target.dataset.form; if (!f) return;
    ev.preventDefault();
    ({ e: AKT.eWeiter, a: AKT.aWeiter, x: AKT.xMelden, g: AKT.gNeuSpeichern })[f]();
  });
  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape') {
      if (ui.modal) { modalZu(); return; }
      if (!$('suchtreffer').hidden) { sucheZu(); return; }
      if (document.body.classList.contains('menue-offen')) menue(false);
    }
    if (ui.modal && ev.key === 'Tab') {
      var f = $('modal').querySelectorAll('button, select, input'), erst = f[0], letzt = f[f.length - 1];
      if (ev.shiftKey && document.activeElement === erst) { ev.preventDefault(); letzt.focus(); }
      else if (!ev.shiftKey && document.activeElement === letzt) { ev.preventDefault(); erst.focus(); }
    }
    if (ui.modal && ev.key === 'Enter' && ev.target.tagName === 'SELECT') { ev.preventDefault(); AKT.modalOk(); }
    if (ev.target.id === 'suchfeld') {
      var links = $('suchtreffer').querySelectorAll('a');
      if (ev.key === 'Enter' && links[0]) { ev.preventDefault(); links[0].click(); }
      if (ev.key === 'ArrowDown' && links[0]) { ev.preventDefault(); links[0].focus(); }
    } else if (ev.target.closest && ev.target.closest('#suchtreffer') && (ev.key === 'ArrowDown' || ev.key === 'ArrowUp')) {
      ev.preventDefault();
      var nachbar = ev.key === 'ArrowDown' ? ev.target.nextElementSibling : ev.target.previousElementSibling;
      (nachbar || $('suchfeld')).focus();
    }
  });
  $('suchfeld').addEventListener('focus', zeichneSuche);

  /* ---------- Routing ---------- */
  function seitenwechsel() {
    var h = location.hash.replace(/^#\/?/, ''), teile = h.split('?'), pfad = teile[0].split('/').filter(Boolean);
    route = { seite: SEITEN[pfad[0]] ? pfad[0] : 'uebersicht', id: pfad[1] || '', q: new URLSearchParams(teile[1] || '') };
    var q = route.q, pid = Number(q.get('person'));
    ui.gehalten = {}; ui.mehrMeine = false; ui.zuw = '';
    if (route.seite === 'vorgaenge' && q.get('filter')) { ui.vFilter = q.get('filter'); ui.vSuche = ''; }
    if (route.seite === 'vorgang') { ui.vTab = 'zeitplan'; ui.vWer = 'Alle'; }
    if (route.seite === 'geraete' && q.get('suche')) { ui.gSuche = q.get('suche'); ui.gFilter = 'Alle'; }
    if (route.seite === 'austritt' && pid && L.person(d, pid)) { ui.a = leerA(); ui.aVersuch = {}; ui.a.pid = pid; nachSetzen('a.pid', pid); }
    if (route.seite === 'wechsel' && pid && L.person(d, pid)) { ui.x = leerX(); ui.xVersuch = false; ui.x.pid = pid; nachSetzen('x.pid', pid); }
    document.title = (route.seite === 'vorgang' ? vorgangName() + ' · ' : route.seite === 'person' ? (L.name(d, route.id) || 'Person') + ' · ' : '') + (TITEL[route.seite] || 'Übersicht') + ' · Kontor Personal';
    sucheZu(); menue(false);
    zeichne(true);
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', function () { seitenwechsel(); $('ansicht').focus({ preventScroll: true }); });

  zeichneThema();
  seitenwechsel();
})();
