#!/usr/bin/env python3
"""Slovenia 2nd pass, new cities (2026-12-02, user picked all 16): Kamnik (Central); Kranj, Kranjska Gora, Radovljica
(Upper Carniola); Idrija, Nova Gorica, Tolmin, Vipava (Gorizia); Cerknica (Littoral–Inner Carniola); Celje, Velenje,
Logarska dolina (Savinja); Murska Sobota (Mura); Slovenj Gradec (Carinthia); Brežice (Lower Sava); Novo Mesto
(Southeast). Facts from Wikipedia en/sl. Route minutes to be checked on Google Maps. Run once."""
import os
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'add_pl_c26_cities.py')).read()
exec(src[src.index('import add_daytrip_places3'):src.index('GDN = lambda')])

RE = 'routes-east.ts'
R_AFTER = r"^  r\('ljubljana', 'bohinj', .*\),\n"
LJU = lambda n=None: 'LJU()' if n is None else f"LJU('{n}')"
ZAG = lambda n=None: 'ZAG()' if n is None else f"ZAG('{n}')"
GRZ = "['Graz (GRZ)', '그라츠 공항 (GRZ)', '오스트리아 그라츠|Graz, Austria']"
TRS = "['Trieste Airport (TRS)', '트리에스테 공항 (TRS)', '이탈리아 트리에스테|Trieste, Italy']"
TOWN = ['walk', 'bus', 'taxi']
SMALL = ['walk', 'taxi']
SVC = '예배 시간에는 조용히 둘러보세요.|Keep quiet during services.'
TIXL = '유료입니다. 운영 시간은 현지에서 확인하세요.|Ticketed; check opening times locally.'
OUT = '겉모습은 무료로 볼 수 있습니다.|The exterior is free to see.'
CAR = '차로 가는 편이 좋습니다.|Best reached by car.'


def C(**k):
    d = dict(country='si', hubs_file='hubs-east.ts', hubs_before='  // —— ba ——\n', itin_file='itinerary-south.ts',
             itin_before='  sarajevo: {', visit_file='visit-balkan.ts', visit_after=r"^  'postojna-h7': v\(.*\),\n",
             stay_before='  levoca: [', transit_before='  sarajevo: {', places=None, daytrips=[], apps='', group_title=None)
    d.update(k)
    return d


def R(a, b, mode, m, *opts):
    extra = f", {{ {', '.join(opts)} }}" if opts else ''
    return (RE, R_AFTER, f"  r('{a}', '{b}', '{mode}', {m}{extra}),\n")


def CEN(ko, en, q, nko, nen):
    return (ko, en, q, FIRST, f'{nko}|{nen}')


def BASE(ko, en, nko, nen):
    return (f'{ko}에서 다녀오기', f'Base in {en}', en, '거점에서 다녀오기|Day trip from a base', f'{nko}|{nen}')


SPR = '봄부터 가을까지 걷기 좋습니다.|Good for walking from spring to autumn.'
LS = '늦봄부터 가을까지 좋습니다.|Late spring to autumn.'
WALK = dict(ko='시내는 걸어서, 근교는 차나 버스로 다닙니다.', en='Walk the centre; car or bus for the surroundings.')


def tr(modes=TOWN, **k):
    return dict(modes=modes, **(k or WALK))


def rail(name, ko):
    return f"['{name}', '{ko}']"


def bus(name, ko):
    return f"['{name}', '{ko}']"


CITIES = [
    # —— Central Slovenia ——
    C(id='kamnik', after='ljubljana', ko='캄니크', en='Kamnik', native='Kamnik', lat=46.2257, lng=14.6120,
      blurb=['캄니크·사비냐 알프스 아래의 중세 소도시로, 언덕 위 로마네스크 예배당과 바로크 저택 박물관이 있습니다.',
             'A medieval town below the Kamnik–Savinja Alps, with a Romanesque chapel on its castle hill and a museum in a Baroque mansion.'],
      highlights=[
          H('말리 그라드', 'Mali Grad (Little Castle)', '구시가 위 바위 언덕으로, 1202년에 처음 기록된 성터와 1100년 무렵 지은 2층 로마네스크 예배당이 남아 있습니다.', 'The rocky hill above the old town, with castle ruins first recorded in 1202 and a two-storey Romanesque chapel built around 1100.', 'Mali grad Kamnik', 30, 45, b='no', n=FREE),
          H('자프리체 저택(캄니크 박물관)', 'Zaprice Manor (Kamnik Museum)', '언덕 위 바로크 저택으로, 1961년부터 시립 박물관이 쓰고 있으며 앞마당에 옛 곡물 창고를 옮겨 온 야외 전시가 있습니다.', 'A Baroque manor on a hill, home to the inter-municipal museum since 1961, with old granaries in an open-air display in front.', 'Medobčinski muzej Kamnik', 45, 60, n=TIXL),
          H('카미니슈카 비스트리차', 'Kamniška Bistrica', '캄니크 알프스 깊숙이 들어간 계곡으로, 비스트리차강의 수원과 등산로 입구가 있습니다.', 'A valley deep in the Kamnik Alps, with the source of the Bistrica and trailheads into the mountains.', 'Kamniška Bistrica', 90, 180, b='no', n=CAR, group=NEAR),
          H('볼치 포토크 수목원', 'Volčji Potok Arboretum', '88ha에 나무와 관목 약 2,500종을 심은 풍경식 정원으로, 류블랴나 대학교가 관리합니다.', 'A landscape park of 88 ha with about 2,500 species of trees and shrubs, run by the University of Ljubljana.', 'Arboretum Volčji Potok', 90, 120, n=TIXL, group=NEAR),
      ],
      hubs=hubs([LJU()], rail('Kamnik Graben', '캄니크 그라벤역'), bus('Avtobusna postaja Kamnik', '캄니크 버스터미널')),
      itinerary={'days': [['', 1, 2]], 'trips': [['볼치 포토크 수목원|Volčji Potok', 4], ['카미니슈카 비스트리차|Kamniška Bistrica', 3]]}, season=SPR,
      stay=[CEN('구시가', 'Old town', 'Kamnik old town', '성 언덕과 역이 걸어서 닿습니다.', 'The castle hill and station are on foot.'), BASE('류블랴나', 'Ljubljana', '기차나 버스로 약 45분입니다.', 'About 45 min by train or bus.')],
      routes=[R('ljubljana', 'kamnik', 'train', 45)], transit=tr()),
    # —— Upper Carniola ——
    C(id='kranj', after='bled', ko='크란', en='Kranj', native='Kranj', lat=46.2389, lng=14.3556,
      blurb=['사바강과 코크라강이 만나는 곳의 중세 구시가로, 시인 프레셰렌이 마지막 해를 보낸 도시입니다. 류블랴나 공항에서 가깝습니다.',
             'A medieval old town where the Kokra meets the Sava, where the poet Prešeren spent his last years; close to Ljubljana airport.'],
      highlights=[
          H('프레셰렌의 집', 'Prešeren House', '시인 프란체 프레셰렌이 1846년부터 1849년 세상을 떠날 때까지 살던 집으로, 1964년부터 기념 박물관입니다.', 'The house where the poet France Prešeren lived from 1846 until his death in 1849, a memorial museum since 1964.', 'Prešernova hiša Kranj', 30, 45, n=TIXL),
          H('성 칸치아누스 성당', 'St Cantianus Church', '14세기에 지은 크란에서 가장 큰 성당으로, 구시가 한가운데 있습니다.', 'The largest church in Kranj, built in the 14th century in the heart of the old town.', 'Župnijska cerkev sv. Kancijana Kranj', 15, 20, b='no', n=SVC),
          H('키젤슈타인 성', 'Khislstein Castle', '사바강 건널목을 지키던 13세기 탑에서 시작해 16세기 중반에 지금 모습이 된 성으로, 1952년 플레치니크가 손봤습니다.', 'Begun as a 13th-century tower guarding the Sava crossing and given its present form in the mid-16th century; renovated by Plečnik in 1952.', 'Grad Khislstein Kranj', 30, 45, n=TIXL),
          H('코크라 협곡', 'Kokra Canyon', '코크라강이 역암을 깊이 40m까지 깎아 만든 협곡으로, 구시가 바로 옆을 따라 산책로가 있습니다.', 'A canyon the Kokra has cut 40 m deep into conglomerate, right beside the old town, with a path along it.', 'Kanjon Kokre Kranj', 30, 45, b='no', n=FREE),
      ],
      hubs=hubs([LJU('크란에서 가까움|close to Kranj')], rail('Kranj', '크란역'), bus('Avtobusna postaja Kranj', '크란 버스터미널')),
      itinerary=[1, 2, 3, 4], season=SPR,
      stay=[CEN('구시가', 'Old town', 'Kranj old town', '박물관과 성당, 협곡이 걸어서 닿습니다.', 'The museums, church and canyon are on foot.'), BASE('류블랴나', 'Ljubljana', '기차로 약 30분입니다.', 'About 30 min by train.')],
      routes=[R('ljubljana', 'kranj', 'train', 30)], transit=tr()),
    C(id='kranjska-gora', after='kranj', ko='크란스카고라', en='Kranjska Gora', native='Kranjska Gora', lat=46.4854, lng=13.7871,
      blurb=['율리안 알프스 북쪽 끝의 스키·하이킹 마을로, 브르시치 고개와 플라니차 스키점프 계곡의 거점입니다.',
             'A ski and hiking village at the northern edge of the Julian Alps, the base for the Vršič Pass and the Planica ski-jumping valley.'],
      highlights=[
          H('야스나 호수', 'Lake Jasna', '마을 남쪽 브르시치 고개 길가의 인공 호수 두 개로, 호숫가 바위에 알프스 아이벡스 청동상이 서 있습니다.', 'Two linked artificial lakes on the road to the Vršič Pass, with a bronze ibex on a rock by the shore.', 'Jezero Jasna Kranjska Gora', 30, 60, b='no', n=FREE),
          H('젤렌치 자연보호구역', 'Zelenci Nature Reserve', '사바 돌린카강의 수원으로, 깊이 2m 호수 바닥에서 솟는 물이 짙은 초록빛을 띱니다.', 'The source of the Sava Dolinka, where water wells up through the bed of a 2 m deep lake of brilliant green.', 'Zelenci Kranjska Gora', 30, 45, b='no', n=FREE, group=NEAR),
          H('러시아 예배당', 'Russian Chapel', '1916년 브르시치 고갯길을 닦다 눈사태로 숨진 러시아 포로들을 기려 동료 포로들이 지은 나무 예배당입니다.', 'A wooden chapel built in 1916 by Russian prisoners of war in memory of comrades killed by an avalanche while building the Vršič road.', 'Ruska kapelica Vršič', 20, 30, b='no', n='고갯길은 겨울에 닫히는 일이 많습니다.|The pass road often closes in winter.', group=NEAR),
          H('플라니차 노르딕 센터', 'Planica Nordic Centre', '1936년 처음으로 100m 넘는 스키점프가 나온 계곡으로, 1969년 고리셰크 형제가 만든 스키플라잉 언덕이 있습니다.', 'The valley where the first ski jump over 100 m was made in 1936, home to the Gorišek brothers’ ski-flying hill of 1969.', 'Nordijski center Planica', 60, 90, b='no', group=NEAR),
      ],
      hubs=hubs([LJU()], None, bus('Kranjska Gora', '크란스카고라 버스 정류장')),
      itinerary={'days': [['', 1, 2]], 'trips': [['브르시치 고개와 러시아 예배당|Vršič Pass & Russian Chapel', 3], ['플라니차|Planica', 4]]}, season=LS,
      stay=[('마을 중심', 'Village centre', 'Kranjska Gora', '마을에서 묵기|Stay in the village', '버스 정류장과 리프트, 식당이 가깝습니다.|Close to the bus stop, lifts and restaurants.'), BASE('블레드', 'Bled', '차로 약 40분입니다.', 'About 40 min by car.')],
      routes=[R('ljubljana', 'kranjska-gora', 'bus', 120)], transit=tr(SMALL, ko='마을은 걸어서, 고개와 플라니차는 차로 다닙니다.', en='Walk the village; a car for the pass and Planica.')),
    C(id='radovljica', after='bled', ko='라도블리차', en='Radovljica', native='Radovljica', lat=46.3425, lng=14.1721,
      blurb=['블레드 옆 언덕 위 구시가로, 린하르트 광장의 고딕·바로크 저택과 양봉 박물관으로 유명합니다.',
             'An old town on a terrace next to Bled, known for the Gothic and Baroque houses of Linhart Square and its beekeeping museum.'],
      highlights=[
          H('양봉 박물관', 'Museum of Apiculture', '라도블리차 저택에 있는 박물관으로, 옛 벌통과 슬로베니아 민속화가 그려진 벌통 판을 보여 줍니다.', 'In Radovljica Manor, showing traditional hives and the painted beehive panels of Slovene folk art.', 'Čebelarski muzej Radovljica', 45, 60, n=TIXL),
          H('성 베드로 성당', 'St Peter’s Church', '1500년 무렵 로마네스크 성당을 고쳐 지은 고딕 홀 성당으로, 옛 성벽의 일부였습니다.', 'A Gothic hall church rebuilt around 1500 from a Romanesque one, once part of the town walls.', 'Župnijska cerkev sv. Petra Radovljica', 15, 20, b='no', n=SVC),
          H('시우체우 하우스', 'Šivec House', '1580년 무렵 지은 후기 고딕 시민 주택으로, 지금은 갤러리와 어린이 그림책 삽화 전시가 있습니다.', 'A late-Gothic townhouse of around 1580, now a gallery with a permanent display of children’s book illustration.', 'Šivčeva hiša Radovljica', 20, 30, n=TIXL),
          H('크로파 대장간 마을', 'Kropa', '쇠를 두드려 못을 만들던 대장간 마을로, 마을에 단조 박물관이 있습니다.', 'An old iron-forging village, with a museum of its smithing tradition.', 'Kovaški muzej Kropa', 60, 90, n=CAR, group=NEAR),
      ],
      hubs=hubs([LJU()], rail('Radovljica', '라도블리차역'), bus('Radovljica', '라도블리차 버스 정류장')),
      itinerary={'days': [['', 1, 3, 2]], 'trips': [['크로파|Kropa', 4]]}, season=SPR,
      stay=[CEN('구시가', 'Old town', 'Linhartov trg Radovljica', '박물관과 성당이 모두 걸어서 닿습니다.', 'The museum and church are on foot.'), BASE('블레드', 'Bled', '버스로 약 15분입니다.', 'About 15 min by bus.')],
      routes=[R('ljubljana', 'radovljica', 'train', 50)], transit=tr()),
    # —— Gorizia ——
    C(id='idrija', after='postojna', ko='이드리야', en='Idrija', native='Idrija', lat=46.0025, lng=14.0275,
      blurb=['500년 넘게 수은을 캔 광산 도시로, 스페인 알마덴과 함께 유네스코 세계유산입니다. 보빈 레이스로도 이름났습니다.',
             'A mining town that dug mercury for over 500 years, a World Heritage Site together with Almadén in Spain; also famous for its bobbin lace.'],
      highlights=[
          H('안토니 갱도', 'Anthony’s Main Shaft', '수은 광산의 옛 입구로, 위층 갱도를 걸으며 시대별 광부 모습을 실물 크기로 재현한 전시를 봅니다.', 'The old entrance to the mercury mine, where tours walk the upper levels past life-size figures of miners through the ages.', 'Antonijev rov Idrija', 90, 90, n='가이드 투어로만 들어갑니다. 유료입니다.|Guided tours only; ticketed.'),
          H('게베르케네그 성(이드리야 시립 박물관)', 'Gewerkenegg Castle (Idrija Municipal Museum)', '1522~1533년 광산 관리를 위해 지은 르네상스 성으로, 1953년부터 시립 박물관이 있습니다.', 'A Renaissance castle built in 1522–33 to run the mine, home to the municipal museum since 1953.', 'Mestni muzej Idrija', 60, 90, n=TIXL),
          H('캄슈트 양수 바퀴', 'Kamšt Water Wheel', '1790년에 세운 지름 13.6m 나무 바퀴의 양수 장치로, 1953년까지 163년 동안 갱내 물을 퍼 올렸습니다.', 'A water-powered mine pump with a wooden wheel 13.6 m across, built in 1790 and working for 163 years until 1953.', 'Kamšt Idrija', 20, 30, n=TIXL),
          H('디벼 호수', 'Wild Lake (Divje jezero)', '시내 남쪽 2km, 100m 절벽 아래의 카르스트 샘 호수로, 수중 동굴이 160m 깊이까지 탐사되었습니다.', 'A karst spring lake 2 km south of town below 100 m cliffs, its underwater shaft explored to 160 m.', 'Divje jezero Idrija', 30, 45, b='no', n=FREE, group=NEAR),
      ],
      hubs=hubs([LJU()], None, bus('Avtobusna postaja Idrija', '이드리야 버스터미널')),
      itinerary={'days': [['', 1, 2, 3]], 'trips': [['디벼 호수|Wild Lake', 4]]}, season=SPR,
      stay=[CEN('시내', 'Centre', 'Idrija centre', '광산 갱도와 성이 걸어서 닿습니다.', 'The mine and castle are on foot.'), BASE('류블랴나', 'Ljubljana', '버스로 약 1시간 15분입니다.', 'About 1 hr 15 by bus.')],
      routes=[R('ljubljana', 'idrija', 'bus', 75)], transit=tr()),
    C(id='nova-gorica', after='idrija', ko='노바고리차', en='Nova Gorica', native='Nova Gorica', lat=45.9558, lng=13.6433,
      blurb=['이탈리아 고리치아와 맞붙은 국경 도시로, 2025년 고리치아와 함께 유럽 문화수도였습니다.',
             'A border town joined to Gorizia in Italy; together they were European Capital of Culture in 2025.'],
      highlights=[
          H('코스타녜비차 수도원', 'Kostanjevica Monastery', '국경에서 200m 떨어진 언덕 위 프란치스코회 수도원으로, 지하 묘소에 프랑스 왕 샤를 10세와 부르봉 가문이 잠들어 있습니다.', 'A Franciscan monastery on a hill 200 m from the border, whose crypt holds Charles X of France and members of the Bourbon family.', 'Samostan Kostanjevica Nova Gorica', 45, 60, n=TIXL),
          H('노바고리차역과 유럽 광장', 'Nova Gorica station & Europe Square', '1906년 보힌 철도와 함께 문을 연 역으로, 역 앞 광장이 이탈리아 고리치아와 바로 이어집니다.', 'The station opened in 1906 on the Bohinj Railway; the square in front runs straight into Gorizia in Italy.', 'Železniška postaja Nova Gorica', 20, 30, b='no', n=FREE),
          H('솔칸 다리', 'Solkan Bridge', '소차강을 건너는 길이 219.7m 철도 다리로, 아치 경간 85m는 돌로 쌓은 철도 아치 가운데 세계에서 가장 깁니다.', 'A 219.7 m railway bridge over the Soča whose 85 m arch is the longest stone railway arch in the world.', 'Solkanski most', 20, 30, b='no', n=FREE),
          H('스베타 고라', 'Sveta Gora', '해발 682m 산꼭대기의 성모 바실리카로, 1539년부터 순례객이 찾는 슬로베니아의 큰 순례지입니다.', 'A basilica of Our Lady on a 682 m summit, one of Slovenia’s main pilgrimage sites since 1539.', 'Bazilika Sveta Gora', 45, 60, b='no', n=CAR, group=NEAR),
      ],
      hubs=hubs([TRS, LJU()], rail('Nova Gorica', '노바고리차역'), bus('Avtobusna postaja Nova Gorica', '노바고리차 버스터미널')),
      itinerary={'days': [['', 2, 1, 3]], 'trips': [['스베타 고라|Sveta Gora', 4]]}, season=SPR,
      stay=[CEN('시내', 'Centre', 'Nova Gorica centre', '역과 국경 광장이 걸어서 닿습니다.', 'The station and border square are on foot.'), BASE('류블랴나', 'Ljubljana', '버스로 약 1시간 45분입니다.', 'About 1 hr 45 by bus.')],
      routes=[R('ljubljana', 'nova-gorica', 'bus', 105)], transit=tr()),
    C(id='tolmin', after='bovec', ko='톨민', en='Tolmin', native='Tolmin', lat=46.1857, lng=13.7352,
      blurb=['소차강과 톨민카강이 만나는 곳의 마을로, 협곡과 제1차 세계 대전 유적이 많은 트리글라우 국립공원 남쪽 입구입니다.',
             'A town where the Tolminka meets the Soča, the southern gateway to Triglav National Park, with gorges and First World War sites.'],
      highlights=[
          H('톨민 협곡', 'Tolmin Gorges', '톨민카강과 자들라슈치차강이 만드는 협곡으로, 계곡 위 60m에 놓인 ‘악마의 다리’와 온천수가 솟는 동굴이 있습니다.', 'Gorges of the Tolminka and Zadlaščica, with the Devil’s Bridge 60 m above the water and a cave where warm water rises.', 'Tolminska korita', 90, 120, n='입장권이 필요합니다. 대체로 봄~가을에 엽니다.|A ticket is needed; usually open spring to autumn.', group=NEAR),
          H('야보르차 성령 교회', 'Javorca Church of the Holy Spirit', '1916년 이손초 전선의 병사들이 전우를 기려 지은 나무 교회로, 벽에 전사자 이름이 새겨져 있습니다. 유럽 문화유산 표지를 받았습니다.', 'A wooden memorial church built by soldiers of the Isonzo Front in 1916, the names of the fallen burned into its walls; it holds the European Heritage Label.', 'Javorca Church of the Holy Spirit', 60, 90, n=CAR, group=NEAR),
          H('톨민 박물관', 'Tolmin Museum', '시내 코로니니 저택에 있는 박물관으로, 소차강 상류의 고고학·민속·역사를 보여 줍니다.', 'In the Coronini mansion in town, on the archaeology, folk life and history of the upper Soča.', 'Tolminski muzej', 45, 60, n=TIXL),
          H('코즐로우 로브 성터', 'Kozlov Rob Castle Ruins', '시내 뒤 언덕 위의 천 년 된 성터로, 소차 계곡이 내려다보입니다.', 'Thousand-year-old castle ruins on the hill behind town, looking over the Soča valley.', 'Kozlov rob Tolmin', 60, 90, b='no', n=FREE),
      ],
      hubs=hubs([LJU(), TRS], rail('Most na Soči', '모스트 나 소치역'), bus('Avtobusna postaja Tolmin', '톨민 버스터미널')),
      itinerary={'days': [['', 3, 4]], 'trips': [['톨민 협곡|Tolmin Gorges', 1], ['야보르차 교회|Javorca', 2]]}, season=LS,
      stay=[CEN('시내', 'Centre', 'Tolmin centre', '버스터미널과 박물관이 가깝습니다.', 'Close to the bus station and museum.'), BASE('보베츠', 'Bovec', '차로 약 40분입니다.', 'About 40 min by car.')],
      routes=[R('ljubljana', 'tolmin', 'bus', 120)], transit=tr(SMALL, ko='마을은 걸어서, 협곡과 교회는 차로 다닙니다.', en='Walk the town; a car for the gorges and church.')),
    C(id='vipava', after='nova-gorica', ko='비파바', en='Vipava', native='Vipava', lat=45.8476, lng=13.9624,
      blurb=['나노스산 아래 비파바강이 여러 카르스트 샘에서 솟아나는 와인 마을입니다.',
             'A wine town below Mount Nanos where the Vipava river springs from a cluster of karst sources.'],
      highlights=[
          H('비파바강 수원', 'Sources of the Vipava', '나노스산 기슭 시내 곳곳에서 솟는 카르스트 샘으로, 샘물이 마을 안에서 곧바로 강이 됩니다.', 'Karst springs at the foot of Nanos that rise all over the town and merge into a river within it.', 'Izviri Vipave', 20, 30, b='no', n=FREE),
          H('란티에리 저택', 'Lanthieri Mansion', '17세기 후반에 짓고 1762년까지 늘린 바로크 저택으로, 지금은 대학 건물로 쓰입니다.', 'A Baroque mansion of the late 17th century, enlarged by 1762, now used by a university.', 'Dvorec Lanthieri Vipava', 15, 20, b='no', n=OUT),
          H('제모노 저택', 'Zemono Manor', '시내 서쪽 2km 포도밭 언덕 위에 1689년 여름 별장으로 지은 저택입니다.', 'A manor built in 1689 as a summer residence on a vineyard hill 2 km west of town.', 'Dvorec Zemono', 15, 20, b='no', n=OUT, group=NEAR),
          H('비파우스키 크리시', 'Vipavski Križ', '15세기 말 성을 둘러싼 성벽 안에 집들이 모인 언덕 위 마을로, 1532년 도시가 되었습니다.', 'A hilltop village whose houses cluster inside walls around a late-15th-century castle; it became a town in 1532.', 'Vipavski Križ', 45, 60, b='no', n=CAR, group=NEAR),
      ],
      hubs=hubs([LJU(), TRS], None, bus('Vipava', '비파바 버스 정류장')),
      itinerary={'days': [['', 1, 2, 3]], 'trips': [['비파우스키 크리시|Vipavski Križ', 4]]}, season=SPR,
      stay=[CEN('시내', 'Centre', 'Vipava centre', '샘과 저택이 걸어서 닿습니다.', 'The springs and mansion are on foot.'), BASE('류블랴나', 'Ljubljana', '버스로 약 1시간입니다.', 'About 1 hr by bus.')],
      routes=[R('ljubljana', 'vipava', 'bus', 60)], transit=tr(SMALL, ko='시내는 걸어서, 와인 마을은 차로 다닙니다.', en='Walk the town; a car for the wine villages.')),
    # —— Littoral–Inner Carniola ——
    C(id='cerknica', after='postojna', ko='체르크니차', en='Cerknica', native='Cerknica', lat=45.7964, lng=14.3581,
      blurb=['해마다 나타났다 사라지는 유럽 최대의 간헐 호수 체르크니차 호수와 노트라냐 카르스트의 거점입니다.',
             'The base for Lake Cerknica, Europe’s largest intermittent lake, and the karst of Inner Carniola.'],
      highlights=[
          H('체르크니차 호수', 'Lake Cerknica', '물이 차면 26km², 큰비 뒤엔 38km²까지 넓어지는 유럽 최대의 간헐 호수로, 마르면 들판이 됩니다.', 'Europe’s largest intermittent lake, 26 km² when full and up to 38 km² after heavy rain, turning to fields when it drains.', 'Cerkniško jezero', 60, 120, b='no', n='물이 차는 때는 주로 가을비 뒤와 봄 눈 녹을 때입니다.|It usually fills after autumn rains and spring snowmelt.'),
          H('라코우 슈코찬', 'Rakov Škocjan', '라크강이 흐르는 카르스트 골짜기로, 동굴 천장이 무너지고 남은 큰·작은 자연 다리가 있습니다. 1949년부터 보호구역입니다.', 'A karst valley of the Rak with two natural bridges left from collapsed cave roofs, protected since 1949.', 'Rakov Škocjan', 90, 120, b='no', n=FREE, group=NEAR),
          H('크리주나 동굴', 'Križna Cave', '종유석 둑 뒤에 생긴 지하 호수가 22개 넘게 이어지는 동굴로, 안쪽은 작은 배로 들어갑니다.', 'A cave of more than 22 underground lakes held back by flowstone dams; the inner part is reached by small boat.', 'Križna jama', 60, 240, n='가이드 투어로만 들어갑니다. 배 투어는 인원이 적어 예약하는 편이 좋습니다.|Guided tours only; the boat tour takes small groups, so book.', group=NEAR),
          H('스네주니크 성', 'Snežnik Castle', '1269년에 처음 기록된 성으로, 마지막 성주 쇤부르크-발덴부르크 가문의 가구가 그대로 남아 있으며 국립 박물관이 운영합니다.', 'A castle first recorded in 1269, still furnished from its last owners, the Schönburg-Waldenburgs, and run by the National Museum.', 'Grad Snežnik', 60, 90, n=TIXL, group=NEAR),
      ],
      hubs=hubs([LJU()], rail('Rakek', '라케크역', ), bus('Cerknica', '체르크니차 버스 정류장')),
      itinerary={'days': [['', 1]], 'trips': [['라코우 슈코찬|Rakov Škocjan', 2], ['크리주나 동굴|Križna Cave', 3], ['스네주니크 성|Snežnik Castle', 4]]}, season=LS,
      stay=[CEN('시내', 'Centre', 'Cerknica centre', '호숫가 산책로가 가깝습니다.', 'Close to the lakeside paths.'), BASE('포스토이나', 'Postojna', '차로 약 25분입니다.', 'About 25 min by car.')],
      routes=[R('ljubljana', 'cerknica', 'bus', 60)], transit=tr(SMALL, ko='시내는 걸어서, 호수와 동굴은 차로 다닙니다.', en='Walk the town; a car for the lake and caves.')),
    # —— Savinja ——
    C(id='celje', after='maribor', ko='첼레', en='Celje', native='Celje', lat=46.2358, lng=15.2675,
      blurb=['로마 도시 첼레이아에서 시작한 슬로베니아 셋째 도시로, 중세 첼레 백작 가문의 성과 궁이 남아 있습니다.',
             'Slovenia’s third city, founded as Roman Celeia, with the castle and palace of the medieval Counts of Celje.'],
      highlights=[
          H('첼레 옛 성', 'Celje Old Castle', '1322년에 처음 기록된 첼레 백작 가문의 성으로, 한때 슬로베니아 땅에서 가장 큰 요새였습니다.', 'The seat of the Counts of Celje, first recorded in 1322 and once the largest fortification on Slovene soil.', 'Stari grad Celje', 60, 90, n=TIXL),
          H('제후의 궁(첼레 지역 박물관)', 'Princely Palace (Celje Regional Museum)', '첼레 백작 가문이 구시가에 둔 중세 궁으로, 오랜 복원 끝에 지역 박물관의 역사 전시가 들어섰습니다.', 'The Counts of Celje’s medieval palace in the old town, restored over decades and now holding the regional museum’s history display.', 'Knežji dvor Celje', 60, 90, n=TIXL),
          H('성 다니엘 대성당', 'Celje Cathedral (St Daniel)', '1306년에 지은 고딕 성당으로, 2006년 첼레 교구가 생기며 대성당이 되었습니다.', 'A Gothic church of 1306 that became a cathedral when the Diocese of Celje was created in 2006.', 'Stolnica sv. Danijela Celje', 15, 20, b='no', n=SVC),
          H('첼레이아 유적', 'Roman Celeia', '로마 황제 클라우디우스 때 자치 도시가 된 첼레이아의 유적으로, 시내 곳곳 지하와 길가에서 볼 수 있습니다.', 'Remains of Celeia, made a Roman municipium under Emperor Claudius, seen beneath and beside the streets of the centre.', 'Celeia mesto pod mestom', 30, 45, n=TIXL),
      ],
      hubs=hubs([LJU()], rail('Celje', '첼레역'), bus('Avtobusna postaja Celje', '첼레 버스터미널')),
      itinerary={'days': [['', 2, 4, 3], ['옛 성|Old castle', 1]]}, season=SPR,
      stay=[CEN('구시가', 'Old town', 'Celje old town', '역과 궁, 대성당이 걸어서 닿습니다.', 'The station, palace and cathedral are on foot.'), BASE('류블랴나', 'Ljubljana', '기차로 약 1시간 15분입니다.', 'About 1 hr 15 by train.')],
      routes=[R('ljubljana', 'celje', 'train', 75), R('maribor', 'celje', 'train', 60)], transit=tr()),
    C(id='velenje', after='celje', ko='벨레녜', en='Velenje', native='Velenje', lat=46.3625, lng=15.1144,
      blurb=['갈탄 광산과 함께 자란 살레크 계곡의 도시로, 언덕 위 성과 지하 광산 박물관, 땅이 꺼져 생긴 호수가 있습니다.',
             'A town of the Šalek valley that grew with its lignite mine, with a hilltop castle, an underground mining museum and a lake formed by subsidence.'],
      highlights=[
          H('벨레녜 성', 'Velenje Castle', '시내 서쪽 언덕 위의 잘 남은 성으로, 안에 미술·문화 박물관이 있습니다.', 'A well-preserved castle on a hill west of town, housing a museum of art and culture.', 'Velenjski grad', 60, 90, n=TIXL),
          H('슬로베니아 탄광 박물관', 'Coal Mining Museum of Slovenia', '1888년의 옛 갱도로 140년 된 승강기를 타고 내려가 약 1km 갱도를 걷는 광산 박물관입니다.', 'A mining museum where an old lift of the 1888 shaft takes visitors down to about 1 km of tunnels.', 'Muzej premogovništva Slovenije', 120, 150, n='가이드 투어로 들어갑니다. 유료입니다.|Entry by guided tour; ticketed.'),
          H('벨레녜 호수', 'Lake Velenje', '광산 때문에 땅이 꺼지며 생긴 넓이 1.4km² 호수로, 블레드 호수와 크기가 비슷하며 여름엔 수영장이 열립니다.', 'A 1.4 km² lake formed by mining subsidence, about the size of Lake Bled, with a bathing area in summer.', 'Velenjsko jezero', 45, 60, b='no', n=FREE),
          H('살레크 성터', 'Šalek Castle Ruins', '1278년에 처음 기록된 성터로, 벽 두께가 2.5m에 이르는 드문 삼각형 탑이 남아 있습니다.', 'Castle ruins first recorded in 1278, with a rare triangular tower whose walls are up to 2.5 m thick.', 'Grad Šalek Velenje', 30, 45, b='no', n=FREE),
      ],
      hubs=hubs([LJU()], rail('Velenje', '벨레녜역'), bus('Avtobusna postaja Velenje', '벨레녜 버스터미널')),
      itinerary={'days': [['', 2, 1, 4, 3]]}, season=SPR,
      stay=[CEN('시내', 'Centre', 'Velenje centre', '버스터미널과 성이 가깝습니다.', 'Close to the bus station and castle.'), BASE('첼레', 'Celje', '버스로 약 40분입니다.', 'About 40 min by bus.')],
      routes=[R('celje', 'velenje', 'bus', 40)], transit=tr()),
    C(id='logarska-dolina', after='velenje', ko='로가르스카 돌리나', en='Logarska dolina', native='Logarska dolina', lat=46.3836, lng=14.6216,
      blurb=['캄니크·사비냐 알프스의 U자형 빙하 계곡으로, 1987년부터 경관 공원으로 보호되며 계곡 끝에 린카 폭포가 있습니다.',
             'A U-shaped glacial valley in the Kamnik–Savinja Alps, protected as a landscape park since 1987, with Rinka Falls at its head.'],
      highlights=[
          H('로가르스카 돌리나 경관 공원', 'Logar Valley Landscape Park', '24.75km²를 보호하는 빙하 계곡 공원으로, 산자락의 농가와 초원 사이로 길이 이어집니다.', 'A protected glacial valley of 24.75 km², with farmsteads and meadows below the peaks.', 'Krajinski park Logarska dolina', 120, 240, n='공원에 들어가는 차량은 통행료를 냅니다.|Cars pay a fee to enter the park.'),
          H('린카 폭포', 'Rinka Falls', '사비냐강이 시작되는 높이 105m 폭포로, 계곡 안 폭포 20개 가운데 가장 높습니다.', 'The 105 m source of the Savinja, the highest of the valley’s 20 waterfalls.', 'Slap Rinka', 60, 90, b='no', n='주차장에서 걸어서 약 15분 오르막입니다.|About 15 min uphill on foot from the car park.'),
          H('솔차바 파노라마 도로', 'Solčava Panoramic Road', '로가르스카 돌리나 위 산허리를 따라 달리며 캄니크·사비냐 알프스를 내려다보는 길입니다.', 'A road along the mountainside above the valley with views over the Kamnik–Savinja Alps.', 'Panoramska cesta Solčava', 60, 90, b='no', n=CAR, group=NEAR),
          H('로바노우 코트', 'Robanov Kot', '오이스트리차 봉우리 아래로 들어간 이웃 빙하 계곡으로, 1987년부터 경관 공원이며 별장 없이 산간 농가만 있습니다.', 'A neighbouring glacial valley below Ojstrica, a landscape park since 1987 with only mountain farms and no holiday houses.', 'Robanov kot', 90, 150, b='no', n=FREE, group=NEAR),
      ],
      hubs=hubs([LJU()], None, bus('Logarska dolina', '로가르스카 돌리나 버스 정류장')),
      itinerary={'days': [['', 1, 2]], 'trips': [['파노라마 도로와 로바노우 코트|Panoramic road & Robanov Kot', 3, 4]]}, season=LS,
      stay=[('계곡 안 농가 민박', 'Farm stays in the valley', 'Logarska dolina', '계곡에서 묵기|Stay in the valley', '저녁과 이른 아침에 조용한 계곡을 걸을 수 있습니다.|Walk the valley at its quietest in the evening and early morning.'), BASE('첼레', 'Celje', '차로 약 1시간 15분입니다.', 'About 1 hr 15 by car.')],
      routes=[R('celje', 'logarska-dolina', 'bus', 120, "n: '여름철 위주 · 운행편 적음|mainly summer · few buses'")], transit=tr(['walk', 'taxi'], ko='계곡 안은 걸어서, 오가는 길은 차가 편합니다.', en='Walk within the valley; a car is easiest to get there.')),
    # —— Mura ——
    C(id='murska-sobota', after='ptuj', ko='무르스카소보타', en='Murska Sobota', native='Murska Sobota', lat=46.6620, lng=16.1660,
      blurb=['무라강 너머 판노니아 평원의 프레크무리예 중심 도시로, 플레치니크 교회와 온천, 강 위의 물방앗간이 가깝습니다.',
             'The main town of Prekmurje on the Pannonian plain beyond the Mura, near a Plečnik church, spas and a floating mill.'],
      highlights=[
          H('무르스카소보타 성(포무리예 박물관)', 'Murska Sobota Castle (Pomurje Museum)', '16세기 후반 네 날개가 안뜰을 둘러싼 르네상스 성으로, 전후부터 포무리예 박물관이 있습니다.', 'A late-16th-century Renaissance castle of four wings round an arcaded courtyard, home to the Pomurje Museum since the war.', 'Pomurski muzej Murska Sobota', 60, 90, n=TIXL),
          H('보고이나 승천 교회', 'Bogojina Church of the Ascension', '1925년부터 플레치니크가 14세기 옛 교회를 품어 지은 교회로, 천장에 지역 도공이 만든 도자기 접시가 박혀 있습니다.', 'A church Plečnik built from 1925 around a 14th-century one, its ceiling set with plates made by local potters.', 'Cerkev Gospodovega vnebohoda Bogojina', 30, 45, b='no', n=SVC, group=NEAR),
          H('사랑의 섬과 떠 있는 물방앗간', 'Island of Love & Floating Mill', '이자코우치 마을의 무라강 섬으로, 두 척의 배 위에 세운 슬로베니아 유일의 떠 있는 물방앗간과 나룻배가 있습니다.', 'An island in the Mura at Ižakovci, with Slovenia’s only floating mill, built on two boats, and a traditional ferry.', 'Otok ljubezni Ižakovci', 45, 60, n=CAR, group=NEAR),
          H('모라우스케 토플리체', 'Moravske Toplice', '1960년대부터 이름난 온천 마을로, 테르메 3000 온천 리조트가 있습니다.', 'A spa village known since the 1960s, home to the Terme 3000 resort.', 'Terme 3000 Moravske Toplice', 120, 240, n='온천 시설은 유료입니다.|Spa facilities are charged.', group=NEAR),
      ],
      hubs=hubs([GRZ, LJU()], rail('Murska Sobota', '무르스카소보타역'), bus('Avtobusna postaja Murska Sobota', '무르스카소보타 버스터미널')),
      itinerary={'days': [['', 1]], 'trips': [['보고이나와 온천|Bogojina & the spa', 2, 4], ['사랑의 섬|Island of Love', 3]]}, season=SPR,
      stay=[CEN('시내', 'Centre', 'Murska Sobota centre', '성과 역이 걸어서 닿습니다.', 'The castle and station are on foot.'), ('모라우스케 토플리체', 'Moravske Toplice', 'Moravske Toplice', '온천에서 묵기|Stay at a spa', '시내에서 차로 약 15분입니다.|About 15 min by car from town.')],
      routes=[R('maribor', 'murska-sobota', 'train', 75)], transit=tr(SMALL, ko='시내는 걸어서, 근교는 차로 다닙니다.', en='Walk the town; a car for the surroundings.')),
    # —— Carinthia ——
    C(id='slovenj-gradec', after='maribor', ko='슬로베니그라데츠', en='Slovenj Gradec', native='Slovenj Gradec', lat=46.5094, lng=15.0792,
      blurb=['코로슈카의 작은 예술 도시로, 1989년 유엔이 ‘평화의 사자 도시’로 지정했습니다. 작곡가 후고 볼프가 태어난 곳입니다.',
             'A small art town in Carinthia, named a Messenger of Peace city by the UN in 1989; birthplace of the composer Hugo Wolf.'],
      highlights=[
          H('성 엘리자베트 성당', 'St Elizabeth’s Church', '1251년 아퀼레이아 총대주교가 봉헌한, 헝가리의 성녀 엘리자베트에게 바친 가장 오래된 성당 가운데 하나입니다.', 'Consecrated in 1251 by the Patriarch of Aquileia, one of the oldest churches dedicated to St Elizabeth of Hungary.', 'Cerkev sv. Elizabete Slovenj Gradec', 15, 20, b='no', n=SVC),
          H('코로슈카 미술관', 'Koroška Gallery of Fine Arts', '1957년에 문을 연 현대 미술관으로, 1966~1985년 유엔 후원 국제전에서 시작된 소장품 약 3,000점이 있습니다.', 'A modern art gallery founded in 1957, with some 3,000 works including a collection begun at UN-sponsored exhibitions of 1966–85.', 'Koroška galerija likovnih umetnosti', 45, 60, n=TIXL),
          H('후고 볼프 생가', 'Hugo Wolf Birth House', '1860년 작곡가 후고 볼프가 태어나 어린 시절을 보낸 집입니다.', 'The house where the composer Hugo Wolf was born in 1860 and spent his childhood.', 'Rojstna hiša Huga Wolfa Slovenj Gradec', 20, 30, n=TIXL),
          H('로텐투른 저택', 'Rotenturn Manor', '구시가 끝에 있는 저택으로, 지금은 행사와 문화 공간으로 쓰입니다.', 'A manor at the edge of the old town, now used for events and culture.', 'Dvorec Rotenturn Slovenj Gradec', 15, 20, b='no', n=OUT),
      ],
      hubs=hubs([LJU(), GRZ], None, bus('Avtobusna postaja Slovenj Gradec', '슬로베니그라데츠 버스터미널')),
      itinerary=[1, 2, 3, 4], season=SPR,
      stay=[CEN('구시가', 'Old town', 'Slovenj Gradec old town', '성당과 미술관이 걸어서 닿습니다.', 'The church and gallery are on foot.'), BASE('마리보르', 'Maribor', '버스로 약 1시간 30분입니다.', 'About 1 hr 30 by bus.')],
      routes=[R('maribor', 'slovenj-gradec', 'bus', 90)], transit=tr(ko='시내는 걸어서 다닙니다.', en='Walk the centre.')),
    # —— Lower Sava ——
    C(id='brezice', after='ptuj', ko='브레지체', en='Brežice', native='Brežice', lat=45.9048, lng=15.5922,
      blurb=['크로아티아 국경 가까운 사바강가 도시로, 프레스코 기사의 방이 있는 성과 높이 46m 급수탑, 큰 온천이 있습니다.',
             'A town on the Sava near the Croatian border, with a castle whose Knights’ Hall is painted with frescoes, a 46 m water tower and a big spa.'],
      highlights=[
          H('브레지체 성(포사브예 박물관)', 'Brežice Castle (Posavje Museum)', '1530~1590년대에 다시 지은 성으로, 고대부터 르네상스 건축과 그리스·로마 신화를 그린 프레스코 ‘기사의 방’이 유명합니다.', 'Rebuilt between 1530 and the 1590s, famous for its Knights’ Hall frescoed with architecture and Greco-Roman myths.', 'Grad Brežice', 60, 90, n=TIXL),
          H('브레지체 급수탑', 'Brežice Water Tower', '1914년에 지은 높이 46m 급수탑으로, 2022년 수도 박물관 겸 전망대로 다시 열었습니다.', 'A 46 m water tower of 1914, reopened in 2022 as a water-supply museum and viewpoint.', 'Vodovodni stolp Brežice', 20, 30, n=TIXL),
          H('테르메 차테시', 'Terme Čatež', '54~64°C 온천수를 쓰는 슬로베니아 최대급 온천 리조트입니다.', 'One of Slovenia’s largest spa resorts, using thermal water of 54–64°C.', 'Terme Čatež', 120, 240, n='온천 시설은 유료입니다.|Spa facilities are charged.', group=NEAR),
          H('플레테리에 카르투지오 수도원', 'Pleterje Charterhouse', '1403년 첼레 백작 헤르만 2세가 세운 슬로베니아에서 유일하게 운영 중인 카르투지오회 수도원으로, 고딕 성당과 야외 박물관을 볼 수 있습니다.', 'Founded in 1403 by Count Hermann II of Celje, Slovenia’s only working Carthusian monastery; visitors see the Gothic church and an open-air museum.', 'Kartuzija Pleterje', 60, 90, n='수도원 안에는 들어갈 수 없습니다. 차로 갑니다.|The enclosure is closed to visitors; go by car.', group=NEAR),
      ],
      hubs=hubs([ZAG('브레지체에서 가까움|close to Brežice'), LJU()], rail('Brežice', '브레지체역'), bus('Avtobusna postaja Brežice', '브레지체 버스터미널')),
      itinerary={'days': [['', 1, 2]], 'trips': [['테르메 차테시|Terme Čatež', 3], ['플레테리에|Pleterje', 4]]}, season=SPR,
      stay=[CEN('시내', 'Centre', 'Brežice centre', '성과 급수탑이 걸어서 닿습니다.', 'The castle and tower are on foot.'), ('차테시 온천', 'Čatež spa', 'Terme Čatež', '온천에서 묵기|Stay at a spa', '시내에서 차로 약 10분입니다.|About 10 min by car from town.')],
      routes=[R('ljubljana', 'brezice', 'train', 90)], transit=tr()),
    # —— Southeast ——
    C(id='novo-mesto', after='ljubljana', ko='노보메스토', en='Novo Mesto', native='Novo mesto', lat=45.8030, lng=15.1689,
      blurb=['크르카강 굽이 위 언덕의 돌레니스카 중심 도시로, 철기 시대 청동 그릇 ‘시툴라’가 많이 나와 ‘시툴라의 도시’라 불립니다.',
             'The main town of Dolenjska on a hill in a bend of the Krka, called the city of situlae for the Iron Age bronze vessels found here.'],
      highlights=[
          H('성 니콜라오 대성당', 'St Nicholas’s Cathedral', '고딕 제단부와 바로크 신랑으로 된 성당으로, 1582년 무렵 들여온 틴토레토의 제단화가 있습니다.', 'A church of Gothic chancel and Baroque nave, with an altarpiece by Tintoretto acquired around 1582.', 'Stolnica sv. Nikolaja Novo mesto', 20, 30, b='no', n=SVC),
          H('돌레니스카 박물관', 'Dolenjska Museum', '1950년에 문을 연 박물관으로, 할슈타트 시대 제후 무덤에서 나온 투구·갑옷과 시툴라를 보여 줍니다.', 'Opened in 1950, showing helmets, armour and situlae from Hallstatt-era princely graves.', 'Dolenjski muzej Novo mesto', 60, 90, n=TIXL),
          H('오토체츠 성', 'Otočec Castle', '크르카강 섬 위에 선 슬로베니아 유일의 물 위 성으로, 지금은 고급 호텔입니다.', 'Slovenia’s only surviving water castle, on an island in the Krka, now a luxury hotel.', 'Grad Otočec', 30, 45, b='no', n='호텔이라 안뜰과 겉모습 위주로 봅니다.|A hotel—see the courtyard and exterior.', group=NEAR),
          H('크르카강 변 구시가', 'Old town on the Krka', '크르카강이 감싸 도는 언덕 위 구시가로, 중앙 광장 아래로 강변 산책로가 이어집니다.', 'The old town on the hill the Krka loops round, with riverside paths below the main square.', 'Rotovž Novo mesto', 30, 45, b='no', n=FREE),
      ],
      hubs=hubs([LJU(), ZAG()], rail('Novo mesto', '노보메스토역'), bus('Avtobusna postaja Novo mesto', '노보메스토 버스터미널')),
      itinerary={'days': [['', 4, 1, 2]], 'trips': [['오토체츠 성|Otočec Castle', 3]]}, season=SPR,
      stay=[CEN('구시가', 'Old town', 'Novo mesto old town', '대성당과 박물관이 걸어서 닿습니다.', 'The cathedral and museum are on foot.'), BASE('류블랴나', 'Ljubljana', '버스로 약 1시간입니다.', 'About 1 hr by bus.')],
      routes=[R('ljubljana', 'novo-mesto', 'bus', 60)], transit=tr()),
]

T.json = __import__('json')
T.CITIES = CITIES
T.main()
