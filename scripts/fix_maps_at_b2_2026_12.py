#!/usr/bin/env python3
"""Austria batch 2 (2026-12-07): Google Maps check of the 47 new sight links (chrome localStorage gmAT2). Links that opened
a list or nothing now open the one place, each re-opened and confirmed by title and address (gmAT2c-f). Squares and streets
open a building on them: Straubingerplatz the Straubinger hotel, Lienz Hauptplatz the Liebburg (town hall), Feldkirch
Marktgasse the Johanniterkirche (Marktgasse 1). Winter closures shown as '임시 휴업' are seasonal and left as they are;
Riegersburg Castle shows '폐업함' but its official site gives the 2027 season from 20 March. Run once from the repo root."""
import base64, re, struct, urllib.parse

B = 'https://www.google.com/maps/search/?api=1&query='
P = {  # id: (search text, feature id)
    'seefeld-h3': ('Bergbahnen Rosshütte', '0x479d117519f1e735:0x569e30a99189b838'),
    'mayrhofen-h3': ('Mayrhofen Bahnhof', '0x4777dd37808619f1:0xc4ba3ea0970cd9c'),
    'mariazell-h2': ('Bahnhof Mariazell', '0x477206b9ce616edb:0x494304120d05ecca'),
    'mariazell-h3': ('Mariazeller Bürgeralpe', '0x477206cc1df2a223:0xa250be2fd4c8a022'),
    'schladming-h1': ('Planai Schladming Bergbahn', '0x477125169e3aafbd:0x1938fe53d719bcb7'),
    'schladming-h2': ('Dachstein-Gletscherbahn', '0x47713028004d2be1:0x906f26b5de64e986'),
    'bad-gastein-h4': ('Stubnerkogelbahn', '0x477730ebbcda74ff:0x4acb9af554dcddd7'),
    'feldkirch-h1': ('Schattenburg Feldkirch', '0x479b3998fdbb74c3:0x4adadd9596679d77'),
    'villach-h4': ('Villacher Alpenstraße Mautstelle', '0x477a7f517589b0af:0x1177df35b4573f37'),
    'velden-h1': ('Schloss Velden', '0x477078dd3c6f7cdf:0x8217add5d84dfa03'),
    'velden-h3': ('Wörthersee Schifffahrt Anlegestelle Velden', '0x477078dd4f513e35:0x2217622311605002'),
}
Q = {
    'semmering-h2': 'Hirschenkogel Kabinenbahn Semmering',
    'bad-gastein-h2': 'Hotel Straubinger Bad Gastein',
    'lienz-h2': 'Liebburg Lienz',
    'feldkirch-h2': 'Johanniterkirche Feldkirch Marktgasse',
    'villach-h3': 'Burgruine Landskron Villach',
    'heiligenblut-h1': 'Wallfahrtskirche Heiligenblut am Großglockner',
    'heiligenblut-h2': 'Kaiser-Franz-Josefs-Höhe Großglockner',
}


def pid(h):
    a, b = (int(x, 16) for x in h.split(':'))
    return base64.urlsafe_b64encode(b'\x0a\x12\x09' + struct.pack('<Q', a) + b'\x11' + struct.pack('<Q', b)).decode().rstrip('=')


s = open('src/data/cities.ts').read()
for k in [*P, *Q]:
    url = B + urllib.parse.quote(P[k][0]) + '&query_place_id=' + pid(P[k][1]) if k in P else B + urllib.parse.quote(Q[k])
    s, c = re.subn(r'(id: "%s",\n(?:(?!\n      \},).)*?mapsUrl: ")([^"]*)"' % k, lambda m: m[1] + url + '"', s, count=1, flags=re.S)
    assert c == 1, k
open('src/data/cities.ts', 'w').write(s)
print(len(P) + len(Q), 'links')
