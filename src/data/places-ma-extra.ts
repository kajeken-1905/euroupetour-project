import { place } from './placeFactory'
import type { Place } from '../types'

export const placesMAExtra: Place[] = [

  // —— marrakech: restaurants, bakeries and cafés (2026-11-08) ——
  place('marrakech-fine_dining-1', 'marrakech', 'fine_dining', 'Kui-Zin', '12 Rue Amsefah, Route Sidi Abdelaziz, Medina, Marrakech, Morocco', '메디나의 모로코 요리 식당으로, 타진과 쿠스쿠스를 냅니다. 구글 지도 평점 4.6.', 'Moroccan restaurant in the medina serving tagines and couscous. Rated 4.6 on Google Maps.'),
  place('marrakech-fine_dining-2', 'marrakech', 'fine_dining', 'L\'mida Marrakech', '78 Derb Nkhal, Rahba Lakdima, Medina, Marrakech, Morocco', '향신료 광장 옆 루프톱 식당으로, 현대식 모로코 요리를 냅니다. 구글 지도 평점 4.6.', 'Rooftop restaurant by the spice square, serving modern Moroccan food. Rated 4.6 on Google Maps.'),
  place('marrakech-cafe-1', 'marrakech', 'cafe', 'Café des Épices', '75 Derb Rahba Lakdima, Medina, Marrakech, Morocco', '향신료 광장을 내려다보는 테라스 카페로, 민트 차가 유명합니다.', 'Terrace café above the spice square, known for its mint tea.'),
  place('marrakech-cafe-2', 'marrakech', 'cafe', 'Pezzo Coffee', '91 Avenue Hommane Fetouaki, Marrakech, Morocco', '쿠투비아 근처의 스페셜티 커피 가게.', 'Specialty coffee shop near the Koutoubia.'),
  place('marrakech-bakery-1', 'marrakech', 'bakery', 'Pâtisserie Corne de Gazelle', '137 Rue Riad Zitoun el Jadid, Medina, Marrakech, Morocco', '가젤 뿔 모양 아몬드 과자 ‘코른 드 가젤’ 같은 모로코 전통 과자를 파는 가게.', 'Moroccan sweets shop known for its almond “gazelle horn” pastries.'),
  place('marrakech-bakery-2', 'marrakech', 'bakery', 'Pâtisserie des Princes', 'Passage Prince Moulay Rachid, Medina, Marrakech, Morocco', '제마 엘 프나 광장 옆의 오래된 제과점.', 'Long-standing pastry shop just off Jemaa el-Fnaa.'),

  // —— fez: restaurants, bakeries and cafés (2026-11-08) ——
  place('fez-fine_dining-1', 'fez', 'fine_dining', 'Restaurant Dar Tresor', '1 Derb Mokri, Medina, Fez, Morocco', '메디나 옛 저택의 모로코 요리 식당. 구글 지도 평점 4.8.', 'Moroccan restaurant in an old medina house. Rated 4.8 on Google Maps.'),
  place('fez-fine_dining-2', 'fez', 'fine_dining', 'Fez & Friends', '31 Rue Issescou, Boujloud, Fez, Morocco', '블루 게이트 근처의 모로코 가정식 식당. 구글 지도 평점 4.6.', 'Moroccan home cooking near the Blue Gate. Rated 4.6 on Google Maps.'),
  place('fez-cafe-1', 'fez', 'cafe', 'Garden Fès', '11 Akibet El Firane, Hamia, Derb Ziat, Fez, Morocco', '메디나 안 정원 카페.', 'Garden café inside the medina.'),

  // —— chefchaouen: restaurants, bakeries and cafés (2026-11-08) ——
  place('chefchaouen-fine_dining-1', 'chefchaouen', 'fine_dining', 'El Cielo', 'Rue Raouachid, Chefchaouen, Morocco', '파란 마을이 내려다보이는 테라스 식당. 구글 지도 평점 4.7.', 'Terrace restaurant overlooking the blue town. Rated 4.7 on Google Maps.'),
  place('chefchaouen-fine_dining-2', 'chefchaouen', 'fine_dining', 'Bacha Rouge', 'Derb Chorfa, Chefchaouen, Morocco', '메디나 안의 모로코 요리 식당. 구글 지도 평점 4.7.', 'Moroccan restaurant in the medina. Rated 4.7 on Google Maps.'),
  place('chefchaouen-fine_dining-3', 'chefchaouen', 'fine_dining', 'Bilmos', 'Place Outa el Hammam, Chefchaouen, Morocco', '중심 광장의 식당. 구글 지도 평점 4.6.', 'Restaurant on the main square. Rated 4.6 on Google Maps.'),

  // —— tangier: restaurants, bakeries and cafés (2026-11-08) ——
  place('tangier-fine_dining-1', 'tangier', 'fine_dining', 'Dar Harruch', '35 Rue Hadj Mohammed Torres, Medina, Tangier, Morocco', '메디나의 카페 겸 모로코 요리 식당. 구글 지도 평점 4.8.', 'Café and Moroccan restaurant in the medina. Rated 4.8 on Google Maps.'),
  place('tangier-fine_dining-2', 'tangier', 'fine_dining', 'Dada Restaurant', '51 Rue Almohades, Tangier, Morocco', '구시가의 모로코 요리 식당. 구글 지도 평점 4.8.', 'Moroccan restaurant in the old town. Rated 4.8 on Google Maps.'),
  place('tangier-fine_dining-3', 'tangier', 'fine_dining', 'Kebdani', 'Rue Dar Baroud, Tangier, Morocco', '메디나의 해산물·모로코 요리 식당. 구글 지도 평점 4.7.', 'Seafood and Moroccan restaurant in the medina. Rated 4.7 on Google Maps.'),
  place('tangier-bakery-1', 'tangier', 'bakery', 'Boulangerie & Pâtisserie El Fath', '92 Avenue Anfa, Tangier, Morocco', '신시가지의 빵집 겸 제과점.', 'Bakery and pastry shop in the new town.'),

  // —— rabat: restaurants, bakeries and cafés (2026-11-08) ——
  place('rabat-fine_dining-1', 'rabat', 'fine_dining', 'Dar Al Fawakih Medina', 'Avenue Al Maghrib Al Arabi, Medina, Rabat, Morocco', '메디나 입구의 모로코 요리 식당. 구글 지도 평점 4.7.', 'Moroccan restaurant at the edge of the medina. Rated 4.7 on Google Maps.'),
  place('rabat-fine_dining-2', 'rabat', 'fine_dining', 'Dar Rbatia', '6 Rue Farane Khachane, Medina, Rabat, Morocco', '메디나 옛 저택의 라바트 전통 요리 식당. 구글 지도 평점 4.5.', 'Traditional Rabat cooking in an old medina house. Rated 4.5 on Google Maps.'),
  place('rabat-cafe-1', 'rabat', 'cafe', 'Café Crème', '16 Rue Aguelmane Sidi Ali, Agdal, Rabat, Morocco', '아그달의 커피 가게.', 'Coffee shop in Agdal.'),
  place('rabat-cafe-2', 'rabat', 'cafe', 'Boho Café', '10 Rue El Yamama, Rabat, Morocco', '브런치 카페.', 'Brunch café.'),

  // —— casablanca: restaurants, bakeries and cafés (2026-11-08) ——
  place('casablanca-fine_dining-1', 'casablanca', 'fine_dining', 'La Sqala', 'Boulevard des Almohades, Casablanca, Morocco', '18세기 성채 안 정원에서 모로코 요리를 먹는 식당. 구글 지도 평점 4.2.', 'Moroccan food in the garden of an 18th-century bastion. Rated 4.2 on Google Maps.'),
  place('casablanca-fine_dining-2', 'casablanca', 'fine_dining', 'Moods Café-Restaurant', 'Rue Mourabitine, Casablanca, Morocco', '카페 겸 식당. 구글 지도 평점 4.8.', 'Café-restaurant. Rated 4.8 on Google Maps.'),
  place('casablanca-fine_dining-3', 'casablanca', 'fine_dining', 'Olive Tree Café-Restaurant', 'Marina Shopping Center, Casablanca, Morocco', '하산 2세 모스크 근처 마리나 상가의 식당. 구글 지도 평점 4.9.', 'Restaurant in the marina shopping centre near the Hassan II Mosque. Rated 4.9 on Google Maps.'),
  place('casablanca-bakery-1', 'casablanca', 'bakery', 'L\'atelier Rayan Néhmé', 'Avenue Abderrahim Bouabid, Casablanca, Morocco', '파티스리.', 'Pâtisserie.'),

  // —— essaouira: restaurants, bakeries and cafés (2026-11-08) ——
  place('essaouira-fine_dining-1', 'essaouira', 'fine_dining', 'Khmissa Restaurant', '1 Rue Zayan, Essaouira, Morocco', '메디나의 모로코 요리 식당. 구글 지도 평점 4.9.', 'Moroccan restaurant in the medina. Rated 4.9 on Google Maps.'),
  place('essaouira-fine_dining-2', 'essaouira', 'fine_dining', 'The Loft', '5 Rue Hajjali, Essaouira, Morocco', '메디나의 퓨전 식당. 구글 지도 평점 4.7.', 'Fusion restaurant in the medina. Rated 4.7 on Google Maps.'),
  place('essaouira-fine_dining-3', 'essaouira', 'fine_dining', 'Retro Corner', '5 Rue Abdelaziz Al Fachtali, Essaouira, Morocco', '작은 식당. 구글 지도 평점 4.8.', 'Small restaurant. Rated 4.8 on Google Maps.'),

  // —— merzouga: restaurants, bakeries and cafés (2026-11-08) ——
  place('merzouga-fine_dining-1', 'merzouga', 'fine_dining', 'Restaurant Merzouga', 'Avenue Mohamed V, Merzouga, Morocco', '마을 중심의 모로코 요리 식당. 구글 지도 평점 4.8.', 'Moroccan restaurant in the village centre. Rated 4.8 on Google Maps.'),
  place('merzouga-fine_dining-2', 'merzouga', 'fine_dining', 'Nomad', 'Ksar Tabomiat, Merzouga, Morocco', '메르주가 근처 마을의 모로코 요리 식당으로, 베르베르 피자 ‘메드푸나’가 대표 메뉴입니다. 구글 지도 평점 4.9.', 'Moroccan restaurant in a village near Merzouga, known for medfouna Berber pizza. Rated 4.9 on Google Maps.'),

  // —— meknes: restaurants, bakeries and cafés (2026-12-03) ——
  place('meknes-fine_dining-1', 'meknes', 'fine_dining', 'Restaurant Dar Lalla Khadra', 'Bab Berdaine, Medina, Meknes, Morocco', '모로코 요리 레스토랑. 구글 지도 평점 4.9(리뷰 2119개).', 'Moroccan restaurant. Rated 4.9 on Google Maps (2119 reviews).'),
  place('meknes-fine_dining-2', 'meknes', 'fine_dining', 'Restaurant Lahboul Tafilalet', '55 bis Avenue Lahboul, Meknes, Morocco', '모로코 요리 레스토랑. 구글 지도 평점 4.9(리뷰 568개).', 'Moroccan restaurant. Rated 4.9 on Google Maps (568 reviews).'),
  place('meknes-fine_dining-3', 'meknes', 'fine_dining', 'Restaurant Dar Baraka', '5 Rue Moulay Abdellah Ben Ahmed, Medina, Meknes, Morocco', '모로코 요리 레스토랑. 구글 지도 평점 4.8(리뷰 1216개).', 'Moroccan restaurant. Rated 4.8 on Google Maps (1216 reviews).'),
  place('meknes-fine_dining-4', 'meknes', 'fine_dining', 'Aisha', '4 Derb Lachkar, Koubat Souk Kababine, Medina, Meknes, Morocco', '모로코 요리 레스토랑. 구글 지도 평점 4.6(리뷰 2219개).', 'Moroccan restaurant. Rated 4.6 on Google Maps (2219 reviews).'),
  place('meknes-fine_dining-5', 'meknes', 'fine_dining', 'Gout De Meknes', '2 Rue Kerestoure, Medina, Meknes, Morocco', '모로코 요리 레스토랑. 구글 지도 평점 4.5(리뷰 810개).', 'Moroccan restaurant. Rated 4.5 on Google Maps (810 reviews).'),
  place('meknes-cafe-1', 'meknes', 'cafe', 'Reference Garden', 'Avenue Moulay Ismail, Meknes, Morocco', '커피숍. 구글 지도 평점 4.8(리뷰 1112개).', 'Coffee shop. Rated 4.8 on Google Maps (1112 reviews).'),
  place('meknes-cafe-2', 'meknes', 'cafe', 'coffeshopmeknes', 'Rue Bab Aïssi, Meknes, Morocco', '커피숍. 구글 지도 평점 4.9(리뷰 105개).', 'Coffee shop. Rated 4.9 on Google Maps (105 reviews).'),
  place('meknes-cafe-3', 'meknes', 'cafe', 'Gili Kitchen Meknes', 'Avenue Moulay Ismail, Meknes, Morocco', '커피숍. 구글 지도 평점 4.6(리뷰 153개).', 'Coffee shop. Rated 4.6 on Google Maps (153 reviews).'),
  place('meknes-cafe-4', 'meknes', 'cafe', 'Café 13', 'Résidence Les Jardins de Hamria, Meknes, Morocco', '카페. 구글 지도 평점 4.4(리뷰 301개).', 'Café. Rated 4.4 on Google Maps (301 reviews).'),
  place('meknes-cafe-5', 'meknes', 'cafe', 'Café 212', 'Rue de Bendoeng, Meknes, Morocco', '카페. 구글 지도 평점 4.5(리뷰 98개).', 'Café. Rated 4.5 on Google Maps (98 reviews).'),

  // —— ifrane: restaurants, bakeries and cafés (2026-12-03) ——
  place('ifrane-fine_dining-1', 'ifrane', 'fine_dining', 'La Mamma by My Lil Rome', 'Rue des Églantiers, Ifrane, Morocco', '이탈리아 요리 레스토랑. 구글 지도 평점 4.7(리뷰 639개).', 'Italian restaurant. Rated 4.7 on Google Maps (639 reviews).'),
  place('ifrane-fine_dining-2', 'ifrane', 'fine_dining', 'La Bella Napoli', 'Biranzarane, Ifrane, Morocco', '피자 식당. 구글 지도 평점 4.9(리뷰 313개).', 'Pizza restaurant. Rated 4.9 on Google Maps (313 reviews).'),
  place('ifrane-fine_dining-3', 'ifrane', 'fine_dining', 'Foodies Ifrane', 'Rue des Églantiers, Ifrane, Morocco', '햄버거 식당. 구글 지도 평점 4.5(리뷰 1598개).', 'Burger restaurant. Rated 4.5 on Google Maps (1598 reviews).'),
  place('ifrane-fine_dining-4', 'ifrane', 'fine_dining', 'Houari Grill', 'Ifrane, Morocco', '그릴 식당. 구글 지도 평점 4.3(리뷰 269개).', 'Grill restaurant. Rated 4.3 on Google Maps (269 reviews).'),
  place('ifrane-cafe-1', 'ifrane', 'cafe', 'Le Chalet Coffee Shop', 'Ifrane, Morocco', '커피숍. 구글 지도 평점 4.6(리뷰 170개).', 'Coffee shop. Rated 4.6 on Google Maps (170 reviews).'),
  place('ifrane-cafe-2', 'ifrane', 'cafe', 'Perk & Roll', 'Ifrane, Morocco', '커피숍. 구글 지도 평점 5.0(리뷰 95개).', 'Coffee shop. Rated 5.0 on Google Maps (95 reviews).'),

  // —— tetouan: restaurants, bakeries and cafés (2026-12-03) ——
  place('tetouan-fine_dining-1', 'tetouan', 'fine_dining', 'Dar La Médina Tetawen', '5 Rue Jamaâ Kbir, Medina, Tetouan, Morocco', '모로코 요리 레스토랑. 구글 지도 평점 4.7(리뷰 725개).', 'Moroccan restaurant. Rated 4.7 on Google Maps (725 reviews).'),
  place('tetouan-fine_dining-2', 'tetouan', 'fine_dining', 'El Reducto', 'Medina, Tetouan, Morocco', '레스토랑. 구글 지도 평점 4.3(리뷰 1268개).', 'Restaurant. Rated 4.3 on Google Maps (1268 reviews).'),
  place('tetouan-fine_dining-3', 'tetouan', 'fine_dining', 'Dar Bomba', 'Medina, Tetouan, Morocco', '고급 레스토랑. 구글 지도 평점 4.6(리뷰 167개).', 'Fine-dining restaurant. Rated 4.6 on Google Maps (167 reviews).'),
  place('tetouan-fine_dining-4', 'tetouan', 'fine_dining', 'Restaurant Al Fateh', 'Medina, Tetouan, Morocco', '모로코 요리 레스토랑. 구글 지도 평점 4.6(리뷰 215개).', 'Moroccan restaurant. Rated 4.6 on Google Maps (215 reviews).'),
  place('tetouan-fine_dining-5', 'tetouan', 'fine_dining', 'Maison Montei', 'Avenue de Meknès, Tetouan, Morocco', '레스토랑. 구글 지도 평점 4.6(리뷰 339개).', 'Restaurant. Rated 4.6 on Google Maps (339 reviews).'),
  place('tetouan-cafe-1', 'tetouan', 'cafe', 'Norte Coffee Gallery', 'Avenue Ahmed Ghanmia, Tetouan, Morocco', '커피숍. 구글 지도 평점 4.9(리뷰 223개).', 'Coffee shop. Rated 4.9 on Google Maps (223 reviews).'),
  place('tetouan-cafe-2', 'tetouan', 'cafe', 'Kaffeehaus Morocco', '4 Galerie Opera, Avenue des FAR, Tetouan, Morocco', '커피숍. 구글 지도 평점 4.7(리뷰 451개).', 'Coffee shop. Rated 4.7 on Google Maps (451 reviews).'),
  place('tetouan-cafe-3', 'tetouan', 'cafe', 'Olaso Coffee', 'Avenue Mohamed Daoud, Tetouan, Morocco', '커피숍. 구글 지도 평점 4.8(리뷰 261개).', 'Coffee shop. Rated 4.8 on Google Maps (261 reviews).'),
  place('tetouan-cafe-4', 'tetouan', 'cafe', 'Sans Titre Coffee Shop', 'River Residences, Avenue 9 Avril, Tetouan, Morocco', '커피숍. 구글 지도 평점 4.5(리뷰 193개).', 'Coffee shop. Rated 4.5 on Google Maps (193 reviews).'),
  place('tetouan-bakery-1', 'tetouan', 'bakery', 'Atelier à Croquer', 'Tetouan, Morocco', '과자점. 구글 지도 평점 4.6(리뷰 220개).', 'Pastry shop. Rated 4.6 on Google Maps (220 reviews).'),
  place('tetouan-bakery-2', 'tetouan', 'bakery', 'Chez BaBa : La Maison des Gourmandises', '49 Avenue Lamrabet Mohamed, Tetouan, Morocco', '빵집. 구글 지도 평점 5.0(리뷰 92개).', 'Bakery. Rated 5.0 on Google Maps (92 reviews).'),

  // —— asilah: restaurants, bakeries and cafés (2026-12-03) ——
  place('asilah-fine_dining-1', 'asilah', 'fine_dining', 'Dar Al Maghrebia', '7 Rue Al Banafsaj, Medina, Asilah, Morocco', '모로코 요리 레스토랑. 구글 지도 평점 4.5(리뷰 1291개).', 'Moroccan restaurant. Rated 4.5 on Google Maps (1291 reviews).'),
  place('asilah-fine_dining-2', 'asilah', 'fine_dining', 'Port XIV Restaurant', 'Avenue Moulay Hassan Ben Mahdi, Asilah, Morocco', '레스토랑. 구글 지도 평점 4.4(리뷰 669개).', 'Restaurant. Rated 4.4 on Google Maps (669 reviews).'),
  place('asilah-fine_dining-3', 'asilah', 'fine_dining', 'Al Alba Restaurant', '35 Lotissement Nakhil, Asilah, Morocco', '레스토랑. 구글 지도 평점 4.9(리뷰 534개).', 'Restaurant. Rated 4.9 on Google Maps (534 reviews).'),
  place('asilah-fine_dining-4', 'asilah', 'fine_dining', 'La Perle', 'Rue Allal Ben Abdallah, Asilah, Morocco', '레스토랑. 구글 지도 평점 4.4(리뷰 424개).', 'Restaurant. Rated 4.4 on Google Maps (424 reviews).'),
  place('asilah-fine_dining-5', 'asilah', 'fine_dining', 'Cultural Restaurant Andalusian', '13 Rue Al Okhouane, Medina, Asilah, Morocco', '레스토랑. 구글 지도 평점 4.4(리뷰 383개).', 'Restaurant. Rated 4.4 on Google Maps (383 reviews).'),
  place('asilah-cafe-1', 'asilah', 'cafe', 'Jus Farid Medina', 'Rue Mjima\'a, Medina, Asilah, Morocco', '카페. 구글 지도 평점 4.7(리뷰 120개).', 'Café. Rated 4.7 on Google Maps (120 reviews).'),

  // —— al-hoceima: restaurants, bakeries and cafés (2026-12-03) ——
  place('al-hoceima-fine_dining-1', 'al-hoceima', 'fine_dining', 'Barbecue Brother\'s', 'Avenue Sidi Abid, Al Hoceima, Morocco', '그릴 식당. 구글 지도 평점 4.9(리뷰 402개).', 'Grill restaurant. Rated 4.9 on Google Maps (402 reviews).'),
  place('al-hoceima-fine_dining-2', 'al-hoceima', 'fine_dining', 'Break', '25 Avenue Hassan II, Al Hoceima, Morocco', '햄버거 식당. 구글 지도 평점 4.3(리뷰 514개).', 'Burger restaurant. Rated 4.3 on Google Maps (514 reviews).'),
  place('al-hoceima-cafe-1', 'al-hoceima', 'cafe', 'Jawhara Coffee', 'Al Hoceima, Morocco', '카페. 구글 지도 평점 4.6(리뷰 119개).', 'Café. Rated 4.6 on Google Maps (119 reviews).'),

  // —— el-jadida: restaurants, bakeries and cafés (2026-12-03) ——
  place('el-jadida-fine_dining-1', 'el-jadida', 'fine_dining', 'Restaurant La Portugaise', '10 Rue Hachmi Bahbah, El Jadida, Morocco', '레스토랑. 구글 지도 평점 4.6(리뷰 1248개).', 'Restaurant. Rated 4.6 on Google Maps (1248 reviews).'),
  place('el-jadida-fine_dining-2', 'el-jadida', 'fine_dining', 'Star Fish', 'Avenue Ahfir, El Jadida, Morocco', '레스토랑. 구글 지도 평점 4.8(리뷰 789개).', 'Restaurant. Rated 4.8 on Google Maps (789 reviews).'),
  place('el-jadida-fine_dining-3', 'el-jadida', 'fine_dining', 'Dar Alfassi', 'El Jadida, Morocco', '모로코 요리 레스토랑. 구글 지도 평점 4.9(리뷰 310개).', 'Moroccan restaurant. Rated 4.9 on Google Maps (310 reviews).'),
  place('el-jadida-fine_dining-4', 'el-jadida', 'fine_dining', 'Little Mamma El Jadida', '20 Avenue des Nations Unies, El Jadida, Morocco', '이탈리아 요리 레스토랑. 구글 지도 평점 4.6(리뷰 744개).', 'Italian restaurant. Rated 4.6 on Google Maps (744 reviews).'),
  place('el-jadida-fine_dining-5', 'el-jadida', 'fine_dining', 'NAWA', '2 Avenue Annakhil, El Jadida, Morocco', '레스토랑. 구글 지도 평점 4.7(리뷰 260개).', 'Restaurant. Rated 4.7 on Google Maps (260 reviews).'),
  place('el-jadida-cafe-1', 'el-jadida', 'cafe', 'Le Duo Brunch Club', '20 Avenue des Nations Unies, El Jadida, Morocco', '브런치 카페. 구글 지도 평점 4.8(리뷰 273개).', 'Brunch café. Rated 4.8 on Google Maps (273 reviews).'),
  place('el-jadida-cafe-2', 'el-jadida', 'cafe', 'Le Lokal', 'El Jadida, Morocco', '카페. 구글 지도 평점 4.5(리뷰 394개).', 'Café. Rated 4.5 on Google Maps (394 reviews).'),

  // —— ouarzazate: restaurants, bakeries and cafés (2026-12-03) ——
  place('ouarzazate-fine_dining-1', 'ouarzazate', 'fine_dining', 'The Full Sun', '706 Avenue Moulay Rachid, Ouarzazate, Morocco', '레스토랑. 구글 지도 평점 4.7(리뷰 2397개).', 'Restaurant. Rated 4.7 on Google Maps (2397 reviews).'),
  place('ouarzazate-fine_dining-2', 'ouarzazate', 'fine_dining', 'La Datte d\'Or', 'Avenue Moulay Rachid, Ouarzazate, Morocco', '모로코 요리 레스토랑. 구글 지도 평점 4.8(리뷰 840개).', 'Moroccan restaurant. Rated 4.8 on Google Maps (840 reviews).'),
  place('ouarzazate-fine_dining-3', 'ouarzazate', 'fine_dining', 'Restaurant Toudgha', '506 Oued Eddahab, Ouarzazate, Morocco', '그릴 식당. 구글 지도 평점 4.9(리뷰 741개).', 'Grill restaurant. Rated 4.9 on Google Maps (741 reviews).'),
  place('ouarzazate-fine_dining-4', 'ouarzazate', 'fine_dining', 'Restaurant Douyria', 'Avenue Mohammed V, Ouarzazate, Morocco', '모로코 요리 레스토랑. 구글 지도 평점 4.5(리뷰 740개).', 'Moroccan restaurant. Rated 4.5 on Google Maps (740 reviews).'),
  place('ouarzazate-fine_dining-5', 'ouarzazate', 'fine_dining', 'La Rose des Sables', 'Route de Zagora (N9), Tabounte, Ouarzazate, Morocco', '레스토랑. 구글 지도 평점 4.7(리뷰 1437개).', 'Restaurant. Rated 4.7 on Google Maps (1437 reviews).'),
  place('ouarzazate-cafe-1', 'ouarzazate', 'cafe', 'Anwal Coffee Kitchen', 'Rue Figuig, Ouarzazate, Morocco', '커피숍. 구글 지도 평점 4.9(리뷰 268개).', 'Coffee shop. Rated 4.9 on Google Maps (268 reviews).'),
  place('ouarzazate-cafe-2', 'ouarzazate', 'cafe', 'Relax BS', 'Jardin 6 Novembre, Ouarzazate, Morocco', '카페. 구글 지도 평점 4.4(리뷰 117개).', 'Café. Rated 4.4 on Google Maps (117 reviews).'),

  // —— tinghir: restaurants, bakeries and cafés (2026-12-03) ——
  place('tinghir-fine_dining-1', 'tinghir', 'fine_dining', 'Café & Restaurant Central', '48 Rue Hassan II, Tinghir, Morocco', '모로코 요리 레스토랑. 구글 지도 평점 4.8(리뷰 1416개).', 'Moroccan restaurant. Rated 4.8 on Google Maps (1416 reviews).'),
  place('tinghir-fine_dining-2', 'tinghir', 'fine_dining', 'Restaurant Chez Michèle', 'Aït Ourjdal, Route de Toudra, Tinghir, Morocco', '레스토랑. 구글 지도 평점 4.7(리뷰 308개).', 'Restaurant. Rated 4.7 on Google Maps (308 reviews).'),
  place('tinghir-fine_dining-3', 'tinghir', 'fine_dining', 'Restaurant La Zone Tinghir', 'Boulevard Mohamed V, Tinghir, Morocco', '피자 식당. 구글 지도 평점 4.7(리뷰 457개).', 'Pizza restaurant. Rated 4.7 on Google Maps (457 reviews).'),
  place('tinghir-fine_dining-4', 'tinghir', 'fine_dining', 'Happy Nomad Restaurant', 'Tizgui, Todra Gorge, Tinghir, Morocco', '모로코 요리 레스토랑. 구글 지도 평점 4.7(리뷰 329개).', 'Moroccan restaurant. Rated 4.7 on Google Maps (329 reviews).'),
  place('tinghir-fine_dining-5', 'tinghir', 'fine_dining', 'Café Restaurant Source des Poissons Sacrés', 'R703, Todra Gorge road, Tinghir, Morocco', '모로코 요리 레스토랑. 구글 지도 평점 4.9(리뷰 616개).', 'Moroccan restaurant. Rated 4.9 on Google Maps (616 reviews).'),

  // —— agadir: restaurants, bakeries and cafés (2026-12-03) ——
  place('agadir-fine_dining-1', 'agadir', 'fine_dining', 'Blacksmith', '2 Rue des Orangers, Agadir, Morocco', '레스토랑. 구글 지도 평점 4.7(리뷰 4021개).', 'Restaurant. Rated 4.7 on Google Maps (4021 reviews).'),
  place('agadir-fine_dining-2', 'agadir', 'fine_dining', 'Restaurant La Pastilla', 'Complexe Tagadirt, Boulevard du 20 Août, Agadir, Morocco', '모로코 요리 레스토랑. 구글 지도 평점 4.7(리뷰 1541개).', 'Moroccan restaurant. Rated 4.7 on Google Maps (1541 reviews).'),
  place('agadir-fine_dining-3', 'agadir', 'fine_dining', 'Ma Poêle Smoke House', 'Rue de l\'Hôtel de Ville, Agadir, Morocco', '레스토랑. 구글 지도 평점 4.8(리뷰 1263개).', 'Restaurant. Rated 4.8 on Google Maps (1263 reviews).'),
  place('agadir-fine_dining-4', 'agadir', 'fine_dining', 'Restaurant Rafiq', 'Immeuble Assoulil, Boulevard Hassan II, Agadir, Morocco', '레스토랑. 구글 지도 평점 4.5(리뷰 2042개).', 'Restaurant. Rated 4.5 on Google Maps (2042 reviews).'),
  place('agadir-fine_dining-5', 'agadir', 'fine_dining', 'L\'Ardoise Gourmande', 'Immeuble Hasna, Boulevard Hassan II, Agadir, Morocco', '레스토랑. 구글 지도 평점 4.8(리뷰 583개).', 'Restaurant. Rated 4.8 on Google Maps (583 reviews).'),
  place('agadir-cafe-1', 'agadir', 'cafe', 'Positive Coffee Shop', 'Rue 2 Mars, Agadir, Morocco', '커피숍. 구글 지도 평점 4.8(리뷰 297개).', 'Coffee shop. Rated 4.8 on Google Maps (297 reviews).'),
  place('agadir-cafe-2', 'agadir', 'cafe', 'Wake UP', 'Avenue Mohamed El Fassi, Agadir, Morocco', '커피숍. 구글 지도 평점 4.5(리뷰 976개).', 'Coffee shop. Rated 4.5 on Google Maps (976 reviews).'),
  place('agadir-cafe-3', 'agadir', 'cafe', 'By The Way', 'Agadir, Morocco', '커피숍. 구글 지도 평점 4.4(리뷰 767개).', 'Coffee shop. Rated 4.4 on Google Maps (767 reviews).'),
  place('agadir-cafe-4', 'agadir', 'cafe', 'Café l\'Annexe', 'Rue Changuit, Agadir, Morocco', '커피숍. 구글 지도 평점 4.6(리뷰 109개).', 'Coffee shop. Rated 4.6 on Google Maps (109 reviews).'),
  place('agadir-cafe-5', 'agadir', 'cafe', 'Arabica Café', 'Avenue des FAR, Agadir, Morocco', '커피숍. 구글 지도 평점 4.5(리뷰 174개).', 'Coffee shop. Rated 4.5 on Google Maps (174 reviews).'),
  place('agadir-bakery-1', 'agadir', 'bakery', 'Ô Fruits d\'Argana', 'Boulevard Mohammed V, Agadir, Morocco', '과자점. 구글 지도 평점 4.8(리뷰 336개).', 'Pastry shop. Rated 4.8 on Google Maps (336 reviews).'),
  place('agadir-bakery-2', 'agadir', 'bakery', 'L\'Artisan by Lacen', 'Agadir, Morocco', '과자점. 구글 지도 평점 4.9(리뷰 157개).', 'Pastry shop. Rated 4.9 on Google Maps (157 reviews).'),
  place('agadir-bakery-3', 'agadir', 'bakery', 'Pâtisserie Galavan', 'Avenue des FAR, Agadir, Morocco', '과자점. 구글 지도 평점 4.4(리뷰 598개).', 'Pastry shop. Rated 4.4 on Google Maps (598 reviews).'),
  place('agadir-bakery-4', 'agadir', 'bakery', 'Happy Delices', 'Rue Aksri, Souika, Agadir, Morocco', '케이크 가게. 구글 지도 평점 4.9(리뷰 287개).', 'Cake shop. Rated 4.9 on Google Maps (287 reviews).'),
  place('agadir-bakery-5', 'agadir', 'bakery', 'Plaisirs Sucrés', 'Immeuble Yasmine, Founty, Agadir, Morocco', '과자점. 구글 지도 평점 4.4(리뷰 241개).', 'Pastry shop. Rated 4.4 on Google Maps (241 reviews).'),

  // —— taroudant: restaurants, bakeries and cafés (2026-12-03) ——
  place('taroudant-fine_dining-1', 'taroudant', 'fine_dining', 'Restaurant Atlas', '15 Avenue Moulay Rachid, Taroudant, Morocco', '모로코 요리 레스토랑. 구글 지도 평점 4.7(리뷰 201개).', 'Moroccan restaurant. Rated 4.7 on Google Maps (201 reviews).'),
  place('taroudant-fine_dining-2', 'taroudant', 'fine_dining', 'Chouwaya Tinzert', 'Taroudant, Morocco', '그릴 식당. 구글 지도 평점 4.3(리뷰 252개).', 'Grill restaurant. Rated 4.3 on Google Maps (252 reviews).'),
  place('taroudant-fine_dining-3', 'taroudant', 'fine_dining', 'Sushi Perla', 'Taroudant, Morocco', '아시아 요리 레스토랑. 구글 지도 평점 4.7(리뷰 108개).', 'Asian restaurant. Rated 4.7 on Google Maps (108 reviews).'),
  place('taroudant-cafe-1', 'taroudant', 'cafe', 'Hôtel-Restaurant Roudani', 'Place Assarag, Taroudant, Morocco', '카페. 구글 지도 평점 4.6(리뷰 154개).', 'Café. Rated 4.6 on Google Maps (154 reviews).'),

  // —— marrakech: restaurants, bakeries and cafés (2026-12-03) ——
  place('marrakech-fine_dining-3', 'marrakech', 'fine_dining', 'Restaurant Le Grand Bazar', 'Zanket El Guassabine, Medina, Marrakech, Morocco', '모로코 요리 레스토랑. 구글 지도 평점 4.8(리뷰 9410개).', 'Moroccan restaurant. Rated 4.8 on Google Maps (9410 reviews).'),
  place('marrakech-fine_dining-4', 'marrakech', 'fine_dining', 'Le Bistro Arabe', '4 Derb Lahbab, Rue Riad Zitoun el Kdim, Medina, Marrakech, Morocco', '모로코 요리 레스토랑. 구글 지도 평점 4.8(리뷰 16872개).', 'Moroccan restaurant. Rated 4.8 on Google Maps (16872 reviews).'),
  place('marrakech-fine_dining-5', 'marrakech', 'fine_dining', 'Naranj', '84 Rue Riad Zitoun el Jdid, Medina, Marrakech, Morocco', '레바논 요리 레스토랑. 구글 지도 평점 4.7(리뷰 5141개).', 'Lebanese restaurant. Rated 4.7 on Google Maps (5141 reviews).'),
  place('marrakech-cafe-3', 'marrakech', 'cafe', 'Cafe Clock', '224 Derb Chtouka, Kasbah, Marrakech, Morocco', '카페. 구글 지도 평점 4.4(리뷰 2697개).', 'Café. Rated 4.4 on Google Maps (2697 reviews).'),
  place('marrakech-cafe-4', 'marrakech', 'cafe', 'Kesh Cup', '29 Route Sidi Abdelaziz, Medina, Marrakech, Morocco', '커피숍. 구글 지도 평점 4.9(리뷰 508개).', 'Coffee shop. Rated 4.9 on Google Maps (508 reviews).'),
  place('marrakech-cafe-5', 'marrakech', 'cafe', 'Atay Cafe', '62 Rue Amsafah, Route Sidi Abdelaziz, Medina, Marrakech, Morocco', '카페. 구글 지도 평점 4.4(리뷰 2082개).', 'Café. Rated 4.4 on Google Maps (2082 reviews).'),
  place('marrakech-bakery-3', 'marrakech', 'bakery', 'Maison Sucrée (Riad Zitoun Lakdim)', '125 Rue Riad Zitoun el Kdim, Medina, Marrakech, Morocco', '과자점. 구글 지도 평점 4.9(리뷰 225개).', 'Pastry shop. Rated 4.9 on Google Maps (225 reviews).'),
  place('marrakech-bakery-4', 'marrakech', 'bakery', 'Patisserie Belkabir Medina', '65 Souk Semmarine, Medina, Marrakech, Morocco', '과자점. 구글 지도 평점 4.5(리뷰 220개).', 'Pastry shop. Rated 4.5 on Google Maps (220 reviews).'),
  place('marrakech-bakery-5', 'marrakech', 'bakery', 'Maison Moka', 'Résidence Majorelle, 12 Rue Mekka, Guéliz, Marrakech, Morocco', '과자점. 구글 지도 평점 4.8(리뷰 342개).', 'Pastry shop. Rated 4.8 on Google Maps (342 reviews).'),

  // —— fez: restaurants, bakeries and cafés (2026-12-03) ——
  place('fez-fine_dining-3', 'fez', 'fine_dining', 'Le Tarbouche', 'Ras Tyaline, Rue Talaa Kebira, Fes el Bali, Fez, Morocco', '모로코 요리 레스토랑. 구글 지도 평점 4.6(리뷰 2286개).', 'Moroccan restaurant. Rated 4.6 on Google Maps (2286 reviews).'),
  place('fez-fine_dining-4', 'fez', 'fine_dining', 'Fondouk Bazaar', '16 Talaa Kebira, Fes el Bali, Fez, Morocco', '지중해 요리 레스토랑. 구글 지도 평점 4.7(리뷰 1606개).', 'Mediterranean restaurant. Rated 4.7 on Google Maps (1606 reviews).'),
  place('fez-fine_dining-5', 'fez', 'fine_dining', 'Veggie Pause', '9 Rue de la Poste, Fes el Bali, Fez, Morocco', '채식 레스토랑. 구글 지도 평점 4.9(리뷰 1108개).', 'Vegetarian restaurant. Rated 4.9 on Google Maps (1108 reviews).'),
  place('fez-cafe-2', 'fez', 'cafe', 'Cafe Clock', '7 Derb el Magana, Talaa Kebira, Fes el Bali, Fez, Morocco', '카페. 구글 지도 평점 4.4(리뷰 4253개).', 'Café. Rated 4.4 on Google Maps (4253 reviews).'),
  place('fez-cafe-3', 'fez', 'cafe', 'Cinema Cafe', '8 Sidi Lkhayat, Fes el Bali, Fez, Morocco', '카페. 구글 지도 평점 4.6(리뷰 1755개).', 'Café. Rated 4.6 on Google Maps (1755 reviews).'),
  place('fez-cafe-4', 'fez', 'cafe', 'Médina Coffee Mug', 'Fes el Bali, Fez, Morocco', '커피숍. 구글 지도 평점 5.0(리뷰 627개).', 'Coffee shop. Rated 5.0 on Google Maps (627 reviews).'),
  place('fez-cafe-5', 'fez', 'cafe', 'Café Turath Almadeena', '47 Kantret Bou Rous, Talaa Kebira, Fes el Bali, Fez, Morocco', '커피숍. 구글 지도 평점 4.9(리뷰 130개).', 'Coffee shop. Rated 4.9 on Google Maps (130 reviews).'),
  place('fez-bakery-1', 'fez', 'bakery', 'Pâtisserie Chef Imad', 'Fez, Morocco', '과자점. 구글 지도 평점 4.9(리뷰 123개).', 'Pastry shop. Rated 4.9 on Google Maps (123 reviews).'),

  // —— rabat: restaurants, bakeries and cafés (2026-12-03) ——
  place('rabat-fine_dining-3', 'rabat', 'fine_dining', 'Restaurant Dar Al Arsa', '12 Avenue Hassan II, Rabat, Morocco', '모로코 요리 레스토랑. 구글 지도 평점 4.4(리뷰 3108개).', 'Moroccan restaurant. Rated 4.4 on Google Maps (3108 reviews).'),
  place('rabat-fine_dining-4', 'rabat', 'fine_dining', 'Restaurant Taghazout', 'Rue Sebbahi, Medina, Rabat, Morocco', '모로코 요리 레스토랑. 구글 지도 평점 4.7(리뷰 1111개).', 'Moroccan restaurant. Rated 4.7 on Google Maps (1111 reviews).'),
  place('rabat-fine_dining-5', 'rabat', 'fine_dining', 'Restaurant Marea', '9 Rue Al Marinyine, Rabat, Morocco', '해산물 레스토랑. 구글 지도 평점 4.6(리뷰 1453개).', 'Seafood restaurant. Rated 4.6 on Google Maps (1453 reviews).'),
  place('rabat-cafe-3', 'rabat', 'cafe', 'Bokeh Café', '51 Rue Joutia, Rabat, Morocco', '커피숍. 구글 지도 평점 4.7(리뷰 170개).', 'Coffee shop. Rated 4.7 on Google Maps (170 reviews).'),
  place('rabat-cafe-4', 'rabat', 'cafe', 'Cafe Bellona', 'Avenue Moulay Ismail, Rabat, Morocco', '커피숍. 구글 지도 평점 4.6(리뷰 373개).', 'Coffee shop. Rated 4.6 on Google Maps (373 reviews).'),
  place('rabat-cafe-5', 'rabat', 'cafe', 'Awal Cafe', '35 Avenue Oqba Ibn Naafi, Agdal, Rabat, Morocco', '카페. 구글 지도 평점 4.4(리뷰 814개).', 'Café. Rated 4.4 on Google Maps (814 reviews).'),
  place('rabat-bakery-1', 'rabat', 'bakery', 'Pâtisserie Boulangerie Rhouni', 'Rue Abdelaziz Benchekroun, Rabat, Morocco', '빵집. 구글 지도 평점 4.7(리뷰 127개).', 'Bakery. Rated 4.7 on Google Maps (127 reviews).'),
  place('rabat-bakery-2', 'rabat', 'bakery', 'Al Hayba Sweets', 'Avenue El Hadj Ahmed Cherkaoui, Agdal, Rabat, Morocco', '케이크 가게. 구글 지도 평점 4.8(리뷰 172개).', 'Cake shop. Rated 4.8 on Google Maps (172 reviews).'),
  place('rabat-bakery-3', 'rabat', 'bakery', 'Halawiat Sbai', 'Rue Sidi Fateh, Medina, Rabat, Morocco', '과자점. 구글 지도 평점 4.3(리뷰 387개).', 'Pastry shop. Rated 4.3 on Google Maps (387 reviews).'),

  // —— casablanca: restaurants, bakeries and cafés (2026-12-03) ——
  place('casablanca-fine_dining-4', 'casablanca', 'fine_dining', 'Le Cuistot Traditionnel', '3 Rue Abderrahman Sahraoui, Casablanca, Morocco', '모로코 요리 레스토랑. 구글 지도 평점 4.4(리뷰 2249개).', 'Moroccan restaurant. Rated 4.4 on Google Maps (2249 reviews).'),
  place('casablanca-fine_dining-5', 'casablanca', 'fine_dining', 'Restaurant Dar El Kaid', 'Rue Mohamed El Alaoui, Casablanca, Morocco', '모로코 요리 레스토랑. 구글 지도 평점 4.3(리뷰 1296개).', 'Moroccan restaurant. Rated 4.3 on Google Maps (1296 reviews).'),
  place('casablanca-cafe-1', 'casablanca', 'cafe', 'Holy Brunch', 'Rue Al Bouhtouri, Casablanca, Morocco', '브런치 카페. 구글 지도 평점 4.6(리뷰 1836개).', 'Brunch café. Rated 4.6 on Google Maps (1836 reviews).'),
  place('casablanca-cafe-2', 'casablanca', 'cafe', 'Kiki\'s Café Zerktouni', '237 Boulevard Zerktouni, Casablanca, Morocco', '카페. 구글 지도 평점 4.5(리뷰 915개).', 'Café. Rated 4.5 on Google Maps (915 reviews).'),
  place('casablanca-cafe-3', 'casablanca', 'cafe', 'Browse Coffee & Brunch', '12 Rue Abou Omar Al Harite, Casablanca, Morocco', '커피숍. 구글 지도 평점 4.5(리뷰 320개).', 'Coffee shop. Rated 4.5 on Google Maps (320 reviews).'),
  place('casablanca-cafe-4', 'casablanca', 'cafe', 'Ben\'s Coffee Shop', 'Boulevard Abdelmoumen & Rue Bachir Laalej, Casablanca, Morocco', '커피숍. 구글 지도 평점 4.5(리뷰 307개).', 'Coffee shop. Rated 4.5 on Google Maps (307 reviews).'),
  place('casablanca-cafe-5', 'casablanca', 'cafe', 'La Boutique du Café', '8 Rue Salim Cherkaoui, Casablanca, Morocco', '커피숍. 구글 지도 평점 4.7(리뷰 95개).', 'Coffee shop. Rated 4.7 on Google Maps (95 reviews).'),
  place('casablanca-bakery-2', 'casablanca', 'bakery', 'Pâtisserie Bennis Habous', '2 Rue Fkih El Gabbas, Habous, Casablanca, Morocco', '과자점. 구글 지도 평점 4.4(리뷰 2005개).', 'Pastry shop. Rated 4.4 on Google Maps (2005 reviews).'),
  place('casablanca-bakery-3', 'casablanca', 'bakery', 'Petits Beurres', '84 Boulevard de Khouribga, Casablanca, Morocco', '빵집. 구글 지도 평점 4.4(리뷰 1056개).', 'Bakery. Rated 4.4 on Google Maps (1056 reviews).'),
  place('casablanca-bakery-4', 'casablanca', 'bakery', 'Boulangerie Pâtisserie Al Barakata', '20 Rue Faidi Khalifa, Casablanca, Morocco', '빵집. 구글 지도 평점 4.3(리뷰 1211개).', 'Bakery. Rated 4.3 on Google Maps (1211 reviews).'),
  place('casablanca-bakery-5', 'casablanca', 'bakery', 'Maison Subtilité', 'Résidence El Hamd, Rue Aïn, Casablanca, Morocco', '과자점. 구글 지도 평점 4.8(리뷰 145개).', 'Pastry shop. Rated 4.8 on Google Maps (145 reviews).'),

  // —— tangier: restaurants, bakeries and cafés (2026-12-03) ——
  place('tangier-fine_dining-4', 'tangier', 'fine_dining', 'Restaurant Al Maimouni', 'Bab Dar Dbagh, Medina, Tangier, Morocco', '모로코 요리 레스토랑. 구글 지도 평점 4.6(리뷰 3085개).', 'Moroccan restaurant. Rated 4.6 on Google Maps (3085 reviews).'),
  place('tangier-fine_dining-5', 'tangier', 'fine_dining', 'Chez Hassan', '8 Rue de la Kasbah, Tangier, Morocco', '모로코 요리 레스토랑. 구글 지도 평점 4.6(리뷰 2225개).', 'Moroccan restaurant. Rated 4.6 on Google Maps (2225 reviews).'),
  place('tangier-cafe-1', 'tangier', 'cafe', 'Omeza Coffee Gallery', '20 Rue Allal Ben Abdellah, Tangier, Morocco', '커피숍. 구글 지도 평점 4.4(리뷰 1031개).', 'Coffee shop. Rated 4.4 on Google Maps (1031 reviews).'),
  place('tangier-cafe-2', 'tangier', 'cafe', 'Tsood', 'Rue de la Kasbah, Tangier, Morocco', '커피숍. 구글 지도 평점 4.8(리뷰 788개).', 'Coffee shop. Rated 4.8 on Google Maps (788 reviews).'),
  place('tangier-cafe-3', 'tangier', 'cafe', 'MARH Coffee Roasters', 'Immeuble Les Lumières, Tangier, Morocco', '직접 원두를 볶는 커피숍. 구글 지도 평점 4.7(리뷰 292개).', 'Coffee roastery café. Rated 4.7 on Google Maps (292 reviews).'),
  place('tangier-cafe-4', 'tangier', 'cafe', 'Benny\'s', '118 Avenue Sidi Mohamed Ben Abdellah, Tangier, Morocco', '브런치 카페. 구글 지도 평점 4.6(리뷰 370개).', 'Brunch café. Rated 4.6 on Google Maps (370 reviews).'),
  place('tangier-cafe-5', 'tangier', 'cafe', 'Café Baba', 'Rue Zaitouni, Kasbah, Tangier, Morocco', '카페. 구글 지도 평점 4.3(리뷰 703개).', 'Café. Rated 4.3 on Google Maps (703 reviews).'),
  place('tangier-bakery-2', 'tangier', 'bakery', 'Bab Al Madina Pastry', '28 Rue d\'Italie, Tangier, Morocco', '빵집. 구글 지도 평점 4.3(리뷰 1096개).', 'Bakery. Rated 4.3 on Google Maps (1096 reviews).'),
  place('tangier-bakery-3', 'tangier', 'bakery', 'Patisserie Alafrah', '33 Rue de la Kasbah, Tangier, Morocco', '과자점. 구글 지도 평점 4.8(리뷰 227개).', 'Pastry shop. Rated 4.8 on Google Maps (227 reviews).'),
  place('tangier-bakery-4', 'tangier', 'bakery', 'Pasteis de Nata by Yasmina', 'Avenue Tariq Ibn Ziad, Tangier, Morocco', '과자점. 구글 지도 평점 4.8(리뷰 241개).', 'Pastry shop. Rated 4.8 on Google Maps (241 reviews).'),
  place('tangier-bakery-5', 'tangier', 'bakery', 'Rose Pastry', 'Résidence Sanabil, Al Khayr, Tangier, Morocco', '과자점. 구글 지도 평점 4.7(리뷰 158개).', 'Pastry shop. Rated 4.7 on Google Maps (158 reviews).'),

  // —— chefchaouen: restaurants, bakeries and cafés (2026-12-03) ——
  place('chefchaouen-fine_dining-4', 'chefchaouen', 'fine_dining', 'Restaurant Paloma (Hamama)', 'Plaza Outa el Hammam, Chefchaouen, Morocco', '모로코 요리 레스토랑. 구글 지도 평점 4.6(리뷰 3729개).', 'Moroccan restaurant. Rated 4.6 on Google Maps (3729 reviews).'),
  place('chefchaouen-fine_dining-5', 'chefchaouen', 'fine_dining', 'Restaurant Bab Ssour', '31 Rue Benjelloun, Medina, Chefchaouen, Morocco', '모로코 요리 레스토랑. 구글 지도 평점 4.5(리뷰 2225개).', 'Moroccan restaurant. Rated 4.5 on Google Maps (2225 reviews).'),
  place('chefchaouen-cafe-1', 'chefchaouen', 'cafe', 'Coffee Break Chaouen', 'Plaza Outa el Hammam, Chefchaouen, Morocco', '커피숍. 구글 지도 평점 5.0(리뷰 853개).', 'Coffee shop. Rated 5.0 on Google Maps (853 reviews).'),
  place('chefchaouen-cafe-2', 'chefchaouen', 'cafe', 'Coffee Baba', 'Chefchaouen, Morocco', '커피숍. 구글 지도 평점 5.0(리뷰 666개).', 'Coffee shop. Rated 5.0 on Google Maps (666 reviews).'),
  place('chefchaouen-cafe-3', 'chefchaouen', 'cafe', 'Fornaccio Coffee & Kitchen', 'Avenue Sidi Abdelhamid, Chefchaouen, Morocco', '커피숍. 구글 지도 평점 4.8(리뷰 601개).', 'Coffee shop. Rated 4.8 on Google Maps (601 reviews).'),
  place('chefchaouen-cafe-4', 'chefchaouen', 'cafe', 'Moonlight Café & Restaurant', 'Immeuble Nour 2, Avenue Maghreb Arabe, Chefchaouen, Morocco', '카페. 구글 지도 평점 4.8(리뷰 650개).', 'Café. Rated 4.8 on Google Maps (650 reviews).'),
  place('chefchaouen-cafe-5', 'chefchaouen', 'cafe', 'Cafe Clock', '3 Derb Tijani, Medina, Chefchaouen, Morocco', '카페. 구글 지도 평점 4.5(리뷰 2272개).', 'Café. Rated 4.5 on Google Maps (2272 reviews).'),

  // —— essaouira: restaurants, bakeries and cafés (2026-12-03) ——
  place('essaouira-fine_dining-4', 'essaouira', 'fine_dining', 'Restaurant Sayef', '7 Rue d\'Agadir, Medina, Essaouira, Morocco', '모로코 요리 레스토랑. 구글 지도 평점 4.8(리뷰 1305개).', 'Moroccan restaurant. Rated 4.8 on Google Maps (1305 reviews).'),
  place('essaouira-fine_dining-5', 'essaouira', 'fine_dining', 'Fishburger Essaouira', '1 Rue de Tanger, Medina, Essaouira, Morocco', '해산물 레스토랑. 구글 지도 평점 4.6(리뷰 2874개).', 'Seafood restaurant. Rated 4.6 on Google Maps (2874 reviews).'),
  place('essaouira-cafe-1', 'essaouira', 'cafe', 'Café L\'Esprit', '32 Rue Touahen, Medina, Essaouira, Morocco', '커피숍. 구글 지도 평점 4.8(리뷰 682개).', 'Coffee shop. Rated 4.8 on Google Maps (682 reviews).'),
  place('essaouira-cafe-2', 'essaouira', 'cafe', 'Brotherhood Coffee Shop', '125 Avenue Sidi Mohamed Ben Abdellah, Medina, Essaouira, Morocco', '커피숍. 구글 지도 평점 5.0(리뷰 465개).', 'Coffee shop. Rated 5.0 on Google Maps (465 reviews).'),
  place('essaouira-cafe-3', 'essaouira', 'cafe', 'Mutalat', '71 Rue Touahen, Medina, Essaouira, Morocco', '카페. 구글 지도 평점 4.9(리뷰 329개).', 'Café. Rated 4.9 on Google Maps (329 reviews).'),
  place('essaouira-cafe-4', 'essaouira', 'cafe', 'Bonzo', 'Medina, Essaouira, Morocco', '커피숍. 구글 지도 평점 4.8(리뷰 491개).', 'Coffee shop. Rated 4.8 on Google Maps (491 reviews).'),
  place('essaouira-cafe-5', 'essaouira', 'cafe', 'Arabico Coffee Bar & Brunch', 'Avenue de l\'Istiqlal, Medina, Essaouira, Morocco', '커피숍. 구글 지도 평점 4.6(리뷰 325개).', 'Coffee shop. Rated 4.6 on Google Maps (325 reviews).'),

  // —— merzouga: restaurants, bakeries and cafés (2026-12-03) ——
  place('merzouga-fine_dining-3', 'merzouga', 'fine_dining', 'Restaurant Nora', 'Khamlia village, Route de Taouz, Merzouga, Morocco', '모로코 요리 레스토랑. 구글 지도 평점 4.6(리뷰 1180개).', 'Moroccan restaurant. Rated 4.6 on Google Maps (1180 reviews).'),
  place('merzouga-fine_dining-4', 'merzouga', 'fine_dining', 'Café Snack Restaurant Hamid', 'Ksar Hassi Labied, Merzouga, Morocco', '레스토랑. 구글 지도 평점 4.9(리뷰 1554개).', 'Restaurant. Rated 4.9 on Google Maps (1554 reviews).'),
  place('merzouga-fine_dining-5', 'merzouga', 'fine_dining', 'Restaurant Africa', 'Ksar Khamlia, Merzouga, Morocco', '모로코 요리 레스토랑. 구글 지도 평점 4.9(리뷰 617개).', 'Moroccan restaurant. Rated 4.9 on Google Maps (617 reviews).'),
]
