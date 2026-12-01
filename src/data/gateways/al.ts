// Airports, stations and ports, with the ways into the centre. Mostly routes and times; figures marked 약/about are estimates.
import type { Gateway } from '../../types'

export const GATEWAYS: Gateway[] = [
  {
    id: 'gw-tia',
    cityId: 'tirana',
    kind: 'air',
    name: '티라나 국제공항|Tirana International Airport',
    code: 'TIA',
    image: '/gateways/gw-tia.jpg',
    intl: true,
    about: '시내에서 북서쪽 약 17km 리나스에 있습니다.|About 17 km north-west of the city at Rinas.',
    options: [
      {
        mode: 'bus',
        name: '공항버스(Rinas Express)|Airport bus (Rinas Express)',
        route: '공항 → 티라나 시내(스칸데르베그 광장 근처)|Airport → central Tirana (near Skanderbeg Square)',
        time: '약 25분|About 25 min',
      },
      {
        mode: 'taxi',
        name: '택시·차량 호출|Taxi or ride-hailing',
        route: '도착층 승차장 또는 앱 호출|Arrivals rank or app',
      },
    ],
    maps: 'Tirana International Airport',
    site: 'https://www.tirana-airport.com/en',
    checked: '2026-10',
  },
  {
    id: 'gw-durres-port',
    cityId: 'durres',
    kind: 'port',
    name: '두러스 항 여객터미널|Port of Durrës passenger terminal',
    image: '/gateways/gw-durres-port.jpg',
    about: '알바니아 최대 항구로, 구시가 바로 옆에서 이탈리아 바리·앙코나행 페리(아드리아 페리 등)가 연중 출발합니다. 여름엔 차를 싣고 오는 손님으로 붐빕니다.|Albania’s main port, right beside the old town, with year-round ferries (Adria Ferries and others) to Bari and Ancona in Italy; busy with car passengers in summer.',
    options: [
      {
        mode: 'walk',
        name: '걸어서|On foot',
        route: '터미널 → 원형극장·구시가|Terminal → amphitheatre and old town',
        time: '약 10~15분|About 10–15 min',
      },
      {
        mode: 'taxi',
        name: '택시·호출 앱|Taxi or ride-hailing',
        route: '도착층 택시 승강장|Arrivals taxi rank',
        time: '해변 지구까지 약 10분|About 10 min to the beach district',
      },
    ],
    note: '출항 전 체크인 시간이 있으니 승선권의 안내를 확인하세요.|Check-in closes before departure; see the instructions on your ticket.',
    maps: 'Durrës Port Passenger Terminal',
    placeId: 'ChIJe2hF6znaTxMRtKZGhL3DqRY',
    site: 'https://www.adriaferries.com/en/',
    checked: '2026-11',
  },
  {
    id: 'gw-sarande-port',
    cityId: 'sarande',
    kind: 'port',
    name: '사란다 항|Port of Sarandë',
    image: '/gateways/gw-sarande-port.jpg',
    intl: true,
    about: '시내 한가운데 항구에서 그리스 코르푸행 페리(피니카스 라인 등)가 하루 몇 차례 떠납니다. 코르푸까지 30분~1시간이며 여름에 편이 많습니다.|Ferries to Corfu in Greece (Finikas Lines and others) leave from the harbour in the middle of town several times a day, taking 30 minutes to an hour, with more sailings in summer.',
    options: [
      {
        mode: 'walk',
        name: '걸어서|On foot',
        route: '항구 → 해안 산책로·시내|Port → promenade and centre',
        time: '약 5분|About 5 min',
      },
      {
        mode: 'taxi',
        name: '택시·호출 앱|Taxi or ride-hailing',
        route: '도착층 택시 승강장|Arrivals taxi rank',
        time: '부트린트·크사밀까지 약 30분|About 30 min to Butrint or Ksamil',
      },
    ],
    note: '국경 통과라 여권 심사가 있습니다. 매표소는 항구 위 미타트 호자 거리에 있습니다.|It is an international crossing with passport control; the ticket office is above the port on Rruga Mitat Hoxha.',
    maps: 'Port of Saranda',
    placeId: 'ChIJg_UtnfwUWxMRxaOvgivR7q8',
    site: 'https://finikas-lines.com/',
    checked: '2026-11',
  },
]
