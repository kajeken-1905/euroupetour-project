#!/usr/bin/env python3
"""MICHELIN Guide restaurants for the Norway batch 1 towns (read on guide.michelin.com 2026-12-12: the Norway listing has
47 restaurants, all in Oslo, Bergen, Trondheim and Stavanger except Boen Gård (Tveit), Mirabelle (Bekkjarvik), Kvitnes Gård
and Under). Only Under, in Lindesnes municipality near Mandal, falls in a batch 1 town. Run once."""
import urllib.parse

F = 'src/data/places-no-extra.ts'
M = 'https://www.google.com/maps/search/?api=1&query='
line = ("  place('mandal-fine_dining-1', 'mandal', 'fine_dining', 'Under', 'Bålyveien 50, 4521 Lindesnes', "
        "'바다 속으로 반쯤 잠긴 건물의 수중 레스토랑으로, 창 너머 바닷속을 보며 해산물 코스를 먹습니다. 만달에서 차로 약 35분입니다. 미쉐린 1스타.', "
        "'Europe’s first underwater restaurant, half-sunk into the sea, serving seafood menus beside a window onto the seabed; about 35 min by car from Mandal. One MICHELIN star.', "
        "{ michelin: 'star1', mapsUrl: '%s' }),\n" % (M + urllib.parse.quote('Under Lindesnes')))
s = open(F).read()
k = s.rindex('\n]')
s = s[:k + 1] + '  // Norway batch 1 towns — MICHELIN Guide (2026-12-12)\n' + line + s[k + 1:]
open(F, 'w').write(s)
print('1 place')
