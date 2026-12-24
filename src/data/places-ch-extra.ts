import { place } from './placeFactory'
import type { Place } from '../types'

export const placesCHExtra: Place[] = [
  // —— zurich ——
  place('zurich-fine_dining-1', 'zurich', 'fine_dining', 'Restaurant Bindella', 'In Gassen 6, 8001 Zurich, Switzerland', '구시가지 장크트 페터 교회 근처의 베네치아식 이탈리안 레스토랑. 대리석 바 자리가 있습니다.', 'Venetian-style Italian restaurant near St. Peter’s church in the old town, with seats at a marble bar.'),
  place('zurich-fine_dining-2', 'zurich', 'fine_dining', 'Kronenhalle', 'Rämistrasse 4, 8001 Zurich, Switzerland', '1924년부터 이어온 레스토랑. 샤갈·피카소·미로 등의 작품이 걸려 있고 송아지 요리와 뢰스티가 대표 메뉴입니다. 미쉐린 가이드 선정.', 'Restaurant open since 1924, hung with works by Chagall, Picasso and Miró; known for veal with rösti. Listed in the Michelin Guide.', { image: '/places/zurich-fine_dining-2.jpg' }),
  place('zurich-fine_dining-4', 'zurich', 'fine_dining', 'Zeughauskeller', 'Bahnhofstrasse 28a, 8001 Zurich, Switzerland', '1487년 건물의 비어홀. 소시지 요리와 슈니첼·취리히식 송아지 요리(게슈네첼테스)를 냅니다.', 'Beer hall in a building from 1487, serving sausages, schnitzel and Zürcher Geschnetzeltes.', { image: '/places/zurich-fine_dining-4.jpg' }),
  place('zurich-fine_dining-5', 'zurich', 'fine_dining', 'Haus Hiltl', 'Sihlstrasse 28, 8001 Zurich, Switzerland', '1898년부터 채식 요리를 낸 레스토랑. 기네스 세계기록이 인정한 가장 오래된 채식 레스토랑이며 100가지 넘는 뷔페가 있습니다.', 'Vegetarian restaurant since 1898, recognised by Guinness World Records as the oldest in the world, with a buffet of over 100 dishes.', { image: '/places/zurich-fine_dining-5.jpg' }),
  place('zurich-bakery-1', 'zurich', 'bakery', 'Confiserie Sprüngli', 'Bahnhofstrasse 21, 8001 Zürich', '1859년 파라데플라츠에 문을 연 스프륑글리 본점. 초콜릿·룩셈부르겔리 매장과 카페가 있습니다.', 'Sprüngli flagship on Paradeplatz since 1859, with its chocolate and Luxemburgerli shop and a café.', { image: '/places/zurich-bakery-1.jpg' }),
  place('zurich-bakery-2', 'zurich', 'bakery', 'Confiseur Bachmann', 'Bahnhofstrasse 89, 8001 Zürich', '루체른 제과점 바흐만의 취리히 매장. 1층은 빵·과자, 2층엔 초콜릿 뷔페가 있습니다.', 'Zurich store of the Lucerne confectioner Bachmann, with breads and pastries downstairs and a chocolate buffet upstairs.'),
  place('zurich-bakery-3', 'zurich', 'bakery', 'St. Jakob Beck im Viadukt', 'Im Viadukt 42, 8005 Zürich', '임 비아둑트 시장 안의 빵집. 장애인의 일자리를 만드는 장크트 야코프 재단이 운영합니다. 일요일은 쉽니다.', 'Bakery in the Im Viadukt market hall, run by the St. Jakob Foundation, a social enterprise employing people with disabilities; closed Sundays.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=St.%20Jakob%20Beck%20%26%20Kafi%20Viadukt&query_place_id=ChIJzVL4KhUKkEcRgHEWX_knfAs' }),
  place('zurich-bakery-5', 'zurich', 'bakery', 'John Baker', 'Bahnhofstrasse 9, 8001 Zürich', '지역 유기농 재료로 매장에서 직접 굽는 빵집. 반죽을 오래 발효합니다. 일요일은 쉽니다.', 'Bakery baking on site with regional organic ingredients and long-fermented dough; closed Sundays.'),
  place('zurich-cafe-1', 'zurich', 'cafe', 'Café & Conditorei 1842', 'Napfgasse 4, 8001 Zürich', '1842년부터 니더도르프에서 이어온 카페 겸 제과점(옛 이름 쇼버). 핫초콜릿과 케이크가 알려져 있습니다.', 'Café and confectioner in the Niederdorf since 1842 (formerly Schober), known for hot chocolate and cakes.', { image: '/places/zurich-cafe-1.jpg' }),
  place('zurich-cafe-2', 'zurich', 'cafe', 'Milchbar', 'Kappelergasse 16, 8001 Zurich, Switzerland', '파라데플라츠 근처의 커피 바 겸 델리. 여러 추출 방식의 스페셜티 커피와 브런치를 냅니다.', 'Coffee bar and deli near Paradeplatz with specialty coffee in several brew methods and brunch.'),
  place('zurich-cafe-5', 'zurich', 'cafe', 'MAME', 'Josefstrasse 160, 8005 Zürich', '월드 브루어스컵 우승 바리스타가 공동 운영하는 크라이스 5의 스페셜티 커피숍. 맛 성향별로 원두를 고를 수 있습니다.', 'Kreis 5 specialty coffee shop co-run by a World Brewers Cup champion, with beans chosen by flavour profile.'),
  place('zurich-korean-1', 'zurich', 'korean', 'Akaraka', 'Bäckerstrasse 30, 8004 Zürich', '크라이스 4의 한식당. 만두·김치·쌈·짜장면 등을 내며 일요일은 쉽니다.', 'Korean restaurant in Kreis 4 serving mandu, kimchi, ssam and jjajangmyeon; closed Sundays.'),
  place('zurich-korean-2', 'zurich', 'korean', 'Haru Korean BBQ', 'Stüssihofstatt 15, 8001 Zürich', '구시가지 슈튀시호프슈타트의 한국식 바비큐 식당. 프라이드치킨·비빔밥도 있습니다.', 'Korean barbecue in the old town on Stüssihofstatt, also serving fried chicken and bibimbap.'),
  place('zurich-korean-3', 'zurich', 'korean', 'Restaurant Shilla', 'Klingenstrasse 34, 8005 Zürich', '크라이스 5의 한국식 바비큐 식당. 테이블에서 고기를 구워 주고 일요일은 쉽니다.', 'Korean barbecue in Kreis 5 with tableside grilling; closed Sundays.'),
  place('zurich-korean-4', 'zurich', 'korean', 'Miss Miu Europaallee', 'Europaallee 48, 8004 Zürich', '취리히 중앙역 근처 유로파알레의 한식·범아시아 레스토랑. 불고기·비빔밥·만두를 내고 테라스가 있습니다.', 'Korean and pan-Asian restaurant on the Europaallee near the main station, serving bulgogi, bibimbap and mandu, with a terrace.'),
  place('zurich-korean-5', 'zurich', 'korean', 'Misoga', 'Drahtzugstrasse 5, 8008 Zürich', '히르슬란덴 지구 헤기바흐플라츠 근처의 한식당. 비빔밥·불고기·족발·김치찌개 등 가정식을 냅니다.', 'Korean home-cooking restaurant near Hegibachplatz in Hirslanden, serving bibimbap, bulgogi, jokbal and kimchi jjigae.'),

  // —— geneva ——
  place('geneva-fine_dining-1', 'geneva', 'fine_dining', 'Domaine de Chateauvieux', 'Chemin de Châteauvieux 16, 1242 Satigny', '제네바 근교 사티니 포도밭 속 미쉐린 1스타 레스토랑.', 'One-Michelin-star restaurant among the Satigny vineyards outside Geneva.', { michelin: 'star1' }),
  place('geneva-fine_dining-2', 'geneva', 'fine_dining', 'Restaurant Les Armures', 'Rue du Puits-Saint-Pierre 1, 1204 Genève', '구시가지 같은 이름 호텔의 레스토랑. 퐁뒤·라클레트·호수 농어 요리를 냅니다.', 'Old-town restaurant of the hotel of the same name, serving fondue, raclette and lake perch.', { image: '/places/geneva-fine_dining-2.jpg' }),
  place('geneva-fine_dining-3', 'geneva', 'fine_dining', 'Auberge de Savièse', 'Rue des Pâquis 20, 1201 Genève', '파키 지구의 스위스 요리 식당. 라클레트와 여러 종류의 퐁뒤 등 발레·그뤼에르 요리를 냅니다.', 'Swiss restaurant in the Pâquis serving raclette, several kinds of fondue and other Valais and Gruyère dishes.'),
  place('geneva-fine_dining-4', 'geneva', 'fine_dining', 'Brasserie Lipp', 'Rue de la Confédération 8, 1204 Genève', '콩페데라시옹 상가 안의 프랑스식 브라스리. 해산물 요리가 많습니다.', 'French brasserie in the Confédération Centre with a strong seafood list.'),
  place('geneva-fine_dining-5', 'geneva', 'fine_dining', 'Café du Soleil', 'Place du Petit-Saconnex 6, 1209 Genève', '프티사코네 교회 맞은편의 스위스 요리 식당. 퐁뒤 등 치즈 요리를 냅니다.', 'Swiss restaurant opposite the Petit-Saconnex church, known for fondue and other cheese dishes.'),
  place('geneva-fine_dining-6', 'geneva', 'fine_dining', 'Holy Cow! Gourmet Burger Company (Cornavin)', 'Place Cornavin 22, 1201 Genève', '스위스산 소고기와 감자튀김을 쓰는 스위스 수제 버거 체인. 코르나뱅역 앞 지점으로 매일 11:00~23:00에 엽니다.', 'Swiss gourmet-burger chain using Swiss beef and fries; this branch faces Cornavin station and opens daily 11:00–23:00.', { image: '/places/geneva-fine_dining-6.jpg' }),
  place('geneva-korean-1', 'geneva', 'korean', 'BAP Urban Korean Food', 'Rue de Coutance 25, 1201 Genève', '불고기·만두·비빔밥·잡채를 내는 한식당. 김치 등 반찬을 직접 만듭니다.', 'Korean restaurant serving bulgogi, mandu, bibimbap and japchae, with house-made banchan.'),
  place('geneva-korean-3', 'geneva', 'korean', 'Seoul', 'Rue de Zurich 17, Genève', '파키 지구의 한식당. 테이블 그릴 바비큐와 만두·불고기·떡볶이를 냅니다.', 'Korean restaurant in the Pâquis with table-grill barbecue, dumplings, bulgogi and tteokbokki.'),
  place('geneva-bakery-1', 'geneva', 'bakery', 'Sawerdō', 'Bd James-Fazy 10 bis, 1201 Genève', '사워도우 빵만 굽는 베이커리 카페. 브런치와 가벼운 식사도 있습니다.', 'Sourdough-only bakery café, also serving brunch and small plates.'),
  place('geneva-bakery-2', 'geneva', 'bakery', 'Pierre et Jean', 'Rue des Bains 65, 1205 Genève', '스위스 베이커리 트로피를 받은 제빵사들의 빵집. 올리브 빵·무화과 호두 빵이 알려져 있습니다.', 'Bakery run by Swiss Bakery Trophy-winning bakers, known for olive bread and fig-walnut bread.'),
  place('geneva-bakery-4', 'geneva', 'bakery', 'La Boulangerie Des Grottes', 'Rue des Grottes 5, 1201 Genève', '코르나뱅역 뒤 그로트 지구의 빵집. 샌드위치와 퀸아만이 있습니다.', 'Bakery in the Grottes district behind Cornavin station, with sandwiches and kouign-amann.'),
  place('geneva-cafe-2', 'geneva', 'cafe', 'Café Calico', 'Rue Rousseau 15, 1201 Genève', '테이크아웃 위주의 작은 스페셜티 커피숍.', 'Small, mostly takeaway specialty coffee shop.'),
  place('geneva-cafe-3', 'geneva', 'cafe', 'The Barista Lab', 'Boulevard de Saint-Georges 8, 1205 Genève', '정시옹 지구의 스페셜티 커피숍 겸 브런치 카페.', 'Specialty coffee and brunch café in the Jonction district.'),
  place('geneva-cafe-4', 'geneva', 'cafe', 'Coffee UP', 'Boulevard James-Fazy 14, 1201 Genève', '코르나뱅역 근처, 시계를 주제로 꾸민 스페셜티 커피숍. 목요일은 쉽니다.', 'Watch-themed specialty coffee shop near Cornavin station; closed Thursdays.'),

  // —— bern ——
  place('bern-fine_dining-1', 'bern', 'fine_dining', 'Kornhauskeller', 'Kornhausplatz 18, 3011 Bern', '옛 곡물창고 지하의 둥근 천장 홀 레스토랑. 이탈리아·지중해 요리와 스위스·베른 요리를 냅니다.', 'Restaurant in the vaulted cellar of a former granary, serving Italian-Mediterranean dishes alongside Swiss and Bernese classics.', { image: '/places/bern-fine_dining-1.jpg' }),
  place('bern-fine_dining-2', 'bern', 'fine_dining', 'Restaurant Harmonie', 'Hotelgasse 3, 3011 Bern', '치트글로게 근처 구시가지의 오래된 전통 식당. 치즈 퐁뒤와 스위스 가정식을 냅니다. 일요일은 쉽니다.', 'Long-established old-town restaurant near the Zytglogge, serving cheese fondue and Swiss home cooking; closed Sundays.'),
  place('bern-fine_dining-3', 'bern', 'fine_dining', 'Altes Tramdepot', 'Grosser Muristalden 6, 3006 Bern', '곰 공원(베렌그라벤) 옆 옛 전차 차고의 브루어리 레스토랑. 홀 한가운데서 맥주를 빚습니다.', 'Brewery restaurant in a former tram depot next to the Bear Park, brewing its beer in the middle of the dining room.', { image: '/places/bern-fine_dining-3.jpg' }),
  place('bern-fine_dining-4', 'bern', 'fine_dining', 'Restaurant Le Lötschberg', 'Zeughausgasse 16, 3011 Bern', '스위스 프랑스어권 와인 200종 이상과 퐁뒤·라클레트·뢰스티를 내는 레스토랑.', 'Restaurant with 200-plus Romandy wines, serving fondue, raclette and rösti.'),
  place('bern-fine_dining-5', 'bern', 'fine_dining', 'Klösterli Weincafe', 'Klösterlistutz 16, 3013 Bern', '곰 공원 근처 문화재 건물의 와인 카페. 와인 약 120종(잔 와인 20종)과 계절 요리를 냅니다.', 'Wine café in a heritage building near the Bear Park, with about 120 wines (20 by the glass) and seasonal dishes.'),
  place('bern-bakery-1', 'bern', 'bakery', 'Bread à Porter', 'Münstergasse 74, 3011 Bern, Switzerland', '구시가지 뮌스터가세 아케이드 아래의 사워도우 베이커리. 빵 빚는 모습을 볼 수 있습니다.', 'Sourdough bakery under the Münstergasse arcades in the old town, with an open bakehouse.'),
  place('bern-bakery-2', 'bern', 'bakery', 'Storchenbäckerei Keller', 'Schauplatzgasse 29, 3011 Bern', '구시가지 샤우플라츠가세의 제과점. 일요일은 쉽니다.', 'Bakery and confectioner on Schauplatzgasse in the old town; closed Sundays.'),
  place('bern-bakery-3', 'bern', 'bakery', 'Äss-Bar Bern', 'Marktgasse 19, 3011 Bern', '전날 남은 빵을 저렴하게 판매하는 푸드로스 방지 베이커리.', 'Anti-food-waste bakery selling day-old bread at low prices.'),
  place('bern-bakery-4', 'bern', 'bakery', 'Bakery Bakery Länggasse', 'Falkenplatz 9, 3012 Bern', '랭가세의 비건 베이커리 카페. 빵·페이스트리 모두 식물성으로 만듭니다.', 'All-vegan bakery café in Länggasse.'),
  place('bern-cafe-1', 'bern', 'cafe', 'Bohnenblust', 'Moserstrasse 50, 3014 Bern', '브라이텐라인 지구의 빵집 겸 카페. 커피와 크루아상·샌드위치를 냅니다. 일요일은 쉽니다.', 'Bakery café in Breitenrain serving coffee, croissants and sandwiches; closed Sundays.'),
  place('bern-cafe-3', 'bern', 'cafe', 'Friend or Foe Specialty Coffee Market', 'Marktgasse, 3011 Bern (basement)', '마르크트가세 지하의 멀티 로스터 스페셜티 커피숍(2024년 개업).', 'Multi-roaster specialty coffee shop in a Marktgasse basement, opened 2024.'),
  place('bern-cafe-4', 'bern', 'cafe', 'RÖSTEREI', 'Güterstrasse, 3008 Bern, Switzerland', '원두를 매장에서 볶는 커피 바 겸 로스터리. 점심 메뉴와 토요일 아침 식사가 있습니다.', 'Coffee bar with an on-site micro-roastery, serving lunch and a Saturday breakfast.'),
  place('bern-korean-2', 'bern', 'korean', 'Arirang', 'Hirschengraben 11, 3011 Bern', '시내 중심의 한식당. 비빔밥·불고기·카레 치킨 등을 냅니다.', 'Central Korean restaurant serving bibimbap, bulgogi and curry chicken.'),
  place('bern-korean-3', 'bern', 'korean', 'Chu Garden', 'Seftigenstrasse 47, 3007 Bern', '테이블에 숯불 그릴이 있는 한국식 바비큐 식당. 딤섬 등 다른 아시아 요리도 있습니다. 화요일은 쉽니다.', 'Korean barbecue with charcoal grills built into the tables, plus other Asian dishes such as dim sum; closed Tuesdays.'),
  place('bern-korean-4', 'bern', 'korean', 'Namsan Restaurant', 'Lorrainestrasse 32, 3013 Bern', '로렌 지구의 한식당. 불고기·비빔밥·만두를 내며 대부분 채식으로도 주문할 수 있습니다.', 'Korean restaurant in the Lorraine district serving bulgogi, bibimbap and mandu, most also available vegetarian.'),

  // —— lucerne ——
  place('lucerne-fine_dining-1', 'lucerne', 'fine_dining', 'Zunfthausrestaurant Pfistern', 'Kornmarkt 4, 6004 Luzern', '1578년부터 이어온 길드하우스 레스토랑. 카펠교가 보이며 계절 요리와 여러 종류의 치즈 퐁뒤를 냅니다.', 'Guild-house restaurant dating to 1578 with views of the Chapel Bridge, serving seasonal dishes and many kinds of cheese fondue.'),
  place('lucerne-fine_dining-2', 'lucerne', 'fine_dining', 'Wirtshaus Galliker', 'Schützenstrasse 1, 6003 Luzern', '1856년부터 이어온 전통 선술집. 루체른식 퍼프 파이(퀴겔리파스테테)·뢰스티 등을 냅니다. 일·월요일은 쉽니다.', 'Traditional tavern dating to 1856, serving Lucerne puff-pastry pie (Chügelipastete) and rösti; closed Sundays and Mondays.'),
  place('lucerne-fine_dining-3', 'lucerne', 'fine_dining', 'Old Swiss House', 'Löwenplatz 4, 6004 Luzern', '1858년 목조 건물의 스위스·프랑스 요리 레스토랑. 송아지 에스칼로프가 대표 요리이고 일·월요일은 쉽니다.', 'Swiss-French restaurant in an 1858 half-timbered house, known for veal escalope; closed Sundays and Mondays.', { image: '/places/lucerne-fine_dining-3.jpg' }),
  place('lucerne-fine_dining-4', 'lucerne', 'fine_dining', 'Rathaus Brauerei', 'Unter der Egg 2, 6004 Luzern', '카펠교 옆 옛 시청 건물의 브루어리 레스토랑. 직접 빚은 맥주를 냅니다.', 'Brewery restaurant in the old town hall by the Chapel Bridge, serving its own beer.', { image: '/places/lucerne-fine_dining-4.jpg' }),
  place('lucerne-fine_dining-5', 'lucerne', 'fine_dining', 'Stadtkeller', 'Sternenplatz 3, 6004 Luzern', '구시가지의 레스토랑. 4~10월엔 요들·알프호른 등 스위스 민속 공연을 곁들인 식사, 겨울엔 공연장으로 운영합니다.', 'Old-town restaurant with a Swiss folklore dinner show (yodelling, alphorn) April to October; a concert venue in winter.', { image: '/places/lucerne-fine_dining-5.jpg', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Stadtkeller%20Luzern' }),
  place('lucerne-bakery-4', 'lucerne', 'bakery', 'Confiserie Bachmann', 'Schwanenplatz 7, 6004 Luzern, Switzerland', '루체른 제과점 바흐만의 슈바넨플라츠 본점. 초콜릿과 과자를 팝니다.', 'Schwanenplatz flagship of the Lucerne confectioner Bachmann, selling chocolates and pastries.'),
  place('lucerne-cafe-1', 'lucerne', 'cafe', 'Macchi', 'Pilatusstrasse 5, 6003 Luzern, Switzerland', '루체른역 근처의 빵집 카페. 천천히 발효한 빵과 수프·샌드위치·샐러드를 냅니다. 일요일은 쉽니다.', 'Bakery café near Lucerne station with slow-fermented breads, soups, sandwiches and salads; closed Sundays.'),
  place('lucerne-cafe-2', 'lucerne', 'cafe', 'Café Tacuba', 'Eichwaldstrasse 10, 6005 Luzern', '스페셜티 커피 카페. 원두를 직접 볶으며 평일 낮에만 엽니다.', 'Specialty coffee café roasting its own beans, open weekday daytimes.'),
  place('lucerne-cafe-4', 'lucerne', 'cafe', 'SiP Café Weinmarkt', 'Weinmarkt 14, 6004 Luzern', '구시가지 바인마르크트의 가족 운영 카페. 커피와 브런치를 냅니다.', 'Family-run café on the old-town Weinmarkt serving coffee and brunch.'),
  place('lucerne-korean-1', 'lucerne', 'korean', 'Korea Town', 'Hirschmattstrasse 23, 6003 Luzern', '루체른역에서 걸어서 5분 거리의 한식당. 테이블 바비큐와 김치찌개 등을 냅니다. 일요일은 쉽니다.', 'Korean restaurant five minutes’ walk from the station, with table-grill barbecue and kimchi jjigae; closed Sundays.'),
  place('lucerne-korean-2', 'lucerne', 'korean', 'Seoul Station', 'Kellerstrasse 25A, 6005 Luzern', '비빔밥·김치찌개·잡채·떡볶이를 내는 한식당. 일요일엔 한식 브런치를 합니다.', 'Korean restaurant serving bibimbap, kimchi jjigae, japchae and tteokbokki, with a Korean brunch on Sundays.'),

  // —— interlaken ——
  place('interlaken-fine_dining-1', 'interlaken', 'fine_dining', 'Restaurant Brasserie 17', 'Rosenstrasse 17, 3800 Interlaken', '로젠 거리의 레스토랑 겸 바. 테라스가 있고 밤늦게까지 엽니다.', 'Restaurant and bar on Rosenstrasse with a terrace, open late.'),
  place('interlaken-fine_dining-2', 'interlaken', 'fine_dining', 'Restaurant Taverne', 'Höheweg 74, 3800 Interlaken', '호텔 인터라켄 안의 레스토랑. 스위스 요리를 현대적으로 내고 여름엔 일본 정원 옆 테라스를 엽니다.', 'Restaurant in the Hotel Interlaken serving modern Swiss cooking, with a summer terrace by the Japanese garden.'),
  place('interlaken-fine_dining-3', 'interlaken', 'fine_dining', 'Hüsi Bierhaus', 'Postgasse 3, 3800 Interlaken', '크래프트 맥주 종류가 많은 펍. 버거 등 간단한 요리를 냅니다.', 'Pub with a large craft-beer list and simple food such as burgers.'),
  place('interlaken-bakery-1', 'interlaken', 'bakery', 'Bäckerei-Konditorei Mohler', 'Kreuzgasse 4, 3800 Unterseen', '운터제엔 구시가지의 오래된 빵집 겸 제과점. 강이 보이는 자리가 있습니다.', 'Long-established bakery and confectioner in Unterseen old town, with seats overlooking the river.'),
  place('interlaken-bakery-2', 'interlaken', 'bakery', 'Bäckerei-Konditorei Steininger', 'Metzgergasse 2, 3800 Interlaken', '아침 일찍 여는 빵집 겸 카페. 파니니·키슈와 커피가 있습니다.', 'Early-opening bakery café with paninis, quiches and coffee.'),
  place('interlaken-cafe-2', 'interlaken', 'cafe', 'Velo Cafe & Bar', 'Unionsgasse 10, 3800 Interlaken', '채식·비건 메뉴만 내는 카페 겸 바. 직접 만든 케이크가 있고 테라스가 있습니다.', 'Vegetarian and vegan café-bar with homemade cakes and a terrace.', { image: '/places/interlaken-cafe-2.jpg' }),

  // —— basel ——
  place('basel-fine_dining-1', 'basel', 'fine_dining', 'Cheval Blanc by Peter Knogl', 'Blumenrain 8, 4001 Basel', '그랜드 호텔 레 트루아 루아 안의 페터 크노글 셰프 프렌치 레스토랑.', 'Peter Knogl’s French restaurant inside the Grand Hotel Les Trois Rois.', { michelin: 'star3' }),
  place('basel-fine_dining-2', 'basel', 'fine_dining', 'Brasserie Les Trois Rois', 'Blumenrain 8, 4001 Basel', '그랜드 호텔 레 트루아 루아의 브라스리. 프랑스·스위스 요리를 내며 라인강이 보입니다. 미쉐린 가이드 선정.', 'Brasserie of the Grand Hotel Les Trois Rois, serving French and Swiss dishes with a Rhine view. Listed in the Michelin Guide.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Brasserie%20Les%20Trois%20Rois&query_place_id=ChIJwdKGga25kUcRdJme8JmeX5w' }),
  place('basel-fine_dining-3', 'basel', 'fine_dining', 'Schlüsselzunft', 'Freie Strasse 25, 4001 Basel', '프라이에 거리의 길드하우스 레스토랑. 비스트로와 코스 요리 레스토랑이 있고 일요일·공휴일은 쉽니다.', 'Guild-house restaurant on Freie Strasse with a bistro and a set-menu dining room; closed Sundays and holidays.', { image: '/places/basel-fine_dining-3.jpg' }),
  place('basel-fine_dining-4', 'basel', 'fine_dining', 'Zum Gifthüttli', 'Schneidergasse 11, 4051 Basel', '1913년 건물의 전통 식당. 여러 종류의 코르동 블뢰와 옛 바젤 요리를 냅니다.', 'Traditional restaurant in a 1913 building, known for its many kinds of cordon bleu and old Basel dishes.', { image: '/places/basel-fine_dining-4.jpg' }),
  place('basel-fine_dining-5', 'basel', 'fine_dining', 'Ufer7 Basel', 'Untere Rheingasse 11, 4058 Basel', '클라인바젤 라인강변의 레스토랑. 스위스·지역 요리를 현대적으로 내며 강이 보이는 테라스가 있습니다.', 'Rhine-side restaurant in Kleinbasel serving modern Swiss and regional cooking, with a river terrace.'),
  place('basel-bakery-1', 'basel', 'bakery', 'Confiserie Schiesser', 'Marktplatz 19, 4051 Basel, Switzerland', '1870년 창업한 마르크트플라츠의 제과점 겸 티룸. 2층은 빈 커피하우스풍 객실입니다.', 'Confectioner and tearoom on the Marktplatz, founded in 1870, with a Viennese-style coffee room upstairs.'),
  place('basel-bakery-2', 'basel', 'bakery', 'Konditorei-Confiserie Gilgen', 'Spalenberg 6, Basel', '1937년 문을 연 슈팔렌베르크의 제과점. 바슬러 레커리와 초콜릿 프랄린을 매장에서 직접 만듭니다.', 'Spalenberg confectioner founded in 1937, making Basler Läckerli and chocolate pralines on site.'),
  place('basel-bakery-3', 'basel', 'bakery', 'Bäckerei KULT', 'Riehentorstrasse 18, 4058 Basel', '클라인바젤의 오래된 빵집 자리에서 2016년 다시 문을 연 장작 화덕 베이커리.', 'Wood-fired bakery reopened in 2016 in an old Kleinbasel bakery building.'),
  place('basel-bakery-4', 'basel', 'bakery', 'Café Jetzer Basel', 'Zürcherstrasse 73, 4052 Basel', '브라이테 지구의 베이커리 지점. 옆 카페에서 빵과 커피를 먹을 수 있고 평일엔 점심 메뉴도 있습니다.', 'Breite branch of a Basel bakery, with a café next door and weekday lunch menus.'),
  place('basel-cafe-1', 'basel', 'cafe', 'Confiserie Brändli', 'Barfüsserplatz, 4051 Basel', '바르퓌서광장에 있는 바젤 제과점 브랜들리의 매장.', 'Barfüsserplatz shop of the Basel confectioner Brändli.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Confiserie%20Br%C3%A4ndli&query_place_id=ChIJ_wKoz2u5kUcRND5nbVFw_yc' }),
  place('basel-cafe-3', 'basel', 'cafe', 'Bean in Progress', 'Rebgasse 1, 4058 Basel', '클라인바젤의 스페셜티 커피 로스터리 카페. 필터 커피를 낼 수 있습니다.', 'Specialty coffee roastery café in Kleinbasel, with filter coffee.'),
  place('basel-cafe-4', 'basel', 'cafe', 'DANISKA Kleinbasel', 'Feldbergstrasse 12, 4057 Basel', '클라인바젤의 스페셜티 커피 & 말차.', 'Specialty coffee and matcha in Kleinbasel.'),
  place('basel-korean-2', 'basel', 'korean', 'Restaurant Bori', 'Solothurnerstrasse 37, 4053 Basel', '만두·비빔밥·바비큐 등 한국 요리를 내는 바젤의 한식당.', 'Korean restaurant in Basel serving mandu, bibimbap and barbecue.'),

  // —— zermatt ——
  place('zermatt-fine_dining-1', 'zermatt', 'fine_dining', 'Zum See', 'Zum See 24, 3920 Zermatt', '체르마트에서 걸어서 40분쯤 위 작은 마을의 16세기 목조 가옥 산장 레스토랑. 낮에만 엽니다. 미쉐린 가이드 선정.', 'Mountain restaurant in a 16th-century wooden house in a hamlet about a 40-minute walk above Zermatt; daytime only. Listed in the Michelin Guide.', { image: '/places/zermatt-fine_dining-1.jpg' }),
  place('zermatt-fine_dining-2', 'zermatt', 'fine_dining', 'Chez Vrony', 'Findeln, 3920 Zermatt', '핀델른 해발 약 2,100m의 산장 레스토랑. 마터호른이 보이고 수네가 역에서 걸어서 20분입니다. 미쉐린 가이드 선정.', 'Mountain restaurant at about 2,100 m in Findeln with Matterhorn views, 20 minutes’ walk from Sunnegga. Listed in the Michelin Guide.'),
  place('zermatt-fine_dining-3', 'zermatt', 'fine_dining', 'Findlerhof', 'Findeln, 3920 Zermatt', '핀델른의 산장 레스토랑. 스키 슬로프에서 바로 갈 수 있고 스위스·이탈리아 요리를 냅니다.', 'Mountain restaurant in Findeln reachable straight from the ski slope, serving Swiss and Italian dishes.'),
  place('zermatt-fine_dining-4', 'zermatt', 'fine_dining', 'Restaurant Spycher', 'Steinmattweg 7, 3920 Zermatt', '호텔 아리스텔라 안의 그릴·플랑베 레스토랑. 테이블에서 고기를 플랑베해 썰어 줍니다.', 'Grill and flambé restaurant in the Hotel Aristella, flambéing and carving dishes at the table.'),
  place('zermatt-bakery-1', 'zermatt', 'bakery', 'Bäckerei Fuchs', 'Bahnhofstrasse 28, 3920 Zermatt', '1965년부터 가족이 운영하는 빵집 겸 비스트로. 빵과 과자를 직접 만듭니다.', 'Family bakery and bistro since 1965, making its breads and pastries in-house.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Fuchs%20Bakery%20%26%20Cafe&query_place_id=ChIJYSPGSt81j0cRSALBO4RgeI0' }),
  place('zermatt-cafe-1', 'zermatt', 'cafe', 'Backzeit Bäckerei & Café', 'Hofmattstrasse 7, 3920 Zermatt', '체르마트 중심가의 빵집 겸 카페.', 'Bakery café in central Zermatt.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Backzeit%20bakery%20%26%20caf%C3%A9%20Zermatt&query_place_id=ChIJuysid0s1j0cRfRzMda9pp7I' }),
  place('zermatt-cafe-2', 'zermatt', 'cafe', 'Petit Royal', 'Bahnhofstrasse 7b, 3920 Zermatt', '반호프 거리의 작은 카페. 커피·핫초콜릿과 케이크가 있습니다.', 'Small café on Bahnhofstrasse with coffee, hot chocolate and cakes.'),

  // —— lausanne ——
  place('lausanne-fine_dining-1', 'lausanne', 'fine_dining', 'Anne-Sophie Pic', 'Place du Port 17, 1006 Lausanne', '보 리바주 팰리스 호텔 안, 안 소피 픽의 레만 호숫가 레스토랑. 미쉐린 2스타.', 'Anne-Sophie Pic’s lakeside restaurant in the Beau-Rivage Palace. Two Michelin stars.', { michelin: 'star2' }),
  place('lausanne-fine_dining-2', 'lausanne', 'fine_dining', 'La Table du Lausanne Palace', 'Rue du Grand-Chêne 7, 1002 Lausanne', '로잔 팰리스 호텔의 프렌치 레스토랑. 미쉐린 2스타.', 'French restaurant of the Lausanne Palace hotel. Two Michelin stars.', { michelin: 'star2' }),
  place('lausanne-fine_dining-5', 'lausanne', 'fine_dining', 'Maison66', 'Rue de Genève 66, 1004 Lausanne', '부부가 운영하는 동네 레스토랑. 일·월요일은 쉽니다.', 'Neighbourhood restaurant run by a couple; closed Sundays and Mondays.'),
  place('lausanne-bakery-1', 'lausanne', 'bakery', 'Boulangerie Bread Store', 'Avenue d’Ouchy 15, 1006 Lausanne', '프랑스 명장(MOF) 제빵사 토마 마리의 빵집. 버터 크루아상이 알려져 있습니다.', 'Bakery of MOF baker Thomas Marie, known for its butter croissant.'),
  place('lausanne-bakery-2', 'lausanne', 'bakery', 'The Sweet Sage Pâtisserie', 'Ruelle des Tanneurs 1, 1003 Lausanne', '보 리바주 팰리스 출신 파티시에의 로티용 지구 파티스리 겸 티룸. 프티 가토 몇 종을 매주 바꿔 냅니다. 월요일은 쉽니다.', 'Rôtillon pâtisserie and tearoom by a former Beau-Rivage Palace pastry chef, with a few small cakes that change weekly; closed Mondays.'),
  place('lausanne-bakery-3', 'lausanne', 'bakery', 'El Gato Pâtisserie', 'Rue Marterey 38, 1005 Lausanne', '글루텐·유당을 넣지 않는 파티스리. 2층에 티룸이 있고 일·월요일은 쉽니다.', 'Gluten- and lactose-free pâtisserie with an upstairs tearoom; closed Sundays and Mondays.'),
  place('lausanne-bakery-4', 'lausanne', 'bakery', 'Boulangerie Grin & Cie', 'Rue du Valentin 66, 1004 Lausanne', '수제 빵·샌드위치와 모로코 과자를 파는 동네 빵집. 병아리콩 빵이 알려져 있습니다.', 'Neighbourhood bakery with artisan breads, sandwiches and Moroccan pastries, known for its chickpea bread.'),
  place('lausanne-cafe-1', 'lausanne', 'cafe', 'Bluebird Café', 'Rue Centrale 29, 1003 Lausanne', '로티용 지구의 카페 겸 브라스리. 주말엔 브런치를 냅니다.', 'Café-brasserie in the Rôtillon district with weekend brunch.'),
  place('lausanne-cafe-2', 'lausanne', 'cafe', 'Ça Passe Crème', 'Boulevard de Grancy 49, 1006 Lausanne', '로잔역 근처의 작은 스페셜티 커피숍. 자리가 적어 테이크아웃이 많고 월요일은 쉽니다.', 'Small specialty coffee shop near Lausanne station, mostly takeaway; closed Mondays.'),
  place('lausanne-cafe-3', 'lausanne', 'cafe', 'Bold Coffee Club', "Avenue d'Ouchy 16, 1006 Lausanne, Switzerland", '로잔역 아래 수스가르 지구의 스페셜티 커피숍. 필터 커피·콜드브루와 직접 만든 케이크가 있습니다.', 'Specialty coffee shop in the Sous-Gare district with filter coffee, cold brew and homemade cakes.'),
  place('lausanne-cafe-4', 'lausanne', 'cafe', 'Bel-Air Coffee', 'Rue des Terreaux 6, 1003 Lausanne', '벨에어 타워 옆 안뜰의 북유럽풍 스페셜티 커피숍. 2021년 문을 열었습니다.', 'Nordic-style specialty coffee shop in a courtyard by the Bel-Air tower, opened in 2021.'),
  place('lausanne-korean-1', 'lausanne', 'korean', 'Bibibowl', 'Place Grand-Saint-Jean 2, 1003 Lausanne', '비빔밥 그릇을 파는 한식 테이크아웃. 점심(월~토)만 엽니다.', 'Korean takeaway for bibimbap bowls, open for lunch Monday to Saturday.'),
  place('lausanne-korean-2', 'lausanne', 'korean', 'Sopoong', 'Rue Caroline 12, 1003 Lausanne', '비빔밥·김밥·도시락을 파는 작은 한식당. 점심만 열고 일·월요일은 쉽니다.', 'Tiny Korean lunch spot for bibimbap, gimbap and dosirak; closed Sundays and Mondays.'),

  // —— lugano ——
  place('lugano-fine_dining-1', 'lugano', 'fine_dining', 'Antica Osteria del Porto', 'Via Foce 9, 6900 Lugano', '카사라테 강이 루가노 호수와 만나는 곳의 레스토랑. 티치노 요리를 내고 호수가 보이는 야외석이 있습니다.', 'Restaurant where the Cassarate river meets Lake Lugano, serving Ticinese cooking with lakeside outdoor seating.'),
  place('lugano-fine_dining-3', 'lugano', 'fine_dining', 'META', 'Piazza della Riforma 9, 6900 Lugano', '리포르마 광장 건물 2층의 미쉐린 1스타 레스토랑. 이탈리아 요리에 아시아 풍미를 더합니다. 저녁(수~토)만 엽니다.', 'One-Michelin-star restaurant on the second floor overlooking Piazza della Riforma, Italian cooking with Asian touches; dinner Wednesday to Saturday.', { michelin: 'star1' }),
  place('lugano-fine_dining-4', 'lugano', 'fine_dining', 'La Tinèra', 'Via dei Gorini 2, 6900 Lugano', '구시가지 건물 지하의 티치노 전통 식당. 나무 벤치에 앉아 지역 가정식과 와인을 먹습니다.', 'Ticinese cellar restaurant in the old town, with wooden benches, regional home cooking and local wine.'),
  place('lugano-bakery-2', 'lugano', 'bakery', 'Triticum The Art of Flour', 'Viale Stefano Franscini 27, 6900 Lugano', '유기농 재료로 빵을 굽는 베이커리. 테이크아웃 위주입니다.', 'Bakery using certified organic ingredients, mostly takeaway.'),
  place('lugano-bakery-4', 'lugano', 'bakery', 'Pasticceria La Colombina', 'Via Madonna della Salute 2, 6900 Massagno', '1944년 문을 연 빵집을 이어받은 마사뇨의 파티스리. 티라미수가 알려져 있습니다. 일·월요일은 쉽니다.', 'Massagno pâtisserie that took over a bakery founded in 1944, known for its tiramisu; closed Sundays and Mondays.'),
  place('lugano-cafe-1', 'lugano', 'cafe', 'Grand Café Al Porto', 'Via Pessina 3, 6900 Lugano, Switzerland', '1803년 문을 연 카페. 아침·점심과 직접 만든 과자를 내며 일요일은 쉽니다.', 'Café founded in 1803, serving breakfast, lunch and its own confectionery; closed Sundays.'),
  place('lugano-cafe-3', 'lugano', 'cafe', 'Wilma\'s Coffee', 'Corso Enrico Pestalozzi 6, 6900 Lugano', '좌석이 거의 없는 테이크아웃 커피숍. 플랫 화이트와 베이글 등이 있고 일요일은 쉽니다.', 'Takeaway coffee shop with little seating, serving flat whites and bagels; closed Sundays.'),

  // —— montreux ——
  place('montreux-fine_dining-1', 'montreux', 'fine_dining', 'La Rouvenaz', 'Rue du Marché 1, 1820 Montreux', '호숫가 20m 거리의 호텔 겸 트라토리아·브라스리. 수제 파스타·피자와 해산물을 내며 물가 테라스가 있습니다.', 'Hotel trattoria-brasserie 20 m from the lake, serving homemade pasta, pizza and seafood, with a waterside terrace.'),
  place('montreux-fine_dining-2', 'montreux', 'fine_dining', 'Safran', 'Grand-Rue 81, 1820 Montreux, Switzerland', '호숫가 유로텔 몽트뢰 호텔의 레스토랑. 지역 생선 요리를 내고 전망 테라스가 있습니다.', 'Restaurant of the lakeside Eurotel Montreux, serving regional fish with a panoramic terrace.'),
  place('montreux-fine_dining-4', 'montreux', 'fine_dining', 'Montreux Jazz Café', 'Avenue Claude-Nobs 2, 1820 Montreux', '몽트뢰 팰리스 호텔 안의 브라스리. 몽트뢰 재즈 페스티벌 창립자 클로드 놉스의 기념품으로 꾸몄습니다.', 'All-day brasserie in the Montreux Palace hotel, decorated with memorabilia of jazz-festival founder Claude Nobs.', { image: '/places/montreux-fine_dining-4.jpg' }),
  place('montreux-bakery-1', 'montreux', 'bakery', 'Confiserie Zurcher', 'Avenue du Casino 45, 1820 Montreux, Switzerland', '카지노 근처의 제과점 겸 티룸. 수제 초콜릿·과자와 샌드위치를 냅니다.', 'Confectioner and tearoom near the casino with handmade chocolates, pastries and sandwiches.'),
  place('montreux-cafe-1', 'montreux', 'cafe', 'Tea Room de la Baye', 'Rue du Pont 23, 1820 Montreux', '몽트뢰 레 플랑슈 지구의 티룸. 아침·브런치와 직접 만든 케이크가 있고 그늘진 테라스가 있습니다.', 'Tearoom in Montreux’s Planches quarter with breakfast, brunch, homemade cakes and a shaded terrace.', { image: '/places/montreux-cafe-1.jpg' }),

  // —— grindelwald ——
  place('grindelwald-fine_dining-1', 'grindelwald', 'fine_dining', 'Glacier', 'Endweg 55, 3818 Grindelwald', '부티크 호텔 글래시어의 레스토랑. 아이거 북벽이 보이며 계절 코스 요리를 냅니다. 미쉐린 가이드 선정.', 'Restaurant of the Boutique Hotel Glacier facing the Eiger north face, serving seasonal set menus. Listed in the Michelin Guide.', { image: '/places/grindelwald-fine_dining-1.jpg' }),
  place('grindelwald-fine_dining-2', 'grindelwald', 'fine_dining', '1910 · Gourmet by Hausers', 'Dorfstrasse 53, 3818 Grindelwald', '그린델발트 중심가 호텔 안의 미쉐린 1스타 레스토랑.', 'One-Michelin-star restaurant in a hotel in central Grindelwald.', { michelin: 'star1' }),
  place('grindelwald-fine_dining-3', 'grindelwald', 'fine_dining', 'Stallbeizli Heubode', 'Itramenstrasse 2a, 3818 Grindelwald', '마을 중심에서 조금 떨어진, 골짜기가 보이는 헛간 개조 식당. 치즈 퐁뒤·라클레트를 냅니다.', 'Converted-barn restaurant above the village with valley views, serving cheese fondue and raclette.'),
  place('grindelwald-cafe-1', 'grindelwald', 'cafe', 'Ringgenberg Bäckerei Konditorei Café', 'Dorfstrasse 123, 3818 Grindelwald', '그린델발트 중심가의 빵집 카페. 직접 구운 빵·과자와 점심 메뉴(샌드위치·수프·퐁뒤)가 있습니다.', 'Bakery café in central Grindelwald with its own breads and pastries and a lunch menu of sandwiches, soups and fondue.'),

  // —— st-moritz ——
  place('st-moritz-fine_dining-2', 'st-moritz', 'fine_dining', 'Banfi\'s', 'Via dal Bagn 5, 7500 St. Moritz', '생모리츠 바트 지구의 레스토랑 겸 바. 일·월요일은 쉽니다.', 'Restaurant and bar in St. Moritz-Bad; closed Sundays and Mondays.'),
  place('st-moritz-fine_dining-3', 'st-moritz', 'fine_dining', 'Top of the Food St. Moritz', 'Via Stredas 2, 7500 St. Moritz', '식료품점·갤러리를 겸한 테이블 다섯 개의 작은 레스토랑. 정해진 메뉴 없이 그라우뷘덴 식재료로 요리합니다.', 'Five-table restaurant with a deli and gallery, cooking Graubünden produce without a fixed menu.'),

  place('st-moritz-bakery-2', 'st-moritz', 'bakery', 'Hauser Confiserie St. Moritz', 'Via Traunter Plazzas 7, 7500 St. Moritz', '하우저 호텔 건물의 제과점. 엥가딘 호두 케이크와 배 빵 등 지역 과자를 팝니다.', 'Confectioner in the Hauser Hotel building selling Engadine nut cake, pear bread and other local specialities.'),
  place('st-moritz-cafe-1', 'st-moritz', 'cafe', 'Café Hanselmann', 'Via Maistra 8, 7500 St. Moritz, Switzerland', '1894년 문을 연, 그림 장식 건물의 제과점 겸 카페. 엥가딘 호두 케이크가 알려져 있습니다.', 'Patisserie and café in a painted building, open since 1894 and known for Engadine nut cake.', { image: '/places/st-moritz-cafe-1.jpg' }),

  // —— st-gallen ——
  place('st-gallen-fine_dining-1', 'st-gallen', 'fine_dining', 'Einstein Gourmet', 'Berneggstrasse 2, 9000 St. Gallen', '호텔 아인슈타인의 창의 요리 레스토랑. 미쉐린 2스타.', 'Creative cooking at the Hotel Einstein. Two Michelin stars.', { michelin: 'star2' }),
  place('st-gallen-fine_dining-2', 'st-gallen', 'fine_dining', 'Jägerhof', 'Brühlbleichestrasse 11, 9000 St. Gallen', '모던 요리를 내는 미쉐린 1스타 레스토랑.', 'One-Michelin-star restaurant serving modern cuisine.', { michelin: 'star1' }),
  place('st-gallen-fine_dining-3', 'st-gallen', 'fine_dining', 'Corso', 'Brühlgasse 37, 9000 St. Gallen', '구시가의 컨템퍼러리 레스토랑. 미쉐린 1스타.', 'Contemporary restaurant in the old town. One Michelin star.', { michelin: 'star1' }),
  place('st-gallen-fine_dining-4', 'st-gallen', 'fine_dining', 'Soleil d’Or by David Geisser', 'Haldenstrasse 1, 9000 St. Gallen', '다비드 가이서 셰프의 창의 요리 레스토랑. 미쉐린 1스타.', 'David Geisser’s creative restaurant. One Michelin star.', { michelin: 'star1' }),
  place('st-gallen-fine_dining-5', 'st-gallen', 'fine_dining', 'Candela', 'Sonnenstrasse 5, 9000 St. Gallen', '인터내셔널 요리를 합리적인 값에 내는 곳. 미쉐린 빕 구르망.', 'International cooking at fair prices. Michelin Bib Gourmand.', { michelin: 'bib' }),

  // —— chur ——
  place('chur-fine_dining-1', 'chur', 'fine_dining', 'Mekong', 'Poststrasse 22, 7000 Chur', '구시가의 아시아 요리 레스토랑. 미쉐린 가이드 선정.', 'Asian restaurant in the old town. In the MICHELIN Guide.'),

  // —— locarno ——
  place('locarno-fine_dining-1', 'locarno', 'fine_dining', 'Locanda Locarnese', 'Via Bossi 1, Piazza Grande, 6600 Locarno', '피아차 그란데에 면한 지중해 요리 레스토랑. 미쉐린 가이드 선정.', 'Mediterranean restaurant on the Piazza Grande. In the MICHELIN Guide.'),
  place('locarno-fine_dining-2', 'locarno', 'fine_dining', 'Da Valentino', 'Via Torretta 7, 6600 Locarno', '구시가 골목의 지중해 요리 레스토랑. 미쉐린 가이드 선정.', 'Mediterranean restaurant in an old-town lane. In the MICHELIN Guide.'),
  place('locarno-fine_dining-3', 'locarno', 'fine_dining', 'Osteria del Centenario', 'Viale Verbano 17, 6600 Muralto', '역 가까운 호숫가 무랄토의 지중해 요리 레스토랑. 미쉐린 가이드 선정.', 'Mediterranean restaurant on the Muralto lakefront near the station. In the MICHELIN Guide.'),
  place('locarno-fine_dining-4', 'locarno', 'fine_dining', 'La Fontana Restaurant & Bar', 'Via ai Monti della Trinità 44, 6600 Locarno', '시내 위 몬티 언덕의 지중해 요리 레스토랑. 미쉐린 가이드 선정.', 'Mediterranean restaurant on the Monti hillside above town. In the MICHELIN Guide.'),

  // —— bellinzona ——
  place('bellinzona-fine_dining-1', 'bellinzona', 'fine_dining', 'Locanda Orico', 'Via Orico 13, 6500 Bellinzona', '구시가 골목의 지중해 요리 레스토랑. 미쉐린 1스타.', 'Mediterranean restaurant in an old-town lane. One Michelin star.', { michelin: 'star1' }),
  place('st-gallen-bakery-1', 'st-gallen', 'bakery', 'g\'nuss', 'Lämmlisbrunnenstrasse 4, 9000 St. Gallen', '구시가 동쪽의 파티스리 겸 카페. 크루아상과 케이크를 냅니다.', 'Patisserie and café east of the old town, with croissants and cakes.'),
  place('st-gallen-bakery-2', 'st-gallen', 'bakery', 'Confiserie Roggwiller', 'Multergasse 17, 9000 St. Gallen', '구시가 물터가세의 제과점. 장크트갈렌 전통 과자 비버(아몬드 소 생강빵)를 팝니다.', 'Confectioner on the Multergasse selling St. Gallen’s traditional Biber (almond-filled gingerbread).'),
  place('st-gallen-cafe-1', 'st-gallen', 'cafe', 'Kafi Franz', 'Linsebühlstrasse 35, 9000 St. Gallen', '린제뷜 거리의 카페 겸 식당. 아침부터 브런치와 커피를 냅니다.', 'Café-restaurant on the Linsebühlstrasse, serving brunch and coffee from the morning.'),
  place('st-gallen-cafe-2', 'st-gallen', 'cafe', 'Mano Espresso Bar', 'Brühlgasse 35, 9000 St. Gallen', '구시가 브륄가세의 작은 에스프레소 바.', 'Small espresso bar on the Brühlgasse in the old town.'),
  place('st-gallen-cafe-3', 'st-gallen', 'cafe', 'Kaffeehaus', 'Linsebühlstrasse 77, 9000 St. Gallen', '린제뷜 거리의 동네 카페.', 'Neighbourhood café on the Linsebühlstrasse.'),
  place('chur-bakery-1', 'chur', 'bakery', 'Bühler’s Zuckerbäckerei', 'Untere Gasse 32, 7000 Chur', '구시가 운터레 가세의 제과점.', 'Confectioner on the Untere Gasse in the old town.'),
  place('chur-bakery-2', 'chur', 'bakery', 'Chüechli Backstuba & Café', 'Untere Gasse 17, 7000 Chur', '구시가 운터레 가세의 빵집 겸 카페. 케이크와 과자를 굽습니다.', 'Bakery-café on the Untere Gasse in the old town, baking cakes and pastries.'),
  place('chur-cafe-1', 'chur', 'cafe', 'Quintacoira Kaffeerösterei', 'Paradiesgasse 4, 7000 Chur', '구시가의 커피 로스터리 카페.', 'Coffee roastery and café in the old town.'),
  place('chur-cafe-2', 'chur', 'cafe', 'Café Zschaler', 'Obere Gasse 31, 7000 Chur', '구시가 오베레 가세의 카페.', 'Café on the Obere Gasse in the old town.'),
  place('locarno-bakery-1', 'locarno', 'bakery', 'Marnin - Piazza Sant\'Antonio', 'Piazza Sant\'Antonio, 6600 Locarno', '구시가 산탄토니오 광장의 제과점 겸 카페.', 'Pastry shop and café on the Piazza Sant’Antonio in the old town.'),
  place('locarno-cafe-1', 'locarno', 'cafe', 'MUYU Coffee Roasters', 'Via Castelrotto 18A, 6600 Locarno', '직접 원두를 볶는 스페셜티 커피 카페.', 'Speciality coffee café that roasts its own beans.'),
  place('locarno-cafe-2', 'locarno', 'cafe', 'Giannino Cafè 1899', 'Via vecchia Dogana 1, 6600 Locarno', '시내 중심의 카페.', 'Café in the town centre.'),
  place('bellinzona-bakery-1', 'bellinzona', 'bakery', 'Al Porto Bellinzona', 'Viale Stazione 1, 6500 Bellinzona', '역 앞 거리의 제과점 겸 카페. 티치노의 제과점 체인입니다.', 'Pastry shop and café on the station avenue, part of a Ticino confectioner chain.'),
  place('bellinzona-cafe-1', 'bellinzona', 'cafe', 'L’arte del caffè', 'Viale Portone 45, 6500 Bellinzona', '포르토네 거리의 카페.', 'Café on the Viale Portone.'),
  place('lauterbrunnen-bakery-1', 'lauterbrunnen', 'bakery', 'Airtime Cafe Bakery', 'Fuhren 452D, 3822 Lauterbrunnen', '마을 중심의 빵집 겸 카페.', 'Bakery-café in the village centre.'),
  place('lauterbrunnen-cafe-1', 'lauterbrunnen', 'cafe', 'Flavours Cafe', 'Fuhren 452C, 3822 Lauterbrunnen', '마을 중심의 카페.', 'Café in the village centre.'),
  place('lauterbrunnen-cafe-2', 'lauterbrunnen', 'cafe', 'Cycling Bean Coffee-Bike', 'Pfrundmatte 419, 3822 Lauterbrunnen', '관광안내소 근처의 자전거 커피 노점.', 'Coffee bike near the tourist office.'),
  place('kandersteg-bakery-1', 'kandersteg', 'bakery', 'Feinbäckerei Tea Room Marmotte', 'Innere Dorfstrasse 19, 3718 Kandersteg', '마을 중심 도르프슈트라세의 빵집 겸 찻집.', 'Bakery and tea room on the main village street.'),

  // —— gruyeres ——
  place('gruyeres-fine_dining-1', 'gruyeres', 'fine_dining', 'Chalet de Gruyères', 'Rue du Bourg 53, 1663 Gruyères', '퐁뒤와 라클레트를 내는 스위스 요리 식당.', 'Swiss restaurant for fondue and raclette.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Chalet%20de%20Gruy%C3%A8res&query_place_id=ChIJy5kyiI2JjkcRTxe2qeQhK4I' }),
  place('gruyeres-fine_dining-2', 'gruyeres', 'fine_dining', 'Auberge de la Halle', 'Rue du Bourg 24, 1663 Gruyères', '마을 중심 거리의 식당.', 'Restaurant on the village’s main street.'),

  // —— lauterbrunnen: restaurants, bakeries and cafés (2026-11-21) ——
  place('lauterbrunnen-fine_dining-1', 'lauterbrunnen', 'fine_dining', 'Smash Huus', 'Auf der Fuhren 435, 3822 Lauterbrunnen', '마을 중심의 버거·간식 가게. 구글 지도 평점 4.8.', 'Burger and snack bar in the village centre. Rated 4.8 on Google Maps.'),
  place('lauterbrunnen-fine_dining-2', 'lauterbrunnen', 'fine_dining', 'Swiss Street Food', 'Fuhren 434A, 3822 Lauterbrunnen', '마을 중심의 길거리 음식 가게. 구글 지도 평점 4.9.', 'Street-food stand in the village centre. Rated 4.9 on Google Maps.'),

  // —— kandersteg: restaurants, bakeries and cafés (2026-11-21) ——
  place('kandersteg-fine_dining-1', 'kandersteg', 'fine_dining', 'Restaurant Schweizerhof', 'Bahnhofstrasse 1, 3718 Kandersteg', '역 앞의 식당. 구글 지도 평점 4.5.', 'Restaurant by the station. Rated 4.5 on Google Maps.'),
  place('kandersteg-fine_dining-2', 'kandersteg', 'fine_dining', 'Restaurant Ritter', 'Äussere Dorfstrasse, 3718 Kandersteg', '마을 큰길의 식당. 구글 지도 평점 4.3.', 'Restaurant on the main village street. Rated 4.3 on Google Maps.'),
  place('kandersteg-fine_dining-3', 'kandersteg', 'fine_dining', 'Nico\'s', 'Äussere Dorfstrasse, 3718 Kandersteg', '마을 북쪽의 레스토랑. 구글 지도 평점 4.4.', 'Restaurant at the north end of the village. Rated 4.4 on Google Maps.'),
  place('kandersteg-fine_dining-4', 'kandersteg', 'fine_dining', 'Restaurant Berghotel Oeschinensee', 'Oeschinensee 8, 3718 Kandersteg', '외시넨 호숫가 산장 호텔의 스위스 요리 식당. 구글 지도 평점 4.3.', 'Swiss restaurant at the mountain hotel on the shore of the Oeschinensee. Rated 4.3 on Google Maps.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Restaurant%20by%20Berghotel%20Oeschinensee&query_place_id=ChIJ74imUhsGj0cRFZEMel3hY7U' }),

  // —— thun: restaurants, bakeries and cafés (2026-11-29) ——
  place('thun-fine_dining-1', 'thun', 'fine_dining', 'Centric Dining', 'Seestrasse 47, Thun, Switzerland', '현대 요리 레스토랑. 미쉐린 1스타. 구글 지도 평점 5.0(리뷰 2개).', 'Modern cuisine restaurant. One MICHELIN star. Rated 5.0 on Google Maps (2 reviews).', { michelin: 'star1' }),
  place('thun-fine_dining-2', 'thun', 'fine_dining', 'Restaurant Füürgässli', 'Obere Hauptgasse 54, Thun, Switzerland', '스위스 요리 레스토랑. 구글 지도 평점 4.9(리뷰 416개).', 'Swiss restaurant. Rated 4.9 on Google Maps (416 reviews).'),
  place('thun-fine_dining-3', 'thun', 'fine_dining', 'DUA Ristorante e Vinoteca Italiana', 'Freienhofgasse 12, Thun, Switzerland', '이탈리아 요리 레스토랑. 구글 지도 평점 4.7(리뷰 301개).', 'Italian restaurant. Rated 4.7 on Google Maps (301 reviews).'),
  place('thun-fine_dining-4', 'thun', 'fine_dining', 'Beau Rivage', 'Hofstettenstrasse 6, Thun, Switzerland', '이탈리아 요리 레스토랑. 구글 지도 평점 4.6(리뷰 2282개).', 'Italian restaurant. Rated 4.6 on Google Maps (2282 reviews).'),
  place('thun-fine_dining-5', 'thun', 'fine_dining', 'Restaurant Burehuus', 'Frutigenstrasse 44, Thun, Switzerland', '스위스 요리 레스토랑. 구글 지도 평점 4.6(리뷰 719개).', 'Swiss restaurant. Rated 4.6 on Google Maps (719 reviews).'),
  place('thun-bakery-1', 'thun', 'bakery', 'Beck-Café Steiner & Co', 'Schulstrasse 64, Thun, Switzerland', '빵집. 구글 지도 평점 4.6(리뷰 195개).', 'Bakery. Rated 4.6 on Google Maps (195 reviews).'),
  place('thun-bakery-2', 'thun', 'bakery', 'holzofen-beck Herrmann', 'Lerchenfeldstrasse 38, Thun, Switzerland', '빵집. 구글 지도 평점 4.5(리뷰 139개).', 'Bakery. Rated 4.5 on Google Maps (139 reviews).'),
  place('thun-bakery-3', 'thun', 'bakery', 'Steinmann', 'Bälliz 37, Thun, Switzerland', '빵집. 구글 지도 평점 4.4(리뷰 494개).', 'Bakery. Rated 4.4 on Google Maps (494 reviews).'),
  place('thun-bakery-4', 'thun', 'bakery', 'Borki Beck', 'Pfaffenbühlweg 16, Thun, Switzerland', '빵집. 구글 지도 평점 4.3(리뷰 276개).', 'Bakery. Rated 4.3 on Google Maps (276 reviews).'),
  place('thun-cafe-1', 'thun', 'cafe', 'Café & Rösterei Heer', 'Frutigenstrasse 5, Thun, Switzerland', '직접 원두를 볶는 커피숍. 구글 지도 평점 4.7(리뷰 343개).', 'Coffee roastery café. Rated 4.7 on Google Maps (343 reviews).'),
  place('thun-cafe-2', 'thun', 'cafe', 'Vera Calma Café & Bar', 'Hofstettenstrasse 2, Thun, Switzerland', '카페. 구글 지도 평점 4.6(리뷰 304개).', 'Café. Rated 4.6 on Google Maps (304 reviews).'),
  place('thun-cafe-3', 'thun', 'cafe', 'Mani\'s', 'Panoramastrasse 1A, Thun, Switzerland', '카페. 구글 지도 평점 4.6(리뷰 933개).', 'Café. Rated 4.6 on Google Maps (933 reviews).'),
  place('thun-cafe-4', 'thun', 'cafe', 'Café Bar Zentral', 'Obere Hauptgasse 42, Thun, Switzerland', '카페. 구글 지도 평점 4.5(리뷰 172개).', 'Café. Rated 4.5 on Google Maps (172 reviews).'),
  place('thun-cafe-5', 'thun', 'cafe', 'Café Thunerhof', 'Hofstettenstrasse 14, Thun, Switzerland', '카페. 구글 지도 평점 4.5(리뷰 89개).', 'Café. Rated 4.5 on Google Maps (89 reviews).'),

  // —— brienz: restaurants, bakeries and cafés (2026-11-29) ——
  place('brienz-fine_dining-1', 'brienz', 'fine_dining', 'Pizzeria Aroma', 'Hauptstrasse 59, Brienz, Switzerland', '피자 식당. 구글 지도 평점 4.7(리뷰 934개).', 'Pizza restaurant. Rated 4.7 on Google Maps (934 reviews).'),
  place('brienz-fine_dining-2', 'brienz', 'fine_dining', 'Ristorante Brienzza', 'Hauptstrasse 130, Brienz, Switzerland', '피자 식당. 구글 지도 평점 4.6(리뷰 1510개).', 'Pizza restaurant. Rated 4.6 on Google Maps (1510 reviews).'),
  place('brienz-bakery-1', 'brienz', 'bakery', 'Steininger Bäckerei-Konditorei', 'Hauptstrasse 250, Brienz, Switzerland', '빵집. 구글 지도 평점 4.6(리뷰 326개).', 'Bakery. Rated 4.6 on Google Maps (326 reviews).'),

  // —— engelberg: restaurants, bakeries and cafés (2026-11-29) ——
  place('engelberg-fine_dining-1', 'engelberg', 'fine_dining', 'VILLA HUNDERT', 'Fellenrütistrasse 100, Engelberg, Switzerland', '레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.9(리뷰 107개).', 'Restaurant. Listed in the MICHELIN Guide. Rated 4.9 on Google Maps (107 reviews).'),
  place('engelberg-fine_dining-2', 'engelberg', 'fine_dining', 'Joseph\'s Restaurant', 'Titlis Tower, Engelberg, Switzerland', '레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.9(리뷰 100개).', 'Restaurant. Listed in the MICHELIN Guide. Rated 4.9 on Google Maps (100 reviews).'),
  place('engelberg-fine_dining-3', 'engelberg', 'fine_dining', 'Burn Baby', 'Klosterstrasse 5, Engelberg, Switzerland', '레스토랑. 구글 지도 평점 4.9(리뷰 197개).', 'Restaurant. Rated 4.9 on Google Maps (197 reviews).'),
  place('engelberg-fine_dining-4', 'engelberg', 'fine_dining', 'Flühmatt', 'Untere Flühmatt 1, Engelberg, Switzerland', '레스토랑. 구글 지도 평점 4.8(리뷰 392개).', 'Restaurant. Rated 4.8 on Google Maps (392 reviews).'),
  place('engelberg-fine_dining-5', 'engelberg', 'fine_dining', 'Spice Bazaar', 'Dorfstrasse 48, Engelberg, Switzerland', '인도 요리 레스토랑. 구글 지도 평점 4.5(리뷰 761개).', 'Indian restaurant. Rated 4.5 on Google Maps (761 reviews).'),
  place('engelberg-cafe-1', 'engelberg', 'cafe', 'Roastery Engelberg', 'Dorfstrasse 9, Engelberg, Switzerland', '직접 원두를 볶는 커피숍. 구글 지도 평점 4.9(리뷰 295개).', 'Coffee roastery café. Rated 4.9 on Google Maps (295 reviews).'),
  place('engelberg-cafe-2', 'engelberg', 'cafe', 'Stani\'s Corner', 'Dorfstrasse 39, Engelberg, Switzerland', '카페. 구글 지도 평점 4.8(리뷰 194개).', 'Café. Rated 4.8 on Google Maps (194 reviews).'),

  // —— solothurn: restaurants, bakeries and cafés (2026-11-29) ——
  place('solothurn-fine_dining-1', 'solothurn', 'fine_dining', 'Zum alten Stephan', 'Friedhofplatz 10, Solothurn, Switzerland', '지역 요리 레스토랑. 미쉐린 빕 구르망. 구글 지도 평점 4.7(리뷰 429개).', 'Regional cooking restaurant. MICHELIN Bib Gourmand. Rated 4.7 on Google Maps (429 reviews).', { michelin: 'bib' }),
  place('solothurn-fine_dining-2', 'solothurn', 'fine_dining', 'Restaurant Tiger', 'Stalden 35, Solothurn, Switzerland', '레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.7(리뷰 147개).', 'Restaurant. Listed in the MICHELIN Guide. Rated 4.7 on Google Maps (147 reviews).'),
  place('solothurn-fine_dining-3', 'solothurn', 'fine_dining', 'Salzhaus Restaurant Bar', 'Landhausquai 15a, Solothurn, Switzerland', '퓨전 요리 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.5(리뷰 733개).', 'Fusion restaurant. Listed in the MICHELIN Guide. Rated 4.5 on Google Maps (733 reviews).', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Salzhaus%20Solothurn' }),
  place('solothurn-fine_dining-4', 'solothurn', 'fine_dining', 'Ristorante Pasteria Cosi', 'Patriotenweg 1, Solothurn, Switzerland', '이탈리아 요리 레스토랑. 구글 지도 평점 4.9(리뷰 214개).', 'Italian restaurant. Rated 4.9 on Google Maps (214 reviews).'),
  place('solothurn-fine_dining-5', 'solothurn', 'fine_dining', 'Pittaria Solothurn', 'Theatergasse 12, Solothurn, Switzerland', '길거리 음식 식당. 구글 지도 평점 4.8(리뷰 598개).', 'Street-food restaurant. Rated 4.8 on Google Maps (598 reviews).'),
  place('solothurn-bakery-1', 'solothurn', 'bakery', 'Bäckerei Steiner', 'Hauptbahnhofstrasse 4, Solothurn, Switzerland', '빵집. 구글 지도 평점 4.5(리뷰 237개).', 'Bakery. Rated 4.5 on Google Maps (237 reviews).'),
  place('solothurn-bakery-2', 'solothurn', 'bakery', 'Baranyai', 'Bielstrasse 69, Solothurn, Switzerland', '빵집. 구글 지도 평점 4.4(리뷰 114개).', 'Bakery. Rated 4.4 on Google Maps (114 reviews).'),
  place('solothurn-cafe-1', 'solothurn', 'cafe', 'adri\'s caffè & pinsa', 'Löwengasse 24, Solothurn, Switzerland', '카페. 구글 지도 평점 5.0(리뷰 107개).', 'Café. Rated 5.0 on Google Maps (107 reviews).'),
  place('solothurn-cafe-2', 'solothurn', 'cafe', 'NEST Café • Lokal • Bar', 'Gerberngasse 2, Solothurn, Switzerland', '카페. 구글 지도 평점 4.6(리뷰 150개).', 'Café. Rated 4.6 on Google Maps (150 reviews).'),
  place('solothurn-cafe-3', 'solothurn', 'cafe', 'Barock Café & Bar', 'Landhausquai 5, Solothurn, Switzerland', '카페. 구글 지도 평점 4.5(리뷰 1133개).', 'Café. Rated 4.5 on Google Maps (1133 reviews).'),
  place('solothurn-cafe-4', 'solothurn', 'cafe', 'Stadt Cafe', 'Hauptgasse 47, Solothurn, Switzerland', '카페. 구글 지도 평점 4.5(리뷰 146개).', 'Café. Rated 4.5 on Google Maps (146 reviews).'),
  place('solothurn-cafe-5', 'solothurn', 'cafe', 'Kaffeehalle Solothurn', 'Gurzelngasse 26, Solothurn, Switzerland', '카페. 구글 지도 평점 4.3(리뷰 951개).', 'Café. Rated 4.3 on Google Maps (951 reviews).'),

  // —— schaffhausen: restaurants, bakeries and cafés (2026-11-29) ——
  place('schaffhausen-fine_dining-1', 'schaffhausen', 'fine_dining', 'Villa Sommerlust', 'Rheinhaldenstrasse 8, Schaffhausen, Switzerland', '현대 요리 레스토랑. 미쉐린 1스타. 구글 지도 평점 4.6(리뷰 523개).', 'Modern cuisine restaurant. One MICHELIN star. Rated 4.6 on Google Maps (523 reviews).', { michelin: 'star1' }),
  place('schaffhausen-fine_dining-2', 'schaffhausen', 'fine_dining', 'D\'Chuchi', 'Brunnengasse 3, Schaffhausen, Switzerland', '레스토랑. 미쉐린 빕 구르망. 구글 지도 평점 5.0(리뷰 223개).', 'Restaurant. MICHELIN Bib Gourmand. Rated 5.0 on Google Maps (223 reviews).', { michelin: 'bib' }),
  place('schaffhausen-fine_dining-3', 'schaffhausen', 'fine_dining', 'Wirtschaft zum Frieden', 'Herrenacker 11, Schaffhausen, Switzerland', '지역 요리 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.8(리뷰 215개).', 'Regional cooking restaurant. Listed in the MICHELIN Guide. Rated 4.8 on Google Maps (215 reviews).'),
  place('schaffhausen-fine_dining-4', 'schaffhausen', 'fine_dining', 'Beckenburg das Restaurant', 'Neustadt 1, Schaffhausen, Switzerland', '레스토랑. 구글 지도 평점 4.8(리뷰 549개).', 'Restaurant. Rated 4.8 on Google Maps (549 reviews).'),
  place('schaffhausen-fine_dining-5', 'schaffhausen', 'fine_dining', 'Restaurant Kronenhof', 'Kirchhofplatz 7, Schaffhausen, Switzerland', '레스토랑. 구글 지도 평점 4.7(리뷰 679개).', 'Restaurant. Rated 4.7 on Google Maps (679 reviews).'),
  place('schaffhausen-bakery-1', 'schaffhausen', 'bakery', 'Focaccia Puglia', 'Zur Stahlgiesserei 8, Schaffhausen, Switzerland', '빵집. 구글 지도 평점 4.9(리뷰 137개).', 'Bakery. Rated 4.9 on Google Maps (137 reviews).'),
  place('schaffhausen-bakery-2', 'schaffhausen', 'bakery', 'Reber Schaffhauserzungen', 'Vordergasse 21, Schaffhausen, Switzerland', '과자점. 구글 지도 평점 4.5(리뷰 259개).', 'Pastry shop. Rated 4.5 on Google Maps (259 reviews).'),
  place('schaffhausen-cafe-1', 'schaffhausen', 'cafe', 'station16', 'Unterstadt 16, Schaffhausen, Switzerland', '스페셜티 커피 바. 구글 지도 평점 5.0(리뷰 80개).', 'Specialty coffee bar. Rated 5.0 on Google Maps (80 reviews).'),
  place('schaffhausen-cafe-2', 'schaffhausen', 'cafe', 'Lucky You Brunch & Café', 'Herrenacker 18, Schaffhausen, Switzerland', '브런치 카페. 구글 지도 평점 4.8(리뷰 217개).', 'Brunch café. Rated 4.8 on Google Maps (217 reviews).'),
  place('schaffhausen-cafe-3', 'schaffhausen', 'cafe', 'Kleiner Dicker Junge Café', 'Vorstadt 38, Schaffhausen, Switzerland', '카페. 구글 지도 평점 4.7(리뷰 174개).', 'Café. Rated 4.7 on Google Maps (174 reviews).'),
  place('schaffhausen-cafe-4', 'schaffhausen', 'cafe', 'Café Vordergasse', 'Vordergasse 79, Schaffhausen, Switzerland', '카페. 구글 지도 평점 4.6(리뷰 660개).', 'Café. Rated 4.6 on Google Maps (660 reviews).'),

  // —— stein-am-rhein: restaurants, bakeries and cafés (2026-11-29) ——
  place('stein-am-rhein-fine_dining-1', 'stein-am-rhein', 'fine_dining', 'Burg Hohenklingen', 'Hohenklingenstrasse 1, Stein am Rhein, Switzerland', '레스토랑. 구글 지도 평점 4.7(리뷰 1302개).', 'Restaurant. Rated 4.7 on Google Maps (1302 reviews).'),
  place('stein-am-rhein-fine_dining-2', 'stein-am-rhein', 'fine_dining', 'Restaurant Wasserfels', 'Schiffländi 8, Stein am Rhein, Switzerland', '이탈리아 요리 레스토랑. 구글 지도 평점 4.4(리뷰 710개).', 'Italian restaurant. Rated 4.4 on Google Maps (710 reviews).'),
  place('stein-am-rhein-fine_dining-3', 'stein-am-rhein', 'fine_dining', 'Uferlos - An der Schifflände', 'Metzggass 10, Stein am Rhein, Switzerland', '레스토랑. 구글 지도 평점 4.4(리뷰 750개).', 'Restaurant. Rated 4.4 on Google Maps (750 reviews).'),
  place('stein-am-rhein-bakery-1', 'stein-am-rhein', 'bakery', 'Steineria Cafe & Bäckerei', 'Rathausplatz 11, Stein am Rhein, Switzerland', '빵집. 구글 지도 평점 4.9(리뷰 225개).', 'Bakery. Rated 4.9 on Google Maps (225 reviews).'),
  place('stein-am-rhein-bakery-2', 'stein-am-rhein', 'bakery', 'Bäckerei-Konditorei am Schaubmarkt', 'Schwarzhorngass 6, Stein am Rhein, Switzerland', '빵집. 구글 지도 평점 4.7(리뷰 101개).', 'Bakery. Rated 4.7 on Google Maps (101 reviews).'),
  place('stein-am-rhein-cafe-1', 'stein-am-rhein', 'cafe', 'Zuckerbäckerei Ermatinger\'s Café Späth', 'Rathausplatz 21, Stein am Rhein, Switzerland', '카페. 구글 지도 평점 4.4(리뷰 233개).', 'Café. Rated 4.4 on Google Maps (233 reviews).'),

  // —— appenzell: restaurants, bakeries and cafés (2026-11-29) ——
  place('appenzell-fine_dining-1', 'appenzell', 'fine_dining', 'Truube', 'Rotenwies 9, Gais, Switzerland', '가이스에 있는 레스토랑. 미쉐린 1스타. 구글 지도 평점 4.9(리뷰 199개).', 'Restaurant in Gais. One MICHELIN star. Rated 4.9 on Google Maps (199 reviews).', { michelin: 'star1' }),
  place('appenzell-fine_dining-2', 'appenzell', 'fine_dining', 'Restaurant AZADI im Appenzell', 'Marktgasse 13, Appenzell, Switzerland', '비스트로. 구글 지도 평점 4.9(리뷰 342개).', 'Bistro. Rated 4.9 on Google Maps (342 reviews).'),
  place('appenzell-fine_dining-3', 'appenzell', 'fine_dining', 'Restaurant Maatplatz Appenzell', 'Kronengarten 2, Appenzell, Switzerland', '스위스 요리 레스토랑. 구글 지도 평점 4.9(리뷰 119개).', 'Swiss restaurant. Rated 4.9 on Google Maps (119 reviews).'),
  place('appenzell-fine_dining-4', 'appenzell', 'fine_dining', 'Little Italy Appenzell', 'Kaustrasse 183, Appenzell, Switzerland', '이탈리아 요리 레스토랑. 구글 지도 평점 4.7(리뷰 298개).', 'Italian restaurant. Rated 4.7 on Google Maps (298 reviews).'),
  place('appenzell-fine_dining-5', 'appenzell', 'fine_dining', 'Sonne Appenzell', 'Landsgemeindeplatz 1, Appenzell, Switzerland', '스위스 요리 레스토랑. 구글 지도 평점 4.4(리뷰 1067개).', 'Swiss restaurant. Rated 4.4 on Google Maps (1067 reviews).'),
  place('appenzell-bakery-1', 'appenzell', 'bakery', 'Bäckerei und Wirtschaft Drei Könige', 'Hauptgasse 24/26, Appenzell, Switzerland', '빵집. 구글 지도 평점 4.6(리뷰 700개).', 'Bakery. Rated 4.6 on Google Maps (700 reviews).'),
  place('appenzell-bakery-2', 'appenzell', 'bakery', 'BÖHLI Bäckerei-Confiserie', 'Gaiserstrasse 2, Appenzell, Switzerland', '빵집. 구글 지도 평점 4.6(리뷰 138개).', 'Bakery. Rated 4.6 on Google Maps (138 reviews).', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=B%C3%96HLI%20B%C3%A4ckerei-Confiserie&query_place_id=ChIJB7h_i30hm0cRuJUsj5nFHMY' }),
  place('appenzell-bakery-3', 'appenzell', 'bakery', 'Café-Confiserie Laimbacher', 'Weissbadstrasse 3, Appenzell, Switzerland', '과자점. 구글 지도 평점 4.4(리뷰 84개).', 'Pastry shop. Rated 4.4 on Google Maps (84 reviews).'),
  place('appenzell-cafe-1', 'appenzell', 'cafe', 'Restaurant Café Flade', 'Hauptgasse 32, Appenzell, Switzerland', '카페. 구글 지도 평점 4.4(리뷰 198개).', 'Café. Rated 4.4 on Google Maps (198 reviews).'),

  // —— davos: restaurants, bakeries and cafés (2026-11-29) ——
  place('davos-fine_dining-1', 'davos', 'fine_dining', 'Apollo', 'Grischa – DAS Hotel Davos, Talstrasse 3, Davos Platz, Switzerland', '현대 요리 레스토랑. 미쉐린 1스타. 구글 지도 평점 4.9(리뷰 68개).', 'Modern cuisine restaurant. One MICHELIN star. Rated 4.9 on Google Maps (68 reviews).', { michelin: 'star1' }),
  place('davos-fine_dining-2', 'davos', 'fine_dining', 'Restaurant Spina Davos', 'Spinerstrasse 9, Davos, Switzerland', '스위스 요리 레스토랑. 구글 지도 평점 4.8(리뷰 185개).', 'Swiss restaurant. Rated 4.8 on Google Maps (185 reviews).'),
  place('davos-fine_dining-3', 'davos', 'fine_dining', 'Restaurant Teufi', 'Dischmastrasse 113, Davos, Switzerland', '그릴 레스토랑. 구글 지도 평점 4.7(리뷰 647개).', 'Grill restaurant. Rated 4.7 on Google Maps (647 reviews).'),
  place('davos-fine_dining-4', 'davos', 'fine_dining', 'JODY\'S Restaurant & Bar', 'Promenade 56a, Davos, Switzerland', '현대 스페인 요리 레스토랑. 구글 지도 평점 4.6(리뷰 398개).', 'Contemporary Spanish restaurant. Rated 4.6 on Google Maps (398 reviews).'),
  place('davos-fine_dining-5', 'davos', 'fine_dining', 'Restaurant Bräma', 'Mattastrasse 11, Davos, Switzerland', '스위스 요리 레스토랑. 구글 지도 평점 4.6(리뷰 610개).', 'Swiss restaurant. Rated 4.6 on Google Maps (610 reviews).'),
  place('davos-bakery-1', 'davos', 'bakery', 'Bäckerei-Konditorei Ganz Heis', 'Promenade 26, Davos, Switzerland', '빵집. 구글 지도 평점 4.7(리뷰 183개).', 'Bakery. Rated 4.7 on Google Maps (183 reviews).'),
  place('davos-bakery-2', 'davos', 'bakery', 'Bäckerei-Konditorei-Café Weber', 'Promenade 148, Davos, Switzerland', '빵집. 구글 지도 평점 4.5(리뷰 1125개).', 'Bakery. Rated 4.5 on Google Maps (1125 reviews).'),
  place('davos-cafe-1', 'davos', 'cafe', 'flio coffee', 'Promenade 63, Davos, Switzerland', '스페셜티 커피 바. 구글 지도 평점 5.0(리뷰 89개).', 'Specialty coffee bar. Rated 5.0 on Google Maps (89 reviews).'),
  place('davos-cafe-2', 'davos', 'cafe', 'Kaffee Klatsch Davos am Platz', 'Promenade 38, Davos, Switzerland', '카페. 구글 지도 평점 4.4(리뷰 667개).', 'Café. Rated 4.4 on Google Maps (667 reviews).'),

  // —— fribourg: restaurants, bakeries and cafés (2026-11-29) ——
  place('fribourg-fine_dining-1', 'fribourg', 'fine_dining', 'Le Pérolles', 'Bd de Pérolles 1, Fribourg, Switzerland', '프랑스 요리 레스토랑. 미쉐린 1스타. 구글 지도 평점 4.8(리뷰 595개).', 'French restaurant. One MICHELIN star. Rated 4.8 on Google Maps (595 reviews).', { michelin: 'star1', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Le%20P%C3%A9rolles&query_place_id=ChIJ9fgU1J9pjkcRk-uxoN74XK0' }),
  place('fribourg-fine_dining-2', 'fribourg', 'fine_dining', 'Restaurant des Trois Tours', 'Rte de Bourguillon 15, Bourguillon, Switzerland', '부르기용에 있는 창작 요리 레스토랑. 미쉐린 1스타. 구글 지도 평점 4.8(리뷰 500개).', 'Creative restaurant in Bourguillon. One MICHELIN star. Rated 4.8 on Google Maps (500 reviews).', { michelin: 'star1' }),
  place('fribourg-fine_dining-3', 'fribourg', 'fine_dining', 'Au Chasseur', 'Rue de Lausanne 10, Fribourg, Switzerland', '레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.9(리뷰 243개).', 'Restaurant. Listed in the MICHELIN Guide. Rated 4.9 on Google Maps (243 reviews).'),
  place('fribourg-fine_dining-4', 'fribourg', 'fine_dining', 'Restaurant Hôtel de Ville', 'Grand-Rue 6, Fribourg, Switzerland', '현대 요리 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.8(리뷰 557개).', 'Modern cuisine restaurant. Listed in the MICHELIN Guide. Rated 4.8 on Google Maps (557 reviews).'),
  place('fribourg-fine_dining-5', 'fribourg', 'fine_dining', 'La Cène', 'Rue du Criblet 6, Fribourg, Switzerland', '레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.6(리뷰 457개).', 'Restaurant. Listed in the MICHELIN Guide. Rated 4.6 on Google Maps (457 reviews).'),
  place('fribourg-bakery-1', 'fribourg', 'bakery', 'Brut Labo', 'Rte des Bonnesfontaines 40, Fribourg, Switzerland', '빵집. 구글 지도 평점 4.8(리뷰 105개).', 'Bakery. Rated 4.8 on Google Maps (105 reviews).'),
  place('fribourg-bakery-2', 'fribourg', 'bakery', 'Saudan-Zurbuchen Boulangerie Pâtisserie', 'Rte de Villars 38, Fribourg, Switzerland', '빵집. 구글 지도 평점 4.4(리뷰 338개).', 'Bakery. Rated 4.4 on Google Maps (338 reviews).'),
  place('fribourg-cafe-1', 'fribourg', 'cafe', 'Mahalo coffee shop', 'Rue du Criblet 11, Fribourg, Switzerland', '스페셜티 커피 바. 구글 지도 평점 4.9(리뷰 447개).', 'Specialty coffee bar. Rated 4.9 on Google Maps (447 reviews).', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Mahalo%20coffee%20shop&query_place_id=ChIJ5zPmGoppjkcRhonG7S7OOaE' }),
  place('fribourg-cafe-2', 'fribourg', 'cafe', 'Café Populaire', 'Rue Saint-Michel 9, Fribourg, Switzerland', '카페. 구글 지도 평점 4.6(리뷰 804개).', 'Café. Rated 4.6 on Google Maps (804 reviews).'),

  // —— murten: restaurants, bakeries and cafés (2026-11-29) ——
  place('murten-fine_dining-1', 'murten', 'fine_dining', 'Käserei Murten - Restaurant & Bar', 'Rathausgasse 34, Murten, Switzerland', '레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.8(리뷰 568개).', 'Restaurant. Listed in the MICHELIN Guide. Rated 4.8 on Google Maps (568 reviews).'),
  place('murten-fine_dining-2', 'murten', 'fine_dining', 'Eintracht', 'Hauptgasse 19, Murten, Switzerland', '레스토랑. 구글 지도 평점 4.7(리뷰 341개).', 'Restaurant. Rated 4.7 on Google Maps (341 reviews).'),
  place('murten-fine_dining-3', 'murten', 'fine_dining', 'Reyna Restaurant', 'Hauptgasse 5, Murten, Switzerland', '레스토랑. 구글 지도 평점 4.7(리뷰 89개).', 'Restaurant. Rated 4.7 on Google Maps (89 reviews).'),
  place('murten-fine_dining-4', 'murten', 'fine_dining', 'La Brasserie', 'Hauptgasse 12, Murten, Switzerland', '브라세리. 구글 지도 평점 4.4(리뷰 972개).', 'Brasserie. Rated 4.4 on Google Maps (972 reviews).'),
  place('murten-fine_dining-5', 'murten', 'fine_dining', 'Bistrottino Restaurant', 'Hauptgasse 49/51, Murten, Switzerland', '비스트로. 구글 지도 평점 4.4(리뷰 1042개).', 'Bistro. Rated 4.4 on Google Maps (1042 reviews).'),
  place('murten-bakery-1', 'murten', 'bakery', 'Boulangerie Patisserie Guillaume Gilles', 'Rte du Péage 21, Murten, Switzerland', '빵집. 구글 지도 평점 4.6(리뷰 1502개).', 'Bakery. Rated 4.6 on Google Maps (1502 reviews).'),
  place('murten-cafe-1', 'murten', 'cafe', 'Cafe Berntor', 'Französische Kirchgasse 2, Murten, Switzerland', '카페. 구글 지도 평점 4.3(리뷰 91개).', 'Café. Rated 4.3 on Google Maps (91 reviews).'),

  // —— neuchatel: restaurants, bakeries and cafés (2026-11-29) ——
  place('neuchatel-fine_dining-1', 'neuchatel', 'fine_dining', 'Auberge d\'Hauterive - Restaurant Attimi', 'Rue de la Croix-d\'Or 9, Hauterive, Switzerland', '오테리브에 있는 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.9(리뷰 557개).', 'Restaurant in Hauterive. Listed in the MICHELIN Guide. Rated 4.9 on Google Maps (557 reviews).'),
  place('neuchatel-fine_dining-2', 'neuchatel', 'fine_dining', 'La Dispensa', 'Rue des Bercles 3, Neuchâtel, Switzerland', '이탈리아 요리 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.7(리뷰 634개).', 'Italian restaurant. Listed in the MICHELIN Guide. Rated 4.7 on Google Maps (634 reviews).'),
  place('neuchatel-fine_dining-3', 'neuchatel', 'fine_dining', 'Restaurant de l\'Hôtel DuPeyrou', 'Av. DuPeyrou 1, Neuchâtel, Switzerland', '현대 요리 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.6(리뷰 804개).', 'Modern cuisine restaurant. Listed in the MICHELIN Guide. Rated 4.6 on Google Maps (804 reviews).'),
  place('neuchatel-fine_dining-4', 'neuchatel', 'fine_dining', 'La Table du Palafitte', 'Rte des Gouttes-d\'Or 2, Neuchâtel, Switzerland', '현대 요리 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.4(리뷰 313개).', 'Modern cuisine restaurant. Listed in the MICHELIN Guide. Rated 4.4 on Google Maps (313 reviews).'),
  place('neuchatel-fine_dining-5', 'neuchatel', 'fine_dining', 'Cow Fusion', 'Rue de Saint-Nicolas 26, Neuchâtel, Switzerland', '퓨전 요리 레스토랑. 구글 지도 평점 4.8(리뷰 410개).', 'Fusion restaurant. Rated 4.8 on Google Maps (410 reviews).'),
  place('neuchatel-bakery-1', 'neuchatel', 'bakery', 'Le Monde de la Pâtisserie', 'Rue Jaquet-Droz 2, Neuchâtel, Switzerland', '과자점. 구글 지도 평점 5.0(리뷰 80개).', 'Pastry shop. Rated 5.0 on Google Maps (80 reviews).'),
  place('neuchatel-bakery-2', 'neuchatel', 'bakery', 'Tarterie Littoral', 'Rue Martenet, Neuchâtel, Switzerland', '과자점. 구글 지도 평점 4.7(리뷰 358개).', 'Pastry shop. Rated 4.7 on Google Maps (358 reviews).'),
  place('neuchatel-cafe-1', 'neuchatel', 'cafe', 'le coffice', 'Rue Saint-Maurice 9, Neuchâtel, Switzerland', '카페. 구글 지도 평점 4.8(리뷰 124개).', 'Café. Rated 4.8 on Google Maps (124 reviews).'),
  place('neuchatel-cafe-2', 'neuchatel', 'cafe', 'Crème', 'Rue du Seyon 24, Neuchâtel, Switzerland', '카페. 구글 지도 평점 4.7(리뷰 86개).', 'Café. Rated 4.7 on Google Maps (86 reviews).'),
  place('neuchatel-cafe-3', 'neuchatel', 'cafe', 'Alba Café', 'Rue du Bassin 12, Neuchâtel, Switzerland', '카페. 구글 지도 평점 4.6(리뷰 201개).', 'Café. Rated 4.6 on Google Maps (201 reviews).'),

  // —— vevey: restaurants, bakeries and cafés (2026-11-29) ——
  place('vevey-fine_dining-1', 'vevey', 'fine_dining', 'Le Lab By Adel & Niko', 'Rte de la Crottaz 5, Corseaux, Switzerland', '코르소에 있는 레스토랑. 미쉐린 빕 구르망. 구글 지도 평점 4.8(리뷰 152개).', 'Restaurant in Corseaux. MICHELIN Bib Gourmand. Rated 4.8 on Google Maps (152 reviews).', { michelin: 'bib' }),
  place('vevey-fine_dining-2', 'vevey', 'fine_dining', 'Là-Haut', 'Rue du Village 21, Chardonne, Switzerland', '샤르돈에 있는 레스토랑. 미쉐린 빕 구르망. 구글 지도 평점 4.8(리뷰 736개).', 'Restaurant in Chardonne. MICHELIN Bib Gourmand. Rated 4.8 on Google Maps (736 reviews).', { michelin: 'bib' }),
  place('vevey-fine_dining-3', 'vevey', 'fine_dining', 'Kaiseki by Manabu', 'Rue d\'Italie 49, Vevey, Switzerland', '일본 요리 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.8(리뷰 224개).', 'Japanese restaurant. Listed in the MICHELIN Guide. Rated 4.8 on Google Maps (224 reviews).'),
  place('vevey-fine_dining-4', 'vevey', 'fine_dining', 'EMOTIONS par Guy Ravet', 'Rue d\'Italie 1, Vevey, Switzerland', '현대 요리 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.7(리뷰 18개).', 'Modern cuisine restaurant. Listed in the MICHELIN Guide. Rated 4.7 on Google Maps (18 reviews).'),
  place('vevey-fine_dining-5', 'vevey', 'fine_dining', 'Les Ateliers', 'Rue des Deux-Gares 6a, Vevey, Switzerland', '레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.6(리뷰 255개).', 'Restaurant. Listed in the MICHELIN Guide. Rated 4.6 on Google Maps (255 reviews).'),
  place('vevey-bakery-1', 'vevey', 'bakery', 'Boulangerie Bread Store', 'Rue des Deux-Marchés 22, Vevey, Switzerland', '빵집. 구글 지도 평점 4.7(리뷰 368개).', 'Bakery. Rated 4.7 on Google Maps (368 reviews).'),
  place('vevey-bakery-2', 'vevey', 'bakery', 'Lisbonne', 'Ruelle des Anciens-Fossés 9, Vevey, Switzerland', '과자점. 구글 지도 평점 4.5(리뷰 261개).', 'Pastry shop. Rated 4.5 on Google Maps (261 reviews).'),
  place('vevey-bakery-3', 'vevey', 'bakery', 'Tea-Room Les Moulins', 'Rue des Moulins 19, Vevey, Switzerland', '찻집. 구글 지도 평점 4.3(리뷰 167개).', 'Tea room. Rated 4.3 on Google Maps (167 reviews).'),
  place('vevey-bakery-4', 'vevey', 'bakery', 'Boulangerie Baba O\'Room', 'Rue d\'Italie 53, Vevey, Switzerland', '빵집. 구글 지도 평점 4.3(리뷰 482개).', 'Bakery. Rated 4.3 on Google Maps (482 reviews).'),
  place('vevey-cafe-1', 'vevey', 'cafe', 'Eleven Coffee Vevey', 'Rue du Théâtre 9, Vevey, Switzerland', '스페셜티 커피 바. 구글 지도 평점 4.9(리뷰 405개).', 'Specialty coffee bar. Rated 4.9 on Google Maps (405 reviews).'),

  // —— sion: restaurants, bakeries and cafés (2026-11-29) ——
  place('sion-fine_dining-1', 'sion', 'fine_dining', 'La Sitterie', 'Rte du Rawyl 41, Sion, Switzerland', '지역 요리 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.9(리뷰 341개).', 'Regional cooking restaurant. Listed in the MICHELIN Guide. Rated 4.9 on Google Maps (341 reviews).'),
  place('sion-fine_dining-2', 'sion', 'fine_dining', 'Ferme-Asile, Le Restaurant', 'Allée de la Ferme-Asile 1, Sion, Switzerland', '레스토랑. 구글 지도 평점 4.7(리뷰 839개).', 'Restaurant. Rated 4.7 on Google Maps (839 reviews).'),
  place('sion-fine_dining-3', 'sion', 'fine_dining', 'L\'Enclos de Valère', 'Rue des Châteaux 18, Sion, Switzerland', '스위스 요리 레스토랑. 구글 지도 평점 4.7(리뷰 665개).', 'Swiss restaurant. Rated 4.7 on Google Maps (665 reviews).'),
  place('sion-fine_dining-4', 'sion', 'fine_dining', 'Café des Châteaux', 'Rue des Châteaux 3, Sion, Switzerland', '비스트로. 구글 지도 평점 4.7(리뷰 471개).', 'Bistro. Rated 4.7 on Google Maps (471 reviews).'),
  place('sion-fine_dining-5', 'sion', 'fine_dining', 'Brasserie du Grand Pont', 'Rue du Grand-Pont 6, Sion, Switzerland', '브라세리. 구글 지도 평점 4.5(리뷰 1483개).', 'Brasserie. Rated 4.5 on Google Maps (1483 reviews).'),
  place('sion-bakery-1', 'sion', 'bakery', 'The Bakery', 'Rue de la Dixence 45, Sion, Switzerland', '빵집. 구글 지도 평점 4.9(리뷰 122개).', 'Bakery. Rated 4.9 on Google Maps (122 reviews).'),
  place('sion-bakery-2', 'sion', 'bakery', 'Café-boulangerie æmé', 'Rue des Odyssées 6A, Sion, Switzerland', '빵집. 구글 지도 평점 4.8(리뷰 216개).', 'Bakery. Rated 4.8 on Google Maps (216 reviews).'),
  place('sion-bakery-3', 'sion', 'bakery', 'Signature Switzerland Sion', 'Rue du Grand-Pont 4, Sion, Switzerland', '과자점. 구글 지도 평점 4.4(리뷰 82개).', 'Pastry shop. Rated 4.4 on Google Maps (82 reviews).'),
  place('sion-cafe-1', 'sion', 'cafe', 'Coffee By Chris', 'Rue des Sémaphores 3a, Sion, Switzerland', '스페셜티 커피 바. 구글 지도 평점 4.8(리뷰 101개).', 'Specialty coffee bar. Rated 4.8 on Google Maps (101 reviews).'),
  place('sion-cafe-2', 'sion', 'cafe', 'LE BREAK - Crêperie & Café', 'Rue des Sémaphores 9b, Sion, Switzerland', '카페. 구글 지도 평점 4.8(리뷰 218개).', 'Café. Rated 4.8 on Google Maps (218 reviews).'),
  place('sion-cafe-3', 'sion', 'cafe', 'Troquet sion', 'Rue des Remparts 5, Sion, Switzerland', '카페. 구글 지도 평점 4.3(리뷰 88개).', 'Café. Rated 4.3 on Google Maps (88 reviews).'),

  // —— saas-fee: restaurants, bakeries and cafés (2026-11-29) ——
  place('saas-fee-fine_dining-1', 'saas-fee', 'fine_dining', 'Brasserie 1809', 'The Capra Hotel, Lomattenstrasse 6, Saas-Fee, Switzerland', '브라세리. 미쉐린 가이드 소개. 구글 지도 평점 4.7(리뷰 15개).', 'Brasserie. Listed in the MICHELIN Guide. Rated 4.7 on Google Maps (15 reviews).'),
  place('saas-fee-fine_dining-2', 'saas-fee', 'fine_dining', 'Restaurant STEINBOCK Saas-Fee', 'Untere Dorfstrasse 62, Saas-Fee, Switzerland', '스위스 요리 레스토랑. 구글 지도 평점 4.5(리뷰 560개).', 'Swiss restaurant. Rated 4.5 on Google Maps (560 reviews).', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Restaurant%20STEINBOCK%20Saas-Fee&query_place_id=ChIJ-eiadqNFj0cRz1DbrFzJzZU' }),
  place('saas-fee-fine_dining-3', 'saas-fee', 'fine_dining', 'Restaurant Vieux-Chalet', 'Untere Dorfstrasse 30, Saas-Fee, Switzerland', '스위스 요리 레스토랑. 구글 지도 평점 4.5(리뷰 499개).', 'Swiss restaurant. Rated 4.5 on Google Maps (499 reviews).'),
  place('saas-fee-bakery-1', 'saas-fee', 'bakery', 'Backstübli Bäckerei Tea Room Saas-Fee', 'Obere Dorfstrasse 43, Saas-Fee, Switzerland', '빵집. 구글 지도 평점 4.8(리뷰 87개).', 'Bakery. Rated 4.8 on Google Maps (87 reviews).'),
  place('saas-fee-cafe-1', 'saas-fee', 'cafe', 'Summit Coffee & Lounge', 'Obere Dorfstrasse 38, Saas-Fee, Switzerland', '카페. 구글 지도 평점 4.7(리뷰 215개).', 'Café. Rated 4.7 on Google Maps (215 reviews).'),
  place('saas-fee-cafe-2', 'saas-fee', 'cafe', '12-inch CofFee', 'Untere Dorfstrasse 42, Saas-Fee, Switzerland', '스페셜티 커피 바. 구글 지도 평점 4.6(리뷰 229개).', 'Specialty coffee bar. Rated 4.6 on Google Maps (229 reviews).'),

  // —— leukerbad: restaurants, bakeries and cafés (2026-11-29) ——
  place('leukerbad-fine_dining-1', 'leukerbad', 'fine_dining', 'Restaurant Waldhaus', 'Promenade 25, Leukerbad, Switzerland', '레스토랑. 구글 지도 평점 4.9(리뷰 480개).', 'Restaurant. Rated 4.9 on Google Maps (480 reviews).'),
  place('leukerbad-fine_dining-2', 'leukerbad', 'fine_dining', 'Restaurant Sternen', 'Sternengässi 6, Leukerbad, Switzerland', '스위스 요리 레스토랑. 구글 지도 평점 4.7(리뷰 544개).', 'Swiss restaurant. Rated 4.7 on Google Maps (544 reviews).'),
  place('leukerbad-fine_dining-3', 'leukerbad', 'fine_dining', '51° Restaurant', 'Kurparkstrasse 44, Leukerbad, Switzerland', '레스토랑. 구글 지도 평점 4.6(리뷰 200개).', 'Restaurant. Rated 4.6 on Google Maps (200 reviews).'),
  place('leukerbad-fine_dining-4', 'leukerbad', 'fine_dining', 'Restaurant 1411 Lounge Leukerbad', 'Dorfstrasse 1, Leukerbad, Switzerland', '레스토랑. 구글 지도 평점 4.6(리뷰 854개).', 'Restaurant. Rated 4.6 on Google Maps (854 reviews).'),
  place('leukerbad-fine_dining-5', 'leukerbad', 'fine_dining', 'Trattoria Ciacco', 'Dorfplatz 1, Leukerbad, Switzerland', '이탈리아 요리 레스토랑. 구글 지도 평점 4.6(리뷰 164개).', 'Italian restaurant. Rated 4.6 on Google Maps (164 reviews).'),

  // —— andermatt: restaurants, bakeries and cafés (2026-11-29) ——
  place('andermatt-fine_dining-1', 'andermatt', 'fine_dining', 'The Japanese Restaurant', 'The Chedi Andermatt, Gotthardstrasse 4, Andermatt, Switzerland', '일본 요리 레스토랑. 미쉐린 3스타. 구글 지도 평점 4.5(리뷰 103개).', 'Japanese restaurant. Three MICHELIN stars. Rated 4.5 on Google Maps (103 reviews).', { michelin: 'star3' }),
  place('andermatt-fine_dining-2', 'andermatt', 'fine_dining', 'Ochsen', 'Gotthardstrasse 72, Andermatt, Switzerland', '스위스 요리 레스토랑. 구글 지도 평점 4.7(리뷰 434개).', 'Swiss restaurant. Rated 4.7 on Google Maps (434 reviews).'),
  place('andermatt-fine_dining-3', 'andermatt', 'fine_dining', 'Di Alt Apothek', 'Gotthardstrasse 58, Andermatt, Switzerland', '레스토랑. 구글 지도 평점 4.7(리뷰 246개).', 'Restaurant. Rated 4.7 on Google Maps (246 reviews).'),
  place('andermatt-fine_dining-4', 'andermatt', 'fine_dining', 'Spycher Young Gastro', 'Gotthardstrasse 65, Andermatt, Switzerland', '피자 식당. 구글 지도 평점 4.6(리뷰 885개).', 'Pizza restaurant. Rated 4.6 on Google Maps (885 reviews).'),
  place('andermatt-fine_dining-5', 'andermatt', 'fine_dining', 'Toutoune', 'Gotthardstrasse 91, Andermatt, Switzerland', '스위스 요리 레스토랑. 구글 지도 평점 4.5(리뷰 839개).', 'Swiss restaurant. Rated 4.5 on Google Maps (839 reviews).'),
  place('andermatt-bakery-1', 'andermatt', 'bakery', 'Restaurant Biselli', 'Piazza Gottardo, Andermatt, Switzerland', '빵집. 구글 지도 평점 4.4(리뷰 296개).', 'Bakery. Rated 4.4 on Google Maps (296 reviews).'),
  place('andermatt-cafe-1', 'andermatt', 'cafe', 'Mundart Café', 'Gotthardstrasse 109, Andermatt, Switzerland', '카페. 구글 지도 평점 5.0(리뷰 81개).', 'Café. Rated 5.0 on Google Maps (81 reviews).'),

  // —— winterthur ——
  place('winterthur-fine_dining-1', 'winterthur', 'fine_dining', 'Menoir', 'Römerstrasse 159, 8404 Winterthur', '제철 재료로 요리하는 레스토랑. 미쉐린 가이드 선정.', 'Seasonal cooking. In the MICHELIN Guide.'),
  place('winterthur-fine_dining-2', 'winterthur', 'fine_dining', 'Rosa Pulver', 'Steinberggasse 52, 8400 Winterthur', '구시가의 모던 요리 레스토랑. 미쉐린 가이드 선정.', 'Modern cooking in the old town. In the MICHELIN Guide.'),

  // —— vitznau ——
  place('vitznau-fine_dining-1', 'vitznau', 'fine_dining', 'focus ATELIER', 'Seestrasse 18, 6354 Vitznau', '호숫가 호텔의 창의적인 프랑스 요리. 미쉐린 2스타.', 'Creative French cooking at a lakeside hotel. Two Michelin stars.', { michelin: 'star2' }),
  place('vitznau-fine_dining-2', 'vitznau', 'fine_dining', 'PRISMA Expérience', 'Seestrasse 18, 6354 Vitznau', '아시아와 서양 요리를 섞은 호숫가 레스토랑. 미쉐린 가이드 선정.', 'Asian and Western cooking by the lake. In the MICHELIN Guide.'),

  // —— sursee ——
  place('sursee-fine_dining-1', 'sursee', 'fine_dining', 'Chez Be', 'Mühleplatz 11, 6210 Sursee', '구시가의 지중해 요리 레스토랑. 미쉐린 가이드 선정.', 'Mediterranean cooking in the old town. In the MICHELIN Guide.'),

  // —— bad-ragaz ——
  place('bad-ragaz-fine_dining-1', 'bad-ragaz', 'fine_dining', 'Sven Wassmer Memories', 'Bernhard-Simon-Strasse 2, 7310 Bad Ragaz', '스벤 바스머 셰프의 창의 요리. 미쉐린 3스타.', 'Sven Wassmer’s creative cooking. Three Michelin stars.', { michelin: 'star3' }),
  place('bad-ragaz-fine_dining-2', 'bad-ragaz', 'fine_dining', 'verve by sven', 'Bernhard-Simon-Strasse 2, 7310 Bad Ragaz', '같은 호텔의 모던 요리 레스토랑. 미쉐린 1스타.', 'Modern cooking in the same resort. One Michelin star.', { michelin: 'star1' }),
  place('bad-ragaz-fine_dining-3', 'bad-ragaz', 'fine_dining', 'Rössli', 'Freihofweg 3, 7310 Bad Ragaz', '인터내셔널 요리 레스토랑. 미쉐린 가이드 선정.', 'International cooking. In the MICHELIN Guide.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Restaurant%20R%C3%B6ssli%20Bad%20Ragaz&query_place_id=ChIJ76Y8tIXLhEcRU1w81zONCLI' }),

  // —— walenstadt ——
  place('walenstadt-fine_dining-1', 'walenstadt', 'fine_dining', 'Löwen', 'Seestrasse 20, 8880 Walenstadt', '지역 요리 레스토랑. 미쉐린 가이드 선정.', 'Regional cooking. In the MICHELIN Guide.'),

  // —— la-chaux-de-fonds ——
  place('la-chaux-de-fonds-fine_dining-1', 'la-chaux-de-fonds', 'fine_dining', 'Luciole Restaurant', 'Rue Daniel-Jeanrichard 19, 2300 La Chaux-de-Fonds', '지역 재료로 요리하는 레스토랑. 미쉐린 가이드 선정.', 'Regional cooking. In the MICHELIN Guide.'),

  // —— le-locle ——
  place('le-locle-fine_dining-1', 'le-locle', 'fine_dining', 'Auberge du Prévoux', 'Le Prévoux 10, 2400 Le Locle', '시골 여관의 클래식 프랑스 요리. 미쉐린 가이드 선정.', 'Classic French cooking at a country inn. In the MICHELIN Guide.'),

  // —— carouge ——
  place('carouge-fine_dining-1', 'carouge', 'fine_dining', 'Bistrot du Lion d’Or', 'Rue Ancienne 53, 1227 Carouge', '클래식 프랑스 비스트로. 미쉐린 빕 구르망.', 'Classic French bistro. Michelin Bib Gourmand.', { michelin: 'bib' }),
  place('carouge-fine_dining-2', 'carouge', 'fine_dining', 'L’Artichaut', 'Quai du Cheval-Blanc 9, 1227 Carouge', '모던 프랑스 요리 레스토랑. 미쉐린 가이드 선정.', 'Modern French cooking. In the MICHELIN Guide.'),
]
