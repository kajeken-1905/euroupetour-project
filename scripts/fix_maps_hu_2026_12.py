#!/usr/bin/env python3
"""Hungary (2026-12-08): Google Maps check of all 153 sights and 220 places (chrome localStorage gmHU). Links that opened a
list or nothing now open the one place, each re-opened and confirmed by title and address (gmHUc-f). Squares and streets
open a place on them: Kőszeg Jurisics tér the town hall, Tokaj Kossuth tér the town hall (Rákóczi út 54), Győr Dunakapu tér
its market. Winter closures shown as '임시 휴업' are seasonal and left as they are. Removed in places-hu-extra.ts:
Heitzmann Cukrászda (Sárospatak, '폐업함') and VIRTU Restaurant (filed under Visegrád; it is at MOL Campus, Budapest).
Run once from the repository root."""
import base64, re, struct, urllib.parse

B = 'https://www.google.com/maps/search/?api=1&query='
P = {  # id: (search text, feature id)
    'budapest-h10': ('Citadella Budapest', '0x4741dd0010333767:0x16f1ecd6c3be9b14'),
    'budapest-h4': ('Hősök tere', '0x4741db87f9f12169:0x34417cbcba48293f'),
    'budapest-h3': ('Széchenyi Thermal Bath', '0x4741db8605675577:0xcbc0c308b68d2412'),
    'szentendre-h6': ('Szamos Marcipán Szentendre', '0x4741d7189542a50f:0x44e38df1586e4658'),
    'szentendre-h4': ('Templom tér Szentendre', '0x4741d7f0d887895f:0x116133a43da68023'),
    'szentendre-h5': ('Skanzen Szentendre', '0x4741d5fa8b22bbb3:0xd368184a556febb0'),
    'gyor-h3': ('Dunakapu téri piac Győr', '0x476bbf479ec5fb71:0x7afe5949ac0b610d'),
    'gyor-h4': ('Rába Quelle Győr', '0x476bbf0066073e2b:0xd0a0a081d1582714'),
    'sopron-h6': ('Fertőrákosi Kőfejtő és Barlangszínház', '0x476c3c3948bacf09:0x683cd478f392b699'),
    'debrecen-h6': ('Debreceni Református Kollégium', '0x47470f7d7b951035:0xae896a6b1754d16'),
    'debrecen-h5': ('Aquaticum Debrecen', '0x47470ded0bf00653:0xff76a2a16b8972ba'),
    'pecs-h5': ('Széchenyi tér Pécs', '0x4742b103cb90a1cd:0xe4c8f1de02eb8e4f'),
    'pecs-h3': ('Cella Septichora Pécs', '0x4742b1eeb0fad975:0x61923daad5129c6c'),
    'villany-h4': ('Harkány Spa', '0x475d4830ff2fa9a5:0x6b244954ff2c1ea'),
    'szeged-h1': ('Votive Church Szeged', '0x4744886fcae1ca23:0x86ed62035d959c3'),
    'szeged-h6': ('Alsóvárosi ferences templom Szeged', '0x47448900428b44b3:0x84abb2c8073b3354'),
    'kalocsa-h3': ('Paprika Múzeum Kalocsa', '0x4742573ec20c2b23:0x36824187918fd5da'),
    'matra-h1': ('Kékestető', '0x47405e8328ce494d:0xcc6d83a5d9ae6cae'),
    'holloko-h1': ('Hollókő Old Village', '0x4740173e30dc7daf:0xfc32d5a8fbb1f1e4'),
    'aggtelek-h1': ('Baradla-barlang Aggtelek', '0x473f9f11a51aaef7:0xd43e786037d74684'),
    'miskolc-h4': ('LÁEV kisvasút állomás Lillafüred', '0x47409dd45f128105:0x6bade3215d1309fc'),
    'tihany-h2': ('Pisky sétány Tihany', '0x4769bdbe40da56c1:0xa224930227d1d5d'),
    'veszprem-h4': ('Porcelanium Herend', '0x47699d74eb297e09:0x3ecccdd525455ec7'),
    'balatonfured-h4': ('Balatonfüred Hajóállomás', '0x4769bd07aa7e4ea9:0x95482bd1444ffaf9'),
    'sumeg-h2': ('Church of the Ascension Sümeg', '0x476917b50a469ba1:0x9fae4e4b073a82ce'),
    'heviz-h3': ('Festetics Palace Keszthely', '0x47691d60f4ac93eb:0x4069bfd05a087b9e'),
}
Q = {
    'koszeg-h2': 'Kőszeg Városháza Jurisics tér',
    'tokaj-h1': 'Tokaj Városháza',
    'szekesfehervar-h2': 'Székesfehérvár Városháza',
    'szekesfehervar-h4': 'Bory-vár Székesfehérvár',
    'veszprem-h1': 'Veszprém Castle Hill Heroes Gate',
    'keszthely-h3': 'Keszthely Hajóállomás',
    'villany-h2': 'Villánykövesd Hungary',
}
PL = {  # places: id -> (search text, feature id or None)
    'eger-cafe-1': ('Görög Kávézó Eger', '0x47408d9a2be0395d:0xc5afba66fe94ebd'),
    'gyor-fine_dining-2': ('Komédiás Étterem Győr', None),
    'balatonfured-fine_dining-3': ('Csopaki Resti', None),
    'balatonfured-bakery-1': ('Bergmann Cukrászda Balatonfüred', '0x4769bd0c69ae9ebd:0xe54f67ee184ca1b7'),
    'balatonfured-bakery-4': ('Bergmann Confectionery Tea and Coffee', '0x4769bd0faf0e99a3:0x86eaeb3bcec1c0ed'),
    'balatonfured-cafe-1': ('Loom Café Balatonfüred', None),
    'miskolc-bakery-1': ('L&L vadkovászos pékműhely Miskolc', '0x4740a112e7ef3a1d:0x37403c9192c4af1a'),
    'kalocsa-fine_dining-5': ('Nyárfa vendéglő Kalocsa', None),
    'godollo-bakery-1': ('Solier Cafe Gödöllő', '0x4741c9255d1a28d9:0xd9eeb2c5af121a01'),
}


def pid(h):
    a, b = (int(x, 16) for x in h.split(':'))
    return base64.urlsafe_b64encode(b'\x0a\x12\x09' + struct.pack('<Q', a) + b'\x11' + struct.pack('<Q', b)).decode().rstrip('=')


def url(q, h):
    return B + urllib.parse.quote(q) + ('&query_place_id=' + pid(h) if h else '')


s = open('src/data/cities.ts').read()
for k in [*P, *Q]:
    u = url(*P[k]) if k in P else url(Q[k], None)
    s, c = re.subn(r'(id: "%s",\n(?:(?!\n      \},).)*?mapsUrl: ")([^"]*)"' % k, lambda m: m[1] + u + '"', s, count=1, flags=re.S)
    assert c == 1, k
open('src/data/cities.ts', 'w').write(s)

n = 0
for f in ['src/data/places.ts', 'src/data/places-hu-extra.ts']:
    t = open(f).read()
    for k, (q, h) in PL.items():
        m = re.search(r"place\('%s',[^\n]*\)" % re.escape(k), t)
        if not m:
            continue
        line = m[0]
        u = url(q, h)
        if 'mapsUrl:' in line:
            new = re.sub(r"mapsUrl: '[^']*'", "mapsUrl: '%s'" % u, line)
        elif line.endswith('})'):
            new = line[:-2].rstrip() + ", mapsUrl: '%s' })" % u
        else:
            new = line[:-1] + ", { mapsUrl: '%s' })" % u
        t = t.replace(line, new)
        n += 1
    open(f, 'w').write(t)
assert n == len(PL), n
print(len(P) + len(Q), 'sight links,', n, 'place links')
