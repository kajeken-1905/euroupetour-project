import { place } from './placeFactory'
import type { Place } from '../types'

export const placesHRExtra: Place[] = [
  // —— zagreb ——
  place('zagreb-fine_dining-1', 'zagreb', 'fine_dining', 'Noel', 'Ul. popa Dukljanina 1, 10000 Zagreb', '자그레브의 미쉐린 1스타 레스토랑. 계절 테이스팅 메뉴를 냅니다. 일·월요일은 쉽니다.', 'One-Michelin-star restaurant in Zagreb with seasonal tasting menus; closed Sundays and Mondays.', { michelin: 'star1' }),
  place('zagreb-fine_dining-2', 'zagreb', 'fine_dining', 'Dubravkin Put', 'Dubravkin Put 2, 10000 Zagreb', '투슈카나츠 숲속의 미쉐린 1스타 레스토랑. 일요일은 쉽니다.', 'One-Michelin-star restaurant in the Tuškanac woods; closed Sundays.', { michelin: 'star1' }),
  place('zagreb-fine_dining-4', 'zagreb', 'fine_dining', 'Vinodol', 'Ulica Nikole Tesle 10, 10000 Zagreb', '반 옐라치치 광장 근처의 크로아티아 전통 요리 식당. 지붕 덮인 안뜰에서 가츠카강 송어·슈트루클리·파슈티차다를 냅니다.', 'Traditional Croatian restaurant near Ban Jelačić Square with a covered courtyard dining room, serving Gacka trout, štrukli and pašticada.', { image: '/places/zagreb-fine_dining-4.jpg' }),
  place('zagreb-fine_dining-5', 'zagreb', 'fine_dining', 'Zinfandel\'s', 'Antuna Mihanovića 1, 10000 Zagreb', '에스플러네이드 호텔 안의 레스토랑. 미쉐린 가이드에 실려 있습니다.', 'Restaurant in the Esplanade hotel, listed in the MICHELIN Guide.'),
  place('zagreb-bakery-2', 'zagreb', 'bakery', 'Vincek', 'Ilica 18, 10000 Zagreb', '1977년부터 빈체크 가족이 운영하는 케이크·아이스크림 가게. 푸니쿨라 근처 일리차 거리에 있고 자그레브식 크렘슈니타가 대표입니다.', 'Cake and ice-cream shop run by the Vincek family since 1977, on Ilica near the funicular, known for its Zagreb-style kremšnita.'),
  place('zagreb-bakery-3', 'zagreb', 'bakery', 'Torte i to', 'Grahorova Ul. 5, 10000 Zagreb', '자그레브에 여러 곳이 있는 케이크 카페의 그라호로바 거리 지점. 치즈케이크가 대표입니다.', 'Grahorova Street branch of a Zagreb cake café chain best known for its cheesecake.'),
  place('zagreb-cafe-1', 'zagreb', 'cafe', 'Cogito Coffee', 'Varšavska Ulica 11, 10000 Zagreb', '꽃 광장 근처 바르샤브스카 거리 통로 입구의 스페셜티 커피 카페. 직접 볶은 블렌드와 싱글 오리진을 냅니다.', 'Specialty coffee bar at the entrance to a passage off Varšavska near Flower Square, serving its own roasted blends and single origins.'),
  place('zagreb-cafe-2', 'zagreb', 'cafe', 'Eli\'s Caffé', 'Ilica 63, 10000 Zagreb', '일리차 거리의 커피 로스터리 카페. 바리스타 니크 오로시가 운영하고 전 세계 커피 명소 600곳을 고른 책에 실렸습니다.', 'Roaster-café on Ilica run by barista Nik Orosi, included in a Phaidon guide to 600 of the world’s best places to drink coffee.'),
  place('zagreb-cafe-4', 'zagreb', 'cafe', 'Botaničar', 'Trg Marka Marulića 6, 10000 Zagreb', '식물원 근처의 카페 겸 바·작은 갤러리. 자그레브 로스터리 커피와 크로아티아 와인을 내고 책 행사·어쿠스틱 공연을 엽니다.', 'Café-bar and small gallery near the Botanical Garden, serving Zagreb-roasted coffee and Croatian wines, with book launches and acoustic gigs.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Botani%C4%8Dar%20Zagreb' }),

  // —— dubrovnik ——
  place('dubrovnik-fine_dining-1', 'dubrovnik', 'fine_dining', 'Nautika Restaurant', 'Brsalje 3, 20000 Dubrovnik', '필레 문 옆 성벽 아래 바다를 내려다보는 레스토랑. 저녁에만 열고 미쉐린 가이드에 실려 있습니다.', 'Restaurant beside the Pile Gate overlooking the sea below the walls, open for dinner only; listed in the MICHELIN Guide.'),
  place('dubrovnik-fine_dining-2', 'dubrovnik', 'fine_dining', 'Restaurant Kopun', 'Polj. R. Boškovića 7, 20000 Dubrovnik', '예수회 성당 앞 광장의 크로아티아 요리 식당. 거세 수탉(카폰) 요리가 대표이고 통째 속을 채운 카폰은 하루 전 주문해야 합니다. 1월 휴무.', 'Croatian restaurant on the square below the Jesuit church, known for capon dishes; the whole stuffed capon must be ordered a day ahead. Closed in January.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Restaurant%20Kopun%20Dubrovnik' }),
  place('dubrovnik-fine_dining-3', 'dubrovnik', 'fine_dining', 'Gradska Kavana Arsenal', 'Pred Dvorom 1, 20000 Dubrovnik', '렉터 궁전 옆 옛 조선소 건물의 카페 겸 레스토랑. 1895년부터 이어졌고 구항구가 보이는 테라스에서 생선·브루데트를 냅니다.', 'Café-restaurant in a former ship-repair arsenal next to the Rector’s Palace, dating from 1895, serving fish and brudet on a terrace over the old harbour.'),
  place('dubrovnik-fine_dining-4', 'dubrovnik', 'fine_dining', 'Fish Restaurant Proto', 'Široka ul. 1, 20000 Dubrovnik', '1886년 문을 연 구시가의 해산물 레스토랑. 숯불 문어·농어·새우 부자라를 내고 미쉐린 가이드에 실려 있습니다.', 'Old-town seafood restaurant founded in 1886, serving charcoal-grilled octopus, sea bass and prawns buzara; listed in the MICHELIN Guide.'),
  place('dubrovnik-bakery-1', 'dubrovnik', 'bakery', 'Klas Bakery', 'Ul. Iva Dulčića 12, 20000 Dubrovnik, Croatia', '4·6번 버스 정류장 근처의 동네 빵집. 부렉과 사과·체리 슈트루델을 팝니다.', 'Neighbourhood bakery near the line 4 and 6 bus stop, selling burek and apple and cherry strudel.'),
  place('dubrovnik-bakery-2', 'dubrovnik', 'bakery', 'Holy Burek', 'Ul. od Puča 22, 20000 Dubrovnik', '구시가 푸차 거리의 포장 전문 부렉 가게. 오픈 키친에서 송아지고기·치즈·시금치 부렉을 굽습니다.', 'Takeaway-only burek shop on Od Puča in the old town, baking veal, cheese and spinach burek in an open kitchen.'),
  place('dubrovnik-cafe-2', 'dubrovnik', 'cafe', 'Cogito Coffee Shop', 'Stajeva ul. 5, 20000 Dubrovnik', '해양 박물관 근처 아치 통로의 작은 스페셜티 커피 카페. 자그레브 로스터 코기토의 원두를 쓰고 바깥 돌길에 좌석이 있습니다.', 'Tiny specialty coffee bar in an arched passage near the Maritime Museum, using beans from Zagreb roaster Cogito, with seats out on the cobbles.'),

  // —— split ——
  place('split-fine_dining-1', 'split', 'fine_dining', 'Villa Spiza', 'Kružićeva 3, 21000 Split', '구시가 보산스카 거리 근처의 작은 비스트로. 달마티아 가정식을 매일 시장과 어획에 맞춰 바꿔 냅니다. 예약·카드 결제 안 됨, 일요일 휴무.', 'Tiny old-town bistro off Bosanska Street, cooking Dalmatian dishes that change daily with the market and the catch; no reservations or cards, closed Sundays.'),
  place('split-fine_dining-2', 'split', 'fine_dining', 'Konoba Fetivi', 'Tomica Stine 4, 21000 Split', '바로슈 지구의 해산물·지중해 요리 코노바. 미쉐린 가이드에 실려 있습니다.', 'Konoba in the Varoš quarter serving seafood and Mediterranean dishes, listed in the MICHELIN Guide.'),
  place('split-fine_dining-3', 'split', 'fine_dining', 'Portofino', 'Poljana Grgura Ninskog 7, 21000 Split', '디오클레티아누스 궁전 안 작은 광장의 레스토랑. 스테이크·파스타·해산물을 냅니다.', 'Restaurant on a small piazza inside Diocletian’s Palace serving steak, pasta and seafood.'),
  place('split-bakery-1', 'split', 'bakery', 'Kruščić', 'Obrov 6, 21000 Split', '구시가 생선 시장 뒤의 장인 빵집. 바게트·사워도우와 비스카 포가차를 굽고 오후 2시에 닫으며 일요일은 쉽니다.', 'Artisan bakery behind the fish market in the old town, baking baguettes, sourdough and Viška pogača; closes at 2 pm and on Sundays.'),
  place('split-bakery-4', 'split', 'bakery', 'ST Burek', 'Domaldova ul. 13, 21000 Split', '도말도바 거리의 오래된 부렉 전문점. 치즈·고기·시금치·사과 부렉과 커피를 냅니다.', 'Long-running burek shop on Domaldova Street with cheese, meat, spinach and apple burek, plus coffee.', { image: '/places/split-bakery-4.jpg' }),
  place('split-bakery-5', 'split', 'bakery', 'Cookie Lab', 'Put Firula 1, 21000 Split', '바치비체 해변 근처의 쿠키·케이크 가게 겸 카페.', 'Cookie and cake shop-café near Bačvice beach.'),
  place('split-cafe-2', 'split', 'cafe', 'D16 Coffee', 'Dominisova ul. 16, 21000 Split', '디오클레티아누스 궁전 안 골목의 스페셜티 커피 카페. 직접 볶은 원두로 V60·콜드브루를 내고 작은 뒤뜰 테라스가 있습니다.', 'Specialty coffee bar in a lane inside Diocletian’s Palace, roasting its own beans for V60 and cold brew, with a small back terrace.'),

  // —— zadar ——
  place('zadar-fine_dining-1', 'zadar', 'fine_dining', 'Pet Bunara', 'Stratico ul. 1, 23000 Zadar', '구시가 다섯 우물 광장 근처 돌집의 레스토랑. 유리 바닥 아래로 옛 성벽이 보이고 달마티아 요리를 현대적으로 냅니다.', 'Restaurant in an old stone building near Five Wells Square, with a glass floor over the old city walls and a modern take on Dalmatian cooking.'),
  place('zadar-fine_dining-2', 'zadar', 'fine_dining', 'Restaurant Kornat', 'Liburnska obala 6, 23000 Zadar', '여객항 근처 해안가의 지중해 요리 레스토랑. 오징어 먹물 리소토·아귀 요리가 대표이고 테라스가 있습니다.', 'Mediterranean restaurant on the seafront near the ferry port, known for black risotto and monkfish, with a terrace.'),
  place('zadar-fine_dining-3', 'zadar', 'fine_dining', 'Restaurant Niko', 'Obala kneza Domagoja 9, 23000 Zadar', '푼타미카 반도 바닷가의 해산물 레스토랑. 1963년부터 영업했고 장작불 생선구이와 수조의 랍스터를 냅니다.', 'Seafood restaurant by the sea on the Puntamika peninsula, open since 1963, grilling fish over wood and serving lobster from its own tank.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Restaurant%20Niko%20Zadar&query_place_id=ChIJvYJVBxDxYUcRL9kqoQaYpus' }),
  place('zadar-bakery-1', 'zadar', 'bakery', 'Pekara Dalmatinka', 'Ul. Špire Brusine 16, 23000 Zadar, Croatia', '구시가의 빵집 겸 패스트푸드점. 부렉과 치즈 피타가 인기이고 밤 10시까지 엽니다.', 'Old-town bakery and snack shop known for burek and cheese pita, open until 10 pm.'),
  place('zadar-cafe-1', 'zadar', 'cafe', 'Coffee & Cake', 'Braće Vranjanina 14, 23000 Zadar, Croatia', '2016년 문을 연 카페. 직접 구운 케이크와 페이스트리를 내고 글루텐프리·비건 메뉴도 있습니다.', 'Café open since 2016 with home-baked cakes and pastries, including gluten-free and vegan options.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Coffee%20%26%20Cake%20Zadar&query_place_id=ChIJuZbNZG76YUcROuhvs0-azhQ' }),

  // —— rovinj ——
  place('rovinj-fine_dining-1', 'rovinj', 'fine_dining', 'Monte', 'Montalbano 75, 52210 Rovinj', '구시가 언덕 성 에우페미아 성당 아래의 레스토랑. 저녁에만 엽니다. 미쉐린 1스타.', 'Restaurant below St Euphemia’s church at the top of the old town, open for dinner only. One MICHELIN star.', { michelin: 'star1' }),
  place('rovinj-fine_dining-2', 'rovinj', 'fine_dining', 'La Puntulina', 'Ul. Sv. Križa 38, 52210 Rovinj', '구시가 바닷가 바위 위의 해산물 레스토랑. 2004년부터 펠리체르 가족이 운영하고 말바지야 와인이 많습니다.', 'Seafood restaurant on the rocks at the edge of the old town, run by the Pellizzer family since 2004, with a big Malvazija list.'),
  place('rovinj-fine_dining-3', 'rovinj', 'fine_dining', 'Kantinon Tavern', 'Obala Alda Rismonda 18, 52210 Rovinj', '항구 끝 옛 와인 저장고의 이스트라 요리 식당. 지역 해산물과 플류칸치 파스타를 냅니다.', 'Istrian restaurant in a former wine cellar at the end of the harbour, serving local seafood and pljukanci pasta.'),
  place('rovinj-cafe-1', 'rovinj', 'cafe', 'Augusto', 'Ulica Ricarda Daveggia 7, 52210 Rovinj', '로빈의 스페셜티 커피숍. 플랫화이트와 핸드드립이 인기입니다.', 'Specialty coffee shop in Rovinj, known for flat whites and pour-overs.'),
  place('rovinj-cafe-2', 'rovinj', 'cafe', 'TUNI GALLERY - specialty coffee shop', 'Ul. Joakima Rakovca 46, 52210 Rovinj', '스페셜티 커피 카페 겸 갤러리. 주인이 만든 도자기를 전시하고 니트로 콜드브루·콜드드립을 냅니다.', 'Specialty coffee café and gallery showing the owner’s handmade ceramics, serving nitro cold brew and cold drip.'),
  place('rovinj-cafe-4', 'rovinj', 'cafe', 'Cinema', 'Trg brodogradilišta, 52210 Rovinj', '조선소 광장의 카페 바. 아침 메뉴와 젤라토·크루아상·와플을 냅니다.', 'Café-bar on Shipyard Square serving breakfast, gelato, croissants and waffles.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Cinema%20Rovinj&query_place_id=ChIJC5pgOkLBfEcRPRZga3TYbwE' }),
  place('rovinj-cafe-5', 'rovinj', 'cafe', 'Viecia Batana cafe', 'Trg Maršala Tita, 52210 Rovinj', '티토 광장 항구 쪽의 카페 바. 햇볕 드는 테라스에서 커피와 크렘피타 같은 케이크를 내고 현금만 받는다는 후기가 많습니다.', 'Café-bar on the harbour side of Tito Square with a sunny terrace, coffee and cakes such as kremšnita; reviewers report it is cash only.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Viecia%20Batana%20Rovinj' }),

  // —— hvar ——
  place('hvar-fine_dining-1', 'hvar', 'fine_dining', 'Mediterraneo Dine & Wine', 'Braće Bibić 15, 21450 Hvar', '구시가 꽃 덩굴 안뜰의 레스토랑. 생선 요리 중심에 60일 숙성 립아이도 있고 크로아티아 와인이 많습니다. 미쉐린 가이드에 실려 있습니다.', 'Restaurant in a flower-draped courtyard in the old town, centred on fish with a 60-day-aged ribeye and plenty of Croatian wine; listed in the MICHELIN Guide.'),
  place('hvar-fine_dining-2', 'hvar', 'fine_dining', 'Konoba Menego', 'Ulica kroz Grodu 26, 21450 Hvar', '구시가 골목의 달마티아식 코노바. 옛 사진과 소품으로 꾸몄고 파그 치즈·프르슈트와 자기 포도밭 와인을 냅니다. 4~11월 영업.', 'Dalmatian konoba in an old-town lane decorated with old photos and artefacts, serving Pag cheese, pršut and wine from the owners’ vineyard; open April to November.'),
  place('hvar-fine_dining-3', 'hvar', 'fine_dining', 'Dalmatino', 'Ul. Sveti Marak 1, 21450 Hvar', '광장 근처 돌길의 해산물·스테이크 레스토랑. 문어 카르파초·새우 리소토·샤토브리앙을 냅니다. 4~10월 영업.', 'Seafood and steak restaurant on a stone lane near the main square, serving octopus carpaccio, shrimp risotto and châteaubriand; open April to October.'),
  place('hvar-bakery-1', 'hvar', 'bakery', 'Nonica Caffe Bar', 'Kroz Burak 23, 21450 Hvar, Croatia', '부라크 골목의 작은 제과점 겸 카페. 올리브유와 향신료로 만든 흐바르 전통 과자 포르스키 콜로치가 대표이고 관광철에만 엽니다.', 'Small pastry shop and café in a Burak alley, known for the olive-oil-and-spice Hvar biscuit forski koloč; open in the tourist season only.'),
  place('hvar-bakery-2', 'hvar', 'bakery', 'Pastry Shop Sweets', 'Janka Zazjala 33, 21450 Hvar', '구시가의 파티스리. 레몬 타르트·라벤더 치즈케이크·무화과 케이크와 크림 파프레냐크를 냅니다.', 'Old-town pâtisserie with lemon tart, lavender cheesecake, fig cake and a creamy take on paprenjak biscuits.'),
  place('hvar-cafe-2', 'hvar', 'cafe', 'kava37', 'Kroz Burak 37, 21450 Hvar', '리바 옆 골목의 스페셜티 커피 카페. 2018년 시작한 흐바르 커피 브랜드의 첫 가게로 V60·콜드브루를 내고 원두도 팝니다.', 'Specialty coffee bar in a lane off the Riva, the first shop of a Hvar coffee brand founded in 2018, serving V60 and cold brew and selling its own beans.'),
  place('hvar-cafe-3', 'hvar', 'cafe', 'Coffee Snob - Specialty Coffee', 'Dr. Mate Miličića 13, 21450 Hvar', '구시가 골목의 스페셜티 커피 카페. 핸드드립·에스프레소를 내고 테라스가 있습니다.', 'Specialty coffee café in an old-town lane serving pour-over and espresso, with a terrace.'),
  place('hvar-cafe-4', 'hvar', 'cafe', 'Oasis Specialty Coffee and Juice Bar', 'Trg svetog Stjepana 18, 21450 Hvar', '성 스테판 광장(퍄차)의 스페셜티 커피·주스 바. 피스타치오 크루아상·아이스 말차 라테가 있고 반려동물 동반이 됩니다.', 'Specialty coffee and juice bar on St Stephen’s Square (Pjaca) with pistachio croissants and iced matcha; pet-friendly.'),

  // —— trogir ——
  place('trogir-fine_dining-1', 'trogir', 'fine_dining', 'Il Ponte', 'Kardinala Alojza Stepinca 15a, 21220 Trogir', '구시가 맞은편 치오보섬 쪽 다리 옆의 컨템퍼러리 레스토랑. 미쉐린 가이드 선정.', 'Contemporary restaurant by the bridge to Čiovo, across from the old town. In the MICHELIN Guide.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Restoran%20il%20Ponte%20Trogir&query_place_id=ChIJa3NWFxdrNRMRNBj6UmXsY58' }),
  place('trogir-fine_dining-2', 'trogir', 'fine_dining', 'Konoba Škrapa', 'Ul. Hrvatskih mučenika 13, 21220 Trogir', '구시가의 달마티아 요리 식당.', 'Dalmatian restaurant in the old town.'),
  place('trogir-bakery-1', 'trogir', 'bakery', 'Balina Trogir', 'Šubićeva ul. 18, 21220 Trogir', '달마티아 튀김 과자 프리툴레 가게.', 'Shop for fritule, Dalmatian fried doughnuts.'),
  place('trogir-cafe-1', 'trogir', 'cafe', 'CHI Specialty Coffee Roasters', 'Budislavićeva ul. 3A, 21220 Trogir', '구시가의 스페셜티 커피 로스터리.', 'Speciality coffee roaster in the old town.'),
  place('trogir-cafe-2', 'trogir', 'cafe', 'Cafe Smokvica', 'Radovanov trg 9, 21220 Trogir', '구시가 라도반 광장의 카페.', 'Café on Radovan Square in the old town.'),

  // —— plitvice ——
  place('plitvice-fine_dining-1', 'plitvice', 'fine_dining', 'Restaurant Petar', 'Rastovača 4, 53231 Plitvička Jezera', '국립공원 1번 입구 근처 라스토바차 마을의 식당.', 'Restaurant in Rastovača village near Entrance 1.'),
  place('plitvice-fine_dining-2', 'plitvice', 'fine_dining', 'Degenija', 'Selište Drežničko bb, 47245 Rakovica', '공원 북쪽 국도변의 크로아티아 요리 식당.', 'Croatian restaurant on the main road north of the park.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Degenija%20Restaurant&query_place_id=ChIJlx4PUhVXYUcRL1OQQNuxwVE' }),

  // —— pula: restaurants, bakeries and cafés (2026-11-04) ——
  place('pula-fine_dining-1', 'pula', 'fine_dining', 'Ribarska Koliba', 'Verudela 3, 52100 Pula', '베루델라 반도 바닷가의 해산물 레스토랑. 미쉐린 가이드 선정.', 'Seafood restaurant by the sea on the Verudela peninsula. In the MICHELIN Guide.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Ribarska%20Koliba%20restaurant%20Pula&query_place_id=ChIJ8SZgxlzTfEcRkhAr1ZDBAtE' }),
  place('pula-fine_dining-2', 'pula', 'fine_dining', 'Batelina', 'Čimulje 25, 52203 Banjole', '풀라 남쪽 반욜레 마을의 해산물 식당. 미쉐린 가이드 선정.', 'Seafood restaurant in Banjole village south of Pula. In the MICHELIN Guide.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Batelina%20Banjole' }),
  place('pula-fine_dining-3', 'pula', 'fine_dining', 'Konoba Boccaporta', 'Dolinka 18, 52100 Pula', '시내의 콘오바(전통 식당).', 'Konoba (traditional tavern) in the town.'),
  place('pula-fine_dining-4', 'pula', 'fine_dining', 'Kod Kadre', 'Ul. Nikole Tesle 50A, 52100 Pula', '시내의 식당.', 'Restaurant in the town.'),
  place('pula-bakery-1', 'pula', 'bakery', 'Bakery Istra', 'Rovinjska ul. 13, 52100 Pula', '시내의 빵집.', 'Bakery in the town.'),
  place('pula-cafe-1', 'pula', 'cafe', 'Kavana Lattiera', 'Ul. Alda Negrija 37, 52100 Pula', '시내의 카페.', 'Café in the town.'),
  place('pula-cafe-2', 'pula', 'cafe', 'La Resistance', 'Emova ul. 1, 52100 Pula', '시내의 커피숍.', 'Coffee shop in the town.'),

  // —— porec: restaurants, bakeries and cafés (2026-11-04) ——
  place('porec-fine_dining-1', 'porec', 'fine_dining', 'Harry’s Piccolo Poreč', 'Pical 2, 52440 Poreč', '구시가 북쪽 해변의 컨템퍼러리 레스토랑. 미쉐린 1스타.', 'Contemporary restaurant on the beach north of the old town. One Michelin star.', { michelin: 'star1' }),
  place('porec-fine_dining-2', 'porec', 'fine_dining', 'JAZ by Ana Roš', 'Obala Maršala Tita 24, 52440 Poreč', '슬로베니아 셰프 아나 로시의 지중해 요리 레스토랑. 미쉐린 가이드 선정.', 'Mediterranean restaurant by Slovenian chef Ana Roš. In the MICHELIN Guide.'),
  place('porec-fine_dining-3', 'porec', 'fine_dining', 'Spinnaker', 'Obala Maršala Tita 15, 52440 Poreč', '항구 앞의 해산물 레스토랑. 미쉐린 가이드 선정.', 'Seafood restaurant on the harbour front. In the MICHELIN Guide.'),
  place('porec-fine_dining-4', 'porec', 'fine_dining', 'Konoba aba', 'Ul. Matka Vlačića 2, 52440 Poreč', '구시가의 콘오바.', 'Konoba in the old town.'),
  place('porec-bakery-1', 'porec', 'bakery', 'MOREA bakery and brunch', 'Ul. Pietra Kandlera 3, 52440 Poreč', '구시가의 빵집 겸 브런치 카페.', 'Bakery and brunch café in the old town.'),
  place('porec-bakery-2', 'porec', 'bakery', 'Bread Point', 'Ul. Bože Milanovića 24, 52440 Poreč', '시내의 빵집.', 'Bakery in the town.'),
  place('porec-cafe-1', 'porec', 'cafe', 'Yesterday Caffe Bar', 'Park Olge Ban 2, 52440 Poreč', '공원 옆 카페.', 'Café by the park.'),
  place('porec-cafe-2', 'porec', 'cafe', 'Cafe Legend of M', 'Ul. Istarskog razvoda 7, 52440 Poreč', '시내의 카페.', 'Café in the town.'),

  // —— sibenik: restaurants, bakeries and cafés (2026-11-04) ——
  place('sibenik-fine_dining-1', 'sibenik', 'fine_dining', 'Pelegrini', 'Jurja Dalmatinca 1, 22000 Šibenik', '대성당 앞의 모던 요리 레스토랑. 미쉐린 1스타. 지금은 구글지도에 임시 휴업으로 나오니(겨울 휴업일 수 있음) 가기 전에 확인하세요.', 'Modern restaurant facing the cathedral. One Michelin star. Google Maps currently shows it as temporarily closed (possibly a winter break), so check before you go.', { michelin: 'star1' }),
  place('sibenik-fine_dining-2', 'sibenik', 'fine_dining', 'Restoran Pjat', 'Trg Pavla Šubića I 3, 22000 Šibenik', '구시가 광장의 식당.', 'Restaurant on an old-town square.'),
  place('sibenik-fine_dining-3', 'sibenik', 'fine_dining', 'Konoba Marenda', 'Ul. Nove crkve 9, 22000 Šibenik', '구시가의 콘오바.', 'Konoba in the old town.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Konoba%20Marenda%20%C5%A0ibenik&query_place_id=ChIJNbk9RHwvNRMR4xw36MKRTEo' }),
  place('sibenik-cafe-1', 'sibenik', 'cafe', 'Faust Caffe', 'Obala prvoboraca 30, 22000 Šibenik', '해안길의 카페.', 'Café on the waterfront.'),
  place('sibenik-cafe-2', 'sibenik', 'cafe', 'Moderato Coffee & Cakes', 'Ul. Stjepana Radića 1, 22000 Šibenik', '커피와 케이크를 내는 카페.', 'Café for coffee and cakes.'),

  // —— korcula: restaurants, bakeries and cafés (2026-11-04) ——
  place('korcula-fine_dining-1', 'korcula', 'fine_dining', 'LD Restaurant', 'Don Pavla Poše 1-6, 20260 Korčula', '성벽 위 테라스의 모던 요리 레스토랑. 미쉐린 1스타. 지금은 구글지도에 임시 휴업으로 나오니(겨울 휴업일 수 있음) 가기 전에 확인하세요.', 'Modern restaurant on a terrace atop the walls. One Michelin star. Google Maps currently shows it as temporarily closed (possibly a winter break), so check before you go.', { michelin: 'star1' }),
  place('korcula-fine_dining-2', 'korcula', 'fine_dining', 'Filippi', 'Šetalište Petra Kanavelića, 20260 Korčula', '구시가 성벽 산책로의 지중해 요리 레스토랑. 미쉐린 가이드 선정.', 'Mediterranean restaurant on the old-town wall promenade. In the MICHELIN Guide.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Filippi%20Kor%C4%8Dula' }),
  place('korcula-fine_dining-3', 'korcula', 'fine_dining', 'Konoba Mate', 'Pupnat 28, 20260 Pupnat', '섬 안쪽 푸프나트 마을의 시골 요리 콘오바. 미쉐린 빕 구르망. 지금은 구글지도에 임시 휴업으로 나오니(겨울 휴업일 수 있음) 가기 전에 확인하세요.', 'Country-cooking konoba in the inland village of Pupnat. Michelin Bib Gourmand. Google Maps currently shows it as temporarily closed (possibly a winter break), so check before you go.', { michelin: 'bib' }),
  place('korcula-bakery-1', 'korcula', 'bakery', 'Cukarin', 'Ul. Hrvatske Bratske Zajednice, 20260 Korčula', '코르출라 전통 과자 쿠카린을 파는 과자점.', 'Sweet shop selling cukarin, Korčula’s traditional biscuits.'),
  place('korcula-cafe-1', 'korcula', 'cafe', 'Modro specialty coffee', 'Ul. Hrvatske Bratske Zajednice 82, 20260 Korčula', '스페셜티 커피숍.', 'Speciality coffee shop.'),
  place('korcula-cafe-2', 'korcula', 'cafe', 'Cafe Gallery', 'Prolaz Tri Sulara 6, 20260 Korčula', '구시가의 카페.', 'Café in the old town.'),

  // —— zagreb: restaurants, bakeries and cafés (2026-11-22) ——
  place('zagreb-fine_dining-6', 'zagreb', 'fine_dining', 'Beštija', 'Masarykova ul. 11/1, 10000 Zagreb', '아랫마을의 비스트로. 미쉐린 빕 구르망.', 'Bistro in the Lower Town. MICHELIN Bib Gourmand.', { michelin: 'bib' }),

  // —— dubrovnik: restaurants, bakeries and cafés (2026-11-22) ——
  place('dubrovnik-fine_dining-5', 'dubrovnik', 'fine_dining', 'Restaurant 360', 'Ul. Svetog Dominika 2, 20000 Dubrovnik', '옛 항구 위 성벽 안의 레스토랑. 미쉐린 1스타.', 'Restaurant set into the walls above the Old Port. One MICHELIN star.', { michelin: 'star1' }),

  // —— split: restaurants, bakeries and cafés (2026-11-22) ——
  place('split-fine_dining-4', 'split', 'fine_dining', 'Krug', 'Trumbićeva obala 17, 21000 Split', '리바 해안의 창작 요리 레스토랑. 미쉐린 1스타.', 'Creative restaurant on the Riva. One MICHELIN star.', { michelin: 'star1' }),
  place('split-fine_dining-5', 'split', 'fine_dining', 'K.užina', 'Ul. Kraj Svete Marije 1, 21000 Split', '지중해·달마티아 요리 레스토랑. 미쉐린 빕 구르망.', 'Mediterranean and Dalmatian restaurant. MICHELIN Bib Gourmand.', { michelin: 'bib' }),

  // —— zadar: restaurants, bakeries and cafés (2026-11-22) ——
  place('zadar-fine_dining-4', 'zadar', 'fine_dining', 'Foša', 'Kralja Dmitra Zvonimira 2, 23000 Zadar', '구시가 포샤 항구 옆의 해산물 레스토랑으로 미쉐린 가이드에 실려 있습니다.', 'Seafood restaurant by the little Foša harbour, listed in the MICHELIN Guide.'),
  place('zadar-fine_dining-5', 'zadar', 'fine_dining', 'Maguro', 'Borelli ul. 10A, 23000 Zadar', '퓨전 요리 레스토랑으로 미쉐린 가이드에 실려 있습니다.', 'Fusion restaurant, listed in the MICHELIN Guide.'),

  // —— rovinj: restaurants, bakeries and cafés (2026-11-22) ——
  place('rovinj-fine_dining-4', 'rovinj', 'fine_dining', 'Agli Amici Rovinj', 'Šetalište Vijeća Europe 1-2, 52210 Rovinj', '이탈리아 컨템퍼러리 요리 레스토랑. 미쉐린 2스타.', 'Contemporary Italian restaurant. Two MICHELIN stars.', { michelin: 'star2' }),
  place('rovinj-fine_dining-5', 'rovinj', 'fine_dining', 'Cap Aureo', 'Smareglijeva ul. 1A, 52210 Rovinj', '창작 요리 레스토랑. 미쉐린 1스타.', 'Creative restaurant. One MICHELIN star.', { michelin: 'star1' }),

  // —— trogir: restaurants, bakeries and cafés (2026-11-22) ——
  place('trogir-fine_dining-3', 'trogir', 'fine_dining', 'Franka', 'Šubićeva ul. 30, 21220 Trogir', '지중해 요리 레스토랑으로 미쉐린 가이드에 실려 있습니다.', 'Mediterranean restaurant, listed in the MICHELIN Guide.'),
  place('trogir-fine_dining-4', 'trogir', 'fine_dining', 'Konoba TRS', 'Matije Gupca 14, 21220 Trogir', '구시가의 지중해 요리 코노바로 미쉐린 가이드에 실려 있습니다.', 'Old-town konoba with Mediterranean cooking, listed in the MICHELIN Guide.'),
  place('trogir-fine_dining-5', 'trogir', 'fine_dining', 'Restaurant Mare', 'Lučica 11, 21220 Trogir', '고기·해산물 모던 요리 레스토랑으로 미쉐린 가이드에 실려 있습니다.', 'Modern meat and seafood restaurant, listed in the MICHELIN Guide.'),

  // —— sibenik: restaurants, bakeries and cafés (2026-11-22) ——
  place('sibenik-fine_dining-4', 'sibenik', 'fine_dining', 'Konoba Centar Šibenik', 'Ul. kralja Tomislava 7C, 22000 Šibenik', '크로아티아 요리 코노바. 구글 지도 평점 4.8.', 'Croatian konoba. Rated 4.8 on Google Maps.'),
  place('sibenik-fine_dining-5', 'sibenik', 'fine_dining', 'Bava Dining & More', 'Zlarinski prolaz 1, 22000 Šibenik', '구시가의 비스트로. 구글 지도 평점 4.7.', 'Old-town bistro. Rated 4.7 on Google Maps.'),
  place('sibenik-bakery-1', 'sibenik', 'bakery', 'Dalma Bakery', 'Ul. Kralja Zvonimira 104, 22000 Šibenik', '동네 빵집. 구글 지도 평점 4.4.', 'Local bakery. Rated 4.4 on Google Maps.'),
  place('sibenik-bakery-2', 'sibenik', 'bakery', 'Dan i noć', 'Ul. Kralja Zvonimira 4, 22000 Šibenik', '동네 빵집. 구글 지도 평점 4.5.', 'Bakery. Rated 4.5 on Google Maps.'),

  // —— rovinj: restaurants, bakeries and cafés (2026-11-22) ——
  place('rovinj-bakery-1', 'rovinj', 'bakery', 'Figment Artisan Bakery', 'Ul. Marka Marulića 30, 52210 Rovinj', '수제 빵집. 구글 지도 평점 5.0.', 'Artisan bakery. Rated 5.0 on Google Maps.'),
  place('rovinj-bakery-2', 'rovinj', 'bakery', 'Pasticceria Breski', 'Ul. Ricarda Daveggie 3, 52210 Rovinj', '케이크·디저트 가게. 구글 지도 평점 4.8.', 'Cake and pastry shop. Rated 4.8 on Google Maps.'),
  place('rovinj-bakery-3', 'rovinj', 'bakery', 'Pekara Dan i noć', 'Ul. Giosue Carduccia 7, 52210 Rovinj', '동네 빵집. 구글 지도 평점 4.4.', 'Local bakery. Rated 4.4 on Google Maps.'),

  // —— dubrovnik: restaurants, bakeries and cafés (2026-11-22) ——
  place('dubrovnik-cafe-3', 'dubrovnik', 'cafe', 'Life According to KAWA', 'Hvarska ul. 2, 20000 Dubrovnik', '플로체 문 근처의 커피숍. 구글 지도 평점 4.8.', 'Coffee shop near the Ploče Gate. Rated 4.8 on Google Maps.'),
  place('dubrovnik-cafe-4', 'dubrovnik', 'cafe', 'GreenGo Specialty Coffee', 'Getaldićeva ul. 12, 20000 Dubrovnik', '스페셜티 커피·주스 가게. 구글 지도 평점 4.6.', 'Specialty coffee, juices and smoothies. Rated 4.6 on Google Maps.'),
  place('dubrovnik-cafe-5', 'dubrovnik', 'cafe', 'Caffe bar Libertina', 'Zlatarska ul. 3, 20000 Dubrovnik', '구시가 골목의 카페. 구글 지도 평점 4.6.', 'Café in an old-town lane. Rated 4.6 on Google Maps.'),
  place('dubrovnik-cafe-6', 'dubrovnik', 'cafe', 'Caffe on the Wall (Sv. Petar)', 'Poljana Mrtvo Zvono 7, 20000 Dubrovnik', '성벽 바깥 바위 위의 카페. 구글 지도 평점 4.3.', 'Café on the rocks outside the city walls. Rated 4.3 on Google Maps.'),

  // —— split: restaurants, bakeries and cafés (2026-11-22) ——
  place('split-cafe-3', 'split', 'cafe', 'Stow Coffee Roasters', 'Ul. Zrinsko Frankopanska 13, 21000 Split', '스페셜티 커피 로스터리. 구글 지도 평점 4.6.', 'Specialty coffee roastery. Rated 4.6 on Google Maps.'),
  place('split-cafe-4', 'split', 'cafe', 'kava²', 'Ul. Ante Starčevića 2/1, 21000 Split', '커피숍. 구글 지도 평점 4.8.', 'Coffee shop. Rated 4.8 on Google Maps.'),
  place('split-cafe-5', 'split', 'cafe', 'Caffe Bar Koko', 'Ul. Zrinsko Frankopanska 7, 21000 Split', '카페. 구글 지도 평점 4.8.', 'Café. Rated 4.8 on Google Maps.'),

  // —— zadar: restaurants, bakeries and cafés (2026-11-22) ——
  place('zadar-cafe-2', 'zadar', 'cafe', 'D16 Specialty Coffee Zadar', 'Poljana Pape Aleksandra III 3, 23000 Zadar', '구시가의 스페셜티 커피숍. 구글 지도 평점 4.6.', 'Specialty coffee shop in the old town. Rated 4.6 on Google Maps.'),
  place('zadar-cafe-3', 'zadar', 'cafe', 'Caffe 72', 'Poljana Pavla Pavlovića, 23000 Zadar', '구시가의 카페. 구글 지도 평점 4.8.', 'Old-town café. Rated 4.8 on Google Maps.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Caffe%2072%20Zadar' }),
  place('zadar-cafe-4', 'zadar', 'cafe', 'Caffe Bar Doma', 'Varoška ul. 5, 23000 Zadar', '구시가 골목의 카페. 구글 지도 평점 4.8.', 'Café in an old-town lane. Rated 4.8 on Google Maps.'),
  place('zadar-cafe-5', 'zadar', 'cafe', 'GOF', 'Ul. Prokonzula Grgura 1, 23000 Zadar', '작은 카페. 구글 지도 평점 5.0.', 'Small café. Rated 5.0 on Google Maps.'),

  // —— varazdin: restaurants, bakeries and cafés (2026-11-29) ——
  place('varazdin-fine_dining-1', 'varazdin', 'fine_dining', 'Bedem', 'Ul. Vladimira Nazora 9, Varaždin, Croatia', '크로아티아 요리 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.6(리뷰 1887개).', 'Croatian restaurant. Listed in the MICHELIN Guide. Rated 4.6 on Google Maps (1887 reviews).'),
  place('varazdin-fine_dining-2', 'varazdin', 'fine_dining', 'Zlatne Gorice', 'Ul. Banjščina 104, Varaždin Breg, Croatia', '바라주딘브레그에 있는 지역 요리 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.8(리뷰 1441개).', 'Regional cooking restaurant in Varaždin Breg. Listed in the MICHELIN Guide. Rated 4.8 on Google Maps (1441 reviews).'),
  place('varazdin-fine_dining-3', 'varazdin', 'fine_dining', 'Restoran Santa Maria', 'Optujski odvojak 12, Varaždin, Croatia', '레스토랑. 구글 지도 평점 4.6(리뷰 4633개).', 'Restaurant. Rated 4.6 on Google Maps (4633 reviews).'),
  place('varazdin-fine_dining-4', 'varazdin', 'fine_dining', 'Verglec', 'Ul. Silvija Strahimira Kranjčevića 14, Varaždin, Croatia', '크로아티아 요리 레스토랑. 구글 지도 평점 4.6(리뷰 2570개).', 'Croatian restaurant. Rated 4.6 on Google Maps (2570 reviews).'),
  place('varazdin-fine_dining-5', 'varazdin', 'fine_dining', 'Restoran Nobel', 'Aleja kralja Zvonimira 1, Varaždin, Croatia', '레스토랑. 구글 지도 평점 4.6(리뷰 271개).', 'Restaurant. Rated 4.6 on Google Maps (271 reviews).'),
  place('varazdin-bakery-1', 'varazdin', 'bakery', 'Pekara Toni', 'Zagrebačka ul. 122, Varaždin, Croatia', '빵집. 구글 지도 평점 4.6(리뷰 398개).', 'Bakery. Rated 4.6 on Google Maps (398 reviews).'),
  place('varazdin-bakery-2', 'varazdin', 'bakery', 'Pekara Dan i noć', 'Zagrebačka ul. 37, Varaždin, Croatia', '빵집. 구글 지도 평점 4.6(리뷰 261개).', 'Bakery. Rated 4.6 on Google Maps (261 reviews).'),
  place('varazdin-bakery-3', 'varazdin', 'bakery', 'Pekara Moni', 'Ul. Braće Radić 183, Varaždin, Croatia', '빵집. 구글 지도 평점 4.6(리뷰 98개).', 'Bakery. Rated 4.6 on Google Maps (98 reviews).', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Pekara%20Moni%20Vara%C5%BEdin&query_place_id=ChIJuwkHJTRVb0cR0uvjZYksKQw' }),
  place('varazdin-bakery-4', 'varazdin', 'bakery', 'Pekara Edi & Lory bar', 'Ul. Miroslava Krleže 1-M, Varaždin, Croatia', '빵집. 구글 지도 평점 4.4(리뷰 379개).', 'Bakery. Rated 4.4 on Google Maps (379 reviews).'),
  place('varazdin-cafe-1', 'varazdin', 'cafe', 'Mcafe bar', 'Ul. Ivana Mikaca 2a, Varaždin, Croatia', '카페. 구글 지도 평점 4.7(리뷰 537개).', 'Café. Rated 4.7 on Google Maps (537 reviews).'),
  place('varazdin-cafe-2', 'varazdin', 'cafe', 'INN caffe', 'Varteksova ul. 2, Varaždin, Croatia', '카페. 구글 지도 평점 4.7(리뷰 83개).', 'Café. Rated 4.7 on Google Maps (83 reviews).'),
  place('varazdin-cafe-3', 'varazdin', 'cafe', 'Rock Art Cafe', 'Optujska ul. 171, Varaždin, Croatia', '카페. 구글 지도 평점 4.5(리뷰 499개).', 'Café. Rated 4.5 on Google Maps (499 reviews).'),
  place('varazdin-cafe-4', 'varazdin', 'cafe', 'Caffe Bar Aura', 'Ul. Hrvatskih branitelja 11, Varaždin, Croatia', '카페. 구글 지도 평점 4.3(리뷰 614개).', 'Café. Rated 4.3 on Google Maps (614 reviews).'),

  // —— samobor: restaurants, bakeries and cafés (2026-11-29) ——
  place('samobor-fine_dining-1', 'samobor', 'fine_dining', 'Cantilly Garden', 'Ul. Stanka Vraza 1, Samobor, Croatia', '현대 요리 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.8(리뷰 316개).', 'Modern cuisine restaurant. Listed in the MICHELIN Guide. Rated 4.8 on Google Maps (316 reviews).'),
  place('samobor-fine_dining-2', 'samobor', 'fine_dining', 'Restaurant Gabrek 1929', 'Starogradska ul. 46, Samobor, Croatia', '크로아티아 요리 레스토랑. 구글 지도 평점 4.8(리뷰 7392개).', 'Croatian restaurant. Rated 4.8 on Google Maps (7392 reviews).'),
  place('samobor-fine_dining-3', 'samobor', 'fine_dining', 'Bistro Nino', 'Svetonedeljska ul. 6, Samobor, Croatia', '비스트로. 구글 지도 평점 4.7(리뷰 1492개).', 'Bistro. Rated 4.7 on Google Maps (1492 reviews).'),
  place('samobor-fine_dining-4', 'samobor', 'fine_dining', 'Restoran Zlatna Kapljica', 'Ul. Milana Reizera 23, Samobor, Croatia', '레스토랑. 구글 지도 평점 4.7(리뷰 766개).', 'Restaurant. Rated 4.7 on Google Maps (766 reviews).'),
  place('samobor-fine_dining-5', 'samobor', 'fine_dining', 'Restoran Zeleni Papar', 'Ul. Ante Starčevića 17, Samobor, Croatia', '레스토랑. 구글 지도 평점 4.6(리뷰 476개).', 'Restaurant. Rated 4.6 on Google Maps (476 reviews).'),
  place('samobor-bakery-1', 'samobor', 'bakery', 'U prolazu', 'Trg kralja Tomislava 5, Samobor, Croatia', '크렘슈니타(커스터드 크림 케이크) 과자점. 구글 지도 평점 4.4(리뷰 6577개).', 'Kremšnita (custard slice) pastry shop. Rated 4.4 on Google Maps (6577 reviews).'),
  place('samobor-bakery-2', 'samobor', 'bakery', 'Pekarnica Noć i Dan', 'Perkovčeva 89, Samobor, Croatia', '빵집. 구글 지도 평점 4.6(리뷰 351개).', 'Bakery. Rated 4.6 on Google Maps (351 reviews).'),
  place('samobor-bakery-3', 'samobor', 'bakery', 'LaSaDa Cakes & Caffe', 'Hrastinska cesta 45c, Samobor, Croatia', '케이크 가게. 구글 지도 평점 4.7(리뷰 154개).', 'Cake shop. Rated 4.7 on Google Maps (154 reviews).'),
  place('samobor-cafe-1', 'samobor', 'cafe', 'Havana bar', 'Trg kralja Tomislava 3, Samobor, Croatia', '카페. 구글 지도 평점 4.5(리뷰 1316개).', 'Café. Rated 4.5 on Google Maps (1316 reviews).'),
  place('samobor-cafe-2', 'samobor', 'cafe', 'Caffe Bar Gradna', 'Mlinska ul. 3, Samobor, Croatia', '카페. 구글 지도 평점 4.6(리뷰 898개).', 'Café. Rated 4.6 on Google Maps (898 reviews).'),
  place('samobor-cafe-3', 'samobor', 'cafe', 'Caffe bar Tom', 'Trg Matice Hrvatske 1, Samobor, Croatia', '카페. 구글 지도 평점 4.5(리뷰 760개).', 'Café. Rated 4.5 on Google Maps (760 reviews).'),
  place('samobor-cafe-4', 'samobor', 'cafe', 'Keef Bar', 'Ul. Grada Wirgesa 3, Samobor, Croatia', '카페. 구글 지도 평점 4.8(리뷰 336개).', 'Café. Rated 4.8 on Google Maps (336 reviews).'),

  // —— krapina: restaurants, bakeries and cafés (2026-11-29) ——
  place('krapina-fine_dining-1', 'krapina', 'fine_dining', 'Vuglec Breg', 'Škaričevo 151, Krapina, Croatia', '지역 요리 레스토랑. 미쉐린 빕 구르망. 구글 지도 평점 4.4(리뷰 1816개).', 'Regional cooking restaurant. MICHELIN Bib Gourmand. Rated 4.4 on Google Maps (1816 reviews).', { michelin: 'bib' }),
  place('krapina-fine_dining-2', 'krapina', 'fine_dining', 'Kramberger PUB & Restoran', 'Trg Ljudevita Gaja 1, Krapina, Croatia', '크로아티아 요리 레스토랑. 구글 지도 평점 4.6(리뷰 2295개).', 'Croatian restaurant. Rated 4.6 on Google Maps (2295 reviews).'),
  place('krapina-fine_dining-3', 'krapina', 'fine_dining', 'Bistro Pizzeria Picikato', 'Trg Ljudevita Gaja 15, Krapina, Croatia', '피자 식당. 구글 지도 평점 4.5(리뷰 1380개).', 'Pizza restaurant. Rated 4.5 on Google Maps (1380 reviews).'),
  place('krapina-fine_dining-4', 'krapina', 'fine_dining', 'Bistro Trica', 'K. Š. Đalskog 3, Krapina, Croatia', '비스트로. 구글 지도 평점 4.4(리뷰 221개).', 'Bistro. Rated 4.4 on Google Maps (221 reviews).'),
  place('krapina-cafe-1', 'krapina', 'cafe', 'Caffe bar Vinea', 'Ul. dr. Franje Tuđmana 2, Krapina, Croatia', '카페. 구글 지도 평점 4.5(리뷰 251개).', 'Café. Rated 4.5 on Google Maps (251 reviews).'),
  place('krapina-cafe-2', 'krapina', 'cafe', 'InCaffe', 'Ul. Frana Galovića 9, Krapina, Croatia', '카페. 구글 지도 평점 4.4(리뷰 466개).', 'Café. Rated 4.4 on Google Maps (466 reviews).'),
  place('krapina-cafe-3', 'krapina', 'cafe', 'Caffe bar Silver', 'Ul. Matije Gupca 6, Krapina, Croatia', '카페. 구글 지도 평점 4.4(리뷰 83개).', 'Café. Rated 4.4 on Google Maps (83 reviews).'),

  // —— karlovac: restaurants, bakeries and cafés (2026-11-29) ——
  place('karlovac-fine_dining-1', 'karlovac', 'fine_dining', 'Restoran Kalvarija', 'Vučjak 3, Karlovac, Croatia', '크로아티아 요리 레스토랑. 구글 지도 평점 4.8(리뷰 678개).', 'Croatian restaurant. Rated 4.8 on Google Maps (678 reviews).'),
  place('karlovac-fine_dining-2', 'karlovac', 'fine_dining', 'Bistro Špajza', 'Ul. Grgura Ninskog 4, Karlovac, Croatia', '비스트로. 구글 지도 평점 4.8(리뷰 450개).', 'Bistro. Rated 4.8 on Google Maps (450 reviews).'),
  place('karlovac-fine_dining-3', 'karlovac', 'fine_dining', 'Restoran Mandić', 'Jamadolska ul. 2A, Karlovac, Croatia', '레스토랑. 구글 지도 평점 4.7(리뷰 1844개).', 'Restaurant. Rated 4.7 on Google Maps (1844 reviews).'),
  place('karlovac-fine_dining-4', 'karlovac', 'fine_dining', 'Bistro Kastel', 'Zagrad-Gaj ul. 5, Karlovac, Croatia', '현대 요리 레스토랑. 구글 지도 평점 4.7(리뷰 3169개).', 'Modern cuisine restaurant. Rated 4.7 on Google Maps (3169 reviews).'),
  place('karlovac-fine_dining-5', 'karlovac', 'fine_dining', 'Restoran M90', 'Zagrebačka ul. 17b, Karlovac, Croatia', '크로아티아 요리 레스토랑. 구글 지도 평점 4.7(리뷰 1079개).', 'Croatian restaurant. Rated 4.7 on Google Maps (1079 reviews).'),
  place('karlovac-bakery-1', 'karlovac', 'bakery', 'Pekarnica Monika', 'Turanj 59, Karlovac, Croatia', '빵집. 구글 지도 평점 4.6(리뷰 1567개).', 'Bakery. Rated 4.6 on Google Maps (1567 reviews).'),
  place('karlovac-bakery-2', 'karlovac', 'bakery', 'Pekara Luščić', 'Senjska ul. 66, Karlovac, Croatia', '빵집. 구글 지도 평점 4.5(리뷰 274개).', 'Bakery. Rated 4.5 on Google Maps (274 reviews).'),
  place('karlovac-cafe-1', 'karlovac', 'cafe', 'Caffe bar KÖNIG', 'Šetalište dr. Franje Tuđmana 11, Karlovac, Croatia', '카페. 구글 지도 평점 4.8(리뷰 386개).', 'Café. Rated 4.8 on Google Maps (386 reviews).'),
  place('karlovac-cafe-2', 'karlovac', 'cafe', 'Caffe bar Gallery Karlovac', 'Rakovac ul. 8, Karlovac, Croatia', '카페. 구글 지도 평점 4.7(리뷰 243개).', 'Café. Rated 4.7 on Google Maps (243 reviews).'),
  place('karlovac-cafe-3', 'karlovac', 'cafe', 'Cafe MY CORNER', 'Trg Hrvatskih Branitelja 4, Karlovac, Croatia', '카페. 구글 지도 평점 4.6(리뷰 384개).', 'Café. Rated 4.6 on Google Maps (384 reviews).', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Cafe%20MY%20CORNER%20Karlovac&query_place_id=ChIJ7wTiFy08ZEcRb1rFzAyzw9w' }),
  place('karlovac-cafe-4', 'karlovac', 'cafe', 'River side Karlovac', 'Koransko šetalište 2, Karlovac, Croatia', '카페. 구글 지도 평점 4.5(리뷰 461개).', 'Café. Rated 4.5 on Google Maps (461 reviews).'),

  // —— rijeka: restaurants, bakeries and cafés (2026-11-29) ——
  place('rijeka-fine_dining-1', 'rijeka', 'fine_dining', 'Nebo', 'Opatijska ul. 9, Rijeka, Croatia', '현대 요리 레스토랑. 미쉐린 1스타. 구글 지도 평점 4.3(리뷰 228개).', 'Modern cuisine restaurant. One MICHELIN star. Rated 4.3 on Google Maps (228 reviews).', { michelin: 'star1', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Nebo%20Restaurant%20Rijeka%20Hilton' }),
  place('rijeka-fine_dining-2', 'rijeka', 'fine_dining', 'Konoba Tarsa', 'J. Kulfaneka, Strmica 10, Rijeka, Croatia', '코노바(크로아티아 전통 선술집 식당). 구글 지도 평점 4.7(리뷰 4158개).', 'Konoba (traditional Croatian tavern). Rated 4.7 on Google Maps (4158 reviews).'),
  place('rijeka-fine_dining-3', 'rijeka', 'fine_dining', 'Restaurant Capote y Ole', 'Verdijeva ul. 6, Rijeka, Croatia', '현대 스페인 요리 레스토랑. 구글 지도 평점 4.7(리뷰 1265개).', 'Contemporary Spanish restaurant. Rated 4.7 on Google Maps (1265 reviews).'),
  place('rijeka-fine_dining-4', 'rijeka', 'fine_dining', 'Konoba Fiume', 'Ul. Vatroslava Lisinskog 12, Rijeka, Croatia', '코노바(크로아티아 전통 선술집 식당). 구글 지도 평점 4.6(리뷰 2310개).', 'Konoba (traditional Croatian tavern). Rated 4.6 on Google Maps (2310 reviews).'),
  place('rijeka-fine_dining-5', 'rijeka', 'fine_dining', 'Konoba Ribica', 'Pulska ul. 30, Rijeka, Croatia', '해산물 레스토랑. 구글 지도 평점 4.6(리뷰 2431개).', 'Seafood restaurant. Rated 4.6 on Google Maps (2431 reviews).'),
  place('rijeka-bakery-1', 'rijeka', 'bakery', 'Vojak Bakery', 'Prilaz Vladimira Gortana 6, Rijeka, Croatia', '빵집. 구글 지도 평점 4.7(리뷰 513개).', 'Bakery. Rated 4.7 on Google Maps (513 reviews).'),
  place('rijeka-bakery-2', 'rijeka', 'bakery', 'Bakery Krimeja', 'Kumičićeva ul. 50, Rijeka, Croatia', '빵집. 구글 지도 평점 4.5(리뷰 411개).', 'Bakery. Rated 4.5 on Google Maps (411 reviews).'),
  place('rijeka-bakery-3', 'rijeka', 'bakery', 'Burek Kod Braće', 'Ul. Alda Colonnella 7, Rijeka, Croatia', '부렉(고기·치즈 파이) 빵집. 구글 지도 평점 4.5(리뷰 1169개).', 'Burek (filled pastry) bakery. Rated 4.5 on Google Maps (1169 reviews).'),
  place('rijeka-bakery-4', 'rijeka', 'bakery', 'Bakery Arena', 'Ul. Franje Čandeka 36E, Rijeka, Croatia', '빵집. 구글 지도 평점 4.4(리뷰 1000개).', 'Bakery. Rated 4.4 on Google Maps (1000 reviews).'),
  place('rijeka-cafe-1', 'rijeka', 'cafe', 'Marsecchia Coffee Shop', 'Ul. Šime Ljubića 4A, Rijeka, Croatia', '스페셜티 커피 바. 구글 지도 평점 4.9(리뷰 652개).', 'Specialty coffee bar. Rated 4.9 on Google Maps (652 reviews).'),
  place('rijeka-cafe-2', 'rijeka', 'cafe', 'Book caffe Dnevni boravak', 'Ciottina ul. 12a, Rijeka, Croatia', '카페. 구글 지도 평점 4.8(리뷰 1252개).', 'Café. Rated 4.8 on Google Maps (1252 reviews).'),
  place('rijeka-cafe-3', 'rijeka', 'cafe', 'Viva Caffe Do Brasil', 'Pionirska ul. 1, Rijeka, Croatia', '카페. 구글 지도 평점 4.8(리뷰 1234개).', 'Café. Rated 4.8 on Google Maps (1234 reviews).'),
  place('rijeka-cafe-4', 'rijeka', 'cafe', 'King\'s Cafe & Coffee Bar', 'Ul. Frana Kurelca 3A, Rijeka, Croatia', '카페. 구글 지도 평점 4.7(리뷰 722개).', 'Café. Rated 4.7 on Google Maps (722 reviews).'),
  place('rijeka-cafe-5', 'rijeka', 'cafe', 'Rica caffe-bar', 'Verdijeva ul. 3b, Rijeka, Croatia', '카페. 구글 지도 평점 4.6(리뷰 516개).', 'Café. Rated 4.6 on Google Maps (516 reviews).'),

  // —— opatija: restaurants, bakeries and cafés (2026-11-29) ——
  place('opatija-fine_dining-1', 'opatija', 'fine_dining', 'Stancija Kovačići', 'Rukavac 51, Opatija, Croatia', '루카바츠에 있는 지역 요리 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.8(리뷰 654개).', 'Regional cooking restaurant in Rukavac. Listed in the MICHELIN Guide. Rated 4.8 on Google Maps (654 reviews).'),
  place('opatija-fine_dining-2', 'opatija', 'fine_dining', 'Gallo Nero Villa Ariston', 'Ul. Maršala Tita 179, Opatija, Croatia', '지중해 요리 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.7(리뷰 336개).', 'Mediterranean restaurant. Listed in the MICHELIN Guide. Rated 4.7 on Google Maps (336 reviews).'),
  place('opatija-fine_dining-3', 'opatija', 'fine_dining', 'Valle Losca Tavern', 'Ul. Andrije Štangera 2, Opatija, Croatia', '코노바(크로아티아 전통 선술집 식당). 구글 지도 평점 4.8(리뷰 1247개).', 'Konoba (traditional Croatian tavern). Rated 4.8 on Google Maps (1247 reviews).'),
  place('opatija-fine_dining-4', 'opatija', 'fine_dining', 'Ružmarin', 'Veprinački put 2, Opatija, Croatia', '크로아티아 요리 레스토랑. 구글 지도 평점 4.7(리뷰 8768개).', 'Croatian restaurant. Rated 4.7 on Google Maps (8768 reviews).'),
  place('opatija-fine_dining-5', 'opatija', 'fine_dining', 'Ostaria Veranda', 'Obala Frana Supila 40, Opatija, Croatia', '해산물 레스토랑. 구글 지도 평점 4.7(리뷰 1856개).', 'Seafood restaurant. Rated 4.7 on Google Maps (1856 reviews).'),
  place('opatija-bakery-1', 'opatija', 'bakery', 'Kaokakao', 'Ul. Andrije Štangera 44, Opatija, Croatia', '과자점. 구글 지도 평점 4.8(리뷰 1634개).', 'Pastry shop. Rated 4.8 on Google Maps (1634 reviews).'),
  place('opatija-cafe-1', 'opatija', 'cafe', 'Caffe bar Vološćica', 'Obala Frana Supila 1, Opatija, Croatia', '카페. 구글 지도 평점 4.7(리뷰 783개).', 'Café. Rated 4.7 on Google Maps (783 reviews).'),
  place('opatija-cafe-2', 'opatija', 'cafe', 'Café Imperial', 'Ul. Maršala Tita 124/3, Opatija, Croatia', '카페. 구글 지도 평점 4.6(리뷰 724개).', 'Café. Rated 4.6 on Google Maps (724 reviews).'),
  place('opatija-cafe-3', 'opatija', 'cafe', 'Kavana Strauss', 'Ul. Maršala Tita 144-148, Opatija, Croatia', '옛 카바나(빈풍 카페). 구글 지도 평점 4.4(리뷰 1481개).', 'Traditional kavana (Viennese-style café). Rated 4.4 on Google Maps (1481 reviews).'),

  // —— krk: restaurants, bakeries and cafés (2026-11-29) ——
  place('krk-fine_dining-1', 'krk', 'fine_dining', 'Malo misto wine & dine', 'Ul. Josipa Jurja Strossmayera 3, Krk, Croatia', '와인 바 레스토랑. 구글 지도 평점 4.9(리뷰 867개).', 'Wine bar and restaurant. Rated 4.9 on Google Maps (867 reviews).'),
  place('krk-fine_dining-2', 'krk', 'fine_dining', 'Food & bar Altroke', 'Odvojak Stjepana Radića 4, Krk, Croatia', '레스토랑. 구글 지도 평점 4.9(리뷰 135개).', 'Restaurant. Rated 4.9 on Google Maps (135 reviews).'),
  place('krk-fine_dining-3', 'krk', 'fine_dining', 'Konoba Galija', 'Frankopanska 38, Krk, Croatia', '코노바(크로아티아 전통 선술집 식당). 구글 지도 평점 4.6(리뷰 3945개).', 'Konoba (traditional Croatian tavern). Rated 4.6 on Google Maps (3945 reviews).'),
  place('krk-fine_dining-4', 'krk', 'fine_dining', 'Konoba Da Nino', 'Vela Placa 6, Krk, Croatia', '코노바(크로아티아 전통 선술집 식당). 구글 지도 평점 4.5(리뷰 1285개).', 'Konoba (traditional Croatian tavern). Rated 4.5 on Google Maps (1285 reviews).'),
  place('krk-fine_dining-5', 'krk', 'fine_dining', 'Kantun', 'Ul. Josipa Jurja Strossmayera 38, Krk, Croatia', '피자 식당. 구글 지도 평점 4.5(리뷰 1423개).', 'Pizza restaurant. Rated 4.5 on Google Maps (1423 reviews).'),
  place('krk-bakery-1', 'krk', 'bakery', 'Pier bakery', 'Šetalište Svetog Bernardina 3, Krk, Croatia', '빵집. 구글 지도 평점 4.8(리뷰 124개).', 'Bakery. Rated 4.8 on Google Maps (124 reviews).'),
  place('krk-cafe-1', 'krk', 'cafe', 'Cafe Kula', 'Obala hrvatske mornarice 10, Krk, Croatia', '카페. 구글 지도 평점 4.3(리뷰 246개).', 'Café. Rated 4.3 on Google Maps (246 reviews).'),
  place('krk-cafe-2', 'krk', 'cafe', 'Casa del padrone', 'Šetalište Svetog Bernardina bb, Krk, Croatia', '카페. 구글 지도 평점 4.3(리뷰 2512개).', 'Café. Rated 4.3 on Google Maps (2512 reviews).'),

  // —— rab: restaurants, bakeries and cafés (2026-11-29) ——
  place('rab-fine_dining-1', 'rab', 'fine_dining', 'Capo Fronte', 'Ul. Dinka Dokule 2, Rab, Croatia', '비건 레스토랑. 구글 지도 평점 4.8(리뷰 452개).', 'Vegan restaurant. Rated 4.8 on Google Maps (452 reviews).'),
  place('rab-fine_dining-2', 'rab', 'fine_dining', 'Buža Café And Food', 'Srednja ul., Rab, Croatia', '레스토랑. 구글 지도 평점 4.8(리뷰 1524개).', 'Restaurant. Rated 4.8 on Google Maps (1524 reviews).'),
  place('rab-fine_dining-3', 'rab', 'fine_dining', 'Konoba Rab', 'Ul. kneza Branimira 3, Rab, Croatia', '코노바(크로아티아 전통 선술집 식당). 구글 지도 평점 4.7(리뷰 967개).', 'Konoba (traditional Croatian tavern). Rated 4.7 on Google Maps (967 reviews).'),
  place('rab-fine_dining-4', 'rab', 'fine_dining', 'Restaurant & Caffe Velum', 'Palit 71, Rab, Croatia', '크로아티아 요리 레스토랑. 구글 지도 평점 4.7(리뷰 1332개).', 'Croatian restaurant. Rated 4.7 on Google Maps (1332 reviews).'),
  place('rab-fine_dining-5', 'rab', 'fine_dining', 'Restaurant Santa Maria', 'Ul. Dinka Dokule 6, Rab, Croatia', '크로아티아 요리 레스토랑. 구글 지도 평점 4.5(리뷰 689개).', 'Croatian restaurant. Rated 4.5 on Google Maps (689 reviews).'),
  place('rab-bakery-1', 'rab', 'bakery', 'Kuća Rabske Torte', 'Ul. Stjepana Radića 5, Rab, Croatia', '라브 케이크(아몬드 케이크) 가게. 구글 지도 평점 4.7(리뷰 698개).', 'Rab cake (almond cake) shop. Rated 4.7 on Google Maps (698 reviews).'),
  place('rab-bakery-2', 'rab', 'bakery', 'Specijal', 'Srednja ul. 4, Rab, Croatia', '과자점. 구글 지도 평점 4.7(리뷰 140개).', 'Pastry shop. Rated 4.7 on Google Maps (140 reviews).'),
  place('rab-bakery-3', 'rab', 'bakery', 'Vilma Bakery', 'Banjol 162, Rab, Croatia', '빵집. 구글 지도 평점 4.7(리뷰 178개).', 'Bakery. Rated 4.7 on Google Maps (178 reviews).'),
  place('rab-cafe-1', 'rab', 'cafe', 'Felix Caffe Bar', 'Trg Sv. Kristofora, Rab, Croatia', '카페. 구글 지도 평점 4.6(리뷰 334개).', 'Café. Rated 4.6 on Google Maps (334 reviews).'),
  place('rab-cafe-2', 'rab', 'cafe', 'Caffee Bar Biser', 'Srednja ul. 21, Rab, Croatia', '카페. 구글 지도 평점 4.4(리뷰 682개).', 'Café. Rated 4.4 on Google Maps (682 reviews).'),

  // —— omis: restaurants, bakeries and cafés (2026-11-29) ——
  place('omis-fine_dining-1', 'omis', 'fine_dining', 'Coro Food&Bar', 'Put Ribnjaka 1, Omiš, Croatia', '레스토랑. 구글 지도 평점 4.9(리뷰 177개).', 'Restaurant. Rated 4.9 on Google Maps (177 reviews).'),
  place('omis-fine_dining-2', 'omis', 'fine_dining', 'Restaurant Old town', 'Ul. Matije Gubca 8, Omiš, Croatia', '레스토랑. 구글 지도 평점 4.8(리뷰 246개).', 'Restaurant. Rated 4.8 on Google Maps (246 reviews).'),
  place('omis-fine_dining-3', 'omis', 'fine_dining', 'Restoran Ultimo', 'Ul. Mile Gojsalića 1, Omiš, Croatia', '레스토랑. 구글 지도 평점 4.7(리뷰 1439개).', 'Restaurant. Rated 4.7 on Google Maps (1439 reviews).'),
  place('omis-fine_dining-4', 'omis', 'fine_dining', 'Gusarska Konoba', 'Trg kralja Tomislava 6, Omiš, Croatia', '코노바(크로아티아 전통 선술집 식당). 구글 지도 평점 4.7(리뷰 1394개).', 'Konoba (traditional Croatian tavern). Rated 4.7 on Google Maps (1394 reviews).'),
  place('omis-fine_dining-5', 'omis', 'fine_dining', 'Milo', 'Knezova Kačića 15, Omiš, Croatia', '레스토랑. 구글 지도 평점 4.6(리뷰 3580개).', 'Restaurant. Rated 4.6 on Google Maps (3580 reviews).'),
  place('omis-bakery-1', 'omis', 'bakery', 'Pekara Panis', 'Vukovarska ul., Omiš, Croatia', '빵집. 구글 지도 평점 4.4(리뷰 817개).', 'Bakery. Rated 4.4 on Google Maps (817 reviews).'),
  place('omis-bakery-2', 'omis', 'bakery', 'Prerada Pekara', 'Fošal ul. 19, Omiš, Croatia', '빵집. 구글 지도 평점 4.4(리뷰 213개).', 'Bakery. Rated 4.4 on Google Maps (213 reviews).'),
  place('omis-cafe-1', 'omis', 'cafe', 'L.I.X.', 'Ul. Ivana Katušića 5, Omiš, Croatia', '카페. 구글 지도 평점 4.9(리뷰 95개).', 'Café. Rated 4.9 on Google Maps (95 reviews).'),
  place('omis-cafe-2', 'omis', 'cafe', 'Bagulin bar', 'Trg Svetog Mihovila, Omiš, Croatia', '카페. 구글 지도 평점 4.6(리뷰 166개).', 'Café. Rated 4.6 on Google Maps (166 reviews).'),
  place('omis-cafe-3', 'omis', 'cafe', 'IN CAFFE', 'Cetinska cesta 32, Omiš, Croatia', '카페. 구글 지도 평점 4.5(리뷰 299개).', 'Café. Rated 4.5 on Google Maps (299 reviews).'),

  // —— makarska: restaurants, bakeries and cafés (2026-11-29) ——
  place('makarska-fine_dining-1', 'makarska', 'fine_dining', 'Castellum Wine and Restaurant', 'Obala kralja Tomislava 14, Makarska, Croatia', '지중해 요리 레스토랑. 구글 지도 평점 4.8(리뷰 1015개).', 'Mediterranean restaurant. Rated 4.8 on Google Maps (1015 reviews).'),
  place('makarska-fine_dining-2', 'makarska', 'fine_dining', 'Konoba Kala', 'Prvosvibanjska ul. 1, Makarska, Croatia', '코노바(크로아티아 전통 선술집 식당). 구글 지도 평점 4.8(리뷰 296개).', 'Konoba (traditional Croatian tavern). Rated 4.8 on Google Maps (296 reviews).'),
  place('makarska-fine_dining-3', 'makarska', 'fine_dining', 'Restaurant Maritimo', 'Put Cvitačke 2A, Makarska, Croatia', '지중해 요리 레스토랑. 구글 지도 평점 4.8(리뷰 479개).', 'Mediterranean restaurant. Rated 4.8 on Google Maps (479 reviews).', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Restaurant%20Maritimo%20Makarska&query_place_id=ChIJnXfVHmDvShMR5s_vw7e8r-k' }),
  place('makarska-fine_dining-4', 'makarska', 'fine_dining', 'Gastro Diva', 'Kalalarga 22, Makarska, Croatia', '지중해 요리 레스토랑. 구글 지도 평점 4.6(리뷰 2214개).', 'Mediterranean restaurant. Rated 4.6 on Google Maps (2214 reviews).'),
  place('makarska-fine_dining-5', 'makarska', 'fine_dining', 'Cvit Soli', 'Marineta ul. 2, Makarska, Croatia', '지중해 요리 레스토랑. 구글 지도 평점 4.6(리뷰 412개).', 'Mediterranean restaurant. Rated 4.6 on Google Maps (412 reviews).'),
  place('makarska-bakery-1', 'makarska', 'bakery', 'Pekara Vita', 'Vukovarska ul. 62, Makarska, Croatia', '빵집. 구글 지도 평점 4.5(리뷰 1217개).', 'Bakery. Rated 4.5 on Google Maps (1217 reviews).'),
  place('makarska-bakery-2', 'makarska', 'bakery', 'Slastičarnica Romana', 'Ul. Ante Starčevića 23, Makarska, Croatia', '과자점. 구글 지도 평점 4.4(리뷰 113개).', 'Pastry shop. Rated 4.4 on Google Maps (113 reviews).'),
  place('makarska-cafe-1', 'makarska', 'cafe', 'Fyaka Coffee', 'Kalalarga 4, Makarska, Croatia', '스페셜티 커피 바. 구글 지도 평점 4.9(리뷰 327개).', 'Specialty coffee bar. Rated 4.9 on Google Maps (327 reviews).'),
  place('makarska-cafe-2', 'makarska', 'cafe', 'Kate\'s bar', 'Kačićev trg 11, Makarska, Croatia', '카페. 구글 지도 평점 4.9(리뷰 150개).', 'Café. Rated 4.9 on Google Maps (150 reviews).'),
  place('makarska-cafe-3', 'makarska', 'cafe', 'Cafe Oscar', 'Splitska ul. 53, Makarska, Croatia', '카페. 구글 지도 평점 4.8(리뷰 405개).', 'Café. Rated 4.8 on Google Maps (405 reviews).'),
  place('makarska-cafe-4', 'makarska', 'cafe', 'Caffe bar Kostela', 'Ul. kralja Tomislava 4, Makarska, Croatia', '카페. 구글 지도 평점 4.7(리뷰 351개).', 'Café. Rated 4.7 on Google Maps (351 reviews).'),
  place('makarska-cafe-5', 'makarska', 'cafe', 'Caffe Bar Martini', 'Trg fra Andrije Kačića Miošića 2, Makarska, Croatia', '카페. 구글 지도 평점 4.5(리뷰 484개).', 'Café. Rated 4.5 on Google Maps (484 reviews).'),

  // —— bol: restaurants, bakeries and cafés (2026-11-29) ——
  place('bol-fine_dining-1', 'bol', 'fine_dining', 'BioMania Bistro Bol', 'Rudina 10, Bol, Croatia', '건강식 식당. 구글 지도 평점 4.9(리뷰 1647개).', 'Health-food restaurant. Rated 4.9 on Google Maps (1647 reviews).'),
  place('bol-fine_dining-2', 'bol', 'fine_dining', 'Argento', 'Hrvatskih Domobrana 83, Bol, Croatia', '레스토랑. 구글 지도 평점 4.8(리뷰 1305개).', 'Restaurant. Rated 4.8 on Google Maps (1305 reviews).'),
  place('bol-fine_dining-3', 'bol', 'fine_dining', 'Konoba Dinko', 'Ante Starčevića 1, Bol, Croatia', '코노바(크로아티아 전통 선술집 식당). 구글 지도 평점 4.7(리뷰 535개).', 'Konoba (traditional Croatian tavern). Rated 4.7 on Google Maps (535 reviews).'),
  place('bol-fine_dining-4', 'bol', 'fine_dining', 'Ranc Restaurant', 'Hrvatskih Domobrana 23, Bol, Croatia', '레스토랑. 구글 지도 평점 4.6(리뷰 1219개).', 'Restaurant. Rated 4.6 on Google Maps (1219 reviews).'),
  place('bol-fine_dining-5', 'bol', 'fine_dining', 'Restaurant Jadranka', 'Ul. uz pjacu 9, Bol, Croatia', '레스토랑. 구글 지도 평점 4.5(리뷰 572개).', 'Restaurant. Rated 4.5 on Google Maps (572 reviews).'),
  place('bol-cafe-1', 'bol', 'cafe', 'Caffè Bar Kala', 'Ul. Hrvatskog preporoda 8-16, Bol, Croatia', '카페. 구글 지도 평점 4.7(리뷰 423개).', 'Café. Rated 4.7 on Google Maps (423 reviews).'),

  // —— vis: restaurants, bakeries and cafés (2026-11-29) ——
  place('vis-fine_dining-1', 'vis', 'fine_dining', 'Peškarija 1911', 'Obala Sv. Jurja 7, Vis, Croatia', '비스트로. 구글 지도 평점 4.9(리뷰 211개).', 'Bistro. Rated 4.9 on Google Maps (211 reviews).'),
  place('vis-fine_dining-2', 'vis', 'fine_dining', 'Pojoda Restaurant', 'Ul. don Cvjetka Marasovića 10, Vis, Croatia', '해산물 레스토랑. 구글 지도 평점 4.6(리뷰 1349개).', 'Seafood restaurant. Rated 4.6 on Google Maps (1349 reviews).'),
  place('vis-fine_dining-3', 'vis', 'fine_dining', 'Restaurant Vatrica', 'Obala kralja Krešimira IV 8, Vis, Croatia', '지중해 요리 레스토랑. 구글 지도 평점 4.4(리뷰 582개).', 'Mediterranean restaurant. Rated 4.4 on Google Maps (582 reviews).'),

  // —— osijek: restaurants, bakeries and cafés (2026-11-29) ——
  place('osijek-fine_dining-1', 'osijek', 'fine_dining', 'Lulu Fusion Bistro', 'Sunčana ul. 5, Osijek, Croatia', '퓨전 요리 레스토랑. 미쉐린 빕 구르망. 구글 지도 평점 4.8(리뷰 440개).', 'Fusion restaurant. MICHELIN Bib Gourmand. Rated 4.8 on Google Maps (440 reviews).', { michelin: 'bib' }),
  place('osijek-fine_dining-2', 'osijek', 'fine_dining', 'Restoran Waldinger', 'Županijska ul. 8, Osijek, Croatia', '레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.7(리뷰 617개).', 'Restaurant. Listed in the MICHELIN Guide. Rated 4.7 on Google Maps (617 reviews).'),
  place('osijek-fine_dining-3', 'osijek', 'fine_dining', 'Matsu Osijek', 'Šetalište kardinala Franje Šepera 8b, Osijek, Croatia', '아시아 요리 레스토랑. 구글 지도 평점 4.8(리뷰 487개).', 'Asian restaurant. Rated 4.8 on Google Maps (487 reviews).'),
  place('osijek-fine_dining-4', 'osijek', 'fine_dining', 'Restoran Bijelo-Plavi', 'Ul. Martina Divalta 8, Osijek, Croatia', '크로아티아 요리 레스토랑. 구글 지도 평점 4.6(리뷰 1763개).', 'Croatian restaurant. Rated 4.6 on Google Maps (1763 reviews).'),
  place('osijek-fine_dining-5', 'osijek', 'fine_dining', 'Restoran Karaka Osijek', 'Ul. Kneza Trpimira 16, Osijek, Croatia', '크로아티아 요리 레스토랑. 구글 지도 평점 4.5(리뷰 3779개).', 'Croatian restaurant. Rated 4.5 on Google Maps (3779 reviews).'),
  place('osijek-bakery-1', 'osijek', 'bakery', 'Confectionery GOLD by Waldinger', 'Županijska ul. 15, Osijek, Croatia', '과자점. 구글 지도 평점 4.6(리뷰 1359개).', 'Pastry shop. Rated 4.6 on Google Maps (1359 reviews).'),
  place('osijek-bakery-2', 'osijek', 'bakery', 'Pekara Olimp', 'Ul. kralja Petra Svačića 40, Osijek, Croatia', '빵집. 구글 지도 평점 4.6(리뷰 444개).', 'Bakery. Rated 4.6 on Google Maps (444 reviews).'),
  place('osijek-bakery-3', 'osijek', 'bakery', 'Pekarna HIT', 'Vukovarska cesta 104, Osijek, Croatia', '빵집. 구글 지도 평점 4.5(리뷰 244개).', 'Bakery. Rated 4.5 on Google Maps (244 reviews).'),
  place('osijek-bakery-4', 'osijek', 'bakery', 'Bakery El Pan', 'Ul. kralja Petra Svačića 17, Osijek, Croatia', '빵집. 구글 지도 평점 4.4(리뷰 632개).', 'Bakery. Rated 4.4 on Google Maps (632 reviews).'),
  place('osijek-bakery-5', 'osijek', 'bakery', 'Petar Pan', 'Ribarska ul. 1, Osijek, Croatia', '과자점. 구글 지도 평점 4.4(리뷰 3142개).', 'Pastry shop. Rated 4.4 on Google Maps (3142 reviews).'),
  place('osijek-cafe-1', 'osijek', 'cafe', 'Fildz', 'Trg Pape Ivana Pavla II 1, Osijek, Croatia', '스페셜티 커피 바. 구글 지도 평점 4.9(리뷰 129개).', 'Specialty coffee bar. Rated 4.9 on Google Maps (129 reviews).'),
  place('osijek-cafe-2', 'osijek', 'cafe', 'Pi bar Osijek', 'Ul. Josipa Jurja Strossmayera 188, Osijek, Croatia', '카페. 구글 지도 평점 4.8(리뷰 224개).', 'Café. Rated 4.8 on Google Maps (224 reviews).'),
  place('osijek-cafe-3', 'osijek', 'cafe', 'Quart caffe', 'Ul. Ivana Gundulića 128, Osijek, Croatia', '카페. 구글 지도 평점 4.7(리뷰 575개).', 'Café. Rated 4.7 on Google Maps (575 reviews).'),
  place('osijek-cafe-4', 'osijek', 'cafe', 'Caffeteria Time', 'Ul. kralja Petra Svačića 6c, Osijek, Croatia', '카페. 구글 지도 평점 4.7(리뷰 918개).', 'Café. Rated 4.7 on Google Maps (918 reviews).'),
  place('osijek-cafe-5', 'osijek', 'cafe', 'Hedonist bar Osijek', 'Vukovarska cesta 31, Osijek, Croatia', '카페. 구글 지도 평점 4.5(리뷰 720개).', 'Café. Rated 4.5 on Google Maps (720 reviews).'),

  // —— vukovar: restaurants, bakeries and cafés (2026-11-29) ——
  place('vukovar-fine_dining-1', 'vukovar', 'fine_dining', 'Restoran Stari Toranj', 'Dunavska šetnica 9, Vukovar, Croatia', '크로아티아 요리 레스토랑. 구글 지도 평점 4.6(리뷰 3783개).', 'Croatian restaurant. Rated 4.6 on Google Maps (3783 reviews).'),
  place('vukovar-fine_dining-2', 'vukovar', 'fine_dining', 'Restoran i sobe Nada', 'Ul. Matice hrvatske 3, Vukovar, Croatia', '레스토랑. 구글 지도 평점 4.6(리뷰 750개).', 'Restaurant. Rated 4.6 on Google Maps (750 reviews).'),
  place('vukovar-fine_dining-3', 'vukovar', 'fine_dining', 'Mornar restaurant', 'Dunavski prilaz, Vukovar, Croatia', '생선 요리 레스토랑. 구글 지도 평점 4.5(리뷰 993개).', 'Fish restaurant. Rated 4.5 on Google Maps (993 reviews).'),
  place('vukovar-bakery-1', 'vukovar', 'bakery', 'Pekara Karan 2', 'Dr. Ante Starcevica 48, Vukovar, Croatia', '빵집. 구글 지도 평점 4.9(리뷰 142개).', 'Bakery. Rated 4.9 on Google Maps (142 reviews).'),
  place('vukovar-bakery-2', 'vukovar', 'bakery', 'Pekara Karan', 'Ul. Kardinala Alojzija Stepinca 25, Vukovar, Croatia', '빵집. 구글 지도 평점 4.7(리뷰 182개).', 'Bakery. Rated 4.7 on Google Maps (182 reviews).'),
  place('vukovar-cafe-1', 'vukovar', 'cafe', 'Geppetto Caffe', 'Ul. Andrije Hebranga 1, Vukovar, Croatia', '카페. 구글 지도 평점 4.9(리뷰 156개).', 'Café. Rated 4.9 on Google Maps (156 reviews).'),
  place('vukovar-cafe-2', 'vukovar', 'cafe', 'Caffe bar Brooklyn', 'Ul. Vijenac kneza Branimira 5, Vukovar, Croatia', '카페. 구글 지도 평점 4.7(리뷰 100개).', 'Café. Rated 4.7 on Google Maps (100 reviews).'),
  place('vukovar-cafe-3', 'vukovar', 'cafe', 'Caffe bar Najpar', 'Ul. bana Josipa Jelačića 3, Vukovar, Croatia', '카페. 구글 지도 평점 4.6(리뷰 171개).', 'Café. Rated 4.6 on Google Maps (171 reviews).'),
  place('vukovar-cafe-4', 'vukovar', 'cafe', 'Central Cafe', 'Ul. Josipa Jurja Strossmayera 6, Vukovar, Croatia', '카페. 구글 지도 평점 4.5(리뷰 302개).', 'Café. Rated 4.5 on Google Maps (302 reviews).'),

  // —— cavtat: restaurants, bakeries and cafés (2026-11-29) ——
  place('cavtat-fine_dining-1', 'cavtat', 'fine_dining', 'Bugenvila', 'Put dr. Ante Starčevića 9, Cavtat, Croatia', '지중해 요리 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.5(리뷰 1370개).', 'Mediterranean restaurant. Listed in the MICHELIN Guide. Rated 4.5 on Google Maps (1370 reviews).'),
  place('cavtat-fine_dining-2', 'cavtat', 'fine_dining', 'Ankora - I sapori del sud', 'Put dr. Ante Starčevića 15, Cavtat, Croatia', '지중해 요리 레스토랑. 구글 지도 평점 4.7(리뷰 782개).', 'Mediterranean restaurant. Rated 4.7 on Google Maps (782 reviews).'),
  place('cavtat-fine_dining-3', 'cavtat', 'fine_dining', 'Ciparis', 'Put Tihe 12, Cavtat, Croatia', '레스토랑. 구글 지도 평점 4.6(리뷰 540개).', 'Restaurant. Rated 4.6 on Google Maps (540 reviews).'),
  place('cavtat-fine_dining-4', 'cavtat', 'fine_dining', 'Bonaca', 'Put Tihe 10, Cavtat, Croatia', '레스토랑. 구글 지도 평점 4.6(리뷰 172개).', 'Restaurant. Rated 4.6 on Google Maps (172 reviews).'),
  place('cavtat-fine_dining-5', 'cavtat', 'fine_dining', 'Posejdon', 'Trumbićev put 21, Cavtat, Croatia', '레스토랑. 구글 지도 평점 4.4(리뷰 844개).', 'Restaurant. Rated 4.4 on Google Maps (844 reviews).'),
  place('cavtat-bakery-1', 'cavtat', 'bakery', 'Peco', 'Kneza Domagoja 2, Cavtat, Croatia', '빵집. 구글 지도 평점 4.3(리뷰 622개).', 'Bakery. Rated 4.3 on Google Maps (622 reviews).'),
  place('cavtat-cafe-1', 'cavtat', 'cafe', 'Caffe Bar Delfin', 'Put dr. Ante Starčevića 18, Cavtat, Croatia', '카페. 구글 지도 평점 4.5(리뷰 210개).', 'Café. Rated 4.5 on Google Maps (210 reviews).'),

  // —— mljet: restaurants, bakeries and cafés (2026-11-29) ——
  place('mljet-fine_dining-1', 'mljet', 'fine_dining', 'Caffe Pizzeria Komarac', 'Sršenovići 44, Mljet, Croatia', '스르셰노비치에 있는 피자 식당. 구글 지도 평점 4.9(리뷰 1094개).', 'Pizza restaurant in Sršenovići. Rated 4.9 on Google Maps (1094 reviews).'),
  place('mljet-fine_dining-2', 'mljet', 'fine_dining', 'Konoba Galija', 'Pomena 7, Mljet, Croatia', '포메나에 있는 코노바(크로아티아 전통 선술집 식당). 구글 지도 평점 4.8(리뷰 249개).', 'Konoba (traditional Croatian tavern) in Pomena. Rated 4.8 on Google Maps (249 reviews).'),
  place('mljet-fine_dining-3', 'mljet', 'fine_dining', 'Konoba Barba Ive', 'Pomena 4, Mljet, Croatia', '포메나에 있는 해산물 레스토랑. 구글 지도 평점 4.6(리뷰 262개).', 'Seafood restaurant in Pomena. Rated 4.6 on Google Maps (262 reviews).'),
  place('mljet-fine_dining-4', 'mljet', 'fine_dining', 'Stella Maris', 'Polače 22, Mljet, Croatia', '폴라체에 있는 크로아티아 요리 레스토랑. 구글 지도 평점 4.5(리뷰 213개).', 'Croatian restaurant in Polače. Rated 4.5 on Google Maps (213 reviews).'),
  place('mljet-fine_dining-5', 'mljet', 'fine_dining', 'Konoba Antika', 'Polače 34, Mljet, Croatia', '폴라체에 있는 코노바(크로아티아 전통 선술집 식당). 구글 지도 평점 4.3(리뷰 392개).', 'Konoba (traditional Croatian tavern) in Polače. Rated 4.3 on Google Maps (392 reviews).'),
  // —— new cities: MICHELIN Guide 2026 (2026-12-09) ——
  place('mali-losinj-fine_dining-1', 'mali-losinj', 'fine_dining', 'Alfred Keller', 'Čikat 16, 51550 Mali Lošinj', '치카트만이 내려다보이는 호텔 알함브라의 미쉐린 1스타 레스토랑. 창의적인 현대 요리를 냅니다.', 'One-Michelin-star restaurant in the Hotel Alhambra above Čikat Bay, serving creative modern cooking.', { michelin: 'star1', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Alfred%20Keller%20Mali%20Lo%C5%A1inj' }),
  place('mali-losinj-fine_dining-2', 'mali-losinj', 'fine_dining', 'Matsunoki', 'Čikat 9, 51550 Mali Lošinj', '치카트만 호텔 안의 일본식 현대 요리 레스토랑으로 셰프스 테이블이 있습니다. 미쉐린 가이드 선정.', 'Contemporary Japanese restaurant with a chef’s table in a Čikat Bay hotel. Listed in the MICHELIN Guide.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Matsunoki%20Mali%20Lo%C5%A1inj' }),
  place('ilok-fine_dining-1', 'ilok', 'fine_dining', 'Dunav', 'Julija Benešića 62, 32236 Ilok', '도나우 강가의 향토 요리 식당. 강 생선 요리와 일로크 와인을 냅니다. 미쉐린 가이드 선정.', 'Country cooking on the Danube bank, with river fish and Ilok wines. Listed in the MICHELIN Guide.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Restoran%20Dunav%20Ilok' }),
  place('stari-grad-fine_dining-1', 'stari-grad', 'fine_dining', 'Terra Restaurant by Maslina Resort', 'Uvala Maslinica 11, 21460 Stari Grad', '마슬리나 리조트의 레스토랑. 섬 재료로 요리합니다. 미쉐린 가이드 선정.', 'The Maslina Resort’s restaurant, cooking with island produce. Listed in the MICHELIN Guide.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Terra%20Restaurant%20Maslina%20Resort%20Stari%20Grad' }),
  place('djakovo-fine_dining-1', 'djakovo', 'fine_dining', 'Bistro Loora', 'Ul. Ivana Pavla II 5, 31400 Đakovo', '대성당으로 이어지는 보행자 거리의 작은 비스트로. 그늘진 안뜰 자리가 있습니다. 미쉐린 빕 구르망.', 'Small bistro on the pedestrian street leading to the cathedral, with a shaded courtyard. MICHELIN Bib Gourmand.', { michelin: 'bib', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Bistro%20Loora%20%C4%90akovo' }),
  place('crikvenica-fine_dining-1', 'crikvenica', 'fine_dining', 'Dida', 'Šetalište Vladimira Nazora 77, 51260 Crikvenica', '바닷가 길 옆 백 년 된 건물의 향토 요리 레스토랑으로, 크르크섬이 보이는 그늘진 야외석이 있습니다. 미쉐린 가이드 선정.', 'Regional cooking in a century-old building off the coast road, with shaded outdoor seats looking across to Krk. Listed in the MICHELIN Guide.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Restaurant%20Dida%20Crikvenica' }),
  place('cres-fine_dining-1', 'cres', 'fine_dining', 'The Lubenice Restaurant', 'Ul. Lungo Mare Svetog Mikule 17, 51557 Cres', '호텔 이솔라노의 바다가 보이는 베란다 레스토랑. 지중해 요리를 냅니다. 미쉐린 가이드 선정.', 'Mediterranean restaurant on a sea-view veranda at the Hotel Isolano. Listed in the MICHELIN Guide.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=The%20Lubenice%20Restaurant%20Hotel%20Isolano%20Cres' }),
]
