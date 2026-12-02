import { place } from './placeFactory'
import type { Place } from '../types'

export const placesSIExtra: Place[] = [
  // —— ljubljana ——
  place('ljubljana-fine_dining-1', 'ljubljana', 'fine_dining', 'Strelec', 'Grajska planota 1, 1000 Ljubljana, Slovenia', '류블랴나성 안의 미쉐린 1스타 레스토랑. 도시 전망과 함께 테이스팅 메뉴를 냅니다.', 'One-Michelin-star restaurant inside Ljubljana Castle, serving tasting menus with city views.', { michelin: 'star1' }),
  place('ljubljana-fine_dining-2', 'ljubljana', 'fine_dining', 'JB Restaurant', 'Volčji Potok 43G, 1235 Radomlje, Slovenia', '류블랴나 근교 라돔리에의 셰프 야네즈 브라토브시 레스토랑. 테이스팅 메뉴를 냅니다.', 'Restaurant of chef Janez Bratovž in Radomlje near Ljubljana, serving tasting menus.'),
  place('ljubljana-fine_dining-3', 'ljubljana', 'fine_dining', 'AS', 'Čopova ulica 5a, 1000 Ljubljana, Slovenia', '촙바 거리의 레스토랑. 스테이크와 파스타가 있습니다.', 'Restaurant on Čopova street with steaks and pasta.'),
  place('ljubljana-fine_dining-4', 'ljubljana', 'fine_dining', 'Gostilna Sokol', 'Ciril-Metodov trg 18, 1000 Ljubljana, Slovenia', '치릴-메토드 광장의 슬로베니아 전통 선술집.', 'Traditional Slovenian gostilna on Ciril-Metodov square.'),
  place('ljubljana-bakery-1', 'ljubljana', 'bakery', 'Brot Pekarna', 'Poljanska cesta 11, 1000 Ljubljana, Slovenia', '폴랸스카 거리의 베이커리', 'Bakery on Poljanska street in Ljubljana'),
  place('ljubljana-bakery-3', 'ljubljana', 'bakery', 'Butik lePotica', 'Stari trg 10, 1000 Ljubljana, Slovenia', '스타리 광장의 전통 포티차(호두빵) 전문점, 미니 사이즈로도 판매', 'Specialty shop on Stari trg selling traditional Slovenian potica nut roll, including mini sizes'),
  place('ljubljana-cafe-1', 'ljubljana', 'cafe', 'Čokl', 'Krekov trg 8, 1000 Ljubljana, Slovenia', '크레코브 광장의 카페, 테라스에서 류블랴나 성과 인형극장이 보임', 'Cafe on Krekov trg with a terrace overlooking Ljubljana Castle and the puppet theatre', { image: '/places/ljubljana-cafe-1.jpg' }),
  place('ljubljana-cafe-2', 'ljubljana', 'cafe', 'Tozd', 'Cankarjeva cesta 8, 1000 Ljubljana, Slovenia', '칸카르예바 거리의 힙스터 감성 카페 겸 바', 'Hipster-style cafe and bar on Cankarjeva cesta near the riverside', { image: '/places/ljubljana-cafe-2.jpg' }),
  place('ljubljana-cafe-3', 'ljubljana', 'cafe', 'Cafetino', 'Stari trg 5, 1000 Ljubljana, Slovenia', '스타리 광장의 커피숍. 원두를 골라 마실 수 있습니다.', 'Coffee shop on Stari trg where you can choose your beans.'),
  place('ljubljana-korean-1', 'ljubljana', 'korean', 'Ogam', 'Miklošičeva cesta 9d, 1000 Ljubljana, Slovenia', '미클로시체바 거리 상가 안의 가족 운영 한식당. 일요일은 쉽니다.', 'Family-run Korean restaurant in a shopping arcade on Miklošičeva cesta; closed Sundays.'),

  // —— bled ——
  place('bled-fine_dining-1', 'bled', 'fine_dining', 'Restaurant Julijana', 'Cesta Svobode 12, 4260 Bled, Slovenia', '그랜드 호텔 토플리체 안의 레스토랑. 미쉐린 가이드에 실려 있고 일·월요일은 쉽니다.', 'Restaurant in the Grand Hotel Toplice, listed in the Michelin Guide; closed Sundays and Mondays.'),
  place('bled-fine_dining-2', 'bled', 'fine_dining', 'Wine Bar & Restaurant Čarman', 'Cesta svobode 37, 4260 Bled, Slovenia', '체스타 스보보데 거리의 와인 바 겸 레스토랑.', 'Wine bar and restaurant on Cesta svobode in Bled.'),
  place('bled-fine_dining-3', 'bled', 'fine_dining', "Oštarija Peglez'n", 'Cesta svobode 19a, 4260 Bled, Slovenia', '블레드의 슬로베니아 전통 식당.', 'Traditional Slovenian restaurant in Bled.'),
  place('bled-bakery-1', 'bled', 'bakery', 'Slaščičarna Zima', 'Grajska cesta 3, 4260 Bled, Slovenia', '블레드 크림 케이크(크렘나 레지나)를 파는 제과점.', 'Pastry shop selling Bled’s kremna rezina cream cake.'),
  place('bled-bakery-2', 'bled', 'bakery', 'ŠMON Slaščičarna', 'Ljubljanska cesta 11, 4260 Bled, Slovenia', '류블랸스카 거리의 페이스트리 전문점', 'Pastry specialty shop on Ljubljanska cesta in Bled'),
  place('bled-bakery-3', 'bled', 'bakery', 'Pekarna Planika', 'Prešernova cesta 11, 4260 Bled, Slovenia', '프레셰르노바 거리의 베이커리', 'Bakery on Prešernova cesta in Bled'),
  place('bled-cafe-1', 'bled', 'cafe', 'Kavarna Belvedere', 'Cesta svobode 18, 4260 Bled, Slovenia', '요제 플레치니크가 설계한 빌라 블레드 정원의 파빌리온 카페. 5~9월에만 엽니다.', 'Pavilion café designed by Jože Plečnik in the grounds of Vila Bled; open May to September only.'),

  // —— piran ——
  place('piran-fine_dining-1', 'piran', 'fine_dining', 'Pri Mari', 'Dantejeva ulica 17, 6330 Piran, Slovenia', '지역 어부의 생선을 쓰는 피란의 가족 운영 식당.', 'Family-run Piran restaurant using fish from local fishermen.'),
  place('piran-fine_dining-2', 'piran', 'fine_dining', 'Seafood Restaurant Polpo', 'Fornače 35, 6330 Piran, Slovenia', '포르나체 지역의 해산물 식당.', 'Seafood restaurant in the Fornače area of Piran.'),
  place('piran-fine_dining-3', 'piran', 'fine_dining', 'Gostilna Rostelin', 'Kosovelova ulica 2, 6330 Piran, Slovenia', '피란 구시가의 가스틸나(전통 식당).', 'Gostilna (traditional inn) in Piran\'s old town.'),
  place('piran-bakery-1', 'piran', 'bakery', 'Naša Pekarna', 'Via Fran Levstik 1, 6330 Piran, Slovenia', '타르티니 광장 근처 시장가의 빵집.', 'Bakery near the market by Tartini Square.'),
  place('piran-bakery-2', 'piran', 'bakery', 'Slaščičarna "PIRAN" Pasticceria', 'Cankarjevo nabrežje 1, 6330 Piran, Slovenia', '찬카리예보 나브레제 거리의 페이스트리 전문점', 'Pastry specialty shop on Cankarjevo nabrežje in Piran'),
  place('piran-cafe-1', 'piran', 'cafe', 'Caffe Neptun', 'Dantejeva ulica 4, 6330 Piran, Slovenia', '지속가능성과 품질을 함께 추구하는 피란의 스페셜티 커피숍', 'Piran specialty coffee shop focused equally on sustainability and quality'),
  place('piran-cafe-2', 'piran', 'cafe', 'Cafinho Piran', 'Prešernovo nabrežje 4, 6330 Piran, Slovenia', '프레셰르노보 해안 산책로의 카페 겸 바.', 'Café and bar on the Prešernovo nabrežje waterfront.'),
  place('piran-cafe-3', 'piran', 'cafe', 'Caffè al Teatro', 'Stjenkova ulica 1, 6330 Piran, Slovenia', '스티엔코바 거리의 카페 겸 바', 'Cafe and bar on Stjenkova ulica in Piran'),

  // —— maribor ——
  place('maribor-fine_dining-2', 'maribor', 'fine_dining', 'Restavracija Mak', 'Osojnikova ulica 20, 2000 Maribor, Slovenia', '셰프 다비드 브라치코가 긴 테이스팅 메뉴 하나만 내는 마리보르의 레스토랑.', 'Maribor restaurant where chef David Vračko serves a single long tasting menu.'),
  place('maribor-fine_dining-3', 'maribor', 'fine_dining', 'Restavracija Sedem', 'Cafova ulica 7, 2000 Maribor, Slovenia', '차포바 거리의 레스토랑.', 'Restaurant on Cafova ulica in Maribor.'),
  place('maribor-fine_dining-5', 'maribor', 'fine_dining', 'Baščaršija', 'Poštna ulica 8, 2000 Maribor, Slovenia', '포슈트나 거리의 발칸 요리 식당.', 'Balkan restaurant on Poštna ulica in Maribor.'),
  place('maribor-bakery-2', 'maribor', 'bakery', 'Pekarna Totaj', 'Ruska ulica 7, 2000 Maribor, Slovenia', '루스카 거리의 빵집.', 'Bakery on Ruska ulica in Maribor.'),
  place('maribor-bakery-3', 'maribor', 'bakery', 'Pekarna Zenit', 'Železnikova ulica 11, 2000 Maribor, Slovenia', '젤레즈니코바 거리의 베이커리', 'Bakery on Železnikova ulica in Maribor'),
  place('maribor-cafe-1', 'maribor', 'cafe', 'HiKoFi', 'Tyrševa 13, 2000 Maribor, Slovenia', '마리보르의 작은 스페셜티 커피숍.', 'Small specialty coffee shop in Maribor.'),
  place('maribor-cafe-2', 'maribor', 'cafe', 'my Cafe', 'Partizanska cesta 1, 2000 Maribor, Slovenia', '파르티잔스카 대로의 카페.', 'Café on Partizanska cesta in Maribor.'),
  place('maribor-cafe-3', 'maribor', 'cafe', 'Rooster Coffee', 'Ulica 10. oktobra 1, 2000 Maribor, Slovenia', '10월 10일 거리의 커피숍.', 'Coffee shop on Ulica 10. oktobra in Maribor.', { image: '/places/maribor-cafe-3.jpg' }),

  // —— postojna ——
  place('postojna-fine_dining-1', 'postojna', 'fine_dining', 'Bistro Štorja', 'Ulica 1. maja 1, 6230 Postojna, Slovenia', '전통과 현대 감각을 섞은 포스토이나의 비스트로.', 'Postojna bistro mixing traditional and modern cooking.'),
  place('postojna-fine_dining-2', 'postojna', 'fine_dining', 'Gostilna Ob Kaminu', 'Tržaška cesta 88, 6230 Postojna, Slovenia', '트르자슈카 대로의 레스토랑.', 'Restaurant on Tržaška cesta in Postojna.'),

  // —— postojna: bakeries and cafés (2026-11-04) ——
  place('postojna-cafe-1', 'postojna', 'cafe', 'Qubik caffe', 'Novi trg 8, 6230 Postojna', '시내 광장의 카페.', 'Café on the town square.'),
  place('postojna-cafe-2', 'postojna', 'cafe', 'Time Out Caffè', 'Tržaška cesta 62, 6230 Postojna', '시내의 카페.', 'Café in the town.'),

  // —— bohinj: restaurants, bakeries and cafés (2026-11-06) ——
  place('bohinj-fine_dining-1', 'bohinj', 'fine_dining', 'Restavracija Majerca', 'Stara Fužina 19, 4265 Bohinjsko jezero, Slovenia', '스타라 푸지나 마을 부티크 호텔 안의 아담한 레스토랑. 미쉐린 빕 구르망.', 'Intimate restaurant in a boutique hotel in Stara Fužina village. MICHELIN Bib Gourmand.', { michelin: 'bib' }),
  place('bohinj-fine_dining-2', 'bohinj', 'fine_dining', 'Vila Muhr Gourmet', 'Ribčev Laz 45, 4265 Bohinjsko jezero, Slovenia', '호숫가 마을 리브체우 라즈의 고급 레스토랑.', 'Fine-dining restaurant in the lakeside village of Ribčev Laz.'),
  place('bohinj-fine_dining-3', 'bohinj', 'fine_dining', 'Restaurant Sunrose 7', 'Triglavska cesta 7, 4264 Bohinjska Bistrica, Slovenia', '보힌스카 비스트리차 호텔의 레스토랑.', 'Hotel restaurant in Bohinjska Bistrica.'),
  place('bohinj-bakery-1', 'bohinj', 'bakery', 'Pekarna Planika', 'Triglavska cesta 52, 4264 Bohinjska Bistrica, Slovenia', '보힌스카 비스트리차의 빵집.', 'Bakery in Bohinjska Bistrica.'),

  // —— ptuj: restaurants, bakeries and cafés (2026-11-06) ——
  place('ptuj-fine_dining-1', 'ptuj', 'fine_dining', 'Gostilna Amadeus', 'Prešernova ulica 36, 2250 Ptuj, Slovenia', '구시가의 슬로베니아 요리 식당.', 'Slovenian restaurant in the old town.'),
  place('ptuj-fine_dining-2', 'ptuj', 'fine_dining', 'Gostilna Ribič', 'Dravska ulica 9, 2250 Ptuj, Slovenia', '드라바 강가의 생선·슬로베니아 요리 식당.', 'Fish and Slovenian dishes by the Drava.'),
  place('ptuj-fine_dining-3', 'ptuj', 'fine_dining', 'Gostilna Rozika', 'Slomškova ulica 7, 2250 Ptuj, Slovenia', '구시가의 가정식 식당.', 'Home-style restaurant in the old town.'),
  place('ptuj-fine_dining-4', 'ptuj', 'fine_dining', 'Restaurant Pomaranča', 'Ob Dravi 3a, 2250 Ptuj, Slovenia', '드라바 강변의 레스토랑.', 'Restaurant on the Drava riverside.'),
  place('ptuj-cafe-1', 'ptuj', 'cafe', 'Kavarna Bodi', 'Ulica heroja Lacka 8, 2250 Ptuj, Slovenia', '구시가의 카페.', 'Café in the old town.'),
  place('ptuj-cafe-2', 'ptuj', 'cafe', 'Kavoteka', 'Ulica 25. maja 13b, 2250 Ptuj, Slovenia', '커피 카페.', 'Coffee café.'),
  place('ptuj-cafe-3', 'ptuj', 'cafe', 'Kavarna Malina', 'Novi trg 3, 2250 Ptuj, Slovenia', '노비 광장의 카페.', 'Café on Novi trg.'),
  place('ptuj-cafe-4', 'ptuj', 'cafe', 'Čokoladna kavarna Teta Frida', 'Mestni trg 2, 2250 Ptuj, Slovenia', '시청 광장의 초콜릿 카페.', 'Chocolate café on the town-hall square.'),
  place('ptuj-bakery-1', 'ptuj', 'bakery', 'Brahaj pekarstvo', 'Ulica heroja Lacka 10, 2250 Ptuj, Slovenia', '구시가의 빵집.', 'Bakery in the old town.'),
  place('ptuj-bakery-2', 'ptuj', 'bakery', 'Trgovina presta', 'Miklošičeva ulica 3, 2250 Ptuj, Slovenia', '프레첼과 빵을 파는 작은 가게.', 'Small shop selling pretzels and bread.'),

  // —— bovec: restaurants, bakeries and cafés (2026-11-06) ——
  place('bovec-fine_dining-1', 'bovec', 'fine_dining', 'Hiša Franko', 'Staro selo 1, 5222 Kobarid, Slovenia', '코바리드 근처 셰프 아나 로시의 레스토랑. 미쉐린 3스타.', 'Chef Ana Roš’s restaurant near Kobarid. Three MICHELIN stars.', { michelin: 'star3' }),
  place('bovec-fine_dining-2', 'bovec', 'fine_dining', 'Hiša Polonka', 'Gregorčičeva ulica 1, 5222 Kobarid, Slovenia', '코바리드 중심의 선술집 겸 식당. 미쉐린 가이드 선정.', 'Lively tavern-restaurant in the centre of Kobarid. In the MICHELIN Guide.'),
  place('bovec-fine_dining-3', 'bovec', 'fine_dining', 'Bistro 9:45', 'Ravni Laz 18, 5230 Bovec, Slovenia', '보베츠 외곽 자연 속의 작은 비스트로. 미쉐린 가이드 선정.', 'Small bistro in the countryside on the edge of Bovec. In the MICHELIN Guide.'),
  place('bovec-fine_dining-4', 'bovec', 'fine_dining', 'Gostilna Žvikar', 'Podklopca 4, 5230 Bovec, Slovenia', '보베츠의 슬로베니아 요리 식당.', 'Slovenian restaurant in Bovec.'),
  place('bovec-bakery-1', 'bovec', 'bakery', 'Pekarna Bovec', 'Mala vas 14, 5230 Bovec, Slovenia', '마을 빵집.', 'Village bakery.'),

  // —— koper: restaurants, bakeries and cafés (2026-11-06) ——
  place('koper-fine_dining-1', 'koper', 'fine_dining', 'Kogo', 'Šmarska cesta 1, 6000 Koper, Slovenia', '시내에서 조금 떨어진 현대식 레스토랑. 미쉐린 가이드 선정.', 'Modern restaurant a little out of the centre. In the MICHELIN Guide.'),
  place('koper-fine_dining-2', 'koper', 'fine_dining', 'Salicornia', 'Sermin 74, 6000 Koper, Slovenia', '시내 외곽 세르민의 밝은 레스토랑. 미쉐린 가이드 선정.', 'Bright restaurant in Sermin, on the edge of town. In the MICHELIN Guide.'),
  place('koper-fine_dining-3', 'koper', 'fine_dining', 'Restavracija Hotela Marina', 'Veliki trg 11, 6310 Izola, Slovenia', '이졸라 항구 앞 호텔 레스토랑. 미쉐린 가이드 선정.', 'Hotel restaurant facing Izola harbour. In the MICHELIN Guide.'),
  place('koper-fine_dining-4', 'koper', 'fine_dining', 'Stella Maris', 'Ukmarjev trg, 6000 Koper, Slovenia', '항구 앞의 생선 식당 겸 바.', 'Fish canteen and bar by the harbour.'),
  place('koper-fine_dining-5', 'koper', 'fine_dining', 'Gostilna Pri Tinetu', 'Gortanov trg 14, 6000 Koper, Slovenia', '구시가의 가정식 식당.', 'Home-style restaurant in the old town.'),
  place('koper-fine_dining-6', 'koper', 'fine_dining', 'Capra', 'Pristaniška ulica, 6000 Koper, Slovenia', '항구 쪽의 지중해 요리 레스토랑.', 'Mediterranean restaurant near the port.'),
  place('koper-cafe-1', 'koper', 'cafe', 'Kavarna Kapitanija', 'Ukmarjev trg 8, 6000 Koper, Slovenia', '항구 앞 광장의 카페.', 'Café on the harbour square.'),
  place('koper-cafe-2', 'koper', 'cafe', 'Golden Loggia', 'Titov trg 1, 6000 Koper, Slovenia', '티토 광장 로지아 안의 카페.', 'Café in the loggia on Tito Square.'),
  place('koper-cafe-3', 'koper', 'cafe', 'Kavarna & Brunch Cappuccino', 'Kopališko nabrežje, 6000 Koper, Slovenia', '바닷가 산책로의 카페 겸 브런치 가게.', 'Café and brunch spot on the seafront promenade.'),
  place('koper-bakery-1', 'koper', 'bakery', 'Slaščičarna Tradicija', 'Repičeva ulica 2, 6000 Koper, Slovenia', '구시가의 과자점.', 'Pastry shop in the old town.'),
  place('koper-bakery-2', 'koper', 'bakery', 'Europa Bakery', 'Kidričeva ulica 4, 6000 Koper, Slovenia', '구시가의 빵집.', 'Bakery in the old town.'),

  // —— novo-mesto: restaurants, bakeries and cafés (2026-12-02) ——
  place('novo-mesto-fine_dining-1', 'novo-mesto', 'fine_dining', 'Gostilnica Barba', 'Topliška cesta 2a, Novo mesto, Slovenia', '지중해 요리 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.7(리뷰 356개).', 'Mediterranean restaurant. Listed in the MICHELIN Guide. Rated 4.7 on Google Maps (356 reviews).'),
  place('novo-mesto-fine_dining-2', 'novo-mesto', 'fine_dining', 'Vira azijski bistro', 'Rozmanova ulica 4, Novo mesto, Slovenia', '아시아 요리 레스토랑. 구글 지도 평점 5.0(리뷰 506개).', 'Asian restaurant. Rated 5.0 on Google Maps (506 reviews).'),
  place('novo-mesto-fine_dining-3', 'novo-mesto', 'fine_dining', 'Don Bobi', 'Kandijska cesta 14, Novo mesto, Slovenia', '이탈리아 요리 레스토랑. 구글 지도 평점 4.7(리뷰 666개).', 'Italian restaurant. Rated 4.7 on Google Maps (666 reviews).'),
  place('novo-mesto-fine_dining-4', 'novo-mesto', 'fine_dining', 'Gostilna Gedžo', 'Bršljin 37, Novo mesto, Slovenia', '레스토랑. 구글 지도 평점 4.7(리뷰 856개).', 'Restaurant. Rated 4.7 on Google Maps (856 reviews).'),
  place('novo-mesto-fine_dining-5', 'novo-mesto', 'fine_dining', 'Jernejev hram', 'Ljubljanska cesta 22, Novo mesto, Slovenia', '레스토랑. 구글 지도 평점 4.6(리뷰 673개).', 'Restaurant. Rated 4.6 on Google Maps (673 reviews).'),
  place('novo-mesto-fine_dining-6', 'novo-mesto', 'fine_dining', 'Gostilna Pr\' leseni žlici', 'Podbevškova ulica 2, Novo mesto, Slovenia', '레스토랑. 구글 지도 평점 4.5(리뷰 523개).', 'Restaurant. Rated 4.5 on Google Maps (523 reviews).'),
  place('novo-mesto-bakery-1', 'novo-mesto', 'bakery', 'Pekarna Rekord', 'Koštialova ulica 1, Novo mesto, Slovenia', '빵집. 구글 지도 평점 4.6(리뷰 230개).', 'Bakery. Rated 4.6 on Google Maps (230 reviews).'),
  place('novo-mesto-bakery-2', 'novo-mesto', 'bakery', 'Pralina', 'Otoška cesta 5, Novo mesto, Slovenia', '디저트 전문점. 구글 지도 평점 4.5(리뷰 1167개).', 'Dessert shop. Rated 4.5 on Google Maps (1167 reviews).'),
  place('novo-mesto-cafe-1', 'novo-mesto', 'cafe', 'Kavarna Meščanka', 'Glavni trg 17, Novo mesto, Slovenia', '커피숍. 구글 지도 평점 4.9(리뷰 172개).', 'Coffee shop. Rated 4.9 on Google Maps (172 reviews).'),
  place('novo-mesto-cafe-2', 'novo-mesto', 'cafe', 'Brivbarnica', 'Foersterjeva ulica 4, Novo mesto, Slovenia', '카페. 구글 지도 평점 4.7(리뷰 170개).', 'Café. Rated 4.7 on Google Maps (170 reviews).'),
  place('novo-mesto-cafe-3', 'novo-mesto', 'cafe', 'KCJT Art Caffe', 'Novi trg 5, Novo mesto, Slovenia', '커피숍. 구글 지도 평점 4.6(리뷰 115개).', 'Coffee shop. Rated 4.6 on Google Maps (115 reviews).'),
  place('novo-mesto-cafe-4', 'novo-mesto', 'cafe', 'Mestna kavarna', 'Glavni trg 11, Novo mesto, Slovenia', '카페. 구글 지도 평점 4.5(리뷰 126개).', 'Café. Rated 4.5 on Google Maps (126 reviews).'),
  place('novo-mesto-cafe-5', 'novo-mesto', 'cafe', 'Bistro Lira', 'Novi trg 10, Novo mesto, Slovenia', '카페. 구글 지도 평점 4.4(리뷰 390개).', 'Café. Rated 4.4 on Google Maps (390 reviews).'),

  // —— kamnik: restaurants, bakeries and cafés (2026-12-02) ——
  place('kamnik-fine_dining-1', 'kamnik', 'fine_dining', 'Tsnim', 'Šutna 68, Kamnik, Slovenia', '시리아 요리 레스토랑. 구글 지도 평점 4.8(리뷰 1315개).', 'Syrian restaurant. Rated 4.8 on Google Maps (1315 reviews).'),
  place('kamnik-fine_dining-2', 'kamnik', 'fine_dining', 'Korobač', 'Šutna 76, Kamnik, Slovenia', '비스트로. 구글 지도 평점 4.7(리뷰 549개).', 'Bistro. Rated 4.7 on Google Maps (549 reviews).'),
  place('kamnik-fine_dining-3', 'kamnik', 'fine_dining', 'Pr\' Jakcu', 'Prešernova ulica 14c, Kamnik, Slovenia', '비스트로. 구글 지도 평점 4.9(리뷰 156개).', 'Bistro. Rated 4.9 on Google Maps (156 reviews).'),
  place('kamnik-fine_dining-4', 'kamnik', 'fine_dining', 'Kordun Grill', 'Perovo 27, Kamnik, Slovenia', '그릴 식당. 구글 지도 평점 4.7(리뷰 1254개).', 'Grill restaurant. Rated 4.7 on Google Maps (1254 reviews).'),
  place('kamnik-fine_dining-5', 'kamnik', 'fine_dining', 'Stari grad nad Kamnikom', 'Novi trg 5, Kamnik, Slovenia', '레스토랑. 구글 지도 평점 4.5(리뷰 582개).', 'Restaurant. Rated 4.5 on Google Maps (582 reviews).'),
  place('kamnik-bakery-1', 'kamnik', 'bakery', 'Kamniška pekarna', 'Ljubljanska cesta 3d, Kamnik, Slovenia', '빵집. 구글 지도 평점 4.5(리뷰 290개).', 'Bakery. Rated 4.5 on Google Maps (290 reviews).'),
  place('kamnik-bakery-2', 'kamnik', 'bakery', 'Kavarna in slaščičarna Toscana', 'Ljubljanska cesta 3c, Kamnik, Slovenia', '과자점. 구글 지도 평점 4.3(리뷰 880개).', 'Pastry shop. Rated 4.3 on Google Maps (880 reviews).'),
  place('kamnik-cafe-1', 'kamnik', 'cafe', 'Caferacer Bar pr\' Jodlu', 'Glavni trg 1, Kamnik, Slovenia', '카페 바. 구글 지도 평점 4.7(리뷰 572개).', 'Café-bar. Rated 4.7 on Google Maps (572 reviews).'),
  place('kamnik-cafe-2', 'kamnik', 'cafe', 'Moja zgodba Cafe', 'Glavni trg 25, Kamnik, Slovenia', '카페. 구글 지도 평점 4.7(리뷰 270개).', 'Café. Rated 4.7 on Google Maps (270 reviews).'),
  place('kamnik-cafe-3', 'kamnik', 'cafe', 'Čarobni vrtiček', 'Novi trg 26b, Kamnik, Slovenia', '카페. 구글 지도 평점 4.5(리뷰 205개).', 'Café. Rated 4.5 on Google Maps (205 reviews).'),

  // —— radovljica: restaurants, bakeries and cafés (2026-12-02) ——
  place('radovljica-fine_dining-1', 'radovljica', 'fine_dining', 'Hiša Linhart', 'Linhartov trg 17, Radovljica, Slovenia', '현대 요리 레스토랑. 미쉐린 1스타. 구글 지도 평점 4.6(리뷰 419개).', 'Contemporary restaurant. One MICHELIN star. Rated 4.6 on Google Maps (419 reviews).', { michelin: 'star1' }),
  place('radovljica-fine_dining-2', 'radovljica', 'fine_dining', 'Gostilna Avguštin', 'Linhartov trg 15, Radovljica, Slovenia', '동유럽 요리 레스토랑. 구글 지도 평점 4.5(리뷰 1235개).', 'Eastern European restaurant. Rated 4.5 on Google Maps (1235 reviews).'),
  place('radovljica-fine_dining-3', 'radovljica', 'fine_dining', 'Gostilna Lectar', 'Linhartov trg 2, Radovljica, Slovenia', '레스토랑. 구글 지도 평점 4.4(리뷰 1610개).', 'Restaurant. Rated 4.4 on Google Maps (1610 reviews).'),
  place('radovljica-fine_dining-4', 'radovljica', 'fine_dining', 'Grajska gostilnica', 'Kranjska cesta 2, Radovljica, Slovenia', '동유럽 요리 레스토랑. 구글 지도 평점 4.5(리뷰 931개).', 'Eastern European restaurant. Rated 4.5 on Google Maps (931 reviews).'),
  place('radovljica-fine_dining-5', 'radovljica', 'fine_dining', 'Baffi House of Pizza', 'Gorenjska cesta 24, Radovljica, Slovenia', '피자 식당. 구글 지도 평점 4.8(리뷰 1351개).', 'Pizza restaurant. Rated 4.8 on Google Maps (1351 reviews).'),
  place('radovljica-fine_dining-6', 'radovljica', 'fine_dining', 'Roza Slon', 'Kranjska cesta 4a, Radovljica, Slovenia', '태국 요리 레스토랑. 구글 지도 평점 4.9(리뷰 139개).', 'Thai restaurant. Rated 4.9 on Google Maps (139 reviews).'),
  place('radovljica-bakery-1', 'radovljica', 'bakery', 'Radolska čokolada', 'Gorenjska cesta 4, Radovljica, Slovenia', '초콜릿 가게. 구글 지도 평점 4.8(리뷰 216개).', 'Chocolate shop. Rated 4.8 on Google Maps (216 reviews).'),
  place('radovljica-bakery-2', 'radovljica', 'bakery', 'Kepca domači sladoled', 'Linhartov trg 12, Radovljica, Slovenia', '아이스크림 가게. 구글 지도 평점 4.9(리뷰 244개).', 'Ice-cream shop. Rated 4.9 on Google Maps (244 reviews).'),
  place('radovljica-cafe-1', 'radovljica', 'cafe', 'Čajna soba & kavarna Knjižnica', 'Vurnikov trg 1, Radovljica, Slovenia', '찻집. 구글 지도 평점 4.9(리뷰 121개).', 'Tea room. Rated 4.9 on Google Maps (121 reviews).'),
  place('radovljica-cafe-2', 'radovljica', 'cafe', 'Academia Coffee Shop', 'Ljubljanska cesta 9, Radovljica, Slovenia', '커피숍. 구글 지도 평점 4.7(리뷰 354개).', 'Coffee shop. Rated 4.7 on Google Maps (354 reviews).'),
  place('radovljica-cafe-3', 'radovljica', 'cafe', 'Caffeteria', 'Kranjska cesta 4, Radovljica, Slovenia', '카페. 구글 지도 평점 4.6(리뷰 171개).', 'Café. Rated 4.6 on Google Maps (171 reviews).'),
  place('radovljica-cafe-4', 'radovljica', 'cafe', 'Kavarna Kino', 'Gorenjska cesta 19a, Radovljica, Slovenia', '카페. 구글 지도 평점 4.6(리뷰 353개).', 'Café. Rated 4.6 on Google Maps (353 reviews).'),
  place('radovljica-cafe-5', 'radovljica', 'cafe', 'Cafe Vidic', 'Linhartov trg 2, Radovljica, Slovenia', '카페. 구글 지도 평점 4.4(리뷰 615개).', 'Café. Rated 4.4 on Google Maps (615 reviews).'),

  // —— kranj: restaurants, bakeries and cafés (2026-12-02) ——
  place('kranj-fine_dining-1', 'kranj', 'fine_dining', 'Gostilna Krištof', 'Predoslje 22, Kranj, Slovenia', '고급 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.8(리뷰 845개).', 'Fine-dining restaurant. Listed in the MICHELIN Guide. Rated 4.8 on Google Maps (845 reviews).'),
  place('kranj-fine_dining-2', 'kranj', 'fine_dining', 'Restavracija Stara Pravda', 'Partizanska cesta 17, Kranj, Slovenia', '레스토랑. 구글 지도 평점 4.7(리뷰 1858개).', 'Restaurant. Rated 4.7 on Google Maps (1858 reviews).'),
  place('kranj-fine_dining-3', 'kranj', 'fine_dining', 'Gostilna Ivan', 'Prešernova ulica 16, Kranj, Slovenia', '레스토랑. 구글 지도 평점 4.8(리뷰 249개).', 'Restaurant. Rated 4.8 on Google Maps (249 reviews).'),
  place('kranj-fine_dining-4', 'kranj', 'fine_dining', 'Gostilna Rekar', 'Zasavska cesta 13, Kranj, Slovenia', '동유럽 요리 레스토랑. 구글 지도 평점 4.7(리뷰 724개).', 'Eastern European restaurant. Rated 4.7 on Google Maps (724 reviews).'),
  place('kranj-fine_dining-5', 'kranj', 'fine_dining', '400 Gradi Kranj', 'Prešernova ulica 5, Kranj, Slovenia', '피자 식당. 구글 지도 평점 4.7(리뷰 1105개).', 'Pizza restaurant. Rated 4.7 on Google Maps (1105 reviews).'),
  place('kranj-fine_dining-6', 'kranj', 'fine_dining', 'Projekt Burger', 'Jelenčeva ulica 1, Kranj, Slovenia', '햄버거 식당. 구글 지도 평점 4.8(리뷰 1890개).', 'Burger restaurant. Rated 4.8 on Google Maps (1890 reviews).'),
  place('kranj-bakery-1', 'kranj', 'bakery', 'Slaščičarna in kavarna Evropa', 'Poštna ulica 3, Kranj, Slovenia', '과자점. 구글 지도 평점 4.6(리뷰 702개).', 'Pastry shop. Rated 4.6 on Google Maps (702 reviews).'),
  place('kranj-bakery-2', 'kranj', 'bakery', 'Kavarna in slaščičarna Rendez Vous', 'Oprešnikova ulica 28, Kranj, Slovenia', '과자점. 구글 지도 평점 4.5(리뷰 335개).', 'Pastry shop. Rated 4.5 on Google Maps (335 reviews).'),
  place('kranj-cafe-1', 'kranj', 'cafe', 'Kavarna in Cukrarija', 'Glavni trg 11, Kranj, Slovenia', '카페. 구글 지도 평점 4.8(리뷰 269개).', 'Café. Rated 4.8 on Google Maps (269 reviews).'),
  place('kranj-cafe-2', 'kranj', 'cafe', 'Layer House', 'Tomšičeva ulica 32, Kranj, Slovenia', '카페. 구글 지도 평점 4.7(리뷰 679개).', 'Café. Rated 4.7 on Google Maps (679 reviews).'),
  place('kranj-cafe-3', 'kranj', 'cafe', 'Cafe Gallery Pungert', 'Trubarjev trg 6, Kranj, Slovenia', '커피숍. 구글 지도 평점 4.6(리뷰 943개).', 'Coffee shop. Rated 4.6 on Google Maps (943 reviews).'),
  place('kranj-cafe-4', 'kranj', 'cafe', 'Kavarna Cukr', 'Pot za krajem 36, Kranj, Slovenia', '카페. 구글 지도 평점 4.6(리뷰 693개).', 'Café. Rated 4.6 on Google Maps (693 reviews).'),
  place('kranj-cafe-5', 'kranj', 'cafe', 'Kavka kava bar', 'Maistrov trg 6, Kranj, Slovenia', '카페. 구글 지도 평점 4.5(리뷰 442개).', 'Café. Rated 4.5 on Google Maps (442 reviews).'),

  // —— kranjska-gora: restaurants, bakeries and cafés (2026-12-02) ——
  place('kranjska-gora-fine_dining-1', 'kranjska-gora', 'fine_dining', 'Milka', 'Vršiška cesta 45, Kranjska Gora, Slovenia', '창작 요리 레스토랑. 미쉐린 2스타. 구글 지도 평점 4.8(리뷰 126개).', 'Creative cuisine restaurant. Two MICHELIN stars. Rated 4.8 on Google Maps (126 reviews).', { michelin: 'star2' }),
  place('kranjska-gora-fine_dining-2', 'kranjska-gora', 'fine_dining', 'Restaurant Oštarija', 'Borovška cesta 102b, Kranjska Gora, Slovenia', '레스토랑. 구글 지도 평점 4.7(리뷰 4529개).', 'Restaurant. Rated 4.7 on Google Maps (4529 reviews).'),
  place('kranjska-gora-fine_dining-3', 'kranjska-gora', 'fine_dining', 'Bedanc Pizza & BBQ', 'Borovška cesta 105, Kranjska Gora, Slovenia', '레스토랑. 구글 지도 평점 4.8(리뷰 4026개).', 'Restaurant. Rated 4.8 on Google Maps (4026 reviews).'),
  place('kranjska-gora-fine_dining-4', 'kranjska-gora', 'fine_dining', 'Figo Gourmet', 'Koroška ulica 11, Kranjska Gora, Slovenia', '피자 식당. 구글 지도 평점 4.8(리뷰 843개).', 'Pizza restaurant. Rated 4.8 on Google Maps (843 reviews).'),
  place('kranjska-gora-fine_dining-5', 'kranjska-gora', 'fine_dining', 'Okrepčevalnica Lačni Kekec', 'Smerinje 11, Kranjska Gora, Slovenia', '그릴 식당. 구글 지도 평점 4.7(리뷰 5474개).', 'Grill restaurant. Rated 4.7 on Google Maps (5474 reviews).'),
  place('kranjska-gora-fine_dining-6', 'kranjska-gora', 'fine_dining', 'Magic Story', 'Log 12b, Kranjska Gora, Slovenia', '레스토랑. 구글 지도 평점 4.7(리뷰 1461개).', 'Restaurant. Rated 4.7 on Google Maps (1461 reviews).'),
  place('kranjska-gora-bakery-1', 'kranjska-gora', 'bakery', 'Slaščičarna Kala', 'Koroška ulica 13, Kranjska Gora, Slovenia', '디저트 전문점. 구글 지도 평점 4.7(리뷰 669개).', 'Dessert shop. Rated 4.7 on Google Maps (669 reviews).'),
  place('kranjska-gora-bakery-2', 'kranjska-gora', 'bakery', 'Kavarna – slaščičarna Charlie', 'Kolodvorska ulica 1, Kranjska Gora, Slovenia', '과자점. 구글 지도 평점 4.4(리뷰 284개).', 'Pastry shop. Rated 4.4 on Google Maps (284 reviews).'),
  place('kranjska-gora-cafe-1', 'kranjska-gora', 'cafe', 'Kavarna Midva', 'Borovška cesta 71, Kranjska Gora, Slovenia', '커피숍. 구글 지도 평점 4.9(리뷰 404개).', 'Coffee shop. Rated 4.9 on Google Maps (404 reviews).'),
  place('kranjska-gora-cafe-2', 'kranjska-gora', 'cafe', 'Bivak V Laundromat & Cafe', 'Naselje Slavka Černeta 34, Kranjska Gora, Slovenia', '카페. 구글 지도 평점 4.7(리뷰 113개).', 'Café. Rated 4.7 on Google Maps (113 reviews).'),

  // —— tolmin: restaurants, bakeries and cafés (2026-12-02) ——
  place('tolmin-fine_dining-1', 'tolmin', 'fine_dining', 'Grajski vrt Art & Deco Café', 'Mestni trg 5, Tolmin, Slovenia', '비스트로. 구글 지도 평점 4.7(리뷰 636개).', 'Bistro. Rated 4.7 on Google Maps (636 reviews).'),
  place('tolmin-fine_dining-2', 'tolmin', 'fine_dining', 'Pizzeria Soča 202', 'Gregorčičeva ulica 8, Tolmin, Slovenia', '피자 식당. 구글 지도 평점 4.6(리뷰 2481개).', 'Pizza restaurant. Rated 4.6 on Google Maps (2481 reviews).'),
  place('tolmin-fine_dining-3', 'tolmin', 'fine_dining', 'Hiša Polonka', 'Gregorčičeva ulica 1, Tolmin, Slovenia', '레스토랑. 구글 지도 평점 4.5(리뷰 1808개).', 'Restaurant. Rated 4.5 on Google Maps (1808 reviews).'),
  place('tolmin-fine_dining-4', 'tolmin', 'fine_dining', 'Pizzeria Tmin', 'Prešernova ulica 2, Tolmin, Slovenia', '피자 식당. 구글 지도 평점 4.4(리뷰 756개).', 'Pizza restaurant. Rated 4.4 on Google Maps (756 reviews).'),
  place('tolmin-fine_dining-5', 'tolmin', 'fine_dining', 'Kavarna in gostilna Pri Noni', 'Ulica padlih borcev 13, Tolmin, Slovenia', '레스토랑. 구글 지도 평점 4.3(리뷰 1190개).', 'Restaurant. Rated 4.3 on Google Maps (1190 reviews).'),
  place('tolmin-bakery-1', 'tolmin', 'bakery', 'T\'Minska pekarna', 'Ulica padlih borcev 1h, Tolmin, Slovenia', '빵집. 구글 지도 평점 4.5(리뷰 227개).', 'Bakery. Rated 4.5 on Google Maps (227 reviews).'),

  // —— slovenj-gradec: restaurants, bakeries and cafés (2026-12-02) ——
  place('slovenj-gradec-fine_dining-1', 'slovenj-gradec', 'fine_dining', 'Gostilna Murko', 'Francetova cesta 24, Slovenj Gradec, Slovenia', '레스토랑. 구글 지도 평점 4.7(리뷰 869개).', 'Restaurant. Rated 4.7 on Google Maps (869 reviews).'),
  place('slovenj-gradec-fine_dining-2', 'slovenj-gradec', 'fine_dining', 'Tajska restavracija Bangkok', 'Celjska cesta 10, Slovenj Gradec, Slovenia', '태국 요리 레스토랑. 구글 지도 평점 4.8(리뷰 127개).', 'Thai restaurant. Rated 4.8 on Google Maps (127 reviews).'),
  place('slovenj-gradec-fine_dining-3', 'slovenj-gradec', 'fine_dining', 'Italian Lab', 'Trg svobode 7, Slovenj Gradec, Slovenia', '비스트로. 구글 지도 평점 4.7(리뷰 205개).', 'Bistro. Rated 4.7 on Google Maps (205 reviews).'),
  place('slovenj-gradec-fine_dining-4', 'slovenj-gradec', 'fine_dining', 'Stara Pošta Pivnica & Picerija', 'Poštna ulica 3, Slovenj Gradec, Slovenia', '맥줏집 겸 피자 식당. 구글 지도 평점 4.6(리뷰 808개).', 'Beer hall and pizzeria. Rated 4.6 on Google Maps (808 reviews).'),
  place('slovenj-gradec-fine_dining-5', 'slovenj-gradec', 'fine_dining', 'Pizzeria Fantom – Hiša Ančka', 'Celjska cesta 5, Slovenj Gradec, Slovenia', '피자 식당. 구글 지도 평점 4.5(리뷰 302개).', 'Pizza restaurant. Rated 4.5 on Google Maps (302 reviews).'),
  place('slovenj-gradec-bakery-1', 'slovenj-gradec', 'bakery', 'Slaščičarna Šrimpf', 'Glavni trg 14, Slovenj Gradec, Slovenia', '아이스크림 가게. 구글 지도 평점 4.3(리뷰 159개).', 'Ice-cream shop. Rated 4.3 on Google Maps (159 reviews).'),
  place('slovenj-gradec-cafe-1', 'slovenj-gradec', 'cafe', 'ARS Cafe Mestna kavarna', 'Trg svobode 7, Slovenj Gradec, Slovenia', '카페. 구글 지도 평점 4.6(리뷰 217개).', 'Café. Rated 4.6 on Google Maps (217 reviews).'),
  place('slovenj-gradec-cafe-2', 'slovenj-gradec', 'cafe', 'Royal Cafe', 'Glavni trg 23, Slovenj Gradec, Slovenia', '카페. 구글 지도 평점 4.5(리뷰 247개).', 'Café. Rated 4.5 on Google Maps (247 reviews).'),

  // —— celje: restaurants, bakeries and cafés (2026-12-02) ——
  place('celje-fine_dining-1', 'celje', 'fine_dining', 'LALÚ Bistro', 'Trg celjskih knezov 3, Celje, Slovenia', '현대 요리 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.8(리뷰 448개).', 'Modern cuisine restaurant. Listed in the MICHELIN Guide. Rated 4.8 on Google Maps (448 reviews).'),
  place('celje-fine_dining-2', 'celje', 'fine_dining', 'Gostilna Francl', 'Zagrad 77, Celje, Slovenia', '향토 요리 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.7(리뷰 869개).', 'Regional cuisine restaurant. Listed in the MICHELIN Guide. Rated 4.7 on Google Maps (869 reviews).'),
  place('celje-fine_dining-3', 'celje', 'fine_dining', 'Gostilna Matjaž', 'Gosposka ulica 16, Celje, Slovenia', '지중해 요리 레스토랑. 구글 지도 평점 4.8(리뷰 340개).', 'Mediterranean restaurant. Rated 4.8 on Google Maps (340 reviews).'),
  place('celje-fine_dining-4', 'celje', 'fine_dining', 'Bistro Ponvica', 'Levstikova ulica 1a, Celje, Slovenia', '비스트로. 구글 지도 평점 4.8(리뷰 171개).', 'Bistro. Rated 4.8 on Google Maps (171 reviews).'),
  place('celje-fine_dining-5', 'celje', 'fine_dining', 'Stari Pisker', 'Savinova ulica 9, Celje, Slovenia', '레스토랑. 구글 지도 평점 4.6(리뷰 6237개).', 'Restaurant. Rated 4.6 on Google Maps (6237 reviews).'),
  place('celje-fine_dining-6', 'celje', 'fine_dining', 'Restavracija Oštirka', 'Linhartova ulica 6, Celje, Slovenia', '현대식 유럽 요리 레스토랑. 구글 지도 평점 4.4(리뷰 788개).', 'Modern European restaurant. Rated 4.4 on Google Maps (788 reviews).'),
  place('celje-bakery-1', 'celje', 'bakery', 'Pekarna Geršak', 'Cesta na Ljubečno 26, Celje, Slovenia', '빵집. 구글 지도 평점 4.7(리뷰 198개).', 'Bakery. Rated 4.7 on Google Maps (198 reviews).'),
  place('celje-bakery-2', 'celje', 'bakery', 'Pekarna Drapšinova', 'Drapšinova ulica 8, Celje, Slovenia', '빵집. 구글 지도 평점 4.6(리뷰 308개).', 'Bakery. Rated 4.6 on Google Maps (308 reviews).'),
  place('celje-bakery-3', 'celje', 'bakery', 'Piškot', 'Miklošičeva ulica 2, Celje, Slovenia', '빵집. 구글 지도 평점 4.4(리뷰 101개).', 'Bakery. Rated 4.4 on Google Maps (101 reviews).'),
  place('celje-bakery-4', 'celje', 'bakery', 'Valentinin kotiček', 'Kukovčeva ulica 2, Celje, Slovenia', '과자점. 구글 지도 평점 4.6(리뷰 677개).', 'Pastry shop. Rated 4.6 on Google Maps (677 reviews).'),
  place('celje-bakery-5', 'celje', 'bakery', 'Polonine sladke skrivnosti', 'Glavni trg 1, Celje, Slovenia', '아이스크림 가게. 구글 지도 평점 4.7(리뷰 100개).', 'Ice-cream shop. Rated 4.7 on Google Maps (100 reviews).'),
  place('celje-cafe-1', 'celje', 'cafe', 'Kavarna Anatolia', 'Stanetova ulica 19, Celje, Slovenia', '커피숍. 구글 지도 평점 4.8(리뷰 131개).', 'Coffee shop. Rated 4.8 on Google Maps (131 reviews).'),
  place('celje-cafe-2', 'celje', 'cafe', 'Kavarna Prešernova 15', 'Prešernova ulica 15a, Celje, Slovenia', '카페. 구글 지도 평점 4.8(리뷰 218개).', 'Café. Rated 4.8 on Google Maps (218 reviews).'),
  place('celje-cafe-3', 'celje', 'cafe', 'KUBA kafe', 'Gubčeva ulica 4-6, Celje, Slovenia', '카페. 구글 지도 평점 4.6(리뷰 183개).', 'Café. Rated 4.6 on Google Maps (183 reviews).'),
  place('celje-cafe-4', 'celje', 'cafe', 'Miško Knjižko', 'Muzejski trg 1a, Celje, Slovenia', '카페. 구글 지도 평점 4.5(리뷰 890개).', 'Café. Rated 4.5 on Google Maps (890 reviews).'),
  place('celje-cafe-5', 'celje', 'cafe', 'Mestna kavarna Celje', 'Trg celjskih knezov 9, Celje, Slovenia', '카페. 구글 지도 평점 4.4(리뷰 443개).', 'Café. Rated 4.4 on Google Maps (443 reviews).'),

  // —— velenje: restaurants, bakeries and cafés (2026-12-02) ——
  place('velenje-fine_dining-1', 'velenje', 'fine_dining', 'Kitajska restavracija Pekinško mesto', 'Partizanska cesta 1, Velenje, Slovenia', '중국 요리 레스토랑. 구글 지도 평점 4.7(리뷰 1391개).', 'Chinese restaurant. Rated 4.7 on Google Maps (1391 reviews).'),
  place('velenje-fine_dining-2', 'velenje', 'fine_dining', 'Azijska restavracija HAO', 'Stari trg 28, Velenje, Slovenia', '아시아 요리 레스토랑. 구글 지도 평점 4.7(리뷰 199개).', 'Asian restaurant. Rated 4.7 on Google Maps (199 reviews).'),
  place('velenje-fine_dining-3', 'velenje', 'fine_dining', 'Pizzerija Kovač', 'Cesta Simona Blatnika 6, Velenje, Slovenia', '피자 식당. 구글 지도 평점 4.7(리뷰 345개).', 'Pizza restaurant. Rated 4.7 on Google Maps (345 reviews).'),
  place('velenje-fine_dining-4', 'velenje', 'fine_dining', 'Restavracija James\' Place', 'Partizanska cesta 11a, Velenje, Slovenia', '레스토랑. 구글 지도 평점 4.6(리뷰 539개).', 'Restaurant. Rated 4.6 on Google Maps (539 reviews).'),
  place('velenje-fine_dining-5', 'velenje', 'fine_dining', 'Bistro Bianca', 'Stari trg 3, Velenje, Slovenia', '비스트로. 구글 지도 평점 4.6(리뷰 324개).', 'Bistro. Rated 4.6 on Google Maps (324 reviews).'),
  place('velenje-bakery-1', 'velenje', 'bakery', 'Slaščičarna Pr\'Pek', 'Kajuhova cesta 5-7, Velenje, Slovenia', '빵집. 구글 지도 평점 4.7(리뷰 237개).', 'Bakery. Rated 4.7 on Google Maps (237 reviews).'),
  place('velenje-bakery-2', 'velenje', 'bakery', 'Pekarna Arena 2019', 'Cesta talcev 3, Velenje, Slovenia', '빵집. 구글 지도 평점 4.5(리뷰 206개).', 'Bakery. Rated 4.5 on Google Maps (206 reviews).'),
  place('velenje-cafe-1', 'velenje', 'cafe', 'Carlos Caffe', 'Cesta Simona Blatnika 13, Velenje, Slovenia', '카페. 구글 지도 평점 4.7(리뷰 615개).', 'Café. Rated 4.7 on Google Maps (615 reviews).'),
  place('velenje-cafe-2', 'velenje', 'cafe', 'Vista bar', 'Cesta Simona Blatnika 26b, Velenje, Slovenia', '카페. 구글 지도 평점 4.6(리뷰 300개).', 'Café. Rated 4.6 on Google Maps (300 reviews).'),

  // —— logarska-dolina: restaurants, bakeries and cafés (2026-12-02) ——
  place('logarska-dolina-fine_dining-1', 'logarska-dolina', 'fine_dining', 'Restavracija Plesnik', 'Logarska Dolina 10, Solčava, Slovenia', '향토 요리 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.7(리뷰 925개).', 'Regional cuisine restaurant. Listed in the MICHELIN Guide. Rated 4.7 on Google Maps (925 reviews).'),
  place('logarska-dolina-fine_dining-2', 'logarska-dolina', 'fine_dining', 'Planšarija Logarski kot', 'Logarska Dolina 15, Solčava, Slovenia', '산장 식당. 구글 지도 평점 4.7(리뷰 326개).', 'Mountain inn. Rated 4.7 on Google Maps (326 reviews).'),

  // —— brezice: restaurants, bakeries and cafés (2026-12-02) ——
  place('brezice-fine_dining-1', 'brezice', 'fine_dining', 'Ošterija Debeluh', 'Trg izgnancev 7, Brežice, Slovenia', '레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.7(리뷰 574개).', 'Restaurant. Listed in the MICHELIN Guide. Rated 4.7 on Google Maps (574 reviews).'),
  place('brezice-fine_dining-2', 'brezice', 'fine_dining', 'Reset Brewery', 'Prečna pot 3, Brežice, Slovenia', '직접 맥주를 빚는 양조장 식당. 구글 지도 평점 4.8(리뷰 840개).', 'Brewpub restaurant. Rated 4.8 on Google Maps (840 reviews).'),
  place('brezice-fine_dining-3', 'brezice', 'fine_dining', 'huda.', 'Cesta prvih borcev 7, Brežice, Slovenia', '피자 식당. 구글 지도 평점 4.7(리뷰 1434개).', 'Pizza restaurant. Rated 4.7 on Google Maps (1434 reviews).'),
  place('brezice-fine_dining-4', 'brezice', 'fine_dining', 'Mk mesarija Krošelj', 'Bizeljska cesta 5, Brežice, Slovenia', '레스토랑. 구글 지도 평점 4.7(리뷰 270개).', 'Restaurant. Rated 4.7 on Google Maps (270 reviews).'),
  place('brezice-fine_dining-5', 'brezice', 'fine_dining', 'Pr\' Šefu', 'Prešernova cesta 17, Brežice, Slovenia', '레스토랑. 구글 지도 평점 4.6(리뷰 1381개).', 'Restaurant. Rated 4.6 on Google Maps (1381 reviews).'),
  place('brezice-bakery-1', 'brezice', 'bakery', 'TACA Slaščičarna & Bar', 'Ulica Alenke Gerlovič 3, Brežice, Slovenia', '과자점. 구글 지도 평점 4.7(리뷰 128개).', 'Pastry shop. Rated 4.7 on Google Maps (128 reviews).'),
  place('brezice-bakery-2', 'brezice', 'bakery', 'Slaščičarna Urška', 'Černelčeva cesta 3a, Brežice, Slovenia', '과자점. 구글 지도 평점 4.5(리뷰 310개).', 'Pastry shop. Rated 4.5 on Google Maps (310 reviews).'),
  place('brezice-bakery-3', 'brezice', 'bakery', 'Day & Night Bakery', 'Trg izgnancev 2, Brežice, Slovenia', '빵집. 구글 지도 평점 4.3(리뷰 122개).', 'Bakery. Rated 4.3 on Google Maps (122 reviews).'),
  place('brezice-bakery-4', 'brezice', 'bakery', 'Slastičarna Dzabir', 'Trg izgnancev 5, Brežice, Slovenia', '아이스크림 가게. 구글 지도 평점 4.8(리뷰 364개).', 'Ice-cream shop. Rated 4.8 on Google Maps (364 reviews).'),
  place('brezice-cafe-1', 'brezice', 'cafe', 'Kavarna Vodovodni stolp', 'Ulica stare pravde 30, Brežice, Slovenia', '커피숍. 구글 지도 평점 4.9(리뷰 114개).', 'Coffee shop. Rated 4.9 on Google Maps (114 reviews).'),
  place('brezice-cafe-2', 'brezice', 'cafe', 'Carllo\'s Caffe', 'Pleteršnikova ulica 4a, Brežice, Slovenia', '카페. 구글 지도 평점 4.4(리뷰 268개).', 'Café. Rated 4.4 on Google Maps (268 reviews).'),

  // —— murska-sobota: restaurants, bakeries and cafés (2026-12-02) ——
  place('murska-sobota-fine_dining-1', 'murska-sobota', 'fine_dining', 'Kodila', 'Markišavci 44, Murska Sobota, Slovenia', '그릴 식당. 미쉐린 가이드 소개. 구글 지도 평점 4.8(리뷰 2298개).', 'Grill restaurant. Listed in the MICHELIN Guide. Rated 4.8 on Google Maps (2298 reviews).'),
  place('murska-sobota-fine_dining-2', 'murska-sobota', 'fine_dining', 'Gostilna Rajh', 'Soboška ulica 32, Bakovci, Murska Sobota, Slovenia', '향토 요리 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.7(리뷰 1177개).', 'Regional cuisine restaurant. Listed in the MICHELIN Guide. Rated 4.7 on Google Maps (1177 reviews).'),
  place('murska-sobota-fine_dining-3', 'murska-sobota', 'fine_dining', 'Jasha Brewing', 'Plese 2, Murska Sobota, Slovenia', '직접 맥주를 빚는 양조장 식당. 구글 지도 평점 4.8(리뷰 355개).', 'Brewpub restaurant. Rated 4.8 on Google Maps (355 reviews).'),
  place('murska-sobota-fine_dining-4', 'murska-sobota', 'fine_dining', 'Taverna Huber', 'Cankarjeva ulica 56, Murska Sobota, Slovenia', '레스토랑. 구글 지도 평점 4.8(리뷰 99개).', 'Restaurant. Rated 4.8 on Google Maps (99 reviews).'),
  place('murska-sobota-fine_dining-5', 'murska-sobota', 'fine_dining', 'uno.', 'Cvetkova ulica 21, Murska Sobota, Slovenia', '레스토랑. 구글 지도 평점 4.7(리뷰 883개).', 'Restaurant. Rated 4.7 on Google Maps (883 reviews).'),
  place('murska-sobota-fine_dining-6', 'murska-sobota', 'fine_dining', 'Gostilna-Pizzeria Nona', 'Lendavska ulica 73, Murska Sobota, Slovenia', '레스토랑. 구글 지도 평점 4.7(리뷰 4947개).', 'Restaurant. Rated 4.7 on Google Maps (4947 reviews).'),
  place('murska-sobota-bakery-1', 'murska-sobota', 'bakery', 'Pekarna Arena', 'Cankarjeva ulica 60, Murska Sobota, Slovenia', '빵집. 구글 지도 평점 4.4(리뷰 160개).', 'Bakery. Rated 4.4 on Google Maps (160 reviews).'),
  place('murska-sobota-bakery-2', 'murska-sobota', 'bakery', 'Kavarna in slaščičarna DaVinci', 'Trg zmage 2, Murska Sobota, Slovenia', '디저트 전문점. 구글 지도 평점 4.6(리뷰 287개).', 'Dessert shop. Rated 4.6 on Google Maps (287 reviews).'),
  place('murska-sobota-bakery-3', 'murska-sobota', 'bakery', 'Sladoled Niki', 'Kocljeva ulica 3, Murska Sobota, Slovenia', '아이스크림 가게. 구글 지도 평점 4.7(리뷰 344개).', 'Ice-cream shop. Rated 4.7 on Google Maps (344 reviews).'),
  place('murska-sobota-cafe-1', 'murska-sobota', 'cafe', 'Kavarna Il Cafe', 'Gregorčičeva ulica 38, Murska Sobota, Slovenia', '카페. 구글 지도 평점 4.5(리뷰 378개).', 'Café. Rated 4.5 on Google Maps (378 reviews).'),
  place('murska-sobota-cafe-2', 'murska-sobota', 'cafe', 'Caffe City', 'Slovenska ulica 27, Murska Sobota, Slovenia', '카페. 구글 지도 평점 4.5(리뷰 160개).', 'Café. Rated 4.5 on Google Maps (160 reviews).'),

  // —— cerknica: restaurants, bakeries and cafés (2026-12-02) ——
  place('cerknica-fine_dining-1', 'cerknica', 'fine_dining', 'Gostilna Glaž\'k', 'Partizanska cesta 17, Cerknica, Slovenia', '동유럽 요리 레스토랑. 구글 지도 평점 4.4(리뷰 390개).', 'Eastern European restaurant. Rated 4.4 on Google Maps (390 reviews).'),
  place('cerknica-fine_dining-2', 'cerknica', 'fine_dining', 'Valvasorjev hram', 'Partizanska cesta 1, Cerknica, Slovenia', '레스토랑. 구글 지도 평점 4.3(리뷰 465개).', 'Restaurant. Rated 4.3 on Google Maps (465 reviews).'),
  place('cerknica-bakery-1', 'cerknica', 'bakery', 'Pekarna in sladoledarna Eli & Eldi', 'Cesta 4. maja 14, Cerknica, Slovenia', '빵집. 구글 지도 평점 4.6(리뷰 210개).', 'Bakery. Rated 4.6 on Google Maps (210 reviews).'),

  // —— idrija: restaurants, bakeries and cafés (2026-12-02) ——
  place('idrija-fine_dining-1', 'idrija', 'fine_dining', 'Restavracija Jožef', 'Vojkova ulica 9a, Idrija, Slovenia', '향토 요리 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.8(리뷰 9개).', 'Regional cuisine restaurant. Listed in the MICHELIN Guide. Rated 4.8 on Google Maps (9 reviews).'),
  place('idrija-fine_dining-2', 'idrija', 'fine_dining', 'Gostilna Mlinar', 'Žirovska cesta 4, Idrija, Slovenia', '레스토랑. 구글 지도 평점 4.8(리뷰 488개).', 'Restaurant. Rated 4.8 on Google Maps (488 reviews).'),
  place('idrija-fine_dining-3', 'idrija', 'fine_dining', 'Pri Škafarju', 'Ulica sv. Barbare 9, Idrija, Slovenia', '레스토랑. 구글 지도 평점 4.5(리뷰 618개).', 'Restaurant. Rated 4.5 on Google Maps (618 reviews).'),
  place('idrija-bakery-1', 'idrija', 'bakery', 'Slaščičarna Emilija', 'Lapajnetova ulica 3, Idrija, Slovenia', '케이크 가게. 구글 지도 평점 4.6(리뷰 145개).', 'Cake shop. Rated 4.6 on Google Maps (145 reviews).'),
  place('idrija-cafe-1', 'idrija', 'cafe', 'Kavarna Vega', 'Mestni trg 1, Idrija, Slovenia', '커피숍. 구글 지도 평점 4.7(리뷰 119개).', 'Coffee shop. Rated 4.7 on Google Maps (119 reviews).'),

  // —— nova-gorica: restaurants, bakeries and cafés (2026-12-02) ——
  place('nova-gorica-fine_dining-1', 'nova-gorica', 'fine_dining', 'Dam', 'Ulica Vinka Vodopivca 24, Nova Gorica, Slovenia', '현대 요리 레스토랑. 미쉐린 1스타. 구글 지도 평점 4.8(리뷰 267개).', 'Modern cuisine restaurant. One MICHELIN star. Rated 4.8 on Google Maps (267 reviews).', { michelin: 'star1' }),
  place('nova-gorica-fine_dining-2', 'nova-gorica', 'fine_dining', 'Calypso', 'Kidričeva ulica 7, Nova Gorica, Slovenia', '레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.5(리뷰 20개).', 'Restaurant. Listed in the MICHELIN Guide. Rated 4.5 on Google Maps (20 reviews).'),
  place('nova-gorica-fine_dining-3', 'nova-gorica', 'fine_dining', 'Restavracija Miki', 'Kidričeva ulica 13, Nova Gorica, Slovenia', '레스토랑. 구글 지도 평점 4.9(리뷰 111개).', 'Restaurant. Rated 4.9 on Google Maps (111 reviews).'),
  place('nova-gorica-fine_dining-4', 'nova-gorica', 'fine_dining', 'Gostilna pri Hrastu', 'Kromberška cesta 2, Nova Gorica, Slovenia', '레스토랑. 구글 지도 평점 4.5(리뷰 2107개).', 'Restaurant. Rated 4.5 on Google Maps (2107 reviews).'),
  place('nova-gorica-fine_dining-5', 'nova-gorica', 'fine_dining', 'Le Cité', 'Bevkov trg, Nova Gorica, Slovenia', '피자 식당. 구글 지도 평점 4.7(리뷰 532개).', 'Pizza restaurant. Rated 4.7 on Google Maps (532 reviews).'),
  place('nova-gorica-fine_dining-6', 'nova-gorica', 'fine_dining', 'Fabrika', 'Bevkov trg 1, Nova Gorica, Slovenia', '레스토랑. 구글 지도 평점 4.4(리뷰 3138개).', 'Restaurant. Rated 4.4 on Google Maps (3138 reviews).'),
  place('nova-gorica-bakery-1', 'nova-gorica', 'bakery', 'Kukaj', 'Ulica Gradnikove brigade 11, Nova Gorica, Slovenia', '빵집. 구글 지도 평점 4.3(리뷰 109개).', 'Bakery. Rated 4.3 on Google Maps (109 reviews).'),
  place('nova-gorica-bakery-2', 'nova-gorica', 'bakery', 'Bakery Goriška', 'Delpinova ulica 8, Nova Gorica, Slovenia', '빵집. 구글 지도 평점 4.3(리뷰 139개).', 'Bakery. Rated 4.3 on Google Maps (139 reviews).'),
  place('nova-gorica-bakery-3', 'nova-gorica', 'bakery', 'Sladoledarna Pinjola', 'Bevkov trg 6, Nova Gorica, Slovenia', '아이스크림 가게. 구글 지도 평점 4.5(리뷰 184개).', 'Ice-cream shop. Rated 4.5 on Google Maps (184 reviews).'),
  place('nova-gorica-cafe-1', 'nova-gorica', 'cafe', 'Dnevna', 'Ulica Gradnikove brigade 7, Nova Gorica, Slovenia', '커피숍. 구글 지도 평점 4.8(리뷰 353개).', 'Coffee shop. Rated 4.8 on Google Maps (353 reviews).'),
  place('nova-gorica-cafe-2', 'nova-gorica', 'cafe', 'Maks – knjigarna in kavarna', 'Delpinova ulica 10, Nova Gorica, Slovenia', '서점 카페. 구글 지도 평점 4.7(리뷰 112개).', 'Bookshop café. Rated 4.7 on Google Maps (112 reviews).'),
  place('nova-gorica-cafe-3', 'nova-gorica', 'cafe', 'Caffè Dolce Vita', 'Kidričeva ulica 7, Nova Gorica, Slovenia', '카페. 구글 지도 평점 4.6(리뷰 751개).', 'Café. Rated 4.6 on Google Maps (751 reviews).'),

  // —— vipava: restaurants, bakeries and cafés (2026-12-02) ——
  place('vipava-fine_dining-1', 'vipava', 'fine_dining', 'Gostilna pri Lojzetu', 'Dvorec Zemono, Vipava, Slovenia', '현대 요리 레스토랑. 미쉐린 1스타. 구글 지도 평점 4.8(리뷰 883개).', 'Modern cuisine restaurant. One MICHELIN star. Rated 4.8 on Google Maps (883 reviews).', { michelin: 'star1' }),
  place('vipava-fine_dining-2', 'vipava', 'fine_dining', 'Gustl – Vipavski posebnež', 'Ulica Ivana Ščeka 6, Vipava, Slovenia', '고급 레스토랑. 구글 지도 평점 4.8(리뷰 130개).', 'Fine-dining restaurant. Rated 4.8 on Google Maps (130 reviews).'),
  place('vipava-fine_dining-3', 'vipava', 'fine_dining', 'Gostilna Podfarovž', 'Glavni trg 1, Vipava, Slovenia', '레스토랑. 구글 지도 평점 4.7(리뷰 806개).', 'Restaurant. Rated 4.7 on Google Maps (806 reviews).'),
  place('vipava-fine_dining-4', 'vipava', 'fine_dining', 'Krhne', 'Glavni trg 5, Vipava, Slovenia', '레스토랑. 구글 지도 평점 4.7(리뷰 393개).', 'Restaurant. Rated 4.7 on Google Maps (393 reviews).'),
  place('vipava-fine_dining-5', 'vipava', 'fine_dining', 'Jolly Vipava Bar & Grill', 'Glavni trg 12, Vipava, Slovenia', '그릴 식당. 구글 지도 평점 4.7(리뷰 374개).', 'Grill restaurant. Rated 4.7 on Google Maps (374 reviews).'),
  place('vipava-fine_dining-6', 'vipava', 'fine_dining', 'Nora Nona Picerija', 'Glavni trg 5, Vipava, Slovenia', '피자 식당. 구글 지도 평점 4.7(리뷰 132개).', 'Pizza restaurant. Rated 4.7 on Google Maps (132 reviews).'),
]
