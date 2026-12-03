"""Winziger Chrome-DevTools-Client nur mit der Standardbibliothek, zum Testen des Prototyps."""
import base64, json, os, socket, struct, sys, time, urllib.request

PORT = int(os.environ.get('KP_PORT', '9333'))
OUT = os.environ.get('KP_BILDER') or os.path.join(os.path.dirname(os.path.abspath(__file__)), 'bilder')


class CDP:
    def __init__(self):
        tabs = json.load(urllib.request.urlopen('http://127.0.0.1:%d/json' % PORT))
        page = [t for t in tabs if t['type'] == 'page'][0]
        url = page['webSocketDebuggerUrl']
        path = url.split('127.0.0.1:%d' % PORT)[1]
        self.s = socket.create_connection(('127.0.0.1', PORT))
        key = base64.b64encode(os.urandom(16)).decode()
        self.s.sendall(('GET %s HTTP/1.1\r\nHost: 127.0.0.1:%d\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Key: %s\r\nSec-WebSocket-Version: 13\r\n\r\n' % (path, PORT, key)).encode())
        buf = b''
        while b'\r\n\r\n' not in buf:
            buf += self.s.recv(4096)
        self.rest = buf.split(b'\r\n\r\n', 1)[1]
        self.id = 0
        self.events = []
        self.send('Runtime.enable'); self.send('Page.enable'); self.send('Log.enable')

    def _read(self, n):
        while len(self.rest) < n:
            chunk = self.s.recv(65536)
            if not chunk: raise IOError('zu')
            self.rest += chunk
        d, self.rest = self.rest[:n], self.rest[n:]
        return d

    def _frame(self):
        data = b''
        while True:
            h = self._read(2)
            fin, op, ln = h[0] & 0x80, h[0] & 0x0f, h[1] & 0x7f
            if ln == 126: ln = struct.unpack('>H', self._read(2))[0]
            elif ln == 127: ln = struct.unpack('>Q', self._read(8))[0]
            data += self._read(ln)
            if fin: return op, data

    def _write(self, text):
        p = text.encode(); mask = os.urandom(4)
        h = bytes([0x81])
        if len(p) < 126: h += bytes([0x80 | len(p)])
        elif len(p) < 65536: h += bytes([0x80 | 126]) + struct.pack('>H', len(p))
        else: h += bytes([0x80 | 127]) + struct.pack('>Q', len(p))
        self.s.sendall(h + mask + bytes(b ^ mask[i % 4] for i, b in enumerate(p)))

    def send(self, method, params=None):
        self.id += 1; my = self.id
        self._write(json.dumps({'id': my, 'method': method, 'params': params or {}}))
        while True:
            op, data = self._frame()
            if op != 1: continue
            m = json.loads(data)
            if m.get('id') == my:
                if 'error' in m: raise RuntimeError(m['error'])
                return m.get('result', {})
            if 'method' in m: self.events.append(m)

    def ev(self, js):
        r = self.send('Runtime.evaluate', {'expression': js, 'returnByValue': True, 'awaitPromise': True})
        if 'exceptionDetails' in r: raise RuntimeError('JS: ' + json.dumps(r['exceptionDetails'])[:600])
        return r['result'].get('value')

    def size(self, w, h, mobile=False):
        self.masse = (w, h, mobile)
        self.send('Emulation.setDeviceMetricsOverride', {'width': w, 'height': h, 'deviceScaleFactor': 1, 'mobile': mobile})

    def shot(self, name, full=False):
        p = {'format': 'png'}
        alt = getattr(self, 'masse', None)
        if full and alt:
            # Ganze Seite: das Fenster so hoch machen wie den Inhalt, damit Seitenleiste und Hintergrund bis unten reichen.
            m = self.send('Page.getLayoutMetrics')['cssContentSize']
            self.send('Emulation.setDeviceMetricsOverride', {'width': alt[0], 'height': int(min(max(m['height'], alt[1]), 4000)), 'deviceScaleFactor': 1, 'mobile': alt[2]})
            time.sleep(0.4)
        elif full:
            p['captureBeyondViewport'] = True
            m = self.send('Page.getLayoutMetrics')['cssContentSize']
            p['clip'] = {'x': 0, 'y': 0, 'width': m['width'], 'height': min(m['height'], 4000), 'scale': 1}
        d = self.send('Page.captureScreenshot', p)['data']
        if full and alt: self.size(*alt)
        f = os.path.join(OUT, name + '.png')
        open(f, 'wb').write(base64.b64decode(d)); return f

    def go(self, hash_):
        self.ev('location.hash = %s' % json.dumps(hash_)); time.sleep(0.45)

    def load(self, url):
        self.send('Page.navigate', {'url': url}); time.sleep(1.2)

    def errors(self):
        out = []
        for e in self.events:
            if e['method'] == 'Runtime.exceptionThrown': out.append(json.dumps(e['params'])[:500])
            if e['method'] == 'Log.entryAdded' and e['params']['entry']['level'] == 'error': out.append(e['params']['entry']['text'][:300] + ' ' + e['params']['entry'].get('url', ''))
            if e['method'] == 'Runtime.consoleAPICalled' and e['params']['type'] == 'error': out.append(json.dumps(e['params']['args'])[:300])
        return out

# Hilfen, die im Browser laufen
JS = r"""
window.T = {
  klick(sel, text) { const els = [...document.querySelectorAll(sel)].filter(e => !text || e.textContent.trim().includes(text)); if (!els[0]) throw new Error('nicht gefunden: ' + sel + ' ' + (text||'')); els[0].click(); return true; },
  tippe(sel, wert) { const e = document.querySelector(sel); if (!e) throw new Error('kein Feld: ' + sel); e.focus(); e.value = wert; e.dispatchEvent(new Event('input', {bubbles: true})); return true; },
  text(sel) { const e = document.querySelector(sel); return e ? e.innerText.trim() : null; },
  alle(sel) { return [...document.querySelectorAll(sel)].map(e => e.innerText.trim().replace(/\s+/g, ' ')); },
  quer() { return document.documentElement.scrollWidth - document.documentElement.clientWidth; },
  zuBreit() { const w = document.documentElement.clientWidth; return [...document.querySelectorAll('#ansicht *, .leiste *')].filter(e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.right > w + 1; }).slice(0, 6).map(e => e.tagName + '.' + e.className + ' ' + Math.round(e.getBoundingClientRect().right)); }
};
"""
