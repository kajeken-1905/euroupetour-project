// Airports and main stations in Hungary. Figures marked 약/about are estimates.
import type { Gateway } from '../../types'

export const GATEWAYS: Gateway[] = [
  {
    id: 'gw-bud',
    cityId: 'budapest',
    kind: 'air',
    name: '부다페스트 리스트 페렌츠 공항|Budapest Ferenc Liszt Airport',
    code: 'BUD',
    image: '/gateways/gw-bud.jpg',
    intl: true,
    about: '시내에서 남동쪽 약 16km. 철도는 없고 공항버스가 다닙니다.|About 16 km south-east of the centre; no railway, but an airport express bus.',
    options: [
      {
        mode: 'bus',
        name: '공항 급행버스 100E|Airport express bus 100E',
        route: '터미널 2 → 칼빈 광장·아스토리아 → 데아크 페렌츠 광장(시내 중심)|Terminal 2 → Kálvin tér, Astoria → Deák Ferenc tér (centre)',
        time: '약 35~40분|About 35–40 min',
        fare: '전용 승차권 약 2,500포린트|Dedicated ticket about HUF 2,500',
        ticket: '정류장 자판기·BudapestGO 앱. 일반 1회권으로는 탈 수 없습니다.|Stop machines or the BudapestGO app; ordinary single tickets are not valid.',
      },
      {
        mode: 'bus',
        name: '200E번 버스 + 지하철 M3|Bus 200E + Metro M3',
        route: '터미널 → 쾨바니아키슈페슈트역 → 지하철 M3으로 데아크 페렌츠 광장|Terminal → Kőbánya-Kispest → Metro M3 to Deák Ferenc tér',
        fare: '일반 교통권 2장(버스·지하철 각각) 또는 환승권|Two ordinary tickets or a transfer ticket',
      },
    ],
    maps: 'Budapest Liszt Ferenc International Airport',
    site: 'https://www.bud.hu/en',
    checked: '2026-10',
  },
  {
    id: 'gw-budapest-keleti',
    cityId: 'budapest',
    kind: 'rail',
    name: '부다페스트 동역(켈레티)|Budapest-Keleti',
    image: '/gateways/gw-budapest-keleti.jpg',
    about: '빈·뮌헨·프라하·베오그라드·부쿠레슈티행 국제열차가 주로 출발하는 1884년 역사입니다.|The 1884 station for most international trains to Vienna, Munich, Prague, Belgrade and Bucharest.',
    options: [
      {
        mode: 'metro',
        name: '지하철 M2·M4|Metro M2, M4',
        route: 'M2 → 아스토리아·데아크 페렌츠 광장·국회의사당(코슈트 광장)|M2 → Astoria, Deák Ferenc tér, Parliament (Kossuth tér)',
      },
    ],
    note: '열차에 따라 서역(뉴가티)이나 남역(델리)에서 출발하기도 하니 승차권의 역 이름을 확인하세요.|Some trains leave from Nyugati or Déli instead; check the station on your ticket.',
    maps: '47.50048,19.08394',
    checked: '2026-10',
  },
  {
    id: 'gw-deb',
    cityId: 'debrecen',
    kind: 'air',
    name: '데브레첸 국제공항|Debrecen International Airport',
    code: 'DEB',
    image: '/gateways/gw-deb.jpg',
    intl: true,
    about: '시내에서 남쪽 약 5km의 작은 공항입니다.|A small airport about 5 km south of the city.',
    options: [
      {
        mode: 'taxi',
        name: '택시·차량 호출|Taxi or ride-hailing',
        route: '도착층 승차장 또는 앱 호출|Arrivals rank or app',
      },
    ],
    maps: 'Debrecen International Airport',
    site: 'https://www.debrecenairport.com',
    checked: '2026-10',
  },
]
