import { place } from './placeFactory'
import type { Place } from '../types'

export const placesEGExtra: Place[] = [

  // —— cairo: restaurants, bakeries and cafés (2026-11-08) ——
  place('cairo-fine_dining-1', 'cairo', 'fine_dining', 'Kazaz', '7 Al Bostan Al Saidi, Downtown, Cairo, Egypt', '시내의 이집트식 팔라펠·포울 식당으로, 현지인이 많이 찾습니다. 구글 지도 평점 4.2.', 'Downtown Egyptian falafel and ful restaurant, popular with locals. Rated 4.2 on Google Maps.'),
  place('cairo-fine_dining-2', 'cairo', 'fine_dining', 'Oldish Restaurant & Cafe', '20 Mohammed Mahmoud St, Downtown, Cairo, Egypt', '시내의 이집트 요리 식당 겸 카페. 구글 지도 평점 4.3.', 'Egyptian restaurant and café downtown. Rated 4.3 on Google Maps.'),
  place('cairo-fine_dining-3', 'cairo', 'fine_dining', 'Egypt Restaurant', 'Mamsha Ahl Misr, Cairo, Egypt', '나일강변 산책로의 이집트 요리 식당. 구글 지도 평점 4.8.', 'Egyptian restaurant on the Nile promenade. Rated 4.8 on Google Maps.'),
  place('cairo-cafe-1', 'cairo', 'cafe', 'Sips Specialty Coffee', '2 Taha Hussein St, Zamalek, Cairo, Egypt', '자말렉의 스페셜티 커피 가게.', 'Specialty coffee shop in Zamalek.'),
  place('cairo-cafe-2', 'cairo', 'cafe', 'Social Specialty Coffee', '9 Brazil St, Zamalek, Cairo, Egypt', '자말렉의 커피 가게.', 'Coffee shop in Zamalek.'),
  place('cairo-bakery-1', 'cairo', 'bakery', 'El Abd Patisserie', '25 Talaat Harb St, Downtown, Cairo, Egypt', '1974년 문을 연 동양 과자점으로, 바스부사·쿠나파를 파는 카이로의 명물입니다.', 'Cairo institution for oriental sweets such as basbousa and kunafa, open since 1974.'),

  // —— luxor: restaurants, bakeries and cafés (2026-11-08) ——
  place('luxor-fine_dining-1', 'luxor', 'fine_dining', 'Al Sahaby Lane', 'Al-Sahaby Street, Luxor, Egypt', '룩소르 신전 근처 골목의 이집트 요리 식당. 구글 지도 평점 4.6.', 'Egyptian restaurant in a lane near Luxor Temple. Rated 4.6 on Google Maps.'),
  place('luxor-fine_dining-2', 'luxor', 'fine_dining', 'El-Kababgy', 'Corniche al-Nile, Luxor, Egypt', '나일강변의 숯불 고기 식당. 구글 지도 평점 4.6.', 'Grill restaurant on the Nile corniche. Rated 4.6 on Google Maps.'),
  place('luxor-fine_dining-3', 'luxor', 'fine_dining', 'Sofra Restaurant & Café', 'Luxor, Egypt', '옛 가정집을 고친 이집트 가정식 식당. 구글 지도 평점 4.5.', 'Egyptian home cooking in a converted old house. Rated 4.5 on Google Maps.'),

  // —— aswan: restaurants, bakeries and cafés (2026-11-08) ——
  place('aswan-fine_dining-1', 'aswan', 'fine_dining', 'Nubian Dreams Restaurant & Cafe', 'Aswan, Egypt', '누비아·이집트 요리 식당. 구글 지도 평점 4.7.', 'Nubian and Egyptian restaurant. Rated 4.7 on Google Maps.'),
  place('aswan-fine_dining-2', 'aswan', 'fine_dining', 'Makani Restaurant', 'Imam Al Daaeri St, Aswan, Egypt', '시내의 이집트 요리 식당. 구글 지도 평점 4.3.', 'Egyptian restaurant in town. Rated 4.3 on Google Maps.'),

  // —— alexandria: restaurants, bakeries and cafés (2026-11-08) ——
  place('alexandria-fine_dining-1', 'alexandria', 'fine_dining', 'Ritsa Restaurant', 'Salah El Din St, off Fouad St, Alexandria, Egypt', '해산물 식당. 구글 지도 평점 4.7.', 'Seafood restaurant. Rated 4.7 on Google Maps.'),
  place('alexandria-fine_dining-2', 'alexandria', 'fine_dining', 'SeaSide', 'Fort Qaitbay area, Alexandria, Egypt', '콰이트베이 요새 근처 해산물 식당. 구글 지도 평점 4.2.', 'Seafood restaurant near Qaitbay Fort. Rated 4.2 on Google Maps.'),
  place('alexandria-cafe-1', 'alexandria', 'cafe', 'Délices Patisserie', '46 Saad Zaghloul St, Raml Station, Alexandria, Egypt', '1922년 문을 연 그리스계 제과점 겸 카페.', 'Greek-founded pâtisserie and café dating from 1922.'),
  place('alexandria-cafe-2', 'alexandria', 'cafe', 'La Petite Boulange', '48 Fouad St, Alexandria, Egypt', '푸아드 거리의 빵집 겸 카페.', 'Bakery-café on Fouad Street.'),

  // —— hurghada: restaurants, bakeries and cafés (2026-11-08) ——
  place('hurghada-fine_dining-1', 'hurghada', 'fine_dining', 'La Cantina Restaurant and Bar', 'Hurghada Marina, Hurghada, Egypt', '마리나의 식당. 구글 지도 평점 4.8.', 'Restaurant at the marina. Rated 4.8 on Google Maps.'),
  place('hurghada-fine_dining-2', 'hurghada', 'fine_dining', 'Vanille Bar & Restaurant', 'New Marina, Sakalla, Hurghada, Egypt', '새 마리나의 식당. 구글 지도 평점 4.8.', 'Restaurant at the new marina. Rated 4.8 on Google Maps.'),

  // —— cairo: restaurants, bakeries and cafés (2026-12-03) ——
  place('cairo-fine_dining-4', 'cairo', 'fine_dining', 'Koshary Abou Tarek', '16 Maarouf St, Downtown, Cairo, Egypt', '코샤리 식당. 구글 지도 평점 4.3(리뷰 45167개).', 'Koshari restaurant. Rated 4.3 on Google Maps (45167 reviews).'),
  place('cairo-fine_dining-5', 'cairo', 'fine_dining', 'Fasahet Somaya', '59 Al Falaki St, Downtown, Cairo, Egypt', '이집트 요리 레스토랑. 구글 지도 평점 4.5(리뷰 1210개).', 'Egyptian restaurant. Rated 4.5 on Google Maps (1210 reviews).'),
  place('cairo-cafe-3', 'cairo', 'cafe', 'Al-Yemeni Cafe', '1 Mazloum Basha St, Downtown, Cairo, Egypt', '커피숍. 구글 지도 평점 4.5(리뷰 5759개).', 'Coffee shop. Rated 4.5 on Google Maps (5759 reviews).'),
  place('cairo-cafe-4', 'cairo', 'cafe', 'Daily Dose Coffee Roasters', '20 Adly St, Downtown, Cairo, Egypt', '직접 원두를 볶는 커피숍. 구글 지도 평점 4.8(리뷰 282개).', 'Coffee roastery café. Rated 4.8 on Google Maps (282 reviews).'),
  place('cairo-cafe-5', 'cairo', 'cafe', 'Qahwet Atlas', 'Mohammed Roushdy St, Downtown, Cairo, Egypt', '커피숍. 구글 지도 평점 4.8(리뷰 173개).', 'Coffee shop. Rated 4.8 on Google Maps (173 reviews).'),
  place('cairo-bakery-2', 'cairo', 'bakery', 'Latif Wassily', '8 El-Mahdi St, Downtown, Cairo, Egypt', '빵집. 구글 지도 평점 4.5(리뷰 6695개).', 'Bakery. Rated 4.5 on Google Maps (6695 reviews).'),
  place('cairo-bakery-3', 'cairo', 'bakery', 'Simonds', '112 26th of July Corridor, Zamalek, Cairo, Egypt', '과자점. 구글 지도 평점 4.4(리뷰 2682개).', 'Pastry shop. Rated 4.4 on Google Maps (2682 reviews).'),
  place('cairo-bakery-4', 'cairo', 'bakery', 'Pain des Rois', '13 Brazil St, Zamalek, Cairo, Egypt', '빵집. 구글 지도 평점 4.7(리뷰 575개).', 'Bakery. Rated 4.7 on Google Maps (575 reviews).'),
  place('cairo-bakery-5', 'cairo', 'bakery', 'Kalāmantina', '2 Taha Hussein St, Zamalek, Cairo, Egypt', '빵집. 구글 지도 평점 4.9(리뷰 264개).', 'Bakery. Rated 4.9 on Google Maps (264 reviews).'),

  // —— luxor: restaurants, bakeries and cafés (2026-12-03) ——
  place('luxor-fine_dining-4', 'luxor', 'fine_dining', 'Thebes (Tebaa) Restaurant', 'West Bank, Luxor, Egypt', '이집트 요리 레스토랑. 구글 지도 평점 4.9(리뷰 1488개).', 'Egyptian restaurant. Rated 4.9 on Google Maps (1488 reviews).'),
  place('luxor-fine_dining-5', 'luxor', 'fine_dining', 'Snobs Restaurant', 'Al Rawda Al Sharifa, Luxor, Egypt', '레스토랑. 구글 지도 평점 4.8(리뷰 1322개).', 'Restaurant. Rated 4.8 on Google Maps (1322 reviews).'),
  place('luxor-cafe-1', 'luxor', 'cafe', 'Golden Mug', '8 Mohamed Farid St, Luxor, Egypt', '커피숍. 구글 지도 평점 4.9(리뷰 687개).', 'Coffee shop. Rated 4.9 on Google Maps (687 reviews).'),
  place('luxor-cafe-2', 'luxor', 'cafe', 'Rmallah Cafe', 'East Bank, Luxor, Egypt', '커피숍. 구글 지도 평점 4.7(리뷰 358개).', 'Coffee shop. Rated 4.7 on Google Maps (358 reviews).'),
  place('luxor-cafe-3', 'luxor', 'cafe', 'Nine One One 911', 'Khaled Ibn Al Walid St, Luxor, Egypt', '커피숍. 구글 지도 평점 4.8(리뷰 181개).', 'Coffee shop. Rated 4.8 on Google Maps (181 reviews).'),
  place('luxor-cafe-4', 'luxor', 'cafe', 'Varanda Cafe', 'El Manshia St, Luxor, Egypt', '카페. 구글 지도 평점 4.7(리뷰 117개).', 'Café. Rated 4.7 on Google Maps (117 reviews).'),
  place('luxor-cafe-5', 'luxor', 'cafe', 'Wannas Art Cafe', 'Al Jazeera Hotel St, West Bank, Luxor, Egypt', '카페. 구글 지도 평점 4.9(리뷰 433개).', 'Café. Rated 4.9 on Google Maps (433 reviews).'),

  // —— aswan: restaurants, bakeries and cafés (2026-12-03) ——
  place('aswan-fine_dining-3', 'aswan', 'fine_dining', 'King Jamaica Restaurant & Café', 'Aswan, Egypt', '레스토랑. 구글 지도 평점 4.7(리뷰 1733개).', 'Restaurant. Rated 4.7 on Google Maps (1733 reviews).'),
  place('aswan-fine_dining-4', 'aswan', 'fine_dining', 'Ismailia Restaurant', 'Aswan, Egypt', '해산물 레스토랑. 구글 지도 평점 4.8(리뷰 444개).', 'Seafood restaurant. Rated 4.8 on Google Maps (444 reviews).'),
  place('aswan-fine_dining-5', 'aswan', 'fine_dining', 'Kana Kato Restaurant & Cafe', 'Aswan, Egypt', '누비아 요리 레스토랑. 구글 지도 평점 4.7(리뷰 350개).', 'Nubian restaurant. Rated 4.7 on Google Maps (350 reviews).'),
  place('aswan-cafe-1', 'aswan', 'cafe', 'Sukoon Cafe', 'Corniche El Nil, Aswan, Egypt', '카페. 구글 지도 평점 4.8(리뷰 129개).', 'Café. Rated 4.8 on Google Maps (129 reviews).'),
  place('aswan-cafe-2', 'aswan', 'cafe', 'Estkana Cafe', 'Aswan, Egypt', '커피숍. 구글 지도 평점 4.3(리뷰 352개).', 'Coffee shop. Rated 4.3 on Google Maps (352 reviews).'),

  // —— alexandria: restaurants, bakeries and cafés (2026-12-03) ——
  place('alexandria-fine_dining-3', 'alexandria', 'fine_dining', 'Ma Sera', '67 El Horreya Rd, Alexandria, Egypt', '이탈리아 요리 레스토랑. 구글 지도 평점 4.7(리뷰 1220개).', 'Italian restaurant. Rated 4.7 on Google Maps (1220 reviews).'),
  place('alexandria-fine_dining-4', 'alexandria', 'fine_dining', 'Santa Lucia', '40 Safia Zaghloul St, Alexandria, Egypt', '고급 레스토랑. 구글 지도 평점 4.5(리뷰 714개).', 'Fine-dining restaurant. Rated 4.5 on Google Maps (714 reviews).'),
  place('alexandria-fine_dining-5', 'alexandria', 'fine_dining', 'Bahig Malek El Fosfour (بهيج)', '9 Saad Zaghloul Sq, Raml Station, Alexandria, Egypt', '생선 요리 레스토랑. 구글 지도 평점 4.6(리뷰 3490개).', 'Fish restaurant. Rated 4.6 on Google Maps (3490 reviews).'),
  place('alexandria-cafe-3', 'alexandria', 'cafe', 'Brazilian Coffee Stores', 'Saad Zaghloul St, Alexandria, Egypt', '직접 원두를 볶는 커피숍. 구글 지도 평점 4.4(리뷰 8651개).', 'Coffee roastery café. Rated 4.4 on Google Maps (8651 reviews).'),
  place('alexandria-cafe-4', 'alexandria', 'cafe', 'Ecuador Coffee (Fouad St)', '88 El Horreya Rd, Alexandria, Egypt', '커피숍. 구글 지도 평점 4.5(리뷰 407개).', 'Coffee shop. Rated 4.5 on Google Maps (407 reviews).'),
  place('alexandria-cafe-5', 'alexandria', 'cafe', 'Mugs', '9 Sisostris St, Alexandria, Egypt', '커피숍. 구글 지도 평점 4.5(리뷰 885개).', 'Coffee shop. Rated 4.5 on Google Maps (885 reviews).'),
  place('alexandria-bakery-1', 'alexandria', 'bakery', 'Angelina Kyria Pâtisserie', 'Fouad St, Alexandria, Egypt', '과자점. 구글 지도 평점 4.6(리뷰 765개).', 'Pastry shop. Rated 4.6 on Google Maps (765 reviews).'),
  place('alexandria-bakery-2', 'alexandria', 'bakery', 'Génoise Patisserie', '48 Safia Zaghloul St, Raml Station, Alexandria, Egypt', '과자점. 구글 지도 평점 4.5(리뷰 645개).', 'Pastry shop. Rated 4.5 on Google Maps (645 reviews).'),
  place('alexandria-bakery-3', 'alexandria', 'bakery', 'Bakery House', '50 Port Said St, Camp Shizar, Alexandria, Egypt', '빵집. 구글 지도 평점 4.5(리뷰 661개).', 'Bakery. Rated 4.5 on Google Maps (661 reviews).'),
  place('alexandria-bakery-4', 'alexandria', 'bakery', 'Mokambo Patisserie (Raml Station)', 'Raml Station Sq, Alexandria, Egypt', '과자점. 구글 지도 평점 4.5(리뷰 490개).', 'Pastry shop. Rated 4.5 on Google Maps (490 reviews).'),
  place('alexandria-bakery-5', 'alexandria', 'bakery', 'Süss Kafr Abdu', 'Ahmed Abd El-Aziz St, Kafr Abdu, Alexandria, Egypt', '과자점. 구글 지도 평점 4.7(리뷰 252개).', 'Pastry shop. Rated 4.7 on Google Maps (252 reviews).'),

  // —— hurghada: restaurants, bakeries and cafés (2026-12-03) ——
  place('hurghada-fine_dining-3', 'hurghada', 'fine_dining', 'Granada Restaurant & Pub', 'Old Sheraton Rd, Hurghada, Egypt', '레스토랑. 구글 지도 평점 4.6(리뷰 5474개).', 'Restaurant. Rated 4.6 on Google Maps (5474 reviews).'),
  place('hurghada-fine_dining-4', 'hurghada', 'fine_dining', 'Mandarine Lebanese Restaurant', 'Siva Mall, El Mamsha, Hurghada, Egypt', '레바논 요리 레스토랑. 구글 지도 평점 4.9(리뷰 3230개).', 'Lebanese restaurant. Rated 4.9 on Google Maps (3230 reviews).'),
  place('hurghada-fine_dining-5', 'hurghada', 'fine_dining', 'Meat And Mood', 'Hurghada Marina, Hurghada, Egypt', '스테이크 하우스. 구글 지도 평점 4.9(리뷰 1372개).', 'Steakhouse. Rated 4.9 on Google Maps (1372 reviews).'),
  place('hurghada-cafe-1', 'hurghada', 'cafe', 'Caravan Specialty Coffee', 'El Kawther, Hurghada, Egypt', '커피숍. 구글 지도 평점 4.8(리뷰 146개).', 'Coffee shop. Rated 4.8 on Google Maps (146 reviews).'),
  place('hurghada-cafe-2', 'hurghada', 'cafe', 'Mokka Cafe', 'Sheraton Rd, Hurghada, Egypt', '카페. 구글 지도 평점 4.5(리뷰 940개).', 'Café. Rated 4.5 on Google Maps (940 reviews).'),
  place('hurghada-cafe-3', 'hurghada', 'cafe', 'Coffee Studio Hurghada', 'Bella Vista Hotel, Sheraton Rd, Hurghada, Egypt', '커피숍. 구글 지도 평점 4.6(리뷰 377개).', 'Coffee shop. Rated 4.6 on Google Maps (377 reviews).'),
  place('hurghada-cafe-4', 'hurghada', 'cafe', 'Scorpio', 'El-Bahr St, Hurghada, Egypt', '카페. 구글 지도 평점 4.6(리뷰 299개).', 'Café. Rated 4.6 on Google Maps (299 reviews).'),

  // —— abu-simbel: restaurants, bakeries and cafés (2026-12-03) ——
  place('abu-simbel-fine_dining-1', 'abu-simbel', 'fine_dining', 'New Abu Simbel Restaurant', 'Abu Simbel, Egypt', '이집트 요리 레스토랑. 구글 지도 평점 4.8(리뷰 1268개).', 'Egyptian restaurant. Rated 4.8 on Google Maps (1268 reviews).'),
  place('abu-simbel-fine_dining-2', 'abu-simbel', 'fine_dining', 'Elmodhesh Fish Restaurant', 'Abu Simbel, Egypt', '생선 요리 레스토랑. 구글 지도 평점 4.6(리뷰 918개).', 'Fish restaurant. Rated 4.6 on Google Maps (918 reviews).'),
  place('abu-simbel-fine_dining-3', 'abu-simbel', 'fine_dining', 'Kabara Nubian House & Restaurant', 'Abu Simbel, Egypt', '누비아 요리 레스토랑. 구글 지도 평점 4.8(리뷰 909개).', 'Nubian restaurant. Rated 4.8 on Google Maps (909 reviews).'),
  place('abu-simbel-fine_dining-4', 'abu-simbel', 'fine_dining', 'Kush Restaurant', 'El Souq El Togary, Abu Simbel, Egypt', '레스토랑. 구글 지도 평점 4.3(리뷰 412개).', 'Restaurant. Rated 4.3 on Google Maps (412 reviews).'),

  // —— rashid: restaurants, bakeries and cafés (2026-12-03) ——
  place('rashid-fine_dining-1', 'rashid', 'fine_dining', 'TAG Restaurant', 'Rashid, Egypt', '레스토랑. 구글 지도 평점 4.7(리뷰 219개).', 'Restaurant. Rated 4.7 on Google Maps (219 reviews).'),
  place('rashid-fine_dining-2', 'rashid', 'fine_dining', 'Welad El Am Seafood (ولاد العم)', 'El Sekka El Gedida St, by the ferry, Rashid, Egypt', '해산물 레스토랑. 구글 지도 평점 4.3(리뷰 303개).', 'Seafood restaurant. Rated 4.3 on Google Maps (303 reviews).'),
  place('rashid-fine_dining-3', 'rashid', 'fine_dining', 'El Zohour Fish (أسماك الزهور)', 'Rashid, Egypt', '생선 요리 레스토랑. 구글 지도 평점 4.3(리뷰 139개).', 'Fish restaurant. Rated 4.3 on Google Maps (139 reviews).'),

  // —— faiyum: restaurants, bakeries and cafés (2026-12-03) ——
  place('faiyum-fine_dining-1', 'faiyum', 'fine_dining', 'Shaaban Restaurant', 'Adli Yakan St, Faiyum, Egypt', '그릴 식당. 구글 지도 평점 4.4(리뷰 129개).', 'Grill restaurant. Rated 4.4 on Google Maps (129 reviews).'),
  place('faiyum-fine_dining-2', 'faiyum', 'fine_dining', 'Rome Pizza', 'Faiyum, Egypt', '피자 식당. 구글 지도 평점 4.3(리뷰 116개).', 'Pizza restaurant. Rated 4.3 on Google Maps (116 reviews).'),
  place('faiyum-bakery-1', 'faiyum', 'bakery', 'Sablée Patisserie', 'El-Farouk Omar St, Faiyum, Egypt', '과자점. 구글 지도 평점 4.4(리뷰 1716개).', 'Pastry shop. Rated 4.4 on Google Maps (1716 reviews).'),
  place('faiyum-cafe-1', 'faiyum', 'cafe', 'Leila Cafe', 'Faiyum, Egypt', '카페. 구글 지도 평점 4.3(리뷰 177개).', 'Café. Rated 4.3 on Google Maps (177 reviews).'),

  // —— bahariya: restaurants, bakeries and cafés (2026-12-03) ——
  place('bahariya-fine_dining-1', 'bahariya', 'fine_dining', 'Twist Restaurant', 'El Bawiti, Bahariya Oasis, Egypt', '이집트 요리 레스토랑. 구글 지도 평점 4.8(리뷰 246개).', 'Egyptian restaurant. Rated 4.8 on Google Maps (246 reviews).'),
  place('bahariya-fine_dining-2', 'bahariya', 'fine_dining', 'Abu Helmy Grill (أبو حلمي)', 'El Wahat Rd, El Bawiti, Bahariya Oasis, Egypt', '그릴 식당. 구글 지도 평점 4.4(리뷰 429개).', 'Grill restaurant. Rated 4.4 on Google Maps (429 reviews).'),

  // —— el-quseir: restaurants, bakeries and cafés (2026-12-03) ——
  place('el-quseir-fine_dining-1', 'el-quseir', 'fine_dining', 'El Fardous Fish Restaurant', 'El Quseir, Egypt', '생선 요리 레스토랑. 구글 지도 평점 4.4(리뷰 1193개).', 'Fish restaurant. Rated 4.4 on Google Maps (1193 reviews).'),
  place('el-quseir-fine_dining-2', 'el-quseir', 'fine_dining', 'Madeira Seafood', 'New Corniche promenade, El Quseir, Egypt', '해산물 레스토랑. 구글 지도 평점 4.4(리뷰 184개).', 'Seafood restaurant. Rated 4.4 on Google Maps (184 reviews).'),
  place('el-quseir-fine_dining-3', 'el-quseir', 'fine_dining', 'Abdul Rahman Fish', 'Al Gabal, El Quseir, Egypt', '해산물 레스토랑. 구글 지도 평점 4.3(리뷰 235개).', 'Seafood restaurant. Rated 4.3 on Google Maps (235 reviews).'),
  place('el-quseir-fine_dining-4', 'el-quseir', 'fine_dining', 'Mawqa\'i (موقعي)', 'El Quseir, Egypt', '팔라펠 식당. 구글 지도 평점 4.4(리뷰 91개).', 'Falafel restaurant. Rated 4.4 on Google Maps (91 reviews).'),
  place('el-quseir-cafe-1', 'el-quseir', 'cafe', 'Arabica Coffee Roaster', 'El Quseir, Egypt', '직접 원두를 볶는 커피숍. 구글 지도 평점 4.3(리뷰 188개).', 'Coffee roastery café. Rated 4.3 on Google Maps (188 reviews).'),
  place('el-quseir-cafe-2', 'el-quseir', 'cafe', 'Grand Cafe', 'El Quseir, Egypt', '카페. 구글 지도 평점 4.4(리뷰 327개).', 'Café. Rated 4.4 on Google Maps (327 reviews).'),

  // —— marsa-alam: restaurants, bakeries and cafés (2026-12-03) ——
  place('marsa-alam-fine_dining-1', 'marsa-alam', 'fine_dining', 'South Lagoon', 'next to the Fishing Club, Marsa Alam, Egypt', '해산물 레스토랑. 구글 지도 평점 4.7(리뷰 424개).', 'Seafood restaurant. Rated 4.7 on Google Maps (424 reviews).'),
  place('marsa-alam-fine_dining-2', 'marsa-alam', 'fine_dining', 'Principessa Ristorante Pizzeria', 'Marsa Alam, Egypt', '이탈리아 요리 레스토랑. 구글 지도 평점 4.6(리뷰 231개).', 'Italian restaurant. Rated 4.6 on Google Maps (231 reviews).'),
  place('marsa-alam-fine_dining-3', 'marsa-alam', 'fine_dining', 'El-Aomda Restaurant (العمده)', '19 Halayeb We Shalateen Rd, Marsa Alam, Egypt', '팔라펠 식당. 구글 지도 평점 4.3(리뷰 122개).', 'Falafel restaurant. Rated 4.3 on Google Maps (122 reviews).'),
  place('marsa-alam-fine_dining-4', 'marsa-alam', 'fine_dining', 'La Perla del Mare Restaurant & Bar', 'Marsa Alam, Egypt', '이탈리아 요리 레스토랑. 구글 지도 평점 4.3(리뷰 111개).', 'Italian restaurant. Rated 4.3 on Google Maps (111 reviews).'),

  // —— el-alamein: restaurants, bakeries and cafés (2026-12-03) ——
  place('el-alamein-fine_dining-1', 'el-alamein', 'fine_dining', 'Little Ocean', 'Blue Side Mall, El Alamein, Egypt', '해산물 레스토랑. 구글 지도 평점 4.8(리뷰 237개).', 'Seafood restaurant. Rated 4.8 on Google Maps (237 reviews).'),
  place('el-alamein-fine_dining-2', 'el-alamein', 'fine_dining', 'Labash', 'North Coast, El Alamein, Egypt', '레스토랑. 구글 지도 평점 4.8(리뷰 246개).', 'Restaurant. Rated 4.8 on Google Maps (246 reviews).'),
  place('el-alamein-fine_dining-3', 'el-alamein', 'fine_dining', 'Hamata Island Seafood Restaurant', 'Downtown Marina Mall, El Alamein, Egypt', '해산물 레스토랑. 구글 지도 평점 4.4(리뷰 351개).', 'Seafood restaurant. Rated 4.4 on Google Maps (351 reviews).'),
  place('el-alamein-fine_dining-4', 'el-alamein', 'fine_dining', 'Asmak Restaurant', 'El Alamein, Egypt', '해산물 레스토랑. 구글 지도 평점 4.3(리뷰 539개).', 'Seafood restaurant. Rated 4.3 on Google Maps (539 reviews).'),
  place('el-alamein-fine_dining-5', 'el-alamein', 'fine_dining', 'Qasr El Kababgy (قصر الكبابجي)', 'North Coast, El Alamein, Egypt', '그릴 식당. 구글 지도 평점 4.3(리뷰 740개).', 'Grill restaurant. Rated 4.3 on Google Maps (740 reviews).'),
  place('el-alamein-cafe-1', 'el-alamein', 'cafe', 'Milano', 'opposite Marina 5, El Alamein, Egypt', '커피숍. 구글 지도 평점 4.9(리뷰 114개).', 'Coffee shop. Rated 4.9 on Google Maps (114 reviews).'),
  place('el-alamein-cafe-2', 'el-alamein', 'cafe', 'Espresso Lab', 'El Alamein, Egypt', '커피숍. 구글 지도 평점 4.3(리뷰 94개).', 'Coffee shop. Rated 4.3 on Google Maps (94 reviews).'),

  // —— siwa: restaurants, bakeries and cafés (2026-12-03) ——
  place('siwa-fine_dining-1', 'siwa', 'fine_dining', 'OLA Restaurant (عُلا)', 'opposite Palm Trees Hotel, Siwa, Egypt', '이집트 요리 레스토랑. 구글 지도 평점 4.6(리뷰 446개).', 'Egyptian restaurant. Rated 4.6 on Google Maps (446 reviews).'),
  place('siwa-fine_dining-2', 'siwa', 'fine_dining', 'Abu Ayman Restaurant (أبو أيمن)', 'Anwar El Sadat St, Siwa, Egypt', '이집트 요리 레스토랑. 구글 지도 평점 4.7(리뷰 207개).', 'Egyptian restaurant. Rated 4.7 on Google Maps (207 reviews).'),
  place('siwa-fine_dining-3', 'siwa', 'fine_dining', 'Tekeyet Elamir Restaurant & Café', 'El Taba El Kebera St, Siwa, Egypt', '레스토랑. 구글 지도 평점 4.5(리뷰 295개).', 'Restaurant. Rated 4.5 on Google Maps (295 reviews).'),
  place('siwa-fine_dining-4', 'siwa', 'fine_dining', 'Nacho Siwa Restaurant & Cafe', 'Old Market, next to Shali, Siwa, Egypt', '이집트 요리 레스토랑. 구글 지도 평점 4.7(리뷰 88개).', 'Egyptian restaurant. Rated 4.7 on Google Maps (88 reviews).'),
  place('siwa-fine_dining-5', 'siwa', 'fine_dining', 'Bedouin Roof Restaurant (بدو)', 'Marsa Matrouh–Siwa Rd, Siwa, Egypt', '이집트 요리 레스토랑. 구글 지도 평점 4.6(리뷰 96개).', 'Egyptian restaurant. Rated 4.6 on Google Maps (96 reviews).'),
  place('siwa-cafe-1', 'siwa', 'cafe', 'Zarda Cafe', 'Market Square, Siwa, Egypt', '커피숍. 구글 지도 평점 4.9(리뷰 100개).', 'Coffee shop. Rated 4.9 on Google Maps (100 reviews).'),
  place('siwa-cafe-2', 'siwa', 'cafe', 'Beda Cafe', 'Palm Trees Hotel, Siwa, Egypt', '카페. 구글 지도 평점 4.8(리뷰 85개).', 'Café. Rated 4.8 on Google Maps (85 reviews).'),

  // —— sharm-el-sheikh: restaurants, bakeries and cafés (2026-12-03) ——
  place('sharm-el-sheikh-fine_dining-1', 'sharm-el-sheikh', 'fine_dining', 'Mahony Restaurant', 'Naama Bay Mall 6, Sharm El Sheikh, Egypt', '해산물 레스토랑. 구글 지도 평점 4.6(리뷰 4160개).', 'Seafood restaurant. Rated 4.6 on Google Maps (4160 reviews).'),
  place('sharm-el-sheikh-fine_dining-2', 'sharm-el-sheikh', 'fine_dining', 'Dananeer Restaurant', 'Hussein Salem St, Sharm El Sheikh, Egypt', '해산물 레스토랑. 구글 지도 평점 4.6(리뷰 1303개).', 'Seafood restaurant. Rated 4.6 on Google Maps (1303 reviews).'),
  place('sharm-el-sheikh-fine_dining-3', 'sharm-el-sheikh', 'fine_dining', 'Boharat Restaurant', 'Naama Bay, Sharm El Sheikh, Egypt', '이집트 요리 레스토랑. 구글 지도 평점 4.5(리뷰 673개).', 'Egyptian restaurant. Rated 4.5 on Google Maps (673 reviews).'),
  place('sharm-el-sheikh-fine_dining-4', 'sharm-el-sheikh', 'fine_dining', 'Ayosha Restaurant', 'Ezzat St, Sharm El Sheikh, Egypt', '레스토랑. 구글 지도 평점 4.6(리뷰 631개).', 'Restaurant. Rated 4.6 on Google Maps (631 reviews).'),
  place('sharm-el-sheikh-fine_dining-5', 'sharm-el-sheikh', 'fine_dining', 'Rangoli', 'Naama Bay, Sharm El Sheikh, Egypt', '인도 요리 레스토랑. 구글 지도 평점 4.7(리뷰 394개).', 'Indian restaurant. Rated 4.7 on Google Maps (394 reviews).'),
  place('sharm-el-sheikh-cafe-1', 'sharm-el-sheikh', 'cafe', 'Grand Astro', 'Malek Al Bahrein St, Sharm El Sheikh, Egypt', '커피숍. 구글 지도 평점 4.8(리뷰 1426개).', 'Coffee shop. Rated 4.8 on Google Maps (1426 reviews).'),
  place('sharm-el-sheikh-cafe-2', 'sharm-el-sheikh', 'cafe', 'Coffee Market', 'El Salam St, Sharm El Sheikh, Egypt', '카페. 구글 지도 평점 4.8(리뷰 124개).', 'Café. Rated 4.8 on Google Maps (124 reviews).'),
  place('sharm-el-sheikh-bakery-1', 'sharm-el-sheikh', 'bakery', 'German Bakery', 'Kennedy Mall 6, Peace Rd, Old Market, Sharm El Sheikh, Egypt', '빵집. 구글 지도 평점 4.5(리뷰 530개).', 'Bakery. Rated 4.5 on Google Maps (530 reviews).'),
  place('sharm-el-sheikh-bakery-2', 'sharm-el-sheikh', 'bakery', 'Tseppas', '38 Halomy Rd, Naama Bay, Sharm El Sheikh, Egypt', '디저트 가게. 구글 지도 평점 4.4(리뷰 859개).', 'Dessert shop. Rated 4.4 on Google Maps (859 reviews).'),
  place('sharm-el-sheikh-bakery-3', 'sharm-el-sheikh', 'bakery', 'La Casa del Pane', 'Ahmed Omar St, Sharm El Sheikh, Egypt', '빵집. 구글 지도 평점 4.7(리뷰 187개).', 'Bakery. Rated 4.7 on Google Maps (187 reviews).'),

  // —— dahab: restaurants, bakeries and cafés (2026-12-03) ——
  place('dahab-fine_dining-1', 'dahab', 'fine_dining', 'Zanooba Slow Cooking', 'El Malel St, Dahab, Egypt', '이집트 요리 레스토랑. 구글 지도 평점 4.8(리뷰 2294개).', 'Egyptian restaurant. Rated 4.8 on Google Maps (2294 reviews).'),
  place('dahab-fine_dining-2', 'dahab', 'fine_dining', 'Ali Baba Restaurant', 'El Masbat St, Dahab, Egypt', '레스토랑. 구글 지도 평점 4.5(리뷰 2707개).', 'Restaurant. Rated 4.5 on Google Maps (2707 reviews).'),
  place('dahab-fine_dining-3', 'dahab', 'fine_dining', 'Nawaem Restaurant', 'El Fanar St, Dahab, Egypt', '지중해 요리 레스토랑. 구글 지도 평점 4.8(리뷰 922개).', 'Mediterranean restaurant. Rated 4.8 on Google Maps (922 reviews).'),
  place('dahab-fine_dining-4', 'dahab', 'fine_dining', 'Seaduction', 'Lighthouse, Dahab, Egypt', '레바논 요리 레스토랑. 구글 지도 평점 4.7(리뷰 1333개).', 'Lebanese restaurant. Rated 4.7 on Google Maps (1333 reviews).'),
  place('dahab-fine_dining-5', 'dahab', 'fine_dining', 'Bayside Eatery', '78 El Fanar St, Dahab, Egypt', '레스토랑. 구글 지도 평점 4.7(리뷰 1169개).', 'Restaurant. Rated 4.7 on Google Maps (1169 reviews).'),
  place('dahab-cafe-1', 'dahab', 'cafe', 'Flat White', 'El Mashraba, Dahab, Egypt', '커피숍. 구글 지도 평점 4.9(리뷰 1058개).', 'Coffee shop. Rated 4.9 on Google Maps (1058 reviews).'),
  place('dahab-cafe-2', 'dahab', 'cafe', '11:11 Avenue Specialty Coffee House', 'Assalah Square, Dahab, Egypt', '커피숍. 구글 지도 평점 4.8(리뷰 1049개).', 'Coffee shop. Rated 4.8 on Google Maps (1049 reviews).'),
  place('dahab-cafe-3', 'dahab', 'cafe', 'Coffee & Cotton', 'Peace Rd, Dahab, Egypt', '커피숍. 구글 지도 평점 4.7(리뷰 385개).', 'Coffee shop. Rated 4.7 on Google Maps (385 reviews).'),
  place('dahab-cafe-4', 'dahab', 'cafe', 'Tea Garden Dahab', 'El Mashraba St, Dahab, Egypt', '카페. 구글 지도 평점 4.5(리뷰 253개).', 'Café. Rated 4.5 on Google Maps (253 reviews).'),
]
