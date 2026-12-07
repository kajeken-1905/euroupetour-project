#!/usr/bin/env python3
"""Austria batch 1 (2026-12-07, user decision): five towns promoted from other cities' lists — Krems (durnstein-h5),
Rust (eisenstadt-h4), St. Gilgen (salzburg-h14), Rattenberg (alpbach-h4), Krimml (zell-am-see-h5) — plus Hall in Tirol,
Kufstein, Baden, Steyr, Gmunden and Mondsee; new sights in Vienna, Salzburg, Innsbruck and Graz. City groups keep the
nine federal states (Vienna first), the main town first inside each.

Sources: English and German Wikipedia for facts; opening hours read 2026-12-07 from the official sites or, where those
did not load, from the Land and tourist-board listings (lgnoe.at, karikaturmuseum.at, stiftgoettweig.at sales manual
2026, salzkammergut.at for the Zwölferhorn maintenance dates, muenze-hall.at, festung.kufstein.at, beethovenhaus-
baden.at, museumarbeitswelt.at, gmundner.at, augustinermuseum.at, museum-joanneum.at, museumdermoderne.at,
burghauptmannschaft.at, srs.at); train and bus times from Transitous (api.transitous.org, official GTFS) for Tuesday
15 December 2026, except Salzburg–St. Gilgen on bus 150 (missing from the feed; about 50 min per the timetable
listings). Run once."""
import json
import re

import add_daytrip_places3 as T
from add_daytrip_places import rd, wr, js
from add_daytrip_places3 import trip, village
from add_fr_b1_cities import H, add_trip
from add_de_b1_cities import centre, GEO
from sight_order import add_sights, reorder
from review_hr import S

K = '2026-12'
FREE = '무료입니다.|Free.'
DAY = ('근교 당일치기', 'Day trip')
OEBB = "      ta('oebb'),\n"
VF = 'visit-central.ts'
VIE = "VIE('빈|Vienna')"
SZG = "SZG()"
INN = "['Innsbruck (INN)', '인스브루크 공항 (INN)', '인스브루크|Innsbruck']"
LNZ = "['Linz (LNZ)', '린츠 공항 (LNZ)', '린츠|Linz']"
MUC = "MUC()"


def hubs(air, rail=None, bus=None, port=None):
    out = f"    air: [{', '.join(air)}],\n"
    for k, v in (('rail', rail), ('bus', bus), ('port', port)):
        if v:
            out += f"    {k}: [{', '.join(v)}],\n"
    return out


def R(*rows):
    out = ''
    for a, b, m, n, o in rows:
        opt = (', { ' + ', '.join(f'{k}: {js(v)}' for k, v in o.items()) + ' }') if o else ''
        out += f"  r({js(a)}, {js(b)}, {js(m)}, {n}{opt}),\n"
    return [('routes-central.ts', r"^  r\('kitzbuhel', 'zell-am-see', 'train', 70\),\n", out)] if out else []


def C(**k):
    d = dict(country='at', group_title=None, hubs_file='hubs-central.ts', hubs_before='  // —— cz ——\n',
             itin_file='itinerary-central.ts', itin_before='  zurich: {', visit_file=VF,
             visit_after=r"^  'klagenfurt-h7': v\(.*\),\n", stay_before='  haarlem: [\n', transit_before='  // —— li ——\n',
             apps=OEBB, places=None, daytrips=[])
    d.update(k)
    return d


def walk(ko, en, modes=('walk', 'bus', 'train')):
    return dict(modes=list(modes), ko=ko, en=en)


CITIES = [
    # ——— Burgenland ———
    C(id='rust', after='eisenstadt', ko='루스트', en='Rust', native='Rust', lat=47.8007, lng=16.6726,
      blurb=['노이지들러 호수 서쪽 기슭의 와인 마을. 1681년 자유 왕립 도시가 되어 지금도 오스트리아에서 가장 작은 법정 도시이며, 집집마다 굴뚝 위에 황새 둥지가 얹혀 있습니다.',
             'A wine town on the western shore of Lake Neusiedl, a royal free town since 1681 and still Austria’s smallest statutory city, with storks nesting on its chimneys.'],
      highlights=[
          H('구시가와 황새 둥지', 'Old town & stork nests', '시청 주변 구시가의 집들 굴뚝 위에 황새가 둥지를 틀어, 봄부터 여름까지 마을 어디서나 황새를 봅니다. 구시가는 노이지들러 호수 문화 경관으로 세계유산에 올라 있습니다.', 'Storks nest on the chimneys of the old town around the town hall and can be seen all over town from spring to summer; the old town is part of the Fertő–Neusiedlersee World Heritage cultural landscape.', 'Rathaus Rust Burgenland',
            min=30, max=45, b='no', n='황새는 보통 3월 말~8월에 머뭅니다.|Storks are usually here from late March to August.'),
          H('어부 교회', 'Fishermen’s Church', '구시가 남쪽 끝의 작은 성당으로, 로마네스크 시대에 짓기 시작해 고딕으로 넓혔고 안에 중세 프레스코가 남아 있습니다.', 'A small church at the south end of the old town, begun in the Romanesque period and enlarged in Gothic style, with medieval frescoes inside.', 'Fischerkirche Rust',
            min=20, max=30),
          H('호숫가와 선착장', 'Lakeshore & pier', '갈대밭 사이 둑길 끝의 호숫가로, 수영장과 선착장이 있습니다. 노이지들러 호수는 평균 수심이 1m 남짓한 얕은 초원 호수입니다.', 'The lakeshore at the end of a causeway through the reeds, with a lido and a boat pier; Lake Neusiedl is a shallow steppe lake, only a little over a metre deep on average.', 'Seebad Rust',
            min=60, max=120),
          H('뫼르비슈 호수 무대', 'Mörbisch Lake Stage', '이웃 마을 뫼르비슈의 호수 위 야외 무대로, 해마다 여름 오페레타 축제가 열립니다.', 'An open-air stage on the lake in neighbouring Mörbisch, home to a summer operetta festival every year.', 'Seebühne Mörbisch', DAY,
            min=150, max=210, b='req', n='공연은 7~8월에만 있습니다.|Performances run only in July and August.'),
      ],
      hubs=hubs([VIE], bus=["['Rust', '루스트 버스 정류장', '아이젠슈타트행 285·286번|buses 285 and 286 to Eisenstadt']"]),
      itinerary={'days': [['', 1, 2, 3]], 'trips': [['뫼르비슈 호수 무대|Mörbisch Lake Stage', 4]]},
      season='3월 말~8월엔 황새가 머물고, 7~8월엔 뫼르비슈 오페레타 축제, 9~10월엔 포도 수확이 있습니다.|Storks stay from late March to August, the Mörbisch operetta festival runs in July and August, and the grape harvest in September and October.',
      stay=village('아이젠슈타트', 'Eisenstadt', 'Eisenstadt Bahnhof', '285·286번 버스로 약 30분입니다.', 'About 30 min by bus 285 or 286.', '루스트', 'Rust'),
      routes=R(('eisenstadt', 'rust', 'bus', 30, {'n': '285·286번 버스|bus 285 or 286'}),
               ('vienna', 'rust', 'mixed', 115, {'n': '기차 뒤 버스 1회 환승|train, then one bus'})),
      transit=walk('작은 마을이라 걸어 다니고, 호숫가까지는 자전거가 편합니다.', 'A small town to walk; a bike is handy for the lakeshore.', ('walk', 'bus')),
      daytrips=[('eisenstadt', trip('rust', '285·286번 버스로 약 30분. 황새 둥지가 얹힌 와인 마을과 호숫가를 봅니다.|About 30 min by bus 285 or 286: the stork-topped wine town and the lakeshore.'))]),
    # ——— Lower Austria ———
    C(id='krems', after='durnstein', ko='크렘스', en='Krems', native='Krems an der Donau', lat=48.4100, lng=15.6030,
      blurb=['바하우 계곡 동쪽 끝, 도나우강 가의 옛 도시. 1,000년 넘게 이어진 와인 산지의 중심이며, 구시가와 이웃 슈타인 지구가 바하우 문화 경관으로 세계유산에 올라 있습니다.',
             'An old town on the Danube at the eastern end of the Wachau, the centre of a wine region more than a thousand years old; its old town and neighbouring Stein are part of the Wachau World Heritage landscape.'],
      highlights=[
          H('슈타이너 문', 'Steiner Tor', '1480년에 세운 크렘스의 상징인 성문으로, 1754년 바로크 양식 시계탑을 올렸습니다. 구시가 큰길(란트슈트라세)의 서쪽 끝입니다.', 'The town gate and emblem of Krems, built in 1480 and given its Baroque clock tower in 1754, at the western end of the old town’s main street, the Landstrasse.', 'Steinertor Krems',
            min=10, max=15, b='no', n=FREE),
          H('니더외스터라이히 주립 미술관', 'Landesgalerie Niederösterreich', '2019년 문을 연 니더외스터라이히주 미술관으로, 비틀린 듯한 건물이 미술관 거리 쿤스트마일레의 상징입니다.', 'The Lower Austrian state gallery, opened in 2019; its twisted-looking building is the emblem of the Kunstmeile museum mile.', 'Landesgalerie Niederösterreich Krems',
            min=60, max=90, c='mon', s='https://www.lgnoe.at/en/', n='화~일요일·공휴일 10~18시에 엽니다.|Open Tuesday to Sunday and on holidays 10:00–18:00.', k=K),
          H('카리카투르 미술관', 'Karikaturmuseum Krems', '풍자화와 만화를 전문으로 다루는 미술관으로, 2001년 쿤스트마일레에 문을 열었습니다.', 'A museum devoted to caricature and cartoon art, opened on the Kunstmeile in 2001.', 'Karikaturmuseum Krems',
            min=45, max=75, c='daily', s='https://www.karikaturmuseum.at/', n='매일 10~18시(11~2월은 17시까지)에 엽니다. 12월 24·31일과 1월 1일엔 닫습니다.|Open daily 10:00–18:00 (to 17:00 November–February); closed on 24 and 31 December and 1 January.', k=K),
          H('성 파이트 성당', 'St. Veit’s Church', '구시가 한가운데의 성당으로, 1616~1630년에 지은 니더외스터라이히의 이른 바로크 건물입니다. 천장화는 크렘스 출신 화가 마르틴 요한 슈미트(크렘저 슈미트)가 그렸습니다.', 'The parish church in the heart of the old town, built in 1616–1630 as one of the first Baroque churches in Lower Austria, with ceiling frescoes by the local painter Martin Johann Schmidt (“Kremser Schmidt”).', 'Pfarrkirche St. Veit Krems',
            min=15, max=20, b='no', n=FREE),
          H('괴트바이크 수도원', 'Göttweig Abbey', '도나우강 남쪽 언덕 위의 베네딕토회 수도원으로 1083년 세워졌습니다. 1718년 불탄 뒤 요한 루카스 폰 힐데브란트의 설계로 다시 지었고, 파울 트로거가 그린 황제 계단 천장화가 유명합니다.', 'A Benedictine abbey on a hill south of the Danube, founded in 1083 and rebuilt after a fire in 1718 to plans by Johann Lucas von Hildebrandt; its Imperial Staircase has a ceiling fresco by Paul Troger.', 'Stift Göttweig', DAY,
            min=90, max=120, s='https://www.stiftgoettweig.at/', n='박물관은 3월 하순~12월 23일 매일 10~18시에 열고 겨울엔 닫습니다(2026년). 성당은 매일 8~18시에 엽니다.|The museum opens daily 10:00–18:00 from late March to 23 December and closes in winter (2026); the church is open daily 8:00–18:00.', k=K),
      ],
      hubs=hubs([VIE], ["['Krems an der Donau', '크렘스역']"]),
      itinerary={'days': [['', 1, 4, 3, 2]], 'trips': [['괴트바이크 수도원|Göttweig Abbey', 5]]},
      season='4~10월엔 바하우 유람선이 다니고, 9~10월은 포도 수확철입니다. 괴트바이크 수도원 박물관은 겨울에 닫습니다.|April to October brings the Wachau boats, and September–October the grape harvest; Göttweig Abbey’s museum closes in winter.',
      stay=centre('구시가(란트슈트라세 주변)', 'Old town around the Landstrasse', 'Landstraße Krems', '역에서 걸어서 약 10분이고 쿤스트마일레와 뒤른슈타인행 버스가 가깝습니다.', 'About 10 min on foot from the station, close to the Kunstmeile and the buses to Dürnstein.'),
      routes=R(('vienna', 'krems', 'train', 70, {'fa': '빈 프란츠요제프역|Wien Franz-Josefs-Bahnhof'}),
               ('krems', 'durnstein', 'bus', 20, {'n': '715번 버스|bus 715'})),
      transit=walk('구시가와 쿤스트마일레는 걸어서 다닙니다. 뒤른슈타인은 715번 버스로 약 20분입니다.', 'Walk the old town and the Kunstmeile; Dürnstein is about 20 min by bus 715.'),
      daytrips=[('vienna', trip('krems', '기차로 약 1시간 10분. 바하우 입구의 구시가와 쿤스트마일레 미술관을 봅니다.|About 1 hr 10 by train: the Wachau gateway town and its Kunstmeile museums.')),
                ('durnstein', trip('krems', '715번 버스로 약 20분. 슈타이너 문과 쿤스트마일레 미술관을 봅니다.|About 20 min by bus 715: the Steiner Tor and the Kunstmeile museums.'))]),
    C(id='baden', after='krems', ko='바덴', en='Baden', native='Baden bei Wien', lat=48.0069, lng=16.2340,
      blurb=['빈 남쪽 약 25km의 온천 도시. 로마 시대부터 유황 온천으로 알려졌고 19세기엔 황실의 여름 휴양지였으며, 2021년 ‘유럽의 대온천 도시’로 세계유산이 되었습니다.',
             'A spa town about 25 km south of Vienna, known for its sulphur springs since Roman times and a summer retreat of the imperial court in the 19th century; a World Heritage Site among the Great Spa Towns of Europe since 2021.'],
      highlights=[
          H('베토벤하우스', 'Beethovenhaus', '베토벤이 1821~1823년 여름마다 머물며 교향곡 9번의 큰 부분을 쓴 집으로, 2014년 박물관이 되었습니다.', 'The house where Beethoven spent the summers of 1821–1823 and wrote much of his Ninth Symphony, a museum since 2014.', 'Beethovenhaus Baden',
            min=60, max=75, c='mon', s='https://www.beethovenhaus-baden.at/en/', n='화~일요일·공휴일 10~18시에 엽니다. 12월 24·31일은 14시까지입니다.|Open Tuesday to Sunday and on holidays 10:00–18:00; until 14:00 on 24 and 31 December.', k=K),
          H('온천 공원', 'Kurpark', '시내 북쪽 언덕 기슭의 온천 공원으로, 베토벤 기념비와 모차르트 기념 신전이 있고 공원 입구에 카지노가 있습니다.', 'The spa park on the hillside north of the centre, with a Beethoven monument and a Mozart temple, and the casino at its gates.', 'Kurpark Baden',
            min=45, max=60, b='no', n=FREE),
          H('뢰머테르메', 'Römertherme', '바덴의 유황 온천수를 쓰는 큰 실내 온천장입니다.', 'A large indoor spa fed by Baden’s sulphur springs.', 'Römertherme Baden',
            min=120, max=180, s='https://www.roemertherme.at/'),
          H('장미 정원', 'Rosarium', '도블호프 공원 안의 장미 정원으로, 600종이 넘는 장미가 6월에 가장 화려하게 핍니다.', 'The rose garden in the Doblhoffpark, with over 600 varieties at their best in June.', 'Rosarium Baden',
            min=30, max=60, b='no', n=FREE),
          H('하일리겐크로이츠 수도원', 'Heiligenkreuz Abbey', '빈 숲속의 시토회 수도원으로, 1133년 세워진 뒤 수도 생활이 한 번도 끊기지 않았습니다. 수도사들의 그레고리오 성가 음반으로도 알려졌습니다.', 'A Cistercian abbey in the Vienna Woods, inhabited without a break since its foundation in 1133 and known for its monks’ recordings of Gregorian chant.', 'Stift Heiligenkreuz', DAY,
            min=90, max=120, s='https://www.stift-heiligenkreuz.org/', n='수도원 안은 가이드 투어로 봅니다.|The abbey is visited on guided tours.'),
      ],
      hubs=hubs([VIE], ["['Baden', '바덴역']", "['Baden Josefsplatz', '바덴 요제프 광장', '빈행 바트너반 트램|Badner Bahn tram to Vienna']"]),
      itinerary={'days': [['', 1, 2, 4, 3]], 'trips': [['하일리겐크로이츠 수도원|Heiligenkreuz Abbey', 5]]},
      season='6월엔 장미 정원이 가장 화려하고, 온천장은 일 년 내내 엽니다. 베토벤하우스는 월요일에 쉽니다.|The rose garden peaks in June and the spa is open all year; the Beethovenhaus closes on Mondays.',
      stay=village('빈', 'Vienna', 'Wien Hauptbahnhof', '기차로 약 30분입니다.', 'About 30 min by train.', '바덴', 'Baden'),
      routes=R(('vienna', 'baden', 'train', 30, {'fa': '빈 중앙역|Wien Hbf', 'n': '바트너반 트램으로는 약 1시간|about 1 hr on the Badner Bahn tram'})),
      transit=walk('시내와 온천 공원은 걸어서 다닙니다. 빈과는 기차나 바트너반 트램으로 이어집니다.', 'Walk the centre and the spa park; trains and the Badner Bahn tram link it to Vienna.', ('walk', 'train', 'tram')),
      daytrips=[('vienna', trip('baden', '기차로 약 30분. 베토벤하우스와 온천 공원을 보고 온천을 즐깁니다(박물관 월요일 휴관).|About 30 min by train: the Beethovenhaus, the spa park and a soak (museum closed Mondays).'))]),
    # ——— Upper Austria ———
    C(id='steyr', after='linz', ko='슈타이어', en='Steyr', native='Steyr', lat=48.0400, lng=14.4190,
      blurb=['엔스강과 슈타이어강이 만나는 곳의 옛 철의 도시. 중세 철 무역으로 번성했고, 고딕·바로크 집들이 늘어선 중앙 광장이 오스트리아에서 손꼽히게 아름답습니다.',
             'An old iron town where the Enns and Steyr rivers meet, rich from the medieval iron trade, with a main square of Gothic and Baroque houses among the finest in Austria.'],
      highlights=[
          H('중앙 광장과 붐멀하우스', 'Stadtplatz & Bummerlhaus', '두 강 사이로 길게 뻗은 중앙 광장으로, 1497년의 후기 고딕 건물 붐멀하우스가 가장 유명합니다.', 'The long main square between the two rivers, best known for the Bummerlhaus, a late-Gothic house of 1497.', 'Bummerlhaus Steyr',
            min=30, max=45, b='no', n=FREE),
          H('람베르크 성', 'Lamberg Castle', '두 강이 만나는 바위 위의 성으로, 1727년 큰불 뒤 바로크로 다시 지었습니다. 성 정원에서 구시가가 내려다보입니다.', 'The castle on the rock where the two rivers meet, rebuilt in Baroque style after the great fire of 1727; its garden looks over the old town.', 'Schloss Lamberg Steyr',
            min=30, max=45, b='no', n=FREE),
          H('도시 성당', 'Parish Church', '빈 슈테판 대성당의 건축가 한스 푹스바움이 설계해 1443년 짓기 시작한 고딕 성당입니다.', 'A Gothic church begun in 1443 to plans by Hans Puchsbaum, master builder of St. Stephen’s in Vienna.', 'Stadtpfarrkirche Steyr',
            min=20, max=30, b='no', n=FREE),
          H('노동의 세계 박물관', 'Museum Arbeitswelt', '옛 공장 건물에 들어선 노동과 산업의 역사 박물관입니다.', 'A museum of work and industry in a former factory building.', 'Museum Arbeitswelt Steyr',
            min=90, max=120, c='mon,tue', s='https://www.museumarbeitswelt.at/', n='수~일요일에 엽니다(평일 9~17시, 주말·공휴일 10~17시).|Open Wednesday to Sunday (weekdays 9:00–17:00, weekends and holidays 10:00–17:00).', k=K),
          H('크리스트킨들 순례 성당', 'Christkindl Pilgrimage Church', '도시 서쪽 언덕의 바로크 순례 성당으로, 해마다 강림절이면 옆에 크리스마스 특별 우체국이 열려 성탄 소인을 찍어 줍니다.', 'A Baroque pilgrimage church on a hill west of town; every Advent a special Christmas post office opens beside it and stamps mail with a Christmas postmark.', 'Wallfahrtskirche Christkindl Steyr',
            min=30, max=45, b='no', n='크리스마스 우체국은 11월 말~1월 6일에만 엽니다.|The Christmas post office opens only from late November to 6 January.'),
      ],
      hubs=hubs([LNZ, VIE], ["['Steyr', '슈타이어역']"]),
      itinerary={'days': [['', 1, 3, 2, 4, 5]]},
      season='강림절(11월 말~1월 6일)엔 크리스트킨들 우체국과 성탄 장터가 열립니다. 박물관은 월·화요일에 쉽니다.|In Advent (late November to 6 January) the Christkindl post office and Christmas market open; the museum closes on Mondays and Tuesdays.',
      stay=centre('중앙 광장 주변', 'Around the Stadtplatz', 'Stadtplatz Steyr', '역에서 걸어서 약 15분이고 볼거리가 모두 가깝습니다.', 'About 15 min on foot from the station, with the sights close by.'),
      routes=R(('linz', 'steyr', 'train', 55, {'n': 'S1|S1'}),
               ('vienna', 'steyr', 'train', 120, {'n': '1회 환승|one change'})),
      transit=walk('구시가는 걸어서 다닙니다.', 'Walk the old town.'),
      daytrips=[('linz', trip('steyr', '기차로 약 55분. 철의 도시의 중앙 광장과 람베르크 성을 봅니다.|About 55 min by train: the iron town’s main square and Lamberg Castle.'))]),
    C(id='gmunden', after='steyr', ko='그문덴', en='Gmunden', native='Gmunden', lat=47.9180, lng=13.7990,
      blurb=['트라운 호수 북쪽 끝의 호반 도시. 초록 물결무늬 그문드너 도자기의 고향이며, 호수 위 섬에 선 오르트 성으로 유명합니다.',
             'A lakeside town at the north end of the Traunsee, home of Gmundner ceramics with their green wave pattern and famous for Schloss Ort on its island.'],
      highlights=[
          H('오르트 호수 성', 'Seeschloss Ort', '호수 위 작은 섬에 선 성으로, 나무다리로 육지와 이어집니다. 오스트리아 TV 드라마 ‘성 호텔 오르트’의 무대였습니다.', 'A castle on a small island in the lake, reached by a wooden bridge; the setting of the Austrian TV series Schlosshotel Orth.', 'Seeschloss Ort Gmunden',
            min=30, max=60),
          H('그문드너 도자기 공방', 'Gmundner Keramik', '1492년부터 이어진 도자기 공방으로, 초록 물결무늬 그릇이 유명합니다. 공방을 둘러보는 투어가 있습니다.', 'A ceramics workshop running since 1492, known for its green-flamed tableware, with tours of the manufactory.', 'Gmundner Keramik Manufaktur',
            min=60, max=90, s='https://www.gmundner.at/', n='월~토 10:30·13:00에 공방 투어(약 60분)가 있고, 매장은 일요일에 쉽니다(6~8월 제외).|Tours of the manufactory (about 60 min) run Monday to Saturday at 10:30 and 13:00; the shop closes on Sundays except June–August.', k=K),
          H('시청 도자기 종', 'Town Hall carillon', '시청 탑에 매단 도자기 종들이 하루 몇 차례 노래를 연주합니다.', 'Ceramic bells in the town-hall tower play tunes several times a day.', 'Rathaus Gmunden',
            min=15, max=20, b='no', n=FREE),
          H('그륀베르크 케이블카', 'Grünberg cable car', '호수 동쪽 그륀베르크(984m)로 오르는 케이블카로, 트라운 호수와 트라운슈타인산이 내려다보입니다.', 'A cable car up the Grünberg (984 m) on the east shore, looking over the Traunsee and the Traunstein.', 'Grünbergseilbahn Gmunden',
            min=90, max=150, n='운행 기간을 확인하세요.|Check the season dates.'),
          H('증기선 기젤라호', 'Paddle steamer Gisela', '1871년에 지은 외륜 증기선으로, 지금도 석탄을 때어 운항하는 가장 오래된 외륜선으로 꼽힙니다.', 'A paddle steamer built in 1871, counted the oldest coal-fired paddle steamer still in service.', 'Traunseeschifffahrt Gmunden',
            min=60, max=150, n='여름에만 운항합니다.|Sails in summer only.'),
      ],
      hubs=hubs([LNZ, SZG], ["['Gmunden', '그문덴역', '시내까지 트라운 호수 트램|Traunsee tram into town']"]),
      itinerary={'days': [['', 3, 2, 1, 5, 4]]},
      season='6~9월엔 증기선 기젤라호와 호수 수영이 좋습니다. 도자기 공방은 일 년 내내 엽니다.|June to September suits the paddle steamer Gisela and lake swims; the ceramics workshop is open all year.',
      stay=centre('호숫가 시내(시청 광장 주변)', 'Lakeside centre around the Rathausplatz', 'Rathausplatz Gmunden', '선착장과 오르트 성 산책로가 가깝습니다.', 'Close to the pier and the walk to Schloss Ort.'),
      routes=R(('linz', 'gmunden', 'mixed', 65, {'n': '1회 환승|one change'}),
               ('bad-ischl', 'gmunden', 'mixed', 70, {'n': '그문덴역에서 트라운 호수 트램|Traunsee tram from Gmunden station'})),
      transit=walk('시내와 호숫가는 걸어 다니고, 역과 시내는 트라운 호수 트램으로 이어집니다.', 'Walk the centre and the lakefront; the Traunsee tram links the station and the town.', ('walk', 'tram', 'train', 'ferry')),
      daytrips=[('linz', trip('gmunden', '기차와 버스로 약 1시간 5분. 호수 위의 오르트 성과 도자기 공방을 봅니다.|About 1 hr 5 by train and bus: Schloss Ort on the lake and the ceramics workshop.')),
                ('bad-ischl', trip('gmunden', '기차와 트램으로 약 1시간 10분. 호수 위의 오르트 성과 도자기 공방을 봅니다.|About 1 hr 10 by train and tram: Schloss Ort on the lake and the ceramics workshop.'))]),
    C(id='mondsee', after='st-wolfgang', ko='몬트제', en='Mondsee', native='Mondsee', lat=47.8567, lng=13.3500,
      blurb=['몬트 호수 북쪽 끝의 장터 마을. 영화 ‘사운드 오브 뮤직’에서 마리아와 폰 트라프 대령이 결혼한 성 미카엘 성당이 있습니다.',
             'A market town at the north end of the Mondsee, home of St. Michael’s, the church where Maria and Captain von Trapp marry in The Sound of Music.'],
      highlights=[
          H('성 미카엘 성당', 'Basilica of St. Michael', '748년 세운 몬트제 수도원의 성당으로, 15세기 고딕 건물을 바로크 제단으로 꾸몄습니다. 영화 ‘사운드 오브 뮤직’의 결혼식 장면을 여기서 찍었습니다.', 'The church of Mondsee Abbey, founded in 748: a 15th-century Gothic building with Baroque altars, where the wedding in The Sound of Music was filmed.', 'Basilika St. Michael Mondsee',
            min=20, max=30, b='no', n=FREE),
          H('몬트제 향토·호상 가옥 박물관', 'Museum Mondseeland & Pile Dwelling Museum', '옛 수도원 건물의 박물관으로, 2011년 ‘알프스 선사 시대 호상 가옥’으로 세계유산이 된 유적의 출토품을 보여 줍니다.', 'A museum in the former abbey buildings showing finds from the prehistoric pile dwellings, listed as World Heritage among the Alpine pile dwellings in 2011.', 'Museum Mondseeland Pfahlbaumuseum',
            min=45, max=60),
          H('몬트제 라우흐하우스 야외 박물관', 'Mondseer Rauchhaus open-air museum', '굴뚝 없이 연기가 지붕으로 빠지던 옛 농가(라우흐하우스)를 옮겨 놓은 야외 박물관입니다.', 'An open-air museum around a traditional chimneyless “smoke house” farmstead, whose smoke escaped through the roof.', 'Freilichtmuseum Mondseer Rauchhaus',
            min=45, max=60, n='5~9월엔 화~일요일, 10월엔 주말에만 엽니다.|Open Tuesday to Sunday from May to September, weekends only in October.'),
          H('몬트 호수 유람선', 'Mondsee boat trip', '마을 앞 선착장에서 호수 유람선이 출발합니다.', 'Lake cruises leave from the pier in front of the town.', 'Mondsee Schifffahrt Hemetsberger',
            min=60, max=90, n='봄~가을에 운항합니다.|Sails from spring to autumn.'),
      ],
      hubs=hubs([SZG], bus=["['Mondsee', '몬트제 버스 정류장', '잘츠부르크행 140번|bus 140 to Salzburg']"]),
      itinerary={'days': [['', 1, 2, 3, 4]]},
      season='여름엔 호수 수영과 유람선이 좋고, 야외 박물관은 5~10월에만 엽니다.|Summer is for swimming and boat trips; the open-air museum opens only from May to October.',
      stay=village('잘츠부르크', 'Salzburg', 'Salzburg Hauptbahnhof', '140번 버스로 약 1시간입니다.', 'About 1 hr by bus 140.', '몬트제', 'Mondsee'),
      routes=R(('salzburg', 'mondsee', 'bus', 60, {'fa': '잘츠부르크 중앙역|Salzburg Hbf', 'n': '140번 버스|bus 140'})),
      transit=walk('마을은 걸어서 다닙니다.', 'Walk the town.', ('walk', 'bus', 'ferry')),
      daytrips=[('salzburg', trip('mondsee', '140번 버스로 약 1시간. ‘사운드 오브 뮤직’ 결혼식 성당과 호숫가를 봅니다.|About 1 hr by bus 140: The Sound of Music wedding church and the lakeside.'))]),
    # ——— Salzburg ———
    C(id='st-gilgen', after='salzburg', ko='장크트길겐', en='St. Gilgen', native='St. Gilgen', lat=47.7667, lng=13.3667,
      blurb=['볼프강 호수 서쪽 끝의 마을. 모차르트의 어머니가 태어나고 누나 난네를이 결혼해 살았던 곳으로, 츠뵐퍼호른 케이블카에서 호수를 내려다봅니다.',
             'A village at the western end of the Wolfgangsee, birthplace of Mozart’s mother and later home of his married sister Nannerl, with the Zwölferhorn cable car above the lake.'],
      highlights=[
          H('모차르트하우스', 'Mozart House', '모차르트의 어머니 안나 마리아 페르틀이 1720년 태어난 집으로, 누나 난네를도 결혼한 뒤 이 집에 살았습니다.', 'The house where Mozart’s mother, Anna Maria Pertl, was born in 1720, later home to his sister Nannerl after her marriage.', 'Mozarthaus St. Gilgen',
            min=20, max=30, s='https://www.mozarthaus.info/', n='집 안은 계절·요일에 따라 열어 가기 전에 운영 시간을 확인하세요.|The house opens on set days by season; check the hours before you go.'),
          H('츠뵐퍼호른 케이블카', 'Zwölferhorn cable car', '마을에서 해발 1,522m 츠뵐퍼호른 정상 가까이까지 오르는 곤돌라로, 볼프강 호수와 주변 호수들이 내려다보입니다.', 'A gondola from the village to near the top of the Zwölferhorn (1,522 m), looking over the Wolfgangsee and the surrounding lakes.', 'Zwölferhorn Seilbahn',
            min=90, max=150, s='https://www.zwoelferhorn.at/', n='4~10월 9~17시, 11~3월 9~16시에 운행합니다. 2026년 11월 2~19일과 2027년 1월 7~29일엔 점검으로 쉽니다.|Runs 9:00–17:00 April–October and 9:00–16:00 November–March; closed for maintenance 2–19 November 2026 and 7–29 January 2027.', k=K),
          H('마을 성당', 'Parish Church of St. Giles', '마을 이름의 주인공 성 에기디우스(길겐)에게 바친 성당으로, 안을 바로크 양식으로 꾸몄습니다.', 'The village church, dedicated to St. Giles (Gilgen) who gave the village its name, with a Baroque interior.', 'Pfarrkirche St. Gilgen',
            min=15, max=20, b='no', n=FREE),
          H('볼프강 호수 유람선', 'Wolfgangsee boats', '마을 선착장에서 장크트볼프강·스트로블로 가는 유람선이 출발합니다.', 'Boats leave the village pier for St. Wolfgang and Strobl.', 'Schiffsanlegestelle St. Gilgen',
            min=60, max=120, n='봄~가을에 운항합니다. 운항 기간을 확인하세요.|Sails from spring to autumn; check the season dates.'),
      ],
      hubs=hubs([SZG], bus=["['St. Gilgen Busbahnhof', '장크트길겐 버스 터미널', '잘츠부르크·바트이슐행 150번|bus 150 to Salzburg and Bad Ischl']"],
                port=["['St. Gilgen', '장크트길겐 선착장', '볼프강 호수 유람선|Wolfgangsee boats']"]),
      itinerary={'days': [['', 1, 3, 4, 2]]},
      season='봄~가을엔 유람선이 다니고 여름엔 호수 수영을 합니다. 츠뵐퍼호른 케이블카는 11월과 1월에 점검으로 쉬는 기간이 있습니다.|Boats run from spring to autumn and summer is for lake swims; the Zwölferhorn cable car closes for maintenance for spells in November and January.',
      stay=centre('호숫가 마을 중심', 'Village centre by the lake', 'Mozartplatz St. Gilgen', '버스 터미널과 선착장이 모두 걸어서 닿습니다.', 'The bus station and the pier are both on foot.'),
      routes=R(('salzburg', 'st-gilgen', 'bus', 50, {'fa': '잘츠부르크 중앙역|Salzburg Hbf', 'n': '150번 버스|bus 150'}),
               ('st-gilgen', 'bad-ischl', 'bus', 45, {'n': '150번 버스|bus 150'})),
      transit=walk('마을은 걸어서 다니고, 잘츠부르크·바트이슐은 150번 버스, 장크트볼프강은 봄~가을 유람선으로 갑니다.', 'Walk the village; bus 150 runs to Salzburg and Bad Ischl, and spring-to-autumn boats to St. Wolfgang.', ('walk', 'bus', 'ferry')),
      daytrips=[('salzburg', trip('st-gilgen', '150번 버스로 약 50분. 모차르트하우스와 츠뵐퍼호른 케이블카, 볼프강 호수를 봅니다.|About 50 min by bus 150: the Mozart House, the Zwölferhorn cable car and the Wolfgangsee.'))]),
    C(id='krimml', after='zell-am-see', ko='크리믈', en='Krimml', native='Krimml', lat=47.2190, lng=12.1750,
      blurb=['호에타우에른 국립공원 서쪽 끝의 산골 마을. 세 단으로 380m를 떨어지는 오스트리아에서 가장 높은 폭포가 있습니다.',
             'A mountain village at the western edge of the Hohe Tauern National Park, beside Austria’s highest waterfalls, dropping 380 m in three tiers.'],
      highlights=[
          H('크리믈 폭포', 'Krimml Waterfalls', '세 단으로 380m를 떨어지는 오스트리아에서 가장 높은 폭포로, 물보라 속 산책로를 따라 오릅니다.', 'Austria’s highest waterfalls, dropping 380 m in three tiers, climbed by a path through the spray.', 'Krimmler Wasserfälle',
            min=150, max=240, s='https://www.wasserfaelle-krimml.at/', n='폭포 길은 4월 중순~10월 말에 엽니다.|The waterfall path is open from mid-April to late October.'),
          H('크리믈 물의 세계', 'Krimml Worlds of Water', '폭포 길 입구의 물 체험관으로, 2025년 새 단장해 25가지 전시와 체험을 갖췄습니다.', 'A hands-on water centre at the start of the waterfall path, renewed in 2025 with 25 exhibits and activities.', 'WasserWelten Krimml',
            min=60, max=90, n='5월 초~10월 말 매일 엽니다.|Open daily from early May to late October.'),
          H('게를로스 고산 도로', 'Gerlos Alpine Road', '크리믈에서 고개를 넘어 티롤 칠러탈로 이어지는 유료 산악 도로로, 폭포를 바라보는 전망대와 저수지가 있습니다.', 'A toll mountain road from Krimml over the pass into the Zillertal in Tyrol, with lookouts over the falls and a reservoir.', 'Gerlos Alpenstraße', DAY,
            min=60, max=120),
      ],
      hubs=hubs([SZG, INN], bus=["['Krimml Wasserfälle', '크리믈 폭포 정류장', '첼암제행 670번|bus 670 to Zell am See']"]),
      itinerary={'days': [['', 1, 2]], 'trips': [['게를로스 고산 도로|Gerlos Alpine Road', 3]]},
      season='폭포 길과 체험관은 봄~가을에 열고, 눈 녹는 6~7월에 물이 가장 많습니다.|The waterfall path and the water centre open from spring to autumn; the falls are fullest with snowmelt in June and July.',
      stay=village('첼암제', 'Zell am See', 'Zell am See Bahnhof', '670번 버스로 약 1시간 25분입니다.', 'About 1 hr 25 by bus 670.', '크리믈', 'Krimml'),
      routes=R(('zell-am-see', 'krimml', 'bus', 85, {'n': '670번 버스|bus 670'})),
      transit=walk('폭포 길은 걸어서 오르고, 첼암제와는 670번 버스로 이어집니다.', 'Walk up the waterfall path; bus 670 links the village to Zell am See.', ('walk', 'bus')),
      daytrips=[('zell-am-see', trip('krimml', '670번 버스로 약 1시간 25분. 세 단으로 떨어지는 폭포 길을 오릅니다(봄~가을).|About 1 hr 25 by bus 670: climb the three-tiered waterfalls (spring to autumn).'))]),
    # ——— Tyrol ———
    C(id='hall-in-tirol', after='innsbruck', ko='할인티롤', en='Hall in Tirol', native='Hall in Tirol', lat=47.2830, lng=11.5080,
      blurb=['인스브루크 동쪽 인강 가의 중세 도시. 소금 광산과 조폐소로 번성했고, 티롤에서 가장 큰 구시가가 남아 있습니다.',
             'A medieval town on the Inn east of Innsbruck that grew rich on salt and its mint, with the largest old town in Tyrol.'],
      highlights=[
          H('조폐 박물관(하제크 성)', 'Hall Mint Museum (Hasegg Castle)', '1477년 메란에서 옮겨 온 조폐소가 1567년부터 자리한 하제크 성의 박물관으로, 1486년 이곳에서 처음 찍은 큰 은화가 훗날 탈러, 나아가 달러의 원조가 되었습니다. 조폐 탑에 오르면 구시가가 내려다보입니다.', 'The museum in Hasegg Castle, home since 1567 of the mint moved here from Meran in 1477; the large silver coin first struck here in 1486 was the forerunner of the thaler — and so of the dollar. The mint tower looks over the old town.', 'Münze Hall Burg Hasegg',
            min=60, max=90, c='mon', s='https://www.muenze-hall.at/', n='10~17시에 엽니다(4~10월 화~일, 11~3월 화~토).|Open 10:00–17:00, Tuesday to Sunday April–October and Tuesday to Saturday November–March.', k=K),
          H('성 니콜라우스 성당', 'St. Nicholas’ Church', '구시가 위쪽 광장의 고딕 성당으로, 안쪽 발트아우프 예배당에 많은 성유물이 모셔져 있습니다.', 'The Gothic parish church on the upper square, whose Waldauf Chapel holds a large collection of relics.', 'Pfarrkirche St. Nikolaus Hall in Tirol',
            min=20, max=30, b='no', n=FREE),
          H('시청과 위쪽 광장', 'Town Hall & Upper Square', '1406년 도시에 넘겨진 옛 궁전이 시청이 된 위쪽 광장으로, 구시가 골목들이 여기서 갈라집니다.', 'The upper square with the town hall, a former royal residence handed to the town in 1406, where the lanes of the old town branch off.', 'Rathaus Hall in Tirol',
            min=20, max=30, b='no', n=FREE),
      ],
      hubs=hubs([INN], ["['Hall in Tirol', '할인티롤역']"]),
      itinerary={'days': [['', 3, 2, 1]]},
      season='구시가는 일 년 내내 걷기 좋고, 조폐 박물관은 겨울에 일요일도 쉽니다.|The old town is good to walk all year; in winter the mint museum also closes on Sundays.',
      stay=village('인스브루크', 'Innsbruck', 'Innsbruck Hauptbahnhof', '기차로 약 10분입니다.', 'About 10 min by train.', '할인티롤', 'Hall in Tirol'),
      routes=R(('innsbruck', 'hall-in-tirol', 'train', 10, None)),
      transit=walk('구시가는 걸어서 다니고, 역에서 위쪽 광장까지 걸어서 약 10분입니다.', 'Walk the old town; the upper square is about 10 min on foot from the station.'),
      daytrips=[('innsbruck', trip('hall-in-tirol', '기차로 약 10분. 조폐 박물관과 티롤에서 가장 큰 구시가를 걷습니다(박물관 월요일 휴관).|About 10 min by train: the mint museum and the largest old town in Tyrol (museum closed Mondays).'))]),
    C(id='rattenberg', after='alpbach', ko='라텐베르크', en='Rattenberg', native='Rattenberg', lat=47.4392, lng=11.8933,
      blurb=['인강 가의 작은 중세 도시. 면적 약 0.1㎢로 오스트리아에서 가장 작은 지자체이며, 유리 공방과 가게가 늘어선 구시가로 알려져 있습니다.',
             'A tiny medieval town on the Inn, at about 0.1 km² the smallest municipality in Austria, known for the glass workshops and shops of its old town.'],
      highlights=[
          H('구시가와 유리 공방', 'Old town & glass workshops', '인강과 성 언덕 사이에 끼인 좁은 구시가로, 15~16세기 집들이 남아 있고 유리 공방에서 유리 불기를 볼 수 있습니다.', 'A narrow old town squeezed between the Inn and the castle hill, with 15th–16th-century houses and glass workshops where you can watch glassblowing.', 'Rattenberg Tirol',
            min=60, max=90, b='no', n=FREE),
          H('아우구스티노회 박물관', 'Augustinian Museum', '옛 아우구스티노회 수도원에 자리한 종교 미술관으로, 고딕 회랑과 티롤의 성화·성물을 보여 줍니다.', 'A museum of religious art in the former Augustinian monastery, with a Gothic cloister and sacred art from Tyrol.', 'Augustinermuseum Rattenberg',
            min=45, max=60, s='https://www.augustinermuseum.at/', n='5월 초~10월 하순 매일 10~17시에 열고 겨울엔 닫습니다.|Open daily 10:00–17:00 from early May to late October; closed in winter.', k=K),
          H('성 피르길 성당', 'St. Virgil’s Church', '15세기 고딕 성당을 18세기에 바로크로 꾸민 도시 성당입니다.', 'The town church, a 15th-century Gothic building redecorated in Baroque style in the 18th century.', 'Stadtpfarrkirche St. Virgil Rattenberg',
            min=15, max=20, b='no', n=FREE),
          H('성터', 'Castle ruins', '도시 위 언덕의 성터로, 여름엔 야외 공연장이 되고 지붕들 너머로 인강 계곡이 보입니다.', 'The castle ruins on the hill above town, an open-air stage in summer, with views over the roofs to the Inn valley.', 'Burgruine Rattenberg',
            min=30, max=45, b='no', n=FREE),
      ],
      hubs=hubs([INN, MUC], ["['Rattenberg-Kramsach', '라텐베르크-크람자흐역']"]),
      itinerary={'days': [['', 1, 3, 2, 4]]},
      season='아우구스티노회 박물관은 5~10월에만 열고, 강림절엔 촛불을 밝힌 라텐베르크 성탄 장터가 열립니다.|The Augustinian Museum opens only from May to October; in Advent the candlelit Rattenberg Advent market fills the town.',
      stay=village('인스브루크', 'Innsbruck', 'Innsbruck Hauptbahnhof', '기차로 약 45분입니다.', 'About 45 min by train.', '라텐베르크', 'Rattenberg'),
      routes=R(('innsbruck', 'rattenberg', 'train', 45, None)),
      transit=walk('구시가는 걸어서 10분이면 끝에서 끝까지 닿습니다.', 'The old town is about 10 min on foot from end to end.', ('walk', 'train')),
      daytrips=[('innsbruck', trip('rattenberg', '기차로 약 45분. 오스트리아에서 가장 작은 도시의 유리 공방과 구시가를 봅니다.|About 45 min by train: the glass workshops and old town of Austria’s smallest town.'))]),
    C(id='kufstein', after='rattenberg', ko='쿠프슈타인', en='Kufstein', native='Kufstein', lat=47.5833, lng=12.1690,
      blurb=['독일 국경 가까운 인강 가의 도시. 바위 위 요새와 정오마다 울리는 영웅 오르간으로 알려져 있고, 뮌헨과 인스브루크 사이 기차가 섭니다.',
             'A town on the Inn near the German border, known for its fortress on a rock and the Heroes’ Organ that plays every noon, on the railway between Munich and Innsbruck.'],
      highlights=[
          H('쿠프슈타인 요새', 'Kufstein Fortress', '도시 위 바위에 선 요새로, 1205년 처음 기록에 나오고 16세기 막시밀리안 1세 때 지금 모습으로 다시 쌓았습니다. 궤도차(파노라마반)로 오르며, 안의 영웅 오르간이 매일 정오에 연주됩니다.', 'The fortress on the rock above town, first recorded in 1205 and rebuilt in its present form under Maximilian I in the 16th century; a funicular lift goes up, and the Heroes’ Organ inside plays every day at noon.', 'Festung Kufstein',
            min=90, max=150, s='https://www.festung.kufstein.at/', n='영웅 오르간은 매일 12시에 연주합니다(7~8월엔 18시에도).|The Heroes’ Organ plays daily at noon (also at 18:00 in July and August).', k=K),
          H('뢰머호프 골목', 'Römerhofgasse', '중세 집들이 늘어선 좁은 골목으로, 오래된 여관 아우라허 뢰흘과 와인 바가 모여 있습니다.', 'A narrow lane of medieval houses with the old Auracher Löchl inn and wine bars.', 'Auracher Löchl Kufstein',
            min=20, max=30, b='no', n=FREE),
          H('카이저탈', 'Kaisertal', '도시 동쪽의 차 없는 산골 계곡으로, 2008년에야 터널로 도로가 이어진 오스트리아의 마지막 계곡입니다. 산장들까지 걸어서 오릅니다.', 'A car-free mountain valley east of town, the last in Austria to get a road link (by tunnel, in 2008); walk up to its mountain inns.', 'Kaisertal', DAY,
            min=180, max=300),
          H('헥트 호수', 'Hechtsee', '도시 북쪽 숲속의 호수로, 여름엔 수영장이 됩니다.', 'A lake in the woods north of town, a lido in summer.', 'Hechtsee Kufstein',
            min=60, max=120),
      ],
      hubs=hubs([INN, MUC, SZG], ["['Kufstein', '쿠프슈타인역']"]),
      itinerary={'days': [['', 1, 2, 4]], 'trips': [['카이저탈|Kaisertal', 3]]},
      season='7~8월엔 요새 오르간이 저녁에도 울리고, 카이저탈 산행은 5~10월이 좋습니다.|In July and August the fortress organ also plays in the evening; the Kaisertal is best hiked from May to October.',
      stay=centre('구시가와 역 주변', 'Old town and station area', 'Unterer Stadtplatz Kufstein', '역과 요새가 모두 걸어서 닿습니다.', 'The station and the fortress are both on foot.'),
      routes=R(('innsbruck', 'kufstein', 'train', 55, None),
               ('salzburg', 'kufstein', 'train', 80, None),
               ('kitzbuhel', 'kufstein', 'train', 60, {'n': '1회 환승|one change'})),
      transit=walk('구시가와 요새는 걸어서 다닙니다.', 'Walk the old town and the fortress.'),
      daytrips=[('innsbruck', trip('kufstein', '기차로 약 55분. 요새에 올라 정오의 영웅 오르간 연주를 듣습니다.|About 55 min by train: climb the fortress and hear the Heroes’ Organ at noon.'))]),
]

# base-city sights that become these cities (photo goes to the new city's sheet as candidate ①)
MOVED = {'durnstein-h5': 'krems-h1', 'eisenstadt-h4': 'rust-h1', 'salzburg-h14': 'st-gilgen-h1', 'alpbach-h4': 'rattenberg-h1',
         'zell-am-see-h5': 'krimml-h1'}
# place ids already checked on Google Maps for the moved sights
PID = {'krems-h1': ('Steinertor Krems', 'ChIJMTCcYUSEckcRKlWermlRZYs'), 'st-gilgen-h1': ('Mozarthaus St. Gilgen', 'ChIJg2kIoNq6dkcRazDbasyfCqg'),
       'krimml-h1': ('Krimmler Wasserfälle', 'ChIJJ-4zEz25d0cRnQp8bbWQIJ8')}

GROUPS = """    cityIds: ['vienna', 'eisenstadt', 'rust', 'klagenfurt', 'krems', 'durnstein', 'melk', 'baden', 'linz', 'steyr', 'gmunden', 'hallstatt', 'bad-ischl', 'st-wolfgang', 'mondsee', 'salzburg', 'st-gilgen', 'werfen', 'zell-am-see', 'krimml', 'graz', 'innsbruck', 'hall-in-tirol', 'alpbach', 'rattenberg', 'kufstein', 'kitzbuhel', 'bregenz'],
    cityGroups: [
      { title: { ko: '빈', en: 'Vienna' }, cityIds: ['vienna'] },
      { title: { ko: '부르겐란트', en: 'Burgenland' }, cityIds: ['eisenstadt', 'rust'] },
      { title: { ko: '케른텐', en: 'Carinthia' }, cityIds: ['klagenfurt'] },
      { title: { ko: '니더외스터라이히', en: 'Lower Austria' }, cityIds: ['krems', 'durnstein', 'melk', 'baden'] },
      { title: { ko: '오버외스터라이히', en: 'Upper Austria' }, cityIds: ['linz', 'steyr', 'gmunden', 'hallstatt', 'bad-ischl', 'st-wolfgang', 'mondsee'] },
      { title: { ko: '잘츠부르크', en: 'Salzburg' }, cityIds: ['salzburg', 'st-gilgen', 'werfen', 'zell-am-see', 'krimml'] },
      { title: { ko: '슈타이어마르크', en: 'Styria' }, cityIds: ['graz'] },
      { title: { ko: '티롤', en: 'Tyrol' }, cityIds: ['innsbruck', 'hall-in-tirol', 'alpbach', 'rattenberg', 'kufstein', 'kitzbuhel'] },
      { title: { ko: '포어아를베르크', en: 'Vorarlberg' }, cityIds: ['bregenz'] },
    ],
"""

# new sights in existing cities
ADD = {
    'vienna': [
        (19, S('스페인 승마학교', 'Spanish Riding School', '16세기부터 이어진 세계에서 가장 오래된 승마 학교로, 호프부르크의 바로크 겨울 승마장(1729~1735년)에서 흰 리피차너 말의 고전 마장마술을 선보입니다.', 'The world’s oldest riding school, dating back to the 16th century, where white Lipizzaner horses perform classical dressage in the Baroque Winter Riding School (1729–1735) of the Hofburg.', 'Spanische Hofreitschule Wien', 60, 90,
               b='rec', s='https://www.srs.at/en/', n='공연과 아침 훈련은 정해진 날에만 있어 미리 예매합니다. 아침 훈련은 약 1시간입니다.|Performances and morning exercise run only on set dates; book ahead. Morning exercise lasts about an hour.', k=K)),
        (20, S('하우스 데어 무지크', 'Haus der Musik', '빈 필하모닉 창립자 오토 니콜라이가 살던 궁전에 2000년 문을 연 소리·음악 체험 박물관으로, 가상으로 빈 필을 지휘해 볼 수 있습니다.', 'A hands-on museum of sound and music, opened in 2000 in the palace where Otto Nicolai, founder of the Vienna Philharmonic, lived; you can conduct a virtual Vienna Philharmonic.', 'Haus der Musik Wien', 90, 120,
               s='https://www.hausdermusik.com/')),
        (21, S('칼렌베르크', 'Kahlenberg', '빈 숲 북쪽 끝 해발 484m의 언덕으로, 도나우강과 빈 시내가 한눈에 보입니다. 1683년 오스만 군대를 물리친 빈 전투에서 구원군이 이곳에서 내려왔습니다.', 'A 484 m hill at the northern end of the Vienna Woods with a view over the Danube and the whole city; in 1683 the relief army came down from here to defeat the Ottoman siege.', 'Kahlenberg Wien', 60, 90,
               b='no', n='38A번 버스로 오릅니다. 전망은 무료입니다.|Bus 38A goes up; the view is free.')),
        (22, S('그린칭', 'Grinzing', '빈 북쪽 포도밭 아래의 옛 마을로, 그해 담근 와인을 내는 호이리거(와인 주점)가 모여 있습니다.', 'An old village below the vineyards in the north of Vienna, full of Heurigen — taverns serving the year’s own wine.', 'Grinzing Wien', 90, 150,
               b='no')),
    ],
    'salzburg': [
        (15, S('묀히스베르크와 현대 미술관', 'Mönchsberg & Museum der Moderne', '구시가 서쪽 절벽 위 묀히스베르크에 2004년 문을 연 현대 미술관으로, 엘리베이터로 60m를 올라가며 테라스에서 구시가와 성이 내려다보입니다.', 'A modern-art museum opened in 2004 on the Mönchsberg cliff west of the old town, reached by a 60 m lift; its terrace looks over the old town and the fortress.', 'Museum der Moderne Mönchsberg', 60, 120,
               c='mon', s='https://www.museumdermoderne.at/en/', n='화~일요일 10~18시(목요일은 20시까지)에 엽니다.|Open Tuesday to Sunday 10:00–18:00, Thursdays until 20:00.', k=K)),
    ],
    'innsbruck': [
        (10, S('인스브루크 왕궁', 'Imperial Palace (Hofburg)', '합스부르크 가문의 티롤 궁전으로, 마리아 테레지아 때 로코코 양식으로 다시 꾸몄습니다. 황실 가족의 초상화로 둘러싼 ‘거인의 방’이 유명합니다.', 'The Habsburgs’ palace in Tyrol, remodelled in Rococo style under Maria Theresa; best known for its Giants’ Hall lined with portraits of the imperial family.', 'Hofburg Innsbruck', 60, 90,
               c='daily', s='https://www.burghauptmannschaft.at/en/Businesses/Imperial-Palace-Innsbruck.html', n='매일 9~17시에 엽니다.|Open daily 9:00–17:00.', k=K,
               x=[('2027년 1월 11일~2월 7일엔 보수로 닫습니다.|Closed for maintenance 11 January – 7 February 2027.', '2027-02-07')])),
    ],
    'graz': [
        (8, S('주립 무기고', 'Styrian Armoury', '1642~1644년에 지은 슈타이어마르크주 무기고로, 오스만 군대에 맞서던 시절의 갑옷과 무기 약 3만 2천 점이 그대로 남은 세계 최대의 역사 무기고입니다.', 'The Styrian state armoury, built in 1642–1644; with some 32,000 suits of armour and weapons from the wars against the Ottomans, it is the largest historic armoury in the world.', 'Landeszeughaus Graz', 60, 90,
               c='mon', s='https://www.museum-joanneum.at/en/styrian-armoury', n='4~10월엔 화~일요일 10~18시에 열고, 11~3월엔 가이드 투어로만 들어갑니다.|Open Tuesday to Sunday 10:00–18:00 April–October; November to March by guided tour only.', k=K)),
        (9, S('페르디난트 2세 영묘', 'Mausoleum of Ferdinand II', '대성당 옆에 선 황제 페르디난트 2세의 영묘로, 1614년 짓기 시작했고 내부는 젊은 피셔 폰 에를라흐가 꾸몄습니다.', 'The mausoleum of Emperor Ferdinand II beside the cathedral, begun in 1614, its interior decorated by the young Fischer von Erlach.', 'Mausoleum Graz', 20, 30)),
    ],
}

IG, RING, SOUTH, BEYOND = ('구시가', 'Inner City'), ('링슈트라세', 'The Ringstrasse'), ('링 남쪽', 'South of the Ring'), ('도심 밖', 'Beyond the centre')
OT, NT, HB = ('구시가', 'Old Town'), ('신시가(오른쪽 강변)', 'New Town (right bank)'), ('헬브룬', 'Hellbrunn')
ORDER = {
    'vienna': [(n, IG) for n in (2, 5, 19, 17, 10, 20, 7)] + [(n, RING) for n in (4, 9, 11, 16, 15)] + [(n, SOUTH) for n in (12, 13, 3)]
              + [(n, BEYOND) for n in (1, 14, 6, 18, 21, 22)] + [(8, DAY)],
    'salzburg': [(n, OT) for n in (1, 3, 9, 4, 15, 6, 7, 12, 5)] + [(n, NT) for n in (2, 11)] + [(10, HB)] + [(n, DAY) for n in (8, 13)],
    'innsbruck': [(n, None) for n in (1, 10, 2, 3, 4, 5, 6, 8, 9)] + [(7, DAY)],
    'graz': [(n, None) for n in (3, 9, 8, 1, 7, 6, 5)],
}

ITIN = [
    ("      ['구시가와 왕궁|Old town & the Hofburg', 2, 5, 17, 10, 7],\n", "      ['구시가와 왕궁|Old town & the Hofburg', 2, 5, 19, 17, 10, 20, 7],\n"),
    ("    trips: [['멜크와 바하우|Melk & the Wachau', 8]],\n", "    trips: [['멜크와 바하우|Melk & the Wachau', 8], ['칼렌베르크와 그린칭|Kahlenberg & Grinzing', 21, 22]],\n"),
    ("      ['구시가와 성|Old town & fortress', 3, 9, 4, 6, 7, 12, 5, 1],\n", "      ['구시가와 성|Old town & fortress', 3, 9, 4, 15, 6, 7, 12, 5, 1],\n"),
    ("  innsbruck: { days: [['', 4, 1, 3, 8, 6, 9, 2]],", "  innsbruck: { days: [['', 4, 1, 10, 3, 8, 6, 9, 2]],"),
    ("  graz: [3, 1, 2, 7, 6, 4, 5],\n", "  graz: { days: [['', 3, 9, 8, 1, 7, 6, 5]] },\n"),
    ("  durnstein: { days: [['', 1, 3, 2, 4]], trips: [['크렘스|Krems', 5]] },\n", "  durnstein: { days: [['', 1, 3, 2, 4]] },\n"),
    ("    trips: [['크리믈 폭포|Krimml Waterfalls', 5], ['그로스글로크너 산악 도로|Grossglockner Road', 6]],\n", "    trips: [['그로스글로크너 산악 도로|Grossglockner Road', 6]],\n"),
    ('  eisenstadt: {"days": [["", 1, 2, 3]], "trips": [["루스트|Rust", 4], ["노이지들러 호수|Lake Neusiedl", 5]]},\n',
     "  eisenstadt: { days: [['', 1, 2, 3]], trips: [['노이지들러 호수|Lake Neusiedl', 5]] },\n"),
    ('  alpbach: {"days": [["", 1, 2]], "trips": [["비더스베르거호른|Wiedersberger Horn", 3], ["라텐베르크·크람자흐|Rattenberg & Kramsach", 4, 5]]},\n',
     "  alpbach: { days: [['', 1, 2]], trips: [['비더스베르거호른|Wiedersberger Horn', 3], ['크람자흐 농가 박물관|Kramsach farm museum', 5]] },\n"),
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
    assert n == 1, hid
    wr(VF, s)


def fix_groups():
    s = rd('countries.ts')
    i = s.index("    id: 'at',")
    a = s.index('    cityIds: [', i)
    b = s.index('    ],\n', s.index('    cityGroups: [\n', a)) + len('    ],\n')
    assert "'bregenz'" in s[a:b] and "id: 'cz'" not in s[a:b]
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


def fix_maps():
    s = rd('cities.ts')
    import urllib.parse
    for hid, (q, pid) in PID.items():
        url = 'https://www.google.com/maps/search/?api=1&query=' + urllib.parse.quote(q) + '&query_place_id=' + pid
        s, n = re.subn(r'(id: "%s",\n(?:(?!\n      \},).)*?mapsUrl: ")([^"]*)"' % hid, lambda m: m[1] + url + '"', s, count=1, flags=re.S)
        assert n == 1, hid
    wr('cities.ts', s)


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
    geo_moves()
    for old in MOVED:
        remove_sight(old)
    T.CITIES = CITIES
    T.main()
    fix_groups()
    c = rd('cities.ts')
    for cid, items in ADD.items():
        c = add_sights(c, cid, items, VF)
    for cid, order in ORDER.items():
        c = reorder(c, cid, order)
    wr('cities.ts', c)
    fix_itineraries()
    fix_maps()
    for base, entry in own:
        add_trip(f"'{base}'" if '-' in base else base, entry)
    print(len(CITIES), 'cities')
