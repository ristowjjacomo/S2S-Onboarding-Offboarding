"""Chaos-Durchgang: klickt in jeder Rolle wild auf Knöpfe, Links und Felder und tippt Unsinn.
Die Seite darf dabei nie einen Fehler werfen, nie leer werden und nie seitlich scrollen.
Aufruf: python chaos.py [Adresse von index.html]   (KP_CHAOS=Anzahl der Aktionen je Rolle, Standard 250)"""
import os
from basis import *

N = int(os.environ.get('KP_CHAOS', '250'))
c = start()
CHAOS = r"""
(function (saat) {
  // Fester Zufall, damit sich ein Fund wiederholen lässt.
  window.__z = window.__z || saat; function z() { window.__z = (window.__z * 1103515245 + 12345) % 2147483648; return window.__z / 2147483648; }
  var oben = document.querySelector('.modal') || document.querySelector('.tour-karte') || document.body;
  var alle = [].slice.call(oben.querySelectorAll('button, a[href^="#"], select, input, textarea, summary')).filter(function (e) {
    var r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && e.id !== 'sichtRolle' && e.dataset.akt !== 'drucken' && e.dataset.akt !== 'zuruecksetzen';
  });
  if (!alle.length) { location.hash = '#/uebersicht'; return 'leer'; }
  var e = alle[Math.floor(z() * alle.length)], was = e.tagName + (e.dataset.akt ? ':' + e.dataset.akt : '') + (e.id ? '#' + e.id : '');
  if (e.tagName === 'SELECT') { e.selectedIndex = Math.floor(z() * e.options.length); e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); }
  else if (e.tagName === 'INPUT' && e.type !== 'checkbox' && e.type !== 'radio' || e.tagName === 'TEXTAREA') {
    var werte = ['', ' ', 'x', '<b>fett</b>', '"\'`', '2027-02-30', '1999-01-01', '2027-03-01', '-5', '999999', 'ä ö ü ß', 'DE00 0000', 'a@b', new Array(400).join('y')];
    e.focus(); e.value = e.type === 'date' ? ['2027-03-01', '', '1900-01-01', '2099-12-31'][Math.floor(z() * 4)] : (e.type === 'number' ? ['-5', '0', '999999', '7.5', ''][Math.floor(z() * 5)] : werte[Math.floor(z() * werte.length)]);
    e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); e.blur();
  } else e.click();
  return was;
})(SAAT)
"""
for nr, r in enumerate(['Personal', 'IT', 'Hardware', 'Lohn', 'Teamleitung', 'Neu']):
    frisch(); waehle('#sichtRolle', r); w(0.4)
    spur = []; kaputt = ''
    for i in range(N):
        try: spur.append(ev(CHAOS.replace("SAAT", str(4711 + nr))))
        except Exception as e: kaputt = 'Aktion %d: %s' % (i, repr(e)[:200]); break
        w(0.03)
        if i % 25 == 24:
            if not ev("!!document.querySelector('#ansicht h1, .modal, .tour-karte')"): kaputt = 'Seite leer nach ' + str(spur[-5:]); break
            if not breit(): kaputt = 'seitliches Scrollen nach ' + str(spur[-5:]) + ' auf ' + ev('location.hash'); break
    pruef('Chaos als %s: %d Aktionen, Seite bleibt heil' % (r, N), not kaputt, kaputt)
    pruef('Chaos als %s: keine Fehler in der Konsole' % r, not fehler_konsole(), [fehler_konsole()[:2], spur[-6:]])
    ev("document.querySelector('.modal') && document.dispatchEvent(new KeyboardEvent('keydown', {key: 'Escape', bubbles: true}))")
    neu_laden()
    pruef('Chaos als %s: nach dem Neuladen steht die Seite wieder da' % r, da('#ansicht h1') and not fehler_konsole(), text('#ansicht')[:120])
    c.events = []
pruef('Keine fremden Anfragen', not fremde_anfragen(), fremde_anfragen()[:3])
ende('Chaos')
