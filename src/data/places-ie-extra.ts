import { place } from './placeFactory'
import type { Place } from '../types'

export const placesIEExtra: Place[] = [
  // —— dublin ——
  place('dublin-fine_dining-1', 'dublin', 'fine_dining', 'Chapter One by Mickael Viljanen', '18-19 Parnell Square North, Dublin D01 T3V8', '파넬 광장의 미쉐린 2스타 레스토랑. 셰프 미카엘 빌리아넨이 이끕니다.', 'Two-Michelin-star restaurant on Parnell Square led by chef Mickael Viljanen.', { michelin: 'star2', image: '/places/dublin-fine_dining-1.jpg' }),
  place('dublin-fine_dining-2', 'dublin', 'fine_dining', 'Restaurant Patrick Guilbaud', 'The Merrion Hotel, 21 Upper Merrion Street, Dublin D02 KF79', '메리언 호텔 안의 미쉐린 2스타 프랑스 레스토랑. 일·월요일은 쉽니다.', 'Two-Michelin-star French restaurant in the Merrion Hotel; closed Sundays and Mondays.', { michelin: 'star2' }),
  place('dublin-fine_dining-3', 'dublin', 'fine_dining', 'Bastible', '111 South Circular Road, Dublin D08 RW2K', '사우스 서큘러 로드의 미쉐린 1스타 레스토랑. 수~토요일에 엽니다.', 'One-Michelin-star restaurant on the South Circular Road; Wednesday to Saturday.', { michelin: 'star1' }),
  place('dublin-fine_dining-4', 'dublin', 'fine_dining', 'Fallon & Byrne', '11-17 Exchequer Street, Dublin 2', '익스체커 스트리트의 식료품 홀 겸 레스토랑. 정육점과 지하 와인 셀러가 있고 위층에 다이닝룸이 있습니다.', 'Food hall and restaurant on Exchequer Street with a butcher, a basement wine cellar and an upstairs dining room.', { image: '/places/dublin-fine_dining-4.jpg', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=The%20Dining%20Room%20at%20Fallon%20%26%20Byrne&query_place_id=ChIJrf58-pwOZ0gRz2HIdIi9Co0' }),
  place('dublin-fine_dining-5', 'dublin', 'fine_dining', 'The Winding Stair', '40 Ormond Quay Lower, Dublin 1', '옛 서점 겸 카페 자리에 2006년 다시 연 아일랜드 요리 레스토랑. 리피강과 하페니 다리가 내려다보입니다.', 'Irish restaurant reopened in 2006 in a former bookshop-café, overlooking the Liffey and the Ha’penny Bridge.', { image: '/places/dublin-fine_dining-5.jpg' }),
  place('dublin-bakery-1', 'dublin', 'bakery', 'Bread 41', '41 Pearse Street, Dublin D02 H308', '에오인 클러스키의 유기농 빵집 겸 카페. 장시간 발효 빵과 크러핀·카다멈 번이 인기이고 주말 오전에 일찍 떨어집니다.', 'Eoin Cluskey’s organic bakery and café, known for long-fermented bread, cruffins and cardamom buns that sell out early at weekends.', { image: '/places/dublin-bakery-1.jpg' }),
  place('dublin-bakery-2', 'dublin', 'bakery', 'Panem', '21-22 Ormond Quay Lower, Dublin D01 AE95', '하페니 다리 옆 강변의 이탈리아·프랑스식 빵집 겸 카페. 1996년부터 새벽에 크루아상·브리오슈·포카치아를 직접 굽습니다.', 'Italian-French bakery-café on the quay by the Ha’penny Bridge, baking croissants, brioche and focaccia on site since 1996.'),
  place('dublin-bakery-3', 'dublin', 'bakery', 'The Cake Café', '8 Pleasants Place, Dublin', '캠던 스트리트 뒤 안뜰의 작은 케이크 카페. 지역 유기농 재료로 매일 굽고 팬케이크·포리지 같은 아침 메뉴가 있습니다. 일요일 휴무.', 'Small cake café in a courtyard behind Camden Street, baking daily with regional organic ingredients, with breakfasts such as pancakes and porridge; closed Sundays.'),
  place('dublin-bakery-4', 'dublin', 'bakery', 'Flower & Bean', '113 Cork Street, Dublin D08 YY40', '2022년 문을 연 스페셜티 커피·베이커리 카페. 사워도우 빵과 3FE 원두 커피를 내고 아이 메뉴가 있으며 저녁엔 와인 바가 됩니다.', 'Specialty coffee and bakery café opened in 2022, with sourdough loaves and 3FE coffee, a kids’ menu, and a casual wine bar in the evenings.'),
  place('dublin-cafe-1', 'dublin', 'cafe', '3fe Coffee', '32/34 Lower Grand Canal Street, Dublin 2', '그랜드 캐널 독의 스페셜티 커피 로스터 3FE의 대표 매장. 좌석이 넓고 V60 필터 커피와 카다멈 번을 냅니다.', 'Flagship café of specialty roaster 3FE in Grand Canal Dock, with plenty of seating, V60 filter coffee and cardamom buns.'),
  place('dublin-cafe-2', 'dublin', 'cafe', 'Kaph', '31 Drury Street, Dublin 2', '2013년 문을 연 크리에이티브 쿼터의 2층짜리 작은 스페셜티 커피 카페. 3FE가 볶은 하우스 블렌드를 씁니다.', 'Small two-floor specialty coffee café in the Creative Quarter, open since 2013, using a house blend roasted by 3FE.'),
  place('dublin-cafe-3', 'dublin', 'cafe', 'Bewley\'s', '78-79 Grafton Street, Dublin D02 K033', '1927년 문을 연 그래프턴 스트리트의 역사적 카페. 스테인드글라스 실내에서 차·커피·파티스리와 애프터눈 티를 냅니다.', 'Historic Grafton Street café opened in 1927, serving tea, coffee, pâtisserie and afternoon tea under its stained-glass windows.', { image: '/places/dublin-cafe-3.jpg' }),
  place('dublin-cafe-4', 'dublin', 'cafe', 'Two Boys Brew', '375 North Circular Road, Dublin', '2016년 문을 연 핍스버러의 브런치 카페. 3FE 커피와 프렌치토스트·에그 베네딕트를 내고 예약은 받지 않습니다.', 'Phibsborough brunch café opened in 2016, serving 3FE coffee, French toast and eggs Benedict; no reservations.'),
  place('dublin-korean-1', 'dublin', 'korean', 'Arisu', '120 Capel St, Dublin D01 KC63', '2010년 한국인 부부가 문을 연 카펠 스트리트의 한식 바비큐 식당. 초밥 메뉴도 있습니다.', 'Korean barbecue restaurant on Capel Street opened by a Korean couple in 2010, also serving sushi.', { image: '/places/dublin-korean-1.jpg' }),
  place('dublin-korean-2', 'dublin', 'korean', 'Kimchi Hophouse', '160-161 Parnell St, Dublin D01 Y4A7', '1848년부터 술집이던 건물의 아일랜드 펍 겸 한식당. 비빔밥·불고기·순두부찌개를 내고 맥주 정원이 있습니다.', 'Irish pub and Korean restaurant in a building licensed since 1848, serving bibimbap, bulgogi and sundubu jjigae, with a beer garden.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kimchi%20Hophouse%20Dublin&query_place_id=ChIJ63Hd5YYOZ0gR9tTzRQ_fy5Y' }),
  place('dublin-korean-3', 'dublin', 'korean', 'Korean Table', '50a Manor Street, Stoneybatter, Dublin 7', '스토니배터의 작은 한식당. 한국식 프라이드치킨·소고기 비빔밥·김치볶음밥을 내고 10명 미만은 예약 없이 갑니다.', 'Small Korean restaurant in Stoneybatter serving Korean fried chicken, beef bibimbap and kimchi fried rice; walk-in only for groups under ten.'),
  place('dublin-korean-4', 'dublin', 'korean', 'Dalang Korean Restaurant', '65 Dame St, Dublin', '템플 바 근처 데임 스트리트의 한식·일식당. 불고기·한국식 바비큐와 초밥·도시락을 내고 점심 메뉴가 저렴합니다.', 'Korean and Japanese restaurant on Dame Street near Temple Bar with bulgogi, Korean barbecue, sushi and bento, and a cheap lunch menu.'),

  // —— galway ——
  place('galway-fine_dining-1', 'galway', 'fine_dining', 'Ard Bia at Nimmo\'s', 'Long Walk, Spanish Arch, Galway City', '코립강 전망의 대표 레스토랑.', 'Leading restaurant overlooking the River Corrib.'),
  place('galway-fine_dining-2', 'galway', 'fine_dining', 'Rúibín Bar & Restaurant', '1 Dock Rd, Galway H91 D7NE', '1850년 지은 부두 옆 돌집의 레스토랑 겸 바. 아일랜드 제철 식재료로 현대 요리를 내고 아래층은 바, 위층은 식당입니다.', 'Bar and restaurant in an 1850 stone house by the docks, cooking modern dishes from seasonal Irish produce, with the bar downstairs and dining upstairs.'),
  place('galway-fine_dining-3', 'galway', 'fine_dining', 'Kai Café + Restaurant', '22 Sea Road, Galway H91 DX47', '시 로드의 레스토랑. 미쉐린 가이드에 실려 있고 화~토요일에 엽니다.', 'Restaurant on Sea Road, listed in the MICHELIN Guide; open Tuesday to Saturday.'),
  place('galway-bakery-1', 'galway', 'bakery', 'Magpie Bakery', 'Unit 12, The Cornstore, Galway H91 CC44, Ireland', '라틴 쿼터 콘스토어의 작은 사워도우·페이스트리 빵집. 소량으로 굽고 오전 일찍 떨어지며 수~일요일만 엽니다.', 'Small sourdough and pastry bakery in the Cornstore in the Latin Quarter, baking in small batches that sell out early; open Wednesday to Sunday.'),
  place('galway-bakery-2', 'galway', 'bakery', 'Le Petit Delice', '7 Mainguard St, Galway, Ireland', '메인가드 스트리트의 프랑스식 빵집 겸 카페. 크루아상·슈케트·마카롱과 샌드위치를 냅니다.', 'French-style bakery-café on Mainguard Street with croissants, chouquettes, macarons and sandwiches.'),
  place('galway-bakery-4', 'galway', 'bakery', 'Bake Box', '21 Abbeygate Street Lower, Galway, Ireland', '애비게이트 스트리트의 폴란드식 빵집. 퍼치키·마코비에츠(양귀비씨 롤)와 사워도우를 굽습니다.', 'Polish-style bakery on Abbeygate Street baking pączki, makowiec poppy-seed rolls and sourdough.'),
  place('galway-cafe-1', 'galway', 'cafe', 'C\'est la Vie Fabrique Boulangerie Café', '12A Terryland House, Galway H91 DA21', '파리지앵 정통 불랑주리를 경험할 수 있는 골웨이의 프렌치 베이커리 카페', 'Galway French bakery café offering an authentic Parisian boulangerie experience'),
  place('galway-cafe-2', 'galway', 'cafe', 'Espresso 44', '44 William Street, Galway H91 W8D3', '윌리엄 스트리트의 주황색 외관 커피 카페. 자체 원두 Fixx 커피를 내고 아침·샌드위치·케이크와 비건 메뉴가 있습니다.', 'Orange-fronted coffee shop on William Street serving its own Fixx coffee, with breakfast, sandwiches, cakes and vegan options.'),

  // —— cork ——
  place('cork-fine_dining-1', 'cork', 'fine_dining', 'Market Lane Restaurant', '5-6 Oliver Plunkett St, Cork City, T12 T959', '2007년 문을 연 2층 레스토랑 겸 바. 잉글리시 마켓 식재료로 계절 메뉴를 내고 6인 이상은 예약이 필요합니다.', 'Two-floor restaurant and bar open since 2007, cooking seasonal dishes from English Market produce; groups of six or more must book.'),
  place('cork-fine_dining-2', 'cork', 'fine_dining', 'Goldie', '128 Oliver Plunkett Street, Cork', '올리버 플렁킷 거리의 해산물 레스토랑. 미쉐린 가이드에 실려 있습니다.', 'Seafood restaurant on Oliver Plunkett Street, listed in the MICHELIN Guide.'),
  place('cork-bakery-1', 'cork', 'bakery', 'Ross Bakery & Café', 'Churchyard Lane, Ballinlough, Cork T12 A97N', '남쪽 볼린러프 동네의 베이커리 카페. 장인 빵과 페이스트리, 브런치를 내고 주말엔 빵이 정오 전에 떨어집니다.', 'Neighbourhood bakery-café in Ballinlough on the south side, with artisan bread, pastries and brunch; bread sells out before noon at weekends.'),
  place('cork-bakery-2', 'cork', 'bakery', 'Cameron Bakery', '25 Washington Street West, Cork, Ireland', '워싱턴 스트리트의 베이커리. 페이스트리와 샌드위치, 와플을 냅니다.', 'Bakery on Washington Street with pastries, sandwiches and waffles.'),
  place('cork-bakery-4', 'cork', 'bakery', 'The Natural Foods Bakery Blackrock', 'Pier Head House, Blackrock, Cork', '블랙록 부두 쪽의 베이커리 카페. 빵·케이크와 채식·비건 파이, 글루텐프리 빵을 냅니다.', 'Bakery-café by the pier in Blackrock with bread, cakes, vegetarian and vegan pies and some gluten-free bakes.'),
  place('cork-cafe-1', 'cork', 'bakery', 'The Grumpy Bakers', '2 Washington Street, T12 C677 Cork, Ireland', '미들턴 유명 빵집의 코크 시내 지점. 사워도우·포카치아·페이스트리를 냅니다.', 'Cork city outpost of the Midleton bakery, with sourdough, focaccia and pastries.'),
  place('cork-cafe-2', 'cork', 'cafe', 'SOMA Coffee Company', '23 Tuckey Street, Cork', '그랜드 퍼레이드 옆 비숍 루시 공원 쪽의 스페셜티 커피 카페. 가게 안에서 원두를 볶고 토스트 샌드위치와 페이스트리를 냅니다.', 'Specialty coffee bar beside Bishop Lucey Park off Grand Parade, roasting in store, with toasted sandwiches and pastries.'),
  place('cork-cafe-3', 'cork', 'cafe', 'Three Fools Coffee', 'The Glass Pod, Kiosk 2, Grand Parade, Cork', '그랜드 퍼레이드 중앙도서관 맞은편의 유리로 된 단독 건물 커피 카페. 직접 볶은 싱글 오리진 에스프레소를 냅니다.', 'Glass-fronted standalone coffee kiosk on Grand Parade opposite the Central Library, serving single-origin espresso roasted in-house.'),

  // —— killarney ——
  place('killarney-fine_dining-1', 'killarney', 'fine_dining', 'Bricín Restaurant and Boxty House', '26 High Street, Killarney, V93 EE61', '하이 스트리트 공예품 가게 위의 아일랜드 요리 식당. 감자 팬케이크 박스티가 대표이고 해산물도 냅니다. 일·월요일 휴무.', 'Irish restaurant above a craft shop on High Street, best known for boxty potato pancakes, with seafood too; closed Sundays and Mondays.'),
  place('killarney-fine_dining-2', 'killarney', 'fine_dining', 'Cronins Restaurant', '9 College Street, Killarney', '1957년부터 크로닌 가족이 운영하는 칼리지 스트리트의 아일랜드 요리 식당. 케리 해산물 차우더와 양고기가 대표입니다.', 'Irish restaurant on College Street run by the Cronin family since 1957, known for Kerry seafood chowder and lamb.'),
  place('killarney-bakery-2', 'killarney', 'bakery', 'Petit Delice', '41-42 High Street, Killarney, Co. Kerry, Ireland', '2008년부터 가족이 운영하는 프랑스식 파티스리·불랑제리. 2층 카페와 작은 테라스가 있고 글루텐프리 케이크도 있습니다.', 'Family-run French pâtisserie and boulangerie since 2008, with a first-floor café, a small patio and gluten-free cakes.'),
  place('killarney-bakery-4', 'killarney', 'cafe', 'LUNA', '1 Brewery Ln, Kenmare Pl, Killarney, Co. Kerry, Ireland', '남매가 운영하는 델리 겸 와인 바. 낮에는 샌드위치·페이스트리와 커피, 저녁엔 내추럴 와인과 아일랜드 치즈를 냅니다.', 'Deli and wine bar run by a brother and sister: sandwiches, pastries and coffee by day, natural wine with Irish cheese and charcuterie in the evening.'),
  place('killarney-cafe-1', 'killarney', 'cafe', 'Mrs Reidy’s Bakery & Café (J.M. Reidy’s)', '4 Main St, Killarney, Co. Kerry V93 CC82', '옛 사탕 가게 건물(J.M. 리디스) 안의 베이커리·카페.', 'Bakery and café inside the old J.M. Reidy’s sweetshop building.'),
  place('killarney-cafe-2', 'killarney', 'cafe', 'Curious Cat Café', '1 New Market Ln, Killarney, Co. Kerry, Ireland', '뉴마켓 골목 안의 아늑한 카페. 아침 메뉴와 수프, 커피를 오후까지 내고 실내외 좌석이 있습니다.', 'Cosy café tucked into New Market Lane, serving breakfast, soups and coffee until late afternoon, with indoor and outdoor seating.'),
  place('killarney-cafe-3', 'killarney', 'cafe', 'Lir Cafe', 'Kenmare Place, V93 P962 Killarney, Ireland', '케나레 플레이스의 수제 초콜릿 카페. 커피·차·스콘을 내고 반려견 동반이 됩니다.', 'Handmade-chocolate café on Kenmare Place with coffee, tea and scones; dog-friendly.'),
  place('killarney-cafe-4', 'killarney', 'cafe', 'Good Boy Coffee', '9 New Market Ln, Killarney, Co. Kerry, Ireland', '뉴마켓 골목 안의 아늑한 카페. 글루텐프리 베이글과 비스코프 라테가 인기이고 바깥 좌석이 있습니다.', 'Cosy café down New Market Lane, known for gluten-free bagels and Biscoff lattes, with outdoor seating.'),
  place('killarney-cafe-5', 'killarney', 'cafe', 'Boardwalk Coffee Killarney', 'Unit 1, Main Street, Killarney V93 CHR4, Ireland', '2025년 4월 문을 연 메인 스트리트의 스페셜티 커피 카페. 2026년 유럽 커피숍 순위 48위에 올랐습니다.', 'Specialty coffee bar on Main Street opened in April 2025, ranked 48th among Europe’s best coffee shops for 2026.'),

  // —— kilkenny ——
  place('kilkenny-fine_dining-1', 'kilkenny', 'fine_dining', 'Campagne', '5 The Arches, Gashouse Lane, Kilkenny R95 X092', '킬케니의 오래된 미쉐린 1스타 레스토랑. 월·화요일은 쉽니다.', 'Long-standing one-Michelin-star restaurant in Kilkenny; closed Mondays and Tuesdays.', { michelin: 'star1' }),
  place('kilkenny-fine_dining-2', 'kilkenny', 'fine_dining', 'Petronella', 'Butterslip Lane, Kilkenny', '버터슬립 골목의 오래된 건물에 자리한 아일랜드 요리 레스토랑. 아일랜드 첫 마녀 재판 피고 페트로넬라의 이름을 땄고 오닐 가족이 운영합니다.', 'Irish restaurant in one of Kilkenny’s oldest buildings on Butterslip Lane, named after Petronella, the first woman accused of witchcraft in Ireland; run by the O’Neill family.'),
  place('kilkenny-bakery-1', 'kilkenny', 'bakery', 'Arán Artisan Bakery and Bistro', '8 The Arches, Barrack Street, Kilkenny R95 YF30', '셰프 부부가 운영하는 사워도우 빵집 겸 비스트로. 지역 맷돌 밀가루로 굽고 브런치가 유명합니다. 화요일 휴무.', 'Sourdough bakery and bistro run by a chef couple, baking with local stoneground flour and known for brunch; closed Tuesdays.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Ar%C3%A1n%20Bistro%20Kilkenny&query_place_id=ChIJP-dLU3U7XUgRp9VmbCX_IB0' }),
  place('kilkenny-bakery-2', 'kilkenny', 'bakery', 'Cakeface', '16 Irishtown, Kilkenny, Ireland', '사보이 호텔 출신 파티시에 부부의 파티스리 겸 카페·요리 교실. 2015년 문을 열었고 커피도 직접 볶습니다.', 'Pâtisserie, café and cookery school opened in 2015 by a pastry-chef couple who trained at The Savoy; they also roast their own coffee.'),
  place('kilkenny-bakery-3', 'kilkenny', 'bakery', 'The Pantry Patisserie', "Saint Kieran's Street, R95 KN80 Kilkenny, Ireland", '킬케니 보행자 거리의 낮 카페 겸 베이커리. 직접 굽는 빵·페이스트리와 아침 메뉴, 수프를 냅니다.', 'Daytime café and bakery on pedestrianised Kieran Street with its own bread and pastries, breakfast and soups.'),
  place('kilkenny-bakery-4', 'kilkenny', 'bakery', 'Arán Deli & Bakery', '14 Barrack St, Kilkenny, Ireland', '아란 빵집이 길 건너에 연 델리 겸 빵집.', 'Deli and bakery opened across the street by the Arán bakery team.'),
  place('kilkenny-cafe-1', 'kilkenny', 'cafe', 'The Pantry Country Kitchen', 'St Kieran’s Street, Kilkenny', '직접 만드는 빵과 페이스트리로 유명한 킬케니 시내의 카페', 'Kilkenny city-center café known for freshly made breads and pastries', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=The%20Pantry%20Kilkenny&query_place_id=ChIJgSkn9XU6XUgR6FuSlg6WCxw' }),
  place('kilkenny-cafe-2', 'kilkenny', 'cafe', 'Cafe La Coco', '4 Lower Patrick St, Kilkenny, Ireland', '2010년 문을 연 작은 독립 카페. 매일 직접 굽고 팬케이크·바스크 치즈케이크와 커피를 냅니다. 일요일 휴무.', 'Small independent café open since 2010, baking on site daily, with pancakes, Basque cheesecake and coffee; closed Sundays.'),
  place('kilkenny-cafe-4', 'kilkenny', 'cafe', 'Fragola Cafe', '3 William Street, Kilkenny R95 XE36', '킬케니의 인기 카페.', 'Popular café in Kilkenny.'),
  place('kilkenny-cafe-5', 'kilkenny', 'cafe', 'The Book & Coffee Shop', 'William Street, Kilkenny', '책과 커피를 함께 즐기는 킬케니의 카페.', 'Café in Kilkenny combining books and coffee.'),

  // —— limerick ——
  place('limerick-fine_dining-1', 'limerick', 'fine_dining', 'Freddy\'s', 'Theatre Lane, Lower Glentworth Street, Limerick V94 T3K1', '오래된 건물에 자리한 레스토랑. 목~토요일 저녁에만 열고 셀리악 메뉴가 따로 있습니다.', 'Restaurant in a historic building, open Thursday to Saturday evenings only, with a full coeliac menu.'),
  place('limerick-fine_dining-2', 'limerick', 'fine_dining', 'The Curragower Bar & Restaurant', "Clancy's Strand, Limerick, Ireland", '중세 지구에 위치, 킹존스 성과 커러거워 폭포 전망의 레스토랑.', "Restaurant in Limerick's medieval quarter with views of King John's Castle and the Curragower Falls."),
  place('limerick-bakery-1', 'limerick', 'bakery', 'Bean a Tí Bakery & Cafe', '1 Little Catherine Street, Limerick, Ireland', '1966년부터 캔티 가족이 운영하는 빵집 겸 카페. 브라운 브레드와 케이크를 굽고 일요일은 쉽니다.', 'Bakery-café run by the Canty family since 1966, baking brown bread and cakes; closed Sundays.'),
  place('limerick-bakery-2', 'limerick', 'bakery', 'Angel Dust Patisserie and Bakery', '12 Thomas St, Limerick, Ireland', '2021년 문을 연 파리풍 파티스리. 목~일요일만 엽니다.', 'Parisian-style pâtisserie opened in 2021, open Thursday to Sunday only.'),
  place('limerick-bakery-3', 'limerick', 'bakery', "Gusto d'Italia", '30 William St, Limerick, Ireland', '젤라토 가게 겸 빵집·카페. 매일 소량으로 젤라토와 페이스트리를 만들고 비건·글루텐프리 맛도 있습니다. 월요일 휴무.', 'Gelato parlour, bakery and café making gelato and pastries in small daily batches, with vegan and gluten-free flavours; closed Mondays.'),
  place('limerick-bakery-4', 'limerick', 'bakery', 'The Danes Bakery and Wedding Gallery', '54 Upper William Street, Limerick', '어퍼 윌리엄 스트리트 2·3층의 빵집 겸 커피숍. 웨딩·생일 케이크와 과자, 빵을 만듭니다.', 'Bakery and coffee shop on the upper floors of Upper William Street, making wedding and birthday cakes, confectionery and bread.'),
  place('limerick-cafe-1', 'limerick', 'cafe', 'Bowes Ryan Bakery & Cafe', "Arthur's Quay, Limerick V94 WN50, Ireland", '아서스 퀘이 쇼핑센터 1층의 베이커리 카페. 케이크·파이·샌드위치·수프를 냅니다.', 'Bakery-café on the first floor of Arthur’s Quay Shopping Centre with cakes, pies, sandwiches and soup.'),
  place('limerick-cafe-2', 'limerick', 'cafe', 'Café Rosé', '40 Roches St, Limerick, Ireland', '로치스 스트리트의 카페 겸 비스트로. 아침·점심과 수제 디저트를 내고 일요일은 쉽니다.', 'Café-bistro on Roches Street serving breakfast, lunch and homemade desserts; closed Sundays.'),
  place('limerick-cafe-3', 'limerick', 'cafe', 'Rift Coffee', '30 Upper Mallow St, Limerick, Ireland', '팝업으로 시작해 2018년 자리를 잡은 스페셜티 커피 카페. 반려견 동반이 되고 옆에 델리가 있습니다.', 'Specialty coffee café that started as a pop-up and settled here in 2018; dog-friendly, with a deli next door.'),
  place('limerick-cafe-4', 'limerick', 'cafe', 'Aroma Coffee House', '43 Roches St, Limerick, Ireland', '로치스 스트리트의 아늑한 카페. 커피·차이 라테와 아침·점심 메뉴를 냅니다.', 'Cosy café on Roches Street with coffee, chai lattes, breakfast and lunch.'),
  place('limerick-cafe-5', 'limerick', 'cafe', 'Fika Coffee', '15 Catherine St, Limerick, Ireland', '캐서린 스트리트의 스페셜티 커피 카페. 필터 커피와 페이스트리를 내고 미니멀한 실내와 바깥 좌석이 있습니다.', 'Specialty coffee café on Catherine Street with filter coffee and pastries, a minimalist interior and outdoor seating.'),

  // —— dingle: restaurants, bakeries and cafés (2026-11-06) ——
  place('dingle-fine_dining-1', 'dingle', 'fine_dining', 'Solas', 'Unit 1, Strand St, Dingle, Co. Kerry V92 Y79T, Ireland', '항구 앞 스트랜드 스트리트에서 아일랜드 재료로 스페인 요리를 내는 식당. 미쉐린 빕 구르망.', 'Spanish cooking with Irish produce on Strand Street by the harbour. MICHELIN Bib Gourmand.', { michelin: 'bib' }),
  place('dingle-fine_dining-2', 'dingle', 'fine_dining', 'Out of the Blue', 'Strand St, Waterside, Dingle, Co. Kerry V92 T181, Ireland', '부두 앞 파란 오두막의 해산물 식당. 그날 들어온 생선으로 메뉴가 바뀝니다.', 'Seafood restaurant in a blue shack by the pier, with a menu that changes with the day\'s catch.'),
  place('dingle-fine_dining-3', 'dingle', 'fine_dining', 'Doyle\'s Seafood Restaurant', '4 John St, Dingle, Co. Kerry, Ireland', '존 스트리트의 오래된 해산물 레스토랑. 작은 접시 요리도 냅니다.', 'Long-established seafood restaurant on John Street, also serving small plates.'),
  place('dingle-fine_dining-4', 'dingle', 'fine_dining', 'The Half Door', 'John St, Dingle, Co. Kerry, Ireland', '존 스트리트의 해산물 레스토랑. 저녁에만 엽니다.', 'Seafood restaurant on John Street, open for dinner.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=The%20Half%20Door%20Restaurant%20Dingle&query_place_id=ChIJvQuPwMX7T0gRDvpff4C0XEk' }),
  place('dingle-fine_dining-5', 'dingle', 'fine_dining', 'The Fish Box', 'Green St, Dingle, Co. Kerry, Ireland', '선주 가족이 직접 잡은 생선으로 피시 앤드 칩스와 해산물을 내는 캐주얼 식당.', 'Casual seafood and fish-and-chips spot run by a fishing family using its own catch.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=The%20Fish%20Box%20Dingle&query_place_id=ChIJgVFeKWj7T0gR9f-M1TEaL0Q' }),
  place('dingle-cafe-1', 'dingle', 'cafe', 'Bean in Dingle', 'Green St, Dingle, Co. Kerry, Ireland', '그린 스트리트의 스페셜티 커피 카페.', 'Specialty coffee café on Green Street.'),
  place('dingle-cafe-2', 'dingle', 'cafe', 'My Boy Blue', 'Holyground, Dingle, Co. Kerry, Ireland', '홀리그라운드의 카페. 커피와 아침·점심을 냅니다.', 'Café on Holyground serving coffee, breakfast and lunch.'),
  place('dingle-cafe-3', 'dingle', 'cafe', 'Pig and Leaf', 'Main St, Dingle, Co. Kerry, Ireland', '메인 스트리트의 커피·샌드위치 가게.', 'Coffee and sandwich shop on Main Street.'),
  place('dingle-bakery-1', 'dingle', 'bakery', 'Courtney\'s Bakery', 'Dick Mack\'s Yard, Green St, Dingle, Co. Kerry, Ireland', '딕 맥스 펍 마당 안의 작은 빵집. 페이스트리와 빵을 굽습니다.', 'Small bakery in Dick Mack\'s Yard baking pastries and bread.'),

  // —— doolin: restaurants, bakeries and cafés (2026-11-06) ——
  place('doolin-fine_dining-1', 'doolin', 'fine_dining', 'Homestead Cottage', 'Luogh North, Doolin, Co. Clare V95 KH30, Ireland', '대서양이 내다보이는 200년 된 시골집의 레스토랑. 미쉐린 1스타.', 'Restaurant in a 200-year-old cottage looking out to the Atlantic. One MICHELIN star.', { michelin: 'star1' }),
  place('doolin-fine_dining-2', 'doolin', 'fine_dining', 'Oar', 'Toomullin, Roadford, Doolin, Co. Clare V95 KV02, Ireland', '모허 절벽 쪽이 보이는 버렌의 모던 레스토랑 겸 숙소. 미쉐린 가이드 선정.', 'Modern restaurant with rooms in the Burren, looking towards the Cliffs of Moher. In the MICHELIN Guide.'),
  place('doolin-fine_dining-3', 'doolin', 'fine_dining', 'Russell\'s Seafood Bar', 'Fiddle + Bow Hotel, Teergonean, Doolin, Co. Clare V95 XR0K, Ireland', '피들 앤드 보 호텔 안의 해산물 바.', 'Seafood bar in the Fiddle + Bow Hotel.'),
  place('doolin-fine_dining-4', 'doolin', 'fine_dining', 'Riverside Bistro', 'Teergonean, Roadford, Doolin, Co. Clare V95 P603, Ireland', '로드퍼드 강가의 비스트로. 저녁에 엽니다.', 'Riverside bistro in Roadford, open in the evening.'),
  place('doolin-fine_dining-5', 'doolin', 'fine_dining', 'Gus O\'Connor\'s Pub', 'Fisher St, Doolin, Co. Clare, Ireland', '피셔 스트리트의 오래된 펍. 식사를 하고 저녁엔 전통 음악 세션을 듣습니다.', 'Long-standing pub on Fisher Street serving food, with traditional music sessions in the evening.'),
  place('doolin-cafe-1', 'doolin', 'cafe', 'Sean Nós', 'Sean Nós Hotel, Doolin, Co. Clare V95 YV76, Ireland', '션 노스 호텔 안의 카페 겸 빵집. 커피와 페이스트리를 냅니다.', 'Café-bakery in the Sean Nós Hotel serving coffee and pastries.'),

  // —— kinsale: restaurants, bakeries and cafés (2026-11-06) ——
  place('kinsale-fine_dining-1', 'kinsale', 'fine_dining', 'Bastion', 'Main St, Kinsale, Co. Cork P17 NX44, Ireland', '시내 한가운데 부부가 운영하는 모던 레스토랑. 미쉐린 1스타.', 'Modern restaurant in the town centre run by a husband-and-wife team. One MICHELIN star.', { michelin: 'star1' }),
  place('kinsale-fine_dining-2', 'kinsale', 'fine_dining', 'Saint Francis Provisions', 'Short Quay, Kinsale, Co. Cork P17 T880, Ireland', '15석짜리 작은 지중해 요리 식당. 미쉐린 빕 구르망.', 'Tiny 15-seat Mediterranean restaurant. MICHELIN Bib Gourmand.', { michelin: 'bib' }),
  place('kinsale-fine_dining-3', 'kinsale', 'fine_dining', 'Rare', '3 Pearse St, Kinsale, Co. Cork P17 NA72, Ireland', '남인도 타밀나두 요리를 바탕으로 한 모던 인도 레스토랑. 미쉐린 가이드 선정.', 'Modern Indian restaurant drawing on Tamil Nadu cooking. In the MICHELIN Guide.'),
  place('kinsale-fine_dining-4', 'kinsale', 'fine_dining', 'The Black Pig', '66 Lower O\'Connell St, Kinsale, Co. Cork, Ireland', '와인 바 겸 레스토랑. 현대식 유럽 요리를 냅니다.', 'Wine bar and restaurant serving modern European dishes.'),
  place('kinsale-fine_dining-5', 'kinsale', 'fine_dining', 'Max\'s', '48 Main St, Kinsale, Co. Cork, Ireland', '메인 스트리트의 해산물 레스토랑.', 'Seafood restaurant on Main Street.'),
  place('kinsale-fine_dining-6', 'kinsale', 'fine_dining', 'Fishy Fishy', 'Crowley\'s Quay, Kinsale, Co. Cork, Ireland', '항구 앞의 이름난 해산물 식당.', 'Well-known seafood restaurant by the harbour.'),
  place('kinsale-cafe-1', 'kinsale', 'cafe', 'The Collector', '3 Market Ln, Kinsale, Co. Cork, Ireland', '마켓 레인의 커피 바.', 'Coffee bar on Market Lane.'),
  place('kinsale-cafe-2', 'kinsale', 'cafe', 'Dána Coffee Bar', '3 Exchange Buildings, Kinsale, Co. Cork, Ireland', '익스체인지 빌딩의 작은 커피 바.', 'Small coffee bar in the Exchange Buildings.'),
  place('kinsale-cafe-3', 'kinsale', 'cafe', 'Cosy Café', 'Church Square, Kinsale, Co. Cork, Ireland', '처치 스퀘어의 카페. 아침과 점심을 냅니다.', 'Café on Church Square serving breakfast and lunch.'),
  place('kinsale-cafe-4', 'kinsale', 'cafe', 'Wild and Tame', '16 Market St, Kinsale, Co. Cork, Ireland', '마켓 스트리트의 커피 가게.', 'Coffee shop on Market Street.'),
  place('kinsale-bakery-1', 'kinsale', 'bakery', 'Seeds Bakery', '4 Market Quay, Kinsale, Co. Cork, Ireland', '마켓 키의 빵집.', 'Bakery on Market Quay.'),

  // —— westport: restaurants, bakeries and cafés (2026-11-06) ——
  place('westport-fine_dining-1', 'westport', 'fine_dining', 'An Port Mór', '1 Brewery Place, Bridge St, Westport, Co. Mayo F28 KP70, Ireland', '브리지 스트리트 골목 안의 아일랜드 요리 레스토랑. 미쉐린 가이드 선정.', 'Irish restaurant tucked down an alley off Bridge Street. In the MICHELIN Guide.'),
  place('westport-fine_dining-2', 'westport', 'fine_dining', 'Arno\'s Bistrot', '3 Market Ln, Westport, Co. Mayo, Ireland', '마켓 레인의 아일랜드 요리 비스트로.', 'Irish bistro on Market Lane.'),
  place('westport-fine_dining-3', 'westport', 'fine_dining', 'Friends Bistro', '1 Bridge St, Westport, Co. Mayo, Ireland', '브리지 스트리트의 비스트로.', 'Bistro on Bridge Street.'),
  place('westport-fine_dining-4', 'westport', 'fine_dining', 'Sage', '10 High St, Westport, Co. Mayo, Ireland', '하이 스트리트의 현대식 유럽 요리 레스토랑.', 'Modern European restaurant on High Street.'),
  place('westport-fine_dining-5', 'westport', 'fine_dining', 'La Bella Vita', 'High St, Westport, Co. Mayo, Ireland', '하이 스트리트의 이탈리아 식당.', 'Italian restaurant on High Street.'),
  place('westport-cafe-1', 'westport', 'cafe', 'Christy\'s Harvest', 'Shop St, Westport, Co. Mayo, Ireland', '숍 스트리트의 커피숍.', 'Coffee shop on Shop Street.'),
  place('westport-cafe-2', 'westport', 'cafe', 'This Must Be The Place', 'High St, Westport, Co. Mayo, Ireland', '하이 스트리트의 카페.', 'Café on High Street.'),
  place('westport-cafe-3', 'westport', 'cafe', 'The ClockHouse Cafe', 'Cahernamart, Westport, Co. Mayo F28 Y440, Ireland', '시계탑 옆의 카페.', 'Café by the clock tower.'),
  place('westport-bakery-1', 'westport', 'bakery', 'Cornrue Bakery', 'New Rd, The Demesne, Westport, Co. Mayo, Ireland', '뉴 로드의 빵집. 오후 일찍 닫습니다.', 'Bakery on New Road; closes early afternoon.'),
  place('westport-bakery-2', 'westport', 'bakery', 'Curry\'s Cottage Home Bakery & Tea Room', 'James St, Westport, Co. Mayo, Ireland', '제임스 스트리트의 빵집 겸 찻집.', 'Home bakery and tea room on James Street.'),

  // —— drogheda: restaurants, bakeries and cafés (2026-11-27) ——
  place('drogheda-fine_dining-1', 'drogheda', 'fine_dining', 'El Grito Drogheda', '3 Meat Market Lane, Drogheda, Ireland', '멕시코 요리 식당. 구글 지도 평점 4.8(리뷰 400개).', 'Mexican restaurant. Rated 4.8 on Google Maps (400 reviews).'),
  place('drogheda-fine_dining-2', 'drogheda', 'fine_dining', 'Fujiyama Drogheda Town Centre', 'Drogheda, Ireland', '일본 요리 레스토랑. 구글 지도 평점 4.8(리뷰 992개).', 'Japanese restaurant. Rated 4.8 on Google Maps (992 reviews).'),
  place('drogheda-fine_dining-3', 'drogheda', 'fine_dining', 'Song & Jenn\'s Kitchen', '1-2 Cord Rd, Drogheda, Ireland', '한식당. 구글 지도 평점 4.5(리뷰 373개).', 'Korean restaurant. Rated 4.5 on Google Maps (373 reviews).'),
  place('drogheda-fine_dining-4', 'drogheda', 'fine_dining', 'D\'Vine Bistro & Tapas Bar', 'Distillery House, Dyer St, Drogheda, Ireland', '타파스 바. 구글 지도 평점 4.5(리뷰 515개).', 'Tapas bar. Rated 4.5 on Google Maps (515 reviews).'),
  place('drogheda-fine_dining-5', 'drogheda', 'fine_dining', 'Antica Toscana', '32/33 Shop St, Drogheda, Ireland', '이탈리아 요리 레스토랑. 구글 지도 평점 4.5(리뷰 634개).', 'Italian restaurant. Rated 4.5 on Google Maps (634 reviews).'),
  place('drogheda-bakery-1', 'drogheda', 'bakery', 'Buns Bakery Coffee & Cake', '10 Beechgrove Terrace, Drogheda, Ireland', '빵집. 구글 지도 평점 4.7(리뷰 189개).', 'Bakery. Rated 4.7 on Google Maps (189 reviews).'),
  place('drogheda-bakery-2', 'drogheda', 'bakery', 'McCloskey\'s Bakery Shop', '63 Trinity St, Drogheda, Ireland', '빵집. 구글 지도 평점 4.6(리뷰 283개).', 'Bakery. Rated 4.6 on Google Maps (283 reviews).'),
  place('drogheda-cafe-1', 'drogheda', 'cafe', 'Sagscoffee', 'Rathmullan Rd, Drogheda, Ireland', '카페. 구글 지도 평점 4.9(리뷰 269개).', 'Café. Rated 4.9 on Google Maps (269 reviews).'),
  place('drogheda-cafe-2', 'drogheda', 'cafe', 'Ariosa Cafe', '1 St Laurence St, Drogheda, Ireland', '카페. 구글 지도 평점 4.8(리뷰 355개).', 'Café. Rated 4.8 on Google Maps (355 reviews).'),
  place('drogheda-cafe-3', 'drogheda', 'cafe', 'Evalynn Coffee', 'Bryanstown Centre, Drogheda, Ireland', '카페. 구글 지도 평점 4.7(리뷰 297개).', 'Café. Rated 4.7 on Google Maps (297 reviews).'),
  place('drogheda-cafe-4', 'drogheda', 'cafe', 'Five Good Things Cafe', '36 St Laurence St, Drogheda, Ireland', '카페. 구글 지도 평점 4.5(리뷰 492개).', 'Café. Rated 4.5 on Google Maps (492 reviews).'),

  // —— wicklow: restaurants, bakeries and cafés (2026-11-27) ——
  place('wicklow-fine_dining-1', 'wicklow', 'fine_dining', 'Wicklow Heather Restaurant', 'Glendalough Road, Laragh, Ireland', '래러에 있는 아일랜드식 펍. 구글 지도 평점 4.6(리뷰 5404개).', 'Irish pub in Laragh. Rated 4.6 on Google Maps (5404 reviews).'),
  place('wicklow-cafe-1', 'wicklow', 'cafe', 'St. Kevin\'s Kitchen', 'R757, Glendalough, Laragh, Ireland', '카페. 구글 지도 평점 4.7(리뷰 120개).', 'Café. Rated 4.7 on Google Maps (120 reviews).'),
  place('wicklow-cafe-2', 'wicklow', 'cafe', 'Sugar Mountain', 'R755, Laragh, Ireland', '래러에 있는 카페. 구글 지도 평점 4.4(리뷰 149개).', 'Café in Laragh. Rated 4.4 on Google Maps (149 reviews).'),

  // —— wexford: restaurants, bakeries and cafés (2026-11-27) ——
  place('wexford-fine_dining-1', 'wexford', 'fine_dining', 'The Old Granary Restaurant', '10 Westgate, Wexford, Ireland', '아일랜드식 펍. 구글 지도 평점 4.7(리뷰 705개).', 'Irish pub. Rated 4.7 on Google Maps (705 reviews).'),
  place('wexford-fine_dining-2', 'wexford', 'fine_dining', 'Nori', '6 Anne St, Wexford, Ireland', '스시 레스토랑. 구글 지도 평점 4.7(리뷰 407개).', 'Sushi restaurant. Rated 4.7 on Google Maps (407 reviews).'),
  place('wexford-fine_dining-3', 'wexford', 'fine_dining', 'La Côte Seafood Restaurant', 'Church Ln, Wexford, Ireland', '해산물 레스토랑. 구글 지도 평점 4.7(리뷰 517개).', 'Seafood restaurant. Rated 4.7 on Google Maps (517 reviews).'),
  place('wexford-fine_dining-4', 'wexford', 'fine_dining', 'La Vista Café & Restaurant', 'High St, Wexford, Ireland', '레스토랑. 구글 지도 평점 4.7(리뷰 126개).', 'Restaurant. Rated 4.7 on Google Maps (126 reviews).'),
  place('wexford-fine_dining-5', 'wexford', 'fine_dining', 'Jasper\'s Restaurant', 'Monck St, Wexford, Ireland', '현대 요리 레스토랑. 구글 지도 평점 4.6(리뷰 361개).', 'Modern cuisine restaurant. Rated 4.6 on Google Maps (361 reviews).'),
  place('wexford-cafe-1', 'wexford', 'cafe', 'Wexford Coffee Roasters', 'Trimmers Ln W, Wexford, Ireland', '직접 원두를 볶는 커피숍. 구글 지도 평점 4.8(리뷰 126개).', 'Coffee roastery café. Rated 4.8 on Google Maps (126 reviews).'),
  place('wexford-cafe-2', 'wexford', 'cafe', 'The Trough', 'Crescent Quay, Wexford, Ireland', '카페. 구글 지도 평점 4.6(리뷰 552개).', 'Café. Rated 4.6 on Google Maps (552 reviews).'),
  place('wexford-cafe-3', 'wexford', 'cafe', 'Joanne\'s Cafe', 'Cornmarket Centre, N Main St, Wexford, Ireland', '카페. 구글 지도 평점 4.4(리뷰 592개).', 'Café. Rated 4.4 on Google Maps (592 reviews).'),

  // —— athlone: restaurants, bakeries and cafés (2026-11-27) ——
  place('athlone-fine_dining-1', 'athlone', 'fine_dining', 'Thyme Restaurant', 'Custume Pl, Athlone, Co. Westmeath, Ireland', '아일랜드식 펍. 미쉐린 빕 구르망. 구글 지도 평점 4.8(리뷰 760개).', 'Irish pub. MICHELIN Bib Gourmand. Rated 4.8 on Google Maps (760 reviews).', { michelin: 'bib' }),
  place('athlone-fine_dining-2', 'athlone', 'fine_dining', '1810 Steakhouse', 'Pearse Court, Pearse St, Athlone, Ireland', '스테이크 하우스. 구글 지도 평점 4.8(리뷰 461개).', 'Steakhouse. Rated 4.8 on Google Maps (461 reviews).'),
  place('athlone-fine_dining-3', 'athlone', 'fine_dining', 'Bacchus Restaurant', 'Custume Pier, Custume Pl, Athlone, Ireland', '현대 요리 레스토랑. 구글 지도 평점 4.6(리뷰 855개).', 'Modern cuisine restaurant. Rated 4.6 on Google Maps (855 reviews).'),
  place('athlone-fine_dining-4', 'athlone', 'fine_dining', 'Il Colosseo', '6 Northgate St, Athlone, Ireland', '이탈리아 요리 레스토랑. 구글 지도 평점 4.6(리뷰 1649개).', 'Italian restaurant. Rated 4.6 on Google Maps (1649 reviews).', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Il%20Colosseo%20Athlone&query_place_id=ChIJf_jLPwFJXEgRWjNhVD6UAHo' }),
  place('athlone-fine_dining-5', 'athlone', 'fine_dining', 'Kin Khao Thai', 'Abbey Ln, Athlone, Ireland', '태국 요리 레스토랑. 구글 지도 평점 4.6(리뷰 951개).', 'Thai restaurant. Rated 4.6 on Google Maps (951 reviews).'),
  place('athlone-bakery-1', 'athlone', 'bakery', 'Magico', 'Aherlow Court, Brideswell Street, Athlone, Ireland', '과자점. 구글 지도 평점 4.7(리뷰 221개).', 'Pastry shop. Rated 4.7 on Google Maps (221 reviews).'),
  place('athlone-bakery-2', 'athlone', 'bakery', 'The Wandering Elk', 'Athlone, Ireland', '케이크 가게. 구글 지도 평점 4.6(리뷰 126개).', 'Cake shop. Rated 4.6 on Google Maps (126 reviews).'),
  place('athlone-bakery-3', 'athlone', 'bakery', 'Quigleys Cafe, Bakery & Deli', 'Athlone Town Centre, Ireland', '빵집. 구글 지도 평점 4.3(리뷰 126개).', 'Bakery. Rated 4.3 on Google Maps (126 reviews).'),
  place('athlone-cafe-1', 'athlone', 'cafe', 'The Good Cafe', 'Dublin Rd, Athlone, Ireland', '카페. 구글 지도 평점 4.6(리뷰 155개).', 'Café. Rated 4.6 on Google Maps (155 reviews).'),
  place('athlone-cafe-2', 'athlone', 'cafe', 'Garrison Coffee Co Athlone', '37 Church St, Athlone, Ireland', '카페. 구글 지도 평점 4.6(리뷰 111개).', 'Café. Rated 4.6 on Google Maps (111 reviews).'),

  // —— waterford: restaurants, bakeries and cafés (2026-11-27) ——
  place('waterford-fine_dining-1', 'waterford', 'fine_dining', 'Everett\'s Restaurant', '22 High St, Waterford, X91 Y983, Ireland', '아일랜드식 펍. 미쉐린 빕 구르망. 구글 지도 평점 4.8(리뷰 415개).', 'Irish pub. MICHELIN Bib Gourmand. Rated 4.8 on Google Maps (415 reviews).', { michelin: 'bib' }),
  place('waterford-fine_dining-2', 'waterford', 'fine_dining', 'Mara', '11 O\'Connell St, Waterford, X91 F304, Ireland', '현대 요리 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.9(리뷰 218개).', 'Modern cuisine restaurant. Listed in the MICHELIN Guide. Rated 4.9 on Google Maps (218 reviews).'),
  place('waterford-fine_dining-3', 'waterford', 'fine_dining', 'Momo Restaurant', '47 Patrick St, Waterford, Ireland', '레스토랑. 구글 지도 평점 4.8(리뷰 1455개).', 'Restaurant. Rated 4.8 on Google Maps (1455 reviews).'),
  place('waterford-fine_dining-4', 'waterford', 'fine_dining', 'Emiliano\'s Restaurant', '21 High St, Waterford, Ireland', '이탈리아 요리 레스토랑. 구글 지도 평점 4.8(리뷰 1379개).', 'Italian restaurant. Rated 4.8 on Google Maps (1379 reviews).'),
  place('waterford-fine_dining-5', 'waterford', 'fine_dining', 'McLeary\'s Restaurant', '122 Parade Quay, Waterford, Ireland', '아일랜드식 펍. 구글 지도 평점 4.7(리뷰 937개).', 'Irish pub. Rated 4.7 on Google Maps (937 reviews).'),
  place('waterford-bakery-1', 'waterford', 'bakery', 'Sunny South Yeast Bakery', '58 Barrack St, Waterford, Ireland', '빵집. 구글 지도 평점 5.0(리뷰 187개).', 'Bakery. Rated 5.0 on Google Maps (187 reviews).'),
  place('waterford-bakery-2', 'waterford', 'bakery', 'Seagull Bakery', '46 Patrick St, Waterford, Ireland', '빵집. 구글 지도 평점 4.8(리뷰 102개).', 'Bakery. Rated 4.8 on Google Maps (102 reviews).'),
  place('waterford-bakery-3', 'waterford', 'bakery', 'Berkana Bakery', '86 The Quay, Waterford, Ireland', '빵집. 구글 지도 평점 4.7(리뷰 363개).', 'Bakery. Rated 4.7 on Google Maps (363 reviews).'),
  place('waterford-bakery-4', 'waterford', 'bakery', 'Rob & Steve\'s Confectioners', '24 Lower Yellow Rd, Waterford, Ireland', '빵집. 구글 지도 평점 4.6(리뷰 120개).', 'Bakery. Rated 4.6 on Google Maps (120 reviews).'),
  place('waterford-cafe-1', 'waterford', 'cafe', 'Under The Clock Coffee House', '26 Catherine St, Waterford, Ireland', '카페. 구글 지도 평점 4.8(리뷰 149개).', 'Café. Rated 4.8 on Google Maps (149 reviews).'),
  place('waterford-cafe-2', 'waterford', 'cafe', 'The Rendezvous Cafe', '38 Merchants Quay, Waterford, Ireland', '카페. 구글 지도 평점 4.8(리뷰 86개).', 'Café. Rated 4.8 on Google Maps (86 reviews).'),
  place('waterford-cafe-3', 'waterford', 'cafe', 'The Olive Cafe', '24 Barronstrand St, Waterford, Ireland', '카페. 구글 지도 평점 4.7(리뷰 442개).', 'Café. Rated 4.7 on Google Maps (442 reviews).'),
  place('waterford-cafe-4', 'waterford', 'cafe', 'Teolaí Coffee', 'Beech House, Waterford, Ireland', '카페. 구글 지도 평점 4.7(리뷰 157개).', 'Café. Rated 4.7 on Google Maps (157 reviews).'),

  // —— cobh: restaurants, bakeries and cafés (2026-11-27) ——
  place('cobh-fine_dining-1', 'cobh', 'fine_dining', 'Azure Harbour Bistro', '11 West Beach, Cobh, Ireland', '해산물 레스토랑. 구글 지도 평점 4.7(리뷰 308개).', 'Seafood restaurant. Rated 4.7 on Google Maps (308 reviews).'),
  place('cobh-fine_dining-2', 'cobh', 'fine_dining', 'The Arch - Cafe & Wine Bar', '5 Casement Square, Cobh, Ireland', '와인 바 레스토랑. 구글 지도 평점 4.7(리뷰 228개).', 'Wine bar and restaurant. Rated 4.7 on Google Maps (228 reviews).'),
  place('cobh-fine_dining-3', 'cobh', 'fine_dining', 'The Rob Roy', '2-3 Pearse Square, Cobh, Ireland', '펍. 구글 지도 평점 4.7(리뷰 514개).', 'Pub. Rated 4.7 on Google Maps (514 reviews).'),
  place('cobh-fine_dining-4', 'cobh', 'fine_dining', 'The Last Drop Cobh', '17 Westbourne Pl, Cobh, Ireland', '아일랜드식 펍. 구글 지도 평점 4.6(리뷰 197개).', 'Irish pub. Rated 4.6 on Google Maps (197 reviews).'),
  place('cobh-cafe-1', 'cobh', 'cafe', 'Ellens Kitchen', 'Whartons Corner, Cobh, Ireland', '카페. 구글 지도 평점 4.8(리뷰 323개).', 'Café. Rated 4.8 on Google Maps (323 reviews).'),
  place('cobh-cafe-2', 'cobh', 'cafe', 'Seasalt Cafe and Deli Cobh', '17 Casement Square, Cobh, Ireland', '카페. 구글 지도 평점 4.7(리뷰 514개).', 'Café. Rated 4.7 on Google Maps (514 reviews).'),
  place('cobh-cafe-3', 'cobh', 'cafe', 'Coffee Cove', '15 West Beach, Cobh, Ireland', '카페. 구글 지도 평점 4.6(리뷰 313개).', 'Café. Rated 4.6 on Google Maps (313 reviews).'),
  place('cobh-cafe-4', 'cobh', 'cafe', 'Cuppacity Coffee', '3 Casement Square, Cobh, Ireland', '카페. 구글 지도 평점 4.5(리뷰 521개).', 'Café. Rated 4.5 on Google Maps (521 reviews).'),

  // —— kenmare: restaurants, bakeries and cafés (2026-11-27) ——
  place('kenmare-fine_dining-1', 'kenmare', 'fine_dining', 'Mulcahys', 'Main St, Kenmare, Co. Kerry, Ireland', '현대 요리 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.8(리뷰 494개).', 'Modern cuisine restaurant. Listed in the MICHELIN Guide. Rated 4.8 on Google Maps (494 reviews).'),
  place('kenmare-fine_dining-2', 'kenmare', 'fine_dining', 'The Falls Restaurant', 'Sheen Falls Lodge, Kenmare, Co. Kerry, V93 HR27, Ireland', '레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.6(리뷰 18개).', 'Restaurant. Listed in the MICHELIN Guide. Rated 4.6 on Google Maps (18 reviews).'),
  place('kenmare-fine_dining-3', 'kenmare', 'fine_dining', 'Landline', 'Park Hotel, Shelbourne St, Kenmare, Co. Kerry, V93 X3XY, Ireland', '현대 요리 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.6(리뷰 5개).', 'Modern cuisine restaurant. Listed in the MICHELIN Guide. Rated 4.6 on Google Maps (5 reviews).'),
  place('kenmare-fine_dining-4', 'kenmare', 'fine_dining', 'Lagom Restaurant', 'Kenmare, Ireland', '레스토랑. 구글 지도 평점 4.8(리뷰 189개).', 'Restaurant. Rated 4.8 on Google Maps (189 reviews).'),
  place('kenmare-fine_dining-5', 'kenmare', 'fine_dining', 'No. 35 Kenmare Restaurant', '35 Main St, Kenmare, Ireland', '아일랜드식 펍. 구글 지도 평점 4.7(리뷰 501개).', 'Irish pub. Rated 4.7 on Google Maps (501 reviews).'),
  place('kenmare-bakery-1', 'kenmare', 'bakery', 'Maison Gourmet', '6 Henry St, Kenmare, Ireland', '빵집. 구글 지도 평점 4.7(리뷰 852개).', 'Bakery. Rated 4.7 on Google Maps (852 reviews).'),
  place('kenmare-cafe-1', 'kenmare', 'cafe', 'Bean & Batch Kenmare', 'Killarney Rd, Kenmare, Ireland', '카페. 구글 지도 평점 4.9(리뷰 480개).', 'Café. Rated 4.9 on Google Maps (480 reviews).'),

  // —— cashel: restaurants, bakeries and cafés (2026-11-27) ——
  place('cashel-fine_dining-1', 'cashel', 'fine_dining', 'The Bishop\'s Buttery', 'Main St, Cashel, Co. Tipperary, E25 EF61, Ireland', '현대 요리 레스토랑. 미쉐린 1스타. 구글 지도 평점 4.8(리뷰 36개).', 'Modern cuisine restaurant. One MICHELIN star. Rated 4.8 on Google Maps (36 reviews).', { michelin: 'star1' }),
  place('cashel-fine_dining-2', 'cashel', 'fine_dining', 'Chez Hans', 'Moor Ln, Cashel, Co. Tipperary, Ireland', '현대 요리 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.8(리뷰 419개).', 'Modern cuisine restaurant. Listed in the MICHELIN Guide. Rated 4.8 on Google Maps (419 reviews).'),
  place('cashel-fine_dining-3', 'cashel', 'fine_dining', 'Sam\'s Table', '15 Ladyswell St, Cashel, Ireland', '레스토랑. 구글 지도 평점 4.9(리뷰 123개).', 'Restaurant. Rated 4.9 on Google Maps (123 reviews).'),
  place('cashel-fine_dining-4', 'cashel', 'fine_dining', 'Bowes & Co.', '24-25 Main St, Cashel, Ireland', '레스토랑. 구글 지도 평점 4.6(리뷰 686개).', 'Restaurant. Rated 4.6 on Google Maps (686 reviews).'),
  place('cashel-fine_dining-5', 'cashel', 'fine_dining', 'Ember & Stone Cashel', 'Chapel Lane, Cashel, Ireland', '현대 요리 레스토랑. 구글 지도 평점 4.5(리뷰 90개).', 'Modern cuisine restaurant. Rated 4.5 on Google Maps (90 reviews).'),
  place('cashel-cafe-1', 'cashel', 'cafe', 'Room4 Coffee House', '4 Main St, Cashel, Ireland', '카페. 구글 지도 평점 4.8(리뷰 673개).', 'Café. Rated 4.8 on Google Maps (673 reviews).'),
  place('cashel-cafe-2', 'cashel', 'cafe', 'Granny\'s Kitchen', '1 Rock Ln, Cashel, Ireland', '카페. 구글 지도 평점 4.7(리뷰 202개).', 'Café. Rated 4.7 on Google Maps (202 reviews).'),

  // —— inishmore: restaurants, bakeries and cafés (2026-11-27) ——
  place('inishmore-fine_dining-1', 'inishmore', 'fine_dining', 'Joe Watty\'s Pub & Seafood Bar', 'Upper Kilronan, Inis Mór, Ireland', '해산물 레스토랑. 구글 지도 평점 4.5(리뷰 2041개).', 'Seafood restaurant. Rated 4.5 on Google Maps (2041 reviews).'),
  place('inishmore-cafe-1', 'inishmore', 'cafe', 'Teach Nan Phaidi', 'Kilmurvey, Ireland', '킬머비에 있는 카페. 구글 지도 평점 4.7(리뷰 801개).', 'Café in Kilmurvey. Rated 4.7 on Google Maps (801 reviews).'),

  // —— clifden: restaurants, bakeries and cafés (2026-11-27) ——
  place('clifden-fine_dining-1', 'clifden', 'fine_dining', 'The Willow Tree Restaurant', 'Market St, Clifden, Ireland', '레스토랑. 구글 지도 평점 4.7(리뷰 242개).', 'Restaurant. Rated 4.7 on Google Maps (242 reviews).'),
  place('clifden-fine_dining-2', 'clifden', 'fine_dining', 'Marconi Restaurant Clifden', 'Main St, Clifden, Ireland', '레스토랑. 구글 지도 평점 4.7(리뷰 147개).', 'Restaurant. Rated 4.7 on Google Maps (147 reviews).'),
  place('clifden-fine_dining-3', 'clifden', 'fine_dining', 'Guys Bar Clifden', 'Main St, Clifden, Ireland', '개스트로펍. 구글 지도 평점 4.7(리뷰 1812개).', 'Gastropub. Rated 4.7 on Google Maps (1812 reviews).'),
  place('clifden-fine_dining-4', 'clifden', 'fine_dining', 'Mannion\'s Seafood Bar & Restaurant', '1 Market St, Clifden, Ireland', '해산물 레스토랑. 구글 지도 평점 4.4(리뷰 1190개).', 'Seafood restaurant. Rated 4.4 on Google Maps (1190 reviews).'),
  place('clifden-fine_dining-5', 'clifden', 'fine_dining', 'E J Kings Bar & Restaurant', 'Market Square, Clifden, Ireland', '레스토랑. 구글 지도 평점 4.3(리뷰 853개).', 'Restaurant. Rated 4.3 on Google Maps (853 reviews).'),
  place('clifden-bakery-1', 'clifden', 'bakery', 'Walsh\'s Bakery Clifden', 'Market St, Clifden, Ireland', '빵집. 구글 지도 평점 4.3(리뷰 598개).', 'Bakery. Rated 4.3 on Google Maps (598 reviews).'),

  // —— cong: restaurants, bakeries and cafés (2026-11-27) ——
  place('cong-fine_dining-1', 'cong', 'fine_dining', 'George V Dining Room', 'Ashford Castle Dr, Cong, Co. Galway, F31 CA48, Ireland', '레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.6(리뷰 27개).', 'Restaurant. Listed in the MICHELIN Guide. Rated 4.6 on Google Maps (27 reviews).'),
  place('cong-fine_dining-2', 'cong', 'fine_dining', 'Pat Cohan\'s Gastro Pub', 'Main St, Cong, Ireland', '개스트로펍. 구글 지도 평점 4.5(리뷰 658개).', 'Gastropub. Rated 4.5 on Google Maps (658 reviews).'),
  place('cong-cafe-1', 'cong', 'cafe', 'Mc Hughs of Cong', 'Abbey St, Cong, Ireland', '카페. 구글 지도 평점 4.7(리뷰 195개).', 'Café. Rated 4.7 on Google Maps (195 reviews).'),
  place('cong-cafe-2', 'cong', 'cafe', 'Puddleducks Café', 'Main St, Cong, Ireland', '카페. 구글 지도 평점 4.5(리뷰 385개).', 'Café. Rated 4.5 on Google Maps (385 reviews).'),

  // —— sligo: restaurants, bakeries and cafés (2026-11-27) ——
  place('sligo-fine_dining-1', 'sligo', 'fine_dining', 'Flipside Serious Burgers Sligo', 'Rockwood Parade, Sligo, Ireland', '햄버거 식당. 구글 지도 평점 4.8(리뷰 949개).', 'Burger restaurant. Rated 4.8 on Google Maps (949 reviews).'),
  place('sligo-fine_dining-2', 'sligo', 'fine_dining', 'Montmartre', '1 Market Yard, Sligo, Ireland', '프랑스 요리 레스토랑. 구글 지도 평점 4.7(리뷰 312개).', 'French restaurant. Rated 4.7 on Google Maps (312 reviews).'),
  place('sligo-fine_dining-3', 'sligo', 'fine_dining', 'Coach Lane Restaurant @ Donaghy\'s Bar', '2 Lord Edward St, Sligo, Ireland', '레스토랑. 구글 지도 평점 4.6(리뷰 873개).', 'Restaurant. Rated 4.6 on Google Maps (873 reviews).'),
  place('sligo-fine_dining-4', 'sligo', 'fine_dining', 'Eala Bhan', '5 Rockwood Parade, Sligo, Ireland', '아일랜드식 펍. 구글 지도 평점 4.6(리뷰 1034개).', 'Irish pub. Rated 4.6 on Google Maps (1034 reviews).'),
  place('sligo-fine_dining-5', 'sligo', 'fine_dining', 'Bia Bao', '31 Castle St, Sligo, Ireland', '아시아 요리 레스토랑. 구글 지도 평점 4.6(리뷰 981개).', 'Asian restaurant. Rated 4.6 on Google Maps (981 reviews).'),
  place('sligo-bakery-1', 'sligo', 'bakery', 'Lyons Café and Bakeshop', 'Quay St, Sligo, Ireland', '빵집. 구글 지도 평점 4.7(리뷰 818개).', 'Bakery. Rated 4.7 on Google Maps (818 reviews).'),
  place('sligo-bakery-2', 'sligo', 'bakery', 'O\'Hehirs Bakery & Cafe', 'Grattan St, Sligo, Ireland', '빵집. 구글 지도 평점 4.4(리뷰 105개).', 'Bakery. Rated 4.4 on Google Maps (105 reviews).', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=O%27Hehirs%20Bakery%20%26%20Cafe%20Sligo&query_place_id=ChIJvciKiDToXkgR6AoOp61bbuo' }),
  place('sligo-cafe-1', 'sligo', 'cafe', 'Tósta Café', 'Bridge St, Sligo, Ireland', '카페. 구글 지도 평점 4.8(리뷰 175개).', 'Café. Rated 4.8 on Google Maps (175 reviews).'),

  // —— letterkenny: restaurants, bakeries and cafés (2026-11-27) ——
  place('letterkenny-fine_dining-1', 'letterkenny', 'fine_dining', 'The Lemon Tree Restaurant', '32-34 Courtyard Shopping Centre, Lower Main Street, Letterkenny, Co. Donegal, Ireland', '아일랜드식 펍. 미쉐린 가이드 소개. 구글 지도 평점 4.8(리뷰 748개).', 'Irish pub. Listed in the MICHELIN Guide. Rated 4.8 on Google Maps (748 reviews).', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=The%20Lemon%20Tree%20Restaurant%20Letterkenny&query_place_id=ChIJjfdKCs2UX0gRldbl4vvYmVc' }),
  place('letterkenny-fine_dining-2', 'letterkenny', 'fine_dining', 'AYO', 'R940 Ramelton Rd, Letterkenny, Ireland', '아시아 요리 레스토랑. 구글 지도 평점 4.8(리뷰 220개).', 'Asian restaurant. Rated 4.8 on Google Maps (220 reviews).', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=AYO%20Letterkenny&query_place_id=ChIJPeseqOnrX0gRPgCMm7W58eI' }),
  place('letterkenny-fine_dining-3', 'letterkenny', 'fine_dining', 'No. 9 Market Square', '9 Market Square, Letterkenny, Ireland', '레스토랑. 구글 지도 평점 4.8(리뷰 92개).', 'Restaurant. Rated 4.8 on Google Maps (92 reviews).'),
  place('letterkenny-fine_dining-4', 'letterkenny', 'fine_dining', 'Italian Nook', 'Riverside Retail Park, Neil T Blaney Rd, Letterkenny, Ireland', '이탈리아 요리 레스토랑. 구글 지도 평점 4.7(리뷰 170개).', 'Italian restaurant. Rated 4.7 on Google Maps (170 reviews).'),
  place('letterkenny-fine_dining-5', 'letterkenny', 'fine_dining', 'Yellow Pepper', '36 Lower Main St, Letterkenny, Ireland', '레스토랑. 구글 지도 평점 4.6(리뷰 1643개).', 'Restaurant. Rated 4.6 on Google Maps (1643 reviews).'),
  place('letterkenny-bakery-1', 'letterkenny', 'bakery', 'O\'Hehirs Bakery & Cafe Shop', 'Upper Main St, Letterkenny, Ireland', '빵집. 구글 지도 평점 4.3(리뷰 186개).', 'Bakery. Rated 4.3 on Google Maps (186 reviews).'),
  place('letterkenny-cafe-1', 'letterkenny', 'cafe', 'Bloem Coffee', 'Letterkenny Retail Park, Paddy Harte Rd, Ireland', '카페. 구글 지도 평점 4.7(리뷰 91개).', 'Café. Rated 4.7 on Google Maps (91 reviews).'),

  // —— donegal: restaurants, bakeries and cafés (2026-11-27) ——
  place('donegal-fine_dining-1', 'donegal', 'fine_dining', 'Blueberry Tea Room and Restaurant', 'Castle St, Donegal, Ireland', '레스토랑. 구글 지도 평점 4.8(리뷰 884개).', 'Restaurant. Rated 4.8 on Google Maps (884 reviews).'),
  place('donegal-fine_dining-2', 'donegal', 'fine_dining', 'Quay West Restaurant', 'Quay St, Donegal, Ireland', '레스토랑. 구글 지도 평점 4.7(리뷰 431개).', 'Restaurant. Rated 4.7 on Google Maps (431 reviews).'),
  place('donegal-fine_dining-3', 'donegal', 'fine_dining', 'Old Stone', 'Donegal Carpark, Ireland', '레스토랑. 구글 지도 평점 4.7(리뷰 385개).', 'Restaurant. Rated 4.7 on Google Maps (385 reviews).'),
  place('donegal-fine_dining-4', 'donegal', 'fine_dining', 'The Harbour Restaurant & Bar', 'Quay St, Donegal, Ireland', '레스토랑. 구글 지도 평점 4.6(리뷰 668개).', 'Restaurant. Rated 4.6 on Google Maps (668 reviews).'),
  place('donegal-fine_dining-5', 'donegal', 'fine_dining', 'Olde Castle Seafood Bar', 'Castle St, Donegal, Ireland', '해산물 레스토랑. 구글 지도 평점 4.4(리뷰 1967개).', 'Seafood restaurant. Rated 4.4 on Google Maps (1967 reviews).'),
  place('donegal-bakery-1', 'donegal', 'bakery', 'Aroma Coffee Shop & Mini Bakery', 'Donegal, Ireland', '빵집. 구글 지도 평점 4.7(리뷰 214개).', 'Bakery. Rated 4.7 on Google Maps (214 reviews).'),

  // —— killybegs: restaurants, bakeries and cafés (2026-11-27) ——
  place('killybegs-fine_dining-1', 'killybegs', 'fine_dining', 'Killybegs Seafood Shack', 'Main St, Killybegs, Ireland', '해산물 레스토랑. 구글 지도 평점 4.7(리뷰 1255개).', 'Seafood restaurant. Rated 4.7 on Google Maps (1255 reviews).'),
  place('killybegs-fine_dining-2', 'killybegs', 'fine_dining', 'Andersons Boathouse Restaurant', 'Main St, Killybegs, Ireland', '해산물 레스토랑. 구글 지도 평점 4.7(리뷰 404개).', 'Seafood restaurant. Rated 4.7 on Google Maps (404 reviews).'),
  place('killybegs-fine_dining-3', 'killybegs', 'fine_dining', 'The Marina Cafe', 'Shore Rd, Killybegs, Ireland', '해산물 레스토랑. 구글 지도 평점 4.6(리뷰 408개).', 'Seafood restaurant. Rated 4.6 on Google Maps (408 reviews).'),
  place('killybegs-cafe-1', 'killybegs', 'cafe', 'Mrs B\'s Coffee House', 'Main St, Killybegs, Ireland', '카페. 구글 지도 평점 4.8(리뷰 483개).', 'Café. Rated 4.8 on Google Maps (483 reviews).'),
  place('killybegs-cafe-2', 'killybegs', 'cafe', 'Ahoy Cafe', 'Shore Rd, Killybegs, Ireland', '카페. 구글 지도 평점 4.7(리뷰 592개).', 'Café. Rated 4.7 on Google Maps (592 reviews).'),
  place('killybegs-cafe-3', 'killybegs', 'cafe', 'Melly\'s Cafe', 'Main St, Killybegs, Ireland', '카페. 구글 지도 평점 4.5(리뷰 261개).', 'Café. Rated 4.5 on Google Maps (261 reviews).'),

  // —— inishowen: restaurants, bakeries and cafés (2026-11-27) ——
  place('inishowen-fine_dining-1', 'inishowen', 'fine_dining', 'Diamond Cafe', 'Carndonagh, Ireland', '레스토랑. 구글 지도 평점 4.9(리뷰 188개).', 'Restaurant. Rated 4.9 on Google Maps (188 reviews).', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Diamond%20Cafe%20Carndonagh&query_place_id=ChIJBSvY21EBYEgRvd1qSEEbGR0' }),
  place('inishowen-fine_dining-2', 'inishowen', 'fine_dining', 'Mc Cleans Malin', 'Malin, Ireland', '말린에 있는 레스토랑. 구글 지도 평점 4.8(리뷰 100개).', 'Restaurant in Malin. Rated 4.8 on Google Maps (100 reviews).'),
  place('inishowen-fine_dining-3', 'inishowen', 'fine_dining', 'The Butterbean Restaurant', 'Carndonagh, Ireland', '레스토랑. 구글 지도 평점 4.6(리뷰 534개).', 'Restaurant. Rated 4.6 on Google Maps (534 reviews).', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=The%20Butterbean%20Restaurant%20Carndonagh&query_place_id=ChIJB25W9LYBYEgRORZIDm3MX3k' }),
  place('inishowen-cafe-1', 'inishowen', 'cafe', 'Corner Coffee', 'Station House, Carndonagh, Ireland', '카페. 구글 지도 평점 4.9(리뷰 112개).', 'Café. Rated 4.9 on Google Maps (112 reviews).'),
  place('inishowen-cafe-2', 'inishowen', 'cafe', 'Nancy\'s Barn Ballyliffin', 'Main St, Ballyliffin, Ireland', '밸리리핀에 있는 카페. 구글 지도 평점 4.7(리뷰 1372개).', 'Café in Ballyliffin. Rated 4.7 on Google Maps (1372 reviews).', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Nancy%27s%20Barn%20Ballyliffin&query_place_id=ChIJAfgI8nBV9UgRPKxejpB510M' }),
  place('inishowen-cafe-3', 'inishowen', 'cafe', 'Caffe Banba Coffee Van', 'Banba\'s Crown, Malin Head, Ireland', '말린 헤드에 있는 카페. 구글 지도 평점 4.7(리뷰 100개).', 'Café in Malin Head. Rated 4.7 on Google Maps (100 reviews).'),
  place('inishowen-cafe-4', 'inishowen', 'cafe', 'Caffe Banba Carndonagh', 'Malin St, Carndonagh, Ireland', '카페. 구글 지도 평점 4.6(리뷰 251개).', 'Café. Rated 4.6 on Google Maps (251 reviews).'),
]
