#!/usr/bin/env python3
"""Hungary batch 1 (2026-12-08, user decision): five places promoted from other cities' lists — Pannonhalma (gyor-h5),
Fertőd (sopron-h5), Hortobágy (debrecen-h7), Badacsony (keszthely-h5), Siklós (villany-h3, villany-h4 Harkány) — plus
Vác, Tata, Szilvásvárad, Hajdúszoboszló, Gyula and Siófok. City groups keep the eight regions, the new towns placed after
their base.

Sources: English Wikipedia for facts; opening hours read 2026-12-08 from the official sites or the listings they point
to (pannonhalmifoapatsag.hu, eszterhaza.hu, hnp.hu Herdsmen Museum, muzeumvac.hu via the museum's 2026 listing,
menesgazdasag.hu, gyulavara.hu); train and bus times from Transitous (api.transitous.org, official GTFS) for Tuesday
15 December 2026. Run once."""
import json
import re

import add_daytrip_places3 as T
from add_daytrip_places import rd, wr, js
from add_daytrip_places3 import trip, village
from add_fr_b1_cities import H, add_trip
from add_de_b1_cities import centre, GEO

K = '2026-12'
FREE = '무료입니다.|Free.'
NEAR = ('근교', 'Nearby')
MAV = "      ta('mav'),\n"
VF = 'visit-central.ts'
BUD = 'BUD()'
DEB = "['Debrecen (DEB)', '데브레첸 공항 (DEB)', '데브레첸|Debrecen']"
VIE = "VIE('오스트리아 빈|Vienna, Austria')"


def hubs(air, rail=None, bus=None):
    out = f"    air: [{', '.join(air)}],\n"
    for k, v in (('rail', rail), ('bus', bus)):
        if v:
            out += f"    {k}: [{', '.join(v)}],\n"
    return out


def R(*rows):
    out = ''
    for a, b, m, n, o in rows:
        opt = (', { ' + ', '.join(f'{k}: {js(v)}' for k, v in o.items()) + ' }') if o else ''
        out += f"  r({js(a)}, {js(b)}, {js(m)}, {n}{opt}),\n"
    return [('routes-central.ts', r"^  r\('budapest', 'eger', .*\),\n", out)]


def C(**k):
    d = dict(country='hu', hubs_file='hubs-central.ts', hubs_before='\n  // —— pl ——\n', itin_file='itinerary-north.ts',
             itin_before='  tihany: [', visit_file=VF, visit_after=r"^  'eger-h7': v\(.*\),\n", stay_before='  eger: [',
             transit_before='  eger: {', apps=MAV, places=None, daytrips=[])
    d.update(k)
    return d


def walk(ko, en, modes=('walk', 'bus', 'train')):
    return dict(modes=list(modes), ko=ko, en=en)


W, CT, ST, NH, NP, SP, PE = ('서부 트란스다누비아', '중부 트란스다누비아', '남부 트란스다누비아', '북부 헝가리', '북부 대평원',
                             '남부 대평원', '페스트')

CITIES = [
    # ——— Pest ———
    C(id='vac', after='visegrad-hu', group_title=PE, ko='바츠', en='Vác', native='Vác', lat=47.7752, lng=19.1310,
      blurb=['부다페스트 북쪽 도나우강 굽이의 천 년 된 주교 도시. 바로크 광장과 대성당이 있고, 도미니코회 성당 지하에서 발견된 18세기 미라를 보여 주는 박물관이 있습니다.',
             'A thousand-year-old bishop’s town on the Danube Bend north of Budapest, with a Baroque square, a cathedral and a museum of the 18th-century mummies found in the crypt of the Dominican church.'],
      highlights=[
          H('3월 15일 광장', 'Március 15. tér', '바로크 집들과 옛 시청, 도미니코회 성당이 둘러싼 바츠의 중앙 광장입니다.', 'Vác’s main square, framed by Baroque houses, the old town hall and the Dominican church.', 'Március 15. tér Vác',
            min=30, max=45, b='no', n=FREE),
          H('메멘토 모리', 'Memento Mori', '1994년 도미니코회 성당 지하 납골당에서 발견된 18세기 미라와 채색 관을 보여 주는 박물관입니다. 미라들은 옷과 함께 놀랄 만큼 잘 보존되어 있었습니다.', 'A museum of the 18th-century mummies and painted coffins found in 1994 in the crypt of the Dominican church, remarkably well preserved along with their clothes.', 'Memento Mori Vác',
            min=45, max=60, c='mon', s='https://www.muzeumvac.hu/', n='화~일요일 10~18시에 엽니다.|Open Tuesday to Sunday 10:00–18:00.', k=K),
          H('바츠 대성당', 'Vác Cathedral', '1761~1777년에 지은 신고전주의 대성당으로, 코린트식 기둥이 늘어선 정면이 헝가리 신고전주의 건축의 이른 대표작입니다.', 'A Neoclassical cathedral built in 1761–1777, whose Corinthian portico is an early landmark of Neoclassical architecture in Hungary.', 'Váci székesegyház',
            min=20, max=30, b='no'),
          H('개선문', 'Triumphal Arch', '1764년 마리아 테레지아 여왕의 방문을 기념해 세운 개선문으로, 헝가리에 하나뿐인 개선문입니다.', 'The arch put up for Empress Maria Theresa’s visit in 1764, the only triumphal arch in Hungary.', 'Diadalív Vác',
            min=10, max=15, b='no', n=FREE),
          H('도나우 강변', 'Danube riverside', '구시가 아래 도나우강을 따라 이어지는 산책로로, 건너편 센텐드레섬이 보입니다.', 'The promenade along the Danube below the old town, looking across to Szentendre Island.', 'Vác Duna-part',
            min=30, max=45, b='no'),
      ],
      hubs=hubs([BUD], ["['Vác', '바츠역']"]),
      itinerary={'days': [['', 1, 2, 3, 4, 5]]},
      season='도나우 강변은 봄~가을이 좋습니다. 메멘토 모리는 월요일에 쉽니다.|The riverside is best from spring to autumn; Memento Mori closes on Mondays.',
      stay=village('부다페스트', 'Budapest', 'Budapest Nyugati', '서역에서 기차로 약 30~40분입니다.', 'About 30–40 min by train from Nyugati station.', '바츠', 'Vác'),
      routes=R(('budapest', 'vac', 'train', 35, {'fa': '부다페스트 서역|Budapest-Nyugati'})),
      transit=walk('구시가와 강변은 걸어서 다닙니다. 역에서 광장까지 걸어서 약 15분입니다.', 'Walk the old town and the riverside; the main square is about 15 min on foot from the station.'),
      daytrips=[('budapest', trip('vac', '서역에서 기차로 약 30~40분. 바로크 광장과 미라 박물관 메멘토 모리를 봅니다(월요일 휴관).|About 30–40 min by train from Nyugati: the Baroque square and the Memento Mori mummy museum (closed Mondays).'))]),
    # ——— Central Transdanubia ———
    C(id='tata', after='esztergom', group_title=CT, ko='터터', en='Tata', native='Tata', lat=47.6526, lng=18.3238,
      blurb=['샘과 호수가 많아 ‘물의 도시’라 불리는 곳. 오래된 호수(외레그 호수) 가에 14세기 성이 서 있고, 18세기 에스테르하지 가문이 바로크 도시로 꾸몄습니다.',
             'Known as the “town of waters” for its springs and lakes, with a 14th-century castle on the shore of the Old Lake (Öreg-tó) and a Baroque town laid out by the Esterházy family in the 18th century.'],
      highlights=[
          H('터터 성', 'Tata Castle', '외레그 호숫가에 선 14세기 성으로, 마차시 왕이 사냥 궁전으로 썼습니다. 지금은 쿠니 도모코시 박물관이 들어 있습니다.', 'A 14th-century castle on the Old Lake, used by King Matthias as a hunting palace; it now houses the Kuny Domokos Museum.', 'Tatai vár',
            min=60, max=90),
          H('외레그 호수', 'Öreg-tó (Old Lake)', '성 아래 펼쳐진 호수로, 둘레를 따라 산책로가 이어집니다. 늦가을엔 기러기 수만 마리가 내려앉습니다.', 'The lake below the castle, ringed by a promenade; in late autumn tens of thousands of wild geese land here.', 'Öreg-tó Tata',
            min=45, max=90, b='no'),
          H('영국식 정원', 'English Garden', '18세기 말 에스테르하지 가문이 꾸민 헝가리 최초의 영국식 풍경 정원 가운데 하나로, 인공 유적과 샘이 있습니다.', 'One of Hungary’s first English landscape gardens, laid out by the Esterházy family in the late 18th century, with sham ruins and springs.', 'Angolkert Tata',
            min=30, max=45, b='no', n=FREE),
          H('치프라 물레방앗간', 'Cifra Mill', '17세기에 지은 물레방앗간으로, 성 앞 물길 가에 서 있습니다.', 'A 17th-century watermill on the stream in front of the castle.', 'Cifra-malom Tata',
            min=10, max=15, b='no'),
      ],
      hubs=hubs([BUD], ["['Tata', '터터역', '성까지 시내버스나 걸어서 약 25분|about 25 min to the castle by local bus or on foot']"]),
      itinerary={'days': [['', 1, 4, 2, 3]]},
      season='늦가을(11월 말 무렵)엔 외레그 호수에 기러기 수만 마리가 내려앉아 기러기 축제가 열립니다.|In late autumn (around late November) tens of thousands of wild geese land on the Old Lake, celebrated with a goose festival.',
      stay=village('부다페스트', 'Budapest', 'Budapest Keleti', '기차로 약 1시간입니다.', 'About 1 hr by train.', '터터', 'Tata'),
      routes=R(('budapest', 'tata', 'train', 60, {'fa': '부다페스트 동역·켈렌푈드|Budapest-Keleti or Kelenföld'})),
      transit=walk('성과 호숫가는 걸어서 다닙니다. 역에서 성까지는 시내버스가 편합니다.', 'Walk the castle and the lakeshore; take a local bus from the station to the castle.'),
      daytrips=[('budapest', trip('tata', '기차로 약 1시간. 호숫가의 성과 영국식 정원을 걷습니다.|About 1 hr by train: the lakeside castle and the English Garden.'))]),
    C(id='badacsony', after='tihany', group_title=CT, ko='바다초니', en='Badacsony', native='Badacsonytomaj', lat=46.8022, lng=17.5104,
      blurb=['벌러톤 호수 북쪽 기슭에 탁자처럼 솟은 화산 언덕. 현무암 기둥 절벽 아래 경사면이 헝가리의 이름난 와인 산지입니다.',
             'A table-shaped volcanic hill on the north shore of Lake Balaton, whose slopes below its basalt-column cliffs are one of Hungary’s best-known wine regions.'],
      highlights=[
          H('바다초니 언덕', 'Badacsony hill', '호수 위로 솟은 해발 437m의 화산 언덕으로, 현무암 기둥이 오르간 파이프처럼 늘어선 절벽 아래로 포도밭과 와인 저장고가 이어집니다.', 'A 437 m volcanic hill above the lake, with vineyards and wine cellars below cliffs of basalt columns lined up like organ pipes.', 'Badacsony',
            min=150, max=240, b='no'),
          H('키슈팔루디 전망대', 'Kisfaludy Lookout', '언덕 꼭대기 숲속의 전망대로, 벌러톤 호수와 주변 화산 언덕들이 한눈에 보입니다.', 'A lookout tower in the woods on top of the hill, with a view over Lake Balaton and the volcanic hills around it.', 'Kisfaludy-kilátó',
            min=120, max=180, b='no', n='마을에서 산길로 1시간 남짓 오릅니다.|A little over an hour’s climb on foot from the village.'),
          H('세게디 로저 하우스', 'Róza Szegedy House', '시인 키슈팔루디 샨도르의 아내 세게디 로저의 옛 포도밭 집으로, 지금은 기념관과 와인 바가 있습니다.', 'The vineyard house of Róza Szegedy, wife of the poet Sándor Kisfaludy, now a memorial house with a wine bar.', 'Szegedy Róza-ház',
            min=30, max=45),
          H('바다초니 선착장', 'Badacsony pier', '호숫가 선착장으로, 봄~가을에 벌러톤 유람선이 들릅니다.', 'The lakeside pier, a stop for Balaton boats from spring to autumn.', 'Badacsony hajóállomás',
            min=15, max=20, n='유람선은 4~10월이 중심입니다.|Boats run mainly April–October.'),
      ],
      hubs=hubs([BUD], ["['Badacsony', '바다초니역']"]),
      itinerary={'days': [['', 1, 3, 2, 4]]},
      season='와인 언덕은 5~10월이 좋고, 벌러톤 유람선도 이때 다닙니다. 겨울엔 닫는 와이너리가 많습니다.|The wine hill is best from May to October, when the Balaton boats run too; many wineries close in winter.',
      stay=village('케스트헤이', 'Keszthely', 'Keszthely', '버스로 약 1시간입니다.', 'About 1 hr by bus.', '바다초니', 'Badacsony'),
      routes=R(('keszthely', 'badacsony', 'bus', 60, None)),
      transit=walk('마을과 포도밭 길은 걸어서 다닙니다.', 'Walk the village and the vineyard lanes.'),
      daytrips=[('keszthely', trip('badacsony', '버스로 약 1시간. 화산 언덕 포도밭을 걷고 와인을 맛봅니다.|About 1 hr by bus: walk the volcanic vineyard hill and taste the wine.'))]),
    # ——— Western Transdanubia ———
    C(id='pannonhalma', after='gyor', group_title=W, ko='판논할마', en='Pannonhalma', native='Pannonhalma', lat=47.5468, lng=17.7499,
      blurb=['죄르 남쪽 언덕 위 천 년 된 베네딕토회 대수도원의 마을. 996년 세워진 수도원과 그 자연 환경이 1996년 세계유산이 되었습니다.',
             'A village below a thousand-year-old Benedictine archabbey on a hill south of Győr; the abbey, founded in 996, and its natural setting became a World Heritage Site in 1996.'],
      highlights=[
          H('판논할마 대수도원', 'Pannonhalma Archabbey', '996년 세워진 헝가리에서 가장 오래된 수도원으로, 13세기 성당과 40만 권을 갖춘 고전주의 도서관이 있습니다.', 'Hungary’s oldest monastery, founded in 996, with a 13th-century basilica and a Neoclassical library of some 400,000 volumes.', 'Pannonhalma Archabbey',
            min=90, max=120, s='https://pannonhalmifoapatsag.hu/en/', n='겨울(11~3월)엔 월요일에 쉬고 시간이 짧아집니다. 방문 전 공식 누리집을 확인하세요.|In winter (November–March) it closes on Mondays and keeps shorter hours; check the official site before visiting.', k=K),
          H('대수도원 와이너리', 'Archabbey Winery', '수도원 아래 포도밭의 와이너리로, 수도사들이 이어 온 와인 전통을 되살렸습니다.', 'The winery in the vineyards below the abbey, reviving the monks’ long winemaking tradition.', 'Pannonhalmi Főapátsági Pincészet',
            min=60, max=90, b='rec', n='시음은 예약하는 편이 좋습니다.|Book ahead for a tasting.'),
          H('수도원 식물원', 'Abbey Arboretum', '수도원 언덕의 수목원과 허브 정원으로, 여름엔 라벤더 밭이 보랏빛으로 물듭니다.', 'The arboretum and herb garden on the abbey hill; in summer the lavender fields turn purple.', 'Pannonhalmi Arborétum',
            min=45, max=60, n='식물원과 허브 정원은 일 년 내내 엽니다.|The arboretum and herb garden are open all year.'),
      ],
      hubs=hubs([VIE, BUD], ["['Pannonhalma', '판논할마역', '수도원까지 오르막을 걸어서 약 30분|about 30 min uphill on foot to the abbey']"]),
      itinerary={'days': [['', 1, 3, 2]]},
      season='라벤더는 6~7월에 피고, 겨울엔 수도원이 월요일에 쉬며 시간이 짧아집니다.|The lavender blooms in June–July; in winter the abbey closes on Mondays and keeps shorter hours.',
      stay=village('죄르', 'Győr', 'Győr', '기차로 약 40분입니다.', 'About 40 min by train.', '판논할마', 'Pannonhalma'),
      routes=R(('gyor', 'pannonhalma', 'train', 40, None)),
      transit=walk('역에서 수도원까지 오르막을 걸어서 약 30분입니다.', 'It is about 30 min uphill on foot from the station to the abbey.'),
      daytrips=[('gyor', trip('pannonhalma', '기차로 약 40분. 언덕 위 천 년 된 대수도원과 도서관을 봅니다.|About 40 min by train: the thousand-year-old hilltop archabbey and its library.'))]),
    C(id='fertod', after='sopron', group_title=W, ko='페르퇴드', en='Fertőd', native='Fertőd', lat=47.6187, lng=16.8814,
      blurb=['‘헝가리의 베르사유’로 불리는 에스테르하지 궁전이 있는 마을. 하이든이 30년 가까이 이 궁정의 악장으로 일했고, 페르퇴–노이지들러 호수 문화 경관으로 세계유산에 올라 있습니다.',
             'The village of the Esterházy Palace, the “Hungarian Versailles”, where Haydn served as court Kapellmeister for nearly 30 years; part of the Fertő–Neusiedlersee World Heritage cultural landscape.'],
      highlights=[
          H('에스테르하지 궁전', 'Esterházy Palace', '1720년대부터 지어 1760~1780년대 에스테르하지 미클로시 공이 화려하게 넓힌 로코코 궁전으로, 126개의 방과 프랑스식 정원이 있습니다.', 'A Rococo palace begun in the 1720s and lavishly enlarged in the 1760s–1780s by Prince Nikolaus Esterházy, with 126 rooms and a French garden.', 'Esterházy-kastély Fertőd',
            min=90, max=120, s='https://eszterhaza.hu/', n='겨울엔 정원이 저녁 빛 축제 때만 열릴 수 있으니 공식 누리집에서 시간을 확인하세요.|In winter the garden may open only for the evening light park; check times on the official site.', k=K),
          H('무지커하즈', 'Muzsikaház (Haydn’s music house)', '궁정 음악가들이 살던 건물로, 하이든도 이곳에서 지냈습니다.', 'The house where the court musicians lived, Haydn among them.', 'Muzsikaház Fertőd',
            min=15, max=20, b='no'),
      ],
      hubs=hubs([VIE, BUD], bus=["['Fertőd, Eszterházy-kastély', '페르퇴드 궁전 앞 정류장', '쇼프론행 버스|buses to Sopron']"]),
      itinerary={'days': [['', 1, 2]]},
      season='정원은 봄~가을이 좋고, 겨울엔 저녁 빛 축제가 열립니다.|The garden is best from spring to autumn; in winter it hosts an evening light park.',
      stay=village('쇼프론', 'Sopron', 'Sopron', '버스로 약 1시간입니다.', 'About 1 hr by bus.', '페르퇴드', 'Fertőd'),
      routes=R(('sopron', 'fertod', 'bus', 55, None)),
      transit=walk('궁전과 마을은 걸어서 다닙니다.', 'Walk the palace and the village.', ('walk', 'bus')),
      daytrips=[('sopron', trip('fertod', '버스로 약 1시간. ‘헝가리의 베르사유’ 에스테르하지 궁전을 봅니다.|About 1 hr by bus: the Esterházy Palace, the “Hungarian Versailles”.'))]),
    # ——— Southern Transdanubia ———
    C(id='siklos', after='villany', group_title=ST, ko='시클로시', en='Siklós', native='Siklós', lat=45.8521, lng=18.2988,
      blurb=['페치 남쪽, 크로아티아 국경 가까운 작은 도시. 중세부터 한 번도 무너지지 않고 사람이 살아 온 시클로시 성과 오스만 시대 모스크가 있고, 이웃 하르카니엔 온천이 있습니다.',
             'A small town south of Pécs near the Croatian border, with a castle lived in without a break since the Middle Ages and an Ottoman-era mosque; neighbouring Harkány has a thermal spa.'],
      highlights=[
          H('시클로시 성', 'Siklós Castle', '13세기에 처음 지은 성으로, 중세부터 지금까지 무너지지 않고 사람이 살아 온 헝가리에서 드문 성입니다. 안에 박물관이 있습니다.', 'A castle first built in the 13th century, one of the few in Hungary lived in without a break from the Middle Ages to today; it houses a museum.', 'Siklós castle',
            min=60, max=90),
          H('말코치 베이 모스크', 'Malkocs Bey Mosque', '16세기 오스만 통치 때 지은 작은 모스크로, 복원해 전시관으로 씁니다.', 'A small mosque built under Ottoman rule in the 16th century, restored as an exhibition space.', 'Malkocs bej dzsámi Siklós',
            min=15, max=20),
          H('하르카니 온천', 'Harkány spa', '이웃 하르카니의 온천으로, 유황 성분이 든 온천수로 알려졌습니다.', 'The thermal spa in neighbouring Harkány, known for its sulphurous water.', 'Harkány Spa', NEAR,
            min=120, max=240),
      ],
      hubs=hubs([BUD], bus=["['Siklós autóbusz-állomás', '시클로시 버스터미널', '페치행 버스|buses to Pécs']"]),
      itinerary={'days': [['', 1, 2]], 'trips': [['하르카니 온천|Harkány spa', 3]]},
      season='성과 와인 마을은 봄~가을이 좋고, 온천은 일 년 내내 엽니다.|The castle and wine villages are best from spring to autumn; the spa is open all year.',
      stay=village('페치', 'Pécs', 'Pécs', '버스로 약 1시간입니다.', 'About 1 hr by bus.', '시클로시', 'Siklós'),
      routes=R(('pecs', 'siklos', 'bus', 60, None)),
      transit=walk('시내는 걸어서 다니고, 하르카니까지는 버스로 약 10분입니다.', 'Walk the town; Harkány is about 10 min by bus.', ('walk', 'bus')),
      daytrips=[('pecs', trip('siklos', '버스로 약 1시간. 중세 성과 오스만 모스크를 보고 하르카니 온천에 들릅니다.|About 1 hr by bus: the medieval castle, the Ottoman mosque and a soak in Harkány.'))]),
    C(id='siofok', after='siklos', group_title=ST, ko='시오포크', en='Siófok', native='Siófok', lat=46.9065, lng=18.0478,
      blurb=['벌러톤 호수 남쪽 기슭에서 가장 큰 휴양 도시. 얕은 호숫가와 여름 축제로 알려졌고, 오페레타 작곡가 칼만 임레가 태어났습니다.',
             'The largest resort on the south shore of Lake Balaton, known for its shallow beaches and summer festivals, and the birthplace of the operetta composer Imre Kálmán.'],
      highlights=[
          H('물탑', 'Water Tower', '1912년 지은 시내 한가운데의 물탑으로, 시오포크의 상징입니다.', 'The water tower in the middle of town, built in 1912 and the emblem of Siófok.', 'Siófok Víztorony',
            min=15, max=20),
          H('시오포크 큰 해변', 'Siófok Great Beach', '얕은 물이 멀리까지 이어지는 호숫가 해변으로, 여름엔 해수욕객으로 붐빕니다.', 'A lakeside beach where the shallow water runs far out, crowded with bathers in summer.', 'Siófok Nagystrand',
            min=120, max=240, n='수영은 6~8월이 중심입니다.|Swimming is mainly June–August.'),
          H('칼만 임레 기념관', 'Imre Kálmán Memorial House', '오페레타 ‘차르다시 공주’의 작곡가 칼만 임레가 태어난 집을 기념관으로 꾸몄습니다.', 'The birthplace of Imre Kálmán, composer of The Csárdás Princess, now a memorial museum.', 'Kálmán Imre Emlékház',
            min=30, max=45),
          H('시오포크 루터교회', 'Lutheran Church', '건축가 머코베츠 임레가 설계한 유기적 건축 양식의 목조 교회입니다.', 'A wooden church in organic style designed by the architect Imre Makovecz.', 'Siófoki evangélikus templom',
            min=15, max=20, b='no'),
      ],
      hubs=hubs([BUD], ["['Siófok', '시오포크역']"]),
      itinerary={'days': [['', 1, 3, 4, 2]]},
      season='6~8월이 해수욕 철이고, 겨울엔 문 닫는 가게와 숙소가 많습니다.|June to August is beach season; many shops and hotels close in winter.',
      stay=centre('역과 호숫가 사이', 'Between the station and the lakeshore', 'Siófok Víztorony', '역과 호숫가, 물탑이 모두 걸어서 닿습니다.', 'The station, the lakeshore and the water tower are all on foot.'),
      routes=R(('budapest', 'siofok', 'train', 95, {'fa': '부다페스트 남역|Budapest-Déli'})),
      transit=walk('시내와 호숫가는 걸어서 다닙니다.', 'Walk the town and the lakeshore.'),
      daytrips=[('budapest', trip('siofok', '남역에서 기차로 약 1시간 35분. 여름엔 벌러톤 호숫가에서 해수욕을 즐깁니다.|About 1 hr 35 by train from Déli: a summer swim in Lake Balaton.'))]),
    # ——— Northern Hungary ———
    C(id='szilvasvarad', after='eger', group_title=NH, ko='실바샤바러드', en='Szilvásvárad', native='Szilvásvárad', lat=48.1022, lng=20.3958,
      blurb=['뷔크 산지 기슭의 마을. 리피차너 말 국립 종마장과, 숲속 폭포가 이어지는 설러이커 계곡이 있습니다.',
             'A village at the foot of the Bükk Mountains, home to the national Lipizzaner stud and the Szalajka Valley with its forest waterfalls.'],
      highlights=[
          H('설러이커 계곡과 베일 폭포', 'Szalajka Valley & Veil Waterfall', '숲속 계곡을 따라 송어 연못과 석회 계단 폭포가 이어지는 산책길입니다. 베일 폭포가 계곡의 상징입니다.', 'A walk up a wooded valley past trout ponds and tufa cascades; the Veil Waterfall is its emblem.', 'Fátyol-vízesés',
            min=150, max=240, b='no', n='숲속 협궤 열차는 3월~11월 무렵에만 다닙니다.|The forest narrow-gauge railway runs only from about March to November.'),
          H('리피차너 말 역사 전시관', 'Lipizzaner Horse History Exhibition', '국립 종마장의 리피차너 말 역사를 보여 주는 전시관으로, 마구간의 말도 볼 수 있습니다.', 'An exhibition on the history of the Lipizzaners of the national stud, with horses in the stables.', 'Lipicai Lótörténeti Kiállítás',
            min=45, max=60, s='https://menesgazdasag.hu/en/tourism/services/lipizzaner-historic-exhibition.html', n='겨울엔 여는 요일이 줄어드니 미리 전화로 확인하세요.|Fewer days open in winter; call ahead.', k=K),
          H('마차 박물관', 'Carriage Museum', '종마장 옆의 마차 박물관으로, 옛 마차와 마구를 모았습니다.', 'A carriage museum beside the stud, with old carriages and harness.', 'Kocsimúzeum Szilvásvárad',
            min=30, max=45),
          H('이슈탈로슈쾨 동굴', 'Istállóskő Cave', '계곡 위 숲속의 동굴로, 구석기 시대 사람들이 살았던 흔적이 나왔습니다.', 'A cave in the woods above the valley where traces of Palaeolithic people were found.', 'Istállóskői-barlang',
            min=60, max=90, b='no', n='계곡에서 숲길로 오릅니다.|Reached on a forest path from the valley.'),
      ],
      hubs=hubs([BUD], bus=["['Szilvásvárad', '실바샤바러드 버스 정류장', '에게르행 버스|buses to Eger']"]),
      itinerary={'days': [['', 1, 4], ['', 2, 3]]},
      season='계곡 숲길은 봄~가을이 좋고, 숲속 열차는 겨울에 쉽니다.|The valley is best from spring to autumn; the forest railway stops in winter.',
      stay=village('에게르', 'Eger', 'Eger', '버스로 약 1시간입니다.', 'About 1 hr by bus.', '실바샤바러드', 'Szilvásvárad'),
      routes=R(('eger', 'szilvasvarad', 'bus', 60, None)),
      transit=walk('마을과 계곡은 걸어서 다닙니다.', 'Walk the village and the valley.', ('walk', 'bus')),
      daytrips=[('eger', trip('szilvasvarad', '버스로 약 1시간. 설러이커 계곡 폭포를 걷고 리피차너 종마장을 봅니다.|About 1 hr by bus: the Szalajka Valley waterfalls and the Lipizzaner stud.'))]),
    # ——— Northern Great Plain ———
    C(id='hajduszoboszlo', after='debrecen', group_title=NP, ko='하이두소보슬로', en='Hajdúszoboszló', native='Hajdúszoboszló', lat=47.4436, lng=21.3894,
      blurb=['데브레첸 남서쪽 약 20km의 온천 도시. 1925년 석유를 찾던 시추에서 온천수가 터져 나와 성장했고, 헝가리에서 가장 큰 온천·물놀이 단지가 있습니다.',
             'A spa town about 20 km south-west of Debrecen that grew after drilling for oil struck thermal water in 1925; it has the largest spa and water-park complex in Hungary.'],
      highlights=[
          H('헝가로스파 온천', 'Hungarospa', '야외 온천 풀과 실내 온천, 물놀이장을 갖춘 큰 온천 단지입니다.', 'A large spa complex of outdoor thermal pools, indoor baths and a water park.', 'Hungarospa Hajdúszoboszló',
            min=180, max=300, s='https://www.hungarospa.hu/en/'),
          H('보치커이 박물관', 'Bocskai Museum', '이 지역 하이두 병사들의 역사와 마을 생활을 보여 주는 박물관입니다.', 'A museum of the local hajdú soldiers and town life.', 'Bocskai István Múzeum',
            min=45, max=60),
          H('개혁교회와 성벽 터', 'Reformed Church & old wall', '중세 성당을 바탕으로 한 개혁교회로, 옆에 옛 성벽 일부가 남아 있습니다.', 'A Reformed church built on a medieval one, with part of the old fortified wall beside it.', 'Hajdúszoboszlói református templom',
            min=15, max=20, b='no'),
      ],
      hubs=hubs([DEB, BUD], ["['Hajdúszoboszló', '하이두소보슬로역', '온천까지 시내버스로 약 10분|about 10 min to the spa by local bus']"]),
      itinerary={'days': [['', 1], ['', 3, 2]]},
      season='온천은 일 년 내내 열고, 야외 물놀이장은 여름(6~8월)에 엽니다.|The spa is open all year; the outdoor water park opens in summer (June–August).',
      stay=centre('온천 단지 주변', 'Around the spa complex', 'Hungarospa Hajdúszoboszló', '온천과 호텔·식당이 모여 있습니다.', 'The spa, hotels and restaurants are all here.'),
      routes=R(('debrecen', 'hajduszoboszlo', 'train', 45, {'n': '기차 뒤 시내버스|train, then a local bus'})),
      transit=walk('온천 주변은 걸어서 다니고, 역에서 온천까지는 시내버스를 탑니다.', 'Walk around the spa; take a local bus from the station.'),
      daytrips=[('debrecen', trip('hajduszoboszlo', '기차와 버스로 약 45분. 헝가리 최대 온천 단지에서 하루를 보냅니다.|About 45 min by train and bus: a day at Hungary’s largest spa complex.'))]),
    C(id='hortobagy', after='hajduszoboszlo', group_title=NP, ko='호르토바지', en='Hortobágy', native='Hortobágy', lat=47.5833, lng=21.1500,
      blurb=['헝가리 대평원 한가운데의 초원 마을. 중부 유럽에서 가장 넓은 자연 초원인 호르토바지 국립공원은 1999년 세계유산이 되었고, 회색 소와 목동 문화가 남아 있습니다.',
             'A village in the middle of the Great Hungarian Plain; Hortobágy National Park, the largest natural grassland in Central Europe, became a World Heritage Site in 1999 and keeps its grey cattle and herding traditions.'],
      highlights=[
          H('아홉 아치 다리', 'Nine-hole Bridge', '1833년 완공한 길이 167m의 돌다리로, 아치 아홉 개로 호르토바지강을 건너는 헝가리에서 가장 긴 돌다리입니다.', 'A 167 m stone bridge completed in 1833, crossing the Hortobágy River on nine arches; the longest stone bridge in Hungary.', 'Hortobágy Nine-hole Bridge',
            min=20, max=30, b='no', n=FREE),
          H('목동 박물관', 'Herdsmen Museum', '호르토바지 대여관의 옛 마차 창고에 자리한 박물관으로, 초원 목동의 옷과 도구를 보여 줍니다.', 'A museum in the former cart shed of the Great Inn, showing the clothes and tools of the steppe herdsmen.', 'Pásztormúzeum Hortobágy',
            min=45, max=60, c='mon', s='https://www.hnp.hu/en/szervezeti-egyseg/tourism/oldal/herdsmen-museum', n='11~12월엔 화~일요일 10~16시에 엽니다. 연말연시(12월 22일~1월 5일 무렵)엔 닫습니다.|Open Tuesday to Sunday 10:00–16:00 in November and December; closed over the holidays (about 22 December – 5 January).', k=K),
          H('호르토바지 대여관', 'Hortobágy Great Inn', '18세기 말 대평원 길가에 지은 여관으로, 지금도 향토 요리를 내는 식당입니다.', 'An inn built beside the plain’s road in the late 18th century, still a restaurant serving regional food.', 'Hortobágyi Csárda',
            min=45, max=60),
          H('마타 마차 투어', 'Máta carriage tour', '마차를 타고 초원을 돌며 회색 소와 목동들의 말 다루는 솜씨를 봅니다.', 'A carriage ride across the grassland to see grey cattle and the herdsmen’s horsemanship.', 'Mátai Ménes Hortobágy',
            min=90, max=120, b='rec', n='주로 봄~가을에 운영합니다.|Runs mainly from spring to autumn.'),
      ],
      hubs=hubs([DEB, BUD], ["['Hortobágy', '호르토바지역']"]),
      itinerary={'days': [['', 1, 3, 2, 4]]},
      season='마차 투어는 봄~가을에 운영하고, 10월엔 두루미 수만 마리가 초원에 머뭅니다.|Carriage tours run from spring to autumn, and in October tens of thousands of cranes stop on the grassland.',
      stay=village('데브레첸', 'Debrecen', 'Debrecen', '기차로 약 50분입니다.', 'About 50 min by train.', '호르토바지', 'Hortobágy'),
      routes=R(('debrecen', 'hortobagy', 'train', 50, None)),
      transit=walk('마을은 걸어서 다니고, 초원은 마차 투어로 봅니다.', 'Walk the village; see the grassland on a carriage tour.', ('walk', 'bus', 'train')),
      daytrips=[('debrecen', trip('hortobagy', '기차로 약 50분. 아홉 아치 다리와 목동 박물관을 보고 마차로 초원을 돕니다.|About 50 min by train: the Nine-hole Bridge, the Herdsmen Museum and a carriage ride on the plain.'))]),
    # ——— Southern Great Plain ———
    C(id='gyula', after='kalocsa', group_title=SP, ko='줄러', en='Gyula', native='Gyula', lat=46.6500, lng=21.2830,
      blurb=['루마니아 국경 가까운 대평원 동쪽의 도시. 중부 유럽에서 드물게 남은 중세 벽돌 성과 성 공원 안의 온천이 유명하고, 헝가리 국가(國歌) 작곡가 에르켈 페렌츠가 태어났습니다.',
             'A town on the eastern Great Plain near the Romanian border, known for a medieval brick castle rare in Central Europe and the spa in its castle park; birthplace of Ferenc Erkel, composer of the Hungarian national anthem.'],
      highlights=[
          H('줄러 성', 'Gyula Castle', '15세기에 지은 벽돌 성으로, 중부 유럽에 온전히 남은 몇 안 되는 평지 벽돌 성입니다. 안에 성 박물관이 있습니다.', 'A 15th-century brick castle, one of the few lowland brick castles in Central Europe to survive intact; it houses the castle museum.', 'Gyulai vár',
            min=60, max=90, c='mon', s='https://gyulavara.hu/en', n='11~2월엔 화~일요일 10~16시에 엽니다.|Open Tuesday to Sunday 10:00–16:00 from November to February.', k=K),
          H('성 온천', 'Castle Bath', '성 공원 안의 온천으로, 야외와 실내 온천 풀이 있습니다.', 'A thermal spa in the castle park, with outdoor and indoor pools.', 'Várfürdő Gyula',
            min=180, max=240),
          H('알마시 성 방문자 센터', 'Almásy Castle Visitor Centre', '성 맞은편 귀족 저택으로, 19~20세기 귀족의 생활을 꾸며 보여 줍니다.', 'The manor house across from the castle, furnished to show aristocratic life in the 19th and 20th centuries.', 'Almásy-kastély Gyula',
            min=60, max=90, c='mon'),
          H('에르켈 페렌츠 기념관', 'Ferenc Erkel Memorial House', '헝가리 국가를 작곡한 에르켈 페렌츠가 태어난 집입니다.', 'The birthplace of Ferenc Erkel, who composed the Hungarian national anthem.', 'Erkel Ferenc Emlékház',
            min=30, max=45),
      ],
      hubs=hubs([BUD], ["['Gyula', '줄러역']"]),
      itinerary={'days': [['', 1, 3, 4], ['', 2]]},
      season='온천은 일 년 내내 엽니다. 성 박물관은 월요일에 쉽니다.|The spa is open all year; the castle museum closes on Mondays.',
      stay=centre('성과 온천 주변', 'Around the castle and the spa', 'Várfürdő Gyula', '성과 온천, 시내가 모두 걸어서 닿습니다.', 'The castle, the spa and the centre are all on foot.'),
      routes=R(('budapest', 'gyula', 'mixed', 200, {'n': '뵈케시처버까지 기차 뒤 버스|train to Békéscsaba, then a bus'})),
      transit=walk('성과 온천, 시내는 걸어서 다닙니다.', 'Walk between the castle, the spa and the centre.'),
      daytrips=[]),
]

# base-city sights that become these cities (photo goes to the new city's sheet as candidate ①)
MOVED = {'gyor-h5': 'pannonhalma-h1', 'sopron-h5': 'fertod-h1', 'debrecen-h7': 'hortobagy-h1', 'keszthely-h5': 'badacsony-h1',
         'villany-h3': 'siklos-h1', 'villany-h4': 'siklos-h3'}

ITIN = [
    ("  debrecen: { days: [['', 4, 1, 6, 2, 3, 5]], trips: [['호르토바지|Hortobágy', 7]] },\n", "  debrecen: { days: [['', 4, 1, 6, 2, 3, 5]] },\n"),
    ("  gyor: { days: [['', 1, 2, 3, 4]], trips: [['판논할마 대수도원|Pannonhalma Archabbey', 5]] },\n", "  gyor: { days: [['', 1, 2, 3, 4]] },\n"),
    ("  sopron: { days: [['', 1, 2, 3, 4]], trips: [['에스테르하지 궁전|Esterházy Palace', 5], ['페르퇴라코시 채석장|Fertőrákos Quarry', 6]] },\n",
     "  sopron: { days: [['', 1, 2, 3, 4]], trips: [['페르퇴라코시 채석장|Fertőrákos Quarry', 6]] },\n"),
    ('  villany: {"days": [["", 1, 2]], "trips": [["시클로시와 하르카니|Siklós & Harkány", 3, 4]]},\n', "  villany: { days: [['', 1, 2]] },\n"),
    ("  keszthely: { days: [['', 1, 4, 3], ['헤비즈|Hévíz', 2]], trips: [['바다초니|Badacsony', 5]] },\n", "  keszthely: { days: [['', 1, 4, 3], ['헤비즈|Hévíz', 2]] },\n"),
]


def remove_sight(hid):
    s = rd('cities.ts')
    m = re.search(r'\n      \{\n        id: "' + re.escape(hid) + r'",\n.*?\n      \},?', s, re.S)
    assert m, hid
    if m.group(0).endswith('},'):
        s = s[:m.start()] + s[m.end():]
    else:
        s = s[:m.start()].rstrip(',') + s[m.end():]
    wr('cities.ts', s)
    s = rd(VF)
    s, n = re.subn(rf"^  '{re.escape(hid)}': v\(.*\),\n", '', s, flags=re.M)
    assert n <= 1, hid
    wr(VF, s)


def keep_maps():
    """The moved sights keep the Google Maps link checked on 2026-12-08."""
    s = rd('cities.ts')
    urls = {}
    for old, new in MOVED.items():
        m = re.search(r'id: "%s",\n(?:(?!\n      \},).)*?mapsUrl: "([^"]*)"' % old, s, re.S)
        urls[new] = m[1]
    return urls


def set_maps(urls):
    s = rd('cities.ts')
    for hid, url in urls.items():
        s, n = re.subn(r'(id: "%s",\n(?:(?!\n      \},).)*?mapsUrl: ")([^"]*)"' % hid, lambda m: m[1] + url + '"', s, count=1, flags=re.S)
        assert n == 1, hid
    wr('cities.ts', s)


def fix_itineraries():
    s = rd('itinerary-north.ts')
    for old, new in ITIN:
        assert s.count(old) == 1, old
        s = s.replace(old, new)
    wr('itinerary-north.ts', s)


def geo_moves():
    g = json.load(open(GEO))
    geo = rd('geo.ts')
    for old, new in MOVED.items():
        m = re.search(rf"^  '{re.escape(old)}': \[([-\d.]+), ([-\d.]+)\]", geo, re.M)
        if m:
            g[new] = [float(m[1]), float(m[2])]
        g.pop(old, None)
    json.dump(g, open(GEO, 'w'), ensure_ascii=False, indent=2)
    open(GEO, 'a').write('\n')


if __name__ == '__main__':
    own = []
    for c in CITIES:
        own += c['daytrips']
        c['daytrips'] = []
    urls = keep_maps()
    geo_moves()
    for old in MOVED:
        remove_sight(old)
    T.CITIES = CITIES
    T.main()
    set_maps(urls)
    fix_itineraries()
    for base, entry in own:
        add_trip(f"'{base}'" if '-' in base else base, entry)
    print(len(CITIES), 'cities')
