import type { RawCityHubs } from './hubs'

// Shared airports referenced from several nearby towns.
const CDG = (note = '파리|Paris'): [string, string, string] => ['Paris Charles de Gaulle (CDG)', '샤를 드 골 공항 (CDG)', note]
const ORY = (note = '파리|Paris'): [string, string, string] => ['Paris Orly (ORY)', '오를리 공항 (ORY)', note]
const NCE = (note = '니스|Nice'): [string, string, string] => ["Nice Côte d'Azur (NCE)", '니스 코트다쥐르 공항 (NCE)', note]
const GVA = (note = '스위스 제네바|Geneva, Switzerland'): [string, string, string] => ['Genève Aéroport (GVA)', '제네바 공항 (GVA)', note]
const LHR = (note = '런던|London'): [string, string, string] => ['London Heathrow (LHR)', '히스로 공항 (LHR)', note]
const ZRH = (note = '취리히|Zurich'): [string, string, string] => ['Zürich Flughafen (ZRH)', '취리히 공항 (ZRH)', note]
const MXP = (note = '밀라노|Milan'): [string, string, string] => ['Milano Malpensa (MXP)', '밀라노 말펜사 공항 (MXP)', note]
const VRN = (note = '베로나|Verona'): [string, string, string] => ['Verona Villafranca (VRN)', '베로나 공항 (VRN)', note]
const VCE = (note = '베네치아|Venice'): [string, string, string] => ['Venezia Marco Polo (VCE)', '베네치아 마르코 폴로 공항 (VCE)', note]
const BLQ = (note = '볼로냐|Bologna'): [string, string, string] => ['Bologna Guglielmo Marconi (BLQ)', '볼로냐 공항 (BLQ)', note]
const FLR = (note = '피렌체|Florence'): [string, string, string] => ['Firenze Peretola (FLR)', '피렌체 공항 (FLR)', note]
const FCO = (note = '로마|Rome'): [string, string, string] => ['Roma Fiumicino (FCO)', '로마 피우미치노 공항 (FCO)', note]
const NAP = (note = '나폴리|Naples'): [string, string, string] => ['Napoli Capodichino (NAP)', '나폴리 공항 (NAP)', note]
const BRI = (note = '바리|Bari'): [string, string, string] => ['Bari Karol Wojtyła (BRI)', '바리 공항 (BRI)', note]
const CTA = (note = '카타니아|Catania'): [string, string, string] => ['Catania Fontanarossa (CTA)', '카타니아 공항 (CTA)', note]

export const hubsWest: Record<string, RawCityHubs> = {
  // —— fr ——
  paris: {
    air: [
      ['Paris Charles de Gaulle (CDG)', '샤를 드 골 공항 (CDG)'],
      ['Paris Orly (ORY)', '오를리 공항 (ORY)'],
      ['Paris Beauvais (BVA)', '보베 공항 (BVA)', '보베 · 저비용 항공|Beauvais · low-cost carriers'],
    ],
    rail: [
      ['Gare du Nord', '파리 북역'],
      ['Gare de Lyon', '리옹역'],
      ['Gare Montparnasse', '몽파르나스역'],
      ["Gare de l'Est", '파리 동역'],
      ['Gare Saint-Lazare', '생라자르역'],
      ["Gare d'Austerlitz", '오스테를리츠역'],
    ],
    bus: [
      ['Gare routière Paris Bercy Seine', '베르시 센 버스터미널'],
      ['Gare routière Pershing (Porte Maillot)', '페르싱 버스터미널 (포르트 마요)', 'FlixBus 일부 노선 · 2025년 12월부터|some FlixBus routes · since December 2025'],
    ],
  },
  giverny: {
    air: [CDG()],
    rail: [['Gare de Vernon–Giverny', '베르농-지베르니역', '베르농|Vernon']],
  },
  fontainebleau: {
    air: [ORY()],
    rail: [['Gare de Fontainebleau–Avon', '퐁텐블로-아봉역']],
  },
  chartres: {
    air: [ORY()],
    rail: [['Gare de Chartres', '샤르트르역']],
  },
  lille: {
    air: [['Lille-Lesquin (LIL)', '릴 공항 (LIL)'], ['Paris Charles de Gaulle (CDG)', '샤를 드 골 공항 (CDG)', '파리|Paris']],
    rail: [
      ['Lille-Flandres', '릴 플랑드르역', '파리행 TGV·지역 열차|TGVs to Paris, regional trains'],
      ['Lille-Europe', '릴 유럽역', '유로스타·TGV|Eurostar, TGV'],
    ],
  },
  nantes: {
    air: [['Nantes Atlantique (NTE)', '낭트 공항 (NTE)']],
    rail: [['Nantes', '낭트역']],
  },
  quimper: {
    air: [['Brest Bretagne (BES)', '브레스트 공항 (BES)', '브레스트|Brest'], ['Quimper Bretagne (UIP)', '캥페르 공항 (UIP)', '운항편 적음|few flights']],
    rail: [['Quimper', '캥페르역']],
  },
  blois: {
    air: [['Tours Val de Loire (TUF)', '투르 공항 (TUF)', '운항편 적음|few flights'], ['Paris Charles de Gaulle (CDG)', '샤를 드 골 공항 (CDG)', '파리|Paris']],
    rail: [['Blois-Chambord', '블루아-샹보르역']],
  },
  nancy: {
    air: [['Luxembourg (LUX)', '룩셈부르크 공항 (LUX)', '룩셈부르크|Luxembourg'], ['Strasbourg (SXB)', '스트라스부르 공항 (SXB)', '스트라스부르|Strasbourg']],
    rail: [['Nancy', '낭시역']],
  },
  grenoble: {
    air: [['Lyon Saint-Exupéry (LYS)', '리옹 공항 (LYS)', '리옹|Lyon'], ['Grenoble Alpes-Isère (GNB)', '그르노블 공항 (GNB)', '주로 겨울 스키 노선|mostly winter ski flights']],
    rail: [['Grenoble', '그르노블역']],
  },
  'clermont-ferrand': {
    air: [['Clermont-Ferrand Auvergne (CFE)', '클레르몽페랑 공항 (CFE)'], ['Lyon Saint-Exupéry (LYS)', '리옹 공항 (LYS)', '리옹|Lyon']],
    rail: [['Clermont-Ferrand', '클레르몽페랑역']],
  },
  'le-puy-en-velay': {
    air: [['Lyon Saint-Exupéry (LYS)', '리옹 공항 (LYS)', '리옹|Lyon'], ['Clermont-Ferrand Auvergne (CFE)', '클레르몽페랑 공항 (CFE)', '클레르몽페랑|Clermont-Ferrand']],
    rail: [['Le Puy-en-Velay', '르퓌역']],
  },
  sarlat: {
    air: [['Bergerac Dordogne Périgord (EGC)', '베르주라크 공항 (EGC)', '베르주라크|Bergerac'], ['Bordeaux-Mérignac (BOD)', '보르도 공항 (BOD)', '보르도|Bordeaux']],
    rail: [['Sarlat', '사를라역']],
  },
  rocamadour: {
    air: [['Brive–Vallée de la Dordogne (BVE)', '브리브 공항 (BVE)', '브리브|Brive'], ['Toulouse-Blagnac (TLS)', '툴루즈 공항 (TLS)', '툴루즈|Toulouse']],
    rail: [['Rocamadour-Padirac', '로카마두르-파디라크역', '마을에서 약 4km · 택시|about 4 km from the village · taxi']],
  },
  albi: {
    air: [['Toulouse-Blagnac (TLS)', '툴루즈 공항 (TLS)', '툴루즈|Toulouse']],
    rail: [['Albi-Ville', '알비역']],
  },
  'saint-jean-pied-de-port': {
    air: [['Biarritz Pays Basque (BIQ)', '비아리츠 공항 (BIQ)', '비아리츠|Biarritz']],
    rail: [['Saint-Jean-Pied-de-Port', '생장피에드포르역']],
  },
  pau: {
    air: [['Pau Pyrénées (PUF)', '포 공항 (PUF)']],
    rail: [['Pau', '포역', '푸니쿨라로 시내|funicular up to town']],
  },
  lourdes: {
    air: [['Tarbes-Lourdes-Pyrénées (LDE)', '타르브루르드 공항 (LDE)'], ['Pau Pyrénées (PUF)', '포 공항 (PUF)', '포|Pau']],
    rail: [['Lourdes', '루르드역']],
  },
  bastia: {
    air: [['Bastia-Poretta (BIA)', '바스티아 공항 (BIA)']],
    rail: [['Bastia', '바스티아역', '코르시카 철도|Corsican railway']],
    port: [['Port de Bastia', '바스티아 항구', '니스·마르세유·이탈리아행 페리|ferries to Nice, Marseille and Italy']],
  },
  corte: {
    air: [['Bastia-Poretta (BIA)', '바스티아 공항 (BIA)'], ['Ajaccio Napoléon Bonaparte (AJA)', '아작시오 공항 (AJA)', '아작시오|Ajaccio']],
    rail: [['Corte', '코르테역', '코르시카 철도|Corsican railway']],
  },
  metz: {
    air: [['Luxembourg (LUX)', '룩셈부르크 공항 (LUX)', '룩셈부르크|Luxembourg'], ['Paris Charles de Gaulle (CDG)', '샤를 드 골 공항 (CDG)', '파리|Paris']],
    rail: [['Metz-Ville', '메스역', '파리행 TGV·룩셈부르크행 열차|TGVs to Paris, trains to Luxembourg']],
  },
  amiens: {
    air: [['Paris Charles de Gaulle (CDG)', '샤를 드 골 공항 (CDG)', '파리|Paris'], ['Paris Beauvais (BVA)', '보베 공항 (BVA)', '저가항공|low-cost flights']],
    rail: [['Amiens', '아미앵역']],
  },
  rennes: {
    air: [['Rennes Bretagne (RNS)', '렌 공항 (RNS)'], ['Paris Charles de Gaulle (CDG)', '샤를 드 골 공항 (CDG)', '파리|Paris']],
    rail: [['Rennes', '렌역', '파리행 TGV·생말로행 열차|TGVs to Paris, trains to Saint-Malo']],
    bus: [['Rennes gare routière', '렌 버스터미널', '몽생미셸행 버스|buses to Mont-Saint-Michel']],
  },
  carnac: {
    air: [['Nantes Atlantique (NTE)', '낭트 공항 (NTE)', '낭트|Nantes'], ['Lorient Bretagne Sud (LRT)', '로리앙 공항 (LRT)', '운항편 적음|few flights']],
    rail: [['Auray', '오레역', '619번 버스로 카르나크 약 30분|bus 619 to Carnac, about 30 min']],
  },
  orange: {
    air: [['Marseille Provence (MRS)', '마르세유 공항 (MRS)', '마르세유|Marseille']],
    rail: [['Orange', '오랑주역', '아비뇽 약 15분|about 15 min to Avignon']],
  },
  bayonne: {
    air: [['Biarritz Pays Basque (BIQ)', '비아리츠 공항 (BIQ)']],
    rail: [['Bayonne', '바욘역', '보르도·파리행 TGV|TGVs to Bordeaux, Paris']],
  },
  uzes: {
    air: [['Nîmes Garons (FNI)', '님 공항 (FNI)', '운항편 적음|few flights'], ['Marseille Provence (MRS)', '마르세유 공항 (MRS)', '마르세유|Marseille']],
    bus: [['Uzès gare routière', '위제스 버스터미널', '님·아비뇽행 버스|buses to Nîmes, Avignon']],
  },
  vezelay: {
    air: [['Paris Charles de Gaulle (CDG)', '샤를 드 골 공항 (CDG)', '파리|Paris'], ['Paris Orly (ORY)', '파리 오를리 공항 (ORY)', '파리|Paris']],
    rail: [['Sermizelles-Vézelay', '세르미젤-베즐레역', '마을까지 약 10km, 택시|about 10 km to the village, taxi']],
  },
  reims: {
    air: [CDG()],
    rail: [
      ['Gare de Reims', '랭스역'],
      ['Gare de Champagne-Ardenne TGV', '샹파뉴아르덴 TGV역', '시 외곽 · TGV|outside town · TGV'],
    ],
  },
  rouen: {
    air: [CDG()],
    rail: [['Gare de Rouen-Rive-Droite', '루앙 리브드루아트역']],
    bus: [['Halte routière de Rouen', '루앙 버스터미널']],
  },
  honfleur: {
    air: [CDG()],
    rail: [['Gare de Trouville-Deauville', '트루빌-도빌역', '도빌 · 옹플뢰르엔 역 없음|Deauville · no station in Honfleur']],
    bus: [['Gare routière de Honfleur', '옹플뢰르 버스터미널']],
  },
  etretat: {
    air: [CDG()],
    rail: [['Gare du Havre', '르아브르역', '르아브르 · 에트르타엔 역 없음|Le Havre · no station in Étretat']],
  },
  bayeux: {
    air: [['Caen–Carpiquet (CFR)', '캉 카르피케 공항 (CFR)', '캉|Caen'], CDG()],
    rail: [['Gare de Bayeux', '바이외역']],
  },
  'mont-saint-michel': {
    air: [['Rennes–Saint-Jacques (RNS)', '렌 생자크 공항 (RNS)', '렌|Rennes']],
    rail: [
      ['Gare de Pontorson–Mont-Saint-Michel', '퐁토르송-몽생미셸역', '퐁토르송 · 셔틀버스 연결|Pontorson · shuttle bus'],
      ['Gare de Rennes', '렌역', '렌 · 직행버스 연결|Rennes · direct coach'],
    ],
  },
  'saint-malo': {
    air: [
      ['Rennes–Saint-Jacques (RNS)', '렌 생자크 공항 (RNS)', '렌|Rennes'],
      ['Dinard–Pleurtuit–Saint-Malo (DNR)', '디나르 공항 (DNR)', '디나르 · 여름철 위주 운항|Dinard · mainly summer flights'],
    ],
    rail: [['Gare de Saint-Malo', '생말로역']],
    port: [['Gare maritime du Naye', '나예 여객터미널', '영국·채널 제도행 페리|ferries to the UK and Channel Islands']],
  },
  colmar: {
    air: [['EuroAirport Basel-Mulhouse-Freiburg (BSL)', '유로에어포트 바젤 (BSL)', '바젤·뮐루즈|Basel / Mulhouse']],
    rail: [['Gare de Colmar', '콜마르역']],
  },
  strasbourg: {
    air: [['Strasbourg (SXB)', '스트라스부르 공항 (SXB)']],
    rail: [['Gare de Strasbourg-Ville', '스트라스부르역']],
    bus: [["Gare routière Place de l'Étoile", '플라스 드 레투알 버스터미널']],
  },
  amboise: {
    air: [['Tours Val de Loire (TUF)', '투르 발드루아르 공항 (TUF)', '투르|Tours'], ORY()],
    rail: [["Gare d'Amboise", '앙부아즈역']],
  },
  'la-rochelle': {
    air: [['La Rochelle–Île de Ré (LRH)', '라로셸 일드레 공항 (LRH)']],
    rail: [['Gare de La Rochelle-Ville', '라로셸역']],
  },
  dijon: {
    air: [['Lyon–Saint-Exupéry (LYS)', '리옹 생텍쥐페리 공항 (LYS)', '리옹|Lyon'], CDG()],
    rail: [['Gare de Dijon-Ville', '디종역']],
  },
  lyon: {
    air: [['Lyon–Saint-Exupéry (LYS)', '리옹 생텍쥐페리 공항 (LYS)']],
    rail: [
      ['Gare de Lyon-Part-Dieu', '리옹 파르디외역'],
      ['Gare de Lyon-Perrache', '리옹 페라슈역'],
    ],
    bus: [['Gare routière de Lyon-Perrache', '리옹 페라슈 버스터미널']],
  },
  annecy: {
    air: [GVA(), ['Lyon–Saint-Exupéry (LYS)', '리옹 생텍쥐페리 공항 (LYS)', '리옹|Lyon']],
    rail: [["Gare d'Annecy", '안시역']],
    bus: [["Gare routière d'Annecy", '안시 버스터미널']],
    port: [["Embarcadère d'Annecy", '안시 선착장', '안시호 유람선|Lake Annecy boats']],
  },
  chamonix: {
    air: [GVA()],
    rail: [['Gare de Chamonix-Mont-Blanc', '샤모니 몽블랑역']],
    bus: [['Gare routière Chamonix Sud', '샤모니 쉬드 버스터미널']],
  },
  bordeaux: {
    air: [['Bordeaux–Mérignac (BOD)', '보르도 메리냑 공항 (BOD)']],
    rail: [['Gare de Bordeaux-Saint-Jean', '보르도 생장역']],
  },
  arcachon: {
    air: [['Bordeaux–Mérignac (BOD)', '보르도 메리냑 공항 (BOD)', '보르도|Bordeaux']],
    rail: [["Gare d'Arcachon", '아르카숑역']],
  },
  biarritz: {
    air: [['Biarritz Pays Basque (BIQ)', '비아리츠 공항 (BIQ)']],
    rail: [['Gare de Biarritz', '비아리츠역']],
  },
  toulouse: {
    air: [['Toulouse–Blagnac (TLS)', '툴루즈 블라냑 공항 (TLS)']],
    rail: [['Gare de Toulouse-Matabiau', '툴루즈 마타비오역']],
    bus: [['Gare routière de Toulouse', '툴루즈 버스터미널']],
  },
  montpellier: {
    air: [['Montpellier–Méditerranée (MPL)', '몽펠리에 공항 (MPL)']],
    rail: [
      ['Gare de Montpellier-Saint-Roch', '몽펠리에 생로슈역'],
      ['Gare de Montpellier-Sud-de-France', '몽펠리에 쉬드 드 프랑스역', '시 외곽 · TGV|outside town · TGV'],
    ],
    bus: [['Gare routière Sabines', '사빈 버스터미널']],
  },
  avignon: {
    air: [['Marseille Provence (MRS)', '마르세유 프로방스 공항 (MRS)', '마르세유|Marseille']],
    rail: [
      ["Gare d'Avignon-Centre", '아비뇽 상트르역'],
      ["Gare d'Avignon TGV", '아비뇽 TGV역', '시 외곽 · TGV|outside town · TGV'],
    ],
    bus: [["Gare routière d'Avignon", '아비뇽 버스터미널']],
  },
  'aix-en-provence': {
    air: [['Marseille Provence (MRS)', '마르세유 프로방스 공항 (MRS)', '마리냔 · 셔틀버스 약 30분|Marignane · shuttle bus about 30 min']],
    rail: [
      ["Gare d'Aix-en-Provence", '엑상프로방스역', '시내 · 마르세유행 지역 열차|centre · regional trains to Marseille'],
      ["Gare d'Aix-en-Provence TGV", '엑상프로방스 TGV역', '시 외곽 · TGV|outside town · TGV'],
    ],
    bus: [["Gare routière d'Aix-en-Provence", '엑상프로방스 버스터미널']],
  },
  marseille: {
    air: [['Marseille Provence (MRS)', '마르세유 프로방스 공항 (MRS)']],
    rail: [['Gare de Marseille-Saint-Charles', '마르세유 생샤를역']],
    bus: [['Gare routière Saint-Charles', '생샤를 버스터미널']],
    port: [['Gare maritime de Marseille (La Joliette)', '마르세유 여객터미널 (라 졸리에트)', '코르시카·북아프리카행|ferries to Corsica and North Africa']],
  },
  cannes: {
    air: [NCE()],
    rail: [['Gare de Cannes', '칸역']],
    bus: [['Gare routière de Cannes', '칸 버스터미널']],
    port: [['Vieux Port de Cannes', '칸 구항구', '레랭 제도행 배|boats to the Lérins Islands']],
  },
  nice: {
    air: [["Nice Côte d'Azur (NCE)", '니스 코트다쥐르 공항 (NCE)']],
    rail: [['Gare de Nice-Ville', '니스역']],
    port: [['Port Lympia', '니스 항구 (포르 랭피아)', '코르시카행 페리|ferries to Corsica']],
  },
  'saint-tropez': {
    air: [NCE()],
    bus: [['Gare routière de Saint-Tropez', '생트로페 버스터미널']],
    port: [['Port de Saint-Tropez', '생트로페 항구', '생라파엘·생트막심·칸행 배|boats to Saint-Raphaël, Sainte-Maxime and Cannes']],
  },
  antibes: {
    air: [NCE()],
    rail: [['Gare d\'Antibes', '앙티브역']],
    bus: [['Pôle d\'échanges d\'Antibes', '앙티브 버스터미널']],
  },
  grasse: {
    air: [NCE()],
    rail: [['Gare de Grasse', '그라스역', '구시가 아래 · 칸에서 기차|below the old town · trains from Cannes']],
    bus: [['Gare routière de Grasse', '그라스 버스터미널']],
  },
  'saint-paul-de-vence': {
    air: [NCE()],
  },
  eze: {
    air: [NCE()],
    rail: [['Gare d\'Èze', '에즈역', '바닷가 에즈쉬르메르 · 마을까지 버스나 니체의 길|Èze-sur-Mer on the coast · bus or Nietzsche path up']],
  },
  menton: {
    air: [NCE()],
    rail: [['Gare de Menton', '망통역'], ['Gare de Menton-Garavan', '망통 가라방역', '구시가 동쪽 · 이탈리아 쪽|east of the old town · towards Italy']],
    bus: [['Gare routière de Menton', '망통 버스터미널']],
  },
  arles: {
    air: [['Marseille Provence (MRS)', '마르세유 프로방스 공항 (MRS)', '차로 약 1시간|about 1 hr by car']],
    rail: [['Gare d\'Arles', '아를역', '구시가까지 걸어서 약 10분|about 10 min walk to the old town']],
  },
  'les-baux-de-provence': {
    air: [['Marseille Provence (MRS)', '마르세유 프로방스 공항 (MRS)', '차로 약 1시간|about 1 hr by car']],
    rail: [['Gare d\'Arles', '아를역', '약 20km · 차나 택시|about 20 km · car or taxi']],
  },
  gordes: {
    air: [['Marseille Provence (MRS)', '마르세유 프로방스 공항 (MRS)', '차로 약 1시간 10분|about 1 hr 10 min by car']],
    rail: [['Gare d\'Avignon TGV', '아비뇽 TGV역', '약 40km · 차나 투어|about 40 km · car or tour']],
  },
  'isle-sur-la-sorgue': {
    air: [['Marseille Provence (MRS)', '마르세유 프로방스 공항 (MRS)', '차로 약 1시간|about 1 hr by car']],
    rail: [['Gare de L\'Isle - Fontaine-de-Vaucluse', '릴-퐁텐드보클뤼즈역', '아비뇽행 지역 열차|regional trains to Avignon']],
  },
  cassis: {
    air: [['Marseille Provence (MRS)', '마르세유 프로방스 공항 (MRS)', '차로 약 40분|about 40 min by car']],
    rail: [['Gare de Cassis', '카시스역', '항구에서 약 3km · 버스|about 3 km from the port · bus']],
  },
  'moustiers-sainte-marie': {
    air: [['Marseille Provence (MRS)', '마르세유 프로방스 공항 (MRS)', '차로 약 1시간 40분|about 1 hr 40 min by car']],
    rail: [['Gare de Manosque - Gréoux-les-Bains', '마노스크역', '약 50km · 차|about 50 km · car']],
  },
  carcassonne: {
    air: [['Carcassonne (CCF)', '카르카손 공항 (CCF)', '시내까지 셔틀버스|shuttle bus to town']],
    rail: [['Gare de Carcassonne', '카르카손역', '바스티드 생루이 · 시테까지 버스나 걸어서 약 25분|in the lower town · bus or about 25 min walk to the Cité']],
  },
  narbonne: {
    rail: [['Gare de Narbonne', '나르본역', '시내까지 걸어서 약 10분|about 10 min walk to the centre']],
  },
  perpignan: {
    air: [['Perpignan-Rivesaltes (PGF)', '페르피냥 공항 (PGF)', '시내까지 버스|bus to town']],
    rail: [['Gare de Perpignan', '페르피냥역', 'TGV · 스페인행|TGV · trains to Spain']],
  },
  collioure: {
    rail: [['Gare de Collioure', '콜리우르역', '페르피냥행 지역 열차|regional trains to Perpignan']],
  },
  sete: {
    air: [['Montpellier Méditerranée (MPL)', '몽펠리에 공항 (MPL)', '차로 약 35분|about 35 min by car']],
    rail: [['Gare de Sète', '세트역', '운하 북쪽 · 시내까지 걸어서 약 15분|north of the canals · about 15 min walk']],
    port: [['Port de Sète', '세트 항구', '모로코행 페리|ferries to Morocco']],
  },
  'aigues-mortes': {
    air: [['Montpellier Méditerranée (MPL)', '몽펠리에 공항 (MPL)', '차로 약 35분|about 35 min by car']],
    rail: [['Gare d\'Aigues-Mortes', '에그모르트역', '님행 지역 열차|regional trains to Nîmes']],
  },
  nimes: {
    air: [['Nîmes-Alès-Camargue-Cévennes (FNI)', '님 공항 (FNI)', '시내까지 셔틀버스|shuttle bus to town']],
    rail: [['Gare de Nîmes-Centre', '님 상트르역', '시내 · TGV|centre · TGV'], ['Gare de Nîmes Pont-du-Gard', '님 퐁뒤가르역', '시 외곽 · 일부 TGV|outside town · some TGVs']],
  },
  ajaccio: {
    air: [['Ajaccio Napoléon Bonaparte (AJA)', '아작시오 나폴레옹 보나파르트 공항 (AJA)']],
    rail: [["Gare d'Ajaccio", '아작시오역']],
    bus: [["Gare routière d'Ajaccio", '아작시오 버스터미널']],
    port: [["Gare maritime d'Ajaccio", '아작시오 여객터미널', '프랑스 본토행 페리|ferries to mainland France']],
  },
  bonifacio: {
    air: [['Figari–Sud Corse (FSC)', '피가리 쉬드 코르스 공항 (FSC)', '피가리|Figari']],
    port: [['Port de Bonifacio', '보니파시오 항구', '사르데냐행 페리|ferries to Sardinia']],
  },
  calvi: {
    air: [['Calvi–Sainte-Catherine (CLY)', '칼비 생트카트린 공항 (CLY)']],
    rail: [['Gare de Calvi', '칼비역']],
  },

  tours: {
    air: [['Tours Val de Loire (TUF)', '투르 발드루아르 공항 (TUF)'], ORY()],
    rail: [['Gare de Tours', '투르역', '시내 중심|city centre'], ['Gare de Saint-Pierre-des-Corps', '생피에르데코르역', 'TGV 정차역, 투르역까지 셔틀 열차|TGV station, shuttle trains to Tours']],
  },
  'saint-emilion': {
    air: [['Bordeaux–Mérignac (BOD)', '보르도 메리냑 공항 (BOD)', '보르도|Bordeaux']],
    rail: [['Gare de Saint-Émilion', '생테밀리옹역', '마을까지 걸어서 약 20분|about 20 min walk to the village'], ['Gare de Libourne', '리부른역']],
  },
  caen: {
    air: [['Caen–Carpiquet (CFR)', '캉 카르피케 공항 (CFR)'], CDG()],
    rail: [['Gare de Caen', '캉역']],
    port: [['Ouistreham', '위스트레암 여객터미널', '영국 포츠머스행 페리|ferries to Portsmouth']],
  },
  riquewihr: {
    air: [['EuroAirport Basel-Mulhouse-Freiburg (BSL)', '유로에어포트 바젤 (BSL)', '바젤·뮐루즈|Basel / Mulhouse']],
    rail: [['Gare de Colmar', '콜마르역', '106번 버스로 약 25분|about 25 min by bus 106']],
  },
  versailles: {
    air: [['Paris-Orly (ORY)', '파리 오를리 공항 (ORY)', '차로 약 30분|about 30 min by car'], ['Paris-Charles de Gaulle (CDG)', '파리 샤를드골 공항 (CDG)', '대중교통으로 약 1시간 30분|about 1 hr 30 min by public transport']],
    rail: [['Versailles Château Rive Gauche', '베르사유 샤토 리브고슈역', 'RER C · 궁전까지 걸어서 약 10분|RER C · about 10 min walk to the palace'], ['Versailles-Chantiers', '베르사유 샹티에역', '몽파르나스발 열차|trains from Montparnasse']],
  },
  chantilly: {
    air: [['Paris-Charles de Gaulle (CDG)', '파리 샤를드골 공항 (CDG)', '차로 약 30분|about 30 min by car']],
    rail: [['Gare de Chantilly-Gouvieux', '샹티이-구비외역', '파리 북역발 지역 열차|regional trains from Paris Gare du Nord']],
  },
  perouges: {
    air: [['Lyon-Saint Exupéry (LYS)', '리옹 생텍쥐페리 공항 (LYS)', '차로 약 25분|about 25 min by car']],
    rail: [['Gare de Meximieux-Pérouges', '멕시미외-페루주역', '마을까지 걸어서 약 20분|about 20 min walk to the village']],
  },
  epernay: {
    air: [['Paris-Charles de Gaulle (CDG)', '파리 샤를드골 공항 (CDG)', '차로 약 1시간 40분|about 1 hr 40 min by car']],
    rail: [['Gare d\'Épernay', '에페르네역', '파리 동역·랭스발 열차|trains from Paris Est and Reims']],
  },
  eguisheim: {
    air: [['EuroAirport Basel-Mulhouse-Freiburg (BSL)', '유로에어포트 바젤 (BSL)', '바젤·뮐루즈|Basel / Mulhouse']],
    rail: [['Gare de Colmar', '콜마르역', '버스로 약 20분|about 20 min by bus']],
  },
  kaysersberg: {
    air: [['EuroAirport Basel-Mulhouse-Freiburg (BSL)', '유로에어포트 바젤 (BSL)', '바젤·뮐루즈|Basel / Mulhouse']],
    rail: [['Gare de Colmar', '콜마르역', '버스로 약 30분|about 30 min by bus']],
  },
  mulhouse: {
    air: [['EuroAirport Basel-Mulhouse-Freiburg (BSL)', '유로에어포트 바젤 (BSL)', '버스로 약 30분|about 30 min by bus']],
    rail: [['Gare de Mulhouse-Ville', '뮐루즈역', 'TGV·지역 열차|TGV and regional trains']],
  },
  dinan: {
    air: [['Rennes–Saint-Jacques (RNS)', '렌 생자크 공항 (RNS)', '렌|Rennes']],
    rail: [['Gare de Dinan', '디낭역', '렌·생말로 방면 지역 열차|regional trains towards Rennes and Saint-Malo']],
  },
  cancale: {
    air: [['Rennes–Saint-Jacques (RNS)', '렌 생자크 공항 (RNS)', '렌|Rennes']],
    rail: [['Gare de Saint-Malo', '생말로역', '버스로 약 30분|about 30 min by bus']],
  },
  concarneau: {
    air: [['Quimper Bretagne (UIP)', '캥페르 공항 (UIP)', '캥페르|Quimper']],
    rail: [['Gare de Quimper', '캥페르역', '버스로 약 45분|about 45 min by bus']],
  },
  'pont-aven': {
    air: [['Quimper Bretagne (UIP)', '캥페르 공항 (UIP)', '캥페르|Quimper']],
    rail: [['Gare de Quimperlé', '캥페를레역', '버스로 약 30분|about 30 min by bus']],
  },
  'ile-de-re': {
    air: [['La Rochelle–Île de Ré (LRH)', '라로셸 공항 (LRH)', '다리 건너 약 20분|about 20 min over the bridge']],
    rail: [['Gare de La Rochelle', '라로셸역', '버스로 약 1시간|about 1 hr by bus']],
  },
  cognac: {
    air: [['Bordeaux-Mérignac (BOD)', '보르도 메리냐크 공항 (BOD)', '차로 약 1시간 40분|about 1 hr 40 min by car']],
    rail: [['Gare de Cognac', '코냑역', '앙굴렘·생트행 지역 열차|regional trains to Angoulême and Saintes']],
  },
  'saint-jean-de-luz': {
    air: [['Biarritz Pays Basque (BIQ)', '비아리츠 공항 (BIQ)', '차로 약 20분|about 20 min by car']],
    rail: [['Gare de Saint-Jean-de-Luz–Ciboure', '생장드뤼즈-시부르역', '바욘·앙다이행 열차|trains to Bayonne and Hendaye']],
  },
  espelette: {
    air: [['Biarritz Pays Basque (BIQ)', '비아리츠 공항 (BIQ)', '차로 약 30분|about 30 min by car']],
    rail: [['Gare de Bayonne', '바욘역', '버스로 약 50분|about 50 min by bus']],
  },
  'cordes-sur-ciel': {
    air: [['Toulouse-Blagnac (TLS)', '툴루즈 블라냐크 공항 (TLS)', '차로 약 1시간 10분|about 1 hr 10 min by car']],
    rail: [['Gare de Cordes-Vindrac', '코르드-뱅드락역', '마을까지 약 5km · 버스|about 5 km to the village · bus']],
  },
  beaune: {
    air: [['Lyon-Saint Exupéry (LYS)', '리옹 생텍쥐페리 공항 (LYS)', '차로 약 1시간 50분|about 1 hr 50 min by car']],
    rail: [['Gare de Beaune', '본역', '디종·리옹행 열차|trains to Dijon and Lyon']],
  },
  chablis: {
    air: [['Paris-Orly (ORY)', '파리 오를리 공항 (ORY)', '차로 약 2시간|about 2 hr by car']],
    rail: [['Gare d\'Auxerre-Saint-Gervais', '오세르역', '버스로 약 30분|about 30 min by bus']],
  },
  'saint-remy-de-provence': {
    air: [['Marseille Provence (MRS)', '마르세유 프로방스 공항 (MRS)', '차로 약 50분|about 50 min by car']],
    rail: [['Gare d\'Avignon Centre', '아비뇽 상트르역', '버스로 약 50분|about 50 min by bus']],
  },
  roussillon: {
    air: [['Marseille Provence (MRS)', '마르세유 프로방스 공항 (MRS)', '차로 약 1시간 10분|about 1 hr 10 min by car']],
    rail: [['Gare d\'Avignon TGV', '아비뇽 TGV역', '약 45km · 차나 투어|about 45 km · car or tour']],
  },
  'fontaine-de-vaucluse': {
    air: [['Marseille Provence (MRS)', '마르세유 프로방스 공항 (MRS)', '차로 약 1시간|about 1 hr by car']],
    rail: [['Gare de L\'Isle - Fontaine-de-Vaucluse', '릴-퐁텐드보클뤼즈역', '버스로 약 10분|about 10 min by bus']],
  },
  'vaison-la-romaine': {
    air: [['Marseille Provence (MRS)', '마르세유 프로방스 공항 (MRS)', '차로 약 1시간 40분|about 1 hr 40 min by car']],
    rail: [['Gare d\'Orange', '오랑주역', '버스로 약 50분|about 50 min by bus']],
  },
  'chateauneuf-du-pape': {
    air: [['Marseille Provence (MRS)', '마르세유 프로방스 공항 (MRS)', '차로 약 1시간 10분|about 1 hr 10 min by car']],
    rail: [['Gare d\'Orange', '오랑주역', '버스로 약 30분|about 30 min by bus']],
  },
  'villefranche-sur-mer': {
    air: [['Nice Côte d\'Azur (NCE)', '니스 코트다쥐르 공항 (NCE)', '차로 약 25분|about 25 min by car']],
    rail: [['Gare de Villefranche-sur-Mer', '빌프랑슈쉬르메르역', '니스·모나코행 지역 열차|regional trains to Nice and Monaco']],
  },
  orleans: {
    air: [['Paris-Orly (ORY)', '파리 오를리 공항 (ORY)', '차로 약 1시간 15분|about 1 hr 15 min by car']],
    rail: [['Gare d\'Orléans', '오를레앙역', '파리 오스테를리츠발 지역 열차 약 1시간 5분|regional trains from Paris Austerlitz, about 1 hr 5 min']],
  },
  angers: {
    air: [['Nantes Atlantique (NTE)', '낭트 아틀랑티크 공항 (NTE)', '차로 약 1시간|about 1 hr by car']],
    rail: [['Gare d\'Angers-Saint-Laud', '앙제 생로역', '낭트·파리 방면 TGV와 지역 열차|TGV and regional trains towards Nantes and Paris']],
  },
  saumur: {
    air: [['Nantes Atlantique (NTE)', '낭트 아틀랑티크 공항 (NTE)', '차로 약 1시간 30분|about 1 hr 30 min by car']],
    rail: [['Gare de Saumur', '소뮈르역', '앙제·투르 방면 지역 열차|regional trains towards Angers and Tours']],
  },
  verdun: {
    air: [['Metz-Nancy-Lorraine (ETZ)', '메스낭시로렌 공항 (ETZ)', '차로 약 1시간|about 1 hr by car']],
    rail: [['Gare de Verdun', '베르됭역', '메스발 지역 열차, 뫼즈 TGV역 연결 버스 약 30분|regional trains from Metz; bus to Meuse TGV station, about 30 min']],
  },
  besancon: {
    air: [['EuroAirport Basel-Mulhouse-Freiburg (BSL)', '유로에어포트 바젤 (BSL)', '차로 약 1시간 40분|about 1 hr 40 min by car']],
    rail: [['Gare de Besançon-Viotte', '브장송 비오트역', '디종발 지역 열차·TGV|regional trains and TGV from Dijon'], ['Gare de Besançon Franche-Comté TGV', '브장송 프랑슈콩테 TGV역', '시내까지 지역 열차 약 15분|about 15 min to the centre by regional train']],
  },
  poitiers: {
    air: [['Poitiers-Biard (PIS)', '푸아티에 비아르 공항 (PIS)', '시내에서 차로 약 10분|about 10 min by car from the centre']],
    rail: [['Gare de Poitiers', '푸아티에역', '파리 몽파르나스발 TGV 약 1시간 25분|TGV from Paris Montparnasse, about 1 hr 25 min']],
  },
  vannes: {
    air: [['Nantes Atlantique (NTE)', '낭트 아틀랑티크 공항 (NTE)', '차로 약 1시간 20분|about 1 hr 20 min by car']],
    rail: [['Gare de Vannes', '반역', '렌·낭트·캥페르 방면 TGV와 지역 열차|TGV and regional trains towards Rennes, Nantes and Quimper']],
  },
  deauville: {
    air: [['Deauville-Normandie (DOL)', '도빌 노르망디 공항 (DOL)', '차로 약 15분|about 15 min by car']],
    rail: [['Gare de Trouville-Deauville', '트루빌-도빌역', '파리 생라자르발 열차 약 2시간 15분|trains from Paris Saint-Lazare, about 2 hr 15 min']],
  },
  'le-havre': {
    air: [['Paris-Charles de Gaulle (CDG)', '파리 샤를드골 공항 (CDG)', '차로 약 2시간 30분|about 2 hr 30 min by car']],
    rail: [['Gare du Havre', '르아브르역', '파리 생라자르발 열차 약 2시간 10분|trains from Paris Saint-Lazare, about 2 hr 10 min']],
  },
  lens: {
    air: [['Lille-Lesquin (LIL)', '릴 레스캥 공항 (LIL)', '차로 약 30분|about 30 min by car']],
    rail: [['Gare de Lens', '랑스역', '릴·아라스 방면 지역 열차|regional trains towards Lille and Arras']],
  },
  'saint-cirq-lapopie': {
    air: [['Toulouse-Blagnac (TLS)', '툴루즈 블라냐크 공항 (TLS)', '차로 약 1시간 40분|about 1 hr 40 min by car']],
    rail: [['Gare de Cahors', '카오르역', '마을까지 차로 약 40분|about 40 min to the village by car']],
  },
  conques: {
    air: [['Rodez-Aveyron (RDZ)', '로데즈 아베롱 공항 (RDZ)', '차로 약 45분|about 45 min by car']],
    rail: [['Gare de Rodez', '로데즈역', '콩크까지 223번 버스로 약 50분|bus 223 to Conques, about 50 min']],
  },
  'evian-les-bains': {
    air: [['Genève (GVA)', '제네바 공항 (GVA)', '차로 약 50분|about 50 min by car']],
    rail: [['Gare d\'Évian-les-Bains', '에비앙레뱅역', '제네바 방면 레만 익스프레스|Léman Express towards Geneva']],
  },
  // —— mc ——
  monaco: {
    air: [NCE('프랑스 니스|Nice, France')],
    rail: [['Gare de Monaco–Monte-Carlo', '모나코 몬테카를로역']],
  },
  'monte-carlo': {
    air: [NCE('프랑스 니스|Nice, France')],
    rail: [['Gare de Monaco–Monte-Carlo', '모나코 몬테카를로역']],
  },

  // —— uk ——
  london: {
    air: [
      ['London Heathrow (LHR)', '히스로 공항 (LHR)'],
      ['London Gatwick (LGW)', '개트윅 공항 (LGW)'],
      ['London Stansted (STN)', '스탠스테드 공항 (STN)'],
    ],
    rail: [
      ['St Pancras International', '세인트 판크라스 인터내셔널역'],
      ["King's Cross", '킹스크로스역'],
      ['Paddington', '패딩턴역'],
      ['Euston', '유스턴역'],
      ['Victoria', '빅토리아역'],
      ['Waterloo', '워털루역'],
    ],
    bus: [['Victoria Coach Station', '빅토리아 코치 스테이션']],
  },
  windsor: {
    air: [LHR()],
    rail: [
      ['Windsor & Eton Central', '윈저 앤 이튼 센트럴역'],
      ['Windsor & Eton Riverside', '윈저 앤 이튼 리버사이드역'],
    ],
  },
  dover: {
    air: [['London Gatwick (LGW)', '개트윅 공항 (LGW)', '런던|London']],
    rail: [['Dover Priory', '도버 프라이어리역']],
    port: [['Port of Dover', '도버 항', '프랑스 칼레·덩케르크행 페리|ferries to Calais and Dunkirk']],
  },
  canterbury: {
    air: [['London Gatwick (LGW)', '개트윅 공항 (LGW)', '런던|London']],
    rail: [
      ['Canterbury West', '캔터베리 웨스트역'],
      ['Canterbury East', '캔터베리 이스트역'],
    ],
    bus: [['Canterbury Bus Station', '캔터베리 버스 스테이션']],
  },
  brighton: {
    air: [['London Gatwick (LGW)', '개트윅 공항 (LGW)', '런던|London']],
    rail: [['Brighton', '브라이턴역']],
    bus: [['Pool Valley Coach Station', '풀 밸리 코치 스테이션']],
  },
  oxford: {
    air: [LHR()],
    rail: [['Oxford', '옥스퍼드역']],
    bus: [['Gloucester Green Bus Station', '글로스터 그린 버스 스테이션']],
  },
  cotswolds: {
    air: [['Birmingham (BHX)', '버밍엄 공항 (BHX)', '버밍엄|Birmingham'], LHR()],
    rail: [
      ['Moreton-in-Marsh', '모턴인마시역'],
      ['Kemble', '켐블역'],
    ],
  },
  'stratford-upon-avon': {
    air: [['Birmingham (BHX)', '버밍엄 공항 (BHX)', '버밍엄|Birmingham']],
    rail: [['Stratford-upon-Avon', '스트랫퍼드어폰에이번역']],
  },
  cambridge: {
    air: [['London Stansted (STN)', '스탠스테드 공항 (STN)', '런던|London']],
    rail: [['Cambridge', '케임브리지역']],
    bus: [['Drummer Street Bus Station', '드러머 스트리트 버스 스테이션']],
  },
  bath: {
    air: [['Bristol (BRS)', '브리스틀 공항 (BRS)', '브리스틀|Bristol']],
    rail: [['Bath Spa', '바스 스파역']],
    bus: [['Bath Bus Station', '바스 버스 스테이션']],
  },
  bristol: {
    air: [['Bristol (BRS)', '브리스틀 공항 (BRS)']],
    rail: [['Bristol Temple Meads', '브리스틀 템플 미즈역']],
    bus: [['Bristol Bus & Coach Station', '브리스틀 버스·코치 스테이션']],
  },
  salisbury: {
    air: [['Southampton (SOU)', '사우샘프턴 공항 (SOU)', '사우샘프턴|Southampton'], LHR()],
    rail: [['Salisbury', '솔즈베리역']],
  },
  'st-ives': {
    air: [['Cornwall Airport Newquay (NQY)', '뉴키 콘월 공항 (NQY)', '뉴키|Newquay']],
    rail: [['St Ives', '세인트아이브스역']],
  },
  manchester: {
    air: [['Manchester (MAN)', '맨체스터 공항 (MAN)']],
    rail: [
      ['Manchester Piccadilly', '맨체스터 피커딜리역'],
      ['Manchester Victoria', '맨체스터 빅토리아역'],
    ],
    bus: [['Chorlton Street Coach Station', '촐턴 스트리트 코치 스테이션']],
  },
  liverpool: {
    air: [['Liverpool John Lennon (LPL)', '리버풀 존 레넌 공항 (LPL)']],
    rail: [['Liverpool Lime Street', '리버풀 라임 스트리트역']],
    bus: [['Liverpool ONE Bus Station', '리버풀 원 버스 스테이션']],
    port: [
      ['Pier Head Ferry Terminal', '피어 헤드 페리터미널', '머지강 페리|Mersey Ferry'],
      ['Isle of Man Ferry Terminal', '맨섬 페리터미널', '맨섬 더글러스행 · 2024년 새 터미널|ferries to Douglas, Isle of Man · new terminal since 2024'],
    ],
  },
  whitby: {
    air: [['Leeds Bradford (LBA)', '리즈 브래드퍼드 공항 (LBA)', '리즈|Leeds']],
    rail: [['Whitby', '휘트비역']],
  },
  chester: {
    air: [
      ['Liverpool John Lennon (LPL)', '리버풀 존 레넌 공항 (LPL)', '리버풀|Liverpool'],
      ['Manchester (MAN)', '맨체스터 공항 (MAN)', '맨체스터|Manchester'],
    ],
    rail: [['Chester', '체스터역']],
  },
  york: {
    air: [
      ['Leeds Bradford (LBA)', '리즈 브래드퍼드 공항 (LBA)', '리즈|Leeds'],
      ['Manchester (MAN)', '맨체스터 공항 (MAN)', '맨체스터|Manchester'],
    ],
    rail: [['York', '요크역']],
  },
  durham: {
    air: [['Newcastle (NCL)', '뉴캐슬 공항 (NCL)', '뉴캐슬|Newcastle']],
    rail: [['Durham', '더럼역']],
  },
  'lake-district': {
    air: [['Manchester (MAN)', '맨체스터 공항 (MAN)', '맨체스터|Manchester']],
    rail: [
      ['Windermere', '윈더미어역'],
      ['Oxenholme Lake District', '옥슨홈 레이크 디스트릭트역', '본선 환승역|main-line interchange'],
      ['Penrith North Lakes', '펜리스역'],
    ],
    port: [
      ['Bowness Pier', '보네스 선착장', '윈더미어호 유람선|Windermere lake cruises'],
      ['Ambleside Pier (Waterhead)', '앰블사이드 선착장', '윈더미어호 유람선|Windermere lake cruises'],
    ],
  },
  edinburgh: {
    air: [['Edinburgh (EDI)', '에든버러 공항 (EDI)']],
    rail: [
      ['Edinburgh Waverley', '에든버러 웨이벌리역'],
      ['Haymarket', '헤이마켓역'],
    ],
    bus: [['Edinburgh Bus Station', '에든버러 버스 스테이션']],
  },
  glasgow: {
    air: [
      ['Glasgow (GLA)', '글래스고 공항 (GLA)'],
      ['Glasgow Prestwick (PIK)', '프레스트윅 공항 (PIK)', '프레스트윅|Prestwick'],
    ],
    rail: [
      ['Glasgow Central', '글래스고 센트럴역'],
      ['Glasgow Queen Street', '글래스고 퀸 스트리트역'],
    ],
    bus: [['Buchanan Bus Station', '뷰캐넌 버스 스테이션']],
  },
  stirling: {
    air: [
      ['Edinburgh (EDI)', '에든버러 공항 (EDI)', '에든버러|Edinburgh'],
      ['Glasgow (GLA)', '글래스고 공항 (GLA)', '글래스고|Glasgow'],
    ],
    rail: [['Stirling', '스털링역']],
    bus: [['Stirling Bus Station', '스털링 버스 스테이션']],
  },
  'st-andrews': {
    air: [['Edinburgh (EDI)', '에든버러 공항 (EDI)', '에든버러|Edinburgh']],
    rail: [['Leuchars', '루카스역', '루카스 · 세인트앤드루스엔 역 없음|Leuchars · no station in St Andrews']],
    bus: [['St Andrews Bus Station', '세인트앤드루스 버스 스테이션']],
  },
  inverness: {
    air: [['Inverness (INV)', '인버네스 공항 (INV)']],
    rail: [['Inverness', '인버네스역']],
    bus: [['Inverness Bus Station', '인버네스 버스 스테이션']],
  },
  'fort-william': {
    air: [
      ['Inverness (INV)', '인버네스 공항 (INV)', '인버네스|Inverness'],
      ['Glasgow (GLA)', '글래스고 공항 (GLA)', '글래스고|Glasgow'],
    ],
    rail: [['Fort William', '포트윌리엄역', '자코바이트 출발역|Jacobite departs here']],
    bus: [['Fort William Bus Station', '포트윌리엄 버스 정류장']],
  },
  'isle-of-skye': {
    air: [['Inverness (INV)', '인버네스 공항 (INV)', '인버네스|Inverness']],
    rail: [
      ['Kyle of Lochalsh', '카일 오브 로할시역', '본토 · 스카이 다리 앞|mainland · by the Skye Bridge'],
      ['Mallaig', '말레이그역', '본토 · 페리 연결|mainland · ferry link'],
    ],
    bus: [['Somerled Square, Portree', '포트리 소멀레드 스퀘어 정류장']],
    port: [
      ['Armadale Ferry Terminal', '아머데일 페리터미널', '말레이그행 페리|ferry to Mallaig'],
      ['Uig Ferry Terminal', '위그 페리터미널', '아우터헤브리디스행|ferries to the Outer Hebrides'],
    ],
  },
  cardiff: {
    air: [['Cardiff (CWL)', '카디프 공항 (CWL)']],
    rail: [['Cardiff Central', '카디프 센트럴역']],
    bus: [['Cardiff Bus Interchange', '카디프 버스 인터체인지']],
  },
  tenby: {
    air: [['Cardiff (CWL)', '카디프 공항 (CWL)', '카디프|Cardiff']],
    rail: [['Tenby', '텐비역']],
  },
  snowdonia: {
    air: [
      ['Manchester (MAN)', '맨체스터 공항 (MAN)', '맨체스터|Manchester'],
      ['Liverpool John Lennon (LPL)', '리버풀 존 레넌 공항 (LPL)', '리버풀|Liverpool'],
    ],
    rail: [
      ['Betws-y-Coed', '베투스이코이드역'],
      ['Bangor', '뱅거역'],
    ],
  },
  conwy: {
    air: [
      ['Manchester (MAN)', '맨체스터 공항 (MAN)', '맨체스터|Manchester'],
      ['Liverpool John Lennon (LPL)', '리버풀 존 레넌 공항 (LPL)', '리버풀|Liverpool'],
    ],
    rail: [
      ['Conwy', '콘위역'],
      ['Llandudno Junction', '랜디드노 정션역', '본선 주요 역|main-line stop'],
    ],
  },
  llangollen: {
    air: [
      ['Manchester (MAN)', '맨체스터 공항 (MAN)', '맨체스터|Manchester'],
      ['Liverpool John Lennon (LPL)', '리버풀 존 레넌 공항 (LPL)', '리버풀|Liverpool'],
    ],
    rail: [['Ruabon', '루아본역', '5번 버스로 랭골렌|bus 5 to Llangollen']],
  },
  belfast: {
    air: [
      ['Belfast International (BFS)', '벨파스트 국제공항 (BFS)'],
      ['George Best Belfast City (BHD)', '조지 베스트 벨파스트 시티 공항 (BHD)'],
    ],
    rail: [
      ['Belfast Grand Central Station', '벨파스트 그랜드 센트럴역'],
      ['Lanyon Place', '래니언 플레이스역'],
    ],
    bus: [['Belfast Grand Central Station', '벨파스트 그랜드 센트럴역', '기차역과 통합|shared with the rail station']],
    port: [['Belfast Harbour ferry terminals', '벨파스트 항구 페리터미널', '스코틀랜드·잉글랜드행 페리|ferries to Scotland and England']],
  },
  'giants-causeway': {
    air: [['Belfast International (BFS)', '벨파스트 국제공항 (BFS)', '벨파스트|Belfast']],
    rail: [
      ['Portrush', '포트러시역'],
      ['Coleraine', '콜레인역'],
    ],
  },
  derry: {
    air: [['City of Derry (LDY)', '시티 오브 데리 공항 (LDY)']],
    rail: [['Derry~Londonderry', '데리/런던데리역']],
    bus: [['Foyle Street Bus Station', '포일 스트리트 버스 스테이션']],
  },

  portsmouth: {
    air: [['Southampton (SOU)', '사우샘프턴 공항 (SOU)', '사우샘프턴|Southampton'], LHR()],
    rail: [['Portsmouth Harbour', '포츠머스 하버역', '역사 조선소 바로 앞|next to the Historic Dockyard'], ['Portsmouth & Southsea', '포츠머스 앤드 사우스시역']],
  },
  penzance: {
    air: [['Cornwall Airport Newquay (NQY)', '뉴키 콘월 공항 (NQY)', '뉴키|Newquay']],
    rail: [['Penzance', '펜잔스역', '잉글랜드 최서단 역|England’s westernmost station']],
    bus: [['Penzance Bus Station', '펜잔스 버스 정류장', '랜즈 엔드행 1번|bus 1 to Land’s End']],
  },
  lincoln: {
    air: [['East Midlands (EMA)', '이스트미들랜즈 공항 (EMA)', '노팅엄|Nottingham']],
    rail: [['Lincoln Central', '링컨 센트럴역']],
  },
  oban: {
    air: [['Glasgow (GLA)', '글래스고 공항 (GLA)', '글래스고|Glasgow']],
    rail: [['Oban', '오번역']],
    port: [['Oban Ferry Terminal', '오번 페리 터미널', '멀섬 크레이그뉴어행 45분|45 min to Craignure, Mull']],
  },
  newcastle: {
    air: [['Newcastle (NCL)', '뉴캐슬 공항 (NCL)']],
    rail: [['Newcastle', '뉴캐슬역']],
  },
  'hadrians-wall': {
    air: [['Newcastle (NCL)', '뉴캐슬 공항 (NCL)']],
    rail: [['Hexham', '헥섬역'], ['Haltwhistle', '홀트휘슬역', '성벽 중심부와 가까움|close to the central wall']],
    bus: [['AD122 Hadrian’s Wall Country Bus', 'AD122 방벽 버스', '여름철 운행|summer service']],
  },
  alnwick: {
    air: [['Newcastle (NCL)', '뉴캐슬 공항 (NCL)']],
    rail: [['Alnmouth', '알른머스역', '안윅까지 버스 약 10분|about 10 min by bus to Alnwick']],
  },
  haworth: {
    air: [['Leeds Bradford (LBA)', '리즈 브래드퍼드 공항 (LBA)']],
    rail: [['Keighley', '키슬리역', '하워스까지 버스나 증기 철도|bus or steam railway to Haworth']],
  },
  'peak-district': {
    air: [['Manchester (MAN)', '맨체스터 공항 (MAN)', '맨체스터|Manchester']],
    rail: [['Matlock', '매틀록역', '베이크웰까지 버스|bus to Bakewell'], ['Sheffield', '셰필드역', '버스 환승|change to buses']],
  },
  birmingham: {
    air: [['Birmingham (BHX)', '버밍엄 공항 (BHX)']],
    rail: [['Birmingham New Street', '버밍엄 뉴 스트리트역'], ['Birmingham Moor Street', '버밍엄 무어 스트리트역']],
  },
  warwick: {
    air: [['Birmingham (BHX)', '버밍엄 공항 (BHX)']],
    rail: [['Warwick', '워릭역'], ['Kenilworth', '케닐워스역']],
  },
  norwich: {
    air: [['Norwich (NWI)', '노리치 공항 (NWI)', '운항편 적음|few flights']],
    rail: [['Norwich', '노리치역']],
  },
  winchester: {
    air: [['Southampton (SOU)', '사우샘프턴 공항 (SOU)', '사우샘프턴|Southampton'], LHR()],
    rail: [['Winchester', '윈체스터역']],
  },
  rye: {
    air: [['London Gatwick (LGW)', '런던 개트윅 공항 (LGW)', '런던|London']],
    rail: [['Rye', '라이역']],
  },
  wells: {
    air: [['Bristol (BRS)', '브리스틀 공항 (BRS)', '브리스틀|Bristol']],
    bus: [['Wells Bus Station', '웰스 버스 정류장', '브리스틀·배스행|to Bristol, Bath']],
  },
  'jurassic-coast': {
    air: [['Exeter (EXT)', '엑서터 공항 (EXT)', '엑서터|Exeter']],
    rail: [['Axminster', '액스민스터역', '라임 레지스까지 버스|bus to Lyme Regis']],
  },
  'loch-lomond': {
    air: [['Glasgow (GLA)', '글래스고 공항 (GLA)', '글래스고|Glasgow']],
    rail: [['Balloch', '밸로크역'], ['Tarbet', '아로차 앤드 타벳역']],
  },
  dundee: {
    air: [['Dundee (DND)', '던디 공항 (DND)', '운항편 적음|few flights'], ['Edinburgh (EDI)', '에든버러 공항 (EDI)', '에든버러|Edinburgh']],
    rail: [['Dundee', '던디역', 'V&A 바로 앞|next to the V&A']],
  },
  pitlochry: {
    air: [['Edinburgh (EDI)', '에든버러 공항 (EDI)', '에든버러|Edinburgh']],
    rail: [['Pitlochry', '피틀로크리역']],
  },
  aberdeen: {
    air: [['Aberdeen (ABZ)', '애버딘 공항 (ABZ)']],
    rail: [['Aberdeen', '애버딘역']],
    port: [['Aberdeen Harbour', '애버딘 항구', '오크니·셰틀랜드행 노스링크 페리|NorthLink ferries to Orkney and Shetland']],
  },
  speyside: {
    air: [['Inverness (INV)', '인버네스 공항 (INV)', '인버네스|Inverness'], ['Aberdeen (ABZ)', '애버딘 공항 (ABZ)']],
    rail: [['Keith', '키스역', '더프타운까지 버스|bus to Dufftown']],
  },
  cairngorms: {
    air: [['Inverness (INV)', '인버네스 공항 (INV)', '인버네스|Inverness']],
    rail: [['Aviemore', '에비모어역']],
  },
  mull: {
    air: [['Glasgow (GLA)', '글래스고 공항 (GLA)', '글래스고|Glasgow']],
    port: [['Craignure', '크레이그뉴어 선착장', '오번에서 45분|45 min from Oban'], ['Tobermory', '토버모리 선착장', '킬코언행|to Kilchoan']],
  },
  arran: {
    air: [['Glasgow (GLA)', '글래스고 공항 (GLA)', '글래스고|Glasgow']],
    port: [['Brodick', '브로딕 선착장', '아드로산행 페리|ferries to Ardrossan']],
  },
  islay: {
    air: [['Islay (ILY)', '아일레이 공항 (ILY)', '글래스고 항공편|flights from Glasgow']],
    port: [['Port Ellen', '포트엘런 선착장'], ['Port Askaig', '포트애스케이그 선착장']],
  },
  orkney: {
    air: [['Kirkwall (KOI)', '커크월 공항 (KOI)']],
    port: [['Kirkwall', '커크월 항구', '애버딘행 노스링크|NorthLink to Aberdeen'], ['Stromness', '스트롬니스 항구', '스크랩스터행|to Scrabster']],
  },
  swansea: {
    air: [['Cardiff (CWL)', '카디프 공항 (CWL)', '카디프|Cardiff']],
    rail: [['Swansea', '스완지역']],
  },
  'brecon-beacons': {
    air: [['Cardiff (CWL)', '카디프 공항 (CWL)', '카디프|Cardiff']],
    rail: [['Merthyr Tydfil', '머서티드빌역', '브레콘까지 버스|bus to Brecon'], ['Abergavenny', '애버가베니역', '버스 환승|change to buses']],
  },
  'hay-on-wye': {
    air: [['Cardiff (CWL)', '카디프 공항 (CWL)', '카디프|Cardiff']],
    rail: [['Hereford', '헤리퍼드역', '버스 약 1시간 10분|about 1 h 10 by bus']],
  },
  'st-davids': {
    air: [['Cardiff (CWL)', '카디프 공항 (CWL)', '카디프|Cardiff']],
    rail: [['Haverfordwest', '해버퍼드웨스트역', '버스 약 40분|about 40 min by bus']],
  },
  aberystwyth: {
    air: [['Birmingham (BHX)', '버밍엄 공항 (BHX)', '버밍엄|Birmingham']],
    rail: [['Aberystwyth', '애버리스트위스역']],
  },
  caernarfon: {
    air: [['Manchester (MAN)', '맨체스터 공항 (MAN)', '맨체스터|Manchester']],
    rail: [['Bangor', '뱅거역', '카나번까지 버스|bus to Caernarfon']],
  },
  'strangford-lough': {
    air: [['Belfast International (BFS)', '벨파스트 국제공항 (BFS)', '벨파스트|Belfast'], ['George Best Belfast City (BHD)', '조지 베스트 벨파스트 시티 공항 (BHD)', '벨파스트|Belfast']],
    bus: [['Newtownards Bus Station', '뉴타우너즈 버스 정류장', '벨파스트행|to Belfast']],
  },
  'newcastle-mourne': {
    air: [['Belfast International (BFS)', '벨파스트 국제공항 (BFS)', '벨파스트|Belfast'], ['George Best Belfast City (BHD)', '조지 베스트 벨파스트 시티 공항 (BHD)', '벨파스트|Belfast']],
    bus: [['Newcastle Bus Station', '뉴캐슬 버스 정류장', '벨파스트행|to Belfast']],
  },
  armagh: {
    air: [['Belfast International (BFS)', '벨파스트 국제공항 (BFS)', '벨파스트|Belfast'], ['George Best Belfast City (BHD)', '조지 베스트 벨파스트 시티 공항 (BHD)', '벨파스트|Belfast']],
    bus: [['Armagh Bus Station', '아마 버스 정류장', '벨파스트행|to Belfast']],
  },
  enniskillen: {
    air: [['City of Derry (LDY)', '데리 공항 (LDY)', '데리|Derry'], ['Belfast International (BFS)', '벨파스트 국제공항 (BFS)', '벨파스트|Belfast'], ['George Best Belfast City (BHD)', '조지 베스트 벨파스트 시티 공항 (BHD)', '벨파스트|Belfast']],
    bus: [['Enniskillen Bus Station', '에니스킬렌 버스 정류장', '벨파스트행|to Belfast']],
  },
  // —— ie ——
  dublin: {
    air: [['Dublin (DUB)', '더블린 공항 (DUB)']],
    rail: [
      ['Dublin Heuston', '더블린 휴스턴역'],
      ['Dublin Connolly', '더블린 코널리역'],
    ],
    bus: [['Busáras', '부사라스 (중앙 버스터미널)']],
    port: [['Dublin Port', '더블린 항구', '영국·프랑스행 페리|ferries to Britain and France']],
  },
  galway: {
    air: [
      ['Shannon (SNN)', '섀넌 공항 (SNN)', '섀넌|Shannon'],
      ['Ireland West Airport Knock (NOC)', '녹 공항 (NOC)', '녹|Knock'],
    ],
    rail: [['Galway Ceannt', '골웨이 캔트역']],
    bus: [['Galway Coach Station', '골웨이 코치 스테이션']],
  },
  doolin: {
    air: [['Shannon (SNN)', '섀넌 공항 (SNN)', '섀넌|Shannon']],
    bus: [['Doolin Bus Stop', '둘린 버스 정류장']],
    port: [['Doolin Pier', '둘린 부두', '아란 제도·모허 절벽 유람선|Aran Islands and Cliffs of Moher cruises']],
  },
  cork: {
    air: [['Cork (ORK)', '코크 공항 (ORK)']],
    rail: [['Cork Kent', '코크 켄트역']],
    bus: [['Parnell Place Bus Station', '파넬 플레이스 버스 스테이션']],
    port: [['Ringaskiddy Ferry Terminal', '링가스키디 페리터미널', '프랑스행 페리|ferries to France']],
  },
  kinsale: {
    air: [['Cork (ORK)', '코크 공항 (ORK)', '코크|Cork']],
    bus: [['Kinsale Bus Stop', '킨세일 버스 정류장']],
  },
  killarney: {
    air: [['Kerry (KIR)', '케리 공항 (KIR)', '파란포어|Farranfore']],
    rail: [['Killarney', '킬라니역']],
    bus: [['Killarney Bus Station', '킬라니 버스 스테이션']],
  },
  dingle: {
    air: [['Kerry (KIR)', '케리 공항 (KIR)', '파란포어|Farranfore']],
    rail: [['Tralee', '트럴리역', '딩글행 275번 버스로 환승|change to bus 275 for Dingle']],
    bus: [['Dingle Bus Stop', '딩글 버스 정류장']],
  },
  kilkenny: {
    air: [['Dublin (DUB)', '더블린 공항 (DUB)', '더블린|Dublin']],
    rail: [['Kilkenny MacDonagh', '킬케니 맥도나역']],
  },
  limerick: {
    air: [['Shannon (SNN)', '섀넌 공항 (SNN)', '섀넌|Shannon']],
    rail: [['Limerick Colbert', '리머릭 콜버트역']],
    bus: [['Limerick Colbert Bus Station', '리머릭 콜버트 버스 스테이션', '기차역과 같은 건물|same building as the rail station']],
  },
  westport: {
    air: [['Ireland West Airport Knock (NOC)', '녹 공항 (NOC)', '녹|Knock']],
    rail: [['Westport', '웨스트포트역']],
  },

  drogheda: {
    air: [['Dublin (DUB)', '더블린 공항 (DUB)', '더블린|Dublin']],
    rail: [['Drogheda MacBride', '드로이다역']],
    bus: [['Drogheda Bus Station', '드로이다 버스 정류장']],
  },
  wicklow: {
    air: [['Dublin (DUB)', '더블린 공항 (DUB)', '더블린|Dublin']],
    bus: [['Glendalough (St Kevin’s Bus)', '글렌달록 버스 정류장', '더블린행 세인트 케빈 버스|St Kevin’s Bus to Dublin']],
  },
  wexford: {
    air: [['Dublin (DUB)', '더블린 공항 (DUB)', '더블린|Dublin']],
    rail: [['Wexford O’Hanrahan', '웩스퍼드역']],
    bus: [['Wexford O’Hanrahan Station (bus)', '웩스퍼드 버스 정류장']],
    port: [['Rosslare Europort', '로슬레어 유로포트', '웨일스·프랑스행 페리|ferries to Wales and France']],
  },
  athlone: {
    air: [['Dublin (DUB)', '더블린 공항 (DUB)', '더블린|Dublin'], ['Shannon (SNN)', '섀넌 공항 (SNN)', '섀넌|Shannon']],
    rail: [['Athlone', '애슬론역', '더블린·골웨이행|to Dublin, Galway']],
    bus: [['Athlone Bus Station', '애슬론 버스 정류장']],
  },
  waterford: {
    air: [['Dublin (DUB)', '더블린 공항 (DUB)', '더블린|Dublin'], ['Cork (ORK)', '코크 공항 (ORK)', '코크|Cork']],
    rail: [['Waterford Plunkett', '워터퍼드역']],
    bus: [['Waterford Bus Station', '워터퍼드 버스 정류장']],
  },
  cobh: {
    air: [['Cork (ORK)', '코크 공항 (ORK)', '코크|Cork']],
    rail: [['Cobh', '코브역', '코크 켄트행|to Cork Kent']],
    port: [['Kennedy Pier Cobh', '케네디 부두', '스파이크섬행 배|ferry to Spike Island']],
  },
  kenmare: {
    air: [['Kerry (KIR)', '케리 공항 (KIR)', '파란포어|Farranfore']],
    bus: [['Kenmare Bus Stop', '켄메어 버스 정류장', '킬라니행|to Killarney']],
  },
  cashel: {
    air: [['Shannon (SNN)', '섀넌 공항 (SNN)', '섀넌|Shannon'], ['Dublin (DUB)', '더블린 공항 (DUB)', '더블린|Dublin']],
    bus: [['Cashel Bus Stop', '캐셸 버스 정류장', '더블린·코크행|to Dublin, Cork']],
  },
  inishmore: {
    air: [['Shannon (SNN)', '섀넌 공항 (SNN)', '섀넌|Shannon']],
    port: [['Kilronan Pier', '킬로넌 부두', '로사빌·둘린행 배|ferries to Rossaveal, Doolin']],
  },
  clifden: {
    air: [['Shannon (SNN)', '섀넌 공항 (SNN)', '섀넌|Shannon'], ['Ireland West Airport Knock (NOC)', '녹 공항 (NOC)', '녹|Knock']],
    bus: [['Clifden Bus Stop', '클리프던 버스 정류장', '골웨이행|to Galway']],
  },
  cong: {
    air: [['Ireland West Airport Knock (NOC)', '녹 공항 (NOC)', '녹|Knock'], ['Shannon (SNN)', '섀넌 공항 (SNN)', '섀넌|Shannon']],
    bus: [['Cong Bus Stop', '콩 버스 정류장', '골웨이행|to Galway']],
  },
  sligo: {
    air: [['Ireland West Airport Knock (NOC)', '녹 공항 (NOC)', '녹|Knock']],
    rail: [['Sligo MacDiarmada', '슬라이고역', '더블린행|to Dublin']],
    bus: [['Sligo Bus Station', '슬라이고 버스 정류장']],
  },
  letterkenny: {
    air: [['Donegal (CFN)', '도니골 공항 (CFN)', '운항편 적음|few flights'], ['City of Derry (LDY)', '데리 공항 (LDY)', '북아일랜드 데리|Derry, Northern Ireland']],
    bus: [['Letterkenny Bus Station', '레터케니 버스 정류장', '더블린·데리행|to Dublin, Derry']],
  },
  donegal: {
    air: [['Donegal (CFN)', '도니골 공항 (CFN)', '운항편 적음|few flights']],
    bus: [['Donegal Town Bus Stop', '도니골 버스 정류장', '더블린·슬라이고·레터케니행|to Dublin, Sligo, Letterkenny']],
  },
  killybegs: {
    air: [['Donegal (CFN)', '도니골 공항 (CFN)', '운항편 적음|few flights']],
    bus: [['Killybegs Bus Stop', '킬리벡스 버스 정류장', '도니골행|to Donegal Town']],
  },
  inishowen: {
    air: [['City of Derry (LDY)', '데리 공항 (LDY)', '북아일랜드 데리|Derry, Northern Ireland'], ['Donegal (CFN)', '도니골 공항 (CFN)', '운항편 적음|few flights']],
    bus: [['Carndonagh Bus Stop', '카른도나 버스 정류장', '레터케니·데리행|to Letterkenny, Derry']],
  },
  // —— ch ——
  zurich: {
    air: [['Zürich Flughafen (ZRH)', '취리히 공항 (ZRH)']],
    rail: [['Zürich HB', '취리히 중앙역']],
    bus: [['Busbahnhof Zürich Sihlquai', '취리히 질크바이 버스터미널']],
    port: [['Zürich Bürkliplatz', '취리히 뷔르클리플라츠 선착장', '취리히호 유람선|Lake Zurich boats']],
  },
  geneva: {
    air: [['Genève Aéroport (GVA)', '제네바 공항 (GVA)']],
    rail: [['Genève-Cornavin', '제네바 코르나뱅역']],
    bus: [['Gare routière de Genève', '제네바 버스터미널']],
    port: [['Genève Mont-Blanc (CGN)', '제네바 몽블랑 선착장', '레만호 유람선|Lake Geneva boats']],
  },
  bern: {
    air: [ZRH(), ['Bern (BRN)', '베른 공항 (BRN)', '운항편 적음|few flights']],
    rail: [['Bern', '베른역']],
  },
  lucerne: {
    air: [ZRH()],
    rail: [['Luzern', '루체른역']],
    port: [['Luzern Bahnhofquai', '루체른 반호프케 선착장', '비츠나우·베기스·플뤼엘렌행 호수 배|lake boats to Vitznau, Weggis and Flüelen']],
  },
  interlaken: {
    air: [ZRH()],
    rail: [
      ['Interlaken Ost', '인터라켄 동역'],
      ['Interlaken West', '인터라켄 서역'],
    ],
    port: [
      ['Interlaken Ost (See)', '인터라켄 동역 선착장', '브리엔츠호 유람선|Lake Brienz boats'],
      ['Interlaken West (See)', '인터라켄 서역 선착장', '툰호 유람선|Lake Thun boats'],
    ],
  },
  basel: {
    air: [['EuroAirport Basel-Mulhouse-Freiburg (BSL)', '유로에어포트 바젤 (BSL)']],
    rail: [
      ['Basel SBB', '바젤 SBB역'],
      ['Basel Badischer Bahnhof', '바젤 바디셔역', '독일 철도 역|German rail station'],
    ],
  },
  zermatt: {
    air: [GVA('제네바|Geneva'), ZRH()],
    rail: [['Zermatt', '체르마트역', '차량 진입 불가 · 테슈에서 셔틀열차|car-free · shuttle train from Täsch']],
  },
  lausanne: {
    air: [GVA('제네바|Geneva')],
    rail: [['Lausanne', '로잔역']],
    port: [['Lausanne-Ouchy (CGN)', '로잔 우시 선착장', '프랑스 에비앙행 배|boats to Évian, France']],
  },
  lugano: {
    air: [['Milano Malpensa (MXP)', '밀라노 말펜사 공항 (MXP)', '이탈리아 밀라노|Milan, Italy'], ZRH()],
    rail: [['Lugano', '루가노역']],
    port: [['Lugano Centrale (Navigazione Lago di Lugano)', '루가노 첸트랄레 선착장', '간드리아·모르코테행 호수 배|lake boats to Gandria and Morcote']],
  },
  gruyeres: {
    air: [GVA('제네바|Geneva')],
    rail: [['Gruyères', '그뤼에르역', '마을까지 걸어서 약 15분 언덕|about a 15-minute walk up to the village']],
  },
  montreux: {
    air: [GVA('제네바|Geneva')],
    rail: [['Montreux', '몽트뢰역']],
    port: [['Montreux débarcadère (CGN)', '몽트뢰 선착장', '시옹성·브베·로잔행 배|boats to Chillon Castle, Vevey and Lausanne']],
  },
  grindelwald: {
    air: [ZRH()],
    rail: [
      ['Grindelwald', '그린델발트역'],
      ['Grindelwald Terminal', '그린델발트 터미널역'],
    ],
  },
  'st-moritz': {
    air: [ZRH()],
    rail: [['St. Moritz', '생모리츠역']],
  },

  // —— li ——
  lauterbrunnen: {
    air: [['Zürich Flughafen (ZRH)', '취리히 공항 (ZRH)', '취리히|Zurich']],
    rail: [['Lauterbrunnen', '라우터브루넨역']],
  },
  locarno: {
    air: [['Zürich Flughafen (ZRH)', '취리히 공항 (ZRH)', '취리히|Zurich'], ['Milano Malpensa (MXP)', '밀라노 말펜사 공항 (MXP)', '밀라노|Milan']],
    rail: [['Locarno', '로카르노역']],
  },
  'st-gallen': {
    air: [['Zürich Flughafen (ZRH)', '취리히 공항 (ZRH)', '취리히|Zurich']],
    rail: [['St. Gallen', '장크트갈렌역']],
  },
  kandersteg: {
    air: [['Zürich Flughafen (ZRH)', '취리히 공항 (ZRH)', '취리히|Zurich']],
    rail: [['Kandersteg', '칸더슈테크역']],
  },
  bellinzona: {
    air: [['Zürich Flughafen (ZRH)', '취리히 공항 (ZRH)', '취리히|Zurich'], ['Milano Malpensa (MXP)', '밀라노 말펜사 공항 (MXP)', '밀라노|Milan']],
    rail: [['Bellinzona', '벨린초나역']],
  },
  chur: {
    air: [['Zürich Flughafen (ZRH)', '취리히 공항 (ZRH)', '취리히|Zurich']],
    rail: [['Chur', '쿠어역']],
  },
  thun: {
    air: [['Bern (BRN)', '베른 공항 (BRN)', '운항편 적음|few flights'], ZRH('기차로 약 1시간 20분|About 1 hr 20 by train')],
    rail: [['Thun', '툰역']],
    port: [['Thun', '툰 선착장', '툰 호수 유람선|Lake Thun boats']],
  },
  brienz: {
    air: [ZRH('기차로 약 2시간|About 2 hr by train')],
    rail: [['Brienz', '브리엔츠역']],
    port: [['Brienz', '브리엔츠 선착장', '브리엔츠 호수 유람선|Lake Brienz boats']],
  },
  engelberg: {
    air: [ZRH('기차로 약 1시간 40분|About 1 hr 40 by train')],
    rail: [['Engelberg', '엥겔베르크역']],
  },
  solothurn: {
    air: [ZRH('기차로 약 1시간 10분|About 1 hr 10 by train'), ['EuroAirport Basel-Mulhouse-Freiburg (BSL)', '유로에어포트 바젤 (BSL)', '바젤|Basel']],
    rail: [['Solothurn', '졸로투른역']],
  },
  schaffhausen: {
    air: [ZRH('기차로 약 30분|About 30 min by train')],
    rail: [['Schaffhausen', '샤프하우젠역']],
    port: [['Schaffhausen', '샤프하우젠 선착장', '슈타인암라인행 라인강 배(여름)|Rhine boats to Stein am Rhein (summer)']],
  },
  'stein-am-rhein': {
    air: [ZRH('기차로 약 1시간|About 1 hr by train')],
    rail: [['Stein am Rhein', '슈타인암라인역']],
    port: [['Stein am Rhein', '슈타인암라인 선착장', '샤프하우젠·보덴호행 배(여름)|boats to Schaffhausen and Lake Constance (summer)']],
  },
  appenzell: {
    air: [ZRH('기차로 약 1시간 40분|About 1 hr 40 by train')],
    rail: [['Appenzell', '아펜첼역']],
  },
  davos: {
    air: [ZRH('기차로 약 2시간 30분|About 2 hr 30 by train')],
    rail: [['Davos Platz', '다보스 플라츠역'], ['Davos Dorf', '다보스 도르프역']],
  },
  fribourg: {
    air: [GVA('기차로 약 1시간 20분|About 1 hr 20 by train'), ['Bern (BRN)', '베른 공항 (BRN)', '운항편 적음|few flights']],
    rail: [['Fribourg/Freiburg', '프리부르역']],
  },
  murten: {
    air: [['Bern (BRN)', '베른 공항 (BRN)', '운항편 적음|few flights'], ZRH('기차로 약 1시간 40분|About 1 hr 40 by train')],
    rail: [['Murten/Morat', '무르텐역']],
    port: [['Murten/Morat', '무르텐 선착장', '호수 배(여름)|lake boats (summer)']],
  },
  neuchatel: {
    air: [GVA('기차로 약 1시간 10분|About 1 hr 10 by train'), ['Bern (BRN)', '베른 공항 (BRN)', '운항편 적음|few flights']],
    rail: [['Neuchâtel', '뇌샤텔역']],
    port: [['Neuchâtel', '뇌샤텔 선착장', '호수 배|lake boats']],
  },
  vevey: {
    air: [GVA('기차로 약 1시간 10분|About 1 hr 10 by train')],
    rail: [['Vevey', '브베역']],
    port: [['Vevey', '브베 선착장', '레만호 유람선|Lake Geneva boats']],
  },
  sion: {
    air: [GVA('기차로 약 2시간|About 2 hr by train'), ['Sion (SIR)', '시옹 공항 (SIR)', '운항편 적음|few flights']],
    rail: [['Sion', '시옹역']],
    bus: [['Sion gare routière', '시옹 버스터미널', '발레 산골 마을행 포스트버스|PostBuses to the Valais valleys']],
  },
  'saas-fee': {
    air: [GVA('기차·버스로 약 3시간 30분|About 3 hr 30 by train and bus'), ZRH('기차·버스로 약 3시간 30분|About 3 hr 30 by train and bus')],
    bus: [['Saas-Fee, Busterminal', '사스페 버스터미널', '피스프·사스그룬트행 포스트버스|PostBus to Visp and Saas-Grund']],
  },
  leukerbad: {
    air: [GVA('기차·버스로 약 2시간 40분|About 2 hr 40 by train and bus')],
    bus: [['Leukerbad, Busterminal', '로이커바트 버스터미널', '로이크역행 버스|bus to Leuk station']],
  },
  andermatt: {
    air: [ZRH('기차로 약 2시간|About 2 hr by train')],
    rail: [['Andermatt', '안데르마트역', '빙하특급 정차|Glacier Express stop']],
  },
  winterthur: {
    air: [['Zürich Flughafen (ZRH)', '취리히 공항 (ZRH)', '기차로 약 15분|About 15 min by train']],
    rail: [['Winterthur', '빈터투어역']],
  },
  eglisau: {
    air: [['Zürich Flughafen (ZRH)', '취리히 공항 (ZRH)', '기차로 약 30분|About 30 min by train']],
    rail: [['Eglisau', '에글리자우역']],
  },
  vitznau: {
    air: [['Zürich Flughafen (ZRH)', '취리히 공항 (ZRH)', '기차·버스로 약 1시간 45분|About 1 hr 45 by train and bus']],
    bus: [['Vitznau, Station', '피츠나우 정류장', '퀴스나흐트행 버스|buses to Küssnacht']],
    port: [['Vitznau', '피츠나우 선착장', '루체른 호수 유람선|Lake Lucerne boats']],
  },
  sursee: {
    air: [['Zürich Flughafen (ZRH)', '취리히 공항 (ZRH)', '기차로 약 1시간 20분|About 1 hr 20 by train']],
    rail: [['Sursee', '주어제역']],
  },
  altdorf: {
    air: [['Zürich Flughafen (ZRH)', '취리히 공항 (ZRH)', '기차로 약 1시간 20분|About 1 hr 20 by train']],
    rail: [['Altdorf', '알트도르프역']],
  },
  flueelen: {
    air: [['Zürich Flughafen (ZRH)', '취리히 공항 (ZRH)', '기차로 약 1시간 25분|About 1 hr 25 by train']],
    rail: [['Flüelen', '플뤼엘렌역']],
    port: [['Flüelen', '플뤼엘렌 선착장', '뤼틀리·루체른행 호수 배|lake boats to the Rütli and Lucerne']],
  },
  sarnen: {
    air: [['Zürich Flughafen (ZRH)', '취리히 공항 (ZRH)', '기차로 약 1시간 35분|About 1 hr 35 by train']],
    rail: [['Sarnen', '자르넨역']],
  },
  'flueeli-ranft': {
    air: [['Zürich Flughafen (ZRH)', '취리히 공항 (ZRH)', '기차·버스로 약 2시간|About 2 hr by train and bus']],
    bus: [['Flüeli-Ranft, Dorf', '플뤼엘리란프트 마을 정류장', '자르넨·작셀른행 버스|buses to Sarnen and Sachseln']],
  },
  dornach: {
    air: [['EuroAirport Basel-Mulhouse-Freiburg (BSL)', '바젤 유로에어포트 (BSL)', '바젤|Basel']],
    rail: [['Dornach-Arlesheim', '도르나흐아를레스하임역']],
  },
  'rapperswil-jona': {
    air: [['Zürich Flughafen (ZRH)', '취리히 공항 (ZRH)', '기차로 약 50분|About 50 min by train']],
    rail: [['Rapperswil SG', '라퍼스빌역']],
    port: [['Rapperswil SG', '라퍼스빌 선착장', '취리히 호수 유람선|Lake Zurich boats']],
  },
  'bad-ragaz': {
    air: [['Zürich Flughafen (ZRH)', '취리히 공항 (ZRH)', '기차로 약 1시간 25분|About 1 hr 25 by train']],
    rail: [['Bad Ragaz', '바트라가츠역']],
  },
  walenstadt: {
    air: [['Zürich Flughafen (ZRH)', '취리히 공항 (ZRH)', '기차로 약 1시간 20분|About 1 hr 20 by train']],
    rail: [['Walenstadt', '발렌슈타트역']],
    port: [['Walenstadt', '발렌슈타트 선착장', '발렌 호수 유람선(여름)|Walensee boats (summer)']],
  },
  'la-chaux-de-fonds': {
    air: [['Genève Aéroport (GVA)', '제네바 공항 (GVA)']],
    rail: [['La Chaux-de-Fonds', '라쇼드퐁역']],
  },
  'le-locle': {
    air: [['Genève Aéroport (GVA)', '제네바 공항 (GVA)']],
    rail: [['Le Locle', '르로클역']],
  },
  carouge: {
    air: [['Genève Aéroport (GVA)', '제네바 공항 (GVA)', '기차·트램으로 약 30분|About 30 min by train and tram']],
    rail: [['Genève', '제네바 코르나뱅역', '트램 약 15분|about 15 min by tram']],
  },
  vaduz: {
    air: [ZRH('스위스 취리히|Zurich, Switzerland')],
    rail: [
      ['Sargans', '자르간스역', '스위스 · 버스 연결|Switzerland · bus link'],
      ['Buchs SG', '북스역', '스위스 · 버스 연결|Switzerland · bus link'],
    ],
    bus: [['Vaduz Post', '파두츠 포스트 정류장']],
  },
  schaan: {
    air: [ZRH('스위스 취리히|Zurich, Switzerland')],
    rail: [
      ['Schaan-Vaduz', '샨-파두츠역', '정차 열차 적음|few trains stop'],
      ['Buchs SG', '북스역', '스위스|Switzerland'],
    ],
    bus: [['Schaan Bahnhof', '샨 반호프 정류장']],
  },
  malbun: {
    air: [ZRH('스위스 취리히|Zurich, Switzerland')],
    rail: [['Sargans', '자르간스역', '스위스 · 파두츠 경유 버스|Switzerland · bus via Vaduz']],
  },

  balzers: {
    air: [ZRH('스위스 취리히|Zurich, Switzerland')],
    rail: [['Sargans', '자르간스역', '스위스 · 버스 연결|Switzerland · bus link']],
  },
  triesenberg: {
    air: [ZRH('스위스 취리히|Zurich, Switzerland')],
    rail: [['Sargans', '자르간스역', '스위스 · 파두츠 경유 버스|Switzerland · bus via Vaduz']],
  },
  'eschen-nendeln': {
    air: [ZRH('스위스 취리히|Zurich, Switzerland')],
    rail: [
      ['Nendeln', '넨델른역', '정차 열차 적음|few trains stop'],
      ['Feldkirch', '펠트키르히역', '오스트리아 · 버스 연결|Austria · bus link'],
    ],
  },
  schellenberg: {
    air: [ZRH('스위스 취리히|Zurich, Switzerland')],
    rail: [
      ['Feldkirch', '펠트키르히역', '오스트리아 · 버스 연결|Austria · bus link'],
      ['Nendeln', '넨델른역', '정차 열차 적음|few trains stop'],
    ],
  },
  // —— it ——
  milan: {
    air: [
      ['Milano Malpensa (MXP)', '말펜사 공항 (MXP)'],
      ['Milano Linate (LIN)', '리나테 공항 (LIN)'],
      ['Milano Bergamo (BGY)', '베르가모 공항 (BGY)', '베르가모 · 저비용 항공|Bergamo · low-cost carriers'],
    ],
    rail: [
      ['Milano Centrale', '밀라노 중앙역'],
      ['Milano Porta Garibaldi', '밀라노 포르타 가리발디역'],
      ['Milano Cadorna', '밀라노 카도르나역'],
    ],
    bus: [['Autostazione di Lampugnano', '람푸냐노 버스터미널']],
  },
  como: {
    air: [MXP()],
    rail: [
      ['Como San Giovanni', '코모 산조반니역'],
      ['Como Lago', '코모 라고역'],
    ],
    port: [['Como Piazza Cavour (Navigazione Lago di Como)', '코모 피아차 카보우르 선착장', '벨라조·바렌나행 호수 배|lake boats to Bellagio and Varenna']],
  },
  bergamo: {
    air: [['Milano Bergamo (BGY)', '베르가모 공항 (BGY)']],
    rail: [['Bergamo', '베르가모역']],
    bus: [['Autostazione di Bergamo', '베르가모 버스터미널']],
  },
  stresa: {
    air: [MXP()],
    rail: [['Stresa', '스트레사역']],
    port: [['Imbarcadero di Stresa', '스트레사 선착장', '보로메오 제도행 배|boats to the Borromean Islands']],
  },
  sirmione: {
    air: [VRN()],
    rail: [['Desenzano del Garda–Sirmione', '데센차노 델 가르다-시르미오네역', '데센차노 · 시르미오네엔 역 없음|Desenzano · no station in Sirmione']],
    port: [['Imbarcadero di Sirmione', '시르미오네 선착장', '데센차노 등 가르다호 마을행 배|lake boats to Desenzano and other Garda towns']],
  },
  mantua: {
    air: [VRN()],
    rail: [['Mantova', '만토바역']],
  },
  turin: {
    air: [['Torino Caselle (TRN)', '토리노 공항 (TRN)']],
    rail: [
      ['Torino Porta Nuova', '토리노 포르타 누오바역'],
      ['Torino Porta Susa', '토리노 포르타 수사역'],
    ],
    bus: [['Autostazione di Torino', '토리노 버스터미널']],
  },
  genoa: {
    air: [['Genova Cristoforo Colombo (GOA)', '제노바 공항 (GOA)']],
    rail: [
      ['Genova Piazza Principe', '제노바 피아차 프린치페역'],
      ['Genova Brignole', '제노바 브리뇰레역'],
    ],
    port: [['Stazione Marittima di Genova', '제노바 여객터미널', '사르데냐·시칠리아·코르시카행|ferries to Sardinia, Sicily and Corsica']],
  },
  portofino: {
    air: [['Genova Cristoforo Colombo (GOA)', '제노바 공항 (GOA)', '제노바|Genoa']],
    rail: [['Santa Margherita Ligure–Portofino', '산타 마르게리타 리구레-포르토피노역', '산타 마르게리타 · 포르토피노엔 역 없음|Santa Margherita · no station in Portofino']],
    port: [['Molo Umberto I', '포르토피노 선착장', '산타 마르게리타·라팔로행 배|boats to Santa Margherita and Rapallo']],
  },
  'cinque-terre': {
    air: [
      ['Pisa Galileo Galilei (PSA)', '피사 공항 (PSA)', '피사|Pisa'],
      ['Genova Cristoforo Colombo (GOA)', '제노바 공항 (GOA)', '제노바|Genoa'],
    ],
    rail: [
      ['La Spezia Centrale', '라스페치아 중앙역', '관문 도시|gateway city'],
      ['Monterosso', '몬테로소역'],
      ['Riomaggiore', '리오마조레역'],
    ],
  },
  venice: {
    air: [
      ['Venezia Marco Polo (VCE)', '마르코 폴로 공항 (VCE)'],
      ['Treviso (TSF)', '트레비소 공항 (TSF)', '트레비소 · 저비용 항공|Treviso · low-cost carriers'],
    ],
    rail: [
      ['Venezia Santa Lucia', '베네치아 산타루치아역'],
      ['Venezia Mestre', '베네치아 메스트레역', '본토|mainland'],
    ],
    bus: [['Piazzale Roma', '피아찰레 로마 버스터미널']],
    port: [
      ['Terminal San Basilio', '산 바실리오 터미널', '크로아티아·슬로베니아행 쾌속선|fast boats to Croatia and Slovenia'],
      ['Terminal Fusina', '푸시나 터미널', '본토 · 그리스행 페리|mainland · ferries to Greece'],
    ],
  },
  verona: {
    air: [['Verona Villafranca (VRN)', '베로나 공항 (VRN)']],
    rail: [['Verona Porta Nuova', '베로나 포르타 누오바역']],
    bus: [['Autostazione di Verona Porta Nuova', '베로나 포르타 누오바 버스터미널']],
  },
  vicenza: {
    air: [VRN(), VCE()],
    rail: [['Vicenza', '비첸차역']],
  },
  treviso: {
    air: [['Treviso Canova (TSF)', '트레비소 공항 (TSF)'], ['Venezia Marco Polo (VCE)', '베네치아 공항 (VCE)', '베네치아|Venice']],
    rail: [['Treviso Centrale', '트레비소 중앙역']],
  },
  padua: {
    air: [VCE()],
    rail: [['Padova', '파도바역']],
    bus: [['Autostazione di Padova', '파도바 버스터미널']],
  },
  trieste: {
    air: [['Trieste Airport (TRS)', '트리에스테 공항 (TRS)']],
    rail: [['Trieste Centrale', '트리에스테 중앙역']],
    bus: [['Autostazione di Trieste', '트리에스테 버스터미널']],
  },
  bolzano: {
    air: [
      ['Bolzano (BZO)', '볼차노 공항 (BZO)', '운항편 적음|few flights'],
      VRN(),
      ['Innsbruck (INN)', '인스브루크 공항 (INN)', '오스트리아 인스브루크|Innsbruck, Austria'],
    ],
    rail: [['Bolzano/Bozen', '볼차노역']],
    bus: [['Autostazione di Bolzano', '볼차노 버스터미널']],
  },
  merano: {
    air: [['Bolzano (BZO)', '볼차노 공항 (BZO)', '운항편 적음|few flights'], ['Verona Villafranca (VRN)', '베로나 공항 (VRN)', '베로나|Verona'], ['Innsbruck (INN)', '인스브루크 공항 (INN)', '오스트리아 인스브루크|Innsbruck, Austria']],
    rail: [['Merano/Meran', '메라노역']],
  },
  trento: {
    air: [['Verona Villafranca (VRN)', '베로나 공항 (VRN)', '베로나|Verona'], ['Bolzano (BZO)', '볼차노 공항 (BZO)', '운항편 적음|few flights']],
    rail: [['Trento', '트렌토역']],
    bus: [['Autostazione di Trento', '트렌토 버스터미널']],
  },
  cortina: {
    air: [VCE()],
    rail: [['Calalzo–Pieve di Cadore–Cortina', '칼랄초역', '칼랄초 · 코르티나엔 역 없음|Calalzo · no station in Cortina']],
    bus: [['Autostazione di Cortina', '코르티나 버스터미널']],
  },
  ortisei: {
    air: [['Bolzano (BZO)', '볼차노 공항 (BZO)', '운항편 적음|few flights'], ['Verona Villafranca (VRN)', '베로나 공항 (VRN)', '베로나|Verona'], ['Innsbruck (INN)', '인스브루크 공항 (INN)', '오스트리아 인스브루크|Innsbruck, Austria']],
    bus: [['Ortisei/St. Ulrich', '오르티세이 버스 정류장']],
  },
  aosta: {
    air: [['Torino Caselle (TRN)', '토리노 공항 (TRN)', '토리노|Turin'], ['Genève Aéroport (GVA)', '제네바 공항 (GVA)', '스위스 제네바|Geneva, Switzerland']],
    rail: [['Aosta', '아오스타역', '이브레아 구간 공사로 대체 버스|replacement buses on the Ivrea section during works']],
    bus: [['Autostazione di Aosta', '아오스타 버스터미널']],
  },
  bologna: {
    air: [['Bologna Guglielmo Marconi (BLQ)', '볼로냐 공항 (BLQ)']],
    rail: [['Bologna Centrale', '볼로냐 중앙역']],
    bus: [['Autostazione di Bologna', '볼로냐 버스터미널']],
  },
  modena: {
    air: [BLQ()],
    rail: [['Modena', '모데나역']],
    bus: [['Autostazione di Modena', '모데나 버스터미널']],
  },
  parma: {
    air: [BLQ(), ['Parma (PMF)', '파르마 공항 (PMF)', '운항편 적음|few flights']],
    rail: [['Parma', '파르마역']],
  },
  ferrara: {
    air: [BLQ()],
    rail: [['Ferrara', '페라라역']],
  },
  ravenna: {
    air: [BLQ()],
    rail: [['Ravenna', '라벤나역']],
  },
  rome: {
    air: [
      ['Roma Fiumicino (FCO)', '피우미치노 공항 (FCO)'],
      ['Roma Ciampino (CIA)', '참피노 공항 (CIA)'],
    ],
    rail: [
      ['Roma Termini', '로마 테르미니역'],
      ['Roma Tiburtina', '로마 티부르티나역'],
    ],
    bus: [['Autostazione Tibus (Tiburtina)', '티부르티나 버스터미널 (Tibus)']],
  },
  florence: {
    air: [
      ['Firenze Peretola (FLR)', '피렌체 공항 (FLR)'],
      ['Pisa Galileo Galilei (PSA)', '피사 공항 (PSA)', '피사|Pisa'],
    ],
    rail: [['Firenze Santa Maria Novella', '피렌체 산타 마리아 노벨라역']],
    bus: [
      ['Autostazione Busitalia', '부시탈리아 버스터미널', '중앙역 옆|next to the main station'],
      ['Villa Costanza', '빌라 코스탄차 정류장', '장거리 버스 · 트램 T1 종점|long-distance coaches · tram T1 terminus'],
    ],
  },
  pisa: {
    air: [['Pisa Galileo Galilei (PSA)', '피사 공항 (PSA)']],
    rail: [['Pisa Centrale', '피사 중앙역']],
  },
  lucca: {
    air: [['Pisa Galileo Galilei (PSA)', '피사 공항 (PSA)', '피사|Pisa']],
    rail: [['Lucca', '루카역']],
  },
  siena: {
    air: [FLR()],
    rail: [['Siena', '시에나역']],
    bus: [['Piazza Gramsci', '피아차 그람시 버스 정류장']],
  },
  'san-gimignano': {
    air: [FLR(), ['Pisa Galileo Galilei (PSA)', '피사 공항 (PSA)', '피사|Pisa']],
    rail: [['Poggibonsi–San Gimignano', '포지본시-산지미냐노역', '포지본시 · 버스 연결|Poggibonsi · bus link']],
  },
  arezzo: {
    air: [['Firenze Peretola (FLR)', '피렌체 공항 (FLR)', '피렌체|Florence']],
    rail: [['Arezzo', '아레초역']],
  },
  montepulciano: {
    air: [FLR()],
    rail: [['Chiusi–Chianciano Terme', '키우시-키안차노 테르메역', '키우시 · 버스 연결|Chiusi · bus link']],
    bus: [['Autostazione di Montepulciano', '몬테풀차노 버스터미널']],
  },
  cortona: {
    air: [['Firenze Peretola (FLR)', '피렌체 공항 (FLR)', '피렌체|Florence'], ['Perugia San Francesco d’Assisi (PEG)', '페루자 공항 (PEG)', '페루자|Perugia']],
    rail: [['Camucia-Cortona', '카무차-코르토나역', '언덕 아래 · 버스 연결|below the hill · bus link']],
  },
  perugia: {
    air: [['Perugia San Francesco d’Assisi (PEG)', '페루자 공항 (PEG)']],
    rail: [['Perugia', '페루자역']],
    bus: [['Piazza Partigiani', '피아차 파르티자니 버스터미널']],
  },
  gubbio: {
    air: [['Perugia San Francesco d’Assisi (PEG)', '페루자 공항 (PEG)', '페루자|Perugia']],
    bus: [['Piazza Quaranta Martiri', '40 순교자 광장 버스 정류장']],
  },
  assisi: {
    air: [['Perugia San Francesco d’Assisi (PEG)', '페루자 공항 (PEG)', '페루자|Perugia']],
    rail: [['Assisi', '아시시역', '산타 마리아 델리 안젤리 · 언덕 아래|Santa Maria degli Angeli · below the hill town']],
  },
  spoleto: {
    air: [['Perugia San Francesco d’Assisi (PEG)', '페루자 공항 (PEG)', '페루자|Perugia'], ['Roma Fiumicino (FCO)', '로마 피우미치노 공항 (FCO)', '로마|Rome']],
    rail: [['Spoleto', '스폴레토역']],
  },
  orvieto: {
    air: [FCO()],
    rail: [['Orvieto', '오르비에토역']],
  },
  urbino: {
    air: [
      ['Ancona Falconara (AOI)', '안코나 공항 (AOI)', '안코나|Ancona'],
      ['Rimini Federico Fellini (RMI)', '리미니 공항 (RMI)', '리미니|Rimini'],
    ],
    rail: [['Pesaro', '페사로역', '페사로 · 우르비노엔 역 없음|Pesaro · no station in Urbino']],
  },
  naples: {
    air: [['Napoli Capodichino (NAP)', '나폴리 공항 (NAP)']],
    rail: [['Napoli Centrale', '나폴리 중앙역']],
    bus: [['Metropark Napoli Centrale', '나폴리 메트로파크 버스터미널', '중앙역 뒤|behind the main station']],
    port: [
      ['Molo Beverello', '몰로 베베렐로', '카프리·이스키아행 쾌속선|fast boats to Capri and Ischia'],
      ['Calata Porta di Massa', '칼라타 포르타 디 마사', '카페리|car ferries'],
    ],
  },
  pompeii: {
    air: [NAP()],
    rail: [
      ['Pompei Scavi–Villa dei Misteri', '폼페이 스카비역', '유적 입구 · 치르쿰베수비아나선|by the ruins · Circumvesuviana'],
      ['Pompei', '폼페이역', '국철|Trenitalia'],
    ],
  },
  sorrento: {
    air: [NAP()],
    rail: [['Sorrento', '소렌토역', '치르쿰베수비아나선|Circumvesuviana']],
    port: [['Marina Piccola', '마리나 피콜라 항구', '카프리·나폴리행 배|boats to Capri and Naples']],
  },
  positano: {
    air: [NAP()],
    rail: [['Sorrento', '소렌토역', '소렌토 · SITA 버스 연결|Sorrento · SITA bus link']],
    port: [['Molo di Positano (Spiaggia Grande)', '포지타노 선착장', '아말피·카프리행 배|boats to Amalfi and Capri']],
  },
  amalfi: {
    air: [NAP()],
    rail: [['Salerno', '살레르노역', '살레르노 · 버스·페리 연결|Salerno · bus and ferry link']],
    bus: [['Piazza Flavio Gioia', '피아차 플라비오 조이아 버스터미널']],
    port: [['Molo Pennello', '몰로 펜넬로 선착장', '포지타노·살레르노·카프리행 배|boats to Positano, Salerno and Capri']],
  },
  capri: {
    air: [NAP()],
    port: [['Marina Grande', '마리나 그란데 항구', '나폴리·소렌토행 배|boats to Naples and Sorrento']],
  },
  bari: {
    air: [['Bari Karol Wojtyła (BRI)', '바리 공항 (BRI)']],
    rail: [['Bari Centrale', '바리 중앙역']],
    port: [['Porto di Bari', '바리 항구', '그리스·크로아티아·알바니아행 페리|ferries to Greece, Croatia and Albania']],
  },
  ostuni: {
    air: [['Brindisi Salento (BDS)', '브린디시 공항 (BDS)', '브린디시|Brindisi'], ['Bari Karol Wojtyła (BRI)', '바리 공항 (BRI)', '바리|Bari']],
    rail: [['Ostuni', '오스투니역', '시내에서 약 3km · 버스 연결|about 3 km from town · bus link']],
  },
  ischia: {
    air: [['Napoli Capodichino (NAP)', '나폴리 공항 (NAP)', '나폴리|Naples']],
    port: [
      ['Ischia Porto', '이스키아 항구'],
      ['Casamicciola Terme', '카사미촐라 항구'],
    ],
  },
  alberobello: {
    air: [BRI()],
    rail: [['Alberobello', '알베로벨로역']],
  },
  'polignano-a-mare': {
    air: [BRI()],
    rail: [['Polignano a Mare', '폴리냐노 아 마레역']],
  },
  lecce: {
    air: [['Brindisi Salento (BDS)', '브린디시 공항 (BDS)', '브린디시|Brindisi']],
    rail: [['Lecce', '레체역']],
  },
  matera: {
    air: [BRI()],
    rail: [['Matera Centrale', '마테라 중앙역', '사철 FAL · 바리 연결|FAL private line · to Bari']],
  },
  tropea: {
    air: [['Lamezia Terme (SUF)', '라메치아 테르메 공항 (SUF)', '라메치아 테르메|Lamezia Terme']],
    rail: [['Tropea', '트로페아역']],
  },
  palermo: {
    air: [['Palermo Falcone Borsellino (PMO)', '팔레르모 공항 (PMO)']],
    rail: [['Palermo Centrale', '팔레르모 중앙역']],
    port: [['Porto di Palermo', '팔레르모 항구', '나폴리·제노바행 페리|ferries to Naples and Genoa']],
  },
  cefalu: {
    air: [['Palermo Falcone Borsellino (PMO)', '팔레르모 공항 (PMO)', '팔레르모|Palermo']],
    rail: [['Cefalù', '체팔루역']],
  },
  agrigento: {
    air: [['Palermo Falcone Borsellino (PMO)', '팔레르모 공항 (PMO)', '팔레르모|Palermo']],
    rail: [['Agrigento Centrale', '아그리젠토 중앙역']],
    bus: [['Piazzale Rosselli', '피아찰레 로셀리 버스터미널']],
  },
  ragusa: {
    air: [['Catania Fontanarossa (CTA)', '카타니아 공항 (CTA)', '카타니아|Catania'], ['Comiso (CIY)', '코미소 공항 (CIY)', '운항편 적음|few flights']],
    rail: [['Ragusa', '라구사역']],
  },
  trapani: {
    air: [['Trapani Birgi (TPS)', '트라파니 공항 (TPS)'], ['Palermo Falcone Borsellino (PMO)', '팔레르모 공항 (PMO)', '팔레르모|Palermo']],
    rail: [['Trapani', '트라파니역']],
    port: [['Porto di Trapani', '트라파니 항구', '에가디 제도행 쾌속선|fast boats to the Egadi Islands']],
  },
  siracusa: {
    air: [CTA()],
    rail: [['Siracusa', '시라쿠사역']],
  },
  catania: {
    air: [['Catania Fontanarossa (CTA)', '카타니아 공항 (CTA)']],
    rail: [['Catania Centrale', '카타니아 중앙역']],
    bus: [['Terminal Bus Catania', '카타니아 버스터미널', '중앙역 근처|near the main station']],
    port: [['Porto di Catania', '카타니아 항구']],
  },
  lipari: {
    air: [['Catania Fontanarossa (CTA)', '카타니아 공항 (CTA)', '밀라초 항구행 버스 약 2시간|bus to Milazzo port, about 2 hrs'], ['Palermo Falcone Borsellino (PMO)', '팔레르모 공항 (PMO)', '팔레르모|Palermo']],
    port: [['Porto di Lipari', '리파리 항구', '밀라초·메시나행 쾌속선|hydrofoils to Milazzo, Messina']],
  },
  tivoli: {
    air: [FCO()],
    rail: [['Tivoli', '티볼리역', '로마 티부르티나 지역 열차 · 빌라 데스테까지 걸어서 약 15분|regional trains to Roma Tiburtina; about 15 min walk to Villa d’Este']],
    bus: [['Tivoli (Largo Nazioni Unite)', '티볼리 버스 정류장', '로마 폰테 맘몰로행 코트랄 버스|Cotral buses to Ponte Mammolo, Rome']],
  },
  'civita-di-bagnoregio': {
    air: [FCO()],
    rail: [['Orvieto', '오르비에토역', '버스로 약 50분|about 50 min by bus']],
    bus: [['Bagnoregio', '바뇨레조 버스 정류장', '오르비에토역행 코트랄 버스 · 다리까지 걸어서 약 20분|Cotral buses to Orvieto station; about 20 min walk to the bridge']],
  },
  bellagio: {
    air: [MXP(), ['Milano Linate (LIN)', '밀라노 리나테 공항 (LIN)', '밀라노|Milan']],
    port: [['Bellagio', '벨라조 선착장', '코모·바렌나·메나조행 배와 차량 페리|boats to Como, Varenna and Menaggio, and the car ferry']],
  },
  'riva-del-garda': {
    air: [VRN()],
    rail: [['Rovereto', '로베레토역', '버스로 약 40분|about 40 min by bus']],
    bus: [['Autostazione di Riva del Garda', '리바델가르다 버스터미널', '로베레토역·트렌토행 버스|buses to Rovereto station and Trento']],
    port: [['Riva del Garda', '리바 선착장', '가르다 호수 배|Lake Garda boats']],
  },
  udine: {
    air: [['Trieste Friuli Venezia Giulia (TRS)', '트리에스테 공항 (TRS)', '론키 데이 레조날리|Ronchi dei Legionari'], VCE()],
    rail: [['Udine', '우디네역']],
    bus: [['Autostazione di Udine', '우디네 버스터미널']],
  },
  volterra: {
    air: [['Pisa Galileo Galilei (PSA)', '피사 공항 (PSA)', '피사|Pisa'], FLR()],
    bus: [['Volterra (Piazza Martiri della Libertà)', '볼테라 버스 정류장', '콜레 디 발 델사·폰테데라행 버스|buses to Colle di Val d’Elsa and Pontedera']],
  },
  montalcino: {
    air: [FLR()],
    bus: [['Montalcino (Piazza Cavour)', '몬탈치노 버스 정류장', '시에나·부온콘벤토행 버스|buses to Siena and Buonconvento']],
  },
  pienza: {
    air: [FLR()],
    bus: [['Pienza', '피엔차 버스 정류장', '몬테풀차노·시에나행 버스|buses to Montepulciano and Siena']],
  },
  caserta: {
    air: [NAP()],
    rail: [['Caserta', '카세르타역', '왕궁 정면 바로 앞|right in front of the palace']],
  },
  paestum: {
    air: [NAP(), ['Salerno Costa d’Amalfi (QSR)', '살레르노 공항 (QSR)', '살레르노 남쪽|south of Salerno']],
    rail: [['Paestum', '파에스툼역', '유적까지 걸어서 약 10분|about 10 min walk to the site']],
  },
  otranto: {
    air: [['Brindisi Papola Casale (BDS)', '브린디시 공항 (BDS)', '브린디시|Brindisi']],
    rail: [['Otranto', '오트란토역', '레체행 기차, 말리에에서 갈아탐|trains to Lecce, changing at Maglie']],
    bus: [['Otranto', '오트란토 버스 정류장', '여름철 해안 버스|summer coastal buses']],
  },
  erice: {
    air: [['Trapani Birgi (TPS)', '트라파니 공항 (TPS)', '트라파니 남쪽|south of Trapani']],
    bus: [['Erice (Porta Trapani)', '에리체 버스 정류장', '트라파니행 버스, 케이블카 정류장 근처|buses to Trapani, near the cable car']],
  },
  noto: {
    air: [CTA()],
    rail: [['Noto', '노토역', '시라쿠사행 지역 열차 · 시내까지 걸어서 약 15분|regional trains to Siracusa; about 15 min walk to the centre']],
    bus: [['Noto (Largo Pantheon)', '노토 버스 정류장', '시라쿠사·카타니아행 버스|buses to Siracusa and Catania']],
  },
  modica: {
    air: [CTA(), ['Comiso (CIY)', '코미소 공항 (CIY)', '라구사 근처|near Ragusa']],
    rail: [['Modica', '모디카역']],
    bus: [['Modica (Piazzale Falcone e Borsellino)', '모디카 버스 정류장', '시라쿠사·라구사·카타니아행 버스|buses to Siracusa, Ragusa and Catania']],
  },
  viterbo: {
    air: [FCO()],
    rail: [['Viterbo Porta Romana', '비테르보 포르타 로마나역', '로마행 지역 열차|regional trains to Rome']],
    bus: [['Viterbo (Riello)', '비테르보 버스터미널', '코트랄 버스|Cotral buses']],
  },
  alba: {
    air: [['Torino Caselle (TRN)', '토리노 공항 (TRN)', '토리노|Turin']],
    rail: [['Alba', '알바역', '브라를 거쳐 토리노로|to Turin via Bra']],
    bus: [['Alba (Piazza Medford)', '알바 버스 정류장', '토리노·쿠네오행 버스|buses to Turin and Cuneo']],
  },
  'bassano-del-grappa': {
    air: [VCE(), ['Treviso Canova (TSF)', '트레비소 공항 (TSF)', '트레비소|Treviso']],
    rail: [['Bassano del Grappa', '바사노델그라파역', '베네치아·파도바행 지역 열차|regional trains to Venice and Padua']],
    bus: [['Bassano del Grappa (autostazione)', '바사노 버스터미널']],
  },
  aquileia: {
    air: [['Trieste Friuli Venezia Giulia (TRS)', '트리에스테 공항 (TRS)', '론키 데이 레조날리|Ronchi dei Legionari']],
    rail: [['Cervignano-Aquileia-Grado', '체르비냐노역', '버스로 약 15분|about 15 min by bus']],
    bus: [['Aquileia', '아퀼레이아 버스 정류장', '우디네·그라도행 버스|buses to Udine and Grado']],
  },
  rimini: {
    air: [['Rimini Federico Fellini (RMI)', '리미니 공항 (RMI)', '시내 남쪽|south of the city']],
    rail: [['Rimini', '리미니역', '구시가와 해변 사이|between the old town and the beach']],
  },
  'ascoli-piceno': {
    air: [['Abruzzo (PSR)', '아브루초 공항 (PSR)', '페스카라|Pescara'], ['Ancona Falconara (AOI)', '안코나 공항 (AOI)', '안코나|Ancona']],
    rail: [['Ascoli Piceno', '아스콜리피체노역', '산베네데토행 지선|branch line to San Benedetto']],
    bus: [['Ascoli Piceno (Viale de Gasperi)', '아스콜리 버스 정류장', '로마행 장거리 버스|long-distance buses to Rome']],
  },
  loreto: {
    air: [['Ancona Falconara (AOI)', '안코나 공항 (AOI)', '안코나|Ancona']],
    rail: [['Loreto', '로레토역', '언덕 아래 · 버스나 걸어서 약 25분|below the hill; bus or about 25 min on foot']],
  },
  'l-aquila': {
    air: [['Abruzzo (PSR)', '아브루초 공항 (PSR)', '페스카라|Pescara'], FCO()],
    rail: [['L’Aquila', '라퀼라역', '술모나행 지역 열차|regional trains to Sulmona']],
    bus: [['L’Aquila (Terminal Collemaggio)', '라퀼라 버스터미널', '로마행 버스|buses to Rome']],
  },
  sulmona: {
    air: [['Abruzzo (PSR)', '아브루초 공항 (PSR)', '페스카라|Pescara']],
    rail: [['Sulmona', '술모나역', '라퀼라·페스카라·로마행|trains to L’Aquila, Pescara and Rome']],
    bus: [['Sulmona (Piazza Capograssi)', '술모나 버스 정류장']],
  },
  termoli: {
    air: [['Abruzzo (PSR)', '아브루초 공항 (PSR)', '페스카라|Pescara']],
    rail: [['Termoli', '테르몰리역', '아드리아해 본선 · 바리·볼로냐행|Adriatic main line to Bari and Bologna']],
    bus: [['Termoli (Terminal bus)', '테르몰리 버스터미널']],
    port: [['Porto di Termoli', '테르몰리 항구', '트레미티 제도행 배|boats to the Tremiti Islands']],
  },
  maratea: {
    air: [NAP()],
    rail: [['Maratea', '마라테아역', '나폴리·살레르노행 열차 · 마을까지 버스|trains to Naples and Salerno; bus to the village']],
    port: [['Porto di Maratea', '마라테아 항구', '해안 보트 투어|coastal boat trips']],
  },
  'reggio-calabria': {
    air: [['Reggio Calabria (REG)', '레조칼라브리아 공항 (REG)', '시내 남쪽|south of the city'], ['Lamezia Terme (SUF)', '라메치아 테르메 공항 (SUF)', '칼라브리아|Calabria']],
    rail: [['Reggio di Calabria Centrale', '레조칼라브리아 중앙역', '나폴리·로마행 열차|trains to Naples and Rome']],
    port: [['Porto di Reggio Calabria', '레조 항구', '메시나행 쾌속선|fast boats to Messina']],
  },
  scilla: {
    air: [['Reggio Calabria (REG)', '레조칼라브리아 공항 (REG)', '시내 남쪽|south of the city']],
    rail: [['Scilla', '실라역', '레조칼라브리아행 지역 열차|regional trains to Reggio Calabria']],
  },
  bosa: {
    air: [['Alghero Fertilia (AHO)', '알게로 공항 (AHO)', '알게로|Alghero']],
    bus: [['Bosa (Piazza Zanetti)', '보사 버스 정류장', '알게로·사사리행 버스|buses to Alghero and Sassari']],
  },
  taormina: {
    air: [CTA()],
    rail: [['Taormina–Giardini', '타오르미나-자르디니역', '해안 · 언덕 위 시내까지 버스|on the coast · bus up to town']],
    bus: [['Terminal Bus Taormina', '타오르미나 버스터미널']],
  },
  cagliari: {
    air: [['Cagliari Elmas (CAG)', '칼리아리 공항 (CAG)']],
    rail: [['Cagliari', '칼리아리역']],
    bus: [['Stazione ARST Piazza Matteotti', '피아차 마테오티 ARST 버스터미널']],
    port: [['Porto di Cagliari', '칼리아리 항구', '이탈리아 본토행 페리|ferries to mainland Italy']],
  },
  alghero: {
    air: [['Alghero Fertilia (AHO)', '알게로 공항 (AHO)']],
    rail: [['Alghero', '알게로역', '사사리행 지선|branch line to Sassari']],
  },
  olbia: {
    air: [['Olbia Costa Smeralda (OLB)', '올비아 공항 (OLB)']],
    rail: [['Olbia', '올비아역']],
    port: [['Porto di Olbia (Isola Bianca)', '올비아 항구 (이솔라 비앙카)', '이탈리아 본토행 페리|ferries to mainland Italy']],
  },
  'cala-gonone': {
    air: [['Olbia Costa Smeralda (OLB)', '올비아 공항 (OLB)', '올비아|Olbia']],
  },

  // —— va ——
  'vatican-city': {
    air: [FCO('로마|Rome'), ['Roma Ciampino (CIA)', '참피노 공항 (CIA)', '로마|Rome']],
    rail: [
      ['Roma San Pietro', '로마 산피에트로역', '로마 · 바티칸 바로 옆|Rome · next to the Vatican'],
      ['Roma Termini', '로마 테르미니역', '로마|Rome'],
    ],
  },

  // —— sm ——
  'san-marino-city': {
    air: [
      ['Rimini Federico Fellini (RMI)', '리미니 공항 (RMI)', '이탈리아 리미니|Rimini, Italy'],
      BLQ('이탈리아 볼로냐|Bologna, Italy'),
    ],
    rail: [['Rimini', '리미니역', '이탈리아 · 산마리노행 버스|Italy · bus to San Marino']],
    bus: [['Piazzale Calcigni', '피아찰레 칼치니 버스 정류장']],
  },
  serravalle: {
    air: [
      ['Rimini Federico Fellini (RMI)', '리미니 공항 (RMI)', '이탈리아 리미니|Rimini, Italy'],
      BLQ('이탈리아 볼로냐|Bologna, Italy'),
    ],
    rail: [['Rimini', '리미니역', '이탈리아 · 산마리노행 버스|Italy · bus to San Marino']],
  },
  'borgo-maggiore': {
    air: [
      ['Rimini Federico Fellini (RMI)', '리미니 공항 (RMI)', '이탈리아 리미니|Rimini, Italy'],
      BLQ('이탈리아 볼로냐|Bologna, Italy'),
    ],
    rail: [['Rimini', '리미니역', '이탈리아 · 산마리노행 버스|Italy · bus to San Marino']],
  },
}
