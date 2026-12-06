#!/usr/bin/env python3
"""Belgium batch 2 (2026-12-06, user decision): ten Walloon cities — Namur, Liège, Mons, Tournai, Durbuy, Bouillon,
Spa, Han-sur-Lesse, La Roche-en-Ardenne, Bastogne. Wallonia's cities are ordered by province (Walloon Brabant, Hainaut,
Namur, Liège, Luxembourg).

Sources: English and French Wikipedia for facts; official pages read 2026-12-06 (grotte-de-han.be opening times:
seasonal closure from 12 November 2026); train and bus times from Transitous (api.transitous.org, official GTFS) for
Tuesday 15 December 2026. Run once, after add_be_b1_cities.py."""
import re

import add_daytrip_places3 as T
from add_daytrip_places import rd, wr, js
from add_daytrip_places3 import trip, village
from add_fr_b1_cities import H, add_trip
from add_de_b1_cities import centre
from add_be_b1_cities import hubs, C as C1, walk, BRU, K, FREE, NEAR

APPS_W = "      ta('sncb'),\n"
CRL = "['Brussels South Charleroi (CRL)', '샤를루아 공항 (CRL)', '{}']"
LGG = "['Liège Airport (LGG)', '리에주 공항 (LGG)', '{}']"


def R(*rows):
    out = ''
    for a, b, m, n, o in rows:
        opt = (', { ' + ', '.join(f'{k}: {js(v)}' for k, v in o.items()) + ' }') if o else ''
        out += f"  r({js(a)}, {js(b)}, {js(m)}, {n}{opt}),\n"
    return [('routes-central.ts', r"^  r\('brussels', 'dinant', 'train', 90\),\n", out)]


def C(**k):
    d = dict(visit_after=r"^  'dinant-h8': v\(.*\),\n", apps=APPS_W)
    d.update(k)
    return C1(**d)


CITIES = [
    # ——— Hainaut ———
    C(id='mons', after='waterloo', ko='몽스', en='Mons', native='Mons', lat=50.4541, lng=3.9523,
      blurb=['에노주의 주도로, 언덕 위에 선 옛 도시. 바로크 양식 종탑과 그랑플라스가 있고, 해마다 삼위일체 대축일에 성 조르주와 용의 싸움 ‘뤼므송’이 열립니다.',
             'The capital of Hainaut, an old town on a hill with a Baroque belfry and a Grand-Place where St George fights the dragon in the Lumeçon every Trinity Sunday.'],
      highlights=[
          H('몽스 종탑', 'Belfry of Mons', '높이 87m로 언덕 위 도시를 내려다보는 종탑으로, 벨기에에서 유일한 바로크 양식 종탑입니다. 1999년 세계유산이 됐습니다.', 'An 87 m belfry towering over the hilltop town, the only Baroque belfry in Belgium; a World Heritage Site since 1999.', 'Beffroi de Mons',
            min=45, max=60),
          H('그랑플라스와 시청사', 'Grand-Place and Town Hall', '몽스의 중앙 광장으로, 시청사 정면의 작은 쇠 원숭이 조각은 사람들이 하도 쓰다듬어 머리가 반들반들합니다.', 'Mons’s central square; the little iron monkey on the town hall façade has its head polished by everyone who strokes it.', 'Grand-Place Mons',
            min=20, max=30, b='no', n=FREE),
          H('생트우드뤼 성당', 'Collegiate Church of St Waltrude', '도시의 수호성인 우드뤼에게 바친 브라반트 고딕 성당으로, 1450년 짓기 시작해 1691년 공사를 멈춘 뒤 끝내 완성되지 못했습니다.', 'A Brabantine Gothic church of the town’s patron saint Waltrude, begun in 1450; work stopped in 1691 and it was never finished.', 'Collégiale Sainte-Waudru Mons',
            min=30, max=45),
          H('문다네움', 'Mundaneum', '폴 오틀레와 앙리 라퐁텐이 세상의 모든 지식을 모아 분류하려 했던 기관을 기리는 전시관·기록 보관소로, 인터넷의 선구로도 불립니다.', 'An exhibition space and archive honouring the institution with which Paul Otlet and Henri La Fontaine tried to gather and classify all the world’s knowledge, sometimes called a forerunner of the internet.', 'Mundaneum Mons',
            min=60, max=90),
          H('스피엔 부싯돌 광산', 'Neolithic Flint Mines of Spiennes', '몽스 남동쪽, 기원전 4300~2200년에 부싯돌을 캔 신석기 광산으로, 북서유럽에서 가장 크고 오래된 축에 듭니다. 2000년 세계유산이 됐습니다.', 'Neolithic flint mines south-east of Mons, worked between 4300 and 2200 BC, among the largest and earliest in north-western Europe; a World Heritage Site since 2000.', 'Minières néolithiques de silex de Spiennes', NEAR,
            min=60, max=90),
      ],
      hubs=hubs([CRL.format('버스로 약 40분|about 40 min by bus'), BRU.format('기차로 약 1시간 20분|about 1 hr 20 by train')], ["['Mons', '몽스역']"]),
      itinerary={'days': [['', 2, 1, 3, 4]], 'trips': [['스피엔|Spiennes', 5]]},
      season='삼위일체 대축일(부활절 뒤 8주째 일요일)엔 축제 ‘두두’로 아주 붐빕니다.|Packed for the Doudou festival on Trinity Sunday, eight weeks after Easter.',
      stay=centre('그랑플라스 주변', 'Around the Grand-Place', 'Grand-Place Mons', '종탑과 성당, 문다네움이 걸어서 닿습니다.', 'The belfry, the church and the Mundaneum are on foot.'),
      routes=R(('brussels', 'mons', 'train', 55, None)),
      transit=walk('시내는 걸어서 다닙니다. 역에서 그랑플라스까지 언덕을 올라 걸어서 약 15분입니다.', 'Walk the centre; the Grand-Place is about 15 min uphill from the station.'),
      daytrips=[('brussels', trip('mons', '기차로 약 55분. 세계유산 바로크 종탑과 그랑플라스, 문다네움을 봅니다.|About 55 min by train: the World Heritage Baroque belfry, the Grand-Place and the Mundaneum.'))]),
    C(id='tournai', after='mons', ko='투르네', en='Tournai', native='Tournai', lat=50.6060, lng=3.3890,
      blurb=['스헬더(에스코)강 가의 벨기에에서 손꼽히게 오래된 도시. 프랑크 왕국의 첫 수도였고 클로비스 1세가 태어난 곳이며, 다섯 탑의 대성당과 종탑이 모두 세계유산입니다.',
             'One of Belgium’s oldest cities, on the Scheldt; the first capital of the Frankish kingdom and birthplace of Clovis I, with a five-towered cathedral and a belfry both on the World Heritage list.'],
      highlights=[
          H('투르네 노트르담 대성당', 'Tournai Cathedral', '투르네 교구의 대성당으로, 1936년 왈롱 주요 문화재가 됐고 2000년 세계유산에 올랐습니다.', 'The cathedral of the diocese of Tournai, a major heritage site of Wallonia since 1936 and a World Heritage Site since 2000.', 'Cathédrale Notre-Dame de Tournai',
            min=45, max=60),
          H('투르네 종탑', 'Belfry of Tournai', '높이 72m의 중세 종탑으로, 256계단을 올라갑니다. 벨기에·프랑스 종탑으로 세계유산입니다.', 'A free-standing medieval belfry 72 m high, climbed by 256 steps; a World Heritage Site among the Belfries of Belgium and France.', 'Beffroi de Tournai',
            min=30, max=45),
          H('퐁 데 트루', 'Pont des Trous', '스헬더강을 가로지르는 13세기 고딕 양식 물의 문으로, 양쪽에 탑이 섭니다. 2019~2023년 큰 배가 지나가도록 아치를 고쳐 지었습니다.', 'A 13th-century Gothic water gate across the Scheldt between two towers, its arches rebuilt in 2019–2023 to let larger boats through.', 'Pont des Trous Tournai',
            min=15, max=20, b='no', n=FREE),
          H('투르네 미술관', 'Tournai Museum of Fine Arts', '생마르탱 구역에 있는 미술관으로, 건물은 빅토르 오르타가 설계했습니다.', 'An art museum in the Saint-Martin enclosure, in a building designed by Victor Horta.', 'Musée des Beaux-Arts Tournai',
            min=60, max=90),
      ],
      hubs=hubs([BRU.format('기차로 약 1시간 30분|about 1 hr 30 by train'), "['Lille (LIL)', '릴 공항 (LIL)', '프랑스|France']"], ["['Tournai', '투르네역']"]),
      itinerary={'days': [['', 1, 2, 3, 4]]},
      season='작은 도시라 언제든 하루면 충분합니다.|Small enough for a day at any time of year.',
      stay=centre('그랑플라스 주변', 'Around the Grand-Place', 'Grand-Place Tournai', '대성당과 종탑이 광장에 붙어 있습니다.', 'The cathedral and the belfry are right on the square.'),
      routes=R(('mons', 'tournai', 'train', 28, None),
               ('brussels', 'tournai', 'train', 70, None),
               ('kortrijk', 'tournai', 'train', 29, None)),
      transit=walk('시내는 걸어서 다닙니다. 역에서 그랑플라스까지 걸어서 약 15분입니다.', 'Walk the centre, about 15 min from the station to the Grand-Place.'),
      daytrips=[('kortrijk', trip('tournai', '기차로 약 30분. 세계유산 대성당과 종탑, 퐁 데 트루를 봅니다.|About 30 min by train: the World Heritage cathedral and belfry and the Pont des Trous.'))]),
    # ——— Namur ———
    C(id='namur', after='tournai', ko='나뮈르', en='Namur', native='Namur', lat=50.4647, lng=4.8650,
      blurb=['상브르강과 뫼즈강이 만나는 곳의 도시로, 나뮈르주와 왈롱 지역의 주도. 두 강이 만나는 바위 위에 큰 성채가 섭니다.',
             'The capital of Namur province and of Wallonia, where the Sambre meets the Meuse, with a great citadel on the rock above the confluence.'],
      highlights=[
          H('나뮈르 성채', 'Citadel of Namur', '두 강이 만나는 바위 위의 요새로, 937년 처음 기록됐고 지금 모습은 쿠호른이 설계하고 1692년 포위전 뒤 보방이 고쳤습니다. 가장 높은 곳은 해발 190m입니다.', 'A fortress on the rock at the confluence, first recorded in 937; its present form was designed by Coehoorn and improved by Vauban after the siege of 1692. Its highest point is 190 m.', 'Citadelle de Namur',
            min=90, max=150),
          H('성채 케이블카', 'Citadel Cable Car', '2021년 5월 개통한 케이블카로, 시내 모리스 세르베 광장에서 성채 위까지 6~9분 걸립니다.', 'A cable car opened in May 2021, running from the Place Maurice Servais in town up to the citadel in 6 to 9 minutes.', 'Téléphérique de Namur',
            min=15, max=20),
          H('생토뱅 대성당', 'St Aubain’s Cathedral', '1751~1767년에 지은 신고전주의 대성당으로, 나뮈르 교구의 주교좌입니다.', 'A Neoclassical cathedral built in 1751–1767, the seat of the diocese of Namur.', 'Cathédrale Saint-Aubain Namur',
            min=20, max=30, b='no', n=FREE),
          H('펠리시앵 롭스 미술관', 'Félicien Rops Museum', '나뮈르 출신 판화가·삽화가 펠리시앵 롭스의 작품 약 270점으로 그의 작업을 따라가는 미술관입니다.', 'A museum of the Namur-born engraver and illustrator Félicien Rops, tracing his career through some 270 works.', 'Musée Félicien Rops',
            min=60, max=90),
          H('생루 성당', 'Church of Saint-Loup', '17세기 예수회 학교 성당으로 지은 바로크 양식 성당입니다.', 'A Baroque church built in the 17th century for the Jesuit college.', 'Église Saint-Loup Namur',
            min=15, max=20, b='no', n=FREE),
      ],
      hubs=hubs([CRL.format('버스로 약 40분|about 40 min by bus'), BRU.format('기차로 약 1시간 20분|about 1 hr 20 by train')], ["['Namur', '나뮈르역']"]),
      itinerary={'days': [['', 2, 1, 5, 3, 4]]},
      season='성채는 일 년 내내 오를 수 있고, 강가 산책은 봄~가을이 좋습니다.|The citadel is open all year; the riverside walks are best from spring to autumn.',
      stay=centre('역과 구시가 사이', 'Between the station and the old town', 'Place d’Armes Namur', '구시가와 케이블카 승강장이 걸어서 닿습니다.', 'The old town and the cable car station are on foot.'),
      routes=R(('brussels', 'namur', 'train', 67, None),
               ('namur', 'dinant', 'train', 32, None)),
      transit=walk('구시가는 걸어서 다니고, 성채는 케이블카나 걸어서 오릅니다.', 'Walk the old town; reach the citadel by cable car or on foot.'),
      daytrips=[('brussels', trip('namur', '기차로 약 1시간. 케이블카로 성채에 올라 두 강이 만나는 곳을 내려다봅니다.|About an hour by train: ride the cable car up to the citadel above the meeting of two rivers.')),
                ('dinant', trip('namur', '기차로 약 30분. 왈롱의 주도에서 성채와 구시가를 봅니다.|About 30 min by train: the citadel and old town of the Walloon capital.'))]),
    C(id='han-sur-lesse', after='namur', ko='앙쉬르레스', en='Han-sur-Lesse', native='Han-sur-Lesse', lat=50.1260, lng=5.1880,
      blurb=['로슈포르에 딸린 레스강 가의 작은 마을. 강이 석회암 언덕 밑을 파내 생긴 한 동굴로 유명합니다.',
             'A small village on the river Lesse, part of Rochefort, famous for the Caves of Han carved by the river under a limestone hill.'],
      highlights=[
          H('한 동굴', 'Caves of Han', '레스강이 석회암 언덕 밑을 1km 넘게 흐르며 깎아 만든 동굴로, 해마다 25만~30만 명이 찾는 벨기에의 대표 관광지입니다.', 'Caves carved by the Lesse, which runs for over a kilometre under a limestone hill; one of Belgium’s major attractions, with some 250,000–300,000 visitors a year.', 'Grotte de Han',
            min=90, max=120, s='https://grotte-de-han.be/en/opening-times', n='2026년 11월 12일부터 겨울 휴장에 들어갑니다. 겨울엔 프랑스어·네덜란드어 특별 투어만 있습니다.|Closed for the season from 12 November 2026; in winter there are only special tours in French and Dutch.', k=K),
          H('한 야생동물 공원', 'Han Wildlife Park', '유럽 야생동물을 보여 주는 동물 공원으로, 유럽 동물원수족관협회 정회원입니다. 사파리 버스나 걸어서 둘러봅니다.', 'A park of European wildlife, a full member of the European Association of Zoos and Aquaria, toured by safari bus or on foot.', 'Parc animalier de Han',
            min=90, max=150, s='https://grotte-de-han.be/en/opening-times', n='동굴과 함께 2026년 11월 12일부터 겨울 휴장입니다.|Closed for the season from 12 November 2026, like the caves.', k=K),
      ],
      hubs=hubs([CRL.format('운항편 많음|many flights'), BRU.format('대중교통으로 약 2시간 30분|about 2 hr 30 by public transport')],
                rail=["['Rochefort-Jemelle', '로슈포르제멜역', '29번 버스로 약 15분|bus 29, about 15 min']"]),
      itinerary={'days': [['', 1, 2]]},
      season='동굴과 동물 공원은 봄~가을에 엽니다(2026년엔 11월 12일부터 겨울 휴장).|The caves and the wildlife park open from spring to autumn (closed from 12 November in 2026).',
      stay=village('나뮈르', 'Namur', 'Namur station', '기차와 버스로 약 1시간 20분입니다.', 'About 1 hr 20 by train and bus.', '앙쉬르레스', 'Han-sur-Lesse'),
      routes=R(('namur', 'han-sur-lesse', 'mixed', 78, {'n': '로슈포르제멜까지 기차, 29번 버스|train to Rochefort-Jemelle, then bus 29'})),
      transit=walk('작은 마을이라 걸어서 다닙니다. 로슈포르제멜역에서 29번 버스로 옵니다.', 'A small village to walk; come by bus 29 from Rochefort-Jemelle station.', ('walk', 'bus', 'train')),
      daytrips=[('namur', trip('han-sur-lesse', '기차와 버스로 약 1시간 20분. 강이 만든 한 동굴과 야생동물 공원을 봅니다(봄~가을).|About 1 hr 20 by train and bus: the river-carved Caves of Han and the wildlife park (spring to autumn).'))]),
    # ——— Liège ———
    C(id='liege', after='han-sur-lesse', ko='리에주', en='Liège', native='Liège', lat=50.6412, lng=5.5718,
      blurb=['뫼즈강과 우르트강이 만나는 리에주주의 주도로, 왈롱 지역의 경제·문화 중심. 옛 리에주 주교후국의 수도였습니다.',
             'The capital of Liège province where the Meuse meets the Ourthe, the economic and cultural centre of Wallonia and once capital of the Prince-Bishopric of Liège.'],
      highlights=[
          H('몽타뉴 드 뷔랑', 'Montagne de Bueren', '374계단짜리 계단으로, 15세기 부르고뉴 공작 샤를에 맞서 리에주를 지킨 뱅상 드 뷔랑의 이름을 따 1881년 놓았습니다.', 'A 374-step stairway built in 1881 and named after Vincent de Bueren, who defended Liège against Charles the Bold, Duke of Burgundy, in the 15th century.', 'Montagne de Bueren',
            min=30, max=45, b='no', n=FREE),
          H('리에주 기유맹역', 'Liège-Guillemins Station', '리에주의 중앙역으로, 벨기에 고속철도 역 네 곳 가운데 하나입니다. 하루 1만 5천 명이 이용합니다.', 'Liège’s main station, one of the four Belgian stations on the high-speed network, used by 15,000 people a day.', 'Gare de Liège-Guillemins',
            min=15, max=20, b='no', n=FREE),
          H('주교후 궁전', 'Palace of the Prince-Bishops', '생랑베르 광장의 궁전으로, 샤를 대공이 부순 옛 건물 자리에 16세기 에라르 드 라마르크 추기경이 다시 지었습니다. 지금은 법원입니다.', 'The palace on the Place Saint-Lambert, rebuilt in the 16th century by Cardinal Érard de La Marck on the site of the building sacked by Charles the Bold; now the law courts.', 'Palais des Princes-Évêques Liège',
            min=15, max=20, b='no', n=FREE),
          H('그랑 퀴르티우스', 'Grand Curtius', '1597~1610년 무기 상인 장 퀴르티우스가 지은 뫼즈 강가 저택에 2009년 고고학·무기·장식 미술·종교 미술 박물관 네 곳을 합친 박물관입니다.', 'A riverside mansion built in 1597–1610 for the arms dealer Jean Curtius, reopened in 2009 as one museum combining four collections: archaeology, weapons, decorative arts and religious art.', 'Grand Curtius Liège',
            min=90, max=120),
          H('생폴 대성당', 'St Paul’s Cathedral', '10세기에 세운 참사회 성당을 13~15세기에 다시 지은 것으로, 생랑베르 대성당이 1795년 헐린 뒤 19세기에 대성당이 됐습니다.', 'A collegiate church founded in the 10th century and rebuilt in the 13th–15th, made a cathedral in the 19th century after St Lambert’s Cathedral was pulled down in 1795.', 'Cathédrale Saint-Paul Liège',
            min=20, max=30, b='no', n=FREE),
      ],
      hubs=hubs([LGG.format('운항편 적음|few flights'), BRU.format('기차로 약 1시간 20분|about 1 hr 20 by train')], ["['Liège-Guillemins', '리에주 기유맹역', '고속철도|High-speed trains']"]),
      itinerary={'days': [['', 2, 5, 3, 1, 4]]},
      season='일요일 아침엔 뫼즈강 가에 큰 시장 ‘라 바트’가 열립니다.|On Sunday mornings the big La Batte market lines the Meuse.',
      stay=centre('생랑베르 광장과 구시가', 'Place Saint-Lambert and the old town', 'Place Saint-Lambert Liège', '궁전·대성당·박물관이 걸어서 닿고, 기유맹역은 버스로 약 10분입니다.', 'The palace, the cathedral and the museums are on foot; Guillemins station is about 10 min by bus.'),
      routes=R(('brussels', 'liege', 'train', 58, None),
               ('leuven', 'liege', 'train', 33, None),
               ('liege', 'maastricht', 'train', 37, None)),
      transit=walk('구시가는 걸어서 다니고, 기유맹역과 시내 사이는 버스로 다닙니다.', 'Walk the old town; take a bus between Guillemins station and the centre.'),
      daytrips=[('maastricht', trip('liege', '기차로 약 40분. 374계단 몽타뉴 드 뷔랑과 기유맹역, 그랑 퀴르티우스를 봅니다.|About 40 min by train: the 374 steps of the Montagne de Bueren, Guillemins station and the Grand Curtius.')),
                ('leuven', trip('liege', '기차로 약 35분. 왈롱 최대 도시의 구시가와 기유맹역을 봅니다.|About 35 min by train: the old town of Wallonia’s largest city and Guillemins station.'))]),
    C(id='spa', after='liege', ko='스파', en='Spa', native='Spa', lat=50.4920, lng=5.8650,
      blurb=['아르덴 계곡의 온천 도시로, ‘스파’라는 말이 이 도시 이름에서 나왔습니다. 2021년 ‘유럽의 위대한 온천 도시들’로 세계유산이 됐습니다.',
             'A spa town in an Ardennes valley whose name became the word for a mineral bath; part of the Great Spa Towns of Europe World Heritage Site since 2021.'],
      highlights=[
          H('푸옹 피에르 르 그랑', 'Pouhon Pierre-le-Grand', '표트르 대제가 찾은 것으로 유명한 광천이 솟는 건물로, 1880년 빅토르 베스므가 지어 2009~2012년 고쳤습니다. 지금은 관광 안내소입니다.', 'The building over the mineral spring made famous by Peter the Great, built in 1880 by Victor Besme and restored in 2009–2012; now the tourist office.', 'Pouhon Pierre le Grand Spa',
            min=20, max=30, b='no'),
          H('스파 온천', 'Thermes de Spa', '시내 위 아네트 에 뤼뱅 언덕에 있는 온천 시설입니다.', 'The thermal baths on the Colline d’Annette et Lubin above the town.', 'Thermes de Spa',
            min=120, max=180, b='rec'),
          H('스파프랑코르샹 서킷', 'Circuit de Spa-Francorchamps', '스파에서 남동쪽으로 약 8km, 길이 7.004km의 자동차 경주장으로, F1 벨기에 그랑프리와 스파 24시간 레이스가 열립니다.', 'A 7.004 km motor-racing circuit about 8 km south-east of Spa, home of the Formula One Belgian Grand Prix and the 24 Hours of Spa.', 'Circuit de Spa-Francorchamps', NEAR,
            min=60, max=120),
      ],
      hubs=hubs([LGG.format('운항편 적음|few flights'), BRU.format('기차로 약 2시간|about 2 hr by train')], ["['Spa', '스파역']", "['Spa-Géronstère', '스파 제롱스테르역']"]),
      itinerary={'days': [['', 1, 2]], 'trips': [['스파프랑코르샹|Spa-Francorchamps', 3]]},
      season='온천은 일 년 내내 엽니다. F1 벨기에 그랑프리 주간엔 숙소가 아주 비쌉니다.|The baths open all year; rooms are very expensive in Belgian Grand Prix week.',
      stay=centre('시내 중심', 'Town centre', 'Place Royale Spa', '광천과 시내 볼거리가 걸어서 닿습니다.', 'The spring and the town sights are on foot.'),
      routes=R(('liege', 'spa', 'train', 59, {'n': '페팽스테르에서 환승|change at Pepinster'})),
      transit=walk('시내는 걸어서 다니고, 언덕 위 온천까지는 버스나 택시로 갑니다.', 'Walk the town; take a bus or taxi up to the baths on the hill.'),
      daytrips=[('liege', trip('spa', '기차로 약 1시간. 세계유산 온천 도시에서 광천을 마시고 온천에 들릅니다.|About an hour by train: taste the spring water and visit the baths in a World Heritage spa town.'))]),
    # ——— Luxembourg ———
    C(id='durbuy', after='spa', ko='뒤르뷔', en='Durbuy', native='Durbuy', lat=50.3524, lng=5.4565,
      blurb=['우르트강 가의 작은 옛 도시로, 스스로 ‘세계에서 가장 작은 도시’라고 부릅니다(벨기에의 공식 가장 작은 도시는 메선입니다). 돌 골목과 성, 강가 바위 지층이 볼거리입니다.',
             'A tiny old town on the Ourthe that calls itself the world’s smallest city (Belgium’s official smallest is Mesen), with stone lanes, a castle and folded rock by the river.'],
      highlights=[
          H('뒤르뷔 성', 'Durbuy Castle', '우르트강 가 마을 입구의 성으로, 옛 성터에 1731년 다시 지었고 1880~1882년 우르셀 백작 부인이 크게 고쳤습니다. 우르셀 가문 소유라 밖에서 봅니다.', 'The castle at the entrance to town on the Ourthe, rebuilt in 1731 on the old ruins and restored in 1880–1882 by the Countess d’Ursel; owned by the d’Ursel family and seen from outside.', 'Château de Durbuy',
            min=10, max=15, b='no', n=FREE),
          H('토피어리 공원', 'Topiary Park', '나무를 다듬어 동물과 사람 모양을 만든 정원입니다.', 'A garden of trees and shrubs clipped into animals and figures.', 'Parc des Topiaires Durbuy',
            min=45, max=60),
          H('생니콜라 성당', 'Church of St Nicholas', '1630년 짓기 시작해 1643년 봉헌한 옛 레콜레회 수도원 성당으로, 16세기 세례반이 있습니다.', 'Begun in 1630 and consecrated in 1643 as the church of the Recollect friary, with a 16th-century font.', 'Église Saint-Nicolas Durbuy',
            min=15, max=20, b='no', n=FREE),
          H('라 팔리즈 바위', 'Roche à la Falize', '석회암 지층이 거꾸로 된 U자 모양으로 휘어 있는 강가 바위로, 1807년 지질학자 오말리우스 달루아가 처음 기록했습니다.', 'A riverside rock where limestone beds fold into an upside-down U, first described by the geologist d’Omalius d’Halloy in 1807.', 'Roche à la Falize Durbuy',
            min=10, max=15, b='no', n=FREE),
      ],
      hubs=hubs([LGG.format('대중교통으로 약 2시간|about 2 hr by public transport'), BRU.format('대중교통으로 약 2시간 30분|about 2 hr 30 by public transport')],
                rail=["['Barvaux', '바르보역', '99번 버스로 약 12분|bus 99, about 12 min']"]),
      itinerary={'days': [['', 1, 4, 3, 2]]},
      season='작은 관광 마을이라 주말과 여름엔 붐비고, 평일 겨울엔 조용합니다.|A small tourist town, busy at weekends and in summer, quiet on winter weekdays.',
      stay=village('리에주', 'Liège', 'Liège-Guillemins', '기차와 버스로 약 1시간 30분입니다.', 'About 1 hr 30 by train and bus.', '뒤르뷔', 'Durbuy'),
      routes=R(('liege', 'durbuy', 'mixed', 92, {'n': '바르보까지 기차, 99번 버스|train to Barvaux, then bus 99'})),
      transit=walk('작은 마을이라 걸어서 다닙니다. 바르보역에서 99번 버스로 옵니다.', 'A tiny town to walk; come by bus 99 from Barvaux station.', ('walk', 'bus', 'train')),
      daytrips=[('liege', trip('durbuy', '기차와 버스로 약 1시간 30분. ‘세계에서 가장 작은 도시’의 돌 골목과 토피어리 공원을 봅니다.|About 1 hr 30 by train and bus: the stone lanes and topiary park of the “world’s smallest city”.'))]),
    C(id='la-roche-en-ardenne', after='durbuy', ko='라로슈앙아르덴', en='La Roche-en-Ardenne', native='La Roche-en-Ardenne', lat=50.1820, lng=5.5750,
      blurb=['우르트강이 굽이치는 곳의 작은 도시로, 아르덴에서 가장 인기 있는 관광지 가운데 하나. 이름처럼 강을 내려다보는 바위 위에 성터가 있습니다.',
             'A small town at a bend of the Ourthe, one of the most popular places in the Ardennes, named after the rock above the river that carries its castle ruin.'],
      highlights=[
          H('라로슈 성', 'La Roche Castle', '11세기의 성으로, 1680년 루이 14세의 포위 뒤 성벽을 보강했지만 18세기 요제프 2세의 명령으로 헐려 폐허가 됐습니다.', 'An 11th-century castle, strengthened after Louis XIV’s siege of 1680 and demolished on the orders of Joseph II in the 18th century, leaving a ruin.', 'Château féodal de La Roche-en-Ardenne',
            min=45, max=60),
          H('생트마르그리트 예배당', 'Chapel of St Margaret', '1600년쯤 지은 언덕 위 예배당으로, 문화재로 지정돼 있습니다.', 'A listed hillside chapel built around 1600.', 'Chapelle Sainte-Marguerite La Roche-en-Ardenne',
            min=20, max=30, b='no', n=FREE),
          H('생니콜라 성당', 'Church of St Nicholas', '1899~1901년 건축가 클레망 레오나르가 지은 성당으로, 큰 오르간이 있습니다.', 'A church built in 1899–1901 by the architect Clément Léonard, with a large organ.', 'Église Saint-Nicolas La Roche-en-Ardenne',
            min=15, max=20, b='no', n=FREE),
      ],
      hubs=hubs([LGG.format('대중교통으로 약 2시간|about 2 hr by public transport'), BRU.format('대중교통으로 약 2시간 30분|about 2 hr 30 by public transport')],
                rail=["['Marloie', '마를루아역', '15번 버스로 약 30분|bus 15, about 30 min']"]),
      itinerary={'days': [['', 1, 2, 3]]},
      season='여름엔 우르트강 카약과 강가 산책으로 붐비고, 겨울엔 조용합니다.|Busy in summer with kayaking and walks on the Ourthe, quiet in winter.',
      stay=village('나뮈르', 'Namur', 'Namur station', '기차와 버스로 약 1시간 30분입니다.', 'About 1 hr 30 by train and bus.', '라로슈', 'La Roche'),
      routes=R(('namur', 'la-roche-en-ardenne', 'mixed', 92, {'n': '마를루아까지 기차, 15번 버스|train to Marloie, then bus 15'})),
      transit=walk('작은 도시라 걸어서 다닙니다. 마를루아역에서 15번 버스로 옵니다.', 'A small town to walk; come by bus 15 from Marloie station.', ('walk', 'bus', 'train')),
      daytrips=[]),
    C(id='bastogne', after='la-roche-en-ardenne', ko='바스토뉴', en='Bastogne', native='Bastogne', lat=50.0010, lng=5.7160,
      blurb=['아르덴 고원 해발 510m의 도시로, 1944~1945년 겨울 벌지 전투 때 미군이 포위된 채 버틴 곳입니다.',
             'A town on an Ardennes ridge at 510 m, where American troops held out under siege in the Battle of the Bulge in the winter of 1944–45.'],
      highlights=[
          H('바스토뉴 전쟁 박물관', 'Bastogne War Museum', '시내 북쪽 벌지 전투 기념비 옆의 2차 세계대전 박물관으로, 벌지 전투를 중심으로 다룹니다.', 'A Second World War museum north of town beside the Battle of the Bulge Monument, devoted mainly to the Battle of the Bulge.', 'Bastogne War Museum',
            min=120, max=150),
          H('벌지 전투 기념비', 'Battle of the Bulge Monument', '벌지 전투에서 다치거나 숨진 미군을 기리는 오각별 모양의 기념비로, 1950년 7월 16일 봉헌했습니다. 옛 이름은 마르다송 기념비입니다.', 'A five-pointed-star memorial to the American soldiers wounded or killed in the Battle of the Bulge, dedicated on 16 July 1950; formerly called the Mardasson Memorial.', 'Mardasson Memorial Bastogne',
            min=30, max=45, b='no', n=FREE),
          H('맥콜리프 광장', 'Place McAuliffe', '시내 중앙 광장으로, 셔먼 전차와 맥콜리프 장군 흉상, 자유의 길 종점 표지석이 있습니다.', 'The central square, with a Sherman tank, a bust of General McAuliffe and the end marker of the Liberty Road.', 'Place McAuliffe Bastogne',
            min=15, max=20, b='no', n=FREE),
          H('바스토뉴 배럭스', 'Bastogne Barracks', '바스토뉴 시내의 2차 세계대전 해설 센터입니다.', 'A Second World War interpretation centre in Bastogne.', 'Bastogne Barracks',
            min=60, max=90),
      ],
      hubs=hubs([LGG.format('대중교통으로 약 1시간 30분|about 1 hr 30 by public transport'), "['Luxembourg (LUX)', '룩셈부르크 공항 (LUX)', '룩셈부르크|Luxembourg']"],
                bus=["['Bastogne Gare du Sud', '바스토뉴 남역 정류장', 'FlixBus·E78번 버스|FlixBus and bus E78']"]),
      itinerary={'days': [['', 3, 1, 2, 4]]},
      season='12월 중순 벌지 전투 기념 주말 ‘너츠 위크엔드’에 사람이 많습니다.|Busy at the Nuts Weekend commemorating the Battle of the Bulge in mid-December.',
      stay=centre('맥콜리프 광장 주변', 'Around the Place McAuliffe', 'Place McAuliffe Bastogne', '시내 식당과 버스 정류장이 가깝고, 박물관은 걸어서 약 30분입니다.', 'Close to restaurants and the bus stop; the museum is about 30 min on foot.'),
      routes=R(('namur', 'bastogne', 'mixed', 98, {'n': '마를루아까지 기차, E78번 버스|train to Marloie, then bus E78'}),
               ('liege', 'bastogne', 'bus', 65, {'n': 'FlixBus'})),
      transit=walk('시내는 걸어서 다니고, 전쟁 박물관과 기념비는 시내에서 북동쪽으로 약 2km입니다.', 'Walk the town; the war museum and the monument are about 2 km north-east of the centre.', ('walk', 'bus')),
      daytrips=[]),
    C(id='bouillon', after='bastogne', ko='부용', en='Bouillon', native='Bouillon', lat=49.7940, lng=5.0670,
      blurb=['프랑스 국경 가까이 스무아강이 크게 굽이치는 곳의 작은 도시. 1차 십자군을 이끈 고드프루아 드 부용의 성이 바위 위에 섭니다.',
             'A small town near the French border in a tight loop of the Semois, below the rock-top castle of Godfrey of Bouillon, leader of the First Crusade.'],
      highlights=[
          H('부용 성', 'Bouillon Castle', '스무아강이 굽이치는 바위 위의 중세 성으로, 988년 처음 기록됐습니다. 1082년 물려받은 고드프루아 드 부용이 1차 십자군 비용을 대려고 리에주 주교에게 팔았고, 17세기 말 보방이 포대를 갖추게 고쳤습니다.', 'A medieval castle on a rocky spur in a bend of the Semois, first recorded in 988; Godfrey of Bouillon inherited it in 1082 and sold it to the Bishop of Liège to pay for the First Crusade, and Vauban fitted it for artillery in the late 17th century.', 'Château de Bouillon',
            min=60, max=90),
          H('공작 박물관', 'Ducal Museum', '옛 스퐁탱 저택에 있는 부용의 박물관입니다.', 'Bouillon’s museum in the former Hôtel Spontin.', 'Musée ducal Bouillon',
            min=45, max=60),
          H('고드프루아 드 부용 아르케오스코프', 'Archéoscope Godefroid de Bouillon', '고드프루아 드 부용과 십자군을 다루는 전시관입니다.', 'An exhibition centre on Godfrey of Bouillon and the crusades.', 'Archéoscope Godefroid de Bouillon',
            min=60, max=75),
      ],
      hubs=hubs([LGG.format('대중교통으로 약 2시간 30분|about 2 hr 30 by public transport'), "['Luxembourg (LUX)', '룩셈부르크 공항 (LUX)', '룩셈부르크|Luxembourg']"],
                rail=["['Libramont', '리브라몽역', '8번 버스로 약 45분|bus 8, about 45 min']"]),
      itinerary={'days': [['', 1, 3, 2]]},
      season='여름엔 스무아강 카약과 페달 보트로 붐비고, 겨울엔 조용합니다.|Busy in summer with kayaks and pedal boats on the Semois, quiet in winter.',
      stay=centre('스무아 강가 시내', 'Town centre by the Semois', 'Bouillon', '성과 박물관이 걸어서 닿습니다.', 'The castle and the museums are on foot.'),
      routes=R(('namur', 'bouillon', 'mixed', 139, {'n': '리브라몽까지 기차, 8번 버스|train to Libramont, then bus 8'})),
      transit=walk('작은 도시라 걸어서 다닙니다. 리브라몽역에서 8번 버스로 옵니다.', 'A small town to walk; come by bus 8 from Libramont station.', ('walk', 'bus', 'train')),
      daytrips=[]),
]

GROUPS = """    cityIds: ['brussels', 'bruges', 'ostend', 'damme', 'ypres', 'kortrijk', 'ghent', 'antwerp', 'mechelen', 'lier', 'leuven', 'hasselt', 'tongeren', 'waterloo', 'mons', 'tournai', 'namur', 'dinant', 'han-sur-lesse', 'liege', 'spa', 'durbuy', 'la-roche-en-ardenne', 'bastogne', 'bouillon'],
    cityGroups: [
      { title: { ko: '브뤼셀 수도권', en: 'Brussels-Capital Region' }, cityIds: ['brussels'] },
      { title: { ko: '플랑드르', en: 'Flanders' }, cityIds: ['bruges', 'ostend', 'damme', 'ypres', 'kortrijk', 'ghent', 'antwerp', 'mechelen', 'lier', 'leuven', 'hasselt', 'tongeren'] },
      { title: { ko: '왈롱', en: 'Wallonia' }, cityIds: ['waterloo', 'mons', 'tournai', 'namur', 'dinant', 'han-sur-lesse', 'liege', 'spa', 'durbuy', 'la-roche-en-ardenne', 'bastogne', 'bouillon'] },
    ],
"""


def fix_groups():
    s = rd('countries.ts')
    i = s.index("    id: 'be',")
    a = s.index('    cityIds: [', i)
    b = s.index('    ],\n', s.index('    cityGroups: [\n', a)) + len('    ],\n')
    assert "'waterloo'" in s[a:b] and "id: 'nl'" not in s[a:b]
    wr('countries.ts', s[:a] + GROUPS + s[b:])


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
