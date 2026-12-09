#!/usr/bin/env python3
"""Croatia batch 1 (2026-12-09): Google Maps check of the 38 new sight links (chrome localStorage gmHRB1; the six moved
sights kept their checked links) and the four new MICHELIN restaurants (gmHRB1r). Links that opened a list or nothing now
open the one place, re-opened and confirmed by title and address (gmHRB1c): Motovun's truffle forest the Mirna valley
viewpoint, Velika Paklenica the national park, the Ston saltworks 'Solana u Stonu', Ilok's cellars the Old Cellar
(Šetalište O. M. Barbarića 3). Winter closures shown as '임시 휴업' are seasonal and left as they are. Run once from the
repository root."""
import base64, re, struct, urllib.parse

B = 'https://www.google.com/maps/search/?api=1&query='
P = {
    'motovun-h3': ('View point of Mirna valley Motovun', '0x477c9f2500453431:0xa2fe1aa4dfaea45a'),
    'groznjan-h3': ('Town Loggia Grožnjan', '0x477ca00065704789:0x757fdf42ac17b7b1'),
    'labin-h2': ('Labin Public Museum', '0x4763492388f73ca3:0x10ebe0e38d9ad181'),
    'labin-h3': ('Fortica Labin vidikovac', None),
    'nin-h5': ('Grgur Ninski statue Nin', '0x4761f59e4caf8ea3:0x9487599e28f9c8f7'),
    'starigrad-paklenica-h1': ('Paklenica National Park', '0x476191109568e00d:0xb2963721bdd928e4'),
    'starigrad-paklenica-h2': ('Manita peć', '0x476193ded9b31285:0xb390db4083049a3a'),
    'starigrad-paklenica-h3': ('Mala Paklenica', '0x47619442d0035177:0xdd56cc28f266de16'),
    'primosten-h2': ('Church of St. George Primošten', '0x1335227e62c53c03:0x571b58b2ea759009'),
    'ilok-h2': ('Stari podrum Ilok', '0x475b79ed98b76d57:0xb4de26cc59d9940f'),
    'ston-h2': ('Solana u Stonu', '0x134b97b90fb4b757:0x22de3432debc6cf5'),
}
PL = {
    'mali-losinj-fine_dining-1': 'Alfred Keller Mali Lošinj',
    'mali-losinj-fine_dining-2': 'Matsunoki Mali Lošinj',
    'ilok-fine_dining-1': 'Restoran Dunav Ilok',
    'stari-grad-fine_dining-1': 'Terra Restaurant Maslina Resort Stari Grad',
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
