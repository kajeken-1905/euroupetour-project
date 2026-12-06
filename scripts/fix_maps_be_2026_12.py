#!/usr/bin/env python3
"""Belgian sights whose Google Maps link opened a result list or the wrong place (checked in Chrome, 2026-12-06, all 96
sights of the 15 Belgian cities). P: place id of the right result; Q: a search text that opens the one place. Run once."""
import base64, re, struct, urllib.parse
P = {'brussels-h2': '0x47c3c47f4614f1f1:0xb03c355d8fe2cfb6', 'brussels-h4': '0x47c3c3864d4667e1:0x77729c9af80df0da',
     'brussels-h7': '0x47c3c47ae74ac9e1:0xb3bee3c82b85dc79', 'ostend-h1': '0x47dca92b99562d65:0x9331c77c6ccfd4d5',
     'ypres-h1': '0x47dccef80de49a41:0xbf9442beac718fb3', 'lier-h4': '0x47c3fc883787bb41:0x4d0f303822bd1609',
     'tongeren-h4': '0x47c0e3d7f7c9000b:0x72359543b845b089', 'waterloo-h3': '0x47c3d21ac05c0c39:0xfadf4d61350cb2b7',
     'dinant-h6': '0x47c1bff7d09aeab1:0x552663cd931322c7'}
Q = {'bruges-h3': 'Rozenhoedkaai, Brugge'}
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
