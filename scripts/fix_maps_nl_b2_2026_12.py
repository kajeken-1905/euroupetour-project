#!/usr/bin/env python3
"""Netherlands batch 2 sights whose Google Maps link opened a result list (checked in Chrome, 2026-12-06, all 35 new
sights). P: place id of the right result; Q: a search text that opens the one place. Run once."""
import base64, re, struct, urllib.parse
P = {'groningen-h3': '0x47c9cd5a1acf342d:0xe5284ebc1ca8c88f', 'deventer-h3': '0x47c7eb523cb813f9:0xcb33f68ca31af88',
     'middelburg-h1': '0x47c4916741c4c6df:0x65904bf260c6a908'}
Q = {'groningen-h4': 'Bourtange', 'arnhem-h4': 'Airborne Museum Oosterbeek'}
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
