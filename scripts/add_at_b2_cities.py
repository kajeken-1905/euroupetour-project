#!/usr/bin/env python3
"""Austria batch 2 (2026-12-07, user decision): 14 new cities in the Alps and the regions — Semmering, Bad Gastein,
Mariazell, Admont, Riegersburg, Bad Aussee, Schladming, Villach, Velden, Heiligenblut, Seefeld, Mayrhofen, Lienz,
Feldkirch. City groups keep the nine federal states, the main town first inside each.

Sources: English and German Wikipedia for facts; seasons read 2026-12-07 from stiftadmont.at (museum season 19 March –
20 December 2026), dieriegersburg.at (2026 season 28 March – 1 November, opening 20 March 2027), salzwelten.at and
steiermark.com (Altaussee winter dates), museum-schlossbruck.at (2026 season 30 May – 11 October), schattenburg.at,
grossglockner.at / austria.info (road open roughly early May to early November); train and bus times from Transitous
(api.transitous.org, official GTFS) for Tuesday 15 December 2026. Run once, after add_at_b1_cities.py."""
import re

import add_daytrip_places3 as T
from add_daytrip_places import rd, wr, js
from add_daytrip_places3 import trip, village
from add_fr_b1_cities import H, add_trip
from add_de_b1_cities import centre
from add_at_b1_cities import C, R, hubs, walk, VIE, SZG, INN, MUC, K, FREE, DAY

GRZ = "['Graz (GRZ)', '그라츠 공항 (GRZ)', '그라츠|Graz']"
KLU = "['Klagenfurt (KLU)', '클라겐푸르트 공항 (KLU)', '클라겐푸르트|Klagenfurt']"
ZRH = "['Zürich (ZRH)', '취리히 공항 (ZRH)', '스위스 취리히|Zürich, Switzerland']"
FDH = "['Friedrichshafen (FDH)', '프리드리히스하펜 공항 (FDH)', '프리드리히스하펜|Friedrichshafen']"
SEASON = '운영 기간을 확인하세요.|Check the season dates.'

CITIES = [
    # ——— Carinthia ———
    C(id='villach', after='klagenfurt', ko='필라흐', en='Villach', native='Villach', lat=46.6140, lng=13.8460,
      blurb=['드라우강 가의 케른텐 제2의 도시. 이탈리아·슬로베니아 국경과 가까운 교통의 요지이며, 도시 남쪽에 온천 지구 바름바트가 있습니다.',
             'Carinthia’s second city on the Drava, a crossroads near the Italian and Slovenian borders, with the Warmbad spa quarter on its southern edge.'],
      highlights=[
          H('중앙 광장과 성 야코프 성당', 'Hauptplatz & St. James’ Church', '드라우강 다리에서 이어지는 긴 중앙 광장으로, 끝에 선 성 야코프 성당의 탑(94m)이 케른텐에서 가장 높은 교회 탑입니다.', 'The long main square running up from the Drava bridge, ending at St. James’ Church, whose 94 m tower is the tallest church tower in Carinthia.', 'Stadtpfarrkirche St. Jakob Villach',
            min=30, max=45, b='no', n=FREE),
          H('케른텐 온천', 'Kärnten Therme', '로마 시대부터 알려진 바름바트 온천의 물을 쓰는 큰 온천장입니다.', 'A large spa fed by the Warmbad springs, known since Roman times.', 'Kärnten Therme Warmbad Villach',
            min=120, max=180, s='https://www.kaerntentherme.com/'),
          H('란츠크론 성터', 'Landskron Castle ruins', '도시 북동쪽 언덕 위의 성터로, 맹금류 비행 쇼와 원숭이 공원(아펜베르크)이 있고 오시아허 호수가 내려다보입니다.', 'Castle ruins on a hill north-east of town, with a birds-of-prey show and a monkey park (Affenberg), looking over the Ossiacher See.', 'Burgruine Landskron',
            min=90, max=120, n='맹금류 쇼와 원숭이 공원은 봄~가을에만 엽니다.|The bird show and the monkey park open only from spring to autumn.'),
          H('도브라치 산', 'Dobratsch', '필라흐 서쪽 해발 2,166m의 산으로, 필라흐 알프스 도로를 타고 오르면 율리안 알프스와 카라반켄 산맥이 보입니다.', 'A 2,166 m mountain west of Villach; the Villacher Alpenstrasse climbs towards it, with views of the Julian Alps and the Karawanks.', 'Villacher Alpenstraße', DAY,
            min=180, max=300, n='유료 산악 도로입니다. 겨울엔 일부 구간만 다닙니다.|A toll mountain road; only part of it is open in winter.'),
      ],
      hubs=hubs([KLU, "['Ljubljana (LJU)', '류블랴나 공항 (LJU)', '슬로베니아 류블랴나|Ljubljana, Slovenia']"], ["['Villach Hbf', '필라흐 중앙역']"]),
      itinerary={'days': [['', 1, 3, 2]], 'trips': [['도브라치 산|Dobratsch', 4]]},
      season='여름엔 호수와 산이 좋고, 겨울엔 도브라치·게를리츠엔 스키장이 열립니다. 온천은 일 년 내내 엽니다.|Summer is for the lakes and mountains, winter for skiing nearby; the spa is open all year.',
      stay=centre('중앙 광장 주변', 'Around the Hauptplatz', 'Hauptplatz Villach', '중앙역에서 걸어서 약 10분입니다.', 'About 10 min on foot from the main station.'),
      routes=R(('klagenfurt', 'villach', 'train', 30, None),
               ('salzburg', 'villach', 'train', 145, None)),
      transit=walk('시내는 걸어서 다니고, 온천과 성터는 버스로 갑니다.', 'Walk the centre; buses go to the spa and the castle.'),
      daytrips=[('klagenfurt', trip('villach', '기차로 약 30분. 중앙 광장과 란츠크론 성터, 온천을 봅니다.|About 30 min by train: the main square, Landskron Castle and the spa.'))]),
    C(id='velden', after='villach', ko='벨덴', en='Velden', native='Velden am Wörther See', lat=46.6130, lng=14.0420,
      blurb=['뵈르터 호수 서쪽 끝의 호반 휴양지. 19세기 말부터 이어진 여름 휴양지로, 호숫가의 벨덴 성과 카지노가 상징입니다.',
             'A lakeside resort at the western end of the Wörthersee, a summer retreat since the late 19th century, its emblems the lakeside castle and the casino.'],
      highlights=[
          H('벨덴 성', 'Schloss Velden', '1603년 지은 호숫가의 성으로, 1990년대 TV 드라마 ‘호숫가의 성’의 무대였고 지금은 호텔입니다.', 'A lakeside castle built in 1603, the setting of the 1990s TV series Ein Schloss am Wörthersee and now a hotel.', 'Schloss Velden',
            min=20, max=30, b='no', n='호텔이라 외관과 호숫가 산책로에서 봅니다.|A hotel: seen from outside and from the lakeside promenade.'),
          H('호숫가 산책로와 카지노', 'Lake promenade & casino', '호숫가를 따라 이어지는 산책로로, 카지노와 선착장이 있습니다.', 'The promenade along the lakeshore, with the casino and the boat pier.', 'Casino Velden',
            min=45, max=60, b='no', n=FREE),
          H('뵈르터 호수 유람선', 'Wörthersee boats', '벨덴에서 마리아 뵈르트를 거쳐 클라겐푸르트까지 호수를 가로지르는 유람선이 다닙니다.', 'Boats cross the lake from Velden via Maria Wörth to Klagenfurt.', 'Schiffsanlegestelle Velden',
            min=60, max=150, n='봄~가을에 운항합니다.|Sails from spring to autumn.'),
          H('마리아 뵈르트', 'Maria Wörth', '호수로 튀어나온 작은 반도 위의 순례 성당 마을로, 뵈르터 호수에서 가장 많이 사진에 찍히는 풍경입니다.', 'A pilgrimage-church village on a small peninsula jutting into the lake, the most photographed view on the Wörthersee.', 'Pfarrkirche Maria Wörth', DAY,
            min=60, max=90, b='no', n=FREE),
      ],
      hubs=hubs([KLU], ["['Velden am Wörthersee', '벨덴암뵈르터제역']"], port=["['Velden', '벨덴 선착장', '뵈르터 호수 유람선|Wörthersee boats']"]),
      itinerary={'days': [['', 1, 2, 3]], 'trips': [['마리아 뵈르트|Maria Wörth', 4]]},
      season='6~9월이 호수 수영과 유람선 철이고, 겨울엔 호텔과 식당이 많이 쉽니다.|June to September is the season for swimming and boats; many hotels and restaurants close in winter.',
      stay=centre('호숫가 중심', 'Lakeside centre', 'Kärntner Straße Velden', '선착장과 산책로가 가깝습니다.', 'Close to the pier and the promenade.'),
      routes=R(('klagenfurt', 'velden', 'train', 20, None),
               ('villach', 'velden', 'train', 15, None)),
      transit=walk('호숫가는 걸어서 다니고, 다른 호숫가 마을은 유람선이나 버스로 갑니다.', 'Walk the lakefront; boats and buses go to the other lakeside villages.', ('walk', 'bus', 'train', 'ferry')),
      daytrips=[('klagenfurt', trip('velden', '기차로 약 20분(봄~가을엔 유람선). 호숫가의 벨덴 성과 산책로를 봅니다.|About 20 min by train (or the boat in season): the lakeside castle and promenade.'))]),
    C(id='heiligenblut', after='velden', ko='하일리겐블루트', en='Heiligenblut', native='Heiligenblut am Großglockner', lat=47.0400, lng=12.8430,
      blurb=['오스트리아 최고봉 그로스글로크너(3,798m) 아래의 산골 마을. 첨탑 뒤로 그로스글로크너가 보이는 순례 성당과 그로스글로크너 산악 도로의 남쪽 입구로 알려져 있습니다.',
             'A mountain village below the Grossglockner (3,798 m), Austria’s highest peak, known for its pilgrimage church with the peak behind the spire and as the southern gateway to the Grossglockner High Alpine Road.'],
      highlights=[
          H('성 핀첸츠 순례 성당', 'Pilgrimage Church of St. Vincent', '1490년에 봉헌된 고딕 성당으로, 뾰족한 첨탑 뒤로 그로스글로크너가 솟은 모습이 오스트리아를 대표하는 풍경입니다.', 'A Gothic church consecrated in 1490; its slender spire with the Grossglockner rising behind is one of Austria’s classic views.', 'Wallfahrtskirche Heiligenblut',
            min=20, max=30, b='no', n=FREE),
          H('카이저 프란츠 요제프스 회에와 파스테르체 빙하', 'Kaiser-Franz-Josefs-Höhe & Pasterze', '그로스글로크너 산악 도로 끝의 전망대(2,369m)로, 오스트리아에서 가장 긴 파스테르체 빙하와 그로스글로크너를 마주 봅니다.', 'The viewpoint at 2,369 m at the end of the Grossglockner High Alpine Road, facing the Grossglockner and the Pasterze, Austria’s longest glacier.', 'Kaiser-Franz-Josefs-Höhe',
            min=120, max=240, s='https://www.grossglockner.at/', n='유료 산악 도로로, 보통 5월 초~11월 초에만 열립니다(날씨에 따라 바뀜). 여름엔 하일리겐블루트에서 버스가 다닙니다.|A toll road, usually open only from early May to early November depending on the weather; in summer buses run up from Heiligenblut.', k=K),
      ],
      hubs=hubs([KLU, SZG], bus=["['Heiligenblut', '하일리겐블루트 버스 정류장', '리엔츠행 버스|buses to Lienz']"]),
      itinerary={'days': [['', 1, 2]]},
      season='그로스글로크너 산악 도로는 보통 5월 초~11월 초에만 열리고, 겨울엔 작은 스키장 마을이 됩니다.|The Grossglockner road is usually open only from early May to early November; in winter it is a small ski village.',
      stay=village('리엔츠', 'Lienz', 'Lienz Bahnhof', '버스로 1시간~1시간 30분입니다.', 'About 1–1½ hr by bus.', '하일리겐블루트', 'Heiligenblut'),
      routes=R(('lienz', 'heiligenblut', 'bus', 65, {'n': '버스 1회 환승|one bus change'})),
      transit=walk('마을은 걸어서 다니고, 여름엔 산악 도로 위까지 버스가 다닙니다.', 'Walk the village; in summer buses run up the mountain road.', ('walk', 'bus')),
      daytrips=[('lienz', trip('heiligenblut', '버스로 1시간~1시간 30분. 그로스글로크너 아래의 순례 성당을 보고, 여름엔 빙하 전망대까지 오릅니다.|About 1–1½ hr by bus: the pilgrimage church below the Grossglockner and, in summer, the glacier viewpoint.'))]),
    # ——— Lower Austria ———
    C(id='semmering', after='baden', ko='젬머링', en='Semmering', native='Semmering', lat=47.6340, lng=15.8290,
      blurb=['니더외스터라이히와 슈타이어마르크 경계의 고갯마을. 1854년 개통해 1998년 세계유산이 된 젬머링 철도와 19세기 말 빈 사람들의 산악 휴양지로 알려져 있습니다.',
             'A pass village on the border of Lower Austria and Styria, known for the Semmering Railway — opened in 1854, a World Heritage Site since 1998 — and as the mountain resort of fin-de-siècle Vienna.'],
      highlights=[
          H('젬머링 철도와 20실링 전망대', 'Semmering Railway & 20-Schilling view', '카를 폰 게가가 설계해 1854년 개통한 세계 최초의 본격 산악 철도로, 고가교 16개와 터널 14개로 고개를 넘습니다. 옛 20실링 지폐에 그려진 칼테 리네 고가교 전망대가 대표 명소입니다.', 'The world’s first true mountain railway, designed by Carl von Ghega and opened in 1854, crossing the pass on 16 viaducts and through 14 tunnels; the viewpoint over the Kalte Rinne viaduct shown on the old 20-schilling note is its classic sight.', '20-Schilling-Blick Semmering',
            min=60, max=180, b='no', n='전망대는 무료이고, 철도 산책로(바누베크)를 따라 역 사이를 걸을 수 있습니다.|The viewpoint is free; the railway hiking trail links the stations.'),
          H('히르셴코겔 케이블카', 'Hirschenkogel gondola', '마을 위 히르셴코겔(1,340m)로 오르는 곤돌라로, 겨울엔 스키장(차우버베르크 젬머링)이 됩니다.', 'A gondola up the Hirschenkogel (1,340 m) above the village, a ski area (Zauberberg Semmering) in winter.', 'Zauberberg Semmering',
            min=90, max=150, n=SEASON),
          H('쥐트반 호텔', 'Südbahnhotel', '1882년 철도 회사가 지은 대형 휴양 호텔로, 빈의 귀족과 예술가들이 머물던 젬머링 전성기의 상징입니다.', 'A grand resort hotel built by the railway company in 1882, the emblem of Semmering’s heyday when Viennese aristocrats and artists stayed here.', 'Südbahnhotel Semmering',
            min=15, max=30, b='no', n='외관을 봅니다.|Seen from outside.'),
      ],
      hubs=hubs([VIE], ["['Semmering', '젬머링역']"]),
      itinerary={'days': [['', 1, 3, 2]]},
      season='5~10월엔 철도 산책로를 걷기 좋고, 겨울엔 히르셴코겔이 스키장이 됩니다.|May to October suits the railway trail; in winter the Hirschenkogel is a ski area.',
      stay=village('빈', 'Vienna', 'Wien Hauptbahnhof', '기차로 1시간 30분~1시간 45분입니다.', 'About 1½–1¾ hr by train.', '젬머링', 'Semmering'),
      routes=R(('vienna', 'semmering', 'train', 105, {'fa': '빈 중앙역|Wien Hbf', 'n': '1회 환승|one change'}),
               ('graz', 'semmering', 'train', 115, {'n': '1회 환승|one change'})),
      transit=walk('마을과 전망대는 걸어서 다니고, 철도 산책로로 역 사이를 걷습니다.', 'Walk the village and viewpoints, and the railway trail between stations.', ('walk', 'train', 'bus')),
      daytrips=[('vienna', trip('semmering', '기차로 1시간 30분~1시간 45분. 세계유산 젬머링 철도의 고가교와 산악 휴양지를 봅니다.|About 1½–1¾ hr by train: the viaducts of the World Heritage Semmering Railway and the old mountain resort.'))]),
    # ——— Salzburg ———
    C(id='bad-gastein', after='werfen', ko='바트가슈타인', en='Bad Gastein', native='Bad Gastein', lat=47.1150, lng=13.1340,
      blurb=['가슈타인 계곡 끝 폭포 양옆 비탈에 벨에포크 호텔들이 층층이 선 온천 마을. 19세기 황실과 유럽 귀족의 휴양지였고, 2021년 ‘유럽의 대온천 도시’로 세계유산이 되었습니다.',
             'A spa village at the head of the Gastein valley, its Belle Époque hotels stacked on the slopes either side of a waterfall; a resort of emperors and European nobility in the 19th century, and a World Heritage Site among the Great Spa Towns of Europe since 2021.'],
      highlights=[
          H('가슈타인 폭포', 'Gastein Waterfall', '마을 한가운데를 가르며 세 단으로 340m를 떨어지는 폭포로, 다리 위에서 물보라를 맞으며 봅니다.', 'A waterfall dropping 340 m in three tiers right through the middle of the village, seen in the spray from the bridge.', 'Gasteiner Wasserfall',
            min=20, max=30, b='no', n=FREE),
          H('벨에포크 중심가(슈트라우빙거 광장)', 'Belle Époque centre (Straubingerplatz)', '폭포 옆 슈트라우빙거 광장에 19세기 그랜드 호텔들이 모여 있습니다. 오랫동안 비어 있던 호텔들이 2020년대에 차례로 다시 문을 열었습니다.', 'The 19th-century grand hotels around Straubingerplatz beside the falls; long empty, they have been reopening one by one in the 2020s.', 'Straubingerplatz Bad Gastein',
            min=30, max=45, b='no', n=FREE),
          H('펠젠테르메 가슈타인', 'Felsentherme Gastein', '가슈타인의 라돈 온천수를 쓰는 온천장으로, 바위를 깎아 만든 실내 탕과 계곡을 보는 야외 탕이 있습니다.', 'A spa using Gastein’s radon thermal water, with pools hewn into the rock and an outdoor pool looking down the valley.', 'Felsentherme Gastein',
            min=120, max=180, s='https://www.felsentherme.com/'),
          H('슈투프너코겔과 현수교', 'Stubnerkogel & suspension bridge', '케이블카로 슈투프너코겔(2,246m)에 올라 길이 140m의 현수교를 건넙니다.', 'A cable car up the Stubnerkogel (2,246 m) and its 140 m suspension bridge.', 'Stubnerkogelbahn',
            min=120, max=180, n=SEASON),
      ],
      hubs=hubs([SZG], ["['Bad Gastein', '바트가슈타인역']"]),
      itinerary={'days': [['', 1, 2, 4, 3]]},
      season='겨울(12~4월)엔 스키장, 여름(6~9월)엔 산행 철이고, 온천은 일 년 내내 엽니다.|Winter (December–April) is ski season and summer (June–September) hiking season; the spas are open all year.',
      stay=centre('폭포 주변 중심가', 'Centre around the falls', 'Straubingerplatz Bad Gastein', '역에서 걸어서 약 10분이고 길이 가파릅니다.', 'About 10 min on foot from the station, on steep streets.'),
      routes=R(('salzburg', 'bad-gastein', 'train', 90, None),
               ('zell-am-see', 'bad-gastein', 'train', 85, {'n': '1회 환승|one change'}),
               ('bad-gastein', 'villach', 'train', 60, None)),
      transit=walk('중심가는 걸어서 다니지만 비탈이 가파르고, 계곡 마을 사이는 버스가 다닙니다.', 'Walk the centre (steep), with buses along the valley.', ('walk', 'bus', 'train')),
      daytrips=[('salzburg', trip('bad-gastein', '기차로 약 1시간 30분. 마을 한가운데 폭포와 벨에포크 호텔가, 온천을 봅니다.|About 1½ hr by train: the waterfall in the middle of town, the Belle Époque hotels and the spa.'))]),
    # ——— Styria ———
    C(id='riegersburg', after='graz', ko='리거스부르크', en='Riegersburg', native='Riegersburg', lat=47.0030, lng=15.9320,
      blurb=['슈타이어마르크 동부 화산 지대의 마을. 사화산 바위 위에 선 리거스부르크 성과 초콜릿 공방 초터로 알려져 있습니다.',
             'A village in the volcanic land of eastern Styria, known for Riegersburg Castle on its extinct-volcano rock and the Zotter chocolate factory.'],
      highlights=[
          H('리거스부르크 성', 'Riegersburg Castle', '사화산 현무암 바위(482m) 위에 선 성으로, 17세기 오스만 군대의 공격을 한 번도 허락하지 않은 난공불락의 요새였습니다. 엘리베이터나 걸어서 오릅니다.', 'A castle on an extinct-volcano basalt rock (482 m), an impregnable fortress never taken by the Ottomans in the 17th century; reached by lift or on foot.', 'Burg Riegersburg',
            min=120, max=180, s='https://www.dieriegersburg.at/en/', n='2026년엔 3월 28일~11월 1일에 열었고, 2027년엔 3월 20일에 다시 엽니다.|Open 28 March – 1 November in 2026; reopens on 20 March 2027.', k=K,
            x=[('겨울 휴장 중입니다. 2027년 3월 20일에 다시 엽니다.|Closed for winter; reopens on 20 March 2027.', '2027-03-20')]),
          H('초터 초콜릿 공방', 'Zotter Chocolate Factory', '1999년 문을 연 유기농·공정무역 초콜릿 공방으로, 만드는 과정을 보며 수백 가지 초콜릿을 맛보는 투어가 있습니다.', 'An organic, fair-trade chocolate maker founded in 1999, with a tour through production and tastings of hundreds of chocolates.', 'Zotter Schokolade Manufaktur',
            min=90, max=120, s='https://www.zotter.at/', n='공휴일에는 닫는 날이 있습니다.|Closed on some public holidays.'),
      ],
      hubs=hubs([GRZ], bus=["['Riegersburg', '리거스부르크 버스 정류장', '펠트바흐역행 버스|buses to Feldbach station']"]),
      itinerary={'days': [['', 1, 2]]},
      season='성은 3월 말~11월 1일에만 열고, 초콜릿 공방은 일 년 내내 엽니다.|The castle opens only from late March to 1 November; the chocolate factory is open all year.',
      stay=village('그라츠', 'Graz', 'Graz Hauptbahnhof', '기차와 버스로 약 2시간입니다.', 'About 2 hr by train and bus.', '리거스부르크', 'Riegersburg'),
      routes=R(('graz', 'riegersburg', 'mixed', 115, {'n': 'S반 뒤 버스 1회 환승|S-Bahn, then one bus'})),
      transit=walk('성과 마을은 걸어서 다니고, 초콜릿 공방까지는 약 3km라 버스나 택시를 탑니다.', 'Walk the castle and village; the chocolate factory is about 3 km away by bus or taxi.', ('walk', 'bus')),
      daytrips=[('graz', trip('riegersburg', '기차와 버스로 약 2시간. 화산 바위 위 성과 초콜릿 공방을 봅니다(성은 3월 말~11월 1일).|About 2 hr by train and bus: the castle on its volcanic rock and the chocolate factory (castle late March – 1 November).'))]),
    C(id='mariazell', after='riegersburg', ko='마리아첼', en='Mariazell', native='Mariazell', lat=47.7730, lng=15.3170,
      blurb=['슈타이어마르크 북쪽 산골의 순례 도시. 1157년부터 이어진 중부 유럽 최대의 성모 순례지로, 해마다 수십만 명이 찾습니다.',
             'A pilgrimage town in the mountains of northern Styria, the greatest Marian shrine in Central Europe since 1157, visited by hundreds of thousands every year.'],
      highlights=[
          H('마리아첼 대성당', 'Mariazell Basilica', '1157년 수도사가 성모상을 모신 데서 시작된 순례 성당으로, 고딕 성당을 17세기 바로크로 넓혔습니다. 은 제단 안에 12세기 성모상이 모셔져 있습니다.', 'The pilgrimage church that grew from a statue of the Virgin placed here by a monk in 1157, a Gothic church enlarged in Baroque style in the 17th century; its silver altar holds the 12th-century statue.', 'Basilika Mariazell',
            min=30, max=60, b='no', n=FREE),
          H('마리아첼 철도', 'Mariazell Railway', '장크트푈텐에서 산을 넘어 마리아첼까지 오는 협궤 철도(1907년)로, 전기 열차 ‘히멜스트레페’가 고가교를 건넙니다.', 'The narrow-gauge line (1907) over the mountains from St. Pölten to Mariazell, crossed by the electric “Himmelstreppe” trains on its viaducts.', 'Bahnhof Mariazell',
            min=60, max=180, n='장크트푈텐에서 협궤 철도와 버스를 갈아타는 구간이 있으니 시간표를 확인하세요.|Check the timetable; some journeys from St. Pölten combine the narrow-gauge train and a bus.'),
          H('뷔르거알페 케이블카', 'Bürgeralpe cable car', '시내에서 뷔르거알페(1,267m)로 오르는 케이블카로, 대성당과 산골이 내려다보입니다.', 'A cable car from town up the Bürgeralpe (1,267 m), looking over the basilica and the mountains.', 'Bürgeralpe Mariazell',
            min=90, max=150, n=SEASON),
          H('에를라우프 호수', 'Erlaufsee', '시내 서쪽 약 5km의 산속 호수로, 여름엔 수영과 산책을 합니다.', 'A mountain lake about 5 km west of town, for swimming and walks in summer.', 'Erlaufsee',
            min=60, max=120),
      ],
      hubs=hubs([GRZ, VIE], bus=["['Mariazell Busbahnhof', '마리아첼 버스 터미널', '브루크안데어무어행 버스|buses to Bruck an der Mur']"]),
      itinerary={'days': [['', 1, 3, 4]], 'trips': [['마리아첼 철도|Mariazell Railway', 2]]},
      season='5~10월이 순례와 산행 철이고, 강림절엔 대성당 앞 성탄 장터가 열립니다.|May to October is pilgrimage and hiking season; in Advent a Christmas market fills the basilica square.',
      stay=centre('대성당 주변', 'Around the basilica', 'Hauptplatz Mariazell', '버스 터미널과 대성당이 걸어서 닿습니다.', 'The bus station and the basilica are on foot.'),
      routes=R(('graz', 'mariazell', 'mixed', 140, {'n': '기차 뒤 버스 1회 환승|train, then one bus'}),
               ('vienna', 'mariazell', 'mixed', 195, {'n': '1~2회 환승|one or two changes'})),
      transit=walk('시내는 걸어서 다니고, 케이블카와 호수까지는 걷거나 버스를 탑니다.', 'Walk the town; walk or take a bus to the cable car and the lake.', ('walk', 'bus', 'train')),
      daytrips=[('graz', trip('mariazell', '기차와 버스로 약 2시간 20분. 중부 유럽 최대의 성모 순례지 대성당을 봅니다.|About 2 hr 20 by train and bus: Central Europe’s greatest Marian shrine.'))]),
    C(id='admont', after='mariazell', ko='아드몬트', en='Admont', native='Admont', lat=47.5747, lng=14.4610,
      blurb=['엔스 계곡의 수도원 마을. 1074년 세운 베네딕토회 수도원에 세계에서 가장 큰 수도원 도서관이 있고, 바로 옆이 게조이제 국립공원입니다.',
             'An abbey village in the Enns valley; its Benedictine abbey, founded in 1074, holds the largest monastic library in the world, beside the Gesäuse National Park.'],
      highlights=[
          H('아드몬트 수도원 도서관', 'Admont Abbey Library', '1776년 완성한 길이 70m의 바로크 홀로, 약 7만 권의 책을 둔 세계 최대의 수도원 도서관입니다. 천장 프레스코 7개와 요제프 슈탐멜의 조각 ‘네 가지 종말’이 유명합니다.', 'A 70 m Baroque hall completed in 1776, the largest monastic library in the world with some 70,000 volumes, famed for its seven ceiling frescoes and Josef Stammel’s sculptures of the Four Last Things.', 'Stiftsbibliothek Admont',
            min=90, max=120, s='https://stiftadmont.at/en/', n='2026년 시즌은 3월 19일~12월 20일이고, 11월부터는 도서관만 엽니다. 겨울(12월 중순~3월 중순)엔 닫거나 정해진 날 투어만 있습니다.|The 2026 season runs 19 March – 20 December, with only the library open from November; in winter (mid-December to mid-March) it is closed or open for set tours only.', k=K),
          H('게조이제 국립공원', 'Gesäuse National Park', '엔스강이 석회암 봉우리 사이를 뚫고 흐르는 협곡의 국립공원으로, 산행과 래프팅을 합니다.', 'A national park where the Enns cuts a gorge between limestone peaks, for hiking and rafting.', 'Nationalpark Gesäuse Pavillon', DAY,
            min=180, max=300, b='no', n=FREE),
      ],
      hubs=hubs([GRZ, SZG], bus=["['Admont', '아드몬트 버스 정류장', '리첸역행 버스|buses to Liezen station']"]),
      itinerary={'days': [['', 1]], 'trips': [['게조이제 국립공원|Gesäuse National Park', 2]]},
      season='도서관은 3월 중순~12월 중순에 열고, 게조이제 산행은 5~10월이 좋습니다.|The library opens from mid-March to mid-December; the Gesäuse is best hiked from May to October.',
      stay=village('그라츠', 'Graz', 'Graz Hauptbahnhof', '기차와 버스로 약 2시간입니다.', 'About 2 hr by train and bus.', '아드몬트', 'Admont'),
      routes=R(('graz', 'admont', 'mixed', 120, {'n': '기차 뒤 버스 1회 환승|train, then one bus'}),
               ('linz', 'admont', 'mixed', 120, {'n': '기차 뒤 버스 1회 환승|train, then one bus'})),
      transit=walk('마을과 수도원은 걸어서 다니고, 국립공원은 버스나 차로 갑니다.', 'Walk the village and the abbey; the national park is reached by bus or car.', ('walk', 'bus')),
      daytrips=[('graz', trip('admont', '기차와 버스로 약 2시간. 세계 최대의 수도원 도서관을 봅니다(겨울엔 닫는 기간이 있음).|About 2 hr by train and bus: the world’s largest monastic library (closed for part of the winter).'))]),
    C(id='schladming', after='admont', ko='슐라트밍', en='Schladming', native='Schladming', lat=47.3940, lng=13.6880,
      blurb=['다흐슈타인 산 아래 엔스 계곡의 스키 도시. 플라나이 스키장에서 알파인 스키 월드컵 야간 회전 경기가 열리고, 여름엔 다흐슈타인 빙하 전망대로 오르는 거점입니다.',
             'A ski town in the Enns valley below the Dachstein; the Planai hosts the World Cup night slalom, and in summer it is the base for the Dachstein glacier viewpoints.'],
      highlights=[
          H('플라나이', 'Planai', '시내에서 곤돌라로 오르는 해발 1,906m의 산으로, 겨울엔 월드컵 야간 회전 경기가 열리는 스키장, 여름엔 산행 코스가 됩니다.', 'A 1,906 m mountain reached by gondola from town, a ski area hosting the World Cup night slalom in winter and a hiking area in summer.', 'Planai Seilbahn Schladming',
            min=120, max=240, n=SEASON),
          H('다흐슈타인 빙하 전망대', 'Dachstein glacier', '람자우에서 케이블카로 해발 2,700m의 다흐슈타인 빙하에 올라 스카이워크와 현수교, 얼음 궁전을 봅니다.', 'A cable car from Ramsau up to the Dachstein glacier at 2,700 m, with a skywalk, a suspension bridge and an ice palace.', 'Dachstein Gletscherbahn', DAY,
            min=180, max=300, s='https://www.derdachstein.at/', n='날씨에 따라 운행이 멈추니 출발 전에 확인하세요.|Service stops in bad weather; check before you go.'),
      ],
      hubs=hubs([SZG, GRZ], ["['Schladming', '슐라트밍역']"]),
      itinerary={'days': [['', 1]], 'trips': [['다흐슈타인 빙하|Dachstein glacier', 2]]},
      season='12~3월은 스키철이고, 6~9월엔 산행과 빙하 전망대가 좋습니다. 1월 말 월드컵 야간 회전 경기 때는 숙소가 비쌉니다.|December to March is ski season, June to September for hiking and the glacier; rooms are expensive for the World Cup night slalom in late January.',
      stay=centre('시내 중심(중앙 광장 주변)', 'Town centre around the main square', 'Hauptplatz Schladming', '역과 곤돌라 승강장이 걸어서 닿습니다.', 'The station and the gondola are on foot.'),
      routes=R(('salzburg', 'schladming', 'train', 105, {'n': '1회 환승|one change'}),
               ('graz', 'schladming', 'train', 165, None)),
      transit=walk('시내는 걸어서 다니고, 람자우와 다흐슈타인은 버스를 탑니다.', 'Walk the town; buses go to Ramsau and the Dachstein.', ('walk', 'bus', 'train')),
      daytrips=[('salzburg', trip('schladming', '기차로 약 1시간 45분. 플라나이와 다흐슈타인 빙하 전망대에 오릅니다.|About 1¾ hr by train: the Planai and the Dachstein glacier.'))]),
    C(id='bad-aussee', after='schladming', ko='바트아우스제', en='Bad Aussee', native='Bad Aussee', lat=47.6100, lng=13.7820,
      blurb=['잘츠카머구트 슈타이어마르크 쪽 아우스제란트의 중심 마을로, 오스트리아의 지리적 중심점이 있습니다. 소금으로 번성했고, 알타우스제·그룬들 호수 같은 호수들이 둘러쌉니다.',
             'The main town of the Ausseerland, the Styrian part of the Salzkammergut, and home to Austria’s geographical centre; it grew rich on salt and is ringed by lakes such as the Altausseer See and the Grundlsee.'],
      highlights=[
          H('카머호프 박물관', 'Kammerhof Museum', '옛 소금 관청 건물에 들어선 향토 박물관으로, 아우스제의 소금 산업과 민속 의상을 보여 줍니다.', 'A local museum in the old salt office, showing the Aussee salt industry and folk costume.', 'Kammerhofmuseum Bad Aussee',
            min=45, max=60, n=SEASON),
          H('알타우스제 호수', 'Altausseer See', '로저 산과 트리젤반트 절벽 아래의 호수로, 호수를 한 바퀴 도는 약 7km 산책로가 있습니다.', 'A lake below the Loser and the Trisselwand cliffs, with a lakeside path of about 7 km all the way round.', 'Altausseer See',
            min=120, max=180, b='no', n=FREE),
          H('알타우스제 소금 광산', 'Altaussee Salt Mine', '지금도 소금을 캐는 광산으로, 제2차 세계대전 때 나치가 약탈한 미술품을 숨겼던 곳입니다. 광부 미끄럼틀을 타고 내려가는 투어가 있습니다.', 'A working salt mine where the Nazis hid looted art in the Second World War, visited on tours with miners’ slides.', 'Salzwelten Altaussee', DAY,
            min=90, max=120, s='https://www.salzwelten.at/en/altaussee', n='투어 날짜와 시간이 계절마다 다르고 12월 24·31일엔 쉽니다.|Tour dates and times vary by season; closed on 24 and 31 December.', k=K),
          H('그룬들 호수', 'Grundlsee', '바트아우스제 동쪽의 긴 호수로, 여름엔 유람선이 다닙니다.', 'A long lake east of Bad Aussee, with boats in summer.', 'Grundlsee', DAY,
            min=90, max=150),
      ],
      hubs=hubs([SZG], ["['Bad Aussee', '바트아우스제역']"]),
      itinerary={'days': [['', 1, 2]], 'trips': [['알타우스제 소금 광산|Altaussee Salt Mine', 3], ['그룬들 호수|Grundlsee', 4]]},
      season='여름엔 호수 산책과 유람선, 2월엔 사육제 행사(파싱)가 유명합니다.|Summer is for lake walks and boats; the carnival (Fasching) in February is famous.',
      stay=centre('시내 중심(쿠어하우스 주변)', 'Centre around the Kurhaus', 'Kurhausplatz Bad Aussee', '버스 정류장이 가깝고 역까지는 버스로 갑니다.', 'Close to the buses; the station is a short bus ride.'),
      routes=R(('bad-ischl', 'bad-aussee', 'mixed', 65, {'n': '1회 환승|one change'}),
               ('hallstatt', 'bad-aussee', 'mixed', 75, {'n': '1~2회 환승|one or two changes'})),
      transit=walk('시내는 걸어서 다니고, 호수들과 소금 광산은 버스로 갑니다.', 'Walk the town; buses go to the lakes and the salt mine.', ('walk', 'bus', 'train')),
      daytrips=[('bad-ischl', trip('bad-aussee', '기차·버스로 약 1시간. 알타우스제 호수와 소금 광산을 봅니다.|About 1 hr by train or bus: the Altausseer See and the salt mine.'))]),
    # ——— Tyrol ———
    C(id='seefeld', after='hall-in-tirol', ko='제펠트', en='Seefeld', native='Seefeld in Tirol', lat=47.3300, lng=11.1880,
      blurb=['인스브루크 북서쪽 고원(1,180m)의 산악 휴양지. 두 번의 동계 올림픽 노르딕 경기가 열린 크로스컨트리 스키의 중심지이며, 여름엔 고원 산책로가 좋습니다.',
             'A mountain resort on a plateau (1,180 m) north-west of Innsbruck, the cross-country skiing centre that hosted Nordic events at two Winter Olympics, with plateau walks in summer.'],
      highlights=[
          H('성 오스발트 성당', 'St. Oswald’s Church', '15세기 고딕 성당으로, 1384년 ‘성체의 기적’ 전설로 순례지가 되었습니다.', 'A 15th-century Gothic church that became a pilgrimage site after the legendary “Miracle of the Host” of 1384.', 'Pfarrkirche St. Oswald Seefeld',
            min=15, max=20, b='no', n=FREE),
          H('제키르흘', 'Seekirchl', '1628년 지은 작은 바로크 원형 예배당으로, 산을 배경으로 선 모습이 제펠트의 상징입니다.', 'A small round Baroque chapel built in 1628, the emblem of Seefeld against its mountain backdrop.', 'Seekirchl Seefeld',
            min=15, max=20, b='no', n=FREE),
          H('로스휘테', 'Rosshütte', '마을에서 산악 궤도차와 케이블카로 해발 2,000m 넘는 해르멜레코프까지 올라 베터슈타인 산맥을 봅니다.', 'A funicular and cable cars from the village up to the Härmelekopf above 2,000 m, facing the Wetterstein range.', 'Rosshütte Seefeld',
            min=120, max=180, n=SEASON),
          H('빌트 호수', 'Wildsee', '마을 남쪽의 작은 호수로, 호숫가를 걷는 산책로가 있습니다.', 'A small lake south of the village with a lakeside path.', 'Wildsee Seefeld',
            min=45, max=60, b='no', n=FREE),
      ],
      hubs=hubs([INN, MUC], ["['Seefeld in Tirol', '제펠트역']"]),
      itinerary={'days': [['', 1, 2, 4, 3]]},
      season='12~3월은 크로스컨트리 스키, 6~9월은 산행 철입니다.|December to March is cross-country ski season, June to September hiking season.',
      stay=village('인스브루크', 'Innsbruck', 'Innsbruck Hauptbahnhof', '기차(S6)로 약 40분입니다.', 'About 40 min on the S6.', '제펠트', 'Seefeld'),
      routes=R(('innsbruck', 'seefeld', 'train', 40, {'n': 'S6'})),
      transit=walk('마을은 걸어서 다닙니다.', 'Walk the village.', ('walk', 'train')),
      daytrips=[('innsbruck', trip('seefeld', '기차(S6)로 약 40분. 카르벤델 철도를 타고 고원의 마을과 제키르흘을 봅니다.|About 40 min on the S6 up the Karwendel line: the plateau village and the Seekirchl.'))]),
    C(id='mayrhofen', after='rattenberg', ko='마이어호펜', en='Mayrhofen', native='Mayrhofen', lat=47.1660, lng=11.8640,
      blurb=['칠러탈 계곡 끝의 산악 마을. 오스트리아에서 가장 큰 케이블카 아호른반이 있고, 일 년 내내 스키를 타는 힌터툭스 빙하로 가는 거점입니다.',
             'A mountain village at the head of the Zillertal, with the Ahornbahn, Austria’s largest cable car, and the base for the year-round skiing of the Hintertux Glacier.'],
      highlights=[
          H('아호른반', 'Ahornbahn', '한 번에 160명을 태우는 오스트리아에서 가장 큰 케이블카로, 아호른 산(약 1,950m)에 오릅니다.', 'Austria’s largest cable car, carrying 160 people at a time up the Ahorn (about 1,950 m).', 'Ahornbahn Mayrhofen',
            min=120, max=180, n=SEASON),
          H('펜켄반', 'Penkenbahn', '마을 한가운데에서 펜켄 산으로 오르는 곤돌라로, 칠러탈 스키장과 산행 코스로 이어집니다.', 'A gondola from the middle of the village up the Penken, linking to the Zillertal ski and hiking areas.', 'Penkenbahn Mayrhofen',
            min=120, max=180, n=SEASON),
          H('칠러탈 철도', 'Zillertal Railway', '1902년 개통한 옌바흐–마이어호펜 협궤 철도로, 여름엔 증기 기관차가 달립니다.', 'The narrow-gauge Jenbach–Mayrhofen line opened in 1902, with steam trains in summer.', 'Bahnhof Mayrhofen',
            min=60, max=90, s='https://www.zillertalbahn.at/', n='증기 기관차는 여름에만 다닙니다.|Steam trains run in summer only.'),
          H('힌터툭스 빙하', 'Hintertux Glacier', '해발 3,250m까지 오르는 빙하 스키장으로, 일 년 내내 스키를 탈 수 있는 오스트리아 유일의 스키장입니다.', 'A glacier ski area rising to 3,250 m, the only ski area in Austria open all year round.', 'Hintertuxer Gletscher', DAY,
            min=240, max=360, s='https://www.hintertuxergletscher.at/'),
      ],
      hubs=hubs([INN, MUC], ["['Mayrhofen', '마이어호펜역']"]),
      itinerary={'days': [['', 2, 1, 3]], 'trips': [['힌터툭스 빙하|Hintertux Glacier', 4]]},
      season='12~4월은 스키철, 6~9월은 산행 철이고, 힌터툭스 빙하는 일 년 내내 엽니다.|December to April is ski season and June to September hiking season; the Hintertux Glacier is open all year.',
      stay=centre('마을 중심', 'Village centre', 'Hauptstraße Mayrhofen', '역과 케이블카 승강장이 걸어서 닿습니다.', 'The station and the cable cars are on foot.'),
      routes=R(('innsbruck', 'mayrhofen', 'train', 85, {'n': '옌바흐에서 칠러탈 철도로 환승|change at Jenbach to the Zillertal Railway'})),
      transit=walk('마을은 걸어서 다니고, 힌터툭스는 버스를 탑니다.', 'Walk the village; buses go to Hintertux.', ('walk', 'bus', 'train')),
      daytrips=[('innsbruck', trip('mayrhofen', '기차로 약 1시간 25분(옌바흐 환승). 칠러탈 계곡 끝 마을에서 케이블카로 산에 오릅니다.|About 1 hr 25 by train via Jenbach: cable cars up from the village at the head of the Zillertal.'))]),
    C(id='lienz', after='kitzbuhel', ko='리엔츠', en='Lienz', native='Lienz', lat=46.8290, lng=12.7700,
      blurb=['동티롤의 중심 도시. 이젤강과 드라우강이 만나는 곳에 있고, 돌로미테 산군 리엔처 돌로미텐이 남쪽을 막아섭니다. 화가 알빈 에거리엔츠의 고향입니다.',
             'The main town of East Tyrol, where the Isel meets the Drava below the Lienz Dolomites; home town of the painter Albin Egger-Lienz.'],
      highlights=[
          H('브루크 성 박물관', 'Bruck Castle Museum', '13세기 괴르츠 백작의 성으로, 지금은 알빈 에거리엔츠의 그림을 모은 도시 박물관입니다.', 'The 13th-century castle of the Counts of Gorizia, now the town museum with a collection of paintings by Albin Egger-Lienz.', 'Schloss Bruck Lienz',
            min=60, max=90, s='https://www.museum-schlossbruck.at/en', n='봄~가을에만 엽니다(2026년엔 5월 30일~10월 11일).|Open from spring to autumn only (30 May – 11 October in 2026).', k=K),
          H('중앙 광장', 'Hauptplatz', '파스텔색 집과 옛 궁전 리브부르크(지금의 시청)가 둘러싼 광장으로, 남쪽으로 돌로미테 봉우리가 보입니다.', 'A square ringed by pastel houses and the Liebburg palace (now the town hall), with the Dolomite peaks to the south.', 'Hauptplatz Lienz',
            min=20, max=30, b='no', n=FREE),
          H('성 안드레아스 성당', 'St. Andrew’s Church', '고딕 도시 성당으로, 옆의 전몰자 기념 예배당에 에거리엔츠의 무덤과 벽화가 있습니다.', 'The Gothic town church; the war memorial chapel beside it holds Egger-Lienz’s grave and his murals.', 'Stadtpfarrkirche St. Andrä Lienz',
            min=20, max=30, b='no', n=FREE),
          H('아군툼 로마 유적', 'Aguntum Roman site', '시내 동쪽 약 4km의 로마 도시 유적으로, 노리쿰 속주에서 유일하게 남은 로마 도시 터입니다. 박물관이 있습니다.', 'The remains of a Roman town about 4 km east of the centre, the only Roman town site in the province of Noricum still visible today, with a museum.', 'Römerstadt Aguntum', DAY,
            min=60, max=90, n='봄~가을에만 엽니다.|Open from spring to autumn only.'),
      ],
      hubs=hubs([INN, KLU], ["['Lienz', '리엔츠역']"]),
      itinerary={'days': [['', 2, 3, 1]], 'trips': [['아군툼 로마 유적|Aguntum Roman site', 4]]},
      season='박물관과 로마 유적은 봄~가을에만 열고, 겨울엔 스키와 크로스컨트리 철입니다.|The museums and the Roman site open only from spring to autumn; winter is for skiing and cross-country.',
      stay=centre('중앙 광장 주변', 'Around the Hauptplatz', 'Hauptplatz Lienz', '역에서 걸어서 약 5분입니다.', 'About 5 min on foot from the station.'),
      routes=R(('villach', 'lienz', 'train', 105, {'n': 'S반|S-Bahn'}),
               ('innsbruck', 'lienz', 'bus', 180, {'n': '직행 버스|direct bus'})),
      transit=walk('시내는 걸어서 다니고, 브루크 성까지는 걸어서 약 20분입니다.', 'Walk the centre; Bruck Castle is about 20 min on foot.', ('walk', 'bus', 'train')),
      daytrips=[]),
    # ——— Vorarlberg ———
    C(id='feldkirch', after='bregenz', ko='펠트키르히', en='Feldkirch', native='Feldkirch', lat=47.2370, lng=9.6000,
      blurb=['리히텐슈타인·스위스 국경 가까운 포어아를베르크의 중세 도시. 언덕 위의 샤텐부르크 성과 아케이드가 늘어선 구시가로 알려져 있습니다.',
             'A medieval town in Vorarlberg near the borders of Liechtenstein and Switzerland, known for Schattenburg Castle on its hill and its arcaded old town.'],
      highlights=[
          H('샤텐부르크 성', 'Schattenburg', '1200년 무렵 몬포르트 백작이 세운 성으로, 지금은 도시 역사 박물관과 식당이 들어 있습니다.', 'The castle built around 1200 by the Counts of Montfort, now home to the town history museum and a restaurant.', 'Schattenburg Feldkirch',
            min=60, max=90, s='https://www.schattenburg.at/en', n='겨울(11~3월)엔 월요일에 쉬고 여는 시간이 짧습니다.|In winter (November–March) it closes on Mondays and has shorter hours.', k=K),
          H('구시가와 마르크트 골목', 'Old town & Marktgasse', '아케이드가 늘어선 마르크트 골목을 중심으로 한 중세 구시가로, 성벽과 탑이 남아 있습니다.', 'The medieval old town around the arcaded Marktgasse, with surviving walls and towers.', 'Marktgasse Feldkirch',
            min=45, max=60, b='no', n=FREE),
          H('카첸투름', 'Katzenturm', '옛 성벽의 둥근 탑으로, 무게 7.5톤의 포어아를베르크에서 가장 큰 종이 걸려 있습니다.', 'A round tower of the old walls, hung with the largest bell in Vorarlberg, weighing 7.5 tonnes.', 'Katzenturm Feldkirch',
            min=10, max=15, b='no', n=FREE),
          H('성 니콜라우스 대성당', 'St. Nicholas’ Cathedral', '15세기 후기 고딕 성당으로, 1968년 펠트키르히 교구가 생기며 대성당이 되었습니다.', 'A late-Gothic church of the 15th century, a cathedral since the diocese of Feldkirch was created in 1968.', 'Dom St. Nikolaus Feldkirch',
            min=15, max=20, b='no', n=FREE),
      ],
      hubs=hubs([ZRH, FDH], ["['Feldkirch', '펠트키르히역']"]),
      itinerary={'days': [['', 2, 4, 3, 1]]},
      season='7월엔 구시가 축제(가우클러 축제), 강림절엔 성탄 장터가 열립니다.|July brings the street-performer festival, Advent the Christmas market.',
      stay=centre('구시가', 'Old town', 'Marktplatz Feldkirch', '역에서 걸어서 약 10분입니다.', 'About 10 min on foot from the station.'),
      routes=R(('bregenz', 'feldkirch', 'train', 35, None),
               ('innsbruck', 'feldkirch', 'train', 130, None)),
      transit=walk('구시가는 걸어서 다닙니다. 리히텐슈타인 파두츠까지 버스로 약 40분입니다.', 'Walk the old town; Vaduz in Liechtenstein is about 40 min by bus.'),
      daytrips=[('bregenz', trip('feldkirch', '기차로 약 35분. 샤텐부르크 성과 아케이드가 늘어선 구시가를 봅니다.|About 35 min by train: Schattenburg Castle and the arcaded old town.'))]),
]

GROUPS = {
    'Carinthia': ['klagenfurt', 'villach', 'velden', 'heiligenblut'],
    'Lower Austria': ['krems', 'durnstein', 'melk', 'baden', 'semmering'],
    'Salzburg': ['salzburg', 'st-gilgen', 'werfen', 'bad-gastein', 'zell-am-see', 'krimml'],
    'Styria': ['graz', 'riegersburg', 'mariazell', 'admont', 'schladming', 'bad-aussee'],
    'Tyrol': ['innsbruck', 'hall-in-tirol', 'seefeld', 'alpbach', 'rattenberg', 'mayrhofen', 'kufstein', 'kitzbuhel', 'lienz'],
    'Vorarlberg': ['bregenz', 'feldkirch'],
}


def fix_groups():
    s = rd('countries.ts')
    i = s.index("    id: 'at',")
    j = s.index('    ],\n', s.index('    cityGroups: [\n', i))
    block = s[i:j]
    for en, ids in GROUPS.items():
        block, n = re.subn(r"(\{ title: \{ ko: '[^']+', en: '%s' \}, cityIds: )\[[^\]]*\]" % en,
                           lambda m: m[1] + '[' + ', '.join(f"'{x}'" for x in ids) + ']', block)
        assert n == 1, en
    order = re.findall(r"cityIds: \[([^\]]*)\] \}", block)
    flat = [x.strip().strip("'") for g in order for x in g.split(',')]
    block = re.sub(r"    cityIds: \[[^\]]*\],\n", '    cityIds: [' + ', '.join(f"'{x}'" for x in flat) + '],\n', block, count=1)
    wr('countries.ts', s[:i] + block + s[j:])


def fix_itineraries():
    s = rd('itinerary-central.ts')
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
    print(len(CITIES), 'cities')
