#!/usr/bin/env python3
"""Croatia batch 2 (2026-12-09): Google Maps check of the 35 new sight links (chrome localStorage gmHRB2) and the three
new MICHELIN restaurants (gmHRB2r). Links that opened a list or nothing now open the one place, re-opened and confirmed
by title and address (gmHRB2c/e/f): Zrinski Square the town hall on it (Zrinski trg 1), Požega's square and cathedral
parish, the Kutjevo cellar, the Brlić-Mažuranić monument on her square, the Krka spring, and in Cres the town gate
(Porta Marcella) since the loggia shows as closed. Run once from the repository root."""
import base64, re, struct, urllib.parse

B = 'https://www.google.com/maps/search/?api=1&query='
P = {
    'koprivnica-h1': ('City of Koprivnica - Government', '0x476627037efef1d1:0xc3bb07dcab2aaf6c'),
    'pozega-h1': ('Holy Trinity square Požega', None),
    'pozega-h2': ('Župa Svete Terezije Avilske Požega', '0x475d85006fef7e65:0xf2dfe5ed08b9552f'),
    'pozega-h3': ('Kutjevački podrum', '0x475d75ef290f1651:0x20254e85dd839af3'),
    'slavonski-brod-h3': ('Monument of Ivana Brlić-Mažuranić', '0x475db9e8371510e7:0xbb8729493c47b7d3'),
    'knin-h2': ('Izvor Krke Knin', '0x47603dc7c62018a9:0x8038d367339e71c5'),
    'cres-h1': ('Gradska vrata Cres', None),
}
PL = {
    'djakovo-fine_dining-1': 'Bistro Loora Đakovo',
    'crikvenica-fine_dining-1': 'Restaurant Dida Crikvenica',
    'cres-fine_dining-1': 'The Lubenice Restaurant Hotel Isolano Cres',
}


def pid(h):
    a, b = (int(x, 16) for x in h.split(':'))
    return base64.urlsafe_b64encode(b'\x0a\x12\x09' + struct.pack('<Q', a) + b'\x11' + struct.pack('<Q', b)).decode().rstrip('=')


def url(q, h=None):
    return B + urllib.parse.quote(q) + ('&query_place_id=' + pid(h) if h else '')


s = open('src/data/cities.ts').read()
for k, (q, h) in P.items():
    u = url(q, h)
    s, c = re.subn(r'(id: "%s",\n(?:(?!\n      \},).)*?mapsUrl: ")([^"]*)"' % k, lambda m: m[1] + u + '"', s, count=1, flags=re.S)
    assert c == 1, k
open('src/data/cities.ts', 'w').write(s)

f = 'src/data/places-hr-extra.ts'
t = open(f).read()
for k, q in PL.items():
    line = re.search(r"place\('%s',[^\n]*\)" % re.escape(k), t)[0]
    new = line[:-2].rstrip() + ", mapsUrl: '%s' })" % url(q) if line.endswith('})') else line[:-1] + ", { mapsUrl: '%s' })" % url(q)
    t = t.replace(line, new)
open(f, 'w').write(t)
print(len(P), 'sight links,', len(PL), 'place links')
