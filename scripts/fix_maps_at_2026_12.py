#!/usr/bin/env python3
"""Austria: every sight's and place's Google Maps link opened in Chrome (2026-12-07, 119 sights + 115 places).
Links that opened a result list, a street address or nothing now name one place.
P: place id of that place (sights: with the title T as search text); Q: a search text that opens one place by itself;
G: places (restaurants, cafés) that get a place id, keeping their name + address search text. Run once."""
import base64, re, struct, urllib.parse

P = {'vienna-h10': '0x476d079bf27e5ac1:0x66ef8a989f37deb8', 'vienna-h13': '0x476d079dcdc45f47:0xf832856f2ba3c0f6',
     'salzburg-h11': '0x477690636313dd1d:0x3a9939660a22d1e7', 'salzburg-h13': '0x477693e7f2ab6be5:0xc6a481b52d830f4d',
     'salzburg-h14': '0x4776badaa0086983:0xa80a9fcc6adb306b', 'innsbruck-h1': '0x479d6bfbc8328303:0x8d9302ea95bbd0e5',
     'innsbruck-h5': '0x479d693b608cb69b:0x359af66d7a3310ee', 'graz-h1': '0x476e358371f51b03:0xfe95d37bca58265',
     'graz-h5': '0x476e34fe10202115:0xd95efb863001268', 'hallstatt-h7': '0x477137d67bceda07:0x45962101f8d20ad3',
     'durnstein-h5': '0x47728444619c3031:0x8b655169ae9e552a', 'zell-am-see-h2': '0x477703029f17f47b:0x4488e164399d7bc4',
     'zell-am-see-h5': '0x4777b93d1333ee27:0x9f2090b56d7c0a9d', 'kitzbuhel-h2': '0x47764d715681d587:0x7079588f560818a1',
     'klagenfurt-h4': '0x47707413efdf59d7:0xe1845089c54edaef', 'bad-ischl-h2': '0x47714d26d6e7040d:0x319454af4b2fbf8d'}
T = {'vienna-h10': 'Albertina Wien', 'vienna-h13': 'Naschmarkt Wien', 'salzburg-h11': 'Mozart Wohnhaus Salzburg',
     'salzburg-h13': 'Untersbergbahn', 'salzburg-h14': 'Mozarthaus St. Gilgen', 'innsbruck-h1': 'Goldenes Dachl Innsbruck',
     'innsbruck-h5': 'Schloss Ambras Innsbruck', 'graz-h1': 'Schlossberg Graz', 'graz-h5': 'Schloss Eggenberg Graz',
     'hallstatt-h7': 'Seilbahn Krippenstein', 'durnstein-h5': 'Steinertor Krems', 'zell-am-see-h2': 'Schmittenhöhebahn',
     'zell-am-see-h5': 'Krimmler Wasserfälle', 'kitzbuhel-h2': 'Hahnenkammbahn Kitzbühel',
     'klagenfurt-h4': 'Strandbad Klagenfurt', 'bad-ischl-h2': 'Esplanade Bad Ischl'}
Q = {'vienna-h4': 'Universität Wien Hauptgebäude', 'vienna-h18': 'Wiener Zentralfriedhof', 'salzburg-h7': 'Sphaera Salzburg',
     'salzburg-h9': 'Mozart Geburtshaus Salzburg', 'hallstatt-h4': 'Dreifaltigkeitssäule Hallstatt',
     'innsbruck-h2': 'Nordkettenbahnen Innsbruck', 'alpbach-h3': 'Wiedersbergerhornbahn Alpbach',
     'durnstein-h4': 'Schiffsanlegestelle Dürnstein'}
G = {'vienna-bakery-2': '0x476d079aaffab4b9:0x45f10869e53f458f', 'vienna-cafe-2': '0x476d079c6e70ce23:0xdb83f04c896f79da',
     'salzburg-cafe-4': '0x477691684eb968a3:0xd3fa54d321e4e1e6', 'innsbruck-cafe-2': '0x479d6bfc957c39e5:0xa2e8d8a49b219797',
     'st-wolfgang-fine_dining-1': '0x4776b1e7bfdfebeb:0xea53e8d868de62c6'}
# 220 Grad left Chiemseegasse 5 (now Das Kaffeehaus by Hotel Melanie); its café by the Festspielhaus is the Rupertinum one.
ADDR = {'salzburg-cafe-4': ('Chiemseegasse 5, 5020 Salzburg', 'Wiener-Philharmoniker-Gasse 9, 5020 Salzburg')}
B = 'https://www.google.com/maps/search/?api=1&query='


def pid(h):
    a, b = (int(x, 16) for x in h.split(':'))
    return base64.urlsafe_b64encode(b'\x0a\x12\x09' + struct.pack('<Q', a) + b'\x11' + struct.pack('<Q', b)).decode().rstrip('=')


s = open('src/data/cities.ts').read()
n = 0
for k in [*P, *Q]:
    url = B + urllib.parse.quote(T[k]) + '&query_place_id=' + pid(P[k]) if k in P else B + urllib.parse.quote(Q[k])
    s, c = re.subn(r'(id: "%s",\n(?:(?!\n      \},).)*?mapsUrl: ")([^"]*)"' % k, lambda m: m[1] + url + '"', s, count=1, flags=re.S)
    n += c
    if not c:
        print('missing', k)
open('src/data/cities.ts', 'w').write(s)

f = 'src/data/places-at-extra.ts'
s = open(f).read()
for k, h in G.items():
    m = re.search(r"\n  place\('%s', '[^']*', '[^']*', '((?:[^'\\]|\\.)*)', '((?:[^'\\]|\\.)*)',[^\n]*" % k, s)
    if not m:
        print('missing', k)
        continue
    line, name, addr = m[0], m[1], m[2]
    if k in ADDR:
        line = line.replace(ADDR[k][0], ADDR[k][1])
        addr = ADDR[k][1]
    url = B + urllib.parse.quote(f'{name} {addr}'.replace("\\'", "'"), safe='') + '&query_place_id=' + pid(h)
    if line.endswith('}),'):
        line = line[:-4].rstrip() + f", mapsUrl: '{url}' }}),"
    else:
        line = line[:-2] + f", {{ mapsUrl: '{url}' }}),"
    s = s.replace(m[0], line)
    n += 1
open(f, 'w').write(s)
print(n)
