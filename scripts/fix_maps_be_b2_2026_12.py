#!/usr/bin/env python3
"""Belgium batch 2 sights whose Google Maps link opened a result list (checked in Chrome, 2026-12-06, all 38 new
sights). P: place id of the right result; Q: a search text that opens the one place. Run once."""
import base64, re, struct, urllib.parse
P = {'mons-h2': '0x47c24ffd214beff3:0xa603737a12485de8', 'mons-h5': '0x47c24513d4068099:0xcedea956e5a0bdc3',
     'han-sur-lesse-h2': '0x47c1cd0021da0d9f:0x56d70ab90777e04a', 'liege-h2': '0x47c0f9f64b8d23d9:0x2612951c124304f2',
     'durbuy-h4': '0x47c04f0741b0e359:0x745b4e9b2761c7a9', 'bouillon-h1': '0x47ea7bf68abf6269:0xba4d7789475c9554'}
Q = {}
B = 'https://www.google.com/maps/search/?api=1&query='


def pid(h):
    a, b = (int(x, 16) for x in h.split(':'))
    return base64.urlsafe_b64encode(b'\x0a\x12\x09' + struct.pack('<Q', a) + b'\x11' + struct.pack('<Q', b)).decode().rstrip('=')


s = open('src/data/cities.ts').read()
n = 0
for k in [*P, *Q]:
    def sub(m):
        if k in P:
            return m[1] + m[2].split('&query_place_id')[0] + '&query_place_id=' + pid(P[k]) + '"'
        return m[1] + B + urllib.parse.quote(Q[k]) + '"'
    s, c = re.subn(r'(id: "%s",\n(?:(?!\n      \},).)*?mapsUrl: ")([^"]*)"' % k, sub, s, count=1, flags=re.S)
    n += c
    if not c:
        print('missing', k)
open('src/data/cities.ts', 'w').write(s)
print(n)
