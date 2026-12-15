#!/usr/bin/env python3
"""Finland batch 1 (2026-12-15, user approved): football and regional towns — Seinäjoki (new South Ostrobothnia
group), Kokkola (new Central Ostrobothnia group), Kajaani (new Kainuu group), Espoo, Järvenpää, Loviisa, Uusikaupunki,
Parainen, Hamina, Kouvola, Jakobstad, Joensuu, Raahe and Tornio. Groups follow the official region numbering:
South Ostrobothnia (14) after Central Finland, Central Ostrobothnia (16) after Ostrobothnia, Kainuu (18) after
North Ostrobothnia.

Moved sights keep their checked Google Maps links: Turku's archipelago entry becomes Parainen's, and Kemi's
Tornio–Haparanda entry becomes Tornio's.

Sources: English and Finnish Wikipedia for facts (Alvar Aalto's Aalto Centre in Seinäjoki with the Lakeuden Risti
church of 1960; Kokkola's Neristan and the British landing boat captured in 1854; Kajaani Castle ruins; EMMA in the
WeeGee building and Tapiola garden city; Ainola, Sibelius's home from 1904; Loviisa old town and Svartholm fortress;
the Bonk Museum; Hamina's octagonal town plan; Verla groundwood and board mill, UNESCO 1996; Repovesi's Lapinsalmi
bridge; Skata in Jakobstad; Joensuu town hall by Eliel Saarinen; Raahe's Pekkatori and Per Brahe; Tornio church of
1686). Town coordinates from Wikipedia. Travel times are the usual VR train and bus times. Run once."""
import re

import add_daytrip_places3 as T
import add_es_b1_cities as ES
from add_daytrip_places import rd, wr
from add_daytrip_places3 import trip, village
from add_fr_b1_cities import H, add_trip
from add_it_b1_cities import hubs

FREE = '무료입니다.|Free.'
CHECK = '운영 시간은 계절마다 달라 현지에서 확인하세요.|Hours change with the season; check locally.'
SUMMER = '여름철 위주로 엽니다. 운영 기간을 미리 확인하세요.|Mainly open in summer; check the season before you go.'
HEL = 'HEL()'
TKU = "['Turku (TKU)', '투르쿠 공항 (TKU)']"
VAA = "['Vaasa (VAA)', '바사 공항 (VAA)']"
KOK = "['Kokkola-Pietarsaari (KOK)', '코콜라·피에타르사리 공항 (KOK)']"
KAJ = "['Kajaani (KAJ)', '카야니 공항 (KAJ)']"
JOE = "['Joensuu (JOE)', '요엔수 공항 (JOE)']"
OUL = "['Oulu (OUL)', '오울루 공항 (OUL)']"
KEM = "['Kemi-Tornio (KEM)', '케미·토르니오 공항 (KEM)']"

VF = 'visit-nordic.ts'
MOVED = {'turku-h8': 'parainen-h1', 'kemi-h3': 'tornio-h1'}
ITIN = [
    ("  turku: { days: [['', 2, 7, 6, 4, 3, 9], ['', 5, 1]], trips: [['투르쿠 군도|Turku archipelago', 8]] },",
     "  turku: { days: [['', 2, 7, 6, 4, 3, 9], ['', 5, 1]] },"),
    ("  kemi: { days: [['', 2]], trips: [['쇄빙선 삼포호|Icebreaker Sampo', 1], ['토르니오–하파란다|Tornio–Haparanda', 3]] },",
     "  kemi: { days: [['', 2]], trips: [['쇄빙선 삼포호|Icebreaker Sampo', 1]] },"),
]


def R(*rows):
    out = ''
    for a, b, m, n, note in rows:
        out += f"  r('{a}', '{b}', '{m}', {n}" + (f", {{ n: '{note}' }}" if note else '') + '),\n'
    return [('routes-central.ts', r"^  r\('helsinki', 'tampere', 'train', 95\),\n", out)]


def C(**k):
    d = dict(country='fi', hubs_file='hubs-central.ts', hubs_before='  // —— is ——\n', itin_file='itinerary-north.ts',
             itin_before='  hameenlinna: ', visit_file=VF, visit_after=r"^  'inari-h4': v\(.*\),\n",
             stay_before='  uppsala: [', transit_before='  reykjanesbaer: {', apps='', places=None, daytrips=[])
    d.update(k)
    return d


def walk(ko, en, modes=('walk', 'bus', 'taxi')):
    return dict(modes=list(modes), ko=ko, en=en)


def town(ko, en, q, note):
    return [(ko, en, q, '처음 가는 여행에 추천|Best for a first visit', note)]


US, VS, KY, PO, PK, PP, LA = ('우시마', '바르시나이스수오미', '퀴멘락소', '포흐얀마', '북카렐리아', '북포흐얀마', '라플란드')

CITIES = [
    # ——— South Ostrobothnia (new group, after Central Finland) ———
    C(id='seinajoki', after='jyvaskyla', group_title=None, ko='세이네요키', en='Seinäjoki', native='Seinäjoki', lat=62.7903, lng=22.8403,
      blurb=['남포흐얀마의 철도 교차점 도시. 알바르 알토가 교회와 시청, 도서관, 극장을 한데 설계한 ‘알토 센터’가 있어 건축 여행지로 손꼽힙니다.',
             'South Ostrobothnia’s railway junction town, known for the Aalto Centre, where Alvar Aalto designed the church, town hall, library and theatre as one ensemble.'],
      highlights=[
          H('라케우덴 리스티 교회', 'Lakeuden Risti Church', '1960년 완성된 알토의 교회로, 65m 높이의 흰 종탑이 평원 어디서나 보여 ‘평원의 십자가’라 불립니다.', 'Aalto’s church of 1960, whose 65 m white bell tower can be seen across the plains, hence its name, the “Cross of the Plains”.', 'Lakeuden Risti',
            min=30, max=45, n=CHECK),
          H('알토 센터', 'Aalto Centre', '교회 앞 광장을 둘러싼 시청과 도서관, 극장으로, 알토가 설계한 공공건물이 이만큼 모인 곳은 드뭅니다.', 'The town hall, library and theatre around the square by the church, a rare complete group of Aalto’s civic buildings.', 'Seinäjoen kaupungintalo',
            min=45, max=60, b='no', n=FREE),
          H('퇴르내베 박물관 지구', 'Törnävä museum area', '강가 옛 영지에 남포흐얀마 지방 박물관과 옛 화약 공장 건물이 모인 공원입니다.', 'A riverside former estate with the South Ostrobothnia regional museum and the buildings of an old gunpowder works.', 'Törnävän museoalue',
            min=45, max=75, b='no', n=SUMMER),
      ],
      hubs=hubs([VAA, HEL], ["['Seinäjoen matkakeskus', '세이네요키 버스터미널']"], ["['Seinäjoki', '세이네요키역', '헬싱키·오울루·바사행|trains to Helsinki, Oulu and Vaasa']"]),
      itinerary={'days': [['', 1, 2, 3]]},
      season='5~9월이 좋습니다. 여름엔 록 페스티벌 프로빈시가 열립니다.|May–September; the Provinssi rock festival is held in summer.',
      stay=town('세이네요키 시내', 'Seinäjoki centre', 'Seinäjoki', '역과 알토 센터가 걸어서 닿습니다.|The station and the Aalto Centre on foot.'),
      routes=R(('helsinki', 'seinajoki', 'train', 160, None), ('tampere', 'seinajoki', 'train', 75, None), ('seinajoki', 'vaasa', 'train', 50, None)),
      transit=walk('시내는 걸어서 다니고, 퇴르내베는 버스나 자전거로 갑니다.', 'Walk the centre; bus or cycle to Törnävä.'),
      daytrips=[]),
    # ——— Ostrobothnia ———
    C(id='jakobstad', after='vaasa', group_title=PO, ko='야콥스타드', en='Jakobstad', native='Jakobstad / Pietarsaari', lat=63.6750, lng=22.7028,
      blurb=['스웨덴어를 쓰는 주민이 많은 해안 도시로, 핀란드어 이름은 피에타르사리입니다. 18세기 목조 가옥이 모인 스카타 지구와 옛 범선을 되살린 배가 있습니다.',
             'A largely Swedish-speaking coastal town, Pietarsaari in Finnish, with the Skata district of 18th-century wooden houses and a rebuilt old sailing ship.'],
      highlights=[
          H('스카타 목조 마을', 'Skata', '선원과 노동자가 살던 18~19세기 목조 가옥 수백 채가 남은 동네로, 핀란드에서 손꼽히는 목조 지구입니다.', 'Hundreds of 18th- and 19th-century wooden houses of sailors and workers, one of Finland’s finest wooden districts.', 'Skata Jakobstad',
            min=45, max=60, b='no', n=FREE),
          H('야콥스타드 바펜호', 'Jacobstads Wapen', '1755년 이 도시에서 만든 범선을 그대로 다시 지은 배로, 여름엔 항구에 정박하거나 항해를 나갑니다.', 'A full-size replica of a sailing ship built here in 1755, moored in the harbour or out sailing in summer.', 'Jacobstads Wapen',
            min=30, max=45, n=SUMMER),
          H('페데르쇠레 교회', 'Pedersöre Church', '15세기 돌 교회로, 1985년 불탔다가 옛 모습대로 다시 지었습니다.', 'A 15th-century stone church, burned in 1985 and rebuilt as it was.', 'Pedersöre kyrka',
            min=15, max=30, b='no', n=CHECK),
      ],
      hubs=hubs([KOK, VAA], ["['Jakobstad busstation', '야콥스타드 버스터미널']"], ["['Bennäs (Pännäinen)', '벤네스역', '시내까지 버스 약 15분|about 15 min by bus to town']"]),
      itinerary={'days': [['', 1, 2, 3]]},
      season='6~8월이 좋습니다. 범선과 바닷가가 가장 활기찹니다.|June–August, when the ship and seafront are liveliest.',
      stay=town('야콥스타드 시내', 'Jakobstad centre', 'Jakobstad', '스카타와 항구가 걸어서 닿습니다.|Skata and the harbour on foot.'),
      routes=R(('vaasa', 'jakobstad', 'bus', 100, None), ('helsinki', 'jakobstad', 'train', 240, '벤네스역에서 버스|bus from Bennäs')),
      transit=walk('시내와 스카타는 걸어서 다닙니다.', 'Walk the centre and Skata.'),
      daytrips=[('vaasa', trip('jakobstad', '버스로 약 1시간 40분. 스카타 목조 마을과 범선을 봅니다.|About 1 hr 40 min by bus: the Skata wooden district and the sailing ship.'))]),
    # ——— Central Ostrobothnia (new group, after Ostrobothnia) ———
    C(id='kokkola', after='jakobstad', group_title=None, ko='코콜라', en='Kokkola', native='Kokkola / Karleby', lat=63.8385, lng=23.1307,
      blurb=['중앙포흐얀마의 항구 도시. 목조 가옥이 늘어선 옛 동네 네리스탄과 1854년 크림 전쟁 때 빼앗은 영국 상륙정을 둔 ‘영국 공원’이 있습니다.',
             'Central Ostrobothnia’s port town, with Neristan, its old wooden quarter, and the English Park, where a British landing boat captured in the Crimean War of 1854 is kept.'],
      highlights=[
          H('네리스탄', 'Neristan', '어부와 선원이 살던 옛 동네로, 좁은 골목에 18~19세기 목조 가옥이 이어집니다.', 'The old quarter of fishermen and sailors, with 18th- and 19th-century wooden houses along narrow lanes.', 'Neristan Kokkola',
            min=45, max=60, b='no', n=FREE),
          H('영국 공원', 'English Park', '1854년 영국 해군의 상륙을 막아내고 빼앗은 보트가 정자 안에 보관된 공원입니다.', 'A park whose pavilion holds a boat seized when a British naval landing was beaten off in 1854.', 'Englantilainen puisto Kokkola',
            min=15, max=30, b='no', n=FREE),
          H('K.H. 렌룬드 박물관', 'K.H. Renlund Museum', '지역 역사와 미술을 보여 주는 박물관으로, 네리스탄 근처 옛 건물들에 나뉘어 있습니다.', 'The museum of local history and art, spread over old buildings near Neristan.', 'K.H. Renlundin museo',
            min=45, max=75, n=CHECK),
      ],
      hubs=hubs([KOK, OUL], ["['Kokkolan linja-autoasema', '코콜라 버스터미널']"], ["['Kokkola', '코콜라역', '헬싱키·오울루행|trains to Helsinki and Oulu']"]),
      itinerary={'days': [['', 1, 2, 3]]},
      season='6~8월이 좋습니다.|June–August.',
      stay=town('코콜라 시내', 'Kokkola centre', 'Kokkola', '역과 네리스탄이 걸어서 닿습니다.|The station and Neristan on foot.'),
      routes=R(('seinajoki', 'kokkola', 'train', 70, None), ('kokkola', 'oulu', 'train', 85, None)),
      transit=walk('시내는 걸어서 다닙니다.', 'Walk the centre.'),
      daytrips=[]),
    # ——— North Ostrobothnia ———
    C(id='raahe', after='ruka', group_title=PP, ko='라헤', en='Raahe', native='Raahe', lat=64.6846, lng=24.4794,
      blurb=['17세기 페르 브라헤 백작이 세운 항구 도시로, 바둑판 길에 목조 가옥이 늘어선 옛 시가지가 잘 남아 있습니다.',
             'A port town founded in the 17th century by Count Per Brahe, whose grid-plan old town of wooden houses is well preserved.'],
      highlights=[
          H('라헤 옛 시가지', 'Old Raahe', '바둑판처럼 반듯한 길에 18~19세기 목조 가옥이 이어지는 동네로, 핀란드 목조 도시 중 손꼽힙니다.', 'Straight grid streets of 18th- and 19th-century wooden houses, one of Finland’s best wooden towns.', 'Pekkatori Raahe',
            min=45, max=60, b='no', n=FREE),
          H('라헤 박물관', 'Raahe Museum', '옛 세관 건물의 박물관으로, 항구 도시의 무역과 범선 시대를 보여 줍니다.', 'A museum in the old customs house, on the port’s trade and the age of sail.', 'Raahen museo',
            min=45, max=60, n=CHECK),
          H('라헤 교회', 'Raahe Church', '19세기에 지은 돌 교회로, 옛 시가지 남쪽 언덕에 있습니다.', 'A 19th-century stone church on the rise south of the old town.', 'Raahen kirkko',
            min=15, max=20, b='no', n=CHECK),
      ],
      hubs=hubs([OUL], ["['Raahen linja-autoasema', '라헤 버스터미널', '오울루행|to Oulu']"], None),
      itinerary={'days': [['', 1, 2, 3]]},
      season='6~8월이 좋습니다.|June–August.',
      stay=village('오울루', 'Oulu', 'Oulu', '버스로 약 1시간 10분입니다.', 'About 1 hr 10 min by bus.', '라헤', 'Raahe'),
      routes=R(('oulu', 'raahe', 'bus', 70, None)),
      transit=walk('옛 시가지는 걸어서 다닙니다.', 'Walk the old town.'),
      daytrips=[('oulu', trip('raahe', '버스로 약 1시간 10분. 목조 옛 시가지와 항구 박물관을 봅니다.|About 1 hr 10 min by bus: the wooden old town and the port museum.'))]),
    # ——— Kainuu (new group, after North Ostrobothnia) ———
    C(id='kajaani', after='raahe', group_title=None, ko='카야니', en='Kajaani', native='Kajaani', lat=64.2273, lng=27.7285,
      blurb=['카이누 지방의 중심 도시. 강 한가운데 섬에 17세기 성터가 남아 있고, 숲과 호수가 많은 동부 내륙 여행의 거점입니다.',
             'The main town of Kainuu, with 17th-century castle ruins on an island in the river; a base for the forests and lakes of the eastern interior.'],
      highlights=[
          H('카야니 성터', 'Kajaani Castle ruins', '17세기 초 강 가운데 섬에 지은 성으로, 대북방 전쟁 때 무너져 돌담만 남았습니다. 다리 위에서 내려다봅니다.', 'An early-17th-century castle on a river island, ruined in the Great Northern War; its walls are seen from the bridge above.', 'Kajaanin linna',
            min=20, max=30, b='no', n=FREE),
          H('카야니 교회', 'Kajaani Church', '1896년 지은 네오고딕 목조 교회로, 높은 첨탑이 시내에서 보입니다.', 'A Neo-Gothic wooden church of 1896 whose tall spire stands over the town.', 'Kajaanin kirkko',
            min=15, max=20, b='no', n=CHECK),
          H('카이누 박물관', 'Kainuu Museum', '카이누 지방의 역사와 숲의 생활, 시인 엘리아스 뢴로트와 이 지방의 인연을 보여 주는 박물관입니다.', 'The museum of Kainuu’s history and forest life, and of the region’s links with Elias Lönnrot, who compiled the Kalevala.', 'Kainuun museo',
            min=45, max=60, n=CHECK),
      ],
      hubs=hubs([KAJ, OUL], ["['Kajaanin linja-autoasema', '카야니 버스터미널']"], ["['Kajaani', '카야니역', '오울루·쿠오피오·헬싱키행|trains to Oulu, Kuopio and Helsinki']"]),
      itinerary={'days': [['', 1, 2, 3]]},
      season='6~8월 백야, 겨울엔 크로스컨트리 스키가 좋습니다.|June–August for the long light; winter for cross-country skiing.',
      stay=town('카야니 시내', 'Kajaani centre', 'Kajaani', '역과 성터, 강변이 걸어서 닿습니다.|The station, castle ruins and river on foot.'),
      routes=R(('oulu', 'kajaani', 'train', 125, None), ('kuopio', 'kajaani', 'train', 100, None)),
      transit=walk('시내는 걸어서 다닙니다.', 'Walk the centre.'),
      daytrips=[]),
    # ——— Uusimaa ———
    C(id='espoo', after='helsinki', group_title=US, ko='에스포', en='Espoo', native='Espoo / Esbo', lat=60.2055, lng=24.6559,
      blurb=['헬싱키 서쪽에 붙은 핀란드 제2의 도시. 현대 미술관 EMMA와 전원도시 타피올라, 알토가 설계한 대학 캠퍼스가 있고 숲과 바다가 가깝습니다.',
             'Finland’s second-largest city, just west of Helsinki, with the EMMA modern art museum, the garden city of Tapiola and a university campus designed by Aalto.'],
      highlights=[
          H('EMMA 에스포 현대 미술관', 'EMMA – Espoo Museum of Modern Art', '옛 인쇄소 건물을 고친 문화 센터 WeeGee 안의 큰 현대 미술관입니다.', 'A large modern art museum in WeeGee, a culture centre made from an old printing works.', 'EMMA Espoo Museum of Modern Art',
            min=60, max=120, c='mon', n='월요일은 쉽니다.|Closed on Mondays.'),
          H('타피올라 전원도시', 'Tapiola garden city', '1950~60년대 숲속에 지은 전원도시로, 분수 연못과 문화 센터, 루수부오리가 설계한 콘크리트 교회가 있습니다.', 'A garden city built in the woods in the 1950s–60s, with a fountain pool, culture centre and Ruusuvuori’s concrete church.', 'Tapiolan kirkko',
            min=45, max=75, b='no', n=FREE),
          H('알토 대학교 오타니에미 캠퍼스', 'Aalto University, Otaniemi', '알바르 알토가 설계한 붉은 벽돌 본관과 강당이 있는 캠퍼스로, 숲속 오타니에미 예배당도 가깝습니다.', 'The campus whose red-brick main building and auditorium were designed by Alvar Aalto; the woodland Otaniemi chapel is nearby.', 'Aalto University Undergraduate Centre',
            min=45, max=60, b='no', n=FREE),
          H('비트레스크', 'Hvitträsk', '엘리엘 사리넨 등 세 건축가가 1903년 호숫가에 지은 집 겸 작업실로, 지금은 박물관입니다.', 'The lakeside home and studio built in 1903 by Eliel Saarinen and two partners, now a museum.', 'Hvitträsk',
            min=60, max=90, n=CHECK, group=('근교 당일치기', 'Day trip')),
      ],
      hubs=hubs([HEL], ["['Tapiola', '타피올라 버스터미널']"], ["['Espoon keskus', '에스포역'], ['Leppävaara', '레패배라역']"]),
      itinerary={'days': [['', 2, 1, 3]], 'trips': [['비트레스크|Hvitträsk', 4]]},
      season='5~9월이 좋습니다. 미술관은 한 해 내내 엽니다.|May–September; the museums are open all year.',
      stay=village('헬싱키', 'Helsinki', 'Helsinki', '메트로로 타피올라까지 약 15분입니다.', 'About 15 min by metro to Tapiola.', '에스포', 'Espoo'),
      routes=R(('helsinki', 'espoo', 'train', 25, '타피올라는 메트로로 약 15분|metro to Tapiola about 15 min')),
      transit=walk('메트로가 헬싱키 시내와 타피올라, 오타니에미를 잇습니다.', 'The metro links central Helsinki with Tapiola and Otaniemi.', ('walk', 'bus', 'metro')),
      daytrips=[('helsinki', trip('espoo', '메트로로 약 15분. EMMA 미술관과 타피올라 전원도시를 봅니다.|About 15 min by metro: the EMMA museum and the Tapiola garden city.'))]),
    C(id='jarvenpaa', after='espoo', group_title=US, ko='예르벤페', en='Järvenpää', native='Järvenpää', lat=60.4737, lng=25.0899,
      blurb=['투술라 호숫가의 도시. 장 시벨리우스가 반세기를 산 집 ‘아이놀라’가 있고, 호숫가를 따라 20세기 초 화가·작가들의 집이 이어집니다.',
             'A town by Lake Tuusula, home to Ainola, where Jean Sibelius lived for half a century, with the homes of early-20th-century painters and writers along the shore.'],
      highlights=[
          H('아이놀라', 'Ainola', '시벨리우스가 1904년부터 아내 아이노와 산 목조 주택으로, 정원에 두 사람이 묻혀 있습니다.', 'The wooden house where Sibelius lived with his wife Aino from 1904; both are buried in the garden.', 'Ainola',
            min=45, max=75, n='5월~9월에만 엽니다.|Open only from May to September.'),
          H('할로센니에미', 'Halosenniemi', '화가 페카 할로넨이 호숫가에 지은 통나무 화실 겸 집으로, 지금은 미술관입니다.', 'Painter Pekka Halonen’s log studio-home on the lakeshore, now a museum.', 'Halosenniemi',
            min=45, max=60, n=CHECK),
          H('투술라 호수 길', 'Tuusula Lake Road', '아이놀라와 할로센니에미, 작가 유하니 아호의 집 아홀라를 잇는 호숫가 문화 길입니다.', 'The lakeside road linking Ainola, Halosenniemi and Ahola, the home of writer Juhani Aho.', 'Ahola Järvenpää',
            min=60, max=120, b='no', n=FREE),
      ],
      hubs=hubs([HEL], None, ["['Järvenpää', '예르벤페역', '헬싱키행 근교 열차|commuter trains to Helsinki']"]),
      itinerary={'days': [['', 1, 3, 2]]},
      season='5~9월이 좋습니다. 아이놀라는 여름에만 엽니다.|May–September; Ainola opens only in summer.',
      stay=village('헬싱키', 'Helsinki', 'Helsinki', '근교 열차로 약 30분입니다.', 'About 30 min by commuter train.', '예르벤페', 'Järvenpää'),
      routes=R(('helsinki', 'jarvenpaa', 'train', 30, None)),
      transit=walk('역에서 아이놀라까지 걸어서 약 30분, 버스나 자전거도 좋습니다.', 'About 30 min on foot from the station to Ainola; buses and bikes also work.'),
      daytrips=[('helsinki', trip('jarvenpaa', '근교 열차로 약 30분. 시벨리우스의 집 아이놀라와 투술라 호수의 화가 집을 봅니다(아이놀라는 5~9월).|About 30 min by commuter train: Sibelius’s home Ainola and the painters’ houses on Lake Tuusula (Ainola May–September).'))]),
    C(id='loviisa', after='porvoo', group_title=US, ko='로비사', en='Loviisa', native='Loviisa / Lovisa', lat=60.4569, lng=26.2250,
      blurb=['1745년 세운 해안 도시로, 목조 가옥이 이어지는 옛 시가지와 바다 위 스바르톨마 요새가 있습니다. 여름 피서지로 사랑받아 왔습니다.',
             'A coastal town founded in 1745, with a wooden old town and Svartholm sea fortress offshore; a long-loved summer resort.'],
      highlights=[
          H('로비사 옛 시가지', 'Loviisa old town', '큰 화재를 피한 18~19세기 목조 가옥이 언덕 길을 따라 남아 있습니다.', '18th- and 19th-century wooden houses that escaped the great fire, lining the hillside lanes.', 'Loviisan kirkko',
            min=45, max=60, b='no', n=FREE),
          H('스바르톨마 요새', 'Svartholm Fortress', '18세기 스웨덴이 지은 바다 요새로, 여름엔 항구에서 배가 다닙니다.', 'An 18th-century Swedish sea fortress, reached by boat from the harbour in summer.', 'Svartholma',
            min=90, max=150, b='no', n='여름(6~8월)에만 배가 다닙니다.|Boats run only in summer (June–August).'),
          H('스트룀포르스 제철소 마을', 'Strömfors Ironworks', '강가에 붉은 목조 건물이 모인 옛 제철소 마을로, 공방과 카페가 있습니다.', 'An old ironworks village of red wooden buildings by the river, with craft shops and a café.', 'Strömforsin ruukki',
            min=60, max=90, b='no', n=SUMMER, group=('근교 당일치기', 'Day trip')),
      ],
      hubs=hubs([HEL], ["['Loviisan linja-autoasema', '로비사 버스터미널', '헬싱키·포르보행|to Helsinki and Porvoo']"], None),
      itinerary={'days': [['', 1]], 'trips': [['스바르톨마 요새|Svartholm Fortress', 2], ['스트룀포르스 제철소|Strömfors Ironworks', 3]]},
      season='6~8월이 좋습니다. 요새행 배는 여름에만 다닙니다.|June–August; boats to the fortress run only in summer.',
      stay=town('로비사 시내', 'Loviisa centre', 'Loviisa', '버스터미널과 옛 시가지가 가깝습니다.|Near the bus station and the old town.'),
      routes=R(('helsinki', 'loviisa', 'bus', 75, None), ('porvoo', 'loviisa', 'bus', 35, None)),
      transit=walk('옛 시가지는 걸어서 다니고, 요새는 항구에서 배로 갑니다.', 'Walk the old town; take the boat from the harbour to the fortress.', ('walk', 'bus', 'ferry')),
      daytrips=[('porvoo', trip('loviisa', '버스로 약 35분. 목조 옛 시가지와 여름 요새 배를 봅니다.|About 35 min by bus: the wooden old town and, in summer, the fortress boat.'))]),
    # ——— Southwest Finland ———
    C(id='parainen', after='naantali', group_title=VS, ko='파라이넨', en='Parainen', native='Parainen / Pargas', lat=60.3036, lng=22.2989,
      blurb=['투르쿠 군도로 들어가는 첫 섬마을. 다리와 배로 섬을 잇는 ‘군도 순환로’의 출발점이며, 중세 돌 교회가 있습니다.',
             'The first island town of the Turku archipelago and the start of the Archipelago Trail of bridges and ferries, with a medieval stone church.'],
      highlights=[
          H('군도 순환로', 'Archipelago Trail', '2만 개 남짓한 섬이 이어지는 군도로, 다리와 배로 섬을 잇는 ‘군도 순환로’를 따라 섬마을에 다녀옵니다.', 'An archipelago of some 20,000 islands; follow the Archipelago Trail of bridges and ferries out to the island villages.', 'Parainen',
            min=300, max=480, b='no', n='섬 사이 연락선은 무료이고, 여름엔 배편이 많아집니다.|The ferries between islands are free; more boats run in summer.'),
          H('파라이넨 교회', 'Parainen Church', '14세기에 지은 돌 교회로, 안쪽 벽돌 아치와 오래된 벽화가 남아 있습니다.', 'A 14th-century stone church with brick vaults and old wall paintings inside.', 'Paraisten kirkko',
            min=15, max=30, b='no', n=CHECK),
          H('나우보 항구', 'Nagu harbour', '군도 순환로 다음 섬 나우보의 항구로, 여름엔 요트와 카페로 붐빕니다.', 'The harbour of Nagu, the next island on the trail, busy with yachts and cafés in summer.', 'Nagu gästhamn',
            min=60, max=120, b='no', n=SUMMER),
      ],
      hubs=hubs([TKU, HEL], ["['Paraisten linja-autoasema', '파라이넨 버스터미널', '투르쿠행|to Turku']"], None,
                ["['Lillmälö', '릴멜뢰 선착장', '나우보행 연락선|ferries to Nagu']"]),
      itinerary={'days': [['', 2]], 'trips': [['군도 순환로|Archipelago Trail', 1, 3]]},
      season='6~8월이 가장 좋습니다. 겨울엔 연락선이 줄어듭니다.|June–August; ferries thin out in winter.',
      stay=village('투르쿠', 'Turku', 'Turku', '버스로 약 30~40분입니다.', 'About 30–40 min by bus.', '파라이넨', 'Parainen'),
      routes=R(('turku', 'parainen', 'bus', 35, None)),
      transit=walk('섬 사이는 무료 연락선으로 건넙니다. 차나 자전거가 편합니다.', 'Free ferries link the islands; a car or bike is easiest.', ('walk', 'bus', 'ferry')),
      daytrips=[('turku', trip('parainen', '버스로 약 30~40분. 군도 순환로의 첫 섬마을과 중세 교회를 봅니다.|About 30–40 min by bus: the first island town of the Archipelago Trail and its medieval church.'))]),
    C(id='uusikaupunki', after='parainen', group_title=VS, ko='우시카우풍키', en='Uusikaupunki', native='Uusikaupunki', lat=60.8000, lng=21.4083,
      blurb=['1617년 세운 해안 도시로, 목조 가옥이 늘어선 옛 시가지와 가상의 회사 ‘봉크’를 꾸며 낸 유머러스한 박물관이 있습니다.',
             'A coastal town founded in 1617, with a wooden old town and a tongue-in-cheek museum devoted to the fictional Bonk company.'],
      highlights=[
          H('봉크 박물관', 'Bonk Museum', '세상에 없는 ‘봉크 회사’의 엉뚱한 기계들을 진짜처럼 전시한 박물관입니다.', 'A museum showing the absurd machines of the imaginary Bonk company as if they were real.', 'Bonk Museum Uusikaupunki',
            min=45, max=60, n=SUMMER),
          H('옛 교회와 목조 시가지', 'Old church & wooden town', '1629년 지은 옛 교회 주변으로 목조 가옥이 이어지는 옛 시가지입니다.', 'The wooden old town around the old church of 1629.', 'Uudenkaupungin vanha kirkko',
            min=45, max=60, b='no', n=FREE),
          H('우시카우풍키 문화사 박물관', 'Uusikaupunki Museum of Cultural History', '19세기 선주의 저택에 바다 무역 도시의 생활을 보여 주는 박물관입니다.', 'A 19th-century shipowner’s house showing life in the seafaring town.', 'Uudenkaupungin kulttuurihistoriallinen museo',
            min=30, max=45, n=CHECK),
      ],
      hubs=hubs([TKU, HEL], ["['Uudenkaupungin linja-autoasema', '우시카우풍키 버스터미널', '투르쿠행|to Turku']"], None),
      itinerary={'days': [['', 2, 1, 3]]},
      season='6~8월이 좋습니다. 봉크 박물관은 여름에 엽니다.|June–August; the Bonk Museum opens in summer.',
      stay=village('투르쿠', 'Turku', 'Turku', '버스로 약 1시간 10분입니다.', 'About 1 hr 10 min by bus.', '우시카우풍키', 'Uusikaupunki'),
      routes=R(('turku', 'uusikaupunki', 'bus', 70, None)),
      transit=walk('옛 시가지는 걸어서 다닙니다.', 'Walk the old town.'),
      daytrips=[('turku', trip('uusikaupunki', '버스로 약 1시간 10분. 목조 옛 시가지와 봉크 박물관을 봅니다(박물관은 여름).|About 1 hr 10 min by bus: the wooden old town and the Bonk Museum (summer).'))]),
    # ——— Kymenlaakso ———
    C(id='hamina', after='kotka', group_title=KY, ko='하미나', en='Hamina', native='Hamina', lat=60.5697, lng=27.1981,
      blurb=['둥근 광장을 중심으로 길이 바큇살처럼 뻗은 팔각형 요새 도시. 18세기 요새 성벽 안에 시청과 두 교회가 광장을 둘러쌉니다.',
             'An octagonal fortress town whose streets radiate like spokes from a round square, where the town hall and two churches stand inside 18th-century ramparts.'],
      highlights=[
          H('하미나 요새', 'Hamina Fortress', '18세기에 쌓은 별 모양 요새로, 성벽 안 보루에서 여름마다 군악 축제가 열립니다.', 'An 18th-century star-shaped fortress whose bastions host a military music festival in summer.', 'Haminan linnoitus',
            min=45, max=60, b='no', n=FREE),
          H('시청 광장', 'Town Hall Square', '팔각형 도시 한가운데의 둥근 광장으로, 1789년 지은 시청이 서 있습니다.', 'The round square at the heart of the octagonal town, with the town hall of 1789.', 'Haminan raatihuone',
            min=20, max=30, b='no', n=FREE),
          H('하미나 교회와 정교회', 'Hamina Church & Orthodox Church', '광장을 사이에 둔 신고전 양식 루터교회와 정교회로, 요새 도시의 두 얼굴을 보여 줍니다.', 'A Neoclassical Lutheran church and an Orthodox church facing each other across the square.', 'Haminan kirkko',
            min=20, max=30, b='no', n=CHECK),
      ],
      hubs=hubs([HEL], ["['Haminan linja-autoasema', '하미나 버스터미널', '코트카·헬싱키행|to Kotka and Helsinki']"], None),
      itinerary={'days': [['', 2, 1, 3]]},
      season='5~9월이 좋습니다. 8월엔 군악 축제 하미나 타투가 열립니다(격년).|May–September; the Hamina Tattoo military music festival is held in August (every other year).',
      stay=village('코트카', 'Kotka', 'Kotka', '버스로 약 30분입니다.', 'About 30 min by bus.', '하미나', 'Hamina'),
      routes=R(('kotka', 'hamina', 'bus', 30, None), ('helsinki', 'hamina', 'bus', 120, None)),
      transit=walk('요새 도시는 걸어서 다닙니다.', 'Walk the fortress town.'),
      daytrips=[('kotka', trip('hamina', '버스로 약 30분. 팔각형 요새 도시와 둥근 광장을 봅니다.|About 30 min by bus: the octagonal fortress town and its round square.'))]),
    C(id='kouvola', after='hamina', group_title=KY, ko='코우볼라', en='Kouvola', native='Kouvola', lat=60.8681, lng=26.7042,
      blurb=['철도 교차점 도시로, 근처에 유네스코 세계유산 베를라 제지 공장과 바위 절벽과 호수가 어우러진 레포베시 국립공원이 있습니다.',
             'A railway junction town near the Verla mill, a UNESCO World Heritage Site, and Repovesi National Park’s cliffs and lakes.'],
      highlights=[
          H('베를라 제지 공장', 'Verla Groundwood and Board Mill', '1882년 세운 목재 펄프·판지 공장으로, 옛 모습 그대로 남아 1996년 유네스코 세계유산이 되었습니다.', 'A groundwood and board mill founded in 1882, preserved intact and listed as a UNESCO World Heritage Site in 1996.', 'Verla Groundwood and Board Mill',
            min=60, max=90, n='5월~9월에만 엽니다.|Open only from May to September.', group=('근교 당일치기', 'Day trip')),
          H('레포베시 국립공원', 'Repovesi National Park', '바위 절벽과 호수 사이를 걷는 국립공원으로, 출렁다리 라핀살미가 명소입니다.', 'A national park of cliffs and lakes, best known for the Lapinsalmi suspension bridge.', 'Lapinsalmen riippusilta',
            min=180, max=300, b='no', n=FREE, group=('근교 당일치기', 'Day trip')),
          H('포이킬로 미술관', 'Poikilo Museums', '역 근처의 미술관·박물관으로, 지역 역사와 현대 미술 전시가 열립니다.', 'The art and history museums near the station, with local history and modern art shows.', 'Poikilo-museot',
            min=45, max=60, n=CHECK),
      ],
      hubs=hubs([HEL], ["['Kouvolan matkakeskus', '코우볼라 버스터미널']"], ["['Kouvola', '코우볼라역', '헬싱키·쿠오피오·요엔수행|trains to Helsinki, Kuopio and Joensuu']"]),
      itinerary={'days': [['', 3]], 'trips': [['베를라 제지 공장|Verla mill', 1], ['레포베시 국립공원|Repovesi National Park', 2]]},
      season='5~9월이 좋습니다. 베를라는 여름에만 엽니다.|May–September; Verla opens only in summer.',
      stay=town('코우볼라 시내', 'Kouvola centre', 'Kouvola', '역이 가까워 베를라·레포베시를 오가기 편합니다.|Near the station, handy for Verla and Repovesi.'),
      routes=R(('helsinki', 'kouvola', 'train', 75, None), ('kouvola', 'kotka', 'train', 45, None)),
      transit=walk('시내는 걸어서 다닙니다. 베를라와 레포베시는 차가 편하고, 여름엔 버스도 다닙니다.', 'Walk the centre; Verla and Repovesi are easiest by car, with some summer buses.'),
      daytrips=[]),
    # ——— North Karelia ———
    C(id='joensuu', after='koli', group_title=PK, ko='요엔수', en='Joensuu', native='Joensuu', lat=62.6010, lng=29.7636,
      blurb=['북카렐리아의 중심 도시이자 대학 도시. 엘리엘 사리넨이 설계한 시청과 카렐리아 문화를 보여 주는 박물관, 열대 식물원이 있습니다.',
             'North Karelia’s main town and a university town, with a town hall by Eliel Saarinen, a museum of Karelian culture and a tropical botanic garden.'],
      highlights=[
          H('카렐리쿰과 북카렐리아 박물관', 'Carelicum', '카렐리아 지방의 역사와 국경의 삶을 보여 주는 박물관으로, 관광 안내소도 함께 있습니다.', 'The museum of Karelia’s history and borderland life, with the tourist office in the same building.', 'Carelicum Joensuu',
            min=45, max=75, n=CHECK),
          H('요엔수 시청', 'Joensuu Town Hall', '1914년 엘리엘 사리넨이 설계한 시청으로, 시장 광장 옆에 서 있습니다.', 'The town hall designed by Eliel Saarinen in 1914, beside the market square.', 'Joensuun kaupungintalo',
            min=15, max=20, b='no', n=FREE),
          H('보타니아 식물원', 'Botania', '대학 식물원으로, 온실 안에 열대 식물과 나비가 있습니다.', 'The university botanic garden, with tropical plants and butterflies in its glasshouses.', 'Botania Joensuu',
            min=45, max=75, n=CHECK),
      ],
      hubs=hubs([JOE, HEL], ["['Joensuun matkakeskus', '요엔수 버스터미널']"], ["['Joensuu', '요엔수역', '헬싱키·쿠오피오행|trains to Helsinki and Kuopio']"]),
      itinerary={'days': [['', 2, 1, 3]]},
      season='6~8월이 좋습니다. 7월엔 일로사아리로크 축제가 열립니다.|June–August; the Ilosaarirock festival is in July.',
      stay=town('요엔수 시내', 'Joensuu centre', 'Joensuu', '역과 시장 광장, 카렐리쿰이 걸어서 닿습니다.|The station, market square and Carelicum on foot.'),
      routes=R(('helsinki', 'joensuu', 'train', 260, None), ('joensuu', 'koli', 'bus', 75, '여름 위주|mainly in summer')),
      transit=walk('시내는 걸어서 다닙니다.', 'Walk the centre.'),
      daytrips=[]),
    # ——— Lapland ———
    C(id='tornio', after='kemi', group_title=LA, ko='토르니오', en='Tornio', native='Tornio', lat=65.8481, lng=24.1466,
      blurb=['토르니오강을 사이에 두고 스웨덴 하파란다와 붙어 있는 국경 도시. 걸어서 국경을 넘고, 17세기 목조 교회와 강 계곡 박물관이 있습니다.',
             'A border town facing Haparanda in Sweden across the Torne river: walk across the border, and see a 17th-century wooden church and the river valley museum.'],
      highlights=[
          H('토르니오–하파란다', 'Tornio–Haparanda', '국경을 사이에 둔 핀란드·스웨덴 쌍둥이 도시로, 걸어서 국경을 넘고 두 나라에 걸친 골프장도 있습니다.', 'Twin Finnish and Swedish towns on either side of the border, which you can cross on foot; even the golf course spans both countries.', 'Tornion kirkko',
            min=180, max=240, b='no', n='두 나라 시간대가 1시간 다릅니다.|The two countries are an hour apart in time.'),
          H('토르니오 교회', 'Tornio Church', '1686년 지은 목조 교회로, 높은 종탑과 화려한 내부가 핀란드에서 손꼽힙니다.', 'A wooden church of 1686, with a tall bell tower and one of Finland’s finest interiors.', 'Tornion kirkko',
            min=15, max=30, b='no', n=CHECK),
          H('토르니오 계곡 박물관', 'Tornio Valley Museum', '국경을 넘나든 강 계곡 사람들의 역사와 생활을 보여 주는 지방 박물관입니다.', 'The regional museum of the river valley people who lived on both sides of the border.', 'Tornionlaakson maakuntamuseo',
            min=45, max=60, n=CHECK),
      ],
      hubs=hubs([KEM, OUL], ["['Tornion linja-autoasema', '토르니오 버스터미널', '케미·하파란다행|to Kemi and Haparanda']"], None),
      itinerary={'days': [['', 1, 2, 3]]},
      season='6~8월 백야, 12~3월 오로라와 눈이 좋습니다.|June–August for the midnight light; December–March for snow and northern lights.',
      stay=town('토르니오 시내', 'Tornio centre', 'Tornio', '교회와 국경이 걸어서 닿습니다.|The church and the border on foot.'),
      routes=R(('kemi', 'tornio', 'bus', 30, None), ('tornio', 'haparanda', 'bus', 10, '걸어서도 국경을 넘습니다|you can also walk across')),
      transit=walk('시내와 국경은 걸어서 다닙니다.', 'Walk the town and across the border.'),
      daytrips=[('kemi', trip('tornio', '버스로 약 30분. 걸어서 국경을 넘어 스웨덴 하파란다까지 다녀옵니다.|About 30 min by bus: walk across the border to Haparanda in Sweden.'))]),
]


def new_groups():
    """South Ostrobothnia after Central Finland, Central Ostrobothnia after Ostrobothnia, Kainuu after North
    Ostrobothnia (official region numbering); their towns were added only to the country list."""
    s = rd('countries.ts')
    i = s.index("id: 'fi'")
    head, tail = s[:i], s[i:]
    for after, title, ids in (('중부 핀란드', "{ ko: '남포흐얀마', en: 'South Ostrobothnia' }", "'seinajoki'"),
                              ('포흐얀마', "{ ko: '중앙포흐얀마', en: 'Central Ostrobothnia' }", "'kokkola'"),
                              ('북포흐얀마', "{ ko: '카이누', en: 'Kainuu' }", "'kajaani'")):
        m = re.search(r"^      \{ title: \{ ko: '%s', en: '[^']*' \}, cityIds: \[[^\]]*\] \},\n" % after, tail, re.M)
        assert m, after
        tail = tail[:m.end()] + f"      {{ title: {title}, cityIds: [{ids}] }},\n" + tail[m.end():]
    wr('countries.ts', head + tail)


def fix_itineraries():
    s = ES.rd('itinerary-north.ts')
    for old, new in ITIN:
        assert s.count(old) == 1, old
        s = s.replace(old, new)
    ES.wr('itinerary-north.ts', s)


if __name__ == '__main__':
    ES.VF = VF
    ES.MOVED = MOVED
    own = []
    for c in CITIES:
        own += c['daytrips']
        c['daytrips'] = []
    urls = ES.keep_maps()
    ES.geo_moves()
    for old in MOVED:
        ES.remove_sight(old)
    T.CITIES = CITIES
    T.main()
    ES.set_maps(urls)
    new_groups()
    fix_itineraries()
    for base, entry in own:
        add_trip(f"'{base}'" if '-' in base else base, entry)
    print(len(CITIES), 'cities')
