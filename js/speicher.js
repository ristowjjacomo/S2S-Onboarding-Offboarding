/* Speicher: die eine Stelle, an der Kontor Personal Daten holt und ablegt.
   Im Prototyp ist das der Speicher des Browsers. Beim Einbau in Kontor wird nur diese Datei getauscht:
   Ein anderer Adapter holt und legt dieselben vier Einträge dort, wo sie in Kontor hingehören.
   Die Oberfläche (app.js) und die Regeln (logik.js, regeln.js) wissen nicht, wo die Daten liegen. Siehe docs/KONTOR-EINBAU.md. */
window.KP = window.KP || {};
KP.speicher = (function () {
  'use strict';
  /* Die vier Einträge. Was drinsteht und wohin es in Kontor gehört:
     daten      Personen, Vorgänge, Geräte, Checklisten, Fragebögen, Einstellungen. In Kontor: Graph, Kenjo und die Ablage für Vorgänge.
     entwuerfe  Angefangene Formulare der angemeldeten Person. In Kontor: je Person, nicht geteilt.
     thema      hell oder dunkel. Bleibt im Browser.
     tour       Ob die kurze Tour schon gesehen wurde. Bleibt im Browser.
     anmeldung  Nur im Prototyp: ob und als wer jemand angemeldet ist. In Kontor macht das die Anmeldung mit Microsoft. */
  var SCHLUESSEL = { daten: 'kontor-personal-daten-v10', entwuerfe: 'kontor-personal-entwurf', geraeteBuero: 'kontor-personal-geraete-buero', thema: 'kontor-personal-thema', tour: 'kontor-personal-tour', anmeldung: 'kontor-personal-anmeldung', kalender: 'kontor-personal-kalender', personenFilter: 'kontor-personal-personen-filter' };

  /* Adapter für den Browser. Sperrt der Browser den Speicher (privater Modus, volle Platte), merkt sich die Seite die Werte bis zum Schließen. */
  function browserAdapter() {
    var notfall = {};
    return {
      name: 'Browser',
      holen: function (key) {
        try { var w = window.localStorage.getItem(key); return w === null && notfall.hasOwnProperty(key) ? notfall[key] : w; } catch (err) { return notfall.hasOwnProperty(key) ? notfall[key] : null; }
      },
      legen: function (key, wert) {
        try {
          if (wert === null) window.localStorage.removeItem(key); else window.localStorage.setItem(key, wert);
          delete notfall[key]; return true;
        } catch (err) { if (wert === null) delete notfall[key]; else notfall[key] = wert; return false; }
      }
    };
  }
  /* Adapter nur im Arbeitsspeicher. Für Tests und als Muster für einen eigenen Adapter. */
  function merkAdapter(anfang) {
    var werte = {}; Object.keys(anfang || {}).forEach(function (k) { werte[k] = anfang[k]; });
    return { name: 'Arbeitsspeicher', holen: function (key) { return werte.hasOwnProperty(key) ? werte[key] : null; }, legen: function (key, wert) { if (wert === null) delete werte[key]; else werte[key] = String(wert); return true; }, werte: werte };
  }

  var adapter = browserAdapter();
  /* Tauscht den Adapter. Er braucht holen(schluessel) und legen(schluessel, text oder null). */
  function nutze(neu) {
    if (!neu || typeof neu.holen !== 'function' || typeof neu.legen !== 'function') throw new Error('Ein Adapter braucht holen und legen.');
    adapter = neu; return adapter;
  }
  function holen(key) { try { var w = adapter.holen(key); return w === undefined ? null : w; } catch (err) { return null; } }
  function legen(key, wert) { try { return adapter.legen(key, wert) !== false; } catch (err) { return false; } }
  /* Holt einen Eintrag als Objekt. Ist er leer, kaputt oder besteht die Prüfung nicht, kommt null zurück. */
  function holeObjekt(key, pruefe) {
    try { var x = JSON.parse(holen(key)); return x && (!pruefe || pruefe(x)) ? x : null; } catch (err) { return null; }
  }
  function legeObjekt(key, objekt) { return legen(key, objekt === null ? null : JSON.stringify(objekt)); }

  return { SCHLUESSEL: SCHLUESSEL, holen: holen, legen: legen, holeObjekt: holeObjekt, legeObjekt: legeObjekt, nutze: nutze, adapterName: function () { return adapter.name || 'eigener Adapter'; }, browserAdapter: browserAdapter, merkAdapter: merkAdapter };
})();
