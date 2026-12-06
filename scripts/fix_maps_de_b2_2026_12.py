#!/usr/bin/env python3
"""Germany batch-2 sights whose Google Maps link opened a result list (checked in Chrome, 2026-12-05, 65 sights).
P: place id of the right result; G: geo.ts pin; C: OpenStreetMap coordinates (Coburg Markt also matches Wikidata)."""
import base64, re, struct, urllib.parse
P = {'mittenwald-h3': '0x479d0c0373dac68d:0x92a282f633105404', 'mittenwald-h4': '0x479d0eeacb609685:0xc044d65d0b091f93',
     'schleswig-h1': '0x47b30cb7761c03e3:0x26f5bff1d6d3784c', 'schleswig-h2': '0x47b30cb9b1272fa3:0xf5418c0e845fc2fb',
     'koblenz-h3': '0x47be7cbdc7e069bd:0x5083800f98530ed7', 'wiesbaden-h1': '0x47bdbddaf5b2f38b:0xacbed18f4022045d',
     'wiesbaden-h2': '0x47bdbdd9d375cec9:0xa87db84b194b5c3e', 'wiesbaden-h5': '0x47bdbe78d988d95f:0x1489141d61e70d16',
     'fulda-h4': '0x47a3448b874de93f:0x9ef58a83a4affe30', 'jena-h4': '0x47a6a40d6dac7a31:0xaeb27f00fec9989e'}
G = ['braunschweig-h1']
C = {'kiel-h1': '54.35406,10.14', 'mittenwald-h1': '47.44087,11.26029', 'coburg-h1': '50.25825,10.96463'}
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
