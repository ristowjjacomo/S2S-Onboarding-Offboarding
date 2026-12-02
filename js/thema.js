/* Läuft vor allem anderen: gemerktes Farbschema setzen, bevor die Seite gezeichnet wird. Hell ist Standard. */
(function () {
  'use strict';
  try { if (window.localStorage.getItem('kontor-personal-thema') === 'dunkel') document.documentElement.setAttribute('data-theme', 'dunkel'); } catch (err) { /* ohne Speicher bleibt es hell */ }
  /* Die Seite soll nicht in fremde Seiten eingebettet werden. */
  try { if (window.top !== window.self) window.top.location = window.self.location.href; } catch (err) { document.documentElement.hidden = true; }
})();
