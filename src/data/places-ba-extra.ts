import { place } from './placeFactory'
import type { Place } from '../types'

export const placesBAExtra: Place[] = [
  // —— sarajevo ——
  place('sarajevo-fine_dining-1', 'sarajevo', 'fine_dining', 'Park Prinčeva', 'Iza Hrida 7, Sarajevo 71000', '바슈차르시야 위 언덕의 보스니아 요리 레스토랑. 구시가 전망과 탐부리차 연주.', 'Bosnian restaurant on the hill above Baščaršija with old-town views and live tamburica music.'),
  place('sarajevo-fine_dining-3', 'sarajevo', 'fine_dining', 'Inat Kuća (House of Spite)', 'Veliki Alifakovac 1, Sarajevo 71000', '1895년 강 건너로 옮겨 온 ‘고집의 집’ 레스토랑. 사라예보 사한·보산스키 로나츠.', 'The ‘House of Spite’, moved across the river in 1895; serves sarajevski sahan and Bosnian pot.'),
  place('sarajevo-fine_dining-4', 'sarajevo', 'fine_dining', 'Ćevabdžinica Željo', 'Kundurdžiluk 19, Sarajevo 71000', '구시가의 유명 체바피 집. 솜운 빵·양파·카이마크와 함께.', 'Famous Old Town ćevapi grill, served with somun bread, onions and kajmak.', { image: '/places/sarajevo-fine_dining-4.jpg' }),
  place('sarajevo-bakery-2', 'sarajevo', 'bakery', 'Baklava Dućan', 'Čizmedžiluk 20, Sarajevo', '가지 후스레브 베그 모스크 근처의 바클라바 가게. 사흘 걸려 만드는 잔다르 바클라바가 대표.', 'Baklava shop near the Gazi Husrev-beg Mosque; known for džandar baklava, which takes three days to make.'),
  place('sarajevo-cafe-1', 'sarajevo', 'cafe', 'Zlatna Ribica', 'Kaptol 5, Sarajevo 71000', '동전·사진·엽서로 빼곡히 꾸민 작은 카페 겸 바. 블루스와 초기 로큰롤.', 'Small cafe-bar crammed with coins, photos and postcards, playing blues and early rock’n’roll.', { image: '/places/sarajevo-cafe-1.jpg' }),
  place('sarajevo-cafe-2', 'sarajevo', 'cafe', 'Fabrika Coffee Sarajevo', 'Sarači 32, Sarajevo', '사라예보 로스터리 체인 파브리카의 구시가 지점. 스페셜티 커피.', 'Old Town branch of the Sarajevo roastery chain Fabrika, serving specialty coffee.'),
  place('sarajevo-cafe-4', 'sarajevo', 'cafe', 'Brunch Sa', 'Gazi Husrev-begova 61, Sarajevo', '구시가 중심의 브런치 카페. 에그 로열과 보스니아식 훈제 고기 브런치 접시.', 'Brunch cafe in the Old Town with eggs royale and a Bosnian smoked-meat brunch plate.'),

  // —— mostar ——
  place('mostar-fine_dining-1', 'mostar', 'fine_dining', 'Restoran Hindin Han', 'Jusovina bb, Mostar 88000', '라도볼랴강 변 옛 가옥을 고친 레스토랑. 그릴 고기와 송어 등 보스니아 요리.', 'Restaurant in a restored house on the Radobolja river, serving Bosnian grills and trout.'),
  place('mostar-fine_dining-2', 'mostar', 'fine_dining', 'Tima - Irma', 'Onešćukova bb, Mostar 88000', '구시가의 가족 운영 그릴집. 체바피와 바클라바.', 'Family-run grill house in the Old Town: ćevapi and baklava.'),
  place('mostar-fine_dining-3', 'mostar', 'fine_dining', 'MEGI Le Petit Restaurant - Mostar', 'Kralja Tomislava 29, Mostar 88000', '피자·파스타 등 이탈리아 요리와 고기 요리를 내는 오래된 레스토랑.', 'Long-running restaurant serving pizza, pasta and meat dishes.'),
  place('mostar-bakery-1', 'mostar', 'bakery', 'Aldi 2', 'Mostarskog bataljona (next to Hotel Bristol), Mostar', '호텔 브리스톨 옆의 디저트 카페. 여름 테라스가 넓습니다.', 'Dessert café next to Hotel Bristol with a big summer terrace.'),
  place('mostar-cafe-1', 'mostar', 'cafe', 'Café de Alma', 'Rade Bitange, 88000 Mostar, Bosnia and Herzegovina', '구시가의 작은 로스터리 카페. 원두를 직접 볶아 보스니아 커피를 내리는 법을 보여 줍니다.', 'Small roastery cafe in the Old Town that roasts its own beans and shows how Bosnian coffee is made.'),
  place('mostar-cafe-2', 'mostar', 'cafe', 'Fabrika Coffee', 'Braće Fejića 30, Mostar 88000', '스페셜티 커피 전문점.', 'Specialty coffee shop.'),
  place('mostar-cafe-3', 'mostar', 'cafe', 'Caffe bar Tecó', 'Stjepana Radića 39, Mostar 88000', '대학 캠퍼스와 시립 경기장 근처의 카페 바. 채식 메뉴도 있습니다.', 'Cafe-bar near the university campus and city stadium, with vegetarian options.'),

  // —— banja-luka ——
  place('banja-luka-fine_dining-1', 'banja-luka', 'fine_dining', 'Cova Buraz', 'Krajiških brigada 1, Banja Luka 78000', '그릴 요리 중심의 바 겸 레스토랑. 아침 메뉴도 있습니다.', 'Bar and grill focused on grilled dishes; also serves breakfast.'),
  place('banja-luka-fine_dining-2', 'banja-luka', 'fine_dining', 'Kazamat', 'Teodora Kolokotronisa, Banja Luka 78000', '카스텔 요새 옛 성벽 돌 아치 아래의 레스토랑. 세르비아 전통 그릴 요리와 강 전망 테라스.', 'Restaurant under the stone arches of the Kastel fortress walls, with Serbian grills and a river-view terrace.'),
  place('banja-luka-fine_dining-3', 'banja-luka', 'fine_dining', 'Rotkvica', 'Braće Pantića 6, Banja Luka 78000', '페타르 코치치 공원 근처의 아늑한 레스토랑. 매일 바뀌는 메뉴와 채식 메뉴.', 'Cosy restaurant near Petar Kočić Park with a daily changing menu and vegan options.'),
  place('banja-luka-bakery-1', 'banja-luka', 'bakery', 'Slasticarna Manja', 'Kralja Petra I Karađorđevića 73, Banja Luka', '반야루카 중심가의 오래된 아이스크림·케이크 카페.', 'Long-standing ice cream and cake cafe in central Banja Luka.'),
  place('banja-luka-bakery-2', 'banja-luka', 'bakery', 'Mattino coffee and sweets', 'Sime Matavulja 18, Banja Luka 78000', '케이크와 수제 아이스크림, 커피를 내는 카페 겸 제과점.', 'Cafe and patisserie with cakes, artisanal ice cream and coffee.'),
  place('banja-luka-cafe-1', 'banja-luka', 'cafe', 'EkLEkTiK', 'Kralja Petra I Karađorđevića 65a, Banja Luka, Bosnia and Herzegovina', '페르하디자 모스크 맞은편의 아늑한 반야루카 카페', 'Charming café in Banja Luka across from the Ferhadija Mosque'),
  place('banja-luka-cafe-2', 'banja-luka', 'cafe', 'Hey Joe', 'Petra Rađenovića 2a, Banja Luka 78000', '엠포리움 쇼핑센터 근처 주택가의 바이커 카페 겸 바. 커피·맥주·라키야.', 'Biker-friendly cafe-bar in a residential street near the Emporium centre: coffee, beer and rakija.'),
  place('banja-luka-cafe-3', 'banja-luka', 'cafe', 'Kafeterija 5', 'Slobodana Kusturića 7, Banja Luka 78000', '브르바스강 건너 조용한 주택가의 커피숍. 커피·차·과일 음료.', 'Coffee shop on a quiet street across the Vrbas, with coffee, teas and fruit drinks.'),

  // —— travnik ——
  place('travnik-fine_dining-1', 'travnik', 'fine_dining', 'Ćevabdžinica Hari', 'Donja čaršija bb, Travnik 72270', '40년 가까이 체바피를 구워 온 주인 하리의 집. 트라브니크식 체바피로 유명.', 'Grill run by owner Hari, who has made ćevapi for about 40 years; famous for Travnik-style ćevapi.'),
  place('travnik-fine_dining-2', 'travnik', 'fine_dining', 'Restoran Konoba "Plava voda"', 'Šumeće, Travnik (by the Plava Voda spring)', '플라바 보다 샘 옆 강가의 보스니아 요리 식당. 체바피·케밥·생선을 냅니다.', 'Riverside Bosnian restaurant by the Plava Voda spring, serving ćevapi, kebabs and fish.'),

  place('travnik-bakery-3', 'travnik', 'bakery', 'Royal Cafe & Patisserie', 'Travnik 72270, Bosnia and Herzegovina', '트라브니크의 카페 겸 제과점.', 'Café and pastry shop in Travnik.'),
  place('travnik-cafe-1', 'travnik', 'cafe', 'Lutvina Kahva', 'Šumeće, 72270 Travnik, Bosnia and Herzegovina', '플라바 보다 샘 옆 시냇가의 트라브니크에서 가장 유명한 옛 커피집. 이보 안드리치가 글에 남긴 곳.', 'Travnik’s most famous old coffeehouse, by the stream at the Plava Voda spring; Ivo Andrić wrote about it.', { image: '/places/travnik-cafe-1.jpg' }),
  place('travnik-cafe-2', 'travnik', 'cafe', 'My Place Café Travnik', 'Bosanska 33, Travnik 72270', '트라브니크의 커피 전문점.', 'Coffee shop in Travnik.'),
  place('travnik-cafe-3', 'travnik', 'cafe', 'Cafe Vremeplov', 'Varoš 10, Travnik 72270', '바로슈 지구의 커피 전문점.', 'Coffee shop in the Varoš quarter.'),

  // —— neum ——
  place('neum-fine_dining-1', 'neum', 'fine_dining', 'Restoran Laguna', 'Kralja Tomislava 26, Neum 88390', '바다 가까운 해산물 레스토랑. 굴·해산물 리조토·생선 모둠.', 'Seafood restaurant near the sea: oysters, seafood risotto and fish platters.'),
  place('neum-fine_dining-2', 'neum', 'fine_dining', 'Villa Dom Restoran Pizzeria', 'Primorska 79, Neum', '해변 쪽 지중해식 피자·해산물 레스토랑.', 'Mediterranean pizza and seafood restaurant by the sea.'),
  place('neum-fine_dining-3', 'neum', 'fine_dining', 'Caffe Grill Adriatic', 'Kamenice bb, Neum 88390', '도로변 그릴 레스토랑. 그릴 고기와 생선.', 'Roadside grill restaurant with grilled meat and fish.'),

  // —— jajce: restaurants, bakeries and cafés (2026-11-07) ——
  place('jajce-fine_dining-1', 'jajce', 'fine_dining', 'Restoran Stari grad', 'Svetog Luke 3, 70101 Jajce, Bosnia and Herzegovina', '구시가 성 루카 탑 근처의 보스니아 요리 식당.', 'Bosnian restaurant near the Tower of St Luke in the old town.'),
  place('jajce-fine_dining-2', 'jajce', 'fine_dining', 'La Casa', 'Hrvoja Vukčića Hrvatinića, 70101 Jajce, Bosnia and Herzegovina', '구시가 중심 거리의 가정식 식당.', 'Home-style restaurant on the old town’s main street.'),
  place('jajce-fine_dining-3', 'jajce', 'fine_dining', 'Restoran Cosmopolit', 'Hrvoja Vukčića Hrvatinića, 70101 Jajce, Bosnia and Herzegovina', '중심 거리의 보스니아 요리 식당.', 'Bosnian restaurant on the main street.'),
  place('jajce-fine_dining-4', 'jajce', 'fine_dining', 'Svemirko pub', 'Maršala Tita 51, 70101 Jajce, Bosnia and Herzegovina', '버거와 간단한 식사를 내는 펍.', 'Pub serving burgers and simple meals.'),
  place('jajce-cafe-1', 'jajce', 'cafe', 'Caffe slastičarna Passionis', 'Hrvoja Vukčića Hrvatinića, 70101 Jajce, Bosnia and Herzegovina', '케이크를 함께 파는 카페.', 'Café and cake shop.'),
  place('jajce-bakery-1', 'jajce', 'bakery', 'Granny Kate\'s', 'Kulina bana 28, 70101 Jajce, Bosnia and Herzegovina', '수제 빵과 페이스트리 가게.', 'Shop for homemade bread and pastries.'),

  // —— visegrad: restaurants, bakeries and cafés (2026-11-07) ——
  place('visegrad-fine_dining-1', 'visegrad', 'fine_dining', 'Anika', 'Ive Andrića 36, 73240 Višegrad, Bosnia and Herzegovina', '다리 근처의 세르비아·보스니아 요리 식당 겸 숙소.', 'Serbian-Bosnian restaurant with rooms near the bridge.'),
  place('visegrad-fine_dining-2', 'visegrad', 'fine_dining', 'Restaurant Višegrad', 'Ive Andrića, 73240 Višegrad, Bosnia and Herzegovina', '이보 안드리치 거리의 세르비아 요리 식당.', 'Serbian restaurant on Ive Andrića Street.'),
  place('visegrad-fine_dining-3', 'visegrad', 'fine_dining', 'Ćevabdžinica Kasaba', 'Andrićgrad bb, 73240 Višegrad, Bosnia and Herzegovina', '안드리치그라드 안의 체바피 식당.', 'Ćevapi grill inside Andrićgrad.'),

  // —— trebinje: restaurants, bakeries and cafés (2026-11-07) ——
  place('trebinje-fine_dining-1', 'trebinje', 'fine_dining', 'Restoran Kukurića Vrtovi', 'Obala Mića Ljubibratića, 89101 Trebinje, Bosnia and Herzegovina', '강가 정원 좌석이 있는 헤르체고비나 요리 식당.', 'Herzegovinian restaurant with a riverside garden.'),
  place('trebinje-fine_dining-2', 'trebinje', 'fine_dining', 'Restoran MG', 'Majke Jugovića 11, 89101 Trebinje, Bosnia and Herzegovina', '시내의 지역 요리 식당.', 'Local restaurant in the town centre.'),
  place('trebinje-fine_dining-3', 'trebinje', 'fine_dining', 'Harizma', 'Španska bb, 89101 Trebinje, Bosnia and Herzegovina', '시내의 레스토랑.', 'Restaurant in town.'),
  place('trebinje-cafe-1', 'trebinje', 'cafe', 'Grk', 'Stari grad 150, 89101 Trebinje, Bosnia and Herzegovina', '구시가 안의 카페.', 'Café inside the old town.'),
  place('trebinje-cafe-2', 'trebinje', 'cafe', 'Lilly\'s Trebinje', 'Kralja Petra I Oslobodioca, 89101 Trebinje, Bosnia and Herzegovina', '케이크 카페.', 'Cake café.'),
  place('trebinje-bakery-1', 'trebinje', 'bakery', 'Caffe Hercegovac', 'Hercegnovska, 89101 Trebinje, Bosnia and Herzegovina', '빵과 페이스트리를 파는 가게.', 'Bakery and pastry shop.'),

  // —— srebrenica: restaurants, bakeries and cafés (2026-11-07) ——
  place('srebrenica-fine_dining-1', 'srebrenica', 'fine_dining', 'UR Azemina', 'Vase Jovanovića, 75430 Srebrenica, Bosnia and Herzegovina', '가정식을 내는 작은 식당.', 'Small restaurant serving home cooking.'),
  place('srebrenica-fine_dining-2', 'srebrenica', 'fine_dining', 'Restoran Bato', 'Maršala Tita, 75430 Srebrenica, Bosnia and Herzegovina', '구이 요리 식당.', 'Grill restaurant.'),
  place('srebrenica-cafe-1', 'srebrenica', 'cafe', 'Cafe bar 42', 'Vase Jovanovića, 75430 Srebrenica, Bosnia and Herzegovina', '마을 중심의 카페.', 'Café in the town centre.'),

  // —— bihac: restaurants, bakeries and cafés (2026-12-03) ——
  place('bihac-fine_dining-1', 'bihac', 'fine_dining', 'Restoran Bedem Krajina', 'Bosanska 31, Bihać, Bosnia and Herzegovina', '동유럽 요리 레스토랑. 구글 지도 평점 4.7(리뷰 293개).', 'Eastern European restaurant. Rated 4.7 on Google Maps (293 reviews).'),
  place('bihac-fine_dining-2', 'bihac', 'fine_dining', 'Restoran River Una', 'Džemala Bijedića 12, Bihać, Bosnia and Herzegovina', '동유럽 요리 레스토랑. 구글 지도 평점 4.3(리뷰 2036개).', 'Eastern European restaurant. Rated 4.3 on Google Maps (2036 reviews).'),
  place('bihac-fine_dining-3', 'bihac', 'fine_dining', 'Čardak na Uni', 'Ulica 502. viteške brdske brigade, Bihać, Bosnia and Herzegovina', '할랄 레스토랑. 구글 지도 평점 4.3(리뷰 2407개).', 'Halal restaurant. Rated 4.3 on Google Maps (2407 reviews).'),
  place('bihac-fine_dining-4', 'bihac', 'fine_dining', 'Restoran KD', 'Harmani H-15, Bihać, Bosnia and Herzegovina', '피자 식당. 구글 지도 평점 4.7(리뷰 1059개).', 'Pizza restaurant. Rated 4.7 on Google Maps (1059 reviews).'),
  place('bihac-fine_dining-5', 'bihac', 'fine_dining', 'Pitara Friško', 'Trg Slobode bb, Bihać, Bosnia and Herzegovina', '파이 가게. 구글 지도 평점 4.8(리뷰 157개).', 'Pie shop. Rated 4.8 on Google Maps (157 reviews).'),
  place('bihac-bakery-1', 'bihac', 'bakery', 'Pekara Ozimice', 'Dr. Irfana Ljubijankića 37, Bihać, Bosnia and Herzegovina', '빵집. 구글 지도 평점 4.6(리뷰 285개).', 'Bakery. Rated 4.6 on Google Maps (285 reviews).'),
  place('bihac-bakery-2', 'bihac', 'bakery', 'Pekara Harmani', 'Vazduhoplovne grupe 6, Bihać, Bosnia and Herzegovina', '빵집. 구글 지도 평점 4.4(리뷰 349개).', 'Bakery. Rated 4.4 on Google Maps (349 reviews).'),
  place('bihac-bakery-3', 'bihac', 'bakery', 'Domaća radinost Dinka', 'Murat-bega Ibrahimpašića, Bihać, Bosnia and Herzegovina', '빵집. 구글 지도 평점 4.7(리뷰 82개).', 'Bakery. Rated 4.7 on Google Maps (82 reviews).'),
  place('bihac-bakery-4', 'bihac', 'bakery', 'Slastičarna Ozimice', 'Himze Polovine 14, Bihać, Bosnia and Herzegovina', '케이크 가게. 구글 지도 평점 4.4(리뷰 225개).', 'Cake shop. Rated 4.4 on Google Maps (225 reviews).'),
  place('bihac-cafe-1', 'bihac', 'cafe', 'Nostro Cafe', '502. viteške brigade 3, Bihać, Bosnia and Herzegovina', '커피숍. 구글 지도 평점 4.8(리뷰 99개).', 'Coffee shop. Rated 4.8 on Google Maps (99 reviews).'),
  place('bihac-cafe-2', 'bihac', 'cafe', 'EURO caffe', 'Trg maršala Tita 18, Bihać, Bosnia and Herzegovina', '카페. 구글 지도 평점 4.7(리뷰 267개).', 'Café. Rated 4.7 on Google Maps (267 reviews).'),
  place('bihac-cafe-3', 'bihac', 'cafe', 'Kafeterija', 'Bosanska bb, Bihać, Bosnia and Herzegovina', '커피숍. 구글 지도 평점 4.5(리뷰 407개).', 'Coffee shop. Rated 4.5 on Google Maps (407 reviews).'),
  place('bihac-cafe-4', 'bihac', 'cafe', 'Caffe bar Imperial', 'Murat-bega Ibrahimpašića 10, Bihać, Bosnia and Herzegovina', '카페 바. 구글 지도 평점 4.6(리뷰 216개).', 'Café-bar. Rated 4.6 on Google Maps (216 reviews).'),
  place('bihac-cafe-5', 'bihac', 'cafe', 'Flash Art', 'Gazi Husrev-begova 2, Bihać, Bosnia and Herzegovina', '카페. 구글 지도 평점 4.5(리뷰 254개).', 'Café. Rated 4.5 on Google Maps (254 reviews).'),

  // —— konjic: restaurants, bakeries and cafés (2026-12-03) ——
  place('konjic-fine_dining-1', 'konjic', 'fine_dining', 'Donja Mahala', 'Donje polje 14, Konjic, Bosnia and Herzegovina', '동유럽 요리 레스토랑. 구글 지도 평점 4.8(리뷰 339개).', 'Eastern European restaurant. Rated 4.8 on Google Maps (339 reviews).'),
  place('konjic-fine_dining-2', 'konjic', 'fine_dining', 'La Ruche', 'Zuke Džumhura 15, Konjic, Bosnia and Herzegovina', '레스토랑. 구글 지도 평점 4.5(리뷰 436개).', 'Restaurant. Rated 4.5 on Google Maps (436 reviews).'),
  place('konjic-fine_dining-3', 'konjic', 'fine_dining', 'Mezzanotte', 'Maršala Tita 68, Konjic, Bosnia and Herzegovina', '피자 식당. 구글 지도 평점 4.7(리뷰 312개).', 'Pizza restaurant. Rated 4.7 on Google Maps (312 reviews).'),
  place('konjic-fine_dining-4', 'konjic', 'fine_dining', 'Ćevabdžinica Hajduk', 'Trg državnosti bb, Konjic, Bosnia and Herzegovina', '그릴 식당. 구글 지도 평점 4.7(리뷰 223개).', 'Grill restaurant. Rated 4.7 on Google Maps (223 reviews).'),
  place('konjic-fine_dining-5', 'konjic', 'fine_dining', 'Buregdžinica SAČ', 'Pave Anđelića, Konjic, Bosnia and Herzegovina', '파이 가게. 구글 지도 평점 4.9(리뷰 272개).', 'Pie shop. Rated 4.9 on Google Maps (272 reviews).'),
  place('konjic-bakery-1', 'konjic', 'bakery', 'Caffe slastičarna & pizzeria Amore', 'Kolonija bb, Konjic, Bosnia and Herzegovina', '과자점. 구글 지도 평점 4.7(리뷰 359개).', 'Pastry shop. Rated 4.7 on Google Maps (359 reviews).'),
  place('konjic-bakery-2', 'konjic', 'bakery', 'Bakery Aroma', 'Kolonija 2, Konjic, Bosnia and Herzegovina', '빵집. 구글 지도 평점 4.4(리뷰 444개).', 'Bakery. Rated 4.4 on Google Maps (444 reviews).'),
  place('konjic-bakery-3', 'konjic', 'bakery', 'Pekara Centar', 'Maršala Tita 70, Konjic, Bosnia and Herzegovina', '빵집. 구글 지도 평점 4.4(리뷰 163개).', 'Bakery. Rated 4.4 on Google Maps (163 reviews).'),
  place('konjic-bakery-4', 'konjic', 'bakery', 'Caffe Slastičarna Cup', 'Maršala Tita 2, Konjic, Bosnia and Herzegovina', '케이크 가게. 구글 지도 평점 4.3(리뷰 115개).', 'Cake shop. Rated 4.3 on Google Maps (115 reviews).'),
  place('konjic-cafe-1', 'konjic', 'cafe', 'Café Garage', 'Varda 20, Konjic, Bosnia and Herzegovina', '카페 바. 구글 지도 평점 4.7(리뷰 115개).', 'Café-bar. Rated 4.7 on Google Maps (115 reviews).'),
  place('konjic-cafe-2', 'konjic', 'cafe', 'Caffe Bar Dijalog', 'Donje polje, Konjic, Bosnia and Herzegovina', '카페 바. 구글 지도 평점 4.8(리뷰 118개).', 'Café-bar. Rated 4.8 on Google Maps (118 reviews).'),
  place('konjic-cafe-3', 'konjic', 'cafe', 'Admiral', 'Maršala Tita, Konjic, Bosnia and Herzegovina', '카페. 구글 지도 평점 4.7(리뷰 90개).', 'Café. Rated 4.7 on Google Maps (90 reviews).'),
  place('konjic-cafe-4', 'konjic', 'cafe', 'Caffe Intermezzo', 'Maršala Tita 81, Konjic, Bosnia and Herzegovina', '카페. 구글 지도 평점 4.3(리뷰 876개).', 'Café. Rated 4.3 on Google Maps (876 reviews).'),

  // —— medjugorje: restaurants, bakeries and cafés (2026-12-03) ——
  place('medjugorje-fine_dining-1', 'medjugorje', 'fine_dining', 'Restaurant Filii', 'Krstine 67, Međugorje, Bosnia and Herzegovina', '레스토랑. 구글 지도 평점 4.8(리뷰 3605개).', 'Restaurant. Rated 4.8 on Google Maps (3605 reviews).'),
  place('medjugorje-fine_dining-2', 'medjugorje', 'fine_dining', 'Pivnica Međugorje', 'Pape Ivana Pavla II 7, Međugorje, Bosnia and Herzegovina', '레스토랑. 구글 지도 평점 4.7(리뷰 3339개).', 'Restaurant. Rated 4.7 on Google Maps (3339 reviews).'),
  place('medjugorje-fine_dining-3', 'medjugorje', 'fine_dining', 'Grace Restaurant', 'Pape Ivana Pavla II, Međugorje, Bosnia and Herzegovina', '레스토랑. 구글 지도 평점 4.7(리뷰 676개).', 'Restaurant. Rated 4.7 on Google Maps (676 reviews).'),
  place('medjugorje-fine_dining-4', 'medjugorje', 'fine_dining', 'Martin’s Wine Restaurant', 'Krstine 51, Međugorje, Bosnia and Herzegovina', '레스토랑. 구글 지도 평점 4.8(리뷰 152개).', 'Restaurant. Rated 4.8 on Google Maps (152 reviews).'),
  place('medjugorje-fine_dining-5', 'medjugorje', 'fine_dining', 'Restoran Pitoma drača', 'Kardinala Stepinca 46, Međugorje, Bosnia and Herzegovina', '향토 요리 레스토랑. 구글 지도 평점 4.8(리뷰 105개).', 'Regional cuisine restaurant. Rated 4.8 on Google Maps (105 reviews).'),
  place('medjugorje-bakery-1', 'medjugorje', 'bakery', 'Bellissima caffe & pastry', 'Franjevačkih mučenika 31, Međugorje, Bosnia and Herzegovina', '과자점. 구글 지도 평점 4.6(리뷰 190개).', 'Pastry shop. Rated 4.6 on Google Maps (190 reviews).'),
  place('medjugorje-cafe-1', 'medjugorje', 'cafe', 'Brother’s Cafe Bar', 'Kardinala Stepinca 20, Međugorje, Bosnia and Herzegovina', '카페 바. 구글 지도 평점 4.7(리뷰 93개).', 'Café-bar. Rated 4.7 on Google Maps (93 reviews).'),
  place('medjugorje-cafe-2', 'medjugorje', 'cafe', 'Old School Bar (Kaffe)', 'Bijakovići, Međugorje, Bosnia and Herzegovina', '카페. 구글 지도 평점 4.7(리뷰 128개).', 'Café. Rated 4.7 on Google Maps (128 reviews).'),
  place('medjugorje-cafe-3', 'medjugorje', 'cafe', 'Sweets Snack & Crepe Cafe', 'Fra Vandelina Vasilja, Međugorje, Bosnia and Herzegovina', '카페. 구글 지도 평점 4.5(리뷰 484개).', 'Café. Rated 4.5 on Google Maps (484 reviews).'),

  // —— stolac: restaurants, bakeries and cafés (2026-12-03) ——
  place('stolac-fine_dining-1', 'stolac', 'fine_dining', 'Old Town', 'Hrvatskih branitelja, Stolac, Bosnia and Herzegovina', '동유럽 요리 레스토랑. 구글 지도 평점 4.8(리뷰 407개).', 'Eastern European restaurant. Rated 4.8 on Google Maps (407 reviews).'),
  place('stolac-fine_dining-2', 'stolac', 'fine_dining', 'Stolac Mlinica Old Mill', 'Stolac, Bosnia and Herzegovina', '동유럽 요리 레스토랑. 구글 지도 평점 4.6(리뷰 1701개).', 'Eastern European restaurant. Rated 4.6 on Google Maps (1701 reviews).'),
  place('stolac-fine_dining-3', 'stolac', 'fine_dining', 'Behar Restaurant', 'Stolac, Bosnia and Herzegovina', '레스토랑. 구글 지도 평점 4.7(리뷰 496개).', 'Restaurant. Rated 4.7 on Google Maps (496 reviews).'),
  place('stolac-fine_dining-4', 'stolac', 'fine_dining', 'Restoran Han', 'Stolac, Bosnia and Herzegovina', '동유럽 요리 레스토랑. 구글 지도 평점 4.5(리뷰 1187개).', 'Eastern European restaurant. Rated 4.5 on Google Maps (1187 reviews).'),
  place('stolac-fine_dining-5', 'stolac', 'fine_dining', 'Caffe pizzeria NOTA', 'Banovinka bb, Stolac, Bosnia and Herzegovina', '피자 식당. 구글 지도 평점 4.8(리뷰 309개).', 'Pizza restaurant. Rated 4.8 on Google Maps (309 reviews).'),
  place('stolac-cafe-1', 'stolac', 'cafe', 'Amigos Coffee Shop', 'Stolac, Bosnia and Herzegovina', '커피숍. 구글 지도 평점 4.7(리뷰 116개).', 'Coffee shop. Rated 4.7 on Google Maps (116 reviews).'),
  place('stolac-cafe-2', 'stolac', 'cafe', 'Caffe bar Corona', 'Hrvatskih branitelja, Stolac, Bosnia and Herzegovina', '카페 바. 구글 지도 평점 4.6(리뷰 90개).', 'Café-bar. Rated 4.6 on Google Maps (90 reviews).'),
  place('stolac-cafe-3', 'stolac', 'cafe', 'Caffe Bar Epicentar', 'Stolac, Bosnia and Herzegovina', '카페 바. 구글 지도 평점 4.6(리뷰 106개).', 'Café-bar. Rated 4.6 on Google Maps (106 reviews).'),

  // —— tuzla: restaurants, bakeries and cafés (2026-12-03) ——
  place('tuzla-fine_dining-1', 'tuzla', 'fine_dining', 'Restaurant Limenka', 'Patriotske lige 24, Tuzla, Bosnia and Herzegovina', '레스토랑. 구글 지도 평점 4.6(리뷰 4884개).', 'Restaurant. Rated 4.6 on Google Maps (4884 reviews).'),
  place('tuzla-fine_dining-2', 'tuzla', 'fine_dining', 'Restoran Čaršijska česma', 'Trg žrtava genocida u Srebrenici 2, Tuzla, Bosnia and Herzegovina', '레스토랑. 구글 지도 평점 4.5(리뷰 1491개).', 'Restaurant. Rated 4.5 on Google Maps (1491 reviews).'),
  place('tuzla-fine_dining-3', 'tuzla', 'fine_dining', 'Sarajka', 'Jevrejska 6, Tuzla, Bosnia and Herzegovina', '레스토랑. 구글 지도 평점 4.6(리뷰 1394개).', 'Restaurant. Rated 4.6 on Google Maps (1394 reviews).'),
  place('tuzla-fine_dining-4', 'tuzla', 'fine_dining', 'MamaMia', 'Trg slobode bb, Tuzla, Bosnia and Herzegovina', '레스토랑. 구글 지도 평점 4.6(리뷰 2181개).', 'Restaurant. Rated 4.6 on Google Maps (2181 reviews).'),
  place('tuzla-fine_dining-5', 'tuzla', 'fine_dining', 'Zmaj od Bosne', 'Klosterska 11, Tuzla, Bosnia and Herzegovina', '동유럽 요리 레스토랑. 구글 지도 평점 4.5(리뷰 190개).', 'Eastern European restaurant. Rated 4.5 on Google Maps (190 reviews).'),
  place('tuzla-bakery-1', 'tuzla', 'bakery', 'Pekara Kabil', 'Aleja Alije Izetbegovića 46, Tuzla, Bosnia and Herzegovina', '빵집. 구글 지도 평점 4.8(리뷰 368개).', 'Bakery. Rated 4.8 on Google Maps (368 reviews).'),
  place('tuzla-bakery-2', 'tuzla', 'bakery', 'Pekara Tušanj', 'Meše Selimovića, Tuzla, Bosnia and Herzegovina', '빵집. 구글 지도 평점 4.6(리뷰 653개).', 'Bakery. Rated 4.6 on Google Maps (653 reviews).'),
  place('tuzla-bakery-3', 'tuzla', 'bakery', 'Hukić Bakery', 'Gradska 57, Tuzla, Bosnia and Herzegovina', '빵집. 구글 지도 평점 4.4(리뷰 518개).', 'Bakery. Rated 4.4 on Google Maps (518 reviews).'),
  place('tuzla-bakery-4', 'tuzla', 'bakery', 'Choco Loco', 'Prekinute mladosti 10, Tuzla, Bosnia and Herzegovina', '케이크 가게. 구글 지도 평점 4.9(리뷰 136개).', 'Cake shop. Rated 4.9 on Google Maps (136 reviews).'),
  place('tuzla-bakery-5', 'tuzla', 'bakery', 'Papi Gelato Tuzla', 'Hadžihasanage Pašića 3, Tuzla, Bosnia and Herzegovina', '아이스크림 가게. 구글 지도 평점 4.8(리뷰 342개).', 'Ice-cream shop. Rated 4.8 on Google Maps (342 reviews).'),
  place('tuzla-cafe-1', 'tuzla', 'cafe', 'Coffee Zone', 'Fra Grge Martića 30, Tuzla, Bosnia and Herzegovina', '카페. 구글 지도 평점 4.8(리뷰 997개).', 'Café. Rated 4.8 on Google Maps (997 reviews).'),
  place('tuzla-cafe-2', 'tuzla', 'cafe', 'Lijepa priča', 'Turalibegova 18, Tuzla, Bosnia and Herzegovina', '카페. 구글 지도 평점 4.7(리뷰 288개).', 'Café. Rated 4.7 on Google Maps (288 reviews).'),
  place('tuzla-cafe-3', 'tuzla', 'cafe', 'Caffe Bar Friends', 'Pozorišna 15, Tuzla, Bosnia and Herzegovina', '에스프레소 바. 구글 지도 평점 4.7(리뷰 177개).', 'Espresso bar. Rated 4.7 on Google Maps (177 reviews).'),
  place('tuzla-cafe-4', 'tuzla', 'cafe', 'Cafe Bar Sloboda', 'Solni trg, Tuzla, Bosnia and Herzegovina', '카페 바. 구글 지도 평점 4.5(리뷰 2012개).', 'Café-bar. Rated 4.5 on Google Maps (2012 reviews).'),
  place('tuzla-cafe-5', 'tuzla', 'cafe', 'Cafe New York', 'Turalibegova, Tuzla, Bosnia and Herzegovina', '카페. 구글 지도 평점 4.6(리뷰 492개).', 'Café. Rated 4.6 on Google Maps (492 reviews).'),

  // —— livno: restaurants, bakeries and cafés (2026-12-03) ——
  place('livno-fine_dining-1', 'livno', 'fine_dining', 'Pivnica Livno', 'Kneza Mutimira, Livno, Bosnia and Herzegovina', '가스트로펍. 구글 지도 평점 4.7(리뷰 1526개).', 'Gastropub. Rated 4.7 on Google Maps (1526 reviews).'),
  place('livno-fine_dining-2', 'livno', 'fine_dining', 'Restoran Bacchus', 'Splitska bb, Livno, Bosnia and Herzegovina', '동유럽 요리 레스토랑. 구글 지도 평점 4.5(리뷰 915개).', 'Eastern European restaurant. Rated 4.5 on Google Maps (915 reviews).'),
  place('livno-fine_dining-3', 'livno', 'fine_dining', 'Ašćinica Happiness', 'Gabrijela Jurkića, Livno, Bosnia and Herzegovina', '가족 식당. 구글 지도 평점 4.9(리뷰 538개).', 'Family restaurant. Rated 4.9 on Google Maps (538 reviews).'),
  place('livno-fine_dining-4', 'livno', 'fine_dining', 'Ćevabdžinica Kula', 'Trg domovinskog rata 4, Livno, Bosnia and Herzegovina', '그릴 식당. 구글 지도 평점 4.9(리뷰 216개).', 'Grill restaurant. Rated 4.9 on Google Maps (216 reviews).'),
  place('livno-fine_dining-5', 'livno', 'fine_dining', 'Fokus - Domaće pite', 'Trg domovinskog rata 4, Livno, Bosnia and Herzegovina', '파이 가게. 구글 지도 평점 4.6(리뷰 390개).', 'Pie shop. Rated 4.6 on Google Maps (390 reviews).'),
  place('livno-bakery-1', 'livno', 'bakery', 'Pekarna Anita', 'Splitska 8, Livno, Bosnia and Herzegovina', '빵집. 구글 지도 평점 4.5(리뷰 83개).', 'Bakery. Rated 4.5 on Google Maps (83 reviews).'),
  place('livno-cafe-1', 'livno', 'cafe', 'Caffe Fontana', 'Kneza Mutimira bb, Livno, Bosnia and Herzegovina', '카페. 구글 지도 평점 4.8(리뷰 81개).', 'Café. Rated 4.8 on Google Maps (81 reviews).'),
  place('livno-cafe-2', 'livno', 'cafe', 'Caffe E’viva', 'Vlade Marijanovića, Livno, Bosnia and Herzegovina', '카페. 구글 지도 평점 4.9(리뷰 96개).', 'Café. Rated 4.9 on Google Maps (96 reviews).'),
  place('livno-cafe-3', 'livno', 'cafe', 'Mala Kavana', 'Kneza Mutimira, Livno, Bosnia and Herzegovina', '카페. 구글 지도 평점 4.6(리뷰 116개).', 'Café. Rated 4.6 on Google Maps (116 reviews).'),
  place('livno-cafe-4', 'livno', 'cafe', 'Caffe Tradicija', 'Obrtnička, Livno, Bosnia and Herzegovina', '카페. 구글 지도 평점 4.7(리뷰 104개).', 'Café. Rated 4.7 on Google Maps (104 reviews).'),

  // —— cazin: restaurants, bakeries and cafés (2026-12-03) ——
  place('cazin-fine_dining-1', 'cazin', 'fine_dining', 'A-Mirela', 'Žrtava domovinskog rata, Cazin, Bosnia and Herzegovina', '레스토랑. 구글 지도 평점 4.7(리뷰 632개).', 'Restaurant. Rated 4.7 on Google Maps (632 reviews).'),
  place('cazin-fine_dining-2', 'cazin', 'fine_dining', 'Restaurant Papillon', 'Cazin, Bosnia and Herzegovina', '레스토랑. 구글 지도 평점 4.6(리뷰 149개).', 'Restaurant. Rated 4.6 on Google Maps (149 reviews).'),
  place('cazin-fine_dining-3', 'cazin', 'fine_dining', 'Restoran Čardak', 'Ulica 1. marta 3, Cazin, Bosnia and Herzegovina', '레스토랑. 구글 지도 평점 4.6(리뷰 359개).', 'Restaurant. Rated 4.6 on Google Maps (359 reviews).'),
  place('cazin-fine_dining-4', 'cazin', 'fine_dining', 'Restoran i prenoćište Šedrvan', 'Kasima Ljubijankića, Cazin, Bosnia and Herzegovina', '레스토랑. 구글 지도 평점 4.5(리뷰 325개).', 'Restaurant. Rated 4.5 on Google Maps (325 reviews).'),
  place('cazin-fine_dining-5', 'cazin', 'fine_dining', 'Restoran Trend', 'Generala Izeta Nanića, Cazin, Bosnia and Herzegovina', '레스토랑. 구글 지도 평점 4.3(리뷰 736개).', 'Restaurant. Rated 4.3 on Google Maps (736 reviews).'),
  place('cazin-cafe-1', 'cazin', 'cafe', 'Club FB', 'Bošnjačkih šehida, Cazin, Bosnia and Herzegovina', '카페. 구글 지도 평점 4.8(리뷰 109개).', 'Café. Rated 4.8 on Google Maps (109 reviews).'),
  place('cazin-cafe-2', 'cazin', 'cafe', 'Caffe Captain Morgan', 'Tržni centar Ljiljan, Cazin, Bosnia and Herzegovina', '카페. 구글 지도 평점 4.5(리뷰 233개).', 'Café. Rated 4.5 on Google Maps (233 reviews).'),
  place('cazin-cafe-3', 'cazin', 'cafe', 'City Caffe', 'Trg Zlatnih ljiljana, Cazin, Bosnia and Herzegovina', '카페. 구글 지도 평점 4.3(리뷰 132개).', 'Café. Rated 4.3 on Google Maps (132 reviews).'),

  // —— fojnica: restaurants, bakeries and cafés (2026-12-03) ——
  place('fojnica-fine_dining-1', 'fojnica', 'fine_dining', 'Restaurant Stari grad', 'ZAVNOBiH-a, Fojnica, Bosnia and Herzegovina', '레스토랑. 구글 지도 평점 4.5(리뷰 567개).', 'Restaurant. Rated 4.5 on Google Maps (567 reviews).'),
  place('fojnica-fine_dining-2', 'fojnica', 'fine_dining', 'Restoran Kamin Stara Banja', 'Banjska 3, Fojnica, Bosnia and Herzegovina', '레스토랑. 구글 지도 평점 4.6(리뷰 342개).', 'Restaurant. Rated 4.6 on Google Maps (342 reviews).'),
  place('fojnica-fine_dining-3', 'fojnica', 'fine_dining', 'Restoran Ribnjak', 'Fojnica, Bosnia and Herzegovina', '생선 요리 레스토랑. 구글 지도 평점 4.5(리뷰 647개).', 'Fish restaurant. Rated 4.5 on Google Maps (647 reviews).'),
  place('fojnica-fine_dining-4', 'fojnica', 'fine_dining', 'Restoran Aurora', 'Novo Naselje 7, Fojnica, Bosnia and Herzegovina', '레스토랑. 구글 지도 평점 4.3(리뷰 515개).', 'Restaurant. Rated 4.3 on Google Maps (515 reviews).'),
  place('fojnica-cafe-1', 'fojnica', 'cafe', 'Caffe bar DANSI', 'ZAVNOBiH-a, Fojnica, Bosnia and Herzegovina', '카페 바. 구글 지도 평점 4.7(리뷰 426개).', 'Café-bar. Rated 4.7 on Google Maps (426 reviews).'),
  place('fojnica-cafe-2', 'fojnica', 'cafe', 'Caffe Bar Omerta', 'ZAVNOBiH-a, Fojnica, Bosnia and Herzegovina', '카페 바. 구글 지도 평점 4.6(리뷰 156개).', 'Café-bar. Rated 4.6 on Google Maps (156 reviews).'),
  place('fojnica-cafe-3', 'fojnica', 'cafe', 'Caffe Aiss', 'Mehmeda spahe 5, Fojnica, Bosnia and Herzegovina', '카페. 구글 지도 평점 4.6(리뷰 140개).', 'Café. Rated 4.6 on Google Maps (140 reviews).'),

  // —— bjelasnica: restaurants, bakeries and cafés (2026-12-03) ——
  place('bjelasnica-fine_dining-1', 'bjelasnica', 'fine_dining', 'Planinska kuća Bjelašnica', 'Babin do, Bjelašnica, Bosnia and Herzegovina', '가족 식당. 구글 지도 평점 4.8(리뷰 284개).', 'Family restaurant. Rated 4.8 on Google Maps (284 reviews).'),
  place('bjelasnica-fine_dining-2', 'bjelasnica', 'fine_dining', 'Piccolo Mondo Bjelašnica', 'Babin do, Bjelašnica, Bosnia and Herzegovina', '피자 식당. 구글 지도 평점 4.5(리뷰 700개).', 'Pizza restaurant. Rated 4.5 on Google Maps (700 reviews).'),
  place('bjelasnica-fine_dining-3', 'bjelasnica', 'fine_dining', 'Restoran i pansion Staza', 'Babin do, Bjelašnica, Bosnia and Herzegovina', '레스토랑. 구글 지도 평점 4.5(리뷰 228개).', 'Restaurant. Rated 4.5 on Google Maps (228 reviews).'),
  place('bjelasnica-fine_dining-4', 'bjelasnica', 'fine_dining', 'Restoran Javorov Do', 'Javorov do bb, Bjelašnica, Bosnia and Herzegovina', '그릴 식당. 구글 지도 평점 4.4(리뷰 170개).', 'Grill restaurant. Rated 4.4 on Google Maps (170 reviews).'),

  // —— jahorina: restaurants, bakeries and cafés (2026-12-03) ——
  place('jahorina-fine_dining-1', 'jahorina', 'fine_dining', 'Etno Restoran Koliba', 'Olimpijska 4, Jahorina, Bosnia and Herzegovina', '세르비아 요리 레스토랑. 구글 지도 평점 4.5(리뷰 1138개).', 'Serbian restaurant. Rated 4.5 on Google Maps (1138 reviews).'),
  place('jahorina-fine_dining-2', 'jahorina', 'fine_dining', 'Ski Caffe Peggy', 'Miloša Crnjanskog, Jahorina, Bosnia and Herzegovina', '레스토랑. 구글 지도 평점 4.4(리뷰 777개).', 'Restaurant. Rated 4.4 on Google Maps (777 reviews).'),
  place('jahorina-fine_dining-3', 'jahorina', 'fine_dining', 'Kinder Jaje Jahorina', 'Miloša Crnjanskog 159, Jahorina, Bosnia and Herzegovina', '레스토랑. 구글 지도 평점 4.6(리뷰 406개).', 'Restaurant. Rated 4.6 on Google Maps (406 reviews).'),
  place('jahorina-fine_dining-4', 'jahorina', 'fine_dining', 'Bijeli Javor', 'Jahorina, Bosnia and Herzegovina', '레스토랑. 구글 지도 평점 4.4(리뷰 226개).', 'Restaurant. Rated 4.4 on Google Maps (226 reviews).'),

  // —— foca: restaurants, bakeries and cafés (2026-12-03) ——
  place('foca-fine_dining-1', 'foca', 'fine_dining', 'Zlatna Dunja Restaurant', 'Njegoševa 1, Foča, Bosnia and Herzegovina', '가족 식당. 구글 지도 평점 4.7(리뷰 823개).', 'Family restaurant. Rated 4.7 on Google Maps (823 reviews).'),
  place('foca-fine_dining-2', 'foca', 'fine_dining', 'Mocart (Моцарт)', 'Kralja Petra I, Foča, Bosnia and Herzegovina', '레스토랑. 구글 지도 평점 4.6(리뷰 2063개).', 'Restaurant. Rated 4.6 on Google Maps (2063 reviews).'),
  place('foca-fine_dining-3', 'foca', 'fine_dining', 'Monte Cristo', 'Principova, Foča, Bosnia and Herzegovina', '동유럽 요리 레스토랑. 구글 지도 평점 4.6(리뷰 845개).', 'Eastern European restaurant. Rated 4.6 on Google Maps (845 reviews).'),
  place('foca-fine_dining-4', 'foca', 'fine_dining', 'Fish Restaurant Focha', 'Petra Bojovića, Foča, Bosnia and Herzegovina', '생선 요리 레스토랑. 구글 지도 평점 4.5(리뷰 642개).', 'Fish restaurant. Rated 4.5 on Google Maps (642 reviews).'),
  place('foca-fine_dining-5', 'foca', 'fine_dining', 'Devetka (Деветка)', 'Beogradska, Foča, Bosnia and Herzegovina', '세르비아 요리 레스토랑. 구글 지도 평점 4.6(리뷰 469개).', 'Serbian restaurant. Rated 4.6 on Google Maps (469 reviews).'),
  place('foca-cafe-1', 'foca', 'cafe', 'Sinema Klub Foča', 'Foča, Bosnia and Herzegovina', '카페. 구글 지도 평점 4.7(리뷰 235개).', 'Café. Rated 4.7 on Google Maps (235 reviews).'),
  place('foca-cafe-2', 'foca', 'cafe', 'Gold (Голд)', 'Foča, Bosnia and Herzegovina', '카페. 구글 지도 평점 4.7(리뷰 182개).', 'Café. Rated 4.7 on Google Maps (182 reviews).'),
  place('foca-cafe-3', 'foca', 'cafe', 'Caffe Attase', 'Njegoševa 10, Foča, Bosnia and Herzegovina', '카페. 구글 지도 평점 4.6(리뷰 112개).', 'Café. Rated 4.6 on Google Maps (112 reviews).'),

  // —— prijedor: restaurants, bakeries and cafés (2026-12-03) ——
  place('prijedor-fine_dining-1', 'prijedor', 'fine_dining', 'Konoba Jelen', 'Prvomajska, Prijedor, Bosnia and Herzegovina', '레스토랑. 구글 지도 평점 4.7(리뷰 1227개).', 'Restaurant. Rated 4.7 on Google Maps (1227 reviews).'),
  place('prijedor-fine_dining-2', 'prijedor', 'fine_dining', 'Restoran SOVA', 'Srpskih velikana 47, Prijedor, Bosnia and Herzegovina', '레스토랑. 구글 지도 평점 4.7(리뷰 581개).', 'Restaurant. Rated 4.7 on Google Maps (581 reviews).'),
  place('prijedor-fine_dining-3', 'prijedor', 'fine_dining', 'Restoran Ćorda', 'Žarka Zgonjanina, Prijedor, Bosnia and Herzegovina', '레스토랑. 구글 지도 평점 4.6(리뷰 606개).', 'Restaurant. Rated 4.6 on Google Maps (606 reviews).'),
  place('prijedor-fine_dining-4', 'prijedor', 'fine_dining', 'Papa Joe', 'Kralja Petra I Oslobodioca 17, Prijedor, Bosnia and Herzegovina', '레스토랑. 구글 지도 평점 4.5(리뷰 1137개).', 'Restaurant. Rated 4.5 on Google Maps (1137 reviews).'),
  place('prijedor-fine_dining-5', 'prijedor', 'fine_dining', 'Napoli', 'Dr. Mladena Stojanovića, Prijedor, Bosnia and Herzegovina', '피자 식당. 구글 지도 평점 4.5(리뷰 509개).', 'Pizza restaurant. Rated 4.5 on Google Maps (509 reviews).'),
  place('prijedor-bakery-1', 'prijedor', 'bakery', 'KozaraPek 2', 'Kozarska 50, Prijedor, Bosnia and Herzegovina', '빵집. 구글 지도 평점 4.4(리뷰 391개).', 'Bakery. Rated 4.4 on Google Maps (391 reviews).'),
  place('prijedor-bakery-2', 'prijedor', 'bakery', 'KozaraPek 1', 'Miloša Obrenovića, Prijedor, Bosnia and Herzegovina', '빵집. 구글 지도 평점 4.3(리뷰 206개).', 'Bakery. Rated 4.3 on Google Maps (206 reviews).'),
  place('prijedor-cafe-1', 'prijedor', 'cafe', 'Preduzeće', 'Vuka Karadžića 15, Prijedor, Bosnia and Herzegovina', '카페 바. 구글 지도 평점 4.8(리뷰 383개).', 'Café-bar. Rated 4.8 on Google Maps (383 reviews).'),
  place('prijedor-cafe-2', 'prijedor', 'cafe', 'Caffe Intermezzo Prijedor', 'Vuka Karadžića 15, Prijedor, Bosnia and Herzegovina', '카페 바. 구글 지도 평점 4.7(리뷰 857개).', 'Café-bar. Rated 4.7 on Google Maps (857 reviews).'),
  place('prijedor-cafe-3', 'prijedor', 'cafe', 'Global Cafe', 'Vožda Karađorđa, Prijedor, Bosnia and Herzegovina', '카페. 구글 지도 평점 4.6(리뷰 227개).', 'Café. Rated 4.6 on Google Maps (227 reviews).'),
  place('prijedor-cafe-4', 'prijedor', 'cafe', 'Kafe Kafanica', 'Zanatska, Prijedor, Bosnia and Herzegovina', '카페. 구글 지도 평점 4.6(리뷰 158개).', 'Café. Rated 4.6 on Google Maps (158 reviews).'),
  place('prijedor-cafe-5', 'prijedor', 'cafe', 'Caffe Bar Akademija', 'Miloša Obrenovića, Prijedor, Bosnia and Herzegovina', '카페 바. 구글 지도 평점 4.5(리뷰 162개).', 'Café-bar. Rated 4.5 on Google Maps (162 reviews).'),

  // —— doboj: restaurants, bakeries and cafés (2026-12-03) ——
  place('doboj-fine_dining-1', 'doboj', 'fine_dining', 'Restoran Rustique', 'Nikole Tesle 23, Doboj, Bosnia and Herzegovina', '레스토랑. 구글 지도 평점 4.9(리뷰 233개).', 'Restaurant. Rated 4.9 on Google Maps (233 reviews).'),
  place('doboj-fine_dining-2', 'doboj', 'fine_dining', 'Grill Milenijum', 'Nemanjina bb, Doboj, Bosnia and Herzegovina', '그릴 식당. 구글 지도 평점 4.7(리뷰 1061개).', 'Grill restaurant. Rated 4.7 on Google Maps (1061 reviews).'),
  place('doboj-fine_dining-3', 'doboj', 'fine_dining', 'Roštiljnica Flamingo', 'Nemanjina 5, Doboj, Bosnia and Herzegovina', '그릴 식당. 구글 지도 평점 4.8(리뷰 552개).', 'Grill restaurant. Rated 4.8 on Google Maps (552 reviews).'),
  place('doboj-fine_dining-4', 'doboj', 'fine_dining', 'Šumadija', 'Vidovdanska 7, Doboj, Bosnia and Herzegovina', '레스토랑. 구글 지도 평점 4.6(리뷰 498개).', 'Restaurant. Rated 4.6 on Google Maps (498 reviews).'),
  place('doboj-fine_dining-5', 'doboj', 'fine_dining', 'Konoba Grazia', 'Vidovdanska 22, Doboj, Bosnia and Herzegovina', '레스토랑. 구글 지도 평점 4.4(리뷰 638개).', 'Restaurant. Rated 4.4 on Google Maps (638 reviews).'),
  place('doboj-bakery-1', 'doboj', 'bakery', 'Gradska Pekara Dobojka', 'Nikole Pašića 4, Doboj, Bosnia and Herzegovina', '빵집. 구글 지도 평점 4.6(리뷰 371개).', 'Bakery. Rated 4.6 on Google Maps (371 reviews).'),
  place('doboj-bakery-2', 'doboj', 'bakery', 'Pekara Aljo', 'Karađorđeva 24, Doboj, Bosnia and Herzegovina', '빵집. 구글 지도 평점 4.5(리뷰 190개).', 'Bakery. Rated 4.5 on Google Maps (190 reviews).'),
  place('doboj-bakery-3', 'doboj', 'bakery', 'Pekara Manja', 'Cara Dušana, Doboj, Bosnia and Herzegovina', '빵집. 구글 지도 평점 4.4(리뷰 337개).', 'Bakery. Rated 4.4 on Google Maps (337 reviews).'),
  place('doboj-bakery-4', 'doboj', 'bakery', 'Medenjak poslastičarnica', 'Kneza Miloša 36, Doboj, Bosnia and Herzegovina', '과자점. 구글 지도 평점 4.8(리뷰 508개).', 'Pastry shop. Rated 4.8 on Google Maps (508 reviews).'),
  place('doboj-cafe-1', 'doboj', 'cafe', 'Buena Vista Social Club Café', 'Filipa Višnjića 6a, Doboj, Bosnia and Herzegovina', '카페. 구글 지도 평점 4.8(리뷰 81개).', 'Café. Rated 4.8 on Google Maps (81 reviews).'),
  place('doboj-cafe-2', 'doboj', 'cafe', 'Cinema', 'Kneza Lazara 6, Doboj, Bosnia and Herzegovina', '카페. 구글 지도 평점 4.7(리뷰 350개).', 'Café. Rated 4.7 on Google Maps (350 reviews).'),
  place('doboj-cafe-3', 'doboj', 'cafe', 'Caffe Gothic', 'Doboj, Bosnia and Herzegovina', '카페. 구글 지도 평점 4.7(리뷰 159개).', 'Café. Rated 4.7 on Google Maps (159 reviews).'),
  place('doboj-cafe-4', 'doboj', 'cafe', 'Caffe Bar Welcome', 'Vojvode Sinđelića, Doboj, Bosnia and Herzegovina', '카페 바. 구글 지도 평점 4.8(리뷰 125개).', 'Café-bar. Rated 4.8 on Google Maps (125 reviews).'),
  place('doboj-cafe-5', 'doboj', 'cafe', 'Gianni', 'Svetog Save 45, Doboj, Bosnia and Herzegovina', '아이스크림 가게. 구글 지도 평점 4.9(리뷰 146개).', 'Ice-cream shop. Rated 4.9 on Google Maps (146 reviews).'),

  // —— bijeljina: restaurants, bakeries and cafés (2026-12-03) ——
  place('bijeljina-fine_dining-1', 'bijeljina', 'fine_dining', 'Restoran Peron', 'Živojina Mišića 4, Bijeljina, Bosnia and Herzegovina', '레스토랑. 구글 지도 평점 4.7(리뷰 523개).', 'Restaurant. Rated 4.7 on Google Maps (523 reviews).'),
  place('bijeljina-fine_dining-2', 'bijeljina', 'fine_dining', 'Vučko', 'Nikole Tesle 21, Bijeljina, Bosnia and Herzegovina', '레스토랑. 구글 지도 평점 4.6(리뷰 1150개).', 'Restaurant. Rated 4.6 on Google Maps (1150 reviews).'),
  place('bijeljina-fine_dining-3', 'bijeljina', 'fine_dining', 'Ćevabdžinica Semberka', 'Nikole Tesle 24, Bijeljina, Bosnia and Herzegovina', '그릴 식당. 구글 지도 평점 4.6(리뷰 1552개).', 'Grill restaurant. Rated 4.6 on Google Maps (1552 reviews).'),
  place('bijeljina-fine_dining-4', 'bijeljina', 'fine_dining', 'National Restaurant Shampion', 'Majevička 156, Bijeljina, Bosnia and Herzegovina', '레스토랑. 구글 지도 평점 4.7(리뷰 217개).', 'Restaurant. Rated 4.7 on Google Maps (217 reviews).'),
  place('bijeljina-fine_dining-5', 'bijeljina', 'fine_dining', 'Lovac', 'Meše Selimovića 15, Bijeljina, Bosnia and Herzegovina', '레스토랑. 구글 지도 평점 4.5(리뷰 791개).', 'Restaurant. Rated 4.5 on Google Maps (791 reviews).'),
  place('bijeljina-bakery-1', 'bijeljina', 'bakery', 'Mozart', 'Save Kovačevića 11, Bijeljina, Bosnia and Herzegovina', '디저트 가게. 구글 지도 평점 4.7(리뷰 425개).', 'Dessert shop. Rated 4.7 on Google Maps (425 reviews).'),
  place('bijeljina-bakery-2', 'bijeljina', 'bakery', 'Pastry & Co', 'Meše Selimovića 5, Bijeljina, Bosnia and Herzegovina', '과자점. 구글 지도 평점 4.5(리뷰 166개).', 'Pastry shop. Rated 4.5 on Google Maps (166 reviews).'),
  place('bijeljina-bakery-3', 'bijeljina', 'bakery', 'Lipa (Липа)', 'Srpske vojske 102, Bijeljina, Bosnia and Herzegovina', '빵집. 구글 지도 평점 4.5(리뷰 248개).', 'Bakery. Rated 4.5 on Google Maps (248 reviews).'),
  place('bijeljina-bakery-4', 'bijeljina', 'bakery', 'Braća Lazić', 'Gavrila Principa, Bijeljina, Bosnia and Herzegovina', '빵집. 구글 지도 평점 4.3(리뷰 357개).', 'Bakery. Rated 4.3 on Google Maps (357 reviews).'),
  place('bijeljina-cafe-1', 'bijeljina', 'cafe', 'Kafeterij4', 'Nikole Tesle 4, Bijeljina, Bosnia and Herzegovina', '커피숍. 구글 지도 평점 4.9(리뷰 197개).', 'Coffee shop. Rated 4.9 on Google Maps (197 reviews).'),
  place('bijeljina-cafe-2', 'bijeljina', 'cafe', 'Bašta Kafe', 'Jove Jovanovića Zmaja 4, Bijeljina, Bosnia and Herzegovina', '카페. 구글 지도 평점 4.8(리뷰 215개).', 'Café. Rated 4.8 on Google Maps (215 reviews).'),
  place('bijeljina-cafe-3', 'bijeljina', 'cafe', 'Zen coffee & bar', 'Neznanih junaka 4, Bijeljina, Bosnia and Herzegovina', '카페 바. 구글 지도 평점 4.7(리뷰 384개).', 'Café-bar. Rated 4.7 on Google Maps (384 reviews).'),
  place('bijeljina-cafe-4', 'bijeljina', 'cafe', 'VPN Coffee ’N’ Cake', 'Majora Dragutina Gavrilovića 51, Bijeljina, Bosnia and Herzegovina', '카페. 구글 지도 평점 4.8(리뷰 218개).', 'Café. Rated 4.8 on Google Maps (218 reviews).'),
  place('bijeljina-cafe-5', 'bijeljina', 'cafe', 'Kolektiv', 'Jove Jovanovića Zmaja 3, Bijeljina, Bosnia and Herzegovina', '카페. 구글 지도 평점 4.8(리뷰 112개).', 'Café. Rated 4.8 on Google Maps (112 reviews).'),

  // —— brcko: restaurants, bakeries and cafés (2026-12-03) ——
  place('brcko-fine_dining-1', 'brcko', 'fine_dining', 'Marco Polo', 'Svetoga Save, Brčko, Bosnia and Herzegovina', '동유럽 요리 레스토랑. 구글 지도 평점 4.6(리뷰 972개).', 'Eastern European restaurant. Rated 4.6 on Google Maps (972 reviews).'),
  place('brcko-fine_dining-2', 'brcko', 'fine_dining', 'Pivnica Silver Wings', 'Brčko, Bosnia and Herzegovina', '직접 맥주를 빚는 양조장 식당. 구글 지도 평점 4.7(리뷰 887개).', 'Brewpub restaurant. Rated 4.7 on Google Maps (887 reviews).'),
  place('brcko-fine_dining-3', 'brcko', 'fine_dining', 'Restoran Elti', 'Bosne Srebrene 16, Brčko, Bosnia and Herzegovina', '가족 식당. 구글 지도 평점 4.4(리뷰 816개).', 'Family restaurant. Rated 4.4 on Google Maps (816 reviews).'),
  place('brcko-fine_dining-4', 'brcko', 'fine_dining', 'Hotel & Restaurant Divanhana', 'Brčko, Bosnia and Herzegovina', '레스토랑. 구글 지도 평점 4.6(리뷰 290개).', 'Restaurant. Rated 4.6 on Google Maps (290 reviews).'),
  place('brcko-fine_dining-5', 'brcko', 'fine_dining', 'Big Ben', 'Bosne Srebrene 37, Brčko, Bosnia and Herzegovina', '동유럽 요리 레스토랑. 구글 지도 평점 4.6(리뷰 288개).', 'Eastern European restaurant. Rated 4.6 on Google Maps (288 reviews).'),
  place('brcko-bakery-1', 'brcko', 'bakery', 'Caffe & Poslastičarnica Merci', 'Branislava Nušića 32, Brčko, Bosnia and Herzegovina', '과자점. 구글 지도 평점 4.5(리뷰 164개).', 'Pastry shop. Rated 4.5 on Google Maps (164 reviews).'),
  place('brcko-cafe-1', 'brcko', 'cafe', 'Boa', 'Trg mladih, Brčko, Bosnia and Herzegovina', '카페. 구글 지도 평점 4.6(리뷰 657개).', 'Café. Rated 4.6 on Google Maps (657 reviews).'),
  place('brcko-cafe-2', 'brcko', 'cafe', 'Caffe Paris', 'Reisa Džemaludina Čauševića 20, Brčko, Bosnia and Herzegovina', '카페. 구글 지도 평점 4.7(리뷰 334개).', 'Café. Rated 4.7 on Google Maps (334 reviews).'),
  place('brcko-cafe-3', 'brcko', 'cafe', 'Kafeterija Brčko 1', 'Bulevar mira 36, Brčko, Bosnia and Herzegovina', '카페. 구글 지도 평점 4.6(리뷰 203개).', 'Café. Rated 4.6 on Google Maps (203 reviews).'),
  place('brcko-cafe-4', 'brcko', 'cafe', 'San Marco', 'Bulevar mira 5, Brčko, Bosnia and Herzegovina', '카페. 구글 지도 평점 4.5(리뷰 803개).', 'Café. Rated 4.5 on Google Maps (803 reviews).'),
  place('brcko-cafe-5', 'brcko', 'cafe', 'Pub Otpisani', 'Cvijete Zuzorić 5, Brčko, Bosnia and Herzegovina', '카페 바. 구글 지도 평점 4.9(리뷰 147개).', 'Café-bar. Rated 4.9 on Google Maps (147 reviews).'),
]
