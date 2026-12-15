/**
 * Where to stay: neighbourhoods for a base, per city, only for cities big enough that the choice matters.
 * Each area is one that at least two independent travel guides recommend (sources in scripts/stay/sources.md);
 * no hotels are named. `tag` is the one-line reason to pick it, `note` the trade-off.
 */
type Text = { ko: string; en: string }
export interface StayArea {
  name: Text
  /** Search text for Google Maps hotels in the area, e.g. "Malá Strana, Prague". */
  q: string
  tag: Text
  note: Text
}

const a = (ko: string, en: string, q: string, tag: string, note: string): StayArea => {
  const [tagKo, tagEn] = tag.split('|')
  const [noteKo, noteEn] = note.split('|')
  return { name: { ko, en }, q, tag: { ko: tagKo, en: tagEn }, note: { ko: noteKo, en: noteEn } }
}

export const STAY: Record<string, StayArea[]> = {
  'melnik-cz': [
    a('구시가', 'Old town', 'Mělník', '처음 가는 여행에 추천|Best for a first visit', '성과 광장이 걸어서 닿는 언덕 위 동네입니다.|On the hill, walking distance to the castle and square.'),
  ],
  konopiste: [
    a('베네쇼프 시내', 'Benešov centre', 'Benešov', '처음 가는 여행에 추천|Best for a first visit', '역과 식당이 가깝고 성까지 걸어갑니다.|Near the station and restaurants, a walk from the castle.'),
  ],
  tabor: [
    a('구시가', 'Old town', 'Žižkovo náměstí Tábor', '처음 가는 여행에 추천|Best for a first visit', '광장과 지하 통로 입구가 가깝습니다. 역에서 걸어서 약 20분.|Close to the square and tunnels; about 20 min walk from the station.'),
  ],
  trebon: [
    a('성벽 안 구시가', 'Walled old town', 'Třeboň', '처음 가는 여행에 추천|Best for a first visit', '성과 광장, 연못 산책길이 걸어서 닿습니다.|The castle, square and pond walks on foot.'),
  ],
  'jindrichuv-hradec': [
    a('구시가', 'Old town', 'Jindřichův Hradec', '처음 가는 여행에 추천|Best for a first visit', '성과 연못이 걸어서 닿습니다.|The castle and pond on foot.'),
  ],
  slavonice: [
    a('광장 주변', 'Around the squares', 'Slavonice', '처음 가는 여행에 추천|Best for a first visit', '르네상스 집을 고친 작은 숙소가 있습니다.|Small guesthouses in restored Renaissance houses.'),
  ],
  sumava: [
    a('리프노 나드 블타보우', 'Lipno nad Vltavou', 'Lipno nad Vltavou', '처음 가는 여행에 추천|Best for a first visit', '호숫가 리조트와 나무 꼭대기 산책로가 가깝습니다.|Lakeside resorts near the treetop walk.'),
  ],
  'marianske-lazne': [
    a('온천 지구', 'Spa quarter', 'Kolonáda Mariánské Lázně', '처음 가는 여행에 추천|Best for a first visit', '회랑과 공원 옆의 온천 호텔들입니다. 역에서 트롤리버스로 갑니다.|Spa hotels by the colonnade and parks; trolleybus from the station.'),
  ],
  cheb: [
    a('구시가', 'Old town', 'Cheb', '처음 가는 여행에 추천|Best for a first visit', '광장과 성이 걸어서 닿고 역도 가깝습니다.|Near the square, castle and station.'),
  ],
  terezin: [
    a('리토메르지체 구시가', 'Litoměřice old town', 'Litoměřice', '처음 가는 여행에 추천|Best for a first visit', '식당과 숙소가 많고, 테레진까지 버스로 약 10분입니다.|More restaurants and hotels; about 10 min by bus to Terezín.'),
  ],
  liberec: [
    a('시내 중심', 'City centre', 'Liberec', '처음 가는 여행에 추천|Best for a first visit', '시청사 주변으로 트램이 다닙니다.|Around the town hall, on the tram lines.'),
  ],
  'hradec-kralove': [
    a('구시가', 'Old town', 'Velké náměstí Hradec Králové', '처음 가는 여행에 추천|Best for a first visit', '광장과 대성당이 걸어서 닿습니다.|The square and cathedral on foot.'),
  ],
  kuks: [
    a('흐라데츠크랄로베에서 다녀오기', 'Day trip from Hradec Králové', 'Hradec Králové', '거점에서 다녀오기|Visit from a base', '쿠크스엔 숙소가 적어 흐라데츠크랄로베에서 다녀옵니다.|Few beds in Kuks; visit from Hradec Králové.'),
  ],
  adrspach: [
    a('아드르슈파흐 마을', 'Adršpach village', 'Adršpach', '처음 가는 여행에 추천|Best for a first visit', '바위 도시 입구 앞 펜션들입니다.|Guesthouses by the rock-town entrance.'),
  ],
  krkonose: [
    a('슈핀들레루프믈린', 'Špindlerův Mlýn', 'Špindlerův Mlýn', '처음 가는 여행에 추천|Best for a first visit', '스키장과 산길이 가까운 리조트 마을입니다.|The resort, close to slopes and trails.'),
    a('페츠 포드 스녜슈코우', 'Pec pod Sněžkou', 'Pec pod Sněžkou', '스녜슈카 등정|For Sněžka', '스녜슈카 케이블카가 출발하는 마을입니다.|The village where the Sněžka cable car starts.'),
  ],
  pardubice: [
    a('구시가', 'Old town', 'Pernštýnské náměstí Pardubice', '처음 가는 여행에 추천|Best for a first visit', '광장과 성이 걸어서 닿습니다.|The square and castle on foot.'),
  ],
  trebic: [
    a('카를로보 광장 주변', 'Around Karlovo Square', 'Karlovo náměstí Třebíč', '처음 가는 여행에 추천|Best for a first visit', '유대인 지구와 바실리카까지 걸어갑니다.|A walk to the Jewish Quarter and basilica.'),
  ],
  zdar: [
    a('시내', 'Town centre', 'Žďár nad Sázavou', '처음 가는 여행에 추천|Best for a first visit', '역과 식당이 가깝고, 성당까지는 버스나 걷기로 갑니다.|Near the station; bus or walk to the church.'),
  ],
  slavkov: [
    a('브르노에서 다녀오기', 'Day trip from Brno', 'Brno', '거점에서 다녀오기|Visit from a base', '브르노에서 기차로 약 30분이라 다녀오기 좋습니다.|About 30 min by train from Brno.'),
  ],
  pernstejn: [
    a('브르노에서 다녀오기', 'Day trip from Brno', 'Brno', '거점에서 다녀오기|Visit from a base', '브르노에서 기차로 약 1시간이라 다녀오기 좋습니다.|About 1 hr by train from Brno.'),
  ],
  jeseniky: [
    a('예세니크', 'Jeseník', 'Jeseník', '처음 가는 여행에 추천|Best for a first visit', '온천과 버스 터미널이 가깝습니다.|Near the spa and bus station.'),
  ],
  zlin: [
    a('시내 중심', 'City centre', 'Zlín', '처음 가는 여행에 추천|Best for a first visit', '바타 건물들과 버스 터미널이 가깝습니다.|Near the Baťa buildings and bus station.'),
  ],
  luhacovice: [
    a('온천 지구', 'Spa quarter', 'Luhačovice', '처음 가는 여행에 추천|Best for a first visit', '온천 호텔과 회랑이 모여 있습니다.|Spa hotels around the colonnade.'),
  ],
  velehrad: [
    a('우헤르스케흐라디슈테', 'Uherské Hradiště', 'Uherské Hradiště', '처음 가는 여행에 추천|Best for a first visit', '식당과 버스가 많고, 벨레흐라드까지 버스로 약 15분입니다.|Restaurants and buses; about 15 min by bus to Velehrad.'),
  ],
  roznov: [
    a('시내', 'Town centre', 'Rožnov pod Radhoštěm', '처음 가는 여행에 추천|Best for a first visit', '박물관과 버스 정류장이 가깝습니다.|Near the museum and buses.'),
  ],
  ostrava: [
    a('시내 중심', 'City centre', 'Masarykovo náměstí Ostrava', '처음 가는 여행에 추천|Best for a first visit', '트램이 사방으로 다니고, 저녁엔 스토돌니 거리가 붐빕니다.|Trams in every direction; Stodolní Street is lively at night.'),
  ],
  stramberk: [
    a('마을 광장', 'Village square', 'Štramberk', '처음 가는 여행에 추천|Best for a first visit', '목조 가옥을 고친 작은 펜션들입니다.|Small guesthouses in timber houses.'),
  ],
  opava: [
    a('시내 중심', 'City centre', 'Opava', '처음 가는 여행에 추천|Best for a first visit', '박물관과 광장이 걸어서 닿습니다.|The museum and squares on foot.'),
  ],
  prague: [
    a('구시가', 'Old Town (Staré Město)', 'Staré Město, Prague', '처음 가는 여행에 추천|Best for a first visit', '주요 관광지를 걸어서 다닙니다. 가장 붐비고 비싸며 소매치기를 조심해야 합니다.|The main sights are on foot; it is the busiest and priciest area, so watch for pickpockets.'),
    a('말라스트라나', 'Malá Strana', 'Malá Strana, Prague', '조용한 중심가|Quieter but central', '강 건너 프라하 성 아래 동네로 구시가보다 한적합니다. 낮에는 성 주변이 붐빕니다.|Below Prague Castle across the river, calmer than the Old Town; the castle area is crowded by day.'),
    a('비노흐라디', 'Vinohrady', 'Vinohrady, Prague', '현지 분위기|Local feel', '아르누보 건물과 공원, 카페가 많은 주거지입니다. 중심가까지 트램·지하철로 몇 정거장입니다.|A residential area of Art Nouveau streets, parks and cafés, a few tram or metro stops from the centre.'),
    a('지슈코프', 'Žižkov', 'Žižkov, Prague', '숙박비 절약|Cheaper', '중심에서 조금 떨어져 숙소가 저렴합니다.|A little further from the centre, so rooms cost less.'),
  ],
  paris: [
    a('르 마레', 'Le Marais (3rd–4th)', 'Le Marais, Paris', '가장 무난한 선택|An all-round favourite', '상점과 바, 식당이 많아 활기차고 시내 중심이라 걸어 다니기 좋습니다.|Lively with shops, bars and restaurants, and central enough to walk most places.'),
    a('생제르맹데프레', 'Saint-Germain-des-Prés (6th)', 'Saint-Germain-des-Prés, Paris', '카페 거리와 중심가|Cafés and a central base', '센강, 루브르, 노트르담과 가깝습니다. 숙박비는 비싼 편입니다.|Close to the Seine, the Louvre and Notre-Dame; rooms are on the expensive side.'),
    a('라탱 지구', 'Latin Quarter (5th)', 'Latin Quarter, Paris', '활기차고 비교적 저렴|Lively and more affordable', '대학가라 저렴한 숙소와 카페, 식당이 많습니다.|A student district with cheaper rooms, cafés and restaurants.'),
    a('몽마르트르', 'Montmartre (18th)', 'Montmartre, Paris', '분위기와 전망|Atmosphere and views', '언덕 마을 분위기가 좋지만 중심에서 조금 떨어져 있어 지하철을 타야 합니다.|Village feel on the hill, but a little out of the centre, so expect to use the metro.'),
  ],
  rome: [
    a('역사 지구', 'Centro Storico', 'Centro Storico, Rome', '처음 가는 여행에 추천|Best for a first visit', '판테온과 나보나 광장이 걸어서 몇 분입니다. 관광객용 식당이 많습니다.|Steps from the Pantheon and Piazza Navona; tourist-trap restaurants are common.'),
    a('몬티', 'Monti', 'Monti, Rome', '중심가지만 느긋한 분위기|Central but laid-back', '콜로세움에서 몇 분 거리이고 작은 호텔과 식당이 많습니다.|A few minutes from the Colosseum, with small hotels and places to eat.'),
    a('트라스테베레', 'Trastevere', 'Trastevere, Rome', '저녁 분위기와 현지 느낌|Evenings out and a local feel', '골목 식당과 바가 많아 밤에 활기찹니다. 주요 관광지까지는 조금 걷습니다.|Alleys full of trattorie and bars that come alive at night; a longer walk to the main sights.'),
    a('프라티', 'Prati', 'Prati, Rome', '바티칸 근처의 조용한 동네|Quiet, near the Vatican', '정돈된 주거지라 조용하고 지하철로 다니기 편합니다.|An orderly residential area, calm and on the metro.'),
  ],
  barcelona: [
    a('고딕 지구', 'Gothic Quarter', 'Gothic Quarter, Barcelona', '처음 가는 여행에 추천|Best for a first visit', '구시가 한가운데라 대성당과 람블라스를 걸어서 다닙니다. 소매치기를 조심하세요.|In the old town, with the cathedral and La Rambla on foot; watch for pickpockets.'),
    a('에이샴플레', 'Eixample', 'Eixample, Barcelona', '편리한 중심가|Central and practical', '가우디 건물이 모인 넓은 중심가로 교통이 좋습니다. 숙박비는 높은 편입니다.|The grid of Gaudí buildings, well connected; prices run high.'),
    a('엘 보른', 'El Born', 'El Born, Barcelona', '부티크와 밤 분위기|Boutiques and nightlife', '작은 상점과 바가 많고 피카소 미술관이 있습니다.|Small shops, bars and the Picasso Museum.'),
    a('그라시아', 'Gràcia', 'Gràcia, Barcelona', '현지 분위기|Local feel', '광장 카페와 식당이 많은 동네입니다. 주요 관광지까지는 지하철을 탑니다.|Squares lined with cafés and restaurants; the metro takes you to the main sights.'),
  ],
  london: [
    a('코벤트 가든', 'Covent Garden', 'Covent Garden, London', '처음 가는 여행에 추천|Best for a first visit', '극장, 박물관, 식당이 걸어서 닿는 한가운데입니다. 숙박비가 비쌉니다.|Theatres, museums and restaurants on foot; rooms are expensive.'),
    a('사우스 뱅크', 'South Bank', 'South Bank, London', '템스강 전망|Thames views', '런던 아이와 강변 산책로가 가깝습니다.|Near the London Eye and the riverside walk.'),
    a('사우스 켄싱턴', 'South Kensington', 'South Kensington, London', '조용하고 공원이 가까움|Calmer, near the parks', '자연사·V&A 박물관과 하이드 파크가 가깝고 지하철이 편리합니다.|Next to the big museums and Hyde Park, with good Tube links.'),
  ],
  amsterdam: [
    a('운하 지구', 'Canal Ring (Grachtengordel)', 'Grachtengordel, Amsterdam', '처음 가는 여행에 추천|Best for a first visit', '17세기 운하가 둘러싼 한가운데입니다. 가장 붐비고 숙박비가 가장 비쌉니다.|The heart of the 17th-century canals; the busiest area with the priciest rooms.'),
    a('요르단', 'Jordaan', 'Jordaan, Amsterdam', '운하 마을 분위기|Canal-side charm', '좁은 골목과 운하, 갈색 카페가 있는 주거지로 관광지와도 가깝습니다. 일찍 예약하세요.|Narrow lanes, canals and brown cafés, close to the sights; book early.'),
    a('더 페이프', 'De Pijp', 'De Pijp, Amsterdam', '먹거리와 밤 분위기|Food and nightlife', '알버트 카위프 시장과 식당, 바가 많습니다. 운하 풍경은 적습니다.|Around the Albert Cuyp market with plenty of places to eat and drink; fewer canal views.'),
    a('뮤지엄 광장 주변', 'Museumplein area', 'Museumplein, Amsterdam', '미술관 위주 여행|For museum trips', '국립미술관과 반 고흐 미술관이 가깝고 비교적 조용합니다.|Next to the Rijksmuseum and Van Gogh Museum, and quieter.'),
  ],
  vienna: [
    a('1구 인네레 슈타트', 'Innere Stadt (1st)', 'Innere Stadt, Vienna', '처음 가는 여행에 추천|Best for a first visit', '슈테판 대성당, 호프부르크, 오페라하우스를 걸어서 다닙니다. 숙박비가 비싼 편입니다.|St Stephen’s, the Hofburg and the Opera on foot; hotels cost more.'),
    a('7구 노이바우', 'Neubau (7th)', 'Neubau, Vienna', '창의적인 분위기|Creative and arty', '독립 상점과 무제움스콰르티어가 가깝습니다.|Independent shops and the MuseumsQuartier nearby.'),
    a('6구 마리아힐프', 'Mariahilf (6th)', 'Mariahilf, Vienna', '먹거리와 쇼핑|Food and shopping', '나슈마르크트와 쇼핑 거리가 가깝습니다.|Close to the Naschmarkt and the main shopping street.'),
    a('2구 레오폴트슈타트', 'Leopoldstadt (2nd)', 'Leopoldstadt, Vienna', '중심 가까운 절약형|Budget, near the centre', '프라터 공원이 있고 도심까지 가깝습니다.|Home to the Prater and a short hop from the centre.'),
  ],
  szentendre: [
    a('마을에서 묵기', 'In the town', 'Szentendre', '마을에서 묵기|Stay in the village', '작은 호텔과 게스트하우스가 있어 저녁의 조용한 골목을 볼 수 있습니다.|Small hotels and guesthouses, with the lanes at their quietest in the evening.'),
    a('부다페스트에서 다녀오기', 'Base in Budapest', 'Budapest', '거점에서 다녀오기|Day trip from a base', '바차니 광장에서 교외선 H5로 약 40분입니다. 부다페스트 시내 교통권은 시 경계까지만 유효해 추가 표가 필요합니다.|About 40 min on suburban line H5 from Batthyány tér; Budapest city passes stop at the city boundary, so buy an extension ticket.'),
  ],
  gyor: [
    a('구시가', 'Old town', 'Győr old town', '처음 가는 여행에 추천|Best for a first visit', '광장과 대성당, 강변이 걸어서 닿고 역에서도 걸어서 약 10분입니다.|The square, cathedral and riverside on foot, about 10 min’s walk from the station.'),
  ],
  sopron: [
    a('성벽 안 구시가와 주변', 'Inside the old walls', 'Sopron old town', '처음 가는 여행에 추천|Best for a first visit', '불의 탑과 광장이 걸어서 닿고 역까지 걸어서 약 10분입니다.|The Firewatch Tower and square on foot, about 10 min’s walk from the station.'),
  ],
  szekesfehervar: [
    a('구시가', 'Old town', 'Városház tér Székesfehérvár', '처음 가는 여행에 추천|Best for a first visit', '광장과 유적이 걸어서 닿습니다.|The square and ruins on foot.'),
  ],
  veszprem: [
    a('성채 아래 시내', 'Below the castle', 'Óváros tér Veszprém', '처음 가는 여행에 추천|Best for a first visit', '성채와 식당이 걸어서 닿습니다.|The castle and restaurants on foot.'),
  ],
  balatonfured: [
    a('호숫가', 'Lakefront', 'Tagore sétány', '처음 가는 여행에 추천|Best for a first visit', '산책로와 부두 옆 호텔들입니다.|Hotels by the promenade and pier.'),
  ],
  sumeg: [
    a('케스트헤이·헤비즈에서 다녀오기', 'Day trip from Keszthely or Hévíz', 'Keszthely', '거점에서 다녀오기|Visit from a base', '케스트헤이에서 버스로 약 40분입니다.|About 40 min by bus from Keszthely.'),
  ],
  esztergom: [
    a('물의 도시 (비지바로시)', 'Víziváros', 'Víziváros Esztergom', '처음 가는 여행에 추천|Best for a first visit', '대성당 언덕 아래 강가 동네입니다.|The riverside quarter below the basilica hill.'),
  ],
  koszeg: [
    a('구시가', 'Old town', 'Jurisics tér Kőszeg', '처음 가는 여행에 추천|Best for a first visit', '성과 광장이 걸어서 닿습니다.|The castle and square on foot.'),
  ],
  heviz: [
    a('호수 주변', 'Around the lake', 'Hévíz', '처음 가는 여행에 추천|Best for a first visit', '온천 호텔이 많고 호수까지 걸어갑니다.|Spa hotels within walking distance of the lake.'),
  ],
  villany: [
    a('와인 마을', 'Wine village', 'Villány', '처음 가는 여행에 추천|Best for a first visit', '와이너리 펜션에서 묵으며 걸어서 저장고를 돕니다.|Stay at a winery guesthouse and walk between cellars.'),
  ],
  matra: [
    a('마트러퓌레드', 'Mátrafüred', 'Mátrafüred', '처음 가는 여행에 추천|Best for a first visit', '숲속 호텔과 산책로 입구가 있습니다.|Forest hotels by the trailheads.'),
  ],
  miskolc: [
    a('미슈콜츠 시내', 'Miskolc centre', 'Miskolc', '처음 가는 여행에 추천|Best for a first visit', '트램이 다녀 온천·성으로 가기 편합니다.|Trams make the bath and castle easy.'),
    a('릴러퓌레드', 'Lillafüred', 'Lillafüred', '숲속 휴양|Forest retreat', '호숫가 궁전 호텔과 펜션이 있습니다.|The palace hotel and guesthouses by the lake.'),
  ],
  aggtelek: [
    a('미슈콜츠에서 다녀오기', 'Day trip from Miskolc', 'Miskolc', '거점에서 다녀오기|Visit from a base', '버스가 드물어 미슈콜츠에서 다녀오거나 동굴 앞 숙소에 묵습니다.|Buses are infrequent; visit from Miskolc or stay by the cave.'),
  ],
  sarospatak: [
    a('성 주변 시내', 'Town centre', 'Sárospatak', '처음 가는 여행에 추천|Best for a first visit', '성과 대학이 걸어서 닿습니다.|The castle and college on foot.'),
  ],
  kecskemet: [
    a('중앙 광장 주변', 'Around the main square', 'Kossuth tér Kecskemét', '처음 가는 여행에 추천|Best for a first visit', '광장과 아르누보 건물이 걸어서 닿습니다.|The squares and Art Nouveau buildings on foot.'),
  ],
  kalocsa: [
    a('시내 중심', 'Town centre', 'Kalocsa', '처음 가는 여행에 추천|Best for a first visit', '대성당과 박물관이 걸어서 닿습니다.|The cathedral and museums on foot.'),
  ],
  godollo: [
    a('부다페스트에서 다녀오기', 'Day trip from Budapest', 'Budapest', '거점에서 다녀오기|Visit from a base', '부다페스트에서 기차로 약 35분이라 다녀오기 좋습니다.|About 35 min by train from Budapest.'),
  ],
  'visegrad-hu': [
    a('부다페스트·센텐드레에서 다녀오기', 'Day trip from Budapest or Szentendre', 'Szentendre', '거점에서 다녀오기|Visit from a base', '버스로 센텐드레에서 약 35분입니다.|About 35 min by bus from Szentendre.'),
  ],
  budapest: [
    a('5구 (벨바로시)', 'District V (Belváros-Lipótváros)', 'District V, Budapest', '처음 가는 여행에 추천|Best for a first visit', '국회의사당과 성 이슈트반 대성당을 걸어서 다닙니다. 가장 싼 곳은 아닙니다.|Parliament and St Stephen’s Basilica on foot; not the cheapest.'),
    a('7구 (에르제베트바로시)', 'District VII (Erzsébetváros)', 'District VII, Budapest', '밤 문화|Nightlife', '유대인 지구와 폐허 바(심플라 케르트 등)가 모여 있어 밤에 시끄러울 수 있습니다.|The Jewish Quarter and ruin bars such as Szimpla Kert; it can be noisy at night.'),
    a('부다 성 지구', 'Buda Castle District (I)', 'Castle District, Budapest', '조용하고 낭만적|Quiet and romantic', '언덕 위 성 지구라 밤에 조용합니다. 페스트 쪽 관광지까지는 다리를 건너야 합니다.|The hilltop castle quarter, quiet at night; the Pest sights are across the river.'),
  ],
  florence: [
    a('두오모 주변 (역사 지구)', 'Duomo / Centro Storico', 'Duomo, Florence', '처음 가는 여행에 추천|Best for a first visit', '주요 관광지가 몇 걸음이고 숙소가 가장 많습니다. 여름에는 값이 크게 오릅니다.|The sights are steps away and there is the widest choice of rooms; prices soar in summer.'),
    a('산타 크로체', 'Santa Croce', 'Santa Croce, Florence', '조금 조용한 중심가|Central but calmer', '공방과 동네 바가 있고 어디든 걸어서 갑니다.|Artisan shops and local bars, with everything in walking distance.'),
    a('올트라르노', 'Oltrarno', 'Oltrarno, Florence', '현지 분위기|Local feel', '아르노강 남쪽, 산토 스피리토 일대로 관광객이 적습니다.|South of the Arno around Santo Spirito, away from the crowds.'),
    a('산 로렌초', 'San Lorenzo', 'San Lorenzo, Florence', '역과 시장 가까이|Near the station and market', '중앙역과 메르카토 첸트랄레가 가까워 이동이 편합니다.|Close to the main station and Mercato Centrale.'),
  ],
  venice: [
    a('산 마르코', 'San Marco', 'San Marco, Venice', '모든 것의 중심|The centre of it all', '산 마르코 광장 바로 옆입니다. 가장 비싸고 낮에는 매우 붐빕니다.|Next to St Mark’s Square; the most expensive and very crowded by day.'),
    a('산 폴로', 'San Polo', 'San Polo, Venice', '처음 가는 여행에 무난|A good first base', '리알토 다리와 대운하가 있어 어디로든 가기 좋습니다. 관광객이 많습니다.|Home to the Rialto and the Grand Canal, central to everything; busy with visitors.'),
    a('카나레조', 'Cannaregio', 'Cannaregio, Venice', '현지 분위기|Local feel', '유대인 게토가 있는 동네로 상대적으로 조용하고 역과 가깝습니다.|Around the Jewish Ghetto, calmer and near the station.'),
    a('도르소두로', 'Dorsoduro', 'Dorsoduro, Venice', '예술적인 분위기|Artsy', '아카데미아 미술관과 구겐하임이 있는 조용한 동네입니다.|A quieter area with the Accademia and the Guggenheim.'),
  ],
  lubeck: [
    a('구시가 섬', 'Old town island', 'Lübeck Altstadt', '처음 가는 여행에 추천|Best for a first visit', '성문과 교회, 박물관이 걸어서 닿고 중앙역까지 걸어서 약 10분입니다.|The gate, churches and museums on foot, about 10 min’s walk from the station.'),
  ],
  bremen: [
    a('구시가', 'Old town', 'Bremen Altstadt', '처음 가는 여행에 추천|Best for a first visit', '광장과 슈노어, 강변이 걸어서 닿습니다.|The square, the Schnoor and the riverside on foot.'),
  ],
  berlin: [
    a('미테', 'Mitte', 'Mitte, Berlin', '처음 가는 여행에 추천|Best for a first visit', '브란덴부르크 문과 박물관 섬을 걸어서 다닙니다.|The Brandenburg Gate and Museum Island on foot.'),
    a('크로이츠베르크', 'Kreuzberg', 'Kreuzberg, Berlin', '다문화·대안 문화|Multicultural and alternative', '식당과 바가 많고 젊은 분위기입니다.|Young and lively, with plenty to eat and drink.'),
    a('프렌츨라우어 베르크', 'Prenzlauer Berg', 'Prenzlauer Berg, Berlin', '가족 여행·느긋한 분위기|Families and a relaxed pace', '안전하고 조용한 주거지로 카페와 와인 바가 많습니다.|Safe and leafy, with cafés and wine bars.'),
    a('샤를로텐부르크', 'Charlottenburg', 'Charlottenburg, Berlin', '조용하고 고급스러움|Quieter and upscale', '쿠담 거리 쇼핑과 샤를로텐부르크 궁전이 가깝습니다.|Near the Ku’damm shops and Charlottenburg Palace.'),
  ],
  lisbon: [
    a('바이샤', 'Baixa', 'Baixa, Lisbon', '처음 가는 여행에 추천|Best for a first visit', '평지라 짐을 끌고 다니기 쉽고 어디로든 걸어서 갑니다.|Flat, central and walkable, and easy with luggage.'),
    a('시아두', 'Chiado', 'Chiado, Lisbon', '중심가의 멋|Central charm', '카페와 상점이 많은 언덕 동네입니다. 산타 후스타 승강기 주변은 매우 붐빕니다.|Cafés and shops on the slope above Baixa; very crowded around the Santa Justa lift.'),
    a('알파마', 'Alfama', 'Alfama, Lisbon', '옛 동네 분위기|Old-town atmosphere', '구경하기 좋은 골목이지만 언덕과 계단이 많아 짐을 끌기 힘듭니다.|Lovely lanes to explore, but steep and stepped—hard work with luggage.'),
    a('프린시페 헤알', 'Príncipe Real', 'Príncipe Real, Lisbon', '조용하고 세련됨|Quiet and boutique', '부티크 숙소와 정원이 있는 조용한 동네입니다. 언덕이 있습니다.|Boutique stays and gardens away from the bustle; hilly.'),
  ],
  madrid: [
    a('솔 (센트로)', 'Sol / Centro', 'Puerta del Sol, Madrid', '처음 가는 여행에 추천|Best for a first visit', '도시 한가운데라 관광지와 교통이 편합니다.|The very centre, with the sights and transport close by.'),
    a('라 라티나', 'La Latina', 'La Latina, Madrid', '타파스와 옛 동네|Tapas and old streets', '타파스 바가 모여 있고 일요일 라스트로 벼룩시장이 섭니다.|Full of tapas bars, with the Rastro market on Sundays.'),
    a('말라사냐', 'Malasaña', 'Malasaña, Madrid', '젊고 활기찬 분위기|Young and lively', '카페와 바가 많은 동네로 밤에 활기찹니다.|Cafés and bars, busy at night.'),
    a('살라망카', 'Salamanca', 'Barrio de Salamanca, Madrid', '고급·쇼핑|Upscale and shopping', '명품 거리와 고급 호텔이 많고 숙박비가 비쌉니다.|Designer shops and smart hotels; expensive.'),
  ],
  edinburgh: [
    a('올드타운', 'Old Town', 'Old Town, Edinburgh', '관광 중심|For sightseeing', '에든버러성과 로열 마일을 걸어서 다닙니다. 관광객이 가장 많습니다.|The castle and Royal Mile on foot; the busiest part of town.'),
    a('뉴타운', 'New Town', 'New Town, Edinburgh', '처음 가는 여행에 무난|A good first base', '조지언 거리의 중심가로 숙소 선택지가 넓고 어디든 걸어서 갑니다.|Elegant Georgian streets with a wide choice of rooms, a short walk from everything.'),
    a('스톡브리지', 'Stockbridge', 'Stockbridge, Edinburgh', '조용한 마을 분위기|Village feel', '뉴타운에서 내리막 15분쯤의 한적한 동네입니다.|A calmer area about 15 minutes’ walk downhill from the New Town.'),
    a('리스', 'Leith', 'Leith, Edinburgh', '현지 분위기·항구|Local and harbourside', '도심에서 가장 멀지만 버스로 쉽게 오가고 식당이 많습니다.|Furthest out but well served by buses, with good places to eat.'),
  ],
  drogheda: [
    a('시내 중심', 'Town centre', 'Drogheda', '처음 가는 여행에 추천|Best for a first visit', '역과 버스, 식당이 가깝습니다.|Near the station, buses and restaurants.'),
  ],
  wicklow: [
    a('글렌달록·래러', 'Glendalough & Laragh', 'Laragh', '처음 가는 여행에 추천|Best for a first visit', '호텔과 B&B가 유적 가까이 있습니다.|Hotels and B&Bs near the site.'),
    a('더블린에서 다녀오기', 'Day trip from Dublin', 'Dublin', '거점에서 다녀오기|Visit from a base', '더블린에서 버스나 투어로 하루에 다녀옵니다.|A day by bus or tour from Dublin.'),
  ],
  wexford: [
    a('시내 중심', 'Town centre', 'Wexford', '처음 가는 여행에 추천|Best for a first visit', '부두와 메인 스트리트가 가깝습니다.|Near the quay and Main Street.'),
  ],
  athlone: [
    a('강가 시내', 'Riverside centre', 'Athlone', '처음 가는 여행에 추천|Best for a first visit', '성과 펍, 유람선이 걸어서 닿습니다.|The castle, pubs and boats on foot.'),
  ],
  waterford: [
    a('바이킹 트라이앵글', 'Viking Triangle', 'Viking Triangle Waterford', '처음 가는 여행에 추천|Best for a first visit', '박물관과 강변이 걸어서 닿습니다.|The museums and quays on foot.'),
  ],
  cobh: [
    a('코크에서 다녀오기', 'Day trip from Cork', 'Cork', '거점에서 다녀오기|Visit from a base', '코크에서 기차로 약 25분입니다.|About 25 min by train from Cork.'),
  ],
  kenmare: [
    a('시내 중심', 'Town centre', 'Kenmare', '처음 가는 여행에 추천|Best for a first visit', '식당과 펍이 모여 있습니다.|Restaurants and pubs together.'),
  ],
  cashel: [
    a('시내 중심', 'Town centre', 'Cashel', '처음 가는 여행에 추천|Best for a first visit', '바위까지 걸어서 오릅니다.|A walk up to the rock.'),
  ],
  inishmore: [
    a('킬로넌', 'Kilronan', 'Kilronan', '처음 가는 여행에 추천|Best for a first visit', '부두 가까운 B&B와 펍이 모여 있습니다.|B&Bs and pubs near the pier.'),
    a('골웨이에서 다녀오기', 'Day trip from Galway', 'Galway', '거점에서 다녀오기|Visit from a base', '버스와 배로 하루에 다녀옵니다.|A day by bus and ferry.'),
  ],
  clifden: [
    a('클리프던 시내', 'Clifden town', 'Clifden', '처음 가는 여행에 추천|Best for a first visit', '식당과 펍, 버스가 모여 있습니다.|Restaurants, pubs and buses.'),
  ],
  cong: [
    a('마을 중심', 'Village centre', 'Cong', '처음 가는 여행에 추천|Best for a first visit', '작은 B&B와 펍이 있습니다.|Small B&Bs and pubs.'),
  ],
  sligo: [
    a('시내 중심', 'Town centre', 'Sligo', '처음 가는 여행에 추천|Best for a first visit', '역과 식당, 강가 펍이 가깝습니다.|Near the station, restaurants and riverside pubs.'),
  ],
  letterkenny: [
    a('시내 중심', 'Town centre', 'Letterkenny', '처음 가는 여행에 추천|Best for a first visit', '버스 정류장과 식당이 가깝습니다.|Near the bus station and restaurants.'),
  ],
  donegal: [
    a('다이아몬드 주변', 'Around the Diamond', 'The Diamond Donegal', '처음 가는 여행에 추천|Best for a first visit', '성과 펍이 걸어서 닿습니다.|The castle and pubs on foot.'),
  ],
  killybegs: [
    a('킬리벡스', 'Killybegs', 'Killybegs', '처음 가는 여행에 추천|Best for a first visit', '항구 마을의 B&B와 식당입니다.|B&Bs and restaurants in the harbour town.'),
  ],
  inishowen: [
    a('카른도나·말린', 'Carndonagh & Malin', 'Carndonagh', '처음 가는 여행에 추천|Best for a first visit', '반도 북쪽 마을의 B&B입니다.|B&Bs in the northern villages.'),
  ],
  dublin: [
    a('템플 바 주변', 'Temple Bar', 'Temple Bar, Dublin', '처음 가는 여행에 추천|Best for a first visit', '트리니티 칼리지가 걸어서 5분입니다. 밤늦게까지 시끄럽고 술값이 비쌉니다.|Five minutes from Trinity College; noisy late into the night and drinks cost more.'),
    a('세인트 스티븐스 그린·그래프턴 거리', 'St Stephen’s Green / Grafton Street', 'St Stephen’s Green, Dublin', '중심가지만 덜 붐빔|Central, fewer crowds', '식당과 공원이 가까운 중심가입니다.|Central, with restaurants and green space close by.'),
    a('메리언 스퀘어', 'Merrion Square', 'Merrion Square, Dublin', '조용한 중심가|Quiet but central', '트리니티 칼리지와 템플 바가 가깝지만 한적합니다.|Near Trinity College and Temple Bar, yet calm.'),
  ],
  quedlinburg: [
    a('구시가에서 묵기', 'In the old town', 'Quedlinburg Altstadt', '처음이라면|First visit', '목조 가옥 호텔이 많고 성 언덕과 역이 걸어서 닿습니다.|Plenty of timber-framed hotels, with Castle Hill and the station on foot.'),
    a('베르니게로데', 'Wernigerode', 'Wernigerode', '브로켄 거점|Base for the Brocken', '브로켄행 협궤 열차가 출발하는 목조 가옥 마을입니다.|The timber-framed town where the Brocken trains start.'),
  ],
  schwerin: [
    a('구시가 (파펜타이히 주변)', 'Old town (around the Pfaffenteich)', 'Pfaffenteich Schwerin', '처음이라면|First visit', '역과 대성당, 성이 걸어서 닿습니다.|The station, cathedral and castle on foot.'),
    a('함부르크에서 다녀오기', 'Base in Hamburg', 'Hamburg', '거점에서 다녀오기|Day trip from a base', '함부르크에서 기차로 약 1시간 20분입니다.|About 1 h 20 by train from Hamburg.'),
  ],
  konstanz: [
    a('구시가', 'Old town', 'Konstanz Altstadt', '처음이라면|First visit', '역과 항구, 대성당이 걸어서 닿습니다.|The station, harbour and Minster on foot.'),
  ],
  eisenach: [
    a('구시가 (마르크트 광장 주변)', 'Old town (around the Market Square)', 'Markt Eisenach', '처음이라면|First visit', '박물관과 식당이 모여 있고, 바르트부르크행 버스가 다닙니다.|Museums and restaurants close by, with buses up to the Wartburg.'),
  ],
  wolfsburg: [
    a('중앙역 주변', 'Around the main station', 'Wolfsburg Hauptbahnhof', '처음 가는 여행에 추천|Best for a first visit', '아우토슈타트와 파에노, 시내가 모두 걸어서 닿습니다.|The Autostadt, phaeno and the centre are all on foot.'),
  ],
  hildesheim: [
    a('구시가에서 묵기', 'In the old town', 'Hildesheim', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('하노버에서 다녀오기', 'Base in Hanover', 'Hannover', '거점에서 다녀오기|Day trip from a base', '하노버에서 기차로 약 30분입니다.|About 30 min by train from Hanover.'),
  ],
  celle: [
    a('구시가에서 묵기', 'In the old town', 'Celle', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('하노버에서 다녀오기', 'Base in Hanover', 'Hannover', '거점에서 다녀오기|Day trip from a base', '하노버에서 기차로 약 20~30분입니다.|About 20–30 min by train from Hanover.'),
  ],
  bremerhaven: [
    a('항구 지구(하펜벨텐)', 'The harbour quarter (Havenwelten)', 'Havenwelten Bremerhaven', '처음 가는 여행에 추천|Best for a first visit', '박물관과 동물원이 모두 걸어서 닿습니다.|The museums and zoo are all on foot.'),
  ],
  binz: [
    a('빈츠에서 묵기', 'In Binz', 'Ostseebad Binz', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('슈트랄준트에서 다녀오기', 'Base in Stralsund', 'Stralsund', '거점에서 다녀오기|Day trip from a base', '슈트랄준트에서 기차로 약 1시간입니다.|About an hour by train from Stralsund.'),
  ],
  speyer: [
    a('구시가에서 묵기', 'In the old town', 'Speyer', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('하이델베르크에서 다녀오기', 'Base in Heidelberg', 'Heidelberg', '거점에서 다녀오기|Day trip from a base', '하이델베르크에서 S반으로 약 45분입니다.|About 45 min on the S-Bahn from Heidelberg.'),
  ],
  bacharach: [
    a('마을에서 묵기', 'In the town', 'Bacharach', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('마인츠에서 다녀오기', 'Base in Mainz', 'Mainz', '거점에서 다녀오기|Day trip from a base', '마인츠에서 지역 열차로 약 30~50분입니다.|About 30–50 min by regional train from Mainz.'),
  ],
  ludwigsburg: [
    a('궁전 주변에서 묵기', 'In the palace area', 'Ludwigsburg', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('슈투트가르트에서 다녀오기', 'Base in Stuttgart', 'Stuttgart', '거점에서 다녀오기|Day trip from a base', '슈투트가르트에서 기차로 약 15분입니다.|About 15 min by train from Stuttgart.'),
  ],
  tubingen: [
    a('구시가에서 묵기', 'In the old town', 'Tübingen', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('슈투트가르트에서 다녀오기', 'Base in Stuttgart', 'Stuttgart', '거점에서 다녀오기|Day trip from a base', '슈투트가르트에서 기차로 약 50분입니다.|About 50 min by train from Stuttgart.'),
  ],
  titisee: [
    a('호숫가에서 묵기', 'In the lakeside', 'Titisee-Neustadt', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('프라이부르크에서 다녀오기', 'Base in Freiburg', 'Freiburg im Breisgau', '거점에서 다녀오기|Day trip from a base', '프라이부르크에서 S반으로 약 40분입니다.|About 40 min on the S-Bahn from Freiburg.'),
  ],
  ingolstadt: [
    a('구시가에서 묵기', 'In the old town', 'Ingolstadt', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('뮌헨에서 다녀오기', 'Base in Munich', 'Munich', '거점에서 다녀오기|Day trip from a base', '뮌헨에서 ICE로 약 40분입니다.|About 40 min by ICE from Munich.'),
  ],
  dinkelsbuhl: [
    a('구시가에서 묵기', 'In the old town', 'Dinkelsbühl', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('뇌르틀링겐에서 다녀오기', 'Base in Nördlingen', 'Nördlingen', '거점에서 다녀오기|Day trip from a base', '뇌르틀링겐에서 버스로 약 30~50분입니다.|About 30–50 min by bus from Nördlingen.'),
  ],
  oberammergau: [
    a('마을에서 묵기', 'In the town', 'Oberammergau', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('가르미슈파르텐키르헨에서 다녀오기', 'Base in Garmisch-Partenkirchen', 'Garmisch-Partenkirchen', '거점에서 다녀오기|Day trip from a base', '가르미슈파르텐키르헨에서 기차로 약 1시간 10분(무르나우 환승)입니다.|About 1 hr 10 by train from Garmisch-Partenkirchen, changing at Murnau.'),
  ],
  'bad-schandau': [
    a('바트샨다우에서 묵기', 'In Bad Schandau', 'Bad Schandau', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('드레스덴에서 다녀오기', 'Base in Dresden', 'Dresden', '거점에서 다녀오기|Day trip from a base', '드레스덴에서 S반으로 약 45분입니다.|About 45 min on the S-Bahn from Dresden.'),
  ],
  wernigerode: [
    a('구시가에서 묵기', 'In the old town', 'Wernigerode', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('크베들린부르크에서 다녀오기', 'Base in Quedlinburg', 'Quedlinburg', '거점에서 다녀오기|Day trip from a base', '크베들린부르크에서 기차로 약 1시간(할버슈타트 환승)입니다.|About an hour by train from Quedlinburg, changing at Halberstadt.'),
  ],
  dessau: [
    a('데사우에서 묵기', 'In Dessau', 'Dessau-Roßlau', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('라이프치히에서 다녀오기', 'Base in Leipzig', 'Leipzig', '거점에서 다녀오기|Day trip from a base', '라이프치히에서 기차로 약 40분입니다.|About 40 min by train from Leipzig.'),
  ],
  halle: [
    a('구시가', 'The old town', 'Halle Altstadt', '처음 가는 여행에 추천|Best for a first visit', '마르크트 광장 주변으로 박물관이 모두 걸어서 닿습니다.|The museums are all on foot around the Market Square.'),
  ],
  kiel: [
    a('중앙역과 구시가 사이', 'Between the station and the old town', 'Kiel Hauptbahnhof', '처음 가는 여행에 추천|Best for a first visit', '항구와 해양 박물관, 킬리니에가 모두 걸어서 닿습니다.|The harbour, maritime museum and Kiellinie are all on foot.'),
  ],
  schleswig: [
    a('구시가와 대성당 주변', 'Old town around the cathedral', 'Schleswiger Dom', '처음 가는 여행에 추천|Best for a first visit', '대성당과 홀름, 슐라이 강변이 걸어서 닿습니다.|The cathedral, the Holm and the Schlei waterfront are on foot.'),
  ],
  braunschweig: [
    a('부르크 광장과 구시가', 'Burgplatz and the old town', 'Burgplatz Braunschweig', '처음 가는 여행에 추천|Best for a first visit', '대성당과 사자상, 궁전이 모두 걸어서 닿습니다.|The cathedral, the Lion and the palace are all on foot.'),
  ],
  wiesbaden: [
    a('쿠어하우스와 구시가 사이', 'Between the Kurhaus and the old town', 'Kurhaus Wiesbaden', '처음 가는 여행에 추천|Best for a first visit', '온천과 교회, 박물관이 모두 걸어서 닿습니다.|The springs, church and museum are all on foot.'),
  ],
  fulda: [
    a('바로크 지구', 'Baroque quarter', 'Fuldaer Dom', '처음 가는 여행에 추천|Best for a first visit', '대성당과 궁전, 역이 모두 걸어서 닿습니다.|The cathedral, the palace and the station are all on foot.'),
  ],
  koblenz: [
    a('구시가', 'Old town', 'Altstadt Koblenz', '처음 가는 여행에 추천|Best for a first visit', '도이체스 에크와 케이블카 승강장, 교회들이 걸어서 닿습니다.|The Deutsches Eck, the cable car and the churches are all on foot.'),
  ],
  worms: [
    a('대성당 주변 구시가', 'Old town by the cathedral', 'Wormser Dom', '처음 가는 여행에 추천|Best for a first visit', '대성당과 루터 기념비, 유대인 지구가 걸어서 닿습니다.|The cathedral, the Luther Monument and the Jewish quarter are on foot.'),
  ],
  meersburg: [
    a('구시가에서 묵기', 'In the old town', 'Meersburg', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('콘스탄츠에서 다녀오기', 'Base in Konstanz', 'Konstanz', '거점에서 다녀오기|Day trip from a base', '콘스탄츠에서 카페리로 약 20분입니다.|About 20 min by car ferry from Konstanz.'),
  ],
  coburg: [
    a('마르크트 광장 주변', 'Around the Market Square', 'Marktplatz Coburg', '처음 가는 여행에 추천|Best for a first visit', '광장과 궁전, 역이 걸어서 닿습니다.|The square, the palace and the station are on foot.'),
  ],
  mittenwald: [
    a('마을에서 묵기', 'In the town', 'Mittenwald', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('가르미슈파르텐키르헨에서 다녀오기', 'Base in Garmisch-Partenkirchen', 'Garmisch-Partenkirchen', '거점에서 다녀오기|Day trip from a base', '가르미슈파르텐키르헨에서 기차로 약 20분입니다.|About 20 min by train from Garmisch-Partenkirchen.'),
  ],
  lubbenau: [
    a('마을에서 묵기', 'In the town', 'Lübbenau/Spreewald', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('베를린에서 다녀오기', 'Base in Berlin', 'Berlin Hauptbahnhof', '거점에서 다녀오기|Day trip from a base', '베를린에서 기차로 약 1시간 15분입니다.|About 1 hr 15 by train from Berlin.'),
  ],
  bautzen: [
    a('구시가', 'Old town', 'Hauptmarkt Bautzen', '처음 가는 여행에 추천|Best for a first visit', '대성당과 탑, 오르텐부르크가 모두 걸어서 닿습니다.|The cathedral, the towers and the Ortenburg are all on foot.'),
  ],
  jena: [
    a('구시가', 'Old town', 'Markt Jena', '처음 가는 여행에 추천|Best for a first visit', '천문관과 식물원, 옌타워가 모두 걸어서 닿습니다.|The planetarium, the botanical garden and the JenTower are all on foot.'),
  ],
  gotha: [
    a('하우프트마르크트 주변', 'Around the Hauptmarkt', 'Hauptmarkt Gotha', '처음 가는 여행에 추천|Best for a first visit', '궁전과 오랑주리, 구시가가 걸어서 닿습니다.|The palace, the orangery and the old town are on foot.'),
  ],
  hannover: [
    a('중앙역과 크뢰프케 주변', 'Around the main station & Kröpcke', 'Kröpcke Hannover', '처음이라면|First visit', '역과 쇼핑가, 구시가가 걸어서 닿고 트램이 모입니다.|The station, shopping streets and old town on foot, with the trams meeting here.'),
  ],
  hameln: [
    a('구시가', 'Old town', 'Osterstraße Hameln', '처음이라면|First visit', '전설의 집들과 식당이 모여 있고 역까지 걸어서 갑니다.|The legend houses and restaurants close by, with the station on foot.'),
  ],
  goslar: [
    a('구시가', 'Old town', 'Marktplatz Goslar', '처음이라면|First visit', '광장과 황궁이 걸어서 닿고 역도 가깝습니다.|The square and palace on foot, close to the station.'),
  ],
  luneburg: [
    a('구시가', 'Old town', 'Am Sande Lüneburg', '처음이라면|First visit', '광장과 옛 항구가 걸어서 닿습니다.|The squares and old harbour on foot.'),
  ],
  wismar: [
    a('구시가', 'Old town', 'Markt Wismar', '처음이라면|First visit', '광장과 항구가 걸어서 닿고 역도 가깝습니다.|The square and harbour on foot, close to the station.'),
  ],
  rostock: [
    a('구시가', 'Old town', 'Neuer Markt Rostock', '처음이라면|First visit', '광장과 교회가 걸어서 닿고 바르네뮌데행 전철이 가깝습니다.|The squares and churches on foot, near the S-Bahn to Warnemünde.'),
    a('바르네뮌데', 'Warnemünde', 'Warnemünde', '바다 가까이|By the sea', '해변과 등대 바로 앞에 묵습니다.|Stay right by the beach and lighthouse.'),
  ],
  stralsund: [
    a('구시가', 'Old town', 'Alter Markt Stralsund', '처음이라면|First visit', '광장과 항구, 박물관이 걸어서 닿습니다.|The squares, harbour and museums on foot.'),
  ],
  bonn: [
    a('중앙역과 구시가', 'Main station & old town', 'Münsterplatz Bonn', '처음이라면|First visit', '대성당과 베토벤 하우스가 걸어서 닿고 박물관 거리로 트램이 갑니다.|The minster and Beethoven-Haus on foot, with trams to the Museum Mile.'),
  ],
  dusseldorf: [
    a('구시가와 쾨니히스알레', 'Altstadt & Königsallee', 'Königsallee Düsseldorf', '처음이라면|First visit', '구시가와 강변, 쇼핑 거리가 걸어서 닿습니다.|The old town, river and shopping streets on foot.'),
  ],
  wuppertal: [
    a('엘버펠트 중심가', 'Elberfeld centre', 'Wuppertal Hbf', '처음이라면|First visit', '중앙역과 미술관, 슈베베반 역이 걸어서 닿습니다.|The main station, museum and Schwebebahn on foot.'),
  ],
  essen: [
    a('중앙역 주변', 'Around the main station', 'Essen Hbf', '처음이라면|First visit', '대성당과 미술관이 가깝고 촐페라인행 트램이 다닙니다.|Near the cathedral and museum, with trams to Zollverein.'),
  ],
  dortmund: [
    a('중앙역 주변', 'Around the main station', 'Dortmund Hbf', '처음이라면|First visit', '축구 박물관과 도르트문더 U가 걸어서 닿고 경기장행 전철이 다닙니다.|The football museum and the U on foot, with trains to the stadium.'),
  ],
  munster: [
    a('구시가', 'Old town', 'Prinzipalmarkt Münster', '처음이라면|First visit', '대성당과 프린치팔마르크트가 걸어서 닿습니다.|The cathedral and Prinzipalmarkt on foot.'),
  ],
  darmstadt: [
    a('시내 중심', 'City centre', 'Luisenplatz Darmstadt', '처음이라면|First visit', '박물관이 가깝고 마틸덴회에까지 걸어서 약 20분입니다.|Near the museum, about 20 min on foot to the Mathildenhöhe.'),
  ],
  marburg: [
    a('윗마을', 'Upper Town', 'Marktplatz Marburg', '처음이라면|First visit', '광장과 성이 가깝고 식당이 모여 있습니다.|Near the square and castle, with plenty of restaurants.'),
  ],
  kassel: [
    a('빌헬름스회에역 주변', 'Around Wilhelmshöhe station', 'Kassel-Wilhelmshöhe', '처음이라면|First visit', 'ICE역이라 이동이 편하고 산상 공원까지 트램으로 갑니다.|The ICE station, with trams up to the Bergpark.'),
  ],
  mainz: [
    a('구시가', 'Old town', 'Mainzer Dom', '처음이라면|First visit', '대성당과 와인 주점이 가깝고 역까지 걸어서 갑니다.|Near the cathedral and wine taverns, with the station on foot.'),
  ],
  saarbrucken: [
    a('장크트 요하너 마르크트 주변', 'Around St. Johanner Markt', 'St. Johanner Markt Saarbrücken', '처음이라면|First visit', '광장 식당과 역이 걸어서 닿습니다.|Restaurants and the station on foot.'),
  ],
  karlsruhe: [
    a('시내 중심', 'City centre', 'Marktplatz Karlsruhe', '처음이라면|First visit', '궁전과 광장이 걸어서 닿고 트램이 모입니다.|The palace and square on foot, with trams meeting here.'),
  ],
  'baden-baden': [
    a('온천 지구', 'Spa quarter', 'Kurhaus Baden-Baden', '처음이라면|First visit', '온천과 카지노, 산책길이 걸어서 닿습니다.|The baths, casino and avenue on foot.'),
  ],
  ulm: [
    a('대성당 주변', 'Around the minster', 'Münsterplatz Ulm', '처음이라면|First visit', '대성당과 어부 지구, 역이 걸어서 닿습니다.|The minster, Fishermen’s Quarter and station on foot.'),
  ],
  augsburg: [
    a('시청 주변', 'Around the town hall', 'Rathausplatz Augsburg', '처음이라면|First visit', '시청과 큰길, 푸거라이가 걸어서 닿습니다.|The town hall, main street and Fuggerei on foot.'),
  ],
  landshut: [
    a('구시가', 'Old town', 'Altstadt Landshut', '처음이라면|First visit', '교회와 박공 거리가 바로 앞이고 성까지 걸어서 오릅니다.|The church and street on your doorstep, with the castle a walk uphill.'),
  ],
  chiemsee: [
    a('프린', 'Prien', 'Prien am Chiemsee', '처음이라면|First visit', '역과 선착장이 있어 배·기차 모두 편합니다.|The station and pier make boats and trains easy.'),
  ],
  bayreuth: [
    a('구시가', 'Old town', 'Maximilianstraße Bayreuth', '처음이라면|First visit', '오페라 극장과 궁전이 걸어서 닿습니다.|The opera house and palaces on foot.'),
  ],
  nordlingen: [
    a('구시가', 'Old town', 'Marktplatz Nördlingen', '처음이라면|First visit', '성벽 안에 묵으며 탑과 박물관을 걸어서 봅니다.|Stay inside the walls, with the tower and museum on foot.'),
  ],
  passau: [
    a('구시가', 'Old town', 'Domplatz Passau', '처음이라면|First visit', '대성당과 강변, 선착장이 걸어서 닿습니다.|The cathedral, riverbanks and piers on foot.'),
  ],
  oberstdorf: [
    a('마을 중심', 'Village centre', 'Oberstdorf', '처음이라면|First visit', '역과 케이블카 승강장이 걸어서 닿습니다.|The station and cable car on foot.'),
  ],
  meissen: [
    a('구시가', 'Old town', 'Markt Meißen', '처음이라면|First visit', '광장과 성이 걸어서 닿고, 공방까지는 걸어서 약 15분입니다.|The square and castle on foot; the manufactory is about 15 min away.'),
  ],
  wittenberg: [
    a('구시가', 'Old town', 'Markt Wittenberg', '처음이라면|First visit', '교회와 박물관이 한 거리에 모여 있습니다.|The churches and museums line one street.'),
  ],
  naumburg: [
    a('구시가', 'Old town', 'Markt Naumburg', '처음이라면|First visit', '대성당과 광장이 걸어서 닿습니다.|The cathedral and square on foot.'),
  ],
  erfurt: [
    a('구시가', 'Old town', 'Fischmarkt Erfurt', '처음이라면|First visit', '다리와 대성당, 역이 걸어서 닿습니다.|The bridge, cathedral and station on foot.'),
  ],
  lindau: [
    a('섬 구시가', 'Island old town', 'Lindau Insel', '처음 가는 여행에 추천|Best for a first visit', '항구와 구시가가 걸어서 닿습니다. 장거리 열차는 섬 밖 로이틴역에 서고 섬까지 기차로 몇 분입니다.|The harbour and old town on foot; long-distance trains stop at Reutin on the mainland, a few minutes by train from the island.'),
  ],
  munich: [
    a('알트슈타트', 'Altstadt-Lehel', 'Altstadt, Munich', '처음 가는 여행에 추천|Best for a first visit', '마리엔 광장과 주요 관광지를 걸어서 다닙니다. 숙박비가 매우 비쌀 때가 있습니다.|Marienplatz and the main sights on foot; prices can be very high.'),
    a('막스포어슈타트', 'Maxvorstadt', 'Maxvorstadt, Munich', '미술관과 대학가|Museums and campus', '피나코테크 미술관 지구와 카페가 있는 대학가입니다.|The university quarter by the Pinakothek museums, with cafés.'),
    a('슈바빙', 'Schwabing', 'Schwabing, Munich', '느긋한 주거지|Relaxed and residential', '도심 북쪽으로 영국 정원이 가깝습니다.|North of the centre, next to the English Garden.'),
    a('중앙역 주변', 'Ludwigsvorstadt (Hauptbahnhof)', 'Ludwigsvorstadt, Munich', '교통·절약형|Transport and budget', '중앙역 근처라 이동이 편하고 숙소가 저렴합니다. 옥토버페스트 장소와 가깝습니다.|By the main station, cheaper and handy for trains; next to the Oktoberfest grounds.'),
  ],
  czestochowa: [
    a('시내에서 묵기', 'In town', 'Częstochowa', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('크라쿠프에서 다녀오기', 'Base in Kraków', 'Kraków Old Town', '거점에서 다녀오기|Day trip from a base', '기차로 약 1시간 35분입니다.|About 1 hr 35 by train.'),
  ],
  krakow: [
    a('구시가', 'Old Town (Stare Miasto)', 'Stare Miasto, Kraków', '처음 가는 여행에 추천|Best for a first visit', '관광지를 모두 걸어서 다닙니다. 가장 붐비는 곳입니다.|Everything on foot; the busiest part of the city.'),
    a('카지미에시', 'Kazimierz', 'Kazimierz, Kraków', '분위기와 밤 문화|Atmosphere and nightlife', '옛 유대인 지구로 카페와 바가 많습니다. 밤에 시끄러울 수 있습니다.|The old Jewish quarter, full of cafés and bars; can be noisy at night.'),
    a('포드구제', 'Podgórze', 'Podgórze, Kraków', '조용한 강 건너 동네|Quieter, across the river', '구시가까지 걸어서 20분쯤이고 카페와 갤러리가 있습니다.|About 20 minutes’ walk to the Old Town, with cafés and galleries.'),
  ],
  aegina: [
    a('섬에서 묵기', 'In the island', 'Αίγινα', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('아테네에서 다녀오기', 'Base in Athens', 'Athens', '거점에서 다녀오기|Day trip from a base', '피레우스에서 고속선으로 약 40분, 일반 배로 약 1시간 15분입니다.|About 40 min by fast boat or 1 hr 15 by regular ferry from Piraeus.'),
  ],
  hydra: [
    a('항구 주변', 'Around the harbour', 'Hydra port', '마을에서 묵기|Stay in the village', '돌집 게스트하우스가 많고, 당일 손님이 떠난 저녁 항구가 조용합니다. 짐은 계단을 올라야 해 가볍게 오세요.|Many stone-house guesthouses and a quiet harbour once day-trippers leave; pack light, as there are steps.'),
    a('아테네에서 다녀오기', 'Base in Athens', 'Athens', '거점에서 다녀오기|Day trip from a base', '피레우스에서 고속선으로 약 1시간 30분~2시간입니다. 여름엔 배표를 미리 사세요.|About 1 hr 30–2 hrs by fast boat from Piraeus; book tickets ahead in summer.'),
  ],
  halkidiki: [
    a('시토니아(니키티·네오스 마르마라스)', 'Sithonia (Nikiti, Neos Marmaras)', 'Neos Marmaras', '처음이라면|First visit', '조용한 해변이 가깝습니다.|Close to quieter beaches.'),
    a('우라노폴리', 'Ouranoupoli', 'Ouranoupoli', '아토스 유람선|For Athos cruises', '아토스산 유람선이 출발하는 마을입니다.|The village the Athos cruises leave from.'),
  ],
  kastoria: [
    a('호숫가 구시가', 'Lakeside old town', 'Doltso Kastoria', '처음이라면|First visit', '저택 구역과 호숫가 길이 가깝습니다.|Near the mansions and the lake path.'),
  ],
  parga: [
    a('항구 주변', 'Harbour area', 'Parga', '처음이라면|First visit', '식당과 해변, 성이 걸어서 닿습니다.|Restaurants, beaches and the castle on foot.'),
  ],
  volos: [
    a('볼로스 해안', 'Volos waterfront', 'Volos', '교통이 편한 곳|Convenient', '버스 터미널과 항구가 가깝습니다.|Near the bus station and ferries.'),
    a('펠리온 산마을', 'Pelion villages', 'Makrinitsa', '산마을 분위기|Village stay', '돌집 게스트하우스가 많고, 차가 있으면 좋습니다.|Stone guesthouses; best with a car.'),
  ],
  skiathos: [
    a('스키아토스 타운', 'Skiathos Town', 'Skiathos', '처음이라면|First visit', '항구와 식당이 모여 있고 해변 버스가 출발합니다.|The harbour and restaurants, and the beach bus starts here.'),
  ],
  skopelos: [
    a('스코펠로스 타운', 'Skopelos Town', 'Skopelos', '처음이라면|First visit', '항구와 식당이 모여 있습니다.|The harbour and restaurants.'),
  ],
  lefkada: [
    a('레프카다 타운', 'Lefkada Town', 'Lefkada', '처음이라면|First visit', '버스 터미널과 식당이 모여 있습니다.|The bus station and restaurants.'),
    a('니드리', 'Nydri', 'Nydri', '보트 투어|For boat trips', '보트 투어가 출발하는 동쪽 해안 마을입니다.|The east-coast village where boat trips leave.'),
  ],
  patras: [
    a('시내 중심', 'City centre', 'Patras', '처음이라면|First visit', '항구·버스 터미널·성당이 가깝습니다.|Close to the port, bus station and cathedral.'),
  ],
  spetses: [
    a('다피아', 'Dapia', 'Spetses', '처음이라면|First visit', '선착장과 식당이 모여 있습니다.|By the ferry quay and restaurants.'),
  ],
  pylos: [
    a('필로스 항구', 'Pylos harbour', 'Pylos', '처음이라면|First visit', '광장과 식당이 모여 있습니다.|Around the square and restaurants.'),
  ],
  lesbos: [
    a('미틸리니', 'Mytilene', 'Mytilene', '처음이라면|First visit', '공항·항구·버스 터미널이 가깝습니다.|Near the airport, port and bus station.'),
    a('몰리보스', 'Molyvos', 'Molyvos', '바닷가 마을|Village stay', '돌집 마을과 해변이 가깝습니다.|Stone village by the beach.'),
  ],
  chios: [
    a('키오스 타운', 'Chios Town', 'Chios', '처음이라면|First visit', '항구와 버스 터미널이 가깝습니다.|Near the port and bus station.'),
  ],
  syros: [
    a('에르무폴리', 'Ermoupoli', 'Ermoupoli', '처음이라면|First visit', '항구와 광장이 걸어서 닿습니다.|The port and square on foot.'),
  ],
  tinos: [
    a('티노스 타운', 'Tinos Town', 'Tinos', '처음이라면|First visit', '항구와 성당, 버스 정류장이 가깝습니다.|Near the port, church and buses.'),
  ],
  folegandros: [
    a('초라', 'Chora', 'Chora Folegandros', '처음이라면|First visit', '식당과 광장이 모여 있습니다.|Around the squares and restaurants.'),
  ],
  amorgos: [
    a('카타폴라', 'Katapola', 'Katapola', '처음이라면|First visit', '주 항구로 초라행 버스가 출발합니다.|The main port, with buses up to Chora.'),
    a('에길리', 'Aegiali', 'Aegiali', '해변과 산길|Beach & trails', '해변과 산길이 가까운 북쪽 마을입니다.|The northern village, close to the beach and trails.'),
  ],
  athens: [
    a('플라카', 'Plaka', 'Plaka, Athens', '처음 가는 여행에 추천|Best for a first visit', '아크로폴리스 아래 옛 동네로 걷기 좋습니다. 숙박비와 식당 값이 높은 편입니다.|The old quarter under the Acropolis, good on foot; rooms and restaurants cost more.'),
    a('모나스티라키', 'Monastiraki', 'Monastiraki, Athens', '짧은 여행에 편리|Handy for a short stay', '시장과 식당, 아크로폴리스가 가깝고 활기찹니다. 잠귀가 밝다면 피하세요.|Markets, food and the Acropolis close by; lively, so not for light sleepers.'),
    a('신타그마', 'Syntagma', 'Syntagma, Athens', '교통 중심|Transport hub', '도심 광장이라 어디로든 이동하기 편합니다.|The central square, easy to get anywhere from.'),
    a('쿠카키', 'Koukaki', 'Koukaki, Athens', '조용한 주거지|Quieter and residential', '아크로폴리스 박물관과 입구가 가깝고 3박 이상 머물 때 좋습니다.|Near the Acropolis Museum and entrance; good for three nights or more.'),
  ],
  iznik: [
    a('성벽 안 시내', 'Inside the walls', 'İznik', '처음 가는 여행에 추천|Best for a first visit', '모스크·성당·호숫가가 걸어서 닿습니다.|The mosques, church and lakeshore on foot.'),
  ],
  assos: [
    a('옛 항구', 'Old harbour', 'Assos Harbour', '바닷가 분위기|By the sea', '돌집 호텔과 식당이 모인 바닷가입니다. 마을까지 가파른 길을 오릅니다.|Stone hotels and restaurants by the water; a steep climb up to the village.'),
    a('베람칼레 마을', 'Behramkale village', 'Behramkale', '조용한 마을|Quiet village', '아크로폴리스 바로 아래 게스트하우스가 있습니다.|Guesthouses right below the acropolis.'),
  ],
  cesme: [
    a('알라차트', 'Alaçatı', 'Alaçatı', '분위기 좋은 부티크 숙소|Boutique stays', '돌집 부티크 호텔과 식당이 많고 비싼 편입니다.|Stone-house boutique hotels and restaurants; pricey.'),
    a('체슈메 항구', 'Çeşme harbour', 'Çeşme', '교통이 편한 곳|Convenient', '버스 터미널과 키오스행 항구가 가깝습니다.|Near the bus station and the Chios ferry.'),
  ],
  bergama: [
    a('구시가', 'Old town', 'Bergama', '처음 가는 여행에 추천|Best for a first visit', '붉은 바실리카와 박물관, 케이블카 승강장이 가깝습니다.|Near the Red Basilica, the museum and the cable car.'),
  ],
  kusadasi: [
    a('항구·시내 중심', 'Harbour & centre', 'Kuşadası', '처음 가는 여행에 추천|Best for a first visit', '항구와 식당, 셀추크행 미니버스가 가깝습니다.|Near the harbour, restaurants and minibuses to Selçuk.'),
  ],
  datca: [
    a('다트차 항구', 'Datça harbour', 'Datça', '처음 가는 여행에 추천|Best for a first visit', '식당과 버스 터미널이 가깝습니다.|Near restaurants and the bus station.'),
    a('에스키 다트차', 'Eski Datça', 'Eski Datça', '조용한 돌집|Quiet stone houses', '언덕 위 옛 마을의 돌집 숙소입니다.|Stone-house stays in the old hill village.'),
  ],
  dalyan: [
    a('강가 마을 중심', 'Riverside centre', 'Dalyan', '처음 가는 여행에 추천|Best for a first visit', '강배 선착장과 식당이 모여 있습니다.|The boat quay and restaurants.'),
  ],
  kalkan: [
    a('구시가', 'Old town', 'Kalkan', '처음 가는 여행에 추천|Best for a first visit', '항구와 식당이 걸어서 닿지만 비탈이 가파릅니다.|The harbour and restaurants on foot, but the lanes are steep.'),
  ],
  side: [
    a('구시가 반도', 'Old town peninsula', 'Side', '처음 가는 여행에 추천|Best for a first visit', '유적과 식당 사이의 작은 호텔들입니다.|Small hotels among the ruins and restaurants.'),
    a('해변 리조트', 'Beach resorts', 'Kumköy Side', '해변 휴양|Beach holidays', '양쪽 해안의 큰 리조트로, 구시가까지 버스나 걷기로 갑니다.|Big resorts on either coast, a bus ride or walk from the old town.'),
  ],
  rize: [
    a('리제 시내', 'Rize centre', 'Rize', '교통이 편한 곳|Convenient', '버스 터미널과 식당이 가깝습니다.|Near the bus station and restaurants.'),
    a('아이데르', 'Ayder', 'Ayder Yaylası', '고원 마을|Highland village', '나무집 숙소에서 묵고 산길을 걷습니다. 여름에만 여는 곳이 많습니다.|Wooden guesthouses and mountain walks; many open only in summer.'),
  ],
  sinop: [
    a('항구·성벽 안', 'Harbour & old town', 'Sinop', '처음 가는 여행에 추천|Best for a first visit', '감옥 박물관과 항구 식당이 걸어서 닿습니다.|The prison museum and harbour restaurants on foot.'),
  ],
  amasya: [
    a('강가 옛 동네', 'Riverside old quarter', 'Yalıboyu Evleri Amasya', '처음 가는 여행에 추천|Best for a first visit', '오스만 가옥을 고친 숙소에서 바위 무덤 야경이 보입니다.|Restored Ottoman houses with night views of the tombs.'),
  ],
  kayseri: [
    a('시내 중심', 'City centre', 'Kayseri', '처음 가는 여행에 추천|Best for a first visit', '성과 셀주크 건축, 트램이 가깝습니다.|Near the castle, the Seljuk buildings and the tram.'),
  ],
  eskisehir: [
    a('오둔파자르·시내', 'Odunpazarı & centre', 'Odunpazarı', '처음 가는 여행에 추천|Best for a first visit', '옛 동네와 강변, 트램이 가깝습니다.|Near the old quarter, the river and the tram.'),
  ],
  van: [
    a('시내 중심', 'City centre', 'Van', '처음 가는 여행에 추천|Best for a first visit', '아침 거리와 식당, 시내버스가 가깝습니다.|Near the breakfast street and restaurants.'),
  ],
  nemrut: [
    a('카흐타', 'Kâhta', 'Kâhta', '처음 가는 여행에 추천|Best for a first visit', '투어가 출발하는 마을로, 숙소와 식당이 있습니다.|The town tours leave from, with hotels and restaurants.'),
    a('카라도우트 산마을', 'Karadut', 'Karadut', '일출을 볼 때|For sunrise', '정상 가까운 마을의 펜션으로, 새벽 출발이 편합니다.|Guesthouses near the summit, easier for a pre-dawn start.'),
  ],
  istanbul: [
    a('술탄아흐메트', 'Sultanahmet', 'Sultanahmet, Istanbul', '처음 가는 여행에 추천|Best for a first visit', '아야 소피아와 블루 모스크를 걸어서 다닙니다. 저녁에는 조용하고 선택지가 적습니다.|Hagia Sophia and the Blue Mosque on foot; quieter, with fewer options, in the evening.'),
    a('카라쾨이·갈라타', 'Karaköy / Galata', 'Karaköy, Istanbul', '관광과 현지 분위기의 중간|Between sights and local life', '트램과 지하철이 편하고 이스티클랄 거리가 가깝습니다. 언덕이 가파릅니다.|Good tram and metro links near İstiklal Street; the hills are steep.'),
    a('베이올루·지한기르', 'Beyoğlu / Cihangir', 'Cihangir, Istanbul', '카페와 밤 문화|Cafés and nightlife', '카페와 상점, 바가 많은 신시가지입니다.|The newer side of town, busy with cafés, shops and bars.'),
    a('카드쾨이', 'Kadıköy (Asian side)', 'Kadıköy, Istanbul', '현지 분위기|Local feel', '아시아 쪽 동네로 페리를 타고 구시가로 건너갑니다.|On the Asian side, with ferries across to the old city.'),
  ],
  helsingor: [
    a('역·구시가', 'Station & old town', 'Helsingør', '처음 가는 여행에 추천|Best for a first visit', '역과 페리항, 성이 걸어서 닿습니다.|The station, ferry and castle on foot.'),
    a('코펜하겐에서 당일치기', 'Day trip from Copenhagen', 'Copenhagen', '당일치기|As a day trip', '해안 철도로 45분 남짓이라 다녀오기 좋습니다.|About 45 min on the coast line.'),
  ],
  koge: [
    a('역·광장', 'Station & square', 'Køge', '처음 가는 여행에 추천|Best for a first visit', '역과 광장, 항구가 걸어서 닿습니다.|The station, square and harbour on foot.'),
    a('코펜하겐에서 당일치기', 'Day trip from Copenhagen', 'Copenhagen', '당일치기|As a day trip', '기차로 40분 남짓입니다.|About 40 min by train.'),
  ],
  soro: [
    a('쇠뢰 시내', 'Sorø town', 'Sorø', '처음 가는 여행에 추천|Best for a first visit', '교회와 호수가 걸어서 닿습니다. 역은 시내에서 버스로 몇 분입니다.|The church and lake on foot; the station is a few minutes by bus.'),
  ],
  mon: [
    a('스테게', 'Stege', 'Stege', '처음 가는 여행에 추천|Best for a first visit', '섬 중심 마을로 버스와 상점이 모여 있습니다.|The island’s hub, with buses and shops.'),
    a('클린트 근처', 'Near the cliffs', 'Møns Klint', '자연 속에서|In nature', '절벽 근처 숙소와 캠핑장이 있습니다.|Lodges and campsites near the cliffs.'),
  ],
  kolding: [
    a('역·시내 중심', 'Station & centre', 'Kolding', '처음 가는 여행에 추천|Best for a first visit', '역에서 콜딩후스까지 걸어서 10분 남짓입니다.|About 10 min on foot from the station to Koldinghus.'),
  ],
  esbjerg: [
    a('에스비에르 시내', 'Esbjerg centre', 'Esbjerg', '처음 가는 여행에 추천|Best for a first visit', '역과 페리항이 가깝습니다.|Close to the station and ferry.'),
    a('파뇌 노르비', 'Nordby, Fanø', 'Nordby', '섬에서|On the island', '페리 선착장 마을로 해변까지 버스나 자전거로 갑니다.|The ferry village, with buses and bikes to the beach.'),
  ],
  sonderborg: [
    a('항구·시내 중심', 'Harbour & centre', 'Sønderborg', '처음 가는 여행에 추천|Best for a first visit', '성과 항구 산책로가 가깝습니다.|Near the castle and harbour promenade.'),
  ],
  svendborg: [
    a('항구·역', 'Harbour & station', 'Svendborg', '처음 가는 여행에 추천|Best for a first visit', '역과 페리항이 붙어 있어 섬 여행 거점으로 좋습니다.|The station and ferry are side by side, a good base for the islands.'),
  ],
  aeroskobing: [
    a('애뢰스쾨빙 마을', 'Ærøskøbing town', 'Ærøskøbing', '처음 가는 여행에 추천|Best for a first visit', '페리항과 구시가가 걸어서 닿습니다.|The ferry and old town on foot.'),
  ],
  randers: [
    a('역·시내 중심', 'Station & centre', 'Randers', '처음 가는 여행에 추천|Best for a first visit', '레인스코우와 구시가가 걸어서 닿습니다.|The rainforest and old town on foot.'),
    a('오르후스에서 당일치기', 'Day trip from Aarhus', 'Aarhus', '당일치기|As a day trip', '기차로 30분 남짓입니다.|About 30 min by train.'),
  ],
  silkeborg: [
    a('시내 중심', 'Town centre', 'Silkeborg', '처음 가는 여행에 추천|Best for a first visit', '박물관과 선착장이 걸어서 닿습니다.|The museums and boat pier on foot.'),
    a('오르후스에서 당일치기', 'Day trip from Aarhus', 'Aarhus', '당일치기|As a day trip', '기차로 50분 남짓입니다.|About 50 min by train.'),
  ],
  viborg: [
    a('대성당 주변', 'Around the cathedral', 'Viborg', '처음 가는 여행에 추천|Best for a first visit', '구시가와 미술관이 걸어서 닿습니다.|The old town and museum on foot.'),
  ],
  ebeltoft: [
    a('구시가·항구', 'Old town & harbour', 'Ebeltoft', '처음 가는 여행에 추천|Best for a first visit', '군함과 미술관, 구시가가 걸어서 닿습니다.|The frigate, museum and old town on foot.'),
  ],
  frederikshavn: [
    a('역·항구', 'Station & harbour', 'Frederikshavn', '처음 가는 여행에 추천|Best for a first visit', '역과 페리항이 붙어 있습니다.|The station and ferry terminal sit side by side.'),
  ],
  hirtshals: [
    a('항구 주변', 'Harbour area', 'Hirtshals', '처음 가는 여행에 추천|Best for a first visit', '역과 페리항, 수족관이 가깝습니다.|Near the station, ferry and aquarium.'),
  ],
  thisted: [
    a('티스테드 시내', 'Thisted town', 'Thisted', '처음 가는 여행에 추천|Best for a first visit', '역과 상점이 모인 지역 중심지입니다.|The area’s hub, with the station and shops.'),
    a('클리트묄레르', 'Klitmøller', 'Klitmøller', '바닷가에서|By the sea', '서핑과 해변이 바로 앞입니다.|Surf and beach on the doorstep.'),
  ],
  copenhagen: [
    a('인네르 뷔 (구시가)', 'Indre By', 'Indre By, Copenhagen', '처음 가는 여행에 추천|Best for a first visit', '주요 관광지와 교통이 가장 편하고 숙소가 가장 많습니다.|Closest to the sights and transport, with the widest choice of hotels.'),
    a('베스테르브로', 'Vesterbro', 'Vesterbro, Copenhagen', '먹거리와 밤 문화|Food and nightlife', '중앙역과 티볼리 옆이고 쾨드뷔엔 일대에 식당과 바가 많습니다.|Next to Central Station and Tivoli, with Kødbyen’s restaurants and bars.'),
    a('뇌레브로', 'Nørrebro', 'Nørrebro, Copenhagen', '현지 분위기·절약|Local and cheaper', '다양한 식당과 독립 상점이 있는 다문화 동네입니다.|Multicultural, with good restaurants and independent shops.'),
    a('크리스티안스하운', 'Christianshavn', 'Christianshavn, Copenhagen', '운하 분위기|Canal-side', '구시가 맞은편 운하 동네로 다리를 건너면 바로입니다.|The canal quarter just across the bridges from the old town.'),
  ],
  sigtuna: [
    a('옛 시가지', 'Old town', 'Sigtuna', '처음 가는 여행에 추천|Best for a first visit', '중심가와 호숫가가 걸어서 닿습니다.|The main street and lakeshore on foot.'),
    a('스톡홀름에서 당일치기', 'Day trip from Stockholm', 'Stockholm', '당일치기|As a day trip', '기차와 버스로 1시간 안팎이라 스톡홀름에서 다녀오기 좋습니다.|About an hour by train and bus, easy as a day trip from Stockholm.'),
  ],
  vaxholm: [
    a('박스홀름 항구', 'Vaxholm harbour', 'Vaxholm', '처음 가는 여행에 추천|Best for a first visit', '선착장과 버스, 식당이 모여 있습니다.|Near the boats, buses and restaurants.'),
    a('스톡홀름에서 당일치기', 'Day trip from Stockholm', 'Stockholm', '당일치기|As a day trip', '배나 버스로 1시간 안팎입니다.|About an hour by boat or bus.'),
  ],
  orebro: [
    a('시내 중심', 'City centre', 'Örebro', '처음 가는 여행에 추천|Best for a first visit', '역과 성, 광장이 걸어서 닿습니다.|The station, castle and square on foot.'),
  ],
  vasteras: [
    a('시내 중심', 'City centre', 'Västerås', '처음 가는 여행에 추천|Best for a first visit', '역과 대성당이 가깝습니다.|Near the station and cathedral.'),
  ],
  vadstena: [
    a('옛 시가지', 'Old town', 'Vadstena', '처음 가는 여행에 추천|Best for a first visit', '수도원과 성, 호숫가가 걸어서 닿습니다.|The abbey, castle and lakeshore on foot.'),
  ],
  linkoping: [
    a('시내 중심', 'City centre', 'Linköping', '처음 가는 여행에 추천|Best for a first visit', '역과 대성당, 광장이 가깝습니다.|Near the station, cathedral and square.'),
  ],
  jonkoping: [
    a('시내 중심', 'City centre', 'Jönköping', '처음 가는 여행에 추천|Best for a first visit', '역과 호숫가, 박물관이 가깝습니다.|Near the station, lakeshore and museums.'),
    a('그렌나', 'Gränna', 'Gränna', '작은 마을|Small-town stay', '호숫가 작은 마을로, 비싱쇠 배가 여기서 떠납니다.|A small lakeside town where the Visingsö ferry leaves.'),
  ],
  vaxjo: [
    a('시내 중심', 'City centre', 'Växjö', '처음 가는 여행에 추천|Best for a first visit', '역과 대성당, 박물관이 가깝습니다.|Near the station, cathedral and museums.'),
    a('코스타', 'Kosta', 'Kosta', '유리 마을|Glass village', '유리 공방 옆 호텔에서 묵을 수 있습니다.|Stay at the hotel beside the glassworks.'),
  ],
  helsingborg: [
    a('시내 중심', 'City centre', 'Helsingborg', '처음 가는 여행에 추천|Best for a first visit', '역과 항구, 셰르난이 걸어서 닿습니다.|The station, harbour and Kärnan on foot.'),
  ],
  simrishamn: [
    a('시므리스함', 'Simrishamn', 'Simrishamn', '처음 가는 여행에 추천|Best for a first visit', '기차역과 항구, 식당이 모여 있습니다.|The station, harbour and restaurants together.'),
    a('외스테를렌 시골 민박', 'Österlen countryside', 'Kivik', '시골 숙소|Countryside stays', '사과밭과 바닷가 마을의 민박에서 묵습니다.|B&Bs among orchards and seaside villages.'),
  ],
  smogen: [
    a('스뫼겐·쿵스함', 'Smögen & Kungshamn', 'Smögen', '처음 가는 여행에 추천|Best for a first visit', '부두와 식당이 가깝습니다.|Close to the boardwalk and restaurants.'),
    a('피엘바카', 'Fjällbacka', 'Fjällbacka', '작은 어촌|Fishing village', '바위산 아래 어촌 숙소입니다.|Small lodgings under the granite hill.'),
  ],
  karlstad: [
    a('시내 중심', 'City centre', 'Karlstad', '처음 가는 여행에 추천|Best for a first visit', '역과 광장, 강가가 걸어서 닿습니다.|The station, square and riverside on foot.'),
  ],
  mora: [
    a('모라 시내', 'Mora centre', 'Mora', '처음 가는 여행에 추천|Best for a first visit', '역과 소른 박물관이 가깝습니다.|Near the station and the Zorn Museum.'),
    a('레트비크', 'Rättvik', 'Rättvik', '호숫가|Lakeside', '나무 부두 옆 호숫가 마을입니다.|The lakeside village by the long pier.'),
  ],
  gavle: [
    a('시내 중심', 'City centre', 'Gävle', '처음 가는 여행에 추천|Best for a first visit', '역과 강가, 옛 동네가 걸어서 닿습니다.|The station, river and old quarter on foot.'),
  ],
  umea: [
    a('시내 중심', 'City centre', 'Umeå', '처음 가는 여행에 추천|Best for a first visit', '역과 강가, 식당이 가깝습니다.|Near the station, river and restaurants.'),
  ],
  jokkmokk: [
    a('요크모크 마을', 'Jokkmokk village', 'Jokkmokk', '처음 가는 여행에 추천|Best for a first visit', '박물관과 버스 정류장이 가깝습니다. 겨울 시장 주간엔 일찍 예약하세요.|Near the museum and buses; book early for market week.'),
  ],
  nykoping: [
    a('뉘셰핑 시내', 'Nyköping centre', 'Nyköping', '처음 가는 여행에 추천|Best for a first visit', '역과 성, 항구가 걸어서 닿습니다.|The station, castle and harbour on foot.'),
  ],
  mariefred: [
    a('마리에프레드에서 묵기', 'In Mariefred', 'Mariefred', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('스톡홀름에서 다녀오기', 'Base in Stockholm', 'Stockholm', '거점에서 다녀오기|Day trip from a base', '기차와 버스로 약 1시간, 여름엔 증기선으로 약 3시간 30분입니다.|About 1 hr by train and bus, or about 3 hr 30 min by summer steamboat.'),
  ],
  norrkoping: [
    a('노르셰핑 시내', 'Norrköping centre', 'Norrköping', '처음 가는 여행에 추천|Best for a first visit', '역에서 공장 거리와 미술관까지 걸어서 닿습니다.|The mill district and art museum are walkable from the station.'),
  ],
  kristianstad: [
    a('크리스티안스타드 시내', 'Kristianstad centre', 'Kristianstad', '처음 가는 여행에 추천|Best for a first visit', '역과 교회, 나투룸이 걸어서 닿습니다.|The station, church and naturum on foot.'),
  ],
  halmstad: [
    a('할름스타드 시내', 'Halmstad centre', 'Halmstad', '처음 가는 여행에 추천|Best for a first visit', '역과 성, 강변 산책로가 가깝고, 해변까지는 버스로 약 20분입니다.|Near the station, castle and river walks; the beach is about 20 min by bus.'),
  ],
  falkenberg: [
    a('옛 마을 주변', 'Around the old quarter', 'Falkenberg', '처음 가는 여행에 추천|Best for a first visit', '다리와 교회, 강변이 걸어서 닿습니다.|The bridge, church and river on foot.'),
  ],
  varberg: [
    a('바르베리 시내', 'Varberg centre', 'Varberg', '처음 가는 여행에 추천|Best for a first visit', '역과 요새, 해수욕장이 걸어서 닿습니다.|The station, fortress and sea-bath on foot.'),
  ],
  boras: [
    a('보로스 시내', 'Borås centre', 'Borås', '처음 가는 여행에 추천|Best for a first visit', '역과 박물관, 벽화 거리가 걸어서 닿습니다.|The station, museum and mural streets on foot.'),
  ],
  trollhattan: [
    a('트롤헤탄 시내', 'Trollhättan centre', 'Trollhättan', '처음 가는 여행에 추천|Best for a first visit', '역에서 폭포와 갑문까지 걸어서 약 15분입니다.|The falls and locks are about 15 min on foot from the station.'),
  ],
  marstrand: [
    a('마르스트란드에서 묵기', 'In Marstrand', 'Marstrand', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('예테보리에서 다녀오기', 'Base in Gothenburg', 'Gothenburg', '거점에서 다녀오기|Day trip from a base', '버스로 약 1시간에 짧은 페리를 탑니다.|About 1 hr by bus, then a short ferry.'),
  ],
  solvesborg: [
    a('쇨베스보리 시내', 'Sölvesborg centre', 'Sölvesborg', '처음 가는 여행에 추천|Best for a first visit', '역과 옛 마을, 다리가 걸어서 닿습니다.|The station, old town and bridge on foot.'),
  ],
  ostersund: [
    a('외스테르순드 시내', 'Östersund centre', 'Östersund', '처음 가는 여행에 추천|Best for a first visit', '역과 호숫가, 식당이 가깝습니다.|Near the station, lakeshore and restaurants.'),
  ],
  sundsvall: [
    a('순스발 시내', 'Sundsvall centre', 'Sundsvall', '처음 가는 여행에 추천|Best for a first visit', '역과 석조 거리, 문화 센터가 걸어서 닿습니다.|The station, stone streets and culture centre on foot.'),
  ],
  skelleftea: [
    a('셸레프테오 시내', 'Skellefteå centre', 'Skellefteå', '처음 가는 여행에 추천|Best for a first visit', '사라 문화 센터와 강변이 가깝습니다.|Near the Sara Cultural Centre and the river.'),
  ],
  trosa: [
    a('트로사에서 묵기', 'In Trosa', 'Trosa', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('스톡홀름에서 다녀오기', 'Base in Stockholm', 'Stockholm', '거점에서 다녀오기|Day trip from a base', '기차와 버스로 약 1시간 15분입니다.|About 1 hr 15 min by train and bus.'),
  ],
  soderkoping: [
    a('운하 주변 옛 마을', 'Old town by the canal', 'Söderköping', '처음 가는 여행에 추천|Best for a first visit', '갑문과 광장, 언덕이 걸어서 닿습니다.|The locks, square and hill on foot.'),
  ],
  motala: [
    a('모탈라 시내', 'Motala centre', 'Motala', '처음 가는 여행에 추천|Best for a first visit', '역과 항구, 운하가 걸어서 닿습니다.|The station, harbour and canal on foot.'),
  ],
  eksjo: [
    a('목조 옛 마을 주변', 'Around the wooden old town', 'Eksjö', '처음 가는 여행에 추천|Best for a first visit', '역과 광장, 옛 마을이 걸어서 닿습니다.|The station, square and old town on foot.'),
  ],
  borgholm: [
    a('보리홀름 시내', 'Borgholm centre', 'Borgholm', '처음 가는 여행에 추천|Best for a first visit', '항구와 식당, 성터가 가깝습니다.|Near the harbour, restaurants and castle ruin.'),
  ],
  bastad: [
    a('보스타드 항구 주변', 'Around Båstad harbour', 'Båstad', '처음 가는 여행에 추천|Best for a first visit', '항구와 해변, 식당이 가깝습니다.|Near the harbour, beach and restaurants.'),
  ],
  lidkoping: [
    a('리드셰핑 시내', 'Lidköping centre', 'Lidköping', '처음 가는 여행에 추천|Best for a first visit', '역과 광장이 가깝고, 레쾨 성까지는 버스로 약 30분입니다.|Near the station and square; Läckö is about 30 min by bus.'),
  ],
  kungalv: [
    a('쿵엘브에서 묵기', 'In Kungälv', 'Kungälv', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('예테보리에서 다녀오기', 'Base in Gothenburg', 'Gothenburg', '거점에서 다녀오기|Day trip from a base', '버스로 약 25분입니다.|About 25 min by bus.'),
  ],
  stromstad: [
    a('항구 주변', 'Around the harbour', 'Strömstad', '처음 가는 여행에 추천|Best for a first visit', '역과 항구, 섬으로 가는 배가 가깝습니다.|Near the station, harbour and island boats.'),
  ],
  sunne: [
    a('순네 마을', 'Sunne village', 'Sunne', '처음 가는 여행에 추천|Best for a first visit', '역과 호숫가가 가깝습니다.|Near the station and the lake.'),
  ],
  sala: [
    a('살라에서 묵기', 'In Sala', 'Sala', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('웁살라에서 다녀오기', 'Base in Uppsala', 'Uppsala', '거점에서 다녀오기|Day trip from a base', '기차로 약 35분입니다.|About 35 min by train.'),
  ],
  hudiksvall: [
    a('후딕스발 시내', 'Hudiksvall centre', 'Hudiksvall', '처음 가는 여행에 추천|Best for a first visit', '역과 물가, 박물관이 걸어서 닿습니다.|The station, waterfront and museum on foot.'),
  ],
  ornskoldsvik: [
    a('외른셸스비크 시내', 'Örnsköldsvik centre', 'Örnsköldsvik', '처음 가는 여행에 추천|Best for a first visit', '역과 항구가 걸어서 닿습니다.|The station and harbour on foot.'),
  ],
  haparanda: [
    a('하파란다 시내', 'Haparanda centre', 'Haparanda', '처음 가는 여행에 추천|Best for a first visit', '국경 광장과 버스 정류장이 가깝습니다.|Near the border square and buses.'),
  ],
  stockholm: [
    a('감라스탄', 'Gamla Stan', 'Gamla Stan, Stockholm', '옛 시가지 분위기|Old-town atmosphere', '왕궁과 노벨 박물관을 걸어서 갑니다. 숙소가 비싸고 관광객이 많습니다.|The Royal Palace and Nobel Museum on foot; rooms are pricey and it gets crowded.'),
    a('노르말름', 'Norrmalm', 'Norrmalm, Stockholm', '교통과 편리함|Transport and convenience', '중앙역이 있어 공항 열차와 모든 지하철 노선이 편합니다.|Around Central Station, with the airport train and every metro line.'),
    a('쇠데르말름', 'Södermalm', 'Södermalm, Stockholm', '트렌디·현지 분위기|Trendy and local', '카페와 바가 많고 시내를 내려다보는 전망 명소가 있습니다.|Cafés, bars and viewpoints over the city.'),
    a('외스테르말름', 'Östermalm', 'Östermalm, Stockholm', '고급스러움|Upscale', '고급 상점과 박물관이 가까운 조용한 동네입니다.|Smart shops and museums nearby, calm and safe.'),
  ],
  cadiz: [
    a('구시가', 'Old town', 'Plaza de San Juan de Dios, Cádiz', '처음 가는 여행에 추천|Best for a first visit', '바다로 둘러싸인 구시가에 대성당과 시장, 해변이 모두 걸어서 닿습니다.|The sea-ringed old town, with the cathedral, market and beaches all on foot.'),
    a('세비야에서 다녀오기', 'Base in Seville', 'Seville', '거점에서 다녀오기|Day trip from a base', '세비야에서 기차로 약 1시간 40분입니다.|About 1 hr 40 by train from Seville.'),
  ],
  leon: [
    a('구시가', 'Old town', 'Barrio Húmedo León', '처음 가는 여행에 추천|Best for a first visit', '대성당과 바리오 우메도가 걸어서 닿고 역까지 걸어서 약 20분입니다.|The cathedral and the Barrio Húmedo on foot, about 20 min’s walk from the station.'),
  ],
  burgos: [
    a('대성당 주변 구시가', 'Old town by the cathedral', 'Plaza Mayor Burgos', '처음 가는 여행에 추천|Best for a first visit', '대성당과 강변이 걸어서 닿습니다. 기차역은 시 외곽이라 버스나 택시를 탑니다.|The cathedral and riverside on foot; the station is out of town, so take a bus or taxi.'),
  ],
  murcia: [
    a('대성당 주변', 'Around the cathedral', 'Plaza Cardenal Belluga Murcia', '처음 가는 여행에 추천|Best for a first visit', '대성당과 카지노, 광장들이 걸어서 닿습니다. 역까지는 버스나 택시가 편합니다.|The cathedral, casino and squares on foot; take a bus or taxi to the station.'),
  ],
  cartagena: [
    a('구시가와 항구', 'Old town & harbour', 'Calle Mayor Cartagena', '처음 가는 여행에 추천|Best for a first visit', '로마 극장과 항구, 중심가가 모두 걸어서 닿습니다.|The Roman theatre, harbour and main street all on foot.'),
  ],
  'vitoria-gasteiz': [
    a('구시가 아래 중심가', 'Centre below the old town', 'Calle Dato Vitoria', '처음 가는 여행에 추천|Best for a first visit', '광장과 구시가가 걸어서 닿고 기차역까지 걸어서 약 10분입니다.|The square and old town on foot, about 10 min’s walk from the station.'),
  ],
  'a-coruna': [
    a('항구와 구시가', 'Harbour & old town', 'Praza de María Pita A Coruña', '처음 가는 여행에 추천|Best for a first visit', '광장과 항구, 해변 산책로가 걸어서 닿습니다. 역까지는 버스나 택시를 탑니다.|The square, harbour and promenade on foot; take a bus or taxi to the station.'),
  ],
  lugo: [
    a('성벽 안 구시가', 'Inside the walls', 'Praza Maior Lugo', '처음 가는 여행에 추천|Best for a first visit', '성벽과 대성당, 타파스 골목이 모두 걸어서 닿습니다.|The walls, cathedral and tapas lanes all on foot.'),
  ],
  sarria: [
    a('마요르 거리 주변', 'Around the Rúa Maior', 'Rúa Maior Sarria', '순례 출발에 추천|Best for starting the Camino', '순례자 숙소와 호텔이 모여 있고, 순례길이 바로 앞을 지납니다.|Pilgrim hostels and hotels cluster here, right on the Camino.'),
  ],
  vigo: [
    a('구시가와 중심가', 'Old town & centre', 'Porta do Sol Vigo', '처음 가는 여행에 추천|Best for a first visit', '항구와 굴 거리, 우르사이스역이 걸어서 닿습니다.|The port, oyster street and Urzáiz station on foot.'),
  ],
  pontevedra: [
    a('구시가', 'Old town', 'Praza da Ferrería Pontevedra', '처음 가는 여행에 추천|Best for a first visit', '광장과 성당이 걸어서 닿고, 역까지 걸어서 약 15분입니다.|The squares and churches on foot, about 15 min’s walk from the station.'),
  ],
  'las-palmas': [
    a('라스 칸테라스 해변', 'Las Canteras', 'Playa de Las Canteras', '해변 휴양|Beach stay', '해변 앞에 호텔과 식당이 모여 있고, 베게타까지 버스로 약 20분입니다.|Hotels and restaurants on the beach, about 20 min by bus from Vegueta.'),
    a('베게타·트리아나', 'Vegueta & Triana', 'Triana Las Palmas', '처음 가는 여행에 추천|Best for a first visit', '구시가와 쇼핑 거리, 버스터미널이 가깝습니다.|Close to the old town, shopping street and bus station.'),
  ],
  lanzarote: [
    a('푸에르토 델 카르멘', 'Puerto del Carmen', 'Puerto del Carmen', '해변 휴양|Beach stay', '해변 호텔과 식당이 가장 많고 공항이 가깝습니다.|The most beach hotels and restaurants, close to the airport.'),
    a('아레시페', 'Arrecife', 'Arrecife', '버스 이동에 편리|Handy for buses', '섬의 중심 도시로, 버스 노선이 모입니다.|The island capital, where bus routes meet.'),
  ],
  gijon: [
    a('중심가와 해변', 'Centre & beach', 'Plaza Mayor Gijón', '처음 가는 여행에 추천|Best for a first visit', '시마데비야와 해변이 걸어서 닿습니다.|Cimadevilla and the beach on foot.'),
  ],
  valladolid: [
    a('마요르 광장 주변', 'Around the Plaza Mayor', 'Plaza Mayor Valladolid', '처음 가는 여행에 추천|Best for a first visit', '광장과 박물관, 대성당이 걸어서 닿고 역까지 걸어서 약 15분입니다.|The square, museums and cathedral on foot, about 15 min’s walk from the station.'),
  ],
  astorga: [
    a('대성당 주변', 'Around the cathedral', 'Plaza Mayor Astorga', '처음 가는 여행에 추천|Best for a first visit', '주교관과 광장이 걸어서 닿고, 순례자 숙소도 모여 있습니다.|The palace and square on foot, with pilgrim hostels nearby.'),
  ],
  ponferrada: [
    a('구시가', 'Old town', 'Plaza del Ayuntamiento Ponferrada', '처음 가는 여행에 추천|Best for a first visit', '성과 광장이 걸어서 닿습니다.|The castle and square on foot.'),
  ],
  almagro: [
    a('마요르 광장 주변', 'Around the Plaza Mayor', 'Plaza Mayor Almagro', '처음 가는 여행에 추천|Best for a first visit', '광장과 극장이 걸어서 닿습니다.|The square and theatre on foot.'),
  ],
  siguenza: [
    a('구시가', 'Old town', 'Plaza Mayor Sigüenza', '처음 가는 여행에 추천|Best for a first visit', '대성당과 성 사이 작은 구시가로, 역까지 걸어서 약 10분입니다.|The small old town between cathedral and castle, about 10 min’s walk from the station.'),
  ],
  antequera: [
    a('구시가', 'Old town', 'Calle Infante Don Fernando Antequera', '처음 가는 여행에 추천|Best for a first visit', '알카사바와 성당이 걸어서 닿고 버스터미널이 가깝습니다.|The Alcazaba and churches on foot, close to the bus station.'),
  ],
  huesca: [
    a('구시가 아래 중심가', 'Centre', 'Coso Alto Huesca', '처음 가는 여행에 추천|Best for a first visit', '대성당과 기차·버스역이 걸어서 닿습니다. 산과 마을은 차로 다닙니다.|The cathedral and the rail and bus station on foot; drive to the mountains and villages.'),
  ],
  cadaques: [
    a('마을 중심', 'Village centre', 'Cadaqués', '처음 가는 여행에 추천|Best for a first visit', '바닷가와 골목이 걸어서 닿고, 포르트이가트까지 걸어서 약 20분입니다.|The seafront and lanes on foot, about 20 min’s walk to Portlligat.'),
  ],
  peniscola: [
    a('북쪽 해변', 'Playa Norte', 'Playa Norte Peñíscola', '처음 가는 여행에 추천|Best for a first visit', '해변 앞 호텔이 많고 성채 마을까지 걸어서 닿습니다.|Plenty of beachfront hotels, with the walled village on foot.'),
  ],
  'santo-domingo-de-la-calzada': [
    a('대성당 주변', 'Around the cathedral', 'Plaza del Santo Santo Domingo de la Calzada', '처음 가는 여행에 추천|Best for a first visit', '대성당과 순례자 숙소가 모여 있고, 성당 앞에 파라도르가 있습니다.|The cathedral and pilgrim hostels, with a Parador facing the church.'),
  ],
  logrono: [
    a('구시가', 'Old town', 'Calle Laurel Logroño', '처음 가는 여행에 추천|Best for a first visit', '라우렐 거리와 대성당이 걸어서 닿고 역까지 걸어서 약 15분입니다.|Calle Laurel and the cathedral on foot, about 15 min’s walk from the station.'),
  ],
  pamplona: [
    a('구시가', 'Old town', 'Casco Antiguo Pamplona', '처음 가는 여행에 추천|Best for a first visit', '광장과 성벽이 걸어서 닿고 버스터미널까지 걸어서 약 10분입니다.|The square and walls on foot, about 10 min’s walk from the bus station.'),
  ],
  santander: [
    a('시내 중심과 항구', 'Centre & waterfront', 'Paseo de Pereda Santander', '처음 가는 여행에 추천|Best for a first visit', '보틴 센터와 대성당, 역이 걸어서 닿고 사르디네로까지 버스로 약 15분입니다.|Centro Botín, the cathedral and the station on foot; about 15 min by bus to El Sardinero.'),
  ],
  oviedo: [
    a('구시가', 'Old town', 'Casco Antiguo Oviedo', '처음 가는 여행에 추천|Best for a first visit', '대성당과 시드레리아 거리가 걸어서 닿고 역까지 걸어서 약 15분입니다.|The cathedral and cider bars on foot, about 15 min’s walk from the station.'),
  ],
  teruel: [
    a('구시가', 'Old town', 'Plaza del Torico Teruel', '처음 가는 여행에 추천|Best for a first visit', '탑과 대성당이 걸어서 닿고 역에서 계단 ‘에스칼리나타’로 올라옵니다.|The towers and cathedral on foot; climb up from the station by the grand staircase.'),
  ],
  caceres: [
    a('구시가 아래 마요르 광장', 'Plaza Mayor', 'Plaza Mayor Cáceres', '처음 가는 여행에 추천|Best for a first visit', '구시가가 걸어서 닿고 역에서는 버스나 택시로 약 10분입니다.|The old town on foot; about 10 min from the station by bus or taxi.'),
  ],
  merida: [
    a('시내 중심', 'Town centre', 'Plaza de España Mérida', '처음 가는 여행에 추천|Best for a first visit', '극장과 신전, 다리가 모두 걸어서 닿습니다.|The theatre, temple and bridge all on foot.'),
  ],
  ubeda: [
    a('우베다 구시가', 'Úbeda old town', 'Plaza Vázquez de Molina Úbeda', '처음 가는 여행에 추천|Best for a first visit', '광장과 성당이 걸어서 닿고 버스터미널까지 걸어서 약 15분입니다.|The square and churches on foot, about 15 min’s walk from the bus station.'),
  ],
  jerez: [
    a('시내 중심', 'Town centre', 'Plaza del Arenal Jerez', '처음 가는 여행에 추천|Best for a first visit', '보데가와 알카사르가 걸어서 닿고 역까지 걸어서 약 15분입니다.|Bodegas and the Alcázar on foot, about 15 min’s walk from the station.'),
  ],
  tarifa: [
    a('구시가', 'Old town', 'Tarifa old town', '처음 가는 여행에 추천|Best for a first visit', '성과 항구가 걸어서 닿고 버스 정류장까지 걸어서 약 10분입니다.|The castle and port on foot, about 10 min’s walk from the bus stop.'),
  ],
  almeria: [
    a('시내 중심', 'City centre', 'Paseo de Almería', '처음 가는 여행에 추천|Best for a first visit', '알카사바와 대성당이 걸어서 닿고 통합 역까지 걸어서 약 15분입니다.|The Alcazaba and cathedral on foot, about 15 min’s walk from the combined station.'),
  ],
  alicante: [
    a('구시가와 에스플라나다', 'Old town & Explanada', 'Explanada de España', '처음 가는 여행에 추천|Best for a first visit', '해변과 성 엘리베이터가 걸어서 닿고 역까지 걸어서 약 15분입니다.|The beach and castle lift on foot, about 15 min’s walk from the station.'),
  ],
  ibiza: [
    a('이비사 시내 항구', 'Ibiza Town harbour', 'Marina Ibiza', '처음 가는 여행에 추천|Best for a first visit', '달트 빌라와 항구가 걸어서 닿고 공항버스가 다닙니다.|Dalt Vila and the harbour on foot, with the airport bus nearby.'),
  ],
  menorca: [
    a('마온 시내와 항구', 'Mahón centre & harbour', 'Maó centre', '처음 가는 여행에 추천|Best for a first visit', '항구와 구시가가 걸어서 닿고 공항까지 차로 약 10분입니다.|The harbour and old town on foot, about 10 min by car from the airport.'),
  ],
  tenerife: [
    a('라 라구나', 'La Laguna', 'San Cristóbal de La Laguna', '처음 가는 여행에 추천|Best for a first visit', '구시가와 트램이 있고 북부 공항이 가깝습니다. 해변 휴가는 남부 해안이 편합니다.|The old town and tram, close to the north airport; for a beach holiday the south coast is easier.'),
  ],
  marrakech: [
    a('메디나의 리야드', 'Riads in the medina', 'Medina Marrakech', '처음 가는 여행에 추천|Best for a first visit', '안뜰이 있는 전통 가옥 숙소로, 광장과 수크가 걸어서 닿습니다. 차가 못 들어가는 골목이 많아 짐을 옮겨 줄 사람을 미리 부탁하세요.|Traditional courtyard houses within walking distance of the square and souks; cars can’t reach many lanes, so ask the riad to meet you.'),
    a('게리즈', 'Guéliz', 'Gueliz Marrakech', '편하게 머물기|For comfort', '신시가지로, 역과 마조렐 정원이 가깝고 호텔과 카페가 많습니다.|The new town, near the station and Jardin Majorelle, with hotels and cafés.'),
  ],
  essaouira: [
    a('메디나', 'Medina', 'Medina Essaouira', '처음 가는 여행에 추천|Best for a first visit', '성벽과 항구가 걸어서 닿습니다.|The ramparts and port on foot.'),
  ],
  merzouga: [
    a('사막 캠프', 'Desert camp', 'Erg Chebbi', '처음 가는 여행에 추천|Best for a first visit', '모래언덕 사이 텐트 숙소로, 낙타 트레킹과 저녁·아침이 함께인 경우가 많습니다.|Tented camps among the dunes, usually with the camel trek, dinner and breakfast included.'),
    a('메르주가 마을', 'Merzouga village', 'Merzouga', '편하게 머물기|For comfort', '모래언덕 바로 앞 호텔(오베르주)에서 묵고 낮에 사막을 다녀옵니다.|Stay in an auberge at the foot of the dunes and visit the desert by day.'),
  ],
  fez: [
    a('페스 엘 발리의 리야드', 'Riads in Fes el-Bali', 'Fes el Bali', '처음 가는 여행에 추천|Best for a first visit', '메디나 안 전통 가옥 숙소입니다. 길이 복잡해 숙소에서 블루 게이트까지 마중을 부탁하세요.|Traditional houses inside the medina; the lanes are confusing, so ask your riad to meet you at the Blue Gate.'),
  ],
  chefchaouen: [
    a('메디나', 'Medina', 'Chefchaouen medina', '처음 가는 여행에 추천|Best for a first visit', '광장과 골목이 걸어서 닿습니다. 버스터미널은 언덕 아래라 택시를 탑니다.|The square and lanes on foot; the bus station is downhill, so take a taxi.'),
  ],
  tangier: [
    a('메디나와 카스바', 'Medina & Kasbah', 'Kasbah Tangier', '처음 가는 여행에 추천|Best for a first visit', '카스바와 카페가 걸어서 닿고 시내 항구가 가깝습니다.|The kasbah and cafés on foot, near the city ferry port.'),
    a('신시가지', 'Ville Nouvelle', 'Boulevard Pasteur Tangier', '편하게 머물기|For comfort', '대로를 따라 호텔과 식당이 모여 있고 역은 택시로 약 10분입니다.|Hotels and restaurants along the boulevards, about 10 min by taxi to the station.'),
  ],
  rabat: [
    a('메디나 주변과 아그달', 'Around the medina & Agdal', 'Medina Rabat', '처음 가는 여행에 추천|Best for a first visit', '카스바와 메디나가 걸어서 닿고 트램이 시내를 잇습니다.|The kasbah and medina on foot, with a tram across town.'),
  ],
  casablanca: [
    a('시내 중심', 'City centre', 'Place Mohammed V Casablanca', '처음 가는 여행에 추천|Best for a first visit', '아르데코 거리와 카사 포르역이 가깝고 트램이 다닙니다.|Near the Art Deco streets and Casa-Port station, on the tram line.'),
  ],
  meknes: [
    a('메디나', 'Medina', 'Medina Meknes', '처음 가는 여행에 추천|Best for a first visit', '엘헤딤 광장과 바브 만수르가 걸어서 닿습니다.|El-Hedim square and Bab Mansour on foot.'),
    a('페스에서 다녀오기', 'Base in Fez', 'Fez', '거점에서 다녀오기|Day trip from a base', '기차로 약 36분입니다.|About 36 min by train.'),
  ],
  ifrane: [
    a('시내 중심', 'Town centre', 'Ifrane', '처음 가는 여행에 추천|Best for a first visit', '공원과 식당이 걸어서 닿습니다.|Parks and restaurants on foot.'),
    a('페스에서 다녀오기', 'Base in Fez', 'Fez', '거점에서 다녀오기|Day trip from a base', '차로 약 1시간 10분입니다.|About 1 hr 10 by car.'),
  ],
  tetouan: [
    a('메디나와 신시가지 경계', 'Medina edge & Ensanche', 'Place Hassan II Tetouan', '처음 가는 여행에 추천|Best for a first visit', '메디나와 스페인풍 신시가지가 모두 가깝습니다.|Close to both the medina and the Spanish-era new town.'),
    a('탕헤르에서 다녀오기', 'Base in Tangier', 'Tangier', '거점에서 다녀오기|Day trip from a base', '버스로 약 1시간입니다.|About 1 hr by bus.'),
  ],
  asilah: [
    a('메디나', 'Medina', 'Medina Asilah', '처음 가는 여행에 추천|Best for a first visit', '성벽 안 숙소에서 바다와 골목이 가깝습니다.|Inside the walls, by the sea and the lanes.'),
    a('탕헤르에서 다녀오기', 'Base in Tangier', 'Tangier', '거점에서 다녀오기|Day trip from a base', '기차로 약 35분입니다.|About 35 min by train.'),
  ],
  'al-hoceima': [
    a('시내와 케마도 해변', 'Town & Quemado beach', 'Al Hoceima', '처음 가는 여행에 추천|Best for a first visit', '해변과 식당이 걸어서 닿습니다.|Beach and restaurants on foot.'),
  ],
  'el-jadida': [
    a('포르투갈 도시 주변', 'Around the Portuguese City', 'Cité portugaise El Jadida', '처음 가는 여행에 추천|Best for a first visit', '요새와 해변이 걸어서 닿습니다.|The fortress and beach on foot.'),
    a('카사블랑카에서 다녀오기', 'Base in Casablanca', 'Casablanca', '거점에서 다녀오기|Day trip from a base', '기차로 약 1시간 30분입니다.|About 1 hr 30 by train.'),
  ],
  ouarzazate: [
    a('시내 중심', 'Town centre', 'Ouarzazate', '처음 가는 여행에 추천|Best for a first visit', '카스바와 버스터미널이 가깝습니다.|Close to the kasbah and the bus station.'),
  ],
  tinghir: [
    a('토드가 협곡 길', 'Todgha Gorge road', 'Todgha Gorge', '처음 가는 여행에 추천|Best for a first visit', '협곡 입구와 오아시스가 가깝습니다.|Close to the gorge and the oasis.'),
    a('시내', 'Town', 'Tinghir', '처음 가는 여행에 추천|Best for a first visit', '버스터미널과 식당이 가깝습니다.|Close to the bus station and restaurants.'),
  ],
  agadir: [
    a('해변 지구', 'Beachfront', 'Agadir Beach', '처음 가는 여행에 추천|Best for a first visit', '해변과 산책로, 식당이 가깝습니다.|Beach, promenade and restaurants close by.'),
  ],
  taroudant: [
    a('메디나', 'Medina', 'Taroudant', '처음 가는 여행에 추천|Best for a first visit', '광장과 수크가 걸어서 닿습니다.|The squares and souks on foot.'),
    a('아가디르에서 다녀오기', 'Base in Agadir', 'Agadir', '거점에서 다녀오기|Day trip from a base', '차로 약 1시간 15분입니다.|About 1 hr 15 by car.'),
  ],
  tunis: [
    a('메디나 근처 시내', 'City centre by the medina', 'Avenue Habib Bourguiba Tunis', '처음 가는 여행에 추천|Best for a first visit', '메디나와 대로가 걸어서 닿고 TGM 역이 가깝습니다.|The medina and boulevard on foot, near the TGM station.'),
    a('시디 부 사이드', 'Sidi Bou Said', 'Sidi Bou Said', '조용히 머물기|For a quiet stay', '바다를 내려다보는 언덕 마을로, 시내까지 TGM으로 약 35분입니다.|The hillside village above the sea, about 35 min to the city by TGM.'),
  ],
  sousse: [
    a('메디나 근처 시내', 'Centre by the medina', 'Medina of Sousse', '처음 가는 여행에 추천|Best for a first visit', '메디나와 항구, 역이 걸어서 닿습니다.|The medina, port and station on foot.'),
  ],
  monastir: [
    a('리바트 주변', 'Around the ribat', 'Ribat of Monastir', '처음 가는 여행에 추천|Best for a first visit', '리바트와 영묘, 해변이 걸어서 닿고 공항이 가깝습니다.|The ribat, mausoleum and beach on foot, close to the airport.'),
  ],
  kairouan: [
    a('수스에서 다녀오기', 'Base in Sousse', 'Sousse', '거점에서 다녀오기|Day trip from a base', '수스에서 루아지로 약 1시간이라 당일로 많이 다녀옵니다.|About 1 hr by louage from Sousse, so most visit as a day trip.'),
  ],
  cairo: [
    a('자말렉', 'Zamalek', 'Zamalek Cairo', '처음 가는 여행에 추천|Best for a first visit', '나일강 섬의 조용한 동네로, 카페와 호텔이 많고 시내 중심이 가깝습니다.|A calm Nile-island neighbourhood of cafés and hotels close to downtown.'),
    a('기자 피라미드 근처', 'Near the Giza pyramids', 'Giza', '피라미드 보기|For the pyramids', '피라미드가 보이는 호텔이 많고 대이집트 박물관이 가깝습니다. 시내까지는 차로 40분 이상 걸립니다.|Many hotels with pyramid views, near the Grand Egyptian Museum; downtown is 40+ min by car.'),
  ],
  luxor: [
    a('동안 시내', 'East bank', 'Luxor Corniche', '처음 가는 여행에 추천|Best for a first visit', '신전과 역, 식당이 걸어서 닿습니다. 서안은 배나 다리로 건넙니다.|Temples, station and restaurants on foot; cross to the west bank by ferry or bridge.'),
  ],
  aswan: [
    a('나일강변', 'Nile corniche', 'Aswan Corniche', '처음 가는 여행에 추천|Best for a first visit', '강변 호텔에서 펠루카를 보고, 역과 시장이 걸어서 닿습니다.|Riverside hotels with felucca views, near the station and souk.'),
  ],
  alexandria: [
    a('코르니시', 'The Corniche', 'Corniche Alexandria', '처음 가는 여행에 추천|Best for a first visit', '바다가 보이는 호텔이 많고 요새와 도서관이 가깝습니다.|Many sea-view hotels near the fort and library.'),
  ],
  hurghada: [
    a('시내 남쪽 해변 리조트', 'Beach resorts', 'Hurghada', '처음 가는 여행에 추천|Best for a first visit', '해변 리조트가 길게 이어지고 공항이 가깝습니다.|A long strip of beach resorts close to the airport.'),
  ],
  rashid: [
    a('알렉산드리아에서 다녀오기', 'Base in Alexandria', 'Alexandria', '거점에서 다녀오기|Day trip from a base', '차로 약 50분입니다.|About 50 min by car.'),
    a('시내', 'Town', 'Rashid', '처음 가는 여행에 추천|Best for a first visit', '박물관과 옛 저택이 걸어서 닿습니다.|The museum and old houses are on foot.'),
  ],
  faiyum: [
    a('카이로에서 다녀오기', 'Base in Cairo', 'Cairo', '거점에서 다녀오기|Day trip from a base', '차로 약 1시간 15분입니다.|About 1 hr 15 by car.'),
    a('카룬 호숫가', 'Lake Qarun shore', 'Lake Qarun', '처음 가는 여행에 추천|Best for a first visit', '호수와 사막 투어 출발이 가깝습니다.|Close to the lake and desert tours.'),
  ],
  bahariya: [
    a('바위티', 'El Bawiti', 'Bawiti', '처음 가는 여행에 추천|Best for a first visit', '사막 투어가 출발하는 중심 마을입니다.|The main village, where desert tours start.'),
  ],
  'el-quseir': [
    a('구시가와 해변', 'Old town & beaches', 'El Quseir', '처음 가는 여행에 추천|Best for a first visit', '요새와 옛 항구가 걸어서 닿습니다.|The fort and old harbour are on foot.'),
  ],
  'marsa-alam': [
    a('해변 리조트', 'Beach resorts', 'Marsa Alam', '처음 가는 여행에 추천|Best for a first visit', '리조트마다 바다 앞 산호초가 있습니다.|Most resorts have a house reef.'),
  ],
  'el-alamein': [
    a('알렉산드리아에서 다녀오기', 'Base in Alexandria', 'Alexandria', '거점에서 다녀오기|Day trip from a base', '차로 약 1시간 30분입니다.|About 1 hr 30 by car.'),
    a('해변 리조트', 'Beach resorts', 'El Alamein', '처음 가는 여행에 추천|Best for a first visit', '여름 휴가철에 붐빕니다.|Busy in the summer holidays.'),
  ],
  siwa: [
    a('시와 마을', 'Siwa town', 'Siwa', '처음 가는 여행에 추천|Best for a first visit', '샬리 요새 아래 마을로, 자전거로 유적을 돌 수 있습니다.|The town below the Shali; the sights are a bike ride away.'),
  ],
  'sharm-el-sheikh': [
    a('나마 베이', 'Naama Bay', 'Naama Bay', '처음 가는 여행에 추천|Best for a first visit', '식당과 가게가 모여 있어 걸어 다니기 좋습니다.|Restaurants and shops within walking distance.'),
  ],
  dahab: [
    a('마스밧(아살라)', 'Masbat (Asalah)', 'Masbat Dahab', '처음 가는 여행에 추천|Best for a first visit', '바닷가 산책로에 식당과 다이빙 센터가 모여 있습니다.|Restaurants and dive centres line the seafront promenade.'),
  ],
  'saint-catherine': [
    a('수도원 근처', 'Near the monastery', 'Saint Catherine', '처음 가는 여행에 추천|Best for a first visit', '수도원과 등산로 입구가 가깝습니다.|Close to the monastery and the trailhead.'),
    a('다합에서 다녀오기', 'Base in Dahab', 'Dahab', '거점에서 다녀오기|Day trip from a base', '차로 약 1시간 35분입니다.|About 1 hr 35 by car.'),
  ],
  amman: [
    a('제벨 암만 (레인보 거리)', 'Jabal Amman (Rainbow Street)', 'Rainbow Street Amman', '처음 가는 여행에 추천|Best for a first visit', '카페 거리와 시내 유적이 가깝고 분위기가 좋습니다.|Close to the café street and the downtown sights, with a pleasant atmosphere.'),
  ],
  petra: [
    a('와디 무사', 'Wadi Musa', 'Wadi Musa', '처음 가는 여행에 추천|Best for a first visit', '페트라 입구 마을로, 이틀 이상 묵으며 이른 아침에 들어가면 덜 붐빕니다.|The town at the gate of Petra; stay two nights or more and go in early to beat the crowds.'),
  ],
  'wadi-rum': [
    a('사막 캠프', 'Desert camp', 'Wadi Rum', '처음 가는 여행에 추천|Best for a first visit', '캠프에서 마을이나 방문자 센터로 마중을 나옵니다.|Camps pick you up from the village or visitor centre.'),
  ],
  aqaba: [
    a('시내와 해변', 'Town & beach', 'Aqaba', '처음 가는 여행에 추천|Best for a first visit', '요새와 식당이 걸어서 닿고, 남쪽 해변은 택시로 갑니다.|The fort and restaurants on foot; take a taxi to South Beach.'),
  ],
  edfu: [
    a('나일강 크루즈', 'On a Nile cruise', 'Edfu', '크루즈로 들르기|Visit by cruise', '대부분 룩소르–아스완 크루즈로 들르거나 두 도시 사이 기차·차로 잠깐 내립니다.|Most visit on a Luxor–Aswan cruise or stop briefly by train or car between the two.'),
  ],
  'kom-ombo': [
    a('나일강 크루즈', 'On a Nile cruise', 'Kom Ombo', '크루즈로 들르기|Visit by cruise', '대부분 크루즈로 들르거나 아스완에서 차로 약 50분 다녀옵니다.|Most visit on a cruise or as a 50-min drive from Aswan.'),
  ],
  'abu-simbel': [
    a('아부심벨 마을', 'Abu Simbel village', 'Abu Simbel', '처음 가는 여행에 추천|Best for a first visit', '마을에 묵으면 소리와 빛의 쇼와 이른 아침 신전을 여유 있게 봅니다. 대부분은 아스완에서 당일로 다녀옵니다.|Staying lets you see the evening show and the temples early; most visit as a day trip from Aswan.'),
  ],
  doha: [
    a('무셰이레브·수크 와키프', 'Msheireb & Souq Waqif', 'Msheireb Downtown Doha', '처음 가는 여행에 추천|Best for a first visit', '시장과 박물관, 지하철 환승역이 걸어서 닿습니다.|The souq, museums and the Metro interchange on foot.'),
    a('웨스트베이', 'West Bay', 'West Bay Doha', '전망 좋은 호텔|Hotels with views', '고층 호텔이 모인 신도심으로, 코르니시와 지하철이 가깝습니다.|The high-rise hotel district near the Corniche and the Metro.'),
  ],
  jerusalem: [
    a('구시가 근처 (야파 문)', 'Near the Old City (Jaffa Gate)', 'Jaffa Gate Jerusalem', '처음 가는 여행에 추천|Best for a first visit', '구시가와 마밀라 거리가 걸어서 닿고 경전철이 가깝습니다.|The Old City and Mamilla on foot, near the light rail.'),
  ],
  'tel-aviv': [
    a('해변 근처 시내', 'Near the beach', 'Tel Aviv beach', '처음 가는 여행에 추천|Best for a first visit', '해변과 카르멜 시장, 화이트 시티가 걸어서 닿습니다.|The beach, Carmel Market and White City on foot.'),
  ],
  haifa: [
    a('독일인 거주지', 'German Colony', 'German Colony Haifa', '처음 가는 여행에 추천|Best for a first visit', '바하이 정원 아래 식당 거리로, 역과 항구가 가깝습니다.|The restaurant street below the gardens, near the station and port.'),
  ],
  'dead-sea': [
    a('엔 보케크 호텔', 'Ein Bokek hotels', 'Ein Bokek', '처음 가는 여행에 추천|Best for a first visit', '해변 호텔에 묵으면 해 뜨기 전 마사다에 오르기 좋습니다. 예루살렘에서 당일로도 다녀옵니다.|A beach hotel makes a pre-dawn Masada climb easy; it is also a day trip from Jerusalem.'),
  ],
  dubai: [
    a('다운타운 두바이', 'Downtown Dubai', 'Downtown Dubai', '처음 가는 여행에 추천|Best for a first visit', '부르즈 할리파·두바이 몰이 걸어서 닿고 지하철역이 가깝습니다.|The Burj Khalifa and Dubai Mall on foot, near the Metro.'),
    a('두바이 마리나', 'Dubai Marina', 'Dubai Marina', '해변 휴양|Beach stay', '해변과 마리나 산책로가 가깝고 트램·지하철이 다닙니다.|Close to the beach and marina walk, with the tram and Metro.'),
    a('데이라·버 두바이', 'Deira & Bur Dubai', 'Bur Dubai', '실속 여행|Budget stays', '옛 시장과 크리크가 가깝고 숙소 값이 저렴한 편입니다.|Near the old souks and creek, with cheaper hotels.'),
  ],
  'abu-dhabi': [
    a('코르니시', 'Corniche', 'Abu Dhabi Corniche', '처음 가는 여행에 추천|Best for a first visit', '바닷가 산책로와 카스르 알 호슨이 가깝습니다.|Near the seafront and Qasr Al Hosn.'),
    a('사디야트·야스섬', 'Saadiyat & Yas Island', 'Saadiyat Island', '해변 리조트|Beach resorts', '루브르 아부다비와 해변 리조트, 테마파크가 가깝습니다.|Near the Louvre Abu Dhabi, beach resorts and the theme parks.'),
  ],
  'al-ain': [
    a('오아시스 주변 시내', 'Centre near the Oasis', 'Al Ain Oasis', '처음 가는 여행에 추천|Best for a first visit', '오아시스와 궁전 박물관이 걸어서 닿습니다. 아부다비·두바이에서 당일로도 다녀옵니다.|The oasis and palace museum on foot; also a day trip from Abu Dhabi or Dubai.'),
  ],
  riyadh: [
    a('올라야', 'Olaya', 'Olaya Riyadh', '처음 가는 여행에 추천|Best for a first visit', '킹덤 센터 주변 상업 지구로 호텔과 식당이 많고 메트로가 다닙니다.|The business district around the Kingdom Centre, with many hotels and restaurants on the Metro.'),
  ],
  jeddah: [
    a('알 하므라·코르니시', 'Al Hamra & the Corniche', 'Al Hamra Jeddah', '처음 가는 여행에 추천|Best for a first visit', '해안 산책로와 분수가 가깝고 알발라드까지 차로 15분 남짓입니다.|Close to the seafront and the fountain, about 15 min by car from Al-Balad.'),
  ],
  alula: [
    a('알울라 구시가 주변', 'Around AlUla Old Town', 'AlUla Old Town', '처음 가는 여행에 추천|Best for a first visit', '구시가와 식당가가 가깝습니다. 사막 리조트도 많습니다.|Near the old town and restaurants; there are many desert resorts too.'),
  ],
  'kuwait-city': [
    a('샤르크·시내', 'Sharq & the centre', 'Sharq Kuwait City', '처음 가는 여행에 추천|Best for a first visit', '수크·그랜드 모스크·바닷가가 가깝습니다.|Close to the souq, the Grand Mosque and the seafront.'),
  ],
  algiers: [
    a('알제 중심가 (디두슈 무라드 거리)', 'Central Algiers (Rue Didouche Mourad)', 'Rue Didouche Mourad Alger', '처음 가는 여행에 추천|Best for a first visit', '그랑드 포스트와 카스바가 가깝고 지하철이 다닙니다.|Close to the Grande Poste and the Casbah, on the metro.'),
  ],
  oran: [
    a('시내 중심 (11월 1일 광장 주변)', 'City centre (around Place du 1er Novembre)', 'Place du 1er Novembre Oran', '처음 가는 여행에 추천|Best for a first visit', '광장과 해안 산책로가 걸어서 닿습니다.|The square and the seafront are within walking distance.'),
  ],
  constantine: [
    a('시내 중심', 'City centre', 'Constantine centre ville', '처음 가는 여행에 추천|Best for a first visit', '다리와 궁전이 걸어서 닿습니다. 유적은 차를 빌리거나 기사를 구해 다녀옵니다.|The bridges and palace on foot; hire a car or driver for the ruins.'),
  ],
  ghardaia: [
    a('가르다이아 시내', 'Ghardaïa town', 'Ghardaïa', '처음 가는 여행에 추천|Best for a first visit', '시장 광장과 가이드 사무소가 가깝습니다.|Close to the market square and the guide offices.'),
  ],
  muscat: [
    a('무트라', 'Mutrah', 'Mutrah Muscat', '처음 가는 여행에 추천|Best for a first visit', '수크·코니시·옛 무스카트가 가깝습니다.|Close to the souq, the corniche and old Muscat.'),
    a('쿠룸·샤티 알 쿠룸', 'Qurum & Shatti Al Qurum', 'Shatti Al Qurum', '바닷가 호텔|Beach hotels', '해변 호텔과 식당이 모여 있고 오페라 하우스가 가깝습니다.|Beach hotels and restaurants, close to the opera house.'),
  ],
  nizwa: [
    a('니즈와 시내', 'Nizwa town', 'Nizwa', '처음 가는 여행에 추천|Best for a first visit', '요새와 수크를 걸어서 보고, 근교는 차로 다녀옵니다.|Walk to the fort and souq; drive to the sights around.'),
  ],
  sur: [
    a('수르 시내', 'Sur town', 'Sur Oman', '처음 가는 여행에 추천|Best for a first visit', '다우 조선소와 바닷가가 가깝고, 와디와 거북 해변은 차로 다녀옵니다.|Close to the dhow yard and the seafront; drive to the wadis and turtle beach.'),
  ],
  salalah: [
    a('살랄라 시내·알 하파', 'Salalah centre & Al Haffa', 'Al Haffa Salalah', '처음 가는 여행에 추천|Best for a first visit', '유향 시장과 알 발리드가 가깝습니다.|Close to the frankincense souq and Al Baleed.'),
  ],
  bethlehem: [
    a('구유 광장 주변', 'Around Manger Square', 'Manger Square Bethlehem', '처음 가는 여행에 추천|Best for a first visit', '성탄 교회와 옛 시가를 걸어서 봅니다.|Walk to the Church of the Nativity and the old town.'),
  ],
  jericho: [
    a('예리코 시내', 'Jericho town', 'Jericho', '처음 가는 여행에 추천|Best for a first visit', '유적과 케이블카가 차로 몇 분 거리입니다.|The sites and the cable car are a few minutes away by car.'),
  ],
  hebron: [
    a('베들레헴', 'Bethlehem', 'Bethlehem', '거점에서 다녀오기|Day trip from a base', '베들레헴에서 버스로 약 45분입니다.|About 45 min by bus from Bethlehem.'),
  ],
  ramallah: [
    a('알 마나라 광장 주변', 'Around Al-Manara Square', 'Al-Manara Square Ramallah', '처음 가는 여행에 추천|Best for a first visit', '시내 카페·식당과 버스 터미널이 가깝습니다.|Close to the cafés, restaurants and bus station.'),
  ],
  beirut: [
    a('젬마이제·마르 미하일', 'Gemmayzeh & Mar Mikhael', 'Gemmayzeh Beirut', '처음 가는 여행에 추천|Best for a first visit', '식당·바가 모여 있고 시내 중심이 가깝습니다.|Restaurants and bars, close to downtown.'),
    a('함라', 'Hamra', 'Hamra Street Beirut', '현지 분위기|Local feel', '대학가 상점가로, 코니시까지 걸어갑니다.|The university shopping district, within walking distance of the Corniche.'),
  ],
  byblos: [
    a('비블로스 구시가', 'Byblos old town', 'Byblos', '처음 가는 여행에 추천|Best for a first visit', '유적·시장·항구를 걸어서 봅니다.|Walk to the ruins, souq and harbour.'),
  ],
  bsharri: [
    a('브샤리 마을', 'Bsharri village', 'Bsharri', '처음 가는 여행에 추천|Best for a first visit', '지브란 박물관과 계곡 입구가 가깝습니다.|Close to the Gibran Museum and the valley trails.'),
  ],
  seville: [
    a('산타 크루스', 'Santa Cruz', 'Barrio Santa Cruz, Seville', '처음 가는 여행에 추천|Best for a first visit', '대성당과 알카사르를 걸어서 다닙니다. 골목이 좁아 택시가 못 들어가는 곳이 많고 짐 끌기가 힘듭니다.|The cathedral and Alcázar on foot; the lanes are too narrow for taxis in places and hard work with luggage.'),
    a('엘 아레날', 'El Arenal', 'El Arenal, Seville', '중심가·타파스|Central, for tapas', '대성당과 강 사이로 산타 크루스보다 조금 저렴합니다.|Between the cathedral and the river, slightly cheaper than Santa Cruz.'),
    a('트리아나', 'Triana', 'Triana, Seville', '현지 분위기·플라멩코|Local feel and flamenco', '다리를 건너 강 건너편 동네로 시장과 플라멩코 공연장이 있습니다. 중심까지 걸어서 10분쯤입니다.|Across the river, with its market and flamenco venues; about ten minutes’ walk to the centre.'),
    a('알라메다', 'Alameda', 'Alameda de Hércules, Seville', '밤 문화·식당|Nightlife and food', '관광객이 적고 바와 식당이 많은 광장 주변입니다.|Fewer tourists, with bars and restaurants around the square.'),
  ],
  'peso-da-regua': [
    a('강변', 'Riverside', 'Peso da Régua', '처음 가는 여행에 추천|Best for a first visit', '역과 선착장, 박물관이 걸어서 닿습니다. 포도밭 속 킨타 숙소도 많습니다.|The station, piers and museum on foot; many quinta stays among the vines.'),
  ],
  lamego: [
    a('시내 중심', 'Town centre', 'Lamego', '처음 가는 여행에 추천|Best for a first visit', '대성당과 계단 아래 공원이 걸어서 닿습니다.|The cathedral and the park at the foot of the steps on foot.'),
  ],
  amarante: [
    a('다리 주변', 'By the bridge', 'Amarante', '처음 가는 여행에 추천|Best for a first visit', '다리와 수도원, 강변이 모두 걸어서 닿습니다.|The bridge, monastery and riverside all on foot.'),
  ],
  'viana-do-castelo': [
    a('구시가', 'Old town', 'Praça da República Viana do Castelo', '처음 가는 여행에 추천|Best for a first visit', '광장과 강변, 역이 걸어서 닿습니다.|The square, riverside and station on foot.'),
  ],
  alcobaca: [
    a('수도원 앞', 'By the monastery', 'Mosteiro de Alcobaça', '처음 가는 여행에 추천|Best for a first visit', '수도원과 버스터미널이 걸어서 닿습니다. 나자레에 묵고 다녀와도 됩니다.|The monastery and bus station on foot; Nazaré also works as a base.'),
  ],
  setubal: [
    a('구시가와 강변', 'Old town & riverside', 'Setúbal centre', '처음 가는 여행에 추천|Best for a first visit', '시장과 선착장이 걸어서 닿고 역까지 걸어서 약 15분입니다.|The market and piers on foot, about 15 min’s walk from the station.'),
  ],
  ericeira: [
    a('구시가', 'Old village', 'Ericeira', '처음 가는 여행에 추천|Best for a first visit', '해변과 식당이 걸어서 닿고 버스터미널까지 걸어서 약 10분입니다.|Beaches and restaurants on foot, about 10 min’s walk from the bus station.'),
  ],
  manteigas: [
    a('만테이가스 마을', 'Manteigas village', 'Manteigas', '처음 가는 여행에 추천|Best for a first visit', '계곡 산길이 마을에서 시작됩니다. 대중교통이 적어 차가 편합니다.|Valley trails start in the village; with little public transport, a car is easiest.'),
  ],
  monsanto: [
    a('마을 안', 'In the village', 'Monsanto', '처음 가는 여행에 추천|Best for a first visit', '당일 손님이 떠난 저녁과 아침이 조용합니다. 대중교통이 적어 차가 편합니다.|Quiet in the evening and morning once day-trippers leave; a car is easiest.'),
  ],
  tavira: [
    a('강변 구시가', 'Riverside old town', 'Tavira centre', '처음 가는 여행에 추천|Best for a first visit', '다리와 성, 섬행 선착장이 걸어서 닿고 역까지 걸어서 약 10분입니다.|The bridge, castle and island boats on foot, about 10 min’s walk from the station.'),
  ],
  marvao: [
    a('성벽 안', 'Inside the walls', 'Marvão', '처음 가는 여행에 추천|Best for a first visit', '노을과 아침 안개를 보려면 마을 안에 묵습니다. 대중교통이 적어 차가 편합니다.|Stay inside the walls for sunset and morning mist; a car is easiest.'),
  ],
  elvas: [
    a('성벽 안 구시가', 'Old town inside the walls', 'Praça da República Elvas', '처음 가는 여행에 추천|Best for a first visit', '광장과 요새가 걸어서 닿습니다.|The square and forts on foot.'),
  ],
  'ponta-delgada': [
    a('시내 중심과 마리나', 'Centre & marina', 'Ponta Delgada', '처음 가는 여행에 추천|Best for a first visit', '성문과 항구가 걸어서 닿고 공항까지 차로 약 10분입니다. 섬 일주는 차가 편합니다.|The gates and harbour on foot, about 10 min from the airport; a car is easiest for touring the island.'),
  ],
  'angra-do-heroismo': [
    a('구시가', 'Old town', 'Angra do Heroísmo', '처음 가는 여행에 추천|Best for a first visit', '구시가와 항구가 걸어서 닿고 공항까지 차로 약 25분입니다.|The old town and harbour on foot, about 25 min by car from the airport.'),
  ],
  valenca: [
    a('요새 안 구시가', 'Inside the fortress', 'Fortaleza de Valença', '처음 가는 여행에 추천|Best for a first visit', '성벽과 다리, 투이가 모두 걸어서 닿습니다.|The ramparts, the bridge and Tui are all on foot.'),
  ],
  'ponte-de-lima': [
    a('구시가', 'Old town', 'Largo de Camões Ponte de Lima', '처음이라면|First visit', '다리와 광장이 걸어서 닿습니다.|The bridge and square on foot.'),
  ],
  geres: [
    a('제레스 마을', 'Gerês village', 'Gerês', '처음이라면|First visit', '온천 마을로 숙소와 식당이 모여 있습니다.|The spa village, with places to stay and eat.'),
  ],
  braganca: [
    a('성채 아래 시내', 'Town below the citadel', 'Bragança', '처음이라면|First visit', '성채와 박물관이 걸어서 닿습니다.|The citadel and museums on foot.'),
  ],
  'vila-real': [
    a('시내 중심', 'Town centre', 'Vila Real', '처음이라면|First visit', '구시가와 버스 터미널이 가깝습니다.|Near the old town and bus station.'),
  ],
  viseu: [
    a('구시가', 'Old town', 'Rossio Viseu', '처음이라면|First visit', '대성당과 광장이 걸어서 닿습니다.|The cathedral and squares on foot.'),
  ],
  piodao: [
    a('마을 안', 'In the village', 'Piódão', '처음이라면|First visit', '돌집 민박에 묵으며 저녁 풍경을 봅니다.|Stay in a stone guesthouse to see the village at dusk.'),
  ],
  bucaco: [
    a('루소', 'Luso', 'Luso', '처음이라면|First visit', '온천 마을에 묵으며 숲까지 걸어 오릅니다.|Stay in the spa village and walk up to the forest.'),
  ],
  almeida: [
    a('요새 안', 'Inside the fortress', 'Almeida', '처음이라면|First visit', '성벽 안 마을에 묵습니다.|Stay in the village inside the walls.'),
  ],
  sesimbra: [
    a('해변가', 'Seafront', 'Sesimbra', '처음이라면|First visit', '해변과 식당가가 바로 앞입니다.|The beach and restaurants on your doorstep.'),
  ],
  mertola: [
    a('성벽 안 구시가', 'Old town inside the walls', 'Mértola', '처음이라면|First visit', '성과 박물관들이 걸어서 닿습니다.|The castle and museums on foot.'),
  ],
  'vila-nova-de-milfontes': [
    a('마을 중심', 'Village centre', 'Vila Nova de Milfontes', '처음이라면|First visit', '해변과 식당이 걸어서 닿습니다.|The beaches and restaurants on foot.'),
  ],
  silves: [
    a('구시가', 'Old town', 'Silves', '처음이라면|First visit', '성과 대성당이 걸어서 닿습니다.|The castle and cathedral on foot.'),
  ],
  albufeira: [
    a('구시가', 'Old town', 'Albufeira Old Town', '처음이라면|First visit', '해변과 식당가가 걸어서 닿습니다.|The beach and restaurants on foot.'),
  ],
  horta: [
    a('마리나 주변', 'Around the marina', 'Marina da Horta', '처음이라면|First visit', '항구와 식당, 피쿠섬행 선착장이 가깝습니다.|Near the harbour, restaurants and the Pico ferry.'),
  ],
  pico: [
    a('마달레나', 'Madalena', 'Madalena Pico', '처음이라면|First visit', '선착장과 포도밭이 가깝습니다.|Near the ferry and the vineyards.'),
  ],
  'porto-moniz': [
    a('포르투 모니스', 'Porto Moniz', 'Porto Moniz', '처음이라면|First visit', '수영장 바로 앞의 작은 마을입니다.|A small village right by the pools.'),
  ],
  porto: [
    a('히베이라', 'Ribeira', 'Ribeira, Porto', '처음 가는 여행에 추천|Best for a first visit', '강변의 옛 동네로 관광지를 걸어서 다닙니다. 가장 관광객이 많습니다.|The riverside old quarter, walkable to the sights; the most touristy part.'),
    a('바이샤', 'Baixa', 'Baixa, Porto', '중심가·교통|Downtown and transport', '상벤투역이 있는 시내 중심으로 밤에도 활기찹니다.|Downtown around São Bento station, lively at night.'),
    a('세도페이타', 'Cedofeita', 'Cedofeita, Porto', '예술 지구·현지 분위기|Arts district, local feel', '미겔 봄바르다 거리 갤러리가 모인 곳입니다. 주요 관광지와는 조금 떨어져 있습니다.|Galleries along Rua Miguel Bombarda; a little away from the main sights.'),
    a('빌라 노바 드 가이아', 'Vila Nova de Gaia', 'Vila Nova de Gaia riverside', '포트와인 저장고|Port wine cellars', '강 건너 와인 저장고 동네로 숙소는 적습니다. 동 루이스 1세 다리로 건너갑니다.|Across the river by the port lodges, with fewer rooms; over the Dom Luís I bridge.'),
  ],
  milan: [
    a('두오모 주변', 'Duomo / Centro Storico', 'Duomo, Milan', '관광에 가장 편리|Easiest for sightseeing', '걸어서 다니기 좋은 한가운데지만 가장 비쌉니다.|Walkable and central, but the most expensive.'),
    a('브레라', 'Brera', 'Brera, Milan', '중심가지만 분위기 있음|Central with charm', '식당과 갤러리가 많고 두오모까지 걸어서 20분쯤입니다.|Restaurants and galleries, about 20 minutes’ walk to the Duomo.'),
    a('포르타 베네치아', 'Porta Venezia', 'Porta Venezia, Milan', '현지 분위기·가성비|Local feel and value', '식당과 상점이 많고 대중교통이 편합니다.|Good food and shops, with good public transport.'),
    a('중앙역 주변', 'Centrale', 'Milano Centrale', '근교 당일치기|For day trips', '코모 호수·베르가모·베로나로 기차를 자주 탈 때 편합니다.|Handy if you will take the train often to Lake Como, Bergamo or Verona.'),
  ],
  naples: [
    a('역사 지구', 'Centro Storico', 'Centro Storico, Naples', '처음 가는 여행에 추천|Best for a first visit', '관광지가 모여 있지만 시끄럽고 복잡합니다. 숙소가 빨리 차니 일찍 예약하세요.|The sights are here, but it is loud and chaotic; rooms sell out, so book ahead.'),
    a('키아이아', 'Chiaia', 'Chiaia, Naples', '안전하고 조용함|Safe and quiet', '해안 산책로와 상점가가 있는 고급 주거지입니다.|An upscale area by the seafront promenade and shops.'),
    a('플레비시토 광장 주변', 'Piazza del Plebiscito area', 'Piazza del Plebiscito, Naples', '가족 여행·중심가|Families and central', '왕궁 앞 광장 주변으로 관광지까지 걸어서 갑니다.|Around the square by the Royal Palace, walkable to the sights.'),
  ],
  nice: [
    a('구시가 (비외 니스)', 'Vieux Nice (Old Town)', 'Vieux Nice', '처음 가는 여행에 추천|Best for a first visit', '쿠르 살레야 시장과 성 언덕이 가까운 옛 골목입니다.|Old lanes by the Cours Saleya market and Castle Hill.'),
    a('프롬나드 데 장글레', 'Promenade des Anglais', 'Promenade des Anglais, Nice', '해변·가족 여행|Beach and families', '바다 전망과 해변이 바로 앞입니다.|Sea views with the beach right in front.'),
    a('장 메드생·마세나', 'Jean Médecin / Masséna', 'Avenue Jean Médecin, Nice', '쇼핑·교통|Shopping and transport', '트램이 다니는 중심 상점가입니다.|The main shopping street on the tram line.'),
  ],
  zurich: [
    a('구시가 (알트슈타트)', 'Altstadt (Old Town)', 'Altstadt, Zurich', '관광 중심|For sightseeing', '호수, 반호프 거리, 중앙역이 걸어서 15분 안입니다. 숙박비가 가장 비쌉니다.|The lake, Bahnhofstrasse and the main station within about 15 minutes; the priciest area.'),
    a('니더도르프', 'Niederdorf', 'Niederdorf, Zurich', '밤 문화|Nightlife', '리마트강 동쪽 구시가로 바와 중간 가격 호텔이 많고 밤에 시끄럽습니다.|The east-bank old town, with bars and mid-range hotels; loud at night.'),
    a('제펠트', 'Seefeld', 'Seefeld, Zurich', '호숫가의 조용한 동네|Calm by the lake', '호숫가 산책로가 가깝고 트램으로 도심에 쉽게 갑니다.|By the lakeside walk, a short tram ride from the centre.'),
    a('랑슈트라세 (4구)', 'Langstrasse (Kreis 4)', 'Langstrasse, Zurich', '절약형|Cheaper', '숙소가 저렴한 편이고 트램으로 중앙역까지 10분이 안 걸립니다. 밤 문화 거리입니다.|Cheaper rooms, under ten minutes by tram to the main station; a nightlife street.'),
  ],
  dubrovnik: [
    a('구시가', 'Old Town', 'Old Town, Dubrovnik', '처음 가는 여행에 추천|Best for a first visit', '성벽 안이라 관광지를 다 걸어서 봅니다. 여름에는 밤늦게까지 붐빕니다.|Inside the walls with everything on foot; packed and noisy late into summer nights.'),
    a('플로체', 'Ploče', 'Ploče, Dubrovnik', '가깝지만 조용함|Close but quieter', '구시가 바로 동쪽으로 로크룸섬이 보이는 바닷가 호텔이 많습니다.|Just east of the Old Town, with seafront hotels looking at Lokrum.'),
    a('라파드', 'Lapad', 'Lapad, Dubrovnik', '해변·가족 여행|Beaches and families', '해변과 산책로가 있고 구시가까지 버스로 15분쯤입니다.|Beaches and promenades, about 15 minutes by bus from the Old Town.'),
    a('그루시', 'Gruž', 'Gruž, Dubrovnik', '절약형·항구|Budget and the port', '페리·크루즈 항구가 있는 동네로 숙소가 저렴하고 버스가 자주 다닙니다.|By the ferry and cruise port, cheaper and on frequent buses.'),
  ],
  brussels: [
    a('그랑 플라스 주변', 'Grand-Place / city centre', 'Grand-Place, Brussels', '처음 가는 여행에 추천|Best for a first visit', '그랑 플라스, 오줌싸개 동상, 갤러리 생튀베르를 걸어서 갑니다. 관광지라 비싼 편입니다.|The Grand-Place, Manneken Pis and the royal galleries on foot; touristy and pricier.'),
    a('익셀', 'Ixelles', 'Ixelles, Brussels', '먹거리와 예술|Food and the arts', '루이즈 거리와 플라제 광장 주변으로 식당이 많고 오래 머물기 좋습니다.|Around Avenue Louise and Place Flagey, full of places to eat; good for longer stays.'),
    a('생질', 'Saint-Gilles', 'Saint-Gilles, Brussels', '보헤미안 분위기|Bohemian', '예술가와 젊은 여행자가 많은 동네입니다.|Popular with artists and younger travellers.'),
  ],
  valencia: [
    a('구시가 (시우타트 베야)', 'Ciutat Vella (Old Town)', 'Ciutat Vella, Valencia', '처음 가는 여행에 추천|Best for a first visit', '대성당과 시장을 걸어서 다닙니다. 옛 건물을 고친 호텔이 많아 비싼 편입니다.|The cathedral and market on foot; many hotels are converted old buildings and cost more.'),
    a('엘 카르멘', 'El Carmen', 'El Carmen, Valencia', '밤 문화·식당|Nightlife and food', '구시가 안의 바와 식당 골목입니다. 성수기에는 시끄럽습니다.|The bar and restaurant quarter of the old town; noisy in season.'),
    a('루사파', 'Ruzafa', 'Ruzafa, Valencia', '트렌디·가성비|Trendy and good value', '기차역에서 가깝고 관광지보다 현지 분위기가 강합니다.|Close to the station, with more local life than tourist bustle.'),
    a('말바로사 해변', 'Malvarrosa beach', 'Playa de la Malvarrosa, Valencia', '해변|Beach', '해변 바로 옆입니다. 구시가까지는 트램이나 버스를 탑니다.|Right by the beach; the tram or bus takes you to the old town.'),
  ],
  granada: [
    a('중심가 (센트로)', 'Centro', 'Centro, Granada', '처음 가는 여행에 추천|Best for a first visit', '평지라 걷기 쉽고 대성당과 타파스 바가 가깝습니다. 알람브라까지는 오르막입니다.|Flat and walkable near the cathedral and tapas bars; the Alhambra is uphill.'),
    a('레알레호', 'Realejo', 'Realejo, Granada', '알람브라와 가까움|Closest to the Alhambra', '알람브라와 알바이신에 가깝고 식당이 좋은 동네입니다.|Near the Alhambra and the Albaicín, with good places to eat.'),
    a('알바이신', 'Albaicín', 'Albaicín, Granada', '옛 무어 지구의 분위기|Old Moorish quarter', '전망이 좋지만 좁고 가파른 골목이라 짐 끌기가 힘듭니다. 미니버스가 다닙니다.|Great views, but steep, narrow lanes are hard with luggage; minibuses run up.'),
  ],
  hamburg: [
    a('구시가·신시가', 'Altstadt / Neustadt', 'Altstadt, Hamburg', '처음 가는 여행에 추천|Best for a first visit', '관광지를 걸어서 다니고 중앙역이 가까워 당일치기에도 편합니다.|Sights on foot and the main station close by for day trips.'),
    a('하펜시티·슈파이허슈타트', 'HafenCity / Speicherstadt', 'HafenCity, Hamburg', '물가의 현대 지구|Modern waterfront', '엘프필하모니와 미니어처 원더랜드가 가깝습니다.|Near the Elbphilharmonie and Miniatur Wunderland.'),
    a('장크트 게오르크', 'St. Georg', 'St. Georg, Hamburg', '밤 문화·다양성|Nightlife and diversity', '중앙역 뒤편으로 바와 식당이 많습니다.|Behind the main station, full of bars and restaurants.'),
    a('장크트 파울리', 'St. Pauli', 'St. Pauli, Hamburg', '밤 문화|Nightlife', '레퍼반이 있는 유흥가로 밤늦게까지 시끄럽습니다.|Home to the Reeperbahn and loud until late.'),
  ],
  salzburg: [
    a('구시가 (알트슈타트)', 'Altstadt (Old Town)', 'Altstadt, Salzburg', '처음 가는 여행에 추천|Best for a first visit', '관광지와 카페가 문 앞입니다. 기차역에서는 조금 멉니다.|The sights and cafés on the doorstep; a little further from the station.'),
    a('신시가 (노이슈타트)', 'Neustadt', 'Neustadt, Salzburg', '쇼핑·정원|Shopping and gardens', '강 건너 미라벨 정원 쪽으로 구시가까지 걸어서 금방입니다.|Across the river by the Mirabell Gardens, a short walk to the Old Town.'),
    a('중앙역 주변', 'Elisabeth-Vorstadt (station)', 'Salzburg Hauptbahnhof', '기차 당일치기|For train day trips', '기차로 할슈타트 등 근교를 자주 다닐 때 편합니다.|Handy if you will take the train often, e.g. to Hallstatt.'),
  ],
  halden: [
    a('시내 중심', 'Town centre', 'Halden', '처음 가는 여행에 추천|Best for a first visit', '역과 요새, 부두가 걸어서 닿습니다.|The station, fortress and quay on foot.'),
  ],
  kongsberg: [
    a('시내 중심', 'Town centre', 'Kongsberg', '처음 가는 여행에 추천|Best for a first visit', '역과 박물관, 교회가 가깝습니다.|Near the station, museum and church.'),
  ],
  tonsberg: [
    a('부두와 시내', 'Waterfront & centre', 'Tønsberg', '처음 가는 여행에 추천|Best for a first visit', '역과 부두, 성곽 언덕이 걸어서 닿습니다.|The station, waterfront and castle hill on foot.'),
  ],
  rjukan: [
    a('류칸 시내', 'Rjukan centre', 'Rjukan', '처음 가는 여행에 추천|Best for a first visit', '버스와 케이블카, 식당이 가깝습니다.|Near the buses, cable car and restaurants.'),
    a('가우스타 산장', 'Gausta', 'Gaustablikk', '산행 거점|For hiking', '가우스타토펜 아래 산장과 스키 리조트입니다.|Lodges and the ski resort below Gaustatoppen.'),
  ],
  arendal: [
    a('튀홀멘·폴렌', 'Tyholmen & Pollen', 'Arendal', '처음 가는 여행에 추천|Best for a first visit', '항구 둘레에 호텔과 식당이 모여 있습니다.|Hotels and restaurants around the harbour.'),
  ],
  lom: [
    a('롬 마을', 'Lom village', 'Lom', '처음 가는 여행에 추천|Best for a first visit', '교회 근처 호텔과 빵집, 버스가 모여 있습니다.|Hotels, bakery and buses by the church.'),
  ],
  balestrand: [
    a('발레스트란 피오르 가', 'Balestrand fjordside', 'Balestrand', '처음 가는 여행에 추천|Best for a first visit', '목조 호텔과 선착장이 모여 있습니다.|Wooden hotels and the boat quay.'),
    a('피에를란', 'Fjærland', 'Fjærland', '빙하 가까이|Near the glaciers', '1891년 목조 호텔이 있는 조용한 마을입니다.|A quiet village with an 1891 wooden hotel.'),
  ],
  loen: [
    a('로엔', 'Loen', 'Loen', '처음 가는 여행에 추천|Best for a first visit', '피오르 가 호텔과 스카이리프트가 가깝습니다.|Fjordside hotels near the Skylift.'),
    a('올덴', 'Olden', 'Olden', '빙하 가까이|Near the glacier', '브릭스달 빙하 골짜기 입구 마을입니다.|The village at the mouth of the Briksdal valley.'),
  ],
  eidfjord: [
    a('에이드피오르', 'Eidfjord', 'Eidfjord', '처음 가는 여행에 추천|Best for a first visit', '부두 가 호텔과 버스가 모여 있습니다.|Hotels and buses by the quay.'),
    a('울빅', 'Ulvik', 'Ulvik', '사과밭 마을|Orchard village', '피오르 가 호텔과 사이다 농장이 있습니다.|Fjordside hotels and cider farms.'),
  ],
  andalsnes: [
    a('역 앞 시내', 'Station area', 'Åndalsnes', '처음 가는 여행에 추천|Best for a first visit', '역과 곤돌라, 식당이 모여 있습니다.|The station, gondola and restaurants together.'),
  ],
  kristiansund: [
    a('항구 중심', 'Harbour centre', 'Kristiansund', '처음 가는 여행에 추천|Best for a first visit', '부두와 버스, 식당이 모여 있습니다.|The quays, buses and restaurants together.'),
  ],
  vesteralen: [
    a('안데네스', 'Andenes', 'Andenes', '처음 가는 여행에 추천|Best for a first visit', '고래 사파리 부두와 등대가 가깝습니다.|Near the whale-safari quay and lighthouse.'),
  ],
  senja: [
    a('핀스네스', 'Finnsnes', 'Finnsnes', '교통 거점|Transport hub', '쾌속선과 버스, 가게가 모여 있습니다.|Express boats, buses and shops.'),
    a('섬 북쪽 어촌', 'Northern fishing villages', 'Mefjordvær', '처음 가는 여행에 추천|Best for a first visit', '봉우리 가까이 바닷가 오두막(로르부)이 있습니다.|Seaside cabins close to the peaks.'),
  ],
  alta: [
    a('알타 시내', 'Alta centre', 'Alta', '처음 가는 여행에 추천|Best for a first visit', '대성당과 식당, 버스가 모여 있습니다.|Near the cathedral, restaurants and buses.'),
  ],
  kirkenes: [
    a('시내 중심', 'Town centre', 'Kirkenes', '처음 가는 여행에 추천|Best for a first visit', '호텔과 식당, 부두가 가깝습니다.|Hotels, restaurants and the quay close together.'),
  ],
  longyearbyen: [
    a('롱위에아르뷔엔 시내', 'Longyearbyen centre', 'Longyearbyen', '처음 가는 여행에 추천|Best for a first visit', '숙소와 식당이 모두 마을 안에 있습니다.|All lodgings and restaurants are in the settlement.'),
  ],
  drobak: [
    a('드뢰바크에서 묵기', 'In Drøbak', 'Drøbak', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('오슬로에서 다녀오기', 'Base in Oslo', 'Oslo', '거점에서 다녀오기|Day trip from a base', '버스로 약 1시간입니다.|About 1 hr by bus.'),
  ],
  eidsvoll: [
    a('에이드스볼에서 묵기', 'In Eidsvoll', 'Eidsvoll', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('오슬로에서 다녀오기', 'Base in Oslo', 'Oslo', '거점에서 다녀오기|Day trip from a base', '기차로 약 40분입니다.|About 40 min by train.'),
  ],
  sarpsborg: [
    a('사릅스보르그 시내', 'Sarpsborg centre', 'Sarpsborg', '처음 가는 여행에 추천|Best for a first visit', '역과 시내가 가깝고, 프레드릭스타드도 기차로 약 15분입니다.|The station is close to town; Fredrikstad is about 15 min by train.'),
  ],
  drammen: [
    a('강변 시내', 'Riverside centre', 'Drammen', '처음 가는 여행에 추천|Best for a first visit', '역과 광장, 강변 산책로가 걸어서 닿습니다.|The station, square and river walks on foot.'),
  ],
  hamar: [
    a('하마르 시내', 'Hamar centre', 'Hamar', '처음 가는 여행에 추천|Best for a first visit', '역과 호숫가, 식당이 가깝습니다.|Near the station, lakeshore and restaurants.'),
  ],
  sandefjord: [
    a('항구 시내', 'Harbour centre', 'Sandefjord', '처음 가는 여행에 추천|Best for a first visit', '역과 항구, 박물관이 걸어서 닿습니다.|The station, harbour and museum on foot.'),
  ],
  notodden: [
    a('노토덴에서 묵기', 'In Notodden', 'Notodden', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('콩스베르그에서 다녀오기', 'Base in Kongsberg', 'Kongsberg', '거점에서 다녀오기|Day trip from a base', '버스로 약 40분입니다.|About 40 min by bus.'),
  ],
  skien: [
    a('시엔 시내', 'Skien centre', 'Skien', '처음 가는 여행에 추천|Best for a first visit', '역과 선착장, 식당이 가깝습니다.|Near the station, boat landing and restaurants.'),
  ],
  grimstad: [
    a('그림스타드에서 묵기', 'In Grimstad', 'Grimstad', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('크리스티안산에서 다녀오기', 'Base in Kristiansand', 'Kristiansand', '거점에서 다녀오기|Day trip from a base', '버스로 약 50분입니다.|About 50 min by bus.'),
  ],
  mandal: [
    a('만달에서 묵기', 'In Mandal', 'Mandal', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('크리스티안산에서 다녀오기', 'Base in Kristiansand', 'Kristiansand', '거점에서 다녀오기|Day trip from a base', '버스로 약 45분입니다.|About 45 min by bus.'),
  ],
  haugesund: [
    a('하우게순 시내', 'Haugesund centre', 'Haugesund', '처음 가는 여행에 추천|Best for a first visit', '버스터미널과 부둣가, 식당이 가깝습니다.|Near the bus terminal, quays and restaurants.'),
  ],
  molde: [
    a('피오르 가 시내', 'Fjord-side centre', 'Molde', '처음 가는 여행에 추천|Best for a first visit', '버스터미널과 항구, 식당이 걸어서 닿습니다.|The bus terminal, harbour and restaurants on foot.'),
  ],
  narvik: [
    a('나르비크 시내', 'Narvik centre', 'Narvik', '처음 가는 여행에 추천|Best for a first visit', '역과 버스터미널, 케이블카가 가깝습니다.|Near the station, bus terminal and cable car.'),
  ],
  harstad: [
    a('하르스타 시내', 'Harstad centre', 'Harstad', '처음 가는 여행에 추천|Best for a first visit', '부두와 버스터미널, 식당이 가깝습니다.|Near the quay, bus terminal and restaurants.'),
  ],
  geilo: [
    a('역 주변 마을', 'Village by the station', 'Geilo', '처음 가는 여행에 추천|Best for a first visit', '역과 스키장, 호텔이 걸어서 닿습니다.|The station, slopes and hotels on foot.'),
  ],
  larvik: [
    a('라르비크 시내', 'Larvik centre', 'Larvik', '처음 가는 여행에 추천|Best for a first visit', '역과 항구, 저택이 가깝습니다. 여름엔 스타베른도 좋습니다.|Near the station, harbour and manor; Stavern is lovely in summer.'),
  ],
  rosendal: [
    a('로센달에서 묵기', 'In Rosendal', 'Rosendal', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('베르겐에서 다녀오기', 'Base in Bergen', 'Bergen', '거점에서 다녀오기|Day trip from a base', '쾌속선으로 약 1시간 45분입니다.|About 1 hr 45 by express boat.'),
  ],
  laerdal: [
    a('레르달에서 묵기', 'In Lærdal', 'Lærdalsøyri', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('플롬에서 다녀오기', 'Base in Flåm', 'Flåm', '거점에서 다녀오기|Day trip from a base', '버스로 약 40분입니다.|About 40 min by bus.'),
  ],
  solvorn: [
    a('솔보른에서 묵기', 'In Solvorn', 'Solvorn', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('발레스트란에서 다녀오기', 'Base in Balestrand', 'Balestrand', '거점에서 다녀오기|Day trip from a base', '차로 약 1시간입니다.|About 1 hr by car.'),
  ],
  runde: [
    a('룬데에서 묵기', 'In Runde', 'Runde', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('올레순에서 다녀오기', 'Base in Ålesund', 'Ålesund', '거점에서 다녀오기|Day trip from a base', '버스나 차로 약 2시간입니다.|About 2 hrs by bus or car.'),
  ],
  stiklestad: [
    a('스티클레스타에서 묵기', 'In Stiklestad', 'Stiklestad', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('트론헤임에서 다녀오기', 'Base in Trondheim', 'Trondheim', '거점에서 다녀오기|Day trip from a base', '기차와 버스로 약 1시간 30분입니다.|About 1 hr 30 by train and bus.'),
  ],
  oppdal: [
    a('오프달 마을', 'Oppdal village', 'Oppdal', '처음 가는 여행에 추천|Best for a first visit', '역과 스키장, 투어 출발지가 가깝습니다.|Near the station, slopes and tour departures.'),
  ],
  'mo-i-rana': [
    a('모이라나 시내', 'Mo i Rana centre', 'Mo i Rana', '처음 가는 여행에 추천|Best for a first visit', '역과 버스터미널, 식당이 가깝습니다.|Near the station, bus terminal and restaurants.'),
  ],
  bronnoysund: [
    a('항구 마을', 'Harbour town', 'Brønnøysund', '처음 가는 여행에 추천|Best for a first visit', '항구와 버스 정류장, 식당이 가깝습니다.|Near the harbour, bus stop and restaurants.'),
  ],
  lyngen: [
    a('링엔에서 묵기', 'In Lyngen', 'Lyngseidet', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('트롬쇠에서 다녀오기', 'Base in Tromsø', 'Tromsø', '거점에서 다녀오기|Day trip from a base', '버스와 페리로 약 2시간입니다.|About 2 hrs by bus and ferry.'),
  ],
  hammerfest: [
    a('함메르페스트 시내', 'Hammerfest centre', 'Hammerfest', '처음 가는 여행에 추천|Best for a first visit', '항구와 버스터미널, 박물관이 걸어서 닿습니다.|The harbour, bus terminal and museums on foot.'),
  ],
  karasjok: [
    a('카라쇼크 마을', 'Karasjok village', 'Karasjok', '처음 가는 여행에 추천|Best for a first visit', '박물관과 의회, 숙소가 가깝습니다.|Near the museums, parliament and lodgings.'),
  ],
  vardo: [
    a('바르되 시내', 'Vardø centre', 'Vardø', '처음 가는 여행에 추천|Best for a first visit', '항구와 요새, 기념관이 걸어서 닿습니다.|The harbour, fortress and memorial on foot.'),
  ],
  oslo: [
    a('시내 중심 (센트룸)', 'Sentrum', 'Sentrum, Oslo', '처음 가는 여행에 추천|Best for a first visit', '박물관, 식당, 교통을 걸어서 이용합니다. 시끄럽고 비싼 편입니다.|Museums, food and transport on foot; noisier and pricier.'),
    a('아케르 브뤼게', 'Aker Brygge', 'Aker Brygge, Oslo', '피오르 물가|On the fjord', '피오르 전망과 식당이 있고 섬으로 가는 배가 뜹니다. 호텔이 적습니다.|Fjord views, restaurants and ferries to the islands; few hotels.'),
    a('그뤼네르뢰카', 'Grünerløkka', 'Grünerløkka, Oslo', '트렌디한 동네|Trendy', '카페, 빈티지 상점, 바가 많은 도심 북동쪽 동네입니다.|Cafés, vintage shops and bars north-east of the centre.'),
  ],
  hameenlinna: [
    a('시내 중심', 'Town centre', 'Hämeenlinna', '처음 가는 여행에 추천|Best for a first visit', '역과 성, 광장이 걸어서 닿습니다.|The station, castle and square on foot.'),
    a('헬싱키·탐페레에서 당일치기', 'Day trip from Helsinki or Tampere', 'Helsinki', '당일치기|As a day trip', '기차로 헬싱키 약 1시간, 탐페레 40분 남짓이라 다녀오기 좋습니다.|About 1 hr by train from Helsinki and around 40 min from Tampere.'),
  ],
  lahti: [
    a('역·시내 중심', 'Station & centre', 'Lahti', '처음 가는 여행에 추천|Best for a first visit', '역과 광장, 항구행 버스가 가깝습니다.|Close to the station, square and harbour buses.'),
    a('헬싱키에서 당일치기', 'Day trip from Helsinki', 'Helsinki', '당일치기|As a day trip', '기차로 1시간이 안 걸려 헬싱키에서 다녀오기 좋습니다.|Under an hour by train from Helsinki.'),
  ],
  kotka: [
    a('시내 중심', 'Town centre', 'Kotka', '처음 가는 여행에 추천|Best for a first visit', '벨라모와 마레타리움, 버스터미널이 가깝습니다.|Near Vellamo, the Maretarium and the bus station.'),
  ],
  lappeenranta: [
    a('항구·시내 중심', 'Harbour & centre', 'Lappeenranta', '처음 가는 여행에 추천|Best for a first visit', '요새와 항구가 걸어서 닿습니다.|The fortress and harbour on foot.'),
  ],
  imatra: [
    a('이마트란코스키', 'Imatrankoski', 'Imatrankoski', '처음 가는 여행에 추천|Best for a first visit', '급류와 발티온호텔리 옆입니다.|Beside the rapids and the State Hotel.'),
    a('라펜란타에서 당일치기', 'Day trip from Lappeenranta', 'Lappeenranta', '당일치기|As a day trip', '기차로 30분 남짓이라 라펜란타에서 다녀오기 좋습니다.|About half an hour by train from Lappeenranta.'),
  ],
  fiskars: [
    a('피스카스 마을', 'Fiskars Village', 'Fiskars', '처음 가는 여행에 추천|Best for a first visit', '작은 숙소가 몇 곳 있습니다.|A handful of small inns.'),
    a('헬싱키에서 당일치기', 'Day trip from Helsinki', 'Helsinki', '당일치기|As a day trip', '기차와 버스로 1시간 30분 남짓입니다.|About 1.5 hr by train and bus.'),
  ],
  hanko: [
    a('시내·동항', 'Centre & East Harbour', 'Hanko', '처음 가는 여행에 추천|Best for a first visit', '빌라 거리와 항구가 걸어서 닿습니다.|The villas and harbour on foot.'),
  ],
  pori: [
    a('시내 중심', 'City centre', 'Pori', '처음 가는 여행에 추천|Best for a first visit', '역과 강변이 가깝습니다. 재즈 주간엔 일찍 예약하세요.|Near the station and river; book early for festival week.'),
    a('위테리', 'Yyteri', 'Yyteri', '해변|Beach', '해변 리조트에 묵을 수 있습니다.|Stay at the beach resort.'),
  ],
  vaasa: [
    a('시내 중심', 'City centre', 'Vaasa', '처음 가는 여행에 추천|Best for a first visit', '역과 광장, 박물관이 가깝습니다.|Near the station, square and museum.'),
  ],
  koli: [
    a('콜리 언덕', 'Koli heights', 'Koli', '처음 가는 여행에 추천|Best for a first visit', '정상 옆 호텔과 마을 숙소가 있습니다.|A hotel by the summit and lodges in the village.'),
  ],
  mikkeli: [
    a('시내 중심', 'City centre', 'Mikkeli', '처음 가는 여행에 추천|Best for a first visit', '역과 박물관, 광장이 가깝습니다.|Near the station, museums and square.'),
  ],
  mantta: [
    a('맨태 시내', 'Mänttä centre', 'Mänttä', '처음 가는 여행에 추천|Best for a first visit', '미술관 숙소와 작은 호텔이 있습니다.|Small hotels and museum lodgings.'),
    a('탐페레에서 당일치기', 'Day trip from Tampere', 'Tampere', '당일치기|As a day trip', '버스로 1시간 30분 남짓입니다.|About 1.5 hr by bus.'),
  ],
  ruka: [
    a('루카 마을', 'Ruka village', 'Ruka', '처음 가는 여행에 추천|Best for a first visit', '리프트와 식당, 상점이 모여 있습니다.|Lifts, restaurants and shops together.'),
  ],
  saariselka: [
    a('사리셀캐 마을', 'Saariselkä village', 'Saariselkä', '처음 가는 여행에 추천|Best for a first visit', '호텔과 오두막, 식당이 모여 있습니다.|Hotels, cabins and restaurants together.'),
  ],
  akaslompolo: [
    a('애캐슬롬폴로 마을', 'Äkäslompolo village', 'Äkäslompolo', '처음 가는 여행에 추천|Best for a first visit', '호숫가 오두막과 호텔, 상점이 있습니다.|Lakeside cabins, hotels and shops.'),
  ],
  kilpisjarvi: [
    a('킬피스예르비 마을', 'Kilpisjärvi village', 'Kilpisjärvi', '처음 가는 여행에 추천|Best for a first visit', '호텔 몇 곳과 오두막이 있습니다.|A few hotels and cabins.'),
  ],
  helsinki: [
    a('클루우비 (중심가)', 'Kluuvi', 'Kluuvi, Helsinki', '처음 가는 여행에 추천|Best for a first visit', '중앙역, 에스플라나디 공원, 백화점이 가까운 한가운데입니다.|The very centre, by the railway station, Esplanadi and the department stores.'),
    a('캄피', 'Kamppi', 'Kamppi, Helsinki', '교통·식당|Transport and food', '버스·지하철 중심지로 식당과 바가 가장 많습니다.|The transport hub, with the most restaurants and bars.'),
    a('푸나부오리 (디자인 지구)', 'Punavuori (Design District)', 'Punavuori, Helsinki', '디자인 상점·부티크 호텔|Design shops and boutique stays', '디자인 상점과 갤러리가 모인 동네로 부티크 숙소가 비교적 합리적입니다.|Design shops and galleries, with fairly priced boutique hotels.'),
  ],
  reykjanesbaer: [
    a('케플라비크 시내', 'Keflavík centre', 'Keflavík', '처음 가는 여행에 추천|Best for a first visit', '공항이 가깝고 항구와 식당이 걸어서 닿습니다.|Close to the airport, with the harbour and restaurants on foot.'),
  ],
  borgarnes: [
    a('보르가르네스 시내', 'Borgarnes town', 'Borgarnes', '처음 가는 여행에 추천|Best for a first visit', '정착 센터와 버스 정류장이 가깝습니다.|Near the Settlement Centre and bus stop.'),
    a('레이캬비크에서 당일치기', 'Day trip from Reykjavík', 'Reykjavík', '당일치기|As a day trip', '차로 1시간 남짓이라 근교 명소와 함께 다녀오기 좋습니다.|An hour or so by car, easy to combine with the nearby sights.'),
  ],
  grundarfjordur: [
    a('그륀다르피외르뒤르 마을', 'Grundarfjörður village', 'Grundarfjörður', '처음 가는 여행에 추천|Best for a first visit', '키르큐펠이 걸어서 닿는 작은 마을입니다.|A small village with Kirkjufell on foot.'),
  ],
  patreksfjordur: [
    a('파트렉스피외르뒤르 마을', 'Patreksfjörður village', 'Patreksfjörður', '처음 가는 여행에 추천|Best for a first visit', '상점과 수영장이 있는 이 지역 중심 마을입니다.|The area’s main village, with shops and a pool.'),
  ],
  holmavik: [
    a('홀마비크 마을', 'Hólmavík village', 'Hólmavík', '처음 가는 여행에 추천|Best for a first visit', '박물관과 항구, 버스 정류장이 걸어서 닿습니다.|The museum, harbour and bus stop on foot.'),
  ],
  hvammstangi: [
    a('크밤스타웅기 마을', 'Hvammstangi village', 'Hvammstangi', '처음 가는 여행에 추천|Best for a first visit', '물범 센터와 항구가 걸어서 닿습니다.|The Seal Center and harbour on foot.'),
  ],
  saudarkrokur: [
    a('사우다르크로퀴르 시내', 'Sauðárkrókur town', 'Sauðárkrókur', '처음 가는 여행에 추천|Best for a first visit', '전시관과 식당, 상점이 모여 있습니다.|Exhibitions, restaurants and shops close together.'),
  ],
  siglufjordur: [
    a('항구 주변', 'Harbour area', 'Siglufjörður', '처음 가는 여행에 추천|Best for a first visit', '박물관과 식당이 걸어서 닿습니다.|The museum and restaurants on foot.'),
    a('아쿠레이리에서 당일치기', 'Day trip from Akureyri', 'Akureyri', '당일치기|As a day trip', '78번 버스로 다녀올 수 있습니다.|Easy on bus route 78.'),
  ],
  dalvik: [
    a('달비크 마을', 'Dalvík village', 'Dalvík', '처음 가는 여행에 추천|Best for a first visit', '항구와 버스 정류장이 걸어서 닿습니다.|The harbour and bus stop on foot.'),
    a('아쿠레이리에서 당일치기', 'Day trip from Akureyri', 'Akureyri', '당일치기|As a day trip', '버스로 40분 남짓입니다.|About 40 min by bus.'),
  ],
  egilsstadir: [
    a('에길스타디르 시내', 'Egilsstaðir town', 'Egilsstaðir', '처음 가는 여행에 추천|Best for a first visit', '공항과 버스, 상점이 가까운 동부의 거점입니다.|The eastern base, close to the airport, buses and shops.'),
  ],
  djupivogur: [
    a('디우피보귀르 마을', 'Djúpivogur village', 'Djúpivogur', '처음 가는 여행에 추천|Best for a first visit', '항구 주변에 숙소와 식당이 모여 있습니다.|Lodging and restaurants cluster round the harbour.'),
  ],
  borgarfjordur: [
    a('바카게르디 마을', 'Bakkagerði village', 'Bakkagerði', '처음 가는 여행에 추천|Best for a first visit', '숙소 몇 곳과 카페가 있는 작은 마을입니다.|A small village with a few lodgings and a café.'),
  ],
  hveragerdi: [
    a('크베라게르디 마을', 'Hveragerði town', 'Hveragerði', '처음 가는 여행에 추천|Best for a first visit', '온천 강 입구와 버스 정류장이 가깝습니다.|Close to the hot-river trailhead and bus stop.'),
    a('레이캬비크에서 당일치기', 'Day trip from Reykjavík', 'Reykjavík', '당일치기|As a day trip', '51번 버스로 40분 남짓입니다.|About 40 min on bus route 51.'),
  ],
  fludir: [
    a('플루디르 마을', 'Flúðir village', 'Flúðir', '처음 가는 여행에 추천|Best for a first visit', '시크릿 라군이 걸어서 닿습니다.|The Secret Lagoon on foot.'),
    a('셀포스에서 다녀오기', 'From Selfoss', 'Selfoss', '거점에서 다녀오기|From a base', '72번 버스나 차로 다녀옵니다.|By bus route 72 or car.'),
  ],
  hvolsvollur: [
    a('크볼스뵈들뤼르 마을', 'Hvolsvöllur village', 'Hvolsvöllur', '처음 가는 여행에 추천|Best for a first visit', '전시관과 주유소, 상점이 길가에 모여 있습니다.|The exhibitions, petrol station and shops line the main road.'),
  ],
  kirkjubaejarklaustur: [
    a('키르큐바이야르클라우스튀르 마을', 'Kirkjubæjarklaustur village', 'Kirkjubæjarklaustur', '처음 가는 여행에 추천|Best for a first visit', '비크와 스카프타펠 사이에서 묵기 좋은 마을입니다.|A good overnight stop between Vík and Skaftafell.'),
  ],
  reykjavik: [
    a('도심 (미드보르그)', 'Downtown (Miðborg)', 'Miðborg, Reykjavík', '처음 가는 여행에 추천|Best for a first visit', '관광지와 식당을 걸어서 다닙니다. 주말 밤에는 시끄럽습니다.|Sights and restaurants on foot; noisy on weekend nights.'),
    a('옛 항구', 'Old Harbour (Grandi)', 'Old Harbour, Reykjavík', '조용한 물가|Quieter, by the water', '고래 관찰·퍼핀 투어가 떠나는 곳입니다. 호텔은 적습니다.|Where whale and puffin tours leave; fewer hotels.'),
    a('홀렘뮈르', 'Hlemmur', 'Hlemmur, Reykjavík', '절약형·교통|Budget and transport', '푸드홀과 버스 터미널이 있는 도심 동쪽 끝입니다.|The east end of downtown, with a food hall and bus hub.'),
  ],
  lodz: [
    a('표트르코프스카 거리 주변', 'Around Piotrkowska Street', 'Piotrkowska, Łódź', '걸어서 다니기|Walkable', '식당과 카페가 모인 중심 거리로, 마누팍투라까지 트램으로 갑니다.|The main street of restaurants and cafés, with trams to Manufaktura.'),
  ],
  warsaw: [
    a('구시가·중심가', 'Old Town / Śródmieście', 'Old Town, Warsaw', '처음 가는 여행에 추천|Best for a first visit', '왕궁과 구시가 광장을 걸어서 다니고 교통이 좋습니다. 시끄럽고 비싼 편입니다.|The Royal Castle and Market Square on foot, with good transport; busy and pricier.'),
    a('포비실레', 'Powiśle', 'Powiśle, Warsaw', '강변의 활기|Lively riverside', '구시가 바로 옆 강변 동네로 바와 카페가 많고 코페르니쿠스 과학관이 있습니다.|Next to the Old Town on the river, with bars, cafés and the Copernicus Science Centre.'),
    a('프라가', 'Praga', 'Praga, Warsaw', '예술·현지 분위기|Arty and local', '비스와강 건너편 동네로 관광객이 적습니다.|Across the Vistula, with fewer tourists.'),
  ],
  tallinn: [
    a('구시가', 'Old Town', 'Old Town, Tallinn', '처음 가는 여행에 추천|Best for a first visit', '한자 상인 건물에 묵는 분위기가 좋습니다. 주말 밤에는 바 때문에 시끄럽습니다.|Sleep in a Hanseatic merchant house; weekend nights can be loud from the bars.'),
    a('로테르만 지구', 'Rotermann Quarter', 'Rotermann Quarter, Tallinn', '현대적이고 편리|Modern and convenient', '항구와 구시가 사이의 새 건물 지구로 현대식 호텔이 많습니다.|New buildings between the harbour and the Old Town, with modern hotels.'),
    a('칼라마야', 'Kalamaja', 'Kalamaja, Tallinn', '현지 분위기|Local feel', '목조 주택이 있는 조용한 동네로 숙소는 주로 아파트입니다. 구시가까지 걸어서 갑니다.|A quiet area of wooden houses, mostly apartments to rent; walkable to the Old Town.'),
  ],
  riga: [
    a('구시가', 'Old Town (Vecrīga)', 'Old Town, Riga', '중세 구시가 한가운데|In the medieval core', '관광지를 걸어서 다닙니다. 금·토요일 밤에는 새벽까지 시끄러우니 방음이 좋은 곳을 고르세요.|Sights on foot; Friday and Saturday nights are loud until 2–3 am, so pick a well-soundproofed room.'),
    a('중심가·아르누보 지구', 'Centrs / Art Nouveau district', 'Alberta iela, Riga', '조용하고 건축이 볼거리|Quieter, with Art Nouveau streets', '알베르타 거리 아르누보 건물이 있고 구시가보다 조용하고 저렴합니다.|Around the Art Nouveau streets of Alberta and Elizabetes, calmer and cheaper than the Old Town.'),
  ],
  vilnius: [
    a('구시가', 'Old Town (Senamiestis)', 'Old Town, Vilnius', '처음 가는 여행에 추천|Best for a first visit', '대성당과 게디미나스 탑을 걸어서 갑니다. 언덕과 거친 돌길이 많고 여름밤에는 시끄럽습니다.|The cathedral and Gediminas Tower on foot; hilly, rough cobbles and noisy on summer nights.'),
    a('우주피스', 'Užupis', 'Užupis, Vilnius', '예술가 동네|Artists’ quarter', '강 건너 작은 예술가 공화국으로 숙소는 주로 아파트와 작은 게스트하우스입니다.|The self-declared artists’ republic across the river; mostly apartments and small guesthouses.'),
  ],
  tbilisi: [
    a('구시가', 'Old Tbilisi', 'Old Tbilisi', '처음 가는 여행에 추천|Best for a first visit', '관광지가 모여 있습니다. 여름에는 유황 온천 바로 위 숙소는 냄새가 심할 수 있습니다.|The sights are here; rooms right above the sulphur baths can smell in summer.'),
    a('루스타벨리 거리 주변', 'Rustaveli', 'Rustaveli Avenue, Tbilisi', '짧은 여행에 편리|Handy for a short stay', '중심 대로 주변으로 상점과 주요 건물이 모여 있습니다.|Along the main avenue, with shops and landmark buildings.'),
    a('베라', 'Vera', 'Vera, Tbilisi', '조용하고 푸른 동네|Calm and green', '공원과 카페, 와인 바가 있습니다. 언덕이 많고 숙박비가 조금 비쌉니다.|Parks, cafés and wine bars; hilly and a little pricier.'),
  ],
  lyon: [
    a('프레스킬', 'Presqu’île', 'Presqu’île, Lyon', '처음 가는 여행에 추천|Best for a first visit', '두 강 사이 중심가로 교통 중심지이고 어디든 가기 쉽습니다.|The centre between the two rivers, the transport hub, with everything close.'),
    a('비외 리옹', 'Vieux Lyon', 'Vieux Lyon', '옛 시가지 분위기|Old-town atmosphere', '돌길과 전통 식당(부숑)이 있는 구시가로 푸르비에르 언덕 바로 아래입니다.|Cobbled lanes and bouchons below Fourvière hill.'),
    a('크루아루스', 'Croix-Rousse', 'Croix-Rousse, Lyon', '조용하고 전망 좋음|Quiet, with views', '언덕 위 현지 동네로 시내 전망이 좋습니다. 오르막이 힘듭니다.|A local hilltop area with views over the city; the climb is tiring.'),
  ],
  ljubljana: [
    a('구시가·중심가', 'Old Town / centre', 'Old Town, Ljubljana', '처음 가는 여행에 추천|Best for a first visit', '류블랴니차강 변으로 성과 삼중교, 식당을 걸어서 다닙니다.|On the Ljubljanica, with the castle, Triple Bridge and restaurants on foot.'),
    a('트르노보', 'Trnovo', 'Trnovo, Ljubljana', '조용하고 저렴|Quieter and cheaper', '중심 바로 남쪽 주거지로 숙소가 조금 저렴합니다.|A residential area just south of the centre with slightly cheaper rooms.'),
  ],
  split: [
    a('디오클레티아누스 궁전 (구시가)', 'Diocletian’s Palace (Old Town)', 'Diocletian’s Palace, Split', '처음 가는 여행에 추천|Best for a first visit', '궁전 안팎이 관광 중심입니다. 사람이 많습니다.|In and around the palace, the heart of town; busy with visitors.'),
    a('바로시', 'Varoš', 'Varoš, Split', '가깝지만 조용함|Close but quieter', '구시가 서쪽 언덕 동네로 대부분 보행자 거리입니다.|The hillside quarter west of the Old Town, mostly car-free.'),
    a('바치비체', 'Bačvice', 'Bačvice, Split', '해변·밤 문화|Beach and nightlife', '도시 해변이 있고 궁전에서 동쪽으로 걸어서 10분쯤입니다.|The town beach, about ten minutes’ walk east of the palace.'),
  ],
  valletta: [
    a('발레타 안', 'Valletta', 'Valletta', '역사·차 없는 여행|History, no car needed', '성벽 도시 안이라 관광지를 걸어서 봅니다. 옛 건물이라 수영장 있는 호텔은 드뭅니다.|Inside the walled city with the sights on foot; old buildings mean few hotels with pools.'),
    a('슬리마', 'Sliema', 'Sliema, Malta', '가성비·편리함|Value and convenience', '현대식 호텔이 많고 발레타까지 페리로 10분쯤입니다.|Modern hotels, about ten minutes by ferry to Valletta.'),
    a('세인트 줄리언스', 'St Julian’s', 'St Julian’s, Malta', '밤 문화·리조트 호텔|Nightlife and resort hotels', '파체빌 유흥가와 대형 호텔이 있고 발레타까지 버스가 자주 다닙니다.|Paceville’s nightlife and big hotels, with frequent buses to Valletta.'),
  ],
  geneva: [
    a('파키', 'Pâquis', 'Pâquis, Geneva', '편리함과 가성비|Central and good value', '중앙역과 호수가 가깝고 호숫가 수영장(뱅 데 파키)이 있습니다. 호수에서 멀어진 골목은 밤에 조심하세요.|Near the station and the lake, with the Bains des Pâquis; take care in the back streets away from the lake at night.'),
    a('구시가', 'Old Town', 'Old Town, Geneva', '처음 가는 여행·분위기|First visit and atmosphere', '생피에르 대성당 주변 옛 동네로 호텔이 적어 일찍 예약해야 합니다.|The old quarter around St Pierre Cathedral; few hotels, so book early.'),
    a('오비브', 'Eaux-Vives', 'Eaux-Vives, Geneva', '조용함·가족 여행|Quieter, for families', '구시가와 호숫가 옆으로 큰 공원(파르크 드 라 그랑주)이 있습니다.|Beside the Old Town and the lake, with Parc La Grange.'),
    a('플랭팔레', 'Plainpalais', 'Plainpalais, Geneva', '밤 문화·절약형|Nightlife and budget', '대학가라 활기차고 숙소가 비교적 저렴합니다.|The lively university area, with cheaper rooms.'),
  ],
  marseille: [
    a('구항구 (비외 포르)', 'Vieux-Port', 'Vieux-Port, Marseille', '처음 가는 여행에 추천|Best for a first visit', '중심가라 교통이 좋고 경찰이 자주 다닙니다. 소매치기를 조심하세요.|The centre, with good transport and police about; watch for pickpockets.'),
    a('르 파니에', 'Le Panier', 'Le Panier, Marseille', '옛 동네·먹거리|Old quarter and food', '구항구 위 가장 오래된 동네로 골목 식당이 많습니다.|The oldest quarter above the port, full of small places to eat.'),
    a('쿠르 쥘리앵', 'Cours Julien', 'Cours Julien, Marseille', '밤 문화|Nightlife', '바와 식당이 모인 6구 동네로 밤늦게 시끄럽습니다.|Bars and restaurants in the 6th; noisy late at night.'),
  ],
  aachen: [
    a('구시가 (대성당 주변)', 'Old town (around the cathedral)', 'Aachen Altstadt', '처음 가는 여행에 추천|Best for a first visit', '대성당과 시청, 온천 분수가 걸어서 닿고 중앙역까지 걸어서 약 15분입니다.|The cathedral, town hall and spring fountain on foot, about 15 min’s walk from the station.'),
  ],
  cochem: [
    a('마을에서 묵기', 'In the town', 'Cochem', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('쾰른에서 다녀오기', 'Base in Cologne', 'Cologne', '거점에서 다녀오기|Day trip from a base', '쾰른에서 기차로 약 2시간(코블렌츠 환승)입니다.|About 2 hours by train from Cologne, changing at Koblenz.'),
  ],
  cologne: [
    a('구시가 (알트슈타트)', 'Altstadt', 'Altstadt-Nord, Cologne', '처음 가는 여행에 추천|Best for a first visit', '대성당과 중앙역 옆이라 어디든 걸어서 갑니다.|By the cathedral and main station, with everything on foot.'),
    a('벨기에 지구', 'Belgisches Viertel', 'Belgisches Viertel, Cologne', '밤 문화·쇼핑|Nightlife and shopping', '카페와 상점, 바가 많은 멋진 동네입니다.|Cafés, boutiques and bars.'),
    a('도이츠', 'Deutz', 'Deutz, Cologne', '조용함·박람회|Quieter, near the trade fair', '라인강 건너편으로 박람회장 호텔이 많고 유흥가에서 떨어져 있습니다.|Across the Rhine by the trade-fair grounds, away from the nightlife.'),
  ],
  bucharest: [
    a('칼레아 빅토리에이', 'Calea Victoriei / Universitate', 'Calea Victoriei, Bucharest', '처음 가는 여행에 추천|Best for a first visit', '좋은 호텔이 가장 많이 모인 중심 대로입니다.|The central avenue with the most good hotels.'),
    a('구시가 (립스카니)', 'Old Town (Lipscani)', 'Lipscani, Bucharest', '분위기·밤 문화|Atmosphere and nightlife', '관광지가 가깝지만 새벽 3~4시까지 음악이 나와 시끄럽습니다.|Close to the sights but loud with music until 3–4 am.'),
    a('피아차 로마나', 'Piața Romană', 'Piata Romana, Bucharest', '식당·젊은 분위기|Food and a young crowd', '카페와 식당이 많고 구시가까지 걸어서 10~15분입니다.|Cafés and restaurants, 10–15 minutes’ walk to the Old Town.'),
    a('피아차 우니리', 'Piața Unirii', 'Piata Unirii, Bucharest', '교통·절약형|Transport and budget', '지하철 환승역이 있어 어디든 가기 쉽습니다.|The metro interchange makes everywhere easy to reach.'),
  ],
  sofia: [
    a('중심가 (오보리슈테·세르디카)', 'City centre (Oborishte / Serdika)', 'Oborishte, Sofia', '처음 가는 여행에 추천|Best for a first visit', '알렉산더 넵스키 대성당 등 관광지를 거의 다 걸어서 갑니다. 교통량이 많습니다.|Nearly every sight, including Alexander Nevsky Cathedral, on foot; heavy traffic.'),
    a('비토샤 거리 주변', 'Vitosha Boulevard', 'Vitosha Boulevard, Sofia', '쇼핑·편의시설|Shopping and amenities', '중심 보행자 거리라 편하지만 붐비고 시끄러울 때가 있습니다.|The main pedestrian street, handy but sometimes crowded and noisy.'),
    a('로제네츠', 'Lozenets', 'Lozenets, Sofia', '조용한 고급 주거지|Leafy and upscale', '중심에서 조금 떨어진 푸른 동네입니다.|A green, calmer area a little out of the centre.'),
  ],
  belgrade: [
    a('구시가 (스타리 그라드)', 'Stari Grad', 'Stari Grad, Belgrade', '처음 가는 여행에 추천|Best for a first visit', '칼레메그단 요새와 크네즈 미하일로바 거리를 걸어서 갑니다. 비싸고 붐빕니다.|Kalemegdan fortress and Knez Mihailova on foot; pricier and busier.'),
    a('도르촐', 'Dorćol', 'Dorćol, Belgrade', '중심가지만 덜 관광지|Central, less touristy', '강 쪽으로 내려가는 조용한 주거지로 숙소가 비교적 저렴합니다.|Quieter residential blocks sloping to the river, and cheaper.'),
    a('사바말라', 'Savamala', 'Savamala, Belgrade', '밤 문화|Nightlife', '강변 클럽이 새벽까지 열어 시끄럽습니다.|Riverboat clubs open until dawn; noisy.'),
    a('제문', 'Zemun', 'Zemun, Belgrade', '조용한 옛 마을|Quiet old town', '오스트리아-헝가리 시절 동네로 한적합니다. 중심까지 버스·택시로 15~30분입니다.|Austro-Hungarian streets, calm; 15–30 minutes by bus or taxi to the centre.'),
  ],
  rudesheim: [
    a('마을에서 묵기', 'In the town', 'Rüdesheim am Rhein', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('프랑크푸르트에서 다녀오기', 'Base in Frankfurt', 'Frankfurt', '거점에서 다녀오기|Day trip from a base', '프랑크푸르트에서 기차로 약 1시간 10분입니다.|About 1 hr 10 by train from Frankfurt.'),
  ],
  trier: [
    a('구시가', 'Old town', 'Trier Altstadt', '처음 가는 여행에 추천|Best for a first visit', '포르타 니그라와 대성당, 로마 유적이 걸어서 닿습니다.|The Porta Nigra, cathedral and Roman sites on foot.'),
  ],
  frankfurt: [
    a('구시가 (알트슈타트)', 'Altstadt', 'Altstadt, Frankfurt', '짧은 여행·처음 가는 여행|Short and first visits', '관광지를 걸어서 다닙니다. 호텔이 적고 비싼 편입니다.|Sights on foot; few hotels, often expensive.'),
    a('중앙역 지구', 'Bahnhofsviertel', 'Bahnhofsviertel, Frankfurt', '교통·가성비|Transport and value', '공항까지 기차로 15분이고 저가·중가 호텔이 많습니다. 분위기가 거친 편입니다.|Fifteen minutes by train to the airport, with plenty of budget and mid-range hotels; a bit edgy.'),
    a('작센하우젠', 'Sachsenhausen', 'Sachsenhausen, Frankfurt', '사과주 주점·박물관 강변|Cider taverns and museums', '강 남쪽으로 사과주 주점과 박물관 강변이 있습니다.|South of the river, with apple-wine taverns and the museum embankment.'),
    a('베스트엔트', 'Westend', 'Westend, Frankfurt', '조용하고 고급|Quiet and upscale', '빌라가 늘어선 주거지로 박람회장이 가깝습니다.|A villa district close to the trade-fair grounds.'),
  ],
  bratislava: [
    a('구시가', 'Old Town (Staré Mesto)', 'Staré Mesto, Bratislava', '처음 가는 여행에 추천|Best for a first visit', '짧은 관광이라면 구시가가 가장 좋습니다. 아파트형 숙소도 많습니다.|Best for a short sightseeing trip; plenty of apartments too.'),
    a('팔리사디', 'Palisády', 'Palisády, Bratislava', '조용한 중심가|Quieter, near the centre', '구시가 분위기에 관광 상점이 적고 정원과 공원이 있습니다.|Old Town feel without the tourist shops, with gardens and parks.'),
  ],
  yerevan: [
    a('켄트론 (중심가)', 'Kentron', 'Kentron, Yerevan', '처음 가는 여행에 추천|Best for a first visit', '공화국 광장, 북쪽 거리, 캐스케이드를 걸어서 갑니다. 비싸고 주말에는 시끄럽습니다.|Republic Square, Northern Avenue and the Cascade on foot; pricier and noisy at weekends.'),
    a('아랍키르', 'Arabkir', 'Arabkir, Yerevan', '조용한 주거지|Quiet and green', '중심 북쪽으로 공원이 많고 한적합니다.|North of the centre, with parks and quiet streets.'),
  ],
  baku: [
    a('구시가 (이체리셰헤르)', 'Old City (İçərişəhər)', 'Icherisheher, Baku', '역사·걷기 좋음|History on foot', '성벽 안 옛 도시로 메이든 타워 등 유적을 걸어서 봅니다.|The walled old city, with the Maiden Tower and other sights on foot.'),
    a('분수 광장·니자미 거리', 'Fountain Square / Nizami Street', 'Fountain Square, Baku', '쇼핑·교통|Shopping and the metro', '보행자 거리라 식당과 상점이 많고 지하철이 가깝습니다.|Pedestrian streets with shops, restaurants and the metro close by.'),
  ],
  kotor: [
    a('구시가', 'Old Town', 'Kotor Old Town', '처음 가는 여행·차 없이|First visit, no car', '성벽 안 중세 도시입니다. 비싸고 여름 주말 밤에는 음악 소리가 큽니다.|The walled medieval town; pricier, and loud on summer weekend nights.'),
    a('도브로타', 'Dobrota', 'Dobrota, Kotor', '가깝지만 조용함|Close but calmer', '구시가 북쪽 해안 마을로 작은 해변이 있고 해안길로 20~30분입니다.|North along the bay, with small beaches; 20–30 minutes on the coastal path.'),
    a('무오', 'Muo', 'Muo, Kotor', '조용함·절약형|Quiet and cheaper', '만 건너편 마을로 밤에 조용하고 구시가까지 걸어서 갑니다.|Across the inlet, calm at night and walkable to the Old Town.'),
  ],
  bologna: [
    a('역사 지구 (마조레 광장)', 'Centro Storico (Piazza Maggiore)', 'Piazza Maggiore, Bologna', '처음 가는 여행에 추천|Best for a first visit', '주요 명소가 광장에서 걸어서 10분 안이고 기차역까지 15분쯤입니다. 조금 비쌉니다.|The main sights within ten minutes of the piazza, about 15 minutes from the station; a little pricier.'),
    a('유대인 게토', 'Jewish Ghetto', 'Ghetto Ebraico, Bologna', '분위기·식당|Atmosphere and food', '좁은 골목에 식당과 아페리티보 바가 많습니다.|Narrow lanes with restaurants and aperitivo bars.'),
    a('대학가', 'University district', 'University district, Bologna', '젊고 가성비|Young and good value', '성벽 안 역사 지구 옆으로 밤에 활기차 가족 여행에는 맞지 않습니다.|Next to the old centre inside the walls; lively at night, less suited to families.'),
    a('중앙역 주변', 'Near Bologna Centrale', 'Bologna Centrale', '기차 당일치기|For train day trips', '역과 역사 지구 사이에 묵으면 근교 여행과 시내 관광이 모두 편합니다.|Between the station and the old centre is handy for both day trips and sightseeing.'),
  ],
  verona: [
    a('구시가 (치타 안티카)', 'Città Antica', 'Città Antica, Verona', '처음 가는 여행에 추천|Best for a first visit', '대부분 보행자 거리이고 역에서 걸어서 갑니다. 저렴한 숙소는 드뭅니다.|Largely pedestrianised and walkable from the station; budget rooms are rare.'),
    a('브라 광장 주변', 'Piazza Bra', 'Piazza Bra, Verona', '아레나 바로 옆|Next to the Arena', '원형 경기장 주변으로 명소가 모두 가깝습니다. 비싸고 일찍 찹니다.|Around the Roman amphitheatre, close to everything; pricier and books up early.'),
    a('베로네타', 'Veronetta', 'Veronetta, Verona', '현지 분위기·절약형|Local and cheaper', '아디제강 건너 대학가로 숙소가 저렴하고 밤이 활기찹니다.|The university quarter across the Adige, cheaper and lively at night.'),
  ],
  aosta: [
    a('구시가', 'Old town', 'Aosta centro storico', '처음 가는 여행에 추천|Best for a first visit', '로마 유적과 성당, 버스터미널·역이 걸어서 닿습니다.|The Roman sites, churches, bus station and railway station on foot.'),
  ],
  turin: [
    a('역사 지구 (첸트로)', 'Centro Storico', 'Piazza Castello, Turin', '처음 가는 여행에 추천|Best for a first visit', '카스텔로 광장, 왕궁, 산 카를로 광장을 걸어서 다닙니다. 비싼 편입니다.|Piazza Castello, the Royal Palace and Piazza San Carlo on foot; pricier.'),
    a('콰드릴라테로 로마노', 'Quadrilatero Romano', 'Quadrilatero Romano, Turin', '분위기와 가성비|Atmosphere and value', '돌길에 와인 바와 식당이 많고 중심가보다 숙소가 저렴합니다.|Cobbled streets of wine bars and restaurants, cheaper than the centre.'),
    a('산 살바리오', 'San Salvario', 'San Salvario, Turin', '먹거리·밤 문화|Food and nightlife', '중심 남쪽의 젊은 동네입니다. 포르타 누오바역 바로 옆 골목은 밤에 조심하세요.|A young area south of the centre; take care at night in the streets right by Porta Nuova station.'),
  ],
  trapani: [
    a('구시가', 'Old town', 'Trapani centro storico', '처음 가는 여행에 추천|Best for a first visit', '항구와 구시가 식당이 걸어서 닿고 섬행 배를 타기 편합니다.|The harbour and old-town restaurants on foot, handy for the island boats.'),
  ],
  palermo: [
    a('폴리테아마·리베르타', 'Politeama / Libertà', 'Politeama, Palermo', '가장 안전·가족 여행|Safest, for families', '현대식 중심가로 교통이 좋고 역사 지구까지 걸어서 갑니다.|The modern centre with good connections, walkable to the old town.'),
    a('칼사', 'Kalsa', 'Kalsa, Palermo', '가장 예쁜 옛 동네|The prettiest old quarter', '역사 지구 안 동네로 바와 식당이 많고 부티크 숙소가 있습니다.|Within the old town, full of bars and restaurants, with boutique stays.'),
    a('역사 지구 중심 (콰트로 칸티)', 'Centro Storico (Quattro Canti)', 'Quattro Canti, Palermo', '관광에 편리|Handy for sightseeing', '어디든 걸어서 가지만 밤에 시끄럽고 어두운 골목이 있습니다.|Everything on foot, but noisy at night with some dim side streets.'),
  ],
  bordeaux: [
    a('생피에르 (역사 지구)', 'Saint-Pierre', 'Saint-Pierre, Bordeaux', '처음 가는 여행에 추천|Best for a first visit', '부르스 광장과 옛 골목이 있는 중심입니다. 주말 밤에는 시끄러운 거리가 있습니다.|The heart, by Place de la Bourse; some streets are loud on weekend nights.'),
    a('황금 삼각지', 'Triangle d’Or', 'Triangle d’Or, Bordeaux', '고급스럽고 조용함|Polished and calmer', '가장 세련된 동네로 숙박비가 한 단계 비쌉니다. 생피에르까지 걸어서 갑니다.|The smartest quarter, a step up in price, walkable to Saint-Pierre.'),
    a('샤르트롱', 'Chartrons', 'Chartrons, Bordeaux', '마을 분위기·강변|Village feel by the river', '옛 와인 상인 동네로 저녁이 조용하고 먹거리가 좋습니다.|The old wine-merchant district, quieter in the evening with good food.'),
  ],
  colmar: [
    a('구시가에서 묵기', 'In the old town', 'Colmar', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('스트라스부르에서 다녀오기', 'Base in Strasbourg', 'Strasbourg', '거점에서 다녀오기|Day trip from a base', '스트라스부르에서 기차로 약 30분입니다.|About 30 min by train from Strasbourg.'),
  ],
  strasbourg: [
    a('그랑딜', 'Grande Île', 'Grande Île, Strasbourg', '관광에 가장 좋음|Best for sightseeing', '대성당이 있는 섬 구시가입니다. 보행자 구역이 많아 택시로 숙소 앞까지 가기 어렵습니다.|The island old town around the cathedral; pedestrian zones make taxi drop-offs awkward.'),
    a('쁘띠 프랑스', 'Petite France', 'Petite France, Strasbourg', '운하 풍경|Canal-side', '운하와 목조 건물이 가장 아름다운 곳입니다.|The most photogenic canals and half-timbered houses.'),
    a('역 주변 (가르·트리뷔날)', 'Gare–Tribunal', 'Gare Tribunal, Strasbourg', '기차·가성비|Trains and value', '역 근처라 알자스 근교를 기차로 다니기 편하고 숙소가 많습니다. 구시가까지 걸어서 갑니다.|Near the station for Alsace day trips, with plenty of hotels and a walk to the old town.'),
  ],
  'san-sebastian': [
    a('구시가 (파르테 비에하)', 'Parte Vieja (Old Town)', 'Parte Vieja, San Sebastián', '핀초스·밤 문화|Pintxos and nightlife', '핀초스 바 한가운데입니다. 시끄럽고 오래된 건물은 에어컨이 없기도 합니다.|In the middle of the pintxo bars; noisy, and older buildings may lack air conditioning.'),
    a('센트로', 'Centro', 'Centro, San Sebastián', '처음 가는 여행에 추천|Best for a first visit', '구시가, 그로스, 라 콘차 해변 사이로 숙소 선택지가 가장 넓습니다.|Between the Old Town, Gros and La Concha, with the widest choice of hotels.'),
    a('그로스', 'Gros', 'Gros, San Sebastián', '서핑·젊은 분위기|Surf and a younger crowd', '수리올라 해변이 있고 비교적 저렴한 숙소가 있습니다.|By Zurriola beach, with some cheaper rooms.'),
  ],
  malaga: [
    a('역사 지구', 'Centro Histórico', 'Centro Histórico, Málaga', '처음 가는 여행에 추천|Best for a first visit', '대성당, 알카사바, 피카소 미술관이 문 앞입니다. 관광객이 많습니다.|The cathedral, Alcazaba and Picasso Museum on the doorstep; touristy.'),
    a('소호', 'Soho', 'Soho, Málaga', '예술 지구·저렴|Arty and cheaper', '현대미술관(CAC)이 있는 동네로 중심가와 가깝고 숙소가 저렴합니다.|Around the CAC contemporary art centre, central and cheaper.'),
    a('라 말라게타', 'La Malagueta', 'La Malagueta, Málaga', '해변|Beach', '해변 옆이고 중심가까지 걸어서 10~15분입니다.|By the beach, 10–15 minutes’ walk from the centre.'),
  ],
  bilbao: [
    a('아반도', 'Abando', 'Abando, Bilbao', '처음 가는 여행에 추천|Best for a first visit', '가장 중심가로 기차·지하철역이 가깝고 구겐하임 쪽으로 걷기 좋습니다.|The most central base, near the rail and metro stations and an easy walk towards the Guggenheim.'),
    a('구시가 (카스코 비에호)', 'Casco Viejo', 'Casco Viejo, Bilbao', '핀초스·옛 거리|Pintxos and old streets', '일곱 거리의 옛 동네로 핀초스 바가 많습니다. 구겐하임까지 걸어서 20분쯤입니다.|The Seven Streets old quarter full of pintxo bars; about 20 minutes’ walk to the Guggenheim.'),
    a('인다우츄', 'Indautxu', 'Indautxu, Bilbao', '현지 분위기·밤 문화|Local feel and nightlife', '상점과 식당이 많고 카스코 비에호보다 느긋합니다.|Shops and restaurants, more relaxed than the Casco Viejo.'),
  ],
  gdansk: [
    a('중앙 시가 (그우브네 미아스토)', 'Main Town (Główne Miasto)', 'Główne Miasto, Gdańsk', '처음 가는 여행에 추천|Best for a first visit', '알록달록한 옛 건물 사이로 명소가 문 앞입니다.|The colourful historic core, with the sights on the doorstep.'),
    a('곡물섬', 'Granary Island', 'Wyspa Spichrzów, Gdańsk', '물가의 조용한 중심|Quieter, by the water', '중심가 바로 옆 섬으로 강 전망 아파트가 많고 가족 여행에 좋습니다.|Next to the centre, with river-view apartments; good for families.'),
    a('브제슈치', 'Wrzeszcz', 'Wrzeszcz, Gdańsk', '가성비·교통|Value and transport', '트램과 근교 열차(SKM)가 편한 현지 동네입니다. 구시가 분위기는 없습니다.|A local area well served by trams and SKM trains; less atmospheric than the centre.'),
  ],
  malbork: [
    a('마을에서 묵기', 'In the town', 'Malbork', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('그단스크에서 다녀오기', 'Base in Gdańsk', 'Gdańsk Główne Miasto', '거점에서 다녀오기|Day trip from a base', '기차로 약 30분입니다.|About 30 min by train.'),
  ],
  wroclaw: [
    a('구시가', 'Old Town (Stare Miasto)', 'Stare Miasto, Wrocław', '처음 가는 여행에 추천|Best for a first visit', '시장 광장(리넥) 주변입니다. 광장에서 몇 골목 떨어지면 조용합니다.|Around the Market Square; a few streets back is quieter.'),
    a('오스트루프 툼스키', 'Ostrów Tumski', 'Ostrów Tumski, Wrocław', '조용하고 낭만적|Calm and romantic', '성당 섬으로 중심가까지 걸어서 가지만 호텔이 적습니다.|Cathedral Island, walkable to the centre but with few hotels.'),
    a('나도드제', 'Nadodrze', 'Nadodrze, Wrocław', '예술·저렴|Arty and cheaper', '벽화와 카페, 독립 상점이 많은 젊은 동네입니다.|A young area of murals, cafés and independent shops.'),
  ],
  innsbruck: [
    a('구시가 (알트슈타트)', 'Altstadt', 'Altstadt, Innsbruck', '처음 가는 여행에 추천|Best for a first visit', '어디든 걸어서 갑니다. 붐비고 비싸며 주차비가 따로 듭니다.|Everything on foot; busy, pricier, and parking is extra.'),
    a('중앙역 주변', 'Near the Hauptbahnhof', 'Innsbruck Hauptbahnhof', '기차 여행|For rail travel', '짐 들고 걷는 거리가 짧고 티롤 지역 열차가 바로 연결됩니다. 구시가도 걸어서 갑니다.|Short walks with luggage and direct trains across Tyrol; the old town is still on foot.'),
    a('훙거부르크', 'Hungerburg', 'Hungerburg, Innsbruck', '산 전망·하이킹|Mountain views and hiking', '노르트케테 산 아래로 시내에서 푸니쿨라로 10분쯤입니다.|Below the Nordkette, about ten minutes by funicular from the centre.'),
  ],
  lucerne: [
    a('구시가 (알트슈타트)', 'Old Town (Altstadt)', 'Altstadt, Lucerne', '처음 가는 여행에 추천|Best for a first visit', '카펠교 건너 옛 동네로 어디든 걸어서 갑니다. 방이 좁고 비싸며 거리 소음이 들리기도 합니다.|Across the Chapel Bridge, compact and walkable; rooms are small for the price and can be noisy.'),
    a('역 주변 (신시가)', 'Station area (Neustadt)', 'Luzern Bahnhof', '기차 당일치기|For train day trips', '역 바로 옆이라 근교 여행이 편하고 구시가까지 걸어서 5~15분입니다.|Right by the station for day trips, 5–15 minutes’ walk to the Old Town.'),
    a('호숫가', 'Lakefront', 'Lake Lucerne promenade, Lucerne', '전망·고급 호텔|Views and grand hotels', '유람선 선착장과 산책로가 가깝고 역에서 평지로 10~20분입니다.|Near the boat piers and lakeside walks, 10–20 minutes on the flat from the station.'),
  ],
  bergen: [
    a('시내 중심 (센트룸)', 'Sentrum', 'Sentrum, Bergen', '처음 가는 여행에 추천|Best for a first visit', '관광지와 식당을 걸어서 다니고 기차역이 가까워 당일치기에 편합니다.|Sights and restaurants on foot, with the station handy for day trips.'),
    a('브뤼겐', 'Bryggen', 'Bryggen, Bergen', '역사 지구·피오르 유람선|Historic wharf and fjord cruises', '세계유산 부두 지구로 바가 많고 피오르 유람선이 대부분 여기서 떠납니다.|The UNESCO wharf, lively with bars, where most fjord cruises leave.'),
    a('노르드네스', 'Nordnes', 'Nordnes, Bergen', '조용함·가족 여행|Quiet, for families', '항구 건너편 돌길 동네로 수족관과 공원이 가깝습니다.|Cobbled lanes across the harbour, near the aquarium and park.'),
  ],
  santorini: [
    a('이메로비글리', 'Imerovigli', 'Imerovigli, Santorini', '처음 가는 여행에 추천|Best for a first visit', '칼데라 전망 마을로 피라·이아보다 조용합니다. 칼데라 호텔은 해변 대신 수영장이 있습니다.|A caldera-view village, quieter than Fira and Oia; caldera hotels have pools rather than beaches.'),
    a('피라', 'Fira', 'Fira, Santorini', '교통·밤 문화|Buses and nightlife', '모든 공영 버스가 출발하는 섬의 중심입니다.|The island’s hub, where every public bus starts.'),
    a('이아', 'Oia', 'Oia, Santorini', '일몰과 낭만|Sunsets and romance', '가장 유명하지만 가장 붐비고 주차가 어렵습니다.|The most famous and the most crowded; parking is hard.'),
    a('카마리', 'Kamari', 'Kamari, Santorini', '해변·절약형|Beach and budget', '검은 모래 해변 마을로 버스가 잘 다닙니다.|A black-sand beach village with good bus links.'),
  ],
  thessaloniki: [
    a('중심가 (아리스토텔루스 광장)', 'City centre (Aristotelous Square)', 'Aristotelous Square, Thessaloniki', '처음 가는 여행에 추천|Best for a first visit', '광장과 해안 산책로 주변으로 명소를 걸어서 다닙니다.|Around the square and the waterfront, with the sights on foot.'),
    a('라다디카', 'Ladadika', 'Ladadika, Thessaloniki', '밤 문화·식당|Nightlife and food', '옛 창고 지구로 바와 식당이 많습니다. 밤에 시끄러운 거리가 있습니다.|The old warehouse quarter full of bars and restaurants; some streets are loud at night.'),
    a('아노 폴리 (윗동네)', 'Ano Poli (Upper Town)', 'Ano Poli, Thessaloniki', '조용한 옛 동네·전망|Quiet old town with views', '언덕 위라 전망이 좋지만 걸어서 오르거나 택시를 타야 합니다.|Hilltop views, but you walk up or take a taxi.'),
  ],
  zagreb: [
    a('아랫동네 (도니 그라드)', 'Lower Town (Donji Grad)', 'Donji Grad, Zagreb', '처음 가는 여행에 추천|Best for a first visit', '반 옐라치치 광장이 있는 중심가로 호텔이 가장 많습니다.|The centre around Ban Jelačić Square, with most of the hotels.'),
    a('윗동네 (고르니 그라드)', 'Upper Town (Gornji Grad)', 'Gornji Grad, Zagreb', '옛 시가지·낭만|Historic and romantic', '가장 오래된 동네로 트칼치체바 거리에 바가 많습니다. 숙소가 적고 비쌉니다.|The oldest part, with bars along Tkalčićeva; fewer, pricier rooms.'),
    a('카프톨', 'Kaptol', 'Kaptol, Zagreb', '가깝고 저렴|Close and cheaper', '윗동네 옆으로 명소까지 몇 분이고 숙박비가 낮은 편입니다.|Next to the Upper Town, minutes from the sights and cheaper.'),
  ],
  manchester: [
    a('노던 쿼터', 'Northern Quarter', 'Northern Quarter, Manchester', '처음 가는 여행·밤 문화|First visit and nightlife', '예술적인 분위기의 중심가로 부티크 호텔과 바가 많습니다.|The arty centre, full of boutique hotels and bars.'),
    a('앤코츠', 'Ancoats', 'Ancoats, Manchester', '개조한 방직 공장 동네|Converted mills', '노던 쿼터 옆으로 카페와 수제 맥주집이 많습니다.|Next to the Northern Quarter, known for coffee and craft beer.'),
    a('스피닝필즈·딘스게이트', 'Spinningfields / Deansgate', 'Spinningfields, Manchester', '쇼핑·고급 식당|Shopping and fine dining', '금융가와 쇼핑 거리로 세련된 호텔이 많고 교통이 편합니다.|The business and shopping district, with polished hotels and good transport.'),
  ],
  glasgow: [
    a('머천트 시티', 'Merchant City', 'Merchant City, Glasgow', '처음 가는 여행에 추천|Best for a first visit', '18세기 상인 지구로 극장과 상점이 가깝습니다.|The 18th-century traders’ quarter, near theatres and shops.'),
    a('시내 중심', 'City centre', 'Glasgow city centre', '편리함|Convenience', '중앙역 주변으로 어디든 가기 편합니다.|Around Central Station, handy for everything.'),
    a('웨스트엔드', 'West End', 'West End, Glasgow', '현지 분위기·공원|Local feel and parks', '대학과 켈빈그로브 박물관 근처로 공원과 펍, 공연장이 많습니다.|By the university and Kelvingrove, with parks, pubs and music venues.'),
  ],
  antalya: [
    a('칼레이치 (구시가)', 'Kaleiçi (Old Town)', 'Kaleiçi, Antalya', '역사·걷기 좋음|History on foot', '오스만 시대 집과 옛 항구가 있는 구시가입니다. 돌길이고 밤에 시끄러울 수 있습니다.|Ottoman houses and the old harbour; cobbled and can be noisy at night.'),
    a('콘얄트', 'Konyaaltı', 'Konyaaltı Beach, Antalya', '해변과 도시의 균형|Beach plus city', '7km 해변 산책로가 있고 시내까지 15분쯤입니다. 해변은 자갈입니다.|A 7 km seafront promenade about 15 minutes from the centre; the beach is pebbly.'),
    a('라라', 'Lara', 'Lara Beach, Antalya', '리조트·가족 여행|Resorts and families', '모래 해변의 대형 올인클루시브 리조트 지역으로 시내 관광에는 불편합니다.|Sandy beach and big all-inclusive resorts; out of the way for the city.'),
  ],
  gothenburg: [
    a('구시가 (이놈 발그라벤)', 'Inom Vallgraven', 'Inom Vallgraven, Gothenburg', '처음 가는 여행에 추천|Best for a first visit', '17세기 운하가 둘러싼 중심가로 중앙역과 가깝습니다.|The canal-ringed centre, close to the Central Station.'),
    a('하가·린네', 'Haga / Linné', 'Haga, Gothenburg', '카페와 옛 거리|Cafés and old streets', '아늑한 카페 거리로 걷기 좋습니다. 역에서는 조금 멉니다.|Cosy café streets, good for strolling; a little further from the station.'),
  ],
  tirana: [
    a('중심가 (스칸데르베그 광장 주변)', 'City centre (Skanderbeg Square)', 'Skanderbeg Square, Tirana', '처음 가는 여행에 추천|Best for a first visit', '박물관과 모스크, 벙크아트를 걸어서 갑니다. 광장 주변은 밤에 조심하세요.|Museums, the mosque and BunkArt on foot; take care around the square at night.'),
    a('블로쿠', 'Blloku', 'Blloku, Tirana', '식당·밤 문화|Food and nightlife', '밤낮으로 붐비는 안전한 동네로 식당과 바가 많습니다.|Busy day and night and considered safe, full of restaurants and bars.'),
  ],
  ghent: [
    a('역사 중심가', 'Historic Centre', 'Korenmarkt, Ghent', '처음 가는 여행에 추천|Best for a first visit', '그라슬레이와 코렌마르크트 주변이라 주요 명소를 걸어서 다닙니다. 행사 때는 붐비고 숙박비가 비쌉니다.|Around the Graslei and Korenmarkt, with the main sights on foot; busy during events and pricier.'),
    a('파테르숄', 'Patershol', 'Patershol, Ghent', '식당과 옛 골목|Restaurants and old lanes', '그라벤스테인 성 뒤 중세 골목에 식당과 바가 모여 있습니다. 중심가 북쪽 끝이라 조금 걷습니다.|Medieval lanes behind the Gravensteen, full of restaurants and bars, at the northern edge of the centre.'),
    a('신트피터르스 역 주변', 'Sint-Pieters station area', 'Gent-Sint-Pieters', '당일치기 기차 여행에 편리|Handy for day trips by train', '주요 기차역 옆이라 브뤼헤·브뤼셀 당일치기에 좋습니다. 구시가까지 걸어서 20~30분이라 트램을 탑니다.|Next to the main station for trips to Bruges or Brussels; the old town is a 20–30-minute walk, so take the tram.'),
  ],
  antwerp: [
    a('구시가', 'Old Town', 'Grote Markt, Antwerp', '처음 가는 여행에 추천|Best for a first visit', '대성당과 흐로테 마르크트 주변이라 주요 명소를 걸어서 다닙니다. 관광객이 많고 작은 호텔이 대부분입니다.|Around the cathedral and Grote Markt with the sights on foot; touristy, and most hotels are small.'),
    a('중앙역 주변', 'Central Station area', 'Antwerpen-Centraal', '교통 편리·가성비|Transport and value', '큰 현대식 호텔이 많아 값이 괜찮고 기차 타기 편합니다. 구시가까지 걸어서 20~30분이고 역 주변은 소매치기를 조심해야 합니다.|Big modern hotels at fair prices and easy trains; the old town is a 20–30-minute walk, and watch for pickpockets by the station.'),
    a('극장 지구', 'Theatre District', 'Theaterbuurt, Antwerp', '쇼핑과 공연|Shopping and shows', '역과 구시가 사이라 위치가 좋고 공연장·고급 식당·상점이 많습니다. 숙박비는 비싼 편입니다.|Between the station and the old town, with theatres, smart restaurants and shops; on the pricier side.'),
    a('헷 자위트', 'Het Zuid', 'Het Zuid, Antwerp', '저녁 분위기와 현지 느낌|Evenings out and a local feel', '식당과 바, 왕립미술관(KMSKA)이 있는 동네입니다. 중심가까지 걸어서 15~20분이고 호텔이 적습니다.|Restaurants, bars and the KMSKA art museum; a 15–20-minute walk to the centre, with fewer hotels.'),
  ],
  bern: [
    a('구시가', 'Old Town (Altstadt)', 'Altstadt, Bern', '처음 가는 여행에 추천|Best for a first visit', '주요 명소가 모두 걸어서 가깝고 기차역이 서쪽 끝에 있습니다. 숙박비가 비싸고 주차가 어렵습니다.|All the sights are a short walk and the station is at its western edge; rooms are pricey and parking is hard.'),
    a('브라이텐라인·로렌', 'Breitenrain–Lorraine', 'Breitenrain, Bern', '현지 분위기·숙박비 절약|Local feel, lower prices', '아레강 북쪽 주거지라 조용하고 공원과 강변 산책길이 있습니다. 구시가까지 걸어서 15~30분이고 호텔보다 아파트가 많습니다.|A quiet residential area north of the Aare with parks and river walks; 15–30 minutes on foot to the old town, with more flats than hotels.'),
  ],
  basel: [
    a('그로스바젤 구시가', 'Grossbasel Old Town', 'Altstadt Grossbasel, Basel', '처음 가는 여행에 추천|Best for a first visit', '대성당과 마르크트 광장이 있는 옛 시가지라 걸어서 둘러보기 좋습니다.|The old town around the Minster and Marktplatz, easy to explore on foot.'),
    a('클라인바젤', 'Kleinbasel', 'Kleinbasel, Basel', '저녁 분위기|Evenings out', '라인강 건너편으로 바와 식당, 광장이 많아 활기찹니다. 밤에는 시끄러울 수 있습니다.|Across the Rhine, lively with bars, restaurants and squares; can be noisy at night.'),
    a('군델딩엔', 'Gundeldingen', 'Gundeldingen, Basel', '숙박비 절약|Cheaper', '중앙역 바로 뒤라 교통이 편하고 숙소가 비교적 저렴합니다. 구시가에서는 조금 떨어져 있습니다.|Just behind the main station, well connected and cheaper; a little further from the old town.'),
  ],
  graz: [
    a('구시가', 'Old Town (Innere Stadt)', 'Innere Stadt, Graz', '처음 가는 여행에 추천|Best for a first visit', '주요 명소를 대부분 걸어서 다닙니다. 숙박비가 비싸고 주차가 어렵습니다.|Most sights are on foot; rooms cost more and parking is scarce.'),
    a('렌트', 'Lend', 'Lend, Graz', '카페와 예술 분위기|Cafés and an arty feel', '무어강 건너편으로 미술관과 카페, 바가 많습니다. 저녁에는 시끄러울 수 있습니다.|Across the Mur, with the Kunsthaus, cafés and bars; can be noisy in the evening.'),
    a('그리스', 'Gries', 'Gries, Graz', '숙박비 절약|Cheaper', '숙소가 저렴하고 트램으로 중심가까지 10분 안팎입니다. 관광지와 떨어져 있고 일부 거리는 어수선합니다.|Cheaper rooms, about ten minutes by tram to the centre; away from the sights, and some streets are a bit rough.'),
  ],
  weimar: [
    a('구시가', 'Old town', 'Weimar Altstadt', '처음 가는 여행에 추천|Best for a first visit', '괴테·실러 하우스와 공원이 걸어서 닿습니다. 역에서 시내까지 걸어서 약 20분입니다.|The Goethe and Schiller houses and the park on foot; about 20 min’s walk from the station.'),
  ],
  dresden: [
    a('구시가', 'Altstadt', 'Altstadt, Dresden', '처음 가는 여행에 추천|Best for a first visit', '츠빙거 궁전·프라우엔 교회 등 주요 명소가 모여 있어 걸어서 다닙니다. 숙박비가 비싼 편입니다.|The Zwinger, the Frauenkirche and the other sights are close together on foot; rooms cost more.'),
    a('노이슈타트', 'Neustadt', 'Äußere Neustadt, Dresden', '저녁 분위기·숙박비 절약|Evenings out, lower prices', '엘베강 건너편으로 바와 식당, 개성 있는 가게가 많고 숙소가 비교적 저렴합니다. 일부 거리는 밤에 시끄럽습니다.|Across the Elbe, full of bars, restaurants and independent shops, with cheaper rooms; some streets are loud at night.'),
  ],
  leipzig: [
    a('중심가', 'City Centre (Zentrum)', 'Zentrum, Leipzig', '처음 가는 여행에 추천|Best for a first visit', '토마스 교회와 구 시청 등 주요 명소를 걸어서 다닙니다. 낮에는 붐비고 저녁에는 조용해집니다.|St Thomas Church, the Old Town Hall and the other sights on foot; busy by day, quieter in the evening.'),
    a('플라크비츠', 'Plagwitz', 'Plagwitz, Leipzig', '예술·운하 분위기|Art and canals', '옛 공장 지대가 슈피너라이 같은 예술 공간과 운하 산책길로 바뀐 동네입니다. 주요 명소와는 떨어져 있습니다.|A former industrial district with the Spinnerei art centre and canal walks; further from the main sights.'),
  ],
  bamberg: [
    a('구시가에서 묵기', 'In the old town', 'Bamberg', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('뉘른베르크에서 다녀오기', 'Base in Nuremberg', 'Nuremberg', '거점에서 다녀오기|Day trip from a base', '뉘른베르크에서 기차로 약 40분입니다.|About 40 min by train from Nuremberg.'),
  ],
  wurzburg: [
    a('구시가에서 묵기', 'In the old town', 'Würzburg', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('뉘른베르크에서 다녀오기', 'Base in Nuremberg', 'Nuremberg', '거점에서 다녀오기|Day trip from a base', '뉘른베르크에서 기차로 약 55분, 프랑크푸르트에서 약 1시간 10분입니다.|About 55 min by train from Nuremberg or 1 hr 10 from Frankfurt.'),
  ],
  regensburg: [
    a('구시가에서 묵기', 'In the old town', 'Regensburg', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('뉘른베르크에서 다녀오기', 'Base in Nuremberg', 'Nuremberg', '거점에서 다녀오기|Day trip from a base', '뉘른베르크에서 기차로 약 1시간, 뮌헨에서 약 1시간 30분입니다.|About an hour by train from Nuremberg or 1 hr 30 from Munich.'),
  ],
  berchtesgaden: [
    a('마을에서 묵기', 'In the town', 'Berchtesgaden', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('잘츠부르크에서 다녀오기', 'Base in Salzburg', 'Salzburg', '거점에서 다녀오기|Day trip from a base', '잘츠부르크 중앙역에서 840번 버스로 약 50분입니다.|About 50 min on bus 840 from Salzburg main station.'),
  ],
  'garmisch-partenkirchen': [
    a('마을에서 묵기', 'In the town', 'Garmisch-Partenkirchen', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('뮌헨에서 다녀오기', 'Base in Munich', 'Munich', '거점에서 다녀오기|Day trip from a base', '뮌헨 중앙역에서 기차로 약 1시간 20분입니다.|About 1 hr 20 by train from Munich main station.'),
  ],
  nuremberg: [
    a('구시가', 'Old Town (Altstadt)', 'Altstadt, Nuremberg', '처음 가는 여행에 추천|Best for a first visit', '성벽 안에 명소와 크리스마스 마켓이 모여 있어 걸어서 다닙니다. 여름과 마켓 시즌에는 빨리 찹니다.|The sights and the Christmas market are inside the walls on foot; it books up fast in summer and market season.'),
    a('쥐트슈타트', 'Südstadt', 'Südstadt, Nuremberg', '숙박비 절약|Cheaper', '중앙역 남쪽이라 교통이 편하고 숙소가 저렴합니다. 구시가에서는 조금 떨어져 있습니다.|South of the main station, well connected and cheaper; a little out of the centre.'),
    a('고스텐호프', 'Gostenhof', 'Gostenhof, Nuremberg', '조용한 동네·가족 여행|Quieter, for families', '구시가 서쪽의 주거지로 비교적 조용합니다. 중심가까지는 대중교통을 탑니다.|A residential area west of the old town, calmer; take public transport to the centre.'),
  ],
  gorlitz: [
    a('구시가', 'Old town', 'Görlitz Altstadt', '처음 가는 여행에 추천|Best for a first visit', '광장과 교회, 국경 다리가 걸어서 닿습니다.|The squares, church and border bridge on foot.'),
  ],
  heidelberg: [
    a('구시가', 'Altstadt', 'Altstadt, Heidelberg', '처음 가는 여행에 추천|Best for a first visit', '성 아래 네카어강 변이라 명소를 걸어서 다닙니다. 숙박비가 비싸고 주차가 어렵습니다.|Below the castle on the Neckar, with the sights on foot; rooms are pricey and parking is hard.'),
    a('베르크하임', 'Bergheim', 'Bergheim, Heidelberg', '숙박비 절약·기차역 근처|Cheaper, near the station', '구시가 바로 서쪽이라 중앙역과 트램이 가깝고 숙소가 비교적 저렴합니다.|Just west of the old town, close to the main station and trams, with cheaper rooms.'),
    a('노이엔하임', 'Neuenheim', 'Neuenheim, Heidelberg', '가족 여행·조용한 동네|Families, quieter', '강 건너 북쪽의 푸른 주거지로 강변 공원과 동물원이 가깝습니다. 구시가까지 다리를 건너 걷거나 트램을 탑니다.|A leafy area across the river with riverside parks and the zoo; cross the bridge on foot or take the tram to the old town.'),
  ],
  freiburg: [
    a('구시가', 'Old town', 'Freiburg Altstadt', '처음 가는 여행에 추천|Best for a first visit', '대성당과 광장, 슐로스베르크가 걸어서 닿습니다.|The minster, squares and Schlossberg on foot.'),
  ],
  stuttgart: [
    a('미테', 'Mitte (city centre)', 'Stuttgart-Mitte', '처음 가는 여행에 추천|Best for a first visit', '슐로스 광장과 중앙역 주변이라 쇼핑과 관광에 편합니다. 번화가라 붐빕니다.|Around Schlossplatz and the main station, handy for sights and shopping; busy and commercial.'),
    a('슈투트가르트 서부', 'Stuttgart-West', 'Stuttgart-West', '현지 분위기|Local feel', '카페와 식당이 많은 푸른 주거지입니다. 중심가 바로 옆이지만 명소는 조금 멀어집니다.|A leafy residential area full of cafés and restaurants, next to the centre but further from some sights.'),
    a('바트 칸슈타트', 'Bad Cannstatt', 'Bad Cannstatt, Stuttgart', '온천·메르세데스 박물관 근처|Spas and the Mercedes museum', '온천 마을로 빌헬마 동물원과 메르세데스-벤츠 박물관이 가깝고 숙박비가 비교적 쌉니다. 중심가까지 기차로 15분쯤입니다.|An old spa town near the Wilhelma zoo and the Mercedes-Benz Museum, with lower prices; about 15 minutes by train to the centre.'),
  ],
  cordoba: [
    a('유대인 지구', 'Judería (Jewish Quarter)', 'Judería, Córdoba', '처음 가는 여행에 추천|Best for a first visit', '메스키타와 알카사르가 걸어서 가깝고 식당이 많습니다. 관광객이 많고 숙박비가 비싸며 주차가 어렵습니다.|The Mezquita and the Alcázar are on foot, with plenty of places to eat; touristy, pricier and hard for parking.'),
    a('중심가', 'Centro (Plaza de las Tendillas)', 'Plaza de las Tendillas, Córdoba', '쇼핑·교통 편리|Shopping and transport', '현대적인 번화가라 상점이 많고 기차역이 가깝습니다. 옛 골목 분위기는 덜합니다.|The modern centre, with shops and the train station nearby; less old-town character.'),
  ],
  santiago: [
    a('구시가', 'Old Town', 'Old Town, Santiago de Compostela', '대성당 바로 옆|Next to the cathedral', '대성당과 순례자 사무소가 몇 분 거리이고 보행자 거리에 타파스 바가 많습니다. 여름은 순례객으로 붐비고 바 근처는 밤에 시끄럽습니다.|Minutes from the cathedral and the pilgrim office, with tapas bars on pedestrian streets; packed with pilgrims in summer, and noisy near the bars at night.'),
  ],
  palma: [
    a('구시가', 'Old Town', 'Old Town, Palma', '처음 가는 여행에 추천|Best for a first visit', '대성당과 궁전, 시장이 걸어서 가깝습니다. 관광객이 많고 숙박비가 비싸며 주차가 어렵습니다.|The cathedral, palaces and markets are on foot; crowded, pricey and short on parking.'),
    a('산타 카탈리나', 'Santa Catalina', 'Santa Catalina, Palma', '식당과 저녁 분위기|Food and evenings out', '구시가 서쪽으로 시장과 식당, 바가 많습니다. 여름에 붐비고 밤에 시끄럽습니다.|West of the old town with a market, restaurants and bars; busy in summer and noisy at night.'),
    a('칼라 마요르', 'Cala Major', 'Cala Major, Palma', '해변·가족 여행|Beach and families', '시내 서쪽의 해변 동네로 물이 잔잔합니다. 구시가까지 택시로 5분쯤이고 해변 호텔은 비쌉니다.|A beach area west of the city with calm water; about five minutes by taxi to the old town, and beachfront hotels are pricey.'),
  ],
  tarragona: [
    a('구시가에서 묵기', 'In the old town', 'Tarragona', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('바르셀로나에서 다녀오기', 'Base in Barcelona', 'Barcelona', '거점에서 다녀오기|Day trip from a base', '바르셀로나에서 기차로 약 1시간 15분입니다.|About 1 hr 15 by train from Barcelona.'),
  ],
  sitges: [
    a('마을에서 묵기', 'In the town', 'Sitges', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('바르셀로나에서 다녀오기', 'Base in Barcelona', 'Barcelona', '거점에서 다녀오기|Day trip from a base', '바르셀로나에서 로달리에스 R2 Sud로 약 40분입니다.|About 40 min on Rodalies line R2 Sud from Barcelona.'),
  ],
  girona: [
    a('구시가', 'Barri Vell (Old Town)', 'Barri Vell, Girona', '처음 가는 여행에 추천|Best for a first visit', '대성당과 유대인 지구를 걸어서 다닙니다. 낮에 붐비고 골목이 좁아 택시가 들어가기 어렵습니다.|The cathedral and the Jewish quarter on foot; busy by day, and the lanes are too narrow for taxis.'),
    a('에이삼플레', 'Eixample', 'Eixample, Girona', '기차역 근처·가성비|Near the station, better value', '기차역과 상점이 가깝고 숙소가 비교적 넓고 저렴합니다. 옛 시가지 분위기는 덜합니다.|Close to the station and shops, with roomier, cheaper places; less historic charm.'),
    a('메르카달', 'Mercadal', 'Mercadal, Girona', '현지 분위기|Local feel', '구시가 강 건너편으로 길이 넓고 식당과 상점이 많습니다. 데베사 공원이 가깝습니다.|Across the river from the old town, with wider streets, places to eat and shops, near La Devesa park.'),
  ],
  genoa: [
    a('역사 지구·포르토 안티코', 'Centro Storico & Porto Antico', 'Centro Storico, Genoa', '처음 가는 여행에 추천|Best for a first visit', '두칼레 궁전과 대성당, 옛 항구와 수족관을 걸어서 다닙니다. 골목이 좁고 가파르며 성수기에 붐빕니다.|The Doge’s Palace, the cathedral, the old port and the aquarium on foot; lanes are narrow and steep, and crowded in high season.'),
    a('프린치페 역 주변', 'Piazza Principe', 'Genova Piazza Principe', '기차 여행·숙박비 절약|Trains and lower prices', '중앙역 옆이라 기차와 크루즈 터미널이 가깝고 숙소가 저렴합니다. 역 주변은 번잡하고 식당이 적습니다.|By the main station and the cruise terminal, with cheaper rooms; the station area is hectic with fewer places to eat.'),
    a('네르비·보카다세', 'Nervi & Boccadasse', 'Nervi, Genoa', '조용한 바닷가|Quiet seaside', '해안 산책로와 작은 해변이 있는 한적한 동네입니다. 시내까지 기차나 버스로 15~30분 걸립니다.|Calm seaside areas with promenades and small beaches; 15–30 minutes by train or bus to the sights.'),
  ],
  bari: [
    a('바리 베키아', 'Bari Vecchia (Old Town)', 'Bari Vecchia', '처음 가는 여행에 추천|Best for a first visit', '대부분 보행자 골목이라 조용하고 명소와 바다가 가깝습니다. 숙소가 빨리 차고 저렴한 곳이 적습니다.|Mostly pedestrian lanes near the sights and the sea; rooms book up fast and budget options are few.'),
    a('무라트', 'Murat', 'Murat, Bari', '식당·쇼핑·저녁 분위기|Food, shopping, evenings out', '구시가 바로 뒤 바둑판 시가지로 식당과 바, 호텔이 가장 많습니다. 구시가보다 분위기는 덜합니다.|The grid-plan centre behind the old town, with the most restaurants, bars and hotels; less character than Bari Vecchia.'),
    a('마돈넬라', 'Madonnella', 'Madonnella, Bari', '조용한 바닷가 주거지|Quiet seaside residential', '해안 산책로 옆 주거지라 가족 여행에 좋습니다. 식당과 밤 문화는 적습니다.|A residential area by the seafront, good for families; fewer restaurants and little nightlife.'),
  ],
  catania: [
    a('역사 지구', 'Centro Storico', 'Piazza del Duomo, Catania', '처음 가는 여행에 추천|Best for a first visit', '대성당과 코끼리 분수 등 명소와 식당이 걸어서 가깝습니다. 호텔값이 비싼 편이고 주말 밤에는 북적입니다.|The cathedral, the Elephant Fountain and places to eat on foot; hotels cost more and weekend nights are lively.'),
    a('아치카스텔로', 'Aci Castello', 'Aci Castello', '바닷가 마을|Seaside village', '카타니아 북쪽의 조용한 해안 마을로 버스가 자주 다닙니다. 숙소가 적고 해안은 바위가 많습니다.|A quiet coastal village north of Catania with frequent buses; few places to stay, and the shore is rocky.'),
    a('니콜로시', 'Nicolosi', 'Nicolosi', '에트나 화산 여행|For Mount Etna', '에트나산 아래 마을이라 등산과 투어에 좋습니다. 카타니아 시내까지 30분쯤 걸려 교통편이 필요합니다.|A village at the foot of Etna, good for hikes and tours; about 30 minutes from central Catania, so you need transport.'),
  ],
  ragusa: [
    a('라구사 이블라', 'Ragusa Ibla', 'Ragusa Ibla', '처음 가는 여행에 추천|Best for a first visit', '바로크 골목 안에서 묵으며 저녁 산책을 합니다. 언덕과 계단이 많습니다.|Stay among the Baroque lanes for evening walks; hilly, with many steps.'),
  ],
  siracusa: [
    a('오르티자섬', 'Ortigia', 'Ortigia, Siracusa', '처음 가는 여행에 추천|Best for a first visit', '옛 시가지 섬이라 대성당과 시장, 바닷가 산책길과 식당을 걸어서 다닙니다. 차량 통행이 제한되고, 기차역과 고고학 공원은 꽤 멉니다.|The old island town, with the cathedral, market, sea walks and restaurants on foot; traffic is restricted, and the station and archaeological park are a long walk.'),
  ],
  cagliari: [
    a('라 마리나', 'La Marina', 'Marina, Cagliari', '처음 가는 여행에 추천|Best for a first visit', '항구 옆 평지라 걷기 편하고 식당과 교통이 좋습니다. 밤에 시끄럽고 성수기에 붐빕니다.|Flat streets by the port with plenty of places to eat and good transport; noisy at night and busy in high season.'),
    a('카스텔로', 'Castello', 'Castello, Cagliari', '옛 성채와 전망|Old citadel and views', '언덕 위 옛 시가지라 명소와 전망이 좋습니다. 계단과 비탈이 많고 차로 들어가기 어렵습니다.|The hilltop old quarter with the landmarks and views; steep, stair-heavy streets with little car access.'),
    a('스탐파체', 'Stampace', 'Stampace, Cagliari', '가성비·현지 분위기|Value and a local feel', '중심가에 가까우면서 차분하고 숙소가 비교적 저렴합니다.|Central but calmer, with better-value rooms.'),
    a('포에토 해변', 'Poetto', 'Poetto, Cagliari', '해변 휴양|Beach time', '긴 모래 해변 옆입니다. 시내 명소까지는 버스나 택시를 타야 합니다.|Beside the long sandy beach; take a bus or taxi to the sights.'),
  ],
  bergamo: [
    a('치타 알타', 'Città Alta (Upper Town)', 'Città Alta, Bergamo', '옛 시가지 분위기|Old-town atmosphere', '언덕 위 중세 시가지라 당일치기 손님이 떠난 아침·저녁이 특히 좋습니다. 숙박비가 비싸고 숙소가 적으며 짐 들고 오르기 힘듭니다.|The medieval hilltop town, best in the morning and evening after the day-trippers leave; pricier, fewer rooms, and hard with heavy luggage.'),
    a('치타 바사', 'Città Bassa (Lower Town)', 'Città Bassa, Bergamo', '기차·공항·당일치기에 편리|Trains, airport and day trips', '기차역과 공항버스가 가깝고 숙소가 많고 저렴합니다. 푸니콜라로 치타 알타까지 몇 분입니다. 옛 시가지 분위기는 덜합니다.|Near the station and the airport bus, with more and cheaper rooms, a few minutes from the upper town by funicular; less historic charm.'),
  ],
  treviso: [
    a('구시가', 'Old town', 'Treviso centro storico', '처음 가는 여행에 추천|Best for a first visit', '성벽 안 구시가로, 운하와 광장이 모두 걸어서 닿고 역까지도 걸어갑니다.|Inside the walls, with the canals and squares on foot and the station within walking distance.'),
  ],
  padua: [
    a('역사 지구', 'Historic Centre', 'Centro Storico, Padua', '처음 가는 여행에 추천|Best for a first visit', '광장과 대성당, 해부학 극장이 걸어서 가깝고 식당과 바가 많습니다. 광장 바로 앞에는 호텔이 적어 몇 블록 떨어진 곳을 찾게 됩니다.|The squares, the cathedral and the anatomy theatre are on foot, with plenty of restaurants and bars; few hotels face the squares themselves.'),
  ],
  trieste: [
    a('보르고 테레지아노·해안가', 'Borgo Teresiano & the waterfront', 'Borgo Teresiano, Trieste', '처음 가는 여행에 추천|Best for a first visit', '카날 그란데와 통일 광장, 바닷가가 가깝고 기차역까지 걸어갑니다. 중급 이상 호텔이 많아 비싼 편입니다.|Near the Canal Grande, Piazza Unità and the seafront, walking distance from the station; mostly mid-range to upscale.'),
    a('구시가·산 주스토', 'Old Town & San Giusto', 'Città Vecchia, Trieste', '조용한 옛 골목|Quiet old lanes', '대성당과 성, 로마 극장 유적 근처의 중세 골목입니다. 길이 좁고 가팔라 짐이 많으면 불편합니다.|Medieval lanes near the cathedral, the castle and the Roman theatre; narrow and steep, awkward with luggage.'),
    a('중앙역 주변', 'Station area', 'Trieste Centrale', '숙박비 절약·교통 편리|Cheaper, good connections', '기차·버스 타기 편하고 숙소가 저렴합니다. 경치는 덜하고 큰길 옆은 시끄럽습니다.|Easy trains and buses with cheaper rooms; less scenic, and rooms on main roads are noisy.'),
  ],
  lecce: [
    a('역사 지구', 'Historic Centre', 'Centro Storico, Lecce', '처음 가는 여행에 추천|Best for a first visit', '바로크 성당과 식당, 와인 바를 걸어서 다닙니다. 차량 통행 제한(ZTL)이 있어 운전·주차가 어렵고 광장 근처는 저녁에 시끄럽습니다.|Baroque churches, restaurants and wine bars on foot; the restricted-traffic zone (ZTL) makes driving and parking hard, and the main squares are loud in the evening.'),
    a('마치니 광장 주변', 'Piazza Mazzini area', 'Piazza Mazzini, Lecce', '쇼핑·주차 편리|Shopping and easier parking', '구시가 바로 밖 현대 시가지라 상점이 많고 운전하기 쉽습니다. 명소까지 걸어서 10~15분입니다.|The modern district just outside the old town, with shops and easier driving; 10–15 minutes on foot to the sights.'),
  ],
  sorrento: [
    a('타소 광장 주변', 'Centre (Piazza Tasso)', 'Piazza Tasso, Sorrento', '처음 가는 여행에 추천|Best for a first visit', '상점과 식당, 기차역이 가까워 당일치기에 편합니다. 성수기에는 붐비고 시끄러우며 일찍 마감됩니다.|Shops, restaurants and the train station nearby, handy for day trips; noisy and crowded in high season, and books up early.'),
    a('마리나 피콜라', 'Marina Piccola (port)', 'Marina Piccola, Sorrento', '카프리·아말피 배편|Ferries to Capri and Amalfi', '배 타는 항구 바로 앞이라 섬·해안 여행에 좋습니다. 중심가까지는 계단이나 오르막을 올라가야 합니다.|Right by the ferry port for Capri and the coast; steps or an uphill walk to the centre.'),
    a('마리나 그란데', 'Marina Grande', 'Marina Grande, Sorrento', '조용한 어촌 분위기|Quiet fishing-village feel', '바닷가 해산물 식당이 있는 옛 어촌입니다. 중심가까지 꽤 걷고 상점과 숙소가 적습니다.|An old fishing harbour with seafood restaurants; a fair walk to the centre, with few shops or rooms.'),
  ],
  toulouse: [
    a('카피톨 주변', 'Capitole (centre)', 'Place du Capitole, Toulouse', '처음 가는 여행에 추천|Best for a first visit', '주요 명소를 걸어서 다니고 지하철·버스가 편합니다. 인기가 많아 숙박비가 비쌀 수 있습니다.|The main sights on foot with easy metro and bus links; popular, so it can be expensive.'),
    a('카름', 'Carmes', 'Les Carmes, Toulouse', '식당과 저녁 분위기|Food and evenings out', '시장과 빵집, 비스트로, 와인 바가 모여 있습니다. 금요일 밤에는 매우 붐빕니다.|A market, bakeries, bistros and wine bars; very crowded on Friday nights.'),
    a('생시프리앵', 'Saint-Cyprien', 'Saint-Cyprien, Toulouse', '강 건너 현지 분위기|Local feel across the river', '가론강 건너편의 마을 같은 동네로 시장과 강변 산책길이 있습니다.|A village-like area across the Garonne with markets and riverside walks.'),
  ],
  montpellier: [
    a('에퀴송 (역사 지구)', 'L’Écusson (historic centre)', 'Écusson, Montpellier', '처음 가는 여행에 추천|Best for a first visit', '중세 골목과 코메디 광장 주변이라 명소와 카페, 바를 걸어서 다닙니다. 대학가라 밤에 시끄러울 수 있습니다.|Medieval lanes around Place de la Comédie, with the sights, cafés and bars on foot; a student hub, so it can be noisy at night.'),
    a('앙티곤', 'Antigone', 'Antigone, Montpellier', '조용하고 넓은 거리|Calmer, wide streets', '웅장한 현대 건축 지구로 레즈강 변과 가깝습니다. 중심가에서 트램으로 몇 정거장입니다.|A grand modern district near the Lez riverbanks, a few tram stops from the centre.'),
    a('포르 마리안', 'Port Marianne', 'Port Marianne, Montpellier', '현대적인 동네·공원|Modern, with parks', '새로 지은 지구라 공원과 산책·자전거 길이 많고 관광객이 적습니다.|The newest district, with parks and walking and cycling paths, and fewer tourists.'),
  ],
  avignon: [
    a('성벽 안 구시가', 'Inside the walls (Intra Muros)', 'Palais des Papes, Avignon', '처음 가는 여행에 추천|Best for a first visit', '교황청과 시계 광장, 식당을 걸어서 다닙니다. 주차가 어렵고 7월 축제 때는 몇 달 전에 찹니다.|The Palais des Papes, Place de l’Horloge and restaurants on foot; parking is scarce and rooms fill months ahead for the July festival.'),
    a('빌뇌브레자비뇽', 'Villeneuve-lès-Avignon', 'Villeneuve-lès-Avignon', '조용한 강 건너 마을|Quiet village across the river', '론강 건너 성채 마을로 아비뇽 전망이 좋습니다. 시내까지 버스나 차로 건너가야 합니다.|A fortified village across the Rhône with views of Avignon; take a bus or drive across to the city.'),
  ],
  'aix-en-provence': [
    a('구시가', 'Old Town (Vieil Aix)', 'Vieil Aix, Aix-en-Provence', '처음 가는 여행에 추천|Best for a first visit', '미라보 거리와 대성당, 시장, 식당을 걸어서 다닙니다. 옛 저택을 고친 작은 호텔이 많고 골목은 밤까지 활기찹니다.|The Cours Mirabeau, the cathedral, markets and restaurants on foot, with small hotels in old mansions; the lanes stay lively into the evening.'),
    a('마자랭 지구', 'Quartier Mazarin', 'Quartier Mazarin, Aix-en-Provence', '조용하고 우아한 동네|Quiet and elegant', '미라보 거리 남쪽의 17세기 저택 거리로 그라네·코몽 미술관이 가깝고 구시가보다 조용합니다.|Seventeenth-century streets south of the Cours Mirabeau, near the Granet and Caumont museums and calmer than the old town.'),
    a('로통드 주변', 'La Rotonde', 'La Rotonde, Aix-en-Provence', '기차·버스 이동이 편함|Handy for trains and buses', '버스터미널과 시내 기차역이 가까워 마르세유나 근교 마을로 오가기 좋습니다.|Close to the bus station and the town railway station, handy for Marseille and day trips.'),
  ],
  'saint-tropez': [
    a('항구·구시가', 'Port & old town', 'Vieux Port Saint-Tropez', '처음 가는 여행에 추천|Best for a first visit', '항구와 리스 광장, 식당을 걸어서 다닙니다. 여름에는 숙박비가 매우 비싸고 밤늦게까지 붐빕니다.|The harbour, Place des Lices and restaurants on foot; summer rates are very high and it stays busy late.'),
    a('팡플론·라마튀엘', 'Pampelonne & Ramatuelle', 'Ramatuelle', '해변 휴양|Beach stays', '긴 모래 해변 쪽 호텔과 비치 클럽에 묵습니다. 시내까지 차나 버스로 가야 합니다.|Hotels and beach clubs by the long sandy beach; you need a car or bus to reach town.'),
  ],
  antibes: [
    a('구시가(비유 앙티브)', 'Old Antibes', 'Vieil Antibes', '처음 가는 여행에 추천|Best for a first visit', '성벽 안 골목에 피카소 미술관과 시장, 식당이 모여 있고 기차역도 걸어서 갑니다.|The Picasso museum, the market and restaurants in the walled lanes, with the station on foot.'),
    a('쥐앙레팽', 'Juan-les-Pins', 'Juan-les-Pins', '해변과 밤 문화|Beaches and nightlife', '모래 해변과 바가 많은 동네로 여름밤 재즈 축제가 열립니다. 구시가까지 버스나 기차로 갑니다.|Sandy beaches and bars, home to a summer jazz festival; take a bus or train to the old town.'),
  ],
  grasse: [
    a('구시가', 'Historic centre', 'Grasse historic centre', '처음 가는 여행에 추천|Best for a first visit', '향수 박물관과 공장, 대성당이 걸어서 가깝습니다. 언덕이 가파르고 저녁에는 조용합니다.|Perfume museum, factories and cathedral on foot; steep streets and quiet evenings.'),
    a('칸에서 다녀오기', 'Base in Cannes', 'Cannes', '거점에서 다녀오기|Day trip from a base', '칸에 묵고 기차로 약 30분 올라옵니다. 바닷가 숙소와 식당을 고르기 쉽습니다.|Stay in Cannes and ride the train up in about 30 minutes, with seaside hotels and restaurants to choose from.'),
  ],
  'saint-paul-de-vence': [
    a('마을 안', 'In the village', 'Saint-Paul-de-Vence', '마을에서 묵기|Stay in the village', '낮 관광객이 떠난 뒤 조용한 성벽 마을을 즐길 수 있습니다. 숙소가 적고 비쌉니다.|Enjoy the walled village once day visitors leave; rooms are few and pricey.'),
    a('니스에서 다녀오기', 'Base in Nice', 'Nice', '거점에서 다녀오기|Day trip from a base', '니스에 묵고 카뉴쉬르메르까지 기차, 이어서 655번 버스로 약 1시간 걸려 다녀옵니다.|Stay in Nice: train to Cagnes-sur-Mer, then bus 655, about an hour each way.'),
  ],
  eze: [
    a('마을 안', 'In the village', 'Èze village', '마을에서 묵기|Stay in the village', '고급 호텔 몇 곳이 전부라 비싸지만, 해 질 녘과 아침의 조용한 마을을 볼 수 있습니다.|Only a few luxury hotels, so it is pricey, but you get the quiet village at dusk and dawn.'),
    a('니스에서 다녀오기', 'Base in Nice', 'Nice', '거점에서 다녀오기|Day trip from a base', '니스에 묵고 버스로 약 30분 걸려 다녀옵니다. 모나코와 묶어 하루에 다녀오기 좋습니다.|Stay in Nice and take the bus, about 30 minutes; easy to pair with Monaco in a day.'),
  ],
  menton: [
    a('구시가·해변', 'Old town & seafront', 'Menton seafront', '처음 가는 여행에 추천|Best for a first visit', '해변 산책로와 구시가, 기차역이 걸어서 가깝고 식당이 많습니다.|The promenade, old town and station on foot, with plenty of restaurants.'),
    a('가라방', 'Garavan', 'Garavan Menton', '조용한 항구 동네|Quiet harbour quarter', '이탈리아 쪽 요트 항구 주변의 조용한 주택가로 정원들이 가깝습니다.|A quiet residential quarter around the yacht harbour towards Italy, close to the gardens.'),
  ],
  arles: [
    a('구시가', 'Old town', 'Centre historique', '처음 가는 여행에 추천|Best for a first visit', '원형경기장과 포룸 광장 주변으로 볼거리가 모두 걸어서 닿습니다.|Around the arena and Place du Forum, with every sight on foot.'),
    a('아비뇽에서 다녀오기', 'Base in Avignon', 'Avignon', '거점에서 다녀오기|Day trip from a base', '아비뇽에 묵고 기차로 약 20분 걸려 다녀옵니다.|Stay in Avignon and take the train, about 20 minutes.'),
  ],
  'les-baux-de-provence': [
    a('마을에서 묵기', 'In the village', 'Les Baux-de-Provence', '마을에서 묵기|Stay in the village', '숙소가 적고 비싸지만, 관광객이 빠진 저녁 마을을 볼 수 있습니다.|Few, pricey hotels, but you get the village once the crowds leave.'),
    a('아를이나 생레미에서 다녀오기', 'Base in Arles or Saint-Rémy', 'Arles · Saint-Rémy', '거점에서 다녀오기|Day trip from a base', '버스가 드물어 차로 다녀오는 편이 편합니다. 아를에서 약 25분 걸립니다.|Buses are rare, so a car is easiest; about 25 minutes from Arles.'),
  ],
  gordes: [
    a('마을에서 묵기', 'In the village', 'Gordes', '마을에서 묵기|Stay in the village', '고급 호텔과 민박이 있어 비싸지만, 해 질 녘 마을을 조용히 볼 수 있습니다.|Luxury hotels and guesthouses, pricey, but the village is quiet at dusk.'),
    a('아비뇽에서 다녀오기', 'Base in Avignon', 'Avignon', '거점에서 다녀오기|Day trip from a base', '대중교통이 거의 없어 차를 빌리거나 뤼베롱 투어로 다녀옵니다.|There is almost no public transport, so rent a car or join a Luberon tour.'),
  ],
  'isle-sur-la-sorgue': [
    a('구시가', 'Old town', 'Centre-ville', '처음 가는 여행에 추천|Best for a first visit', '물길로 둘러싸인 섬 같은 구시가로 시장과 식당이 모두 걸어서 닿습니다.|The island-like old town inside the canals, with the market and restaurants on foot.'),
    a('아비뇽에서 다녀오기', 'Base in Avignon', 'Avignon', '거점에서 다녀오기|Day trip from a base', '아비뇽에 묵고 지역 열차로 약 25분 걸려 다녀옵니다.|Stay in Avignon and take the regional train, about 25 minutes.'),
  ],
  cassis: [
    a('항구 주변', 'Around the port', 'Port de Cassis', '마을에서 묵기|Stay in the village', '항구 식당과 유람선 선착장이 바로 앞이지만 여름엔 비쌉니다.|Right by the restaurants and boat departures, but pricey in summer.'),
    a('마르세유에서 다녀오기', 'Base in Marseille', 'Marseille', '거점에서 다녀오기|Day trip from a base', '마르세유에 묵고 기차로 약 20분, 역에서 버스로 항구까지 갑니다.|Stay in Marseille: about 20 minutes by train, then a bus from the station to the port.'),
  ],
  'moustiers-sainte-marie': [
    a('마을에서 묵기', 'In the village', 'Moustiers-Sainte-Marie', '마을에서 묵기|Stay in the village', '협곡과 호수를 함께 보려면 마을이나 주변에 묵는 편이 좋습니다.|To see both the gorge and the lake, stay in or near the village.'),
    a('엑상프로방스에서 다녀오기', 'Base in Aix-en-Provence', 'Aix-en-Provence', '거점에서 다녀오기|Day trip from a base', '차로 약 1시간 40분이라 하루 일정이 깁니다. 대중교통은 거의 없습니다.|About 1 hr 40 min by car, so it makes a long day; there is almost no public transport.'),
  ],
  carcassonne: [
    a('라 시테 안', 'Inside the Cité', 'La Cité', '분위기를 원한다면|For atmosphere', '성벽 안에 묵으면 관광객이 빠진 밤과 아침의 시테를 볼 수 있지만 차로 오가기 불편합니다.|Sleep inside the walls to see the Cité at night and dawn, though access by car is awkward.'),
    a('바스티드 생루이', 'Bastide Saint-Louis', 'Bastide Saint-Louis', '기차로 오는 여행에 추천|Best if arriving by train', '기차역과 가깝고 식당이 많으며 시테까지 걸어서 약 25분입니다.|Close to the station with plenty of restaurants; about 25 minutes on foot to the Cité.'),
  ],
  narbonne: [
    a('구시가', 'Old town', 'Centre historique', '처음 가는 여행에 추천|Best for a first visit', '운하 양쪽 구시가로 대성당과 시장이 모두 걸어서 닿습니다.|The old town on both sides of the canal, with the cathedral and market on foot.'),
  ],
  perpignan: [
    a('구시가', 'Old town', 'Centre historique', '처음 가는 여행에 추천|Best for a first visit', '카스티예와 로주 광장 주변으로 볼거리와 식당이 걸어서 닿습니다.|Around the Castillet and Place de la Loge, with sights and restaurants on foot.'),
  ],
  collioure: [
    a('마을에서 묵기', 'In the village', 'Collioure', '마을에서 묵기|Stay in the village', '숙소가 적고 여름엔 비싸지만, 저녁 항구 풍경을 볼 수 있습니다.|Few, pricey summer rooms, but you get the harbour in the evening.'),
    a('페르피냥에서 다녀오기', 'Base in Perpignan', 'Perpignan', '거점에서 다녀오기|Day trip from a base', '페르피냥에 묵고 지역 열차로 약 25분 걸려 다녀옵니다.|Stay in Perpignan and take the regional train, about 25 minutes.'),
  ],
  sete: [
    a('운하 주변 시내', 'Canal-side centre', 'Centre-ville', '처음 가는 여행에 추천|Best for a first visit', '운하를 따라 식당과 시장이 모여 있고 기차역도 걸어서 갑니다.|Restaurants and the market along the canals, with the station on foot.'),
    a('몽펠리에에서 다녀오기', 'Base in Montpellier', 'Montpellier', '거점에서 다녀오기|Day trip from a base', '몽펠리에에 묵고 기차로 약 20분 걸려 다녀옵니다.|Stay in Montpellier and take the train, about 20 minutes.'),
  ],
  'aigues-mortes': [
    a('성벽 안에서 묵기', 'Inside the walls', 'Aigues-Mortes', '마을에서 묵기|Stay in the village', '성벽 안 작은 호텔에 묵으면 저녁의 조용한 마을을 볼 수 있습니다.|Small hotels inside the walls give you the quiet town in the evening.'),
    a('님이나 몽펠리에에서 다녀오기', 'Base in Nîmes or Montpellier', 'Nîmes · Montpellier', '거점에서 다녀오기|Day trip from a base', '님에서 지역 열차로 약 45분, 몽펠리에에서 버스로 다녀옵니다.|About 45 minutes by regional train from Nîmes, or by bus from Montpellier.'),
  ],
  nimes: [
    a('구시가(에퀴송)', 'Old town (Écusson)', 'L\'Écusson', '처음 가는 여행에 추천|Best for a first visit', '원형경기장과 메종 카레 사이의 구시가로 볼거리와 식당이 걸어서 닿습니다.|The old town between the arena and the Maison Carrée, with sights and restaurants on foot.'),
  ],
  annecy: [
    a('구시가', 'Old Town (Vieille Ville)', 'Vieille Ville, Annecy', '처음 가는 여행에 추천|Best for a first visit', '운하와 골목, 시장과 식당이 모여 있어 걸어서 다닙니다. 관광객이 많고 비싸며 차가 거의 못 들어갑니다.|Canals, lanes, markets and restaurants on foot; touristy, pricey, and mostly closed to cars.'),
    a('안시르비외', 'Annecy-le-Vieux', 'Annecy-le-Vieux', '가족 여행·호숫가|Families and the lake', '호수와 산이 보이는 조용한 주거지라 수영·자전거에 좋습니다. 구시가까지 조금 떨어져 있고 언덕이 있습니다.|Quiet residential streets with lake and mountain views, good for swimming and cycling; not central, and hilly in places.'),
    a('호숫가 마을', 'Lakeside villages (Talloires, Sévrier)', 'Talloires', '조용한 호수 풍경|Quiet lake views', '탈루아르·세브리에 같은 호숫가 마을은 한적하고 경치가 좋습니다. 시내와 떨어져 있고 성수기에는 길이 막힙니다.|Villages such as Talloires and Sévrier are calm and scenic; away from town, with summer traffic jams.'),
  ],
  bath: [
    a('시내 중심', 'City Centre', 'Bath city centre', '처음 가는 여행에 추천|Best for a first visit', '로마 목욕탕과 수도원, 기차역이 걸어서 가깝고 식당과 펍이 많습니다. 일부 거리는 밤에 시끄럽고 숙박비가 비쌉니다.|The Roman Baths, the Abbey and the station on foot, with pubs and restaurants; some streets are loud at night and rooms are pricey.'),
    a('월콧', 'Walcot', 'Walcot, Bath', '개성 있는 가게와 식당|Independent shops and food', '독립 상점과 토요일 벼룩시장, 식당이 많은 동네로 중심가까지 걸어서 가깝습니다. 동네 안에 명소는 적습니다.|Independent shops, a Saturday flea market and good food, a short walk from the centre; few sights of its own.'),
  ],
  liverpool: [
    a('시내 중심', 'City Centre', 'Liverpool city centre', '처음 가는 여행에 추천|Best for a first visit', '캐번 클럽 주변 비틀스 명소와 리버풀 원 쇼핑가, 라임 스트리트역이 가깝습니다. 밤에는 붐비고 시끄럽습니다.|The Cavern Quarter’s Beatles sights, Liverpool ONE and Lime Street station nearby; busy and loud at night.'),
    a('앨버트 독·해안가', 'Royal Albert Dock & Waterfront', 'Royal Albert Dock, Liverpool', '가족 여행·박물관|Families and museums', '강변 부두에 박물관과 비틀스 스토리가 있고 시내 중심보다 조용합니다. 숙박비는 비싼 편입니다.|Riverside docks with museums and The Beatles Story, calmer than the centre; rooms come at a premium.'),
  ],
  brighton: [
    a('해안가·시내 중심', 'Seafront & city centre', 'Brighton seafront', '처음 가는 여행에 추천|Best for a first visit', '해변과 피어, 로열 파빌리온, 기차역이 걸어서 가깝습니다. 활기차서 밤에 시끄러울 수 있습니다.|The beach, the pier, the Royal Pavilion and the station on foot; lively, so it can be noisy at night.'),
    a('더 레인스', 'The Lanes', 'The Lanes, Brighton', '옛 골목과 쇼핑|Old lanes and shopping', '좁은 골목에 골동품점과 상점, 식당이 모인 옛 중심가입니다.|The old heart of town, narrow lanes of antique shops, boutiques and restaurants.'),
    a('켐프타운', 'Kemptown', 'Kemptown, Brighton', '개성 있는 저녁 분위기|Quirky evenings out', '알록달록한 거리와 부티크 호텔, 펍이 많은 동네로 중심가까지 걸어갑니다. 늦게까지 시끄럽습니다.|Colourful streets with boutique hotels and pubs, walkable to the centre; lively into the early hours.'),
    a('호브', 'Hove', 'Hove', '조용한 바닷가|Calmer seaside', '브라이턴 서쪽의 차분한 해안 동네로 자체 기차역이 있습니다. 밤 문화는 적습니다.|A calmer seaside area west of Brighton with its own station; little nightlife.'),
  ],
  bristol: [
    a('하버사이드·올드 시티', 'Harbourside & Old City', 'Harbourside, Bristol', '처음 가는 여행에 추천|Best for a first visit', '박물관과 명소, 바와 식당을 걸어서 다니고 교통이 편합니다. 아주 조용하지는 않습니다.|Museums, sights, bars and restaurants on foot with easy transport; not especially quiet.'),
    a('클리프턴', 'Clifton', 'Clifton, Bristol', '조용한 동네·가족 여행|Quieter, for families', '조지 왕조 건물과 카페, 현수교와 동물원이 있는 주거지입니다. 비싸고 밤 문화와 떨어져 있으며 큰 호텔이 적습니다.|Georgian streets, cafés, the Suspension Bridge and the zoo; pricey, away from the nightlife, with few big hotels.'),
    a('스톡스 크로프트', 'Stokes Croft', 'Stokes Croft, Bristol', '거리 예술·저녁 분위기|Street art and nightlife', '거리 예술과 독립 카페, 바가 많고 비교적 저렴합니다. 밤에 시끄러워 조용한 여행에는 맞지 않습니다.|Street art, independent cafés and bars at lower prices; loud at night, not for a quiet break.'),
  ],
  belfast: [
    a('시내 중심', 'City Centre', 'Belfast City Hall', '처음 가는 여행에 추천|Best for a first visit', '시청과 세인트 조지 시장, 쇼핑가를 걸어서 다니고 더블린행 기차역이 가깝습니다. 수요가 많아 비쌀 때가 있습니다.|City Hall, St George’s Market and the shops on foot, near the station for Dublin trains; demand can push prices up.'),
    a('캐서드럴 쿼터', 'Cathedral Quarter', 'Cathedral Quarter, Belfast', '펍과 저녁 분위기|Pubs and evenings out', '자갈길에 펍과 식당, 벽화와 공연장이 모여 있습니다. 저렴한 숙소는 빨리 찹니다.|Cobbled streets of pubs, restaurants, murals and music venues; cheaper rooms sell out fast.'),
    a('퀸스 쿼터', 'Queen’s Quarter', 'Queen’s Quarter, Belfast', '숙박비 절약|Cheaper', '대학가라 저렴한 숙소와 펍이 많고 식물원이 가깝습니다. 시청까지 걸어서 20분쯤입니다.|The university area, with cheaper rooms, pubs and the Botanic Gardens; about 20 minutes on foot to City Hall.'),
  ],
  chania: [
    a('구시가·베네치아 항구', 'Old Town & Venetian Harbour', 'Old Town, Chania', '처음 가는 여행에 추천|Best for a first visit', '항구와 골목에 식당과 바가 모여 있어 차 없이 지내기 좋습니다. 방이 작고 엘리베이터가 없는 곳이 많으며 주차가 안 되고 바 근처는 시끄럽습니다.|Restaurants and bars around the harbour and lanes, easy without a car; rooms are small, many buildings lack lifts, there is no parking and bars can be noisy.'),
    a('네아 호라', 'Nea Chora', 'Nea Chora, Chania', '해변|Beach', '구시가에서 걸어갈 수 있는 해변 동네라 바다 수영에 좋고, 차가 있으면 지내기 편합니다.|A beach area within walking distance of the old town, good for swimming and easier if you have a car.'),
  ],
  heraklion: [
    a('구시가 (베네치아 성벽 안)', 'Old Town (inside the Venetian walls)', 'Lions Square, Heraklion', '차 없이 지내기 좋음|Best without a car', '볼거리와 식당, 바가 대부분 성벽 안에 있고 크노소스 유적도 가깝습니다. 북적이는 도시 분위기이고, 차가 있다면 주차 가능한지 확인해야 합니다.|Most sights, restaurants and bars are inside the walls, and Knossos is close; it feels like a busy city, and drivers should check for parking.'),
  ],
  rhodes: [
    a('로도스 시내 (구시가·신시가)', 'Rhodes Town (Old & New Town)', 'Rhodes Old Town', '처음 가는 여행에 추천|Best for a first visit', '중세 구시가와 볼거리가 걸어서 가깝고 교통이 가장 편해 차 없이 지내기 좋습니다. 관광객이 많고 구시가는 돌길과 계단이 많으며 비싼 편입니다.|The medieval old town and sights on foot, with the best transport, so easy without a car; crowded, and the old town has cobbles, steps and higher prices.'),
    a('린도스', 'Lindos', 'Lindos', '그림 같은 마을|Picture-postcard village', '언덕 위 성채와 해변이 있는 하얀 마을입니다. 시내에서 50km(1시간쯤) 떨어져 있고 여름에 매우 붐비며 계단이 많습니다.|A white village with a hilltop acropolis and beach; about 50 km (an hour) from town, very crowded in summer, with lots of steps.'),
    a('팔리라키', 'Faliraki', 'Faliraki', '해변과 밤 문화|Beach and nightlife', '해변과 클럽, 바가 많은 휴양지입니다. 중심가는 밤에 시끄럽습니다.|A resort of beaches, clubs and bars; the centre is loud at night.'),
  ],
  kalamata: [
    a('구시가·성 아래', 'Old town', 'Kalamata old town', '구시가 분위기|Old-town atmosphere', '성과 시장 골목이 가깝고 버스터미널도 멀지 않습니다.|Close to the castle and market lanes, not far from the bus station.'),
    a('해안가 (나바리누 거리)', 'Seafront (Navarinou)', 'Navarinou Kalamata', '해변|Beach', '해변 앞 호텔과 식당이 모인 곳으로, 시내까지 버스나 택시로 다닙니다.|Beachfront hotels and restaurants, linked to the centre by bus or taxi.'),
  ],
  monemvasia: [
    a('성 안 아랫마을', 'Inside the walls', 'Monemvasia Castle Town', '성 안에서 묵기|Stay inside the walls', '당일 손님이 떠난 저녁과 이른 아침의 성 안이 가장 아름답습니다. 계단이 많고 차가 못 들어갑니다.|The walled town is at its best in the evening and early morning; lots of steps and no cars.'),
    a('예피라', 'Gefyra', 'Gefyra Monemvasia', '편한 접근|Easy access', '둑길 건너 본토 쪽 마을로, 버스가 서고 주차가 쉬우며 값이 싼 편입니다.|The mainland village across the causeway, where the bus stops; easier parking and lower prices.'),
  ],
  kavala: [
    a('파나기아 구시가', 'Panagia old town', 'Panagia Kavala', '처음이라면|First visit', '요새와 항구를 걸어서 다니는 언덕 위 옛 동네입니다. 계단과 언덕이 많습니다.|The old hilltop quarter, walkable to the fortress and harbour; hilly, with steps.'),
    a('항구·시내 중심', 'Harbour & centre', 'Kavala port', '교통이 편한 곳|Convenient', '버스터미널과 타소스행 배 타는 곳이 가깝습니다.|Close to the bus station and the Thasos ferries.'),
  ],
  ioannina: [
    a('성벽 안 구시가', 'Inside the castle walls', 'Ioannina Castle', '처음이라면|First visit', '성채와 호수 선착장이 바로 앞이고 돌집 숙소가 많습니다.|The citadel and the island boats are on the doorstep, with plenty of stone guesthouses.'),
    a('호숫가·시내 중심', 'Lakefront & centre', 'Ioannina lakefront', '교통이 편한 곳|Convenient', '카페와 식당이 모인 호숫가로, 버스터미널까지 걸어서 다닙니다.|The café-lined lakefront, walkable to the bus station.'),
  ],
  kefalonia: [
    a('아르고스톨리', 'Argostoli', 'Argostoli', '교통이 편한 곳|Convenient', '버스와 식당이 가장 많은 섬 중심 도시입니다.|The island capital, with the most buses and restaurants.'),
    a('피스카르도·아소스', 'Fiskardo & Assos', 'Fiskardo', '조용한 항구 마을|Quiet harbour villages', '북쪽의 그림 같은 항구 마을로, 차가 있으면 좋습니다.|The picturesque northern harbour villages; best with a car.'),
  ],
  paros: [
    a('파리키아', 'Parikia', 'Parikia', '교통이 편한 곳|Convenient', '배와 버스가 출발하는 항구 마을입니다.|The port town where boats and buses leave.'),
    a('나우사', 'Naousa', 'Naousa Paros', '분위기|Atmosphere', '식당과 바가 모인 그림 같은 항구로, 숙소값이 높은 편입니다.|The picturesque harbour of restaurants and bars, with higher prices.'),
  ],
  milos: [
    a('아다마스', 'Adamas', 'Adamas Milos', '교통이 편한 곳|Convenient', '배가 들어오는 항구 마을로, 보트 투어와 버스가 출발합니다.|The port village where ferries, boat tours and buses leave.'),
    a('폴로니아', 'Pollonia', 'Pollonia Milos', '조용한 바닷가|Quiet seaside', '북동쪽 어촌 마을로, 사라키니코와 가깝고 차분합니다.|A calm northeastern fishing village, close to Sarakiniko.'),
  ],
  rethymno: [
    a('구시가', 'Old town', 'Rethymno old town', '처음이라면|First visit', '요새와 항구, 식당을 걸어서 다닙니다.|The fortress, harbour and restaurants on foot.'),
    a('동쪽 해변가', 'East beachfront', 'Rethymno beach', '해변|Beach', '구시가 동쪽으로 길게 이어지는 해변 호텔 지구입니다.|The long strip of beach hotels east of the old town.'),
  ],
  'agios-nikolaos': [
    a('호수·항구 주변', 'Lake & harbour', 'Lake Voulismeni', '교통이 편한 곳|Convenient', '식당과 버스터미널이 가까운 시내 중심입니다.|The town centre, close to restaurants and the bus station.'),
    a('엘룬다', 'Elounda', 'Elounda', '리조트|Resorts', '스피날롱가가 가깝고 고급 리조트가 모인 바닷가 마을입니다.|The resort village closest to Spinalonga.'),
  ],
  symi: [
    a('얄로스', 'Gialos', 'Gialos Symi', '처음이라면|First visit', '항구와 식당, 배 타는 곳이 바로 앞입니다.|The harbour, restaurants and ferry quay on the doorstep.'),
    a('호리오', 'Chorio', 'Chorio Symi', '전망과 조용함|Views and quiet', '항구가 내려다보이는 윗마을로, 계단이 많습니다.|The upper village with harbour views; lots of steps.'),
  ],
  kos: [
    a('코스 시내', 'Kos Town', 'Kos Town', '처음이라면|First visit', '성과 유적, 항구를 걸어서 다니고 버스가 가장 많습니다.|The castle, ruins and harbour on foot, with the most buses.'),
    a('카르다메나·키파리시아 해변', 'Kardamena & beach resorts', 'Kardamena', '해변 리조트|Beach resorts', '섬 남쪽 해변 리조트 지구로, 시내까지 버스로 다닙니다.|The southern beach resorts, linked to town by bus.'),
  ],
  patmos: [
    a('스칼라', 'Skala', 'Skala Patmos', '교통이 편한 곳|Convenient', '항구와 식당이 바로 앞이고 호라까지 버스가 다닙니다.|The harbour and restaurants on the doorstep, with buses up to Chora.'),
    a('호라', 'Chora', 'Chora Patmos', '조용한 윗마을|Quiet upper village', '수도원 바로 옆 하얀 마을로, 저녁이 조용합니다.|The white village beside the monastery, quiet in the evening.'),
  ],
  corfu: [
    a('코르푸 시내', 'Corfu Town', 'Corfu Old Town', '처음 가는 여행에 추천|Best for a first visit', '유네스코 구시가와 식당, 명소를 걸어서 다닙니다. 바로 앞에 모래 해변은 없습니다.|The UNESCO old town, restaurants and sights on foot; no sandy beach on the doorstep.'),
    a('팔레오카스트리차', 'Paleokastritsa', 'Paleokastritsa', '해변과 풍경|Coves and scenery', '서해안의 맑은 만과 바다 동굴, 언덕 위 수도원이 있는 곳입니다.|West-coast coves, sea caves and a hilltop monastery.'),
    a('카시오피', 'Kassiopi', 'Kassiopi', '조용한 항구 마을|Quiet harbour village', '북동쪽의 아담한 항구 마을로 잔잔한 해변과 식당이 있습니다. 다소 비싼 편입니다.|A compact north-east harbour village with calm beaches and restaurants; on the pricier side.'),
  ],
  mykonos: [
    a('미코노스 타운 (호라)', 'Mykonos Town (Chora)', 'Mykonos Town', '처음 가는 여행에 추천|Best for a first visit', '리틀 베니스와 풍차, 상점과 밤 문화가 모여 있고 버스 터미널이 있습니다. 붐비고 시끄럽습니다.|Little Venice, the windmills, shops and nightlife, plus the bus terminal; crowded and noisy.'),
    a('오르노스', 'Ornos', 'Ornos, Mykonos', '가족 여행·잔잔한 해변|Families, calm beach', '얕고 잔잔한 해변과 식당이 있습니다. 성수기에는 붐빕니다.|A shallow, calm beach with plenty of places to eat; crowded in peak season.'),
    a('플라티스 얄로스', 'Platis Gialos', 'Platis Gialos, Mykonos', '해변·교통 편리|Beach with good buses', '해변 리조트와 수상 스포츠가 있고 대중교통이 좋습니다. 붐빌 수 있습니다.|Beach resorts and water sports with good public transport; can get busy.'),
  ],
  rotterdam: [
    a('중심가', 'Centrum', 'Rotterdam Centrum', '처음 가는 여행에 추천|Best for a first visit', '마르크트할, 큐브 하우스, 박물관 공원과 중앙역을 걸어서 다닙니다. 번잡하고 숙박비가 비싼 편입니다.|The Markthal, the Cube Houses, Museumpark and Centraal station on foot; busy and often pricier.'),
    a('코프 반 자위트', 'Kop van Zuid', 'Kop van Zuid, Rotterdam', '강변 전망·현대 건축|River views, modern architecture', '에라스뮈스 다리 건너 강변 지구로 스카이라인 전망이 좋고 조용합니다. 중심가까지 다리를 걷거나 지하철을 타야 하고 다소 삭막합니다.|Across the Erasmus Bridge, calm with skyline views; walk the bridge or take the metro to the centre, and it can feel impersonal.'),
    a('델프스하븐', 'Delfshaven', 'Delfshaven, Rotterdam', '옛 운하 거리|Historic canals', '전쟁 폭격을 피한 옛 항구 마을로 운하와 카페가 있습니다. 호텔이 적고 중심가까지 트램으로 15분쯤입니다.|An old harbour that escaped the wartime bombing, with canals and cafés; few hotels, about 15 minutes by tram to the centre.'),
  ],
  'the-hague': [
    a('중심가', 'City Centre (Centrum)', 'Binnenhof, The Hague', '처음 가는 여행에 추천|Best for a first visit', '비넨호프와 마우리츠하위스 미술관, 중앙역이 가까워 다른 도시 당일치기에도 편합니다.|Near the Binnenhof, the Mauritshuis and Central station, handy for day trips to other cities.'),
    a('스헤베닝언', 'Scheveningen', 'Scheveningen', '해변|Beach', '시내 서쪽 몇 km의 해변 지구로 해산물 식당과 수상 스포츠가 있습니다. 구시가와는 트램으로 오갑니다.|The beach district a few kilometres west, with seafood and water sports; take the tram to the centre.'),
  ],
  utrecht: [
    a('구시가', 'Old Town (Oudegracht & Dom)', 'Oudegracht, Utrecht', '처음 가는 여행에 추천|Best for a first visit', '운하와 돔 타워, 식당을 걸어서 다닙니다. 비싸고 주말에 붐빕니다.|The canals, the Dom Tower and restaurants on foot; pricier and crowded at weekends.'),
    a('비테브라우언', 'Wittevrouwen', 'Wittevrouwen, Utrecht', '조용한 현지 분위기|Quiet, local feel', '구시가 동쪽의 조용한 주거지로 중심가까지 걸어서 15분쯤입니다. 호텔이 적습니다.|A calm residential area east of the old town, about 15 minutes on foot to the centre; few hotels.'),
  ],
  maastricht: [
    a('구시가', 'Binnenstad', 'Vrijthof, Maastricht', '처음 가는 여행에 추천|Best for a first visit', '프레이트호프 광장과 마르크트 광장, 상점과 식당을 걸어서 다닙니다. 주말에 시끄럽고 비싼 편입니다.|Vrijthof, the Markt, shops and restaurants on foot; noisy at weekends and pricier.'),
    a('바이크', 'Wyck', 'Wyck, Maastricht', '개성 있는 가게·기차역 근처|Boutiques, near the station', '마스강 동쪽으로 부티크와 카페, 식당이 많고 중앙역이 가깝습니다. 큰 호텔은 적습니다.|East of the Maas with boutiques, cafés and restaurants, near the main station; few large hotels.'),
    a('예커 지구', 'Jekerkwartier', 'Jekerkwartier, Maastricht', '조용한 옛 동네|Quiet and historic', '옛 집과 녹지가 있는 조용한 동네로 중심가가 가깝습니다. 식당과 숙소가 적습니다.|Quiet streets of old houses and greenery close to the centre; fewer places to eat and stay.'),
  ],
  funchal: [
    a('구시가·대성당 주변', 'Old Town & Sé', 'Zona Velha, Funchal', '처음 가는 여행에 추천|Best for a first visit', '시장과 카페, 식당이 가깝고 섬 투어 대부분이 이곳에서 출발합니다. 길이 가파르고 주차가 어려우며 해변은 없습니다.|Markets, cafés and restaurants nearby, and most island tours leave from here; steep streets, hard parking, no beach.'),
    a('리도', 'Lido', 'Lido, Funchal', '수영장 있는 호텔·바다 수영|Pool hotels and sea swimming', '서쪽 해안의 호텔 지구로 바다 수영장과 산책로가 있습니다. 관광지 분위기가 강하고 구시가에서 몇 km 떨어져 있습니다.|The hotel strip on the west side with seawater pools and a promenade; very touristy and a few kilometres from the old town.'),
  ],
  coimbra: [
    a('바이샤 (아랫동네)', 'Baixa (downtown)', 'Baixa, Coimbra', '처음 가는 여행에 추천|Best for a first visit', '평지라 걷기 편하고 식당·상점과 기차역(코임브라-A)이 가깝습니다. 거리가 다소 낡았고 조용하지는 않습니다.|Flat and walkable, with places to eat, shops and Coimbra-A station nearby; streets look worn and it is not very quiet.'),
    a('알타 (윗동네)', 'Alta (upper town)', 'Alta, Coimbra', '대학가의 옛 분위기|Old university quarter', '대학과 소피아 거리가 있는 언덕 위 옛 시가지입니다. 가파르고 주차가 어려우며 학기 중에는 밤에 시끄러울 수 있습니다.|The hilltop old town around the university and Rua da Sofia; steep, hard to park, and can be noisy at night in term time.'),
    a('산타 클라라', 'Santa Clara', 'Santa Clara, Coimbra', '조용한 강 건너편|Quiet across the river', '몬데구강 건너편이라 구시가 전망이 좋고 주차가 쉽습니다. 호텔이 적고 중심가와 떨어져 있습니다.|Across the Mondego with views of the old town and easier parking; fewer hotels and further from the centre.'),
  ],
  faro: [
    a('구시가', 'Old Town (Cidade Velha)', 'Cidade Velha, Faro', '처음 가는 여행에 추천|Best for a first visit', '성벽 안 옛 시가지라 대성당과 성당들을 걸어서 다닙니다.|The walled old town, with the cathedral and churches on foot.'),
    a('마리나 주변', 'Marina', 'Marina de Faro', '보트 투어·저녁 분위기|Boat trips and evenings out', '구시가 바로 옆 항구로 리아 포르모자 섬 투어 배가 떠나고 식당이 많습니다. 붐비는 편입니다.|The harbour next to the old town, where boats leave for the Ria Formosa islands, with plenty of restaurants; busy.'),
    a('파루 해변', 'Faro Beach (Praia de Faro)', 'Praia de Faro', '해변 휴양|Beach stay', '섬의 모래 해변으로 다리로 이어집니다. 숙소가 적고 구시가까지 버스로 20분쯤입니다.|The sandy island beach, reached by a bridge; few places to stay, about 20 minutes by bus to the old town.'),
  ],
  brasov: [
    a('구시가', 'Old Town', 'Piața Sfatului, Brașov', '처음 가는 여행에 추천|Best for a first visit', '흑색 교회와 시청 광장이 걸어서 가깝습니다. 가장 비싸고 성수기에 붐비며, 기차역은 북쪽으로 3km쯤 떨어져 있습니다.|The Black Church and Council Square on foot; the priciest area and busy in season, and the station is about 3 km north.'),
  ],
  zadar: [
    a('구시가', 'Old Town', 'Old Town, Zadar', '처음 가는 여행에 추천|Best for a first visit', '로마 광장과 바다 오르간, 식당을 걸어서 다닙니다. 주말 밤에 시끄럽고 주차장이 있는 숙소가 드물며 저렴한 곳이 적습니다.|The Roman Forum, the Sea Organ and restaurants on foot; loud on weekend nights, few places with parking and few bargains.'),
    a('보리크', 'Borik', 'Borik, Zadar', '가족 여행·모래 해변|Families, sandy beach', '크로아티아에서 드문 모래 해변과 리조트가 있습니다. 구시가에서 북쪽으로 4km쯤이고 여름에 붐빕니다.|A rare sandy beach for Croatia, with resorts; about 4 km north of the old town and busy in summer.'),
  ],
  pula: [
    a('구시가·아레나 주변', 'Old town & Arena', 'Pula Arena', '처음이라면|First visit', '아레나와 포럼, 버스터미널을 걸어서 다닙니다.|The Arena, the Forum and the bus station are all walkable.'),
    a('베루델라', 'Verudela', 'Verudela Pula', '해변·리조트|Beaches and resorts', '시내 남쪽 반도의 해변 호텔 지구로, 시내까지 버스로 다닙니다.|The beach-hotel peninsula south of town, linked to the centre by bus.'),
  ],
  porec: [
    a('구시가', 'Old town', 'Poreč old town', '처음이라면|First visit', '반도 위 구시가에 묵으면 대성당과 항구를 걸어서 다닙니다.|Stay on the peninsula to walk to the basilica and the harbour.'),
    a('플라바 라구나·젤레나 라구나', 'Plava & Zelena Laguna', 'Zelena Laguna Poreč', '해변 리조트|Beach resorts', '시내 남쪽 해변 리조트 지구로, 여름엔 꼬마 기차와 배가 구시가를 잇습니다.|The beach-resort strip south of town, linked to the old town by a road train and boats in summer.'),
  ],
  hvar: [
    a('흐바르 타운', 'Hvar Town', 'Hvar Town', '처음 가는 여행에 추천|Best for a first visit', '밤 문화가 활발하고 파클레니 섬 배편이 있어 차 없이 지내기 좋습니다. 여름에 가장 붐비고 비쌉니다.|Lively nightlife and boats to the Pakleni Islands, easy without a car; the busiest and priciest place in summer.'),
    a('스타리 그라드', 'Stari Grad', 'Stari Grad, Hvar', '조용한 옛 항구|Quiet historic harbour', '유네스코 평원 옆의 조용한 옛 항구 마을입니다. 밤 문화가 적고 흐바르 타운까지는 버스로만 오갑니다.|A calm old harbour town by the UNESCO-listed plain; little nightlife, and only a bus to Hvar Town.'),
    a('옐사', 'Jelsa', 'Jelsa, Hvar', '느긋한 항구 마을|Relaxed harbour town', '북쪽 해안의 항구 마을로 식당과 산책길이 있습니다. 흐바르 타운까지 차로 30분쯤이고 비수기에는 교통이 적습니다.|A north-coast harbour town with restaurants and a promenade; about 30 minutes’ drive from Hvar Town, with little transport off-season.'),
  ],
  izmir: [
    a('알산자크', 'Alsancak', 'Alsancak, İzmir', '바닷가 산책로와 저녁 분위기|Seafront and evenings out', '코르돈 해안 산책로 옆으로 카페와 바, 상점이 많습니다.|Next to the Kordon seafront promenade, with cafés, bars and shops.'),
    a('코나크', 'Konak', 'Konak, İzmir', '옛 시가지와 시장|Old town and bazaar', '시계탑 광장과 케메랄트 시장, 아고라 유적이 가깝습니다. 알산자크보다 전통적인 분위기입니다.|Near the clock tower square, the Kemeraltı bazaar and the Agora; more traditional than Alsancak.'),
  ],
  goreme: [
    a('괴레메', 'Göreme', 'Göreme', '처음 가는 여행에 추천|Best for a first visit', '투어 출발지와 식당이 모여 있고 야외 박물관·계곡까지 걸어갑니다. 성수기에 가장 붐비고 비싸며 새벽 열기구 소리가 들립니다.|Tours, restaurants and walks to the Open Air Museum and valleys; busiest and priciest in season, with early balloon noise.'),
    a('우치히사르', 'Uçhisar', 'Uçhisar', '조용한 전망|Quiet with views', '바위 성채 아래 마을로 계곡 전망과 일몰이 좋습니다. 언덕이 가파르고 식당이 적으며 비싼 편입니다.|A village below the rock castle with valley and sunset views; steep, with fewer restaurants and higher prices.'),
    a('위르귑', 'Ürgüp', 'Ürgüp', '고급 호텔과 와인|Upscale hotels and wine', '큰 마을이라 고급 호텔과 식당, 와이너리가 있습니다. 열기구 전망과 일부 명소는 차로 이동해야 합니다.|A proper town with upscale hotels, restaurants and wineries; balloon views and some sights need transport.'),
  ],
  skopje: [
    a('시내 중심', 'City Centre (Macedonia Square)', 'Macedonia Square, Skopje', '처음 가는 여행에 추천|Best for a first visit', '마케도니아 광장과 돌다리, 강변 산책로, 구 바자르까지 걸어서 다닙니다. 관광객이 많아 일찍 예약하는 편이 좋습니다.|Macedonia Square, the Stone Bridge, the river promenade and the Old Bazaar on foot; busy, so book early.'),
  ],
  ohrid: [
    a('구시가 (바로시)', 'Old Town (Varosh)', 'Varosh, Ohrid', '옛 골목과 호수 전망|Old lanes and lake views', '성채와 성 요한 카네오 교회까지 걸어가는 언덕 위 옛 동네입니다. 길이 가파르고 차가 들어가기 어려우며 성수기에 붐빕니다.|The hillside old quarter, walking distance to the fortress and St John at Kaneo; steep, hard for cars and busy in peak season.'),
    a('시내 중심', 'Centre (New Town)', 'Ohrid centre', '평지·식당과 교통|Flat, food and transport', '상점과 식당, 버스가 가까운 평지입니다. 옛 분위기는 덜하고 여름에는 시끄러울 수 있습니다.|Flat streets near shops, restaurants and buses; less historic charm, and noisy in summer.'),
    a('라가딘', 'Lagadin', 'Lagadin', '호숫가 휴양·가족 여행|Lakeside resorts, families', '시내 남쪽 8km쯤의 호숫가로 수영장 있는 리조트가 많습니다. 시내까지 차나 버스를 타야 하고 식당이 적습니다.|About 8 km south on the lake, with resort hotels and pools; take a car or bus to town, and few places to eat.'),
  ],
  plovdiv: [
    a('구시가', 'Old Town', 'Old Town, Plovdiv', '처음 가는 여행에 추천|Best for a first visit', '로마 유적과 19세기 저택, 자갈길을 걸어서 둘러봅니다. 다른 곳보다 비쌉니다.|Roman ruins, 19th-century mansions and cobbled streets on foot; pricier than elsewhere.'),
    a('카파나', 'Kapana', 'Kapana, Plovdiv', '카페와 저녁 분위기|Cafés and evenings out', '예술가 골목에 카페와 갤러리, 바가 모여 있고 중심 거리에서 몇 분입니다.|The artists’ quarter of cafés, galleries and bars, a few minutes from the main street.'),
  ],
  'luxembourg-city': [
    a('빌오트 (구시가)', 'Ville Haute (Old Town)', 'Ville Haute, Luxembourg', '처음 가는 여행에 추천|Best for a first visit', '유네스코 옛 시가지라 명소를 걸어서 다닙니다. 대부분 보행자 거리이고 비탈이 있으며 비쌉니다.|The UNESCO-listed old town with the sights on foot; mostly pedestrian, hilly in places and pricey.'),
    a('가르 (역 주변)', 'Gare (station area)', 'Luxembourg Gare', '기차·가성비|Trains and value', '중앙역 주변이라 당일치기와 교통이 편하고 호텔값이 비교적 괜찮습니다. 구시가까지 걸어서 20분쯤이고 소매치기를 조심해야 합니다.|Around the main station, handy for day trips with better-value hotels; about 20 minutes on foot to the old town, and watch for pickpockets.'),
  ],
  galway: [
    a('시내 중심·라틴 쿼터', 'City Centre & Latin Quarter', 'Latin Quarter, Galway', '처음 가는 여행에 추천|Best for a first visit', '펍과 음악, 식당이 모여 있고 에어 광장과 역이 가깝습니다. 늘 붐비고 숙소가 빨리 찹니다.|Pubs, live music and restaurants, near Eyre Square and the stations; always busy, and rooms sell out.'),
    a('솔트힐', 'Salthill', 'Salthill, Galway', '바닷가·가족 여행|Seaside, families', '골웨이만의 해변 산책로가 있는 조용한 동네입니다. 시내까지 걸어서 20분쯤이고 여름에 붐빕니다.|A calmer seaside area with a promenade on Galway Bay; about 20 minutes’ walk to town and busy in summer.'),
  ],
  doolin: [
    a('피셔 스트리트 주변', 'Around Fisher Street', 'Fisher Street, Doolin', '펍·부두 가까이|Near pubs and the pier', '마을이 띄엄띄엄 흩어져 있어 펍과 버스 정류장 가까이 고르는 편이 좋습니다. 여름엔 일찍 찹니다.|The village is spread out, so stay near the pubs and the bus stop; summer books up early.'),
  ],
  cork: [
    a('시내 중심', 'City Centre', 'St Patrick’s Street, Cork', '처음 가는 여행에 추천|Best for a first visit', '명소와 식당, 펍을 걸어서 다닙니다. 가장 번잡한 곳입니다.|The sights, restaurants and pubs on foot; the busiest part of town.'),
    a('빅토리안 쿼터', 'Victorian Quarter', 'Victorian Quarter, Cork', '기차역 근처·저녁 분위기|Near the station, lively', '강 북쪽의 알록달록한 동네로 켄트역과 버스 정류장이 가깝고 호스텔이 있습니다.|A colourful area on the north bank near Kent station and the buses, with hostels.'),
  ],
  tromso: [
    a('항구·시내 중심', 'Harbour & town centre', 'Tromsø harbour', '처음 가는 여행에 추천|Best for a first visit', '작은 도심이라 상점과 식당, 오로라·고래 투어 집결지를 걸어서 다닙니다. 항구 쪽은 가장 비싸고, 도시 불빛 때문에 오로라는 투어로 나가서 보는 편이 낫습니다.|A compact centre with shops, restaurants and tour pick-ups on foot; the harbour is the priciest, and city lights mean auroras are better seen on a tour.'),
  ],
  fredrikstad: [
    a('감레뷔엔', 'Gamlebyen', 'Gamlebyen Fredrikstad', '분위기|Atmosphere', '요새 마을 안에서 묵으면 저녁 성벽 산책이 좋습니다. 숙소가 적습니다.|Staying inside the fortress town means evening walks on the ramparts; few places to stay.'),
    a('시내 중심', 'Town centre', 'Fredrikstad sentrum', '교통이 편한 곳|Convenient', '기차역과 식당이 가깝고 나룻배로 감레뷔엔에 갑니다.|Close to the station and restaurants, with the ferry over to Gamlebyen.'),
  ],
  lillehammer: [
    a('시내 중심', 'Town centre', 'Lillehammer sentrum', '처음이라면|First visit', '역과 스토르가타 거리, 식당이 모두 가깝습니다.|Close to the station, Storgata and restaurants.'),
    a('하프옐', 'Hafjell', 'Hafjell', '스키|Skiing', '시내 북쪽 약 15km의 스키 리조트 마을입니다.|The ski-resort village about 15 km north of town.'),
  ],
  kristiansand: [
    a('시내 중심 (크바드라투렌)', 'Kvadraturen', 'Kvadraturen Kristiansand', '처음이라면|First visit', '포세뷔엔과 부두, 기차역을 걸어서 다닙니다.|Posebyen, the quay and the station are all walkable.'),
    a('해변가', 'Beachfront', 'Bystranda Kristiansand', '해변|Beach', '시내 해변 비스트란다 앞으로, 여름에 좋습니다.|By the town beach, Bystranda—good in summer.'),
  ],
  voss: [
    a('역 주변 시내', 'Town centre', 'Voss sentrum', '교통이 편한 곳|Convenient', '기차역과 곤돌라, 호수가 모두 가깝습니다.|The station, the gondola and the lake are all close.'),
    a('미르크달렌', 'Myrkdalen', 'Myrkdalen', '스키|Skiing', '보스 북쪽 산속의 스키 리조트 마을입니다.|The ski-resort village in the mountains north of Voss.'),
  ],
  odda: [
    a('오다 시내', 'Odda', 'Odda sentrum', '교통이 편한 곳|Convenient', '버스터미널과 상점이 모인 마을 중심입니다.|The village centre, with the bus station and shops.'),
    a('티세달', 'Tyssedal', 'Tyssedal', '트롤퉁가 가까이|Close to Trolltunga', '트롤퉁가 들머리로 가는 길목 마을로, 이른 출발에 편합니다.|The village on the way to the Trolltunga trailhead, handy for an early start.'),
  ],
  geiranger: [
    a('예이랑에르 마을', 'Geiranger village', 'Geiranger', '피오르 마을|Fjord village', '피오르 바로 앞이라 아침저녁 풍경이 좋습니다. 숙소가 적고 여름엔 일찍 찹니다.|Right on the fjord, lovely morning and evening; few places, which fill early in summer.'),
    a('올레순에서 다녀오기', 'Base in Ålesund', 'Ålesund', '거점에서 다녀오기|Day trip from a base', '여름엔 버스와 투어로 하루에 다녀옵니다. 편도 약 3시간입니다.|In summer, buses and tours make it a long day trip—about 3 hours each way.'),
  ],
  roros: [
    a('구시가', 'Old town', 'Røros sentrum', '처음이라면|First visit', '목조 가옥 거리 안에 묵어 아침저녁 풍경을 봅니다.|Stay among the wooden streets to see them morning and evening.'),
    a('역 주변', 'By the station', 'Røros stasjon', '교통이 편한 곳|Convenient', '기차역 바로 앞이며 구시가까지 걸어서 몇 분입니다.|Right by the station, a few minutes’ walk from the old town.'),
  ],
  bodo: [
    a('시내 중심', 'Town centre', 'Bodø sentrum', '처음이라면|First visit', '항구와 기차역, 페리 터미널이 모두 걸어서 갈 거리입니다.|The harbour, the station and the ferry terminal are all walkable.'),
    a('살트스트라우멘', 'Saltstraumen', 'Saltstraumen', '자연|Nature', '해협 옆 숙소에서 조류와 오로라를 봅니다. 차가 있으면 좋습니다.|Lodges beside the strait for the current and the aurora; best with a car.'),
  ],
  lofoten: [
    a('스볼베르', 'Svolvær', 'Svolvær', '교통이 편한 곳|Convenient', '공항과 배, 식당이 가장 많은 중심 마을입니다.|The main town, with the airport, boats and most restaurants.'),
    a('레이네·함뇌위', 'Reine & Hamnøy', 'Reine', '풍경|Scenery', '붉은 어부 오두막(로르부)에서 묵는 서쪽 마을입니다.|The western villages, where you sleep in red fishermen’s cabins (rorbuer).'),
  ],
  honningsvag: [
    a('호닝스보그', 'Honningsvåg', 'Honningsvåg', '교통이 편한 곳|Convenient', '항구와 버스, 식당이 모인 마을입니다.|The town with the harbour, buses and restaurants.'),
    a('예스베르', 'Gjesvær', 'Gjesvær', '자연|Nature', '바닷새 투어가 출발하는 작은 어촌입니다. 차가 필요합니다.|The small fishing village where bird safaris start; a car is needed.'),
  ],
  malmo: [
    a('구시가 (감라 스타덴)', 'Gamla Staden (Old Town)', 'Gamla Staden, Malmö', '처음 가는 여행에 추천|Best for a first visit', '광장과 명소, 식당을 걸어서 다니고 중앙역이 가깝습니다. 중심 광장 주변은 붐빕니다.|The squares, sights and restaurants on foot, near the central station; the main square is busy.'),
    a('베스트라 함넨', 'Västra Hamnen (Western Harbour)', 'Västra Hamnen, Malmö', '바닷가 현대 지구|Modern waterfront', '공원과 바다 수영장이 있는 새 지구로 조용합니다. 구시가까지 걸어서 30분쯤이고 옛 분위기는 없습니다.|A new district with parks and sea swimming, calm and residential; about 30 minutes’ walk to the old town, with no historic feel.'),
  ],
  aarhus: [
    a('시내 중심', 'City Centre (Aarhus C)', 'Aarhus C', '처음 가는 여행에 추천|Best for a first visit', '명소와 상점, 기차역을 걸어서 다니고 호텔이 가장 많습니다. 주차비가 비쌉니다.|The sights, shops and station on foot, with the most hotels; parking is expensive.'),
    a('라틴 지구', 'Latin Quarter', 'Latinerkvarteret, Aarhus', '카페와 옛 골목|Cafés and old streets', '가장 오래된 동네로 카페와 식당, 바가 많아 활기찹니다.|The oldest part of town, lively with cafés, restaurants and bars.'),
  ],
  lausanne: [
    a('중심가·구시가', 'Centre & Old Town (La Cité)', 'La Cité, Lausanne', '처음 가는 여행에 추천|Best for a first visit', '대성당과 박물관, 옛 골목과 카페를 걸어서 다닙니다. 가파른 언덕이라 오르막이 많습니다.|The cathedral, museums, old lanes and cafés on foot; it sits on a steep hill, so expect climbing.'),
    a('우시', 'Ouchy', 'Ouchy, Lausanne', '호숫가 휴식|Lakeside', '레만호 변의 공원과 올림픽 박물관이 있는 동네입니다. 구시가까지는 지하철로 올라갑니다.|Lakeside parks and the Olympic Museum by Lake Geneva; take the metro up to the old town.'),
  ],
  'cinque-terre': [
    a('몬테로소 알 마레', 'Monterosso al Mare', 'Monterosso al Mare', '해변·짐 많을 때|Beach, easier with luggage', '다섯 마을 중 가장 크고 모래 해변과 숙소, 교통편이 가장 많습니다. 성수기에 붐빕니다.|The largest village, with a sandy beach and the most rooms and transport; crowded in peak season.'),
    a('베르나차', 'Vernazza', 'Vernazza', '그림 같은 항구|Picture-perfect harbour', '다섯 마을 가운데쯤이라 사진·하이킹 거점으로 좋습니다. 숙소가 적고 비쌉니다.|Central among the villages, a good base for photos and hikes; few rooms and higher prices.'),
    a('마나롤라', 'Manarola', 'Manarola', '노을과 산책|Sunsets and walks', '노을 전망과 바다 수영, 하이킹 출발점으로 인기입니다. 숙소가 적고 차가 들어가지 못합니다.|Popular for sunsets, sea swimming and hikes; few rooms and no car access.'),
    a('라스페치아', 'La Spezia', 'La Spezia', '숙박비 절약·교통 거점|Cheaper, transport hub', '항구 도시라 숙소가 많고 리오마조레까지 기차로 10분이 안 됩니다. 마을 분위기는 없고 매번 기차나 배를 타야 합니다.|A port city with plenty of rooms, under ten minutes by train to Riomaggiore; no village feel, and you ride the train or boat every day.'),
  ],
  como: [
    a('코모 시내', 'Como town', 'Como centro', '기차 접근·숙박비 절약|Trains and lower prices', '밀라노에서 기차로 오기 쉽고 식당과 밤 문화가 있습니다. 호수 남쪽 끝이라 벨라조 등 주요 명소까지 배로 1~2시간 걸립니다.|Easy by train from Milan, with restaurants and nightlife; at the southern tip, so Bellagio and the main sights are one to two hours by boat.'),
    a('벨라조', 'Bellagio', 'Bellagio', '처음 가는 호수 여행|Classic first visit', '호수 한가운데라 배로 다른 마을에 가기 좋습니다. 작고 언덕이 많아 빨리 차며 최소 숙박일이 있는 곳이 많습니다.|In the middle of the lake for easy ferries; small and hilly, fills up fast, and many hotels have minimum stays.'),
    a('바렌나', 'Varenna', 'Varenna', '조용하고 로맨틱|Quiet and romantic', '작은 마을이라 한적하고 기차역이 있습니다. 호텔이 매우 적습니다.|A small, peaceful village with a train station; very few hotels.'),
  ],
  arezzo: [
    a('구시가', 'Old town', 'Arezzo centro storico', '처음 가는 여행에 추천|Best for a first visit', '광장과 성당들이 걸어서 닿고 기차역까지 걸어서 약 10분입니다.|The squares and churches on foot, about 10 min’s walk from the station.'),
  ],
  siena: [
    a('성벽 안 역사 지구', 'Historic centre (inside the walls)', 'Piazza del Campo, Siena', '처음 가는 여행에 추천|Best for a first visit', '캄포 광장과 대성당을 걸어서 다니고 아침·저녁이 한적합니다. 낮에는 붐비고 차량 통행 제한(ZTL)이 있으며 비싸고 빨리 찹니다.|Piazza del Campo and the cathedral on foot, with quiet mornings and evenings; crowded by day, inside the ZTL, pricier and books up fast.'),
    a('성벽 밖 역 주변', 'Outside the walls, near the station', 'Siena railway station', '주차·기차·가성비|Parking, trains and value', '숙소가 넓고 저렴하며 주차가 쉽고 기차역이 가깝습니다. 구시가까지 걸어서 15~20분이거나 에스컬레이터로 올라갑니다.|Roomier, cheaper places with easier parking, near the station; 15–20 minutes on foot or the escalators up to the old town.'),
  ],
  pisa: [
    a('산타 마리아 (역사 지구)', 'Santa Maria (historic centre)', 'Piazza dei Miracoli, Pisa', '처음 가는 여행에 추천|Best for a first visit', '사탑과 대성당, 세례당이 가깝습니다. 관광객이 많고 가장 비쌉니다.|Near the Leaning Tower, the cathedral and the baptistery; touristy and the priciest area.'),
    a('산 프란체스코', 'San Francesco', 'San Francesco, Pisa', '대학가·저녁 분위기|University area, evenings', '교회와 광장, 바가 많은 대학가로 사탑까지 걸어서 10분쯤입니다.|A university quarter of churches, squares and bars, about ten minutes on foot to the tower.'),
    a('산탄토니오', 'Sant’Antonio', 'Sant’Antonio, Pisa', '기차역·공항 근처|Near the station and airport', '아르노강 남쪽이라 중앙역과 공항이 가까워 당일치기에 좋습니다. 사탑까지 걸어서 20분쯤입니다.|South of the Arno, close to the main station and airport for day trips; about 20 minutes’ walk to the tower.'),
  ],
  lipari: [
    a('리파리 시내', 'Lipari town', 'Lipari', '처음 가는 여행에 추천|Best for a first visit', '배가 닿는 마리나 룽가와 마리나 코르타 사이로, 섬 투어 배와 식당이 모두 걸어서 닿습니다.|Between the Marina Lunga and Marina Corta harbours, with island boats and restaurants on foot.'),
  ],
  tivoli: [
    a('티볼리에서 묵기', 'In Tivoli', 'Tivoli', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('로마에서 다녀오기', 'Base in Rome', 'Roma', '거점에서 다녀오기|Day trip from a base', '기차나 버스로 약 1시간입니다.|About 1 hr by train or bus.'),
  ],
  'civita-di-bagnoregio': [
    a('치비타에서 묵기', 'In Civita', 'Civita di Bagnoregio', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('오르비에토에서 다녀오기', 'Base in Orvieto', 'Orvieto', '거점에서 다녀오기|Day trip from a base', '버스로 약 50분입니다.|About 50 min by bus.'),
  ],
  bellagio: [
    a('벨라조에서 묵기', 'In Bellagio', 'Bellagio', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('코모에서 다녀오기', 'Base in Como', 'Como', '거점에서 다녀오기|Day trip from a base', '쾌속선으로 약 45분입니다.|About 45 min by fast boat.'),
  ],
  'riva-del-garda': [
    a('호숫가 구시가', 'Lakeside old town', 'Riva del Garda', '처음 가는 여행에 추천|Best for a first visit', '아포날레 탑 주변으로, 선착장·호숫가 산책로·식당이 모두 가깝습니다.|Around the Torre Apponale, close to the boats, the promenade and restaurants.'),
  ],
  udine: [
    a('구시가', 'Old town', 'Udine', '처음 가는 여행에 추천|Best for a first visit', '리베르타 광장과 마테오티 광장 주변으로, 성과 식당이 걸어서 닿습니다.|Around Piazza della Libertà and Piazza Matteotti, with the castle and restaurants on foot.'),
  ],
  volterra: [
    a('볼테라에서 묵기', 'In Volterra', 'Volterra', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('산지미냐노에서 다녀오기', 'Base in San Gimignano', 'San Gimignano', '거점에서 다녀오기|Day trip from a base', '버스를 갈아타 약 1시간 30분입니다.|About 1 hr 30 by bus with a change.'),
  ],
  montalcino: [
    a('몬탈치노에서 묵기', 'In Montalcino', 'Montalcino', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('시에나에서 다녀오기', 'Base in Siena', 'Siena', '거점에서 다녀오기|Day trip from a base', '버스로 약 1시간 15분입니다.|About 1 hr 15 by bus.'),
  ],
  pienza: [
    a('피엔차에서 묵기', 'In Pienza', 'Pienza', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('몬테풀차노에서 다녀오기', 'Base in Montepulciano', 'Montepulciano', '거점에서 다녀오기|Day trip from a base', '버스로 약 25분입니다.|About 25 min by bus.'),
  ],
  caserta: [
    a('카세르타에서 묵기', 'In Caserta', 'Caserta', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('나폴리에서 다녀오기', 'Base in Naples', 'Napoli', '거점에서 다녀오기|Day trip from a base', '기차로 약 40분입니다.|About 40 min by train.'),
  ],
  paestum: [
    a('파에스툼에서 묵기', 'In Paestum', 'Paestum', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('나폴리에서 다녀오기', 'Base in Naples', 'Napoli', '거점에서 다녀오기|Day trip from a base', '지역 열차로 약 1시간 10~20분입니다.|About 1 hr 10–20 by regional train.'),
  ],
  otranto: [
    a('오트란토에서 묵기', 'In Otranto', 'Otranto', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('레체에서 다녀오기', 'Base in Lecce', 'Lecce', '거점에서 다녀오기|Day trip from a base', '기차로 약 1시간 10분입니다.|About 1 hr 10 by train.'),
  ],
  erice: [
    a('에리체에서 묵기', 'In Erice', 'Erice', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('트라파니에서 다녀오기', 'Base in Trapani', 'Trapani', '거점에서 다녀오기|Day trip from a base', '케이블카로 약 10분입니다.|About 10 min by cable car.'),
  ],
  noto: [
    a('노토에서 묵기', 'In Noto', 'Noto', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('시라쿠사에서 다녀오기', 'Base in Siracusa', 'Siracusa', '거점에서 다녀오기|Day trip from a base', '기차나 버스로 약 35~50분입니다.|About 35–50 min by train or bus.'),
  ],
  modica: [
    a('모디카에서 묵기', 'In Modica', 'Modica', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('시라쿠사에서 다녀오기', 'Base in Siracusa', 'Siracusa', '거점에서 다녀오기|Day trip from a base', '버스로 약 1시간 30분입니다.|About 1 hr 30 by bus.'),
  ],
  viterbo: [
    a('구시가', 'Old town', 'Viterbo', '처음 가는 여행에 추천|Best for a first visit', '산 로렌초 광장과 플레비시토 광장 사이로, 교황 궁전과 산 펠레그리노가 걸어서 닿습니다.|Between Piazza San Lorenzo and Piazza del Plebiscito, with the papal palace and San Pellegrino on foot.'),
  ],
  alba: [
    a('구시가', 'Old town', 'Alba', '처음 가는 여행에 추천|Best for a first visit', '리소르지멘토 광장 주변으로, 식당과 와인 바가 걸어서 닿습니다.|Around Piazza Risorgimento, with restaurants and wine bars on foot.'),
  ],
  'bassano-del-grappa': [
    a('바사노에서 묵기', 'In Bassano', 'Bassano del Grappa', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('파도바에서 다녀오기', 'Base in Padua', 'Padova', '거점에서 다녀오기|Day trip from a base', '기차로 약 1시간입니다.|About 1 hr by train.'),
  ],
  aquileia: [
    a('아퀼레이아에서 묵기', 'In Aquileia', 'Aquileia', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('우디네에서 다녀오기', 'Base in Udine', 'Udine', '거점에서 다녀오기|Day trip from a base', '버스로 약 1시간입니다.|About 1 hr by bus.'),
  ],
  rimini: [
    a('마리나 첸트로', 'Marina Centro', 'Marina Centro Rimini', '처음 가는 여행에 추천|Best for a first visit', '역에서 해변 쪽 동네로, 해변과 구시가가 모두 걸어서 닿습니다.|The district between the station and the beach, with both the sea and the old town on foot.'),
    a('구시가', 'Old town', 'Centro storico Rimini', '조용한 숙소|For a quieter stay', '로마 유적과 식당 사이의 조용한 동네입니다.|A quieter area among the Roman monuments and restaurants.'),
  ],
  'ascoli-piceno': [
    a('구시가', 'Old town', 'Ascoli Piceno', '처음 가는 여행에 추천|Best for a first visit', '포폴로 광장 주변으로, 볼거리와 식당이 모두 걸어서 닿습니다.|Around the Piazza del Popolo, with sights and restaurants on foot.'),
  ],
  loreto: [
    a('로레토에서 묵기', 'In Loreto', 'Loreto', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('리미니에서 다녀오기', 'Base in Rimini', 'Rimini', '거점에서 다녀오기|Day trip from a base', '기차로 약 1시간 30분입니다.|About 1 hr 30 by train.'),
  ],
  'l-aquila': [
    a('구시가', 'Old town', 'L\'Aquila', '처음 가는 여행에 추천|Best for a first visit', '코르소 비토리오 에마누엘레 주변으로, 복원된 광장과 식당이 걸어서 닿습니다.|Around Corso Vittorio Emanuele, with the restored squares and restaurants on foot.'),
  ],
  sulmona: [
    a('술모나에서 묵기', 'In Sulmona', 'Sulmona', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('라퀼라에서 다녀오기', 'Base in L’Aquila', 'L\'Aquila', '거점에서 다녀오기|Day trip from a base', '기차로 약 1시간 10분입니다.|About 1 hr 10 by train.'),
  ],
  termoli: [
    a('구시가와 해변', 'Old town & beach', 'Termoli', '처음 가는 여행에 추천|Best for a first visit', '성벽 마을과 역 사이로, 항구와 해변이 걸어서 닿습니다.|Between the walled quarter and the station, with the harbour and beach on foot.'),
  ],
  maratea: [
    a('항구와 구시가', 'Harbour & old village', 'Maratea', '처음 가는 여행에 추천|Best for a first visit', '항구 쪽은 바다와 식당이, 구시가 쪽은 조용한 골목이 가깝습니다.|Stay by the harbour for the sea and restaurants, or in the old village for quiet lanes.'),
  ],
  'reggio-calabria': [
    a('해안 산책로 주변', 'Around the seafront', 'Reggio Calabria', '처음 가는 여행에 추천|Best for a first visit', '팔코마타 산책로와 가리발디 거리 사이로, 박물관과 식당이 걸어서 닿습니다.|Between the Lungomare and Corso Garibaldi, with the museum and restaurants on foot.'),
  ],
  scilla: [
    a('실라에서 묵기', 'In Scilla', 'Scilla', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('레조칼라브리아에서 다녀오기', 'Base in Reggio Calabria', 'Reggio Calabria', '거점에서 다녀오기|Day trip from a base', '기차로 약 25분입니다.|About 25 min by train.'),
  ],
  bosa: [
    a('보사에서 묵기', 'In Bosa', 'Bosa', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('알게로에서 다녀오기', 'Base in Alghero', 'Alghero', '거점에서 다녀오기|Day trip from a base', '버스로 약 1시간 15분이고, 해안 도로를 차로 가면 경치가 좋습니다.|About 1 hr 15 by bus; the coast road is a scenic drive.'),
  ],
  taormina: [
    a('역사 지구', 'Historic centre', 'Corso Umberto, Taormina', '처음 가는 여행에 추천|Best for a first visit', '움베르토 거리와 그리스 극장, 카페를 걸어서 다닙니다. 호텔보다 B&B가 많고 가장 비쌉니다.|Corso Umberto, the Greek theatre and cafés on foot; more B&Bs than hotels, and the priciest area.'),
    a('마차로 만', 'Mazzarò Bay', 'Mazzarò, Taormina', '해변과 바다 전망|Beach and sea views', '언덕 아래 해변 지구로 케이블카를 타면 시내까지 몇 분입니다.|The beach area below town, minutes from the centre by cable car.'),
    a('자르디니 낙소스', 'Giardini Naxos', 'Giardini Naxos', '해변·숙박비 절약|Beach, lower prices', '남쪽의 해변 마을로 숙소가 저렴하고 에트나 여행에도 좋습니다. 타오르미나까지 차로 15~20분입니다.|A beach town to the south with cheaper rooms, also good for Etna; 15–20 minutes’ drive to Taormina.'),
  ],
  matera: [
    a('사씨 (동굴 지구)', 'The Sassi (cave districts)', 'Sassi di Matera', '동굴 호텔의 특별한 하룻밤|A night in a cave', '당일치기 손님이 떠난 저녁과 아침의 골목이 특히 좋습니다. 계단이 많고 차량 진입이 금지돼 위쪽에 주차해야 합니다(호텔이 짐을 옮겨 주기도 합니다).|The lanes are best in the evening and morning after the day-trippers leave; lots of steps, and no driving, so park above (some hotels ferry your bags).'),
    a('신시가', 'Modern town', 'Piazza Vittorio Veneto, Matera', '짐·차가 있을 때 편리|Easier with a car or luggage', '평지라 주차와 짐, 기차역 이용이 쉽고 사씨까지 걸어서 가깝습니다. 동굴 마을 분위기는 덜합니다.|Flat, with easier parking, luggage and station access, a short walk from the Sassi; less of the cave-town magic.'),
  ],
  ischia: [
    a('이스키아 포르토', 'Ischia Porto', 'Ischia Porto', '처음 가는 여행에 추천|Best for a first visit', '배가 닿는 항구 마을로 버스가 섬 곳곳으로 출발합니다.|The ferry port, where buses leave for every part of the island.'),
    a('포리오', 'Forio', 'Forio, Ischia', '온천 정원과 노을|Thermal gardens and sunsets', '서쪽 해안 마을로 포세이돈·라 모르텔라 정원이 가깝습니다.|The west-coast town near the Poseidon and La Mortella gardens.'),
  ],
  capri: [
    a('카프리 타운', 'Capri Town', 'Piazzetta, Capri', '처음 가는 여행에 추천|Best for a first visit', '호텔과 상점, 식당이 가장 많고 활기찹니다. 성수기 피아체타 광장은 매우 붐비고, 해변까지는 가파른 계단이나 버스를 타야 합니다.|The most hotels, shops and restaurants, and lively; the Piazzetta is packed in peak season, and the beaches are down steep steps or a bus ride.'),
    a('아나카프리', 'Anacapri', 'Anacapri', '조용하고 가성비 좋음|Quieter, better value', '관광객이 적고 숙박비가 비교적 저렴하며 솔라로산 등산로가 가깝습니다. 카프리 타운까지는 버스나 택시를 탑니다.|Fewer crowds and better prices, near the Monte Solaro trails; take a bus or taxi to Capri Town.'),
    a('마리나 그란데', 'Marina Grande', 'Marina Grande, Capri', '배편·짐 많을 때 편리|Ferries and luggage', '여객선 항구라 짧은 일정이나 보트 투어에 편합니다. 낮에는 붐비고 언덕 위 숙소는 짐 들고 오르기 힘듭니다.|The ferry port, handy for short stays and boat tours; crowded by day, and hillside places mean a climb with bags.'),
  ],
  lucca: [
    a('성벽 안 역사 지구', 'Historic centre (inside the walls)', 'Centro Storico, Lucca', '처음 가는 여행에 추천|Best for a first visit', '명소를 모두 걸어서 다닙니다. 비싼 편이고 밤에는 시끄러울 수 있으며, 루카 코믹스 축제 기간에는 일찍 예약해야 합니다.|All the sights on foot; pricier and can be noisy at night, and book early for Lucca Comics & Games.'),
  ],
  positano: [
    a('중심가 (스피아자 그란데 주변)', 'Central Positano (near Spiaggia Grande)', 'Spiaggia Grande, Positano', '처음 가는 여행에 추천|Best for a first visit', '상점과 식당이 가장 많고 여객선이 해변 바로 앞에 닿습니다. 성수기에 붐비고 가장 비싸며 계단이 많습니다.|The most shops and restaurants, with ferries docking at the beach; crowded, the priciest, and full of stairs.'),
    a('포르닐로', 'Fornillo', 'Fornillo, Positano', '조용하고 비교적 저렴|Quieter, a bit cheaper', '중심가 서쪽의 한적한 동네로 해변까지 경치 좋은 길을 걷습니다. 언덕이 많아 셔틀버스를 타지 않으면 오르막을 걸어야 합니다.|A calmer area west of the centre with a scenic walk to the beach; hilly, so it’s uphill unless you take the shuttle bus.'),
  ],
  bolzano: [
    a('구시가', 'Old Town', 'Piazza Walther, Bolzano', '처음 가는 여행에 추천|Best for a first visit', '발터 광장과 대성당, 박물관, 상점을 걸어서 다니고 크리스마스 마켓도 이곳에서 열립니다.|Piazza Walther, the cathedral, museums and shops on foot, with the Christmas market here too.'),
  ],
  plzen: [
    a('구시가 (공화국 광장 주변)', 'Old town (Republic Square)', 'Náměstí Republiky, Plzeň', '처음 가는 여행에 추천|Best for a first visit', '광장과 지하도, 양조장이 걸어서 닿습니다.|The square, the underground and the brewery on foot.'),
  ],
  'kutna-hora': [
    a('구시가', 'Old town', 'Kutná Hora old town', '마을에서 묵기|Stay in the town', '당일 손님이 떠난 저녁 골목이 조용합니다. 세들레츠까지는 버스나 기차로 갑니다.|Quiet lanes once the day-trippers leave; take a bus or train to Sedlec.'),
    a('프라하에서 다녀오기', 'Base in Prague', 'Prague', '거점에서 다녀오기|Day trip from a base', '기차로 약 1시간 15분입니다.|About 1 hr 15 by train.'),
  ],
  telc: [
    a('마을에서 묵기', 'In the town', 'Telč', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('브르노에서 다녀오기', 'Base in Brno', 'Brno', '거점에서 다녀오기|Day trip from a base', '브르노에서 버스로 약 2시간입니다.|About 2 hours by bus from Brno.'),
  ],
  mikulov: [
    a('마을에서 묵기', 'In the town', 'Mikulov', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('브르노에서 다녀오기', 'Base in Brno', 'Brno', '거점에서 다녀오기|Day trip from a base', '브르노에서 기차로 약 1시간 25분(브르제츨라프 환승)입니다.|About 1 hr 25 by train from Brno, changing at Břeclav.'),
  ],
  znojmo: [
    a('구시가', 'Old town', 'Znojmo old town', '처음 가는 여행에 추천|Best for a first visit', '광장과 지하 미로, 성당 전망대가 걸어서 닿습니다.|The square, the underground and the church viewpoint on foot.'),
  ],
  brno: [
    a('구시가', 'Old Town', 'Náměstí Svobody, Brno', '처음 가는 여행에 추천|Best for a first visit', '슈필베르크 성과 광장, 카페와 식당을 걸어서 다닙니다. 돌니 광장 주변은 늦은 밤 시끄러울 수 있습니다.|Špilberk Castle, the squares, cafés and restaurants on foot; the bars around Dolní náměstí can be rowdy late at night.'),
  ],
  sibiu: [
    a('역사 지구 (윗마을·아랫마을)', 'Historic centre (Upper & Lower Town)', 'Piața Mare, Sibiu', '처음 가는 여행에 추천|Best for a first visit', '대광장과 소광장, 거짓말쟁이 다리, 루터교 대성당을 걸어서 다닙니다. 밤에도 조용하지 않은 편이고 숙박비가 비쌉니다.|The Large and Small Squares, the Bridge of Lies and the Lutheran cathedral on foot; rarely quiet even at night, and pricier.'),
  ],
  oxford: [
    a('시내 중심', 'City Centre', 'Oxford city centre', '처음 가는 여행에 추천|Best for a first visit', '애슈몰린 박물관과 보들리 도서관, 대학 칼리지를 걸어서 다닙니다. 가장 붐비는 곳입니다.|The Ashmolean, the Bodleian and the colleges on foot; the busiest part of town.'),
    a('제리코', 'Jericho', 'Jericho, Oxford', '식당과 저녁 분위기|Food and evenings out', '중심가 북서쪽의 동네로 식당과 칵테일 바, 펍이 많습니다.|North-west of the centre, full of restaurants, cocktail bars and pubs.'),
  ],
  whitby: [
    a('마을에서 묵기', 'In the town', 'Whitby', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('요크에서 다녀오기', 'Base in York', 'York', '거점에서 다녀오기|Day trip from a base', '요크에서 코스트라이너 840번 버스로 약 2시간 10분입니다.|About 2 hr 10 from York on the Coastliner 840 bus.'),
  ],
  chester: [
    a('성벽 안 구시가', 'Inside the walls', 'Chester city centre', '처음 가는 여행에 추천|Best for a first visit', '로우스와 대성당, 성벽 산책로가 바로 옆입니다.|The Rows, the cathedral and the wall walk on your doorstep.'),
  ],
  york: [
    a('시내 중심', 'City Centre', 'York city centre', '처음 가는 여행에 추천|Best for a first visit', '요크 민스터와 섐블스를 걸어서 다닙니다. 성수기에 매우 붐비고 좋은 숙소가 먼저 찹니다.|York Minster and the Shambles on foot; very busy in peak season, and the good hotels sell out first.'),
    a('미클게이트', 'Micklegate', 'Micklegate, York', '펍과 식당|Pubs and food', '강 가까이에 카페와 식당, 펍이 모여 있습니다. 밤에는 시끄러울 수 있습니다.|Cafés, restaurants and pubs near the river; can be noisy at night.'),
  ],
  cambridge: [
    a('시내 중심', 'City Centre', 'Cambridge city centre', '처음 가는 여행에 추천|Best for a first visit', '대학 칼리지와 마켓 광장, 강변(백스)을 걸어서 다니고 숙소 가격대가 다양합니다.|The colleges, Market Square and the Backs on foot, with hotels at every price.'),
    a('롬지·밀 로드', 'Romsey & Mill Road', 'Mill Road, Cambridge', '식당과 개성 있는 가게|Food and independent shops', '다양한 식당과 독립 상점, 펍이 늘어선 동네입니다. 중심가에서 조금 떨어져 버스를 타기도 합니다.|A street of varied restaurants, independent shops and pubs; a little out of the centre, so you may take the bus.'),
  ],
  cardiff: [
    a('시내 중심', 'City Centre', 'Cardiff Castle', '처음 가는 여행에 추천|Best for a first visit', '카디프 성과 국립 박물관, 중앙역이 가깝고 호텔이 가장 많습니다. 역 주변은 밤에 시끄럽고 주차가 비쌉니다.|Cardiff Castle, the National Museum and Central station nearby, with the most hotels; the station area is loud at night and parking is costly.'),
    a('카디프 베이', 'Cardiff Bay', 'Cardiff Bay', '바닷가 식당과 공연장|Waterfront dining and venues', '옛 부두를 새로 꾸민 바닷가 지구로 식당과 밀레니엄 센터가 있습니다. 시내까지 택시로 10분쯤입니다.|The redeveloped docks with restaurants and the Millennium Centre; about ten minutes by taxi to the centre.'),
    a('리버사이드', 'Riverside', 'Riverside, Cardiff', '조용하고 비교적 저렴|Quieter and cheaper', '폰트카나 공원 옆으로 카페가 있고 숙소가 비교적 저렴합니다. 중심가까지 걷거나 택시를 탑니다.|Next to Pontcanna Fields with cafés and cheaper stays; walk or take a taxi to the centre.'),
  ],
  durham: [
    a('시내 중심', 'City Centre', 'Durham city centre', '처음 가는 여행에 추천|Best for a first visit', '대성당과 성, 강변 산책로를 걸어서 다닙니다. 숙소가 많지 않아 일찍 예약하는 편이 좋습니다.|The cathedral, castle and riverside paths on foot; there are few hotels, so book early.'),
  ],
  inverness: [
    a('시내 중심', 'City Centre', 'Inverness city centre', '차 없이 지내기 좋음|Best without a car', '성과 박물관, 식당을 걸어서 다니고 숙소가 가장 많습니다. 가장 비싸고 저렴한 곳이 드뭅니다.|The castle, museums and restaurants on foot, with the most places to stay; the priciest area with few bargains.'),
  ],
  'fort-william': [
    a('하이 스트리트 주변', 'Around the High Street', 'Fort William High Street', '차 없이 지내기 좋음|Best without a car', '역과 버스 정류장, 식당이 가깝습니다.|Close to the station, the bus stop and places to eat.'),
    a('글렌 네비스', 'Glen Nevis', 'Glen Nevis', '등산 거점|For hikers', '벤네비스 등산로 입구 쪽 계곡으로, 유스호스텔과 캠핑장이 있습니다. 시내까지 버스나 차로 갑니다.|The glen at the foot of the Ben Nevis path, with a youth hostel and campsite; take a bus or drive into town.'),
  ],
  'isle-of-skye': [
    a('포트리', 'Portree', 'Portree', '처음 가는 여행에 추천|Best for a first visit', '섬에서 가장 큰 마을이라 숙소와 식당이 가장 많고 버스와 투어가 출발합니다. 마을 자체의 볼거리는 적습니다.|The island’s largest town, with the most rooms and restaurants, and buses and tours leave from here; few sights of its own.'),
    a('브로드퍼드', 'Broadford', 'Broadford, Skye', '스카이 다리 근처|Near the Skye Bridge', '두 번째로 큰 마을로 섬에서 가장 큰 슈퍼마켓과 식당이 있고 버스가 다닙니다.|The second-largest village, with the island’s biggest supermarket, places to eat and buses.'),
  ],
  sintra: [
    a('역사 지구', 'Historic town centre', 'Sintra centro histórico', '차 없이 지내기 좋음|Best without a car', '궁전과 정원까지 걸어가거나 버스를 타기 좋고 기념품점과 과자 가게가 모여 있습니다. 여름에는 숙소가 빨리 찹니다.|Walk or bus to the palaces and gardens, with shops and pastry places around; rooms fill fast in summer.'),
  ],
  lagos: [
    a('구시가·마리나', 'Old Town & Marina', 'Lagos Old Town', '처음 가는 여행에 추천|Best for a first visit', '성벽 안 구시가와 항구라 식당과 밤 문화, 보트 투어 출발지가 가깝고 기차역도 걸어갑니다. 숙소가 단순하고 주차가 어려우며 해변까지 15~20분 걸어야 합니다.|The walled old town and harbour, close to restaurants, nightlife, boat trips and the station; simple rooms, little parking, and a 15–20-minute walk to the beaches.'),
    a('메이아 프라이아', 'Meia Praia', 'Meia Praia, Lagos', '가족 여행·긴 모래 해변|Families, long sandy beach', '6km 가까이 되는 평평한 해변에 리조트와 수상 스포츠가 있습니다. 구시가와 떨어진 곳이 많아 택시나 버스를 탑니다.|Nearly 6 km of flat sand with resorts and water sports; many places are far from the old town, so take a taxi or bus.'),
    a('포르투 드 모스', 'Praia de Porto de Mós', 'Praia de Porto de Mós', '절벽 해변과 노을|Cliffs and sunsets', '절벽으로 둘러싸인 넓은 해변에 중고급 리조트가 있습니다. 구시가까지 언덕길로 30분이라 택시를 타게 됩니다.|A wide cliff-backed beach with mid- to upper-range resorts; a hilly half-hour walk to the old town, so expect taxis.'),
  ],
  cuenca: [
    a('구시가에서 묵기', 'In the old town', 'Cuenca', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('마드리드에서 다녀오기', 'Base in Madrid', 'Madrid', '거점에서 다녀오기|Day trip from a base', '마드리드에서 고속열차로 약 1시간이며, 고속열차역에서 구시가까지는 버스를 탑니다.|About an hour by high-speed train from Madrid; take a bus from the station up to the old town.'),
  ],
  toledo: [
    a('구시가 (카스코 이스토리코)', 'Old Town (Casco Histórico)', 'Plaza de Zocodover, Toledo', '하룻밤 묵을 때 추천|Best for an overnight stay', '대성당과 알카사르, 유대인 지구, 소코도베르 광장을 걸어서 다닙니다. 당일치기 손님이 떠난 저녁이 좋지만 숙소 수요가 많습니다.|The cathedral, the Alcázar, the Jewish quarter and Plaza de Zocodover on foot; lovely in the evening after the day-trippers leave, but rooms are in demand.'),
  ],
  braga: [
    a('역사 지구', 'Historic centre', 'Praça da República, Braga', '처음 가는 여행에 추천|Best for a first visit', '걷기 좋은 도시라 대성당과 박물관, 상점과 식당을 대부분 걸어서 다닙니다.|A walkable city: the cathedral, museums, shops and restaurants are mostly on foot.'),
  ],
  interlaken: [
    a('인터라켄 서역 주변 (시내)', 'Interlaken West (town centre)', 'Interlaken West', '식당·상점이 많은 시내|Town centre, restaurants and shops', '회에베크 산책로 주변에 호텔과 식당, 액티비티 업체가 모여 있습니다. 가장 붐비고, 그린델발트·라우터브루넨행 기차는 동역에서 갈아타야 합니다.|Hotels, restaurants and activity operators around the Höheweg; the busiest part, and trains to Grindelwald and Lauterbrunnen leave from Ost.'),
    a('인터라켄 동역 주변', 'Interlaken Ost', 'Interlaken Ost', '융프라우 기차 여행에 편리|Best for Jungfrau trains', '융프라우요흐·그린델발트·라우터브루넨행 산악 열차가 출발하고 브리엔츠 호숫가가 조용합니다. 걸어갈 수 있는 식당은 적습니다.|Mountain trains to the Jungfraujoch, Grindelwald and Lauterbrunnen leave here, by the quiet Lake Brienz shore; fewer restaurants within walking distance.'),
  ],
  zermatt: [
    a('체르마트 마을 중심', 'Village centre (Bahnhofstrasse)', 'Bahnhofstrasse, Zermatt', '처음 가는 여행에 추천|Best for a first visit', '역과 식당, 상점, 리프트가 걸어서 가까운 차 없는 마을입니다. 가장 비싸고 거리 쪽 방은 시끄러울 수 있습니다.|The car-free village with the station, restaurants, shops and lifts on foot; the priciest area, and street-side rooms can be noisy.'),
    a('태슈', 'Täsch', 'Täsch', '숙박비 절약·차를 두는 곳|Cheaper, where you leave the car', '차로 갈 수 있는 마지막 마을로 숙박비가 훨씬 쌉니다. 체르마트까지 매번 셔틀 열차(약 11분)를 타야 합니다.|The last village you can drive to, with much lower prices; take the shuttle train (about 11 minutes) into Zermatt each time.'),
  ],
  rovaniemi: [
    a('시내 중심', 'City Centre', 'Rovaniemi city centre', '처음 가는 여행에 추천|Best for a first visit', '식당과 바, 볼거리를 걸어서 다니고 투어 픽업이 편하며 숙소가 비교적 저렴합니다. 도시 불빛 때문에 오로라는 잘 안 보입니다.|Restaurants, bars and sights on foot, easy tour pick-ups and better prices; city lights make auroras harder to see.'),
    a('산타클로스 마을', 'Santa Claus Village', 'Santa Claus Village, Rovaniemi', '아이와 함께하는 여행|Families with children', '산타 마을 안이라 크리스마스 분위기와 체험을 바로 즐깁니다. 상업적이고 식당이 적으며 시내와 떨어져 있습니다.|Right in the Christmas village for the festive activities; commercial, few restaurants and away from town.'),
    a('오우나스바라', 'Ounasvaara', 'Ounasvaara, Rovaniemi', '자연·오로라|Nature and auroras', '시내에서 3km쯤 떨어진 언덕으로 빛 공해가 적고 스키·하이킹 길이 있습니다. 차가 없으면 외지고 식당이 적습니다.|A hill about 3 km from the centre with less light pollution and ski and hiking trails; secluded without a car and few restaurants.'),
  ],
  chamonix: [
    a('샤모니 시내', 'Town centre', 'Chamonix centre', '처음 가는 여행에 추천|Best for a first visit', '식당과 바, 상점이 모여 있고 리프트와 투어가 가깝습니다. 밤에 거리 소음이 있고 주차가 어렵고 비쌉니다.|Restaurants, bars and shops close to the lifts and tours; street noise at night, and parking is hard and expensive.'),
    a('레 우슈', 'Les Houches', 'Les Houches', '가족 여행·가성비|Families, better value', '자체 스키장이 있는 조용한 마을로 숙박비가 낮고 무료 주차가 많습니다. 주요 명소까지 이동이 길고 밤에는 조용합니다.|A calm village with its own ski area, lower prices and free parking; longer trips to the main sights, and quiet nights.'),
  ],
  meteora: [
    a('칼람바카', 'Kalambaka', 'Kalambaka', '기차역·숙소와 식당이 많음|Station, more hotels and food', '더 큰 마을이라 숙소와 식당이 많고 기차역이 가깝습니다. 수도원과는 조금 멀고 바위 전망이 일부만 보입니다.|The larger town, with more hotels and restaurants near the station; a bit further from the monasteries, with only partial views of the rocks.'),
    a('카스트라키', 'Kastraki', 'Kastraki', '바위 바로 아래 옛 마을|Old village below the rocks', '수도원과 바위에 가장 가까운 조용한 마을이라 일출 전망이 좋습니다. 숙소가 적고 역에서 차로 5~10분입니다.|The quiet village closest to the rocks and monasteries, with better sunrise views; fewer hotels and 5–10 minutes’ drive from the station.'),
  ],
  naxos: [
    a('낙소스 타운 (호라)', 'Naxos Town (Chora)', 'Naxos Chora', '차 없이 지내기 좋음|Best without a car', '항구와 식당, 시장이 모여 있고 버스가 출발합니다. 6~9월에는 시끄럽습니다.|The port, tavernas and markets, and the bus hub; noisy from June to September.'),
    a('아기오스 게오르기오스 해변', 'Agios Georgios beach', 'Agios Georgios beach, Naxos', '해변과 시내를 함께|Beach next to town', '호라 바로 옆의 긴 모래 해변이라 시내를 걸어서 오갑니다.|A long sandy beach right beside Chora, walking distance to town.'),
    a('아기오스 프로코피오스·아기아 안나', 'Agios Prokopios & Agia Anna', 'Agios Prokopios, Naxos', '가족 여행·가성비|Families and value', '해변 숙소가 비교적 저렴하고 성수기에는 호라행 버스가 자주 다닙니다. 비수기에는 버스가 줄어듭니다.|Cheaper beach stays with frequent buses to Chora in season; fewer buses off-season.'),
  ],
  perast: [
    a('마을 바닷가', 'Waterfront', 'Perast', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁에 조용한 해안을 걸을 수 있습니다. 숙소가 적어 일찍 예약하세요.|Quiet evenings once the day-trippers leave; few rooms, so book early.'),
    a('코토르에서 다녀오기', 'Base in Kotor', 'Kotor', '거점에서 다녀오기|Day trip from a base', '버스로 약 25분입니다.|About 25 min by bus.'),
  ],
  budva: [
    a('구시가', 'Old Town', 'Stari Grad, Budva', '처음 가는 여행에 추천|Best for a first visit', '성벽과 요새, 교회가 있는 옛 시가지로 부티크 호텔과 호스텔이 있습니다.|The walled old town with the citadel and churches, with boutique hotels and hostels.'),
    a('해변 산책로', 'Budva Promenade', 'Slovenska plaža, Budva', '밤 문화와 해변|Nightlife and beaches', '바다 쪽 산책로에 바와 식당, 마리나와 해변이 모여 있습니다. 밤늦게까지 붐빕니다.|Seafront bars, restaurants, the marina and beaches; busy late into the night.'),
    a('베치치', 'Bečići', 'Bečići', '조용한 해변·가족 여행|Quieter beach, families', '시내 바로 밖의 해변 동네로 비교적 한적합니다.|A beach area just outside town, calmer than the centre.'),
  ],
  zakynthos: [
    a('칠리비', 'Tsilivi', 'Tsilivi', '가족·커플 모두 무난|All-rounder for families and couples', '얕고 잔잔한 모래 해변에 식당과 상점이 있습니다. 섬 곳곳을 보려면 렌터카가 필요합니다.|A shallow, calm sandy beach with restaurants and shops; hire a car to explore the island.'),
    a('라가나스', 'Laganas', 'Laganas', '밤 문화|Nightlife', '섬에서 가장 긴 해변과 클럽 거리가 있습니다. 밤에 시끄러워 아이 동반 가족에게는 맞지 않습니다.|The island’s longest beach and the party strip; loud at night, not for families with small children.'),
    a('바실리코스', 'Vasilikos', 'Vasilikos, Zakynthos', '가장 아름다운 해변|The prettiest beaches', '손대지 않은 자연과 아름다운 해변이 있습니다. 대중교통이 거의 없어 렌터카가 필수이고 리조트가 비싼 편입니다.|Unspoilt nature and beautiful beaches; almost no public transport, so a car is essential, and resorts cost more.'),
    a('자킨토스 타운', 'Zakynthos Town', 'Zakynthos Town', '식당·버스 거점|Food and the bus hub', '섬의 중심 도시로 식당과 박물관, 버스 터미널이 있습니다. 시내 해변은 수영에 좋지 않습니다.|The capital, with tavernas, museums and the bus station; the town beach isn’t good for swimming.'),
  ],
  gozo: [
    a('빅토리아 (라바트)', 'Victoria (Rabat)', 'Victoria, Gozo', '차 없이 지내기 좋음|Best without a car', '섬 한가운데라 버스가 모이고 식당과 상점이 가장 많습니다. 바다가 보이지 않고 해변이 없습니다.|The centre of the island where the buses meet, with the most restaurants and shops; no sea views or beach.'),
    a('마르살포른', 'Marsalforn', 'Marsalforn', '바닷가 휴양|Seaside resort', '잔잔한 만과 해변 산책로, 식당이 있습니다. 해안 대부분이 바위이고 여름에는 붐비고 시끄럽습니다.|A sheltered bay with a promenade and places to eat; mostly rocky shore, busy and noisy in summer.'),
    a('슐렌디', 'Xlendi', 'Xlendi', '절벽 만·수영과 다이빙|Cliff bay for swimming and diving', '절벽 사이의 만이라 수영과 스노클링, 노을이 좋습니다. 상점이 적고 해변은 바위입니다.|A bay between cliffs for swimming, snorkelling and sunsets; few shops, and the shore is rocky.'),
  ],
  paphos: [
    a('카토 파포스 (항구 주변)', 'Kato Paphos (harbour)', 'Kato Paphos', '차 없이 지내기 좋음|Best without a car', '식당과 항구, 해변, 고고학 공원(유네스코)을 걸어서 다닙니다. 여름에는 붐비고 활기찹니다.|Restaurants, the harbour, beaches and the UNESCO archaeological park on foot; busy and lively in summer.'),
  ],
  'cesky-krumlov': [
    a('구시가 (성 쪽·광장 쪽)', 'Old Town (castle side & square side)', 'Český Krumlov historic centre', '하룻밤 묵을 때 추천|Best for an overnight stay', '성과 성 비투스 성당, 광장을 걸어서 다니고 강 건너 성 전망이 좋습니다. 고급 게스트하우스가 많아 저렴한 곳이 드물고 차로 들어가기 어렵습니다.|The castle, St Vitus Church and the square on foot, with river views of the castle; mostly upmarket guesthouses with few bargains, and hard to reach by car.'),
  ],
  biarritz: [
    a('그랑드 플라주', 'Grande Plage', 'Grande Plage, Biarritz', '처음 가는 여행에 추천|Best for a first visit', '중심 해변과 카지노, 상점과 식당이 가깝습니다. 여름에는 매우 붐비고 시끄럽습니다.|Next to the main beach, the casino, shops and restaurants; very crowded and noisy in summer.'),
    a('레알·포르 비외', 'Les Halles & Port Vieux', 'Les Halles, Biarritz', '시장과 저녁 분위기|Market and evenings out', '시장과 옛 어항, 작은 해변이 있는 중심가로 바가 많습니다. 밤에는 활기찹니다.|The market hall, the old fishing port and a small beach, with plenty of bars; lively at night.'),
    a('코트 데 바스크·비비 보리바주', 'Côte des Basques & Bibi-Beaurivage', 'Côte des Basques, Biarritz', '서핑·조용한 동네|Surfing, quieter streets', '서핑 해변 위의 조용한 주거지로 카페와 서핑 학교가 있습니다. 언덕이라 시내에서 돌아올 때 오르막입니다.|Quiet streets above the surf beach with cafés and surf schools; on a hill, so it’s uphill back from town.'),
  ],
  cannes: [
    a('라 크루아제트', 'La Croisette', 'La Croisette, Cannes', '해변·밤 문화·고급 호텔|Beaches, nightlife, luxury', '해변과 영화제 궁전, 고급 호텔과 상점이 늘어선 해안 대로입니다. 비싸고 붐비며 해변은 대부분 유료입니다.|The seafront boulevard of beaches, the Palais des Festivals, luxury hotels and shops; expensive, crowded, and most beaches charge for loungers.'),
    a('르 쉬케 (구시가)', 'Le Suquet (Old Town)', 'Le Suquet, Cannes', '옛 골목과 전망|Old lanes and views', '언덕 위 옛 동네로 구항구 전망이 좋고 비교적 저렴합니다. 길이 가파르고 호텔이 적으며 해변과 조금 멉니다.|The hilltop old quarter with views over the Old Port and lower prices; steep lanes, few hotels and further from the beaches.'),
    a('시내 중심', 'Centre-Ville', 'Cannes centre', '기차역·쇼핑 편리|Station and shopping', '기차역과 상점, 시장이 가깝습니다. 번잡하고 바다 앞 호텔은 없습니다.|Near the station, shops and market; busy, with no beachfront hotels.'),
  ],
  rouen: [
    a('구시가 (대성당 주변)', 'Old town (around the cathedral)', 'Cathédrale de Rouen', '처음 가는 여행에 추천|Best for a first visit', '대성당과 대시계, 구시장 광장이 걸어서 가까운 보행자 중심 구역입니다. 차로 들어가기와 주차가 어렵고 시끄러울 수 있습니다.|A largely pedestrian area with the cathedral, the Gros-Horloge and Place du Vieux-Marché on foot; hard to drive and park, and can be noisy.'),
  ],
  lille: [
    a('비유 릴', 'Vieux-Lille', 'Vieux-Lille', '처음 가는 여행에 추천|Best for a first visit', '구시가 골목과 그랑 플라스가 걸어서 닿고, 두 기차역까지 걸어서 약 10~15분입니다.|Old-town lanes and the Grand Place on foot, 10–15 min’s walk from both stations.'),
  ],
  nantes: [
    a('부포 구시가', 'Bouffay old quarter', 'Quartier Bouffay, Nantes', '처음 가는 여행에 추천|Best for a first visit', '공작성과 대성당, 식당가가 걸어서 닿고 역까지 걸어서 약 10분입니다.|The castle, cathedral and restaurants on foot, about 10 min’s walk from the station.'),
  ],
  quimper: [
    a('구시가', 'Old town', 'Quimper centre-ville', '처음 가는 여행에 추천|Best for a first visit', '대성당과 강변이 걸어서 닿고 역까지 걸어서 약 15분입니다.|The cathedral and river on foot, about 15 min’s walk from the station.'),
  ],
  blois: [
    a('구시가', 'Old town', 'Blois centre-ville', '처음 가는 여행에 추천|Best for a first visit', '왕성과 성당, 강변이 걸어서 닿고 역까지 걸어서 약 10분입니다.|The château, cathedral and river on foot, about 10 min’s walk from the station.'),
  ],
  nancy: [
    a('스타니슬라스 광장 주변', 'Around Place Stanislas', 'Place Stanislas, Nancy', '처음 가는 여행에 추천|Best for a first visit', '광장과 구시가, 역이 모두 걸어서 닿습니다.|The squares, old town and station all on foot.'),
  ],
  grenoble: [
    a('구시가', 'Old town', 'Grenoble centre-ville', '처음 가는 여행에 추천|Best for a first visit', '케이블카 승강장과 광장, 미술관이 걸어서 닿습니다.|The cable car, squares and museum on foot.'),
  ],
  'clermont-ferrand': [
    a('구시가 (대성당 주변)', 'Old town (around the cathedral)', 'Clermont-Ferrand centre', '처음 가는 여행에 추천|Best for a first visit', '대성당과 조드 광장이 걸어서 닿고 트램이 역과 이어집니다.|The cathedral and Place de Jaude on foot, with a tram to the station.'),
  ],
  'le-puy-en-velay': [
    a('구시가', 'Old town', 'Le Puy-en-Velay centre', '처음 가는 여행에 추천|Best for a first visit', '대성당과 바위 예배당이 걸어서 닿습니다. 언덕이 가파릅니다.|The cathedral and rock chapel on foot; the streets are steep.'),
  ],
  sarlat: [
    a('구시가', 'Old town', 'Sarlat centre historique', '처음 가는 여행에 추천|Best for a first visit', '저녁 골목이 조용하고 시장이 바로 앞입니다. 근교는 차가 필요합니다.|Quiet evening lanes with the market on the doorstep; you need a car for the surroundings.'),
  ],
  rocamadour: [
    a('마을 (절벽 아래 거리)', 'The village (lower street)', 'Rocamadour', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁에 절벽 마을이 조용해집니다. 위쪽 로스피탈레에도 숙소가 있습니다.|The cliff village is quiet in the evening once day-trippers leave; there are also hotels up at L’Hospitalet.'),
  ],
  albi: [
    a('구시가 (대성당 주변)', 'Old town (around the cathedral)', 'Albi centre historique', '처음 가는 여행에 추천|Best for a first visit', '대성당과 미술관, 강변이 걸어서 닿고 역까지 걸어서 약 15분입니다.|The cathedral, museum and river on foot, about 15 min’s walk from the station.'),
  ],
  'saint-jean-pied-de-port': [
    a('성곽 안 마을', 'Inside the walls', 'Saint-Jean-Pied-de-Port', '마을에서 묵기|Stay in the village', '순례자 숙소와 작은 호텔이 성곽 안팎에 있습니다. 성수기엔 일찍 예약해야 합니다.|Pilgrim hostels and small hotels inside and around the walls; book early in season.'),
  ],
  pau: [
    a('성과 대로 주변', 'Around the castle and boulevard', 'Pau centre-ville', '처음 가는 여행에 추천|Best for a first visit', '성과 피레네 대로가 걸어서 닿고 푸니쿨라로 역에 내려갑니다.|The castle and boulevard on foot, with the funicular down to the station.'),
  ],
  lourdes: [
    a('성역 주변', 'Near the sanctuary', 'Lourdes', '처음 가는 여행에 추천|Best for a first visit', '성역과 촛불 행렬이 걸어서 닿고 호텔이 많습니다. 역까지 걸어서 약 15분입니다.|The sanctuary and procession on foot, with plenty of hotels; about 15 min’s walk from the station.'),
  ],
  bastia: [
    a('구항구와 성채', 'Old port & citadel', 'Vieux-Port Bastia', '처음 가는 여행에 추천|Best for a first visit', '항구와 성채, 광장이 걸어서 닿고 페리 터미널까지 걸어서 약 10분입니다.|The port, citadel and square on foot, about 10 min’s walk from the ferry terminal.'),
  ],
  corte: [
    a('윗마을 아래 중심가', 'Town centre', 'Corte centre', '처음 가는 여행에 추천|Best for a first visit', '성채와 광장이 걸어서 닿고 역까지 걸어서 약 15분입니다.|The citadel and square on foot, about 15 min’s walk from the station.'),
  ],
  metz: [
    a('구시가', 'Old town', 'Metz centre', '처음 가는 여행에 추천|Best for a first visit', '대성당과 생루이 광장 사이로, 기차역과 퐁피두 센터까지 걸어서 약 15분입니다.|Between the cathedral and Place Saint-Louis, about 15 min’s walk from the station and the Pompidou.'),
  ],
  amiens: [
    a('대성당·생뢰 주변', 'Cathedral & Saint-Leu', 'Saint-Leu Amiens', '처음 가는 여행에 추천|Best for a first visit', '대성당과 운하 동네가 걸어서 닿고, 역까지 걸어서 약 15분입니다.|The cathedral and canal quarter on foot, about 15 min’s walk from the station.'),
  ],
  rennes: [
    a('구시가', 'Old town', 'Rennes centre', '처음 가는 여행에 추천|Best for a first visit', '목조 가옥 골목과 시장 광장이 걸어서 닿고, 역까지 지하철로 몇 정거장입니다.|Half-timbered lanes and the market square on foot, a few metro stops from the station.'),
  ],
  carnac: [
    a('카르나크 마을', 'Carnac village', 'Carnac', '열석 가까이|Near the stones', '선사 박물관과 열석이 가깝고 조용합니다.|Quiet, close to the museum and the stones.'),
    a('카르나크플라주', 'Carnac-Plage', 'Carnac-Plage', '해변 휴양|Beach stay', '해변 앞 호텔과 식당이 모여 있습니다.|Beachfront hotels and restaurants.'),
  ],
  orange: [
    a('구시가', 'Old town', 'Orange centre', '처음 가는 여행에 추천|Best for a first visit', '극장과 개선문이 걸어서 닿고 역까지도 걸어갑니다.|The theatre and arch on foot, the station within walking distance.'),
  ],
  bayonne: [
    a('그랑 바욘', 'Grand Bayonne', 'Grand Bayonne', '처음 가는 여행에 추천|Best for a first visit', '대성당과 강변이 걸어서 닿고, 역은 다리 건너 약 10분입니다.|The cathedral and quays on foot; the station is about 10 min across the bridge.'),
  ],
  uzes: [
    a('구시가', 'Old town', 'Uzès centre', '처음 가는 여행에 추천|Best for a first visit', '성과 광장이 모두 걸어서 닿는 작은 구시가입니다.|A compact old town with the castle and squares on foot.'),
  ],
  vezelay: [
    a('베즐레 마을', 'Vézelay village', 'Vézelay', '처음 가는 여행에 추천|Best for a first visit', '대성당 아래 마을 안에 작은 호텔과 민박이 있습니다. 대중교통이 드물어 차가 편합니다.|Small hotels and B&Bs below the basilica; public transport is sparse, so a car is easiest.'),
  ],
  reims: [
    a('대성당 주변 (시내 중심)', 'Centre-Ville (near the cathedral)', 'Cathédrale Notre-Dame de Reims', '처음 가는 여행에 추천|Best for a first visit', '대성당과 상점, 식당, 기차역을 걸어서 다닙니다. 가장 붐비는 곳입니다.|The cathedral, shops, restaurants and the station on foot; the busiest area.'),
    a('샴페인 시골 마을', 'Champagne countryside', 'Montagne de Reims', '포도밭과 샴페인 하우스|Vineyards and Champagne houses', '포도밭 전망과 작은 양조장을 즐기며 조용히 지냅니다. 차가 필요하고 마을 식당은 일찍 닫습니다.|Vineyard views and small producers in calm villages; you need a car, and village restaurants close early.'),
  ],
  ajaccio: [
    a('시내 중심·구시가', 'Centre & old town', 'Place Foch, Ajaccio', '처음 가는 여행에 추천|Best for a first visit', '포슈 광장과 항구, 옛 골목, 박물관과 식당을 걸어서 다닙니다. 여름(특히 크루즈 입항일)에 붐비고 주차가 어렵습니다.|Place Foch, the port, the old lanes, museums and restaurants on foot; crowded in summer (especially cruise days), and parking is hard.'),
    a('포르티치오', 'Porticcio', 'Porticcio', '모래 해변·조용한 휴양|Sandy beach, quieter', '만 건너편의 넓은 모래 해변 마을로 주차가 쉽고 아작시오행 배가 다닙니다. 차로 45분쯤 걸리고 옛 분위기는 없습니다.|A broad sandy beach across the bay with easy parking and a boat to Ajaccio; about 45 minutes by road, and little old-town character.'),
  ],
  bruges: [
    a('구시가 중심 (마르크트 주변)', 'City centre (around the Markt)', 'Markt, Bruges', '처음 가는 여행에 추천|Best for a first visit', '작은 도시라 마르크트와 부르크 광장, 운하와 명소를 모두 걸어서 다닙니다. 관광객이 가장 많습니다.|A small city: the Markt, the Burg, the canals and the sights are all on foot; the most crowded area.'),
    a('신트안나 지구', 'Sint-Anna quarter', 'Sint-Anna, Bruges', '조용한 주거지|Quiet and residential', '운하 건너편의 조용한 옛 동네로 마르크트 광장까지 걸어서 10분쯤입니다.|A calm old quarter across the canal, about ten minutes’ walk from the Markt.'),
  ],
  salamanca: [
    a('마요르 광장·구시가', 'Plaza Mayor & Old Town', 'Plaza Mayor, Salamanca', '처음 가는 여행에 추천|Best for a first visit', '대성당과 대학, 로마 다리가 걸어서 가깝고 타파스 바가 많습니다. 시끄럽고 비싸며 주차가 어렵습니다.|The cathedrals, the university and the Roman bridge on foot, with plenty of tapas bars; noisy, pricier and short on parking.'),
    a('반다이크 거리', 'Van Dyck area', 'Calle Van Dyck, Salamanca', '현지 타파스 거리|Local tapas street', '구시가 북쪽의 주거지로 저렴한 타파스 바가 모여 있습니다. 마요르 광장까지 걸어서 15~20분입니다.|A residential area north of the centre full of cheap tapas bars; 15–20 minutes’ walk to the Plaza Mayor.'),
  ],
  zaragoza: [
    a('구시가 (엘 투보 주변)', 'Old Town (around El Tubo)', 'El Tubo, Zaragoza', '처음 가는 여행에 추천|Best for a first visit', '필라르 성당과 대성당, 고야 미술관이 가깝고 엘 투보 골목에 전통 바와 식당이 모여 있습니다. 기차역(델리시아스)은 3km쯤 떨어져 있습니다.|Near the Pilar basilica, the cathedral and the Goya Museum, with traditional bars in the El Tubo lanes; Delicias station is about 3 km away.'),
  ],
  poznan: [
    a('구시가 (스타리 리네크)', 'Old Town (Stary Rynek)', 'Stary Rynek, Poznań', '처음 가는 여행에 추천|Best for a first visit', '구시장 광장과 시청(정오의 염소 인형), 왕궁을 걸어서 다니고 식당과 바가 모여 있습니다.|The Old Market Square, the town hall with its noon goats and the Royal Castle on foot, with restaurants and bars around.'),
  ],
  'cluj-napoca': [
    a('구시가 (중심가)', 'Old Town (Centru)', 'Piața Unirii, Cluj-Napoca', '처음 가는 여행에 추천|Best for a first visit', '통일 광장과 성 미하일 교회, 중앙 공원이 가깝고 숙소와 바가 가장 많습니다. 가장 비싼 곳입니다.|Near Unirii Square, St Michael’s Church and Central Park, with the most rooms and bars; the priciest area.'),
  ],
  kaunas: [
    a('구시가', 'Old Town (Senamiestis)', 'Kaunas Old Town', '옛 거리와 저녁 산책|Old streets and evening walks', '시청 광장과 성, 식당과 카페를 걸어서 다닙니다. 비싼 편이고 광장 주변은 시끄러우며 주차가 어렵습니다.|Town Hall Square, the castle, restaurants and cafés on foot; pricier, noisy around the squares, and hard to park.'),
    a('신시가 (라이스베스 거리)', 'New Town (Laisvės alėja)', 'Laisvės alėja, Kaunas', '현대식 호텔·교통 편리|Modern hotels, good transport', '보행자 대로를 따라 상점과 극장, 모더니즘 건물이 있고 대중교통이 좋습니다. 옛 분위기는 덜합니다.|Shops, theatres and modernist buildings along the pedestrian boulevard, with good transport; less old-town charm.'),
  ],
  limassol: [
    a('구시가', 'Old Town', 'Old Town, Limassol', '식당·밤 문화와 역사 지구|Food, nightlife and history', '리마솔 성과 대모스크 근처로 부티크 호텔과 식당, 바가 많고 해변까지 걸어갑니다.|Near the castle and the Great Mosque, with boutique hotels, restaurants and bars, a short walk to the beach.'),
  ],
  'la-rochelle': [
    a('구항구 (비외 포르)', 'Vieux Port', 'Vieux Port, La Rochelle', '처음 가는 여행에 추천|Best for a first visit', '옛 탑과 식당, 바, 상점이 모인 중심가입니다. 저렴한 곳이 없고 7월에는 부두 쪽 값이 크게 오릅니다.|The centre by the old towers, with restaurants, bars and shops; no bargains, and quayside prices jump in July.'),
  ],
  batumi: [
    a('구시가·해변 대로', 'Old Town & Seaside Boulevard', 'Batumi Boulevard', '처음 가는 여행에 추천|Best for a first visit', '바다와 식당, 피아차 광장 등 명소를 걸어서 다닙니다. 여름 성수기(6~9월)에는 해변 쪽이 시끄럽고 값이 오릅니다.|The sea, restaurants and sights such as Piazza on foot; the seafront is noisy and prices rise in high summer (June–September).'),
  ],
  giverny: [
    a('지베르니 마을', 'Giverny village', 'Giverny', '하룻밤 묵을 때|For an overnight stay', '모네의 집과 인상주의 미술관을 걸어서 갑니다. 숙소가 적고 비쌉니다. 파리에서 당일치기로도 충분합니다(생라자르역→베르농, 1시간 이내).|Monet’s house and the Impressionism museum on foot; few rooms and pricey. A day trip from Paris also works (Saint-Lazare to Vernon, under an hour).'),
    a('베르농', 'Vernon', 'Vernon, Eure', '기차역 앞·가성비|By the station, better value', '기차역과 센강이 가까워 거점으로 좋고 숙소가 비교적 저렴합니다. 지베르니까지 7km라 셔틀버스(계절 운행)나 자전거를 탑니다.|Near the station and the Seine, a handy, cheaper base; Giverny is 7 km away by seasonal shuttle or bike.'),
  ],
  pompeii: [
    a('나폴리에서 다녀오기', 'Base in Naples', 'Napoli Garibaldi', '숙소가 가장 많고 저렴|Most rooms, lowest prices', '치르쿰베수비아나 열차로 35분쯤이고 폼페이 유물이 있는 국립고고학박물관도 함께 봅니다. 시끄럽고 차가 많으며 소지품을 조심해야 합니다.|About 35 minutes on the Circumvesuviana, and you can add the archaeological museum holding Pompeii’s finds; noisy and busy, so watch your belongings.'),
    a('소렌토에서 다녀오기', 'Base in Sorrento', 'Sorrento', '바닷가 휴양과 함께|With a seaside stay', '같은 열차의 종점이라 30분쯤이고 카프리·아말피 배편도 좋습니다. 숙박비가 더 비쌉니다.|The end of the same line, about 30 minutes away, with good ferries to Capri and Amalfi; rooms cost more.'),
  ],
  'mont-saint-michel': [
    a('섬 안', 'On the island', 'Mont-Saint-Michel', '관광객이 떠난 저녁과 아침|Evenings after the crowds', '당일 관광객이 떠난 뒤의 골목과 일출·일몰을 볼 수 있습니다. 숙소가 적고 비싸며 주차장에서 2km 떨어져 있고 계단이 많습니다.|The lanes after the day-trippers leave, plus sunrise and sunset; few, pricey rooms, 2 km from the car park, with steep steps.'),
    a('라 카제른 (주차장 옆 호텔 구역)', 'La Caserne (hotel area by the car parks)', 'La Caserne, Le Mont-Saint-Michel', '가성비·셔틀버스|Value and the shuttle', '섬보다 2~3배 저렴하고 상점과 식당이 있으며 무료 셔틀이 섬까지 갑니다. 분위기는 덜하고 빨리 찹니다.|Two to three times cheaper than the island, with shops, restaurants and a free shuttle across; less charm, and books up early.'),
  ],
  delphi: [
    a('델포이 마을', 'Delphi village', 'Delphi village', '차 없이 지내기 좋음|Best without a car', '식당과 버스 정류장, 유적지(15분)를 걸어서 갑니다. 아테네에서 버스로 3시간쯤이라 당일치기는 긴 하루가 됩니다.|Tavernas, the bus stop and the site (15 minutes) on foot; Athens is about three hours by bus, so a day trip makes a long day.'),
    a('아라호바', 'Arachova', 'Arachova', '산마을 풍경·식당|Mountain views and food', '계곡 전망과 식당이 좋은 산마을로 델포이까지 차로 12분쯤입니다. 차가 있어야 합니다.|A mountain village with valley views and good places to eat, about 12 minutes’ drive from Delphi; you need a car.'),
  ],
  linz: [
    a('구시가', 'Old town', 'Altstadt Linz', '구시가|Old town', '중앙 광장과 도나우강, 성이 걸어서 가깝습니다.|The Hauptplatz, the Danube and the castle are all a short walk away.'),
    a('린츠 중앙역 주변', 'Around Linz Hbf', 'Linz Hauptbahnhof', '역 주변|Station area', '빈·잘츠부르크행 기차와 공항 버스를 타기 편하고 트램으로 중심가까지 몇 분입니다.|Handy for trains to Vienna and Salzburg, a few minutes by tram from the centre.'),
  ],
  durnstein: [
    a('마을에서 묵기', 'In the town', 'Dürnstein', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('빈에서 다녀오기', 'Base in Vienna', 'Wien', '거점에서 다녀오기|Day trip from a base', '빈에서 기차로 크렘스까지 간 뒤 715번 버스로 갈아타 약 2시간입니다.|About 2 hours from Vienna: train to Krems, then bus 715.'),
  ],
  'bad-ischl': [
    a('시내에서 묵기', 'In town', 'Bad Ischl', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('잘츠부르크에서 다녀오기', 'Base in Salzburg', 'Salzburg', '거점에서 다녀오기|Day trip from a base', '잘츠부르크에서 150번 버스로 약 1시간 35분입니다.|About 1 hr 35 by bus 150 from Salzburg.'),
  ],
  werfen: [
    a('마을에서 묵기', 'In the town', 'Werfen', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('잘츠부르크에서 다녀오기', 'Base in Salzburg', 'Salzburg', '거점에서 다녀오기|Day trip from a base', '잘츠부르크에서 기차로 약 45분입니다.|About 45 min by train from Salzburg.'),
  ],
  'zell-am-see': [
    a('첼암제 시내', 'Zell am See town', 'Zell am See', '호숫가 시내|Lakeside town', '역과 호숫가, 슈미텐회헤 곤돌라가 걸어서 가깝습니다.|The station, the lake and the Schmittenhöhe gondola are all within walking distance.'),
    a('카프룬', 'Kaprun', 'Kaprun', '빙하 아래 마을|Below the glacier', '키츠슈타인호른 케이블카와 고산 댐 버스가 가깝습니다. 첼암제까지는 660번 버스로 약 30분입니다.|Close to the Kitzsteinhorn lifts and the reservoir buses; about 30 min to Zell am See by bus 660.'),
  ],
  kitzbuhel: [
    a('구시가', 'Old town', 'Kitzbühel Altstadt', '구시가|Old town', '식당과 가게가 모여 있고 하넨캄 곤돌라까지 걸어서 몇 분입니다.|Restaurants and shops are close together, a few minutes’ walk from the Hahnenkamm gondola.'),
    a('인스브루크에서 다녀오기', 'Base in Innsbruck', 'Innsbruck', '거점에서 다녀오기|Day trip from a base', '인스브루크에서 기차로 약 1시간 15분입니다.|About 1 hr 15 by train from Innsbruck.'),
  ],
  bregenz: [
    a('호숫가 시내', 'Lakeside centre', 'Bregenz', '호숫가 시내|Lakeside centre', '역과 호수 무대, 펜더 케이블카가 걸어서 가깝습니다.|The station, the lake stage and the Pfänder cable car are all a short walk away.'),
    a('취리히에서 다녀오기', 'Base in Zurich', 'Zurich', '거점에서 다녀오기|Day trip from a base', '취리히에서 직행 기차로 약 1시간 35분입니다.|About 1 hr 35 by direct train from Zurich.'),
  ],
  klagenfurt: [
    a('구시가', 'Old town', 'Klagenfurt Altstadt', '구시가|Old town', '광장과 대성당이 걸어서 가깝고 호수까지는 버스로 약 15분입니다.|The squares and the cathedral are a short walk away, and the lake is about 15 min by bus.'),
    a('뵈르터 호숫가', 'By the Wörthersee', 'Wörthersee Ostbucht Klagenfurt', '호숫가|Lakeside', '수영장과 미니문두스가 가까워 여름에 좋습니다.|Close to the lido and Minimundus, good in summer.'),
  ],
  hallstatt: [
    a('할슈타트 마을', 'Hallstatt village', 'Hallstatt', '당일치기 손님이 떠난 저녁|Evenings after the day-trippers', '호숫가 마을의 저녁과 아침을 한적하게 봅니다. 숙소가 적고 호수 전망 방은 더 비쌉니다.|The lakeside village is calm in the evening and morning; few rooms, and lake views cost extra.'),
  ],
  'st-wolfgang': [
    a('장크트볼프강 마을', 'St. Wolfgang village', 'St. Wolfgang', '호숫가 마을|Lakeside village', '교회와 선착장 가까이에 숙소가 모여 있습니다.|Hotels cluster near the church and the boat pier.'),
  ],
  melk: [
    a('빈에서 다녀오기', 'Visit from Vienna', 'Vienna', '당일치기|Day trip', '빈에서 기차로 약 1시간이라 빈에 묵고 다녀오기 좋습니다.|About an hour by train, so it is easy to stay in Vienna and come for the day.'),
  ],
  eisenstadt: [
    a('빈에서 다녀오기', 'Visit from Vienna', 'Vienna', '당일치기|Day trip', '빈에서 기차로 약 1시간이라 빈에 묵고 다녀오기 좋습니다.|About an hour by train, so it is easy to stay in Vienna and come for the day.'),
  ],
  alpbach: [
    a('알프바흐 마을', 'Alpbach village', 'Alpbach', '산골 마을|Mountain village', '전통 목조 건물 사이에 펜션과 호텔이 있습니다.|Guesthouses and hotels among the traditional wooden buildings.'),
  ],
  rust: [
    a('루스트에서 묵기', 'In Rust', 'Rust', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('아이젠슈타트에서 다녀오기', 'Base in Eisenstadt', 'Eisenstadt Bahnhof', '거점에서 다녀오기|Day trip from a base', '285·286번 버스로 약 30분입니다.|About 30 min by bus 285 or 286.'),
  ],
  krems: [
    a('구시가(란트슈트라세 주변)', 'Old town around the Landstrasse', 'Landstraße Krems', '처음 가는 여행에 추천|Best for a first visit', '역에서 걸어서 약 10분이고 쿤스트마일레와 뒤른슈타인행 버스가 가깝습니다.|About 10 min on foot from the station, close to the Kunstmeile and the buses to Dürnstein.'),
  ],
  baden: [
    a('바덴에서 묵기', 'In Baden', 'Baden bei Wien', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('빈에서 다녀오기', 'Base in Vienna', 'Wien Hauptbahnhof', '거점에서 다녀오기|Day trip from a base', '기차로 약 30분입니다.|About 30 min by train.'),
  ],
  steyr: [
    a('중앙 광장 주변', 'Around the Stadtplatz', 'Stadtplatz Steyr', '처음 가는 여행에 추천|Best for a first visit', '역에서 걸어서 약 15분이고 볼거리가 모두 가깝습니다.|About 15 min on foot from the station, with the sights close by.'),
  ],
  gmunden: [
    a('호숫가 시내(시청 광장 주변)', 'Lakeside centre around the Rathausplatz', 'Rathausplatz Gmunden', '처음 가는 여행에 추천|Best for a first visit', '선착장과 오르트 성 산책로가 가깝습니다.|Close to the pier and the walk to Schloss Ort.'),
  ],
  mondsee: [
    a('몬트제에서 묵기', 'In Mondsee', 'Mondsee', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('잘츠부르크에서 다녀오기', 'Base in Salzburg', 'Salzburg Hauptbahnhof', '거점에서 다녀오기|Day trip from a base', '140번 버스로 약 1시간입니다.|About 1 hr by bus 140.'),
  ],
  'st-gilgen': [
    a('호숫가 마을 중심', 'Village centre by the lake', 'Mozartplatz St. Gilgen', '처음 가는 여행에 추천|Best for a first visit', '버스 터미널과 선착장이 모두 걸어서 닿습니다.|The bus station and the pier are both on foot.'),
  ],
  krimml: [
    a('크리믈에서 묵기', 'In Krimml', 'Krimml', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('첼암제에서 다녀오기', 'Base in Zell am See', 'Zell am See Bahnhof', '거점에서 다녀오기|Day trip from a base', '670번 버스로 약 1시간 25분입니다.|About 1 hr 25 by bus 670.'),
  ],
  'hall-in-tirol': [
    a('할인티롤에서 묵기', 'In Hall in Tirol', 'Hall in Tirol', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('인스브루크에서 다녀오기', 'Base in Innsbruck', 'Innsbruck Hauptbahnhof', '거점에서 다녀오기|Day trip from a base', '기차로 약 10분입니다.|About 10 min by train.'),
  ],
  rattenberg: [
    a('라텐베르크에서 묵기', 'In Rattenberg', 'Rattenberg', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('인스브루크에서 다녀오기', 'Base in Innsbruck', 'Innsbruck Hauptbahnhof', '거점에서 다녀오기|Day trip from a base', '기차로 약 45분입니다.|About 45 min by train.'),
  ],
  kufstein: [
    a('구시가와 역 주변', 'Old town and station area', 'Unterer Stadtplatz Kufstein', '처음 가는 여행에 추천|Best for a first visit', '역과 요새가 모두 걸어서 닿습니다.|The station and the fortress are both on foot.'),
  ],
  villach: [
    a('중앙 광장 주변', 'Around the Hauptplatz', 'Hauptplatz Villach', '처음 가는 여행에 추천|Best for a first visit', '중앙역에서 걸어서 약 10분입니다.|About 10 min on foot from the main station.'),
  ],
  velden: [
    a('호숫가 중심', 'Lakeside centre', 'Kärntner Straße Velden', '처음 가는 여행에 추천|Best for a first visit', '선착장과 산책로가 가깝습니다.|Close to the pier and the promenade.'),
  ],
  heiligenblut: [
    a('하일리겐블루트에서 묵기', 'In Heiligenblut', 'Heiligenblut am Großglockner', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('리엔츠에서 다녀오기', 'Base in Lienz', 'Lienz Bahnhof', '거점에서 다녀오기|Day trip from a base', '버스로 1시간~1시간 30분입니다.|About 1–1½ hr by bus.'),
  ],
  semmering: [
    a('젬머링에서 묵기', 'In Semmering', 'Semmering', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('빈에서 다녀오기', 'Base in Vienna', 'Wien Hauptbahnhof', '거점에서 다녀오기|Day trip from a base', '기차로 1시간 30분~1시간 45분입니다.|About 1½–1¾ hr by train.'),
  ],
  'bad-gastein': [
    a('폭포 주변 중심가', 'Centre around the falls', 'Straubingerplatz Bad Gastein', '처음 가는 여행에 추천|Best for a first visit', '역에서 걸어서 약 10분이고 길이 가파릅니다.|About 10 min on foot from the station, on steep streets.'),
  ],
  riegersburg: [
    a('리거스부르크에서 묵기', 'In Riegersburg', 'Riegersburg', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('그라츠에서 다녀오기', 'Base in Graz', 'Graz Hauptbahnhof', '거점에서 다녀오기|Day trip from a base', '기차와 버스로 약 2시간입니다.|About 2 hr by train and bus.'),
  ],
  mariazell: [
    a('대성당 주변', 'Around the basilica', 'Hauptplatz Mariazell', '처음 가는 여행에 추천|Best for a first visit', '버스 터미널과 대성당이 걸어서 닿습니다.|The bus station and the basilica are on foot.'),
  ],
  admont: [
    a('아드몬트에서 묵기', 'In Admont', 'Admont', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('그라츠에서 다녀오기', 'Base in Graz', 'Graz Hauptbahnhof', '거점에서 다녀오기|Day trip from a base', '기차와 버스로 약 2시간입니다.|About 2 hr by train and bus.'),
  ],
  schladming: [
    a('시내 중심(중앙 광장 주변)', 'Town centre around the main square', 'Hauptplatz Schladming', '처음 가는 여행에 추천|Best for a first visit', '역과 곤돌라 승강장이 걸어서 닿습니다.|The station and the gondola are on foot.'),
  ],
  'bad-aussee': [
    a('시내 중심(쿠어하우스 주변)', 'Centre around the Kurhaus', 'Kurhausplatz Bad Aussee', '처음 가는 여행에 추천|Best for a first visit', '버스 정류장이 가깝고 역까지는 버스로 갑니다.|Close to the buses; the station is a short bus ride.'),
  ],
  seefeld: [
    a('제펠트에서 묵기', 'In Seefeld', 'Seefeld in Tirol', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('인스브루크에서 다녀오기', 'Base in Innsbruck', 'Innsbruck Hauptbahnhof', '거점에서 다녀오기|Day trip from a base', '기차(S6)로 약 40분입니다.|About 40 min on the S6.'),
  ],
  mayrhofen: [
    a('마을 중심', 'Village centre', 'Hauptstraße Mayrhofen', '처음 가는 여행에 추천|Best for a first visit', '역과 케이블카 승강장이 걸어서 닿습니다.|The station and the cable cars are on foot.'),
  ],
  lienz: [
    a('중앙 광장 주변', 'Around the Hauptplatz', 'Hauptplatz Lienz', '처음 가는 여행에 추천|Best for a first visit', '역에서 걸어서 약 5분입니다.|About 5 min on foot from the station.'),
  ],
  feldkirch: [
    a('구시가', 'Old town', 'Marktplatz Feldkirch', '처음 가는 여행에 추천|Best for a first visit', '역에서 걸어서 약 10분입니다.|About 10 min on foot from the station.'),
  ],
  haarlem: [
    a('하를럼 시내 중심', 'Haarlem centre', 'Grote Markt, Haarlem', '하룻밤 묵을 때|For an overnight stay', '당일 관광객이 떠난 저녁이 한적하고 식당과 바가 많으며 기차역까지 걸어갑니다. 여름과 크리스마스 무렵에는 일찍 예약해야 합니다.|Calm in the evening after the day-trippers leave, with plenty of restaurants and bars and the station on foot; book early in summer and before Christmas.'),
    a('암스테르담에서 다녀오기', 'Day trip from Amsterdam', 'Amsterdam Centraal', '당일치기로 충분|Easy day trip', '직행 기차로 15~20분이라 몇 시간 둘러보기에 좋습니다.|Direct trains take 15–20 minutes, fine for a few hours’ visit.'),
  ],
  delft: [
    a('로테르담·헤이그에서 다녀오기', 'Day trip from Rotterdam or The Hague', 'Rotterdam Centraal', '가까워서 당일치기로 편리|Close enough for a day trip', '로테르담에서 기차로 11분쯤이라 두 도시와 묶어 다녀오기 좋습니다.|About 11 minutes by train from Rotterdam, easy to combine with either city.'),
  ],
  zaandam: [
    a('잔담에서 묵기', 'In Zaandam', 'Zaandam', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('암스테르담에서 다녀오기', 'Base in Amsterdam', 'Amsterdam Centraal', '거점에서 다녀오기|Day trip from a base', '암스테르담 중앙역에서 기차로 약 15분입니다.|About 15 min by train from Amsterdam Centraal.'),
  ],
  volendam: [
    a('폴렌담에서 묵기', 'In Volendam', 'Volendam', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('암스테르담에서 다녀오기', 'Base in Amsterdam', 'Amsterdam Centraal', '거점에서 다녀오기|Day trip from a base', '암스테르담 중앙역에서 316번 버스로 약 30분입니다.|About 30 min on bus 316 from Amsterdam Centraal.'),
  ],
  alkmaar: [
    a('운하 안쪽 구시가', 'Inside the canal ring', 'Waagplein Alkmaar', '처음 가는 여행에 추천|Best for a first visit', '치즈 시장과 교회, 박물관이 모두 걸어서 닿습니다.|The cheese market, church and museums are all on foot.'),
  ],
  hoorn: [
    a('항구와 로더 스테인 사이', 'Between the harbour and the Roode Steen', 'Roode Steen Hoorn', '처음 가는 여행에 추천|Best for a first visit', '옛 항구와 광장, 역이 모두 걸어서 닿습니다.|The old harbour, the square and the station are all on foot.'),
  ],
  enkhuizen: [
    a('역과 항구 주변 구시가', 'Old town by the station and harbour', 'Enkhuizen', '처음 가는 여행에 추천|Best for a first visit', '항구와 성문, 박물관이 모두 걸어서 닿습니다.|The harbour, the gateway and the museum are all on foot.'),
  ],
  texel: [
    a('덴부르흐', 'Den Burg', 'Den Burg Texel', '처음 가는 여행에 추천|Best for a first visit', '섬 한가운데 마을이라 섬 어디든 가기 좋습니다.|In the middle of the island, handy for everywhere.'),
  ],
  gouda: [
    a('마르크트 광장 주변', 'Around the Markt', 'Markt Gouda', '처음 가는 여행에 추천|Best for a first visit', '시청과 교회, 계량소가 모두 걸어서 닿습니다.|The city hall, church and weigh house are all on foot.'),
  ],
  dordrecht: [
    a('옛 항구 주변 구시가', 'Old town around the harbours', 'Grote Kerk Dordrecht', '처음 가는 여행에 추천|Best for a first visit', '교회와 박물관, 옛 항구가 모두 걸어서 닿습니다.|The church, museums and old harbours are all on foot.'),
  ],
  kinderdijk: [
    a('킨더다이크에서 묵기', 'In Kinderdijk', 'Kinderdijk', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('로테르담에서 다녀오기', 'Base in Rotterdam', 'Rotterdam Centraal', '거점에서 다녀오기|Day trip from a base', '로테르담에서 메트로와 489번 버스로 약 1시간 10분입니다.|About 1 hr 10 by metro and bus 489 from Rotterdam.'),
  ],
  groningen: [
    a('그로터 마르크트 주변 구시가', 'Old centre around the Grote Markt', 'Grote Markt Groningen', '처음 가는 여행에 추천|Best for a first visit', '탑과 미술관, 역이 모두 걸어서 닿습니다.|The tower, the museum and the station are all on foot.'),
  ],
  leeuwarden: [
    a('구시가', 'Old centre', 'Oldehove Leeuwarden', '처음 가는 여행에 추천|Best for a first visit', '탑과 박물관 두 곳이 모두 걸어서 닿습니다.|The tower and both museums are on foot.'),
  ],
  zwolle: [
    a('운하로 둘러싼 구시가', 'Inside the canal ring', 'Grote Markt Zwolle', '처음 가는 여행에 추천|Best for a first visit', '성문과 탑, 미술관이 모두 걸어서 닿습니다.|The gate, the tower and the museum are all on foot.'),
  ],
  deventer: [
    a('브링크 광장 주변 구시가', 'Old town around the Brink', 'Brink Deventer', '처음 가는 여행에 추천|Best for a first visit', '교회와 계량소, 베르흐 구역이 모두 걸어서 닿습니다.|The church, the weigh house and the Bergkwartier are all on foot.'),
  ],
  arnhem: [
    a('아른험 중앙역 주변 시내', 'City centre by Arnhem Centraal', 'Arnhem Centraal', '처음 가는 여행에 추천|Best for a first visit', '다리와 시내가 걸어서 닿고, 야외 박물관·국립공원 가는 버스가 역에서 떠납니다.|The bridge and centre are on foot; buses to the open-air museum and the national park leave from the station.'),
  ],
  nijmegen: [
    a('그로터 마르크트 주변 구시가', 'Old town around the Grote Markt', 'Grote Markt Nijmegen', '처음 가는 여행에 추천|Best for a first visit', '교회와 박물관, 강변이 모두 걸어서 닿습니다.|The church, the museum and the riverside are all on foot.'),
  ],
  middelburg: [
    a('구시가', 'Old town', 'Markt Middelburg', '처음 가는 여행에 추천|Best for a first visit', '수도원과 박물관, 시청이 모두 걸어서 닿습니다.|The abbey, the museum and the town hall are all on foot.'),
  ],
  'den-bosch': [
    a('마르크트 광장 주변 구시가', 'Old town around the Markt', 'Markt \'s-Hertogenbosch', '처음 가는 여행에 추천|Best for a first visit', '대성당과 박물관, 물길 배 타는 곳이 모두 걸어서 닿습니다.|The cathedral, the museums and the boat landings are all on foot.'),
  ],
  eindhoven: [
    a('중앙역 남쪽 시내', 'City centre south of the station', 'Eindhoven Centraal', '처음 가는 여행에 추천|Best for a first visit', '필립스 박물관과 미술관이 걸어서 닿고, 스트레이프 S는 기차 한 정거장입니다.|The Philips Museum and the Van Abbemuseum are on foot; Strijp-S is one stop by train.'),
  ],
  valkenburg: [
    a('그로테 거리 주변 시내', 'Town centre', 'Grotestraat Valkenburg', '처음 가는 여행에 추천|Best for a first visit', '성과 동굴이 모두 걸어서 닿습니다.|The castle and the caves are all on foot.'),
  ],
  leiden: [
    a('운하 안쪽 구시가', 'Inside the canal ring', 'Breestraat, Leiden', '걸어서 다니기|On foot', '박물관과 운하, 식당이 모두 걸어서 10분 안에 있습니다.|Museums, canals and restaurants are all within a ten-minute walk.'),
    a('암스테르담·헤이그에서 다녀오기', 'Base in Amsterdam or The Hague', 'Leiden Centraal', '당일치기|Day trip', '암스테르담에서 약 35분, 헤이그에서 약 11분이라 하루에 다녀오기 쉽습니다.|About 35 min from Amsterdam and 11 from The Hague by train, an easy day out.'),
  ],
  giethoorn: [
    a('기트호른 마을', 'Giethoorn village', 'Giethoorn', '관광객이 떠난 저녁|Evenings after the crowds', 'B&B와 게스트하우스가 있고, 낮에는 붐비지만 오후 5시 이후에는 마을이 한적합니다.|B&Bs and guesthouses; busy by day, but the village empties after about 5 pm.'),
    a('암스테르담에서 다녀오기', 'Day trip from Amsterdam', 'Amsterdam Centraal', '당일치기 가능|Doable as a day trip', '기차로 스테인베이크까지 간 뒤 버스로 갈아타며 편도 1시간 반~2시간 반 걸립니다. 투어도 많습니다.|Train to Steenwijk then a bus, 1½–2½ hours each way; plenty of tours too.'),
  ],
  potsdam: [
    a('베를린에서 다녀오기', 'Day trip from Berlin', 'Berlin Hauptbahnhof', '당일치기로 많이 감|The usual day trip', '베를린 중앙역에서 RE1 열차로 25분쯤이라 상수시 궁전 위주라면 하루로 충분합니다.|About 25 minutes on the RE1 from Berlin Hauptbahnhof; a day is enough if Sanssouci is the focus.'),
    a('포츠담 구시가', 'Potsdam old town', 'Holländisches Viertel, Potsdam', '궁전과 정원을 여유 있게|More time for palaces and parks', '네덜란드 지구 주변에 카페와 게스트하우스가 있어 하루 이틀 묵으며 여러 궁전과 공원을 천천히 봅니다.|Cafés and guesthouses around the Dutch Quarter, for a night or two to see more palaces and parks.'),
  ],
  rothenburg: [
    a('성벽 안 구시가', 'Inside the town walls', 'Marktplatz, Rothenburg ob der Tauber', '관광객이 떠난 저녁|Evenings after the crowds', '당일 관광객이 오후 늦게 떠나 저녁의 플뢴라인과 야경꾼 투어를 한적하게 즐깁니다. 하루면 주요 명소는 볼 수 있습니다.|Day visitors leave by late afternoon, so the Plönlein and the Night Watchman tour are quiet in the evening; the main sights fit in a day.'),
  ],
  fussen: [
    a('퓌센 구시가', 'Füssen old town', 'Füssen Altstadt', '기차역·식당이 있는 거점|Base with the station and restaurants', '중세 구시가에 식당이 있고 기차역이 있어 호엔슈반가우까지 78번 버스로 몇 분입니다.|A medieval old town with restaurants and the station; bus 78 reaches Hohenschwangau in minutes.'),
    a('호엔슈반가우', 'Hohenschwangau', 'Hohenschwangau', '성 바로 아래|Right below the castles', '매표소와 셔틀이 있어 이른 아침·늦은 시간 관람에 좋습니다. 숙소가 빨리 차고 저녁에는 상점과 식당이 문을 닫습니다.|The ticket centre and shuttle are here, good for early or late visits; rooms fill fast and shops and restaurants close in the evening.'),
    a('뮌헨에서 다녀오기', 'Day trip from Munich', 'München Hauptbahnhof', '숙소를 옮기기 싫을 때|If you’d rather not change hotels', '기차로 2시간 반~3시간이라 긴 하루가 됩니다. 성 관람은 시간 지정 표라 미리 예약해야 합니다.|2½–3 hours by train, so a long day; castle tickets are timed, so book ahead.'),
  ],
  avila: [
    a('구시가', 'Old town', 'Plaza del Mercado Chico, Ávila', '하룻밤 묵을 때|For an overnight stay', '성벽 안에 묵으면 밤에 불 밝힌 성벽과 조용한 골목을 볼 수 있습니다.|Sleep inside the walls to see them floodlit at night and the lanes at their quietest.'),
    a('마드리드에서 다녀오기', 'Day trip from Madrid', 'Madrid Príncipe Pío', '당일치기 가능|Doable as a day trip', '프린시페 피오역이나 차마르틴역에서 기차로 약 1시간 30분입니다.|About 1 hr 30 by train from Príncipe Pío or Chamartín.'),
  ],
  segovia: [
    a('구시가', 'Old town', 'Plaza Mayor, Segovia', '하룻밤 묵을 때|For an overnight stay', '수도교와 대성당, 알카사르를 걸어서 다니고 저녁 광장 분위기가 좋습니다. 여름에는 일찍 예약해야 합니다.|The aqueduct, cathedral and Alcázar on foot, with lively evening squares; book early in summer.'),
    a('마드리드에서 다녀오기', 'Day trip from Madrid', 'Madrid Moncloa', '당일치기 가능|Doable as a day trip', '몬클로아에서 버스로 1시간 20분쯤입니다. 고속열차는 시내에서 몇 km 떨어진 역에 서서 버스나 택시를 더 타야 합니다.|About 1 hr 20 by bus from Moncloa; the high-speed train stops several kilometres out, so add a bus or taxi.'),
  ],
  ronda: [
    a('론다 시내', 'Ronda town', 'Puente Nuevo, Ronda', '관광객이 떠난 저녁과 아침|Evenings and mornings without crowds', '당일 관광객이 떠난 저녁과 이른 아침이 한적하고 저녁 식사도 즐길 수 있습니다. 중심가는 주차 공간이 적습니다.|Quiet evenings and early mornings once the day-trippers leave, plus dinner in town; parking in the centre is scarce.'),
    a('세비야·말라가에서 다녀오기', 'Day trip from Seville or Málaga', 'Sevilla Santa Justa', '당일치기로 많이 감|A popular day trip', '두 도시에서 당일치기와 투어가 흔합니다. 세비야에서 130km쯤 떨어져 있습니다.|Day trips and tours from both cities are common; about 130 km from Seville.'),
  ],
  gruyeres: [
    a('마을에서 묵기', 'In the town', 'Gruyères', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('베른에서 다녀오기', 'Base in Bern', 'Bern', '거점에서 다녀오기|Day trip from a base', '베른에서 기차로 약 1시간 20분(뷜 환승)입니다.|About 1 hr 20 by train from Bern, changing at Bulle.'),
  ],
  montreux: [
    a('몽트뢰 호숫가 중심', 'Montreux lakefront centre', 'Montreux station', '호숫가 산책·산악 열차|Lakeside promenade and mountain trains', '호숫가 산책로와 기차역이 가깝고 로셰 드 네, 골든패스 열차 타기에 편합니다.|Close to the lakeside promenade and the station, handy for Rochers-de-Naye and the GoldenPass trains.'),
    a('로잔에서 다녀오기', 'Base in Lausanne', 'Lausanne gare', '제네바도 함께 다닐 때|If Geneva is also on the list', '더 큰 도시라 활기차고 제네바까지 가깝습니다. 몽트뢰까지 기차로 20~25분쯤입니다.|A livelier city, closer to Geneva; about 20–25 minutes to Montreux by train.'),
  ],
  'st-moritz': [
    a('생모리츠 도르프', 'St. Moritz Dorf', 'St. Moritz Dorf', '처음 가는 여행에 추천|Best for a first visit', '고급 호텔과 식당, 밤 문화가 모여 있고 역과 코르빌리아 케이블카가 가깝습니다. 매우 비쌉니다.|Most of the top hotels, restaurants and nightlife, near the station and the Corviglia funicular; very expensive.'),
    a('생모리츠 바트', 'St. Moritz Bad', 'St. Moritz Bad', '조용한 호숫가|Quieter by the lake', '호숫가 아래쪽 마을이라 조용합니다. 겨울에는 해가 덜 들고 밤 문화가 적으며, 도르프까지 가파른 언덕이 있습니다.|The lower lakeside village, calmer; less winter sun and nightlife, with a steep hill up to Dorf.'),
  ],
  lauterbrunnen: [
    a('마을에서 묵기', 'In the town', 'Lauterbrunnen', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('인터라켄에서 다녀오기', 'Base in Interlaken', 'Interlaken', '거점에서 다녀오기|Day trip from a base', '인터라켄 동역에서 기차로 약 20분입니다.|About 20 min by train from Interlaken Ost.'),
  ],
  locarno: [
    a('피아차 그란데 주변', 'Around the Piazza Grande', 'Piazza Grande Locarno', '시내|Town centre', '역과 호숫가, 푸니쿨라와 버스 정류장이 걸어서 가깝습니다.|The station, the lakefront, the funicular and the buses are all within walking distance.'),
    a('아스코나', 'Ascona', 'Ascona', '호숫가 마을|Lakeside village', '호숫가 식당과 산책로가 모여 있고 로카르노까지 버스로 약 15분입니다.|Lakeside restaurants and promenade, about 15 min by bus from Locarno.'),
  ],
  'st-gallen': [
    a('구시가', 'Old town', 'St. Gallen Altstadt', '구시가|Old town', '수도원 지구와 식당이 모여 있고 역까지 걸어서 약 10분입니다.|Close to the Abbey District and the restaurants, about 10 min on foot from the station.'),
    a('역 주변', 'Around the station', 'St. Gallen Bahnhof', '역 앞|By the station', '취리히행 기차와 아펜첼행 기차를 타기 편합니다.|Handy for trains to Zurich and up to Appenzell.'),
  ],
  kandersteg: [
    a('마을에서 묵기', 'In the town', 'Kandersteg', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('베른에서 다녀오기', 'Base in Bern', 'Bern', '거점에서 다녀오기|Day trip from a base', '베른에서 직행 기차로 약 1시간입니다.|About an hour by direct train from Bern.'),
  ],
  bellinzona: [
    a('구시가', 'Old town', 'Piazza Collegiata Bellinzona', '구시가|Old town', '성과 광장이 걸어서 가깝고 역까지도 걸어서 약 10분입니다.|Close to the castles and the squares, about 10 min on foot from the station.'),
    a('역 주변', 'Around the station', 'Bellinzona stazione', '역 앞|By the station', '루가노·로카르노·취리히행 기차를 타기 편합니다.|Handy for trains to Lugano, Locarno and Zurich.'),
  ],
  chur: [
    a('구시가', 'Old town', 'Chur Altstadt', '구시가|Old town', '식당과 박물관이 모여 있고 역까지 걸어서 약 10분입니다.|Restaurants and museums close together, about 10 min on foot from the station.'),
    a('역 주변', 'Around the station', 'Chur Bahnhof', '역 앞|By the station', '빙하특급·베르니나 특급과 버스를 타기 편합니다.|Handy for the Glacier and Bernina Express and the buses.'),
  ],
  thun: [
    a('구시가', 'Old town', 'Thun Altstadt', '처음 가는 여행에 추천|Best for a first visit', '성과 거리, 역이 걸어서 가깝습니다.|Castle, streets and station on foot.'),
    a('베른에서 당일치기', 'Day trip from Bern', 'Bern', '당일치기|As a day trip', '기차로 약 20분입니다.|About 20 min by train.'),
  ],
  brienz: [
    a('브리엔츠 호숫가', 'Brienz lakefront', 'Brienz', '처음 가는 여행에 추천|Best for a first visit', '역·선착장·로트호른 철도가 한곳에 모여 있습니다.|Station, pier and rack railway together.'),
    a('인터라켄에서 당일치기', 'Day trip from Interlaken', 'Interlaken', '당일치기|As a day trip', '기차로 약 20분입니다.|About 20 min by train.'),
  ],
  engelberg: [
    a('역 주변', 'Around the station', 'Engelberg', '처음 가는 여행에 추천|Best for a first visit', '역과 티틀리스 케이블카 역이 걸어서 가깝습니다.|Close to the station and the Titlis lift.'),
    a('루체른에서 당일치기', 'Day trip from Lucerne', 'Lucerne', '당일치기|As a day trip', '기차로 45분이라 다녀오기 좋습니다.|45 min by train.'),
  ],
  solothurn: [
    a('구시가', 'Old town', 'Solothurn Altstadt', '처음 가는 여행에 추천|Best for a first visit', '대성당과 강가가 걸어서 가깝습니다.|Cathedral and river on foot.'),
    a('베른에서 당일치기', 'Day trip from Bern', 'Bern', '당일치기|As a day trip', '기차로 약 35분입니다.|About 35 min by train.'),
  ],
  schaffhausen: [
    a('구시가', 'Old town', 'Schaffhausen Altstadt', '처음 가는 여행에 추천|Best for a first visit', '역과 무노트가 걸어서 가깝습니다.|Station and Munot on foot.'),
    a('취리히에서 당일치기', 'Day trip from Zurich', 'Zurich', '당일치기|As a day trip', '기차로 약 40분입니다.|About 40 min by train.'),
  ],
  'stein-am-rhein': [
    a('구시가', 'Old town', 'Stein am Rhein', '처음 가는 여행에 추천|Best for a first visit', '작은 마을이라 어디서든 걸어서 다닙니다.|A small town to walk everywhere.'),
    a('샤프하우젠에서 당일치기', 'Day trip from Schaffhausen', 'Schaffhausen', '당일치기|As a day trip', '기차로 약 25분입니다.|About 25 min by train.'),
  ],
  appenzell: [
    a('마을 중심', 'Village centre', 'Appenzell', '처음 가는 여행에 추천|Best for a first visit', '역과 광장이 걸어서 가깝습니다.|Station and square on foot.'),
    a('장크트갈렌에서 당일치기', 'Day trip from St. Gallen', 'St. Gallen', '당일치기|As a day trip', '기차로 약 35분입니다.|About 35 min by train.'),
  ],
  davos: [
    a('다보스 플라츠', 'Davos Platz', 'Davos Platz', '처음 가는 여행에 추천|Best for a first visit', '미술관과 샤츠알프 푸니쿨라가 가깝습니다.|Near the museum and the Schatzalp funicular.'),
    a('다보스 도르프', 'Davos Dorf', 'Davos Dorf', '산 가까이|Near the slopes', '파르젠 푸니쿨라와 호수가 가깝습니다.|Near the Parsenn funicular and the lake.'),
  ],
  fribourg: [
    a('윗마을', 'Upper town', 'Fribourg', '처음 가는 여행에 추천|Best for a first visit', '역과 대성당이 걸어서 가깝습니다.|Station and cathedral on foot.'),
    a('베른에서 당일치기', 'Day trip from Bern', 'Bern', '당일치기|As a day trip', '기차로 약 22분입니다.|About 22 min by train.'),
  ],
  murten: [
    a('성벽 안 구시가', 'Inside the walls', 'Murten', '처음 가는 여행에 추천|Best for a first visit', '작은 마을이라 어디든 걸어서 갑니다.|A small town to walk everywhere.'),
    a('베른에서 당일치기', 'Day trip from Bern', 'Bern', '당일치기|As a day trip', '기차로 약 35분입니다.|About 35 min by train.'),
  ],
  neuchatel: [
    a('구시가·호숫가', 'Old town & lakefront', 'Neuchâtel', '처음 가는 여행에 추천|Best for a first visit', '성과 호숫가가 걸어서 가깝습니다.|Castle and lake on foot.'),
    a('베른에서 당일치기', 'Day trip from Bern', 'Bern', '당일치기|As a day trip', '기차로 약 35분입니다.|About 35 min by train.'),
  ],
  vevey: [
    a('호숫가 구시가', 'Lakeside old town', 'Vevey', '처음 가는 여행에 추천|Best for a first visit', '역과 광장, 호숫가가 걸어서 가깝습니다.|Station, square and lake on foot.'),
    a('몽트뢰', 'Montreux', 'Montreux', '함께 묵기|Stay nearby', '기차로 6~8분 거리입니다.|6–8 min by train.'),
  ],
  sion: [
    a('역·구시가', 'Station & old town', 'Sion', '처음 가는 여행에 추천|Best for a first visit', '역에서 구시가까지 걸어서 10분 남짓입니다.|About 10 min on foot from the station to the old town.'),
    a('로잔에서 당일치기', 'Day trip from Lausanne', 'Lausanne', '당일치기|As a day trip', '기차로 약 1시간입니다.|About 1 hr by train.'),
  ],
  'saas-fee': [
    a('마을 중심', 'Village centre', 'Saas-Fee', '처음 가는 여행에 추천|Best for a first visit', '차 없는 마을이라 버스터미널에서 걸어서 다닙니다.|Car-free; walk from the bus terminal.'),
    a('사스그룬트', 'Saas-Grund', 'Saas-Grund', '조금 저렴하게|For lower prices', '버스로 10분 남짓 아래 마을입니다.|The village below, about 10 min by bus.'),
  ],
  leukerbad: [
    a('마을 중심', 'Village centre', 'Leukerbad', '처음 가는 여행에 추천|Best for a first visit', '온천과 케이블카가 걸어서 가깝습니다.|Baths and lifts on foot.'),
    a('시옹에서 당일치기', 'Day trip from Sion', 'Sion', '당일치기|As a day trip', '기차·버스로 약 55분입니다.|About 55 min by train and bus.'),
  ],
  andermatt: [
    a('마을 중심', 'Village centre', 'Andermatt', '처음 가는 여행에 추천|Best for a first visit', '역과 케이블카가 걸어서 가깝습니다.|Station and lifts on foot.'),
    a('루체른에서 당일치기', 'Day trip from Lucerne', 'Lucerne', '당일치기|As a day trip', '기차로 약 1시간 50분입니다.|About 1 hr 50 by train.'),
  ],
  winterthur: [
    a('구시가', 'Old town', 'Winterthur Altstadt', '처음 가는 여행에 추천|Best for a first visit', '역과 미술관, 식당이 모두 걸어서 가깝습니다.|Station, museums and restaurants all within walking distance.'),
    a('취리히에서 다녀오기', 'Base in Zurich', 'Zürich', '거점에서 다녀오기|Day trip from a base', '취리히 중앙역에서 기차로 약 20분, 30분마다 몇 대씩 다닙니다.|About 20 min by train from Zurich HB, several trains every half hour.'),
  ],
  eglisau: [
    a('마을에서 묵기', 'In the town', 'Eglisau', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('취리히에서 다녀오기', 'Base in Zurich', 'Zürich', '거점에서 다녀오기|Day trip from a base', '취리히 중앙역에서 S9 기차로 약 30분, 30분마다 다닙니다.|About 30 min from Zurich HB on the S9, every half hour.'),
  ],
  vitznau: [
    a('마을에서 묵기', 'In the town', 'Vitznau', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('루체른에서 다녀오기', 'Base in Lucerne', 'Luzern', '거점에서 다녀오기|Day trip from a base', '루체른에서 배로 약 55분, 또는 기차와 버스로 약 50분입니다.|About 55 min by boat from Lucerne, or about 50 min by train and bus.'),
  ],
  sursee: [
    a('마을에서 묵기', 'In the town', 'Sursee', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('루체른에서 다녀오기', 'Base in Lucerne', 'Luzern', '거점에서 다녀오기|Day trip from a base', '루체른에서 기차로 약 20분, 자주 다닙니다.|About 20 min by frequent train from Lucerne.'),
  ],
  altdorf: [
    a('알트도르프에서 묵기', 'In Altdorf', 'Altdorf', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('루체른에서 다녀오기', 'Base in Lucerne', 'Luzern', '거점에서 다녀오기|Day trip from a base', '루체른에서 기차로 약 1시간입니다.|About 1 hr by train from Lucerne.'),
  ],
  flueelen: [
    a('플뤼엘렌에서 묵기', 'In Flüelen', 'Flüelen', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('루체른에서 다녀오기', 'Base in Lucerne', 'Luzern', '거점에서 다녀오기|Day trip from a base', '루체른에서 기차로 약 1시간이며, 여름엔 배로 돌아오는 길도 좋습니다.|About 1 hr by train from Lucerne; in summer the boat makes a fine way back.'),
  ],
  sarnen: [
    a('자르넨에서 묵기', 'In Sarnen', 'Sarnen', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('루체른에서 다녀오기', 'Base in Lucerne', 'Luzern', '거점에서 다녀오기|Day trip from a base', '루체른에서 기차로 약 20분입니다.|About 20 min by train from Lucerne.'),
  ],
  'flueeli-ranft': [
    a('플뤼엘리에서 묵기', 'In Flüeli', 'Flüeli-Ranft', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('루체른에서 다녀오기', 'Base in Lucerne', 'Luzern', '거점에서 다녀오기|Day trip from a base', '루체른에서 기차로 자르넨까지 가서 버스로 갈아타 약 50분입니다.|About 50 min from Lucerne: train to Sarnen, then the bus.'),
  ],
  dornach: [
    a('도르나흐에서 묵기', 'In Dornach', 'Dornach', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('바젤에서 다녀오기', 'Base in Basel', 'Basel', '거점에서 다녀오기|Day trip from a base', '바젤 SBB역에서 S3 기차로 약 10분입니다.|About 10 min from Basel SBB on the S3.'),
  ],
  'rapperswil-jona': [
    a('구시가', 'Old town', 'Rapperswil Altstadt', '처음 가는 여행에 추천|Best for a first visit', '성과 호숫가, 역이 걸어서 가깝습니다.|Castle, lakefront and station on foot.'),
    a('취리히에서 다녀오기', 'Base in Zurich', 'Zürich', '거점에서 다녀오기|Day trip from a base', '취리히 중앙역에서 S반으로 약 40분입니다.|About 40 min from Zurich HB on the S-Bahn.'),
  ],
  'bad-ragaz': [
    a('바트라가츠 온천 지구', 'Bad Ragaz spa quarter', 'Bad Ragaz', '처음 가는 여행에 추천|Best for a first visit', '온천 호텔이 모여 있고 역까지 걸어서 갑니다.|Spa hotels together, within walking distance of the station.'),
    a('쿠어에서 다녀오기', 'Base in Chur', 'Chur', '거점에서 다녀오기|Day trip from a base', '쿠어에서 기차로 약 15분입니다.|About 15 min by train from Chur.'),
  ],
  walenstadt: [
    a('발렌슈타트에서 묵기', 'In Walenstadt', 'Walenstadt', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('취리히에서 다녀오기', 'Base in Zurich', 'Zürich', '거점에서 다녀오기|Day trip from a base', '취리히 중앙역에서 기차로 약 1시간입니다.|About 1 hr by train from Zurich HB.'),
  ],
  'la-chaux-de-fonds': [
    a('역 주변·레오폴로베르 거리', 'Station and Avenue Léopold-Robert', 'La Chaux-de-Fonds gare', '처음 가는 여행에 추천|Best for a first visit', '박물관과 세계유산 거리가 걸어서 가깝습니다.|Museum and World Heritage streets within walking distance.'),
    a('뇌샤텔에서 다녀오기', 'Base in Neuchâtel', 'Neuchâtel', '거점에서 다녀오기|Day trip from a base', '뇌샤텔에서 기차로 약 30분입니다.|About 30 min by train from Neuchâtel.'),
  ],
  'le-locle': [
    a('르로클에서 묵기', 'In Le Locle', 'Le Locle', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('라쇼드퐁에서 다녀오기', 'Base in La Chaux-de-Fonds', 'La Chaux-de-Fonds', '거점에서 다녀오기|Day trip from a base', '라쇼드퐁에서 기차로 약 7분입니다.|About 7 min by train from La Chaux-de-Fonds.'),
  ],
  carouge: [
    a('카루주 구시가', 'Old Carouge', 'Carouge', '조용한 동네|Quieter area', '제네바보다 조용하고 식당이 많습니다.|Quieter than Geneva, with plenty of restaurants.'),
    a('제네바에서 다녀오기', 'Base in Geneva', 'Genève', '거점에서 다녀오기|Day trip from a base', '코르나뱅역에서 트램으로 약 15분입니다.|About 15 min by tram from Cornavin station.'),
  ],
  montserrat: [
    a('바르셀로나에서 다녀오기', 'Day trip from Barcelona', 'Plaça d’Espanya, Barcelona', '당일치기로 많이 감|The usual day trip', '편도 1시간쯤이라 반나절·하루 투어나 기차와 산악 열차로 다녀옵니다. 산 위 수도원 숙소는 방이 적고 소박합니다.|About an hour each way by tour or train and rack railway; the monastery’s own rooms on the mountain are few and basic.'),
  ],
  nerja: [
    a('구시가·부리아나 해변', 'Old town & Burriana beach', 'Balcón de Europa, Nerja', '저녁이 좋은 바닷가 마을|Best in the evening', '발콘 데 에우로파와 해변 주변 숙소가 코스타델솔 서쪽보다 대체로 저렴하고 저녁 분위기가 좋습니다.|Rooms around the Balcón de Europa and the beach are usually cheaper than the western Costa del Sol, and evenings are lovely.'),
    a('말라가에서 다녀오기', 'Day trip from Málaga', 'Estación de Autobuses de Málaga', '하루 꼬박 걸림|Takes a full day', '50km쯤이라 버스로 다녀오지만 하루를 거의 다 씁니다. 여름에는 동굴 표를 미리 사세요.|About 50 km by bus, but it takes most of a day; book the caves ahead in summer.'),
  ],
  gibraltar: [
    a('라 리네아 (스페인 쪽)', 'La Línea (Spanish side)', 'La Línea de la Concepción', '숙박비 절약|Much cheaper', '국경 바로 옆 스페인 도시라 숙소가 훨씬 싸고 주차가 쉽습니다. 차는 두고 걸어서 국경을 건너세요(차로는 몇 시간 줄 설 때가 있습니다).|The Spanish town at the border, far cheaper with easy parking; leave the car and walk across (driving can mean hours of queues).'),
    a('지브롤터 안', 'In Gibraltar', 'Main Street, Gibraltar', '바위산 바로 아래|On the Rock itself', '번화가와 케이블카가 가깝습니다. 숙박비가 비쌉니다.|Close to Main Street and the cable car; expensive.'),
  ],
  cascais: [
    a('카스카이스 구시가', 'Cascais historic centre', 'Cascais centro', '해변과 식당이 걸어서|Beaches and restaurants on foot', '작은 해변 마을이라 해변과 식당을 걸어서 다니고 신트라·호카곶 여행 거점으로도 좋습니다. 당일 관광객이 떠난 저녁이 한적합니다.|A small beach town with beaches and restaurants on foot, also a base for Sintra and Cabo da Roca; quiet once the day-trippers leave.'),
    a('리스본에서 다녀오기', 'Day trip from Lisbon', 'Cais do Sodré', '당일치기 쉬움|An easy day trip', '카이스 두 소드레역에서 기차로 35~45분입니다. 에스토릴에서 내려 해안길을 2km 걸어도 좋습니다.|35–45 minutes by train from Cais do Sodré; or get off at Estoril and walk the 2 km coast path.'),
  ],
  evora: [
    a('성벽 안 구시가', 'Inside the old walls', 'Praça do Giraldo, Évora', '하룻밤 묵을 때|For an overnight stay', '로마 신전과 대성당, 광장을 걸어서 다니고 당일 관광객이 떠난 저녁이 좋습니다. 골목이 좁고 주차가 어렵습니다.|The Roman temple, cathedral and main square on foot, best in the evening; narrow lanes and little parking.'),
    a('리스본에서 다녀오기', 'Day trip from Lisbon', 'Lisboa Oriente', '하루면 주요 명소 가능|A day covers the highlights', '기차로 1시간 40분쯤이라 아침 일찍 가면 하루에 주요 명소를 봅니다.|About 1 hr 40 by train; arrive by mid-morning and the main sights fit in a day.'),
  ],
  obidos: [
    a('성벽 안·성문 바로 밖', 'Inside or just outside the walls', 'Porta da Vila, Óbidos', '관광객이 떠난 저녁|Evenings after the crowds', '저녁에 당일 관광객이 떠나면 마을이 고요해집니다. 성벽 안은 방이 적고 돌길이라 짐 끌기가 힘들며, 성문 밖 숙소가 주차가 쉽습니다.|The town falls silent once the day-trippers leave; few rooms inside the cobbled walls, and places just outside the gates have easier parking.'),
    a('리스본에서 다녀오기', 'Day trip from Lisbon', 'Lisboa Campo Grande', '2~3시간이면 충분|2–3 hours is enough', '급행버스로 1시간쯤이고 성문 앞에서 내립니다. 아침 첫 버스나 오후 4시 이후가 한산합니다.|About an hour on the express bus, which stops at the gate; the first morning bus or after 4 pm is quieter.'),
  ],
  aveiro: [
    a('운하 주변 역사 지구', 'Historic centre by the canals', 'Aveiro canals', '하룻밤 묵을 때|For an overnight stay', '카페와 몰리세이루 배 투어가 가깝고 당일 관광객이 떠난 뒤 한적합니다. 차가 있으면 주차를 확인하세요.|Cafés and moliceiro boat trips nearby, calm once the day-trippers leave; check parking if driving.'),
    a('포르투에서 다녀오기', 'Day trip from Porto', 'Porto São Bento', '느긋한 당일치기|An easy-paced day trip', '차로 50분쯤이고 기차도 다닙니다. 큰 명소가 많지 않아 하루면 충분합니다.|About 50 minutes by car, also by train; there are few big sights, so a day is enough.'),
  ],
  tomar: [
    a('마을에서 묵기', 'In the town', 'Tomar', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('리스본에서 다녀오기', 'Base in Lisbon', 'Lisbon', '거점에서 다녀오기|Day trip from a base', '리스본에서 기차로 약 2시간입니다.|About 2 hours by train from Lisbon.'),
  ],
  fatima: [
    a('성지 주변', 'Around the Sanctuary', 'Santuário de Fátima', '저녁 촛불 행렬을 볼 때|For the evening candlelight procession', '숙소 대부분이 성지 주변에 모여 있어 저녁 예배와 촛불 행렬에 참여하기 좋습니다. 순례 성수기에는 일찍 예약해야 합니다.|Most hotels cluster around the shrine, handy for the evening services and candlelit procession; book early for big pilgrimage dates.'),
  ],
  nazare: [
    a('프라이아 (해변 쪽)', 'Praia (beach side)', 'Praia da Nazaré', '해변과 실버코스트 거점|Beach and a Silver Coast base', '긴 모래 해변 쪽에 묵으며 푸니쿨라로 시티우 언덕에 오르고 알코바사·바탈랴·오비두스로 다녀옵니다.|Stay by the long sandy beach, ride the funicular up to Sítio, and take trips to Alcobaça, Batalha and Óbidos.'),
    a('리스본에서 다녀오기', 'Day trip from Lisbon', 'Lisboa Sete Rios', '차나 투어면 가능|Doable by car or tour', '차로 1시간 반, 버스로 2시간쯤이라 대중교통 당일치기는 빠듯합니다. 투어는 머무는 시간이 짧습니다.|About 1½ hours by car or 2 by bus, so tight by public transport; tours allow little time in town.'),
  ],
  guimaraes: [
    a('역사 지구', 'Historic centre', 'Largo da Oliveira, Guimarães', '하룻밤 묵을 때|For an overnight stay', '유네스코 옛 광장과 골목, 성을 걸어서 다닙니다. 연중 붐벼 좋은 숙소는 일찍 예약해야 합니다.|The UNESCO-listed squares, lanes and castle on foot; busy all year, so book the good places early.'),
  ],
  chartres: [
    a('파리에서 다녀오기', 'Day trip from Paris', 'Gare Montparnasse', '당일치기로 충분|Fine as a day trip', '몽파르나스역에서 기차로 1시간 남짓이고 하루 20편쯤 다닙니다.|A little over an hour by train from Montparnasse, about twenty trains a day.'),
    a('샤르트르 구시가', 'Chartres old town', 'Cathédrale de Chartres', '저녁 조명 쇼를 볼 때|For the evening light show', '파리보다 숙박비가 싸고 저녁에 대성당 조명 쇼를 봅니다. 구시가 일부는 가파른 돌길입니다.|Cheaper than Paris, and you can see the cathedral’s evening illuminations; some old-town streets are steep cobbles.'),
  ],
  fontainebleau: [
    a('파리에서 다녀오기', 'Day trip from Paris', 'Gare de Lyon', '당일치기로 많이 감|The usual day trip', '리옹역에서 기차로 40분쯤(퐁텐블로-아봉역)입니다. 오후에는 파리행 기차가 뜸하고, 성은 화요일에 쉽니다.|About 40 minutes by train from Gare de Lyon to Fontainebleau-Avon; fewer trains back in the afternoon, and the château closes on Tuesdays.'),
  ],
  tours: [
    a('옛 시가지 (플뤼므로 광장 주변)', 'Vieux-Tours (around Place Plumereau)', 'Place Plumereau Tours', '처음이라면|First visit', '식당과 바가 모여 있고 걸어서 둘러보기 좋습니다.|Restaurants and bars close by, easy to explore on foot.'),
    a('투르역 주변', 'Around Tours station', 'Gare de Tours', '고성 투어 거점|Base for château trips', '앙부아즈·슈농소·아제르리도행 기차와 투어 버스가 이곳에서 출발합니다.|Trains to Amboise, Chenonceau and Azay-le-Rideau and château tour buses leave from here.'),
  ],
  'saint-emilion': [
    a('마을에서 묵기', 'In the village', 'Saint-Émilion', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁 골목이 조용합니다.|The lanes are quiet in the evening once the day-trippers leave.'),
    a('보르도에서 다녀오기', 'Base in Bordeaux', 'Bordeaux', '거점에서 다녀오기|Day trip from a base', '보르도에서 기차로 약 30분입니다.|About 30 min by train from Bordeaux.'),
  ],
  caen: [
    a('성과 생피에르 성당 주변', 'Around the castle & Saint-Pierre', 'Château de Caen', '처음이라면|First visit', '성과 두 수도원, 식당가가 걸어서 닿습니다.|The castle, both abbeys and the restaurant streets on foot.'),
    a('캉역 주변', 'Around Caen station', 'Gare de Caen', '이동이 편함|Easy connections', '바이외·파리행 기차를 타기 좋고, 트램으로 시내에 갑니다.|Handy for trains to Bayeux and Paris, with the tram into town.'),
  ],
  riquewihr: [
    a('마을에서 묵기', 'In the village', 'Riquewihr', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁 골목이 조용합니다.|The lanes are quiet in the evening once the day-trippers leave.'),
    a('콜마르에서 다녀오기', 'Base in Colmar', 'Colmar', '거점에서 다녀오기|Day trip from a base', '콜마르에서 버스로 약 25분이지만 하루 몇 편뿐입니다.|About 25 min by bus from Colmar, but only a few a day.'),
  ],
  amboise: [
    a('앙부아즈 구시가', 'Amboise town', 'Château d’Amboise', '차로 고성 여행할 때|For driving to the châteaux', '슈농소·샹보르 등 가운데 고성들과 가깝고 느긋한 분위기입니다. 관광객이 많은 편입니다.|Close to the central châteaux such as Chenonceau and Chambord, with a relaxed feel; touristy.'),
    a('투르', 'Tours', 'Gare de Tours', '기차 여행·숙소와 식당이 많음|Trains, more hotels and food', '숙소와 식당이 훨씬 많고 기차 연결이 좋으며 서쪽 고성으로 가기 편합니다. 역과 플뤼므로 광장 사이가 편합니다.|Far more hotels and restaurants, better trains and easier for the western châteaux; between the station and Place Plumereau is handy.'),
  ],
  bayeux: [
    a('바이외 구시가', 'Bayeux town', 'Cathédrale de Bayeux', '노르망디 상륙 해변 거점|Base for the D-Day beaches', '폭격을 피한 옛 시가지에 식당이 많고 상륙 해변 투어가 역에서 출발합니다. 해변을 오가는 버스는 드물어 렌터카나 투어가 필요합니다.|An old town spared by the bombing, with good restaurants and tours leaving from the station; coast buses are rare, so you need a car or tour.'),
  ],
  honfleur: [
    a('옹플뢰르 (항구 뒤쪽 골목)', 'Honfleur (a few streets back from the harbour)', 'Vieux Bassin, Honfleur', '노르망디 해안 거점|Base for the Normandy coast', '옛 항구 마을이라 묵어 볼 만하고 에트르타(차로 1시간 15분), 도빌(30분)로 다녀오기 좋습니다. 항구 바로 앞은 붐비니 몇 블록 뒤가 조용하고 저렴합니다.|A harbour town worth staying in, with Étretat (1¼ hours by car) and Deauville (30 minutes) nearby; a few streets back from the crowded harbour is quieter and cheaper.'),
  ],
  etretat: [
    a('옹플뢰르·르아브르에서 다녀오기', 'Day trip from Honfleur or Le Havre', 'Le Havre', '기차가 닿지 않는 곳|No train station', '기차역이 없어 르아브르에서 버스나 차(30분)로, 옹플뢰르에서 차로 1시간 15분쯤입니다. 절벽 길은 바람이 세고 위험한 곳이 있습니다.|No train: bus or 30 minutes by car from Le Havre, or about 1¼ hours from Honfleur; the cliff paths are windy with dangerous drops.'),
  ],
  'saint-malo': [
    a('성벽 안 (앵트라 뮈로스)', 'Intra-Muros (walled town)', 'Intra-Muros, Saint-Malo', '처음 가는 여행에 추천|Best for a first visit', '성벽 안 옛 시가지라 대성당과 해변을 걸어서 다닙니다. 가장 붐비고 성수기에는 빨리 차며 차로 들어가기 어렵습니다.|The walled old town with the cathedral and beaches on foot; the busiest area, books up fast in season, and hard to drive into.'),
    a('르 실롱 해변', 'Le Sillon seafront', 'Le Sillon, Saint-Malo', '바다 전망과 해변|Sea views and the beach', '성벽 바로 옆 긴 해변을 따라 바다 전망 호텔과 스파가 있습니다. 인기가 많아 일찍 예약해야 합니다.|Sea-view hotels and spas along the long beach next to the ramparts; popular, so book well ahead.'),
  ],
  arcachon: [
    a('보르도에서 다녀오기', 'Day trip from Bordeaux', 'Bordeaux Saint-Jean', '당일치기로 충분|Fine as a day trip', '보르도에서 50km, 기차로 45분쯤이라 필라 사구와 시내를 하루에 볼 수 있습니다. 만 전체를 보려면 더 머물러야 합니다.|About 50 km and 45 minutes by train from Bordeaux, so the Dune du Pilat and the town fit in a day; seeing the whole bay needs longer.'),
  ],
  bonifacio: [
    a('항구 (마리나)', 'Marina (lower town)', 'Port de Bonifacio', '식당과 보트 투어|Restaurants and boat trips', '요트 항구를 따라 식당과 상점이 있고 해식 동굴 보트 투어가 출발합니다. 걷기 편합니다.|Waterfront restaurants and shops along the yacht harbour, where boats leave for the sea caves; easier walking.'),
    a('오트 빌 (구시가)', 'Haute Ville (old town)', 'Haute Ville, Bonifacio', '절벽 위 옛 시가지|Clifftop old town', '아라곤 왕의 계단과 성벽, 옛 교회가 바로 옆입니다. 가파른 돌길이고 성수기 낮에는 붐빕니다.|Next to the King of Aragon Steps, the ramparts and old churches; steep cobbles, and crowded on peak-season days.'),
  ],
  'san-gimignano': [
    a('피렌체·시에나에서 다녀오기', 'Day trip from Florence or Siena', 'Firenze Santa Maria Novella', '당일치기로 많이 감|The usual day trip', '피렌체에서 60km쯤이라 차나 투어로 시에나와 묶어 다녀오는 경우가 많습니다. 투어는 마을에서 머무는 시간이 2시간 안팎으로 짧습니다.|About 60 km from Florence, often combined with Siena by car or tour; tours leave only about two hours in town.'),
  ],
  spoleto: [
    a('구시가', 'Old town', 'Spoleto centro storico', '처음 가는 여행에 추천|Best for a first visit', '대성당과 다리, 요새가 걸어서 닿습니다. 기차역은 아래 새 시가에 있어 에스컬레이터와 버스로 오릅니다.|The cathedral, bridge and fortress on foot; the station is in the lower town, linked by escalators and buses.'),
  ],
  assisi: [
    a('아시시 구시가', 'Assisi old town', 'Basilica di San Francesco, Assisi', '관광객이 떠난 저녁|Evenings after the crowds', '낮의 관광객이 떠난 뒤 조용한 순례 도시를 봅니다. 로마 테르미니역에서 직행 기차가 있습니다.|See the quiet pilgrim town after the day crowds leave; direct trains run from Roma Termini.'),
    a('피렌체에서 다녀오기', 'Day trip from Florence', 'Firenze Santa Maria Novella', '시간이 없을 때|When time is short', '투어로 하루에 다녀올 수 있습니다. 기차는 갈아타야 합니다.|Day tours run from Florence; by train you need to change.'),
  ],
  orvieto: [
    a('로마에서 다녀오기', 'Day trip from Rome', 'Roma Termini', '당일치기로 충분|Fine as a day trip', '테르미니역에서 거의 매시간 기차가 있고 1시간 반쯤 걸립니다. 6~7시간이면 대성당과 지하 도시, 전망을 봅니다.|Trains almost hourly from Termini take about 1½ hours; 6–7 hours covers the cathedral, the underground and the views.'),
    a('오르비에토 구시가', 'Orvieto old town', 'Duomo di Orvieto', '관광객이 떠난 저녁|Evenings after the crowds', '당일 관광객이 떠난 저녁에 한적한 골목과 노을을 즐깁니다. 역에서 구시가까지는 푸니쿨라로 오르는데, 2026년 6월부터 정비 중이라 그동안은 대체 버스를 탑니다.|Quiet lanes and sunsets once the day-trippers leave; the funicular up from the station is shut for maintenance since June 2026, so take the replacement bus.'),
  ],
  ostuni: [
    a('구시가', 'Old town', 'Ostuni centro storico', '처음 가는 여행에 추천|Best for a first visit', '하얀 골목 안 숙소에서 저녁 산책을 합니다. 계단이 많고 차가 못 들어갑니다.|Stay inside the white lanes for evening walks; lots of steps and no car access.'),
  ],
  alberobello: [
    a('트룰리 숙소', 'A night in a trullo', 'Rione Monti, Alberobello', '특별한 하룻밤|A one-off stay', '원뿔 지붕 집 트룰로에서 묵어 볼 수 있습니다. 낮에는 관광객이 많고 식당이 적습니다.|Sleep in one of the cone-roofed trulli; crowded by day, with fewer places to eat.'),
    a('모노폴리에서 다녀오기', 'Base in Monopoli', 'Monopoli', '식당 많은 바닷가 거점|Seaside base with more food', '현지 분위기의 항구 마을로 식당이 많고 알베로벨로까지 차로 40분쯤입니다. 차가 있으면 편합니다.|A lived-in harbour town with more restaurants, about 40 minutes’ drive to Alberobello; easiest with a car.'),
  ],
  'polignano-a-mare': [
    a('폴리냐노 구시가', 'Polignano old town', 'Lama Monachile, Polignano a Mare', '절벽 마을 풍경|The clifftop town', '바리에서 기차로 오기 쉽고 절벽 위 옛 마을에 묵습니다. 보행자 구역이라 거리 소음이 있고 해변 말고 할 거리는 적습니다.|Easy by train from Bari, staying in the clifftop old town; pedestrian streets mean some noise, and there’s little beyond the beaches.'),
    a('모노폴리', 'Monopoli', 'Monopoli', '주차 쉬운 거점|Base with easier parking', '폴리냐노에서 남쪽으로 차로 15분, 바리에서 45분쯤이라 풀리아 여행 거점으로 좋고 주차장이 많습니다.|15 minutes south by car and 45 from Bari, a good central Puglia base with plenty of parking.'),
  ],
  stresa: [
    a('스트레사 호숫가·선착장 주변', 'Stresa lakefront & ferry pier', 'Piazza Marconi, Stresa', '보로메오 섬 배편 거점|Base for the Borromean Islands', '선착장에서 이솔라 벨라 등 섬으로 배가 자주 다니고 구시가 식당까지 걸어갑니다.|Frequent boats to Isola Bella and the other islands leave from the pier, with old-town restaurants on foot.'),
  ],
  sirmione: [
    a('시르미오네 구시가', 'Sirmione old town', 'Castello Scaligero, Sirmione', '관광객이 떠난 저녁과 아침|Evenings and mornings without crowds', '낮에는 매우 붐비지만 해 질 녘부터 다음 날 오전까지 한적합니다. 반도 안에는 차량 통행 제한이 있어 밖에 주차해야 합니다.|Packed by day but quiet from sunset to mid-morning; driving is restricted on the peninsula, so park outside.'),
    a('베로나에서 다녀오기', 'Day trip from Verona', 'Verona Porta Nuova', '당일치기 가능|Doable as a day trip', '데센차노 델 가르다역까지 기차로 26분쯤이고, 역에서 마을까지 10km라 버스나 택시를 탑니다.|About 26 minutes by train to Desenzano del Garda, then 10 km by bus or taxi to the town.'),
  ],
  portofino: [
    a('산타 마르게리타 리구레', 'Santa Margherita Ligure', 'Santa Margherita Ligure', '기차역 있는 거점|Base with a train station', '가장 가까운 기차역이 있고 숙소가 다양하며 포르토피노보다 저렴합니다. 버스가 15분 간격, 배로 15분쯤입니다.|The nearest train station, more choice and cheaper than Portofino; buses every 15 minutes or a 15-minute ferry.'),
    a('포르토피노 마을', 'Portofino village', 'Portofino', '작은 항구에서 묵기|Staying in the harbour', '작은 항구 마을이라 숙소가 매우 적고 비쌉니다.|A tiny harbour village with very few, very expensive rooms.'),
  ],
  modena: [
    a('볼로냐에서 다녀오기', 'Day trip from Bologna', 'Bologna Centrale', '당일치기 쉬움|An easy day trip', '기차로 30분쯤이고 역에서 중심가까지 걸어서 10~15분입니다. 대성당과 그란데 광장은 3~4시간이면 봅니다.|About 30 minutes by train, then 10–15 minutes’ walk; the cathedral and Piazza Grande take 3–4 hours.'),
    a('모데나 역사 지구', 'Modena centro storico', 'Piazza Grande, Modena', '식당과 시장이 걸어서|Food and markets on foot', '대성당과 알비넬리 시장, 트라토리아를 걸어서 다닙니다. 차량 통행 제한(ZTL)이 있어 주차가 어렵습니다.|The cathedral, the Albinelli market and trattorias on foot; inside the ZTL, so parking is hard.'),
  ],
  parma: [
    a('파르마 역사 지구', 'Parma centro storico', 'Piazza Duomo, Parma', '음식 여행으로 묵을 때|For a food-focused stay', '대성당과 세례당, 광장과 식당을 걸어서 다닙니다.|The cathedral, the baptistery, the squares and restaurants on foot.'),
    a('볼로냐에서 다녀오기', 'Day trip from Bologna', 'Bologna Centrale', '당일치기로 충분|Fine as a day trip', '기차로 1시간쯤이라 대성당과 점심, 산책 위주라면 하루로 충분합니다.|About an hour by train; a day is enough for the Duomo, lunch and a stroll.'),
  ],
  cortona: [
    a('구시가', 'Old town', 'Cortona centro storico', '마을에서 묵기|Stay in the town', '언덕 위 마을이라 저녁 골목과 전망이 좋습니다. 기차역은 아래 카무차에 있어 버스나 택시를 탑니다.|A hilltop town with lovely evening lanes and views; the station is down in Camucia, so take a bus or taxi.'),
  ],
  montepulciano: [
    a('성벽 안 구시가', 'Inside the walls', 'Montepulciano centro storico', '걸어서 다니기|Walk to everything', '그란데 광장과 와인 저장고, 식당을 걸어서 다닙니다. 차가 들어갈 수 없어 성벽 밖에 주차해야 하고, 언덕이 가파르며 밤에 시끄러울 수 있습니다.|Piazza Grande, the wine cellars and restaurants on foot; cars cannot enter, so park outside the walls, and the streets are steep and can be noisy at night.'),
    a('주변 농가 숙소 (아그리투리스모)', 'Farm stays nearby', 'Montepulciano agriturismo', '조용함·발도르차 전망|Quiet, Val d’Orcia views', '조용하고 전망이 좋으며 대개 더 쌉니다. 차가 꼭 있어야 합니다.|Quiet, with views and usually lower prices; you need a car.'),
  ],
  gubbio: [
    a('구시가', 'Old town', 'Gubbio centro storico', '마을에서 묵기|Stay in the town', '광장과 케이블카가 걸어서 닿고, 당일 손님이 떠난 저녁이 조용합니다.|The square and cable car on foot, and quiet evenings once day-trippers leave.'),
  ],
  perugia: [
    a('구시가 (첸트로 스토리코)', 'Centro storico', 'Perugia centro storico', '처음이라면|First visit', '11월 4일 광장과 코르소 반누치를 걸어서 다닙니다. 언덕과 계단이 많고 차로 들어가기 어려우며 값이 더 나갑니다. 7월 움브리아 재즈 기간에는 일찍 예약하세요.|Piazza IV Novembre and Corso Vannucci on foot; hilly with many steps, hard to reach by car and pricier. Book early for Umbria Jazz in July.'),
  ],
  tropea: [
    a('절벽 위 구시가', 'Old town on the cliff', 'Tropea centro storico', '처음·전망|First visit, views', '골목과 전망대를 걸어서 다닙니다. 해변은 계단으로 내려갑니다.|Lanes and viewpoints on foot; the beaches are down a long stairway.'),
    a('절벽 아래 해변', 'Beachfront below', 'Tropea lungomare', '해수욕|Beach days', '바다가 바로 앞입니다. 구시가로 올라가는 계단이 가파릅니다.|The sea on the doorstep; steep stairs back up to the old town.'),
  ],
  cefalu: [
    a('구시가', 'Old town', 'Cefalù centro storico', '차 없이 여행|Travelling without a car', '대성당과 식당이 가깝고 분위기가 좋습니다. 오래된 숙소가 많고 바람이 잘 안 통해 더울 수 있으니 에어컨을 확인하세요. 차량 진입 제한 구역입니다.|Close to the cathedral and restaurants, full of atmosphere; many rooms are old and stuffy, so check for air conditioning. Cars are restricted.'),
    a('신시가·해변 쪽', 'New town by the beach', 'Cefalù lungomare', '해변·주차|Beach and parking', '해변이 가깝고 주차가 쉬우며 구시가까지 10분쯤 걷습니다.|Near the beach and easier to park, about a 10-minute walk to the old town.'),
    a('팔레르모에서 다녀오기', 'Base in Palermo', 'Palermo Centrale', '도시 거점|City base', '기차로 1시간쯤이라 당일치기가 쉽습니다. 볼거리와 밤 문화는 팔레르모가 더 많습니다.|About an hour by train, an easy day trip; Palermo has more sights and nightlife.'),
  ],
  alghero: [
    a('구시가', 'Old town', 'Alghero centro storico', '걸어서 구경·식당|Sights and dining on foot', '차 없는 구역이라 걷기 좋고 항구도 가깝습니다.|Car-free and walkable, close to the marina.'),
    a('리도 산조반니', 'Lido San Giovanni', 'Lido San Giovanni, Alghero', '해변|Beach', '리도 해변과 마리아 피아 해변이 가깝고 해변 산책로가 있습니다. 구시가까지 1.5km쯤이라 걷거나 버스를 탑니다.|Near Lido and Maria Pia beaches with a seafront promenade; the old town is about 1.5 km away on foot or by bus.'),
  ],
  vicenza: [
    a('구시가', 'Centro storico', 'Vicenza centro storico', '걸어서 팔라디오 건축 보기|Palladio on foot', '작은 도시라 주요 건물과 식당을 모두 걸어서 갑니다. 차량 제한으로 조용하지만 값이 더 나갑니다.|A small city where the sights and restaurants are all walkable; quiet thanks to traffic limits but pricier.'),
    a('기차역 주변', 'Near the station', 'Vicenza stazione', '가성비·기차 이동|Value, rail trips', '더 싸고 베네치아(약 50분)·베로나·파도바 기차 여행에 편합니다. 분위기는 덜합니다.|Cheaper and handy for trains to Venice (about 50 minutes), Verona and Padua; less atmosphere.'),
  ],
  ferrara: [
    a('구시가', 'Centro storico', 'Ferrara centro storico', '대성당·에스테 성 걸어서|Cathedral and castle on foot', '대성당과 에스테 성이 가깝고 자전거로 다니기 좋습니다. 주차 되는 숙소는 적습니다.|Close to the cathedral and Castello Estense and great by bike; few hotels have parking.'),
  ],
  mantua: [
    a('구시가', 'Centro storico', 'Mantova centro storico', '처음이라면|First visit', '두칼레 궁전과 광장들을 걸어서 다니고 저녁 분위기가 좋습니다.|The Ducal Palace and squares on foot, with a lively evening scene.'),
    a('호숫가', 'By the lakes', 'Lago di Mezzo, Mantova', '조용함|Quieter', '호수 산책이 좋고 저녁이 조용합니다. 두칼레 궁전까지 10분쯤 걷습니다.|Lakeside walks and quiet evenings, about a 10-minute walk to the Ducal Palace.'),
  ],
  urbino: [
    a('성벽 안 구시가', 'Inside the walls', 'Urbino centro storico', '저녁의 조용한 분위기|Quiet evenings', '두칼레 궁전과 라파엘로의 집이 가깝습니다. 숙소가 적어 일찍 예약해야 하고, 언덕이 가팔라 짐이 많으면 힘듭니다.|Close to the Ducal Palace and Raphael’s house; rooms are few, so book early, and the hills are steep with heavy bags.'),
  ],
  olbia: [
    a('올비아 시내', 'Olbia town', 'Olbia centro', '공항·항구·가격|Airport, port, prices', '공항과 배편이 가깝고 숙소 가격대가 다양합니다. 해변은 차로 다닙니다.|Close to the airport and ferries with rooms at every price; beaches are a drive away.'),
    a('산테오도로', 'San Teodoro', 'San Teodoro, Sardinia', '해변·밤 문화|Beaches and nightlife', '남쪽으로 차로 30분쯤, 라 친타·칼라 브란딘키 해변이 가깝고 코스타 스메랄다보다 쌉니다. 차가 있어야 편합니다.|About 30 minutes south by car, near La Cinta and Cala Brandinchi and cheaper than the Costa Smeralda; best with a car.'),
  ],
  amalfi: [
    a('아말피 마을', 'Amalfi town', 'Amalfi', '해안 한가운데|On the coast itself', '포지타노보다 덜 비싸고 배·버스가 모이는 곳입니다. 폼페이 등 다른 곳으로는 멀어 불편할 수 있습니다.|Less pricey than Positano and a ferry and bus hub, but farther from places like Pompeii.'),
    a('포지타노', 'Positano', 'Positano', '풍경·특별한 여행|Views, special trips', '가장 아름답지만 가장 비싸고 붐비며 계단과 비탈이 많습니다.|The most beautiful and the most expensive and crowded, with many steps.'),
    a('소렌토에서 다녀오기', 'Base in Sorrento', 'Sorrento', '가성비·짧은 일정|Value, short trips', '더 크고 걷기 쉬운 도시로 나폴리·폼페이 기차가 있어 편합니다. 포지타노까지 1시간쯤 걸릴 수 있습니다.|A bigger, walkable town with trains to Naples and Pompeii; Positano can be an hour away.'),
  ],
  ortisei: [
    a('마을 중심', 'Village centre', 'Ortisei centre', '처음 가는 여행에 추천|Best for a first visit', '세체다·알페 디 시우시 케이블카와 버스 정류장이 걸어서 닿습니다.|The Seceda and Alpe di Siusi cable cars and the bus stop on foot.'),
  ],
  merano: [
    a('구시가 (포르티치 거리 주변)', 'Old town (around Via dei Portici)', 'Via dei Portici, Merano', '처음 가는 여행에 추천|Best for a first visit', '아케이드 거리와 강변 산책로, 온천이 걸어서 닿습니다.|The arcades, river promenades and spa on foot.'),
  ],
  trento: [
    a('구시가 (두오모 광장 주변)', 'Old town (around Piazza del Duomo)', 'Piazza del Duomo, Trento', '처음 가는 여행에 추천|Best for a first visit', '광장과 성, 기차역이 걸어서 닿습니다.|The square, castle and station on foot.'),
  ],
  cortina: [
    a('시내 중심 (코르소 이탈리아)', 'Town centre (Corso Italia)', 'Corso Italia, Cortina d’Ampezzo', '차 없이 여행|Without a car', '카페·식당·상점이 모여 있습니다. 베네치아에서 직행버스가 옵니다. 값이 비쌉니다.|Cafés, restaurants and shops, with direct buses from Venice; expensive.'),
  ],
  stavanger: [
    a('보겐 항구·시내', 'Vågen harbour and centre', 'Vågen, Stavanger', '처음이라면|First visit', '항구를 따라 식당·바와 옛 창고 건물이 늘어서 있고 걸어서 다 다닙니다. 주말과 행사 때는 시끄러울 수 있습니다.|Restaurants, bars and old warehouses line the harbour and everything is walkable; lively at weekends and during events.'),
    a('옛 스타방에르 (감레 스타방에르)', 'Old Stavanger', 'Gamle Stavanger', '조용함|Quieter', '하얀 목조 주택과 자갈길이 있는 조용한 동네입니다. 숙소가 적습니다.|A quiet area of white wooden houses and cobbled lanes; few places to stay.'),
  ],
  trondheim: [
    a('미드트뷔엔 (시내 중심)', 'Midtbyen (centre)', 'Midtbyen, Trondheim', '처음이라면·교통|First visit, transport', '중앙역과 식당·상점이 가깝고 숙소 종류가 다양합니다. 주말에는 시끄럽고 주차가 비쌉니다.|Close to the station, restaurants and shops with every kind of hotel; noisy at weekends and parking is costly.'),
    a('바클란데트', 'Bakklandet', 'Bakklandet, Trondheim', '분위기·조용함|Character, quieter', '강 건너 알록달록한 목조 주택 동네로 시내까지 몇 분이면 걷습니다. 숙소와 주차 공간이 적습니다.|The colourful wooden-house quarter across the river, a few minutes’ walk from the centre; few rooms and little parking.'),
  ],
  alesund: [
    a('브로순데트 운하 주변 구시가', 'Old centre by Brosundet', 'Brosundet, Ålesund', '걸어서 아르누보 거리 보기|Art Nouveau streets on foot', '주요 볼거리와 악슬라 전망대 오르는 길이 걸어서 닿습니다. 여름에는 몇 달 전에 방이 찹니다.|The main sights and the path up Mt Aksla are walkable; rooms sell out months ahead in summer.'),
  ],
  flam: [
    a('플롬 마을 (항구 앞)', 'Flåm village', 'Flåm', '한적한 저녁·아침|Quiet evenings and mornings', '당일 관광객이 떠난 저녁과 이른 아침을 즐길 수 있고 플롬 철도·피오르 유람선이 바로 앞입니다. 숙소가 적어 6~8월엔 일찍 찹니다.|Enjoy the village once day-trippers leave, with the Flåm Railway and fjord boats on the doorstep; few rooms, so June–August fills early.'),
    a('아울란', 'Aurland', 'Aurland, Norway', '더 조용함·차 여행|Quieter, by car', '대형 크루즈와 관광버스가 서지 않는 조용한 마을로 플롬까지 차로 10분쯤입니다. 차가 있어야 편합니다.|A quiet village without cruise ships or tour buses, about 10 minutes’ drive from Flåm; best with a car.'),
  ],
  turku: [
    a('시내 중심·아우라강 변', 'Centre and the Aura river', 'Turku city centre', '처음이라면|First visit', '식당·카페가 모여 있고 강변 산책로를 따라 대성당과 박물관까지 걷습니다.|Cafés and restaurants close at hand, with the riverside promenade leading to the cathedral and museums.'),
  ],
  tampere: [
    a('시내 중심', 'City centre', 'Tampere keskusta', '교통·쇼핑|Transport and shopping', '기차역이 걸어서 닿고 숙소가 많습니다. 주말에 시끄럽고 값이 더 나갑니다.|The station is walkable and there are many hotels; noisy at weekends and pricier.'),
    a('핀레이손 옛 공장 지구', 'Finlayson', 'Finlayson, Tampere', '박물관·조용한 저녁|Museums, calm evenings', '옛 공장 건물에 박물관과 카페가 있고 시내가 가깝습니다. 숙소가 적습니다.|Museums and cafés in old mill buildings close to the centre; fewer places to stay.'),
  ],
  porvoo: [
    a('헬싱키에서 다녀오기', 'Base in Helsinki', 'Helsinki city centre', '당일치기로 충분|A day is enough', '버스로 1시간쯤이고 여름에는 마켓 광장에서 증기선도 다닙니다. 구시가는 반나절이면 걸어서 봅니다.|About an hour by bus, and in summer a steamship leaves from Market Square; the old town takes half a day on foot.'),
    a('포르보 구시가', 'Porvoo old town', 'Porvoo old town', '느긋한 하룻밤|A slower overnight', '당일 관광객이 떠난 저녁이 조용하고 식당·B&B가 많습니다. 다도해까지 둘러볼 때 좋습니다.|Quiet once day visitors leave, with good restaurants and B&Bs; handy for exploring the archipelago.'),
  ],
  naantali: [
    a('투르쿠에서 다녀오기', 'Base in Turku', 'Turku city centre', '당일치기|Day trip', '시내버스로 약 30분이라 투르쿠에 묵고 다녀오기 쉽습니다.|About 30 minutes by city bus, so easy to visit from Turku.'),
    a('구시가와 항구', 'Old town & harbour', 'Naantali harbour', '바닷가 하룻밤|A night by the sea', '무민월드까지 걸어갈 수 있고 저녁 항구가 조용합니다.|Within walking distance of Moominworld, with a quiet harbour in the evening.'),
  ],
  rauma: [
    a('오래된 라우마 주변', 'Around Old Rauma', 'Vanha Rauma', '걸어서 다 보기|Everything on foot', '구시가와 버스터미널, 식당이 모두 가깝습니다.|The old town, bus station and restaurants are all close.'),
  ],
  mariehamn: [
    a('시내 중심', 'Town centre', 'Mariehamn centrum', '교통이 편한 곳|Convenient', '항구와 박물관, 식당이 걸어서 가깝습니다.|The harbour, museums and restaurants are within walking distance.'),
  ],
  jyvaskyla: [
    a('역·시내 중심', 'Station & centre', 'Jyväskylä city centre', '교통이 편한 곳|Convenient', '교통센터와 보행자 거리, 하리우 언덕이 가깝습니다.|Close to the travel centre, the pedestrian streets and the Harju ridge.'),
  ],
  kuopio: [
    a('마켓 광장 주변', 'Around Market Square', 'Kuopio Market Square', '교통이 편한 곳|Convenient', '역과 항구, 식당이 걸어서 가깝습니다.|Within walking distance of the station, harbour and restaurants.'),
  ],
  savonlinna: [
    a('시내와 항구', 'Centre & harbour', 'Savonlinna Market Square', '걸어서 성까지|Walk to the castle', '마켓 광장과 항구에서 성까지 걸어서 15분 안팎입니다.|About 15 minutes’ walk from the market square and harbour to the castle.'),
  ],
  oulu: [
    a('마켓 광장·시내 중심', 'Market Square & centre', 'Oulu city centre', '교통이 편한 곳|Convenient', '역과 광장, 식당이 걸어서 가깝습니다.|The station, square and restaurants are within walking distance.'),
  ],
  kemi: [
    a('시내 중심', 'Town centre', 'Kemi city centre', '교통이 편한 곳|Convenient', '역과 바닷가 눈 성이 가깝습니다.|Close to the station and the seafront snow castle.'),
    a('로바니에미에서 다녀오기', 'Base in Rovaniemi', 'Rovaniemi city centre', '당일치기|Day trip', '쇄빙선 투어는 로바니에미 픽업 상품도 있습니다.|Icebreaker tours also offer pick-ups from Rovaniemi.'),
  ],
  levi: [
    a('레비 마을 중심', 'Levi village centre', 'Levi centre', '스키·식당|Skiing & restaurants', '곤돌라와 상점, 식당이 모두 걸어서 가깝습니다.|The gondolas, shops and restaurants are all within walking distance.'),
  ],
  inari: [
    a('이나리 마을', 'Inari village', 'Inari', '박물관 옆|By the museum', '시이다와 사요스, 호숫가가 모두 걸어서 가깝습니다. 숙소가 적어 일찍 예약하세요.|Siida, Sajos and the lakeshore are all within walking distance; rooms are few, so book early.'),
  ],
  seinajoki: [
    a('세이네요키 시내', 'Seinäjoki centre', 'Seinäjoki', '처음 가는 여행에 추천|Best for a first visit', '역과 알토 센터가 걸어서 닿습니다.|The station and the Aalto Centre on foot.'),
  ],
  jakobstad: [
    a('야콥스타드 시내', 'Jakobstad centre', 'Jakobstad', '처음 가는 여행에 추천|Best for a first visit', '스카타와 항구가 걸어서 닿습니다.|Skata and the harbour on foot.'),
  ],
  kokkola: [
    a('코콜라 시내', 'Kokkola centre', 'Kokkola', '처음 가는 여행에 추천|Best for a first visit', '역과 네리스탄이 걸어서 닿습니다.|The station and Neristan on foot.'),
  ],
  raahe: [
    a('라헤에서 묵기', 'In Raahe', 'Raahe', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('오울루에서 다녀오기', 'Base in Oulu', 'Oulu', '거점에서 다녀오기|Day trip from a base', '버스로 약 1시간 10분입니다.|About 1 hr 10 min by bus.'),
  ],
  kajaani: [
    a('카야니 시내', 'Kajaani centre', 'Kajaani', '처음 가는 여행에 추천|Best for a first visit', '역과 성터, 강변이 걸어서 닿습니다.|The station, castle ruins and river on foot.'),
  ],
  espoo: [
    a('에스포에서 묵기', 'In Espoo', 'Espoo / Esbo', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('헬싱키에서 다녀오기', 'Base in Helsinki', 'Helsinki', '거점에서 다녀오기|Day trip from a base', '메트로로 타피올라까지 약 15분입니다.|About 15 min by metro to Tapiola.'),
  ],
  jarvenpaa: [
    a('예르벤페에서 묵기', 'In Järvenpää', 'Järvenpää', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('헬싱키에서 다녀오기', 'Base in Helsinki', 'Helsinki', '거점에서 다녀오기|Day trip from a base', '근교 열차로 약 30분입니다.|About 30 min by commuter train.'),
  ],
  loviisa: [
    a('로비사 시내', 'Loviisa centre', 'Loviisa', '처음 가는 여행에 추천|Best for a first visit', '버스터미널과 옛 시가지가 가깝습니다.|Near the bus station and the old town.'),
  ],
  parainen: [
    a('파라이넨에서 묵기', 'In Parainen', 'Parainen / Pargas', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('투르쿠에서 다녀오기', 'Base in Turku', 'Turku', '거점에서 다녀오기|Day trip from a base', '버스로 약 30~40분입니다.|About 30–40 min by bus.'),
  ],
  uusikaupunki: [
    a('우시카우풍키에서 묵기', 'In Uusikaupunki', 'Uusikaupunki', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('투르쿠에서 다녀오기', 'Base in Turku', 'Turku', '거점에서 다녀오기|Day trip from a base', '버스로 약 1시간 10분입니다.|About 1 hr 10 min by bus.'),
  ],
  hamina: [
    a('하미나에서 묵기', 'In Hamina', 'Hamina', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('코트카에서 다녀오기', 'Base in Kotka', 'Kotka', '거점에서 다녀오기|Day trip from a base', '버스로 약 30분입니다.|About 30 min by bus.'),
  ],
  kouvola: [
    a('코우볼라 시내', 'Kouvola centre', 'Kouvola', '처음 가는 여행에 추천|Best for a first visit', '역이 가까워 베를라·레포베시를 오가기 편합니다.|Near the station, handy for Verla and Repovesi.'),
  ],
  joensuu: [
    a('요엔수 시내', 'Joensuu centre', 'Joensuu', '처음 가는 여행에 추천|Best for a first visit', '역과 시장 광장, 카렐리쿰이 걸어서 닿습니다.|The station, market square and Carelicum on foot.'),
  ],
  tornio: [
    a('토르니오 시내', 'Tornio centre', 'Tornio', '처음 가는 여행에 추천|Best for a first visit', '교회와 국경이 걸어서 닿습니다.|The church and the border on foot.'),
  ],
  punkaharju: [
    a('푼카하르유에서 묵기', 'In Punkaharju', 'Punkaharju', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('사본린나에서 다녀오기', 'Base in Savonlinna', 'Savonlinna', '거점에서 다녀오기|Day trip from a base', '기차나 버스로 약 30분입니다.|About 30 min by train or bus.'),
  ],
  iisalmi: [
    a('이이살미에서 묵기', 'In Iisalmi', 'Iisalmi', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('쿠오피오에서 다녀오기', 'Base in Kuopio', 'Kuopio', '거점에서 다녀오기|Day trip from a base', '기차로 약 1시간입니다.|About 1 hr by train.'),
  ],
  nurmes: [
    a('누르메스 시내', 'Nurmes centre', 'Nurmes', '처음 가는 여행에 추천|Best for a first visit', '역과 목조 마을, 봄바 하우스가 가깝습니다.|Near the station, the wooden quarter and the Bomba house.'),
  ],
  lieksa: [
    a('리에크사 시내', 'Lieksa centre', 'Lieksa', '처음 가는 여행에 추천|Best for a first visit', '역과 박물관이 가깝습니다.|Near the station and the museum.'),
  ],
  ilomantsi: [
    a('일로만치에서 묵기', 'In Ilomantsi', 'Ilomantsi', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('요엔수에서 다녀오기', 'Base in Joensuu', 'Joensuu', '거점에서 다녀오기|Day trip from a base', '버스로 약 1시간 15분입니다.|About 1 hr 15 min by bus.'),
  ],
  kristinestad: [
    a('크리스티넨카우풍키에서 묵기', 'In Kristinestad', 'Kristinestad / Kristiinankaupunki', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('바사에서 다녀오기', 'Base in Vaasa', 'Vaasa', '거점에서 다녀오기|Day trip from a base', '버스로 약 1시간 40분입니다.|About 1 hr 40 min by bus.'),
  ],
  heinola: [
    a('헤이놀라에서 묵기', 'In Heinola', 'Heinola', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('라티에서 다녀오기', 'Base in Lahti', 'Lahti', '거점에서 다녀오기|Day trip from a base', '버스로 약 35분입니다.|About 35 min by bus.'),
  ],
  kalajoki: [
    a('히에카새르캣', 'Hiekkasärkät', 'Kalajoen Hiekkasärkät', '처음 가는 여행에 추천|Best for a first visit', '해변과 휴양 시설이 모여 있습니다.|Beside the beach and holiday facilities.'),
  ],
  kuhmo: [
    a('쿠모 시내', 'Kuhmo centre', 'Kuhmo', '처음 가는 여행에 추천|Best for a first visit', '유민케코와 아트 센터가 가깝습니다.|Near Juminkeko and the arts centre.'),
  ],
  sodankyla: [
    a('소단퀼레 마을', 'Sodankylä village', 'Sodankylä', '처음 가는 여행에 추천|Best for a first visit', '교회와 미술관이 걸어서 닿습니다.|The church and gallery on foot.'),
  ],
  hetta: [
    a('헤타 마을', 'Hetta village', 'Hetta', '처음 가는 여행에 추천|Best for a first visit', '자연 센터와 호숫가가 가깝습니다.|Near the nature centre and the lake.'),
  ],
  utsjoki: [
    a('우츠요키 마을', 'Utsjoki village', 'Utsjoki', '처음 가는 여행에 추천|Best for a first visit', '교회와 강, 다리가 가깝습니다.|Near the church, river and bridge.'),
  ],
  salla: [
    a('살라 툰투리', 'Sallatunturi', 'Sallatunturi', '처음 가는 여행에 추천|Best for a first visit', '스키장과 국립공원 트레일이 가깝습니다.|Near the ski slopes and park trails.'),
  ],
  eckero: [
    a('에케뢰에서 묵기', 'In Eckerö', 'Eckerö', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('마리에함에서 다녀오기', 'Base in Mariehamn', 'Mariehamn', '거점에서 다녀오기|Day trip from a base', '버스로 약 40분입니다.|About 40 min by bus.'),
  ],
  uppsala: [
    a('스톡홀름에서 다녀오기', 'Base in Stockholm', 'Stockholm Central Station', '당일치기|Day trip', '기차로 40~50분입니다. 스톡홀름 교통 구역 밖이라 요금을 더 내야 합니다.|40–50 minutes by train; it lies outside the Stockholm fare zone, so the ticket costs extra.'),
    a('대성당·퓌리스강 주변', 'Around the cathedral and Fyris river', 'Uppsala centrum', '걸어서 대학 도시 구경|The university town on foot', '대성당과 박물관, 정원, 대학 건물을 걸어서 다닙니다.|The cathedral, museums, gardens and university buildings on foot.'),
  ],
  kiruna: [
    a('키루나 시내', 'Kiruna town', 'Kiruna centrum', '투어 출발·식당|Tour pick-ups, restaurants', '투어 대부분이 시내에서 출발하고 식당·상점이 가깝습니다. 숙소가 많지 않아 일찍 예약하세요.|Most tours leave from town and restaurants and shops are close; rooms are limited, so book early.'),
    a('유카스예르비', 'Jukkasjärvi', 'Jukkasjärvi', '아이스호텔·조용한 마을|Ice Hotel, quiet village', '키루나에서 동쪽으로 20분쯤, 아이스호텔과 사미 마을이 있습니다.|About 20 minutes east of Kiruna, home to the Ice Hotel and a Sámi village.'),
    a('아비스코', 'Abisko', 'Abisko', '국립공원·산 풍경|National park, mountains', '국립공원과 산 풍경이 좋습니다. 상점과 편의시설이 적습니다.|National park and mountain scenery; few shops and services.'),
  ],
  falun: [
    a('시내 중심', 'Town centre', 'Falun centrum', '교통이 편한 곳|Convenient', '기차역과 광장, 식당이 가깝고 광산까지 걸어갈 수 있습니다.|Close to the station, square and restaurants, with the mine within walking distance.'),
  ],
  lund: [
    a('말뫼에서 다녀오기', 'Base in Malmö', 'Malmö Centralstation', '당일치기|Day trip', '기차로 약 12분이라 말뫼에 묵고 다녀오기 쉽습니다.|About 12 minutes by train, so easy to visit from a base in Malmö.'),
    a('대성당 주변', 'Around the cathedral', 'Lund centrum', '걸어서 다 보기|Everything on foot', '역과 대성당, 박물관이 모두 걸어서 10분 안입니다.|The station, cathedral and museums are all within a 10-minute walk.'),
  ],
  ystad: [
    a('구시가', 'Old town', 'Ystad centrum', '걸어서 다 보기|Everything on foot', '역과 항구, 구시가가 모두 가깝습니다.|The station, harbour and old town are all close together.'),
  ],
  kalmar: [
    a('크바르놀멘 (구시가 섬)', 'Kvarnholmen', 'Kvarnholmen Kalmar', '걸어서 다 보기|Everything on foot', '역과 대성당, 식당이 모인 섬 구시가로, 성까지 걸어갑니다.|The island old town with the station, cathedral and restaurants, a walk from the castle.'),
    a('욀란드 보리홀름', 'Borgholm, Öland', 'Borgholm', '섬 여름 휴가|Island summer', '여름 휴가지 분위기의 섬 마을입니다. 버스가 적어 차가 편합니다.|A summer-holiday island town; buses are few, so a car helps.'),
  ],
  karlskrona: [
    a('트로쇠 섬 시내', 'Trossö town centre', 'Trossö Karlskrona', '걸어서 다 보기|Everything on foot', '역과 광장, 해군 박물관이 모인 중심 섬입니다.|The central island with the station, square and naval museum.'),
  ],
  visby: [
    a('성벽 안 구시가', 'Inside the walls', 'Visby innerstad', '분위기|Atmosphere', '중세 골목 안에서 묵습니다. 여름엔 일찍 예약하세요.|Stay among the medieval lanes; book early for summer.'),
    a('항구 근처', 'By the harbour', 'Visby hamn', '교통이 편한 곳|Convenient', '페리 터미널과 버스가 가깝고 성벽까지 걸어갑니다.|Close to the ferry terminal and buses, a walk from the walls.'),
  ],
  'hoga-kusten': [
    a('도크스타·스쿨레베리에트 주변', 'Docksta & Skuleberget', 'Docksta', '자연|Nature', '산과 국립공원 출발점이 가깝습니다. 차가 있으면 편합니다.|Close to the hill and national park trailheads; easiest with a car.'),
    a('외른셸스비크', 'Örnsköldsvik', 'Örnsköldsvik', '교통이 편한 곳|Convenient', '기차역과 식당이 있는 해안 도시로, 북쪽 거점으로 좋습니다.|A coastal town with a station and restaurants, a good northern base.'),
  ],
  are: [
    a('오레 마을', 'Åre village', 'Åre torg', '스키·교통|Skiing & transport', '역과 케이블카, 슬로프가 모두 걸어서 갈 수 있습니다.|The station, cable car and slopes are all within walking distance.'),
  ],
  lulea: [
    a('시내 중심', 'City centre', 'Luleå centrum', '교통이 편한 곳|Convenient', '역과 식당, 항구가 가깝고 감멜스타드까지 버스가 다닙니다.|Close to the station, restaurants and harbour, with buses to Gammelstad.'),
  ],
  abisko: [
    a('아비스코 투리스트스타숀', 'Abisko Turiststation', 'Abisko Turiststation', '자연·교통|Nature & transport', '역과 국립공원 입구, 산장이 함께 있습니다. 숙소가 적어 일찍 예약하세요.|The station, park entrance and lodge are together; rooms are few, so book early.'),
    a('아비스코 마을', 'Abisko village', 'Abisko Östra', '조용한 마을|Quiet village', '작은 상점과 숙소가 있는 마을입니다.|The village with a small shop and guesthouses.'),
  ],
  odense: [
    a('오덴세 시내 (오덴세 C)', 'Odense C (centre)', 'Odense C', '걸어서 다 보기|Everything on foot', '중앙역과 숙소 대부분, 식당·밤 문화가 모여 있고 안데르센 지구도 가깝습니다.|The station, most hotels, restaurants and nightlife, close to the Hans Christian Andersen quarter.'),
  ],
  roskilde: [
    a('코펜하겐에서 다녀오기', 'Base in Copenhagen', 'København H', '당일치기|Day trip', '중앙역에서 기차로 25~30분, 한 시간에 여러 대 있습니다. 코펜하겐 카드로 기차와 바이킹선 박물관이 됩니다. 여름 음악 축제 기간에는 숙소가 비쌉니다.|25–30 minutes by train from Central Station with several trains an hour; the Copenhagen Card covers the train and the Viking Ship Museum. Rooms get pricey during the summer festival.'),
  ],
  skagen: [
    a('스카겐 시내', 'Skagen town', 'Skagen', '항구·해변|Harbour, beaches', '항구와 노란 집들 사이에 숙소가 있고 그레넨까지 버스·자전거로 갑니다.|Places to stay between the harbour and the yellow houses, with buses or bikes to Grenen.'),
  ],
  ribe: [
    a('리베 옛 시가', 'Ribe old town', 'Ribe', '옛 시가 분위기|Historic atmosphere', '대성당 둘레 옛 집을 고친 숙소가 있어 저녁 산책하기 좋습니다.|Hotels in old houses round the cathedral, lovely for an evening stroll.'),
  ],
  billund: [
    a('레고랜드 주변', 'By Legoland', 'Billund', '가족 여행|Family trips', '레고랜드와 공항 가까이에 테마 호텔과 휴양 시설이 모여 있습니다.|Theme hotels and holiday resorts cluster near Legoland and the airport.'),
  ],
  bornholm: [
    a('뢴네·구드옘', 'Rønne or Gudhjem', 'Rønne', '섬 여행|Island stay', '항구 도시 뢴네가 교통이 편하고, 북쪽 해안 구드옘은 분위기가 좋습니다.|Rønne, the port town, is handiest; Gudhjem on the north coast has more charm.'),
  ],
  debrecen: [
    a('시내 중심 (코슈트 광장)', 'Centre (Kossuth Square)', 'Kossuth tér, Debrecen', '걸어서 구경|Sights on foot', '대개혁교회와 데리 박물관, 카페·식당을 걸어서 다닙니다.|The Great Reformed Church, Déri Museum, cafés and restaurants on foot.'),
    a('너지에르되 (큰 숲)', 'Nagyerdő (Great Forest)', 'Nagyerdő, Debrecen', '숲·온천|Park and spa', '숲 공원과 온천 시설 근처로 조용합니다. 시내까지 2km쯤입니다.|A quiet area by the park and spa, about 2 km from the centre.'),
  ],
  pecs: [
    a('구시가 (세체니 광장 주변)', 'Old town (Széchenyi Square)', 'Széchenyi tér, Pécs', '걸어서 구경|Sights on foot', '세계유산 초기 기독교 묘지와 대성당, 광장이 걸어서 닿습니다.|The World Heritage early Christian tombs, the cathedral and the square are all walkable.'),
  ],
  szeged: [
    a('시내 중심 (돔 광장·티서강 변)', 'Centre (Dóm Square and the Tisza)', 'Dóm tér, Szeged', '처음이라면|First visit', '봉헌 교회와 보행자 거리, 강변이 가깝고 숙박비가 비교적 저렴합니다.|Close to the Votive Church, the pedestrian street and the river, at fairly modest prices.'),
  ],
  tihany: [
    a('마을에서 묵기', 'In the town', 'Tihany', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('발라톤퓌레드에서 다녀오기', 'Base in Balatonfüred', 'Balatonfüred', '거점에서 다녀오기|Day trip from a base', '버스로 약 15분입니다.|About 15 min by bus.'),
  ],
  holloko: [
    a('옛 마을 민박', 'Guesthouses in the old village', 'Hollókő', '마을에서 묵기|Stay in the village', '옛집을 고친 민박에서 묵으면 당일 손님이 떠난 저녁 마을을 볼 수 있습니다.|Sleep in a restored farmhouse to see the village once the day-trippers leave.'),
    a('부다페스트에서 다녀오기', 'Base in Budapest', 'Budapest', '거점에서 다녀오기|Day trip from a base', '버스로 약 2시간 30분이라 이른 출발이 필요합니다.|About 2 hrs 30 by bus, so start early.'),
  ],
  tokaj: [
    a('마을 중심 (코슈트 광장 주변)', 'Town centre (Kossuth Square)', 'Kossuth tér, Tokaj', '와인 저장고 가까이|Near the cellars', '저장고와 식당이 걸어서 닿아 시음 뒤 돌아가기 편합니다.|Cellars and restaurants on foot, so no trip back after a tasting.'),
  ],
  keszthely: [
    a('시내 중심 (궁전 주변)', 'Town centre (near the palace)', 'Keszthely centre', '처음 가는 여행에 추천|Best for a first visit', '궁전과 식당, 버스터미널이 가깝고 호숫가까지 걸어서 약 15분입니다.|Close to the palace, restaurants and the bus station; the lakeshore is about 15 min on foot.'),
    a('헤비즈', 'Hévíz', 'Hévíz', '온천 휴양|Spa stay', '온천 호텔이 모여 있어 온천 위주로 쉬기 좋습니다. 케스트헤이까지 버스로 약 30분입니다.|Spa hotels cluster here—good for a thermal break; about 30 min by bus to Keszthely.'),
  ],
  vac: [
    a('바츠에서 묵기', 'In Vác', 'Vác', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('부다페스트에서 다녀오기', 'Base in Budapest', 'Budapest Nyugati', '거점에서 다녀오기|Day trip from a base', '서역에서 기차로 약 30~40분입니다.|About 30–40 min by train from Nyugati station.'),
  ],
  tata: [
    a('터터에서 묵기', 'In Tata', 'Tata', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('부다페스트에서 다녀오기', 'Base in Budapest', 'Budapest Keleti', '거점에서 다녀오기|Day trip from a base', '기차로 약 1시간입니다.|About 1 hr by train.'),
  ],
  badacsony: [
    a('바다초니에서 묵기', 'In Badacsony', 'Badacsonytomaj', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('케스트헤이에서 다녀오기', 'Base in Keszthely', 'Keszthely', '거점에서 다녀오기|Day trip from a base', '버스로 약 1시간입니다.|About 1 hr by bus.'),
  ],
  pannonhalma: [
    a('판논할마에서 묵기', 'In Pannonhalma', 'Pannonhalma', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('죄르에서 다녀오기', 'Base in Győr', 'Győr', '거점에서 다녀오기|Day trip from a base', '기차로 약 40분입니다.|About 40 min by train.'),
  ],
  fertod: [
    a('페르퇴드에서 묵기', 'In Fertőd', 'Fertőd', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('쇼프론에서 다녀오기', 'Base in Sopron', 'Sopron', '거점에서 다녀오기|Day trip from a base', '버스로 약 1시간입니다.|About 1 hr by bus.'),
  ],
  siklos: [
    a('시클로시에서 묵기', 'In Siklós', 'Siklós', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('페치에서 다녀오기', 'Base in Pécs', 'Pécs', '거점에서 다녀오기|Day trip from a base', '버스로 약 1시간입니다.|About 1 hr by bus.'),
  ],
  siofok: [
    a('역과 호숫가 사이', 'Between the station and the lakeshore', 'Siófok Víztorony', '처음 가는 여행에 추천|Best for a first visit', '역과 호숫가, 물탑이 모두 걸어서 닿습니다.|The station, the lakeshore and the water tower are all on foot.'),
  ],
  szilvasvarad: [
    a('실바샤바러드에서 묵기', 'In Szilvásvárad', 'Szilvásvárad', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('에게르에서 다녀오기', 'Base in Eger', 'Eger', '거점에서 다녀오기|Day trip from a base', '버스로 약 1시간입니다.|About 1 hr by bus.'),
  ],
  hajduszoboszlo: [
    a('온천 단지 주변', 'Around the spa complex', 'Hungarospa Hajdúszoboszló', '처음 가는 여행에 추천|Best for a first visit', '온천과 호텔·식당이 모여 있습니다.|The spa, hotels and restaurants are all here.'),
  ],
  hortobagy: [
    a('호르토바지에서 묵기', 'In Hortobágy', 'Hortobágy', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('데브레첸에서 다녀오기', 'Base in Debrecen', 'Debrecen', '거점에서 다녀오기|Day trip from a base', '기차로 약 50분입니다.|About 50 min by train.'),
  ],
  gyula: [
    a('성과 온천 주변', 'Around the castle and the spa', 'Várfürdő Gyula', '처음 가는 여행에 추천|Best for a first visit', '성과 온천, 시내가 모두 걸어서 닿습니다.|The castle, the spa and the centre are all on foot.'),
  ],
  szombathely: [
    a('중앙 광장 주변', 'Around Fő tér', 'Fő tér Szombathely', '처음 가는 여행에 추천|Best for a first visit', '대성당과 이세움, 식당이 모두 걸어서 닿습니다.|The cathedral, the Iseum and restaurants are all on foot.'),
  ],
  sarvar: [
    a('온천 주변', 'Around the spa', 'Sárvári Gyógy- és Wellnessfürdő', '처음 가는 여행에 추천|Best for a first visit', '온천 호텔이 모여 있고 성까지 걸어서 약 15분입니다.|The spa hotels are here; the castle is about 15 min on foot.'),
  ],
  oriszentpeter: [
    a('외리센트페테르에서 묵기', 'In Őriszentpéter', 'Őriszentpéter', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('솜버트헤이에서 다녀오기', 'Base in Szombathely', 'Szombathely', '거점에서 다녀오기|Day trip from a base', '버스로 약 1시간 30분입니다.|About 1 hr 30 by bus.'),
  ],
  zirc: [
    a('지르츠에서 묵기', 'In Zirc', 'Zirc', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('베스프렘에서 다녀오기', 'Base in Veszprém', 'Veszprém', '거점에서 다녀오기|Day trip from a base', '버스로 약 35분입니다.|About 35 min by bus.'),
  ],
  mohacs: [
    a('모하치에서 묵기', 'In Mohács', 'Mohács', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('페치에서 다녀오기', 'Base in Pécs', 'Pécs', '거점에서 다녀오기|Day trip from a base', '버스로 약 1시간 20분입니다.|About 1 hr 20 by bus.'),
  ],
  szigetvar: [
    a('시게트바르에서 묵기', 'In Szigetvár', 'Szigetvár', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('페치에서 다녀오기', 'Base in Pécs', 'Pécs', '거점에서 다녀오기|Day trip from a base', '버스로 약 1시간입니다.|About 1 hr by bus.'),
  ],
  kaposvar: [
    a('중앙 거리 주변', 'Around Fő utca', 'Kossuth tér Kaposvár', '처음 가는 여행에 추천|Best for a first visit', '광장과 극장, 박물관이 모두 걸어서 닿습니다.|The square, the theatre and the museum are all on foot.'),
  ],
  mezokovesd: [
    a('메죄쾨베슈드에서 묵기', 'In Mezőkövesd', 'Mezőkövesd', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('에게르에서 다녀오기', 'Base in Eger', 'Eger', '거점에서 다녀오기|Day trip from a base', '버스로 약 50분입니다.|About 50 min by bus.'),
  ],
  nyiregyhaza: [
    a('코슈트 광장 주변', 'Around Kossuth tér', 'Kossuth tér Nyíregyháza', '처음 가는 여행에 추천|Best for a first visit', '시내 중심에서 쇼슈토까지 버스로 약 15분입니다.|Sóstó is about 15 min by bus from the centre.'),
  ],
  eger: [
    a('구시가 (도보 광장 주변)', 'Old town (Dobó Square)', 'Dobó tér, Eger', '성·광장·식당|Castle, square, restaurants', '에게르 성과 바로크 광장, 식당이 걸어서 닿습니다.|Eger Castle, the Baroque square and restaurants on foot.'),
    a('미녀의 계곡 근처', 'Near the Valley of Beautiful Women', 'Szépasszony-völgy, Eger', '와인 저장고|Wine cellars', '와인 저장고가 바로 앞이라 돌아갈 걱정이 없습니다. 시내까지 걸어서 20~30분이고 숙소가 적습니다.|The wine cellars on your doorstep, so no trip back after tasting; 20–30 minutes’ walk to town and few rooms.'),
  ],
  'karlovy-vary': [
    a('온천 지구 (콜로나다 주변)', 'Spa quarter (the colonnades)', 'Mlýnská kolonáda, Karlovy Vary', '온천 문화|Spa culture', '물레방아·시장 콜로나다와 온천 산책로, 카페가 모여 있습니다. 큰길 쪽보다 계곡 쪽 방이 조용합니다.|The Mill and Market colonnades, spring walks and cafés; rooms facing the valley are quieter than those on the road.'),
  ],
  dover: [
    a('시내와 해안가', 'Town centre & seafront', 'Dover seafront', '페리 타기 전에 묵기 좋음|Handy before a ferry', '역과 항구, 성 아래 시내가 가깝습니다. 저녁 식당은 많지 않습니다.|Close to the station, the port and the town below the castle; few places to eat in the evening.'),
  ],
  canterbury: [
    a('시내 중심', 'City centre', 'Canterbury city centre', '저녁까지 느긋하게|A slower evening', '대성당과 옛 골목, 식당을 걸어서 다닙니다.|The cathedral, old lanes and restaurants on foot.'),
    a('런던에서 다녀오기', 'Base in London', 'London St Pancras', '당일치기|Day trip', '세인트판크라스에서 고속열차로 1시간이 안 걸려 하루면 충분히 봅니다.|Under an hour by high-speed train from St Pancras, so a day is plenty.'),
  ],
  windsor: [
    a('런던에서 다녀오기', 'Base in London', 'London Waterloo', '당일치기|Day trip', '워털루에서 직행열차로 55분쯤이고 두 역 모두 윈저성까지 걸어서 5분입니다.|About 55 minutes by direct train from Waterloo; both Windsor stations are a 5-minute walk from the castle.'),
  ],
  salisbury: [
    a('솔즈베리 시내', 'Salisbury centre', 'Salisbury city centre', '스톤헨지 버스 출발지|Stonehenge buses', '스톤헨지에는 숙소가 없고 투어 버스가 기차역과 시내에서 떠납니다. 술집 위층 방은 밤에 시끄러울 수 있습니다.|There is nowhere to stay at the stones; tour buses leave from the station and city centre. Rooms above pubs can be noisy at night.'),
  ],
  cotswolds: [
    a('모턴인마시', 'Moreton-in-Marsh', 'Moreton-in-Marsh', '차 없이 여행|Without a car', '코츠월드 마을 안에 있는 기차역으로 런던 패딩턴에서 직행열차가 오고, 801번 버스로 버턴·스토에 갑니다.|The one station inside a Cotswold town, with direct trains from London Paddington and the 801 bus to Bourton and Stow.'),
    a('버턴온더워터', 'Bourton-on-the-Water', 'Bourton-on-the-Water', '마을 산책|Village walks', '슬로터 마을과 스토까지 걷기 좋습니다. 일요일에는 버스가 적거나 다니지 않습니다.|Good walks to the Slaughters and Stow; buses are sparse or absent on Sundays.'),
  ],
  'stratford-upon-avon': [
    a('시내 중심', 'Town centre', 'Stratford-upon-Avon town centre', '셰익스피어 명소 걸어서|Shakespeare sights on foot', '셰익스피어 생가와 로열 셰익스피어 극장을 걸어서 갑니다.|Shakespeare’s Birthplace and the Royal Shakespeare Theatre on foot.'),
  ],
  'lake-district': [
    a('앰블사이드', 'Ambleside', 'Ambleside', '차 없이·한가운데|Car-free, central', '버스 연결이 좋고 카페·펍·아웃도어 상점이 많으며 산책로가 마을에서 시작합니다.|Good bus links, cafés, pubs and outdoor shops, with walks straight from town.'),
    a('케직', 'Keswick', 'Keswick', '북쪽 산·호수 걷기|Northern fells', '더웬트워터 호수까지 걸어서 15분, 펜리스역에서 버스로 옵니다.|A 15-minute walk to Derwentwater, reached by bus from Penrith station.'),
    a('윈더미어·보네스', 'Windermere and Bowness', 'Bowness-on-Windermere', '호수 위주 느긋한 여행|Relaxed, lake-focused', '기차역이 있고 호수 유람선 타기 좋습니다. 험한 산으로 가기는 조금 멉니다.|Has the rail station and lake cruises; the rugged fells are a bit farther.'),
  ],
  'st-ives': [
    a('항구·시내 중심', 'Harbour and centre', 'St Ives harbour', '처음이라면|First visit', '항구와 식당, 포스미어 해변이 걸어서 닿습니다. 여름에는 매우 붐비고 비쌉니다.|The harbour, restaurants and Porthmeor Beach on foot; very busy and expensive in summer.'),
    a('헤일', 'Hayle', 'Hayle, Cornwall', '더 조용하고 저렴|Quieter and cheaper', '차로 잠깐이거나 기차로 세인트어스에서 갈아타 옵니다.|A short drive away, or by train with a change at St Erth.'),
  ],
  'st-andrews': [
    a('구시가 (노스·사우스 스트리트)', 'Old town (North and South Street)', 'St Andrews town centre', '걸어서 다 보기|Everything on foot', '올드코스, 웨스트샌즈 해변, 대학, 대성당과 성 유적을 차 없이 걸어서 다닙니다.|The Old Course, West Sands, the university, cathedral and castle ruins, all without a car.'),
  ],
  conwy: [
    a('성벽 안 구시가', 'Inside the town walls', 'Conwy town centre', '저녁에도 성과 성벽 산책|Castle and walls in the evening', '성과 부두가 걸어서 몇 분이고 기차역도 있습니다. 숙소가 아주 적어 일찍 예약하세요.|The castle and quay are minutes apart and there is a station; very few rooms, so book early.'),
    a('랜디드노', 'Llandudno', 'Llandudno', '숙소·식당이 많음|More hotels and dining', '해변 산책로와 부두, 식당가가 있고 콘위까지 차로 15분쯤입니다. 걸어서는 못 갑니다.|Seafront promenade, pier and restaurants, about 15 minutes’ drive from Conwy; not walkable.'),
  ],
  snowdonia: [
    a('베투스이코이드', 'Betws-y-Coed', 'Betws-y-Coed', '처음·차 없이|First visit, car-free', '세 계곡이 만나는 가장 인기 있는 마을로 대중교통이 좋고 숙소가 가장 많습니다. 값이 더 나갑니다.|The most popular village, where three valleys meet, with good public transport and the most rooms; pricier.'),
    a('슬란베리스', 'Llanberis', 'Llanberis', '스노든산 오르기|Climbing Snowdon', '스노든 등산로와 산악열차가 마을에서 시작하고 호수와 슬레이트 박물관이 있습니다.|The Snowdon path and mountain railway start here, with a lake and the Slate Museum.'),
    a('베드겔레르트', 'Beddgelert', 'Beddgelert', '걷기·작은 마을|Walking, a small village', '두 강이 만나는 돌집 마을로 산책로가 많습니다. 숙소가 적습니다.|A stone-cottage village where two rivers meet, with many trails; few rooms.'),
  ],
  llangollen: [
    a('랭골렌 마을', 'Llangollen town', 'Llangollen', '처음이라면|First visit', '디강 다리 주변에 식당과 숙소가 모여 있고 보존 철도역이 가깝습니다.|Restaurants and rooms cluster around the Dee bridge, close to the heritage railway station.'),
  ],
  tenby: [
    a('성벽 안 구시가', 'Inside the walls', 'Tenby town centre', '항구·해변 걸어서|Harbour and beaches on foot', '항구와 해변, 식당이 가깝습니다. 7~8월에는 일찍 예약해야 합니다.|Close to the harbour, beaches and restaurants; book well ahead for July and August.'),
    a('노스클리프·에스플러네이드', 'North Cliff and the Esplanade', 'The Esplanade, Tenby', '바다 전망|Sea views', '성벽 바로 밖 절벽 위로 큰 호텔과 바다가 보이는 숙소가 많습니다.|Just outside the walls on the cliffs, with larger hotels and sea-view rentals.'),
  ],
  'giants-causeway': [
    a('부시밀스', 'Bushmills', 'Bushmills', '가장 가까움|Closest', '자이언츠 코즈웨이 바로 옆 마을입니다. 숙소가 적습니다.|The village right by the Causeway; few rooms.'),
    a('포트러시', 'Portrush', 'Portrush', '해변·식당·골프|Beaches, dining, golf', '코즈웨이에서 10km쯤 떨어진 해변 마을로 식당과 숙소가 더 많습니다.|A seaside town about 10 km from the Causeway with more restaurants and rooms.'),
    a('밸리캐슬', 'Ballycastle', 'Ballycastle, County Antrim', '조용한 해안·라슬린섬|Quiet coast, Rathlin Island', '16km쯤 떨어진 조용한 마을로 라슬린섬 배와 페어헤드가 가깝습니다.|A quieter town about 16 km away, close to the Rathlin ferry and Fair Head.'),
  ],
  portsmouth: [
    a('거니 워프·올드 포츠머스', 'Gunwharf Quays & Old Portsmouth', 'Gunwharf Quays', '처음이라면|First visit', '역과 조선소, 스피네이커 타워가 걸어서 닿습니다.|The station, the dockyard and the Spinnaker Tower on foot.'),
    a('사우스시', 'Southsea', 'Southsea', '해안가|Seafront', '디데이 스토리와 사우스시 성이 가깝습니다.|Close to the D-Day Story and Southsea Castle.'),
  ],
  penzance: [
    a('펜잔스 시내', 'Penzance town', 'Penzance', '처음이라면|First visit', '역과 버스 정류장이 가까워 주변을 다니기 좋습니다.|Close to the station and bus station for trips around the area.'),
  ],
  lincoln: [
    a('업힐(대성당 지구)', 'Uphill (Cathedral Quarter)', 'Bailgate Lincoln', '처음이라면|First visit', '대성당과 성 사이 옛 시가지로, 식당과 찻집이 많습니다.|The old quarter between cathedral and castle, with restaurants and tea rooms.'),
  ],
  oban: [
    a('오번 항구 주변', 'Oban harbour front', 'Oban', '처음이라면|First visit', '역·페리 터미널과 식당이 항구에 모여 있습니다.|The station, ferry terminal and restaurants are all on the harbour.'),
  ],
  newcastle: [
    a('시내 중심과 키사이드', 'City centre & Quayside', 'Grey Street Newcastle', '처음이라면|First visit', '역과 강변, 쇼핑가가 걸어서 닿습니다.|The station, riverside and shops on foot.'),
  ],
  'hadrians-wall': [
    a('헥섬', 'Hexham', 'Hexham', '처음이라면|First visit', '역과 식당이 있고 방벽까지 버스나 차로 갑니다.|Station and restaurants, with buses or a car to the wall.'),
  ],
  alnwick: [
    a('안윅 시내', 'Alnwick town', 'Alnwick', '처음이라면|First visit', '성과 정원, 헌책방이 걸어서 닿습니다.|Castle, gardens and bookshop on foot.'),
  ],
  haworth: [
    a('하워스 마을', 'Haworth village', 'Haworth', '처음이라면|First visit', '목사관과 찻집이 바로 옆입니다.|The parsonage and tea rooms on your doorstep.'),
  ],
  'peak-district': [
    a('베이크웰', 'Bakewell', 'Bakewell', '처음이라면|First visit', '버스가 모이고 채스워스·해던 홀이 가깝습니다.|Buses meet here, close to Chatsworth and Haddon Hall.'),
  ],
  birmingham: [
    a('시내 중심', 'City centre', 'Birmingham New Street', '처음이라면|First visit', '역과 운하, 쇼핑가가 걸어서 닿습니다.|The station, canals and shops on foot.'),
  ],
  warwick: [
    a('워릭 시내', 'Warwick town', 'Market Place Warwick', '처음이라면|First visit', '성과 옛 거리가 걸어서 닿습니다.|The castle and old streets on foot.'),
  ],
  norwich: [
    a('시내 중심', 'City centre', 'Norwich Market', '처음이라면|First visit', '대성당과 성, 시장이 걸어서 닿습니다.|The cathedral, castle and market on foot.'),
  ],
  winchester: [
    a('시내 중심', 'City centre', 'Winchester High Street', '처음이라면|First visit', '대성당과 대홀이 걸어서 닿습니다.|The cathedral and Great Hall on foot.'),
  ],
  rye: [
    a('구시가', 'Old town', 'High Street Rye', '처음이라면|First visit', '언덕 위 골목과 식당이 모여 있습니다.|The hilltop lanes and restaurants.'),
  ],
  wells: [
    a('대성당 주변', 'Around the cathedral', 'Market Place Wells', '처음이라면|First visit', '대성당과 주교관, 장터 광장이 걸어서 닿습니다.|The cathedral, palace and market square on foot.'),
  ],
  'jurassic-coast': [
    a('라임 레지스', 'Lyme Regis', 'Lyme Regis', '처음이라면|First visit', '해변과 코브, 박물관이 걸어서 닿습니다.|The beach, Cobb and museum on foot.'),
  ],
  'loch-lomond': [
    a('러스·밸로크', 'Luss & Balloch', 'Balloch', '처음이라면|First visit', '기차역과 선착장이 가깝습니다.|Close to the station and piers.'),
  ],
  dundee: [
    a('강변과 시내 중심', 'Waterfront & city centre', 'Dundee railway station', '처음이라면|First visit', '역과 박물관이 걸어서 닿습니다.|The station and museums on foot.'),
  ],
  pitlochry: [
    a('마을 중심', 'Town centre', 'Pitlochry', '처음이라면|First visit', '역과 상점가, 댐이 걸어서 닿습니다.|The station, high street and dam on foot.'),
  ],
  aberdeen: [
    a('시내 중심', 'City centre', 'Union Street Aberdeen', '처음이라면|First visit', '역과 항구, 상점가가 가깝습니다.|Close to the station, harbour and shops.'),
  ],
  speyside: [
    a('더프타운', 'Dufftown', 'Dufftown', '처음이라면|First visit', '증류소들이 가까운 작은 마을입니다.|A small town close to the distilleries.'),
  ],
  cairngorms: [
    a('에비모어', 'Aviemore', 'Aviemore', '처음이라면|First visit', '역과 상점, 산행 출발 버스가 모여 있습니다.|Station, shops and buses up the mountain.'),
  ],
  mull: [
    a('토버모리', 'Tobermory', 'Tobermory', '처음이라면|First visit', '항구 마을에 식당과 숙소가 모여 있습니다.|Restaurants and rooms around the harbour.'),
  ],
  arran: [
    a('브로딕', 'Brodick', 'Brodick', '처음이라면|First visit', '선착장과 버스가 모이는 섬의 중심 마을입니다.|The island’s main village, with the ferry and buses.'),
  ],
  islay: [
    a('보모어', 'Bowmore', 'Bowmore', '처음이라면|First visit', '섬 가운데 있어 증류소 어디로든 가기 좋습니다.|Central, handy for all the distilleries.'),
  ],
  orkney: [
    a('커크월', 'Kirkwall', 'Kirkwall', '처음이라면|First visit', '대성당과 버스 정류장, 식당이 모여 있습니다.|The cathedral, bus station and restaurants.'),
  ],
  swansea: [
    a('시내와 해안', 'City & seafront', 'Swansea Marina', '처음이라면|First visit', '역과 박물관이 가깝고 멈블스행 버스가 다닙니다.|Near the station and museums, with buses to Mumbles.'),
    a('멈블스', 'Mumbles', 'Mumbles', '바다 가까이|By the sea', '해변 마을에 묵으며 고워로 나갑니다.|Stay by the sea, handy for Gower.'),
  ],
  'brecon-beacons': [
    a('브레콘', 'Brecon', 'Brecon', '처음이라면|First visit', '버스와 식당이 모이는 국립공원 거점 마을입니다.|The park’s base town, with buses and restaurants.'),
  ],
  'hay-on-wye': [
    a('마을 중심', 'Town centre', 'Hay-on-Wye', '처음이라면|First visit', '책방과 성이 모두 걸어서 닿습니다.|The bookshops and castle all on foot.'),
  ],
  'st-davids': [
    a('도시 중심', 'City centre', 'St Davids', '처음이라면|First visit', '대성당과 식당이 걸어서 닿습니다.|The cathedral and restaurants on foot.'),
  ],
  aberystwyth: [
    a('해안가', 'Seafront', 'Aberystwyth Promenade', '처음이라면|First visit', '역과 해변, 철도가 걸어서 닿습니다.|The station, beach and railways on foot.'),
  ],
  caernarfon: [
    a('성벽 안 구시가', 'Old town inside the walls', 'Caernarfon', '처음이라면|First visit', '성과 항구, 철도역이 걸어서 닿습니다.|The castle, harbour and railway on foot.'),
  ],
  'strangford-lough': [
    a('뉴타우너즈', 'Newtownards', 'Newtownards', '처음이라면|First visit', '버스가 모이는 호수 북쪽 끝 마을입니다.|The town at the head of the lough, with bus links.'),
  ],
  'newcastle-mourne': [
    a('해변가', 'Seafront', 'Newcastle County Down', '처음이라면|First visit', '해변과 산행 출발점이 가깝습니다.|Close to the beach and the mountain paths.'),
  ],
  armagh: [
    a('시내 중심', 'City centre', 'The Mall Armagh', '처음이라면|First visit', '두 대성당과 천문대가 걸어서 닿습니다.|Both cathedrals and the observatory on foot.'),
  ],
  enniskillen: [
    a('시내 중심', 'Town centre', 'Enniskillen', '처음이라면|First visit', '성과 버스 정류장이 걸어서 닿습니다.|The castle and bus station on foot.'),
  ],
  derry: [
    a('성벽 안 구시가', 'Inside the walls', 'Walled City, Derry', '걸어서 성벽·식당|Walls and dining on foot', '성벽과 길드홀, 식당이 걸어서 닿습니다.|The walls, the Guildhall and restaurants on foot.'),
  ],
  kinsale: [
    a('시내 중심', 'Town centre', 'Kinsale town centre', '걸어서 식당·항구|Restaurants and harbour on foot', '식당과 항구, 버스 정류장이 걸어서 닿습니다. 찰스 요새는 실리 워크로 걸어갑니다.|Restaurants, the harbour and the bus stop on foot; walk to Charles Fort along the Scilly Walk.'),
  ],
  killarney: [
    a('시내 중심 (마켓 크로스 주변)', 'Town centre (around Market Cross)', 'Killarney town centre', '차 없이·펍|Car-free, pubs', '펍과 식당, 국립공원 입구가 걸어서 닿습니다. 차가 없다면 마켓 크로스에서 걸어서 15분 안쪽으로 고르세요. 7~8월에는 일찍 찹니다.|Pubs, restaurants and the national park on foot; without a car, stay within 15 minutes’ walk of Market Cross. July and August book up early.'),
  ],
  dingle: [
    a('시내 중심 (항구 주변)', 'Town centre (by the harbour)', 'Dingle town centre', '차 없이·펍|Car-free, pubs', '펍과 식당, 버스 정류장이 걸어서 닿습니다. 여름엔 일찍 찹니다.|Pubs, restaurants and the bus stop on foot; book early for summer.'),
  ],
  kilkenny: [
    a('시내 중심 (중세 마일)', 'City centre (Medieval Mile)', 'Medieval Mile, Kilkenny', '걸어서 성·대성당|Castle and cathedral on foot', '킬케니 성에서 세인트캐니스 대성당까지 이어지는 옛길이라 걸어서 다 봅니다.|The old street from Kilkenny Castle to St Canice’s Cathedral, all walkable.'),
  ],
  westport: [
    a('시내 중심 (옥타곤·더 몰 주변)', 'Town centre (Octagon & the Mall)', 'Westport town centre', '걸어서 펍·식당|Pubs and dining on foot', '펍과 식당, 자전거 대여점이 걸어서 닿습니다. 역도 시내에서 걸어서 약 10분입니다.|Pubs, restaurants and bike hire on foot; the station is about 10 min’s walk away.'),
  ],
  nafplio: [
    a('구시가 (신타그마 광장 주변)', 'Old town (Syntagma Square)', 'Syntagma Square, Nafplio', '처음이라면|First visit', '광장과 팔라미디 요새, 옛 성벽이 걸어서 닿습니다. 방이 작은 편이고 여름에는 일찍 예약해야 합니다.|The square, Palamidi fortress and old walls on foot; rooms are small and summer books up early.'),
  ],
  limerick: [
    a('시내 중심', 'City centre', 'Limerick city centre', '걸어서 성·밤 문화|Castle and nightlife on foot', '킹 존스 성과 오코넬 거리, 펍이 걸어서 닿습니다. 여름에는 일찍 예약하세요.|King John’s Castle, O’Connell Street and the pubs on foot; book early in summer.'),
  ],
  sounion: [
    a('아테네에서 다녀오기', 'Base in Athens', 'Athens city centre', '반나절 여행|Half-day trip', '차로 50~80분입니다. 대중교통이 불편해 차가 없으면 투어가 낫고, 해 질 녘 신전을 보고 돌아오는 버스를 놓치지 않게 조심하세요.|50–80 minutes by car. Buses are unreliable, so take a tour if you have no car, and don’t miss the bus back after sunset at the temple.'),
    a('수니온·라브리오', 'Sounio and Lavrio', 'Lavrio', '바닷가에서 하룻밤|A seaside night', '라브리오는 수니온에서 8km쯤인 항구 마을로 식당과 숙소가 있습니다.|Lavrio, a port town about 8 km away, has restaurants and places to stay.'),
  ],
  olympia: [
    a('고대 올림피아 마을', 'Ancient Olympia village', 'Archaia Olympia', '유적·박물관 걸어서|Site and museum on foot', '숙소 대부분이 유적과 박물관에서 걸어서 몇 분 거리입니다.|Most hotels are a few minutes’ walk from the site and the museum.'),
  ],
  zakopane: [
    a('크루프프키 거리 주변 (시내)', 'Around Krupówki (centre)', 'Krupówki, Zakopane', '걸어서 다니기|Walkable', '버스 터미널, 식당, 구바우프카 푸니쿨라, 등산로행 버스가 걸어서 닿습니다. 주말 밤에는 시끄럽습니다.|The bus station, restaurants, the Gubałówka funicular and buses to the trailheads on foot; noisy on weekend nights.'),
    a('코시치엘리스코', 'Kościelisko', 'Kościelisko', '조용함·산 풍경|Quiet, mountain views', '시내에서 떨어진 조용하고 경치 좋은 동네입니다. 시내까지 버스나 차로 다닙니다.|A calm, scenic area away from the bustle; reach town by bus or car.'),
  ],
  lublin: [
    a('구시가와 크라쿠프스키에 프셰드미에시치에', 'Old Town & Krakowskie Przedmieście', 'Stare Miasto, Lublin', '걸어서 다니기|Walkable', '구시가와 성, 중심 보행자 거리가 걸어서 닿습니다.|The Old Town, the castle and the main pedestrian street are all within walking distance.'),
  ],
  sopot: [
    a('바닷가 쪽 중심가', 'Centre near the pier', 'Sopot Molo', '처음 가는 여행에 추천|Best for a first visit', '잔교와 해변, 몬테카시노 거리가 걸어서 가깝습니다.|Pier, beach and Monte Cassino on foot.'),
    a('그단스크에서 다녀오기', 'Base in Gdańsk', 'Gdańsk Główne Miasto', '거점에서 다녀오기|Day trip from a base', '기차로 약 15분입니다.|About 15 min by train.'),
  ],
  gdynia: [
    a('시내 중심', 'Śródmieście', 'Śródmieście Gdynia', '처음 가는 여행에 추천|Best for a first visit', '역과 부두가 걸어서 가깝습니다.|Station and pier on foot.'),
    a('그단스크에서 다녀오기', 'Base in Gdańsk', 'Gdańsk Główne Miasto', '거점에서 다녀오기|Day trip from a base', '기차로 약 20~25분입니다.|About 20–25 min by train.'),
  ],
  szczecin: [
    a('시내 중심', 'City centre', 'Centrum Szczecin', '처음 가는 여행에 추천|Best for a first visit', '성과 테라스, 필하모니가 걸어서 가깝습니다.|Castle, terrace and philharmonic on foot.'),
    a('중앙역 주변', 'Near the main station', 'Szczecin Główny', '기차 여행|For rail travel', '강변 구시가까지 걸어서 갑니다.|The riverside old town is walkable.'),
  ],
  olsztyn: [
    a('구시가', 'Old Town', 'Stare Miasto Olsztyn', '처음 가는 여행에 추천|Best for a first visit', '성과 광장이 걸어서 가깝습니다.|Castle and square on foot.'),
    a('중앙역 주변', 'Near the main station', 'Olsztyn Główny', '기차 여행|For rail travel', '구시가까지 트램이나 걸어서 갑니다.|Tram or walk to the old town.'),
  ],
  katowice: [
    a('시내 중심', 'City centre', 'Śródmieście Katowice', '처음 가는 여행에 추천|Best for a first visit', '역과 문화 지구가 걸어서 가깝습니다.|Station and culture zone on foot.'),
    a('크라쿠프에서 당일치기', 'Day trip from Kraków', 'Kraków', '당일치기|As a day trip', '기차로 약 1시간입니다.|About an hour by train.'),
  ],
  tarnow: [
    a('구시가', 'Old Town', 'Stare Miasto Tarnów', '처음 가는 여행에 추천|Best for a first visit', '광장과 대성당이 걸어서 가깝습니다.|Square and cathedral on foot.'),
    a('크라쿠프에서 당일치기', 'Day trip from Kraków', 'Kraków', '당일치기|As a day trip', '기차로 약 50분입니다.|About 50 min by train.'),
  ],
  rzeszow: [
    a('구시가', 'Old Town', 'Rynek Rzeszów', '처음 가는 여행에 추천|Best for a first visit', '광장과 식당이 걸어서 가깝습니다.|Square and restaurants on foot.'),
    a('중앙역 주변', 'Near the main station', 'Rzeszów Główny', '기차 여행|For rail travel', '광장까지 걸어서 갑니다.|The square is walkable.'),
  ],
  przemysl: [
    a('구시가', 'Old Town', 'Rynek Przemyśl', '처음 가는 여행에 추천|Best for a first visit', '광장과 성, 박물관이 걸어서 가깝습니다.|Square, castle and museum on foot.'),
    a('제슈프에서 당일치기', 'Day trip from Rzeszów', 'Rzeszów', '당일치기|As a day trip', '기차로 약 1시간입니다.|About an hour by train.'),
  ],
  walbrzych: [
    a('브로츠와프에서 당일치기', 'Day trip from Wrocław', 'Wrocław', '당일치기|As a day trip', '기차로 약 1시간입니다.|About an hour by train.'),
    a('크시옹성 근처', 'Near Książ', 'Zamek Książ', '성에서 묵기|Stay by the castle', '성 안과 주변에 숙소가 있습니다.|Hotels in and around the castle.'),
  ],
  'jelenia-gora': [
    a('구시가', 'Old Town', 'Plac Ratuszowy Jelenia Góra', '처음 가는 여행에 추천|Best for a first visit', '광장과 식당이 걸어서 가깝습니다.|Square and restaurants on foot.'),
    a('치에플리체', 'Cieplice', 'Cieplice Śląskie-Zdrój', '온천과 휴식|Spa and rest', '온천 공원 옆이고 산이 더 가깝습니다.|By the spa park and closer to the hills.'),
  ],
  karpacz: [
    a('마을 중심', 'Village centre', 'Karpacz', '마을에서 묵기|Stay in the village', '등산로와 리프트가 가깝습니다.|Close to trails and the lift.'),
    a('옐레니아구라에서 다녀오기', 'Base in Jelenia Góra', 'Jelenia Góra', '거점에서 다녀오기|Day trip from a base', '버스로 약 25분입니다.|About 25 min by bus.'),
  ],
  gniezno: [
    a('포즈난에서 당일치기', 'Day trip from Poznań', 'Poznań', '당일치기|As a day trip', '기차로 약 30분입니다.|About 30 min by train.'),
    a('구시가', 'Old Town', 'Rynek Gniezno', '조용한 저녁|Quiet evenings', '대성당과 광장이 걸어서 가깝습니다.|Cathedral and square on foot.'),
  ],
  zamosc: [
    a('구시가', 'Old Town', 'Stare Miasto Zamość', '처음 가는 여행에 추천|Best for a first visit', '광장과 성벽이 걸어서 가깝습니다.|Square and walls on foot.'),
    a('루블린에서 당일치기', 'Day trip from Lublin', 'Lublin', '당일치기|As a day trip', '기차나 버스로 약 2시간입니다.|About 2 hours by train or bus.'),
  ],
  'kazimierz-dolny': [
    a('마을에서 묵기', 'In the town', 'Kazimierz Dolny', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('루블린에서 다녀오기', 'Base in Lublin', 'Lublin', '거점에서 다녀오기|Day trip from a base', '푸와비를 거쳐 1시간 30분쯤입니다.|About 1 hr 30 via Puławy.'),
  ],
  sandomierz: [
    a('구시가', 'Old Town', 'Rynek Sandomierz', '처음 가는 여행에 추천|Best for a first visit', '광장과 대성당이 걸어서 가깝습니다.|Square and cathedral on foot.'),
    a('크라쿠프에서 다녀오기', 'Base in Kraków', 'Kraków', '거점에서 다녀오기|Day trip from a base', '버스로 약 2시간 45분입니다.|About 2 hr 45 by bus.'),
  ],
  bialowieza: [
    a('마을에서 묵기', 'In the village', 'Białowieża', '마을에서 묵기|Stay in the village', '아침 일찍 숲에 들어가기 좋습니다.|Good for an early start in the forest.'),
  ],
  leba: [
    a('마을에서 묵기', 'In the village', 'Łeba', '마을에서 묵기|Stay in the village', '모래 언덕에 아침 일찍 가기 좋습니다.|Good for an early start at the dunes.'),
  ],
  swinoujscie: [
    a('온천 지구', 'Spa quarter', 'Dzielnica Nadmorska Świnoujście', '처음 가는 여행에 추천|Best for a first visit', '해변과 산책로 바로 앞입니다.|Right by the beach and promenade.'),
  ],
  kolobrzeg: [
    a('해변 쪽 온천 지구', 'Spa quarter by the beach', 'Dzielnica Uzdrowiskowa Kołobrzeg', '처음 가는 여행에 추천|Best for a first visit', '해변과 잔교가 걸어서 가깝습니다.|Beach and pier on foot.'),
  ],
  frombork: [
    a('엘블롱크에서 다녀오기', 'Base in Elbląg', 'Elbląg', '거점에서 다녀오기|Day trip from a base', '버스로 갑니다.|By bus.'),
    a('마을에서 묵기', 'In the town', 'Frombork', '마을에서 묵기|Stay in the village', '저녁 석호 풍경이 좋습니다.|Lovely lagoon evenings.'),
  ],
  mikolajki: [
    a('호숫가', 'Waterfront', 'Mikołajki', '마을에서 묵기|Stay in the village', '항구와 식당이 걸어서 가깝습니다.|Harbour and restaurants on foot.'),
  ],
  elblag: [
    a('구시가', 'Old Town', 'Stare Miasto Elbląg', '처음 가는 여행에 추천|Best for a first visit', '구시가와 식당이 걸어서 가깝습니다.|Old town and restaurants on foot.'),
  ],
  bialystok: [
    a('시내 중심', 'City centre', 'Centrum Białystok', '처음 가는 여행에 추천|Best for a first visit', '궁전과 광장이 걸어서 가깝습니다.|Palace and square on foot.'),
  ],
  tykocin: [
    a('비아위스토크에서 다녀오기', 'Base in Białystok', 'Białystok', '거점에서 다녀오기|Day trip from a base', '버스로 약 50분입니다.|About 50 min by bus.'),
  ],
  plock: [
    a('구시가', 'Old Town', 'Stare Miasto Płock', '처음 가는 여행에 추천|Best for a first visit', '대성당과 강변이 걸어서 가깝습니다.|Cathedral and river on foot.'),
  ],
  lowicz: [
    a('바르샤바에서 당일치기', 'Day trip from Warsaw', 'Warsaw', '당일치기|As a day trip', '기차로 약 45분입니다.|About 45 min by train.'),
  ],
  kielce: [
    a('시내 중심', 'City centre', 'Centrum Kielce', '처음 가는 여행에 추천|Best for a first visit', '궁전과 시엔키에비차 거리가 걸어서 가깝습니다.|Palace and Sienkiewicza Street on foot.'),
  ],
  pszczyna: [
    a('카토비체에서 당일치기', 'Day trip from Katowice', 'Katowice', '당일치기|As a day trip', '기차로 약 45분입니다.|About 45 min by train.'),
  ],
  swidnica: [
    a('브로츠와프에서 당일치기', 'Day trip from Wrocław', 'Wrocław', '당일치기|As a day trip', '기차로 약 1시간입니다.|About an hour by train.'),
  ],
  klodzko: [
    a('구시가', 'Old Town', 'Stare Miasto Kłodzko', '처음 가는 여행에 추천|Best for a first visit', '요새와 다리가 걸어서 가깝습니다.|Fortress and bridge on foot.'),
  ],
  opole: [
    a('구시가', 'Old Town', 'Rynek Opole', '처음 가는 여행에 추천|Best for a first visit', '광장과 강변이 걸어서 가깝습니다.|Square and river on foot.'),
  ],
  'zielona-gora': [
    a('구시가', 'Old Town', 'Stary Rynek Zielona Góra', '처음 가는 여행에 추천|Best for a first visit', '광장과 식당이 걸어서 가깝습니다.|Square and restaurants on foot.'),
  ],
  torun: [
    a('구시가 (스타레 미아스토)', 'Old town (Stare Miasto)', 'Stare Miasto, Toruń', '처음이라면|First visit', '구시청과 시장 광장, 튜턴 기사단 성터를 걸어서 다닙니다.|The Old Town Hall, Market Square and the Teutonic castle ruins on foot.'),
  ],
  sibenik: [
    a('구시가', 'Old town', 'Šibenik old town', '처음이라면|First visit', '대성당과 요새를 걸어서 다니고 버스터미널도 가깝습니다. 계단이 많습니다.|The cathedral and fortresses are walkable and the bus station is close; expect lots of steps.'),
    a('스크라딘에서 묵기', 'Skradin', 'Skradin', '크르카 국립공원 가까이|Close to Krka', '크르카 공원 배가 출발하는 작은 마을로, 아침 일찍 폭포에 닿기 좋습니다.|The small town where the Krka park boat leaves, handy for reaching the falls early.'),
  ],
  rovinj: [
    a('구시가', 'Old town', 'Rovinj old town', '처음이라면|First visit', '차 없는 반도 위 구시가로 분위기가 좋습니다. 바·식당·청소차 소리로 밤에 시끄러울 수 있습니다.|The car-free old town on its peninsula, full of atmosphere; bars, restaurants and street cleaning can be noisy at night.'),
    a('물리니·구시가 남쪽 해변', 'Mulini and the south shore', 'Mulini beach, Rovinj', '조용함·해변|Quieter, beaches', '해변 산책로를 따라 구시가까지 15분쯤 걷고 해변과 숲 공원이 가깝습니다.|About 15 minutes’ walk along the shore to the old town, close to beaches and the forest park.'),
  ],
  korcula: [
    a('구시가에서 묵기', 'In the old town', 'Korčula', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('두브로브니크에서 다녀오기', 'Base in Dubrovnik', 'Dubrovnik old town', '거점에서 다녀오기|Day trip from a base', '쾌속선으로 약 2시간이며 봄~가을에 다닙니다.|About 2 hours by catamaran, running spring to autumn.'),
  ],
  samobor: [
    a('자그레브에서 당일치기', 'Day trip from Zagreb', 'Zagreb', '당일치기|As a day trip', '버스로 약 30분입니다.|About 30 min by bus.'),
    a('구시가', 'Old town', 'Samobor', '조용한 저녁|Quiet evenings', '광장과 성 오르는 길이 걸어서 가깝습니다.|Square and castle path on foot.'),
  ],
  krapina: [
    a('자그레브에서 당일치기', 'Day trip from Zagreb', 'Zagreb', '당일치기|As a day trip', '기차로 약 1시간 15분이며 자보크에서 갈아탑니다.|About 1 hr 15 by train, changing at Zabok.'),
    a('크라피나 시내', 'Krapina centre', 'Krapina', '조용한 저녁|Quiet evenings', '박물관까지 걸어서 갑니다.|The museum is walkable.'),
  ],
  karlovac: [
    a('즈비예즈다 구시가', 'Zvijezda old town', 'Zvijezda Karlovac', '처음 가는 여행에 추천|Best for a first visit', '역과 강, 구시가가 걸어서 가깝습니다.|Station, rivers and old town on foot.'),
    a('자그레브에서 당일치기', 'Day trip from Zagreb', 'Zagreb', '당일치기|As a day trip', '기차·버스로 약 1시간 15분입니다.|About 1 hr 15 by train or bus.'),
  ],
  varazdin: [
    a('구시가', 'Old town', 'Varaždin', '처음 가는 여행에 추천|Best for a first visit', '성·광장·묘지가 걸어서 가깝습니다.|Castle, square and cemetery on foot.'),
    a('자그레브에서 당일치기', 'Day trip from Zagreb', 'Zagreb', '당일치기|As a day trip', '버스로 약 1시간 30분입니다.|About 1 hr 30 by bus.'),
  ],
  rijeka: [
    a('시내 중심(코르조)', 'City centre (Korzo)', 'Korzo Rijeka', '처음 가는 여행에 추천|Best for a first visit', '버스터미널·항구·박물관이 걸어서 가깝습니다.|Bus station, port and museums on foot.'),
    a('오파티야에서 묵기', 'Stay in Opatija', 'Opatija', '바닷가 휴양|Seaside resort', '버스로 약 35분입니다.|About 35 min by bus.'),
  ],
  opatija: [
    a('룽고마레 중심', 'Central Lungomare', 'Opatija', '처음 가는 여행에 추천|Best for a first visit', '공원·해변·버스 정류장이 걸어서 가깝습니다.|Park, beaches and bus stop on foot.'),
    a('리예카에서 당일치기', 'Day trip from Rijeka', 'Rijeka', '당일치기|As a day trip', '버스로 약 35분입니다.|About 35 min by bus.'),
  ],
  krk: [
    a('크르크 구시가', 'Krk old town', 'Krk', '처음 가는 여행에 추천|Best for a first visit', '버스터미널과 항구가 걸어서 가깝습니다.|Bus station and harbour on foot.'),
    a('바슈카', 'Baška', 'Baška', '해변|Beaches', '섬 남쪽의 긴 자갈 해변 마을입니다.|A long pebble-beach village in the south of the island.'),
  ],
  rab: [
    a('라브 구시가', 'Rab old town', 'Rab', '처음 가는 여행에 추천|Best for a first visit', '항구와 종탑이 걸어서 가깝습니다.|Harbour and bell towers on foot.'),
    a('로파르', 'Lopar', 'Lopar', '모래 해변|Sandy beaches', '모래 해변 바로 옆입니다.|Right by the sandy beaches.'),
  ],
  omis: [
    a('스플리트에서 당일치기', 'Day trip from Split', 'Split', '당일치기|As a day trip', '버스로 약 30분입니다.|About 30 min by bus.'),
    a('구시가', 'Old town', 'Omiš', '조용한 저녁|Quiet evenings', '요새와 강이 걸어서 가깝습니다.|Fortresses and river on foot.'),
  ],
  makarska: [
    a('리바 주변', 'Around the Riva', 'Makarska', '처음 가는 여행에 추천|Best for a first visit', '해변과 버스터미널이 걸어서 가깝습니다.|Beaches and bus station on foot.'),
    a('브렐라', 'Brela', 'Brela', '조용한 해변|Quieter beaches', '마카르스카에서 버스로 20분쯤입니다.|About 20 min by bus from Makarska.'),
  ],
  bol: [
    a('볼 항구 주변', 'Around Bol harbour', 'Bol', '처음 가는 여행에 추천|Best for a first visit', '선착장과 즐라트니 라트 산책로가 가깝습니다.|Near the pier and the promenade to Zlatni Rat.'),
    a('스플리트에서 당일치기', 'Day trip from Split', 'Split', '당일치기|As a day trip', '쾌속선으로 약 1시간입니다.|About 1 hr by catamaran.'),
  ],
  vis: [
    a('비스 항구', 'Vis harbour', 'Vis', '처음 가는 여행에 추천|Best for a first visit', '스플리트행 배가 출발합니다.|Ferries to Split leave from here.'),
    a('코미자', 'Komiža', 'Komiža', '푸른 동굴 가까이|Close to the Blue Cave', '푸른 동굴행 배가 많이 출발합니다.|Many Blue Cave boats leave from here.'),
  ],
  osijek: [
    a('시내 중심', 'City centre', 'Osijek', '처음 가는 여행에 추천|Best for a first visit', '성당과 강변이 가깝고 트브르자까지 걸어서 갑니다.|Near the cathedral and river; walk to Tvrđa.'),
    a('트브르자', 'Tvrđa', 'Tvrđa Osijek', '옛 시가 분위기|Historic quarter', '요새 지구 안의 바·식당 사이입니다.|Among the bars and restaurants of the fortress quarter.'),
  ],
  vukovar: [
    a('오시예크에서 당일치기', 'Day trip from Osijek', 'Osijek', '당일치기|As a day trip', '버스로 약 35분입니다.|About 35 min by bus.'),
    a('부코바르 시내', 'Vukovar centre', 'Vukovar', '조용한 저녁|Quiet evenings', '도나우 강변과 박물관이 걸어서 가깝습니다.|Danube and museums on foot.'),
  ],
  cavtat: [
    a('항구 주변', 'Around the harbour', 'Cavtat', '처음 가는 여행에 추천|Best for a first visit', '조용하고 공항이 가깝습니다.|Quiet and close to the airport.'),
    a('두브로브니크에서 당일치기', 'Day trip from Dubrovnik', 'Dubrovnik', '당일치기|As a day trip', '10번 버스로 약 30분이며, 여름엔 배도 다닙니다.|About 30 min on bus 10; boats in summer.'),
  ],
  mljet: [
    a('포메나·폴라체', 'Pomena / Polače', 'Pomena', '처음 가는 여행에 추천|Best for a first visit', '국립공원 입구 마을로 아침 일찍 호수에 닿기 좋습니다.|Park-gate villages, handy for an early start on the lakes.'),
    a('두브로브니크에서 당일치기', 'Day trip from Dubrovnik', 'Dubrovnik', '당일치기|As a day trip', '쾌속선으로 약 1시간 30분이며 봄~가을에 다닙니다.|About 90 min by catamaran, spring to autumn.'),
  ],
  trogir: [
    a('트로기르 구시가', 'Trogir old town', 'Trogir old town', '조용한 저녁·공항 가까움|Quiet evenings, near the airport', '스플리트 공항에서 가깝고 스플리트보다 대개 쌉니다. 차가 있으면 구시가 밖에 묵는 편이 낫고 주차비가 비쌉니다.|Close to Split Airport and usually cheaper than Split; with a car, stay just outside the old town as parking is expensive.'),
    a('스플리트에서 다녀오기', 'Base in Split', 'Split old town', '당일치기|Day trip', '버스로 30분쯤이라 당일치기가 많습니다. 스플리트는 식당·배편이 더 많습니다.|About 30 minutes by bus, so most visit as a day trip; Split has more restaurants and ferries.'),
  ],
  plitvice: [
    a('2번 입구 옆 공원 호텔', 'Park hotels by Entrance 2', 'Plitvice Lakes Entrance 2', '걸어서 공원 입장|Walk into the park', '공원 안 호텔 몇 곳이 입구 바로 옆이라 아침 일찍 들어가기 좋습니다. 시설이 오래되고 비싸다는 평이 있습니다.|A few park-run hotels sit by the entrance for an early start; often called dated and overpriced.'),
    a('플리트비차 셀로 마을', 'Plitvica Selo village', 'Plitvica Selo', '조용한 마을|A quiet village', '3번 입구까지 걸어서 15~20분입니다. 이 입구에서는 표를 팔지 않으니 온라인으로 미리 사세요.|15–20 minutes’ walk to Entrance 3, which sells no tickets, so buy online in advance.'),
    a('라코비차·라스토케', 'Rakovica and Rastoke', 'Rakovica, Croatia', '차 여행·가성비|By car, better value', '공원 북쪽 마을들로 더 싸고 라스토케 마을이 예쁩니다. 차가 있어야 합니다.|Villages north of the park, cheaper, with pretty Rastoke; you need a car.'),
  ],
  motovun: [
    a('모토분에서 묵기', 'In Motovun', 'Motovun', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('포레치에서 다녀오기', 'Base in Poreč', 'Poreč', '거점에서 다녀오기|Day trip from a base', '차로 약 40분입니다. 버스가 적습니다.|About 40 min by car; buses are few.'),
  ],
  groznjan: [
    a('그로즈냔에서 묵기', 'In Grožnjan', 'Grožnjan', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('포레치에서 다녀오기', 'Base in Poreč', 'Poreč', '거점에서 다녀오기|Day trip from a base', '차로 약 45분입니다. 정기 버스가 거의 없습니다.|About 45 min by car; almost no scheduled buses.'),
  ],
  labin: [
    a('라바츠', 'Rabac', 'Rabac', '처음 가는 여행에 추천|Best for a first visit', '해변 호텔이 모여 있고 옛 시가지까지 버스로 약 10분입니다.|Beach hotels, about 10 min by bus from the old town.'),
  ],
  'mali-losinj': [
    a('항구 주변', 'Around the harbour', 'Riva Mali Lošinj', '처음 가는 여행에 추천|Best for a first visit', '박물관과 식당, 쾌속선 부두가 모두 걸어서 닿습니다.|The museum, restaurants and the catamaran pier are all on foot.'),
  ],
  nin: [
    a('닌에서 묵기', 'In Nin', 'Nin', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('자다르에서 다녀오기', 'Base in Zadar', 'Zadar', '거점에서 다녀오기|Day trip from a base', '버스로 약 30분입니다.|About 30 min by bus.'),
  ],
  pag: [
    a('파그에서 묵기', 'In Pag', 'Pag', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('자다르에서 다녀오기', 'Base in Zadar', 'Zadar', '거점에서 다녀오기|Day trip from a base', '버스로 약 1시간입니다.|About 1 hr by bus.'),
  ],
  'starigrad-paklenica': [
    a('스타리그라드에서 묵기', 'In Starigrad', 'Starigrad', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('자다르에서 다녀오기', 'Base in Zadar', 'Zadar', '거점에서 다녀오기|Day trip from a base', '버스로 약 1시간입니다.|About 1 hr by bus.'),
  ],
  skradin: [
    a('스크라딘에서 묵기', 'In Skradin', 'Skradin', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('시베니크에서 다녀오기', 'Base in Šibenik', 'Šibenik', '거점에서 다녀오기|Day trip from a base', '버스로 약 30분입니다.|About 30 min by bus.'),
  ],
  primosten: [
    a('프리모슈텐에서 묵기', 'In Primošten', 'Primošten', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('시베니크에서 다녀오기', 'Base in Šibenik', 'Šibenik', '거점에서 다녀오기|Day trip from a base', '버스로 약 30분입니다.|About 30 min by bus.'),
  ],
  ilok: [
    a('일로크에서 묵기', 'In Ilok', 'Ilok', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('부코바르에서 다녀오기', 'Base in Vukovar', 'Vukovar', '거점에서 다녀오기|Day trip from a base', '버스로 약 45분입니다.|About 45 min by bus.'),
  ],
  'stari-grad': [
    a('스타리그라드에서 묵기', 'In Stari Grad', 'Stari Grad', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('흐바르에서 다녀오기', 'Base in Hvar', 'Hvar', '거점에서 다녀오기|Day trip from a base', '버스로 약 30분입니다.|About 30 min by bus.'),
  ],
  ston: [
    a('스톤에서 묵기', 'In Ston', 'Ston', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('두브로브니크에서 다녀오기', 'Base in Dubrovnik', 'Dubrovnik', '거점에서 다녀오기|Day trip from a base', '버스로 약 1시간 15분입니다.|About 1 hr 15 by bus.'),
  ],
  sisak: [
    a('시사크에서 묵기', 'In Sisak', 'Sisak', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('자그레브에서 다녀오기', 'Base in Zagreb', 'Zagreb', '거점에서 다녀오기|Day trip from a base', '기차로 약 1시간입니다.|About 1 hr by train.'),
  ],
  koprivnica: [
    a('시내 중심', 'Town centre', 'Zrinski trg Koprivnica', '처음 가는 여행에 추천|Best for a first visit', '광장과 박물관, 역이 모두 걸어서 닿습니다.|The square, the museum and the station are all on foot.'),
  ],
  pozega: [
    a('시내 중심', 'Town centre', 'Trg Svetog Trojstva Požega', '처음 가는 여행에 추천|Best for a first visit', '광장과 대성당이 모두 걸어서 닿습니다.|The square and the cathedral are both on foot.'),
  ],
  'slavonski-brod': [
    a('시내 중심', 'Town centre', 'Trg Ivane Brlić-Mažuranić Slavonski Brod', '처음 가는 여행에 추천|Best for a first visit', '요새와 광장, 강변이 모두 걸어서 닿습니다.|The fortress, the square and the riverside are all on foot.'),
  ],
  djakovo: [
    a('자코보에서 묵기', 'In Đakovo', 'Đakovo', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('오시예크에서 다녀오기', 'Base in Osijek', 'Osijek', '거점에서 다녀오기|Day trip from a base', '버스나 기차로 약 45분입니다.|About 45 min by bus or train.'),
  ],
  knin: [
    a('크닌에서 묵기', 'In Knin', 'Knin', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('시베니크에서 다녀오기', 'Base in Šibenik', 'Šibenik', '거점에서 다녀오기|Day trip from a base', '버스로 약 1시간입니다.|About 1 hr by bus.'),
  ],
  sinj: [
    a('시니에서 묵기', 'In Sinj', 'Sinj', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('스플리트에서 다녀오기', 'Base in Split', 'Split', '거점에서 다녀오기|Day trip from a base', '버스로 약 45분입니다.|About 45 min by bus.'),
  ],
  imotski: [
    a('이모츠키에서 묵기', 'In Imotski', 'Imotski', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('마카르스카에서 다녀오기', 'Base in Makarska', 'Makarska', '거점에서 다녀오기|Day trip from a base', '버스로 약 1시간입니다.|About 1 hr by bus.'),
  ],
  metkovic: [
    a('메트코비치에서 묵기', 'In Metković', 'Metković', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('두브로브니크에서 다녀오기', 'Base in Dubrovnik', 'Dubrovnik', '거점에서 다녀오기|Day trip from a base', '버스로 약 1시간 45분입니다.|About 1 hr 45 by bus.'),
  ],
  crikvenica: [
    a('바닷가', 'Seafront', 'Gradsko kupalište Crikvenica', '처음 가는 여행에 추천|Best for a first visit', '해변과 산책로, 호텔이 모여 있습니다.|The beach, the promenade and the hotels are all here.'),
  ],
  cres: [
    a('항구 주변', 'Around the harbour', 'Gradska loža Cres', '처음 가는 여행에 추천|Best for a first visit', '옛 시가지와 쾌속선 부두가 걸어서 닿습니다.|The old town and the catamaran pier are on foot.'),
  ],
  cakovec: [
    a('차코베츠에서 묵기', 'In Čakovec', 'Čakovec', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('바라주딘에서 다녀오기', 'Base in Varaždin', 'Varaždin', '거점에서 다녀오기|Day trip from a base', '기차로 약 15분입니다.|About 15 min by train.'),
  ],
  'el-escorial': [
    a('엘에스코리알에서 묵기', 'In El Escorial', 'San Lorenzo de El Escorial', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('마드리드에서 다녀오기', 'Base in Madrid', 'Madrid', '거점에서 다녀오기|Day trip from a base', '세르카니아스 기차나 버스로 약 1시간입니다.|About 1 hr by Cercanías train or bus.'),
  ],
  'alcala-de-henares': [
    a('알칼라에서 묵기', 'In Alcalá', 'Alcalá de Henares', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('마드리드에서 다녀오기', 'Base in Madrid', 'Madrid', '거점에서 다녀오기|Day trip from a base', '세르카니아스로 약 35분입니다.|About 35 min by Cercanías.'),
  ],
  aranjuez: [
    a('아랑후에스에서 묵기', 'In Aranjuez', 'Aranjuez', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('마드리드에서 다녀오기', 'Base in Madrid', 'Madrid', '거점에서 다녀오기|Day trip from a base', '세르카니아스로 약 45분입니다.|About 45 min by Cercanías.'),
  ],
  chinchon: [
    a('친촌에서 묵기', 'In Chinchón', 'Chinchón', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('마드리드에서 다녀오기', 'Base in Madrid', 'Madrid', '거점에서 다녀오기|Day trip from a base', '337번 버스로 약 50분입니다.|About 50 min by bus 337.'),
  ],
  baeza: [
    a('구시가', 'Old town', 'Plaza del Pópulo Baeza', '처음 가는 여행에 추천|Best for a first visit', '광장과 대성당이 걸어서 닿고, 우베다까지 버스로 약 15분입니다.|The squares and cathedral on foot, about 15 min by bus from Úbeda.'),
  ],
  'arcos-de-la-frontera': [
    a('아르코스에서 묵기', 'In Arcos', 'Arcos de la Frontera', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('헤레스에서 다녀오기', 'Base in Jerez', 'Jerez de la Frontera', '거점에서 다녀오기|Day trip from a base', '버스로 약 40분입니다.|About 40 min by bus.'),
  ],
  albarracin: [
    a('알바라신에서 묵기', 'In Albarracín', 'Albarracín', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('테루엘에서 다녀오기', 'Base in Teruel', 'Teruel', '거점에서 다녀오기|Day trip from a base', '차로 약 40분입니다. 버스가 하루 한두 편뿐입니다.|About 40 min by car; only one or two buses a day.'),
  ],
  'cangas-de-onis': [
    a('캉가스데오니스 시내', 'Cangas de Onís centre', 'Puente Romano de Cangas de Onís', '처음 가는 여행에 추천|Best for a first visit', '호수 셔틀과 코바동가행 버스가 여기서 출발합니다.|The lake shuttles and Covadonga buses leave from here.'),
  ],
  valldemossa: [
    a('바야데모사에서 묵기', 'In Valldemossa', 'Valldemossa', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('팔마에서 다녀오기', 'Base in Palma', 'Palma de Mallorca', '거점에서 다녀오기|Day trip from a base', '버스로 약 30분입니다.|About 30 min by bus.'),
  ],
  'santillana-del-mar': [
    a('산티야나에서 묵기', 'In Santillana', 'Santillana del Mar', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('산탄데르에서 다녀오기', 'Base in Santander', 'Santander', '거점에서 다녀오기|Day trip from a base', '버스로 약 40분입니다.|About 40 min by bus.'),
  ],
  figueres: [
    a('람블라 주변', 'Around the Rambla', 'Rambla de Figueres', '처음 가는 여행에 추천|Best for a first visit', '달리 박물관과 역이 걸어서 닿습니다.|The Dalí museum and the station on foot.'),
  ],
  trujillo: [
    a('트루히요에서 묵기', 'In Trujillo', 'Trujillo', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('카세레스에서 다녀오기', 'Base in Cáceres', 'Cáceres', '거점에서 다녀오기|Day trip from a base', '버스로 약 45분입니다.|About 45 min by bus.'),
  ],
  olite: [
    a('올리테에서 묵기', 'In Olite', 'Olite / Erriberri', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('팜플로나에서 다녀오기', 'Base in Pamplona', 'Pamplona', '거점에서 다녀오기|Day trip from a base', '버스로 약 40분입니다.|About 40 min by bus.'),
  ],
  hondarribia: [
    a('온다리비아에서 묵기', 'In Hondarribia', 'Hondarribia', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('산세바스티안에서 다녀오기', 'Base in San Sebastián', 'Donostia-San Sebastián', '거점에서 다녀오기|Day trip from a base', '버스로 약 45분입니다.|About 45 min by bus.'),
  ],
  'vejer-de-la-frontera': [
    a('베헤르에서 묵기', 'In Vejer', 'Vejer de la Frontera', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('카디스에서 다녀오기', 'Base in Cádiz', 'Cádiz', '거점에서 다녀오기|Day trip from a base', '버스로 약 1시간입니다.|About 1 hr by bus.'),
  ],
  'setenil-de-las-bodegas': [
    a('세테닐에서 묵기', 'In Setenil', 'Setenil de las Bodegas', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('론다에서 다녀오기', 'Base in Ronda', 'Ronda', '거점에서 다녀오기|Day trip from a base', '차로 약 20분입니다. 버스가 적습니다.|About 20 min by car; buses are few.'),
  ],
  frigiliana: [
    a('프리힐리아나에서 묵기', 'In Frigiliana', 'Frigiliana', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('네르하에서 다녀오기', 'Base in Nerja', 'Nerja', '거점에서 다녀오기|Day trip from a base', '버스로 약 15분입니다.|About 15 min by bus.'),
  ],
  jaen: [
    a('대성당 주변', 'Around the cathedral', 'Catedral de Jaén', '처음 가는 여행에 추천|Best for a first visit', '대성당과 아랍 목욕탕이 걸어서 닿습니다.|The cathedral and Arab baths on foot.'),
  ],
  besalu: [
    a('베살루에서 묵기', 'In Besalú', 'Besalú', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('지로나에서 다녀오기', 'Base in Girona', 'Girona', '거점에서 다녀오기|Day trip from a base', '버스로 약 45분입니다.|About 45 min by bus.'),
  ],
  xativa: [
    a('샤티바에서 묵기', 'In Xàtiva', 'Xàtiva', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('발렌시아에서 다녀오기', 'Base in Valencia', 'Valencia', '거점에서 다녀오기|Day trip from a base', '기차로 약 1시간입니다.|About 1 hr by train.'),
  ],
  morella: [
    a('모레야에서 묵기', 'In Morella', 'Morella', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('페니스콜라에서 다녀오기', 'Base in Peñíscola', 'Peñíscola', '거점에서 다녀오기|Day trip from a base', '차로 약 1시간입니다. 버스가 적습니다.|About 1 hr by car; buses are few.'),
  ],
  plasencia: [
    a('마요르 광장 주변', 'Around the Plaza Mayor', 'Plaza Mayor de Plasencia', '처음 가는 여행에 추천|Best for a first visit', '대성당과 성벽이 걸어서 닿습니다.|The cathedrals and walls on foot.'),
  ],
  guadalupe: [
    a('과달루페에서 묵기', 'In Guadalupe', 'Guadalupe', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('트루히요에서 다녀오기', 'Base in Trujillo', 'Trujillo', '거점에서 다녀오기|Day trip from a base', '차로 약 1시간 10분입니다. 버스가 적습니다.|About 1 hr 10 by car; buses are few.'),
  ],
  zamora: [
    a('구시가', 'Old town', 'Plaza Mayor de Zamora', '처음 가는 여행에 추천|Best for a first visit', '대성당과 성당 거리가 걸어서 닿습니다.|The cathedral and Romanesque churches on foot.'),
  ],
  soria: [
    a('시내 중심', 'Town centre', 'Plaza Mayor de Soria', '처음 가는 여행에 추천|Best for a first visit', '성당과 박물관이 걸어서 닿고, 강변까지 걸어서 약 15분입니다.|The churches and museum on foot, about 15 min’s walk to the river.'),
  ],
  cambados: [
    a('캄바도스에서 묵기', 'In Cambados', 'Cambados', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('폰테베드라에서 다녀오기', 'Base in Pontevedra', 'Pontevedra', '거점에서 다녀오기|Day trip from a base', '버스로 약 45분입니다.|About 45 min by bus.'),
  ],
  ourense: [
    a('구시가', 'Old town', 'Praza Maior Ourense', '처음 가는 여행에 추천|Best for a first visit', '대성당과 아스 부르가스가 걸어서 닿습니다.|The cathedral and As Burgas on foot.'),
  ],
  getaria: [
    a('게타리아에서 묵기', 'In Getaria', 'Getaria', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('산세바스티안에서 다녀오기', 'Base in San Sebastián', 'Donostia-San Sebastián', '거점에서 다녀오기|Day trip from a base', '버스로 약 45분입니다.|About 45 min by bus.'),
  ],
  akureyri: [
    a('시내 중심', 'Town centre', 'Akureyri town centre', '걸어서 다니기|Walkable', '작은 도시라 교회와 식당, 상점, 항구를 걸어서 다닙니다.|A compact town where the church, restaurants, shops and harbour are all walkable.'),
  ],
  vik: [
    a('비크 마을', 'Vík village', 'Vík í Mýrdal', '남부 해안 거점|South Coast base', '검은 모래 해변이 걸어서 닿고 남부 해안을 둘러보는 거점으로 좋습니다. 마을 밖 숙소는 차가 있어야 합니다.|The black-sand beach is walkable and the village makes a good South Coast base; places outside need a car.'),
  ],
  husavik: [
    a('시내 중심·항구', 'Town centre and harbour', 'Húsavík harbour', '고래 관찰|Whale watching', '고래 관찰 배가 떠나는 항구와 고래 박물관이 걸어서 닿습니다. 식당이 비싸 부엌 있는 숙소가 편합니다.|The whale-watching harbour and whale museum on foot; eating out is pricey, so a kitchen helps.'),
  ],
  vestmannaeyjar: [
    a('헤이마에이 항구 주변', 'Heimaey harbour', 'Heimaey', '걸어서 다 보기|Everything on foot', '페리 선착장과 박물관, 식당이 모두 가깝습니다.|The ferry pier, museums and restaurants are all close by.'),
    a('본토에서 다녀오기', 'Day trip from the mainland', 'Landeyjahöfn', '당일치기|Day trip', '란데이야회픈에서 페리로 약 35분이라 남해안 여행 중 하루 다녀올 수 있습니다.|About 35 minutes by ferry from Landeyjahöfn, so easy to visit for a day on a south-coast trip.'),
  ],
  hofn: [
    a('회픈 마을', 'Höfn town', 'Höfn', '항구 마을|Harbour town', '식당과 슈퍼가 있는 이 지역 가장 큰 마을입니다.|The largest town in the area, with restaurants and a supermarket.'),
    a('빙하 호수 근처', 'Near Jökulsárlón', 'Jökulsárlón', '자연 속 숙소|Countryside lodges', '빙하 호수와 스카프타펠 사이 농장 숙소에 묵으면 이른 아침에 둘러보기 좋습니다.|Farm guesthouses between the lagoon and Skaftafell make early starts easy.'),
  ],
  stykkisholmur: [
    a('스티키스홀뮈르 항구', 'Stykkishólmur harbour', 'Stykkishólmur', '항구 마을|Harbour town', '식당과 페리 선착장이 가까운 반도 북쪽의 거점입니다.|The base on the north of the peninsula, close to restaurants and the ferry.'),
    a('그룬다르피외르뒤르', 'Grundarfjörður', 'Grundarfjörður', '키르큐펠 옆|By Kirkjufell', '키르큐펠 바로 옆이라 해 뜰 때나 오로라를 보기 좋습니다.|Right by Kirkjufell, handy for sunrise or the aurora.'),
  ],
  isafjordur: [
    a('이사피외르뒤르 시내', 'Ísafjörður town', 'Ísafjörður', '교통이 편한 곳|Convenient', '공항 버스와 보트 투어 선착장, 식당이 가깝습니다.|Close to the airport bus, the boat-tour pier and restaurants.'),
  ],
  myvatn: [
    a('레이캬흘리드', 'Reykjahlíð', 'Reykjahlíð', '호숫가 마을|Lakeside village', '온천과 지열 지대가 가깝고 슈퍼와 식당이 있습니다.|Close to the baths and geothermal areas, with a supermarket and restaurants.'),
    a('아쿠레이리에서 다녀오기', 'Base in Akureyri', 'Akureyri', '당일치기|Day trip', '차로 약 1시간 15분이라 아쿠레이리에서 다녀오는 투어도 많습니다.|About 1 hr 15 min by car, and many tours run from Akureyri.'),
  ],
  seydisfjordur: [
    a('세이디스피외르뒤르 마을', 'Seyðisfjörður village', 'Seyðisfjörður', '피오르 마을|Fjord village', '작은 마을이라 숙소가 적어 페리 날엔 일찍 예약하세요.|A small village with few rooms; book early on ferry days.'),
    a('에길스타디르', 'Egilsstaðir', 'Egilsstaðir', '교통이 편한 곳|Convenient', '동부의 교통 중심지로 공항과 슈퍼, 숙소가 많고 마을까지 차로 약 30분입니다.|The transport hub of the east, with the airport, shops and more rooms, about 30 minutes’ drive away.'),
  ],
  ankara: [
    a('크즐라이', 'Kızılay', 'Kızılay, Ankara', '교통·식당|Transport, dining', '지하철·버스가 모이는 도심으로 상점과 식당이 많습니다.|The central hub of metro and bus lines with shops and restaurants.'),
    a('울루스', 'Ulus', 'Ulus, Ankara', '옛 앙카라·저렴|Old Ankara, budget', '옛 앙카라의 볼거리 대부분을 걸어서 갑니다. 숙소가 소박하고 언덕이 가파릅니다.|Walk to most of old Ankara’s sights; simpler hotels and steep streets.'),
    a('카바클르데레', 'Kavaklıdere', 'Kavaklıdere, Ankara', '편안함·가성비|Comfort and value', '울루스보다 세련되고 밤 문화가 있으며, 찬카야의 고층 호텔보다 값이 낫습니다.|More polished than Ulus with nightlife, and better value than Çankaya’s high-rise hotels.'),
  ],
  bursa: [
    a('구시가·오스만가지 중심', 'Old town and central Osmangazi', 'Osmangazi, Bursa', '걸어서 구경|Sights on foot', '울루 자미와 옛 상관(한), 시장을 걸어서 다니고 지하철이 있습니다.|The Grand Mosque, old hans and bazaars on foot, with metro access.'),
  ],
  trabzon: [
    a('메이단 (시내 중심)', 'Meydan (centre)', 'Meydan, Trabzon', '걸어서 다니기|Walkable', '식당과 볼거리가 가깝습니다. 저녁에는 붐비고 시끄러울 수 있습니다.|Close to restaurants and sights; lively and noisy in the evening.'),
    a('우준괼', 'Uzungöl', 'Uzungöl', '자연·호수|Nature, the lake', '시내에서 차로 1시간 30분쯤인 산속 호수 마을입니다. 차가 있어야 편하고 여름에는 2~3달 전에 예약하세요.|A mountain-lake village about 1.5 hours’ drive from the city; best with a car, and book 2–3 months ahead for summer.'),
  ],
  pamukkale: [
    a('파묵칼레 마을', 'Pamukkale village', 'Pamukkale, Denizli', '석회봉·온천 가까이|By the travertines', '석회봉과 온천 수영장 바로 아래 마을이라 이른 아침에 가기 좋습니다. 시골이라 닭·개 소리가 들릴 수 있습니다.|The village right below the travertines and pools, ideal for an early start; rural, so expect roosters and dogs.'),
    a('데니즐리 시내', 'Denizli city', 'Denizli Merkezefendi', '가성비·식당|Value, restaurants', '17km쯤 떨어져 있고 돌무시(미니버스)로 20분쯤입니다. 값이 싸고 식당이 많습니다.|About 17 km away, 20 minutes by minibus; cheaper with more restaurants.'),
  ],
  selcuk: [
    a('셀추크 시내', 'Selçuk town', 'Selçuk', '유적 가까이|Near the sites', '기차역과 박물관, 성 요한 성당이 걸어서 가깝고 에페소스까지 3km입니다.|The station, museum and St John’s are on foot, and Ephesus is 3 km away.'),
    a('쉬린제', 'Şirince', 'Şirince', '산마을 분위기|Village atmosphere', '돌집을 고친 숙소가 많고 밤엔 조용합니다. 차가 있으면 편합니다.|Many restored stone-house guesthouses and quiet nights; easier with a car.'),
  ],
  bodrum: [
    a('보드룸 시내 (항구 근처)', 'Bodrum town (by the harbour)', 'Bodrum Marina', '걸어서 다니기|Walkable', '성과 시장, 식당이 걸어서 가깝습니다. 바 거리 근처는 밤늦게까지 시끄럽습니다.|The castle, bazaar and restaurants are on foot; the bar street is loud until late.'),
    a('귀뮈실뤼크·얄르카바크', 'Gümüşlük & Yalıkavak', 'Yalıkavak', '조용한 만|Quiet bays', '반도 서쪽의 조용한 마을들로, 차가 있으면 편합니다.|Quieter villages on the west of the peninsula; easier with a car.'),
  ],
  fethiye: [
    a('페티예 시내 (항구 근처)', 'Fethiye town (by the harbour)', 'Fethiye Marina', '교통 거점|Transport hub', '버스와 돌무시, 보트 투어가 모두 여기서 떠나고 식당이 많습니다.|Buses, dolmuşes and boat trips all leave from here, with plenty of restaurants.'),
    a('욀뤼데니즈·히사뢰뉘', 'Ölüdeniz & Hisarönü', 'Ölüdeniz', '해변 휴양|Beach holiday', '해변 바로 옆이라 수영과 패러글라이딩에 편합니다. 여름엔 붐빕니다.|Right by the beach for swimming and paragliding; busy in summer.'),
  ],
  kas: [
    a('카쉬 시내', 'Kaş town', 'Kaş', '걸어서 다니기|Walkable', '항구와 식당, 보트 투어 출발지가 모두 걸어서 가깝습니다.|The harbour, restaurants and boat departures are all on foot.'),
    a('추쿠르바으 반도', 'Çukurbağ peninsula', 'Çukurbağ Yarımadası', '바다 전망|Sea views', '시내 서쪽 반도의 호텔들로 바다로 바로 들어갑니다. 시내까지는 차나 택시가 필요합니다.|Hotels on the peninsula west of town with direct sea access; you need a car or taxi to town.'),
  ],
  olympos: [
    a('치랄르', 'Çıralı', 'Çıralı', '조용한 해변 마을|Quiet beach village', '과수원 사이 펜션이 많고 키메라까지 걸어갈 수 있습니다.|Many guesthouses among orchards, with the Chimaera within walking distance.'),
    a('올림포스 계곡', 'Olympos valley', 'Olympos', '트리하우스 숙소|Treehouse lodges', '유적 입구 근처의 나무집 숙소들로, 배낭여행자가 많습니다.|Treehouse lodges near the ruins’ entrance, popular with backpackers.'),
  ],
  alanya: [
    a('클레오파트라 해변', 'Cleopatra Beach', 'Cleopatra Beach Alanya', '해변과 성 가까이|By the beach and castle', '해변과 케이블카, 다믈라타시가 걸어서 가깝습니다.|The beach, cable car and Damlataş are on foot.'),
    a('항구 주변', 'Harbour area', 'Alanya Harbour', '식당·밤 문화|Dining, nightlife', '붉은 탑과 항구 식당이 가깝고 밤늦게까지 붐빕니다.|Close to the Red Tower and harbour restaurants; lively until late.'),
  ],
  ayvalik: [
    a('아이발르크 구시가', 'Ayvalık old town', 'Ayvalık', '분위기|Atmosphere', '돌집을 고친 부티크 숙소가 많고 식당과 장터가 가깝습니다.|Many boutique stays in restored stone houses, near restaurants and the market.'),
    a('쿤다섬', 'Cunda Island', 'Cunda Island', '바닷가|By the sea', '해산물 식당 바로 옆이라 저녁이 즐겁습니다. 시내까지 버스나 배로 갑니다.|Right by the seafood restaurants; buses and boats run to town.'),
  ],
  canakkale: [
    a('해안 산책로 근처', 'Near the seafront', 'Çanakkale Kordon', '걸어서 다니기|Walkable', '선착장과 시계탑, 식당이 걸어서 가깝습니다.|The ferry pier, clock tower and restaurants are on foot.'),
    a('에제아바트', 'Eceabat', 'Eceabat', '갈리폴리 가까이|Near Gallipoli', '해협 건너 작은 마을로 전적지 투어가 여기서 떠납니다.|A small town across the strait where battlefield tours start.'),
  ],
  konya: [
    a('메블라나 박물관 근처', 'Near the Mevlana Museum', 'Mevlana Museum Konya', '구경하기 편함|Handy for sightseeing', '박물관과 알라에딘 언덕, 시장이 걸어서 가깝습니다.|The museum, Alaeddin Hill and the bazaar are on foot.'),
  ],
  safranbolu: [
    a('차르시 구시가', 'Çarşı old town', 'Safranbolu Çarşı', '분위기|Atmosphere', '목조 저택을 고친 숙소에서 묵습니다. 계단이 가파른 곳이 많습니다.|Stay in a restored timber mansion; many have steep stairs.'),
  ],
  amasra: [
    a('성 안과 항구', 'Inside the walls & the harbour', 'Amasra Kalesi', '바다 전망|Sea views', '작은 마을이라 어디서든 걸어 다닙니다. 여름 주말엔 일찍 예약하세요.|Everything is walkable in this small town; book early for summer weekends.'),
  ],
  edirne: [
    a('셀리미예 주변 시내', 'Centre around the Selimiye', 'Selimiye Edirne', '걸어서 다니기|Walkable', '모스크와 시장이 모두 걸어서 가깝습니다.|The mosques and bazaars are all on foot.'),
  ],
  kars: [
    a('시내 중심', 'City centre', 'Kars Merkez', '걸어서 다니기|Walkable', '러시아 시대 거리와 식당이 걸어서 가깝습니다.|The Russian-era streets and restaurants are on foot.'),
  ],
  gaziantep: [
    a('성과 시장 주변', 'Around the castle & bazaars', 'Gaziantep Kalesi', '걸어서 다니기|Walkable', '시장과 커피하우스, 식당이 걸어서 가깝습니다.|The bazaars, coffee houses and restaurants are on foot.'),
  ],
  sanliurfa: [
    a('발르클르괼 주변', 'Around Balıklıgöl', 'Balıklıgöl', '걸어서 다니기|Walkable', '연못과 시장, 박물관이 걸어서 가깝습니다.|The pools, bazaar and museums are on foot.'),
  ],
  mardin: [
    a('구시가', 'Old town', 'Mardin Eski Şehir', '분위기·전망|Atmosphere, views', '석조 저택을 고친 숙소에서 평원을 내려다봅니다. 계단과 비탈이 많습니다.|Stay in a restored stone mansion overlooking the plain; expect steps and slopes.'),
  ],
  varna: [
    a('시내 중심', 'City centre', 'Varna city centre', '구경·식당·밤 문화|Sights, dining, nightlife', '볼거리와 보행자 거리, 식당을 걸어서 다니고 바다 공원이 바로 시작됩니다.|Sights, the pedestrian street and restaurants on foot, with the Sea Garden right at the edge.'),
    a('바다 공원 (모르스카 그라디나) 근처', 'Near the Sea Garden', 'Primorski Park, Varna', '조용함·해변|Calmer, by the beach', '공원과 해변이 가까워 가족·커플에게 좋습니다.|Green space and the beach close by, good for families and couples.'),
    a('골든 샌즈', 'Golden Sands', 'Golden Sands, Bulgaria', '해변 휴양|Beach resort', '바르나 북쪽의 휴양지로 큰 모래 해변과 밤 문화가 있습니다. 시내 구경과는 떨어져 있습니다.|A resort north of Varna with a huge sandy beach and nightlife, away from the city sights.'),
  ],
  'veliko-tarnovo': [
    a('구시가 (사모보드스카 차르시야 주변)', 'Old town (Samovodska Charshia)', 'Samovodska Charshia, Veliko Tarnovo', '걸어서 요새·공예 거리|Fortress and crafts street on foot', '공예 거리와 구시가가 가깝고 차레베츠 요새까지 걸어서 15분쯤입니다. 돌길이 아주 가팔라 차로 다니기 힘듭니다.|Close to the crafts street and old town, about 15 minutes’ walk to Tsarevets fortress; the cobbled lanes are very steep for cars.'),
  ],
  nessebar: [
    a('구시가', 'Old town', 'Nessebar old town', '역사·노을 산책|History, sunset walks', '바다 전망 식당과 옛 교회가 모여 있습니다. 한여름에는 붐비고 방 구하기가 아주 어렵습니다.|Sea-view restaurants and old churches; crowded in midsummer and very hard to book.'),
    a('신시가 (뉴 네세바르)', 'New Nessebar', 'New Nessebar', '가족 여행|Families', '넓은 호텔과 모래 해변, 식당이 많습니다.|Roomier hotels, sandy beaches and plenty of restaurants.'),
    a('선니 비치', 'Sunny Beach', 'Sunny Beach, Bulgaria', '밤 문화|Nightlife', '해변 클럽과 바가 모여 있습니다. 구시가 항구에서 수상 택시로 10분쯤입니다.|Beach clubs and bars; about 10 minutes by water taxi from the old town harbour.'),
  ],
  burgas: [
    a('중심가 (알렉산드로프스카 거리 주변)', 'Centre (Aleksandrovska Street)', 'Aleksandrovska Street Burgas', '걸어서 다 보기|Everything on foot', '기차역·버스터미널과 해변 공원이 걸어서 가깝습니다.|The station, bus station and Sea Garden are all within walking distance.'),
  ],
  sozopol: [
    a('구시가', 'Old town', 'Sozopol Old Town', '분위기|Atmosphere', '옛 집을 고친 게스트하우스가 많고 바다 전망 식당이 가깝습니다. 여름엔 일찍 찹니다.|Guesthouses in old houses, close to sea-view restaurants; books up early in summer.'),
    a('신시가 (하르마니 해변)', 'New town (Harmanite beach)', 'Harmanite Beach Sozopol', '해변|Beach', '모래 해변 옆 호텔이 많고 구시가까지 걸어서 15분쯤입니다.|Hotels beside the sandy beach, about 15 minutes’ walk from the old town.'),
  ],
  bansko: [
    a('구시가 주변', 'Around the old town', 'Bansko old town', '식당·분위기|Restaurants, atmosphere', '전통 식당 메하나와 교회가 걸어서 가깝고 곤돌라까지 15분쯤입니다.|Close to the traditional mehana restaurants and the church, about 15 minutes’ walk from the gondola.'),
    a('곤돌라 주변', 'Near the gondola', 'Bansko Gondola', '스키|Skiing', '큰 스키 호텔이 모여 있어 아침 리프트 타기 편합니다.|The big ski hotels, handy for an early lift.'),
  ],
  koprivshtitsa: [
    a('마을 안 민박', 'Village guesthouses', 'Koprivshtitsa', '옛집 체험|Stay in an old house', '옛 집을 고친 민박에서 묵으며 저녁의 조용한 마을을 걷습니다.|Stay in a restored old house and walk the quiet village in the evening.'),
  ],
  melnik: [
    a('마을 안', 'In the village', 'Melnik', '와인·조용한 저녁|Wine, quiet evenings', '옛 집을 고친 게스트하우스와 와인 식당이 모여 있습니다.|Guesthouses in old houses and wine restaurants, all together.'),
  ],
  kazanlak: [
    a('시내 중심', 'Town centre', 'Kazanlak centre', '구경 거점|Sightseeing base', '박물관들과 무덤이 걸어서 가깝습니다. 축제 기간엔 일찍 예약하세요.|The museums and the tomb are all within walking distance; book early for the festival.'),
  ],
  ruse: [
    a('중심가 (자유 광장 주변)', 'Centre (Freedom Square)', 'Freedom Square Ruse', '걸어서 다 보기|Everything on foot', '광장과 보행자 거리, 강변이 걸어서 가깝습니다. 기차역까지는 버스나 택시로 10분쯤입니다.|The square, pedestrian street and riverside are all on foot; the station is about 10 minutes by bus or taxi.'),
  ],
  sighisoara: [
    a('성채 안', 'Inside the citadel', 'Sighișoara Citadel', '조용한 저녁|Quiet evenings', '단체 관광객이 떠난 저녁이 조용하고 중세 건물을 고친 게스트하우스가 많습니다. 주차장이 거의 없어 성벽 밖에 세웁니다. 축제 기간에는 일찍 찹니다.|Peaceful once the coaches leave, in restored medieval guesthouses; most have no parking, so park outside the walls. Books up fast at festival time.'),
    a('아래 시가지', 'Lower town', 'Sighișoara lower town', '가성비·차·기차|Value, car, train', '더 싸고 차로 다니기 쉽습니다. 기차역에서 성채까지 10분쯤 오르막입니다.|Cheaper and easier by car; the station is about a 10-minute climb from the citadel.'),
  ],
  timisoara: [
    a('구시가 (우니리 광장 주변)', 'Old town (Union Square)', 'Piața Unirii, Timișoara', '걸어서 다 보기|Everything on foot', '우니리·빅토리에이·리베르타티 광장과 대성당, 오페라 극장을 걸어서 다닙니다.|Union, Victory and Liberty squares, the cathedral and the opera, all on foot.'),
  ],
  constanta: [
    a('구시가 (반도)', 'Old town (peninsula)', 'Constanța old town', '구경 거점|Sightseeing base', '카지노·오비디우스 광장·모스크가 걸어서 가깝습니다.|The casino, Ovid Square and mosque are all within walking distance.'),
    a('마마이아', 'Mamaia', 'Mamaia', '해변|Beach', '해변 호텔이 모여 있고 여름 밤 문화가 활발합니다. 구시가까진 버스로 다닙니다.|Beach hotels and summer nightlife; buses run to the old town.'),
  ],
  tulcea: [
    a('강변 중심가', 'Riverside centre', 'Tulcea centre', '배 투어 거점|Boat-trip base', '버스터미널과 선착장, 박물관이 걸어서 가깝습니다.|The bus station, quays and museum are all within walking distance.'),
  ],
  sinaia: [
    a('시내 중심', 'Town centre', 'Sinaia centre', '걸어서 다니기|On foot', '역과 수도원, 펠레슈 성까지 걸어서 다닙니다(성까지 오르막 20~30분).|Walk to the station, monastery and Peleș (20–30 minutes uphill to the castle).'),
  ],
  oradea: [
    a('중심가 (우니리 광장 주변)', 'Centre (Union Square)', 'Piața Unirii, Oradea', '걸어서 다 보기|Everything on foot', '광장과 리퍼블리치 거리, 요새가 걸어서 가깝습니다.|The square, Strada Republicii and the fortress are all within walking distance.'),
  ],
  iasi: [
    a('중심가 (슈테판 첼 마레 대로)', 'Centre (Bd. Ștefan cel Mare)', 'Bulevardul Ștefan cel Mare și Sfânt, Iași', '걸어서 다 보기|Everything on foot', '문화 궁전과 교회들이 대로를 따라 모여 있습니다.|The Palace of Culture and the churches line the boulevard.'),
  ],
  suceava: [
    a('시내 중심', 'Town centre', 'Suceava centre', '구경 거점|Sightseeing base', '요새와 성 요한 노이 수도원이 걸어서 가깝습니다. 수도원 투어는 대부분 여기서 출발합니다.|Walk to the fortress and the Monastery of St John the New; most monastery tours start here.'),
  ],
  'sighetu-marmatiei': [
    a('시내 중심', 'Town centre', 'Sighetu Marmației centre', '구경 거점|Sightseeing base', '기념관과 엘리 위젤 생가가 걸어서 가깝습니다.|Walk to the memorial and the Elie Wiesel house.'),
    a('마라무레슈 마을 민박', 'Maramureș village guesthouses', 'Maramureș', '시골 체험|Village life', '근교 마을 민박에서 묵으며 나무 교회와 시골 생활을 봅니다. 차가 있으면 편합니다.|Stay in a village guesthouse to see the wooden churches and rural life; easiest with a car.'),
  ],
  'vatican-city': [
    a('프라티', 'Prati', 'Prati, Rome', '바티칸 걸어서|Walk to the Vatican', '바티칸 박물관과 성 베드로 대성당까지 걸어서 10~15분입니다. 구시가보다 조용하고 콜라 디 리엔초 거리에 식당·상점이 있으며 오타비아노·레판토 지하철역이 있습니다.|10–15 minutes’ walk to the Vatican Museums and St Peter’s; quieter than the historic centre, with shops and restaurants on Via Cola di Rienzo and the Ottaviano and Lepanto metro stops.'),
  ],
  'andorra-la-vella': [
    a('안도라라베야·에스칼데스 중심', 'Andorra la Vella and Escaldes centre', 'Avinguda Meritxell, Andorra la Vella', '쇼핑·차 없이|Shopping, car-free', '메리체이 거리를 따라 상점과 호텔이 모여 있고 칼데아 온천도 가깝습니다. 공항·기차가 없어 바르셀로나·툴루즈에서 버스로 옵니다.|Shops and hotels along Avinguda Meritxell, close to the Caldea spa; no airport or railway, so buses come from Barcelona and Toulouse.'),
  ],
  'pas-de-la-casa': [
    a('파스 데 라 카사 마을', 'Pas de la Casa village', 'Pas de la Casa', '스키|Skiing', '그란발리라 스키장 한쪽 끝 마을로 슬로프가 바로 앞입니다.|A village at one end of Grandvalira with the slopes on the doorstep.'),
  ],
  ordino: [
    a('오르디노 마을', 'Ordino village', 'Ordino, Andorra', '조용한 계곡·발노르드 스키|Quiet valley, Vallnord', '높은 계곡의 조용한 마을로 발노르드 스키장과 산길이 가깝습니다.|A quiet high-valley village close to Vallnord and mountain roads.'),
  ],
  'escaldes-engordany': [
    a('에스칼데스 중심', 'Escaldes centre', 'Avinguda Carlemany, Escaldes-Engordany', '쇼핑·온천|Shopping, spa', '칼데아 온천과 카를레마니 거리 사이로, 안도라라베야 구시가까지 걸어갈 수 있습니다.|Between Caldea and Avinguda Carlemany, within walking distance of Andorra la Vella’s old quarter.'),
  ],
  'la-massana': [
    a('라 마사나 중심', 'La Massana centre', 'La Massana, Andorra', '스키·산행|Skiing, hiking', '스키장 곤돌라가 출발하고 오르디노·아린살 버스가 지나는 마을 중심입니다.|The village centre where the ski gondola starts and buses for Ordino and Arinsal pass.'),
  ],
  canillo: [
    a('카니요 마을', 'Canillo village', 'Canillo, Andorra', '스키·조용한 숙소|Skiing, quiet base', '스키장 곤돌라가 마을에서 출발하고 안도라라베야까지 버스로 오갑니다.|The ski gondola leaves from the village, with buses to Andorra la Vella.'),
  ],
  soldeu: [
    a('솔데우 마을', 'Soldeu village', 'Soldeu, Andorra', '스키|Skiing', '곤돌라 승강장 가까이에 호텔이 모여 있어 스키 타기에 편합니다.|Hotels cluster near the gondola station, handy for skiing.'),
  ],
  vaduz: [
    a('파두츠·샨', 'Vaduz and Schaan', 'Vaduz', '구경 거점|Sightseeing base', '나라의 중심지로 작아서 걸어 다니기 쉽고, 샨에 유스호스텔이 있습니다.|The country’s hub, compact and walkable, with a youth hostel in Schaan.'),
    a('트리젠베르크', 'Triesenberg', 'Triesenberg', '하이킹·산마을|Hiking, a hillside village', '파두츠 위 산비탈 마을로 발저 문화가 남아 있습니다.|A hillside village above Vaduz with Walser heritage.'),
  ],
  schaan: [
    a('샨·파두츠', 'Schaan and Vaduz', 'Schaan', '구경 거점|Sightseeing base', '파두츠와 붙어 있는 마을로 유스호스텔이 있고 버스·기차로 다닙니다.|Next to Vaduz, with a youth hostel and bus and rail links.'),
  ],
  malbun: [
    a('말분 마을', 'Malbun village', 'Malbun', '스키·알프스|Skiing, the Alps', '리히텐슈타인 유일의 스키장 마을로 산 숙소가 있습니다.|The country’s only ski resort village, with alpine hotels.'),
  ],
  balzers: [
    a('발처스 마을', 'Balzers village', 'Balzers', '조용한 마을·성 구경|Quiet village, the castle', '성 언덕 둘레에 작은 숙소가 있고, 파두츠까지 버스로 20분쯤 걸립니다.|A few small hotels around the castle hill, about 20 minutes by bus from Vaduz.'),
  ],
  triesenberg: [
    a('트리젠베르크 마을', 'Triesenberg village', 'Triesenberg', '전망·산행|Views, hiking', '라인 계곡이 내려다보이는 산마을 숙소로, 파두츠·말분 모두 버스로 가깝습니다.|Hillside hotels looking over the Rhine valley, a short bus ride from both Vaduz and Malbun.'),
  ],
  'eschen-nendeln': [
    a('에셴 마을', 'Eschen village', 'Eschen', '조용한 마을·산책|Quiet village, walking', '운터란트 한가운데라 셸렌베르크·샨이 버스로 가깝고, 오스트리아 펠트키르히도 가깝습니다.|In the middle of the Unterland, a short bus ride from Schellenberg and Schaan, and close to Feldkirch in Austria.'),
  ],
  schellenberg: [
    a('에셴에서 다녀오기', 'Visit from Eschen', 'Eschen', '당일치기|Day trip', '마을이 작아 숙소가 적으니 에셴이나 파두츠에 묵고 버스로 다녀오세요.|The village is tiny with few beds, so stay in Eschen or Vaduz and come by bus.'),
  ],
  kosice: [
    a('구시가 (흘라브나 거리)', 'Old town (Hlavná)', 'Hlavná, Košice', '걸어서 다니기|Walkable', '중심 거리를 따라 상점·식당·카페가 모여 있고 걸어서 다 다닙니다.|Shops, restaurants and cafés line the main street, all within walking distance.'),
  ],
  bardejov: [
    a('마을에서 묵기', 'In the town', 'Bardejov', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('코시체에서 다녀오기', 'Base in Košice', 'Košice', '거점에서 다녀오기|Day trip from a base', '버스로 약 1시간 15분이고 직행이 적습니다.|About 1 hr 15 by bus, with few direct services.'),
  ],
  poprad: [
    a('포프라트 시내', 'Poprad town', 'Poprad', '가성비·교통|Value, transport', '기차역이 있고 숙소가 싸지만 등산로까지는 멉니다.|Has the main station and cheaper rooms, but farther from the trailheads.'),
    a('스타리 스모코베츠', 'Starý Smokovec', 'Starý Smokovec', '타트라 등산 거점|Tatras hiking base', '타트라 한가운데로 흐레비에노크 케이블카와 등산로, 산악 전철역이 가깝습니다.|In the middle of the Tatras, by the Hrebienok funicular, trailheads and the mountain railway.'),
    a('슈트르바스케 플레소', 'Štrbské Pleso', 'Štrbské Pleso', '호수·높은 산|Lake, high trails', '호수 산책과 높은 산길이 가깝고 고급 호텔이 많아 비쌉니다.|Close to lake walks and high routes, with mostly upscale, pricier hotels.'),
  ],
  bled: [
    a('호숫가', 'Lakeside', 'Lake Bled lakeside', '호수 전망|Lake views', '호수가 보이는 방이 많고 블레드성과 시내가 가깝습니다. 여름에는 빨리 찹니다.|Many lake-view rooms, close to Bled Castle and the centre; fills fast in summer.'),
    a('시내 중심', 'Town centre', 'Bled town centre', '식당·편의|Dining, convenience', '상점·식당이 모여 있습니다. 호수에서 조금 떨어진 큰길 쪽 숙소는 더 싸고 걸어서 닿습니다.|Shops and restaurants; places a little back from the shore are cheaper and still walkable.'),
  ],
  bohinj: [
    a('리브체우 라즈 (호숫가)', 'Ribčev Laz (lakeside)', 'Ribčev Laz', '호숫가에서 묵기|By the lake', '호숫가 마을이라 버스 정류장과 교회, 산책로가 가깝습니다.|The lakeside village, close to the bus stop, the church and the walks.'),
    a('블레드에서 다녀오기', 'Base in Bled', 'Bled', '거점에서 다녀오기|Day trip from a base', '버스로 약 45분입니다.|About 45 min by bus.'),
  ],
  bovec: [
    a('보베츠 마을', 'Bovec village', 'Bovec', '아웃도어 거점|Outdoor base', '래프팅 업체와 식당, 버스 정류장이 마을 중심에 모여 있습니다.|Rafting outfitters, restaurants and the bus stop are all in the village centre.'),
    a('코바리드', 'Kobarid', 'Kobarid', '조용한 마을|Quieter village', '박물관과 폭포가 가깝고 미식 식당으로 이름난 마을입니다.|Close to the museum and waterfall, and known for its restaurants.'),
  ],
  piran: [
    a('피란 구시가', 'Piran old town', 'Tartini Square, Piran', '분위기·식당|Atmosphere, dining', '베네치아풍 건물과 타르티니 광장, 해안 산책로가 있습니다. 모래 해변이 없고 주차가 어려워 시내 밖 주차장에서 셔틀버스를 탑니다. 7~8월은 3~6달 전에 예약하세요.|Venetian buildings, Tartini Square and the seafront; no sandy beach and little parking, so use the garage outside town and the shuttle. Book 3–6 months ahead for July–August.'),
    a('포르토로시', 'Portorož', 'Portorož', '해변·리조트|Beach, resorts', '차로 잠깐 거리의 해변 휴양지로 큰 호텔과 모래 해변이 있습니다. 오래된 호텔이 많다는 평이 있습니다.|A short drive away, a beach resort with big hotels and sand; many hotels are described as dated.'),
  ],
  koper: [
    a('구시가', 'Old town', 'Koper old town', '처음 가는 여행에 추천|Best for a first visit', '광장과 대성당, 항구가 걸어서 닿고 버스터미널까지 걸어서 약 15분입니다.|The square, cathedral and harbour on foot; the bus station is about 15 min away.'),
    a('이졸라', 'Izola', 'Izola', '어촌에서 묵기|Fishing-town stay', '작은 항구 마을이라 조용하고 해산물 식당이 가깝습니다.|A quieter harbour town, close to seafood restaurants.'),
  ],
  maribor: [
    a('렌트 (드라바강 변 구시가)', 'Lent (old town on the Drava)', 'Lent, Maribor', '강변 산책·식당|Riverside, dining', '걸어서 다니기 좋고 카페·식당이 많습니다. 밤에 시끄럽고 주차가 어렵습니다.|Walkable with cafés and restaurants; noisy at night and parking is hard.'),
  ],
  ptuj: [
    a('구시가', 'Old town', 'Ptuj old town', '처음 가는 여행에 추천|Best for a first visit', '광장과 성, 와인 저장고가 걸어서 닿습니다.|The square, the castle and the wine cellar on foot.'),
  ],
  postojna: [
    a('류블랴나에서 다녀오기', 'Base in Ljubljana', 'Ljubljana city centre', '당일치기|Day trip', '차나 기차로 45분쯤이고 프레드야마성과 묶은 당일 투어가 많습니다.|About 45 minutes by car or train, with many day tours that add Predjama Castle.'),
  ],
  kamnik: [
    a('구시가', 'Old town', 'Kamnik old town', '처음 가는 여행에 추천|Best for a first visit', '성 언덕과 역이 걸어서 닿습니다.|The castle hill and station are on foot.'),
    a('류블랴나에서 다녀오기', 'Base in Ljubljana', 'Ljubljana', '거점에서 다녀오기|Day trip from a base', '기차로 약 40분입니다.|About 40 min by train.'),
  ],
  kranj: [
    a('구시가', 'Old town', 'Kranj old town', '처음 가는 여행에 추천|Best for a first visit', '박물관과 성당, 협곡이 걸어서 닿습니다.|The museums, church and canyon are on foot.'),
    a('류블랴나에서 다녀오기', 'Base in Ljubljana', 'Ljubljana', '거점에서 다녀오기|Day trip from a base', '버스로 약 30분입니다.|About 30 min by bus.'),
  ],
  'kranjska-gora': [
    a('마을 중심', 'Village centre', 'Kranjska Gora', '마을에서 묵기|Stay in the village', '버스 정류장과 리프트, 식당이 가깝습니다.|Close to the bus stop, lifts and restaurants.'),
    a('블레드에서 다녀오기', 'Base in Bled', 'Bled', '거점에서 다녀오기|Day trip from a base', '차로 약 40분입니다.|About 40 min by car.'),
  ],
  radovljica: [
    a('구시가', 'Old town', 'Linhartov trg Radovljica', '처음 가는 여행에 추천|Best for a first visit', '박물관과 성당이 모두 걸어서 닿습니다.|The museum and church are on foot.'),
    a('블레드에서 다녀오기', 'Base in Bled', 'Bled', '거점에서 다녀오기|Day trip from a base', '버스로 약 15분입니다.|About 15 min by bus.'),
  ],
  idrija: [
    a('시내', 'Centre', 'Idrija centre', '처음 가는 여행에 추천|Best for a first visit', '광산 갱도와 성이 걸어서 닿습니다.|The mine and castle are on foot.'),
    a('류블랴나에서 다녀오기', 'Base in Ljubljana', 'Ljubljana', '거점에서 다녀오기|Day trip from a base', '버스로 약 1시간입니다.|About 1 hr by bus.'),
  ],
  'nova-gorica': [
    a('시내', 'Centre', 'Nova Gorica centre', '처음 가는 여행에 추천|Best for a first visit', '역과 국경 광장이 걸어서 닿습니다.|The station and border square are on foot.'),
    a('류블랴나에서 다녀오기', 'Base in Ljubljana', 'Ljubljana', '거점에서 다녀오기|Day trip from a base', '버스로 약 1시간 40분입니다.|About 1 hr 40 by bus.'),
  ],
  tolmin: [
    a('시내', 'Centre', 'Tolmin centre', '처음 가는 여행에 추천|Best for a first visit', '버스터미널과 박물관이 가깝습니다.|Close to the bus station and museum.'),
    a('보베츠에서 다녀오기', 'Base in Bovec', 'Bovec', '거점에서 다녀오기|Day trip from a base', '차로 약 40분입니다.|About 40 min by car.'),
  ],
  vipava: [
    a('시내', 'Centre', 'Vipava centre', '처음 가는 여행에 추천|Best for a first visit', '샘과 저택이 걸어서 닿습니다.|The springs and mansion are on foot.'),
    a('류블랴나에서 다녀오기', 'Base in Ljubljana', 'Ljubljana', '거점에서 다녀오기|Day trip from a base', '버스로 약 1시간입니다.|About 1 hr by bus.'),
  ],
  cerknica: [
    a('시내', 'Centre', 'Cerknica centre', '처음 가는 여행에 추천|Best for a first visit', '호숫가 산책로가 가깝습니다.|Close to the lakeside paths.'),
    a('포스토이나에서 다녀오기', 'Base in Postojna', 'Postojna', '거점에서 다녀오기|Day trip from a base', '차로 약 20분입니다.|About 20 min by car.'),
  ],
  celje: [
    a('구시가', 'Old town', 'Celje old town', '처음 가는 여행에 추천|Best for a first visit', '역과 궁, 대성당이 걸어서 닿습니다.|The station, palace and cathedral are on foot.'),
    a('류블랴나에서 다녀오기', 'Base in Ljubljana', 'Ljubljana', '거점에서 다녀오기|Day trip from a base', '기차로 약 1시간 15분입니다.|About 1 hr 15 by train.'),
  ],
  velenje: [
    a('시내', 'Centre', 'Velenje centre', '처음 가는 여행에 추천|Best for a first visit', '버스터미널과 성이 가깝습니다.|Close to the bus station and castle.'),
    a('첼레에서 다녀오기', 'Base in Celje', 'Celje', '거점에서 다녀오기|Day trip from a base', '버스로 약 45분입니다.|About 45 min by bus.'),
  ],
  'logarska-dolina': [
    a('계곡 안 농가 민박', 'Farm stays in the valley', 'Logarska dolina', '계곡에서 묵기|Stay in the valley', '저녁과 이른 아침에 조용한 계곡을 걸을 수 있습니다.|Walk the valley at its quietest in the evening and early morning.'),
    a('첼레에서 다녀오기', 'Base in Celje', 'Celje', '거점에서 다녀오기|Day trip from a base', '차로 약 1시간 15분입니다.|About 1 hr 15 by car.'),
  ],
  'murska-sobota': [
    a('시내', 'Centre', 'Murska Sobota centre', '처음 가는 여행에 추천|Best for a first visit', '성과 역이 걸어서 닿습니다.|The castle and station are on foot.'),
    a('모라우스케 토플리체', 'Moravske Toplice', 'Moravske Toplice', '온천에서 묵기|Stay at a spa', '시내에서 차로 약 10분입니다.|About 10 min by car from town.'),
  ],
  'slovenj-gradec': [
    a('구시가', 'Old town', 'Slovenj Gradec old town', '처음 가는 여행에 추천|Best for a first visit', '성당과 미술관이 걸어서 닿습니다.|The church and gallery are on foot.'),
    a('마리보르에서 다녀오기', 'Base in Maribor', 'Maribor', '거점에서 다녀오기|Day trip from a base', '버스로 약 2시간이고 한 번 갈아탑니다.|About 2 hrs by bus with one change.'),
  ],
  brezice: [
    a('시내', 'Centre', 'Brežice centre', '처음 가는 여행에 추천|Best for a first visit', '성과 급수탑이 걸어서 닿습니다.|The castle and tower are on foot.'),
    a('차테시 온천', 'Čatež spa', 'Terme Čatež', '온천에서 묵기|Stay at a spa', '시내에서 차로 약 5분입니다.|About 5 min by car from town.'),
  ],
  'novo-mesto': [
    a('구시가', 'Old town', 'Novo mesto old town', '처음 가는 여행에 추천|Best for a first visit', '대성당과 박물관이 걸어서 닿습니다.|The cathedral and museum are on foot.'),
    a('류블랴나에서 다녀오기', 'Base in Ljubljana', 'Ljubljana', '거점에서 다녀오기|Day trip from a base', '버스로 약 1시간입니다.|About 1 hr by bus.'),
  ],
  levoca: [
    a('마을에서 묵기', 'In the town', 'Levoča', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('포프라트에서 다녀오기', 'Base in Poprad', 'Poprad', '거점에서 다녀오기|Day trip from a base', '기차와 버스로 약 50분입니다.|About 50 min by train and bus.'),
  ],
  'banska-bystrica': [
    a('구시가 (SNP 광장 주변)', 'Old town (SNP Square)', 'SNP Square, Banská Bystrica', '걸어서 구경|Sights on foot', '광장과 옛 건물, 식당이 걸어서 닿습니다.|The square, historic buildings and restaurants on foot.'),
  ],
  'banska-stiavnica': [
    a('마을에서 묵기', 'In the town', 'Banská Štiavnica', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('반스카비스트리차에서 다녀오기', 'Base in Banská Bystrica', 'Banská Bystrica', '거점에서 다녀오기|Day trip from a base', '기차로 약 1시간 45분(즈볼렌 환승)입니다.|About 1 hr 45 by train (change at Zvolen).'),
  ],
  trencin: [
    a('구시가 (미에로베 광장)', 'Old town (Mierové námestie)', 'Mierové námestie, Trenčín', '성 아래 광장|The square below the castle', '보행자 광장에 카페와 상점이 있고 트렌친성 계단이 바로 이어집니다.|A pedestrian square with cafés and shops leading straight to the castle steps.'),
  ],
  trnava: [
    a('구시가', 'Old town', 'Trojičné námestie, Trnava', '처음 가는 여행에 추천|Best for a first visit', '성벽 안 명소가 모두 걸어서 닿습니다.|All the sights inside the walls are on foot.'),
    a('브라티슬라바에서 다녀오기', 'Base in Bratislava', 'Bratislava', '거점에서 다녀오기|Day trip from a base', '기차로 약 30분입니다.|About 30 min by train.'),
  ],
  piestany: [
    a('시내·온천 섬', 'Centre & Spa Island', 'Winterova, Piešťany', '처음 가는 여행에 추천|Best for a first visit', '보행자 거리와 다리, 온천이 가깝습니다.|The pedestrian street, bridge and baths are close.'),
  ],
  skalica: [
    a('구시가', 'Old town', 'Námestie slobody, Skalica', '처음 가는 여행에 추천|Best for a first visit', '광장과 로툰다가 걸어서 가깝습니다.|Square and rotunda on foot.'),
  ],
  bojnice: [
    a('성 아래 광장', 'Below the castle', 'Hurbanovo námestie, Bojnice', '처음 가는 여행에 추천|Best for a first visit', '성과 동물원, 식당이 걸어서 가깝습니다.|Castle, zoo and restaurants on foot.'),
  ],
  komarno: [
    a('시내', 'Centre', 'Námestie generála Klapku, Komárno', '처음 가는 여행에 추천|Best for a first visit', '광장과 유럽 광장이 걸어서 가깝습니다.|The squares are within walking distance.'),
  ],
  zilina: [
    a('구시가', 'Old town', 'Mariánske námestie, Žilina', '처음 가는 여행에 추천|Best for a first visit', '광장과 역이 걸어서 가깝습니다.|Square and station on foot.'),
  ],
  'liptovsky-mikulas': [
    a('시내', 'Centre', 'Námestie osloboditeľov, Liptovský Mikuláš', '처음 가는 여행에 추천|Best for a first visit', '식당과 카페가 모여 있고 버스가 편합니다.|Restaurants and cafés, with easy buses.'),
    a('데메노바 계곡', 'Demänová valley', 'Demänovská Dolina', '스키·산행|Skiing and hiking', '야스나 스키장과 동굴이 가깝습니다.|Close to the Jasná ski area and the caves.'),
  ],
  ruzomberok: [
    a('시내', 'Centre', 'Námestie Andreja Hlinku, Ružomberok', '처음 가는 여행에 추천|Best for a first visit', '광장과 식당이 가깝습니다.|Close to the square and restaurants.'),
  ],
  'oravsky-podzamok': [
    a('마을에서 묵기', 'In the village', 'Oravský Podzámok', '마을에서 묵기|Stay in the village', '성이 바로 위에 있습니다.|Right below the castle.'),
    a('질리나에서 다녀오기', 'Base in Žilina', 'Žilina', '거점에서 다녀오기|Day trip from a base', '기차로 약 1시간 40분(환승)입니다.|About 1 hr 40 by train with a change.'),
  ],
  martin: [
    a('시내', 'Centre', 'Námestie S. H. Vajanského, Martin', '처음 가는 여행에 추천|Best for a first visit', '박물관과 식당이 가깝습니다.|Close to museums and restaurants.'),
    a('질리나에서 다녀오기', 'Base in Žilina', 'Žilina', '거점에서 다녀오기|Day trip from a base', '기차로 약 30분입니다.|About 30 min by train.'),
  ],
  zvolen: [
    a('시내', 'Centre', 'Námestie SNP, Zvolen', '처음 가는 여행에 추천|Best for a first visit', '광장과 성이 걸어서 가깝습니다.|Square and castle on foot.'),
    a('반스카비스트리차에서 다녀오기', 'Base in Banská Bystrica', 'Banská Bystrica', '거점에서 다녀오기|Day trip from a base', '버스로 약 35분입니다.|About 35 min by bus.'),
  ],
  kremnica: [
    a('구시가', 'Old town', 'Štefánikovo námestie, Kremnica', '마을에서 묵기|Stay in the town', '광장과 성이 걸어서 가깝습니다.|Square and castle on foot.'),
    a('반스카비스트리차에서 다녀오기', 'Base in Banská Bystrica', 'Banská Bystrica', '거점에서 다녀오기|Day trip from a base', '버스를 갈아타 약 1시간 50분입니다.|About 1 hr 50 by bus with a change.'),
  ],
  presov: [
    a('구시가', 'Old town', 'Hlavná, Prešov', '처음 가는 여행에 추천|Best for a first visit', '중심 거리의 명소가 걸어서 가깝습니다.|The sights on the main street are on foot.'),
    a('코시체에서 다녀오기', 'Base in Košice', 'Košice', '거점에서 다녀오기|Day trip from a base', '기차로 약 30분입니다.|About 30 min by train.'),
  ],
  kezmarok: [
    a('구시가', 'Old town', 'Hlavné námestie, Kežmarok', '처음 가는 여행에 추천|Best for a first visit', '교회와 성이 걸어서 가깝습니다.|Churches and castle on foot.'),
    a('포프라트에서 다녀오기', 'Base in Poprad', 'Poprad', '거점에서 다녀오기|Day trip from a base', '기차로 약 27분입니다.|About 27 min by train.'),
  ],
  'stara-lubovna': [
    a('시내', 'Centre', 'Námestie svätého Mikuláša, Stará Ľubovňa', '마을에서 묵기|Stay in the town', '광장과 버스가 가깝습니다.|Close to the square and buses.'),
    a('포프라트에서 다녀오기', 'Base in Poprad', 'Poprad', '거점에서 다녀오기|Day trip from a base', '기차로 약 1시간 15분입니다.|About 1 hr 15 by train.'),
  ],
  roznava: [
    a('구시가', 'Old town', 'Námestie baníkov, Rožňava', '처음 가는 여행에 추천|Best for a first visit', '광장과 대성당이 걸어서 가깝습니다.|Square and cathedral on foot.'),
    a('코시체에서 다녀오기', 'Base in Košice', 'Košice', '거점에서 다녀오기|Day trip from a base', '직행 버스로 약 1시간 15분이지만 편수가 적습니다.|About 1 hr 15 by direct bus, but few run.'),
  ],
  nitra: [
    a('구시가', 'Old town', 'Svätoplukovo námestie, Nitra', '걸어서 다니기|Walkable', '광장과 보행자 거리, 성이 걸어서 닿습니다.|The square, the pedestrian streets and the castle are all within walking distance.'),
  ],
  sarajevo: [
    a('바슈차르시야 (구시가)', 'Baščaršija (old town)', 'Baščaršija, Sarajevo', '처음이라면|First visit', '시장과 세빌 분수, 모스크를 걸어서 다닙니다.|The bazaar, Sebilj fountain and mosques on foot.'),
    a('첸타르 남쪽·비스트리크', 'Southern Centar and Bistrik', 'Bistrik, Sarajevo', '조용함·가까움|Quieter, still central', '라틴 다리와 황제 모스크가 걸어서 닿고 구시가보다 조용합니다.|The Latin Bridge and Emperor’s Mosque are walkable, and it is quieter than the bazaar.'),
  ],
  visegrad: [
    a('다리 주변', 'By the bridge', 'Višegrad centre', '처음 가는 여행에 추천|Best for a first visit', '다리와 안드리치그라드가 걸어서 닿습니다.|The bridge and Andrićgrad on foot.'),
  ],
  srebrenica: [
    a('사라예보에서 다녀오기', 'Base in Sarajevo', 'Sarajevo', '거점에서 다녀오기|Day trip from a base', '차나 투어로 약 2시간 30분입니다. 마을에는 숙소가 거의 없습니다.|About 2 hrs 30 by car or tour; there are very few places to stay in town.'),
  ],
  mostar: [
    a('구시가 (스타리 모스트 근처)', 'Old town (near the Old Bridge)', 'Stari Most, Mostar', '다리 걸어서|The bridge on foot', '다리와 시장 거리가 바로 앞입니다. 낮에는 붐비니 조용히 지내려면 시장에서 조금 떨어진 곳을 고르세요.|The bridge and bazaar on your doorstep; busy by day, so pick somewhere a little away from the bazaar for quiet.'),
  ],
  trebinje: [
    a('구시가 주변', 'Around the old town', 'Trebinje old town', '처음 가는 여행에 추천|Best for a first visit', '광장과 다리, 식당이 걸어서 닿습니다.|The square, bridge and restaurants on foot.'),
  ],
  'banja-luka': [
    a('시내 중심', 'City centre', 'Banja Luka city centre', '걸어서 구경·카페|Sights and cafés on foot', '카페·식당·상점이 모여 있고 주요 볼거리와 대중교통이 가깝습니다.|Cafés, restaurants and shops, close to the main sights and public transport.'),
  ],
  travnik: [
    a('구시가 (요새·플라바 보다 주변)', 'Old town (fortress and Plava Voda)', 'Plava Voda, Travnik', '작고 걸어 다니기 좋음|Compact, walkable', '트라브니크 요새와 샘, 박물관이 가깝고 시내 중심까지 5분쯤 걷습니다.|Close to the fortress, the springs and the museum, about five minutes’ walk to the centre.'),
  ],
  jajce: [
    a('구시가', 'Old town', 'Jajce old town', '처음 가는 여행에 추천|Best for a first visit', '폭포와 요새가 걸어서 닿습니다.|The waterfall and fortress on foot.'),
  ],
  neum: [
    a('네움 해변 마을', 'Neum seafront', 'Neum', '해변·가성비|Beach, value', '작아서 걸어 다니기 쉽고 크로아티아보다 싸고 덜 붐빕니다. 두브로브니크까지 차로 1시간쯤이며 국경을 넘으니 여권을 챙기세요.|Small and walkable, cheaper and calmer than Croatia; Dubrovnik is about an hour’s drive across a border, so bring your passport.'),
  ],
  bjelasnica: [
    a('바빈 도', 'Babin Do', 'Babin Do Bjelašnica', '산에서 묵기|Stay on the mountain', '스키장 바로 앞입니다.|Right by the slopes.'),
    a('사라예보에서 다녀오기', 'Base in Sarajevo', 'Sarajevo', '거점에서 다녀오기|Day trip from a base', '차로 약 35분입니다.|About 35 min by car.'),
  ],
  'kraljeva-sutjeska': [
    a('마을', 'Village', 'Kraljeva Sutjeska', '마을에서 묵기|Stay in the village', '수도원 바로 옆입니다.|Right by the monastery.'),
    a('사라예보에서 다녀오기', 'Base in Sarajevo', 'Sarajevo', '거점에서 다녀오기|Day trip from a base', '차로 약 1시간입니다.|About 1 hr by car.'),
  ],
  fojnica: [
    a('시내', 'Town', 'Fojnica centre', '처음 가는 여행에 추천|Best for a first visit', '수도원이 걸어서 닿습니다.|The monastery is on foot.'),
    a('사라예보에서 다녀오기', 'Base in Sarajevo', 'Sarajevo', '거점에서 다녀오기|Day trip from a base', '차로 약 1시간입니다.|About 1 hr by car.'),
  ],
  konjic: [
    a('시내 중심', 'Centre', 'Konjic centre', '처음 가는 여행에 추천|Best for a first visit', '다리와 버스터미널이 가깝습니다.|Close to the bridge and bus station.'),
    a('사라예보에서 다녀오기', 'Base in Sarajevo', 'Sarajevo', '거점에서 다녀오기|Day trip from a base', '버스로 약 1시간 20분입니다.|About 1 hr 20 by bus.'),
  ],
  medjugorje: [
    a('마을 중심', 'Village centre', 'Međugorje', '마을에서 묵기|Stay in the village', '성당과 언덕이 걸어서 닿습니다.|The church and hills are on foot.'),
    a('모스타르에서 다녀오기', 'Base in Mostar', 'Mostar', '거점에서 다녀오기|Day trip from a base', '차로 약 40분입니다.|About 40 min by car.'),
  ],
  stolac: [
    a('시내', 'Town', 'Stolac centre', '처음 가는 여행에 추천|Best for a first visit', '요새와 베고비나가 걸어서 닿습니다.|The fortress and Begovina are on foot.'),
    a('모스타르에서 다녀오기', 'Base in Mostar', 'Mostar', '거점에서 다녀오기|Day trip from a base', '차로 약 50분입니다.|About 50 min by car.'),
  ],
  livno: [
    a('시내', 'Town', 'Livno centre', '처음 가는 여행에 추천|Best for a first visit', '샘과 수도원이 걸어서 닿습니다.|The spring and monastery are on foot.'),
  ],
  bihac: [
    a('시내 중심', 'Centre', 'Bihać centre', '처음 가는 여행에 추천|Best for a first visit', '모스크와 탑, 강변이 걸어서 닿습니다.|The mosque, tower and riverside are on foot.'),
  ],
  cazin: [
    a('시내', 'Town', 'Cazin centre', '처음 가는 여행에 추천|Best for a first visit', '옛 성이 걸어서 닿습니다.|The old town is on foot.'),
    a('비하치에서 다녀오기', 'Base in Bihać', 'Bihać', '거점에서 다녀오기|Day trip from a base', '차로 약 35분입니다.|About 35 min by car.'),
  ],
  tuzla: [
    a('시내 중심', 'Centre', 'Tuzla centre', '처음 가는 여행에 추천|Best for a first visit', '호수와 광장이 걸어서 닿습니다.|The lake and squares are on foot.'),
  ],
  prijedor: [
    a('시내 중심', 'Centre', 'Prijedor centre', '처음 가는 여행에 추천|Best for a first visit', '버스터미널과 박물관이 가깝습니다.|Close to the bus station and museum.'),
    a('바냐루카에서 다녀오기', 'Base in Banja Luka', 'Banja Luka', '거점에서 다녀오기|Day trip from a base', '버스로 약 55분입니다.|About 55 min by bus.'),
  ],
  doboj: [
    a('시내 중심', 'Centre', 'Doboj centre', '처음 가는 여행에 추천|Best for a first visit', '역과 요새가 걸어서 닿습니다.|The station and fortress are on foot.'),
  ],
  bijeljina: [
    a('시내 중심', 'Centre', 'Bijeljina centre', '처음 가는 여행에 추천|Best for a first visit', '박물관과 수도원이 걸어서 닿습니다.|The museum and monastery are on foot.'),
  ],
  jahorina: [
    a('스키장 주변', 'Ski resort', 'Jahorina', '산에서 묵기|Stay on the mountain', '리프트가 가깝습니다.|Close to the lifts.'),
    a('사라예보에서 다녀오기', 'Base in Sarajevo', 'Sarajevo', '거점에서 다녀오기|Day trip from a base', '차로 약 50분입니다.|About 50 min by car.'),
  ],
  foca: [
    a('시내', 'Town', 'Foča centre', '처음 가는 여행에 추천|Best for a first visit', '버스터미널과 모스크가 가깝습니다.|Close to the bus station and mosque.'),
  ],
  brcko: [
    a('시내 중심', 'Centre', 'Brčko centre', '처음 가는 여행에 추천|Best for a first visit', '시청과 강변이 걸어서 닿습니다.|The city hall and riverside are on foot.'),
  ],
  ulcinj: [
    a('구시가와 작은 해변 주변', 'Old town & Small Beach', 'Ulcinj old town', '처음 가는 여행에 추천|Best for a first visit', '구시가와 시내 해변, 식당이 걸어서 닿습니다.|The old town, town beach and restaurants on foot.'),
  ],
  niksic: [
    a('시내 중심', 'Centre', 'Nikšić centre', '처음 가는 여행에 추천|Best for a first visit', '역과 궁, 요새가 걸어서 닿습니다.|The station, palace and fortress are on foot.'),
    a('포드고리차에서 다녀오기', 'Base in Podgorica', 'Podgorica', '거점에서 다녀오기|Day trip from a base', '기차로 약 1시간 5분입니다.|About 1 hr 5 by train.'),
  ],
  danilovgrad: [
    a('시내', 'Centre', 'Danilovgrad centre', '처음 가는 여행에 추천|Best for a first visit', '역과 강변이 가깝습니다.|Close to the station and the river.'),
    a('포드고리차에서 다녀오기', 'Base in Podgorica', 'Podgorica', '거점에서 다녀오기|Day trip from a base', '기차로 약 30분입니다.|About 30 min by train.'),
  ],
  risan: [
    a('마을 중심', 'Village centre', 'Risan', '마을에서 묵기|Stay in the village', '모자이크와 버스 정류장이 걸어서 닿습니다.|The mosaics and the bus stop are on foot.'),
    a('코토르에서 다녀오기', 'Base in Kotor', 'Kotor', '거점에서 다녀오기|Day trip from a base', '차로 약 30분입니다.|About 30 min by car.'),
  ],
  tivat: [
    a('시내·포르토 몬테네그로', 'Centre & Porto Montenegro', 'Tivat centre', '처음 가는 여행에 추천|Best for a first visit', '해안 산책로와 항구가 걸어서 닿습니다.|The promenade and marina are on foot.'),
    a('코토르에서 다녀오기', 'Base in Kotor', 'Kotor', '거점에서 다녀오기|Day trip from a base', '차로 약 15분입니다.|About 15 min by car.'),
  ],
  'sveti-stefan': [
    a('마을과 해변', 'Village & beach', 'Sveti Stefan', '마을에서 묵기|Stay in the village', '해변과 전망 지점이 걸어서 닿습니다.|The beach and viewpoints are on foot.'),
    a('부드바에서 다녀오기', 'Base in Budva', 'Budva', '거점에서 다녀오기|Day trip from a base', '차로 약 20분입니다.|About 20 min by car.'),
  ],
  petrovac: [
    a('해변 앞', 'Beachfront', 'Petrovac na Moru', '마을에서 묵기|Stay in the village', '해변과 요새가 걸어서 닿습니다.|The beach and fortress are on foot.'),
    a('부드바에서 다녀오기', 'Base in Budva', 'Budva', '거점에서 다녀오기|Day trip from a base', '차로 약 30분입니다.|About 30 min by car.'),
  ],
  bar: [
    a('토폴리차·시내', 'Topolica & centre', 'Bar centre', '처음 가는 여행에 추천|Best for a first visit', '역과 항구, 바닷가 산책로가 가깝습니다.|Close to the station, port and promenade.'),
  ],
  virpazar: [
    a('마을 중심', 'Village centre', 'Virpazar', '마을에서 묵기|Stay in the village', '부두와 역이 걸어서 닿습니다.|The quay and station are on foot.'),
    a('포드고리차에서 다녀오기', 'Base in Podgorica', 'Podgorica', '거점에서 다녀오기|Day trip from a base', '기차로 약 30분입니다.|About 30 min by train.'),
  ],
  pluzine: [
    a('마을 중심', 'Village centre', 'Plužine', '마을에서 묵기|Stay in the village', '호숫가와 버스 정류장이 가깝습니다.|Close to the lake and bus stop.'),
    a('자블야크에서 다녀오기', 'Base in Žabljak', 'Žabljak', '거점에서 다녀오기|Day trip from a base', '차로 약 1시간입니다.|About 1 hr by car.'),
  ],
  pljevlja: [
    a('시내 중심', 'Centre', 'Pljevlja centre', '처음 가는 여행에 추천|Best for a first visit', '모스크와 박물관이 걸어서 닿습니다.|The mosque and museum are on foot.'),
    a('자블야크에서 다녀오기', 'Base in Žabljak', 'Žabljak', '거점에서 다녀오기|Day trip from a base', '차로 약 1시간 20분입니다.|About 1 hr 20 by car.'),
  ],
  kolasin: [
    a('마을 중심', 'Village centre', 'Kolašin centre', '처음 가는 여행에 추천|Best for a first visit', '버스터미널과 식당이 가깝습니다.|Close to the bus station and restaurants.'),
  ],
  'bijelo-polje': [
    a('시내 중심', 'Centre', 'Bijelo Polje centre', '처음 가는 여행에 추천|Best for a first visit', '역과 교회가 가깝습니다.|Close to the station and churches.'),
  ],
  berane: [
    a('시내 중심', 'Centre', 'Berane centre', '처음 가는 여행에 추천|Best for a first visit', '버스터미널과 박물관이 가깝습니다.|Close to the bus station and museum.'),
  ],
  rozaje: [
    a('시내 중심', 'Centre', 'Rožaje centre', '처음 가는 여행에 추천|Best for a first visit', '버스터미널과 박물관이 가깝습니다.|Close to the bus station and museum.'),
  ],
  plav: [
    a('마을 중심', 'Village centre', 'Plav centre', '처음 가는 여행에 추천|Best for a first visit', '호수와 탑이 걸어서 닿습니다.|The lake and tower are on foot.'),
  ],
  gusinje: [
    a('마을 중심', 'Village centre', 'Gusinje', '마을에서 묵기|Stay in the village', '산길 출발점까지 차로 가깝습니다.|A short drive to the trailheads.'),
    a('플라브에서 다녀오기', 'Base in Plav', 'Plav', '거점에서 다녀오기|Day trip from a base', '차로 약 20분입니다.|About 20 min by car.'),
  ],
  podgorica: [
    a('시내 중심', 'City centre', 'Podgorica city centre', '걸어서 구경·가성비|Walkable, good value', '숙소 대부분이 모여 있고 볼거리가 걸어서 닿으며 값이 싼 편입니다.|Most hotels are here, the sights are walkable and prices are low.'),
  ],
  golubac: [
    a('골루바츠 마을', 'Golubac village', 'Golubac', '마을에서 묵기|Stay in the village', '강변에 민박과 작은 호텔이 있습니다. 협곡을 둘러보려면 차가 편합니다.|Guesthouses and small hotels along the river; a car helps for the gorge.'),
  ],
  'novi-sad': [
    a('구시가 (즈마이 요비나 거리·자유 광장)', 'Old town (Zmaj Jovina and Liberty Square)', 'Zmaj Jovina, Novi Sad', '걸어서·카페|On foot, cafés', '보행자 거리에 카페·식당이 늘어서 있고 페트로바라딘 요새는 다리 건너 가깝습니다. 보행자 거리 바로 옆은 밤에 시끄러울 수 있습니다.|A pedestrian street of cafés and restaurants, with Petrovaradin Fortress just over the bridge; right by the street it can be noisy at night.'),
  ],
  'sremski-karlovci': [
    a('구시가 (광장 주변)', 'Old town (around the square)', 'Sremski Karlovci', '마을에서 묵기|Stay in the town', '광장과 와인 저장고가 걸어서 닿습니다.|The square and wine cellars on foot.'),
    a('노비사드에서 다녀오기', 'Base in Novi Sad', 'Novi Sad', '거점에서 다녀오기|Day trip from a base', '버스로 약 30분입니다.|About 30 min by bus.'),
  ],
  nis: [
    a('시내 중심 (밀란 왕 광장·니샤바강 변)', 'Centre (King Milan Square and the Nišava)', 'King Milan Square, Niš', '걸어서 구경|Sights on foot', '작은 도심이라 니시 요새와 식당가가 걸어서 닿습니다.|A compact centre where Niš Fortress and the restaurants are walkable.'),
  ],
  kutaisi: [
    a('구시가 (하얀 다리 주변)', 'Historic centre (by the White Bridge)', 'White Bridge, Kutaisi', '걸어서 구경|Sights on foot', '구시가와 강변 카페가 걸어서 닿습니다.|The old centre and riverside cafés on foot.'),
  ],
  stepantsminda: [
    a('스테판츠민다 마을 (강 동쪽)', 'Stepantsminda village (east bank)', 'Stepantsminda', '식당·편의|Restaurants', '식당과 가게가 모여 있고 게스트하우스가 많습니다.|Restaurants and shops, with plenty of guesthouses.'),
    a('게르게티 마을', 'Gergeti village', 'Gergeti', '트레킹|Trekking', '게르게티 교회 등산로 입구가 가까워 걷는 시간을 30분쯤 줄입니다.|Close to the trail up to Gergeti church, saving about 30 minutes of hiking.'),
  ],
  mtskheta: [
    a('대성당 주변', 'Around the cathedral', 'Svetitskhoveli Cathedral', '조용한 저녁|Quiet evenings', '당일치기 손님이 떠난 뒤 조용한 구시가에서 묵습니다.|Stay in the old town once the day-trippers have gone.'),
  ],
  gori: [
    a('시내 중심', 'Town centre', 'Gori', '걸어서 다니기|Walkable', '박물관과 요새가 걸어서 가깝습니다. 트빌리시에서 당일치기도 많이 합니다.|The museum and fortress are on foot; many visit as a day trip from Tbilisi.'),
  ],
  akhaltsikhe: [
    a('라바티 성 근처', 'Near Rabati Castle', 'Rabati Castle', '구경하기 편함|Handy for sightseeing', '성채가 걸어서 가깝고 버스터미널도 멀지 않습니다.|The castle is on foot and the bus station is close.'),
  ],
  borjomi: [
    a('공원 입구 근처', 'Near the park entrance', 'Borjomi Central Park', '걸어서 다니기|Walkable', '공원과 케이블카, 식당이 걸어서 가깝습니다.|The park, cable car and restaurants are on foot.'),
  ],
  telavi: [
    a('시내 중심', 'Town centre', 'Telavi', '걸어서 다니기|Walkable', '궁전과 시장이 걸어서 가깝고 와이너리 투어가 여기서 떠납니다.|The palace and market are on foot, and winery tours start here.'),
    a('와이너리 숙소', 'Winery stays', 'Kvareli', '와인 여행|Wine trips', '포도밭 안 와이너리 호텔에서 묵습니다. 차가 있으면 편합니다.|Stay at a winery hotel among the vineyards; easier with a car.'),
  ],
  zugdidi: [
    a('기차역 근처', 'Near the station', 'Zugdidi railway station', '교통 거점|Transport hub', '메스티아행 마르슈루트카가 역 앞에서 떠나 하룻밤 묵기 편합니다.|Marshrutkas to Mestia leave from outside the station, handy for an overnight stop.'),
  ],
  mestia: [
    a('세티 광장 주변', 'Around Seti Square', 'Seti Square Mestia', '걸어서 다니기|Walkable', '박물관과 식당, 마르슈루트카 정류장이 걸어서 가깝습니다.|The museum, restaurants and marshrutka stop are on foot.'),
    a('우슈굴리', 'Ushguli', 'Ushguli', '오지 마을|Remote village', '탑 마을의 게스트하우스에서 묵으며 조용한 밤을 보냅니다.|Spend a quiet night in a guesthouse among the towers.'),
  ],
  sighnaghi: [
    a('성벽 안 구시가', 'Old town', 'Sighnaghi old town', '아침 산책·전망|Morning walks, views', '광장과 성벽까지 걸어서 다닙니다. 비탈과 계단이 많으니 숙소 위치를 확인하세요.|The square and walls on foot; there are many slopes and stairs, so check the exact location.'),
  ],
  bitola: [
    a('시로크 소카크 주변', 'Around Širok Sokak', 'Širok Sokak, Bitola', '걸어서 구경|Sights on foot', '보행자 거리 주변이라 대부분의 볼거리와 헤라클레아 유적까지 걸어서 닿습니다.|Around the pedestrian street, with most sights and the ruins of Heraclea within walking distance.'),
  ],
  nicosia: [
    a('성벽 안 구시가', 'Old city inside the walls', 'Ledra Street, Nicosia', '걸어서 구경·식당|Sights and dining on foot', '베네치아 성벽 안에 박물관과 교회, 레드라·오나사고루 거리의 카페·식당이 모여 있습니다.|Museums and churches inside the Venetian walls, with cafés and restaurants on Ledra and Onasagorou streets.'),
  ],
  'ayia-napa': [
    a('시내 중심', 'Town centre', 'Ayia Napa centre', '밤 문화|Nightlife', '광장과 바, 클럽이 모여 있습니다. 밤에는 창문을 닫아도 시끄럽고 모래 해변까지는 버스나 택시를 탑니다.|The main square, bars and clubs; noisy at night even with windows shut, and the sandy beaches need a bus or taxi.'),
    a('니시 해변 쪽', 'Nissi Beach area', 'Nissi Beach', '해변 걸어서|Walk to the beach', '해변이 걸어서 닿고 시내보다 조용합니다. 젊은 여행자와 커플이 많습니다.|The beach on foot and calmer than the centre; popular with young travellers and couples.'),
    a('마크로니소스·란다', 'Makronissos and Landa', 'Makronissos, Ayia Napa', '가장 조용함|Quietest', '가족용·성인 전용 호텔이 있는 조용한 지역으로 니시 해변이 가깝습니다.|A quiet area of family and adults-only hotels, a short trip from Nissi.'),
  ],
  larnaca: [
    a('피니쿠데스 해변', 'Finikoudes seafront', 'Finikoudes Larnaca', '처음 가는 여행에 추천|Best for a first visit', '해변과 성 라자로 교회, 요새가 걸어서 가깝고 공항까지 택시로 15분쯤입니다.|The beach, St Lazarus and the fort are on foot, and the airport is about 15 minutes by taxi.'),
    a('맥켄지 해변', 'Mackenzie Beach', 'Mackenzie Beach Larnaca', '해변 휴양|Beach holiday', '공항과 시내 사이의 해변 지구로 바와 식당이 많습니다. 시내까지는 걸어서 25분쯤입니다.|A beach district between the airport and town with many bars and restaurants; town is about a 25-minute walk.'),
  ],
  troodos: [
    a('카코페트리아 옛 마을', 'Kakopetria old village', 'Kakopetria', '분위기|Atmosphere', '옛 돌집을 고친 숙소에서 묵으며 벽화 교회와 산을 다닙니다.|Stay in a restored stone house and explore the churches and mountains.'),
    a('플라트레스', 'Platres', 'Pano Platres', '산 휴양|Mountain resort', '호텔과 식당이 많고 폭포 산책로가 가깝습니다.|More hotels and restaurants, with the waterfall trails nearby.'),
  ],
  polis: [
    a('폴리스 시내', 'Polis town', 'Polis Chrysochous', '조용한 거점|A quiet base', '시내 식당과 해변이 가깝고 라치 항구까지 차로 5분입니다.|Restaurants and the beach are close, and Latchi harbour is 5 minutes by car.'),
    a('라치', 'Latchi', 'Latchi', '바닷가|By the sea', '항구 바로 옆이라 보트 투어에 편하고 해산물 식당이 많습니다.|Right by the harbour, handy for boat trips, with many seafood restaurants.'),
  ],
  berat: [
    a('망갈렘', 'Mangalem', 'Mangalem, Berat', '성 아래 구시가|Old town below the castle', '성 언덕 아래 가장 중심이 되는 구역으로 볼거리를 걸어서 다닙니다.|The most central quarter at the foot of the castle hill, with the sights on foot.'),
    a('고리차', 'Gorica', 'Gorica, Berat', '조용함·전망|Quieter, views', '강 건너편 조용한 구역으로 망갈렘의 돌지붕 집들이 가장 잘 보입니다.|The quieter quarter across the river, with the best views of Mangalem’s stone-roofed houses.'),
  ],
  gjirokaster: [
    a('옛 시장 (바자르) 주변', 'Around the old bazaar', 'Old Bazaar, Gjirokastër', '구시가 한가운데|Heart of the old town', '상점과 식당이 모여 있고 볼거리가 걸어서 닿습니다. 성 쪽 언덕 위 숙소는 조용하지만 오르막을 걸어 돌아가야 합니다.|Shops and restaurants with the sights on foot; places higher up towards the castle are quieter but mean an uphill walk home.'),
  ],
  sarande: [
    a('시내 중심·해안 산책로', 'Centre and promenade', 'Sarandë promenade', '처음이라면|First visit', '항구와 산책로, 바·카페를 걸어서 다니고 크사밀·부트린트행 버스가 해안에서 떠납니다.|The port, promenade, bars and cafés on foot, with buses to Ksamil and Butrint from the seafront.'),
    a('크사밀', 'Ksamil', 'Ksamil', '해변|Beaches', '남쪽으로 14km쯤 떨어진 하얀 모래 해변 마을입니다.|A white-sand beach village about 14 km south.'),
  ],
  durres: [
    a('구시가·항구 주변', 'Old town & harbour', 'Durrës Amphitheatre', '처음 가는 여행에 추천|Best for a first visit', '원형극장과 박물관, 페리 터미널이 걸어서 가깝습니다.|The amphitheatre, museum and ferry terminal are all on foot.'),
    a('해변 지구', 'Beach district', 'Plazhi i Durrësit', '해변 휴양|Beach holiday', '시내 남쪽 해변을 따라 호텔이 길게 늘어서 있고, 시내까지는 버스나 택시로 갑니다.|Hotels line the beach south of town; the centre is a bus or taxi ride away.'),
  ],
  kruje: [
    a('성 주변', 'Around the castle', 'Krujë Castle', '하룻밤 묵기|An overnight stop', '옛 집을 고친 작은 숙소가 몇 곳 있어 당일치기 손님이 떠난 저녁에 조용합니다.|A few small guesthouses in old houses; quiet in the evening once the day-trippers have gone.'),
  ],
  shkoder: [
    a('보행자 거리 주변', 'Pedestrian street area', 'Rruga Kolë Idromeno', '처음 가는 여행에 추천|Best for a first visit', '카페와 식당, 박물관이 걸어서 가깝고 자전거 대여도 쉽습니다. 성까지는 걸어서 30분쯤입니다.|Cafés, restaurants and the museum are on foot and bikes are easy to rent; the castle is about 30 minutes’ walk.'),
  ],
  korce: [
    a('옛 바자르 주변', 'Old bazaar area', 'Old Bazaar Korçë', '처음 가는 여행에 추천|Best for a first visit', '바자르의 옛 집을 고친 숙소가 많고 대성당과 박물관이 걸어서 가깝습니다.|Many guesthouses in restored bazaar houses, with the cathedral and museum on foot.'),
  ],
  vlore: [
    a('시내 중심·해안 산책로', 'Centre & seafront', 'Flag Square Vlorë', '처음 가는 여행에 추천|Best for a first visit', '광장과 모스크, 산책로가 걸어서 가깝고 버스터미널도 멀지 않습니다.|The square, mosque and seafront are on foot, and the bus station is not far.'),
    a('남쪽 해변 (우이 이 프토흐터)', 'Southern beaches (Uji i Ftohtë)', 'Uji i Ftohtë Vlorë', '해변 휴양|Beach holiday', '시내 남쪽 해안을 따라 호텔이 이어지고 바다가 더 맑습니다. 시내까지는 버스나 택시로 갑니다.|Hotels line the coast south of town where the sea is clearer; the centre is a bus or taxi ride away.'),
  ],
  himare: [
    a('해변 마을', 'Beach town', 'Himarë', '해변 휴양|Beach holiday', '해변과 식당이 걸어서 가깝습니다. 옛 마을까지는 걸어서 30분쯤 오릅니다.|The beach and restaurants are on foot; the old village is about a 30-minute walk up.'),
  ],
  mdina: [
    a('음디나·라바트', 'Mdina and Rabat', 'Rabat, Malta', '조용한 중세 마을|Quiet medieval town', '성벽 안 작은 숙소에서 골목과 궁전을 걸어서 봅니다. 바로 붙은 라바트는 대중교통이 편하고 큰 숙소가 있습니다.|Small boutique stays inside the walls, steps from the lanes and palaces; neighbouring Rabat has easier buses and larger hotels.'),
    a('발레타에서 다녀오기', 'Base in Valletta', 'Valletta', '식당·저녁|Dining, evenings', '식당과 저녁 분위기는 발레타가 낫습니다. 음디나는 당일로 다녀옵니다.|Valletta is livelier for dinner and evenings; visit Mdina as a day trip.'),
  ],
  sliema: [
    a('슬리마 해안', 'Sliema seafront', 'Tower Road Sliema', '바다·발레타 접근|Sea, easy Valletta', '산책로를 따라 호텔이 많고, 페리로 발레타까지 약 10분입니다.|Plenty of hotels along the promenade, about 10 minutes from Valletta by ferry.'),
    a('세인트줄리언스·파처빌', 'St Julian’s & Paceville', 'Paceville', '밤 문화|Nightlife', '식당·바·클럽이 모여 밤늦게까지 시끄럽습니다.|Restaurants, bars and clubs, lively and noisy late into the night.'),
  ],
  mellieha: [
    a('멜리하 마을·해변', 'Mellieħa village & bay', 'Mellieħa', '해변·고조 거점|Beaches, base for Gozo', '언덕 위 마을과 아래 해변에 호텔이 있고, 치르케와 페리 터미널까지 차로 약 10분입니다.|Hotels in the hilltop village and down by the bay, about 10 minutes by road from the Ċirkewwa ferry terminal.'),
  ],
  tartu: [
    a('구시가 (시청 광장 주변)', 'Old town (Town Hall Square)', 'Town Hall Square, Tartu', '걸어서 구경|Sights on foot', '시청 광장과 대학, 토메매기 언덕이 걸어서 닿습니다.|Town Hall Square, the university and Toomemägi hill on foot.'),
  ],
  parnu: [
    a('해변 쪽', 'Beach area', 'Pärnu beach', '바다·스파|Sea and spas', '해변과 해변 공원 옆에 스파 호텔이 많고 시내까지 15분쯤 걷습니다.|Spa hotels by the beach and its park, about 15 minutes’ walk to town.'),
    a('시내 중심', 'Town centre', 'Rüütli, Pärnu', '식당·쇼핑|Dining, shopping', '뤼틀리 보행자 거리와 광장 주변에 식당·상점이 모여 있습니다.|Restaurants and shops around the Rüütli pedestrian street and the square.'),
  ],
  rakvere: [
    a('탈린에서 다녀오기', 'Base in Tallinn', 'Tallinn', '당일치기|Day trip', '기차로 약 1시간 30분이라 탈린에서 하루 다녀오기 좋습니다.|About 1 hr 30 min by train, an easy day trip from Tallinn.'),
    a('라크베레 시내', 'Rakvere centre', 'Rakvere', '라헤마 거점|Base for Lahemaa', '성 아래 시내에 묵으면 라헤마 국립공원까지 가깝습니다.|Staying below the castle puts Lahemaa National Park close by.'),
  ],
  narva: [
    a('성과 시내 중심', 'Castle & centre', 'Narva', '교통이 편한 곳|Convenient', '역과 성, 강변 산책로가 걸어서 가깝습니다.|The station, castle and promenade are within walking distance.'),
    a('나르바예수', 'Narva-Jõesuu', 'Narva-Jõesuu', '해변 휴양|Beach resort', '해변의 스파 호텔에 묵고 나르바로 다녀옵니다.|Stay in a beach spa hotel and visit Narva from there.'),
  ],
  viljandi: [
    a('구시가와 성 공원', 'Old town & castle park', 'Viljandi', '걸어서 다 보기|Everything on foot', '성터와 음악 센터, 호수가 모두 걸어서 가깝습니다.|The castle ruins, music centre and lake are all within walking distance.'),
    a('타르투에서 다녀오기', 'Base in Tartu', 'Tartu', '당일치기|Day trip', '버스로 약 1시간 15분이라 타르투에서 다녀올 수 있습니다.|About 1 hr 15 min by bus, so visitable from Tartu.'),
  ],
  haapsalu: [
    a('구시가와 바닷가', 'Old town & seafront', 'Haapsalu', '걸어서 다 보기|Everything on foot', '성과 산책로, 박물관이 모두 걸어서 가깝습니다.|The castle, promenade and museums are all within walking distance.'),
  ],
  kuressaare: [
    a('성과 시내 중심', 'Castle & centre', 'Kuressaare', '교통이 편한 곳|Convenient', '성과 스파 호텔, 버스터미널이 가깝습니다.|Close to the castle, spa hotels and bus station.'),
  ],
  jurmala: [
    a('마요리', 'Majori', 'Majori, Jūrmala', '처음이라면|First visit', '식당·상점·보행자 거리가 가장 많이 모여 있고 기차역이 있습니다.|The most restaurants, shops and pedestrian streets, with a railway station.'),
    a('리가에서 다녀오기', 'Base in Riga', 'Riga Central Station', '당일치기|Day trip', '가까워 당일치기로 쉽게 다녀옵니다.|Close enough for an easy day trip.'),
  ],
  sigulda: [
    a('리가에서 다녀오기', 'Base in Riga', 'Riga Central Station', '당일치기|Day trip', '기차로 45분~1시간입니다. 볼거리 사이를 꽤 많이 걸어야 합니다.|45 minutes to an hour by train; expect a lot of walking between the sights.'),
    a('시굴다 마을', 'Sigulda town', 'Sigulda', '하룻밤·투라이다성|Overnight, Turaida', '투라이다성 등 주변을 느긋하게 둘러보기 좋은 거점입니다.|A good base to explore Turaida Castle and the area at a slower pace.'),
  ],
  cesis: [
    a('구시가', 'Old town', 'Cēsis Old Town', '걸어서 다 보기|Everything on foot', '성과 교회, 식당이 모두 걸어서 가깝습니다.|The castle, church and restaurants are all within walking distance.'),
    a('리가에서 다녀오기', 'Base in Riga', 'Riga', '당일치기|Day trip', '기차로 약 1시간 30분이라 시굴다와 함께 하루에 다녀올 수 있습니다.|About 1 hr 30 min by train, so it pairs with Sigulda in a day.'),
  ],
  kuldiga: [
    a('구시가', 'Old town', 'Kuldīga Old Town', '걸어서 다 보기|Everything on foot', '폭포와 다리, 구시가가 모두 걸어서 가깝습니다.|The falls, bridge and old town are all within walking distance.'),
  ],
  liepaja: [
    a('시내와 해변 공원', 'Centre & Seaside Park', 'Liepāja centre', '교통이 편한 곳|Convenient', '버스터미널과 해변, 콘서트홀이 가깝고 카로스타까지 시내버스가 다닙니다.|Close to the bus station, beach and concert hall, with city buses to Karosta.'),
  ],
  ventspils: [
    a('구시가와 성', 'Old town & castle', 'Ventspils Old Town', '걸어서 다 보기|Everything on foot', '성과 강변, 버스터미널이 가깝고 해변까지 걸어서 20분 안팎입니다.|Close to the castle, riverside and bus station, about 20 minutes’ walk from the beach.'),
  ],
  daugavpils: [
    a('시내 중심', 'City centre', 'Daugavpils centre', '교통이 편한 곳|Convenient', '역과 시내가 가깝고, 요새까지 트램이 다닙니다.|Close to the station, with trams to the fortress.'),
  ],
  klaipeda: [
    a('구시가 (극장 광장 주변)', 'Old town (Theatre Square)', 'Theatre Square, Klaipėda', '걸어서 구경|Sights on foot', '극장 광장과 다네강 변, 성터가 걸어서 닿습니다. 쿠르시우 사주의 니다는 50km 떨어져 따로 묵는 편이 낫습니다.|Theatre Square, the Danė riverside and the castle site on foot; Nida on the Curonian Spit is 50 km away and better as its own stay.'),
  ],
  siauliai: [
    a('시내 중심', 'City centre', 'Šiauliai centre', '교통이 편한 곳|Convenient', '역과 버스터미널, 대성당이 걸어서 가깝습니다.|The station, bus station and cathedral are all within walking distance.'),
  ],
  palanga: [
    a('바사나비추스 거리 주변', 'Around J. Basanavičius Street', 'J. Basanavičiaus gatvė Palanga', '걸어서 다 보기|Everything on foot', '해변과 해상 다리, 식당이 걸어서 가깝고 호박 박물관까지 15분 안팎입니다.|Close to the beach, pier and restaurants, about 15 minutes’ walk from the amber museum.'),
  ],
  nida: [
    a('니다 마을', 'Nida village', 'Nida', '걸어서 다 보기|Everything on foot', '석호 쪽 마을에 숙소가 모여 있고, 사구와 해변까지 걷거나 자전거로 갑니다.|Places to stay cluster in the lagoon-side village, with the dune and beach a walk or bike ride away.'),
    a('클라이페다에서 다녀오기', 'Base in Klaipėda', 'Klaipėda', '당일치기|Day trip', '페리와 버스로 약 1시간 15분이라 하루에 다녀올 수 있습니다.|About 1 hr 15 min by ferry and bus, so it works as a day trip.'),
  ],
  druskininkai: [
    a('시내 중심과 강변', 'Centre & riverside', 'Druskininkai centre', '걸어서 다 보기|Everything on foot', '버스터미널과 공원, 아쿠아 파크, 케이블카가 걸어서 가깝습니다.|The bus station, park, water park and cable car are all within walking distance.'),
  ],
  chisinau: [
    a('시내 중심 (슈테판 첼 마레 거리)', 'Centre (Ștefan cel Mare boulevard)', 'Ștefan cel Mare boulevard, Chișinău', '걸어서 구경|Sights on foot', '대성당과 슈테판 대공 공원, 오페라 극장, 카페·바가 가깝습니다.|Close to the cathedral, Ștefan cel Mare park, the opera and cafés.'),
  ],
  'orheiul-vechi': [
    a('키시너우에서 다녀오기', 'Base in Chișinău', 'Chișinău city centre', '당일치기|Day trip', '50km쯤, 차로 1시간입니다. 북부 버스 터미널에서 미니버스가 다니지만 돌아오는 막차가 이릅니다.|About 50 km, an hour by car; minibuses leave from the North Bus Station, but the last one back is early.'),
    a('부투체니 마을', 'Butuceni village', 'Butuceni', '시골 민박|Village guesthouses', '동굴 수도원 바로 아래 마을로 전통 가옥 민박에서 하룻밤 묵기 좋습니다.|The village right below the cave monastery, good for a night in a traditional guesthouse.'),
  ],
  gyumri: [
    a('쿠마이리 역사 지구', 'Kumayri historic district', 'Kumayri, Gyumri', '옛 건물 거리|Historic streets', '검은 응회암 건물이 늘어선 옛 시가로 볼거리가 걸어서 닿습니다.|The old quarter of black tuff buildings, with the sights on foot.'),
  ],
  sheki: [
    a('구시가 (카라반사라이 주변)', 'Old town (by the caravanserais)', 'Sheki Old Town', '옛 거리 걸어서|Old streets on foot', '옛 대상 숙소(카라반사라이)를 고친 숙소에서 묵을 수 있고 구시가를 걸어서 다닙니다. 방은 소박합니다.|You can sleep in a restored caravanserai and walk the old town; rooms are basic.'),
  ],
  'san-marino-city': [
    a('역사 지구 (시내 중심)', 'Historic centre', 'Città di San Marino', '저녁·이른 아침|Evenings and early mornings', '당일 관광객이 떠난 뒤의 시간을 즐기고 주요 볼거리를 걸어서 갑니다. 값이 더 나가고 시내에 주차할 수 없어 밖의 유료 주차장을 씁니다.|Enjoy the town after day-trippers leave, with the sights on foot; pricier, and no parking in the centre, so use the paid car parks outside.'),
    a('리미니에서 다녀오기', 'Base in Rimini', 'Rimini', '해변·당일치기|Beach and day trip', '바닷가 도시에 묵고 버스로 당일치기합니다.|Stay by the sea and visit by bus for the day.'),
  ],
  'borgo-maggiore': [
    a('보르고 마조레 마을', 'Borgo Maggiore', 'Borgo Maggiore', '차 여행·가성비|By car, better value', '역사 지구보다 조금 싸고 차로 오기 쉽습니다. 케이블카나 걸어서 위로 올라갑니다.|A little cheaper than the historic centre and easier by car; walk or take the cable car up.'),
  ],
  serravalle: [
    a('도가나', 'Dogana', 'Dogana San Marino', '차 여행·리미니 버스|By car, Rimini bus', '리미니–산마리노 버스가 지나가는 국경 쪽 동네로, 차로 다니기 편합니다.|The border-side district on the Rimini–San Marino bus route, handy by car.'),
  ],
  prizren: [
    a('구시가', 'Old town', 'Prizren old town', '걸어서 구경|Sights on foot', '시난 파샤 모스크와 강변 카페가 걸어서 닿습니다.|The Sinan Pasha Mosque and riverside cafés on foot.'),
  ],
  pristina: [
    a('시내 중심 (마더 테레사 대로)', 'Centre (Mother Teresa Boulevard)', 'Mother Teresa Boulevard, Pristina', '걸어서·식당|Walkable, dining', '보행자 대로 주변에 국립극장과 카페·식당이 모여 있습니다.|Around the pedestrian boulevard, near the National Theatre with cafés and restaurants.'),
  ],
  leuven: [
    a('시내 중심 (그로테 마르크트 주변)', 'Centre (around the Grote Markt)', 'Grote Markt, Leuven', '저녁 맥주·식당|Dinner and beer', '볼거리와 식당을 걸어서 다닙니다. 구시가 일부가 보행자 구역이라 주차가 유료입니다.|Sights and restaurants on foot; part of the centre is pedestrianised and parking is paid.'),
    a('브뤼셀에서 다녀오기', 'Base in Brussels', 'Brussels Central Station', '당일치기|Day trip', '기차로 20분쯤이라 하루면 주요 볼거리를 봅니다.|About 20 minutes by train, so a day covers the highlights.'),
  ],
  mechelen: [
    a('흐로테 마르크트 주변', 'Around the Grote Markt', 'Grote Markt, Mechelen', '걸어서 다니기|On foot', '볼거리가 모두 광장에서 걸어서 15분 안에 있습니다.|Every sight is within 15 minutes’ walk of the square.'),
    a('브뤼셀·안트베르펜에서 다녀오기', 'Base in Brussels or Antwerp', 'Mechelen station', '당일치기|Day trip', '브뤼셀에서 기차로 약 20분, 안트베르펜에서 약 17분입니다.|About 20 min by train from Brussels and 17 from Antwerp.'),
  ],
  dinant: [
    a('나뮈르에서 다녀오기', 'Base in Namur', 'Namur station', '당일치기 거점|Day-trip base', '브뤼셀에서 직행열차로 1시간쯤이고 디낭까지 기차로 30분쯤입니다. 디낭은 작아 하루면 충분합니다.|About an hour by direct train from Brussels and 30 minutes on to Dinant; Dinant is small enough for a day.'),
    a('디낭 마을', 'Dinant town', 'Dinant', '뫼즈 계곡 거점|Meuse valley base', '뫼즈 계곡을 둘러보기 좋은 거점이지만 숙박비가 비싼 편입니다.|A good base for the Meuse valley, but rooms are pricey.'),
  ],
  waterloo: [
    a('워털루에서 묵기', 'In Waterloo', 'Waterloo', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('브뤼셀에서 다녀오기', 'Base in Brussels', 'Bruxelles-Central', '거점에서 다녀오기|Day trip from a base', '기차와 버스로 약 45분입니다.|About 45 min by train and bus.'),
  ],
  ostend: [
    a('역과 해변 사이 시내', 'Town centre between the station and the beach', 'Wapenplein Oostende', '처음 가는 여행에 추천|Best for a first visit', '역·항구·해변이 모두 걸어서 닿습니다.|The station, the harbour and the beach are all on foot.'),
  ],
  damme: [
    a('담에서 묵기', 'In Damme', 'Damme', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('브뤼허에서 다녀오기', 'Base in Bruges', 'Markt Brugge', '거점에서 다녀오기|Day trip from a base', '운하 길을 따라 자전거로 약 30분(약 7km)입니다.|About 30 min by bike along the canal (about 7 km).'),
  ],
  ypres: [
    a('흐로터 마르크트 주변', 'Around the Grote Markt', 'Grote Markt Ieper', '처음 가는 여행에 추천|Best for a first visit', '박물관과 메닌 게이트가 걸어서 닿아 저녁 라스트 포스트를 보고 쉬기 좋습니다.|The museum and the Menin Gate are on foot, so you can stay for the evening Last Post.'),
  ],
  kortrijk: [
    a('흐로터 마르크트 주변', 'Around the Grote Markt', 'Grote Markt Kortrijk', '처음 가는 여행에 추천|Best for a first visit', '역에서 걸어서 약 10분이고 볼거리가 모두 걸어서 닿습니다.|About 10 min from the station, with every sight on foot.'),
  ],
  lier: [
    a('흐로터 마르크트 주변', 'Around the Grote Markt', 'Grote Markt Lier', '처음 가는 여행에 추천|Best for a first visit', '탑과 베긴회 수녀원이 걸어서 닿습니다.|The tower and the beguinage are on foot.'),
  ],
  hasselt: [
    a('흐로터 마르크트 주변 시내', 'Centre around the Grote Markt', 'Grote Markt Hasselt', '처음 가는 여행에 추천|Best for a first visit', '박물관과 대성당이 걸어서 닿고, 보크레이크는 기차로 약 10분입니다.|The museums and the cathedral are on foot; Bokrijk is about 10 min by train.'),
  ],
  tongeren: [
    a('흐로터 마르크트 주변', 'Around the Grote Markt', 'Grote Markt Tongeren', '처음 가는 여행에 추천|Best for a first visit', '박물관·대성당·베긴회 수녀원이 모두 걸어서 닿습니다.|The museum, the basilica and the beguinage are all on foot.'),
  ],
  mons: [
    a('그랑플라스 주변', 'Around the Grand-Place', 'Grand-Place Mons', '처음 가는 여행에 추천|Best for a first visit', '종탑과 성당, 문다네움이 걸어서 닿습니다.|The belfry, the church and the Mundaneum are on foot.'),
  ],
  tournai: [
    a('그랑플라스 주변', 'Around the Grand-Place', 'Grand-Place Tournai', '처음 가는 여행에 추천|Best for a first visit', '대성당과 종탑이 광장에 붙어 있습니다.|The cathedral and the belfry are right on the square.'),
  ],
  namur: [
    a('역과 구시가 사이', 'Between the station and the old town', 'Place d’Armes Namur', '처음 가는 여행에 추천|Best for a first visit', '구시가와 케이블카 승강장이 걸어서 닿습니다.|The old town and the cable car station are on foot.'),
  ],
  'han-sur-lesse': [
    a('앙쉬르레스에서 묵기', 'In Han-sur-Lesse', 'Han-sur-Lesse', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('나뮈르에서 다녀오기', 'Base in Namur', 'Namur station', '거점에서 다녀오기|Day trip from a base', '기차와 버스로 약 1시간 20분입니다.|About 1 hr 20 by train and bus.'),
  ],
  liege: [
    a('생랑베르 광장과 구시가', 'Place Saint-Lambert and the old town', 'Place Saint-Lambert Liège', '처음 가는 여행에 추천|Best for a first visit', '궁전·대성당·박물관이 걸어서 닿고, 기유맹역은 버스로 약 10분입니다.|The palace, the cathedral and the museums are on foot; Guillemins station is about 10 min by bus.'),
  ],
  spa: [
    a('시내 중심', 'Town centre', 'Place Royale Spa', '처음 가는 여행에 추천|Best for a first visit', '광천과 시내 볼거리가 걸어서 닿습니다.|The spring and the town sights are on foot.'),
  ],
  durbuy: [
    a('뒤르뷔에서 묵기', 'In Durbuy', 'Durbuy', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('리에주에서 다녀오기', 'Base in Liège', 'Liège-Guillemins', '거점에서 다녀오기|Day trip from a base', '기차와 버스로 약 1시간 30분입니다.|About 1 hr 30 by train and bus.'),
  ],
  'la-roche-en-ardenne': [
    a('라로슈에서 묵기', 'In La Roche', 'La Roche-en-Ardenne', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('나뮈르에서 다녀오기', 'Base in Namur', 'Namur station', '거점에서 다녀오기|Day trip from a base', '기차와 버스로 약 1시간 30분입니다.|About 1 hr 30 by train and bus.'),
  ],
  bastogne: [
    a('맥콜리프 광장 주변', 'Around the Place McAuliffe', 'Place McAuliffe Bastogne', '처음 가는 여행에 추천|Best for a first visit', '시내 식당과 버스 정류장이 가깝고, 박물관은 걸어서 약 30분입니다.|Close to restaurants and the bus stop; the museum is about 30 min on foot.'),
  ],
  bouillon: [
    a('스무아 강가 시내', 'Town centre by the Semois', 'Bouillon', '처음 가는 여행에 추천|Best for a first visit', '성과 박물관이 걸어서 닿습니다.|The castle and the museums are on foot.'),
  ],
  ravenna: [
    a('성벽 안 구시가', 'Inside the old walls', 'Ravenna centro storico', '모자이크 걸어서|Mosaics on foot', '세계유산 모자이크 건물 대부분이 몇 블록 안에 모여 있습니다. 숙소가 적어 일찍 예약하세요.|Most of the World Heritage mosaic monuments lie a few blocks apart; few hotels, so book early.'),
    a('기차역 주변', 'Near the station', 'Ravenna stazione', '가성비·기차|Value, trains', '구시가 안보다 싸고 구시가까지 걸어서 5~10분입니다.|Cheaper than inside the walls and a 5–10-minute walk from the centre.'),
  ],
  versailles: [
    a('궁전 앞 시내에서 묵기', 'In the town by the palace', 'Versailles', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('파리에서 다녀오기', 'Base in Paris', 'Paris', '거점에서 다녀오기|Day trip from a base', '파리에서 RER C로 약 40분입니다.|About 40 min from Paris on the RER C.'),
  ],
  chantilly: [
    a('샹티이에서 묵기', 'In Chantilly', 'Chantilly', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('파리에서 다녀오기', 'Base in Paris', 'Paris', '거점에서 다녀오기|Day trip from a base', '파리 북역에서 기차로 약 25분입니다.|About 25 min by train from Paris Gare du Nord.'),
  ],
  perouges: [
    a('마을에서 묵기', 'In the town', 'Pérouges', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('리옹에서 다녀오기', 'Base in Lyon', 'Lyon', '거점에서 다녀오기|Day trip from a base', '리옹에서 기차로 약 35분 뒤 걸어서 약 20분입니다.|About 35 min by train from Lyon, then a 20-minute walk.'),
  ],
  epernay: [
    a('에페르네에서 묵기', 'In Épernay', 'Épernay', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('랭스에서 다녀오기', 'Base in Reims', 'Reims', '거점에서 다녀오기|Day trip from a base', '랭스에서 기차로 약 35분입니다.|About 35 min by train from Reims.'),
  ],
  eguisheim: [
    a('마을에서 묵기', 'In the town', 'Eguisheim', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('콜마르에서 다녀오기', 'Base in Colmar', 'Colmar', '거점에서 다녀오기|Day trip from a base', '콜마르에서 버스로 약 20분입니다.|About 20 min by bus from Colmar.'),
  ],
  kaysersberg: [
    a('마을에서 묵기', 'In the town', 'Kaysersberg', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('콜마르에서 다녀오기', 'Base in Colmar', 'Colmar', '거점에서 다녀오기|Day trip from a base', '콜마르에서 버스로 약 30분입니다.|About 30 min by bus from Colmar.'),
  ],
  mulhouse: [
    a('뮐루즈역과 시내', 'Station and centre', 'Mulhouse centre', '처음 가는 여행에 추천|Best for a first visit', '역과 레위니옹 광장이 걸어서 가깝고 박물관행 트램이 다닙니다.|Station and Place de la Réunion within walking distance, with trams to the museums.'),
    a('콜마르에서 다녀오기', 'Base in Colmar', 'Colmar', '거점에서 다녀오기|Day trip from a base', '콜마르에서 기차로 약 20분입니다.|About 20 min by train from Colmar.'),
  ],
  dinan: [
    a('성벽 안 구시가에서 묵기', 'In the walled old town', 'Dinan', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('생말로에서 다녀오기', 'Base in Saint-Malo', 'Saint-Malo', '거점에서 다녀오기|Day trip from a base', '생말로에서 버스로 약 50분입니다.|About 50 min by bus from Saint-Malo.'),
  ],
  cancale: [
    a('캉칼에서 묵기', 'In Cancale', 'Cancale', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('생말로에서 다녀오기', 'Base in Saint-Malo', 'Saint-Malo', '거점에서 다녀오기|Day trip from a base', '생말로에서 버스로 약 30분입니다.|About 30 min by bus from Saint-Malo.'),
  ],
  concarneau: [
    a('콩카르노에서 묵기', 'In Concarneau', 'Concarneau', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('캥페르에서 다녀오기', 'Base in Quimper', 'Quimper', '거점에서 다녀오기|Day trip from a base', '캥페르에서 버스로 약 45분입니다.|About 45 min by bus from Quimper.'),
  ],
  'pont-aven': [
    a('마을에서 묵기', 'In the town', 'Pont-Aven', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('캥페르에서 다녀오기', 'Base in Quimper', 'Quimper', '거점에서 다녀오기|Day trip from a base', '캥페르에서 버스로 약 1시간 30분입니다.|About 1 hr 30 by bus from Quimper.'),
  ],
  'ile-de-re': [
    a('생마르탱드레에서 묵기', 'In Saint-Martin-de-Ré', 'Île de Ré', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('라로셸에서 다녀오기', 'Base in La Rochelle', 'La Rochelle', '거점에서 다녀오기|Day trip from a base', '라로셸에서 버스로 약 1시간입니다.|About 1 hr by bus from La Rochelle.'),
  ],
  cognac: [
    a('코냑 시내에서 묵기', 'In Cognac', 'Cognac', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('라로셸에서 다녀오기', 'Base in La Rochelle', 'La Rochelle', '거점에서 다녀오기|Day trip from a base', '라로셸에서 기차로 약 1시간 40분(생트 환승)입니다.|About 1 hr 40 by train from La Rochelle, changing at Saintes.'),
  ],
  'saint-jean-de-luz': [
    a('생장드뤼즈에서 묵기', 'In Saint-Jean-de-Luz', 'Saint-Jean-de-Luz', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('비아리츠에서 다녀오기', 'Base in Biarritz', 'Biarritz', '거점에서 다녀오기|Day trip from a base', '비아리츠에서 기차나 버스로 약 30분입니다.|About 30 min from Biarritz by train or bus.'),
  ],
  espelette: [
    a('마을에서 묵기', 'In the town', 'Ezpeleta', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('바욘에서 다녀오기', 'Base in Bayonne', 'Bayonne', '거점에서 다녀오기|Day trip from a base', '바욘에서 버스로 약 50분입니다.|About 50 min by bus from Bayonne.'),
  ],
  'cordes-sur-ciel': [
    a('마을에서 묵기', 'In the town', 'Cordes-sur-Ciel', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('알비에서 다녀오기', 'Base in Albi', 'Albi', '거점에서 다녀오기|Day trip from a base', '알비에서 버스로 약 50분입니다.|About 50 min by bus from Albi.'),
  ],
  beaune: [
    a('성벽 안 구시가에서 묵기', 'In the walled old town', 'Beaune', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('디종에서 다녀오기', 'Base in Dijon', 'Dijon', '거점에서 다녀오기|Day trip from a base', '디종에서 기차로 약 25분입니다.|About 25 min by train from Dijon.'),
  ],
  chablis: [
    a('마을에서 묵기', 'In the town', 'Chablis', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('베즐레에서 다녀오기', 'Base in Vézelay', 'Vézelay', '거점에서 다녀오기|Day trip from a base', '베즐레에서 차로 약 50분입니다.|About 50 min by car from Vézelay.'),
  ],
  'saint-remy-de-provence': [
    a('마을에서 묵기', 'In the town', 'Saint-Rémy-de-Provence', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('아비뇽에서 다녀오기', 'Base in Avignon', 'Avignon', '거점에서 다녀오기|Day trip from a base', '아비뇽에서 버스로 약 50분입니다.|About 50 min by bus from Avignon.'),
  ],
  roussillon: [
    a('마을에서 묵기', 'In the town', 'Roussillon', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('고르드에서 다녀오기', 'Base in Gordes', 'Gordes', '거점에서 다녀오기|Day trip from a base', '고르드에서 차로 약 15분입니다.|About 15 min by car from Gordes.'),
  ],
  'fontaine-de-vaucluse': [
    a('마을에서 묵기', 'In the town', 'Fontaine-de-Vaucluse', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('릴쉬르라소르그에서 다녀오기', 'Base in L’Isle-sur-la-Sorgue', 'L\'Isle-sur-la-Sorgue', '거점에서 다녀오기|Day trip from a base', '릴쉬르라소르그에서 버스로 약 10분입니다.|About 10 min by bus from L’Isle-sur-la-Sorgue.'),
  ],
  'vaison-la-romaine': [
    a('마을에서 묵기', 'In the town', 'Vaison-la-Romaine', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('오랑주에서 다녀오기', 'Base in Orange', 'Orange', '거점에서 다녀오기|Day trip from a base', '오랑주에서 버스로 약 50분입니다.|About 50 min by bus from Orange.'),
  ],
  'chateauneuf-du-pape': [
    a('마을에서 묵기', 'In the town', 'Châteauneuf-du-Pape', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('아비뇽에서 다녀오기', 'Base in Avignon', 'Avignon', '거점에서 다녀오기|Day trip from a base', '아비뇽에서 차로 약 25분입니다.|About 25 min by car from Avignon.'),
  ],
  'villefranche-sur-mer': [
    a('마을에서 묵기', 'In the town', 'Villefranche-sur-Mer', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('니스에서 다녀오기', 'Base in Nice', 'Nice', '거점에서 다녀오기|Day trip from a base', '니스에서 기차로 약 10분입니다.|About 10 min by train from Nice.'),
  ],
  orleans: [
    a('구시가와 마르트루아 광장', 'Old town and Place du Martroi', 'Place du Martroi Orléans', '처음 가는 여행에 추천|Best for a first visit', '대성당과 강변, 역이 모두 걸어서 갈 수 있는 거리입니다.|Cathedral, riverside and station all within walking distance.'),
  ],
  angers: [
    a('성과 대성당 주변 시내', 'Centre by the castle and cathedral', 'Château d\'Angers', '처음 가는 여행에 추천|Best for a first visit', '성과 대성당, 미술관이 걸어서 가깝고 역까지 트램이 다닙니다.|Castle, cathedral and museums within walking distance, with a tram to the station.'),
  ],
  saumur: [
    a('소뮈르 시내에서 묵기', 'In Saumur', 'Saumur', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('투르에서 다녀오기', 'Base in Tours', 'Tours', '거점에서 다녀오기|Day trip from a base', '투르에서 기차로 약 35분, 앙제에서 약 30분입니다.|About 35 min by train from Tours or 30 min from Angers.'),
  ],
  verdun: [
    a('구시가와 뫼즈 강변', 'Old town and the Meuse quays', 'Quai de Londres Verdun', '처음 가는 여행에 추천|Best for a first visit', '역과 지하 요새, 대성당이 걸어서 가깝습니다. 전장은 차나 투어로 갑니다.|Station, citadel and cathedral within walking distance; the battlefield is reached by car or tour.'),
  ],
  besancon: [
    a('두강이 감싼 구시가', 'Old town inside the Doubs loop', 'Grande Rue Besançon', '처음 가는 여행에 추천|Best for a first visit', '대성당과 박물관, 성채 오르는 길이 걸어서 가깝습니다.|Cathedral, museums and the path up to the citadel within walking distance.'),
  ],
  poitiers: [
    a('구시가 언덕', 'Old town on the hill', 'Notre-Dame-la-Grande Poitiers', '처음 가는 여행에 추천|Best for a first visit', '성당들이 걸어서 가깝습니다. 역은 언덕 아래에 있어 오르막을 걷거나 버스를 탑니다.|The churches are all close; the station is below the hill, so walk up or take a bus.'),
  ],
  vannes: [
    a('성벽 안 구시가와 항구', 'Old town and the port', 'Port de Vannes', '처음 가는 여행에 추천|Best for a first visit', '구시가와 항구가 붙어 있고 역까지 걸어서 약 20분입니다.|Old town and port side by side, about 20 min walk from the station.'),
  ],
  deauville: [
    a('도빌에서 묵기', 'In Deauville', 'Deauville', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('옹플뢰르에서 다녀오기', 'Base in Honfleur', 'Honfleur', '거점에서 다녀오기|Day trip from a base', '옹플뢰르에서 버스로 약 40분입니다.|About 40 min by bus from Honfleur.'),
  ],
  'le-havre': [
    a('재건 도심', 'Rebuilt centre', 'Hôtel de Ville du Havre', '처음 가는 여행에 추천|Best for a first visit', '시청과 생조제프 성당, 미술관이 걸어서 가깝고 역에서 트램이 다닙니다.|Town hall, Saint-Joseph and the museum within walking distance, with trams from the station.'),
  ],
  lens: [
    a('랑스역 주변에서 묵기', 'In the station area', 'Lens', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('릴에서 다녀오기', 'Base in Lille', 'Lille', '거점에서 다녀오기|Day trip from a base', '릴에서 기차로 약 40분입니다.|About 40 min by train from Lille.'),
  ],
  'saint-cirq-lapopie': [
    a('마을에서 묵기', 'In the town', 'Saint-Cirq-Lapopie', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('카오르에서 다녀오기', 'Base in Cahors', 'Cahors', '거점에서 다녀오기|Day trip from a base', '카오르에서 차로 약 40분입니다.|About 40 min by car from Cahors.'),
  ],
  conques: [
    a('마을에서 묵기', 'In the town', 'Conques', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('로데즈에서 다녀오기', 'Base in Rodez', 'Rodez', '거점에서 다녀오기|Day trip from a base', '로데즈에서 223번 버스로 약 50분입니다.|About 50 min on bus 223 from Rodez.'),
  ],
  'evian-les-bains': [
    a('호숫가 시내', 'Lakeside centre', 'Évian-les-Bains', '처음 가는 여행에 추천|Best for a first visit', '샘과 전시장, 선착장이 모두 호숫가에 모여 있습니다.|Spring, exhibition hall and pier all lie along the lakefront.'),
  ],
  monaco: [
    a('몬테카를로', 'Monte Carlo', 'Monte Carlo', '카지노·식당 걸어서|Casino and dining on foot', '가장 화려하고 아주 비쌉니다. 낮에는 단체 관광객으로 붐빕니다.|The glamorous core and very expensive; crowded with tour groups by day.'),
    a('퐁비에유', 'Fontvieille', 'Fontvieille, Monaco', '조용함·바다 전망|Quiet, sea views', '더 새롭고 조용한 동네입니다. 몬테카를로까지 걸어서 25분쯤입니다.|A newer, quieter area, about 25 minutes’ walk from Monte Carlo.'),
    a('니스에서 다녀오기', 'Base in Nice', 'Nice Ville station', '가성비|Value', '기차로 가까워 다양한 가격대 숙소를 고를 수 있습니다. 모나코는 언덕과 계단이 많습니다.|A short train ride, with rooms at every budget; Monaco itself is steep with many stairs.'),
  ],
  'monte-carlo': [
    a('몬테카를로', 'Monte Carlo', 'Monte Carlo', '카지노·식당 걸어서|Casino and dining on foot', '가장 화려하고 아주 비쌉니다. 낮에는 단체 관광객으로 붐빕니다.|The glamorous core and very expensive; crowded with tour groups by day.'),
    a('퐁비에유', 'Fontvieille', 'Fontvieille, Monaco', '조용함·바다 전망|Quiet, sea views', '더 새롭고 조용한 동네입니다. 몬테카를로까지 걸어서 25분쯤입니다.|A newer, quieter area, about 25 minutes’ walk from Monte Carlo.'),
    a('니스에서 다녀오기', 'Base in Nice', 'Nice Ville station', '가성비|Value', '기차로 가까워 다양한 가격대 숙소를 고를 수 있습니다. 모나코는 언덕과 계단이 많습니다.|A short train ride, with rooms at every budget; Monaco itself is steep with many stairs.'),
  ],
  grindelwald: [
    a('그린델발트 마을', 'Grindelwald village', 'Grindelwald', '당일 산행이 편함|Easy day trips', '융프라우요흐·쉴트호른·라우터브루넨으로 다니기 편하고 숙소가 많습니다. 붐비고 차가 다닙니다.|Easy trips to Jungfraujoch, Schilthorn and Lauterbrunnen with plenty of rooms; busy, with car traffic.'),
    a('벵겐', 'Wengen', 'Wengen', '차 없는 산마을·풍경|Car-free village, views', '차가 없고 풍경이 가장 좋다는 평이 많습니다. 상점·식당이 적습니다.|Car-free and often called the most scenic; fewer shops and restaurants.'),
  ],
  selfoss: [
    a('셀포스 시내', 'Selfoss town centre', 'Selfoss', '골든 서클·남부 해안 거점|Golden Circle and South Coast base', '골든 서클까지 30km, 남부 해안까지 70km, 레이캬비크까지 50km쯤이라 차로 다니기 좋은 거점입니다.|About 30 km to the Golden Circle, 70 km to the South Coast and 50 km to Reykjavík, a handy base by car.'),
  ],
  vianden: [
    a('비안덴 구시가 (성 아래)', 'Vianden old town', 'Vianden', '성 야경·조용한 저녁|The lit castle, quiet evenings', '관광객이 떠난 저녁에 불 켜진 성과 계곡을 즐깁니다. 숙소는 구시가에 모여 있고 식당이 많지 않습니다.|Enjoy the lit castle and the valley once visitors leave; rooms cluster in the old town and evenings are low-key.'),
    a('룩셈부르크 시내에서 다녀오기', 'Base in Luxembourg City', 'Luxembourg City', '당일치기|Day trip', '47km쯤으로 차로 45분입니다. 기차역이 없어 에텔브뤼크까지 기차, 거기서 버스를 타며 대중교통은 무료입니다.|About 47 km, 45 minutes by car; no station, so take the train to Ettelbruck and then a bus. Public transport is free.'),
  ],
  echternach: [
    a('에히터나흐 시내·호숫가', 'Echternach centre and lake', 'Echternach', '뮐러탈 트레일 거점|Mullerthal Trail base', '작은 마을이라 시내나 호숫가(유스호스텔)에 묵습니다. 트레일과 버스 정류장이 가깝고 버스는 무료입니다.|A small town; stay in the centre or by the lake (youth hostel), close to the trails and the bus station. Buses are free.'),
  ],
  clervaux: [
    a('마을에서 묵기', 'In the town', 'Clervaux', '마을에서 묵기|Stay in the village', '당일 손님이 떠난 저녁과 이른 아침에 조용한 골목을 볼 수 있습니다.|See the lanes at their quietest in the evening and early morning, once the day-trippers have gone.'),
    a('룩셈부르크 시티에서 다녀오기', 'Base in Luxembourg City', 'Luxembourg Gare', '거점에서 다녀오기|Day trip from a base', '기차로 약 1시간입니다.|About an hour by train.'),
  ],
  remich: [
    a('룩셈부르크 시내에서 다녀오기', 'Base in Luxembourg City', 'Luxembourg City', '당일치기|Day trip', '버스로 1시간쯤이고 셍겐·와이너리를 묶은 당일 투어도 있습니다.|About an hour by bus, and day tours combine Schengen and the wineries.'),
  ],
  hrensko: [
    a('흐렌스코 마을', 'Hřensko', 'Hřensko', '등산로 가까이|By the trails', '숙소와 식당이 몇 곳뿐이지만 아침 일찍 걷기 좋습니다.|Only a few hotels and restaurants, but handy for an early start.'),
    a('데친', 'Děčín', 'Děčín', '거점 도시|Base town', '역과 숙소가 많고 흐렌스코까지 버스로 약 25분입니다.|More rooms and the main station; about 25 min by bus to Hřensko.'),
  ],
  olomouc: [
    a('구시가(호르니 광장 주변)', 'Old town (around the Upper Square)', 'Horní náměstí, Olomouc', '걸어서 다니기|On foot', '광장과 대성당, 박물관을 걸어서 다닙니다. 중앙역까지는 트램으로 약 10분입니다.|Squares, cathedral and museum on foot; about 10 min by tram to the main station.'),
    a('브르노에서 다녀오기', 'Base in Brno', 'Brno hlavní nádraží', '당일치기|Day trip', '브르노에서 기차로 약 1시간 15분입니다.|About 1 hr 15 by train from Brno.'),
  ],
  'ceske-budejovice': [
    a('구시가 (프르셰미슬 오타카르 2세 광장 주변)', 'Old town (Přemysl Otakar II Square)', 'Přemysl Otakar II Square, České Budějovice', '걸어서·당일치기 거점|On foot, day-trip base', '큰 광장 주변에 숙소가 있고 체스키크룸로프·인드르지후프 흐라데츠 당일치기 거점으로 좋습니다.|Hotels around the vast square, a good base for day trips to Český Krumlov and Jindřichův Hradec.'),
  ],
  lednice: [
    a('레드니체 마을', 'Lednice village', 'Lednice', '성 가까이|By the château', '성 정원 바로 옆 마을로, 와인 펜션이 많습니다.|The village right by the château park, with many wine guesthouses.'),
  ],
  litomysl: [
    a('리토미슐 옛 시가', 'Litomyšl old town', 'Litomyšl', '조용한 소도시|Quiet small town', '성과 광장 가까이에 숙소가 있어 걸어서 다닙니다.|Places to stay near the castle and square, all on foot.'),
  ],
  kromeriz: [
    a('올로모우츠에서 다녀오기', 'Visit from Olomouc', 'Olomouc', '당일치기|Day trip', '기차로 1시간이 안 걸려 올로모우츠에 묵고 다녀오기 좋습니다.|Under an hour by train, so it is easy to stay in Olomouc and come for the day.'),
  ],
  'cesky-raj': [
    a('투르노프', 'Turnov', 'Turnov', '거점 도시|Base town', '기차역과 숙소가 있고 흐루바 스칼라·발트슈테인까지 걸어서도 갑니다.|Station and hotels, with Hrubá Skála and Valdštejn within walking distance.'),
  ],
  agrigento: [
    a('구시가 (아테네아 거리 주변)', 'Historic centre (Via Atenea)', 'Via Atenea, Agrigento', '처음이라면·대중교통|First visit, by bus or train', '식당과 버스·기차역이 걸어서 닿습니다. 신전 계곡까지 걸어서 내리막 30분이나 버스로 10분입니다.|Restaurants and the bus and rail stations on foot; the temples are a 30-minute downhill walk or 10 minutes by bus.'),
    a('신전 계곡 언덕', 'Temple ridge', 'Valle dei Templi, Agrigento', '신전 전망|Temple views', '콘코르디아 신전이 보이는 고급 숙소가 있고 입구까지 걸어서 5분이 안 걸립니다. 근처에 식당이 적어 저녁엔 차나 택시가 필요합니다.|Upmarket stays facing the Temple of Concordia, under 5 minutes from the gates; few restaurants nearby, so evenings need a car or taxi.'),
    a('산레오네', 'San Leone', 'San Leone, Agrigento', '해변|Beach', '바닷가 동네로 해변과 스칼라 데이 투르키가 가깝습니다. 신전까지는 매일 차로 오갑니다.|The seaside district near the beach and Scala dei Turchi, with a short drive to the temples each day.'),
  ],
  stirling: [
    a('에든버러·글래스고에서 다녀오기', 'Base in Edinburgh or Glasgow', 'Stirling station', '당일치기|Day trip', '글래스고에서 기차로 30~45분, 에든버러에서 1시간이 안 걸립니다. 성과 월리스 기념탑, 구시가는 하루면 봅니다.|30–45 minutes by train from Glasgow and under an hour from Edinburgh; a day covers the castle, Wallace Monument and old town.'),
    a('스털링 시내', 'Stirling town', 'Stirling Old Town', '느긋하게·하이랜드 거점|Slower pace, Highlands base', '1~2박 하면서 캠버스케네스 수도원, 둔 성, 트로삭스까지 둘러보기 좋습니다.|Stay a night or two to add Cambuskenneth Abbey, Doune Castle or the Trossachs.'),
  ],
  'cala-gonone': [
    a('칼라고노네 마을', 'Cala Gonone village', 'Cala Gonone', '배·해변 거점|Boats and beaches', '보트 투어와 렌털, 식당이 가장 많고 부에 마리노 동굴과 칼라 루나가 가깝습니다. 여름에는 일찍 예약하세요.|The most boat trips, rentals and restaurants, close to Bue Marino and Cala Luna; book early for summer.'),
    a('도르갈리', 'Dorgali', 'Dorgali', '내륙·농가 숙소|Inland, farm stays', '바다 위 내륙 마을로 농가 숙소가 있고 고로푸 협곡·티스칼리와 묶기 좋습니다.|The inland town above the coast, with farm stays, good for adding Gorropu and Tiscali.'),
  ],
  calvi: [
    a('구시가·성채 주변', 'Old town and citadel', 'Citadelle de Calvi', '분위기·전망|Atmosphere, views', '성채와 구시가가 가깝고 해변까지 걸어서 갑니다. 7~8월은 일찍 예약하세요.|Close to the citadel and old town, with the beach walkable; book early for July and August.'),
    a('칼비 해변·항구 쪽', 'Beach and marina', 'Plage de Calvi', '해수욕|Swimming', '만을 따라 이어진 해변 바로 앞이고 항구와 시내까지 걸어서 닿습니다.|Right on the long bay beach, a short walk to the marina and town.'),
  ],
  dijon: [
    a('구시가', 'Old town', 'Dijon centre historique', '처음이라면|First visit', '부르고뉴 공작 궁전, 레알 시장, 올빼미 길, 미술관을 걸어서 다닙니다.|The Palace of the Dukes, Les Halles, the Owl Trail and the fine arts museum on foot.'),
    a('기차역 주변', 'Near the station', 'Dijon Ville station', '기차 이동·가성비|Trains, value', '구시가까지 걸어서 10분이 안 걸립니다.|Under ten minutes’ walk to the old town.'),
  ],
  lugano: [
    a('시내 중심', 'City centre', 'Lugano centro', '처음이라면|First visit', '옛 거리와 상점, 식당, 밤 문화가 모여 있습니다.|Historic streets, shops, restaurants and nightlife.'),
    a('파라디소', 'Paradiso', 'Paradiso, Lugano', '호수 전망|Lake views', '호숫가 호텔이 모여 있고 산살바토레 푸니쿨라가 가깝습니다. 시내까지 걷거나 버스로 잠깐입니다.|Lakeside hotels near the Monte San Salvatore funicular, a short walk or bus ride to the centre.'),
  ],
  cetinje: [
    a('시내 중심', 'Town centre', 'Cetinje centre', '처음 가는 여행에 추천|Best for a first visit', '수도원과 궁전, 박물관이 걸어서 닿습니다.|The monastery, palace and museums on foot.'),
  ],
  zabljak: [
    a('시내 중심', 'Town centre', 'Žabljak centre', '산행 거점|Hiking base', '버스터미널과 식당이 가깝고 검은 호수까지 걸어갈 수 있습니다.|Close to the bus station and restaurants, with the Black Lake within walking distance.'),
  ],
  'herceg-novi': [
    a('성벽 안 구시가', 'Old town', 'Herceg Novi old town', '분위기|Atmosphere', '볼거리가 걸어서 2분 안에 있습니다. 계단이 많아 짐이 무겁다면 힘들고 성수기에는 자정까지 시끄럽습니다.|Everything within a two-minute walk; lots of steps with luggage and noisy until midnight in season.'),
    a('이갈로', 'Igalo', 'Igalo', '평지·가족 여행|Flat, families', '평지라 아이·짐이 많은 여행에 편하고 중심보다 15~20% 쌉니다.|Flat and easy with children or luggage, and 15–20% cheaper than the centre.'),
  ],
  aalborg: [
    a('시내 중심', 'City centre', 'Aalborg centrum', '처음이라면|First visit', '보행자 거리와 펍·클럽(요므프루 아네 거리), 교통이 모여 있습니다.|Pedestrian streets, pubs and clubs (Jomfru Ane Gade) and good transport links.'),
    a('베스테르브로·중앙역 주변', 'Vesterbro and the station', 'Aalborg Station', '가성비·기차|Value, trains', '시내 서쪽으로 저렴한 호텔·호스텔이 있고 기차 여행에 편합니다.|West of the centre, with budget hotels and hostels, handy for trains.'),
  ],
  zlatibor: [
    a('즐라티보르 중심가', 'Zlatibor centre', 'Zlatibor centre', '처음 가는 여행에 추천|Best for a first visit', '호수와 곤돌라, 버스터미널이 걸어서 닿습니다.|The lake, the gondola and the bus station on foot.'),
    a('모크라 고라', 'Mokra Gora', 'Mokra Gora', '열차·나무 마을 가까이|Near the railway', '샤르간 8과 드르벤그라드 바로 옆 산골 마을입니다.|The mountain village right by the Šargan Eight and Drvengrad.'),
  ],
  kraljevo: [
    a('시내 중심', 'Town centre', 'Kraljevo centre', '거점에서 다녀오기|Base for day trips', '광장 주변에 호텔과 식당이 모여 있습니다. 수도원은 차나 투어로 다녀옵니다.|Hotels and restaurants cluster round the square; reach the monasteries by car or tour.'),
  ],
  vrsac: [
    a('시내', 'Centre', 'Vršac centre', '처음 가는 여행에 추천|Best for a first visit', '주교 궁과 약국이 걸어서 닿습니다.|The palace and pharmacy are on foot.'),
    a('베오그라드에서 다녀오기', 'Base in Belgrade', 'Belgrade', '거점에서 다녀오기|Day trip from a base', '버스로 약 1시간 45분입니다.|About 1 hr 45 by bus.'),
  ],
  sombor: [
    a('시내', 'Centre', 'Sombor centre', '처음 가는 여행에 추천|Best for a first visit', '시청과 미술관이 걸어서 닿습니다.|The town hall and gallery are on foot.'),
    a('노비사드에서 다녀오기', 'Base in Novi Sad', 'Novi Sad', '거점에서 다녀오기|Day trip from a base', '버스로 약 1시간 50분입니다.|About 1 hr 50 by bus.'),
  ],
  zrenjanin: [
    a('시내', 'Centre', 'Zrenjanin centre', '처음 가는 여행에 추천|Best for a first visit', '광장의 명소가 걸어서 닿습니다.|The sights on the square are on foot.'),
    a('베오그라드에서 다녀오기', 'Base in Belgrade', 'Belgrade', '거점에서 다녀오기|Day trip from a base', '버스로 약 1시간 20분입니다.|About 1 hr 20 by bus.'),
  ],
  'sremska-mitrovica': [
    a('시내', 'Centre', 'Sremska Mitrovica centre', '처음 가는 여행에 추천|Best for a first visit', '황궁과 박물관이 걸어서 닿습니다.|The palace and museum are on foot.'),
    a('베오그라드에서 다녀오기', 'Base in Belgrade', 'Belgrade', '거점에서 다녀오기|Day trip from a base', '기차로 약 1시간 20분입니다.|About 1 hr 20 by train.'),
  ],
  kragujevac: [
    a('시내', 'Centre', 'Kragujevac centre', '처음 가는 여행에 추천|Best for a first visit', '옛 궁정과 박물관이 걸어서 닿습니다.|The old court and museums are on foot.'),
    a('베오그라드에서 다녀오기', 'Base in Belgrade', 'Belgrade', '거점에서 다녀오기|Day trip from a base', '버스로 약 2시간입니다.|About 2 hrs by bus.'),
  ],
  topola: [
    a('시내', 'Centre', 'Topola centre', '처음 가는 여행에 추천|Best for a first visit', '오플레나츠 언덕까지 걸어서 갈 수 있습니다.|Walking distance of Oplenac hill.'),
    a('베오그라드에서 다녀오기', 'Base in Belgrade', 'Belgrade', '거점에서 다녀오기|Day trip from a base', '버스로 약 1시간 15분에서 1시간 45분입니다.|About 1 hr 15 to 1 hr 45 by bus.'),
  ],
  valjevo: [
    a('시내', 'Centre', 'Valjevo centre', '처음 가는 여행에 추천|Best for a first visit', '테슈냐르가 걸어서 닿습니다.|Tešnjar is on foot.'),
    a('베오그라드에서 다녀오기', 'Base in Belgrade', 'Belgrade', '거점에서 다녀오기|Day trip from a base', '기차로 약 1시간 20분입니다.|About 1 hr 20 by train.'),
  ],
  despotovac: [
    a('시내', 'Centre', 'Despotovac', '마을에서 묵기|Stay in the town', '마나시야 수도원이 가깝습니다.|Close to Manasija.'),
    a('베오그라드에서 다녀오기', 'Base in Belgrade', 'Belgrade', '거점에서 다녀오기|Day trip from a base', '버스로 약 2시간 30분이며 편수가 적습니다.|About 2 hrs 30 by bus; few run.'),
  ],
  'bajina-basta': [
    a('시내', 'Centre', 'Bajina Bašta', '마을에서 묵기|Stay in the town', '버스와 강변이 가깝습니다.|Close to the buses and river.'),
    a('타라산', 'Mount Tara', 'Mitrovac na Tari', '산에서 묵기|Stay on the mountain', '전망대와 숲길이 가깝습니다.|Close to the viewpoints and forest trails.'),
  ],
  'novi-pazar': [
    a('시내', 'Centre', 'Novi Pazar centre', '처음 가는 여행에 추천|Best for a first visit', '구시가와 버스가 가깝습니다.|Close to the old town and buses.'),
    a('크랄레보에서 다녀오기', 'Base in Kraljevo', 'Kraljevo', '거점에서 다녀오기|Day trip from a base', '버스로 약 2시간입니다.|About 2 hrs by bus.'),
  ],
  'vrnjacka-banja': [
    a('온천 공원 주변', 'Around the park', 'Vrnjačka Banja', '처음 가는 여행에 추천|Best for a first visit', '공원과 다리가 걸어서 닿습니다.|The park and bridge are on foot.'),
    a('크랄레보에서 다녀오기', 'Base in Kraljevo', 'Kraljevo', '거점에서 다녀오기|Day trip from a base', '버스로 약 35분입니다.|About 35 min by bus.'),
  ],
  krusevac: [
    a('시내', 'Centre', 'Kruševac centre', '처음 가는 여행에 추천|Best for a first visit', '성과 교회가 걸어서 닿습니다.|The fortress and church are on foot.'),
    a('니시에서 다녀오기', 'Base in Niš', 'Niš', '거점에서 다녀오기|Day trip from a base', '버스로 약 1시간 30분입니다.|About 1 hr 30 by bus.'),
  ],
  smederevo: [
    a('시내', 'Centre', 'Smederevo centre', '처음 가는 여행에 추천|Best for a first visit', '요새와 광장이 걸어서 닿습니다.|The fortress and square are on foot.'),
    a('베오그라드에서 다녀오기', 'Base in Belgrade', 'Belgrade', '거점에서 다녀오기|Day trip from a base', '버스로 약 1시간 10분입니다.|About 1 hr 10 by bus.'),
  ],
  zajecar: [
    a('시내', 'Centre', 'Zaječar centre', '처음 가는 여행에 추천|Best for a first visit', '박물관과 저택이 걸어서 닿습니다.|The museums are on foot.'),
    a('니시에서 다녀오기', 'Base in Niš', 'Niš', '거점에서 다녀오기|Day trip from a base', '기차로 약 2시간 40분입니다.|About 2 hrs 40 by train.'),
  ],
  pirot: [
    a('시내', 'Centre', 'Pirot centre', '처음 가는 여행에 추천|Best for a first visit', '요새와 박물관이 걸어서 닿습니다.|The fortress and museum are on foot.'),
    a('니시에서 다녀오기', 'Base in Niš', 'Niš', '거점에서 다녀오기|Day trip from a base', '버스로 약 1시간 15분입니다.|About 1 hr 15 by bus.'),
  ],
  kursumlija: [
    a('프롤롬 온천', 'Prolom Banja', 'Prolom Banja', '온천에서 묵기|Stay at a spa', '자볼야 바로시로 가기 좋습니다.|Handy for Đavolja Varoš.'),
    a('니시에서 다녀오기', 'Base in Niš', 'Niš', '거점에서 다녀오기|Day trip from a base', '버스로 약 1시간 20분입니다.|About 1 hr 20 by bus.'),
  ],
  subotica: [
    a('시내 중심 (시청·코르소 주변)', 'Centre (City Hall and the Korzo)', 'Subotica City Hall', '걸어서 아르누보 건축|Art Nouveau on foot', '시청과 시나고그 등 주요 볼거리를 걸어서 보고, 해 질 녘 건물이 가장 예쁩니다.|City Hall, the synagogue and the main sights on foot; the buildings glow best at sunset.'),
    a('팔리치 호숫가', 'Lake Palić', 'Palić', '호숫가 휴양|Lakeside', '8~10km 떨어진 호숫가 휴양지로 6번 버스가 30~40분마다 다닙니다.|A lakeside spa resort 8–10 km away, reached by bus 6 every 30–40 minutes.'),
  ],
  tetovo: [
    a('스코페에서 다녀오기', 'Base in Skopje', 'Skopje bus station', '당일치기|Day trip', '50km쯤, 버스로 1시간 조금 넘게 걸려 하루면 채색 모스크와 아라바티 바바 테케를 봅니다.|About 50 km, a little over an hour by bus; a day covers the Painted Mosque and Arabati Baba Teke.'),
    a('테토보 시내 (일린덴스카 거리 주변)', 'Town centre (Ilindenska)', 'Tetovo city centre', '하룻밤·오흐리드 가는 길|Overnight, en route to Ohrid', '시장과 모스크, 식당이 걸어서 닿습니다. 마브로보·오흐리드로 가는 길에 하룻밤 묵기 좋습니다.|The bazaar, mosque and restaurants on foot; a handy overnight on the way to Mavrovo or Ohrid.'),
  ],
  struga: [
    a('강변·호숫가 중심', 'Riverside centre', 'Struga centre', '걸어서 다 보기|Everything on foot', '시의 다리와 해변, 식당이 걸어서 가깝습니다. 오흐리드 공항이 10km쯤입니다.|The bridge, beach and restaurants are all on foot; Ohrid airport is about 10 km away.'),
  ],
  prilep: [
    a('시내 중심', 'Town centre', 'Prilep centre', '구경 거점|Sightseeing base', '구시장과 박물관이 걸어서 가깝고 마르코의 탑까지 30분쯤 걷습니다.|The bazaar and museum are on foot, with Markovi Kuli about a 30-minute walk.'),
  ],
  krusevo: [
    a('구시가', 'Old town', 'Krusevo', '분위기|Atmosphere', '옛 집을 고친 숙소에서 묵으며 비탈 골목을 걷습니다. 마케도니움까지 걸어서 20분쯤입니다.|Stay in a restored old house and walk the hillside lanes; the Makedonium is about 20 minutes on foot.'),
  ],
  stip: [
    a('시내 중심', 'City centre', 'Štip centre', '구경 거점|Sightseeing base', '베즈이스텐과 교회, 이사르 언덕 오르는 길이 걸어서 가깝습니다.|The bezisten, the church and the path up the Isar are all on foot.'),
  ],
  soroca: [
    a('키시너우에서 다녀오기', 'Base in Chișinău', 'Chișinău North Bus Station', '당일치기|Day trip', '북부 버스 터미널에서 버스로 2시간 반~3시간쯤이고, 요새와 집시 언덕은 하루면 봅니다. 버스 정류장에서 요새까지 걸어서 20분쯤입니다.|2.5–3 hours by bus from the North Bus Station; a day covers the fortress and Gypsy Hill. The fortress is about 20 minutes’ walk from the bus stop.'),
  ],
  saharna: [
    a('수도원 근처 민박', 'Guesthouses near the monastery', 'Saharna', '조용한 하룻밤|A quiet night', '마을에 민박이 몇 곳 있습니다. 대부분은 키시너우나 오르헤이에서 당일치기로 옵니다.|The village has a few guesthouses; most visitors come on a day trip from Chișinău or Orhei.'),
  ],
  purcari: [
    a('와이너리 숙소', 'Winery stay', 'Chateau Purcari', '와인 여행|Wine trip', '샤토 푸르카리 안에 객실이 있어 시음 뒤 그대로 묵을 수 있습니다.|Château Purcari has rooms on the estate, so you can stay after the tasting.'),
  ],
  comrat: [
    a('시내 중심', 'Town centre', 'Comrat', '구경 거점|Sightseeing base', '박물관과 대성당, 광장이 모두 걸어서 가깝습니다.|The museum, cathedral and square are all on foot.'),
  ],
  vagharshapat: [
    a('대성당 주변', 'Around the cathedral', 'Etchmiadzin Cathedral', '조용한 저녁|Quiet evenings', '대부분 예레반에서 당일치기로 다녀오지만, 대성당 근처에 작은 숙소가 있습니다.|Most visit as a day trip from Yerevan, but there are small hotels near the cathedral.'),
  ],
  garni: [
    a('가르니 마을', 'Garni village', 'Garni', '마을 민박|Village guesthouses', '대부분 예레반에서 당일치기로 다녀오지만, 신전 근처 민박에서 묵을 수도 있습니다.|Most visit from Yerevan, but guesthouses near the temple make a quiet overnight.'),
  ],
  sevan: [
    a('세반 반도 주변', 'Around the peninsula', 'Sevan peninsula', '호수 전망|Lake views', '수도원 아래 호숫가 호텔과 리조트가 모여 있습니다. 여름 주말엔 일찍 찹니다.|Lakeside hotels and resorts below the monastery; book early for summer weekends.'),
  ],
  alaverdi: [
    a('하흐파트·사나힌 마을', 'Haghpat or Sanahin village', 'Haghpat', '수도원 옆 민박|Guesthouses by the monasteries', '광산 도시 시내보다 수도원 마을의 민박이 조용합니다.|Guesthouses in the monastery villages are quieter than the mining town.'),
  ],
  yeghegnadzor: [
    a('시내 중심', 'Town centre', 'Yeghegnadzor', '교통 거점|Transport hub', '남쪽으로 가는 미니버스가 서는 거리 근처에 숙소가 있습니다.|Hotels near the main road where southbound minibuses stop.'),
  ],
  jermuk: [
    a('시내 중심', 'Town centre', 'Jermuk', '온천 호텔|Spa hotels', '광천수 갤러리 주변에 온천 호텔이 모여 있습니다.|Spa hotels cluster around the mineral water gallery.'),
  ],
  goris: [
    a('시내 중심', 'Town centre', 'Goris', '타테브 거점|Base for Tatev', '돌집 게스트하우스가 많고, 타테브의 날개 할리조르 역까지 차로 약 20분입니다.|Plenty of stone-house guesthouses, about 20 minutes by car from the Halidzor station of the Wings of Tatev.'),
  ],
  dilijan: [
    a('옛 거리 (샤람베얀 거리) 주변', 'Around Sharambeyan Street', 'Sharambeyan Street, Dilijan', '옛 마을 분위기|Old-town character', '복원된 옛 거리 근처에 게스트하우스가 모여 있습니다. 비탈이 많아 계단이 있는 숙소도 있습니다.|Guesthouses cluster around the restored old street; hilly, so some rooms are down steps.'),
  ],
  gabala: [
    a('가발라 시내', 'Gabala town', 'Gabala city centre', '가성비·식당|Value, restaurants', '숙소가 싸고 식당이 가깝습니다. 바쿠에서 차로 2~3시간입니다.|Cheaper rooms close to restaurants; 2–3 hours by road from Baku.'),
    a('투판다그 산기슭', 'Tufandag foothills', 'Tufandag, Gabala', '케이블카·스키|Cable car, skiing', '케이블카 역 옆 리조트로 스키·산 풍경에 좋습니다.|Resorts by the cable car, for skiing and mountain views.'),
  ],
  quba: [
    a('시내 중심', 'Town centre', 'Quba', '히날루그 거점|Base for Khinalug', '시내와 숲 속 리조트에 숙소가 있고, 히날루그 마을엔 민박이 몇 곳 있습니다.|Hotels in town and forest resorts nearby; Khinalug itself has a few homestays.'),
  ],
  shamakhi: [
    a('바쿠에서 다녀오기', 'Base in Baku', 'Baku', '거점에서 다녀오기|Day trip from a base', '바쿠에서 버스로 약 2시간이라 당일치기가 많습니다. 시 외곽 산기슭에 리조트가 있습니다.|About two hours by bus from Baku, so most come for the day; there are resorts in the hills outside town.'),
  ],
  lahij: [
    a('마을 안', 'In the village', 'Lahıc', '마을 민박|Village guesthouses', '옛 돌집 민박과 작은 호텔이 있습니다. 바쿠에서 3시간 반쯤 걸려 하룻밤 묵는 여행자가 많습니다.|Old stone-house guesthouses and a small hotel; about three and a half hours from Baku, so many stay a night.'),
  ],
  qakh: [
    a('일리수 마을', 'Ilisu village', 'İlisu', '산 풍경·민박|Mountain views, guesthouses', '마을과 계곡에 민박과 리조트가 있습니다. 셰키에서 다녀오는 여행자도 많습니다.|Guesthouses and resorts in the village and valley; many also visit from Sheki.'),
  ],
  ganja: [
    a('자바드 칸 거리 주변', 'Around Javad Khan Street', 'Javad Khan Street Ganja', '처음 가는 여행에 추천|Best for a first visit', '보행자 거리와 모스크가 걸어서 닿고 식당이 많습니다.|The pedestrian street and the mosque are on foot, with plenty of restaurants.'),
  ],
  lankaran: [
    a('시내 중심', 'Town centre', 'Lənkəran', '처음 가는 여행에 추천|Best for a first visit', '등대와 박물관, 식당이 걸어서 닿습니다.|The lighthouse, museum and restaurants are on foot.'),
  ],
  gjakova: [
    a('바자르 주변', 'Around the bazaar', 'Gjakova old bazaar', '처음 가는 여행에 추천|Best for a first visit', '바자르와 모스크, 식당이 걸어서 닿습니다.|The bazaar, mosques and restaurants on foot.'),
  ],
  rahovec: [
    a('프리즈렌에서 다녀오기', 'Base in Prizren', 'Prizren', '거점에서 다녀오기|Day trip from a base', '버스로 약 45분입니다. 마을엔 숙소가 적습니다.|About 45 min by bus; few rooms in town.'),
  ],
  peja: [
    a('시내 중심', 'Town centre', 'Peja city centre', '거점|Base', '강과 산이 보이는 시내 중심에 숙소가 모여 있습니다. 루고바 협곡·데차니 수도원은 차나 택시로 다녀옵니다.|Hotels gather in the centre by the river and mountains; Rugova Canyon and Dečani Monastery need a car or taxi.'),
  ],
  douglas: [
    a('해안 산책로 (로크·센트럴 프롬나드)', 'The Promenade (Loch & Central)', 'Loch Promenade, Douglas', '바다 전망·여객선 터미널 가까움|Sea views, near the ferry', '호텔 대부분이 이 해안 길에 모여 있고 말 트램이 앞을 지납니다.|Most hotels line this seafront, with the horse tram passing outside.'),
  ],
  castletown: [
    a('더글러스에서 다녀오기', 'Base in Douglas', 'Douglas, Isle of Man', '당일치기|Day trip', '증기 철도로 약 35분이라 대부분 더글러스에 묵고 다녀옵니다.|About 35 minutes by steam train, so most visitors stay in Douglas.'),
  ],
  laxey: [
    a('더글러스에서 다녀오기', 'Visit from Douglas', 'Douglas, Isle of Man', '당일치기|Day trip', '전기 철도로 30분 남짓이라 더글러스에 묵고 다녀오는 사람이 많습니다.|Just over half an hour by electric tram, so most people stay in Douglas.'),
  ],
  ramsey: [
    a('램지 시내', 'Ramsey town', 'Ramsey, Isle of Man', '섬 북쪽 거점|Base for the north', '항구 둘레에 숙소와 식당이 있고, 전기 철도·버스로 더글러스와 이어집니다.|Hotels and restaurants around the harbour, with the electric railway and buses to Douglas.'),
  ],
  'port-erin': [
    a('포트에린 해변', 'Port Erin seafront', 'Port Erin, Isle of Man', '해변·남쪽 거점|Beach, base for the south', '해변 산책로를 따라 숙소가 있고, 버스·증기 철도로 캐슬타운·더글러스와 이어집니다.|Places to stay along the promenade, with buses and the steam railway to Castletown and Douglas.'),
  ],
  peel: [
    a('필 마을', 'Peel town', 'Peel, Isle of Man', '해변·일몰|Beach and sunsets', '항구 근처에 작은 B&B와 호텔이 있습니다.|Small B&Bs and hotels near the marina.'),
    a('더글러스에서 다녀오기', 'Base in Douglas', 'Douglas, Isle of Man', '숙소 선택이 많음|More choice', '버스로 약 40분이라 당일로 다녀올 수 있습니다.|About 40 minutes by bus, easy as a day trip.'),
  ],
  'st-helier': [
    a('세인트헬리어 시내', 'St Helier town', 'St Helier, Jersey', '선택지·교통|Choice and transport', '숙소가 가장 많고 버스가 모두 여기서 출발합니다. 섬에서 가장 붐비고 시끄럽습니다.|The most places to stay and the hub for every bus; the busiest and noisiest part of the island.'),
    a('세인트오뱅', 'St Aubin', 'St Aubin, Jersey', '항구 마을 분위기·해산물|Harbour village, seafood', '만 건너편의 작은 항구 마을로 카페와 식당이 많습니다.|Little harbour across the bay with cafés and restaurants.'),
    a('세인트브렐레이드 만', 'St Brelade’s Bay', 'St Brelade’s Bay, Jersey', '해변|Beach', '섬에서 손꼽히는 해변 앞 숙소들입니다.|Hotels on one of the island’s best beaches.'),
  ],
  'st-aubin': [
    a('세인트오뱅 항구', 'St Aubin harbour', 'St Aubin, Jersey', '항구 마을 분위기·식당|Harbour village, restaurants', '항구 둘레에 작은 호텔과 식당이 모여 있고 세인트헬리어까지 버스로 가깝습니다.|Small hotels and restaurants around the harbour, a short bus ride from St Helier.'),
  ],
  'st-brelade': [
    a('세인트브렐레이드 해변', 'St Brelade’s Bay', 'St Brelade’s Bay, Jersey', '해변|Beach', '해변 바로 뒤에 호텔이 모여 있습니다.|Hotels right behind the beach.'),
  ],
  'st-ouen': [
    a('세인트브렐레이드·세인트헬리어에서 다녀오기', 'Visit from St Brelade or St Helier', 'St Brelade’s Bay, Jersey', '당일치기|Day trip', '해변 쪽 숙소가 적으니 세인트브렐레이드나 세인트헬리어에 묵고 버스로 다녀오세요.|Few places to stay by the bay, so base yourself in St Brelade or St Helier and come by bus.'),
  ],
  gorey: [
    a('고리 항구', 'Gorey Harbour', 'Gorey Pier, Jersey', '성 아래 항구 전망|Harbour views below the castle', '부두를 따라 작은 호텔이 있고 세인트헬리어행 버스가 자주 다닙니다.|Small hotels along the pier, with frequent buses to St Helier.'),
  ],
  'st-peter-port': [
    a('세인트피터포트 시내', 'St Peter Port town', 'St Peter Port, Guernsey', '처음 가는 여행자|First visit', '항구·상점·코넷 성이 가깝고 버스와 배가 모두 여기서 출발합니다. 언덕이 가파릅니다.|Near the harbour, shops and Castle Cornet, and the hub for buses and boats; the streets are steep.'),
  ],
  herm: [
    a('험섬 항구', 'Herm harbour', 'Herm', '조용한 섬·해변|Quiet island, beaches', '항구 둘레에 섬의 호텔과 별장형 숙소가 있습니다. 당일로 다녀오는 사람이 많습니다.|The island’s hotel and holiday cottages are by the harbour; many visit as a day trip.'),
  ],
  alderney: [
    a('세인트앤', 'St Anne', 'St Anne, Alderney', '섬 마을|Island town', '섬의 숙소와 식당이 마을에 모여 있고 항구까지 걸어서 약 20분입니다.|The island’s hotels and restaurants are in the town, about 20 minutes’ walk from the harbour.'),
  ],
  sark: [
    a('섬 안에서 묵기', 'Stay on Sark', 'Sark', '별빛·고요함|Dark skies and quiet', '숙소가 적어 7~8월에는 일찍 예약해야 합니다.|Few rooms, so book early for July and August.'),
    a('건지에서 다녀오기', 'Base in Guernsey', 'St Peter Port, Guernsey', '당일치기|Day trip', '세인트피터포트에서 배로 35~55분입니다.|35–55 minutes by boat from St Peter Port.'),
  ],
  torshavn: [
    a('토르스하운 시내', 'Central Tórshavn', 'Tórshavn', '거점·식당|Base and restaurants', '식당과 숙소가 가장 많아 섬 곳곳을 다니는 거점으로 좋습니다. 숙소가 적으니 일찍 예약하세요.|The most restaurants and beds, a good base for the islands; book early as rooms are scarce.'),
  ],
  vagar: [
    a('쇠르바구르', 'Sørvágur', 'Sørvágur', '공항 가까움|Near the airport', '공항에서 걸어갈 수 있어 이른 비행기나 늦은 도착에 편합니다.|Walking distance from the airport, handy for early or late flights.'),
  ],
  eysturoy: [
    a('고르브', 'Gjógv', 'Gjógv', '산행·조용한 마을|Hiking, a quiet village', '산행 거점으로 좋지만 토르스하운과 공항에서 차로 약 1시간 걸립니다.|A good hiking base, but about an hour’s drive from Tórshavn and the airport.'),
    a('토르스하운에서 다녀오기', 'Base in Tórshavn', 'Tórshavn', '식당·편의|Dining and convenience', '해저 터널로 이어져 차로 당일에 다녀올 수 있습니다.|Linked by undersea tunnel, easy as a day trip by car.'),
  ],
  klaksvik: [
    a('클락스비크 항구', 'Klaksvík harbour', 'Klaksvík', '북쪽 섬 거점|Base for the northern isles', '숙소와 식당이 항구 둘레에 있고, 칼소이섬 배가 여기서 떠납니다.|Hotels and restaurants around the harbour, where the Kalsoy boat leaves.'),
  ],
  sandoy: [
    a('토르스하운에서 다녀오기', 'Visit from Tórshavn', 'Tórshavn', '당일치기|Day trip', '해저 터널로 차로 가깝고 섬 숙소가 적어 토르스하운에 묵는 사람이 많습니다.|Close by car through the tunnel, with few places to stay on the island, so most stay in Tórshavn.'),
  ],
  suduroy: [
    a('트뵈로위리·바구르', 'Tvøroyri or Vágur', 'Tvøroyri', '섬에서 1박|A night on the island', '페리 시간이 정해져 있어 섬에서 하룻밤 묵으면 서두르지 않고 둘러볼 수 있습니다.|With fixed ferry times, a night on the island lets you explore without rushing.'),
  ],
  nuuk: [
    a('누크 시내', 'Central Nuuk', 'Nuuk centre', '처음 가는 여행자|First visit', '국립 박물관과 옛 항구가 가깝습니다. 와이파이가 비싼 곳이 많습니다.|Close to the National Museum and the old harbour; Wi-Fi is often expensive.'),
  ],
  ilulissat: [
    a('일룰리사트 시내', 'Ilulissat town', 'Ilulissat', '빙산 전망|Iceberg views', '빙하 피오르 쪽을 바라보는 호텔이 많습니다. 성수기에는 일찍 예약하세요.|Many hotels look out over the icefjord; book early in high season.'),
  ],
  kangerlussuaq: [
    a('공항 주변', 'By the airport', 'Kangerlussuaq', '빙상 투어 출발지|Base for ice sheet tours', '마을이 공항 주변에 모여 있고 투어가 여기서 출발합니다. 여름에만 여는 곳이 있습니다.|The settlement clusters round the airport where tours leave; some places open only in summer.'),
  ],
  sisimiut: [
    a('시시미우트 시내', 'Sisimiut town', 'Sisimiut', '도시 거점|Town base', '항구와 옛 식민지 구역 가까이에 호텔과 게스트하우스가 있습니다.|Hotels and guesthouses near the harbour and the old quarter.'),
  ],
  qaqortoq: [
    a('카코르토크 시내', 'Qaqortoq town', 'Qaqortoq', '남부 거점|Base for the south', '항구 둘레에 호텔과 호스텔이 있고 보트 투어가 여기서 떠납니다.|A hotel and hostel round the harbour, where boat tours leave.'),
  ],
  tasiilaq: [
    a('타실라크 마을', 'Tasiilaq town', 'Tasiilaq', '동부 거점|Base for the east', '호텔과 게스트하우스가 몇 곳 있어 미리 예약해야 합니다.|A few hotels and guesthouses; book ahead.'),
  ],
  moscow: [
    a('키타이고로드', 'Kitay-Gorod', 'Kitay-Gorod, Moscow', '처음 가는 여행자|First visit', '붉은 광장과 크렘린 바로 옆이지만 가장 비쌉니다.|Right by Red Square and the Kremlin, but the priciest area.'),
    a('트베르스코이', 'Tverskoy', 'Tverskoy District, Moscow', '활기·식당|Lively, restaurants', '키타이고로드 북쪽의 번화가로 조금 덜 비쌉니다.|The busy, trendy area north of Kitay-Gorod, a little cheaper.'),
    a('아르바트', 'Arbat', 'Arbat, Moscow', '보행자 거리·쇼핑|Pedestrian street, shopping', '크렘린 서쪽, 상점과 식당이 많은 보행자 거리 주변입니다.|West of the Kremlin around the pedestrian street of shops and restaurants.'),
  ],
  'saint-petersburg': [
    a('중앙구 (넵스키 대로)', 'Tsentralny (Nevsky Prospekt)', 'Nevsky Prospekt, Saint Petersburg', '처음 가는 여행자|First visit', '에르미타주와 넵스키 대로가 걸어서 가깝고 식당과 상점이 많습니다.|The Hermitage and Nevsky Prospekt on foot, with plenty of restaurants and shops.'),
    a('아드미랄테이스키', 'Admiralteysky', 'Admiralteysky District, Saint Petersburg', '성 이삭 대성당·마린스키 극장|St Isaac’s and the Mariinsky', '중앙구 바로 옆으로 조금 더 조용합니다.|Next to Tsentralny and a little quieter.'),
  ],
  kazan: [
    a('바우만 거리·크렘린 주변', 'Bauman Street and the Kremlin', 'Bauman Street, Kazan', '걸어서 관광|Sights on foot', '관광지 대부분을 걸어서 갑니다. 주말과 휴일에는 값이 오르니 미리 예약하세요.|Most sights within walking distance; prices rise at weekends and holidays, so book ahead.'),
  ],
  suzdal: [
    a('수즈달 마을에서 묵기', 'Stay in Suzdal', 'Suzdal', '옛 마을 분위기|Old-town atmosphere', '게스트하우스가 많고, 하루 묵으며 블라디미르와 함께 보기를 권합니다. 버스터미널은 중심에서 1.5km 떨어져 있습니다.|Plenty of guesthouses; staying the night, combined with Vladimir, is recommended. The bus station is 1.5 km from the centre.'),
  ],
  vladivostok: [
    a('시내 중심 (기차역·금각만 주변)', 'City centre (station and Golden Horn)', 'Vladivostok railway station', '걸어서 관광·교통|Sights on foot, transport', '기차역과 아르바트 거리, 해안이 가깝습니다. 중심에서 먼 숙소는 식당까지 택시가 필요할 수 있습니다.|Close to the station, the Arbat and the waterfront; places further out may need taxis to restaurants.'),
  ],
  khabarovsk: [
    a('시내 중심 (아무르강 강변 근처)', 'City centre (near the Amur embankment)', 'Muravyov-Amursky Street, Khabarovsk', '강변 산책|Riverside walks', '중심 거리와 강변 공원이 걸어서 가깝습니다.|The main street and riverside park are within walking distance.'),
  ],
  irkutsk: [
    a('이르쿠츠크 시내 (키로프 광장 주변)', 'Central Irkutsk (around Kirov Square)', 'Kirov Square, Irkutsk', '식당·거점|Dining and a base', '시내 관광과 식당이 편하고 바이칼 호수는 당일로 다녀옵니다.|Best for the city and restaurants; Lake Baikal as a day trip.'),
    a('리스트뱐카', 'Listvyanka', 'Listvyanka', '바이칼 호숫가|On Lake Baikal', '호수에서 묵고 싶을 때 좋지만 마을 중심에 걸어갈 수 있는 숙소가 적습니다.|For a night by the lake, though few places are within walking distance of the village centre.'),
  ],
  kyrenia: [
    a('키레니아 항구 주변', 'Around Kyrenia Harbour', 'Kyrenia Harbour', '카페·바다 전망|Cafés and sea views', '옛 시가와 항구가 걸어서 가까워 가장 많이 묵는 곳입니다.|The old town and harbour on foot—the most popular base.'),
  ],
}

export function getStayAreas(cityId: string): StayArea[] | undefined {
  return STAY[cityId]
}
