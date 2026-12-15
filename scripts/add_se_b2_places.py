#!/usr/bin/env python3
"""MICHELIN Guide restaurants for the Sweden batch 2 towns (read on guide.michelin.com 2026-12-15): Hotell Borgholm
on Öland and Pensionat Furuhem in Båstad, both selected (no distinction). Run once."""
import urllib.parse

F = 'src/data/places-se-extra.ts'
M = 'https://www.google.com/maps/search/?api=1&query='
lines = [
    "  place('borgholm-fine_dining-1', 'borgholm', 'fine_dining', 'Hotell Borgholm', 'Trädgårdsgatan 15, 387 31 Borgholm', "
    "'외란드섬 보리홀름 시내의 호텔 레스토랑으로, 섬의 야생 허브와 제철 재료로 현대 요리를 냅니다. 미쉐린 가이드 선정.', "
    "'A hotel restaurant in Borgholm town, cooking modern dishes with Öland’s wild herbs and seasonal produce. Listed in the MICHELIN Guide.', "
    "{ mapsUrl: '%s' }),\n" % (M + urllib.parse.quote('Hotell Borgholm Trädgårdsgatan 15 Borgholm')),
    "  place('bastad-fine_dining-1', 'bastad', 'fine_dining', 'Pensionat Furuhem', 'Östermalmsvägen 1, 269 36 Båstad', "
    "'보스타드의 옛 하숙집을 살린 레스토랑으로, 스웨덴 전통 요리를 냅니다. 미쉐린 가이드 선정.', "
    "'A restaurant in an old Båstad guesthouse, serving traditional Swedish cooking. Listed in the MICHELIN Guide.', "
    "{ mapsUrl: '%s' }),\n" % (M + urllib.parse.quote('Pensionat Furuhem Östermalmsvägen 1 Båstad')),
]
s = open(F).read()
k = s.rindex('\n]')
s = s[:k + 1] + '  // Sweden batch 2 towns — MICHELIN Guide (2026-12-15)\n' + ''.join(lines) + s[k + 1:]
open(F, 'w').write(s)
print(len(lines), 'places')
