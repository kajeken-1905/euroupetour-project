"""Czech Google Maps check (2026-12-26~). Part 1: all 224 sights. Links that opened a list or "찾을 수 없음" now open one
place; Český Krumlov's old town goes to náměstí Svornosti, its rafting to a boat hire, Gočár's Hradec Králové to his
grammar school, Štramberk's houses to the square (was a coordinate). Kept: winter '임시 휴업'.
plzen-h4: Google marks Patton Memorial '폐업함'; it closed on 1 June 2026 and reopens in 2027 at Klatovská 19
(patton-memorial.cz, visitplzen.eu), so it is marked z: true in visit-central.ts and left out of the itinerary.
Part 2 (2026-12-27): the 360 shops. Kept: 11 '임시 휴업'. Tusculum was listed under Mariánské Lázně but stands at
Sadová 31 in Karlovy Vary (Google, visitczechia.com), so it moved there with a new id. Re-running is safe.
Run from the repo root: PYTHONPATH=scripts python3 scripts/fix_maps_cz_2026_12.py"""
import re
from urllib.parse import quote

from fix_maps_it_b1_2026_12 import url

S = {
    'prague-h12': ('Matthias Gate Prague Castle', '0x470b951e6247c429:0x8b1b884d5452e14c'),
    'prague-h20': ('Starbucks Pražský hrad', '0x470b951e7f66bd97:0x15d196780d4bfe06'),
    'prague-h25': ('Metronom Letná Praha', '0x470b94dd052e77d5:0xb8fa6b535ef0a98'),
    'prague-h24': ('Národní muzeum Praha', '0x470b948d824eafb9:0x428e5a03743d49a6'),
    'prague-h11': ('Tančící dům Praha', '0x470b94f6c2373f17:0x93016537050b3344'),
    'kutna-hora-h5': ('Vlašský dvůr Kutná Hora', '0x470c41007a32cc3d:0x6375198fca583c1e'),
    'kutna-hora-h6': ('České muzeum stříbra Kutná Hora', '0x470c41a65a6d4f17:0x2ff8eb024c6456aa'),
    'melnik-cz-h2': ('Soutok Labe a Vltavy Mělník', '0x470bddf97867a843:0xff6de4eff39a96ba'),
    'konopiste-h2': ('Růžová zahrada Konopiště', '0x470c7f8f73eaaaab:0x7c03beda09cc8995'),
    'slavkov-h3': ('Santon Tvarožná', '0x4712ebeb6113bea9:0x3234dbf2442cd759'),
    'telc-h3': ('Věž kostela svatého Jakuba Telč', '0x470d25c6778d8761:0xad2e8fefdd984a88'),
    'lednice-h3': ('Zámek Valtice', '0x476d2b87f97ce95d:0x685ec4ee9830ef2d'),
    'znojmo-h3': ('Rotunda Znojmo', '0x476d5509ab9206cb:0xd95468a23f43ffbd'),
    'cesky-krumlov-h2': ('náměstí Svornosti Český Krumlov', '0x47735d762a6f6aad:0x4948b177fc94b094'),
    'cesky-krumlov-h4': ('Malecek Rafting Český Krumlov', '0x47735d76f763a3d1:0x16fd43c6be047402'),
    'karlovy-vary-h8': ('Moser Sklářské muzeum Karlovy Vary', '0x47a09978d14dcdc7:0x58b44c4884d0bfed'),
    'marianske-lazne-h1': ('Kolonáda Maxima Gorkého', '0x47a07dcd096e39b7:0xfaf2f8682048ef56'),
    'cheb-h1': ('Špalíček Cheb', '0x47a0f70cf53e76c3:0xe74fe439537df76'),
    'cheb-h3': ('Kostel sv. Mikuláše a sv. Alžběty Cheb', '0x47a0f70020087a23:0xc70c3b4bdc07a100'),
    'hrensko-h1': ('Pravčická brána', '0x4709a0456d3be96d:0x48f74ac67898a73a'),
    'terezin-h2': ('Muzeum ghetta Terezín', '0x47097fb3313dabdb:0x21ad101e368f28e4'),
    'hradec-kralove-h3': ('Muzeum východních Čech', '0x470c2b2e67d23c2b:0x76c9e726dd9ee99a'),
    'hradec-kralove-h4': ('Gymnázium J. K. Tyla Hradec Králové', '0x470c2b31c87bddc7:0x33cd4d5b82eb0465'),
    'kuks-h1': ('Hospital Kuks', '0x470e87b4607f9ad5:0x91204f8b0959ed39'),
    'adrspach-h3': ('Teplické skály', '0x470e5e5ebe60408d:0xdbc84202cdcdc057'),
    'krkonose-h2': ('Pramen Labe', '0x470ec48f39449c89:0x4cc5e1c136746701'),
    'ceske-budejovice-h3': ('Budweiser Budvar Visitor Center', '0x47734e2583102d9d:0x2103974989474eba'),
    'trebon-h4': ('Bohemia Regent Třeboň', '0x47733439e8b1dba5:0x3d4e2ca5e293a3f6'),
    'jindrichuv-hradec-h2': ('rybník Vajgar', '0x470cd1dea1d9e7a7:0x7ea6b20d6c891eb6'),
    'jindrichuv-hradec-h3': ('Muzeum Jindřichohradecka', '0x470cce20a30d2959:0x56c54f46c07a84fd'),
    'jindrichuv-hradec-h4': ('Úzkokolejka Jindřichův Hradec', '0x470cce2916b25459:0xf333824c5df05971'),
    'slavonice-h3': ('Městská věž Slavonice', '0x470d2db39b7b9ea5:0xa39799359fc04252'),
    'zlin-h3': ('Památník Tomáše Bati', '0x4713734f132a94a9:0x5146f771ef58ccb6'),
    'ostrava-h1': ('Dolní oblast Vítkovice', '0x4713e4b4df714a63:0xf61dbb7213c606e2'),
    'ostrava-h2': ('Vyhlídková věž Nové radnice Ostrava', '0x4713e369e97ae357:0x8b2410576f7cf6aa'),
    'ostrava-h4': ('Landek Park Ostrava', '0x4713e3547cbf9be3:0x55bb09467b333ed1'),
    'stramberk-h2': ('Náměstí Štramberk', '0x4713ed460788a579:0x4edebec0f89c42a7'),
    'stramberk-h3': ('Jeskyně Šipka', '0x4713edfb3579369f:0x90aa47a83a6e7c1d'),
    'stramberk-h4': ('Technické muzeum Tatra Kopřivnice', '0x4713ed6049b55ae9:0x3c76df86568b1955'),
    'luhacovice-h2': ('Pramen Vincentka Luhačovice', '0x47136f2308685cf1:0x20f53fe60c1c9c0e'),
    'roznov-h1': ('Valašské muzeum v přírodě', '0x47138ec29b7cb85d:0xfffac73128bef4bc'),
}
PL = {
    'brno-bakery-3': ('William Thomas Artisan Bakery Josefská Brno', '0x4712955773769a7f:0x63af75cdeddb6e49'),
    'olomouc-fine_dining-2': ('Long Story Short Eatery & Bakery Olomouc', '0x47124f5a17af69af:0xc6c6865b1819b5e'),
    'litomysl-bakery-1': ('Pekařství a cukrářství Sázava Litomyšl', '0x470ded2447914bdd:0x90c177868411b6a3'),
    'slavonice-cafe-3': ('Kafe hrnky Slavonice',),
    'sumava-fine_dining-2': ('MOLO Restaurant Lipno', '0x47737b3ff9f21ab3:0xac698703b6306fee'),
    'liberec-cafe-4': ('Fofr Kafe Liberec', '0x4709369f5a0ce385:0xc3bd21144681aab4'),
    'roznov-bakery-2': ('Darina Bakery Rožnov pod Radhoštěm', '0x47138f1ee8baaecd:0xebe2617ff73b74f6'),
}
# Google '폐업함'. Baroque and Albert Malek: also inactive on firmy.cz; Café bar K2: no recent evidence
GONE = ['kuks-fine_dining-2', 'adrspach-cafe-2', 'roznov-fine_dining-4']

if __name__ == '__main__':
    F = 'src/data/cities.ts'
    t = open(F, encoding='utf-8').read()
    for k, q in S.items():
        t, c = re.subn(r'(id: "%s",\n(?:(?!\n      \},).)*?mapsUrl: ")([^"]*)"' % re.escape(k), lambda m: m[1] + url(*q) + '"', t, count=1, flags=re.S)
        assert c == 1, k
    open(F, 'w', encoding='utf-8').write(t)
    F = 'src/data/places-cz-extra.ts'
    t = open(F, encoding='utf-8').read()
    for k, q in PL.items():
        u = url(*q) if len(q) == 2 else 'https://www.google.com/maps/search/?api=1&query=' + quote(q[0])
        line = re.search(r"  place\('%s',[^\n]*\n" % re.escape(k), t)[0].rstrip('\n')
        if 'mapsUrl:' in line:
            new = re.sub(r"mapsUrl: '[^']*'", lambda m: "mapsUrl: '%s'" % u, line)
        elif line.rstrip(',').endswith('})'):
            new = line.rstrip(',')[:-2].rstrip() + ", mapsUrl: '%s' })," % u
        else:
            new = line.rstrip(',')[:-1] + ", { mapsUrl: '%s' })," % u
        t = t.replace(line, new)
    for k in GONE:
        t = re.sub(r"  place\('%s',[^\n]*\n" % re.escape(k), '', t)
    m = re.search(r"  place\('marianske-lazne-fine_dining-1',[^\n]*\n", t)
    if m:
        t = t.replace(m[0], '')
        new = m[0].replace("'marianske-lazne-fine_dining-1', 'marianske-lazne'", "'karlovy-vary-fine_dining-4', 'karlovy-vary'")
        new = new.replace('Sadová 31, Mariánské Lázně, Czechia', 'Sadová 31, 360 01 Karlovy Vary, Czechia')
        t = re.sub(r"(  place\('karlovy-vary-fine_dining-3',[^\n]*\n)", lambda x: x[1] + new, t)
    open(F, 'w', encoding='utf-8').write(t)
    print(len(S), 'sights,', len(PL), 'shop links,', len(GONE), 'removed')
