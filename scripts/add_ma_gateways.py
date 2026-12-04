#!/usr/bin/env python3
"""2026-12-04 Morocco: airport cards for the new cities Agadir (AGA) and Al Hoceima (AHU);
Ouarzazate (OZZ) left out: no photo exists.
Location from Wikidata coordinates, drive times from OSRM; no bus details (no official timetable found), no fares.
Run once."""
import sys
sys.path.insert(0, '.picker')
from gw_write import card, TAXI, ts

ONDA = 'https://www.onda.ma/'
C = [
    card('gw-aga', 'agadir', 'air', '아가디르 알마시라 공항|Agadir–Al Massira Airport',
         '시내 남동쪽 약 20km의 공항으로, 유럽 직항·저가 항공편이 들어옵니다.|The airport about 20 km south-east of the city, with direct and low-cost flights from Europe.',
         [TAXI('시내·해변까지 약 40~50분|About 40–50 min to the centre and beach')],
         'Agadir–Al Massira Airport', code='AGA', intl=True,
         note='공항 택시는 정찰 요금이 많으니 타기 전에 값을 확인하세요.|Airport taxis often charge fixed fares—agree the price first.', site=ONDA),
    card('gw-ahu', 'al-hoceima', 'air', '알호세이마 공항|Al Hoceima Cherif Al Idrissi Airport',
         '시내 남동쪽 약 12km의 공항으로, 12세기 지리학자 알이드리시의 이름을 땄습니다.|The airport about 12 km south-east of the city, named after the 12th-century geographer al-Idrisi.',
         [TAXI('시내까지 약 25분|About 25 min to the centre')],
         'Cherif Al Idrissi Airport', code='AHU', intl=True, site=ONDA),
]
f = 'src/data/gateways/ma.ts'
s = open(f).read()
k = s.rstrip().rindex(']')
open(f, 'w').write(s[:k] + ''.join('  ' + ts(c, 2) + ',\n' for c in C) + s[k:])
print(len(C))
