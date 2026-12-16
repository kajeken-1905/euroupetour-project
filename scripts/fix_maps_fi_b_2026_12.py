"""Finland Google Maps check (2026-12-16), part 2: the remaining 198 shops and the 81 new sights of the 28 new
Finnish cities (batches 1 and 2). Links that opened a list, nothing or a wrong place now open one place, each
re-opened to confirm (name and address). Puu-Nurmes, the wooden old town, has no single place on Google, so it points
at the Kirkkokatu school on its main street. Shops: all 198 opened the right place except three that opened a list.

Removed: the Fell Lapland Nature Centre in Hetta (hetta-h1). Google shows it closed for good, and Metsähallitus
ended its customer service on 11 November 2026 (Lapin Kansa, ePressi release of Enontekiö municipality).
Run from the repo root: PYTHONPATH=scripts python3 scripts/fix_maps_fi_b_2026_12.py"""
import os
import re

import add_es_b1_cities as ES
from fix_maps_it_b1_2026_12 import url

D = 'src/data/'
P = {
    'espoo-h4': ('Hvitträsk', '0x468df2b7a528be45:0x9e1d013d10801ce4'),
    'hetta-h2': 'Pallas-Yllästunturi National Park Hetta-Pallas trail',
    'kajaani-h2': ('Kajaani Church', '0x46825b01ff069875:0x81ab322472d21f2a'),
    'kuhmo-h1': 'Juminkeko Kuhmo',
    'lieksa-h2': ('Ruunaa Outdoor Center', '0x469d00365c6bd533:0xb3785e028f832e19'),
    'ilomantsi-h1': ('Parppeinvaara Bardic Village', '0x469c1afcb35ebf71:0x6f1ad76efddf5e3e'),
    'jakobstad-h1': 'Skata Pietarsaari',
    'kokkola-h2': ('Englandsparken', '0x468748ecf46857ef:0x5ca2b77496c4bb21'),
    'kokkola-h3': ('K.H. Renlund Museum', '0x46874892e04c7017:0x1b83540f9b29ccb7'),
    'hamina-h1': ('Hamina Fortress', '0x46910f9c2988c2db:0x737793692d71806b'),
    'hamina-h3': ('St. John Church Hamina', '0x46910fce4d19e793:0xad4195ca9b05c06a'),
    'kouvola-h1': ('Verla Groundwood and Board Mill', '0x469049dc55a9dc75:0xe8259c680ef6254a'),
    'kouvola-h2': 'Lapinsalmi suspension bridge Repovesi',
    'heinola-h2': ('Heinola Church', '0x469029c9cfa028a1:0x124fcd43a38a3663'),
    'eckero-h2': ('Käringsund', '0x468abd14ae5f5ffb:0x5584384a0e2e6520'),
    'seinajoki-h1': 'Lakeuden Risti Church Seinäjoki',
    'seinajoki-h2': 'Seinäjoki Town Hall Kirkkokatu 6',
    'iisalmi-h3': ('Iisalmi New Church', '0x46839dfc0522d38d:0x5026dcf16776c60'),
    'punkaharju-h1': 'Punkaharju Ridge esker',
    'punkaharju-h3': ('Hotel Punkaharju', '0x469a36d3e7f51bb7:0xb7e16f8300ec5aac'),
    'tornio-h2': 'Tornio Church Tornio',
    'salla-h1': ('Salla National Park', '0x442c47ef94ab5a25:0x48716bf1ae28473d'),
    'salla-h2': ('Salla Reindeer Park', '0x442c3f5f41046f35:0xc2246d37676efd'),
    'salla-h3': 'Salla Museum of War and Reconstruction',
    'loviisa-h3': ('Strömfors Iron Works', '0x46919856afff6a0f:0xd5460c290351aae8'),
    'nurmes-h2': ('Puu-Nurmes Kirkkokatu', '0x469cd3edbd489317:0x5522eb4b37348eb3'),
}
PL = {
    'vaasa-fine_dining-4': "Illyrians Vaasa",
    'mikkeli-fine_dining-3': 'Restaurant August Mikkeli',
    'mikkeli-bakery-2': ('Ramin Konditoria Hallituskatu 7', '0x469aa175d6155069:0xcbe64216a1428067'),
}


def rd(f):
    return open(D + f, encoding='utf-8').read()


def wr(f, s):
    open(D + f, 'w', encoding='utf-8').write(s)


s = rd('cities.ts')
for k, q in P.items():
    u = url(*q) if isinstance(q, tuple) else url(q)
    s, c = re.subn(r'(id: "%s",\n(?:(?!\n      \},).)*?mapsUrl: ")([^"]*)"' % k, lambda m: m[1] + u + '"', s, count=1, flags=re.S)
    assert c == 1, k
wr('cities.ts', s)

t = rd('places-fi-extra.ts')
for k, q in PL.items():
    u = url(*q) if isinstance(q, tuple) else url(q)
    line = re.search(r"place\('%s',[^\n]*\)" % re.escape(k), t)[0]
    if 'mapsUrl:' in line:
        new = re.sub(r"mapsUrl: '[^']*'", "mapsUrl: '%s'" % u, line)
    elif line.endswith('})'):
        new = line[:-2].rstrip() + ", mapsUrl: '%s' })" % u
    else:
        new = line[:-1] + ", { mapsUrl: '%s' })" % u
    t = t.replace(line, new)
wr('places-fi-extra.ts', t)

# Hetta: the nature centre is gone; the trail and the church stay.
ES.VF = 'visit-nordic.ts'
ES.remove_sight('hetta-h1')
it = rd('itinerary-north.ts')
old = '  hetta: {"days": [["", 1, 3]],'
assert old in it
wr('itinerary-north.ts', it.replace(old, '  hetta: {"days": [["", 3]],'))
if os.path.exists('public/highlights/hetta-1.jpg'):
    os.remove('public/highlights/hetta-1.jpg')
cr = open('scripts/landmark_photo_credits.txt', encoding='utf-8').read().split('\n')
open('scripts/landmark_photo_credits.txt', 'w', encoding='utf-8').write('\n'.join(x for x in cr if 'hetta-1.jpg' not in x))
print(len(P) + len(PL), 'links fixed, hetta-h1 removed')
