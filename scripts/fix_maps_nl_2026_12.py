#!/usr/bin/env python3
"""Netherlands sights whose Google Maps link opened a result list (checked in Chrome, 2026-12-06, all 101 sights of the
18 Dutch cities after batch 1). P: place id of the right result; G: geo.ts pin. maastricht-h3 (university quarter,
not one building) stays a search."""
import base64, re, struct, urllib.parse
P = {'amsterdam-h12': '0x47c609c10ab92779:0xdb03cc5fdb4c1975', 'amsterdam-h7': '0x47c609eaa00817fd:0x308eaeca76dfcbbb',
     'amsterdam-h11': '0x47c5c3003d25a097:0x23c270c5bb43871', 'rotterdam-h5': '0x47c4349f744d00bd:0x7c8c657a788cdb98',
     'utrecht-h3': '0x47c66f5d6556b979:0xb88d703d634c4d6e', 'volendam-h1': '0x47c604966d6616af:0x922bd75344b6cc15',
     'hoorn-h2': '0x47c8a9a7fac946b1:0x1d6cd8cefb980d3c', 'enkhuizen-h1': '0x47c8a3ae169a8de7:0xf07360ab34925cc4',
     'texel-h2': '0x47cf3a5edee266b5:0x15bb91554ea2bbe0', 'delft-h3': '0x47c5b5c3b4857989:0x36817c3265ceb300',
     'giethoorn-h6': '0x47c864d4ef31aa87:0x2b1365de60b6b360'}
G = ['rotterdam-h8', 'haarlem-h3', 'hoorn-h1']
C = {}
def pid(h):
    a, b = (int(x, 16) for x in h.split(':'))
    return base64.urlsafe_b64encode(b'\x0a\x12\x09' + struct.pack('<Q', a) + b'\x11' + struct.pack('<Q', b)).decode().rstrip('=')


geo = dict(re.findall(r"^  '([^']+)': \[([^\]]+)\]", open('src/data/geo.ts').read(), re.M))
B = 'https://www.google.com/maps/search/?api=1&query='
s = open('src/data/cities.ts').read()
n = 0
geo.update(C)
for k in [*P, *G, *C]:
    def sub(m):
        if k in P:
            return m[1] + m[2].split('&query_place_id')[0] + '&query_place_id=' + pid(P[k]) + '"'
        return m[1] + B + (geo[k].replace(' ', '')) + '"'
    s, c = re.subn(r'(id: "%s",\n(?:(?!\n      \},).)*?mapsUrl: ")([^"]*)"' % k, sub, s, count=1, flags=re.S)
    n += c
    if not c:
        print('missing', k)
open('src/data/cities.ts', 'w').write(s)
print(n)
