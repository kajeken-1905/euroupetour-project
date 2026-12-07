#!/usr/bin/env python3
"""Netherlands and Belgium: every sight's Google Maps link re-opened in Chrome (2026-12-07, 270 sights). Links that
opened a result list, a bare coordinate pin, a whole city or a street address, or that found nothing, now name a representative place.
P: place id of that place; Q: a search text that opens the square or street itself. Run once."""
import base64, re, struct, urllib.parse
P = {'rotterdam-h8': '0x47c435d5a9dc9f9d:0xfb39523a050dce8a', 'haarlem-h3': '0x47c5ef72791fbe05:0xb9ff4e7f864bbd34',
     'haarlem-h6': '0x47c5ef6ee47c7b93:0xb548e94f26e9e63b', 'maastricht-h3': '0x47c0e9839665d017:0xf0bf2d442352f054',
     'maastricht-h6': '0x47c0e9bedab203ff:0x2e5bf8be755fa035', 'bruges-h3': '0x47c35188c07d35ab:0xa6b9003ff69ffe0d',
     'bruges-h4': '0x47c350dd35200db7:0x6d1ecc02bd48502', 'mechelen-h2': '0x47c3e5c97cafecc9:0xf1593cc6df1b1cd0',
     'dinant-h3': '0x47c1bffae364ec35:0xb5db2a893c2df9d2', 'utrecht-h2': '0x47c66f44d82f01c3:0x6925be47772d5ced',
     'hoorn-h1': '0x47c8a909b97ee2fd:0x70811a8a5e60108', 'haarlem-h1': '0x47c5ef0029769fb1:0x2a3aeff186e5029e',
     'maastricht-h1': '0x47c0e98dfb3b8951:0xa0103fc1882437eb', 'antwerp-h4': '0x47c3f6f638aecb05:0x996452f85c14763a',
     'bruges-h1': '0x47c35118e1fb130d:0xe4f4afc3dee0cc4', 'ghent-h9': '0x47c371478e6138d9:0x3d6586d38242ee4f',
     'leuven-h3': '0x47c160d858148be1:0xa1975cdcfb296622', 'bastogne-h3': '0x47c019a66de6df4f:0xc45cae346881051c'}
Q = {'delft-h6': 'Oude Delft 106, 2611 CE Delft', 'antwerp-h3': 'Steenplein 1, 2000 Antwerpen', 'ghent-h1': 'Graslei 11, 9000 Gent'}
T = {'rotterdam-h8': 'Historisch Delfshaven', 'haarlem-h3': 'Station Haarlem', 'haarlem-h6': 'Molen De Adriaan Haarlem',
     'maastricht-h3': 'Maastricht University', 'maastricht-h6': 'Sint Servaasbrug Maastricht', 'bruges-h3': 'Rozenhoedkaai Brugge',
     'bruges-h4': 'Minnewater Brugge', 'mechelen-h2': 'Stadhuis Mechelen', 'dinant-h3': 'Croisières Mosanes Dinant',
     'utrecht-h2': 'Stadhuisbrug Utrecht',
     'hoorn-h1': 'Waag Hoorn', 'haarlem-h1': 'Grote Markt Haarlem', 'maastricht-h1': 'Vrijthof Maastricht',
     'antwerp-h4': 'Brabo Fountain Antwerp', 'bruges-h1': 'Market Square Bruges', 'ghent-h9': 'Jacob van Artevelde Vrijdagmarkt Gent',
     'leuven-h3': 'Oude Markt Leuven', 'bastogne-h3': 'Sherman tank Place McAuliffe Bastogne'}
B = 'https://www.google.com/maps/search/?api=1&query='


def pid(h):
    a, b = (int(x, 16) for x in h.split(':'))
    return base64.urlsafe_b64encode(b'\x0a\x12\x09' + struct.pack('<Q', a) + b'\x11' + struct.pack('<Q', b)).decode().rstrip('=')


s = open('src/data/cities.ts').read()
n = 0
for k in [*P, *Q]:
    def sub(m):
        if k in P:
            return m[1] + B + urllib.parse.quote(T[k]) + '&query_place_id=' + pid(P[k]) + '"'
        return m[1] + B + urllib.parse.quote(Q[k]) + '"'
    s, c = re.subn(r'(id: "%s",\n(?:(?!\n      \},).)*?mapsUrl: ")([^"]*)"' % k, sub, s, count=1, flags=re.S)
    n += c
    if not c:
        print('missing', k)
open('src/data/cities.ts', 'w').write(s)
print(n)
