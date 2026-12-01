#!/usr/bin/env python3
"""Highlights whose Google Maps link opened a result list or nothing (opened one by one in Chrome, 2026-11-30).
Q: search words that open one place; P: place id of the right result (words kept for directions); G: geo.ts pin."""
import base64, re, struct, urllib.parse
Q = {'opole-h1': 'Ratusz Opole', 'rzeszow-h1': 'Ratusz Rzeszów', 'swidnica-h2': 'Wieża Ratuszowa Świdnica',
     'zielona-gora-h1': 'Ratusz Zielona Góra', 'sandomierz-h1': 'Ratusz Sandomierz', 'przemysl-h1': 'Rynek 1 Przemyśl',
     'kazimierz-dolny-h1': 'Rynek 15 Kazimierz Dolny', 'lublin-h1': 'Trybunał Koronny Lublin',
     'jelenia-gora-h1': 'Ratusz Jelenia Góra', 'zamosc-h1': 'Ratusz Zamość', 'bialystok-h2': 'Ratusz Białystok',
     'samobor-h1': 'Trg kralja Tomislava 5 Samobor', 'szentendre-h1': 'Szentendre Main Square',
     'omis-h4': 'Crkva svetog Mihovila Omiš', 'ribe-h2': 'Det Gamle Rådhus Ribe'}
P = {'rab-h1': '0x4763af2d96514f1b:0x90f9a7ec6eb83376', 'vis-h4': '0x133597760ef9daeb:0x5ab018e864a0d69b',
     'leba-h2': '0x46fe7969e991e859:0x72a8c67375d8865d', 'leba-h4': '0x46fe79e9bf8fe8c7:0xc78f062ad5ba2a5e',
     'kolobrzeg-h4': '0x470015bb7de62f19:0xf036a483ed4390c9', 'regensburg-h3': '0x479fc10005f6a291:0x1cc036eecd697a97',
     'sozopol-h1': '0x40a6b90009117abf:0xdd7a60dc8e803cac', 'keszthely-h3': '0x4768e2ae7ccf2213:0xd39c991fc3956adf',
     'spetses-h1': '0x149fbd02bf8bb86f:0x5ee417a4a78ce837', 'pszczyna-h3': '0x4716bb001fffbaad:0x75bad197085820c',
     'gniezno-h3': '0x4704910ee8c986cb:0x413e9c5aac00b032', 'varazdin-h2': '0x4768ab3e714869cf:0xa00d23a96eae77c1'}
G = ['menton-h1', 'naantali-h2', 'landshut-h2', 'sibenik-h2', 'stramberk-h2']


def pid(h):
    a, b = (int(x, 16) for x in h.split(':'))
    return base64.urlsafe_b64encode(b'\x0a\x12\x09' + struct.pack('<Q', a) + b'\x11' + struct.pack('<Q', b)).decode().rstrip('=')


geo = dict(re.findall(r"^  '([^']+)': \[([^\]]+)\]", open('src/data/geo.ts').read(), re.M))
B = 'https://www.google.com/maps/search/?api=1&query='
s = open('src/data/cities.ts').read()
n = 0
for k in [*Q, *P, *G]:
    def sub(m):
        if k in P:
            return m[1] + m[2].split('&query_place_id')[0] + '&query_place_id=' + pid(P[k]) + '"'
        return m[1] + B + (urllib.parse.quote(Q[k]) if k in Q else geo[k].replace(' ', '')) + '"'
    s, c = re.subn(r'(id: "%s",\n(?:(?!\n      \},).)*?mapsUrl: ")([^"]*)"' % k, sub, s, count=1, flags=re.S)
    n += c
    if not c:
        print('missing', k)
open('src/data/cities.ts', 'w').write(s)
print(n)
