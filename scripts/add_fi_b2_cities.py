#!/usr/bin/env python3
"""Finland batch 2 (2026-12-15, user approved): small towns and nature — Punkaharju, Nurmes, Lieksa, Ilomantsi, Kuhmo,
Iisalmi, Kalajoki, Kristinestad, Heinola, Sodankylä, Utsjoki, Hetta (Enontekiö), Salla and Eckerö, each in its
official region group.

Sources: English and Finnish Wikipedia for facts (the Punkaharju esker and Lusto, the Finnish Forest Museum;
the Bomba house of 1978 in Nurmes; Lieksa's Pielinen Museum and the Ruunaa rapids; Parppeinvaara rune singers' hill
and the Orthodox church of the Prophet Elijah in Ilomantsi; Juminkeko and the Kuhmo Chamber Music festival; the
Juhani Aho Museum and Kuappi in Iisalmi; the Hiekkasärkät dunes in Kalajoki; Ulrika Eleonora church of 1700 in
Kristinestad; the Heinola bird sanctuary; Sodankylä old church of 1689; Kevo strict nature reserve and Utsjoki
church; the Pallas–Hetta trail; Salla National Park; the Post and Customs House in Eckerö, 1828). Town coordinates
from Wikipedia. Travel times are the usual VR train and bus times. Run once."""
from add_daytrip_places3 import trip, village
import add_daytrip_places3 as T
from add_fr_b1_cities import H, add_trip
from add_it_b1_cities import hubs
from add_fi_b1_cities import CHECK, FREE, HEL, JOE, KAJ, OUL, SUMMER, VAA, C, R, town, walk

KUO = "['Kuopio (KUO)', '쿠오피오 공항 (KUO)']"
RVN = "['Rovaniemi (RVN)', '로바니에미 공항 (RVN)']"
IVL = "['Ivalo (IVL)', '이발로 공항 (IVL)']"
KTT = "['Kittilä (KTT)', '키틸레 공항 (KTT)']"
ENF = "['Enontekiö (ENF)', '에논테키외 공항 (ENF)', '겨울철 위주 운항|mainly winter flights']"
MHQ = "['Mariehamn (MHQ)', '마리에함 공항 (MHQ)']"
SVL = "['Savonlinna (SVL)', '사본린나 공항 (SVL)']"
DAY = ('근교 당일치기', 'Day trip')

CITIES = [
    # ——— South Savo ———
    C(id='punkaharju', after='savonlinna', group_title='남사보', ko='푼카하르유', en='Punkaharju', native='Punkaharju', lat=61.7570, lng=29.3880,
      blurb=['빙하가 남긴 좁은 모래 능선이 호수 사이로 7km 이어지는 핀란드의 대표 풍경지. 숲 박물관 루스토와 1845년 문을 연 핀란드에서 가장 오래된 호텔이 있습니다.',
             'One of Finland’s classic landscapes, a narrow glacial ridge running 7 km between lakes, with the Lusto forest museum and Finland’s oldest hotel, opened in 1845.'],
      highlights=[
          H('푼카하르유 능선', 'Punkaharju Ridge', '빙하기에 쌓인 모래 능선이 양쪽 호수 사이로 이어지는 길로, 소나무 숲 사이를 걷거나 자전거로 달립니다.', 'An esker left by the Ice Age running between lakes on both sides; walk or cycle through the pine forest along its crest.', 'Punkaharjun harju',
            min=60, max=120, b='no', n=FREE),
          H('루스토 핀란드 숲 박물관', 'Lusto – Finnish Forest Museum', '숲과 나무, 임업이 핀란드 사람들의 삶에 어떤 의미인지 보여 주는 국립 숲 박물관입니다.', 'The national forest museum, on what forests, wood and forestry mean to life in Finland.', 'Lusto Finnish Forest Museum',
            min=60, max=90, n=CHECK),
          H('푼카하르유 호텔', 'Hotel Punkaharju', '1845년 문을 연 핀란드에서 가장 오래된 호텔로, 능선 위 숲속에 목조 건물이 서 있습니다.', 'Finland’s oldest hotel, opened in 1845, a wooden building in the forest on the ridge.', 'Hotelli Punkaharju',
            min=20, max=30, b='no', n=CHECK),
      ],
      hubs=hubs([SVL, HEL], None, ["['Punkaharju', '푼카하르유역', '사본린나·파리칼라행|trains to Savonlinna and Parikkala']"]),
      itinerary={'days': [['', 1, 2, 3]]},
      season='6~8월이 좋고, 9월 단풍도 아름답습니다.|June–August, and September for autumn colours.',
      stay=village('사본린나', 'Savonlinna', 'Savonlinna', '기차나 버스로 약 30분입니다.', 'About 30 min by train or bus.', '푼카하르유', 'Punkaharju'),
      routes=R(('savonlinna', 'punkaharju', 'train', 30, None)),
      transit=walk('능선과 박물관 사이는 걷거나 자전거로 다닙니다.', 'Walk or cycle between the ridge and the museum.', ('walk', 'bike', 'bus')),
      daytrips=[('savonlinna', trip('punkaharju', '기차로 약 30분. 호수 사이 모래 능선을 걷고 숲 박물관 루스토를 봅니다.|About 30 min by train: walk the ridge between the lakes and see the Lusto forest museum.'))]),
    # ——— North Savo ———
    C(id='iisalmi', after='kuopio', group_title='북사보', ko='이이살미', en='Iisalmi', native='Iisalmi', lat=63.5592, lng=27.1897,
      blurb=['북사보의 호숫가 도시로, 작가 유하니 아호의 생가 박물관과 맥주 회사 올비, 세계에서 가장 작은 식당으로 알려진 ‘쿠아피’가 있습니다.',
             'A lakeside town in North Savo with the birthplace museum of writer Juhani Aho, the Olvi brewery and Kuappi, billed as the world’s smallest restaurant.'],
      highlights=[
          H('유하니 아호 박물관', 'Juhani Aho Museum', '핀란드 근대 문학을 연 작가 유하니 아호가 자란 목사관 농가로, 옛 건물이 그대로 남아 있습니다.', 'The parsonage farm where Juhani Aho, a pioneer of modern Finnish literature, grew up, with its old buildings intact.', 'Juhani Ahon museo',
            min=45, max=60, n=SUMMER),
          H('쿠아피', 'Kuappi', '두 사람만 앉을 수 있는 작은 오두막 식당으로, ‘세계에서 가장 작은 식당’으로 알려져 있습니다. 여름에만 엽니다.', 'A tiny cabin restaurant seating just two, billed as the world’s smallest restaurant; open only in summer.', 'Kuappi Iisalmi',
            min=20, max=30, b='req', n='여름에만 열고 예약해야 합니다.|Open only in summer; booking required.'),
          H('이이살미 교회', 'Iisalmi Church', '호숫가 언덕에 선 19세기 교회로, 시내 산책길에 있습니다.', 'A 19th-century church on a lakeside rise, on the town walk.', 'Iisalmen kirkko',
            min=15, max=20, b='no', n=CHECK),
      ],
      hubs=hubs([KUO, HEL], ["['Iisalmen linja-autoasema', '이이살미 버스터미널']"], ["['Iisalmi', '이이살미역', '쿠오피오·오울루·카야니행|trains to Kuopio, Oulu and Kajaani']"]),
      itinerary={'days': [['', 1, 3, 2]]},
      season='6~8월이 좋습니다. 쿠아피와 박물관은 여름에 엽니다.|June–August, when Kuappi and the museum are open.',
      stay=village('쿠오피오', 'Kuopio', 'Kuopio', '기차로 약 1시간입니다.', 'About 1 hr by train.', '이이살미', 'Iisalmi'),
      routes=R(('kuopio', 'iisalmi', 'train', 60, None), ('iisalmi', 'kajaani', 'train', 50, None)),
      transit=walk('시내는 걸어서 다니고, 아호 박물관은 버스나 택시로 갑니다.', 'Walk the centre; bus or taxi to the Aho museum.'),
      daytrips=[('kuopio', trip('iisalmi', '기차로 약 1시간. 유하니 아호 박물관과 여름의 작은 식당 쿠아피를 봅니다.|About 1 hr by train: the Juhani Aho Museum and, in summer, the tiny Kuappi restaurant.'))]),
    # ——— North Karelia ———
    C(id='nurmes', after='joensuu', group_title='북카렐리아', ko='누르메스', en='Nurmes', native='Nurmes', lat=63.5440, lng=29.1347,
      blurb=['피엘리넨 호수 북쪽 끝의 작은 도시. 카렐리아식 큰 농가를 되살린 봄바 하우스와 자작나무 길에 목조 가옥이 늘어선 옛 동네가 있습니다.',
             'A small town at the north end of Lake Pielinen, with the Bomba house, a rebuilt Karelian farmhouse, and an old quarter of wooden houses on birch-lined streets.'],
      highlights=[
          H('봄바 하우스', 'Bomba House', '1855년 카렐리아 농가를 본떠 1978년 지은 큰 목조 집으로, 둘레에 카렐리아 마을과 식당이 있습니다.', 'A large wooden house built in 1978 after a Karelian farmhouse of 1855, with a Karelian village and restaurant around it.', 'Bomban talo',
            min=45, max=60, b='no', n=CHECK),
          H('푸누르메스 목조 마을', 'Puu-Nurmes', '자작나무 가로수 길에 19~20세기 초 목조 가옥이 이어지는 옛 동네입니다.', 'The old quarter of 19th- and early-20th-century wooden houses on birch-lined streets.', 'Puu-Nurmes',
            min=30, max=45, b='no', n=FREE),
          H('누르메스 교회', 'Nurmes Church', '목조 시가지 옆 언덕에 선 19세기 말 교회입니다.', 'A late-19th-century church on the rise by the wooden quarter.', 'Nurmeksen kirkko',
            min=15, max=20, b='no', n=CHECK),
      ],
      hubs=hubs([JOE, KAJ], ["['Nurmeksen linja-autoasema', '누르메스 버스터미널']"], ["['Nurmes', '누르메스역', '요엔수행|trains to Joensuu']"]),
      itinerary={'days': [['', 1, 2, 3]]},
      season='6~8월이 좋습니다.|June–August.',
      stay=town('누르메스 시내', 'Nurmes centre', 'Nurmes', '역과 목조 마을, 봄바 하우스가 가깝습니다.|Near the station, the wooden quarter and the Bomba house.'),
      routes=R(('joensuu', 'nurmes', 'train', 110, None)),
      transit=walk('시내는 걸어서 다닙니다.', 'Walk the town.'),
      daytrips=[]),
    C(id='lieksa', after='nurmes', group_title='북카렐리아', ko='리에크사', en='Lieksa', native='Lieksa', lat=63.3167, lng=30.0167,
      blurb=['피엘리넨 호수 동쪽의 숲 도시. 카렐리아 야외 박물관과 급류 래프팅으로 이름난 루나아 자연 지역이 가깝고, 여름엔 콜리까지 배가 다닙니다.',
             'A forest town east of Lake Pielinen, near a Karelian open-air museum and the Ruunaa rapids, famous for rafting; in summer a boat crosses to Koli.'],
      highlights=[
          H('피엘리넨 박물관', 'Pielinen Museum', '옛 카렐리아 농가와 오두막 수십 채를 옮겨 놓은 야외 박물관입니다.', 'An open-air museum of dozens of old Karelian farm buildings and cabins.', 'Pielisen museo',
            min=60, max=90, n=SUMMER),
          H('루나아 급류', 'Ruunaa rapids', '숲속 강의 급류 여섯 곳을 따라 걷는 길과 래프팅이 있는 자연 지역입니다.', 'A nature area of six forest rapids, with trails along them and rafting trips.', 'Ruunaan luontokeskus',
            min=180, max=300, b='no', n=SUMMER, group=DAY),
          H('리에크사 교회', 'Lieksa Church', '1982년 유하 레이비스케가 설계한 현대 교회로, 옛 교회 종탑이 옆에 남아 있습니다.', 'A modern church designed by Juha Leiviskä in 1982, with the old church’s bell tower beside it.', 'Lieksan kirkko',
            min=15, max=20, b='no', n=CHECK),
      ],
      hubs=hubs([JOE], ["['Lieksan linja-autoasema', '리에크사 버스터미널']"], ["['Lieksa', '리에크사역', '요엔수·누르메스행|trains to Joensuu and Nurmes']"],
                ["['Lieksan satama', '리에크사 항구', '여름철 콜리행 배|summer boat to Koli']"]),
      itinerary={'days': [['', 1, 3]], 'trips': [['루나아 급류|Ruunaa rapids', 2]]},
      season='6~8월이 좋습니다. 래프팅과 콜리행 배는 여름에만 있습니다.|June–August; rafting and the boat to Koli run only in summer.',
      stay=town('리에크사 시내', 'Lieksa centre', 'Lieksa', '역과 박물관이 가깝습니다.|Near the station and the museum.'),
      routes=R(('joensuu', 'lieksa', 'train', 80, None), ('lieksa', 'koli', 'ferry', 100, '여름에만|summer only')),
      transit=walk('시내는 걸어서 다니고, 루나아는 차나 투어로 갑니다.', 'Walk the town; Ruunaa by car or on a tour.', ('walk', 'bus', 'ferry')),
      daytrips=[]),
    C(id='ilomantsi', after='lieksa', group_title='북카렐리아', ko='일로만치', en='Ilomantsi', native='Ilomantsi', lat=62.6713, lng=30.9283,
      blurb=['러시아 국경 가까운 핀란드 동쪽 끝의 정교회 마을. 칼레발라의 노래를 이어 온 룬 가수들의 언덕 마을과 목조 정교회가 있습니다.',
             'An Orthodox village near the Russian border in Finland’s far east, with a hill village of the rune singers who kept the Kalevala songs alive and a wooden Orthodox church.'],
      highlights=[
          H('파르페인바라 룬 가수 마을', 'Parppeinvaara', '칼레발라 시가를 전한 룬 가수들을 기리는 언덕 마을로, 카렐리아 집과 칸텔레 연주, 전통 음식이 있습니다.', 'A hilltop village honouring the rune singers who passed on the Kalevala poems, with Karelian houses, kantele music and local food.', 'Parppeinvaara',
            min=60, max=90, n=SUMMER),
          H('예언자 엘리야 정교회', 'Church of the Prophet Elijah', '1892년 지은 목조 정교회로, 숲속 묘지와 함께 호숫가 언덕에 있습니다.', 'A wooden Orthodox church of 1892 on a lakeside hill with its forest graveyard.', 'Ilomantsin Pyhän profeetta Elian kirkko',
            min=15, max=30, b='no', n=CHECK),
          H('하투바라', 'Hattuvaara', '핀란드와 EU의 가장 동쪽 마을로, 전쟁 박물관과 핀란드에서 가장 오래된 정교회 기도소가 있습니다.', 'The easternmost village of Finland and the EU, with a war museum and Finland’s oldest Orthodox chapel.', 'Hattuvaaran tsasouna',
            min=60, max=90, b='no', n=SUMMER, group=DAY),
      ],
      hubs=hubs([JOE], ["['Ilomantsin linja-autoasema', '일로만치 버스 정류장', '요엔수행|to Joensuu']"], None),
      itinerary={'days': [['', 1, 2]], 'trips': [['하투바라|Hattuvaara', 3]]},
      season='6~8월이 좋습니다.|June–August.',
      stay=village('요엔수', 'Joensuu', 'Joensuu', '버스로 약 1시간 15분입니다.', 'About 1 hr 15 min by bus.', '일로만치', 'Ilomantsi'),
      routes=R(('joensuu', 'ilomantsi', 'bus', 75, None)),
      transit=walk('마을은 걸어서 다니고, 하투바라는 차로 갑니다.', 'Walk the village; Hattuvaara by car.'),
      daytrips=[('joensuu', trip('ilomantsi', '버스로 약 1시간 15분. 룬 가수 마을과 목조 정교회를 봅니다.|About 1 hr 15 min by bus: the rune singers’ village and the wooden Orthodox church.'))]),
    # ——— Ostrobothnia ———
    C(id='kristinestad', after='jakobstad', group_title='포흐얀마', ko='크리스티넨카우풍키', en='Kristinestad', native='Kristinestad / Kristiinankaupunki', lat=62.2733, lng=21.3750,
      blurb=['1649년 세운 바닷가 목조 도시로, ‘느린 도시(치타슬로)’에 든 조용한 골목과 1700년 지은 목조 교회가 있습니다.',
             'A seaside wooden town founded in 1649, a Cittaslow member with quiet lanes and a wooden church of 1700.'],
      highlights=[
          H('목조 시가지', 'Wooden old town', '바둑판 골목에 알록달록한 목조 가옥이 이어지는 옛 시가지입니다.', 'A grid of lanes lined with colourful wooden houses.', 'Kristinestad torg',
            min=45, max=60, b='no', n=FREE),
          H('울리카 엘레오노라 교회', 'Ulrika Eleonora Church', '1700년에 지은 목조 교회로, 배 모형이 천장에 걸린 소박한 내부가 남아 있습니다.', 'A wooden church of 1700, its simple interior hung with votive ship models.', 'Ulrika Eleonora kyrka Kristinestad',
            min=15, max=30, b='no', n=SUMMER),
          H('레벨 상인 저택', 'Lebell Merchant House', '18~19세기 상인 가족의 집을 그대로 보존한 박물관입니다.', 'A museum keeping an 18th- and 19th-century merchant family’s home as it was.', 'Lebellska köpmansgården',
            min=30, max=45, n=SUMMER),
      ],
      hubs=hubs([VAA], ["['Kristinestad busstation', '크리스티넨카우풍키 버스 정류장', '바사·포리행|to Vaasa and Pori']"], None),
      itinerary={'days': [['', 1, 2, 3]]},
      season='6~8월이 좋습니다.|June–August.',
      stay=village('바사', 'Vaasa', 'Vaasa', '버스로 약 1시간 40분입니다.', 'About 1 hr 40 min by bus.', '크리스티넨카우풍키', 'Kristinestad'),
      routes=R(('vaasa', 'kristinestad', 'bus', 100, None)),
      transit=walk('마을은 걸어서 다닙니다.', 'Walk the town.'),
      daytrips=[('vaasa', trip('kristinestad', '버스로 약 1시간 40분. 목조 시가지와 1700년의 교회를 봅니다.|About 1 hr 40 min by bus: the wooden town and its church of 1700.'))]),
    # ——— Päijät-Häme ———
    C(id='heinola', after='lahti', group_title='패이얫해메', ko='헤이놀라', en='Heinola', native='Heinola', lat=61.2050, lng=26.0381,
      blurb=['강과 호수 사이의 작은 휴양 도시로, 다친 새를 돌보는 새 보호 공원과 팔각형 목조 교회, 능선 위 공원이 있습니다.',
             'A small resort town between river and lakes, with a sanctuary caring for injured birds, an octagonal wooden church and a ridge-top park.'],
      highlights=[
          H('헤이놀라 새 보호 공원', 'Heinola Bird Sanctuary', '다친 야생 새를 돌보는 곳으로, 부엉이와 맹금류를 가까이에서 볼 수 있습니다. 무료입니다.', 'A centre that cares for injured wild birds, where owls and birds of prey can be seen up close; free.', 'Heinolan lintutarha',
            min=30, max=45, b='no', n=FREE),
          H('헤이놀라 교회', 'Heinola Church', '1810년대에 지은 팔각형 목조 교회로, 따로 선 종탑이 있습니다.', 'An octagonal wooden church of the 1810s with a free-standing bell tower.', 'Heinolan kirkko',
            min=15, max=20, b='no', n=CHECK),
          H('하르유 공원', 'Harju Park', '시내 옆 능선 위 공원으로, 여름엔 야외 극장 공연이 열립니다.', 'A ridge-top park by the centre, with open-air theatre in summer.', 'Heinolan harju',
            min=30, max=45, b='no', n=FREE),
      ],
      hubs=hubs([HEL], ["['Heinolan linja-autoasema', '헤이놀라 버스터미널', '라티·헬싱키행|to Lahti and Helsinki']"], None),
      itinerary={'days': [['', 1, 2, 3]]},
      season='5~9월이 좋습니다.|May–September.',
      stay=village('라티', 'Lahti', 'Lahti', '버스로 약 35분입니다.', 'About 35 min by bus.', '헤이놀라', 'Heinola'),
      routes=R(('lahti', 'heinola', 'bus', 35, None)),
      transit=walk('시내는 걸어서 다닙니다.', 'Walk the town.'),
      daytrips=[('lahti', trip('heinola', '버스로 약 35분. 새 보호 공원과 팔각형 목조 교회를 봅니다.|About 35 min by bus: the bird sanctuary and the octagonal wooden church.'))]),
    # ——— North Ostrobothnia ———
    C(id='kalajoki', after='raahe', group_title='북포흐얀마', ko='칼라요키', en='Kalajoki', native='Kalajoki', lat=64.2600, lng=23.9486,
      blurb=['보스니아만의 해변 휴양지로, 모래 언덕이 이어지는 ‘칼라요키 모래톱’과 여름 휴양 마을이 유명합니다.',
             'A Gulf of Bothnia beach resort, known for the sand dunes of Kalajoki’s Hiekkasärkät and its summer holiday village.'],
      highlights=[
          H('히에카새르캣 모래 언덕', 'Hiekkasärkät dunes', '바닷가를 따라 모래 언덕과 넓은 해변이 이어지는 휴양지입니다.', 'A resort of sand dunes and wide beaches along the shore.', 'Kalajoen Hiekkasärkät',
            min=120, max=240, b='no', n=FREE),
          H('칼라요키 교회', 'Kalajoki Church', '강가의 18세기 교회로, 옛 시가지의 중심에 있습니다.', 'An 18th-century church by the river at the heart of the old town.', 'Kalajoen kirkko',
            min=15, max=20, b='no', n=CHECK),
          H('마칼라섬', 'Maakalla', '바다 위 작은 섬마을로, 여름에만 배가 다니고 목조 교회와 어부 오두막이 있습니다.', 'A tiny island village out at sea, with a wooden church and fishermen’s huts, reached by boat in summer only.', 'Maakalla',
            min=240, max=360, b='no', n='여름(7월 위주)에만 배가 다닙니다.|Boats run only in summer, mainly in July.', group=DAY),
      ],
      hubs=hubs([OUL, "['Kokkola-Pietarsaari (KOK)', '코콜라·피에타르사리 공항 (KOK)']"], ["['Kalajoen linja-autoasema', '칼라요키 버스 정류장', '오울루·코콜라행|to Oulu and Kokkola']"], None),
      itinerary={'days': [['', 1, 2]], 'trips': [['마칼라섬|Maakalla', 3]]},
      season='6~8월이 좋습니다.|June–August.',
      stay=town('히에카새르캣', 'Hiekkasärkät', 'Kalajoen Hiekkasärkät', '해변과 휴양 시설이 모여 있습니다.|Beside the beach and holiday facilities.'),
      routes=R(('oulu', 'kalajoki', 'bus', 120, None), ('kokkola', 'kalajoki', 'bus', 60, None)),
      transit=walk('해변과 시내 사이는 버스나 자전거로 다닙니다.', 'Bus or cycle between the beach and the town.', ('walk', 'bike', 'bus')),
      daytrips=[]),
    # ——— Kainuu ———
    C(id='kuhmo', after='kajaani', group_title='카이누', ko='쿠모', en='Kuhmo', native='Kuhmo', lat=64.1250, lng=29.5167,
      blurb=['러시아 국경 가까운 숲의 마을. 칼레발라와 카렐리아 문화를 다루는 유민케코와 7월의 실내악 축제, 숲속 곰 관찰로 유명합니다.',
             'A forest town near the Russian border, known for Juminkeko’s Kalevala and Karelian culture, its July chamber music festival and bear watching in the woods.'],
      highlights=[
          H('유민케코', 'Juminkeko', '칼레발라와 카렐리아 문화를 소개하는 문화 센터로, 큰 통나무 건물에 있습니다.', 'A centre for the Kalevala and Karelian culture, in a large log building.', 'Juminkeko',
            min=45, max=60, n=CHECK),
          H('쿠모 아트 센터', 'Kuhmo Arts Centre', '목재로 지은 공연장으로, 매년 7월 쿠모 실내악 축제가 열립니다.', 'A timber concert hall, home of the Kuhmo Chamber Music festival every July.', 'Kuhmo-talo',
            min=20, max=30, b='no', n=CHECK),
          H('곰 관찰', 'Bear watching', '국경 숲의 은신 오두막에서 밤새 야생 불곰과 늑대를 기다리는 투어입니다.', 'Tours that wait through the night in forest hides near the border for wild brown bears and wolves.', 'Kuhmo bear watching',
            min=600, max=900, b='req', n='4~9월에 운영하며 예약해야 합니다.|Run April–September; booking required.', group=DAY),
      ],
      hubs=hubs([KAJ, OUL], ["['Kuhmon linja-autoasema', '쿠모 버스터미널', '카야니행|to Kajaani']"], None),
      itinerary={'days': [['', 1, 2]], 'trips': [['곰 관찰|Bear watching', 3]]},
      season='6~8월이 좋습니다. 실내악 축제는 7월, 곰 관찰은 4~9월입니다.|June–August; the chamber music festival is in July, bear watching April–September.',
      stay=town('쿠모 시내', 'Kuhmo centre', 'Kuhmo', '유민케코와 아트 센터가 가깝습니다.|Near Juminkeko and the arts centre.'),
      routes=R(('kajaani', 'kuhmo', 'bus', 90, None)),
      transit=walk('마을은 걸어서 다니고, 곰 관찰은 투어 차량으로 갑니다.', 'Walk the town; bear-watching tours provide transport.'),
      daytrips=[]),
    # ——— Lapland ———
    C(id='sodankyla', after='levi', group_title='라플란드', ko='소단퀼레', en='Sodankylä', native='Sodankylä', lat=67.4167, lng=26.5833,
      blurb=['라플란드 한가운데의 마을로, 1689년 지은 목조 교회와 사미 화가 알라리에스토의 미술관이 있습니다. 6월엔 백야 영화제가 열립니다.',
             'A village in the heart of Lapland with a wooden church of 1689 and the gallery of the Lapland painter Alariesto; the Midnight Sun Film Festival is held in June.'],
      highlights=[
          H('소단퀼레 옛 교회', 'Sodankylä Old Church', '1689년 지은 핀란드에서 가장 오래된 목조 교회 가운데 하나로, 장식 없는 통나무 내부가 남아 있습니다.', 'Built in 1689, one of Finland’s oldest wooden churches, with its plain log interior intact.', 'Sodankylän vanha kirkko',
            min=15, max=30, b='no', n=SUMMER),
          H('안드레아스 알라리에스토 미술관', 'Andreas Alariesto Gallery', '라플란드의 옛 생활을 그린 화가 알라리에스토의 그림을 모은 미술관입니다.', 'A gallery of Andreas Alariesto’s paintings of old Lapland life.', 'Andreas Alariesto Galleria',
            min=30, max=45, n=CHECK),
          H('루오스토 자수정 광산', 'Lampivaara Amethyst Mine', '루오스토 언덕 위의 자수정 광산으로, 직접 자수정을 찾아볼 수 있습니다.', 'An amethyst mine on a fell near Luosto, where you can dig for a stone of your own.', 'Lampivaara Amethyst Mine',
            min=120, max=180, n=CHECK, group=DAY),
      ],
      hubs=hubs([RVN, KTT], ["['Sodankylän linja-autoasema', '소단퀼레 버스 정류장', '로바니에미·이발로행|to Rovaniemi and Ivalo']"], None),
      itinerary={'days': [['', 1, 2]], 'trips': [['루오스토 자수정 광산|Lampivaara Amethyst Mine', 3]]},
      season='6월 백야 영화제, 12~3월 오로라와 눈이 좋습니다.|June for the midnight-sun film festival; December–March for snow and northern lights.',
      stay=town('소단퀼레 마을', 'Sodankylä village', 'Sodankylä', '교회와 미술관이 걸어서 닿습니다.|The church and gallery on foot.'),
      routes=R(('rovaniemi', 'sodankyla', 'bus', 120, None), ('sodankyla', 'inari', 'bus', 150, None)),
      transit=walk('마을은 걸어서 다니고, 루오스토는 차로 갑니다.', 'Walk the village; Luosto by car.'),
      daytrips=[]),
    C(id='hetta', after='kilpisjarvi', group_title='라플란드', ko='헤타', en='Hetta (Enontekiö)', native='Hetta / Enontekiö', lat=68.3833, lng=23.6167,
      blurb=['에논테키외 마을 중심의 호숫가 마을로, 팔라스까지 이어지는 55km 트레일의 출발점이자 사미 문화가 남은 툰투리 라플란드의 관문입니다.',
             'The lakeside centre of Enontekiö, start of the 55 km trail to Pallas and gateway to Fell Lapland and its Sámi culture.'],
      highlights=[
          H('툰투리 라플란드 자연 센터', 'Fell Lapland Nature Centre', '팔라스–윌래스툰투리 국립공원의 북쪽 안내 센터로, 전시와 트레일 정보가 있습니다.', 'The northern visitor centre of Pallas-Yllästunturi National Park, with exhibitions and trail advice.', 'Tunturi-Lapin luontokeskus',
            min=45, max=60, b='no', n=CHECK),
          H('헤타–팔라스 트레일', 'Hetta–Pallas trail', '툰투리 능선을 따라 팔라스까지 55km 이어지는 핀란드의 대표 트레일로, 보통 3~4일 걷습니다.', 'Finland’s classic 55 km trail along the fells to Pallas, usually walked in three or four days.', 'Hetta-Pallas trail',
            min=240, max=480, b='no', n='여름(6월 말~9월)에 걷습니다. 오두막은 무료입니다.|Walked in summer (late June–September); the huts are free.'),
          H('에논테키외 교회', 'Enontekiö Church', '1952년 지은 교회로, 사미 생활을 담은 큰 제단 벽화가 있습니다.', 'A church of 1952 with a large altar fresco of Sámi life.', 'Enontekiön kirkko',
            min=15, max=20, b='no', n=SUMMER),
      ],
      hubs=hubs([ENF, KTT], ["['Hetta', '헤타 버스 정류장', '로바니에미·킬피스예르비행|to Rovaniemi and Kilpisjärvi']"], None),
      itinerary={'days': [['', 1, 3]], 'trips': [['헤타–팔라스 트레일|Hetta–Pallas trail', 2]]},
      season='6월 말~9월 트레일, 2~4월 스키와 오로라가 좋습니다.|Late June–September for the trail; February–April for skiing and northern lights.',
      stay=town('헤타 마을', 'Hetta village', 'Hetta', '자연 센터와 호숫가가 가깝습니다.|Near the nature centre and the lake.'),
      routes=R(('rovaniemi', 'hetta', 'bus', 330, None)),
      transit=walk('마을은 걸어서 다닙니다.', 'Walk the village.'),
      daytrips=[]),
    C(id='utsjoki', after='inari', group_title='라플란드', ko='우츠요키', en='Utsjoki', native='Utsjoki / Ohcejohka', lat=69.9078, lng=27.0264,
      blurb=['핀란드 최북단 마을로, 노르웨이와 맞닿은 연어의 강 테노강과 사미 사람들이 다수인 지역입니다. 깊은 협곡 케보가 가깝습니다.',
             'Finland’s northernmost municipality, where most people are Sámi, on the salmon river Teno along the Norwegian border, near the deep Kevo canyon.'],
      highlights=[
          H('우츠요키 교회와 교회 오두막', 'Utsjoki Church & church huts', '1853년 지은 교회 옆에 먼 데서 온 신자들이 묵던 작은 오두막들이 남아 있습니다.', 'A church of 1853 with the little huts where worshippers from far away once stayed.', 'Utsjoen kirkko',
            min=20, max=30, b='no', n=CHECK),
          H('케보 협곡', 'Kevo canyon', '케보 엄정 자연 보호 구역의 깊은 협곡으로, 63km 트레일이 이어집니다.', 'The deep canyon of the Kevo Strict Nature Reserve, followed by a 63 km trail.', 'Kevo Strict Nature Reserve',
            min=240, max=480, b='no', n='여름(6월 말~9월)에만 걷습니다.|Walked only in summer (late June–September).', group=DAY),
          H('테노강', 'Teno River', '노르웨이와 국경을 이루는 연어의 강으로, 다리 건너 노르웨이로 갈 수 있습니다.', 'The salmon river forming the border with Norway, crossed by a bridge into Norway.', 'Utsjoki bridge Teno',
            min=30, max=60, b='no', n=FREE),
      ],
      hubs=hubs([IVL], ["['Utsjoki', '우츠요키 버스 정류장', '이발로·로바니에미행|to Ivalo and Rovaniemi']"], None),
      itinerary={'days': [['', 1, 3]], 'trips': [['케보 협곡|Kevo canyon', 2]]},
      season='6~8월 백야, 9월 단풍(루스카), 12~3월 오로라가 좋습니다.|June–August for the midnight sun, September for autumn colours, December–March for northern lights.',
      stay=town('우츠요키 마을', 'Utsjoki village', 'Utsjoki', '교회와 강, 다리가 가깝습니다.|Near the church, river and bridge.'),
      routes=R(('inari', 'utsjoki', 'bus', 100, None)),
      transit=walk('마을은 걸어서 다니고, 케보는 차로 갑니다.', 'Walk the village; Kevo by car.'),
      daytrips=[]),
    C(id='salla', after='rovaniemi', group_title='라플란드', ko='살라', en='Salla', native='Salla', lat=66.8333, lng=28.6667,
      blurb=['러시아 국경 가까운 동부 라플란드의 마을. 2022년 생긴 살라 국립공원과 순록 공원, 전쟁과 재건의 역사를 보여 주는 박물관이 있습니다.',
             'An eastern Lapland village near the Russian border, with Salla National Park (founded 2022), a reindeer park and a museum of the war and rebuilding.'],
      highlights=[
          H('살라 국립공원', 'Salla National Park', '2022년 지정된 국립공원으로, 툰투리 언덕과 오래된 숲 사이로 트레일이 이어집니다. 겨울엔 스키장이 엽니다.', 'A national park created in 2022, with trails among fells and old forest; in winter there is a ski resort.', 'Sallan kansallispuisto',
            min=180, max=300, b='no', n=FREE),
          H('살라 순록 공원', 'Salla Reindeer Park', '순록에게 먹이를 주고 썰매를 타 보는 체험 농장입니다.', 'A farm where you can feed reindeer and try a sleigh ride.', 'Sallan Poropuisto',
            min=60, max=90, n=CHECK),
          H('살라 전쟁·재건 박물관', 'Salla Museum of War and Reconstruction', '겨울 전쟁으로 영토를 잃고 다시 일어선 살라의 역사를 보여 주는 박물관입니다.', 'A museum of how Salla lost land in the Winter War and rebuilt afterwards.', 'Sallan museo',
            min=45, max=60, n=CHECK),
      ],
      hubs=hubs([RVN], ["['Salla', '살라 버스 정류장', '로바니에미·케미예르비행|to Rovaniemi and Kemijärvi']"], None),
      itinerary={'days': [['', 2, 3]], 'trips': [['살라 국립공원|Salla National Park', 1]]},
      season='12~4월 눈과 오로라, 9월 단풍이 좋습니다.|December–April for snow and northern lights; September for autumn colours.',
      stay=town('살라 툰투리', 'Sallatunturi', 'Sallatunturi', '스키장과 국립공원 트레일이 가깝습니다.|Near the ski slopes and park trails.'),
      routes=R(('rovaniemi', 'salla', 'bus', 150, None)),
      transit=walk('마을과 스키장 사이는 차가 편합니다.', 'A car is easiest between the village and the fells.'),
      daytrips=[]),
    # ——— Åland ———
    C(id='eckero', after='mariehamn', group_title='올란드', ko='에케뢰', en='Eckerö', native='Eckerö', lat=60.2250, lng=19.5875,
      blurb=['올란드 서쪽 끝 마을로, 스웨덴행 페리가 떠나고 1828년 지은 웅장한 우체국·세관 건물과 어촌 항구가 있습니다.',
             'Åland’s westernmost village, where ferries leave for Sweden, with a grand post and customs house of 1828 and a fishing harbour.'],
      highlights=[
          H('우체국·세관 건물', 'Post and Customs House', '1828년 러시아 제국이 서쪽 국경에 위엄 있게 지은 건물로, 옛 우편 항로 박물관과 카페가 있습니다.', 'A stately building put up in 1828 on the Russian Empire’s western edge, with a museum of the old mail route and a café.', 'Post- och tullhuset Eckerö',
            min=45, max=60, n=SUMMER),
          H('케링순드 어촌', 'Käringsund', '빨간 보트 창고가 늘어선 작은 어촌 항구로, 여름엔 사냥·어업 박물관이 엽니다.', 'A small fishing harbour lined with red boathouses, with a hunting and fishing museum in summer.', 'Käringsund',
            min=30, max=45, b='no', n=FREE),
          H('에케뢰 교회', 'Eckerö Church', '13세기 무렵 지은 중세 돌 교회입니다.', 'A medieval stone church from around the 13th century.', 'Eckerö kyrka',
            min=15, max=20, b='no', n=SUMMER),
      ],
      hubs=hubs([MHQ], ["['Eckerö', '에케뢰 버스 정류장', '마리에함행|to Mariehamn']"], None,
                ["['Eckerö hamn (Storby)', '에케뢰 항구', '스웨덴 그리슬레함행 페리|ferries to Grisslehamn, Sweden']"]),
      itinerary={'days': [['', 1, 2, 3]]},
      season='6~8월이 좋습니다. 박물관은 여름에 엽니다.|June–August, when the museums are open.',
      stay=village('마리에함', 'Mariehamn', 'Mariehamn', '버스로 약 40분입니다.', 'About 40 min by bus.', '에케뢰', 'Eckerö'),
      routes=R(('mariehamn', 'eckero', 'bus', 40, None)),
      transit=walk('마을은 걷거나 자전거로 다닙니다.', 'Walk or cycle around the village.', ('walk', 'bike', 'bus')),
      daytrips=[('mariehamn', trip('eckero', '버스로 약 40분. 1828년의 우체국·세관 건물과 어촌 항구를 봅니다.|About 40 min by bus: the post and customs house of 1828 and the fishing harbour.'))]),
]


if __name__ == '__main__':
    own = []
    for c in CITIES:
        own += c['daytrips']
        c['daytrips'] = []
    T.CITIES = CITIES
    T.main()
    for base, entry in own:
        add_trip(f"'{base}'" if '-' in base else base, entry)
    print(len(CITIES), 'cities')
