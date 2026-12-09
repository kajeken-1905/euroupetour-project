import type { RawCityHubs } from './hubs'

type Raw = [string, string, string]
const MLA = (note = '루카|Luqa'): Raw => ['Malta International (MLA)', '몰타 국제공항 (MLA)', note]
const ATH = (note = '아테네|Athens'): Raw => ['Athens Eleftherios Venizelos (ATH)', '아테네 국제공항 (ATH)', note]
const LCA = (note = '라르나카|Larnaca'): Raw => ['Larnaca (LCA)', '라르나카 공항 (LCA)', note]
const TLL = (note = '탈린|Tallinn'): Raw => ['Tallinn Lennart Meri (TLL)', '탈린 공항 (TLL)', note]
const RIX = (note = '리가|Riga'): Raw => ['Riga (RIX)', '리가 공항 (RIX)', note]
const ZAG = (note = '자그레브|Zagreb'): Raw => ['Zagreb Franjo Tuđman (ZAG)', '자그레브 공항 (ZAG)', note]
const SPU = (note = '스플리트|Split'): Raw => ['Split (SPU)', '스플리트 공항 (SPU)', note]
const DBV = (note = '크로아티아 두브로브니크|Dubrovnik, Croatia'): Raw => ['Dubrovnik Ruđer Bošković (DBV)', '두브로브니크 공항 (DBV)', note]
const LJU = (note = '류블랴나|Ljubljana'): Raw => ['Ljubljana Jože Pučnik (LJU)', '류블랴나 공항 (LJU)', note]
const SJJ = (note = '사라예보|Sarajevo'): Raw => ['Sarajevo (SJJ)', '사라예보 공항 (SJJ)', note]
const TIV = (note = '티바트|Tivat'): Raw => ['Tivat (TIV)', '티바트 공항 (TIV)', note]
const TGD = (note = '포드고리차|Podgorica'): Raw => ['Podgorica (TGD)', '포드고리차 공항 (TGD)', note]
const BEG = (note = '베오그라드|Belgrade'): Raw => ['Beograd Nikola Tesla (BEG)', '베오그라드 공항 (BEG)', note]
const SKP = (note = '스코페|Skopje'): Raw => ['Skopje International (SKP)', '스코페 공항 (SKP)', note]
const TIA = (note = '티라나|Tirana'): Raw => ['Tirana Nënë Tereza (TIA)', '티라나 공항 (TIA)', note]
const PRN = (note = '프리슈티나|Pristina'): Raw => ['Prishtina Adem Jashari (PRN)', '프리슈티나 공항 (PRN)', note]
const SOF = (note = '소피아|Sofia'): Raw => ['Sofia (SOF)', '소피아 공항 (SOF)', note]
const TBS = (note = '트빌리시|Tbilisi'): Raw => ['Tbilisi Shota Rustaveli (TBS)', '트빌리시 공항 (TBS)', note]
const EVN = (note = '예레반|Yerevan'): Raw => ['Yerevan Zvartnots (EVN)', '예레반 즈바르트노츠 공항 (EVN)', note]
const GYD = (note = '바쿠|Baku'): Raw => ['Baku Heydar Aliyev (GYD)', '바쿠 헤이다르 알리예프 공항 (GYD)', note]
const RMO = (note = '키시너우|Chișinău'): Raw => ['Chișinău Eugen Doga (RMO)', '키시너우 공항 (RMO)', note]
const SUSPENDED = '2022년부터 민항기 운항 중단|civil flights suspended since 2022'

export const hubsEast: Record<string, RawCityHubs> = {
  // —— mt ——
  valletta: {
    air: [MLA()],
    bus: [['Valletta Bus Terminus', '발레타 버스터미널', '몰타엔 철도 없음|no railways in Malta']],
    port: [['Valletta Ferry Landing (Lascaris)', '발레타 페리 선착장', '스리 시티즈·고조행 배|boats to the Three Cities and Gozo']],
  },
  mdina: {
    air: [MLA()],
    bus: [['Valletta Bus Terminus', '발레타 버스터미널', '발레타 · 므디나행 버스 출발|Valletta · buses to Mdina leave from here']],
  },
  gozo: {
    air: [MLA('몰타 본섬 · 페리 연결|main island · ferry link')],
    bus: [['Victoria Bus Terminus', '빅토리아 버스터미널']],
    port: [['Mġarr Harbour', '므자르 항구', '몰타 본섬 치르케와행 페리|ferry to Ċirkewwa on the main island']],
  },

  sliema: {
    air: [MLA()],
    port: [['Sliema Ferries', '슬리마 페리 선착장', '발레타행 페리·유람선|ferry to Valletta, harbour cruises']],
  },
  mellieha: {
    air: [MLA()],
    port: [['Ċirkewwa Ferry Terminal', '치르케와 페리 터미널', '고조·코미노행 배|ferries to Gozo and Comino']],
  },
  // —— gr ——
  thessaloniki: {
    air: [['Thessaloniki Makedonia (SKG)', '테살로니키 마케도니아 공항 (SKG)']],
    rail: [['Thessaloniki', '테살로니키역']],
    bus: [['KTEL Makedonia', 'KTEL 마케도니아 버스터미널']],
  },
  meteora: {
    air: [['Thessaloniki Makedonia (SKG)', '테살로니키 마케도니아 공항 (SKG)', '테살로니키|Thessaloniki'], ATH()],
    rail: [['Kalambaka', '칼람바카역']],
    bus: [['KTEL Kalambaka', '칼람바카 KTEL 버스터미널']],
  },
  corfu: {
    air: [['Corfu Ioannis Kapodistrias (CFU)', '코르푸 공항 (CFU)']],
    bus: [['KTEL Kerkyra (Green Buses)', '코르푸 KTEL 버스터미널']],
    port: [['Port of Corfu', '코르푸 항구', '이구메니차·이탈리아·알바니아행|ferries to Igoumenitsa, Italy and Albania']],
  },
  athens: {
    air: [['Athens Eleftherios Venizelos (ATH)', '아테네 국제공항 (ATH)']],
    rail: [['Athens Railway Station (Larissa)', '아테네역 (라리사역)']],
    bus: [
      ['KTEL Kifissos', '키피소스 버스터미널'],
      ['KTEL Liosion', '리오시온 버스터미널'],
    ],
    port: [
      ['Port of Piraeus', '피레우스 항구', '에게해 섬행 페리|ferries to the Aegean islands'],
      ['Port of Rafina', '라피나 항구', '키클라데스행 · 공항에서 가까움|Cyclades ferries · close to the airport'],
    ],
  },
  aegina: {
    air: [ATH()],
    port: [['Port of Aegina', '에기나 항구', '피레우스행 배|boats to Piraeus']],
  },
  hydra: {
    air: [ATH()],
    port: [['Port of Hydra', '이드라 항구', '피레우스행 고속선|fast boats to Piraeus']],
  },
  sounion: {
    air: [ATH()],
  },
  delphi: {
    air: [ATH()],
  },
  zakynthos: {
    air: [['Zakynthos Dionysios Solomos (ZTH)', '자킨토스 공항 (ZTH)']],
    bus: [['KTEL Zakynthos', '자킨토스 KTEL 버스터미널']],
    port: [['Port of Zakynthos', '자킨토스 항구', '본토 킬리니행 페리|ferry to Kyllini on the mainland']],
  },
  nafplio: {
    air: [ATH()],
    bus: [['KTEL Argolida (Nafplio)', '나플리오 KTEL 버스터미널']],
  },
  olympia: {
    air: [
      ['Kalamata (KLX)', '칼라마타 공항 (KLX)', '칼라마타|Kalamata'],
      ATH(),
    ],
    rail: [['Olympia', '올림피아역', '카타콜로–피르고스 지선|Katakolo–Pyrgos branch line']],
  },
  mykonos: {
    air: [['Mykonos (JMK)', '미코노스 공항 (JMK)']],
    bus: [['Fabrika Bus Station', '파브리카 버스터미널']],
    port: [['Mykonos New Port (Tourlos)', '미코노스 신항 (투를로스)']],
  },
  naxos: {
    air: [['Naxos (JNX)', '낙소스 공항 (JNX)']],
    port: [['Port of Naxos', '낙소스 항구']],
  },
  santorini: {
    air: [['Santorini Thira (JTR)', '산토리니 공항 (JTR)']],
    bus: [['Fira Bus Station', '피라 버스터미널']],
    port: [['Athinios Port', '아티니오스 항구']],
  },
  heraklion: {
    air: [['Heraklion Nikos Kazantzakis (HER)', '이라클리온 공항 (HER)']],
    bus: [['KTEL Heraklion (Bus Station A)', '이라클리온 KTEL 버스터미널 A']],
    port: [['Port of Heraklion', '이라클리온 항구', '피레우스·산토리니행 페리|ferries to Piraeus and Santorini']],
  },
  chania: {
    air: [['Chania Ioannis Daskalogiannis (CHQ)', '하니아 공항 (CHQ)']],
    bus: [['KTEL Chania', '하니아 KTEL 버스터미널']],
    port: [['Port of Souda', '수다 항구', '수다 · 피레우스행 페리|Souda · ferry to Piraeus']],
  },
  rhodes: {
    air: [['Rhodes Diagoras (RHO)', '로도스 공항 (RHO)']],
    port: [['Port of Rhodes', '로도스 항구', '피레우스·도데카네스 제도·튀르키예행|ferries to Piraeus, the Dodecanese and Türkiye']],
  },

  halkidiki: {
    air: [['Thessaloniki Makedonia (SKG)', '테살로니키 마케도니아 공항 (SKG)', '테살로니키|Thessaloniki']],
    bus: [['Nikiti bus stop', '니키티 버스 정류장', '테살로니키행|to Thessaloniki']],
    port: [['Ouranoupoli port', '우라노폴리 항구', '아토스산 유람선|Mount Athos cruises']],
  },
  kastoria: {
    air: [['Thessaloniki Makedonia (SKG)', '테살로니키 마케도니아 공항 (SKG)', '테살로니키|Thessaloniki']],
    bus: [['KTEL Kastoria', '카스토리아 KTEL 버스터미널', '테살로니키·아테네행|to Thessaloniki, Athens']],
  },
  parga: {
    air: [['Aktion National (PVK)', '프레베자(악티오) 공항 (PVK)', '프레베자|Preveza']],
    bus: [['KTEL Parga', '파르가 버스 정류장', '이오안니나·프레베자행|to Ioannina, Preveza']],
  },
  volos: {
    air: [['Thessaloniki Makedonia (SKG)', '테살로니키 마케도니아 공항 (SKG)', '테살로니키|Thessaloniki'], ATH()],
    bus: [['KTEL Volos', '볼로스 KTEL 버스터미널', '아테네·테살로니키행|to Athens, Thessaloniki']],
    port: [['Port of Volos', '볼로스 항구', '스키아토스·스코펠로스행|ferries to Skiathos, Skopelos']],
  },
  skiathos: {
    air: [['Skiathos (JSI)', '스키아토스 공항 (JSI)']],
    port: [['Port of Skiathos', '스키아토스 항구', '볼로스·스코펠로스행|ferries to Volos, Skopelos']],
  },
  skopelos: {
    air: [['Skiathos (JSI)', '스키아토스 공항 (JSI)', '배로 스키아토스 경유|via Skiathos by boat']],
    port: [['Port of Skopelos', '스코펠로스 항구', '스키아토스·볼로스행|ferries to Skiathos, Volos']],
  },
  lefkada: {
    air: [['Aktion National (PVK)', '프레베자(악티오) 공항 (PVK)', '프레베자|Preveza']],
    bus: [['KTEL Lefkada', '레프카다 KTEL 버스터미널', '아테네행|to Athens']],
    port: [['Nydri port', '니드리 항구', '메가니시행·보트 투어|Meganisi, boat trips']],
  },
  patras: {
    air: [ATH()],
    bus: [['KTEL Achaia', '파트라스 KTEL 버스터미널', '아테네행|to Athens']],
    port: [['Port of Patras', '파트라스 항구', '이탈리아(바리·안코나·베네치아)·이오니아 섬행|ferries to Italy and the Ionian islands']],
  },
  spetses: {
    air: [ATH()],
    port: [['Dapia port', '다피아 항구', '피레우스·이드라행 쾌속선|fast boats to Piraeus, Hydra']],
  },
  pylos: {
    air: [['Kalamata (KLX)', '칼라마타 공항 (KLX)', '칼라마타|Kalamata'], ATH()],
    bus: [['Pylos bus station', '필로스 버스 정류장', '칼라마타·아테네행|to Kalamata, Athens']],
  },
  lesbos: {
    air: [['Mytilene (MJT)', '미틸리니 공항 (MJT)']],
    bus: [['KTEL Lesvos', '미틸리니 KTEL 버스터미널', '몰리보스·시그리행|to Molyvos, Sigri']],
    port: [['Port of Mytilene', '미틸리니 항구', '피레우스·키오스·튀르키예 아이발리크행|ferries to Piraeus, Chios, Ayvalık']],
  },
  chios: {
    air: [['Chios (JKH)', '키오스 공항 (JKH)']],
    bus: [['KTEL Chios', '키오스 KTEL 버스터미널', '피르기·메스타행|to Pyrgi, Mesta']],
    port: [['Port of Chios', '키오스 항구', '피레우스·레스보스·튀르키예 체슈메행|ferries to Piraeus, Lesbos, Çeşme']],
  },
  syros: {
    air: [['Syros (JSY)', '시로스 공항 (JSY)']],
    bus: [['Ermoupoli bus station', '에르무폴리 버스 정류장', '섬 해변행|to the island beaches']],
    port: [['Port of Syros', '시로스 항구', '피레우스·미코노스·티노스행|ferries to Piraeus, Mykonos, Tinos']],
  },
  tinos: {
    air: [ATH()],
    port: [['Port of Tinos', '티노스 항구', '라피나·피레우스·미코노스행|ferries to Rafina, Piraeus, Mykonos']],
  },
  folegandros: {
    air: [['Santorini (JTR)', '산토리니 공항 (JTR)', '배로 산토리니 경유|via Santorini by boat']],
    port: [['Karavostasis port', '카라보스타시스 항구', '산토리니·밀로스·피레우스행|ferries to Santorini, Milos, Piraeus']],
  },
  amorgos: {
    air: [['Naxos (JNX)', '낙소스 공항 (JNX)', '배로 낙소스 경유|via Naxos by boat']],
    port: [['Katapola port', '카타폴라 항구', '낙소스·피레우스행|ferries to Naxos, Piraeus'], ['Aegiali port', '에길리 항구', '북쪽 항구|northern port']],
  },
  // —— cy ——
  kalamata: {
    air: [['Kalamata (KLX)', '칼라마타 공항 (KLX)', '여름철 국제선 위주|mostly summer international flights']],
    bus: [['KTEL Messinias', '칼라마타 KTEL 버스터미널']],
  },
  monemvasia: {
    bus: [['Monemvasia (Gefyra)', '모넴바시아(예피라) 버스 정류장', '스파르타에서 환승|change at Sparta']],
  },
  kavala: {
    air: [['Kavala Alexander the Great (KVA)', '카발라 공항 (KVA)', '여름철 국제선 위주|mostly summer international flights']],
    bus: [['KTEL Kavalas', '카발라 KTEL 버스터미널']],
    port: [['Port of Kavala', '카발라 항구', '타소스(프리노스)행 페리|ferries to Thasos (Prinos)']],
  },
  ioannina: {
    air: [['Ioannina King Pyrrhus (IOA)', '이오아니나 공항 (IOA)']],
    bus: [['KTEL Ioanninon', '이오아니나 KTEL 버스터미널']],
  },
  kefalonia: {
    air: [['Kefalonia (EFL)', '케팔로니아 공항 (EFL)']],
    bus: [['KTEL Kefalonias', '아르고스톨리 KTEL 버스터미널']],
    port: [
      ['Sami Port', '사미 항구', '이타카·파트라행 페리|ferries to Ithaca and Patras'],
      ['Poros Port', '포로스 항구', '킬리니행 페리|ferries to Kyllini'],
    ],
  },
  paros: {
    air: [['Paros (PAS)', '파로스 공항 (PAS)']],
    bus: [['KTEL Paros (Parikia)', '파리키아 버스 정류장']],
    port: [['Parikia Port', '파리키아 항구']],
  },
  milos: {
    air: [['Milos (MLO)', '밀로스 공항 (MLO)']],
    bus: [['Adamas bus stop', '아다마스 버스 정류장']],
    port: [['Adamas Port', '아다마스 항구']],
  },
  rethymno: {
    air: [['Chania (CHQ)', '하니아 공항 (CHQ)', '버스로 약 1시간 30분|About 1 hr 30 by bus'], ['Heraklion (HER)', '이라클리온 공항 (HER)', '버스로 약 1시간 30분|About 1 hr 30 by bus']],
    bus: [['KTEL Rethymno', '레팀노 KTEL 버스터미널']],
  },
  'agios-nikolaos': {
    air: [['Heraklion (HER)', '이라클리온 공항 (HER)', '버스로 약 1시간 15분|About 1 hr 15 by bus']],
    bus: [['KTEL Agios Nikolaos', '아기오스 니콜라오스 KTEL 버스터미널']],
  },
  symi: {
    port: [['Symi (Gialos) Port', '시미 얄로스 항구', '로도스행 배|boats to Rhodes']],
  },
  kos: {
    air: [['Kos Hippocrates (KGS)', '코스 공항 (KGS)']],
    bus: [['KTEL Kos', '코스 KTEL 버스 정류장']],
    port: [['Port of Kos', '코스 항구', '로도스·파트모스·피레우스행 배, 보드룸행 배|boats to Rhodes, Patmos, Piraeus and Bodrum']],
  },
  patmos: {
    port: [['Skala Port', '스칼라 항구', '코스·로도스·피레우스행 배|boats to Kos, Rhodes and Piraeus']],
  },
  nicosia: {
    air: [LCA()],
    bus: [['Solomos Square Bus Station', '솔로모스 광장 버스터미널', '키프로스엔 철도 없음|no railways in Cyprus']],
  },
  limassol: {
    air: [LCA(), ['Paphos (PFO)', '파포스 공항 (PFO)', '파포스|Paphos']],
  },
  paphos: {
    air: [['Paphos (PFO)', '파포스 공항 (PFO)']],
    bus: [['Karavella Bus Station', '카라벨라 버스터미널']],
  },
  'ayia-napa': {
    air: [LCA()],
  },
  larnaca: {
    air: [['Larnaca (LCA)', '라르나카 공항 (LCA)']],
    bus: [['Finikoudes bus stop', '피니쿠데스 버스 정류장', '니코시아·리마솔·아야나파행 시외버스|intercity buses to Nicosia, Limassol and Ayia Napa']],
  },
  troodos: {
    air: [LCA(), ['Paphos (PFO)', '파포스 공항 (PFO)', '파포스|Paphos']],
    bus: [['Kakopetria bus stop', '카코페트리아 버스 정류장', '니코시아행 버스|buses to Nicosia']],
  },
  polis: {
    air: [['Paphos (PFO)', '파포스 공항 (PFO)', '파포스|Paphos']],
    bus: [['Polis bus station', '폴리스 버스터미널', '파포스행 버스|buses to Paphos']],
  },

  // —— ee ——
  tallinn: {
    air: [['Tallinn Lennart Meri (TLL)', '탈린 공항 (TLL)']],
    rail: [['Balti jaam', '발티역 (탈린 중앙역)']],
    bus: [['Tallinna bussijaam', '탈린 버스터미널']],
    port: [['Vanasadam (Old City Harbour)', '탈린 구시가지 항구', '헬싱키·스톡홀름행 페리|ferries to Helsinki and Stockholm']],
  },
  tartu: {
    air: [['Tartu (TAY)', '타르투 공항 (TAY)', '헬싱키행만 운항|Helsinki flights only'], TLL()],
    rail: [['Tartu', '타르투역']],
    bus: [['Tartu bussijaam', '타르투 버스터미널']],
  },
  parnu: {
    air: [TLL()],
    bus: [['Pärnu bussijaam', '패르누 버스터미널']],
  },
  rakvere: {
    rail: [['Rakvere', '라크베레역']],
    bus: [['Rakvere bussijaam', '라크베레 버스터미널']],
  },
  narva: {
    rail: [['Narva', '나르바역']],
    bus: [['Narva bussijaam', '나르바 버스터미널']],
  },
  viljandi: {
    rail: [['Viljandi', '빌랸디역']],
    bus: [['Viljandi bussijaam', '빌랸디 버스터미널']],
  },
  haapsalu: {
    bus: [['Haapsalu bussijaam', '합살루 버스터미널', '여객 철도 없음|no passenger railway']],
  },
  kuressaare: {
    air: [['Kuressaare (URE)', '쿠레사레 공항 (URE)'], TLL()],
    bus: [['Kuressaare bussijaam', '쿠레사레 버스터미널']],
  },

  // —— lv ——
  riga: {
    air: [['Riga (RIX)', '리가 공항 (RIX)']],
    rail: [['Rīgas Centrālā stacija', '리가 중앙역']],
    bus: [['Rīgas starptautiskā autoosta', '리가 국제 버스터미널']],
  },
  jurmala: {
    air: [RIX()],
    rail: [
      ['Majori', '마요리역'],
      ['Dubulti', '두불티역'],
    ],
  },
  sigulda: {
    air: [RIX()],
    rail: [['Sigulda', '시굴다역']],
    bus: [['Siguldas autoosta', '시굴다 버스터미널', '기차역 옆|next to the rail station']],
  },
  cesis: {
    air: [RIX()],
    rail: [['Cēsis', '체시스역']],
    bus: [['Cēsu autoosta', '체시스 버스터미널']],
  },
  kuldiga: {
    air: [RIX()],
    bus: [['Kuldīgas autoosta', '쿨디가 버스터미널', '여객 철도 없음|no passenger railway']],
  },
  liepaja: {
    air: [['Liepāja (LPX)', '리예파야 공항 (LPX)'], RIX()],
    bus: [['Liepājas autoosta', '리예파야 버스터미널']],
    port: [['Liepājas osta', '리예파야 항구', '독일행 페리|ferries to Germany']],
  },
  ventspils: {
    air: [RIX()],
    bus: [['Ventspils autoosta', '벤츠필스 버스터미널']],
    port: [['Ventspils osta', '벤츠필스 항구', '스웨덴행 페리|ferries to Sweden']],
  },
  daugavpils: {
    air: [RIX()],
    rail: [['Daugavpils', '다우가프필스역']],
    bus: [['Daugavpils autoosta', '다우가프필스 버스터미널']],
  },

  // —— lt ——
  vilnius: {
    air: [['Vilnius (VNO)', '빌뉴스 공항 (VNO)']],
    rail: [['Vilniaus geležinkelio stotis', '빌뉴스역']],
    bus: [['Vilniaus autobusų stotis', '빌뉴스 버스터미널']],
  },
  kaunas: {
    air: [['Kaunas (KUN)', '카우나스 공항 (KUN)']],
    rail: [['Kauno geležinkelio stotis', '카우나스역']],
    bus: [['Kauno autobusų stotis', '카우나스 버스터미널']],
  },
  klaipeda: {
    air: [['Palanga (PLQ)', '팔랑가 공항 (PLQ)', '팔랑가|Palanga']],
    rail: [['Klaipėdos geležinkelio stotis', '클라이페다역']],
    bus: [['Klaipėdos autobusų stotis', '클라이페다 버스터미널']],
    port: [['Senoji perkėla (Old Ferry Terminal)', '구 페리터미널', '쿠로니아 사주행 배|ferry to the Curonian Spit']],
  },
  siauliai: {
    air: [['Vilnius (VNO)', '빌뉴스 공항 (VNO)', '빌뉴스|Vilnius'], RIX()],
    rail: [['Šiaulių geležinkelio stotis', '시아울랴이역']],
    bus: [['Šiaulių autobusų stotis', '시아울랴이 버스터미널']],
  },
  palanga: {
    air: [['Palanga (PLQ)', '팔랑가 공항 (PLQ)', '팔랑가|Palanga']],
    bus: [['Palangos autobusų stotis', '팔랑가 버스터미널', '여객 철도 없음|no passenger railway']],
  },
  nida: {
    air: [['Palanga (PLQ)', '팔랑가 공항 (PLQ)', '팔랑가|Palanga']],
    bus: [['Nidos autobusų stotis', '니다 버스정류장', '클라이페다에서 페리 건너 버스|bus from Klaipėda via the ferry']],
  },
  druskininkai: {
    air: [['Vilnius (VNO)', '빌뉴스 공항 (VNO)', '빌뉴스|Vilnius']],
    bus: [['Druskininkų autobusų stotis', '드루스키닝카이 버스터미널', '여객 철도 없음|no passenger railway']],
  },

  // —— hr ——
  zagreb: {
    air: [['Zagreb Franjo Tuđman (ZAG)', '자그레브 공항 (ZAG)']],
    rail: [['Zagreb Glavni kolodvor', '자그레브 중앙역']],
    bus: [['Autobusni kolodvor Zagreb', '자그레브 버스터미널']],
  },
  dubrovnik: {
    air: [['Dubrovnik Ruđer Bošković (DBV)', '두브로브니크 공항 (DBV)']],
    bus: [['Autobusni kolodvor Dubrovnik', '두브로브니크 버스터미널', '그루즈 항구 옆 · 철도 없음|by Gruž port · no railway']],
    port: [['Luka Gruž', '그루즈 항구', '섬행 페리 · 이탈리아 바리행은 봄~가을|ferries to the islands · Bari, Italy from spring to autumn']],
  },
  split: {
    air: [['Split (SPU)', '스플리트 공항 (SPU)']],
    rail: [['Split', '스플리트역']],
    bus: [['Autobusni kolodvor Split', '스플리트 버스터미널']],
    port: [['Trajektna luka Split', '스플리트 페리항', '흐바르·브라치 등 섬·이탈리아행|ferries to Hvar, Brač and Italy']],
  },
  zadar: {
    air: [['Zadar (ZAD)', '자다르 공항 (ZAD)']],
    bus: [['Autobusni kolodvor Zadar', '자다르 버스터미널']],
    port: [['Luka Gaženica', '가제니차 항구', '섬행 카페리 · 이탈리아 안코나행은 여름철|car ferries to the islands · Ancona, Italy in summer']],
  },
  sibenik: {
    air: [SPU('버스로 약 1시간|About 1 hr by bus'), ['Zadar (ZAD)', '자다르 공항 (ZAD)', '자다르|Zadar']],
    rail: [['Šibenik', '시베니크역', '열차 적음|few trains']],
    bus: [['Autobusni kolodvor Šibenik', '시베니크 버스터미널']],
  },
  rovinj: {
    air: [['Pula (PUY)', '풀라 공항 (PUY)', '풀라|Pula']],
    bus: [['Autobusni kolodvor Rovinj', '로비니 버스터미널', '철도 없음|no railway']],
  },
  pula: {
    air: [['Pula (PUY)', '풀라 공항 (PUY)']],
    rail: [['Pula', '풀라역', '이스트라 지선 · 열차 적음|Istrian branch line · few trains']],
    bus: [['Autobusni kolodvor Pula', '풀라 버스터미널']],
  },
  porec: {
    air: [['Pula (PUY)', '풀라 공항 (PUY)', '풀라|Pula']],
    bus: [['Autobusni kolodvor Poreč', '포레치 버스터미널', '철도 없음|no railway']],
  },
  hvar: {
    air: [SPU('스플리트 · 페리 연결|Split · ferry link')],
    bus: [['Autobusni kolodvor Hvar', '흐바르 버스 정류장', '스타리그라드 페리항 연결 버스|buses to the Stari Grad ferry port']],
    port: [
      ['Luka Hvar', '흐바르 타운 항구', '스플리트행 쾌속선|catamarans to Split'],
      ['Trajektna luka Stari Grad', '스타리그라드 페리항', '스플리트행 카페리|car ferry to Split'],
    ],
  },
  korcula: {
    air: [DBV('배로 약 2시간|About 2 hrs by catamaran'), SPU('배로 약 2시간 30분|About 2 hrs 30 by catamaran')],
    bus: [['Autobusni kolodvor Korčula', '코르출라 버스 정류장', '오레비치행 페리 연결|via the Orebić ferry']],
    port: [
      ['Luka Korčula', '코르출라 항구', '스플리트·두브로브니크행 쾌속선|catamarans to Split and Dubrovnik'],
      ['Trajektna luka Dominče', '도민체 페리항', '오레비치행 카페리|car ferry to Orebić'],
    ],
  },
  samobor: {
    air: [ZAG('버스로 약 1시간|About 1 hr by bus')],
    bus: [['Autobusni kolodvor Samobor', '사모보르 버스터미널', '자그레브 츠르노메레츠행|buses to Zagreb Črnomerec']],
  },
  krapina: {
    air: [ZAG('기차로 약 1시간 30분|About 1 hr 30 by train')],
    rail: [['Krapina', '크라피나역', '열차 적음 · 자보크 환승|few trains · change at Zabok']],
  },
  karlovac: {
    air: [ZAG('기차로 약 1시간 30분|About 1 hr 30 by train')],
    rail: [['Karlovac', '카를로바츠역']],
    bus: [['Autobusni kolodvor Karlovac', '카를로바츠 버스터미널', '플리트비체행|buses to Plitvice']],
  },
  varazdin: {
    air: [ZAG('버스로 약 1시간 30분|About 1 hr 30 by bus')],
    rail: [['Varaždin', '바라주딘역']],
    bus: [['Autobusni kolodvor Varaždin', '바라주딘 버스터미널']],
  },
  rijeka: {
    air: [['Rijeka (RJK)', '리예카 공항 (RJK)', '크르크섬|on Krk'], ZAG('버스로 약 2시간 30분|About 2 hr 30 by bus')],
    rail: [['Rijeka', '리예카역', '열차 적음|few trains']],
    bus: [['Autobusni kolodvor Rijeka', '리예카 버스터미널']],
    port: [['Luka Rijeka', '리예카 항구', '라브·크레스 쾌속선|catamarans to Rab and Cres']],
  },
  opatija: {
    air: [['Rijeka (RJK)', '리예카 공항 (RJK)', '크르크섬|on Krk'], ZAG('버스로 약 2시간 30분|About 2 hr 30 by bus')],
    bus: [['Opatija, Autobusni kolodvor', '오파티야 버스 정류장', '리예카행 32번|line 32 to Rijeka']],
  },
  krk: {
    air: [['Rijeka (RJK)', '리예카 공항 (RJK)', '섬 북쪽|north of the island']],
    bus: [['Autobusni kolodvor Krk', '크르크 버스터미널', '리예카·자그레브행|buses to Rijeka and Zagreb']],
  },
  rab: {
    air: [['Rijeka (RJK)', '리예카 공항 (RJK)', '크르크섬|on Krk']],
    bus: [['Autobusni kolodvor Rab', '라브 버스터미널']],
    port: [['Luka Rab', '라브 항구', '리예카행 쾌속선|catamaran to Rijeka']],
  },
  omis: {
    air: [SPU('버스로 약 1시간|About 1 hr by bus')],
    bus: [['Autobusni kolodvor Omiš', '오미시 버스 정류장', '스플리트·마카르스카행|buses to Split and Makarska']],
  },
  makarska: {
    air: [SPU('버스로 약 1시간 30분|About 1 hr 30 by bus')],
    bus: [['Autobusni kolodvor Makarska', '마카르스카 버스터미널']],
    port: [['Luka Makarska', '마카르스카 항구', '브라치 수마르틴행 카페리|car ferry to Sumartin, Brač']],
  },
  bol: {
    air: [['Brač (BWK)', '브라치 공항 (BWK)', '여름 운항편 위주|mostly summer flights'], SPU('쾌속선으로 약 1시간|About 1 hr by catamaran')],
    port: [['Luka Bol', '볼 항구', '스플리트행 쾌속선|catamaran to Split']],
  },
  vis: {
    air: [SPU('배로 약 1시간 10분~2시간 20분|About 1 hr 10–2 hr 20 by boat')],
    port: [['Luka Vis', '비스 항구', '스플리트행 카페리·쾌속선|car ferry and catamaran to Split']],
  },
  osijek: {
    air: [['Osijek (OSI)', '오시예크 공항 (OSI)', '운항편 적음|few flights'], ZAG('버스로 약 4시간|About 4 hrs by bus')],
    rail: [['Osijek', '오시예크역']],
    bus: [['Autobusni kolodvor Osijek', '오시예크 버스터미널']],
  },
  vukovar: {
    air: [['Osijek (OSI)', '오시예크 공항 (OSI)', '오시예크|Osijek'], ZAG('버스로 약 4시간 30분|About 4 hr 30 by bus')],
    rail: [['Vukovar', '부코바르역', '열차 적음|few trains']],
    bus: [['Autobusni kolodvor Vukovar', '부코바르 버스터미널']],
  },
  cavtat: {
    air: [DBV('차로 약 10분|About 10 min by car')],
    bus: [['Cavtat, autobusni kolodvor', '차브타트 버스 정류장', '두브로브니크행 10번|line 10 to Dubrovnik']],
    port: [['Luka Cavtat', '차브타트 항구', '두브로브니크 구시가행 여름 배|summer boats to Dubrovnik old town']],
  },
  mljet: {
    air: [DBV('배로 약 1시간 30분|About 1 hr 30 by catamaran')],
    port: [['Luka Pomena', '포메나 항구', '두브로브니크·코르출라행 쾌속선 · 계절 운항|catamarans to Dubrovnik and Korčula · seasonal']],
  },
  plitvice: {
    air: [ZAG(), ['Zadar (ZAD)', '자다르 공항 (ZAD)', '자다르|Zadar']],
  },
  trogir: {
    air: [SPU('트로기르에서 가까움|close to Trogir')],
    bus: [['Autobusni kolodvor Trogir', '트로기르 버스터미널']],
  },
  motovun: {
    air: [['Pula (PUY)', '풀라 공항 (PUY)', '풀라|Pula']],
    bus: [['Motovun', '모토분 버스 정류장', '파진·포레치행 버스 적음|few buses to Pazin and Poreč']],
  },
  groznjan: {
    air: [['Pula (PUY)', '풀라 공항 (PUY)', '풀라|Pula']],
    bus: [['Grožnjan', '그로즈냔', '정기 버스 거의 없음|almost no scheduled buses']],
  },
  labin: {
    air: [['Pula (PUY)', '풀라 공항 (PUY)', '풀라|Pula'], ['Rijeka (RJK)', '리예카 공항 (RJK)', '크르크섬|Krk island']],
    bus: [['Autobusni kolodvor Labin', '라빈 버스터미널']],
  },
  'mali-losinj': {
    air: [['Rijeka (RJK)', '리예카 공항 (RJK)', '크르크섬|Krk island'], ZAG()],
    bus: [['Mali Lošinj', '말리로시니 버스 정류장', '리예카·자그레브행 버스|buses to Rijeka and Zagreb']],
    port: [['Luka Mali Lošinj', '말리로시니 항구', '리예카행 쾌속선|catamaran to Rijeka']],
  },
  nin: {
    air: [['Zadar (ZAD)', '자다르 공항 (ZAD)', '자다르|Zadar']],
    bus: [['Nin', '닌 버스 정류장', '자다르행 버스|buses to Zadar']],
  },
  pag: {
    air: [['Zadar (ZAD)', '자다르 공항 (ZAD)', '자다르|Zadar']],
    bus: [['Pag', '파그 버스 정류장', '자다르·리예카·자그레브행 버스|buses to Zadar, Rijeka and Zagreb']],
  },
  'starigrad-paklenica': {
    air: [['Zadar (ZAD)', '자다르 공항 (ZAD)', '자다르|Zadar']],
    bus: [['Starigrad', '스타리그라드 버스 정류장', '자다르·리예카행 버스|buses to Zadar and Rijeka']],
  },
  skradin: {
    air: [SPU(), ['Zadar (ZAD)', '자다르 공항 (ZAD)', '자다르|Zadar']],
    bus: [['Skradin', '스크라딘 버스 정류장', '시베니크행 버스|buses to Šibenik']],
  },
  primosten: {
    air: [SPU()],
    bus: [['Primošten', '프리모슈텐 버스 정류장', '시베니크·스플리트행 버스|buses to Šibenik and Split']],
  },
  ilok: {
    air: [['Osijek (OSI)', '오시예크 공항 (OSI)', '오시예크|Osijek'], ['Belgrade Nikola Tesla (BEG)', '베오그라드 공항 (BEG)', '세르비아 베오그라드|Belgrade, Serbia']],
    bus: [['Ilok', '일로크 버스 정류장', '부코바르·오시예크행 버스|buses to Vukovar and Osijek']],
  },
  'stari-grad': {
    air: [SPU()],
    bus: [['Stari Grad', '스타리그라드 버스 정류장', '흐바르 시내행 버스|buses to Hvar town']],
    port: [['Trajektna luka Stari Grad', '스타리그라드 페리항', '스플리트행 카페리|car ferry to Split']],
  },
  ston: {
    air: [DBV()],
    bus: [['Ston', '스톤 버스 정류장', '두브로브니크·오레비치행 버스|buses to Dubrovnik and Orebić']],
  },
  sisak: {
    air: [ZAG()],
    rail: [['Sisak', '시사크역']],
    bus: [['Autobusni kolodvor Sisak', '시사크 버스터미널']],
  },
  koprivnica: {
    air: [ZAG()],
    rail: [['Koprivnica', '코프리브니차역']],
    bus: [['Autobusni kolodvor Koprivnica', '코프리브니차 버스터미널']],
  },
  pozega: {
    air: [['Osijek (OSI)', '오시예크 공항 (OSI)', '오시예크|Osijek'], ZAG()],
    bus: [['Autobusni kolodvor Požega', '포제가 버스터미널']],
  },
  'slavonski-brod': {
    air: [['Osijek (OSI)', '오시예크 공항 (OSI)', '오시예크|Osijek'], ZAG()],
    rail: [['Slavonski Brod', '슬라본스키브로드역']],
    bus: [['Autobusni kolodvor Slavonski Brod', '슬라본스키브로드 버스터미널']],
  },
  djakovo: {
    air: [['Osijek (OSI)', '오시예크 공항 (OSI)', '오시예크|Osijek'], ZAG()],
    rail: [['Đakovo', '자코보역']],
    bus: [['Autobusni kolodvor Đakovo', '자코보 버스터미널']],
  },
  knin: {
    air: [SPU(), ['Zadar (ZAD)', '자다르 공항 (ZAD)', '자다르|Zadar']],
    rail: [['Knin', '크닌역']],
    bus: [['Autobusni kolodvor Knin', '크닌 버스터미널']],
  },
  sinj: {
    air: [SPU()],
    bus: [['Autobusni kolodvor Sinj', '시니 버스터미널']],
  },
  imotski: {
    air: [SPU()],
    bus: [['Autobusni kolodvor Imotski', '이모츠키 버스터미널']],
  },
  metkovic: {
    air: [DBV(), SPU()],
    bus: [['Autobusni kolodvor Metković', '메트코비치 버스터미널']],
  },
  crikvenica: {
    air: [['Rijeka (RJK)', '리예카 공항 (RJK)', '크르크섬|Krk island'], ZAG()],
    bus: [['Autobusni kolodvor Crikvenica', '츠리크베니차 버스 정류장']],
  },
  cres: {
    air: [['Rijeka (RJK)', '리예카 공항 (RJK)', '크르크섬|Krk island']],
    bus: [['Cres', '츠레스 버스 정류장', '리예카·자그레브행 버스|buses to Rijeka and Zagreb']],
    port: [['Luka Cres', '츠레스 항구', '리예카행 쾌속선|catamaran to Rijeka']],
  },
  cakovec: {
    air: [ZAG()],
    rail: [['Čakovec', '차코베츠역']],
    bus: [['Autobusni kolodvor Čakovec', '차코베츠 버스터미널']],
  },

  // —— si ——
  ljubljana: {
    air: [['Ljubljana Jože Pučnik (LJU)', '류블랴나 공항 (LJU)']],
    rail: [['Ljubljana', '류블랴나역']],
    bus: [['Avtobusna postaja Ljubljana', '류블랴나 버스터미널']],
  },
  bled: {
    air: [LJU()],
    rail: [
      ['Lesce-Bled', '레스체-블레드역', '본선 · 버스 연결|main line · bus link'],
      ['Bled Jezero', '블레드 예제로역', '호숫가 지선|lakeside branch line'],
    ],
    bus: [['Avtobusna postaja Bled', '블레드 버스터미널']],
    port: [['Pletna boats (Mlino)', '플레트나 나룻배 선착장 (믈리노)', '블레드섬행 전통 나룻배|traditional boats to Bled Island']],
  },
  bohinj: {
    air: [LJU()],
    rail: [['Bohinjska Bistrica', '보힌스카 비스트리차역', '호수까지 버스로 약 15분|about 15 min by bus to the lake']],
    bus: [['Bohinj Jezero', '보힌 호수 버스 정류장']],
  },
  bovec: {
    air: [LJU(), ['Trieste Airport (TRS)', '트리에스테 공항 (TRS)', '이탈리아 트리에스테|Trieste, Italy']],
    bus: [['Bovec', '보베츠 버스 정류장']],
  },
  piran: {
    air: [
      ['Trieste Airport (TRS)', '트리에스테 공항 (TRS)', '이탈리아 트리에스테|Trieste, Italy'],
      LJU(),
    ],
    rail: [['Koper', '코페르역', '코페르 · 피란엔 역 없음|Koper · no station in Piran']],
    bus: [['Avtobusna postaja Piran', '피란 버스터미널']],
  },
  koper: {
    air: [['Trieste Airport (TRS)', '트리에스테 공항 (TRS)', '이탈리아 트리에스테|Trieste, Italy'], LJU()],
    rail: [['Koper', '코페르역']],
    bus: [['Avtobusna postaja Koper', '코페르 버스터미널']],
  },
  maribor: {
    air: [['Graz (GRZ)', '그라츠 공항 (GRZ)', '오스트리아 그라츠|Graz, Austria'], LJU()],
    rail: [['Maribor', '마리보르역']],
    bus: [['Avtobusna postaja Maribor', '마리보르 버스터미널']],
  },
  ptuj: {
    air: [['Graz (GRZ)', '그라츠 공항 (GRZ)', '오스트리아 그라츠|Graz, Austria'], LJU()],
    rail: [['Ptuj', '프투이역']],
    bus: [['Avtobusna postaja Ptuj', '프투이 버스터미널']],
  },
  postojna: {
    air: [LJU()],
    rail: [['Postojna', '포스토이나역']],
    bus: [['Avtobusna postaja Postojna', '포스토이나 버스터미널']],
  },

  kamnik: {
    air: [LJU()],
    rail: [['Kamnik Graben', '캄니크 그라벤역']],
    bus: [['Avtobusna postaja Kamnik', '캄니크 버스터미널']],
  },
  kranj: {
    air: [LJU('크란에서 가까움|close to Kranj')],
    rail: [['Kranj', '크란역']],
    bus: [['Avtobusna postaja Kranj', '크란 버스터미널']],
  },
  'kranjska-gora': {
    air: [LJU()],
    bus: [['Kranjska Gora', '크란스카고라 버스 정류장']],
  },
  radovljica: {
    air: [LJU()],
    rail: [['Radovljica', '라도블리차역']],
    bus: [['Radovljica', '라도블리차 버스 정류장']],
  },
  idrija: {
    air: [LJU()],
    bus: [['Avtobusna postaja Idrija', '이드리야 버스터미널']],
  },
  'nova-gorica': {
    air: [['Trieste Airport (TRS)', '트리에스테 공항 (TRS)', '이탈리아 트리에스테|Trieste, Italy'], LJU()],
    rail: [['Nova Gorica', '노바고리차역']],
    bus: [['Avtobusna postaja Nova Gorica', '노바고리차 버스터미널']],
  },
  tolmin: {
    air: [LJU(), ['Trieste Airport (TRS)', '트리에스테 공항 (TRS)', '이탈리아 트리에스테|Trieste, Italy']],
    rail: [['Most na Soči', '모스트 나 소치역']],
    bus: [['Avtobusna postaja Tolmin', '톨민 버스터미널']],
  },
  vipava: {
    air: [LJU(), ['Trieste Airport (TRS)', '트리에스테 공항 (TRS)', '이탈리아 트리에스테|Trieste, Italy']],
    bus: [['Vipava', '비파바 버스 정류장']],
  },
  cerknica: {
    air: [LJU()],
    rail: [['Rakek', '라케크역']],
    bus: [['Cerknica', '체르크니차 버스 정류장']],
  },
  celje: {
    air: [LJU()],
    rail: [['Celje', '첼레역']],
    bus: [['Avtobusna postaja Celje', '첼레 버스터미널']],
  },
  velenje: {
    air: [LJU()],
    rail: [['Velenje', '벨레녜역']],
    bus: [['Avtobusna postaja Velenje', '벨레녜 버스터미널']],
  },
  'logarska-dolina': {
    air: [LJU()],
    bus: [['Logarska dolina', '로가르스카 돌리나 버스 정류장']],
  },
  'murska-sobota': {
    air: [['Graz (GRZ)', '그라츠 공항 (GRZ)', '오스트리아 그라츠|Graz, Austria'], LJU()],
    rail: [['Murska Sobota', '무르스카소보타역']],
    bus: [['Avtobusna postaja Murska Sobota', '무르스카소보타 버스터미널']],
  },
  'slovenj-gradec': {
    air: [LJU(), ['Graz (GRZ)', '그라츠 공항 (GRZ)', '오스트리아 그라츠|Graz, Austria']],
    bus: [['Avtobusna postaja Slovenj Gradec', '슬로베니그라데츠 버스터미널']],
  },
  brezice: {
    air: [ZAG('브레지체에서 가까움|close to Brežice'), LJU()],
    rail: [['Brežice', '브레지체역']],
    bus: [['Avtobusna postaja Brežice', '브레지체 버스터미널']],
  },
  'novo-mesto': {
    air: [LJU(), ZAG()],
    rail: [['Novo mesto', '노보메스토역']],
    bus: [['Avtobusna postaja Novo mesto', '노보메스토 버스터미널']],
  },
  // —— ba ——
  sarajevo: {
    air: [['Sarajevo (SJJ)', '사라예보 공항 (SJJ)']],
    rail: [['Sarajevo', '사라예보역']],
    bus: [
      ['Autobuska stanica Sarajevo', '사라예보 버스터미널'],
      ['Autobuska stanica Istočno Sarajevo', '동사라예보 버스터미널', '세르비아·몬테네그로행|buses to Serbia and Montenegro'],
    ],
  },
  visegrad: {
    air: [SJJ()],
    bus: [['Autobuska stanica Višegrad', '비셰그라드 버스터미널']],
  },
  srebrenica: {
    air: [SJJ('버스로 약 3시간 50분|About 3 hrs 50 by bus')],
    bus: [['Autobuska stanica Srebrenica', '스레브레니차 버스 정류장']],
  },
  mostar: {
    air: [['Mostar (OMO)', '모스타르 공항 (OMO)', '운항편 적음|few flights'], SJJ()],
    rail: [['Mostar', '모스타르역']],
    bus: [['Autobuska stanica Mostar (Istok)', '모스타르 동부 버스터미널', '기차역 옆|next to the rail station']],
  },
  trebinje: {
    air: [DBV(), SJJ()],
    bus: [['Autobuska stanica Trebinje', '트레비네 버스터미널']],
  },
  'banja-luka': {
    air: [['Banja Luka (BNX)', '바냐루카 공항 (BNX)']],
    rail: [['Banja Luka', '바냐루카역']],
    bus: [['Autobuska stanica Banja Luka', '바냐루카 버스터미널']],
  },
  travnik: {
    air: [SJJ()],
    bus: [['Autobuska stanica Travnik', '트라브니크 버스터미널']],
  },
  jajce: {
    air: [SJJ('버스로 약 3시간 30분|About 3 hrs 30 by bus'), ['Banja Luka (BNX)', '바냐루카 공항 (BNX)', '바냐루카|Banja Luka']],
    bus: [['Autobuska stanica Jajce', '야이체 버스터미널']],
  },
  neum: {
    air: [DBV(), ['Mostar (OMO)', '모스타르 공항 (OMO)', '모스타르 · 운항편 적음|Mostar · few flights']],
  },

  bjelasnica: {
    air: [SJJ()],
  },
  'kraljeva-sutjeska': {
    air: [SJJ()],
  },
  fojnica: {
    air: [SJJ()],
  },
  konjic: {
    air: [SJJ('버스로 약 1시간 20분|About 1 hr 20 by bus')],
    rail: [['Konjic', '코니츠역']],
    bus: [['Autobuska stanica Konjic', '코니츠 버스터미널']],
  },
  medjugorje: {
    air: [['Mostar (OMO)', '모스타르 공항 (OMO)', '운항편 적음|few flights'], SJJ()],
    bus: [['Međugorje', '메주고레 버스 정류장']],
  },
  stolac: {
    air: [['Mostar (OMO)', '모스타르 공항 (OMO)', '운항편 적음|few flights'], DBV()],
    bus: [['Autobuska stanica Stolac', '스톨라츠 버스 정류장']],
  },
  livno: {
    air: [SPU('차로 약 1시간 45분|About 1 hr 45 by car'), SJJ()],
    bus: [['Autobuska stanica Livno', '리브노 버스터미널']],
  },
  bihac: {
    air: [['Banja Luka (BNX)', '바냐루카 공항 (BNX)'], ZAG()],
    bus: [['Autobuska stanica Bihać', '비하치 버스터미널']],
  },
  cazin: {
    air: [['Banja Luka (BNX)', '바냐루카 공항 (BNX)'], ZAG()],
    bus: [['Autobuska stanica Cazin', '차진 버스터미널']],
  },
  tuzla: {
    air: [['Tuzla (TZL)', '투즐라 공항 (TZL)'], SJJ('버스로 약 3시간 10분|About 3 hrs 10 by bus')],
    bus: [['Autobuska stanica Tuzla', '투즐라 버스터미널']],
  },
  prijedor: {
    air: [['Banja Luka (BNX)', '바냐루카 공항 (BNX)']],
    bus: [['Autobuska stanica Prijedor', '프리예도르 버스터미널']],
  },
  doboj: {
    air: [['Banja Luka (BNX)', '바냐루카 공항 (BNX)'], ['Tuzla (TZL)', '투즐라 공항 (TZL)']],
    rail: [['Doboj', '도보이역']],
    bus: [['Autobuska stanica Doboj', '도보이 버스터미널']],
  },
  bijeljina: {
    air: [['Tuzla (TZL)', '투즐라 공항 (TZL)']],
    bus: [['Autobuska stanica Bijeljina', '비옐리나 버스터미널']],
  },
  jahorina: {
    air: [SJJ('약 30km|about 30 km')],
  },
  foca: {
    air: [SJJ('버스로 약 1시간 45분|About 1 hr 45 by bus')],
    bus: [['Autobuska stanica Foča', '포차 버스터미널']],
  },
  brcko: {
    air: [['Tuzla (TZL)', '투즐라 공항 (TZL)']],
    bus: [['Autobuska stanica Brčko', '브르치코 버스터미널']],
  },
  // —— me ——
  kotor: {
    air: [TIV(), TGD()],
    bus: [['Autobuska stanica Kotor', '코토르 버스터미널']],
  },
  perast: {
    air: [TIV(), TGD()],
    bus: [['Perast', '페라스트 버스 정류장', '코토르행 해안 버스|coastal buses to Kotor']],
  },
  budva: {
    air: [TIV(), TGD()],
    bus: [['Autobuska stanica Budva', '부드바 버스터미널']],
  },
  ulcinj: {
    air: [TGD('버스로 약 2시간|About 2 hrs by bus'), TIV()],
    bus: [['Autobuska stanica Ulcinj', '울치니 버스터미널']],
  },
  podgorica: {
    air: [['Podgorica (TGD)', '포드고리차 공항 (TGD)']],
    rail: [['Podgorica', '포드고리차역']],
    bus: [['Autobuska stanica Podgorica', '포드고리차 버스터미널', '기차역 옆|next to the rail station']],
  },
  cetinje: {
    air: [TGD(), TIV()],
    bus: [['Autobuska stanica Cetinje', '체티냐 버스터미널']],
  },
  zabljak: {
    air: [TGD('버스로 약 2시간 30분|About 2 hrs 30 by bus')],
    bus: [['Autobuska stanica Žabljak', '자블야크 버스터미널']],
  },
  'herceg-novi': {
    air: [TIV(), DBV()],
    bus: [['Autobuska stanica Herceg Novi', '헤르체그노비 버스터미널']],
  },

  niksic: {
    air: [TGD()],
    rail: [['Nikšić', '니크시치역']],
    bus: [['Autobuska stanica Nikšić', '니크시치 버스터미널']],
  },
  danilovgrad: {
    air: [TGD()],
    rail: [['Danilovgrad', '다닐로브그라드역']],
    bus: [['Danilovgrad', '다닐로브그라드 버스 정류장']],
  },
  risan: {
    air: [TIV(), DBV()],
    bus: [['Risan', '리산 버스 정류장']],
  },
  tivat: {
    air: [TIV('시내에서 가까움|close to town'), TGD()],
    bus: [['Autobuska stanica Tivat', '티바트 버스터미널']],
  },
  'sveti-stefan': {
    air: [TIV(), TGD()],
    bus: [['Sveti Stefan', '스베티스테판 버스 정류장']],
  },
  petrovac: {
    air: [TGD(), TIV()],
    bus: [['Autobuska stanica Petrovac', '페트로바츠 버스 정류장']],
  },
  bar: {
    air: [TGD(), TIV()],
    rail: [['Bar', '바르역']],
    bus: [['Autobuska stanica Bar', '바르 버스터미널']],
    port: [['Luka Bar', '바르항']],
  },
  virpazar: {
    air: [TGD()],
    rail: [['Virpazar', '비르파자르역']],
    bus: [['Virpazar', '비르파자르 버스 정류장']],
  },
  pluzine: {
    air: [TGD()],
    bus: [['Plužine', '플루지네 버스 정류장']],
  },
  pljevlja: {
    air: [TGD()],
    bus: [['Autobuska stanica Pljevlja', '플랴블랴 버스터미널']],
  },
  kolasin: {
    air: [TGD()],
    rail: [['Kolašin', '콜라신역']],
    bus: [['Autobuska stanica Kolašin', '콜라신 버스터미널']],
  },
  'bijelo-polje': {
    air: [TGD()],
    rail: [['Bijelo Polje', '비옐로폴레역']],
    bus: [['Autobuska stanica Bijelo Polje', '비옐로폴레 버스터미널']],
  },
  berane: {
    air: [TGD()],
    bus: [['Autobuska stanica Berane', '베라네 버스터미널']],
  },
  rozaje: {
    air: [TGD()],
    bus: [['Autobuska stanica Rožaje', '로자예 버스터미널']],
  },
  plav: {
    air: [TGD()],
    bus: [['Autobuska stanica Plav', '플라브 버스터미널']],
  },
  gusinje: {
    air: [TGD()],
    bus: [['Gusinje', '구시녜 버스 정류장']],
  },
  // —— rs ——
  belgrade: {
    air: [['Beograd Nikola Tesla (BEG)', '베오그라드 공항 (BEG)']],
    rail: [['Beograd Centar', '베오그라드 중앙역 (프로코프)']],
    bus: [['Beogradska autobuska stanica (BAS)', '베오그라드 버스터미널 (BAS)']],
  },
  golubac: {
    air: [BEG('버스로 약 3시간|About 3 hrs by bus')],
    bus: [['Golubac', '골루바츠 버스 정류장']],
  },
  'novi-sad': {
    air: [BEG()],
    rail: [['Novi Sad', '노비사드역']],
    bus: [['Međumesna autobuska stanica Novi Sad', '노비사드 시외버스터미널', '기차역 옆|next to the rail station']],
  },
  'sremski-karlovci': {
    air: [BEG()],
    rail: [['Sremski Karlovci', '스렘스키 카를로브치역']],
    bus: [['Sremski Karlovci', '스렘스키 카를로브치 버스 정류장', '노비사드행 61·62번|buses 61 and 62 to Novi Sad']],
  },
  nis: {
    air: [['Niš Constantine the Great (INI)', '니시 공항 (INI)']],
    rail: [['Niš', '니시역']],
    bus: [['Autobuska stanica Niš', '니시 버스터미널']],
  },
  zlatibor: {
    air: [BEG('버스로 약 3시간 45분|About 3 hrs 45 by bus')],
    bus: [['Autobuska stanica Zlatibor', '즐라티보르 버스터미널']],
  },
  kraljevo: {
    air: [['Morava Airport (KVO)', '모라바 공항 (KVO)', '크랄레보|Kraljevo'], BEG()],
    rail: [['Kraljevo', '크랄레보역']],
    bus: [['Autobuska stanica Kraljevo', '크랄레보 버스터미널']],
  },
  vrsac: {
    air: [BEG()],
    rail: [['Vršac', '브르샤츠역']],
    bus: [['Autobuska stanica Vršac', '브르샤츠 버스터미널']],
  },
  sombor: {
    air: [BEG()],
    rail: [['Sombor', '솜보르역']],
    bus: [['Autobuska stanica Sombor', '솜보르 버스터미널']],
  },
  zrenjanin: {
    air: [BEG()],
    rail: [['Zrenjanin', '즈레냐닌역']],
    bus: [['Autobuska stanica Zrenjanin', '즈레냐닌 버스터미널']],
  },
  'sremska-mitrovica': {
    air: [BEG()],
    rail: [['Sremska Mitrovica', '스렘스카 미트로비차역']],
    bus: [['Autobuska stanica Sremska Mitrovica', '스렘스카 미트로비차 버스터미널']],
  },
  kragujevac: {
    air: [BEG()],
    rail: [['Kragujevac', '크라구예바츠역']],
    bus: [['Autobuska stanica Kragujevac', '크라구예바츠 버스터미널']],
  },
  topola: {
    air: [BEG()],
    bus: [['Autobuska stanica Topola', '토폴라 버스터미널']],
  },
  valjevo: {
    air: [BEG()],
    rail: [['Valjevo', '발레보역']],
    bus: [['Autobuska stanica Valjevo', '발레보 버스터미널']],
  },
  despotovac: {
    air: [BEG()],
    bus: [['Autobuska stanica Despotovac', '데스포토바츠 버스터미널']],
  },
  'bajina-basta': {
    air: [BEG()],
    bus: [['Autobuska stanica Bajina Bašta', '바이나 바슈타 버스터미널']],
  },
  'novi-pazar': {
    air: [BEG(), ['Morava Airport (KVO)', '모라바 공항 (KVO)', '크랄레보|Kraljevo']],
    bus: [['Autobuska stanica Novi Pazar', '노비파자르 버스터미널']],
  },
  'vrnjacka-banja': {
    air: [['Morava Airport (KVO)', '모라바 공항 (KVO)', '크랄레보|Kraljevo'], BEG()],
    bus: [['Autobuska stanica Vrnjačka Banja', '브르냐치카바냐 버스터미널']],
  },
  krusevac: {
    air: [['Niš Constantine the Great (INI)', '니시 공항 (INI)', '니시|Niš'], BEG()],
    bus: [['Autobuska stanica Kruševac', '크루셰바츠 버스터미널']],
  },
  smederevo: {
    air: [BEG()],
    bus: [['Autobuska stanica Smederevo', '스메데레보 버스터미널']],
  },
  zajecar: {
    air: [['Niš Constantine the Great (INI)', '니시 공항 (INI)', '니시|Niš'], BEG()],
    rail: [['Zaječar', '자예차르역']],
    bus: [['Autobuska stanica Zaječar', '자예차르 버스터미널']],
  },
  pirot: {
    air: [['Niš Constantine the Great (INI)', '니시 공항 (INI)', '니시|Niš']],
    bus: [['Autobuska stanica Pirot', '피로트 버스터미널']],
  },
  kursumlija: {
    air: [['Niš Constantine the Great (INI)', '니시 공항 (INI)', '니시|Niš']],
    bus: [['Autobuska stanica Kuršumlija', '쿠르슈믈리야 버스터미널']],
  },
  subotica: {
    air: [BEG()],
    rail: [['Subotica', '수보티차역']],
    bus: [['Autobuska stanica Subotica', '수보티차 버스터미널']],
  },

  // —— mk ——
  skopje: {
    air: [['Skopje International (SKP)', '스코페 공항 (SKP)']],
    rail: [['Skopje', '스코페역']],
    bus: [['Skopje Bus Station', '스코페 버스터미널', '기차역과 같은 건물|same building as the rail station']],
  },
  ohrid: {
    air: [['Ohrid St. Paul the Apostle (OHD)', '오흐리드 공항 (OHD)'], SKP()],
    bus: [['Ohrid Bus Station', '오흐리드 버스터미널', '철도 없음|no railway']],
    port: [['Ohrid Port', '오흐리드 항구', '성 나움행 호수 배 · 여름철|lake boats to Sveti Naum · summer']],
  },
  bitola: {
    air: [['Ohrid St. Paul the Apostle (OHD)', '오흐리드 공항 (OHD)', '오흐리드|Ohrid'], SKP()],
    rail: [['Bitola', '비톨라역', '스코페행 하루 1~2회|one or two trains a day to Skopje']],
    bus: [['Bitola Bus Station', '비톨라 버스터미널']],
  },
  tetovo: {
    air: [SKP()],
    bus: [['Tetovo Bus Station', '테토보 버스터미널']],
  },
  struga: {
    air: [['Ohrid St. Paul the Apostle (OHD)', '오흐리드 공항 (OHD)', '오흐리드|Ohrid']],
    bus: [['Struga Bus Station', '스트루가 버스터미널']],
  },
  prilep: {
    air: [SKP()],
    rail: [['Prilep', '프릴레프역']],
    bus: [['Prilep Bus Station', '프릴레프 버스터미널']],
  },
  krusevo: {
    air: [SKP()],
    bus: [['Kruševo Bus Station', '크루셰보 버스터미널']],
  },
  stip: {
    air: [SKP()],
    bus: [['Štip Bus Station', '슈티프 버스터미널']],
  },

  // —— al ——
  tirana: {
    air: [['Tirana Nënë Tereza (TIA)', '티라나 공항 (TIA)']],
    bus: [['Terminali i Autobusëve të Veriut dhe Jugut', '티라나 남북부 버스터미널', '여객 철도는 사실상 없음|practically no passenger rail']],
  },
  berat: {
    air: [TIA()],
    bus: [['Terminali i Autobusëve Berat', '베라트 버스터미널']],
  },
  gjirokaster: {
    air: [TIA()],
  },
  sarande: {
    air: [
      ['Corfu Ioannis Kapodistrias (CFU)', '코르푸 공항 (CFU)', '그리스 코르푸 · 페리 연결|Corfu, Greece · ferry link'],
      TIA(),
    ],
    port: [['Porti i Sarandës', '사란더 항구', '그리스 코르푸행 페리|ferries to Corfu, Greece']],
  },
  durres: {
    air: [TIA()],
    bus: [['Terminali i Autobusëve Durrës', '두러스 버스터미널']],
    port: [['Porti i Durrësit', '두러스 항', '이탈리아 바리·앙코나행 페리|ferries to Bari and Ancona, Italy']],
  },
  kruje: {
    air: [TIA()],
    bus: [['Krujë bus stop', '크루야 버스 정류장']],
  },
  shkoder: {
    air: [TIA()],
    bus: [['Terminali i Autobusëve Shkodër', '슈코더르 버스터미널', '테트·발보너행 미니버스|minibuses to Theth and Valbonë']],
  },
  korce: {
    air: [TIA()],
    bus: [['Terminali i Autobusëve Korçë', '코르처 버스터미널']],
  },
  vlore: {
    air: [TIA()],
    bus: [['Terminali i Autobusëve Vlorë', '블로러 버스터미널']],
    port: [['Porti i Vlorës', '블로러 항', '이탈리아 브린디시행 페리|ferries to Brindisi, Italy']],
  },
  himare: {
    air: [TIA()],
    bus: [['Himarë bus stop', '히마러 버스 정류장', '블로러·사란다행|to Vlorë and Sarandë']],
  },

  // —— xk ——
  pristina: {
    air: [['Prishtina Adem Jashari (PRN)', '프리슈티나 공항 (PRN)']],
    rail: [['Prishtinë', '프리슈티나역', '페야행 하루 2회|two trains a day to Peja']],
    bus: [['Stacioni i Autobusëve Prishtinë', '프리슈티나 버스터미널']],
  },
  prizren: {
    air: [PRN()],
    bus: [['Stacioni i Autobusëve Prizren', '프리즈렌 버스터미널']],
  },
  gjakova: {
    air: [PRN('버스로 약 1시간 30분|About 1 hr 30 by bus')],
    bus: [['Stacioni i Autobusëve Gjakovë', '자코바 버스터미널']],
  },
  rahovec: {
    air: [PRN('버스로 약 1시간 15분|About 1 hr 15 by bus')],
    bus: [['Rahovec', '라호베츠 버스 정류장']],
  },
  peja: {
    air: [PRN()],
    rail: [['Pejë', '페야역', '프리슈티나행 하루 2회|two trains a day to Pristina']],
    bus: [['Stacioni i Autobusëve Pejë', '페야 버스터미널']],
  },

  // —— bg ——
  sofia: {
    air: [['Sofia (SOF)', '소피아 공항 (SOF)']],
    rail: [['Sofia Central Station', '소피아 중앙역']],
    bus: [['Central Bus Station Sofia', '소피아 중앙 버스터미널', '중앙역 옆|next to the rail station']],
  },
  plovdiv: {
    air: [['Plovdiv (PDV)', '플로브디프 공항 (PDV)', '저비용 항공 노선 소수|a handful of low-cost routes'], SOF()],
    rail: [['Plovdiv Central Station', '플로브디프 중앙역']],
    bus: [
      ['Avtogara Yug', '유그(남부) 버스터미널'],
      ['Avtogara Rodopi', '로도피 버스터미널'],
    ],
  },
  varna: {
    air: [['Varna (VAR)', '바르나 공항 (VAR)']],
    rail: [['Varna', '바르나역']],
    bus: [['Avtogara Varna', '바르나 버스터미널']],
  },
  'veliko-tarnovo': {
    air: [SOF()],
    rail: [
      ['Veliko Tarnovo', '벨리코터르노보역'],
      ['Gorna Oryahovitsa', '고르나오랴호비차역', '본선 환승역|main-line junction'],
    ],
    bus: [['Avtogara Yug', '유그(남부) 버스터미널']],
  },
  nessebar: {
    air: [['Burgas (BOJ)', '부르가스 공항 (BOJ)', '부르가스|Burgas']],
    rail: [['Burgas', '부르가스역', '부르가스 · 네세바르엔 역 없음|Burgas · no station in Nesebar']],
  },
  burgas: {
    air: [['Burgas (BOJ)', '부르가스 공항 (BOJ)']],
    rail: [['Burgas', '부르가스역']],
    bus: [['Avtogara Yug Burgas', '부르가스 남부 버스터미널', '기차역 옆|next to the rail station']],
  },
  sozopol: {
    air: [['Burgas (BOJ)', '부르가스 공항 (BOJ)', '부르가스|Burgas']],
    bus: [['Avtogara Sozopol', '소조폴 버스터미널', '철도 없음|no railway']],
  },
  bansko: {
    air: [['Sofia (SOF)', '소피아 공항 (SOF)', '소피아|Sofia']],
    rail: [['Bansko', '반스코역', '셉템브리발 협궤 열차|narrow-gauge line from Septemvri']],
    bus: [['Avtogara Bansko', '반스코 버스터미널']],
  },
  koprivshtitsa: {
    air: [['Sofia (SOF)', '소피아 공항 (SOF)', '소피아|Sofia']],
    rail: [['Koprivshtitsa', '코프리브시티차역', '마을에서 약 9km, 열차 시간에 맞춰 버스 연결|about 9 km from the village, bus timed to trains']],
    bus: [['Avtogara Koprivshtitsa', '코프리브시티차 버스터미널']],
  },
  melnik: {
    air: [['Sofia (SOF)', '소피아 공항 (SOF)', '소피아|Sofia']],
    bus: [['Melnik bus stop', '멜니크 버스 정류장', '산단스키에서 버스|buses from Sandanski']],
  },
  kazanlak: {
    air: [['Sofia (SOF)', '소피아 공항 (SOF)', '소피아|Sofia']],
    rail: [['Kazanlak', '카잔루크역']],
    bus: [['Avtogara Kazanlak', '카잔루크 버스터미널']],
  },
  ruse: {
    air: [['București Henri Coandă (OTP)', '부쿠레슈티 오토페니 공항 (OTP)', '부쿠레슈티 · 약 75km|Bucharest · about 75 km'], ['Sofia (SOF)', '소피아 공항 (SOF)', '소피아|Sofia']],
    rail: [['Ruse', '루세역']],
    bus: [['Avtogara Yug Ruse', '루세 남부 버스터미널', '기차역 옆|next to the rail station']],
  },

  // —— ro ——
  bucharest: {
    air: [['București Henri Coandă (OTP)', '부쿠레슈티 오토페니 공항 (OTP)']],
    rail: [['București Nord', '부쿠레슈티 북역']],
  },
  brasov: {
    air: [
      ['Brașov-Ghimbav (GHV)', '브라쇼브 김바브 공항 (GHV)'],
      ['București Henri Coandă (OTP)', '부쿠레슈티 오토페니 공항 (OTP)', '부쿠레슈티|Bucharest'],
    ],
    rail: [['Brașov', '브라쇼브역']],
    bus: [['Autogara 1 Brașov', '브라쇼브 제1 버스터미널', '기차역 옆|next to the rail station']],
  },
  sibiu: {
    air: [['Sibiu (SBZ)', '시비우 공항 (SBZ)']],
    rail: [['Sibiu', '시비우역']],
  },
  sighisoara: {
    air: [
      ['Târgu Mureș Transilvania (TGM)', '트르구무레슈 공항 (TGM)', '트르구무레슈|Târgu Mureș'],
      ['Sibiu (SBZ)', '시비우 공항 (SBZ)', '시비우|Sibiu'],
    ],
    rail: [['Sighișoara', '시기쇼아라역']],
  },
  'cluj-napoca': {
    air: [['Cluj Avram Iancu (CLJ)', '클루지 공항 (CLJ)']],
    rail: [['Cluj-Napoca', '클루지나포카역']],
  },
  timisoara: {
    air: [['Timișoara Traian Vuia (TSR)', '티미쇼아라 공항 (TSR)']],
    rail: [['Timișoara Nord', '티미쇼아라 북역']],
  },
  constanta: {
    air: [['Constanța Mihail Kogălniceanu (CND)', '콘스탄차 공항 (CND)']],
    rail: [['Constanța', '콘스탄차역']],
  },
  tulcea: {
    air: [['Constanța Mihail Kogălniceanu (CND)', '콘스탄차 공항 (CND)']],
    bus: [['Autogara Tulcea', '툴체아 버스터미널', '선착장 옆|next to the river quays']],
  },
  sinaia: {
    air: [['București Henri Coandă (OTP)', '부쿠레슈티 오토페니 공항 (OTP)', '부쿠레슈티|Bucharest']],
    rail: [['Sinaia', '시나이아역']],
  },
  oradea: {
    air: [['Oradea (OMR)', '오라데아 공항 (OMR)']],
    rail: [['Oradea', '오라데아역']],
  },
  iasi: {
    air: [['Iași (IAS)', '야시 공항 (IAS)']],
    rail: [['Iași', '야시역']],
  },
  suceava: {
    air: [['Suceava Ștefan cel Mare (SCV)', '수체아바 공항 (SCV)']],
    rail: [['Suceava', '수체아바역']],
  },
  'sighetu-marmatiei': {
    air: [['Cluj Avram Iancu (CLJ)', '클루지 공항 (CLJ)', '클루지나포카|Cluj-Napoca']],
    rail: [['Sighetu Marmației', '시게투마르마치에이역']],
    bus: [['Autogara Sighetu Marmației', '시게투마르마치에이 버스터미널']],
  },

  // —— tr ——
  istanbul: {
    air: [
      ['İstanbul Havalimanı (IST)', '이스탄불 공항 (IST)'],
      ['Sabiha Gökçen (SAW)', '사비하 괵첸 공항 (SAW)', '아시아 지구|Asian side'],
    ],
    rail: [
      ['Halkalı', '할칼르역', '유럽행 국제열차|international trains to Europe'],
      ['Söğütlüçeşme', '쇠위틀뤼체슈메역', '앙카라행 고속철|high-speed trains to Ankara'],
      ['Sirkeci', '시르케지역', '마르마라이 통근선|Marmaray commuter line'],
    ],
    bus: [['Esenler Otogarı', '에센레르 버스터미널']],
    port: [
      ['Eminönü', '에미뇌뉘 선착장', '보스포루스 페리|Bosphorus ferries'],
      ['Kadıköy', '카드쾨이 선착장', '아시아 지구|Asian side'],
      ['Yenikapı İDO', '예니카프 페리터미널', '부르사·얄로바행 쾌속선|fast ferries to Bursa and Yalova'],
    ],
  },
  goreme: {
    air: [
      ['Nevşehir Kapadokya (NAV)', '네브셰히르 카파도키아 공항 (NAV)', '네브셰히르|Nevşehir'],
      ['Kayseri Erkilet (ASR)', '카이세리 공항 (ASR)', '카이세리|Kayseri'],
    ],
    bus: [['Göreme Otogarı', '괴레메 버스터미널']],
  },
  ankara: {
    air: [['Ankara Esenboğa (ESB)', '앙카라 에센보아 공항 (ESB)']],
    rail: [['Ankara Garı', '앙카라역']],
    bus: [['AŞTİ', '앙카라 시외버스터미널 (AŞTİ)']],
  },
  izmir: {
    air: [['İzmir Adnan Menderes (ADB)', '이즈미르 아드난 멘데레스 공항 (ADB)']],
    rail: [
      ['İzmir Basmane', '바스마네역'],
      ['İzmir Alsancak', '알산작역'],
    ],
    bus: [['İzmir Otogarı', '이즈미르 버스터미널']],
  },
  antalya: {
    air: [['Antalya (AYT)', '안탈리아 공항 (AYT)']],
    bus: [['Antalya Otogarı', '안탈리아 버스터미널', '철도 없음|no railway']],
  },
  bursa: {
    air: [
      ['Sabiha Gökçen (SAW)', '사비하 괵첸 공항 (SAW)', '이스탄불|Istanbul'],
      ['Bursa Yenişehir (YEI)', '부르사 예니셰히르 공항 (YEI)', '운항편 적음|few flights'],
    ],
    bus: [['Bursa Şehirlerarası Otobüs Terminali', '부르사 시외버스터미널', '철도 없음|no railway']],
    port: [['Mudanya BUDO İskelesi', '무다니아 선착장', '무다니아 · 이스탄불행 쾌속선|Mudanya · fast ferry to Istanbul']],
  },
  trabzon: {
    air: [['Trabzon (TZX)', '트라브존 공항 (TZX)']],
    bus: [['Trabzon Otogarı', '트라브존 버스터미널', '철도 없음|no railway']],
  },
  selcuk: {
    air: [['İzmir Adnan Menderes (ADB)', '이즈미르 공항 (ADB)', '기차로 약 1시간|about 1 hour by train']],
    rail: [['Selçuk', '셀추크역', '이즈미르·데니즐리행|to İzmir and Denizli']],
    bus: [['Selçuk Otogarı', '셀추크 버스터미널']],
  },
  bodrum: {
    air: [['Milas–Bodrum (BJV)', '밀라스-보드룸 공항 (BJV)', '공항버스 약 45분|airport bus about 45 min']],
    bus: [['Bodrum Otogarı', '보드룸 버스터미널']],
  },
  fethiye: {
    air: [['Dalaman (DLM)', '달라만 공항 (DLM)', '공항버스 약 1시간|airport bus about 1 hour']],
    bus: [['Fethiye Otogarı', '페티예 버스터미널']],
  },
  kas: {
    air: [['Dalaman (DLM)', '달라만 공항 (DLM)', '약 2시간 30분|about 2.5 hours'], ['Antalya (AYT)', '안탈리아 공항 (AYT)', '약 3시간 30분|about 3.5 hours']],
    bus: [['Kaş Otogarı', '카쉬 버스터미널']],
    port: [['Kaş Limanı', '카쉬 항구', '메이스(카스텔로리조)행|to Meis (Kastellorizo)']],
  },
  olympos: {
    air: [['Antalya (AYT)', '안탈리아 공항 (AYT)', '약 1시간 30분|about 1.5 hours']],
    bus: [['Olimpos/Çıralı yol ağzı', '올림포스·치랄르 갈림길 정류장', '안탈리아-카쉬 버스 하차 후 미니버스|get off the Antalya–Kaş bus, then a minibus']],
  },
  alanya: {
    air: [['Gazipaşa–Alanya (GZP)', '가지파샤-알라니아 공항 (GZP)', '약 40분|about 40 min'], ['Antalya (AYT)', '안탈리아 공항 (AYT)', '약 2시간|about 2 hours']],
    bus: [['Alanya Otogarı', '알라니아 버스터미널']],
  },
  ayvalik: {
    air: [['Balıkesir Koca Seyit (EDO)', '에드레미트 공항 (EDO)', '약 1시간|about 1 hour'], ['İzmir Adnan Menderes (ADB)', '이즈미르 공항 (ADB)', '약 2시간 30분|about 2.5 hours']],
    bus: [['Ayvalık Otogarı', '아이발르크 버스터미널']],
  },
  canakkale: {
    air: [['Çanakkale (CKZ)', '차나칼레 공항 (CKZ)']],
    bus: [['Çanakkale Otogarı', '차나칼레 버스터미널']],
    port: [['Çanakkale İskelesi', '차나칼레 선착장', '에제아바트·킬리트바히르행|to Eceabat and Kilitbahir']],
  },
  konya: {
    air: [['Konya (KYA)', '콘야 공항 (KYA)']],
    rail: [['Konya YHT Garı', '콘야 고속철도역', '앙카라·이스탄불행 고속열차|high-speed trains to Ankara and Istanbul']],
    bus: [['Konya Otogarı', '콘야 버스터미널']],
  },
  safranbolu: {
    rail: [['Karabük', '카라뷔크역', '버스로 약 20분|about 20 min by bus']],
    bus: [['Safranbolu Otogarı', '사프란볼루 버스터미널', '구시가까지 미니버스|minibus to the old town']],
  },
  amasra: {
    bus: [['Amasra Otobüs Durağı', '아마스라 버스 정류장', '바르튼행 미니버스|minibus to Bartın']],
  },
  edirne: {
    bus: [['Edirne Otogarı', '에디르네 버스터미널', '이스탄불·불가리아행|to Istanbul and Bulgaria']],
  },
  kars: {
    air: [['Kars Harakani (KSY)', '카르스 공항 (KSY)']],
    rail: [['Kars Garı', '카르스역', '도우 익스프레스·투리스틱 도우 익스프레스|Doğu Express and Touristic Doğu Express']],
    bus: [['Kars Otogarı', '카르스 버스터미널']],
  },
  gaziantep: {
    air: [['Gaziantep (GZT)', '가지안테프 공항 (GZT)']],
    bus: [['Gaziantep Otogarı', '가지안테프 버스터미널']],
  },
  sanliurfa: {
    air: [['Şanlıurfa GAP (GNY)', '샨르우르파 공항 (GNY)']],
    bus: [['Şanlıurfa Otogarı', '샨르우르파 버스터미널']],
  },
  mardin: {
    air: [['Mardin (MQM)', '마르딘 공항 (MQM)']],
    bus: [['Mardin Otogarı', '마르딘 버스터미널']],
  },
  pamukkale: {
    air: [['Denizli Çardak (DNZ)', '데니즐리 차르닥 공항 (DNZ)', '데니즐리|Denizli']],
    rail: [['Denizli', '데니즐리역', '데니즐리 · 미니버스 연결|Denizli · minibus link']],
    bus: [['Denizli Otogarı', '데니즐리 버스터미널', '데니즐리|Denizli']],
  },

  iznik: {
    air: [['Sabiha Gökçen (SAW)', '사비하 괵첸 공항 (SAW)', '이스탄불|Istanbul']],
    bus: [['İznik Otogarı', '이즈니크 버스터미널', '부르사·이스탄불행|to Bursa, Istanbul']],
  },
  assos: {
    air: [['Çanakkale (CKZ)', '차나칼레 공항 (CKZ)'], ['Balıkesir Koca Seyit (EDO)', '에드레미트 공항 (EDO)']],
    bus: [['Ayvacık Otogarı', '아이바즉 버스터미널', '아소스행 미니버스|minibus to Assos']],
  },
  cesme: {
    air: [['İzmir Adnan Menderes (ADB)', '이즈미르 공항 (ADB)']],
    bus: [['Çeşme Otogarı', '체슈메 버스터미널', '이즈미르행|to İzmir']],
    port: [['Çeşme Limanı', '체슈메 항구', '그리스 키오스행 페리|ferries to Chios, Greece']],
  },
  bergama: {
    air: [['İzmir Adnan Menderes (ADB)', '이즈미르 공항 (ADB)']],
    bus: [['Bergama Otogarı', '베르가마 버스터미널', '이즈미르·아이발르크행|to İzmir, Ayvalık']],
  },
  kusadasi: {
    air: [['İzmir Adnan Menderes (ADB)', '이즈미르 공항 (ADB)']],
    bus: [['Kuşadası Otogarı', '쿠샤다스 버스터미널', '이즈미르·셀추크행|to İzmir, Selçuk']],
    port: [['Kuşadası Limanı', '쿠샤다스 항구', '크루즈·그리스 사모스행|cruise port, ferries to Samos']],
  },
  datca: {
    air: [['Dalaman (DLM)', '달라만 공항 (DLM)'], ['Milas–Bodrum (BJV)', '밀라스-보드룸 공항 (BJV)']],
    bus: [['Datça Otogarı', '다트차 버스터미널', '마르마리스행|to Marmaris']],
    port: [['Körmen İskelesi', '쾨르멘 선착장', '보드룸행 페리|ferry to Bodrum']],
  },
  dalyan: {
    air: [['Dalaman (DLM)', '달라만 공항 (DLM)']],
    bus: [['Ortaca Otogarı', '오르타자 버스터미널', '달얀행 미니버스|minibus to Dalyan']],
  },
  kalkan: {
    air: [['Dalaman (DLM)', '달라만 공항 (DLM)', '약 1시간 30분|about 1.5 hours']],
    bus: [['Kalkan Otogarı', '칼칸 버스 정류장', '카쉬·페티예행|to Kaş, Fethiye']],
  },
  side: {
    air: [['Antalya (AYT)', '안탈리아 공항 (AYT)', '약 1시간|about 1 hour']],
    bus: [['Manavgat Otogarı', '마나브가트 버스터미널', '시데행 미니버스|minibus to Side']],
  },
  rize: {
    air: [['Rize–Artvin (RZV)', '리제-아르트빈 공항 (RZV)'], ['Trabzon (TZX)', '트라브존 공항 (TZX)']],
    bus: [['Rize Otogarı', '리제 버스터미널', '트라브존·아이데르행|to Trabzon, Ayder']],
  },
  sinop: {
    air: [['Sinop (NOP)', '시노프 공항 (NOP)']],
    bus: [['Sinop Otogarı', '시노프 버스터미널', '앙카라·삼순행|to Ankara, Samsun']],
  },
  amasya: {
    air: [['Amasya Merzifon (MZH)', '아마시아 메르지폰 공항 (MZH)']],
    bus: [['Amasya Otogarı', '아마시아 버스터미널', '앙카라·삼순행|to Ankara, Samsun']],
  },
  kayseri: {
    air: [['Kayseri Erkilet (ASR)', '카이세리 공항 (ASR)']],
    rail: [['Kayseri Garı', '카이세리역']],
    bus: [['Kayseri Otogarı', '카이세리 버스터미널', '괴레메·앙카라행|to Göreme, Ankara']],
  },
  eskisehir: {
    rail: [['Eskişehir Garı', '에스키셰히르역', '앙카라·이스탄불·콘야행 고속열차|high-speed trains to Ankara, Istanbul, Konya']],
    bus: [['Eskişehir Otogarı', '에스키셰히르 버스터미널']],
  },
  van: {
    air: [['Van Ferit Melen (VAN)', '반 페리트 멜렌 공항 (VAN)']],
    bus: [['Van Otogarı', '반 버스터미널']],
    port: [['Akdamar İskelesi', '아크다마르 선착장', '아크다마르섬행 배|boats to Akdamar Island']],
  },
  nemrut: {
    air: [['Adıyaman (ADF)', '아드야만 공항 (ADF)'], ['Malatya (MLX)', '말라티아 공항 (MLX)']],
    bus: [['Kâhta Otogarı', '카흐타 버스터미널', '아드야만·샨르우르파행|to Adıyaman, Şanlıurfa']],
  },
  // —— ge ——
  tbilisi: {
    air: [['Tbilisi Shota Rustaveli (TBS)', '트빌리시 공항 (TBS)']],
    rail: [['Tbilisi Central', '트빌리시 중앙역']],
    bus: [
      ['Didube Bus Station', '디두베 버스터미널'],
      ['Ortachala Bus Station', '오르타찰라 버스터미널', '국제 노선|international routes'],
    ],
  },
  batumi: {
    air: [['Batumi (BUS)', '바투미 공항 (BUS)']],
    rail: [['Batumi Central', '바투미 중앙역']],
    bus: [['Batumi Bus Station', '바투미 버스터미널']],
  },
  kutaisi: {
    air: [['Kutaisi David the Builder (KUT)', '쿠타이시 공항 (KUT)']],
    rail: [['Kutaisi I', '쿠타이시 1역']],
    bus: [['Kutaisi Central Bus Station', '쿠타이시 중앙 버스터미널']],
  },
  stepantsminda: {
    air: [TBS()],
    bus: [['Didube Bus Station Tbilisi', '디두베 버스터미널', '트빌리시 · 마르슈루트카 출발|Tbilisi · marshrutkas leave from here']],
  },
  mtskheta: {
    air: [TBS()],
    bus: [['Didube Bus Station Tbilisi', '디두베 버스터미널', '트빌리시 · 마르슈루트카 출발|Tbilisi · marshrutkas leave from here']],
  },
  gori: {
    air: [TBS()],
    rail: [['Gori', '고리역', '트빌리시행 열차|trains to Tbilisi']],
    bus: [['Gori Bus Station', '고리 버스터미널']],
  },
  akhaltsikhe: {
    air: [['Kutaisi David the Builder (KUT)', '쿠타이시 공항 (KUT)', '쿠타이시|Kutaisi'], TBS()],
    bus: [['Akhaltsikhe Bus Station', '아할치헤 버스터미널']],
  },
  borjomi: {
    air: [['Kutaisi David the Builder (KUT)', '쿠타이시 공항 (KUT)', '쿠타이시|Kutaisi'], TBS()],
    rail: [['Borjomi Park', '보르조미 파크역', '바쿠리아니행 협궤 열차|narrow-gauge train to Bakuriani']],
    bus: [['Borjomi Bus Station', '보르조미 버스터미널']],
  },
  telavi: {
    air: [TBS()],
    bus: [['Telavi Bus Station', '텔라비 버스터미널']],
  },
  zugdidi: {
    air: [['Kutaisi David the Builder (KUT)', '쿠타이시 공항 (KUT)', '쿠타이시|Kutaisi']],
    rail: [['Zugdidi', '주그디디역', '트빌리시행 열차|trains to Tbilisi']],
    bus: [['Zugdidi Bus Station', '주그디디 버스터미널', '메스티아행 마르슈루트카|marshrutkas to Mestia']],
  },
  mestia: {
    air: [['Kutaisi David the Builder (KUT)', '쿠타이시 공항 (KUT)', '쿠타이시|Kutaisi']],
    bus: [['Mestia (Seti Square)', '메스티아 세티 광장', '주그디디·쿠타이시행 마르슈루트카|marshrutkas to Zugdidi and Kutaisi']],
  },
  sighnaghi: {
    air: [TBS()],
    bus: [['Samgori Bus Station Tbilisi', '삼고리 버스터미널', '트빌리시 · 마르슈루트카 출발|Tbilisi · marshrutkas leave from here']],
  },

  // —— am ——
  yerevan: {
    air: [['Yerevan Zvartnots (EVN)', '즈바르트노츠 공항 (EVN)']],
    rail: [['Yerevan', '예레반역']],
    bus: [['Kilikia Central Bus Station', '킬리키아 중앙 버스터미널']],
  },
  gyumri: {
    air: [['Gyumri Shirak (LWN)', '귬리 시라크 공항 (LWN)'], EVN()],
    rail: [['Gyumri', '귬리역']],
    bus: [['Gyumri Central Bus Station', '귬리 중앙 버스터미널']],
  },
  vagharshapat: {
    air: [EVN()],
  },
  garni: {
    air: [EVN()],
  },
  sevan: {
    air: [EVN()],
    bus: [['Northern Bus Station Yerevan', '예레반 북부 버스터미널', '예레반 · 세반행 미니버스 출발|Yerevan · minibuses to Sevan leave from here']],
  },
  alaverdi: {
    air: [EVN()],
    rail: [['Alaverdi', '알라베르디역', '예레반–트빌리시 열차가 섭니다|on the Yerevan–Tbilisi line']],
  },
  yeghegnadzor: {
    air: [EVN()],
  },
  jermuk: {
    air: [EVN()],
  },
  goris: {
    air: [EVN()],
  },
  dilijan: {
    air: [EVN()],
    bus: [['Northern Bus Station Yerevan', '예레반 북부 버스터미널', '예레반 · 딜리잔행 미니버스 출발|Yerevan · minibuses to Dilijan leave from here']],
  },

  // —— az ——
  baku: {
    air: [['Baku Heydar Aliyev (GYD)', '헤이다르 알리예프 공항 (GYD)']],
    rail: [['Bakı Dəmir Yolu Vağzalı', '바쿠 중앙역']],
    bus: [['Bakı Beynəlxalq Avtovağzalı', '바쿠 국제 버스터미널']],
  },
  sheki: {
    air: [GYD(), ['Gabala (GBB)', '가발라 공항 (GBB)', '가발라|Gabala']],
    rail: [['Şəki', '셰키역', '시내에서 멀리 떨어짐|far from the town centre']],
    bus: [['Şəki Avtovağzalı', '셰키 버스터미널']],
  },
  gabala: {
    air: [['Gabala (GBB)', '가발라 공항 (GBB)'], GYD()],
    rail: [['Qəbələ', '가발라역']],
    bus: [['Qəbələ Avtovağzalı', '가발라 버스터미널']],
  },

  quba: {
    air: [GYD()],
    bus: [['Quba Avtovağzalı', '구바 버스터미널']],
  },
  shamakhi: {
    air: [GYD()],
    bus: [['Şamaxı Avtovağzalı', '샤마흐 버스터미널']],
  },
  lahij: {
    air: [GYD(), ['Gabala (GBB)', '가발라 공항 (GBB)', '가발라|Gabala']],
  },
  qakh: {
    air: [['Gabala (GBB)', '가발라 공항 (GBB)', '가발라|Gabala'], GYD()],
    bus: [['Qax Avtovağzalı', '카흐 버스터미널']],
  },
  ganja: {
    air: [['Ganja (GNJ)', '간자 공항 (GNJ)'], GYD()],
    rail: [['Gəncə', '간자역']],
    bus: [['Gəncə Avtovağzalı', '간자 버스터미널']],
  },
  lankaran: {
    air: [['Lankaran (LLK)', '랑케란 공항 (LLK)'], GYD()],
    rail: [['Lənkəran', '랑케란역']],
    bus: [['Lənkəran Avtovağzalı', '랑케란 버스터미널']],
  },
  // —— ua ——
  kyiv: {
    air: [['Kyiv Boryspil (KBP)', '키이우 보리스필 공항 (KBP)', SUSPENDED]],
    rail: [['Kyiv-Pasazhyrskyi', '키이우 여객역']],
    bus: [['Kyiv Central Bus Station', '키이우 중앙 버스터미널']],
  },
  lviv: {
    air: [['Lviv Danylo Halytskyi (LWO)', '리비우 공항 (LWO)', SUSPENDED]],
    rail: [['Lviv', '리비우역']],
    bus: [['Lviv Bus Station (Stryiska)', '리비우 버스터미널 (스트리스카)']],
  },
  odesa: {
    air: [['Odesa (ODS)', '오데사 공항 (ODS)', SUSPENDED]],
    rail: [['Odesa-Holovna', '오데사 중앙역']],
    bus: [['Odesa Central Bus Station', '오데사 중앙 버스터미널']],
  },

  // —— md ——
  chisinau: {
    air: [['Chișinău Eugen Doga (RMO)', '키시너우 공항 (RMO)']],
    rail: [['Chișinău', '키시너우역']],
    bus: [
      ['Gara Centrală', '키시너우 중앙 버스터미널'],
      ['Gara de Nord', '키시너우 북부 버스터미널'],
    ],
  },
  'orheiul-vechi': {
    air: [RMO()],
    bus: [['Gara Centrală Chișinău', '키시너우 중앙 버스터미널', '키시너우 · 미니버스 출발|Chișinău · minibuses leave from here']],
  },
  soroca: {
    air: [RMO()],
    bus: [['Gara Auto Soroca', '소로카 버스터미널']],
  },
  saharna: {
    air: [RMO()],
    bus: [['Gara Auto Rezina', '레지나 버스터미널', '사하르나까지 택시 약 15분|about 15 min by taxi to Saharna']],
  },
  purcari: {
    air: [RMO()],
    bus: [['Gara Auto Ștefan Vodă', '슈테판 보더 버스터미널']],
  },
  comrat: {
    air: [RMO()],
    bus: [['Gara Auto Comrat', '코므라트 버스터미널']],
  },
  // —— im, je, gg (Crown Dependencies) ——
  douglas: {
    air: [['Isle of Man (IOM)', '맨섬 공항 (IOM)', '캐슬타운 옆 로널즈웨이|Ronaldsway, by Castletown']],
    rail: [
      ['Douglas Railway Station', '더글러스역', '증기 철도 · 캐슬타운행|steam railway to Castletown'],
      ['Derby Castle', '더비 캐슬역', '전기 철도 · 락시·램지행|electric railway to Laxey and Ramsey'],
    ],
    port: [['Douglas Sea Terminal', '더글러스 여객선 터미널', '영국·아일랜드행 배|ferries to Britain and Ireland']],
  },
  castletown: {
    air: [['Isle of Man (IOM)', '맨섬 공항 (IOM)']],
    rail: [['Castletown', '캐슬타운역', '증기 철도 · 더글러스행|steam railway to Douglas']],
  },
  laxey: {
    air: [['Isle of Man (IOM)', '맨섬 공항 (IOM)', '캐슬타운 옆 로널즈웨이|Ronaldsway, by Castletown']],
    rail: [['Laxey', '락시역', '전기 철도·스나펠 산악철도|electric railway and Snaefell Mountain Railway']],
  },
  ramsey: {
    air: [['Isle of Man (IOM)', '맨섬 공항 (IOM)', '캐슬타운 옆 로널즈웨이|Ronaldsway, by Castletown']],
    rail: [['Ramsey', '램지역', '맨크스 전기 철도 종점|Manx Electric Railway terminus']],
  },
  'port-erin': {
    air: [['Isle of Man (IOM)', '맨섬 공항 (IOM)', '캐슬타운 옆 로널즈웨이|Ronaldsway, by Castletown']],
    rail: [['Port Erin', '포트에린역', '증기 철도 종점|steam railway terminus']],
  },
  peel: {
    air: [['Isle of Man (IOM)', '맨섬 공항 (IOM)', '캐슬타운 옆|by Castletown']],
  },
  'st-helier': {
    air: [['Jersey (JER)', '저지 공항 (JER)']],
    bus: [['Liberation Station', '리버레이션 버스터미널', '섬 안 버스|island buses']],
    port: [['Elizabeth Harbour', '엘리자베스 항구', '건지·영국·프랑스행 배|ferries to Guernsey, Britain and France']],
  },
  gorey: {
    air: [['Jersey (JER)', '저지 공항 (JER)', '세인트헬리어 쪽|towards St Helier']],
  },
  'st-aubin': {
    air: [['Jersey (JER)', '저지 공항 (JER)']],
    port: [['Elizabeth Harbour', '엘리자베스 항구', '세인트헬리어 · 건지·영국·프랑스행 배|St Helier · ferries to Guernsey, Britain and France']],
  },
  'st-brelade': {
    air: [['Jersey (JER)', '저지 공항 (JER)']],
  },
  'st-ouen': {
    air: [['Jersey (JER)', '저지 공항 (JER)']],
  },
  'st-peter-port': {
    air: [['Guernsey (GCI)', '건지 공항 (GCI)']],
    port: [['St Peter Port Harbour', '세인트피터포트 항구', '저지·영국·프랑스·사크섬행 배|ferries to Jersey, Britain, France and Sark']],
  },
  herm: {
    air: [['Guernsey (GCI)', '건지 공항 (GCI)', '험섬엔 공항 없음 · 세인트피터포트에서 배|no airport on Herm · boat from St Peter Port']],
    port: [['Herm Harbour', '험 항구', '세인트피터포트행 배|boats to St Peter Port']],
  },
  alderney: {
    air: [['Alderney (ACI)', '올더니 공항 (ACI)', '건지 등에서 비행기|flights from Guernsey and elsewhere']],
    port: [['Braye Harbour', '브레이 항구', '건지·프랑스행 여름 배|summer boats to Guernsey and France']],
  },
  sark: {
    air: [['Guernsey (GCI)', '건지 공항 (GCI)', '사크섬엔 공항 없음 · 세인트피터포트에서 배|no airport on Sark · boat from St Peter Port']],
  },
  // —— fo, gl ——
  torshavn: {
    air: [['Vágar (FAE)', '바가르 공항 (FAE)', '바가르섬 · 해저 터널로 연결|on Vágar, linked by undersea tunnel']],
    bus: [['Farstøðin', '파르스퇴딘 터미널', '버스·여객선 터미널|bus and ferry terminal']],
    port: [['Tórshavn ferry terminal', '토르스하운 여객선 터미널', '덴마크·아이슬란드행 노르뇌라호|Norröna to Denmark and Iceland']],
  },
  vagar: {
    air: [['Vágar (FAE)', '바가르 공항 (FAE)']],
    port: [['Sørvágur', '쇠르바구르 선착장', '미키네스섬행 배|boat to Mykines']],
  },
  eysturoy: {
    air: [['Vágar (FAE)', '바가르 공항 (FAE)', '바가르섬|on Vágar']],
  },
  klaksvik: {
    air: [['Vágar (FAE)', '바가르 공항 (FAE)', '바가르섬|on Vágar']],
    bus: [['Klaksvík', '클락스비크 버스 정류장', '토르스하운행 400번|route 400 to Tórshavn']],
  },
  sandoy: {
    air: [['Vágar (FAE)', '바가르 공항 (FAE)', '바가르섬|on Vágar']],
  },
  suduroy: {
    air: [['Vágar (FAE)', '바가르 공항 (FAE)', '바가르섬|on Vágar']],
    port: [['Krambatangi', '크람바탕기 페리 항구', '토르스하운행 스미릴호 · 약 2시간|Smyril to Tórshavn · about 2 hours']],
  },
  nuuk: {
    air: [['Nuuk (GOH)', '누크 공항 (GOH)', '그린란드엔 도시 사이 도로 없음|no roads between towns in Greenland']],
  },
  ilulissat: {
    air: [['Ilulissat (JAV)', '일룰리사트 공항 (JAV)']],
  },
  kangerlussuaq: {
    air: [['Kangerlussuaq (SFJ)', '캉에를루수아크 공항 (SFJ)']],
  },
  sisimiut: {
    air: [['Sisimiut (JHS)', '시시미우트 공항 (JHS)', '누크 경유 유럽행|to Europe via Nuuk']],
    port: [['Sisimiut', '시시미우트 항구', '연중 얼지 않는 가장 북쪽 항구|northernmost year-round ice-free port']],
  },
  qaqortoq: {
    air: [['Qaqortoq (JJU)', '카코르토크 공항 (JJU)', '2026년 개항 · 국내선·아이슬란드|opened 2026 · domestic and Iceland']],
    port: [['Qaqortoq', '카코르토크 항구', '아크틱 우미아크 연안 여객선|Arctic Umiaq coastal ferry']],
  },
  tasiilaq: {
    air: [['Kulusuk (KUS)', '쿨루수크 공항 (KUS)', '헬리콥터로 24km · 누크·아이슬란드행|24 km by helicopter · flights to Nuuk and Iceland']],
  },
  // —— ru ——
  moscow: {
    air: [
      ['Sheremetyevo (SVO)', '셰레메티예보 공항 (SVO)'],
      ['Vnukovo (VKO)', '브누코보 공항 (VKO)'],
      ['Domodedovo (DME)', '도모데도보 공항 (DME)'],
    ],
    rail: [
      ['Leningradsky', '레닌그라드역', '상트페테르부르크행|to St Petersburg'],
      ['Kazansky', '카잔역', '카잔행|to Kazan'],
      ['Yaroslavsky', '야로슬라블역', '시베리아 횡단철도 출발역|Trans-Siberian departures'],
    ],
  },
  'saint-petersburg': {
    air: [['Pulkovo (LED)', '풀코보 공항 (LED)']],
    rail: [
      ['Moskovsky', '모스크바역', '모스크바행|to Moscow'],
      ['Finlyandsky', '핀란드역'],
    ],
  },
  kazan: {
    air: [['Kazan (KZN)', '카잔 공항 (KZN)']],
    rail: [['Kazan-Passazhirskaya', '카잔 여객역']],
  },
  suzdal: {
    rail: [['Vladimir', '블라디미르역', '수즈달엔 철도 없음 · 블라디미르에서 버스|no railway in Suzdal · bus from Vladimir']],
    bus: [['Avtovokzal Suzdal', '수즈달 버스터미널']],
  },
  vladivostok: {
    air: [['Vladivostok (VVO)', '블라디보스토크 공항 (VVO)', '아르툠 · 한국 직항 없음|Artyom · no direct flights from Korea']],
    rail: [['Vladivostok', '블라디보스토크역', '시베리아 횡단철도 종착역|Trans-Siberian terminus']],
    port: [['Vladivostok Sea Terminal', '블라디보스토크 여객선 터미널', '동해항행 배|ferry to Donghae']],
  },
  khabarovsk: {
    air: [['Khabarovsk (KHV)', '하바롭스크 공항 (KHV)']],
    rail: [['Khabarovsk-1', '하바롭스크-1역', '시베리아 횡단철도|Trans-Siberian']],
  },
  irkutsk: {
    air: [['Irkutsk (IKT)', '이르쿠츠크 공항 (IKT)']],
    rail: [['Irkutsk-Passazhirsky', '이르쿠츠크 여객역', '시베리아 횡단철도|Trans-Siberian']],
  },
  // —— by ——
  minsk: {
    air: [['Minsk National (MSQ)', '민스크 국제공항 (MSQ)', '무비자 입국은 이 공항으로만|the only visa-free entry point']],
    rail: [['Minsk-Passazhirsky', '민스크 여객역']],
    bus: [['Central bus station', '민스크 중앙 버스터미널']],
  },
  mir: {
    air: [['Minsk National (MSQ)', '민스크 국제공항 (MSQ)', '민스크|Minsk']],
  },
  nesvizh: {
    air: [['Minsk National (MSQ)', '민스크 국제공항 (MSQ)', '민스크|Minsk']],
  },
  grodno: {
    air: [['Minsk National (MSQ)', '민스크 국제공항 (MSQ)', '민스크|Minsk']],
    rail: [['Hrodna', '그로드노역']],
  },
  // —— xc: arrive through the south (Korean Foreign Ministry advice) ——
  'north-nicosia': {
    air: [
      ['Larnaca (LCA)', '라르나카 공항 (LCA)', '남쪽 키프로스 공화국 · 외교부 권고 입국 경로|in the Republic of Cyprus · the entry route Korea advises'],
    ],
  },
  kyrenia: {
    air: [['Larnaca (LCA)', '라르나카 공항 (LCA)', '남쪽 키프로스 공화국|in the Republic of Cyprus']],
  },
  famagusta: {
    air: [['Larnaca (LCA)', '라르나카 공항 (LCA)', '남쪽 키프로스 공화국|in the Republic of Cyprus']],
  },
}
