// Airports, stations and ports, with the ways into the centre. Mostly routes and times; figures marked 약/about are estimates.
import type { Gateway } from '../../types'

export const GATEWAYS: Gateway[] = [
  {
    id: 'gw-rix',
    cityId: 'riga',
    kind: 'air',
    name: '리가 국제공항|Riga International Airport',
    code: 'RIX',
    image: '/gateways/gw-rix.jpg',
    intl: true,
    about: '발트 3국 최대 공항, 시내에서 서쪽 약 10km입니다.|The Baltics’ busiest airport, about 10 km west of the centre.',
    options: [
      {
        mode: 'bus',
        name: '22번 버스|Bus 22',
        route: '공항 → 시내(구시가지 근처)|Airport → city centre (near the old town)',
        time: '약 30분|About 30 min',
      },
      {
        mode: 'taxi',
        name: '택시·차량 호출|Taxi or ride-hailing',
        route: '도착층 승차장 또는 앱 호출|Arrivals rank or app',
      },
    ],
    maps: 'Riga International Airport',
    site: 'https://www.riga-airport.com/en',
    checked: '2026-10',
  },
  {
    id: 'gw-liepaja-port',
    cityId: 'liepaja',
    kind: 'port',
    name: '리예파야 페리 항구|Liepāja ferry port',
    image: '/gateways/gw-liepaja-port.jpg',
    about: '스테나 라인의 독일 트라베뮌데행 페리가 하루 한 편씩 다니는 항구입니다.|The port for Stena Line’s ferry to Travemünde in Germany, one sailing a day each way.',
    options: [
      {
        mode: 'taxi',
        name: '택시·호출 앱|Taxi or ride-hailing',
        route: '도착층 택시 승강장|Arrivals taxi rank',
        time: '시내까지 약 10분|About 10 min to the centre',
      },
    ],
    note: '화물 위주 노선이라 출항 시간과 승선 수속을 미리 확인하세요.|It is a freight-led route, so check departure and check-in times in advance.',
    maps: 'Liepāja ferry terminal',
    placeId: 'ChIJTfWRXE-m-kYRxVIyWzZu5-k',
    site: 'https://www.stenaline.lv/marsruti/liepaja-traveminde',
    checked: '2026-11',
  },
  {
    id: 'gw-ventspils-port',
    cityId: 'ventspils',
    kind: 'port',
    name: '벤츠필스 페리 항구|Ventspils ferry port',
    image: '/gateways/gw-ventspils-port.jpg',
    about: '스테나 라인의 스웨덴 뉘네스함(스톡홀름 남쪽)행 페리가 하루 최대 4편 다니는 항구로, 구시가 바로 옆입니다.|The port for Stena Line’s ferries to Nynäshamn, south of Stockholm, with up to four sailings a day, right by the old town.',
    options: [
      {
        mode: 'walk',
        name: '걷기|Walk',
        route: '항구 → 구시가|Port → old town',
      },
      {
        mode: 'taxi',
        name: '택시·호출 앱|Taxi or ride-hailing',
        route: '도착층 택시 승강장|Arrivals taxi rank',
        time: '시내까지 약 5분|About 5 min to the centre',
      },
    ],
    maps: 'Ventspils ferry terminal',
    placeId: 'ChIJT_BB1PHI8UYR9nsfojVr6IE',
    site: 'https://www.stenaline.lv/marsruti/ventspils-ninashamna',
    checked: '2026-11',
  },
]
