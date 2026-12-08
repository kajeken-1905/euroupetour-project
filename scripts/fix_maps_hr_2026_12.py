#!/usr/bin/env python3
"""Croatia (2026-12-08): Google Maps check of all 189 sights and 258 places (chrome localStorage gmHR). Links that opened a
list or nothing now open the one place, each re-opened and confirmed by title and address (gmHRc-c4). Streets and areas
open a place on them: Stradun the Church of St. Saviour at its Pile end, Tkalčićeva the Marija Jurić Zagorka statue,
Grisia the Artstronaut gallery (Grisia 26), Decumanus the Romanesque House, Marafor the Temple of Neptune, Plitvice's Lower Lakes entrance 1, Upper Lakes Great
Prštavac, the boardwalks Mali Prštavac. Winter closures shown as '임시 휴업' are seasonal and left as they are. Removed in
places-hr-extra.ts: Oš Kolač and Bobis-Riva (Split), both shown as permanently closed ('폐업함').
Run once from the repository root."""
import base64, re, struct, urllib.parse

B = 'https://www.google.com/maps/search/?api=1&query='
P = {  # id: (search text, feature id or None)
    'zagreb-h8': ('Lotrščak Tower Zagreb', '0x4765d6fd50f6d73b:0xc14a691a1bd2abdf'),
    'zagreb-h12': ('Tunel Grič', '0x4765d700050b661b:0xd6e894aa19ebb977'),
    'zagreb-h14': ('Strossmayerovo šetalište', None),
    'zagreb-h10': ('Marija Jurić Zagorka statue Zagreb', '0x4765d7027d246e6f:0x9ed89766d0739c8a'),
    'zagreb-h4': ('Trg bana Josipa Jelačića', '0x4765d6fdc3ad82b1:0xeb4b22854194dc34'),
    'krapina-h2': ('Church of St. Mary of Jerusalem Trški Vrh', '0x4765ed96bb1c7369:0x8caf5561c496ee5'),
    'rijeka-h1': ('Trsat Castle', '0x4764a0e003a70e4f:0x54e205831ad8f534'),
    'rijeka-h3': ('City Clock Tower Rijeka', '0x4764a0e241b5ec39:0x59597dd66ae9c921'),
    'opatija-h1': ('Opatija lungomare', '0x4764a9c1c8157ec5:0x1d9cb1dc95b61828'),
    'opatija-h4': ('Volosko Opatija', None),
    'dubrovnik-h2': ('Church of St. Saviour Dubrovnik', None),
    'dubrovnik-h17': ('Big Onofrio Fountain Dubrovnik', '0x134c7529f11514ad:0x916a242fbb540242'),
    'dubrovnik-h19': ('Monument of Ivan Gundulić', '0x134c0b33accc4f2d:0x3242b19738d3b329'),
    'dubrovnik-h11': ('Old Port of Dubrovnik', '0x134c0b33a6a36029:0xbb3c68c1faf80eba'),
    'dubrovnik-h1': ('Walls of Dubrovnik', '0x134c0b2d62b245e3:0xfa6609c0d1c3d30d'),
    'dubrovnik-h13': ('Banje Beach Dubrovnik', '0x134c0b0481cdcc95:0xc0616d18a0a9b769'),
    'dubrovnik-h14': ('Ston Walls', '0x134b97be5341ccd9:0xd5ad7fce56f6f806'),
    'cavtat-h2': ('Poluotok Rat Cavtat', '0x134c17e40dd4cf45:0xd4ed651393fadf1d'),
    'split-h7': ('Peristil Split', '0x13355dfe2f54e495:0x99845a352da6895b'),
    'split-h12': ('Bačvice Beach Split', '0x133560a984c2b8b9:0xbf1b505db2fb8eb6'),
    'split-h5': ('Trajektna luka Split', '0x13355e007045ca71:0x2b15971190151e2f'),
    'split-h14': ('Arheološki park Salona', None),
    'zadar-h5': ('Stari grad Zadar', '0x4761fb00218b0a61:0xff465b9ae9d8014c'),
    'zadar-h11': ('Church of St. Mary Zadar', '0x4761e4d5ca972fe7:0x630f1dead11ef70c'),
    'rovinj-h3': ('Harbour of Rovinj', '0x477cc0840711bd0b:0x501a40ff7cbf1cc3'),
    'rovinj-h8': ('Batana Eco-Museum', '0x477cc083bf8ce62f:0x1bdf4796e406ce69'),
    'rovinj-h2': ('Stari Grad Rovinj', '0x477cc0834c7b3be9:0x1443b4a08792e61a'),
    'rovinj-h7': ('Artstronaut Gallery Rovinj', '0x477cc1348ee3a5af:0xa2eca3f729bf22b'),
    'pula-h7': ('Rt Kamenjak Premantura', None),
    'porec-h2': ('The Romanesque House Poreč', '0x477c977419926097:0xc71187890a08c6cf'),
    'porec-h3': ('Temple of Neptune Poreč', None),
    'bol-h1': ('Zlatni Rat Bol', '0x134a8406687f534f:0xcfd969aec7954ea0'),
    'vis-h1': ('Blue Cave Biševo', '0x1335b9c101def485:0x16491631597f7ece'),
    'korcula-h6': ('Moreška Korčula', '0x134a502e4ddd49f1:0x18e00c794c1cc293'),
    'mljet-h3': ('Rimska palača Polače', '0x134bb5da4bbfca4b:0x2a36ffd26c36b1c9'),
    'trogir-h5': ('Sjeverna gradska vrata Trogir', '0x13356b000bde0591:0x9edd5af34dddbdff'),
    'trogir-h6': ('Zbirka umjetnina Kairos', '0x13356a1e409568f5:0xd771706f6d7b494e'),
    'trogir-h3': ('Trogir Promenade', '0x13356b99379e9cdd:0x68957547e41f0299'),
    'makarska-h1': ('Skywalk Biokovo', '0x134aefcaff285c03:0x73030f647db4050d'),
    'makarska-h2': ('Kačićev trg Makarska', '0x134aef325632c93b:0xf98056e773b10ca8'),
    'plitvice-h7': ('Plitvice Lakes Entrance 1', '0x476159bcfb6ccb8b:0x7561b4828eef9d78'),
    'plitvice-h6': ('Great Prštavac', '0x47615f6fe09b64d7:0xc78586f5a7cc8509'),
    'plitvice-h3': ('Mali Prštavac', '0x47615fc58e8fb7db:0x778aded5b069eff8'),
    'osijek-h3': ('Promenada Osijek', '0x475ce78b1b164f43:0xbe843b48d8412f5a'),
    'osijek-h4': ('Nature Park Kopački Rit', '0x475cdd255d9c916d:0x6734881dc1350d72'),
}
PL = {
    'zagreb-cafe-4': ('Botaničar Zagreb', None),
    'dubrovnik-fine_dining-2': ('Restaurant Kopun Dubrovnik', None),
    'zadar-fine_dining-3': ('Restaurant Niko Zadar', '0x4761f110075582bd:0xeba69806a12ad92f'),
    'zadar-cafe-1': ('Coffee & Cake Zadar', '0x4761fa6e64cd96b9:0x14ce9a4fb36fe83a'),
    'rovinj-cafe-4': ('Cinema Rovinj', '0x477cc1423a609a0b:0x16fd8746b60163d'),
    'rovinj-cafe-5': ('Viecia Batana Rovinj', None),
    'trogir-fine_dining-1': ('Restoran il Ponte Trogir', '0x13356b171756736b:0x9f63ec6552fa1834'),
    'plitvice-fine_dining-2': ('Degenija Restaurant', '0x47615715520f1e97:0x51c1b1db4090532f'),
    'pula-fine_dining-1': ('Ribarska Koliba restaurant Pula', '0x477cd35cc66026f1:0xd102c190d52b1092'),
    'pula-fine_dining-2': ('Batelina Banjole', None),
    'sibenik-fine_dining-3': ('Konoba Marenda Šibenik', '0x13352f7c443db935:0x4a4c91c2e8371ce3'),
    'korcula-fine_dining-2': ('Filippi Korčula', None),
    'zadar-cafe-3': ('Caffe 72 Zadar', None),
    'varazdin-bakery-3': ('Pekara Moni Varaždin', '0x476f5534250709bb:0xc292c8965e3ebd2'),
    'karlovac-cafe-3': ('Cafe MY CORNER Karlovac', '0x47643c2d17e204ef:0xdcc3b30cccc55a6f'),
    'rijeka-fine_dining-1': ('Nebo Restaurant Rijeka Hilton', None),
    'makarska-fine_dining-3': ('Restaurant Maritimo Makarska', '0x134aef601ed5779d:0xe9afbcb7c3efcfe6'),
}
DROP = ['split-bakery-3', 'split-cafe-1']


def pid(h):
    a, b = (int(x, 16) for x in h.split(':'))
    return base64.urlsafe_b64encode(b'\x0a\x12\x09' + struct.pack('<Q', a) + b'\x11' + struct.pack('<Q', b)).decode().rstrip('=')


def url(q, h):
    return B + urllib.parse.quote(q) + ('&query_place_id=' + pid(h) if h else '')


s = open('src/data/cities.ts').read()
for k, (q, h) in P.items():
    u = url(q, h)
    s, c = re.subn(r'(id: "%s",\n(?:(?!\n      \},).)*?mapsUrl: ")([^"]*)"' % k, lambda m: m[1] + u + '"', s, count=1, flags=re.S)
    assert c == 1, k
open('src/data/cities.ts', 'w').write(s)

f = 'src/data/places-hr-extra.ts'
t = open(f).read()
n = 0
for k, (q, h) in PL.items():
    m = re.search(r"place\('%s',[^\n]*\)" % re.escape(k), t)
    assert m, k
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
for k in DROP:
    t, c = re.subn(r"\n  place\('%s',[^\n]*\n" % re.escape(k), '\n', t, count=1)
    assert c == 1, k
open(f, 'w').write(t)
print(len(P), 'sight links,', n, 'place links,', len(DROP), 'removed')
