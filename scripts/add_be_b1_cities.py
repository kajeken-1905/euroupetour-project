#!/usr/bin/env python3
"""Belgium batch 1 (2026-12-06, user decision): Waterloo promoted from the Brussels day trip (brussels-h14 moves to
waterloo-h1 with its pin) plus seven Flemish towns — Ostend, Damme, Ypres, Kortrijk, Lier, Hasselt, Tongeren. City
groups keep the three official regions, cities ordered by province inside each.

Sources: English, Dutch and French Wikipedia for facts; official pages read 2026-12-06 for hours (waterloo1815.be,
museewellington.be, visitoostende.be for the Mercator and Fort Napoleon, kortrijk1302.be, galloromeinsmuseum.be,
bokrijk.be; VRT for the Japanese Garden's 1 March opening; Mu.ZEE is closed for rebuilding until 2028 and left out;
the Bruges–Damme bus no longer runs, only De Lijn Flex); train and bus times from Transitous (api.transitous.org,
official GTFS) for Tuesday 15 December 2026. Run once."""
import json
import re

import add_daytrip_places3 as T
from add_daytrip_places import rd, wr, js
from add_daytrip_places3 import trip, village
from add_fr_b1_cities import H, add_trip
from add_de_b1_cities import centre, remove_sight, GEO

K = '2026-12'
FREE = '무료입니다.|Free.'
NEAR = ('근교', 'Nearby')
MON = 'mon'
BRU = "BRU('{}')"
APPS_FL = "      ta('de-lijn', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),\n      ta('sncb'),\n"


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
    return [('routes-central.ts', r"^  r\('brussels', 'dinant', 'train', 90\),\n", out)] if out else []


def C(**k):
    d = dict(country='be', group_title=None, hubs_file='hubs-central.ts', hubs_before='  // —— nl ——\n',
             itin_file='itinerary-central.ts', itin_before='  vienna: {', visit_file='visit-benelux.ts',
             visit_after=r"^  'mechelen-h6': v\(.*\),\n", stay_before='  ravenna: [\n', transit_before='  // —— nl ——\n',
             apps=APPS_FL, places=None, daytrips=[])
    d.update(k)
    return d


def walk(ko, en, modes=('walk', 'bus', 'train')):
    return dict(modes=list(modes), ko=ko, en=en)


CITIES = [
    # ——— Walloon Brabant ———
    C(id='waterloo', after='dinant', ko='워털루', en='Waterloo', native='Waterloo', lat=50.7170, lng=4.3990,
      blurb=['브뤼셀 남쪽 왈롱브라반트주의 도시. 1815년 6월 18일 나폴레옹이 마지막으로 패한 워털루 전투의 이름이 된 곳으로, 전장은 시내에서 남쪽으로 약 5km 떨어져 있습니다.',
             'A town in Walloon Brabant south of Brussels that gave its name to the Battle of Waterloo, Napoleon’s final defeat on 18 June 1815; the battlefield lies about 5 km south of the town centre.'],
      highlights=[
          H('워털루 전장', 'Waterloo Battlefield', '나폴레옹이 패한 1815년 전투의 들판으로, 사자의 언덕에 오르고 기념관과 파노라마 그림을 봅니다. 사자의 언덕은 1820~1826년에 쌓았고 226계단을 올라갑니다.', 'The 1815 battlefield of Napoleon’s defeat: climb the Lion’s Mound, raised in 1820–1826 and topped by 226 steps, and see the memorial museum and the panorama painting.', 'Memorial 1815',
            min=180, max=240, s='https://waterloo1815.be/en/plan-your-visit/practical-information', n='11~3월엔 매일 10:00~17:30에 엽니다. 한 장의 표로 기념관·파노라마·사자의 언덕·우고몽 농장을 모두 봅니다.|Open daily 10:00–17:30 from November to March; one ticket covers the memorial, the panorama, the Lion’s Mound and Hougoumont farm.', k=K),
          H('웰링턴 박물관', 'Wellington Museum', '웰링턴 공작이 전투 전날 밤 사령부로 쓴 옛 여관으로, 지금은 전투를 소개하는 박물관입니다. 워털루 시내 한가운데 있습니다.', 'The former inn where the Duke of Wellington set up his headquarters on the eve of the battle, now a museum of the battle in the middle of Waterloo.', 'Musée Wellington Waterloo',
            min=60, max=90, c=MON, s='https://www.museewellington.be/en/', n='화~일요일 10~17시에 엽니다. 12월 25일과 1월 1일엔 닫습니다.|Open Tuesday to Sunday 10:00–17:00; closed on 25 December and 1 January.', k=K),
          H('우고몽 농장', 'Hougoumont Farm', '전투 때 웰링턴군이 지킨 담 두른 농장으로, 전투 200주년에 맞춰 복원해 2015년 6월 18일 다시 열었습니다.', 'A walled farm held by Wellington’s army during the battle, restored for the bicentenary and reopened on 18 June 2015.', 'Hougoumont',
            min=45, max=60, s='https://waterloo1815.be/en/plan-your-visit/practical-information', n='11~3월 평일엔 바깥만 볼 수 있습니다(11~17시).|From November to March only the outdoor areas are open on weekdays (11:00–17:00).', k=K),
      ],
      hubs=hubs([BRU.format('대중교통으로 약 1시간|about an hour by public transport'), "['Brussels South Charleroi (CRL)', '샤를루아 공항 (CRL)', '샤를루아|Charleroi']"],
                bus=["['Waterloo Eglise', '워털루 교회 정류장', 'W번 버스|bus W']"]),
      itinerary={'days': [['', 2, 1, 3]]},
      season='전투 기념일(6월 18일) 무렵 재연 행사가 열리는 해엔 붐빕니다. 전장은 탁 트인 들판이라 겨울엔 바람이 찹니다.|Busy around the battle’s anniversary (18 June) in years with re-enactments; the battlefield is open farmland, cold and windy in winter.',
      stay=village('브뤼셀', 'Brussels', 'Bruxelles-Central', '기차와 버스로 약 45분입니다.', 'About 45 min by train and bus.', '워털루', 'Waterloo'),
      routes=R(('brussels', 'waterloo', 'mixed', 45, {'n': '브렌랄뢰까지 기차, W번 버스|train to Braine-l’Alleud, then bus W'})),
      transit=walk('시내의 웰링턴 박물관에서 전장(사자의 언덕)까지 W번이나 365a번 버스로 약 15분입니다.', 'From the Wellington Museum in town to the battlefield (Lion’s Mound) is about 15 min by bus W or 365a.', ('bus', 'walk', 'train')),
      apps="      ta('sncb'),\n",
      daytrips=[('brussels', trip('waterloo', '기차와 버스로 약 45분. 사자의 언덕에 오르고 기념관·파노라마와 우고몽 농장을 봅니다.|About 45 min by train and bus: climb the Lion’s Mound, then the memorial, the panorama and Hougoumont farm.'))]),
    # ——— West Flanders ———
    C(id='ostend', after='bruges', ko='오스텐더', en='Ostend', native='Oostende', lat=51.2300, lng=2.9195,
      blurb=['벨기에 해안에서 가장 큰 도시. 해변 휴양지이자 항구 도시로, 화가 제임스 앙소르가 평생 살았던 곳입니다.',
             'The largest city on the Belgian coast, a seaside resort and port town where the painter James Ensor spent his life.'],
      highlights=[
          H('메르카토르호', 'Mercator', '1932년 벨기에 상선 선원 훈련선으로 만든 범선으로, 1964년부터 오스텐더 요트 항구에 떠 있는 박물관입니다.', 'A barquentine built in 1932 as a training ship for the Belgian merchant navy, a floating museum in Ostend’s marina since 1964.', 'Mercator Oostende',
            min=45, max=60, s='https://www.visitoostende.be/en/mercator', n='겨울엔 토·일요일 10~17시에만 엽니다.|In winter it opens on Saturdays and Sundays only, 10:00–17:00.', k=K),
          H('앙소르의 집', 'Ensor House', '화가 제임스 앙소르가 1917년부터 1949년 세상을 떠날 때까지 살며 그림을 그린 집으로, 삼촌 부부가 조개·기념품 가게를 하던 곳입니다.', 'The house where James Ensor lived and painted from 1917 until his death in 1949, inherited from an uncle and aunt who ran a shell and souvenir shop there.', 'Ensorhuis Oostende',
            min=45, max=60),
          H('나폴레옹 요새', 'Fort Napoleon', '항구 동쪽 모래 언덕에 있는 요새로, 오스텐더가 요새 도시였던 시절을 보여 줍니다. 항구와 바다에서 걸어서 갑니다.', 'A fort in the dunes on Ostend’s east bank, a reminder of the town’s past as a fortress, within walking distance of the harbour and the sea.', 'Fort Napoleon Oostende',
            min=45, max=60, c=MON, s='https://www.visitoostende.be/en/fort-napoleon'),
          H('성 베드로·바오로 성당', 'Church of St Peter and St Paul', '오스텐더의 중심 성당으로, 뾰족한 두 탑이 시내 어디서나 보입니다.', 'Ostend’s main church, whose twin spires are seen from all over town.', 'Sint-Petrus-en-Pauluskerk Oostende',
            min=20, max=30, b='no', n=FREE),
      ],
      hubs=hubs([BRU.format('기차로 약 1시간 40분|about 1 hr 40 by train')], ["['Oostende', '오스텐더역']"]),
      itinerary={'days': [['', 1, 4, 2, 3]]},
      season='여름 해수욕철엔 붐비고, 겨울엔 바닷바람이 차가워도 해변 산책은 조용해서 좋습니다.|Crowded in the summer bathing season; in winter the sea wind is cold but the beach walks are quiet.',
      stay=centre('역과 해변 사이 시내', 'Town centre between the station and the beach', 'Wapenplein Oostende', '역·항구·해변이 모두 걸어서 닿습니다.', 'The station, the harbour and the beach are all on foot.'),
      routes=R(('bruges', 'ostend', 'train', 15, None),
               ('brussels', 'ostend', 'train', 78, None),
               ('ghent', 'ostend', 'train', 40, None)),
      transit=walk('시내와 해변은 걸어서 다니고, 해안 트램(Kusttram)이 해안 마을을 따라 달립니다.', 'Walk the centre and the beach; the Coast Tram runs along the seaside towns.', ('walk', 'tram', 'train')),
      daytrips=[('bruges', trip('ostend', '기차로 약 15분. 해변을 걷고 범선 메르카토르호와 앙소르의 집을 봅니다.|About 15 min by train: the beach, the Mercator tall ship and Ensor’s house.'))]),
    C(id='damme', after='ostend', ko='담', en='Damme', native='Damme', lat=51.2510, lng=3.2820,
      blurb=['브뤼허에서 북동쪽으로 약 6km, 나무가 늘어선 운하 끝의 작은 옛 도시. 중세엔 브뤼허와 헨트의 외항이었고, 지금은 책방이 많은 ‘책의 마을’로 알려져 있습니다.',
             'A small old town about 6 km north-east of Bruges at the end of a tree-lined canal; once the outer port of Bruges and Ghent, now known as a book town full of bookshops.'],
      highlights=[
          H('담 시청사', 'Damme Town Hall', '1464~1467년에 지은 브라반트 고딕 양식 시청으로, 앞에 시인 야코프 판 마를란트의 동상이 있습니다. 탑에는 14세기 종 두 개를 포함한 39개 종의 카리용이 있습니다.', 'A Brabantine Gothic town hall built in 1464–1467, with a statue of the poet Jacob van Maerlant in front and a carillon of 39 bells, two of them from the 14th century, in its turret.', 'Stadhuis Damme',
            min=15, max=20, b='no', n=FREE),
          H('성모 승천 성당', 'Church of Our Lady', '여러 차례 고쳐 지은 중세 성당으로, 야코프 판 마를란트가 이곳에 묻혔습니다.', 'A medieval church with a long building history, where Jacob van Maerlant is buried.', 'Onze-Lieve-Vrouwekerk Damme',
            min=20, max=30),
          H('담서 운하', 'Damse Vaart', '나폴레옹 때 파기 시작한 브뤼허~네덜란드 슬라위스 운하로, 나무가 늘어선 둑길을 따라 브뤼허에서 걷거나 자전거로 옵니다.', 'The Bruges–Sluis canal, begun under Napoleon, with a tree-lined towpath for walking or cycling out from Bruges.', 'Damse Vaart',
            min=60, max=120, b='no', n='봄~가을엔 브뤼허에서 유람선 ‘람 후트작’이 다닙니다.|From spring to autumn the Lamme Goedzak boat sails from Bruges.'),
          H('스헬러 풍차', 'Schellemolen', '담서 운하 가에 선 풍차로, 운하 길에서 담의 상징처럼 보입니다.', 'A windmill on the Damse Vaart, a landmark of Damme seen from the canal path.', 'Schellemolen Damme',
            min=15, max=20, b='no'),
      ],
      hubs=hubs([BRU.format('브뤼허 경유|via Bruges')]),
      itinerary={'days': [['', 3, 1, 2, 4]]},
      season='봄~가을엔 유람선과 자전거로 오기 좋고, 겨울엔 정기 버스가 없어 자전거나 예약제 버스로 옵니다.|Best from spring to autumn by boat or bike; in winter there is no regular bus, so come by bike or on-demand bus.',
      stay=village('브뤼허', 'Bruges', 'Markt Brugge', '운하 길을 따라 자전거로 약 30분(약 7km)입니다.', 'About 30 min by bike along the canal (about 7 km).', '담', 'Damme'),
      routes=[],
      transit=dict(modes=['walk', 'bike', 'bus'], ko='브뤼허와 잇는 정기 버스는 없어졌고 De Lijn 플렉스(예약제 버스)만 다닙니다. 운하 길을 따라 자전거로 오는 게 가장 편합니다.', en='The regular bus from Bruges has been withdrawn; only De Lijn Flex (on-demand bus) runs. Cycling along the canal is the easiest way.'),
      daytrips=[('bruges', trip('damme', '운하 길을 따라 자전거로 약 30분. 중세 시청과 풍차가 있는 책의 마을입니다(봄~가을엔 유람선).|About 30 min by bike along the canal: a book town with a medieval town hall and a windmill (boats from spring to autumn).'))]),
    C(id='ypres', after='damme', ko='이퍼르', en='Ypres', native='Ieper', lat=50.8510, lng=2.8850,
      blurb=['1차 세계대전 때 이프르 전투의 중심이었던 서플랑드르의 도시. 전쟁으로 무너진 직물 회관과 성당을 그대로 다시 지었고, 주변 들판에는 전쟁 묘지가 흩어져 있습니다.',
             'A West Flemish city at the heart of the Battles of Ypres in the First World War; its Cloth Hall and cathedral, destroyed in the war, were rebuilt as they were, and war cemeteries cover the fields around.'],
      highlights=[
          H('메닌 게이트', 'Menin Gate', '이프르 돌출부에서 숨졌지만 무덤을 알 수 없는 영연방 병사들을 기리는 기념문으로, 1927년 세워졌습니다. 1928년부터 매일 저녁 8시에 나팔로 ‘라스트 포스트’를 붑니다.', 'A memorial to the Commonwealth soldiers killed in the Ypres Salient whose graves are unknown, unveiled in 1927; the Last Post has been sounded here every evening at 8 pm since 1928.', 'Menin Gate',
            min=30, max=45, b='no', n='라스트 포스트는 매일 20:00, 무료입니다. 7시 30분쯤엔 앞자리가 찹니다.|The Last Post is at 20:00 daily and free; the front fills by about 7:30.'),
          H('인 플랜더스 필즈 박물관', 'In Flanders Fields Museum', '다시 지은 직물 회관 안의 1차 세계대전 박물관입니다. 직물 회관은 1200~1304년에 지었다가 전쟁으로 무너져 1933~1967년에 다시 지었고, 세계유산 종탑이 있습니다.', 'A First World War museum in the rebuilt Cloth Hall, first built in 1200–1304, ruined in the war and reconstructed in 1933–1967, with a World Heritage belfry.', 'In Flanders Fields Museum',
            min=90, max=120),
          H('성 마르탱 성당', 'St Martin’s Cathedral', '1561~1801년 이프르 교구의 대성당이었던 성당으로, 높이 102m로 벨기에에서 손꼽히게 높은 건물입니다.', 'The cathedral of the former diocese of Ypres from 1561 to 1801, 102 m tall and among the tallest buildings in Belgium.', 'Sint-Maartenskathedraal Ieper',
            min=20, max=30, b='no', n=FREE),
          H('타인 코트 묘지', 'Tyne Cot Cemetery', '파선데일레 근처의 영연방 전쟁 묘지로, 어느 전쟁을 통틀어도 세계에서 가장 큰 영연방군 묘지입니다.', 'A Commonwealth war cemetery near Passendale, the largest burial ground for Commonwealth forces in the world, for any war.', 'Tyne Cot Cemetery', NEAR,
            min=45, max=60, b='no', n='이퍼르역에서 90번 버스로 약 30분, 무료입니다.|About 30 min by bus 90 from Ypres station; free.'),
          H('파선데일레 박물관', 'Passchendaele Museum', '존네베커 성 터에 있는 1차 세계대전 박물관으로, 1917년 파선데일레 전투(3차 이프르 전투)를 다룹니다.', 'A First World War museum in the castle grounds at Zonnebeke, devoted to the 1917 Battle of Passchendaele (Third Ypres).', 'Passchendaele Museum', NEAR,
            min=90, max=120),
      ],
      hubs=hubs([BRU.format('기차로 약 2시간|about 2 hr by train')], ["['Ieper', '이퍼르역']"]),
      itinerary={'days': [['', 2, 3, 1]], 'trips': [['타인 코트와 파선데일레|Tyne Cot & Passchendaele', 4, 5]]},
      season='라스트 포스트는 일 년 내내 매일 열립니다. 11월 11일 휴전 기념일엔 사람이 아주 많습니다.|The Last Post is held every day of the year; Armistice Day (11 November) is very crowded.',
      stay=centre('흐로터 마르크트 주변', 'Around the Grote Markt', 'Grote Markt Ieper', '박물관과 메닌 게이트가 걸어서 닿아 저녁 라스트 포스트를 보고 쉬기 좋습니다.', 'The museum and the Menin Gate are on foot, so you can stay for the evening Last Post.'),
      routes=R(('kortrijk', 'ypres', 'train', 35, None),
               ('brussels', 'ypres', 'train', 124, {'n': '헨트에서 환승|change at Ghent'}),
               ('bruges', 'ypres', 'train', 92, {'n': '코르트레이크에서 환승|change at Kortrijk'})),
      transit=walk('시내는 걸어서 다니고, 타인 코트와 파선데일레 박물관은 90번 버스로 갑니다.', 'Walk the town; take bus 90 to Tyne Cot and the Passchendaele Museum.'),
      daytrips=[('bruges', trip('ypres', '기차로 약 1시간 30분(코르트레이크 환승). 1차대전 박물관과 메닌 게이트를 봅니다. 저녁 8시 라스트 포스트를 보려면 하룻밤 묵는 게 좋습니다.|About 1 hr 30 by train (change at Kortrijk): the war museum and the Menin Gate; stay the night to see the 8 pm Last Post.'))]),
    C(id='kortrijk', after='ypres', ko='코르트레이크', en='Kortrijk', native='Kortrijk', lat=50.8280, lng=3.2650,
      blurb=['레이어강 가의 서플랑드르 남부 도시. 1302년 플랑드르 민병이 프랑스 기사단을 이긴 황금 박차 전투가 벌어진 곳이고, 중세엔 아마·양모 산업으로 번성했습니다.',
             'A city on the river Leie in southern West Flanders, scene of the Battle of the Golden Spurs in 1302, when Flemish militias beat the French knights; rich in the Middle Ages from flax and wool.'],
      highlights=[
          H('브루얼 탑', 'Broel Towers', '레이어강 다리 양쪽에 선 두 탑으로, 코르트레이크의 상징입니다.', 'Twin towers either side of a bridge over the Leie, the symbol of Kortrijk.', 'Broeltorens Kortrijk',
            min=15, max=20, b='no', n=FREE),
          H('종탑', 'Belfry', '1411년 옛 직물 회관의 탑으로, 지금은 살짝 서쪽으로 기울어 있습니다. 1999년 벨기에·프랑스 종탑으로 세계유산이 됐습니다.', 'The tower of the old cloth hall of 1411, now leaning slightly west; a World Heritage Site since 1999 among the Belfries of Belgium and France.', 'Belfort Kortrijk',
            min=10, max=15, b='no', n=FREE),
          H('베긴회 수녀원', 'Beguinage', '1238년 플랑드르 백작 부인 잔이 세운 베긴회 수녀원으로, 1998년 플랑드르 베긴회 수녀원으로 세계유산이 됐습니다.', 'A beguinage founded in 1238 by Joan, Countess of Flanders, a World Heritage Site since 1998 among the Flemish béguinages.', 'Begijnhof Kortrijk',
            min=20, max=30, b='no', n=FREE),
          H('성모 성당과 1302 전시', 'Church of Our Lady and Kortrijk 1302', '1199년 플랑드르 백작 보두앵 9세가 세운 성당으로, 안에 황금 박차 전투를 다루는 상설 전시 ‘1302’가 있습니다.', 'A church founded in 1199 by Baldwin IX, Count of Flanders, housing ‘1302’, a permanent exhibition on the Battle of the Golden Spurs.', 'Onze-Lieve-Vrouwekerk Kortrijk',
            min=45, max=60, s='https://www.kortrijk1302.be/en', n='매일 10~17시, 무료입니다.|Open daily 10:00–17:00; free.'),
      ],
      hubs=hubs([BRU.format('기차로 약 1시간 30분|about 1 hr 30 by train')], ["['Kortrijk', '코르트레이크역']"]),
      itinerary={'days': [['', 2, 4, 1, 3]]},
      season='작은 도시라 언제든 반나절이면 둘러봅니다. 7월 11일은 황금 박차 전투 기념일입니다.|Small enough for half a day at any time; 11 July marks the Battle of the Golden Spurs.',
      stay=centre('흐로터 마르크트 주변', 'Around the Grote Markt', 'Grote Markt Kortrijk', '역에서 걸어서 약 10분이고 볼거리가 모두 걸어서 닿습니다.', 'About 10 min from the station, with every sight on foot.'),
      routes=R(('ghent', 'kortrijk', 'train', 27, None),
               ('brussels', 'kortrijk', 'train', 75, None),
               ('bruges', 'kortrijk', 'train', 50, None)),
      transit=walk('시내는 걸어서 다닙니다. 역에서 흐로터 마르크트까지 걸어서 약 10분입니다.', 'Walk the centre, about 10 min from the station to the Grote Markt.'),
      daytrips=[('ghent', trip('kortrijk', '기차로 약 30분. 브루얼 탑과 세계유산 종탑·베긴회 수녀원을 봅니다.|About 30 min by train: the Broel Towers, the World Heritage belfry and the beguinage.'))]),
    # ——— Antwerp ———
    C(id='lier', after='mechelen', ko='리르', en='Lier', native='Lier', lat=51.1310, lng=4.5700,
      blurb=['네터강이 둘러싼 안트베르펜주의 작은 도시. 천문 시계 탑과 세계유산 베긴회 수녀원이 있고, 수호성인 성 굼마루스의 성당이 시내 한가운데 섭니다.',
             'A small town in Antwerp province ringed by the river Nete, with an astronomical clock tower, a World Heritage beguinage and the church of its patron saint, St Gummarus, in the middle.'],
      highlights=[
          H('치머 탑', 'Zimmer Tower', '14세기 성벽의 탑을 시계공 루이 치머가 1928~1930년에 고쳐, 세계 여러 곳의 시각과 달의 위상·조수 등을 보여 주는 ‘희년 시계’를 단 탑입니다.', 'A tower of the 14th-century walls, rebuilt in 1928–1930 by the clockmaker Louis Zimmer to carry his Jubilee Clock, showing world times, the phases of the Moon, the tides and more.', 'Zimmertoren Lier',
            min=45, max=60),
          H('베긴회 수녀원', 'Beguinage', '골목길로 이루어진 베긴회 수녀원으로, 1998년 다른 플랑드르 베긴회 수녀원 12곳과 함께 세계유산이 됐습니다.', 'A beguinage of narrow streets, inscribed as a World Heritage Site in 1998 with twelve other Flemish béguinages.', 'Begijnhof Lier',
            min=30, max=45, b='no', n=FREE),
          H('성 굼마루스 성당', 'St Gummarus Church', '수호성인 굼마루스에게 바친 성당으로, 1378년 짓기 시작한 탑은 가장 오래된 브라반트 양식 탑입니다. 리르 사람들은 ‘후추통’이라 부릅니다.', 'The church of the patron saint Gummarus; its tower, begun in 1378, is the oldest Brabantine tower, called “the pepper pot” locally.', 'Sint-Gummaruskerk Lier',
            min=30, max=45),
          H('시청사', 'Town Hall', '흐로터 마르크트의 브라반트 로코코 양식 시청으로, 이 양식으로 지은 공공건물은 드뭅니다.', 'A town hall in Brabantine Rococo on the Grote Markt, one of the few public buildings in this style.', 'Stadhuis Lier',
            min=10, max=15, b='no', n=FREE),
      ],
      hubs=hubs([BRU.format('기차로 약 45분|about 45 min by train')], ["['Lier', '리르역']"]),
      itinerary={'days': [['', 4, 1, 3, 2]]},
      season='작은 도시라 언제든 반나절이면 충분합니다.|Small enough for half a day at any time of year.',
      stay=centre('흐로터 마르크트 주변', 'Around the Grote Markt', 'Grote Markt Lier', '탑과 베긴회 수녀원이 걸어서 닿습니다.', 'The tower and the beguinage are on foot.'),
      routes=R(('antwerp', 'lier', 'train', 16, None),
               ('mechelen', 'lier', 'train', 16, None)),
      transit=walk('시내는 걸어서 다닙니다. 역에서 흐로터 마르크트까지 걸어서 약 10분입니다.', 'Walk the town, about 10 min from the station to the Grote Markt.'),
      daytrips=[('antwerp', trip('lier', '기차로 약 15분. 천문 시계 치머 탑과 세계유산 베긴회 수녀원을 봅니다.|About 15 min by train: the Zimmer Tower clock and the World Heritage beguinage.'))]),
    # ——— Limburg ———
    C(id='hasselt', after='leuven', ko='하셀트', en='Hasselt', native='Hasselt', lat=50.9300, lng=5.3380,
      blurb=['벨기에 림뷔르흐주의 주도이자 가장 큰 도시. 진(예네버르)의 도시로 알려져 있고, 유럽에서 가장 큰 일본 정원이 있습니다.',
             'The capital and largest city of Belgian Limburg, known for jenever and home to the largest Japanese garden in Europe.'],
      highlights=[
          H('일본 정원', 'Japanese Garden', '자매도시 일본 이타미와의 우정으로 1992년 문을 연 2.5ha의 정원으로, 유럽에서 가장 큰 정통 일본 정원입니다.', 'A 2.5 ha garden opened in 1992 as a token of friendship with the twin town of Itami in Japan, the largest authentic Japanese garden in Europe.', 'Japanse Tuin Hasselt',
            min=60, max=90, n='겨울엔 닫고 해마다 3월 1일 문을 엽니다.|Closed in winter; it opens each year on 1 March.', k=K),
          H('예네버르 박물관', 'Jenever Museum', '1803~1971년 증류소였던 건물에서 진의 원조 예네버르 만드는 법을 보여 주는 박물관입니다.', 'A museum of jenever making in a building that was a distillery from 1803 to 1971.', 'Jenevermuseum Hasselt',
            min=60, max=90),
          H('성 퀸티누스 대성당', 'St Quentin’s Cathedral', '하셀트 시내 한가운데의 성당으로, 1967년 하셀트 교구가 생기면서 대성당이 됐습니다.', 'The church in the middle of Hasselt that became a cathedral when the diocese of Hasselt was created in 1967.', 'Sint-Quintinuskathedraal Hasselt',
            min=20, max=30, b='no', n=FREE),
          H('패션 박물관', 'Fashion Museum', '패션을 여러 의미로 다루는 하셀트 시립 박물관입니다.', 'Hasselt’s municipal museum of fashion in all its meanings.', 'Modemuseum Hasselt',
            min=60, max=75),
          H('보크레이크 야외 박물관', 'Bokrijk Open Air Museum', '헹크 근처 5.5㎢의 공원에 플랑드르 곳곳의 옛 건물을 옮겨 시골 생활을 보여 주는 야외 박물관입니다.', 'An open-air museum in a 5.5 km² park near Genk, with historic buildings brought from across Flanders to show rural life.', 'Openluchtmuseum Bokrijk', NEAR,
            min=180, max=240, c=MON, s='https://www.bokrijk.be/en/opening-hours', n='야외 박물관은 4월 초~11월 초에만 엽니다(2026년 4월 4일~11월 8일). 공원은 일 년 내내 열려 있습니다.|The open-air museum opens only from early April to early November (4 April – 8 November 2026); the park is open all year.', k=K),
      ],
      hubs=hubs([BRU.format('기차로 약 1시간 30분|about 1 hr 30 by train')], ["['Hasselt', '하셀트역']"]),
      itinerary={'days': [['', 1, 3, 2, 4]], 'trips': [['보크레이크|Bokrijk', 5]]},
      season='일본 정원은 3~10월, 보크레이크 야외 박물관은 4~11월 초에 열어 봄~가을이 좋습니다.|Best from spring to autumn: the Japanese Garden opens from March and Bokrijk’s open-air museum from April to early November.',
      stay=centre('흐로터 마르크트 주변 시내', 'Centre around the Grote Markt', 'Grote Markt Hasselt', '박물관과 대성당이 걸어서 닿고, 보크레이크는 기차로 약 10분입니다.', 'The museums and the cathedral are on foot; Bokrijk is about 10 min by train.'),
      routes=R(('leuven', 'hasselt', 'train', 45, None),
               ('brussels', 'hasselt', 'train', 65, None)),
      transit=walk('시내는 걸어서 다니고, 보크레이크는 기차로 한 정거장(약 10분)입니다.', 'Walk the centre; Bokrijk is one stop by train (about 10 min).'),
      daytrips=[('leuven', trip('hasselt', '기차로 약 45분. 일본 정원(3~10월)과 예네버르 박물관을 봅니다.|About 45 min by train: the Japanese Garden (March–October) and the Jenever Museum.'))]),
    C(id='tongeren', after='hasselt', ko='통에런', en='Tongeren', native='Tongeren', lat=50.7805, lng=5.4640,
      blurb=['벨기에에서 가장 오래된 도시. 로마 제국의 행정 중심지 아투아투카 퉁그로룸이었고, 지금도 로마 성벽 일부가 남아 있습니다.',
             'The oldest town in Belgium, once the Roman administrative capital Atuatuca Tungrorum, with stretches of its Roman wall still standing.'],
      highlights=[
          H('갈로로망 박물관', 'Gallo-Roman Museum', '이 지역의 선사 시대와 로마 시대를 다루는 고고학 박물관으로, 1954년 문을 열어 1994년 새 건물로 옮겼고 2011년 유럽 올해의 박물관상을 받았습니다.', 'An archaeological museum of the region’s prehistory and Roman age, founded in 1954, rehoused in 1994 and European Museum of the Year in 2011.', 'Gallo-Romeins Museum Tongeren',
            min=90, max=120, c=MON, s='https://www.galloromeinsmuseum.be/en/opening-hours', n='화~금 9~17시, 주말 10~18시에 엽니다.|Open Tuesday to Friday 9:00–17:00, weekends 10:00–18:00.'),
          H('성모 대성당', 'Basilica of Our Lady', '옛 퉁에런 교구의 대성당이었던 성당으로, 탑은 벨기에·프랑스 종탑으로 세계유산에 올라 있습니다. 옆 테세윰에서 발굴 터와 보물을 봅니다.', 'The former cathedral of the old diocese of Tongeren, its tower on the World Heritage list of belfries; the adjoining Teseum shows the excavations and the treasury.', 'Onze-Lieve-Vrouwebasiliek Tongeren',
            min=45, max=60),
          H('암비오릭스 동상', 'Statue of Ambiorix', '흐로터 마르크트에 선 갈리아 부족장 암비오릭스의 동상으로, 쥘 베르탱이 만들어 1866년 세웠습니다.', 'A statue of the Gaulish chieftain Ambiorix on the Grote Markt, by Jules Bertin, put up in 1866.', 'Standbeeld Ambiorix Tongeren',
            min=10, max=15, b='no', n=FREE),
          H('베긴회 수녀원', 'Beguinage', '플랑드르에서 손꼽히게 오래된 베긴회 수녀원으로, 1998년 플랑드르 베긴회 수녀원으로 세계유산이 됐습니다.', 'One of the oldest beguinages in Flanders, a World Heritage Site since 1998 among the Flemish béguinages.', 'Begijnhof Tongeren',
            min=30, max=45, b='no', n=FREE),
          H('무런 문', 'Moerenpoort', '퉁에런에 하나 남은 중세 성문으로, 이름은 예전에 있던 늪(무런)에서 왔습니다.', 'The only surviving medieval town gate of Tongeren, named after the marshes (moeren) that once lay here.', 'Moerenpoort Tongeren',
            min=10, max=15, b='no', n=FREE),
      ],
      hubs=hubs([BRU.format('기차로 약 1시간 40분|about 1 hr 40 by train'), "['Maastricht Aachen (MST)', '마스트리흐트 아헨 공항 (MST)', '운항편 적음|few flights']"], ["['Tongeren', '통에런역']"]),
      itinerary={'days': [['', 1, 2, 3, 4, 5]]},
      season='일요일 아침엔 큰 골동품 시장이 열립니다. 박물관이 월요일에 닫으니 피하세요.|A big antiques market fills Sunday mornings; avoid Mondays, when the museum is closed.',
      stay=centre('흐로터 마르크트 주변', 'Around the Grote Markt', 'Grote Markt Tongeren', '박물관·대성당·베긴회 수녀원이 모두 걸어서 닿습니다.', 'The museum, the basilica and the beguinage are all on foot.'),
      routes=R(('hasselt', 'tongeren', 'train', 25, None),
               ('tongeren', 'maastricht', 'bus', 50, {'n': '62번 버스|bus 62'})),
      transit=walk('작은 도시라 걸어서 다닙니다. 역에서 흐로터 마르크트까지 걸어서 약 10분입니다.', 'A small town to walk, about 10 min from the station to the Grote Markt.'),
      daytrips=[('hasselt', trip('tongeren', '기차로 약 25분. 벨기에에서 가장 오래된 도시의 갈로로망 박물관과 대성당을 봅니다(박물관 월요일 휴관).|About 25 min by train: the Gallo-Roman Museum and the basilica in Belgium’s oldest town (museum closed Mondays).')),
                ('maastricht', trip('tongeren', '62번 버스로 약 50분. 로마 시대부터 이어진 벨기에에서 가장 오래된 도시입니다(박물관 월요일 휴관).|About 50 min by bus 62: Belgium’s oldest town, a Roman foundation (museum closed Mondays).'))]),
]

GROUPS = """    cityIds: ['brussels', 'bruges', 'ostend', 'damme', 'ypres', 'kortrijk', 'ghent', 'antwerp', 'mechelen', 'lier', 'leuven', 'hasselt', 'tongeren', 'waterloo', 'dinant'],
    cityGroups: [
      { title: { ko: '브뤼셀 수도권', en: 'Brussels-Capital Region' }, cityIds: ['brussels'] },
      { title: { ko: '플랑드르', en: 'Flanders' }, cityIds: ['bruges', 'ostend', 'damme', 'ypres', 'kortrijk', 'ghent', 'antwerp', 'mechelen', 'lier', 'leuven', 'hasselt', 'tongeren'] },
      { title: { ko: '왈롱', en: 'Wallonia' }, cityIds: ['waterloo', 'dinant'] },
    ],
"""

ITIN = [("    trips: [['워털루|Waterloo', 14]],\n", '')]


def fix_groups():
    s = rd('countries.ts')
    i = s.index("    id: 'be',")
    a = s.index('    cityIds: [', i)
    b = s.index('    ],\n', s.index('    cityGroups: [\n', a)) + len('    ],\n')
    assert "'dinant'" in s[a:b] and "id: 'nl'" not in s[a:b]
    wr('countries.ts', s[:a] + GROUPS + s[b:])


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
    fix_groups()
    fix_itineraries()
    for base, entry in own:
        add_trip(f"'{base}'" if '-' in base else base, entry)
    g = json.load(open(GEO))
    if 'brussels-h14' in g:
        g['waterloo-h1'] = g['brussels-h14']
    json.dump(g, open(GEO, 'w'), ensure_ascii=False, indent=2)
    open(GEO, 'a').write('\n')
    remove_sight('brussels-h14')
    print(len(CITIES), 'cities')
