"""Gemeinsame Hilfen für die Ablauf-Tests. Jede Prüfung ruft start() auf und bekommt ein frisch geladenes Kontor Personal."""
import json, os, sys, time
from cdp import CDP, JS

K = 'kontor-personal-daten-v10'
BASE = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8765/index.html'
WURZEL = BASE.rsplit('/', 1)[0]
erg = []
c = None

MEHR_JS = r"""
T.verlasse = function (sel) { const e = document.querySelector(sel); if (!e) throw new Error('kein Feld: ' + sel); e.focus(); e.blur(); return true; };
T.waehle = function (sel, wert) { const e = document.querySelector(sel); if (!e) throw new Error('keine Liste: ' + sel); e.focus(); e.value = wert; e.dispatchEvent(new Event('input', {bubbles: true})); e.dispatchEvent(new Event('change', {bubbles: true})); e.blur(); return true; };
/* Felder, die in derselben Rasterzeile stehen, müssen dieselbe Oberkante haben. Gibt die Abweichungen zurück. */
T.schief = function () {
  const aus = [];
  document.querySelectorAll('.felder').forEach(function (raster) {
    const felder = [...raster.children].filter(e => e.classList.contains('feld') && e.getBoundingClientRect().height > 0);
    const zeilen = {};
    felder.forEach(function (f) { const k = Math.round(f.getBoundingClientRect().top); (zeilen[k] = zeilen[k] || []).push(f); });
    Object.keys(zeilen).forEach(function (k) {
      const z = zeilen[k]; if (z.length < 2) return;
      const oben = z.map(function (f) { const m = f.querySelector('input, select, textarea, .wahl'); return m ? Math.round(m.getBoundingClientRect().top * 10) / 10 : null; }).filter(x => x !== null);
      if (oben.length > 1 && Math.max.apply(null, oben) - Math.min.apply(null, oben) > 1) aus.push(z.map(f => (f.querySelector('label, .feld-label') || f).textContent.trim().slice(0, 24)).join(' | ') + ' ' + oben.join('/'));
      const labels = z.map(function (f) { const m = f.querySelector('label, .feld-label'); return m ? Math.round(m.getBoundingClientRect().top * 10) / 10 : null; }).filter(x => x !== null);
      if (labels.length > 1 && Math.max.apply(null, labels) - Math.min.apply(null, labels) > 1 && !z.some(f => f.querySelector('.feld-kopf') && f.querySelector('.feld-kopf').getBoundingClientRect().height > 40)) aus.push('Label: ' + z.map(f => (f.querySelector('label, .feld-label') || f).textContent.trim().slice(0, 24)).join(' | ') + ' ' + labels.join('/'));
    });
  });
  return aus;
};
/* Einzeilige Felder müssen überall gleich hoch sein. */
T.hoehen = function () {
  const h = {};
  document.querySelectorAll('.feld input, .feld select').forEach(function (e) { const r = e.getBoundingClientRect(); if (r.height > 0) h[Math.round(r.height)] = (h[Math.round(r.height)] || 0) + 1; });
  return Object.keys(h);
};
T.oben = function () { return [...document.querySelectorAll('.feld input, .feld select, .feld textarea, .feld .wahl, .form-fuss')].map(e => Math.round(e.getBoundingClientRect().top + window.scrollY)); };
/* Jedes sichtbare Element mit eigenem Text muss in Inter gesetzt sein. */
T.fremdeSchrift = function () {
  const aus = [];
  document.querySelectorAll('body *').forEach(function (e) {
    if (e.closest('noscript, script, style')) return;
    const r = e.getBoundingClientRect(); if (!r.width || !r.height) return;
    const eigen = e.tagName === 'INPUT' || e.tagName === 'SELECT' || e.tagName === 'TEXTAREA' || [...e.childNodes].some(n => n.nodeType === 3 && n.nodeValue.trim());
    if (!eigen) return;
    const f = getComputedStyle(e).fontFamily.split(',')[0].replace(/["']/g, '').trim();
    if (f !== 'Inter') aus.push(e.tagName + '.' + String(e.className).slice(0, 30) + ' = ' + f);
  });
  return [...new Set(aus)].slice(0, 8);
};
"""

def w(t=0.35): time.sleep(t)
def pruef(name, ok, info=''):
    erg.append((name, bool(ok)))
    print(('ok    ' if ok else 'FEHLT ') + name + ((' -> ' + str(info)[:400]) if not ok else ''))
    sys.stdout.flush()
def ev(js): return c.ev(js)
def js_rein(): ev(JS); ev(MEHR_JS)
def go(h):
    c.go(h); js_rein(); w(0.3)
def klick(sel, text=''): ev("T.klick(%s, %s)" % (json.dumps(sel), json.dumps(text))); w()
def tippe(sel, wert): ev("T.tippe(%s, %s)" % (json.dumps(sel), json.dumps(wert))); w(0.12)
def verlasse(sel): ev("T.verlasse(%s)" % json.dumps(sel)); w(0.15)
def waehle(sel, wert): ev("T.waehle(%s, %s)" % (json.dumps(sel), json.dumps(str(wert)))); w(0.15)
def text(sel): return (ev("T.text(%s)" % json.dumps(sel)) or '').replace('\n', ' ')
def da(sel): return ev("!!document.querySelector(%s)" % json.dumps(sel))
def zahl(sel): return ev("document.querySelectorAll(%s).length" % json.dumps(sel))
def liste(sel): return ev("[...document.querySelectorAll(%s)].map(e => e.textContent.replace(/\\s+/g, ' ').trim())" % json.dumps(sel))
def modal(): return text('.modal')
def toast(): return text('#toast')
def daten(js): return ev("(function(){var d=JSON.parse(localStorage.getItem('" + K + "')) || KP.beispieldaten(); return " + js + "})()")
def entwuerfe(alle=False):
    """Die eigenen Entwürfe. Der mitgelieferte Beispiel-Entwurf zählt nur mit alle=True."""
    liste = ev("(function(){try{return JSON.parse(localStorage.getItem('kontor-personal-entwurf')).liste}catch(e){return []}})()") or []
    return liste if alle else [n for n in liste if not n.get('beispiel')]
def breit(): return ev("document.documentElement.scrollWidth <= window.innerWidth + 1")
def bereit():
    for i in range(80):
        try:
            if ev("location.href.indexOf(%s)===0 && document.readyState==='complete' && !!window.KP && !!document.querySelector('#ansicht .seiteninhalt')" % json.dumps(WURZEL)): return
        except Exception: pass
        time.sleep(0.5)
    raise SystemExit('Seite lädt nicht: ' + BASE)
def neu_laden():
    c.send('Page.reload', {'ignoreCache': True}); time.sleep(1); bereit(); time.sleep(0.6); js_rein()
def frisch(hash_='#/uebersicht', breite=1440, hoehe=900):
    """Leert den Speicher und lädt die Seite neu, ohne Tour."""
    c.size(breite, hoehe)
    ev("location.hash=%s" % json.dumps(hash_)); time.sleep(0.3)
    ev("localStorage.clear(); localStorage.setItem('kontor-personal-tour','gesehen'); localStorage.setItem('kontor-personal-anmeldung','ja')"); neu_laden(); time.sleep(0.4)
    if da('.tour-karte'): klick('[data-akt=tourEnde]')
def start():
    global c
    c = CDP(); c.send('Emulation.setFocusEmulationEnabled', {'enabled': True}); c.send('Network.enable'); c.send('Network.setCacheDisabled', {'cacheDisabled': True}); c.events = []
    c.size(1440, 900); c.load(BASE); bereit(); frisch()
    return c
def fehler_konsole(): return c.errors()
def fremde_anfragen():
    aus = []
    for e in c.events:
        if e['method'] == 'Network.requestWillBeSent':
            u = e['params']['request']['url']
            if not u.startswith(WURZEL) and not u.startswith('data:') and not u.startswith('blob:'): aus.append(u[:120])
    return aus
def ende(name):
    rot = [n for n, ok in erg if not ok]
    print('\n%s: %d von %d' % (name, len(erg) - len(rot), len(erg)))
    try:
        ziel = os.environ.get('KP_ERGEBNIS')
        if ziel: open(ziel, 'a', encoding='utf-8').write(json.dumps({'name': name, 'gesamt': len(erg), 'rot': rot}, ensure_ascii=False) + '\n')
    except Exception: pass
    sys.exit(1 if rot else 0)
