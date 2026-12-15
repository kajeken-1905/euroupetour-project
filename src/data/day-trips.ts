/**
 * Day trips from a base city to smaller towns that have their own city page. Travel time comes from the onward
 * routes (routes-*.ts); `how` is shown instead when there is no public-transport entry (car or tour only).
 * Text is 'ko|en'. Closures, seasons, booking rules and bus lines in the tips were checked against official
 * sources or the checked visit info in 2026-10; dated closures go in `x` so they drop out by themselves.
 */
import type { RouteMode } from '../types'

export interface RawDayTrip {
  to: string
  tip: string
  /** shown instead of a route, e.g. '차·투어로 약 45분|About 45 min by car or tour' */
  how?: string
  /** icon for `how` when it is not by car */
  mode?: RouteMode
  /** notices that stop being true after a date: ['ko|en', 'YYYY-MM-DD' (last day shown)] */
  x?: [string, string][]
}

export const DAY_TRIPS: Record<string, RawDayTrip[]> = {
  paris: [
    {
      to: 'fontainebleau',
      tip: '왕들의 궁전과 정원을 보고, 시간이 남으면 숲을 걷습니다. 궁전은 화요일 휴관입니다.|The royal palace and gardens, then a walk in the forest; the palace is closed on Tuesdays.',
    },
    {
      to: 'giverny',
      tip: '모네의 집과 정원은 4월 1일~11월 1일에만 엽니다. 베르농역에서 셔틀버스로 갈아탑니다.|Monet’s house and garden open 1 April to 1 November only; change to the shuttle bus at Vernon.',
    },
    {
      to: 'reims',
      tip: '대성당과 샴페인 하우스 견학을 묶습니다. 샴페인 하우스 견학은 예약해야 합니다.|The cathedral plus a champagne-house tour; the cellar tours must be booked.',
    },
    {
      to: 'chartres',
      tip: '스테인드글라스로 유명한 대성당과 구시가 강변을 반나절에 봅니다.|The stained-glass cathedral and the riverside old town in half a day.',
    },
    {
      to: 'rouen',
      tip: '잔 다르크의 도시. 대성당과 대형 시계, 구시가 목조 가옥을 걷습니다.|Joan of Arc’s city: the cathedral, the Gros-Horloge and half-timbered lanes.',
    },
    {
      to: 'amboise',
      tip: '앙부아즈 성과 다빈치가 말년을 보낸 클로뤼세를 봅니다. 왕복 시간이 길어 아침 일찍 출발하세요.|Amboise castle and Clos Lucé, where Leonardo spent his last years; leave early, as the ride is long.',
    },
    {
      to: 'mont-saint-michel',
      tip: '렌까지 TGV, 이어서 직행버스로 편도 약 3시간 45분이라 하루가 아주 깁니다. 수도원을 보고 성벽길에서 갯벌을 내려다봅니다. 기차·버스 연결표나 당일 투어가 편하고, 여유가 있으면 하룻밤 묵는 편이 좋습니다.|TGV to Rennes, then a direct coach: about 3 hr 45 each way, so it is a very long day. See the abbey and look over the bay from the ramparts; a combined rail-and-coach ticket or a day tour is easiest, and staying a night is better if you can.',
    },
    {
      to: 'etretat',
      tip: '생라자르역에서 르아브르까지 기차, 이어서 버스로 편도 약 3시간입니다. 코끼리 바위 절벽 위 길을 걷습니다. 노르망디 당일 투어로 옹플뢰르와 묶기도 합니다.|Train from Saint-Lazare to Le Havre, then a bus: about 3 hours each way. Walk the clifftop paths above the elephant-trunk arch; Normandy day tours often pair it with Honfleur.',
    },
    {
      to: 'honfleur',
      tip: '트루빌-도빌역까지 기차, 이어서 버스로 편도 약 3시간입니다. 인상파 화가들이 그린 비외 바생 항구와 나무로 지은 생트 카트린 성당을 봅니다. 노르망디 투어로 에트르타와 묶기도 합니다.|Train to Trouville-Deauville, then a bus: about 3 hours each way. The Vieux Bassin harbour painted by the Impressionists and the wooden Sainte-Catherine Church; Normandy tours often pair it with Étretat.',
    },
    {
      to: 'bayeux',
      tip: '생라자르역에서 기차로 약 2시간 10분입니다. 대성당과 구시가를 보고 노르망디 상륙 해변(오마하 해변, 미군 묘지)은 현지 투어로 다녀옵니다. 태피스트리 박물관은 2027년 10월 재개관 예정이라 지금은 볼 수 없습니다.|About 2 hr 10 by train from Saint-Lazare. The cathedral and old town, then a local tour to the D-Day beaches (Omaha Beach, the American Cemetery); the Tapestry museum is closed until its planned reopening in October 2027.',
    },
    {
      to: 'lille',
      tip: 'TGV로 약 1시간. 그랑 플라스와 비유 릴, 미술관을 봅니다.|About 1 hr by TGV: the Grand Place, Vieux-Lille and the art museum.',
    },
    {
      to: 'blois',
      tip: '기차로 약 1시간 30분. 블루아 왕성과 마술의 집을 봅니다.|About 1 hr 30 by train: the royal château and the House of Magic.',
    },
    {
      to: 'amiens',
      tip: '기차로 약 1시간 10분. 프랑스 최대 고딕 대성당과 수상 정원을 봅니다.|About 1 hr 10 by train: France’s largest Gothic cathedral and the floating gardens.',
    },
    {
      to: 'epernay',
      tip: '샹파뉴 거리의 샴페인 하우스 저장고를 견학합니다. 견학은 예약해야 합니다.|Cellar tours at the champagne houses on the Avenue de Champagne; tours must be booked.',
    },
    {
      to: 'versailles',
      tip: '궁전과 정원, 트리아농까지 보면 하루가 걸립니다. 궁전은 월요일 휴관이고 시간 지정 예약이 필요합니다.|The palace, gardens and Trianon fill a day; the palace is closed on Mondays and needs a timed booking.',
    },
    {
      to: 'chantilly',
      tip: '샹티이 성과 콩데 미술관, 대마구간을 봅니다. 성은 화요일 휴관입니다.|The château, the Musée Condé and the Great Stables; closed on Tuesdays.',
    },
    {
      to: 'orleans',
      tip: '잔 다르크의 도시에서 대성당과 마르트루아 광장, 잔 다르크의 집을 봅니다.|See the cathedral, Place du Martroi and the Joan of Arc house in the Maid’s own city.',
    },
  ],
  lyon: [
    {
      to: 'annecy',
      tip: '호수와 운하가 흐르는 구시가를 걷습니다. 왕복 4시간이 걸려 하루가 꽉 찹니다.|Lakeside walks and the canal-side old town; about four hours there and back makes a full day.',
    },
    {
      to: 'grenoble',
      tip: '기차로 약 1시간 20분. 구슬 케이블카로 바스티유 요새에 오릅니다.|About 1 hr 20 by train: ride the bubble cable car to the Bastille.',
    },
    {
      to: 'perouges',
      tip: '언덕 위 성벽 마을의 자갈길을 걷고, 티예이 광장에서 갈레트 드 페루주를 맛봅니다.|Walk the cobbled lanes of the walled hill town and try galette de Pérouges on Place du Tilleul.',
    },
  ],
  marseille: [
    {
      to: 'cassis',
      tip: '항구에서 칼랑크 유람선을 타거나 앙보까지 걷습니다. 6~9월엔 산불 위험으로 길이 닫히는 날이 있습니다.|Take a Calanques boat from the port or hike to En-Vau; trails can close on high fire-risk days in June–September.',
    },
    {
      to: 'aix-en-provence',
      tip: '미라보 거리와 분수, 세잔의 아틀리에를 봅니다. 아틀리에는 예약이 필요합니다.|Cours Mirabeau, the fountains and Cézanne’s studio, which needs booking.',
    },
    {
      to: 'arles',
      tip: '원형경기장과 반 고흐의 자취를 하루에 봅니다.|The Roman arena and Van Gogh’s Arles in a day.',
    },
    {
      to: 'avignon',
      tip: '교황궁과 아비뇽 다리를 봅니다. 7월 연극제 때는 매우 붐빕니다.|The Palais des Papes and the famous bridge; very busy during the July festival.',
    },
  ],
  'aix-en-provence': [
    {
      to: 'marseille',
      tip: '구항과 노트르담 드 라 가르드, 뮈셈을 하루에 봅니다.|The Old Port, Notre-Dame de la Garde and the MuCEM in a day.',
    },
    {
      to: 'moustiers-sainte-marie',
      how: '차로 약 1시간 40분|About 1 hr 40 min by car',
      tip: '마을과 생트크루아 호수, 베르동 협곡 전망 도로를 묶습니다. 차가 필요하고 하루가 깁니다.|The village, Lake Sainte-Croix and the Verdon clifftop roads; you need a car and it is a long day.',
    },
  ],
  nice: [
    {
      to: 'monaco',
      tip: '몬테카를로 카지노 광장과 왕궁, 해양 박물관을 봅니다. 기차가 가장 빠릅니다.|Casino Square, the Prince’s Palace and the Oceanographic Museum; the train is quickest.',
    },
    {
      to: 'eze',
      tip: '절벽 위 마을과 이국 정원을 보고, 모나코와 묶어 하루에 다녀오기 좋습니다.|The clifftop village and its exotic garden; easy to pair with Monaco in a day.',
    },
    {
      to: 'menton',
      tip: '레몬 도시의 파스텔빛 구시가와 장 콕토 미술관, 정원을 봅니다.|Pastel old town, the Jean Cocteau museum and gardens in the lemon town.',
    },
    {
      to: 'antibes',
      tip: '피카소 미술관과 성벽 구시가, 아침 시장을 봅니다.|The Picasso museum, the walled old town and the morning market.',
    },
    {
      to: 'cannes',
      tip: '크루아제트 거리와 구시가 쉬케 언덕을 걷습니다. 앙티브와 묶어도 좋습니다.|Walk the Croisette and Le Suquet old town; pairs well with Antibes.',
    },
    {
      to: 'saint-paul-de-vence',
      tip: '성벽 마을과 마그 재단 미술관을 봅니다. 카뉴쉬르메르역에서 Zou! 655번 버스로 갈아타며, 니스 버스표는 쓸 수 없어 기사에게 따로 삽니다.|The walled village and the Fondation Maeght; change at Cagnes-sur-Mer station to Zou! bus 655, which needs its own ticket from the driver.',
    },
    {
      to: 'grasse',
      tip: '향수 공장 견학과 국제 향수 박물관을 봅니다.|Perfume-factory tours and the International Perfume Museum.',
    },
    {
      to: 'villefranche-sur-mer',
      tip: '콕토 예배당과 오브스퀴르 거리를 보고 만의 해변에서 쉽니다.|The Cocteau Chapel, the Rue Obscure and the beach on the bay.',
    },
  ],
  cannes: [
    {
      to: 'antibes',
      tip: '피카소 미술관과 성벽 구시가, 캅 당티브 산책로를 걷습니다.|The Picasso museum, the walled old town and the Cap d’Antibes coastal path.',
    },
    {
      to: 'grasse',
      tip: '향수 공장 견학과 향수 박물관을 봅니다.|Perfume-factory tours and the perfume museum.',
    },
    {
      to: 'saint-tropez',
      tip: '봄~가을 일부 요일에 다니는 배로 갑니다(오전 출발, 늦은 오후 귀환). 항구와 시타델을 봅니다.|By the boat that sails on set days from spring to autumn (out in the morning, back late afternoon): the harbour and the citadel.',
    },
    {
      to: 'monaco',
      tip: '몬테카를로와 왕궁, 해양 박물관을 봅니다.|Monte-Carlo, the Prince’s Palace and the Oceanographic Museum.',
    },
  ],
  montpellier: [
    {
      to: 'sete',
      tip: '운하 가 해산물 식당과 생클레르산 전망을 봅니다.|Seafood by the canals and the view from Mont Saint-Clair.',
    },
    {
      to: 'nimes',
      tip: '원형경기장과 메종 카레, 오후엔 버스 터미널에서 liO 121번 버스(약 45분)로 퐁뒤가르에 다녀옵니다.|The arena and Maison Carrée, then liO bus 121 from the bus station to the Pont du Gard (about 45 min).',
    },
    {
      to: 'aigues-mortes',
      how: '차로 약 40분|About 40 min by car',
      tip: '성벽 위를 걷고 분홍 소금밭을 봅니다. 여름엔 그로뒤루아 해변과 묶어도 좋습니다.|Walk the ramparts and see the pink salt pans; in summer add the beaches at Le Grau-du-Roi.',
    },
  ],
  nimes: [
    {
      to: 'arles',
      tip: '원형경기장과 반 고흐의 자취를 봅니다.|The Roman arena and Van Gogh’s Arles.',
    },
    {
      to: 'aigues-mortes',
      tip: '성벽 위를 걷고 분홍 소금밭을 봅니다.|Walk the ramparts and see the pink salt pans.',
    },
    {
      to: 'uzes',
      tip: '버스로 약 1시간. 공작 성과 에르브 광장의 토요일 시장을 봅니다.|About 1 hr by bus: the ducal castle and the Saturday market on the Place aux Herbes.',
    },
  ],
  toulouse: [
    {
      to: 'carcassonne',
      tip: '성벽 안 시테와 콩탈 성을 보고, 아랫마을과 미디 운하를 걷습니다.|The walled Cité and the castle, then the lower town and the Canal du Midi.',
    },
    {
      to: 'albi',
      tip: '기차로 약 1시간. 벽돌 대성당과 툴루즈 로트레크 미술관을 봅니다.|About 1 hr by train: the brick cathedral and the Toulouse-Lautrec museum.',
    },
    {
      to: 'lourdes',
      tip: '기차로 약 1시간 50분. 마사비엘 동굴과 대성당, 밤 촛불 행렬을 봅니다.|About 1 hr 50 by train: the grotto, the basilicas and the evening procession.',
    },
  ],
  perpignan: [
    {
      to: 'collioure',
      tip: '야수파 화가들이 그린 항구와 성당, 왕궁 성을 봅니다.|The harbour the Fauvists painted, the church and the royal castle.',
    },
    {
      to: 'narbonne',
      tip: '짓다 만 대성당과 로마 박물관 나르보 비아, 레 알 시장을 봅니다.|The unfinished cathedral, the Narbo Via museum and Les Halles.',
    },
  ],
  bordeaux: [
    {
      to: 'arcachon',
      tip: '필라 모래 언덕에 오르고 굴 양식장 마을에서 굴을 맛봅니다. 언덕까지는 아르카숑역에서 Baïa 3번 버스로 약 25분이며, 11~4월엔 일요일·공휴일에 다니지 않습니다.|Climb the Dune du Pilat and taste oysters in the oyster villages; Baïa bus 3 from Arcachon station takes about 25 min to the dune and does not run on Sundays and holidays from November to April.',
    },
  ],
  annecy: [
    {
      to: 'chamonix',
      tip: '몽블랑 전망대 에귀 뒤 미디에 오릅니다. 맑은 날 아침에 출발하세요.|Ride up the Aiguille du Midi for Mont Blanc; set off early on a clear day.',
      x: [['에귀 뒤 미디는 2026년 11월 2일~12월 18일 정기 점검으로 운휴합니다.|The Aiguille du Midi is shut for maintenance from 2 November to 18 December 2026.', '2026-12-18']],
    },
  ],
  avignon: [
    {
      to: 'arles',
      tip: '원형경기장과 반 고흐의 자취를 하루에 봅니다. 차가 있으면 레보드프로방스와 묶을 수 있습니다.|The arena and Van Gogh’s Arles in a day; with a car, add Les Baux-de-Provence.',
    },
    {
      to: 'nimes',
      tip: '오전에 원형경기장과 메종 카레를 보고, 오후에 liO 121번 버스(약 45분)로 퐁뒤가르에 다녀옵니다.|The arena and Maison Carrée in the morning, then liO bus 121 out to the Pont du Gard (about 45 min).',
    },
    {
      to: 'isle-sur-la-sorgue',
      tip: '일요일·목요일 오전 장날에 맞춰 가면 좋습니다. 퐁텐드보클뤼즈까지는 버스나 택시로 약 15분입니다.|Best on the Sunday or Thursday morning market; Fontaine-de-Vaucluse is about 15 minutes on by bus or taxi.',
    },
    {
      to: 'gordes',
      how: '차·투어로 약 45분|About 45 min by car or tour',
      tip: '세낭크 수도원과 루시용 오크르 길을 묶는 뤼베롱 투어가 많습니다. 대중교통은 거의 없습니다.|Luberon tours pair it with Sénanque Abbey and the Roussillon ochre trail; there is almost no public transport.',
    },
    {
      to: 'les-baux-de-provence',
      how: '차·투어로 약 30분|About 30 min by car or tour',
      tip: '빛의 채석장과 성을 보고 생레미드프로방스에 들릅니다. 여름엔 아침 일찍 가야 덜 붐빕니다.|The light shows and the castle, then Saint-Rémy-de-Provence; go early in summer to beat the crowds.',
    },
    {
      to: 'orange',
      tip: '기차로 약 15분. 무대 벽이 남은 로마 극장과 개선문을 봅니다.|About 15 min by train: the Roman theatre with its stage wall and the triumphal arch.',
    },
    {
      to: 'saint-remy-de-provence',
      tip: '반 고흐가 머문 생폴드모졸과 글라눔 유적을 보고 구시가를 걷습니다.|Van Gogh’s Saint-Paul-de-Mausole, the Glanum ruins and the old town.',
    },
    {
      to: 'chateauneuf-du-pape',
      tip: '교황의 성터에서 론강 계곡을 내려다보고 와인 저장고에서 시음합니다.|The popes’ castle ruins over the Rhône valley and a cellar tasting.',
      how: '차로 약 25분 · 버스는 드뭅니다|About 25 min by car; buses are infrequent',
    },
  ],
  rome: [
    {
      to: 'orvieto',
      tip: '절벽 위 마을의 대성당과 지하 동굴, 성 파트리치오 우물을 봅니다. 역 앞 푸니쿨라는 2026년 6월부터 정비로 멈춰 있어, 그동안은 같은 간격(10~15분)으로 다니는 대체 버스로 카헨 광장까지 오릅니다.|The clifftop cathedral, the underground caves and St Patrick’s Well; the funicular from the station has been shut for maintenance since June 2026, so a replacement bus runs up to Piazza Cahen every 10–15 min.',
    },
    {
      to: 'florence',
      tip: '고속열차로 약 1시간 반. 두오모와 우피치, 베키오 다리를 하루에 봅니다. 우피치는 예약하세요.|About 1½ hours by high-speed train: the Duomo, the Uffizi and the Ponte Vecchio in a day; book the Uffizi.',
    },
    {
      to: 'naples',
      tip: '고속열차로 약 1시간 10분. 국립 고고학 박물관과 스파카나폴리 골목을 걷고 피자를 맛봅니다.|About 1 hr 10 min by high-speed train: the Archaeological Museum, the Spaccanapoli lanes and a pizza.',
    },
    {
      to: 'pompeii',
      how: '기차로 나폴리 경유 약 2시간|About 2 hrs by train via Naples',
      mode: 'train',
      tip: '나폴리에서 시르쿰베수비아나 열차로 갈아탑니다. 유적이 넓어 반나절 이상 걸리니 아침 일찍 출발하세요.|Change at Naples to the Circumvesuviana; the site is huge and takes at least half a day, so leave early.',
    },
    {
      to: 'assisi',
      tip: '성 프란치스코 대성당과 언덕 마을을 봅니다. 역에서 마을까지는 버스로 올라갑니다.|The Basilica of St Francis and the hill town; take the bus up from the station.',
    },
    {
      to: 'tivoli',
      tip: '기차나 버스로 약 1시간. 빌라 데스테의 분수 정원과 하드리아누스의 빌라 아드리아나를 봅니다.|About 1 hr by train or bus: the fountain gardens of Villa d’Este and Hadrian’s Villa Adriana.',
    },
    {
      to: 'viterbo',
      tip: '기차로 약 1시간 50분. 교황 궁전과 중세 산 펠레그리노 구역을 봅니다.|About 1 hr 50 by train: the Palace of the Popes and the medieval San Pellegrino quarter.',
    },
    {
      to: 'l-aquila',
      tip: '버스로 약 1시간 45분. 지진 뒤 다시 일어선 아브루초의 주도와 99개 물줄기 분수를 봅니다.|About 1 hr 45 by bus: Abruzzo’s rebuilt capital and its fountain of 99 spouts.',
    },
  ],
  milan: [
    {
      to: 'como',
      tip: '호숫가를 걷고 브루나테 푸니쿨라에 오르거나 배로 벨라조까지 갑니다.|Walk the lakefront, ride the Brunate funicular or take a boat to Bellagio.',
    },
    {
      to: 'bergamo',
      tip: '언덕 위 성벽 도시 치타 알타를 걷습니다. 아래 마을에서 푸니쿨라로 올라갑니다.|Walk the walled Città Alta on its hill, reached by funicular from the lower town.',
    },
    {
      to: 'stresa',
      tip: '배로 보로메오 섬들(벨라 섬·페스카토리 섬)을 돕니다. 섬 궁전은 봄~가을에만 엽니다.|Boat out to the Borromean Islands; the island palaces open spring to autumn only.',
    },
    {
      to: 'sirmione',
      tip: '가르다 호수 반도 끝 스칼리제라 성과 카툴루스 유적을 봅니다. 데센차노까지 기차, 이후 버스나 배입니다.|The Scaliger castle and the Grotte di Catullo on Lake Garda; train to Desenzano, then bus or boat.',
    },
    {
      to: 'parma',
      tip: '대성당과 세례당을 보고 파르마 햄·치즈를 맛봅니다.|The cathedral and baptistery, plus Parma ham and Parmigiano.',
    },
    {
      to: 'verona',
      tip: '아레나와 줄리엣의 집, 에르베 광장을 봅니다.|The Arena, Juliet’s House and Piazza delle Erbe.',
    },
    {
      to: 'lugano',
      tip: '스위스 루가노 호숫가 구시가와 몬테 브레, 산살바토레 전망을 즐깁니다. 신분증을 챙기세요.|Lugano’s lakeside old town and the Monte Brè or San Salvatore views in Switzerland; bring ID.',
      x: [['산살바토레 푸니쿨라는 정상 레스토랑 공사로 2026년 11월 9일~2027년 3월 12일 운휴합니다.|The San Salvatore funicular is shut from 9 November 2026 to 12 March 2027 while the summit restaurant is rebuilt.', '2027-03-12']],
    },
  ],
  florence: [
    {
      to: 'pisa',
      tip: '사탑과 대성당이 있는 기적의 광장을 봅니다. 루카와 묶으면 하루가 알찹니다.|The Leaning Tower and the Field of Miracles; pair it with Lucca for a full day.',
    },
    {
      to: 'lucca',
      tip: '성벽 위를 자전거로 한 바퀴 돌고 원형 광장을 봅니다.|Cycle the city walls and see the oval Piazza dell’Anfiteatro.',
    },
    {
      to: 'siena',
      tip: '캄포 광장과 대성당을 봅니다. 버스가 기차보다 시내에 가깝습니다.|The Campo and the cathedral; the bus drops you closer to the centre than the train.',
    },
    {
      to: 'san-gimignano',
      tip: '중세 탑 마을. 시에나와 묶는 투어도 많고, 버스는 포지본시에서 갈아탑니다.|The medieval tower town; often toured with Siena, and buses change at Poggibonsi.',
    },
    {
      to: 'bologna',
      tip: '포르티코 거리와 두 탑, 볼로냐 음식을 즐깁니다.|Arcaded streets, the Two Towers and Bologna’s food.',
    },
    {
      to: 'cinque-terre',
      how: '기차로 피사 경유 약 2시간|About 2 hrs by train via Pisa',
      mode: 'train',
      tip: '피사에서 라스페치아로 갈아타 다섯 마을을 기차로 돕니다. 하루가 깁니다.|Change at Pisa for La Spezia and hop the five villages by train; it makes a long day.',
    },
    {
      to: 'montepulciano',
      tip: '와인 비노 노빌레의 언덕 마을. 발도르차 풍경과 묶는 투어가 편합니다.|The hill town of Vino Nobile; tours that add the Val d’Orcia countryside are easiest.',
    },
    {
      to: 'orvieto',
      tip: '절벽 위 도시의 대성당과 지하 동굴을 봅니다. 기차역에서 푸니쿨라(운휴 중엔 대체 버스)로 올라갑니다.|The cliff-top town’s cathedral and underground caves; ride up from the station by funicular (or the replacement bus while it is out of service).',
    },
    {
      to: 'assisi',
      how: '기차로 약 2시간 30분(테론톨라 환승)|About 2 hrs 30 by train (change at Terontola)',
      mode: 'train',
      tip: '성 프란치스코 대성당의 조토 프레스코를 보고 언덕 위 중세 마을을 걷습니다. 하루가 깁니다.|Giotto’s frescoes in the Basilica of St Francis and the medieval hill town; it makes a long day.',
    },
    {
      to: 'ravenna',
      how: '기차로 약 2시간(볼로냐 환승)|About 2 hrs by train (change at Bologna)',
      mode: 'train',
      tip: '산 비탈레 성당과 갈라 플라치디아 영묘의 비잔틴 모자이크를 봅니다.|The Byzantine mosaics of San Vitale and the Mausoleum of Galla Placidia.',
    },
    {
      to: 'arezzo',
      tip: '기차로 약 1시간. 피에로 델라 프란체스카의 프레스코와 그란데 광장을 봅니다.|About 1 hr by train: Piero della Francesca’s frescoes and the Piazza Grande.',
    },
  ],
  venice: [
    {
      to: 'padua',
      tip: '조토의 스크로베니 예배당(예약 필수)과 성 안토니오 성당을 봅니다.|Giotto’s Scrovegni Chapel (booking required) and the Basilica of St Anthony.',
    },
    {
      to: 'vicenza',
      tip: '팔라디오의 건축(올림피코 극장·바실리카)을 봅니다.|Palladio’s buildings, including the Teatro Olimpico and the Basilica.',
    },
    {
      to: 'verona',
      tip: '아레나와 줄리엣의 집, 에르베 광장을 봅니다.|The Arena, Juliet’s House and Piazza delle Erbe.',
    },
    {
      to: 'cortina',
      tip: '돌로미티 산악 마을. 여름엔 케이블카로 전망대에 오릅니다. 편도가 길어 아침 일찍 출발하세요.|The Dolomites resort; ride a cable car up in summer, and leave early as the bus is long.',
    },
    {
      to: 'treviso',
      tip: '기차로 약 40분. 운하 마을 구시가와 생선 시장 섬을 봅니다.|About 40 min by train: the canal-side old town and the fish-market island.',
    },
    {
      to: 'bassano-del-grappa',
      tip: '기차로 약 1시간 10분. 팔라디오의 나무 다리와 그라파의 도시를 봅니다.|About 1 hr 10 by train: Palladio’s wooden bridge and the home of grappa.',
    },
  ],
  verona: [
    {
      to: 'sirmione',
      tip: '가르다 호수 반도의 성과 로마 유적, 온천을 즐깁니다.|The lakeside castle, Roman ruins and spa on Lake Garda.',
    },
    {
      to: 'mantua',
      tip: '곤차가 가문의 두칼레 궁전과 테 궁전을 봅니다.|The Gonzaga palaces, Palazzo Ducale and Palazzo Te.',
    },
    {
      to: 'vicenza',
      tip: '팔라디오의 올림피코 극장과 바실리카를 봅니다.|Palladio’s Teatro Olimpico and Basilica.',
    },
    {
      to: 'trento',
      tip: '기차로 약 1시간. 두오모 광장과 부온콘실리오 성을 봅니다.|About 1 hr by train: the cathedral square and the Buonconsiglio Castle.',
    },
  ],
  bologna: [
    {
      to: 'modena',
      tip: '대성당과 광장(세계유산), 발사믹 식초 농가를 봅니다.|The World Heritage cathedral and square, plus a balsamic-vinegar farm.',
    },
    {
      to: 'ferrara',
      tip: '에스테 성과 성벽 위 자전거 길을 즐깁니다.|The Este castle and cycling on the city walls.',
    },
    {
      to: 'parma',
      tip: '대성당과 세례당, 파르마 햄·치즈를 즐깁니다.|The cathedral and baptistery, plus Parma ham and cheese.',
    },
    {
      to: 'ravenna',
      tip: '산 비탈레 성당 등 비잔틴 모자이크 성당들을 봅니다.|The Byzantine mosaics of San Vitale and the other churches.',
    },
    {
      to: 'rimini',
      tip: '기차로 약 1시간. 로마 다리와 개선문, 아드리아해 해변을 봅니다.|About 1 hr by train: the Roman bridge and arch, and the Adriatic beach.',
    },
  ],
  naples: [
    {
      to: 'pompeii',
      tip: '화산재에 묻힌 로마 도시. 시르쿰베수비아나 열차로 가며 반나절 이상 걸립니다.|The Roman city buried by Vesuvius; take the Circumvesuviana and allow at least half a day.',
    },
    {
      to: 'capri',
      tip: '배로 건너가 푸니쿨라로 마을에 오르고, 파도가 잔잔하면 푸른 동굴에 들어갑니다.|Ferry over, ride the funicular up and, when the sea is calm, visit the Blue Grotto.',
    },
    {
      to: 'sorrento',
      tip: '절벽 위 구시가와 레몬 가게를 걷습니다. 폼페이와 묶을 수 있습니다.|The clifftop old town and lemon shops; can be paired with Pompeii.',
    },
    {
      to: 'positano',
      how: '기차·버스로 소렌토 경유 약 2시간|About 2 hrs by train and bus via Sorrento',
      mode: 'train',
      tip: '아말피 해안 절벽 마을. 여름엔 나폴리에서 직항 배도 다닙니다.|The cliffside Amalfi Coast village; in summer boats also run direct from Naples.',
    },
    {
      to: 'ischia',
      tip: '쾌속선으로 약 1시간. 아라고네세 성과 온천 정원을 봅니다.|About 1 hr by hydrofoil: the Aragonese Castle and the thermal gardens.',
    },
    {
      to: 'caserta',
      tip: '기차로 약 40분. 부르봉 왕궁과 3km 정원을 봅니다(화요일 휴관).|About 40 min by train: the Bourbon palace and its 3 km park (closed Tuesdays).',
    },
    {
      to: 'paestum',
      tip: '지역 열차로 약 1시간 10~20분. 그리스 신전 세 채와 다이버의 무덤을 봅니다.|About 1 hr 10–20 by regional train: three Greek temples and the Tomb of the Diver.',
    },
  ],
  sorrento: [
    {
      to: 'capri',
      tip: '배로 약 25분. 푸른 동굴은 파도가 높으면 닫힙니다.|About 25 min by boat; the Blue Grotto closes in rough seas.',
    },
    {
      to: 'pompeii',
      tip: '기차로 30분. 아침 일찍 들어가야 덜 덥고 덜 붐빕니다.|30 min by train; go early to beat the heat and crowds.',
    },
    {
      to: 'positano',
      tip: '버스나 배로 가는 절벽 마을. 아말피와 묶어 하루에 돌 수 있습니다.|The cliffside village by bus or boat; can be combined with Amalfi in a day.',
    },
    {
      to: 'amalfi',
      tip: '대성당과 해안 마을. 여름엔 도로가 막혀 배가 편합니다.|The cathedral and seafront; in summer the boat beats the road traffic.',
    },
  ],
  genoa: [
    {
      to: 'portofino',
      tip: '산타 마르게리타까지 기차, 이후 버스나 배로 갑니다. 브라운 성 전망이 좋습니다.|Train to Santa Margherita, then bus or boat; great views from Castello Brown.',
    },
    {
      to: 'cinque-terre',
      tip: '다섯 마을을 기차로 옮겨 다닙니다. 친퀘테레 카드로 열차와 산책로를 함께 씁니다.|Hop between the five villages by train; the Cinque Terre Card covers trains and trails.',
    },
  ],
  pisa: [
    {
      to: 'lucca',
      tip: '성벽 위 자전거와 원형 광장을 봅니다.|Cycle the walls and see Piazza dell’Anfiteatro.',
    },
    {
      to: 'cinque-terre',
      tip: '라스페치아에서 갈아타 다섯 마을을 기차로 돕니다.|Change at La Spezia and hop between the five villages by train.',
    },
  ],
  bari: [
    {
      to: 'polignano-a-mare',
      tip: '절벽 위 하얀 구시가와 라마 모나킬레 해변을 봅니다.|The white clifftop old town and the Lama Monachile cove.',
    },
    {
      to: 'alberobello',
      tip: '고깔 지붕 집 트룰리 마을을 걷습니다.|Walk among the cone-roofed trulli.',
    },
    {
      to: 'matera',
      tip: '동굴 주거지 사씨를 걷습니다. 버스가 기차보다 빠릅니다.|Walk the cave districts, the Sassi; the bus is faster than the train.',
    },
    {
      to: 'ostuni',
      tip: '기차로 약 50분 뒤 버스. 하얀 구시가와 올리브 평원을 봅니다.|About 50 min by train, then a bus: the white old town and the olive plain.',
    },
  ],
  catania: [
    {
      to: 'taormina',
      tip: '그리스 극장과 이솔라 벨라 해변을 봅니다.|The Greek theatre and the Isola Bella beach.',
    },
    {
      to: 'siracusa',
      tip: '오르티자 섬 구시가와 네아폴리스 고고학 공원을 봅니다.|Ortigia’s old town and the Neapolis archaeological park.',
    },
    {
      to: 'ragusa',
      tip: '버스로 약 2시간. 바로크 옛 마을 라구사 이블라를 봅니다.|About 2 hrs by bus: the Baroque old quarter of Ragusa Ibla.',
    },
  ],
  palermo: [
    {
      to: 'cefalu',
      tip: '바위산 아래 노르만 대성당과 해변을 봅니다.|The Norman cathedral under the rock, and the beach.',
    },
    {
      to: 'trapani',
      tip: '버스로 약 2시간. 케이블카로 산꼭대기 마을 에리체에 오릅니다.|About 2 hrs by bus: take the cable car up to the hilltop town of Erice.',
    },
  ],
  perugia: [
    {
      to: 'assisi',
      tip: '성 프란치스코 대성당과 언덕 마을을 봅니다.|The Basilica of St Francis and the hill town.',
    },
    {
      to: 'gubbio',
      tip: '버스로 약 1시간 10분. 콘솔리 궁전과 바구니 케이블카를 봅니다.|About 1 hr 10 by bus: the Palazzo dei Consoli and the basket cable car.',
    },
    {
      to: 'spoleto',
      tip: '기차로 약 1시간 15분(폴리뇨 환승). 탑의 다리와 대성당을 봅니다.|About 1 hr 15 by train, changing at Foligno: the Ponte delle Torri and the cathedral.',
    },
  ],
  london: [
    {
      to: 'windsor',
      tip: '왕실이 지금도 쓰는 윈저 성을 봅니다. 근위병 교대식 날을 확인하세요.|Windsor Castle, still a royal home; check the guard-change days.',
    },
    {
      to: 'oxford',
      tip: '대학 칼리지들과 보들리 도서관, 래드클리프 카메라를 봅니다.|The colleges, the Bodleian Library and the Radcliffe Camera.',
    },
    {
      to: 'cambridge',
      tip: '킹스 칼리지 예배당을 보고 캠강에서 펀트를 탑니다.|King’s College Chapel and a punt on the Cam.',
    },
    {
      to: 'canterbury',
      tip: '캔터베리 대성당과 중세 골목을 걷습니다.|Canterbury Cathedral and the medieval lanes.',
    },
    {
      to: 'brighton',
      tip: '로열 파빌리온과 바닷가 부두를 봅니다.|The Royal Pavilion and the seafront pier.',
    },
    {
      to: 'bath',
      tip: '로마 목욕탕과 로열 크레센트를 봅니다. 스톤헨지 투어와 묶는 경우가 많습니다.|The Roman Baths and the Royal Crescent; often toured together with Stonehenge.',
    },
    {
      to: 'salisbury',
      tip: '대성당의 마그나 카르타를 보고 버스로 스톤헨지에 다녀옵니다.|Magna Carta in the cathedral, then the bus out to Stonehenge.',
    },
    {
      to: 'cotswolds',
      tip: '꿀빛 돌집 마을들. 마을 사이 버스가 드물어 투어가 편합니다.|Honey-stone villages; buses between them are sparse, so a tour is easiest.',
    },
    {
      to: 'stratford-upon-avon',
      tip: '셰익스피어 생가와 로열 셰익스피어 극장을 봅니다. 저녁 공연을 보면 막차를 확인하세요.|Shakespeare’s Birthplace and the Royal Shakespeare Theatre; check the last train if you stay for a show.',
    },
    {
      to: 'york',
      tip: '고속열차로 약 2시간. 요크 민스터와 성벽, 섐블스 골목을 봅니다.|About 2 hours by fast train: York Minster, the walls and the Shambles.',
    },
    {
      to: 'dover',
      tip: '고속열차로 약 1시간 10분. 도버 성과 하얀 절벽 산책로를 봅니다.|About 1 hr 10 by high-speed train: Dover Castle and the White Cliffs path.',
    },
    {
      to: 'winchester',
      tip: '제인 오스틴이 묻힌 대성당과 ‘아서 왕의 원탁’이 걸린 대홀을 봅니다.|The cathedral where Jane Austen lies and the Great Hall with the Round Table.',
    },
    {
      to: 'rye',
      tip: '자갈길 머메이드 스트리트와 교회 탑, 습지 풍경을 봅니다.|Cobbled Mermaid Street, the church tower and the marsh views.',
    },
  ],
  edinburgh: [
    {
      to: 'stirling',
      tip: '스털링 성과 월리스 기념탑을 봅니다.|Stirling Castle and the Wallace Monument.',
    },
    {
      to: 'st-andrews',
      tip: '골프의 고향과 대성당 유적, 바닷가 대학 도시를 걷습니다.|The home of golf, the cathedral ruins and the seaside university town.',
    },
    {
      to: 'glasgow',
      tip: '켈빈그로브 미술관과 매킨토시 건축을 봅니다.|Kelvingrove museum and Mackintosh architecture.',
    },
  ],
  manchester: [
    {
      to: 'liverpool',
      tip: '비틀스 스토리와 앨버트 독, 축구장 투어를 즐깁니다.|The Beatles Story, Albert Dock and a stadium tour.',
    },
    {
      to: 'york',
      tip: '요크 민스터와 성벽, 섐블스 골목을 걷습니다.|York Minster, the city walls and the Shambles.',
    },
    {
      to: 'lake-district',
      tip: '윈더미어 호수 유람선과 피터 래빗 마을을 봅니다. 하루가 깁니다.|A Windermere cruise and Beatrix Potter country; it makes a long day.',
    },
    {
      to: 'conwy',
      tip: '성벽으로 둘러싸인 웨일스의 성과 마을을 봅니다.|The walled Welsh town and its castle.',
    },
    {
      to: 'chester',
      tip: '기차로 약 1시간. 성벽을 한 바퀴 걷고 2층 회랑 상점가 로우스를 봅니다.|About 1 hr by train: walk the city walls and browse the galleried Rows.',
    },
    {
      to: 'peak-district',
      tip: '채스워스 하우스와 베이크웰 마을을 봅니다. 버스는 편수가 적으니 시간을 확인하세요.|Chatsworth House and Bakewell; buses are infrequent, so check times.',
    },
  ],
  bristol: [
    {
      to: 'bath',
      tip: '기차로 12분. 로마 목욕탕과 로열 크레센트를 봅니다.|12 minutes by train: the Roman Baths and the Royal Crescent.',
    },
  ],
  glasgow: [
    {
      to: 'stirling',
      tip: '스털링 성과 월리스 기념탑을 봅니다.|Stirling Castle and the Wallace Monument.',
    },
    {
      to: 'fort-william',
      tip: '버스로 약 3시간 10분이라 1박을 권합니다. 글렌코 계곡을 지나 벤네비스 아래 마을에 닿습니다.|About 3 hr 10 by coach, so an overnight is better: through Glencoe to the town below Ben Nevis.',
    },
    {
      to: 'loch-lomond',
      tip: '기차로 밸로크에 가서 유람선을 타고, 러스 마을을 걷습니다.|Train to Balloch, a loch cruise and a stroll round Luss.',
    },
  ],
  conwy: [
    {
      to: 'snowdonia',
      tip: '스노든산 등산 열차나 산길로 웨일스 최고봉에 오릅니다.|Climb Wales’s highest peak by the mountain railway or on foot.',
    },
  ],
  belfast: [
    {
      to: 'giants-causeway',
      tip: '육각 기둥 해안과 해안 도로를 봅니다. 대중교통은 갈아타야 해 투어가 편합니다.|The hexagonal basalt coast and the coast road; public transport needs changes, so tours are easiest.',
    },
    {
      to: 'strangford-lough',
      tip: '마운트 스튜어트 정원과 스크라보 탑에서 호수 풍경을 봅니다.|Mount Stewart’s gardens and the view from Scrabo Tower.',
    },
    {
      to: 'newcastle-mourne',
      tip: '모른 산맥 아래 해변 마을을 걷고 톨리모어 숲 공원을 봅니다.|The seaside town below the Mournes and Tollymore Forest Park.',
    },
    {
      to: 'armagh',
      tip: '언덕 위 두 성 패트릭 대성당과 천문대를 봅니다.|The two St Patrick’s cathedrals and the observatory.',
    },
  ],
  amsterdam: [
    {
      to: 'haarlem',
      tip: '기차로 17분. 그로테 마르크트와 프란스 할스 미술관을 봅니다.|17 min by train: the Grote Markt and the Frans Hals Museum.',
    },
    {
      to: 'utrecht',
      tip: '운하 테라스와 돔 탑에 오릅니다.|Canal-side wharves and the climb up the Dom Tower.',
    },
    {
      to: 'delft',
      tip: '델프트 도자기와 페르메이르의 도시를 걷습니다.|Delftware and Vermeer’s town.',
    },
    {
      to: 'the-hague',
      tip: '마우리츠하위스의 진주 귀걸이 소녀와 바닷가 스헤베닝언을 봅니다.|Girl with a Pearl Earring at the Mauritshuis and the beach at Scheveningen.',
    },
    {
      to: 'giethoorn',
      tip: '운하 마을에서 보트를 빌려 탑니다. 기차와 버스를 갈아타야 합니다.|Rent a boat in the canal village; needs a train and a bus.',
    },
    {
      to: 'rotterdam',
      tip: '큐브 하우스와 마르크탈, 에라스뮈스 다리 같은 현대 건축을 봅니다. 킨더다이크 풍차와 묶기도 합니다.|Modern architecture: the Cube Houses, the Markthal and the Erasmus Bridge; often paired with the Kinderdijk windmills.',
    },
    {
      to: 'antwerp',
      tip: '루벤스의 집과 대성당, 화려한 중앙역을 봅니다.|Rubens House, the cathedral and the grand Central Station.',
    },
    {
      to: 'leiden',
      tip: '기차로 약 35분. 운하 길을 걷고 국립 고대 유물 박물관과 1590년 식물원을 봅니다.|About 35 min by train: the canals, the National Museum of Antiquities and the botanical garden of 1590.',
    },
    {
      to: 'zaandam',
      tip: '기차로 약 15분. 잔세스칸스 풍차 마을과 잔스 박물관, 표트르 대제가 묵은 오두막을 봅니다.|About 15 min by train: the Zaanse Schans windmills, the Zaans Museum and Peter the Great’s cottage.',
    },
    {
      to: 'volendam',
      tip: '버스로 약 30분. 폴렌담 제방 거리를 걷고 배로 마르컨에 건너갑니다.|About 30 min by bus: Volendam’s dyke, then the boat across to Marken.',
    },
    {
      to: 'alkmaar',
      tip: '기차로 약 40분. 3월 말~9월 금요일 오전엔 치즈 시장이 열립니다.|About 40 min by train; the cheese market runs on Friday mornings from late March to September.',
    },
    {
      to: 'hoorn',
      tip: '기차로 약 35분. 옛 항구와 로더 스테인 광장을 보고, 운행일엔 증기 기관차를 탑니다.|About 35 min by train: the old harbour and the Roode Steen, plus the steam tram on running days.',
    },
  ],
  rotterdam: [
    {
      to: 'delft',
      tip: '기차로 12분. 구시가와 델프트 도자기 공방을 봅니다.|12 min by train: the old town and a Delftware workshop.',
    },
    {
      to: 'the-hague',
      tip: '마우리츠하위스와 의회 건물 비넨호프를 봅니다.|The Mauritshuis and the Binnenhof parliament.',
    },
    {
      to: 'gouda',
      tip: '기차로 약 20분. 마르크트 광장의 시청과 계량소, 스테인드글라스로 유명한 성 요한 교회를 봅니다.|About 20 min by train: the city hall and weigh house on the Markt and the Sint-Janskerk’s stained glass.',
    },
    {
      to: 'dordrecht',
      tip: '기차로 약 15분. 옛 항구와 대교회, 판 게인의 집을 봅니다.|About 15 min by train: the old harbours, the Grote Kerk and Huis Van Gijn.',
    },
    {
      to: 'kinderdijk',
      tip: '메트로와 버스로 약 1시간 10분. 세계유산 풍차 19기를 걸어서 둘러봅니다.|About 1 hr 10 by metro and bus: walk among the 19 World Heritage windmills.',
    },
  ],
  brussels: [
    {
      to: 'bruges',
      tip: '운하와 종탑, 마르크트 광장을 봅니다.|The canals, the Belfry and the Markt.',
    },
    {
      to: 'ghent',
      tip: '반 에이크의 제단화와 그라슬레이 강변을 봅니다.|Van Eyck’s altarpiece and the Graslei quays.',
    },
    {
      to: 'antwerp',
      tip: '루벤스의 집과 대성당, 화려한 중앙역을 봅니다.|Rubens House, the cathedral and the grand Central Station.',
    },
    {
      to: 'leuven',
      tip: '대학 도서관과 시청사, 맥주 거리를 즐깁니다.|The university library, the Town Hall and the beer bars.',
    },
    {
      to: 'dinant',
      tip: '절벽 아래 양파 지붕 성당과 성채를 봅니다.|The onion-domed church under the cliff and the citadel.',
    },
    {
      to: 'mechelen',
      tip: '기차로 약 20분. 성 롬바우츠 탑에 오르고 카제르너 도신과 베긴회 수녀원을 봅니다.|About 20 min by train: climb St Rumbold’s Tower, then Kazerne Dossin and the beguinage.',
    },
    {
      to: 'waterloo',
      tip: '기차와 버스로 약 45분. 사자의 언덕에 오르고 기념관·파노라마와 우고몽 농장을 봅니다.|About 45 min by train and bus: climb the Lion’s Mound, then the memorial, the panorama and Hougoumont farm.',
    },
    {
      to: 'mons',
      tip: '기차로 약 55분. 세계유산 바로크 종탑과 그랑플라스, 문다네움을 봅니다.|About 55 min by train: the World Heritage Baroque belfry, the Grand-Place and the Mundaneum.',
    },
    {
      to: 'namur',
      tip: '기차로 약 1시간. 케이블카로 성채에 올라 두 강이 만나는 곳을 내려다봅니다.|About an hour by train: ride the cable car up to the citadel above the meeting of two rivers.',
    },
  ],
  bruges: [
    {
      to: 'ghent',
      tip: '기차로 25분. 그라슬레이 강변과 성 바보 대성당을 봅니다.|25 min by train: the Graslei and St Bavo’s Cathedral.',
    },
    {
      to: 'ostend',
      tip: '기차로 약 15분. 해변을 걷고 범선 메르카토르호와 앙소르의 집을 봅니다.|About 15 min by train: the beach, the Mercator tall ship and Ensor’s house.',
    },
    {
      to: 'damme',
      tip: '운하 길을 따라 자전거로 약 30분. 중세 시청과 풍차가 있는 책의 마을입니다(봄~가을엔 유람선).|About 30 min by bike along the canal: a book town with a medieval town hall and a windmill (boats from spring to autumn).',
    },
    {
      to: 'ypres',
      tip: '기차로 약 1시간 30분(코르트레이크 환승). 1차대전 박물관과 메닌 게이트를 봅니다. 저녁 8시 라스트 포스트를 보려면 하룻밤 묵는 게 좋습니다.|About 1 hr 30 by train (change at Kortrijk): the war museum and the Menin Gate; stay the night to see the 8 pm Last Post.',
    },
  ],
  'luxembourg-city': [
    {
      to: 'vianden',
      tip: '언덕 위 비안덴 성을 보고 체어리프트를 탑니다. 체어리프트는 부활절~10월 중순에만 운행합니다.|Vianden Castle on its hill and the chairlift, which runs from Easter to mid-October only.',
    },
    {
      to: 'echternach',
      tip: '뮐러탈 바위 숲길(뮐러탈 트레일)을 걷습니다.|Walk the rock forests of the Mullerthal Trail.',
    },
    {
      to: 'remich',
      tip: '모젤 강변 포도밭과 와인 저장고를 봅니다.|Moselle vineyards and wine cellars.',
    },
    {
      to: 'clervaux',
      tip: '기차로 약 1시간. 성에서 사진전 ‘인간 가족’을 보고 숲길로 수도원에 오릅니다(월·화요일 휴관).|About an hour by train: The Family of Man in the castle, then the woodland path up to the abbey (closed Mondays and Tuesdays).',
    },
    {
      to: 'trier',
      tip: '기차로 약 50분. 로마 성문 포르타 니그라와 황제 목욕탕, 대성당을 봅니다.|About 50 min by train: the Roman Porta Nigra, the imperial baths and the cathedral.',
    },
  ],
  helsinki: [
    {
      to: 'porvoo',
      tip: '강가 붉은 창고와 나무집 구시가를 걷습니다.|Red riverside storehouses and the wooden old town.',
    },
    {
      to: 'tallinn',
      tip: '배로 건너가 중세 구시가를 봅니다.|Ferry over for the medieval old town.',
    },
    {
      to: 'espoo',
      tip: '메트로로 약 15분. EMMA 미술관과 타피올라 전원도시를 봅니다.|About 15 min by metro: the EMMA museum and the Tapiola garden city.',
    },
    {
      to: 'jarvenpaa',
      tip: '근교 열차로 약 30분. 시벨리우스의 집 아이놀라와 투술라 호수의 화가 집을 봅니다(아이놀라는 5~9월).|About 30 min by commuter train: Sibelius’s home Ainola and the painters’ houses on Lake Tuusula (Ainola May–September).',
    },
  ],
  stockholm: [
    {
      to: 'uppsala',
      tip: '대성당과 대학, 옛 웁살라의 왕릉 언덕을 봅니다.|The cathedral, the university and the royal mounds of Old Uppsala.',
    },
    {
      to: 'mariefred',
      tip: '기차와 버스로 약 1시간. 그립스홀름 성과 목조 마을을 보고, 여름엔 증기선으로 돌아옵니다.|About 1 hr by train and bus: Gripsholm Castle and the wooden town, with a steamboat back in summer.',
    },
  ],
  copenhagen: [
    {
      to: 'roskilde',
      tip: '덴마크 왕들이 잠든 대성당과 바이킹 선박 박물관을 봅니다.|The cathedral of the Danish kings and the Viking Ship Museum.',
    },
    {
      to: 'malmo',
      tip: '외레순 다리를 건너 스웨덴의 구시가와 터닝 토르소를 봅니다.|Cross the Øresund Bridge to Sweden’s old town and the Turning Torso.',
    },
    {
      to: 'odense',
      tip: '안데르센의 고향과 안데르센 박물관을 봅니다.|Hans Christian Andersen’s birthplace and museum.',
    },
  ],
  vienna: [
    {
      to: 'bratislava',
      tip: '성과 구시가를 반나절에 봅니다. 기차나 도나우강 배로 갑니다.|The castle and old town in half a day, by train or Danube boat.',
    },
    {
      to: 'linz',
      tip: '도나우 강변의 렌토스 미술관과 아르스 일렉트로니카 센터를 보고 산악 트램으로 푀스틀링베르크에 오릅니다.|The Lentos and the Ars Electronica Center on the Danube, then the mountain tram up the Pöstlingberg.',
    },
    {
      to: 'durnstein',
      tip: '크렘스에서 버스로 뒤른슈타인에 가 파란 탑과 성터를 보고, 봄~가을엔 배로 멜크 수도원까지 올라갑니다.|By bus from Krems to Dürnstein for the blue tower and the castle ruins, then in season the boat up to Melk Abbey.',
    },
    {
      to: 'sopron',
      tip: '기차로 약 1시간 30분. 국경 너머 헝가리의 중세 성벽 도시와 불의 탑을 봅니다.|About 1 hr 30 by train: Hungary’s walled medieval border town and its Firewatch Tower.',
    },
    {
      to: 'krems',
      tip: '기차로 약 1시간 10분. 바하우 입구의 구시가와 쿤스트마일레 미술관을 봅니다.|About 1 hr 10 by train: the Wachau gateway town and its Kunstmeile museums.',
    },
    {
      to: 'baden',
      tip: '기차로 약 30분. 베토벤하우스와 온천 공원을 보고 온천을 즐깁니다(박물관 월요일 휴관).|About 30 min by train: the Beethovenhaus, the spa park and a soak (museum closed Mondays).',
    },
    {
      to: 'semmering',
      tip: '기차로 1시간 30분~1시간 45분. 세계유산 젬머링 철도의 고가교와 산악 휴양지를 봅니다.|About 1½–1¾ hr by train: the viaducts of the World Heritage Semmering Railway and the old mountain resort.',
    },
  ],
  budapest: [
    {
      to: 'eger',
      tip: '성채와 미나레트, 미녀의 계곡 와인 저장고를 즐깁니다.|The castle, the minaret and the wine cellars of the Valley of Beautiful Women.',
    },
    {
      to: 'szentendre',
      tip: '도나우강 가 예술가 마을의 골목과 정교회 성당, 마르치판 가게를 걷습니다. 스칸젠까지 보면 하루가 꽉 찹니다.|The artists’ town on the Danube: lanes, Orthodox churches and marzipan shops; adding the Skanzen fills the day.',
    },
    {
      to: 'tihany',
      tip: '기차와 버스로 약 2시간 20분. 언덕 위 수도원에서 발라톤 호수를 내려다보고 분화구 호수를 걷습니다.|About 2 hrs 20 by train and bus: Lake Balaton from the abbey on the hill, and a walk round the crater lake.',
      how: '기차·버스로 약 2시간 20분(발라톤퓌레드 환승)|About 2 hrs 20 by train and bus (change at Balatonfüred)',
    },
    {
      to: 'gyor',
      tip: '기차로 약 1시간 20분. 바로크 구시가와 대성당을 보고 판논할마 대수도원까지 다녀옵니다.|About 1 hr 20 by train: the Baroque old town and cathedral, plus Pannonhalma Archabbey.',
    },
    {
      to: 'holloko',
      tip: '버스로 약 2시간 30분(환승). 유네스코 팔로츠 민속 마을과 언덕 위 성을 봅니다.|About 2 hrs 30 by bus with a change: the UNESCO Palóc village and its hilltop castle.',
    },
    {
      to: 'esztergom',
      tip: '기차로 약 1시간 15분. 대성당 돔에 오르고 다리를 걸어 슬로바키아에 다녀옵니다.|About 1 hr 15 by train: climb the basilica dome and walk the bridge into Slovakia.',
    },
    {
      to: 'godollo',
      tip: '기차로 약 35분. 시시 황후의 방이 있는 바로크 왕궁과 정원을 봅니다.|About 35 min by train: the Baroque palace with Empress Sisi’s rooms and its park.',
    },
    {
      to: 'visegrad-hu',
      tip: '버스로 약 1시간 15분, 여름엔 배로도 갑니다. 성채에서 다뉴브 굽이를 내려다봅니다.|About 1 hr 15 by bus, or by boat in summer: the Danube Bend from the citadel.',
    },
    {
      to: 'vac',
      tip: '서역에서 기차로 약 30~40분. 바로크 광장과 미라 박물관 메멘토 모리를 봅니다(월요일 휴관).|About 30–40 min by train from Nyugati: the Baroque square and the Memento Mori mummy museum (closed Mondays).',
    },
    {
      to: 'tata',
      tip: '기차로 약 1시간. 호숫가의 성과 영국식 정원을 걷습니다.|About 1 hr by train: the lakeside castle and the English Garden.',
    },
    {
      to: 'siofok',
      tip: '남역에서 기차로 약 1시간 35분. 여름엔 벌러톤 호숫가에서 해수욕을 즐깁니다.|About 1 hr 35 by train from Déli: a summer swim in Lake Balaton.',
    },
  ],
  prague: [
    {
      to: 'karlovy-vary',
      tip: '온천 회랑을 걸으며 광천수를 마셔 봅니다.|Walk the spa colonnades and taste the mineral springs.',
    },
    {
      to: 'cesky-krumlov',
      tip: '블타바강이 감싼 구시가와 성을 봅니다. 직행 버스가 기차보다 편합니다.|The old town in the Vltava loop and the castle; the direct bus beats the train.',
    },
    {
      to: 'dresden',
      tip: '츠빙거 궁전과 프라우엔 교회, 엘베 강변을 봅니다. 엘베강 계곡을 따라가는 기차 풍경이 좋습니다.|The Zwinger, the Frauenkirche and the Elbe riverside; the train follows the scenic Elbe valley.',
    },
    {
      to: 'plzen',
      tip: '기차로 약 1시간 35분. 필스너 우르켈 양조장 투어와 구시가 지하도를 봅니다.|About 1 hr 35 by train: the Pilsner Urquell brewery tour and the old-town underground.',
    },
    {
      to: 'melnik-cz',
      tip: '버스로 약 40분. 성 테라스에서 두 강의 합류를 보고 와인 저장고에서 시음합니다.|About 40 min by bus: the river confluence from the castle terrace and a tasting in the wine cellars.',
    },
    {
      to: 'konopiste',
      tip: '기차로 베네쇼프까지 약 1시간, 걸어서 성에 가 프란츠 페르디난트의 방과 장미 정원을 봅니다.|About 1 hr by train to Benešov, then a walk to the castle for Franz Ferdinand’s rooms and the rose garden.',
    },
    {
      to: 'terezin',
      tip: '버스로 약 1시간. 소요새와 게토 박물관을 보며 2차 세계대전의 역사를 돌아봅니다.|About 1 hr by bus: the Small Fortress and the Ghetto Museum, a sobering look at the Second World War.',
    },
  ],
  'ceske-budejovice': [
    {
      to: 'cesky-krumlov',
      tip: '버스로 35분. 성과 블타바강이 감싼 구시가를 봅니다.|35 min by bus: the castle and the old town in the Vltava loop.',
    },
  ],
  madrid: [
    {
      to: 'toledo',
      tip: '세 문화가 남은 언덕 위 구시가와 대성당을 봅니다.|The hilltop old town of three cultures and the cathedral.',
    },
    {
      to: 'segovia',
      tip: '로마 수도교와 알카사르를 봅니다. 새끼 돼지 요리가 유명합니다.|The Roman aqueduct and the Alcázar; famous for roast suckling pig.',
    },
    {
      to: 'salamanca',
      tip: '마요르 광장과 대학, 두 대성당을 봅니다.|The Plaza Mayor, the university and the two cathedrals.',
    },
    {
      to: 'cordoba',
      tip: '메스키타와 꽃 골목을 봅니다. 고속열차로 당일치기가 가능합니다.|The Mezquita and the flower-filled lanes; doable in a day by high-speed train.',
    },
    {
      to: 'avila',
      tip: '성벽 위를 걷고 대성당과 산 비센테 성당을 봅니다. 해 질 녘 쿠아트로 포스테스 전망대가 좋습니다.|Walk the walls and see the cathedral and San Vicente; the Cuatro Postes viewpoint is best at sunset.',
    },
    {
      to: 'cuenca',
      tip: '협곡 절벽에 매달린 집과 산 파블로 다리, 대성당을 봅니다. 고속열차역이 시내에서 멀어 버스로 구시가까지 오릅니다.|The Hanging Houses over the gorge, the San Pablo Bridge and the cathedral; the high-speed station is out of town, so take a bus up.',
    },
    {
      to: 'siguenza',
      tip: '기차로 약 1시간 40분. 요새 같은 대성당과 언덕 위 성이 있는 중세 도시입니다.|About 1 hr 40 by train: a medieval hill town with a fortress-like cathedral and castle.',
    },
    {
      to: 'el-escorial',
      tip: '세르카니아스나 버스로 약 1시간. 펠리페 2세의 수도원 겸 궁전과 왕실 묘소를 봅니다(월요일 휴관).|About 1 hr by Cercanías or bus: Philip II’s monastery-palace and the royal pantheon (closed Mondays).',
    },
    {
      to: 'alcala-de-henares',
      tip: '세르카니아스로 약 35분. 유네스코 대학과 세르반테스 생가를 봅니다.|About 35 min by Cercanías: the UNESCO university and Cervantes’s birthplace.',
    },
    {
      to: 'aranjuez',
      tip: '세르카니아스로 약 45분. 왕실의 봄 궁전과 타호강 정원을 봅니다(왕궁 월요일 휴관).|About 45 min by Cercanías: the royal spring palace and the Tagus gardens (palace closed Mondays).',
    },
    {
      to: 'chinchon',
      tip: '버스로 약 50분. 나무 발코니가 둘러싼 중세 광장에서 점심을 먹습니다.|About 50 min by bus: lunch on the medieval square ringed by wooden balconies.',
    },
  ],
  barcelona: [
    {
      to: 'montserrat',
      tip: '톱니바퀴 열차나 케이블카로 수도원에 오르고 소년 성가대(에스콜라니아) 노래를 듣습니다. 성가대는 평일 13시·일요일 12시에 부르고, 토요일과 여름방학(6월 말~8월 말)엔 없습니다.|Ride the rack railway or cable car to the monastery and hear the boys’ choir (Escolania): weekdays at 13:00 and Sundays at 12:00, never on Saturdays or in the summer break (late June to late August).',
    },
    {
      to: 'girona',
      tip: '성벽 길과 대성당, 오냐르 강변 색색의 집을 봅니다.|The city walls, the cathedral and the colourful houses on the Onyar.',
    },
    {
      to: 'tarragona',
      tip: '바닷가 로마 원형경기장과 성벽 산책로, 대성당을 봅니다.|The seaside Roman amphitheatre, the wall walk and the cathedral.',
    },
    {
      to: 'sitges',
      tip: '바다 위 곶의 성당과 해변 산책로, 루시뇰의 카우 페라트 미술관을 봅니다. 여름엔 해수욕을 더합니다.|The headland church, the seafront and Rusiñol’s Cau Ferrat Museum; add a swim in summer.',
    },
    {
      to: 'figueres',
      tip: '고속열차로 약 55분. 달리가 꾸민 극장 박물관과 별 모양 요새를 봅니다.|About 55 min by high-speed train: the Theatre-Museum Dalí designed and the star fort.',
    },
  ],
  seville: [
    {
      to: 'cordoba',
      tip: '기차로 45분. 메스키타와 꽃 골목을 봅니다.|45 min by train: the Mezquita and the flower lanes.',
    },
    {
      to: 'ronda',
      tip: '협곡 위 누에보 다리와 투우장을 봅니다.|The Puente Nuevo over the gorge and the bullring.',
    },
    {
      to: 'cadiz',
      tip: '바다로 둘러싸인 구시가의 대성당과 타비라 탑, 중앙 시장을 보고 라 칼레타 해변에서 해 지는 풍경을 봅니다.|The sea-ringed old town: the cathedral, Torre Tavira and the market, then sunset at La Caleta.',
    },
    {
      to: 'jerez',
      tip: '기차로 약 1시간. 셰리 보데가와 승마학교 공연(정해진 요일), 알카사르를 봅니다.|About 1 hr by train: a sherry bodega, the equestrian show (set days only) and the Alcázar.',
    },
    {
      to: 'arcos-de-la-frontera',
      tip: '버스로 약 2시간. ‘하얀 마을 길’의 첫 마을로, 절벽 위 광장에서 들판을 내려다봅니다.|About 2 hr by bus: the first of the White Towns, with a clifftop square over the fields.',
    },
  ],
  malaga: [
    {
      to: 'nerja',
      tip: '유럽의 발코니 전망대와 네르하 동굴을 봅니다.|The Balcón de Europa and the Nerja caves.',
    },
    {
      to: 'ronda',
      tip: '협곡 위 누에보 다리를 봅니다.|The Puente Nuevo over the gorge.',
    },
    {
      to: 'cordoba',
      tip: '기차로 1시간. 메스키타를 봅니다.|An hour by train to the Mezquita.',
    },
    {
      to: 'granada',
      tip: '알람브라를 봅니다. 입장권은 미리 예약하세요.|The Alhambra; book tickets well ahead.',
    },
    {
      to: 'antequera',
      tip: '버스로 약 1시간. 세계유산 고인돌과 알카사바를 보고, 차가 있으면 엘 토르칼에 들릅니다.|About 1 hr by bus: the World Heritage dolmens and the Alcazaba, plus El Torcal if you have a car.',
    },
    {
      to: 'frigiliana',
      tip: '버스로 약 1시간 30분(네르하 갈아타기). 꽃 화분이 걸린 하얀 계단 골목 마을입니다.|About 1 hr 30 by bus via Nerja: a white village of stepped lanes hung with flowerpots.',
    },
  ],
  granada: [
    {
      to: 'cordoba',
      tip: '메스키타와 꽃 골목을 봅니다.|The Mezquita and the flower lanes.',
    },
    {
      to: 'ubeda',
      tip: '버스로 약 2시간 20분. 우베다와 바에사의 르네상스 광장을 보고 올리브유를 맛봅니다.|About 2 hr 20 by bus: the Renaissance squares of Úbeda and Baeza, and an olive-oil tasting.',
    },
    {
      to: 'jaen',
      tip: '버스로 약 1시간 10분. 르네상스 대성당과 아랍 목욕탕, 산 위의 성을 봅니다.|About 1 hr 10 by bus: the Renaissance cathedral, the Arab baths and the mountaintop castle.',
    },
  ],
  bilbao: [
    {
      to: 'san-sebastian',
      tip: '구시가 핀초스 바와 라 콘차 해변을 즐깁니다.|Pintxos bars in the old town and La Concha beach.',
    },
    {
      to: 'logrono',
      tip: '버스로 약 1시간 40분. 시내 와이너리를 보고 저녁 라우렐 거리 핀초 바를 돕니다.|About 1 hr 40 by bus: a winery in town, then the pintxo bars of Calle Laurel in the evening.',
    },
    {
      to: 'santander',
      tip: '버스로 약 1시간 30분. 막달레나 궁전과 사르디네로 해변, 보틴 센터를 봅니다.|About 1 hr 30 by bus: the Magdalena Palace, El Sardinero and Centro Botín.',
    },
  ],
  lisbon: [
    {
      to: 'sintra',
      tip: '페나 궁전과 헤갈레이라 별장을 봅니다. 입장권은 시간 예약이 필요합니다.|Pena Palace and Quinta da Regaleira; timed tickets needed.',
    },
    {
      to: 'cascais',
      tip: '바닷가 마을과 지옥의 입, 해안 자전거 길을 즐깁니다.|The seaside town, Boca do Inferno and the coastal cycle path.',
    },
    {
      to: 'obidos',
      tip: '성벽 위를 걷고 진지냐(체리주)를 맛봅니다. 나자레·파티마와 하루에 묶는 투어가 많습니다.|Walk the walls and taste ginjinha cherry liqueur; tours often add Nazaré and Fátima in one day.',
    },
    {
      to: 'evora',
      tip: '로마 신전과 뼈 예배당을 봅니다.|The Roman temple and the Chapel of Bones.',
    },
    {
      to: 'nazare',
      tip: '큰 파도로 유명한 바닷가와 절벽 위 마을을 봅니다.|The giant-wave beach and the clifftop village.',
    },
    {
      to: 'fatima',
      tip: '성모 발현지 성당을 봅니다.|The sanctuary of the Marian apparitions.',
    },
    {
      to: 'coimbra',
      tip: '포르투갈에서 가장 오래된 대학과 조아니나 도서관을 봅니다.|Portugal’s oldest university and the Joanina Library.',
    },
    {
      to: 'aveiro',
      tip: '운하를 도는 몰리세이루 배와 코스타 노바 줄무늬 집을 봅니다. 코임브라와 묶을 수 있습니다.|Moliceiro boats on the canals and the striped houses of Costa Nova; can be paired with Coimbra.',
    },
    {
      to: 'faro',
      tip: '알가르브 해안의 구시가와 리아 포르모사 석호를 봅니다. 편도 3시간이라 하루가 깁니다. 하루 이상 묵으며 라고스까지 보는 편이 좋습니다.|Algarve old town and the Ria Formosa lagoon; three hours each way makes a long day, so staying over and adding Lagos is better.',
    },
    {
      to: 'tomar',
      tip: '템플 기사단의 그리스도 수도원과 둥근 예배당을 보고 강변 구시가를 걷습니다. 편도 2시간이라 아침 일찍 출발하세요.|The Templars’ Convent of Christ and its round church, then the riverside old town; it is 2 hours each way, so leave early.',
    },
    {
      to: 'setubal',
      tip: '기차로 약 1시간. 돌고래 관찰 배를 타거나 아라비다 해변에 갑니다.|About 1 hr by train: a dolphin-watching boat or Arrábida’s beaches.',
    },
    {
      to: 'ericeira',
      tip: '버스로 약 1시간. 서핑 해변과 하얀 어촌을 보고 해산물을 먹습니다. 가는 길에 마프라 궁전을 들러도 됩니다.|About 1 hr by bus: surf beaches, the white village and seafood; stop at Mafra Palace on the way.',
    },
    {
      to: 'sesimbra',
      tip: '어촌 해변에서 생선구이를 먹고 언덕 위 성에 오릅니다.|Grilled fish by the beach and a climb to the hilltop castle.',
    },
  ],
  porto: [
    {
      to: 'aveiro',
      tip: '몰리세이루 배로 운하를 돌고 코스타 노바 줄무늬 집을 봅니다.|Moliceiro boats on the canals and the striped houses of Costa Nova.',
    },
    {
      to: 'braga',
      tip: '봉 제수스 계단과 대성당을 봅니다.|The Bom Jesus stairway and the cathedral.',
    },
    {
      to: 'guimaraes',
      tip: '포르투갈이 시작된 성과 구시가를 봅니다.|The castle where Portugal began and the old town.',
    },
    {
      to: 'coimbra',
      tip: '대학 조아니나 도서관과 구시가를 봅니다.|The university’s Joanina Library and the old town.',
    },
    {
      to: 'peso-da-regua',
      tip: '도루선 기차로 약 2시간 15분. 강변 포도밭을 보고 킨타에서 포트와인을 맛봅니다.|About 2 hr 15 on the Douro line: riverside vineyards and a port tasting at a quinta.',
    },
    {
      to: 'amarante',
      tip: '버스로 약 1시간. 강변 다리와 수도원을 보고 수녀원 과자를 맛봅니다.|About 1 hr by bus: the bridge, the monastery and convent sweets.',
    },
    {
      to: 'viana-do-castelo',
      tip: '기차로 약 1시간 25분. 푸니쿨라로 산타 루지아 성당에 오르고 구시가 광장을 봅니다.|About 1 hr 25 by train: the funicular to Santa Luzia and the old-town square.',
    },
    {
      to: 'ponte-de-lima',
      tip: '중세 다리와 강가 광장을 걷고, 여름엔 정원 축제를 봅니다.|Walk the medieval bridge and riverside square; see the garden festival in summer.',
    },
    {
      to: 'valenca',
      tip: '버스로 약 1시간 50분. 국경 요새 도시를 걷고 다리 건너 스페인 투이에 다녀옵니다.|About 1 hr 50 by bus: the border fortress town and a walk across to Tui in Spain.',
    },
  ],
  coimbra: [
    {
      to: 'aveiro',
      tip: '기차로 30분. 운하 배와 코스타 노바를 봅니다.|30 min by train: canal boats and Costa Nova.',
    },
    {
      to: 'bucaco',
      tip: '기차로 루소에 가서 부사코 숲과 궁전 호텔을 걷습니다.|Train to Luso, then walk the Bussaco forest and palace hotel.',
    },
  ],
  faro: [
    {
      to: 'lagos',
      tip: '폰타 다 피에다데 절벽과 해변을 봅니다.|The cliffs and coves of Ponta da Piedade.',
    },
  ],
  zurich: [
    {
      to: 'lucerne',
      tip: '카펠 다리와 구시가를 보고, 날이 맑으면 리기산이나 필라투스산에 오릅니다.|The Chapel Bridge and old town, and on a clear day Mount Rigi or Pilatus.',
    },
    {
      to: 'vaduz',
      tip: '작은 나라 리히텐슈타인의 수도. 미술관과 언덕 위 성 전망을 봅니다. 사르간스에서 버스로 갈아탑니다.|Liechtenstein’s capital: the art museum and the castle view; change to a bus at Sargans.',
    },
    {
      to: 'bern',
      tip: '아케이드 구시가와 시계탑, 곰 공원을 봅니다.|The arcaded old town, the clock tower and the bear park.',
    },
    {
      to: 'interlaken',
      tip: '하더쿨름 전망대나 호수 유람선을 즐깁니다. 융프라우요흐까지 가면 하루가 꽉 찹니다.|The Harder Kulm or a lake cruise; going up to the Jungfraujoch fills the whole day.',
    },
    {
      to: 'bregenz',
      tip: '직행 기차로 브레겐츠에 가 호수 무대를 보고 펜더 케이블카에 오릅니다. 시간이 남으면 기차로 독일 린다우 섬까지 갑니다.|Direct train to Bregenz for the lake stage and the Pfänder cable car; with time to spare, hop on the train to Lindau island in Germany.',
    },
    {
      to: 'st-gallen',
      tip: '기차로 장크트갈렌에 가 수도원 도서관과 대성당을 보고 구시가를 걷습니다.|By train to St. Gallen for the Abbey Library, the cathedral and the old town.',
    },
    {
      to: 'chur',
      tip: '기차로 쿠어에 가 구시가와 대성당을 보고, 버스로 플림스에 가 라인 협곡 전망대까지 걷습니다.|By train to Chur for the old town and cathedral, then the bus to Flims and a walk to the Rhine Gorge viewpoint.',
    },
    {
      to: 'winterthur',
      tip: '기차로 20분, 뢰머홀츠와 빈터투어 미술관에서 인상파를 보고 구시가를 걷습니다. 월요일엔 미술관이 쉽니다.|Twenty minutes by train for the Impressionists at the Römerholz and the Kunst Museum, plus the old town; museums close on Mondays.',
    },
    {
      to: 'rapperswil-jona',
      tip: 'S반으로 40분, 성과 장미 정원을 보고 841m 나무다리로 호수를 건넙니다. 여름엔 돌아올 때 배를 타도 좋습니다.|Forty minutes on the S-Bahn for the castle, the rose gardens and the 841 m footbridge across the lake; in summer, come back by boat.',
    },
  ],
  geneva: [
    {
      to: 'lausanne',
      tip: '올림픽 박물관과 대성당, 라보 포도밭 테라스를 봅니다.|The Olympic Museum, the cathedral and the Lavaux vineyard terraces.',
    },
    {
      to: 'montreux',
      tip: '레만 호숫가 시용 성과 프레디 머큐리 동상을 봅니다.|Chillon Castle on the lake and the Freddie Mercury statue.',
    },
    {
      to: 'chamonix',
      tip: '에귀 뒤 미디 전망대에서 몽블랑을 봅니다. 맑은 날 아침에 출발하세요.|Mont Blanc from the Aiguille du Midi; leave early on a clear day.',
      x: [['에귀 뒤 미디는 2026년 11월 2일~12월 18일 정기 점검으로 운휴합니다.|The Aiguille du Midi is shut for maintenance from 2 November to 18 December 2026.', '2026-12-18']],
    },
    {
      to: 'annecy',
      tip: '운하가 흐르는 구시가와 호숫가를 걷습니다.|The canal-side old town and the lakefront.',
    },
    {
      to: 'carouge',
      tip: '트램으로 15분, 이탈리아풍 거리의 비스트로 테라스에서 점심이나 저녁을 먹습니다.|Fifteen minutes by tram for lunch or dinner on the bistro terraces of its Italianate streets.',
    },
    {
      to: 'evian-les-bains',
      tip: '레만호 남쪽 온천 도시의 카샤 샘과 팔레 뤼미에르를 봅니다.|See the Source Cachat and Palais Lumière in the spa town on the south shore.',
    },
  ],
  bern: [
    {
      to: 'interlaken',
      tip: '융프라우 지역으로 가는 관문. 하더쿨름 전망대나 호수 유람선을 즐깁니다.|Gateway to the Jungfrau region: the Harder Kulm viewpoint or a lake cruise.',
    },
    {
      to: 'lucerne',
      tip: '카펠 다리와 빈사의 사자상, 호수 유람선을 즐깁니다.|The Chapel Bridge, the Lion Monument and a lake cruise.',
    },
    {
      to: 'grindelwald',
      how: '기차로 인터라켄 경유 약 1시간 25분|About 1 hr 25 min by train via Interlaken',
      mode: 'train',
      tip: '피르스트 클리프 워크와 아이거 북벽 전망을 즐깁니다.|The First Cliff Walk and views of the Eiger north face.',
    },
    {
      to: 'zermatt',
      tip: '마터호른 전망대 고르너그라트에 오릅니다. 맑은 날 아침 일찍 출발하세요.|Ride up the Gornergrat for the Matterhorn; leave early on a clear day.',
      x: [['고르너그라트 열차는 2026년 11월 2~14일 공사로 운휴합니다.|The Gornergrat railway is shut for works from 2 to 14 November 2026.', '2026-11-14']],
    },
    {
      to: 'montreux',
      how: '기차로 로잔 경유 약 1시간 30분|About 1 hr 30 min by train via Lausanne',
      mode: 'train',
      tip: '레만 호숫가 시용 성과 산책로를 봅니다.|Chillon Castle and the lakeside promenade.',
    },
    {
      to: 'gruyeres',
      tip: '성벽 마을과 그뤼에르 성을 보고 치즈 공방에서 퐁뒤를 먹습니다. 시간이 남으면 카이에 초콜릿 공장에 들릅니다.|The walled village and castle, then fondue at the cheese dairy; add the Cailler chocolate factory if there is time.',
    },
    {
      to: 'kandersteg',
      tip: '직행 기차로 칸더슈테크에 가 곤돌라로 외시넨 호수에 오르고, 돌아오는 길에 블라우 호수에 들릅니다.|By direct train to Kandersteg for the gondola up to the Oeschinensee, stopping at the Blausee on the way back.',
    },
  ],
  lucerne: [
    {
      to: 'interlaken',
      tip: '골든패스 노선의 루체른–인터라켄 익스프레스로 브뤼니히 고개와 브리엔츠 호수를 지납니다.|The Luzern–Interlaken Express on the GoldenPass line, over the Brünig Pass and past Lake Brienz.',
    },
    {
      to: 'grindelwald',
      how: '기차로 인터라켄 경유 약 2시간 25분|About 2 hrs 25 min by train via Interlaken',
      mode: 'train',
      tip: '인터라켄에서 갈아타 피르스트 클리프 워크와 아이거 북벽 전망을 즐깁니다. 하루가 깁니다.|Change at Interlaken for the First Cliff Walk and the Eiger north face; it makes a long day.',
    },
    {
      to: 'zurich',
      tip: '구시가와 리마트 강변, 그로스뮌스터와 호숫가를 걷습니다.|The old town, the Limmat riverside, the Grossmünster and the lakefront.',
    },
    {
      to: 'bern',
      tip: '아케이드 구시가와 시계탑, 곰 공원, 아인슈타인 하우스를 봅니다.|The arcaded old town, the clock tower, the bear park and the Einstein House.',
    },
    {
      to: 'lugano',
      tip: '고트하르트 베이스 터널을 지나 이탈리아어권 호숫가 도시로 갑니다. 몬테 브레나 산살바토레 전망이 좋습니다.|Through the Gotthard Base Tunnel to the Italian-speaking lake town; great views from Monte Brè or San Salvatore.',
      x: [['산살바토레 푸니쿨라는 정상 레스토랑 공사로 2026년 11월 9일~2027년 3월 12일 운휴합니다.|The San Salvatore funicular is shut from 9 November 2026 to 12 March 2027 while the summit restaurant is rebuilt.', '2027-03-12']],
    },
  ],
  interlaken: [
    {
      to: 'grindelwald',
      tip: '피르스트 전망대와 클리프 워크, 아이거 북벽 전망을 즐깁니다.|First and its Cliff Walk, with views of the Eiger north face.',
    },
    {
      to: 'lauterbrunnen',
      tip: '기차로 라우터브루넨에 가 슈타우프바흐 폭포를 보고, 케이블카와 산악 열차로 뮈렌에 올라 절벽 위 마을을 걷습니다.|By train to Lauterbrunnen for the Staubbach Falls, then the cable car and mountain railway up to Mürren on its cliff.',
    },
  ],
  lausanne: [
    {
      to: 'montreux',
      tip: '기차로 20분. 시용 성과 호숫가 산책로를 걷습니다.|20 min by train: Chillon Castle and the lakeside promenade.',
    },
    {
      to: 'evian-les-bains',
      tip: '배로 호수를 건너 카샤 샘과 호숫가 시내를 봅니다.|Cross the lake by boat to the Source Cachat and the lakeside town.',
    },
  ],
  berlin: [
    {
      to: 'potsdam',
      tip: '상수시 궁전과 정원을 봅니다. 베를린 교통권 ABC 구역으로 갈 수 있습니다.|Sanssouci Palace and park; covered by a Berlin ABC-zone ticket.',
    },
    {
      to: 'leipzig',
      tip: '바흐의 토마스 교회와 동독 시절 월요 시위의 니콜라이 교회를 봅니다.|Bach’s St Thomas Church and St Nicholas, home of the 1989 Monday protests.',
    },
    {
      to: 'dresden',
      tip: '츠빙거 궁전과 프라우엔 교회, 엘베 강변 테라스를 봅니다.|The Zwinger, the Frauenkirche and the Brühl Terrace on the Elbe.',
    },
    {
      to: 'wittenberg',
      tip: '종교 개혁의 도시에서 루터 하우스와 논제의 문이 있는 성 교회를 봅니다.|Luther House and the Castle Church with the Theses Door, in the town of the Reformation.',
    },
    {
      to: 'wolfsburg',
      tip: '아우토슈타트 전시관과 카 타워를 보고 파에노 과학관에 들릅니다. 직통 ICE 시간에 맞춰 가세요.|The Autostadt pavilions and Car Towers, then phaeno; time it for a direct ICE.',
    },
    {
      to: 'lubbenau',
      tip: '슈프레발트 물길을 거룻배로 따라가 마을 레데에 들릅니다.|A punt along the Spreewald channels to the village of Lehde.',
    },
  ],
  munich: [
    {
      to: 'fussen',
      tip: '노이슈반슈타인 성을 봅니다. 입장권은 시간 예약이 필요하고 성까지 언덕을 걸어 오릅니다.|Neuschwanstein Castle; timed tickets are needed and it is an uphill walk to the gate.',
    },
    {
      to: 'nuremberg',
      tip: '카이저부르크 성과 구시가, 전범 재판 기념관을 봅니다.|The Kaiserburg, the old town and the Nuremberg Trials memorial.',
    },
    {
      to: 'salzburg',
      tip: '모차르트 생가와 호엔잘츠부르크 성을 봅니다.|Mozart’s birthplace and Hohensalzburg Fortress.',
    },
    {
      to: 'regensburg',
      tip: '도나우강 돌다리와 대성당, 세계유산 구시가를 걷습니다. 시간이 남으면 버스로 발할라에 다녀옵니다.|The Danube stone bridge, the cathedral and the World Heritage old town; add the Walhalla by bus if there is time.',
    },
    {
      to: 'berchtesgaden',
      tip: '편도가 길지만 쾨니히스제 호수 배와 오버잘츠베르크 기록관을 묶을 수 있습니다. 아침 일찍 출발하세요.|A long ride, but you can pair the Königssee boat with the Obersalzberg Documentation Centre; leave early.',
    },
    {
      to: 'garmisch-partenkirchen',
      tip: '맑은 날 톱니바퀴 열차와 케이블카로 추크슈피체에 오르고, 내려와 파르트나흐 협곡을 걷습니다.|On a clear day, cogwheel train and cable car up the Zugspitze, then a walk through the Partnach Gorge.',
    },
    {
      to: 'augsburg',
      tip: '세계에서 가장 오래된 사회 주택 푸거라이와 황금의 방을 봅니다.|The Fuggerei, the world’s oldest social housing, and the Golden Hall.',
    },
    {
      to: 'landshut',
      tip: '세계에서 가장 높은 벽돌 교회 탑과 고딕 박공 거리, 언덕 위 성을 봅니다.|The world’s tallest brick church tower, the Gothic main street and the hilltop castle.',
    },
    {
      to: 'chiemsee',
      tip: '배로 헤렌킴제 궁전과 프라우엔 섬을 둘러봅니다.|By boat to Herrenchiemsee Palace and the Fraueninsel.',
    },
    {
      to: 'ingolstadt',
      tip: '아우디 무제움 모빌레와 구시가의 아잠 성당, 신 궁전을 묶습니다.|The Audi museum mobile plus the old town’s Asam Church and New Castle.',
    },
    {
      to: 'oberammergau',
      tip: '벽화 마을과 린더호프 궁전을 묶습니다. 아침 일찍 출발하세요.|The painted village plus Linderhof Palace; leave early.',
    },
  ],
  frankfurt: [
    {
      to: 'heidelberg',
      tip: '언덕 위 고성과 철학자의 길, 옛 다리를 걷습니다.|The castle ruins, the Philosophers’ Walk and the Old Bridge.',
    },
    {
      to: 'wurzburg',
      tip: '레지덴츠와 알테 마인 다리, 마리엔베르크 요새를 봅니다.|The Residenz, the Old Main Bridge and Marienberg Fortress.',
    },
    {
      to: 'rudesheim',
      tip: '케이블카로 니더발트 기념비에 오른 뒤 배로 라인 계곡을 내려가 로렐라이를 지나고, 강변 기차로 돌아옵니다. 배는 4~10월이 중심입니다.|Cable car to the Niederwald Monument, a boat down the Rhine Gorge past the Lorelei and the riverside train back; boats run mainly April–October.',
      x: [['2026년 12월 12일까지 뤼데스하임–마인츠 사이 철도 공사로 대체버스가 다녀 프랑크푸르트에서 약 1시간 30분 걸립니다.|Until 12 December 2026, works between Rüdesheim and Mainz mean replacement buses, so it takes about 1 hr 30 from Frankfurt.', '2026-12-12']],
    },
    {
      to: 'darmstadt',
      tip: '예술가 마을 마틸덴회에와 결혼 기념탑, 러시아 예배당을 봅니다.|The Mathildenhöhe artists’ colony, its Wedding Tower and the Russian Chapel.',
    },
    {
      to: 'marburg',
      tip: '성 엘리자베트 교회와 언덕 위 성, 목조 가옥 골목을 걷습니다.|St Elizabeth’s Church, the hilltop castle and the half-timbered lanes.',
    },
    {
      to: 'mainz',
      tip: '구텐베르크의 도시에서 대성당과 샤갈의 창을 보고 구시가 와인 주점에 들릅니다.|Gutenberg’s city: the cathedral, Chagall’s windows and an old-town wine tavern.',
    },
    {
      to: 'wiesbaden',
      tip: '쿠어하우스와 온천, 네로베르크 산악열차(3월 말~10월)를 봅니다.|The Kurhaus, the springs and the Nerobergbahn (late March to October).',
    },
    {
      to: 'fulda',
      tip: 'ICE로 1시간 거리의 바로크 도시에서 대성당과 궁전을 봅니다.|The cathedral and palace of the Baroque town, an hour away by ICE.',
    },
  ],
  stuttgart: [
    {
      to: 'heidelberg',
      tip: '고성과 대학 도시 구시가를 걷습니다.|The castle and the university old town.',
    },
    {
      to: 'ulm',
      tip: '세계에서 가장 높은 대성당 첨탑에 오르고 어부 지구를 걷습니다.|Climb the world’s tallest church steeple and stroll the Fishermen’s Quarter.',
    },
    {
      to: 'ludwigsburg',
      tip: '궁전 가이드 투어와 블뤼엔데스 바로크 정원을 묶습니다. 정원은 겨울에 쉽니다.|A palace tour plus the Blühendes Barock gardens; the gardens close in winter.',
    },
    {
      to: 'tubingen',
      tip: '네카어 강변과 횔덜린 탑, 구시가 광장을 걷고 호엔튀빙겐 성에 오릅니다.|The Neckar front and Hölderlin Tower, the old-town squares and Hohentübingen Castle.',
    },
  ],
  nuremberg: [
    {
      to: 'rothenburg',
      tip: '성벽으로 둘러싸인 중세 마을. 슈타이나흐와 안스바흐에서 갈아탑니다.|The walled medieval town; change at Steinach or Ansbach.',
    },
    {
      to: 'bamberg',
      tip: '강 위의 구 시청사와 대성당, 작은 베네치아를 걷고 슐렝케를라에서 훈제 맥주를 맛봅니다.|The town hall on the river, the cathedral and Little Venice, then smoked beer at the Schlenkerla.',
    },
    {
      to: 'wurzburg',
      tip: '레지덴츠의 계단실 천장화를 보고 알테 마인 다리에서 프랑켄 와인을 마십니다. 오후엔 마리엔베르크 요새에 오릅니다.|The Residenz staircase fresco, a glass of Franconian wine on the Old Main Bridge, then up to Marienberg Fortress.',
    },
    {
      to: 'regensburg',
      tip: '돌다리와 대성당, 탑 저택이 늘어선 구시가를 걷고 소시지 주방에서 점심을 먹습니다.|The stone bridge, the cathedral and the old town of tower houses, with lunch at the sausage kitchen.',
    },
    {
      to: 'bayreuth',
      tip: '바로크 변경백 오페라 극장과 바그너의 집을 봅니다.|The Baroque Margravial Opera House and Wagner’s home.',
    },
    {
      to: 'ingolstadt',
      tip: '아우디 박물관과 구시가를 봅니다.|The Audi museum and the old town.',
    },
  ],
  hamburg: [
    {
      to: 'lubeck',
      tip: '기차로 약 50분. 홀스텐 문과 벽돌 고딕 교회, 마르치판 가게를 봅니다.|About 50 min by train: the Holstentor, Brick Gothic churches and the marzipan shop.',
    },
    {
      to: 'bremen',
      tip: '기차로 약 1시간. 시청과 롤란트 상, 브레멘 음악대 동상, 슈노어 골목을 봅니다.|About 1 hr by train: the town hall and Roland, the Town Musicians statue and the Schnoor lanes.',
    },
    {
      to: 'luneburg',
      tip: '소금으로 부를 쌓은 한자 도시의 벽돌 박공 광장과 옛 항구를 걷습니다.|Stroll the brick-gabled squares and old harbour of the salt-rich Hanseatic town.',
    },
    {
      to: 'kiel',
      tip: '킬 피오르의 해안 산책로와 운하 갑문을 봅니다. 6월 하순엔 킬 주간이 열립니다.|The fjord promenade and the canal locks; Kiel Week runs in late June.',
    },
    {
      to: 'schleswig',
      tip: '옛 공국 수도의 대성당과 바이킹 교역지 하이타부를 봅니다.|The old ducal capital’s cathedral and the Viking town of Hedeby.',
      how: '기차로 약 1시간 40분|About 1 hr 40 by train',
    },
  ],
  dresden: [
    {
      to: 'leipzig',
      tip: '토마스 교회와 니콜라이 교회를 봅니다.|St Thomas and St Nicholas churches.',
    },
    {
      to: 'hrensko',
      tip: 'S1 열차와 나룻배로 약 1시간 20분. 프라브치츠카 문과 협곡 보트를 봅니다.|About 1 hr 20 by S1 train and ferry: Pravčická brána and the gorge boats.',
    },
    {
      to: 'gorlitz',
      tip: '기차로 약 1시간 30분. 전쟁 피해가 없는 중세 구시가와 폴란드로 건너가는 다리를 봅니다.|About 1 hr 30 by train: an intact medieval old town and the bridge across to Poland.',
    },
    {
      to: 'meissen',
      tip: '언덕 위 알브레히츠부르크와 대성당, 도자기 공방을 봅니다. 여름엔 엘베강 배로도 갑니다.|The hilltop Albrechtsburg, cathedral and porcelain manufactory; in summer you can go by Elbe steamer.',
    },
    {
      to: 'bad-schandau',
      tip: 'S반으로 라텐역에 내려 바스타이 다리를 걷고, 바트샨다우로 옮겨 키르니치 계곡 전차를 탑니다.|S-Bahn to Rathen for the Bastei Bridge, then on to Bad Schandau for the Kirnitzschtal tram.',
    },
    {
      to: 'bautzen',
      tip: '소르브 문화의 도시에서 탑과 대성당, 오르텐부르크를 봅니다.|The towers, the cathedral and the Ortenburg in the city of Sorbian culture.',
    },
  ],
  athens: [
    {
      to: 'sounion',
      tip: '바다 위 절벽의 포세이돈 신전에서 해 지는 풍경을 봅니다.|Sunset at the Temple of Poseidon on the sea cliff.',
    },
    {
      to: 'delphi',
      tip: '아폴론 신전과 원형 극장, 박물관을 봅니다. 편도 3시간이라 투어 버스로 다녀오는 경우가 많습니다.|The Temple of Apollo, the theatre and the museum; it is three hours each way, so many go on a tour.',
    },
    {
      to: 'nafplio',
      tip: '팔라미디 요새와 바닷가 구시가를 봅니다. 미케네·에피다우로스 유적과 묶는 투어가 많습니다.|The Palamidi fortress and the seaside old town; tours often add Mycenae and Epidaurus.',
    },
    {
      to: 'hydra',
      tip: '피레우스에서 고속선으로 가는 차 없는 섬. 항구와 선장 저택을 보고 바위 해변에서 수영합니다.|The car-free island by fast boat from Piraeus: the harbour, captains’ mansions and a swim off the rocks.',
    },
    {
      to: 'aegina',
      tip: '피레우스에서 배로 건너가 아파이아 신전과 항구 마을을 보고 섬 피스타치오를 맛봅니다.|Over by boat from Piraeus for the Temple of Aphaia and the harbour town, with the island’s pistachios.',
    },
  ],
  split: [
    {
      to: 'trogir',
      tip: '섬 위 중세 구시가와 대성당을 봅니다.|The medieval island old town and its cathedral.',
    },
    {
      to: 'hvar',
      tip: '배로 건너가 요새에 오르고 항구를 걷습니다.|Ferry over, climb to the fortress and stroll the harbour.',
    },
    {
      to: 'sibenik',
      tip: '버스로 약 1시간 30분. 돌로만 지은 대성당을 보고 크르카 폭포까지 묶으면 하루가 꽉 찹니다.|About 1 hr 30 by bus: the all-stone cathedral, and adding the Krka falls fills the day.',
    },
    {
      to: 'primosten',
      tip: '버스로 약 1시간. 반도 마을과 돌담 포도밭, 해변을 봅니다.|About 1 hr by bus: the peninsula town, the stone-walled vineyards and its beaches.',
    },
    {
      to: 'sinj',
      tip: '버스로 약 45분. 기마 대회 알카의 박물관과 성모 성지를 봅니다.|About 45 min by bus: the Alka tournament museum and the shrine of Our Lady.',
    },
    {
      to: 'imotski',
      tip: '버스로 약 1시간 30분. 싱크홀 속 붉은 호수와 푸른 호수를 봅니다.|About 1 hr 30 by bus: the Red and Blue Lakes in their sinkholes.',
    },
  ],
  dubrovnik: [
    {
      to: 'kotor',
      tip: '만 안쪽 성벽 도시를 걸어 산 위 요새에 오릅니다. 국경 심사 때문에 시간이 더 걸릴 수 있습니다.|Walk the walled town and climb to the fortress; the border can add time.',
    },
    {
      to: 'mostar',
      tip: '스타리 모스트 다리와 오스만 구시가를 봅니다. 국경을 넘으니 여권을 챙기세요.|The Stari Most bridge and the Ottoman old town; it crosses a border, so bring your passport.',
    },
    {
      to: 'korcula',
      tip: '쾌속선으로 약 2시간(봄~가을). 성벽 구시가와 대성당을 보고 돌아옵니다.|About 2 hrs by catamaran (spring to autumn): the walled old town and the cathedral.',
    },
    {
      to: 'trebinje',
      tip: '버스로 약 1시간 15분(국경 포함). 플라타너스 광장과 오스만 다리, 수도원 와인 저장고를 봅니다.|About 1 hr 15 by bus including the border: the plane-tree square, the Ottoman bridge and the monastery wine cellar.',
    },
    {
      to: 'ston',
      tip: '버스로 약 1시간 15분. 유럽에서 가장 긴 성벽을 걷고 말리스톤에서 굴을 맛봅니다.|About 1 hr 15 by bus: walk Europe’s longest walls and eat oysters in Mali Ston.',
    },
  ],
  zadar: [
    {
      to: 'plitvice',
      tip: '계단식 호수와 폭포 사이 나무 길을 걷습니다. 입장권은 날짜와 시간대가 정해져 있고, 여름엔 현장 표가 거의 없어 미리 온라인으로 삽니다.|Boardwalks among the terraced lakes and waterfalls; tickets are for a set day and time slot, and in summer buy them online ahead as few are left at the gate.',
    },
    {
      to: 'sibenik',
      tip: '버스로 약 1시간 25분. 대성당과 요새를 보고 크르카 국립공원도 함께 다녀올 수 있습니다.|About 1 hr 25 by bus: the cathedral and fortresses, and you can add Krka National Park.',
    },
    {
      to: 'nin',
      tip: '버스로 약 30분. 세계에서 가장 작은 대성당과 소금밭, 모래 해변을 봅니다.|About 30 min by bus: the smallest cathedral, the salt pans and a sandy beach.',
    },
    {
      to: 'pag',
      tip: '버스로 약 1시간. 바위섬의 계획도시와 레이스, 양젖 치즈를 맛봅니다.|About 1 hr by bus: the planned town on the rocky island, its lace and sheep’s cheese.',
    },
    {
      to: 'starigrad-paklenica',
      tip: '버스로 약 1시간. 파클레니차 국립공원의 석회암 협곡을 걷습니다.|About 1 hr by bus: hike the limestone canyons of Paklenica National Park.',
    },
  ],
  dublin: [
    {
      to: 'kilkenny',
      tip: '킬케니 성과 중세 골목(미디벌 마일), 성 카니스 대성당을 봅니다.|Kilkenny Castle, the Medieval Mile and St Canice’s Cathedral.',
    },
  ],
  cork: [
    {
      to: 'killarney',
      tip: '킬라니 국립공원과 머크로스 저택을 봅니다.|Killarney National Park and Muckross House.',
    },
    {
      to: 'kinsale',
      tip: '버스로 약 45분. 별 모양 요새 찰스 포트와 항구 마을 골목을 봅니다.|About 45 min by bus: the star-shaped Charles Fort and the harbour lanes.',
    },
  ],
  ljubljana: [
    {
      to: 'bled',
      tip: '호수 섬의 성당까지 나룻배(플레트나)를 타고, 절벽 위 성에 오릅니다.|Row out on a pletna boat to the island church and climb to the castle.',
    },
    {
      to: 'postojna',
      tip: '동굴 열차를 타고 종유석 동굴을 보고 프레드야마 성과 묶습니다.|Ride the cave train through the caverns, then add Predjama Castle.',
    },
    {
      to: 'bohinj',
      tip: '버스로 약 2시간(블레드 경유). 블레드보다 조용한 빙하 호수와 사비차 폭포를 봅니다.|About 2 hrs by bus via Bled: a quieter glacial lake than Bled and the Savica waterfall.',
    },
  ],
  sarajevo: [
    {
      to: 'mostar',
      tip: '스타리 모스트 다리와 오스만 구시가를 봅니다. 열차 풍경이 아름답습니다.|The Stari Most bridge and the Ottoman old town; the train ride is scenic.',
    },
    {
      to: 'travnik',
      tip: '오스만 시대 요새와 색칠한 모스크를 봅니다.|The Ottoman fortress and the painted mosque.',
    },
  ],
  kotor: [
    {
      to: 'budva',
      tip: '성벽 구시가와 해변을 즐깁니다.|The walled old town and the beaches.',
    },
    {
      to: 'herceg-novi',
      tip: '계단 골목과 요새가 있는 만 입구의 마을입니다.|Stepped lanes and fortresses at the mouth of the bay.',
    },
    {
      to: 'perast',
      tip: '버스로 약 25분. 바로크 해안 마을과 바위의 성모 섬을 봅니다.|About 25 min by bus: the Baroque waterfront village and Our Lady of the Rocks.',
    },
  ],
  belgrade: [
    {
      to: 'novi-sad',
      tip: '페트로바라딘 요새와 구시가를 봅니다. 고속열차로 36분입니다.|Petrovaradin Fortress and the old town; 36 min by fast train.',
    },
  ],
  'novi-sad': [
    {
      to: 'subotica',
      tip: '헝가리풍 아르누보 시청과 시나고그를 봅니다.|The Hungarian Art Nouveau town hall and synagogue.',
    },
    {
      to: 'sremski-karlovci',
      tip: '버스로 약 30분. 바로크 광장과 대성당, 베르멧 와인 저장고를 봅니다.|About 30 min by bus: the Baroque square, the cathedral and the Bermet wine cellars.',
    },
  ],
  skopje: [
    {
      to: 'tetovo',
      tip: '색칠한 모스크와 아라바티 데르비시 수도원을 봅니다.|The Painted Mosque and the Arabati Baba Tekke.',
    },
  ],
  ohrid: [
    {
      to: 'bitola',
      tip: '시로크 소카크 거리와 헤라클레아 유적을 봅니다.|Širok Sokak street and the ruins of Heraclea Lyncestis.',
    },
  ],
  limassol: [
    {
      to: 'paphos',
      tip: '고대 모자이크 유적과 왕들의 무덤을 봅니다.|The ancient mosaics and the Tombs of the Kings.',
    },
  ],
  sarande: [
    {
      to: 'gjirokaster',
      tip: '돌지붕 집의 오스만 도시와 성채를 봅니다.|The stone-roofed Ottoman town and its castle.',
    },
    {
      to: 'corfu',
      tip: '배로 건너가 코르푸 구시가와 요새를 봅니다. 여권이 필요합니다.|Ferry over for Corfu’s old town and fortresses; bring your passport.',
    },
  ],
  valletta: [
    {
      to: 'mdina',
      tip: '고요한 성벽 도시와 성채 전망을 봅니다. 라바트 지하 묘지와 묶습니다.|The silent walled city and its bastion views; pair with the Rabat catacombs.',
    },
    {
      to: 'gozo',
      tip: '배로 건너가 치타델라와 해안 절벽을 봅니다.|Ferry over for the Citadella and the coastal cliffs.',
    },
  ],
  tallinn: [
    {
      to: 'helsinki',
      tip: '배로 건너가 대성당과 시장 광장, 수오멘린나 요새를 봅니다.|Ferry over for the cathedral, Market Square and Suomenlinna.',
    },
    {
      to: 'tartu',
      tip: '대학 도시 구시가와 에스토니아 국립 박물관을 봅니다.|The university old town and the Estonian National Museum.',
    },
  ],
  riga: [
    {
      to: 'jurmala',
      tip: '긴 모래 해변과 나무 별장 거리를 걷습니다.|The long sandy beach and streets of wooden villas.',
    },
    {
      to: 'sigulda',
      tip: '가우야 국립공원과 투라이다 성을 봅니다.|Gauja National Park and Turaida Castle.',
    },
  ],
  vilnius: [
    {
      to: 'kaunas',
      tip: '구시가와 성, 전간기 모더니즘 건축을 봅니다. 트라카이 성은 빌뉴스에서 따로 가깝습니다.|The old town, the castle and interwar modernist buildings.',
    },
  ],
  nicosia: [
    {
      to: 'limassol',
      tip: '바닷가 구시가와 성, 해안 산책로를 걷습니다.|The seaside old town, the castle and the promenade.',
    },
  ],
  chisinau: [
    {
      to: 'orheiul-vechi',
      tip: '절벽 동굴 수도원과 강이 굽이치는 계곡을 봅니다.|The cliff cave monastery above the river bend.',
    },
  ],
  tbilisi: [
    {
      to: 'sighnaghi',
      tip: '카헤티 와인 지방의 언덕 마을과 성벽을 봅니다.|The hilltop wine town and walls of Kakheti.',
    },
  ],
  yerevan: [
    {
      to: 'dilijan',
      tip: '숲속 마을과 하가르친·고샤방크 수도원을 봅니다.|The forest town and the Haghartsin and Goshavank monasteries.',
    },
    {
      to: 'gyumri',
      tip: '검은 응회암 건물이 늘어선 옛 시가지를 봅니다.|The old quarter of black tuff-stone buildings.',
    },
  ],
  'north-nicosia': [
    {
      to: 'famagusta',
      tip: '베네치아 성벽과 대성당 모스크를 봅니다.|The Venetian walls and the cathedral-mosque.',
    },
  ],
  salzburg: [
    {
      to: 'hallstatt',
      tip: '호숫가 마을과 소금 광산, 스카이워크 전망대를 봅니다. 버스는 바트이슐에서 갈아타기도 합니다.|The lakeside village, the salt mine and the Skywalk; buses may change at Bad Ischl.',
    },
    {
      to: 'berchtesgaden',
      tip: '840번 버스로 국경을 넘어 쾨니히스제 호수 배를 타고 성 바르톨로메 성당까지 갑니다. 켈슈타인하우스는 2026년 10월 화재로 소실돼 갈 수 없습니다.|Bus 840 across the border to the Königssee and a boat to St Bartholomä; the Kehlsteinhaus burned down in October 2026 and cannot be visited.',
    },
    {
      to: 'linz',
      tip: '중앙 광장과 강변 미술관을 보고 푀스틀링베르크에 오릅니다. 마우트하우젠 추모관을 함께 보면 하루가 꽉 찹니다.|The Hauptplatz, the riverside museums and the Pöstlingberg; adding the Mauthausen Memorial fills the day.',
    },
    {
      to: 'bad-ischl',
      tip: '150번 버스로 볼프강 호수를 지나 황제 별장과 강변 산책로를 보고 옛 제과점에서 케이크를 먹습니다.|Bus 150 past the Wolfgangsee to the Kaiservilla and the riverside promenade, with cake at an old pastry shop.',
    },
    {
      to: 'werfen',
      tip: '오전에 얼음 동굴에 오르고 오후에 호엔베르펜 성의 맹금류 시범을 봅니다. 동굴은 5~10월에만 엽니다.|The ice cave in the morning and the birds-of-prey show at Hohenwerfen in the afternoon; the cave opens May–October only.',
    },
    {
      to: 'zell-am-see',
      tip: '기차로 첼암제에 가 슈미텐회헤 곤돌라에 오르고 호숫가를 걷습니다. 하루 더 있으면 카프룬 빙하나 고산 댐까지 갑니다.|By train to Zell am See for the Schmittenhöhe gondola and the lakeside; with another day, add the Kaprun glacier or reservoirs.',
    },
    {
      to: 'mondsee',
      tip: '140번 버스로 약 1시간. ‘사운드 오브 뮤직’ 결혼식 성당과 호숫가를 봅니다.|About 1 hr by bus 140: The Sound of Music wedding church and the lakeside.',
    },
    {
      to: 'st-gilgen',
      tip: '150번 버스로 약 50분. 모차르트하우스와 츠뵐퍼호른 케이블카, 볼프강 호수를 봅니다.|About 50 min by bus 150: the Mozart House, the Zwölferhorn cable car and the Wolfgangsee.',
    },
    {
      to: 'bad-gastein',
      tip: '기차로 약 1시간 30분. 마을 한가운데 폭포와 벨에포크 호텔가, 온천을 봅니다.|About 1½ hr by train: the waterfall in the middle of town, the Belle Époque hotels and the spa.',
    },
    {
      to: 'schladming',
      tip: '기차로 약 1시간 45분. 플라나이와 다흐슈타인 빙하 전망대에 오릅니다.|About 1¾ hr by train: the Planai and the Dachstein glacier.',
    },
  ],
  bath: [
    {
      to: 'salisbury',
      tip: '대성당의 마그나 카르타를 보고 버스로 스톤헨지에 다녀옵니다.|Magna Carta in the cathedral, then the bus to Stonehenge.',
    },
    {
      to: 'cardiff',
      how: '기차로 브리스틀 경유 약 1시간|About 1 hr by train via Bristol',
      mode: 'train',
      tip: '카디프 성과 바닷가 카디프 베이를 봅니다.|Cardiff Castle and the waterfront at Cardiff Bay.',
    },
    {
      to: 'wells',
      tip: '조각상 정면의 대성당과 해자 주교관을 보고, 글래스턴베리 토르에 오릅니다.|The statue-fronted cathedral and moated palace, then Glastonbury Tor.',
    },
  ],
  oxford: [
    {
      to: 'cotswolds',
      tip: '꿀빛 돌집 마을들. 모턴인마시까지 기차, 마을 사이는 버스나 투어로 다닙니다.|Honey-stone villages; train to Moreton-in-Marsh, then buses or a tour between villages.',
    },
  ],
  york: [
    {
      to: 'manchester',
      tip: '과학산업 박물관과 축구장 투어를 즐깁니다.|The Science and Industry Museum and a football stadium tour.',
    },
    {
      to: 'whitby',
      tip: '노스요크무어스를 넘는 버스로 바닷가에 가서 절벽 위 수도원과 항구를 보고 피시 앤 칩스를 먹습니다.|A bus over the North York Moors to the coast for the clifftop abbey, the harbour and fish and chips.',
    },
    {
      to: 'durham',
      tip: '기차로 약 45분. 언덕 위 노르만 대성당과 성, 위어강 강변 산책로를 봅니다.|About 45 min by train: the hilltop Norman cathedral and castle and the River Wear paths.',
    },
  ],
  'the-hague': [
    {
      to: 'delft',
      tip: '기차로 10분이 안 걸리고, 트램 1번으로도 갑니다. 델프트 도자기와 페르메이르의 도시를 걷습니다.|Under 10 min by train, or take tram 1: Delftware and Vermeer’s town.',
    },
    {
      to: 'rotterdam',
      tip: '큐브 하우스와 마르크탈, 에라스뮈스 다리를 봅니다.|The Cube Houses, the Markthal and the Erasmus Bridge.',
    },
    {
      to: 'leiden',
      tip: '기차로 약 11분. 렘브란트의 도시에서 운하와 박물관을 봅니다.|11 min by train: Rembrandt’s town of canals and museums.',
    },
  ],
  utrecht: [
    {
      to: 'maastricht',
      tip: '성 세르바티우스 성당과 서점이 된 도미니크 성당을 봅니다.|St Servatius and the Dominican church turned bookshop.',
    },
    {
      to: 'gouda',
      tip: '기차로 약 20분. 시청과 계량소, 성 요한 교회를 봅니다. 교회는 일요일에 쉽니다.|About 20 min by train: the city hall, weigh house and Sint-Janskerk (closed on Sundays).',
    },
    {
      to: 'arnhem',
      tip: '기차로 약 35분. 네덜란드 야외 박물관과 아른험 전투의 다리를 봅니다.|About 35 min by train: the Netherlands Open Air Museum and the bridge of the Battle of Arnhem.',
    },
    {
      to: 'den-bosch',
      tip: '기차로 약 30분. 브라반트 고딕 대성당과 히에로니무스 보스 아트 센터, 빈넨디저 물길을 봅니다.|About 30 min by train: the Brabantine Gothic cathedral, the Jheronimus Bosch Art Center and the Binnendieze.',
    },
  ],
  ghent: [
    {
      to: 'bruges',
      tip: '운하와 종탑, 마르크트 광장을 봅니다.|The canals, the Belfry and the Markt.',
    },
    {
      to: 'kortrijk',
      tip: '기차로 약 30분. 브루얼 탑과 세계유산 종탑·베긴회 수녀원을 봅니다.|About 30 min by train: the Broel Towers, the World Heritage belfry and the beguinage.',
    },
  ],
  antwerp: [
    {
      to: 'ghent',
      tip: '반 에이크의 제단화와 그라슬레이 강변을 봅니다.|Van Eyck’s altarpiece and the Graslei quays.',
    },
    {
      to: 'mechelen',
      tip: '기차로 약 17분. 대성당 탑과 흐로테 마르크트, 헷 앙커르 양조장을 봅니다.|17 min by train: the cathedral tower, the Grote Markt and the Het Anker brewery.',
    },
    {
      to: 'lier',
      tip: '기차로 약 15분. 천문 시계 치머 탑과 세계유산 베긴회 수녀원을 봅니다.|About 15 min by train: the Zimmer Tower clock and the World Heritage beguinage.',
    },
  ],
  aarhus: [
    {
      to: 'aalborg',
      tip: '구시가와 바이킹 묘지 린홀름 회예를 봅니다.|The old town and the Viking burial ground at Lindholm Høje.',
    },
  ],
  innsbruck: [
    {
      to: 'salzburg',
      tip: '모차르트 생가와 호엔잘츠부르크 성을 봅니다.|Mozart’s birthplace and Hohensalzburg Fortress.',
    },
    {
      to: 'bolzano',
      tip: '브렌네르 고개를 넘어 이탈리아로. 아이스맨 외치 박물관을 봅니다.|Over the Brenner Pass to Italy for the Ötzi Iceman museum.',
    },
    {
      to: 'garmisch-partenkirchen',
      tip: '미텐발트선 산악 철도로 국경을 넘어 추크슈피체나 파르트나흐 협곡에 갑니다.|Over the border on the Mittenwald Railway for the Zugspitze or the Partnach Gorge.',
    },
    {
      to: 'kitzbuhel',
      tip: '구시가를 걷고 하넨캄 곤돌라로 슈트라이프 출발점까지 올라갑니다.|The old town, then the Hahnenkamm gondola up to the start of the Streif.',
    },
    {
      to: 'mittenwald',
      tip: '미텐발트선을 타고 국경 너머 바이올린의 마을에 갑니다.|Over the border on the Mittenwald Railway to the violin-making village.',
    },
    {
      to: 'hall-in-tirol',
      tip: '기차로 약 10분. 조폐 박물관과 티롤에서 가장 큰 구시가를 걷습니다(박물관 월요일 휴관).|About 10 min by train: the mint museum and the largest old town in Tyrol (museum closed Mondays).',
    },
    {
      to: 'rattenberg',
      tip: '기차로 약 45분. 오스트리아에서 가장 작은 도시의 유리 공방과 구시가를 봅니다.|About 45 min by train: the glass workshops and old town of Austria’s smallest town.',
    },
    {
      to: 'kufstein',
      tip: '기차로 약 55분. 요새에 올라 정오의 영웅 오르간 연주를 듣습니다.|About 55 min by train: climb the fortress and hear the Heroes’ Organ at noon.',
    },
    {
      to: 'seefeld',
      tip: '기차(S6)로 약 40분. 카르벤델 철도를 타고 고원의 마을과 제키르흘을 봅니다.|About 40 min on the S6 up the Karwendel line: the plateau village and the Seekirchl.',
    },
    {
      to: 'mayrhofen',
      tip: '기차로 약 1시간 25분(옌바흐 환승). 칠러탈 계곡 끝 마을에서 케이블카로 산에 오릅니다.|About 1 hr 25 by train via Jenbach: cable cars up from the village at the head of the Zillertal.',
    },
  ],
  graz: [
    {
      to: 'maribor',
      tip: '드라바 강변 구시가와 세계에서 가장 오래된 포도나무를 봅니다.|The Drava riverside old town and the world’s oldest vine.',
    },
    {
      to: 'klagenfurt',
      tip: '새 코랄름 철도로 클라겐푸르트에 가 용 분수와 문장의 방을 보고 뵈르터 호숫가를 걷습니다.|Take the new Koralm line to Klagenfurt for the dragon fountain and the Hall of Arms, then a walk by the Wörthersee.',
    },
    {
      to: 'riegersburg',
      tip: '기차와 버스로 약 2시간. 화산 바위 위 성과 초콜릿 공방을 봅니다(성은 3월 말~11월 1일).|About 2 hr by train and bus: the castle on its volcanic rock and the chocolate factory (castle late March – 1 November).',
    },
    {
      to: 'mariazell',
      tip: '기차와 버스로 약 2시간 20분. 중부 유럽 최대의 성모 순례지 대성당을 봅니다.|About 2 hr 20 by train and bus: Central Europe’s greatest Marian shrine.',
    },
    {
      to: 'admont',
      tip: '기차와 버스로 약 2시간. 세계 최대의 수도원 도서관을 봅니다(겨울엔 닫는 기간이 있음).|About 2 hr by train and bus: the world’s largest monastic library (closed for part of the winter).',
    },
  ],
  brno: [
    {
      to: 'bratislava',
      tip: '성과 구시가를 반나절에 봅니다.|The castle and old town in half a day.',
    },
    {
      to: 'telc',
      tip: '르네상스 집들이 늘어선 광장과 성, 연못 산책로를 봅니다.|The square of Renaissance houses, the castle and the pond walk.',
    },
    {
      to: 'mikulov',
      tip: '성과 성스러운 언덕에 오르고 와인 저장고에서 모라비아 와인을 맛봅니다.|The castle and the Holy Hill, then Moravian wine in a cellar.',
    },
    {
      to: 'olomouc',
      tip: '기차로 약 1시간 15분. 성삼위일체 기념주와 바로크 분수, 대성당을 봅니다.|About 1 hr 15 by train: the Holy Trinity Column, the Baroque fountains and the cathedral.',
    },
    {
      to: 'znojmo',
      tip: '버스로 약 1시간 35분. 디이강 협곡 위 구시가와 지하 미로, 와인 저장고를 봅니다.|About 1 hr 35 by bus: the old town above the Dyje gorge, its underground and wine cellars.',
    },
  ],
  bratislava: [
    {
      to: 'vienna',
      tip: '쇤브룬 궁전과 슈테판 대성당을 봅니다.|Schönbrunn Palace and St Stephen’s Cathedral.',
    },
    {
      to: 'trencin',
      tip: '바위 위 트렌친 성과 구시가를 봅니다.|Trenčín Castle on its rock and the old town.',
    },
    {
      to: 'nitra',
      tip: '버스로 약 1시간 15분. 언덕 위 성과 대성당을 보고 구시가를 걷습니다.|About 1 hr 15 by bus: the hilltop castle and cathedral, then the old town.',
    },
  ],
  strasbourg: [
    {
      to: 'basel',
      tip: '라인강 구시가와 바이엘러 재단 미술관을 봅니다.|The Rhine old town and the Fondation Beyeler.',
    },
    {
      to: 'colmar',
      tip: '쁘띠트 베니스 운하와 운터린덴 미술관을 보고, 버스로 에기스하임이나 리크비르 같은 와인 마을에 들릅니다. 미술관은 화요일 휴관입니다.|The Petite Venise canals and the Unterlinden Museum, then a bus to a wine village such as Eguisheim or Riquewihr; the museum is closed on Tuesdays.',
    },
    {
      to: 'nancy',
      tip: '기차로 약 1시간 25분. 스타니슬라스 광장과 아르누보 박물관을 봅니다.|About 1 hr 25 by train: Place Stanislas and the Art Nouveau museum.',
    },
  ],
  basel: [
    {
      to: 'strasbourg',
      tip: '쁘띠 프랑스와 대성당, 유람선을 즐깁니다.|Petite France, the cathedral and a canal boat.',
    },
    {
      to: 'colmar',
      tip: '국경을 넘어 쁘띠트 베니스 운하와 운터린덴 미술관을 봅니다. 미술관은 화요일 휴관입니다.|Across the border for the Petite Venise canals and the Unterlinden Museum; the museum is closed on Tuesdays.',
    },
    {
      to: 'freiburg',
      tip: '기차로 약 40분. 고딕 대성당과 베힐레 물길, 대성당 광장 시장을 봅니다.|About 40 min by train: the Gothic minster, the Bächle channels and the minster market.',
    },
    {
      to: 'dornach',
      tip: 'S반으로 10분, 루돌프 슈타이너의 콘크리트 건물 괴테아눔을 봅니다.|Ten minutes on the S-Bahn to Rudolf Steiner’s concrete Goetheanum.',
    },
    {
      to: 'mulhouse',
      tip: '국경을 넘어 국립 자동차 박물관과 철도 박물관을 봅니다.|Across the border for the national car museum and the railway museum.',
    },
  ],
  heidelberg: [
    {
      to: 'stuttgart',
      tip: '메르세데스-벤츠와 포르쉐 박물관을 봅니다.|The Mercedes-Benz and Porsche museums.',
    },
    {
      to: 'speyer',
      tip: '대성당과 유대인 마당, 기술 박물관을 봅니다.|The cathedral, the Judenhof and the Technik Museum.',
    },
    {
      to: 'worms',
      tip: '라인강 건너 니벨룽겐의 도시에서 대성당과 유대 유산을 봅니다.|The cathedral and Jewish heritage of the city of the Nibelungs across the Rhine.',
    },
  ],
  cologne: [
    {
      to: 'frankfurt',
      tip: '뢰머 광장과 박물관 강변을 봅니다.|The Römerberg and the Museum Embankment.',
    },
    {
      to: 'cochem',
      tip: '모젤 강변 마을과 라이히스부르크 성을 봅니다. 엘츠 성까지 보려면 모젤케른역에서 숲길을 걸어 하루가 꽉 찹니다.|The Moselle town and the Reichsburg; adding Eltz Castle, a forest walk from Moselkern, fills the day.',
    },
    {
      to: 'aachen',
      tip: '기차로 약 55분. 샤를마뉴의 대성당과 시청, 온천 분수를 봅니다.|About 55 min by train: Charlemagne’s cathedral, the town hall and the thermal fountain.',
    },
    {
      to: 'bonn',
      tip: '베토벤 하우스와 박물관 거리를 보고, 시간이 되면 드라헨펠스에 오릅니다.|Beethoven’s birthplace and the Museum Mile, then the Drachenfels if time allows.',
    },
    {
      to: 'dusseldorf',
      tip: '구시가 양조장에서 알트비어를 마시고 라인 강변과 미디어 항구를 걷습니다.|Altbier in the old-town brewery taverns, then the Rhine promenade and MedienHafen.',
    },
    {
      to: 'wuppertal',
      tip: '매달린 열차 슈베베반을 끝에서 끝까지 타고 동물원과 미술관을 봅니다.|Ride the Schwebebahn end to end and see the zoo and art museum.',
    },
    {
      to: 'koblenz',
      tip: '두 강이 만나는 도이체스 에크와 에렌브라이트슈타인 요새를 봅니다.|The Deutsches Eck where the rivers meet and the Ehrenbreitstein fortress.',
    },
  ],
  gdansk: [
    {
      to: 'malbork',
      tip: '기차로 약 30분. 세계 최대의 벽돌 성인 튜턴 기사단의 말보르크 성을 봅니다.|About 30 min by train: Malbork, the Teutonic Knights’ castle and the world’s largest brick castle.',
    },
  ],
  krakow: [
    {
      to: 'zakopane',
      tip: '타트라산 아래 산악 마을. 구바우프카 언덕 케이블카와 나무 건축을 봅니다.|The mountain town under the Tatras: the Gubałówka funicular and wooden architecture.',
    },
    {
      to: 'czestochowa',
      tip: '기차로 약 1시간 35분. 야스나 구라 수도원의 검은 성모를 봅니다.|About 1 hr 35 by train: the Black Madonna at Jasna Góra.',
    },
  ],
  warsaw: [
    {
      to: 'krakow',
      tip: '고속열차로 약 2시간 20분. 중앙 광장과 바벨 성을 봅니다.|About 2 hrs 20 min by fast train: the Main Square and Wawel Castle.',
    },
    {
      to: 'lublin',
      tip: '기차로 약 1시간 50분. 언덕 위 구시가와 성 삼위일체 예배당의 프레스코를 봅니다(월요일 휴관).|About 1 hr 50 by train: the hilltop old town and the frescoes of the Holy Trinity Chapel (closed Mondays).',
    },
    {
      to: 'lodz',
      tip: '기차로 약 1시간 15분. 표트르코프스카 거리와 옛 방직 공장 마누팍투라를 봅니다.|About 1 hr 15 by train: Piotrkowska Street and the old Manufaktura mills.',
    },
  ],
  zagreb: [
    {
      to: 'plitvice',
      tip: '계단식 호수와 폭포의 국립공원. 입장권은 날짜와 시간대가 정해져 있고, 여름엔 현장 표가 거의 없어 미리 온라인으로 삽니다.|The terraced lakes and waterfalls; tickets are for a set day and time slot, and in summer buy them online ahead as few are left at the gate.',
    },
    {
      to: 'ljubljana',
      tip: '류블랴나성과 트로모스토비예 다리, 용의 다리를 봅니다.|Ljubljana Castle, the Triple Bridge and the Dragon Bridge.',
    },
    {
      to: 'sisak',
      tip: '기차로 약 1시간. 강가의 세모꼴 요새를 보고, 봄~여름엔 치고치 황새 마을까지 갑니다.|About 1 hr by train: the triangular river fortress, and from spring to summer the stork village of Čigoć.',
    },
    {
      to: 'koprivnica',
      tip: '기차로 약 1시간 15분. 포드라비나의 중심 도시와 흘레비네 나이브 아트를 봅니다.|About 1 hr 15 by train: the Podravina town and Hlebine’s naïve art.',
    },
  ],
  sofia: [
    {
      to: 'plovdiv',
      tip: '로마 원형극장과 부흥기 가옥이 있는 구시가를 봅니다.|The Roman theatre and the Revival-era houses of the old town.',
    },
  ],
  bucharest: [
    {
      to: 'brasov',
      tip: '검은 교회와 구시가를 보고, 브란 성(드라큘라 성)을 버스로 묶습니다.|The Black Church and old town, plus a bus to Bran Castle.',
    },
  ],
  sibiu: [
    {
      to: 'sighisoara',
      tip: '탑이 늘어선 성채 마을과 드라큘라 생가를 봅니다.|The towered citadel town and Vlad the Impaler’s birthplace.',
    },
  ],
  istanbul: [
    {
      to: 'bursa',
      tip: '배로 마르마라해를 건너 녹색 모스크와 울루 자미, 이스켄데르 케밥을 즐깁니다.|Ferry across the Sea of Marmara for the Green Mosque, the Grand Mosque and İskender kebab.',
    },
  ],
  reykjavik: [
    {
      to: 'selfoss',
      tip: '골든 서클과 남부 해안으로 가는 길목. 셀야란드스포스 폭포와 묶는 투어가 많습니다.|Gateway to the Golden Circle and south coast; tours often add Seljalandsfoss.',
    },
  ],
  tirana: [
    {
      to: 'berat',
      tip: '천 개의 창 도시. 언덕 위 성채 안 마을과 오누프리 박물관을 봅니다.|The town of a thousand windows, the citadel village and the Onufri Museum.',
    },
  ],
  pristina: [
    {
      to: 'prizren',
      tip: '오스만 다리와 시난 파샤 모스크, 언덕 위 요새를 봅니다.|The Ottoman bridge, the Sinan Pasha Mosque and the hilltop fortress.',
    },
  ],
  poprad: [
    {
      to: 'levoca',
      tip: '기차와 버스로 약 50분. 세계에서 가장 높은 고딕 목조 제단을 보고 스피시 성까지 묶으면 하루가 꽉 찹니다.|About 50 min by train and bus: the world’s tallest Gothic altar, and adding Spiš Castle fills the day.',
    },
  ],
  kosice: [
    {
      to: 'poprad',
      tip: '높은 타트라산으로 가는 관문. 스트르브스케 플레소 호수까지 산악 전차로 갑니다.|Gateway to the High Tatras; ride the mountain tram to Štrbské Pleso.',
    },
    {
      to: 'bardejov',
      tip: '버스로 약 1시간 15분. 유네스코 시청 광장과 고딕 제단들을 보고 목조 성당까지 둘러봅니다.|About 1 hr 15 by bus: the UNESCO-listed square, the Gothic altars and a wooden church.',
    },
    {
      to: 'levoca',
      tip: '약 1시간 30분. 파볼 장인의 제단과 스피시 성을 묶어 다녀옵니다.|About 1 hr 30: Master Paul’s altar and Spiš Castle.',
    },
  ],
  'san-sebastian': [
    {
      to: 'biarritz',
      tip: '프랑스 바스크 해안의 등대와 바위섬, 서핑 해변을 봅니다.|The lighthouse, the Rocher de la Vierge and the surf beaches of the French Basque coast.',
    },
    {
      to: 'pamplona',
      tip: '버스로 약 1시간 20분. 구시가 성벽과 엔시에로 길을 걷고 카페 이루냐에 들릅니다.|About 1 hr 20 by bus: the walls, the bull-run route and Café Iruña.',
    },
    {
      to: 'hondarribia',
      tip: '버스로 약 45분. 국경의 성벽 도시와 어부 동네의 핀초 바를 찾습니다.|About 45 min by bus: the walled border town and the pintxo bars of the fishermen’s quarter.',
    },
    {
      to: 'getaria',
      tip: '버스로 약 45분. 생선 숯불구이와 차콜리 와인의 어촌, 발렌시아가 박물관을 봅니다.|About 45 min by bus: the fishing village of grilled fish and txakoli, and the Balenciaga museum.',
    },
  ],
  cordoba: [
    {
      to: 'seville',
      tip: '기차로 45분. 대성당·히랄다 탑과 알카사르를 봅니다.|45 min by train: the cathedral, the Giralda and the Alcázar.',
    },
  ],
  galway: [
    {
      to: 'limerick',
      tip: '킹 존 성과 강변을 보고, 모허 절벽 투어와 묶기도 합니다.|King John’s Castle and the riverside; often combined with a Cliffs of Moher tour.',
    },
    {
      to: 'doolin',
      tip: '버스로 약 2시간 15분이라 투어가 편합니다. 모허 절벽과 버렌, 둘린 마을을 봅니다.|About 2 hr 15 by bus, so a tour is easier: the Cliffs of Moher, the Burren and Doolin village.',
    },
  ],
  'st-helier': [
    {
      to: 'st-peter-port',
      tip: '배로 건너가 코닛 성과 빅토르 위고의 집을 봅니다.|Ferry over for Castle Cornet and Victor Hugo’s house.',
    },
  ],
  'st-peter-port': [
    {
      to: 'sark',
      tip: '차 없는 섬. 자전거나 마차로 섬을 돌고 라 쿠페 둑길을 봅니다.|The car-free island: tour by bike or carriage and see La Coupée.',
    },
  ],
  douglas: [
    {
      to: 'castletown',
      tip: '옛 수도의 러셴 성을 봅니다. 증기 기관차(3월 중순~11월 초 운행)로 가면 더 좋습니다.|Castle Rushen in the old capital; even better by the steam railway (mid-March to early November).',
    },
    {
      to: 'peel',
      tip: '바닷가 필 성과 일몰, 훈제 청어를 즐깁니다.|Peel Castle by the sea, the sunset and kippers.',
    },
  ],
  'andorra-la-vella': [
    {
      to: 'ordino',
      tip: '돌집 마을과 산길 산책을 즐깁니다.|The stone village and mountain walks.',
    },
  ],
  reims: [
    {
      to: 'epernay',
      tip: '샹파뉴 거리를 걷고 샴페인 하우스 저장고를 견학합니다. 견학은 예약해야 합니다.|Walk the Avenue de Champagne and tour a champagne house’s cellars; tours must be booked.',
    },
  ],
  colmar: [
    {
      to: 'eguisheim',
      tip: '성을 중심으로 둥글게 감긴 골목을 걷고 와인 저장고에서 시음합니다.|Walk the lanes that ring the castle and taste at a wine cellar.',
    },
    {
      to: 'kaysersberg',
      tip: '요새 다리 옆 골목을 걷고 성터에 올라 포도밭을 내려다봅니다.|Walk the lanes by the fortified bridge and climb to the castle ruins above the vineyards.',
    },
    {
      to: 'mulhouse',
      tip: '국립 자동차 박물관과 철도 박물관(시테 뒤 트랭)을 묶어 하루를 보냅니다.|A day at the national car museum and the Cité du Train railway museum.',
    },
  ],
  concarneau: [
    {
      to: 'pont-aven',
      tip: '고갱의 마을에서 미술관을 보고 강변 숲길을 걷습니다. 미술관은 월요일에 쉽니다.|Gauguin’s village: the museum and the riverside woods; the museum closes on Mondays.',
    },
  ],
  vezelay: [
    {
      to: 'chablis',
      tip: '샤블리 와인 마을에서 시음합니다. 대중교통이 불편해 차로 갑니다.|Wine tasting in Chablis; public transport is awkward, so drive.',
      how: '차로 약 50분|About 50 min by car',
    },
  ],
  gordes: [
    {
      to: 'roussillon',
      tip: '황토 절벽 사이 길을 걷고 황토빛 마을을 둘러봅니다.|Walk among the ochre cliffs and around the ochre village.',
      how: '차로 약 15분|About 15 min by car',
    },
  ],
  'isle-sur-la-sorgue': [
    {
      to: 'fontaine-de-vaucluse',
      tip: '소르그강이 솟아나는 샘까지 강변을 걷습니다.|Walk up the river to the spring where the Sorgue rises.',
    },
  ],
  orange: [
    {
      to: 'vaison-la-romaine',
      tip: '로마 유적과 로마 다리를 보고 중세 윗마을에 오릅니다.|The Roman ruins and bridge, then up to the medieval upper town.',
    },
  ],
  'les-baux-de-provence': [
    {
      to: 'saint-remy-de-provence',
      tip: '반 고흐가 머문 생폴드모졸과 글라눔 유적, 구시가를 봅니다.|Van Gogh’s Saint-Paul-de-Mausole, the Glanum ruins and the old town.',
      how: '버스로 약 15분 · 하루 몇 편뿐|About 15 min by bus, only a few a day',
    },
  ],
  'saint-malo': [
    {
      to: 'dinan',
      tip: '중세 성벽과 제르쥐알 거리를 걷고 랑스 강변 항구로 내려갑니다.|Walk the medieval ramparts and the Rue du Jerzual down to the port on the Rance.',
    },
    {
      to: 'cancale',
      tip: '항구 굴 시장에서 굴을 맛보고 그루앵 곶까지 해안을 걷습니다.|Oysters at the harbour market, then the coastal path to the Pointe du Grouin.',
    },
  ],
  quimper: [
    {
      to: 'concarneau',
      tip: '성벽 섬 빌 클로즈를 걷고 어업 박물관을 봅니다.|Walk the walled Ville Close and visit the fishing museum.',
    },
    {
      to: 'pont-aven',
      tip: '고갱의 마을에서 미술관을 보고 강변 숲길을 걷습니다. 미술관은 월요일에 쉽니다.|Gauguin’s village: the museum and the riverside woods; the museum closes on Mondays.',
      how: '버스로 약 1시간 30분(콩카르노 환승)|About 1 hr 30 by bus, changing at Concarneau',
    },
  ],
  biarritz: [
    {
      to: 'saint-jean-de-luz',
      tip: '루이 14세가 결혼한 성당과 항구, 해변을 봅니다.|The church where Louis XIV married, the harbour and the beach.',
    },
  ],
  bayonne: [
    {
      to: 'saint-jean-de-luz',
      tip: '루이 14세가 결혼한 성당과 항구, 해변을 봅니다.|The church where Louis XIV married, the harbour and the beach.',
    },
    {
      to: 'espelette',
      tip: '고추 다발을 말리는 하얀 집 마을을 걷고 고추 가게에 들릅니다.|Walk the white village hung with drying peppers and stop at the pepper shops.',
    },
  ],
  'la-rochelle': [
    {
      to: 'ile-de-re',
      tip: '다리 건너 섬에서 자전거를 빌려 생마르탱드레 요새와 마을을 돕니다.|Over the bridge to hire a bike and ride to Saint-Martin-de-Ré’s fortifications and villages.',
    },
    {
      to: 'cognac',
      tip: '코냑 하우스 저장고를 견학하고 시음합니다. 견학은 예약하는 편이 좋습니다.|Tour and taste at a cognac house; booking is advisable.',
    },
  ],
  albi: [
    {
      to: 'cordes-sur-ciel',
      tip: '언덕 위 요새 마을의 가파른 길을 걸어 꼭대기 시장 광장까지 오릅니다.|Climb the steep streets of the hilltop fortified town to the market square.',
    },
  ],
  riquewihr: [
    {
      to: 'kaysersberg',
      tip: '요새 다리 옆 골목을 걷고 성터에 올라 포도밭을 내려다봅니다.|Walk the lanes by the fortified bridge and climb to the castle ruins above the vineyards.',
      how: '차로 약 10분 · 버스는 갈아타야 합니다|About 10 min by car; buses need a change',
    },
  ],
  dijon: [
    {
      to: 'beaune',
      tip: '오스피스 드 본과 와인 저장고 시음을 묶습니다.|The Hospices de Beaune plus a cellar tasting.',
    },
    {
      to: 'besancon',
      tip: '보방의 성채와 천문시계, 빅토르 위고 생가를 봅니다.|See Vauban’s citadel, the astronomical clock and Victor Hugo’s birthplace.',
    },
  ],
  nantes: [
    {
      to: 'angers',
      tip: '앙제 성의 묵시록 태피스트리와 대성당, 아담의 집을 봅니다.|See the Apocalypse Tapestry in Angers castle, the cathedral and the Maison d’Adam.',
    },
  ],
  tours: [
    {
      to: 'saumur',
      tip: '루아르 강가의 소뮈르 성과 카드르 누아르 승마학교를 봅니다.|See Saumur castle above the Loire and the Cadre Noir riding school.',
    },
    {
      to: 'poitiers',
      tip: '로마네스크 성당이 모인 구시가와 근교 퓌튀로스코프를 봅니다.|See the Romanesque churches of the old town and nearby Futuroscope.',
    },
  ],
  angers: [
    {
      to: 'saumur',
      tip: '소뮈르 성과 기갑 박물관, 근교 퐁트브로 수도원을 봅니다.|See Saumur castle, the tank museum and nearby Fontevraud Abbey.',
    },
  ],
  metz: [
    {
      to: 'verdun',
      tip: '지하 요새와 두오몽 납골당 등 1916년 베르됭 전투의 현장을 봅니다.|See the underground citadel, Douaumont Ossuary and other places of the 1916 battle.',
    },
  ],
  carnac: [
    {
      to: 'vannes',
      tip: '성벽 도시 반의 구시가와 모르비앙만 항구를 봅니다.|See the walled old town of Vannes and its harbour on the Gulf of Morbihan.',
    },
  ],
  honfleur: [
    {
      to: 'deauville',
      tip: '나무 산책로 레 플랑슈를 걷고 강 건너 트루빌 어시장에 들릅니다.|Walk Les Planches and cross the river to the Trouville fish market.',
    },
    {
      to: 'le-havre',
      tip: '노르망디 다리를 건너 생조제프 성당과 MuMa 미술관을 봅니다.|Cross the Pont de Normandie to Saint-Joseph and the MuMa museum.',
    },
  ],
  rouen: [
    {
      to: 'le-havre',
      tip: '페레가 다시 세운 세계유산 도심과 인상파 미술관 MuMa를 봅니다.|See Perret’s World Heritage rebuilt centre and the Impressionists at MuMa.',
    },
  ],
  lille: [
    {
      to: 'lens',
      tip: '루브르랑스의 시간의 갤러리와 탄광 지대 유산을 봅니다.|See the Galerie du temps at Louvre-Lens and the mining heritage around it.',
    },
  ],
  rocamadour: [
    {
      to: 'saint-cirq-lapopie',
      tip: '로트강 절벽 위 마을의 골목과 예인로를 걷습니다.|Walk the lanes of the cliff-top village and the towpath along the Lot.',
      how: '차로 약 1시간 10분|About 1 hr 10 min by car',
    },
  ],
  hannover: [
    {
      to: 'wolfsburg',
      tip: '아우토슈타트와 파에노 과학관을 묶습니다. 파에노는 월요일에 쉽니다.|The Autostadt plus phaeno; phaeno is closed on Mondays.',
    },
    {
      to: 'hildesheim',
      tip: '세계유산인 성 미하엘 교회와 대성당, 마르크트 광장의 목조 회관을 봅니다.|The World Heritage St Michael’s and cathedral, and the timber guild hall on the Market Square.',
    },
    {
      to: 'celle',
      tip: '목조 가옥 구시가를 걷고 첼레 성의 바로크 극장을 봅니다. 성은 월요일에 쉽니다.|Walk the half-timbered old town and see the castle’s Baroque theatre; the castle is closed on Mondays.',
    },
    {
      to: 'braunschweig',
      tip: '사자공 하인리히의 도시에서 대성당과 사자상, 미술관을 봅니다.|The cathedral, the Lion and the art museum in Henry the Lion’s city.',
    },
  ],
  hameln: [
    {
      to: 'hildesheim',
      tip: '세계유산인 성 미하엘 교회와 대성당, 마르크트 광장을 봅니다.|The World Heritage St Michael’s and cathedral, and the Market Square.',
    },
  ],
  luneburg: [
    {
      to: 'celle',
      tip: '목조 가옥 구시가와 첼레 성을 봅니다. 성은 월요일에 쉽니다.|The half-timbered old town and the castle; the castle is closed on Mondays.',
    },
  ],
  bremen: [
    {
      to: 'bremerhaven',
      tip: '기후의 집과 이민 박물관을 묶으면 하루가 꽉 찹니다.|The Klimahaus plus the Emigration Center fill a day.',
    },
  ],
  stralsund: [
    {
      to: 'binz',
      tip: '휴양지 건축이 늘어선 해변과 잔교를 걷고, 시간이 되면 버스로 야스문트 백악 절벽에 갑니다.|The resort-villa seafront and pier, and the Jasmund chalk cliffs by bus if there is time.',
    },
  ],
  mainz: [
    {
      to: 'speyer',
      tip: '황제들이 묻힌 대성당과 유대인 마당을 보고, 기술 박물관이나 팔츠 역사 박물관 가운데 하나를 고릅니다.|The cathedral of emperors and the Judenhof, then either the Technik Museum or the Historical Museum.',
    },
    {
      to: 'bacharach',
      tip: '목조 가옥 골목과 성벽 길을 걷고 베르너 예배당을 지나 슈타레크 성에 오릅니다.|The half-timbered lanes and wall walk, then up past the Werner Chapel to Stahleck Castle.',
    },
    {
      to: 'wiesbaden',
      tip: '라인강 건너 온천 도시의 쿠어하우스와 마르크트 교회를 봅니다.|The Kurhaus and Marktkirche of the spa town across the Rhine.',
    },
    {
      to: 'koblenz',
      tip: '라인강 협곡을 따라 올라가 두 강이 만나는 도시를 봅니다.|Up the Rhine gorge to the city where two rivers meet.',
    },
    {
      to: 'worms',
      tip: '황제 대성당과 루터 기념비, 세계유산 유대인 묘지를 봅니다.|The imperial cathedral, the Luther Monument and the World Heritage Jewish cemetery.',
    },
  ],
  rudesheim: [
    {
      to: 'bacharach',
      tip: '봄~가을엔 라인강 유람선으로 내려가고, 강변 기차로 돌아옵니다.|In spring to autumn, take a Rhine boat downstream and the riverside train back.',
      how: '봄~가을 유람선 · 기차는 마인츠나 코블렌츠 환승으로 약 2시간 15분|Boats in spring to autumn; by train about 2 hr 15, changing at Mainz or Koblenz',
    },
  ],
  ulm: [
    {
      to: 'tubingen',
      tip: '네카어 강변과 구시가, 호엔튀빙겐 성을 봅니다.|The Neckar front, the old town and Hohentübingen Castle.',
    },
  ],
  freiburg: [
    {
      to: 'titisee',
      tip: '호숫가를 걷거나 배를 타고, 시간이 되면 버스로 펠트베르크에 오릅니다.|A lakeside walk or boat ride, and the Feldberg by bus if there is time.',
    },
  ],
  nordlingen: [
    {
      to: 'dinkelsbuhl',
      tip: '성벽과 탑이 온전한 구시가와 성 게오르크 대성당을 걷습니다.|Walk the intact walls, towers and St George’s Minster.',
    },
  ],
  rothenburg: [
    {
      to: 'dinkelsbuhl',
      tip: '로맨틱 가도의 또 다른 성벽 도시를 걷습니다.|Walk another walled town on the Romantic Road.',
      how: '버스로 약 1시간 30분(돔뷜 환승)|About 1 hr 30 by bus, changing at Dombühl',
    },
  ],
  'garmisch-partenkirchen': [
    {
      to: 'oberammergau',
      tip: '벽화 마을과 수난극 극장을 보고 에탈 수도원, 린더호프 궁전에 들릅니다.|The painted village and the Passion Play Theatre, then Ettal Abbey and Linderhof Palace.',
    },
    {
      to: 'mittenwald',
      tip: '그림 장식 집과 바이올린 제작 박물관을 보고 카르벤델 케이블카를 탑니다.|Painted houses, the violin museum and the Karwendel cable car.',
    },
  ],
  quedlinburg: [
    {
      to: 'wernigerode',
      tip: '목조 가옥 구시가와 성을 보고, 시간이 되면 협궤 열차로 브로켄에 오릅니다.|The timber-framed old town and the castle, and the narrow-gauge train up the Brocken if there is time.',
    },
  ],
  goslar: [
    {
      to: 'wernigerode',
      tip: '목조 가옥 구시가와 성, 브로켄행 협궤 열차를 묶습니다.|The timber-framed old town, the castle and the narrow-gauge railway to the Brocken.',
    },
  ],
  wittenberg: [
    {
      to: 'dessau',
      tip: '바우하우스 건물과 마이스터하우스, 바우하우스 박물관을 봅니다.|The Bauhaus Building, the Masters’ Houses and the Bauhaus Museum.',
    },
  ],
  leipzig: [
    {
      to: 'dessau',
      tip: '바우하우스 건물과 마이스터하우스, 바우하우스 박물관을 봅니다.|The Bauhaus Building, the Masters’ Houses and the Bauhaus Museum.',
    },
    {
      to: 'halle',
      tip: '마르크트 광장과 헨델 하우스, 네브라 하늘 원반을 봅니다. 박물관은 월요일에 쉽니다.|The Market Square, the Handel House and the Nebra sky disc; the museums are closed on Mondays.',
    },
    {
      to: 'jena',
      tip: '잘레강 가 대학 도시의 차이스 천문관과 식물원을 봅니다.|The Zeiss Planetarium and botanical garden of the university city on the Saale.',
    },
  ],
  naumburg: [
    {
      to: 'halle',
      tip: '마르크트 광장과 헨델 하우스, 네브라 하늘 원반을 봅니다. 박물관은 월요일에 쉽니다.|The Market Square, the Handel House and the Nebra sky disc; the museums are closed on Mondays.',
    },
  ],
  lubeck: [
    {
      to: 'kiel',
      tip: '발트해 항구 도시의 해안 산책로와 해양 박물관을 봅니다.|The waterfront and maritime museum of the Baltic port.',
    },
  ],
  kiel: [
    {
      to: 'schleswig',
      tip: '대성당과 홀름 어촌 마을, 바이킹 박물관 하이타부를 봅니다.|The cathedral, the Holm fishing quarter and the Hedeby Viking Museum.',
    },
  ],
  wolfsburg: [
    {
      to: 'braunschweig',
      tip: '기차로 20분 거리의 옛 공국 수도를 걷습니다.|The old ducal capital, 20 min away by train.',
    },
  ],
  kassel: [
    {
      to: 'fulda',
      tip: 'ICE로 30분 거리에서 성 보니파시오의 대성당과 궁전을 봅니다.|St Boniface’s cathedral and the palace, 30 min away by ICE.',
    },
  ],
  bacharach: [
    {
      to: 'koblenz',
      tip: '라인강 협곡 북쪽 끝의 도시에서 요새와 구시가를 봅니다.|The fortress and old town at the northern end of the Rhine gorge.',
    },
  ],
  speyer: [
    {
      to: 'worms',
      tip: '같은 세계유산(SchUM)으로 묶인 보름스의 유대인 묘지와 대성당을 봅니다.|Worms’s Jewish cemetery and cathedral, listed with Speyer in the same World Heritage site.',
      how: '기차로 약 1시간(만하임·루트비히스하펜 환승)|About 1 hr by train, changing at Ludwigshafen',
    },
  ],
  konstanz: [
    {
      to: 'meersburg',
      tip: '카페리로 호수를 건너 옛 성과 새 궁전, 포도밭 골목을 걷습니다.|Cross the lake by car ferry to the old castle, the New Palace and the vineyard lanes.',
      how: '카페리로 약 20분|About 20 min by car ferry',
    },
  ],
  lindau: [
    {
      to: 'meersburg',
      tip: '보덴호 북쪽 기슭의 성 마을을 봅니다.|The castle town on the north shore of the lake.',
      how: '기차와 버스로 약 1시간 20분|About 1 hr 20 by train and bus',
    },
  ],
  bamberg: [
    {
      to: 'coburg',
      tip: '기차로 30분 거리에서 요새와 궁전, 마르크트 광장을 봅니다.|The fortress, the palace and the Market Square, 30 min away by train.',
    },
  ],
  erfurt: [
    {
      to: 'coburg',
      tip: '튀링겐 숲을 넘어 프랑켄의 요새 도시를 봅니다.|Over the Thuringian Forest to the fortress town of Franconia.',
    },
    {
      to: 'jena',
      tip: '대학 도시의 천문관과 옌타워 전망대를 봅니다.|The planetarium and the JenTower view in the university city.',
    },
    {
      to: 'gotha',
      tip: '기차로 15분 거리의 프리덴슈타인 궁전과 바로크 극장을 봅니다. 월요일엔 쉽니다.|Friedenstein Palace and its Baroque theatre, 15 min away by train; closed on Mondays.',
    },
  ],
  gorlitz: [
    {
      to: 'bautzen',
      tip: '기차로 30분 거리의 탑의 도시를 봅니다.|The city of towers, 30 min away by train.',
    },
  ],
  weimar: [
    {
      to: 'jena',
      tip: '기차로 15분 거리에서 차이스 천문관과 식물원을 봅니다.|The Zeiss Planetarium and the botanical garden, 15 min away by train.',
    },
  ],
  eisenach: [
    {
      to: 'gotha',
      tip: '옛 공국 수도의 프리덴슈타인 궁전과 오랑주리를 봅니다.|Friedenstein Palace and the orangery in the old ducal capital.',
    },
  ],
  hoorn: [
    {
      to: 'enkhuizen',
      tip: '기차로 약 25분. 조이데르해 박물관과 드로메다리스 성문을 봅니다.|About 25 min by train: the Zuiderzee Museum and the Drommedaris gateway.',
    },
  ],
  'viana-do-castelo': [
    {
      to: 'valenca',
      tip: '기차로 약 35분. 별 모양 요새 안 구시가를 걷고 국제 다리를 건너 스페인 투이 대성당까지 갑니다.|About 35 min by train: the walled old town, then across the international bridge to Tui Cathedral in Spain.',
    },
  ],
  groningen: [
    {
      to: 'leeuwarden',
      tip: '기차로 약 40분. 기울어진 올더호버 탑과 프리스 박물관, 도자기 박물관을 봅니다.|About 40 min by train: the leaning Oldehove, the Fries Museum and the ceramics museum.',
    },
  ],
  zwolle: [
    {
      to: 'deventer',
      tip: '기차로 약 25분. 브링크 광장의 계량소와 큰 교회, 베르흐 구역을 걷습니다.|About 25 min by train: the weigh house on the Brink, the Great Church and the Bergkwartier.',
    },
  ],
  arnhem: [
    {
      to: 'nijmegen',
      tip: '기차로 약 15분. 로마 시대부터 이어진 옛 도시의 교회와 발크호프 박물관, 발 다리를 봅니다.|About 15 min by train: the church, the Valkhof Museum and the Waal bridge in a city going back to Roman times.',
    },
  ],
  maastricht: [
    {
      to: 'valkenburg',
      tip: '기차로 약 10분. 언덕 위 성의 폐허와 이회토 동굴을 봅니다.|About 10 min by train: the hilltop castle ruin and the marl caves.',
    },
    {
      to: 'tongeren',
      tip: '62번 버스로 약 50분. 로마 시대부터 이어진 벨기에에서 가장 오래된 도시입니다(박물관 월요일 휴관).|About 50 min by bus 62: Belgium’s oldest town, a Roman foundation (museum closed Mondays).',
    },
    {
      to: 'liege',
      tip: '기차로 약 40분. 374계단 몽타뉴 드 뷔랑과 기유맹역, 그랑 퀴르티우스를 봅니다.|About 40 min by train: the 374 steps of the Montagne de Bueren, Guillemins station and the Grand Curtius.',
    },
  ],
  leuven: [
    {
      to: 'hasselt',
      tip: '기차로 약 45분. 일본 정원(3~10월)과 예네버르 박물관을 봅니다.|About 45 min by train: the Japanese Garden (March–October) and the Jenever Museum.',
    },
    {
      to: 'liege',
      tip: '기차로 약 35분. 왈롱 최대 도시의 구시가와 기유맹역을 봅니다.|About 35 min by train: the old town of Wallonia’s largest city and Guillemins station.',
    },
  ],
  hasselt: [
    {
      to: 'tongeren',
      tip: '기차로 약 25분. 벨기에에서 가장 오래된 도시의 갈로로망 박물관과 대성당을 봅니다(박물관 월요일 휴관).|About 25 min by train: the Gallo-Roman Museum and the basilica in Belgium’s oldest town (museum closed Mondays).',
    },
  ],
  kortrijk: [
    {
      to: 'tournai',
      tip: '기차로 약 30분. 세계유산 대성당과 종탑, 퐁 데 트루를 봅니다.|About 30 min by train: the World Heritage cathedral and belfry and the Pont des Trous.',
    },
  ],
  dinant: [
    {
      to: 'namur',
      tip: '기차로 약 30분. 왈롱의 주도에서 성채와 구시가를 봅니다.|About 30 min by train: the citadel and old town of the Walloon capital.',
    },
  ],
  namur: [
    {
      to: 'han-sur-lesse',
      tip: '기차와 버스로 약 1시간 20분. 강이 만든 한 동굴과 야생동물 공원을 봅니다(봄~가을).|About 1 hr 20 by train and bus: the river-carved Caves of Han and the wildlife park (spring to autumn).',
    },
  ],
  liege: [
    {
      to: 'spa',
      tip: '기차로 약 1시간. 세계유산 온천 도시에서 광천을 마시고 온천에 들릅니다.|About an hour by train: taste the spring water and visit the baths in a World Heritage spa town.',
    },
    {
      to: 'durbuy',
      tip: '기차와 버스로 약 1시간 30분. ‘세계에서 가장 작은 도시’의 돌 골목과 토피어리 공원을 봅니다.|About 1 hr 30 by train and bus: the stone lanes and topiary park of the “world’s smallest city”.',
    },
  ],
  eisenstadt: [
    {
      to: 'rust',
      tip: '285·286번 버스로 약 30분. 황새 둥지가 얹힌 와인 마을과 호숫가를 봅니다.|About 30 min by bus 285 or 286: the stork-topped wine town and the lakeshore.',
    },
  ],
  durnstein: [
    {
      to: 'krems',
      tip: '715번 버스로 약 20분. 슈타이너 문과 쿤스트마일레 미술관을 봅니다.|About 20 min by bus 715: the Steiner Tor and the Kunstmeile museums.',
    },
  ],
  linz: [
    {
      to: 'steyr',
      tip: '기차로 약 55분. 철의 도시의 중앙 광장과 람베르크 성을 봅니다.|About 55 min by train: the iron town’s main square and Lamberg Castle.',
    },
    {
      to: 'gmunden',
      tip: '기차와 버스로 약 1시간 5분. 호수 위의 오르트 성과 도자기 공방을 봅니다.|About 1 hr 5 by train and bus: Schloss Ort on the lake and the ceramics workshop.',
    },
  ],
  'bad-ischl': [
    {
      to: 'gmunden',
      tip: '기차와 트램으로 약 1시간 10분. 호수 위의 오르트 성과 도자기 공방을 봅니다.|About 1 hr 10 by train and tram: Schloss Ort on the lake and the ceramics workshop.',
    },
    {
      to: 'bad-aussee',
      tip: '기차·버스로 약 1시간. 알타우스제 호수와 소금 광산을 봅니다.|About 1 hr by train or bus: the Altausseer See and the salt mine.',
    },
  ],
  'zell-am-see': [
    {
      to: 'krimml',
      tip: '670번 버스로 약 1시간 25분. 세 단으로 떨어지는 폭포 길을 오릅니다(봄~가을).|About 1 hr 25 by bus 670: climb the three-tiered waterfalls (spring to autumn).',
    },
  ],
  klagenfurt: [
    {
      to: 'villach',
      tip: '기차로 약 30분. 중앙 광장과 란츠크론 성터, 온천을 봅니다.|About 30 min by train: the main square, Landskron Castle and the spa.',
    },
    {
      to: 'velden',
      tip: '기차로 약 20분(봄~가을엔 유람선). 호숫가의 벨덴 성과 산책로를 봅니다.|About 20 min by train (or the boat in season): the lakeside castle and promenade.',
    },
  ],
  lienz: [
    {
      to: 'heiligenblut',
      tip: '버스로 1시간~1시간 30분. 그로스글로크너 아래의 순례 성당을 보고, 여름엔 빙하 전망대까지 오릅니다.|About 1–1½ hr by bus: the pilgrimage church below the Grossglockner and, in summer, the glacier viewpoint.',
    },
  ],
  bregenz: [
    {
      to: 'feldkirch',
      tip: '기차로 약 35분. 샤텐부르크 성과 아케이드가 늘어선 구시가를 봅니다.|About 35 min by train: Schattenburg Castle and the arcaded old town.',
    },
  ],
  keszthely: [
    {
      to: 'badacsony',
      tip: '버스로 약 1시간. 화산 언덕 포도밭을 걷고 와인을 맛봅니다.|About 1 hr by bus: walk the volcanic vineyard hill and taste the wine.',
    },
  ],
  gyor: [
    {
      to: 'pannonhalma',
      tip: '기차로 약 40분. 언덕 위 천 년 된 대수도원과 도서관을 봅니다.|About 40 min by train: the thousand-year-old hilltop archabbey and its library.',
    },
  ],
  sopron: [
    {
      to: 'fertod',
      tip: '버스로 약 1시간. ‘헝가리의 베르사유’ 에스테르하지 궁전을 봅니다.|About 1 hr by bus: the Esterházy Palace, the “Hungarian Versailles”.',
    },
  ],
  pecs: [
    {
      to: 'siklos',
      tip: '버스로 약 1시간. 중세 성과 오스만 모스크를 보고 하르카니 온천에 들릅니다.|About 1 hr by bus: the medieval castle, the Ottoman mosque and a soak in Harkány.',
    },
    {
      to: 'mohacs',
      tip: '버스로 약 1시간 20분. 모하치 전투 기념지와 부쇼 가면 전시를 봅니다.|About 1 hr 20 by bus: the battlefield memorial and the busó mask exhibition.',
    },
    {
      to: 'szigetvar',
      tip: '버스로 약 1시간. 1566년 포위전의 성과 우정 공원을 봅니다.|About 1 hr by bus: the castle of the 1566 siege and the Friendship Park.',
    },
  ],
  eger: [
    {
      to: 'szilvasvarad',
      tip: '버스로 약 1시간. 설러이커 계곡 폭포를 걷고 리피차너 종마장을 봅니다.|About 1 hr by bus: the Szalajka Valley waterfalls and the Lipizzaner stud.',
    },
    {
      to: 'mezokovesd',
      tip: '버스로 약 50분. 마툐 자수 박물관과 허더시 지구의 공방을 봅니다.|About 50 min by bus: the Matyó embroidery museum and the workshops of the Hadas quarter.',
    },
  ],
  debrecen: [
    {
      to: 'hajduszoboszlo',
      tip: '기차와 버스로 약 45분. 헝가리 최대 온천 단지에서 하루를 보냅니다.|About 45 min by train and bus: a day at Hungary’s largest spa complex.',
    },
    {
      to: 'hortobagy',
      tip: '기차로 약 50분. 아홉 아치 다리와 목동 박물관을 보고 마차로 초원을 돕니다.|About 50 min by train: the Nine-hole Bridge, the Herdsmen Museum and a carriage ride on the plain.',
    },
    {
      to: 'nyiregyhaza',
      tip: '기차로 약 40분. 쇼슈토 동물원과 민속촌을 봅니다.|About 40 min by train: the Sóstó zoo and museum village.',
    },
  ],
  koszeg: [
    {
      to: 'szombathely',
      tip: '기차로 약 25분. 로마 도시 사바리아의 이시스 신전과 유적을 봅니다.|About 25 min by train: the Isis temple and Roman ruins of Savaria.',
    },
  ],
  szombathely: [
    {
      to: 'sarvar',
      tip: '기차로 약 25분. 르네상스 성을 보고 온천에 들릅니다.|About 25 min by train: the Renaissance castle and a soak in the spa.',
    },
    {
      to: 'oriszentpeter',
      tip: '버스로 약 1시간 30분. 외르셰그의 숲과 중세 교회를 봅니다.|About 1 hr 30 by bus: the woods and medieval churches of the Őrség.',
    },
  ],
  veszprem: [
    {
      to: 'zirc',
      tip: '버스로 약 35분. 시토회 수도원과 역사 도서관을 봅니다.|About 35 min by bus: the Cistercian abbey and its historic library.',
    },
  ],
  porec: [
    {
      to: 'motovun',
      tip: '차로 약 40분. 언덕 위 성벽 마을과 송로버섯 숲을 봅니다(버스 적음).|About 40 min by car: the walled hilltop town and the truffle forest (few buses).',
    },
    {
      to: 'groznjan',
      tip: '차로 약 45분. 갤러리가 모인 예술가 마을로, 모토분과 묶어 다녀오기 좋습니다.|About 45 min by car: the artists’ village, easy to pair with Motovun.',
    },
  ],
  pula: [
    {
      to: 'labin',
      tip: '버스로 약 1시간. 언덕 위 옛 시가지와 바닷가 라바츠를 봅니다.|About 1 hr by bus: the hilltop old town and seaside Rabac.',
    },
  ],
  sibenik: [
    {
      to: 'skradin',
      tip: '버스로 약 30분. 봄~가을엔 배를 타고 크르카 국립공원 폭포로 들어갑니다.|About 30 min by bus; from spring to autumn take the park boat up to the Krka falls.',
    },
    {
      to: 'primosten',
      tip: '버스로 약 30분. 둑길로 이어진 반도 마을과 언덕 위 성당, 돌담 포도밭을 봅니다.|About 30 min by bus: the causeway town, its hilltop church and the stone-walled vineyards.',
    },
    {
      to: 'knin',
      tip: '버스로 약 1시간. 언덕 위의 거대한 요새와 크르카강 수원을 봅니다.|About 1 hr by bus: the huge hilltop fortress and the source of the Krka.',
    },
  ],
  vukovar: [
    {
      to: 'ilok',
      tip: '버스로 약 45분. 도나우강 위 성과 15세기 와인 저장고를 봅니다.|About 45 min by bus: the castle above the Danube and the 15th-century wine cellars.',
    },
  ],
  osijek: [
    {
      to: 'ilok',
      tip: '버스로 약 1시간 40분. 크로아티아 동쪽 끝 와인 도시입니다.|About 1 hr 40 by bus: the wine town at Croatia’s eastern tip.',
    },
    {
      to: 'djakovo',
      tip: '버스로 약 45분. 붉은 벽돌 대성당과 리피자너 종마장을 봅니다.|About 45 min by bus: the red-brick cathedral and the Lipizzaner stud.',
    },
  ],
  hvar: [
    {
      to: 'stari-grad',
      tip: '버스로 약 30분. 유네스코 평야와 헥토로비치의 트브르달 성을 봅니다.|About 30 min by bus: the UNESCO plain and Hektorović’s Tvrdalj.',
    },
  ],
  'slavonski-brod': [
    {
      to: 'pozega',
      tip: '버스로 약 1시간. 바로크 광장과 쿠트예보 와인 산지를 봅니다.|About 1 hr by bus: the Baroque square and the Kutjevo wine area.',
    },
  ],
  rijeka: [
    {
      to: 'crikvenica',
      tip: '버스로 약 40분. 바닷가 휴양 도시의 해변과 산책로를 걷습니다.|About 40 min by bus: the seaside resort’s beach and promenade.',
    },
  ],
  varazdin: [
    {
      to: 'cakovec',
      tip: '기차로 약 15분. 해자로 둘러싸인 즈린스키 성과 메지무례 박물관을 봅니다.|About 15 min by train: the moated Zrinski castle and the Museum of Međimurje.',
    },
  ],
  ubeda: [
    {
      to: 'baeza',
      tip: '버스로 약 15분. 함께 세계유산인 이웃 르네상스 도시로, 대성당과 사자 분수를 봅니다.|About 15 min by bus: the neighbouring Renaissance town, a World Heritage Site with Úbeda.',
    },
  ],
  jerez: [
    {
      to: 'arcos-de-la-frontera',
      tip: '버스로 약 40분. 절벽 위 하얀 마을과 전망대를 봅니다.|About 40 min by bus: the white town on its cliff and the lookout.',
    },
  ],
  teruel: [
    {
      to: 'albarracin',
      tip: '차로 약 40분. 협곡 위 붉은 중세 마을과 성벽을 봅니다(버스 적음).|About 40 min by car: the rust-pink medieval village and its walls (few buses).',
    },
  ],
  oviedo: [
    {
      to: 'cangas-de-onis',
      tip: '버스로 약 1시간 20분. 코바동가 성지와 산속 빙하 호수를 봅니다.|About 1 hr 20 by bus: the Covadonga shrine and the glacial lakes in the mountains.',
    },
  ],
  palma: [
    {
      to: 'valldemossa',
      tip: '버스로 약 30분. 산속 돌집 마을과 쇼팽이 머문 수도원을 봅니다.|About 30 min by bus: the stone mountain village and the charterhouse where Chopin stayed.',
    },
  ],
  santander: [
    {
      to: 'santillana-del-mar',
      tip: '버스로 약 40분. 중세 돌길 마을과 알타미라 동굴 벽화 박물관을 봅니다(박물관 월요일 휴관).|About 40 min by bus: the medieval village and the Altamira cave-art museum (museum closed Mondays).',
    },
  ],
  caceres: [
    {
      to: 'trujillo',
      tip: '버스로 약 45분. 피사로 기마상이 선 광장과 언덕 위 무어인 성을 봅니다.|About 45 min by bus: the square with Pizarro’s statue and the Moorish castle on the hill.',
    },
    {
      to: 'plasencia',
      tip: '버스로 약 1시간. 두 대성당이 붙은 성벽 도시입니다. 봄엔 헤르테 계곡 벚꽃과 함께 보기 좋습니다.|About 1 hr by bus: the walled town with its twin cathedrals, best paired with the Jerte cherry blossom in spring.',
    },
  ],
  pamplona: [
    {
      to: 'olite',
      tip: '버스로 약 40분. 동화 같은 탑이 솟은 나바라 왕궁을 봅니다.|About 40 min by bus: the fairy-tale towers of the Navarrese royal palace.',
    },
  ],
  cadiz: [
    {
      to: 'vejer-de-la-frontera',
      tip: '버스로 약 1시간. 대서양이 내려다보이는 언덕 위 하얀 마을입니다.|About 1 hr by bus: a white hill town looking over the Atlantic.',
    },
  ],
  ronda: [
    {
      to: 'setenil-de-las-bodegas',
      tip: '차로 약 20분. 바위 아래 지은 하얀 마을을 봅니다(버스 적음).|About 20 min by car: the white village built under the rock (few buses).',
    },
  ],
  nerja: [
    {
      to: 'frigiliana',
      tip: '버스로 약 15분. 산기슭의 하얀 계단 골목 마을입니다.|About 15 min by bus: the white hillside village of stepped lanes.',
    },
  ],
  girona: [
    {
      to: 'besalu',
      tip: '버스로 약 45분. 강 위의 중세 돌다리와 유대인 목욕탕이 남은 마을입니다.|About 45 min by bus: the medieval bridge over the river and the Jewish ritual bath.',
    },
  ],
  valencia: [
    {
      to: 'xativa',
      tip: '기차로 약 1시간. 산등성이의 긴 성과 보르자 교황의 고향을 봅니다.|About 1 hr by train: the long castle on the ridge and the Borja popes’ home town.',
    },
  ],
  peniscola: [
    {
      to: 'morella',
      tip: '차로 약 1시간. 성벽이 통째로 두른 산속 요새 마을입니다(버스 적음).|About 1 hr by car: the walled fortress town in the mountains (few buses).',
    },
  ],
  trujillo: [
    {
      to: 'guadalupe',
      tip: '차로 약 1시간 10분. 산속 순례 마을의 왕립 수도원을 봅니다(버스 적음).|About 1 hr 10 by car: the royal monastery of the mountain pilgrimage village (few buses).',
    },
  ],
  salamanca: [
    {
      to: 'zamora',
      tip: '버스로 약 1시간. 두에로강 위 로마네스크 성당의 도시입니다.|About 1 hr by bus: the city of Romanesque churches above the Duero.',
    },
  ],
  pontevedra: [
    {
      to: 'cambados',
      tip: '버스로 약 45분. 알바리뇨 와인의 고향으로, 돌 저택 와이너리를 찾습니다.|About 45 min by bus: the home of Albariño wine, with a winery in a stone manor house.',
    },
  ],
  santiago: [
    {
      to: 'ourense',
      tip: '고속열차로 약 40분. 시내에 온천이 솟는 도시로, 강변 노천 온천을 즐깁니다.|About 40 min by high-speed train: a city with hot springs in its centre and open-air pools by the river.',
    },
  ],
  orvieto: [
    {
      to: 'civita-di-bagnoregio',
      tip: '버스로 약 50분. 다리 하나로 이어진 언덕 위 마을을 걷습니다.|About 50 min by bus: walk the hilltop village reached by a single footbridge.',
    },
  ],
  como: [
    {
      to: 'bellagio',
      tip: '쾌속선으로 약 45분. 호수의 진주 벨라조의 계단 골목과 빌라 멜치 정원을 봅니다.|About 45 min by fast boat: Bellagio’s stepped lanes and the Villa Melzi gardens.',
    },
  ],
  trento: [
    {
      to: 'riva-del-garda',
      tip: '버스로 약 1시간 40분. 가르다 호수 북쪽 끝의 호숫가 도시와 바로네 폭포를 봅니다.|About 1 hr 40 by bus: the town at the north tip of Lake Garda and the Varone waterfall.',
    },
  ],
  trieste: [
    {
      to: 'udine',
      tip: '기차로 약 1시간. 베네치아풍 광장과 언덕 위 성, 티에폴로의 프레스코를 봅니다.|About 1 hr by train: the Venetian-style square, the hilltop castle and Tiepolo’s frescoes.',
    },
    {
      to: 'aquileia',
      tip: '기차와 버스로 약 1시간 15분. 로마 항구 도시의 유적과 대성당 모자이크를 봅니다.|About 1 hr 15 by train and bus: the Roman port ruins and the basilica mosaics.',
    },
  ],
  'san-gimignano': [
    {
      to: 'volterra',
      tip: '버스를 갈아타 약 1시간 30분. 에트루리아 박물관과 중세 광장의 성벽 도시를 봅니다.|About 1 hr 30 by bus with a change: the walled town of the Etruscan museum and medieval square.',
    },
  ],
  siena: [
    {
      to: 'montalcino',
      tip: '버스로 약 1시간 15분. 브루넬로 와인 마을과 요새를 봅니다.|About 1 hr 15 by bus: the Brunello wine village and its fortress.',
    },
  ],
  montepulciano: [
    {
      to: 'pienza',
      tip: '버스로 약 25분. 르네상스 이상 도시와 발도르차 전망을 봅니다.|About 25 min by bus: the ideal Renaissance town and its Val d’Orcia views.',
    },
  ],
  lecce: [
    {
      to: 'otranto',
      tip: '기차로 약 1시간 10분. 대성당의 생명의 나무 모자이크와 성벽 항구를 봅니다.|About 1 hr 10 by train: the cathedral’s Tree of Life mosaic and the walled harbour.',
    },
  ],
  trapani: [
    {
      to: 'erice',
      tip: '케이블카로 약 10분. 산꼭대기 중세 마을과 베누스 성을 봅니다.|About 10 min by cable car: the hilltop medieval village and the Castle of Venus.',
    },
  ],
  siracusa: [
    {
      to: 'noto',
      tip: '기차나 버스로 약 35~50분. 꿀빛 바로크 도시와 대성당을 봅니다.|About 35–50 min by train or bus: the honey-coloured Baroque town and its cathedral.',
    },
    {
      to: 'modica',
      tip: '버스로 약 1시간 30분. 골짜기의 바로크 도시와 모디카 초콜릿을 맛봅니다.|About 1 hr 30 by bus: the valley Baroque town and its chocolate.',
    },
  ],
  ragusa: [
    {
      to: 'modica',
      tip: '버스로 약 25분. 이웃 바로크 도시와 모디카 초콜릿을 맛봅니다.|About 25 min by bus: the neighbouring Baroque town and its chocolate.',
    },
  ],
  turin: [
    {
      to: 'alba',
      tip: '기차로 약 1시간 15분. 송로버섯의 도시 알바와 바롤로 와인 언덕을 찾습니다.|About 1 hr 15 by train: Alba, the truffle town, and the Barolo wine hills.',
    },
  ],
  padua: [
    {
      to: 'bassano-del-grappa',
      tip: '기차로 약 1시간. 알피니 다리와 그라파 박물관을 봅니다.|About 1 hr by train: the Ponte degli Alpini and the grappa museum.',
    },
  ],
  udine: [
    {
      to: 'aquileia',
      tip: '버스로 약 1시간. 대성당의 4세기 모자이크와 로마 유적을 봅니다.|About 1 hr by bus: the basilica’s 4th-century mosaics and the Roman ruins.',
    },
  ],
  rimini: [
    {
      to: 'loreto',
      tip: '기차로 약 1시간 30분. 산타 카사 대성당과 아드리아해 전망을 봅니다.|About 1 hr 30 by train: the Basilica of the Holy House and Adriatic views.',
    },
  ],
  'l-aquila': [
    {
      to: 'sulmona',
      tip: '기차로 약 1시간 10분. 중세 수도교의 광장과 콘페티 가게를 찾습니다.|About 1 hr 10 by train: the aqueduct square and the confetti shops.',
    },
  ],
  'reggio-calabria': [
    {
      to: 'scilla',
      tip: '기차로 약 25분. 해협의 성과 바다에 붙은 어부 마을 키아넬레아를 봅니다.|About 25 min by train: the castle on the strait and the sea-lapped fishing quarter of Chianalea.',
    },
  ],
  alghero: [
    {
      to: 'bosa',
      tip: '버스로 약 1시간 15분. 강가의 색색 마을과 언덕 위 성을 봅니다.|About 1 hr 15 by bus: the colourful riverside town and its hilltop castle.',
    },
  ],
  oslo: [
    {
      to: 'drobak',
      tip: '버스로 약 1시간. 피오르 가 목조 마을과 오스카르스보르그 요새를 봅니다.|About 1 hr by bus: the fjord-side wooden village and Oscarsborg Fortress.',
    },
    {
      to: 'eidsvoll',
      tip: '기차로 약 40분. 1814년 헌법이 만들어진 에이드스볼 건물을 봅니다.|About 40 min by train: Eidsvoll House, where the 1814 constitution was written.',
    },
    {
      to: 'drammen',
      tip: '기차로 약 35분. 강변 도시와 나선 터널 도로 스피랄렌을 봅니다.|About 35 min by train: the river city and the corkscrew Spiralen road.',
    },
  ],
  fredrikstad: [
    {
      to: 'sarpsborg',
      tip: '기차로 약 15분. 사릅스폭포와 중세 교회 터의 야외 박물관을 봅니다.|About 15 min by train: Sarpsfossen and the open-air museum by the medieval church ruins.',
    },
  ],
  lillehammer: [
    {
      to: 'hamar',
      tip: '기차로 약 40분. 유리 지붕 아래 대성당 유적과 철도 박물관을 봅니다.|About 40 min by train: the glass-roofed cathedral ruins and the railway museum.',
    },
  ],
  tonsberg: [
    {
      to: 'sandefjord',
      tip: '기차로 약 20분. 남극 포경의 역사와 고크스타 바이킹 고분을 봅니다.|About 20 min by train: Antarctic whaling history and the Gokstad Viking mound.',
    },
  ],
  kongsberg: [
    {
      to: 'notodden',
      tip: '버스로 약 40분. 노르웨이에서 가장 큰 헤달 통널교회를 봅니다.|About 40 min by bus: Heddal, Norway’s largest stave church.',
    },
  ],
  arendal: [
    {
      to: 'grimstad',
      tip: '버스로 약 25분. 하얀 목조 마을과 젊은 입센의 집을 봅니다.|About 25 min by bus: the white wooden village and the young Ibsen’s house.',
    },
  ],
  kristiansand: [
    {
      to: 'mandal',
      tip: '버스로 약 45분. 최남단 도시의 해변과 린데스네스 등대를 봅니다.|About 45 min by bus: the southernmost town’s beach and Lindesnes lighthouse.',
    },
  ],
  kristiansund: [
    {
      to: 'molde',
      tip: '버스로 약 1시간 25분. 장미의 도시와 바르덴 전망대의 롬스달 산 풍경을 봅니다.|About 1 hr 25 by bus: the town of roses and the Romsdal panorama from Varden.',
    },
  ],
  sandefjord: [
    {
      to: 'larvik',
      tip: '기차로 약 15분. 백작의 저택과 너도밤나무 숲, 스타베른을 봅니다.|About 15 min by train: the count’s manor, the beech forest and Stavern.',
    },
  ],
  bergen: [
    {
      to: 'rosendal',
      tip: '쾌속선으로 약 1시간 45분. 피오르 가 귀족 저택 바로니에트와 장미 정원을 봅니다.|About 1 hr 45 by express boat: the fjord-side Barony and its rose garden.',
    },
  ],
  flam: [
    {
      to: 'laerdal',
      tip: '버스로 약 40분. 세계에서 가장 긴 도로 터널을 지나 옛 거리와 보르군 통널교회를 봅니다.|About 40 min by bus through the world’s longest road tunnel: the old town and Borgund stave church.',
    },
  ],
  alesund: [
    {
      to: 'runde',
      tip: '버스나 차로 약 2시간. 퍼핀이 둥지를 트는 새 섬의 절벽을 걷습니다.|About 2 hrs by bus or car: walk the cliffs of the puffin island.',
    },
  ],
  trondheim: [
    {
      to: 'stiklestad',
      tip: '기차와 버스로 약 1시간 30분. 성 올라프가 전사한 전쟁터와 교회를 봅니다.|About 1 hr 30 by train and bus: the battlefield where St Olaf fell, and its church.',
    },
  ],
  tromso: [
    {
      to: 'lyngen',
      tip: '버스와 페리로 약 2시간. 피오르 위로 솟은 링엔 알프스를 봅니다.|About 2 hrs by bus and ferry: the Lyngen Alps rising from the fjord.',
    },
  ],
  linkoping: [
    {
      to: 'norrkoping',
      tip: '기차로 약 25분. 강가의 옛 방직 공장 거리와 노동 박물관을 봅니다.|About 25 min by train: the riverside textile mills and the Museum of Work.',
    },
  ],
  malmo: [
    {
      to: 'kristianstad',
      tip: '기차로 약 1시간. 르네상스 교회와 습지 방문자 센터를 봅니다.|About 1 hr by train: the Renaissance church and the wetland visitor centre.',
    },
  ],
  gothenburg: [
    {
      to: 'varberg',
      tip: '기차로 약 45분. 바다 위 요새와 목조 해수욕장을 봅니다.|About 45 min by train: the seaside fortress and the wooden sea-bath.',
    },
    {
      to: 'trollhattan',
      tip: '기차로 약 40분. 여름 낮 물을 쏟는 폭포와 운하 갑문을 봅니다.|About 40 min by train: the falls let loose on summer days and the canal locks.',
    },
    {
      to: 'marstrand',
      tip: '버스와 페리로 약 1시간. 자동차 없는 섬 마을과 카를스텐 요새를 봅니다.|About 1 hr by bus and ferry: the car-free island village and Carlsten Fortress.',
    },
    {
      to: 'kungalv',
      tip: '버스로 약 25분. 강 위의 보후스 요새와 목조 교회를 봅니다.|About 25 min by bus: Bohus Fortress above the river and the timber church.',
    },
  ],
  are: [
    {
      to: 'ostersund',
      tip: '기차로 약 1시간 15분. 야외 박물관 얌틀리와 호숫가 도시를 봅니다.|About 1 hr 15 min by train: the Jamtli open-air museum and the lakeside town.',
    },
  ],
  norrkoping: [
    {
      to: 'soderkoping',
      tip: '버스로 약 25분. 예타 운하 갑문과 중세 목조 마을을 봅니다.|About 25 min by bus: the Göta Canal locks and the medieval wooden town.',
    },
  ],
  jonkoping: [
    {
      to: 'eksjo',
      tip: '기차로 약 50분. 17세기 목조 가옥이 남은 나무 도시를 봅니다.|About 50 min by train: a town of 17th-century timber houses.',
    },
  ],
  kalmar: [
    {
      to: 'borgholm',
      tip: '버스로 약 50분. 욀란드 다리를 건너 보리홀름 성터를 봅니다.|About 50 min by bus over the Öland Bridge: the Borgholm Castle ruin.',
    },
  ],
  helsingborg: [
    {
      to: 'bastad',
      tip: '기차로 약 35분. 바다 정원과 붉은 바위 절벽 해안을 봅니다.|About 35 min by train: seaside gardens and red rock cliffs.',
    },
  ],
  karlstad: [
    {
      to: 'sunne',
      tip: '기차로 약 1시간 15분. 셀마 라겔뢰프의 집 모르바카를 봅니다.|About 1 hr 15 min by train: Mårbacka, Selma Lagerlöf’s home.',
    },
  ],
  uppsala: [
    {
      to: 'sala',
      tip: '기차로 약 35분. 지하 갱도를 걸어 내려가는 살라 은광을 봅니다.|About 35 min by train: walk down into the Sala Silver Mine.',
    },
  ],
  vaasa: [
    {
      to: 'jakobstad',
      tip: '버스로 약 1시간 40분. 스카타 목조 마을과 범선을 봅니다.|About 1 hr 40 min by bus: the Skata wooden district and the sailing ship.',
    },
    {
      to: 'kristinestad',
      tip: '버스로 약 1시간 40분. 목조 시가지와 1700년의 교회를 봅니다.|About 1 hr 40 min by bus: the wooden town and its church of 1700.',
    },
  ],
  oulu: [
    {
      to: 'raahe',
      tip: '버스로 약 1시간 10분. 목조 옛 시가지와 항구 박물관을 봅니다.|About 1 hr 10 min by bus: the wooden old town and the port museum.',
    },
  ],
  porvoo: [
    {
      to: 'loviisa',
      tip: '버스로 약 35분. 목조 옛 시가지와 여름 요새 배를 봅니다.|About 35 min by bus: the wooden old town and, in summer, the fortress boat.',
    },
  ],
  turku: [
    {
      to: 'parainen',
      tip: '버스로 약 30~40분. 군도 순환로의 첫 섬마을과 중세 교회를 봅니다.|About 30–40 min by bus: the first island town of the Archipelago Trail and its medieval church.',
    },
    {
      to: 'uusikaupunki',
      tip: '버스로 약 1시간 10분. 목조 옛 시가지와 봉크 박물관을 봅니다(박물관은 여름).|About 1 hr 10 min by bus: the wooden old town and the Bonk Museum (summer).',
    },
  ],
  kotka: [
    {
      to: 'hamina',
      tip: '버스로 약 30분. 팔각형 요새 도시와 둥근 광장을 봅니다.|About 30 min by bus: the octagonal fortress town and its round square.',
    },
  ],
  kemi: [
    {
      to: 'tornio',
      tip: '버스로 약 30분. 걸어서 국경을 넘어 스웨덴 하파란다까지 다녀옵니다.|About 30 min by bus: walk across the border to Haparanda in Sweden.',
    },
  ],
  savonlinna: [
    {
      to: 'punkaharju',
      tip: '기차로 약 30분. 호수 사이 모래 능선을 걷고 숲 박물관 루스토를 봅니다.|About 30 min by train: walk the ridge between the lakes and see the Lusto forest museum.',
    },
  ],
  kuopio: [
    {
      to: 'iisalmi',
      tip: '기차로 약 1시간. 유하니 아호 박물관과 여름의 작은 식당 쿠아피를 봅니다.|About 1 hr by train: the Juhani Aho Museum and, in summer, the tiny Kuappi restaurant.',
    },
  ],
  joensuu: [
    {
      to: 'ilomantsi',
      tip: '버스로 약 1시간 15분. 룬 가수 마을과 목조 정교회를 봅니다.|About 1 hr 15 min by bus: the rune singers’ village and the wooden Orthodox church.',
    },
  ],
  lahti: [
    {
      to: 'heinola',
      tip: '버스로 약 35분. 새 보호 공원과 팔각형 목조 교회를 봅니다.|About 35 min by bus: the bird sanctuary and the octagonal wooden church.',
    },
  ],
  mariehamn: [
    {
      to: 'eckero',
      tip: '버스로 약 40분. 1828년의 우체국·세관 건물과 어촌 항구를 봅니다.|About 40 min by bus: the post and customs house of 1828 and the fishing harbour.',
    },
  ],
}
