/* Regeln für Beschäftigungsarten, Arbeitszeit, Urlaub und Prüfziffern. Nur reine Funktionen, keine Oberfläche, kein Speicher.
   Die Quellen zu jeder Regel stehen in docs/RECHERCHE.md. Das ist keine Rechtsberatung, die Personalabteilung prüft die Ergebnisse. */
(function () {
  'use strict';
  var KP = window.KP = window.KP || {}, L = KP.logik;

  /* ---------- Rechengrößen je Jahr (Stand 02.12.2026) ---------- */
  var GROESSEN = {
    2026: { mindestlohn: 13.90, minijob: 603, azubi: [724, 854, 977, 1014] },
    2027: { mindestlohn: 14.60, minijob: 633, azubi: [764, 902, 1031, 1070] }
  };
  function groessen(jahr) { return GROESSEN[jahr] || GROESSEN[jahr < 2026 ? 2026 : 2027]; }

  /* ---------- Beschäftigungsarten ---------- */
  /* „typ“ ist der Kontor-Typ. Davon hängen Lizenzen, Gruppen und die Schritte im Zeitplan ab. */
  var ARTEN = [
    { k: 'vollzeit', name: 'Vollzeit', typ: 'Mitarbeiter', text: 'Fest angestellt mit voller Stundenzahl', probe: 6 },
    { k: 'teilzeit', name: 'Teilzeit', typ: 'Mitarbeiter', text: 'Fest angestellt mit weniger Stunden', probe: 6 },
    { k: 'werkstudent', name: 'Werkstudent/in', typ: 'Werkstudent', text: 'Studium, in der Vorlesungszeit höchstens 20 Std.', probe: 3 },
    { k: 'azubi', name: 'Auszubildende/r', typ: 'Mitarbeiter', text: 'Ausbildung mit Berufsschule', probe: 4 },
    { k: 'praktikum', name: 'Praktikum', typ: 'Mitarbeiter', text: 'Pflichtpraktikum oder freiwillig', probe: 0 },
    { k: 'schuelerpraktikum', name: 'Schülerpraktikum', typ: 'Mitarbeiter', text: 'Betriebspraktikum während der Schulzeit', probe: 0 },
    { k: 'minijob', name: 'Minijob', typ: 'Mitarbeiter', text: 'Geringfügig, mit fester Verdienstgrenze', probe: 3 },
    { k: 'freelancer', name: 'Freelancer/in', typ: 'Freelancer', text: 'Externe Person mit eigenem Vertrag', probe: 0 },
    { k: 'eor', name: 'EOR / Ausland', typ: 'EOR', text: 'Angestellt über einen Dienstleister im Ausland', probe: 0 }
  ];
  function art(k) { return ARTEN.filter(function (a) { return a.k === k; })[0] || null; }
  function artName(k) { var a = art(k); return a ? a.name : ''; }
  function kontorTyp(k) { var a = art(k); return a ? a.typ : ''; }
  /* Die Art einer Person. Ältere Datensätze kennen nur den Kontor-Typ, daraus leiten wir die Art ab. */
  function artVon(p, vollzeit) {
    if (!p) return '';
    if (p.art && art(p.art)) return p.art;
    if (p.typ === 'Werkstudent') return 'werkstudent';
    if (p.typ === 'Freelancer') return 'freelancer';
    if (p.typ === 'EOR') return 'eor';
    if (p.typ === 'Mitarbeiter') return Number(p.stunden) > 0 && Number(p.stunden) < (vollzeit || 40) ? 'teilzeit' : 'vollzeit';
    return '';
  }
  /* Hat die Person einen Arbeitsvertrag bei uns, mit Urlaub und Lohnabrechnung? */
  function angestellt(k) { return ['vollzeit', 'teilzeit', 'werkstudent', 'azubi', 'praktikum', 'minijob'].indexOf(k) >= 0; }
  function probezeitWahl(k) {
    if (k === 'azubi') return [1, 2, 3, 4];
    if (k === 'freelancer' || k === 'eor' || k === 'schuelerpraktikum') return [0];
    return [0, 3, 6];
  }
  function probezeitOk(k, monate) {
    monate = Number(monate);
    if (k === 'azubi') return monate >= 1 && monate <= 4 && monate === Math.round(monate);
    return monate >= 0 && monate <= 6 && monate === Math.round(monate);
  }

  /* ---------- Alter und Jugendarbeitsschutz ---------- */
  function alter(geburt, stichtag) {
    if (!L.gueltig(geburt) || !L.gueltig(stichtag) || geburt > stichtag) return null;
    var g = geburt.split('-').map(Number), s = stichtag.split('-').map(Number);
    return s[0] - g[0] - (s[1] < g[1] || (s[1] === g[1] && s[2] < g[2]) ? 1 : 0);
  }
  function unter18(geburt, stichtag) { var a = alter(geburt, stichtag); return a !== null && a < 18; }
  function achtzehnAm(geburt) { return L.gueltig(geburt) ? L.plusMonate(geburt, 216) : ''; }
  /* Was für unter 18-Jährige gilt. Urlaub in Werktagen richtet sich nach dem Alter am 1. Januar. */
  function jugend(geburt, eintritt) {
    if (!unter18(geburt, eintritt)) return null;
    var jahr = Number(eintritt.slice(0, 4)), a = alter(geburt, jahr + '-01-01');
    var nach = L.plusMonate(eintritt, 12);
    return { alter: alter(geburt, eintritt), stundenTag: 8, stundenTagMax: 8.5, stundenWoche: 40, tageWoche: 5, fruehestens: '06:00', spaetestens: '20:00',
      urlaubWerktage: a < 16 ? 30 : (a < 17 ? 27 : 25), volljaehrigAm: achtzehnAm(geburt),
      nachuntersuchung: unter18(geburt, nach) ? nach : '' };
  }

  /* ---------- Wochenstunden ---------- */
  function stundenVorschlaege(k, vollzeit) {
    vollzeit = vollzeit || 40;
    if (k === 'teilzeit') return [20, 25, 30, 32, 35].filter(function (h) { return h < vollzeit; });
    if (k === 'werkstudent') return [10, 15, 20];
    if (k === 'minijob') return [5, 8, 10];
    if (k === 'schuelerpraktikum') return [20, 30, 35];
    if (k === 'praktikum') return [20, vollzeit];
    if (k === 'freelancer' || k === 'eor') return [20, vollzeit];
    return [vollzeit];
  }
  function standardStunden(k, vollzeit) {
    vollzeit = vollzeit || 40;
    return { teilzeit: 30, werkstudent: 15, minijob: 10, schuelerpraktikum: 35 }[k] || vollzeit;
  }
  function prozent(stunden, vollzeit) { return stunden > 0 && vollzeit > 0 ? Math.round(stunden / vollzeit * 100) : 0; }
  function zahlText(n) { return String(Math.round(n * 100) / 100).replace('.', ','); }
  /* Höchste Wochenstunden im Minijob, wenn nur der Mindestlohn gezahlt wird. Ein Monat hat im Schnitt 13 durch 3 Wochen. */
  function minijobMaxStunden(jahr) { var g = groessen(jahr); return Math.floor(g.minijob / g.mindestlohn / (13 / 3) * 10) / 10; }
  /* Prüft die Wochenstunden. o: { vollzeit, unter18, jahr } */
  function stundenPruefung(k, stunden, o) {
    o = o || {}; stunden = Number(stunden);
    var voll = o.vollzeit || 40, f = function (grund, text) { return { ok: false, grund: grund, text: text }; };
    if (!(stunden >= 1)) return f('leer', 'Bitte trage die Wochenstunden ein, mindestens 1.');
    if (stunden * 2 !== Math.round(stunden * 2)) return f('halbe', 'Bitte trage volle oder halbe Stunden ein, zum Beispiel 38,5.');
    if (stunden > 48) return f('zuviel', 'Mehr als 48 Std. pro Woche gehen nicht. Bitte trage höchstens 48 ein.');
    if (k === 'schuelerpraktikum' && stunden > 35) return f('schueler', 'Im Schülerpraktikum sind höchstens 35 Std. pro Woche erlaubt, 7 am Tag.');
    if (o.kind && k !== 'schuelerpraktikum' && stunden > 10) return f('kind', 'Unter 15 Jahren sind außerhalb des Schülerpraktikums nur leichte Tätigkeiten bis 2 Std. am Tag erlaubt. Bitte trage höchstens 10 Std. ein oder wähle Schülerpraktikum.');
    if (o.unter18 && stunden > 40) return f('jugend', 'Unter 18 Jahren sind höchstens 40 Std. pro Woche erlaubt.');
    if (k === 'werkstudent' && stunden > 20) return f('student', 'Werkstudenten arbeiten in der Vorlesungszeit höchstens 20 Std. pro Woche. Bitte trage 20 oder weniger ein.');
    if (k === 'teilzeit' && stunden >= voll) return f('teilzeit', 'Teilzeit liegt unter ' + zahlText(voll) + ' Std. Bei ' + zahlText(voll) + ' Std. wähle bitte Vollzeit.');
    if (k === 'vollzeit' && stunden < voll) return f('vollzeit', 'Vollzeit sind bei uns ' + zahlText(voll) + ' Std. Bei weniger wähle bitte Teilzeit.');
    if (k === 'minijob' && stunden > minijobMaxStunden(o.jahr || 2026)) return f('minijob', 'Schon mit dem Mindestlohn läge der Verdienst über der Grenze von ' + groessen(o.jahr || 2026).minijob + ' Euro im Monat. Bitte trage höchstens ' + zahlText(minijobMaxStunden(o.jahr || 2026)) + ' Std. ein.');
    return { ok: true, grund: '', text: '' };
  }
  function stundenHinweis(k, stunden, o) {
    o = o || {};
    var voll = o.vollzeit || 40, jahr = o.jahr || 2026, g = groessen(jahr);
    if (k === 'werkstudent') return 'In der Vorlesungszeit höchstens 20 Std. pro Woche. In den Semesterferien sind vorübergehend mehr möglich, das trägst du dann im Arbeitsplan ein.';
    if (k === 'teilzeit' && stunden > 0) return 'Das sind ' + prozent(stunden, voll) + ' % von ' + zahlText(voll) + ' Std. Vollzeit.';
    if (k === 'minijob') return 'Grenze ' + jahr + ': ' + g.minijob + ' Euro im Monat. Mit dem Mindestlohn von ' + zahlText(g.mindestlohn).replace(/,(\d)$/, ',$10') + ' Euro sind das höchstens ' + zahlText(minijobMaxStunden(jahr)) + ' Std. pro Woche.';
    if (k === 'azubi') return 'Die Stunden stehen im Ausbildungsvertrag. Die Zeit in der Berufsschule zählt als Arbeitszeit.';
    if (k === 'schuelerpraktikum') return 'Höchstens 35 Std. pro Woche und 7 am Tag, an höchstens 5 Tagen. So steht es im Jugendarbeitsschutzgesetz.';
    if (k === 'vollzeit') return 'Vollzeit sind bei uns ' + zahlText(voll) + ' Std. pro Woche.';
    return 'Zwischen 1 und 48 Std. pro Woche.';
  }

  /* ---------- Verteilung auf Arbeitstage ---------- */
  var WOCHENTAGE = [{ k: 1, kurz: 'Mo', name: 'Montag' }, { k: 2, kurz: 'Di', name: 'Dienstag' }, { k: 3, kurz: 'Mi', name: 'Mittwoch' }, { k: 4, kurz: 'Do', name: 'Donnerstag' }, { k: 5, kurz: 'Fr', name: 'Freitag' }, { k: 6, kurz: 'Sa', name: 'Samstag' }];
  function tageText(tage) { return WOCHENTAGE.filter(function (t) { return (tage || []).indexOf(t.k) >= 0; }).map(function (t) { return t.kurz; }).join(', '); }
  /* Übliche Tage als Vorschlag: 5 Tage sind Montag bis Freitag, 3 Tage Montag bis Mittwoch. */
  function tageVorschlag(zahl) { return [1, 2, 3, 4, 5, 6].slice(0, Math.max(0, Math.min(6, Number(zahl) || 0))); }
  /* Prüft Arbeitstage und Stunden je Tag. o: { stunden, tageZahl, verteilung: 'fest' | 'frei', tage: [1..6], jeTag: { 1: 8, ... }, unter18 } */
  function verteilungPruefung(o) {
    var n = Number(o.tageZahl), st = Number(o.stunden), f = function (grund, feld, text) { return { ok: false, grund: grund, feld: feld, text: text }; };
    if (!(n >= 1 && n <= 6 && n === Math.round(n))) return f('tage', 'tageZahl', 'Bitte wähle 1 bis 6 Arbeitstage pro Woche.');
    if (o.unter18 && n > 5) return f('jugendTage', 'tageZahl', 'Unter 18 Jahren sind höchstens 5 Arbeitstage pro Woche erlaubt.');
    var grenze = o.tagMax || (o.unter18 ? 8.5 : 10);
    if (st > 0 && st / n > grenze) return f('tagZuLang', 'tageZahl', 'Das wären im Schnitt ' + zahlText(st / n) + ' Std. am Tag. Erlaubt sind höchstens ' + zahlText(grenze) + '. Bitte wähle mehr Tage oder weniger Stunden.');
    if (o.verteilung === 'fest') {
      var tage = (o.tage || []).filter(function (t, i, a) { return t >= 1 && t <= 6 && a.indexOf(t) === i; });
      if (tage.length !== n) return f('tageWahl', 'tage', tage.length < n ? 'Bitte wähle ' + n + (n === 1 ? ' Tag' : ' Tage') + ' aus. Bisher ' + (tage.length === 1 ? 'ist es einer' : 'sind es ' + tage.length) + '.' : 'Es sind ' + tage.length + ' Tage gewählt, vereinbart sind ' + n + '. Bitte wähle einen ab.');
      if (o.jeTag && tage.some(function (t) { return o.jeTag[t] !== undefined && o.jeTag[t] !== '' && o.jeTag[t] !== null; })) {
        var summe = 0, zuLang = 0, leer = 0;
        tage.forEach(function (t) { var h = Number(o.jeTag[t]); if (!(h > 0)) leer++; else { summe += h; if (h > grenze) zuLang = h; } });
        if (leer) return f('jeTagLeer', 'jeTag', 'Bitte trage für jeden gewählten Tag die Stunden ein oder lass alle Felder leer.');
        if (zuLang) return f('jeTagZuLang', 'jeTag', zahlText(zuLang) + ' Std. an einem Tag sind zu viel. Erlaubt sind höchstens ' + zahlText(grenze) + '.');
        if (Math.abs(summe - st) > 0.001) return f('jeTagSumme', 'jeTag', 'Die Tage ergeben zusammen ' + zahlText(summe) + ' Std. Vereinbart sind ' + zahlText(st) + ' Std. pro Woche.');
      }
    }
    return { ok: true, grund: '', feld: '', text: '', achtStunden: st > 0 && st / n > 8 };
  }
  function verteilungText(o) {
    if (!o || !o.tageZahl) return '';
    var n = Number(o.tageZahl), t = n + (n === 1 ? ' Tag' : ' Tage') + ' pro Woche';
    if (o.verteilung === 'fest' && (o.tage || []).length) t += ', ' + tageText(o.tage);
    else if (o.verteilung === 'frei') t += ', frei verteilt';
    return t;
  }

  /* ---------- Urlaub ---------- */
  /* Gesetzlicher Mindesturlaub in Arbeitstagen: 24 Werktage bei 6 Tagen, also 4 je Arbeitstag pro Woche. */
  function urlaubGesetz(tageZahl) { return 4 * Number(tageZahl); }
  /* Vertraglicher Jahresurlaub, umgerechnet von der 5-Tage-Woche auf die Arbeitstage der Person. Nie unter dem gesetzlichen Minimum. */
  function urlaubJahr(vertrag5, tageZahl) { return Math.max(Number(vertrag5) * Number(tageZahl) / 5, urlaubGesetz(tageZahl)); }
  /* Bruchteile ab einem halben Tag werden aufgerundet, kleinere bleiben stehen (§ 5 Abs. 2 BUrlG). */
  function rundeUrlaub(x) { var g = Math.floor(x + 1e-9), rest = x - g; return rest >= 0.5 - 1e-9 ? g + 1 : Math.round(x * 100) / 100; }
  /* Volle Beschäftigungsmonate zwischen zwei Tagen, beide eingeschlossen. Der 15.07. bis 31.12. sind fünf volle Monate. */
  function volleMonate(von, bis) {
    var n = 0;
    if (!L.gueltig(von) || !L.gueltig(bis)) return 0;
    while (n < 600 && L.plusTage(L.plusMonate(von, n + 1), -1) <= bis) n++;
    return n;
  }
  /* Urlaubsanspruch in einem Kalenderjahr.
     o: { jahr, eintritt, austritt, vertrag5 (Tage bei 5-Tage-Woche), tageZahl, geburt, schwerbehindert, vorher (schon beim alten Arbeitgeber genommen) } */
  function urlaubImJahr(o) {
    var jahr = Number(o.jahr), a = jahr + '-01-01', z = jahr + '-12-31', tage = Number(o.tageZahl) || 5;
    var leer = { tage: 0, gesetzlich: 0, vertraglich: 0, zusatz: 0, monate: 0, regel: 'keine', voll: false, jahresurlaub: 0, minimum: 0 };
    if (!L.gueltig(o.eintritt) || o.eintritt > z || (o.austritt && L.gueltig(o.austritt) && o.austritt < a)) return leer;
    var von = o.eintritt > a ? o.eintritt : a, endet = !!(o.austritt && L.gueltig(o.austritt) && o.austritt <= z), bis = endet ? o.austritt : z;
    if (von > bis) return leer;
    var M = Math.min(12, volleMonate(von, bis));
    var jung = o.geburt && unter18(o.geburt, a) ? alter(o.geburt, a) : null;
    var G = jung === null ? urlaubGesetz(tage) : (jung < 16 ? 30 : (jung < 17 ? 27 : 25)) * tage / 6;
    var J = Math.max(Number(o.vertrag5 || 0) * tage / 5, G);
    var wartezeit = L.plusTage(L.plusMonate(o.eintritt, 6), -1) <= bis && L.plusTage(L.plusMonate(o.eintritt, 6), -1) < z;
    var regel, gesetz;
    if (M >= 12) { regel = 'ganzesJahr'; gesetz = G; }
    else if (o.eintritt >= jahr + '-07-01' && !endet) { regel = 'eintrittZweiteHaelfte'; gesetz = rundeUrlaub(G * M / 12); }
    else if (endet && !(L.plusTage(L.plusMonate(o.eintritt, 6), -1) <= bis)) { regel = 'austrittVorWartezeit'; gesetz = rundeUrlaub(G * M / 12); }
    else if (endet && o.austritt <= jahr + '-06-30') { regel = 'austrittErsteHaelfte'; gesetz = rundeUrlaub(G * M / 12); }
    else if (endet) { regel = 'austrittZweiteHaelfte'; gesetz = G; }
    else { regel = wartezeit ? 'eintrittErsteHaelfte' : 'eintrittZweiteHaelfte'; gesetz = wartezeit ? G : rundeUrlaub(G * M / 12); }
    var vertrag = M >= 12 ? J : rundeUrlaub(J * M / 12);
    var zusatz = o.schwerbehindert ? (M >= 12 ? tage : rundeUrlaub(tage * M / 12)) : 0;
    var summe = Math.max(vertrag, gesetz) + zusatz - (Number(o.vorher) || 0);
    return { tage: Math.max(0, Math.round(summe * 100) / 100), gesetzlich: gesetz, vertraglich: vertrag, zusatz: zusatz, monate: M, regel: regel, voll: M >= 12, jahresurlaub: J, minimum: G, greiftMinimum: gesetz > vertrag };
  }
  var URLAUB_REGEL = {
    ganzesJahr: 'Das ganze Jahr beschäftigt: voller Jahresurlaub.',
    eintrittErsteHaelfte: 'Eintritt in der ersten Jahreshälfte: Der vertragliche Urlaub zählt anteilig. Nach sechs Monaten gilt mindestens der volle gesetzliche Urlaub.',
    eintrittZweiteHaelfte: 'Eintritt in der zweiten Jahreshälfte: ein Zwölftel je vollem Monat.',
    austrittVorWartezeit: 'Austritt vor Ablauf von sechs Monaten: ein Zwölftel je vollem Monat.',
    austrittErsteHaelfte: 'Austritt in der ersten Jahreshälfte: ein Zwölftel je vollem Monat.',
    austrittZweiteHaelfte: 'Austritt in der zweiten Jahreshälfte: Der vertragliche Urlaub zählt anteilig, mindestens gilt der volle gesetzliche Urlaub.',
    keine: 'In diesem Jahr nicht beschäftigt.'
  };
  function urlaubText(n) { return zahlText(n) + (n === 1 ? ' Tag' : ' Tage'); }

  /* ---------- Ausbildung und Praktikum ---------- */
  /* Mindestvergütung in Euro im Monat, nach dem Jahr des Ausbildungsbeginns und dem Ausbildungsjahr (1 bis 4). */
  function mindestverguetung(beginnJahr, ausbildungsjahr) { var g = groessen(Number(beginnJahr)).azubi; return g[Math.max(1, Math.min(4, Number(ausbildungsjahr) || 1)) - 1]; }
  function ausbildungsEnde(beginn, monate) { return L.gueltig(beginn) && monate > 0 ? L.plusTage(L.plusMonate(beginn, Number(monate)), -1) : ''; }
  /* Gilt im Praktikum der Mindestlohn? Pflichtpraktika sind ausgenommen, freiwillige nur bis zu drei Monaten. */
  function praktikumMindestlohn(artP, beginn, ende) {
    if (artP === 'pflicht') return { gilt: false, text: 'Für ein Pflichtpraktikum laut Studien- oder Schulordnung gilt der Mindestlohn nicht. Leg den Nachweis der Hochschule oder Schule ab.' };
    if (!L.gueltig(beginn) || !L.gueltig(ende)) return { gilt: null, text: 'Ein freiwilliges Praktikum ist nur bis zu drei Monaten vom Mindestlohn ausgenommen. Trag das Ende ein, dann rechnet Kontor nach.' };
    var lang = ende >= L.plusMonate(beginn, 3);
    return { gilt: lang, text: lang ? 'Das Praktikum dauert länger als drei Monate. Dann gilt der Mindestlohn vom ersten Tag an.' : 'Ein freiwilliges Praktikum bis zu drei Monaten ist vom Mindestlohn ausgenommen, wenn es der Orientierung dient oder das Studium begleitet.' };
  }

  /* ---------- Prüfziffern ---------- */
  function nurZeichen(s) { return String(s === null || s === undefined ? '' : s).replace(/[\s.\-\/]/g, '').toUpperCase(); }
  /* Steuerliche Identifikationsnummer: 11 Ziffern, eine Ziffer doppelt oder dreifach, Prüfziffer nach dem Verfahren der Finanzverwaltung.
     Nummern mit führender 0 sind amtliche Testnummern. Der Prototyp lässt sie zu und sagt es dazu. */
  function steuerId(s, o) {
    var z = nurZeichen(s), f = function (grund, text) { return { ok: false, grund: grund, text: text, wert: z }; };
    if (!z) return f('leer', 'Bitte trage die Steuer-ID ein. Sie hat 11 Ziffern und steht auf dem Schreiben vom Finanzamt oder auf der Lohnabrechnung.');
    if (!/^\d+$/.test(z)) return f('zeichen', 'Die Steuer-ID besteht nur aus Ziffern.');
    if (z.length !== 11) return f('laenge', 'Die Steuer-ID hat 11 Ziffern. Hier sind es ' + z.length + '.');
    var test = z.charAt(0) === '0';
    if (test && o && o.testErlaubt === false) return f('test', 'Das ist eine Testnummer der Finanzverwaltung. Echte Steuer-IDs beginnen nicht mit 0.');
    var n = {}, i, mehrfach = [];
    for (i = 0; i < 10; i++) n[z.charAt(i)] = (n[z.charAt(i)] || 0) + 1;
    Object.keys(n).forEach(function (k) { if (n[k] > 1) mehrfach.push(n[k]); });
    if (mehrfach.length !== 1 || mehrfach[0] > 3 || /(\d)\1\1/.test(z.slice(0, 10))) return f('aufbau', 'So ist keine Steuer-ID aufgebaut. Bitte prüfe die Ziffern noch einmal.');
    var produkt = 10, summe;
    for (i = 0; i < 10; i++) { summe = (Number(z.charAt(i)) + produkt) % 10; if (summe === 0) summe = 10; produkt = (2 * summe) % 11; }
    var pz = 11 - produkt; if (pz === 10) pz = 0;
    if (pz !== Number(z.charAt(10))) return f('pruefziffer', 'Die letzte Ziffer passt nicht zu den anderen. Meist ist das ein Zahlendreher. Bitte prüfe die Nummer.');
    return { ok: true, grund: '', text: '', wert: z, test: test, schoen: z.replace(/^(\d{2})(\d{3})(\d{3})(\d{3})$/, '$1 $2 $3 $4') };
  }
  var SV_BEREICHE = ['02', '03', '04', '08', '09', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '23', '24', '25', '26', '28', '29', '38', '39', '40', '42', '43', '44', '48', '49', '50', '51', '52', '53', '54', '55', '56', '57', '58', '59', '60', '61', '63', '64', '65', '66', '68', '69', '80', '81', '82', '89'];
  /* Sozialversicherungsnummer: Bereich, Geburtsdatum, Anfangsbuchstabe des Geburtsnamens, Seriennummer, Prüfziffer. */
  function svNummer(s) {
    var z = nurZeichen(s), f = function (grund, text) { return { ok: false, grund: grund, text: text, wert: z }; };
    if (!z) return f('leer', 'Bitte trage die Sozialversicherungsnummer ein oder wähle „Ich habe noch keine Nummer“.');
    if (z.length !== 12) return f('laenge', 'Die Nummer hat 12 Zeichen, zum Beispiel 65 010100 T 008. Hier sind es ' + z.length + '.');
    if (!/^\d{8}[A-Z]\d{3}$/.test(z)) return f('aufbau', 'Die Nummer besteht aus 8 Ziffern, einem Buchstaben und 3 Ziffern, zum Beispiel 65 010100 T 008.');
    if (SV_BEREICHE.indexOf(z.slice(0, 2)) < 0) return f('bereich', 'Die ersten beiden Ziffern gibt es so nicht. Bitte prüfe den Anfang der Nummer.');
    var tag = Number(z.slice(2, 4)), monat = Number(z.slice(4, 6));
    if (monat < 1 || monat > 12 || tag < 1) return f('datum', 'In der Nummer steckt das Geburtsdatum. Der Monat oder der Tag passt nicht. Bitte prüfe die Ziffern 3 bis 8.');
    var buchstabe = ('0' + (z.charCodeAt(8) - 64)).slice(-2), ziffern = z.slice(0, 8) + buchstabe + z.slice(9, 11), faktor = [2, 1, 2, 5, 7, 1, 2, 1, 2, 1, 2, 1], summe = 0, i, pr;
    for (i = 0; i < 12; i++) { pr = Number(ziffern.charAt(i)) * faktor[i]; summe += Math.floor(pr / 10) + pr % 10; }
    if (summe % 10 !== Number(z.charAt(11))) return f('pruefziffer', 'Die letzte Ziffer passt nicht zu den anderen. Meist ist das ein Zahlendreher. Bitte prüfe die Nummer.');
    return { ok: true, grund: '', text: '', wert: z, geburt: z.slice(2, 8), buchstabe: z.charAt(8), weiblichOderDivers: Number(z.slice(9, 11)) >= 50, schoen: z.slice(0, 2) + ' ' + z.slice(2, 8) + ' ' + z.charAt(8) + ' ' + z.slice(9) };
  }
  /* Passt die Nummer zum Geburtsdatum und zum Geburtsnamen im Formular? Nur ein Hinweis, kein Fehler. */
  function svPasst(nummer, geburt, geburtsname) {
    var r = svNummer(nummer), aus = [];
    if (!r.ok) return aus;
    if (L.gueltig(geburt) && Number(r.geburt.slice(0, 2)) <= 31 && r.geburt !== geburt.slice(8, 10) + geburt.slice(5, 7) + geburt.slice(2, 4)) aus.push('geburt');
    var b = String(geburtsname || '').trim().toUpperCase().replace(/^Ä/, 'A').replace(/^Ö/, 'O').replace(/^Ü/, 'U').charAt(0);
    if (b && /[A-Z]/.test(b) && b !== r.buchstabe) aus.push('name');
    return aus;
  }
  var IBAN_LAENGE = { DE: 22, AT: 20, CH: 21, FR: 27, IT: 27, ES: 24, NL: 18, BE: 16, LU: 20, CY: 28, GE: 22, FI: 18, PL: 28, GB: 22 };
  function ibanRest(z) {
    var um = z.slice(4) + z.slice(0, 4), rest = 0, i, c, n;
    for (i = 0; i < um.length; i++) {
      c = um.charCodeAt(i); n = c >= 65 ? String(c - 55) : um.charAt(i);
      rest = Number(String(rest) + n) % 97;
    }
    return rest;
  }
  function iban(s) {
    var z = nurZeichen(s), f = function (grund, text) { return { ok: false, grund: grund, text: text, wert: z }; };
    if (!z) return f('leer', 'Bitte trage die IBAN ein. Sie steht auf der Bankkarte und in der Banking-App.');
    if (!/^[A-Z]{2}/.test(z)) return f('land', 'Eine IBAN beginnt mit zwei Buchstaben für das Land, in Deutschland mit DE.');
    if (!/^[A-Z]{2}\d{2}[A-Z0-9]+$/.test(z)) return f('zeichen', 'Nach dem Land folgen zwei Ziffern, danach nur Ziffern und Buchstaben.');
    var land = z.slice(0, 2), soll = IBAN_LAENGE[land];
    if (soll && z.length !== soll) return f('laenge', 'Eine IBAN aus ' + (land === 'DE' ? 'Deutschland' : 'diesem Land') + ' hat ' + soll + ' Zeichen. Hier sind es ' + z.length + '.');
    if (!soll && (z.length < 15 || z.length > 34)) return f('laenge', 'Eine IBAN hat zwischen 15 und 34 Zeichen. Hier sind es ' + z.length + '.');
    if (land === 'DE' && !/^DE\d{20}$/.test(z)) return f('zeichen', 'Eine deutsche IBAN hat nach DE nur Ziffern.');
    if (ibanRest(z) !== 1) return f('pruefziffer', 'Die IBAN stimmt so nicht. Meist ist das ein Zahlendreher. Bitte vergleiche sie noch einmal mit der Bankkarte.');
    return { ok: true, grund: '', text: '', wert: z, land: land, blz: land === 'DE' ? z.slice(4, 12) : '', schoen: z.replace(/(.{4})(?=.)/g, '$1 ') };
  }
  /* Ein kleiner Auszug als Beispiel. Quelle: Deutsche Bundesbank, Bankleitzahlendatei. In Kontor kommt die ganze Datei von dort. */
  var BLZ = {
    '10000000': ['Bundesbank', 'MARKDEF1100'], '10010010': ['Postbank', 'PBNKDEFFXXX'], '10070000': ['Deutsche Bank', 'DEUTDEBBXXX'], '10040000': ['Commerzbank', 'COBADEBBXXX'],
    '37040044': ['Commerzbank', 'COBADEFFXXX'], '50010517': ['ING', 'INGDDEFFXXX'], '12030000': ['Deutsche Kreditbank', 'BYLADEM1001'], '10050000': ['Berliner Sparkasse', 'BELADEBEXXX'],
    '20050550': ['Hamburger Sparkasse', 'HASPDEHHXXX'], '70020270': ['HypoVereinsbank', 'HYVEDEMMXXX'], '43060967': ['GLS Gemeinschaftsbank', 'GENODEM1GLS'], '10011001': ['N26 Bank', 'NTSBDEB1XXX']
  };
  function bicVorschlag(s) { var r = iban(s), b = r.ok && r.blz ? BLZ[r.blz] : null; return b ? { bank: b[0], bic: b[1] } : null; }
  function bicOk(s) { return /^[A-Z]{6}[A-Z0-9]{2}([A-Z0-9]{3})?$/.test(nurZeichen(s)); }
  /* Sensible Werte zeigen wir verdeckt: IBAN DE•• •••• 3000. */
  function maske(wert, sorte) {
    var z = nurZeichen(wert);
    if (!z) return '';
    if (sorte === 'iban') return z.slice(0, 2) + '•• •••• ' + z.slice(-4);
    if (sorte === 'steuer') return '••• ••• ••' + z.slice(-3);
    if (sorte === 'sv') return '•• •••••• • ' + z.slice(-3);
    return '•••• ' + z.slice(-2);
  }

  /* ---------- Was ändert sich bei einem Wechsel der Beschäftigung? ---------- */
  /* alt und neu: { art, stunden, tageZahl }. Gibt Kennzeichen zurück, aus denen der Zeitplan seine Schritte nimmt. */
  function wechselFolgen(alt, neu) {
    alt = alt || {}; neu = neu || {};
    var artNeu = !!neu.art && !!alt.art && neu.art !== alt.art, stundenNeu = neu.stunden !== undefined && Number(neu.stunden) !== Number(alt.stunden), tageNeu = neu.tageZahl !== undefined && Number(neu.tageZahl) !== Number(alt.tageZahl);
    return { art: artNeu, stunden: stundenNeu, tage: tageNeu, arbeitszeit: stundenNeu || tageNeu,
      uebernahme: artNeu && alt.art === 'azubi', studentEnde: artNeu && alt.art === 'werkstudent', studentNeu: artNeu && neu.art === 'werkstudent',
      minijobEnde: artNeu && alt.art === 'minijob', minijobNeu: artNeu && neu.art === 'minijob', typNeu: artNeu && kontorTyp(alt.art) !== kontorTyp(neu.art) };
  }

  KP.regeln = { GROESSEN: GROESSEN, groessen: groessen, ARTEN: ARTEN, art: art, artName: artName, kontorTyp: kontorTyp, artVon: artVon, angestellt: angestellt, probezeitWahl: probezeitWahl, probezeitOk: probezeitOk,
    alter: alter, unter18: unter18, achtzehnAm: achtzehnAm, jugend: jugend,
    stundenVorschlaege: stundenVorschlaege, standardStunden: standardStunden, prozent: prozent, zahlText: zahlText, minijobMaxStunden: minijobMaxStunden, stundenPruefung: stundenPruefung, stundenHinweis: stundenHinweis,
    WOCHENTAGE: WOCHENTAGE, tageText: tageText, tageVorschlag: tageVorschlag, verteilungPruefung: verteilungPruefung, verteilungText: verteilungText,
    urlaubGesetz: urlaubGesetz, urlaubJahr: urlaubJahr, rundeUrlaub: rundeUrlaub, volleMonate: volleMonate, urlaubImJahr: urlaubImJahr, URLAUB_REGEL: URLAUB_REGEL, urlaubText: urlaubText,
    mindestverguetung: mindestverguetung, ausbildungsEnde: ausbildungsEnde, praktikumMindestlohn: praktikumMindestlohn,
    nurZeichen: nurZeichen, steuerId: steuerId, svNummer: svNummer, svPasst: svPasst, iban: iban, bicVorschlag: bicVorschlag, bicOk: bicOk, maske: maske, BLZ: BLZ,
    wechselFolgen: wechselFolgen };
})();

/* ---------- Fragebogen: welche Angaben nötig sind, was fehlt, wie weit die Person ist ---------- */
(function () {
  'use strict';
  var KP = window.KP, L = KP.logik, R = KP.regeln;

  function leerWert(w) { return w === '' || w === null || w === undefined || w === false || (typeof w === 'number' && isNaN(w)); }
  function txt(s) { return L.sauber(s); }
  /* Braucht diese Beschäftigungsart einen Fragebogen? Freelancer schreiben Rechnungen, bei EOR führt der Dienstleister die Akte. */
  function fbNoetig(art) { return R.angestellt(art); }
  /* 0 = Feld gibt es hier nicht, 1 = freiwillig, 2 = Pflicht. w: Werte, c: { art, eintritt, heute, praktikumArt } */
  function fbSicht(k, w, c) {
    w = w || {}; c = c || {};
    var stichtag = L.gueltig(c.eintritt) ? c.eintritt : c.heute, jung = R.unter18(w.geburt, stichtag), student = c.art === 'werkstudent' || (c.art === 'praktikum' && c.praktikumArt === 'pflicht');
    switch (k) {
      case 'geburtsname': case 'mobil': case 'notfallName': case 'notfallTel': case 'kinder': case 'schwerbehindert': return 1;
      case 'vertreter': return jung ? 2 : 0;
      case 'svNummer': return w.svKeine ? 0 : 2;
      case 'svKeine': return 1;
      case 'weitereText': return w.weitere === 'ja' ? 2 : 0;
      case 'bic': return /^DE/i.test(R.nurZeichen(w.iban)) || !w.iban ? 1 : 2;
      case 'hochschule': case 'immaBis': return student ? 2 : 0;
      case 'vorUrlaub': case 'vorBescheinigung': return w.vorjob === 'ja' ? 2 : 0;
      default: return KP.FRAGEBOGEN.felder[k] ? 2 : 0;
    }
  }
  /* Format- und Pflichtprüfung. Gibt je Feld einen Satz zurück oder nichts. */
  function fragebogenFehler(w, c) {
    w = w || {}; c = c || {};
    var F = {}, stichtag = L.gueltig(c.eintritt) ? c.eintritt : c.heute, alt, r, n;
    var pflicht = function (k, satz) { if (fbSicht(k, w, c) === 2 && leerWert(typeof w[k] === 'string' ? txt(w[k]) : w[k])) F[k] = satz; };
    var lang = function (k, max, was) { if (!F[k] && String(w[k] || '').length > max) F[k] = was + ' ist zu lang. Bitte kürze auf höchstens ' + max + ' Zeichen.'; };
    pflicht('vorname', 'Bitte trage deinen Vornamen ein.'); lang('vorname', 60, 'Der Vorname');
    pflicht('nachname', 'Bitte trage deinen Nachnamen ein.'); lang('nachname', 60, 'Der Nachname');
    lang('geburtsname', 60, 'Der Geburtsname');
    if (!w.geburt) F.geburt = 'Bitte trage dein Geburtsdatum ein.';
    else { alt = R.alter(w.geburt, stichtag); if (!L.gueltig(w.geburt) || alt === null) F.geburt = 'Das Datum gibt es so nicht. Bitte prüfe Tag, Monat und Jahr.'; else { var ap = L.altersPruefung(w.geburt, c.eintritt, c.art, c.heute); if (ap.fehler) F.geburt = ap.fehler; } }
    pflicht('geburtsort', 'Bitte trage deinen Geburtsort ein.'); lang('geburtsort', 60, 'Der Geburtsort');
    pflicht('geburtsland', 'Bitte trage dein Geburtsland ein.'); lang('geburtsland', 60, 'Das Geburtsland');
    pflicht('geschlecht', 'Bitte wähle eine Angabe. Die Krankenkasse verlangt sie für die Anmeldung.');
    pflicht('staat', 'Bitte trage deine Staatsangehörigkeit ein.'); lang('staat', 60, 'Die Staatsangehörigkeit');
    pflicht('strasse', 'Bitte trage Straße und Hausnummer ein.'); lang('strasse', 80, 'Die Straße');
    if (!F.strasse && txt(w.strasse) && !/\d/.test(w.strasse)) F.strasse = 'Hier fehlt die Hausnummer.';
    pflicht('plz', 'Bitte trage die Postleitzahl ein.');
    if (!F.plz && (w.wohnland || 'Deutschland') === 'Deutschland' && !/^\d{5}$/.test(txt(w.plz))) F.plz = 'Eine deutsche Postleitzahl hat 5 Ziffern.';
    if (!F.plz && !/^[A-Za-z0-9 -]{3,10}$/.test(txt(w.plz))) F.plz = 'Die Postleitzahl hat 3 bis 10 Zeichen.';
    pflicht('ort', 'Bitte trage den Wohnort ein.'); lang('ort', 60, 'Der Ort');
    pflicht('wohnland', 'Bitte wähle das Land, in dem du wohnst.');
    pflicht('privatMail', 'Bitte trage deine private E-Mail-Adresse ein.');
    if (!F.privatMail && !L.mailOk(w.privatMail)) F.privatMail = 'Die Adresse ist nicht vollständig. Ein Beispiel: name@beispiel.de';
    if (txt(w.mobil) && !L.mobil(w.mobil, 'Germany').ok) F.mobil = 'Bitte trage die Nummer mit Vorwahl ein, zum Beispiel +49 151 5550100.';
    lang('notfallName', 80, 'Der Name');
    if (txt(w.notfallTel) && !/^[+0-9 ()\/.-]{6,24}$/.test(txt(w.notfallTel))) F.notfallTel = 'Bitte trage eine Telefonnummer ein, zum Beispiel +49 30 5550100.';
    if (!F.notfallTel && txt(w.notfallName) && !txt(w.notfallTel)) F.notfallTel = 'Bitte trage auch die Telefonnummer ein, sonst können wir die Person nicht erreichen.';
    pflicht('vertreter', 'Du bist am ersten Tag unter 18. Bitte nenne eine erziehungsberechtigte Person. Sie unterschreibt den Vertrag mit.'); lang('vertreter', 80, 'Der Name');
    r = R.steuerId(w.steuerId); if (!r.ok) F.steuerId = r.text;
    pflicht('hauptjob', 'Bitte wähle, ob das deine Hauptbeschäftigung ist. Davon hängt die Steuerklasse ab.');
    if (fbSicht('svNummer', w, c)) { r = R.svNummer(w.svNummer); if (!r.ok) F.svNummer = r.text; }
    pflicht('kassenart', 'Bitte wähle, wie du krankenversichert bist.');
    pflicht('kasse', w.kassenart === 'privat' ? 'Bitte trage deine Versicherung ein.' : 'Bitte trage deine Krankenkasse ein.'); lang('kasse', 80, 'Der Name');
    if (!leerWert(w.kinder)) { n = Number(w.kinder); if (!(n >= 0 && n <= 15 && n === Math.round(n))) F.kinder = 'Bitte trage eine ganze Zahl zwischen 0 und 15 ein.'; }
    pflicht('weitere', 'Bitte wähle, ob du noch woanders arbeitest. Mehrere Jobs rechnet die Sozialversicherung zusammen.');
    pflicht('weitereText', 'Bitte schreib kurz, wo du noch arbeitest und wie viel du dort verdienst.'); lang('weitereText', 300, 'Der Text');
    pflicht('inhaber', 'Bitte trage ein, auf wen das Konto läuft.'); lang('inhaber', 80, 'Der Name');
    r = R.iban(w.iban); if (!r.ok) F.iban = r.text;
    if (txt(w.bic)) { if (!R.bicOk(w.bic)) F.bic = 'Ein BIC hat 8 oder 11 Zeichen, zum Beispiel MARKDEF1100.'; }
    else if (fbSicht('bic', w, c) === 2) F.bic = 'Bei einem Konto im Ausland brauchen wir auch den BIC.';
    pflicht('hochschule', 'Bitte trage deine Hochschule ein.'); lang('hochschule', 100, 'Der Name');
    if (fbSicht('immaBis', w, c)) { if (!w.immaBis) F.immaBis = 'Bitte trage ein, bis wann du eingeschrieben bist. Das steht auf der Bescheinigung.'; else if (!L.gueltig(w.immaBis)) F.immaBis = 'Das Datum gibt es so nicht.'; else if (c.heute && w.immaBis < c.heute) F.immaBis = 'Die Bescheinigung ist abgelaufen. Bitte trage das Ende des laufenden Semesters ein.'; }
    pflicht('vorjob', 'Bitte wähle, ob du in diesem Jahr schon woanders angestellt warst. Dann rechnen wir den Urlaub richtig.');
    if (fbSicht('vorUrlaub', w, c)) { n = Number(w.vorUrlaub); if (leerWert(w.vorUrlaub)) F.vorUrlaub = 'Bitte trage ein, wie viele Urlaubstage du dort in diesem Jahr schon hattest. 0 ist auch richtig.'; else if (!(n >= 0 && n <= 40 && n * 2 === Math.round(n * 2))) F.vorUrlaub = 'Bitte trage ganze oder halbe Tage zwischen 0 und 40 ein.'; }
    pflicht('vorBescheinigung', 'Bitte wähle, ob du die Urlaubsbescheinigung schon hast.');
    pflicht('erlaubnis', 'Bitte wähle eine Antwort. Bei „Ja“ meldet sich die Personalabteilung wegen einer Kopie.');
    return F;
  }
  /* Hinweise, die nichts sperren: passt die Sozialversicherungsnummer zum Geburtsdatum, ist die Steuer-ID eine Testnummer? */
  function fragebogenHinweise(w) {
    w = w || {};
    var H = {}, st = R.steuerId(w.steuerId), pa = w.svKeine ? [] : R.svPasst(w.svNummer, w.geburt, w.geburtsname || w.nachname), b = R.bicVorschlag(w.iban);
    if (st.ok && st.test) H.steuerId = 'Das ist eine Testnummer der Finanzverwaltung. Im Prototyp ist das in Ordnung.';
    if (pa.indexOf('geburt') >= 0) H.svNummer = 'In der Nummer steckt ein anderes Geburtsdatum als oben. Bitte prüfe beide Angaben.';
    else if (pa.indexOf('name') >= 0) H.svNummer = 'Der Buchstabe in der Nummer passt nicht zu deinem Geburtsnamen. Bitte prüfe die Nummer.';
    if (b && !txt(w.bic)) H.bic = 'Vorschlag aus der IBAN: ' + b.bic + ' (' + b.bank + ').';
    return H;
  }
  /* Fortschritt: wie viele Pflichtangaben es gibt und wie viele schon stimmen. */
  function fragebogenFortschritt(w, c) {
    var F = fragebogenFehler(w, c), alle = Object.keys(KP.FRAGEBOGEN.felder).filter(function (k) { return fbSicht(k, w, c) === 2; }), fehlt = alle.filter(function (k) { return F[k]; });
    Object.keys(F).forEach(function (k) { if (alle.indexOf(k) < 0) fehlt.push(k); });
    return { gesamt: alle.length, fehlt: fehlt, prozent: alle.length ? Math.round((alle.length - fehlt.filter(function (k) { return alle.indexOf(k) >= 0; }).length) / alle.length * 100) : 100, fertig: !fehlt.length };
  }
  var FB_STAND = { keiner: 'Kein Fragebogen nötig', offen: 'Noch nicht gesendet', gesendet: 'Gesendet', teilweise: 'Teilweise ausgefüllt', zurueck: 'Zur Korrektur zurückgegeben', vollstaendig: 'Vollständig, wartet auf Prüfung', geprueft: 'Geprüft und freigegeben' };
  /* Stand eines Fragebogens. rec: { gesendet, angefangen, eingereicht, geprueft, zurueck } */
  function fragebogenStand(rec) {
    if (!rec) return 'keiner';
    if (rec.geprueft) return 'geprueft';
    if (rec.eingereicht) return 'vollstaendig';
    if (rec.zurueck) return 'zurueck';
    if (rec.angefangen) return 'teilweise';
    return rec.gesendet ? 'gesendet' : 'offen';
  }
  function fragebogenLeer() {
    return { step: 1, vorname: '', nachname: '', geburtsname: '', geburt: '', geburtsort: '', geburtsland: '', geschlecht: '', staat: '', strasse: '', plz: '', ort: '', wohnland: 'Deutschland', privatMail: '', mobil: '', notfallName: '', notfallTel: '', vertreter: '',
      steuerId: '', hauptjob: '', svNummer: '', svKeine: false, kassenart: '', kasse: '', kinder: '', schwerbehindert: '', weitere: '', weitereText: '', inhaber: '', iban: '', bic: '', hochschule: '', immaBis: '', vorjob: '', vorUrlaub: '', vorBescheinigung: '', erlaubnis: '' };
  }
  /* Was Personal schon weiß, steht schon drin. */
  function fragebogenVorbelegt(p, erlaubnis) {
    var w = fragebogenLeer(); p = p || {};
    w.vorname = p.vorname || ''; w.nachname = p.nachname || ''; w.privatMail = p.privatMail || ''; w.mobil = p.mobil || ''; w.geburt = p.geburt || ''; w.erlaubnis = erlaubnis || '';
    w.inhaber = ((p.vorname || '') + ' ' + (p.nachname || '')).trim();
    return w;
  }
  /* So zeigt Kontor einen Wert an. Sensible Werte verdeckt, bis jemand sie bewusst aufdeckt. */
  function fragebogenAnzeige(k, w, offen, streng) {
    var f = KP.FRAGEBOGEN.felder[k] || {}, v = w ? w[k] : '', o;
    if (k === 'svNummer' && w && w.svKeine) return 'hat noch keine';
    if (leerWert(v)) return '';
    if (f.typ === 'date') return L.de(v);
    if (f.optionen) { o = f.optionen.filter(function (x) { return x.w === v; })[0]; v = o ? o.t : v; }
    if ((f.sensibel || (streng && f.sensibelLohn)) && !offen) return f.maske ? R.maske(v, f.maske) : '••••••';
    if (k === 'iban') { o = R.iban(v); return o.ok ? o.schoen : v; }
    if (k === 'steuerId') { o = R.steuerId(v); return o.ok ? o.schoen : v; }
    if (k === 'svNummer') { o = R.svNummer(v); return o.ok ? o.schoen : v; }
    if (k === 'vorUrlaub') return R.urlaubText(Number(v));
    return String(v);
  }

  R.fbNoetig = fbNoetig; R.fbSicht = fbSicht; R.fragebogenFehler = fragebogenFehler; R.fragebogenHinweise = fragebogenHinweise; R.fragebogenFortschritt = fragebogenFortschritt;
  R.FB_STAND = FB_STAND; R.fragebogenStand = fragebogenStand; R.fragebogenLeer = fragebogenLeer; R.fragebogenVorbelegt = fragebogenVorbelegt; R.fragebogenAnzeige = fragebogenAnzeige;
})();
