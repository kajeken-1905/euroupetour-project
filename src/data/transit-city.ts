// City transit, kept apart from the country part (transit.ts) so the country screen does not load it.
import type { CityTransit } from '../types'
import { ta } from './transit-apps'

export const cityTransitById: Record<string, CityTransit> = {
  // —— fr ——
  paris: {
    modes: ['metro', 'tram', 'bus', 'train', 'rideshare', 'taxi', 'bike', 'walk'],
    airportToCity: {
      ko: 'CDG: RER B 또는 Roissybus. ORY: Orlyval+RER/Metro. 택시 고정요금 구간 있음.',
      en: 'CDG: RER B or Roissybus. ORY: Orlyval + RER/metro. Flat-rate taxis available.',
    },
    howTo: {
      ko: 'Navigo Easy / Paris Visite. 메트로·RER·버스 환승. Citymapper·Bonjour RATP가 편합니다.',
      en: 'Navigo Easy or Paris Visite. Metro/RER/bus transfers. Citymapper and Bonjour RATP help.',
    },
    apps: [
      ta('bonjour-ratp', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('citymapper'),
      ta('idfm', { ko: '일드프랑스 모빌리테', en: 'Île-de-France Mobilités' }),
      ta('bolt'),
      ta('free-now', { ko: '면허 택시', en: 'Licensed taxis' }),
      ta('uber'),
    ],
    tip: {
      ko: '성수기 메트로는 혼잡합니다. 박물관 구간은 일찍 이동하세요.',
      en: 'Metro packs in peak season—travel early around museum areas.',
    },
  },
  lyon: {
    modes: ['metro', 'bus', 'tram', 'train', 'rideshare', 'taxi', 'walk'],
    airportToCity: {
      ko: '공항에서 시내까지 공항버스·기차·택시(또는 라이드앱)를 이용하세요. Lyon 도심까지 보통 20–60분입니다.',
      en: 'Airport bus, train, or taxi/ride-hail into Lyon—usually 20–60 minutes to the centre.',
    },
    howTo: {
      ko: 'Lyon: 메트로·트램·버스로 주요 지역을 이동합니다. 교통권·앱 티켓을 쓰세요.',
      en: 'In Lyon, metro/tram/bus cover main areas—use a city pass or app tickets.',
    },
    apps: [
      ta('tcl', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('sncf'),
      ta('citymapper'),
      ta('bolt'),
      ta('free-now', { ko: '면허 택시', en: 'Licensed taxis' }),
      ta('uber'),
    ],
  },
  marseille: {
    modes: ['metro', 'bus', 'tram', 'train', 'rideshare', 'taxi', 'walk'],
    airportToCity: {
      ko: '공항에서 시내까지 공항버스·기차·택시(또는 라이드앱)를 이용하세요. Marseille 도심까지 보통 20–60분입니다.',
      en: 'Airport bus, train, or taxi/ride-hail into Marseille—usually 20–60 minutes to the centre.',
    },
    howTo: {
      ko: 'Marseille: 메트로·트램·버스로 주요 지역을 이동합니다. 교통권·앱 티켓을 쓰세요.',
      en: 'In Marseille, metro/tram/bus cover main areas—use a city pass or app tickets.',
    },
    apps: [
      ta('rtm', { ko: '노선·실시간', en: 'Routes, live times' }),
      ta('sncf'),
      ta('citymapper'),
      ta('bolt'),
      ta('free-now', { ko: '면허 택시', en: 'Licensed taxis' }),
      ta('uber'),
    ],
  },
  nice: {
    modes: ['tram', 'bus', 'train', 'rideshare', 'taxi', 'walk'],
    airportToCity: {
      ko: '공항에서 시내까지 공항버스·기차·택시(또는 라이드앱)를 이용하세요. Nice 도심까지 보통 20–60분입니다.',
      en: 'Airport bus, train, or taxi/ride-hail into Nice—usually 20–60 minutes to the centre.',
    },
    howTo: {
      ko: 'Nice: 트램·버스가 중심입니다. 구시가는 도보가 편할 때가 많습니다.',
      en: 'Nice centres on trams and buses; the old town is often best on foot.',
    },
    apps: [
      ta('lignes-azur', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('sncf'),
      ta('bolt'),
      ta('uber'),
    ],
  },
  bordeaux: {
    modes: ['tram', 'bus', 'train', 'rideshare', 'taxi', 'walk', 'bike'],
    howTo: {
      ko: 'Bordeaux: 트램·버스가 중심입니다. 구시가는 도보가 편할 때가 많습니다.',
      en: 'Bordeaux centres on trams and buses; the old town is often best on foot.',
    },
    apps: [
      ta('tbm', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('sncf'),
      ta('citymapper'),
      ta('bolt'),
      ta('free-now', { ko: '면허 택시', en: 'Licensed taxis' }),
      ta('uber'),
    ],
  },
  colmar: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 근교 와인 마을은 역 앞에서 버스로 갑니다.',
      en: 'Walk the old town; buses from the station serve the wine villages.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  strasbourg: {
    modes: ['tram', 'bus', 'train', 'rideshare', 'taxi', 'walk'],
    howTo: {
      ko: 'Strasbourg: 트램·버스가 중심입니다. 구시가는 도보가 편할 때가 많습니다.',
      en: 'Strasbourg centres on trams and buses; the old town is often best on foot.',
    },
    apps: [
      ta('cts', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('sncf'),
      ta('citymapper'),
      ta('bolt'),
      ta('uber'),
    ],
  },
  annecy: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Annecy: 기차역·시내버스로 접근합니다. 구시가·명소는 도보·짧은 택시.',
      en: 'Reach Annecy by rail and local buses; walk or take short taxis for sights.',
    },
    apps: [
      ta('sibra', { ko: '표 구매', en: 'Tickets' }),
      ta('sncf'),
      ta('bolt'),
    ],
  },
  avignon: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Avignon: 기차역·시내버스로 접근합니다. 구시가·명소는 도보·짧은 택시.',
      en: 'Reach Avignon by rail and local buses; walk or take short taxis for sights.',
    },
    apps: [
      ta('orizo', { ko: '노선·실시간', en: 'Routes, live times' }),
      ta('sncf'),
      ta('uber'),
    ],
  },
  'aix-en-provence': {
    modes: ['bus', 'train', 'taxi', 'walk'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 시내 버스와 마르세유행 50번 급행버스는 메트로폴 교통망이고, TGV역은 시내에서 40번 셔틀버스로 갑니다.',
      en: 'Walk the old town. City buses and the express bus 50 to Marseille belong to the metropole network; shuttle bus 40 runs to the TGV station.',
    },
    apps: [
      ta('la-metropole-mobilite', { ko: '노선·실시간·표', en: 'Routes, live times, tickets' }),
      ta('sncf'),
    ],
  },
  'saint-tropez': {
    modes: ['bus', 'ferry', 'taxi', 'walk'],
    howTo: {
      ko: '마을 안은 걸어서 다닙니다. 기차역이 없어 생라파엘에서 지역 버스(Zou!)나 배로 오고, 해변은 버스·택시로 갑니다.',
      en: 'Walk the village. There is no railway: come by regional Zou! bus or boat from Saint-Raphaël, and reach the beaches by bus or taxi.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  antibes: {
    modes: ['bus', 'train', 'taxi', 'walk'],
    howTo: {
      ko: '구시가와 항구는 걸어서 다닙니다. 캅 당티브와 쥐앙레팽은 시내버스나 기차로 갑니다.',
      en: 'Walk the old town and harbour; take city buses or the train to the Cap d’Antibes and Juan-les-Pins.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  grasse: {
    modes: ['bus', 'train', 'taxi', 'walk'],
    howTo: {
      ko: '구시가는 걸어서 다니지만 오르막이 많습니다. 기차역에서 구시가까지는 언덕길이나 시내버스로 갑니다.',
      en: 'Walk the old town, with plenty of climbing; from the station, walk up or take a city bus.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  'saint-paul-de-vence': {
    modes: ['bus', 'train', 'taxi', 'walk'],
    howTo: {
      ko: '마을 안은 걸어서만 다닙니다. 니스 직행 400번 버스는 없어졌고, 카뉴쉬르메르역에서 Zou! 655번 버스(약 30분)로 옵니다. 같은 버스가 방스의 로사리오 성당까지 이어집니다. 니스 버스표는 쓸 수 없어 기사에게 따로 삽니다.',
      en: 'The village is on foot only. The direct bus 400 from Nice has gone; take Zou! bus 655 from Cagnes-sur-Mer station (about 30 min), which continues to Vence for the Rosary Chapel. Nice bus tickets are not valid, so buy one from the driver.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  eze: {
    modes: ['bus', 'train', 'walk'],
    howTo: {
      ko: '마을은 걸어서만 다닙니다. 니스에서 버스로 마을까지 바로 오거나, 기차로 바닷가 에즈역에 내려 버스나 니체의 길로 올라옵니다.',
      en: 'The village is on foot only. Take the bus from Nice straight up, or the train to Èze station on the coast and then a bus or the Nietzsche path.',
    },
    apps: [
      ta('lignes-azur', { ko: "버스 노선·실시간", en: "Bus routes, live times" }),
      ta('sncf'),
    ],
  },
  menton: {
    modes: ['bus', 'train', 'walk'],
    howTo: {
      ko: '구시가와 해변은 걸어서 다닙니다. 니스·모나코·이탈리아 벤티밀리아는 해안 기차로 이어집니다.',
      en: 'Walk the old town and seafront; the coastal railway links Nice, Monaco and Ventimiglia in Italy.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  arles: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 카마르그는 차를 빌리거나 투어로 가는 편이 편합니다.',
      en: 'Walk the old town; for the Camargue a car or a tour is easiest.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  'les-baux-de-provence': {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '마을 안은 걸어서 다닙니다. 대중교통이 드물어 아를이나 아비뇽에서 차나 투어로 오는 편이 편합니다.',
      en: 'Walk around the village; public transport is sparse, so come by car or on a tour from Arles or Avignon.',
    },
    apps: [
    ],
  },
  gordes: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '마을 안은 걸어서 다닙니다. 수도원과 주변 마을은 대중교통이 거의 없어 차나 투어로 갑니다.',
      en: 'Walk the village; the abbey and nearby villages have almost no public transport, so go by car or tour.',
    },
    apps: [
    ],
  },
  'isle-sur-la-sorgue': {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 퐁텐드보클뤼즈는 버스나 택시로 약 15분 걸립니다.',
      en: 'Walk the town; Fontaine-de-Vaucluse is about 15 minutes by bus or taxi.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  cassis: {
    modes: ['walk', 'bus', 'ferry', 'taxi'],
    howTo: {
      ko: '항구 주변은 걸어서 다닙니다. 기차역은 언덕 위에 있어 버스로 항구까지 내려갑니다.',
      en: 'Walk around the port; the station is up the hill, so take the bus down to the harbour.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  'moustiers-sainte-marie': {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '마을 안은 걸어서 다닙니다. 호수와 협곡은 대중교통이 거의 없어 차가 필요합니다.',
      en: 'Walk the village; the lake and gorge have almost no public transport, so you need a car.',
    },
    apps: [
    ],
  },
  carcassonne: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시테와 아랫마을은 걸어서 오갈 수 있습니다. 여름에는 역과 시테를 잇는 셔틀버스가 다닙니다.',
      en: 'Walk between the Cité and the lower town; in summer a shuttle bus links the station and the Cité.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  narbonne: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다.',
      en: 'Walk around the old town.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  perpignan: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 왕궁은 구시가 남쪽 언덕에 있습니다.',
      en: 'Walk the old town; the palace is on a rise at its southern edge.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  collioure: {
    modes: ['walk', 'train'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 이웃 포르방드르·바뉼스까지 지역 열차가 다닙니다.',
      en: 'Walk the village; regional trains run on to Port-Vendres and Banyuls.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  sete: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다닙니다. 생클레르산은 오르막이 가팔라 버스나 택시가 편합니다.',
      en: 'Walk the centre; Mont Saint-Clair is steep, so take a bus or taxi up.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  'aigues-mortes': {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '성벽 안은 걸어서 다닙니다. 해변은 르그로뒤루아까지 버스나 기차로 갑니다.',
      en: 'Walk inside the walls; take the bus or train to Le Grau-du-Roi for the beaches.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  nimes: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 퐁뒤가르는 버스터미널에서 지역 버스로 갑니다.',
      en: 'Walk the old town; take a regional bus from the bus station to the Pont du Gard.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  toulouse: {
    modes: ['metro', 'bus', 'tram', 'train', 'rideshare', 'taxi', 'walk'],
    howTo: {
      ko: 'Toulouse: 메트로·트램·버스로 주요 지역을 이동합니다. 교통권·앱 티켓을 쓰세요.',
      en: 'In Toulouse, metro/tram/bus cover main areas—use a city pass or app tickets.',
    },
    apps: [
      ta('tisseo', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('sncf'),
      ta('citymapper'),
      ta('bolt'),
      ta('free-now', { ko: '면허 택시', en: 'Licensed taxis' }),
      ta('uber'),
    ],
  },
  montpellier: {
    modes: ['tram', 'bus', 'train', 'rideshare', 'taxi', 'walk'],
    howTo: {
      ko: 'Montpellier: 트램·버스가 중심입니다. 구시가는 도보가 편할 때가 많습니다.',
      en: 'Montpellier centres on trams and buses; the old town is often best on foot.',
    },
    apps: [
      ta('mticket-tam', { ko: '표 구매', en: 'Tickets' }),
      ta('sncf'),
      ta('bolt'),
      ta('uber'),
    ],
  },
  dijon: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Dijon: 기차역·시내버스로 접근합니다. 구시가·명소는 도보·짧은 택시.',
      en: 'Reach Dijon by rail and local buses; walk or take short taxis for sights.',
    },
    apps: [
      ta('divia-mobilites', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('sncf'),
      ta('bolt'),
    ],
  },
  chamonix: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Chamonix: 기차·산악열차·버스·케이블카 조합이 기본입니다. 자동차 규제를 확인하세요.',
      en: 'Chamonix usually needs train, mountain rail, bus, and cableways—check car restrictions.',
    },
    apps: [
      ta('chamonix-mobilite', { ko: '시내 교통 공식 앱', en: 'Official transit app' }),
      ta('sncf'),
    ],
    tip: {
      ko: '산악·협곡 구간은 기상과 케이블카 운행을 미리 확인하세요.',
      en: 'In mountains/gorges, check weather and cableway status ahead.',
    },
  },
  // —— uk ——
  london: {
    modes: ['metro', 'bus', 'train', 'rideshare', 'taxi', 'bike', 'walk'],
    airportToCity: {
      ko: 'HIT: Elizabeth line·Heathrow Express. LGW: Gatwick Express·Thameslink. STN/LTN: 공항버스·기차.',
      en: 'LHR: Elizabeth line/Heathrow Express. LGW: Gatwick Express/Thameslink. STN/LTN: coach/rail.',
    },
    howTo: {
      ko: 'contactless/Oyster로 Tube·버스·대부분 기차. TfL Go·Citymapper 추천.',
      en: 'Contactless/Oyster for Tube, buses, most rail. TfL Go and Citymapper recommended.',
    },
    apps: [
      ta('tfl'),
      ta('citymapper'),
      ta('trainline'),
      ta('bolt'),
      ta('free-now', { ko: '면허 택시', en: 'Licensed taxis' }),
      ta('uber'),
    ],
    tip: {
      ko: '혼잡 요금·피크 요금을 피하려면 오프피크 이동이 유리합니다.',
      en: 'Off-peak travel helps avoid peak fares and crush crowds.',
    },
  },
  edinburgh: {
    modes: ['bus', 'tram', 'train', 'rideshare', 'taxi', 'walk'],
    airportToCity: {
      ko: '공항 트램으로 센터 약 30분. 버스·택시 대안.',
      en: 'Airport tram ~30 min to centre; bus/taxi too.',
    },
    howTo: {
      ko: 'Ridacard·데이틱켓. 버스·트램. 올드타운은 언덕 도보.',
      en: 'Ridacard/day tickets. Buses and trams; Old Town is hilly walking.',
    },
    apps: [
      ta('lothian', { ko: '버스·트램 표·실시간', en: 'Bus and tram tickets, live times' }),
      ta('trainline'),
      ta('bolt'),
      ta('free-now', { ko: '면허 택시', en: 'Licensed taxis' }),
      ta('uber'),
    ],
  },
  manchester: {
    modes: ['tram', 'bus', 'train', 'rideshare', 'taxi', 'walk'],
    airportToCity: {
      ko: '공항에서 시내까지 공항버스·기차·택시(또는 라이드앱)를 이용하세요. Manchester 도심까지 보통 20–60분입니다.',
      en: 'Airport bus, train, or taxi/ride-hail into Manchester—usually 20–60 minutes to the centre.',
    },
    howTo: {
      ko: 'Manchester: 트램·버스가 중심입니다. 구시가는 도보가 편할 때가 많습니다.',
      en: 'Manchester centres on trams and buses; the old town is often best on foot.',
    },
    apps: [
      ta('trainline'),
      ta('tfl'),
      ta('bolt'),
      ta('free-now', { ko: '면허 택시', en: 'Licensed taxis' }),
      ta('uber'),
    ],
  },
  bath: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Bath: 기차역·시내버스로 접근합니다. 구시가·명소는 도보·짧은 택시.',
      en: 'Reach Bath by rail and local buses; walk or take short taxis for sights.',
    },
    apps: [
      ta('trainline'),
      ta('tfl'),
      ta('bolt'),
      ta('uber'),
    ],
  },
  oxford: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Oxford: 기차역·시내버스로 접근합니다. 구시가·명소는 도보·짧은 택시.',
      en: 'Reach Oxford by rail and local buses; walk or take short taxis for sights.',
    },
    apps: [
      ta('trainline'),
      ta('tfl'),
      ta('free-now', { ko: '면허 택시', en: 'Licensed taxis' }),
      ta('uber'),
    ],
  },
  cambridge: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Cambridge: 기차역·시내버스로 접근합니다. 구시가·명소는 도보·짧은 택시.',
      en: 'Reach Cambridge by rail and local buses; walk or take short taxis for sights.',
    },
    apps: [
      ta('trainline'),
      ta('tfl'),
      ta('bolt'),
      ta('uber'),
    ],
  },
  liverpool: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Liverpool: 기차역·시내버스로 접근합니다. 구시가·명소는 도보·짧은 택시.',
      en: 'Reach Liverpool by rail and local buses; walk or take short taxis for sights.',
    },
    apps: [
      ta('trainline'),
      ta('tfl'),
      ta('bolt'),
      ta('uber'),
    ],
  },
  brighton: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Brighton: 기차역·시내버스로 접근합니다. 구시가·명소는 도보·짧은 택시.',
      en: 'Reach Brighton by rail and local buses; walk or take short taxis for sights.',
    },
    apps: [
      ta('trainline'),
      ta('tfl'),
      ta('free-now', { ko: '면허 택시', en: 'Licensed taxis' }),
      ta('uber'),
    ],
  },
  whitby: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 수도원까지는 199 계단으로 오릅니다.',
      en: 'Walk everywhere; climb the 199 Steps to the abbey.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  chester: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '구시가는 성벽 안이라 걸어서 다닙니다. 역에서 시내까지 걸어서 약 15분이고, 동물원은 버스로 갑니다.',
      en: 'The old town lies inside the walls and is walkable; about 15 min on foot from the station, and a bus to the zoo.',
    },
    apps: [
      ta('trainline'),
      ta('uber'),
    ],
  },
  york: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'York: 기차역·시내버스로 접근합니다. 구시가·명소는 도보·짧은 택시.',
      en: 'Reach York by rail and local buses; walk or take short taxis for sights.',
    },
    apps: [
      ta('trainline'),
      ta('tfl'),
      ta('uber'),
    ],
  },
  durham: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '역에서 대성당까지 걸어서 약 15분이고, 시내는 걸어서 다닙니다. 비미시는 버스로 갑니다.',
      en: 'About 15 min on foot from the station to the cathedral; walk the centre and take a bus to Beamish.',
    },
    apps: [
      ta('trainline'),
      ta('uber'),
    ],
  },
  bristol: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Bristol: 기차역·시내버스로 접근합니다. 구시가·명소는 도보·짧은 택시.',
      en: 'Reach Bristol by rail and local buses; walk or take short taxis for sights.',
    },
    apps: [
      ta('trainline'),
      ta('tfl'),
      ta('bolt'),
      ta('uber'),
    ],
  },
  // —— ie ——
  drogheda: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 계곡 유적은 차나 투어가 편합니다.',
      en: 'Walk the town; a car or tour is easiest for the valley sites.',
    },
    apps: [
    ],
  },
  wicklow: {
    modes: ['bus', 'walk', 'taxi'],
    howTo: {
      ko: '버스가 하루 몇 번뿐이라 차나 투어가 편합니다.',
      en: 'Only a few buses a day; a car or tour is easiest.',
    },
    apps: [
    ],
  },
  wexford: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 근교 명소는 차가 편합니다.',
      en: 'Walk the town; a car is easiest for the sights nearby.',
    },
    apps: [
    ],
  },
  athlone: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 클론맥노이즈는 차나 투어로 갑니다.',
      en: 'Walk the town; car or tour to Clonmacnoise.',
    },
    apps: [
    ],
  },
  waterford: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 그린웨이는 자전거를 빌립니다.',
      en: 'Walk the centre; rent a bike for the Greenway.',
    },
    apps: [
    ],
  },
  cobh: {
    modes: ['walk', 'train', 'ferry'],
    howTo: {
      ko: '작은 마을이라 걸어서 다니고, 언덕이 가파릅니다.',
      en: 'A small, steep town on foot.',
    },
    apps: [
    ],
  },
  kenmare: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '해안 드라이브는 차가 있어야 합니다.',
      en: 'You need a car for the coastal drives.',
    },
    apps: [
    ],
  },
  cashel: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '작은 마을이라 걸어서 다닙니다.',
      en: 'A small town on foot.',
    },
    apps: [
    ],
  },
  inishmore: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '자전거를 빌리거나 미니버스 투어로 섬을 돕니다.',
      en: 'Hire a bike or take a minibus tour round the island.',
    },
    apps: [
    ],
  },
  clifden: {
    modes: ['bus', 'walk', 'taxi'],
    howTo: {
      ko: '버스가 드물어 차나 투어가 편합니다.',
      en: 'Buses are infrequent; a car or tour is easiest.',
    },
    apps: [
    ],
  },
  cong: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '작은 마을이라 걸어서 다닙니다.',
      en: 'A tiny village on foot.',
    },
    apps: [
    ],
  },
  sligo: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 근교 명소는 차가 편합니다.',
      en: 'Walk the town; a car is easiest for the sights nearby.',
    },
    apps: [
    ],
  },
  letterkenny: {
    modes: ['bus', 'walk', 'taxi'],
    howTo: {
      ko: '국립공원은 차나 투어가 편합니다.',
      en: 'A car or tour is easiest for the national park.',
    },
    apps: [
    ],
  },
  donegal: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 해안은 차가 편합니다.',
      en: 'Walk the town; a car is easiest for the coast.',
    },
    apps: [
    ],
  },
  killybegs: {
    modes: ['bus', 'walk', 'taxi'],
    howTo: {
      ko: '절벽까지는 버스가 드물어 차나 투어가 편합니다.',
      en: 'Few buses go to the cliffs; a car or tour is easiest.',
    },
    apps: [
    ],
  },
  inishowen: {
    modes: ['bus', 'taxi'],
    howTo: {
      ko: '버스가 드물어 차가 있어야 편합니다.',
      en: 'Buses are sparse; a car is best.',
    },
    apps: [
    ],
  },
  dublin: {
    modes: ['bus', 'tram', 'train', 'rideshare', 'taxi', 'walk'],
    airportToCity: {
      ko: 'Aer Bus·Dublin Express 또는 택시/Uber 약 25–40분.',
      en: 'Aircoach/Dublin Express or taxi/Uber ~25–40 min.',
    },
    howTo: {
      ko: 'Leap 카드. Dublin Bus·Luas·DART. 시내 중심은 도보도 충분합니다.',
      en: 'Leap card. Dublin Bus, Luas, DART. The core is walkable.',
    },
    apps: [
      ta('tfi-live', { ko: '노선·실시간', en: 'Routes, live times' }),
      ta('irish-rail'),
      ta('bolt'),
      ta('free-now', { ko: '면허 택시', en: 'Licensed taxis' }),
      ta('uber'),
    ],
  },
  galway: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Galway: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Galway is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
      ta('tfi-live', { ko: '노선·실시간', en: 'Routes, live times' }),
      ta('irish-rail'),
      ta('free-now', { ko: '면허 택시', en: 'Licensed taxis' }),
      ta('uber'),
    ],
  },
  doolin: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을 안은 걸어서 다닙니다. 골웨이·에니스 쪽 버스가 모허 절벽을 거쳐 가고, 버렌은 차나 투어로 갑니다.',
      en: 'Walk around the village; buses towards Galway and Ennis stop at the Cliffs of Moher, and the Burren needs a car or tour.',
    },
    apps: [
      ta('tfi-live', { ko: '노선·실시간', en: 'Routes, live times' }),
    ],
  },
  cork: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Cork: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Cork is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
      ta('tfi-live', { ko: '노선·실시간', en: 'Routes, live times' }),
      ta('irish-rail'),
      ta('bolt'),
      ta('free-now', { ko: '면허 택시', en: 'Licensed taxis' }),
      ta('uber'),
    ],
  },
  kinsale: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내와 찰스 요새는 걸어서 다닙니다. 코크와 코크 공항은 버스로 잇고, 올드 헤드는 차나 택시로 갑니다.',
      en: 'Walk the town and out to Charles Fort; buses link Cork and Cork Airport, and the Old Head needs a car or taxi.',
    },
    apps: [
      ta('tfi-live', { ko: '노선·실시간', en: 'Routes, live times' }),
    ],
  },
  killarney: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Killarney: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Killarney is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
      ta('tfi-live', { ko: '노선·실시간', en: 'Routes, live times' }),
      ta('irish-rail'),
      ta('free-now', { ko: '면허 택시', en: 'Licensed taxis' }),
    ],
  },
  dingle: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다닙니다. 트럴리에서 275번 버스가 오가고, 슬레아 헤드와 코너 패스는 차나 투어로 갑니다.',
      en: 'Walk the town; bus 275 links Tralee, and the Slea Head Drive and Conor Pass need a car or tour.',
    },
    apps: [
      ta('tfi-live', { ko: '노선·실시간', en: 'Routes, live times' }),
    ],
  },
  kilkenny: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Kilkenny: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Kilkenny is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
      ta('tfi-live', { ko: '노선·실시간', en: 'Routes, live times' }),
      ta('irish-rail'),
      ta('bolt'),
      ta('free-now', { ko: '면허 택시', en: 'Licensed taxis' }),
    ],
  },
  limerick: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Limerick: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Limerick is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
      ta('tfi-live', { ko: '노선·실시간', en: 'Routes, live times' }),
      ta('irish-rail'),
      ta('free-now', { ko: '면허 택시', en: 'Licensed taxis' }),
      ta('uber'),
    ],
  },
  westport: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다닙니다. 크로 패트릭 입구는 버스나 택시로, 그린웨이는 자전거로, 아킬과 박물관은 차로 가는 편이 편합니다.',
      en: 'Walk the town; take a bus or taxi to the foot of Croagh Patrick, a bike along the Greenway, and a car to Achill and the museum.',
    },
    apps: [
      ta('tfi-live', { ko: '노선·실시간', en: 'Routes, live times' }),
      ta('irish-rail'),
    ],
  },
  // —— be ——
  brussels: {
    modes: ['metro', 'tram', 'bus', 'train', 'rideshare', 'taxi', 'walk'],
    airportToCity: {
      ko: '기차(Airport→Bruxelles) 약 20분 또는 버스.',
      en: 'Train Airport→Brussels ~20 min, or bus.',
    },
    howTo: {
      ko: 'STIB/MIVB 티켓·MOBIB. 메트로·트램. 중앙역은 장거리 환승 허브.',
      en: 'STIB/MIVB tickets/MOBIB. Metro and trams; Midi/Central are rail hubs.',
    },
    apps: [
      ta('stib', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('sncb'),
      ta('citymapper'),
      ta('bolt'),
      ta('uber'),
    ],
  },
  bruges: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Bruges: 기차역·시내버스로 접근합니다. 구시가·명소는 도보·짧은 택시.',
      en: 'Reach Bruges by rail and local buses; walk or take short taxis for sights.',
    },
    apps: [
      ta('de-lijn', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('sncb'),
      ta('bolt'),
    ],
  },
  ghent: {
    modes: ['tram', 'bus', 'train', 'rideshare', 'taxi', 'walk'],
    howTo: {
      ko: 'Ghent: 트램·버스가 중심입니다. 구시가는 도보가 편할 때가 많습니다.',
      en: 'Ghent centres on trams and buses; the old town is often best on foot.',
    },
    apps: [
      ta('de-lijn', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('sncb'),
      ta('bolt'),
      ta('uber'),
    ],
  },
  antwerp: {
    modes: ['metro', 'bus', 'tram', 'train', 'rideshare', 'taxi', 'walk'],
    howTo: {
      ko: 'Antwerp: 메트로·트램·버스로 주요 지역을 이동합니다. 교통권·앱 티켓을 쓰세요.',
      en: 'In Antwerp, metro/tram/bus cover main areas—use a city pass or app tickets.',
    },
    apps: [
      ta('de-lijn', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('sncb'),
      ta('bolt'),
      ta('uber'),
    ],
  },
  leuven: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Leuven: 기차역·시내버스로 접근합니다. 구시가·명소는 도보·짧은 택시.',
      en: 'Reach Leuven by rail and local buses; walk or take short taxis for sights.',
    },
    apps: [
      ta('de-lijn', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('sncb'),
      ta('bolt'),
      ta('uber'),
    ],
  },
  mechelen: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '역에서 흐로테 마르크트까지 걸어서 약 15분이고, 볼거리는 모두 걸어서 다닙니다.',
      en: 'About 15 min on foot from the station to the Grote Markt; every sight is walkable.',
    },
    apps: [
      ta('de-lijn', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('sncb'),
    ],
  },
  dinant: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Dinant: 기차역·시내버스로 접근합니다. 구시가·명소는 도보·짧은 택시.',
      en: 'Reach Dinant by rail and local buses; walk or take short taxis for sights.',
    },
    apps: [
      ta('sncb'),
      ta('bolt'),
    ],
  },
  waterloo: {
    modes: ['bus', 'walk', 'train'],
    howTo: {
      ko: '시내의 웰링턴 박물관에서 전장(사자의 언덕)까지 W번이나 365a번 버스로 약 15분입니다.',
      en: 'From the Wellington Museum in town to the battlefield (Lion’s Mound) is about 15 min by bus W or 365a.',
    },
    apps: [
      ta('sncb'),
    ],
  },
  ostend: {
    modes: ['walk', 'tram', 'train'],
    howTo: {
      ko: '시내와 해변은 걸어서 다니고, 해안 트램(Kusttram)이 해안 마을을 따라 달립니다.',
      en: 'Walk the centre and the beach; the Coast Tram runs along the seaside towns.',
    },
    apps: [
      ta('de-lijn', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('sncb'),
    ],
  },
  damme: {
    modes: ['walk', 'bike', 'bus'],
    howTo: {
      ko: '브뤼허와 잇는 정기 버스는 없어졌고 De Lijn 플렉스(예약제 버스)만 다닙니다. 운하 길을 따라 자전거로 오는 게 가장 편합니다.',
      en: 'The regular bus from Bruges has been withdrawn; only De Lijn Flex (on-demand bus) runs. Cycling along the canal is the easiest way.',
    },
    apps: [
      ta('de-lijn', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('sncb'),
    ],
  },
  ypres: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '시내는 걸어서 다니고, 타인 코트와 파선데일레 박물관은 90번 버스로 갑니다.',
      en: 'Walk the town; take bus 90 to Tyne Cot and the Passchendaele Museum.',
    },
    apps: [
      ta('de-lijn', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('sncb'),
    ],
  },
  kortrijk: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '시내는 걸어서 다닙니다. 역에서 흐로터 마르크트까지 걸어서 약 10분입니다.',
      en: 'Walk the centre, about 10 min from the station to the Grote Markt.',
    },
    apps: [
      ta('de-lijn', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('sncb'),
    ],
  },
  lier: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '시내는 걸어서 다닙니다. 역에서 흐로터 마르크트까지 걸어서 약 10분입니다.',
      en: 'Walk the town, about 10 min from the station to the Grote Markt.',
    },
    apps: [
      ta('de-lijn', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('sncb'),
    ],
  },
  hasselt: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '시내는 걸어서 다니고, 보크레이크는 기차로 한 정거장(약 10분)입니다.',
      en: 'Walk the centre; Bokrijk is one stop by train (about 10 min).',
    },
    apps: [
      ta('de-lijn', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('sncb'),
    ],
  },
  tongeren: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '작은 도시라 걸어서 다닙니다. 역에서 흐로터 마르크트까지 걸어서 약 10분입니다.',
      en: 'A small town to walk, about 10 min from the station to the Grote Markt.',
    },
    apps: [
      ta('de-lijn', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('sncb'),
    ],
  },
  mons: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '시내는 걸어서 다닙니다. 역에서 그랑플라스까지 언덕을 올라 걸어서 약 15분입니다.',
      en: 'Walk the centre; the Grand-Place is about 15 min uphill from the station.',
    },
    apps: [
      ta('sncb'),
    ],
  },
  tournai: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '시내는 걸어서 다닙니다. 역에서 그랑플라스까지 걸어서 약 15분입니다.',
      en: 'Walk the centre, about 15 min from the station to the Grand-Place.',
    },
    apps: [
      ta('sncb'),
    ],
  },
  namur: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '구시가는 걸어서 다니고, 성채는 케이블카나 걸어서 오릅니다.',
      en: 'Walk the old town; reach the citadel by cable car or on foot.',
    },
    apps: [
      ta('sncb'),
    ],
  },
  'han-sur-lesse': {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '작은 마을이라 걸어서 다닙니다. 로슈포르제멜역에서 29번 버스로 옵니다.',
      en: 'A small village to walk; come by bus 29 from Rochefort-Jemelle station.',
    },
    apps: [
      ta('sncb'),
    ],
  },
  liege: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '구시가는 걸어서 다니고, 기유맹역과 시내 사이는 버스로 다닙니다.',
      en: 'Walk the old town; take a bus between Guillemins station and the centre.',
    },
    apps: [
      ta('sncb'),
    ],
  },
  spa: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '시내는 걸어서 다니고, 언덕 위 온천까지는 버스나 택시로 갑니다.',
      en: 'Walk the town; take a bus or taxi up to the baths on the hill.',
    },
    apps: [
      ta('sncb'),
    ],
  },
  durbuy: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '작은 마을이라 걸어서 다닙니다. 바르보역에서 99번 버스로 옵니다.',
      en: 'A tiny town to walk; come by bus 99 from Barvaux station.',
    },
    apps: [
      ta('sncb'),
    ],
  },
  'la-roche-en-ardenne': {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '작은 도시라 걸어서 다닙니다. 마를루아역에서 15번 버스로 옵니다.',
      en: 'A small town to walk; come by bus 15 from Marloie station.',
    },
    apps: [
      ta('sncb'),
    ],
  },
  bastogne: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '시내는 걸어서 다니고, 전쟁 박물관과 기념비는 시내에서 북동쪽으로 약 2km입니다.',
      en: 'Walk the town; the war museum and the monument are about 2 km north-east of the centre.',
    },
    apps: [
      ta('sncb'),
    ],
  },
  bouillon: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '작은 도시라 걸어서 다닙니다. 리브라몽역에서 8번 버스로 옵니다.',
      en: 'A small town to walk; come by bus 8 from Libramont station.',
    },
    apps: [
      ta('sncb'),
    ],
  },
  // —— nl ——
  amsterdam: {
    modes: ['tram', 'bus', 'metro', 'train', 'ferry', 'bike', 'rideshare', 'taxi', 'walk'],
    airportToCity: {
      ko: '기차로 Centraal 약 15–20분. 버스·택시 대안.',
      en: 'Train to Centraal ~15–20 min; bus/taxi also fine.',
    },
    howTo: {
      ko: 'GVB 데이틱켓·OV-chipkaart. 트램이 시내 핵심. 자전거는 규칙과 주차에 주의.',
      en: 'GVB day ticket or OV-chipkaart. Trams are central; bikes need careful parking and rules.',
    },
    apps: [
      ta('gvb', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('9292', { ko: '전국 길찾기·표', en: 'Nationwide routes and tickets' }),
      ta('ns'),
      ta('citymapper'),
      ta('bolt'),
      ta('uber'),
    ],
    tip: {
      ko: '운하 지역은 도보·트램이 편하고, 차는 비추천입니다.',
      en: 'Canal belt is best on foot/tram—skip driving.',
    },
  },
  rotterdam: {
    modes: ['metro', 'bus', 'tram', 'train', 'rideshare', 'taxi', 'walk'],
    howTo: {
      ko: 'Rotterdam: 메트로·트램·버스로 주요 지역을 이동합니다. 교통권·앱 티켓을 쓰세요.',
      en: 'In Rotterdam, metro/tram/bus cover main areas—use a city pass or app tickets.',
    },
    apps: [
      ta('ret', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('9292', { ko: '전국 길찾기·표', en: 'Nationwide routes and tickets' }),
      ta('ns'),
      ta('citymapper'),
      ta('bolt'),
      ta('uber'),
    ],
  },
  'the-hague': {
    modes: ['tram', 'bus', 'train', 'rideshare', 'taxi', 'walk'],
    howTo: {
      ko: 'The Hague: 트램·버스가 중심입니다. 구시가는 도보가 편할 때가 많습니다.',
      en: 'The Hague centres on trams and buses; the old town is often best on foot.',
    },
    apps: [
      ta('htm', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('9292', { ko: '전국 길찾기·표', en: 'Nationwide routes and tickets' }),
      ta('ns'),
      ta('citymapper'),
      ta('bolt'),
    ],
  },
  utrecht: {
    modes: ['tram', 'bus', 'train', 'rideshare', 'taxi', 'walk', 'bike'],
    howTo: {
      ko: 'Utrecht: 트램·버스가 중심입니다. 구시가는 도보가 편할 때가 많습니다.',
      en: 'Utrecht centres on trams and buses; the old town is often best on foot.',
    },
    apps: [
      ta('9292', { ko: '전국 길찾기·표', en: 'Nationwide routes and tickets' }),
      ta('ns'),
      ta('citymapper'),
      ta('bolt'),
    ],
  },
  haarlem: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Haarlem: 기차역·시내버스로 접근합니다. 구시가·명소는 도보·짧은 택시.',
      en: 'Reach Haarlem by rail and local buses; walk or take short taxis for sights.',
    },
    apps: [
      ta('9292', { ko: '전국 길찾기·표', en: 'Nationwide routes and tickets' }),
      ta('ns'),
      ta('citymapper'),
    ],
  },
  delft: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Delft: 기차역·시내버스로 접근합니다. 구시가·명소는 도보·짧은 택시.',
      en: 'Reach Delft by rail and local buses; walk or take short taxis for sights.',
    },
    apps: [
      ta('9292', { ko: '전국 길찾기·표', en: 'Nationwide routes and tickets' }),
      ta('ns'),
      ta('citymapper'),
    ],
  },
  maastricht: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Maastricht: 기차역·시내버스로 접근합니다. 구시가·명소는 도보·짧은 택시.',
      en: 'Reach Maastricht by rail and local buses; walk or take short taxis for sights.',
    },
    apps: [
      ta('9292', { ko: '전국 길찾기·표', en: 'Nationwide routes and tickets' }),
      ta('ns'),
    ],
  },
  zaandam: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '잔담역 주변은 걸어서 다니고, 잔세스칸스는 코흐잔데이크역에서 걷거나 버스로 갑니다.',
      en: 'Walk around Zaandam station; reach the Zaanse Schans on foot from Koog-Zaandijk station or by bus.',
    },
    apps: [
      ta('9292', { ko: '전국 길찾기·표', en: 'Nationwide routes and tickets' }),
      ta('ns'),
    ],
  },
  volendam: {
    modes: ['walk', 'bus', 'ferry'],
    howTo: {
      ko: '마을은 걸어서 다니고, 마르컨은 배로, 에담은 버스로 갑니다.',
      en: 'Walk the town; take the boat to Marken and a bus to Edam.',
    },
    apps: [
      ta('9292', { ko: '전국 길찾기·표', en: 'Nationwide routes and tickets' }),
      ta('ns'),
    ],
  },
  alkmaar: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '역에서 구시가까지 걸어서 약 10분이고, 시내는 걸어서 다닙니다.',
      en: 'The old town is about a 10-minute walk from the station; walk everywhere.',
    },
    apps: [
      ta('9292', { ko: '전국 길찾기·표', en: 'Nationwide routes and tickets' }),
      ta('ns'),
    ],
  },
  hoorn: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 증기 기관차는 역 옆에서 떠납니다.',
      en: 'Walk the old town; the steam tram leaves from beside the station.',
    },
    apps: [
      ta('9292', { ko: '전국 길찾기·표', en: 'Nationwide routes and tickets' }),
      ta('ns'),
    ],
  },
  enkhuizen: {
    modes: ['walk', 'train', 'ferry'],
    howTo: {
      ko: '시내는 걸어서 다닙니다. 박물관 야외 마을엔 봄~가을 박물관 배가 다닙니다.',
      en: 'Walk the town; from spring to autumn the museum ferry runs to the open-air village.',
    },
    apps: [
      ta('9292', { ko: '전국 길찾기·표', en: 'Nationwide routes and tickets' }),
      ta('ns'),
    ],
  },
  texel: {
    modes: ['bus', 'ferry', 'walk'],
    howTo: {
      ko: '덴헬더르역에서 버스로 TESO 선착장에 가서 페리를 탑니다. 섬 안은 버스로 다닙니다.',
      en: 'Take a bus from Den Helder station to the TESO ferry; get around the island by bus.',
    },
    apps: [
      ta('9292', { ko: '전국 길찾기·표', en: 'Nationwide routes and tickets' }),
      ta('ns'),
    ],
  },
  gouda: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '역에서 마르크트 광장까지 걸어서 약 10분이고, 시내는 걸어서 다닙니다.',
      en: 'The Markt is about a 10-minute walk from the station; walk everywhere.',
    },
    apps: [
      ta('9292', { ko: '전국 길찾기·표', en: 'Nationwide routes and tickets' }),
      ta('ns'),
    ],
  },
  dordrecht: {
    modes: ['walk', 'bus', 'train', 'ferry'],
    howTo: {
      ko: '시내는 걸어서 다니고, 로테르담과는 기차나 워터버스로 오갑니다.',
      en: 'Walk the centre; travel to Rotterdam by train or waterbus.',
    },
    apps: [
      ta('9292', { ko: '전국 길찾기·표', en: 'Nationwide routes and tickets' }),
      ta('ns'),
    ],
  },
  kinderdijk: {
    modes: ['bus', 'walk', 'ferry'],
    howTo: {
      ko: '로테르담에서 버스나 워터버스로 오고, 풍차 사이는 걸어서 다닙니다.',
      en: 'Come from Rotterdam by bus or waterbus and walk between the mills.',
    },
    apps: [
      ta('9292', { ko: '전국 길찾기·표', en: 'Nationwide routes and tickets' }),
      ta('ns'),
    ],
  },
  groningen: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '구시가는 걸어서 다니고, 역에서 그로터 마르크트까지 걸어서 약 15분입니다. 자전거 도시라 자전거를 빌려도 좋습니다.',
      en: 'Walk the old centre, about 15 min from the station to the Grote Markt; it is a cycling city, so a hired bike works well.',
    },
    apps: [
      ta('9292', { ko: '전국 길찾기·표', en: 'Nationwide routes and tickets' }),
      ta('ns'),
    ],
  },
  leeuwarden: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '역에서 구시가까지 걸어서 약 10분이고, 시내는 걸어서 다닙니다.',
      en: 'The old centre is about a 10-minute walk from the station; walk everywhere.',
    },
    apps: [
      ta('9292', { ko: '전국 길찾기·표', en: 'Nationwide routes and tickets' }),
      ta('ns'),
    ],
  },
  zwolle: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '역에서 구시가까지 걸어서 약 10분이고, 시내는 걸어서 다닙니다.',
      en: 'The old town is about a 10-minute walk from the station; walk everywhere.',
    },
    apps: [
      ta('9292', { ko: '전국 길찾기·표', en: 'Nationwide routes and tickets' }),
      ta('ns'),
    ],
  },
  deventer: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '역에서 브링크 광장까지 걸어서 약 10분이고, 시내는 걸어서 다닙니다.',
      en: 'The Brink is about a 10-minute walk from the station; walk everywhere.',
    },
    apps: [
      ta('9292', { ko: '전국 길찾기·표', en: 'Nationwide routes and tickets' }),
      ta('ns'),
    ],
  },
  arnhem: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '시내와 다리는 걸어서 다니고, 야외 박물관·동물원·오스테르베이크·국립공원은 역에서 버스로 갑니다.',
      en: 'Walk the centre and to the bridge; take buses from the station to the open-air museum, the zoo, Oosterbeek and the national park.',
    },
    apps: [
      ta('9292', { ko: '전국 길찾기·표', en: 'Nationwide routes and tickets' }),
      ta('ns'),
    ],
  },
  nijmegen: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '역에서 구시가까지 걸어서 약 10분이고, 시내는 걸어서 다닙니다.',
      en: 'The old town is about a 10-minute walk from the station; walk everywhere.',
    },
    apps: [
      ta('9292', { ko: '전국 길찾기·표', en: 'Nationwide routes and tickets' }),
      ta('ns'),
    ],
  },
  middelburg: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '역에서 구시가까지 걸어서 약 10분이고, 시내는 걸어서 다닙니다. 방조제는 버스로 갑니다.',
      en: 'The old town is about a 10-minute walk from the station; walk everywhere and take a bus to the barrier.',
    },
    apps: [
      ta('9292', { ko: '전국 길찾기·표', en: 'Nationwide routes and tickets' }),
      ta('ns'),
    ],
  },
  'den-bosch': {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '역에서 마르크트 광장까지 걸어서 약 10분이고, 시내는 걸어서 다닙니다.',
      en: 'The Markt is about a 10-minute walk from the station; walk everywhere.',
    },
    apps: [
      ta('9292', { ko: '전국 길찾기·표', en: 'Nationwide routes and tickets' }),
      ta('ns'),
    ],
  },
  eindhoven: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '시내는 걸어서 다니고, 스트레이프 S는 기차나 버스로 갑니다.',
      en: 'Walk the centre; reach Strijp-S by train or bus.',
    },
    apps: [
      ta('9292', { ko: '전국 길찾기·표', en: 'Nationwide routes and tickets' }),
      ta('ns'),
    ],
  },
  valkenburg: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '작은 도시라 걸어서 다닙니다. 역에서 시내까지 걸어서 약 10분입니다.',
      en: 'A small town to walk; the centre is about 10 min on foot from the station.',
    },
    apps: [
      ta('9292', { ko: '전국 길찾기·표', en: 'Nationwide routes and tickets' }),
      ta('ns'),
    ],
  },
  leiden: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 나투랄리스와 풍차는 중앙역 바로 옆이고, 쾨켄호프 버스도 중앙역에서 떠납니다.',
      en: 'Walk the old town; Naturalis and the windmill are right by Leiden Centraal, where the Keukenhof buses also leave.',
    },
    apps: [
      ta('9292', { ko: '전국 길찾기·표', en: 'Nationwide routes and tickets' }),
      ta('ns'),
    ],
  },
  giethoorn: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Giethoorn: 기차역·시내버스로 접근합니다. 구시가·명소는 도보·짧은 택시.',
      en: 'Reach Giethoorn by rail and local buses; walk or take short taxis for sights.',
    },
    apps: [
      ta('9292', { ko: '전국 길찾기·표', en: 'Nationwide routes and tickets' }),
      ta('ns'),
    ],
    tip: {
      ko: '구시가는 차가 제한되는 구간이 많습니다. 외곽 주차장·셔틀을 이용하세요.',
      en: 'Historic cores often restrict cars—use outer parking and shuttles.',
    },
  },
  // —— lu ——
  'luxembourg-city': {
    modes: ['tram', 'bus', 'train', 'rideshare', 'taxi', 'walk'],
    howTo: {
      ko: 'Luxembourg City: 트램·버스가 중심입니다. 구시가는 도보가 편할 때가 많습니다.',
      en: 'Luxembourg City centres on trams and buses; the old town is often best on foot.',
    },
    apps: [
      ta('mobiliteit-lu', { ko: '전국 길찾기 (대중교통 무료)', en: 'Nationwide planner (public transport is free)' }),
      ta('cfl'),
      ta('uber'),
    ],
  },
  vianden: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Vianden: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Vianden is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
      ta('mobiliteit-lu', { ko: '전국 길찾기 (대중교통 무료)', en: 'Nationwide planner (public transport is free)' }),
      ta('cfl'),
    ],
  },
  echternach: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Echternach: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Echternach is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
      ta('mobiliteit-lu', { ko: '전국 길찾기 (대중교통 무료)', en: 'Nationwide planner (public transport is free)' }),
      ta('cfl'),
    ],
  },
  clervaux: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '역에서 성까지 걸어서 약 10분이고 마을은 걸어서 다닙니다. 룩셈부르크의 대중교통은 무료입니다.',
      en: 'About 10 min on foot from the station to the castle; walk the town. Public transport in Luxembourg is free.',
    },
    apps: [
      ta('mobiliteit-lu', { ko: '전국 길찾기 (대중교통 무료)', en: 'Nationwide planner (public transport is free)' }),
      ta('cfl'),
    ],
  },
  remich: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Remich: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Remich is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
      ta('mobiliteit-lu', { ko: '전국 길찾기 (대중교통 무료)', en: 'Nationwide planner (public transport is free)' }),
      ta('cfl'),
    ],
  },
  // —— mc ——
  versailles: {
    modes: ['walk', 'train', 'bus'],
    howTo: {
      ko: '역에서 궁전까지 걸어갑니다. 정원과 트리아농은 넓어서 꼬마 열차나 자전거를 빌리면 편합니다.',
      en: 'Walk from the station to the palace; the gardens and Trianon are big, so the little train or a hired bike helps.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  chantilly: {
    modes: ['walk', 'train', 'bus'],
    howTo: {
      ko: '역에서 성까지 경마장 옆길로 걸어서 약 25분입니다.',
      en: 'From the station it is about a 25-minute walk to the château past the racecourse.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  perouges: {
    modes: ['walk', 'train'],
    howTo: {
      ko: '마을 안은 걸어서 다닙니다. 역에서 언덕길을 걸어 오릅니다.',
      en: 'Walk the village; from the station it is an uphill walk.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  epernay: {
    modes: ['walk', 'train'],
    howTo: {
      ko: '역에서 샹파뉴 거리까지 걸어서 약 10분입니다.',
      en: 'The Avenue de Champagne is about a 10-minute walk from the station.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  eguisheim: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 콜마르까지 버스가 다닙니다.',
      en: 'Walk the village; buses run to Colmar.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  kaysersberg: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 콜마르까지 버스가 다닙니다.',
      en: 'Walk the village; buses run to Colmar.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  mulhouse: {
    modes: ['walk', 'tram', 'bus', 'train'],
    howTo: {
      ko: '시내는 걸어서 다닙니다. 자동차 박물관과 철도 박물관은 트램·버스로 갑니다.',
      en: 'Walk the centre; take the tram or bus to the car and railway museums.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  dinan: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '성벽 안은 걸어서 다닙니다. 항구까지는 가파른 내리막입니다.',
      en: 'Walk inside the walls; the street down to the port is steep.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  cancale: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '항구와 마을은 걸어서 다닙니다. 그루앵 곶은 해안 길로 걸어갈 수 있습니다.',
      en: 'Walk the harbour and town; the coastal path leads to the Pointe du Grouin.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  concarneau: {
    modes: ['walk', 'bus', 'ferry'],
    howTo: {
      ko: '빌 클로즈와 항구는 걸어서 다닙니다. 항구 건너편으로 작은 배가 다닙니다.',
      en: 'Walk the Ville Close and harbour; a small boat crosses the harbour.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  'pont-aven': {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 트레말로 예배당은 마을에서 걸어서 약 15분입니다.',
      en: 'Walk the village; the Trémalo chapel is about 15 minutes on foot.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  'ile-de-re': {
    modes: ['bike', 'bus', 'walk'],
    howTo: {
      ko: '섬에는 자전거 길이 잘 나 있어 자전거를 빌려 다니는 사람이 많습니다. 마을 사이로 버스도 다닙니다.',
      en: 'The island has good cycle paths and most visitors hire a bike; buses also link the villages.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  cognac: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '코냑 하우스와 성은 시내 강변에 모여 있어 걸어서 다닙니다.',
      en: 'The cognac houses and castle are close together by the river, so walk.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  'saint-jean-de-luz': {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '항구와 구시가는 걸어서 다닙니다.',
      en: 'Walk the harbour and old town.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  espelette: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 바욘행 버스는 편수가 적습니다.',
      en: 'Walk the village; buses to Bayonne are infrequent.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  'cordes-sur-ciel': {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '마을 안은 가파른 오르막길을 걸어서 다닙니다.',
      en: 'Walk the village’s steep streets.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  beaune: {
    modes: ['walk', 'train'],
    howTo: {
      ko: '성벽 안 구시가는 걸어서 다닙니다. 역에서 오스피스까지 걸어서 약 15분입니다.',
      en: 'Walk the walled old town; the Hospices are about 15 minutes on foot from the station.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  chablis: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 오세르까지 버스가 다니지만 편수가 적습니다.',
      en: 'Walk the village; buses to Auxerre are infrequent.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  'saint-remy-de-provence': {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 생폴드모졸과 글라눔은 시내에서 남쪽으로 걸어서 약 20분입니다.',
      en: 'Walk the old town; Saint-Paul-de-Mausole and Glanum are about 20 minutes south on foot.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  roussillon: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '마을 안은 걸어서 다닙니다. 대중교통이 거의 없어 차나 투어로 갑니다.',
      en: 'Walk the village; there is almost no public transport, so come by car or tour.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  'fontaine-de-vaucluse': {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '마을에서 샘까지 강변을 따라 걸어서 약 15분입니다.',
      en: 'The spring is about 15 minutes’ walk up the river from the village.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  'vaison-la-romaine': {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '유적과 윗마을은 걸어서 다닙니다. 윗마을은 오르막입니다.',
      en: 'Walk between the ruins and the upper town; the upper town is uphill.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  'chateauneuf-du-pape': {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 버스 편수가 적어 차로 오는 사람이 많습니다.',
      en: 'Walk the village; buses are infrequent, so most visitors drive.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  'villefranche-sur-mer': {
    modes: ['walk', 'train', 'bus'],
    howTo: {
      ko: '역에서 항구와 구시가까지 걸어서 내려갑니다.',
      en: 'Walk down from the station to the harbour and old town.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  orleans: {
    modes: ['walk', 'tram', 'bus', 'train'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 트램 A·B선이 역과 시내를 잇습니다.',
      en: 'Walk the old town; tram lines A and B link the station and the centre.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  angers: {
    modes: ['walk', 'tram', 'bus', 'train'],
    howTo: {
      ko: '시내는 걸어서 다닙니다. 역과 시내 사이에 트램이 다닙니다.',
      en: 'Walk the centre; trams run between the station and the centre.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  saumur: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '역은 강 북쪽에 있어 다리를 건너 시내로 걸어갑니다. 승마학교·퐁트브로는 버스나 차로 갑니다.',
      en: 'The station is north of the river—walk across the bridge into town; take a bus or car to the riding school and Fontevraud.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  verdun: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '시내는 걸어서 다닙니다. 시 북쪽 7~10km의 전장 유적은 차·택시·투어로 다닙니다.',
      en: 'Walk the town; the battlefield sites 7–10 km north are reached by car, taxi or tour.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  besancon: {
    modes: ['walk', 'tram', 'bus', 'train'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 트램이 역과 시내를 잇고, 성채는 걸어 오르거나 버스로 갑니다.',
      en: 'Walk the old town; trams link the station and the centre, and you walk or take a bus up to the citadel.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  poitiers: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 퓌튀로스코프는 역 앞에서 버스로 갑니다.',
      en: 'Walk the old town; buses for Futuroscope leave from the station.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  vannes: {
    modes: ['walk', 'bus', 'train', 'ferry'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 만의 섬은 근처 선착장에서 배로 갑니다.',
      en: 'Walk the old town; reach the gulf islands by boat from the nearby piers.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  deauville: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '시내와 해변은 걸어서 다닙니다. 트루빌은 역 옆 다리만 건너면 됩니다.',
      en: 'Walk the town and beach; Trouville is just across the bridge by the station.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  'le-havre': {
    modes: ['walk', 'tram', 'bus', 'train'],
    howTo: {
      ko: '재건 도심은 걸어서 다닙니다. 역과 해변 사이에 트램이 다닙니다.',
      en: 'Walk the rebuilt centre; trams run between the station and the beach.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  lens: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '역에서 루브르랑스까지 걸어서 약 20분이거나 무료 셔틀을 탑니다. 근교 묘지와 탄광은 버스나 차로 갑니다.',
      en: 'From the station it is about 20 min on foot to Louvre-Lens; reach the cemetery and pit sites by bus or car.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  'saint-cirq-lapopie': {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '마을 안은 걸어서 다닙니다. 대중교통이 드물어 근교는 차로 다닙니다.',
      en: 'Walk the village; with little public transport, explore the area by car.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  conques: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '마을 안은 비탈길을 걸어서 다닙니다.',
      en: 'Walk the steep village lanes.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  'evian-les-bains': {
    modes: ['walk', 'bus', 'train', 'ferry'],
    howTo: {
      ko: '호숫가 시내는 걸어서 다닙니다. 로잔은 배로, 제네바는 기차로 갑니다.',
      en: 'Walk the lakeside town; go to Lausanne by boat and to Geneva by train.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  monaco: {
    modes: ['ferry', 'bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Monaco: 페리·버스·도보를 조합합니다. 배 시간표를 먼저 확인하세요.',
      en: 'Combine ferry, bus, and walking in Monaco. Check boat timetables first.',
    },
    apps: [
    ],
  },
  'monte-carlo': {
    modes: ['ferry', 'bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Monte Carlo: 페리·버스·도보를 조합합니다. 배 시간표를 먼저 확인하세요.',
      en: 'Combine ferry, bus, and walking in Monte Carlo. Check boat timetables first.',
    },
    apps: [
    ],
  },
  // —— de ——
  berlin: {
    modes: ['metro', 'tram', 'bus', 'train', 'rideshare', 'taxi', 'bike', 'walk'],
    airportToCity: {
      ko: 'BER에서 Airport Express(FEX)·S-Bahn·지역버스. 택시·Uber도 가능.',
      en: 'From BER: Airport Express (FEX), S-Bahn, or regional bus; taxi/Uber too.',
    },
    howTo: {
      ko: 'BVG 티켓(AB존). U/S-Bahn·트램·버스 통합. Jelbi·Citymapper 유용.',
      en: 'BVG ticket (zone AB). U/S-Bahn, tram, bus integrated. Jelbi and Citymapper help.',
    },
    apps: [
      ta('bvg', { ko: '표 구매', en: 'Tickets' }),
      ta('db'),
      ta('citymapper'),
      ta('bolt'),
      ta('free-now', { ko: '면허 택시', en: 'Licensed taxis' }),
      ta('uber', { ko: '면허 택시 배차', en: 'Licensed taxis via the app' }),
    ],
  },
  quedlinburg: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 탈레·베르니게로데는 기차로, 브로켄은 베르니게로데에서 협궤 열차로 갑니다.',
      en: 'Walk the old town; take trains to Thale and Wernigerode, and the narrow-gauge railway from Wernigerode to the Brocken.',
    },
    apps: [
      ta('db'),
    ],
  },
  schwerin: {
    modes: ['walk', 'tram', 'bus', 'train'],
    howTo: {
      ko: '역에서 구시가와 성까지 걸어서 갑니다. 트램과 버스도 있습니다.',
      en: 'Walk from the station to the old town and castle; trams and buses also run.',
    },
    apps: [
      ta('db'),
    ],
  },
  konstanz: {
    modes: ['walk', 'bus', 'train', 'ferry'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 라이헤나우·마이나우는 버스로, 메르스부르크는 배로 갑니다.',
      en: 'Walk the old town; buses run to Reichenau and Mainau, and boats to Meersburg.',
    },
    apps: [
      ta('db'),
    ],
  },
  eisenach: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 바르트부르크는 버스를 타거나 숲길을 걸어 오릅니다.',
      en: 'Walk the old town; take the bus or walk up the forest path to the Wartburg.',
    },
    apps: [
      ta('db'),
    ],
  },
  wolfsburg: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '역 앞에 아우토슈타트와 파에노가 있고 시내도 걸어서 다닙니다. 성은 버스로 갑니다.',
      en: 'The Autostadt and phaeno face the station and the centre is walkable; take a bus to the castle.',
    },
    apps: [
      ta('db'),
    ],
  },
  hildesheim: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '역에서 마르크트 광장까지 걸어서 약 15분이고, 명소는 모두 걸어서 닿습니다.',
      en: 'About 15 min on foot from the station to the Market Square; all sights are walkable.',
    },
    apps: [
      ta('db'),
    ],
  },
  celle: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '역에서 구시가까지 걸어서 약 15분이거나 시내버스를 탑니다.',
      en: 'About 15 min on foot or a short bus ride from the station to the old town.',
    },
    apps: [
      ta('db'),
    ],
  },
  bremerhaven: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '중앙역에서 항구 지구까지 걸어서 약 20분이거나 버스를 탑니다. 박물관끼리는 걸어서 다닙니다.',
      en: 'About 20 min on foot or a bus from the main station to the harbour; walk between the museums.',
    },
    apps: [
      ta('db'),
    ],
  },
  binz: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '해변과 마을은 걸어서 다닙니다. 그라니츠와 해변 휴양지는 협궤 열차로, 야스문트는 버스로 갑니다.',
      en: 'Walk the beach and village; take the narrow-gauge railway to the Granitz and other resorts and a bus to Jasmund.',
    },
    apps: [
      ta('db'),
    ],
  },
  speyer: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '역에서 알트푀르텔까지 걸어서 약 15분이고, 대성당과 박물관은 막시밀리안 거리를 따라 걸어갑니다.',
      en: 'About 15 min on foot from the station to the Altpörtel; walk Maximilianstraße to the cathedral and museums.',
    },
    apps: [
      ta('db'),
    ],
  },
  bacharach: {
    modes: ['walk', 'train', 'ferry'],
    howTo: {
      ko: '마을은 걸어서 다니고, 성까지는 베르너 예배당을 지나 걸어 오릅니다. 봄~가을엔 라인강 유람선이 섭니다.',
      en: 'Walk the town and climb past the Werner Chapel to the castle; Rhine boats call in spring to autumn.',
    },
    apps: [
      ta('db'),
    ],
  },
  ludwigsburg: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '역에서 궁전까지 걸어서 약 15분이고, 파보리테와 모렙포는 공원 길로 걸어갑니다.',
      en: 'About 15 min on foot from the station to the palace; walk the park paths to Favorite and Monrepos.',
    },
    apps: [
      ta('db'),
    ],
  },
  tubingen: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 역에서 네카어 다리까지 걸어서 약 10분이고, 베벤하우젠은 버스로 갑니다.',
      en: 'Walk the old town; the Neckar bridge is about 10 min from the station, and buses go to Bebenhausen.',
    },
    apps: [
      ta('db'),
    ],
  },
  titisee: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '역에서 호숫가까지 걸어서 약 5분입니다. 펠트베르크는 역 앞에서 버스로 갑니다.',
      en: 'The lakeside is about 5 min on foot from the station; buses from the station go to the Feldberg.',
    },
    apps: [
      ta('db'),
    ],
  },
  ingolstadt: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '중앙역은 구시가에서 남쪽으로 떨어져 있어 버스로 갑니다. 아우디 포럼도 버스로 갑니다.',
      en: 'The main station is south of the old town, so take a bus; buses also go to the Audi Forum.',
    },
    apps: [
      ta('db'),
    ],
  },
  dinkelsbuhl: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '기차역이 없어 버스로 오고, 구시가는 걸어서 다닙니다.',
      en: 'There is no train station, so arrive by bus; walk the old town.',
    },
    apps: [
      ta('db'),
    ],
  },
  oberammergau: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 에탈 수도원과 린더호프 궁전은 버스로 갑니다.',
      en: 'Walk the village; buses go to Ettal Abbey and Linderhof Palace.',
    },
    apps: [
      ta('db'),
    ],
  },
  'bad-schandau': {
    modes: ['walk', 'ferry', 'tram', 'bus', 'train'],
    howTo: {
      ko: '역에서 배로 엘베강을 건너 마을로 갑니다. 리히텐하인 폭포는 키르니치 계곡 전차로, 바스타이와 쾨니히슈타인은 S반으로 갑니다.',
      en: 'Take the ferry from the station across the Elbe to the town; the Kirnitzschtal tram goes to the Lichtenhain Waterfall, and the S-Bahn to the Bastei and Königstein.',
    },
    apps: [
      ta('db'),
    ],
  },
  wernigerode: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 성은 걸어서 오르거나 꼬마 열차를 타고, 브로켄은 중앙역 옆에서 협궤 열차를 탑니다.',
      en: 'Walk the old town; climb to the castle or take the little road train, and catch the narrow-gauge train to the Brocken beside the main station.',
    },
    apps: [
      ta('db'),
    ],
  },
  dessau: {
    modes: ['walk', 'tram', 'bus', 'train'],
    howTo: {
      ko: '역 서쪽으로 바우하우스와 마이스터하우스가 걸어서 닿습니다. 박물관과 게오르기움도 걷거나 전차를 탑니다.',
      en: 'The Bauhaus and Masters’ Houses are a walk west of the station; walk or take the tram to the museum and the Georgium.',
    },
    apps: [
      ta('db'),
    ],
  },
  halle: {
    modes: ['walk', 'tram', 'bus', 'train'],
    howTo: {
      ko: '중앙역에서 구시가까지 전차로 약 10분이고, 구시가 안은 걸어서 다닙니다.',
      en: 'About 10 min by tram from the main station to the old town, which is walkable.',
    },
    apps: [
      ta('db'),
    ],
  },
  kiel: {
    modes: ['walk', 'bus', 'train', 'ferry'],
    howTo: {
      ko: '시내는 걸어서 다니고, 홀테나우와 라보에는 버스나 피오르 정기선으로 갑니다.',
      en: 'Walk the centre; take a bus or the fjord ferry to Holtenau and Laboe.',
    },
    apps: [
      ta('db'),
    ],
  },
  schleswig: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '역에서 구시가까지 버스로 가고, 고토르프와 하이타부도 버스로 다닙니다.',
      en: 'Take a bus from the station to the old town, Gottorf and Hedeby.',
    },
    apps: [
      ta('db'),
    ],
  },
  braunschweig: {
    modes: ['walk', 'tram', 'bus', 'train'],
    howTo: {
      ko: '중앙역에서 시내까지 트램을 타고, 구시가는 걸어서 다닙니다.',
      en: 'Take a tram from the main station; walk the old town.',
    },
    apps: [
      ta('db'),
    ],
  },
  wiesbaden: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '시내는 걸어서 다니고, 네로베르크와 비브리히는 버스로 갑니다.',
      en: 'Walk the centre; take a bus to the Neroberg and Biebrich.',
    },
    apps: [
      ta('db'),
    ],
  },
  fulda: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '바로크 지구는 걸어서 다니고, 근교는 버스나 차로 갑니다.',
      en: 'Walk the Baroque quarter; reach the countryside by bus or car.',
    },
    apps: [
      ta('db'),
    ],
  },
  koblenz: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '구시가는 걸어서 다니고, 요새는 케이블카나 버스로 올라갑니다.',
      en: 'Walk the old town; go up to the fortress by cable car or bus.',
    },
    apps: [
      ta('db'),
    ],
  },
  worms: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '역에서 구시가까지 걸어서 다닙니다.',
      en: 'Walk from the station to the old town.',
    },
    apps: [
      ta('db'),
    ],
  },
  meersburg: {
    modes: ['walk', 'bus', 'ferry'],
    howTo: {
      ko: '기차역이 없어 버스나 배로 오고, 마을은 걸어서 다닙니다.',
      en: 'There is no train station, so arrive by bus or boat; walk the town.',
    },
    apps: [
      ta('db'),
    ],
  },
  coburg: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '시내는 걸어서 다니고, 요새와 로제나우 성은 버스로 갑니다.',
      en: 'Walk the town; take a bus to the fortress and Rosenau Palace.',
    },
    apps: [
      ta('db'),
    ],
  },
  mittenwald: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '마을은 걸어서 다니고, 케이블카 승강장도 역에서 걸어갑니다.',
      en: 'Walk the village; the cable car station is also on foot from the station.',
    },
    apps: [
      ta('db'),
    ],
  },
  lubbenau: {
    modes: ['walk', 'bike', 'ferry', 'train'],
    howTo: {
      ko: '시내는 걸어서 다니고, 물길은 거룻배나 자전거로 다닙니다.',
      en: 'Walk the town; explore the channels by punt or bike.',
    },
    apps: [
      ta('db'),
    ],
  },
  bautzen: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다.',
      en: 'Walk the old town.',
    },
    apps: [
      ta('db'),
    ],
  },
  jena: {
    modes: ['walk', 'tram', 'bus', 'train'],
    howTo: {
      ko: '시내는 걸어서 다니고, 트램과 버스가 역과 시내를 잇습니다.',
      en: 'Walk the centre; trams and buses link the stations and the centre.',
    },
    apps: [
      ta('db'),
    ],
  },
  gotha: {
    modes: ['walk', 'tram', 'train'],
    howTo: {
      ko: '시내는 걸어서 다니고, 튀링겐 숲 쪽은 트램 4번을 탑니다.',
      en: 'Walk the town; take tram 4 towards the Thuringian Forest.',
    },
    apps: [
      ta('db'),
    ],
  },
  hannover: {
    modes: ['walk', 'tram', 'bus', 'train'],
    howTo: {
      ko: '시내는 걷거나 슈타트반(지상·지하 트램)을 탑니다. 헤렌하우젠 정원은 트램으로 갑니다.',
      en: 'Walk or take the Stadtbahn light rail; trams run out to the Herrenhausen Gardens.',
    },
    apps: [
      ta('db'),
    ],
  },
  hameln: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 역에서는 걷거나 버스를 탑니다.',
      en: 'Walk the old town; walk or take a bus from the station.',
    },
    apps: [
      ta('db'),
    ],
  },
  goslar: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 라멜스베르크 광산은 버스로 갑니다.',
      en: 'Walk the old town; take a bus to the Rammelsberg.',
    },
    apps: [
      ta('db'),
    ],
  },
  luneburg: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다.',
      en: 'Walk the old town.',
    },
    apps: [
      ta('db'),
    ],
  },
  wismar: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '구시가와 항구는 걸어서 다닙니다.',
      en: 'Walk the old town and harbour.',
    },
    apps: [
      ta('db'),
    ],
  },
  rostock: {
    modes: ['walk', 'tram', 'train', 'ferry'],
    howTo: {
      ko: '시내는 걷거나 트램을 타고, 바르네뮌데는 전철(S-Bahn)로 갑니다.',
      en: 'Walk or take the tram; the S-Bahn runs to Warnemünde.',
    },
    apps: [
      ta('db'),
    ],
  },
  stralsund: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 뤼겐섬은 기차나 버스로 갑니다.',
      en: 'Walk the old town; reach Rügen by train or bus.',
    },
    apps: [
      ta('db'),
    ],
  },
  bonn: {
    modes: ['walk', 'tram', 'bus', 'train'],
    howTo: {
      ko: '구시가는 걸어서 다니고, 박물관 거리는 슈타트반(트램)을 탑니다.',
      en: 'Walk the old town; take the Stadtbahn to the Museum Mile.',
    },
    apps: [
      ta('db'),
    ],
  },
  dusseldorf: {
    modes: ['walk', 'tram', 'metro', 'train'],
    howTo: {
      ko: '구시가는 걸어서 다니고, 트램과 슈타트반(지하 구간)이 시내를 잇습니다.',
      en: 'Walk the old town; trams and the Stadtbahn cover the city.',
    },
    apps: [
      ta('db'),
    ],
  },
  wuppertal: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '슈베베반이 골짜기를 따라 시내를 잇는 주요 교통수단입니다.',
      en: 'The Schwebebahn is the main link along the valley.',
    },
    apps: [
      ta('db'),
    ],
  },
  essen: {
    modes: ['walk', 'tram', 'metro', 'train'],
    howTo: {
      ko: '트램과 슈타트반이 촐페라인과 시내를 잇습니다.',
      en: 'Trams and the Stadtbahn link Zollverein and the centre.',
    },
    apps: [
      ta('db'),
    ],
  },
  dortmund: {
    modes: ['walk', 'metro', 'tram', 'train'],
    howTo: {
      ko: '슈타트반과 S-Bahn이 경기장·공원과 시내를 잇습니다.',
      en: 'The Stadtbahn and S-Bahn link the stadium, parks and centre.',
    },
    apps: [
      ta('db'),
    ],
  },
  munster: {
    modes: ['walk', 'bike', 'bus'],
    howTo: {
      ko: '구시가는 걷거나 자전거를 타고, 시내버스가 다닙니다.',
      en: 'Walk or cycle; city buses run too.',
    },
    apps: [
      ta('db'),
    ],
  },
  darmstadt: {
    modes: ['walk', 'tram', 'bus'],
    howTo: {
      ko: '시내는 걷거나 트램을 탑니다.',
      en: 'Walk or take the tram.',
    },
    apps: [
      ta('db'),
    ],
  },
  marburg: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '걸어서 다니며, 윗마을엔 공공 엘리베이터가 있습니다.',
      en: 'Walk; public lifts climb to the upper town.',
    },
    apps: [
      ta('db'),
    ],
  },
  kassel: {
    modes: ['walk', 'tram', 'bus'],
    howTo: {
      ko: '트램이 시내와 빌헬름스회에를 잇습니다.',
      en: 'Trams link the centre and Wilhelmshöhe.',
    },
    apps: [
      ta('db'),
    ],
  },
  mainz: {
    modes: ['walk', 'tram', 'bus'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다.',
      en: 'Walk the old town.',
    },
    apps: [
      ta('db'),
    ],
  },
  saarbrucken: {
    modes: ['walk', 'tram', 'bus'],
    howTo: {
      ko: '시내는 걷거나 트램(자르반)을 탑니다.',
      en: 'Walk or take the Saarbahn tram.',
    },
    apps: [
      ta('db'),
    ],
  },
  karlsruhe: {
    modes: ['walk', 'tram', 'train'],
    howTo: {
      ko: '트램이 촘촘해 시내와 근교를 잇습니다.',
      en: 'A dense tram network links the city and region.',
    },
    apps: [
      ta('db'),
    ],
  },
  'baden-baden': {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '시내는 걸어서 다니고, 역과 시내는 버스로 잇습니다.',
      en: 'Walk the town; buses link the station and centre.',
    },
    apps: [
      ta('db'),
    ],
  },
  ulm: {
    modes: ['walk', 'tram', 'bus'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다.',
      en: 'Walk the old town.',
    },
    apps: [
      ta('db'),
    ],
  },
  augsburg: {
    modes: ['walk', 'tram', 'bus'],
    howTo: {
      ko: '구시가는 걸어서 다니고, 역과 시내는 트램이 잇습니다.',
      en: 'Walk the old town; trams link the station and centre.',
    },
    apps: [
      ta('db'),
    ],
  },
  landshut: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '구시가는 걸어서 다니고, 역에서는 버스를 탑니다.',
      en: 'Walk the old town; take a bus from the station.',
    },
    apps: [
      ta('db'),
    ],
  },
  chiemsee: {
    modes: ['walk', 'ferry', 'train', 'bus'],
    howTo: {
      ko: '섬은 프린-슈톡 선착장에서 배를 탑니다.',
      en: 'Boats to the islands leave from Prien-Stock.',
    },
    apps: [
      ta('db'),
    ],
  },
  bayreuth: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '구시가는 걸어서 다니고, 축제 극장과 에레미타주는 버스로 갑니다.',
      en: 'Walk the old town; buses run to the Festival Theatre and the Hermitage.',
    },
    apps: [
      ta('db'),
    ],
  },
  nordlingen: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '성벽 안은 걸어서 다니고, 딩켈스뷜은 버스로 갑니다.',
      en: 'Walk inside the walls; take a bus to Dinkelsbühl.',
    },
    apps: [
      ta('db'),
    ],
  },
  passau: {
    modes: ['walk', 'bus', 'ferry'],
    howTo: {
      ko: '구시가는 걸어서 다니고, 오버하우스는 셔틀버스나 계단으로 오릅니다.',
      en: 'Walk the old town; reach the Oberhaus by shuttle bus or on foot.',
    },
    apps: [
      ta('db'),
    ],
  },
  oberstdorf: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '마을은 걸어서 다니고, 협곡과 호수는 버스로 갑니다.',
      en: 'Walk the village; buses run to the gorge and lake.',
    },
    apps: [
      ta('db'),
    ],
  },
  meissen: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '구시가는 걸어서 다니고, 성까지는 계단길이나 엘리베이터로 오릅니다.',
      en: 'Walk the old town; climb to the castle by steps or the lift.',
    },
    apps: [
      ta('db'),
    ],
  },
  wittenberg: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '구시가는 걸어서 다니고, 데사우는 기차로 갑니다.',
      en: 'Walk the old town; take the train to Dessau.',
    },
    apps: [
      ta('db'),
    ],
  },
  naumburg: {
    modes: ['walk', 'tram', 'bus', 'train'],
    howTo: {
      ko: '구시가는 걸어서 다니고, 역과 시내 사이엔 옛 트램이 다닙니다.',
      en: 'Walk the old town; a historic tram links the station and centre.',
    },
    apps: [
      ta('db'),
    ],
  },
  erfurt: {
    modes: ['walk', 'tram', 'bus'],
    howTo: {
      ko: '구시가는 걷거나 트램을 탑니다.',
      en: 'Walk or take the tram.',
    },
    apps: [
      ta('db'),
    ],
  },
  lindau: {
    modes: ['walk', 'bus', 'train', 'ferry'],
    howTo: {
      ko: '섬 구시가는 걸어서 다닙니다. 보덴호 유람선과 오스트리아 브레겐츠행 열차(약 20분)가 있습니다.',
      en: 'Walk the island old town; lake boats and trains to Bregenz in Austria (about 20 min) leave from here.',
    },
    apps: [
      ta('db'),
    ],
  },
  munich: {
    modes: ['metro', 'tram', 'bus', 'train', 'rideshare', 'taxi', 'bike', 'walk'],
    airportToCity: {
      ko: 'S1/S8로 시내 약 40–45분. 공항버스 대안.',
      en: 'S1/S8 ~40–45 min; airport buses also work.',
    },
    howTo: {
      ko: 'MVV 티켓. U/S-Bahn이 핵심. Tageskarte가 관광에 유리합니다.',
      en: 'MVV tickets. U/S-Bahn core; day tickets suit sightseeing.',
    },
    apps: [
      ta('mvgo', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('db'),
      ta('citymapper'),
      ta('bolt'),
      ta('free-now', { ko: '면허 택시', en: 'Licensed taxis' }),
      ta('uber', { ko: '면허 택시 배차', en: 'Licensed taxis via the app' }),
    ],
  },
  lubeck: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '구시가 섬은 걸어서 다닙니다. 트라베뮌데는 기차나 버스로 갑니다.',
      en: 'Walk the old-town island; trains or buses go to Travemünde.',
    },
    apps: [
      ta('db'),
    ],
  },
  bremen: {
    modes: ['walk', 'tram', 'bus'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 중앙역에서 광장까지 걸어서 약 15분이고 트램도 있습니다.',
      en: 'Walk the old town; the square is about 15 min on foot or a short tram ride from the station.',
    },
    apps: [
      ta('db'),
    ],
  },
  hamburg: {
    modes: ['metro', 'bus', 'tram', 'train', 'rideshare', 'taxi', 'walk'],
    airportToCity: {
      ko: '공항에서 시내까지 공항버스·기차·택시(또는 라이드앱)를 이용하세요. Hamburg 도심까지 보통 20–60분입니다.',
      en: 'Airport bus, train, or taxi/ride-hail into Hamburg—usually 20–60 minutes to the centre.',
    },
    howTo: {
      ko: 'Hamburg: 메트로·트램·버스로 주요 지역을 이동합니다. 교통권·앱 티켓을 쓰세요.',
      en: 'In Hamburg, metro/tram/bus cover main areas—use a city pass or app tickets.',
    },
    apps: [
      ta('hvv-switch', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('db'),
      ta('citymapper'),
      ta('bolt'),
      ta('free-now', { ko: '면허 택시', en: 'Licensed taxis' }),
      ta('uber', { ko: '면허 택시 배차', en: 'Licensed taxis via the app' }),
    ],
  },
  aachen: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 국경점과 온천은 시내버스로 갑니다.',
      en: 'Walk the old town; city buses go to the three-country point and the spa.',
    },
    apps: [
      ta('db'),
    ],
  },
  cochem: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 성까지는 걸어서 오르거나 봄~가을엔 셔틀버스를 탑니다.',
      en: 'Walk the town; climb to the castle on foot or take the shuttle bus in spring to autumn.',
    },
    apps: [
      ta('db'),
    ],
  },
  cologne: {
    modes: ['metro', 'bus', 'tram', 'train', 'rideshare', 'taxi', 'walk'],
    howTo: {
      ko: 'Cologne: 메트로·트램·버스로 주요 지역을 이동합니다. 교통권·앱 티켓을 쓰세요.',
      en: 'In Cologne, metro/tram/bus cover main areas—use a city pass or app tickets.',
    },
    apps: [
      ta('kvb-app', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('db'),
      ta('citymapper'),
      ta('bolt'),
      ta('free-now', { ko: '면허 택시', en: 'Licensed taxis' }),
      ta('uber', { ko: '면허 택시 배차', en: 'Licensed taxis via the app' }),
    ],
  },
  rudesheim: {
    modes: ['walk', 'ferry', 'train'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 라인강 유람선 선착장이 역 바로 옆에 있습니다.',
      en: 'Walk the town; the Rhine cruise piers are right by the station.',
    },
    apps: [
      ta('db'),
    ],
  },
  trier: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '로마 유적과 구시가는 걸어서 다닙니다.',
      en: 'Walk between the Roman sites and the old town.',
    },
    apps: [
      ta('db'),
    ],
  },
  frankfurt: {
    modes: ['metro', 'bus', 'tram', 'train', 'rideshare', 'taxi', 'walk'],
    airportToCity: {
      ko: '공항에서 시내까지 공항버스·기차·택시(또는 라이드앱)를 이용하세요. Frankfurt 도심까지 보통 20–60분입니다.',
      en: 'Airport bus, train, or taxi/ride-hail into Frankfurt—usually 20–60 minutes to the centre.',
    },
    howTo: {
      ko: 'Frankfurt: 메트로·트램·버스로 주요 지역을 이동합니다. 교통권·앱 티켓을 쓰세요.',
      en: 'In Frankfurt, metro/tram/bus cover main areas—use a city pass or app tickets.',
    },
    apps: [
      ta('rmvgo', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('db'),
      ta('citymapper'),
      ta('bolt'),
      ta('free-now', { ko: '면허 택시', en: 'Licensed taxis' }),
      ta('uber', { ko: '면허 택시 배차', en: 'Licensed taxis via the app' }),
    ],
  },
  dresden: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Dresden: 기차역·시내버스로 접근합니다. 구시가·명소는 도보·짧은 택시.',
      en: 'Reach Dresden by rail and local buses; walk or take short taxis for sights.',
    },
    apps: [
      ta('dvb-mobil', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('db'),
      ta('free-now', { ko: '면허 택시', en: 'Licensed taxis' }),
    ],
  },
  gorlitz: {
    modes: ['walk', 'tram'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 역에서 구시가까지 트램이나 걸어서 약 20분입니다.',
      en: 'Walk the old town; it is about 20 min on foot or a short tram ride from the station.',
    },
    apps: [
      ta('db'),
    ],
  },
  heidelberg: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Heidelberg: 기차역·시내버스로 접근합니다. 구시가·명소는 도보·짧은 택시.',
      en: 'Reach Heidelberg by rail and local buses; walk or take short taxis for sights.',
    },
    apps: [
      ta('rnv-start-info', { ko: '노선·실시간', en: 'Routes, live times' }),
      ta('db'),
      ta('bolt'),
      ta('free-now', { ko: '면허 택시', en: 'Licensed taxis' }),
    ],
  },
  bamberg: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 역에서 구시가까지는 걸어서 약 20분이거나 시내버스를 탑니다.',
      en: 'Walk the old town; it is about 20 min on foot or a short bus ride from the station.',
    },
    apps: [
      ta('db'),
    ],
  },
  wurzburg: {
    modes: ['walk', 'tram', 'bus', 'train'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 요새까지는 걸어서 오르거나 여름엔 9번 버스를 탑니다.',
      en: 'Walk the old town; climb to the fortress on foot or take bus 9 in summer.',
    },
    apps: [
      ta('db'),
    ],
  },
  regensburg: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 발할라는 5번 버스로 갑니다.',
      en: 'Walk the old town; take bus 5 to the Walhalla.',
    },
    apps: [
      ta('db'),
    ],
  },
  berchtesgaden: {
    modes: ['bus', 'walk', 'train'],
    howTo: {
      ko: '쾨니히스제와 오버잘츠베르크는 중앙역 앞에서 버스로 갑니다.',
      en: 'Buses from the main station go to the Königssee and Obersalzberg.',
    },
    apps: [
      ta('db'),
    ],
  },
  'garmisch-partenkirchen': {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '마을 안은 걷거나 시내버스를 탑니다. 추크슈피체 톱니바퀴 열차는 중앙역 옆 전용 역에서 출발합니다.',
      en: 'Walk or take local buses; the Zugspitze cogwheel train leaves from its own station beside the main one.',
    },
    apps: [
      ta('db'),
    ],
  },
  nuremberg: {
    modes: ['metro', 'bus', 'tram', 'train', 'rideshare', 'taxi', 'walk'],
    howTo: {
      ko: 'Nuremberg: 메트로·트램·버스로 주요 지역을 이동합니다. 교통권·앱 티켓을 쓰세요.',
      en: 'In Nuremberg, metro/tram/bus cover main areas—use a city pass or app tickets.',
    },
    apps: [
      ta('db'),
      ta('citymapper'),
      ta('bolt'),
      ta('free-now', { ko: '면허 택시', en: 'Licensed taxis' }),
    ],
  },
  freiburg: {
    modes: ['walk', 'tram', 'train'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 트램이 시내를 잇고, 검은 숲 마을은 기차로 갑니다.',
      en: 'Walk the old town; trams cross the city and trains run into the Black Forest.',
    },
    apps: [
      ta('db'),
    ],
  },
  stuttgart: {
    modes: ['metro', 'bus', 'tram', 'train', 'rideshare', 'taxi', 'walk'],
    howTo: {
      ko: 'Stuttgart: 메트로·트램·버스로 주요 지역을 이동합니다. 교통권·앱 티켓을 쓰세요.',
      en: 'In Stuttgart, metro/tram/bus cover main areas—use a city pass or app tickets.',
    },
    apps: [
      ta('vvs-mobil', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('db'),
      ta('citymapper'),
      ta('bolt'),
      ta('free-now', { ko: '면허 택시', en: 'Licensed taxis' }),
      ta('uber', { ko: '면허 택시 배차', en: 'Licensed taxis via the app' }),
    ],
  },
  weimar: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '시내는 걸어서 다닙니다. 부헨발트는 버스로, 에르푸르트는 기차로 갑니다.',
      en: 'Walk the town; buses go to Buchenwald and trains to Erfurt.',
    },
    apps: [
      ta('db'),
    ],
  },
  leipzig: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Leipzig: 기차역·시내버스로 접근합니다. 구시가·명소는 도보·짧은 택시.',
      en: 'Reach Leipzig by rail and local buses; walk or take short taxis for sights.',
    },
    apps: [
      ta('leipzigmove', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('db'),
      ta('bolt'),
      ta('free-now', { ko: '면허 택시', en: 'Licensed taxis' }),
    ],
  },
  rothenburg: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Rothenburg: 기차역·시내버스로 접근합니다. 구시가·명소는 도보·짧은 택시.',
      en: 'Reach Rothenburg by rail and local buses; walk or take short taxis for sights.',
    },
    apps: [
      ta('db'),
    ],
    tip: {
      ko: '구시가는 차가 제한되는 구간이 많습니다. 외곽 주차장·셔틀을 이용하세요.',
      en: 'Historic cores often restrict cars—use outer parking and shuttles.',
    },
  },
  potsdam: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Potsdam: 기차역·시내버스로 접근합니다. 구시가·명소는 도보·짧은 택시.',
      en: 'Reach Potsdam by rail and local buses; walk or take short taxis for sights.',
    },
    apps: [
      ta('db'),
      ta('citymapper'),
      ta('bolt'),
      ta('free-now', { ko: '면허 택시', en: 'Licensed taxis' }),
    ],
  },
  // —— ch ——
  zurich: {
    modes: ['tram', 'bus', 'train', 'rideshare', 'taxi', 'bike', 'walk'],
    airportToCity: {
      ko: '기차로 HB 약 10분. 트램 연결도 좋습니다.',
      en: 'Train to HB ~10 min; tram links are strong too.',
    },
    howTo: {
      ko: 'ZVV 티켓·스위스 Travel Pass. 트램·S-Bahn이 정확합니다.',
      en: 'ZVV tickets or Swiss Travel Pass. Trams and S-Bahn are punctual.',
    },
    apps: [
      ta('sbb'),
      ta('uber'),
    ],
  },
  geneva: {
    modes: ['metro', 'bus', 'tram', 'train', 'rideshare', 'taxi', 'walk'],
    airportToCity: {
      ko: '공항에서 시내까지 공항버스·기차·택시(또는 라이드앱)를 이용하세요. Geneva 도심까지 보통 20–60분입니다.',
      en: 'Airport bus, train, or taxi/ride-hail into Geneva—usually 20–60 minutes to the centre.',
    },
    howTo: {
      ko: 'Geneva: 메트로·트램·버스로 주요 지역을 이동합니다. 교통권·앱 티켓을 쓰세요.',
      en: 'In Geneva, metro/tram/bus cover main areas—use a city pass or app tickets.',
    },
    apps: [
      ta('sbb'),
      ta('uber'),
    ],
  },
  bern: {
    modes: ['tram', 'bus', 'train', 'taxi', 'walk'],
    howTo: {
      ko: 'Bern: 트램·버스가 중심입니다. 구시가는 도보가 편할 때가 많습니다.',
      en: 'Bern centres on trams and buses; the old town is often best on foot.',
    },
    apps: [
      ta('sbb'),
    ],
  },
  lucerne: {
    modes: ['bus', 'train', 'taxi', 'walk'],
    howTo: {
      ko: 'Lucerne: 기차역·시내버스로 접근합니다. 구시가·명소는 도보·짧은 택시.',
      en: 'Reach Lucerne by rail and local buses; walk or take short taxis for sights.',
    },
    apps: [
      ta('sbb'),
    ],
  },
  interlaken: {
    modes: ['bus', 'train', 'taxi', 'walk'],
    howTo: {
      ko: 'Interlaken: 기차·산악열차·버스·케이블카 조합이 기본입니다. 자동차 규제를 확인하세요.',
      en: 'Interlaken usually needs train, mountain rail, bus, and cableways—check car restrictions.',
    },
    apps: [
      ta('sbb'),
    ],
    tip: {
      ko: '산악·협곡 구간은 기상과 케이블카 운행을 미리 확인하세요.',
      en: 'In mountains/gorges, check weather and cableway status ahead.',
    },
  },
  basel: {
    modes: ['tram', 'bus', 'train', 'rideshare', 'taxi', 'walk'],
    howTo: {
      ko: 'Basel: 트램·버스가 중심입니다. 구시가는 도보가 편할 때가 많습니다.',
      en: 'Basel centres on trams and buses; the old town is often best on foot.',
    },
    apps: [
      ta('sbb'),
      ta('uber'),
    ],
  },
  zermatt: {
    modes: ['bus', 'train', 'taxi', 'walk'],
    howTo: {
      ko: 'Zermatt: 기차·산악열차·버스·케이블카 조합이 기본입니다. 자동차 규제를 확인하세요.',
      en: 'Zermatt usually needs train, mountain rail, bus, and cableways—check car restrictions.',
    },
    apps: [
      ta('sbb'),
    ],
    tip: {
      ko: '산악·협곡 구간은 기상과 케이블카 운행을 미리 확인하세요.',
      en: 'In mountains/gorges, check weather and cableway status ahead.',
    },
  },
  lausanne: {
    modes: ['metro', 'bus', 'tram', 'train', 'rideshare', 'taxi', 'walk'],
    howTo: {
      ko: 'Lausanne: 메트로·트램·버스로 주요 지역을 이동합니다. 교통권·앱 티켓을 쓰세요.',
      en: 'In Lausanne, metro/tram/bus cover main areas—use a city pass or app tickets.',
    },
    apps: [
      ta('sbb'),
      ta('uber'),
    ],
  },
  lugano: {
    modes: ['bus', 'train', 'taxi', 'walk'],
    howTo: {
      ko: 'Lugano: 기차역·시내버스로 접근합니다. 구시가·명소는 도보·짧은 택시.',
      en: 'Reach Lugano by rail and local buses; walk or take short taxis for sights.',
    },
    apps: [
      ta('sbb'),
    ],
  },
  gruyeres: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '역에서 마을까지 걸어서 오르거나 버스를 탑니다. 마을 안은 차가 없습니다.',
      en: 'Walk or take the bus up from the station; the village itself is car-free.',
    },
    apps: [
      ta('sbb'),
    ],
  },
  montreux: {
    modes: ['bus', 'train', 'taxi', 'walk'],
    howTo: {
      ko: 'Montreux: 기차역·시내버스로 접근합니다. 구시가·명소는 도보·짧은 택시.',
      en: 'Reach Montreux by rail and local buses; walk or take short taxis for sights.',
    },
    apps: [
      ta('sbb'),
    ],
  },
  grindelwald: {
    modes: ['bus', 'train', 'taxi', 'walk'],
    howTo: {
      ko: 'Grindelwald: 기차·산악열차·버스·케이블카 조합이 기본입니다. 자동차 규제를 확인하세요.',
      en: 'Grindelwald usually needs train, mountain rail, bus, and cableways—check car restrictions.',
    },
    apps: [
      ta('sbb'),
    ],
    tip: {
      ko: '산악·협곡 구간은 기상과 케이블카 운행을 미리 확인하세요.',
      en: 'In mountains/gorges, check weather and cableway status ahead.',
    },
  },
  'st-moritz': {
    modes: ['bus', 'train', 'taxi', 'walk'],
    howTo: {
      ko: 'St Moritz: 기차·산악열차·버스·케이블카 조합이 기본입니다. 자동차 규제를 확인하세요.',
      en: 'St Moritz usually needs train, mountain rail, bus, and cableways—check car restrictions.',
    },
    apps: [
      ta('sbb'),
    ],
    tip: {
      ko: '산악·협곡 구간은 기상과 케이블카 운행을 미리 확인하세요.',
      en: 'In mountains/gorges, check weather and cableway status ahead.',
    },
  },
  // —— at ——
  lauterbrunnen: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 벵엔·뮈렌은 산악 열차와 케이블카로, 트뤼멜바흐 폭포와 쉴트호른 케이블카는 141번 버스로 갑니다.',
      en: 'Walk the village; mountain trains and cable cars climb to Wengen and Mürren, and bus 141 runs to the Trümmelbach Falls and the Schilthorn cable car.',
    },
    apps: [
      ta('sbb'),
    ],
  },
  locarno: {
    modes: ['walk', 'bus', 'train', 'ferry'],
    howTo: {
      ko: '시내는 걸어서 다닙니다. 마돈나 델 사소는 푸니쿨라로, 아스코나는 버스로, 베르차스카 계곡은 321번 버스로 가고 봄~가을엔 호수 배가 다닙니다.',
      en: 'Walk the town; take the funicular to Madonna del Sasso, the bus to Ascona and bus 321 up the Verzasca valley, and the lake boats from spring to autumn.',
    },
    apps: [
      ta('sbb'),
    ],
  },
  'st-gallen': {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 드라이 바이렌은 뮐레크 푸니쿨라로, 아펜첼과 바서라우엔(에벤알프)은 아펜첼선 기차로 갑니다.',
      en: 'Walk the old town; the Mühlegg funicular climbs to Drei Weieren, and Appenzell trains run to Appenzell and Wasserauen (Ebenalp).',
    },
    apps: [
      ta('sbb'),
    ],
  },
  kandersteg: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 외시넨 곤돌라와 알멘알프는 걸어서, 블라우 호수는 230번, 준뷔엘은 241번 버스로 갑니다.',
      en: 'Walk the village and to the Oeschinensee gondola and Allmenalp; bus 230 runs to the Blausee and bus 241 to Sunnbüel.',
    },
    apps: [
      ta('sbb'),
    ],
  },
  bellinzona: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '구시가와 카스텔그란데는 걸어서 다닙니다. 사소 코르바로 성은 4번 버스로, 카라스크 출렁다리는 2번 버스와 케이블카로 갑니다.',
      en: 'Walk the old town and up to Castelgrande; bus 4 runs to Sasso Corbaro, and bus 2 plus the cable car to the Carasc bridge.',
    },
    apps: [
      ta('sbb'),
    ],
  },
  chur: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 브람브뤼에슈 곤돌라는 시내에서 타고, 플림스(라인 협곡)는 80·81번 버스로 갑니다.',
      en: 'Walk the old town; the Brambrüesch gondola leaves from town, and buses 80 and 81 run to Flims for the Rhine Gorge.',
    },
    apps: [
      ta('sbb'),
    ],
  },
  thun: {
    modes: ['walk', 'bus', 'train', 'taxi', 'ferry'],
    howTo: {
      ko: '구시가는 걸어서 다니고, 호숫가 성은 배나 버스로 갑니다.',
      en: 'Walk the old town; take the boat or bus to the lakeside castles.',
    },
    apps: [
      ta('sbb'),
    ],
  },
  brienz: {
    modes: ['walk', 'bus', 'train', 'ferry'],
    howTo: {
      ko: '마을은 걸어서, 발렌베르크는 버스로, 기스바흐는 배로 갑니다.',
      en: 'Walk the village; bus to Ballenberg, boat to Giessbach.',
    },
    apps: [
      ta('sbb'),
    ],
  },
  engelberg: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '마을은 걸어서 다니고, 케이블카 역까지는 마을 버스가 다닙니다.',
      en: 'Walk the village; village buses run to the lift stations.',
    },
    apps: [
      ta('sbb'),
    ],
  },
  solothurn: {
    modes: ['walk', 'bus', 'train', 'taxi'],
    howTo: {
      ko: '구시가는 걸어서 다니고, 바이센슈타인은 기차와 곤돌라로 갑니다.',
      en: 'Walk the old town; train and gondola to the Weissenstein.',
    },
    apps: [
      ta('sbb'),
    ],
  },
  schaffhausen: {
    modes: ['walk', 'bus', 'train', 'taxi', 'ferry'],
    howTo: {
      ko: '구시가는 걸어서 다니고, 라인 폭포는 기차나 버스로 10분 남짓입니다.',
      en: 'Walk the old town; the Rhine Falls are about 10 min by train or bus.',
    },
    apps: [
      ta('sbb'),
    ],
  },
  'stein-am-rhein': {
    modes: ['walk', 'train', 'ferry'],
    howTo: {
      ko: '마을은 걸어서 둘러봅니다.',
      en: 'Walk the town.',
    },
    apps: [
      ta('sbb'),
    ],
  },
  appenzell: {
    modes: ['walk', 'train', 'bus'],
    howTo: {
      ko: '마을은 걸어서 다니고, 바서라우엔(에벤알프 케이블카)까지 기차로 약 10분입니다.',
      en: 'Walk the village; Wasserauen (Ebenalp cable car) is about 10 min by train.',
    },
    apps: [
      ta('sbb'),
    ],
  },
  davos: {
    modes: ['bus', 'train', 'walk'],
    howTo: {
      ko: '플라츠와 도르프 사이는 시내버스로 다닙니다.',
      en: 'Town buses link Platz and Dorf.',
    },
    apps: [
      ta('sbb'),
    ],
  },
  fribourg: {
    modes: ['walk', 'bus', 'train', 'taxi'],
    howTo: {
      ko: '윗마을과 아랫마을은 걸어서, 또는 푸니쿨라로 오갑니다.',
      en: 'Walk between the upper and lower towns, or take the funicular.',
    },
    apps: [
      ta('sbb'),
    ],
  },
  murten: {
    modes: ['walk', 'train', 'ferry'],
    howTo: {
      ko: '마을은 걸어서 둘러봅니다.',
      en: 'Walk the town.',
    },
    apps: [
      ta('sbb'),
    ],
  },
  neuchatel: {
    modes: ['walk', 'bus', 'train', 'ferry'],
    howTo: {
      ko: '구시가와 호숫가는 걸어서 다니고, 역에서 호숫가 쪽으로 푸니쿨라 퓡앙뷜이 다닙니다.',
      en: 'Walk the old town and lakefront; the Fun’ambule funicular runs from the station down towards the lake.',
    },
    apps: [
      ta('sbb'),
    ],
  },
  vevey: {
    modes: ['walk', 'bus', 'train', 'ferry'],
    howTo: {
      ko: '호숫가는 걸어서, 몽트뢰까지는 기차·버스·배로 갑니다.',
      en: 'Walk the lakefront; train, bus or boat to Montreux.',
    },
    apps: [
      ta('sbb'),
    ],
  },
  sion: {
    modes: ['walk', 'bus', 'train', 'taxi'],
    howTo: {
      ko: '구시가와 두 언덕은 걸어서 다닙니다.',
      en: 'Walk the old town and both hills.',
    },
    apps: [
      ta('sbb'),
    ],
  },
  'saas-fee': {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '마을 안에 일반 차가 들어오지 못해 걸어서 다닙니다.',
      en: 'Cars are not allowed in the village; walk everywhere.',
    },
    apps: [
      ta('sbb'),
    ],
  },
  leukerbad: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '마을은 걸어서 다닙니다.',
      en: 'Walk the village.',
    },
    apps: [
      ta('sbb'),
    ],
  },
  andermatt: {
    modes: ['walk', 'train', 'bus'],
    howTo: {
      ko: '마을과 쇨레넨 협곡은 걸어서 갈 수 있습니다.',
      en: 'The village and the Schöllenen gorge can be reached on foot.',
    },
    apps: [
      ta('sbb'),
    ],
  },
  winterthur: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '구시가와 시내 미술관은 걸어서 다닙니다. 뢰머홀츠는 역에서 버스를 타거나 언덕길을 걸어 오르고, 테크노라마는 S반이나 버스로 갑니다.',
      en: 'Walk the old town and central museums; take a bus or walk up the hill to the Römerholz, and the S-Bahn or a bus to the Technorama.',
    },
    apps: [
      ta('sbb'),
    ],
  },
  eglisau: {
    modes: ['walk', 'train'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 역에서 강가 옛 마을까지 걸어서 약 10분입니다.',
      en: 'Walk everywhere; the old riverside town is about 10 min on foot from the station.',
    },
    apps: [
      ta('sbb'),
    ],
  },
  vitznau: {
    modes: ['walk', 'bus', 'ferry'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 선착장 바로 앞에서 리기 산악 철도가 출발합니다.',
      en: 'Walk the village; the Rigi railway leaves right opposite the boat pier.',
    },
    apps: [
      ta('sbb'),
    ],
  },
  sursee: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '구시가는 역에서 걸어서 약 10분이고, 호숫가까지도 걸어서 갑니다.',
      en: 'The old town is about 10 min on foot from the station, and the lakeshore is a walk from there.',
    },
    apps: [
      ta('sbb'),
    ],
  },
  altdorf: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '시내는 걸어서 다닙니다. 뷔르글렌과 플뤼엘렌은 버스로 몇 분 거리입니다.',
      en: 'Walk the town; Bürglen and Flüelen are a few minutes by bus.',
    },
    apps: [
      ta('sbb'),
    ],
  },
  flueelen: {
    modes: ['walk', 'bus', 'train', 'ferry'],
    howTo: {
      ko: '역과 선착장이 붙어 있습니다. 알트도르프까지는 버스로 약 6분이고, 뤼틀리와 텔 예배당은 배나 호숫가 길로 갑니다.',
      en: 'Station and pier sit side by side; Altdorf is about 6 min by bus, and the Rütli and Tell’s Chapel are reached by boat or the lakeside path.',
    },
    apps: [
      ta('sbb'),
    ],
  },
  sarnen: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '시내는 걸어서 다닙니다. 플뤼엘리란프트는 역 앞에서 버스로 약 25분입니다.',
      en: 'Walk the town; Flüeli-Ranft is about 25 min by bus from the station.',
    },
    apps: [
      ta('sbb'),
    ],
  },
  'flueeli-ranft': {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '마을과 란프트 협곡은 걸어서 다닙니다. 자르넨·작셀른까지는 버스로 갑니다.',
      en: 'Walk the village and down to the Ranft; take the bus to Sarnen or Sachseln.',
    },
    apps: [
      ta('sbb'),
    ],
  },
  dornach: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '도르나흐아를레스하임역에서 괴테아눔까지 언덕길을 걸어서 약 20분이고, 버스도 다닙니다.',
      en: 'From Dornach-Arlesheim station it is about 20 min uphill on foot to the Goetheanum; buses also run.',
    },
    apps: [
      ta('sbb'),
    ],
  },
  'rapperswil-jona': {
    modes: ['walk', 'bus', 'train', 'ferry'],
    howTo: {
      ko: '구시가와 나무다리, 동물원은 역에서 걸어서 갑니다. 여름엔 취리히까지 배로 오갈 수도 있습니다.',
      en: 'The old town, the footbridge and the zoo are all a walk from the station; in summer you can also go to Zurich by boat.',
    },
    apps: [
      ta('sbb'),
    ],
  },
  'bad-ragaz': {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '시내는 걸어서 다닙니다. 타미나 협곡은 여름철 버스를 타거나 걸어서 가고, 마이엔펠트는 기차로 한 정거장입니다.',
      en: 'Walk the town; reach the Tamina Gorge by the summer bus or on foot, and Maienfeld is one stop by train.',
    },
    apps: [
      ta('sbb'),
    ],
  },
  walenstadt: {
    modes: ['walk', 'bus', 'train', 'ferry'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 팍스말은 발렌슈타트베르크까지 버스를 타고 걸어 오르며, 크빈텐은 배나 호숫가 길로 갑니다.',
      en: 'Walk the village; take the bus to Walenstadtberg and walk up for the Paxmal, and go to Quinten by boat or the lakeside path.',
    },
    apps: [
      ta('sbb'),
    ],
  },
  'la-chaux-de-fonds': {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '역 주변과 박물관은 걸어서 다니고, 언덕 위 메종 블랑슈는 버스를 타거나 걸어 오릅니다. 르로클까지는 기차로 약 7분입니다.',
      en: 'Walk around the station and museum; take a bus or walk up to Maison Blanche. Le Locle is about 7 min by train.',
    },
    apps: [
      ta('sbb'),
    ],
  },
  'le-locle': {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '시내와 몽 성은 걸어서 갑니다. 콜데로슈 물레방아는 역에서 버스로 갑니다.',
      en: 'Walk to the town centre and the Château des Monts; take the bus from the station to the Col-des-Roches mills.',
    },
    apps: [
      ta('sbb'),
    ],
  },
  carouge: {
    modes: ['walk', 'tram'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 제네바 시내와는 트램 12·18번으로 오갑니다.',
      en: 'Walk the old town; trams 12 and 18 link it with central Geneva.',
    },
    apps: [
      ta('sbb'),
    ],
  },
  vienna: {
    modes: ['metro', 'tram', 'bus', 'train', 'rideshare', 'taxi', 'bike', 'walk'],
    airportToCity: {
      ko: 'CAT·ÖBB S7·버스(Vienna Airport Lines). 택시·Uber 대안.',
      en: 'CAT, ÖBB S7, or Vienna Airport Lines bus; taxi/Uber too.',
    },
    howTo: {
      ko: 'Wiener Linien 티켓·WienMobil. U-Bahn·트램이 매우 편합니다.',
      en: 'Wiener Linien tickets and WienMobil. U-Bahn and trams are excellent.',
    },
    apps: [
      ta('wienmobil', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('oebb'),
      ta('citymapper'),
      ta('bolt'),
      ta('free-now', { ko: '면허 택시', en: 'Licensed taxis' }),
      ta('uber'),
    ],
  },
  salzburg: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Salzburg: 기차역·시내버스로 접근합니다. 구시가·명소는 도보·짧은 택시.',
      en: 'Reach Salzburg by rail and local buses; walk or take short taxis for sights.',
    },
    apps: [
      ta('salzburg-verkehr', { ko: '노선·실시간', en: 'Routes, live times' }),
      ta('oebb'),
      ta('bolt'),
      ta('free-now', { ko: '면허 택시', en: 'Licensed taxis' }),
      ta('uber'),
    ],
  },
  innsbruck: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Innsbruck: 기차역·시내버스로 접근합니다. 구시가·명소는 도보·짧은 택시.',
      en: 'Reach Innsbruck by rail and local buses; walk or take short taxis for sights.',
    },
    apps: [
      ta('ivb-tickets-app', { ko: '표 구매', en: 'Tickets' }),
      ta('oebb'),
      ta('bolt'),
      ta('free-now', { ko: '면허 택시', en: 'Licensed taxis' }),
    ],
  },
  graz: {
    modes: ['tram', 'bus', 'train', 'rideshare', 'taxi', 'walk'],
    howTo: {
      ko: 'Graz: 트램·버스가 중심입니다. 구시가는 도보가 편할 때가 많습니다.',
      en: 'Graz centres on trams and buses; the old town is often best on foot.',
    },
    apps: [
      ta('grazmobil', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('oebb'),
      ta('bolt'),
      ta('uber'),
    ],
  },
  linz: {
    modes: ['tram', 'bus', 'train', 'walk'],
    howTo: {
      ko: '구시가는 걸어서 다니고 강 건너와 역은 트램을 탑니다. 푀스틀링베르크는 50번 산악 트램으로 오릅니다.',
      en: 'Walk the old town; trams cross the river and run to the station, and tram 50 climbs the Pöstlingberg.',
    },
    apps: [
      ta('oebb'),
    ],
  },
  durnstein: {
    modes: ['walk', 'bus', 'train', 'ferry'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 크렘스역과는 715번 버스로, 멜크와는 봄~가을 유람선으로 이어집니다.',
      en: 'Walk the village; bus 715 links it to Krems station, and spring-to-autumn boats run to Melk.',
    },
    apps: [
      ta('oebb'),
    ],
  },
  'bad-ischl': {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '시내는 걸어서 다닙니다. 잘츠부르크와는 150번 버스로, 할슈타트와는 버스나 기차로 이어집니다.',
      en: 'Walk around town; bus 150 runs to Salzburg, and buses or trains to Hallstatt.',
    },
    apps: [
      ta('oebb'),
    ],
  },
  werfen: {
    modes: ['walk', 'bus', 'train', 'taxi'],
    howTo: {
      ko: '역에서 마을과 성은 걸어서 갑니다. 얼음 동굴은 여름에 마을에서 셔틀버스가 다니고, 내린 뒤 걷기와 케이블카로 입구까지 오릅니다.',
      en: 'Walk from the station to the village and castle. In summer a shuttle bus runs towards the ice cave, then a walk and a cable car reach the entrance.',
    },
    apps: [
      ta('oebb'),
    ],
  },
  'zell-am-see': {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '첼암제 시내는 걸어서 다닙니다. 카프룬과 빙하·댐은 660번 버스로, 크리믈 폭포는 670번 버스로 갑니다.',
      en: 'Walk around Zell am See; bus 660 runs to Kaprun and its glacier and reservoirs, and bus 670 to the Krimml Falls.',
    },
    apps: [
      ta('oebb'),
    ],
  },
  kitzbuhel: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 하넨캄 곤돌라는 시내에서, 호른 케이블카는 역 건너편에서 탑니다.',
      en: 'Walk the old town; the Hahnenkamm gondola leaves from town and the Horn cable car from across the station.',
    },
    apps: [
      ta('oebb'),
    ],
  },
  bregenz: {
    modes: ['walk', 'bus', 'train', 'ferry'],
    howTo: {
      ko: '시내는 걸어서 다닙니다. 린다우는 기차로, 여름엔 보덴 호수 유람선으로도 갑니다.',
      en: 'Walk the centre; Lindau is a short train ride away, or a boat trip on Lake Constance in summer.',
    },
    apps: [
      ta('oebb'),
    ],
  },
  klagenfurt: {
    modes: ['walk', 'bus', 'train', 'ferry'],
    howTo: {
      ko: '구시가는 걸어서 다니고 호숫가와 미니문두스는 시내버스로 갑니다. 여름엔 호수 유람선이 다닙니다.',
      en: 'Walk the old town; city buses run to the lake and Minimundus, and boats cross the lake in summer.',
    },
    apps: [
      ta('oebb'),
    ],
  },
  hallstatt: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Hallstatt: 기차·산악열차·버스·케이블카 조합이 기본입니다. 자동차 규제를 확인하세요.',
      en: 'Hallstatt usually needs train, mountain rail, bus, and cableways—check car restrictions.',
    },
    apps: [
      ta('oebb'),
    ],
    tip: {
      ko: '구시가는 차가 제한되는 구간이 많습니다. 외곽 주차장·셔틀을 이용하세요.',
      en: 'Historic cores often restrict cars—use outer parking and shuttles.',
    },
  },
  'st-wolfgang': {
    modes: ['walk', 'bus', 'ferry'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 스트로블·바트 이슐과는 546번 버스로, 호숫가 마을과는 봄~가을 배로 이어집니다.',
      en: 'Walk the village; bus 546 runs to Strobl and Bad Ischl, and spring-to-autumn boats link the lakeside villages.',
    },
    apps: [
      ta('oebb'),
    ],
  },
  melk: {
    modes: ['walk', 'train', 'ferry'],
    howTo: {
      ko: '역에서 수도원까지 걸어서 갑니다. 봄~가을엔 뒤른슈타인·크렘스와 유람선으로 이어집니다.',
      en: 'Walk from the station to the abbey; spring-to-autumn boats link Dürnstein and Krems.',
    },
    apps: [
      ta('oebb'),
    ],
  },
  eisenstadt: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '아이젠슈타트 시내는 걸어서 다닙니다. 루스트와 호숫가 마을은 버스로 갑니다.',
      en: 'Walk around Eisenstadt; buses run to Rust and the lakeside villages.',
    },
    apps: [
      ta('oebb'),
    ],
  },
  alpbach: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '브릭슬레크역에서 620번 버스로 마을까지 옵니다. 마을은 걸어서 다닙니다.',
      en: 'Bus 620 runs from Brixlegg station to the village, which is easy to walk.',
    },
    apps: [
      ta('oebb'),
    ],
  },
  rust: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '작은 마을이라 걸어 다니고, 호숫가까지는 자전거가 편합니다.',
      en: 'A small town to walk; a bike is handy for the lakeshore.',
    },
    apps: [
      ta('oebb'),
    ],
  },
  krems: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '구시가와 쿤스트마일레는 걸어서 다닙니다. 뒤른슈타인은 715번 버스로 약 20분입니다.',
      en: 'Walk the old town and the Kunstmeile; Dürnstein is about 20 min by bus 715.',
    },
    apps: [
      ta('oebb'),
    ],
  },
  baden: {
    modes: ['walk', 'train', 'tram'],
    howTo: {
      ko: '시내와 온천 공원은 걸어서 다닙니다. 빈과는 기차나 바트너반 트램으로 이어집니다.',
      en: 'Walk the centre and the spa park; trains and the Badner Bahn tram link it to Vienna.',
    },
    apps: [
      ta('oebb'),
    ],
  },
  steyr: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다.',
      en: 'Walk the old town.',
    },
    apps: [
      ta('oebb'),
    ],
  },
  gmunden: {
    modes: ['walk', 'tram', 'train', 'ferry'],
    howTo: {
      ko: '시내와 호숫가는 걸어 다니고, 역과 시내는 트라운 호수 트램으로 이어집니다.',
      en: 'Walk the centre and the lakefront; the Traunsee tram links the station and the town.',
    },
    apps: [
      ta('oebb'),
    ],
  },
  mondsee: {
    modes: ['walk', 'bus', 'ferry'],
    howTo: {
      ko: '마을은 걸어서 다닙니다.',
      en: 'Walk the town.',
    },
    apps: [
      ta('oebb'),
    ],
  },
  'st-gilgen': {
    modes: ['walk', 'bus', 'ferry'],
    howTo: {
      ko: '마을은 걸어서 다니고, 잘츠부르크·바트이슐은 150번 버스, 장크트볼프강은 봄~가을 유람선으로 갑니다.',
      en: 'Walk the village; bus 150 runs to Salzburg and Bad Ischl, and spring-to-autumn boats to St. Wolfgang.',
    },
    apps: [
      ta('oebb'),
    ],
  },
  krimml: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '폭포 길은 걸어서 오르고, 첼암제와는 670번 버스로 이어집니다.',
      en: 'Walk up the waterfall path; bus 670 links the village to Zell am See.',
    },
    apps: [
      ta('oebb'),
    ],
  },
  'hall-in-tirol': {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '구시가는 걸어서 다니고, 역에서 위쪽 광장까지 걸어서 약 10분입니다.',
      en: 'Walk the old town; the upper square is about 10 min on foot from the station.',
    },
    apps: [
      ta('oebb'),
    ],
  },
  rattenberg: {
    modes: ['walk', 'train'],
    howTo: {
      ko: '구시가는 걸어서 10분이면 끝에서 끝까지 닿습니다.',
      en: 'The old town is about 10 min on foot from end to end.',
    },
    apps: [
      ta('oebb'),
    ],
  },
  kufstein: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '구시가와 요새는 걸어서 다닙니다.',
      en: 'Walk the old town and the fortress.',
    },
    apps: [
      ta('oebb'),
    ],
  },
  villach: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '시내는 걸어서 다니고, 온천과 성터는 버스로 갑니다.',
      en: 'Walk the centre; buses go to the spa and the castle.',
    },
    apps: [
      ta('oebb'),
    ],
  },
  velden: {
    modes: ['walk', 'bus', 'train', 'ferry'],
    howTo: {
      ko: '호숫가는 걸어서 다니고, 다른 호숫가 마을은 유람선이나 버스로 갑니다.',
      en: 'Walk the lakefront; boats and buses go to the other lakeside villages.',
    },
    apps: [
      ta('oebb'),
    ],
  },
  heiligenblut: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '마을은 걸어서 다니고, 여름엔 산악 도로 위까지 버스가 다닙니다.',
      en: 'Walk the village; in summer buses run up the mountain road.',
    },
    apps: [
      ta('oebb'),
    ],
  },
  semmering: {
    modes: ['walk', 'train', 'bus'],
    howTo: {
      ko: '마을과 전망대는 걸어서 다니고, 철도 산책로로 역 사이를 걷습니다.',
      en: 'Walk the village and viewpoints, and the railway trail between stations.',
    },
    apps: [
      ta('oebb'),
    ],
  },
  'bad-gastein': {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '중심가는 걸어서 다니지만 비탈이 가파르고, 계곡 마을 사이는 버스가 다닙니다.',
      en: 'Walk the centre (steep), with buses along the valley.',
    },
    apps: [
      ta('oebb'),
    ],
  },
  riegersburg: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '성과 마을은 걸어서 다니고, 초콜릿 공방까지는 약 3km라 버스나 택시를 탑니다.',
      en: 'Walk the castle and village; the chocolate factory is about 3 km away by bus or taxi.',
    },
    apps: [
      ta('oebb'),
    ],
  },
  mariazell: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '시내는 걸어서 다니고, 케이블카와 호수까지는 걷거나 버스를 탑니다.',
      en: 'Walk the town; walk or take a bus to the cable car and the lake.',
    },
    apps: [
      ta('oebb'),
    ],
  },
  admont: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '마을과 수도원은 걸어서 다니고, 국립공원은 버스나 차로 갑니다.',
      en: 'Walk the village and the abbey; the national park is reached by bus or car.',
    },
    apps: [
      ta('oebb'),
    ],
  },
  schladming: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '시내는 걸어서 다니고, 람자우와 다흐슈타인은 버스를 탑니다.',
      en: 'Walk the town; buses go to Ramsau and the Dachstein.',
    },
    apps: [
      ta('oebb'),
    ],
  },
  'bad-aussee': {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '시내는 걸어서 다니고, 호수들과 소금 광산은 버스로 갑니다.',
      en: 'Walk the town; buses go to the lakes and the salt mine.',
    },
    apps: [
      ta('oebb'),
    ],
  },
  seefeld: {
    modes: ['walk', 'train'],
    howTo: {
      ko: '마을은 걸어서 다닙니다.',
      en: 'Walk the village.',
    },
    apps: [
      ta('oebb'),
    ],
  },
  mayrhofen: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '마을은 걸어서 다니고, 힌터툭스는 버스를 탑니다.',
      en: 'Walk the village; buses go to Hintertux.',
    },
    apps: [
      ta('oebb'),
    ],
  },
  lienz: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '시내는 걸어서 다니고, 브루크 성까지는 걸어서 약 20분입니다.',
      en: 'Walk the centre; Bruck Castle is about 20 min on foot.',
    },
    apps: [
      ta('oebb'),
    ],
  },
  feldkirch: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 리히텐슈타인 파두츠까지 버스로 약 40분입니다.',
      en: 'Walk the old town; Vaduz in Liechtenstein is about 40 min by bus.',
    },
    apps: [
      ta('oebb'),
    ],
  },
  // —— li ——
  vaduz: {
    modes: ['bus', 'taxi', 'walk'],
    airportToCity: {
      ko: '인근 공항에서 버스·택시·렌터로 Vaduz에 들어옵니다. 배차가 많지 않을 수 있으니 시간을 확인하세요.',
      en: 'Reach Vaduz from the nearest airport by bus, taxi, or rental—check sparse schedules.',
    },
    howTo: {
      ko: 'Vaduz: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Vaduz is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
      ta('sbb'),
    ],
  },
  schaan: {
    modes: ['bus', 'taxi', 'walk'],
    airportToCity: {
      ko: '인근 공항에서 버스·택시·렌터로 Schaan에 들어옵니다. 배차가 많지 않을 수 있으니 시간을 확인하세요.',
      en: 'Reach Schaan from the nearest airport by bus, taxi, or rental—check sparse schedules.',
    },
    howTo: {
      ko: 'Schaan: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Schaan is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
      ta('sbb'),
    ],
  },
  malbun: {
    modes: ['bus', 'taxi', 'walk'],
    airportToCity: {
      ko: '인근 공항에서 버스·택시·렌터로 Malbun에 들어옵니다. 배차가 많지 않을 수 있으니 시간을 확인하세요.',
      en: 'Reach Malbun from the nearest airport by bus, taxi, or rental—check sparse schedules.',
    },
    howTo: {
      ko: 'Malbun: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Malbun is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
      ta('sbb'),
    ],
  },
  balzers: {
    modes: ['bus', 'taxi', 'walk'],
    howTo: {
      ko: '마을 안은 걸어서 둘러보고, 파두츠·샨까지는 LIEmobil 버스로 다닙니다.',
      en: 'Walk around Balzers; LIEmobil buses link it with Vaduz and Schaan.',
    },
    apps: [
      ta('sbb'),
    ],
  },
  triesenberg: {
    modes: ['bus', 'taxi', 'walk'],
    howTo: {
      ko: '마을 안은 걸어서 둘러보고, 파두츠·샨까지는 LIEmobil 버스로 다닙니다.',
      en: 'Walk around Triesenberg; LIEmobil buses link it with Vaduz and Schaan.',
    },
    apps: [
      ta('sbb'),
    ],
  },
  'eschen-nendeln': {
    modes: ['bus', 'taxi', 'walk'],
    howTo: {
      ko: '마을 안은 걸어서 둘러보고, 파두츠·샨까지는 LIEmobil 버스로 다닙니다.',
      en: 'Walk around Eschen-Nendeln; LIEmobil buses link it with Vaduz and Schaan.',
    },
    apps: [
      ta('sbb'),
    ],
  },
  schellenberg: {
    modes: ['bus', 'taxi', 'walk'],
    howTo: {
      ko: '마을 안은 걸어서 둘러보고, 파두츠·샨까지는 LIEmobil 버스로 다닙니다.',
      en: 'Walk around Schellenberg; LIEmobil buses link it with Vaduz and Schaan.',
    },
    apps: [
      ta('sbb'),
    ],
  },
  // —— cz ——
  'melnik-cz': {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '구시가는 작아 걸어서 다닙니다.',
      en: 'The old town is small and walkable.',
    },
    apps: [
    ],
  },
  konopiste: {
    modes: ['walk', 'bus', 'taxi', 'train'],
    howTo: {
      ko: '역에서 성까지 걸어가거나 택시를 탑니다.',
      en: 'Walk or take a taxi from the station to the castle.',
    },
    apps: [
    ],
  },
  tabor: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '구시가는 걸어서 다니고, 역에서 시내버스가 다닙니다.',
      en: 'Walk the old town; city buses run from the station.',
    },
    apps: [
    ],
  },
  trebon: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '작은 마을이라 걸어서 다니고, 연못 둘레는 자전거가 좋습니다.',
      en: 'A small town on foot; cycle around the ponds.',
    },
    apps: [
    ],
  },
  'jindrichuv-hradec': {
    modes: ['walk', 'bus', 'train', 'taxi'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다.',
      en: 'The old town is walkable.',
    },
    apps: [
    ],
  },
  slavonice: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '마을은 작아 걸어서 다닙니다.',
      en: 'A tiny town on foot.',
    },
    apps: [
    ],
  },
  sumava: {
    modes: ['bus', 'walk', 'taxi', 'train'],
    howTo: {
      ko: '호수 주변은 자전거가 좋고, 국립공원은 차가 편합니다.',
      en: 'Cycle round the lake; a car is easiest for the park.',
    },
    apps: [
    ],
  },
  'marianske-lazne': {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '역과 온천 지구 사이엔 트롤리버스가 다닙니다.',
      en: 'Trolleybuses run between the station and the spa quarter.',
    },
    apps: [
    ],
  },
  cheb: {
    modes: ['walk', 'bus', 'train', 'taxi'],
    howTo: {
      ko: '구시가는 걸어서 다니고, 프란티슈코비라즈네는 기차로 약 10분입니다.',
      en: 'Walk the old town; Františkovy Lázně is about 10 min by train.',
    },
    apps: [
    ],
  },
  terezin: {
    modes: ['bus', 'walk', 'taxi'],
    howTo: {
      ko: '테레진과 리토메르지체 사이엔 버스가 다닙니다.',
      en: 'Buses link Terezín and Litoměřice.',
    },
    apps: [
    ],
  },
  liberec: {
    modes: ['tram', 'bus', 'walk', 'taxi'],
    howTo: {
      ko: '트램이 시내와 예스테드 케이블카 아래 역을 잇습니다.',
      en: 'Trams link the centre and the Ještěd cable-car station.',
    },
    apps: [
    ],
  },
  'hradec-kralove': {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내버스·트롤리버스가 역과 구시가를 잇습니다.',
      en: 'Buses and trolleybuses link the station and old town.',
    },
    apps: [
    ],
  },
  kuks: {
    modes: ['walk', 'train'],
    howTo: {
      ko: '역에서 병원까지 걸어가고, 베들레헴까지는 숲길을 걷습니다.',
      en: 'Walk from the station to the hospital and through the woods to Bethlehem.',
    },
    apps: [
    ],
  },
  adrspach: {
    modes: ['walk', 'train', 'bus'],
    howTo: {
      ko: '역에서 입구까지 바로 걸어가고, 테플리체 바위까지 산길로 이어집니다.',
      en: 'The entrance is right by the station; a trail continues to Teplice.',
    },
    apps: [
    ],
  },
  krkonose: {
    modes: ['bus', 'walk', 'taxi'],
    howTo: {
      ko: '산마을 사이 버스가 다니지만 드물어, 계획을 미리 세우는 게 좋습니다.',
      en: 'Buses link the mountain villages but are infrequent; plan ahead.',
    },
    apps: [
    ],
  },
  pardubice: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '트롤리버스가 역과 구시가를 잇습니다.',
      en: 'Trolleybuses link the station and old town.',
    },
    apps: [
    ],
  },
  trebic: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다닙니다.',
      en: 'The town is walkable.',
    },
    apps: [
    ],
  },
  zdar: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내에서 성과 성당까지 약 3km로, 버스나 걷기로 갑니다.',
      en: 'The castle and church are about 3 km from town by bus or on foot.',
    },
    apps: [
    ],
  },
  slavkov: {
    modes: ['walk', 'bus', 'taxi', 'train'],
    howTo: {
      ko: '성은 역에서 걸어가고, 평화 기념비는 차나 택시가 편합니다.',
      en: 'Walk to the castle; a car or taxi is easiest for the Cairn of Peace.',
    },
    apps: [
    ],
  },
  pernstejn: {
    modes: ['walk', 'train'],
    howTo: {
      ko: '역에서 성까지 걸어서 오릅니다.',
      en: 'Walk up from the station.',
    },
    apps: [
    ],
  },
  jeseniky: {
    modes: ['bus', 'walk', 'train', 'taxi'],
    howTo: {
      ko: '산마을 사이 버스가 드물어 차가 편합니다.',
      en: 'Buses between the mountain villages are sparse; a car is easiest.',
    },
    apps: [
    ],
  },
  zlin: {
    modes: ['bus', 'walk', 'taxi'],
    howTo: {
      ko: '트롤리버스가 시내를 다닙니다.',
      en: 'Trolleybuses run through the town.',
    },
    apps: [
    ],
  },
  luhacovice: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '온천 지구는 걸어서 다닙니다.',
      en: 'The spa quarter is walkable.',
    },
    apps: [
    ],
  },
  velehrad: {
    modes: ['bus', 'walk', 'taxi', 'train'],
    howTo: {
      ko: '우헤르스케흐라디슈테에서 벨레흐라드·모드라로 버스가 다닙니다.',
      en: 'Buses run from Uherské Hradiště to Velehrad and Modrá.',
    },
    apps: [
    ],
  },
  roznov: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '푸스테브니까지는 버스와 리프트로 오릅니다.',
      en: 'Reach Pustevny by bus and chairlift.',
    },
    apps: [
    ],
  },
  ostrava: {
    modes: ['tram', 'bus', 'walk', 'taxi'],
    howTo: {
      ko: '트램이 역·시내·돌니 비트코비체를 잇습니다.',
      en: 'Trams link the stations, the centre and Dolní Vítkovice.',
    },
    apps: [
    ],
  },
  stramberk: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '마을은 걸어서 다니고, 코프르지브니체까지 버스로 약 10분입니다.',
      en: 'Walk the village; Kopřivnice is about 10 min by bus.',
    },
    apps: [
    ],
  },
  opava: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고 트롤리버스도 있습니다.',
      en: 'Walk the centre; trolleybuses also run.',
    },
    apps: [
    ],
  },
  prague: {
    modes: ['metro', 'tram', 'bus', 'train', 'rideshare', 'taxi', 'walk'],
    airportToCity: {
      ko: '공항 버스 119→Nádraží Veleslavín 메트로 A, 또는 공항 버스 100.',
      en: 'Bus 119 to metro A (Veleslavín) or airport bus 100.',
    },
    howTo: {
      ko: 'PID Litacka/관광권. 메트로·트램 환승. 택시보다 Bolt·Uber를 쓰세요.',
      en: 'PID Litacka/tourist pass. Metro+tram transfers. Prefer Bolt/Uber to street taxis.',
    },
    apps: [
      ta('pid-litacka', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('cd'),
      ta('citymapper'),
      ta('bolt'),
      ta('uber'),
    ],
  },
  plzen: {
    modes: ['walk', 'tram', 'bus', 'taxi'],
    howTo: {
      ko: '구시가와 양조장은 걸어서 다닙니다. 중앙역에서 광장까지 걸어서 약 15분이고 트램도 있습니다.',
      en: 'Walk the old town and to the brewery; the square is about 15 min on foot from the main station, or take a tram.',
    },
    apps: [
      ta('cd'),
    ],
  },
  'kutna-hora': {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '세들레츠(중앙역 근처)와 구시가는 약 3km 떨어져 있어 연결 열차나 버스를 탑니다. 구시가는 걸어서 다닙니다.',
      en: 'Sedlec (by the main station) and the old town are about 3 km apart—use the connecting train or a bus; walk the old town.',
    },
    apps: [
      ta('cd'),
    ],
  },
  telc: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 버스터미널에서 광장까지 걸어서 약 10분입니다.',
      en: 'Walk everywhere; the square is about 10 min on foot from the bus station.',
    },
    apps: [
      ta('cd'),
    ],
  },
  mikulov: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 레드니체·발티체는 버스로 갑니다.',
      en: 'Walk the town; take a bus to Lednice and Valtice.',
    },
    apps: [
      ta('cd'),
    ],
  },
  znojmo: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 역에서 광장까지 걸어서 약 15분이고, 포도밭과 국립공원은 차나 자전거로 갑니다.',
      en: 'Walk the old town, about 15 min on foot from the station; go by car or bike to the vineyards and national park.',
    },
    apps: [
      ta('cd'),
    ],
  },
  brno: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Brno: 기차역·시내버스로 접근합니다. 구시가·명소는 도보·짧은 택시.',
      en: 'Reach Brno by rail and local buses; walk or take short taxis for sights.',
    },
    apps: [
      ta('cd'),
      ta('bolt'),
      ta('uber'),
    ],
  },
  'cesky-krumlov': {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Cesky Krumlov: 기차역·시내버스로 접근합니다. 구시가·명소는 도보·짧은 택시.',
      en: 'Reach Cesky Krumlov by rail and local buses; walk or take short taxis for sights.',
    },
    apps: [
      ta('cd'),
    ],
    tip: {
      ko: '구시가는 차가 제한되는 구간이 많습니다. 외곽 주차장·셔틀을 이용하세요.',
      en: 'Historic cores often restrict cars—use outer parking and shuttles.',
    },
  },
  'karlovy-vary': {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Karlovy Vary: 기차역·시내버스로 접근합니다. 구시가·명소는 도보·짧은 택시.',
      en: 'Reach Karlovy Vary by rail and local buses; walk or take short taxis for sights.',
    },
    apps: [
      ta('cd'),
      ta('bolt'),
    ],
  },
  hrensko: {
    modes: ['walk', 'bus', 'ferry'],
    howTo: {
      ko: '마을과 등산로는 걸어서 다닙니다. 데친과는 434번 버스가, 독일 쪽 쇤나역과는 엘베강 나룻배가 잇습니다.',
      en: 'Walk the village and trails; bus 434 links Děčín, and a ferry crosses the Elbe to Schöna station in Germany.',
    },
    apps: [
      ta('cd'),
    ],
  },
  olomouc: {
    modes: ['walk', 'tram', 'bus', 'train'],
    howTo: {
      ko: '중앙역에서 구시가까지 트램으로 약 10분이고, 구시가는 걸어서 다닙니다. 스바티 코페체크는 11번 버스로 갑니다.',
      en: 'About 10 min by tram from the main station to the old town, which you walk; bus 11 climbs to Svatý Kopeček.',
    },
    apps: [
      ta('cd'),
    ],
  },
  'ceske-budejovice': {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Ceske Budejovice: 기차역·시내버스로 접근합니다. 구시가·명소는 도보·짧은 택시.',
      en: 'Reach Ceske Budejovice by rail and local buses; walk or take short taxis for sights.',
    },
    apps: [
      ta('cd'),
      ta('bolt'),
    ],
  },
  lednice: {
    modes: ['bus', 'train', 'walk'],
    howTo: {
      ko: '레드니체와 발티체 사이는 버스로 약 20분입니다. 발티체엔 기차역이 있고, 레드니체는 브르제츨라프에서 버스로 갑니다.',
      en: 'Buses link Lednice and Valtice in about 20 minutes; Valtice has a station, and Lednice is reached by bus from Břeclav.',
    },
    apps: [
      ta('cd'),
    ],
  },
  litomysl: {
    modes: ['bus', 'walk'],
    howTo: {
      ko: '작은 도시라 걸어서 다닙니다. 프라하에서 버스로 옵니다.',
      en: 'The town is small enough to walk; buses come from Prague.',
    },
    apps: [
      ta('cd'),
    ],
  },
  kromeriz: {
    modes: ['train', 'bus', 'walk'],
    howTo: {
      ko: '역에서 성과 정원까지 걸어서 갑니다.',
      en: 'Walk from the station to the castle and gardens.',
    },
    apps: [
      ta('cd'),
    ],
  },
  'cesky-raj': {
    modes: ['train', 'bus', 'walk'],
    howTo: {
      ko: '투르노프·이친에서 버스와 걷는 길로 바위 지대와 성을 잇습니다.',
      en: 'Buses and marked trails link the rock towns and castles from Turnov and Jičín.',
    },
    apps: [
      ta('cd'),
    ],
  },
  // —— sk ——
  bratislava: {
    modes: ['tram', 'bus', 'train', 'rideshare', 'taxi', 'walk'],
    howTo: {
      ko: 'Bratislava: 트램·버스가 중심입니다. 구시가는 도보가 편할 때가 많습니다.',
      en: 'Bratislava centres on trams and buses; the old town is often best on foot.',
    },
    apps: [
      ta('trainline'),
      ta('bolt'),
      ta('uber'),
    ],
  },
  kosice: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Kosice: 기차역·시내버스로 접근합니다. 구시가·명소는 도보·짧은 택시.',
      en: 'Reach Kosice by rail and local buses; walk or take short taxis for sights.',
    },
    apps: [
      ta('trainline'),
      ta('bolt'),
    ],
  },
  bardejov: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '성벽 안 구시가는 걸어서 다닙니다. 온천 마을은 시내버스로 갑니다.',
      en: 'Walk the walled old town; take the town bus to the spa.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  poprad: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Poprad: 기차역·시내버스로 접근합니다. 구시가·명소는 도보·짧은 택시.',
      en: 'Reach Poprad by rail and local buses; walk or take short taxis for sights.',
    },
    apps: [
      ta('trainline'),
      ta('bolt'),
    ],
  },
  levoca: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '성벽 안 구시가는 걸어서 다닙니다. 스피시 성은 버스가 적어 차나 택시가 편합니다.',
      en: 'Walk the walled old town; Spiš Castle is easiest by car or taxi, as buses are few.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  'banska-bystrica': {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Banska Bystrica: 기차역·시내버스로 접근합니다. 구시가·명소는 도보·짧은 택시.',
      en: 'Reach Banska Bystrica by rail and local buses; walk or take short taxis for sights.',
    },
    apps: [
      ta('trainline'),
      ta('bolt'),
    ],
  },
  'banska-stiavnica': {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '구시가는 비탈길이라 걸어서 다닙니다. 역에서 구시가까지는 버스를 타는 편이 편합니다.',
      en: 'Walk the hilly old town; take the bus up from the station.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  trencin: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Trencin: 기차역·시내버스로 접근합니다. 구시가·명소는 도보·짧은 택시.',
      en: 'Reach Trencin by rail and local buses; walk or take short taxis for sights.',
    },
    apps: [
      ta('trainline'),
      ta('bolt'),
    ],
  },
  trnava: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다.',
      en: 'Walk the old town.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  piestany: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내와 온천 섬은 걸어서 다닙니다.',
      en: 'Walk the centre and Spa Island.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  skalica: {
    modes: ['walk', 'bus', 'taxi', 'bike'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다.',
      en: 'Walk the old town.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  bojnice: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을은 걸어서, 프리에비자역과는 시내버스로 다닙니다.',
      en: 'Walk the town; town buses link Prievidza station.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  komarno: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다닙니다.',
      en: 'Walk the centre.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  zilina: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '구시가는 걸어서, 부다틴 성은 버스로 갑니다.',
      en: 'Walk the old town; take a bus to Budatín Castle.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  'liptovsky-mikulas': {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 동굴과 호수는 버스나 택시로 갑니다.',
      en: 'Walk the centre; bus or taxi to the caves and lake.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  ruzomberok: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 블콜리네츠는 택시나 차로 갑니다.',
      en: 'Walk the centre; taxi or car to Vlkolínec.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  'oravsky-podzamok': {
    modes: ['walk', 'train', 'bus'],
    howTo: {
      ko: '마을과 성은 걸어서, 목조 교회는 차로 다닙니다.',
      en: 'Walk the village and castle; a car helps for the wooden churches.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  martin: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 마을 박물관은 버스나 택시로 갑니다.',
      en: 'Walk the centre; bus or taxi to the village museum.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  zvolen: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다닙니다.',
      en: 'Walk the centre.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  kremnica: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다.',
      en: 'Walk the old town.',
    },
    apps: [
    ],
  },
  presov: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '구시가는 걸어서, 솔리바르는 시내버스로 갑니다.',
      en: 'Walk the old town; city bus to Solivar.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  kezmarok: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다.',
      en: 'Walk the old town.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  'stara-lubovna': {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '광장은 걸어서, 성은 버스나 택시로 갑니다.',
      en: 'Walk the square; bus or taxi to the castle.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  roznava: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '구시가는 걸어서, 근교는 버스나 차로 다닙니다.',
      en: 'Walk the old town; bus or car for the surroundings.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  nitra: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '구시가와 성은 걸어서 다닙니다. 역과 터미널은 시내버스로 이어집니다.',
      en: 'Walk the old town and castle; town buses link the station and bus terminal.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  // —— hu ——
  szentendre: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 스칸젠은 HÉV역 앞에서 버스로 갑니다.',
      en: 'Walk the town; take a bus from the HÉV station to the Skanzen.',
    },
    apps: [
      ta('budapestgo'),
    ],
  },
  gyor: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 판논할마는 버스터미널에서 버스로 갑니다.',
      en: 'Walk the old town; buses to Pannonhalma leave from the bus station.',
    },
    apps: [
      ta('mav'),
    ],
  },
  sopron: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 페르퇴드와 페르퇴라코시는 버스로 갑니다.',
      en: 'Walk the old town; buses go to Fertőd and Fertőrákos.',
    },
    apps: [
      ta('mav'),
    ],
  },
  szekesfehervar: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '구시가는 걸어서 다니고, 보리 성은 버스로 갑니다.',
      en: 'Walk the old town; take a bus to Bory Castle.',
    },
    apps: [
    ],
  },
  veszprem: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내버스가 역과 시내를 잇습니다.',
      en: 'City buses link the station and centre.',
    },
    apps: [
    ],
  },
  balatonfured: {
    modes: ['walk', 'bus', 'ferry', 'taxi'],
    howTo: {
      ko: '호숫가는 걸어서 다니고, 티하니는 버스나 배로 갑니다.',
      en: 'Walk the lakefront; bus or boat to Tihany.',
    },
    apps: [
    ],
  },
  sumeg: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '시내에서 성까지 걸어서 오릅니다.',
      en: 'Walk up from the town to the castle.',
    },
    apps: [
    ],
  },
  esztergom: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '역에서 시내까지 버스가 다니고, 대성당 언덕은 걸어서 오릅니다.',
      en: 'Buses run from the station; walk up the basilica hill.',
    },
    apps: [
    ],
  },
  koszeg: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '구시가는 작아 걸어서 다닙니다.',
      en: 'The old town is small and walkable.',
    },
    apps: [
    ],
  },
  heviz: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '작은 마을이라 걸어서 다니고, 케스트헤이까지 버스가 자주 다닙니다.',
      en: 'A small town on foot; frequent buses to Keszthely.',
    },
    apps: [
    ],
  },
  villany: {
    modes: ['walk', 'bus', 'train', 'taxi'],
    howTo: {
      ko: '마을은 걸어서 다니고, 근교는 버스로 갑니다.',
      en: 'Walk the village; buses to nearby towns.',
    },
    apps: [
    ],
  },
  matra: {
    modes: ['bus', 'walk', 'taxi'],
    howTo: {
      ko: '죈죄시에서 산마을로 버스가 다닙니다.',
      en: 'Buses run up from Gyöngyös to the mountain villages.',
    },
    apps: [
    ],
  },
  miskolc: {
    modes: ['tram', 'bus', 'walk', 'taxi'],
    howTo: {
      ko: '트램과 버스로 다니고, 릴러퓌레드엔 버스·숲 열차가 다닙니다.',
      en: 'Trams and buses; buses and the forest railway go to Lillafüred.',
    },
    apps: [
    ],
  },
  aggtelek: {
    modes: ['bus', 'walk'],
    howTo: {
      ko: '버스가 하루 몇 번뿐이라 시간을 미리 확인합니다.',
      en: 'Only a few buses a day; check times ahead.',
    },
    apps: [
    ],
  },
  sarospatak: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '시내는 걸어서 다닙니다.',
      en: 'The town is walkable.',
    },
    apps: [
    ],
  },
  kecskemet: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 부거츠는 차나 투어로 갑니다.',
      en: 'Walk the centre; take a car or tour to Bugac.',
    },
    apps: [
    ],
  },
  kalocsa: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '작은 도시라 걸어서 다닙니다.',
      en: 'A small town on foot.',
    },
    apps: [
    ],
  },
  godollo: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '역에서 궁전까지 걸어갑니다.',
      en: 'Walk from the station to the palace.',
    },
    apps: [
    ],
  },
  'visegrad-hu': {
    modes: ['bus', 'walk', 'ferry', 'taxi'],
    howTo: {
      ko: '강가에서 성채까지 버스가 오르거나 걸어서 오릅니다.',
      en: 'A bus climbs to the citadel, or walk up.',
    },
    apps: [
    ],
  },
  budapest: {
    modes: ['metro', 'tram', 'bus', 'train', 'ferry', 'rideshare', 'taxi', 'walk'],
    airportToCity: {
      ko: '100E 버스 또는 지하철 환승. 택시·Bolt도 흔합니다.',
      en: 'Bus 100E or metro with transfer; taxi/Bolt common.',
    },
    howTo: {
      ko: 'BudapestGO·여행권. 메트로·트램 4/6. 다뉴브 페리는 관광용으로 좋아요.',
      en: 'BudapestGO/passes. Metro and trams 4/6. Danube ferries are fun for sightseeing.',
    },
    apps: [
      ta('budapestgo', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('mav'),
      ta('bolt', { ko: '우버 대체', en: 'Uber alternative' }),
    ],
  },
  debrecen: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Debrecen: 기차역·시내버스로 접근합니다. 구시가·명소는 도보·짧은 택시.',
      en: 'Reach Debrecen by rail and local buses; walk or take short taxis for sights.',
    },
    apps: [
      ta('mav'),
      ta('bolt', { ko: '우버 대체', en: 'Uber alternative' }),
    ],
  },
  pecs: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Pecs: 기차역·시내버스로 접근합니다. 구시가·명소는 도보·짧은 택시.',
      en: 'Reach Pecs by rail and local buses; walk or take short taxis for sights.',
    },
    apps: [
      ta('mav'),
      ta('bolt', { ko: '우버 대체', en: 'Uber alternative' }),
    ],
  },
  szeged: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Szeged: 기차역·시내버스로 접근합니다. 구시가·명소는 도보·짧은 택시.',
      en: 'Reach Szeged by rail and local buses; walk or take short taxis for sights.',
    },
    apps: [
      ta('mav'),
      ta('bolt', { ko: '우버 대체', en: 'Uber alternative' }),
    ],
  },
  tihany: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '마을과 수도원은 걸어서 다닙니다. 발라톤퓌레드와는 7355번 버스가 다니고, 호수 건너 샨토드로 가는 카페리가 있습니다(겨울엔 쉬는 기간이 있음).',
      en: 'Walk the village and abbey; bus 7355 runs to Balatonfüred, and a car ferry crosses to Szántód (with a winter break).',
    },
    apps: [
      ta('mav'),
    ],
  },
  holloko: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 버스편이 적으니 돌아가는 시간을 먼저 확인하세요.',
      en: 'Walk the village; buses are few, so check the return times first.',
    },
    apps: [
      ta('mav'),
    ],
  },
  tokaj: {
    modes: ['walk', 'bus', 'train', 'taxi'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 역은 마을에서 걸어서 약 15분이고, 사로슈퍼터크는 기차로 갑니다.',
      en: 'Walk the town; the station is about 15 min away on foot, and trains go to Sárospatak.',
    },
    apps: [
      ta('mav'),
    ],
  },
  keszthely: {
    modes: ['walk', 'bus', 'train', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다닙니다. 헤비즈는 버스로 약 30분, 바다초니는 기차로 갑니다.',
      en: 'Walk the town; Hévíz is about 30 min by bus and trains go to Badacsony.',
    },
    apps: [
      ta('mav'),
    ],
  },
  vac: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '구시가와 강변은 걸어서 다닙니다. 역에서 광장까지 걸어서 약 15분입니다.',
      en: 'Walk the old town and the riverside; the main square is about 15 min on foot from the station.',
    },
    apps: [
      ta('mav'),
    ],
  },
  tata: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '성과 호숫가는 걸어서 다닙니다. 역에서 성까지는 시내버스가 편합니다.',
      en: 'Walk the castle and the lakeshore; take a local bus from the station to the castle.',
    },
    apps: [
      ta('mav'),
    ],
  },
  badacsony: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '마을과 포도밭 길은 걸어서 다닙니다.',
      en: 'Walk the village and the vineyard lanes.',
    },
    apps: [
      ta('mav'),
    ],
  },
  pannonhalma: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '역에서 수도원까지 오르막을 걸어서 약 30분입니다.',
      en: 'It is about 30 min uphill on foot from the station to the abbey.',
    },
    apps: [
      ta('mav'),
    ],
  },
  fertod: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '궁전과 마을은 걸어서 다닙니다.',
      en: 'Walk the palace and the village.',
    },
    apps: [
      ta('mav'),
    ],
  },
  siklos: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '시내는 걸어서 다니고, 하르카니까지는 버스로 약 10분입니다.',
      en: 'Walk the town; Harkány is about 10 min by bus.',
    },
    apps: [
      ta('mav'),
    ],
  },
  siofok: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '시내와 호숫가는 걸어서 다닙니다.',
      en: 'Walk the town and the lakeshore.',
    },
    apps: [
      ta('mav'),
    ],
  },
  szilvasvarad: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '마을과 계곡은 걸어서 다닙니다.',
      en: 'Walk the village and the valley.',
    },
    apps: [
      ta('mav'),
    ],
  },
  hajduszoboszlo: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '온천 주변은 걸어서 다니고, 역에서 온천까지는 시내버스를 탑니다.',
      en: 'Walk around the spa; take a local bus from the station.',
    },
    apps: [
      ta('mav'),
    ],
  },
  hortobagy: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '마을은 걸어서 다니고, 초원은 마차 투어로 봅니다.',
      en: 'Walk the village; see the grassland on a carriage tour.',
    },
    apps: [
      ta('mav'),
    ],
  },
  gyula: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '성과 온천, 시내는 걸어서 다닙니다.',
      en: 'Walk between the castle, the spa and the centre.',
    },
    apps: [
      ta('mav'),
    ],
  },
  szombathely: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '시내 중심은 걸어서 다니고, 민속촌까지는 시내버스를 탑니다.',
      en: 'Walk the centre; take a local bus to the museum village.',
    },
    apps: [
      ta('mav'),
    ],
  },
  sarvar: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '성과 온천, 시내는 걸어서 다닙니다.',
      en: 'Walk between the castle, the spa and the centre.',
    },
    apps: [
      ta('mav'),
    ],
  },
  oriszentpeter: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '마을 안은 걸어서 다니고, 설러푀와 벨레메르는 차나 자전거가 편합니다.',
      en: 'Walk the village; Szalafő and Velemér are easier by car or bike.',
    },
    apps: [
      ta('mav'),
    ],
  },
  zirc: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '수도원과 수목원, 박물관은 걸어서 다닙니다.',
      en: 'Walk between the abbey, the arboretum and the museum.',
    },
    apps: [
      ta('mav'),
    ],
  },
  mohacs: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '시내는 걸어서 다니고, 전투 기념지까지는 차나 택시가 편합니다.',
      en: 'Walk the town; take a car or taxi to the battle memorial.',
    },
    apps: [
      ta('mav'),
    ],
  },
  szigetvar: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '시내는 걸어서 다니고, 우정 공원은 시내에서 차로 약 10분입니다.',
      en: 'Walk the town; the Friendship Park is about 10 min by car.',
    },
    apps: [
      ta('mav'),
    ],
  },
  kaposvar: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '시내는 걸어서 다니고, 로마 언덕의 빌라까지는 시내버스나 택시를 탑니다.',
      en: 'Walk the centre; take a local bus or taxi up Róma Hill to the villa.',
    },
    apps: [
      ta('mav'),
    ],
  },
  mezokovesd: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '시내와 허더시 지구는 걸어서 다닙니다. 온천까지는 시내버스가 다닙니다.',
      en: 'Walk the centre and the Hadas quarter; a local bus runs to the spa.',
    },
    apps: [
      ta('mav'),
    ],
  },
  nyiregyhaza: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '시내는 걸어서 다니고, 쇼슈토까지는 시내버스를 탑니다.',
      en: 'Walk the centre; take a local bus out to Sóstó.',
    },
    apps: [
      ta('mav'),
    ],
  },
  eger: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Eger: 기차역·시내버스로 접근합니다. 구시가·명소는 도보·짧은 택시.',
      en: 'Reach Eger by rail and local buses; walk or take short taxis for sights.',
    },
    apps: [
      ta('mav'),
      ta('bolt', { ko: '우버 대체', en: 'Uber alternative' }),
    ],
  },
  // —— pl ——
  warsaw: {
    modes: ['metro', 'tram', 'bus', 'train', 'rideshare', 'taxi', 'walk'],
    airportToCity: {
      ko: 'SKM/기차·버스 175/188. 택시·Bolt도 흔합니다.',
      en: 'SKM/rail or buses 175/188; taxi/Bolt common.',
    },
    howTo: {
      ko: 'ZTM 티켓·Warsaw City Card. 메트로 2개 노선 + 트램.',
      en: 'ZTM tickets/Warsaw City Card. Two metro lines plus trams.',
    },
    apps: [
      ta('jakdojade', { ko: '시내 교통 표·길찾기', en: 'City transport tickets and routes' }),
      ta('pkp'),
      ta('bolt', { ko: '우버보다 빠른 편', en: 'Often faster than Uber' }),
      ta('uber'),
    ],
  },
  lodz: {
    modes: ['tram', 'walk', 'bus'],
    howTo: {
      ko: '표트르코프스카 거리는 걸어서 다니고, 마누팍투라와 EC1은 트램으로 이어집니다.',
      en: 'Walk Piotrkowska; trams link Manufaktura and EC1.',
    },
    apps: [
      ta('pkp'),
      ta('bolt', { ko: '우버보다 빠른 편', en: 'Often faster than Uber' }),
      ta('uber'),
    ],
  },
  krakow: {
    modes: ['tram', 'bus', 'train', 'rideshare', 'taxi', 'walk'],
    airportToCity: {
      ko: '공항에서 시내까지 공항버스·기차·택시(또는 라이드앱)를 이용하세요. Krakow 도심까지 보통 20–60분입니다.',
      en: 'Airport bus, train, or taxi/ride-hail into Krakow—usually 20–60 minutes to the centre.',
    },
    howTo: {
      ko: 'Krakow: 트램·버스가 중심입니다. 구시가는 도보가 편할 때가 많습니다.',
      en: 'Krakow centres on trams and buses; the old town is often best on foot.',
    },
    apps: [
      ta('jakdojade', { ko: '시내 교통 표·길찾기', en: 'City transport tickets and routes' }),
      ta('pkp'),
      ta('bolt', { ko: '우버보다 빠른 편', en: 'Often faster than Uber' }),
      ta('uber'),
    ],
  },
  czestochowa: {
    modes: ['walk', 'tram', 'bus'],
    howTo: {
      ko: '역에서 야스나 구라까지 성모 마리아 대로를 따라 걸어서 약 25분입니다.',
      en: 'About 25 min on foot along Holy Mary Avenue from the station to Jasna Góra.',
    },
    apps: [
      ta('pkp'),
      ta('bolt', { ko: '우버보다 빠른 편', en: 'Often faster than Uber' }),
      ta('uber'),
    ],
  },
  gdansk: {
    modes: ['tram', 'bus', 'train', 'rideshare', 'taxi', 'walk'],
    airportToCity: {
      ko: '공항에서 시내까지 공항버스·기차·택시(또는 라이드앱)를 이용하세요. Gdansk 도심까지 보통 20–60분입니다.',
      en: 'Airport bus, train, or taxi/ride-hail into Gdansk—usually 20–60 minutes to the centre.',
    },
    howTo: {
      ko: 'Gdansk: 트램·버스가 중심입니다. 구시가는 도보가 편할 때가 많습니다.',
      en: 'Gdansk centres on trams and buses; the old town is often best on foot.',
    },
    apps: [
      ta('jakdojade', { ko: '시내 교통 표·길찾기', en: 'City transport tickets and routes' }),
      ta('pkp'),
      ta('bolt', { ko: '우버보다 빠른 편', en: 'Often faster than Uber' }),
      ta('uber'),
    ],
  },
  malbork: {
    modes: ['walk', 'train'],
    howTo: {
      ko: '역에서 성까지 걸어서 약 15분입니다.',
      en: 'About 15 min on foot from the station to the castle.',
    },
    apps: [
      ta('pkp'),
    ],
  },
  wroclaw: {
    modes: ['tram', 'bus', 'train', 'rideshare', 'taxi', 'walk'],
    airportToCity: {
      ko: '공항에서 시내까지 공항버스·기차·택시(또는 라이드앱)를 이용하세요. Wroclaw 도심까지 보통 20–60분입니다.',
      en: 'Airport bus, train, or taxi/ride-hail into Wroclaw—usually 20–60 minutes to the centre.',
    },
    howTo: {
      ko: 'Wroclaw: 트램·버스가 중심입니다. 구시가는 도보가 편할 때가 많습니다.',
      en: 'Wroclaw centres on trams and buses; the old town is often best on foot.',
    },
    apps: [
      ta('jakdojade', { ko: '시내 교통 표·길찾기', en: 'City transport tickets and routes' }),
      ta('pkp'),
      ta('bolt', { ko: '우버보다 빠른 편', en: 'Often faster than Uber' }),
      ta('uber'),
    ],
  },
  poznan: {
    modes: ['tram', 'bus', 'train', 'rideshare', 'taxi', 'walk'],
    howTo: {
      ko: 'Poznan: 트램·버스가 중심입니다. 구시가는 도보가 편할 때가 많습니다.',
      en: 'Poznan centres on trams and buses; the old town is often best on foot.',
    },
    apps: [
      ta('peka', { ko: '표 구매', en: 'Tickets' }),
      ta('jakdojade', { ko: '시내 교통 표·길찾기', en: 'City transport tickets and routes' }),
      ta('pkp'),
      ta('bolt', { ko: '우버보다 빠른 편', en: 'Often faster than Uber' }),
      ta('uber'),
    ],
  },
  zakopane: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Zakopane: 기차역·시내버스로 접근합니다. 구시가·명소는 도보·짧은 택시.',
      en: 'Reach Zakopane by rail and local buses; walk or take short taxis for sights.',
    },
    apps: [
      ta('pkp'),
      ta('uber'),
    ],
  },
  sopot: {
    modes: ['walk', 'train', 'bus', 'rideshare', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 그단스크·그디니아는 SKM 근교 열차로 오갑니다.',
      en: 'Walk the town; take the SKM suburban train to Gdańsk and Gdynia.',
    },
    apps: [
      ta('jakdojade', { ko: '시내 교통 표·길찾기', en: 'City transport tickets and routes' }),
      ta('pkp'),
      ta('bolt', { ko: '우버보다 빠른 편', en: 'Often faster than Uber' }),
      ta('uber'),
    ],
  },
  gdynia: {
    modes: ['bus', 'train', 'walk', 'rideshare', 'taxi'],
    howTo: {
      ko: '시내는 버스와 트롤리버스, 걸어서 다니고, 그단스크·소폿은 SKM 근교 열차로 갑니다.',
      en: 'Buses, trolleybuses and walking in town; the SKM suburban train to Gdańsk and Sopot.',
    },
    apps: [
      ta('jakdojade', { ko: '시내 교통 표·길찾기', en: 'City transport tickets and routes' }),
      ta('pkp'),
      ta('bolt', { ko: '우버보다 빠른 편', en: 'Often faster than Uber' }),
      ta('uber'),
    ],
  },
  szczecin: {
    modes: ['tram', 'bus', 'train', 'rideshare', 'taxi', 'walk'],
    howTo: {
      ko: '트램과 버스가 중심이고, 구시가는 걸어서 다닙니다.',
      en: 'Trams and buses; the old town on foot.',
    },
    apps: [
      ta('jakdojade', { ko: '시내 교통 표·길찾기', en: 'City transport tickets and routes' }),
      ta('pkp'),
      ta('bolt', { ko: '우버보다 빠른 편', en: 'Often faster than Uber' }),
      ta('uber'),
    ],
  },
  olsztyn: {
    modes: ['tram', 'bus', 'walk', 'taxi'],
    howTo: {
      ko: '트램과 버스가 있고, 구시가는 걸어서 다닙니다.',
      en: 'Trams and buses; the old town on foot.',
    },
    apps: [
      ta('pkp'),
    ],
  },
  katowice: {
    modes: ['tram', 'bus', 'train', 'rideshare', 'taxi', 'walk'],
    howTo: {
      ko: '트램과 버스가 중심이고, 니키쇼비에츠는 시내에서 버스로 갑니다.',
      en: 'Trams and buses; Nikiszowiec is a bus ride from the centre.',
    },
    apps: [
      ta('jakdojade', { ko: '시내 교통 표·길찾기', en: 'City transport tickets and routes' }),
      ta('pkp'),
      ta('bolt', { ko: '우버보다 빠른 편', en: 'Often faster than Uber' }),
      ta('uber'),
    ],
  },
  tarnow: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '역에서 구시가까지 걸어서 다닙니다.',
      en: 'Walk from the station to the old town.',
    },
    apps: [
      ta('pkp'),
    ],
  },
  rzeszow: {
    modes: ['bus', 'walk', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 원추트는 기차나 버스로 갑니다.',
      en: 'Walk the centre; Łańcut by train or bus.',
    },
    apps: [
      ta('pkp'),
    ],
  },
  przemysl: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 언덕길이 많습니다.',
      en: 'Walk the old town; expect hills.',
    },
    apps: [
      ta('pkp'),
    ],
  },
  walbrzych: {
    modes: ['bus', 'train', 'taxi', 'walk'],
    howTo: {
      ko: '크시옹성은 시내버스나 택시로 가고, 오수프카는 차가 편합니다.',
      en: 'City bus or taxi to Książ; a car helps for Osówka.',
    },
    apps: [
      ta('pkp'),
    ],
  },
  'jelenia-gora': {
    modes: ['bus', 'walk', 'taxi'],
    howTo: {
      ko: '시내버스로 치에플리체와 호이니크 아래까지 갑니다.',
      en: 'City buses run to Cieplice and the foot of Chojnik.',
    },
    apps: [
      ta('pkp'),
    ],
  },
  karpacz: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을과 등산로는 걸어서 다닙니다.',
      en: 'Walk the village and trails.',
    },
    apps: [
    ],
  },
  gniezno: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '역에서 대성당까지 걸어서 다닙니다.',
      en: 'Walk from the station to the cathedral.',
    },
    apps: [
      ta('pkp'),
    ],
  },
  zamosc: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다.',
      en: 'Walk the old town.',
    },
    apps: [
      ta('pkp'),
    ],
  },
  'kazimierz-dolny': {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '마을은 걸어서 다닙니다.',
      en: 'Walk the village.',
    },
    apps: [
    ],
  },
  sandomierz: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다.',
      en: 'Walk the old town.',
    },
    apps: [
      ta('pkp'),
    ],
  },
  bialowieza: {
    modes: ['walk', 'bike', 'bus'],
    howTo: {
      ko: '마을과 숲길은 걸어서나 자전거로 다닙니다.',
      en: 'Walk or cycle the village and forest paths.',
    },
    apps: [
    ],
  },
  leba: {
    modes: ['walk', 'bike', 'bus'],
    howTo: {
      ko: '마을은 걸어서 다니고, 국립공원은 자전거나 셔틀로 갑니다.',
      en: 'Walk the village; bike or shuttle to the national park.',
    },
    apps: [
    ],
  },
  swinoujscie: {
    modes: ['walk', 'bus', 'ferry', 'bike'],
    howTo: {
      ko: '해변 쪽은 걸어서 다니고, 강 건너 역·등대 쪽은 무료 도시 페리로 오갑니다.',
      en: 'Walk the beach side; free city ferries cross to the station and lighthouse side.',
    },
    apps: [
      ta('pkp'),
    ],
  },
  kolobrzeg: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '역과 해변, 구시가는 걸어서 다닙니다.',
      en: 'Walk between station, beach and old town.',
    },
    apps: [
      ta('pkp'),
    ],
  },
  frombork: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '마을은 걸어서 다닙니다.',
      en: 'Walk the town.',
    },
    apps: [
    ],
  },
  mikolajki: {
    modes: ['walk', 'bike', 'ferry', 'taxi'],
    howTo: {
      ko: '마을은 걸어서 다니고, 근교는 차나 자전거가 편합니다.',
      en: 'Walk the village; a car or bike helps further out.',
    },
    apps: [
    ],
  },
  elblag: {
    modes: ['tram', 'bus', 'walk', 'taxi'],
    howTo: {
      ko: '트램과 버스가 있고, 구시가는 걸어서 다닙니다.',
      en: 'Trams and buses; the old town on foot.',
    },
    apps: [
      ta('pkp'),
    ],
  },
  bialystok: {
    modes: ['bus', 'walk', 'taxi'],
    howTo: {
      ko: '시내는 버스와 걸어서 다닙니다.',
      en: 'Buses and walking in town.',
    },
    apps: [
      ta('pkp'),
    ],
  },
  tykocin: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '마을은 걸어서 다닙니다.',
      en: 'Walk the town.',
    },
    apps: [
    ],
  },
  plock: {
    modes: ['bus', 'walk', 'taxi'],
    howTo: {
      ko: '시내는 버스와 걸어서 다닙니다.',
      en: 'Buses and walking in town.',
    },
    apps: [
      ta('pkp'),
    ],
  },
  lowicz: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 니에보루프·아르카디아는 버스나 차로 갑니다.',
      en: 'Walk the town; bus or car to Nieborów and Arkadia.',
    },
    apps: [
      ta('pkp'),
    ],
  },
  kielce: {
    modes: ['bus', 'walk', 'taxi'],
    howTo: {
      ko: '시내는 버스와 걸어서 다닙니다.',
      en: 'Buses and walking in town.',
    },
    apps: [
      ta('pkp'),
    ],
  },
  pszczyna: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '역에서 성까지 걸어서 다닙니다.',
      en: 'Walk from the station to the castle.',
    },
    apps: [
      ta('pkp'),
    ],
  },
  swidnica: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '역과 광장, 교회는 걸어서 다닙니다.',
      en: 'Walk between station, square and church.',
    },
    apps: [
      ta('pkp'),
    ],
  },
  klodzko: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '구시가와 요새는 걸어서 다닙니다. 언덕길이 많습니다.',
      en: 'Walk the old town and fortress; expect hills.',
    },
    apps: [
      ta('pkp'),
    ],
  },
  opole: {
    modes: ['bus', 'walk', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 모슈나는 차로 갑니다.',
      en: 'Walk the centre; drive to Moszna.',
    },
    apps: [
      ta('pkp'),
    ],
  },
  'zielona-gora': {
    modes: ['bus', 'walk', 'taxi'],
    howTo: {
      ko: '시내는 버스와 걸어서 다닙니다.',
      en: 'Buses and walking in town.',
    },
    apps: [
      ta('pkp'),
    ],
  },
  torun: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Torun: 기차역·시내버스로 접근합니다. 구시가·명소는 도보·짧은 택시.',
      en: 'Reach Torun by rail and local buses; walk or take short taxis for sights.',
    },
    apps: [
      ta('pkp'),
      ta('bolt', { ko: '우버보다 빠른 편', en: 'Often faster than Uber' }),
      ta('uber'),
    ],
  },
  lublin: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '구시가와 성은 걸어서 다닙니다. 마이다네크는 시내버스로 갑니다.',
      en: 'Walk the old town and castle; take a city bus to Majdanek.',
    },
    apps: [
      ta('pkp'),
      ta('bolt', { ko: '우버보다 빠른 편', en: 'Often faster than Uber' }),
      ta('uber'),
    ],
  },
  // —— es ——
  madrid: {
    modes: ['metro', 'bus', 'train', 'rideshare', 'taxi', 'walk'],
    airportToCity: {
      ko: '메트로 8호선 또는 Cercanías·공항 버스(Express). 택시 고정요금 구간이 있습니다.',
      en: 'Metro line 8, Cercanías, or Airport Express bus. Flat-rate taxi options to the center.',
    },
    howTo: {
      ko: 'Tarjeta Multi / 관광 티켓. 메트로+버스 환승. Citymapper·공식 Metro de Madrid 앱이 편합니다.',
      en: 'Tarjeta Multi or tourist passes. Metro+bus transfers. Citymapper or Metro de Madrid apps help.',
    },
    apps: [
      ta('citymapper'),
      ta('metro-madrid'),
      ta('bolt'),
      ta('cabify', { ko: '우버 대체', en: 'Uber alternative' }),
      ta('free-now', { ko: '면허 택시', en: 'Licensed taxis' }),
      ta('uber'),
    ],
    tip: {
      ko: '공항–시내 택시는 공식 스탠드 이용. 야간에는 메트로 막차 시간을 확인하세요.',
      en: 'Use official airport taxi ranks. Check last metro times at night.',
    },
  },
  barcelona: {
    modes: ['metro', 'tram', 'bus', 'train', 'rideshare', 'taxi', 'bike', 'walk'],
    airportToCity: {
      ko: 'Aerobus·메트로 L9·RENFE. 시내까지 약 30–45분. 택시·Cabify도 흔합니다.',
      en: 'Aerobus, metro L9, or RENFE (~30–45 min). Taxis and Cabify are common.',
    },
    howTo: {
      ko: 'T-Casual·Hola Barcelona 카드. TMB 메트로·버스·트램 통합. 스마트폰 태핑 가능 구간이 늘고 있습니다.',
      en: 'T-Casual or Hola Barcelona. TMB metro/bus/tram integrated; contactless tap expanding.',
    },
    apps: [
      ta('citymapper'),
      ta('tmb'),
      ta('bolt'),
      ta('cabify', { ko: '우버 대체', en: 'Uber alternative' }),
      ta('free-now', { ko: '면허 택시', en: 'Licensed taxis' }),
      ta('uber'),
    ],
    tip: {
      ko: '사그라다 파밀리아·고딕 지구는 메트로+도보. 소매치기 주의로 가방은 앞으로.',
      en: 'Sagrada Família and Gothic Quarter: metro + walk. Watch for pickpockets—bag in front.',
    },
  },
  palma: {
    modes: ['bus', 'train', 'metro', 'rideshare', 'taxi', 'walk'],
    airportToCity: {
      ko: '공항 버스·택시로 시내 약 20분. 메트로 연결도 있습니다.',
      en: 'Airport bus/taxi ~20 min; metro links exist too.',
    },
    howTo: {
      ko: 'EMT 시내버스·메트로. 마요르카 섬 열차로 Sóller 등. 구시가는 도보.',
      en: 'EMT buses and metro. Island trains toward Sóller etc. Old town is walkable.',
    },
    apps: [
      ta('emt-palma', { ko: '노선·실시간', en: 'Routes, live times' }),
      ta('tib-mallorca', { ko: '노선·실시간', en: 'Routes, live times' }),
      ta('renfe'),
      ta('uber'),
    ],
  },
  cadiz: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 기차역이 구시가 입구에 있습니다.',
      en: 'Walk the old town; the station is at its edge.',
    },
    apps: [
      ta('renfe'),
    ],
  },
  leon: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다.',
      en: 'Walk the old town.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  burgos: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 역에서 시내는 버스로 갑니다.',
      en: 'Walk the old town; buses link the station to the centre.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  murcia: {
    modes: ['walk', 'bus', 'tram'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 트램은 북쪽 신시가지로 갑니다.',
      en: 'Walk the old town; the tram serves the northern districts.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  cartagena: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다.',
      en: 'Walk the old town.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  'vitoria-gasteiz': {
    modes: ['walk', 'tram', 'bus'],
    howTo: {
      ko: '중심가는 걸어서 다니고, 트램이 시내를 가로지릅니다.',
      en: 'Walk the centre; the tram crosses the city.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  'a-coruna': {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '중심가는 걸어서 다니고, 헤라클레스의 탑까지는 버스나 해변 산책로로 갑니다.',
      en: 'Walk the centre; reach the Tower of Hercules by bus or along the promenade.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  lugo: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '성벽 안 구시가는 걸어서 다닙니다.',
      en: 'Walk the old town inside the walls.',
    },
    apps: [
      ta('alsa'),
    ],
  },
  sarria: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 사모스는 택시나 차가 편합니다.',
      en: 'Walk the town; a taxi or car is easiest for Samos.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  vigo: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '중심가는 걸어서 다니고, 해변과 공항엔 버스가 갑니다. 가파른 거리엔 야외 에스컬레이터가 있습니다.',
      en: 'Walk the centre; buses run to the beaches and airport, and outdoor escalators help on the steep streets.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  pontevedra: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '구시가는 차가 없어 걸어서 다닙니다.',
      en: 'The old town is car-free; walk everywhere.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  'las-palmas': {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '시내는 시내버스로 다니고, 섬 곳곳은 글로벌 버스가 잇습니다.',
      en: 'Use city buses in town; Global buses cover the island.',
    },
    apps: [
    ],
  },
  lanzarote: {
    modes: ['bus', 'taxi'],
    howTo: {
      ko: '명소가 섬 곳곳에 흩어져 있고 버스가 드물어, 렌터카나 투어가 편합니다.',
      en: 'The sights are spread around the island and buses are infrequent; a hire car or tour is easiest.',
    },
    apps: [
    ],
  },
  gijon: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '중심가는 걸어서 다니고, 라보랄까지는 버스를 탑니다.',
      en: 'Walk the centre; take a bus to the Laboral.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  valladolid: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '중심가는 걸어서 다닙니다.',
      en: 'Walk the centre.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  astorga: {
    modes: ['walk'],
    howTo: {
      ko: '마을은 걸어서 다닙니다.',
      en: 'Walk the town.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  ponferrada: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 라스 메둘라스는 차나 택시가 편합니다.',
      en: 'Walk the old town; a car or taxi is easiest for Las Médulas.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  almagro: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '마을은 걸어서 다닙니다.',
      en: 'Walk the town.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  siguenza: {
    modes: ['walk'],
    howTo: {
      ko: '마을은 걸어서 다닙니다.',
      en: 'Walk the town.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  antequera: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다닙니다. 엘 토르칼은 차나 택시가 편합니다.',
      en: 'Walk the town; a car or taxi is easiest for El Torcal.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  huesca: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 근교 성과 산은 차가 편합니다.',
      en: 'Walk the town; a car is easiest for the castles and mountains.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  cadaques: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 크레우스곶은 차나 여름 꼬마 기차를 이용합니다.',
      en: 'Walk the village; use a car or the summer road train for Cap de Creus.',
    },
    apps: [
    ],
  },
  peniscola: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을과 해변은 걸어서 다닙니다. 역까지는 버스나 택시를 탑니다.',
      en: 'Walk the village and beach; take a bus or taxi to the station.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  'santo-domingo-de-la-calzada': {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 수도원은 차가 편합니다.',
      en: 'Walk the town; a car is easiest for the monasteries.',
    },
    apps: [
      ta('alsa'),
    ],
  },
  logrono: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '시내는 걸어서 다닙니다. 하로까지는 기차나 버스, 엘시에고는 차가 편합니다.',
      en: 'Walk the town; take a train or bus to Haro, and a car is easiest for Elciego.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  pamplona: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 역은 강 건너라 버스를 탑니다.',
      en: 'Walk the old town; the station is across the river, so take a bus.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  santander: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '중심가는 걸어서, 사르디네로와 막달레나는 시내버스로 갑니다.',
      en: 'Walk the centre; city buses go to El Sardinero and La Magdalena.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  oviedo: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 나랑코 성당은 버스나 걸어서 약 30분입니다.',
      en: 'Walk the old town; Naranco is a bus ride or about 30 min uphill on foot.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  teruel: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 알바라신은 차가 편합니다.',
      en: 'Walk the old town; a car is easiest for Albarracín.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  caceres: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다.',
      en: 'Walk the old town.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  merida: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '유적들이 시내에 모여 있어 걸어서 다닙니다.',
      en: 'The ruins are close together, so walk.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  ubeda: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '구시가는 걸어서 다니고, 바에사는 버스로 갑니다.',
      en: 'Walk the old town; take the bus to Baeza.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  jerez: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '시내는 걸어서 다닙니다. 카디스·세비야와 근교 열차로 이어집니다.',
      en: 'Walk the centre; trains link it to Cádiz and Seville.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  tarifa: {
    modes: ['walk', 'bus', 'ferry'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 해변과 바엘로 클라우디아는 차가 편합니다.',
      en: 'Walk the town; a car is easiest for the beaches and Baelo Claudia.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  almeria: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '시내는 걸어서 다닙니다. 카보 데 가타와 타베르나스는 차가 편합니다.',
      en: 'Walk the centre; a car is easiest for Cabo de Gata and Tabernas.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  alicante: {
    modes: ['walk', 'tram', 'bus'],
    howTo: {
      ko: '시내는 걸어서 다니고, 해안 트램이 북쪽 해변 마을로 이어집니다.',
      en: 'Walk the centre; the coastal tram runs to beach towns to the north.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  ibiza: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다닙니다. 해변은 버스로 가고, 섬 서쪽은 차가 편합니다.',
      en: 'Walk the town; buses reach the beaches, and a car is easiest for the west coast.',
    },
    apps: [
    ],
  },
  menorca: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마온과 시우타데야는 걸어서 다니고, 두 도시는 버스로 이어집니다. 만은 여름 버스나 차로 갑니다.',
      en: 'Walk Mahón and Ciutadella, linked by bus; reach the coves by summer bus or car.',
    },
    apps: [
    ],
  },
  tenerife: {
    modes: ['tram', 'bus', 'taxi'],
    howTo: {
      ko: '라 라구나와 산타 크루스는 트램으로 이어집니다. 섬 일주와 테이데는 차가 편합니다.',
      en: 'A tram links La Laguna and Santa Cruz; a car is easiest for Teide and the rest of the island.',
    },
    apps: [
    ],
  },
  marrakech: {
    modes: ['walk', 'taxi', 'bus'],
    howTo: {
      ko: '메디나는 걸어서 다닙니다. 신시가지와 공항은 프티 택시나 공항버스로 갑니다.',
      en: 'Walk the medina; take a petit taxi or the airport bus to the new town and airport.',
    },
    apps: [
    ],
  },
  essaouira: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '메디나는 걸어서 다닙니다.',
      en: 'Walk the medina.',
    },
    apps: [
    ],
  },
  merzouga: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '사막은 낙타나 사륜구동차로 들어갑니다.',
      en: 'The desert is reached by camel or 4×4.',
    },
    apps: [
    ],
  },
  fez: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '메디나는 걸어서만 다닙니다. 신시가지와 역은 프티 택시로 갑니다.',
      en: 'The medina is on foot only; take a petit taxi to the new town and station.',
    },
    apps: [
    ],
  },
  chefchaouen: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '마을은 걸어서 다닙니다(계단이 많습니다).',
      en: 'Walk the town (expect lots of steps).',
    },
    apps: [
    ],
  },
  tangier: {
    modes: ['walk', 'taxi', 'bus'],
    howTo: {
      ko: '구시가는 걸어서, 동굴·곶은 택시로 갑니다.',
      en: 'Walk the old town; take a taxi to the caves and cape.',
    },
    apps: [
    ],
  },
  rabat: {
    modes: ['walk', 'tram', 'taxi'],
    howTo: {
      ko: '구시가는 걸어서, 셸라와 신시가지는 트램이나 택시로 갑니다.',
      en: 'Walk the old town; take the tram or a taxi to Chellah and the new town.',
    },
    apps: [
    ],
  },
  casablanca: {
    modes: ['tram', 'taxi', 'walk', 'train'],
    howTo: {
      ko: '트램 노선과 프티 택시로 다닙니다. 공항은 기차(ONCF)로 갑니다.',
      en: 'Get around by tram and petit taxi; the airport train is run by ONCF.',
    },
    apps: [
    ],
  },
  meknes: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '메디나는 걸어서, 볼루빌리스와 물레이 이드리스는 택시를 대절해 갑니다.',
      en: 'Walk the medina; hire a taxi for Volubilis and Moulay Idriss.',
    },
    apps: [
    ],
  },
  ifrane: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 국립공원은 차나 택시로 갑니다.',
      en: 'Walk the town; car or taxi to the national park.',
    },
    apps: [
    ],
  },
  tetouan: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '메디나는 걸어서, 셰프샤우엔은 차로 약 1시간 15분입니다.',
      en: 'Walk the medina; Chefchaouen is about 1 hr 15 by car.',
    },
    apps: [
    ],
  },
  asilah: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '작은 마을이라 걸어서 다닙니다. 역에서 메디나까지는 택시로 갑니다.',
      en: 'A small town to walk; take a taxi from the station to the medina.',
    },
    apps: [
    ],
  },
  'al-hoceima': {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 국립공원과 먼 해변은 차나 택시로 갑니다.',
      en: 'Walk the town; car or taxi to the park and outlying beaches.',
    },
    apps: [
    ],
  },
  'el-jadida': {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '요새와 바닷가는 걸어서, 역에서는 택시로 갑니다.',
      en: 'Walk the fortress and seafront; taxi from the station.',
    },
    apps: [
    ],
  },
  ouarzazate: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 아이트 벤 하두는 택시나 투어로 갑니다.',
      en: 'Walk the town; taxi or tour to Aït Benhaddou.',
    },
    apps: [
    ],
  },
  tinghir: {
    modes: ['taxi'],
    howTo: {
      ko: '협곡은 택시나 차로 갑니다. 우아르자자트에서 차로 약 3시간, 메르주가까지 약 3시간 30분입니다.',
      en: 'Taxi or car to the gorges; about 3 hr by car from Ouarzazate and 3 hr 30 to Merzouga.',
    },
    apps: [
    ],
  },
  agadir: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '해변은 걸어서, 카스바 언덕과 수크는 택시로 갑니다.',
      en: 'Walk the beachfront; taxi to the kasbah hill and souk.',
    },
    apps: [
    ],
  },
  taroudant: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '메디나는 걸어서 다닙니다. 아가디르에서 차로 약 1시간 15분입니다.',
      en: 'Walk the medina; about 1 hr 15 by car from Agadir.',
    },
    apps: [
    ],
  },
  tunis: {
    modes: ['walk', 'tram', 'train', 'taxi'],
    howTo: {
      ko: '메디나는 걸어서, 시내는 경전철(메트로 레제르)과 택시로, 카르타고·시디 부 사이드는 TGM 근교 열차로 갑니다.',
      en: 'Walk the medina, use the light rail (métro léger) and taxis in town, and the TGM suburban train to Carthage and Sidi Bou Said.',
    },
    apps: [
    ],
  },
  sousse: {
    modes: ['walk', 'train', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 모나스티르·마흐디아는 사헬 전철로, 카이루안은 루아지로 갑니다.',
      en: 'Walk the town; take the Sahel metro to Monastir and Mahdia and a louage to Kairouan.',
    },
    apps: [
    ],
  },
  monastir: {
    modes: ['walk', 'train', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 수스·마흐디아는 사헬 전철로 갑니다.',
      en: 'Walk the town; take the Sahel metro to Sousse and Mahdia.',
    },
    apps: [
    ],
  },
  kairouan: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '메디나와 대모스크는 걸어서 다닙니다.',
      en: 'Walk between the medina and the Great Mosque.',
    },
    apps: [
    ],
  },
  cairo: {
    modes: ['metro', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: '지하철 3개 노선과 호출 앱(우버·카림)으로 다닙니다. 피라미드·박물관은 차로 갑니다.',
      en: 'Use the three metro lines and ride-hailing (Uber, Careem); the pyramids and museum are reached by car.',
    },
    apps: [
    ],
  },
  luxor: {
    modes: ['walk', 'taxi', 'ferry', 'bike'],
    howTo: {
      ko: '동안은 걸어서, 서안 유적은 택시를 하루 빌려 다닙니다. 강은 공공 페리로 건넙니다.',
      en: 'Walk the east bank; hire a taxi for the day for the west bank, crossing the river by public ferry.',
    },
    apps: [
    ],
  },
  aswan: {
    modes: ['walk', 'taxi', 'ferry'],
    howTo: {
      ko: '강변은 걸어서, 섬과 서안은 배로, 필레·댐은 택시로 갑니다.',
      en: 'Walk the corniche; boats go to the islands and west bank, taxis to Philae and the dam.',
    },
    apps: [
    ],
  },
  alexandria: {
    modes: ['walk', 'tram', 'taxi', 'rideshare'],
    howTo: {
      ko: '코르니시는 걸어서, 그 밖은 택시·호출 앱이나 옛 트램으로 다닙니다.',
      en: 'Walk the Corniche; use taxis, ride-hailing or the old trams elsewhere.',
    },
    apps: [
    ],
  },
  hurghada: {
    modes: ['taxi', 'rideshare', 'bus'],
    howTo: {
      ko: '리조트와 시내는 택시나 호출 앱으로 다닙니다.',
      en: 'Use taxis or ride-hailing between the resorts and town.',
    },
    apps: [
    ],
  },
  rashid: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 알렉산드리아에서는 차나 택시로 갑니다(약 50분).',
      en: 'Walk the town; car or taxi from Alexandria (about 50 min).',
    },
    apps: [
    ],
  },
  faiyum: {
    modes: ['taxi', 'walk'],
    howTo: {
      ko: '근교는 차를 빌리거나 투어로 다닙니다. 카이로에서 차로 약 1시간 15분입니다.',
      en: 'Hire a car or join a tour for the surroundings; about 1 hr 15 by car from Cairo.',
    },
    apps: [
    ],
  },
  bahariya: {
    modes: ['taxi'],
    howTo: {
      ko: '사막은 투어 차량(사륜구동)으로만 다닙니다. 카이로에서 차로 약 4시간 30분입니다.',
      en: 'The desert is reached only on 4×4 tours; about 4 hr 30 by car from Cairo.',
    },
    apps: [
    ],
  },
  'el-quseir': {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 해변 리조트는 택시로 다닙니다.',
      en: 'Walk the town; taxis to the beach resorts.',
    },
    apps: [
    ],
  },
  'marsa-alam': {
    modes: ['taxi'],
    howTo: {
      ko: '리조트가 흩어져 있어 택시나 투어 차량으로 다닙니다.',
      en: 'Resorts are spread out; use taxis or tour transport.',
    },
    apps: [
    ],
  },
  'el-alamein': {
    modes: ['taxi'],
    howTo: {
      ko: '기념관들은 서로 떨어져 있어 차나 택시로 다닙니다.',
      en: 'The memorials are spread out; get around by car or taxi.',
    },
    apps: [
    ],
  },
  siwa: {
    modes: ['walk', 'bike', 'taxi'],
    howTo: {
      ko: '마을과 유적은 자전거나 당나귀 수레, 툭툭으로 다닙니다. 마르사마트루흐에서 차로 약 3시간 45분입니다.',
      en: 'Get around by bike, donkey cart or tuk-tuk; about 3 hr 45 by car from Marsa Matruh.',
    },
    apps: [
    ],
  },
  'sharm-el-sheikh': {
    modes: ['taxi', 'rideshare'],
    howTo: {
      ko: '리조트와 나마 베이 사이는 택시로 다닙니다.',
      en: 'Use taxis between the resorts and Naama Bay.',
    },
    apps: [
    ],
  },
  dahab: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '마을은 걸어서, 블루홀은 택시로 갑니다.',
      en: 'Walk the town; take a taxi to the Blue Hole.',
    },
    apps: [
    ],
  },
  'saint-catherine': {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '마을과 수도원은 걸어서, 다합·샴엘셰이크에서는 차나 투어로 갑니다.',
      en: 'Walk around the village and monastery; car or tour from Dahab or Sharm.',
    },
    apps: [
    ],
  },
  amman: {
    modes: ['taxi', 'rideshare', 'bus', 'walk'],
    howTo: {
      ko: '언덕이 많아 택시와 호출 앱(Careem·Uber)으로 다닙니다.',
      en: 'The city is hilly—get around by taxi or ride-hailing (Careem, Uber).',
    },
    apps: [
    ],
  },
  petra: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '유적 안은 걸어서 다닙니다(하루 10~20km).',
      en: 'Inside the site you walk (10–20 km a day).',
    },
    apps: [
    ],
  },
  'wadi-rum': {
    modes: ['taxi'],
    howTo: {
      ko: '사막 안은 지프로만 다닙니다.',
      en: 'Inside the desert you travel by 4×4 only.',
    },
    apps: [
    ],
  },
  aqaba: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 해변과 와디럼은 택시로 갑니다.',
      en: 'Walk the town; taxis go to the beaches and Wadi Rum.',
    },
    apps: [
    ],
  },
  edfu: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '선착장에서 신전까지 마차나 택시를 탑니다.',
      en: 'Take a horse cart or taxi from the landing to the temple.',
    },
    apps: [
    ],
  },
  'kom-ombo': {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '크루즈 선착장에서 신전이 바로 보입니다.',
      en: 'The temple is right above the cruise landing.',
    },
    apps: [
    ],
  },
  'abu-simbel': {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '마을과 신전은 걸어서 다닙니다.',
      en: 'Walk between the village and the temples.',
    },
    apps: [
    ],
  },
  doha: {
    modes: ['metro', 'tram', 'rideshare', 'taxi', 'walk'],
    howTo: {
      ko: '도하 지하철과 무료 트램, 호출 앱(Uber·Careem·Karwa)으로 다닙니다. 한낮엔 걷기 어려울 만큼 덥습니다.',
      en: 'Use the Doha Metro, free trams and ride-hailing (Uber, Careem, Karwa); midday is too hot to walk far.',
    },
    apps: [
    ],
  },
  jerusalem: {
    modes: ['walk', 'tram', 'bus', 'taxi'],
    howTo: {
      ko: '구시가는 걸어서, 시내는 경전철과 버스로 다닙니다. 안식일엔 대부분 쉽니다.',
      en: 'Walk the Old City; use the light rail and buses elsewhere—most stop on the Sabbath.',
    },
    apps: [
    ],
  },
  'tel-aviv': {
    modes: ['walk', 'bus', 'train', 'bike', 'taxi'],
    howTo: {
      ko: '해변과 시내는 걷거나 공유 자전거를 타고, 버스·경전철로 다닙니다.',
      en: 'Walk or use shared bikes along the beach and centre; buses and the light rail cover the rest.',
    },
    apps: [
    ],
  },
  haifa: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '산비탈이라 버스와 지하 케이블카(카르멜리트)를 씁니다.',
      en: 'The city is steep—use buses and the Carmelit underground funicular.',
    },
    apps: [
    ],
  },
  'dead-sea': {
    modes: ['bus', 'taxi'],
    howTo: {
      ko: '버스가 적어 차나 투어가 편합니다.',
      en: 'Buses are few—a car or tour is easiest.',
    },
    apps: [
    ],
  },
  dubai: {
    modes: ['metro', 'tram', 'bus', 'ferry', 'rideshare', 'taxi'],
    howTo: {
      ko: '무인 지하철 레드·그린 라인과 트램, 크리크를 건너는 아브라, 호출 앱(Uber·Careem)으로 다닙니다. 한낮엔 걷기 어려울 만큼 덥습니다.',
      en: 'Use the driverless Red and Green Metro lines, the tram, abras across the creek and ride-hailing (Uber, Careem); midday is too hot to walk far.',
    },
    apps: [
    ],
  },
  'abu-dhabi': {
    modes: ['bus', 'taxi', 'rideshare'],
    howTo: {
      ko: '명소가 흩어져 있어 택시·호출 앱이 편하고, 시내버스는 하파라트 카드로 탑니다.',
      en: 'Sights are spread out—taxis and ride-hailing are easiest; city buses take the Hafilat card.',
    },
    apps: [
    ],
  },
  'al-ain': {
    modes: ['bus', 'taxi', 'rideshare'],
    howTo: {
      ko: '시내는 택시가 편하고, 하피트산은 차로만 오릅니다.',
      en: 'Taxis are easiest in town; Jebel Hafeet is reached only by road.',
    },
    apps: [
    ],
  },
  riyadh: {
    modes: ['metro', 'bus', 'rideshare', 'taxi'],
    howTo: {
      ko: '리야드 메트로 6개 노선과 호출 앱(Uber·Careem)으로 다닙니다. 도시가 넓어 걷기는 어렵습니다.',
      en: 'Use the six-line Riyadh Metro and ride-hailing (Uber, Careem); the city is too spread out to walk.',
    },
    apps: [
    ],
  },
  jeddah: {
    modes: ['bus', 'rideshare', 'taxi'],
    howTo: {
      ko: '호출 앱(Uber·Careem)이 가장 편합니다. 알발라드 안은 걸어서 다닙니다.',
      en: 'Ride-hailing (Uber, Careem) is easiest; explore Al-Balad on foot.',
    },
    apps: [
    ],
  },
  alula: {
    modes: ['bus', 'taxi'],
    howTo: {
      ko: '명소가 수십 km씩 떨어져 있어 차를 빌리거나 알울라 관광 셔틀·투어를 이용합니다.',
      en: 'Sights lie tens of kilometres apart—rent a car or use AlUla’s tourist shuttles and tours.',
    },
    apps: [
    ],
  },
  'kuwait-city': {
    modes: ['bus', 'rideshare', 'taxi'],
    howTo: {
      ko: '호출 앱(Uber·Careem)과 택시로 다닙니다. 한낮엔 걷기 어려울 만큼 덥습니다.',
      en: 'Get around by ride-hailing (Uber, Careem) and taxi; midday is too hot to walk far.',
    },
    apps: [
    ],
  },
  algiers: {
    modes: ['metro', 'tram', 'bus', 'taxi', 'walk'],
    howTo: {
      ko: '지하철 1호선과 트램, 언덕을 잇는 케이블카, 택시로 다닙니다. 카스바는 걸어서 봅니다.',
      en: 'Use metro line 1, the tram, the hillside cable cars and taxis; explore the Casbah on foot.',
    },
    apps: [
    ],
  },
  oran: {
    modes: ['tram', 'bus', 'taxi', 'walk'],
    howTo: {
      ko: '트램과 택시로 다니고, 산타크루즈 요새는 택시로 오릅니다.',
      en: 'Use the tram and taxis; take a taxi up to the Santa Cruz fort.',
    },
    apps: [
    ],
  },
  constantine: {
    modes: ['tram', 'taxi', 'walk'],
    howTo: {
      ko: '시내는 걷거나 트램·택시로, 협곡을 건너는 케이블카도 있습니다.',
      en: 'Walk the centre or use the tram and taxis; a cable car crosses the gorge.',
    },
    apps: [
    ],
  },
  ghardaia: {
    modes: ['taxi', 'walk'],
    howTo: {
      ko: '마을 사이는 택시로, 마을 안은 가이드와 걸어서 다닙니다.',
      en: 'Take taxis between the ksour and walk within them with a guide.',
    },
    apps: [
    ],
  },
  tripoli: {
    modes: ['taxi', 'walk'],
    howTo: {
      ko: '메디나는 걸어서, 나머지는 택시로 다닙니다.',
      en: 'Walk the medina and take taxis elsewhere.',
    },
    apps: [
    ],
  },
  ghadames: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '옛 시가는 걸어서 봅니다.',
      en: 'Explore the old town on foot.',
    },
    apps: [
    ],
  },
  cyrene: {
    modes: ['taxi'],
    howTo: {
      ko: '유적 사이는 차로 다닙니다.',
      en: 'Travel between the sites by car.',
    },
    apps: [
    ],
  },
  tehran: {
    modes: ['metro', 'bus', 'taxi'],
    howTo: {
      ko: '지하철이 넓게 다니고, 북쪽 궁전은 택시로 갑니다. 출퇴근 시간 도로가 매우 막힙니다.',
      en: 'The metro covers most of the city; take a taxi to the northern palaces. Rush-hour traffic is very heavy.',
    },
    apps: [
    ],
  },
  kashan: {
    modes: ['taxi', 'walk'],
    howTo: {
      ko: '저택들은 걸어서 둘러보고, 핀 정원은 택시로 갑니다.',
      en: 'Walk between the houses; take a taxi to the Fin Garden.',
    },
    apps: [
    ],
  },
  isfahan: {
    modes: ['metro', 'taxi', 'walk'],
    howTo: {
      ko: '광장 주변은 걸어서 보고, 다리와 졸파 지구는 택시나 지하철로 갑니다.',
      en: 'Walk around the square; take a taxi or the metro to the bridges and Jolfa.',
    },
    apps: [
    ],
  },
  yazd: {
    modes: ['taxi', 'walk'],
    howTo: {
      ko: '옛 시가는 걸어서, 침묵의 탑과 불의 사원은 택시로 갑니다.',
      en: 'Walk the old town; take taxis to the Towers of Silence and the fire temple.',
    },
    apps: [
    ],
  },
  shiraz: {
    modes: ['metro', 'taxi', 'walk'],
    howTo: {
      ko: '시내는 걷거나 택시로, 페르세폴리스는 기사 딸린 차를 빌려 다녀옵니다.',
      en: 'Walk or take taxis in town; hire a car and driver for Persepolis.',
    },
    apps: [
    ],
  },
  baghdad: {
    modes: ['taxi'],
    howTo: {
      ko: '외교부는 경호가 붙은 차로만 다니라고 권고합니다.',
      en: 'The Korean ministry advises travelling only in escorted vehicles.',
    },
    apps: [
    ],
  },
  basra: {
    modes: ['taxi'],
    howTo: {
      ko: '경호가 붙은 차로 다니라고 권고합니다.',
      en: 'Escorted vehicles are advised.',
    },
    apps: [
    ],
  },
  erbil: {
    modes: ['taxi', 'walk'],
    howTo: {
      ko: '성채와 바자르는 걸어서, 나머지는 차로 다닙니다.',
      en: 'Walk the citadel and bazaar; go by car elsewhere.',
    },
    apps: [
    ],
  },
  sanaa: {
    modes: ['taxi', 'walk'],
    howTo: {
      ko: '옛 시가는 걸어서 봅니다.',
      en: 'Explore the old city on foot.',
    },
    apps: [
    ],
  },
  shibam: {
    modes: ['taxi'],
    howTo: {
      ko: '세 마을 사이는 차로 다닙니다.',
      en: 'Travel between the three towns by car.',
    },
    apps: [
    ],
  },
  socotra: {
    modes: ['taxi'],
    howTo: {
      ko: '사륜구동 차와 현지 가이드를 구해 다닙니다.',
      en: 'Get around with a four-wheel-drive vehicle and a local guide.',
    },
    apps: [
    ],
  },
  aden: {
    modes: ['taxi'],
    howTo: {
      ko: '차로 다닙니다.',
      en: 'Get around by car.',
    },
    apps: [
    ],
  },
  damascus: {
    modes: ['taxi', 'bus', 'walk'],
    howTo: {
      ko: '옛 시가는 걸어서, 나머지는 택시로 다닙니다.',
      en: 'Walk the old city and take taxis elsewhere.',
    },
    apps: [
    ],
  },
  homs: {
    modes: ['taxi', 'bus'],
    howTo: {
      ko: '크라크 데 슈발리에는 차를 빌려 다녀옵니다.',
      en: 'Hire a car to visit Krak des Chevaliers.',
    },
    apps: [
    ],
  },
  palmyra: {
    modes: ['taxi', 'walk'],
    howTo: {
      ko: '유적은 걸어서, 성은 차로 오릅니다.',
      en: 'Walk the ruins and drive up to the castle.',
    },
    apps: [
    ],
  },
  aleppo: {
    modes: ['taxi', 'walk'],
    howTo: {
      ko: '옛 시가는 걸어서 봅니다.',
      en: 'Explore the old city on foot.',
    },
    apps: [
    ],
  },
  kabul: {
    modes: ['taxi'],
    howTo: {
      ko: '현지 운전기사와 경호원을 두고 차로만 다니라고 권고합니다.',
      en: 'The ministry advises moving only by car with a local driver and guards.',
    },
    apps: [
    ],
  },
  bamiyan: {
    modes: ['taxi'],
    howTo: {
      ko: '차와 현지 가이드를 구해 다닙니다.',
      en: 'Get around with a car and a local guide.',
    },
    apps: [
    ],
  },
  'mazar-i-sharif': {
    modes: ['taxi'],
    howTo: {
      ko: '차로 다닙니다.',
      en: 'Get around by car.',
    },
    apps: [
    ],
  },
  herat: {
    modes: ['taxi'],
    howTo: {
      ko: '차로 다닙니다.',
      en: 'Get around by car.',
    },
    apps: [
    ],
  },
  muscat: {
    modes: ['bus', 'rideshare', 'taxi'],
    howTo: {
      ko: '도시가 길게 퍼져 있어 호출 앱이나 택시로 다닙니다. 무트라와 옛 무스카트는 걸을 만합니다.',
      en: 'The city sprawls, so use ride-hailing or taxis; Mutrah and old Muscat are walkable.',
    },
    apps: [
    ],
  },
  nizwa: {
    modes: ['taxi', 'walk'],
    howTo: {
      ko: '요새와 수크는 걸어서, 근교는 차를 빌려 다닙니다.',
      en: 'Walk the fort and souq; rent a car for the sights around.',
    },
    apps: [
    ],
  },
  sur: {
    modes: ['taxi'],
    howTo: {
      ko: '차를 빌려 다니는 것이 편합니다.',
      en: 'A rental car is easiest.',
    },
    apps: [
    ],
  },
  salalah: {
    modes: ['taxi'],
    howTo: {
      ko: '차를 빌려 다니는 것이 편합니다.',
      en: 'A rental car is easiest.',
    },
    apps: [
    ],
  },
  bethlehem: {
    modes: ['bus', 'taxi', 'walk'],
    howTo: {
      ko: '옛 시가는 걸어서, 목자들의 들판과 근교는 택시로 다닙니다.',
      en: 'Walk the old town; take taxis to Shepherds’ Field and the sights around.',
    },
    apps: [
    ],
  },
  jericho: {
    modes: ['taxi'],
    howTo: {
      ko: '유적 사이는 택시로 다닙니다.',
      en: 'Take taxis between the sites.',
    },
    apps: [
    ],
  },
  hebron: {
    modes: ['taxi', 'walk'],
    howTo: {
      ko: '옛 시가는 걸어서 봅니다.',
      en: 'Explore the old town on foot.',
    },
    apps: [
    ],
  },
  ramallah: {
    modes: ['bus', 'taxi', 'walk'],
    howTo: {
      ko: '시내는 걸어서, 근교는 택시나 세르비스로 다닙니다.',
      en: 'Walk the centre; take taxis or servees farther out.',
    },
    apps: [
    ],
  },
  beirut: {
    modes: ['taxi', 'bus', 'walk'],
    howTo: {
      ko: '시내는 택시와 세르비스로 다니고, 젬마이제와 시내 중심은 걸을 만합니다.',
      en: 'Use taxis and servees; Gemmayzeh and downtown are walkable.',
    },
    apps: [
    ],
  },
  byblos: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '구시가는 걸어서, 바트룬은 버스나 택시로 갑니다.',
      en: 'Walk the old town; take a bus or taxi to Batroun.',
    },
    apps: [
    ],
  },
  bsharri: {
    modes: ['taxi'],
    howTo: {
      ko: '차를 빌리기보다 기사 딸린 차나 택시로 다니는 것이 안전합니다.',
      en: 'A car with a driver or a taxi is safer than renting a car.',
    },
    apps: [
    ],
  },
  seville: {
    modes: ['metro', 'tram', 'bus', 'rideshare', 'taxi', 'bike', 'walk'],
    airportToCity: {
      ko: '공항 버스 EA로 시내 약 30–40분. 택시·Cabify 약 25–35€.',
      en: 'Airport bus EA ~30–40 min. Taxi/Cabify about €25–35.',
    },
    howTo: {
      ko: '구시가는 도보가 최고. 메트로·트람비아·버스는 교외·세비야 엑스포 방면.',
      en: 'Old town is best on foot. Metro, tram, and buses for outer areas and Expo.',
    },
    apps: [
      ta('tussam', { ko: '시내버스', en: 'City buses' }),
      ta('bolt'),
      ta('cabify', { ko: '우버 대체', en: 'Uber alternative' }),
      ta('free-now', { ko: '면허 택시', en: 'Licensed taxis' }),
      ta('uber'),
    ],
  },
  granada: {
    modes: ['bus', 'metro', 'taxi', 'rideshare', 'walk'],
    airportToCity: {
      ko: '공항 버스 또는 택시 약 20–30분. 고속버스·AVE 연결은 안달루시아 거점 경유.',
      en: 'Airport bus or taxi ~20–30 min. Longer rail/coach via Andalusia hubs.',
    },
    howTo: {
      ko: '알밤브라는 예약 필수 + 버스 C30/C32 또는 택시. 알바이신은 미니버스·도보.',
      en: 'Alhambra needs timed tickets + bus C30/C32 or taxi. Albaicín: minibuses and walking.',
    },
    apps: [
      ta('transporte-urbano-de-granada', { ko: '노선·실시간', en: 'Routes, live times' }),
      ta('transporte-de-andalucia', { ko: '시내 교통 공식 앱', en: 'Official transit app' }),
      ta('uber'),
    ],
  },
  valencia: {
    modes: ['metro', 'tram', 'bus', 'rideshare', 'taxi', 'bike', 'walk'],
    airportToCity: {
      ko: '메트로 3/5호선으로 시내 약 25분.',
      en: 'Metro lines 3/5 to the center ~25 min.',
    },
    howTo: {
      ko: 'SUMA/교통카드로 메트로·트램·버스. 시티바이크·도보로 시우타드 데 라스 아르테스 방면도 가능.',
      en: 'SUMA card for metro, tram, bus. Bike/walk works toward the Arts & Sciences area.',
    },
    apps: [
      ta('metrovalencia'),
      ta('bolt'),
      ta('cabify', { ko: '우버 대체', en: 'Uber alternative' }),
      ta('free-now', { ko: '면허 택시', en: 'Licensed taxis' }),
      ta('uber'),
    ],
  },
  malaga: {
    modes: ['metro', 'bus', 'train', 'rideshare', 'taxi', 'walk'],
    airportToCity: {
      ko: 'Cercanías C1 기차로 센터 약 15분. 버스·택시 대안.',
      en: 'Cercanías C1 train to center ~15 min; bus/taxi also fine.',
    },
    howTo: {
      ko: '시내 버스·메트로. 네르하·지브롤터 당일치기는 버스 또는 렌터.',
      en: 'City buses and metro. Day trips to Nerja/Gibraltar by bus or rental car.',
    },
    apps: [
      ta('emt-malaga', { ko: '표 구매', en: 'Tickets' }),
      ta('renfe-cercanias'),
      ta('bolt'),
      ta('cabify', { ko: '우버 대체', en: 'Uber alternative' }),
      ta('free-now', { ko: '면허 택시', en: 'Licensed taxis' }),
      ta('uber'),
    ],
  },
  bilbao: {
    modes: ['metro', 'tram', 'bus', 'train', 'rideshare', 'taxi', 'walk'],
    airportToCity: {
      ko: '비즈카이버스·택시로 시내 약 20분.',
      en: 'Bizkaibus or taxi ~20 min to the center.',
    },
    howTo: {
      ko: 'Metro Bilbao·트램·버스. Barik 카드. 구겐하임은 트램/도보가 편합니다.',
      en: 'Metro Bilbao, tram, and buses with Barik card. Guggenheim is tram/walk.',
    },
    apps: [
      ta('bilbobus', { ko: '시내 교통 공식 앱', en: 'Official transit app' }),
      ta('barik', { ko: '표 구매', en: 'Tickets' }),
      ta('renfe'),
      ta('bolt'),
      ta('uber'),
    ],
  },
  cuenca: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '고속열차역은 시내에서 멀어 버스로 구시가까지 오릅니다. 구시가는 걸어서 다닙니다.',
      en: 'The high-speed station is outside town; take a bus up to the old town and walk from there.',
    },
    apps: [
      ta('renfe'),
    ],
  },
  toledo: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    airportToCity: {
      ko: '마드리드 공항 → 아토차/멘데즈 알바로 환승 후 기차·버스.',
      en: 'From Madrid airport, transfer via Atocha/Méndez Álvaro then train/bus.',
    },
    howTo: {
      ko: '구시가는 도보·에스컬레이터. 마드리드에서 Cercanías/AVE·버스가 핵심.',
      en: 'Walk (and escalators) in the old town. Rail/bus from Madrid is the key link.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
      ta('bolt'),
    ],
    tip: {
      ko: '자동차는 성벽 안이 협소합니다. 외곽 P 주차장을 이용하세요.',
      en: 'Cars struggle inside the walls—use outer park-and-walk lots.',
    },
  },
  cordoba: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    airportToCity: {
      ko: '세비야/말라가 공항 경유 또는 마드리드 AVE. 시내까지 택시·버스.',
      en: 'Via Seville/Málaga airports or Madrid AVE; taxi/bus into town.',
    },
    howTo: {
      ko: '메스키타·유대인 지구는 도보. AVE로 마드리드·세비야 연결. 시내버스 보조.',
      en: 'Walk the Mezquita/Judería. AVE to Madrid/Seville; city buses fill gaps.',
    },
    apps: [
      ta('renfe'),
    ],
  },
  'san-sebastian': {
    modes: ['bus', 'train', 'rideshare', 'taxi', 'bike', 'walk'],
    airportToCity: {
      ko: '산세바스티안 공항은 소규모. 빌바오 공항+버스도 흔합니다.',
      en: 'Small local airport; many use Bilbao airport + bus.',
    },
    howTo: {
      ko: '시내버스·도보로 해변·구시가. Euskotren·RENFE로 빌바오· Hendaye 연결.',
      en: 'City buses and walking for beach/old town. Euskotren/RENFE toward Bilbao/Hendaye.',
    },
    apps: [
      ta('dbus', { ko: '노선·실시간', en: 'Routes, live times' }),
      ta('renfe'),
      ta('uber'),
    ],
  },
  zaragoza: {
    modes: ['bus', 'tram', 'train', 'rideshare', 'taxi', 'walk'],
    airportToCity: {
      ko: '공항 버스·택시로 시내 약 30분. AVE 역과도 연결됩니다.',
      en: 'Airport bus/taxi ~30 min; also linked toward the AVE station.',
    },
    howTo: {
      ko: '트램·시내버스. AVE로 마드리드·바르셀로나. 구시가는 도보.',
      en: 'Tram and city buses. AVE to Madrid/Barcelona. Old town is walkable.',
    },
    apps: [
      ta('avanza-zaragoza', { ko: '노선·실시간', en: 'Routes, live times' }),
      ta('renfe'),
      ta('bolt'),
      ta('free-now', { ko: '면허 택시', en: 'Licensed taxis' }),
      ta('uber'),
    ],
  },
  salamanca: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    airportToCity: {
      ko: '마드리드 경유 기차·버스. 렌터도 가능.',
      en: 'Train/bus via Madrid; rentals also work.',
    },
    howTo: {
      ko: '플라자 마요르·대학 지구는 도보. 마드리드에서 기차·버스.',
      en: 'Plaza Mayor and university area on foot. Train/bus from Madrid.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  santiago: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    airportToCity: {
      ko: '공항 버스·택시로 시내 약 20–30분.',
      en: 'Airport bus or taxi ~20–30 min.',
    },
    howTo: {
      ko: '대성당 광장 일대는 도보. 시내버스·택시. AVE/기차·버스로 마드리드·포르투 방면.',
      en: 'Cathedral quarter on foot; city buses/taxis. Rail/coach toward Madrid/Porto.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  avila: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 기차역에서 성벽까지는 걸어서 약 15분입니다.',
      en: 'Walk the old town; the walls are about 15 minutes on foot from the station.',
    },
    apps: [
      ta('renfe'),
    ],
  },
  segovia: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    airportToCity: {
      ko: '마드리드 공항 → 차마르틴/멘데즈 알바로 환승 후 세고비아.',
      en: 'Madrid airport → Chamartín/Méndez Álvaro then on to Segovia.',
    },
    howTo: {
      ko: '로마 수도교·알카사르는 도보. 마드리드에서 AVE·버스(약 30–60분).',
      en: 'Walk to the aqueduct and Alcázar. AVE/bus from Madrid (~30–60 min).',
    },
    apps: [
      ta('autobuses-urbanos-de-segovia', { ko: '노선·실시간', en: 'Routes, live times' }),
      ta('renfe'),
      ta('alsa'),
    ],
  },
  ronda: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    airportToCity: {
      ko: '말라가 공항에서 기차/버스 환승 약 2시간 또는 렌터.',
      en: 'From Málaga airport: train/bus ~2 hrs with transfers, or rental car.',
    },
    howTo: {
      ko: '협곡·구시가는 도보. 말라가에서 기차·버스. 협곡 전망은 경사에 주의.',
      en: 'Walk the gorge/old town. Train/bus from Málaga. Mind steep viewpoints.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  tarragona: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '구시가와 유적은 걸어서 다닙니다. 악마의 다리는 시내버스로 갑니다.',
      en: 'Walk the old town and ruins; take a local bus to the Devil’s Bridge.',
    },
    apps: [
      ta('renfe'),
    ],
  },
  sitges: {
    modes: ['walk', 'train'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 역에서 해변까지 걸어서 약 10분입니다.',
      en: 'Walk everywhere; the beach is about 10 min on foot from the station.',
    },
    apps: [
      ta('renfe'),
    ],
  },
  girona: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk', 'bike'],
    airportToCity: {
      ko: '지로나 공항 버스 또는 바르셀로나 공항 경유 기차.',
      en: 'Girona airport bus, or via Barcelona airport + train.',
    },
    howTo: {
      ko: '구시가·유다 지구는 도보. Renfe로 바르셀로나 약 40–60분. 공항 버스도 있습니다.',
      en: 'Walk the old/Jewish quarter. Renfe to Barcelona ~40–60 min; airport buses exist.',
    },
    apps: [
      ta('renfe'),
    ],
  },
  nerja: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    airportToCity: {
      ko: '말라가 공항에서 버스(환승) 또는 렌터·택시 약 50–70분.',
      en: 'From Málaga airport: bus (with transfer) or rental/taxi ~50–70 min.',
    },
    howTo: {
      ko: '마을은 도보 중심. 동굴·부리아나 해변은 시내버스·Taxi. 말라가 방면 ALSA·로컬 버스.',
      en: 'Walk the town. Caves and Burriana beach by local bus or taxi. ALSA/local buses toward Málaga.',
    },
    apps: [
      ta('alsa'),
      ta('uber'),
    ],
    tip: {
      ko: '여름엔 버스가 빨리 찹니다. 동굴 티켓·버스 시간을 같이 보세요.',
      en: 'Summer buses fill fast—align cave tickets with bus times.',
    },
  },
  gibraltar: {
    modes: ['bus', 'taxi', 'walk'],
    airportToCity: {
      ko: '지브롤터 공항은 활주로를 건너 시내로 연결. 스페인(라 리네아)에서 도보 입국 후 버스·택시가 흔합니다.',
      en: 'Gibraltar Airport links on foot across the runway. Many arrive via La Línea (Spain) then bus/taxi.',
    },
    howTo: {
      ko: '바위(Upper Rock)는 케이블카·공식 관광택시 투어. 시내는 버스·도보. 국경 대기 시간을 감안하세요.',
      en: 'Upper Rock: cable car or official taxi tours. Town is bus/walk. Allow time at the border.',
    },
    apps: [
    ],
    tip: {
      ko: '영국령이지만 많은 여행자가 스페인 남부 일정에 묶습니다. EU 로밍·출입국 줄을 확인하세요.',
      en: 'British territory often planned with Andalusia—check border queues and roaming.',
    },
  },
  'el-escorial': {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '마을과 수도원은 걸어서 다닙니다. 역에서 수도원까지는 오르막이라 버스도 다닙니다.',
      en: 'Walk the town and the monastery; it is uphill from the station, and a local bus runs.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  'alcala-de-henares': {
    modes: ['walk'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다.',
      en: 'Walk the old town.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  aranjuez: {
    modes: ['walk'],
    howTo: {
      ko: '왕궁과 정원은 걸어서 다닙니다.',
      en: 'Walk between the palace and the gardens.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  chinchon: {
    modes: ['walk'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 언덕길이 가파릅니다.',
      en: 'Walk the village; the lanes are steep.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  baeza: {
    modes: ['walk'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다.',
      en: 'Walk the old town.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  'arcos-de-la-frontera': {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 터미널에서 꼭대기까지 가파른 오르막이라 시내버스나 택시가 편합니다.',
      en: 'Walk the old town; it is a steep climb from the bus station, so a town bus or taxi helps.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  albarracin: {
    modes: ['walk'],
    howTo: {
      ko: '마을은 걸어서 다닙니다.',
      en: 'Walk the village.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  'cangas-de-onis': {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '마을은 걸어서 다니고, 코바동가와 호수는 버스나 셔틀로 갑니다.',
      en: 'Walk the village; take the bus or shuttle to Covadonga and the lakes.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  valldemossa: {
    modes: ['walk'],
    howTo: {
      ko: '마을은 걸어서 다닙니다.',
      en: 'Walk the village.',
    },
    apps: [
      ta('tib-mallorca', { ko: '노선·실시간', en: 'Routes, live times' }),
    ],
  },
  'santillana-del-mar': {
    modes: ['walk'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 알타미라 박물관까지 걸어서 약 20분입니다.',
      en: 'Walk the village; the Altamira Museum is about 20 min on foot.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  figueres: {
    modes: ['walk'],
    howTo: {
      ko: '시내는 걸어서 다닙니다.',
      en: 'Walk the town.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  trujillo: {
    modes: ['walk'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 성까지 가파른 오르막입니다.',
      en: 'Walk the old town; it is a steep climb to the castle.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  olite: {
    modes: ['walk'],
    howTo: {
      ko: '마을은 걸어서 다닙니다.',
      en: 'Walk the town.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  hondarribia: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '구시가와 라 마리나는 걸어서 다닙니다. 프랑스 앙다이까지 배로 건넙니다.',
      en: 'Walk the old town and La Marina; a small boat crosses to Hendaye in France.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  'vejer-de-la-frontera': {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 국도변 정류장에서 마을까지 가파른 오르막입니다.',
      en: 'Walk the village; it is a steep climb from the bus stop on the main road.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  'setenil-de-las-bodegas': {
    modes: ['walk'],
    howTo: {
      ko: '마을은 걸어서 다닙니다.',
      en: 'Walk the village.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  frigiliana: {
    modes: ['walk'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 계단이 많습니다.',
      en: 'Walk the village; there are many steps.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  jaen: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '시내는 걸어서 다니고, 성은 차나 택시로 오릅니다.',
      en: 'Walk the centre; take a car or taxi up to the castle.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  besalu: {
    modes: ['walk'],
    howTo: {
      ko: '마을은 걸어서 다닙니다.',
      en: 'Walk the town.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  xativa: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '구시가는 걸어서 다니고, 성까지는 오르막이거나 관광 열차를 탑니다.',
      en: 'Walk the old town; climb or take the tourist train to the castle.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  morella: {
    modes: ['walk'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 오르막이 많습니다.',
      en: 'Walk the town; it is hilly.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  plasencia: {
    modes: ['walk'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다.',
      en: 'Walk the old town.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  guadalupe: {
    modes: ['walk'],
    howTo: {
      ko: '마을은 걸어서 다닙니다.',
      en: 'Walk the village.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  zamora: {
    modes: ['walk'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다.',
      en: 'Walk the old town.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  soria: {
    modes: ['walk'],
    howTo: {
      ko: '시내와 강변은 걸어서 다닙니다.',
      en: 'Walk the town and the river.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  cambados: {
    modes: ['walk'],
    howTo: {
      ko: '마을은 걸어서 다닙니다.',
      en: 'Walk the town.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  ourense: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '구시가는 걸어서 다니고, 강변 온천은 관광 열차나 버스로 갑니다.',
      en: 'Walk the old town; take the tourist train or bus to the riverside spas.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  getaria: {
    modes: ['walk'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 사라우츠까지 해안 산책로가 이어집니다.',
      en: 'Walk the village; a coastal path runs to Zarautz.',
    },
    apps: [
      ta('renfe'),
      ta('alsa'),
    ],
  },
  // —— pt ——
  lisbon: {
    modes: ['metro', 'tram', 'bus', 'train', 'rideshare', 'taxi', 'walk'],
    airportToCity: {
      ko: '공항 메트로(vermelho)로 Saldanha·Baixa 방면 약 25–40분. Bolt/Uber/택시 약 15–25€.',
      en: 'Metro (red line) toward Saldanha/Baixa ~25–40 min. Bolt/Uber/taxi about €15–25.',
    },
    howTo: {
      ko: 'Viva Viagem / Navegante 카드 또는 교통 앱. 90분 환승 티켓·일일권이 편합니다. 28번 트램은 혼잡하니 일찍 타세요.',
      en: 'Viva Viagem / Navegante card or transit apps. 90-min transfers or day passes work well. Tram 28 is crowded—go early.',
    },
    apps: [
      ta('navegante', { ko: '교통권·충전', en: 'Transit passes and top-ups' }),
      ta('citymapper'),
      ta('carris', { ko: '시내 버스·트램', en: 'City bus & tram' }),
      ta('bolt', { ko: '우버보다 잘 잡히는 편', en: 'Often more cars than Uber' }),
      ta('uber'),
    ],
    tip: {
      ko: '알파마·바이샤는 언덕이 많아 트램을 같이 쓰면 편합니다. 옛 푸니쿨라와 산타 후스타 엘리베이터는 2025년 9월 사고 뒤 운행이 멈춰 있습니다.',
      en: 'Alfama and Baixa are hilly, so trams help; the historic funiculars and the Santa Justa lift have been closed since an accident in September 2025.',
    },
  },
  'peso-da-regua': {
    modes: ['walk', 'train', 'ferry'],
    howTo: {
      ko: '마을은 걸어서, 피냥까지는 기차, 킨타는 차나 택시로 갑니다.',
      en: 'Walk the town; take the train to Pinhão and a car or taxi to the quintas.',
    },
    apps: [
      ta('cp'),
      ta('rede-expressos'),
    ],
  },
  lamego: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다닙니다. 헤구아역까지 버스나 택시를 탑니다.',
      en: 'Walk the town; take a bus or taxi to Régua station.',
    },
    apps: [
      ta('cp'),
      ta('rede-expressos'),
    ],
  },
  amarante: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '마을은 걸어서 다닙니다.',
      en: 'Walk the town.',
    },
    apps: [
      ta('cp'),
      ta('rede-expressos'),
    ],
  },
  'viana-do-castelo': {
    modes: ['walk', 'train', 'bus'],
    howTo: {
      ko: '시내는 걸어서, 산타 루지아는 푸니쿨라로 갑니다.',
      en: 'Walk the town and take the funicular to Santa Luzia.',
    },
    apps: [
      ta('cp'),
      ta('rede-expressos'),
    ],
  },
  alcobaca: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '마을은 걸어서 다니고, 바탈랴·나자레는 버스로 갑니다.',
      en: 'Walk the town; buses go to Batalha and Nazaré.',
    },
    apps: [
      ta('cp'),
      ta('rede-expressos'),
    ],
  },
  setubal: {
    modes: ['walk', 'bus', 'train', 'ferry'],
    howTo: {
      ko: '시내는 걸어서, 아라비다는 버스나 차로 갑니다.',
      en: 'Walk the town; reach Arrábida by bus or car.',
    },
    apps: [
      ta('cp'),
      ta('rede-expressos'),
    ],
  },
  ericeira: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '마을은 걸어서 다니고, 마프라·리스본은 버스로 갑니다.',
      en: 'Walk the village; buses go to Mafra and Lisbon.',
    },
    apps: [
      ta('cp'),
      ta('rede-expressos'),
    ],
  },
  manteigas: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '산과 계곡은 차로 다니는 것이 편합니다.',
      en: 'A car is easiest for the mountains and valleys.',
    },
    apps: [
      ta('cp'),
      ta('rede-expressos'),
    ],
  },
  monsanto: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '마을은 걸어서 다니고, 주변 마을은 차로 갑니다.',
      en: 'Walk the village; drive to nearby villages.',
    },
    apps: [
      ta('cp'),
      ta('rede-expressos'),
    ],
  },
  tavira: {
    modes: ['walk', 'train', 'ferry'],
    howTo: {
      ko: '시내는 걸어서, 섬은 배로 갑니다.',
      en: 'Walk the town; boats go to the island.',
    },
    apps: [
      ta('cp'),
      ta('rede-expressos'),
    ],
  },
  marvao: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '마을은 걸어서 다니고, 이웃 마을은 차로 갑니다.',
      en: 'Walk the village; drive to neighbouring towns.',
    },
    apps: [
      ta('cp'),
      ta('rede-expressos'),
    ],
  },
  elvas: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '구시가는 걸어서, 그라사 요새는 택시로 갑니다.',
      en: 'Walk the old town; take a taxi to Forte da Graça.',
    },
    apps: [
      ta('cp'),
      ta('rede-expressos'),
    ],
  },
  'ponta-delgada': {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 섬 일주는 렌터카나 투어가 편합니다.',
      en: 'Walk the town; a rental car or tour is easiest for the island.',
    },
    apps: [
    ],
  },
  'angra-do-heroismo': {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '구시가는 걸어서 다니고, 섬 일주는 차가 편합니다.',
      en: 'Walk the old town; a car is easiest for the island.',
    },
    apps: [
    ],
  },
  valenca: {
    modes: ['walk', 'train', 'bus'],
    howTo: {
      ko: '요새와 다리, 투이 구시가까지 모두 걸어서 다닙니다. 역은 요새 아래에 있습니다.',
      en: 'Walk everywhere: the fortress, the bridge and Tui’s old town; the station is below the fortress.',
    },
    apps: [
      ta('cp'),
      ta('flixbus'),
    ],
  },
  'ponte-de-lima': {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '마을은 걸어서 다닙니다.',
      en: 'Walk the town.',
    },
    apps: [
      ta('cp'),
      ta('rede-expressos'),
    ],
  },
  geres: {
    modes: ['bus', 'walk', 'taxi'],
    howTo: {
      ko: '국립공원 안은 버스가 드물어 차가 편합니다.',
      en: 'Buses in the park are sparse; a car is easiest.',
    },
    apps: [
      ta('cp'),
      ta('rede-expressos'),
    ],
  },
  braganca: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 자연공원은 차가 편합니다.',
      en: 'Walk the town; a car is easiest for the park.',
    },
    apps: [
      ta('cp'),
      ta('rede-expressos'),
    ],
  },
  'vila-real': {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 마테우스 궁전은 버스나 택시로 갑니다.',
      en: 'Walk the town; take a bus or taxi to Mateus Palace.',
    },
    apps: [
      ta('cp'),
      ta('rede-expressos'),
    ],
  },
  viseu: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다.',
      en: 'Walk the old town.',
    },
    apps: [
      ta('cp'),
      ta('rede-expressos'),
    ],
  },
  piodao: {
    modes: ['walk'],
    howTo: {
      ko: '마을은 걸어서 다니며, 오가는 길은 차가 필요합니다.',
      en: 'Walk the village; you need a car to get there.',
    },
    apps: [
    ],
  },
  bucaco: {
    modes: ['walk', 'taxi', 'train'],
    howTo: {
      ko: '루소에서 숲까지 걸어 오르거나 택시를 탑니다.',
      en: 'Walk up from Luso to the forest or take a taxi.',
    },
    apps: [
      ta('cp'),
      ta('rede-expressos'),
    ],
  },
  almeida: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '마을은 걸어서 다니고, 마을 사이는 차가 필요합니다.',
      en: 'Walk the villages; you need a car between them.',
    },
    apps: [
      ta('cp'),
      ta('rede-expressos'),
    ],
  },
  sesimbra: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '마을은 걸어서 다니고, 에스피셰우곶은 버스나 차로 갑니다.',
      en: 'Walk the town; take a bus or car to Cabo Espichel.',
    },
    apps: [
      ta('cp'),
      ta('rede-expressos'),
    ],
  },
  mertola: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '마을은 걸어서 다니고, 주변 명소는 차가 필요합니다.',
      en: 'Walk the town; you need a car for the sights around.',
    },
    apps: [
      ta('cp'),
      ta('rede-expressos'),
    ],
  },
  'vila-nova-de-milfontes': {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을은 걸어서 다니고, 해안 마을 사이는 차나 버스를 탑니다.',
      en: 'Walk the village; use a car or bus between coastal villages.',
    },
    apps: [
      ta('cp'),
      ta('rede-expressos'),
    ],
  },
  silves: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '마을은 걸어서 다니고, 역까지는 버스나 택시를 탑니다.',
      en: 'Walk the town; take a bus or taxi to the station.',
    },
    apps: [
      ta('cp'),
      ta('rede-expressos'),
    ],
  },
  albufeira: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내 버스가 구시가와 해변들을 잇습니다.',
      en: 'Town buses link the old town and beaches.',
    },
    apps: [
      ta('cp'),
      ta('rede-expressos'),
    ],
  },
  horta: {
    modes: ['walk', 'taxi', 'ferry', 'bus'],
    howTo: {
      ko: '시내는 걸어서 다니고, 섬 일주는 차나 투어가 편합니다.',
      en: 'Walk the town; a car or tour is easiest round the island.',
    },
    apps: [
    ],
  },
  pico: {
    modes: ['walk', 'taxi', 'ferry'],
    howTo: {
      ko: '섬 버스가 드물어 차나 투어가 편합니다.',
      en: 'Island buses are sparse; a car or tour is easiest.',
    },
    apps: [
    ],
  },
  'porto-moniz': {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을은 걸어서 다니고, 판알 숲은 차가 필요합니다.',
      en: 'Walk the village; you need a car for Fanal.',
    },
    apps: [
    ],
  },
  porto: {
    modes: ['metro', 'bus', 'train', 'tram', 'rideshare', 'taxi', 'walk'],
    airportToCity: {
      ko: '메트로 E선으로 시내(트린다지 등) 약 30–40분. Bolt/택시 약 20–30€.',
      en: 'Metro line E to downtown (e.g. Trindade) ~30–40 min. Bolt/taxi about €20–30.',
    },
    howTo: {
      ko: 'Andante 카드로 메트로·버스 통합. 존(zone)별 요금. Sao Bento–Campanhã 기차·시내 이동에 유용합니다.',
      en: 'Andante card covers metro and buses by zone. Handy with São Bento–Campanhã trains.',
    },
    apps: [
      ta('anda', { ko: '교통권 (탭해서 탑승)', en: 'Tickets — tap in with your phone' }),
      ta('bolt', { ko: '우버보다 잘 잡히는 편', en: 'Often more cars than Uber' }),
      ta('uber'),
    ],
    tip: {
      ko: '히베이라·빌라 노바 드 가이아 강변은 도보·메트로·수상 택시 조합이 좋습니다.',
      en: 'Ribeira and Gaia waterfront work well on foot, metro, or water taxi.',
    },
  },
  sintra: {
    modes: ['train', 'bus', 'taxi', 'rideshare', 'walk'],
    airportToCity: {
      ko: '리스본 공항 → 시내 기차역(Rossio/Oriente) 환승 후 Sintra선. 자동차·Uber는 성수기 주차 혼잡을 고려하세요.',
      en: 'From Lisbon airport, transfer to Rossio/Oriente then the Sintra train. Cars/Uber face peak parking crowds.',
    },
    howTo: {
      ko: 'CP 근교 기차가 핵심. 시내–왕궁·페나 성은 투어버스(434 등)·도보·Uber를 섞습니다.',
      en: 'CP suburban trains are the backbone. Palaces use tourist bus (e.g. 434), walking, or Uber.',
    },
    apps: [
      ta('carris-metropolitana', { ko: '노선·실시간', en: 'Routes, live times' }),
      ta('cp'),
      ta('bolt', { ko: '우버보다 잘 잡히는 편', en: 'Often more cars than Uber' }),
      ta('uber'),
    ],
    tip: {
      ko: '페나 성·무어 성 구간은 경사가 심합니다. 왕복 교통을 미리 정해 두면 편합니다.',
      en: 'Pena and Moorish castle climbs are steep—plan return transport ahead.',
    },
  },
  faro: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    airportToCity: {
      ko: '공항 버스·택시로 시내 10–20분. 알가르브 다른 해변 도시는 장거리 버스·렌터가 편합니다.',
      en: 'Airport bus/taxi to town in 10–20 min. Other Algarve towns are easier by coach or rental car.',
    },
    howTo: {
      ko: '시내는 도보 충분. Eva·Vamus 버스와 CP 기차로 Lagos·Albufeira 이동.',
      en: 'Town center is walkable. Eva/Vamus buses and CP trains reach Lagos and Albufeira.',
    },
    apps: [
      ta('cp'),
      ta('bolt', { ko: '우버보다 잘 잡히는 편', en: 'Often more cars than Uber' }),
      ta('uber'),
    ],
  },
  coimbra: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    airportToCity: {
      ko: '리스본/포르투에서 기차 약 1.5–2시간. 공항에서는 각 도시 환승.',
      en: 'Train ~1.5–2 hrs from Lisbon/Porto; transfer via those cities from airports.',
    },
    howTo: {
      ko: '구시가·대학은 도보·시내버스. CP 기차로 리스본·포르투 연결.',
      en: 'Walk or bus the old town/university. CP trains link Lisbon and Porto.',
    },
    apps: [
      ta('cp'),
      ta('bolt', { ko: '우버보다 잘 잡히는 편', en: 'Often more cars than Uber' }),
      ta('uber'),
    ],
  },
  funchal: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    airportToCity: {
      ko: '푸샬 공항에서 버스·택시로 시내 약 20–30분.',
      en: 'Airport bus or taxi to town ~20–30 min.',
    },
    howTo: {
      ko: '시내버스(HF)·택시. 언덕이 많아 케이블카·Uber를 섞습니다. 본토와는 항공.',
      en: 'City buses (HF) and taxis. Hilly—use cable cars/Uber. Flights to/from the mainland.',
    },
    apps: [
      ta('bolt', { ko: '우버보다 잘 잡히는 편', en: 'Often more cars than Uber' }),
      ta('uber'),
    ],
    tip: {
      ko: '렌터는 산악 도로와 주차 공간을 고려하세요.',
      en: 'If renting a car, plan for mountain roads and scarce parking.',
    },
  },
  lagos: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    airportToCity: {
      ko: 'Faro 공항에서 버스·기차 환승 또는 렌터 약 1시간.',
      en: 'From Faro airport: bus/train transfer or rental ~1 hr.',
    },
    howTo: {
      ko: '구시가는 도보. 해변·절벽은 로컬 버스·택시. Faro·라구스는 CP/버스.',
      en: 'Walk the old town; beaches/cliffs by local bus or taxi. CP/coaches to Faro and beyond.',
    },
    apps: [
      ta('cp'),
      ta('rede-expressos'),
      ta('bolt', { ko: '우버보다 잘 잡히는 편', en: 'Often more cars than Uber' }),
      ta('uber'),
    ],
  },
  cascais: {
    modes: ['train', 'bus', 'taxi', 'rideshare', 'bike', 'walk'],
    airportToCity: {
      ko: '리스본 공항 → Cais do Sodré 환승 후 Cascais선 기차 약 40분.',
      en: 'Lisbon airport → Cais do Sodré, then Cascais line train ~40 min.',
    },
    howTo: {
      ko: '리스본–카스카이스 근교 기차가 가장 편합니다. 해안 산책·자전거는 보카 도 인페르노 방면.',
      en: 'Suburban train from Lisbon is easiest. Walk or bike the coast toward Boca do Inferno.',
    },
    apps: [
      ta('mobicascais', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('cp'),
      ta('bolt', { ko: '우버보다 잘 잡히는 편', en: 'Often more cars than Uber' }),
      ta('uber'),
    ],
  },
  aveiro: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'bike', 'walk'],
    airportToCity: {
      ko: '포르투 공항 → 기차/버스 환승으로 Aveiro 약 1–1.5시간.',
      en: 'From Porto airport, train/bus transfer to Aveiro ~1–1.5 hrs.',
    },
    howTo: {
      ko: 'CP로 포르투·코임브라 접근. 시내는 도보·자전거·몰레이루 관광 보트.',
      en: 'CP trains from Porto/Coimbra. Walk, bike, or moliceiro boats in town.',
    },
    apps: [
      ta('cp'),
      ta('bolt', { ko: '우버보다 잘 잡히는 편', en: 'Often more cars than Uber' }),
      ta('uber'),
    ],
  },
  tomar: {
    modes: ['walk', 'train'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 수도원까지는 언덕길로 약 15분 오릅니다.',
      en: 'Walk the town; the convent is about a 15-minute climb.',
    },
    apps: [
      ta('cp'),
    ],
  },
  fatima: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    airportToCity: {
      ko: '리스본에서 버스 약 1–1.5시간. 렌터·택시 대안.',
      en: 'Coach from Lisbon ~1–1.5 hrs; rental/taxi also fine.',
    },
    howTo: {
      ko: '성지 일대는 도보. 리스본·포르투에서 Rede Expressos 등 장거리 버스가 편합니다.',
      en: 'Walk the sanctuary area. Coaches (e.g. Rede Expressos) from Lisbon/Porto are easiest.',
    },
    apps: [
      ta('rede-expressos'),
      ta('uber'),
    ],
  },
  evora: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    airportToCity: {
      ko: '리스본에서 기차·버스 약 1.5–2시간.',
      en: 'Train or bus from Lisbon ~1.5–2 hrs.',
    },
    howTo: {
      ko: '성벽 안은 도보. 리스본에서 기차·버스. 시내는 작아 택시 수요가 적습니다.',
      en: 'Walk inside the walls. Train/bus from Lisbon; town is compact so taxis are optional.',
    },
    apps: [
      ta('cp'),
      ta('rede-expressos'),
      ta('bolt', { ko: '우버보다 잘 잡히는 편', en: 'Often more cars than Uber' }),
      ta('uber'),
    ],
  },
  obidos: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    airportToCity: {
      ko: '리스본에서 버스 또는 렌터 약 1–1.5시간. 외곽 주차장 이용.',
      en: 'Bus or rental from Lisbon ~1–1.5 hrs; use outer parking.',
    },
    howTo: {
      ko: '중세 성곽 마을은 도보 전용에 가깝습니다. 리스본에서 버스·투어가 일반적.',
      en: 'The walled village is almost entirely on foot. Buses/tours from Lisbon are typical.',
    },
    apps: [
      ta('rede-expressos'),
      ta('uber'),
    ],
    tip: {
      ko: '차로 성벽 안 진입이 제한됩니다. 주차장에서 걸어 들어가세요.',
      en: 'Cars are restricted inside the walls—park outside and walk in.',
    },
  },
  braga: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    airportToCity: {
      ko: '포르투 공항에서 버스·기차 환승 또는 Bolt(약 40–50분).',
      en: 'From Porto airport: bus/train transfer or Bolt (~40–50 min).',
    },
    howTo: {
      ko: '시내는 도보·시내버스. Bom Jesus는 버스 또는 Uber + 언덕 엘리베이터/계단.',
      en: 'Walk or city bus downtown. Bom Jesus: bus/Uber plus funicular or stairs.',
    },
    apps: [
      ta('tub-app', { ko: '노선·실시간', en: 'Routes, live times' }),
      ta('cp'),
      ta('bolt', { ko: '우버보다 잘 잡히는 편', en: 'Often more cars than Uber' }),
      ta('uber'),
    ],
  },
  nazare: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    airportToCity: {
      ko: '리스본에서 Rede Expressos 등 장거리 버스 약 1.5–2시간. 렌터·Uber는 비쌀 수 있습니다.',
      en: 'Coach from Lisbon ~1.5–2 hrs (e.g. Rede Expressos). Rental/Uber can cost more.',
    },
    howTo: {
      ko: '시내–시티우(언덕)는 엘리베이터·버스·도보. 북해변은 도보 또는 짧은 택시.',
      en: 'Town–Sítio uses the funicular, bus, or walk. Praia do Norte is a short walk or taxi.',
    },
    apps: [
      ta('rede-expressos'),
      ta('uber'),
    ],
    tip: {
      ko: '빅웨이브 시즌에는 시티우 전망대 접근이 혼잡합니다. 엘리베이터를 우선하세요.',
      en: 'In big-wave season Sítio viewpoints get crowded—prefer the funicular.',
    },
  },
  guimaraes: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    airportToCity: {
      ko: '포르투에서 기차·버스 약 1시간. 공항에서는 포르투 시내 환승이 일반적입니다.',
      en: 'Train or bus from Porto ~1 hr. From the airport, usually transfer via Porto.',
    },
    howTo: {
      ko: '구시가·성은 대부분 도보. 펜야 산은 케이블카 또는 Uber.',
      en: 'Old town and castle are walkable. Penha is cable car or Uber.',
    },
    apps: [
      ta('cp'),
      ta('uber'),
    ],
  },
  // —— ad ——
  'andorra-la-vella': {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    airportToCity: {
      ko: '인근 공항에서 버스·택시·렌터로 Andorra La Vella에 들어옵니다. 배차가 많지 않을 수 있으니 시간을 확인하세요.',
      en: 'Reach Andorra La Vella from the nearest airport by bus, taxi, or rental—check sparse schedules.',
    },
    howTo: {
      ko: 'Andorra La Vella: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Andorra La Vella is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
      ta('alsa'),
      ta('uber'),
    ],
  },
  'pas-de-la-casa': {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    airportToCity: {
      ko: '인근 공항에서 버스·택시·렌터로 Pas De La Casa에 들어옵니다. 배차가 많지 않을 수 있으니 시간을 확인하세요.',
      en: 'Reach Pas De La Casa from the nearest airport by bus, taxi, or rental—check sparse schedules.',
    },
    howTo: {
      ko: 'Pas De La Casa: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Pas De La Casa is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
      ta('alsa'),
    ],
  },
  ordino: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    airportToCity: {
      ko: '인근 공항에서 버스·택시·렌터로 Ordino에 들어옵니다. 배차가 많지 않을 수 있으니 시간을 확인하세요.',
      en: 'Reach Ordino from the nearest airport by bus, taxi, or rental—check sparse schedules.',
    },
    howTo: {
      ko: 'Ordino: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Ordino is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
      ta('alsa'),
    ],
  },
  'escaldes-engordany': {
    modes: ['bus', 'taxi', 'walk'],
    howTo: {
      ko: '안도라라베야와 붙어 있어 걸어서 오갈 수 있습니다. 엥골라스테르스는 차나 택시가 편합니다.',
      en: 'It runs into Andorra la Vella, so you can walk between them; Engolasters is easiest by car or taxi.',
    },
    apps: [
      ta('alsa'),
    ],
  },
  'la-massana': {
    modes: ['bus', 'taxi', 'walk'],
    howTo: {
      ko: '안도라라베야와 버스로 이어지고, 팔·아린살·시스포니도 버스나 차로 갑니다.',
      en: 'Buses link it with Andorra la Vella; Pal, Arinsal and Sispony are reached by bus or car.',
    },
    apps: [
      ta('alsa'),
    ],
  },
  canillo: {
    modes: ['bus', 'taxi', 'walk'],
    howTo: {
      ko: '마을 안은 걸어 다니고, 메리체이·로크 델 케르는 버스나 차로 갑니다.',
      en: 'Walk around the village; take a bus or car to Meritxell and Roc del Quer.',
    },
    apps: [
      ta('alsa'),
    ],
  },
  soldeu: {
    modes: ['bus', 'taxi', 'walk'],
    howTo: {
      ko: '마을은 걸어서 다니고, 안도라라베야·카니요까지 버스로 이어집니다.',
      en: 'Walk around the village; buses run to Canillo and Andorra la Vella.',
    },
    apps: [
      ta('alsa'),
    ],
  },
  // —— it ——
  rome: {
    modes: ['metro', 'bus', 'tram', 'train', 'rideshare', 'taxi', 'walk'],
    airportToCity: {
      ko: 'FCO: Leonardo Express→Termini 또는 버스. CIA: 공항버스.',
      en: 'FCO: Leonardo Express to Termini or buses. CIA: airport coaches.',
    },
    howTo: {
      ko: 'ATAC 티켓·BIT. 메트로 3개 노선 + 버스. 시내 중심은 도보가 빠른 구간이 많습니다.',
      en: 'ATAC tickets/BIT. Three metro lines plus buses. Walking often wins in the core.',
    },
    apps: [
      ta('atac', { ko: '표 구매', en: 'Tickets' }),
      ta('trenitalia'),
      ta('citymapper'),
      ta('free-now', { ko: '면허 택시', en: 'Licensed taxis' }),
      ta('uber', { ko: '블랙·밴 위주 (우버X 없음)', en: 'Mostly Black/Van, not UberX' }),
    ],
    tip: {
      ko: '바티칸·콜로세오는 메트로+도보. 소매치기 주의.',
      en: 'Vatican/Colosseum: metro + walk. Mind pickpockets.',
    },
  },
  milan: {
    modes: ['metro', 'tram', 'bus', 'train', 'rideshare', 'taxi', 'walk'],
    airportToCity: {
      ko: 'MXP: Malpensa Express. LIN: 공항버스·지하철 환승. BGY: 버스→밀라노.',
      en: 'MXP: Malpensa Express. LIN: coach/metro link. BGY: bus into Milan.',
    },
    howTo: {
      ko: '지하철·트램·버스는 ATM이 운영합니다. ATM 앱에서 표를 사고 앱으로 개찰하며, 길찾기와 실시간 대기 시간도 봅니다. 메트로가 빠르고, 근교는 Trenord.',
      en: 'ATM runs the metro, trams and buses: buy and validate tickets in the ATM app, which also plans routes and shows live waiting times. The metro is fastest; Trenord serves the suburbs.',
    },
    apps: [
      ta('atm-milano', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('trenitalia'),
      ta('citymapper'),
      ta('bolt'),
      ta('free-now', { ko: '면허 택시', en: 'Licensed taxis' }),
      ta('uber', { ko: '블랙·밴 위주 (우버X 없음)', en: 'Mostly Black/Van, not UberX' }),
    ],
  },
  florence: {
    modes: ['bus', 'tram', 'train', 'rideshare', 'taxi', 'walk'],
    airportToCity: {
      ko: '트램 T2 또는 버스·택시 약 20–30분.',
      en: 'Tram T2 or bus/taxi ~20–30 min.',
    },
    howTo: {
      ko: '구시가는 도보가 최고. 버스는 at(Autolinee Toscane)가 운영하며, at bus 앱에서 표를 사고 노선·실시간 도착을 봅니다. 버스·트램은 비접촉 카드로도 탑니다. 역은 SMN.',
      en: 'The historic centre is best on foot. Buses are run by at (Autolinee Toscane): buy tickets and check routes and live arrivals in the at bus app, or tap a contactless card on buses and trams. Main station: SMN.',
    },
    apps: [
      ta('at-bus', { ko: '버스 표·노선', en: 'Bus tickets and routes' }),
      ta('trenitalia'),
      ta('uber', { ko: '블랙·밴 위주 (우버X 없음)', en: 'Mostly Black/Van, not UberX' }),
    ],
  },
  venice: {
    modes: ['ferry', 'train', 'bus', 'walk', 'taxi'],
    airportToCity: {
      ko: 'Alandro·버스·수상택시. 마르코 폴로→Piacale Roma 후 바포레토.',
      en: 'Alandro, bus, or water taxi. Marco Polo → Piazzale Roma then vaporetto.',
    },
    howTo: {
      ko: 'ACTV 바포레토 데이패스. 섬 이동은 배, 본섬은 도보. 다리는 캐리어에 불리합니다.',
      en: 'ACTV vaporetto day pass. Boats between islands; walk the main island—bridges vs luggage.',
    },
    apps: [
      ta('avm-venezia', { ko: '바포레토·버스 표', en: 'Vaporetto and bus tickets' }),
      ta('trenitalia'),
      ta('uber', { ko: '블랙·밴 위주 (우버X 없음)', en: 'Mostly Black/Van, not UberX' }),
    ],
    tip: {
      ko: '수상택시는 비쌉니다. 데이패스로 충분할 때가 많습니다.',
      en: 'Water taxis are pricey—day passes often suffice.',
    },
  },
  naples: {
    modes: ['metro', 'ferry', 'bus', 'tram', 'train', 'rideshare', 'taxi', 'walk'],
    airportToCity: {
      ko: '공항에서 시내까지 공항버스·기차·택시(또는 라이드앱)를 이용하세요. Naples 도심까지 보통 20–60분입니다.',
      en: 'Airport bus, train, or taxi/ride-hail into Naples—usually 20–60 minutes to the centre.',
    },
    howTo: {
      ko: 'Naples: 메트로·트램·버스로 주요 지역을 이동합니다. 교통권·앱 티켓을 쓰세요.',
      en: 'In Naples, metro/tram/bus cover main areas—use a city pass or app tickets.',
    },
    apps: [
      ta('anm-go', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('trenitalia'),
      ta('citymapper'),
      ta('free-now', { ko: '면허 택시', en: 'Licensed taxis' }),
      ta('uber', { ko: '블랙·밴 위주 (우버X 없음)', en: 'Mostly Black/Van, not UberX' }),
    ],
  },
  bologna: {
    modes: ['tram', 'bus', 'train', 'rideshare', 'taxi', 'walk'],
    howTo: {
      ko: 'Bologna: 트램·버스가 중심입니다. 구시가는 도보가 편할 때가 많습니다.',
      en: 'Bologna centres on trams and buses; the old town is often best on foot.',
    },
    apps: [
      ta('roger', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('trenitalia'),
      ta('citymapper'),
      ta('uber', { ko: '블랙·밴 위주 (우버X 없음)', en: 'Mostly Black/Van, not UberX' }),
    ],
  },
  verona: {
    modes: ['tram', 'bus', 'train', 'rideshare', 'taxi', 'walk'],
    howTo: {
      ko: 'Verona: 트램·버스가 중심입니다. 구시가는 도보가 편할 때가 많습니다.',
      en: 'Verona centres on trams and buses; the old town is often best on foot.',
    },
    apps: [
      ta('trenitalia'),
      ta('uber', { ko: '블랙·밴 위주 (우버X 없음)', en: 'Mostly Black/Van, not UberX' }),
    ],
  },
  aosta: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 쿠르마예르와 계곡의 성들은 버스로 갑니다.',
      en: 'Walk the old town; buses go to Courmayeur and the valley castles.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  turin: {
    modes: ['metro', 'bus', 'tram', 'train', 'rideshare', 'taxi', 'walk'],
    howTo: {
      ko: 'Turin: 메트로·트램·버스로 주요 지역을 이동합니다. 교통권·앱 티켓을 쓰세요.',
      en: 'In Turin, metro/tram/bus cover main areas—use a city pass or app tickets.',
    },
    apps: [
      ta('to-move', { ko: '표 구매', en: 'Tickets' }),
      ta('trenitalia'),
      ta('citymapper'),
      ta('free-now', { ko: '면허 택시', en: 'Licensed taxis' }),
      ta('uber', { ko: '블랙·밴 위주 (우버X 없음)', en: 'Mostly Black/Van, not UberX' }),
    ],
  },
  amalfi: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Amalfi: 기차역·시내버스로 접근합니다. 구시가·명소는 도보·짧은 택시.',
      en: 'Reach Amalfi by rail and local buses; walk or take short taxis for sights.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  arezzo: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다.',
      en: 'Walk the old town.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  siena: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Siena: 기차역·시내버스로 접근합니다. 구시가·명소는 도보·짧은 택시.',
      en: 'Reach Siena by rail and local buses; walk or take short taxis for sights.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  genoa: {
    modes: ['ferry', 'tram', 'bus', 'train', 'rideshare', 'taxi', 'walk'],
    howTo: {
      ko: 'Genoa: 트램·버스가 중심입니다. 구시가는 도보가 편할 때가 많습니다.',
      en: 'Genoa centres on trams and buses; the old town is often best on foot.',
    },
    apps: [
      ta('trenitalia'),
      ta('citymapper'),
    ],
  },
  trapani: {
    modes: ['walk', 'bus', 'ferry'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 시내버스로 에리체 케이블카 승강장에 가고, 섬행 쾌속선은 항구에서 탑니다.',
      en: 'Walk the old town; city buses reach the Erice cable car, and fast boats leave from the harbour.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  palermo: {
    modes: ['ferry', 'tram', 'bus', 'train', 'rideshare', 'taxi', 'walk'],
    howTo: {
      ko: 'Palermo: 트램·버스가 중심입니다. 구시가는 도보가 편할 때가 많습니다.',
      en: 'Palermo centres on trams and buses; the old town is often best on foot.',
    },
    apps: [
      ta('trenitalia'),
      ta('free-now', { ko: '면허 택시', en: 'Licensed taxis' }),
      ta('uber', { ko: '블랙·밴 위주 (우버X 없음)', en: 'Mostly Black/Van, not UberX' }),
    ],
  },
  como: {
    modes: ['train', 'ferry', 'bus', 'taxi', 'walk'],
    howTo: {
      ko: '밀라노에서 기차로 약 40~60분. 호수 마을은 페리(Navigazione Laghi)로 다닙니다.',
      en: 'About 40–60 min by train from Milan; lake villages by Navigazione Laghi ferries.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  bergamo: {
    modes: ['train', 'bus', 'taxi', 'walk'],
    howTo: {
      ko: '밀라노에서 기차로 약 50분, 오리오 알 세리오 공항에서 버스. 윗마을은 푸니콜라레로 오릅니다.',
      en: '~50 min by train from Milan; airport bus from Orio al Serio. Funicular up to Città Alta.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  stresa: {
    modes: ['train', 'ferry', 'bus', 'taxi', 'walk'],
    howTo: {
      ko: '밀라노에서 기차로 약 1시간. 보로메오 섬은 선착장에서 페리로 갑니다.',
      en: '~1 hr by train from Milan; ferries from the pier to the Borromean Islands.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  sirmione: {
    modes: ['train', 'bus', 'ferry', 'taxi', 'walk'],
    howTo: {
      ko: '데센차노 델 가르다역에서 버스·페리로 이동. 구시가는 차량 통제 구역입니다.',
      en: 'Train to Desenzano del Garda, then bus or ferry; the old town is car-free.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  treviso: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 공항은 시내버스로 가깝고, 베네치아는 기차로 오갑니다.',
      en: 'Walk the old town; a city bus serves the airport and trains run to Venice.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  padua: {
    modes: ['train', 'tram', 'bus', 'walk', 'bike'],
    howTo: {
      ko: '베네치아에서 기차로 약 30분. 역에서 시내까지 트램 한 노선이 다닙니다.',
      en: '~30 min by train from Venice; a single tram line runs from the station into town.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  trieste: {
    modes: ['train', 'bus', 'ferry', 'taxi', 'walk'],
    howTo: {
      ko: '베네치아에서 기차로 약 2시간. 시내는 버스와 도보로 충분합니다.',
      en: '~2 hrs by train from Venice; buses and walking cover the city.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  bolzano: {
    modes: ['train', 'bus', 'taxi', 'walk'],
    howTo: {
      ko: '베로나·인스브루크에서 기차로 연결. 레논 고원은 시내에서 케이블카로 오릅니다.',
      en: 'Rail links to Verona and Innsbruck; cable car from town up to the Renon plateau.',
    },
    apps: [
      ta('sudtirolmobil', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('trenitalia'),
    ],
  },
  ortisei: {
    modes: ['bus', 'walk'],
    howTo: {
      ko: '마을은 걸어서 다니고, 케이블카와 버스로 고원과 고개에 오릅니다. 볼차노에서 350번 버스로 약 1시간입니다.',
      en: 'Walk the village; cable cars and buses climb to the meadows and passes. Bus 350 takes about an hour from Bolzano.',
    },
    apps: [
      ta('sudtirolmobil', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
    ],
  },
  merano: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '구시가와 산책로는 걸어서 다닙니다. 정원과 티롤 마을은 시내버스로 갑니다.',
      en: 'Walk the old town and promenades; city buses go to the gardens and Dorf Tirol.',
    },
    apps: [
      ta('sudtirolmobil', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('trenitalia'),
    ],
  },
  trento: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 기차역 옆에서 사르다냐 케이블카가 출발합니다.',
      en: 'Walk the old town; the Sardagna cable car leaves from beside the station.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  cortina: {
    modes: ['bus', 'taxi', 'walk'],
    howTo: {
      ko: '기차역이 없습니다. 베네치아·칼랄초역에서 Cortina Express·Dolomiti Bus를 탑니다. 트레킹 출발점도 버스로 갑니다.',
      en: 'No railway—take Cortina Express or Dolomiti Bus from Venice or Calalzo; trailheads by bus.',
    },
    apps: [
    ],
  },
  portofino: {
    modes: ['train', 'ferry', 'bus', 'walk'],
    howTo: {
      ko: '산타 마르게리타 리구레역에서 버스 또는 페리. 마을 안 차량 진입은 제한됩니다.',
      en: 'Train to Santa Margherita Ligure, then bus or ferry; cars are restricted in the village.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  'cinque-terre': {
    modes: ['train', 'ferry', 'walk'],
    howTo: {
      ko: '라 스페치아에서 Cinque Terre Express 기차로 다섯 마을을 잇습니다. 친퀘테레 카드가 편리합니다. 계절에 따라 페리도 다닙니다.',
      en: 'The Cinque Terre Express train links La Spezia and all five villages—get the Cinque Terre Card; seasonal ferries too.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  modena: {
    modes: ['train', 'bus', 'walk', 'bike'],
    howTo: {
      ko: '볼로냐에서 기차로 약 20분. 구시가는 도보, 페라리 박물관은 셔틀버스를 탑니다.',
      en: '~20 min by train from Bologna; walk the center, shuttle bus to the Ferrari museums.',
    },
    apps: [
      ta('seta', { ko: '노선·실시간', en: 'Routes, live times' }),
      ta('roger', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('trenitalia'),
    ],
  },
  parma: {
    modes: ['train', 'bus', 'walk', 'bike'],
    howTo: {
      ko: '볼로냐·밀라노에서 기차로 1시간 안팎. 구시가는 걸어서 둘러봅니다.',
      en: 'About an hour by train from Bologna or Milan; the center is walkable.',
    },
    apps: [
      ta('roger', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('trenitalia'),
    ],
  },
  ravenna: {
    modes: ['train', 'bus', 'walk', 'bike'],
    howTo: {
      ko: '볼로냐에서 기차로 약 1시간 10분. 모자이크 명소는 도보, 클라세는 버스·기차로 갑니다.',
      en: '~70 min by train from Bologna; walk to mosaics, bus or train out to Classe.',
    },
    apps: [
      ta('roger', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('trenitalia'),
    ],
  },
  lucca: {
    modes: ['train', 'bus', 'walk', 'bike'],
    howTo: {
      ko: '피렌체·피사에서 기차로 연결. 성벽 위는 자전거 대여가 인기입니다.',
      en: 'Trains from Florence and Pisa; rent a bike to ride the walls.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  cortona: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을은 가파른 골목을 걸어서 다닙니다. 아래 카무차역과 마을 사이엔 버스가 다닙니다.',
      en: 'Walk the steep lanes; buses link the town with Camucia station below.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  montepulciano: {
    modes: ['bus', 'taxi', 'walk'],
    howTo: {
      ko: '키우시·시에나에서 버스를 탑니다. 발도르차 마을은 렌터카가 가장 편합니다.',
      en: 'Buses from Chiusi or Siena; a rental car is easiest for the Val d\'Orcia.',
    },
    apps: [
    ],
  },
  spoleto: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '언덕 구시가는 걸어서 다니고, 무료 에스컬레이터와 엘리베이터가 아래 시가와 이어집니다.',
      en: 'Walk the hilltop old town; free escalators and lifts link it with the lower town.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  assisi: {
    modes: ['train', 'bus', 'taxi', 'walk'],
    howTo: {
      ko: '페루자·로마·피렌체에서 기차. 역에서 언덕 위 구시가까지 버스로 오릅니다.',
      en: 'Trains from Perugia, Rome or Florence; bus from the station up to the old town.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  gubbio: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '기차역이 없어 페루자에서 버스로 약 1시간 10분입니다. 마을은 걸어서 다니고 오르막엔 공공 엘리베이터가 있습니다.',
      en: 'No railway—about 1 hr 10 by bus from Perugia. Walk the town; public lifts help on the climbs.',
    },
    apps: [
    ],
  },
  perugia: {
    modes: ['train', 'bus', 'walk'],
    howTo: {
      ko: '기차역에서 무인 경전철 미니메트로로 구시가까지 갑니다. 로카 파올리나에는 에스컬레이터가 있습니다.',
      en: 'Minimetrò people-mover from the station to the center; escalators through Rocca Paolina.',
    },
    apps: [
      ta('salgo', { ko: '표 구매', en: 'Tickets' }),
      ta('trenitalia'),
    ],
  },
  orvieto: {
    modes: ['train', 'bus', 'walk'],
    howTo: {
      ko: '로마·피렌체에서 기차. 역 앞 푸니콜라레로 절벽 위 구시가에 오르는데, 2026년 6월부터 정비로 멈춰 있어 그동안은 대체 버스가 같은 간격으로 다닙니다.',
      en: 'Trains from Rome and Florence; the funicular from the station up to the old town has been shut for maintenance since June 2026, with a replacement bus at the same frequency.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  pompeii: {
    modes: ['train', 'bus', 'walk'],
    howTo: {
      ko: '나폴리에서 치르쿰베수비아나선 Pompei Scavi역 하차(약 35분). 유적은 도보로 둘러봅니다.',
      en: 'Circumvesuviana from Naples to Pompei Scavi (~35 min); explore the site on foot.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  sorrento: {
    modes: ['train', 'ferry', 'bus', 'taxi', 'walk'],
    howTo: {
      ko: '나폴리에서 치르쿰베수비아나(약 70분) 또는 페리. 아말피 해안은 SITA 버스, 카프리는 페리로 갑니다.',
      en: 'Circumvesuviana (~70 min) or ferry from Naples; SITA buses to the Amalfi Coast, ferries to Capri.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  ischia: {
    modes: ['bus', 'ferry', 'taxi', 'walk'],
    howTo: {
      ko: '섬 일주 버스가 항구와 마을을 잇습니다. 프로치다는 이스키아 항구에서 쾌속선으로 갑니다.',
      en: 'Island buses link the port and villages; fast boats run from Ischia Porto to Procida.',
    },
    apps: [
    ],
  },
  capri: {
    modes: ['ferry', 'bus', 'taxi', 'walk'],
    howTo: {
      ko: '나폴리·소렌토에서 페리. 마리나 그란데에서 푸니콜라레로 카프리 마을까지, 섬 안은 미니버스로 다닙니다.',
      en: 'Ferry from Naples or Sorrento; funicular from Marina Grande to Capri town, minibuses around the island.',
    },
    apps: [
    ],
  },
  matera: {
    modes: ['train', 'bus', 'taxi', 'walk'],
    howTo: {
      ko: '바리에서 FAL 사철로 약 1시간 30분. 사시 지구는 걸어서 둘러봅니다.',
      en: 'FAL regional train from Bari (~1.5 hrs); explore the Sassi on foot.',
    },
    apps: [
      ta('my-bus-matera', { ko: '노선·실시간', en: 'Routes, live times' }),
      ta('trenitalia'),
    ],
  },
  bari: {
    modes: ['train', 'bus', 'taxi', 'walk'],
    howTo: {
      ko: '공항에서 기차로 약 20분. 바리 베키아는 도보로 다닙니다. 풀리아 소도시는 기차로 이어집니다.',
      en: '~20 min train from the airport; Bari Vecchia on foot; trains out to Puglia towns.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  ostuni: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 기차역은 시내에서 약 3km 떨어져 있어 버스나 택시를 탑니다.',
      en: 'Walk the old town; the station is about 3 km out, so take a bus or taxi.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  alberobello: {
    modes: ['train', 'bus', 'walk'],
    howTo: {
      ko: '바리에서 FSE 기차로 약 1시간 30분. 트룰리 지구는 도보로 둘러봅니다.',
      en: 'FSE train from Bari (~1.5 hrs); trulli districts on foot.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  'polignano-a-mare': {
    modes: ['train', 'walk'],
    howTo: {
      ko: '바리에서 기차로 약 30분. 역에서 구시가까지 걸어서 10분입니다.',
      en: '~30 min by train from Bari; the old town is a 10-min walk from the station.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  lecce: {
    modes: ['train', 'bus', 'taxi', 'walk'],
    howTo: {
      ko: '바리에서 기차로 약 1시간 30분. 구시가는 도보, 살렌토 해안은 버스·렌터카로 갑니다.',
      en: '~1.5 hrs by train from Bari; walk the center, bus or car for the Salento coast.',
    },
    apps: [
      ta('sgm-lecce', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('trenitalia'),
    ],
  },
  tropea: {
    modes: ['train', 'taxi', 'walk'],
    howTo: {
      ko: '라메치아 테르메역에서 지역 기차로 약 1시간. 구시가와 해변은 계단으로 이어집니다.',
      en: 'Regional train from Lamezia Terme (~1 hr); steps link the old town and the beach.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  lipari: {
    modes: ['walk', 'bus', 'ferry', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 섬 버스가 마을과 전망대를 잇습니다. 다른 섬은 항구에서 쾌속선이나 투어 배를 탑니다.',
      en: 'Walk around town; island buses link the villages and viewpoints, and fast boats and tour boats leave the harbour for the other islands.',
    },
    apps: [
    ],
  },
  tivoli: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내와 빌라 데스테는 걸어서 다니고, 빌라 아드리아나는 버스나 택시로 갑니다.',
      en: 'Walk the town and Villa d’Este; take a bus or taxi down to Villa Adriana.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  'civita-di-bagnoregio': {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 바뇨레조에서 다리까지 셔틀이 다니기도 합니다.',
      en: 'Walk the village; a shuttle sometimes runs from Bagnoregio to the bridge.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  bellagio: {
    modes: ['walk', 'ferry'],
    howTo: {
      ko: '마을은 걸어서 다니고, 호수 건너편 바렌나·메나조엔 배로 갑니다.',
      en: 'Walk the village; boats cross to Varenna and Menaggio.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  'riva-del-garda': {
    modes: ['walk', 'bus', 'bike', 'ferry'],
    howTo: {
      ko: '시내와 호숫가는 걸어서 다니고, 근교는 버스나 자전거로 갑니다.',
      en: 'Walk the town and lakefront; reach the surroundings by bus or bike.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  udine: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '구시가는 걸어서 다니고, 역과 시내는 버스로 잇습니다.',
      en: 'Walk the old town; buses link the station and centre.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  volterra: {
    modes: ['walk'],
    howTo: {
      ko: '성벽 안은 걸어서 다닙니다.',
      en: 'Walk inside the walls.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  montalcino: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을은 걸어서 다니고, 와이너리와 산탄티모는 차나 투어가 편합니다.',
      en: 'Walk the village; a car or tour is easiest for the wineries and Sant’Antimo.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  pienza: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을은 걸어서 다니고, 발도르차 풍경은 차나 투어가 편합니다.',
      en: 'Walk the village; a car or tour is easiest for the Val d’Orcia countryside.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  caserta: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '왕궁은 역에서 걸어가고, 카세르타 베키아와 산 레우초는 버스나 택시로 갑니다.',
      en: 'Walk from the station to the palace; take a bus or taxi to Caserta Vecchia and San Leucio.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  paestum: {
    modes: ['walk'],
    howTo: {
      ko: '역과 유적, 박물관은 걸어서 다닙니다.',
      en: 'Walk between the station, the site and the museum.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  otranto: {
    modes: ['walk', 'bus', 'bike'],
    howTo: {
      ko: '구시가는 걸어서 다니고, 여름엔 해안 버스가 다닙니다.',
      en: 'Walk the old town; coastal buses run in summer.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  erice: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 트라파니와는 케이블카나 버스로 잇습니다.',
      en: 'Walk the village; a cable car or bus links it to Trapani.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  noto: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '시내는 걸어서 다닙니다.',
      en: 'Walk around town.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  modica: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '아래 동네와 위 동네를 계단으로 걸어 다닙니다.',
      en: 'Walk the stairs between the lower and upper town.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  viterbo: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '구시가는 걸어서 다니고, 온천과 빌라 란테는 버스로 갑니다.',
      en: 'Walk the old town; buses run to the spa and Villa Lante.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  alba: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '구시가는 걸어서 다니고, 와이너리는 차나 투어가 편합니다.',
      en: 'Walk the old town; a car or tour is easiest for the wineries.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  'bassano-del-grappa': {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '시내는 걸어서 다닙니다.',
      en: 'Walk around town.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  aquileia: {
    modes: ['walk', 'bike'],
    howTo: {
      ko: '마을과 유적은 걸어서 다닙니다.',
      en: 'Walk the village and the ruins.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  rimini: {
    modes: ['walk', 'bus', 'bike'],
    howTo: {
      ko: '구시가와 해변은 걸어서 다니고, 해안을 따라 버스가 다닙니다.',
      en: 'Walk the old town and beach; buses run along the coast.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  'ascoli-piceno': {
    modes: ['walk'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다.',
      en: 'Walk the old town.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  loreto: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '언덕 위 마을은 걸어서 다니고, 역에서는 버스가 다닙니다.',
      en: 'Walk the hilltop town; buses run up from the station.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  'l-aquila': {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '구시가는 걸어서 다니고, 버스로 콜레마조와 역을 잇습니다.',
      en: 'Walk the old town; buses link Collemaggio and the station.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  sulmona: {
    modes: ['walk'],
    howTo: {
      ko: '시내는 걸어서 다닙니다.',
      en: 'Walk around town.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  termoli: {
    modes: ['walk', 'ferry'],
    howTo: {
      ko: '시내와 구시가는 걸어서 다닙니다.',
      en: 'Walk the town and old quarter.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  maratea: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을 사이를 버스나 차로 다닙니다.',
      en: 'Get between the hamlets by bus or car.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  'reggio-calabria': {
    modes: ['walk', 'bus', 'ferry'],
    howTo: {
      ko: '시내는 걸어서 다니고, 버스가 역과 공항을 잇습니다. 메시나엔 배로 건넙니다.',
      en: 'Walk the centre; buses link the station and airport, and boats cross to Messina.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  scilla: {
    modes: ['walk'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 역에서 키아넬레아까지 내리막입니다.',
      en: 'Walk the village; it is downhill from the station to Chianalea.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  bosa: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '마을은 걸어서 다닙니다.',
      en: 'Walk the village.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  taormina: {
    modes: ['bus', 'train', 'taxi', 'walk'],
    howTo: {
      ko: '카타니아 공항·시내에서 버스로 약 1시간 30분. 해변은 케이블카로 내려갑니다.',
      en: '~1.5 hrs by bus from Catania; cable car down to the beaches.',
    },
    apps: [
      ta('etnatrasporti', { ko: '표 구매', en: 'Tickets' }),
      ta('trenitalia'),
    ],
  },
  catania: {
    modes: ['metro', 'bus', 'train', 'taxi', 'walk'],
    howTo: {
      ko: '공항에서 알리버스(Alibus)로 시내까지. 에트나 투어는 AST 버스나 투어를 이용합니다.',
      en: 'Alibus from the airport to the center; AST bus or tours for Etna.',
    },
    apps: [
      ta('ct-mover', { ko: '시내 교통 공식 앱', en: 'Official transit app' }),
      ta('trenitalia'),
    ],
  },
  ragusa: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '위 시가와 이블라 사이는 계단길을 걷거나 시내버스를 탑니다.',
      en: 'Walk the stairways between the upper town and Ibla, or take a city bus.',
    },
    apps: [
    ],
  },
  siracusa: {
    modes: ['train', 'bus', 'walk'],
    howTo: {
      ko: '카타니아에서 기차·버스로 약 1시간 30분. 오르티자는 도보로 다닙니다.',
      en: '~1.5 hrs by train or bus from Catania; Ortigia on foot.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  agrigento: {
    modes: ['train', 'bus', 'taxi'],
    howTo: {
      ko: '팔레르모에서 기차로 약 2시간. 신전의 계곡은 시내에서 버스로 갑니다.',
      en: '~2 hrs by train from Palermo; city buses to the Valley of the Temples.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  cefalu: {
    modes: ['train', 'walk'],
    howTo: {
      ko: '팔레르모에서 기차로 약 1시간. 역에서 구시가까지 걸어서 갑니다.',
      en: '~1 hr by train from Palermo; walk from the station to the old town.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  cagliari: {
    modes: ['train', 'bus', 'tram', 'taxi', 'walk'],
    howTo: {
      ko: '공항에서 기차로 약 10분. 포에토 해변은 시내버스로, 카스텔로 지구는 엘리베이터를 이용하면 편합니다.',
      en: '~10 min train from the airport; city bus to Poetto, public lifts up to Castello.',
    },
    apps: [
      ta('trenitalia'),
    ],
  },
  alghero: {
    modes: ['bus', 'taxi', 'walk'],
    howTo: {
      ko: '공항에서 버스로 약 20분. 넵튠 동굴은 버스나 항구 보트로 갑니다.',
      en: '~20 min by bus from the airport; bus or harbor boat to Neptune\'s Grotto.',
    },
    apps: [
    ],
  },
  mantua: {
    modes: ['train', 'bus', 'walk', 'bike'],
    howTo: {
      ko: '베로나에서 기차로 약 45분. 구시가는 도보·자전거로 충분합니다.',
      en: '~45 min by train from Verona; walk or bike the compact center.',
    },
    apps: [
      ta('apam-mobile', { ko: '시내 교통 공식 앱', en: 'Official transit app' }),
      ta('trenitalia'),
    ],
  },
  vicenza: {
    modes: ['train', 'bus', 'walk'],
    howTo: {
      ko: '베네치아·베로나에서 기차로 약 45분. 빌라 라 로톤다는 버스나 도보로 갑니다.',
      en: '~45 min by train from Venice or Verona; bus or walk out to Villa La Rotonda.',
    },
    apps: [
      ta('svt-vicenza', { ko: '표 구매', en: 'Tickets' }),
      ta('trenitalia'),
    ],
  },
  ferrara: {
    modes: ['train', 'bus', 'walk', 'bike'],
    howTo: {
      ko: '볼로냐에서 기차로 약 30분. 자전거의 도시라 대여 자전거가 편합니다.',
      en: '~30 min by train from Bologna; rent a bike—it\'s Italy\'s cycling city.',
    },
    apps: [
      ta('roger', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('trenitalia'),
    ],
  },
  urbino: {
    modes: ['bus', 'taxi', 'walk'],
    howTo: {
      ko: '기차역이 없습니다. 페사로역에서 버스로 약 1시간. 구시가는 언덕길 도보입니다.',
      en: 'No railway—bus from Pesaro station (~1 hr); the old town is hilly and walkable.',
    },
    apps: [
    ],
  },
  positano: {
    modes: ['bus', 'ferry', 'taxi', 'walk'],
    howTo: {
      ko: '기차역이 없습니다. 소렌토·아말피에서 SITA 버스를 타거나, 여름에는 아말피·살레르노·카프리에서 페리로 옵니다. 마을 안은 계단길 도보입니다.',
      en: 'No railway—take the SITA bus from Sorrento or Amalfi, or summer ferries from Amalfi, Salerno and Capri. Getting around town means steps on foot.',
    },
    apps: [
    ],
  },
  dover: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '역에서 시내는 걸어서 다니고, 성은 언덕길을 걸어 오르거나 버스·택시로 갑니다. 하얀 절벽은 시내에서 걸어서 약 40분입니다.',
      en: 'Walk from the station into town; climb to the castle on foot or take a bus or taxi. The White Cliffs are about 40 min on foot from the centre.',
    },
    apps: [
      ta('trainline'),
      ta('uber'),
    ],
  },
  canterbury: {
    modes: ['train', 'bus', 'walk'],
    howTo: {
      ko: '런던 세인트판크라스에서 고속열차로 약 1시간. 구시가는 도보로 충분합니다.',
      en: '~1 hr by high-speed train from London St Pancras; the old town is walkable.',
    },
    apps: [
      ta('stagecoach-bus', { ko: '표 구매', en: 'Tickets' }),
      ta('trainline'),
    ],
  },
  windsor: {
    modes: ['train', 'bus', 'walk'],
    howTo: {
      ko: '런던 워털루 또는 패딩턴(슬라우 환승)에서 기차로 약 1시간. 역에서 성까지 걸어갑니다.',
      en: '~1 hr by train from London Waterloo or Paddington (change at Slough); walk from the station to the castle.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  salisbury: {
    modes: ['train', 'bus', 'walk'],
    howTo: {
      ko: '런던 워털루에서 기차로 약 1시간 30분. 스톤헨지는 역 앞 투어버스로 갑니다.',
      en: '~1.5 hrs by train from London Waterloo; Stonehenge tour bus from the station.',
    },
    apps: [
      ta('salisbury-reds', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('trainline'),
    ],
  },
  cotswolds: {
    modes: ['train', 'bus', 'taxi'],
    howTo: {
      ko: '모턴인마시·킹엄역까지 기차, 마을 사이는 버스가 드물어 렌터카나 투어가 편합니다.',
      en: 'Train to Moreton-in-Marsh or Kingham; buses between villages are sparse—car or tour is easiest.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  'stratford-upon-avon': {
    modes: ['train', 'bus', 'walk'],
    howTo: {
      ko: '버밍엄·런던 메릴본에서 기차로 연결. 시내는 걸어서 둘러봅니다.',
      en: 'Trains from Birmingham and London Marylebone; the town is walkable.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  'lake-district': {
    modes: ['train', 'bus', 'ferry', 'walk'],
    howTo: {
      ko: '옥슨홀름에서 윈더미어역까지 기차, 이후 555번 버스와 호수 유람선으로 다닙니다.',
      en: 'Train via Oxenholme to Windermere, then the 555 bus and lake cruises.',
    },
    apps: [
      ta('stagecoach-bus', { ko: '표 구매', en: 'Tickets' }),
      ta('trainline'),
    ],
  },
  'st-ives': {
    modes: ['train', 'bus', 'walk'],
    howTo: {
      ko: '세인트어스에서 해안선 지선 기차로 약 15분(경치 좋은 노선). 구시가는 도보입니다.',
      en: 'Scenic 15-min branch train from St Erth; the town is on foot.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  glasgow: {
    modes: ['metro', 'train', 'bus', 'taxi', 'walk'],
    howTo: {
      ko: '공항버스(500번)로 시내까지. 순환 지하철 \'서브웨이\'와 도보가 편합니다.',
      en: 'Airport Express 500 bus to the center; the circular Subway and walking cover most sights.',
    },
    apps: [
      ta('first-bus', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('trainline'),
    ],
  },
  stirling: {
    modes: ['train', 'bus', 'walk'],
    howTo: {
      ko: '에든버러·글래스고에서 기차로 약 45분. 역에서 성까지 오르막 도보.',
      en: '~45 min by train from Edinburgh or Glasgow; uphill walk to the castle.',
    },
    apps: [
      ta('first-bus', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('trainline'),
    ],
  },
  'st-andrews': {
    modes: ['train', 'bus', 'walk'],
    howTo: {
      ko: '에든버러에서 기차로 루카스역까지 간 뒤 버스로 약 10분.',
      en: 'Train from Edinburgh to Leuchars, then ~10 min by bus.',
    },
    apps: [
      ta('stagecoach-bus', { ko: '표 구매', en: 'Tickets' }),
      ta('trainline'),
    ],
  },
  inverness: {
    modes: ['train', 'bus', 'taxi', 'walk'],
    howTo: {
      ko: '에든버러·글래스고에서 기차로 약 3시간 30분. 네스호는 버스나 투어로 갑니다.',
      en: '~3.5 hrs by train from Edinburgh or Glasgow; bus or tour to Loch Ness.',
    },
    apps: [
      ta('stagecoach-bus', { ko: '표 구매', en: 'Tickets' }),
      ta('trainline'),
    ],
  },
  'fort-william': {
    modes: ['walk', 'bus', 'train', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다닙니다. 글렌 네비스·곤돌라·글렌코는 버스로, 글렌피넌은 기차(자코바이트 포함)로 갑니다.',
      en: 'Walk the town; buses go to Glen Nevis, the gondola and Glencoe, and trains (including the Jacobite) to Glenfinnan.',
    },
    apps: [
      ta('trainline'),
      ta('stagecoach-bus', { ko: '표 구매', en: 'Tickets' }),
    ],
  },
  'isle-of-skye': {
    modes: ['bus', 'ferry', 'taxi'],
    howTo: {
      ko: '인버네스·포트윌리엄에서 시티링크 버스, 또는 말레이그에서 페리. 섬 안은 렌터카가 가장 편합니다.',
      en: 'Citylink bus from Inverness or Fort William, or ferry from Mallaig; a car is best on the island.',
    },
    apps: [
      ta('stagecoach-bus', { ko: '표 구매', en: 'Tickets' }),
    ],
  },
  cardiff: {
    modes: ['train', 'bus', 'walk', 'bike'],
    howTo: {
      ko: '런던 패딩턴에서 기차로 약 2시간. 카디프 베이는 버스나 기차로 갑니다.',
      en: '~2 hrs by train from London Paddington; bus or train to Cardiff Bay.',
    },
    apps: [
      ta('cardiff-bus', { ko: '노선·실시간', en: 'Routes, live times' }),
      ta('trainline'),
    ],
  },
  conwy: {
    modes: ['train', 'bus', 'walk'],
    howTo: {
      ko: '체스터·런던에서 북웨일스 해안선 기차로 연결. 마을은 성벽 안 도보입니다.',
      en: 'North Wales coast line trains from Chester and London; the walled town is on foot.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  snowdonia: {
    modes: ['train', 'bus', 'walk'],
    howTo: {
      ko: '베투시코이드는 콘위 밸리선 기차로, 란베리스는 뱅거에서 버스로 갑니다. 스노든 셰르파 버스가 등산로를 잇습니다.',
      en: 'Conwy Valley line to Betws-y-Coed; bus from Bangor to Llanberis; Snowdon Sherpa buses link trailheads.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  llangollen: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '루아본역에서 5번 버스로 오고, 같은 버스가 수로교 근처 트레버에 섭니다. 마을은 걸어서 다닙니다.',
      en: 'Bus 5 runs from Ruabon station, also stopping at Trevor near the aqueduct; walk around town.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  tenby: {
    modes: ['train', 'bus', 'walk'],
    howTo: {
      ko: '카디프·스완지에서 기차로 연결. 구시가와 해변은 도보로 다닙니다.',
      en: 'Trains from Cardiff and Swansea; the old town and beaches are walkable.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  belfast: {
    modes: ['bus', 'train', 'taxi', 'walk'],
    howTo: {
      ko: '공항에서 에어포트 익스프레스 버스로 시내까지. 시내는 글라이더 버스와 도보.',
      en: 'Airport Express bus into the center; Glider buses and walking in town.',
    },
    apps: [
      ta('translink', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('trainline'),
    ],
  },
  'giants-causeway': {
    modes: ['bus', 'train', 'taxi'],
    howTo: {
      ko: '콜레인·포트러시까지 기차 후 402번 코즈웨이 해안 버스. 투어버스가 가장 편합니다.',
      en: 'Train to Coleraine or Portrush, then the 402 Causeway Rambler bus; tours are easiest.',
    },
    apps: [
      ta('translink', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('trainline'),
    ],
  },
  portsmouth: {
    modes: ['walk', 'bus', 'train', 'ferry'],
    howTo: {
      ko: '포츠머스 하버역에서 조선소까지 걸어갑니다. 사우스시 해안은 버스로 가거나 해안을 따라 걷습니다.',
      en: 'Walk from Portsmouth Harbour station to the dockyard; take a bus or walk the seafront to Southsea.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  penzance: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '시내는 걸어서 다닙니다. 랜즈 엔드는 1번 버스로, 세인트 마이클스 마운트는 마라지온까지 버스로 갑니다.',
      en: 'Walk around town; bus 1 runs to Land’s End, and buses go to Marazion for St Michael’s Mount.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  lincoln: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '역에서 대성당까지는 스티프 힐을 걸어 오르거나 버스를 탑니다. 업힐 지구는 걸어서 다닙니다.',
      en: 'Walk up Steep Hill from the station or take a bus; the Uphill quarter is easy on foot.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  oban: {
    modes: ['walk', 'bus', 'ferry', 'train'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 역 옆 터미널에서 멀섬행 페리가 떠납니다.',
      en: 'Walk around town; ferries to Mull leave from the terminal next to the station.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  newcastle: {
    modes: ['walk', 'metro', 'bus', 'train'],
    howTo: {
      ko: '시내는 걸어서 다니고, 타인 앤드 웨어 메트로가 공항과 해안을 잇습니다.',
      en: 'Walk the centre; the Tyne and Wear Metro runs to the airport and the coast.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  'hadrians-wall': {
    modes: ['bus', 'train', 'walk', 'taxi'],
    howTo: {
      ko: '여름엔 AD122 버스가 요새들을 잇고, 다른 때는 차나 택시가 편합니다.',
      en: 'In summer the AD122 bus links the forts; at other times a car or taxi is easiest.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  alnwick: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을은 걸어서 다니고, 해안은 버스나 차로 갑니다.',
      en: 'Walk the town; reach the coast by bus or car.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  haworth: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '마을은 걸어서 다니고, 키슬리까지 버스나 증기 철도를 탑니다.',
      en: 'Walk the village; take the bus or steam railway to Keighley.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  'peak-district': {
    modes: ['bus', 'walk', 'taxi'],
    howTo: {
      ko: '마을 사이엔 버스가 다니지만 편수가 적어 차가 편합니다.',
      en: 'Buses link the villages but are infrequent; a car is easiest.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  birmingham: {
    modes: ['walk', 'tram', 'bus', 'train'],
    howTo: {
      ko: '시내는 걸어서 다니고, 웨스트미들랜즈 메트로(트램)가 주얼리 쿼터로 갑니다.',
      en: 'Walk the centre; the West Midlands Metro tram runs to the Jewellery Quarter.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  warwick: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '시내는 걸어서 다니고, 케닐워스는 버스나 기차로 갑니다.',
      en: 'Walk the town; take a bus or train to Kenilworth.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  norwich: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '시내는 걸어서 다니고, 브로즈는 기차나 버스로 로샘까지 갑니다.',
      en: 'Walk the centre; take a train or bus to Wroxham for the Broads.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  winchester: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '시내는 걸어서 다닙니다.',
      en: 'Walk the city.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  rye: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '마을은 걸어서 다니고, 캠버 샌즈는 버스로 갑니다.',
      en: 'Walk the town; take a bus to Camber Sands.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  wells: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '시내는 걸어서 다니고, 글래스턴베리는 버스로 갑니다.',
      en: 'Walk the city; take a bus to Glastonbury.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  'jurassic-coast': {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을은 걸어서 다니고, 해안 마을 사이는 버스나 차로 이동합니다.',
      en: 'Walk the town; use buses or a car between coastal villages.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  'loch-lomond': {
    modes: ['train', 'bus', 'ferry', 'walk'],
    howTo: {
      ko: '밸로크까지 기차, 호숫가 마을은 버스나 유람선으로 잇습니다.',
      en: 'Train to Balloch; buses and boats link the lakeside villages.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  dundee: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '강변과 시내는 걸어서 다닙니다.',
      en: 'Walk the waterfront and centre.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  pitlochry: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '마을은 걸어서 다니고, 블레어 성은 기차나 버스로 갑니다.',
      en: 'Walk the town; take a train or bus to Blair Castle.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  aberdeen: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '시내는 걸어서 다니고, 올드 애버딘과 스톤헤이븐은 버스로 갑니다.',
      en: 'Walk the centre; buses run to Old Aberdeen and Stonehaven.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  speyside: {
    modes: ['bus', 'taxi', 'walk'],
    howTo: {
      ko: '증류소 사이는 버스가 드물어 택시나 투어가 편합니다. 시음한 날엔 운전하지 마세요.',
      en: 'Buses between distilleries are sparse; taxis or tours are easiest. Never drive after tastings.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  cairngorms: {
    modes: ['bus', 'walk', 'train', 'bike'],
    howTo: {
      ko: '에비모어에서 산과 호수까지 버스가 다니고, 자전거를 빌려도 좋습니다.',
      en: 'Buses run from Aviemore to the mountain and loch; bike hire is popular.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  mull: {
    modes: ['ferry', 'bus', 'walk'],
    howTo: {
      ko: '오번에서 페리로 건너고, 섬 안은 버스가 드물어 차나 투어가 편합니다.',
      en: 'Ferry from Oban; buses are sparse on the island, so a car or tour helps.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  arran: {
    modes: ['ferry', 'bus', 'walk'],
    howTo: {
      ko: '섬을 도는 버스가 선착장 시간에 맞춰 다닙니다.',
      en: 'Island buses run round the coast, timed with the ferries.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  islay: {
    modes: ['bus', 'taxi', 'walk'],
    howTo: {
      ko: '섬 버스는 드물어 택시나 투어가 편합니다.',
      en: 'Island buses are sparse; taxis or tours are easiest.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  orkney: {
    modes: ['bus', 'taxi', 'walk', 'ferry'],
    howTo: {
      ko: '본섬 유적 사이는 버스가 드물어 투어나 차가 편합니다.',
      en: 'Buses between the sites are sparse; tours or a car help.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  swansea: {
    modes: ['bus', 'walk', 'train'],
    howTo: {
      ko: '시내와 멈블스, 고워는 버스로 잇습니다.',
      en: 'Buses link the city, Mumbles and Gower.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  'brecon-beacons': {
    modes: ['bus', 'walk', 'taxi'],
    howTo: {
      ko: '국립공원 안은 버스가 드물어 차가 편합니다.',
      en: 'Buses in the park are sparse; a car is easiest.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  'hay-on-wye': {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '마을은 걸어서 다니고, 헤리퍼드역과 브레콘까지 버스가 다닙니다.',
      en: 'Walk the town; buses run to Hereford station and Brecon.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  'st-davids': {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '도시는 걸어서 다니고, 해안은 해안 버스를 탑니다.',
      en: 'Walk the city; coastal buses serve the beaches.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  aberystwyth: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '시내는 걸어서 다닙니다.',
      en: 'Walk the town.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  caernarfon: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '구시가는 걸어서 다니고, 앵글시는 버스로 갑니다.',
      en: 'Walk the old town; take buses to Anglesey.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  'strangford-lough': {
    modes: ['bus', 'ferry', 'taxi'],
    howTo: {
      ko: '호숫가 명소 사이는 버스가 드물어 차가 편하고, 스트랭포드–포타페리 사이엔 차량 페리가 다닙니다.',
      en: 'Buses between sights are sparse, so a car helps; a car ferry crosses between Strangford and Portaferry.',
    },
    apps: [
      ta('translink', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
    ],
  },
  'newcastle-mourne': {
    modes: ['bus', 'walk', 'taxi'],
    howTo: {
      ko: '마을은 걸어서 다니고, 숲 공원은 버스나 택시로 갑니다.',
      en: 'Walk the town; reach the forest parks by bus or taxi.',
    },
    apps: [
      ta('translink', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
    ],
  },
  armagh: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 나반 요새는 택시가 편합니다.',
      en: 'Walk the city; a taxi is easiest for Navan Fort.',
    },
    apps: [
      ta('translink', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
    ],
  },
  enniskillen: {
    modes: ['walk', 'bus', 'taxi', 'ferry'],
    howTo: {
      ko: '시내는 걸어서 다니고, 동굴은 차나 택시가 편합니다.',
      en: 'Walk the town; a car or taxi is easiest for the caves.',
    },
    apps: [
      ta('translink', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
    ],
  },
  derry: {
    modes: ['train', 'bus', 'walk'],
    howTo: {
      ko: '벨파스트에서 기차로 약 2시간(해안 절경 노선). 성벽 안은 도보입니다.',
      en: '~2 hrs by scenic train from Belfast; inside the walls on foot.',
    },
    apps: [
      ta('translink', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('trainline'),
    ],
  },
  fussen: {
    modes: ['train', 'bus', 'walk'],
    howTo: {
      ko: '뮌헨에서 지역열차로 약 2시간(바이에른 티켓 사용 가능). 역 앞에서 73·78번 버스로 호엔슈방가우 매표소까지 갑니다.',
      en: 'Regional train from Munich (~2 hrs, Bayern-Ticket valid); buses 73/78 from the station to the Hohenschwangau ticket center.',
    },
    apps: [
      ta('trainline'),
    ],
    tip: {
      ko: '노이슈반슈타인 성 입장권은 시간 지정제라 미리 온라인 예약하세요.',
      en: 'Neuschwanstein tickets are timed—book online in advance.',
    },
  },
  meteora: {
    modes: ['train', 'bus', 'taxi', 'walk'],
    howTo: {
      ko: '아테네·테살로니키에서 기차로 칼람바카역까지. 수도원 사이는 버스·택시·투어나 도보 트레일로 다닙니다.',
      en: 'Train to Kalambaka from Athens or Thessaloniki; bus, taxi, tour or trails between monasteries.',
    },
    apps: [
    ],
  },
  delphi: {
    modes: ['bus', 'taxi', 'walk'],
    howTo: {
      ko: '아테네 리오시온 터미널에서 KTEL 버스로 약 2시간 30분. 유적은 마을에서 걸어갑니다.',
      en: 'KTEL bus from Athens Liosion terminal (~2.5 hrs); walk from the village to the site.',
    },
    apps: [
    ],
  },
  sounion: {
    modes: ['bus', 'taxi'],
    howTo: {
      ko: '아테네 페디온 아레오스에서 KTEL 해안 버스로 약 1시간 30분. 일몰 투어도 많습니다.',
      en: 'KTEL coastal bus from Pedion Areos in Athens (~1.5 hrs); many sunset tours.',
    },
    apps: [
    ],
  },
  olympia: {
    modes: ['train', 'bus', 'taxi', 'walk'],
    howTo: {
      ko: '피르고스까지 버스 후 올림피아 지선 열차·버스로 갑니다. 유적은 마을에서 도보.',
      en: 'Bus to Pyrgos, then the local train or bus to Olympia; the site is walkable from town.',
    },
    apps: [
    ],
  },
  chania: {
    modes: ['bus', 'taxi', 'walk'],
    howTo: {
      ko: '하니아 공항·이라클리온에서 KTEL 버스. 발로스·엘라포니시는 버스·투어·렌터카로 갑니다.',
      en: 'KTEL buses from Chania airport and Heraklion; bus, tour or car to Balos and Elafonissi.',
    },
    apps: [
    ],
  },
  naxos: {
    modes: ['ferry', 'bus', 'walk'],
    howTo: {
      ko: '아테네 피레우스·산토리니·미코노스에서 페리. 섬 안은 KTEL 버스나 렌터카.',
      en: 'Ferries from Piraeus, Santorini and Mykonos; KTEL buses or a rental car on the island.',
    },
    apps: [
    ],
  },
  zakynthos: {
    modes: ['ferry', 'bus', 'taxi'],
    howTo: {
      ko: '킬리니항에서 페리 약 1시간, 또는 비행기. 나바요 해변은 보트 투어로 갑니다.',
      en: '~1 hr ferry from Kyllini or fly in; boat tours to Navagio Beach.',
    },
    apps: [
    ],
  },
  giverny: {
    modes: ['train', 'bus', 'walk'],
    howTo: {
      ko: '파리 생라자르역에서 베르농행 기차(약 50분) 후 셔틀버스로 약 15분.',
      en: 'Train from Paris Saint-Lazare to Vernon (~50 min), then a ~15 min shuttle bus.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  fontainebleau: {
    modes: ['train', 'bus', 'walk'],
    howTo: {
      ko: '파리 리옹역에서 기차로 약 40분, 역에서 궁전까지 1번 버스.',
      en: '~40 min train from Paris Gare de Lyon; bus 1 from the station to the palace.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  chartres: {
    modes: ['train', 'walk'],
    howTo: {
      ko: '파리 몽파르나스역에서 기차로 약 1시간. 역에서 대성당까지 걸어갑니다.',
      en: '~1 hr train from Paris Montparnasse; walk to the cathedral.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  lille: {
    modes: ['walk', 'metro', 'tram', 'bus'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 무인 지하철 2개 노선과 트램이 루베 등 근교로 이어집니다.',
      en: 'Walk the old town; two driverless metro lines and trams run out to Roubaix and beyond.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  nantes: {
    modes: ['walk', 'tram', 'bus'],
    howTo: {
      ko: '중심가는 걸어서 다니고 트램이 역과 시내를 잇습니다. 레 마신 드 릴은 낭트섬에 있습니다.',
      en: 'Walk the centre; trams link the station and town, and the Machines are on the Île de Nantes.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  quimper: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 콩카르노와 퐁타벤은 지역 버스로 갑니다.',
      en: 'Walk the old town; regional buses go to Concarneau and Pont-Aven.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  blois: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '시내는 걸어서 다닙니다. 샹보르·슈베르니 성은 계절 셔틀버스나 차, 자전거로 갑니다.',
      en: 'Walk the town; seasonal shuttles, cars or bikes reach Chambord and Cheverny.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  nancy: {
    modes: ['walk', 'tram', 'bus'],
    howTo: {
      ko: '광장과 구시가는 걸어서 다닙니다. 낭시파 박물관은 버스로 갑니다.',
      en: 'Walk the squares and old town; take a bus to the École de Nancy museum.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  grenoble: {
    modes: ['walk', 'tram', 'bus'],
    howTo: {
      ko: '시내는 걸어서 다니거나 트램을 탑니다.',
      en: 'Walk the centre or take the tram.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  'clermont-ferrand': {
    modes: ['walk', 'tram', 'bus'],
    howTo: {
      ko: '구시가는 걸어서 다니고 트램이 역과 시내를 잇습니다.',
      en: 'Walk the old town; the tram links the station and centre.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  'le-puy-en-velay': {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '시내는 걸어서 다닙니다. 언덕길이 가파릅니다.',
      en: 'Walk the town; the streets are steep.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  sarlat: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 라스코와 강가 마을은 대중교통이 드물어 차나 투어가 편합니다.',
      en: 'Walk the old town; Lascaux and the river villages are best by car or on a tour.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  rocamadour: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '마을은 걸어서 다니고 절벽 위아래는 엘리베이터와 경사 열차가 잇습니다. 역과 파디라크는 택시나 차로 갑니다.',
      en: 'Walk the village; lifts and an inclined railway link the levels. Take a taxi or car to the station and Padirac.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  albi: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다.',
      en: 'Walk the old town.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  'saint-jean-pied-de-port': {
    modes: ['walk', 'train', 'taxi'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 바욘에서 지역 열차로 약 1시간 20분입니다.',
      en: 'Walk the village; regional trains take about 1 hr 20 from Bayonne.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  pau: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '시내는 걸어서 다니고 역과 대로 사이는 무료 푸니쿨라를 탑니다.',
      en: 'Walk the centre; the free funicular links the station and boulevard.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  lourdes: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '성역과 시내는 걸어서 다닙니다. 가바르니는 차나 여름 버스로 갑니다.',
      en: 'Walk the sanctuary and town; Gavarnie is by car or summer bus.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  bastia: {
    modes: ['walk', 'bus', 'train', 'ferry'],
    howTo: {
      ko: '시내는 걸어서 다닙니다. 코르시카 철도가 코르테·아작시오로 이어지고 카프 코르스는 차가 편합니다.',
      en: 'Walk the town; the Corsican railway runs to Corte and Ajaccio, and Cap Corse is easiest by car.',
    },
    apps: [
    ],
  },
  corte: {
    modes: ['walk', 'train'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 코르시카 철도가 아작시오·바스티아로 이어집니다.',
      en: 'Walk the town; the Corsican railway runs to Ajaccio and Bastia.',
    },
    apps: [
    ],
  },
  metz: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '구시가는 걸어서 다니고, 굴절 버스 메틱스가 역과 시내를 잇습니다.',
      en: 'Walk the old town; the Mettis bus rapid transit links the station and the centre.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  amiens: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '중심가는 걸어서 다닙니다. 수상 정원 배 선착장도 걸어서 닿습니다.',
      en: 'Walk the centre; the floating-garden boat landing is within walking distance.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  rennes: {
    modes: ['walk', 'metro', 'bus'],
    howTo: {
      ko: '구시가는 걸어서 다니고, 무인 지하철 2개 노선이 역과 시내를 잇습니다.',
      en: 'Walk the old town; two driverless metro lines link the station and the centre.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  carnac: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을과 열석 사이는 걷거나 자전거로 다니고, 오레역과는 619번 버스가 잇습니다.',
      en: 'Walk or cycle between the village and the stones; bus 619 links Auray station.',
    },
    apps: [
    ],
  },
  orange: {
    modes: ['walk', 'train'],
    howTo: {
      ko: '시내는 걸어서 다닙니다. 아비뇽과는 기차로 15분입니다.',
      en: 'Walk around town; Avignon is 15 min by train.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  bayonne: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '구시가는 걸어서 다니고, 버스가 비아리츠·앙글레로 이어집니다.',
      en: 'Walk the old town; buses run to Biarritz and Anglet.',
    },
    apps: [
      ta('sncf'),
    ],
  },
  uzes: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 님·아비뇽과는 버스로 오가고, 퐁뒤가르는 차가 편합니다.',
      en: 'Walk the town; buses run to Nîmes and Avignon, and a car is easiest for the Pont du Gard.',
    },
    apps: [
    ],
  },
  vezelay: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 역과 주변 마을은 택시나 차로 갑니다.',
      en: 'Walk the village; use a taxi or car for the station and nearby villages.',
    },
    apps: [
    ],
  },
  reims: {
    modes: ['train', 'tram', 'walk'],
    howTo: {
      ko: '파리 동역에서 TGV로 약 45분. 시내는 트램과 도보.',
      en: '~45 min TGV from Paris Gare de l\'Est; tram and walking in town.',
    },
    apps: [
      ta('grand-reims-mobilites', { ko: '표 구매', en: 'Tickets' }),
      ta('trainline'),
    ],
  },
  tours: {
    modes: ['walk', 'tram', 'bus', 'train'],
    howTo: {
      ko: '시내는 걸어서 다니고, 트램 A선이 역과 시내를 잇습니다. 고성은 기차나 투어 버스로 갑니다.',
      en: 'Walk the centre; tram line A links the station and town. Reach the châteaux by train or tour bus.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  'saint-emilion': {
    modes: ['walk', 'train'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 역에서 마을까지 걸어서 약 20분이고, 포도밭은 차나 자전거, 투어로 다닙니다.',
      en: 'Walk the village; it is about 20 minutes on foot from the station. Visit the vineyards by car, bike or tour.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  caen: {
    modes: ['walk', 'tram', 'bus', 'train'],
    howTo: {
      ko: '시내는 걸어서 다니고, 트램이 역과 시내를 잇습니다. 메모리알은 버스로 갑니다.',
      en: 'Walk the centre; trams link the station and town, and a bus runs to the Mémorial.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  riquewihr: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 콜마르행 106번 버스는 하루 몇 편뿐이라 이웃 마을은 걷거나 차로 갑니다.',
      en: 'Walk the village; bus 106 to Colmar runs only a few times a day, so walk or drive to nearby villages.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  amboise: {
    modes: ['train', 'bus', 'walk'],
    howTo: {
      ko: '투르에서 기차로 약 20분. 고성들은 투어버스나 렌터카·자전거로 다닙니다.',
      en: '~20 min train from Tours; tour buses, cars or bikes for the châteaux.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  rouen: {
    modes: ['train', 'metro', 'bus', 'walk'],
    howTo: {
      ko: '파리 생라자르역에서 기차로 약 1시간 10분. 구시가는 도보.',
      en: '~70 min train from Paris Saint-Lazare; the old town is walkable.',
    },
    apps: [
      ta('my-astuce', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('trainline'),
    ],
  },
  honfleur: {
    modes: ['bus', 'walk'],
    howTo: {
      ko: '기차역이 없습니다. 르아브르·캉·도빌에서 버스로 갑니다.',
      en: 'No railway—buses from Le Havre, Caen or Deauville.',
    },
    apps: [
    ],
  },
  etretat: {
    modes: ['bus', 'walk'],
    howTo: {
      ko: '기차역이 없습니다. 르아브르에서 버스로 약 1시간.',
      en: 'No railway—~1 hr bus from Le Havre.',
    },
    apps: [
    ],
  },
  bayeux: {
    modes: ['train', 'bus', 'walk'],
    howTo: {
      ko: '파리 생라자르역에서 캉 경유 기차. 상륙 해변은 투어나 렌터카로 갑니다.',
      en: 'Train from Paris Saint-Lazare via Caen; tours or a car for the D-Day beaches.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  'saint-malo': {
    modes: ['train', 'bus', 'ferry', 'walk'],
    howTo: {
      ko: '파리 몽파르나스역에서 TGV로 약 2시간 30분. 디나르는 페리로 건넙니다.',
      en: '~2.5 hr TGV from Paris Montparnasse; ferry across to Dinard.',
    },
    apps: [
      ta('reseau-mat', { ko: '노선·실시간', en: 'Routes, live times' }),
      ta('trainline'),
    ],
  },
  'la-rochelle': {
    modes: ['train', 'bus', 'ferry', 'bike', 'walk'],
    howTo: {
      ko: '파리에서 TGV로 약 3시간. 구항구는 도보, 레 섬은 버스·자전거로 갑니다.',
      en: '~3 hr TGV from Paris; walk the old port, bus or bike to Île de Ré.',
    },
    apps: [
      ta('yelo', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('trainline'),
    ],
  },
  arcachon: {
    modes: ['train', 'bus', 'ferry', 'walk'],
    howTo: {
      ko: '보르도에서 기차로 약 50분. 필라 사구는 버스, 캅 페레는 페리로 갑니다.',
      en: '~50 min train from Bordeaux; bus to the Dune du Pilat, ferry to Cap Ferret.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  biarritz: {
    modes: ['train', 'bus', 'walk'],
    howTo: {
      ko: '보르도에서 기차로 약 2시간, 비아리츠역에서 버스로 시내. 생장드뤼즈까지 기차 10분.',
      en: '~2 hr train from Bordeaux, bus from Biarritz station; 10 min train to Saint-Jean-de-Luz.',
    },
    apps: [
      ta('txik-txak', { ko: '노선·실시간', en: 'Routes, live times' }),
      ta('trainline'),
    ],
  },
  olbia: {
    modes: ['bus', 'ferry', 'taxi'],
    howTo: {
      ko: '올비아 공항·항구에서 버스·렌터카로 코스타 스메랄다까지 약 30분. 라 마달레나는 팔라우항에서 페리.',
      en: 'From Olbia airport/port, ~30 min by bus or car to the Costa Smeralda; ferry from Palau to La Maddalena.',
    },
    apps: [
    ],
  },
  'cala-gonone': {
    modes: ['bus', 'ferry', 'walk'],
    howTo: {
      ko: '올비아·누오로에서 버스로 도르갈리 경유. 해변들은 항구에서 보트로 갑니다.',
      en: 'Bus via Dorgali from Olbia or Nuoro; boats from the harbour to the coves.',
    },
    apps: [
    ],
  },
  ajaccio: {
    modes: ['bus', 'train', 'ferry', 'walk'],
    howTo: {
      ko: '공항에서 버스로 약 20분. 코르시카 협궤 열차로 바스티아·코르테와 연결됩니다.',
      en: '~20 min bus from the airport; narrow-gauge train to Corte and Bastia.',
    },
    apps: [
    ],
  },
  bonifacio: {
    modes: ['bus', 'ferry', 'walk'],
    howTo: {
      ko: '피가리 공항에서 버스·택시. 사르데냐 산타 테레사행 페리가 다닙니다.',
      en: 'Bus or taxi from Figari airport; ferries to Santa Teresa in Sardinia.',
    },
    apps: [
    ],
  },
  calvi: {
    modes: ['train', 'bus', 'walk'],
    howTo: {
      ko: '칼비 공항에서 차로 약 10분. 해안 열차 \'트라미네\'가 일 루스까지 이어집니다.',
      en: '~10 min from Calvi airport; the coastal \'Tramway de Balagne\' runs to L\'Île-Rousse.',
    },
    apps: [
    ],
  },
  // —— va ——
  'vatican-city': {
    modes: ['metro', 'bus', 'walk', 'taxi'],
    howTo: {
      ko: '로마 메트로 A Ottaviano/Cipro에서 도보. 바티칸 내부는 보안 검색 후 도보만 가능.',
      en: 'Walk from Rome metro A Ottaviano/Cipro. Inside the Vatican, walking only after security.',
    },
    apps: [
      ta('trenitalia'),
      ta('free-now', { ko: '면허 택시', en: 'Licensed taxis' }),
      ta('uber', { ko: '로마에서 호출', en: 'Hail from Rome' }),
    ],
    tip: {
      ko: '성 베드로 광장 줄이 깁니다. 일찍 또는 예약 투어를 이용하세요.',
      en: 'St Peter’s queues are long—go early or book a timed entry.',
    },
  },
  // —— mt ——
  valletta: {
    modes: ['ferry', 'bus', 'taxi', 'rideshare', 'walk'],
    airportToCity: {
      ko: '인근 공항에서 버스·택시·렌터로 Valletta에 들어옵니다. 배차가 많지 않을 수 있으니 시간을 확인하세요.',
      en: 'Reach Valletta from the nearest airport by bus, taxi, or rental—check sparse schedules.',
    },
    howTo: {
      ko: 'Valletta: 페리·버스·도보를 조합합니다. 배 시간표를 먼저 확인하세요.',
      en: 'Combine ferry, bus, and walking in Valletta. Check boat timetables first.',
    },
    apps: [
      ta('tallinja', { ko: '버스 노선·실시간·교통카드', en: 'Bus routes, live times, Tallinja card' }),
      ta('bolt'),
      ta('uber'),
    ],
  },
  mdina: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    airportToCity: {
      ko: '인근 공항에서 버스·택시·렌터로 Mdina에 들어옵니다. 배차가 많지 않을 수 있으니 시간을 확인하세요.',
      en: 'Reach Mdina from the nearest airport by bus, taxi, or rental—check sparse schedules.',
    },
    howTo: {
      ko: 'Mdina: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Mdina is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
      ta('tallinja', { ko: '버스 노선·실시간·교통카드', en: 'Bus routes, live times, Tallinja card' }),
      ta('bolt'),
    ],
    tip: {
      ko: '구시가는 차가 제한되는 구간이 많습니다. 외곽 주차장·셔틀을 이용하세요.',
      en: 'Historic cores often restrict cars—use outer parking and shuttles.',
    },
  },
  gozo: {
    modes: ['ferry', 'bus', 'taxi', 'rideshare', 'walk'],
    airportToCity: {
      ko: '몰타 공항에서 버스나 택시로 치르케와 항에 가서 고조 채널 페리(약 25분)를 타거나, 발레타에서 쾌속선(약 45분)을 탑니다.',
      en: 'From Malta airport take a bus or taxi to Ċirkewwa for the Gozo Channel ferry (about 25 min), or the fast ferry from Valletta (about 45 min).',
    },
    howTo: {
      ko: '섬 안은 빅토리아 버스터미널에서 퍼지는 버스로 다니고, 해안 마을은 택시가 편합니다.',
      en: 'Buses fan out from the Victoria terminus; taxis are easier for the coastal villages.',
    },
    apps: [
      ta('tallinja', { ko: '버스 노선·실시간·교통카드', en: 'Bus routes, live times, Tallinja card' }),
      ta('bolt'),
    ],
  },
  sliema: {
    modes: ['walk', 'bus', 'ferry', 'taxi', 'rideshare'],
    howTo: {
      ko: '해안 산책로를 따라 걸어 다니고, 발레타는 페리나 버스로 오갑니다.',
      en: 'Walk the promenade; take the ferry or a bus to Valletta.',
    },
    apps: [
      ta('tallinja', { ko: '버스 노선·실시간·교통카드', en: 'Bus routes, live times, Tallinja card' }),
      ta('bolt'),
    ],
  },
  mellieha: {
    modes: ['bus', 'walk', 'taxi', 'rideshare'],
    howTo: {
      ko: '마을과 멜리하 만은 걸어서 오가고, 골든 베이·뽀빠이 마을·치르케와는 버스나 택시로 갑니다.',
      en: 'Walk between the village and the bay; take a bus or taxi to Golden Bay, Popeye Village and Ċirkewwa.',
    },
    apps: [
      ta('tallinja', { ko: '버스 노선·실시간·교통카드', en: 'Bus routes, live times, Tallinja card' }),
      ta('bolt'),
    ],
  },
  // —— gr ——
  aegina: {
    modes: ['walk', 'bus', 'taxi', 'ferry'],
    howTo: {
      ko: '항구 마을은 걸어서 다닙니다. 신전과 수도원은 항구 앞 버스나 택시로 갑니다.',
      en: 'Walk the harbour town; buses and taxis from the port go to the temple and monastery.',
    },
    apps: [
    ],
  },
  hydra: {
    modes: ['walk', 'ferry'],
    howTo: {
      ko: '섬에는 자동차가 없어 걸어 다니고, 짐은 당나귀가 나르며, 다른 해변까지는 물 택시를 탑니다.',
      en: 'There are no cars: walk, let donkeys carry the bags and take water taxis to other beaches.',
    },
    apps: [
    ],
  },
  halkidiki: {
    modes: ['bus', 'taxi', 'walk'],
    howTo: {
      ko: '반도 사이 버스가 드물어 차가 편합니다.',
      en: 'Buses between the peninsulas are sparse; a car is easiest.',
    },
    apps: [
    ],
  },
  kastoria: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내와 호숫가는 걸어서 다니고, 프레스파는 차가 필요합니다.',
      en: 'Walk the town and lakeside; you need a car for Prespa.',
    },
    apps: [
    ],
  },
  parga: {
    modes: ['walk', 'bus', 'taxi', 'ferry'],
    howTo: {
      ko: '마을은 걸어서 다니고, 해변엔 작은 배가 다닙니다.',
      en: 'Walk the town; small boats run to the beaches.',
    },
    apps: [
    ],
  },
  volos: {
    modes: ['walk', 'bus', 'taxi', 'ferry'],
    howTo: {
      ko: '볼로스 시내는 걸어서 다니고, 펠리온 마을은 버스가 드물어 차가 편합니다.',
      en: 'Walk Volos; buses to Pelion villages are sparse, so a car is easiest.',
    },
    apps: [
    ],
  },
  skiathos: {
    modes: ['bus', 'walk', 'ferry', 'taxi'],
    howTo: {
      ko: '타운에서 남쪽 해안 해변들까지 버스가 자주 다닙니다.',
      en: 'Frequent buses run from town along the south-coast beaches.',
    },
    apps: [
    ],
  },
  skopelos: {
    modes: ['bus', 'walk', 'ferry', 'taxi'],
    howTo: {
      ko: '타운에서 해변과 글로사까지 버스가 다닙니다.',
      en: 'Buses run from town to the beaches and Glossa.',
    },
    apps: [
    ],
  },
  lefkada: {
    modes: ['bus', 'walk', 'taxi', 'ferry'],
    howTo: {
      ko: '서쪽 해변엔 버스가 드물어 차나 스쿠터가 편합니다.',
      en: 'Buses to the west-coast beaches are sparse; a car or scooter is easiest.',
    },
    apps: [
    ],
  },
  patras: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 리오 다리는 시내버스로 갑니다.',
      en: 'Walk the centre; city buses go to the Rio bridge.',
    },
    apps: [
    ],
  },
  spetses: {
    modes: ['walk', 'bus', 'taxi', 'ferry'],
    howTo: {
      ko: '마을은 걸어서 다니고, 해변엔 작은 버스·수상택시가 다닙니다.',
      en: 'Walk the town; small buses and water taxis run to the beaches.',
    },
    apps: [
    ],
  },
  pylos: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을은 걸어서 다니고, 해변과 유적은 차가 편합니다.',
      en: 'Walk the town; a car is easiest for the beach and sites.',
    },
    apps: [
    ],
  },
  lesbos: {
    modes: ['bus', 'walk', 'taxi'],
    howTo: {
      ko: '섬이 커서 마을 사이 버스가 드물어 차가 편합니다.',
      en: 'The island is large and buses between villages are sparse; a car is easiest.',
    },
    apps: [
    ],
  },
  chios: {
    modes: ['bus', 'walk', 'taxi'],
    howTo: {
      ko: '매스틱 마을엔 버스가 하루 몇 편이라 차가 편합니다.',
      en: 'Buses to the mastic villages run a few times a day; a car is easiest.',
    },
    apps: [
    ],
  },
  syros: {
    modes: ['walk', 'bus', 'taxi', 'ferry'],
    howTo: {
      ko: '에르무폴리는 걸어서 다니고, 아노 시로스는 버스나 계단으로 오릅니다.',
      en: 'Walk Ermoupoli; take the bus or the steps up to Ano Syros.',
    },
    apps: [
    ],
  },
  tinos: {
    modes: ['walk', 'bus', 'taxi', 'ferry'],
    howTo: {
      ko: '마을 사이 버스가 드물어 차나 스쿠터가 편합니다.',
      en: 'Buses between villages are sparse; a car or scooter is easiest.',
    },
    apps: [
    ],
  },
  folegandros: {
    modes: ['walk', 'bus', 'ferry', 'taxi'],
    howTo: {
      ko: '항구·초라·아노 메리아를 작은 버스가 잇습니다.',
      en: 'A small bus links the port, Chora and Ano Meria.',
    },
    apps: [
    ],
  },
  amorgos: {
    modes: ['bus', 'walk', 'ferry', 'taxi'],
    howTo: {
      ko: '항구·초라·수도원·에길리를 버스가 잇습니다.',
      en: 'Buses link the ports, Chora, the monastery and Aegiali.',
    },
    apps: [
    ],
  },
  athens: {
    modes: ['metro', 'tram', 'bus', 'train', 'ferry', 'rideshare', 'taxi', 'walk'],
    airportToCity: {
      ko: '메트로 3호선 또는 X95 버스. 택시는 미터요금.',
      en: 'Metro line 3 or bus X95; metered taxis.',
    },
    howTo: {
      ko: 'Ath.ena 티켓. 메트로로 명소 이동. 페리 터미널(피레우스)은 메트로 연결.',
      en: 'Ath.ena tickets. Metro to sights; Piraeus ferries link by metro.',
    },
    apps: [
      ta('oasa', { ko: '노선·실시간', en: 'Routes, live times' }),
      ta('citymapper'),
      ta('bolt'),
      ta('uber'),
    ],
    tip: {
      ko: '섬 일정은 Blue Star 등 페리 예약을 먼저 하세요.',
      en: 'For islands, book ferries (e.g. Blue Star) first.',
    },
  },
  santorini: {
    modes: ['ferry', 'bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Santorini: 페리·버스·도보를 조합합니다. 배 시간표를 먼저 확인하세요.',
      en: 'Combine ferry, bus, and walking in Santorini. Check boat timetables first.',
    },
    apps: [
      ta('uber'),
    ],
  },
  heraklion: {
    modes: ['ferry', 'bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Heraklion: 페리·버스·도보를 조합합니다. 배 시간표를 먼저 확인하세요.',
      en: 'Combine ferry, bus, and walking in Heraklion. Check boat timetables first.',
    },
    apps: [
      ta('free-now', { ko: '면허 택시', en: 'Licensed taxis' }),
    ],
  },
  mykonos: {
    modes: ['ferry', 'bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Mykonos: 페리·버스·도보를 조합합니다. 배 시간표를 먼저 확인하세요.',
      en: 'Combine ferry, bus, and walking in Mykonos. Check boat timetables first.',
    },
    apps: [
      ta('uber'),
    ],
  },
  rhodes: {
    modes: ['ferry', 'bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Rhodes: 페리·버스·도보를 조합합니다. 배 시간표를 먼저 확인하세요.',
      en: 'Combine ferry, bus, and walking in Rhodes. Check boat timetables first.',
    },
    apps: [
    ],
  },
  kalamata: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '구시가와 해변은 걷거나 시내버스로 다닙니다. 메세니·미스트라스·마니는 차나 택시가 편합니다.',
      en: 'Walk or take the city bus between the old town and the beach; a car or taxi is easiest for Messene, Mystras and the Mani.',
    },
    apps: [
    ],
  },
  monemvasia: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '성 안은 걸어서만 다닙니다. 여름엔 예피라와 성문 사이에 작은 셔틀이 다닙니다.',
      en: 'Inside the walls you go on foot; in summer a small shuttle runs between Gefyra and the gate.',
    },
    apps: [
    ],
  },
  kavala: {
    modes: ['walk', 'bus', 'ferry', 'taxi'],
    howTo: {
      ko: '구시가와 항구는 걸어서 다닙니다. 필리피는 시외버스로, 타소스는 배로 갑니다.',
      en: 'Walk the old town and harbour; take the regional bus to Philippi and the ferry to Thasos.',
    },
    apps: [
    ],
  },
  ioannina: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '구시가와 호숫가는 걸어서 다닙니다. 페라마 동굴은 시내버스로, 자고리는 차나 투어로 갑니다.',
      en: 'Walk the old town and the lakefront; city buses reach Perama Cave, and Zagori needs a car or tour.',
    },
    apps: [
    ],
  },
  kefalonia: {
    modes: ['bus', 'ferry', 'taxi', 'walk'],
    howTo: {
      ko: '섬이 넓고 버스가 적어 차를 빌리는 편이 편합니다. 아르고스톨리 시내는 걸어서 다닙니다.',
      en: 'The island is big and buses are few, so a hire car is easiest; walk around Argostoli.',
    },
    apps: [
    ],
  },
  paros: {
    modes: ['bus', 'ferry', 'taxi', 'walk'],
    howTo: {
      ko: 'KTEL 버스가 파리키아·나우사·레프케스를 잇습니다. 마을 안은 걸어서 다닙니다.',
      en: 'KTEL buses link Parikia, Naousa and Lefkes; walk within the villages.',
    },
    apps: [
    ],
  },
  milos: {
    modes: ['bus', 'ferry', 'taxi', 'walk'],
    howTo: {
      ko: '여름엔 아다마스에서 플라카·폴로니아·사라키니코로 버스가 다닙니다. 클레프티코는 보트 투어로만 갑니다.',
      en: 'In summer buses run from Adamas to Plaka, Pollonia and Sarakiniko; Kleftiko is by boat tour only.',
    },
    apps: [
    ],
  },
  rethymno: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 이라클리온·하니아는 KTEL 버스가 자주 다닙니다.',
      en: 'Walk the old town; KTEL buses run often to Heraklion and Chania.',
    },
    apps: [
    ],
  },
  'agios-nikolaos': {
    modes: ['walk', 'bus', 'ferry', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다닙니다. 엘룬다·플라카·크리차는 KTEL 버스로, 스피날롱가는 배로 갑니다.',
      en: 'Walk around town; KTEL buses reach Elounda, Plaka and Kritsa, and boats go to Spinalonga.',
    },
    apps: [
    ],
  },
  symi: {
    modes: ['walk', 'bus', 'ferry', 'taxi'],
    howTo: {
      ko: '얄로스와 호리오는 걸어서 다닙니다. 파노르미티스는 버스나 택시로, 작은 해변들은 보트 택시로 갑니다.',
      en: 'Walk between Gialos and Chorio; take the bus or a taxi to Panormitis and water taxis to the small beaches.',
    },
    apps: [
    ],
  },
  kos: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걷거나 자전거로 다니기 좋습니다. 아스클레피온과 지아, 해변은 KTEL 버스로 갑니다.',
      en: 'The town is flat and easy on foot or by bike; KTEL buses reach the Asklepieion, Zia and the beaches.',
    },
    apps: [
    ],
  },
  patmos: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '스칼라와 호라 사이엔 버스와 택시가 다니고, 옛 돌길로 걸어 올라갈 수도 있습니다.',
      en: 'Buses and taxis link Skala and Chora, or walk up the old stone path.',
    },
    apps: [
    ],
  },
  thessaloniki: {
    modes: ['metro', 'bus', 'tram', 'train', 'rideshare', 'taxi', 'walk'],
    howTo: {
      ko: 'Thessaloniki: 메트로·트램·버스로 주요 지역을 이동합니다. 교통권·앱 티켓을 쓰세요.',
      en: 'In Thessaloniki, metro/tram/bus cover main areas—use a city pass or app tickets.',
    },
    apps: [
      ta('oasth', { ko: '노선·실시간', en: 'Routes, live times' }),
      ta('uber'),
    ],
  },
  corfu: {
    modes: ['ferry', 'bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Corfu: 페리·버스·도보를 조합합니다. 배 시간표를 먼저 확인하세요.',
      en: 'Combine ferry, bus, and walking in Corfu. Check boat timetables first.',
    },
    apps: [
      ta('uber'),
    ],
  },
  nafplio: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Nafplio: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Nafplio is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
      ta('uber'),
    ],
  },
  // —— cy ——
  nicosia: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    airportToCity: {
      ko: '인근 공항에서 버스·택시·렌터로 Nicosia에 들어옵니다. 배차가 많지 않을 수 있으니 시간을 확인하세요.',
      en: 'Reach Nicosia from the nearest airport by bus, taxi, or rental—check sparse schedules.',
    },
    howTo: {
      ko: 'Nicosia: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Nicosia is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
      ta('cyprus-bus', { ko: '노선·실시간', en: 'Routes, live times' }),
      ta('bolt', { ko: '우버 없음', en: 'No Uber' }),
    ],
  },
  limassol: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    airportToCity: {
      ko: '인근 공항에서 버스·택시·렌터로 Limassol에 들어옵니다. 배차가 많지 않을 수 있으니 시간을 확인하세요.',
      en: 'Reach Limassol from the nearest airport by bus, taxi, or rental—check sparse schedules.',
    },
    howTo: {
      ko: 'Limassol: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Limassol is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
      ta('cyprus-bus', { ko: '노선·실시간', en: 'Routes, live times' }),
      ta('bolt', { ko: '우버 없음', en: 'No Uber' }),
    ],
  },
  paphos: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    airportToCity: {
      ko: '인근 공항에서 버스·택시·렌터로 Paphos에 들어옵니다. 배차가 많지 않을 수 있으니 시간을 확인하세요.',
      en: 'Reach Paphos from the nearest airport by bus, taxi, or rental—check sparse schedules.',
    },
    howTo: {
      ko: 'Paphos: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Paphos is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
      ta('cyprus-bus', { ko: '노선·실시간', en: 'Routes, live times' }),
      ta('bolt', { ko: '우버 없음', en: 'No Uber' }),
    ],
  },
  'ayia-napa': {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    airportToCity: {
      ko: '인근 공항에서 버스·택시·렌터로 Ayia Napa에 들어옵니다. 배차가 많지 않을 수 있으니 시간을 확인하세요.',
      en: 'Reach Ayia Napa from the nearest airport by bus, taxi, or rental—check sparse schedules.',
    },
    howTo: {
      ko: 'Ayia Napa: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Ayia Napa is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
      ta('cyprus-bus', { ko: '노선·실시간', en: 'Routes, live times' }),
      ta('bolt', { ko: '우버 없음', en: 'No Uber' }),
    ],
  },
  larnaca: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 공항과 근교는 버스나 택시를 탑니다. 근교 유적은 차가 편합니다.',
      en: 'Walk the town; take a bus or taxi to the airport and nearby sights. A car is easiest for the outlying sites.',
    },
    apps: [
    ],
  },
  troodos: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '버스가 드물어 산길은 렌터카가 가장 편합니다. 마을 안은 걸어서 다닙니다.',
      en: 'Buses are sparse, so a rental car is easiest in the mountains; walk within the villages.',
    },
    apps: [
    ],
  },
  polis: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내와 항구는 걸어서 다니고, 아카마스 쪽은 버스나 택시, 차로 갑니다.',
      en: 'Walk the town and harbour; reach Akamas by bus, taxi or car.',
    },
    apps: [
    ],
  },
  // —— dk ——
  helsingor: {
    modes: ['walk', 'bus', 'bike', 'taxi'],
    howTo: {
      ko: '시내와 성은 걸어서 다닙니다.',
      en: 'Walk the town and castle.',
    },
    apps: [
      ta('rejsebillet', { ko: '전국 버스·기차 표', en: 'Bus and train tickets nationwide' }),
      ta('dsb'),
    ],
  },
  koge: {
    modes: ['walk', 'bus', 'bike', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 스테운스 클린트는 버스나 차로 갑니다.',
      en: 'Walk the town; reach Stevns Klint by bus or car.',
    },
    apps: [
      ta('rejsebillet', { ko: '전국 버스·기차 표', en: 'Bus and train tickets nationwide' }),
      ta('dsb'),
    ],
  },
  soro: {
    modes: ['walk', 'bus', 'bike', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 트렐레보르는 버스나 차로 갑니다.',
      en: 'Walk the town; reach Trelleborg by bus or car.',
    },
    apps: [
      ta('rejsebillet', { ko: '전국 버스·기차 표', en: 'Bus and train tickets nationwide' }),
      ta('dsb'),
    ],
  },
  mon: {
    modes: ['bus', 'bike', 'taxi', 'walk'],
    howTo: {
      ko: '섬 안은 버스가 드물어 차나 자전거가 편합니다.',
      en: 'Buses are sparse on the island; a car or bike is easier.',
    },
    apps: [
      ta('rejsebillet', { ko: '전국 버스·기차 표', en: 'Bus and train tickets nationwide' }),
      ta('dsb'),
    ],
  },
  kolding: {
    modes: ['walk', 'bus', 'bike', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 트라폴트는 버스로 갑니다.',
      en: 'Walk the centre; take the bus to Trapholt.',
    },
    apps: [
      ta('rejsebillet', { ko: '전국 버스·기차 표', en: 'Bus and train tickets nationwide' }),
      ta('dsb'),
    ],
  },
  esbjerg: {
    modes: ['walk', 'bus', 'bike', 'taxi', 'ferry'],
    howTo: {
      ko: '시내는 버스로, 파뇌는 배와 자전거로 다닙니다.',
      en: 'Buses in town; ferry and bike on Fanø.',
    },
    apps: [
      ta('rejsebillet', { ko: '전국 버스·기차 표', en: 'Bus and train tickets nationwide' }),
      ta('dsb'),
    ],
  },
  sonderborg: {
    modes: ['walk', 'bus', 'bike', 'taxi'],
    howTo: {
      ko: '시내와 뒤뵐은 걸어서나 버스로 갑니다.',
      en: 'Walk or bus around town and to Dybbøl.',
    },
    apps: [
      ta('rejsebillet', { ko: '전국 버스·기차 표', en: 'Bus and train tickets nationwide' }),
      ta('dsb'),
    ],
  },
  svendborg: {
    modes: ['walk', 'bus', 'bike', 'taxi', 'ferry'],
    howTo: {
      ko: '시내는 걸어서, 타싱에섬은 버스나 자전거로 다리를 건넙니다.',
      en: 'Walk the town; cross to Tåsinge by bus or bike.',
    },
    apps: [
      ta('rejsebillet', { ko: '전국 버스·기차 표', en: 'Bus and train tickets nationwide' }),
      ta('dsb'),
    ],
  },
  aeroskobing: {
    modes: ['walk', 'bus', 'bike', 'ferry'],
    howTo: {
      ko: '마을은 걸어서, 섬 안은 무료 버스나 자전거로 다닙니다.',
      en: 'Walk the town; use the free island buses or a bike.',
    },
    apps: [
      ta('rejsebillet', { ko: '전국 버스·기차 표', en: 'Bus and train tickets nationwide' }),
      ta('dsb'),
    ],
  },
  randers: {
    modes: ['walk', 'bus', 'bike', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다닙니다.',
      en: 'Walk the town.',
    },
    apps: [
      ta('rejsebillet', { ko: '전국 버스·기차 표', en: 'Bus and train tickets nationwide' }),
      ta('dsb'),
    ],
  },
  silkeborg: {
    modes: ['walk', 'bus', 'bike', 'taxi', 'ferry'],
    howTo: {
      ko: '시내는 걸어서, 힘멜비에르게트는 여름 배나 버스로 갑니다.',
      en: 'Walk the town; reach Himmelbjerget by summer boat or bus.',
    },
    apps: [
      ta('rejsebillet', { ko: '전국 버스·기차 표', en: 'Bus and train tickets nationwide' }),
      ta('dsb'),
    ],
  },
  viborg: {
    modes: ['walk', 'bus', 'bike', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다닙니다.',
      en: 'Walk the town.',
    },
    apps: [
      ta('rejsebillet', { ko: '전국 버스·기차 표', en: 'Bus and train tickets nationwide' }),
      ta('dsb'),
    ],
  },
  ebeltoft: {
    modes: ['walk', 'bus', 'bike', 'taxi'],
    howTo: {
      ko: '마을은 걸어서, 국립공원은 차나 자전거로 갑니다.',
      en: 'Walk the town; reach the national park by car or bike.',
    },
    apps: [
      ta('rejsebillet', { ko: '전국 버스·기차 표', en: 'Bus and train tickets nationwide' }),
      ta('dsb'),
    ],
  },
  frederikshavn: {
    modes: ['walk', 'bus', 'bike', 'taxi', 'ferry'],
    howTo: {
      ko: '시내는 걸어서, 방스보는 버스나 자전거로 갑니다.',
      en: 'Walk the town; reach Bangsbo by bus or bike.',
    },
    apps: [
      ta('rejsebillet', { ko: '전국 버스·기차 표', en: 'Bus and train tickets nationwide' }),
      ta('dsb'),
    ],
  },
  hirtshals: {
    modes: ['walk', 'bus', 'bike', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 루비에르 크누데는 차나 버스로 갑니다.',
      en: 'Walk the town; reach Rubjerg Knude by car or bus.',
    },
    apps: [
      ta('rejsebillet', { ko: '전국 버스·기차 표', en: 'Bus and train tickets nationwide' }),
      ta('dsb'),
    ],
  },
  thisted: {
    modes: ['bus', 'bike', 'taxi', 'walk'],
    howTo: {
      ko: '해안 마을은 버스가 드물어 차나 자전거가 편합니다.',
      en: 'Buses to the coast are sparse; a car or bike is easier.',
    },
    apps: [
      ta('rejsebillet', { ko: '전국 버스·기차 표', en: 'Bus and train tickets nationwide' }),
      ta('dsb'),
    ],
  },
  copenhagen: {
    modes: ['metro', 'bus', 'train', 'bike', 'rideshare', 'taxi', 'walk'],
    airportToCity: {
      ko: '메트로 M2로 시내 약 15분.',
      en: 'Metro M2 to the city ~15 min.',
    },
    howTo: {
      ko: 'Rejsekort·city pass. 메트로·S-tog·버스. 자전거 인프라가 매우 좋습니다.',
      en: 'Rejsekort/city pass. Metro, S-tog, buses; outstanding bike infrastructure.',
    },
    apps: [
      ta('rejsebillet', { ko: '전국 버스·기차·메트로 표', en: 'Bus, train and metro tickets nationwide' }),
      ta('dsb'),
      ta('citymapper'),
      ta('bolt'),
      ta('uber'),
    ],
  },
  aarhus: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Aarhus: 기차역·시내버스로 접근합니다. 구시가·명소는 도보·짧은 택시.',
      en: 'Reach Aarhus by rail and local buses; walk or take short taxis for sights.',
    },
    apps: [
      ta('midttrafik-live', { ko: '노선·실시간', en: 'Routes, live times' }),
      ta('rejsebillet', { ko: '전국 버스·기차·메트로 표', en: 'Bus, train and metro tickets nationwide' }),
      ta('dsb'),
      ta('bolt'),
    ],
  },
  odense: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Odense: 기차역·시내버스로 접근합니다. 구시가·명소는 도보·짧은 택시.',
      en: 'Reach Odense by rail and local buses; walk or take short taxis for sights.',
    },
    apps: [
      ta('rejsebillet', { ko: '전국 버스·기차·메트로 표', en: 'Bus, train and metro tickets nationwide' }),
      ta('dsb'),
    ],
  },
  aalborg: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Aalborg: 기차역·시내버스로 접근합니다. 구시가·명소는 도보·짧은 택시.',
      en: 'Reach Aalborg by rail and local buses; walk or take short taxis for sights.',
    },
    apps: [
      ta('rejsebillet', { ko: '전국 버스·기차·메트로 표', en: 'Bus, train and metro tickets nationwide' }),
      ta('dsb'),
    ],
  },
  roskilde: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Roskilde: 기차역·시내버스로 접근합니다. 구시가·명소는 도보·짧은 택시.',
      en: 'Reach Roskilde by rail and local buses; walk or take short taxis for sights.',
    },
    apps: [
      ta('rejsebillet', { ko: '전국 버스·기차·메트로 표', en: 'Bus, train and metro tickets nationwide' }),
      ta('dsb'),
    ],
  },
  skagen: {
    modes: ['bus', 'train', 'walk'],
    howTo: {
      ko: '시내는 걸어서 다니고, 그레넨까지 버스나 자전거로 갑니다. 올보르에서 프레데릭스하운을 거쳐 기차로 옵니다.',
      en: 'Walk around town and take a bus or bike to Grenen; trains come from Aalborg via Frederikshavn.',
    },
    apps: [
      ta('rejsebillet', { ko: '전국 버스·기차·메트로 표', en: 'Bus, train and metro tickets nationwide' }),
      ta('dsb'),
    ],
  },
  ribe: {
    modes: ['train', 'walk'],
    howTo: {
      ko: '옛 시가는 작아서 걸어서 다닙니다. 기차역이 시내 바로 옆입니다.',
      en: 'The old town is small enough to walk; the station is right by the centre.',
    },
    apps: [
      ta('rejsebillet', { ko: '전국 버스·기차·메트로 표', en: 'Bus, train and metro tickets nationwide' }),
      ta('dsb'),
    ],
  },
  billund: {
    modes: ['bus', 'walk'],
    howTo: {
      ko: '철도가 없어 바일레·오르후스에서 버스로 옵니다. 공항과 레고랜드가 걸어서 닿는 거리입니다.',
      en: 'There is no railway; buses come from Vejle and Aarhus. The airport and Legoland are within walking distance.',
    },
    apps: [
      ta('rejsebillet', { ko: '전국 버스·기차·메트로 표', en: 'Bus, train and metro tickets nationwide' }),
      ta('dsb'),
    ],
  },
  bornholm: {
    modes: ['bus', 'walk'],
    howTo: {
      ko: '섬 버스가 뢴네와 마을들을 잇고, 자전거 길이 잘 돼 있습니다.',
      en: 'Island buses link Rønne with the villages, and there are good cycle paths.',
    },
    apps: [
      ta('rejsebillet', { ko: '전국 버스·기차·메트로 표', en: 'Bus, train and metro tickets nationwide' }),
      ta('dsb'),
    ],
  },
  // —— se ——
  sigtuna: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 스코클로스터는 차나 여름 유람선으로 갑니다.',
      en: 'Walk the town; reach Skokloster by car or summer boat.',
    },
    apps: [
    ],
  },
  vaxholm: {
    modes: ['walk', 'ferry', 'bus'],
    howTo: {
      ko: '섬 사이는 군도 배(박스홀름스볼라게트)로 다니고, 마을 안은 걸어서 다닙니다.',
      en: 'Archipelago boats (Waxholmsbolaget) link the islands; walk within each village.',
    },
    apps: [
    ],
  },
  orebro: {
    modes: ['walk', 'bus', 'bike'],
    howTo: {
      ko: '시내는 걸어서 다니고, 바드쾨핑은 강변 공원을 따라 걷습니다.',
      en: 'Walk the centre; follow the riverside park to Wadköping.',
    },
    apps: [
    ],
  },
  vasteras: {
    modes: ['walk', 'bus', 'bike'],
    howTo: {
      ko: '시내는 걸어서 다니고, 아눈스회그와 발비는 버스로 갑니다.',
      en: 'Walk the centre; take a bus to Anundshög and Vallby.',
    },
    apps: [
    ],
  },
  vadstena: {
    modes: ['walk', 'bus', 'bike'],
    howTo: {
      ko: '시내는 걸어서 다니고, 뢰크와 알바스트라는 차나 자전거로 갑니다.',
      en: 'Walk the town; reach Rök and Alvastra by car or bike.',
    },
    apps: [
    ],
  },
  linkoping: {
    modes: ['walk', 'bus', 'bike'],
    howTo: {
      ko: '시내는 걸어서 다니고, 공군 박물관과 베리 갑문은 버스로 갑니다.',
      en: 'Walk the centre; take a bus to the Air Force Museum and Berg locks.',
    },
    apps: [
    ],
  },
  jonkoping: {
    modes: ['walk', 'bus', 'ferry'],
    howTo: {
      ko: '시내는 걸어서 다니고, 그렌나는 버스, 비싱쇠는 배를 탑니다.',
      en: 'Walk the centre; bus to Gränna and ferry to Visingsö.',
    },
    apps: [
    ],
  },
  vaxjo: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 유리 공방 마을은 차나 지역 버스로 갑니다.',
      en: 'Walk the centre; reach the glass villages by car or regional bus.',
    },
    apps: [
    ],
  },
  helsingborg: {
    modes: ['walk', 'bus', 'ferry', 'bike'],
    howTo: {
      ko: '시내는 걸어서 다니고, 소피에로와 쿨라베리는 버스로 갑니다.',
      en: 'Walk the centre; take buses to Sofiero and Kullaberg.',
    },
    apps: [
    ],
  },
  simrishamn: {
    modes: ['bus', 'bike', 'taxi'],
    howTo: {
      ko: '시골 명소 사이는 차나 자전거가 편하고, 여름엔 지역 버스도 다닙니다.',
      en: 'A car or bike is easiest between the countryside sights; regional buses help in summer.',
    },
    apps: [
    ],
  },
  smogen: {
    modes: ['bus', 'walk', 'ferry'],
    howTo: {
      ko: '해안 마을 사이는 차가 편하고, 지역 버스는 환승이 많습니다.',
      en: 'A car is easiest between the coastal villages; regional buses need changes.',
    },
    apps: [
    ],
  },
  karlstad: {
    modes: ['walk', 'bus', 'bike'],
    howTo: {
      ko: '시내는 걸어서 다니고, 뗏목 체험은 업체 출발지까지 차로 갑니다.',
      en: 'Walk the centre; drive to the rafting operator’s base.',
    },
    apps: [
    ],
  },
  mora: {
    modes: ['walk', 'bus', 'bike'],
    howTo: {
      ko: '마을 사이는 기차·버스로 다니고, 호숫가는 자전거가 좋습니다.',
      en: 'Trains and buses link the villages; cycle around the lake.',
    },
    apps: [
    ],
  },
  gavle: {
    modes: ['walk', 'bus', 'bike'],
    howTo: {
      ko: '시내는 걸어서 다닙니다.',
      en: 'Walk the centre.',
    },
    apps: [
    ],
  },
  umea: {
    modes: ['walk', 'bus', 'bike'],
    howTo: {
      ko: '시내는 걸어서 다니고, 홀름순드 항구와 공항은 버스로 갑니다.',
      en: 'Walk the centre; buses go to Holmsund port and the airport.',
    },
    apps: [
    ],
  },
  jokkmokk: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을은 걸어서 다니고, 라포니아는 여름 버스나 차로 갑니다.',
      en: 'Walk the village; reach Laponia by summer bus or car.',
    },
    apps: [
    ],
  },
  nykoping: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다닙니다. 스카브스타 공항까지는 버스로 약 10분입니다.',
      en: 'Walk the centre; Skavsta airport is about 10 min by bus.',
    },
    apps: [
    ],
  },
  mariefred: {
    modes: ['walk', 'bus', 'ferry'],
    howTo: {
      ko: '마을과 성은 걸어서 다닙니다.',
      en: 'Walk the village and the castle.',
    },
    apps: [
    ],
  },
  norrkoping: {
    modes: ['walk', 'tram', 'bus'],
    howTo: {
      ko: '시내는 걸어서 다니고 트램도 있습니다. 콜모르덴은 버스로 약 30분입니다.',
      en: 'Walk or take the tram; Kolmården is about 30 min by bus.',
    },
    apps: [
    ],
  },
  kristianstad: {
    modes: ['walk', 'bus', 'bike'],
    howTo: {
      ko: '시내는 걸어서 다닙니다.',
      en: 'Walk the centre.',
    },
    apps: [
    ],
  },
  halmstad: {
    modes: ['walk', 'bus', 'bike'],
    howTo: {
      ko: '시내는 걸어서 다니고, 튈뢰산드는 버스로 갑니다.',
      en: 'Walk the centre; take the bus to Tylösand.',
    },
    apps: [
    ],
  },
  falkenberg: {
    modes: ['walk', 'bus', 'bike'],
    howTo: {
      ko: '시내와 해변은 걸어서나 자전거로 다닙니다.',
      en: 'Walk or cycle between the town and the beach.',
    },
    apps: [
    ],
  },
  varberg: {
    modes: ['walk', 'bus', 'bike'],
    howTo: {
      ko: '시내와 요새, 해변은 걸어서 다닙니다.',
      en: 'Walk between the town, the fortress and the beaches.',
    },
    apps: [
    ],
  },
  boras: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 동물원은 버스로 갑니다.',
      en: 'Walk the centre; take a bus to the zoo.',
    },
    apps: [
    ],
  },
  trollhattan: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '폭포와 갑문은 걸어서 다닙니다.',
      en: 'Walk to the falls and locks.',
    },
    apps: [
    ],
  },
  marstrand: {
    modes: ['walk', 'ferry'],
    howTo: {
      ko: '섬은 걸어서 다닙니다. 자동차는 다니지 않습니다.',
      en: 'Walk the island; there are no cars.',
    },
    apps: [
    ],
  },
  solvesborg: {
    modes: ['walk', 'bus', 'bike'],
    howTo: {
      ko: '시내는 걸어서 다니고, 헬레비크는 버스로 약 15분입니다.',
      en: 'Walk the town; Hällevik is about 15 min by bus.',
    },
    apps: [
    ],
  },
  ostersund: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 얌틀리와 프뢰쇠섬은 버스로 갑니다.',
      en: 'Walk the centre; buses reach Jamtli and Frösön.',
    },
    apps: [
    ],
  },
  sundsvall: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 언덕은 버스나 걸어서 오릅니다.',
      en: 'Walk the centre; walk or bus up the hill.',
    },
    apps: [
    ],
  },
  skelleftea: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내와 본스탄은 걸어서 다닙니다.',
      en: 'Walk between the centre and Bonnstan.',
    },
    apps: [
    ],
  },
  trosa: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을은 걸어서 다닙니다.',
      en: 'Walk the town.',
    },
    apps: [
    ],
  },
  soderkoping: {
    modes: ['walk', 'bus', 'bike'],
    howTo: {
      ko: '마을과 운하는 걸어서 다닙니다.',
      en: 'Walk the town and the canal.',
    },
    apps: [
    ],
  },
  motala: {
    modes: ['walk', 'bus', 'bike'],
    howTo: {
      ko: '시내와 운하는 걸어서나 자전거로 다닙니다.',
      en: 'Walk or cycle the town and canal.',
    },
    apps: [
    ],
  },
  eksjo: {
    modes: ['walk', 'bike', 'taxi'],
    howTo: {
      ko: '옛 마을은 걸어서 다니고, 협곡까진 차나 자전거로 갑니다.',
      en: 'Walk the old town; drive or cycle to the ravine.',
    },
    apps: [
    ],
  },
  borgholm: {
    modes: ['walk', 'bus', 'bike'],
    howTo: {
      ko: '마을은 걸어서 다니고, 섬은 버스나 자전거로 돕니다.',
      en: 'Walk the town; tour the island by bus or bike.',
    },
    apps: [
    ],
  },
  bastad: {
    modes: ['walk', 'bus', 'bike'],
    howTo: {
      ko: '마을은 걸어서 다니고, 호브스 할라르는 차나 자전거로 갑니다.',
      en: 'Walk the village; drive or cycle to Hovs hallar.',
    },
    apps: [
    ],
  },
  lidkoping: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 레쾨 성은 여름 버스로 갑니다.',
      en: 'Walk the centre; summer buses run to Läckö.',
    },
    apps: [
    ],
  },
  kungalv: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '요새와 옛 거리는 걸어서 다닙니다.',
      en: 'Walk to the fortress and old street.',
    },
    apps: [
    ],
  },
  stromstad: {
    modes: ['walk', 'ferry', 'bike'],
    howTo: {
      ko: '시내는 걸어서 다니고, 섬엔 배로 갑니다.',
      en: 'Walk the town; take the boat to the islands.',
    },
    apps: [
    ],
  },
  sunne: {
    modes: ['walk', 'bike', 'taxi'],
    howTo: {
      ko: '마을은 걸어서 다니고, 모르바카와 정원은 차나 자전거로 갑니다.',
      en: 'Walk the village; drive or cycle to Mårbacka and the gardens.',
    },
    apps: [
    ],
  },
  sala: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 은광은 시내에서 걸어서 약 30분입니다.',
      en: 'Walk the town; the mine is about 30 min on foot from the centre.',
    },
    apps: [
    ],
  },
  hudiksvall: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 델스보는 차나 버스로 약 30분입니다.',
      en: 'Walk the town; Delsbo is about 30 min by car or bus.',
    },
    apps: [
    ],
  },
  ornskoldsvik: {
    modes: ['walk', 'bus', 'ferry'],
    howTo: {
      ko: '시내는 걸어서 다니고, 섬엔 여름 배로 갑니다.',
      en: 'Walk the town; summer boats go to the island.',
    },
    apps: [
    ],
  },
  haparanda: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내와 국경은 걸어서 다니고, 쿠콜라는 차로 약 15분입니다.',
      en: 'Walk the town and the border; Kukkola is about 15 min by car.',
    },
    apps: [
    ],
  },
  stockholm: {
    modes: ['metro', 'tram', 'bus', 'train', 'ferry', 'rideshare', 'taxi', 'walk'],
    airportToCity: {
      ko: 'Arlanda Express·공항버스·pendeltåg. Bromma는 버스·택시.',
      en: 'Arlanda Express, airport bus, or pendeltåg; Bromma by bus/taxi.',
    },
    howTo: {
      ko: 'SL 앱·카드. Tunnelbana·버스·페리. 아르키펠라고 보트도 SL 구간이 있습니다.',
      en: 'SL app/card. Tunnelbana, buses, ferries; some archipelago boats are in SL.',
    },
    apps: [
      ta('sl', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('sj'),
      ta('bolt'),
      ta('uber'),
    ],
  },
  gothenburg: {
    modes: ['tram', 'bus', 'train', 'rideshare', 'taxi', 'walk'],
    howTo: {
      ko: 'Gothenburg: 트램·버스가 중심입니다. 구시가는 도보가 편할 때가 많습니다.',
      en: 'Gothenburg centres on trams and buses; the old town is often best on foot.',
    },
    apps: [
      ta('vasttrafik', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('sj'),
      ta('bolt'),
      ta('uber'),
    ],
  },
  malmo: {
    modes: ['tram', 'bus', 'train', 'rideshare', 'taxi', 'walk', 'bike'],
    howTo: {
      ko: 'Malmo: 트램·버스가 중심입니다. 구시가는 도보가 편할 때가 많습니다.',
      en: 'Malmo centres on trams and buses; the old town is often best on foot.',
    },
    apps: [
      ta('skanetrafiken', { ko: '표 구매', en: 'Tickets' }),
      ta('sj'),
      ta('bolt'),
      ta('uber'),
    ],
  },
  uppsala: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Uppsala: 기차역·시내버스로 접근합니다. 구시가·명소는 도보·짧은 택시.',
      en: 'Reach Uppsala by rail and local buses; walk or take short taxis for sights.',
    },
    apps: [
      ta('ul', { ko: '표 구매', en: 'Tickets' }),
      ta('sj'),
      ta('bolt'),
      ta('uber'),
    ],
  },
  kiruna: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Kiruna: 기차역·시내버스로 접근합니다. 구시가·명소는 도보·짧은 택시.',
      en: 'Reach Kiruna by rail and local buses; walk or take short taxis for sights.',
    },
    apps: [
      ta('sj'),
    ],
  },
  falun: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '시내와 광산은 걸어서 다니고, 순드보른과 실리안 호수는 버스나 차로 갑니다.',
      en: 'Walk between the centre and the mine; reach Sundborn and Lake Siljan by bus or car.',
    },
    apps: [
      ta('sj'),
    ],
  },
  lund: {
    modes: ['walk', 'bike', 'bus', 'train'],
    howTo: {
      ko: '시내는 걸어서 다닙니다. 말뫼와 코펜하겐은 외레순 열차로 갑니다.',
      en: 'Walk the centre; take the Öresund trains to Malmö and Copenhagen.',
    },
    apps: [
      ta('skanetrafiken', { ko: '표 구매', en: 'Tickets' }),
      ta('sj'),
    ],
  },
  ystad: {
    modes: ['walk', 'bus', 'train', 'ferry'],
    howTo: {
      ko: '시내는 걸어서 다닙니다. 알레스 스테나르는 버스가 드물어 차나 자전거가 편합니다.',
      en: 'Walk the town; buses to Ales stenar are infrequent, so a car or bike is easier.',
    },
    apps: [
      ta('skanetrafiken', { ko: '표 구매', en: 'Tickets' }),
      ta('sj'),
    ],
  },
  kalmar: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '구시가와 성은 걸어서 다니고, 욀란드는 버스나 차로 다리를 건넙니다.',
      en: 'Walk the old town and castle; cross to Öland by bus or car.',
    },
    apps: [
      ta('sj'),
    ],
  },
  karlskrona: {
    modes: ['walk', 'bus', 'train', 'ferry'],
    howTo: {
      ko: '중심 섬은 걸어서 다닙니다. 여름엔 군도 섬으로 배가 다닙니다.',
      en: 'Walk the central island; in summer boats run out to the archipelago.',
    },
    apps: [
      ta('sj'),
    ],
  },
  visby: {
    modes: ['walk', 'bike', 'bus', 'ferry'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 섬 여행은 버스가 적어 자전거나 차를 빌리는 편이 좋습니다.',
      en: 'Walk the old town; buses round the island are few, so hire a bike or car.',
    },
    apps: [
    ],
  },
  'hoga-kusten': {
    modes: ['bus', 'train', 'ferry', 'taxi'],
    howTo: {
      ko: '명소가 해안을 따라 흩어져 있고 버스가 적어 차를 빌리는 편이 좋습니다.',
      en: 'Sights are spread along the coast and buses are few, so a hire car is best.',
    },
    apps: [
      ta('sj'),
    ],
  },
  are: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '마을 안은 걸어서 다니고, 스키철엔 리조트 셔틀버스가 다닙니다.',
      en: 'Walk the village; resort shuttle buses run in the ski season.',
    },
    apps: [
      ta('sj'),
    ],
  },
  lulea: {
    modes: ['walk', 'bus', 'train', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 감멜스타드는 시내버스로 갑니다.',
      en: 'Walk the centre; take a city bus to Gammelstad.',
    },
    apps: [
      ta('sj'),
    ],
  },
  abisko: {
    modes: ['walk', 'train', 'bus'],
    howTo: {
      ko: '역과 산길, 관측소는 걸어서 다닙니다. 키루나와는 기차로 오갑니다.',
      en: 'Walk between the station, trails and sky station; take the train to and from Kiruna.',
    },
    apps: [
      ta('sj'),
    ],
  },
  // —— no ——
  halden: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 운하 갑문은 차나 유람선으로 갑니다.',
      en: 'Walk the town; reach the canal locks by car or boat.',
    },
    apps: [
    ],
  },
  kongsberg: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 은광은 버스나 차로 갑니다.',
      en: 'Walk the town; bus or car to the mines.',
    },
    apps: [
    ],
  },
  tonsberg: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 베르덴스 엔데는 버스나 차로 갑니다.',
      en: 'Walk the town; bus or car to Verdens Ende.',
    },
    apps: [
    ],
  },
  rjukan: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 베모르크와 가우스타는 버스나 차로 갑니다.',
      en: 'Walk the town; bus or car to Vemork and Gausta.',
    },
    apps: [
    ],
  },
  arendal: {
    modes: ['walk', 'bus', 'ferry', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 섬은 작은 배를 탑니다.',
      en: 'Walk the town; small boats go to the islands.',
    },
    apps: [
    ],
  },
  lom: {
    modes: ['bus', 'walk', 'taxi'],
    howTo: {
      ko: '버스가 드물어 차가 있으면 편합니다.',
      en: 'Buses are sparse; a car is easiest.',
    },
    apps: [
    ],
  },
  balestrand: {
    modes: ['walk', 'bus', 'ferry', 'taxi'],
    howTo: {
      ko: '마을은 걸어서 다니고, 피에를란은 버스나 차로 갑니다.',
      en: 'Walk the village; bus or car to Fjærland.',
    },
    apps: [
    ],
  },
  loen: {
    modes: ['bus', 'walk', 'taxi'],
    howTo: {
      ko: '버스가 드물어 차가 있으면 편합니다.',
      en: 'Buses are sparse; a car is easiest.',
    },
    apps: [
    ],
  },
  eidfjord: {
    modes: ['bus', 'walk', 'taxi'],
    howTo: {
      ko: '버스가 드물어 차가 있으면 편합니다.',
      en: 'Buses are sparse; a car is easiest.',
    },
    apps: [
    ],
  },
  andalsnes: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을은 걸어서 다니고, 트롤 벽은 차나 버스로 갑니다.',
      en: 'Walk the village; car or bus to the Troll Wall.',
    },
    apps: [
    ],
  },
  kristiansund: {
    modes: ['walk', 'bus', 'ferry', 'taxi'],
    howTo: {
      ko: '섬 사이는 항구 배로, 대서양 도로는 차나 버스로 갑니다.',
      en: 'Harbour boats between the islands; car or bus to the Atlantic Road.',
    },
    apps: [
    ],
  },
  vesteralen: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을은 걸어서 다니고, 섬 안은 차가 편합니다.',
      en: 'Walk the village; a car is easiest on the island.',
    },
    apps: [
    ],
  },
  senja: {
    modes: ['bus', 'taxi'],
    howTo: {
      ko: '버스가 드물어 차가 있어야 섬을 돌 수 있습니다.',
      en: 'Buses are sparse; a car is needed to tour the island.',
    },
    apps: [
    ],
  },
  alta: {
    modes: ['bus', 'taxi', 'walk'],
    howTo: {
      ko: '시내 버스가 있지만, 바위그림과 오로라 장소는 차나 투어가 편합니다.',
      en: 'Town buses exist, but a car or tour is easiest for the rock art and aurora spots.',
    },
    apps: [
    ],
  },
  kirkenes: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 투어는 숙소로 데리러 옵니다.',
      en: 'Walk the town; tours pick up from hotels.',
    },
    apps: [
    ],
  },
  longyearbyen: {
    modes: ['bus', 'taxi', 'walk'],
    howTo: {
      ko: '마을 안은 걸어서 다니고, 마을 밖은 무장 가이드 투어로만 나갑니다.',
      en: 'Walk within the settlement; go beyond it only on tours with an armed guide.',
    },
    apps: [
    ],
  },
  drobak: {
    modes: ['walk', 'bus', 'ferry'],
    howTo: {
      ko: '마을은 걸어서 다니고, 요새엔 배로 갑니다.',
      en: 'Walk the village; boats cross to the fortress.',
    },
    apps: [
    ],
  },
  eidsvoll: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '역에서 에이드스볼 건물까지 걸어서 갑니다.',
      en: 'Walk from the station to Eidsvoll House.',
    },
    apps: [
    ],
  },
  sarpsborg: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 박물관과 폭포는 버스로도 갑니다.',
      en: 'Walk the centre; buses reach the museum and the falls.',
    },
    apps: [
    ],
  },
  drammen: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 스피랄렌은 버스나 차로 오릅니다.',
      en: 'Walk the centre; take a bus or car up the Spiralen.',
    },
    apps: [
    ],
  },
  hamar: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 대성당 유적은 호숫가 길로 걸어서 약 25분입니다.',
      en: 'Walk the centre; the cathedral ruins are about 25 min along the lakeshore.',
    },
    apps: [
    ],
  },
  sandefjord: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 고크스타 고분은 버스로 갑니다.',
      en: 'Walk the centre; take a bus to the Gokstad mound.',
    },
    apps: [
    ],
  },
  notodden: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 헤달 교회까지는 버스나 차로 약 10분입니다.',
      en: 'Walk the town; Heddal church is about 10 min by bus or car.',
    },
    apps: [
    ],
  },
  skien: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 입센 박물관은 버스나 차로 약 10분입니다.',
      en: 'Walk the centre; the Ibsen museum is about 10 min by bus or car.',
    },
    apps: [
    ],
  },
  grimstad: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '마을은 걸어서 다닙니다.',
      en: 'Walk the village.',
    },
    apps: [
    ],
  },
  mandal: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내와 해변은 걸어서 다니고, 등대는 차로 약 40분입니다.',
      en: 'Walk the town and beach; the lighthouse is about 40 min by car.',
    },
    apps: [
    ],
  },
  haugesund: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 아발스네스는 버스나 차로 약 20분입니다.',
      en: 'Walk the centre; Avaldsnes is about 20 min by bus or car.',
    },
    apps: [
    ],
  },
  molde: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 바르덴은 차나 걸어서 오릅니다.',
      en: 'Walk the centre; drive or hike up to Varden.',
    },
    apps: [
    ],
  },
  narvik: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 케이블카 승강장은 시내에서 걸어서 갑니다.',
      en: 'Walk the centre; the cable car station is walkable from town.',
    },
    apps: [
    ],
  },
  harstad: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 트론데네스는 버스로 약 10분입니다.',
      en: 'Walk the centre; Trondenes is about 10 min by bus.',
    },
    apps: [
    ],
  },
  geilo: {
    modes: ['walk', 'train', 'bus'],
    howTo: {
      ko: '마을은 걸어서 다니고, 핀세엔 기차로 갑니다.',
      en: 'Walk the village; take the train up to Finse.',
    },
    apps: [
    ],
  },
  larvik: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 스타베른은 버스로 갑니다.',
      en: 'Walk the centre; take a bus to Stavern.',
    },
    apps: [
    ],
  },
  rosendal: {
    modes: ['walk', 'ferry'],
    howTo: {
      ko: '마을은 걸어서 다닙니다.',
      en: 'Walk the village.',
    },
    apps: [
    ],
  },
  laerdal: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '옛 거리는 걸어서 다니고, 보르군 교회는 버스나 차로 갑니다.',
      en: 'Walk the old town; take a bus or car to Borgund.',
    },
    apps: [
    ],
  },
  solvorn: {
    modes: ['walk', 'ferry', 'bus'],
    howTo: {
      ko: '마을은 걸어서 다니고, 우르네스엔 배, 빙하엔 차로 갑니다.',
      en: 'Walk the village; ferry to Urnes, car to the glacier.',
    },
    apps: [
    ],
  },
  runde: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '섬은 걸어서 다닙니다. 버스는 하루 몇 편뿐이라 차가 편합니다.',
      en: 'Walk the island; buses are few, so a car is easier.',
    },
    apps: [
    ],
  },
  stiklestad: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '센터와 교회는 걸어서 둘러봅니다.',
      en: 'Walk between the centre and the church.',
    },
    apps: [
    ],
  },
  oppdal: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을은 걸어서 다니고, 사파리는 투어 차량으로 갑니다.',
      en: 'Walk the village; safaris include transport.',
    },
    apps: [
    ],
  },
  'mo-i-rana': {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 빙하와 동굴, 북극권 센터는 차로 갑니다.',
      en: 'Walk the centre; drive to the glacier, caves and Arctic Circle Centre.',
    },
    apps: [
    ],
  },
  bronnoysund: {
    modes: ['walk', 'bus', 'ferry'],
    howTo: {
      ko: '마을은 걸어서 다니고, 토르가텐은 버스나 차, 베가는 배로 갑니다.',
      en: 'Walk the town; bus or car to Torghatten, boat to Vega.',
    },
    apps: [
    ],
  },
  lyngen: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을은 걸어서 다니고, 산과 호수는 차로 갑니다.',
      en: 'Walk the village; drive to the trailheads.',
    },
    apps: [
    ],
  },
  hammerfest: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다닙니다.',
      en: 'Walk around town.',
    },
    apps: [
    ],
  },
  karasjok: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을은 걸어서 다닙니다.',
      en: 'Walk around the village.',
    },
    apps: [
    ],
  },
  vardo: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '섬은 걸어서 다닙니다.',
      en: 'Walk around the island.',
    },
    apps: [
    ],
  },
  oslo: {
    modes: ['metro', 'tram', 'bus', 'train', 'ferry', 'rideshare', 'taxi', 'walk'],
    airportToCity: {
      ko: 'Flytoget·공항버스·지역열차로 시내 약 20–40분.',
      en: 'Flytoget, airport bus, or local trains ~20–40 min.',
    },
    howTo: {
      ko: 'Ruter 티켓. T-bane·트램·버스·페리. Entur로 장거리 연계.',
      en: 'Ruter tickets. T-bane, tram, bus, ferry; Entur for longer trips.',
    },
    apps: [
      ta('ruter', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('vy'),
      ta('bolt'),
      ta('uber'),
    ],
  },
  bergen: {
    modes: ['ferry', 'tram', 'bus', 'train', 'rideshare', 'taxi', 'walk'],
    howTo: {
      ko: 'Bergen: 트램·버스가 중심입니다. 구시가는 도보가 편할 때가 많습니다.',
      en: 'Bergen centres on trams and buses; the old town is often best on foot.',
    },
    apps: [
      ta('skyss', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('vy'),
      ta('bolt'),
      ta('uber'),
    ],
  },
  fredrikstad: {
    modes: ['walk', 'bus', 'ferry', 'train'],
    howTo: {
      ko: '시내와 감레뷔엔은 걷고 무료 나룻배로 강을 건넙니다. 발레르는 버스로 갑니다.',
      en: 'Walk the centre and Gamlebyen, crossing the river on the free ferry; take the bus to Hvaler.',
    },
    apps: [
      ta('vy'),
    ],
  },
  lillehammer: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '시내는 걸어서 다닙니다. 마이하우겐과 스키 점프대는 걸어서 15~20분, 하프옐은 버스로 갑니다.',
      en: 'Walk the centre; Maihaugen and the ski jumps are 15–20 min on foot, and buses run to Hafjell.',
    },
    apps: [
      ta('vy'),
    ],
  },
  kristiansand: {
    modes: ['walk', 'bus', 'train', 'ferry'],
    howTo: {
      ko: '시내 중심은 바둑판 거리라 걷기 쉽습니다. 동물원은 버스로 갑니다.',
      en: 'The grid-plan centre is easy on foot; take the bus to the zoo.',
    },
    apps: [
      ta('vy'),
    ],
  },
  voss: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '시내는 걸어서 다닙니다. 폭포와 스탈하임은 버스나 차로 갑니다.',
      en: 'Walk around town; the waterfalls and Stalheim are by bus or car.',
    },
    apps: [
      ta('vy'),
    ],
  },
  odda: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 여름엔 트롤퉁가 들머리까지 셔틀버스가 다닙니다.',
      en: 'Walk around the village; in summer shuttle buses run to the Trolltunga trailhead.',
    },
    apps: [
    ],
  },
  geiranger: {
    modes: ['walk', 'bus', 'ferry'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 전망대와 트롤스티겐은 여름 버스·투어나 차로 갑니다.',
      en: 'Walk the village; reach the viewpoints and Trollstigen by summer bus, tour or car.',
    },
    apps: [
    ],
  },
  roros: {
    modes: ['walk', 'train', 'taxi'],
    howTo: {
      ko: '작은 마을이라 걸어서 다닙니다. 올라브 광산은 차나 택시로 갑니다.',
      en: 'The small town is walkable; reach Olavsgruva by car or taxi.',
    },
    apps: [
      ta('vy'),
    ],
  },
  bodo: {
    modes: ['walk', 'bus', 'ferry', 'train'],
    howTo: {
      ko: '시내는 걸어서 다니고, 공항도 가깝습니다. 살트스트라우멘은 버스로 갑니다.',
      en: 'Walk the centre, and the airport is close; take the bus to Saltstraumen.',
    },
    apps: [
      ta('vy'),
    ],
  },
  lofoten: {
    modes: ['bus', 'ferry', 'taxi', 'walk'],
    howTo: {
      ko: '섬 사이 버스는 적으니 차를 빌리는 편이 좋습니다. 마을 안은 걸어서 다닙니다.',
      en: 'Buses between the islands are infrequent, so a hire car is best; walk within the villages.',
    },
    apps: [
    ],
  },
  honningsvag: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 노르카프는 여름 버스나 차·투어로 갑니다.',
      en: 'Walk the town; reach the North Cape by summer bus, car or tour.',
    },
    apps: [
    ],
  },
  tromso: {
    modes: ['ferry', 'bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Tromso: 페리·버스·도보를 조합합니다. 배 시간표를 먼저 확인하세요.',
      en: 'Combine ferry, bus, and walking in Tromso. Check boat timetables first.',
    },
    apps: [
      ta('svipper', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('vy'),
      ta('uber'),
    ],
  },
  stavanger: {
    modes: ['ferry', 'bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Stavanger: 페리·버스·도보를 조합합니다. 배 시간표를 먼저 확인하세요.',
      en: 'Combine ferry, bus, and walking in Stavanger. Check boat timetables first.',
    },
    apps: [
      ta('kolumbus', { ko: '노선·실시간', en: 'Routes, live times' }),
      ta('vy'),
      ta('bolt'),
      ta('uber'),
    ],
  },
  trondheim: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Trondheim: 기차역·시내버스로 접근합니다. 구시가·명소는 도보·짧은 택시.',
      en: 'Reach Trondheim by rail and local buses; walk or take short taxis for sights.',
    },
    apps: [
      ta('atb', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('vy'),
      ta('bolt'),
      ta('uber'),
    ],
  },
  alesund: {
    modes: ['ferry', 'bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Alesund: 페리·버스·도보를 조합합니다. 배 시간표를 먼저 확인하세요.',
      en: 'Combine ferry, bus, and walking in Alesund. Check boat timetables first.',
    },
    apps: [
      ta('vy'),
      ta('bolt'),
    ],
  },
  flam: {
    modes: ['ferry', 'bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Flam: 기차·산악열차·버스·케이블카 조합이 기본입니다. 자동차 규제를 확인하세요.',
      en: 'Flam usually needs train, mountain rail, bus, and cableways—check car restrictions.',
    },
    apps: [
      ta('vy'),
    ],
    tip: {
      ko: '산악·협곡 구간은 기상과 케이블카 운행을 미리 확인하세요.',
      en: 'In mountains/gorges, check weather and cableway status ahead.',
    },
  },
  // —— fi ——
  hameenlinna: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내와 성은 걸어서, 아울랑코·이딸라는 버스나 차로 갑니다.',
      en: 'Walk the centre and castle; reach Aulanko and Iittala by bus or car.',
    },
    apps: [
    ],
  },
  lahti: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 항구와 스키 점프대는 버스나 걸어서 20분 남짓입니다.',
      en: 'Walk the centre; the harbour and ski jumps are a short bus ride or a 20-minute walk.',
    },
    apps: [
    ],
  },
  kotka: {
    modes: ['walk', 'bus', 'taxi', 'bike'],
    howTo: {
      ko: '시내는 걸어서, 랑긴코스키는 버스나 자전거로 갑니다.',
      en: 'Walk the centre; reach Langinkoski by bus or bike.',
    },
    apps: [
    ],
  },
  lappeenranta: {
    modes: ['walk', 'bus', 'taxi', 'ferry'],
    howTo: {
      ko: '시내와 요새는 걸어서, 호수는 여름 유람선으로 나갑니다.',
      en: 'Walk the centre and fortress; go out on the lake by summer cruise.',
    },
    apps: [
    ],
  },
  imatra: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '급류와 호텔은 걸어서, 세 십자가 교회는 버스나 차로 갑니다.',
      en: 'Walk to the rapids and hotel; take a bus or car to the Church of the Three Crosses.',
    },
    apps: [
    ],
  },
  fiskars: {
    modes: ['walk', 'bus', 'taxi', 'bike'],
    howTo: {
      ko: '마을은 걸어서, 라세보리·에케네스는 버스나 차로 갑니다.',
      en: 'Walk the village; reach Raseborg and Ekenäs by bus or car.',
    },
    apps: [
    ],
  },
  hanko: {
    modes: ['walk', 'bike', 'taxi'],
    howTo: {
      ko: '시내와 해변은 걸어서, 먼 해변은 자전거로 다닙니다.',
      en: 'Walk the centre and nearby beaches; cycle to the farther ones.',
    },
    apps: [
    ],
  },
  pori: {
    modes: ['walk', 'bus', 'taxi', 'bike'],
    howTo: {
      ko: '시내는 걸어서, 위테리는 버스로 30분 남짓입니다.',
      en: 'Walk the centre; Yyteri is about half an hour by bus.',
    },
    apps: [
    ],
  },
  vaasa: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 크바르켄 군도는 차나 여름 버스로 갑니다.',
      en: 'Walk the centre; reach the Kvarken by car or summer bus.',
    },
    apps: [
    ],
  },
  koli: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '공원 안은 걸어서 다니고, 요엔수에서는 차나 버스로 옵니다.',
      en: 'Walk inside the park; come from Joensuu by car or bus.',
    },
    apps: [
    ],
  },
  mikkeli: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 암각화는 여름 배나 차로 갑니다.',
      en: 'Walk the centre; reach the rock paintings by summer boat or car.',
    },
    apps: [
    ],
  },
  mantta: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '두 미술관 사이는 걸어서 20분 남짓, 여름엔 셔틀도 다닙니다.',
      en: 'The two museums are about 20 minutes apart on foot.',
    },
    apps: [
    ],
  },
  ruka: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을은 걸어서, 오울랑카는 차나 투어로 갑니다.',
      en: 'Walk the village; reach Oulanka by car or tour.',
    },
    apps: [
    ],
  },
  saariselka: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을은 걸어서, 국립공원과 탄카바라는 차나 투어로 갑니다.',
      en: 'Walk the village; reach the park and Tankavaara by car or tour.',
    },
    apps: [
    ],
  },
  akaslompolo: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을과 스키장 사이는 스키 버스로, 팔라스는 차로 갑니다.',
      en: 'Ski buses link the village and slopes; drive to Pallas.',
    },
    apps: [
    ],
  },
  kilpisjarvi: {
    modes: ['walk', 'ferry', 'taxi'],
    howTo: {
      ko: '마을과 사나는 걸어서, 국경 표석은 여름 배를 탑니다.',
      en: 'Walk the village and Saana; take the summer boat to the cairn.',
    },
    apps: [
    ],
  },
  helsinki: {
    modes: ['metro', 'tram', 'bus', 'train', 'ferry', 'rideshare', 'taxi', 'walk'],
    airportToCity: {
      ko: 'I 기차 또는 공항버스(615 등)로 시내 약 30–40분.',
      en: 'I train or airport buses (e.g. 615) ~30–40 min.',
    },
    howTo: {
      ko: 'HSL 앱이나 역 자판기에서 표를 사서 트램·메트로·버스와 수오멘린나행 배를 같은 표로 탑니다.',
      en: 'Buy HSL tickets in the app or at station machines; one ticket covers trams, metro, buses and the Suomenlinna ferry.',
    },
    apps: [
      ta('hsl', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('vr'),
      ta('bolt'),
      ta('uber'),
    ],
  },
  turku: {
    modes: ['bus', 'ferry', 'train', 'rideshare', 'taxi', 'walk'],
    howTo: {
      ko: '푈리 시내버스가 중심이고, 시내 강변은 걸어서 다닙니다. 아우라강은 무료 나룻배 푀리로 건넙니다.',
      en: 'Föli city buses are the main transport and the riverside centre is walkable; cross the Aura on the free Föri ferry.',
    },
    apps: [
      ta('foli', { ko: '표 구매', en: 'Tickets' }),
      ta('vr'),
      ta('bolt'),
      ta('uber'),
    ],
  },
  tampere: {
    modes: ['tram', 'bus', 'train', 'rideshare', 'taxi', 'walk'],
    howTo: {
      ko: '2021년 개통한 트램과 시내버스(뉘세)가 중심이고, 시내 중심은 걸어서 다닙니다.',
      en: 'The tram (opened 2021) and Nysse city buses are the backbone; the centre is walkable.',
    },
    apps: [
      ta('vr'),
      ta('bolt'),
      ta('uber'),
    ],
  },
  rovaniemi: {
    modes: ['bus', 'train', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: '시내는 걸어서 다니고, 산타클로스 마을과 공항은 시내버스 8번이나 택시로 갑니다.',
      en: 'Walk the centre; take city bus 8 or a taxi to Santa Claus Village and the airport.',
    },
    apps: [
      ta('vr'),
      ta('uber'),
    ],
  },
  porvoo: {
    modes: ['bus', 'taxi', 'walk'],
    howTo: {
      ko: '여객 철도가 없어 헬싱키 캄피에서 버스로 약 1시간에 옵니다. 구시가는 걸어서 다닙니다.',
      en: 'With no passenger railway, come by bus from Kamppi in Helsinki in about an hour; walk the old town.',
    },
    apps: [
      ta('vr'),
      ta('uber'),
    ],
  },
  naantali: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '작은 도시라 걸어서 다닙니다. 투르쿠와는 푈리 시내버스로 오갑니다.',
      en: 'A small town best on foot; Föli city buses link it with Turku.',
    },
    apps: [
      ta('foli', { ko: '표 구매', en: 'Tickets' }),
    ],
  },
  rauma: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 기차가 없어 투르쿠·포리와는 버스로 오갑니다.',
      en: 'Walk the old town; with no railway, take coaches to Turku and Pori.',
    },
    apps: [
      ta('matkahuolto', { ko: '장거리 버스', en: 'Coaches' }),
    ],
  },
  mariehamn: {
    modes: ['walk', 'bike', 'bus', 'ferry', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 섬 곳곳은 자전거나 버스, 섬 사이 배로 갑니다.',
      en: 'Walk the town; reach the rest of the islands by bike, bus or inter-island ferry.',
    },
    apps: [
    ],
  },
  jyvaskyla: {
    modes: ['walk', 'bus', 'train', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 세위낫살로 등 알토 건축은 시내버스나 차로 갑니다.',
      en: 'Walk the centre; reach Säynätsalo and other Aalto sites by local bus or car.',
    },
    apps: [
      ta('vr'),
      ta('matkahuolto', { ko: '장거리 버스', en: 'Coaches' }),
    ],
  },
  kuopio: {
    modes: ['walk', 'bus', 'train', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 푸이요 언덕과 스모크 사우나는 시내버스나 택시로 갑니다.',
      en: 'Walk the centre; take a local bus or taxi to Puijo and the smoke sauna.',
    },
    apps: [
      ta('vr'),
      ta('matkahuolto', { ko: '장거리 버스', en: 'Coaches' }),
    ],
  },
  savonlinna: {
    modes: ['walk', 'bus', 'train', 'ferry', 'taxi'],
    howTo: {
      ko: '시내와 성은 걸어서 다닙니다. 여름엔 호수 유람선이 항구에서 떠납니다.',
      en: 'Walk between the centre and the castle; summer lake cruises leave from the harbour.',
    },
    apps: [
      ta('vr'),
      ta('matkahuolto', { ko: '장거리 버스', en: 'Coaches' }),
    ],
  },
  oulu: {
    modes: ['walk', 'bike', 'bus', 'train', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니거나 자전거를 빌립니다. 자전거 도로가 아주 잘 되어 있습니다.',
      en: 'Walk or hire a bike; the cycle-path network is excellent.',
    },
    apps: [
      ta('vr'),
      ta('matkahuolto', { ko: '장거리 버스', en: 'Coaches' }),
    ],
  },
  kemi: {
    modes: ['walk', 'bus', 'train', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 쇄빙선 투어는 출발지까지 투어 버스로 갑니다.',
      en: 'Walk the centre; icebreaker tours include transfers to the departure point.',
    },
    apps: [
      ta('vr'),
      ta('matkahuolto', { ko: '장거리 버스', en: 'Coaches' }),
    ],
  },
  levi: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을 안은 걸어서 다닙니다. 공항과 국립공원은 버스나 택시, 투어로 갑니다.',
      en: 'Walk around the village; reach the airport and national park by bus, taxi or tour.',
    },
    apps: [
      ta('matkahuolto', { ko: '장거리 버스', en: 'Coaches' }),
    ],
  },
  inari: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을 안은 걸어서 다닙니다. 이발로 공항과 로바니에미는 장거리 버스로 오갑니다.',
      en: 'Walk around the village; long-distance buses link it with Ivalo Airport and Rovaniemi.',
    },
    apps: [
      ta('matkahuolto', { ko: '장거리 버스', en: 'Coaches' }),
    ],
  },
  // —— is ——
  seinajoki: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 퇴르내베는 버스나 자전거로 갑니다.',
      en: 'Walk the centre; bus or cycle to Törnävä.',
    },
    apps: [
    ],
  },
  jakobstad: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내와 스카타는 걸어서 다닙니다.',
      en: 'Walk the centre and Skata.',
    },
    apps: [
    ],
  },
  kokkola: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다닙니다.',
      en: 'Walk the centre.',
    },
    apps: [
    ],
  },
  raahe: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '옛 시가지는 걸어서 다닙니다.',
      en: 'Walk the old town.',
    },
    apps: [
    ],
  },
  kajaani: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다닙니다.',
      en: 'Walk the centre.',
    },
    apps: [
    ],
  },
  espoo: {
    modes: ['walk', 'bus', 'metro'],
    howTo: {
      ko: '메트로가 헬싱키 시내와 타피올라, 오타니에미를 잇습니다.',
      en: 'The metro links central Helsinki with Tapiola and Otaniemi.',
    },
    apps: [
    ],
  },
  jarvenpaa: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '역에서 아이놀라까지 걸어서 약 30분, 버스나 자전거도 좋습니다.',
      en: 'About 30 min on foot from the station to Ainola; buses and bikes also work.',
    },
    apps: [
    ],
  },
  loviisa: {
    modes: ['walk', 'bus', 'ferry'],
    howTo: {
      ko: '옛 시가지는 걸어서 다니고, 요새는 항구에서 배로 갑니다.',
      en: 'Walk the old town; take the boat from the harbour to the fortress.',
    },
    apps: [
    ],
  },
  parainen: {
    modes: ['walk', 'bus', 'ferry'],
    howTo: {
      ko: '섬 사이는 무료 연락선으로 건넙니다. 차나 자전거가 편합니다.',
      en: 'Free ferries link the islands; a car or bike is easiest.',
    },
    apps: [
    ],
  },
  uusikaupunki: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '옛 시가지는 걸어서 다닙니다.',
      en: 'Walk the old town.',
    },
    apps: [
    ],
  },
  hamina: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '요새 도시는 걸어서 다닙니다.',
      en: 'Walk the fortress town.',
    },
    apps: [
    ],
  },
  kouvola: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다닙니다. 베를라와 레포베시는 차가 편하고, 여름엔 버스도 다닙니다.',
      en: 'Walk the centre; Verla and Repovesi are easiest by car, with some summer buses.',
    },
    apps: [
    ],
  },
  joensuu: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다닙니다.',
      en: 'Walk the centre.',
    },
    apps: [
    ],
  },
  tornio: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내와 국경은 걸어서 다닙니다.',
      en: 'Walk the town and across the border.',
    },
    apps: [
    ],
  },
  punkaharju: {
    modes: ['walk', 'bike', 'bus'],
    howTo: {
      ko: '능선과 박물관 사이는 걷거나 자전거로 다닙니다.',
      en: 'Walk or cycle between the ridge and the museum.',
    },
    apps: [
    ],
  },
  iisalmi: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 아호 박물관은 버스나 택시로 갑니다.',
      en: 'Walk the centre; bus or taxi to the Aho museum.',
    },
    apps: [
    ],
  },
  nurmes: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다닙니다.',
      en: 'Walk the town.',
    },
    apps: [
    ],
  },
  lieksa: {
    modes: ['walk', 'bus', 'ferry'],
    howTo: {
      ko: '시내는 걸어서 다니고, 루나아는 차나 투어로 갑니다.',
      en: 'Walk the town; Ruunaa by car or on a tour.',
    },
    apps: [
    ],
  },
  ilomantsi: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을은 걸어서 다니고, 하투바라는 차로 갑니다.',
      en: 'Walk the village; Hattuvaara by car.',
    },
    apps: [
    ],
  },
  kristinestad: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을은 걸어서 다닙니다.',
      en: 'Walk the town.',
    },
    apps: [
    ],
  },
  heinola: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다닙니다.',
      en: 'Walk the town.',
    },
    apps: [
    ],
  },
  kalajoki: {
    modes: ['walk', 'bike', 'bus'],
    howTo: {
      ko: '해변과 시내 사이는 버스나 자전거로 다닙니다.',
      en: 'Bus or cycle between the beach and the town.',
    },
    apps: [
    ],
  },
  kuhmo: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을은 걸어서 다니고, 곰 관찰은 투어 차량으로 갑니다.',
      en: 'Walk the town; bear-watching tours provide transport.',
    },
    apps: [
    ],
  },
  sodankyla: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을은 걸어서 다니고, 루오스토는 차로 갑니다.',
      en: 'Walk the village; Luosto by car.',
    },
    apps: [
    ],
  },
  hetta: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을은 걸어서 다닙니다.',
      en: 'Walk the village.',
    },
    apps: [
    ],
  },
  utsjoki: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을은 걸어서 다니고, 케보는 차로 갑니다.',
      en: 'Walk the village; Kevo by car.',
    },
    apps: [
    ],
  },
  salla: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을과 스키장 사이는 차가 편합니다.',
      en: 'A car is easiest between the village and the fells.',
    },
    apps: [
    ],
  },
  eckero: {
    modes: ['walk', 'bike', 'bus'],
    howTo: {
      ko: '마을은 걷거나 자전거로 다닙니다.',
      en: 'Walk or cycle around the village.',
    },
    apps: [
    ],
  },
  reykjanesbaer: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내와 공항은 버스로, 반도 끝 명소는 렌터카나 투어로 갑니다.',
      en: 'Buses link the town and airport; reach the peninsula sights by rental car or tour.',
    },
    apps: [
    ],
  },
  borgarnes: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '마을은 걸어서, 온천과 폭포는 렌터카로 갑니다.',
      en: 'Walk the town; drive to the hot springs and waterfalls.',
    },
    apps: [
    ],
  },
  grundarfjordur: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '마을과 키르큐펠은 걸어서, 반도 끝은 렌터카로 돕니다.',
      en: 'Walk to Kirkjufell; drive around the peninsula tip.',
    },
    apps: [
    ],
  },
  patreksfjordur: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '대중교통이 거의 없어 렌터카로 다니는 게 현실적입니다.',
      en: 'There is little public transport; a rental car is the practical way around.',
    },
    apps: [
    ],
  },
  holmavik: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '마을은 걸어서, 해안 마을은 렌터카로 갑니다.',
      en: 'Walk the village; drive to the coastal hamlets.',
    },
    apps: [
    ],
  },
  hvammstangi: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '대중교통이 거의 없어 렌터카로 다니는 게 현실적입니다.',
      en: 'There is little public transport; a rental car is the practical way around.',
    },
    apps: [
    ],
  },
  saudarkrokur: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 근교 농가와 수영장은 렌터카로 갑니다.',
      en: 'Walk the town; drive to the farms and pool nearby.',
    },
    apps: [
    ],
  },
  siglufjordur: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을은 걸어서 다 돕니다.',
      en: 'The whole town is walkable.',
    },
    apps: [
    ],
  },
  dalvik: {
    modes: ['walk', 'bus', 'taxi', 'ferry'],
    howTo: {
      ko: '마을은 걸어서, 그림세이는 페리로 갑니다.',
      en: 'Walk the village; take the ferry to Grímsey.',
    },
    apps: [
    ],
  },
  egilsstadir: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 숲과 협곡은 렌터카로 갑니다.',
      en: 'Walk the town; drive to the forest and canyon.',
    },
    apps: [
    ],
  },
  djupivogur: {
    modes: ['walk'],
    howTo: {
      ko: '마을은 걸어서 다니고, 오가는 건 렌터카로 합니다.',
      en: 'Walk the village; arrive and leave by rental car.',
    },
    apps: [
    ],
  },
  borgarfjordur: {
    modes: ['walk'],
    howTo: {
      ko: '마을은 걸어서 다니고, 오가는 건 렌터카로 합니다.',
      en: 'Walk the village; arrive and leave by rental car.',
    },
    apps: [
    ],
  },
  hveragerdi: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을은 걸어서, 온천 강 입구까지는 걸어서 30분 남짓이나 차로 갑니다.',
      en: 'Walk the town; the hot-river trailhead is about a 30-minute walk or a short drive.',
    },
    apps: [
    ],
  },
  fludir: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '마을은 걸어서, 근교 온천과 농가는 렌터카로 갑니다.',
      en: 'Walk the village; drive to the nearby pools and farm.',
    },
    apps: [
    ],
  },
  hvolsvollur: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '마을은 걸어서, 폭포는 렌터카로, 소르스뫼르크는 여름 산악 버스로 갑니다.',
      en: 'Walk the village; drive to the waterfall; take the summer highland bus to Þórsmörk.',
    },
    apps: [
    ],
  },
  kirkjubaejarklaustur: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '마을은 걸어서, 근교는 렌터카로 갑니다.',
      en: 'Walk the village; drive to the sights nearby.',
    },
    apps: [
    ],
  },
  reykjavik: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    airportToCity: {
      ko: 'Flybus·Airport Direct로 시내 약 45분. 택시비는 높은 편.',
      en: 'Flybus/Airport Direct ~45 min; taxis are expensive.',
    },
    howTo: {
      ko: 'Strætó 버스·Klapp 앱. 시내 중심은 도보. 골든서클은 투어·렌터.',
      en: 'Strætó buses/Klapp app. Walk downtown; Golden Circle needs tour or rental.',
    },
    apps: [
      ta('klappid', { ko: '버스 표', en: 'Bus tickets' }),
    ],
  },
  akureyri: {
    modes: ['bus', 'taxi', 'walk'],
    airportToCity: {
      ko: '인근 공항에서 버스·택시·렌터로 Akureyri에 들어옵니다. 배차가 많지 않을 수 있으니 시간을 확인하세요.',
      en: 'Reach Akureyri from the nearest airport by bus, taxi, or rental—check sparse schedules.',
    },
    howTo: {
      ko: 'Akureyri: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Akureyri is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
    ],
  },
  vik: {
    modes: ['bus', 'taxi', 'walk'],
    airportToCity: {
      ko: '인근 공항에서 버스·택시·렌터로 Vik에 들어옵니다. 배차가 많지 않을 수 있으니 시간을 확인하세요.',
      en: 'Reach Vik from the nearest airport by bus, taxi, or rental—check sparse schedules.',
    },
    howTo: {
      ko: 'Vik: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Vik is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
    ],
  },
  husavik: {
    modes: ['bus', 'taxi', 'walk'],
    airportToCity: {
      ko: '인근 공항에서 버스·택시·렌터로 Husavik에 들어옵니다. 배차가 많지 않을 수 있으니 시간을 확인하세요.',
      en: 'Reach Husavik from the nearest airport by bus, taxi, or rental—check sparse schedules.',
    },
    howTo: {
      ko: 'Husavik: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Husavik is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
    ],
  },
  selfoss: {
    modes: ['bus', 'taxi', 'walk'],
    airportToCity: {
      ko: '인근 공항에서 버스·택시·렌터로 Selfoss에 들어옵니다. 배차가 많지 않을 수 있으니 시간을 확인하세요.',
      en: 'Reach Selfoss from the nearest airport by bus, taxi, or rental—check sparse schedules.',
    },
    howTo: {
      ko: 'Selfoss: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Selfoss is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
    ],
  },
  vestmannaeyjar: {
    modes: ['walk', 'ferry', 'bus', 'taxi'],
    howTo: {
      ko: '섬 안은 걸어서 다닙니다. 본토와는 헤르욜퓌르 페리로 오가며, 날씨가 나쁘면 더 먼 토를라욱스회픈 항구로 바뀌기도 합니다.',
      en: 'Walk around the island; the Herjólfur ferry links it to the mainland, switching to the more distant port of Þorlákshöfn in bad weather.',
    },
    apps: [
    ],
  },
  hofn: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을 안은 걸어서 다닙니다. 버스가 하루 몇 편뿐이라 렌터카나 투어가 편합니다.',
      en: 'Walk around town. Buses run only a few times a day, so a hire car or tour is easier.',
    },
    apps: [
    ],
  },
  stykkisholmur: {
    modes: ['walk', 'bus', 'ferry', 'taxi'],
    howTo: {
      ko: '마을 안은 걸어서 다닙니다. 버스가 하루 몇 편뿐이라 렌터카나 투어가 편합니다.',
      en: 'Walk around town. Buses run only a few times a day, so a hire car or tour is easier.',
    },
    apps: [
    ],
  },
  isafjordur: {
    modes: ['walk', 'bus', 'ferry', 'taxi'],
    howTo: {
      ko: '마을 안은 걸어서 다니고, 섬과 보호구역은 보트 투어로 갑니다. 버스가 하루 몇 편뿐이라 렌터카나 투어가 편합니다.',
      en: 'Walk around town; reach the islands and reserve by boat tour. Buses run only a few times a day, so a hire car or tour is easier.',
    },
    apps: [
    ],
  },
  myvatn: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '볼거리가 호수를 따라 흩어져 있습니다. 버스가 하루 몇 편뿐이라 렌터카나 투어가 편합니다.',
      en: 'The sights are spread around the lake. Buses run only a few times a day, so a hire car or tour is easier.',
    },
    apps: [
    ],
  },
  seydisfjordur: {
    modes: ['walk', 'bus', 'ferry', 'taxi'],
    howTo: {
      ko: '마을 안은 걸어서 다닙니다. 에길스타디르와는 시내버스로 오가며 하루 몇 편뿐입니다.',
      en: 'Walk around the village; a few buses a day link it with Egilsstaðir.',
    },
    apps: [
    ],
  },
  // —— ee ——
  tallinn: {
    modes: ['ferry', 'tram', 'bus', 'train', 'rideshare', 'taxi', 'walk'],
    airportToCity: {
      ko: '공항에서 시내까지 공항버스·기차·택시(또는 라이드앱)를 이용하세요. Tallinn 도심까지 보통 20–60분입니다.',
      en: 'Airport bus, train, or taxi/ride-hail into Tallinn—usually 20–60 minutes to the centre.',
    },
    howTo: {
      ko: 'Tallinn: 트램·버스가 중심입니다. 구시가는 도보가 편할 때가 많습니다.',
      en: 'Tallinn centres on trams and buses; the old town is often best on foot.',
    },
    apps: [
      ta('bolt', { ko: '탈린 기본 앱', en: 'Default in Tallinn' }),
      ta('uber'),
    ],
  },
  tartu: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Tartu: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Tartu is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
      ta('bolt', { ko: '탈린 기본 앱', en: 'Default in Tallinn' }),
    ],
  },
  parnu: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Parnu: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Parnu is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
      ta('bolt', { ko: '탈린 기본 앱', en: 'Default in Tallinn' }),
    ],
  },
  rakvere: {
    modes: ['walk', 'bus', 'train', 'taxi'],
    howTo: {
      ko: '시내와 성은 걸어서 다닙니다. 라헤마는 차나 투어가 편합니다.',
      en: 'Walk between the centre and the castle; a car or tour is easier for Lahemaa.',
    },
    apps: [
      ta('elron'),
    ],
  },
  narva: {
    modes: ['walk', 'bus', 'train', 'taxi'],
    howTo: {
      ko: '시내와 성은 걸어서 다니고, 나르바예수는 시내버스로 갑니다.',
      en: 'Walk the centre and castle; take a local bus to Narva-Jõesuu.',
    },
    apps: [
      ta('elron'),
    ],
  },
  viljandi: {
    modes: ['walk', 'bus', 'train', 'taxi'],
    howTo: {
      ko: '작은 도시라 걸어서 다닙니다. 탈린과는 엘론 기차로 오갑니다.',
      en: 'A small town best on foot; Elron trains link it with Tallinn.',
    },
    apps: [
      ta('elron'),
    ],
  },
  haapsalu: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '작은 도시라 걸어서 다닙니다. 기차가 없어 탈린과는 버스로 오갑니다.',
      en: 'A small town best on foot; with no railway, buses link it with Tallinn.',
    },
    apps: [
      ta('bolt'),
    ],
  },
  kuressaare: {
    modes: ['walk', 'bus', 'ferry', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다닙니다. 섬 곳곳의 볼거리는 버스가 드물어 차가 편합니다.',
      en: 'Walk the town; buses to sights around the island are sparse, so a car is easier.',
    },
    apps: [
      ta('bolt'),
    ],
  },
  // —— lv ——
  riga: {
    modes: ['tram', 'bus', 'train', 'rideshare', 'taxi', 'walk'],
    airportToCity: {
      ko: '공항에서 시내까지 공항버스·기차·택시(또는 라이드앱)를 이용하세요. Riga 도심까지 보통 20–60분입니다.',
      en: 'Airport bus, train, or taxi/ride-hail into Riga—usually 20–60 minutes to the centre.',
    },
    howTo: {
      ko: 'Riga: 트램·버스가 중심입니다. 구시가는 도보가 편할 때가 많습니다.',
      en: 'Riga centres on trams and buses; the old town is often best on foot.',
    },
    apps: [
      ta('rigas-satiksme', { ko: '시내 교통 공식 앱', en: 'Official transit app' }),
      ta('bolt', { ko: '우버 없음', en: 'No Uber' }),
    ],
  },
  jurmala: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Jurmala: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Jurmala is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
      ta('bolt', { ko: '우버 없음', en: 'No Uber' }),
    ],
  },
  sigulda: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Sigulda: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Sigulda is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
    ],
  },
  cesis: {
    modes: ['walk', 'bus', 'train', 'taxi'],
    howTo: {
      ko: '작은 도시라 걸어서 다닙니다. 리가와 시굴다는 기차로 오갑니다.',
      en: 'A small town best on foot; trains link it with Riga and Sigulda.',
    },
    apps: [
      ta('vivi'),
    ],
  },
  kuldiga: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '작은 도시라 걸어서 다닙니다. 기차가 없어 리가와는 버스로 오갑니다.',
      en: 'A small town best on foot; with no railway, buses link it with Riga.',
    },
    apps: [
    ],
  },
  liepaja: {
    modes: ['walk', 'tram', 'bus', 'taxi'],
    howTo: {
      ko: '시내와 해변은 걸어서 다니고, 카로스타는 시내버스로 갑니다. 1899년부터 전차가 다니는 도시입니다.',
      en: 'Walk the centre and beach; take a city bus to Karosta. Trams have run here since 1899.',
    },
    apps: [
    ],
  },
  ventspils: {
    modes: ['walk', 'bus', 'bike', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니거나 자전거를 빌립니다.',
      en: 'Walk or hire a bike around town.',
    },
    apps: [
    ],
  },
  daugavpils: {
    modes: ['walk', 'tram', 'bus', 'train', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 요새는 트램이나 버스로 갑니다.',
      en: 'Walk the centre; take a tram or bus to the fortress.',
    },
    apps: [
      ta('vivi'),
    ],
  },
  // —— lt ——
  vilnius: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    airportToCity: {
      ko: '공항에서 시내까지 공항버스·기차·택시(또는 라이드앱)를 이용하세요. Vilnius 도심까지 보통 20–60분입니다.',
      en: 'Airport bus, train, or taxi/ride-hail into Vilnius—usually 20–60 minutes to the centre.',
    },
    howTo: {
      ko: 'Vilnius: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Vilnius is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
      ta('trafi', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('bolt', { ko: '우버보다 잘 잡힘', en: 'Usually more cars than Uber' }),
      ta('uber'),
    ],
  },
  kaunas: {
    modes: ['tram', 'bus', 'train', 'rideshare', 'taxi', 'walk'],
    howTo: {
      ko: 'Kaunas: 트램·버스가 중심입니다. 구시가는 도보가 편할 때가 많습니다.',
      en: 'Kaunas centres on trams and buses; the old town is often best on foot.',
    },
    apps: [
      ta('ziogas', { ko: '표 구매', en: 'Tickets' }),
      ta('bolt', { ko: '우버보다 잘 잡힘', en: 'Usually more cars than Uber' }),
    ],
  },
  klaipeda: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Klaipeda: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Klaipeda is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
      ta('e-ticket-klaipeda', { ko: '표 구매', en: 'Tickets' }),
      ta('bolt', { ko: '우버보다 잘 잡힘', en: 'Usually more cars than Uber' }),
    ],
  },
  siauliai: {
    modes: ['walk', 'bus', 'train', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 십자가 언덕은 시외버스나 택시로 갑니다.',
      en: 'Walk the centre; take an intercity bus or a taxi to the Hill of Crosses.',
    },
    apps: [
    ],
  },
  palanga: {
    modes: ['walk', 'bus', 'bike', 'taxi'],
    howTo: {
      ko: '작은 휴양지라 걸어서 다니거나 자전거를 빌립니다. 클라이페다와는 버스로 오갑니다.',
      en: 'A small resort best on foot or by bike; buses link it with Klaipėda.',
    },
    apps: [
    ],
  },
  nida: {
    modes: ['walk', 'bus', 'bike', 'taxi'],
    howTo: {
      ko: '마을 안은 걸어서 다니고, 사구와 해변은 자전거를 빌려 다니기 좋습니다. 클라이페다에서 페리를 건너 버스로 옵니다.',
      en: 'Walk the village and hire a bike for the dunes and beach; reach it from Klaipėda by ferry and bus.',
    },
    apps: [
    ],
  },
  druskininkai: {
    modes: ['walk', 'bus', 'bike', 'taxi'],
    howTo: {
      ko: '작은 도시라 걸어서 다니거나 자전거를 빌립니다. 빌뉴스·카우나스와는 버스로 오갑니다.',
      en: 'A small town best on foot or by bike; buses link it with Vilnius and Kaunas.',
    },
    apps: [
    ],
  },
  // —— hr ——
  zagreb: {
    modes: ['tram', 'bus', 'train', 'rideshare', 'taxi', 'walk'],
    airportToCity: {
      ko: '공항에서 시내까지 공항버스·기차·택시(또는 라이드앱)를 이용하세요. Zagreb 도심까지 보통 20–60분입니다.',
      en: 'Airport bus, train, or taxi/ride-hail into Zagreb—usually 20–60 minutes to the centre.',
    },
    howTo: {
      ko: 'Zagreb: 트램·버스가 중심입니다. 구시가는 도보가 편할 때가 많습니다.',
      en: 'Zagreb centres on trams and buses; the old town is often best on foot.',
    },
    apps: [
      ta('flixbus'),
      ta('bolt'),
      ta('uber'),
    ],
  },
  dubrovnik: {
    modes: ['ferry', 'bus', 'taxi', 'rideshare', 'walk'],
    airportToCity: {
      ko: '공항에서 시내까지 공항버스·기차·택시(또는 라이드앱)를 이용하세요. Dubrovnik 도심까지 보통 20–60분입니다.',
      en: 'Airport bus, train, or taxi/ride-hail into Dubrovnik—usually 20–60 minutes to the centre.',
    },
    howTo: {
      ko: 'Dubrovnik: 페리·버스·도보를 조합합니다. 배 시간표를 먼저 확인하세요.',
      en: 'Combine ferry, bus, and walking in Dubrovnik. Check boat timetables first.',
    },
    apps: [
      ta('libertas-app', { ko: '시내 교통 공식 앱', en: 'Official transit app' }),
      ta('flixbus'),
      ta('bolt'),
      ta('uber'),
    ],
  },
  split: {
    modes: ['ferry', 'bus', 'taxi', 'rideshare', 'walk'],
    airportToCity: {
      ko: '공항에서 시내까지 공항버스·기차·택시(또는 라이드앱)를 이용하세요. Split 도심까지 보통 20–60분입니다.',
      en: 'Airport bus, train, or taxi/ride-hail into Split—usually 20–60 minutes to the centre.',
    },
    howTo: {
      ko: 'Split: 페리·버스·도보를 조합합니다. 배 시간표를 먼저 확인하세요.',
      en: 'Combine ferry, bus, and walking in Split. Check boat timetables first.',
    },
    apps: [
      ta('promet-split', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('flixbus'),
      ta('bolt'),
      ta('uber'),
    ],
  },
  zadar: {
    modes: ['ferry', 'bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Zadar: 페리·버스·도보를 조합합니다. 배 시간표를 먼저 확인하세요.',
      en: 'Combine ferry, bus, and walking in Zadar. Check boat timetables first.',
    },
    apps: [
      ta('flixbus'),
      ta('bolt'),
      ta('uber'),
    ],
  },
  sibenik: {
    modes: ['walk', 'bus', 'ferry'],
    howTo: {
      ko: '구시가는 걸어서 다니고 계단이 많습니다. 크르카 공원과 성 니콜라 요새는 버스나 배로 갑니다.',
      en: 'Walk the old town (lots of steps); reach Krka and St Nicholas Fortress by bus or boat.',
    },
    apps: [
      ta('flixbus'),
      ta('uber'),
    ],
  },
  rovinj: {
    modes: ['ferry', 'bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Rovinj: 페리·버스·도보를 조합합니다. 배 시간표를 먼저 확인하세요.',
      en: 'Combine ferry, bus, and walking in Rovinj. Check boat timetables first.',
    },
    apps: [
      ta('flixbus'),
      ta('uber'),
    ],
  },
  pula: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '구시가와 아레나는 걸어서 다닙니다. 베루델라 해변 쪽은 시내버스를 탑니다.',
      en: 'Walk the old town and the Arena; take the city bus to the Verudela beaches.',
    },
    apps: [
      ta('flixbus'),
      ta('uber'),
    ],
  },
  porec: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 여름엔 리조트 지구와 구시가 사이에 꼬마 기차와 배가 다닙니다.',
      en: 'Walk the old town; in summer a road train and boats link it with the resort strip.',
    },
    apps: [
      ta('flixbus'),
      ta('uber'),
    ],
  },
  hvar: {
    modes: ['ferry', 'bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Hvar: 페리·버스·도보를 조합합니다. 배 시간표를 먼저 확인하세요.',
      en: 'Combine ferry, bus, and walking in Hvar. Check boat timetables first.',
    },
    apps: [
      ta('flixbus'),
      ta('uber'),
    ],
  },
  korcula: {
    modes: ['walk', 'bus', 'ferry'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 룸바르다는 버스로, 바디야와 다른 섬은 배로 갑니다.',
      en: 'Walk the old town; take the bus to Lumbarda and boats to Badija and the other islands.',
    },
    apps: [
      ta('flixbus'),
      ta('uber'),
    ],
  },
  motovun: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 주차장에서 성문까지 오르막입니다.',
      en: 'Walk the town; it is uphill from the car park to the gate.',
    },
    apps: [
    ],
  },
  groznjan: {
    modes: ['walk'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 차가 있어야 닿기 쉽습니다.',
      en: 'Walk the village; it is easiest to reach by car.',
    },
    apps: [
    ],
  },
  labin: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '옛 시가지는 걸어서 다니고, 라바츠는 버스로 갑니다.',
      en: 'Walk the old town; take the bus down to Rabac.',
    },
    apps: [
    ],
  },
  'mali-losinj': {
    modes: ['walk', 'bus', 'ferry'],
    howTo: {
      ko: '시내와 항구는 걸어서 다니고, 벨리로시니는 버스로 갑니다.',
      en: 'Walk the town and harbour; take the bus to Veli Lošinj.',
    },
    apps: [
    ],
  },
  nin: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 섬 마을이라 다리 두 개로 들어갑니다.',
      en: 'Walk the town, reached over two small bridges.',
    },
    apps: [
    ],
  },
  pag: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '옛 시가지는 걸어서 다닙니다.',
      en: 'Walk the old town.',
    },
    apps: [
    ],
  },
  'starigrad-paklenica': {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '마을에서 국립공원 입구까지 걸어서 약 30분입니다.',
      en: 'About 30 min on foot from the village to the park entrance.',
    },
    apps: [
    ],
  },
  skradin: {
    modes: ['walk', 'bus', 'ferry'],
    howTo: {
      ko: '마을은 걸어서 다니고, 폭포까지는 국립공원 배(봄~가을)로 갑니다.',
      en: 'Walk the town; take the park boat to the falls (spring to autumn).',
    },
    apps: [
    ],
  },
  primosten: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '마을은 걸어서 다닙니다.',
      en: 'Walk the town.',
    },
    apps: [
    ],
  },
  ilok: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '언덕 위 옛 시가지는 걸어서 다닙니다.',
      en: 'Walk the upper town.',
    },
    apps: [
    ],
  },
  'stari-grad': {
    modes: ['walk', 'bus', 'ferry'],
    howTo: {
      ko: '마을은 걸어서 다니고, 페리항과 흐바르 시내는 버스로 갑니다.',
      en: 'Walk the town; buses go to the ferry port and Hvar town.',
    },
    apps: [
    ],
  },
  ston: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '마을과 성벽, 말리스톤은 걸어서 다닙니다.',
      en: 'Walk the town, the walls and Mali Ston.',
    },
    apps: [
    ],
  },
  sisak: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '시내와 요새는 걸어서 다닙니다. 치고치는 차가 편합니다.',
      en: 'Walk the town and the fortress; Čigoć is easiest by car.',
    },
    apps: [
    ],
  },
  koprivnica: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '시내는 걸어서 다니고, 흘레비네는 차가 편합니다.',
      en: 'Walk the town; Hlebine is easiest by car.',
    },
    apps: [
    ],
  },
  pozega: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '시내는 걸어서 다니고, 쿠트예보는 차가 편합니다.',
      en: 'Walk the town; Kutjevo is easiest by car.',
    },
    apps: [
    ],
  },
  'slavonski-brod': {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '시내와 요새는 걸어서 다닙니다.',
      en: 'Walk the town and the fortress.',
    },
    apps: [
    ],
  },
  djakovo: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '대성당과 종마장은 걸어서 다닙니다.',
      en: 'Walk between the cathedral and the stud.',
    },
    apps: [
    ],
  },
  knin: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '시내는 걸어서 다니고, 요새까지는 오르막입니다.',
      en: 'Walk the town; the fortress is uphill.',
    },
    apps: [
    ],
  },
  sinj: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '시내는 걸어서 다닙니다.',
      en: 'Walk the town.',
    },
    apps: [
    ],
  },
  imotski: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '두 호수와 요새는 시내에서 걸어서 닿습니다.',
      en: 'Both lakes and the fort are on foot from town.',
    },
    apps: [
    ],
  },
  metkovic: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '시내는 걸어서 다니고, 비드와 삼각주는 차나 투어로 갑니다.',
      en: 'Walk the town; Vid and the delta need a car or a tour.',
    },
    apps: [
    ],
  },
  crikvenica: {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '시내와 해변은 걸어서 다닙니다.',
      en: 'Walk the town and the beach.',
    },
    apps: [
    ],
  },
  cres: {
    modes: ['walk', 'bus', 'ferry'],
    howTo: {
      ko: '시내는 걸어서 다니고, 루베니체와 벨리는 차가 편합니다.',
      en: 'Walk the town; Lubenice and Beli are easiest by car.',
    },
    apps: [
    ],
  },
  cakovec: {
    modes: ['walk', 'bus', 'train'],
    howTo: {
      ko: '시내와 성은 걸어서 다닙니다.',
      en: 'Walk the town and the castle.',
    },
    apps: [
    ],
  },
  // —— si ——
  samobor: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '구시가와 옛 성은 걸어서 다닙니다.',
      en: 'Walk the old town and up to the castle.',
    },
    apps: [
    ],
  },
  krapina: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 성과 쿰로베츠는 차로 가는 편이 쉽습니다.',
      en: 'Walk the town; the castle and Kumrovec are easiest by car.',
    },
    apps: [
    ],
  },
  karlovac: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '구시가와 강변은 걸어서, 성과 수족관도 걸어서 갈 수 있습니다.',
      en: 'The old town, river, castle and aquarium are all walkable.',
    },
    apps: [
      ta('flixbus'),
    ],
  },
  varazdin: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '구시가는 걸어서 다니고, 트라코슈찬은 차나 버스로 갑니다.',
      en: 'Walk the old town; Trakošćan by car or bus.',
    },
    apps: [
      ta('flixbus'),
    ],
  },
  rijeka: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 트르사트는 시내버스나 계단으로 오릅니다.',
      en: 'Walk the centre; take the city bus or the steps up to Trsat.',
    },
    apps: [
      ta('flixbus'),
      ta('uber'),
    ],
  },
  opatija: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '룽고마레를 따라 걸어 다닙니다.',
      en: 'Walk along the Lungomare.',
    },
    apps: [
      ta('flixbus'),
    ],
  },
  krk: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을은 걸어서, 섬 안 마을들은 버스나 차로 다닙니다.',
      en: 'Walk the town; buses or a car for the rest of the island.',
    },
    apps: [
      ta('flixbus'),
    ],
  },
  rab: {
    modes: ['walk', 'bus', 'ferry'],
    howTo: {
      ko: '구시가는 걸어서, 로파르는 버스로 갑니다.',
      en: 'Walk the old town; bus to Lopar.',
    },
    apps: [
    ],
  },
  omis: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을과 요새는 걸어서 다닙니다.',
      en: 'Walk the town and up to the fortresses.',
    },
    apps: [
      ta('flixbus'),
    ],
  },
  makarska: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '해변과 시내는 걸어서, 비오코보는 차나 투어로 갑니다.',
      en: 'Walk the town and beaches; Biokovo by car or tour.',
    },
    apps: [
      ta('flixbus'),
    ],
  },
  bol: {
    modes: ['walk', 'bus', 'ferry'],
    howTo: {
      ko: '마을과 해변은 걸어서 다닙니다.',
      en: 'Walk the town and to the beach.',
    },
    apps: [
    ],
  },
  vis: {
    modes: ['walk', 'bus', 'ferry'],
    howTo: {
      ko: '항구 마을은 걸어서, 코미자는 버스로, 동굴은 배 투어로 갑니다.',
      en: 'Walk the harbour; bus to Komiža; boat tours to the caves.',
    },
    apps: [
    ],
  },
  osijek: {
    modes: ['walk', 'tram', 'bus', 'taxi'],
    howTo: {
      ko: '시내와 트브르자는 걸어서, 또는 트램으로 다닙니다.',
      en: 'Walk or take the tram between the centre and Tvrđa.',
    },
    apps: [
      ta('flixbus'),
    ],
  },
  vukovar: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 부치에돌은 차나 택시로 갑니다.',
      en: 'Walk the town; car or taxi to Vučedol.',
    },
    apps: [
      ta('flixbus'),
    ],
  },
  cavtat: {
    modes: ['walk', 'bus', 'ferry'],
    howTo: {
      ko: '마을은 걸어서 다닙니다.',
      en: 'Walk the town.',
    },
    apps: [
      ta('libertas-app'),
    ],
  },
  mljet: {
    modes: ['walk', 'bus', 'bike', 'ferry'],
    howTo: {
      ko: '공원은 걷거나 자전거를 빌려 다닙니다.',
      en: 'Walk or rent a bike in the park.',
    },
    apps: [
    ],
  },
  ljubljana: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Ljubljana: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Ljubljana is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
      ta('urbana', { ko: '시내 교통 공식 앱', en: 'Official transit app' }),
      ta('trainline'),
    ],
  },
  bled: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Bled: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Bled is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
      ta('trainline'),
    ],
    tip: {
      ko: '구시가는 차가 제한되는 구간이 많습니다. 외곽 주차장·셔틀을 이용하세요.',
      en: 'Historic cores often restrict cars—use outer parking and shuttles.',
    },
  },
  bohinj: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '호숫가는 걸어서 다닙니다. 여름엔 호수 주변 무료 셔틀버스가 다니고, 블레드·류블랴나행 버스가 있습니다.',
      en: 'Walk the lakeshore; free summer shuttles circle the lake, and buses run to Bled and Ljubljana.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  bovec: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 코바리드행 버스가 있지만 편수가 적고, 폭포와 협곡은 차나 자전거가 편합니다.',
      en: 'Walk the village; buses run to Kobarid but are infrequent, so a car or bike is easier for the waterfalls and gorges.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  piran: {
    modes: ['ferry', 'bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Piran: 페리·버스·도보를 조합합니다. 배 시간표를 먼저 확인하세요.',
      en: 'Combine ferry, bus, and walking in Piran. Check boat timetables first.',
    },
    apps: [
      ta('trainline'),
    ],
    tip: {
      ko: '구시가는 차가 제한되는 구간이 많습니다. 외곽 주차장·셔틀을 이용하세요.',
      en: 'Historic cores often restrict cars—use outer parking and shuttles.',
    },
  },
  koper: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 이졸라·피란행 해안 버스가 자주 다닙니다.',
      en: 'Walk the old town; frequent coastal buses run to Izola and Piran.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  maribor: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Maribor: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Maribor is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  ptuj: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 역에서 광장까지 걸어서 약 10분입니다.',
      en: 'Walk the old town; the square is about 10 min on foot from the station.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  postojna: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Postojna: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Postojna is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
      ta('trainline'),
    ],
  },
  // —— ba ——
  kamnik: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 근교는 차나 버스로 다닙니다.',
      en: 'Walk the centre; car or bus for the surroundings.',
    },
    apps: [
    ],
  },
  kranj: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 근교는 차나 버스로 다닙니다.',
      en: 'Walk the centre; car or bus for the surroundings.',
    },
    apps: [
    ],
  },
  'kranjska-gora': {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '마을은 걸어서, 고개와 플라니차는 차로 다닙니다.',
      en: 'Walk the village; a car for the pass and Planica.',
    },
    apps: [
    ],
  },
  radovljica: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 근교는 차나 버스로 다닙니다.',
      en: 'Walk the centre; car or bus for the surroundings.',
    },
    apps: [
    ],
  },
  idrija: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 근교는 차나 버스로 다닙니다.',
      en: 'Walk the centre; car or bus for the surroundings.',
    },
    apps: [
    ],
  },
  'nova-gorica': {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 근교는 차나 버스로 다닙니다.',
      en: 'Walk the centre; car or bus for the surroundings.',
    },
    apps: [
    ],
  },
  tolmin: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '마을은 걸어서, 협곡과 교회는 차로 다닙니다.',
      en: 'Walk the town; a car for the gorges and church.',
    },
    apps: [
    ],
  },
  vipava: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 와인 마을은 차로 다닙니다.',
      en: 'Walk the town; a car for the wine villages.',
    },
    apps: [
    ],
  },
  cerknica: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 호수와 동굴은 차로 다닙니다.',
      en: 'Walk the town; a car for the lake and caves.',
    },
    apps: [
    ],
  },
  celje: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 근교는 차나 버스로 다닙니다.',
      en: 'Walk the centre; car or bus for the surroundings.',
    },
    apps: [
    ],
  },
  velenje: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 근교는 차나 버스로 다닙니다.',
      en: 'Walk the centre; car or bus for the surroundings.',
    },
    apps: [
    ],
  },
  'logarska-dolina': {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '계곡 안은 걸어서, 오가는 길은 차가 편합니다.',
      en: 'Walk within the valley; a car is easiest to get there.',
    },
    apps: [
    ],
  },
  'murska-sobota': {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 근교는 차로 다닙니다.',
      en: 'Walk the town; a car for the surroundings.',
    },
    apps: [
    ],
  },
  'slovenj-gradec': {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다닙니다.',
      en: 'Walk the centre.',
    },
    apps: [
    ],
  },
  brezice: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 근교는 차나 버스로 다닙니다.',
      en: 'Walk the centre; car or bus for the surroundings.',
    },
    apps: [
    ],
  },
  'novo-mesto': {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 근교는 차나 버스로 다닙니다.',
      en: 'Walk the centre; car or bus for the surroundings.',
    },
    apps: [
    ],
  },
  sarajevo: {
    modes: ['tram', 'bus', 'train', 'rideshare', 'taxi', 'walk'],
    howTo: {
      ko: 'Sarajevo: 트램·버스가 중심입니다. 구시가는 도보가 편할 때가 많습니다.',
      en: 'Sarajevo centres on trams and buses; the old town is often best on foot.',
    },
    apps: [
      ta('flixbus'),
    ],
  },
  visegrad: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '다리와 안드리치그라드는 걸어서 다닙니다. 수도원은 차나 택시로 갑니다.',
      en: 'Walk to the bridge and Andrićgrad; take a car or taxi to the monastery.',
    },
    apps: [
      ta('flixbus'),
    ],
  },
  srebrenica: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '추모관은 마을에서 약 6km 떨어져 있어 택시나 차로 갑니다.',
      en: 'The memorial is about 6 km from town—go by taxi or car.',
    },
    apps: [
    ],
  },
  mostar: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Mostar: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Mostar is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
      ta('flixbus'),
    ],
  },
  trebinje: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다닙니다. 수도원과 와이너리는 택시나 차가 편합니다.',
      en: 'Walk the centre; a taxi or car is easiest for the monastery and winery.',
    },
    apps: [
      ta('flixbus'),
    ],
  },
  'banja-luka': {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Banja Luka: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Banja Luka is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
      ta('flixbus'),
    ],
  },
  travnik: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Travnik: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Travnik is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
      ta('flixbus'),
    ],
  },
  jajce: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '구시가는 걸어서 다닙니다. 물레방아까지는 걷거나 택시를 탑니다.',
      en: 'Walk the old town; walk or take a taxi to the watermills.',
    },
    apps: [
      ta('flixbus'),
    ],
  },
  bjelasnica: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '스키장 안은 걸어서, 사라예보와 루코미르는 차로 다닙니다.',
      en: 'Walk around the resort; a car to Sarajevo and Lukomir.',
    },
    apps: [
    ],
  },
  'kraljeva-sutjeska': {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '마을은 걸어서, 보보바츠는 차로 다닙니다.',
      en: 'Walk the village; a car for Bobovac.',
    },
    apps: [
    ],
  },
  fojnica: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 호수는 차로 다닙니다.',
      en: 'Walk the town; a car to the lake.',
    },
    apps: [
    ],
  },
  konjic: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 근교는 차나 버스로 다닙니다.',
      en: 'Walk the centre; car or bus for the surroundings.',
    },
    apps: [
    ],
  },
  medjugorje: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '마을은 걸어서 다닙니다.',
      en: 'Walk the village.',
    },
    apps: [
    ],
  },
  stolac: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 라디믈랴와 다오르손은 차로 다닙니다.',
      en: 'Walk the town; a car for Radimlja and Daorson.',
    },
    apps: [
    ],
  },
  livno: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 고원은 차로 다닙니다.',
      en: 'Walk the town; a car to the plateau.',
    },
    apps: [
    ],
  },
  bihac: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 근교는 차나 버스로 다닙니다.',
      en: 'Walk the centre; car or bus for the surroundings.',
    },
    apps: [
    ],
  },
  cazin: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 근교는 차나 버스로 다닙니다.',
      en: 'Walk the centre; car or bus for the surroundings.',
    },
    apps: [
    ],
  },
  tuzla: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 근교는 차나 버스로 다닙니다.',
      en: 'Walk the centre; car or bus for the surroundings.',
    },
    apps: [
    ],
  },
  prijedor: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 근교는 차나 버스로 다닙니다.',
      en: 'Walk the centre; car or bus for the surroundings.',
    },
    apps: [
    ],
  },
  doboj: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 근교는 차나 버스로 다닙니다.',
      en: 'Walk the centre; car or bus for the surroundings.',
    },
    apps: [
    ],
  },
  bijeljina: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 근교는 차나 버스로 다닙니다.',
      en: 'Walk the centre; car or bus for the surroundings.',
    },
    apps: [
    ],
  },
  jahorina: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '스키장 안은 걸어서, 사라예보에서는 차나 택시로 갑니다.',
      en: 'Walk around the resort; car or taxi from Sarajevo.',
    },
    apps: [
    ],
  },
  foca: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 국립공원은 차로 다닙니다.',
      en: 'Walk the town; a car for the national park.',
    },
    apps: [
    ],
  },
  brcko: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 근교는 차나 버스로 다닙니다.',
      en: 'Walk the centre; car or bus for the surroundings.',
    },
    apps: [
    ],
  },
  // —— me ——
  kotor: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    airportToCity: {
      ko: '인근 공항에서 버스·택시·렌터로 Kotor에 들어옵니다. 배차가 많지 않을 수 있으니 시간을 확인하세요.',
      en: 'Reach Kotor from the nearest airport by bus, taxi, or rental—check sparse schedules.',
    },
    howTo: {
      ko: 'Kotor: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Kotor is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
    ],
  },
  perast: {
    modes: ['walk', 'bus', 'ferry'],
    howTo: {
      ko: '마을은 바닷가를 따라 걸어서 다닙니다. 코토르행 버스와 섬행 작은 배가 있습니다.',
      en: 'Walk the waterfront; buses run to Kotor and small boats to the islands.',
    },
    apps: [
    ],
  },
  budva: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    airportToCity: {
      ko: '인근 공항에서 버스·택시·렌터로 Budva에 들어옵니다. 배차가 많지 않을 수 있으니 시간을 확인하세요.',
      en: 'Reach Budva from the nearest airport by bus, taxi, or rental—check sparse schedules.',
    },
    howTo: {
      ko: 'Budva: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Budva is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
    ],
  },
  ulcinj: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '구시가와 시내 해변은 걸어서 다닙니다. 대해변과 아다 보야나는 택시나 차가 편합니다.',
      en: 'Walk the old town and town beach; a taxi or car is easiest for Long Beach and Ada Bojana.',
    },
    apps: [
    ],
  },
  podgorica: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    airportToCity: {
      ko: '인근 공항에서 버스·택시·렌터로 Podgorica에 들어옵니다. 배차가 많지 않을 수 있으니 시간을 확인하세요.',
      en: 'Reach Podgorica from the nearest airport by bus, taxi, or rental—check sparse schedules.',
    },
    howTo: {
      ko: 'Podgorica: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Podgorica is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
    ],
  },
  cetinje: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다닙니다. 로브첸과 리예카 츠르노예비차는 차나 택시, 투어가 편합니다.',
      en: 'Walk the town; a car, taxi or tour is easiest for Lovćen and Rijeka Crnojevića.',
    },
    apps: [
    ],
  },
  niksic: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 근교는 차나 버스로 다닙니다.',
      en: 'Walk the centre; car or bus for the surroundings.',
    },
    apps: [
    ],
  },
  danilovgrad: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 오스트로그 수도원은 차나 택시로 다닙니다.',
      en: 'Walk the town; a car or taxi for Ostrog.',
    },
    apps: [
    ],
  },
  risan: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '마을은 걸어서, 코토르·헤르체그노비는 해안 버스로 다닙니다.',
      en: 'Walk the village; coastal buses to Kotor and Herceg Novi.',
    },
    apps: [
    ],
  },
  tivat: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 근교는 차나 버스로 다닙니다.',
      en: 'Walk the centre; car or bus for the surroundings.',
    },
    apps: [
    ],
  },
  'sveti-stefan': {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '마을은 걸어서, 부드바·페트로바츠는 해안 버스로 다닙니다.',
      en: 'Walk the village; coastal buses to Budva and Petrovac.',
    },
    apps: [
    ],
  },
  petrovac: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '마을은 걸어서, 부드바·바르는 해안 버스로 다닙니다.',
      en: 'Walk the village; coastal buses to Budva and Bar.',
    },
    apps: [
    ],
  },
  bar: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 스타리 바르는 버스나 택시로 다닙니다.',
      en: 'Walk the centre; bus or taxi up to Stari Bar.',
    },
    apps: [
    ],
  },
  virpazar: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '마을은 걸어서, 호수는 배로, 요새들은 차로 다닙니다.',
      en: 'Walk the village; boats on the lake and a car for the fortresses.',
    },
    apps: [
    ],
  },
  pluzine: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '마을은 걸어서, 수도원과 호숫길은 차로 다닙니다.',
      en: 'Walk the village; a car for the monastery and lake roads.',
    },
    apps: [
    ],
  },
  pljevlja: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 근교는 차나 버스로 다닙니다.',
      en: 'Walk the centre; car or bus for the surroundings.',
    },
    apps: [
    ],
  },
  kolasin: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '마을은 걸어서, 국립공원과 수도원은 차나 택시로 다닙니다.',
      en: 'Walk the village; a car or taxi for the park and monastery.',
    },
    apps: [
    ],
  },
  'bijelo-polje': {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 근교는 차나 버스로 다닙니다.',
      en: 'Walk the centre; car or bus for the surroundings.',
    },
    apps: [
    ],
  },
  berane: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 근교는 차나 버스로 다닙니다.',
      en: 'Walk the centre; car or bus for the surroundings.',
    },
    apps: [
    ],
  },
  rozaje: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 근교는 차나 버스로 다닙니다.',
      en: 'Walk the centre; car or bus for the surroundings.',
    },
    apps: [
    ],
  },
  plav: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '마을은 걸어서, 구시녜와 산길은 차로 다닙니다.',
      en: 'Walk the village; a car for Gusinje and the mountains.',
    },
    apps: [
    ],
  },
  gusinje: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '마을은 걸어서, 산길 입구는 차로 다닙니다.',
      en: 'Walk the village; a car to the trailheads.',
    },
    apps: [
    ],
  },
  zabljak: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내와 검은 호수는 걸어서 다닙니다. 협곡 다리와 고리 도로는 차나 투어가 필요합니다.',
      en: 'Walk the town and to the Black Lake; the canyon bridge and ring road need a car or tour.',
    },
    apps: [
    ],
  },
  'herceg-novi': {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    airportToCity: {
      ko: '인근 공항에서 버스·택시·렌터로 Herceg Novi에 들어옵니다. 배차가 많지 않을 수 있으니 시간을 확인하세요.',
      en: 'Reach Herceg Novi from the nearest airport by bus, taxi, or rental—check sparse schedules.',
    },
    howTo: {
      ko: 'Herceg Novi: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Herceg Novi is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
    ],
  },
  // —— rs ——
  belgrade: {
    modes: ['metro', 'bus', 'tram', 'train', 'rideshare', 'taxi', 'walk'],
    airportToCity: {
      ko: '공항에서 시내까지 공항버스·기차·택시(또는 라이드앱)를 이용하세요. Belgrade 도심까지 보통 20–60분입니다.',
      en: 'Airport bus, train, or taxi/ride-hail into Belgrade—usually 20–60 minutes to the centre.',
    },
    howTo: {
      ko: 'Belgrade: 메트로·트램·버스로 주요 지역을 이동합니다. 교통권·앱 티켓을 쓰세요.',
      en: 'In Belgrade, metro/tram/bus cover main areas—use a city pass or app tickets.',
    },
    apps: [
      ta('beograd-plus', { ko: '시내 교통 공식 앱', en: 'Official transit app' }),
      ta('flixbus'),
    ],
  },
  golubac: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을과 요새는 걸어서 다닙니다(강변길로 약 4km). 협곡과 유적은 차나 투어가 편합니다.',
      en: 'Walk the village and out to the fortress (about 4 km along the river); a car or tour is easier for the gorge and sites.',
    },
    apps: [
    ],
  },
  'novi-sad': {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Novi Sad: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Novi Sad is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
      ta('nsmart', { ko: '시내 교통 공식 앱', en: 'Official transit app' }),
      ta('flixbus'),
    ],
  },
  'sremski-karlovci': {
    modes: ['walk', 'bus'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 노비사드행 버스가 자주 다닙니다.',
      en: 'Walk the town; buses to Novi Sad are frequent.',
    },
    apps: [
    ],
  },
  nis: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Nis: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Nis is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
      ta('nicard', { ko: '시내 교통 공식 앱', en: 'Official transit app' }),
      ta('flixbus'),
    ],
  },
  zlatibor: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '중심가는 걸어서 다닙니다. 동굴·민속 마을·모크라 고라는 대중교통이 드물어 차나 투어가 편합니다.',
      en: 'Walk the centre; public transport to the cave, the village museum and Mokra Gora is sparse, so a car or tour is easier.',
    },
    apps: [
    ],
  },
  kraljevo: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다닙니다. 수도원과 요새는 차나 택시, 투어가 편합니다.',
      en: 'Walk the centre; a car, taxi or tour is easiest for the monasteries and fortress.',
    },
    apps: [
    ],
  },
  vrsac: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 근교는 차나 택시로 다닙니다.',
      en: 'Walk the centre; car or taxi for the surroundings.',
    },
    apps: [
    ],
  },
  sombor: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다닙니다.',
      en: 'Walk the centre.',
    },
    apps: [
    ],
  },
  zrenjanin: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 근교는 차나 택시로 다닙니다.',
      en: 'Walk the centre; car or taxi for the surroundings.',
    },
    apps: [
    ],
  },
  'sremska-mitrovica': {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 근교는 차나 택시로 다닙니다.',
      en: 'Walk the centre; car or taxi for the surroundings.',
    },
    apps: [
    ],
  },
  kragujevac: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 슈마리체는 버스나 택시로 갑니다.',
      en: 'Walk the centre; bus or taxi to Šumarice.',
    },
    apps: [
    ],
  },
  topola: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '시내와 오플레나츠는 걸어서 다닐 수 있습니다.',
      en: 'The town and Oplenac can be walked.',
    },
    apps: [
    ],
  },
  valjevo: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 근교는 차나 택시로 다닙니다.',
      en: 'Walk the centre; car or taxi for the surroundings.',
    },
    apps: [
    ],
  },
  despotovac: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '동굴과 폭포, 라바니차는 차가 있어야 편합니다.',
      en: 'A car is needed for the cave, waterfall and Ravanica.',
    },
    apps: [
    ],
  },
  'bajina-basta': {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다닙니다. 타라산과 근교는 차가 있어야 편합니다.',
      en: 'Walk the town; a car is best for Tara and the surroundings.',
    },
    apps: [
    ],
  },
  'novi-pazar': {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 근교는 차나 택시로 다닙니다.',
      en: 'Walk the centre; car or taxi for the surroundings.',
    },
    apps: [
    ],
  },
  'vrnjacka-banja': {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 근교는 차나 택시로 다닙니다.',
      en: 'Walk the centre; car or taxi for the surroundings.',
    },
    apps: [
    ],
  },
  krusevac: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다닙니다.',
      en: 'Walk the centre.',
    },
    apps: [
    ],
  },
  smederevo: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 근교는 차나 택시로 다닙니다.',
      en: 'Walk the centre; car or taxi for the surroundings.',
    },
    apps: [
    ],
  },
  zajecar: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 근교는 차나 택시로 다닙니다.',
      en: 'Walk the centre; car or taxi for the surroundings.',
    },
    apps: [
    ],
  },
  pirot: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 근교는 차나 택시로 다닙니다.',
      en: 'Walk the centre; car or taxi for the surroundings.',
    },
    apps: [
    ],
  },
  kursumlija: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '시내는 걸어서, 자볼야 바로시와 온천은 차로 다닙니다.',
      en: 'Walk the town; a car for Đavolja Varoš and the spas.',
    },
    apps: [
    ],
  },
  subotica: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Subotica: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Subotica is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
      ta('flixbus'),
    ],
  },
  // —— mk ——
  skopje: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    airportToCity: {
      ko: '인근 공항에서 버스·택시·렌터로 Skopje에 들어옵니다. 배차가 많지 않을 수 있으니 시간을 확인하세요.',
      en: 'Reach Skopje from the nearest airport by bus, taxi, or rental—check sparse schedules.',
    },
    howTo: {
      ko: 'Skopje: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Skopje is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
    ],
  },
  ohrid: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    airportToCity: {
      ko: '인근 공항에서 버스·택시·렌터로 Ohrid에 들어옵니다. 배차가 많지 않을 수 있으니 시간을 확인하세요.',
      en: 'Reach Ohrid from the nearest airport by bus, taxi, or rental—check sparse schedules.',
    },
    howTo: {
      ko: 'Ohrid: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Ohrid is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
    ],
  },
  bitola: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    airportToCity: {
      ko: '인근 공항에서 버스·택시·렌터로 Bitola에 들어옵니다. 배차가 많지 않을 수 있으니 시간을 확인하세요.',
      en: 'Reach Bitola from the nearest airport by bus, taxi, or rental—check sparse schedules.',
    },
    howTo: {
      ko: 'Bitola: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Bitola is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
    ],
  },
  tetovo: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    airportToCity: {
      ko: '인근 공항에서 버스·택시·렌터로 Tetovo에 들어옵니다. 배차가 많지 않을 수 있으니 시간을 확인하세요.',
      en: 'Reach Tetovo from the nearest airport by bus, taxi, or rental—check sparse schedules.',
    },
    howTo: {
      ko: 'Tetovo: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Tetovo is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
    ],
  },
  struga: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '작은 도시라 걸어서 다니고, 오흐리드와는 버스가 자주 오갑니다.',
      en: 'A small town best on foot; buses run often to Ohrid.',
    },
    apps: [
    ],
  },
  prilep: {
    modes: ['walk', 'bus', 'taxi', 'train'],
    howTo: {
      ko: '시내는 걸어서 다니고, 수도원은 차나 택시로 갑니다.',
      en: 'Walk the town; reach the monasteries by car or taxi.',
    },
    apps: [
    ],
  },
  krusevo: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '작은 도시라 걸어서 다니고, 프릴레프에서 버스가 들어옵니다.',
      en: 'A small town best on foot; buses come in from Prilep.',
    },
    apps: [
    ],
  },
  stip: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 바르갈라는 차나 택시로 갑니다.',
      en: 'Walk the town; reach Bargala by car or taxi.',
    },
    apps: [
    ],
  },
  // —— al ——
  tirana: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    airportToCity: {
      ko: '인근 공항에서 버스·택시·렌터로 Tirana에 들어옵니다. 배차가 많지 않을 수 있으니 시간을 확인하세요.',
      en: 'Reach Tirana from the nearest airport by bus, taxi, or rental—check sparse schedules.',
    },
    howTo: {
      ko: 'Tirana: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Tirana is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
    ],
  },
  berat: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    airportToCity: {
      ko: '인근 공항에서 버스·택시·렌터로 Berat에 들어옵니다. 배차가 많지 않을 수 있으니 시간을 확인하세요.',
      en: 'Reach Berat from the nearest airport by bus, taxi, or rental—check sparse schedules.',
    },
    howTo: {
      ko: 'Berat: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Berat is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
    ],
  },
  gjirokaster: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    airportToCity: {
      ko: '인근 공항에서 버스·택시·렌터로 Gjirokaster에 들어옵니다. 배차가 많지 않을 수 있으니 시간을 확인하세요.',
      en: 'Reach Gjirokaster from the nearest airport by bus, taxi, or rental—check sparse schedules.',
    },
    howTo: {
      ko: 'Gjirokaster: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Gjirokaster is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
    ],
  },
  sarande: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    airportToCity: {
      ko: '인근 공항에서 버스·택시·렌터로 Sarande에 들어옵니다. 배차가 많지 않을 수 있으니 시간을 확인하세요.',
      en: 'Reach Sarande from the nearest airport by bus, taxi, or rental—check sparse schedules.',
    },
    howTo: {
      ko: 'Sarande: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Sarande is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
    ],
  },
  durres: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '구시가는 걸어서 다니고, 해변 지구까지는 시내버스나 택시를 탑니다.',
      en: 'Walk the old town; take a city bus or taxi to the beach district.',
    },
    apps: [
    ],
  },
  kruje: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '작은 마을이라 걸어서 다니고, 티라나에서 미니버스가 옵니다.',
      en: 'A small town best on foot; minibuses come from Tirana.',
    },
    apps: [
    ],
  },
  shkoder: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고 자전거를 많이 탑니다. 호수와 다리는 자전거나 택시로 갑니다.',
      en: 'Walk the centre or do as locals do and cycle; the lake and the bridge are a bike or taxi ride away.',
    },
    apps: [
    ],
  },
  korce: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 보스코포여는 택시나 차로 갑니다.',
      en: 'Walk the town; reach Voskopojë by taxi or car.',
    },
    apps: [
    ],
  },
  vlore: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 남쪽 해변과 수도원은 시내버스나 택시로 갑니다.',
      en: 'Walk the centre; take a city bus or taxi to the southern beaches and the monastery.',
    },
    apps: [
    ],
  },
  himare: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을은 걸어서 다니고, 다른 해변은 택시나 하루 몇 번 다니는 버스로 갑니다.',
      en: 'Walk the town; reach the other beaches by taxi or the few daily buses.',
    },
    apps: [
    ],
  },
  // —— bg ——
  sofia: {
    modes: ['metro', 'bus', 'tram', 'train', 'rideshare', 'taxi', 'walk'],
    airportToCity: {
      ko: '공항에서 시내까지 공항버스·기차·택시(또는 라이드앱)를 이용하세요. Sofia 도심까지 보통 20–60분입니다.',
      en: 'Airport bus, train, or taxi/ride-hail into Sofia—usually 20–60 minutes to the centre.',
    },
    howTo: {
      ko: 'Sofia: 메트로·트램·버스로 주요 지역을 이동합니다. 교통권·앱 티켓을 쓰세요.',
      en: 'In Sofia, metro/tram/bus cover main areas—use a city pass or app tickets.',
    },
    apps: [
      ta('flixbus'),
    ],
  },
  plovdiv: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Plovdiv: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Plovdiv is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
      ta('flixbus'),
    ],
  },
  varna: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Varna: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Varna is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
      ta('ticketvarna', { ko: '표 구매', en: 'Tickets' }),
      ta('flixbus'),
    ],
  },
  'veliko-tarnovo': {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Veliko Tarnovo: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Veliko Tarnovo is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
      ta('flixbus'),
    ],
  },
  nessebar: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Nessebar: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Nessebar is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
      ta('flixbus'),
    ],
  },
  burgas: {
    modes: ['walk', 'bus', 'taxi', 'train'],
    howTo: {
      ko: '중심가는 걸어서 다니고, 공항과 해안 휴양지는 버스로 오갑니다.',
      en: 'Walk the centre; buses link the airport and the coastal resorts.',
    },
    apps: [
    ],
  },
  sozopol: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '작은 마을이라 걸어서 다니고, 부르가스와는 버스로 오갑니다.',
      en: 'A small town best on foot; buses link it with Burgas.',
    },
    apps: [
    ],
  },
  bansko: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을은 걸어서 다니고, 겨울엔 스키 셔틀이 곤돌라까지 다닙니다.',
      en: 'Walk the town; in winter ski shuttles run to the gondola.',
    },
    apps: [
    ],
  },
  koprivshtitsa: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을은 걸어서 다니고, 기차역은 열차 시간에 맞춘 버스로 오갑니다.',
      en: 'Walk the village; a bus timed to the trains links the station.',
    },
    apps: [
    ],
  },
  melnik: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을은 걸어서 다니고, 산단스키에서 버스가 들어옵니다. 로젠은 차나 도보로 갑니다.',
      en: 'Walk the village; buses come in from Sandanski, and Rozhen is reached by car or on foot.',
    },
    apps: [
    ],
  },
  kazanlak: {
    modes: ['walk', 'bus', 'taxi', 'train'],
    howTo: {
      ko: '시내는 걸어서 다니고, 쉽카는 버스나 택시로 갑니다.',
      en: 'Walk the town; take a bus or taxi to Shipka.',
    },
    apps: [
    ],
  },
  ruse: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '중심가는 걸어서 다니고, 기차역은 버스나 트롤리버스로 오갑니다.',
      en: 'Walk the centre; buses and trolleybuses run to the station.',
    },
    apps: [
    ],
  },
  // —— ro ——
  bucharest: {
    modes: ['metro', 'bus', 'tram', 'train', 'rideshare', 'taxi', 'walk'],
    airportToCity: {
      ko: '공항에서 시내까지 공항버스·기차·택시(또는 라이드앱)를 이용하세요. Bucharest 도심까지 보통 20–60분입니다.',
      en: 'Airport bus, train, or taxi/ride-hail into Bucharest—usually 20–60 minutes to the centre.',
    },
    howTo: {
      ko: 'Bucharest: 메트로·트램·버스로 주요 지역을 이동합니다. 교통권·앱 티켓을 쓰세요.',
      en: 'In Bucharest, metro/tram/bus cover main areas—use a city pass or app tickets.',
    },
    apps: [
      ta('info-transport-stb', { ko: '표·노선·실시간', en: 'Tickets, routes, live times' }),
      ta('trainline'),
      ta('bolt'),
      ta('uber'),
    ],
  },
  brasov: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Brasov: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Brasov is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
      ta('trainline'),
      ta('bolt'),
      ta('uber'),
    ],
  },
  sibiu: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Sibiu: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Sibiu is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
      ta('sibiubus', { ko: '시내 교통 공식 앱', en: 'Official transit app' }),
      ta('trainline'),
      ta('bolt'),
      ta('uber'),
    ],
  },
  sighisoara: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Sighisoara: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Sighisoara is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
      ta('trainline'),
      ta('uber'),
    ],
  },
  'cluj-napoca': {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Cluj Napoca: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Cluj Napoca is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
      ta('trainline'),
      ta('bolt'),
      ta('uber'),
    ],
  },
  timisoara: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Timisoara: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Timisoara is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
      ta('infotrafic-tpt', { ko: '시내 교통 공식 앱', en: 'Official transit app' }),
      ta('trainline'),
      ta('bolt'),
      ta('uber'),
    ],
  },
  constanta: {
    modes: ['walk', 'bus', 'taxi', 'train'],
    howTo: {
      ko: '구시가는 걸어서 다니고, 기차역과 마마이아는 시내버스로 오갑니다.',
      en: 'Walk the old town; city buses link the station and Mamaia.',
    },
    apps: [
    ],
  },
  tulcea: {
    modes: ['walk', 'bus', 'ferry', 'taxi'],
    howTo: {
      ko: '작은 도시라 걸어서 다니고, 삼각주는 선착장에서 배로 들어갑니다.',
      en: 'A small town best on foot; the Delta is reached by boat from the quays.',
    },
    apps: [
    ],
  },
  sinaia: {
    modes: ['walk', 'bus', 'train', 'taxi'],
    howTo: {
      ko: '작은 도시라 걸어서 다니고, 부슈테니와 브라쇼브는 기차로 오갑니다.',
      en: 'A small town best on foot; trains run to Bușteni and Brașov.',
    },
    apps: [
    ],
  },
  oradea: {
    modes: ['walk', 'tram', 'bus', 'taxi'],
    howTo: {
      ko: '중심가는 걸어서 다니고, 기차역은 트램으로 오갑니다.',
      en: 'Walk the centre; trams link the station.',
    },
    apps: [
    ],
  },
  iasi: {
    modes: ['walk', 'tram', 'bus', 'taxi'],
    howTo: {
      ko: '중심가는 걸어서 다니고, 코포우 공원과 기차역은 트램·버스로 오갑니다.',
      en: 'Walk the centre; trams and buses run to Copou Park and the station.',
    },
    apps: [
    ],
  },
  suceava: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '중심가는 걸어서 다니고, 채색 수도원은 차를 빌리거나 투어로 갑니다.',
      en: 'Walk the centre; reach the painted monasteries by hire car or on a tour.',
    },
    apps: [
    ],
  },
  'sighetu-marmatiei': {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 근교 마을은 차를 빌리거나 버스로 갑니다.',
      en: 'Walk the town; reach the villages by hire car or bus.',
    },
    apps: [
    ],
  },
  // —— tr ——
  iznik: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '성벽 안 시내는 작아 걸어서 다닙니다.',
      en: 'The walled town is small and walkable.',
    },
    apps: [
    ],
  },
  assos: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을과 항구 사이는 걸어서 오르내리고, 바바칼레는 차가 편합니다.',
      en: 'Walk between village and harbour; a car is easiest for Babakale.',
    },
    apps: [
    ],
  },
  cesme: {
    modes: ['bus', 'walk', 'taxi', 'ferry'],
    howTo: {
      ko: '체슈메·알라차트·을르자 사이에 미니버스가 자주 다닙니다.',
      en: 'Minibuses run often between Çeşme, Alaçatı and Ilıca.',
    },
    apps: [
    ],
  },
  bergama: {
    modes: ['walk', 'taxi', 'bus'],
    howTo: {
      ko: '시내는 걸어서 다니고, 아크로폴리스는 케이블카, 아스클레피온은 택시가 편합니다.',
      en: 'Walk the town; take the cable car to the acropolis and a taxi to the Asklepion.',
    },
    apps: [
    ],
  },
  kusadasi: {
    modes: ['bus', 'walk', 'taxi'],
    howTo: {
      ko: '돌무쉬(미니버스)가 해변과 셀추크까지 다닙니다.',
      en: 'Dolmuş minibuses run to the beaches and Selçuk.',
    },
    apps: [
    ],
  },
  datca: {
    modes: ['bus', 'walk', 'taxi'],
    howTo: {
      ko: '반도 안 해변과 크니도스는 버스가 드물어 차가 편합니다.',
      en: 'Buses to the beaches and Knidos are sparse; a car is easiest.',
    },
    apps: [
    ],
  },
  dalyan: {
    modes: ['walk', 'ferry', 'bus', 'taxi'],
    howTo: {
      ko: '마을은 걸어서 다니고, 해변·유적·온천은 강배로 갑니다.',
      en: 'Walk the village; river boats go to the beach, ruins and springs.',
    },
    apps: [
    ],
  },
  kalkan: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '카쉬·파타라·페티예행 미니버스가 다닙니다.',
      en: 'Minibuses run to Kaş, Patara and Fethiye.',
    },
    apps: [
    ],
  },
  side: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '구시가는 차가 들어가지 않아 걸어서 다닙니다.',
      en: 'The old town is car-free; walk.',
    },
    apps: [
    ],
  },
  rize: {
    modes: ['bus', 'taxi', 'walk'],
    howTo: {
      ko: '아이데르행 미니버스는 여름에 주로 다니며, 계곡 투어를 이용하면 편합니다.',
      en: 'Minibuses to Ayder run mainly in summer; valley tours are easiest.',
    },
    apps: [
    ],
  },
  sinop: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 함실로스와 인제부룬은 택시가 편합니다.',
      en: 'Walk the town; take a taxi to Hamsilos and İnceburun.',
    },
    apps: [
    ],
  },
  amasya: {
    modes: ['walk', 'taxi', 'bus'],
    howTo: {
      ko: '강가 구시가는 걸어서 다니고, 성까지는 택시로 오릅니다.',
      en: 'Walk the riverside old town; take a taxi up to the castle.',
    },
    apps: [
    ],
  },
  kayseri: {
    modes: ['tram', 'bus', 'taxi', 'walk'],
    howTo: {
      ko: '트램이 시내와 버스 터미널을 잇습니다.',
      en: 'The tram links the centre and the bus station.',
    },
    apps: [
    ],
  },
  eskisehir: {
    modes: ['tram', 'bus', 'taxi', 'walk'],
    howTo: {
      ko: '트램이 역과 시내, 오둔파자르 근처를 잇습니다.',
      en: 'Trams link the station, the centre and Odunpazarı.',
    },
    apps: [
    ],
  },
  van: {
    modes: ['bus', 'taxi', 'walk'],
    howTo: {
      ko: '성채와 아크다마르 선착장은 돌무쉬나 택시로 갑니다.',
      en: 'Take a dolmuş or taxi to the fortress and the Akdamar pier.',
    },
    apps: [
    ],
  },
  nemrut: {
    modes: ['taxi', 'bus'],
    howTo: {
      ko: '대중교통으로 정상까지 갈 수 없어, 카흐타·카라도우트의 투어나 차를 이용합니다.',
      en: 'No public transport reaches the summit; take a tour from Kâhta or Karadut, or drive.',
    },
    apps: [
    ],
  },
  istanbul: {
    modes: ['metro', 'tram', 'bus', 'ferry', 'train', 'rideshare', 'taxi', 'walk'],
    airportToCity: {
      ko: 'IST: 메트로/하바버스. SAW: 버스·메트로 환승. 택시·Uber 가능.',
      en: 'IST: metro/Havaist. SAW: bus/metro links. Taxi/Uber available.',
    },
    howTo: {
      ko: 'Istanbulkart로 메트로·트램·버스·페리. 보스포러스 페리가 유용합니다.',
      en: 'Istanbulkart for metro, tram, bus, ferry. Bosphorus ferries are handy.',
    },
    apps: [
      ta('istanbulkart', { ko: '교통카드 충전·QR 탑승', en: 'Top up İstanbulkart, ride by QR' }),
      ta('citymapper'),
      ta('uber'),
    ],
    tip: {
      ko: '구시가(술탄아흐메트)는 트램+도보가 가장 편합니다.',
      en: 'Sultanahmet is easiest by tram + walking.',
    },
  },
  goreme: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Goreme: 기차·산악열차·버스·케이블카 조합이 기본입니다. 자동차 규제를 확인하세요.',
      en: 'Goreme usually needs train, mountain rail, bus, and cableways—check car restrictions.',
    },
    apps: [
      ta('uber'),
    ],
    tip: {
      ko: '산악·협곡 구간은 기상과 케이블카 운행을 미리 확인하세요.',
      en: 'In mountains/gorges, check weather and cableway status ahead.',
    },
  },
  ankara: {
    modes: ['metro', 'bus', 'tram', 'train', 'rideshare', 'taxi', 'walk'],
    howTo: {
      ko: 'Ankara: 메트로·트램·버스로 주요 지역을 이동합니다. 교통권·앱 티켓을 쓰세요.',
      en: 'In Ankara, metro/tram/bus cover main areas—use a city pass or app tickets.',
    },
    apps: [
      ta('ego-cepte', { ko: '시내 교통 공식 앱', en: 'Official transit app' }),
      ta('uber'),
    ],
  },
  izmir: {
    modes: ['metro', 'bus', 'tram', 'train', 'rideshare', 'taxi', 'walk'],
    howTo: {
      ko: 'Izmir: 메트로·트램·버스로 주요 지역을 이동합니다. 교통권·앱 티켓을 쓰세요.',
      en: 'In Izmir, metro/tram/bus cover main areas—use a city pass or app tickets.',
    },
    apps: [
      ta('uber'),
    ],
  },
  antalya: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Antalya: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Antalya is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
      ta('antalyakart', { ko: '시내 교통 공식 앱', en: 'Official transit app' }),
      ta('uber'),
    ],
  },
  bursa: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Bursa: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Bursa is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
      ta('bursakart', { ko: '노선·실시간', en: 'Routes, live times' }),
      ta('uber'),
    ],
  },
  trabzon: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Trabzon: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Trabzon is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
      ta('uber'),
    ],
  },
  selcuk: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내와 유적은 걸어서 다니고, 쉬린제와 해변은 돌무시(미니버스)를 탑니다.',
      en: 'Walk the town and sites; take a dolmuş (minibus) to Şirince and the beaches.',
    },
    apps: [
    ],
  },
  bodrum: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 반도의 마을과 해변은 돌무시(미니버스)를 탑니다.',
      en: 'Walk the town; take a dolmuş (minibus) to the villages and beaches of the peninsula.',
    },
    apps: [
    ],
  },
  fethiye: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 욀뤼데니즈·카야쾨이·사클르켄트는 돌무시(미니버스)를 탑니다.',
      en: 'Walk the town; take a dolmuş (minibus) to Ölüdeniz, Kayaköy and Saklıkent.',
    },
    apps: [
    ],
  },
  kas: {
    modes: ['walk', 'bus', 'taxi', 'ferry'],
    howTo: {
      ko: '마을은 걸어서 다니고, 해변과 유적은 돌무시나 택시, 섬은 배로 갑니다.',
      en: 'Walk the town; take a dolmuş or taxi to beaches and ruins, and a boat to the islands.',
    },
    apps: [
    ],
  },
  olympos: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을과 유적, 해변은 걸어서 다니고, 큰길까지는 미니버스나 택시를 탑니다.',
      en: 'Walk between the village, ruins and beach; a minibus or taxi links to the main road.',
    },
    apps: [
    ],
  },
  alanya: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내와 해변은 걸어서 다니고, 성은 케이블카나 시내버스로 오릅니다.',
      en: 'Walk the town and beaches; ride the cable car or a city bus up to the castle.',
    },
    apps: [
    ],
  },
  ayvalik: {
    modes: ['walk', 'bus', 'taxi', 'ferry'],
    howTo: {
      ko: '구시가는 걸어서 다니고, 쿤다섬과 해변은 시내버스나 배를 탑니다.',
      en: 'Walk the old town; take a city bus or boat to Cunda and the beaches.',
    },
    apps: [
    ],
  },
  canakkale: {
    modes: ['walk', 'bus', 'taxi', 'ferry'],
    howTo: {
      ko: '시내는 걸어서 다니고, 트로이는 돌무시, 갈리폴리는 페리와 투어를 이용합니다.',
      en: 'Walk the town; take a dolmuş to Troy, and the ferry plus a tour to Gallipoli.',
    },
    apps: [
    ],
  },
  konya: {
    modes: ['walk', 'tram', 'bus', 'taxi'],
    howTo: {
      ko: '볼거리는 걸어서 다니고, 기차역·버스터미널과 시내는 트램으로 잇습니다.',
      en: 'Walk between the sights; trams link the station and bus terminal with the centre.',
    },
    apps: [
    ],
  },
  safranbolu: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '구시가는 걸어서 다니고, 버스터미널과 신시가지 사이는 미니버스를 탑니다.',
      en: 'Walk the old town; minibuses link it with the bus terminal and new town.',
    },
    apps: [
    ],
  },
  amasra: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을은 걸어서 다니고, 바르튼까지 미니버스로 나가 장거리 버스를 갈아탑니다.',
      en: 'Walk the town; take a minibus to Bartın for long-distance buses.',
    },
    apps: [
    ],
  },
  edirne: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 보건 박물관과 버스터미널은 시내버스나 택시를 탑니다.',
      en: 'Walk the centre; take a city bus or taxi to the Health Museum and bus terminal.',
    },
    apps: [
    ],
  },
  kars: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 아니와 츨드르 호수는 택시나 투어를 이용합니다.',
      en: 'Walk the town; use a taxi or tour for Ani and Lake Çıldır.',
    },
    apps: [
    ],
  },
  gaziantep: {
    modes: ['walk', 'tram', 'bus', 'taxi'],
    howTo: {
      ko: '구시가는 걸어서 다니고, 모자이크 박물관은 트램이나 택시로 갑니다.',
      en: 'Walk the old town; take the tram or a taxi to the Mosaic Museum.',
    },
    apps: [
    ],
  },
  sanliurfa: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '구시가와 박물관은 걸어서 다니고, 괴베클리 테페와 하란은 택시나 투어를 이용합니다.',
      en: 'Walk the old town and museums; use a taxi or tour for Göbekli Tepe and Harran.',
    },
    apps: [
    ],
  },
  mardin: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '구시가는 걸어서 다니고, 근교 수도원과 유적은 택시나 투어를 이용합니다.',
      en: 'Walk the old town; use a taxi or tour for the monasteries and ruins nearby.',
    },
    apps: [
    ],
  },
  pamukkale: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: '마을과 석회 테라스는 걸어서 다니고, 데니즐리 기차역·버스터미널까지는 돌무시(미니버스)로 20분쯤입니다.',
      en: 'Walk the village and travertines; a dolmuş (minibus) takes about 20 minutes to Denizli’s station and bus terminal.',
    },
    apps: [
      ta('uber'),
    ],
  },
  // —— ge ——
  tbilisi: {
    modes: ['metro', 'bus', 'train', 'rideshare', 'taxi', 'walk'],
    airportToCity: {
      ko: '버스 337 또는 택시/Bolt 약 30–40분.',
      en: 'Bus 337 or taxi/Bolt ~30–40 min.',
    },
    howTo: {
      ko: 'MetroMoney 카드. 메트로 2개 노선 + 버스. 언덕은 케이블카·푸니쿨라.',
      en: 'MetroMoney card. Two metro lines + buses; cable car/funicular for hills.',
    },
    apps: [
      ta('bolt', { ko: '우버 없음 · Yandex도 흔함', en: 'No Uber; Yandex Go also common' }),
    ],
  },
  batumi: {
    modes: ['ferry', 'bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Batumi: 페리·버스·도보를 조합합니다. 배 시간표를 먼저 확인하세요.',
      en: 'Combine ferry, bus, and walking in Batumi. Check boat timetables first.',
    },
    apps: [
      ta('bolt', { ko: '우버 없음 · Yandex도 흔함', en: 'No Uber; Yandex Go also common' }),
    ],
  },
  kutaisi: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Kutaisi: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Kutaisi is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
      ta('bolt', { ko: '우버 없음 · Yandex도 흔함', en: 'No Uber; Yandex Go also common' }),
    ],
  },
  stepantsminda: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Stepantsminda: 기차·산악열차·버스·케이블카 조합이 기본입니다. 자동차 규제를 확인하세요.',
      en: 'Stepantsminda usually needs train, mountain rail, bus, and cableways—check car restrictions.',
    },
    apps: [
      ta('bolt', { ko: '우버 없음 · Yandex도 흔함', en: 'No Uber; Yandex Go also common' }),
    ],
    tip: {
      ko: '산악·협곡 구간은 기상과 케이블카 운행을 미리 확인하세요.',
      en: 'In mountains/gorges, check weather and cableway status ahead.',
    },
  },
  mtskheta: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '구시가는 걸어서 다니고, 즈바리 수도원은 택시로 오릅니다.',
      en: 'Walk the old town; take a taxi up to Jvari.',
    },
    apps: [
    ],
  },
  gori: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 우플리스치헤와 아테니는 택시를 이용합니다.',
      en: 'Walk the town; take a taxi to Uplistsikhe and Ateni.',
    },
    apps: [
    ],
  },
  akhaltsikhe: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 바르지아와 사파라는 택시나 투어를 이용합니다.',
      en: 'Walk the town; use a taxi or tour for Vardzia and Sapara.',
    },
    apps: [
    ],
  },
  borjomi: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내와 공원은 걸어서 다니고, 근교는 택시나 마르슈루트카를 탑니다.',
      en: 'Walk the town and park; take a taxi or marshrutka further out.',
    },
    apps: [
    ],
  },
  telavi: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 수도원과 와이너리는 택시를 하루 빌려 도는 것이 편합니다.',
      en: 'Walk the town; hiring a taxi for the day is easiest for the monasteries and wineries.',
    },
    apps: [
    ],
  },
  zugdidi: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 메스티아와 아나클리아는 마르슈루트카나 택시를 탑니다.',
      en: 'Walk the town; take a marshrutka or taxi to Mestia and Anaklia.',
    },
    apps: [
    ],
  },
  mestia: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을은 걸어서 다니고, 빙하와 우슈굴리는 사륜구동 택시나 투어를 이용합니다.',
      en: 'Walk the village; use a 4×4 taxi or tour for the glacier and Ushguli.',
    },
    apps: [
    ],
  },
  sighnaghi: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: 'Sighnaghi: 시내버스·도보가 기본입니다. 인근 도시는 기차·장거리 버스를 이용하세요.',
      en: 'Sighnaghi is mainly local buses and walking. Use trains or coaches for nearby cities.',
    },
    apps: [
    ],
  },
  kyiv: {
    modes: ['metro', 'bus', 'tram', 'rideshare', 'taxi', 'walk'],
    howTo: {
      ko: '메트로 3개 노선이 뼈대. 버스·트램을 함께 씁니다.',
      en: 'Three metro lines form the backbone; combine with buses and trams.',
    },
    apps: [ta('bolt')],
  },
  lviv: {
    modes: ['tram', 'bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: '트램·버스망이 촘촘한 도보 친화 구시가입니다.',
      en: 'Dense tram/bus network; the old town itself is walkable.',
    },
    apps: [ta('bolt')],
  },
  odesa: {
    modes: ['tram', 'bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: '트램·버스가 기본. 해안 지구는 도보로 충분합니다.',
      en: 'Trams and buses are standard; the seafront district is walkable.',
    },
    apps: [ta('bolt')],
  },
  chisinau: {
    modes: ['bus', 'tram', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: '트롤리버스·버스망이 시내 전역을 덮습니다.',
      en: 'Trolleybus and bus network covers the whole city.',
    },
    apps: [ta('bolt')],
  },
  'orheiul-vechi': {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: '키시너우에서 투어나 렌터카로 당일치기하기 좋습니다.',
      en: 'Best as a day trip from Chișinău by tour or rental car.',
    },
    apps: [],
  },
  soroca: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: '키시너우에서 버스나 렌터카로 이동합니다.',
      en: 'Reach it from Chișinău by bus or rental car.',
    },
    apps: [],
  },
  saharna: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을과 협곡은 걸어서 다니고, 티포바는 택시나 차로 갑니다.',
      en: 'Walk the village and gorge; reach Țipova by taxi or car.',
    },
    apps: [
    ],
  },
  purcari: {
    modes: ['bus', 'taxi', 'walk'],
    howTo: {
      ko: '대중교통이 드물어 키시너우에서 차나 택시, 와이너리 투어로 많이 갑니다.',
      en: 'Public transport is sparse; most people come from Chișinău by car, taxi or a winery tour.',
    },
    apps: [
    ],
  },
  comrat: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 근교는 택시나 차로 갑니다.',
      en: 'Walk the town; take a taxi or car for the surroundings.',
    },
    apps: [
    ],
  },
  yerevan: {
    modes: ['metro', 'bus', 'rideshare', 'taxi', 'walk'],
    howTo: {
      ko: '단일 메트로 노선 + 버스망을 씁니다.',
      en: 'A single metro line plus a bus network.',
    },
    apps: [],
  },
  gyumri: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: '예레반에서 마슈루트카·기차로 이동합니다.',
      en: 'Reach it from Yerevan by marshrutka or train.',
    },
    apps: [],
  },
  dilijan: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: '예레반에서 마슈루트카로 약 2시간입니다.',
      en: 'About 2 hours from Yerevan by marshrutka.',
    },
    apps: [],
  },
  vagharshapat: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '대성당과 교회들은 걸어서 다니고, 즈바르트노츠는 택시나 예레반행 미니버스로 들릅니다.',
      en: 'Walk between the cathedral and churches; take a taxi or a Yerevan minibus to Zvartnots.',
    },
    apps: [
    ],
  },
  garni: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '신전과 협곡은 걸어서 다니고, 게하르트는 택시를 탑니다. 예레반에서 택시나 투어로 함께 도는 경우가 많습니다.',
      en: 'Walk the temple and gorge; take a taxi to Geghard. Many combine both by taxi or tour from Yerevan.',
    },
    apps: [
    ],
  },
  sevan: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내에서 반도까지는 택시가 편하고, 노라투스는 택시로 다녀옵니다.',
      en: 'A taxi is easiest from town to the peninsula and to Noratus.',
    },
    apps: [
    ],
  },
  alaverdi: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '수도원과 마을 사이는 택시를 타는 것이 편합니다.',
      en: 'Taxis are easiest between the monasteries and villages.',
    },
    apps: [
    ],
  },
  yeghegnadzor: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '근교는 택시를 하루 빌려 도는 것이 편합니다.',
      en: 'Hiring a taxi for the day is easiest for the surroundings.',
    },
    apps: [
    ],
  },
  jermuk: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '작은 도시라 걸어서 다니고, 그네방크는 택시로 다녀옵니다.',
      en: 'A small town on foot; take a taxi to Gndevank.',
    },
    apps: [
    ],
  },
  goris: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 타테브의 날개 할리조르 역까지는 택시를 탑니다.',
      en: 'Walk the town; take a taxi to the Halidzor station of the Wings of Tatev.',
    },
    apps: [
    ],
  },
  baku: {
    modes: ['metro', 'bus', 'rideshare', 'taxi', 'walk'],
    howTo: {
      ko: '메트로 3개 노선 + BakıKart 버스를 씁니다.',
      en: 'Three metro lines plus BakıKart buses.',
    },
    apps: [
      ta('baku-metropolitan', { ko: '시내 교통 공식 앱', en: 'Official transit app' }),
      ta('bolt'),
    ],
  },
  sheki: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: '바쿠에서 버스로 약 5~6시간입니다.',
      en: 'About 5–6 hours from Baku by bus.',
    },
    apps: [ta('bolt')],
  },
  gabala: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: '바쿠에서 버스나 렌터카로 이동합니다.',
      en: 'Reach it from Baku by bus or rental car.',
    },
    apps: [ta('bolt')],
  },
  quba: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내와 붉은 마을은 걸어서 다니고, 히날루그는 택시나 사륜구동차를 빌립니다.',
      en: 'Walk the town and the Red Settlement; hire a taxi or 4x4 for Khinalug.',
    },
    apps: [
    ],
  },
  shamakhi: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 디리 바바 영묘는 바쿠를 오가는 버스나 택시로 들릅니다.',
      en: 'Walk the town; stop at Diri Baba by taxi or on the Baku bus.',
    },
    apps: [
    ],
  },
  lahij: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 이스마일리에서 택시나 미니버스로 오갑니다.',
      en: 'Walk the village; taxis and minibuses run from Ismayilli.',
    },
    apps: [
    ],
  },
  qakh: {
    modes: ['walk', 'taxi', 'bus'],
    howTo: {
      ko: '일리수와 근교는 택시를 하루 빌려 도는 게 편합니다.',
      en: 'Hiring a taxi for the day is the easiest way to Ilisu and around.',
    },
    apps: [
    ],
  },
  ganja: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '중심가는 걸어서 다니고, 니자미 영묘와 괴이괼은 택시를 탑니다.',
      en: 'Walk the centre; take a taxi to the Nizami Mausoleum and Lake Goygol.',
    },
    apps: [
    ],
  },
  lankaran: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '시내는 걸어서 다니고, 히르칸 국립공원은 택시를 탑니다.',
      en: 'Walk the town; take a taxi to Hirkan National Park.',
    },
    apps: [
    ],
  },
  'san-marino-city': {
    modes: ['walk', 'taxi', 'bus'],
    howTo: {
      ko: '구시가는 전부 도보권입니다. 케이블카로 보르고 마조레와 연결됩니다.',
      en: 'The old town is entirely walkable; a cable car links to Borgo Maggiore.',
    },
    apps: [],
  },
  'borgo-maggiore': {
    modes: ['walk', 'taxi', 'bus'],
    howTo: {
      ko: '케이블카로 산마리노 시와 몇 분 만에 연결됩니다.',
      en: 'A few minutes from the City of San Marino by cable car.',
    },
    apps: [],
  },
  serravalle: {
    modes: ['bus', 'taxi', 'walk'],
    howTo: {
      ko: '볼거리가 흩어져 있어 차나 택시가 편합니다. 리미니–산마리노 버스가 도가나를 지나갑니다.',
      en: 'The sights are spread out, so a car or taxi is easiest; the Rimini–San Marino bus runs through Dogana.',
    },
    apps: [
    ],
  },
  pristina: {
    modes: ['bus', 'taxi', 'rideshare', 'walk'],
    howTo: {
      ko: '시내버스망과 도보로 대부분 이동 가능합니다.',
      en: 'Most of the city is reachable by local bus or on foot.',
    },
    apps: [],
  },
  prizren: {
    modes: ['bus', 'taxi', 'walk'],
    howTo: {
      ko: '프리슈티나에서 버스로 약 1시간입니다.',
      en: 'About 1 hour from Pristina by bus.',
    },
    apps: [],
  },
  gjakova: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '바자르와 시내는 걸어서 다닙니다. 테르지 다리는 택시나 차로 갑니다.',
      en: 'Walk the bazaar and centre; take a taxi or car to the Terzi Bridge.',
    },
    apps: [
    ],
  },
  rahovec: {
    modes: ['walk', 'bus', 'taxi'],
    howTo: {
      ko: '마을은 걸어서 다니고, 와이너리와 전망대는 택시나 차가 편합니다.',
      en: 'Walk the town; a taxi or car is easiest for the wineries and viewpoint.',
    },
    apps: [
    ],
  },
  peja: {
    modes: ['bus', 'taxi', 'walk'],
    howTo: {
      ko: '프리슈티나에서 버스로 약 1시간입니다.',
      en: 'About 1 hour from Pristina by bus.',
    },
    apps: [],
  },
  // —— im (Isle of Man Bus & Rail) ——
  douglas: {
    modes: ['bus', 'train', 'tram', 'taxi', 'walk'],
    airportToCity: {
      ko: '로널즈웨이 공항 정문에서 왼쪽으로 45m쯤 가면 버스 정류장이 있습니다. 더글러스행은 붐비는 시간에 20분마다 다닙니다.',
      en: 'The bus stand is about 45 m left of Ronaldsway Airport’s main entrance; buses to Douglas run every 20 minutes at peak times.',
    },
    howTo: {
      ko: '로드 스트리트 버스 환승장에서 섬 모든 노선으로 갈아탑니다. 해변 산책로에는 말이 끄는 트램이 다니고, 전기 철도는 락시·램지로, 증기 철도는 캐슬타운·포트에린으로 갑니다.',
      en: 'Lord Street interchange connects every bus route. A horse tram runs along the promenade, the electric railway goes to Laxey and Ramsey, and the steam railway to Castletown and Port Erin.',
    },
    apps: [],
    tip: {
      ko: '옛 철도들은 계절에 따라 운행합니다. 버스와 옛 철도를 함께 탈 거라면 고 익스플로어 카드가 편합니다.',
      en: 'The heritage railways run seasonally; Go Explore covers both buses and heritage trains.',
    },
  },
  castletown: {
    modes: ['bus', 'train', 'walk'],
    airportToCity: {
      ko: '공항이 마을 바로 옆입니다. 공항에서 남쪽으로 가는 버스가 캐슬타운을 거칩니다.',
      en: 'The airport is right next to town; southbound buses from the airport call at Castletown.',
    },
    howTo: {
      ko: '마을은 걸어서 돌아봅니다. 더글러스와 포트에린 사이를 버스와 증기 철도(계절 운행)가 잇습니다.',
      en: 'Walk the town; buses and the seasonal steam railway link it with Douglas and Port Erin.',
    },
    apps: [],
  },
  laxey: {
    modes: ['train', 'bus', 'walk'],
    howTo: {
      ko: '더글러스 더비 캐슬에서 맨크스 전기 철도로 오고, 버스도 다닙니다. 마을 안은 걸어서 다닙니다.',
      en: 'Come from Derby Castle in Douglas on the Manx Electric Railway, or by bus; walk around the village.',
    },
    apps: [
    ],
  },
  ramsey: {
    modes: ['bus', 'train', 'walk'],
    howTo: {
      ko: '시내는 걸어서 다니고, 더글러스까지는 버스나 계절 운행 전기 철도로 갑니다.',
      en: 'Walk the town; buses and the seasonal electric railway run to Douglas.',
    },
    apps: [
    ],
  },
  'port-erin': {
    modes: ['bus', 'train', 'walk'],
    howTo: {
      ko: '마을은 걸어서 다니고, 캐슬타운·더글러스까지 버스와 계절 운행 증기 철도가 다닙니다.',
      en: 'Walk the village; buses and the seasonal steam railway run to Castletown and Douglas.',
    },
    apps: [
    ],
  },
  peel: {
    modes: ['bus', 'walk'],
    airportToCity: {
      ko: '공항 버스를 타고 더글러스 빅토리아 스트리트에서 내린 뒤, 125m쯤 걸어 로드 스트리트 환승장에서 필행 버스로 갈아탑니다.',
      en: 'Take an airport bus to Victoria Street in Douglas, walk about 125 m to Lord Street interchange and change for Peel.',
    },
    howTo: {
      ko: '항구와 성, 해변이 가까워 걸어서 다닙니다.',
      en: 'Harbour, castle and beach are all within walking distance.',
    },
    apps: [],
  },
  // —— je, gg (Visit Jersey, Visit Guernsey, Sark Tourism) ——
  'st-helier': {
    modes: ['bus', 'ferry', 'taxi', 'bike', 'walk'],
    airportToCity: {
      ko: '15번·12번 버스가 공항과 리버레이션 버스터미널을 잇습니다.',
      en: 'Routes 15 and 12 link the airport with Liberation Station.',
    },
    howTo: {
      ko: '섬 버스는 대부분 리버레이션 버스터미널에서 출발합니다. 월~토요일에는 시내를 도는 버스도 있습니다.',
      en: 'Most island buses start at Liberation Station; a town service runs Monday to Saturday.',
    },
    apps: [ta('libertybus', { ko: '표·실시간 위치', en: 'Tickets and live buses' })],
    tip: {
      ko: '터미널에서 무료 시간표를 받을 수 있습니다.',
      en: 'Free printed timetables are available at Liberation Station.',
    },
  },
  'st-aubin': {
    modes: ['bus', 'walk'],
    howTo: {
      ko: '세인트헬리어 리버레이션 버스터미널에서 15번 버스(공항행)가 세인트오뱅을 지납니다.',
      en: 'Route 15 (to the airport) runs from Liberation Station in St Helier through St Aubin.',
    },
    apps: [
      ta('libertybus'),
    ],
  },
  'st-brelade': {
    modes: ['bus', 'walk'],
    howTo: {
      ko: '세인트헬리어 리버레이션 버스터미널에서 버스로 갑니다. 코르비에르 등대는 22번 버스가 지납니다.',
      en: 'Buses run from Liberation Station in St Helier; route 22 passes La Corbière.',
    },
    apps: [
      ta('libertybus'),
    ],
  },
  'st-ouen': {
    modes: ['bus', 'walk'],
    howTo: {
      ko: '세인트헬리어 리버레이션 버스터미널에서 22번 버스가 공항·코르비에르를 지나 해변 북쪽 레탁까지 갑니다.',
      en: 'Route 22 runs from Liberation Station in St Helier via the airport and La Corbière to L’Etacq at the north end of the bay.',
    },
    apps: [
      ta('libertybus'),
    ],
  },
  gorey: {
    modes: ['bus', 'walk'],
    howTo: {
      ko: '세인트헬리어 리버레이션 버스터미널에서 1번·1A번 버스가 고리 마을(몽오르게이 성)로 갑니다.',
      en: 'Routes 1 and 1A run from Liberation Station in St Helier to Gorey village and Mont Orgueil Castle.',
    },
    apps: [ta('libertybus')],
  },
  'st-peter-port': {
    modes: ['bus', 'ferry', 'taxi', 'walk'],
    howTo: {
      ko: '섬 버스는 타운 터미너스에서 출발하고 비접촉 결제만 받습니다. 사크·험섬으로 가는 배는 세인트피터포트 항구에서 탑니다.',
      en: 'Island buses leave from the Town Terminus and take contactless payment only; boats to Sark and Herm sail from St Peter Port Harbour.',
    },
    apps: [ta('buses-gg', { ko: '실시간 버스', en: 'Live bus times' })],
  },
  herm: {
    modes: ['ferry', 'walk'],
    howTo: {
      ko: '세인트피터포트에서 트래블 트라이던트 배가 연중 다닙니다. 섬에는 차가 없어 걸어서 다닙니다. 썰물 땐 항구 대신 로자이어 계단에 배가 닿습니다.',
      en: 'Travel Trident boats run from St Peter Port all year. There are no cars, so you walk; at low tide boats use the Rosaire Steps instead of the harbour.',
    },
    apps: [
    ],
  },
  alderney: {
    modes: ['walk', 'taxi'],
    howTo: {
      ko: '섬이 작아 대부분 걸어 다니고, 택시와 자전거도 있습니다. 여름 주말엔 철도가 등대까지 다닙니다.',
      en: 'The island is small enough to walk, with taxis and bikes too; on summer weekends the railway runs to the lighthouse.',
    },
    apps: [
    ],
  },
  sark: {
    modes: ['ferry', 'bike', 'walk'],
    howTo: {
      ko: '차가 없는 섬입니다. 마슬린 항구에서 트랙터 버스(현금·카드)를 타고 언덕을 오르거나 걸어 올라갑니다. 마을에서 자전거를 빌릴 수 있습니다.',
      en: 'A car-free island: from Maseline Harbour ride the tractor bus up the hill (cash or card) or walk; bikes can be hired in the village.',
    },
    apps: [],
    tip: {
      ko: '이름표를 단 짐은 배에서 숙소까지 배달해 줍니다. 길에서는 왼쪽으로 다니고, 자전거는 오솔길·절벽길에서 타면 안 됩니다.',
      en: 'Labelled luggage is delivered from the boat to your lodging. Keep left on the lanes; no cycling on footpaths or cliff paths.',
    },
  },
  // —— fo (SSL, Visit Faroe Islands) ——
  torshavn: {
    modes: ['bus', 'ferry', 'taxi', 'walk'],
    airportToCity: {
      ko: '바가르 공항에서 SSL 300번 버스가 토르스하운까지 갑니다. 렌터카는 공항에서 바로 빌릴 수 있습니다.',
      en: 'SSL route 300 runs from Vágar Airport to Tórshavn; rental cars are available at the airport.',
    },
    howTo: {
      ko: '섬과 섬 사이는 SSL 버스와 여객선으로 다닙니다. 키르큐뵈르 마을도 토르스하운 주변을 도는 버스로 갈 수 있습니다.',
      en: 'SSL buses and ferries link the islands; Kirkjubøur is reachable on the bus around Tórshavn.',
    },
    apps: [],
    tip: {
      ko: '날씨로 운행이 자주 취소되니 ssl.fo 공지를 확인하세요. 운전할 때는 도로 위의 양을 조심하세요.',
      en: 'Weather often cancels departures—check ssl.fo. Watch for sheep on the roads.',
    },
  },
  vagar: {
    modes: ['bus', 'ferry', 'walk'],
    howTo: {
      ko: '300번 버스가 토르스하운–공항–쇠르보우구르를, 350번이 쇠르보우구르에서 뵈르·가사달루르까지 갑니다. 미키네스섬행 배는 쇠르보우구르에서 탑니다.',
      en: 'Route 300 runs Tórshavn–airport–Sørvágur and route 350 continues to Bøur and Gásadalur; the boat to Mykines leaves from Sørvágur.',
    },
    apps: [],
  },
  eysturoy: {
    modes: ['bus', 'walk'],
    howTo: {
      ko: '토르스하운에서 400번 버스를 타고 다리 건너 오위라르바키에서 내린 뒤 200번(에이디)·201번(갸우그)으로 갈아탑니다.',
      en: 'Take route 400 from Tórshavn to Oyrarbakki, just over the bridge, then change to route 200 for Eiði or 201 for Gjógv.',
    },
    apps: [],
    tip: {
      ko: '마을로 가는 버스는 하루 몇 번뿐이라 돌아오는 시간을 먼저 확인하세요.',
      en: 'Village buses run only a few times a day—check the return times first.',
    },
  },
  klaksvik: {
    modes: ['bus', 'ferry', 'walk'],
    howTo: {
      ko: '토르스하운에서 400번 버스가 다닙니다. 칼소이섬은 배, 비더레이디는 버스나 차로 갑니다.',
      en: 'Route 400 runs from Tórshavn; take the boat to Kalsoy and a bus or car to Viðareiði.',
    },
    apps: [
    ],
  },
  sandoy: {
    modes: ['bus', 'walk'],
    howTo: {
      ko: '해저 터널 개통 뒤 토르스하운에서 버스와 차로 갑니다. 버스는 자주 다니지 않으니 시간표를 확인하세요.',
      en: 'Since the tunnel opened, buses and cars run from Tórshavn; buses are infrequent, so check the timetable.',
    },
    apps: [
    ],
  },
  suduroy: {
    modes: ['ferry', 'bus', 'walk'],
    howTo: {
      ko: '토르스하운에서 스미릴호로 크람바탕기에 닿습니다. 섬 안은 700번(트뵈로위리~숨바)·701번(퍼민~산드비크) 버스가 다닙니다.',
      en: 'The Smyril sails from Tórshavn to Krambatangi; on the island, bus 700 runs Tvøroyri–Sumba and 701 Fámjin–Sandvík.',
    },
    apps: [
    ],
  },
  // —— gl (Visit Greenland) ——
  nuuk: {
    modes: ['bus', 'taxi', 'bike', 'walk'],
    airportToCity: {
      ko: '누크 버스(Nuup Bussii) 3번이 공항에 가지만 비행기 시간에 맞추지는 않습니다. 택시는 미리 부르는 편이 좋습니다.',
      en: 'Nuup Bussii line 3 serves the airport but is not timed to flights; pre-book a taxi if you can.',
    },
    howTo: {
      ko: '시내 중심은 걸어서 다닐 만합니다. 버스 4개 노선이 시내 거의 전체를 다니고, 차내에서 동전으로 낼 수 있습니다.',
      en: 'The centre is walkable; four bus lines cover almost all of Nuuk, and coins are accepted on board.',
    },
    apps: [ta('air-greenland', { ko: '국내선', en: 'Domestic flights' })],
  },
  ilulissat: {
    modes: ['bus', 'taxi', 'walk'],
    airportToCity: {
      ko: '큰 호텔들은 공항과 시내를 오가는 셔틀을 운행합니다. 택시도 있습니다.',
      en: 'The larger hotels run airport and town shuttles; taxis are available.',
    },
    howTo: {
      ko: '대부분 걸어서 다니지만 마을이 꽤 넓습니다. 버스는 붐비는 시간 20분, 그 밖에는 30~40분 간격입니다.',
      en: 'Most visitors walk, though the town is spread out; buses run every 20 minutes at peak and every 30–40 otherwise.',
    },
    apps: [ta('air-greenland', { ko: '국내선', en: 'Domestic flights' })],
  },
  kangerlussuaq: {
    modes: ['bus', 'walk'],
    airportToCity: {
      ko: '공항 맞은편 기념품 가게 앞에 버스 정류장이 있습니다. 숙소에 마중을 부탁할 수도 있습니다.',
      en: 'A bus stop faces the souvenir shops outside the airport, or arrange a transfer with your lodging.',
    },
    howTo: {
      ko: '마을이 활주로 양쪽으로 퍼져 있습니다. 버스는 약 30분마다 다니고 요금은 현금으로만 냅니다(거스름돈 있음).',
      en: 'The settlement straddles the runway; buses call about every 30 minutes and take cash only (change given).',
    },
    apps: [ta('air-greenland', { ko: '국내선', en: 'Domestic flights' })],
  },
  sisimiut: {
    modes: ['bus', 'walk'],
    howTo: {
      ko: '시내는 걸어서 다닙니다. 다른 도시와는 도로가 없어 비행기나 배로 갑니다.',
      en: 'Walk around town; there are no roads to other towns, so fly or take a boat.',
    },
    apps: [
      ta('air-greenland', { ko: '국내선', en: 'Domestic flights' }),
    ],
  },
  qaqortoq: {
    modes: ['walk'],
    howTo: {
      ko: '마을은 걸어서 다닙니다. 다른 마을과는 도로가 없어 비행기·헬리콥터·배로 갑니다.',
      en: 'Walk around town; there are no roads to other places, so fly, take a helicopter or a boat.',
    },
    apps: [
      ta('air-greenland', { ko: '국내선', en: 'Domestic flights' }),
    ],
  },
  tasiilaq: {
    modes: ['walk'],
    howTo: {
      ko: '쿨루수크 공항에서 헬리콥터(약 24km)로 들어옵니다. 마을은 걸어서 다니고, 주변은 헬리콥터나 배로 갑니다.',
      en: 'Fly into Kulusuk and take the helicopter (about 24 km); walk around town and use helicopters or boats beyond.',
    },
    apps: [
      ta('air-greenland', { ko: '국내선', en: 'Domestic flights' }),
    ],
  },
  // —— ru (airport and operator sites) ——
  moscow: {
    modes: ['metro', 'train', 'bus', 'tram', 'taxi', 'walk'],
    airportToCity: {
      ko: '아에로엑스프레스: 셰레메티예보–벨로루스키역 46분, 도모데도보–파벨레츠키역 약 45분. 브누코보 노선은 2024년 7월부터 운행하지 않습니다.',
      en: 'Aeroexpress: Sheremetyevo–Belorussky station 46 min, Domodedovo–Paveletsky about 45 min. The Vnukovo line has not run since July 2024.',
    },
    howTo: {
      ko: '교통카드 트로이카는 지하철 매표소와 자동판매기에서 사고 충전하며, 지하철·버스·트램에 씁니다.',
      en: 'Buy and top up a Troika card at metro ticket offices and machines; it works on the metro, buses and trams.',
    },
    apps: [
      ta('moscow-metro', { ko: '지하철 공식', en: 'Official metro app' }),
      ta('moscow-transport', { ko: '모스크바 교통국', en: 'City transport department' }),
      ta('yandex-go', { ko: '택시', en: 'Taxis' }),
    ],
    tip: {
      ko: '해외 발급 카드는 쓸 수 없으니 트로이카는 현금으로 충전하세요. 아에로엑스프레스 시간표는 수시로 바뀌니 출발 전 확인하세요.',
      en: 'Foreign-issued cards do not work, so top up Troika with cash; Aeroexpress timetables change often.',
    },
  },
  'saint-petersburg': {
    modes: ['metro', 'bus', 'tram', 'train', 'taxi', 'walk'],
    airportToCity: {
      ko: '풀코보 공항에서 39번 버스와 39Э 급행버스가 지하철 모스콥스카야역까지 갑니다.',
      en: 'Bus 39 and express 39Э run from Pulkovo Airport to Moskovskaya metro station.',
    },
    howTo: {
      ko: '교통카드 포도로즈니크로 지하철·버스·트램을 탑니다. 모스크바행 기차는 모스크바역에서 출발합니다.',
      en: 'Use the Podorozhnik card on the metro, buses and trams; trains to Moscow leave from Moskovsky station.',
    },
    apps: [ta('podorozhnik', { ko: '교통카드', en: 'Transport card' }), ta('yandex-go', { ko: '택시', en: 'Taxis' })],
  },
  kazan: {
    modes: ['metro', 'bus', 'train', 'taxi', 'walk'],
    airportToCity: {
      ko: '공항과 카잔 교외선 역 사이를 전동차가 약 30분에 잇습니다. 낮에는 197번 시내버스도 다닙니다.',
      en: 'A suburban train links the airport with Kazan in about 30 minutes; city bus 197 also runs during the day.',
    },
    howTo: {
      ko: '크렘린과 바우만 거리 일대는 걸어서 다닙니다. 시내는 지하철과 버스로 이동합니다.',
      en: 'Walk around the Kremlin and Bauman Street; the metro and buses cover the rest.',
    },
    apps: [ta('yandex-go', { ko: '택시', en: 'Taxis' }), ta('yandex-maps', { ko: '길찾기', en: 'Routes' })],
  },
  suzdal: {
    modes: ['bus', 'taxi', 'walk'],
    howTo: {
      ko: '수즈달에는 철도가 없습니다. 모스크바에서 기차로 블라디미르까지 간 뒤 버스로 갈아탑니다. 마을은 걸어서 돌아봅니다.',
      en: 'Suzdal has no railway: take a train from Moscow to Vladimir and a bus from there. The town is walkable.',
    },
    apps: [ta('yandex-maps', { ko: '길찾기', en: 'Routes' })],
  },
  vladivostok: {
    modes: ['bus', 'train', 'ferry', 'taxi', 'walk'],
    airportToCity: {
      ko: '공항(크네비치)역에서 블라디보스토크역까지 엑스프레스 프리모리야의 전동차가 다닙니다.',
      en: 'Express Primorya suburban trains run from the airport (Knevichi) to Vladivostok station.',
    },
    howTo: {
      ko: '블라디보스토크역은 시베리아 횡단철도의 종착역이며, 여객선 터미널에서 한국 동해항으로 가는 배가 있습니다.',
      en: 'Vladivostok station is the Trans-Siberian terminus, and a ferry to Donghae in Korea sails from the sea terminal.',
    },
    apps: [ta('yandex-go', { ko: '택시', en: 'Taxis' }), ta('yandex-maps', { ko: '길찾기', en: 'Routes' })],
  },
  khabarovsk: {
    modes: ['bus', 'tram', 'train', 'taxi', 'walk'],
    airportToCity: {
      ko: '트롤리버스 1번이 공항과 아무르강 가까운 콤소몰스카야 광장을 잇습니다. 2·3번은 공항–기차역을 도는 노선입니다.',
      en: 'Trolleybus 1 links the airport with Komsomolskaya Square near the Amur; lines 2 and 3 loop via the railway station.',
    },
    howTo: {
      ko: '시내는 트롤리버스·버스로 다닙니다. 하바롭스크-1역에 시베리아 횡단철도가 섭니다.',
      en: 'Trolleybuses and buses cover the city; Trans-Siberian trains stop at Khabarovsk-1.',
    },
    apps: [ta('yandex-go', { ko: '택시', en: 'Taxis' }), ta('yandex-maps', { ko: '길찾기', en: 'Routes' })],
  },
  irkutsk: {
    modes: ['bus', 'tram', 'train', 'taxi', 'walk'],
    airportToCity: {
      ko: '공항이 시내에서 가까워 트롤리버스와 시내버스로 중심가까지 갑니다.',
      en: 'The airport is close to town, with trolleybuses and city buses to the centre.',
    },
    howTo: {
      ko: '시내는 트롤리버스·버스로 다닙니다. 이르쿠츠크 여객역에 시베리아 횡단철도가 섭니다.',
      en: 'Trolleybuses and buses cover the city; Trans-Siberian trains stop at Irkutsk-Passazhirsky.',
    },
    apps: [ta('yandex-go', { ko: '택시', en: 'Taxis' }), ta('yandex-maps', { ko: '길찾기', en: 'Routes' })],
  },
  // —— xc (UK travel advice; enter through the south) ——
  'north-nicosia': {
    modes: ['bus', 'taxi', 'walk'],
    airportToCity: {
      ko: '남쪽 라르나카 공항으로 들어와 남니코시아에서 그린라인 검문소를 걸어서 건너는 것이 외교부 권고 경로입니다.',
      en: 'Fly into Larnaca in the south and cross the Green Line on foot in Nicosia—the route the Korean Foreign Ministry advises.',
    },
    howTo: {
      ko: '레드라 팰리스와 레드라·로크마즈 거리 검문소는 보행자 전용입니다. 성벽 안 구시가는 걸어서 돌아보고, 키레니아·파마구스타는 버스나 돌무시로 갑니다.',
      en: 'The Ledra Palace and Ledra/Lokmacı Street crossings are for pedestrians only. Walk the walled old town; take buses or dolmuş to Kyrenia and Famagusta.',
    },
    apps: [],
    tip: {
      ko: '저녁과 일요일에는 버스가 줄어듭니다. 택시는 타기 전에 요금을 정하세요.',
      en: 'Buses thin out in the evening and on Sundays; agree taxi fares before you ride.',
    },
  },
  kyrenia: {
    modes: ['bus', 'taxi', 'walk'],
    howTo: {
      ko: '북니코시아에서 버스로 옵니다. 옛 항구와 성은 걸어서 돌아봅니다.',
      en: 'Come by bus from North Nicosia; walk the old harbour and castle.',
    },
    apps: [],
    tip: {
      ko: '남쪽에서 빌린 차는 북쪽에서 쓸 보험을 따로 들어야 합니다.',
      en: 'Cars hired in the south need separate insurance for the north.',
    },
  },
  famagusta: {
    modes: ['bus', 'taxi', 'walk'],
    howTo: {
      ko: '북니코시아에서 버스·돌무시로 옵니다. 성벽 안 구시가는 걸어서 다닙니다. 바로샤 지역은 외교부 3단계(출국권고) 지역입니다.',
      en: 'Come by bus or dolmuş from North Nicosia and walk the walled city. Varosha is under a Korean level 3 alert.',
    },
    apps: [],
  },
}

export function getCityTransit(cityId: string): CityTransit | undefined {
  return cityTransitById[cityId]
}
