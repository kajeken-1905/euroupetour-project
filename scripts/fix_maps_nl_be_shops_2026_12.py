"""Netherlands and Belgium shops Google Maps check (2026-12-21), 170 shops. Links that opened a list now open the one
place, each re-opened to confirm name and address. Removed ('폐업함' on Google, no recent sign of them open):
Coffee & Coconuts (Amsterdam), Man Met Bril Koffie (Rotterdam), The Coffee Company Korte Poten (The Hague),
Kim's Kitchen (Ghent). Removed because another business now trades at the address: Vero Caffè (Bruges, now Willa
Brunch & Coffee) and Buchbar (Antwerp, now Lit. Book Bar). Café Vooruit renamed to the arts centre's current name.
Winter '임시 휴업' kept (Miss Korea BBQ, Café Theatre).
Run from the repo root: PYTHONPATH=scripts python3 scripts/fix_maps_nl_be_shops_2026_12.py"""
import re

from fix_maps_it_b1_2026_12 import url

PL = {
    'src/data/places-nl-extra.ts': {
        # the café is on the ground floor of Hotel âme; Google only has the hotel
        'rotterdam-cafe-4': 'Hotel âme Eendrachtsweg 19 Rotterdam',
        'utrecht-fine_dining-1': ('Restaurant Karel 5', '0x47c66ffd9cf7a99f:0x7b618bd583007706'),
        'utrecht-cafe-2': ('Koffie Leute Record Store', '0x47c6652351514a3d:0x2cd1a08c081e354c'),
        'delft-bakery-5': 'The English Bakery Delft',
    },
    'src/data/places-be-extra.ts': {
        'ghent-bakery-2': ('Joost Arijs', '0x47c3714f2326b77d:0x35bd7986456161d0'),
        'ghent-cafe-4': ('Viernulvier Café', '0x47c3714fe57da825:0x2229612f982581f5'),
        'mechelen-fine_dining-2': 'Graspoort Mechelen',
    },
}
GONE = {
    'src/data/places-nl-extra.ts': ['rotterdam-cafe-1', 'the-hague-cafe-3'],
    'src/data/places-be-extra.ts': ['bruges-cafe-1', 'ghent-korean-1', 'antwerp-cafe-3'],
}

for F in PL:
    t = open(F, encoding='utf-8').read()
    for k, q in PL[F].items():
        u = url(*q) if isinstance(q, tuple) else url(q)
        line = re.search(r"  place\('%s',[^\n]*\n" % re.escape(k), t)[0].rstrip('\n')
        if 'mapsUrl:' in line:
            new = re.sub(r"mapsUrl: '[^']*'", "mapsUrl: '%s'" % u, line)
        elif line.rstrip(',').endswith('})'):
            body = line.rstrip(',')
            new = body[:-2].rstrip() + ", mapsUrl: '%s' })" % u + (',' if line.endswith(',') else '')
        else:
            body = line.rstrip(',')
            new = body[:-1] + ", { mapsUrl: '%s' })" % u + (',' if line.endswith(',') else '')
        t = t.replace(line, new)
    for k in GONE[F]:
        t = re.sub(r"  place\('%s',[^\n]*\n" % re.escape(k), '', t)
    t = t.replace(
        "'Café Vooruit', 'Sint-Pietersnieuwstraat 23, 9000 Gent', '아르데코 건물 문화센터 부르위트의 대형 카페 겸 레스토랑.', 'Large cafe-restaurant in the Art Deco Vooruit arts centre.'",
        "'Viernulvier Café', 'Sint-Pietersnieuwstraat 23, 9000 Gent', '아르데코 건물 문화센터 비르뉠비르(옛 부르위트)의 대형 카페 겸 레스토랑.', 'Large cafe-restaurant in the Art Deco Viernulvier arts centre (formerly Vooruit).'",
    )
    open(F, 'w', encoding='utf-8').write(t)

# object-style entries
F = 'src/data/places-part2.ts'
t = open(F, encoding='utf-8').read()
t = t.replace(
    "mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Maison+Dandoy+Brussels'",
    "mapsUrl: '%s'" % url('Maison Dandoy - Grand Place', '0x47c3c478cd2fa343:0xbb6134aa77ae80da'),
)
open(F, 'w', encoding='utf-8').write(t)
F = 'src/data/places-part1.ts'
t = open(F, encoding='utf-8').read()
t = re.sub(r"  \{\n    id: 'ams-cf-3',\n.*?\n  \},\n", '', t, count=1, flags=re.S)
open(F, 'w', encoding='utf-8').write(t)
print('done')
