#!/usr/bin/env python3
"""Germany batch 1 (2026-12-05, user decision): 17 towns that were only 'day trip' sights of another city become
cities of their own, and the base city's day-trip card points to them. The base city's sights move to the new city
(cities.ts block, visit line, manual pin and itinerary entry are removed from the base). Wörlitz Park stays with
Wittenberg; Dessau gets the Georgium instead.

Sources: German and English Wikipedia for facts (read 2026-12-05); opening days only from the sights' own pages
(phaeno, Roemer- und Pelizaeus-Museum, Historisches Museum der Pfalz, Klimahaus, Schloss Wernigerode, Bayerisches
Armeemuseum, Residenzschloss Ludwigsburg, Blühendes Barock); visit notes carried over from the base city were
checked in 2026-10. Train and bus times from Transitous (api.transitous.org, official GTFS) for Tuesday
15 December 2026. Run once."""
import json
import re

import add_daytrip_places3 as T
from add_daytrip_places import rd, wr, js
from add_daytrip_places3 import trip, village
from add_fr_b1_cities import H, add_trip

K = '2026-12'
GEO = __import__('os').path.join(__import__('os').path.dirname(__file__), 'itinerary', 'geo-manual.json')
FREE = '무료입니다.|Free.'
DB = "      ta('db'),\n"
NEAR = ('근교', 'Nearby')
HAJ = "['Hannover (HAJ)', '하노버 공항 (HAJ)', '{}']"
BER = "BER('{}')"
MUC = "MUC('{}')"
FRA = "FRA('{}')"
BRE = "['Bremen (BRE)', '브레멘 공항 (BRE)', '{}']"
HAM = "['Hamburg (HAM)', '함부르크 공항 (HAM)', '{}']"
RLG = "['Rostock-Laage (RLG)', '로스토크 공항 (RLG)', '{}']"
STR = "['Stuttgart (STR)', '슈투트가르트 공항 (STR)', '{}']"
LEJ = "['Leipzig/Halle (LEJ)', '라이프치히/할레 공항 (LEJ)', '{}']"
DRS = "['Dresden (DRS)', '드레스덴 공항 (DRS)', '{}']"
NUE = "['Nürnberg (NUE)', '뉘른베르크 공항 (NUE)', '{}']"
BSL = "['EuroAirport Basel-Mulhouse-Freiburg (BSL)', '유로에어포트 (BSL)', '{}']"


def A(t, how):
    return t.format(how)


def hubs(air, rail, bus=None):
    out = f"    air: [{', '.join(air)}],\n" + (f"    rail: [{', '.join(rail)}],\n" if rail else '')
    if bus:
        out += f"    bus: [{', '.join(bus)}],\n"
    return out


def R(*rows):
    """routes-central rows: (from, to, mode, minutes, opts dict or None)."""
    out = ''
    for a, b, m, n, o in rows:
        opt = (', { ' + ', '.join(f'{k}: {js(v)}' for k, v in o.items()) + ' }') if o else ''
        out += f"  r({js(a)}, {js(b)}, {js(m)}, {n}{opt}),\n"
    return [('routes-central.ts', r"^  r\('leipzig', 'quedlinburg', .*\),\n", out)]


def C(**k):
    d = dict(country='de', hubs_file='hubs-central.ts', hubs_before='  // —— be ——\n', itin_file='itinerary-central.ts',
             itin_before='  hannover: [', visit_file='visit-benelux.ts', visit_after=r"^  'munich-h19': v\(.*\),\n",
             stay_before='  hannover: [', transit_before='  hannover: {', apps=DB, places=None, daytrips=[])
    d.update(k)
    return d


def centre(ko, en, q, dko, den):
    return [(ko, en, q, '처음 가는 여행에 추천|Best for a first visit', f'{dko}|{den}')]


# base-city sights that move to the new cities
MOVED = ['berlin-h8', 'munich-h9', 'hameln-h4', 'hameln-h5', 'hameln-h6', 'luneburg-h5', 'luneburg-h6', 'bremen-h7',
         'stralsund-h5', 'stralsund-h6', 'mainz-h5', 'mainz-h6', 'rudesheim-h7', 'ulm-h5', 'stuttgart-h7',
         'quedlinburg-h5', 'quedlinburg-h6', 'naumburg-h4', 'naumburg-h5', 'naumburg-h6', 'wittenberg-h5',
         'nordlingen-h4', 'dresden-h10', 'freiburg-h6', 'garmisch-partenkirchen-h6', 'garmisch-partenkirchen-h7']

# itinerary-central.ts lines after the move (exact replacements)
ITIN = [
    ("      ['작센하우젠|Sachsenhausen', 18],\n      ['아우토슈타트|Autostadt', 8],\n", "      ['작센하우젠|Sachsenhausen', 18],\n"),
    ("      ['안덱스 수도원|Andechs', 15],\n      ['아우디 박물관|Audi museum', 9],\n", "      ['안덱스 수도원|Andechs', 15],\n"),
    ("  bremen: { days: [['', 1, 2, 3, 4, 5, 6]], trips: [['브레머하펜|Bremerhaven', 7]] },", "  bremen: { days: [['', 1, 2, 3, 4, 5, 6]] },"),
    ("trips: [['에버바흐 수도원|Eberbach Abbey', 5], ['로렐라이와 바하라흐|Loreley & Bacharach', 6, 7]] },", "trips: [['에버바흐 수도원|Eberbach Abbey', 5], ['로렐라이|Loreley', 6]] },"),
    ("trips: [['바스타이 다리|Bastei Bridge', 10], ['마이센|Meissen', 11],", "trips: [['마이센|Meissen', 11],"),
    ("  freiburg: { days: [['', 1, 2, 3, 4, 5]], trips: [['티티제 호수|Titisee', 6], ['트리베르크|Triberg', 7]] },", "  freiburg: { days: [['', 1, 2, 3, 4, 5]], trips: [['트리베르크|Triberg', 7]] },"),
    ("  'garmisch-partenkirchen': { days: [['', 1, 3, 2, 4, 5]], trips: [['린더호프와 오버아머가우|Linderhof & Oberammergau', 6, 7]] },", "  'garmisch-partenkirchen': { days: [['', 1, 3, 2, 4, 5]] },"),
    ('  quedlinburg: {"days": [["", 1, 2, 3]], "trips": [["보데 협곡|Bode Gorge", 4], ["베르니게로데와 브로켄산|Wernigerode & Brocken", 5, 6]]},', "  quedlinburg: { days: [['', 1, 2, 3]], trips: [['보데 협곡|Bode Gorge', 4]] },"),
    ('  hameln: {"days": [["", 1, 2, 3]], "trips": [["힐데스하임|Hildesheim", 4, 5, 6]]},', "  hameln: { days: [['', 1, 2, 3]] },"),
    ('  luneburg: {"days": [["", 1, 2, 3, 4]], "trips": [["첼레|Celle", 5, 6]]},', "  luneburg: { days: [['', 1, 2, 3, 4]] },"),
    ('  stralsund: {"days": [["", 1, 3, 4, 2]], "trips": [["뤼겐섬|Rügen", 5, 6]]},', "  stralsund: { days: [['', 1, 3, 4, 2]] },"),
    ('  mainz: {"days": [["", 1, 4, 2, 3]], "trips": [["슈파이어|Speyer", 5, 6]]},', "  mainz: { days: [['', 1, 4, 2, 3]] },"),
    ('  ulm: {"days": [["", 1, 3, 2, 4]], "trips": [["튀빙겐|Tübingen", 5]]},', "  ulm: { days: [['', 1, 3, 2, 4]] },"),
    ('  nordlingen: {"days": [["", 2, 1, 3]], "trips": [["딩켈스뷜|Dinkelsbühl", 4]]},', "  nordlingen: { days: [['', 2, 1, 3]] },"),
    ('  wittenberg: {"days": [["", 2, 4, 3, 1]], "trips": [["데사우|Dessau", 5, 6]]},', "  wittenberg: { days: [['', 2, 4, 3, 1]], trips: [['뵈를리츠 정원|Wörlitz Park', 6]] },"),
    ('  naumburg: {"days": [["", 1, 2], ["와인 마을|Wine village", 3]], "trips": [["할레|Halle", 4, 5, 6]]},', "  naumburg: { days: [['', 1, 2], ['와인 마을|Wine village', 3]] },"),
    ("    trips: [['루트비히스부르크 궁전|Ludwigsburg Palace', 7], ['호엔촐레른 성|Hohenzollern Castle', 8]],", "    trips: [['호엔촐레른 성|Hohenzollern Castle', 8]],"),
]

CITIES = [
    # ——— Lower Saxony ———
    C(id='wolfsburg', after='hannover', group_title='니더작센', ko='볼프스부르크', en='Wolfsburg', native='Wolfsburg', lat=52.4231, lng=10.7872,
      blurb=['1938년 폭스바겐 공장과 함께 세운 계획도시. 폭스바겐 본사와 아우토슈타트가 있는 알러강 가의 도시입니다.',
             'A planned town founded in 1938 with the Volkswagen plant, home to VW’s headquarters and the Autostadt on the river Aller.'],
      highlights=[
          H('아우토슈타트', 'Autostadt', '폭스바겐 본사 공장 옆의 자동차 테마파크로, 브랜드별 전시관과 자동차 박물관, 신차를 받아 가는 유리 탑 ‘카 타워’가 있습니다.', 'Volkswagen’s car theme park beside its Wolfsburg plant, with brand pavilions, a car museum and the glass Car Towers where new cars are collected.', 'Autostadt Wolfsburg',
            min=240, max=300, s='https://www.autostadt.de/', n='볼프스부르크역 바로 건너편입니다.|Directly across from Wolfsburg station.'),
          H('파에노 과학관', 'phaeno Science Center', '자하 하디드가 설계해 2005년 문을 연 체험형 과학관으로, 직접 만지고 실험하는 전시물이 가득합니다.', 'A hands-on science centre designed by Zaha Hadid and opened in 2005, full of exhibits to touch and try.', 'phaeno Wolfsburg',
            min=120, max=180, c='mon', s='https://www.phaeno.de/', n='월요일에 쉽니다(공휴일·니더작센 방학 중엔 엶). 12월 24·31일에도 쉽니다.|Closed on Mondays (open on public holidays and in Lower Saxony school holidays) and on 24 and 31 December.', k=K),
          H('볼프스부르크 성', 'Wolfsburg Castle', '1302년 기록에 처음 나오는 물가의 성으로, 17세기에 르네상스 궁전으로 바뀌었습니다. 도시 이름이 이 성에서 왔습니다.', 'A moated castle first recorded in 1302 and turned into a Renaissance palace in the 17th century; the town takes its name from it.', 'Schloss Wolfsburg',
            min=45, max=60),
          H('볼프스부르크 미술관', 'Kunstmuseum Wolfsburg', '1994년 문을 연 현대 미술관으로, 보행자 거리 남쪽 끝에 있습니다.', 'A museum of modern and contemporary art opened in 1994 at the southern end of the pedestrian zone.', 'Kunstmuseum Wolfsburg',
            min=60, max=90),
      ],
      hubs=hubs([A(HAJ, '기차로 약 1시간 10분|about 1 hr 10 by train'), A(BER, '기차로 약 2시간|about 2 hr by train')],
                ["['Wolfsburg Hbf', '볼프스부르크 중앙역', '아우토슈타트 바로 앞|right by the Autostadt']"]),
      itinerary={'days': [['', 1, 3], ['', 2, 4]]},
      season='실내 명소가 많아 계절을 덜 탑니다. 파에노는 월요일에 쉽니다.|Mostly indoor sights, so any season works; phaeno is closed on Mondays.',
      stay=centre('중앙역 주변', 'Around the main station', 'Wolfsburg Hauptbahnhof', '아우토슈타트와 파에노, 시내가 모두 걸어서 닿습니다.', 'The Autostadt, phaeno and the centre are all on foot.'),
      routes=R(('hannover', 'wolfsburg', 'train', 55, {'n': 'RE30'}),
               ('berlin', 'wolfsburg', 'train', 85, {'n': '직통 ICE는 일부 시간대만 있고, 나머지는 브라운슈바이크에서 환승해 약 2시간 45분|direct ICE only at some times; otherwise about 2 hr 45 changing at Braunschweig'})),
      transit=dict(modes=['walk', 'bus', 'train'], ko='역 앞에 아우토슈타트와 파에노가 있고 시내도 걸어서 다닙니다. 성은 버스로 갑니다.', en='The Autostadt and phaeno face the station and the centre is walkable; take a bus to the castle.'),
      daytrips=[('berlin', trip('wolfsburg', '아우토슈타트 전시관과 카 타워를 보고 파에노 과학관에 들릅니다. 직통 ICE 시간에 맞춰 가세요.|The Autostadt pavilions and Car Towers, then phaeno; time it for a direct ICE.')),
                ('hannover', trip('wolfsburg', '아우토슈타트와 파에노 과학관을 묶습니다. 파에노는 월요일에 쉽니다.|The Autostadt plus phaeno; phaeno is closed on Mondays.'))]),
    C(id='hildesheim', after='wolfsburg', group_title='니더작센', ko='힐데스하임', en='Hildesheim', native='Hildesheim', lat=52.1500, lng=9.9500,
      blurb=['815년 주교구와 함께 생긴 하노버 남동쪽의 도시. 성 미하엘 교회와 대성당이 1985년 유네스코 세계유산이 됐습니다.',
             'A city south-east of Hanover founded with its diocese in 815; St Michael’s Church and the cathedral became a UNESCO World Heritage Site in 1985.'],
      highlights=[
          H('성 미하엘 교회', 'St Michael’s Church', '오토 왕조 시대의 로마네스크 교회로, 그림을 그린 나무 천장이 남아 있습니다. 유네스코 세계유산입니다.', 'An Ottonian Romanesque church with its painted wooden ceiling preserved; a UNESCO World Heritage Site.', 'St. Michaelis Hildesheim',
            min=30, max=45, b='no', n=FREE),
          H('힐데스하임 대성당', 'Hildesheim Cathedral', '성 미하엘 교회와 함께 세계유산인 대성당으로, 청동 문과 ‘천 년 장미나무’가 유명합니다.', 'The cathedral listed with St Michael’s, famous for its bronze doors and the thousand-year rosebush.', 'Hildesheimer Dom',
            min=45, max=60),
          H('마르크트 광장', 'Market Square', '‘세상에서 가장 아름다운 목조 가옥’이라 불린 정육업 조합 회관을 1980년대에 다시 지은 광장입니다.', 'The square with the Butchers’ Guild Hall, once called the most beautiful timber-framed house in the world, rebuilt in the 1980s.', 'Knochenhaueramtshaus Hildesheim',
            min=30, max=45, b='no', n=FREE),
          H('뢰머 펠리체우스 박물관', 'Roemer- und Pelizaeus-Museum', '고대 이집트와 페루 유물로 유명한 박물관으로, 유럽에서 두 번째로 큰 중국 도자기 소장품도 있습니다.', 'A museum best known for ancient Egyptian and Peruvian art, with the second-largest collection of Chinese porcelain in Europe.', 'Roemer- und Pelizaeus-Museum Hildesheim',
            min=90, max=120, c='mon', s='https://www.rpmuseum.de/', n='월요일에 쉬고 화~일요일 10~17시에 엽니다. 12월 24·25·31일과 1월 1일에도 쉽니다.|Closed on Mondays; open Tuesday to Sunday 10:00–17:00. Also closed on 24, 25 and 31 December and 1 January.', k=K),
      ],
      hubs=hubs([A(HAJ, '기차로 약 40분|about 40 min by train')], ["['Hildesheim Hbf', '힐데스하임 중앙역']"]),
      itinerary={'days': [['', 3, 1, 2, 4]]},
      season='작은 구시가라 하루면 충분합니다. 겨울엔 마르크트 광장에 크리스마스 마켓이 섭니다.|A compact centre for one day; a Christmas market fills the Market Square in winter.',
      stay=village('하노버', 'Hanover', 'Hannover', '하노버에서 기차로 약 30분입니다.', 'About 30 min by train from Hanover.', '구시가', 'the old town'),
      routes=R(('hannover', 'hildesheim', 'train', 30, {'n': 'RE10 · S3'}),
               ('hameln', 'hildesheim', 'train', 51, {'n': 'RB77'})),
      transit=dict(modes=['walk', 'bus', 'train'], ko='역에서 마르크트 광장까지 걸어서 약 15분이고, 명소는 모두 걸어서 닿습니다.', en='About 15 min on foot from the station to the Market Square; all sights are walkable.'),
      daytrips=[('hannover', trip('hildesheim', '세계유산인 성 미하엘 교회와 대성당, 마르크트 광장의 목조 회관을 봅니다.|The World Heritage St Michael’s and cathedral, and the timber guild hall on the Market Square.')),
                ('hameln', trip('hildesheim', '세계유산인 성 미하엘 교회와 대성당, 마르크트 광장을 봅니다.|The World Heritage St Michael’s and cathedral, and the Market Square.'))]),
    C(id='celle', after='hildesheim', group_title='니더작센', ko='첼레', en='Celle', native='Celle', lat=52.6256, lng=10.0825,
      blurb=['뤼네부르크 황야의 남쪽 관문인 알러강 가의 도시. 목조 가옥 400여 채가 이어진 구시가와 공작의 성이 있습니다.',
             'A town on the Aller at the southern gateway to the Lüneburg Heath, with an old town of some 400 half-timbered houses and a ducal castle.'],
      highlights=[
          H('첼레 구시가', 'Celle old town', '목조 가옥 약 400채가 이어진 구시가로, 색칠한 정면과 나무 조각이 아름답습니다.', 'An old town of some 400 half-timbered houses with painted and carved façades.', 'Altstadt Celle',
            min=60, max=90, b='no', n=FREE),
          H('첼레 성', 'Celle Castle', '브라운슈바이크뤼네부르크 가문의 성으로, 안에 바로크 극장과 궁정 예배당이 있습니다.', 'A residence of the House of Brunswick-Lüneburg, with a Baroque theatre and a court chapel inside.', 'Schloss Celle',
            min=60, max=75, c='mon'),
          H('성 마리엔 시 교회', 'Stadtkirche St. Marien', '구시가 한가운데의 루터교 시 교회입니다.', 'The Lutheran town church at the heart of the old town.', 'Stadtkirche St. Marien Celle',
            min=20, max=30),
          H('보만 박물관', 'Bomann Museum', '니더작센 민속과 첼레 역사를 다루는 박물관으로, 니더작센에서 가장 큰 도시 박물관 가운데 하나입니다.', 'A museum of Lower Saxon folk life and Celle’s history, one of the largest town museums in Lower Saxony.', 'Bomann-Museum Celle',
            min=60, max=90),
      ],
      hubs=hubs([A(HAJ, '기차로 약 40분|about 40 min by train')], ["['Celle', '첼레역']"]),
      itinerary={'days': [['', 1, 3, 2, 4]]},
      season='봄~가을에 구시가 산책이 좋고, 8~9월엔 근처 뤼네부르크 황야에 헤더꽃이 핍니다.|Spring to autumn for the old town; the heather on the nearby Lüneburg Heath flowers in August–September.',
      stay=village('하노버', 'Hanover', 'Hannover', '하노버에서 기차로 약 20~30분입니다.', 'About 20–30 min by train from Hanover.', '구시가', 'the old town'),
      routes=R(('hannover', 'celle', 'train', 20, {'n': 'ICE · RE3'}),
               ('luneburg', 'celle', 'train', 71, {'n': 'RE3'})),
      transit=dict(modes=['walk', 'bus', 'train'], ko='역에서 구시가까지 걸어서 약 15분이거나 시내버스를 탑니다.', en='About 15 min on foot or a short bus ride from the station to the old town.'),
      daytrips=[('hannover', trip('celle', '목조 가옥 구시가를 걷고 첼레 성의 바로크 극장을 봅니다. 성은 월요일에 쉽니다.|Walk the half-timbered old town and see the castle’s Baroque theatre; the castle is closed on Mondays.')),
                ('luneburg', trip('celle', '목조 가옥 구시가와 첼레 성을 봅니다. 성은 월요일에 쉽니다.|The half-timbered old town and the castle; the castle is closed on Mondays.'))]),
    # ——— Bremen ———
    C(id='bremerhaven', after='bremen', group_title='브레멘', ko='브레머하펜', en='Bremerhaven', native='Bremerhaven', lat=53.5419, lng=8.5780,
      blurb=['1827년 브레멘의 바다 항구로 세운 베저강 하구의 도시. 1830~1874년 유럽 대륙 최대의 이민 항구였습니다.',
             'Founded in 1827 as Bremen’s seaport on the Weser estuary; from 1830 to 1874 it was continental Europe’s largest emigration port.'],
      highlights=[
          H('기후의 집 8° 동경', 'Klimahaus 8° Ost', '배 모양 건물 안에서 동경 8도선을 따라 지구를 한 바퀴 돌며 세계의 기후를 체험합니다.', 'A boat-shaped building where you travel round the world along the 8th meridian east through its climates.', 'Klimahaus Bremerhaven',
            min=180, max=240, s='https://www.klimahaus-bremerhaven.de/', n='매일 10~18시에 엽니다. 1월 1일에 쉽니다.|Open daily 10:00–18:00; closed on 1 January.', k=K),
          H('독일 이민 박물관', 'German Emigration Center', '2005년 독일 최초의 이민 박물관으로, 옛 이민 항구 자리에서 떠난 사람과 온 사람의 여정을 따라갑니다.', 'Germany’s first migration museum (2005), on the old emigration harbour, following those who left and those who came.', 'Deutsches Auswandererhaus Bremerhaven',
            min=120, max=180, s='https://dah-bremerhaven.de/'),
          H('독일 해양 박물관', 'German Maritime Museum', '옛 항구와 베저강 둑 사이의 국립 해양 박물관으로, 레이브니츠 해양사 연구소이기도 합니다.', 'The national maritime museum between the Old Harbour and the Weser dyke, also a Leibniz research institute.', 'Deutsches Schifffahrtsmuseum',
            min=90, max=120),
          H('바닷가 동물원', 'Zoo am Meer', '베저강 둑 위의 작은 동물원으로, 북극곰과 물개 같은 물가·북방 동물을 기릅니다.', 'A small zoo on the Weser dyke specialising in water and northern animals such as polar bears and seals.', 'Zoo am Meer Bremerhaven',
            min=60, max=90),
      ],
      hubs=hubs([A(BRE, '기차로 약 1시간|about 1 hr by train')], ["['Bremerhaven Hbf', '브레머하펜 중앙역', '항구 박물관까지 걸어서 약 20분|about 20 min walk to the harbour museums']"]),
      itinerary={'days': [['', 1, 4], ['', 2, 3]]},
      season='박물관이 실내라 계절을 덜 탑니다. 바닷바람이 차니 겨울엔 따뜻하게 입으세요.|Mostly indoor museums; the sea wind is cold in winter, so wrap up.',
      stay=centre('항구 지구(하펜벨텐)', 'The harbour quarter (Havenwelten)', 'Havenwelten Bremerhaven', '박물관과 동물원이 모두 걸어서 닿습니다.', 'The museums and zoo are all on foot.'),
      routes=R(('bremen', 'bremerhaven', 'train', 35, {'n': 'RE8 · RS2'})),
      transit=dict(modes=['walk', 'bus', 'train'], ko='중앙역에서 항구 지구까지 걸어서 약 20분이거나 버스를 탑니다. 박물관끼리는 걸어서 다닙니다.', en='About 20 min on foot or a bus from the main station to the harbour; walk between the museums.'),
      daytrips=[('bremen', trip('bremerhaven', '기후의 집과 이민 박물관을 묶으면 하루가 꽉 찹니다.|The Klimahaus plus the Emigration Center fill a day.'))]),
    # ——— Mecklenburg-Vorpommern ———
    C(id='binz', after='stralsund', group_title='메클렌부르크포어포메른', ko='빈츠', en='Binz', native='Ostseebad Binz', lat=54.3998, lng=13.6100,
      blurb=['뤼겐섬에서 가장 큰 바닷가 휴양지. 하얀 발코니의 휴양지 건축과 긴 잔교가 있습니다.',
             'The largest seaside resort on the island of Rügen, with white-balconied resort villas and a long pier.'],
      highlights=[
          H('빈츠 해변과 잔교', 'Binz beach and pier', '하얀 발코니의 휴양지 건축이 늘어선 해변으로, 370m 잔교는 뤼겐섬에서 두 번째로 깁니다.', 'A beach lined with white-balconied resort villas; the 370-metre pier is the second longest on Rügen.', 'Seebrücke Binz',
            min=120, max=180, b='no', n=FREE),
          H('그라니츠 사냥 궁전', 'Granitz Hunting Lodge', '빈츠 근처 숲 언덕 위의 사냥 궁전으로, 메클렌부르크포어포메른에서 가장 많이 찾는 박물관 가운데 하나입니다.', 'A hunting lodge on a wooded hill near Binz, one of the most visited museums in Mecklenburg-Vorpommern.', 'Jagdschloss Granitz',
            min=60, max=90),
          H('프로라', 'Prora', '나치의 ‘즐거움을 통한 힘(KdF)’이 1936~1939년 2만 명 휴양지로 짓다 만 거대한 건물이 해변을 따라 이어집니다.', 'A colossal unfinished resort for 20,000 people, built along the beach in 1936–1939 by the Nazi “Strength through Joy” organisation.', 'Prora',
            min=60, max=120),
          H('뤼겐 증기 협궤 열차', 'Rügen narrow-gauge steam railway', '1895년부터 다니는 750mm 협궤 철도로, 빈츠에서 그라니츠를 지나 해변 휴양지들을 잇습니다.', 'A 750 mm narrow-gauge line running since 1895, linking Binz past the Granitz to the seaside resorts.', 'Binz LB Rasender Roland',
            min=60, max=120),
          H('야스문트 백악 절벽과 쾨니히스슈툴', 'Jasmund chalk cliffs & Königsstuhl', '뤼겐섬 국립공원의 하얀 백악 절벽으로, 쾨니히스슈툴에는 절벽 위를 걷는 전망 산책로가 있습니다.', 'The white chalk cliffs of Rügen’s national park; at the Königsstuhl a skywalk loops out above the cliffs.', 'Königsstuhl Nationalpark-Zentrum', NEAR,
            min=180, max=240),
      ],
      hubs=hubs([A(RLG, '운항편 적음|few flights'), A(BER, '기차로 약 4시간|about 4 hr by train')],
                ["['Ostseebad Binz', '빈츠역', '슈트랄준트에서 지역 열차|regional trains from Stralsund']", "['Binz LB', '빈츠 협궤 열차역', '협궤 증기 열차|narrow-gauge steam trains']"]),
      itinerary={'days': [['', 1, 3], ['', 4, 2]], 'trips': [['야스문트|Jasmund', 5]]},
      season='해수욕은 6~8월이 중심이고, 여름엔 숙소가 빨리 찹니다. 겨울엔 조용한 해변 산책이 좋습니다.|Swimming season is June–August, when rooms fill early; winter is for quiet beach walks.',
      stay=village('슈트랄준트', 'Stralsund', 'Stralsund', '슈트랄준트에서 기차로 약 1시간입니다.', 'About an hour by train from Stralsund.', '빈츠', 'Binz'),
      routes=R(('stralsund', 'binz', 'train', 58, {'fb': '빈츠역|Ostseebad Binz', 'n': 'RE9'})),
      transit=dict(modes=['walk', 'bus', 'train'], ko='해변과 마을은 걸어서 다닙니다. 그라니츠와 해변 휴양지는 협궤 열차로, 야스문트는 버스로 갑니다.', en='Walk the beach and village; take the narrow-gauge railway to the Granitz and other resorts and a bus to Jasmund.'),
      daytrips=[('stralsund', trip('binz', '휴양지 건축이 늘어선 해변과 잔교를 걷고, 시간이 되면 버스로 야스문트 백악 절벽에 갑니다.|The resort-villa seafront and pier, and the Jasmund chalk cliffs by bus if there is time.'))]),
    # ——— Rhineland-Palatinate ———
    C(id='speyer', after='mainz', group_title='라인란트팔츠', ko='슈파이어', en='Speyer', native='Speyer', lat=49.3172, lng=8.4410,
      blurb=['로마 시대에 세운 독일에서 가장 오래된 도시 가운데 하나. 황제들이 묻힌 대성당과 중세 유대인 유적이 세계유산입니다.',
             'One of Germany’s oldest towns, founded by the Romans; its cathedral of emperors and medieval Jewish sites are World Heritage.'],
      highlights=[
          H('슈파이어 대성당', 'Speyer Cathedral', '남아 있는 가장 큰 로마네스크 교회로, 지하에 황제들의 무덤이 있습니다. 유네스코 세계유산입니다.', 'The largest surviving Romanesque church, with the tombs of emperors in its crypt; a UNESCO World Heritage Site.', 'Dom zu Speyer',
            min=45, max=60),
          H('유대인 마당', 'Judenhof', '1100년 무렵의 시나고그 터와 중부 유럽에서 가장 오래된 미크베(의식용 목욕탕)가 남은 중세 유대인 지구입니다. 2021년 슘(ShUM) 유적으로 세계유산이 됐습니다.', 'The medieval Jewish quarter with the remains of a synagogue of about 1100 and the oldest surviving mikveh in Central Europe; World Heritage as part of the ShUM sites since 2021.', 'Judenhof Speyer',
            min=30, max=45),
          H('알트푀르텔과 막시밀리안 거리', 'Altpörtel and Maximilianstraße', '1176년 기록에 나오는 높이 55m의 옛 서쪽 성문으로, 대성당까지 막시밀리안 거리가 곧게 이어집니다.', 'The 55-metre west gate, first recorded in 1176, at the end of Maximilianstraße running straight to the cathedral.', 'Altpörtel Speyer',
            min=30, max=45),
          H('슈파이어 기술 박물관', 'Technik Museum Speyer', '우주 왕복선 부란과 비행기, 기차를 전시하는 큰 기술 박물관입니다.', 'A large technology museum with the Buran space shuttle, aircraft and trains.', 'Technik Museum Speyer',
            min=180, max=240),
          H('팔츠 역사 박물관', 'Historical Museum of the Palatinate', '대성당 바로 옆에 1910년 문을 연 박물관으로, 소장품이 약 100만 점입니다.', 'A museum opened in 1910 right by the cathedral, with about a million objects.', 'Historisches Museum der Pfalz Speyer',
            min=90, max=120, c='mon', s='https://museum.speyer.de/', n='월요일에 쉽니다(공휴일과 라인란트팔츠·바덴뷔르템베르크 방학 중엔 엶). 화~일요일 10~18시입니다.|Closed on Mondays (open on public holidays and in Rhineland-Palatinate and Baden-Württemberg school holidays); Tuesday to Sunday 10:00–18:00.', k=K),
      ],
      hubs=hubs([A(FRA, '기차로 약 1시간 20분|about 1 hr 20 by train')], ["['Speyer Hbf', '슈파이어 중앙역']"]),
      itinerary={'days': [['', 3, 1, 2, 5], ['', 4]]},
      season='대성당과 박물관 위주라 계절을 덜 탑니다. 기술 박물관은 하루를 따로 잡으세요.|The cathedral and museums suit any season; give the Technik Museum a day of its own.',
      stay=village('하이델베르크', 'Heidelberg', 'Heidelberg', '하이델베르크에서 S반으로 약 45분입니다.', 'About 45 min on the S-Bahn from Heidelberg.', '구시가', 'the old town'),
      routes=R(('mainz', 'speyer', 'train', 59, {'n': 'RE4'}),
               ('heidelberg', 'speyer', 'train', 43, {'n': 'S3'})),
      transit=dict(modes=['walk', 'bus', 'train'], ko='역에서 알트푀르텔까지 걸어서 약 15분이고, 대성당과 박물관은 막시밀리안 거리를 따라 걸어갑니다.', en='About 15 min on foot from the station to the Altpörtel; walk Maximilianstraße to the cathedral and museums.'),
      daytrips=[('mainz', trip('speyer', '황제들이 묻힌 대성당과 유대인 마당을 보고, 기술 박물관이나 팔츠 역사 박물관 가운데 하나를 고릅니다.|The cathedral of emperors and the Judenhof, then either the Technik Museum or the Historical Museum.')),
                ('heidelberg', trip('speyer', '대성당과 유대인 마당, 기술 박물관을 봅니다.|The cathedral, the Judenhof and the Technik Museum.'))]),
    C(id='bacharach', after='cochem', group_title='라인란트팔츠', ko='바하라흐', en='Bacharach', native='Bacharach', lat=50.0611, lng=7.7694,
      blurb=['세계유산 라인강 중상류 계곡의 와인 마을. 슈타레크 성 아래로 목조 가옥과 옛 성벽이 남아 있습니다.',
             'A wine town in the World Heritage Upper Middle Rhine Valley, with half-timbered houses and old walls below Stahleck Castle.'],
      highlights=[
          H('구시가와 성벽 길', 'Old town and wall walk', '슈타레크 성 아래 목조 가옥이 이어진 와인 마을로, 성벽 길을 따라 걸을 수 있습니다.', 'A wine town of half-timbered houses below Stahleck Castle, with a walk along its old walls.', 'Bacharach Altstadt',
            min=90, max=150, b='no', n=FREE),
          H('베르너 예배당', 'Werner Chapel', '구시가에서 성으로 오르는 길에 선 고딕 예배당 폐허로, 라인 낭만주의의 상징입니다.', 'A ruined Gothic chapel on the path from the town up to the castle, a symbol of Rhine Romanticism.', 'Wernerkapelle Bacharach',
            min=15, max=20, b='no', n=FREE),
          H('슈타레크 성', 'Stahleck Castle', '마을 위 언덕의 성으로, 물을 채운 해자가 독일에선 드뭅니다. 지금은 유스호스텔입니다.', 'The hilltop castle above the town, with a water-filled moat rare in Germany; today a youth hostel.', 'Burg Stahleck Bacharach',
            min=30, max=45),
          H('성 베드로 교회', 'St Peter’s Church', '옛 참사회 성당으로, 2002년부터 라인강 중상류 세계유산에 속합니다.', 'A former collegiate church, part of the Upper Middle Rhine World Heritage Site since 2002.', 'St. Peter Bacharach',
            min=15, max=20),
      ],
      hubs=hubs([A(FRA, '기차로 약 1시간 20분|about 1 hr 20 by train')], ["['Bacharach', '바하라흐역', '마인츠·코블렌츠행 지역 열차|regional trains to Mainz and Koblenz']"]),
      itinerary={'days': [['', 1, 4, 2, 3]]},
      season='라인강 유람선과 와인 주점은 4~10월이 중심입니다. 겨울엔 문을 닫는 가게가 많습니다.|Rhine boats and wine taverns run mainly April–October; many places close in winter.',
      stay=village('마인츠', 'Mainz', 'Mainz', '마인츠에서 지역 열차로 약 30~50분입니다.', 'About 30–50 min by regional train from Mainz.'),
      routes=R(('mainz', 'bacharach', 'train', 27, {'n': 'RE2 · RB26'})),
      transit=dict(modes=['walk', 'train', 'ferry'], ko='마을은 걸어서 다니고, 성까지는 베르너 예배당을 지나 걸어 오릅니다. 봄~가을엔 라인강 유람선이 섭니다.', en='Walk the town and climb past the Werner Chapel to the castle; Rhine boats call in spring to autumn.'),
      daytrips=[('mainz', trip('bacharach', '목조 가옥 골목과 성벽 길을 걷고 베르너 예배당을 지나 슈타레크 성에 오릅니다.|The half-timbered lanes and wall walk, then up past the Werner Chapel to Stahleck Castle.')),
                ('rudesheim', trip('bacharach', '봄~가을엔 라인강 유람선으로 내려가고, 강변 기차로 돌아옵니다.|In spring to autumn, take a Rhine boat downstream and the riverside train back.', '봄~가을 유람선 · 기차는 마인츠나 코블렌츠 환승으로 약 2시간 15분|Boats in spring to autumn; by train about 2 hr 15, changing at Mainz or Koblenz'))]),
    # ——— Baden-Württemberg ———
    C(id='ludwigsburg', after='stuttgart', group_title='바덴뷔르템베르크', ko='루트비히스부르크', en='Ludwigsburg', native='Ludwigsburg', lat=48.8975, lng=9.1922,
      blurb=['슈투트가르트 북쪽 12km, 뷔르템베르크 공작의 바로크 궁전을 중심으로 세운 도시입니다.',
             'A town 12 km north of Stuttgart, laid out around the Baroque palace of the dukes of Württemberg.'],
      highlights=[
          H('루트비히스부르크 궁전', 'Ludwigsburg Palace', '1704~1816년에 지은 방 450여 개의 거대한 바로크 궁전입니다.', 'A vast Baroque palace of some 450 rooms, built between 1704 and 1816.', 'Residenzschloss Ludwigsburg',
            min=120, max=180, s='https://www.schloss-ludwigsburg.de/', n='궁전 안은 가이드 투어로만 봅니다. 슈투트가르트에서 S반으로 약 20분입니다.|The interior is seen on guided tours only. About 20 min on the S-Bahn from Stuttgart.', k=K),
          H('블뤼엔데스 바로크', 'Blühendes Barock', '궁전을 둘러싼 꽃 정원으로, 동화 정원(메르헨가르텐)이 함께 있습니다.', 'The flower gardens around the palace, with the Fairy-Tale Garden (Märchengarten).', 'Blühendes Barock Ludwigsburg',
            min=90, max=150, s='https://www.blueba.de/', n='계절 정원이라 겨울엔 쉽니다. 2026년 시즌은 12월 6일에 끝납니다.|A seasonal garden that closes in winter; the 2026 season ends on 6 December.', k=K),
          H('파보리테 궁전', 'Schloss Favorite', '궁전 북쪽 숲속의 옛 사냥 궁전으로, 가로수길로 모렙포 궁전과 이어집니다.', 'A former hunting lodge in the woods north of the palace, joined by an avenue to Monrepos.', 'Schloss Favorite Ludwigsburg',
            min=45, max=60),
          H('모렙포 호수 궁전', 'Seeschloss Monrepos', '호숫가의 옛 여름 별궁으로, ‘나의 휴식’이라는 이름처럼 조용한 산책길이 있습니다.', 'A former summer retreat on a lake whose name means “my rest”, with quiet paths around it.', 'Seeschloss Monrepos',
            min=45, max=60, b='no'),
          H('마르크트 광장', 'Market Square', '두 바로크 교회가 마주 보는 시내 한가운데의 광장입니다.', 'The Baroque square in the centre of town.', 'Marktplatz Ludwigsburg',
            min=20, max=30, b='no', n=FREE),
      ],
      hubs=hubs([A(STR, 'S반으로 약 40분|about 40 min on the S-Bahn')], ["['Ludwigsburg', '루트비히스부르크역', '슈투트가르트행 S반·지역 열차|S-Bahn and regional trains to Stuttgart']"]),
      itinerary={'days': [['', 1, 2, 5], ['', 3, 4]]},
      season='정원은 봄~가을이 좋고 겨울엔 쉽니다. 가을엔 정원에서 호박 전시가 열립니다.|The gardens are best spring to autumn and close in winter; autumn brings a pumpkin show.',
      stay=village('슈투트가르트', 'Stuttgart', 'Stuttgart', '슈투트가르트에서 기차로 약 15분입니다.', 'About 15 min by train from Stuttgart.', '궁전 주변', 'the palace area'),
      routes=R(('stuttgart', 'ludwigsburg', 'train', 12, {'n': 'S4 · S5 · RE'})),
      transit=dict(modes=['walk', 'bus', 'train'], ko='역에서 궁전까지 걸어서 약 15분이고, 파보리테와 모렙포는 공원 길로 걸어갑니다.', en='About 15 min on foot from the station to the palace; walk the park paths to Favorite and Monrepos.'),
      daytrips=[('stuttgart', trip('ludwigsburg', '궁전 가이드 투어와 블뤼엔데스 바로크 정원을 묶습니다. 정원은 겨울에 쉽니다.|A palace tour plus the Blühendes Barock gardens; the gardens close in winter.'))]),
    C(id='tubingen', after='ludwigsburg', group_title='바덴뷔르템베르크', ko='튀빙겐', en='Tübingen', native='Tübingen', lat=48.5201, lng=9.0534,
      blurb=['슈투트가르트 남쪽 30km, 네카어강 가의 대학 도시. 1477년 세운 대학과 목조 가옥 구시가가 있습니다.',
             'A university town on the Neckar 30 km south of Stuttgart, with a university founded in 1477 and a half-timbered old town.'],
      highlights=[
          H('네카어 강변과 횔덜린 탑', 'Neckar front and Hölderlin Tower', '네카어강 가에 목조 가옥과 횔덜린 탑이 늘어선 풍경으로, 나룻배(슈토허칸)를 타고 강을 내려갑니다.', 'Half-timbered houses and the Hölderlin Tower along the Neckar; take a punt (Stocherkahn) down the river.', 'Hölderlinturm Tübingen',
            min=60, max=90, b='no'),
          H('호엔튀빙겐 성', 'Hohentübingen Castle', '구시가 위 언덕의 성으로, 11세기 성을 16세기에 요새 겸 궁전으로 다시 지었습니다.', 'The castle on the spur above the old town, an 11th-century castle rebuilt in the 16th century as a fortress-palace.', 'Schloss Hohentübingen',
            min=60, max=90),
          H('성 게오르크 참사회 교회', 'Stiftskirche St. Georg', '1470~1490년 대학 설립과 함께 지은 후기 고딕 교회입니다.', 'The late Gothic church built in 1470–1490 alongside the founding of the university.', 'Stiftskirche Tübingen',
            min=20, max=30),
          H('마르크트 광장과 시청사', 'Market Square and Town Hall', '1435년부터 지은 시청사 정면에 그림 장식과 천문 시계가 있습니다.', 'The town hall, built from 1435, has a painted façade and an astronomical clock.', 'Rathaus Tübingen',
            min=20, max=30, b='no', n=FREE),
          H('베벤하우젠 수도원', 'Bebenhausen Abbey', '튀빙겐 북쪽 숲속의 옛 시토회 수도원으로, 뒤에 왕의 사냥 궁전과 주 의회로도 쓰였습니다.', 'A former Cistercian abbey in the woods north of Tübingen, later a royal hunting lodge and a state parliament.', 'Kloster Bebenhausen', NEAR,
            min=60, max=90),
      ],
      hubs=hubs([A(STR, '버스·기차로 약 45분|about 45 min by bus or train')], ["['Tübingen Hbf', '튀빙겐 중앙역']"]),
      itinerary={'days': [['', 1, 4, 3, 2]], 'trips': [['베벤하우젠|Bebenhausen', 5]]},
      season='나룻배는 봄~가을이 좋습니다. 12월엔 초콜릿 축제(초콜라르트)가 열립니다.|Punting is best spring to autumn; December brings the chocolART chocolate festival.',
      stay=village('슈투트가르트', 'Stuttgart', 'Stuttgart', '슈투트가르트에서 기차로 약 50분입니다.', 'About 50 min by train from Stuttgart.', '구시가', 'the old town'),
      routes=R(('stuttgart', 'tubingen', 'train', 48, {'n': 'RE6 · MEX18'}),
               ('ulm', 'tubingen', 'train', 87, {'n': '벤들링겐에서 환승|change at Wendlingen'})),
      transit=dict(modes=['walk', 'bus', 'train'], ko='구시가는 걸어서 다닙니다. 역에서 네카어 다리까지 걸어서 약 10분이고, 베벤하우젠은 버스로 갑니다.', en='Walk the old town; the Neckar bridge is about 10 min from the station, and buses go to Bebenhausen.'),
      daytrips=[('stuttgart', trip('tubingen', '네카어 강변과 횔덜린 탑, 구시가 광장을 걷고 호엔튀빙겐 성에 오릅니다.|The Neckar front and Hölderlin Tower, the old-town squares and Hohentübingen Castle.')),
                ('ulm', trip('tubingen', '네카어 강변과 구시가, 호엔튀빙겐 성을 봅니다.|The Neckar front, the old town and Hohentübingen Castle.'))]),
    C(id='titisee', after='freiburg', group_title='바덴뷔르템베르크', ko='티티제', en='Titisee', native='Titisee-Neustadt', lat=47.9034, lng=8.1559,
      blurb=['검은 숲 남쪽, 펠트베르크 빙하가 만든 호숫가의 휴양 마을. 티티제노이슈타트 시에 속합니다.',
             'A resort on a lake carved by the Feldberg glacier in the southern Black Forest, part of the town of Titisee-Neustadt.'],
      highlights=[
          H('티티제 호수', 'Lake Titisee', '면적 1.07㎢의 빙하 호수로, 호숫가를 걷거나 배를 탑니다.', 'A 1.07 km² glacial lake for lakeside walks and boat rides.', 'Titisee',
            min=120, max=180, b='no'),
          H('펠트베르크', 'Feldberg', '검은 숲에서 가장 높은 산으로, 겨울엔 스키장이 되고 여름엔 산길을 걷습니다.', 'The highest peak in the Black Forest, a ski area in winter and hiking country in summer.', 'Feldbergbahn', NEAR,
            min=180, max=240),
          H('바데파라디스 슈바르츠발트', 'Badeparadies Schwarzwald', '티티제노이슈타트의 온천·물놀이 시설입니다.', 'The thermal and leisure pool in Titisee-Neustadt.', 'Badeparadies Schwarzwald',
            min=180, max=240),
      ],
      hubs=hubs([A(BSL, '스위스 바젤|Basel, Switzerland'), A(FRA, '기차로 약 3시간|about 3 hr by train')], ["['Titisee', '티티제역', '프라이부르크행 S반|S-Bahn to Freiburg']"]),
      itinerary={'days': [['', 1, 3]], 'trips': [['펠트베르크|Feldberg', 2]]},
      season='여름엔 호수 배와 산길 걷기, 겨울엔 펠트베르크 스키가 중심입니다.|Lake boats and hiking in summer, Feldberg skiing in winter.',
      stay=village('프라이부르크', 'Freiburg', 'Freiburg im Breisgau', '프라이부르크에서 S반으로 약 40분입니다.', 'About 40 min on the S-Bahn from Freiburg.', '호숫가', 'the lakeside'),
      routes=R(('freiburg', 'titisee', 'train', 38, {'n': 'S1 · S10'})),
      transit=dict(modes=['walk', 'bus', 'train'], ko='역에서 호숫가까지 걸어서 약 5분입니다. 펠트베르크는 역 앞에서 버스로 갑니다.', en='The lakeside is about 5 min on foot from the station; buses from the station go to the Feldberg.'),
      daytrips=[('freiburg', trip('titisee', '호숫가를 걷거나 배를 타고, 시간이 되면 버스로 펠트베르크에 오릅니다.|A lakeside walk or boat ride, and the Feldberg by bus if there is time.'))]),
    # ——— Bavaria ———
    C(id='ingolstadt', after='munich', group_title='바이에른', ko='잉골슈타트', en='Ingolstadt', native='Ingolstadt', lat=48.7642, lng=11.4243,
      blurb=['도나우강 가의 오버바이에른 제2의 도시. 아우디 본사와 15세기 성, 아잠 형제의 바로크 성당이 있습니다.',
             'Upper Bavaria’s second city on the Danube, with Audi’s headquarters, a 15th-century palace and a Baroque church by the Asam brothers.'],
      highlights=[
          H('아우디 무제움 모빌레', 'Audi museum mobile', '아우디 본사 ‘아우디 포럼’ 안에 2000년 문을 연 박물관으로, 아우토 우니온 시절부터의 아우디 역사를 보여 줍니다.', 'The museum in the Audi Forum at Audi’s headquarters, opened in 2000, telling Audi’s story from the Auto Union years.', 'Audi museum mobile Ingolstadt',
            min=90, max=120, n='역에서 버스로 아우디 포럼까지 갑니다. 공장 투어는 따로 예약합니다.|Take a bus from the station to the Audi Forum; factory tours are booked separately.'),
          H('신 궁전과 바이에른 군사 박물관', 'New Castle and Bavarian Army Museum', '15세기 바이에른의 대표 세속 건축인 신 궁전에 바이에른 군사 박물관이 있습니다.', 'The New Castle, one of 15th-century Bavaria’s great secular buildings, houses the Bavarian Army Museum.', 'Neues Schloss Ingolstadt',
            min=90, max=120, c='mon', s='https://www.armeemuseum.de/', n='월요일에 쉽니다(월요일이 공휴일이면 엶). 1월 1일, 사육제 화요일, 성금요일, 11월 1일, 12월 24·25·31일에도 쉽니다.|Closed on Mondays (open if a Monday is a public holiday), and on 1 January, Shrove Tuesday, Good Friday, 1 November and 24, 25 and 31 December.', k=K),
          H('아잠 성당(마리아 데 빅토리아)', 'Asam Church (Maria de Victoria)', '코스마스 다미안 아잠과 에기트 크비린 아잠 형제가 전성기에 지은 바로크 성당으로, 천장화가 유명합니다.', 'A Baroque church by the brothers Cosmas Damian and Egid Quirin Asam at the height of their careers, famous for its ceiling fresco.', 'Asamkirche Maria de Victoria Ingolstadt',
            min=30, max=45, b='no', n='입장료가 있습니다.|There is an admission charge.'),
          H('크로이츠 문', 'Kreuztor', '1385년에 세운 성문으로 잉골슈타트의 상징입니다.', 'The town gate of 1385, Ingolstadt’s emblem.', 'Kreuztor Ingolstadt',
            min=10, max=15, b='no', n=FREE),
          H('리프프라우엔 대성당', 'Liebfrauenmünster', '15세기 후기 고딕 양식의 큰 교구 성당입니다.', 'A large late Gothic parish church of the 15th century.', 'Liebfrauenmünster Ingolstadt',
            min=20, max=30, b='no', n=FREE),
      ],
      hubs=hubs([A(MUC, '차로 약 45분|about 45 min by car')], ["['Ingolstadt Hbf', '잉골슈타트 중앙역', '구시가까지 버스로 약 10분|about 10 min by bus to the old town']"]),
      itinerary={'days': [['', 4, 5, 3, 2], ['', 1]]},
      season='실내 명소가 많아 계절을 덜 탑니다. 군사 박물관은 월요일에 쉽니다.|Mostly indoor sights for any season; the Army Museum is closed on Mondays.',
      stay=village('뮌헨', 'Munich', 'Munich', '뮌헨에서 ICE로 약 40분입니다.', 'About 40 min by ICE from Munich.', '구시가', 'the old town'),
      routes=R(('munich', 'ingolstadt', 'train', 37, {'n': 'ICE · RB16'}),
               ('nuremberg', 'ingolstadt', 'train', 31, {'n': 'ICE · RE1'})),
      transit=dict(modes=['walk', 'bus', 'train'], ko='중앙역은 구시가에서 남쪽으로 떨어져 있어 버스로 갑니다. 아우디 포럼도 버스로 갑니다.', en='The main station is south of the old town, so take a bus; buses also go to the Audi Forum.'),
      daytrips=[('munich', trip('ingolstadt', '아우디 무제움 모빌레와 구시가의 아잠 성당, 신 궁전을 묶습니다.|The Audi museum mobile plus the old town’s Asam Church and New Castle.')),
                ('nuremberg', trip('ingolstadt', '아우디 박물관과 구시가를 봅니다.|The Audi museum and the old town.'))]),
    C(id='dinkelsbuhl', after='nordlingen', group_title='바이에른', ko='딩켈스뷜', en='Dinkelsbühl', native='Dinkelsbühl', lat=49.0692, lng=10.3192,
      blurb=['로맨틱 가도의 옛 제국 도시. 후기 중세 도시 모습이 유난히 잘 남아 있습니다.',
             'A former imperial city on the Romantic Road whose late-medieval townscape survives exceptionally well.'],
      highlights=[
          H('딩켈스뷜 구시가', 'Dinkelsbühl old town', '성벽과 탑, 색색의 목조 가옥이 온전히 남은 로맨틱 가도의 중세 도시입니다.', 'A Romantic Road town whose walls, towers and colourful half-timbered houses survive intact.', 'Altstadt Dinkelsbühl',
            min=120, max=180, b='no', n=FREE),
          H('성 게오르크 대성당', 'St George’s Minster', '1448~1499년에 지은 후기 고딕 홀 교회로 구시가 한가운데에 있습니다.', 'A late Gothic hall church built in 1448–1499 at the centre of the old town.', 'Münster St. Georg Dinkelsbühl',
            min=20, max=30, b='no', n=FREE),
          H('도이체스 하우스', 'Deutsches Haus', '15세기 목조 가옥에 1593~94년 후기 르네상스 정면을 단 집으로, 지금은 호텔 겸 식당입니다.', 'A 15th-century timber-framed house with a late Renaissance façade of 1593–94, now a hotel and restaurant.', 'Deutsches Haus Dinkelsbühl',
            min=10, max=15, b='no'),
      ],
      hubs=hubs([A(NUE, '차로 약 1시간 10분|about 1 hr 10 by car')], [], ["['Dinkelsbühl ZOB (Schwedenwiese)', '딩켈스뷜 버스 터미널', '기차역이 없어 버스로 옵니다|no train station; come by bus']"]),
      itinerary={'days': [['', 1, 2, 3]]},
      season='7월 아이들 축제 ‘킨더체헤’가 유명합니다. 겨울엔 구시가에 크리스마스 마켓이 섭니다.|The Kinderzeche children’s festival in July is the big event; a Christmas market fills the old town in winter.',
      stay=village('뇌르틀링겐', 'Nördlingen', 'Nördlingen', '뇌르틀링겐에서 버스로 약 30~50분입니다.', 'About 30–50 min by bus from Nördlingen.', '구시가', 'the old town'),
      routes=R(('nordlingen', 'dinkelsbuhl', 'bus', 30, {'fb': '딩켈스뷜 버스 터미널|Dinkelsbühl ZOB', 'n': '868번 버스|bus 868'})),
      transit=dict(modes=['walk', 'bus'], ko='기차역이 없어 버스로 오고, 구시가는 걸어서 다닙니다.', en='There is no train station, so arrive by bus; walk the old town.'),
      daytrips=[('nordlingen', trip('dinkelsbuhl', '성벽과 탑이 온전한 구시가와 성 게오르크 대성당을 걷습니다.|Walk the intact walls, towers and St George’s Minster.')),
                ('rothenburg', trip('dinkelsbuhl', '로맨틱 가도의 또 다른 성벽 도시를 걷습니다.|Walk another walled town on the Romantic Road.', '버스로 약 1시간 30분(돔뷜 환승)|About 1 hr 30 by bus, changing at Dombühl'))]),
    C(id='oberammergau', after='garmisch-partenkirchen', group_title='바이에른', ko='오버아머가우', en='Oberammergau', native='Oberammergau', lat=47.5986, lng=11.0643,
      blurb=['10년마다 열리는 수난극으로 세계에 알려진 암머 계곡의 마을. 벽화(뤼프틀말레라이)를 그린 집과 목각 공방이 많습니다.',
             'An Ammer valley village known worldwide for its Passion Play staged every ten years, with houses painted in Lüftlmalerei and woodcarvers’ workshops.'],
      highlights=[
          H('수난극 극장', 'Passion Play Theatre', '1634년 흑사병에서 살아남은 마을 사람들의 서원으로 시작한 수난극의 무대입니다. 1680년부터 10년마다 열리며 마지막은 2022년이었습니다.', 'The stage of the Passion Play, first performed in 1634 to fulfil a vow made during the plague and held every ten years since 1680; the last run was in 2022.', 'Passionstheater Oberammergau',
            min=60, max=90),
          H('필라투스 하우스', 'Pilatushaus', '바로크 벽화(뤼프틀말레라이)로 뒤덮인 대표적인 집입니다.', 'The best-known house covered in Baroque Lüftlmalerei façade painting.', 'Pilatushaus Oberammergau',
            min=20, max=30, b='no'),
          H('에탈 수도원', 'Ettal Abbey', '1330년에 세운 베네딕트회 수도원으로, 오버아머가우 남동쪽에 있습니다.', 'A Benedictine abbey founded in 1330, south-east of Oberammergau.', 'Kloster Ettal', NEAR,
            min=45, max=60, b='no'),
          H('린더호프 궁전', 'Linderhof Palace', '루트비히 2세의 궁전 가운데 가장 작고, 그가 살아서 완성을 본 유일한 궁전입니다. 화려한 실내와 계단식 정원, 분수가 있습니다.', 'The smallest of Ludwig II’s palaces and the only one finished in his lifetime, with lavish rooms, terraced gardens and fountains.', 'Schloss Linderhof', NEAR,
            min=120, max=180, b='rec', n='궁전 안은 가이드 투어로 들어갑니다.|The palace interior is seen on a guided tour.'),
      ],
      hubs=hubs([A(MUC, '기차로 약 2시간 30분|about 2 hr 30 by train')], ["['Oberammergau', '오버아머가우역', '무르나우에서 환승|change at Murnau']"]),
      itinerary={'days': [['', 2, 1, 3]], 'trips': [['린더호프 궁전|Linderhof Palace', 4]]},
      season='린더호프는 여름에 분수와 정원이 가장 좋습니다. 다음 수난극은 2030년입니다.|Linderhof’s fountains and gardens are best in summer; the next Passion Play is in 2030.',
      stay=village('가르미슈파르텐키르헨', 'Garmisch-Partenkirchen', 'Garmisch-Partenkirchen', '가르미슈파르텐키르헨에서 기차로 약 1시간 10분(무르나우 환승)입니다.', 'About 1 hr 10 by train from Garmisch-Partenkirchen, changing at Murnau.'),
      routes=R(('munich', 'oberammergau', 'train', 115, {'n': '무르나우에서 환승|change at Murnau'}),
               ('garmisch-partenkirchen', 'oberammergau', 'train', 70, {'n': '무르나우에서 환승|change at Murnau'})),
      transit=dict(modes=['walk', 'bus', 'train'], ko='마을은 걸어서 다닙니다. 에탈 수도원과 린더호프 궁전은 버스로 갑니다.', en='Walk the village; buses go to Ettal Abbey and Linderhof Palace.'),
      daytrips=[('garmisch-partenkirchen', trip('oberammergau', '벽화 마을과 수난극 극장을 보고 에탈 수도원, 린더호프 궁전에 들릅니다.|The painted village and the Passion Play Theatre, then Ettal Abbey and Linderhof Palace.')),
                ('munich', trip('oberammergau', '벽화 마을과 린더호프 궁전을 묶습니다. 아침 일찍 출발하세요.|The painted village plus Linderhof Palace; leave early.'))]),
    # ——— Saxony ———
    C(id='bad-schandau', after='dresden', group_title='작센', ko='바트샨다우', en='Bad Schandau', native='Bad Schandau', lat=50.9167, lng=14.1500,
      blurb=['엘베강 가의 작센 스위스 휴양 마을. 사암 바위산 국립공원으로 들어가는 거점입니다.',
             'A spa town on the Elbe in Saxon Switzerland and a base for the sandstone national park.'],
      highlights=[
          H('키르니치 계곡 전차', 'Kirnitzschtal tram', '1898년부터 바트샨다우에서 키르니치 계곡을 따라 리히텐하인 폭포까지 다니는 시골 전차입니다.', 'A rural tram running since 1898 from Bad Schandau up the Kirnitzsch valley to the Lichtenhain Waterfall.', 'Kirnitzschtalbahn Bad Schandau',
            min=60, max=120),
          H('바트샨다우 승강기', 'Bad Schandau lift', '1904년에 세운 철골 승강기 탑으로, 마을에서 오스트라우 고원으로 올라갑니다.', 'A steel lift tower of 1904 that carries you from the town up to the Ostrau plateau.', 'Personenaufzug Bad Schandau',
            min=30, max=45),
          H('슈람슈타이네', 'Schrammsteine', '바트샨다우 동쪽의 길게 이어진 바위산으로, 사다리 길로 전망대에 오릅니다.', 'A long, jagged sandstone ridge east of Bad Schandau, climbed by ladders to its viewpoints.', 'Schrammsteinaussicht',
            min=180, max=240, b='no'),
          H('바스타이 다리', 'Bastei Bridge', '엘베강 위 사암 바위 기둥 사이를 잇는 다리로, 작센 스위스 국립공원의 대표 전망대입니다.', 'The bridge linking sandstone pillars high above the Elbe, the signature viewpoint of Saxon Switzerland National Park.', 'Basteibrücke', NEAR,
            min=180, max=300, n='S반으로 쿠르오르트 라텐역에 가서 강을 배로 건너 약 30분 오릅니다.|Take the S-Bahn to Kurort Rathen, then a ferry and a 30-minute climb.'),
          H('쾨니히슈타인 요새', 'Königstein Fortress', '엘베강 왼쪽 탁상 바위산 위의 9.5헥타르 요새로, 유럽에서 가장 큰 산 요새 가운데 하나입니다.', 'A 9.5-hectare fortress on a table mountain on the left bank of the Elbe, one of Europe’s largest hilltop fortresses.', 'Festung Königstein', NEAR,
            min=120, max=180),
      ],
      hubs=hubs([A(DRS, '기차로 약 1시간 20분|about 1 hr 20 by train')], ["['Bad Schandau', '바트샨다우 국립공원역', '엘베강 건너편 · 마을까지 배|across the Elbe; ferry to the town']"]),
      itinerary={'days': [['', 1, 2], ['', 3]], 'trips': [['바스타이|Bastei', 4], ['쾨니히슈타인|Königstein', 5]]},
      season='봄~가을이 걷기에 좋습니다. 겨울엔 바위길이 미끄러우니 조심하세요.|Spring to autumn is best for hiking; rocky paths can be icy in winter.',
      stay=village('드레스덴', 'Dresden', 'Dresden', '드레스덴에서 S반으로 약 45분입니다.', 'About 45 min on the S-Bahn from Dresden.', '바트샨다우', 'Bad Schandau'),
      routes=R(('dresden', 'bad-schandau', 'train', 44, {'fb': '바트샨다우 국립공원역|Bad Schandau', 'n': 'S1'})),
      transit=dict(modes=['walk', 'ferry', 'tram', 'bus', 'train'], ko='역에서 배로 엘베강을 건너 마을로 갑니다. 리히텐하인 폭포는 키르니치 계곡 전차로, 바스타이와 쾨니히슈타인은 S반으로 갑니다.', en='Take the ferry from the station across the Elbe to the town; the Kirnitzschtal tram goes to the Lichtenhain Waterfall, and the S-Bahn to the Bastei and Königstein.'),
      daytrips=[('dresden', trip('bad-schandau', 'S반으로 라텐역에 내려 바스타이 다리를 걷고, 바트샨다우로 옮겨 키르니치 계곡 전차를 탑니다.|S-Bahn to Rathen for the Bastei Bridge, then on to Bad Schandau for the Kirnitzschtal tram.'))]),
    # ——— Saxony-Anhalt ———
    C(id='wernigerode', after='quedlinburg', group_title='작센안할트', ko='베르니게로데', en='Wernigerode', native='Wernigerode', lat=51.8358, lng=10.7767,
      blurb=['하르츠산맥 북쪽 기슭의 목조 가옥 마을로 ‘하르츠의 알록달록한 도시’라 불립니다. 브로켄산행 협궤 열차가 출발합니다.',
             'A timber-framed town on the northern edge of the Harz, called “the colourful town in the Harz”, where narrow-gauge trains leave for the Brocken.'],
      highlights=[
          H('베르니게로데 성', 'Wernigerode Castle', '1110~1120년 처음 지은 성을 19세기 말 다시 지어 북독일 역사주의 건축의 대표작이 됐습니다. 마을 위 언덕에 있습니다.', 'First built in 1110–1120 and rebuilt in the late 19th century as a landmark of north German historicism, on a hill above the town.', 'Schloss Wernigerode',
            min=90, max=120, s='https://www.schlosswernigerode.de/', n='11월~3월의 정해진 기간엔 월요일에 쉬고 12월 24일에도 쉽니다. 겨울엔 10~17시(주말 18시)에 엽니다.|Closed on Mondays in set periods from November to March, and on 24 December; winter hours are 10:00–17:00 (18:00 at weekends).', k=K),
          H('베르니게로데 시청사', 'Wernigerode Town Hall', '마르크트 광장에 선 뾰족탑 두 개의 목조 시청사입니다.', 'The twin-turreted timber-framed town hall on the Market Square.', 'Rathaus Wernigerode',
            min=20, max=30, b='no', n=FREE),
          H('브로켄산과 하르츠 협궤 열차', 'Brocken & Harz narrow-gauge railway', '하르츠와 북독일에서 가장 높은 1,141m 산으로, 1년에 300일 가까이 안개에 싸입니다. 베르니게로데에서 증기 기관차가 끄는 협궤 열차로 정상까지 오릅니다.', 'At 1,141 m the highest peak in the Harz and northern Germany, wrapped in fog up to 300 days a year; steam-hauled narrow-gauge trains run to the top from Wernigerode.', 'Brocken',
            min=300, max=420, b='rec', n='협궤 열차는 성수기에 붐벼 미리 예약하는 것이 좋습니다.|The narrow-gauge trains get busy in high season; booking ahead is a good idea.'),
      ],
      hubs=hubs([A(HAJ, '기차로 약 2시간|about 2 hr by train'), A(LEJ, '기차로 약 2시간|about 2 hr by train')],
                ["['Wernigerode Hbf', '베르니게로데 중앙역', '브로켄행 협궤 열차 출발|narrow-gauge trains to the Brocken']"]),
      itinerary={'days': [['', 2, 1], ['', 3]]},
      season='브로켄은 맑은 날을 고르세요. 12월엔 시청 앞 광장에 크리스마스 마켓이 섭니다.|Pick a clear day for the Brocken; a Christmas market fills the Market Square in December.',
      stay=village('크베들린부르크', 'Quedlinburg', 'Quedlinburg', '크베들린부르크에서 기차로 약 1시간(할버슈타트 환승)입니다.', 'About an hour by train from Quedlinburg, changing at Halberstadt.', '구시가', 'the old town'),
      routes=R(('quedlinburg', 'wernigerode', 'train', 60, {'n': '할버슈타트에서 환승|change at Halberstadt'}),
               ('goslar', 'wernigerode', 'train', 33, {'n': 'RE4 · RE21'})),
      transit=dict(modes=['walk', 'bus', 'train'], ko='구시가는 걸어서 다닙니다. 성은 걸어서 오르거나 꼬마 열차를 타고, 브로켄은 중앙역 옆에서 협궤 열차를 탑니다.', en='Walk the old town; climb to the castle or take the little road train, and catch the narrow-gauge train to the Brocken beside the main station.'),
      daytrips=[('quedlinburg', trip('wernigerode', '목조 가옥 구시가와 성을 보고, 시간이 되면 협궤 열차로 브로켄에 오릅니다.|The timber-framed old town and the castle, and the narrow-gauge train up the Brocken if there is time.')),
                ('goslar', trip('wernigerode', '목조 가옥 구시가와 성, 브로켄행 협궤 열차를 묶습니다.|The timber-framed old town, the castle and the narrow-gauge railway to the Brocken.'))]),
    C(id='dessau', after='wittenberg', group_title='작센안할트', ko='데사우', en='Dessau', native='Dessau-Roßlau', lat=51.8340, lng=12.2427,
      blurb=['1925년 바이마르에서 옮겨 온 바우하우스의 도시. 학교 건물과 교수들의 집이 유네스코 세계유산입니다.',
             'The Bauhaus city, where the school moved from Weimar in 1925; its building and the Masters’ Houses are UNESCO World Heritage.'],
      highlights=[
          H('바우하우스 건물', 'Bauhaus Building', '발터 그로피우스가 1925년 설계해 1925~26년에 지은 바우하우스 학교 건물로, 유네스코 세계유산입니다.', 'The Bauhaus school building, designed by Walter Gropius in 1925 and built in 1925–26; a UNESCO World Heritage Site.', 'Bauhausgebäude Dessau',
            min=60, max=90),
          H('마이스터하우스', 'Masters’ Houses', '그로피우스가 1925~26년 바우하우스 교수와 교장을 위해 설계한 단독 주택 한 채와 쌍둥이 주택 세 채입니다.', 'One detached house and three semi-detached pairs Gropius designed in 1925–26 for the Bauhaus masters and director.', 'Meisterhäuser Dessau',
            min=60, max=90),
          H('바우하우스 박물관 데사우', 'Bauhaus Museum Dessau', '2019년 9월 시립 공원 옆에 문을 연 박물관으로, 바우하우스 재단 소장품을 보여 줍니다.', 'A museum by the city park, opened in September 2019, showing the Bauhaus Dessau Foundation’s collection.', 'Bauhaus Museum Dessau',
            min=60, max=90),
          H('게오르기움', 'Georgium', '뵈를리츠 공원 다음으로 큰 데사우뵈를리츠 정원 왕국의 영국식 풍경 정원입니다.', 'After Wörlitz Park, the largest English-style landscape park of the Dessau-Wörlitz Garden Realm.', 'Georgium Dessau',
            min=45, max=90, b='no', n=FREE),
      ],
      hubs=hubs([A(LEJ, '기차로 약 1시간|about 1 hr by train'), A(BER, '기차로 약 2시간|about 2 hr by train')], ["['Dessau Hbf', '데사우 중앙역', '바우하우스까지 걸어서 약 10분|about 10 min walk to the Bauhaus']"]),
      itinerary={'days': [['', 1, 2, 3, 4]]},
      season='바우하우스 건물과 박물관은 실내라 계절을 덜 탑니다. 정원은 봄~가을이 좋습니다.|The Bauhaus sites are indoors for any season; the gardens are best spring to autumn.',
      stay=village('라이프치히', 'Leipzig', 'Leipzig', '라이프치히에서 기차로 약 40분입니다.', 'About 40 min by train from Leipzig.', '데사우', 'Dessau'),
      routes=R(('wittenberg', 'dessau', 'train', 33, {'n': 'RB51'}),
               ('leipzig', 'dessau', 'train', 38, {'n': 'RE13'})),
      transit=dict(modes=['walk', 'tram', 'bus', 'train'], ko='역 서쪽으로 바우하우스와 마이스터하우스가 걸어서 닿습니다. 박물관과 게오르기움도 걷거나 전차를 탑니다.', en='The Bauhaus and Masters’ Houses are a walk west of the station; walk or take the tram to the museum and the Georgium.'),
      daytrips=[('wittenberg', trip('dessau', '바우하우스 건물과 마이스터하우스, 바우하우스 박물관을 봅니다.|The Bauhaus Building, the Masters’ Houses and the Bauhaus Museum.')),
                ('leipzig', trip('dessau', '바우하우스 건물과 마이스터하우스, 바우하우스 박물관을 봅니다.|The Bauhaus Building, the Masters’ Houses and the Bauhaus Museum.'))]),
    C(id='halle', after='naumburg', group_title='작센안할트', ko='할레', en='Halle (Saale)', native='Halle (Saale)', lat=51.4828, lng=11.9700,
      blurb=['잘레강 가의 작센안할트 최대 도시. 헨델이 태어난 곳이며 네브라 하늘 원반을 소장한 박물관이 있습니다.',
             'Saxony-Anhalt’s largest city, on the Saale: Handel’s birthplace and home of the museum that holds the Nebra sky disc.'],
      highlights=[
          H('마르크트 광장과 붉은 탑', 'Market Square & Red Tower', '네 개의 탑이 솟은 마르크트 교회와 홀로 선 붉은 탑이 도시의 상징입니다.', 'The four-towered Market Church and the free-standing Red Tower are the city’s emblem.', 'Roter Turm Halle',
            min=30, max=45, b='no', n=FREE),
          H('헨델 하우스', 'Handel House', '1685년 헨델이 태어난 집을 박물관으로 꾸민 곳입니다.', 'The house where Handel was born in 1685, now a museum.', 'Händel-Haus Halle',
            min=60, max=90, c='mon'),
          H('네브라 하늘 원반(주립 선사 박물관)', 'Nebra Sky Disc (State Museum of Prehistory)', '청동기 시대 하늘을 새긴 네브라 원반을 전시하는 선사 박물관입니다.', 'The prehistory museum that is home to the Bronze Age Nebra sky disc.', 'Landesmuseum für Vorgeschichte Halle',
            min=90, max=120, c='mon'),
          H('모리츠부르크 미술관', 'Kunstmuseum Moritzburg', '15세기 성 모리츠부르크에 자리한 작센안할트 주립 미술관입니다.', 'Saxony-Anhalt’s state art museum, in the 15th-century Moritzburg castle.', 'Kunstmuseum Moritzburg Halle',
            min=60, max=90),
          H('프랑케 재단', 'Francke Foundations', '1698년 신학자 아우구스트 헤르만 프랑케가 세운 학교와 고아원 단지로, 지금은 문화·교육 기관이 모여 있습니다.', 'The schools and orphanage founded in 1698 by the theologian August Hermann Francke, now home to cultural and educational institutions.', 'Franckesche Stiftungen Halle',
            min=60, max=90),
      ],
      hubs=hubs([A(LEJ, '기차로 약 15분|about 15 min by train')], ["['Halle (Saale) Hbf', '할레 중앙역']"]),
      itinerary={'days': [['', 1, 2, 4], ['', 3, 5]]},
      season='헨델 축제가 해마다 6월에 열립니다. 박물관은 월요일에 쉬는 곳이 많습니다.|The Handel Festival is held every June; many museums close on Mondays.',
      stay=centre('구시가', 'The old town', 'Halle Altstadt', '마르크트 광장 주변으로 박물관이 모두 걸어서 닿습니다.', 'The museums are all on foot around the Market Square.'),
      routes=R(('leipzig', 'halle', 'train', 25, {'n': 'S3 · S5'}),
               ('naumburg', 'halle', 'train', 33, {'n': 'RE16 · RB25'})),
      transit=dict(modes=['walk', 'tram', 'bus', 'train'], ko='중앙역에서 구시가까지 전차로 약 10분이고, 구시가 안은 걸어서 다닙니다.', en='About 10 min by tram from the main station to the old town, which is walkable.'),
      daytrips=[('leipzig', trip('halle', '마르크트 광장과 헨델 하우스, 네브라 하늘 원반을 봅니다. 박물관은 월요일에 쉽니다.|The Market Square, the Handel House and the Nebra sky disc; the museums are closed on Mondays.')),
                ('naumburg', trip('halle', '마르크트 광장과 헨델 하우스, 네브라 하늘 원반을 봅니다. 박물관은 월요일에 쉽니다.|The Market Square, the Handel House and the Nebra sky disc; the museums are closed on Mondays.'))]),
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
    s = rd('visit-benelux.ts')
    s, n = re.subn(rf"^  '{re.escape(hid)}': v\(.*\),\n", '', s, flags=re.M)
    assert n == 1, hid
    wr('visit-benelux.ts', s)
    g = json.load(open(GEO))
    g.pop(hid, None)
    json.dump(g, open(GEO, 'w'), ensure_ascii=False, indent=2)
    open(GEO, 'a').write('\n')


def fix_itineraries():
    s = rd('itinerary-central.ts')
    for old, new in ITIN:
        assert s.count(old) == 1, old
        s = s.replace(old, new)
    for c in CITIES:
        key = f"'{c['id']}'" if '-' in c['id'] else c['id']
        it = c['itinerary']
        days = ', '.join('[' + ', '.join([js(d[0])] + [str(n) for n in d[1:]]) + ']' for d in it['days'])
        body = f'days: [{days}]'
        if it.get('trips'):
            body += ', trips: [' + ', '.join('[' + ', '.join([js(t[0])] + [str(n) for n in t[1:]]) + ']' for t in it['trips']) + ']'
        s, n = re.subn(rf"^  {re.escape(key)}: \{{.*\}},\n", f'  {key}: {{ {body} }},\n', s, flags=re.M)
        assert n == 1, c['id']
    wr('itinerary-central.ts', s)


if __name__ == '__main__':
    own = []
    for c in CITIES:
        own += c['daytrips']
        c['daytrips'] = []
    T.CITIES = CITIES
    T.main()
    fix_itineraries()
    for base, entry in own:
        add_trip(f"'{base}'" if '-' in base else base, entry)
    for hid in MOVED:
        remove_sight(hid)
    print(len(CITIES), 'cities')
