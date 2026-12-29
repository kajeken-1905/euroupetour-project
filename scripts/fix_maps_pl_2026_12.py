"""Polish Google Maps check (2026-12-28~). Part 1: all 223 sights and the first 157 shops (warsaw-bakery-2 to
olsztyn-fine_dining-5). Links that opened a list or "찾을 수 없음" now open one place. Streets and squares Google cannot
find go to a building on them: Krakowskie Przedmieście -> Presidential Palace, Tumska in Płock -> Muzeum Mazowieckie
(no. 8), Nowa Huta -> Muzeum Nowej Huty, Częstochowa's avenue -> the town hall museum, Monte Cassino in Sopot -> plac
Przyjaciół Sopotu, Toruń's riverside -> Brama Mostowa, Białowieża's palace park -> Brama Pałacowa.
Kept: '임시 휴업'. Part 2 (2026-12-29): the other 315 shops. Chill Burger in Kłodzko: the
Nad Kanałem 6 shop is '폐업함', so the entry moved to its open one at Zawiszy Czarnego 1c. Re-running is safe.
Run from the repo root: PYTHONPATH=scripts python3 scripts/fix_maps_pl_2026_12.py"""
import re

from fix_maps_it_b1_2026_12 import url

S = {
    'warsaw-h10': ('Barbakan Warszawa', '0x471ecc6fa03dfdd7:0xd8d8b95a9ab7b544'),
    'warsaw-h9': ('Pałac Prezydencki Warszawa', '0x471ecc6744146b3f:0x29d4dd8ead0dc6f6'),
    'warsaw-h6': ('Muzeum Pałacu Króla Jana III w Wilanowie', '0x47192d40e99c18eb:0x507f944c08a85521'),
    'plock-h1': ('Katedra Płock', '0x471c7a0ab25d56a3:0xd762a4115d4b86d7'),
    'plock-h4': ('Muzeum Mazowieckie Płock', '0x471c709fb40b0b57:0xc9ebe5b1831deb22'),
    'lodz-h1': ('Piotrkowska Promenade Łódź', '0x471a34d6ba739681:0x9ba18ff5eaf095bb'),
    'lodz-h5': ('EC1 Łódź City of Culture', '0x471bcb2c1131a7b7:0xee63391a1e2a18d8'),
    'zielona-gora-h3': ('Palmiarnia Zielona Góra', '0x470613007f33680b:0x3c2a756e0949495e'),
    'lowicz-h4': ('Park Romantyczny w Arkadii', '0x471be6c88145a159:0x1f7d6132a2c51b83'),
    'krakow-h12': ('Apteka pod Orłem Kraków', '0x47165b44492f86df:0xebbb94f29951b146'),
    'krakow-h14': ('Muzeum Nowej Huty', '0x4716450fff186a3f:0x6da49c9b8c40035c'),
    'krakow-h6': ('Memorial and Museum Auschwitz-Birkenau', '0x4716be32014dffa1:0xe8e173d6821a53c5'),
    'rzeszow-h3': ('Zamek Lubomirskich w Rzeszowie', '0x473cfb002726f539:0xcb87d13d95f1ca5'),
    'rzeszow-h4': ('Zamek w Łańcucie', '0x473cee7f67006bc9:0xb2f3d37cea4092eb'),
    'czestochowa-h2': ('Muzeum Częstochowskie Ratusz Miejski', '0x4710b5da0eb649cb:0x1d9f86caa99e2628'),
    'gdansk-h1': ('Długi Targ Gdańsk', '0x46fd73a1cb5fa973:0x5b6e2bb9417050af'),
    'gdansk-h12': ('Museum of Gdańsk Main Town Hall', '0x46fd739f800aa2e3:0xe5114664f229dd5d'),
    'gdansk-h3': ('Żuraw Gdańsk', '0x46fd73a71ad66957:0x9dd0859aad9f2fc1'),
    'gdansk-h8': ('Westerplatte', '0x46fd753373b326d7:0x69a7651275b4b5a2'),
    'sopot-h2': ('Plac Przyjaciół Sopotu', '0x46fd0a8e05689001:0x492d93a48382f7e8'),
    'wroclaw-h2': ('Ostrów Tumski Wrocław', '0x470fe9d7548a1f3d:0x351f630ec652facc'),
    'klodzko-h3': ('Most św. Jana Kłodzko', '0x470e17c9038754ed:0xf7d26b87d6cf96b3'),
    'jelenia-gora-h4': ('Pałac Łomnica', '0x470ee12372364b57:0x9687a99ebf1d92fd'),
    'karpacz-h4': ('Mały Staw Karpacz', '0x470ee84cecd55dff:0xfef1b03bf1489309'),
    'poznan-h3': ('Imperial Castle in Poznań', '0x47045b365fd5a499:0xb3e19447bd6f5862'),
    'szczecin-h2': ('Wały Chrobrego', '0x47aa090b4747e3b5:0x20b10d9a360fd1eb'),
    'swinoujscie-h1': ('Latarnia Morska w Świnoujściu', '0x47aa5f6a0569b7d5:0xf5af185c02e79afe'),
    'swinoujscie-h2': ('Plaża Świnoujście', '0x47aa5f34a911308b:0x7d52945694a7a708'),
    'olsztyn-h4': ('Olsztyn Planetarium', '0x46e2792c7019bc9f:0xbc67d4427520790'),
    'frombork-h1': ('Archikatedra Frombork', '0x46e2cce4bbb9135f:0xcdc671a14be62fd5'),
    'mikolajki-h4': ('Święta Lipka Bazylika', '0x46e23ec29288dd33:0xe068217ca27837b7'),
    'zakopane-h1': ('Gubałówka Zakopane', '0x4715ed9cd20c012d:0x231c41379ea8d072'),
    'zakopane-h2': ('Kasprowy Wierch', '0x47158c92b583a7d3:0x49759941ebf76f1d'),
    'zakopane-h5': ('Willa Koliba Zakopane', '0x4715f38b8f9c2e27:0xe843ce67076c6250'),
    'zakopane-h6': ('Wielka Krokiew Zakopane', '0x4715f27c6231ae9d:0x73ccad8058b06225'),
    'kielce-h3': ('Kadzielnia Kielce', '0x471827f509bc6533:0xadd9e13322b35162'),
    'torun-h2': ('House of Nicolaus Copernicus Toruń', '0x4703351db447ec07:0x27c9439295262630'),
    'torun-h4': ('Brama Mostowa Toruń', '0x4703351e5a159a91:0x1028d58e06a2f5fb'),
    'torun-h5': ('Żywe Muzeum Piernika Toruń', '0x4703351c327069df:0xc205dbf255a6f325'),
    'torun-h6': ('Zamek Krzyżacki Toruń', '0x4703351fcab533e7:0x70737615bf4d95c5'),
    'bialowieza-h3': ('Brama Pałacowa Białowieża', '0x47205ddd1e3ac53f:0x9ffddeba338479df'),
    'bialowieza-h4': ('Natural-Forest Museum Białowieża', '0x472067f710257549:0x8aa92ea1fe60a39'),
    'tykocin-h2': ('Pomnik Stefana Czarnieckiego Tykocin', '0x471fde0f14acbf87:0xa359ce1890c277d4'),
    'zamosc-h2': ('Muzeum Zamojskie', '0x472367b01141d5ed:0x7b1d7649e81e332a'),
    'kazimierz-dolny-h2': ('Zamek Kazimierz Dolny', '0x47227d9418d1aa59:0x86aa25d950531ddb'),
}
PL = {
    'gdansk-bakery-1': ('Cukiernia W-Z Gdańsk', '0x46fd739f603eea25:0xe0b3d7f66058f6d3'),
    'gdansk-cafe-5': ('Kawiarnia Retro Gdańsk', '0x46fd739fb7b5b04f:0x8f2b14f56d67c685'),
    'torun-cafe-1': ('Grande Coffee Toruń', '0x4703351da5395793:0x3a1e00576c48279e'),
    'lublin-fine_dining-1': ('Restauracja 2PIER Lublin', '0x4722576698516a1d:0xae4dab70cae393f9'),
    'lodz-cafe-1': ('The Brick Coffee Factory Łódź', '0x471a34d453afaf27:0xa11968350b1e905'),
    'czestochowa-bakery-1': ('Piekarnia Jędryka Częstochowa', '0x4710b66503292867:0x863887ffb21cd62d'),
    'malbork-fine_dining-2': ('Kamienica Malbork', '0x46fd59e6f16cc2f9:0x929d1f8025a09e6c'),
    'szczecin-bakery-3': ('LADY BAKER Szczecin', '0x47aa0976a4bffd33:0xb4b2d9225686ea03'),
    'szczecin-cafe-4': ('Przystań Kawa i Wino Szczecin', '0x47aa091d4c2fbed3:0x3bab5a81f563c8bb'),
    # part 2
    'rzeszow-fine_dining-2': ('Restauracja MURO Rzeszów', '0x473cfb3080b68915:0xb54f151c6148643b'),
    'walbrzych-fine_dining-3': ('Redpoint Wałbrzych', '0x470e575eb331cbad:0x61f6b548eab20b6b'),
    'gniezno-bakery-3': ('Dzieńkowscy Cukiernia Gniezno', '0x4704910042db4b4f:0x6538ff6e5bb7eed7'),
    'kazimierz-dolny-bakery-1': ('Piekarnia Sarzyński Kazimierz Dolny', '0x47227d913d94d66b:0x45440232627dcb67'),
    'bialowieza-fine_dining-1': ('Restauracja Carska Białowieża', '0x47205d7a48f1f6c9:0xa162176070b9b47d'),
    'bialowieza-fine_dining-5': ('Zajazd nad Stawami Białowieża', '0x47205dfbf5891117:0xe3a042d6c8ce05d0'),
    'leba-fine_dining-2': ('Restauracja i Pracownia HonoTu Łeba', '0x46fe7832e4a8b775:0xbb674c4df3127f40'),
    'kolobrzeg-cafe-2': ('Kurort Café Kołobrzeg', '0x4700158e6d48e961:0xe032f0ccd8c60aa1'),
    'mikolajki-fine_dining-1': ('Restauracja w Zatoce Mikołajki', '0x46e1f6744d5ca853:0x1d34d05d1088749b'),
    'bialystok-fine_dining-3': ('Sztuka Mięsa Białystok', '0x471ffc0e50d868a5:0x62e82a1a9ea3f560'),
    'bialystok-fine_dining-4': ('Restauracja Regiment Białystok', '0x471ffdd1ab935313:0xc1a26a9f5f77bb13'),
    'bialystok-fine_dining-5': ('Skórka Bistro Wino Białystok', '0x471ffd9846c1992b:0x30e3ef4f8556ebe4'),
    'klodzko-fine_dining-3': ('Chill Burger Kłodzko', '0x470e17b6cbf78e6f:0x7eab0728a09784b5'),
    'zielona-gora-bakery-2': ('Pączkarnia Manufaktura Zielona Góra', '0x4706130030320573:0x1f59cee0965d0cec'),
}
TEXT = [
    ("'Grand Coffee', 'Rynek Staromiejski 12", "'Grande Coffee', 'Rynek Staromiejski 12"),
    ("'Restauracja Chill Burger', 'Nad Kanałem 6,", "'Chill Burger', 'Zawiszy Czarnego 1c,"),
    ("'햄버거 식당. 구글 지도 평점 4.6(리뷰 531개).', 'Burger restaurant. Rated 4.6 on Google Maps (531 reviews).'", "'햄버거 식당.', 'Burger restaurant.'"),
]
# Google '폐업함'. Piekarnia Gdańsk: also "Działalność zakończona" on trojmiasto.pl; Caffe Lampart: no dated sign of trading
GONE = ['gdansk-bakery-5', 'walbrzych-cafe-1']

if __name__ == '__main__':
    u = lambda q: url(*q)
    F = 'src/data/cities.ts'
    t = open(F, encoding='utf-8').read()
    for k, q in S.items():
        t, c = re.subn(r'(id: "%s",\n(?:(?!\n      \},).)*?mapsUrl: ")([^"]*)"' % re.escape(k), lambda m: m[1] + u(q) + '"', t, count=1, flags=re.S)
        assert c == 1, k
    open(F, 'w', encoding='utf-8').write(t)
    F = 'src/data/places-pl-extra.ts'
    t = open(F, encoding='utf-8').read()
    for a, b in TEXT:
        t = t.replace(a, b)
    for k, q in PL.items():
        line = re.search(r"  place\('%s',[^\n]*\n" % re.escape(k), t)[0].rstrip('\n')
        if 'mapsUrl:' in line:
            new = re.sub(r"mapsUrl: '[^']*'", lambda m: "mapsUrl: '%s'" % u(q), line)
        elif line.rstrip(',').endswith('})'):
            new = line.rstrip(',')[:-2].rstrip() + ", mapsUrl: '%s' })" % u(q) + ','
        else:
            new = line.rstrip(',')[:-1] + ", { mapsUrl: '%s' })" % u(q) + ','
        t = t.replace(line, new)
    for k in GONE:
        t = re.sub(r"  place\('%s',[^\n]*\n" % re.escape(k), '', t)
    open(F, 'w', encoding='utf-8').write(t)
    print(len(S), 'sights,', len(PL), 'shop links,', len(GONE), 'removed')
