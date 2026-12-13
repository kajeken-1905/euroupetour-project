"""Sweden Google Maps check (2026-12-13), parts 1-3 (330 of 436 sights and shops): links that opened a list,
nothing or the wrong place now open one place, each re-opened to confirm (name and address). Squares Google has
no single place for point at the building on them. The Norrköping industrial landscape link opened Dospace
(permanently closed), so it now opens the Museum of Work in the old mill on Laxholmen.
Run from the repo root: PYTHONPATH=scripts python3 scripts/fix_maps_se_2026_12.py"""
import re
from fix_maps_it_b1_2026_12 import url

D = 'src/data/'
P = {
    'stockholm-h13': ('Kungsträdgården', '0x465f9d596f2c0e6b:0xc80b35f8b595db02'),
    'vaxholm-h3': ('Grinda naturreservat', '0x46f57d0ffe1d2fc1:0xbc9221ea5ab17497'),
    'sigtuna-h1': ('Sigtuna rådhus Stora Gatan', None),
    'sigtuna-h2': ('Mariakyrkan Olofsgatan 4 Sigtuna', '0x465fba56ec379625:0x1b4b780be9e51430'),
    'gothenburg-h9': ('Slottsskogen', '0x464ff33fc853ca63:0x22cfbc8c5e644e5f'),
    'malmo-h10': ('Slottsparken Malmö', '0x4653a1299120f271:0x8c278c6b3a645f9d'),
    'simrishamn-h2': ('Glimmingehus', '0x46545dacd2e1fe11:0x6f49cb717eee5309'),
    'kalmar-h5': ('Kosta Glasbruk', '0x46570615689eaaab:0x1be56fe881286422'),
    'vaxjo-h4': ('Kosta Glasbruk', '0x46570615689eaaab:0x1be56fe881286422'),
    'vaxjo-h2': ('Smålands museum Växjö', '0x465723ed739596e9:0xc88eac3c8bfc42e'),
    'vaxjo-h3': ('Teleborgs slott', '0x46572300381fa8e5:0xb6e93c753e00a23f'),
    'jonkoping-h4': ('Brahehus', '0x465a385476e201e9:0x98e48f88344bfc25'),
    'linkoping-h2': ('Gamla Linköping', '0x46596f6a701f26c7:0x59c159529d837111'),
    'linkoping-h5': ('Arbetets museum Norrköping', None),
    'vadstena-h4': ('Rökstenen', '0x465bccf6039aa34f:0xef027be8c3dcf25d'),
    'karlskrona-h2': ('Fredrikskyrkan Karlskrona', None),
    'uppsala-h7': ('Gustavianum', '0x465fcbf14d671911:0xb99de3702126cc81'),
    'falun-h3': ('Lugnet Falun', '0x46677015767cb509:0xc7e05fdeeee0de73'),
    'vasteras-h4': ('Anundshög', '0x465e674678650b3f:0x890495470db686d1'),
    'kiruna-h4': ('LKAB Visitor Centre Kiruna', '0x45d0ba7ed313efc1:0x83396aaa0c2d6a77'),
    'abisko-h3': ('Kungsleden Abisko', '0x45da455a886e0ee7:0x9a9212de2c0ab4ed'),
    'are-h3': ('Tännforsen', '0x466de6fb5641d2ab:0xd656df65ae7dce40'),
    'jokkmokk-h3': ('Polcirkeln Jokkmokk', '0x45d7b7b05549a69f:0x312b9ba60c2f5d58'),
}
OBJ = {  # places-part4.ts object entries
    'sto-bk-1': ('Vete-Katten Stockholm', '0x465f9d67318d2509:0xff3e7c394d3f62e7'),
    'sto-cf-2': ('Café Pascal Stockholm', '0x465f77f743aac9cb:0xc16f1d3ee86dc04e'),
}
PL = {'kiruna-fine_dining-1': ('ICEHOTEL Restaurant', '0x45d0c76b47a4b927:0x33c992d4c391f9ee')}


def rd(f):
    return open(D + f, encoding='utf-8').read()


def wr(f, s):
    open(D + f, 'w', encoding='utf-8').write(s)


s = rd('cities.ts')
for k, (q, h) in P.items():
    u = url(q, h)
    s, c = re.subn(r'(id: "%s",\n(?:(?!\n      \},).)*?mapsUrl: ")([^"]*)"' % k, lambda m: m[1] + u + '"', s, count=1, flags=re.S)
    assert c == 1, k
wr('cities.ts', s)

s = rd('places-part4.ts')
for k, (q, h) in OBJ.items():
    u = url(q, h)
    s, c = re.subn(r"(id: '%s',\n(?:(?!\n  \},).)*?mapsUrl: ')([^']*)'" % k, lambda m: m[1] + u + "'", s, count=1, flags=re.S)
    assert c == 1, k
wr('places-part4.ts', s)

t = rd('places-se-extra.ts')
for k, (q, h) in PL.items():
    u = url(q, h)
    line = re.search(r"place\('%s',[^\n]*\)" % re.escape(k), t)[0]
    if 'mapsUrl:' in line:
        new = re.sub(r"mapsUrl: '[^']*'", "mapsUrl: '%s'" % u, line)
    elif line.endswith('})'):
        new = line[:-2].rstrip() + ", mapsUrl: '%s' })" % u
    else:
        new = line[:-1] + ", { mapsUrl: '%s' })" % u
    t = t.replace(line, new)
wr('places-se-extra.ts', t)
print(len(P) + len(OBJ) + len(PL), 'links fixed')
