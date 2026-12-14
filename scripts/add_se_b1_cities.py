#!/usr/bin/env python3
"""Sweden batch 1 (2026-12-13, user approved): football and regional towns — Nyköping and Mariefred (new Södermanland
group), Norrköping, Halmstad, Falkenberg and Varberg (new Halland group), Borås, Trollhättan, Marstrand, Kristianstad,
Sölvesborg, Östersund, Sundsvall and Skellefteå. Groups follow the official county numbering (Stockholm first);
Södermanland (04) sits after Uppsala, Halland (13) after Skåne.

Moved sights keep their checked Google Maps links and pins: Gothenburg's and Smögen's Marstrand entries become
Marstrand's own sights, and the Norrköping industrial landscape moves from Linköping.

Sources: English and Swedish Wikipedia for facts (Nyköping Banquet 1317; Gripsholm built by Gustav Vasa from 1537,
home of the state portrait collection; Norrköping's textile mills and the Museum of Work; Varberg Fortress and the
Bocksten Man; Trollhättan falls and canal locks; Carlsten Fortress; Holy Trinity Church, Kristianstad, 1628;
Kristianstads Vattenrike UNESCO biosphere reserve 2005; Sölvesborg bridge 2013, 756 m; Jamtli and the Överhogdal
tapestries; Frösö runestone; Sundsvall's stone town after the 1888 fire; Sara Cultural Centre 2021; Bonnstan church
town). Town coordinates from Wikipedia. Travel times are the usual SJ, regional train and bus times. Run once."""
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
ARN = "['Stockholm Arlanda (ARN)', '스톡홀름 알란다 공항 (ARN)']"
NYO = "['Stockholm Skavsta (NYO)', '스톡홀름 스카브스타 공항 (NYO)', '저비용 항공|low-cost carriers']"
NRK = "['Norrköping Kungsängen (NRK)', '노르셰핑 공항 (NRK)']"
GOT = "['Göteborg Landvetter (GOT)', '예테보리 란드베테르 공항 (GOT)']"
HAD = "['Halmstad (HAD)', '할름스타드 공항 (HAD)']"
CPH = "['Copenhagen (CPH)', '코펜하겐 공항 (CPH)', '외레순 다리 건너 기차로 연결|by train across the Øresund Bridge']"
KID = "['Kristianstad Österlen (KID)', '크리스티안스타드 공항 (KID)']"
RNB = "['Ronneby (RNB)', '론네뷔 공항 (RNB)']"
OSD = "['Åre Östersund (OSD)', '오레·외스테르순드 공항 (OSD)', '프뢰쇠섬|on Frösön']"
SDL = "['Sundsvall-Timrå (SDL)', '순스발·티므로 공항 (SDL)']"
SFT = "['Skellefteå (SFT)', '셸레프테오 공항 (SFT)']"

VF = 'visit-nordic.ts'
MOVED = {'smogen-h4': 'marstrand-h1', 'gothenburg-h12': 'marstrand-h2', 'linkoping-h5': 'norrkoping-h1'}
ITIN = [
    ("      ['마르스트란드|Marstrand', 12],\n", ''),
    ('  smogen: {"days": [["", 1]], "trips": [["피엘바카·타눔|Fjällbacka & Tanum", 2, 3], ["마르스트란드|Marstrand", 4]]},',
     '  smogen: {"days": [["", 1]], "trips": [["피엘바카·타눔|Fjällbacka & Tanum", 2, 3]]},'),
    ('  linkoping: {"days": [["", 1, 2], ["", 3, 4]], "trips": [["노르셰핑|Norrköping", 5]]},',
     '  linkoping: {"days": [["", 1, 2], ["", 3, 4]]},'),
]


def R(*rows):
    out = ''
    for a, b, m, n, note in rows:
        out += f"  r('{a}', '{b}', '{m}', {n}" + (f", {{ n: '{note}' }}" if note else '') + '),\n'
    return [('routes-central.ts', r"^  r\('stockholm', 'uppsala', 'train', 40\),\n", out)]


def C(**k):
    d = dict(country='se', hubs_file='hubs-central.ts', hubs_before='  // —— fi ——\n', itin_file='itinerary-north.ts',
             itin_before='  sigtuna: ', visit_file=VF, visit_after=r"^  'jokkmokk-h4': v\(.*\),\n",
             stay_before='  stockholm: [', transit_before='  stockholm: {', apps='', places=None, daytrips=[])
    d.update(k)
    return d


def walk(ko, en, modes=('walk', 'bus', 'taxi')):
    return dict(modes=list(modes), ko=ko, en=en)


def town(ko, en, q, note):
    return [(ko, en, q, '처음 가는 여행에 추천|Best for a first visit', note)]


OG, VG, SK, BL, JA, VN, VB = ('외스테르예틀란드주', '베스트라예탈란드주', '스코네주', '블레킹에주', '옘틀란드주',
                              '베스테르노를란드주', '베스테르보텐주')

CITIES = [
    # ——— Södermanland (new group, added after Uppsala by new_groups) ———
    C(id='nykoping', after='uppsala', group_title=None, ko='뉘셰핑', en='Nyköping', native='Nyköping', lat=58.7530, lng=17.0079,
      blurb=['강이 바다로 흘러드는 쇠데르만란드의 중심 도시. 1317년 왕이 형제들을 연회에 불러 가둔 ‘뉘셰핑 연회’의 무대인 중세 성이 강가에 남아 있습니다.',
             'Södermanland’s main town where its river meets the sea, with the riverside castle where a king lured his brothers to the infamous Nyköping Banquet of 1317.'],
      highlights=[
          H('뉘셰핑 성', 'Nyköpingshus', '13세기에 지은 성으로, 1317년 비르예르 왕이 두 형제를 연회에 불러 지하 감옥에 가둔 ‘뉘셰핑 연회’로 유명합니다. 지금은 박물관입니다.', 'A 13th-century castle, notorious for the Nyköping Banquet of 1317, when King Birger had his two brothers seized and thrown into the dungeon; now a museum.', 'Nyköpingshus',
            min=45, max=75, n=CHECK),
          H('쇠름란드 박물관', 'Sörmlands museum', '항구 옆 새 건물에 쇠데르만란드의 역사와 생활을 모은 지방 박물관입니다.', 'The regional museum of Södermanland’s history and everyday life, in a new building by the harbour.', 'Sörmlands museum',
            min=60, max=90, n=CHECK),
          H('뉘셰핑 항구와 강변', 'Nyköping harbour & riverside', '옛 창고 건물이 늘어선 항구와 성까지 이어지는 강변 산책로로, 여름엔 식당과 카페가 붐빕니다.', 'The harbour lined with old warehouses and the riverside walk up to the castle, busy with restaurants and cafés in summer.', 'Nyköpings hamn',
            min=45, max=60, b='no', n=FREE),
      ],
      hubs=hubs([NYO, ARN], ["['Nyköping resecentrum', '뉘셰핑 버스터미널']"], ["['Nyköping C', '뉘셰핑 중앙역', '스톡홀름·노르셰핑행|trains to Stockholm and Norrköping']"]),
      itinerary={'days': [['', 1, 3, 2]]},
      season='5~9월이 좋고, 여름엔 항구가 가장 활기찹니다.|May–September, when the harbour is liveliest.',
      stay=town('뉘셰핑 시내', 'Nyköping centre', 'Nyköping', '역과 성, 항구가 걸어서 닿습니다.|The station, castle and harbour on foot.'),
      routes=R(('stockholm', 'nykoping', 'train', 60, None), ('nykoping', 'norrkoping', 'train', 35, None)),
      transit=walk('시내는 걸어서 다닙니다. 스카브스타 공항까지는 버스로 약 10분입니다.', 'Walk the centre; Skavsta airport is about 10 min by bus.'),
      daytrips=[]),
    C(id='mariefred', after='nykoping', group_title=None, ko='마리에프레드', en='Mariefred', native='Mariefred', lat=59.2590, lng=17.2240,
      blurb=['멜라렌 호숫가의 작은 목조 마을. 구스타브 바사 왕이 지은 그립스홀름 성에 스웨덴 국립 초상화 컬렉션이 있고, 여름엔 스톡홀름에서 증기선이 옵니다.',
             'A small wooden town on Lake Mälaren, home to Gustav Vasa’s Gripsholm Castle and the national portrait collection, reached by steamboat from Stockholm in summer.'],
      highlights=[
          H('그립스홀름 성', 'Gripsholm Castle', '1537년부터 구스타브 바사 왕이 지은 둥근 탑의 성으로, 스웨덴 국립 초상화 컬렉션과 18세기 극장이 있습니다.', 'Gustav Vasa’s round-towered castle, begun in 1537, home to the Swedish state portrait collection and an 18th-century theatre.', 'Gripsholms slott',
            min=60, max=90, n=SUMMER),
          H('마리에프레드 옛 마을', 'Mariefred old town', '자갈길을 따라 노랗고 빨간 목조 가옥과 17세기 교회가 모인 작은 마을입니다.', 'Cobbled lanes of yellow and red wooden houses around a 17th-century church.', 'Mariefreds kyrka',
            min=45, max=60, b='no', n=FREE),
          H('외스트라 쇠데르만란드 증기 철도', 'Östra Södermanlands Järnväg', '마리에프레드와 레게스타 사이를 달리는 협궤 증기 기관차로, 여름에만 운행합니다.', 'A narrow-gauge steam railway between Mariefred and Läggesta, running in summer only.', 'Östra Södermanlands Järnväg Mariefred',
            min=60, max=90, n='여름(6~8월) 위주로 운행합니다.|Runs mainly in summer (June–August).'),
      ],
      hubs=hubs([ARN], ["['Mariefred busshållplats', '마리에프레드 버스 정류장', '레게스타역행|to Läggesta station']"],
                ["['Läggesta', '레게스타역', '스톡홀름행 지역 열차 · 마을까지 버스 약 10분|regional trains to Stockholm; about 10 min by bus to town']"],
                ["['Mariefred ångbåtsbrygga', '마리에프레드 증기선 선착장', '여름철 스톡홀름행 증기선 마리에프레드호|summer steamboat Mariefred to Stockholm']"]),
      itinerary={'days': [['', 1, 2]], 'trips': [['증기 철도|Steam railway', 3]]},
      season='5~9월이 좋습니다. 성과 증기선, 증기 철도는 여름에 가장 많이 다닙니다.|May–September; the castle, steamboat and steam railway are busiest in summer.',
      stay=village('스톡홀름', 'Stockholm', 'Stockholm', '기차와 버스로 약 1시간, 여름엔 증기선으로 약 3시간 30분입니다.', 'About 1 hr by train and bus, or about 3 hr 30 min by summer steamboat.', '마리에프레드', 'Mariefred'),
      routes=R(('stockholm', 'mariefred', 'train', 55, '레게스타역에서 버스|bus from Läggesta')),
      transit=walk('마을과 성은 걸어서 다닙니다.', 'Walk the village and the castle.', ('walk', 'bus', 'ferry')),
      daytrips=[('stockholm', trip('mariefred', '기차와 버스로 약 1시간. 그립스홀름 성과 목조 마을을 보고, 여름엔 증기선으로 돌아옵니다.|About 1 hr by train and bus: Gripsholm Castle and the wooden town, with a steamboat back in summer.'))]),
    # ——— Östergötland ———
    C(id='norrkoping', after='linkoping', group_title=OG, ko='노르셰핑', en='Norrköping', native='Norrköping', lat=58.5942, lng=16.1826,
      blurb=['모탈라강 폭포를 따라 옛 방직 공장이 늘어선 ‘스웨덴의 맨체스터’. 공장 건물들이 박물관과 공연장으로 다시 태어났고, 근처에 콜모르덴 동물원이 있습니다.',
             'Sweden’s “Manchester”, with old textile mills along the falls of the Motala river reborn as museums and concert halls, and Kolmården Wildlife Park nearby.'],
      highlights=[
          H('노르셰핑 산업 경관과 노동 박물관', 'Industrial landscape & Museum of Work', '강을 따라 옛 방직 공장 건물이 모인 거리로, 섬 위 옛 공장 ‘다리미’ 건물에 노동 박물관이 있습니다.', 'Streets of former textile mills along the river, with the Museum of Work in the “Iron” mill on its island.', 'Arbetets museum Norrköping',
            min=90, max=120, b='no', n=FREE),
          H('노르셰핑 미술관', 'Norrköping Art Museum', '20세기 초부터 현대까지 스웨덴 미술을 모은 시립 미술관입니다.', 'The city art museum, with Swedish art from the early 20th century to today.', 'Norrköpings konstmuseum',
            min=60, max=90, n=CHECK),
          H('콜모르덴 동물원', 'Kolmården Wildlife Park', '시내에서 북동쪽 약 30km, 브로비켄 만 가의 큰 동물원으로, 케이블카를 타고 동물 위를 지납니다.', 'A large wildlife park about 30 km north-east of town on the Bråviken bay, with a cable car over the animals.', 'Kolmårdens djurpark',
            min=240, max=360, b='rec', n=SUMMER),
      ],
      hubs=hubs([NRK, ARN], ["['Norrköping resecentrum', '노르셰핑 버스터미널']"], ["['Norrköping C', '노르셰핑 중앙역', '스톡홀름·린셰핑·말뫼행|trains to Stockholm, Linköping and Malmö']"]),
      itinerary={'days': [['', 1, 2]], 'trips': [['콜모르덴 동물원|Kolmården', 3]]},
      season='5~9월이 좋고, 콜모르덴 동물원은 여름에 가장 길게 엽니다.|May–September; Kolmården opens longest in summer.',
      stay=town('노르셰핑 시내', 'Norrköping centre', 'Norrköping', '역에서 공장 거리와 미술관까지 걸어서 닿습니다.|The mill district and art museum are walkable from the station.'),
      routes=R(('stockholm', 'norrkoping', 'train', 75, None), ('linkoping', 'norrkoping', 'train', 25, None)),
      transit=walk('시내는 걸어서 다니고 트램도 있습니다. 콜모르덴은 버스로 약 30분입니다.', 'Walk or take the tram; Kolmården is about 30 min by bus.', ('walk', 'tram', 'bus')),
      daytrips=[('linkoping', trip('norrkoping', '기차로 약 25분. 강가의 옛 방직 공장 거리와 노동 박물관을 봅니다.|About 25 min by train: the riverside textile mills and the Museum of Work.'))]),
    # ——— Skåne ———
    C(id='kristianstad', after='simrishamn', group_title=SK, ko='크리스티안스타드', en='Kristianstad', native='Kristianstad', lat=56.0294, lng=14.1567,
      blurb=['1614년 덴마크 왕 크리스티안 4세가 세운 요새 도시. 르네상스 양식의 성 삼위일체 교회와 유네스코 생물권 보전 지역인 습지 ‘물의 왕국’이 있습니다.',
             'A fortress town founded in 1614 by the Danish king Christian IV, with the Renaissance Holy Trinity Church and the UNESCO wetland biosphere reserve of Vattenriket.'],
      highlights=[
          H('성 삼위일체 교회', 'Holy Trinity Church', '1628년 완공된 크리스티안 4세의 교회로, 북유럽에서 손꼽히게 아름다운 르네상스 교회입니다.', 'Christian IV’s church, completed in 1628 — one of the finest Renaissance churches in the Nordic countries.', 'Heliga Trefaldighets kyrka Kristianstad',
            min=20, max=30, b='no', n=FREE),
          H('나투룸 바텐리케', 'Naturum Vattenriket', '헬예강 습지 위에 지은 방문자 센터로, 유네스코 생물권 보전 지역 ‘물의 왕국’의 새와 습지를 보여 줍니다.', 'A visitor centre built over the wetlands of the Helge river, introducing the birds and marshes of the Vattenriket UNESCO biosphere reserve.', 'Naturum Vattenriket',
            min=45, max=90, b='no', n=FREE),
          H('지역 박물관', 'Regionmuseet Kristianstad', '크리스티안 4세 시절 왕실 마구간 건물에 자리한 스코네 지방 박물관입니다.', 'The regional museum of Skåne, in a royal stable building from Christian IV’s day.', 'Regionmuseet Kristianstad',
            min=45, max=60, n=CHECK),
      ],
      hubs=hubs([KID, CPH], ["['Kristianstad resecentrum', '크리스티안스타드 버스터미널']"], ["['Kristianstad C', '크리스티안스타드 중앙역', '말뫼·코펜하겐·칼스크로나행|trains to Malmö, Copenhagen and Karlskrona']"]),
      itinerary={'days': [['', 1, 3, 2]]},
      season='4~9월이 좋고, 봄과 가을엔 습지에 철새가 모입니다.|April–September; migrating birds gather on the wetlands in spring and autumn.',
      stay=town('크리스티안스타드 시내', 'Kristianstad centre', 'Kristianstad', '역과 교회, 나투룸이 걸어서 닿습니다.|The station, church and naturum on foot.'),
      routes=R(('malmo', 'kristianstad', 'train', 65, None), ('kristianstad', 'karlskrona', 'train', 75, None)),
      transit=walk('시내는 걸어서 다닙니다.', 'Walk the centre.', ('walk', 'bus', 'bike')),
      daytrips=[('malmo', trip('kristianstad', '기차로 약 1시간. 르네상스 교회와 습지 방문자 센터를 봅니다.|About 1 hr by train: the Renaissance church and the wetland visitor centre.'))]),
    # ——— Halland (new group, added after Skåne by new_groups) ———
    C(id='halmstad', after='kristianstad', group_title=None, ko='할름스타드', en='Halmstad', native='Halmstad', lat=56.6745, lng=12.8578,
      blurb=['니산강 하구의 할란드 중심 도시로, 스웨덴 서해안에서 손꼽히는 모래 해변 튈뢰산드가 가깝습니다. 20세기 초현실주의 화가 모임 ‘할름스타드 그룹’의 고장입니다.',
             'Halland’s main town at the mouth of the Nissan, close to Tylösand, one of the best sandy beaches on Sweden’s west coast, and home of the surrealist Halmstad Group.'],
      highlights=[
          H('할름스타드 성', 'Halmstad Castle', '17세기 초 덴마크 왕 크리스티안 4세가 지은 강가의 성으로, 지금은 주지사 관저라 겉모습만 봅니다.', 'A riverside castle built for the Danish king Christian IV in the early 17th century; now the governor’s residence, seen from outside.', 'Halmstads slott',
            min=15, max=20, b='no', n='주지사 관저라 안에는 들어가지 않습니다.|The governor’s residence, so not open inside.'),
          H('튈뢰산드 해변', 'Tylösand', '시내에서 서쪽 약 8km, 모래 언덕과 소나무 숲이 이어지는 넓은 해변입니다.', 'A broad beach of dunes and pine woods about 8 km west of town.', 'Tylösand',
            min=120, max=240, b='no', n=FREE),
          H('미엘뷔 미술관', 'Mjellby Art Museum', '1930년대 초현실주의를 받아들인 할름스타드 그룹 화가들의 작품을 모은 미술관입니다.', 'A museum of the Halmstad Group, painters who took up surrealism in the 1930s.', 'Mjellby konstmuseum',
            min=60, max=90, n=CHECK),
      ],
      hubs=hubs([HAD, GOT], ["['Halmstad Österskans', '할름스타드 버스터미널']"], ["['Halmstad C', '할름스타드 중앙역', '예테보리·말뫼·코펜하겐행|trains to Gothenburg, Malmö and Copenhagen']"]),
      itinerary={'days': [['', 1, 3]], 'trips': [['튈뢰산드|Tylösand', 2]]},
      season='6~8월 해변철이 가장 좋습니다.|June–August, for the beaches.',
      stay=town('할름스타드 시내', 'Halmstad centre', 'Halmstad', '역과 성, 강변 산책로가 가깝고, 해변까지는 버스로 약 20분입니다.|Near the station, castle and river walks; the beach is about 20 min by bus.'),
      routes=R(('gothenburg', 'halmstad', 'train', 75, None), ('malmo', 'halmstad', 'train', 110, None)),
      transit=walk('시내는 걸어서 다니고, 튈뢰산드는 버스로 갑니다.', 'Walk the centre; take the bus to Tylösand.', ('walk', 'bus', 'bike')),
      daytrips=[]),
    C(id='falkenberg', after='halmstad', group_title=None, ko='팔켄베리', en='Falkenberg', native='Falkenberg', lat=56.9055, lng=12.4912,
      blurb=['연어가 오르는 에트란강 가의 작은 해안 도시. 18세기 돌다리와 목조 가옥이 남은 옛 마을, 시내 가까이 긴 모래 해변이 있습니다.',
             'A small coastal town on the salmon river Ätran, with an 18th-century stone bridge, an old quarter of wooden houses and a long sandy beach close to the centre.'],
      highlights=[
          H('툴브론 다리와 에트란강', 'Tullbron & the Ätran', '1756년 지은 돌다리로, 예전엔 다리를 건널 때 통행료를 받았습니다. 강가는 연어 낚시로 유명합니다.', 'A stone bridge of 1756 that once charged a toll to cross; the river is known for salmon fishing.', 'Tullbron Falkenberg',
            min=20, max=30, b='no', n=FREE),
          H('스크레아 해변', 'Skrea strand', '시내 남쪽으로 약 3km 이어지는 모래 해변입니다.', 'A sandy beach running for about 3 km south of the centre.', 'Skrea strand',
            min=60, max=180, b='no', n=FREE),
          H('성 라우렌티우스 교회', 'St Laurentii Church', '옛 마을 한가운데의 중세 교회로, 천장 그림이 남아 있습니다.', 'A medieval church in the heart of the old quarter, with painted ceilings.', 'S:t Laurentii kyrka Falkenberg',
            min=15, max=20, b='no', n=FREE),
      ],
      hubs=hubs([HAD, GOT], ["['Falkenberg busstation', '팔켄베리 버스 정류장']"], ["['Falkenberg', '팔켄베리역', '예테보리·말뫼행|trains to Gothenburg and Malmö']"]),
      itinerary={'days': [['', 1, 3, 2]]},
      season='6~8월 해변철이 가장 좋습니다.|June–August, for the beaches.',
      stay=town('옛 마을 주변', 'Around the old quarter', 'Falkenberg', '다리와 교회, 강변이 걸어서 닿습니다.|The bridge, church and river on foot.'),
      routes=R(('gothenburg', 'falkenberg', 'train', 60, None), ('halmstad', 'falkenberg', 'train', 15, None)),
      transit=walk('시내와 해변은 걸어서나 자전거로 다닙니다.', 'Walk or cycle between the town and the beach.', ('walk', 'bus', 'bike')),
      daytrips=[]),
    C(id='varberg', after='falkenberg', group_title=None, ko='바르베리', en='Varberg', native='Varberg', lat=57.1056, lng=12.2508,
      blurb=['바다로 튀어나온 바위 위 요새가 지키는 해안 도시. 요새 박물관엔 14세기 늪에서 발견된 ‘보크스텐 남자’가 옷을 입은 그대로 있고, 바다 위 목조 해수욕장이 아름답습니다.',
             'A coastal town guarded by a fortress on a rocky point, whose museum holds the 14th-century Bocksten Man, found in a bog still in his clothes, and a beautiful wooden sea-bath on stilts.'],
      highlights=[
          H('바르베리 요새', 'Varberg Fortress', '바다 위 바위에 선 13세기 요새로, 안의 박물관에 14세기 늪에서 옷을 입은 채 발견된 ‘보크스텐 남자’가 있습니다.', 'A 13th-century fortress on a rock above the sea; its museum holds the Bocksten Man, found in a bog still dressed in 14th-century clothes.', 'Varbergs fästning',
            min=90, max=120, n=CHECK),
          H('바르베리 해수욕장', 'Varberg Cold Bath House', '1903년 바다 위 기둥에 지은 무어 양식의 목조 해수욕장으로, 사우나와 바다 수영을 1년 내내 즐깁니다.', 'A Moorish-style wooden sea-bath built on stilts over the water in 1903, with saunas and sea swimming all year.', 'Varbergs Kallbadhus',
            min=60, max=120, n=CHECK),
          H('아펠비켄 해변', 'Apelviken', '시내 남쪽의 넓은 모래 해변으로, 바람이 좋아 서핑하는 사람이 많습니다.', 'A wide sandy beach south of town, popular with surfers for its steady wind.', 'Apelviken',
            min=60, max=180, b='no', n=FREE),
      ],
      hubs=hubs([GOT, HAD], ["['Varberg resecentrum', '바르베리 버스터미널']"], ["['Varberg', '바르베리역', '예테보리·말뫼·코펜하겐행|trains to Gothenburg, Malmö and Copenhagen']"],
                ["['Varberg färjeterminal', '바르베리 페리 터미널', '덴마크 그레나행 페리|ferries to Grenaa, Denmark']"]),
      itinerary={'days': [['', 1, 2, 3]]},
      season='5~9월이 좋고, 해수욕장은 1년 내내 엽니다.|May–September; the sea-bath opens all year.',
      stay=town('바르베리 시내', 'Varberg centre', 'Varberg', '역과 요새, 해수욕장이 걸어서 닿습니다.|The station, fortress and sea-bath on foot.'),
      routes=R(('gothenburg', 'varberg', 'train', 45, None), ('falkenberg', 'varberg', 'train', 15, None)),
      transit=walk('시내와 요새, 해변은 걸어서 다닙니다.', 'Walk between the town, the fortress and the beaches.', ('walk', 'bus', 'bike')),
      daytrips=[('gothenburg', trip('varberg', '기차로 약 45분. 바다 위 요새와 목조 해수욕장을 봅니다.|About 45 min by train: the seaside fortress and the wooden sea-bath.'))]),
    # ——— Västra Götaland ———
    C(id='boras', after='gothenburg', group_title=VG, ko='보로스', en='Borås', native='Borås', lat=57.7210, lng=12.9401,
      blurb=['스웨덴 섬유 산업의 도시로, 옛 공장 건물에 섬유 박물관이 있습니다. 거리 곳곳의 대형 벽화와 짐 다인의 거대한 피노키오 조각이 볼거리입니다.',
             'Sweden’s textile town, with the Textile Museum in a former factory, large murals across the streets and Jim Dine’s giant Pinocchio statue.'],
      highlights=[
          H('스웨덴 섬유 박물관', 'Textile Museum of Sweden', '옛 직물 공장 건물에 스웨덴 섬유 산업과 패션의 역사를 보여 주는 박물관입니다.', 'A museum of Swedish textile industry and fashion, in a former weaving mill.', 'Textilmuseet Borås',
            min=60, max=90, n=CHECK),
          H('걸어가는 피노키오', 'Walking to Borås (Pinocchio)', '미국 작가 짐 다인이 2008년 만든 약 9m 높이의 청동 피노키오로, 역 앞에 서 있습니다.', 'Jim Dine’s 2008 bronze Pinocchio, about 9 m tall, by the station.', 'Walking to Borås',
            min=10, max=15, b='no', n=FREE),
          H('보로스 동물원', 'Borås Zoo', '아프리카 동물을 넓은 초원에 풀어놓은 동물원입니다.', 'A zoo with African animals roaming broad savannah enclosures.', 'Borås Djurpark',
            min=180, max=240, n=SUMMER),
      ],
      hubs=hubs([GOT], ["['Borås resecentrum', '보로스 버스터미널', '예테보리·란드베테르 공항행 버스|buses to Gothenburg and Landvetter airport']"], ["['Borås C', '보로스 중앙역', '예테보리행|trains to Gothenburg']"]),
      itinerary={'days': [['', 2, 1]], 'trips': [['보로스 동물원|Borås Zoo', 3]]},
      season='5~9월이 좋습니다.|May–September.',
      stay=town('보로스 시내', 'Borås centre', 'Borås', '역과 박물관, 벽화 거리가 걸어서 닿습니다.|The station, museum and mural streets on foot.'),
      routes=R(('gothenburg', 'boras', 'bus', 60, None)),
      transit=walk('시내는 걸어서 다니고, 동물원은 버스로 갑니다.', 'Walk the centre; take a bus to the zoo.'),
      daytrips=[]),
    C(id='trollhattan', after='boras', group_title=VG, ko='트롤헤탄', en='Trollhättan', native='Trollhättan', lat=58.2837, lng=12.2886,
      blurb=['예타강의 거대한 폭포와 운하 갑문의 도시. 여름 낮에는 댐 수문을 열어 말라 있던 폭포에 물을 쏟아내는 장관이 펼쳐집니다. 자동차 회사 사브의 고향입니다.',
             'A town of great falls and canal locks on the Göta river: on summer days the dam gates open and water thunders down the dry falls. Saab’s home town.'],
      highlights=[
          H('트롤헤탄 폭포', 'Trollhättan Falls', '평소엔 수력 발전으로 말라 있다가, 여름 정해진 시간에 수문을 열어 물을 쏟아내는 폭포입니다.', 'Falls that run dry for hydropower most of the time; on summer days the gates open at set hours and the water pours down.', 'Trollhättefallen',
            min=30, max=60, b='no', n='물을 쏟는 시간은 여름철에 정해져 있으니 미리 확인하세요.|Water is released at set times in summer; check before you go.'),
          H('트롤헤탄 운하 갑문', 'Trollhätte Canal locks', '1800년부터 여러 차례 만든 옛 갑문과 지금의 갑문이 언덕을 따라 이어집니다.', 'Generations of canal locks, the oldest from 1800, stepping down the hillside beside today’s locks.', 'Slussområdet Trollhättan',
            min=45, max=60, b='no', n=FREE),
          H('사브 자동차 박물관', 'Saab Car Museum', '사브 자동차의 첫 시제품부터 마지막 모델까지 모아 놓은 박물관입니다.', 'A museum of Saab cars, from the first prototype to the last models.', 'Saab Car Museum Trollhättan',
            min=60, max=90, n=CHECK),
      ],
      hubs=hubs([GOT, "['Trollhättan-Vänersborg (THN)', '트롤헤탄·베네르스보리 공항 (THN)']"], ["['Trollhättan resecentrum', '트롤헤탄 버스터미널']"], ["['Trollhättan C', '트롤헤탄 중앙역', '예테보리행|trains to Gothenburg']"]),
      itinerary={'days': [['', 1, 2, 3]]},
      season='폭포에 물을 쏟는 6~8월이 가장 좋습니다.|June–August, when the falls are let loose.',
      stay=town('트롤헤탄 시내', 'Trollhättan centre', 'Trollhättan', '역에서 폭포와 갑문까지 걸어서 약 15분입니다.|The falls and locks are about 15 min on foot from the station.'),
      routes=R(('gothenburg', 'trollhattan', 'train', 40, None)),
      transit=walk('폭포와 갑문은 걸어서 다닙니다.', 'Walk to the falls and locks.'),
      daytrips=[('gothenburg', trip('trollhattan', '기차로 약 40분. 여름 낮 물을 쏟는 폭포와 운하 갑문을 봅니다.|About 40 min by train: the falls let loose on summer days and the canal locks.'))]),
    C(id='marstrand', after='smogen', group_title=VG, ko='마르스트란드', en='Marstrand', native='Marstrand', lat=57.8866, lng=11.5833,
      blurb=['자동차가 다니지 않는 섬 마을로, 언덕 위 17세기 카를스텐 요새가 하얀 목조 가옥과 요트 항구를 내려다봅니다.',
             'A car-free island village of white wooden houses and a yacht harbour, watched over by the 17th-century Carlsten Fortress.'],
      highlights=[
          H('카를스텐 요새', 'Carlsten Fortress', '섬 꼭대기의 17세기 요새로, 탑에 오르면 보후슬렌 군도가 한눈에 보입니다. 옛 감옥도 둘러봅니다.', 'The 17th-century fortress on the island’s summit; climb the tower for a view over the Bohuslän skerries, and see the old prison.', 'Carlstens fästning',
            min=60, max=90, n=SUMMER),
          H('마르스트란드 섬 마을', 'Marstrand village', '하얀 목조 가옥과 요트 항구, 섬을 한 바퀴 도는 해안 산책로가 있는 마을입니다.', 'White wooden houses, the yacht harbour and a coastal path around the island.', 'Marstrand',
            min=90, max=180, b='no', n=FREE),
      ],
      hubs=hubs([GOT], ["['Marstrands färjeläge', '마르스트란드 페리 선착장(코외섬)', '예테보리행 버스|buses to Gothenburg']"], None,
                ["['Marstrand färja', '마르스트란드 페리', '코외섬에서 약 3분|about 3 min from Koön']"]),
      itinerary={'days': [['', 2, 1]]},
      season='5~9월이 좋고, 7월엔 요트 경기로 붐빕니다.|May–September; July is busy with sailing regattas.',
      stay=village('예테보리', 'Gothenburg', 'Gothenburg', '버스로 약 1시간에 짧은 페리를 탑니다.', 'About 1 hr by bus, then a short ferry.', '마르스트란드', 'Marstrand'),
      routes=R(('gothenburg', 'marstrand', 'bus', 60, '페리 포함|including the ferry')),
      transit=walk('섬은 걸어서 다닙니다. 자동차는 다니지 않습니다.', 'Walk the island; there are no cars.', ('walk', 'ferry')),
      daytrips=[('gothenburg', trip('marstrand', '버스와 페리로 약 1시간. 자동차 없는 섬 마을과 카를스텐 요새를 봅니다.|About 1 hr by bus and ferry: the car-free island village and Carlsten Fortress.'))]),
    # ——— Blekinge ———
    C(id='solvesborg', after='karlskrona', group_title=BL, ko='쇨베스보리', en='Sölvesborg', native='Sölvesborg', lat=56.0505, lng=14.5856,
      blurb=['블레킹에 서쪽 끝의 중세 도시. 바다 위로 756m 이어지는 보행자 다리가 있고, 축구팀 미엘뷔 AIF의 고향 어촌 헬레비크가 가깝습니다.',
             'A medieval town at the western end of Blekinge, with a 756 m footbridge across the bay and the fishing village of Hällevik, home of Mjällby AIF, close by.'],
      highlights=[
          H('쇨베스보리 옛 마을과 성 니콜라이 교회', 'Old town & St Nicolai Church', '13세기 교회를 중심으로 목조 가옥 골목이 이어지는 옛 마을입니다.', 'Lanes of wooden houses around the 13th-century church.', 'S:t Nicolai kyrka Sölvesborg',
            min=30, max=45, b='no', n=FREE),
          H('쇨베스보리 다리', 'Sölvesborg Bridge', '2013년 개통한 756m의 보행자·자전거 다리로, 유럽에서 손꼽히게 긴 보행자 다리입니다.', 'A 756 m foot and cycle bridge opened in 2013, one of the longest in Europe.', 'Sölvesborgsbron',
            min=30, max=45, b='no', n=FREE),
          H('헬레비크 어촌', 'Hällevik', '리스테를란데트 반도의 작은 어촌으로, 훈제 생선과 항구 산책을 즐깁니다.', 'A small fishing village on the Listerlandet peninsula, for smoked fish and harbour walks.', 'Hällevik hamn',
            min=60, max=120, b='no', n=FREE),
      ],
      hubs=hubs([RNB, KID], ["['Sölvesborg busstation', '쇨베스보리 버스 정류장', '헬레비크행|to Hällevik']"], ["['Sölvesborg', '쇨베스보리역', '말뫼·칼스크로나행|trains to Malmö and Karlskrona']"]),
      itinerary={'days': [['', 1, 2]], 'trips': [['헬레비크|Hällevik', 3]]},
      season='5~9월이 좋습니다.|May–September.',
      stay=town('쇨베스보리 시내', 'Sölvesborg centre', 'Sölvesborg', '역과 옛 마을, 다리가 걸어서 닿습니다.|The station, old town and bridge on foot.'),
      routes=R(('kristianstad', 'solvesborg', 'train', 20, None), ('karlskrona', 'solvesborg', 'train', 55, None)),
      transit=walk('시내는 걸어서 다니고, 헬레비크는 버스로 약 15분입니다.', 'Walk the town; Hällevik is about 15 min by bus.', ('walk', 'bus', 'bike')),
      daytrips=[]),
    # ——— Jämtland ———
    C(id='ostersund', after='are', group_title=JA, ko='외스테르순드', en='Östersund', native='Östersund', lat=63.1792, lng=14.6357,
      blurb=['스토르셴 호숫가의 옘틀란드 중심 도시. 바이킹 시대 직물 ‘외베르호그달 태피스트리’를 품은 야외 박물관 얌틀리와, 가장 북쪽의 룬 문자 비석이 있는 프뢰쇠섬이 있습니다.',
             'Jämtland’s town on Lake Storsjön, with the Jamtli open-air museum and its Viking-age Överhogdal tapestries, and Frösön island with the northernmost runestone.'],
      highlights=[
          H('얌틀리', 'Jamtli', '옛 농가와 거리를 옮겨 놓은 야외 박물관으로, 바이킹 시대 직물 외베르호그달 태피스트리를 전시합니다.', 'An open-air museum of old farms and streets, showing the Viking-age Överhogdal tapestries.', 'Jamtli',
            min=120, max=180, n=CHECK),
          H('프뢰쇠섬과 룬 문자 비석', 'Frösön & the Frösö Runestone', '다리를 건너면 닿는 섬으로, 11세기 가장 북쪽의 룬 문자 비석이 서 있습니다.', 'The island across the bridge, with the northernmost runestone, from the 11th century.', 'Frösöstenen',
            min=60, max=120, b='no', n=FREE),
          H('스토르셴 호숫가', 'Storsjön lakeshore', '호수를 따라 이어지는 공원과 산책로로, 호수 괴물 ‘스토르셰오뒤레트’ 전설이 전해집니다.', 'Parks and paths along the lake, home of the legendary lake monster Storsjöodjuret.', 'Badhusparken Östersund',
            min=30, max=60, b='no', n=FREE),
      ],
      hubs=hubs([OSD, ARN], ["['Östersund busstation', '외스테르순드 버스터미널']"], ["['Östersund C', '외스테르순드 중앙역', '스톡홀름·오레·트론헤임행|trains to Stockholm, Åre and Trondheim']"]),
      itinerary={'days': [['', 1, 3]], 'trips': [['프뢰쇠섬|Frösön', 2]]},
      season='6~8월 백야와 호숫가, 12~3월 눈 덮인 겨울이 좋습니다.|June–August for long light by the lake; December–March for snowy winter.',
      stay=town('외스테르순드 시내', 'Östersund centre', 'Östersund', '역과 호숫가, 식당이 가깝습니다.|Near the station, lakeshore and restaurants.'),
      routes=R(('are', 'ostersund', 'train', 75, None), ('stockholm', 'ostersund', 'train', 330, None)),
      transit=walk('시내는 걸어서 다니고, 얌틀리와 프뢰쇠섬은 버스로 갑니다.', 'Walk the centre; buses reach Jamtli and Frösön.'),
      daytrips=[('are', trip('ostersund', '기차로 약 1시간 15분. 야외 박물관 얌틀리와 호숫가 도시를 봅니다.|About 1 hr 15 min by train: the Jamtli open-air museum and the lakeside town.'))]),
    # ——— Västernorrland ———
    C(id='sundsvall', after='hoga-kusten', group_title=VN, ko='순스발', en='Sundsvall', native='Sundsvall', lat=62.3908, lng=17.3069,
      blurb=['1888년 큰불 뒤 목조 대신 돌로 다시 지은 ‘돌의 도시’. 화려한 석조 건물이 늘어선 시내와 옛 창고를 이은 문화 센터, 도시를 내려다보는 언덕이 있습니다.',
             'The “stone town”, rebuilt in stone after the great fire of 1888, with ornate stone streets, a culture centre in linked old warehouses and hills above the town.'],
      highlights=[
          H('석조 도시와 대광장', 'Stone town & Stora torget', '1888년 화재 뒤 다시 지은 화려한 석조 건물이 대광장 주변에 모여 있습니다.', 'The ornate stone buildings put up after the 1888 fire, gathered around the main square.', 'Stora torget Sundsvall',
            min=45, max=60, b='no', n=FREE),
          H('쿨투르마가시네트', 'Kulturmagasinet', '옛 창고 네 채를 유리 지붕으로 이어 박물관과 도서관을 넣은 문화 센터입니다.', 'Four old warehouses joined under a glass roof, housing the museum and library.', 'Kulturmagasinet Sundsvall',
            min=45, max=75, b='no', n=FREE),
          H('노라 스타드스베리에트', 'Norra Stadsberget', '도시 북쪽 언덕으로, 야외 박물관과 전망대에서 시내와 바다가 내려다보입니다.', 'The hill north of town, with an open-air museum and a lookout over the town and sea.', 'Norra Stadsberget',
            min=60, max=120, b='no', n=FREE),
      ],
      hubs=hubs([SDL, ARN], ["['Sundsvall busstation', '순스발 버스터미널', '회가쿠스텐·우메오행|to the High Coast and Umeå']"], ["['Sundsvall C', '순스발 중앙역', '스톡홀름·우메오·외스테르순드행|trains to Stockholm, Umeå and Östersund']"]),
      itinerary={'days': [['', 1, 2, 3]]},
      season='5~9월이 좋습니다.|May–September.',
      stay=town('순스발 시내', 'Sundsvall centre', 'Sundsvall', '역과 석조 거리, 문화 센터가 걸어서 닿습니다.|The station, stone streets and culture centre on foot.'),
      routes=R(('stockholm', 'sundsvall', 'train', 210, None), ('sundsvall', 'umea', 'train', 150, None)),
      transit=walk('시내는 걸어서 다니고, 언덕은 버스나 걸어서 오릅니다.', 'Walk the centre; walk or bus up the hill.'),
      daytrips=[]),
    # ——— Västerbotten ———
    C(id='skelleftea', after='umea', group_title=VB, ko='셸레프테오', en='Skellefteå', native='Skellefteå', lat=64.7507, lng=20.9528,
      blurb=['북부의 강변 도시로, 20층 높이 목조 건물 ‘사라 문화 센터’가 새 명소입니다. 17세기 교회 마을 본스탄엔 오두막 수백 채가 남아 있습니다.',
             'A northern river town whose new landmark is the 20-storey timber Sara Cultural Centre; Bonnstan, the 17th-century church town, keeps hundreds of little cottages.'],
      highlights=[
          H('사라 문화 센터', 'Sara Cultural Centre', '2021년 문을 연 20층 높이의 목조 건물로, 극장과 미술관, 도서관, 호텔이 함께 있습니다.', 'A 20-storey timber building opened in 2021, with a theatre, art galleries, library and hotel.', 'Sara kulturhus',
            min=45, max=90, b='no', n=CHECK),
          H('본스탄 교회 마을', 'Bonnstan church town', '먼 곳에서 교회에 오던 신자들이 묵던 17세기 오두막 수백 채가 남아 있는 마을입니다.', 'Hundreds of 17th-century cottages where churchgoers from far away stayed overnight.', 'Bonnstan Skellefteå',
            min=30, max=45, b='no', n=FREE),
          H('셸레프테오 교회', 'Skellefteå Church', '강가 언덕의 신고전 양식 교회로, 본스탄 바로 옆에 있습니다.', 'A Neoclassical church on the riverbank hill, next to Bonnstan.', 'Skellefteå landsförsamlings kyrka',
            min=15, max=20, b='no', n=FREE),
      ],
      hubs=hubs([SFT], ["['Skellefteå busstation', '셸레프테오 버스터미널', '우메오·룰레오행|to Umeå and Luleå']"], None),
      itinerary={'days': [['', 1, 2, 3]]},
      season='6~8월 백야, 12~3월 오로라와 눈이 좋습니다.|June–August for the midnight light; December–March for snow and northern lights.',
      stay=town('셸레프테오 시내', 'Skellefteå centre', 'Skellefteå', '사라 문화 센터와 강변이 가깝습니다.|Near the Sara Cultural Centre and the river.'),
      routes=R(('umea', 'skelleftea', 'bus', 120, None), ('stockholm', 'skelleftea', 'flight', 80, None)),
      transit=walk('시내와 본스탄은 걸어서 다닙니다.', 'Walk between the centre and Bonnstan.'),
      daytrips=[]),
]


def new_groups():
    """Södermanland sits after Uppsala and Halland after Skåne (official county numbering); their towns were added
    only to the country list."""
    s = rd('countries.ts')
    for after, title, ids in (('웁살라주', "{ ko: '쇠데르만란드주', en: 'Södermanland' }", "'nykoping', 'mariefred'"),
                              ('스코네주', "{ ko: '할란드주', en: 'Halland' }", "'halmstad', 'falkenberg', 'varberg'")):
        m = re.search(r"^      \{ title: \{ ko: '%s', en: '[^']*' \}, cityIds: \[[^\]]*\] \},\n" % after, s, re.M)
        assert m, after
        s = s[:m.end()] + f"      {{ title: {title}, cityIds: [{ids}] }},\n" + s[m.end():]
    wr('countries.ts', s)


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
