#!/usr/bin/env python3
"""Portugal: Valença (do Minho) as a new city in Norte, after Ponte de Lima (2026-12-06, user request).

Sources: English and Portuguese Wikipedia (Valença, Praça-forte de Valença, Ponte Rodo-Ferroviária de Valença, Ecopista do
Rio Minho, Tui, Tui Cathedral); train and bus times from Transitous (official GTFS) for Tuesday 15 December 2026. Run once."""
import add_daytrip_places3 as T
from add_daytrip_places import js
from add_daytrip_places3 import trip
from add_fr_b1_cities import H, add_trip
from add_de_b1_cities import centre

FREE = '무료입니다.|Free.'
NEAR = ('근교', 'Nearby')


def R(*rows):
    out = ''
    for a, b, m, n, o in rows:
        opt = (', { ' + ', '.join(f'{k}: {js(v)}' for k, v in o.items()) + ' }') if o else ''
        out += f"  r({js(a)}, {js(b)}, {js(m)}, {n}{opt}),\n"
    return [('routes-central.ts', r"^  r\('porto', 'ponte-de-lima', 'bus', 85\),\n", out)]


CITIES = [
    dict(id='valenca', country='pt', after='ponte-de-lima', group_title='노르트', ko='발렌사', en='Valença', native='Valença', lat=42.0273, lng=-8.6440,
         blurb=['미뉴강을 사이에 두고 스페인 갈리시아의 투이와 마주한 국경 도시. 17~18세기에 쌓은 별 모양 요새 안에 구시가가 그대로 남아 있습니다.',
                'A border town on the river Minho facing Tui in Spanish Galicia, its old town still enclosed by star-shaped ramparts of the 17th and 18th centuries.'],
         highlights=[
             H('발렌사 요새', 'Valença Fortress', '12~13세기 성벽을 왕정복고 전쟁 때 프랑스 기술자의 설계로 고쳐 쌓아 1661~1713년에 완성한 요새로, 성벽 안에 구시가가 있습니다. 1928년 국가 기념물이 됐습니다.', 'Walls first raised around 1200 and rebuilt to a French engineer’s design during the Restoration War, completed in 1661–1713, with the old town inside; a National Monument since 1928.', 'Fortaleza de Valença',
               min=90, max=120, b='no', n=FREE),
             H('발렌사 국제 다리', 'Valença International Bridge', '1886년 개통한 길이 318m의 철교로, 위층은 철도, 아래층은 차와 사람이 건넙니다. 스페인 기술자 펠라요 만세보가 설계했습니다.', 'A 318 m iron bridge opened in 1886, trains on the upper deck and cars and pedestrians below, designed by the Spanish engineer Pelayo Mancebo.', 'Ponte Internacional Valença Tui',
               min=30, max=45, b='no', n='걸어서 건널 수 있고, 건너편은 스페인이라 시계가 1시간 빨라집니다.|You can walk across; the far side is Spain, an hour ahead.'),
             H('투이 대성당', 'Tui Cathedral', '다리 건너 스페인 투이 구시가 한가운데의 대성당으로, 후기 로마네스크와 고딕 양식이 섞여 있습니다.', 'Across the bridge in the middle of Tui’s old town, a cathedral in late Romanesque and Gothic styles.', 'Catedral de Tui', NEAR,
               min=45, max=60),
             H('미뉴강 에코피스타', 'Ecopista do Rio Minho', '없어진 몬상선 철길을 따라 미뉴강 가로 발렌사와 몬상 사이 약 15km를 잇는 산책·자전거 길로, 2004년 첫 구간이 열렸습니다.', 'A walking and cycling path of about 15 km between Valença and Monção along the river Minho, on the old Monção railway line; the first stretch opened in 2004.', 'Ecopista do Rio Minho Valença',
               min=60, max=180, b='no', n=FREE),
         ],
         hubs="    air: [OPO('버스로 약 1시간 45분|about 1 hr 45 by bus')],\n    rail: [['Valença', '발렌사역', '비아나두카스텔루·비고행|to Viana do Castelo and Vigo']],\n",
         itinerary={'days': [['', 1, 2, 3]], 'trips': [['에코피스타|Ecopista', 4]]},
         season='요새 안 구시가는 일 년 내내 걷기 좋습니다. 다리 건너 스페인은 시간이 1시간 빠르니 식당·성당 시간을 확인하세요.|The walled old town is good all year; Spain across the bridge is an hour ahead, so check opening times there.',
         stay=centre('요새 안 구시가', 'Inside the fortress', 'Fortaleza de Valença', '성벽과 다리, 투이가 모두 걸어서 닿습니다.', 'The ramparts, the bridge and Tui are all on foot.'),
         routes=R(('porto', 'valenca', 'bus', 110, {'n': 'FlixBus'}),
                  ('viana-do-castelo', 'valenca', 'train', 36, None)),
         transit=dict(modes=['walk', 'train', 'bus'], ko='요새와 다리, 투이 구시가까지 모두 걸어서 다닙니다. 역은 요새 아래에 있습니다.', en='Walk everywhere: the fortress, the bridge and Tui’s old town; the station is below the fortress.'),
         hubs_file='hubs-central.ts', hubs_before="  'ponte-de-lima': {\n", itin_file='itinerary-iberia.ts', itin_before="  'ponte-de-lima': [",
         visit_file='visit-iberia.ts', visit_after=r"^  'ponte-de-lima-h4': v\(.*\),\n", stay_before="  'ponte-de-lima': [\n",
         transit_before="  'ponte-de-lima': {\n", apps="      ta('cp'),\n      ta('flixbus'),\n", places=None,
         daytrips=[]),
]

TRIPS = [
    ("'viana-do-castelo'", trip('valenca', '기차로 약 35분. 별 모양 요새 안 구시가를 걷고 국제 다리를 건너 스페인 투이 대성당까지 갑니다.|About 35 min by train: the walled old town, then across the international bridge to Tui Cathedral in Spain.')),
    ('porto', trip('valenca', '버스로 약 1시간 50분. 국경 요새 도시를 걷고 다리 건너 스페인 투이에 다녀옵니다.|About 1 hr 50 by bus: the border fortress town and a walk across to Tui in Spain.')),
]

if __name__ == '__main__':
    T.CITIES = CITIES
    T.main()
    for base, entry in TRIPS:
        add_trip(base, entry)
    print('valenca')
