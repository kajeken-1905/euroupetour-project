#!/usr/bin/env python3
"""MICHELIN Guide restaurants for the Sweden batch 1 towns (read on guide.michelin.com 2026-12-13): Fyr at Tylösand
(Halmstad, selected) and ÄNG at the Ästad vineyard in Tvååker (Varberg municipality, one star). Run once."""
import urllib.parse

F = 'src/data/places-se-extra.ts'
M = 'https://www.google.com/maps/search/?api=1&query='
lines = [
    "  place('halmstad-fine_dining-1', 'halmstad', 'fine_dining', 'Fyr', 'Tjuvahålsvägen 9, 302 73 Halmstad', "
    "'튈뢰산드 해변 끝 등대 옆의 레스토랑으로, 서해안 해산물과 제철 재료로 요리합니다. 미쉐린 가이드 선정.', "
    "'A restaurant by the lighthouse at the end of Tylösand beach, cooking west-coast seafood and seasonal produce. Listed in the MICHELIN Guide.', "
    "{ mapsUrl: '%s' }),\n" % (M + urllib.parse.quote('Fyr Tjuvahålsvägen 9 Halmstad')),
    "  place('varberg-fine_dining-1', 'varberg', 'fine_dining', 'ÄNG', 'Ästad Vingård, Ästad 10, 432 77 Tvååker', "
    "'바르베리 남쪽 약 15km, 아스타드 와이너리의 유리 온실 레스토랑으로, 농장 재료로 코스를 냅니다. 미쉐린 1스타.', "
    "'A glasshouse restaurant at the Ästad vineyard about 15 km south of Varberg, serving farm-to-table tasting menus. One MICHELIN star.', "
    "{ michelin: 'star1', mapsUrl: '%s' }),\n" % (M + urllib.parse.quote('ÄNG Ästad Vingård Tvååker')),
]
s = open(F).read()
k = s.rindex('\n]')
s = s[:k + 1] + '  // Sweden batch 1 towns — MICHELIN Guide (2026-12-13)\n' + ''.join(lines) + s[k + 1:]
open(F, 'w').write(s)
print(len(lines), 'places')
