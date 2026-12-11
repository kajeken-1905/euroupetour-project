#!/usr/bin/env python3
"""Italy batch 1 (2026-12-11, user approved): day trips promoted to cities — Tivoli (rome-h12), Bellagio (como-h3),
Volterra (san-gimignano-h5), Montalcino (montepulciano-h6), Pienza (montepulciano-h4, -h5), Civita di Bagnoregio
(orvieto-h5), Otranto (lecce-h6), Noto (siracusa-h7), Modica (siracusa-h8), Erice (trapani-h2, -h3), Caserta
(naples-h14), Paestum (naples-h8) — plus Riva del Garda and Udine. City groups keep the official regions (ISTAT order,
Lazio first), the new towns placed after their base.

Sources: English and Italian Wikipedia for facts (Villa d'Este and Villa Adriana UNESCO 1999/2001; Pienza historic
centre UNESCO 1996; Val di Noto late-Baroque towns UNESCO 2002; Caserta palace, Vanvitelli aqueduct and San Leucio
UNESCO 1997; Paestum with Cilento UNESCO 1998; Otranto cathedral mosaic by the monk Pantaleone, 1163–65; Noto cathedral
dome collapse 1996, reopened 2007; Antica Dolceria Bonajuto founded 1880; Udine castle museums; Cividale Longobard
sites UNESCO 2011). Closing days: Caserta palace Tuesdays (Reggia di Caserta); others marked to check locally. Travel
times are the usual Trenitalia, Cotral, FSE and regional bus times. Run once."""
import add_daytrip_places3 as T
from add_daytrip_places import js
from add_daytrip_places3 import trip, village
from add_fr_b1_cities import H, add_trip
from add_de_b1_cities import centre
import add_es_b1_cities as ES

FREE = '무료입니다.|Free.'
CHECK = '운영 시간은 계절마다 달라 현지에서 확인하세요.|Hours change with the season; check locally.'
DAY = ('근교 당일치기', 'Day trip')
TI = "      ta('trenitalia'),\n"
VF = 'visit-it.ts'
FCO = "FCO()"
NAP = "NAP()"
CTA = "CTA()"
FLR = "FLR()"
VRN = "VRN()"
MXP = "MXP()"
PSA = "['Pisa Galileo Galilei (PSA)', '피사 공항 (PSA)', '피사|Pisa']"
LIN = "['Milano Linate (LIN)', '밀라노 리나테 공항 (LIN)', '밀라노|Milan']"
BDS = "['Brindisi Papola Casale (BDS)', '브린디시 공항 (BDS)', '브린디시|Brindisi']"
TPS = "['Trapani Birgi (TPS)', '트라파니 공항 (TPS)', '트라파니 남쪽|south of Trapani']"
CIY = "['Comiso (CIY)', '코미소 공항 (CIY)', '라구사 근처|near Ragusa']"
QSR = "['Salerno Costa d’Amalfi (QSR)', '살레르노 공항 (QSR)', '살레르노 남쪽|south of Salerno']"
TRS = "['Trieste Friuli Venezia Giulia (TRS)', '트리에스테 공항 (TRS)', '론키 데이 레조날리|Ronchi dei Legionari']"
VCE = "VCE()"


def hubs(air, bus=None, rail=None, port=None):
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
    return [('routes-west.ts', r"^  r\('catania', 'taormina', .*\),\n", out)]


def C(**k):
    d = dict(country='it', hubs_file='hubs-west.ts', hubs_before='  taormina: {\n', itin_file='itinerary-it.ts',
             itin_before='  portofino: ', visit_file=VF, visit_after=r"^  'taormina-h7': v\(.*\),\n", stay_before='  taormina: [',
             transit_before='  taormina: {', apps=TI, places=None, daytrips=[])
    d.update(k)
    return d


def walk(ko, en, modes=('walk', 'bus')):
    return dict(modes=list(modes), ko=ko, en=en)


LA, LO, TA, FV, TO, CA, PU, SI = ('라치오', '롬바르디아', '트렌티노알토아디제', '프리울리베네치아줄리아', '토스카나', '캄파니아', '풀리아', '시칠리아')

CITIES = [
    # ——— Lazio ———
    C(id='tivoli', after='rome', group_title=LA, ko='티볼리', en='Tivoli', native='Tivoli', lat=41.9637, lng=12.7981,
      blurb=['로마 동쪽 언덕의 옛 휴양 도시. 르네상스 분수 정원 빌라 데스테와 하드리아누스 황제의 별궁 빌라 아드리아나, 두 곳의 유네스코 세계유산이 한 마을에 있습니다.',
             'An old hillside retreat east of Rome with two UNESCO World Heritage Sites: the Renaissance fountain gardens of Villa d’Este and Emperor Hadrian’s country palace, Villa Adriana.'],
      highlights=[
          H('빌라 데스테', 'Villa d’Este', '16세기 추기경 이폴리토 데스테가 지은 빌라로, 계단식 정원에 수백 개의 분수와 물줄기가 이어집니다. 유네스코 세계유산입니다.', 'The 16th-century villa of Cardinal Ippolito d’Este, its terraced gardens alive with hundreds of fountains and jets — a UNESCO World Heritage Site.', 'Villa d’Este Tivoli',
            min=120, max=180, b='rec', s='https://villae.cultura.gov.it/', n='월요일 오전에 닫습니다.|Closed on Monday mornings.'),
          H('빌라 아드리아나', 'Villa Adriana (Hadrian’s Villa)', '2세기 하드리아누스 황제가 지은 거대한 별궁 유적으로, 연못을 둘러싼 카노푸스와 바다 극장 등이 넓은 들판에 흩어져 있습니다. 유네스코 세계유산입니다.', 'The vast 2nd-century country palace of Emperor Hadrian, its Canopus pool, Maritime Theatre and baths spread across open fields — a UNESCO World Heritage Site.', 'Villa Adriana Tivoli',
            min=150, max=210, s='https://villae.cultura.gov.it/', n='시내에서 약 5km 아래 평지에 있어 버스나 택시로 갑니다.|About 5 km below the town; go by bus or taxi.'),
          H('빌라 그레고리아나', 'Villa Gregoriana', '아니에네강 협곡의 숲속 공원으로, 큰 폭포와 동굴, 절벽 위 로마 시대 베스타 신전이 보입니다.', 'A wooded park in the Aniene gorge, with a great waterfall, grottoes and the Roman Temple of Vesta on the cliff above.', 'Villa Gregoriana Tivoli',
            min=60, max=90, n='협곡을 오르내리는 길이라 편한 신발이 좋습니다. ' + CHECK.split('|')[0] + '|Steep paths up and down the gorge; wear good shoes. ' + CHECK.split('|')[1]),
      ],
      hubs=hubs([FCO], ["['Tivoli (Largo Nazioni Unite)', '티볼리 버스 정류장', '로마 폰테 맘몰로행 코트랄 버스|Cotral buses to Ponte Mammolo, Rome']"],
                ["['Tivoli', '티볼리역', '로마 티부르티나 지역 열차 · 빌라 데스테까지 걸어서 약 15분|regional trains to Roma Tiburtina; about 15 min walk to Villa d’Este']"]),
      itinerary={'days': [['', 1, 3, 2]]},
      season='분수와 정원은 봄부터 가을까지가 가장 좋습니다. 여름 한낮의 빌라 아드리아나는 그늘이 적습니다.|Fountains and gardens are best spring to autumn; Villa Adriana has little shade at midday in summer.',
      stay=village('로마', 'Rome', 'Roma', '기차나 버스로 약 1시간입니다.', 'About 1 hr by train or bus.', '티볼리', 'Tivoli'),
      routes=R(('rome', 'tivoli', 'train', 60, {'n': '티부르티나역에서 지역 열차|regional train from Tiburtina'}),
               ('rome', 'tivoli', 'bus', 60, {'n': '지하철 B선 폰테 맘몰로역에서 코트랄 버스|Cotral bus from Ponte Mammolo (metro B)'})),
      transit=walk('시내와 빌라 데스테는 걸어서 다니고, 빌라 아드리아나는 버스나 택시로 갑니다.', 'Walk the town and Villa d’Este; take a bus or taxi down to Villa Adriana.', ('walk', 'bus', 'taxi')),
      daytrips=[('rome', trip('tivoli', '기차나 버스로 약 1시간. 빌라 데스테의 분수 정원과 하드리아누스의 빌라 아드리아나를 봅니다.|About 1 hr by train or bus: the fountain gardens of Villa d’Este and Hadrian’s Villa Adriana.'))]),
    C(id='civita-di-bagnoregio', after='tivoli', group_title=LA, ko='치비타 디 바뇨레조', en='Civita di Bagnoregio', native='Civita di Bagnoregio', lat=42.6277, lng=12.1136,
      blurb=['깎여 나가는 응회암 언덕 꼭대기에 홀로 남은 중세 마을로, ‘죽어 가는 마을’이라 불립니다. 긴 보행자 다리 하나로만 건너갈 수 있습니다.',
             'A medieval village stranded on top of an eroding tuff outcrop — “the dying town” — reached only by a long footbridge.'],
      highlights=[
          H('치비타 디 바뇨레조 다리와 마을', 'Civita footbridge & village', '계곡 위로 놓인 긴 보행자 다리를 건너 성문을 지나면, 꽃 화분과 돌집이 이어지는 작은 마을이 나옵니다.', 'Cross the long footbridge over the badlands and pass the gate into a tiny village of stone houses and flowerpots.', 'Civita di Bagnoregio',
            min=90, max=120, n='마을에 들어갈 때 입장료가 있습니다.|There is an entry fee to the village.'),
          H('산 도나토 성당', 'San Donato', '마을 광장의 성당으로, 15세기 나무 십자가와 프레스코가 남아 있습니다.', 'The church on the village square, with a 15th-century wooden crucifix and frescoes.', 'Chiesa di San Donato Civita di Bagnoregio',
            min=15, max=20, b='no'),
          H('바뇨레조 전망대', 'Belvedere of Bagnoregio', '다리 건너기 전 바뇨레조 쪽 전망대로, 깎인 언덕 위에 떠 있는 듯한 치비타가 정면에 보입니다.', 'The lookout on the Bagnoregio side before the bridge, with Civita seeming to float above the eroded valley.', 'Belvedere Civita di Bagnoregio',
            min=15, max=20, b='no', n=FREE),
      ],
      hubs=hubs([FCO], ["['Bagnoregio', '바뇨레조 버스 정류장', '오르비에토역행 코트랄 버스 · 다리까지 걸어서 약 20분|Cotral buses to Orvieto station; about 20 min walk to the bridge']"],
                ["['Orvieto', '오르비에토역', '버스로 약 50분|about 50 min by bus']"]),
      itinerary={'days': [['', 3, 1, 2]]},
      season='봄·가을이 좋습니다. 이른 아침이나 해 질 녘엔 계곡에 안개가 끼어 섬처럼 보이기도 합니다.|Spring and autumn are best; early morning or dusk mist can make it look like an island.',
      stay=village('오르비에토', 'Orvieto', 'Orvieto', '버스로 약 50분입니다.', 'About 50 min by bus.', '치비타', 'Civita'),
      routes=R(('orvieto', 'civita-di-bagnoregio', 'bus', 50, {'n': '바뇨레조까지 코트랄 버스, 평일 위주|Cotral bus to Bagnoregio, mostly on weekdays'})),
      transit=walk('마을은 걸어서 다닙니다. 바뇨레조에서 다리까지 셔틀이 다니기도 합니다.', 'Walk the village; a shuttle sometimes runs from Bagnoregio to the bridge.', ('walk', 'bus')),
      daytrips=[('orvieto', trip('civita-di-bagnoregio', '버스로 약 50분. 다리 하나로 이어진 언덕 위 마을을 걷습니다.|About 50 min by bus: walk the hilltop village reached by a single footbridge.'))]),
    # ——— Lombardy ———
    C(id='bellagio', after='como', group_title=LO, ko='벨라조', en='Bellagio', native='Bellagio', lat=45.9871, lng=9.2614,
      blurb=['코모 호수가 세 갈래로 나뉘는 곶 끝의 마을로, ‘호수의 진주’라 불립니다. 계단 골목과 호숫가 빌라 정원, 배를 타고 건너편 마을로 가는 재미가 있습니다.',
             'The village at the tip of the promontory where Lake Como splits into three arms, called the “pearl of the lake” — stepped lanes, lakeside villa gardens and boats across to the villages opposite.'],
      highlights=[
          H('벨라조 마을과 계단 골목', 'Bellagio village & stepped lanes', '선착장에서 언덕 위로 이어지는 좁은 계단 골목에 가게와 카페가 늘어서 있습니다.', 'Narrow stepped lanes climb from the boat landing, lined with shops and cafés.', 'Salita Serbelloni Bellagio',
            min=60, max=90, b='no', n=FREE),
          H('빌라 멜치 정원', 'Villa Melzi Gardens', '호숫가를 따라 이어지는 19세기 영국식 정원으로, 봄엔 진달래와 철쭉이 핍니다.', 'A 19th-century English-style garden along the lakeshore, bright with azaleas and rhododendrons in spring.', 'Giardini di Villa Melzi Bellagio',
            min=45, max=60, n='봄부터 가을까지만 엽니다.|Open spring to autumn only.'),
          H('푼타 스파르티벤토', 'Punta Spartivento', '곶 맨 끝의 작은 공원으로, 호수의 세 갈래가 한눈에 보입니다.', 'A small park at the very tip of the promontory, looking down all three arms of the lake.', 'Punta Spartivento Bellagio',
            min=20, max=30, b='no', n=FREE),
      ],
      hubs=hubs([MXP, LIN], None, None,
                ["['Bellagio', '벨라조 선착장', '코모·바렌나·메나조행 배와 차량 페리|boats to Como, Varenna and Menaggio, and the car ferry']"]),
      itinerary={'days': [['', 1, 3, 2]]},
      season='4~10월에 배가 자주 다니고 정원이 엽니다. 겨울엔 배편과 문 연 가게가 줄어듭니다.|April–October, when boats are frequent and the gardens open; in winter sailings and open shops thin out.',
      stay=village('코모', 'Como', 'Como', '쾌속선으로 약 45분입니다.', 'About 45 min by fast boat.', '벨라조', 'Bellagio'),
      routes=R(('como', 'bellagio', 'ferry', 45, {'n': '쾌속선, 일반 배는 약 2시간|fast boat; slow boats take about 2 hrs'})),
      transit=walk('마을은 걸어서 다니고, 호수 건너편 바렌나·메나조엔 배로 갑니다.', 'Walk the village; boats cross to Varenna and Menaggio.', ('walk', 'ferry')),
      daytrips=[('como', trip('bellagio', '쾌속선으로 약 45분. 호수의 진주 벨라조의 계단 골목과 빌라 멜치 정원을 봅니다.|About 45 min by fast boat: Bellagio’s stepped lanes and the Villa Melzi gardens.'))]),
    # ——— Trentino-South Tyrol ———
    C(id='riva-del-garda', after='ortisei', group_title=TA, ko='리바델가르다', en='Riva del Garda', native='Riva del Garda', lat=45.8858, lng=10.8414,
      blurb=['가르다 호수 북쪽 끝, 절벽 산들에 둘러싸인 호숫가 도시. 바람이 일정해 윈드서핑과 요트의 명소이고, 호숫가 산책로와 옛 성채, 시계탑이 있습니다.',
             'The lakeside town at the northern tip of Lake Garda, ringed by cliffs; steady winds make it a windsurfing and sailing hub, with a lakefront promenade, a moated castle and a clock tower.'],
      highlights=[
          H('아포날레 탑과 3월 광장', 'Torre Apponale & Piazza III Novembre', '호숫가 광장에 선 13세기 탑으로, 꼭대기에 오르면 호수와 산이 한눈에 들어옵니다.', 'The 13th-century tower on the lakefront square; climb it for views over the lake and mountains.', 'Torre Apponale Riva del Garda',
            min=30, max=45, n=CHECK),
          H('리바 성채 (MAG 박물관)', 'Rocca di Riva (MAG museum)', '물길로 둘러싸인 호숫가 성채로, 안에 도시 역사와 미술을 보여 주는 박물관이 있습니다.', 'The moated lakeside castle, housing the town’s museum of history and art.', 'Rocca di Riva del Garda',
            min=45, max=60, n=CHECK),
          H('바로네 폭포', 'Cascata del Varone', '좁은 바위 협곡 안으로 약 100m 높이에서 떨어지는 폭포로, 협곡 안 통로에서 가까이 봅니다.', 'A waterfall dropping about 100 m into a narrow rock gorge, seen up close from walkways inside it.', 'Cascata del Varone',
            min=45, max=60, n='시내에서 약 3km 북쪽입니다. 겨울엔 닫는 날이 많습니다.|About 3 km north of town; often closed in winter.'),
          H('폰날레 옛길', 'Ponale road', '절벽을 깎아 만든 옛 도로를 걷기와 자전거 길로 바꾼 곳으로, 호수 위 높은 곳을 따라갑니다.', 'An old road cut into the cliffs, now a walking and cycling path high above the lake.', 'Strada del Ponale Riva del Garda',
            min=90, max=180, b='no', n=FREE),
      ],
      hubs=hubs([VRN], ["['Autostazione di Riva del Garda', '리바델가르다 버스터미널', '로베레토역·트렌토행 버스|buses to Rovereto station and Trento']"],
                ["['Rovereto', '로베레토역', '버스로 약 40분|about 40 min by bus']"],
                ["['Riva del Garda', '리바 선착장', '가르다 호수 배|Lake Garda boats']"]),
      itinerary={'days': [['', 1, 2, 4, 3]]},
      season='5~9월이 호수와 바람이 가장 좋습니다. 겨울엔 배가 거의 다니지 않습니다.|May–September for the lake and wind; boats barely run in winter.',
      stay=centre('호숫가 구시가', 'Lakeside old town', 'Riva del Garda', '아포날레 탑 주변으로, 선착장·호숫가 산책로·식당이 모두 가깝습니다.', 'Around the Torre Apponale, close to the boats, the promenade and restaurants.'),
      routes=R(('trento', 'riva-del-garda', 'bus', 100, None),
               ('sirmione', 'riva-del-garda', 'ferry', 240, {'n': '여름철 호수 배, 쾌속선은 더 짧음|summer lake boats; hydrofoils are quicker'})),
      transit=walk('시내와 호숫가는 걸어서 다니고, 근교는 버스나 자전거로 갑니다.', 'Walk the town and lakefront; reach the surroundings by bus or bike.', ('walk', 'bus', 'bike', 'ferry')),
      daytrips=[('trento', trip('riva-del-garda', '버스로 약 1시간 40분. 가르다 호수 북쪽 끝의 호숫가 도시와 바로네 폭포를 봅니다.|About 1 hr 40 by bus: the town at the north tip of Lake Garda and the Varone waterfall.'))]),
    # ——— Friuli-Venezia Giulia ———
    C(id='udine', after='trieste', group_title=FV, ko='우디네', en='Udine', native='Udine', lat=46.0626, lng=13.2383,
      blurb=['프리울리 지방의 중심 도시로, 베네치아 공화국 시대의 광장과 언덕 위 성, 티에폴로의 프레스코가 있습니다. 유네스코 롬바르드 유적이 있는 치비달레가 가깝습니다.',
             'The capital of Friuli, with Venetian-era squares, a castle on a hill and Tiepolo’s frescoes; Cividale, with its UNESCO Lombard sites, is close by.'],
      highlights=[
          H('리베르타 광장', 'Piazza della Libertà', '베네치아 고딕 양식의 로자 델 리오넬로와 시계탑이 마주한 광장으로, 본토에서 가장 아름다운 베네치아풍 광장이라 불립니다.', 'The square where the Venetian Gothic Loggia del Lionello faces a clock tower, called the most beautiful Venetian square on the mainland.', 'Piazza della Libertà Udine',
            min=20, max=30, b='no', n=FREE),
          H('우디네 성', 'Udine Castle', '광장 뒤 언덕 위 16세기 성으로, 안에 미술관과 고고학 박물관이 있고 시내 전망이 좋습니다.', 'The 16th-century castle on the hill behind the square, with art and archaeology museums and views over the city.', 'Castello di Udine',
            min=60, max=90, c='mon', n='월요일에 닫습니다.|Closed on Mondays.'),
          H('티에폴로 갤러리 (교구 박물관)', 'Tiepolo Galleries (Diocesan Museum)', '옛 대주교 궁전 안의 박물관으로, 젊은 티에폴로가 그린 천장화와 벽화가 이어집니다.', 'The museum in the old Patriarchs’ palace, its rooms painted by the young Tiepolo.', 'Museo Diocesano e Gallerie del Tiepolo Udine',
            min=45, max=60, n=CHECK),
          H('치비달레 델 프리울리', 'Cividale del Friuli', '나티소네강 위 ‘악마의 다리’와 롬바르드 시대 템피에토가 있는 작은 도시로, 유네스코 세계유산입니다.', 'A small town with the “Devil’s Bridge” over the Natisone and the Lombard-era Tempietto — a UNESCO World Heritage Site.', 'Tempietto Longobardo Cividale del Friuli',
            min=180, max=240, group=DAY, n='우디네에서 기차로 약 20분입니다.|About 20 min by train from Udine.'),
      ],
      hubs=hubs([TRS, VCE], ["['Autostazione di Udine', '우디네 버스터미널']"], ["['Udine', '우디네역']"]),
      itinerary={'days': [['', 1, 2, 3]], 'trips': [['치비달레|Cividale', 4]]},
      season='봄·가을이 좋고, 9월엔 프리울리 와인과 음식 축제가 열립니다. 겨울은 춥고 흐립니다.|Spring and autumn are best, with Friulian food and wine festivals in September; winters are cold and grey.',
      stay=centre('구시가', 'Old town', 'Udine', '리베르타 광장과 마테오티 광장 주변으로, 성과 식당이 걸어서 닿습니다.', 'Around Piazza della Libertà and Piazza Matteotti, with the castle and restaurants on foot.'),
      routes=R(('trieste', 'udine', 'train', 65, None), ('venice', 'udine', 'train', 120, None)),
      transit=walk('구시가는 걸어서 다니고, 역과 시내는 버스로 잇습니다.', 'Walk the old town; buses link the station and centre.', ('walk', 'bus')),
      daytrips=[('trieste', trip('udine', '기차로 약 1시간. 베네치아풍 광장과 언덕 위 성, 티에폴로의 프레스코를 봅니다.|About 1 hr by train: the Venetian-style square, the hilltop castle and Tiepolo’s frescoes.'))]),
    # ——— Tuscany ———
    C(id='volterra', after='san-gimignano', group_title=TO, ko='볼테라', en='Volterra', native='Volterra', lat=43.4018, lng=10.8603,
      blurb=['높은 언덕 위 성벽 도시로, 에트루리아 시대부터 이어진 도시입니다. 중세 시청 광장과 에트루리아 박물관, 로마 극장, 설화석고 공방이 있습니다.',
             'A walled hilltop town going back to the Etruscans, with a medieval town-hall square, an Etruscan museum, a Roman theatre and alabaster workshops.'],
      highlights=[
          H('프리오리 광장', 'Piazza dei Priori', '13세기 프리오리 궁전이 선 중세 광장으로, 토스카나에서 가장 오래된 시청 건물 가운데 하나입니다.', 'The medieval square of the 13th-century Palazzo dei Priori, one of the oldest town halls in Tuscany.', 'Piazza dei Priori Volterra',
            min=30, max=45, b='no', n=FREE),
          H('과르나치 에트루리아 박물관', 'Guarnacci Etruscan Museum', '에트루리아 유골 항아리 수백 점과 가늘고 긴 청동상 ‘저녁의 그림자’로 유명한 박물관입니다.', 'A museum of hundreds of Etruscan funerary urns and the elongated bronze figure known as the “Shadow of the Evening”.', 'Museo Etrusco Guarnacci Volterra',
            min=60, max=90, n=CHECK),
          H('로마 극장', 'Roman Theatre', '성벽 바로 아래 1세기 로마 극장 유적으로, 성벽 위 길에서 내려다볼 수 있습니다.', 'The ruins of a 1st-century Roman theatre just below the walls, visible from the street above.', 'Teatro Romano Volterra',
            min=20, max=30, n=CHECK),
          H('아르코 문', 'Porta all’Arco', '에트루리아 시대에 쌓은 성문으로, 바깥쪽에 닳은 세 개의 돌 머리 조각이 남아 있습니다.', 'An Etruscan-era gateway, three weathered stone heads still on its outer face.', 'Porta all’Arco Volterra',
            min=10, max=15, b='no', n=FREE),
      ],
      hubs=hubs([PSA, FLR], ["['Volterra (Piazza Martiri della Libertà)', '볼테라 버스 정류장', '콜레 디 발 델사·폰테데라행 버스|buses to Colle di Val d’Elsa and Pontedera']"]),
      itinerary={'days': [['', 1, 4, 3, 2]]},
      season='봄·가을이 좋습니다. 8월엔 중세 축제가 열립니다. 언덕 위라 겨울 바람이 찹니다.|Spring and autumn are best, with a medieval festival in August; winter winds are cold up on the hill.',
      stay=village('산지미냐노', 'San Gimignano', 'San Gimignano', '버스를 갈아타 약 1시간 30분입니다.', 'About 1 hr 30 by bus with a change.', '볼테라', 'Volterra'),
      routes=R(('san-gimignano', 'volterra', 'bus', 90, {'n': '콜레 디 발 델사에서 갈아탐|change at Colle di Val d’Elsa'}),
               ('pisa', 'volterra', 'mixed', 120, {'n': '폰테데라까지 기차 후 버스|train to Pontedera, then bus'})),
      transit=walk('성벽 안은 걸어서 다닙니다.', 'Walk inside the walls.', ('walk',)),
      daytrips=[('san-gimignano', trip('volterra', '버스를 갈아타 약 1시간 30분. 에트루리아 박물관과 중세 광장의 성벽 도시를 봅니다.|About 1 hr 30 by bus with a change: the walled town of the Etruscan museum and medieval square.'))]),
    C(id='montalcino', after='montepulciano', group_title=TO, ko='몬탈치노', en='Montalcino', native='Montalcino', lat=43.0586, lng=11.4892,
      blurb=['브루넬로 와인으로 이름난 발도르차의 언덕 마을로, 14세기 요새와 시청 광장이 있고 근처에 로마네스크 산탄티모 수도원이 있습니다.',
             'The Val d’Orcia hill town famous for Brunello wine, with a 14th-century fortress and town square, and the Romanesque abbey of Sant’Antimo nearby.'],
      highlights=[
          H('몬탈치노 요새', 'Fortezza di Montalcino', '1361년에 지은 오각형 요새로, 성벽 위에서 발도르차가 내려다보이고 안에 와인 판매점이 있습니다.', 'A five-sided fortress of 1361, with views over the Val d’Orcia from the ramparts and a wine shop inside.', 'Fortezza di Montalcino',
            min=30, max=45, n='성벽 위는 유료입니다.|There is a fee for the ramparts.'),
          H('포폴로 광장', 'Piazza del Popolo', '가느다란 탑이 솟은 시청과 회랑이 있는 마을 중심 광장으로, 카페와 와인 바가 둘러싸고 있습니다.', 'The village square under the slender tower of the town hall and its loggia, ringed by cafés and wine bars.', 'Piazza del Popolo Montalcino',
            min=20, max=30, b='no', n=FREE),
          H('산탄티모 수도원', 'Abbey of Sant’Antimo', '올리브밭과 사이프러스 사이에 선 12세기 로마네스크 수도원 성당입니다.', 'A 12th-century Romanesque abbey church among olive groves and cypresses.', 'Abbazia di Sant’Antimo',
            min=45, max=60, n='몬탈치노에서 약 10km 남쪽입니다.|About 10 km south of Montalcino.'),
      ],
      hubs=hubs([FLR], ["['Montalcino (Piazza Cavour)', '몬탈치노 버스 정류장', '시에나·부온콘벤토행 버스|buses to Siena and Buonconvento']"]),
      itinerary={'days': [['', 2, 1, 3]]},
      season='봄·가을이 좋고 9~10월이 포도 수확철입니다. 2월엔 새 브루넬로를 선보이는 행사가 열립니다.|Spring and autumn are best; the harvest runs September–October, and February brings the new Brunello release.',
      stay=village('시에나', 'Siena', 'Siena', '버스로 약 1시간 15분입니다.', 'About 1 hr 15 by bus.', '몬탈치노', 'Montalcino'),
      routes=R(('siena', 'montalcino', 'bus', 75, None)),
      transit=walk('마을은 걸어서 다니고, 와이너리와 산탄티모는 차나 투어가 편합니다.', 'Walk the village; a car or tour is easiest for the wineries and Sant’Antimo.', ('walk', 'bus', 'taxi')),
      daytrips=[('siena', trip('montalcino', '버스로 약 1시간 15분. 브루넬로 와인 마을과 요새를 봅니다.|About 1 hr 15 by bus: the Brunello wine village and its fortress.'))]),
    C(id='pienza', after='montalcino', group_title=TO, ko='피엔차', en='Pienza', native='Pienza', lat=43.0770, lng=11.6789,
      blurb=['15세기 교황 비오 2세가 고향 마을을 르네상스 이상 도시로 다시 지은 곳으로, 유네스코 세계유산입니다. 페코리노 치즈와 발도르차 전망으로 유명합니다.',
             'The village Pope Pius II rebuilt in the 15th century as an ideal Renaissance town — a UNESCO World Heritage Site, known for pecorino cheese and views over the Val d’Orcia.'],
      highlights=[
          H('비오 2세 광장', 'Piazza Pio II', '건축가 로셀리노가 설계한 르네상스 광장으로, 대성당과 피콜로미니 궁전, 시청이 둘러싸고 있습니다.', 'The Renaissance square designed by Rossellino, framed by the cathedral, Palazzo Piccolomini and the town hall.', 'Piazza Pio II Pienza',
            min=30, max=45, b='no', n=FREE),
          H('피콜로미니 궁전', 'Palazzo Piccolomini', '교황의 궁전으로, 공중 정원 회랑 너머로 발도르차 골짜기가 펼쳐집니다.', 'The pope’s palace, its hanging-garden loggia opening onto the Val d’Orcia.', 'Palazzo Piccolomini Pienza',
            min=45, max=60, n=CHECK),
          H('피엔차 대성당', 'Pienza Cathedral', '교황이 독일에서 본 홀 교회를 본떠 지은 밝은 성당으로, 시에나파 제단화가 있습니다.', 'A light-filled cathedral modelled on the hall churches the pope saw in Germany, with Sienese altarpieces.', 'Duomo di Pienza',
            min=20, max=30, b='no'),
          H('발도르차 사이프러스', 'Val d’Orcia cypresses', '산퀴리코 도르차 근처 언덕 위에 둥글게 모여 선 사이프러스 숲으로, 발도르차를 대표하는 풍경입니다.', 'The ring of cypresses on a hilltop near San Quirico d’Orcia, the classic Val d’Orcia view.', 'Cipressi di San Quirico d’Orcia',
            min=20, max=30, group=DAY, b='no', n='차로 약 15분이며 길가에서 봅니다.|About 15 min by car; seen from the roadside.'),
      ],
      hubs=hubs([FLR], ["['Pienza', '피엔차 버스 정류장', '몬테풀차노·시에나행 버스|buses to Montepulciano and Siena']"]),
      itinerary={'days': [['', 1, 2, 3]], 'trips': [['발도르차 사이프러스|Val d’Orcia cypresses', 4]]},
      season='봄의 초록 밀밭과 가을이 아름답고, 9월 첫 일요일엔 치즈 축제가 열립니다.|Lovely in spring’s green wheat fields and in autumn; a cheese fair is held on the first Sunday of September.',
      stay=village('몬테풀차노', 'Montepulciano', 'Montepulciano', '버스로 약 25분입니다.', 'About 25 min by bus.', '피엔차', 'Pienza'),
      routes=R(('montepulciano', 'pienza', 'bus', 25, None)),
      transit=walk('마을은 걸어서 다니고, 발도르차 풍경은 차나 투어가 편합니다.', 'Walk the village; a car or tour is easiest for the Val d’Orcia countryside.', ('walk', 'bus', 'taxi')),
      daytrips=[('montepulciano', trip('pienza', '버스로 약 25분. 르네상스 이상 도시와 발도르차 전망을 봅니다.|About 25 min by bus: the ideal Renaissance town and its Val d’Orcia views.'))]),
    # ——— Campania ———
    C(id='caserta', after='naples', group_title=CA, ko='카세르타', en='Caserta', native='Caserta', lat=41.0723, lng=14.3311,
      blurb=['나폴리 북쪽의 도시로, 18세기 부르봉 왕가가 베르사유에 맞서 지은 거대한 왕궁과 3km 정원이 있습니다. 왕궁·수도교·산 레우초 비단 마을이 유네스코 세계유산입니다.',
             'The town north of Naples where the Bourbons built a vast 18th-century palace to rival Versailles, with a 3 km park; the palace, aqueduct and San Leucio silk village are a UNESCO World Heritage Site.'],
      highlights=[
          H('카세르타 왕궁', 'Royal Palace of Caserta', '건축가 반비텔리가 설계한 1,200여 개 방의 왕궁으로, 웅장한 계단과 왕의 거처가 이어집니다.', 'Vanvitelli’s palace of some 1,200 rooms, with a grand staircase and the royal apartments.', 'Reggia di Caserta',
            min=120, max=180, c='tue', b='rec', s='https://reggiadicaserta.cultura.gov.it/', n='화요일에 닫습니다. 카세르타역 바로 앞입니다.|Closed on Tuesdays; right in front of Caserta station.'),
          H('왕궁 정원과 큰 폭포', 'Royal Park & Great Cascade', '왕궁에서 3km 이어지는 정원으로, 분수와 연못을 지나 끝에 큰 폭포와 영국식 정원이 있습니다. 셔틀버스와 자전거도 있습니다.', 'The 3 km park beyond the palace, past fountains and pools to the Great Cascade and the English Garden; shuttle buses and bikes run.', 'Parco Reale Reggia di Caserta',
            min=90, max=150, c='tue', n='왕궁과 같은 표로 들어갑니다.|Entry is on the palace ticket.'),
          H('카세르타 베키아', 'Caserta Vecchia', '시내 뒤 언덕 위 중세 마을로, 12세기 대성당과 돌집 골목이 남아 있습니다.', 'The medieval hill village above the town, with a 12th-century cathedral and stone lanes.', 'Duomo di Caserta Vecchia',
            min=60, max=90, b='no', n='시내에서 버스나 택시로 약 20분입니다.|About 20 min by bus or taxi from town.'),
          H('산 레우초', 'San Leucio', '부르봉 왕이 비단 공장 마을로 세운 곳으로, 옛 비단 공장 박물관이 있습니다.', 'The silk-making village founded by the Bourbon king, with a museum in the old silk works.', 'Complesso Monumentale del Belvedere di San Leucio',
            min=60, max=90, n=CHECK),
      ],
      hubs=hubs([NAP], None, ["['Caserta', '카세르타역', '왕궁 정면 바로 앞|right in front of the palace']"]),
      itinerary={'days': [['', 1, 2], ['언덕 마을|Hill villages', 3, 4]]},
      season='정원은 봄과 가을이 가장 좋습니다. 여름 한낮엔 정원에 그늘이 적어 셔틀버스를 타는 편이 좋습니다.|The park is best in spring and autumn; in midsummer there is little shade, so take the shuttle.',
      stay=village('나폴리', 'Naples', 'Napoli', '기차로 약 40분입니다.', 'About 40 min by train.', '카세르타', 'Caserta'),
      routes=R(('naples', 'caserta', 'train', 40, None)),
      transit=walk('왕궁은 역에서 걸어가고, 카세르타 베키아와 산 레우초는 버스나 택시로 갑니다.', 'Walk from the station to the palace; take a bus or taxi to Caserta Vecchia and San Leucio.', ('walk', 'bus', 'taxi')),
      daytrips=[('naples', trip('caserta', '기차로 약 40분. 부르봉 왕궁과 3km 정원을 봅니다(화요일 휴관).|About 40 min by train: the Bourbon palace and its 3 km park (closed Tuesdays).'))]),
    C(id='paestum', after='caserta', group_title=CA, ko='파에스툼', en='Paestum', native='Paestum', lat=40.4220, lng=15.0050,
      blurb=['살레르노 남쪽 평야의 고대 그리스 도시 유적으로, 이탈리아 본토에서 가장 잘 남은 그리스 신전 세 채가 서 있습니다. 유네스코 세계유산이며 물소 모차렐라의 고장입니다.',
             'An ancient Greek city on the plain south of Salerno, with three of the best-preserved Greek temples on the Italian mainland — a UNESCO World Heritage Site, and buffalo-mozzarella country.'],
      highlights=[
          H('파에스툼 신전 유적', 'Temples of Paestum', '기원전 6~5세기의 헤라 신전 두 채와 아테나 신전이 성벽 안 들판에 서 있습니다.', 'Two temples of Hera and a temple of Athena from the 6th–5th centuries BC, standing in fields inside the city walls.', 'Parco Archeologico di Paestum',
            min=120, max=150, b='rec', s='https://museopaestum.cultura.gov.it/', n='유적과 박물관이 표 하나입니다.|One ticket covers the site and the museum.'),
          H('파에스툼 국립 고고학 박물관', 'National Archaeological Museum of Paestum', '고대 그리스 무덤 벽화 ‘다이버의 무덤’으로 유명한 박물관입니다.', 'The museum famous for the Tomb of the Diver, a rare ancient Greek tomb painting.', 'Museo Archeologico Nazionale di Paestum',
            min=60, max=90, n=CHECK),
          H('물소 농장', 'Buffalo farm', '근처 물소 농장에서 갓 만든 물소 모차렐라를 맛봅니다.', 'Taste freshly made buffalo mozzarella at a nearby buffalo farm.', 'Tenuta Vannulo',
            min=45, max=60, b='no', n='유적에서 차로 약 10분입니다.|About 10 min by car from the site.'),
      ],
      hubs=hubs([NAP, QSR], None, ["['Paestum', '파에스툼역', '유적까지 걸어서 약 10분|about 10 min walk to the site']"]),
      itinerary={'days': [['', 1, 2, 3]]},
      season='봄·가을이 좋습니다. 여름 한낮의 유적은 그늘이 거의 없습니다.|Spring and autumn are best; the site has almost no shade at midday in summer.',
      stay=village('나폴리', 'Naples', 'Napoli', '지역 열차로 약 1시간 10~20분입니다.', 'About 1 hr 10–20 by regional train.', '파에스툼', 'Paestum'),
      routes=R(('naples', 'paestum', 'train', 75, {'n': '직행 지역 열차|direct regional train'})),
      transit=walk('역과 유적, 박물관은 걸어서 다닙니다.', 'Walk between the station, the site and the museum.', ('walk',)),
      daytrips=[('naples', trip('paestum', '지역 열차로 약 1시간 10~20분. 그리스 신전 세 채와 다이버의 무덤을 봅니다.|About 1 hr 10–20 by regional train: three Greek temples and the Tomb of the Diver.'))]),
    # ——— Apulia ———
    C(id='otranto', after='lecce', group_title=PU, ko='오트란토', en='Otranto', native='Otranto', lat=40.1468, lng=18.4915,
      blurb=['이탈리아 동쪽 끝, 아드리아해와 이오니아해가 만나는 곳의 성벽 항구 도시. 12세기 대성당 바닥의 거대한 모자이크와 아라곤 성, 맑은 바다가 있습니다.',
             'A walled harbour town at Italy’s easternmost point, where the Adriatic meets the Ionian, with a vast 12th-century floor mosaic in its cathedral, an Aragonese castle and clear sea.'],
      highlights=[
          H('오트란토 대성당', 'Otranto Cathedral', '바닥 전체를 덮은 12세기 ‘생명의 나무’ 모자이크와 1480년 순교자들의 유골을 모신 예배당이 있습니다.', 'Its whole floor is covered by the 12th-century “Tree of Life” mosaic, and a chapel holds the remains of the martyrs of 1480.', 'Cattedrale di Otranto',
            min=30, max=45, b='no'),
          H('아라곤 성', 'Aragonese Castle', '15세기 말 아라곤 왕가가 쌓은 해자 둘린 성으로, 안에서 전시가 열립니다.', 'The moated castle built by the Aragonese in the late 15th century, now used for exhibitions.', 'Castello Aragonese Otranto',
            min=45, max=60, n=CHECK),
          H('구시가와 성벽 산책로', 'Old town & sea walls', '하얀 골목과 바다 쪽 성벽 위 산책로가 이어지고, 아래로 작은 해변과 항구가 보입니다.', 'White lanes and a walk along the sea walls, looking down on a small beach and the harbour.', 'Lungomare degli Eroi Otranto',
            min=60, max=90, b='no', n=FREE),
          H('보크사이트 호수', 'Bauxite lake', '옛 보크사이트 채석장에 고인 초록 호수와 붉은 흙이 대비를 이루는 곳입니다.', 'A green pool in a former bauxite quarry, set against the red earth.', 'Cava di Bauxite Otranto',
            min=30, max=45, b='no', n='시내에서 약 3km 남쪽으로, 걸어서나 자전거로 갑니다.|About 3 km south of town, on foot or by bike.'),
      ],
      hubs=hubs([BDS], ["['Otranto', '오트란토 버스 정류장', '여름철 해안 버스|summer coastal buses']"],
                ["['Otranto', '오트란토역', '레체행 기차, 말리에에서 갈아탐|trains to Lecce, changing at Maglie']"]),
      itinerary={'days': [['', 1, 3, 2, 4]]},
      season='6~9월이 바다를 즐기기 좋고, 8월은 무척 붐빕니다. 봄·가을은 한적합니다.|June–September for the sea, with August very crowded; spring and autumn are quiet.',
      stay=village('레체', 'Lecce', 'Lecce', '기차로 약 1시간 10분입니다.', 'About 1 hr 10 by train.', '오트란토', 'Otranto'),
      routes=R(('lecce', 'otranto', 'train', 70, {'n': '말리에에서 갈아탐|change at Maglie'})),
      transit=walk('구시가는 걸어서 다니고, 여름엔 해안 버스가 다닙니다.', 'Walk the old town; coastal buses run in summer.', ('walk', 'bus', 'bike')),
      daytrips=[('lecce', trip('otranto', '기차로 약 1시간 10분. 대성당의 생명의 나무 모자이크와 성벽 항구를 봅니다.|About 1 hr 10 by train: the cathedral’s Tree of Life mosaic and the walled harbour.'))]),
    # ——— Sicily ———
    C(id='erice', after='trapani', group_title=SI, ko='에리체', en='Erice', native='Erice', lat=38.0373, lng=12.5866,
      blurb=['트라파니 위 750m 산꼭대기의 중세 마을로, 돌길 골목과 노르만 성, 아몬드 과자로 유명합니다. 맑은 날엔 에가디 제도가 내려다보입니다.',
             'A medieval village on a 750 m summit above Trapani, known for its cobbled lanes, Norman castle and almond pastries; on clear days the Egadi Islands lie below.'],
      highlights=[
          H('에리체 마을', 'Erice village', '바닥에 돌을 깐 좁은 골목과 안뜰, 성당이 이어지는 산꼭대기 마을로, 트라파니에서 케이블카로 오릅니다.', 'A hilltop village of cobbled lanes, courtyards and churches, reached by cable car from Trapani.', 'Erice',
            min=90, max=120, b='no', n='트라파니에서 케이블카로 약 10분이고, 바람이 세면 멈춥니다.|About 10 min by cable car from Trapani; it stops in high wind.'),
          H('베누스 성', 'Castello di Venere', '고대 베누스 신전 터에 선 노르만 성으로, 절벽 끝에서 트라파니와 바다가 내려다보입니다.', 'The Norman castle on the site of an ancient temple of Venus, looking down from the cliff edge to Trapani and the sea.', 'Castello di Venere Erice',
            min=30, max=45, n=CHECK),
          H('에리체 대성당', 'Erice Cathedral (Real Duomo)', '14세기 성당으로, 옆에 원래 망루였던 종탑이 따로 서 있고 종탑에 오를 수 있습니다.', 'The 14th-century cathedral, its bell tower — once a lookout — standing apart and open to climb.', 'Real Duomo di Erice',
            min=20, max=30, n=CHECK),
      ],
      hubs=hubs([TPS], ["['Erice (Porta Trapani)', '에리체 버스 정류장', '트라파니행 버스, 케이블카 정류장 근처|buses to Trapani, near the cable car']"]),
      itinerary={'days': [['', 1, 3, 2]]},
      season='봄·가을이 좋습니다. 산꼭대기라 여름에도 선선하고 안개가 자주 낍니다.|Spring and autumn are best; up on the summit it stays cool in summer and is often misty.',
      stay=village('트라파니', 'Trapani', 'Trapani', '케이블카로 약 10분입니다.', 'About 10 min by cable car.', '에리체', 'Erice'),
      routes=R(('trapani', 'erice', 'bus', 40, {'n': '케이블카는 약 10분(바람 불면 운휴)|the cable car takes about 10 min (stops in wind)'})),
      transit=walk('마을은 걸어서 다닙니다. 트라파니와는 케이블카나 버스로 잇습니다.', 'Walk the village; a cable car or bus links it to Trapani.', ('walk', 'bus')),
      daytrips=[('trapani', trip('erice', '케이블카로 약 10분. 산꼭대기 중세 마을과 베누스 성을 봅니다.|About 10 min by cable car: the hilltop medieval village and the Castle of Venus.'))]),
    C(id='noto', after='siracusa', group_title=SI, ko='노토', en='Noto', native='Noto', lat=36.8913, lng=15.0699,
      blurb=['1693년 지진 뒤 꿀빛 석회암으로 새로 지은 바로크 도시로, 발디노토 바로크 도시들과 함께 유네스코 세계유산입니다. 대성당 앞 큰길에 궁전과 성당이 늘어서 있습니다.',
             'A Baroque town rebuilt in honey-coloured limestone after the 1693 earthquake, a UNESCO World Heritage Site with the other Val di Noto towns; palaces and churches line its main street below the cathedral.'],
      highlights=[
          H('노토 대성당', 'Noto Cathedral', '넓은 계단 위의 바로크 대성당으로, 1996년 돔이 무너진 뒤 복원해 2007년 다시 문을 열었습니다.', 'The Baroque cathedral atop a broad stairway; its dome collapsed in 1996 and it reopened, restored, in 2007.', 'Cattedrale di San Nicolò Noto',
            min=20, max=30, b='no'),
          H('비토리오 에마누엘레 거리', 'Corso Vittorio Emanuele', '성문에서 시작해 대성당과 시청 두체치오 궁전, 성당들을 지나는 노토의 큰길입니다.', 'Noto’s main street, running from the city gate past the cathedral, the Palazzo Ducezio town hall and church after church.', 'Corso Vittorio Emanuele Noto',
            min=45, max=60, b='no', n=FREE),
          H('니콜라치 궁전', 'Palazzo Nicolaci', '말·사자·괴물 조각이 받치는 바로크 발코니로 유명한 귀족 저택입니다.', 'A noble palace famous for its Baroque balconies held up by carved horses, lions and grotesques.', 'Palazzo Nicolaci Noto',
            min=30, max=45, n=CHECK),
          H('벤디카리 자연보호구역', 'Vendicari Nature Reserve', '노토 남쪽 해안의 습지와 모래 해변으로, 겨울엔 홍학이 찾아옵니다.', 'Wetlands and sandy beaches on the coast south of Noto, visited by flamingos in winter.', 'Riserva Naturale Orientata Oasi Faunistica di Vendicari',
            min=180, max=240, group=DAY, b='no', n='노토에서 차로 약 15분입니다.|About 15 min by car from Noto.'),
      ],
      hubs=hubs([CTA], ["['Noto (Largo Pantheon)', '노토 버스 정류장', '시라쿠사·카타니아행 버스|buses to Siracusa and Catania']"],
                ["['Noto', '노토역', '시라쿠사행 지역 열차 · 시내까지 걸어서 약 15분|regional trains to Siracusa; about 15 min walk to the centre']"]),
      itinerary={'days': [['', 2, 1, 3]], 'trips': [['벤디카리|Vendicari', 4]]},
      season='봄·가을이 좋고, 5월엔 꽃잎으로 거리를 덮는 인피오라타 축제가 열립니다. 여름 한낮은 무척 덥습니다.|Spring and autumn are best, with the Infiorata flower-carpet festival in May; summer middays are very hot.',
      stay=village('시라쿠사', 'Siracusa', 'Siracusa', '기차나 버스로 약 35~50분입니다.', 'About 35–50 min by train or bus.', '노토', 'Noto'),
      routes=R(('siracusa', 'noto', 'train', 35, None), ('siracusa', 'noto', 'bus', 50, None)),
      transit=walk('시내는 걸어서 다닙니다.', 'Walk around town.', ('walk', 'bus')),
      daytrips=[('siracusa', trip('noto', '기차나 버스로 약 35~50분. 꿀빛 바로크 도시와 대성당을 봅니다.|About 35–50 min by train or bus: the honey-coloured Baroque town and its cathedral.'))]),
    C(id='modica', after='noto', group_title=SI, ko='모디카', en='Modica', native='Modica', lat=36.8587, lng=14.7609,
      blurb=['깊은 골짜기 양쪽 비탈에 집들이 층층이 들어선 바로크 도시로, 발디노토 유네스코 세계유산입니다. 옛 방식 그대로 거칠게 갈아 만드는 모디카 초콜릿으로 유명합니다.',
             'A Baroque town stacked up both sides of a deep valley, part of the Val di Noto UNESCO site, famous for its grainy chocolate still made the old way.'],
      highlights=[
          H('안티카 돌체리아 보나유토', 'Antica Dolceria Bonajuto', '1880년 문을 연 시칠리아에서 가장 오래된 초콜릿 가게로, 낮은 온도로 만드는 모디카 초콜릿을 맛봅니다.', 'Sicily’s oldest chocolate maker, open since 1880, where you taste Modica’s cold-worked chocolate.', 'Antica Dolceria Bonajuto Modica',
            min=20, max=30, b='no'),
          H('산 조르조 대성당', 'Duomo di San Giorgio', '250여 계단 위에 선 바로크 성당으로, 탑처럼 솟은 정면이 모디카 알타를 내려다봅니다.', 'The Baroque church at the top of some 250 steps, its tower-like façade presiding over upper Modica.', 'Duomo di San Giorgio Modica',
            min=20, max=30, b='no'),
          H('산 피에트로 성당', 'San Pietro', '아래 동네 큰길의 바로크 성당으로, 계단 양옆에 열두 사도 조각이 서 있습니다.', 'The Baroque church on the lower town’s main street, its stairway lined with statues of the twelve apostles.', 'Chiesa di San Pietro Modica',
            min=15, max=20, b='no'),
          H('백작의 성과 시계탑', 'Castello dei Conti & clock tower', '바위 언덕 위 옛 성터의 시계탑으로, 골짜기에 층층이 들어선 도시가 내려다보입니다.', 'The clock tower on the rock of the old castle, overlooking the town stacked up the valley.', 'Castello dei Conti Modica',
            min=20, max=30, n=CHECK),
      ],
      hubs=hubs([CTA, CIY], ["['Modica (Piazzale Falcone e Borsellino)', '모디카 버스 정류장', '시라쿠사·라구사·카타니아행 버스|buses to Siracusa, Ragusa and Catania']"],
                ["['Modica', '모디카역']"]),
      itinerary={'days': [['', 3, 1, 2, 4]]},
      season='봄·가을이 좋고, 겨울엔 초콜릿 축제가 열립니다. 비탈 계단이 많아 한여름엔 무척 덥습니다.|Spring and autumn are best, with a chocolate festival in winter; lots of steep steps make midsummer hard going.',
      stay=village('시라쿠사', 'Siracusa', 'Siracusa', '버스로 약 1시간 30분입니다.', 'About 1 hr 30 by bus.', '모디카', 'Modica'),
      routes=R(('siracusa', 'modica', 'bus', 90, None), ('ragusa', 'modica', 'bus', 25, None)),
      transit=walk('아래 동네와 위 동네를 계단으로 걸어 다닙니다.', 'Walk the stairs between the lower and upper town.', ('walk', 'bus')),
      daytrips=[('siracusa', trip('modica', '버스로 약 1시간 30분. 골짜기의 바로크 도시와 모디카 초콜릿을 맛봅니다.|About 1 hr 30 by bus: the valley Baroque town and its chocolate.')),
                ('ragusa', trip('modica', '버스로 약 25분. 이웃 바로크 도시와 모디카 초콜릿을 맛봅니다.|About 25 min by bus: the neighbouring Baroque town and its chocolate.'))]),
]

# base-city sights that become these cities (photo goes to the new city's sheet as candidate ①)
MOVED = {'rome-h12': 'tivoli-h1', 'orvieto-h5': 'civita-di-bagnoregio-h1', 'como-h3': 'bellagio-h1',
         'san-gimignano-h5': 'volterra-h1', 'montepulciano-h6': 'montalcino-h1', 'montepulciano-h4': 'pienza-h1',
         'montepulciano-h5': 'pienza-h4', 'naples-h14': 'caserta-h1', 'naples-h8': 'paestum-h1', 'lecce-h6': 'otranto-h1',
         'trapani-h2': 'erice-h1', 'trapani-h3': 'erice-h2', 'siracusa-h7': 'noto-h1', 'siracusa-h8': 'modica-h1'}

ITIN = [
    ("    trips: [['티볼리|Tivoli', 12], ['오스티아 안티카|Ostia Antica', 13]],\n", "    trips: [['오스티아 안티카|Ostia Antica', 13]],\n"),
    ("    trips: [['베수비오|Vesuvius', 4], ['파에스툼|Paestum', 8], ['카세르타 왕궁|Caserta', 14]],\n", "    trips: [['베수비오|Vesuvius', 4]],\n"),
    ("  'san-gimignano': { days: [['', 2, 4, 3, 1]], trips: [['볼테라|Volterra', 5]] },\n", "  'san-gimignano': { days: [['', 2, 4, 3, 1]] },\n"),
    ("  como: { days: [['', 1, 2]], trips: [['발비아넬로와 벨라조|Balbianello & Bellagio', 4, 3], ['빌라 카를로타|Villa Carlotta', 5]] },\n",
     "  como: { days: [['', 1, 2]], trips: [['발비아넬로|Villa del Balbianello', 4], ['빌라 카를로타|Villa Carlotta', 5]] },\n"),
    ("  montepulciano: { days: [['', 1, 3, 2]], trips: [['피엔차와 발도르차|Pienza & Val d’Orcia', 4, 5], ['몬탈치노|Montalcino', 6]] },\n",
     "  montepulciano: { days: [['', 1, 3, 2]] },\n"),
    ("  orvieto: { days: [['', 2, 4, 1, 3]], trips: [['치비타 디 바뇨레조|Civita di Bagnoregio', 5]] },\n", "  orvieto: { days: [['', 2, 4, 1, 3]] },\n"),
    ("  lecce: { days: [['', 4, 1, 5, 3, 2]], trips: [['오트란토|Otranto', 6]] },\n", "  lecce: { days: [['', 4, 1, 5, 3, 2]] },\n"),
    ("  siracusa: { days: [['', 3, 4, 6, 1, 2, 5]], trips: [['노토|Noto', 7], ['모디카|Modica', 8]] },\n", "  siracusa: { days: [['', 3, 4, 6, 1, 2, 5]] },\n"),
    ("  trapani: { days: [['트라파니와 에리체|Trapani & Erice', 1, 2, 3, 4]], trips: [['마르살라|Marsala', 5], ['파비냐나|Favignana', 6]] },\n",
     "  trapani: { days: [['', 1, 4]], trips: [['마르살라|Marsala', 5], ['파비냐나|Favignana', 6]] },\n"),
]

if __name__ == '__main__':
    ES.VF = VF
    ES.MOVED = MOVED
    ES.ITIN = ITIN
    _rd, _wr = ES.rd, ES.wr

    def fix_itineraries():
        s = _rd('itinerary-it.ts')
        for old, new in ITIN:
            assert s.count(old) == 1, old
            s = s.replace(old, new)
        _wr('itinerary-it.ts', s)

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
