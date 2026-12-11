#!/usr/bin/env python3
"""Italy batch 2 (2026-12-11, user approved): 14 towns filling thin regions — L'Aquila and Sulmona (new Abruzzo group),
Termoli (new Molise group), Ascoli Piceno and Loreto (Marche), Aquileia (Friuli), Reggio Calabria and Scilla
(Calabria), Maratea (Basilicata), Bosa (Sardinia), Viterbo (Lazio), Alba (Piedmont; turin-h12 Barolo moves there),
Rimini (Emilia-Romagna) and Bassano del Grappa (Veneto). Groups keep the ISTAT region order with Lazio first; Abruzzo
and Molise go after Marche.

Sources: English and Italian Wikipedia (Fontana delle 99 Cannelle 1272; Collemaggio, Celestine V crowned 1294, Perdonanza
on UNESCO's intangible list 2019, basilica reopened 2017 after the 2009 earthquake; Sulmona aqueduct 1256 and confetti;
Termoli Swabian castle and the Rejecelle lane; Aquileia basilica mosaic floor, UNESCO 1998; Riace Bronzes in Reggio's
National Archaeological Museum; Maratea Christ the Redeemer 21 m, 1965; Bosa Malaspina castle and Sas Conzas tanneries;
Viterbo Palace of the Popes and the 1268–71 conclave; Rimini Ponte di Tiberio AD 21 and Arch of Augustus 27 BC, Tempio
Malatestiano by Alberti; Bassano Ponte degli Alpini on Palladio's 1569 design). Hours marked to check locally; travel
times are the usual Trenitalia and regional bus times. Run once."""
import re

import add_daytrip_places3 as T
from add_daytrip_places import rd, wr
from add_daytrip_places3 import trip, village
from add_fr_b1_cities import H, add_trip
from add_de_b1_cities import centre
import add_es_b1_cities as ES
from add_it_b1_cities import R, C, walk, hubs, FREE, CHECK, DAY, FCO, NAP, VCE, TRS

PSR = "['Abruzzo (PSR)', '아브루초 공항 (PSR)', '페스카라|Pescara']"
AOI = "['Ancona Falconara (AOI)', '안코나 공항 (AOI)', '안코나|Ancona']"
REG = "['Reggio Calabria (REG)', '레조칼라브리아 공항 (REG)', '시내 남쪽|south of the city']"
AHO = "['Alghero Fertilia (AHO)', '알게로 공항 (AHO)', '알게로|Alghero']"
TRN = "['Torino Caselle (TRN)', '토리노 공항 (TRN)', '토리노|Turin']"
RMI = "['Rimini Federico Fellini (RMI)', '리미니 공항 (RMI)', '시내 남쪽|south of the city']"
TSF = "['Treviso Canova (TSF)', '트레비소 공항 (TSF)', '트레비소|Treviso']"
SUF = "['Lamezia Terme (SUF)', '라메치아 테르메 공항 (SUF)', '칼라브리아|Calabria']"
LA, PI, MA, AB, MO, FV, CL, BA, SA, ER, VE = ('라치오', '피에몬테', '마르케', None, None, '프리울리베네치아줄리아', '칼라브리아', '바실리카타', '사르데냐', '에밀리아로마냐', '베네토')

CITIES = [
    # ——— Lazio ———
    C(id='viterbo', after='civita-di-bagnoregio', group_title=LA, ko='비테르보', en='Viterbo', native='Viterbo', lat=42.4207, lng=12.1077,
      blurb=['로마 북쪽의 중세 성벽 도시로, 13세기 교황들이 머문 ‘교황의 도시’입니다. 회색 응회암 집들이 이어지는 산 펠레그리노 구역과 온천이 있습니다.',
             'A walled medieval town north of Rome, the “city of the popes” where the papacy sat in the 13th century, with the grey-tuff lanes of San Pellegrino and hot springs.'],
      highlights=[
          H('교황 궁전', 'Palace of the Popes', '13세기 교황청이 머문 궁전으로, 1268~71년 역사상 가장 긴 교황 선출 회의(콘클라베)가 열린 곳입니다. 아치가 이어진 로지아가 유명합니다.', 'The 13th-century palace where the papacy resided and the longest conclave in history was held in 1268–71, famous for its arcaded loggia.', 'Palazzo dei Papi Viterbo',
            min=45, max=60, n=CHECK),
          H('산 펠레그리노 구역', 'San Pellegrino quarter', '바깥 계단과 아치가 붙은 응회암 집들이 그대로 남은 중세 구역입니다.', 'A medieval quarter of tuff houses with outside stairways and arches, almost unchanged.', 'Quartiere San Pellegrino Viterbo',
            min=45, max=60, b='no', n=FREE),
          H('교황의 온천', 'Terme dei Papi', '시내 서쪽의 온천으로, 넓은 야외 온천 수영장이 있습니다.', 'A thermal spa west of town with a large open-air hot pool.', 'Terme dei Papi Viterbo',
            min=120, max=180, n='시내에서 버스나 택시로 약 10분입니다. ' + CHECK.split('|')[0] + '|About 10 min by bus or taxi from town. ' + CHECK.split('|')[1]),
          H('빌라 란테', 'Villa Lante', '바냐이아 마을의 16세기 르네상스 정원으로, 물길과 분수가 계단식 정원을 따라 흐릅니다.', 'A 16th-century Renaissance garden in Bagnaia, with water channels and fountains running down its terraces.', 'Villa Lante Bagnaia',
            min=60, max=90, group=DAY, n='시내에서 버스로 약 15분입니다.|About 15 min by bus from town.'),
      ],
      hubs=hubs([FCO], ["['Viterbo (Riello)', '비테르보 버스터미널', '코트랄 버스|Cotral buses']"], ["['Viterbo Porta Romana', '비테르보 포르타 로마나역', '로마행 지역 열차|regional trains to Rome']"]),
      itinerary={'days': [['', 1, 2, 3]], 'trips': [['빌라 란테|Villa Lante', 4]]},
      season='봄·가을이 좋고, 9월 3일 밤엔 거대한 탑을 메고 도는 ‘산타 로사의 기계’ 행렬이 열립니다.|Spring and autumn are best; on the night of 3 September a towering illuminated “Macchina di Santa Rosa” is carried through town.',
      stay=centre('구시가', 'Old town', 'Viterbo', '산 로렌초 광장과 플레비시토 광장 사이로, 교황 궁전과 산 펠레그리노가 걸어서 닿습니다.', 'Between Piazza San Lorenzo and Piazza del Plebiscito, with the papal palace and San Pellegrino on foot.'),
      routes=R(('rome', 'viterbo', 'train', 110, {'n': 'FL3 지역 열차|FL3 regional train'})),
      transit=walk('구시가는 걸어서 다니고, 온천과 빌라 란테는 버스로 갑니다.', 'Walk the old town; buses run to the spa and Villa Lante.', ('walk', 'bus', 'taxi')),
      daytrips=[('rome', trip('viterbo', '기차로 약 1시간 50분. 교황 궁전과 중세 산 펠레그리노 구역을 봅니다.|About 1 hr 50 by train: the Palace of the Popes and the medieval San Pellegrino quarter.'))]),
    # ——— Piedmont ———
    C(id='alba', after='turin', group_title=PI, ko='알바', en='Alba', native='Alba', lat=44.7009, lng=8.0353,
      blurb=['랑게 와인 언덕의 중심 도시로, 흰 송로버섯과 바롤로·바르바레스코 와인의 고장입니다. 중세 탑들이 남은 구시가가 있고, 포도밭 언덕은 유네스코 세계유산입니다.',
             'The capital of the Langhe wine hills, home of the white truffle and of Barolo and Barbaresco wines, with medieval towers in its old town; the vineyard hills are a UNESCO World Heritage Site.'],
      highlights=[
          H('구시가와 중세 탑', 'Old town & medieval towers', '비토리오 에마누엘레 거리를 따라 붉은 벽돌 탑들이 남은 구시가로, 송로버섯과 와인 가게가 늘어서 있습니다.', 'The old town along Via Vittorio Emanuele, with red-brick tower houses and shops of truffles and wine.', 'Via Vittorio Emanuele Alba',
            min=60, max=90, b='no', n=FREE),
          H('산 로렌초 대성당', 'Alba Cathedral (San Lorenzo)', '구시가 중심 리소르지멘토 광장의 대성당으로, 나무 조각 성가대석이 아름답습니다.', 'The cathedral on Piazza Risorgimento at the heart of the old town, with a finely carved wooden choir.', 'Duomo di Alba',
            min=20, max=30, b='no'),
          H('바롤로와 랑게 와인 언덕', 'Barolo & the Langhe wine hills', '바롤로 마을 성의 와인 박물관과 언덕 위 포도밭, 와이너리 시음을 즐깁니다.', 'The wine museum in Barolo castle, hilltop vineyards and winery tastings.', 'Castello Falletti Barolo',
            min=240, max=360, group=DAY, b='rec', n='알바에서 차로 약 25분이고, 버스는 드뭅니다.|About 25 min by car from Alba; buses are rare.'),
      ],
      hubs=hubs([TRN], ["['Alba (Piazza Medford)', '알바 버스 정류장', '토리노·쿠네오행 버스|buses to Turin and Cuneo']"], ["['Alba', '알바역', '브라를 거쳐 토리노로|to Turin via Bra']"]),
      itinerary={'days': [['', 1, 2]], 'trips': [['바롤로|Barolo', 3]]},
      season='10~11월 흰 송로버섯 축제와 포도 수확철이 가장 좋습니다. 겨울엔 안개가 잦습니다.|October–November for the white truffle fair and the harvest; winter is often foggy.',
      stay=centre('구시가', 'Old town', 'Alba', '리소르지멘토 광장 주변으로, 식당과 와인 바가 걸어서 닿습니다.', 'Around Piazza Risorgimento, with restaurants and wine bars on foot.'),
      routes=R(('turin', 'alba', 'train', 75, {'n': '브라에서 갈아타기도 함|sometimes with a change at Bra'})),
      transit=walk('구시가는 걸어서 다니고, 와이너리는 차나 투어가 편합니다.', 'Walk the old town; a car or tour is easiest for the wineries.', ('walk', 'bus', 'taxi')),
      daytrips=[('turin', trip('alba', '기차로 약 1시간 15분. 송로버섯의 도시 알바와 바롤로 와인 언덕을 찾습니다.|About 1 hr 15 by train: Alba, the truffle town, and the Barolo wine hills.'))]),
    # ——— Veneto ———
    C(id='bassano-del-grappa', after='treviso', group_title=VE, ko='바사노델그라파', en='Bassano del Grappa', native='Bassano del Grappa', lat=45.7667, lng=11.7342,
      blurb=['그라파산 기슭 브렌타강 가의 도시로, 팔라디오가 설계한 나무 다리와 그라파(포도 찌꺼기 증류주)로 유명합니다.',
             'A town on the Brenta river at the foot of Monte Grappa, famous for its Palladio-designed wooden bridge and for grappa.'],
      highlights=[
          H('알피니 다리', 'Ponte degli Alpini (Ponte Vecchio)', '1569년 팔라디오의 설계를 따른 지붕 덮인 나무 다리로, 전쟁과 홍수 뒤 같은 모양으로 다시 지어졌습니다.', 'The covered wooden bridge built to Palladio’s 1569 design, rebuilt in the same form after wars and floods.', 'Ponte degli Alpini Bassano del Grappa',
            min=20, max=30, b='no', n=FREE),
          H('폴리 그라파 박물관', 'Poli Grappa Museum', '다리 옆의 그라파 박물관으로, 증류 도구와 역사를 보고 시음할 수 있습니다.', 'A grappa museum beside the bridge, with stills and history, and tastings.', 'Poli Museo della Grappa Bassano del Grappa',
            min=30, max=45, n=CHECK),
          H('리베르타 광장과 구시가', 'Piazza della Libertà & old town', '프레스코 그려진 집들과 회랑이 둘러싼 광장 두 곳이 이어지는 구시가입니다.', 'The old town of two linked squares framed by frescoed houses and arcades.', 'Piazza della Libertà Bassano del Grappa',
            min=30, max=45, b='no', n=FREE),
          H('마로스티카', 'Marostica', '성벽에 둘러싸인 이웃 마을로, 광장 바닥에 체스판이 그려져 있고 2년마다 9월에 사람이 말이 되는 체스 경기가 열립니다.', 'The walled neighbouring town whose square is paved as a chessboard; every other September a game is played with living pieces.', 'Piazza Castello Marostica',
            min=120, max=180, group=DAY, n='바사노에서 버스로 약 20분입니다.|About 20 min by bus from Bassano.'),
      ],
      hubs=hubs([VCE, TSF], ["['Bassano del Grappa (autostazione)', '바사노 버스터미널']"], ["['Bassano del Grappa', '바사노델그라파역', '베네치아·파도바행 지역 열차|regional trains to Venice and Padua']"]),
      itinerary={'days': [['', 1, 3, 2]], 'trips': [['마로스티카|Marostica', 4]]},
      season='봄·가을이 좋습니다. 봄엔 하얀 아스파라거스 철이 옵니다.|Spring and autumn are best; spring brings the local white asparagus.',
      stay=village('파도바', 'Padua', 'Padova', '기차로 약 1시간입니다.', 'About 1 hr by train.', '바사노', 'Bassano'),
      routes=R(('venice', 'bassano-del-grappa', 'train', 70, None), ('padua', 'bassano-del-grappa', 'train', 60, None)),
      transit=walk('시내는 걸어서 다닙니다.', 'Walk around town.', ('walk', 'bus')),
      daytrips=[('venice', trip('bassano-del-grappa', '기차로 약 1시간 10분. 팔라디오의 나무 다리와 그라파의 도시를 봅니다.|About 1 hr 10 by train: Palladio’s wooden bridge and the home of grappa.')),
                ('padua', trip('bassano-del-grappa', '기차로 약 1시간. 알피니 다리와 그라파 박물관을 봅니다.|About 1 hr by train: the Ponte degli Alpini and the grappa museum.'))]),
    # ——— Friuli-Venezia Giulia ———
    C(id='aquileia', after='udine', group_title=FV, ko='아퀼레이아', en='Aquileia', native='Aquileia', lat=45.7695, lng=13.3700,
      blurb=['로마 제국의 큰 항구 도시였던 작은 마을로, 대성당 바닥을 덮은 4세기 모자이크와 로마 유적이 유네스코 세계유산입니다.',
             'Now a small village, once one of the great port cities of the Roman Empire; the 4th-century mosaic floor of its basilica and the Roman ruins are a UNESCO World Heritage Site.'],
      highlights=[
          H('아퀼레이아 대성당', 'Basilica of Aquileia', '바닥 전체를 덮은 4세기 초기 그리스도교 모자이크가 유리 통로 아래로 보이는 대성당으로, 지하 묘소와 종탑도 있습니다.', 'The basilica whose whole floor is a 4th-century early Christian mosaic, seen from glass walkways, with crypts and a bell tower.', 'Basilica di Aquileia',
            min=60, max=90, n='성당은 무료이고, 지하 묘소와 종탑은 유료입니다.|The church is free; the crypts and bell tower charge a fee.'),
          H('로마 포룸과 강 항구', 'Roman forum & river port', '옛 포룸의 기둥들과 강가 항구의 돌 부두가 들판에 남아 있습니다.', 'Columns of the old forum and the stone quays of the river port stand in open fields.', 'Porto fluviale romano Aquileia',
            min=45, max=60, b='no', n=FREE),
          H('국립 고고학 박물관', 'National Archaeological Museum', '아퀼레이아에서 나온 조각과 모자이크, 호박 장신구를 전시합니다.', 'Sculpture, mosaics and amber jewellery found at Aquileia.', 'Museo Archeologico Nazionale di Aquileia',
            min=60, max=90, n=CHECK),
      ],
      hubs=hubs([TRS], ["['Aquileia', '아퀼레이아 버스 정류장', '우디네·그라도행 버스|buses to Udine and Grado']"], ["['Cervignano-Aquileia-Grado', '체르비냐노역', '버스로 약 15분|about 15 min by bus']"]),
      itinerary={'days': [['', 1, 2, 3]]},
      season='봄·가을이 좋습니다. 여름엔 근처 그라도 해변과 함께 다녀오기 좋습니다.|Spring and autumn are best; in summer pair it with the beaches of nearby Grado.',
      stay=village('우디네', 'Udine', 'Udine', '버스로 약 1시간입니다.', 'About 1 hr by bus.', '아퀼레이아', 'Aquileia'),
      routes=R(('udine', 'aquileia', 'bus', 60, None), ('trieste', 'aquileia', 'mixed', 75, {'n': '체르비냐노까지 기차 후 버스|train to Cervignano, then bus'})),
      transit=walk('마을과 유적은 걸어서 다닙니다.', 'Walk the village and the ruins.', ('walk', 'bike')),
      daytrips=[('udine', trip('aquileia', '버스로 약 1시간. 대성당의 4세기 모자이크와 로마 유적을 봅니다.|About 1 hr by bus: the basilica’s 4th-century mosaics and the Roman ruins.')),
                ('trieste', trip('aquileia', '기차와 버스로 약 1시간 15분. 로마 항구 도시의 유적과 대성당 모자이크를 봅니다.|About 1 hr 15 by train and bus: the Roman port ruins and the basilica mosaics.'))]),
    # ——— Emilia-Romagna ———
    C(id='rimini', after='ravenna', group_title=ER, ko='리미니', en='Rimini', native='Rimini', lat=44.0594, lng=12.5683,
      blurb=['아드리아해의 큰 해변 휴양지이자 로마 시대부터 이어진 도시로, 2천 년 된 티베리우스 다리와 아우구스투스 개선문, 펠리니의 고향으로 유명합니다.',
             'A big Adriatic beach resort that is also a Roman city, with the 2,000-year-old Bridge of Tiberius and Arch of Augustus — and the hometown of Federico Fellini.'],
      highlights=[
          H('티베리우스 다리', 'Bridge of Tiberius', '서기 21년에 완성된 다섯 아치의 돌다리로, 지금도 사람과 차가 건넙니다.', 'A five-arched stone bridge completed in AD 21, still crossed by people and cars.', 'Ponte di Tiberio Rimini',
            min=15, max=20, b='no', n=FREE),
          H('아우구스투스 개선문', 'Arch of Augustus', '기원전 27년에 세운 로마 개선문으로, 이탈리아에 남은 가장 오래된 개선문으로 꼽힙니다.', 'A Roman arch raised in 27 BC, counted among the oldest surviving in Italy.', 'Arco di Augusto Rimini',
            min=10, max=15, b='no', n=FREE),
          H('말라테스타 신전', 'Tempio Malatestiano', '건축가 알베르티가 로마 개선문 모양으로 정면을 다시 꾸민 대성당으로, 르네상스 건축의 걸작입니다.', 'The cathedral whose front Alberti redesigned as a Roman triumphal arch, a Renaissance masterpiece.', 'Tempio Malatestiano Rimini',
            min=20, max=30, b='no'),
          H('펠리니 박물관', 'Fellini Museum', '영화감독 펠리니의 고향에 세운 박물관으로, 시스몬도 성과 풀고르 궁전, 광장에 나뉘어 있습니다.', 'A museum to the film director in his hometown, spread over Castel Sismondo, the Palazzo del Fulgor and the square between.', 'Fellini Museum Rimini',
            min=60, max=90, n=CHECK),
      ],
      hubs=hubs([RMI], None, ["['Rimini', '리미니역', '구시가와 해변 사이|between the old town and the beach']"]),
      itinerary={'days': [['', 2, 3, 4, 1]]},
      season='6~8월이 해변 철이고 무척 붐빕니다. 구시가 구경은 봄·가을이 좋습니다.|June–August is beach season and very busy; spring and autumn suit the old town.',
      stay=[('마리나 첸트로', 'Marina Centro', 'Marina Centro Rimini', '처음 가는 여행에 추천|Best for a first visit', '역에서 해변 쪽 동네로, 해변과 구시가가 모두 걸어서 닿습니다.|The district between the station and the beach, with both the sea and the old town on foot.'),
            ('구시가', 'Old town', 'Centro storico Rimini', '조용한 숙소|For a quieter stay', '로마 유적과 식당 사이의 조용한 동네입니다.|A quieter area among the Roman monuments and restaurants.')],
      routes=R(('bologna', 'rimini', 'train', 60, None)),
      transit=walk('구시가와 해변은 걸어서 다니고, 해안을 따라 버스가 다닙니다.', 'Walk the old town and beach; buses run along the coast.', ('walk', 'bus', 'bike')),
      daytrips=[('bologna', trip('rimini', '기차로 약 1시간. 로마 다리와 개선문, 아드리아해 해변을 봅니다.|About 1 hr by train: the Roman bridge and arch, and the Adriatic beach.'))]),
    # ——— Marche ———
    C(id='ascoli-piceno', after='urbino', group_title=MA, ko='아스콜리피체노', en='Ascoli Piceno', native='Ascoli Piceno', lat=42.8540, lng=13.5745,
      blurb=['하얀 트래버틴 석재로 지은 마르케 남쪽의 도시로, 이탈리아에서 가장 아름다운 광장 가운데 하나로 꼽히는 포폴로 광장과 올리브 튀김의 고장입니다.',
             'A town in southern Marche built of pale travertine, with one of Italy’s loveliest squares, the Piazza del Popolo, and home of fried stuffed olives.'],
      highlights=[
          H('포폴로 광장', 'Piazza del Popolo', '트래버틴 바닥과 회랑, 고딕 성당이 둘러싼 광장으로, 저녁이면 반짝이는 듯 빛납니다.', 'A square of travertine paving, arcades and a Gothic church that seems to glow in the evening light.', 'Piazza del Popolo Ascoli Piceno',
            min=30, max=45, b='no', n=FREE),
          H('카페 멜레티', 'Caffè Meletti', '포폴로 광장의 1907년 아르누보 카페로, 아니스 술 ‘아니세타 멜레티’로 유명합니다.', 'The 1907 Art Nouveau café on the Piazza del Popolo, famous for its anisette.', 'Caffè Meletti Ascoli Piceno',
            min=20, max=30, b='no'),
          H('아렝고 광장과 대성당', 'Piazza Arringo & Cathedral', '도시에서 가장 오래된 광장으로, 대성당 안에 카를로 크리벨리의 제단화가 있습니다.', 'The town’s oldest square; the cathedral holds an altarpiece by Carlo Crivelli.', 'Cattedrale di Sant’Emidio Ascoli Piceno',
            min=30, max=45, b='no'),
          H('솔레스타 로마 다리', 'Ponte di Solestà', '트론토강 위 아우구스투스 시대의 아치 하나짜리 로마 다리입니다.', 'A single-arched Roman bridge of Augustus’s time over the Tronto.', 'Ponte di Solestà Ascoli Piceno',
            min=15, max=20, b='no', n=FREE),
      ],
      hubs=hubs([PSR, AOI], ["['Ascoli Piceno (Viale de Gasperi)', '아스콜리 버스 정류장', '로마행 장거리 버스|long-distance buses to Rome']"], ["['Ascoli Piceno', '아스콜리피체노역', '산베네데토행 지선|branch line to San Benedetto']"]),
      itinerary={'days': [['', 1, 2, 3, 4]]},
      season='봄·가을이 좋고, 8월 첫 일요일엔 중세 마상 경기 ‘퀸타나’가 열립니다.|Spring and autumn are best; the medieval Quintana joust is held on the first Sunday of August.',
      stay=centre('구시가', 'Old town', 'Ascoli Piceno', '포폴로 광장 주변으로, 볼거리와 식당이 모두 걸어서 닿습니다.', 'Around the Piazza del Popolo, with sights and restaurants on foot.'),
      routes=R(('rome', 'ascoli-piceno', 'bus', 180, None)),
      transit=walk('구시가는 걸어서 다닙니다.', 'Walk the old town.', ('walk',)),
      daytrips=[]),
    C(id='loreto', after='ascoli-piceno', group_title=MA, ko='로레토', en='Loreto', native='Loreto', lat=43.4405, lng=13.6100,
      blurb=['아드리아해가 내려다보이는 언덕 위 순례 도시로, 성모 마리아의 집이라 전해지는 ‘산타 카사’를 모신 대성당이 있습니다.',
             'A pilgrimage town on a hill above the Adriatic, its basilica built around the Santa Casa, said to be the house of the Virgin Mary.'],
      highlights=[
          H('산타 카사 대성당', 'Basilica of the Holy House', '르네상스 대성당 한가운데 대리석 조각으로 감싼 작은 집 ‘산타 카사’가 있습니다.', 'At the heart of the Renaissance basilica stands the small house of the Santa Casa, sheathed in carved marble.', 'Basilica della Santa Casa Loreto',
            min=45, max=60, b='no'),
          H('마돈나 광장', 'Piazza della Madonna', '대성당 앞 광장으로, 회랑이 둘린 사도 궁전과 바로크 분수가 있습니다.', 'The square before the basilica, with the arcaded Apostolic Palace and a Baroque fountain.', 'Piazza della Madonna Loreto',
            min=20, max=30, b='no', n=FREE),
          H('성벽 산책로', 'City walls', '16세기 성벽 위를 걸으며 아드리아해와 코네로산을 내려다봅니다.', 'Walk the 16th-century walls looking out to the Adriatic and Monte Conero.', 'Bastione Sangallo Loreto',
            min=30, max=45, b='no', n=FREE),
      ],
      hubs=hubs([AOI], None, ["['Loreto', '로레토역', '언덕 아래 · 버스나 걸어서 약 25분|below the hill; bus or about 25 min on foot']"]),
      itinerary={'days': [['', 1, 2, 3]]},
      season='일 년 내내 순례객이 찾고, 12월 9~10일 밤엔 불을 피우는 ‘베누타’ 축제가 열립니다.|Pilgrims come all year; bonfires mark the Venuta on the night of 9–10 December.',
      stay=village('리미니', 'Rimini', 'Rimini', '기차로 약 1시간 30분입니다.', 'About 1 hr 30 by train.', '로레토', 'Loreto'),
      routes=R(('rimini', 'loreto', 'train', 90, {'n': '안코나에서 갈아타기도 함|sometimes with a change at Ancona'})),
      transit=walk('언덕 위 마을은 걸어서 다니고, 역에서는 버스가 다닙니다.', 'Walk the hilltop town; buses run up from the station.', ('walk', 'bus')),
      daytrips=[('rimini', trip('loreto', '기차로 약 1시간 30분. 산타 카사 대성당과 아드리아해 전망을 봅니다.|About 1 hr 30 by train: the Basilica of the Holy House and Adriatic views.'))]),
    # ——— Abruzzo (new group) ———
    C(id='l-aquila', after='loreto', group_title=AB, ko='라퀼라', en='L’Aquila', native="L'Aquila", lat=42.3498, lng=13.3995,
      blurb=['그란사소산 아래 아브루초주의 주도로, 2009년 지진 뒤 다시 일어선 도시입니다. 99개 물줄기 분수와 교황 첼레스티노 5세가 즉위한 콜레마조 대성당이 있습니다.',
             'The capital of Abruzzo beneath the Gran Sasso, rebuilt after the 2009 earthquake, with the fountain of 99 spouts and the basilica of Collemaggio where Pope Celestine V was crowned.'],
      highlights=[
          H('99개 물줄기 분수', 'Fountain of the 99 Spouts', '1272년에 만든 분수로, 돌 얼굴 99개에서 물이 흘러나옵니다.', 'A fountain of 1272 where water pours from 99 carved stone masks.', 'Fontana delle 99 Cannelle L’Aquila',
            min=20, max=30, b='no', n=FREE),
          H('콜레마조 대성당', 'Basilica of Santa Maria di Collemaggio', '분홍과 흰 돌로 무늬를 낸 정면의 성당으로, 1294년 첼레스티노 5세가 교황에 오른 곳입니다. 2009년 지진 뒤 복원해 2017년 다시 열었습니다.', 'The church with a pink-and-white patterned front where Celestine V was crowned pope in 1294, restored and reopened in 2017 after the 2009 earthquake.', 'Basilica di Santa Maria di Collemaggio',
            min=30, max=45, b='no'),
          H('스페인 요새', 'Spanish Fort', '16세기 스페인 총독이 지은 거대한 별 모양 요새입니다.', 'The huge star-shaped fortress built by the Spanish viceroy in the 16th century.', 'Forte Spagnolo L’Aquila',
            min=30, max=45, n='복원 공사로 안에 들어가지 못할 때가 있어 현지에서 확인하세요.|Restoration work can close the interior; check locally.'),
          H('그란사소와 캄포 임페라토레', 'Gran Sasso & Campo Imperatore', '아펜니노 산맥의 최고봉 아래 펼쳐진 높은 고원으로, 케이블카로 올라갑니다.', 'A high plateau beneath the highest peak of the Apennines, reached by cable car.', 'Campo Imperatore',
            min=240, max=360, group=DAY, n='케이블카는 시내에서 차로 약 25분 거리이며, 바람과 눈에 따라 운행이 바뀝니다.|The cable car base is about 25 min by car from town; service depends on wind and snow.'),
      ],
      hubs=hubs([PSR, FCO], ["['L’Aquila (Terminal Collemaggio)', '라퀼라 버스터미널', '로마행 버스|buses to Rome']"], ["['L’Aquila', '라퀼라역', '술모나행 지역 열차|regional trains to Sulmona']"]),
      itinerary={'days': [['', 1, 2, 3]], 'trips': [['그란사소|Gran Sasso', 4]]},
      season='여름엔 선선하고 겨울엔 눈이 많습니다. 8월 말 ‘페르도난차’ 축제 때 콜레마조 성당의 성스러운 문이 열립니다.|Cool in summer and snowy in winter; at the end of August the Perdonanza opens Collemaggio’s holy door.',
      stay=centre('구시가', 'Old town', "L'Aquila", '코르소 비토리오 에마누엘레 주변으로, 복원된 광장과 식당이 걸어서 닿습니다.', 'Around Corso Vittorio Emanuele, with the restored squares and restaurants on foot.'),
      routes=R(('rome', 'l-aquila', 'bus', 105, None)),
      transit=walk('구시가는 걸어서 다니고, 버스로 콜레마조와 역을 잇습니다.', 'Walk the old town; buses link Collemaggio and the station.', ('walk', 'bus', 'taxi')),
      daytrips=[('rome', trip('l-aquila', '버스로 약 1시간 45분. 지진 뒤 다시 일어선 아브루초의 주도와 99개 물줄기 분수를 봅니다.|About 1 hr 45 by bus: Abruzzo’s rebuilt capital and its fountain of 99 spouts.'))]),
    C(id='sulmona', after='l-aquila', group_title=AB, ko='술모나', en='Sulmona', native='Sulmona', lat=42.0479, lng=13.9262,
      blurb=['산에 둘러싸인 분지의 작은 도시로, 시인 오비디우스가 태어난 곳이며 설탕 입힌 아몬드 ‘콘페티’로 유명합니다. 광장을 가로지르는 중세 수도교가 있습니다.',
             'A small town in a mountain basin, birthplace of the poet Ovid and famous for confetti, sugared almonds, with a medieval aqueduct crossing its main square.'],
      highlights=[
          H('가리발디 광장과 중세 수도교', 'Piazza Garibaldi & medieval aqueduct', '1256년에 지은 아치 수도교가 지나는 넓은 광장으로, 주말엔 시장이 섭니다.', 'A broad square crossed by the arched aqueduct of 1256, with a market at weekends.', 'Acquedotto medievale Sulmona',
            min=20, max=30, b='no', n=FREE),
          H('안눈치아타 성당과 궁전', 'Santissima Annunziata', '고딕과 르네상스가 섞인 궁전과 바로크 성당이 나란히 선 도시의 상징입니다.', 'The town’s emblem: a Gothic-Renaissance palace beside a Baroque church.', 'Complesso della Santissima Annunziata Sulmona',
            min=30, max=45, n=CHECK),
          H('콘페티 박물관', 'Confetti museum (Pelino)', '1783년부터 이어진 콘페티 공장의 박물관으로, 옛 도구를 보고 콘페티를 삽니다.', 'The museum of a confetti maker going back to 1783, with old machinery and a shop.', 'Museo dell’Arte e della Tecnologia Confettiera Pelino Sulmona',
            min=30, max=45, n=CHECK),
      ],
      hubs=hubs([PSR], ["['Sulmona (Piazza Capograssi)', '술모나 버스 정류장']"], ["['Sulmona', '술모나역', '라퀼라·페스카라·로마행|trains to L’Aquila, Pescara and Rome']"]),
      itinerary={'days': [['', 1, 2, 3]]},
      season='봄·가을이 좋고, 부활절 일요일엔 성모가 달려가는 ‘마돈나 케 스칩파’ 행사가 열립니다.|Spring and autumn are best; on Easter Sunday the Madonna “runs” across the square in the Madonna che scappa.',
      stay=village('라퀼라', 'L’Aquila', "L'Aquila", '기차로 약 1시간 10분입니다.', 'About 1 hr 10 by train.', '술모나', 'Sulmona'),
      routes=R(('l-aquila', 'sulmona', 'train', 70, None)),
      transit=walk('시내는 걸어서 다닙니다.', 'Walk around town.', ('walk',)),
      daytrips=[('l-aquila', trip('sulmona', '기차로 약 1시간 10분. 중세 수도교의 광장과 콘페티 가게를 찾습니다.|About 1 hr 10 by train: the aqueduct square and the confetti shops.'))]),
    # ——— Molise (new group) ———
    C(id='termoli', after='sulmona', group_title=MO, ko='테르몰리', en='Termoli', native='Termoli', lat=42.0004, lng=14.9951,
      blurb=['아드리아해로 튀어나온 바위 위 성벽 마을의 항구 도시로, 몰리세주의 바다 관문입니다. 슈바벤 성과 좁은 골목, 해안의 나무 고기잡이 장치 ‘트라부코’가 있습니다.',
             'A harbour town whose walled old quarter sits on a rock jutting into the Adriatic — Molise’s gateway to the sea, with a Swabian castle, tight lanes and wooden trabucco fishing platforms.'],
      highlights=[
          H('슈바벤 성', 'Swabian Castle', '바다를 향한 13세기 성으로, 프리드리히 2세 시대에 다시 지었습니다.', 'A 13th-century castle facing the sea, rebuilt in the time of Frederick II.', 'Castello Svevo Termoli',
            min=20, max=30, n=CHECK),
          H('구시가와 레제첼레 골목', 'Old town & Vico della Rejecelle', '성벽 안 하얀 골목으로, 가장 좁은 골목 레제첼레와 바다 쪽 산책로가 있습니다.', 'White lanes inside the walls, including the famously narrow Rejecelle and a promenade above the sea.', 'Vico della Rejecelle Termoli',
            min=45, max=60, b='no', n=FREE),
          H('테르몰리 대성당', 'Termoli Cathedral', '구시가 꼭대기의 로마네스크 대성당입니다.', 'The Romanesque cathedral at the top of the old town.', 'Cattedrale di Termoli',
            min=15, max=20, b='no'),
          H('트레미티 제도', 'Tremiti Islands', '테르몰리에서 배로 가는 맑은 바다의 작은 섬들로, 중세 수도원 요새가 있습니다.', 'Small islands of clear sea reached by boat from Termoli, with a medieval fortified abbey.', 'Isole Tremiti',
            min=360, max=480, group=DAY, n='쾌속선으로 약 1시간이며, 겨울엔 배편이 적습니다.|About 1 hr by fast boat; few sailings in winter.'),
      ],
      hubs=hubs([PSR], ["['Termoli (Terminal bus)', '테르몰리 버스터미널']"], ["['Termoli', '테르몰리역', '아드리아해 본선 · 바리·볼로냐행|Adriatic main line to Bari and Bologna']"],
                ["['Porto di Termoli', '테르몰리 항구', '트레미티 제도행 배|boats to the Tremiti Islands']"]),
      itinerary={'days': [['', 2, 1, 3]], 'trips': [['트레미티 제도|Tremiti Islands', 4]]},
      season='6~9월이 바다와 섬 여행에 좋습니다. 겨울엔 트레미티행 배가 줄어듭니다.|June–September for the sea and the islands; winter sailings to the Tremiti are few.',
      stay=centre('구시가와 해변', 'Old town & beach', 'Termoli', '성벽 마을과 역 사이로, 항구와 해변이 걸어서 닿습니다.', 'Between the walled quarter and the station, with the harbour and beach on foot.'),
      routes=R(('bari', 'termoli', 'train', 120, None)),
      transit=walk('시내와 구시가는 걸어서 다닙니다.', 'Walk the town and old quarter.', ('walk', 'ferry')),
      daytrips=[]),
    # ——— Basilicata ———
    C(id='maratea', after='matera', group_title=BA, ko='마라테아', en='Maratea', native='Maratea', lat=39.9930, lng=15.7160,
      blurb=['바실리카타주가 티레니아해에 닿는 짧은 해안의 마을로, 산꼭대기의 21m 구세주 그리스도상과 절벽 해안, 작은 항구가 있습니다.',
             'The village on Basilicata’s short stretch of Tyrrhenian coast, with a 21 m statue of Christ the Redeemer on its peak, cliff-lined shores and a small harbour.'],
      highlights=[
          H('구세주 그리스도상', 'Statue of Christ the Redeemer', '1965년 산 비아조산 꼭대기에 세운 21m 대리석 조각상으로, 해안 전체가 내려다보입니다.', 'A 21 m marble statue raised on Monte San Biagio in 1965, overlooking the whole coast.', 'Statua del Cristo Redentore Maratea',
            min=45, max=60, b='no', n='구시가에서 꼬불꼬불한 산길로 차를 타고 오릅니다.|Reached by a winding mountain road from the village.'),
          H('마라테아 구시가', 'Maratea old village', '성당이 많기로 유명한 산비탈 마을로, 작은 광장과 골목이 이어집니다.', 'A hillside village famous for its many churches, with small squares and lanes.', 'Piazza Buraglia Maratea',
            min=45, max=60, b='no', n=FREE),
          H('마라테아 항구', 'Porto di Maratea', '색색의 배와 식당이 모인 작은 항구로, 해안 동굴 보트 투어가 출발합니다.', 'A small harbour of coloured boats and restaurants, where boat trips to the sea caves start.', 'Porto di Maratea',
            min=60, max=90, b='no'),
      ],
      hubs=hubs([NAP], None, ["['Maratea', '마라테아역', '나폴리·살레르노행 열차 · 마을까지 버스|trains to Naples and Salerno; bus to the village']"],
                ["['Porto di Maratea', '마라테아 항구', '해안 보트 투어|coastal boat trips']"]),
      itinerary={'days': [['', 2, 1, 3]]},
      season='6~9월이 바다에 좋고, 봄·가을엔 조용합니다. 대중교통이 적어 차가 편합니다.|June–September for the sea, quieter in spring and autumn; public transport is thin, so a car helps.',
      stay=centre('항구와 구시가', 'Harbour & old village', 'Maratea', '항구 쪽은 바다와 식당이, 구시가 쪽은 조용한 골목이 가깝습니다.', 'Stay by the harbour for the sea and restaurants, or in the old village for quiet lanes.'),
      routes=R(('naples', 'maratea', 'train', 150, None)),
      transit=walk('마을 사이를 버스나 차로 다닙니다.', 'Get between the hamlets by bus or car.', ('walk', 'bus', 'taxi')),
      daytrips=[]),
    # ——— Calabria ———
    C(id='reggio-calabria', after='tropea', group_title=CL, ko='레조칼라브리아', en='Reggio Calabria', native='Reggio Calabria', lat=38.1110, lng=15.6470,
      blurb=['이탈리아 장화 끝, 메시나 해협을 사이에 두고 시칠리아를 마주한 도시입니다. 고대 그리스 청동상 ‘리아체의 전사들’과 해협이 보이는 해안 산책로가 있습니다.',
             'The city at the toe of Italy’s boot, facing Sicily across the Strait of Messina, home of the ancient Greek Riace Bronzes and a seafront promenade over the strait.'],
      highlights=[
          H('국립 고고학 박물관 (리아체 청동상)', 'National Archaeological Museum (Riace Bronzes)', '1972년 바다에서 건진 기원전 5세기 그리스 청동 전사상 두 점, ‘리아체의 전사들’을 전시합니다.', 'Home of the Riace Bronzes, two 5th-century BC Greek warrior statues recovered from the sea in 1972.', 'Museo Archeologico Nazionale di Reggio Calabria',
            min=90, max=120, c='mon', n='월요일에 닫습니다.|Closed on Mondays.'),
          H('팔코마타 해안 산책로', 'Lungomare Falcomatà', '해협 건너 시칠리아와 에트나가 보이는 해안 산책로로, 해 질 녘이 아름답습니다.', 'A seafront promenade looking across the strait to Sicily and Etna, lovely at sunset.', 'Lungomare Falcomatà Reggio Calabria',
            min=45, max=60, b='no', n=FREE),
          H('레조 대성당', 'Reggio Cathedral', '1908년 지진 뒤 다시 지은 칼라브리아에서 가장 큰 성당입니다.', 'Calabria’s largest church, rebuilt after the 1908 earthquake.', 'Duomo di Reggio Calabria',
            min=20, max=30, b='no'),
          H('아라곤 성', 'Aragonese Castle', '시내 중심의 15세기 성으로, 두 개의 둥근 탑이 남아 있습니다.', 'The 15th-century castle in the city centre, with two round towers.', 'Castello Aragonese Reggio Calabria',
            min=30, max=45, n=CHECK),
      ],
      hubs=hubs([REG, SUF], None, ["['Reggio di Calabria Centrale', '레조칼라브리아 중앙역', '나폴리·로마행 열차|trains to Naples and Rome']"],
                ["['Porto di Reggio Calabria', '레조 항구', '메시나행 쾌속선|fast boats to Messina']"]),
      itinerary={'days': [['', 1, 3, 4, 2]]},
      season='봄·가을이 좋고 여름은 무척 덥습니다. 박물관은 일 년 내내 볼 만합니다.|Spring and autumn are best and summer is very hot; the museum is worth it any time.',
      stay=centre('해안 산책로 주변', 'Around the seafront', 'Reggio Calabria', '팔코마타 산책로와 가리발디 거리 사이로, 박물관과 식당이 걸어서 닿습니다.', 'Between the Lungomare and Corso Garibaldi, with the museum and restaurants on foot.'),
      routes=R(('naples', 'reggio-calabria', 'train', 290, None), ('tropea', 'reggio-calabria', 'train', 120, None)),
      transit=walk('시내는 걸어서 다니고, 버스가 역과 공항을 잇습니다. 메시나엔 배로 건넙니다.', 'Walk the centre; buses link the station and airport, and boats cross to Messina.', ('walk', 'bus', 'ferry')),
      daytrips=[]),
    C(id='scilla', after='reggio-calabria', group_title=CL, ko='실라', en='Scilla', native='Scilla', lat=38.2530, lng=15.7160,
      blurb=['메시나 해협 입구의 바위 곶 위 성과 어부 마을로, 신화 속 바다 괴물 스킬라의 무대입니다. 집들이 바다에 바로 붙은 키아넬레아 골목이 유명합니다.',
             'A castle and fishing village on a rocky headland at the mouth of the Strait of Messina, the home of the mythical sea monster Scylla, famous for the sea-lapped lanes of Chianalea.'],
      highlights=[
          H('루포 성', 'Castello Ruffo', '해협을 지키는 바위 곶 위의 성으로, 성벽에서 시칠리아가 마주 보입니다.', 'The castle on the headland guarding the strait, with Sicily across the water from its walls.', 'Castello Ruffo Scilla',
            min=30, max=45, n=CHECK),
          H('키아넬레아', 'Chianalea', '집들이 바다에 바로 붙어 선 어부 동네로, 골목 끝마다 작은 선착장이 있습니다.', 'The fishermen’s quarter where houses rise straight from the sea, each lane ending at a little landing.', 'Chianalea Scilla',
            min=45, max=60, b='no', n=FREE),
          H('마리나 그란데 해변', 'Marina Grande beach', '성 아래 서쪽으로 이어지는 모래 해변입니다.', 'The sandy beach stretching west below the castle.', 'Spiaggia di Marina Grande Scilla',
            min=60, max=120, b='no', n=FREE),
      ],
      hubs=hubs([REG], None, ["['Scilla', '실라역', '레조칼라브리아행 지역 열차|regional trains to Reggio Calabria']"]),
      itinerary={'days': [['', 1, 2, 3]]},
      season='6~9월이 바다에 좋고, 봄·가을엔 조용합니다.|June–September for the sea; quiet in spring and autumn.',
      stay=village('레조칼라브리아', 'Reggio Calabria', 'Reggio Calabria', '기차로 약 25분입니다.', 'About 25 min by train.', '실라', 'Scilla'),
      routes=R(('reggio-calabria', 'scilla', 'train', 25, None)),
      transit=walk('마을은 걸어서 다닙니다. 역에서 키아넬레아까지 내리막입니다.', 'Walk the village; it is downhill from the station to Chianalea.', ('walk',)),
      daytrips=[('reggio-calabria', trip('scilla', '기차로 약 25분. 해협의 성과 바다에 붙은 어부 마을 키아넬레아를 봅니다.|About 25 min by train: the castle on the strait and the sea-lapped fishing quarter of Chianalea.'))]),
    # ——— Sardinia ———
    C(id='bosa', after='alghero', group_title=SA, ko='보사', en='Bosa', native='Bosa', lat=40.2980, lng=8.4980,
      blurb=['사르데냐 서해안 테모강 가의 마을로, 언덕 위 말라스피나 성 아래 색색의 집들이 층층이 들어서 있습니다. 강가의 옛 가죽 공장과 말바시아 와인으로 알려졌습니다.',
             'A village on the Temo river on Sardinia’s west coast, its colourful houses stacked below the hilltop Malaspina castle, known for its old riverside tanneries and Malvasia wine.'],
      highlights=[
          H('말라스피나 성', 'Malaspina Castle (Serravalle)', '언덕 꼭대기의 12세기 성으로, 성벽에서 색색의 마을과 강, 바다가 내려다보입니다.', 'The 12th-century castle on the hilltop, with views over the colourful town, the river and the sea.', 'Castello Malaspina Bosa',
            min=45, max=60, n=CHECK),
          H('사 코스타 옛 동네', 'Sa Costa quarter', '성 아래 비탈에 파스텔색 집들이 계단처럼 이어진 옛 동네입니다.', 'The old quarter of pastel houses climbing the slope below the castle.', 'Sa Costa Bosa',
            min=45, max=60, b='no', n=FREE),
          H('테모강과 가죽 공장', 'Temo river & tanneries (Sas Conzas)', '강 건너편에 줄지어 선 옛 가죽 공장 건물로, 한 곳은 박물관입니다.', 'The row of old tannery buildings across the river, one of them now a museum.', 'Museo delle Conce Bosa',
            min=30, max=45, n=CHECK),
      ],
      hubs=hubs([AHO], ["['Bosa (Piazza Zanetti)', '보사 버스 정류장', '알게로·사사리행 버스|buses to Alghero and Sassari']"]),
      itinerary={'days': [['', 2, 1, 3]]},
      season='봄·가을이 좋고, 여름엔 보사 마리나 해변이 붐빕니다.|Spring and autumn are best; in summer the beach at Bosa Marina is busy.',
      stay=village('알게로', 'Alghero', 'Alghero', '버스로 약 1시간 15분이고, 해안 도로를 차로 가면 경치가 좋습니다.', 'About 1 hr 15 by bus; the coast road is a scenic drive.', '보사', 'Bosa'),
      routes=R(('alghero', 'bosa', 'bus', 75, None)),
      transit=walk('마을은 걸어서 다닙니다.', 'Walk the village.', ('walk', 'bus')),
      daytrips=[('alghero', trip('bosa', '버스로 약 1시간 15분. 강가의 색색 마을과 언덕 위 성을 봅니다.|About 1 hr 15 by bus: the colourful riverside town and its hilltop castle.'))]),
]

MOVED = {'turin-h12': 'alba-h3'}
ITIN = [("trips: [['베나리아 레알레|Venaria Reale', 11], ['바롤로|Barolo', 12]] },\n", "trips: [['베나리아 레알레|Venaria Reale', 11]] },\n")]


def new_groups():
    """Abruzzo and Molise get their own groups after Marche (ISTAT order)."""
    s = rd('countries.ts')
    old = "      { title: { ko: '마르케', en: 'Marche' }, cityIds: ['urbino', 'ascoli-piceno', 'loreto'] },\n"
    assert old in s
    s = s.replace(old, old + "      { title: { ko: '아브루초', en: 'Abruzzo' }, cityIds: ['l-aquila', 'sulmona'] },\n"
                  "      { title: { ko: '몰리세', en: 'Molise' }, cityIds: ['termoli'] },\n")
    wr('countries.ts', s)


if __name__ == '__main__':
    ES.VF = 'visit-it.ts'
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
    s = rd('itinerary-it.ts')
    for old, new in ITIN:
        assert s.count(old) == 1, old
        s = s.replace(old, new)
    wr('itinerary-it.ts', s)
    new_groups()
    for base, entry in own:
        add_trip(f"'{base}'" if '-' in base else base, entry)
    print(len(CITIES), 'cities')
