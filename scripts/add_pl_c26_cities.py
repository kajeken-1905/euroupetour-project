#!/usr/bin/env python3
"""Poland 2nd pass, new cities (2026-11-29, user picked all 16): Sopot, Gdynia (Pomeranian); Szczecin (West Pomeranian);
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

CITIES = [
    C(id='sopot', after='gdansk', ko='소폿', en='Sopot', native='Sopot', lat=54.4333, lng=18.55,
      blurb=['그단스크와 그디니아 사이의 발트해 휴양 도시로, 유럽에서 가장 긴 목조 잔교와 보행자 거리 몬테카시노로 유명합니다. 그단스크에서 기차로 15분쯤입니다.',
             'The Baltic resort between Gdańsk and Gdynia, known for Europe’s longest wooden pier and the pedestrian Monte Cassino street; about 15 minutes from Gdańsk by train.'],
      highlights=[
          H('소폿 잔교', 'Sopot Pier', '1827년에 처음 놓은 잔교로, 길이 511.5m의 유럽에서 가장 긴 목조 잔교입니다. 해변 한가운데서 그단스크만으로 뻗어 있습니다.', 'First built in 1827 and 511.5 m long, Europe’s longest wooden pier, reaching into the Bay of Gdańsk from the middle of the beach.', 'Molo w Sopocie', 30, 60, n='성수기에는 입장료를 받습니다.|An entry fee applies in the high season.'),
          H('몬테카시노 거리', 'Monte Cassino Street', '역 근처에서 바닷가 광장까지 이어지는 소폿의 중심 보행자 거리로, 식당과 카페가 늘어서 있습니다.', 'Sopot’s main pedestrian street, running from near the station to the seafront square, lined with restaurants and cafés.', 'Bohaterów Monte Cassino Sopot', 30, 60, b='no', n=FREE),
          H('크시비 도메크', 'Krzywy Domek (Crooked House)', '2004년에 지은 휘어진 모양의 건물로, 동화 삽화에서 영감을 받았습니다. 몬테카시노 거리에 있습니다.', 'A wobbly-shaped building of 2004 inspired by fairy-tale illustrations, on Monte Cassino Street.', 'Krzywy Domek Sopot', 10, 20, b='no', n=FREE),
          H('숲속 오페라 극장', 'Forest Opera', '1909년 숲속에 지은 약 5,000석의 야외 원형 극장으로, 소폿 국제 가요제가 열립니다.', 'An open-air amphitheatre of about 5,000 seats built in the forest in 1909, home of the Sopot International Song Festival.', 'Opera Leśna Sopot', 20, 30, n='공연이 없을 때는 바깥만 볼 수 있습니다.|Outside performances only the exterior can be seen.'),
      ],
      hubs=hubs([GDN('그단스크|Gdańsk')], "['Sopot', '소폿역']"),
      itinerary={'days': [['', 2, 3, 1, 4]]},
      season='여름이 해변 성수기이고, 8월엔 가요제가 열리기도 합니다.|Summer is beach season; the song festival is often in August.',
      stay=[('바닷가 쪽 중심가', 'Centre near the pier', 'Sopot Molo', FIRST, '잔교와 해변, 몬테카시노 거리가 걸어서 가깝습니다.|Pier, beach and Monte Cassino on foot.'),
            ('그단스크에서 다녀오기', 'Base in Gdańsk', 'Gdańsk Główne Miasto', '거점에서 다녀오기|Day trip from a base', '기차로 약 15분입니다.|About 15 min by train.')],
      routes=[R('gdansk', 'sopot', 'train', 15)],
      apps=BIG,
      transit=dict(modes=['walk', 'train', 'bus', 'rideshare', 'taxi'], ko='시내는 걸어서 다니고, 그단스크·그디니아는 SKM 근교 열차로 오갑니다.', en='Walk the town; take the SKM suburban train to Gdańsk and Gdynia.')),
    C(id='gdynia', after='sopot', ko='그디니아', en='Gdynia', native='Gdynia', lat=54.5175, lng=18.54,
      blurb=['1926년 시가 된 항구 도시로, 1920~30년대 모더니즘 건물이 늘어선 시내와 부두의 박물관선이 볼거리입니다.',
             'A port that became a city in 1926, with a downtown of 1920s–30s modernist buildings and museum ships on the pier.'],
      highlights=[
          H('다르 포모자 범선', 'Dar Pomorza', '1909년에 만든 범선으로, 폴란드 해양 학교의 훈련선이었으며 지금은 부두에 정박한 박물관선입니다.', 'A full-rigged ship built in 1909, the Polish maritime school’s training ship, now a museum ship on the pier.', 'Dar Pomorza Gdynia', 45, 60, n=TIX),
          H('블리스카비차 구축함', 'ORP Błyskawica', '제2차 세계 대전에서 싸운 폴란드 해군 구축함으로, 현존하는 가장 오래된 구축함입니다. 다르 포모자 옆에 있습니다.', 'A Polish Navy destroyer that fought in the Second World War, the oldest preserved destroyer in the world, moored next to the Dar Pomorza.', 'ORP Błyskawica', 45, 60, n=TIX),
          H('이민 박물관', 'Emigration Museum', '옛 해운 여객 터미널에 2015년 문을 연 박물관으로, 폴란드인이 세계 곳곳으로 떠난 이민의 역사를 보여 줍니다.', 'Opened in 2015 in the old marine passenger terminal, telling the story of Poles who emigrated all over the world.', 'Muzeum Emigracji w Gdyni', 60, 90, s='https://polska1.pl/', n=TIXS),
          H('그디니아 수족관', 'Gdynia Aquarium', '남쪽 부두 끝에 1971년부터 문을 연 수족관으로, 바다와 민물 생물을 보여 줍니다.', 'An aquarium at the end of the South Pier, open since 1971, with sea and freshwater life.', 'Akwarium Gdyńskie', 60, 90, n=TIX),
      ],
      hubs=hubs([GDN('그단스크|Gdańsk')], "['Gdynia Główna', '그디니아 중앙역']", port="['Terminal Promowy Gdynia', '그디니아 페리터미널', '스웨덴 칼스크로나행 페리|ferry to Karlskrona, Sweden']"),
      itinerary={'days': [['', 1, 2, 4, 3]]},
      season='여름이 바닷가 산책에 좋습니다.|Summer is best for the seafront.',
      stay=[('시내 중심', 'Śródmieście', 'Śródmieście Gdynia', FIRST, '역과 부두가 걸어서 가깝습니다.|Station and pier on foot.'),
            ('그단스크에서 다녀오기', 'Base in Gdańsk', 'Gdańsk Główne Miasto', '거점에서 다녀오기|Day trip from a base', '기차로 약 20~25분입니다.|About 20–25 min by train.')],
      routes=[R('gdansk', 'gdynia', 'train', 22)],
      apps=BIG,
      transit=dict(modes=['bus', 'train', 'walk', 'rideshare', 'taxi'], ko='시내는 버스와 트롤리버스, 걸어서 다니고, 그단스크·소폿은 SKM 근교 열차로 갑니다.', en='Buses, trolleybuses and walking in town; the SKM suburban train to Gdańsk and Sopot.')),
    C(id='szczecin', after='poznan', ko='슈체친', en='Szczecin', native='Szczecin', lat=53.4325, lng=14.5481,
      blurb=['오드라강 변의 항구 도시로, 서포모제주의 주도입니다. 포메라니아 공작의 성과 강을 내려다보는 테라스, 빛나는 새 필하모니가 볼거리입니다.',
             'A port city on the Oder and capital of West Pomerania, with the castle of the Pomeranian dukes, a terrace above the river and a glowing new philharmonic hall.'],
      highlights=[
          H('포메라니아 공작 성', 'Pomeranian Dukes’ Castle', '오드라강 옆 언덕에 선 르네상스 성으로, 포메라니아를 다스린 그리핀 가문의 옛 거처입니다. 지금은 문화 시설로 쓰입니다.', 'The Renaissance castle on a hill by the Oder, former seat of the Griffin dukes who ruled Pomerania, now a cultural centre.', 'Zamek Książąt Pomorskich Szczecin', 45, 75, n='안뜰은 무료이고, 전시와 탑은 유료입니다.|The courtyards are free; exhibitions and the tower are ticketed.'),
          H('흐로브리 테라스', 'Chrobry Embankment', '1902~1921년에 오드라강 위 언덕에 만든 500m 길이의 전망 테라스로, 국립 박물관 건물이 함께 서 있습니다.', 'A 500 m terrace laid out above the Oder in 1902–1921, with the National Museum building standing on it.', 'Wały Chrobrego Szczecin', 30, 45, b='no', n=FREE),
          H('슈체친 필하모니', 'Szczecin Philharmonic', '2014년에 완공한 하얀 유리 콘서트홀로, 밤이면 빛나는 외관으로 2015년 유럽연합 현대 건축상을 받았습니다.', 'The white glass concert hall finished in 2014, glowing at night, winner of the 2015 EU Prize for Contemporary Architecture.', 'Filharmonia im. Mieczysława Karłowicza Szczecin', 20, 30, s='https://filharmonia.szczecin.pl/', n='바깥은 언제든 볼 수 있고, 안은 공연이나 투어로 들어갑니다.|The outside any time; inside with a concert or tour.'),
          H('성 야고보 대성당', 'St James’ Cathedral', '12세기에 세우기 시작한 고딕 대성당으로, 폴란드에서 두 번째로 높은 성당입니다.', 'A Gothic cathedral begun in the 12th century, the second-tallest church in Poland.', 'Bazylika archikatedralna św. Jakuba Szczecin', 30, 45, n='성당은 무료이고, 탑 전망대는 유료입니다.|Church free; the tower viewpoint is ticketed.'),
      ],
      hubs=hubs([AP('SZZ', 'Szczecin-Goleniów', '슈체친 공항')], "['Szczecin Główny', '슈체친 중앙역']", bus="['Dworzec Autobusowy Szczecin', '슈체친 버스터미널']"),
      itinerary={'days': [['', 1, 4, 2, 3]]},
      season='늦봄부터 초가을이 강변을 걷기 좋습니다.|Late spring to early autumn for the riverside.',
      stay=[('시내 중심', 'City centre', 'Centrum Szczecin', FIRST, '성과 테라스, 필하모니가 걸어서 가깝습니다.|Castle, terrace and philharmonic on foot.'),
            ('중앙역 주변', 'Near the main station', 'Szczecin Główny', '기차 여행|For rail travel', '강변 구시가까지 걸어서 갑니다.|The riverside old town is walkable.')],
      routes=[R('poznan', 'szczecin', 'train', 119)],
      apps=BIG,
      transit=dict(modes=CITYM, ko='트램과 버스가 중심이고, 구시가는 걸어서 다닙니다.', en='Trams and buses; the old town on foot.')),
    C(id='olsztyn', after='szczecin', ko='올슈틴', en='Olsztyn', native='Olsztyn', lat=53.7778, lng=20.4792,
      blurb=['바르미아·마주리주의 주도로, 마주리 호수 지방의 관문입니다. 코페르니쿠스가 머문 참사회 성과 고딕 구시가가 있습니다.',
             'Capital of Warmia-Masuria and gateway to the Masurian lakes, with the chapter castle where Copernicus lived and a Gothic old town.'],
      highlights=[
          H('바르미아 참사회 성', 'Castle of the Warmian Chapter', '1346~1353년에 지은 벽돌 고딕 성으로, 코페르니쿠스가 1516~1521년 관리자로 머물며 벽에 천문 표를 남겼습니다. 지금은 박물관입니다.', 'A Brick Gothic castle built in 1346–1353, where Copernicus lived as administrator in 1516–1521 and left an astronomical table on the wall; now a museum.', 'Zamek Kapituły Warmińskiej Olsztyn', 60, 90, n=TIXS),
          H('높은 문과 구시가', 'High Gate & Old Town', '구시가로 들어가는 중세 성문과 광장으로, 광장 가운데에 옛 시청이 있습니다.', 'The medieval gate into the old town and its market square with the old town hall in the middle.', 'Wysoka Brama Olsztyn', 30, 45, b='no', n=FREE),
          H('성 야고보 공동 대성당', 'St James’ Co-Cathedral', '구시가의 고딕 벽돌 성당으로, 그물 모양의 둥근 천장이 아름답습니다.', 'The old town’s Gothic brick church, with a fine net vault.', 'Bazylika konkatedralna św. Jakuba Olsztyn', 20, 30, b='no', n=MASS),
          H('올슈틴 천문관', 'Olsztyn Planetarium', '코페르니쿠스의 도시답게 문을 연 천문관으로, 근처에 천문대도 있습니다.', 'A planetarium fitting for Copernicus’s town, with an observatory nearby.', 'Olsztyńskie Planetarium i Obserwatorium Astronomiczne', 45, 60, n=TIXS),
      ],
      hubs=hubs([AP('SZY', 'Olsztyn-Mazury', '올슈틴-마주리 공항', '운항편 적음|few flights'), WAW('바르샤바|Warsaw')], "['Olsztyn Główny', '올슈틴 중앙역']", bus="['Dworzec Autobusowy Olsztyn', '올슈틴 버스터미널']"),
      itinerary={'days': [['', 2, 1, 3, 4]]},
      season='여름이 마주리 호수 여행 철입니다.|Summer is the Masurian lake season.',
      stay=[('구시가', 'Old Town', 'Stare Miasto Olsztyn', FIRST, '성과 광장이 걸어서 가깝습니다.|Castle and square on foot.'),
            ('중앙역 주변', 'Near the main station', 'Olsztyn Główny', '기차 여행|For rail travel', '구시가까지 트램이나 걸어서 갑니다.|Tram or walk to the old town.')],
      routes=[R('warsaw', 'olsztyn', 'train', 140, "fa: '바르샤바 중앙역|Warszawa Centralna'"), R('gdansk', 'olsztyn', 'train', 126, "n: '갈아타는 편도 있음|some services need a change'")],
      apps=PKP,
      transit=dict(modes=['tram', 'bus', 'walk', 'taxi'], ko='트램과 버스가 있고, 구시가는 걸어서 다닙니다.', en='Trams and buses; the old town on foot.')),
    C(id='katowice', after='krakow', ko='카토비체', en='Katowice', native='Katowice', lat=50.2625, lng=19.0217,
      blurb=['실롱스크주의 주도이자 옛 탄광 도시로, 탄광 자리에 들어선 문화 지구와 붉은 벽돌 광부 마을 니키쇼비에츠가 볼거리입니다. 크라쿠프에서 기차로 1시간쯤입니다.',
             'Capital of Silesia and a former coal city, with a culture zone on an old mine site and the red-brick miners’ estate of Nikiszowiec; about an hour from Kraków by train.'],
      highlights=[
          H('실롱스크 박물관', 'Silesian Museum', '옛 카토비체 탄광 자리에 들어선 박물관으로, 전시실 대부분이 땅 아래 유리 상자 건물에 있고 탄광 탑에 오를 수 있습니다.', 'A museum on the site of the former Katowice coal mine, its galleries mostly underground beneath glass boxes, with a climbable mine tower.', 'Muzeum Śląskie Katowice', 90, 150, s='https://muzeumslaskie.pl/', n=TIXS),
          H('니키쇼비에츠', 'Nikiszowiec', '1908~1918년 탄광 회사가 지은 붉은 벽돌 광부 주택 단지로, 폴란드 국가 역사 기념물입니다.', 'A red-brick miners’ estate built by the mining company in 1908–1918, a Polish national Historic Monument.', 'Nikiszowiec Katowice', 60, 90, b='no', n=FREE),
          H('스포데크', 'Spodek', '1971년에 문을 연 비행접시 모양의 다목적 경기장으로, 카토비체의 상징입니다.', 'The flying-saucer-shaped arena opened in 1971, the symbol of Katowice.', 'Spodek Katowice', 10, 20, b='no', n='바깥은 언제든 볼 수 있고, 안은 행사 때만 들어갑니다.|The outside any time; inside only for events.'),
          H('폴란드 국립 라디오 교향악단 콘서트홀', 'NOSPR Concert Hall', '2014년에 완공한 국립 라디오 교향악단의 콘서트홀로, 붉은 벽돌 외관과 음향으로 이름났습니다.', 'The Polish National Radio Symphony Orchestra’s hall, completed in 2014, known for its red-brick exterior and acoustics.', 'NOSPR Katowice', 15, 30, s='https://nospr.org.pl/', n='안은 공연 관람으로 들어갑니다.|Inside with a concert ticket.'),
      ],
      hubs=hubs([AP('KTW', 'Katowice', '카토비체 공항'), KRK('크라쿠프|Kraków')], "['Katowice', '카토비체역']", bus="['Dworzec Autobusowy Katowice Sądowa', '카토비체 버스터미널']"),
      itinerary={'days': [['', 1, 3, 4, 2]]},
      season='사계절 다닐 수 있는 실내 위주 도시입니다.|Mostly indoor sights, good in any season.',
      stay=[('시내 중심', 'City centre', 'Śródmieście Katowice', FIRST, '역과 문화 지구가 걸어서 가깝습니다.|Station and culture zone on foot.'),
            ('크라쿠프에서 당일치기', 'Day trip from Kraków', 'Kraków', '당일치기|As a day trip', '기차로 약 1시간입니다.|About an hour by train.')],
      routes=[R('krakow', 'katowice', 'train', 60)],
      apps=BIG,
      transit=dict(modes=CITYM, ko='트램과 버스가 중심이고, 니키쇼비에츠는 시내에서 버스로 갑니다.', en='Trams and buses; Nikiszowiec is a bus ride from the centre.')),
    C(id='tarnow', after='katowice', ko='타르누프', en='Tarnów', native='Tarnów', lat=50.0125, lng=20.9886,
      blurb=['크라쿠프 동쪽의 르네상스 구시가 도시로, 광장 가운데 시청과 고딕 대성당이 볼거리입니다. 크라쿠프에서 기차로 1시간이 채 안 걸립니다.',
             'A Renaissance old town east of Kraków, with its town hall in the middle of the square and a Gothic cathedral; under an hour from Kraków by train.'],
      highlights=[
          H('시장 광장과 시청', 'Market Square & Town Hall', '아케이드 집들이 둘러싼 광장 가운데에 선 르네상스 시청으로, 1931년부터 박물관입니다.', 'The Renaissance town hall in the middle of an arcaded square, a museum since 1931.', 'Ratusz w Tarnowie', 45, 60, n='광장은 무료이고, 시청 박물관은 유료입니다.|Square free; the town hall museum is ticketed.'),
          H('타르누프 대성당', 'Tarnów Cathedral', '구시가의 고딕 대성당으로, 이 도시를 다스린 타르노프스키 가문의 르네상스 묘비가 있습니다.', 'The old town’s Gothic cathedral, with the Renaissance tombs of the Tarnowski family who ruled the town.', 'Bazylika katedralna Tarnów', 20, 30, b='no', n=MASS),
          H('옛 회당의 비마', 'Bimah of the Old Synagogue', '제2차 세계 대전 때 불탄 옛 유대교 회당에서 홀로 남은 낭독대로, 유대인 공동체를 기억하는 곳입니다.', 'The reading platform that alone survives of the old synagogue burnt in the Second World War, a memorial to the Jewish community.', 'Bima Tarnów', 10, 20, b='no', n=FREE),
          H('민속 박물관', 'Ethnographic Museum', '롬인(집시)의 역사와 문화를 다루는 상설 전시로 이름난 민속 박물관입니다.', 'An ethnographic museum known for its permanent exhibition on Roma history and culture.', 'Muzeum Etnograficzne Tarnów', 45, 60, n=TIXS),
      ],
      hubs=hubs([KRK('크라쿠프|Kraków')], "['Tarnów', '타르누프역']", bus="['Dworzec Autobusowy Tarnów', '타르누프 버스터미널']"),
      itinerary={'days': [['', 1, 2, 3, 4]]},
      season='봄부터 가을까지 걷기 좋습니다.|Spring to autumn for walking.',
      stay=[('구시가', 'Old Town', 'Stare Miasto Tarnów', FIRST, '광장과 대성당이 걸어서 가깝습니다.|Square and cathedral on foot.'),
            ('크라쿠프에서 당일치기', 'Day trip from Kraków', 'Kraków', '당일치기|As a day trip', '기차로 약 50분입니다.|About 50 min by train.')],
      routes=[R('krakow', 'tarnow', 'train', 50)],
      transit=dict(modes=TOWN, ko='역에서 구시가까지 걸어서 다닙니다.', en='Walk from the station to the old town.')),
    C(id='rzeszow', after='tarnow', ko='제슈프', en='Rzeszów', native='Rzeszów', lat=50.0333, lng=22.0,
      blurb=['포드카르파치에주의 주도로, 폴란드 남동부의 관문입니다. 광장 밑 지하 저장고 길과 근처 원추트 성이 볼거리입니다.',
             'Capital of Subcarpathia and gateway to south-east Poland, with cellar tunnels under the square and Łańcut Castle nearby.'],
      highlights=[
          H('시장 광장과 시청', 'Market Square & Town Hall', '구시가 광장과 그 가운데의 시청입니다.', 'The old-town square and the town hall in its middle.', 'Rynek Rzeszów', 30, 45, b='no', n=FREE),
          H('지하 관광 루트', 'Underground Tourist Route', '광장 밑 옛 상인들의 지하 저장고를 이어 만든 관람 길입니다.', 'A route through the merchants’ old cellars beneath the market square.', 'Podziemna Trasa Turystyczna Rzeszów', 45, 60, n='유료이며 가이드와 함께 들어갑니다.|Ticketed, guided visits.'),
          H('루보미르스키 성', 'Lubomirski Castle', '루보미르스키 가문의 성으로, 지금은 법원 건물이라 바깥만 봅니다.', 'The Lubomirski family’s castle, now a courthouse, seen from outside.', 'Zamek Lubomirskich Rzeszów', 10, 20, b='no', n=FREE),
          H('원추트 성', 'Łańcut Castle', '루보미르스키·포토츠키 가문이 살던 궁전 같은 성으로, 마차 박물관과 넓은 공원이 있습니다.', 'A palatial castle of the Lubomirski and Potocki families, with a carriage museum and large park.', 'Zamek w Łańcucie', 120, 180, group=NEAR, s='https://www.zamek-lancut.pl/', n=TIXS),
      ],
      hubs=hubs([RZE(), KRK('크라쿠프|Kraków')], "['Rzeszów Główny', '제슈프 중앙역']", bus="['Dworzec Autobusowy Rzeszów', '제슈프 버스터미널']"),
      itinerary={'days': [['', 1, 2, 3]], 'trips': [['원추트 성|Łańcut Castle', 4]]},
      season='봄부터 가을까지 걷기 좋고, 원추트 성 공원도 이때가 좋습니다.|Spring to autumn, also best for Łańcut’s park.',
      stay=[('구시가', 'Old Town', 'Rynek Rzeszów', FIRST, '광장과 식당이 걸어서 가깝습니다.|Square and restaurants on foot.'),
            ('중앙역 주변', 'Near the main station', 'Rzeszów Główny', '기차 여행|For rail travel', '광장까지 걸어서 갑니다.|The square is walkable.')],
      routes=[R('krakow', 'rzeszow', 'train', 90)],
      transit=dict(modes=['bus', 'walk', 'taxi'], ko='시내는 걸어서 다니고, 원추트는 기차나 버스로 갑니다.', en='Walk the centre; Łańcut by train or bus.')),
    C(id='przemysl', after='rzeszow', ko='프셰미실', en='Przemyśl', native='Przemyśl', lat=49.7833, lng=22.7667,
      blurb=['산강 언덕 위의 오래된 도시로, 비탈진 광장과 성당 종탑이 어우러집니다. 19세기 요새 도시였고, 우크라이나 국경과 가깝습니다.',
             'An old town on the slopes above the San, with a sloping square and church towers; a 19th-century fortress city close to the Ukrainian border.'],
      highlights=[
          H('시장 광장', 'Market Square', '언덕을 따라 비스듬히 기운 구시가 광장입니다.', 'The old-town square tilting down the hillside.', 'Rynek Przemyśl', 30, 45, b='no', n=FREE),
          H('프셰미실 대성당', 'Przemyśl Cathedral', '광장 아래쪽 언덕의 로마 가톨릭 대성당으로, 높은 바로크 종탑이 있습니다.', 'The Roman Catholic cathedral on the slope below the square, with a tall Baroque bell tower.', 'Archikatedra Przemyśl', 20, 30, b='no', n=MASS),
          H('카지미에시 성', 'Casimir Castle', '구시가 위 언덕의 성으로, 14세기 카지미에시 대왕 때 짓기 시작했습니다. 성 주변 공원에서 도시가 내려다보입니다.', 'The castle on the hill above town, begun under King Casimir the Great in the 14th century, with views from the park around it.', 'Zamek Kazimierzowski Przemyśl', 30, 45, b='no', n='공원은 무료입니다.|The park is free.'),
          H('종과 파이프 박물관', 'Museum of Bells and Pipes', '구시가의 시계탑 안에 있는 박물관으로, 이 도시의 종 주조와 담배 파이프 공예를 보여 줍니다. 꼭대기에서 전망을 봅니다.', 'In the old-town Clock Tower, on the town’s bell-founding and pipe-making crafts, with a view from the top.', 'Muzeum Dzwonów i Fajek Przemyśl', 30, 45, n=TIXS),
      ],
      hubs=hubs([RZE('제슈프|Rzeszów')], "['Przemyśl Główny', '프셰미실 중앙역', '우크라이나행 열차|trains to Ukraine']"),
      itinerary={'days': [['', 1, 4, 2, 3]]},
      season='봄부터 가을까지 걷기 좋습니다.|Spring to autumn for walking.',
      stay=[('구시가', 'Old Town', 'Rynek Przemyśl', FIRST, '광장과 성, 박물관이 걸어서 가깝습니다.|Square, castle and museum on foot.'),
            ('제슈프에서 당일치기', 'Day trip from Rzeszów', 'Rzeszów', '당일치기|As a day trip', '기차로 약 1시간입니다.|About an hour by train.')],
      routes=[R('rzeszow', 'przemysl', 'train', 60)],
      transit=dict(modes=TOWN, ko='구시가는 걸어서 다닙니다. 언덕길이 많습니다.', en='Walk the old town; expect hills.')),
    C(id='walbrzych', after='wroclaw', ko='바우브지흐', en='Wałbrzych', native='Wałbrzych', lat=50.7667, lng=16.2833,
      blurb=['수데티 산지의 옛 탄광 도시로, 폴란드에서 세 번째로 큰 성인 크시옹성이 있습니다. 브로츠와프에서 기차로 1시간쯤입니다.',
             'A former mining town in the Sudetes, home of Książ, the third-largest castle in Poland; about an hour from Wrocław by train.'],
      highlights=[
          H('크시옹성', 'Książ Castle', '숲으로 둘러싸인 바위 언덕 위의 큰 성으로, 호흐베르크 가문이 살았습니다. 제2차 세계 대전 때 성 아래에 터널을 팠습니다.', 'A huge castle on a wooded rocky spur, home of the Hochberg family; tunnels were dug beneath it in the Second World War.', 'Zamek Książ', 120, 180, s='https://www.ksiaz.walbrzych.pl/', n=TIXS),
          H('루비에후프 야자 온실', 'Lubiechów Palm House', '호흐베르크 가문이 20세기 초에 지은 큰 온실로, 열대 식물이 자랍니다.', 'A large glasshouse built by the Hochberg family in the early 20th century, full of tropical plants.', 'Palmiarnia Lubiechów', 45, 60, n=TIX),
          H('옛 탄광 과학·예술 센터', 'Old Mine Science and Art Centre', '문 닫은 탄광을 고쳐 만든 센터로, 광부가 일하던 시설과 탑을 둘러봅니다.', 'A closed coal mine turned into a centre where you tour the miners’ buildings and towers.', 'Stara Kopalnia Wałbrzych', 90, 120, s='https://starakopalnia.pl/', n=TIXS),
          H('오수프카 지하 도시', 'Osówka underground complex', '제2차 세계 대전 때 나치 독일이 ‘리제 계획’으로 산속에 판 터널로, 가이드와 함께 들어갑니다.', 'Tunnels dug into the mountain by Nazi Germany in the Second World War as part of Project Riese, visited with a guide.', 'Osówka Głuszyca', 60, 120, group=NEAR, n='유료이며 가이드 투어로만 들어갑니다. 차가 편합니다.|Ticketed, guided only; a car helps.'),
      ],
      hubs=hubs([WRO('브로츠와프|Wrocław')], "['Wałbrzych Miasto', '바우브지흐 미아스토역'], ['Wałbrzych Szczawienko', '바우브지흐 슈차비엔코역', '크시옹성에 가까움|nearest Książ']"),
      itinerary={'days': [['', 1, 2, 3]], 'trips': [['오수프카 지하 도시|Osówka', 4]]},
      season='봄부터 가을까지 성 정원이 좋습니다.|Spring to autumn for the castle gardens.',
      stay=[('브로츠와프에서 당일치기', 'Day trip from Wrocław', 'Wrocław', '당일치기|As a day trip', '기차로 약 1시간입니다.|About an hour by train.'),
            ('크시옹성 근처', 'Near Książ', 'Zamek Książ', '성에서 묵기|Stay by the castle', '성 안과 주변에 숙소가 있습니다.|Hotels in and around the castle.')],
      routes=[R('wroclaw', 'walbrzych', 'train', 60)],
      transit=dict(modes=['bus', 'train', 'taxi', 'walk'], ko='크시옹성은 시내버스나 택시로 가고, 오수프카는 차가 편합니다.', en='City bus or taxi to Książ; a car helps for Osówka.')),
    C(id='jelenia-gora', after='walbrzych', ko='옐레니아구라', en='Jelenia Góra', native='Jelenia Góra', lat=50.9033, lng=15.7344,
      blurb=['카르코노셰산맥 아래 분지의 도시로, 아케이드 광장과 온천 지구 치에플리체, 성과 궁전이 모인 계곡의 관문입니다.',
             'A town in the basin below the Karkonosze, with an arcaded square, the spa quarter of Cieplice, and a valley full of castles and palaces.'],
      highlights=[
          H('시청 광장', 'Town Hall Square', '아케이드가 달린 바로크 집들이 둘러싼 구시가 광장입니다.', 'The old-town square ringed by arcaded Baroque houses.', 'Plac Ratuszowy Jelenia Góra', 30, 45, b='no', n=FREE),
          H('치에플리체 온천', 'Cieplice spa', '온천이 솟는 오래된 온천 지구로, 공원과 온천 시설이 있습니다.', 'An old spa quarter with hot springs, parks and baths.', 'Cieplice Śląskie-Zdrój', 90, 180, n='공원은 무료이고, 온천 시설은 유료입니다.|Parks free; the baths are ticketed.'),
          H('호이니크 성', 'Chojnik Castle', '카르코노셰 국립공원 숲속 바위산 위에 남은 성터로, 걸어서 올라갑니다.', 'Castle ruins on a rocky hill in the Karkonosze National Park woods, reached on foot.', 'Zamek Chojnik', 120, 180, n='유료이며 걸어서 1시간쯤 오릅니다.|Ticketed; about an hour’s walk up.'),
          H('워므니차 궁전', 'Łomnica Palace', '궁전과 정원 계곡에 있는 바로크 궁전으로, 궁전과 농장 건물이 함께 남아 있습니다.', 'A Baroque palace in the Valley of Palaces and Gardens, with its estate buildings.', 'Pałac Łomnica', 60, 90, group=NEAR, n=TIXS),
      ],
      hubs=hubs([WRO('브로츠와프|Wrocław')], "['Jelenia Góra', '옐레니아구라역']", bus="['Dworzec Autobusowy Jelenia Góra', '옐레니아구라 버스터미널']"),
      itinerary={'days': [['', 1, 2, 3]], 'trips': [['궁전 계곡|Valley of Palaces', 4]]},
      season='여름엔 산행, 겨울엔 근처 스키장이 좋습니다.|Summer for hiking, winter for nearby skiing.',
      stay=[('구시가', 'Old Town', 'Plac Ratuszowy Jelenia Góra', FIRST, '광장과 식당이 걸어서 가깝습니다.|Square and restaurants on foot.'),
            ('치에플리체', 'Cieplice', 'Cieplice Śląskie-Zdrój', '온천과 휴식|Spa and rest', '온천 공원 옆이고 산이 더 가깝습니다.|By the spa park and closer to the hills.')],
      routes=[R('wroclaw', 'jelenia-gora', 'train', 120)],
      transit=dict(modes=['bus', 'walk', 'taxi'], ko='시내버스로 치에플리체와 호이니크 아래까지 갑니다.', en='City buses run to Cieplice and the foot of Chojnik.')),
    C(id='karpacz', after='jelenia-gora', ko='카르파치', en='Karpacz', native='Karpacz', lat=50.7783, lng=15.7572,
      blurb=['카르코노셰산맥 아래의 산악 휴양 마을로, 노르웨이에서 옮겨 온 목조 교회와 산맥 최고봉 스녜슈카 등산로가 있습니다.',
             'A mountain resort below the Karkonosze, with a wooden church moved from Norway and the trails up Śnieżka, the range’s highest peak.'],
      highlights=[
          H('방 목조 교회', 'Vang Stave Church', '노르웨이 방에 있던 중세 목조 교회를 19세기에 옮겨 와 다시 세운 교회입니다.', 'A medieval stave church from Vang in Norway, moved here and re-erected in the 19th century.', 'Świątynia Wang Karpacz', 30, 45, s='https://wang.com.pl/', n=TIX),
          H('스녜슈카', 'Śnieżka', '해발 1,603m의 카르코노셰 최고봉으로, 체코 국경 위 꼭대기에 원반 모양 기상 관측소가 있습니다.', 'At 1,603 m the highest peak of the Karkonosze, on the Czech border, with a disc-shaped weather station on top.', 'Śnieżka', 300, 420, b='no', n='국립공원 입장료가 있습니다. 날씨를 확인하고 오르세요.|National park fee applies; check the weather before climbing.'),
          H('코파 체어리프트', 'Kopa chairlift', '마을에서 코파 고개까지 오르는 체어리프트로, 스녜슈카 등산을 줄여 줍니다.', 'The chairlift from the village up to Kopa, shortening the climb to Śnieżka.', 'Wyciąg Kopa Karpacz', 30, 60, n='유료이며 바람이 세면 쉽니다.|Ticketed; closes in strong wind.'),
          H('말리 스타프 호수', 'Mały Staw', '빙하가 만든 산속 호수로, 호숫가에 오래된 산장 사모트니아가 있습니다.', 'A glacial mountain lake with the old Samotnia hut on its shore.', 'Mały Staw Karkonosze', 180, 240, b='no', n='국립공원 입장료가 있습니다.|National park fee applies.'),
      ],
      hubs=hubs([WRO('브로츠와프|Wrocław')], bus="['Karpacz', '카르파치 버스 정류장', '옐레니아구라행|buses to Jelenia Góra']"),
      itinerary={'days': [['', 1, 3, 2]], 'trips': [['말리 스타프|Mały Staw', 4]]},
      season='여름·초가을이 산행에 좋고, 겨울엔 스키 마을이 됩니다.|Summer and early autumn for hiking; a ski village in winter.',
      stay=[('마을 중심', 'Village centre', 'Karpacz', '마을에서 묵기|Stay in the village', '등산로와 리프트가 가깝습니다.|Close to trails and the lift.'),
            ('옐레니아구라에서 다녀오기', 'Base in Jelenia Góra', 'Jelenia Góra', '거점에서 다녀오기|Day trip from a base', '버스로 약 25분입니다.|About 25 min by bus.')],
      routes=[R('jelenia-gora', 'karpacz', 'bus', 23)],
      apps='',
      transit=dict(modes=['walk', 'bus', 'taxi'], ko='마을과 등산로는 걸어서 다닙니다.', en='Walk the village and trails.')),
    C(id='gniezno', after='poznan', ko='그니에즈노', en='Gniezno', native='Gniezno', lat=52.5358, lng=17.5958,
      blurb=['폴란드의 첫 수도로 꼽히는 도시로, 첫 왕들이 대관식을 올린 대성당과 청동 문이 있습니다. 포즈난에서 기차로 30분쯤입니다.',
             'Counted as Poland’s first capital, with the cathedral where the first kings were crowned and its bronze doors; about 30 minutes from Poznań by train.'],
      highlights=[
          H('그니에즈노 대성당', 'Gniezno Cathedral', '레흐 언덕 위의 고딕 대성당으로, 성 아달베르트의 삶을 새긴 12세기 청동 ‘그니에즈노 문’이 있습니다.', 'The Gothic cathedral on Lech Hill, with the 12th-century bronze Gniezno Doors showing the life of St Adalbert.', 'Katedra Gnieźnieńska', 45, 60, n='성당은 무료이고, 문·탑·지하는 유료 관람입니다.|Church free; the doors, tower and crypts are ticketed.'),
          H('폴란드 건국 박물관', 'Museum of the Origins of the Polish State', '옐로네크 호숫가의 박물관으로, 폴란드 첫 왕조와 나라의 시작을 보여 줍니다.', 'A museum by Lake Jelonek on the first Polish dynasty and the beginnings of the state.', 'Muzeum Początków Państwa Polskiego', 60, 90, n=TIXS),
          H('시장 광장', 'Market Square', '대성당 아래 구시가 광장입니다.', 'The old-town square below the cathedral.', 'Rynek Gniezno', 20, 30, b='no', n=FREE),
          H('비스쿠핀 고고학 박물관', 'Biskupin Archaeological Museum', '기원전 철기 시대 요새 마을을 발굴하고 다시 지은 야외 박물관입니다.', 'An open-air museum where an Iron Age fortified settlement was excavated and rebuilt.', 'Muzeum Archeologiczne w Biskupinie', 120, 180, group=NEAR, s='https://www.biskupin.pl/', n='유료입니다. 차가 편합니다.|Ticketed; a car helps.'),
      ],
      hubs=hubs([AP('POZ', 'Poznań–Ławica', '포즈난 공항', '포즈난|Poznań')], "['Gniezno', '그니에즈노역']"),
      itinerary={'days': [['', 1, 3, 2]], 'trips': [['비스쿠핀|Biskupin', 4]]},
      season='봄부터 가을까지 좋고, 비스쿠핀은 9월 고고학 축제로 붐빕니다.|Spring to autumn; Biskupin is busy for its September archaeological festival.',
      stay=[('포즈난에서 당일치기', 'Day trip from Poznań', 'Poznań', '당일치기|As a day trip', '기차로 약 30분입니다.|About 30 min by train.'),
            ('구시가', 'Old Town', 'Rynek Gniezno', '조용한 저녁|Quiet evenings', '대성당과 광장이 걸어서 가깝습니다.|Cathedral and square on foot.')],
      routes=[R('poznan', 'gniezno', 'train', 30)],
      transit=dict(modes=TOWN, ko='역에서 대성당까지 걸어서 다닙니다.', en='Walk from the station to the cathedral.')),
    C(id='zamosc', after='lublin', ko='자모시치', en='Zamość', native='Zamość', lat=50.7167, lng=23.2528,
      blurb=['16세기 말 귀족 얀 자모이스키가 이탈리아식 이상 도시로 세운 도시로, 르네상스 구시가가 유네스코 세계유산입니다.',
             'Founded in the late 16th century by Jan Zamoyski as an Italian-style ideal city; its Renaissance old town is a UNESCO World Heritage Site.'],
      highlights=[
          H('대광장과 시청', 'Great Market Square & Town Hall', '아케이드 집들이 둘러싼 넓은 광장으로, 부채꼴 계단이 있는 시청이 서 있습니다.', 'The great square of arcaded houses, with the town hall and its fan-shaped stairs.', 'Rynek Wielki Zamość', 45, 60, b='no', n=FREE),
          H('아르메니아 집들', 'Armenian houses', '광장 북쪽의 화려한 장식 집들로, 아르메니아 상인들이 살았습니다. 지금은 자모시치 박물관입니다.', 'The richly decorated houses on the north side of the square, where Armenian merchants lived; now the Zamość Museum.', 'Muzeum Zamojskie', 45, 60, n=TIXS),
          H('자모시치 대성당', 'Zamość Cathedral', '도시를 세울 때 함께 지은 르네상스 성당으로, 자모이스키 가문의 묘소가 있습니다.', 'The Renaissance church built with the town, with the Zamoyski family crypt.', 'Katedra Zamojska', 20, 30, b='no', n=MASS),
          H('요새 성벽', 'Fortress walls', '도시를 둘러싼 옛 요새로, 복원된 능보와 성문을 따라 걷습니다.', 'The old fortifications around the town, with a restored bastion and gates to walk past.', 'Bastion VII Zamość', 30, 60, n='성벽 길은 무료이고, 능보 안 관람은 유료입니다.|The walls are free; the bastion interior is ticketed.'),
      ],
      hubs=hubs([LUZ('루블린|Lublin')], "['Zamość', '자모시치역']", bus="['Dworzec Autobusowy Zamość', '자모시치 버스터미널']"),
      itinerary={'days': [['', 1, 2, 3, 4]]},
      season='봄부터 가을까지 광장 카페가 좋습니다.|Spring to autumn for café life on the square.',
      stay=[('구시가', 'Old Town', 'Stare Miasto Zamość', FIRST, '광장과 성벽이 걸어서 가깝습니다.|Square and walls on foot.'),
            ('루블린에서 당일치기', 'Day trip from Lublin', 'Lublin', '당일치기|As a day trip', '기차나 버스로 약 2시간입니다.|About 2 hours by train or bus.')],
      routes=[R('lublin', 'zamosc', 'train', 115)],
      transit=dict(modes=TOWN, ko='구시가는 걸어서 다닙니다.', en='Walk the old town.')),
    C(id='kazimierz-dolny', after='zamosc', ko='카지미에시돌니', en='Kazimierz Dolny', native='Kazimierz Dolny', lat=51.3222, lng=21.9475,
      blurb=['비스와강 변의 작은 르네상스 마을로, 화가와 예술가가 즐겨 찾습니다. 루블린에서 푸와비를 거쳐 1시간 30분쯤입니다.',
             'A small Renaissance town on the Vistula loved by painters and artists, about 1 hr 30 from Lublin via Puławy.'],
      highlights=[
          H('시장 광장과 프시비와 형제의 집', 'Market Square & Przybyła houses', '나무 우물이 선 광장으로, 성인 조각으로 꾸민 르네상스 외관의 프시비와 형제의 집이 유명합니다.', 'The square with its wooden well, famous for the Przybyła brothers’ houses with Renaissance façades carved with saints.', 'Rynek Kazimierz Dolny', 30, 45, b='no', n=FREE),
          H('성터와 탑', 'Castle ruins & tower', '마을 위 언덕의 성터와 망루로, 비스와강이 내려다보입니다.', 'Castle ruins and a watchtower on the hill above the village, looking over the Vistula.', 'Zamek Kazimierz Dolny', 45, 60, n=TIX),
          H('세 십자가 언덕', 'Three Crosses Hill', '마을 뒤 언덕의 전망 지점으로, 지붕과 강이 한눈에 보입니다.', 'A viewpoint on the hill behind town, over the rooftops and river.', 'Góra Trzech Krzyży Kazimierz Dolny', 30, 45, n=TIX),
          H('코제니오비 도우 협곡', 'Korzeniowy Dół ravine', '나무뿌리가 벽처럼 드러난 황토 협곡 길입니다.', 'A loess gully where tree roots form the walls.', 'Korzeniowy Dół Kazimierz Dolny', 45, 60, b='no', n=FREE),
      ],
      hubs=hubs([LUZ('루블린|Lublin')], bus="['Kazimierz Dolny', '카지미에시돌니 버스 정류장', '푸와비·루블린행|buses to Puławy and Lublin']"),
      itinerary={'days': [['', 1, 2, 3, 4]]},
      season='봄부터 가을까지 좋고, 6월엔 민속 음악 축제가 열립니다.|Spring to autumn; a folk music festival is held in June.',
      stay=[('마을에서 묵기', 'In the town', 'Kazimierz Dolny', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
            ('루블린에서 다녀오기', 'Base in Lublin', 'Lublin', '거점에서 다녀오기|Day trip from a base', '푸와비를 거쳐 1시간 30분쯤입니다.|About 1 hr 30 via Puławy.')],
      routes=[R('lublin', 'kazimierz-dolny', 'train', 82, "n: '푸와비에서 버스 환승|change to a bus at Puławy'")],
      apps='',
      transit=dict(modes=['walk', 'bus'], ko='마을은 걸어서 다닙니다.', en='Walk the village.')),
    C(id='sandomierz', after='zakopane', ko='산도미에시', en='Sandomierz', native='Sandomierz', lat=50.6833, lng=21.75,
      blurb=['비스와강 언덕 위의 중세 도시로, 언덕을 따라 기운 광장과 지하 저장고 길, 고딕 대성당이 있습니다.',
             'A medieval town on a hill above the Vistula, with a sloping square, cellar tunnels and a Gothic cathedral.'],
      highlights=[
          H('시장 광장과 시청', 'Market Square & Town Hall', '언덕을 따라 기운 광장 가운데에 르네상스 장식의 시청이 서 있습니다.', 'A sloping square with the town hall and its Renaissance decoration in the middle.', 'Rynek Sandomierz', 30, 45, b='no', n=FREE),
          H('오파투프 문', 'Opatów Gate', '구시가에 남은 중세 성문으로, 꼭대기에서 마을과 강을 내려다봅니다.', 'The surviving medieval town gate, with a view over town and river from the top.', 'Brama Opatowska Sandomierz', 20, 30, n=TIX),
          H('지하 관광 루트', 'Underground Tourist Route', '광장 밑 옛 저장고를 이어 만든 관람 길입니다.', 'A route through the old cellars beneath the square.', 'Podziemna Trasa Turystyczna Sandomierz', 45, 60, n='유료이며 가이드와 함께 들어갑니다.|Ticketed, guided visits.'),
          H('산도미에시 대성당', 'Sandomierz Cathedral', '고딕 대성당으로, 안쪽에 15세기 비잔틴풍 벽화가 남아 있습니다.', 'A Gothic cathedral with 15th-century Byzantine-style wall paintings inside.', 'Bazylika katedralna Sandomierz', 30, 45, n=MASS),
      ],
      hubs=hubs([KRK('크라쿠프|Kraków'), RZE('제슈프|Rzeszów')], bus="['Dworzec Autobusowy Sandomierz', '산도미에시 버스터미널']"),
      itinerary={'days': [['', 1, 3, 2, 4]]},
      season='봄부터 가을까지 좋습니다.|Spring to autumn.',
      stay=[('구시가', 'Old Town', 'Rynek Sandomierz', FIRST, '광장과 대성당이 걸어서 가깝습니다.|Square and cathedral on foot.'),
            ('크라쿠프에서 다녀오기', 'Base in Kraków', 'Kraków', '거점에서 다녀오기|Day trip from a base', '버스로 약 2시간 45분입니다.|About 2 hr 45 by bus.')],
      routes=[R('krakow', 'sandomierz', 'bus', 166)],
      transit=dict(modes=TOWN, ko='구시가는 걸어서 다닙니다.', en='Walk the old town.')),
    C(id='bialowieza', after='lublin', ko='비아워비에자', en='Białowieża', native='Białowieża', lat=52.7, lng=23.8667,
      blurb=['벨라루스 국경의 원시림 마을로, 유럽 들소가 사는 비아워비에자 숲이 유네스코 세계유산입니다.',
             'A village in the primeval forest on the Belarusian border; the Białowieża Forest, home of the European bison, is a UNESCO World Heritage Site.'],
      highlights=[
          H('엄정 보호 구역', 'Strict Reserve', '국립공원의 가장 오래된 원시림 구역으로, 공인 가이드와 함께만 들어갑니다.', 'The national park’s oldest primeval forest area, entered only with a licensed guide.', 'Obszar Ochrony Ścisłej Białowieża', 180, 240, s='https://bpn.com.pl/', n='유료이며 공인 가이드가 꼭 필요합니다.|Ticketed; a licensed guide is required.'),
          H('유럽 들소 전시 보호 구역', 'European Bison Show Reserve', '유럽 들소와 숲의 동물을 넓은 울타리 안에서 보는 곳입니다.', 'Large enclosures where you see European bison and other forest animals.', 'Rezerwat Pokazowy Żubrów', 60, 90, n=TIX),
          H('궁전 공원', 'Palace Park', '옛 러시아 황제 사냥 궁전 자리의 공원으로, 산책길이 있습니다.', 'A park on the site of the Russian tsars’ hunting palace, with walking paths.', 'Park Pałacowy Białowieża', 45, 60, b='no', n=FREE),
          H('자연·숲 박물관', 'Nature and Forest Museum', '국립공원 교육 센터의 박물관으로, 숲의 생태를 보여 줍니다.', 'The national park centre’s museum on the forest’s ecology.', 'Ośrodek Edukacyjno-Muzealny BPN', 60, 90, s='https://bpn.com.pl/', n=TIXS),
      ],
      hubs=hubs([WAW('바르샤바|Warsaw')], bus="['Białowieża', '비아워비에자 버스 정류장', '하이누프카행|buses to Hajnówka']"),
      itinerary={'days': [['', 3, 4, 2], ['', 1]]},
      season='늦봄부터 가을까지 숲길이 좋고, 겨울엔 눈 속 들소를 보기도 합니다.|Late spring to autumn for the forest; bison can be seen in the snow in winter.',
      stay=[('마을에서 묵기', 'In the village', 'Białowieża', '마을에서 묵기|Stay in the village', '아침 일찍 숲에 들어가기 좋습니다.|Good for an early start in the forest.')],
      routes=[R('warsaw', 'bialowieza', 'train', 276, "fa: '바르샤바 중앙역|Warszawa Centralna'", "n: '버스 환승|change to a bus'")],
      apps='',
      transit=dict(modes=['walk', 'bike', 'bus'], ko='마을과 숲길은 걸어서나 자전거로 다닙니다.', en='Walk or cycle the village and forest paths.')),
]

T.json = __import__('json')
T.CITIES = CITIES
T.main()
