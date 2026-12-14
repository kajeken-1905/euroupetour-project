#!/usr/bin/env python3
"""Sweden batch 2 (2026-12-13, user approved): canals, castles and the far north — Trosa, Söderköping, Motala, Eksjö,
Borgholm, Båstad, Lidköping, Kungälv, Strömstad, Sunne, Sala, Hudiksvall, Örnsköldsvik and Haparanda.
Each town goes after its neighbour in its county group. Kalmar's Öland entry becomes Borgholm's castle.

Sources: English and Swedish Wikipedia for facts (Tullgarn Palace; Göta Canal opened 1832 and Baltzar von Platen's
grave in Motala; Eksjö wooden town; Borgholm Castle ruin and Solliden; Agricultural Landscape of Southern Öland UNESCO
2000; Norrviken Gardens; Hovs hallar; Läckö Castle on Lake Vänern; Bohus Fortress from 1308; Kosterhavet national park
2009; Mårbacka, Selma Lagerlöf's home; Rottneros Park; Sala Silver Mine; Decorated Farmhouses of Hälsingland UNESCO
2012, Kristofers in Delsbo; Trysunda; Kukkolaforsen; Haparanda–Tornio twin towns). Town coordinates from Wikipedia.
Travel times are the usual SJ, regional train, bus and ferry times. Run once, after batch 1."""
import add_daytrip_places3 as T
import add_es_b1_cities as ES
from add_daytrip_places3 import trip, village
from add_fr_b1_cities import H, add_trip
from add_it_b1_cities import hubs
from add_se_b1_cities import ARN, CHECK, CPH, FREE, GOT, NRK, NYO, SDL, SUMMER, VF, C, R, town, walk

LPI = "['Linköping City (LPI)', '린셰핑 공항 (LPI)']"
JKG = "['Jönköping (JKG)', '옌셰핑 공항 (JKG)']"
KLR = "['Kalmar Öland (KLR)', '칼마르·욀란드 공항 (KLR)']"
AGH = "['Ängelholm-Helsingborg (AGH)', '엥엘홀름·헬싱보리 공항 (AGH)']"
KSD = "['Karlstad (KSD)', '칼스타드 공항 (KSD)']"
VST = "['Stockholm Västerås (VST)', '스톡홀름 베스테로스 공항 (VST)']"
OER = "['Örnsköldsvik Gideå (OER)', '외른셸스비크 공항 (OER)']"
LLA = "['Luleå (LLA)', '룰레오 공항 (LLA)']"

MOVED = {'kalmar-h4': 'borgholm-h1'}
ITIN = [("  kalmar: { days: [['', 1, 2, 3]], trips: [['욀란드섬|Öland', 4], ['유리 왕국|Kingdom of Crystal', 5]] },",
         "  kalmar: { days: [['', 1, 2, 3]], trips: [['유리 왕국|Kingdom of Crystal', 5]] },")]

SO, OG, JO, KA, SK, VG, VR, VM, GA, VN, NB = ('쇠데르만란드주', '외스테르예틀란드주', '옌셰핑주', '칼마르주', '스코네주',
                                              '베스트라예탈란드주', '베름란드주', '베스트만란드주', '예블레보리주',
                                              '베스테르노를란드주', '노르보텐주')

CITIES = [
    # ——— Södermanland ———
    C(id='trosa', after='mariefred', group_title=SO, ko='트로사', en='Trosa', native='Trosa', lat=58.8963, lng=17.5497,
      blurb=['강을 따라 빨갛고 노란 목조 가옥이 늘어선 바닷가 작은 도시로, ‘세상의 끝’이라는 별명이 있습니다. 근처에 왕실 여름 궁전 툴가른이 있습니다.',
             'A small seaside town of red and yellow wooden houses along its river, nicknamed “the end of the world”, near the royal summer palace of Tullgarn.'],
      highlights=[
          H('트로사 강변 옛 마을', 'Trosa riverside old town', '트로사강 양쪽으로 목조 가옥과 작은 다리, 광장이 이어지고 강 끝에 항구가 있습니다.', 'Wooden houses, little bridges and the square along both banks of the Trosa river, ending at the harbour.', 'Trosa torg',
            min=60, max=90, b='no', n=FREE),
          H('툴가른 궁전', 'Tullgarn Palace', '바닷가 공원 속 18세기 궁전으로, 구스타브 5세 왕의 여름 별장이었습니다. 실내는 여름에만 엽니다.', 'An 18th-century palace in a seaside park, once King Gustaf V’s summer retreat; the interiors open in summer only.', 'Tullgarns slott',
            min=60, max=90, n=SUMMER),
      ],
      hubs=hubs([NYO, ARN], ["['Trosa busstation', '트로사 버스 정류장', '베스테르얀네역·스톡홀름행|to Vagnhärad station and Stockholm']"], None),
      itinerary={'days': [['', 1]], 'trips': [['툴가른 궁전|Tullgarn Palace', 2]]},
      season='5~9월이 좋습니다.|May–September.',
      stay=village('스톡홀름', 'Stockholm', 'Stockholm', '기차와 버스로 약 1시간 15분입니다.', 'About 1 hr 15 min by train and bus.', '트로사', 'Trosa'),
      routes=R(('stockholm', 'trosa', 'train', 75, '바그네라드역에서 버스|bus from Vagnhärad'), ('nykoping', 'trosa', 'bus', 40, None)),
      transit=walk('마을은 걸어서 다닙니다.', 'Walk the town.'),
      daytrips=[]),
    # ——— Östergötland ———
    C(id='soderkoping', after='norrkoping', group_title=OG, ko='쇠데르셰핑', en='Söderköping', native='Söderköping', lat=58.4812, lng=16.3236,
      blurb=['예타 운하가 발트해로 나가기 직전의 중세 도시. 운하 갑문 옆 아이스크림 가게와 목조 골목, 운하를 내려다보는 람운데르 언덕이 있습니다.',
             'A medieval town just before the Göta Canal reaches the Baltic, with ice-cream kiosks by the locks, wooden lanes and the Ramunder hill above the canal.'],
      highlights=[
          H('예타 운하 갑문', 'Göta Canal locks', '여름이면 배들이 줄지어 갑문을 지나고, 운하를 따라 산책로와 카페가 이어집니다.', 'Boats queue through the locks in summer, with towpaths and cafés along the canal.', 'Göta kanal Söderköping',
            min=45, max=90, b='no', n=FREE),
          H('람운데르 언덕', 'Ramunderberget', '운하 옆 바위 언덕으로, 꼭대기에서 도시와 운하가 내려다보입니다.', 'A rocky hill beside the canal with a view over the town and the water from the top.', 'Ramunderberget',
            min=30, max=45, b='no', n=FREE),
          H('성 라우렌티우스 교회', 'St Laurentii Church', '13세기 벽돌 교회로, 옆에 나무 종탑이 따로 서 있습니다.', 'A 13th-century brick church with a separate wooden bell tower beside it.', 'S:t Laurentii kyrka Söderköping',
            min=15, max=20, b='no', n=FREE),
      ],
      hubs=hubs([NRK, LPI], ["['Söderköping busstation', '쇠데르셰핑 버스 정류장', '노르셰핑행|to Norrköping']"], None),
      itinerary={'days': [['', 3, 1, 2]]},
      season='운하에 배가 다니는 5~9월이 좋습니다.|May–September, when boats are on the canal.',
      stay=town('운하 주변 옛 마을', 'Old town by the canal', 'Söderköping', '갑문과 광장, 언덕이 걸어서 닿습니다.|The locks, square and hill on foot.'),
      routes=R(('norrkoping', 'soderkoping', 'bus', 25, None)),
      transit=walk('마을과 운하는 걸어서 다닙니다.', 'Walk the town and the canal.', ('walk', 'bus', 'bike')),
      daytrips=[('norrkoping', trip('soderkoping', '버스로 약 25분. 예타 운하 갑문과 중세 목조 마을을 봅니다.|About 25 min by bus: the Göta Canal locks and the medieval wooden town.'))]),
    C(id='motala', after='soderkoping', group_title=OG, ko='모탈라', en='Motala', native='Motala', lat=58.5371, lng=15.0365,
      blurb=['베테른 호숫가의 운하 도시로, 예타 운하를 설계한 발차르 폰 플라텐이 운하 옆에 잠들어 있습니다. 옛 장거리 라디오 송신소 박물관과 자동차 박물관이 있습니다.',
             'A canal town on Lake Vättern, where Göta Canal’s creator Baltzar von Platen lies buried beside his canal, with a radio museum in the old long-wave station and a motor museum.'],
      highlights=[
          H('예타 운하와 폰 플라텐의 무덤', 'Göta Canal & von Platen’s grave', '운하가 베테른 호수로 들어가는 항구 옆에 운하를 만든 폰 플라텐의 무덤이 있습니다.', 'Where the canal meets Lake Vättern, beside the harbour, lies the grave of Baltzar von Platen, who built it.', 'Platengraven Motala',
            min=30, max=60, b='no', n=FREE),
          H('모탈라 자동차 박물관', 'Motala Motor Museum', '옛 자동차와 오토바이, 라디오와 생활용품을 시대별로 꾸며 놓은 박물관입니다.', 'Vintage cars, motorcycles, radios and household things arranged by decade.', 'Motala Motormuseum',
            min=60, max=90, n=CHECK),
          H('스웨덴 라디오 박물관', 'Swedish Radio Museum', '1927년 세운 장거리 라디오 송신소에 있는 라디오 박물관입니다.', 'A radio museum at the long-wave transmitter station built in 1927.', 'Sveriges Radiomuseum Motala',
            min=45, max=60, n=SUMMER),
      ],
      hubs=hubs([LPI], ["['Motala resecentrum', '모탈라 버스터미널']"], ["['Motala C', '모탈라 중앙역', '미엘뷔·외레브로행|trains to Mjölby and Örebro']"]),
      itinerary={'days': [['', 1, 2, 3]]},
      season='운하에 배가 다니는 5~9월이 좋습니다.|May–September, when boats are on the canal.',
      stay=town('모탈라 시내', 'Motala centre', 'Motala', '역과 항구, 운하가 걸어서 닿습니다.|The station, harbour and canal on foot.'),
      routes=R(('linkoping', 'motala', 'train', 40, None), ('vadstena', 'motala', 'bus', 20, None)),
      transit=walk('시내와 운하는 걸어서나 자전거로 다닙니다.', 'Walk or cycle the town and canal.', ('walk', 'bus', 'bike')),
      daytrips=[]),
    # ——— Jönköping County ———
    C(id='eksjo', after='jonkoping', group_title=JO, ko='엑셰', en='Eksjö', native='Eksjö', lat=57.6664, lng=14.9718,
      blurb=['큰불을 피해 17~19세기 목조 가옥이 고스란히 남은 스몰란드의 나무 도시. 근처 숲속엔 깊게 갈라진 바위 협곡 스쿠루가타가 있습니다.',
             'A wooden town in Småland that escaped the great fires, keeping its 17th- to 19th-century timber houses, with the deep rock cleft of Skurugata in the forest nearby.'],
      highlights=[
          H('엑셰 목조 옛 마을', 'Eksjö wooden old town', '광장 남쪽 포른스타덴에 17세기 목조 가옥과 마당이 골목마다 남아 있습니다.', 'In Fornstaden, south of the square, lanes of 17th-century wooden houses and courtyards survive.', 'Eksjö museum',
            min=60, max=90, b='no', n=FREE),
          H('스쿠루가타 협곡', 'Skurugata ravine', '숲속 바위가 길게 갈라진 약 800m 협곡으로, 바위 사이를 걸어서 지납니다.', 'A cleft in the forest rock about 800 m long, walked between its sheer walls.', 'Skurugata naturreservat',
            min=60, max=90, b='no', n=FREE),
      ],
      hubs=hubs([JKG], ["['Eksjö resecentrum', '엑셰 버스터미널']"], ["['Eksjö', '엑셰역', '네셰·옌셰핑행|trains to Nässjö and Jönköping']"]),
      itinerary={'days': [['', 1]], 'trips': [['스쿠루가타|Skurugata', 2]]},
      season='5~9월이 좋습니다.|May–September.',
      stay=town('목조 옛 마을 주변', 'Around the wooden old town', 'Eksjö', '역과 광장, 옛 마을이 걸어서 닿습니다.|The station, square and old town on foot.'),
      routes=R(('jonkoping', 'eksjo', 'train', 50, '네셰 환승|change at Nässjö')),
      transit=walk('옛 마을은 걸어서 다니고, 협곡까진 차나 자전거로 갑니다.', 'Walk the old town; drive or cycle to the ravine.', ('walk', 'bike', 'taxi')),
      daytrips=[('jonkoping', trip('eksjo', '기차로 약 50분. 17세기 목조 가옥이 남은 나무 도시를 봅니다.|About 50 min by train: a town of 17th-century timber houses.'))]),
    # ——— Kalmar County ———
    C(id='borgholm', after='kalmar', group_title=KA, ko='보리홀름', en='Borgholm', native='Borgholm', lat=56.8792, lng=16.6553,
      blurb=['욀란드섬의 중심 마을로, 거대한 성터와 왕실 여름 별궁 솔리덴이 있습니다. 섬 남쪽엔 유네스코 세계유산인 석회암 평원 알바레트가 펼쳐집니다.',
             'Öland’s main town, with a vast castle ruin and Solliden, the royal summer villa; the island’s south holds the UNESCO-listed limestone plain of the Alvar.'],
      highlights=[
          H('보리홀름 성터', 'Borgholm Castle', '바위 언덕 위에 선 17세기 성의 거대한 폐허로, 안의 박물관과 성벽을 걸어서 둘러봅니다.', 'The colossal ruin of a 17th-century castle on a limestone ridge; walk the walls and the museum inside.', 'Borgholms slottsruin',
            min=60, max=90, n=SUMMER),
          H('솔리덴 궁전 정원', 'Solliden Palace gardens', '스웨덴 왕실의 여름 별궁으로, 여름엔 정원과 전시를 볼 수 있습니다.', 'The Swedish royal family’s summer villa; its gardens and exhibitions open in summer.', 'Sollidens slott',
            min=60, max=90, n=SUMMER),
          H('스토라 알바레트', 'Stora Alvaret', '욀란드 남쪽의 석회암 평원으로, 유네스코 세계유산 ‘남부 욀란드 농업 경관’의 중심입니다.', 'The limestone plain of southern Öland, heart of the UNESCO-listed Agricultural Landscape of Southern Öland.', 'Stora Alvaret',
            min=120, max=240, b='no', n=FREE),
      ],
      hubs=hubs([KLR], ["['Borgholm busstation', '보리홀름 버스 정류장', '칼마르행 버스(욀란드 다리 경유)|buses to Kalmar over the Öland Bridge']"], None),
      itinerary={'days': [['', 1, 2]], 'trips': [['스토라 알바레트|Stora Alvaret', 3]]},
      season='5~9월이 좋고, 여름 휴가철엔 섬이 붐빕니다.|May–September; the island is busy in the summer holidays.',
      stay=town('보리홀름 시내', 'Borgholm centre', 'Borgholm', '항구와 식당, 성터가 가깝습니다.|Near the harbour, restaurants and castle ruin.'),
      routes=R(('kalmar', 'borgholm', 'bus', 50, '욀란드 다리|over the Öland Bridge')),
      transit=walk('마을은 걸어서 다니고, 섬은 버스나 자전거로 돕니다.', 'Walk the town; tour the island by bus or bike.', ('walk', 'bus', 'bike')),
      daytrips=[('kalmar', trip('borgholm', '버스로 약 50분. 욀란드 다리를 건너 보리홀름 성터를 봅니다.|About 50 min by bus over the Öland Bridge: the Borgholm Castle ruin.'))]),
    # ——— Skåne ———
    C(id='bastad', after='kristianstad', group_title=SK, ko='보스타드', en='Båstad', native='Båstad', lat=56.4264, lng=12.8514,
      blurb=['라홀름 만 가의 휴양 마을로, 여름 테니스 대회로 유명합니다. 바다를 내려다보는 노르비켄 정원과 뷔에르 반도의 바다 절벽 호브스 할라르가 있습니다.',
             'A resort village on Laholm Bay, famous for its summer tennis tournament, with the Norrviken Gardens above the sea and the coastal cliffs of Hovs hallar on the Bjäre peninsula.'],
      highlights=[
          H('노르비켄 정원', 'Norrviken Gardens', '바다를 내려다보는 언덕에 이탈리아식·일본식 등 여러 양식으로 꾸민 정원입니다.', 'Gardens laid out in Italian, Japanese and other styles on a hillside above the sea.', 'Norrvikens trädgårdar',
            min=60, max=120, n=SUMMER),
          H('호브스 할라르', 'Hovs hallar', '붉은 바위 절벽이 바다로 떨어지는 자연 보호 구역으로, 해안 산책로가 이어집니다.', 'A nature reserve of red rock cliffs dropping to the sea, with a coastal path.', 'Hovs hallar',
            min=60, max=120, b='no', n=FREE),
          H('보스타드 항구', 'Båstad harbour', '요트 항구와 해변 산책로로, 여름엔 테니스 대회와 함께 붐빕니다.', 'The yacht harbour and beach promenade, busy in summer around the tennis tournament.', 'Båstad hamn',
            min=30, max=60, b='no', n=FREE),
      ],
      hubs=hubs([AGH, CPH], ["['Båstad busstation', '보스타드 버스 정류장']"], ["['Båstad', '보스타드역', '말뫼·예테보리행|trains to Malmö and Gothenburg']"]),
      itinerary={'days': [['', 3, 1]], 'trips': [['호브스 할라르|Hovs hallar', 2]]},
      season='6~8월이 좋고, 7월엔 테니스 대회로 숙소가 빨리 찹니다.|June–August; rooms fill fast during the July tennis tournament.',
      stay=town('보스타드 항구 주변', 'Around Båstad harbour', 'Båstad', '항구와 해변, 식당이 가깝습니다.|Near the harbour, beach and restaurants.'),
      routes=R(('malmo', 'bastad', 'train', 75, None), ('gothenburg', 'bastad', 'train', 120, None), ('helsingborg', 'bastad', 'train', 35, None)),
      transit=walk('마을은 걸어서 다니고, 호브스 할라르는 차나 자전거로 갑니다.', 'Walk the village; drive or cycle to Hovs hallar.', ('walk', 'bus', 'bike')),
      daytrips=[('helsingborg', trip('bastad', '기차로 약 35분. 바다 정원과 붉은 바위 절벽 해안을 봅니다.|About 35 min by train: seaside gardens and red rock cliffs.'))]),
    # ——— Västra Götaland ———
    C(id='lidkoping', after='trollhattan', group_title=VG, ko='리드셰핑', en='Lidköping', native='Lidköping', lat=58.5052, lng=13.1577,
      blurb=['스웨덴에서 가장 큰 호수 베네른 가의 도시. 호수로 튀어나온 곶 위에 17세기 레쾨 성이 서 있고, 도자기 회사 뢰르스트란드의 박물관이 있습니다.',
             'A town on Lake Vänern, Sweden’s largest lake, with the 17th-century Läckö Castle on a point in the lake and the Rörstrand porcelain museum.'],
      highlights=[
          H('레쾨 성', 'Läckö Castle', '베네른 호수로 튀어나온 곶 위의 하얀 바로크 성으로, 여름엔 전시와 정원을 엽니다.', 'A white Baroque castle on a point in Lake Vänern, with exhibitions and gardens open in summer.', 'Läckö slott',
            min=90, max=120, n=SUMMER),
          H('뢰르스트란드 박물관', 'Rörstrand Museum', '1726년 시작한 스웨덴 도자기 회사 뢰르스트란드의 그릇을 시대별로 보여 줍니다.', 'Tableware from Rörstrand, the Swedish porcelain maker founded in 1726, shown era by era.', 'Rörstrand Museum Lidköping',
            min=45, max=60, n=CHECK),
          H('킨네쿨레', 'Kinnekulle', '평평한 평야 위로 솟은 테이블 모양의 산으로, 석회암 계단과 꽃밭, 전망대가 있습니다.', 'A table mountain rising from the plain, with limestone terraces, wildflower meadows and a lookout tower.', 'Kinnekulle',
            min=120, max=240, b='no', n=FREE),
      ],
      hubs=hubs([GOT], ["['Lidköping resecentrum', '리드셰핑 버스터미널']"], ["['Lidköping', '리드셰핑역', '헤레루비·예테보리행|trains to Herrljunga and Gothenburg']"]),
      itinerary={'days': [['', 2]], 'trips': [['레쾨 성|Läckö Castle', 1], ['킨네쿨레|Kinnekulle', 3]]},
      season='레쾨 성이 문을 여는 5~9월이 좋습니다.|May–September, when Läckö Castle is open.',
      stay=town('리드셰핑 시내', 'Lidköping centre', 'Lidköping', '역과 광장이 가깝고, 레쾨 성까지는 버스로 약 30분입니다.|Near the station and square; Läckö is about 30 min by bus.'),
      routes=R(('gothenburg', 'lidkoping', 'train', 105, None), ('trollhattan', 'lidkoping', 'bus', 70, None)),
      transit=walk('시내는 걸어서 다니고, 레쾨 성은 여름 버스로 갑니다.', 'Walk the centre; summer buses run to Läckö.'),
      daytrips=[]),
    C(id='kungalv', after='marstrand', group_title=VG, ko='쿵엘브', en='Kungälv', native='Kungälv', lat=57.8708, lng=11.9805,
      blurb=['예테보리 북쪽 강가의 작은 도시로, 1308년부터 쌓은 거대한 보후스 요새 터가 강 위에 솟아 있습니다. 강변 옛 거리엔 목조 가옥이 남아 있습니다.',
             'A small river town north of Gothenburg, overlooked by the vast ruin of Bohus Fortress, begun in 1308, with wooden houses along its old street.'],
      highlights=[
          H('보후스 요새', 'Bohus Fortress', '1308년 노르웨이 왕이 쌓기 시작한 요새로, 둥근 탑 ‘아버지의 탑’에 오르면 강과 도시가 보입니다.', 'A fortress begun by the Norwegian king in 1308; climb the round “Father’s Tower” for a view over the river and town.', 'Bohus fästning',
            min=60, max=90, n=SUMMER),
          H('쿵엘브 교회와 옛 거리', 'Kungälv Church & old street', '17세기 목조 교회 안의 화려한 천장 그림과 베스트라 거리의 목조 가옥들입니다.', 'A 17th-century timber church with a richly painted ceiling, and the wooden houses of Västra gatan.', 'Kungälvs kyrka',
            min=30, max=45, b='no', n=FREE),
      ],
      hubs=hubs([GOT], ["['Kungälvs resecentrum', '쿵엘브 버스터미널', '예테보리행 급행버스|express buses to Gothenburg']"], None),
      itinerary={'days': [['', 1, 2]]},
      season='요새가 문을 여는 5~9월이 좋습니다.|May–September, when the fortress is open.',
      stay=village('예테보리', 'Gothenburg', 'Gothenburg', '버스로 약 25분입니다.', 'About 25 min by bus.', '쿵엘브', 'Kungälv'),
      routes=R(('gothenburg', 'kungalv', 'bus', 25, None)),
      transit=walk('요새와 옛 거리는 걸어서 다닙니다.', 'Walk to the fortress and old street.'),
      daytrips=[('gothenburg', trip('kungalv', '버스로 약 25분. 강 위의 보후스 요새와 목조 교회를 봅니다.|About 25 min by bus: Bohus Fortress above the river and the timber church.'))]),
    C(id='stromstad', after='kungalv', group_title=VG, ko='스트룀스타드', en='Strömstad', native='Strömstad', lat=58.9390, lng=11.1724,
      blurb=['노르웨이 국경 가까운 서해안 끝의 항구 도시로, 스웨덴 첫 해양 국립공원 코스테르하베트의 섬들로 가는 배가 떠납니다.',
             'A harbour town at the end of the west coast near Norway, where boats leave for the islands of Kosterhavet, Sweden’s first marine national park.'],
      highlights=[
          H('코스테르 섬', 'Koster Islands', '해양 국립공원 코스테르하베트의 섬으로, 자동차가 없어 자전거와 걸어서 바위 해안을 돕니다.', 'Car-free islands in the Kosterhavet marine national park, explored on foot or by bike along rocky shores.', 'Koster',
            min=240, max=420, b='no', n='스트룀스타드에서 배로 약 45분입니다.|About 45 min by boat from Strömstad.'),
          H('스트룀스타드 항구', 'Strömstad harbour', '해산물 가게와 식당이 늘어선 항구로, 새우와 랍스터가 유명합니다.', 'The harbour lined with seafood shops and restaurants, known for prawns and lobster.', 'Strömstad hamn',
            min=45, max=60, b='no', n=FREE),
      ],
      hubs=hubs([GOT], ["['Strömstad busstation', '스트룀스타드 버스 정류장', '오슬로·예테보리행|to Oslo and Gothenburg']"],
                ["['Strömstad', '스트룀스타드역', '예테보리행|trains to Gothenburg']"],
                ["['Strömstad hamn', '스트룀스타드 항구', '코스테르행 배 · 노르웨이 산데피오르행 페리|boats to Koster; ferries to Sandefjord, Norway']"]),
      itinerary={'days': [['', 2]], 'trips': [['코스테르 섬|Koster Islands', 1]]},
      season='6~8월이 가장 좋습니다.|June–August is best.',
      stay=town('항구 주변', 'Around the harbour', 'Strömstad', '역과 항구, 섬으로 가는 배가 가깝습니다.|Near the station, harbour and island boats.'),
      routes=R(('gothenburg', 'stromstad', 'train', 165, None), ('stromstad', 'sandefjord', 'ferry', 150, None)),
      transit=walk('시내는 걸어서 다니고, 섬엔 배로 갑니다.', 'Walk the town; take the boat to the islands.', ('walk', 'ferry', 'bike')),
      daytrips=[]),
    # ——— Värmland ———
    C(id='sunne', after='karlstad', group_title=VR, ko='순네', en='Sunne', native='Sunne', lat=59.8372, lng=13.1431,
      blurb=['프뤼켄 호숫가의 마을로, 노벨 문학상을 받은 첫 여성 작가 셀마 라겔뢰프의 집 모르바카와 조각 공원이 있는 로트네로스 정원이 가깝습니다.',
             'A village on Lake Fryken near Mårbacka, home of Selma Lagerlöf, the first woman to win the Nobel Prize in Literature, and the sculpture gardens of Rottneros.'],
      highlights=[
          H('모르바카', 'Mårbacka', '셀마 라겔뢰프가 태어나고 다시 사들여 살았던 저택으로, 그가 살던 모습 그대로 안내 관람합니다.', 'The manor where Selma Lagerlöf was born and later bought back; guided tours show it as she lived in it.', 'Mårbacka',
            min=60, max=90, b='rec', n=SUMMER),
          H('로트네로스 정원', 'Rottneros Park', '호숫가 저택 정원에 북유럽 조각가들의 작품이 놓인 조각 공원입니다.', 'Manor gardens by the lake set with works by Nordic sculptors.', 'Rottneros Park',
            min=60, max=120, n=SUMMER),
      ],
      hubs=hubs([KSD], ["['Sunne busstation', '순네 버스 정류장']"], ["['Sunne', '순네역', '칼스타드행|trains to Karlstad']"]),
      itinerary={'days': [['', 2]], 'trips': [['모르바카|Mårbacka', 1]]},
      season='모르바카와 정원이 문을 여는 6~8월이 좋습니다.|June–August, when Mårbacka and the gardens are open.',
      stay=town('순네 마을', 'Sunne village', 'Sunne', '역과 호숫가가 가깝습니다.|Near the station and the lake.'),
      routes=R(('karlstad', 'sunne', 'train', 75, None)),
      transit=walk('마을은 걸어서 다니고, 모르바카와 정원은 차나 자전거로 갑니다.', 'Walk the village; drive or cycle to Mårbacka and the gardens.', ('walk', 'bike', 'taxi')),
      daytrips=[('karlstad', trip('sunne', '기차로 약 1시간 15분. 셀마 라겔뢰프의 집 모르바카를 봅니다.|About 1 hr 15 min by train: Mårbacka, Selma Lagerlöf’s home.'))]),
    # ——— Västmanland ———
    C(id='sala', after='vasteras', group_title=VM, ko='살라', en='Sala', native='Sala', lat=59.9203, lng=16.6061,
      blurb=['16~17세기 스웨덴의 부를 만든 은광 도시. 지하 155m 갱도의 호텔 방까지 있는 살라 은광을 걸어서 내려가 봅니다.',
             'The silver-mining town that made 16th- and 17th-century Sweden rich; walk down into the Sala Silver Mine, which even has a hotel room 155 m underground.'],
      highlights=[
          H('살라 은광', 'Sala Silver Mine', '15세기부터 은을 캔 광산으로, 안내를 따라 지하 갱도와 거대한 동굴을 걸어서 봅니다.', 'A silver mine worked from the 15th century; guided tours lead down through the shafts and great underground halls.', 'Sala Silvergruva',
            min=90, max=150, b='rec', n=CHECK),
          H('아구엘리 미술관', 'Aguéli Museum', '살라 출신 화가 이반 아구엘리의 작품을 모은 미술관입니다.', 'An art museum devoted to the Sala-born painter Ivan Aguéli.', 'Aguélimuseet Sala',
            min=45, max=60, n=CHECK),
      ],
      hubs=hubs([VST, ARN], ["['Sala resecentrum', '살라 버스터미널']"], ["['Sala', '살라역', '웁살라·베스테로스·스톡홀름행|trains to Uppsala, Västerås and Stockholm']"]),
      itinerary={'days': [['', 2]], 'trips': [['살라 은광|Sala Silver Mine', 1]]},
      season='1년 내내 갈 수 있고, 광산 안은 늘 약 6~7도입니다.|Open all year; the mine stays around 6–7 °C.',
      stay=village('웁살라', 'Uppsala', 'Uppsala', '기차로 약 35분입니다.', 'About 35 min by train.', '살라', 'Sala'),
      routes=R(('uppsala', 'sala', 'train', 35, None), ('vasteras', 'sala', 'train', 25, None)),
      transit=walk('시내는 걸어서 다니고, 은광은 시내에서 걸어서 약 30분입니다.', 'Walk the town; the mine is about 30 min on foot from the centre.'),
      daytrips=[('uppsala', trip('sala', '기차로 약 35분. 지하 갱도를 걸어 내려가는 살라 은광을 봅니다.|About 35 min by train: walk down into the Sala Silver Mine.'))]),
    # ——— Gävleborg ———
    C(id='hudiksvall', after='gavle', group_title=GA, ko='후딕스발', en='Hudiksvall', native='Hudiksvall', lat=61.7290, lng=17.1036,
      blurb=['보트니아만 가의 옛 항구 도시로, 빨간 어부 창고가 물가에 늘어서 있습니다. 근처 델스보엔 유네스코 세계유산 ‘헬싱란드 장식 농가’가 있습니다.',
             'An old port on the Gulf of Bothnia with red fishermen’s sheds along the water, near Delsbo and the UNESCO-listed Decorated Farmhouses of Hälsingland.'],
      highlights=[
          H('피스카르스탄 어부 마을', 'Fiskarstan', '물가를 따라 빨간 어부 창고와 목조 가옥이 이어지는 옛 어부 동네입니다.', 'The old fishermen’s quarter, a row of red sheds and wooden houses along the water.', 'Fiskarstan Hudiksvall',
            min=30, max=45, b='no', n=FREE),
          H('헬싱란드 박물관', 'Hälsingland Museum', '헬싱란드 지방의 역사와 장식 농가의 벽화를 보여 주는 지방 박물관입니다.', 'The regional museum of Hälsingland, with the painted interiors of its decorated farmhouses.', 'Hälsinglands Museum',
            min=45, max=75, b='no', n=CHECK),
          H('크리스토페르스 장식 농가', 'Kristofers farmhouse', '델스보의 18~19세기 농가로, 방마다 화려한 벽화가 그려진 유네스코 세계유산입니다.', 'An 18th–19th-century farm in Delsbo whose rooms are covered in painted decoration, part of the UNESCO listing.', 'Kristofers Delsbo',
            min=60, max=90, b='rec', n=SUMMER),
      ],
      hubs=hubs([SDL, ARN], ["['Hudiksvall busstation', '후딕스발 버스터미널']"], ["['Hudiksvall', '후딕스발역', '스톡홀름·순스발행|trains to Stockholm and Sundsvall']"]),
      itinerary={'days': [['', 1, 2]], 'trips': [['델스보 장식 농가|Delsbo farmhouses', 3]]},
      season='농가가 문을 여는 6~8월이 좋습니다.|June–August, when the farmhouses open.',
      stay=town('후딕스발 시내', 'Hudiksvall centre', 'Hudiksvall', '역과 물가, 박물관이 걸어서 닿습니다.|The station, waterfront and museum on foot.'),
      routes=R(('stockholm', 'hudiksvall', 'train', 165, None), ('sundsvall', 'hudiksvall', 'train', 50, None), ('gavle', 'hudiksvall', 'train', 75, None)),
      transit=walk('시내는 걸어서 다니고, 델스보는 차나 버스로 약 30분입니다.', 'Walk the town; Delsbo is about 30 min by car or bus.'),
      daytrips=[]),
    # ——— Västernorrland ———
    C(id='ornskoldsvik', after='sundsvall', group_title=VN, ko='외른셸스비크', en='Örnsköldsvik', native='Örnsköldsvik', lat=63.2909, lng=18.7153,
      blurb=['회가쿠스텐 북쪽 끝의 항구 도시로, 스키 점프대가 선 언덕과 바다 위 작은 어촌 섬 트뤼순다로 가는 배가 있습니다.',
             'A harbour town at the northern end of the High Coast, with a ski-jump hill above the town and boats to the little fishing island of Trysunda.'],
      highlights=[
          H('바르브스베리에트 전망대', 'Varvsberget', '시내 바로 위 언덕으로, 꼭대기에서 항구와 군도가 내려다보입니다.', 'The hill right above the town, with a view over the harbour and archipelago from the top.', 'Varvsberget Örnsköldsvik',
            min=45, max=60, b='no', n=FREE),
          H('트뤼순다', 'Trysunda', '회가쿠스텐의 작은 섬 어촌으로, 빨간 집과 작은 예배당이 만을 둘러쌉니다. 여름에만 배가 다닙니다.', 'A tiny High Coast fishing island whose red houses and chapel ring a sheltered bay; boats run in summer only.', 'Trysunda',
            min=240, max=360, b='no', n=SUMMER),
      ],
      hubs=hubs([OER], ["['Örnsköldsvik resecentrum', '외른셸스비크 버스터미널']"], ["['Örnsköldsvik C', '외른셸스비크 중앙역', '스톡홀름·우메오행|trains to Stockholm and Umeå']"]),
      itinerary={'days': [['', 1]], 'trips': [['트뤼순다|Trysunda', 2]]},
      season='섬 배가 다니는 6~8월이 좋습니다.|June–August, when the island boats run.',
      stay=town('외른셸스비크 시내', 'Örnsköldsvik centre', 'Örnsköldsvik', '역과 항구가 걸어서 닿습니다.|The station and harbour on foot.'),
      routes=R(('stockholm', 'ornskoldsvik', 'train', 330, None), ('umea', 'ornskoldsvik', 'train', 75, None), ('sundsvall', 'ornskoldsvik', 'train', 105, None)),
      transit=walk('시내는 걸어서 다니고, 섬엔 여름 배로 갑니다.', 'Walk the town; summer boats go to the island.', ('walk', 'bus', 'ferry')),
      daytrips=[]),
    # ——— Norrbotten ———
    C(id='haparanda', after='lulea', group_title=NB, ko='하파란다', en='Haparanda', native='Haparanda', lat=65.8355, lng=24.1368,
      blurb=['토르네강을 사이에 두고 핀란드 토르니오와 맞붙은 국경 도시로, 걸어서 국경을 넘으면 시간이 한 시간 바뀝니다. 강 상류엔 흰송어를 그물로 뜨는 쿠콜라 급류가 있습니다.',
             'A border town facing Tornio in Finland across the Torne river — walk across and the clocks jump an hour. Upstream, fishermen net whitefish in the Kukkola rapids.'],
      highlights=[
          H('하파란다·토르니오 국경', 'Haparanda–Tornio border', '두 도시가 한 광장을 함께 쓰는 국경으로, 걸어서 핀란드로 넘어가면 시간대가 바뀝니다.', 'Twin towns sharing one square at the border; step over into Finland and you change time zone.', 'Haparanda Tornio gränsen',
            min=45, max=60, b='no', n=FREE),
          H('쿠콜라 급류', 'Kukkolaforsen', '토르네강의 급류로, 여름엔 긴 그물채로 흰송어를 뜨는 옛 어업을 볼 수 있습니다.', 'Rapids on the Torne river where, in summer, fishermen still scoop whitefish with long-handled nets.', 'Kukkolaforsen',
            min=60, max=120, b='no', n=FREE),
      ],
      hubs=hubs([LLA], ["['Haparanda busstation', '하파란다 버스 정류장', '룰레오·토르니오행|to Luleå and Tornio']"], ["['Haparanda', '하파란다역', '룰레오행|trains to Luleå']"]),
      itinerary={'days': [['', 1]], 'trips': [['쿠콜라 급류|Kukkolaforsen', 2]]},
      season='6~8월 백야, 12~3월 오로라와 꽁꽁 언 강이 좋습니다.|June–August for midnight light; December–March for northern lights and the frozen river.',
      stay=town('하파란다 시내', 'Haparanda centre', 'Haparanda', '국경 광장과 버스 정류장이 가깝습니다.|Near the border square and buses.'),
      routes=R(('lulea', 'haparanda', 'bus', 120, None)),
      transit=walk('시내와 국경은 걸어서 다니고, 쿠콜라는 차로 약 15분입니다.', 'Walk the town and the border; Kukkola is about 15 min by car.', ('walk', 'bus', 'taxi')),
      daytrips=[]),
]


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
    fix_itineraries()
    for base, entry in own:
        add_trip(f"'{base}'" if '-' in base else base, entry)
    print(len(CITIES), 'cities')
