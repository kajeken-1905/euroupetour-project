#!/usr/bin/env python3
"""Poland 2nd pass, second batch of new cities (2026-11-29, user picked 16 more; see add_pl_c26_cities.py for batch 1): Sopot, Gdynia (Pomeranian); Szczecin (West Pomeranian);
Olsztyn (Warmian-Masurian); Katowice (Silesian); Tarnów (Lesser Poland); Rzeszów, Przemyśl (Subcarpathian); Wałbrzych,
Jelenia Góra, Karpacz (Lower Silesian); Gniezno (Greater Poland); Zamość, Kazimierz Dolny (Lublin); Sandomierz
(Świętokrzyskie); Białowieża (Podlaskie). Facts from Wikipedia en/pl (Sopot pier 1827, 511.5 m; Krzywy Domek 2004;
Forest Opera 1909, 5,047 seats; Dar Pomorza 1909; ORP Błyskawica oldest preserved destroyer; Emigration Museum opened
16 May 2015; Gdynia Aquarium 1971 on the South Pier; Szczecin Ducal Castle of the Griffins; Chrobry Embankment 1902–1921,
500 m; Philharmonic by Barozzi Veiga 2014, EU architecture prize 2015; St James cathedral 2nd-tallest church in Poland;
Olsztyn castle 1346–1353, Copernicus 1516–1521; Nikiszowiec 1908–1918, Historic Monument 2011; Spodek 1971; NOSPR hall
2012–2014; Tarnów town hall museum since 1931). Transit times from Google Maps transit (Sunday 29 Nov 2026 listing). Run once."""
import add_daytrip_places3 as T

FREE = '무료입니다.|Free.'
NEAR = ('근교', 'Nearby')
FIRST = '처음 가는 여행에 추천|Best for a first visit'
TIX = '유료입니다.|Ticketed.'
TIXS = '유료입니다. 운영 시간은 공식 사이트에서 확인하세요.|Ticketed; check opening times on the official site.'
MASS = '미사 시간에는 관람을 삼가세요.|Avoid visiting during Mass.'
PKP = "      ta('pkp'),\n"
BIG = ("      ta('jakdojade', { ko: '시내 교통 표·길찾기', en: 'City transport tickets and routes' }),\n" + PKP +
       "      ta('bolt', { ko: '우버보다 빠른 편', en: 'Often faster than Uber' }),\n      ta('uber'),\n")
RC = 'routes-central.ts'
R_AFTER = r"^  r\('lodz', 'czestochowa', 'train', 111\),\n"


def H(ko, en, dko, den, maps, mn, mx, n=None, group=None, **vk):
    v = dict(min=mn, max=mx, **vk)
    if n:
        v['n'] = n
    d = dict(ko=ko, en=en, dko=dko, den=den, maps=maps, visit=v)
    if group:
        d['group'] = group
    return d


def R(a, b, mode, m, *opts):
    extra = f", {{ {', '.join(opts)} }}" if opts else ''
    return (RC, R_AFTER, f"  r('{a}', '{b}', '{mode}', {m}{extra}),\n")


def C(**k):
    d = dict(country='pl', hubs_file='hubs-central.ts', hubs_before='  torun: {\n', itin_file='itinerary-north.ts',
             itin_before='  torun: [', visit_file='visit-central.ts', visit_after=r"^  'wroclaw-h11': v\(.*\),\n",
             stay_before='  torun: [', transit_before='  torun: {', places=None, daytrips=[], apps=PKP,
             group_title=None)
    d.update(k)
    return d


def hubs(air, rail=None, bus=None, port=None):
    s = f"    air: [{', '.join(air)}],\n"
    for k, v in (('rail', rail), ('bus', bus), ('port', port)):
        if v:
            s += f"    {k}: [{v}],\n"
    return s


def AP(code, name, ko, note=None):
    return f"['{name} ({code})', '{ko} ({code})'" + (f", '{note}']" if note else ']')


GDN = lambda n=None: AP('GDN', 'Gdańsk Lech Wałęsa', '그단스크 공항', n)
KRK = lambda n=None: AP('KRK', 'Kraków John Paul II', '크라쿠프 공항', n)
WRO = lambda n=None: AP('WRO', 'Wrocław Copernicus', '브로츠와프 공항', n)
RZE = lambda n=None: AP('RZE', 'Rzeszów-Jasionka', '제슈프 공항', n)
LUZ = lambda n=None: AP('LUZ', 'Lublin', '루블린 공항', n)
WAW = lambda n=None: AP('WAW', 'Warszawa Chopin', '바르샤바 쇼팽 공항', n)
TOWN = ['walk', 'bus', 'taxi']
CITYM = ['tram', 'bus', 'train', 'rideshare', 'taxi', 'walk']

# Batch 2 (2026-11-29): Łeba; Świnoujście, Kołobrzeg; Frombork, Mikołajki, Elbląg; Białystok, Tykocin; Płock; Łowicz;
# Kielce; Pszczyna; Świdnica, Kłodzko; Opole (Opole Voivodeship); Zielona Góra (Lubusz). Transit times from Google Maps
# transit (Sunday 29 Nov 2026); Elbląg–Frombork had no Sunday listing and is left out.
IEG = AP('IEG', 'Zielona Góra-Babimost', '지엘로나구라 공항', '운항편 적음|few flights')
KTW = lambda n=None: AP('KTW', 'Katowice', '카토비체 공항', n)
SZY = lambda n=None: AP('SZY', 'Olsztyn-Mazury', '올슈틴-마주리 공항', n)
SZZ = lambda n=None: AP('SZZ', 'Szczecin-Goleniów', '슈체친 공항', n)

CITIES = [
    C(id='leba', after='gdynia', ko='웨바', en='Łeba', native='Łeba', lat=54.7833, lng=17.55,
      blurb=['발트해 연안의 휴양 마을로, 바람에 움직이는 모래 언덕이 있는 스워빈스키 국립공원의 관문입니다.',
             'A Baltic resort village and gateway to Słowiński National Park, with its wind-driven moving dunes.'],
      highlights=[
          H('원츠카 모래 언덕', 'Łącka Dune', '스워빈스키 국립공원에서 바람에 따라 조금씩 움직이는 큰 모래 언덕으로, 바다와 호수 사이에 펼쳐져 사막 같은 풍경을 만듭니다.', 'A huge dune in Słowiński National Park that creeps with the wind, between sea and lake, like a patch of desert.', 'Wydma Łącka', 180, 240, n='국립공원 입장료가 있습니다. 여름엔 입구에서 전기차·자전거·배로 갑니다.|National park fee; in summer go from the entrance by electric cart, bike or boat.'),
          H('웨바 해변', 'Łeba beach', '마을 앞에 길게 이어진 하얀 모래 해변입니다.', 'The long white-sand beach in front of the village.', 'Plaża Łeba', 60, 180, b='no', n=FREE),
          H('웨브스코 호수', 'Lake Łebsko', '국립공원 안의 큰 석호로, 모래 언덕과 바다 사이에 있습니다.', 'A large coastal lake inside the national park, between the dunes and the land.', 'Jezioro Łebsko', 60, 120, b='no', n='국립공원 구역은 입장료가 있습니다.|National park areas charge a fee.'),
          H('웨바 항구와 운하', 'Łeba harbour', '레바강 하구의 작은 어항으로, 어선과 유람선이 드나듭니다.', 'The little fishing port at the mouth of the Łeba river, with fishing boats and cruise boats.', 'Port Łeba', 30, 45, b='no', n=FREE),
      ],
      hubs=hubs([GDN('그단스크|Gdańsk')], "['Łeba', '웨바역', '여름에 직통 열차 많음|more direct trains in summer']"),
      itinerary={'days': [['', 2, 4], ['', 1, 3]]},
      season='여름이 해변 철이고, 겨울엔 문 닫는 곳이 많습니다.|Summer is beach season; much closes in winter.',
      stay=[('마을에서 묵기', 'In the village', 'Łeba', '마을에서 묵기|Stay in the village', '모래 언덕에 아침 일찍 가기 좋습니다.|Good for an early start at the dunes.')],
      routes=[R('gdansk', 'leba', 'train', 182, "n: '겨울엔 갈아타는 편이 많음|winter services often need a change'")],
      apps='',
      transit=dict(modes=['walk', 'bike', 'bus'], ko='마을은 걸어서 다니고, 국립공원은 자전거나 셔틀로 갑니다.', en='Walk the village; bike or shuttle to the national park.')),
    C(id='swinoujscie', after='szczecin', ko='시비노우이시치에', en='Świnoujście', native='Świnoujście', lat=53.9167, lng=14.25,
      blurb=['독일 국경의 섬 도시로, 넓은 모래 해변과 온천 휴양지, 폴란드에서 가장 높은 등대가 있습니다.',
             'An island town on the German border, with a wide sandy beach, a spa resort and Poland’s tallest lighthouse.'],
      highlights=[
          H('시비노우이시치에 등대', 'Świnoujście Lighthouse', '폴란드에서 가장 높은 등대로, 계단을 올라 바다와 항구를 내려다봅니다.', 'Poland’s tallest lighthouse; climb the stairs for views over sea and harbour.', 'Latarnia Morska Świnoujście', 45, 60, n=TIX),
          H('해변과 산책로', 'Beach & promenade', '온천 지구 앞의 넓은 모래 해변과 산책로로, 독일 쪽 해변 마을까지 걸어서 이어집니다.', 'The wide sandy beach and promenade in front of the spa quarter, continuing on foot to the German resorts.', 'Promenada Świnoujście', 60, 180, b='no', n=FREE),
          H('게르하르트 요새', 'Fort Gerharda', '19세기 프로이센이 항구 입구를 지키려고 지은 요새로, 지금은 박물관입니다.', 'A 19th-century Prussian fort guarding the harbour mouth, now a museum.', 'Fort Gerharda Świnoujście', 45, 60, n=TIXS),
          H('풍차 모양 항로 표지', 'Stawa Młyny', '방파제 끝에 선 풍차 모양의 하얀 항로 표지로, 도시의 상징입니다.', 'The white windmill-shaped navigation beacon at the end of the breakwater, the town’s symbol.', 'Stawa Młyny Świnoujście', 30, 45, b='no', n=FREE),
      ],
      hubs=hubs([SZZ('슈체친|Szczecin')], "['Świnoujście Centrum', '시비노우이시치에 중앙역']", port="['Terminal Promowy Świnoujście', '시비노우이시치에 페리터미널', '스웨덴행 페리|ferries to Sweden']"),
      itinerary={'days': [['', 2, 4, 1, 3]]},
      season='여름이 해변 철입니다.|Summer is beach season.',
      stay=[('온천 지구', 'Spa quarter', 'Dzielnica Nadmorska Świnoujście', FIRST, '해변과 산책로 바로 앞입니다.|Right by the beach and promenade.')],
      routes=[R('szczecin', 'swinoujscie', 'train', 125)],
      apps=PKP,
      transit=dict(modes=['walk', 'bus', 'ferry', 'bike'], ko='해변 쪽은 걸어서 다니고, 강 건너 역·등대 쪽은 무료 도시 페리로 오갑니다.', en='Walk the beach side; free city ferries cross to the station and lighthouse side.')),
    C(id='kolobrzeg', after='swinoujscie', ko='코워브제크', en='Kołobrzeg', native='Kołobrzeg', lat=54.1761, lng=15.5761,
      blurb=['발트해의 온천·해변 도시로, 등대와 잔교, 고딕 대성당이 있습니다.',
             'A Baltic spa and beach town with a lighthouse, a pier and a Gothic co-cathedral.'],
      highlights=[
          H('코워브제크 등대', 'Kołobrzeg Lighthouse', '항구 입구의 붉은 벽돌 등대로, 꼭대기에서 바다를 봅니다.', 'The red-brick lighthouse at the harbour mouth, with a sea view from the top.', 'Latarnia Morska Kołobrzeg', 30, 45, n=TIX),
          H('코워브제크 잔교', 'Kołobrzeg Pier', '해변에서 바다로 뻗은 잔교로, 해 질 녘 산책에 좋습니다.', 'The pier reaching out from the beach, good for a sunset walk.', 'Molo Kołobrzeg', 30, 45, b='no', n=FREE),
          H('성모 승천 공동 대성당', 'Co-Cathedral of the Assumption', '구시가의 고딕 벽돌 대성당으로, 안쪽 기둥이 비스듬히 기울어 있습니다.', 'The old town’s Gothic brick co-cathedral, its inner pillars visibly leaning.', 'Bazylika konkatedralna Kołobrzeg', 30, 45, b='no', n=MASS),
          H('해변과 온천 공원', 'Beach & spa park', '해변을 따라 이어진 온천 지구와 공원 산책로입니다.', 'The spa quarter and park walks along the beach.', 'Plaża Kołobrzeg', 60, 180, b='no', n=FREE),
      ],
      hubs=hubs([SZZ('슈체친|Szczecin')], "['Kołobrzeg', '코워브제크역']", bus="['Dworzec Autobusowy Kołobrzeg', '코워브제크 버스터미널']"),
      itinerary={'days': [['', 3, 1, 2, 4]]},
      season='여름이 해변 철이고, 온천은 사계절 엽니다.|Summer for the beach; the spas run all year.',
      stay=[('해변 쪽 온천 지구', 'Spa quarter by the beach', 'Dzielnica Uzdrowiskowa Kołobrzeg', FIRST, '해변과 잔교가 걸어서 가깝습니다.|Beach and pier on foot.')],
      routes=[R('szczecin', 'kolobrzeg', 'bus', 125)],
      apps=PKP,
      transit=dict(modes=TOWN, ko='역과 해변, 구시가는 걸어서 다닙니다.', en='Walk between station, beach and old town.')),
    C(id='frombork', after='olsztyn', ko='프롬보르크', en='Frombork', native='Frombork', lat=54.35, lng=19.6833,
      blurb=['비스와 석호 옆의 작은 마을로, 코페르니쿠스가 생애 대부분을 보내고 묻힌 언덕 위 대성당이 있습니다.',
             'A small town by the Vistula Lagoon, with the hilltop cathedral where Copernicus spent most of his life and is buried.'],
      highlights=[
          H('대성당 언덕', 'Cathedral Hill', '성벽에 둘러싸인 언덕 위의 고딕 대성당으로, 코페르니쿠스가 묻혀 있습니다.', 'The walled hilltop with its Gothic cathedral, where Copernicus is buried.', 'Wzgórze Katedralne Frombork', 60, 90, n=TIXS),
          H('코페르니쿠스 박물관', 'Copernicus Museum', '대성당 언덕의 옛 주교 궁전에 있는 박물관으로, 코페르니쿠스와 천문학을 다룹니다.', 'In the old bishops’ palace on Cathedral Hill, on Copernicus and astronomy.', 'Muzeum Mikołaja Kopernika Frombork', 45, 60, n=TIXS),
          H('라지에욥스키 탑', 'Radziejowski Tower', '언덕 위 탑으로, 안에 푸코 진자가 있고 꼭대기에서 석호가 보입니다.', 'A tower on the hill with a Foucault pendulum inside and a lagoon view from the top.', 'Wieża Radziejowskiego Frombork', 30, 45, n=TIX),
          H('물탑', 'Water Tower', '1571년에 지은 옛 급수탑으로, 지금은 전망대와 카페가 있습니다.', 'The old water tower of 1571, now with a viewpoint and café.', 'Wieża Wodna Frombork', 20, 30, n=TIX),
      ],
      hubs=hubs([GDN('그단스크|Gdańsk')], bus="['Frombork', '프롬보르크 버스 정류장', '엘블롱크행|buses to Elbląg']"),
      itinerary={'days': [['', 1, 2, 3, 4]]},
      season='봄부터 가을까지 좋습니다.|Spring to autumn.',
      stay=[('엘블롱크에서 다녀오기', 'Base in Elbląg', 'Elbląg', '거점에서 다녀오기|Day trip from a base', '버스로 갑니다.|By bus.'),
            ('마을에서 묵기', 'In the town', 'Frombork', '마을에서 묵기|Stay in the village', '저녁 석호 풍경이 좋습니다.|Lovely lagoon evenings.')],
      routes=[],
      apps='',
      transit=dict(modes=['walk', 'bus'], ko='마을은 걸어서 다닙니다.', en='Walk the town.')),
    C(id='mikolajki', after='frombork', ko='미코와이키', en='Mikołajki', native='Mikołajki', lat=53.8, lng=21.5833,
      blurb=['마주리 호수 지방 한가운데의 요트 마을로, 호수 유람선과 근처 바로크 순례 성당이 볼거리입니다.',
             'A sailing village in the heart of the Masurian lakes, with lake cruises and a Baroque pilgrimage church nearby.'],
      highlights=[
          H('미코와이키 호숫가 산책로', 'Mikołajki waterfront', '요트가 가득한 항구와 호숫가 산책로입니다.', 'The harbour full of yachts and the lakeside promenade.', 'Port Mikołajki', 45, 60, b='no', n=FREE),
          H('마주리 호수 유람선', 'Masurian lake cruise', '미코와이키에서 출발해 이어진 호수들을 도는 유람선입니다.', 'Cruise boats from Mikołajki through the chain of lakes.', 'Żegluga Mazurska Mikołajki', 60, 180, n='유료이며 주로 봄부터 가을까지 다닙니다.|Ticketed; mainly spring to autumn.'),
          H('워크나이노 호수 보호구', 'Łuknajno Lake reserve', '혹고니가 많이 모이는 얕은 호수 보호구로, 관찰탑이 있습니다.', 'A shallow-lake reserve where mute swans gather, with an observation tower.', 'Rezerwat Jezioro Łuknajno', 60, 90, b='no', n=FREE),
          H('시비엥타 리프카 성당', 'Święta Lipka Basilica', '숲속의 바로크 순례 성당으로, 인형이 움직이는 파이프 오르간이 유명합니다.', 'A Baroque pilgrimage church in the woods, famous for its organ with moving figures.', 'Sanktuarium Święta Lipka', 60, 90, group=NEAR, n='오르간 연주 시간을 미리 확인하세요. 차가 편합니다.|Check organ recital times; a car helps.'),
      ],
      hubs=hubs([SZY('올슈틴|Olsztyn')], bus="['Mikołajki', '미코와이키 버스 정류장']"),
      itinerary={'days': [['', 1, 2, 3]], 'trips': [['시비엥타 리프카|Święta Lipka', 4]]},
      season='여름이 요트·유람선 철이고, 겨울엔 조용합니다.|Summer for sailing and cruises; quiet in winter.',
      stay=[('호숫가', 'Waterfront', 'Mikołajki', '마을에서 묵기|Stay in the village', '항구와 식당이 걸어서 가깝습니다.|Harbour and restaurants on foot.')],
      routes=[R('olsztyn', 'mikolajki', 'train', 166, "n: '기차와 버스 환승|train then bus'")],
      apps='',
      transit=dict(modes=['walk', 'bike', 'ferry', 'taxi'], ko='마을은 걸어서 다니고, 근교는 차나 자전거가 편합니다.', en='Walk the village; a car or bike helps further out.')),
    C(id='elblag', after='mikolajki', ko='엘블롱크', en='Elbląg', native='Elbląg', lat=54.1667, lng=19.4,
      blurb=['다시 지은 한자 도시 구시가와, 배가 레일을 타고 언덕을 넘는 엘블롱크 운하가 있는 도시입니다.',
             'A rebuilt Hanseatic old town and the Elbląg Canal, where boats ride rails over the hills.'],
      highlights=[
          H('엘블롱크 운하', 'Elbląg Canal', '19세기 운하로, 배가 물 위가 아니라 레일 위 수레에 실려 언덕을 넘습니다.', 'A 19th-century canal where boats are carried over the hills on rail carriages instead of locks.', 'Kanał Elbląski Buczyniec', 120, 300, group=NEAR, n='유람선은 유료이며 주로 봄부터 가을까지 다닙니다.|Cruises are ticketed and run mainly spring to autumn.'),
          H('구시가', 'Old Town', '전쟁으로 무너진 뒤 옛 집터 위에 새로 지은 구시가입니다.', 'The old town, rebuilt on its old plots after wartime destruction.', 'Stare Miasto Elbląg', 45, 60, b='no', n=FREE),
          H('성 니콜라오 대성당', 'St Nicholas Cathedral', '구시가 위로 높이 솟은 고딕 대성당입니다.', 'The Gothic cathedral towering over the old town.', 'Katedra św. Mikołaja Elbląg', 20, 30, b='no', n=MASS),
          H('갤러리 EL', 'Galeria EL', '고딕 성당 안에 들어선 현대 미술관입니다.', 'A contemporary art gallery inside a Gothic church.', 'Centrum Sztuki Galeria EL', 30, 45, n=TIXS),
      ],
      hubs=hubs([GDN('그단스크|Gdańsk')], "['Elbląg', '엘블롱크역']", bus="['Dworzec Autobusowy Elbląg', '엘블롱크 버스터미널']"),
      itinerary={'days': [['', 2, 3, 4]], 'trips': [['엘블롱크 운하|Elbląg Canal', 1]]},
      season='운하 유람선은 봄부터 가을까지입니다.|Canal cruises run spring to autumn.',
      stay=[('구시가', 'Old Town', 'Stare Miasto Elbląg', FIRST, '구시가와 식당이 걸어서 가깝습니다.|Old town and restaurants on foot.')],
      routes=[R('gdansk', 'elblag', 'train', 55)],
      apps=PKP,
      transit=dict(modes=['tram', 'bus', 'walk', 'taxi'], ko='트램과 버스가 있고, 구시가는 걸어서 다닙니다.', en='Trams and buses; the old town on foot.')),
    C(id='bialystok', after='bialowieza', ko='비아위스토크', en='Białystok', native='Białystok', lat=53.1353, lng=23.1456,
      blurb=['포들라스키에주의 주도로, ‘포들라시에의 베르사유’라 불리는 브라니츠키 궁전과 여러 종교가 어우러진 시내가 있습니다.',
             'Capital of Podlaskie, with Branicki Palace, called the “Versailles of Podlasie”, and a centre where several faiths meet.'],
      highlights=[
          H('브라니츠키 궁전', 'Branicki Palace', '18세기 브라니츠키 가문의 바로크 궁전과 정원으로, ‘포들라시에의 베르사유’라 불립니다.', 'The 18th-century Baroque palace and gardens of the Branicki family, nicknamed the “Versailles of Podlasie”.', 'Pałac Branickich Białystok', 45, 60, n='정원은 무료이고, 궁전 안은 투어로 봅니다.|Gardens free; the palace interior by tour.'),
          H('코시치우슈코 광장과 시청', 'Kościuszko Market Square', '시청이 가운데 선 광장으로, 시청 안은 포들라시에 박물관입니다.', 'The square with the town hall in the middle, now the Podlasie Museum.', 'Rynek Kościuszki Białystok', 30, 45, b='no', n='광장은 무료이고, 박물관은 유료입니다.|Square free; the museum is ticketed.'),
          H('성 니콜라오 정교회 대성당', 'St Nicholas Orthodox Cathedral', '시내 중심의 정교회 대성당으로, 이 지역 정교회 공동체의 중심입니다.', 'The Orthodox cathedral in the centre, the heart of the region’s Orthodox community.', 'Sobór św. Mikołaja Białystok', 15, 30, b='no', n=MASS),
          H('시베리아 기억 박물관', 'Sybir Memorial Museum', '시베리아로 강제 이주된 폴란드인의 역사를 다루는 박물관입니다.', 'A museum on the Poles deported to Siberia.', 'Muzeum Pamięci Sybiru', 60, 90, n=TIXS),
      ],
      hubs=hubs([WAW('바르샤바|Warsaw')], "['Białystok', '비아위스토크역']", bus="['Dworzec Autobusowy Białystok', '비아위스토크 버스터미널']"),
      itinerary={'days': [['', 1, 2, 3, 4]]},
      season='봄부터 가을까지 정원이 좋습니다.|Spring to autumn for the gardens.',
      stay=[('시내 중심', 'City centre', 'Centrum Białystok', FIRST, '궁전과 광장이 걸어서 가깝습니다.|Palace and square on foot.')],
      routes=[R('warsaw', 'bialystok', 'train', 96, "fa: '바르샤바 중앙역|Warszawa Centralna'")],
      apps=PKP,
      transit=dict(modes=['bus', 'walk', 'taxi'], ko='시내는 버스와 걸어서 다닙니다.', en='Buses and walking in town.')),
    C(id='tykocin', after='bialystok', ko='티코친', en='Tykocin', native='Tykocin', lat=53.2064, lng=22.7739,
      blurb=['나레프강 변의 작은 마을로, 폴란드에서 손꼽히게 잘 남은 바로크 유대교 회당이 있습니다.',
             'A small town on the Narew with one of the best-preserved Baroque synagogues in Poland.'],
      highlights=[
          H('티코친 대회당', 'Great Synagogue', '17세기에 지은 바로크 유대교 회당으로, 지금은 박물관입니다.', 'A 17th-century Baroque synagogue, now a museum.', 'Wielka Synagoga Tykocin', 45, 60, n=TIXS),
          H('차르니에츠키 광장', 'Czarniecki Square', '마을 광장으로, 가운데에 스테판 차르니에츠키 동상이 서 있습니다.', 'The town square with a statue of Stefan Czarniecki in the middle.', 'plac Czarnieckiego Tykocin', 20, 30, b='no', n=FREE),
          H('성 삼위일체 성당', 'Holy Trinity Church', '광장 끝의 바로크 성당입니다.', 'The Baroque church at the end of the square.', 'Kościół Trójcy Przenajświętszej Tykocin', 15, 20, b='no', n=MASS),
          H('티코친 성', 'Tykocin Castle', '나레프강 건너편의 다시 지은 성으로, 지금은 호텔입니다.', 'The rebuilt castle across the Narew, now a hotel.', 'Zamek Tykocin', 20, 30, b='no', n='바깥과 정원 위주로 봅니다.|Mainly seen from outside and the grounds.'),
      ],
      hubs=hubs([WAW('바르샤바|Warsaw')], bus="['Tykocin', '티코친 버스 정류장', '비아위스토크행|buses to Białystok']"),
      itinerary={'days': [['', 1, 2, 3, 4]]},
      season='봄부터 가을까지 좋습니다.|Spring to autumn.',
      stay=[('비아위스토크에서 다녀오기', 'Base in Białystok', 'Białystok', '거점에서 다녀오기|Day trip from a base', '버스로 약 50분입니다.|About 50 min by bus.')],
      routes=[R('bialystok', 'tykocin', 'bus', 48)],
      apps='',
      transit=dict(modes=['walk', 'bus'], ko='마을은 걸어서 다닙니다.', en='Walk the town.')),
    C(id='plock', after='warsaw', ko='플워츠', en='Płock', native='Płock', lat=52.55, lng=19.7,
      blurb=['비스와강 언덕 위의 옛 수도로, 중세 왕들이 묻힌 대성당과 아르누보 박물관이 있습니다.',
             'A former royal seat on a bluff above the Vistula, with a cathedral holding medieval kings’ tombs and an Art Nouveau museum.'],
      highlights=[
          H('플워츠 대성당', 'Płock Cathedral', '비스와강 언덕 위의 대성당으로, 브와디스와프 헤르만과 볼레스와프 3세 왕이 묻혀 있습니다.', 'The cathedral on the Vistula bluff, burial place of Władysław Herman and Bolesław III.', 'Bazylika katedralna Płock', 30, 45, b='no', n=MASS),
          H('툼스키 언덕', 'Tumskie Hill', '성과 대성당이 모인 강가 언덕으로, 비스와강이 내려다보입니다.', 'The riverside hill of castle and cathedral, overlooking the Vistula.', 'Wzgórze Tumskie Płock', 30, 45, b='no', n=FREE),
          H('마조프셰 박물관(아르누보)', 'Mazovian Museum (Art Nouveau)', '폴란드에서 손꼽히는 아르누보 컬렉션을 갖춘 박물관입니다.', 'A museum with one of Poland’s finest Art Nouveau collections.', 'Muzeum Mazowieckie w Płocku', 60, 90, n=TIXS),
          H('툼스카 거리', 'Tumska Street', '구시가와 신시가를 잇는 보행자 거리입니다.', 'The pedestrian street linking the old and new town.', 'Tumska Płock', 20, 30, b='no', n=FREE),
      ],
      hubs=hubs([WAW('바르샤바|Warsaw')], "['Płock', '플워츠역']", bus="['Dworzec Autobusowy Płock', '플워츠 버스터미널']"),
      itinerary={'days': [['', 2, 1, 3, 4]]},
      season='봄부터 가을까지 강변이 좋습니다.|Spring to autumn for the riverside.',
      stay=[('구시가', 'Old Town', 'Stare Miasto Płock', FIRST, '대성당과 강변이 걸어서 가깝습니다.|Cathedral and river on foot.')],
      routes=[R('warsaw', 'plock', 'train', 124, "fa: '바르샤바 중앙역|Warszawa Centralna'", "n: '쿠트노에서 환승|change at Kutno'")],
      apps=PKP,
      transit=dict(modes=['bus', 'walk', 'taxi'], ko='시내는 버스와 걸어서 다닙니다.', en='Buses and walking in town.')),
    C(id='lowicz', after='lodz', ko='워비치', en='Łowicz', native='Łowicz', lat=52.1, lng=19.9333,
      blurb=['줄무늬 민속 의상과 종이 공예로 이름난 소도시로, 옛 대주교의 도시였습니다. 근처에 니에보루프 궁전과 아르카디아 공원이 있습니다.',
             'A small town famed for striped folk costume and paper cut-outs, once seat of the primates; Nieborów palace and Arkadia park are nearby.'],
      highlights=[
          H('신 광장과 대성당', 'New Market Square & Collegiate Basilica', '광장과 대주교 묘가 있는 성당입니다.', 'The square and the basilica with the primates’ tombs.', 'Bazylika katedralna Łowicz', 30, 45, b='no', n=MASS),
          H('워비치 박물관', 'Łowicz Museum', '옛 선교사 학교 건물의 박물관으로, 지역 민속 의상과 공예를 보여 줍니다.', 'A museum in the former missionary college, on the region’s folk costume and crafts.', 'Muzeum w Łowiczu', 45, 60, n=TIXS),
          H('니에보루프 궁전', 'Nieborów Palace', '라지비우 가문의 바로크 궁전으로, 지금은 국립 박물관 분관입니다.', 'The Radziwiłł family’s Baroque palace, now a branch of the National Museum.', 'Pałac w Nieborowie', 60, 90, group=NEAR, n=TIXS),
          H('아르카디아 공원', 'Arkadia Park', '18세기 말 헬레나 라지비우가 만든 낭만주의 정원으로, 신전과 인공 폐허가 흩어져 있습니다.', 'A Romantic garden created in the late 18th century by Helena Radziwiłł, scattered with temples and follies.', 'Park w Arkadii', 60, 90, group=NEAR, n=TIX),
      ],
      hubs=hubs([WAW('바르샤바|Warsaw'), AP('LCJ', 'Łódź Władysław Reymont', '우치 공항', '노선 적음|few routes')], "['Łowicz Główny', '워비치 중앙역']"),
      itinerary={'days': [['', 1, 2]], 'trips': [['니에보루프와 아르카디아|Nieborów & Arkadia', 3, 4]]},
      season='성체 축일(6월) 행렬 때 민속 의상을 볼 수 있습니다.|The Corpus Christi procession in June shows the folk costumes.',
      stay=[('바르샤바에서 당일치기', 'Day trip from Warsaw', 'Warsaw', '당일치기|As a day trip', '기차로 약 45분입니다.|About 45 min by train.')],
      routes=[R('warsaw', 'lowicz', 'train', 45, "fa: '바르샤바 중앙역|Warszawa Centralna'")],
      apps=PKP,
      transit=dict(modes=['walk', 'bus', 'taxi'], ko='시내는 걸어서 다니고, 니에보루프·아르카디아는 버스나 차로 갑니다.', en='Walk the town; bus or car to Nieborów and Arkadia.')),
    C(id='kielce', after='sandomierz', ko='키엘체', en='Kielce', native='Kielce', lat=50.8742, lng=20.6333,
      blurb=['시비엥토크시스키에주의 주도로, 크라쿠프 주교 궁전과 옛 채석장 자리 카지엘니아 보호구가 볼거리입니다.',
             'Capital of Świętokrzyskie, with the Palace of the Kraków Bishops and the old quarry reserve of Kadzielnia.'],
      highlights=[
          H('크라쿠프 주교 궁전', 'Palace of the Kraków Bishops', '17세기 초 바로크 궁전으로, 지금은 국립 박물관입니다.', 'An early 17th-century Baroque palace, now the National Museum.', 'Pałac Biskupów Krakowskich Kielce', 60, 90, n=TIXS),
          H('키엘체 대성당', 'Kielce Cathedral', '주교 궁전 옆 언덕의 대성당입니다.', 'The cathedral on the hill beside the bishops’ palace.', 'Bazylika katedralna Kielce', 20, 30, b='no', n=MASS),
          H('카지엘니아', 'Kadzielnia', '옛 석회암 채석장 자리의 자연 보호구로, 절벽과 동굴, 야외 원형 극장이 있습니다.', 'A nature reserve in a former limestone quarry, with cliffs, caves and an open-air amphitheatre.', 'Kadzielnia Kielce', 45, 60, b='no', n=FREE),
          H('헹친 성', 'Chęciny Castle', '언덕 위에 남은 중세 성으로, 탑에서 주변 들판이 내려다보입니다.', 'A medieval castle on a hilltop, with views over the countryside from its towers.', 'Zamek Królewski w Chęcinach', 60, 90, group=NEAR, n=TIX),
      ],
      hubs=hubs([KRK('크라쿠프|Kraków')], "['Kielce', '키엘체역']", bus="['Dworzec Autobusowy Kielce', '키엘체 버스터미널']"),
      itinerary={'days': [['', 1, 2, 3]], 'trips': [['헹친 성|Chęciny Castle', 4]]},
      season='봄부터 가을까지 좋습니다.|Spring to autumn.',
      stay=[('시내 중심', 'City centre', 'Centrum Kielce', FIRST, '궁전과 시엔키에비차 거리가 걸어서 가깝습니다.|Palace and Sienkiewicza Street on foot.')],
      routes=[R('krakow', 'kielce', 'train', 100), R('warsaw', 'kielce', 'train', 150, "fa: '바르샤바 중앙역|Warszawa Centralna'")],
      apps=PKP,
      transit=dict(modes=['bus', 'walk', 'taxi'], ko='시내는 버스와 걸어서 다닙니다.', en='Buses and walking in town.')),
    C(id='pszczyna', after='czestochowa', ko='프슈치나', en='Pszczyna', native='Pszczyna', lat=49.9833, lng=18.95,
      blurb=['카토비체 남쪽의 작은 도시로, 귀족의 성 박물관과 넓은 성 공원, 유럽 들소 농장이 있습니다.',
             'A small town south of Katowice with a castle museum, a large castle park and a European bison farm.'],
      highlights=[
          H('프슈치나 성 박물관', 'Pszczyna Castle Museum', '호흐베르크 가문이 살던 성으로, 옛 실내 장식이 잘 남아 있습니다.', 'The castle of the Hochberg family, with well-preserved period interiors.', 'Muzeum Zamkowe w Pszczynie', 90, 120, n=TIXS),
          H('유럽 들소 농장', 'Bison Farm', '성 공원 안의 유럽 들소 전시 농장입니다.', 'A European bison show farm in the castle park.', 'Pokazowa Zagroda Żubrów Pszczyna', 45, 60, n=TIX),
          H('시장 광장', 'Market Square', '성 앞의 구시가 광장입니다.', 'The old-town square in front of the castle.', 'Rynek Pszczyna', 20, 30, b='no', n=FREE),
          H('프슈치나 마을 야외 박물관', 'Pszczyna Village Open-Air Museum', '옛 농가와 대장간을 옮겨 놓은 야외 박물관입니다.', 'An open-air museum of old farmhouses and a smithy.', 'Zagroda Wsi Pszczyńskiej', 45, 60, n=TIX),
      ],
      hubs=hubs([KTW('카토비체|Katowice')], "['Pszczyna', '프슈치나역']"),
      itinerary={'days': [['', 3, 1, 2, 4]]},
      season='봄부터 가을까지 성 공원이 좋습니다.|Spring to autumn for the castle park.',
      stay=[('카토비체에서 당일치기', 'Day trip from Katowice', 'Katowice', '당일치기|As a day trip', '기차로 약 45분입니다.|About 45 min by train.')],
      routes=[R('katowice', 'pszczyna', 'train', 42)],
      apps=PKP,
      transit=dict(modes=['walk', 'taxi'], ko='역에서 성까지 걸어서 다닙니다.', en='Walk from the station to the castle.')),
    C(id='swidnica', after='walbrzych', ko='시비드니차', en='Świdnica', native='Świdnica', lat=50.85, lng=16.4833,
      blurb=['실롱스크의 옛 공국 도시로, 유네스코 세계유산인 목조 ‘평화의 교회’가 있습니다.',
             'An old Silesian ducal town with the timber-framed Church of Peace, a UNESCO World Heritage Site.'],
      highlights=[
          H('평화의 교회', 'Church of Peace', '17세기 개신교도에게 허락된 조건대로 나무와 진흙만으로 지은 큰 교회로, 유네스코 세계유산입니다.', 'A huge 17th-century Protestant church built only of wood and clay under the terms allowed to it, a UNESCO World Heritage Site.', 'Kościół Pokoju w Świdnicy', 45, 60, s='https://kosciolpokoju.pl/', n=TIXS),
          H('시장 광장과 시청 탑', 'Market Square & Town Hall Tower', '바로크 분수가 있는 광장으로, 시청 탑에 오를 수 있습니다.', 'The square with Baroque fountains, and a town hall tower you can climb.', 'Rynek Świdnica', 30, 45, n='광장은 무료이고, 탑은 유료입니다.|Square free; the tower is ticketed.'),
          H('시비드니차 대성당', 'Świdnica Cathedral', '높은 탑이 선 고딕 대성당입니다.', 'A Gothic cathedral with a tall tower.', 'Katedra Świdnicka', 20, 30, b='no', n=MASS),
          H('옛 상업 박물관', 'Museum of Old Trade', '시청 건물에 있는 박물관으로, 옛 상점과 저울, 무게 단위를 보여 줍니다.', 'A museum in the town hall on old shops, scales and weights.', 'Muzeum Dawnego Kupiectwa Świdnica', 45, 60, n=TIXS),
      ],
      hubs=hubs([WRO('브로츠와프|Wrocław')], "['Świdnica Miasto', '시비드니차 미아스토역']"),
      itinerary={'days': [['', 1, 2, 4, 3]]},
      season='봄부터 가을까지 좋습니다.|Spring to autumn.',
      stay=[('브로츠와프에서 당일치기', 'Day trip from Wrocław', 'Wrocław', '당일치기|As a day trip', '기차로 약 1시간입니다.|About an hour by train.')],
      routes=[R('wroclaw', 'swidnica', 'train', 65)],
      apps=PKP,
      transit=dict(modes=TOWN, ko='역과 광장, 교회는 걸어서 다닙니다.', en='Walk between station, square and church.')),
    C(id='klodzko', after='swidnica', ko='클로즈코', en='Kłodzko', native='Kłodzko', lat=50.4386, lng=16.655,
      blurb=['언덕 위 큰 요새가 내려다보는 옛 도시로, 땅 밑 통로와 고딕 돌다리가 있습니다.',
             'An old town below a huge hilltop fortress, with underground passages and a Gothic stone bridge.'],
      highlights=[
          H('클로즈코 요새', 'Kłodzko Fortress', '18세기 프로이센이 언덕 위에 쌓은 큰 요새로, 땅 밑 통로를 둘러봅니다.', 'A huge fortress built by Prussia on the hill in the 18th century, with tunnels to explore.', 'Twierdza Kłodzko', 90, 120, n=TIXS),
          H('지하 관광 루트', 'Underground Tourist Route', '구시가 밑 옛 저장고를 이은 길입니다.', 'A route through old cellars beneath the old town.', 'Podziemna Trasa Turystyczna Kłodzko', 30, 45, n=TIX),
          H('성 요한 다리', 'St John’s Bridge', '성인 조각이 줄지어 선 고딕 돌다리입니다.', 'A Gothic stone bridge lined with statues of saints.', 'Most św. Jana Kłodzko', 15, 20, b='no', n=FREE),
          H('성모 승천 성당', 'Church of the Assumption', '구시가의 고딕 성당으로, 안쪽이 바로크로 꾸며져 있습니다.', 'The old town’s Gothic church, with a Baroque interior.', 'Kościół Wniebowzięcia NMP Kłodzko', 20, 30, b='no', n=MASS),
      ],
      hubs=hubs([WRO('브로츠와프|Wrocław')], "['Kłodzko Główne', '클로즈코 중앙역'], ['Kłodzko Miasto', '클로즈코 미아스토역', '구시가에 가까움|nearer the old town']"),
      itinerary={'days': [['', 1, 2, 3, 4]]},
      season='봄부터 가을까지 좋습니다.|Spring to autumn.',
      stay=[('구시가', 'Old Town', 'Stare Miasto Kłodzko', FIRST, '요새와 다리가 걸어서 가깝습니다.|Fortress and bridge on foot.')],
      routes=[R('wroclaw', 'klodzko', 'train', 65)],
      apps=PKP,
      transit=dict(modes=TOWN, ko='구시가와 요새는 걸어서 다닙니다. 언덕길이 많습니다.', en='Walk the old town and fortress; expect hills.')),
    C(id='opole', after='lodz', ko='오폴레', en='Opole', native='Opole', lat=50.6667, lng=17.9242,
      blurb=['오드라강 변의 오폴레주 주도로, 알록달록한 광장과 피아스트 탑, 가요제로 유명합니다.',
             'Capital of Opole Voivodeship on the Oder, known for its colourful square, the Piast Tower and its song festival.'],
      highlights=[
          H('시장 광장과 시청', 'Market Square & Town Hall', '색색의 집들이 둘러싼 광장과 탑이 높은 시청입니다.', 'The square of colourful houses and the tall-towered town hall.', 'Rynek Opole', 30, 45, b='no', n=FREE),
          H('피아스트 탑', 'Piast Tower', '옛 피아스트 공작 성에서 남은 탑으로, 꼭대기에 오를 수 있습니다.', 'The tower that survives from the Piast dukes’ castle, open to climb.', 'Wieża Piastowska Opole', 30, 45, n=TIX),
          H('오폴레 대성당', 'Opole Cathedral', '구시가의 고딕 대성당입니다.', 'The old town’s Gothic cathedral.', 'Katedra Opolska', 20, 30, b='no', n=MASS),
          H('모슈나 성', 'Moszna Castle', '탑이 많은 동화 같은 성으로, 봄엔 철쭉 정원이 유명합니다.', 'A fairy-tale castle bristling with towers, known for its spring azaleas.', 'Zamek w Mosznej', 60, 90, group=NEAR, n='유료입니다. 차가 편합니다.|Ticketed; a car helps.'),
      ],
      hubs=hubs([WRO('브로츠와프|Wrocław'), KTW('카토비체|Katowice')], "['Opole Główne', '오폴레 중앙역']", bus="['Dworzec Autobusowy Opole', '오폴레 버스터미널']"),
      itinerary={'days': [['', 1, 2, 3]], 'trips': [['모슈나 성|Moszna Castle', 4]]},
      season='봄부터 가을까지 좋고, 6월엔 국립 가요제가 열립니다.|Spring to autumn; the national song festival is in June.',
      stay=[('구시가', 'Old Town', 'Rynek Opole', FIRST, '광장과 강변이 걸어서 가깝습니다.|Square and river on foot.')],
      routes=[R('wroclaw', 'opole', 'train', 45)],
      apps=PKP,
      transit=dict(modes=['bus', 'walk', 'taxi'], ko='시내는 걸어서 다니고, 모슈나는 차로 갑니다.', en='Walk the centre; drive to Moszna.')),
    C(id='zielona-gora', after='opole', ko='지엘로나구라', en='Zielona Góra', native='Zielona Góra', lat=51.9333, lng=15.5,
      blurb=['루부슈주의 주도로, 폴란드에서 드문 포도주 고장입니다. 시내 곳곳의 바쿠스 조각과 9월 포도 수확 축제가 유명합니다.',
             'Capital of Lubusz and a rare Polish wine town, known for little Bacchus figures around the centre and its September grape harvest festival.'],
      highlights=[
          H('시장 광장과 시청', 'Market Square & Town Hall', '구시가 광장과 그 가운데 시청입니다.', 'The old-town square and the town hall in its middle.', 'Stary Rynek Zielona Góra', 30, 45, b='no', n=FREE),
          H('바쿠스 조각 찾기', 'Bacchus figurines', '시내 곳곳에 숨은 작은 바쿠스 청동상을 찾아다니는 산책입니다.', 'A walk hunting the little bronze Bacchus figures hidden around town.', 'Bachusiki Zielona Góra', 45, 60, b='no', n=FREE),
          H('팔미아르니아', 'Palm House', '포도밭 언덕 위의 온실로, 열대 식물과 식당이 있습니다.', 'A glasshouse on the vineyard hill, with tropical plants and a restaurant.', 'Palmiarnia Zielona Góra', 30, 60, b='no', n=FREE),
          H('루부슈 박물관', 'Lubusz Museum', '이 지역 포도주 역사 전시가 있는 박물관입니다.', 'A museum with an exhibition on the region’s winemaking history.', 'Muzeum Ziemi Lubuskiej', 45, 60, n=TIXS),
      ],
      hubs=hubs([IEG, AP('POZ', 'Poznań–Ławica', '포즈난 공항', '포즈난|Poznań')], "['Zielona Góra Główna', '지엘로나구라 중앙역']", bus="['Dworzec Autobusowy Zielona Góra', '지엘로나구라 버스터미널']"),
      itinerary={'days': [['', 1, 2, 4, 3]]},
      season='9월 포도 수확 축제 때가 가장 활기찹니다.|Liveliest at the September grape harvest festival.',
      stay=[('구시가', 'Old Town', 'Stary Rynek Zielona Góra', FIRST, '광장과 식당이 걸어서 가깝습니다.|Square and restaurants on foot.')],
      routes=[R('poznan', 'zielona-gora', 'train', 104)],
      apps=PKP,
      transit=dict(modes=['bus', 'walk', 'taxi'], ko='시내는 버스와 걸어서 다닙니다.', en='Buses and walking in town.')),
]

T.json = __import__('json')
T.CITIES = CITIES
T.main()
