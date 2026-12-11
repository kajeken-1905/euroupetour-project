"""Norway Google Maps check (2026-12-12): sight and shop links that opened a list or nothing now open one place,
each re-opened to confirm. Spaceship Aurora (Andøya) closed for good, so it is removed; Restaurant 1877 (Bergen) and
Kafe Pause (Odda) show as permanently closed. Krossobanen (Rjukan) has been stopped since June 2024 for repairs: kept as
a long closure and taken out of the itinerary. Balestrand's city point was ~50 km off (fixed in cities.ts by hand).
Run from the repo root: PYTHONPATH=scripts python3 scripts/fix_maps_no_2026_12.py"""
import re
from fix_maps_it_b1_2026_12 import url

D = 'src/data/'
# sight id -> (query, place hex or None)
P = {
    'oslo-h6': ('MUNCH Edvard Munchs plass 1 Oslo', None),
    'tonsberg-h5': ("World's End Tjøme", '0x4646bd880a5f7711:0x240770db7f5c4156'),
    'halden-h3': ('Rød herregård Halden', None),
    'lillehammer-h4': ('Storgata 2615 Lillehammer', None),
    'kristiansand-h2': ('Fiskebrygga Kristiansand', '0x46380339b88db56f:0x8b333ca3502757ef'),
    'arendal-h2': ('Pollen Arendal', '0x464794dd90d5673b:0x94a0db671063f42f'),
    'bergen-h3': ('Fisketorget, Bergen', None),
    'bergen-h5': ('KODE Permanenten Nordahl Bruns gate 9 Bergen', None),
    'eidfjord-h1': ('Vøringsfossen', '0x463e5fb3c511f01f:0x922df9ae6d08d909'),
    'tromso-h7': ('Ølhallen Mack Tromsø', None),
    'tromso-h3': ('Tromsø Havn Prostneset', '0x45c4c57202be3515:0x13c2fad89a39c3ca'),
    'tromso-h10': ('Sommarøy island Troms', None),
    'senja-h3': ('Segla fjell Senja', None),
    'lofoten-h6': ('Reinebringen', '0x45de3cba1172f3ad:0xe1ded886fea5ded2'),
    'vesteralen-h4': ('Bleiksanden Bleik', None),
    'vesteralen-h5': ('Bukkekjerka rasteplass Andøy', None),
    'honningsvag-h1': ('Nordkapphallen', None),
    'kirkenes-h1': ('Snow Resort Kirkenes', '0x45cb4f72b09eb325:0x949074e2ce426bd0'),
    'alesund-h5': ('Atlanterhavsparken Ålesund', '0x4616d984bfa7c7fd:0xe1540eb0a0684918'),
    'alesund-h3': ('Giske kyrkje', None),
    'flam-h5': ('Stegastein utsiktspunkt', '0x463e172f17b79511:0x5f275cc44d9446d2'),
    'loen-h1': ('Loen Skylift', '0x46167dc69c397481:0x4e7f63ec074dd230'),
    'geiranger-h2': ('Seven Sisters Waterfall Geirangerfjord', None),
    'geiranger-h3': ('Dalsnibba Skywalk', None),
    'andalsnes-h1': ('Romsdalsgondolen Jernbanegata 1 Åndalsnes', None),
    'stavanger-h8': ('Fargegaten Stavanger', None),
    'trondheim-h4': ('Bryggene Trondheim Kjøpmannsgata', None),
    'andalsnes-h2': ('Rampestreken', '0x4614097dd9888e57:0x44dcc93761c15fcc'),
    'andalsnes-h3': ('Kylling bru Verma', None),
    'kristiansund-h3': ('Norsk Klippfiskmuseum Kristiansund', '0x4613db34a71afb3f:0x70fac0be57290544'),
}
# shop id -> (query, place hex or None)
PL = {
    'tromso-fine_dining-2': ('Hildr Gastro Bar Tromsø', None),
    'voss-cafe-2': ('Skrot Kafé Voss', None),
    'roros-bakery-1': ('Trygstad bakeri Røros', None),
    'lofoten-cafe-2': ('Klatrekafeen Henningsvær', None),
    'lofoten-cafe-4': ('Chocolateroom Leknes', '0x45de135e96a2ddf1:0xad036bbb6ac92e66'),
    'kongsberg-bakery-1': ('Lågen Bakeri Kongsberg', None),
    'kongsberg-bakery-2': ('Lampeland Bakeri Kongsberg', None),
    'tonsberg-fine_dining-4': ('Kverneriet Tønsberg', None),
    'arendal-bakery-1': ('Mikrobageriet Kloppene Arendal', None),
    'arendal-bakery-3': ('Baker Jørgensen Torvet Arendal', '0x464794e7816cbceb:0xa6b8c43148a2eaa2'),
    'arendal-cafe-3': ('Koselig Café Arendal', None),
    'loen-fine_dining-1': ('Hoven Restaurant Loen Skylift', None),
    'andalsnes-fine_dining-3': ('Bakgården Thai Åndalsnes', None),
    'andalsnes-cafe-1': ('Vollan Cafe Åndalsnes', None),
    'alta-fine_dining-1': ('Aurora Grill Alta', None),
    'longyearbyen-cafe-2': ('Fruene Longyearbyen', None),
    'senja-fine_dining-3': ('Skreien Spiseri Gryllefjord', None),
    'honningsvag-fine_dining-3': ('Soi 9 Restaurant & Bar Sjøgata 6 Honningsvåg', None),
    'kirkenes-fine_dining-1': ("Johnny's lunch bar Kielland Torkildsens gate 7 Kirkenes", None),
    'lom-bakery-1': ('Bakery in Lom AS', None),
}
GONE_PLACES = ['bergen-fine_dining-1', 'odda-cafe-2']
KROSS = ("  'rjukan-h2': v(0, 0, { s: 'https://snl.no/Krossobanen', n: '2024년 6월 철도 감독청 점검에서 결함이 나와 운행이 "
         "멈췄고, 수리·개량 중입니다. 다시 여는 날짜는 아직 발표되지 않았습니다.|Stopped in June 2024 after the rail "
         "authority found faults at inspection; it is being repaired and upgraded, with no reopening date announced yet.', z: true }),\n")


def rd(f):
    return open(D + f, encoding='utf-8').read()


def wr(f, s):
    open(D + f, 'w', encoding='utf-8').write(s)


def main():
    s = rd('cities.ts')
    for k, (q, h) in P.items():
        u = url(q, h)
        s, c = re.subn(r'(id: "%s",\n(?:(?!\n      \},).)*?mapsUrl: ")([^"]*)"' % k, lambda m: m[1] + u + '"', s, count=1, flags=re.S)
        assert c == 1, k
    m = re.search(r'\n      \{\n        id: "vesteralen-h3",\n.*?\n      \},?', s, re.S)
    s = s[:m.start()] + s[m.end():] if m[0].endswith('},') else s[:m.start()].rstrip(',') + s[m.end():]
    wr('cities.ts', s)

    s = rd('visit-nordic.ts')
    s, n = re.subn(r"^  'vesteralen-h3': v\(.*\),\n", '', s, flags=re.M)
    assert n == 1
    s, n = re.subn(r"^  'rjukan-h2': v\(.*\),\n", KROSS, s, flags=re.M)
    assert n == 1
    wr('visit-nordic.ts', s)

    s = rd('geo.ts')
    s, n = re.subn(r"^  'vesteralen-h3': .*\n", '', s, flags=re.M)
    wr('geo.ts', s)

    # itineraries count sights by position: Vesterålen loses its 3rd sight, Rjukan's 2nd stays listed but closed
    s = rd('itinerary-north.ts')
    for old, new in [
        ('  rjukan: {"days": [["", 1, 2, 3]], "trips": [["가우스타토펜|Gaustatoppen", 4]]},',
         '  rjukan: {"days": [["", 1, 3]], "trips": [["가우스타토펜|Gaustatoppen", 4]]},'),
        ('  vesteralen: {"days": [["", 2, 3]], "trips": [["고래 사파리|Whale safari", 1], ["블레이크·관광 도로|Bleik & scenic route", 4, 5]]},',
         '  vesteralen: {"days": [["", 2]], "trips": [["고래 사파리|Whale safari", 1], ["블레이크·관광 도로|Bleik & scenic route", 3, 4]]},'),
    ]:
        assert s.count(old) == 1, old
        s = s.replace(old, new)
    wr('itinerary-north.ts', s)

    t = rd('places-no-extra.ts')
    for k in GONE_PLACES:
        t, n = re.subn(r"^  place\('%s',[^\n]*\n" % re.escape(k), '', t, flags=re.M)
        assert n == 1, k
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
    wr('places-no-extra.ts', t)
    print(len(P), 'sight links,', len(PL), 'place links, 1 sight and', len(GONE_PLACES), 'places removed')


if __name__ == '__main__':
    main()
