#!/usr/bin/env python3
"""France batch 1 (2026-12-04, user decision): 24 towns that were only 'nearby / day trip' sights of another city
become cities of their own, and the base city's day-trip card points to them. The base city's sight is removed
(its pin, visit line and itinerary entry go with it), except Versailles and Chantilly, which stay on the Paris list
as well (user decision). Reuses the batch-3 writer (add_daytrip_places3.main).

Sources: French and English Wikipedia for facts; the sights' own pages for hours where they publish them
(read 2026-12-04); bus and train times from Transitous (api.transitous.org, official GTFS) for Tuesday
15 December 2026. Visit notes carried over from the base city were checked in 2026-10. Run once."""
import json
import re

import add_daytrip_places3 as T
from add_daytrip_places import rd, wr, js
from add_daytrip_places3 import trip, village

K = '2026-12'
GEO = __import__('os').path.join(__import__('os').path.dirname(__file__), 'itinerary', 'geo-manual.json')
FREE = '무료입니다.|Free.'
SNCF = "      ta('sncf'),\n"
RF = 'routes-fr.ts'
MRS = "['Marseille Provence (MRS)', '마르세유 프로방스 공항 (MRS)', '{}']"
NCE = "['Nice Côte d\\'Azur (NCE)', '니스 코트다쥐르 공항 (NCE)', '{}']"
BSL = "['EuroAirport Basel-Mulhouse-Freiburg (BSL)', '유로에어포트 바젤 (BSL)', '{}']"
BIQ = "['Biarritz Pays Basque (BIQ)', '비아리츠 공항 (BIQ)', '{}']"
CDG = "['Paris-Charles de Gaulle (CDG)', '파리 샤를드골 공항 (CDG)', '{}']"
ORY = "['Paris-Orly (ORY)', '파리 오를리 공항 (ORY)', '{}']"
LYS = "['Lyon-Saint Exupéry (LYS)', '리옹 생텍쥐페리 공항 (LYS)', '{}']"
RNS = "['Rennes–Saint-Jacques (RNS)', '렌 생자크 공항 (RNS)', '{}']"
UIP = "['Quimper Bretagne (UIP)', '캥페르 공항 (UIP)', '{}']"
LRH = "['La Rochelle–Île de Ré (LRH)', '라로셸 공항 (LRH)', '{}']"
BOD = "['Bordeaux-Mérignac (BOD)', '보르도 메리냐크 공항 (BOD)', '{}']"
TLS = "['Toulouse-Blagnac (TLS)', '툴루즈 블라냐크 공항 (TLS)', '{}']"


def A(t, how):
    return t.format(how)


def hubs(air, rail):
    return f"    air: [{', '.join(air)}],\n    rail: [{', '.join(rail)}],\n"


def H(ko, en, dko, den, maps, group=None, **v):
    d = dict(ko=ko, en=en, dko=dko, den=den, maps=maps, visit=v)
    if group:
        d['group'] = group
    return d


def R(*rows):
    """routes-fr rows: (from, to, mode, minutes, from station, to station, note)."""
    out = ''
    for a, b, m, n, fs, ts, note in rows:
        out += f"  [{js(a)}, {js(b)}, {js(m)}, {n}, false, {js(fs)}, {js(ts)}" + (f", {js(note)}" if note else '') + '],\n'
    return [(RF, r"^  \['luxembourg-city', 'metz', .*\],\n", out)]


def C(**k):
    d = dict(country='fr', hubs_file='hubs-west.ts', hubs_before='  // —— mc ——\n', itin_file='itinerary-fr.ts',
             itin_before='  monaco: {', visit_file='visit-fr.ts', visit_after=r"^  'riquewihr-h6': v\(.*\),\n",
             stay_before='  monaco: [', transit_before='  monaco: {', apps=SNCF, places=None, daytrips=[])
    d.update(k)
    return d


# base-city sights that become these cities: (sight id, keep on the base list)
PROMOTED = {
    'versailles': ('paris-h7', True), 'chantilly': ('paris-h40', True), 'perouges': ('lyon-h11', False),
    'villefranche-sur-mer': ('nice-h8', False), 'saint-remy-de-provence': ('les-baux-de-provence-h4', False),
    'roussillon': ('gordes-h5', False), 'fontaine-de-vaucluse': ('isle-sur-la-sorgue-h5', False),
    'vaison-la-romaine': ('orange-h5', False), 'chateauneuf-du-pape': ('avignon-h6', False),
    'eguisheim': ('colmar-h5', False), 'mulhouse': ('colmar-h7', False), 'kaysersberg': ('riquewihr-h5', False),
    'epernay': ('reims-h5', False), 'dinan': ('saint-malo-h4', False), 'cancale': ('saint-malo-h5', False),
    'concarneau': ('quimper-h5', False), 'pont-aven': ('quimper-h6', False), 'saint-jean-de-luz': ('biarritz-h4', False),
    'espelette': ('bayonne-h5', False), 'ile-de-re': ('la-rochelle-h3', False), 'cognac': ('la-rochelle-h6', False),
    'cordes-sur-ciel': ('albi-h5', False), 'beaune': ('dijon-h8', False), 'chablis': ('vezelay-h6', False),
}

CITIES = [
    # ——— Île-de-France ———
    C(id='versailles', after='paris', group_title='일드프랑스', ko='베르사유', en='Versailles', native='Versailles', lat=48.8049, lng=2.1204,
      blurb=['루이 14세가 궁전을 옮기며 세운 계획도시. 1682년부터 혁명까지 100년 넘게 사실상 프랑스의 수도였습니다.',
             'The town Louis XIV built around his palace—France’s de facto capital from 1682 until the Revolution.'],
      highlights=[
          H('베르사유 궁전', 'Palace of Versailles', '루이 14세의 궁전으로, 거울의 방과 왕의 거처, 왕실 예배당이 있습니다. 정원과 함께 유네스코 세계유산입니다.', 'Louis XIV’s palace, with the Hall of Mirrors, the royal apartments and the Royal Chapel—a UNESCO World Heritage Site together with its gardens.', 'Palace of Versailles',
            min=180, max=240, c='mon', b='req', s='https://en.chateauversailles.fr/', t='https://ticket.chateauversailles.fr/en', n='월요일과 1월 1일·5월 1일·12월 25일에 쉽니다. 궁전 입장은 시간 지정 예약이 필요하고, 겨울에는 9시~17시 30분에 엽니다.|Closed on Mondays and on 1 January, 1 May and 25 December. Palace entry needs a timed slot; in winter it opens 9:00–17:30.', k=K),
          H('베르사유 정원', 'Gardens of Versailles', '앙드레 르노트르가 설계한 프랑스식 정원으로, 대운하와 분수, 숲길이 궁전 앞에 펼쳐집니다. 봄~가을 주말에는 음악 분수 쇼가 열립니다.', 'André Le Nôtre’s formal gardens, with the Grand Canal, fountains and groves laid out before the palace; musical fountain shows run on weekends from spring to autumn.', 'Gardens of Versailles',
            min=90, max=150, s='https://en.chateauversailles.fr/'),
          H('트리아농과 왕비의 마을', 'Trianon estate and the Queen’s Hamlet', '정원 북쪽의 그랑 트리아농·프티 트리아농과, 마리 앙투아네트가 지은 시골 마을 풍경의 왕비의 마을입니다.', 'The Grand and Petit Trianon in the north of the park, and Marie Antoinette’s rustic Queen’s Hamlet.', 'Petit Trianon Versailles',
            min=90, max=120, c='mon', s='https://en.chateauversailles.fr/', n='월요일에 쉽니다. 겨울에는 12시~17시 30분에 엽니다.|Closed on Mondays; in winter it opens 12:00–17:30.', k=K),
          H('왕의 채소밭', 'Potager du Roi', '1683년 라 캥티니가 루이 14세의 식탁을 위해 만든 9헥타르의 채소·과일 정원입니다.', 'The 9-hectare kitchen garden La Quintinie created in 1683 to feed Louis XIV’s court.', 'Potager du Roi Versailles',
            min=45, max=60),
          H('생루이 대성당', 'Cathédrale Saint-Louis', '1754년에 봉헌된 로카유 양식 성당으로, 1802년 베르사유 교구가 생기며 대성당이 됐습니다.', 'A rococo church consecrated in 1754 that became a cathedral when the diocese of Versailles was created in 1802.', 'Cathédrale Saint-Louis de Versailles',
            min=15, max=20, b='no', n=FREE),
      ],
      hubs=hubs([A(ORY, '차로 약 30분|about 30 min by car'), A(CDG, '대중교통으로 약 1시간 30분|about 1 hr 30 min by public transport')],
                ["['Versailles Château Rive Gauche', '베르사유 샤토 리브고슈역', 'RER C · 궁전까지 걸어서 약 10분|RER C · about 10 min walk to the palace']",
                 "['Versailles-Chantiers', '베르사유 샹티에역', '몽파르나스발 열차|trains from Montparnasse']"]),
      itinerary={'days': [['', 1, 2, 3], ['', 4, 5]]},
      season='궁전은 월요일에 쉬고 화요일·주말과 여름에 가장 붐빕니다. 수~금요일 아침 첫 시간대가 한산합니다.|The palace is closed on Mondays and busiest on Tuesdays, weekends and in summer; the first slot on Wednesday to Friday mornings is quietest.',
      stay=village('파리', 'Paris', 'Paris', '파리에서 RER C로 약 40분입니다.', 'About 40 min from Paris on the RER C.', '궁전 앞 시내', 'the town by the palace'),
      routes=R(('paris', 'versailles', 'train', 40, '파리 시내 RER C역|Paris RER C stations', '베르사유 샤토 리브고슈역|Versailles Château Rive Gauche', 'RER C')),
      transit=dict(modes=['walk', 'train', 'bus'], ko='역에서 궁전까지 걸어갑니다. 정원과 트리아농은 넓어서 꼬마 열차나 자전거를 빌리면 편합니다.', en='Walk from the station to the palace; the gardens and Trianon are big, so the little train or a hired bike helps.'),
      daytrips=[]),
    C(id='chantilly', after='versailles', group_title='일드프랑스', ko='샹티이', en='Chantilly', native='Chantilly', lat=49.1878, lng=2.4612,
      blurb=['숲에 둘러싸인 성과 경마장의 도시. 콩데 공작 가문이 살던 샹티이 성에는 콩데 미술관이 있습니다.',
             'A town of forest, château and racecourse; the Château de Chantilly, home of the Princes of Condé, houses the Musée Condé.'],
      highlights=[
          H('샹티이 성과 콩데 미술관', 'Château de Chantilly and Musée Condé', '콩데 공작 가문의 성으로, 오말 공작이 모은 그림과 장서를 전시하는 콩데 미술관이 있습니다.', 'The château of the Princes of Condé, home to the Musée Condé with the Duke of Aumale’s paintings and library.', 'Château de Chantilly',
            min=120, max=180, c='tue', s='https://chateaudechantilly.fr/', n='화요일에 쉽니다. 파리 북역에서 기차로 약 25분, 역에서 성까지 걸어서 약 25분입니다.|Closed on Tuesdays. About 25 min by train from Paris Gare du Nord, then a 25-minute walk.', k='2026-10'),
          H('대마구간과 말 박물관', 'Great Stables and Horse Museum', '성 앞의 18세기 대마구간으로, 말 박물관과 승마 공연이 열립니다.', 'The 18th-century Great Stables by the château, with the horse museum and equestrian shows.', 'Grandes Écuries Chantilly',
            min=60, max=90, c='tue', s='https://chateaudechantilly.fr/', n='성과 같은 표로 들어가며 화요일에 쉽니다.|Included in the château ticket; closed on Tuesdays.'),
          H('샹티이 경마장', 'Chantilly Racecourse', '숲 가장자리의 경마장으로, 1836년부터 프랑스 더비(조키 클럽상)가, 1843년부터 디안상이 열립니다.', 'The racecourse on the forest edge, home of the Prix du Jockey Club since 1836 and the Prix de Diane since 1843.', 'Hippodrome de Chantilly',
            min=30, max=45, b='no', n='경주일이 아니면 바깥에서 봅니다.|Outside race days you see it from outside.'),
      ],
      hubs=hubs([A(CDG, '차로 약 30분|about 30 min by car')],
                ["['Gare de Chantilly-Gouvieux', '샹티이-구비외역', '파리 북역발 지역 열차|regional trains from Paris Gare du Nord']"]),
      itinerary={'days': [['', 1, 2, 3]]},
      season='성은 화요일에 쉽니다. 6월 초 조키 클럽상과 디안상 주말에는 마을이 붐빕니다.|The château is closed on Tuesdays; the Jockey Club and Diane race weekends in June are busy.',
      stay=village('파리', 'Paris', 'Paris', '파리 북역에서 기차로 약 25분입니다.', 'About 25 min by train from Paris Gare du Nord.', '샹티이', 'Chantilly'),
      routes=R(('paris', 'chantilly', 'train', 25, '파리 북역|Paris Gare du Nord', '샹티이-구비외역|Chantilly-Gouvieux', '지역 열차(TER)|TER regional train')),
      transit=dict(modes=['walk', 'train', 'bus'], ko='역에서 성까지 경마장 옆길로 걸어서 약 25분입니다.', en='From the station it is about a 25-minute walk to the château past the racecourse.'),
      daytrips=[]),
    # ——— Auvergne-Rhône-Alpes ———
    C(id='perouges', after='lyon', group_title='오베르뉴론알프', ko='페루주', en='Pérouges', native='Pérouges', lat=45.9036, lng=5.1783,
      blurb=['리옹에서 북동쪽으로 30km, 앵강 평야를 내려다보는 언덕 위의 성벽 마을. 자갈길과 중세 가옥이 그대로 남았습니다.',
             'A walled medieval town on a hill above the Ain plain, 30 km north-east of Lyon, with cobbled lanes and old houses intact.'],
      highlights=[
          H('중세 성벽 마을', 'Medieval walled town', '두 겹 성문 안으로 자갈길과 목조·석조 가옥이 이어지는 마을입니다.', 'Cobbled lanes of timber and stone houses inside a double ring of gates.', 'Pérouges cité médiévale',
            min=60, max=90, b='no', n=FREE),
          H('티예이 광장', 'Place du Tilleul', '마을 한가운데의 광장으로, 혁명 때 심은 자유의 보리수가 서 있고 설탕 뿌린 납작 과자 갈레트 드 페루주를 파는 가게가 모여 있습니다.', 'The square at the heart of the town, with the liberty lime tree and the shops selling galette de Pérouges, a sugared flat cake.', 'Place du Tilleul Pérouges',
            min=20, max=30, b='no', n=FREE),
          H('생트마리마들렌 성당', 'Church of Sainte-Marie-Madeleine', '성벽의 일부를 이루는 요새 성당으로, 1912년 역사 기념물로 지정됐습니다.', 'A fortified church built into the town walls, listed as a historic monument in 1912.', 'Église Sainte-Marie-Madeleine Pérouges',
            min=15, max=20, b='no', n=FREE),
      ],
      hubs=hubs([A(LYS, '차로 약 25분|about 25 min by car')],
                ["['Gare de Meximieux-Pérouges', '멕시미외-페루주역', '마을까지 걸어서 약 20분|about 20 min walk to the village']"]),
      itinerary={'days': [['', 1, 2, 3]]},
      season='작은 마을이라 반나절이면 충분합니다. 봄·가을 주말에 당일 손님이 많습니다.|A small village for half a day; spring and autumn weekends bring day-trippers.',
      stay=village('리옹', 'Lyon', 'Lyon', '리옹에서 기차로 약 35분 뒤 걸어서 약 20분입니다.', 'About 35 min by train from Lyon, then a 20-minute walk.'),
      routes=R(('lyon', 'perouges', 'train', 35, '리옹 파르디외역|Lyon Part-Dieu', '멕시미외-페루주역|Meximieux-Pérouges', '역에서 마을까지 걸어서 약 20분|about 20 min walk from the station')),
      transit=dict(modes=['walk', 'train'], ko='마을 안은 걸어서 다닙니다. 역에서 언덕길을 걸어 오릅니다.', en='Walk the village; from the station it is an uphill walk.'),
      daytrips=[('lyon', trip('perouges', '언덕 위 성벽 마을의 자갈길을 걷고, 티예이 광장에서 갈레트 드 페루주를 맛봅니다.|Walk the cobbled lanes of the walled hill town and try galette de Pérouges on Place du Tilleul.'))]),
    # ——— Grand Est ———
    C(id='epernay', after='reims', group_title='그랑테스트', ko='에페르네', en='Épernay', native='Épernay', lat=49.0410, lng=3.9576,
      blurb=['샴페인 하우스가 늘어선 샹파뉴 거리의 도시. 거리 밑으로 샴페인을 숙성하는 긴 지하 저장고가 뻗어 있습니다.',
             'The town of the Avenue de Champagne, where the great houses age their wine in long cellars beneath the street.'],
      highlights=[
          H('샹파뉴 거리', 'Avenue de Champagne', '샴페인 하우스의 저택들이 늘어선 약 1km 거리로, 지하에는 저장고가 이어집니다.', 'About a kilometre of champagne-house mansions, with cellars running beneath them.', 'Avenue de Champagne Épernay',
            min=45, max=60, b='no', n='거리는 무료이고, 저장고 견학은 하우스마다 예약합니다.|The avenue is free; book cellar tours with each house.'),
          H('모에 에 샹동', 'Moët & Chandon', '1743년에 세운 샴페인 하우스로, 샹파뉴 거리의 저장고를 견학하고 시음합니다.', 'The champagne house founded in 1743; tour its cellars on the avenue and taste.', 'Moët & Chandon Épernay',
            min=60, max=90, b='req', s='https://www.moet.com/', n='견학은 예약해야 합니다.|Tours must be booked.'),
          H('샴페인·지역 고고학 박물관(샤토 페리에)', 'Champagne and Regional Archaeology Museum (Château Perrier)', '샹파뉴 거리의 샤토 페리에에 자리한 박물관으로, 샴페인 만드는 과정과 지역 고고학 유물을 보여 줍니다.', 'A museum in the Château Perrier on the Avenue de Champagne, on how champagne is made and on the region’s archaeology.', 'Château Perrier Épernay',
            min=60, max=90),
      ],
      hubs=hubs([A(CDG, '차로 약 1시간 40분|about 1 hr 40 min by car')],
                ["['Gare d\\'Épernay', '에페르네역', '파리 동역·랭스발 열차|trains from Paris Est and Reims']"]),
      itinerary={'days': [['', 1, 2, 3]]},
      season='포도 수확은 9월이고, 저장고 견학은 일 년 내내 합니다. 하우스마다 견학 날짜가 달라 미리 예약하세요.|The harvest is in September; cellar tours run all year, but each house has its own days, so book ahead.',
      stay=village('랭스', 'Reims', 'Reims', '랭스에서 기차로 약 35분입니다.', 'About 35 min by train from Reims.', '에페르네', 'Épernay'),
      routes=R(('reims', 'epernay', 'train', 35, '랭스역|Reims', '에페르네역|Épernay', 'TER'),
               ('paris', 'epernay', 'train', 80, '파리 동역|Paris Gare de l\'Est', '에페르네역|Épernay', '지역 열차(TER)|TER regional train')),
      transit=dict(modes=['walk', 'train'], ko='역에서 샹파뉴 거리까지 걸어서 약 10분입니다.', en='The Avenue de Champagne is about a 10-minute walk from the station.'),
      daytrips=[('reims', trip('epernay', '샹파뉴 거리를 걷고 샴페인 하우스 저장고를 견학합니다. 견학은 예약해야 합니다.|Walk the Avenue de Champagne and tour a champagne house’s cellars; tours must be booked.')),
                ('paris', trip('epernay', '샹파뉴 거리의 샴페인 하우스 저장고를 견학합니다. 견학은 예약해야 합니다.|Cellar tours at the champagne houses on the Avenue de Champagne; tours must be booked.'))]),
    C(id='eguisheim', after='colmar', group_title='그랑테스트', ko='에기스하임', en='Eguisheim', native='Eguisheim', lat=48.0428, lng=7.3069,
      blurb=['성을 중심으로 골목이 동그랗게 감겨 도는 알자스 와인 마을입니다.',
             'An Alsace wine village whose lanes wind in rings around its castle.'],
      highlights=[
          H('동그란 골목 마을', 'The ringed village', '성을 가운데 두고 둥글게 이어진 골목에 알록달록한 목조 가옥이 늘어서 있습니다.', 'Colourful half-timbered houses along lanes that circle the castle.', 'Eguisheim',
            min=60, max=90, b='no', n=FREE),
          H('에기스하임 성과 생레옹 예배당', 'Eguisheim castle and Saint-Léon chapel', '마을 한가운데 성터에 교황 레오 9세를 기리는 예배당이 서 있습니다.', 'The chapel to Pope Leo IX on the castle site at the centre of the village.', 'Château Saint-Léon Eguisheim',
            min=15, max=20, b='no', n=FREE),
      ],
      hubs=hubs([A(BSL, '바젤·뮐루즈|Basel / Mulhouse')], ["['Gare de Colmar', '콜마르역', '버스로 약 20분|about 20 min by bus']"]),
      itinerary={'days': [['', 1, 2]]},
      season='11월 말~12월 크리스마스 마켓과 9~10월 수확철에 붐빕니다.|Busy during the Christmas market from late November and at harvest in September–October.',
      stay=village('콜마르', 'Colmar', 'Colmar', '콜마르에서 버스로 약 20분입니다.', 'About 20 min by bus from Colmar.'),
      routes=R(('colmar', 'eguisheim', 'bus', 20, '콜마르|Colmar', '에기스하임|Eguisheim', None)),
      transit=dict(modes=['walk', 'bus'], ko='마을은 걸어서 다닙니다. 콜마르까지 버스가 다닙니다.', en='Walk the village; buses run to Colmar.'),
      daytrips=[('colmar', trip('eguisheim', '성을 중심으로 둥글게 감긴 골목을 걷고 와인 저장고에서 시음합니다.|Walk the lanes that ring the castle and taste at a wine cellar.'))]),
    C(id='kaysersberg', after='eguisheim', group_title='그랑테스트', ko='카이저스베르크', en='Kaysersberg', native='Kaysersberg', lat=48.1389, lng=7.2636,
      blurb=['포도밭 골짜기의 알자스 마을로, 언덕 위 성터와 바이스강의 요새 다리가 있습니다. 알베르트 슈바이처가 태어난 곳입니다.',
             'An Alsace village in a vineyard valley, with a ruined hilltop castle and a fortified bridge over the Weiss; Albert Schweitzer was born here.'],
      highlights=[
          H('구시가와 요새 다리', 'Old town and fortified bridge', '바이스강을 건너는 요새 다리 양쪽으로 목조 가옥과 골목이 이어집니다.', 'Half-timbered houses and lanes on both sides of the fortified bridge over the Weiss.', 'Pont fortifié Kaysersberg',
            min=45, max=60, b='no', n=FREE),
          H('카이저스베르크 성터', 'Kaysersberg castle ruins', '13세기 성의 폐허로, 둥근 망루에서 마을과 포도밭이 내려다보입니다.', 'The ruins of a 13th-century castle; its round keep looks over the village and vineyards.', 'Château de Kaysersberg',
            min=30, max=45, b='no', n=FREE),
      ],
      hubs=hubs([A(BSL, '바젤·뮐루즈|Basel / Mulhouse')], ["['Gare de Colmar', '콜마르역', '버스로 약 30분|about 30 min by bus']"]),
      itinerary={'days': [['', 1, 2]]},
      season='11월 말~12월 크리스마스 마켓 때 매우 붐빕니다.|Very busy during the Christmas market from late November.',
      stay=village('콜마르', 'Colmar', 'Colmar', '콜마르에서 버스로 약 30분입니다.', 'About 30 min by bus from Colmar.'),
      routes=R(('colmar', 'kaysersberg', 'bus', 30, '콜마르|Colmar', '카이저스베르크|Kaysersberg', None)),
      transit=dict(modes=['walk', 'bus'], ko='마을은 걸어서 다닙니다. 콜마르까지 버스가 다닙니다.', en='Walk the village; buses run to Colmar.'),
      daytrips=[('colmar', trip('kaysersberg', '요새 다리 옆 골목을 걷고 성터에 올라 포도밭을 내려다봅니다.|Walk the lanes by the fortified bridge and climb to the castle ruins above the vineyards.'))]),
    C(id='mulhouse', after='kaysersberg', group_title='그랑테스트', ko='뮐루즈', en='Mulhouse', native='Mulhouse', lat=47.7457, lng=7.3389,
      blurb=['스위스 국경 가까운 알자스 남부의 산업 도시. 국립 자동차 박물관과 유럽 최대의 철도 박물관이 있습니다.',
             'An industrial city in southern Alsace near the Swiss border, home to the national car museum and Europe’s largest railway museum.'],
      highlights=[
          H('국립 자동차 박물관', 'Cité de l’Automobile', '슐룸프 형제의 수집품을 바탕으로 500대가 넘는 차를 전시하는, 세계에서 가장 큰 자동차 컬렉션입니다.', 'The world’s largest car collection—over 500 vehicles, built on the Schlumpf brothers’ collection.', 'Cité de l\'Automobile Mulhouse',
            min=120, max=180, s='https://www.musee-automobile.fr/', n='뮐루즈역에서 트램으로 갑니다.|Take the tram from Mulhouse station.'),
          H('시테 뒤 트랭(철도 박물관)', 'Cité du Train', '프랑스 국철의 옛 열차를 모은 유럽 최대의 철도 박물관입니다.', 'Europe’s largest railway museum, with the French railways’ historic trains.', 'Cité du Train Mulhouse',
            min=120, max=180),
          H('레위니옹 광장과 시청', 'Place de la Réunion and town hall', '벽화로 덮인 르네상스 시청이 서 있는 광장으로, 시청 안에 역사 박물관이 있습니다.', 'The square with the painted Renaissance town hall, which houses the city’s history museum.', 'Hôtel de ville de Mulhouse',
            min=30, max=45, b='no'),
          H('생테티엔 개신교회', 'Temple Saint-Étienne', '레위니옹 광장의 신고딕 교회로, 프랑스에서 가장 높은 개신교 교회입니다.', 'The neo-Gothic church on Place de la Réunion, the tallest Protestant church in France.', 'Temple Saint-Étienne Mulhouse',
            min=15, max=20),
      ],
      hubs=hubs([A(BSL, '버스로 약 30분|about 30 min by bus')], ["['Gare de Mulhouse-Ville', '뮐루즈역', 'TGV·지역 열차|TGV and regional trains']"]),
      itinerary={'days': [['', 3, 4, 1], ['', 2]]},
      season='박물관 도시라 날씨와 상관없이 일 년 내내 좋습니다.|A museum city that works in any weather all year.',
      stay=[('뮐루즈역과 시내', 'Station and centre', 'Mulhouse centre', '처음 가는 여행에 추천|Best for a first visit', '역과 레위니옹 광장이 걸어서 가깝고 박물관행 트램이 다닙니다.|Station and Place de la Réunion within walking distance, with trams to the museums.'),
            ('콜마르에서 다녀오기', 'Base in Colmar', 'Colmar', '거점에서 다녀오기|Day trip from a base', '콜마르에서 기차로 약 20분입니다.|About 20 min by train from Colmar.')],
      routes=R(('colmar', 'mulhouse', 'train', 20, '콜마르역|Colmar', '뮐루즈역|Mulhouse-Ville', 'TER'),
               ('strasbourg', 'mulhouse', 'train', 55, '스트라스부르역|Strasbourg', '뮐루즈역|Mulhouse-Ville', 'TER'),
               ('basel', 'mulhouse', 'train', 20, '바젤 SBB역|Basel SBB', '뮐루즈역|Mulhouse-Ville', 'TER · TGV')),
      transit=dict(modes=['walk', 'tram', 'bus', 'train'], ko='시내는 걸어서 다닙니다. 자동차 박물관과 철도 박물관은 트램·버스로 갑니다.', en='Walk the centre; take the tram or bus to the car and railway museums.'),
      daytrips=[('colmar', trip('mulhouse', '국립 자동차 박물관과 철도 박물관(시테 뒤 트랭)을 묶어 하루를 보냅니다.|A day at the national car museum and the Cité du Train railway museum.')),
                ('basel', trip('mulhouse', '국경을 넘어 국립 자동차 박물관과 철도 박물관을 봅니다.|Across the border for the national car museum and the railway museum.'))]),
    # ——— Brittany ———
    C(id='dinan', after='saint-malo', group_title='브르타뉴', ko='디낭', en='Dinan', native='Dinan', lat=48.4545, lng=-2.0467,
      blurb=['랑스강 위 언덕에 자리한 성벽 도시. 둘레 2.6km의 중세 성벽과 목조 가옥 골목이 남아 있습니다.',
             'A walled town on a hill above the Rance, with 2.6 km of medieval ramparts and lanes of timber-framed houses.'],
      highlights=[
          H('디낭 성벽', 'Dinan ramparts', '둘레 약 2.6km의 중세 성벽으로, 15세기 브르타뉴 공국에서 렌·낭트 다음으로 큰 요새 도시였습니다.', 'About 2.6 km of medieval walls; in the 15th century Dinan was the duchy of Brittany’s third stronghold after Rennes and Nantes.', 'Remparts de Dinan',
            min=45, max=60, b='no', n=FREE),
          H('제르쥐알 거리와 디낭 항구', 'Rue du Jerzual and the port', '목조 가옥이 늘어선 가파른 옛길로, 랑스 강변의 작은 항구까지 내려갑니다.', 'A steep old street of timber-framed houses running down to the little port on the Rance.', 'Rue du Jerzual Dinan',
            min=45, max=60, b='no', n=FREE),
          H('생소뵈르 성당', 'Basilica of Saint-Sauveur', '12세기에 짓기 시작한 성당으로, 뒤쪽 영국식 정원에서 랑스 계곡이 내려다보입니다.', 'A basilica begun in the 12th century; the English Garden behind it looks over the Rance valley.', 'Basilique Saint-Sauveur Dinan',
            min=15, max=20, b='no', n=FREE),
          H('디낭 성', 'Dinan castle', '14세기 성으로, 안에 시립 박물관이 있습니다.', 'A 14th-century castle housing the town museum.', 'Château de Dinan',
            min=45, max=60),
      ],
      hubs=hubs([A(RNS, '렌|Rennes')], ["['Gare de Dinan', '디낭역', '렌·생말로 방면 지역 열차|regional trains towards Rennes and Saint-Malo']"]),
      itinerary={'days': [['', 1, 3, 2, 4]]},
      season='여름에는 성벽 안 골목과 항구가 붐빕니다. 봄·가을이 걷기 좋습니다.|The lanes and port are busy in summer; spring and autumn are best for walking.',
      stay=village('생말로', 'Saint-Malo', 'Saint-Malo', '생말로에서 버스로 약 50분입니다.', 'About 50 min by bus from Saint-Malo.', '성벽 안 구시가', 'the walled old town'),
      routes=R(('saint-malo', 'dinan', 'bus', 50, '생말로|Saint-Malo', '디낭|Dinan', None),
               ('rennes', 'dinan', 'bus', 70, '렌|Rennes', '디낭|Dinan', None)),
      transit=dict(modes=['walk', 'bus', 'train'], ko='성벽 안은 걸어서 다닙니다. 항구까지는 가파른 내리막입니다.', en='Walk inside the walls; the street down to the port is steep.'),
      daytrips=[]),
    C(id='cancale', after='dinan', group_title='브르타뉴', ko='캉칼', en='Cancale', native='Cancale', lat=48.6763, lng=-1.8517,
      blurb=['몽생미셸만을 바라보는 굴의 마을. 썰물 때 드러나는 굴 양식장과 항구의 굴 시장으로 유명합니다.',
             'An oyster town facing the bay of Mont-Saint-Michel, known for its oyster beds and its harbour oyster market.'],
      highlights=[
          H('굴 시장', 'Oyster market', '라울 항구 방파제 옆 노점에서 갓 깐 굴을 사서 바닷가에서 먹습니다.', 'Stalls by the jetty at Port de la Houle sell freshly opened oysters to eat by the sea.', 'Marché aux huîtres Cancale',
            min=45, max=60, b='no'),
          H('라울 항구', 'Port de la Houle', '굴 양식장과 식당이 늘어선 항구로, 날이 맑으면 만 건너 몽생미셸이 보입니다.', 'The harbour of oyster beds and restaurants; on a clear day Mont-Saint-Michel shows across the bay.', 'Port de la Houle Cancale',
            min=30, max=45, b='no', n=FREE),
          H('그루앵 곶', 'Pointe du Grouin', '캉칼 북쪽 끝의 곶으로, 에메랄드 해안의 절벽과 바다가 펼쳐집니다.', 'The headland at Cancale’s northern tip, with Emerald Coast cliffs and sea views.', 'Pointe du Grouin Cancale',
            min=45, max=60, b='no', n=FREE),
      ],
      hubs=hubs([A(RNS, '렌|Rennes')], ["['Gare de Saint-Malo', '생말로역', '버스로 약 30분|about 30 min by bus']"]),
      itinerary={'days': [['', 2, 1, 3]]},
      season='굴은 일 년 내내 나옵니다. 바닷가 산책은 날씨가 좋은 날 하세요.|Oysters are sold all year; save the coastal walk for a fine day.',
      stay=village('생말로', 'Saint-Malo', 'Saint-Malo', '생말로에서 버스로 약 30분입니다.', 'About 30 min by bus from Saint-Malo.', '캉칼', 'Cancale'),
      routes=R(('saint-malo', 'cancale', 'bus', 30, '생말로|Saint-Malo', '캉칼|Cancale', None)),
      transit=dict(modes=['walk', 'bus'], ko='항구와 마을은 걸어서 다닙니다. 그루앵 곶은 해안 길로 걸어갈 수 있습니다.', en='Walk the harbour and town; the coastal path leads to the Pointe du Grouin.'),
      daytrips=[]),
    C(id='concarneau', after='quimper', group_title='브르타뉴', ko='콩카르노', en='Concarneau', native='Concarneau', lat=47.8723, lng=-3.9180,
      blurb=['성벽으로 둘러싸인 작은 섬 \'빌 클로즈\'를 품은 어항 도시. 다리 하나로 시내와 이어집니다.',
             'A fishing port built around the Ville Close, a small walled island linked to the town by a bridge.'],
      highlights=[
          H('빌 클로즈', 'Ville Close', '15~16세기 성벽으로 둘러싸인 작은 섬으로, 콩카르노의 옛 중심입니다. 성벽 위를 걸을 수 있습니다.', 'A small island ringed by 15th–16th-century walls, the old heart of Concarneau; you can walk the ramparts.', 'Ville Close Concarneau',
            min=60, max=90, b='no'),
          H('어업 박물관', 'Fishing Museum', '빌 클로즈 안의 박물관으로, 콩카르노 어업의 역사와 옛 어선을 보여 줍니다.', 'A museum in the Ville Close on the history of Concarneau’s fishing, with an old trawler.', 'Musée de la Pêche Concarneau',
            min=60, max=90),
      ],
      hubs=hubs([A(UIP, '캥페르|Quimper')], ["['Gare de Quimper', '캥페르역', '버스로 약 45분|about 45 min by bus']"]),
      itinerary={'days': [['', 1, 2]]},
      season='8월 파랑 그물 축제(Fête des Filets Bleus) 때 붐빕니다.|The Fête des Filets Bleus in August draws crowds.',
      stay=village('캥페르', 'Quimper', 'Quimper', '캥페르에서 버스로 약 45분입니다.', 'About 45 min by bus from Quimper.', '콩카르노', 'Concarneau'),
      routes=R(('quimper', 'concarneau', 'bus', 45, '캥페르|Quimper', '콩카르노|Concarneau', None)),
      transit=dict(modes=['walk', 'bus', 'ferry'], ko='빌 클로즈와 항구는 걸어서 다닙니다. 항구 건너편으로 작은 배가 다닙니다.', en='Walk the Ville Close and harbour; a small boat crosses the harbour.'),
      daytrips=[]),
    C(id='pont-aven', after='concarneau', group_title='브르타뉴', ko='퐁타벤', en='Pont-Aven', native='Pont-Aven', lat=47.8553, lng=-3.7467,
      blurb=['아벤강의 물레방아 마을. 고갱과 \'퐁타벤파\' 화가들이 머물며 그림을 그린 곳입니다.',
             'A mill village on the Aven where Gauguin and the Pont-Aven School painted.'],
      highlights=[
          H('퐁타벤 미술관', 'Musée de Pont-Aven', '1985년에 문을 연 미술관으로, 퐁타벤과 브르타뉴에서 그림을 그린 화가들의 작품을 모았습니다.', 'A museum opened in 1985 for the artists who painted in Pont-Aven and Brittany.', 'Musée de Pont-Aven',
            min=60, max=90, c='mon', s='https://museepontaven.fr/', n='월요일에 쉽니다.|Closed on Mondays.', k=K),
          H('아벤 강변과 사랑의 숲', 'Aven riverside and Bois d’Amour', '물레방아와 바위 사이로 흐르는 강을 따라 화가들이 걷던 숲길이 이어집니다.', 'Riverside paths among the mills and rocks, into the wood the painters walked.', 'Bois d\'Amour Pont-Aven',
            min=45, max=60, b='no', n=FREE),
          H('트레말로 예배당', 'Chapelle de Trémalo', '16세기 예배당으로, 고갱의 「황색 그리스도」에 영감을 준 나무 십자가상이 있습니다.', 'A 16th-century chapel whose wooden crucifix inspired Gauguin’s Yellow Christ.', 'Chapelle de Trémalo Pont-Aven',
            min=15, max=20, b='no'),
      ],
      hubs=hubs([A(UIP, '캥페르|Quimper')], ["['Gare de Quimperlé', '캥페를레역', '버스로 약 30분|about 30 min by bus']"]),
      itinerary={'days': [['', 1, 2, 3]]},
      season='작은 마을이라 반나절이면 충분합니다.|A small village for half a day.',
      stay=village('캥페르', 'Quimper', 'Quimper', '캥페르에서 버스로 약 1시간 30분입니다.', 'About 1 hr 30 by bus from Quimper.'),
      routes=R(('concarneau', 'pont-aven', 'bus', 35, '콩카르노|Concarneau', '퐁타벤|Pont-Aven', None)),
      transit=dict(modes=['walk', 'bus'], ko='마을은 걸어서 다닙니다. 트레말로 예배당은 마을에서 걸어서 약 15분입니다.', en='Walk the village; the Trémalo chapel is about 15 minutes on foot.'),
      daytrips=[('concarneau', trip('pont-aven', '고갱의 마을에서 미술관을 보고 강변 숲길을 걷습니다. 미술관은 월요일에 쉽니다.|Gauguin’s village: the museum and the riverside woods; the museum closes on Mondays.'))]),
    # ——— Nouvelle-Aquitaine ———
    C(id='ile-de-re', after='la-rochelle', group_title='누벨아키텐', ko='레 섬', en='Île de Ré', native='Île de Ré', lat=46.2031, lng=-1.3672,
      blurb=['라로셸 앞바다에 다리로 이어진 평평한 섬. 염전과 자전거 길, 보방이 쌓은 생마르탱드레의 요새가 있습니다.',
             'A flat island off La Rochelle, reached by bridge, with salt marshes, cycle paths and Vauban’s fortifications at Saint-Martin-de-Ré.'],
      highlights=[
          H('생마르탱드레 요새', 'Fortifications of Saint-Martin-de-Ré', '보방이 설계한 성벽과 성채로, 보방 요새군의 하나로 유네스코 세계유산입니다.', 'Vauban’s walls and citadel, a UNESCO World Heritage Site as part of the Fortifications of Vauban.', 'Saint-Martin-de-Ré fortifications',
            min=60, max=90, b='no', n=FREE),
          H('생마르탱드레 항구', 'Saint-Martin-de-Ré harbour', '요새 안 둥근 항구로, 카페와 가게가 둘러싸고 있습니다.', 'The round harbour inside the walls, lined with cafés and shops.', 'Port de Saint-Martin-de-Ré',
            min=45, max=60, b='no', n=FREE),
          H('아르앙레', 'Ars-en-Ré', '\'프랑스에서 가장 아름다운 마을\'에 든 섬 서쪽 마을로, 검은색·흰색 종탑이 바다 표지 역할을 합니다.', 'A village in the west of the island, one of the “most beautiful villages of France”, whose black-and-white spire served as a sea mark.', 'Ars-en-Ré',
            min=45, max=60, b='no', n=FREE),
          H('고래 등대', 'Phare des Baleines', '섬 서쪽 끝의 등대로, 계단을 올라 섬과 바다를 내려다봅니다.', 'The lighthouse at the island’s western tip; climb the stairs for views over the island and sea.', 'Phare des Baleines',
            min=45, max=60),
      ],
      hubs=hubs([A(LRH, '다리 건너 약 20분|about 20 min over the bridge')], ["['Gare de La Rochelle', '라로셸역', '버스로 약 1시간|about 1 hr by bus']"]),
      itinerary={'days': [['', 1, 2], ['', 3, 4]]},
      season='여름에는 다리와 섬 길이 붐빕니다. 봄·가을이 자전거 타기 좋습니다.|The bridge and island roads are busy in summer; spring and autumn are best for cycling.',
      stay=village('라로셸', 'La Rochelle', 'La Rochelle', '라로셸에서 버스로 약 1시간입니다.', 'About 1 hr by bus from La Rochelle.', '생마르탱드레', 'Saint-Martin-de-Ré'),
      routes=R(('la-rochelle', 'ile-de-re', 'bus', 60, '라로셸|La Rochelle', '생마르탱드레|Saint-Martin-de-Ré', None)),
      transit=dict(modes=['bike', 'bus', 'walk'], ko='섬에는 자전거 길이 잘 나 있어 자전거를 빌려 다니는 사람이 많습니다. 마을 사이로 버스도 다닙니다.', en='The island has good cycle paths and most visitors hire a bike; buses also link the villages.'),
      daytrips=[]),
    C(id='cognac', after='ile-de-re', group_title='누벨아키텐', ko='코냑', en='Cognac', native='Cognac', lat=45.6947, lng=-0.3297,
      blurb=['샤랑트 강변의 브랜디 도시. 헤네시·레미 마르탱·마르텔 같은 코냑 하우스가 저장고를 열어 견학을 받습니다.',
             'The brandy town on the Charente, where houses such as Hennessy, Rémy Martin and Martell open their cellars to visitors.'],
      highlights=[
          H('코냑 하우스 견학', 'Cognac house tours', '1765년에 세운 헤네시를 비롯한 코냑 하우스들이 저장고 견학과 시음을 운영합니다.', 'The cognac houses, Hennessy (founded in 1765) among them, run cellar tours and tastings.', 'Hennessy Cognac',
            min=90, max=120, b='rec', n='하우스마다 견학 날짜가 달라 미리 예약하는 편이 좋습니다.|Each house has its own tour days, so book ahead.'),
          H('코냑 성(발루아 성)', 'Château de Cognac (Château des Valois)', '프랑수아 1세가 태어난 성으로, 지금은 코냑 하우스의 저장고로 쓰입니다.', 'The castle where François I was born, now used as a cognac house’s cellars.', 'Château de Cognac',
            min=60, max=90),
          H('코냑 장인 박물관', 'Musée des savoir-faire du cognac', '포도 재배부터 증류, 병입까지 코냑이 만들어지는 모든 단계를 보여 주는 박물관입니다.', 'A museum on every stage of making cognac, from the vineyard to distilling and bottling.', 'Musée des savoir-faire du cognac',
            min=60, max=90),
      ],
      hubs=hubs([A(BOD, '차로 약 1시간 40분|about 1 hr 40 min by car')], ["['Gare de Cognac', '코냑역', '앙굴렘·생트행 지역 열차|regional trains to Angoulême and Saintes']"]),
      itinerary={'days': [['', 1, 2, 3]]},
      season='코냑 하우스 견학은 일 년 내내 하지만 겨울에는 날짜가 줄어듭니다.|Cognac houses run tours all year, with fewer dates in winter.',
      stay=village('라로셸', 'La Rochelle', 'La Rochelle', '라로셸에서 기차로 약 1시간 40분(생트 환승)입니다.', 'About 1 hr 40 by train from La Rochelle, changing at Saintes.', '코냑 시내', 'Cognac'),
      routes=R(('la-rochelle', 'cognac', 'train', 100, '라로셸역|La Rochelle', '코냑역|Cognac', '생트 환승|change at Saintes')),
      transit=dict(modes=['walk', 'bus', 'train'], ko='코냑 하우스와 성은 시내 강변에 모여 있어 걸어서 다닙니다.', en='The cognac houses and castle are close together by the river, so walk.'),
      daytrips=[]),
    C(id='saint-jean-de-luz', after='biarritz', group_title='누벨아키텐', ko='생장드뤼즈', en='Saint-Jean-de-Luz', native='Saint-Jean-de-Luz', lat=43.3880, lng=-1.6610,
      blurb=['바스크 해안의 어항 마을. 1660년 루이 14세가 스페인 공주와 결혼식을 올린 곳입니다.',
             'A Basque fishing port where Louis XIV married the Spanish infanta in 1660.'],
      highlights=[
          H('생장바티스트 성당', 'Church of Saint-Jean-Baptiste', '루이 14세가 결혼식을 올린 성당으로, 바스크 지방에서 손꼽히게 웅장한 17세기 금박 목조 제단화가 있습니다.', 'The church where Louis XIV married, with one of the grandest 17th-century gilded wooden altarpieces in the Basque Country.', 'Église Saint-Jean-Baptiste Saint-Jean-de-Luz',
            min=20, max=30, b='no', n=FREE),
          H('루이 14세의 집', 'Maison Louis XIV', '결혼식 때 루이 14세가 머문 항구 앞 저택입니다.', 'The harbour-front house where Louis XIV stayed for his wedding.', 'Maison Louis XIV Saint-Jean-de-Luz',
            min=30, max=45),
          H('항구와 해변', 'Harbour and beach', '방파제로 감싸인 만 안쪽의 모래 해변과 어항입니다. 건너편은 시부르입니다.', 'The sandy beach and fishing harbour inside the sheltered bay, with Ciboure across the water.', 'Grande Plage Saint-Jean-de-Luz',
            min=45, max=60, b='no', n=FREE),
      ],
      hubs=hubs([A(BIQ, '차로 약 20분|about 20 min by car')], ["['Gare de Saint-Jean-de-Luz–Ciboure', '생장드뤼즈-시부르역', '바욘·앙다이행 열차|trains to Bayonne and Hendaye']"]),
      itinerary={'days': [['', 1, 2, 3]]},
      season='여름 해변철에 붐빕니다. 6월 말 생장 축제가 열립니다.|Busy in the summer beach season; the Saint-Jean festival is in late June.',
      stay=village('비아리츠', 'Biarritz', 'Biarritz', '비아리츠에서 기차나 버스로 약 30분입니다.', 'About 30 min from Biarritz by train or bus.', '생장드뤼즈', 'Saint-Jean-de-Luz'),
      routes=R(('bayonne', 'saint-jean-de-luz', 'train', 25, '바욘역|Bayonne', '생장드뤼즈-시부르역|Saint-Jean-de-Luz–Ciboure', 'TER'),
               ('biarritz', 'saint-jean-de-luz', 'train', 15, '비아리츠역|Biarritz', '생장드뤼즈-시부르역|Saint-Jean-de-Luz–Ciboure', 'TER · 역은 시내에서 버스로 약 10분|TER · Biarritz station is about 10 min from town by bus')),
      transit=dict(modes=['walk', 'bus', 'train'], ko='항구와 구시가는 걸어서 다닙니다.', en='Walk the harbour and old town.'),
      daytrips=[]),
    C(id='espelette', after='bayonne', group_title='누벨아키텐', ko='에스플레트', en='Espelette', native='Ezpeleta', lat=43.3407, lng=-1.4475,
      blurb=['붉은 고추로 유명한 바스크 산골 마을. 가을이면 하얀 집 벽에 고추 다발을 말립니다.',
             'A Basque hill village famous for its red peppers, hung in strings on white house walls in autumn.'],
      highlights=[
          H('고추 마을', 'Pepper village', '원산지 보호를 받는 에스플레트 고추를 말리는 하얀 집과 고추 가게가 늘어선 마을입니다.', 'White houses hung with drying peppers and shops selling the protected-origin piment d’Espelette.', 'Espelette village',
            min=60, max=90, b='no', n=FREE),
          H('에스플레트 성', 'Château d’Espelette', '마을 한가운데의 옛 성으로, 지금은 마을 사무소와 관광 안내소로 쓰입니다.', 'The old castle in the village centre, now the town hall and tourist office.', 'Château d\'Espelette',
            min=15, max=20, b='no'),
      ],
      hubs=hubs([A(BIQ, '차로 약 30분|about 30 min by car')], ["['Gare de Bayonne', '바욘역', '버스로 약 50분|about 50 min by bus']"]),
      itinerary={'days': [['', 1, 2]]},
      season='10월 마지막 주말 고추 축제 때 붐빕니다. 고추 다발은 늦여름~가을에 걸립니다.|Busy at the pepper festival on the last weekend of October; the pepper strings hang from late summer to autumn.',
      stay=village('바욘', 'Bayonne', 'Bayonne', '바욘에서 버스로 약 50분입니다.', 'About 50 min by bus from Bayonne.'),
      routes=R(('bayonne', 'espelette', 'bus', 50, '바욘|Bayonne', '에스플레트|Espelette', None)),
      transit=dict(modes=['walk', 'bus'], ko='마을은 걸어서 다닙니다. 바욘행 버스는 편수가 적습니다.', en='Walk the village; buses to Bayonne are infrequent.'),
      daytrips=[]),
    # ——— Occitania ———
    C(id='cordes-sur-ciel', after='albi', group_title='옥시타니', ko='코르드쉬르시엘', en='Cordes-sur-Ciel', native='Cordes-sur-Ciel', lat=44.0636, lng=1.9531,
      blurb=['언덕 꼭대기에 쌓은 13세기 요새 마을. 안개가 낀 날이면 마을이 구름 위에 뜬 것처럼 보여 \'하늘 위의 코르드\'라 불립니다.',
             'A 13th-century fortified town on a hilltop; on misty days it seems to float above the clouds, hence “Cordes in the sky”.'],
      highlights=[
          H('언덕 위 요새 마을', 'Hilltop fortified town', '고딕 저택과 성문이 늘어선 가파른 길을 따라 언덕 꼭대기의 시장 광장까지 오릅니다.', 'Climb the steep street of Gothic houses and gates to the covered market at the top.', 'Cordes-sur-Ciel',
            min=60, max=90, b='no', n=FREE),
          H('샤를 포르탈 박물관', 'Musée Charles Portal', '코르드와 주변 지역의 역사와 문화유산을 보여 주는 박물관입니다.', 'The museum of the art, history and heritage of Cordes and its area.', 'Musée Charles Portal Cordes-sur-Ciel',
            min=30, max=45),
      ],
      hubs=hubs([A(TLS, '차로 약 1시간 10분|about 1 hr 10 min by car')], ["['Gare de Cordes-Vindrac', '코르드-뱅드락역', '마을까지 약 5km · 버스|about 5 km to the village · bus']"]),
      itinerary={'days': [['', 1, 2]]},
      season='7월 중순 중세 축제(Grand Fauconnier) 때 붐빕니다.|Busy during the Grand Fauconnier medieval festival in mid-July.',
      stay=village('알비', 'Albi', 'Albi', '알비에서 버스로 약 50분입니다.', 'About 50 min by bus from Albi.'),
      routes=R(('albi', 'cordes-sur-ciel', 'bus', 50, '알비|Albi', '코르드쉬르시엘|Cordes-sur-Ciel', None)),
      transit=dict(modes=['walk', 'bus'], ko='마을 안은 가파른 오르막길을 걸어서 다닙니다.', en='Walk the village’s steep streets.'),
      daytrips=[]),
    # ——— Bourgogne-Franche-Comté ———
    C(id='beaune', after='dijon', group_title='부르고뉴프랑슈콩테', ko='본', en='Beaune', native='Beaune', lat=47.0236, lng=4.8378,
      blurb=['부르고뉴 와인의 중심지. 알록달록한 유약 기와 지붕의 오스피스 드 본이 상징입니다.',
             'The capital of Burgundy wine, symbolised by the glazed-tile roofs of the Hospices de Beaune.'],
      highlights=[
          H('오스피스 드 본', 'Hospices de Beaune', '1443년 부르고뉴 공작의 재상 니콜라 롤랭이 세운 자선 병원으로, 유약 기와 지붕과 판 데르 베이던의 「최후의 심판」 제단화가 유명합니다.', 'The charity hospital founded in 1443 by Nicolas Rolin, chancellor to the Duke of Burgundy, famed for its glazed-tile roofs and Rogier van der Weyden’s Last Judgement altarpiece.', 'Hospices de Beaune',
            min=60, max=90, s='https://www.hospices-de-beaune.com/'),
          H('노트르담 성당', 'Collegiate Church of Notre-Dame', '12세기 후반에 짓기 시작한 부르고뉴 마지막 대형 로마네스크 성당 가운데 하나로, 15세기 태피스트리가 있습니다.', 'One of the last great Romanesque churches in Burgundy, begun in the late 12th century, with 15th-century tapestries.', 'Basilique Notre-Dame de Beaune',
            min=20, max=30, b='no'),
          H('와인 저장고 시음', 'Wine cellar tastings', '구시가 밑으로 이어진 와인 하우스의 지하 저장고에서 부르고뉴 와인을 시음합니다.', 'Taste Burgundy wines in the wine houses’ cellars beneath the old town.', 'Marché aux Vins Beaune',
            min=60, max=90),
      ],
      hubs=hubs([A(LYS, '차로 약 1시간 50분|about 1 hr 50 min by car')], ["['Gare de Beaune', '본역', '디종·리옹행 열차|trains to Dijon and Lyon']"]),
      itinerary={'days': [['', 1, 2, 3]]},
      season='11월 셋째 주말 오스피스 드 본 와인 경매 때 숙소가 빨리 찹니다.|Rooms go fast for the Hospices de Beaune wine auction on the third weekend of November.',
      stay=village('디종', 'Dijon', 'Dijon', '디종에서 기차로 약 25분입니다.', 'About 25 min by train from Dijon.', '성벽 안 구시가', 'the walled old town'),
      routes=R(('dijon', 'beaune', 'train', 25, '디종역|Dijon-Ville', '본역|Beaune', 'TER'),
               ('lyon', 'beaune', 'train', 95, '리옹 파르디외역|Lyon Part-Dieu', '본역|Beaune', 'TER')),
      transit=dict(modes=['walk', 'train'], ko='성벽 안 구시가는 걸어서 다닙니다. 역에서 오스피스까지 걸어서 약 15분입니다.', en='Walk the walled old town; the Hospices are about 15 minutes on foot from the station.'),
      daytrips=[]),
    C(id='chablis', after='vezelay', group_title='부르고뉴프랑슈콩테', ko='샤블리', en='Chablis', native='Chablis', lat=47.8147, lng=3.7982,
      blurb=['같은 이름의 화이트 와인을 만드는 스랭강 가의 와인 마을. 포도밭 언덕이 마을을 둘러쌉니다.',
             'The wine village on the Serein that gives its name to the white wine, ringed by vineyard slopes.'],
      highlights=[
          H('샤블리 마을과 포도밭', 'Chablis village and vineyards', '스랭강 가의 마을에서 그랑 크뤼 포도밭 언덕을 바라보며 걷습니다.', 'Walk the village on the Serein with views of the grand cru slopes.', 'Chablis',
            min=60, max=90, b='no', n=FREE),
          H('와인 시음', 'Wine tastings', '마을의 와인 하우스와 생산자 저장고에서 샤블리를 시음합니다.', 'Taste Chablis at the village’s wine houses and growers’ cellars.', 'Chablis wine tasting',
            min=60, max=90),
      ],
      hubs=hubs([A(ORY, '차로 약 2시간|about 2 hr by car')], ["['Gare d\\'Auxerre-Saint-Gervais', '오세르역', '버스로 약 30분|about 30 min by bus']"]),
      itinerary={'days': [['', 1, 2]]},
      season='9~10월 수확철에 포도밭이 가장 분주합니다. 와인 하우스는 일 년 내내 시음을 받습니다.|The vineyards are busiest at harvest in September–October; wine houses offer tastings all year.',
      stay=village('베즐레', 'Vézelay', 'Vézelay', '베즐레에서 차로 약 50분입니다.', 'About 50 min by car from Vézelay.'),
      routes=[],
      transit=dict(modes=['walk', 'bus'], ko='마을은 걸어서 다닙니다. 오세르까지 버스가 다니지만 편수가 적습니다.', en='Walk the village; buses to Auxerre are infrequent.'),
      daytrips=[('vezelay', trip('chablis', '샤블리 와인 마을에서 시음합니다. 대중교통이 불편해 차로 갑니다.|Wine tasting in Chablis; public transport is awkward, so drive.', '차로 약 50분|About 50 min by car'))]),
    # ——— Provence-Alpes-Côte d’Azur ———
    C(id='saint-remy-de-provence', after='les-baux-de-provence', group_title='프로방스알프코트다쥐르', ko='생레미드프로방스', en='Saint-Rémy-de-Provence', native='Saint-Rémy-de-Provence', lat=43.7895, lng=4.8317,
      blurb=['알피유 산맥 북쪽의 프로방스 마을. 반 고흐가 생폴드모졸 요양원에 머물며 「별이 빛나는 밤」을 그렸습니다.',
             'A Provençal town north of the Alpilles, where van Gogh painted The Starry Night while at the Saint-Paul-de-Mausole asylum.'],
      highlights=[
          H('생폴드모졸 수도원', 'Saint-Paul-de-Mausole', '반 고흐가 1889~90년에 머문 요양원으로, 11세기 로마네스크 회랑과 그가 쓰던 방을 재현한 공간이 있습니다.', 'The asylum where van Gogh stayed in 1889–90, with an 11th-century Romanesque cloister and a reconstruction of his room.', 'Saint-Paul-de-Mausole',
            min=60, max=90, s='https://www.saintpauldemausole.fr/'),
          H('글라눔 유적', 'Glanum', '켈트족이 세우고 그리스·로마의 영향을 받은 고대 도시 유적입니다.', 'The ruins of an ancient city founded by the Celts and shaped by Greek and Roman influence.', 'Glanum',
            min=60, max=90, s='https://www.site-glanum.fr/', n='성인 9유로, 26세 미만 무료입니다.|Adults €9, free under 26.', k=K),
          H('구시가', 'Old town', '플라타너스 가로수 안쪽으로 분수 광장과 골목이 이어집니다. 수요일 아침 시장이 큽니다.', 'Fountain squares and lanes inside the ring of plane trees; the Wednesday morning market is big.', 'Saint-Rémy-de-Provence centre',
            min=45, max=60, b='no', n=FREE),
      ],
      hubs=hubs([A(MRS, '차로 약 50분|about 50 min by car')], ["['Gare d\\'Avignon Centre', '아비뇽 상트르역', '버스로 약 50분|about 50 min by bus']"]),
      itinerary={'days': [['', 3, 1, 2]]},
      season='수요일 아침 시장이 유명합니다. 여름은 덥고 붐비니 봄·가을이 좋습니다.|The Wednesday market is famous; summer is hot and crowded, so spring and autumn are best.',
      stay=village('아비뇽', 'Avignon', 'Avignon', '아비뇽에서 버스로 약 50분입니다.', 'About 50 min by bus from Avignon.'),
      routes=R(('avignon', 'saint-remy-de-provence', 'bus', 50, '아비뇽|Avignon', '생레미드프로방스|Saint-Rémy-de-Provence', None)),
      transit=dict(modes=['walk', 'bus'], ko='구시가는 걸어서 다닙니다. 생폴드모졸과 글라눔은 시내에서 남쪽으로 걸어서 약 20분입니다.', en='Walk the old town; Saint-Paul-de-Mausole and Glanum are about 20 minutes south on foot.'),
      daytrips=[('avignon', trip('saint-remy-de-provence', '반 고흐가 머문 생폴드모졸과 글라눔 유적을 보고 구시가를 걷습니다.|Van Gogh’s Saint-Paul-de-Mausole, the Glanum ruins and the old town.'))]),
    C(id='roussillon', after='gordes', group_title='프로방스알프코트다쥐르', ko='루시용', en='Roussillon', native='Roussillon', lat=43.9022, lng=5.2928,
      blurb=['붉은 황토 절벽 위의 뤼베롱 마을. 집들도 황토빛으로 칠해져 있습니다.',
             'A Luberon village above red ochre cliffs, its houses painted in ochre tones.'],
      highlights=[
          H('황토 길', 'Sentier des Ocres', '옛 황토 채석장을 30분 또는 60분 코스로 걷는 길로, 노랑에서 붉은색까지 흙빛이 이어집니다.', 'A 30- or 60-minute walk through old ochre quarries in shades from yellow to red.', 'Sentier des Ocres Roussillon',
            min=45, max=60),
          H('루시용 마을', 'Roussillon village', '황토빛 집이 모인 \'프랑스에서 가장 아름다운 마을\'로, 꼭대기에서 뤼베롱이 내려다보입니다.', 'One of the “most beautiful villages of France”, its ochre houses topped by a view over the Luberon.', 'Roussillon Vaucluse',
            min=45, max=60, b='no', n=FREE),
      ],
      hubs=hubs([A(MRS, '차로 약 1시간 10분|about 1 hr 10 min by car')], ["['Gare d\\'Avignon TGV', '아비뇽 TGV역', '약 45km · 차나 투어|about 45 km · car or tour']"]),
      itinerary={'days': [['', 1, 2]]},
      season='여름 한낮의 황토 길은 매우 덥습니다. 아침이나 저녁에 걸으세요.|The ochre path is very hot at midday in summer; walk it in the morning or evening.',
      stay=village('고르드', 'Gordes', 'Gordes', '고르드에서 차로 약 15분입니다.', 'About 15 min by car from Gordes.'),
      routes=[],
      transit=dict(modes=['walk', 'taxi'], ko='마을 안은 걸어서 다닙니다. 대중교통이 거의 없어 차나 투어로 갑니다.', en='Walk the village; there is almost no public transport, so come by car or tour.'),
      daytrips=[('gordes', trip('roussillon', '황토 절벽 사이 길을 걷고 황토빛 마을을 둘러봅니다.|Walk among the ochre cliffs and around the ochre village.', '차로 약 15분|About 15 min by car'))]),
    C(id='fontaine-de-vaucluse', after='isle-sur-la-sorgue', group_title='프로방스알프코트다쥐르', ko='퐁텐드보클뤼즈', en='Fontaine-de-Vaucluse', native='Fontaine-de-Vaucluse', lat=43.9223, lng=5.1269,
      blurb=['절벽 밑에서 소르그강이 솟아나는 마을. 프랑스 본토에서 물이 가장 많이 솟는 샘이 있습니다.',
             'The village where the Sorgue rises at the foot of a cliff, from mainland France’s largest spring.'],
      highlights=[
          H('보클뤼즈 샘', 'Fontaine de Vaucluse spring', '절벽 밑 동굴에서 소르그강이 솟아나는 샘으로, 봄에 물이 가장 많습니다.', 'The spring in a cave at the foot of the cliff where the Sorgue rises, fullest in spring.', 'Fontaine de Vaucluse',
            min=45, max=60, b='no', n=FREE),
          H('소르그 강변 마을', 'Sorgue riverside village', '맑은 물이 흐르는 강가를 따라 옛 물레방아와 가게, 카페가 이어집니다.', 'Old mill wheels, shops and cafés along the clear river.', 'Fontaine-de-Vaucluse village',
            min=30, max=45, b='no', n=FREE),
      ],
      hubs=hubs([A(MRS, '차로 약 1시간|about 1 hr by car')], ["['Gare de L\\'Isle - Fontaine-de-Vaucluse', '릴-퐁텐드보클뤼즈역', '버스로 약 10분|about 10 min by bus']"]),
      itinerary={'days': [['', 2, 1]]},
      season='샘은 봄(3~4월)에 물이 가장 많고, 늦여름에는 줄어듭니다.|The spring is fullest in March–April and lowest in late summer.',
      stay=village('릴쉬르라소르그', 'L’Isle-sur-la-Sorgue', 'L\'Isle-sur-la-Sorgue', '릴쉬르라소르그에서 버스로 약 10분입니다.', 'About 10 min by bus from L’Isle-sur-la-Sorgue.'),
      routes=R(('isle-sur-la-sorgue', 'fontaine-de-vaucluse', 'bus', 10, '릴쉬르라소르그|L\'Isle-sur-la-Sorgue', '퐁텐드보클뤼즈|Fontaine-de-Vaucluse', None)),
      transit=dict(modes=['walk', 'bus'], ko='마을에서 샘까지 강변을 따라 걸어서 약 15분입니다.', en='The spring is about 15 minutes’ walk up the river from the village.'),
      daytrips=[('\'isle-sur-la-sorgue\'', trip('fontaine-de-vaucluse', '소르그강이 솟아나는 샘까지 강변을 걷습니다.|Walk up the river to the spring where the Sorgue rises.'))]),
    C(id='vaison-la-romaine', after='orange', group_title='프로방스알프코트다쥐르', ko='베종라로맹', en='Vaison-la-Romaine', native='Vaison-la-Romaine', lat=44.2405, lng=5.0745,
      blurb=['로마 유적 위에 선 프로방스 마을. 2,000년 된 로마 다리 건너 언덕 위에 중세 윗마을이 있습니다.',
             'A Provençal town on Roman ruins; across a 2,000-year-old Roman bridge stands the medieval upper town.'],
      highlights=[
          H('로마 유적(퓌맹·라 빌라스)', 'Roman sites (Puymin and La Villasse)', '로마 시대 저택과 거리, 극장이 남은 두 유적지입니다.', 'Two sites with Roman houses, streets and a theatre.', 'Site archéologique Puymin Vaison-la-Romaine',
            min=90, max=120),
          H('로마 다리', 'Roman bridge', '우베즈강을 한 아치로 건너는 2,000년 된 다리로, 지금도 차가 다닙니다.', 'A 2,000-year-old single-arch bridge over the Ouvèze, still carrying traffic.', 'Pont romain Vaison-la-Romaine',
            min=15, max=20, b='no', n=FREE),
          H('윗마을(오트빌)', 'Upper town (Haute-Ville)', '다리 건너 언덕 위 중세 마을로, 꼭대기 성터에서 몽방투가 보입니다.', 'The medieval hill town across the bridge; the castle ruins at the top look out to Mont Ventoux.', 'Haute-Ville Vaison-la-Romaine',
            min=45, max=60, b='no', n=FREE),
          H('노트르담드나자레트 대성당', 'Cathedral of Notre-Dame-de-Nazareth', '로마 유적 옆의 로마네스크 옛 대성당으로, 회랑이 남아 있습니다.', 'The Romanesque former cathedral beside the Roman ruins, with its cloister.', 'Cathédrale Notre-Dame-de-Nazareth Vaison-la-Romaine',
            min=20, max=30),
      ],
      hubs=hubs([A(MRS, '차로 약 1시간 40분|about 1 hr 40 min by car')], ["['Gare d\\'Orange', '오랑주역', '버스로 약 50분|about 50 min by bus']"]),
      itinerary={'days': [['', 1, 4, 2, 3]]},
      season='화요일 아침 시장이 큽니다. 7월 무용 축제 때 로마 극장에서 공연이 열립니다.|The Tuesday morning market is big; the July dance festival is staged in the Roman theatre.',
      stay=village('오랑주', 'Orange', 'Orange', '오랑주에서 버스로 약 50분입니다.', 'About 50 min by bus from Orange.'),
      routes=R(('orange', 'vaison-la-romaine', 'bus', 50, '오랑주|Orange', '베종라로맹|Vaison-la-Romaine', None)),
      transit=dict(modes=['walk', 'bus'], ko='유적과 윗마을은 걸어서 다닙니다. 윗마을은 오르막입니다.', en='Walk between the ruins and the upper town; the upper town is uphill.'),
      daytrips=[('orange', trip('vaison-la-romaine', '로마 유적과 로마 다리를 보고 중세 윗마을에 오릅니다.|The Roman ruins and bridge, then up to the medieval upper town.'))]),
    C(id='chateauneuf-du-pape', after='vaison-la-romaine', group_title='프로방스알프코트다쥐르', ko='샤토뇌프뒤파프', en='Châteauneuf-du-Pape', native='Châteauneuf-du-Pape', lat=44.0565, lng=4.8330,
      blurb=['아비뇽 교황의 여름 성이 남은 와인 마을. 같은 이름의 남부 론 와인으로 유명합니다.',
             'A wine village crowned by the ruins of the Avignon popes’ summer castle, famed for its southern Rhône wine.'],
      highlights=[
          H('교황의 성터', 'Popes’ castle ruins', '아비뇽 교황이 14세기에 지은 성의 남은 벽으로, 포도밭과 론강 계곡이 내려다보입니다.', 'The remaining walls of the castle the Avignon popes built in the 14th century, looking over the vineyards and the Rhône valley.', 'Château de Châteauneuf-du-Pape',
            min=30, max=45, b='no', n=FREE),
          H('와인 저장고 시음', 'Wine cellar tastings', '마을 곳곳의 생산자 저장고에서 샤토뇌프뒤파프 와인을 시음합니다.', 'Taste Châteauneuf-du-Pape at the growers’ cellars around the village.', 'Châteauneuf-du-Pape caves',
            min=60, max=120),
      ],
      hubs=hubs([A(MRS, '차로 약 1시간 10분|about 1 hr 10 min by car')], ["['Gare d\\'Orange', '오랑주역', '버스로 약 30분|about 30 min by bus']"]),
      itinerary={'days': [['', 1, 2]]},
      season='9~10월이 포도 수확철입니다. 여름 한낮은 매우 덥습니다.|Harvest is in September–October; summer afternoons are very hot.',
      stay=village('아비뇽', 'Avignon', 'Avignon', '아비뇽에서 차로 약 25분입니다.', 'About 25 min by car from Avignon.'),
      routes=R(('orange', 'chateauneuf-du-pape', 'bus', 30, '오랑주|Orange', '샤토뇌프뒤파프|Châteauneuf-du-Pape', None)),
      transit=dict(modes=['walk', 'bus'], ko='마을은 걸어서 다닙니다. 버스 편수가 적어 차로 오는 사람이 많습니다.', en='Walk the village; buses are infrequent, so most visitors drive.'),
      daytrips=[('avignon', trip('chateauneuf-du-pape', '교황의 성터에서 론강 계곡을 내려다보고 와인 저장고에서 시음합니다.|The popes’ castle ruins over the Rhône valley and a cellar tasting.', '차로 약 25분 · 버스는 드뭅니다|About 25 min by car; buses are infrequent'))]),
    C(id='villefranche-sur-mer', after='nice', group_title='프로방스알프코트다쥐르', ko='빌프랑슈쉬르메르', en='Villefranche-sur-Mer', native='Villefranche-sur-Mer', lat=43.7040, lng=7.3110,
      blurb=['니스와 모나코 사이 깊은 만에 자리한 항구 마을. 파스텔빛 집들이 물가까지 내려옵니다.',
             'A harbour town on a deep bay between Nice and Monaco, its pastel houses tumbling down to the water.'],
      highlights=[
          H('생피에르 예배당(콕토 예배당)', 'Chapelle Saint-Pierre (Cocteau Chapel)', '항구 앞 어부들의 예배당으로, 장 콕토가 벽화로 꾸몄습니다.', 'The fishermen’s chapel on the harbour, decorated by Jean Cocteau.', 'Chapelle Saint-Pierre Villefranche-sur-Mer',
            min=15, max=20),
          H('오브스퀴르 거리', 'Rue Obscure', '1260년에 만든 130m 길이의 지붕 덮인 골목으로, 옛 성벽을 따라 이어집니다.', 'A 130-metre covered street from 1260, running along the first town wall.', 'Rue Obscure Villefranche-sur-Mer',
            min=15, max=20, b='no', n=FREE),
          H('생텔름 성채', 'Citadelle Saint-Elme', '16세기 성채로, 안에 시청과 작은 미술관들이 있습니다.', 'A 16th-century citadel housing the town hall and small museums.', 'Citadelle Saint-Elme Villefranche-sur-Mer',
            min=30, max=45, b='no'),
          H('항구와 해변', 'Harbour and beach', '만을 따라 카페가 늘어선 항구와 모래 해변입니다.', 'The café-lined harbour and sandy beach along the bay.', 'Plage des Marinières Villefranche-sur-Mer',
            min=45, max=90, b='no', n=FREE),
      ],
      hubs=hubs([A(NCE, '차로 약 25분|about 25 min by car')], ["['Gare de Villefranche-sur-Mer', '빌프랑슈쉬르메르역', '니스·모나코행 지역 열차|regional trains to Nice and Monaco']"]),
      itinerary={'days': [['', 4, 1, 2, 3]]},
      season='여름에는 해변과 기차가 붐빕니다. 대형 크루즈선이 들어오는 날에는 항구가 복잡합니다.|Beaches and trains are crowded in summer, and the harbour is busy on cruise-ship days.',
      stay=village('니스', 'Nice', 'Nice', '니스에서 기차로 약 10분입니다.', 'About 10 min by train from Nice.'),
      routes=R(('nice', 'villefranche-sur-mer', 'train', 10, '니스 빌역|Nice-Ville', '빌프랑슈쉬르메르역|Villefranche-sur-Mer', 'TER'),
               ('monaco', 'villefranche-sur-mer', 'train', 15, '모나코역|Monaco–Monte-Carlo', '빌프랑슈쉬르메르역|Villefranche-sur-Mer', 'TER')),
      transit=dict(modes=['walk', 'train', 'bus'], ko='역에서 항구와 구시가까지 걸어서 내려갑니다.', en='Walk down from the station to the harbour and old town.'),
      daytrips=[]),
]

# day trips from the base cities whose sight moved (added after the base city already had entries or as new keys)
EXTRA_TRIPS = [
    ('paris', trip('versailles', '궁전과 정원, 트리아농까지 보면 하루가 걸립니다. 궁전은 월요일 휴관이고 시간 지정 예약이 필요합니다.|The palace, gardens and Trianon fill a day; the palace is closed on Mondays and needs a timed booking.')),
    ('paris', trip('chantilly', '샹티이 성과 콩데 미술관, 대마구간을 봅니다. 성은 화요일 휴관입니다.|The château, the Musée Condé and the Great Stables; closed on Tuesdays.')),
    ('nice', trip('villefranche-sur-mer', '콕토 예배당과 오브스퀴르 거리를 보고 만의 해변에서 쉽니다.|The Cocteau Chapel, the Rue Obscure and the beach on the bay.')),
    ('\'les-baux-de-provence\'', trip('saint-remy-de-provence', '반 고흐가 머문 생폴드모졸과 글라눔 유적, 구시가를 봅니다.|Van Gogh’s Saint-Paul-de-Mausole, the Glanum ruins and the old town.', '버스로 약 15분 · 하루 몇 편뿐|About 15 min by bus, only a few a day')),
    ('\'saint-malo\'', trip('dinan', '중세 성벽과 제르쥐알 거리를 걷고 랑스 강변 항구로 내려갑니다.|Walk the medieval ramparts and the Rue du Jerzual down to the port on the Rance.')),
    ('\'saint-malo\'', trip('cancale', '항구 굴 시장에서 굴을 맛보고 그루앵 곶까지 해안을 걷습니다.|Oysters at the harbour market, then the coastal path to the Pointe du Grouin.')),
    ('quimper', trip('concarneau', '성벽 섬 빌 클로즈를 걷고 어업 박물관을 봅니다.|Walk the walled Ville Close and visit the fishing museum.')),
    ('biarritz', trip('saint-jean-de-luz', '루이 14세가 결혼한 성당과 항구, 해변을 봅니다.|The church where Louis XIV married, the harbour and the beach.')),
    ('bayonne', trip('saint-jean-de-luz', '루이 14세가 결혼한 성당과 항구, 해변을 봅니다.|The church where Louis XIV married, the harbour and the beach.')),
    ('bayonne', trip('espelette', '고추 다발을 말리는 하얀 집 마을을 걷고 고추 가게에 들릅니다.|Walk the white village hung with drying peppers and stop at the pepper shops.')),
    ('\'la-rochelle\'', trip('ile-de-re', '다리 건너 섬에서 자전거를 빌려 생마르탱드레 요새와 마을을 돕니다.|Over the bridge to hire a bike and ride to Saint-Martin-de-Ré’s fortifications and villages.')),
    ('\'la-rochelle\'', trip('cognac', '코냑 하우스 저장고를 견학하고 시음합니다. 견학은 예약하는 편이 좋습니다.|Tour and taste at a cognac house; booking is advisable.')),
    ('albi', trip('cordes-sur-ciel', '언덕 위 요새 마을의 가파른 길을 걸어 꼭대기 시장 광장까지 오릅니다.|Climb the steep streets of the hilltop fortified town to the market square.')),
    ('quimper', trip('pont-aven', '고갱의 마을에서 미술관을 보고 강변 숲길을 걷습니다. 미술관은 월요일에 쉽니다.|Gauguin’s village: the museum and the riverside woods; the museum closes on Mondays.', '버스로 약 1시간 30분(콩카르노 환승)|About 1 hr 30 by bus, changing at Concarneau')),
    ('riquewihr', trip('kaysersberg', '요새 다리 옆 골목을 걷고 성터에 올라 포도밭을 내려다봅니다.|Walk the lanes by the fortified bridge and climb to the castle ruins above the vineyards.', '차로 약 10분 · 버스는 갈아타야 합니다|About 10 min by car; buses need a change')),
    ('dijon', trip('beaune', '오스피스 드 본과 와인 저장고 시음을 묶습니다.|The Hospices de Beaune plus a cellar tasting.')),
    ('reims', None),  # filled by the city's own daytrips
]


def remove_sight(hid, keep):
    """Drop a base-city sight that became a city: cities.ts block, visit line, manual pin, itinerary entry."""
    if keep:
        return
    s = rd('cities.ts')
    m = re.search(r'\n      \{\n        id: "' + re.escape(hid) + r'",\n.*?\n      \},?', s, re.S)
    if m:
        if m.group(0).endswith('},'):
            s = s[:m.start()] + s[m.end():]
        else:  # last item: drop the comma of the previous item instead
            s = s[:m.start()].rstrip(',') + s[m.end():]
        wr('cities.ts', s)
    s = rd('visit-fr.ts')
    s = re.sub(rf"^  '{re.escape(hid)}': v\(.*\),\n", '', s, flags=re.M)
    wr('visit-fr.ts', s)
    g = json.load(open(GEO))
    g.pop(hid, None)
    json.dump(g, open(GEO, 'w'), ensure_ascii=False, indent=2)
    city, n = hid.rsplit('-h', 1)
    key = f"'{city}'" if '-' in city else city
    s = rd('itinerary-fr.ts')
    m = re.search(rf"^  {re.escape(key)}: (.*?)(?=^  [\w'-]+: |^\}})", s, re.M | re.S)
    assert m, hid
    body = m.group(1)
    # trips that only hold this sight go; otherwise drop the number from the lists
    body2 = re.sub(rf",? ?\[(?:'[^']*'|\"[^\"]*\"), {n}\]", '', body)
    body2 = re.sub(rf"(?<=[\[, ]){n}, ", '', body2) if body2 == body else body2
    body2 = re.sub(rf", {n}(?=[\],])", '', body2)
    body2 = body2.replace('trips: [], ', '').replace(', trips: []', '').replace(', "trips": []', '')
    s = s[:m.start(1)] + body2 + s[m.end(1):]
    wr('itinerary-fr.ts', s)


def add_trip(base, entry):
    s = rd('day-trips.ts')
    m = re.search(rf"^  {base}: \[\n", s, re.M)
    if m:
        end = s.index('\n  ],\n', m.end()) + 1
        s = s[:end] + entry + s[end:]
    else:
        k = s.rindex('\n}')
        s = s[:k] + f'\n  {base}: [\n{entry}  ],' + s[k:]
    wr('day-trips.ts', s)


def fix_itineraries():
    s = rd('itinerary-fr.ts')
    for c in CITIES:
        key = f"'{c['id']}'" if '-' in c['id'] else c['id']
        it = c['itinerary']
        days = ', '.join('[' + ', '.join([js(d[0])] + [str(n) for n in d[1:]]) + ']' for d in it['days'])
        body = f'days: [{days}]'
        s, n = re.subn(rf"^  {re.escape(key)}: \{{.*\}},\n", f'  {key}: {{ {body} }},\n', s, flags=re.M)
        assert n == 1, c['id']
    wr('itinerary-fr.ts', s)


if __name__ == '__main__':
    # the writer adds a city's own daytrips only to an existing base key; route them all through add_trip instead
    own = []
    for c in CITIES:
        own += c['daytrips']
        c['daytrips'] = []
    T.CITIES = CITIES
    T.main()
    fix_itineraries()
    for base, entry in own + [t for t in EXTRA_TRIPS if t[1]]:
        add_trip(base, entry)
    for cid, (hid, keep) in PROMOTED.items():
        remove_sight(hid, keep)
    print(len(CITIES), 'cities')
