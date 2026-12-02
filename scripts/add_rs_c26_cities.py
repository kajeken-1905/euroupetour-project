#!/usr/bin/env python3
"""Serbia 2nd pass, new cities (2026-12-01, user picked all 16): Vršac, Sombor, Zrenjanin, Sremska Mitrovica (Vojvodina);
Kragujevac, Topola, Valjevo, Despotovac, Bajina Bašta, Novi Pazar, Vrnjačka Banja, Kruševac (Šumadija & Western Serbia);
Smederevo, Zaječar, Pirot, Kuršumlija (Southern & Eastern Serbia). Facts from Wikipedia en/sr. Bus and train times from
polazak.rs (listing of 1 Dec 2026). Run once."""
import os
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'add_pl_c26_cities.py')).read()
exec(src[src.index('import add_daytrip_places3'):src.index('GDN = lambda')])

RE = 'routes-east.ts'
R_AFTER = r"^  r\('belgrade', 'zlatibor', .*\),\n"
BEG = lambda n=None: 'BEG()' if n is None else f"BEG('{n}')"
INI = lambda n='니시|Niš': AP('INI', 'Niš Constantine the Great', '니시 공항', n)
TOWN = ['walk', 'bus', 'taxi']
SMALL = ['walk', 'taxi']
DRESS = '수도원이라 단정한 옷을 입으세요.|A monastery—dress modestly.'
CAR = '차나 택시로 가는 편이 좋습니다.|Best reached by car or taxi.'
DC = '차나 택시로 갑니다. 단정한 옷을 입으세요.|Go by car or taxi; dress modestly.'
SVC = '예배 시간에는 조용히 둘러보세요.|Keep quiet during services.'
TIXL = '유료입니다. 운영 시간은 현지에서 확인하세요.|Ticketed; check opening times locally.'
OUT = '겉모습은 무료로 볼 수 있습니다.|The exterior is free to see.'


def C(**k):
    d = dict(country='rs', hubs_file='hubs-east.ts', hubs_before='  subotica: {\n', itin_file='itinerary-south.ts',
             itin_before='  subotica: ', visit_file='visit-balkan.ts', visit_after=r"^  'zlatibor-h6': v\(.*\),\n",
             stay_before='  subotica: [', transit_before='  subotica: {', places=None, daytrips=[], apps='', group_title=None)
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
WALK = dict(ko='시내는 걸어서, 근교는 차나 택시로 다닙니다.', en='Walk the centre; car or taxi for the surroundings.')


def tr(modes=TOWN, **k):
    return dict(modes=modes, **(k or WALK))


CITIES = [
    C(id='vrsac', after='sremski-karlovci', ko='브르샤츠', en='Vršac', native='Вршац', lat=45.1189, lng=21.2970,
      blurb=['루마니아 국경 가까이, 브르샤츠 산지 아래 자리한 바나트의 포도주 도시입니다. 언덕 위 중세 탑이 도시의 상징입니다.',
             'A wine town of the Banat near the Romanian border, below the Vršac Mountains; the medieval tower on the hill is its emblem.'],
      highlights=[
          H('브르샤츠 탑', 'Vršac Tower', '해발 399m 언덕에 있는 14세기 요새로, 남아 있던 큰 탑에 이어 성벽과 건물 일부를 다시 세웠습니다.', 'A fortress first recorded in the 14th century on a 399 m hill; besides its surviving keep, some walls and buildings have been rebuilt.', 'Vršački zamak', 60, 90, n='시내에서 오르막길입니다. 차로도 오를 수 있습니다.|Uphill from the centre; also reached by car.'),
          H('주교 궁', 'Bishop’s Palace', '세르비아 정교회 주교 궁 가운데 가장 오래되고, 바로크 시대에 지은 유일한 궁입니다. 바로 옆에 대성당이 있습니다.', 'The oldest bishop’s palace of the Serbian Church and its only one from the Baroque age, beside the cathedral.', 'Vladičanski dvor Vršac', 20, 30, b='no', n=OUT),
          H('계단 위의 약국', 'Pharmacy on the Steps', '18세기 중반에 지은 건물로, 1784년에 브르샤츠의 첫 약국이 문을 열었습니다.', 'A mid-18th-century house where the town’s first pharmacy opened in 1784.', 'Apoteka na stepenicama Vršac', 30, 45, n=TIXL),
          H('메시치 수도원', 'Mesić Monastery', '15세기에 세운 세르비아 정교회 수도원으로, 메시치 마을 근처에 있습니다.', 'A Serbian Orthodox monastery founded in the 15th century, near the village of Mesić.', 'Manastir Mesić', 45, 60, b='no', n=DC, group=NEAR),
      ],
      hubs=hubs([BEG()], "['Vršac', '브르샤츠역']", "['Autobuska stanica Vršac', '브르샤츠 버스터미널']"),
      itinerary={'days': [['', 2, 3, 1]], 'trips': [['메시치 수도원|Mesić Monastery', 4]]}, season=SPR,
      stay=[CEN('시내', 'Centre', 'Vršac centre', '주교 궁과 약국이 걸어서 닿습니다.', 'The palace and pharmacy are on foot.'), BASE('베오그라드', 'Belgrade', '버스로 약 1시간 45분입니다.', 'About 1 hr 45 by bus.')],
      routes=[R('belgrade', 'vrsac', 'bus', 104)], transit=tr()),
    C(id='sombor', after='sremski-karlovci', ko='솜보르', en='Sombor', native='Сомбор', lat=45.7729, lng=19.1140,
      blurb=['보이보디나 서북쪽 바치카의 조용한 도시로, 시청과 주 청사 같은 옛 공공 건물이 시내에 모여 있습니다.',
             'A quiet town of Bačka in north-western Vojvodina, with its old town hall and county palace in the centre.'],
      highlights=[
          H('바치보드로그 주 청사', 'Bács-Bodrog County Palace', '‘주파니야’라고 부르는 옛 주 청사로, 지금 모습의 절충주의 외벽은 1882년에 완성되었습니다.', 'The old county seat, known as the Županija, with an eclectic façade of 1882.', 'Županija Sombor', 20, 30, b='no', n=OUT),
          H('시청', 'Town Hall', '1749년에 세우고 1840년대에 날개와 탑을 더한 시청입니다.', 'Built in 1749, with wings and a tower added in the 1840s.', 'Gradska kuća Sombor', 20, 30, b='no', n=OUT),
          H('밀란 콘요비치 미술관', 'Milan Konjović Gallery', '화가가 고향에 기증한 작품 500점으로 1966년에 문을 연 미술관으로, 18세기 건물에 있습니다.', 'Opened in 1966 with 500 works the painter gave to his home town, in an 18th-century building.', 'Galerija Milan Konjović Sombor', 45, 60, n=TIXL),
          H('대 바치카 운하', 'Great Bačka Canal', '베즈단의 도나우강과 베체이의 티사강을 잇는 길이 118km의 운하입니다.', 'A 118 km canal joining the Danube at Bezdan with the Tisa at Bečej.', 'Veliki bački kanal Sombor', 30, 60, b='no', n=FREE),
      ],
      hubs=hubs([BEG()], "['Sombor', '솜보르역']", "['Autobuska stanica Sombor', '솜보르 버스터미널']"),
      itinerary=[2, 3, 1, 4], season=SPR,
      stay=[CEN('시내', 'Centre', 'Sombor centre', '시청과 미술관이 걸어서 닿습니다.', 'The town hall and gallery are on foot.'), BASE('노비사드', 'Novi Sad', '버스로 약 1시간 50분입니다.', 'About 1 hr 50 by bus.')],
      routes=[R('novi-sad', 'sombor', 'bus', 110)], transit=tr(ko='시내는 걸어서 다닙니다.', en='Walk the centre.')),
    C(id='zrenjanin', after='sremski-karlovci', ko='즈레냐닌', en='Zrenjanin', native='Зрењанин', lat=45.3807, lng=20.3872,
      blurb=['베게이강가에 있는 세르비아 쪽 바나트의 큰 도시로, 자유 광장의 시청과 대성당이 중심입니다. 남쪽에 세르비아에서 가장 큰 습지가 있습니다.',
             'A large town of the Serbian Banat on the Begej, centred on the town hall and cathedral of Liberty Square, with Serbia’s largest bog to the south.'],
      highlights=[
          H('시청', 'City Hall', '자유 광장에 선 시청으로, 지금도 시의 청사로 씁니다.', 'The town hall on Liberty Square, still the seat of the municipality.', 'Gradska kuća Zrenjanin', 20, 30, b='no', n=OUT),
          H('성 요한 네포무크 대성당', 'St John of Nepomuk Cathedral', '18세기 성당 자리에 1868년에 새로 지은 가톨릭 대성당으로, 중심 광장에 있습니다.', 'The Catholic cathedral on the main square, rebuilt in 1868 on the site of an 18th-century church.', 'Katedrala svetog Ivana Nepomuka Zrenjanin', 20, 30, b='no', n=MASS),
          H('마른 다리', 'Dry Bridge', '아래로 흐르던 베게이강 지류를 1985년에 메워 물 없이 남은 다리입니다.', 'A bridge left without water after the arm of the Begej below it was filled in, in 1985.', 'Most na suvom Zrenjanin', 10, 15, b='no', n=FREE),
          H('차르스카 바라', 'Carska Bara', '세르비아에서 가장 큰 단일 습지로, 옛 베게이강과 함께 자연 보호 구역입니다.', 'The largest single bog in Serbia, a nature reserve together with the Old Begej.', 'Carska bara', 90, 180, n=CAR, group=NEAR),
      ],
      hubs=hubs([BEG()], "['Zrenjanin', '즈레냐닌역']", "['Autobuska stanica Zrenjanin', '즈레냐닌 버스터미널']"),
      itinerary={'days': [['', 1, 2, 3]], 'trips': [['차르스카 바라|Carska Bara', 4]]}, season='새를 보려면 봄과 가을이 좋습니다.|Spring and autumn for birds.',
      stay=[CEN('시내', 'Centre', 'Zrenjanin centre', '광장의 명소가 걸어서 닿습니다.', 'The sights on the square are on foot.'), BASE('베오그라드', 'Belgrade', '버스로 약 1시간 20분입니다.', 'About 1 hr 20 by bus.')],
      routes=[R('belgrade', 'zrenjanin', 'bus', 82), R('vrsac', 'zrenjanin', 'bus', 110, "n: '직행 버스 적음|few direct buses'")], transit=tr()),
    C(id='sremska-mitrovica', after='sremski-karlovci', ko='스렘스카 미트로비차', en='Sremska Mitrovica', native='Сремска Митровица', lat=44.9690, lng=19.6120,
      blurb=['로마 제국 네 수도 가운데 하나였던 시르미움 자리에 선 사바강가의 도시로, 로마 황제 여럿이 이 근처에서 태어났습니다.',
             'A town on the Sava on the site of Sirmium, one of the four capitals of the Roman Empire; several emperors were born in or near it.'],
      highlights=[
          H('시르미움 황궁', 'Imperial Palace of Sirmium', '시내 한가운데에서 발굴한 시르미움의 로마 황궁 유적입니다.', 'The remains of the Roman imperial palace of Sirmium, in the middle of town.', 'Carska palata Sirmijum Sremska Mitrovica', 45, 60, n=TIXL),
          H('스렘 박물관', 'Museum of Srem', '1885년에 설립한 박물관으로, 18세기 건물 두 곳에서 시르미움과 스렘 지방의 유물을 전시합니다.', 'Founded in 1885, in two 18th-century buildings, with finds from Sirmium and the Srem region.', 'Muzej Srema Sremska Mitrovica', 45, 60, n=TIXL),
          H('성 데메트리오 정교회 성당', 'Orthodox Church of St Demetrius', '도시의 수호성인에게 바친 성당으로, 시에서 가장 큰 정교회 성당입니다.', 'The largest Orthodox church in town, dedicated to its patron saint.', 'Pravoslavna crkva Svetog Dimitrija Sremska Mitrovica', 20, 30, b='no', n=SVC),
          H('자사비차 자연 보호 구역', 'Zasavica Nature Reserve', '자사비차강을 따라 펼쳐진 1,825헥타르의 습지와 숲, 범람 초원입니다.', 'The 1,825 hectares of wetland, forest and flood meadow along the Zasavica.', 'Specijalni rezervat prirode Zasavica', 120, 180, n='유료입니다. 차로 가는 편이 좋습니다.|Ticketed; best reached by car.', group=NEAR),
      ],
      hubs=hubs([BEG()], "['Sremska Mitrovica', '스렘스카 미트로비차역']", "['Autobuska stanica Sremska Mitrovica', '스렘스카 미트로비차 버스터미널']"),
      itinerary={'days': [['', 1, 2, 3]], 'trips': [['자사비차|Zasavica', 4]]}, season=SPR,
      stay=[CEN('시내', 'Centre', 'Sremska Mitrovica centre', '황궁과 박물관이 걸어서 닿습니다.', 'The palace and museum are on foot.'), BASE('베오그라드', 'Belgrade', '기차로 약 1시간 20분입니다.', 'About 1 hr 20 by train.')],
      routes=[R('belgrade', 'sremska-mitrovica', 'train', 79), R('novi-sad', 'sremska-mitrovica', 'bus', 77)], transit=tr()),
    C(id='kragujevac', after='kraljevo', ko='크라구예바츠', en='Kragujevac', native='Крагујевац', lat=44.0110, lng=20.9140,
      blurb=['근대 세르비아의 첫 수도이자 슈마디야의 중심 도시로, 1835년에 발칸의 첫 헌법이 이곳에서 선포되었습니다.',
             'The first capital of modern Serbia and the centre of Šumadija, where the first constitution in the Balkans was proclaimed in 1835.'],
      highlights=[
          H('슈마리체 추모 공원', 'Šumarice Memorial Park', '1941년 10월 21일 독일군이 시민 약 2,800명을 총살한 곳으로, ‘끊긴 비행’ 등 기념물과 10월 21일 박물관이 있습니다.', 'Where German forces shot an estimated 2,800 townspeople on 21 October 1941; it holds the “Interrupted Flight” and other monuments and the 21 October Museum.', 'Spomen park Kragujevački oktobar', 90, 150, n='공원은 무료이고 박물관은 유료입니다.|The park is free; the museum is ticketed.'),
          H('아미자 저택', 'Amidža’s Residence', '밀로시 공의 궁전 건물 가운데 유일하게 남은 저택으로, 공의 측근들이 머물렀습니다.', 'The only surviving building of Prince Miloš’s court, once lodging his retinue.', 'Amidžin konak Kragujevac', 30, 45, n=TIXL),
          H('옛 교회와 옛 의사당', 'Old Church & Old Assembly', '밀로시 공의 궁정 교회와, 그 마당에 세운 옛 세르비아 의사당 건물입니다.', 'Prince Miloš’s court church and the old Serbian assembly house in its churchyard.', 'Stara crkva Kragujevac', 30, 45, b='no', n=SVC),
          H('옛 주조소 박물관', 'Old Foundry Museum', '1953년에 문을 연 무기 공장 박물관으로, 1882년에 지은 옛 대포 주조소에서 공장의 역사를 보여 줍니다.', 'The arms factory’s museum, opened in 1953 in the cannon foundry of 1882.', 'Muzej Stara livnica Kragujevac', 45, 60, n='대체로 평일에만 엽니다. 미리 확인하세요.|Usually open on weekdays only; check ahead.'),
      ],
      hubs=hubs([BEG()], "['Kragujevac', '크라구예바츠역']", "['Autobuska stanica Kragujevac', '크라구예바츠 버스터미널']"),
      itinerary=[2, 3, 4, 1], season=SPR,
      stay=[CEN('시내', 'Centre', 'Kragujevac centre', '옛 궁정과 박물관이 걸어서 닿습니다.', 'The old court and museums are on foot.'), BASE('베오그라드', 'Belgrade', '버스로 약 2시간입니다.', 'About 2 hrs by bus.')],
      routes=[R('belgrade', 'kragujevac', 'bus', 125)], transit=tr(ko='시내는 걸어서, 슈마리체는 버스나 택시로 갑니다.', en='Walk the centre; bus or taxi to Šumarice.')),
    C(id='topola', after='kraljevo', ko='토폴라', en='Topola', native='Топола', lat=44.2530, lng=20.6810,
      blurb=['1804년 첫 봉기를 이끈 카라조르제의 근거지로, 오플레나츠 언덕에 왕가의 묘소 성당이 있습니다. 가을 포도 축제로도 이름났습니다.',
             'The seat of Karađorđe, leader of the 1804 uprising, with his dynasty’s mausoleum church on Oplenac hill; also known for its autumn vintage festival.'],
      highlights=[
          H('오플레나츠 성 게오르기오 성당', 'St George’s Church, Oplenac', '페타르 1세가 세운 카라조르제비치 왕가의 묘소 성당으로, 지하 묘실에 왕가 사람들이 잠들어 있습니다.', 'King Peter I’s mausoleum church of the Karađorđević dynasty, many of whom lie in its crypt.', 'Crkva Svetog Đorđa Oplenac', 45, 60, s='https://www.oplenac.rs/', n=TIXS),
          H('페타르 왕의 집', 'King Peter’s House', '오플레나츠 왕실 재단에 속한 슈마디야 양식의 집입니다.', 'A Šumadija-style house belonging to the royal endowment on Oplenac.', 'Petrova kuća Oplenac', 20, 30, s='https://www.oplenac.rs/', n=TIXS),
          H('왕실 포도밭과 와인 저장고', 'Royal vineyards & cellar', '왕실 재단의 포도밭과 ‘왕의 저장고’ 박물관으로, 첫 포도밭은 알렉산다르 카라조르제비치 공이 일궜습니다.', 'The endowment’s vineyards and “King’s Cellar” museum; Prince Aleksandar Karađorđević planted the first vines.', 'Kraljev podrum Oplenac', 45, 60, n=TIXL),
          H('카라조르제의 저택', 'Karađorđe’s Residence', '카라조르제의 성채 안에 남은 가장 대표적인 건물로, 그가 머물던 저택입니다.', 'The finest building of Karađorđe’s Town, his residence.', 'Karađorđev konak Topola', 30, 45, s='https://www.oplenac.rs/', n=TIXS),
      ],
      hubs=hubs([BEG()], None, "['Autobuska stanica Topola', '토폴라 버스터미널']"),
      itinerary=[1, 2, 3, 4], season='포도 수확 축제가 열리는 초가을이 좋습니다.|Early autumn, when the vintage festival is held.',
      stay=[CEN('시내', 'Centre', 'Topola centre', '오플레나츠 언덕까지 걸어서 갈 수 있습니다.', 'Walking distance of Oplenac hill.'), BASE('베오그라드', 'Belgrade', '버스로 약 1시간 15분에서 1시간 45분입니다.', 'About 1 hr 15 to 1 hr 45 by bus.')],
      routes=[R('belgrade', 'topola', 'bus', 78), R('kragujevac', 'topola', 'bus', 60)], transit=tr(SMALL, ko='시내와 오플레나츠는 걸어서 다닐 수 있습니다.', en='The town and Oplenac can be walked.')),
    C(id='valjevo', after='kraljevo', ko='발레보', en='Valjevo', native='Ваљево', lat=44.2700, lng=19.8850,
      blurb=['콜루바라강가의 서부 세르비아 도시로, 강을 따라 이어지는 옛 거리 테슈냐르로 유명합니다. 주변에 수도원이 많습니다.',
             'A western Serbian town on the Kolubara, known for the old riverside quarter of Tešnjar and the monasteries around it.'],
      highlights=[
          H('테슈냐르', 'Tešnjar', '콜루바라강 오른편의 19세기 옛 상업 거리로, 주말이면 선술집에 사람이 모입니다.', 'The 19th-century trading quarter on the right bank of the Kolubara, busy with taverns at weekends.', 'Tešnjar Valjevo', 45, 60, b='no', n=FREE),
          H('무셀림 저택', 'Muselim’s Residence', '18세기 말 오스만 관리의 저택으로, 발레보에서 가장 오래된 건물입니다. 1804년 이 지방 귀족 두 사람이 갇혔다 처형된 일이 봉기의 도화선이 되었습니다.', 'The oldest building in Valjevo, an Ottoman governor’s house of the late 18th century; two local leaders were held here before their execution in 1804, which helped spark the uprising.', 'Muselimov konak Valjevo', 30, 45, n=TIXL),
          H('네나도비치 탑', 'Nenadović Tower', '1813년에 시내 북쪽 클리체바츠 언덕에 세운 탑입니다.', 'A tower of 1813 on Kličevac hill.', 'Kula Nenadovića Valjevo', 20, 30, b='no', n=OUT),
          H('첼리예 수도원', 'Ćelije Monastery', '13세기 말에 세운 정교회 수도원으로, 2010년에 시성된 유스틴 포포비치 성인으로 유명합니다.', 'An Orthodox monastery of the late 13th century, known for St Justin Popović, canonised in 2010.', 'Manastir Ćelije Valjevo', 45, 60, b='no', n=DC, group=NEAR),
      ],
      hubs=hubs([BEG()], "['Valjevo', '발레보역']", "['Autobuska stanica Valjevo', '발레보 버스터미널']"),
      itinerary={'days': [['', 2, 1, 3]], 'trips': [['첼리예 수도원|Ćelije Monastery', 4]]}, season=SPR,
      stay=[CEN('시내', 'Centre', 'Valjevo centre', '테슈냐르가 걸어서 닿습니다.', 'Tešnjar is on foot.'), BASE('베오그라드', 'Belgrade', '기차로 약 1시간 20분입니다.', 'About 1 hr 20 by train.')],
      routes=[R('belgrade', 'valjevo', 'train', 83)], transit=tr()),
    C(id='despotovac', after='kraljevo', ko='데스포토바츠', en='Despotovac', native='Деспотовац', lat=44.0930, lng=21.4400,
      blurb=['스테판 라자레비치 공의 칭호 ‘데스포트’에서 이름을 얻은 작은 도시로, 성벽 두른 마나시야 수도원과 레사바 동굴의 거점입니다.',
             'A small town named for the title of Despot Stefan Lazarević, the base for walled Manasija Monastery and Resava Cave.'],
      highlights=[
          H('마나시야 수도원', 'Manasija Monastery', '스테판 라자레비치 공이 1406~1418년에 세운 수도원으로, 거대한 성벽과 탑에 둘러싸여 있습니다. 필사로 이름난 레사바 학파의 중심이었습니다.', 'Founded by Despot Stefan Lazarević in 1406–18 and ringed by massive walls and towers; the home of the Resava school of scribes.', 'Manastir Manasija', 60, 90, b='no', n=DRESS),
          H('레사바 동굴', 'Resava Cave', '1962년에 발견해 1972년에 공개한 동굴로, 약 4.5km 통로 가운데 800m를 걸어서 봅니다.', 'Discovered in 1962 and opened in 1972; 800 m of its 4.5 km of passages can be visited.', 'Resavska pećina', 60, 90, n='유료이며 안내 관람입니다. 시내에서 동쪽으로 약 20km 떨어져 있습니다.|Ticketed, with a guide; about 20 km east of town.', group=NEAR),
          H('벨리키 부크 폭포', 'Veliki Buk Waterfall', '리시네라고도 부르는 벨랴니차산의 폭포로, 레사바 동굴에서 가깝습니다.', 'A waterfall on Mount Beljanica, also called Lisine, near Resava Cave.', 'Vodopad Veliki Buk Lisine', 45, 60, b='no', n=CAR, group=NEAR),
          H('라바니차 수도원', 'Ravanica Monastery', '라자르 공이 1375~1377년에 세우고 묻힌 수도원으로, 모라바 양식이 태어난 곳으로 꼽힙니다.', 'Prince Lazar’s foundation of 1375–77, where he is buried; called the birthplace of the Morava school.', 'Manastir Ravanica', 45, 60, b='no', n=DC, group=NEAR),
      ],
      hubs=hubs([BEG()], None, "['Autobuska stanica Despotovac', '데스포토바츠 버스터미널']"),
      itinerary={'days': [['', 1]], 'trips': [['레사바 동굴|Resava Cave', 2], ['벨리키 부크|Veliki Buk', 3], ['라바니차 수도원|Ravanica', 4]]}, season=LS,
      stay=[('시내', 'Centre', 'Despotovac', '마을에서 묵기|Stay in the town', '마나시야 수도원이 가깝습니다.|Close to Manasija.'), BASE('베오그라드', 'Belgrade', '버스로 약 2시간 30분이며 편수가 적습니다.', 'About 2 hrs 30 by bus; few run.')],
      routes=[R('belgrade', 'despotovac', 'bus', 147, "n: '직행 버스 적음|few direct buses'")], transit=tr(SMALL, ko='동굴과 폭포, 라바니차는 차가 있어야 편합니다.', en='A car is needed for the cave, waterfall and Ravanica.')),
    C(id='bajina-basta', after='kraljevo', ko='바이나 바슈타', en='Bajina Bašta', native='Бајина Башта', lat=43.9700, lng=19.5670,
      blurb=['드리나강 계곡, 타라 국립공원 동쪽 끝에 있는 작은 도시로, 강 한가운데 바위에 얹힌 오두막으로 유명합니다.',
             'A small town in the Drina valley at the eastern edge of Tara National Park, famous for the cabin on a rock in the river.'],
      highlights=[
          H('드리나강의 집', 'Drina River House', '강 한가운데 바위에 얹힌 나무집으로, 1968년에 헤엄치던 사람들이 처음 지었습니다. 홍수에 여러 번 떠내려갔지만 그때마다 다시 지었습니다.', 'A wooden house on a rock in the river, first built by swimmers in 1968; swept away by floods several times and rebuilt each time.', 'Kućica na Drini', 30, 45, b='no', n='강변 전망대에서 무료로 봅니다.|Free to see from the riverside viewpoint.'),
          H('반스카 스테나 전망대', 'Banjska Stena viewpoint', '타라산 해발 약 1,065m의 전망대로, 페루차츠 호수와 드리나 협곡이 내려다보입니다.', 'A viewpoint at about 1,065 m on Mount Tara, over Lake Perućac and the Drina canyon.', 'Vidikovac Banjska stena', 120, 180, n='타라 국립공원 안이라 입장료가 있을 수 있습니다. 차로 가는 편이 좋습니다.|Inside Tara National Park, where an entry fee may apply; best by car.', group=NEAR),
          H('라차 수도원', 'Rača Monastery', '13세기 후반 스테판 드라구틴 왕이 세운 수도원으로, 16~18세기에 필사 학교로 이름났습니다.', 'Founded by Stefan Dragutin in the later 13th century, known for its school of scribes from the 16th to the 18th century.', 'Manastir Rača', 45, 60, b='no', n=DC, group=NEAR),
          H('브렐로강', 'Vrelo River', '페루차츠에서 드리나강으로 흘러드는 365m의 짧은 강으로, 길이 때문에 ‘한 해의 강’이라 부릅니다.', 'A river only 365 m long that joins the Drina at Perućac, hence its name “the year-long river”.', 'Reka Vrelo Perućac', 30, 45, b='no', n='무료입니다. 차나 택시로 갑니다.|Free; go by car or taxi.', group=NEAR),
      ],
      hubs=hubs([BEG()], None, "['Autobuska stanica Bajina Bašta', '바이나 바슈타 버스터미널']"),
      itinerary={'days': [['', 1]], 'trips': [['반스카 스테나|Banjska Stena', 2], ['라차 수도원|Rača Monastery', 3], ['브렐로강|Vrelo River', 4]]}, season='늦봄부터 가을까지 좋습니다. 강놀이는 여름이 철입니다.|Late spring to autumn; summer for the river.',
      stay=[('시내', 'Centre', 'Bajina Bašta', '마을에서 묵기|Stay in the town', '버스와 강변이 가깝습니다.|Close to the buses and river.'), ('타라산', 'Mount Tara', 'Mitrovac na Tari', '산에서 묵기|Stay on the mountain', '전망대와 숲길이 가깝습니다.|Close to the viewpoints and forest trails.')],
      routes=[R('belgrade', 'bajina-basta', 'bus', 225, "n: '직행 버스 적음|few direct buses'")], transit=tr(SMALL, ko='시내는 걸어서 다닙니다. 타라산과 근교는 차가 있어야 편합니다.', en='Walk the town; a car is best for Tara and the surroundings.')),
    C(id='novi-pazar', after='kraljevo', ko='노비파자르', en='Novi Pazar', native='Нови Пазар', lat=43.1370, lng=20.5160,
      blurb=['보슈냐크 문화의 중심인 산자크의 도시로, 오스만 시대 모스크와 중세 정교회 유산이 함께 있습니다. 근처의 스타리 라스와 소포차니는 유네스코 세계유산입니다.',
             'The centre of Bosniak culture in the Sandžak, with Ottoman mosques beside medieval Orthodox monuments; nearby Stari Ras and Sopoćani are a UNESCO World Heritage Site.'],
      highlights=[
          H('알툰알렘 모스크', 'Altun-Alem Mosque', '16세기 전반에 지은 오스만 시대 모스크입니다.', 'An Ottoman mosque of the first half of the 16th century.', 'Altun-alem džamija Novi Pazar', 20, 30, b='no', n='예배 시간을 피하고 단정한 옷을 입으세요.|Avoid prayer times and dress modestly.'),
          H('성 베드로 교회', 'Church of St Peter', '세르비아에 온전히 남은 가장 오래된 교회 건축물입니다.', 'The oldest intact church building in Serbia.', 'Petrova crkva Novi Pazar', 30, 45, n=TIXL, group=NEAR),
          H('소포차니 수도원', 'Sopoćani Monastery', '우로시 1세가 1259~1270년에 세운 수도원으로, 스타리 라스와 함께 유네스코 세계유산입니다. 시내에서 서쪽으로 15km 떨어져 있습니다.', 'King Uroš I’s foundation of 1259–70, a World Heritage Site with Stari Ras, 15 km west of town.', 'Manastir Sopoćani', 60, 90, b='no', n=DC, group=NEAR),
          H('주르제비 스투포비 수도원', 'Đurđevi Stupovi Monastery', '스테판 네마냐가 1170년 무렵 성 게오르기오에게 바쳐 숲 언덕 위에 세운 수도원입니다.', 'Founded by Stefan Nemanja around 1170, on a wooded hilltop, and dedicated to St George.', 'Manastir Đurđevi stupovi Novi Pazar', 45, 60, b='no', n=DC, group=NEAR),
      ],
      hubs=hubs([BEG(), AP('KVO', 'Morava Airport', '모라바 공항', '크랄레보|Kraljevo')], None, "['Autobuska stanica Novi Pazar', '노비파자르 버스터미널']"),
      itinerary={'days': [['', 1]], 'trips': [['성 베드로 교회와 주르제비 스투포비|St Peter & Đurđevi Stupovi', 2, 4], ['소포차니|Sopoćani', 3]]}, season=LS,
      stay=[CEN('시내', 'Centre', 'Novi Pazar centre', '구시가와 버스가 가깝습니다.', 'Close to the old town and buses.'), BASE('크랄레보', 'Kraljevo', '버스로 약 2시간입니다.', 'About 2 hrs by bus.')],
      routes=[R('kraljevo', 'novi-pazar', 'bus', 120), R('belgrade', 'novi-pazar', 'bus', 290)], transit=tr()),
    C(id='vrnjacka-banja', after='kraljevo', ko='브르냐치카바냐', en='Vrnjačka Banja', native='Врњачка Бања', lat=43.6230, lng=20.8940,
      blurb=['세르비아에서 가장 큰 온천 휴양지로, 사람 체온과 비슷한 온천수가 솟습니다. 공원과 자물쇠 다리가 이름났습니다.',
             'Serbia’s largest spa, with springs at about body temperature, a park and a bridge of love locks.'],
      highlights=[
          H('온천 공원', 'Spa Park', '온천 시설 사이로 펼쳐진 공원으로, 일곱 광천 가운데 네 곳의 물을 치료에 씁니다.', 'The park among the spa buildings; water from four of the seven springs is used in treatment.', 'Park Vrnjačka Banja', 45, 60, b='no', n=FREE),
          H('사랑의 다리', 'Bridge of Love', '다리에서 만나던 교사 나다와 장교 렐랴의 슬픈 사랑 이야기가 전해지는 다리로, 연인들이 자물쇠를 겁니다.', 'A bridge tied to the sad love story of the schoolteacher Nada and the officer Relja; couples hang padlocks on it.', 'Most ljubavi Vrnjačka Banja', 10, 15, b='no', n=FREE),
          H('벨리마르코비치 저택', 'Belimarković Mansion', '요반 벨리마르코비치 장군이 1882~1887년에 지은 저택입니다.', 'General Jovan Belimarković’s mansion of 1882–87.', 'Zamak Belimarković Vrnjačka Banja', 30, 45, n=TIXL),
          H('류보스티냐 수도원', 'Ljubostinja Monastery', '라자르 공의 아내 밀리차가 1388년 무렵 트르스테니크 근처에 세운 수도원입니다.', 'Princess Milica’s foundation of about 1388, near Trstenik.', 'Manastir Ljubostinja', 45, 60, b='no', n=DC, group=NEAR),
      ],
      hubs=hubs([AP('KVO', 'Morava Airport', '모라바 공항', '크랄레보|Kraljevo'), BEG()], None, "['Autobuska stanica Vrnjačka Banja', '브르냐치카바냐 버스터미널']"),
      itinerary={'days': [['', 2, 1, 3]], 'trips': [['류보스티냐 수도원|Ljubostinja', 4]]}, season='봄부터 가을까지가 휴양철입니다.|The season runs from spring to autumn.',
      stay=[CEN('온천 공원 주변', 'Around the park', 'Vrnjačka Banja', '공원과 다리가 걸어서 닿습니다.', 'The park and bridge are on foot.'), BASE('크랄레보', 'Kraljevo', '버스로 약 35분입니다.', 'About 35 min by bus.')],
      routes=[R('kraljevo', 'vrnjacka-banja', 'bus', 35), R('belgrade', 'vrnjacka-banja', 'bus', 205)], transit=tr()),
    C(id='krusevac', after='kraljevo', ko='크루셰바츠', en='Kruševac', native='Крушевац', lat=43.5800, lng=21.3270,
      blurb=['1371년에 라자르 공이 세우고 수도로 삼은 도시로, 그의 궁정 교회 라자리차가 남아 있습니다.',
             'Founded in 1371 by Prince Lazar as his capital; his court church, Lazarica, still stands.'],
      highlights=[
          H('라자리차 교회', 'Lazarica Church', '라자르 공이 1375~1378년에 세운 궁정 교회로, 모라바 양식의 본보기가 되었습니다.', 'Prince Lazar’s court church of 1375–78, the prototype of the Morava school.', 'Crkva Lazarica Kruševac', 30, 45, b='no', n=SVC),
          H('라자르 공의 성', 'Prince Lazar’s Town', '라자르 공의 옛 수도였던 성으로, 지금은 유적만 남아 있습니다.', 'The fortified seat of Prince Lazar, now in ruins.', 'Lazarev grad Kruševac', 30, 45, b='no', n=FREE),
          H('크루셰바츠 국립 박물관', 'National Museum Kruševac', '1863년에 지은 옛 김나지움 건물에 있는 박물관으로, 성터 안에 있습니다.', 'In the former grammar school of 1863, inside the fortress grounds.', 'Narodni muzej Kruševac', 45, 60, n=TIXL),
          H('슬로보디슈테', 'Slobodište', '제2차 세계 대전 때 약 1,650명이 총살된 언덕에 만든 추모 공원입니다.', 'A memorial park on the hill where nearly 1,650 people were shot in the Second World War.', 'Slobodište Kruševac', 45, 60, b='no', n=FREE),
      ],
      hubs=hubs([INI(), BEG()], "['Kruševac', '크루셰바츠역']", "['Autobuska stanica Kruševac', '크루셰바츠 버스터미널']"),
      itinerary=[2, 1, 3, 4], season=SPR,
      stay=[CEN('시내', 'Centre', 'Kruševac centre', '성과 교회가 걸어서 닿습니다.', 'The fortress and church are on foot.'), BASE('니시', 'Niš', '버스로 약 1시간 30분입니다.', 'About 1 hr 30 by bus.')],
      routes=[R('belgrade', 'krusevac', 'bus', 155), R('nis', 'krusevac', 'bus', 90)], transit=tr(ko='시내는 걸어서 다닙니다.', en='Walk the centre.')),
    C(id='smederevo', after='golubac', ko='스메데레보', en='Smederevo', native='Смедерево', lat=44.6650, lng=20.9290,
      blurb=['베오그라드에서 도나우강을 따라 45km쯤 내려간 도시로, 중세 세르비아의 마지막 수도였던 거대한 요새가 강가에 서 있습니다.',
             'A town 45 km down the Danube from Belgrade, with the huge riverside fortress that was medieval Serbia’s temporary capital.'],
      highlights=[
          H('스메데레보 요새', 'Smederevo Fortress', '주라지 브란코비치 공이 1427~1430년에 세운 성채 도시로, 1459년에 오스만에 함락되었습니다.', 'A fortified city built by Despot Đurađ Branković in 1427–30 and taken by the Ottomans in 1459.', 'Smederevska tvrđava', 90, 120, n=TIXL),
          H('성 게오르기오 성당', 'Church of St George', '1850~1854년에 중심 광장에 지은 성당으로, 마나시야 수도원의 교회를 본떴습니다.', 'Built on the main square in 1850–54, echoing the church of Manasija.', 'Crkva Svetog Georgija Smederevo', 20, 30, b='no', n=SVC),
          H('스메데레보 박물관', 'Museum in Smederevo', '고고학과 화폐, 민속, 미술 등 이 지역의 유물을 모은 종합 박물관입니다.', 'A museum of the town and region, from archaeology and coins to ethnography and art.', 'Muzej u Smederevu', 45, 60, n=TIXL),
          H('오브레노비치 여름 별장', 'Obrenović Summer House', '밀로시 공이 1829년에 산 포도밭 언덕에 있는 오브레노비치 왕가의 여름 별장입니다.', 'The Obrenović dynasty’s summer house, on a vineyard hill bought by Prince Miloš in 1829.', 'Vila Zlatni breg Smederevo', 20, 30, b='no', n='정부 시설이라 내부에 들어가지 못할 수 있습니다.|A government property; the interior may be closed.', group=NEAR),
      ],
      hubs=hubs([BEG()], None, "['Autobuska stanica Smederevo', '스메데레보 버스터미널']"),
      itinerary={'days': [['', 1, 2, 3]], 'trips': [['오브레노비치 별장|Obrenović Summer House', 4]]}, season=SPR,
      stay=[CEN('시내', 'Centre', 'Smederevo centre', '요새와 광장이 걸어서 닿습니다.', 'The fortress and square are on foot.'), BASE('베오그라드', 'Belgrade', '버스로 약 1시간 10분입니다.', 'About 1 hr 10 by bus.')],
      routes=[R('belgrade', 'smederevo', 'bus', 68)], transit=tr()),
    C(id='zajecar', after='golubac', ko='자예차르', en='Zaječar', native='Зајечар', lat=43.9030, lng=22.2790,
      blurb=['동부 세르비아의 중심 도시로, 로마 황제 갈레리우스가 세운 세계유산 궁전 펠릭스 로물리아나의 거점입니다.',
             'The main town of its part of eastern Serbia and the base for Felix Romuliana, Emperor Galerius’s World Heritage palace.'],
      highlights=[
          H('펠릭스 로물리아나', 'Felix Romuliana', '갈레리우스 황제가 고향에 세운 로마 궁전과 신전 단지로, 감지그라드에 있는 유네스코 세계유산입니다.', 'The Roman complex of palaces and temples that Emperor Galerius built at his birthplace, a World Heritage Site at Gamzigrad.', 'Felix Romuliana', 90, 120, n='유료입니다. 차나 택시로 갑니다.|Ticketed; go by car or taxi.', group=NEAR),
          H('자예차르 국립 박물관', 'National Museum Zaječar', '1951년에 문을 연 박물관으로, 중심 광장에 있습니다.', 'Opened in 1951, on the main square.', 'Narodni muzej Zaječar', 60, 90, n=TIXL),
          H('라둘 베그 저택', 'Radul-beg’s Residence', '도시에서 가장 오래된 건물 가운데 하나로, 위층에서 ‘옛 자예차르’ 전시를 보여 줍니다.', 'One of the oldest buildings in town, with an “Old Zaječar” display upstairs.', 'Radul-begov konak Zaječar', 30, 45, n=TIXL),
          H('감지그라드 온천', 'Gamzigradska Banja', '자예차르 근처의 온천 휴양지입니다.', 'A small spa near Zaječar.', 'Gamzigradska Banja', 60, 120, n='온천 시설은 유료입니다. 차나 택시로 갑니다.|Spa facilities are charged; go by car or taxi.', group=NEAR),
      ],
      hubs=hubs([INI(), BEG()], "['Zaječar', '자예차르역']", "['Autobuska stanica Zaječar', '자예차르 버스터미널']"),
      itinerary={'days': [['', 2, 3]], 'trips': [['펠릭스 로물리아나와 온천|Felix Romuliana & the spa', 1, 4]]}, season=LS,
      stay=[CEN('시내', 'Centre', 'Zaječar centre', '박물관과 저택이 걸어서 닿습니다.', 'The museums are on foot.'), BASE('니시', 'Niš', '기차로 약 2시간 40분입니다.', 'About 2 hrs 40 by train.')],
      routes=[R('belgrade', 'zajecar', 'bus', 186), R('nis', 'zajecar', 'train', 160, "n: '하루 2편 안팎|about two a day'")], transit=tr()),
    C(id='pirot', after='nis', ko='피로트', en='Pirot', native='Пирот', lat=43.1560, lng=22.5850,
      blurb=['불가리아 국경 가까운 스타라 플라니나산 아래 도시로, 앞뒤 무늬가 똑같은 피로트 킬림으로 유명합니다.',
             'A town below Stara Planina near the Bulgarian border, famous for the Pirot kilim, identical on both sides.'],
      highlights=[
          H('피로트 요새', 'Pirot Fortress', '라자르 공 시대에 니샤바강가에 세운 요새로, 대부분 잘 남아 있습니다.', 'Raised by the Nišava in the time of Prince Lazar and largely preserved.', 'Pirotska tvrđava', 45, 60, b='no', n=FREE),
          H('포니샤블레 박물관', 'Museum of Ponišavlje', '1848년에 지은 흐리스티치 가문의 집에 있는 박물관으로, 이 지역의 생활 문화를 보여 줍니다.', 'In the Hristić family house of 1848, on the culture of the region.', 'Muzej Ponišavlja Pirot', 45, 60, n=TIXL),
          H('템스카 수도원', 'Temska Monastery', '성 게오르기오에게 바친 14세기 수도원으로, 피로트에서 20km쯤 떨어진 템슈티차강가에 있습니다.', 'A 14th-century monastery of St George on the Temštica, about 20 km from Pirot.', 'Manastir Temska', 45, 60, b='no', n=DC, group=NEAR),
          H('자보이 호수', 'Zavoj Lake', '1963년 큰 산사태로 비소치차강이 막혀 생긴 호수입니다.', 'A lake formed in 1963 when a great landslide dammed the Visočica.', 'Zavojsko jezero', 60, 120, b='no', n='무료입니다. 차로 갑니다.|Free; go by car.', group=NEAR),
      ],
      hubs=hubs([INI()], "['Pirot', '피로트역']", "['Autobuska stanica Pirot', '피로트 버스터미널']"),
      itinerary={'days': [['', 1, 2]], 'trips': [['템스카 수도원|Temska Monastery', 3], ['자보이 호수|Zavoj Lake', 4]]}, season=LS,
      stay=[CEN('시내', 'Centre', 'Pirot centre', '요새와 박물관이 걸어서 닿습니다.', 'The fortress and museum are on foot.'), BASE('니시', 'Niš', '버스로 약 1시간 15분입니다.', 'About 1 hr 15 by bus.')],
      routes=[R('nis', 'pirot', 'bus', 75)], transit=tr()),
    C(id='kursumlija', after='nis', ko='쿠르슈믈리야', en='Kuršumlija', native='Куршумлија', lat=43.1400, lng=21.2730,
      blurb=['토플리차강가의 남부 세르비아 소도시로, 흙기둥 200여 개가 솟은 자볼야 바로시의 거점입니다. 주변에 온천이 여럿 있습니다.',
             'A small southern town near the Toplica, the base for the 200-odd earth pyramids of Đavolja Varoš, with spas around it.'],
      highlights=[
          H('자볼야 바로시', 'Đavolja Varoš (Devil’s Town)', '라단산 기슭에 흙기둥 200여 개가 솟은 자연 기념물로, 시내에서 남동쪽으로 30km쯤 떨어져 있습니다.', 'A natural monument of about 200 earth pyramids on Mount Radan, some 30 km south-east of town.', 'Đavolja varoš', 120, 150, n='유료입니다. 차로 가는 편이 좋습니다.|Ticketed; best reached by car.', group=NEAR),
          H('성 니콜라오 수도원', 'Monastery of St Nicholas', '스테판 네마냐가 1159~1166년에 세운 수도원으로, 그가 세운 첫 수도원일 수 있습니다.', 'Built by Stefan Nemanja in 1159–66, perhaps the first of his foundations.', 'Manastir Svetog Nikole Kuršumlija', 30, 45, b='no', n=DRESS),
          H('성모 수도원 터', 'Monastery of the Theotokos', '스테판 네마냐가 1159~1168년 사이에 세운 수도원의 유적입니다.', 'The ruins of a monastery Stefan Nemanja built between 1159 and 1168.', 'Manastir Presvete Bogorodice Kuršumlija', 20, 30, b='no', n=FREE),
          H('프롤롬 온천', 'Prolom Banja', '라단산과 소콜로비차산 기슭, 해발 550~670m에 있는 온천 마을입니다.', 'A spa village at 550–670 m below the Radan and Sokolovica mountains.', 'Prolom Banja', 60, 120, n='온천 시설은 유료입니다. 차나 버스로 갑니다.|Spa facilities are charged; go by car or bus.', group=NEAR),
      ],
      hubs=hubs([INI()], "['Kuršumlija', '쿠르슈믈리야역']", "['Autobuska stanica Kuršumlija', '쿠르슈믈리야 버스터미널']"),
      itinerary={'days': [['', 2, 3]], 'trips': [['자볼야 바로시|Đavolja Varoš', 1], ['프롤롬 온천|Prolom Banja', 4]]}, season=LS,
      stay=[('프롤롬 온천', 'Prolom Banja', 'Prolom Banja', '온천에서 묵기|Stay at a spa', '자볼야 바로시로 가기 좋습니다.|Handy for Đavolja Varoš.'), BASE('니시', 'Niš', '버스로 약 1시간 20분입니다.', 'About 1 hr 20 by bus.')],
      routes=[R('nis', 'kursumlija', 'bus', 82, "n: '직행 버스 적음|few direct buses'")], transit=tr(SMALL, ko='시내는 걸어서, 자볼야 바로시와 온천은 차로 다닙니다.', en='Walk the town; a car for Đavolja Varoš and the spas.')),
]

T.json = __import__('json')
T.CITIES = CITIES
T.main()
