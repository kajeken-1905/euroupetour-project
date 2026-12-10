#!/usr/bin/env python3
"""Spain batch 2 (2026-12-10, user decision): fourteen regional towns — Vejer de la Frontera, Setenil de las Bodegas
(ronda-h6 moves there), Frigiliana (malaga-h7), Jaén, Besalú (girona-h6), Xàtiva, Morella, Plasencia, Guadalupe, Zamora,
Soria, Cambados, Ourense and Getaria (san-sebastian-h8). City groups keep the 17 autonomous communities, the new towns
placed after their base.

Sources: English and Spanish Wikipedia for facts; hours marked to check locally unless the closing day is well known.
Travel times are the usual Renfe and regional bus times. Run once, after add_es_b1_cities.py."""
import add_daytrip_places3 as T
from add_daytrip_places3 import trip, village
from add_fr_b1_cities import H, add_trip
from add_de_b1_cities import centre
import add_es_b1_cities as B1
from add_es_b1_cities import C, R, hubs, walk, FREE, CHECK, MON, FEW, MAD, AGP, GRO, GRX, VLC, BJZ, XRY, SVQ, EAS

SCQ = "['Santiago–Rosalía de Castro (SCQ)', '산티아고 공항 (SCQ)', '산티아고 데 콤포스텔라|Santiago de Compostela']"
VGO = "['Vigo (VGO)', '비고 공항 (VGO)', '비고|Vigo']"
BIO = "['Bilbao (BIO)', '빌바오 공항 (BIO)', '빌바오|Bilbao']"
VLL = "['Valladolid (VLL)', '바야돌리드 공항 (VLL)', '바야돌리드|Valladolid']"
CDT = "['Castellón (CDT)', '카스테욘 공항 (CDT)', '카스테욘|Castellón']"
AN, CT, VC, EX, CL, GA, PV = '안달루시아', '카탈루냐', '발렌시아 지방', '에스트레마두라', '카스티야이레온', '갈리시아', '바스크 지방'

CITIES = [
    # ——— Andalusia ———
    C(id='vejer-de-la-frontera', after='cadiz', group_title=AN, ko='베헤르데라프론테라', en='Vejer de la Frontera',
      native='Vejer de la Frontera', lat=36.2523, lng=-5.9665,
      blurb=['카디스 남쪽 대서양 해안 가까운 언덕 위 하얀 마을. 무어 시대 골목과 성문이 남아 있고, 언덕 아래로 대서양과 해변이 보입니다.',
             'A white hill town near the Atlantic coast south of Cádiz, with Moorish lanes and gates and views down to the ocean and its beaches.'],
      highlights=[
          H('에스파냐 광장', 'Plaza de España', '야자수와 타일 장식 분수가 있는 마을 중심 광장으로, 하얀 집들이 둘러쌉니다.', 'The village’s main square, with palm trees and a tiled fountain amid white houses.', 'Plaza de España Vejer de la Frontera',
            min=20, max=30, b='no', n=FREE),
          H('베헤르 성', 'Vejer Castle', '마을 꼭대기의 무어 시대 성으로, 성벽 위에서 하얀 지붕들과 대서양이 보입니다.', 'The Moorish castle at the top of the village; from its walls you see the white rooftops and the Atlantic.', 'Castillo de Vejer de la Frontera',
            min=20, max=30, n=CHECK),
          H('디비노 살바도르 성당', 'Church of the Divine Saviour', '옛 모스크 자리에 선 성당으로, 무데하르와 고딕 양식이 섞여 있습니다.', 'A church on the site of the old mosque, mixing Mudéjar and Gothic styles.', 'Iglesia del Divino Salvador Vejer',
            min=15, max=20, n=CHECK),
          H('세구르 문', 'Arco de la Segur', '마을을 둘러싼 옛 성벽의 성문 가운데 하나로, 15세기 모습이 남아 있습니다.', 'One of the gates in the old town walls, kept from the 15th century.', 'Arco de la Segur Vejer',
            min=10, max=15, b='no', n=FREE),
      ],
      hubs=hubs([XRY, SVQ], ["['La Barca de Vejer', '라 바르카 데 베헤르 버스 정류장', '언덕 아래 국도변 · 카디스·타리파행|on the main road below the hill; buses to Cádiz and Tarifa']"]),
      itinerary={'days': [['', 1, 4, 3, 2]]},
      season='봄·가을이 좋고, 여름엔 근처 엘팔마르 해변을 찾는 사람들로 붐빕니다. 바람이 센 날이 많습니다.|Spring and autumn are best; in summer the town fills with visitors to the nearby El Palmar beach. It is often windy.',
      stay=village('카디스', 'Cádiz', 'Cádiz', '버스로 약 1시간입니다.', 'About 1 hr by bus.', '베헤르', 'Vejer'),
      routes=R(('cadiz', 'vejer-de-la-frontera', 'bus', 60, None), ('tarifa', 'vejer-de-la-frontera', 'bus', 45, None)),
      transit=walk('마을은 걸어서 다닙니다. 국도변 정류장에서 마을까지 가파른 오르막입니다.', 'Walk the village; it is a steep climb from the bus stop on the main road.'),
      daytrips=[('cadiz', trip('vejer-de-la-frontera', '버스로 약 1시간. 대서양이 내려다보이는 언덕 위 하얀 마을입니다.|About 1 hr by bus: a white hill town looking over the Atlantic.'))]),
    C(id='setenil-de-las-bodegas', after='ronda', group_title=AN, ko='세테닐데라스보데가스', en='Setenil de las Bodegas',
      native='Setenil de las Bodegas', lat=36.8636, lng=-5.1803,
      blurb=['트레호강이 깎아 낸 협곡 바위 아래에 집을 지은 하얀 마을. 거대한 바위가 지붕처럼 골목을 덮고 있습니다.',
             'A white village built into the rock walls of the gorge cut by the Trejo river, where huge overhangs roof the streets.'],
      highlights=[
          H('세테닐데라스보데가스', 'Setenil de las Bodegas', '바위 처마 아래로 하얀 집과 바가 늘어선 마을로, ‘해의 동굴’과 ‘그늘의 동굴’ 거리가 대표적입니다.', 'A village of white houses and bars beneath rock overhangs; the streets Cuevas del Sol and Cuevas de la Sombra are the best known.', 'Setenil de las Bodegas',
            min=90, max=120, b='no', n='론다에서 차로 약 20분입니다. 버스가 적습니다.|About 20 min by car from Ronda; buses are few.'),
          H('그늘의 동굴 거리', 'Calle Cuevas de la Sombra', '강을 따라 거대한 바위가 거리 전체를 덮어 낮에도 그늘이 지는 골목입니다.', 'A lane by the river roofed over entirely by an enormous overhang, shaded even at noon.', 'Calle Cuevas de la Sombra Setenil',
            min=15, max=20, b='no', n=FREE),
          H('나스르 왕조 성탑', 'Nasrid castle keep', '마을 꼭대기에 남은 무어 시대 성의 탑으로, 바위 마을 전체가 내려다보입니다.', 'The surviving tower of the Moorish castle at the top of the village, looking down over the rock-built houses.', 'Torre del Homenaje Setenil de las Bodegas',
            min=20, max=30, n=CHECK),
      ],
      hubs=hubs([AGP, SVQ], ["['Setenil de las Bodegas', '세테닐 버스 정류장', '론다행 버스 적음|few buses to Ronda']"]),
      itinerary={'days': [['', 1, 2, 3]]},
      season='봄·가을이 좋습니다. 한여름엔 바위 그늘 덕에 골목이 시원합니다.|Spring and autumn are best; in summer the rock overhangs keep the lanes cool.',
      stay=village('론다', 'Ronda', 'Ronda', '차로 약 20분입니다. 버스가 적습니다.', 'About 20 min by car; buses are few.', '세테닐', 'Setenil'),
      routes=R(('ronda', 'setenil-de-las-bodegas', 'bus', 30, {'n': '버스 적음 · 차로 약 20분|few buses · about 20 min by car'})),
      transit=walk('마을은 걸어서 다닙니다.', 'Walk the village.', ('walk',)),
      daytrips=[('ronda', trip('setenil-de-las-bodegas', '차로 약 20분. 바위 아래 지은 하얀 마을을 봅니다(버스 적음).|About 20 min by car: the white village built under the rock (few buses).'))]),
    C(id='frigiliana', after='nerja', group_title=AN, ko='프리힐리아나', en='Frigiliana', native='Frigiliana', lat=36.7917, lng=-3.8958,
      blurb=['네르하 뒤 산기슭의 하얀 마을. 무어인 거주지였던 옛 동네의 계단 골목이 꽃 화분으로 덮여 있고, 해안이 내려다보입니다.',
             'A white village on the hillside behind Nerja, whose old Moorish quarter of stepped lanes is hung with flowerpots, looking down to the coast.'],
      highlights=[
          H('프리힐리아나 옛 마을', 'Frigiliana old village', '무데하르 시대의 좁은 계단 골목이 이어진 하얀 마을로, 벽마다 마을 역사를 그린 타일이 붙어 있습니다.', 'A white village of narrow Mudéjar-era stepped lanes, with tiles on the walls telling the village’s history.', 'Frigiliana',
            min=60, max=90, b='no', n='네르하에서 버스로 약 15분입니다.|About 15 min by bus from Nerja.'),
          H('산안토니오 데 파두아 성당', 'Church of San Antonio de Padua', '17세기 르네상스 성당으로, 마을 위쪽 계단 골목 가운데에 있습니다.', 'A 17th-century Renaissance church in the middle of the stepped lanes of the upper village.', 'Iglesia de San Antonio de Padua Frigiliana',
            min=15, max=20, b='no', n=CHECK),
          H('엘 잉헤니오', 'El Ingenio', '16세기 귀족 저택을 고친 사탕수수 꿀 공장으로, 지금도 꿀을 만듭니다. 외관만 볼 수 있습니다.', 'A 16th-century palace turned into a cane-molasses factory that still makes molasses; seen from outside.', 'El Ingenio Frigiliana',
            min=10, max=15, b='no', n='외관만 볼 수 있습니다.|Outside only.'),
      ],
      hubs=hubs([AGP], ["['Frigiliana', '프리힐리아나 버스 정류장', '네르하행 버스|buses to Nerja']"]),
      itinerary={'days': [['', 1, 2, 3]]},
      season='봄·가을이 좋고, 8월 말 ‘세 문화 축제’ 때 마을이 붐빕니다.|Spring and autumn are best; the village is packed for the Festival of the Three Cultures in late August.',
      stay=village('네르하', 'Nerja', 'Nerja', '버스로 약 15분입니다.', 'About 15 min by bus.', '프리힐리아나', 'Frigiliana'),
      routes=R(('nerja', 'frigiliana', 'bus', 15, None), ('malaga', 'frigiliana', 'bus', 90, {'n': '네르하 갈아타기|change at Nerja'})),
      transit=walk('마을은 걸어서 다닙니다. 계단이 많습니다.', 'Walk the village; there are many steps.', ('walk',)),
      daytrips=[('malaga', trip('frigiliana', '버스로 약 1시간 30분(네르하 갈아타기). 꽃 화분이 걸린 하얀 계단 골목 마을입니다.|About 1 hr 30 by bus via Nerja: a white village of stepped lanes hung with flowerpots.')),
                ('nerja', trip('frigiliana', '버스로 약 15분. 산기슭의 하얀 계단 골목 마을입니다.|About 15 min by bus: the white hillside village of stepped lanes.'))]),
    C(id='jaen', after='baeza', group_title=AN, ko='하엔', en='Jaén', native='Jaén', lat=37.7796, lng=-3.7849,
      blurb=['끝없는 올리브 숲에 둘러싸인 안달루시아 북부의 주도. 산 위의 산타카탈리나 성 아래로 르네상스 대성당이 서 있고, 스페인에서 가장 큰 아랍 목욕탕 유적이 남아 있습니다.',
             'The provincial capital of northern Andalusia, ringed by endless olive groves, with a Renaissance cathedral below the Santa Catalina castle on the mountain and the largest surviving Arab baths in Spain.'],
      highlights=[
          H('하엔 대성당', 'Jaén Cathedral', '건축가 반델비라가 설계한 르네상스 대성당으로, 예수의 얼굴이 찍혔다는 ‘성스러운 얼굴’ 천을 모십니다.', 'The Renaissance cathedral designed by Andrés de Vandelvira, keeping the Santo Rostro, a cloth said to bear the face of Christ.', 'Catedral de Jaén',
            min=45, max=60, n=CHECK),
          H('산타카탈리나 성', 'Santa Catalina Castle', '시내 위 산꼭대기의 성으로, 일부는 국영 호텔 파라도르입니다. 십자가 전망대에서 올리브 숲 평원이 끝없이 보입니다.', 'The mountaintop castle above the city, part of it a parador hotel; from the cross lookout the olive-grove plain stretches to the horizon.', 'Castillo de Santa Catalina Jaén',
            min=60, max=90, n='시내에서 차나 택시로 약 15분입니다.|About 15 min by car or taxi from the centre.'),
          H('아랍 목욕탕', 'Arab Baths', '빌라르돔파르도 궁전 지하에 남은 11세기 아랍 목욕탕으로, 스페인에서 가장 큰 규모입니다.', 'The 11th-century Arab baths beneath the Villardompardo palace, the largest in Spain.', 'Baños Árabes de Jaén',
            min=45, max=60, c='mon', n='월요일에 닫습니다. 무료입니다.|Closed on Mondays; free.'),
          H('하엔 박물관', 'Museum of Jaén', '이베리아 시대 조각을 모은 박물관으로, 기원전 조각상 군상 ‘포르쿠나의 전사들’이 유명합니다.', 'A museum of Iberian-era sculpture, famous for the pre-Roman group of warriors from Porcuna.', 'Museo de Jaén',
            min=45, max=60, c='mon', n=MON),
      ],
      hubs=hubs([GRX], ["['Estación de Autobuses de Jaén', '하엔 버스터미널', '그라나다·우베다·바에사행|buses to Granada, Úbeda and Baeza']"],
                ["['Jaén', '하엔역', '마드리드행 열차|trains to Madrid']"]),
      itinerary={'days': [['', 1, 3, 4, 2]]},
      season='봄·가을이 좋고, 한여름 낮은 40도 가까이 오릅니다. 올리브 수확은 11~1월입니다.|Spring and autumn are best; summer afternoons near 40 °C. The olive harvest runs November–January.',
      stay=centre('대성당 주변', 'Around the cathedral', 'Catedral de Jaén', '대성당과 아랍 목욕탕이 걸어서 닿습니다.', 'The cathedral and Arab baths on foot.'),
      routes=R(('granada', 'jaen', 'bus', 70, None), ('baeza', 'jaen', 'bus', 50, None), ('madrid', 'jaen', 'train', 240, {'fa': '아토차역|Madrid Atocha'})),
      transit=walk('시내는 걸어서 다니고, 성은 차나 택시로 오릅니다.', 'Walk the centre; take a car or taxi up to the castle.'),
      daytrips=[('granada', trip('jaen', '버스로 약 1시간 10분. 르네상스 대성당과 아랍 목욕탕, 산 위의 성을 봅니다.|About 1 hr 10 by bus: the Renaissance cathedral, the Arab baths and the mountaintop castle.'))]),
    # ——— Catalonia ———
    C(id='besalu', after='figueres', group_title=CT, ko='베살루', en='Besalú', native='Besalú', lat=42.1990, lng=2.6988,
      blurb=['플루비아강 위 중세 돌다리로 들어가는 가로차 지방의 중세 마을. 중세 유대인 공동체의 의식용 목욕탕 미크베가 남아 있습니다.',
             'A medieval town in the Garrotxa entered across a fortified bridge over the Fluvià, with the mikveh, the ritual bath of its medieval Jewish community.'],
      highlights=[
          H('베살루 중세 마을', 'Besalú medieval town', '돌길과 아치가 이어진 중세 마을로, 광장과 성당이 작게 모여 있습니다.', 'A medieval town of stone lanes and arches, with its squares and churches close together.', 'Besalú',
            min=60, max=90, b='no', n='지로나에서 버스로 약 45분입니다.|About 45 min by bus from Girona.'),
          H('베살루 다리', 'Besalú Bridge', '플루비아강을 꺾어지며 건너는 11~12세기 돌다리로, 가운데 성문 탑이 서 있습니다.', 'An 11th–12th-century stone bridge that crosses the Fluvià at an angle, with a gate tower in the middle.', 'Pont de Besalú',
            min=15, max=20, b='no', n=FREE),
          H('미크베', 'Mikveh', '중세 유대인 지구에 남은 12세기 의식용 목욕탕으로, 스페인에 남은 몇 안 되는 예입니다.', 'A 12th-century ritual bath in the medieval Jewish quarter, one of the few left in Spain.', 'Micvé de Besalú',
            min=20, max=30, b='rec', n='관광 안내소 가이드 투어로 봅니다.|Seen on a guided tour from the tourist office.'),
          H('산페레 수도원 성당', 'Monastery church of Sant Pere', '10세기에 세운 베네딕토회 수도원의 로마네스크 성당입니다.', 'The Romanesque church of a Benedictine monastery founded in the 10th century.', 'Monestir de Sant Pere de Besalú',
            min=15, max=20, n=CHECK),
      ],
      hubs=hubs([GRO], ["['Besalú', '베살루 버스 정류장', '지로나·올로트행 버스|buses to Girona and Olot']"]),
      itinerary={'days': [['', 2, 1, 3, 4]]},
      season='봄·가을이 좋습니다. 9월 첫 주말엔 중세 축제가 열립니다.|Spring and autumn are best; a medieval fair fills the town on the first weekend of September.',
      stay=village('지로나', 'Girona', 'Girona', '버스로 약 45분입니다.', 'About 45 min by bus.', '베살루', 'Besalú'),
      routes=R(('girona', 'besalu', 'bus', 45, None)),
      transit=walk('마을은 걸어서 다닙니다.', 'Walk the town.', ('walk',)),
      daytrips=[('girona', trip('besalu', '버스로 약 45분. 강 위의 중세 돌다리와 유대인 목욕탕이 남은 마을입니다.|About 45 min by bus: the medieval bridge over the river and the Jewish ritual bath.'))]),
    # ——— Valencian Community ———
    C(id='xativa', after='valencia', group_title=VC, ko='샤티바', en='Xàtiva', native='Xàtiva', lat=38.9897, lng=-0.5186,
      blurb=['발렌시아 남쪽 산등성이 위 긴 성 아래의 옛 도시. 교황 두 명을 낸 보르자 가문의 고향이고, 유럽 최초의 종이 공장이 있던 곳으로 전해집니다.',
             'An old town below a long castle on a ridge south of Valencia, home of the Borja (Borgia) family that gave two popes, and said to have had Europe’s first paper mill.'],
      highlights=[
          H('샤티바 성', 'Xàtiva Castle', '산등성이를 따라 길게 이어진 성으로, 두 성채와 성벽 위에서 발렌시아 평야가 내려다보입니다.', 'A castle stretched along the ridge, with two keeps; from its walls you look over the Valencian plain.', 'Castell de Xàtiva',
            min=90, max=120, n='시내에서 오르막을 걸어서 약 40분이고, 관광 열차도 다닙니다.|About 40 min uphill on foot from town; a tourist train also runs.'),
          H('샤티바 참사회 성당', 'Collegiate Basilica of Xàtiva', '구시가의 큰 르네상스 성당으로, 앞 광장에 보르자 교황 칼릭스투스 3세와 알렉산데르 6세의 동상이 서 있습니다.', 'The great Renaissance church of the old town, with statues of the Borja popes Callixtus III and Alexander VI in front.', 'Seu de Xàtiva',
            min=20, max=30, n=CHECK),
          H('사자 분수', 'Font del Lleó', '시청 근처 시내 중심의 19세기 초 분수로, 꼭대기 사자상과 아래 두 물줄기가 둥근 수반으로 물을 쏟습니다.', 'An early-19th-century fountain in the centre near the town hall, where a lion on top and two spouts below pour into a round basin.', 'Font del Lleó Xàtiva',
            min=10, max=15, b='no', n=FREE),
      ],
      hubs=hubs([VLC], ["['Estació d’Autobusos de Xàtiva', '샤티바 버스터미널']"],
                ["['Xàtiva', '샤티바역', '발렌시아 로달리아 C-2·지역 열차|Valencia Rodalia C-2 and regional trains']"]),
      itinerary={'days': [['', 2, 3, 1]]},
      season='봄·가을이 좋고, 한여름 낮은 덥습니다. 8월 중순엔 큰 박람회 축제가 열립니다.|Spring and autumn are best; summer afternoons are hot. A big fair takes over the town in mid-August.',
      stay=village('발렌시아', 'Valencia', 'Valencia', '기차로 약 1시간입니다.', 'About 1 hr by train.', '샤티바', 'Xàtiva'),
      routes=R(('valencia', 'xativa', 'train', 60, {'n': '로달리아 C-2|Rodalia C-2'})),
      transit=walk('구시가는 걸어서 다니고, 성까지는 오르막이거나 관광 열차를 탑니다.', 'Walk the old town; climb or take the tourist train to the castle.'),
      daytrips=[('valencia', trip('xativa', '기차로 약 1시간. 산등성이의 긴 성과 보르자 교황의 고향을 봅니다.|About 1 hr by train: the long castle on the ridge and the Borja popes’ home town.'))]),
    C(id='morella', after='peniscola', group_title=VC, ko='모레야', en='Morella', native='Morella', lat=40.6197, lng=-0.0997,
      blurb=['발렌시아 지방 북쪽 내륙 산지에서 바위산 꼭대기 성 아래로 성벽이 마을을 통째로 두른 요새 마을.',
             'A fortress town in the mountains of the northern Valencian interior, wholly ringed by walls below a castle on a rocky peak.'],
      highlights=[
          H('모레야 성', 'Morella Castle', '마을 꼭대기 바위산 위의 성으로, 오르는 길에 옛 수도원을 지나고 정상에서 주변 산지가 내려다보입니다.', 'The castle on the rock above the town; the climb passes an old convent, and the top looks over the surrounding mountains.', 'Castell de Morella',
            min=60, max=90, n=CHECK),
          H('산타마리아 라 마요르 대성당', 'Basilica of Santa María la Mayor', '고딕 성당으로, 신자석 위로 나선 계단이 오르는 독특한 성가대석이 있습니다.', 'A Gothic church with an unusual raised choir reached by a spiral staircase.', 'Basílica de Santa María la Mayor Morella',
            min=20, max=30, n=CHECK),
          H('모레야 성벽', 'Morella walls', '마을을 2km 넘게 두른 14세기 성벽으로, 성문 여섯 개가 남아 있습니다.', 'The 14th-century walls running over 2 km round the town, with six gates.', 'Murallas de Morella',
            min=30, max=45, b='no', n=FREE),
      ],
      hubs=hubs([CDT, VLC], ["['Morella', '모레야 버스 정류장', '비나로스·카스테욘행 버스 적음|few buses to Vinaròs and Castellón']"]),
      itinerary={'days': [['', 3, 2, 1]]},
      season='봄·가을이 좋습니다. 해발 약 1,000m라 겨울엔 춥고 눈이 오기도 합니다.|Spring and autumn are best; at about 1,000 m it is cold in winter and can snow.',
      stay=village('페니스콜라', 'Peñíscola', 'Peñíscola', '차로 약 1시간입니다. 버스가 적습니다.', 'About 1 hr by car; buses are few.', '모레야', 'Morella'),
      routes=R(('peniscola', 'morella', 'bus', 90, {'n': '비나로스 경유 · 버스 적음 · 차로 약 1시간|via Vinaròs · few buses · about 1 hr by car'})),
      transit=walk('마을은 걸어서 다닙니다. 오르막이 많습니다.', 'Walk the town; it is hilly.', ('walk',)),
      daytrips=[('peniscola', trip('morella', '차로 약 1시간. 성벽이 통째로 두른 산속 요새 마을입니다(버스 적음).|About 1 hr by car: the walled fortress town in the mountains (few buses).'))]),
    # ——— Extremadura ———
    C(id='plasencia', after='trujillo', group_title=EX, ko='플라센시아', en='Plasencia', native='Plasencia', lat=40.0300, lng=-6.0880,
      blurb=['헤르테 강변의 성벽 도시. 옛 대성당과 새 대성당이 한 몸으로 붙어 있고, 봄이면 벚꽃으로 하얗게 덮이는 헤르테 계곡의 관문입니다.',
             'A walled town on the Jerte river, where the old and new cathedrals are joined as one building, and the gateway to the Jerte valley, white with cherry blossom in spring.'],
      highlights=[
          H('플라센시아 대성당', 'Plasencia Cathedrals', '로마네스크 옛 대성당과 짓다 만 고딕·르네상스 새 대성당이 한 건물로 붙어 있습니다.', 'The Romanesque old cathedral and the unfinished Gothic-Renaissance new one, joined in a single building.', 'Catedral de Plasencia',
            min=45, max=60, n=CHECK),
          H('플라센시아 마요르 광장', 'Plaza Mayor of Plasencia', '아케이드가 둘러싼 광장으로, 시청 시계탑의 종 치는 인형 ‘아부엘로 마요르가’이 유명합니다.', 'An arcaded square, known for the bell-striking figure “Abuelo Mayorga” on the town-hall clock.', 'Plaza Mayor de Plasencia',
            min=20, max=30, b='no', n=FREE),
          H('플라센시아 성벽', 'Plasencia walls', '12세기에 쌓은 성벽으로, 상당 부분과 여러 성문이 남아 있습니다.', 'The 12th-century walls, much of them and several gates still standing.', 'Muralla de Plasencia',
            min=30, max=45, b='no', n=FREE),
      ],
      hubs=hubs([BJZ, MAD], ["['Estación de Autobuses de Plasencia', '플라센시아 버스터미널', '카세레스·마드리드·살라망카행|buses to Cáceres, Madrid and Salamanca']"],
                ["['Plasencia', '플라센시아역', '시내까지 버스나 택시|bus or taxi to the centre']"]),
      itinerary={'days': [['', 2, 1, 3]]},
      season='헤르테 계곡 벚꽃은 3월 말~4월 초가 절정입니다. 한여름 낮은 덥습니다.|The Jerte valley cherry blossom peaks in late March and early April; summer afternoons are hot.',
      stay=centre('마요르 광장 주변', 'Around the Plaza Mayor', 'Plaza Mayor de Plasencia', '대성당과 성벽이 걸어서 닿습니다.', 'The cathedrals and walls on foot.'),
      routes=R(('caceres', 'plasencia', 'bus', 60, None), ('salamanca', 'plasencia', 'bus', 120, None)),
      transit=walk('구시가는 걸어서 다닙니다.', 'Walk the old town.', ('walk',)),
      daytrips=[('caceres', trip('plasencia', '버스로 약 1시간. 두 대성당이 붙은 성벽 도시입니다. 봄엔 헤르테 계곡 벚꽃과 함께 보기 좋습니다.|About 1 hr by bus: the walled town with its twin cathedrals, best paired with the Jerte cherry blossom in spring.'))]),
    C(id='guadalupe', after='plasencia', group_title=EX, ko='과달루페', en='Guadalupe', native='Guadalupe', lat=39.4517, lng=-5.3275,
      blurb=['비요카스 산지 속 순례 마을. 14세기부터 스페인 왕실이 아낀 과달루페 성모 수도원이 마을 한가운데 서 있으며 유네스코 세계유산입니다.',
             'A pilgrimage village in the Villuercas mountains, centred on the Royal Monastery of Our Lady of Guadalupe, favoured by Spanish kings since the 14th century and a UNESCO World Heritage Site.'],
      highlights=[
          H('과달루페 왕립 수도원', 'Royal Monastery of Santa María de Guadalupe', '무데하르 회랑과 성물실의 수르바란 연작, 검은 성모상이 있는 수도원으로, 콜럼버스도 다녀갔습니다.', 'A monastery with a Mudéjar cloister, Zurbarán’s series in the sacristy and the black Virgin; Columbus came here too.', 'Real Monasterio de Santa María de Guadalupe',
            min=60, max=90, b='rec', n='수도원 내부는 가이드 투어로만 봅니다.|The interior is seen only on a guided tour.'),
          H('산타마리아 광장', 'Plaza de Santa María', '수도원 정면 앞 광장으로, 계단과 분수, 아케이드 집이 둘러쌉니다.', 'The square before the monastery’s façade, with steps, a fountain and arcaded houses.', 'Plaza de Santa María de Guadalupe',
            min=20, max=30, b='no', n=FREE),
      ],
      hubs=hubs([BJZ, MAD], ["['Guadalupe', '과달루페 버스 정류장', '마드리드·카세레스행 버스 적음|few buses to Madrid and Cáceres']"]),
      itinerary={'days': [['', 2, 1]]},
      season='봄·가을이 좋습니다. 9월 8일 무렵 성모 축일에 순례자가 몰립니다.|Spring and autumn are best; pilgrims crowd in for the Virgin’s feast around 8 September.',
      stay=village('트루히요', 'Trujillo', 'Trujillo', '차로 약 1시간 10분입니다. 버스가 적습니다.', 'About 1 hr 10 by car; buses are few.', '과달루페', 'Guadalupe'),
      routes=R(('trujillo', 'guadalupe', 'bus', 90, {'n': '버스 적음 · 차로 약 1시간 10분|few buses · about 1 hr 10 by car'}),
               ('madrid', 'guadalupe', 'bus', 210, {'fa': '남부 버스터미널|Estación Sur', 'n': '하루 한두 편|one or two a day'})),
      transit=walk('마을은 걸어서 다닙니다.', 'Walk the village.', ('walk',)),
      daytrips=[('trujillo', trip('guadalupe', '차로 약 1시간 10분. 산속 순례 마을의 왕립 수도원을 봅니다(버스 적음).|About 1 hr 10 by car: the royal monastery of the mountain pilgrimage village (few buses).'))]),
    # ——— Castile and León ———
    C(id='zamora', after='salamanca', group_title=CL, ko='사모라', en='Zamora', native='Zamora', lat=41.5034, lng=-5.7467,
      blurb=['두에로강 위 바위 언덕의 성벽 도시. 로마네스크 성당이 스무 곳 넘게 남아 ‘로마네스크의 도시’라 불리며, 성주간 행렬이 엄숙하기로 유명합니다.',
             'A walled town on a rocky rise above the Duero, called the “city of the Romanesque” for its more than twenty Romanesque churches and famous for its solemn Holy Week processions.'],
      highlights=[
          H('사모라 대성당', 'Zamora Cathedral', '비늘 무늬 돔이 얹힌 12세기 로마네스크 대성당으로, 박물관에 플랑드르 태피스트리가 있습니다.', 'A 12th-century Romanesque cathedral crowned by a scale-patterned dome, with Flemish tapestries in its museum.', 'Catedral de Zamora',
            min=45, max=60, n=CHECK),
          H('사모라 성', 'Zamora Castle', '대성당 옆 언덕 끝의 성으로, 성벽 위에서 두에로강과 돌다리가 보입니다.', 'The castle at the end of the rise beside the cathedral; from its walls you see the Duero and the stone bridge.', 'Castillo de Zamora',
            min=30, max=45, n=CHECK),
          H('사모라 돌다리', 'Puente de Piedra', '두에로강을 건너는 중세 돌다리로, 강 건너에서 보는 구시가 풍경이 좋습니다.', 'The medieval stone bridge over the Duero; the view of the old town from the far bank is the best.', 'Puente de Piedra Zamora',
            min=20, max=30, b='no', n=FREE),
          H('막달레나 성당', 'Church of La Magdalena', '구시가 중심 거리의 로마네스크 성당으로, 장식이 화려한 남쪽 정문이 유명합니다.', 'A Romanesque church on the old town’s main street, famous for its richly carved south portal.', 'Iglesia de la Magdalena Zamora',
            min=15, max=20, n=CHECK),
      ],
      hubs=hubs([MAD, VLL], ["['Estación de Autobuses de Zamora', '사모라 버스터미널', '살라망카·바야돌리드행|buses to Salamanca and Valladolid']"],
                ["['Zamora', '사모라역', '마드리드행 고속열차 · 구시가까지 걸어서 약 25분|high-speed trains to Madrid; about 25 min walk to the old town']"]),
      itinerary={'days': [['', 1, 2, 4, 3]]},
      season='봄·가을이 좋고, 성주간 행렬 때는 숙소가 일찍 찹니다. 겨울엔 춥고 안개가 잦습니다.|Spring and autumn are best; rooms fill early for Holy Week. Winters are cold and foggy.',
      stay=centre('구시가', 'Old town', 'Plaza Mayor de Zamora', '대성당과 성당 거리가 걸어서 닿습니다.', 'The cathedral and Romanesque churches on foot.'),
      routes=R(('madrid', 'zamora', 'train', 95, {'fa': '차마르틴역|Madrid Chamartín', 'n': '고속열차|high-speed train'}),
               ('salamanca', 'zamora', 'bus', 60, None)),
      transit=walk('구시가는 걸어서 다닙니다.', 'Walk the old town.', ('walk',)),
      daytrips=[('salamanca', trip('zamora', '버스로 약 1시간. 두에로강 위 로마네스크 성당의 도시입니다.|About 1 hr by bus: the city of Romanesque churches above the Duero.'))]),
    C(id='soria', after='valladolid', group_title=CL, ko='소리아', en='Soria', native='Soria', lat=41.7636, lng=-2.4649,
      blurb=['두에로강 상류의 조용한 고원 도시. 아라비아풍 아치 회랑의 산후안 데 두에로 수도원과 강변 절벽 위 은수자 성당이 있고, 시인 안토니오 마차도가 사랑한 곳입니다.',
             'A quiet upland town on the upper Duero, with the Moorish-style arched cloister of San Juan de Duero and a hermitage on the riverside cliff; the poet Antonio Machado loved it.'],
      highlights=[
          H('산후안 데 두에로 수도원', 'San Juan de Duero', '두에로강 건너 템플 기사단과 관련된 수도원 터로, 서로 다른 아치가 얽힌 독특한 회랑이 남아 있습니다.', 'The remains of a monastery across the Duero linked to the military orders, with a unique cloister of interlaced arches.', 'Monasterio de San Juan de Duero',
            min=30, max=45, c='mon', n=MON),
          H('산사투리오 은수자 성당', 'Hermitage of San Saturio', '두에로 강변 절벽 동굴 위에 지은 바로크 은수자 성당으로, 강변 산책로로 걸어갑니다.', 'A Baroque hermitage built over a cave in the cliff by the Duero, reached along the riverside path.', 'Ermita de San Saturio',
            min=45, max=60, b='no', n='시내에서 강변을 따라 걸어서 약 30분입니다.|About 30 min on foot along the river from the centre.'),
          H('산토도밍고 성당', 'Church of Santo Domingo', '정면 전체를 성경 조각으로 덮은 로마네스크 성당입니다.', 'A Romanesque church whose whole façade is carved with biblical scenes.', 'Iglesia de Santo Domingo Soria',
            min=15, max=20, n=CHECK),
          H('누만티노 박물관', 'Numantine Museum', '로마에 맞서 싸운 켈티베리아 도시 누만시아의 유물을 모은 박물관입니다.', 'A museum of finds from Numantia, the Celtiberian town that held out against Rome.', 'Museo Numantino',
            min=45, max=60, c='mon', n=MON),
      ],
      hubs=hubs([MAD], ["['Estación de Autobuses de Soria', '소리아 버스터미널', '마드리드·사라고사행|buses to Madrid and Zaragoza']"],
                ["['Soria', '소리아역', '마드리드행 열차 적음|few trains to Madrid']"]),
      itinerary={'days': [['', 3, 4, 1, 2]]},
      season='여름이 선선해 좋고, 해발 1,000m가 넘어 겨울엔 매우 춥습니다. 6월 말엔 산후안 축제가 열립니다.|Summer is pleasantly cool; above 1,000 m it is very cold in winter. The San Juan fiestas fill late June.',
      stay=centre('시내 중심', 'Town centre', 'Plaza Mayor de Soria', '성당과 박물관이 걸어서 닿고, 강변까지 걸어서 약 15분입니다.', 'The churches and museum on foot, about 15 min’s walk to the river.'),
      routes=R(('madrid', 'soria', 'bus', 150, {'fa': '남부 버스터미널|Estación Sur'}), ('zaragoza', 'soria', 'bus', 120, None)),
      transit=walk('시내와 강변은 걸어서 다닙니다.', 'Walk the town and the river.', ('walk',)),
      daytrips=[]),
    # ——— Galicia ———
    C(id='cambados', after='pontevedra', group_title=GA, ko='캄바도스', en='Cambados', native='Cambados', lat=42.5143, lng=-8.8133,
      blurb=['아로사만 해안의 알바리뇨 와인 수도. 돌 저택이 늘어선 구시가와 바닷가 폐허 성당이 있고, 8월 첫 주말엔 알바리뇨 축제가 열립니다.',
             'The Albariño wine capital on the Arousa estuary, with an old quarter of stone manor houses and a ruined church by the sea; the Albariño festival fills the first weekend of August.'],
      highlights=[
          H('페피냔스 광장과 저택', 'Pazo de Fefiñáns', '아치로 이어진 광장 옆의 16세기 귀족 저택으로, 안에 알바리뇨 와이너리가 있습니다.', 'A 16th-century manor house by an arcaded square, with an Albariño winery inside.', 'Pazo de Fefiñáns',
            min=45, max=60, n='와이너리 견학은 예약하세요.|Book the winery visit.'),
          H('산타 마리냐 도소 유적', 'Ruins of Santa Mariña Dozo', '지붕이 무너진 고딕 성당 유적으로, 둘레는 묘지입니다.', 'The roofless ruins of a Gothic church, surrounded by a cemetery.', 'Ruinas de Santa Mariña Dozo',
            min=15, max=20, b='no', n=FREE),
          H('산사두르니뇨 탑', 'Tower of San Sadurniño', '바닷가 작은 섬에 남은 옛 요새 탑의 폐허입니다.', 'The ruins of an old fort tower on a tiny islet by the shore.', 'Torre de San Sadurniño Cambados',
            min=15, max=20, b='no', n=FREE),
      ],
      hubs=hubs([VGO, SCQ], ["['Estación de Autobuses de Cambados', '캄바도스 버스터미널', '폰테베드라·산티아고행|buses to Pontevedra and Santiago']"]),
      itinerary={'days': [['', 1, 2, 3]]},
      season='여름이 좋고 8월 첫 주말 알바리뇨 축제 땐 숙소가 일찍 찹니다. 비가 잦은 지역입니다.|Summer is best, and rooms fill early for the Albariño festival on the first weekend of August; rain is frequent.',
      stay=village('폰테베드라', 'Pontevedra', 'Pontevedra', '버스로 약 45분입니다.', 'About 45 min by bus.', '캄바도스', 'Cambados'),
      routes=R(('pontevedra', 'cambados', 'bus', 45, None), ('santiago', 'cambados', 'bus', 75, None)),
      transit=walk('마을은 걸어서 다닙니다.', 'Walk the town.', ('walk',)),
      daytrips=[('pontevedra', trip('cambados', '버스로 약 45분. 알바리뇨 와인의 고향으로, 돌 저택 와이너리를 찾습니다.|About 45 min by bus: the home of Albariño wine, with a winery in a stone manor house.'))]),
    C(id='ourense', after='cambados', group_title=GA, ko='오우렌세', en='Ourense', native='Ourense', lat=42.3358, lng=-7.8639,
      blurb=['미뇨강 변의 온천 도시. 시내 광장에서 뜨거운 샘물이 솟고, 강을 따라 무료 노천 온천이 이어집니다.',
             'A hot-spring city on the Miño, where hot water rises in a square in the centre and free open-air pools line the river.'],
      highlights=[
          H('아스 부르가스', 'As Burgas', '시내 한가운데에서 60도가 넘는 온천수가 솟는 샘으로, 옆에 노천 온천탕이 있습니다.', 'Springs in the city centre where water above 60 °C rises, with open-air pools beside them.', 'As Burgas Ourense',
            min=20, max=60, b='no', n='샘은 무료이고 온천탕은 운영 시간을 확인하세요.|The springs are free; check the pool hours.'),
          H('산마르티뇨 대성당', 'Ourense Cathedral', '12~13세기 대성당으로, 산티아고 대성당 영광의 문을 본뜬 ‘낙원의 문’이 있습니다.', 'The 12th–13th-century cathedral, with the Pórtico do Paraíso modelled on Santiago’s Portico of Glory.', 'Catedral de Ourense',
            min=30, max=45, n=CHECK),
          H('로마 다리', 'Roman Bridge', '미뇨강을 건너는 다리로, 로마 시대 기초 위에 중세에 다시 지었습니다.', 'The bridge over the Miño, rebuilt in the Middle Ages on Roman foundations.', 'Ponte Romana Ourense',
            min=15, max=20, b='no', n=FREE),
          H('아우타리스 온천', 'Termas de Outariz', '미뇨 강변의 노천 온천 단지로, 무료 탕과 유료 일본식 온천이 함께 있습니다.', 'An open-air thermal complex on the Miño, with free pools and a paid Japanese-style spa.', 'Termas de Outariz',
            min=90, max=120, n='시내에서 관광 열차나 버스로 약 15분입니다.|About 15 min from the centre by tourist train or bus.'),
      ],
      hubs=hubs([VGO, SCQ], ["['Estación de Autobuses de Ourense', '오우렌세 버스터미널']"],
                ["['Ourense', '오우렌세역', '마드리드·산티아고행 고속열차 · 시내까지 버스|high-speed trains to Madrid and Santiago; bus to the centre']"]),
      itinerary={'days': [['', 1, 2, 3], ['', 4]]},
      season='온천은 일 년 내내 좋고, 특히 비 오는 겨울에 노천탕이 인기입니다.|The hot springs are good all year, and the open-air pools are especially popular on rainy winter days.',
      stay=centre('구시가', 'Old town', 'Praza Maior Ourense', '대성당과 아스 부르가스가 걸어서 닿습니다.', 'The cathedral and As Burgas on foot.'),
      routes=R(('santiago', 'ourense', 'train', 40, {'n': '고속열차|high-speed train'}),
               ('madrid', 'ourense', 'train', 135, {'fa': '차마르틴역|Madrid Chamartín', 'n': '고속열차|high-speed train'})),
      transit=walk('구시가는 걸어서 다니고, 강변 온천은 관광 열차나 버스로 갑니다.', 'Walk the old town; take the tourist train or bus to the riverside spas.'),
      daytrips=[('santiago', trip('ourense', '고속열차로 약 40분. 시내에 온천이 솟는 도시로, 강변 노천 온천을 즐깁니다.|About 40 min by high-speed train: a city with hot springs in its centre and open-air pools by the river.'))]),
    # ——— Basque Country ———
    C(id='getaria', after='hondarribia', group_title=PV, ko='게타리아', en='Getaria', native='Getaria', lat=43.3036, lng=-2.2042,
      blurb=['바스크 해안의 어항 마을. 쥐 모양 섬 ‘게타리아의 쥐’가 항구를 막아 주고, 디자이너 크리스토발 발렌시아가의 고향이자 차콜리 와인과 생선 숯불구이로 유명합니다.',
             'A fishing village on the Basque coast sheltered by the mouse-shaped island known as the “Mouse of Getaria”, home of the designer Cristóbal Balenciaga and famous for txakoli wine and grilled fish.'],
      highlights=[
          H('게타리아 마을과 항구', 'Getaria village & harbour', '돌길 골목과 항구를 따라 생선을 숯불에 굽는 식당이 모인 어촌 마을입니다.', 'A fishing village of stone lanes and a harbour lined with restaurants grilling fish over charcoal.', 'Getaria',
            min=60, max=90, b='no', n='산세바스티안에서 버스로 약 45분입니다.|About 45 min by bus from San Sebastián.'),
          H('크리스토발 발렌시아가 박물관', 'Cristóbal Balenciaga Museum', '고향 마을에 세운 발렌시아가 박물관으로, 그의 드레스와 디자인을 모았습니다.', 'The museum in his home village devoted to Balenciaga, with his dresses and designs.', 'Cristóbal Balenciaga Museoa',
            min=60, max=90, n=CHECK),
          H('산살바도르 성당', 'Church of San Salvador', '바닥이 비탈진 독특한 고딕 성당으로, 아래로 골목이 지나갑니다.', 'An unusual Gothic church with a sloping floor and a lane passing beneath it.', 'Iglesia de San Salvador Getaria',
            min=15, max=20, b='no', n=CHECK),
          H('산안톤산(게타리아의 쥐)', 'Monte San Antón', '항구 앞 쥐 모양 섬으로, 방파제로 이어져 등대까지 걸어 오를 수 있습니다.', 'The mouse-shaped island in front of the harbour, joined by a breakwater; walk up to the lighthouse.', 'Monte San Antón Getaria',
            min=45, max=60, b='no', n=FREE),
      ],
      hubs=hubs([EAS, BIO], ["['Getaria', '게타리아 버스 정류장', '산세바스티안·사라우츠행 버스|buses to San Sebastián and Zarautz']"]),
      itinerary={'days': [['', 1, 3, 4, 2]]},
      season='여름이 가장 활기차고, 해안 산책로는 봄·가을이 좋습니다. 비가 잦은 지역입니다.|Summer is liveliest; the coastal path is best in spring and autumn. It rains often here.',
      stay=village('산세바스티안', 'San Sebastián', 'Donostia-San Sebastián', '버스로 약 45분입니다.', 'About 45 min by bus.', '게타리아', 'Getaria'),
      routes=R(('san-sebastian', 'getaria', 'bus', 45, None)),
      transit=walk('마을은 걸어서 다닙니다. 사라우츠까지 해안 산책로가 이어집니다.', 'Walk the village; a coastal path runs to Zarautz.', ('walk',)),
      daytrips=[('san-sebastian', trip('getaria', '버스로 약 45분. 생선 숯불구이와 차콜리 와인의 어촌, 발렌시아가 박물관을 봅니다.|About 45 min by bus: the fishing village of grilled fish and txakoli, and the Balenciaga museum.'))]),
]

MOVED = {'ronda-h6': 'setenil-de-las-bodegas-h1', 'malaga-h7': 'frigiliana-h1', 'girona-h6': 'besalu-h1',
         'san-sebastian-h8': 'getaria-h1'}

ITIN = [
    ("  ronda: { days: [['', 5, 3, 1, 2, 4]], trips: [['세테닐 데 라스 보데가스|Setenil de las Bodegas', 6]] },\n",
     "  ronda: { days: [['', 5, 3, 1, 2, 4]] },\n"),
    ("  malaga: { days: [['', 3, 11, 13, 2, 12, 8, 1, 5, 9, 4]], trips: [['미하스|Mijas', 6], ['프리힐리아나|Frigiliana', 7], ['카미니토 델 레이|Caminito del Rey', 10]] },\n",
     "  malaga: { days: [['', 3, 11, 13, 2, 12, 8, 1, 5, 9, 4]], trips: [['미하스|Mijas', 6], ['카미니토 델 레이|Caminito del Rey', 10]] },\n"),
    ("  'san-sebastian': { days: [['', 5, 7, 6, 1, 3, 2, 10, 9, 4]], trips: [['게타리아|Getaria', 8]] },\n",
     "  'san-sebastian': { days: [['', 5, 7, 6, 1, 3, 2, 10, 9, 4]] },\n"),
    ("  girona: { days: [['', 4, 2, 1, 5, 3]], trips: [['베살루|Besalú', 6]] },\n", "  girona: { days: [['', 4, 2, 1, 5, 3]] },\n"),
]

if __name__ == '__main__':
    B1.MOVED = MOVED
    B1.ITIN = ITIN
    own = []
    for c in CITIES:
        own += c['daytrips']
        c['daytrips'] = []
    urls = B1.keep_maps()
    B1.geo_moves()
    for old in MOVED:
        B1.remove_sight(old)
    T.CITIES = CITIES
    T.main()
    B1.set_maps(urls)
    B1.fix_itineraries()
    for base, entry in own:
        add_trip(f"'{base}'" if '-' in base else base, entry)
    print(len(CITIES), 'cities')
