"""Switzerland Google Maps check (2026-12-23~). Part 1: the first 110 sights (Zurich to Altdorf). Links that opened a
list, "찾을 수 없음" or a bare street address now open one place: Lake Zurich had opened Lake Zurich, Illinois;
Engelberg Abbey had a namesake in Germany; streets and squares go to the square, town hall or gate on them (Rathaus
Zürich on the Limmatquai, Paradeplatz on the Bahnhofstrasse, Berntor on Murten's Hauptgasse, Place des Halles in
Neuchâtel, the parish church in Andermatt), the Rhine boat trip to the URh boat company. Kept: winter '임시 휴업';
Saas-Fee's Ice Pavilion (Google marks 'Eisgrotte Allalin' closed, but the resort still sells the glacier attraction).
Still open: brienz-h3 (Brunngasse) and appenzell-h2 (Landsgemeindeplatz) are not found by Google.
Part 2 (2026-12-24): the other 440 (138 sights, 302 shops): 34 sight and 14 shop links fixed (Quinten had opened a
clinic 550 km away, the Rhine promenade a holiday flat), Merz bakery in Lucerne removed (Google: both shops closed).
Still open: rapperswil-jona-h2 (Hauptplatz) not found; bern-h5 (Aare) opens the river far from Bern.
Later parts add to S and PL; re-running is safe.
Run from the repo root: PYTHONPATH=scripts python3 scripts/fix_maps_ch_2026_12.py"""
import re

from fix_maps_it_b1_2026_12 import url

S = {  # sights in cities.ts
    'zurich-h9': ('Zürich HB', '0x47900a08cc0e6e41:0xf5c698b65f8c52a7'),
    'zurich-h4': ('Zürichsee', '0x479aba90b8887a5f:0x6ac6428c5e8536ef'),
    'zurich-h6': ('Paradeplatz Zürich', '0x47900a00fa47f1bb:0xcadb11b0ef777c9'),
    'zurich-h1': ('Rathaus Zürich', '0x479aa0a9f7b86d99:0xc909bdaf73519298'),
    'zurich-h11': ('Rheinfall', '0x47907f4c7ac3c9d5:0x7a5d38fc70918927'),
    'schaffhausen-h1': ('Rheinfall', '0x47907f4c7ac3c9d5:0x7a5d38fc70918927'),
    'schaffhausen-h2': ('Munot', '0x47907f6022db5b37:0x708b01b763404e5c'),
    'winterthur-h1': ('Reformierte Stadtkirche Winterthur', '0x479a999d126fee39:0xe9f50c06a809aa40'),
    'eglisau-h2': ('evang-ref. Kirche Eglisau', '0x4790773ccae0f405:0x311f5b70c5b4a87d'),
    'geneva-h2': ('Place du Bourg-de-Four', '0x478c652dae2efb4f:0x6b532056cde9b599'),
    'geneva-h4': ('Palais des Nations', '0x478c64fcaacb2e3f:0xbaabef97619cd473'),
    'geneva-h11': ('Musée international de la Croix-Rouge', '0x478c64facf0bca81:0x20262e68f22b4d94'),
    'thun-h2': ('Rathausplatz Thun', '0x478fb2e738596bd3:0x5c97b3e10608aa0d'),
    'brienz-h1': ('Brienz BRB', '0x478f96ed61b7dfb1:0x9bc4651878335dee'),
    'engelberg-h2': ('Kloster Engelberg', '0x478560711bbbc459:0x8da8af4cca7423ba'),
    'engelberg-h4': ('Brunni-Bahnen', '0x4785607ae57704dd:0xb38e5e180716301b'),
    'sarnen-h1': ('Burg Landenberg', '0x478ff34e523889f7:0xe74d0b1265860228'),
    'stein-am-rhein-h1': ('Rathausplatz Stein am Rhein', '0x479a8900748032c3:0x9648b86ad132ccd8'),
    'stein-am-rhein-h4': ('Untersee und Rhein URh', '0x479a81dffb5bff0d:0xdf3bbdd3b4fa2ce8'),
    'appenzell-h1': ('Rathaus Appenzell', '0x479b217da5170b4d:0x95ac6d554738fc8b'),
    'davos-h2': ('Schatzalp', '0x4784a404e62d74ff:0x4a9869a2b854d671'),
    'fribourg-h3': ('Funiculaire de Fribourg', '0x478e692f97f6337f:0xe6086a1c34a4367d'),
    'murten-h1': ('Ringmauern der Stadt Murten', '0x478e12c4f86b03d9:0xd05edb21543fff57'),
    'murten-h2': ('Berntor Murten', '0x478e12c4888c6e2d:0x31c3fbcb32525472'),
    'neuchatel-h2': ('Place des Halles Neuchâtel', '0x478e0a1189a8a1ff:0xbc7036ea64c98fbd'),
    'neuchatel-h4': ('Laténium', '0x478e097eac9d12f9:0xc553f68b9f439fc'),
    'vevey-h4': ('Funiculaire Vevey Mont-Pèlerin', '0x478e832a9aaeb6cd:0xd8245c8d558820e7'),
    'saas-fee-h3': ('Kapelle Maria zur Hohen Stiege', '0x478f45a17e4a5ab7:0x38ee51687811e743'),
    'saas-fee-h4': ('Hannig Saas-Fee', '0x478f45c78087cdf7:0x67aeb812782808c0'),
    'andermatt-h2': ('Gemsstock', '0x478571916d755b15:0x18d3835bccd47a82'),
    'andermatt-h4': ('Pfarrkirche St. Peter und Paul Andermatt', '0x4785719218cb8219:0x2afe2c7b6bb88a5d'),
    # part 2 (2026-12-24)
    'bern-h2': ('Altstadt Bern UNESCO-Weltkulturerbe', '0x478e37c268c42579:0x9dad61fe34928c3c'),
    'bern-h9': ('Zentrum Paul Klee', '0x478e376710a618cb:0xda760f639344051'),
    'lucerne-h3': ('Löwendenkmal Luzern', '0x478ffb9b5705eb8b:0x627afecb728fc384'),
    'lucerne-h6': ('Bahnhof Luzern', '0x478ffb98895e8d23:0x4801cba65bf08b8b'),
    'lucerne-h5': ('Swiss Museum of Transport', '0x478ffbef343e7d9f:0x7440835f4b73e4df'),
    'lucerne-h9': ('Pilatus Kulm', '0x478ff014bb221923:0xe7dbdc1d9a68cc58'),
    'vitznau-h1': ('Zahnradbahn Vitznau - Rigi Kulm', '0x478557079a13e5c3:0xad8bbc8eb483fa50'),
    'vitznau-h2': ('Vitznau Schiffstation', '0x4785570790751d17:0xe31f7e477898c744'),
    'vitznau-h3': ('Hafen Vitznau', '0x478557aa3fa7931d:0x66cfc6f4af55db76'),
    'sursee-h1': ('Marktplatz Sursee', '0x47901f017d4cef81:0x8fb6a05906045553'),
    'sursee-h4': ('Lake Sempach', '0x478fe1c3a32050bb:0x87c6a459764a8414'),
    'interlaken-h5': ('Interlaken Ost', '0x478fa35fd108aaaf:0x27b95de32d8cdd74'),
    'basel-h3': ('Rheinufer Basel', '0x4791b9006bb7cf53:0x64416546fdd3787c'),
    'basel-h8': ('Spalentor Basel', '0x4791b9b20c941101:0x219aaf37e33d176b'),
    'zermatt-h2': ('Gornergrat', '0x478f4a61cea1fc55:0xa50a3dcf509f4adb'),
    'zermatt-h4': ('Riffelsee', '0x478f357f775bfeb9:0x978f19ea07f178a8'),
    'zermatt-h7': ('Sunnegga', '0x478f35f93369c24b:0xb5b2ae5364a5e1c2'),
    'lausanne-h5': ('Esplanade de Montbenon', '0x478c2e2c5ebbf7c9:0x5acc56e6a6219529'),
    'lugano-h5': ('Parco Ciani', '0x47842df329d00fd7:0xfe9f58bbcf856a84'),
    'lugano-h6': ('Funicolare Monte Brè', '0x47842d003f1269f9:0x3f4156d23e0755cc'),
    'grindelwald-h6': ('Eigergletscher', '0x478f9fb2c2fd2a67:0x1ce7ed15157a3e81'),
    'st-moritz-h3': ('Corviglia', '0x47837d882ca9eb9b:0x17475fe52f6ca10b'),
    'st-moritz-h4': ('Segantini Museum', '0x47837de915c10447:0x1e4ff557f350b788'),
    'st-moritz-h6': ('Muottas Muragl', '0x47837c8df07568d3:0x3a54fa5a4e042a7f'),
    'st-moritz-h7': ('Diavolezza', '0x4783783d1d655d1b:0xf7d19324ead3c7c6'),
    'lauterbrunnen-h4': ('Schilthorn Piz Gloria', '0x478fa0aa0ef272f5:0xba9bb981f1a1b693'),
    'lauterbrunnen-h5': ('Wengen', '0x478fa1c38c2bf339:0x5b9d1dfc7e7f2b90'),
    'locarno-h3': ('Funivia Cardada', '0x4785b798e2c4c5a9:0x506eb4e03558a9bd'),
    'locarno-h5': ('Lungolago di Ascona', '0x4785c869d647d261:0x246a0e471e7bdb0f'),
    'locarno-h7': ('Isole di Brissago', '0x4785c62886f7e483:0xcf6c998358e2ca9b'),
    'rapperswil-jona-h3': ('Rosengarten Schlossberg Rapperswil', '0x479ab7d9fdfe6a77:0x7f26649273728b68'),
    'bad-ragaz-h2': ('Heididorf Maienfeld', '0x4784cb00d36d920f:0x9e70d728191a41ab'),
    'walenstadt-h2': 'Quinten Walensee',
    'kandersteg-h3': ('Sunnbüel', '0x478f0459f98af7c5:0x9be7d06b735c9ec5'),
}
PL = {  # shops in places-ch-extra.ts
    'zurich-bakery-3': ('St. Jakob Beck & Kafi Viadukt', '0x47900a152af852cd:0xb7c27f95f167180'),
    'lucerne-fine_dining-5': 'Stadtkeller Luzern',
    'basel-fine_dining-2': ('Brasserie Les Trois Rois', '0x4791b9ad8186d2c1:0x9c5f9e99f09e9974'),
    'basel-cafe-1': ('Confiserie Brändli', '0x4791b96bcfa802ff:0x27ff70516d673e34'),
    'zermatt-bakery-1': ('Fuchs Bakery & Cafe', '0x478f35df4ac62361:0x8d7860843bc10248'),
    'zermatt-cafe-1': ('Backzeit bakery & café Zermatt', '0x478f354b77222bbb:0xb2a769af75cc1c7d'),
    'gruyeres-fine_dining-1': ('Chalet de Gruyères', '0x478e898d883299cb:0x822b21e4a9b6174f'),
    'kandersteg-fine_dining-4': ('Restaurant by Berghotel Oeschinensee', '0x478f061b52a688ef:0xb563e15d7a0c9115'),
    'solothurn-fine_dining-3': 'Salzhaus Solothurn',
    'appenzell-bakery-2': ('BÖHLI Bäckerei-Confiserie', '0x479b217d8b7fb807:0xc61cc5998f2c95b8'),
    'fribourg-fine_dining-1': ('Le Pérolles', '0x478e699fd414f8f5:0xad5cf8dea0b1eb93'),
    'fribourg-cafe-1': ('Mahalo coffee shop', '0x478e698a1ae633e7:0xa139ce2eedc68986'),
    'saas-fee-fine_dining-2': ('Restaurant STEINBOCK Saas-Fee', '0x478f45a3769ae8f9:0x95cdc95cacdb50cf'),
    'bad-ragaz-fine_dining-3': ('Restaurant Rössli Bad Ragaz', '0x4784cb85b43ca6ef:0xb2088d33d73c5c53'),
}
GONE = ['lucerne-bakery-2']  # Merz: Google marks Eisengasse 12 and the Weinmarkt 14 shop '폐업함'


def u(q):
    return url(*q) if isinstance(q, tuple) else url(q)


F = 'src/data/cities.ts'
t = open(F, encoding='utf-8').read()
for k, q in S.items():
    t, c = re.subn(r'(id: "%s",\n(?:(?!\n      \},).)*?mapsUrl: ")([^"]*)"' % re.escape(k), lambda m: m[1] + u(q) + '"', t, count=1, flags=re.S)
    assert c == 1, k
open(F, 'w', encoding='utf-8').write(t)
print(len(S), 'sights')

F = 'src/data/places-ch-extra.ts'
t = open(F, encoding='utf-8').read()
for k, q in PL.items():
    line = re.search(r"  place\('%s',[^\n]*\n" % re.escape(k), t)[0].rstrip('\n')
    if 'mapsUrl:' in line:
        new = re.sub(r"mapsUrl: '[^']*'", "mapsUrl: '%s'" % u(q), line)
    elif line.rstrip(',').endswith('})'):
        new = line.rstrip(',')[:-2].rstrip() + ", mapsUrl: '%s' })" % u(q) + (',' if line.endswith(',') else '')
    else:
        new = line.rstrip(',')[:-1] + ", { mapsUrl: '%s' })" % u(q) + (',' if line.endswith(',') else '')
    t = t.replace(line, new)
for k in GONE:
    t = re.sub(r"  place\('%s',[^\n]*\n" % re.escape(k), '', t)
open(F, 'w', encoding='utf-8').write(t)
print(len(PL), 'shop links,', len(GONE), 'shops removed')
