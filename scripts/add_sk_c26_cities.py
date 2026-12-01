#!/usr/bin/env python3
"""Slovakia 2nd pass, new cities (2026-11-30, user picked all 16): Trnava, Piešťany, Skalica (Trnava Region, new); Bojnice
(Trenčín); Komárno (Nitra); Žilina, Liptovský Mikuláš, Ružomberok, Oravský Podzámok, Martin (Žilina Region, new); Zvolen,
Kremnica (Banská Bystrica); Prešov, Kežmarok, Stará Ľubovňa (Prešov); Rožňava (Košice). Facts from Wikipedia en/sk.
Transit times from Google Maps transit (Monday 30 Nov 2026 listing). Run once."""
import re
src = open(__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)), 'add_pl_c26_cities.py')).read()
exec(src[src.index('import add_daytrip_places3'):src.index('GDN = lambda')])

R_AFTER = r"^  r\('kosice', 'bardejov', 'bus', 75, .*\),\n"
TL = "      ta('trainline'),\n"
BTS = lambda n=None: 'BTS()' if n is None else f"BTS('{n}')"
KSC = lambda n='코시체|Košice': AP('KSC', 'Košice', '코시체 공항', n)
TAT = lambda n='포프라트 · 노선 적음|Poprad · few routes': AP('TAT', 'Poprad-Tatry', '포프라트 공항', n)
KRK = lambda n='폴란드 크라쿠프|Kraków, Poland': f"KRK('{n}')"
TOWN = ['walk', 'bus', 'taxi']
BUSN = '버스를 갈아탑니다|with a change of bus'


def C(**k):
    d = dict(country='sk', hubs_file='hubs-central.ts', hubs_before='  nitra: {\n', itin_file='itinerary-north.ts',
             itin_before='  nitra: {', visit_file='visit-central.ts', visit_after=r"^  'nitra-h6': v\(.*\),\n",
             stay_before='  nitra: [', transit_before='  nitra: {', places=None, daytrips=[], apps=TL, group_title=None)
    d.update(k)
    return d


def R(a, b, mode, m, *opts):
    extra = f", {{ {', '.join(opts)} }}" if opts else ''
    return (RC, R_AFTER, f"  r('{a}', '{b}', '{mode}', {m}{extra}),\n")


def CEN(ko, en, q, nko, nen):
    return (ko, en, q, FIRST, f'{nko}|{nen}')


def BASE(ko, en, nko, nen):
    return (f'{ko}에서 다녀오기', f'Base in {en}', en, '거점에서 다녀오기|Day trip from a base', f'{nko}|{nen}')


CITIES = [
    C(id='trnava', after='bratislava', ko='트르나바', en='Trnava', native='Trnava', lat=48.3775, lng=17.5883,
      blurb=['성벽 안에 교회가 많아 ‘작은 로마’로 불린 트르나바주의 주도로, 중세 성벽이 길게 남아 있습니다. 브라티슬라바에서 기차로 30분쯤입니다.',
             'The capital of its region, called “Little Rome” for the many churches inside its walls, long stretches of which survive; about 30 minutes from Bratislava by train.'],
      highlights=[
          H('성 니콜라오 대성전', 'St Nicholas’ Basilica', '쌍탑이 도시를 내려다보는 대성전으로, 옛 대주교구의 주교좌였습니다.', 'The twin-towered basilica over the town, once a cathedral of the archbishopric.', 'Bazilika svätého Mikuláša Trnava', 30, 45, n=MASS),
          H('성 요한 세례자 대성당', 'St John the Baptist Cathedral', '1629년에 이탈리아 장인들이 짓기 시작해 1637년에 축성한 바로크 성당으로, 옛 트르나바 대학 단지에 속했습니다.', 'A Baroque church begun by Italian masters in 1629 and consecrated in 1637, built as part of the old Trnava University.', 'Katedrála svätého Jána Krstiteľa Trnava', 30, 45, n=MASS),
          H('삼위일체 광장과 시탑', 'Trinity Square & Town Tower', '구시가의 중심 광장으로, 옛 시탑과 삼위일체 기둥이 서 있습니다.', 'The main square of the old town, with the old town tower and the Trinity column.', 'Trojičné námestie Trnava', 30, 45, b='no', n='광장은 무료이고 탑은 유료입니다. 여는 때는 현지에서 확인하세요.|The square is free; the tower is ticketed—check opening locally.'),
          H('중세 성벽', 'Town Walls', '13~14세기 전환기부터 쌓은 긴 도시 성벽으로, 19세기에 일부가 헐렸지만 대부분 잘 남아 있습니다.', 'The long walls begun around the turn of the 14th century; part came down in the 19th century but most is well preserved.', 'Mestské hradby Trnava', 45, 60, b='no', n=FREE),
      ],
      hubs=hubs([BTS()], "['Trnava', '트르나바역']", "['Autobusová stanica Trnava', '트르나바 버스터미널']"),
      itinerary={'days': [['', 1, 2, 3, 4]]}, season='봄부터 가을까지 걷기 좋습니다.|Good for walking from spring to autumn.',
      stay=[CEN('구시가', 'Old town', 'Trojičné námestie, Trnava', '성벽 안 명소가 모두 걸어서 닿습니다.', 'All the sights inside the walls are on foot.'), BASE('브라티슬라바', 'Bratislava', '기차로 약 30분입니다.', 'About 30 min by train.')],
      routes=[R('bratislava', 'trnava', 'train', 31)], transit=dict(modes=TOWN, ko='구시가는 걸어서 다닙니다.', en='Walk the old town.')),
    C(id='piestany', after='trencin', ko='피에슈탸니', en='Piešťany', native='Piešťany', lat=48.58, lng=17.83,
      blurb=['바흐강의 섬에 온천 시설이 모인, 슬로바키아에서 가장 크고 이름난 온천 도시입니다. 유리 벽의 콜로나데 다리가 상징입니다.',
             'Slovakia’s biggest and best-known spa town, with its baths on an island in the Váh; the glass Colonnade Bridge is its emblem.'],
      highlights=[
          H('콜로나데 다리', 'Colonnade Bridge', '에밀 벨루시가 설계해 1930~1933년에 지은 기능주의 다리로, 지붕이 덮인 보행로에 가게가 늘어서 있습니다.', 'Emil Belluš’s functionalist bridge of 1930–33, with shops along its covered walkways.', 'Kolonádový most Piešťany', 20, 30, b='no', n=FREE),
          H('온천 섬', 'Spa Island', '온천 건물과 공원이 모인 바흐강의 섬으로, 1822~1862년에 지은 신고전주의 나폴레옹 온천 건물들이 있습니다.', 'The island in the Váh with the spa buildings and park, including the neoclassical Napoleon Spa of 1822–62.', 'Kúpeľný ostrov Piešťany', 60, 120, n='공원은 무료이고 온천 이용은 유료입니다.|The park is free; spa treatments are charged.'),
          H('온천 박물관', 'Balneological Museum', '1928년에 세운 박물관으로, 온천을 키운 빈터 가문의 이름을 땄고 온천과 지역의 역사를 보여 줍니다.', 'Founded in 1928 and named after Imrich Winter of the family that built up the spa, on the history of the baths and the area.', 'Balneologické múzeum Piešťany', 45, 60, n=TIXS),
          H('군사 역사 박물관', 'Military History Museum', '비행장 옆의 옛 공군 기지에 들어선 군사 박물관입니다.', 'A military museum in a former air base beside the airfield.', 'Vojenské historické múzeum Piešťany', 60, 90, n=TIXS),
      ],
      hubs=hubs([BTS()], "['Piešťany', '피에슈탸니역']", "['Autobusová stanica Piešťany', '피에슈탸니 버스터미널']"),
      itinerary={'days': [['', 1, 2, 3, 4]]}, season='온천은 사철, 산책은 봄부터 가을까지 좋습니다.|The spa all year; strolling from spring to autumn.',
      stay=[CEN('시내·온천 섬', 'Centre & Spa Island', 'Winterova, Piešťany', '보행자 거리와 다리, 온천이 가깝습니다.', 'The pedestrian street, bridge and baths are close.')],
      routes=[R('bratislava', 'piestany', 'train', 67), R('trencin', 'piestany', 'train', 27)], transit=dict(modes=TOWN, ko='시내와 온천 섬은 걸어서 다닙니다.', en='Walk the centre and Spa Island.')),
    C(id='skalica', after='trnava', ko='스칼리차', en='Skalica', native='Skalica', lat=48.84, lng=17.23,
      blurb=['체코 국경 옆의 와인 도시로, 바깥에 설탕과 견과를 묻혀 굽는 스칼리차 트르들로(굴뚝빵)의 고장입니다.',
             'A wine town by the Czech border, home of the Skalický trdelník, the spit-baked cake coated in sugar and nuts.'],
      highlights=[
          H('성 게오르기우스 로툰다', 'Rotunda of St George', '11세기쯤 지은 것으로 보이는 초기 로마네스크 원형 예배당으로, 도시에서 가장 오래된 건물이자 상징입니다.', 'A small early Romanesque round chapel, probably of the 11th century, the oldest building and emblem of the town.', 'Rotunda svätého Juraja Skalica', 20, 30, b='no', n='안은 대체로 정해진 때에만 엽니다.|The interior usually opens only at set times.'),
          H('자유 광장과 성 미하엘 성당', 'Námestie slobody & St Michael’s', '도시의 중심 광장으로, 15세기에 지은 성 미하엘 본당이 서 있습니다.', 'The main square, with the 15th-century parish church of St Michael.', 'Kostol svätého Michala Skalica', 30, 45, b='no', n=MASS),
          H('문화의 집', 'House of Culture', '건축가 두샨 유르코비치의 설계로 20세기 초에 지은 민속 아르누보풍 건물로, 자호리에 박물관이 들어 있습니다.', 'Dušan Jurkovič’s folk Art Nouveau building of the early 20th century, home to the Záhorie Museum.', 'Dom kultúry Skalica', 45, 60, n=TIXS),
          H('바탸 운하 스칼리차 항구', 'Baťa Canal harbour', '체코 쪽으로 이어지는 바탸 운하의 슬로바키아 쪽 항구로, 철이 되면 유람선과 자전거길을 즐깁니다.', 'The Slovak harbour of the Baťa Canal that runs on into Czechia, with boat trips in season and cycle paths.', 'Prístav Skalica Baťov kanál', 60, 120, n='배는 따뜻한 철에만 다닙니다.|Boats run in the warm months only.'),
      ],
      hubs=hubs([BTS(), 'VIE()'], "['Skalica na Slovensku', '스칼리차역']", "['Autobusová stanica Skalica', '스칼리차 버스터미널']"),
      itinerary={'days': [['', 2, 1, 3, 4]]}, season='포도 따는 초가을이 특히 좋습니다.|Early autumn, at grape harvest, is especially good.',
      stay=[CEN('구시가', 'Old town', 'Námestie slobody, Skalica', '광장과 로툰다가 걸어서 가깝습니다.', 'Square and rotunda on foot.')],
      routes=[R('bratislava', 'skalica', 'train', 143, "n: '버스로 환승|change to a bus'")], transit=dict(modes=TOWN + ['bike'], ko='구시가는 걸어서 다닙니다.', en='Walk the old town.')),
    C(id='bojnice', after='piestany', ko='보이니체', en='Bojnice', native='Bojnice', lat=48.78, lng=18.58,
      blurb=['동화 속에 나올 듯한 성 아래의 작은 온천 도시로, 슬로바키아에서 가장 큰 동물원이 있습니다.',
             'A small spa town below a fairy-tale castle, with the largest zoo in Slovakia.'],
      highlights=[
          H('보이니체 성과 성 공원', 'Bojnice Castle & park', '1113년에 처음 기록된 목조 요새에서 시작해 지금의 낭만주의 모습으로 고친 성으로, 슬로바키아에서 손꼽히게 많은 사람이 찾습니다. 아래에 천연 동굴이 있습니다.', 'First recorded in 1113 as a wooden fort and later given its romantic look, one of the most visited castles in Slovakia, built over a natural cave.', 'Bojnický zámok', 90, 120, s='https://www.bojnicecastle.sk/', n=TIXS),
          H('보이니체 동물원', 'Bojnice Zoo', '1955년에 세운 동물원으로, 성 바로 옆에 있습니다.', 'Founded in 1955, right beside the castle.', 'Zoo Bojnice', 120, 180, n=TIXS),
          H('프레포슈츠카 동굴', 'Prepoštská Cave', '마을 한가운데의 큰 바위 처마 아래 동굴로, 네안데르탈인이 살던 선사 유적입니다.', 'A cave under a great rock overhang in the middle of town, a prehistoric site used by Neanderthals.', 'Prepoštská jaskyňa Bojnice', 30, 45, n=TIXS),
          H('보이니체 온천', 'Bojnice Spa', '슬로바키아에서 손꼽히게 오래된 온천 휴양지로, 숲가에 온천 시설이 모여 있습니다.', 'One of the oldest spas in Slovakia, set at the edge of the woods.', 'Kúpele Bojnice', 60, 120, n='온천 이용은 유료입니다.|Spa treatments are charged.'),
      ],
      hubs=hubs([BTS()], "['Prievidza', '프리에비자역', '보이니체까지 시내버스|town bus to Bojnice']", "['Autobusová stanica Prievidza', '프리에비자 버스터미널', '보이니체까지 시내버스|town bus to Bojnice']"),
      itinerary={'days': [['', 1, 3, 2, 4]]}, season='봄부터 가을까지 좋습니다.|Spring to autumn.',
      stay=[CEN('성 아래 광장', 'Below the castle', 'Hurbanovo námestie, Bojnice', '성과 동물원, 식당이 걸어서 가깝습니다.', 'Castle, zoo and restaurants on foot.')],
      routes=[R('trencin', 'bojnice', 'bus', 111, "n: '버스 환승|change of bus'"), R('bratislava', 'bojnice', 'train', 215, "n: '환승, 프리에비자에서 시내버스|changes, then a town bus from Prievidza'")], transit=dict(modes=TOWN, ko='마을은 걸어서, 프리에비자역과는 시내버스로 다닙니다.', en='Walk the town; town buses link Prievidza station.')),
    C(id='komarno', after='nitra', ko='코마르노', en='Komárno', native='Komárno', lat=47.76, lng=18.13,
      blurb=['도나우강과 바흐강이 만나는 국경 도시로, 다리 건너가 헝가리의 코마롬입니다. 옛 오스트리아·헝가리 제국에서 가장 큰 요새가 있습니다.',
             'A border town where the Danube meets the Váh, with Komárom in Hungary across the bridge and what was the largest fortress in Austria-Hungary.'],
      highlights=[
          H('코마르노 요새', 'Komárno Fortress', '오스만 제국에 맞서 1546~1557년에 쌓은 옛 요새와 1663~1673년의 새 요새로 이루어진 거대한 요새입니다.', 'A vast fortress made up of the Old Fortress of 1546–57, built against the Ottomans, and the New Fortress of 1663–73.', 'Pevnosť Komárno', 60, 120, n='유료이며 정해진 때에 안내 관람으로 들어갑니다. 현지에서 확인하세요.|Ticketed, usually by guided tour at set times; check locally.'),
          H('유럽 광장', 'Courtyard of Europe', '유럽 여러 나라의 건축 양식을 본떠 지은 건물 40여 채가 둘러선 광장입니다.', 'A square ringed by more than forty buildings in the architectural styles of different European countries.', 'Nádvorie Európy Komárno', 30, 45, b='no', n=FREE),
          H('클라프카 광장과 시청', 'Klapka Square & Town Hall', '1848~1849년 헝가리 혁명의 장군 클라프카의 이름을 딴 중심 광장입니다.', 'The main square, named after Klapka, general in the Hungarian revolution of 1848–49.', 'Námestie generála Klapku Komárno', 20, 30, b='no', n=FREE),
          H('도나우 강변 박물관', 'Danubian Museum', '코마르노와 도나우 강가 지역의 역사와 민속을 보여 주는 박물관입니다.', 'A museum on the history and folk life of Komárno and the Danube lands.', 'Podunajské múzeum Komárno', 45, 60, n=TIXS),
      ],
      hubs=hubs([BTS(), 'BUD()'], "['Komárno', '코마르노역']", "['Autobusová stanica Komárno', '코마르노 버스터미널']"),
      itinerary={'days': [['', 3, 2, 4, 1]]}, season='봄부터 가을까지 좋습니다.|Spring to autumn.',
      stay=[CEN('시내', 'Centre', 'Námestie generála Klapku, Komárno', '광장과 유럽 광장이 걸어서 가깝습니다.', 'The squares are within walking distance.')],
      routes=[R('bratislava', 'komarno', 'train', 82, "n: '환승|with a change'")], transit=dict(modes=TOWN, ko='시내는 걸어서 다닙니다.', en='Walk the centre.')),
    C(id='zilina', after='komarno', ko='질리나', en='Žilina', native='Žilina', lat=49.2228, lng=18.74,
      blurb=['슬로바키아 북서부의 중심 도시이자 질리나주의 주도로, 아케이드가 둘러선 광장이 중심입니다. 말라 파트라 산지로 가는 거점입니다.',
             'The hub of north-west Slovakia and capital of its region, centred on an arcaded square; the base for the Malá Fatra mountains.'],
      highlights=[
          H('마리아 광장', 'Mariánske Square', '한 변이 약 100m인 정사각형 광장으로, 44채의 시민 가옥 아래로 아케이드가 이어집니다.', 'A square some 100 m on each side, with arcades running beneath its 44 burgher houses.', 'Mariánske námestie Žilina', 30, 45, b='no', n=FREE),
          H('삼위일체 대성당', 'Holy Trinity Cathedral', '1400년쯤 지은 성당으로 2008년부터 질리나 교구의 대성당입니다.', 'Built around 1400 and since 2008 the cathedral of the Žilina diocese.', 'Katedrála Najsvätejšej Trojice Žilina', 20, 30, n=MASS),
          H('새 회당', 'New Synagogue', '페터 베렌스가 설계한 양차 대전 사이의 회당으로, 지금은 전시와 공연이 열리는 문화 공간입니다.', 'Peter Behrens’s interwar synagogue, now a venue for exhibitions and concerts.', 'Nová synagóga Žilina', 30, 60, n='전시에 따라 엽니다. 공식 사이트에서 확인하세요.|Opens with its exhibitions; check its site.'),
          H('부다틴 성', 'Budatín Castle', '키수차강이 바흐강으로 흘러드는 곳의 성으로, 철사 땜장이 공예를 보여 주는 포바지에 박물관이 있습니다.', 'A castle where the Kysuca joins the Váh, holding the Považie Museum and its tinkers’ wirework.', 'Budatínsky zámok', 60, 90, n=TIXS),
      ],
      hubs=hubs([BTS(), KRK()], "['Žilina', '질리나역']", "['Autobusová stanica Žilina', '질리나 버스터미널']"),
      itinerary={'days': [['', 1, 2, 3, 4]]}, season='산행을 함께하려면 여름과 초가을이 좋습니다.|Summer and early autumn if you want to hike too.',
      stay=[CEN('구시가', 'Old town', 'Mariánske námestie, Žilina', '광장과 역이 걸어서 가깝습니다.', 'Square and station on foot.')],
      routes=[R('bratislava', 'zilina', 'train', 131), R('trencin', 'zilina', 'train', 51)], transit=dict(modes=TOWN, ko='구시가는 걸어서, 부다틴 성은 버스로 갑니다.', en='Walk the old town; take a bus to Budatín Castle.')),
    C(id='liptovsky-mikulas', after='zilina', ko='리프토우스키 미쿨라시', en='Liptovský Mikuláš', native='Liptovský Mikuláš', lat=49.08, lng=19.6,
      blurb=['저타트라와 서타트라 사이 리프토프 지방의 중심 도시로, 데메노바 계곡의 동굴과 리프토우스카 마라 호수로 가는 거점입니다.',
             'The main town of Liptov between the Low and Western Tatras, the base for the Demänová valley caves and Liptovská Mara lake.'],
      highlights=[
          H('성 니콜라오 성당', 'St Nicholas’ Church', '1299년에 처음 기록된, 도시에서 가장 오래된 건물입니다.', 'First recorded in 1299, the oldest building in town.', 'Kostol svätého Mikuláša Liptovský Mikuláš', 20, 30, n=MASS),
          H('데메노바 자유 동굴', 'Demänovská Cave of Liberty', '1921년에 발견해 1924년에 문을 연 석회 동굴로, 슬로바키아에서 가장 많은 사람이 찾는 동굴입니다.', 'Discovered in 1921 and opened in 1924, the most visited cave in Slovakia.', 'Demänovská jaskyňa slobody', 90, 120, s='https://www.ssj.sk/', n='유료이며 안내 관람입니다. 겨울에도 따뜻한 옷이 필요합니다. 시내에서 버스로 갑니다.|Ticketed guided tours; bring warm clothes. Buses run from town.', group=NEAR),
          H('리프토우스카 마라와 하브라노크', 'Liptovská Mara & Havránok', '1965~1975년에 만든 22㎢의 저수지로, 물가 언덕에 켈트인의 요새를 복원한 하브라노크 유적이 있습니다.', 'A 22 km² reservoir built in 1965–75, with the reconstructed Celtic hillfort of Havránok above the dam.', 'Havránok Liptovská Mara', 90, 120, n='호숫가는 무료이고 하브라노크는 유료입니다.|The lakeside is free; Havránok is ticketed.', group=NEAR),
          H('리프토프 마을 박물관', 'Museum of Liptov Village', '저수지에 잠긴 마을의 집들을 옮겨 지어 1991년에 문을 연 프리빌리나의 야외 박물관입니다.', 'An open-air museum at Pribylina, opened in 1991 with houses moved from the villages flooded by the reservoir.', 'Múzeum liptovskej dediny Pribylina', 90, 120, n=TIXS, group=NEAR),
      ],
      hubs=hubs([TAT(), KRK()], "['Liptovský Mikuláš', '리프토우스키 미쿨라시역']", "['Autobusová stanica Liptovský Mikuláš', '리프토우스키 미쿨라시 버스터미널']"),
      itinerary={'days': [['', 1]], 'trips': [['데메노바 계곡|Demänová valley', 2], ['리프토우스카 마라|Liptovská Mara', 3], ['프리빌리나|Pribylina', 4]]}, season='여름은 호수와 산행, 겨울은 야스나 스키장이 좋습니다.|Summer for the lake and hiking; winter for skiing at Jasná.',
      stay=[CEN('시내', 'Centre', 'Námestie osloboditeľov, Liptovský Mikuláš', '식당과 카페가 모여 있고 버스가 편합니다.', 'Restaurants and cafés, with easy buses.'), ('데메노바 계곡', 'Demänová valley', 'Demänovská Dolina', '스키·산행|Skiing and hiking', '야스나 스키장과 동굴이 가깝습니다.|Close to the Jasná ski area and the caves.')],
      routes=[R('zilina', 'liptovsky-mikulas', 'train', 69), R('poprad', 'liptovsky-mikulas', 'train', 41)], transit=dict(modes=TOWN, ko='시내는 걸어서, 동굴과 호수는 버스나 택시로 갑니다.', en='Walk the centre; bus or taxi to the caves and lake.')),
    C(id='ruzomberok', after='liptovsky-mikulas', ko='루좀베로크', en='Ružomberok', native='Ružomberok', lat=49.08, lng=19.31,
      blurb=['바흐강 변의 리프토프 도시로, 통나무집이 그대로 남은 세계유산 산촌 블콜리네츠가 시 안에 있습니다.',
             'A Liptov town on the Váh whose territory takes in Vlkolínec, the World Heritage mountain hamlet of log houses.'],
      highlights=[
          H('블콜리네츠', 'Vlkolínec', '1376년에 처음 기록된 산촌으로, 북카르파티아의 민가가 옛 모습대로 남아 1993년에 세계유산이 되었습니다.', 'First recorded in 1376, a remarkably intact settlement of northern Carpathian folk houses, a World Heritage Site since 1993.', 'Vlkolínec', 60, 90, s='https://www.vlkolinec.sk/', n='마을 입장료가 있으며 사람이 사는 곳이니 조용히 둘러보세요.|Village entry fee; people still live here, so be considerate.', group=NEAR),
          H('리카바 성', 'Likava Castle', '1315년에 처음 기록된 리프토프에서 가장 큰 성의 폐허로, 오라바로 가는 길을 지켰습니다.', 'First recorded in 1315, the ruin of Liptov’s largest castle, which guarded the road to Orava.', 'Likavský hrad', 90, 120, n='유료이며 대체로 따뜻한 철에만 엽니다.|Ticketed; usually open in the warm months only.', group=NEAR),
          H('풀라 미술관', 'Ľudovít Fulla Gallery', '화가 루도비트 풀라의 작품을 보여 주는 슬로바키아 국립 미술관 분관입니다.', 'A branch of the Slovak National Gallery devoted to the painter Ľudovít Fulla.', 'Galéria Ľudovíta Fullu Ružomberok', 45, 60, s='https://www.sng.sk/', n=TIXS),
          H('안드레이 흘린카 광장', 'Andrej Hlinka Square', '1318년에 처음 기록된 성 안드레아 성당과 1895년의 신바로크 시청이 선 중심 광장입니다.', 'The main square, with St Andrew’s Church, first mentioned in 1318, and the neo-Baroque town hall of 1895.', 'Námestie Andreja Hlinku Ružomberok', 30, 45, b='no', n=FREE),
      ],
      hubs=hubs([TAT(), KRK()], "['Ružomberok', '루좀베로크역']", "['Autobusová stanica Ružomberok', '루좀베로크 버스터미널']"),
      itinerary={'days': [['', 4, 3]], 'trips': [['블콜리네츠|Vlkolínec', 1], ['리카바 성|Likava Castle', 2]]}, season='늦봄부터 가을까지 좋고, 겨울엔 스키를 탑니다.|Late spring to autumn; skiing in winter.',
      stay=[CEN('시내', 'Centre', 'Námestie Andreja Hlinku, Ružomberok', '광장과 식당이 가깝습니다.', 'Close to the square and restaurants.')],
      routes=[R('zilina', 'ruzomberok', 'train', 47)], transit=dict(modes=TOWN, ko='시내는 걸어서, 블콜리네츠는 택시나 차로 갑니다.', en='Walk the centre; taxi or car to Vlkolínec.')),
    C(id='oravsky-podzamok', after='ruzomberok', ko='오라우스키 포드자모크', en='Oravský Podzámok', native='Oravský Podzámok', lat=49.27, lng=19.37,
      blurb=['오라바강 절벽 위에 높이 솟은 오라바 성 아래의 마을로, 1922년 영화 〈노스페라투〉의 여러 장면을 이 성에서 찍었습니다.',
             'The village below Orava Castle, high on its crag above the river, where many scenes of the 1922 film Nosferatu were shot.'],
      highlights=[
          H('오라바 성', 'Orava Castle', '13세기부터 17세기 초까지 이어 지은 성으로, 강에서 솟은 높은 바위를 따라 층층이 올라갑니다.', 'Built between the 13th and early 17th centuries, climbing in tiers up a high rock above the Orava.', 'Oravský hrad', 90, 120, s='https://www.oravskemuzeum.sk/', n='유료이며 안내 관람입니다. 공식 사이트에서 시간을 확인하세요.|Ticketed guided tours; check times on its site.'),
          H('레슈티니 목조 교회', 'Leštiny wooden church', '1688년에 완성한 개신교 목조 교회로, 슬로바키아 카르파티아 목조 교회군에 속한 세계유산입니다.', 'A wooden Protestant church finished in 1688, one of the World Heritage wooden churches of the Slovak Carpathians.', 'Drevený artikulárny kostol Leštiny', 30, 45, n='안은 관리인에게 연락해 들어갑니다. 차로 갑니다.|Contact the keeper to see inside; go by car.', group=NEAR),
          H('트브르도신 목조 교회', 'Tvrdošín wooden church', '15세기 후반에 지은 고딕 목조 교회로, 뒤에 르네상스풍으로 고쳤습니다. 세계유산입니다.', 'A Gothic wooden church of the later 15th century, altered in the Renaissance; a World Heritage Site.', 'Kostol Všetkých svätých Tvrdošín', 30, 45, n='안은 관리인에게 연락해 들어갑니다.|Contact the keeper to see inside.', group=NEAR),
          H('오라바 마을 박물관', 'Museum of the Orava Village', '서타트라 기슭 주베레츠 근처의 야외 박물관으로, 오라바의 목조 농가와 물레방아를 옮겨 놓았습니다.', 'An open-air museum near Zuberec at the foot of the Western Tatras, with wooden farmhouses and a mill from around Orava.', 'Múzeum oravskej dediny Zuberec', 90, 120, n=TIXS, group=NEAR),
      ],
      hubs=hubs([KRK()], "['Oravský Podzámok', '오라우스키 포드자모크역']"),
      itinerary={'days': [['', 1]], 'trips': [['세계유산 목조 교회|World Heritage wooden churches', 2, 3], ['오라바 마을 박물관|Museum of the Orava Village', 4]]}, season='늦봄부터 가을까지가 좋습니다.|Late spring to autumn.',
      stay=[('마을에서 묵기', 'In the village', 'Oravský Podzámok', '마을에서 묵기|Stay in the village', '성이 바로 위에 있습니다.|Right below the castle.'), BASE('질리나', 'Žilina', '기차로 약 1시간 40분(환승)입니다.', 'About 1 hr 40 by train with a change.')],
      routes=[R('zilina', 'oravsky-podzamok', 'train', 97, "n: '환승|with a change'")], transit=dict(modes=['walk', 'train', 'bus'], ko='마을과 성은 걸어서, 목조 교회는 차로 다닙니다.', en='Walk the village and castle; a car helps for the wooden churches.')),
    C(id='martin', after='oravsky-podzamok', ko='마르틴', en='Martin', native='Martin', lat=49.065, lng=18.9219,
      blurb=['투리에츠 분지의 도시로, 슬로바키아 민족 문화 단체 마티차 슬로벤스카와 국립 박물관이 자리 잡은 민족 문화의 중심지입니다.',
             'A town in the Turiec basin and a centre of Slovak national culture, home to Matica slovenská and branches of the Slovak National Museum.'],
      highlights=[
          H('슬로바키아 마을 박물관', 'Museum of the Slovak Village', '시 외곽 숲가의 큰 야외 박물관으로, 슬로바키아 여러 지방의 농가를 모아 놓았습니다.', 'The large open-air museum on the edge of town, with farmhouses from different parts of Slovakia.', 'Múzeum slovenskej dediny Martin', 90, 150, n=TIXS),
          H('민속학 박물관', 'Ethnographic Museum', '슬로바키아 국립 박물관의 민속학 분관으로, 옷과 공예, 살림살이를 보여 줍니다.', 'The ethnographic branch of the Slovak National Museum, with costumes, crafts and household life.', 'Etnografické múzeum Martin', 60, 90, n=TIXS),
          H('국립묘지', 'National Cemetery', '슬로바키아의 작가와 예술가, 민족 운동가가 많이 묻힌 묘지입니다.', 'The burial place of many Slovak writers, artists and national leaders.', 'Národný cintorín Martin', 30, 45, b='no', n=FREE),
          H('마르틴 벤카 박물관', 'Martin Benka Museum', '민족화로 이름난 화가 마르틴 벤카의 작품과 삶을 보여 주는 박물관입니다.', 'A museum of the life and work of the painter Martin Benka.', 'Múzeum Martina Benku Martin', 30, 45, n=TIXS),
      ],
      hubs=hubs([BTS(), KRK()], "['Martin', '마르틴역']", "['Autobusová stanica Martin', '마르틴 버스터미널']"),
      itinerary={'days': [['', 1, 2, 4, 3]]}, season='야외 박물관은 따뜻한 철이 좋습니다.|The open-air museum is best in the warm months.',
      stay=[CEN('시내', 'Centre', 'Námestie S. H. Vajanského, Martin', '박물관과 식당이 가깝습니다.', 'Close to museums and restaurants.'), BASE('질리나', 'Žilina', '기차로 약 30분입니다.', 'About 30 min by train.')],
      routes=[R('zilina', 'martin', 'train', 27)], transit=dict(modes=TOWN, ko='시내는 걸어서, 마을 박물관은 버스나 택시로 갑니다.', en='Walk the centre; bus or taxi to the village museum.')),
    C(id='zvolen', after='banska-bystrica', ko='즈볼렌', en='Zvolen', native='Zvolen', lat=48.5706, lng=19.1175,
      blurb=['슬로바키아 한가운데의 교통 요지로, 헝가리 왕이 사냥 별궁으로 지은 성이 시내 가까이에 있습니다.',
             'A crossroads in the middle of Slovakia, with a castle near its centre that Hungarian kings built as a hunting residence.'],
      highlights=[
          H('즈볼렌 성', 'Zvolen Castle', '루이 1세가 1360~1382년에 이탈리아 성을 본떠 지은 고딕 성으로, 1385년에 마리아 여왕과 지기스문트가 혼례를 올렸습니다. 슬로바키아 국립 미술관 분관이 들어 있습니다.', 'The Gothic castle King Louis I built in 1360–82 on Italian models, where Queen Mary and Sigismund celebrated their wedding in 1385; now a branch of the Slovak National Gallery.', 'Zvolenský zámok', 60, 90, s='https://www.sng.sk/', n=TIXS),
          H('SNP 광장', 'SNP Square', '중세 도시의 형태를 간직한 길고 넓은 중심 광장입니다.', 'The long, broad main square that keeps its medieval layout.', 'Námestie SNP Zvolen', 30, 45, b='no', n=FREE),
          H('푸스티 성', 'Pustý hrad', '즈볼렌 남쪽 산 위에 남은 ‘버려진 성’으로, 면적이 7만 6천㎡가 넘어 유럽에서 손꼽히게 큰 중세 성이었습니다.', 'The “deserted castle” on a hill south of town, covering over 76,000 m² and once among the largest medieval castles in Europe.', 'Pustý hrad Zvolen', 120, 180, b='no', n='무료이며 시내에서 산길을 걸어 올라갑니다.|Free; a hillside walk up from town.'),
          H('보로바 호라 수목원', 'Borová hora Arboretum', '즈볼렌 공과 대학이 가꾸는 45헥타르 남짓의 수목원으로, 슬로바키아의 나무가 많습니다.', 'The 45-hectare arboretum of Zvolen’s technical university, mostly of trees native to Slovakia.', 'Arborétum Borová hora', 60, 90, n='여는 철과 시간을 현지에서 확인하세요.|Check its season and hours locally.'),
      ],
      hubs=hubs([BTS()], "['Zvolen osobná stanica', '즈볼렌 중앙역']", "['Autobusová stanica Zvolen', '즈볼렌 버스터미널']"),
      itinerary={'days': [['', 2, 1, 3, 4]]}, season='봄부터 가을까지 좋습니다.|Spring to autumn.',
      stay=[CEN('시내', 'Centre', 'Námestie SNP, Zvolen', '광장과 성이 걸어서 가깝습니다.', 'Square and castle on foot.'), BASE('반스카비스트리차', 'Banská Bystrica', '버스로 약 35분입니다.', 'About 35 min by bus.')],
      routes=[R('banska-bystrica', 'zvolen', 'bus', 34)], transit=dict(modes=TOWN, ko='시내는 걸어서 다닙니다.', en='Walk the centre.')),
    C(id='kremnica', after='zvolen', ko='크렘니차', en='Kremnica', native='Kremnica', lat=48.7, lng=18.92,
      blurb=['금광으로 부유해진 산속 도시로, 1328년에 세운 조폐국이 지금도 돈을 찍습니다. 성벽에 둘러싸인 성이 광장을 내려다봅니다.',
             'A hill town made rich by gold, whose mint, founded in 1328, still strikes coins; a walled castle looks down on its square.'],
      highlights=[
          H('시립 성과 성 카타리나 성당', 'Town Castle & St Catherine’s', '성벽 안에 후기 고딕 양식의 성 카타리나 성당과 로마네스크 납골당이 있는 성입니다.', 'A walled castle holding the late-Gothic St Catherine’s Church and a Romanesque charnel house.', 'Mestský hrad Kremnica', 60, 90, n=TIXS),
          H('크렘니차 조폐국', 'Kremnica Mint', '1328년 앙주 왕가의 카로이 로베르트 왕이 세운 조폐국으로, 세계에서 가장 오래된 조폐국 가운데 하나입니다.', 'Founded in 1328 by King Charles Robert of Anjou, one of the oldest mints in the world.', 'Mincovňa Kremnica', 45, 60, s='https://www.mint.sk/', n='관람 여부와 시간을 미리 확인하세요.|Check visits and times ahead.'),
          H('주화·메달 박물관', 'Museum of Coins and Medals', '크렘니차의 광업과 화폐의 역사를 보여 주는 박물관입니다.', 'A museum on Kremnica’s mining and minting.', 'Múzeum mincí a medailí Kremnica', 60, 90, n=TIXS),
          H('슈테파니크 광장', 'Štefánik Square', '시민 가옥이 둘러선 비탈진 중심 광장으로, 가운데에 바로크 기둥이 서 있습니다.', 'The sloping main square ringed by burgher houses, with a Baroque column in the middle.', 'Štefánikovo námestie Kremnica', 20, 30, b='no', n=FREE),
      ],
      hubs=hubs([BTS()], "['Kremnica', '크렘니차역', '시내보다 높은 곳|above the town']", "['Kremnica, autobusová stanica', '크렘니차 버스 정류장']"),
      itinerary={'days': [['', 4, 1, 3, 2]]}, season='봄부터 가을까지 좋습니다.|Spring to autumn.',
      stay=[('구시가', 'Old town', 'Štefánikovo námestie, Kremnica', '마을에서 묵기|Stay in the town', '광장과 성이 걸어서 가깝습니다.|Square and castle on foot.'), BASE('반스카비스트리차', 'Banská Bystrica', '버스를 갈아타 약 1시간 50분입니다.', 'About 1 hr 50 by bus with a change.')],
      routes=[R('zvolen', 'kremnica', 'bus', 81, "n: '버스 환승|change of bus'"), R('banska-bystrica', 'kremnica', 'bus', 112, "n: '버스 환승|change of bus'")], apps='', transit=dict(modes=['walk', 'bus'], ko='구시가는 걸어서 다닙니다.', en='Walk the old town.')),
    C(id='presov', after='bardejov', ko='프레쇼우', en='Prešov', native='Prešov', lat=49.0017, lng=21.2394,
      blurb=['동슬로바키아의 큰 도시이자 프레쇼우주의 주도로, 렌즈처럼 가운데가 넓은 중심 거리에 성당과 궁전이 늘어서 있습니다. 코시체에서 기차로 30분쯤입니다.',
             'A large city in eastern Slovakia and capital of its region, with churches and palaces along a lens-shaped main street; about 30 minutes from Košice by train.'],
      highlights=[
          H('흐라브나 거리와 성 니콜라오 공동 대성당', 'Hlavná & St Nicholas’ Co-Cathedral', '도시의 중심 거리로, 공동 대성당과 넵투누스 분수가 있습니다.', 'The main street, with the co-cathedral and the Neptune Fountain.', 'Konkatedrála svätého Mikuláša Prešov', 45, 60, n=MASS),
          H('정통파 회당', 'Orthodox Synagogue', '슬로바키아에서 손꼽히게 아름다운 회당으로, 유대 유물 전시가 있습니다.', 'Counted among the most beautiful synagogues in Slovakia, with an exhibition of Judaica.', 'Synagóga Prešov', 30, 45, n=TIXS),
          H('라코치 궁전', 'Rákóczi Palace', '흐라브나 거리의 궁전으로, 지역 박물관이 들어 있습니다.', 'A palace on Hlavná that houses the regional museum.', 'Krajské múzeum Prešov', 60, 90, n=TIXS),
          H('솔리바르 제염소', 'Solivar Saltworks', '17세기에 시작한 소금 생산 시설 단지로, 시 남동쪽에 있는 국가 문화 기념물입니다.', 'A saltworks complex going back to the 17th century, a national monument on the edge of the city.', 'Solivar Prešov múzeum', 60, 90, n=TIXS),
      ],
      hubs=hubs([KSC()], "['Prešov', '프레쇼우역']", "['Autobusová stanica Prešov', '프레쇼우 버스터미널']"),
      itinerary={'days': [['', 1, 3, 2, 4]]}, season='봄부터 가을까지 좋습니다.|Spring to autumn.',
      stay=[CEN('구시가', 'Old town', 'Hlavná, Prešov', '중심 거리의 명소가 걸어서 가깝습니다.', 'The sights on the main street are on foot.'), BASE('코시체', 'Košice', '기차로 약 30분입니다.', 'About 30 min by train.')],
      routes=[R('kosice', 'presov', 'train', 31), R('presov', 'bardejov', 'train', 65)], transit=dict(modes=TOWN, ko='구시가는 걸어서, 솔리바르는 시내버스로 갑니다.', en='Walk the old town; city bus to Solivar.')),
    C(id='kezmarok', after='presov', ko='케주마로크', en='Kežmarok', native='Kežmarok', lat=49.13, lng=20.43,
      blurb=['고타트라 기슭 스피시 지방의 옛 왕립 자유 도시로, 세계유산 목조 교회와 시내의 성이 함께 있습니다. 포프라트에서 기차로 27분쯤입니다.',
             'An old Spiš town below the High Tatras, with a World Heritage wooden church and a castle in the centre; about 27 minutes from Poprad by train.'],
      highlights=[
          H('목조 교회', 'Wooden Articular Church', '1717년에 지은 개신교 목조 교회로, 벽화와 나무 조각으로 가득한 안이 아름답습니다. 2008년에 세계유산이 되었습니다.', 'The wooden Protestant church of 1717, its interior full of paintings and carving; a World Heritage Site since 2008.', 'Drevený artikulárny kostol Kežmarok', 30, 45, n=TIXS),
          H('새 복음교회', 'New Evangelical Church', '빈의 건축가 테오필 한센의 설계로 1872~1894년에 지은 붉은 교회로, 임레 퇴쾨이의 영묘가 있습니다.', 'Designed by Theophil Hansen of Vienna and built in 1872–94, with the mausoleum of Imre Thököly.', 'Nový evanjelický kostol Kežmarok', 20, 30, n=TIXS),
          H('케주마로크 성', 'Kežmarok Castle', '고딕 성에서 시작해 17세기에 궁성으로 고친 시내의 성으로, 케주마로크 박물관이 있습니다.', 'A Gothic castle turned into a residence in the 17th century, right in town and home to the Kežmarok Museum.', 'Kežmarský hrad', 60, 90, n=TIXS),
          H('성 십자가 대성전', 'Basilica of the Holy Cross', '구시가 한가운데의 고딕 대성전입니다.', 'The Gothic basilica in the middle of the old town.', 'Bazilika svätého Kríža Kežmarok', 30, 45, n=MASS),
      ],
      hubs=hubs([TAT(), KSC()], "['Kežmarok', '케주마로크역']", "['Kežmarok, autobusová stanica', '케주마로크 버스 정류장']"),
      itinerary={'days': [['', 1, 2, 4, 3]]}, season='봄부터 가을까지 좋습니다.|Spring to autumn.',
      stay=[CEN('구시가', 'Old town', 'Hlavné námestie, Kežmarok', '교회와 성이 걸어서 가깝습니다.', 'Churches and castle on foot.'), BASE('포프라트', 'Poprad', '기차로 약 27분입니다.', 'About 27 min by train.')],
      routes=[R('poprad', 'kezmarok', 'train', 27)], transit=dict(modes=TOWN, ko='구시가는 걸어서 다닙니다.', en='Walk the old town.')),
    C(id='stara-lubovna', after='kezmarok', ko='스타라 류보우냐', en='Stará Ľubovňa', native='Stará Ľubovňa', lat=49.31, lng=20.68,
      blurb=['폴란드 국경 가까이의 작은 도시로, 언덕 위의 류보우냐 성과 그 아래 목조 마을 야외 박물관이 함께 있습니다.',
             'A small town near the Polish border, with Ľubovňa Castle on its hill and an open-air museum of wooden houses below.'],
      highlights=[
          H('류보우냐 성', 'Ľubovňa Castle', '1311년에 기록된 언덕 위의 성으로, 스웨덴이 폴란드를 휩쓴 때 폴란드 왕실의 보물을 이곳에 옮겨 왔습니다. 탑 전망이 좋습니다.', 'Recorded in 1311; the Polish crown treasury was brought here during the Swedish Deluge. Good views from the tower.', 'Ľubovniansky hrad', 90, 120, s='https://www.hradlubovna.sk/', n=TIXS),
          H('류보우냐 야외 박물관', 'Ľubovňa Open-Air Museum', '성 아래에 지방의 목조 민가를 모은 박물관으로, 1833년에 지은 마티소바의 그리스 가톨릭 목조 교회가 대표입니다.', 'Wooden houses of the region below the castle, led by the Greek Catholic church from Matysová of 1833.', 'Ľubovniansky skanzen', 60, 90, n=TIXS),
          H('성 니콜라오 광장', 'St Nicholas’ Square', '17세기 시민 가옥이 둘러선 광장 가운데에 고딕 성 니콜라오 성당이 서 있습니다.', 'A square ringed by 17th-century burgher houses, with the Gothic St Nicholas’ Church in the middle.', 'Námestie svätého Mikuláša Stará Ľubovňa', 20, 30, b='no', n=FREE),
          H('비슈네 루주바히 온천', 'Vyšné Ružbachy Spa', '석회화 지대의 온천 휴양지로, 온천물이 고인 분화구 모양의 연못이 유명합니다.', 'A spa on travertine ground, known for a crater-shaped pool of mineral water.', 'Kúpele Vyšné Ružbachy', 60, 120, n='온천 시설은 유료입니다. 차나 버스로 갑니다.|Spa facilities are charged; go by car or bus.', group=NEAR),
      ],
      hubs=hubs([TAT(), KSC()], "['Stará Ľubovňa', '스타라 류보우냐역']", "['Stará Ľubovňa, autobusová stanica', '스타라 류보우냐 버스 정류장']"),
      itinerary={'days': [['', 1, 2, 3]], 'trips': [['비슈네 루주바히|Vyšné Ružbachy', 4]]}, season='늦봄부터 가을까지 좋습니다.|Late spring to autumn.',
      stay=[('시내', 'Centre', 'Námestie svätého Mikuláša, Stará Ľubovňa', '마을에서 묵기|Stay in the town', '광장과 버스가 가깝습니다.|Close to the square and buses.'), BASE('포프라트', 'Poprad', '기차로 약 1시간 15분입니다.', 'About 1 hr 15 by train.')],
      routes=[R('poprad', 'stara-lubovna', 'train', 73)], transit=dict(modes=TOWN, ko='광장은 걸어서, 성은 버스나 택시로 갑니다.', en='Walk the square; bus or taxi to the castle.')),
    C(id='roznava', after='kosice', ko='로즈냐바', en='Rožňava', native='Rožňava', lat=48.6583, lng=20.5308,
      blurb=['슬로바키아 카르스트 지대의 옛 광산 도시로, 중세 광장이 통째로 남아 있습니다. 근처에 세계유산 동굴과 베틀리아르 저택이 있습니다.',
             'An old mining town in the Slovak Karst with a wholly preserved medieval square, near World Heritage caves and Betliar manor.'],
      highlights=[
          H('광부 광장과 시탑', 'Miners’ Square & Town Tower', '시민 가옥이 둘러선 중세 광장 한가운데에 1654년의 르네상스 시탑이 서 있습니다.', 'A medieval square of burgher houses, with the Renaissance town tower of 1654 in the middle.', 'Námestie baníkov Rožňava', 30, 45, b='no', n=FREE),
          H('로즈냐바 대성당', 'Rožňava Cathedral', '13세기 말 고딕 성당으로, 광산에서 일하는 모습을 그린 르네상스 그림 ‘메테르치아’가 있습니다.', 'A Gothic cathedral of the late 13th century, with the Renaissance “Metercia” painting and its scenes of mining.', 'Katedrála Nanebovzatia Panny Márie Rožňava', 30, 45, n=MASS),
          H('베틀리아르 저택', 'Betliar Manor', '북쪽으로 7km 떨어진 안드라시 가문의 저택으로, 1880~1886년에 지금 모습이 되었습니다.', 'The Andrássy manor 7 km to the north, given its present form in 1880–86.', 'Kaštieľ Betliar', 90, 120, n=TIXS, group=NEAR),
          H('곰바세크 동굴', 'Gombasek Cave', '1951년에 발견한 동굴로, 약 530m 길을 30분쯤 걷습니다. 어그텔레크·슬로바키아 카르스트 동굴군의 세계유산에 속합니다.', 'Discovered in 1951; the 530 m route takes about 30 minutes. Part of the World Heritage Caves of Aggtelek and Slovak Karst.', 'Gombasecká jaskyňa', 45, 60, s='https://www.ssj.sk/', n='유료이며 안내 관람입니다. 대체로 따뜻한 철에만 엽니다.|Ticketed guided tours, usually in the warm months only.', group=NEAR),
      ],
      hubs=hubs([KSC()], "['Rožňava', '로즈냐바역', '시내에서 조금 떨어짐|a little outside the centre']", "['Autobusová stanica Rožňava', '로즈냐바 버스터미널']"),
      itinerary={'days': [['', 1, 2]], 'trips': [['베틀리아르|Betliar', 3], ['곰바세크 동굴|Gombasek Cave', 4]]}, season='늦봄부터 가을까지 좋습니다.|Late spring to autumn.',
      stay=[CEN('구시가', 'Old town', 'Námestie baníkov, Rožňava', '광장과 대성당이 걸어서 가깝습니다.', 'Square and cathedral on foot.'), BASE('코시체', 'Košice', '직행 버스로 약 1시간 15분이지만 편수가 적습니다.', 'About 1 hr 15 by direct bus, but few run.')],
      routes=[R('kosice', 'roznava', 'bus', 75, "n: '직행 버스 적음|few direct buses'")], transit=dict(modes=TOWN, ko='구시가는 걸어서, 근교는 버스나 차로 다닙니다.', en='Walk the old town; bus or car for the surroundings.')),
]

T.json = __import__('json')
T.CITIES = CITIES
T.main()
