import { place } from './placeFactory'
import type { Place } from '../types'

export const placesMEExtra: Place[] = [
  // —— kotor ——
  place('kotor-fine_dining-1', 'kotor', 'fine_dining', 'Galion', 'Njegoseva, 85339 Kotor, Montenegro', '마리나 너머 구시가가 보이는 바닷가 해산물 레스토랑. 겨울에는 대개 문을 닫습니다.', 'Waterfront seafood restaurant looking across the marina to the old town; usually closed in winter.'),
  place('kotor-fine_dining-2', 'kotor', 'fine_dining', 'Konoba Scala Santa', 'Stari Grad 295, Kotor', '1931년 문을 연 코토르에서 가장 오래된 식당. 17세기 저택의 돌 아치 1층에서 해산물을 냅니다.', 'Kotor\'s oldest restaurant, opened in 1931, serving seafood in the stone-vaulted ground floor of a 17th-century palazzo.'),
  place('kotor-fine_dining-3', 'kotor', 'fine_dining', 'Konoba Cesarica', 'Stari Grad 375, Kotor', '구시가 조용한 골목의 해산물 식당. 생선과 홍합 요리를 냅니다.', 'Seafood restaurant on a quiet old-town lane, serving fish and mussels.'),

  place('kotor-bakery-2', 'kotor', 'bakery', 'Senso Bakery', 'Old Town 360, Kotor', '구시가의 4석짜리 작은 가족 카페. 피스타치오 크림 크루아상이 유명합니다.', 'Tiny four-seat family café in the old town, known for croissants with pistachio cream.'),
  place('kotor-bakery-3', 'kotor', 'bakery', 'Patisserie by Wine House', 'Stari Grad 488, Kotor', '구시가 좁은 골목 옆의 작은 파티세리. 크루아상과 직접 구운 타르트·케이크를 냅니다.', 'Small patisserie by one of the old town\'s narrowest lanes, with croissants and home-baked tarts and cakes.'),

  place('kotor-cafe-1', 'kotor', 'cafe', 'CAVE Coffee Specialty', 'TC Kamelija, Trg Mata Petrovića, 85330 Kotor, Montenegro', '카멜리야 쇼핑센터의 스페셜티 커피 키오스크. 플랫화이트가 호평을 받고 현금만 받는다는 후기가 있습니다.', 'Specialty coffee kiosk in the Kamelija shopping centre; the flat white is praised, and reviews say cash only.'),
  place('kotor-cafe-2', 'kotor', 'cafe', 'Forza Cafe', 'Armory square, 85330 Kotor, Montenegro', '구시가 가장 큰 광장의 카페. 진열장 가득한 케이크와 크렘슈니테가 인기입니다.', 'Café on the old town\'s biggest square, known for its large cake display and kremšnita.'),

  // —— budva ——
  place('budva-fine_dining-1', 'budva', 'fine_dining', 'Rivijera Restaurant', '16 Njegoševa, Budva', '구시가의 몬테네그로 전통 요리 식당. 소고기 스튜와 수제 파스타가 추천됩니다.', 'Old Town restaurant serving traditional Montenegrin food; the beef stew with homemade pasta is recommended.'),
  place('budva-fine_dining-2', 'budva', 'fine_dining', 'Jadran', 'Slovenska obala, 85310 Budva, Montenegro', '40년 넘은 해변 해산물 레스토랑. 스베티 니콜라 섬이 보이고 그날 잡은 생선을 골라 먹습니다.', 'Waterfront seafood restaurant of over 40 years facing Sveti Nikola island; pick your fish from the day\'s catch.', { image: '/places/budva-fine_dining-2.jpg' }),
  place('budva-fine_dining-5', 'budva', 'fine_dining', 'Piano Nobile', '7 Cara Dušana, Budva', '구시가의 야외 좌석 레스토랑. 버거와 파스타가 인기입니다.', 'Old Town restaurant with outdoor seating, popular for burgers and pasta.'),
  place('budva-cafe-1', 'budva', 'cafe', 'Monteco Cafe', 'The Old Bakery Residences, 85310 Budva, Montenegro', '올드 베이커리 레지던스 1층의 코워킹 겸 카페. 평일에만 엽니다.', 'Coworking space and café on the first floor of the Old Bakery Residences; open weekdays only.'),
  place('budva-cafe-2', 'budva', 'cafe', 'Caffe Fiorino Budva', '20 Stjepana Mitrova Ljubiše, Budva', '구시가의 작은 카페. 치즈케이크와 밀크셰이크가 인기이고 그늘진 자리가 있습니다.', 'Small Old Town café popular for cheesecakes and milkshakes, with a shaded corner.'),
  place('budva-cafe-3', 'budva', 'cafe', 'North Coffee Shop', 'Stefan Mitrov Ljubiša, 85313 Budva, Montenegro', '구시가 한가운데의 아늑한 커피숍. 고양이가 살고 플랫화이트가 인기입니다.', 'Cosy coffee shop in the heart of the Old Town with a resident cat; the flat white is popular.'),
  place('budva-cafe-4', 'budva', 'cafe', 'Akacia Coffee Budva', '36 Blaža Jovanovića, Budva', '직접 원두를 볶는 스페셜티 커피숍 겸 브런치 카페. 목요일은 쉽니다.', 'Specialty coffee roastery and brunch café; closed Thursdays.'),
  place('budva-korean-1', 'budva', 'korean', 'Korean Food Montenegro', 'Ulica 13. Jula 4, Budva', '부드바의 한식당. 비빔밥이 가장 호평을 받습니다.', 'Korean restaurant in Budva; the bibimbap gets the best reviews.'),

  // —— podgorica ——
  place('podgorica-fine_dining-1', 'podgorica', 'fine_dining', 'Konoba \'Lanterna\' Podgorica', 'Kralja Nikole 36, Podgorica', '1630년에 지은 옛 가옥 안의 레스토랑. 화덕 피자와 지역 요리를 내고 일요일엔 음악 공연이 열립니다.', 'Restaurant in a house dating from 1630, with stone-oven pizza and local dishes; music on Sundays.'),
  place('podgorica-fine_dining-2', 'podgorica', 'fine_dining', 'Pod Volat', 'Trg Vojvode Bećira Osmanagića 1, Podgorica', '시계탑 옆 스타라 바로시의 오래된 전통 식당. 푸짐한 모둠 그릴이 유명합니다.', 'Long-running traditional restaurant by the Clock Tower in Stara Varoš, known for its huge mixed grill.'),
  place('podgorica-fine_dining-3', 'podgorica', 'fine_dining', 'SPAGO', 'Radoja Dakića 35, Podgorica', '이탈리아 레스토랑. 피자와 크럼블 디저트가 호평을 받습니다.', 'Italian restaurant praised for its pizza and crumble desserts.'),
  place('podgorica-fine_dining-4', 'podgorica', 'fine_dining', 'Diplomat Restoran', 'Miljana Vukova 7, Podgorica', '몬테네그로 특선과 국제 요리를 내는 레스토랑. 퍼프 페이스트리 스테이크가 인기입니다.', 'Restaurant serving Montenegrin specialities and international dishes; the steak in puff pastry is popular.'),
  place('podgorica-bakery-2', 'podgorica', 'bakery', 'Pekara BITE Bakery', 'Svetozara Markovića 31, Podgorica', '포드고리차의 동네 빵집.', 'Neighbourhood bakery in Podgorica.'),
  place('podgorica-cafe-1', 'podgorica', 'cafe', 'ZRNO', 'Rimski Trg 2, Podgorica', '로마 광장의 커피 바. 원두를 골라 마실 수 있고 실내외 자리가 넉넉합니다.', 'Coffee bar on Roman Square where you can pick your beans, with plenty of indoor and outdoor seating.'),

  // —— herceg-novi ——
  place('herceg-novi-fine_dining-1', 'herceg-novi', 'fine_dining', 'Konoba Feral', 'Vasa Ćukovića 4, Herceg Novi', '가족이 운영하는 구시가의 해산물 코노바. 생선 수프와 먹물 리소토가 인기입니다.', 'Family-run old-town seafood konoba; fish soup and black risotto are favourites.'),
  place('herceg-novi-fine_dining-2', 'herceg-novi', 'fine_dining', 'Amber restaurant', 'Mića Vavića bb, 85340 Herceg Novi, Montenegro', '토플라 강가의 300년 된 물레방앗간 건물에 있는 조지아 레스토랑. 하차푸리와 힌칼리가 인기입니다.', 'Georgian restaurant in a 300-year-old mill building by the river at Topla; khachapuri and khinkali are favourites.'),
  place('herceg-novi-fine_dining-3', 'herceg-novi', 'fine_dining', 'Tri Lipe', 'Stepenište Iva Andrića 28, Herceg Novi', '보리수 세 그루 그늘 아래 테라스가 있는 몬테네그로 전통 식당. 그릴 고기와 해산물이 대표입니다.', 'Traditional Montenegrin restaurant with a terrace shaded by three linden trees; grilled meat and seafood.'),
  place('herceg-novi-fine_dining-4', 'herceg-novi', 'fine_dining', 'Konoba Kruso Herceg Novi', 'Šetalište 5. Danica, 85340 Herceg Novi, Montenegro', '바닷가 산책로의 레스토랑 겸 카페·피자집. 해산물과 테라스 전망이 호평을 받습니다.', 'Seafront promenade restaurant, café and pizzeria, praised for seafood and terrace views.'),

  place('herceg-novi-bakery-1', 'herceg-novi', 'bakery', 'Peter\'s Pie & Coffee', 'Šetalište Pet Danica 18A, Herceg Novi', '바다 산책로의 작은 카페. 직접 만든 파이·수프·디저트와 채식 메뉴를 냅니다.', 'Small café on the seafront promenade with homemade pies, soups, desserts and vegetarian options.'),
  place('herceg-novi-cafe-2', 'herceg-novi', 'cafe', 'Do-Do Café', '36 Šetalište Pet Danica, Herceg Novi', '슈크베르 항구 산책로의 카페. 젤라토와 브런치, 스무디를 냅니다.', 'Café on the promenade by Škver harbour serving gelato, brunch and smoothies.'),
  place('herceg-novi-cafe-3', 'herceg-novi', 'cafe', 'FABRIKA COFFEE Herceg Novi', '13 Njegoševa, Herceg Novi', '구시가의 스페셜티 로스터리 카페. 목련 나무 아래 안뜰 자리가 있습니다.', 'Specialty roastery café in the old town with a courtyard under a big magnolia.'),
  place('herceg-novi-cafe-4', 'herceg-novi', 'cafe', 'Koffein Specialty coffee shop', '2 Stepeniste 28 oktobra, Herceg Novi', '니콜라 주르코비치 광장으로 오르는 계단의 스페셜티 커피숍. 니트로 커피도 있습니다.', 'Specialty coffee shop on the steps up to Nikola Đurković Square, with nitro coffee too.'),
  place('herceg-novi-cafe-5', 'herceg-novi', 'cafe', 'Coffee Novi', '106 Njegoševa, Herceg Novi', '필터 커피가 대표인 커피숍. 컵을 가져가면 10% 할인해 줍니다.', 'Coffee shop best known for filter coffee; 10% off if you bring your own cup.'),

  // —— cetinje: restaurants, bakeries and cafés (2026-11-07) ——
  place('cetinje-fine_dining-1', 'cetinje', 'fine_dining', 'Verige Restaurant', 'Mojkovačka bb (Donji kraj 24), 81250 Cetinje, Montenegro', '고기 요리로 이름난 몬테네그로 식당.', 'Montenegrin restaurant known for its grilled meats.'),
  place('cetinje-fine_dining-2', 'cetinje', 'fine_dining', 'Kole Restaurant', 'Bulevar Crnogorskih junaka 12, 81250 Cetinje, Montenegro', '몬테네그로 가정식 식당.', 'Restaurant serving Montenegrin home cooking.'),
  place('cetinje-fine_dining-3', 'cetinje', 'fine_dining', 'Restoran TavèRna', 'Baja Pivljanina 61, 81250 Cetinje, Montenegro', '시내의 몬테네그로 요리 식당.', 'Montenegrin restaurant in town.'),
  place('cetinje-fine_dining-4', 'cetinje', 'fine_dining', 'Konoba Korzo', 'Njegoševa 24, 81250 Cetinje, Montenegro', '중심 거리의 작은 선술집 식당.', 'Small tavern on the main street.'),
  place('cetinje-fine_dining-5', 'cetinje', 'fine_dining', 'National Restaurant Belveder', 'Cetinje, Montenegro', '시내 외곽 전망 좋은 곳의 전통 요리 식당.', 'Traditional restaurant with views on the edge of town.'),

  // —— zabljak: restaurants, bakeries and cafés (2026-11-07) ——
  place('zabljak-fine_dining-1', 'zabljak', 'fine_dining', 'Krčma Nostalgija', 'Vuka Karadžića, 84220 Žabljak, Montenegro', '산골 분위기의 몬테네그로 요리 선술집.', 'Mountain-style tavern serving Montenegrin food.'),
  place('zabljak-fine_dining-2', 'zabljak', 'fine_dining', 'Restaurant Or\'O', 'Njegoševa, 84220 Žabljak, Montenegro', '시내 중심의 식당.', 'Restaurant in the town centre.'),
  place('zabljak-fine_dining-3', 'zabljak', 'fine_dining', 'Podgora', 'Božidara Žugića, 84220 Žabljak, Montenegro', '산악 지방 전통 요리 식당.', 'Restaurant serving traditional mountain dishes.'),

  // —— ulcinj: restaurants, bakeries and cafés (2026-11-07) ——
  place('ulcinj-fine_dining-1', 'ulcinj', 'fine_dining', 'Restaurant Dulcinea 1984', '85360 Ulcinj, Montenegro', '해산물로 이름난 레스토랑.', 'Restaurant known for its seafood.'),
  place('ulcinj-fine_dining-2', 'ulcinj', 'fine_dining', 'Konoba Barutana', '85360 Ulcinj, Montenegro', '구시가 근처의 지중해 요리 선술집.', 'Mediterranean tavern near the old town.'),
  place('ulcinj-fine_dining-3', 'ulcinj', 'fine_dining', 'Terra Promessa', '85360 Ulcinj, Montenegro', '해산물 레스토랑.', 'Seafood restaurant.'),
  place('ulcinj-cafe-1', 'ulcinj', 'cafe', 'Coda Pastry & Brunch', '85360 Ulcinj, Montenegro', '페이스트리와 브런치를 내는 카페.', 'Café serving pastries and brunch.'),
  place('ulcinj-cafe-2', 'ulcinj', 'cafe', 'Buongiorno Caffe', 'Rruga Vëllezërit Frashëri, 85360 Ulcinj, Montenegro', '시내의 카페 겸 비스트로.', 'Café-bistro in town.'),
  place('ulcinj-bakery-1', 'ulcinj', 'bakery', 'Univers Bakery', 'Kodre, 85360 Ulcinj, Montenegro', '동네 빵집.', 'Neighbourhood bakery.'),

  // —— perast: restaurants, bakeries and cafés (2026-11-07) ——
  place('perast-fine_dining-1', 'perast', 'fine_dining', 'Restaurant Conte', 'Ul. Marka Martinovića bb, 85336 Perast, Montenegro', '바닷가 호텔의 지중해 요리 레스토랑.', 'Mediterranean restaurant in a waterfront hotel.'),
  place('perast-fine_dining-2', 'perast', 'fine_dining', 'Perast Bistro', 'Obala Marka Martinovića bb, 85336 Perast, Montenegro', '바닷가의 피자·비스트로.', 'Waterfront bistro and pizzeria.'),
  place('perast-fine_dining-3', 'perast', 'fine_dining', 'Calletta', '85336 Perast, Montenegro', '마을 안 작은 식당 겸 바.', 'Small restaurant and bar in the village.'),

  // —— niksic: restaurants, bakeries and cafés (2026-12-03) ——
  place('niksic-fine_dining-1', 'niksic', 'fine_dining', 'Restaurant Merak', '5. proleterske brigade, Nikšić, Montenegro', '레스토랑. 구글 지도 평점 4.7(리뷰 365개).', 'Restaurant. Rated 4.7 on Google Maps (365 reviews).'),
  place('niksic-fine_dining-2', 'niksic', 'fine_dining', 'Restoran Knjaz', 'Nikšić, Montenegro', '레스토랑. 구글 지도 평점 4.7(리뷰 186개).', 'Restaurant. Rated 4.7 on Google Maps (186 reviews).'),
  place('niksic-fine_dining-3', 'niksic', 'fine_dining', 'Konoba Vidikovac', 'Miločani bb, Nikšić, Montenegro', '동유럽 요리 레스토랑. 구글 지도 평점 4.7(리뷰 1429개).', 'Eastern European restaurant. Rated 4.7 on Google Maps (1429 reviews).'),
  place('niksic-fine_dining-4', 'niksic', 'fine_dining', 'Bistro Vuk', 'Dr Nika Miljanića, Nikšić, Montenegro', '비스트로. 구글 지도 평점 4.9(리뷰 89개).', 'Bistro. Rated 4.9 on Google Maps (89 reviews).'),
  place('niksic-fine_dining-5', 'niksic', 'fine_dining', 'Restaurant Trebjesa', 'Trebjesa, Nikšić, Montenegro', '레스토랑. 구글 지도 평점 4.7(리뷰 140개).', 'Restaurant. Rated 4.7 on Google Maps (140 reviews).'),
  place('niksic-bakery-1', 'niksic', 'bakery', 'La Parisienne', 'Njegoševa 10, Nikšić, Montenegro', '빵집. 구글 지도 평점 4.8(리뷰 276개).', 'Bakery. Rated 4.8 on Google Maps (276 reviews).'),
  place('niksic-bakery-2', 'niksic', 'bakery', 'Ginger Cakes', 'Trg Slobode 2, Nikšić, Montenegro', '케이크 가게. 구글 지도 평점 4.4(리뷰 312개).', 'Cake shop. Rated 4.4 on Google Maps (312 reviews).'),
  place('niksic-bakery-3', 'niksic', 'bakery', 'Pekara', 'Marka Miljanova, Nikšić, Montenegro', '빵집. 구글 지도 평점 4.5(리뷰 511개).', 'Bakery. Rated 4.5 on Google Maps (511 reviews).'),
  place('niksic-bakery-4', 'niksic', 'bakery', 'Wienerbrød Merlin', 'Nikšić, Montenegro', '디저트 가게. 구글 지도 평점 4.5(리뷰 81개).', 'Dessert shop. Rated 4.5 on Google Maps (81 reviews).'),
  place('niksic-cafe-1', 'niksic', 'cafe', 'Priča caffe bar', 'Trg Slobode, Nikšić, Montenegro', '카페 바. 구글 지도 평점 4.7(리뷰 115개).', 'Café-bar. Rated 4.7 on Google Maps (115 reviews).'),
  place('niksic-cafe-2', 'niksic', 'cafe', 'Blues Brothers Bar', 'Njegoševa 9, Nikšić, Montenegro', '카페 바. 구글 지도 평점 4.9(리뷰 141개).', 'Café-bar. Rated 4.9 on Google Maps (141 reviews).'),
  place('niksic-cafe-3', 'niksic', 'cafe', 'Lounge Bar Piatto', 'Bulevar Vuka Mićunovića, Nikšić, Montenegro', '카페. 구글 지도 평점 4.8(리뷰 489개).', 'Café. Rated 4.8 on Google Maps (489 reviews).'),
  place('niksic-cafe-4', 'niksic', 'cafe', 'Gastro Caffe Mašta', 'Dr Josipa Sladea 12, Nikšić, Montenegro', '카페. 구글 지도 평점 4.6(리뷰 97개).', 'Café. Rated 4.6 on Google Maps (97 reviews).'),

  // —— danilovgrad: restaurants, bakeries and cafés (2026-12-03) ——
  place('danilovgrad-fine_dining-1', 'danilovgrad', 'fine_dining', 'Alimento', 'Danilovgrad, Montenegro', '가족 식당. 구글 지도 평점 5.0(리뷰 208개).', 'Family restaurant. Rated 5.0 on Google Maps (208 reviews).'),
  place('danilovgrad-fine_dining-2', 'danilovgrad', 'fine_dining', 'Restoran Muštuluk', 'Ćurilac bb, Danilovgrad, Montenegro', '동유럽 요리 레스토랑. 구글 지도 평점 4.6(리뷰 384개).', 'Eastern European restaurant. Rated 4.6 on Google Maps (384 reviews).'),
  place('danilovgrad-fine_dining-3', 'danilovgrad', 'fine_dining', 'Restoran Mastika', 'Danilovgrad, Montenegro', '레스토랑. 구글 지도 평점 4.5(리뷰 292개).', 'Restaurant. Rated 4.5 on Google Maps (292 reviews).'),
  place('danilovgrad-fine_dining-4', 'danilovgrad', 'fine_dining', 'Picerija restoran Obala', 'Danilovgrad, Montenegro', '피자 식당. 구글 지도 평점 4.5(리뷰 212개).', 'Pizza restaurant. Rated 4.5 on Google Maps (212 reviews).'),
  place('danilovgrad-fine_dining-5', 'danilovgrad', 'fine_dining', 'Restoran i domaćinstvo Jovanović', 'Danilovgrad, Montenegro', '레스토랑. 구글 지도 평점 4.6(리뷰 142개).', 'Restaurant. Rated 4.6 on Google Maps (142 reviews).'),

  // —— risan: restaurants, bakeries and cafés (2026-12-03) ——
  place('risan-fine_dining-1', 'risan', 'fine_dining', 'Onogošt', 'Risan, Montenegro', '그릴 식당. 구글 지도 평점 4.6(리뷰 270개).', 'Grill restaurant. Rated 4.6 on Google Maps (270 reviews).'),
  place('risan-cafe-1', 'risan', 'cafe', 'Piccoletto', 'Risan, Montenegro', '커피숍. 구글 지도 평점 4.5(리뷰 91개).', 'Coffee shop. Rated 4.5 on Google Maps (91 reviews).'),

  // —— tivat: restaurants, bakeries and cafés (2026-12-03) ——
  place('tivat-fine_dining-1', 'tivat', 'fine_dining', 'Korzo Kitchen', 'Bogišići bb, Tivat, Montenegro', '레스토랑. 구글 지도 평점 4.9(리뷰 529개).', 'Restaurant. Rated 4.9 on Google Maps (529 reviews).'),
  place('tivat-fine_dining-2', 'tivat', 'fine_dining', 'Lumière Bistrot', 'Porto Montenegro, Tivat, Montenegro', '지중해 요리 레스토랑. 구글 지도 평점 4.9(리뷰 238개).', 'Mediterranean restaurant. Rated 4.9 on Google Maps (238 reviews).'),
  place('tivat-fine_dining-3', 'tivat', 'fine_dining', 'MILÃ Restaurant', 'Kapetana Marka Martinovića 3, Tivat, Montenegro', '아시아 요리 레스토랑. 구글 지도 평점 4.8(리뷰 574개).', 'Asian restaurant. Rated 4.8 on Google Maps (574 reviews).'),
  place('tivat-fine_dining-4', 'tivat', 'fine_dining', 'Sofi', 'Šetalište Kapetana Iva Vizina 28, Tivat, Montenegro', '레스토랑. 구글 지도 평점 4.7(리뷰 937개).', 'Restaurant. Rated 4.7 on Google Maps (937 reviews).'),
  place('tivat-fine_dining-5', 'tivat', 'fine_dining', 'Macaroni Handmade Pasta', 'Palih Boraca, Tivat, Montenegro', '이탈리아 요리 레스토랑. 구글 지도 평점 4.8(리뷰 1296개).', 'Italian restaurant. Rated 4.8 on Google Maps (1296 reviews).'),
  place('tivat-bakery-1', 'tivat', 'bakery', 'Pekara Davidović', 'II Dalmatinske, Tivat, Montenegro', '빵집. 구글 지도 평점 4.4(리뷰 328개).', 'Bakery. Rated 4.4 on Google Maps (328 reviews).'),
  place('tivat-bakery-2', 'tivat', 'bakery', 'Bakery Kordić', 'Kalimanjska 54, Tivat, Montenegro', '빵집. 구글 지도 평점 4.4(리뷰 337개).', 'Bakery. Rated 4.4 on Google Maps (337 reviews).'),
  place('tivat-bakery-3', 'tivat', 'bakery', 'Pekara Zupa', 'Zupa, Tivat, Montenegro', '빵집. 구글 지도 평점 4.5(리뷰 121개).', 'Bakery. Rated 4.5 on Google Maps (121 reviews).'),
  place('tivat-bakery-4', 'tivat', 'bakery', 'Bakery Seljanovo', 'Bokeljska, Tivat, Montenegro', '빵집. 구글 지도 평점 4.3(리뷰 206개).', 'Bakery. Rated 4.3 on Google Maps (206 reviews).'),
  place('tivat-bakery-5', 'tivat', 'bakery', 'Yummy', '21. Novembra 12a, Tivat, Montenegro', '디저트 가게. 구글 지도 평점 4.8(리뷰 151개).', 'Dessert shop. Rated 4.8 on Google Maps (151 reviews).'),
  place('tivat-cafe-1', 'tivat', 'cafe', 'Capulus Coffee', 'Kamelija 6, Tivat, Montenegro', '커피숍. 구글 지도 평점 4.9(리뷰 471개).', 'Coffee shop. Rated 4.9 on Google Maps (471 reviews).'),
  place('tivat-cafe-2', 'tivat', 'cafe', 'COVERY specialty coffee & bar', 'Seljanovo, Tivat, Montenegro', '커피숍. 구글 지도 평점 4.9(리뷰 261개).', 'Coffee shop. Rated 4.9 on Google Maps (261 reviews).'),
  place('tivat-cafe-3', 'tivat', 'cafe', 'Coffee Novi', 'Pod Kuk 2, Tivat, Montenegro', '커피숍. 구글 지도 평점 4.6(리뷰 182개).', 'Coffee shop. Rated 4.6 on Google Maps (182 reviews).'),
  place('tivat-cafe-4', 'tivat', 'cafe', 'Lotta', 'Porto Montenegro, Strada Navale, Tivat, Montenegro', '카페. 구글 지도 평점 4.7(리뷰 93개).', 'Café. Rated 4.7 on Google Maps (93 reviews).'),
  place('tivat-cafe-5', 'tivat', 'cafe', 'Caffe Vergnano 1882', 'Porto Montenegro, Tivat, Montenegro', '커피숍. 구글 지도 평점 4.5(리뷰 115개).', 'Coffee shop. Rated 4.5 on Google Maps (115 reviews).'),

  // —— sveti-stefan: restaurants, bakeries and cafés (2026-12-03) ——
  place('sveti-stefan-fine_dining-1', 'sveti-stefan', 'fine_dining', 'Paštrovića Dvori', 'Blizikuće bb, Sveti Stefan, Montenegro', '레스토랑. 구글 지도 평점 4.6(리뷰 798개).', 'Restaurant. Rated 4.6 on Google Maps (798 reviews).'),
  place('sveti-stefan-fine_dining-2', 'sveti-stefan', 'fine_dining', 'Bankada', 'Blizikuće bb, Sveti Stefan, Montenegro', '지중해 요리 레스토랑. 구글 지도 평점 4.5(리뷰 1271개).', 'Mediterranean restaurant. Rated 4.5 on Google Maps (1271 reviews).'),
  place('sveti-stefan-fine_dining-3', 'sveti-stefan', 'fine_dining', 'Konoba More', 'Obala 18, Pržno, Sveti Stefan, Montenegro', '생선 요리 레스토랑. 구글 지도 평점 4.7(리뷰 1506개).', 'Fish restaurant. Rated 4.7 on Google Maps (1506 reviews).'),
  place('sveti-stefan-fine_dining-4', 'sveti-stefan', 'fine_dining', 'Muse Restaurant & Bar', 'Vukice Mitrović, Sveti Stefan, Montenegro', '지중해 요리 레스토랑. 구글 지도 평점 4.3(리뷰 176개).', 'Mediterranean restaurant. Rated 4.3 on Google Maps (176 reviews).'),
  place('sveti-stefan-fine_dining-5', 'sveti-stefan', 'fine_dining', 'Konoba Zago', 'Obala 5, Pržno, Sveti Stefan, Montenegro', '지중해 요리 레스토랑. 구글 지도 평점 4.3(리뷰 210개).', 'Mediterranean restaurant. Rated 4.3 on Google Maps (210 reviews).'),
  place('sveti-stefan-cafe-1', 'sveti-stefan', 'cafe', 'St. Stefan Beach Bar', 'Sveti Stefan, Montenegro', '카페. 구글 지도 평점 4.5(리뷰 112개).', 'Café. Rated 4.5 on Google Maps (112 reviews).'),

  // —— petrovac: restaurants, bakeries and cafés (2026-12-03) ——
  place('petrovac-fine_dining-1', 'petrovac', 'fine_dining', 'Pellegrino', 'Obala 33, Petrovac na Moru, Montenegro', '레스토랑. 구글 지도 평점 4.7(리뷰 689개).', 'Restaurant. Rated 4.7 on Google Maps (689 reviews).'),
  place('petrovac-fine_dining-2', 'petrovac', 'fine_dining', 'Mali trg brunch & pizza', 'Ulica II 19, Petrovac na Moru, Montenegro', '피자 식당. 구글 지도 평점 4.7(리뷰 1125개).', 'Pizza restaurant. Rated 4.7 on Google Maps (1125 reviews).'),
  place('petrovac-fine_dining-3', 'petrovac', 'fine_dining', 'Restoran Orada', 'Ulica II, Petrovac na Moru, Montenegro', '레스토랑. 구글 지도 평점 4.6(리뷰 545개).', 'Restaurant. Rated 4.6 on Google Maps (545 reviews).'),
  place('petrovac-fine_dining-4', 'petrovac', 'fine_dining', 'Pinus Maritimum by Taste of Asia', 'Plaža Lučice, Petrovac na Moru, Montenegro', '아시아 요리 레스토랑. 구글 지도 평점 4.6(리뷰 1113개).', 'Asian restaurant. Rated 4.6 on Google Maps (1113 reviews).'),
  place('petrovac-fine_dining-5', 'petrovac', 'fine_dining', 'Mediteraneo', 'Obala 17, Petrovac na Moru, Montenegro', '레스토랑. 구글 지도 평점 4.5(리뷰 460개).', 'Restaurant. Rated 4.5 on Google Maps (460 reviews).'),
  place('petrovac-bakery-1', 'petrovac', 'bakery', 'Pekara Diki', 'Petrovac na Moru, Montenegro', '빵집. 구글 지도 평점 4.6(리뷰 305개).', 'Bakery. Rated 4.6 on Google Maps (305 reviews).'),
  place('petrovac-cafe-1', 'petrovac', 'cafe', 'Mia Monte Cafe', 'Nika Anđusa 4, Petrovac na Moru, Montenegro', '커피숍. 구글 지도 평점 4.9(리뷰 278개).', 'Coffee shop. Rated 4.9 on Google Maps (278 reviews).'),
  place('petrovac-cafe-2', 'petrovac', 'cafe', 'Ruštulato gelato', 'Petrovac na Moru, Montenegro', '아이스크림 가게. 구글 지도 평점 4.9(리뷰 175개).', 'Ice-cream shop. Rated 4.9 on Google Maps (175 reviews).'),
  place('petrovac-cafe-3', 'petrovac', 'cafe', 'MoMo Gelato', 'Petrovac na Moru, Montenegro', '아이스크림 가게. 구글 지도 평점 4.7(리뷰 91개).', 'Ice-cream shop. Rated 4.7 on Google Maps (91 reviews).'),

  // —— bar: restaurants, bakeries and cafés (2026-12-03) ——
  place('bar-fine_dining-1', 'bar', 'fine_dining', 'Food Stories', 'Bulevar 24. Novembra, Bar, Montenegro', '레스토랑. 구글 지도 평점 4.9(리뷰 366개).', 'Restaurant. Rated 4.9 on Google Maps (366 reviews).'),
  place('bar-fine_dining-2', 'bar', 'fine_dining', 'Banjalučki Ćevap', 'Požarevačka, Bar, Montenegro', '그릴 식당. 구글 지도 평점 4.9(리뷰 988개).', 'Grill restaurant. Rated 4.9 on Google Maps (988 reviews).'),
  place('bar-fine_dining-3', 'bar', 'fine_dining', 'Morski Vuk', 'Rista Lekića, Bar, Montenegro', '생선 요리 레스토랑. 구글 지도 평점 4.8(리뷰 156개).', 'Fish restaurant. Rated 4.8 on Google Maps (156 reviews).'),
  place('bar-fine_dining-4', 'bar', 'fine_dining', 'Mediteran', 'Mila Damjanovića 1, Bar, Montenegro', '지중해 요리 레스토랑. 구글 지도 평점 4.8(리뷰 1029개).', 'Mediterranean restaurant. Rated 4.8 on Google Maps (1029 reviews).'),
  place('bar-fine_dining-5', 'bar', 'fine_dining', 'Konoba Akvadukt', 'Starobarska čaršija, Bar, Montenegro', '레스토랑. 구글 지도 평점 4.7(리뷰 422개).', 'Restaurant. Rated 4.7 on Google Maps (422 reviews).'),
  place('bar-bakery-1', 'bar', 'bakery', 'Figaro - Radionica slatkih ukusa', 'Makedonska, Bar, Montenegro', '케이크 가게. 구글 지도 평점 4.8(리뷰 228개).', 'Cake shop. Rated 4.8 on Google Maps (228 reviews).'),
  place('bar-bakery-2', 'bar', 'bakery', 'Burekdžinica Fontana', 'Bar, Montenegro', '파이 가게. 구글 지도 평점 4.7(리뷰 83개).', 'Pie shop. Rated 4.7 on Google Maps (83 reviews).'),
  place('bar-bakery-3', 'bar', 'bakery', 'Pekara Slovenska', 'Rista Lekića, Bar, Montenegro', '빵집. 구글 지도 평점 4.5(리뷰 95개).', 'Bakery. Rated 4.5 on Google Maps (95 reviews).'),
  place('bar-bakery-4', 'bar', 'bakery', 'Pekara Evropa', 'Jadranska magistrala, Bar, Montenegro', '빵집. 구글 지도 평점 4.4(리뷰 346개).', 'Bakery. Rated 4.4 on Google Maps (346 reviews).'),
  place('bar-cafe-1', 'bar', 'cafe', 'YOUR TIME', 'Maršala Tita 10, Bar, Montenegro', '카페. 구글 지도 평점 4.7(리뷰 919개).', 'Café. Rated 4.7 on Google Maps (919 reviews).'),
  place('bar-cafe-2', 'bar', 'cafe', 'Crazy Ice cream', 'Šetalište Kralja Nikole, Bar, Montenegro', '아이스크림 가게. 구글 지도 평점 4.7(리뷰 140개).', 'Ice-cream shop. Rated 4.7 on Google Maps (140 reviews).'),
  place('bar-cafe-3', 'bar', 'cafe', 'Caffe Dolce Factory', 'Vladimira Rolovića 3, Bar, Montenegro', '카페. 구글 지도 평점 4.3(리뷰 100개).', 'Café. Rated 4.3 on Google Maps (100 reviews).'),
  place('bar-cafe-4', 'bar', 'cafe', 'Macchiato', 'Maršala Tita, Bar, Montenegro', '카페. 구글 지도 평점 4.3(리뷰 91개).', 'Café. Rated 4.3 on Google Maps (91 reviews).'),

  // —— virpazar: restaurants, bakeries and cafés (2026-12-03) ——
  place('virpazar-fine_dining-1', 'virpazar', 'fine_dining', 'De\'Andros Restaurant', 'Virpazar bb, Virpazar, Montenegro', '고급 레스토랑. 구글 지도 평점 4.9(리뷰 943개).', 'Fine-dining restaurant. Rated 4.9 on Google Maps (943 reviews).'),
  place('virpazar-fine_dining-2', 'virpazar', 'fine_dining', 'Restaurant Pelikan', 'Trg Ustanka 34, Virpazar, Montenegro', '생선 요리 레스토랑. 구글 지도 평점 4.7(리뷰 8138개).', 'Fish restaurant. Rated 4.7 on Google Maps (8138 reviews).'),
  place('virpazar-fine_dining-3', 'virpazar', 'fine_dining', 'Restoran Stari Konak', 'Virpazar, Montenegro', '레스토랑. 구글 지도 평점 4.6(리뷰 723개).', 'Restaurant. Rated 4.6 on Google Maps (723 reviews).'),
  place('virpazar-fine_dining-4', 'virpazar', 'fine_dining', 'Konoba Demidžana', 'Virpazar, Montenegro', '생선 요리 레스토랑. 구글 지도 평점 4.5(리뷰 555개).', 'Fish restaurant. Rated 4.5 on Google Maps (555 reviews).'),
  place('virpazar-fine_dining-5', 'virpazar', 'fine_dining', 'Boat restaurant Silistria', 'Virpazar, Montenegro', '생선 요리 레스토랑. 구글 지도 평점 4.5(리뷰 811개).', 'Fish restaurant. Rated 4.5 on Google Maps (811 reviews).'),

  // —— pluzine: restaurants, bakeries and cafés (2026-12-03) ——
  place('pluzine-fine_dining-1', 'pluzine', 'fine_dining', 'Restoran Jezero', 'Plužine, Montenegro', '레스토랑. 구글 지도 평점 4.3(리뷰 461개).', 'Restaurant. Rated 4.3 on Google Maps (461 reviews).'),

  // —— pljevlja: restaurants, bakeries and cafés (2026-12-03) ——
  place('pljevlja-fine_dining-1', 'pljevlja', 'fine_dining', 'Tri Šešira', 'Njegoševa, Pljevlja, Montenegro', '레스토랑. 구글 지도 평점 4.8(리뷰 147개).', 'Restaurant. Rated 4.8 on Google Maps (147 reviews).'),
  place('pljevlja-fine_dining-2', 'pljevlja', 'fine_dining', 'Restaurant Taša', 'Pljevlja, Montenegro', '레스토랑. 구글 지도 평점 4.7(리뷰 603개).', 'Restaurant. Rated 4.7 on Google Maps (603 reviews).'),
  place('pljevlja-fine_dining-3', 'pljevlja', 'fine_dining', 'Cafe Bar 4 Sobe', 'Tršova, Pljevlja, Montenegro', '레스토랑. 구글 지도 평점 4.8(리뷰 159개).', 'Restaurant. Rated 4.8 on Google Maps (159 reviews).'),
  place('pljevlja-fine_dining-4', 'pljevlja', 'fine_dining', 'Restoran Ognjište', 'Pljevlja, Montenegro', '레스토랑. 구글 지도 평점 4.7(리뷰 224개).', 'Restaurant. Rated 4.7 on Google Maps (224 reviews).'),

  // —— kolasin: restaurants, bakeries and cafés (2026-12-03) ——
  place('kolasin-fine_dining-1', 'kolasin', 'fine_dining', 'Planinska trpeza', 'Mojkovačka 12, Kolašin, Montenegro', '향토 요리 레스토랑. 구글 지도 평점 4.9(리뷰 191개).', 'Regional cuisine restaurant. Rated 4.9 on Google Maps (191 reviews).'),
  place('kolasin-fine_dining-2', 'kolasin', 'fine_dining', 'Sherpas Restaurant', 'Boška Rašovića, Kolašin, Montenegro', '레스토랑. 구글 지도 평점 4.6(리뷰 1346개).', 'Restaurant. Rated 4.6 on Google Maps (1346 reviews).'),
  place('kolasin-fine_dining-3', 'kolasin', 'fine_dining', 'Savardak', 'Kolašin, Montenegro', '향토 요리 레스토랑. 구글 지도 평점 4.6(리뷰 817개).', 'Regional cuisine restaurant. Rated 4.6 on Google Maps (817 reviews).'),
  place('kolasin-fine_dining-4', 'kolasin', 'fine_dining', 'Restoran Vodenica', 'Kolašin, Montenegro', '레스토랑. 구글 지도 평점 4.5(리뷰 1055개).', 'Restaurant. Rated 4.5 on Google Maps (1055 reviews).'),
  place('kolasin-fine_dining-5', 'kolasin', 'fine_dining', 'Nišavić Tavern', 'IV Proleterske, Kolašin, Montenegro', '레스토랑. 구글 지도 평점 4.5(리뷰 703개).', 'Restaurant. Rated 4.5 on Google Maps (703 reviews).'),
  place('kolasin-bakery-1', 'kolasin', 'bakery', 'La Parisienne Kolašin', 'Buda Tomovića, Kolašin, Montenegro', '빵집. 구글 지도 평점 4.7(리뷰 241개).', 'Bakery. Rated 4.7 on Google Maps (241 reviews).'),
  place('kolasin-cafe-1', 'kolasin', 'cafe', 'Caffe Napoleon', '13. jula, Kolašin, Montenegro', '커피숍. 구글 지도 평점 4.6(리뷰 230개).', 'Coffee shop. Rated 4.6 on Google Maps (230 reviews).'),
  place('kolasin-cafe-2', 'kolasin', 'cafe', 'Caffe bar SFRJ', 'IV Proleterske, Kolašin, Montenegro', '카페 바. 구글 지도 평점 4.8(리뷰 91개).', 'Café-bar. Rated 4.8 on Google Maps (91 reviews).'),

  // —— bijelo-polje: restaurants, bakeries and cafés (2026-12-03) ——
  place('bijelo-polje-fine_dining-1', 'bijelo-polje', 'fine_dining', 'Ćevabdžinica Kod Senča', 'Tršova, Bijelo Polje, Montenegro', '그릴 식당. 구글 지도 평점 4.6(리뷰 295개).', 'Grill restaurant. Rated 4.6 on Google Maps (295 reviews).'),
  place('bijelo-polje-fine_dining-2', 'bijelo-polje', 'fine_dining', 'Stari Grad 1984', 'Kneza Miroslava, Bijelo Polje, Montenegro', '피자 식당. 구글 지도 평점 4.7(리뷰 109개).', 'Pizza restaurant. Rated 4.7 on Google Maps (109 reviews).'),
  place('bijelo-polje-fine_dining-3', 'bijelo-polje', 'fine_dining', 'Restoran Durmitor', 'Bijelo Polje, Montenegro', '레스토랑. 구글 지도 평점 4.5(리뷰 460개).', 'Restaurant. Rated 4.5 on Google Maps (460 reviews).'),
  place('bijelo-polje-fine_dining-4', 'bijelo-polje', 'fine_dining', 'Hotel-Restoran Dvor', 'Bijelo Polje, Montenegro', '레스토랑. 구글 지도 평점 4.6(리뷰 675개).', 'Restaurant. Rated 4.6 on Google Maps (675 reviews).'),
  place('bijelo-polje-bakery-1', 'bijelo-polje', 'bakery', 'Pekara Šar', 'Bijelo Polje, Montenegro', '빵집. 구글 지도 평점 4.5(리뷰 119개).', 'Bakery. Rated 4.5 on Google Maps (119 reviews).'),
  place('bijelo-polje-bakery-2', 'bijelo-polje', 'bakery', 'Pekara 6', 'Bijelo Polje, Montenegro', '빵집. 구글 지도 평점 4.5(리뷰 235개).', 'Bakery. Rated 4.5 on Google Maps (235 reviews).'),

  // —— berane: restaurants, bakeries and cafés (2026-12-03) ——
  place('berane-fine_dining-1', 'berane', 'fine_dining', 'Studio Food & Wine bar', 'Mojsija Zečevića, Berane, Montenegro', '비스트로. 구글 지도 평점 4.9(리뷰 91개).', 'Bistro. Rated 4.9 on Google Maps (91 reviews).'),
  place('berane-fine_dining-2', 'berane', 'fine_dining', 'Plavi Lim', 'Berane, Montenegro', '향토 요리 레스토랑. 구글 지도 평점 4.7(리뷰 131개).', 'Regional cuisine restaurant. Rated 4.7 on Google Maps (131 reviews).'),
  place('berane-fine_dining-3', 'berane', 'fine_dining', 'Caffe Restoran Viaggio', 'Buče bb, Berane, Montenegro', '레스토랑. 구글 지도 평점 4.4(리뷰 398개).', 'Restaurant. Rated 4.4 on Google Maps (398 reviews).'),

  // —— rozaje: restaurants, bakeries and cafés (2026-12-03) ——
  place('rozaje-fine_dining-1', 'rozaje', 'fine_dining', 'Restoran Kero', 'Jaha Kurtagića bb, Rožaje, Montenegro', '그릴 식당. 구글 지도 평점 4.8(리뷰 176개).', 'Grill restaurant. Rated 4.8 on Google Maps (176 reviews).'),
  place('rozaje-fine_dining-2', 'rozaje', 'fine_dining', 'Gastro bar Gastroli', 'Rožaje, Montenegro', '레스토랑. 구글 지도 평점 4.6(리뷰 117개).', 'Restaurant. Rated 4.6 on Google Maps (117 reviews).'),
  place('rozaje-fine_dining-3', 'rozaje', 'fine_dining', 'Ethno Restaurant Ognjište', 'Rožaje, Montenegro', '향토 요리 레스토랑. 구글 지도 평점 4.6(리뷰 327개).', 'Regional cuisine restaurant. Rated 4.6 on Google Maps (327 reviews).'),
  place('rozaje-fine_dining-4', 'rozaje', 'fine_dining', 'Restoran Duga', 'Rožaje, Montenegro', '세르비아 요리 레스토랑. 구글 지도 평점 4.5(리뷰 227개).', 'Serbian restaurant. Rated 4.5 on Google Maps (227 reviews).'),

  // —— plav: restaurants, bakeries and cafés (2026-12-03) ——
  place('plav-fine_dining-1', 'plav', 'fine_dining', 'Redžić Grill House', 'Plav, Montenegro', '그릴 식당. 구글 지도 평점 5.0(리뷰 95개).', 'Grill restaurant. Rated 5.0 on Google Maps (95 reviews).'),
]
