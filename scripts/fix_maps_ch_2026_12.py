"""Switzerland Google Maps check (2026-12-23~). Part 1: the first 110 sights (Zurich to Altdorf). Links that opened a
list, "찾을 수 없음" or a bare street address now open one place: Lake Zurich had opened Lake Zurich, Illinois;
Engelberg Abbey had a namesake in Germany; streets and squares go to the square, town hall or gate on them (Rathaus
Zürich on the Limmatquai, Paradeplatz on the Bahnhofstrasse, Berntor on Murten's Hauptgasse, Place des Halles in
Neuchâtel, the parish church in Andermatt), the Rhine boat trip to the URh boat company. Kept: winter '임시 휴업';
Saas-Fee's Ice Pavilion (Google marks 'Eisgrotte Allalin' closed, but the resort still sells the glacier attraction).
Still open: brienz-h3 (Brunngasse) and appenzell-h2 (Landsgemeindeplatz) are not found by Google.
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
}
PL = {}  # shops, by file


def u(q):
    return url(*q) if isinstance(q, tuple) else url(q)


F = 'src/data/cities.ts'
t = open(F, encoding='utf-8').read()
for k, q in S.items():
    t, c = re.subn(r'(id: "%s",\n(?:(?!\n      \},).)*?mapsUrl: ")([^"]*)"' % re.escape(k), lambda m: m[1] + u(q) + '"', t, count=1, flags=re.S)
    assert c == 1, k
open(F, 'w', encoding='utf-8').write(t)
print(len(S), 'sights')
