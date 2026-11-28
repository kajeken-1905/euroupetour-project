import { place } from './placeFactory'
import type { Place } from '../types'

export const placesDKExtra: Place[] = [
  // —— aarhus ——
  place('aarhus-fine_dining-1', 'aarhus', 'fine_dining', 'Domestic', 'Mejlgade 35B, 8000 Aarhus C', '라틴 쿼터의 미쉐린 1스타 레스토랑. 덴마크 식재료만 씁니다.', 'One-Michelin-star restaurant in the Latin Quarter cooking with Danish produce.', { michelin: 'star1', image: '/places/aarhus-fine_dining-1.jpg' }),
  place('aarhus-fine_dining-2', 'aarhus', 'fine_dining', 'Frederikshøj', 'Oddervej 19-21, 8000 Aarhus C', '마르셀리스보 숲 가장자리의 미쉐린 2스타 레스토랑.', 'Two-Michelin-star restaurant on the edge of the Marselisborg woods.', { michelin: 'star2', image: '/places/aarhus-fine_dining-2.jpg' }),
  place('aarhus-fine_dining-3', 'aarhus', 'fine_dining', 'Substans', 'Marianne Thomsens Gade 2F, 8000 Aarhus C', '오르후스 항구 지구의 미쉐린 1스타 레스토랑. 창의적인 코스를 냅니다.', 'One-Michelin-star restaurant in Aarhus’ harbour district serving creative tasting menus.', { michelin: 'star1', image: '/places/aarhus-fine_dining-3.jpg' }),
  place('aarhus-fine_dining-4', 'aarhus', 'fine_dining', 'Gastromé', 'Grenåvej 127, 8240 Risskov', '리스코우의 미쉐린 1스타 레스토랑. 월·화요일은 쉽니다.', 'One-Michelin-star restaurant in Risskov; closed Mondays and Tuesdays.', { michelin: 'star1', image: '/places/aarhus-fine_dining-4.jpg' }),
  place('aarhus-bakery-2', 'aarhus', 'bakery', 'La Cabra Bakery', 'Borggade 4F, 8000 Aarhus C', '라틴 쿼터의 사워도우 빵집. 라 카브라 첫 카페 근처에 있고 매일 엽니다.', 'Sourdough bakery in the Latin Quarter, round the corner from La Cabra’s original café; open daily.'),
  place('aarhus-bakery-4', 'aarhus', 'bakery', 'Strandvejens Bageri', 'Nordre Strandvej 11A, 8240 Risskov', '리스코우 해안 도로의 동네 빵집.', 'Neighbourhood bakery on the coast road in Risskov.'),
  place('aarhus-cafe-1', 'aarhus', 'cafe', 'La Cabra Coffee', 'Graven 20, 8000 Aarhus C', '2012년 라 카브라가 시작된 라틴 쿼터의 스페셜티 커피 카페. 카다멈번이 유명합니다.', 'Latin Quarter specialty coffee café where La Cabra started in 2012, known for its cardamom buns.'),
  place('aarhus-cafe-2', 'aarhus', 'cafe', 'Café Faust', 'Åboulevarden 38, 8000 Aarhus C', '오르후스 강변의 카페 겸 바. 버거·샌드위치·저녁 코스가 있습니다.', 'Riverside café and bar in central Aarhus with burgers, sandwiches and an evening set menu.'),
  place('aarhus-cafe-3', 'aarhus', 'cafe', 'ARoS café', 'ARoS Allé 2, 8000 Aarhus C', '아로스 미술관 4층의 카페. 카페만 이용하면 입장료가 없습니다.', 'Café on the fourth floor of the ARoS art museum; free to enter for the café alone.'),
  place('aarhus-cafe-4', 'aarhus', 'cafe', "Stiller's Coffee", 'Klostergade 32E, 8000 Aarhus C', '라틴 쿼터 뒷골목의 커피 바 겸 로스터리. 덴마크 바리스타 챔피언이 운영합니다. 일·월요일은 쉽니다.', 'Coffee bar and roastery in a Latin Quarter back alley, run by a Danish barista champion; closed Sundays and Mondays.'),
  place('aarhus-cafe-5', 'aarhus', 'cafe', 'Bådcafé', 'Marselisborg Havnevej 54, 8000 Aarhus C', '마르셀리스보 요트 항구 입구에 정박한 1950년 옛 페리 위의 카페. 여름철 위주로 엽니다.', 'Café aboard a 1950 former ferry moored at the entrance to Marselisborg marina; mainly open in summer.'),
  place('aarhus-korean-1', 'aarhus', 'korean', 'Gogi The Korean Grillhouse', 'Skt. Knuds Torv 25, 8000 Aarhus C', '시내 중심의 한식당. 비빔밥·떡볶이·도시락이 있고 월요일은 쉽니다.', 'Korean restaurant in the centre with bibimbap, tteokbokki and bento boxes; closed Mondays.'),

  // —— odense ——
  place('odense-fine_dining-1', 'odense', 'fine_dining', 'Under Lindetræet', 'Ramsherred 2, 5000 Odense C', '안데르센 생가 뒤 1771년 건물의 스칸디나비아 레스토랑. 1965년부터 식당으로 쓰였습니다.', 'Scandinavian restaurant in a 1771 building behind Hans Christian Andersen’s House, a restaurant since 1965.'),
  place('odense-fine_dining-2', 'odense', 'fine_dining', 'ARO', 'Østerbro 32, 5000 Odense C', '오덴세 외곽의 옛 공장 건물에 있는 미쉐린 1스타 레스토랑. 수~토 저녁에 엽니다.', 'One-Michelin-star restaurant in a former factory on the edge of Odense; Wednesday to Saturday evenings.', { michelin: 'star1' }),
  place('odense-fine_dining-3', 'odense', 'fine_dining', 'Pasfall', 'Brandts Passage 31, 5000 Odense C', '브란츠 파사주의 현대 덴마크 식당. 오픈 키친이 있고 수~토요일에 엽니다.', 'Modern Danish restaurant in Brandts Passage with an open kitchen; Wednesday to Saturday.'),
  place('odense-fine_dining-4', 'odense', 'fine_dining', 'Den Gamle Kro', 'Overgade 23, 5000 Odense C', '1683년 건물의 덴마크 식당. 두 집 사이 유리 지붕 안뜰이 있고 스뫼레브뢰드를 냅니다.', 'Danish restaurant in a 1683 building with a glass-roofed courtyard between two houses, serving smørrebrød.', { image: '/places/odense-fine_dining-4.jpg' }),
  place('odense-bakery-2', 'odense', 'bakery', 'Smörbagt', 'Vestergade 44, 5000 Odense C', '시내의 사워도우 빵집. 여러 맛의 시나몬 스윌과 크루아상이 있고 일요일은 쉽니다.', 'Sourdough bakery in the centre with cinnamon swirls in several flavours and croissants; closed Sundays.'),
  place('odense-cafe-1', 'odense', 'cafe', 'Café Sølle', 'Nedergade 18, 5000 Odense C', '작고 아늑한 라이트 로스트 커피 카페. 직접 구운 빵과 내추럴 와인도 있습니다.', 'Small, cosy light-roast coffee café with homemade baked goods and natural wine.'),
  place('odense-cafe-2', 'odense', 'cafe', 'Café Biografen', 'Brandts Passage 39-41, 5000 Odense C', '1983년 문을 연 브란츠 지구의 카페 겸 예술 영화관. 상영관 3개와 야외석이 있습니다.', 'Café and art-house cinema in the Brandts quarter, open since 1983, with three screens and outdoor seating.', { image: '/places/odense-cafe-2.jpg' }),
  place('odense-cafe-3', 'odense', 'cafe', "Nelle's Coffee & Wine", 'Overgade 21B, 5000 Odense C', '안데르센 생가 근처 구시가지의 커피·와인 바. 빵·케이크와 야외석이 있습니다.', 'Coffee and wine bar on the edge of the old town near Hans Christian Andersen’s House, with bread, cake and outdoor seating.', { image: '/places/odense-cafe-3.jpg' }),

  // —— aalborg ——
  place('aalborg-fine_dining-1', 'aalborg', 'fine_dining', 'Restaurant Fusion', 'Strandvejen 4, 9000 Aalborg', '림피오르 강변 유리 건물의 레스토랑. 유럽·아시아 요리와 스시 바가 있습니다.', 'Glass-fronted restaurant on the Limfjord waterfront with European-Asian cooking and a sushi bar.'),
  place('aalborg-fine_dining-2', 'aalborg', 'fine_dining', 'Mortens Kro', 'Mølleå 2-6, 9000 Aalborg', '번화가 알가데 뒤편 묄레오 지구의 레스토랑. 1997년 셰프 모르텐 닐센이 열었고 계절마다 메뉴가 바뀝니다.', 'Restaurant in the Mølleå area behind Algade, opened in 1997 by chef Morten Nielsen, with menus that change through the year.'),
  place('aalborg-fine_dining-3', 'aalborg', 'fine_dining', 'Alimentum', 'Løkkegade 23, 9000 Aalborg', '올보르의 미쉐린 1스타 레스토랑. 농장 직송 재료로 현대 요리를 냅니다.', 'One-Michelin-star restaurant in Aalborg serving modern farm-to-table cooking.', { michelin: 'star1' }),
  place('aalborg-bakery-2', 'aalborg', 'bakery', 'Othello Bageriet', 'Christiansgade 35, 9000 Aalborg', '올보르 시내의 동네 빵집. 시나몬번·초콜릿 코코넛 케이크·포카치아가 있고 앉을 자리도 있습니다.', 'Neighbourhood bakery in central Aalborg with cinnamon buns, chocolate-coconut cake and focaccia, plus seating.'),
  place('aalborg-cafe-1', 'aalborg', 'cafe', 'Behag Din Smag', 'Slotsgade 16A, 9000 Aalborg', '2004년 문을 연 올보르 시내의 커피 로스터리 카페. 직접 만든 케이크와 차가 있고 일·월요일은 쉽니다.', 'Coffee roaster café in central Aalborg, opened 2004, with homemade cakes and teas; closed Sundays and Mondays.'),
  place('aalborg-cafe-2', 'aalborg', 'cafe', "Koch's Kaffebar", 'Algade 23, 9000 Aalborg', '알가데 거리의 가족 운영 카페(2013년 개업). 커피 메뉴가 많고 시내가 보이는 옥상 테라스가 있습니다.', 'Family-run café on Algade, opened 2013, with a long coffee menu and a rooftop terrace overlooking the city.'),

  // —— roskilde ——
  place('roskilde-fine_dining-1', 'roskilde', 'fine_dining', 'Restaurant Store Børs', 'Havnevej 43, 4000 Roskilde', '로스킬레 항구의 계절 덴마크 레스토랑. 피오르가 보입니다.', 'Seasonal Danish restaurant on Roskilde harbour with fjord views.'),
  place('roskilde-fine_dining-2', 'roskilde', 'fine_dining', 'Raadhuskælderen', 'Fondens Bro 3, 4000 Roskilde', '대성당에서 50m 거리, 옛 시청 지하의 덴마크 식당. 점심엔 스뫼레브뢰드, 저녁엔 그릴 요리를 내고 여름엔 안뜰 좌석이 있습니다.', 'Danish cellar restaurant under the old town hall, 50 m from the cathedral, with smørrebrød at lunch, grill dishes at dinner and a summer courtyard.'),
  place('roskilde-fine_dining-3', 'roskilde', 'fine_dining', 'Gusto Giusto', 'Jernbanegade 19, 4000 Roskilde', '덴마크·이탈리아 부부가 운영하는 작은 북부 이탈리아 식당. 유기농 재료를 쓰고 화~토 저녁에 엽니다.', 'Small northern Italian restaurant run by a Danish-Italian couple, using mostly organic produce; Tuesday to Saturday evenings.'),
  place('roskilde-bakery-1', 'roskilde', 'bakery', 'Bakkegårdens Bageri', 'Køgevej 39, 4000 Roskilde', '로스킬레의 동네 빵집. 빵·페이스트리·케이크가 다양하고 아침 일찍 붐빕니다.', 'Neighbourhood bakery in Roskilde with a wide range of bread, pastries and cakes; busy early in the morning.'),
  place('roskilde-bakery-2', 'roskilde', 'bakery', 'Rustik Bageriet', 'Støden 1, 4000 Roskilde', '시내 중심의 빵집 겸 카페. 저온 발효 사워도우와 케이크, 브런치·스뫼레브뢰드가 있습니다.', 'Bakery café in the centre with slow-fermented sourdough, cakes, brunch and smørrebrød.'),
  place('roskilde-cafe-1', 'roskilde', 'cafe', 'MØRK', 'Penselstrøget 44, 4000 Roskilde', '뮤지콘 지구 컨테이너의 유기농 커피 로스터리 카페. 로스킬레 페스티벌 커피도 볶습니다.', 'Organic coffee roastery café in a converted container in Musicon, which also roasts the Roskilde Festival coffee.'),
  place('roskilde-cafe-3', 'roskilde', 'cafe', 'Café 48', 'Algade 48, 4000 Roskilde', '역 근처 알가데 거리의 덴마크식 카페. 점심에 스뫼레브뢰드를 냅니다.', 'Danish café on Algade near the station, serving smørrebrød at lunch.'),
  place('roskilde-korean-1', 'roskilde', 'korean', 'Seoul Koreansk BBQ', 'RO’s Torv 1, 1. sal, 4000 Roskilde', '로스토르브 쇼핑센터 2층의 한국식 바비큐 체인 매장. 테이블에서 고기를 굽습니다.', 'Korean barbecue chain branch on the first floor of the RO’s Torv centre, with tableside grilling.'),

  // —— skagen: restaurants, bakeries and cafés (2026-11-21) ——
  place('skagen-fine_dining-1', 'skagen', 'fine_dining', 'Okê', 'Ruths Hotel, Hans Ruths Vej 1, 9990 Skagen', '뤼츠 호텔 안의 미쉐린 1스타 레스토랑.', 'One-MICHELIN-star restaurant in Ruths Hotel.', { michelin: 'star1' }),
  place('skagen-fine_dining-2', 'skagen', 'fine_dining', 'Skagen Fiskerestaurant', 'Fiskehuskajen 1, 9990 Skagen', '항구 앞의 해산물 식당. 구글 지도 평점 4.3.', 'Seafood restaurant on the harbour. Rated 4.3 on Google Maps.'),
  place('skagen-fine_dining-3', 'skagen', 'fine_dining', 'Café Knuth\'s', 'Havnevej 14, 9990 Skagen', '항구 거리의 레스토랑. 구글 지도 평점 4.4.', 'Restaurant on Havnevej by the harbour. Rated 4.4 on Google Maps.'),
  place('skagen-fine_dining-4', 'skagen', 'fine_dining', 'Dit smørrebrød - Skagen', 'Østre Strandvej, 9990 Skagen', '덴마크식 오픈 샌드위치 스뫼레브뢰 식당. 구글 지도 평점 4.4.', 'Danish open-sandwich (smørrebrød) restaurant. Rated 4.4 on Google Maps.'),
  place('skagen-bakery-1', 'skagen', 'bakery', 'Skagen Bageri & Café', 'Sankt Laurentii Vej 82, 9990 Skagen', '중심 거리의 빵집 겸 카페. 구글 지도 평점 4.4.', 'Bakery-café on the main street. Rated 4.4 on Google Maps.'),
  place('skagen-cafe-1', 'skagen', 'cafe', 'Jakobs Café & Bar', 'Havnevej 4A, 9990 Skagen', '항구 거리의 카페 겸 바. 구글 지도 평점 4.3.', 'Café-bar on Havnevej. Rated 4.3 on Google Maps.'),
  place('skagen-cafe-2', 'skagen', 'cafe', 'Smørrebrød Cafe', 'Daphnesvej 1A, 9990 Skagen', '외스테르뷔 지구의 카페. 구글 지도 평점 4.6.', 'Café in the Østerby district. Rated 4.6 on Google Maps.'),

  // —— ribe: restaurants, bakeries and cafés (2026-11-21) ——
  place('ribe-fine_dining-1', 'ribe', 'fine_dining', 'Restaurant Sælhunden', 'Skibbroen 13, 6760 Ribe', '옛 항구 가의 덴마크 요리 식당. 구글 지도 평점 4.5.', 'Danish restaurant by the old harbour. Rated 4.5 on Google Maps.'),
  place('ribe-fine_dining-2', 'ribe', 'fine_dining', 'Quedensgård Cafe og Krambod', 'Overdammen 1, 6760 Ribe', '옛 상인 저택 안의 식당 겸 상점. 구글 지도 평점 4.4.', 'Restaurant and shop in an old merchant’s house. Rated 4.4 on Google Maps.'),
  place('ribe-fine_dining-3', 'ribe', 'fine_dining', 'Pinocchio', 'Overdammen 7, 6760 Ribe', '옛 시가의 이탈리아 식당. 구글 지도 평점 4.3.', 'Italian restaurant in the old town. Rated 4.3 on Google Maps.'),
  place('ribe-bakery-1', 'ribe', 'bakery', 'Pompei', 'Saltgade 7, 6760 Ribe', '옛 시가의 빵집. 구글 지도 평점 4.6.', 'Bakery in the old town. Rated 4.6 on Google Maps.'),
  place('ribe-cafe-1', 'ribe', 'cafe', 'Terpager & Co', 'Mellemdammen, 6760 Ribe', '옛 시가의 커피집. 구글 지도 평점 4.8.', 'Coffee shop in the old town. Rated 4.8 on Google Maps.'),
  place('ribe-cafe-2', 'ribe', 'cafe', 'Café Sallys', 'Ribe', '대성당 가까이의 카페. 구글 지도 평점 4.7.', 'Café near the cathedral. Rated 4.7 on Google Maps.'),

  // —— billund: restaurants, bakeries and cafés (2026-11-21) ——
  place('billund-fine_dining-1', 'billund', 'fine_dining', 'Beefinity Restaurant & Brasserie', 'Gammelbro 34, 7190 Billund', '레고 하우스 근처의 스테이크 식당. 구글 지도 평점 4.7.', 'Steak restaurant near Lego House. Rated 4.7 on Google Maps.'),
  place('billund-fine_dining-2', 'billund', 'fine_dining', 'Refborg Restaurant', 'Buen 6, 7190 Billund', '빌룬 중심의 덴마크 요리 식당. 구글 지도 평점 4.5.', 'Danish restaurant in central Billund. Rated 4.5 on Google Maps.'),
  place('billund-fine_dining-3', 'billund', 'fine_dining', 'Bellini Café Ristorante', 'Vejlevej 2, 7190 Billund', '빌룬의 이탈리아 식당. 구글 지도 평점 4.4.', 'Italian restaurant in Billund. Rated 4.4 on Google Maps.'),
  place('billund-bakery-1', 'billund', 'bakery', 'Billund bakery and café', 'Hovedgaden 20, 7190 Billund', '중심 거리의 빵집 겸 카페. 구글 지도 평점 4.4.', 'Bakery-café on the main street. Rated 4.4 on Google Maps.'),
  place('billund-cafe-1', 'billund', 'cafe', 'ALMA Coffee Food People', 'Hans Jensensvej 6, 7190 Billund', '빌룬의 카페 겸 브라스리. 구글 지도 평점 4.9.', 'Café-brasserie in Billund. Rated 4.9 on Google Maps.'),

  // —— bornholm: restaurants, bakeries and cafés (2026-11-21) ——
  place('bornholm-fine_dining-1', 'bornholm', 'fine_dining', 'Kadeau Bornholm', 'Baunevej 18, Vestre Sømark, 3720 Pedersker', '섬 남쪽 해변 가의 미쉐린 1스타 레스토랑.', 'One-MICHELIN-star restaurant by the beach on the south of the island.', { michelin: 'star1' }),
  place('bornholm-fine_dining-2', 'bornholm', 'fine_dining', 'Det Røde Pakhus', 'Snellemark 30, 3700 Rønne', '뢴네의 레스토랑으로 미쉐린 가이드에 실려 있습니다. 구글 지도 평점 4.7.', 'Restaurant in Rønne, listed in the MICHELIN Guide. Rated 4.7 on Google Maps.'),
  place('bornholm-fine_dining-3', 'bornholm', 'fine_dining', 'Restaurant ThaiMark', 'Munch Petersens Vej, 3700 Rønne', '뢴네 항구 가까이의 태국 요리 식당. 구글 지도 평점 4.8.', 'Thai restaurant near Rønne harbour. Rated 4.8 on Google Maps.'),
  place('bornholm-fine_dining-4', 'bornholm', 'fine_dining', 'Café Plateau', 'Grevens Dal 50, 3760 Gudhjem', '구드옘의 브라스리. 구글 지도 평점 4.7.', 'Brasserie in Gudhjem. Rated 4.7 on Google Maps.'),
  place('bornholm-bakery-1', 'bornholm', 'bakery', 'Jensens Bageri', 'Lille Madsegade 70, 3700 Rønne', '뢴네의 빵집. 구글 지도 평점 4.6.', 'Bakery in Rønne. Rated 4.6 on Google Maps.'),
  place('bornholm-cafe-1', 'bornholm', 'cafe', 'Café Kaas', 'Bådehavnsvej 15, 3700 Rønne', '뢴네 요트 항구의 카페. 구글 지도 평점 4.5.', 'Café at Rønne marina. Rated 4.5 on Google Maps.'),

  // —— helsingor: restaurants, bakeries and cafés (2026-11-28) ——
  place('helsingor-fine_dining-1', 'helsingor', 'fine_dining', 'Ciao-Ciao', 'Nordre Strandvej 23A, Helsingør, Denmark', '이탈리아 요리 레스토랑. 구글 지도 평점 4.5(리뷰 1043개).', 'Italian restaurant. Rated 4.5 on Google Maps (1043 reviews).'),
  place('helsingor-fine_dining-2', 'helsingor', 'fine_dining', 'Vecchia Maniera', 'Stubbedamsvej 3, Helsingør, Denmark', '피자 식당. 구글 지도 평점 4.7(리뷰 332개).', 'Pizza restaurant. Rated 4.7 on Google Maps (332 reviews).'),
  place('helsingor-fine_dining-3', 'helsingor', 'fine_dining', 'Restaurant Strejf', 'Stationspladsen 3, Helsingør, Denmark', '레스토랑. 구글 지도 평점 4.5(리뷰 302개).', 'Restaurant. Rated 4.5 on Google Maps (302 reviews).'),
  place('helsingor-fine_dining-4', 'helsingor', 'fine_dining', 'Restaurant OE', 'Kampergade 1A, Helsingør, Denmark', '아시아 요리 레스토랑. 구글 지도 평점 4.5(리뷰 335개).', 'Asian restaurant. Rated 4.5 on Google Maps (335 reviews).'),
  place('helsingor-fine_dining-5', 'helsingor', 'fine_dining', 'Axelbar', 'Bjergegade 27A, Helsingør, Denmark', '레스토랑. 구글 지도 평점 4.4(리뷰 359개).', 'Restaurant. Rated 4.4 on Google Maps (359 reviews).'),
  place('helsingor-bakery-1', 'helsingor', 'bakery', 'Markbrød Bakeria', 'Nordhavnsvej 3, Helsingør, Denmark', '빵집. 구글 지도 평점 4.8(리뷰 129개).', 'Bakery. Rated 4.8 on Google Maps (129 reviews).'),
  place('helsingor-bakery-2', 'helsingor', 'bakery', 'Kagefryd', 'Stengade 58, Helsingør, Denmark', '케이크 가게. 구글 지도 평점 4.5(리뷰 304개).', 'Cake shop. Rated 4.5 on Google Maps (304 reviews).'),
  place('helsingor-bakery-3', 'helsingor', 'bakery', 'Næsby The Sweet Bakery', 'Esrumvej 68C, Helsingør, Denmark', '빵집. 구글 지도 평점 4.4(리뷰 293개).', 'Bakery. Rated 4.4 on Google Maps (293 reviews).'),
  place('helsingor-cafe-1', 'helsingor', 'cafe', 'Patio', 'Stengade 34D, Helsingør, Denmark', '카페. 구글 지도 평점 4.7(리뷰 126개).', 'Café. Rated 4.7 on Google Maps (126 reviews).'),
  place('helsingor-cafe-2', 'helsingor', 'cafe', 'Strandvejsristeriet', 'Kronborg 12A, Helsingør, Denmark', '직접 원두를 볶는 커피숍. 구글 지도 평점 4.6(리뷰 520개).', 'Coffee roastery café. Rated 4.6 on Google Maps (520 reviews).'),
  place('helsingor-cafe-3', 'helsingor', 'cafe', 'Café Dix', 'Bjergegade 4, Helsingør, Denmark', '카페. 구글 지도 평점 4.6(리뷰 385개).', 'Café. Rated 4.6 on Google Maps (385 reviews).'),
  place('helsingor-cafe-4', 'helsingor', 'cafe', 'Miss Coffee', 'Stengade 17, Helsingør, Denmark', '카페. 구글 지도 평점 4.5(리뷰 327개).', 'Café. Rated 4.5 on Google Maps (327 reviews).'),
  place('helsingor-cafe-5', 'helsingor', 'cafe', 'Lagoni Kaffebar', 'Svingelport 3, Helsingør, Denmark', '카페. 구글 지도 평점 4.5(리뷰 302개).', 'Café. Rated 4.5 on Google Maps (302 reviews).'),

  // —— koge: restaurants, bakeries and cafés (2026-11-28) ——
  place('koge-fine_dining-1', 'koge', 'fine_dining', 'Bossa Nova', 'Havnen 33, Køge, Denmark', '레스토랑. 구글 지도 평점 4.7(리뷰 550개).', 'Restaurant. Rated 4.7 on Google Maps (550 reviews).'),
  place('koge-fine_dining-2', 'koge', 'fine_dining', 'Hugo\'s kælder', 'Brogade 19, Køge, Denmark', '펍. 구글 지도 평점 4.6(리뷰 1894개).', 'Pub. Rated 4.6 on Google Maps (1894 reviews).'),
  place('koge-fine_dining-3', 'koge', 'fine_dining', 'Restaurant Arken', 'Bådehavnen 21, Køge, Denmark', '해산물 레스토랑. 구글 지도 평점 4.4(리뷰 2287개).', 'Seafood restaurant. Rated 4.4 on Google Maps (2287 reviews).'),
  place('koge-fine_dining-4', 'koge', 'fine_dining', 'Sct Gertrud Libanesisk Brunch & Grill', 'Vestergade 34B, Køge, Denmark', '레바논 요리 식당. 구글 지도 평점 4.4(리뷰 569개).', 'Lebanese restaurant. Rated 4.4 on Google Maps (569 reviews).'),
  place('koge-fine_dining-5', 'koge', 'fine_dining', 'Stacy\'s', 'Bådehavnen 1, Køge, Denmark', '다이너. 구글 지도 평점 4.4(리뷰 5003개).', 'Diner. Rated 4.4 on Google Maps (5003 reviews).'),
  place('koge-bakery-1', 'koge', 'bakery', 'Lyngens Bageri', 'Københavnsvej 135, Køge, Denmark', '빵집. 구글 지도 평점 4.6(리뷰 402개).', 'Bakery. Rated 4.6 on Google Maps (402 reviews).'),
  place('koge-bakery-2', 'koge', 'bakery', 'Liljedahl\'s bageri', 'Gymnasievej 29, Køge, Denmark', '과자점. 구글 지도 평점 4.4(리뷰 178개).', 'Pastry shop. Rated 4.4 on Google Maps (178 reviews).'),
  place('koge-bakery-3', 'koge', 'bakery', 'Hammerhus Bageri', 'Vordingborgvej 115, Køge, Denmark', '빵집. 구글 지도 평점 4.4(리뷰 565개).', 'Bakery. Rated 4.4 on Google Maps (565 reviews).'),
  place('koge-bakery-4', 'koge', 'bakery', 'Nicolai\'s Bageri', 'Nørre Blvd. 68, Køge, Denmark', '과자점. 구글 지도 평점 4.3(리뷰 405개).', 'Pastry shop. Rated 4.3 on Google Maps (405 reviews).'),
  place('koge-cafe-1', 'koge', 'cafe', 'Cafe Le Jardin', 'Strandpassagen 4L, Køge, Denmark', '카페. 구글 지도 평점 4.6(리뷰 256개).', 'Café. Rated 4.6 on Google Maps (256 reviews).'),
  place('koge-cafe-2', 'koge', 'cafe', 'Køges Kaffebar', 'Vestergade 9, Køge, Denmark', '카페. 구글 지도 평점 4.6(리뷰 114개).', 'Café. Rated 4.6 on Google Maps (114 reviews).'),
  place('koge-cafe-3', 'koge', 'cafe', 'Café Korn - Køge', 'Brogade 7, Køge, Denmark', '브라세리. 구글 지도 평점 4.4(리뷰 108개).', 'Brasserie. Rated 4.4 on Google Maps (108 reviews).'),

  // —— soro: restaurants, bakeries and cafés (2026-11-28) ——
  place('soro-fine_dining-1', 'soro', 'fine_dining', 'Klostergrill', 'Torvet 10, Sorø, Denmark', '그릴 레스토랑. 구글 지도 평점 4.7(리뷰 98개).', 'Grill restaurant. Rated 4.7 on Google Maps (98 reviews).'),
  place('soro-fine_dining-2', 'soro', 'fine_dining', 'Støvlet Katrines Hus', 'Slagelsevej 63, Sorø, Denmark', '레스토랑. 구글 지도 평점 4.6(리뷰 634개).', 'Restaurant. Rated 4.6 on Google Maps (634 reviews).'),
  place('soro-fine_dining-3', 'soro', 'fine_dining', 'The Burger', 'Storgade 15, Sorø, Denmark', '햄버거 식당. 구글 지도 평점 4.5(리뷰 224개).', 'Burger restaurant. Rated 4.5 on Google Maps (224 reviews).'),
  place('soro-bakery-1', 'soro', 'bakery', 'Sejers Konditori Sorø', 'Storgade 22, Sorø, Denmark', '과자점. 구글 지도 평점 4.3(리뷰 198개).', 'Pastry shop. Rated 4.3 on Google Maps (198 reviews).'),
  place('soro-cafe-1', 'soro', 'cafe', 'Lokalristeriet Sorø', 'Storgade 21, Sorø, Denmark', '직접 원두를 볶는 커피숍. 구글 지도 평점 4.7(리뷰 97개).', 'Coffee roastery café. Rated 4.7 on Google Maps (97 reviews).'),
  place('soro-cafe-2', 'soro', 'cafe', 'Café Skjalms Garden', 'Akademigrunden 9b, Sorø, Denmark', '카페. 구글 지도 평점 4.7(리뷰 127개).', 'Café. Rated 4.7 on Google Maps (127 reviews).'),
  place('soro-cafe-3', 'soro', 'cafe', 'Cafe Au Lait', 'Storgade 2, Sorø, Denmark', '카페. 구글 지도 평점 4.3(리뷰 102개).', 'Café. Rated 4.3 on Google Maps (102 reviews).'),

  // —— mon: restaurants, bakeries and cafés (2026-11-28) ——
  place('mon-fine_dining-1', 'mon', 'fine_dining', 'Fængselsgården Møn', 'Storegade 39, Stege, Denmark', '브라세리. 구글 지도 평점 4.7(리뷰 160개).', 'Brasserie. Rated 4.7 on Google Maps (160 reviews).'),
  place('mon-fine_dining-2', 'mon', 'fine_dining', 'Saftig Café & Snackbar', 'Ved Stranden 1, Stege, Denmark', '레스토랑. 구글 지도 평점 4.6(리뷰 515개).', 'Restaurant. Rated 4.6 on Google Maps (515 reviews).'),
  place('mon-fine_dining-3', 'mon', 'fine_dining', 'Restaurant Bryghuset Møn', 'Søndersti 3, Stege, Denmark', '직접 맥주를 빚는 양조장 식당. 구글 지도 평점 4.3(리뷰 1002개).', 'Brewpub restaurant. Rated 4.3 on Google Maps (1002 reviews).'),
  place('mon-bakery-1', 'mon', 'bakery', 'Øbageren', 'Kostervej 2E, Stege, Denmark', '빵집. 구글 지도 평점 4.7(리뷰 335개).', 'Bakery. Rated 4.7 on Google Maps (335 reviews).'),
  place('mon-cafe-1', 'mon', 'cafe', 'David´s', 'Storegade 11, Stege, Denmark', '카페. 구글 지도 평점 4.6(리뷰 862개).', 'Café. Rated 4.6 on Google Maps (862 reviews).'),
  place('mon-cafe-2', 'mon', 'cafe', 'By-Bjerg Café & Event', 'Storegade 19, Stege, Denmark', '카페. 구글 지도 평점 4.6(리뷰 93개).', 'Café. Rated 4.6 on Google Maps (93 reviews).'),

  // —— kolding: restaurants, bakeries and cafés (2026-11-28) ——
  place('kolding-fine_dining-1', 'kolding', 'fine_dining', 'Restaurant Valdemar', 'Adelgade 2, Kolding, Denmark', '레스토랑. 구글 지도 평점 4.6(리뷰 877개).', 'Restaurant. Rated 4.6 on Google Maps (877 reviews).'),
  place('kolding-fine_dining-2', 'kolding', 'fine_dining', 'Restaurant Johansens', 'Jernbanegade 18A, Kolding, Denmark', '덴마크 요리 식당. 구글 지도 평점 4.6(리뷰 157개).', 'Danish restaurant. Rated 4.6 on Google Maps (157 reviews).'),
  place('kolding-fine_dining-3', 'kolding', 'fine_dining', 'Admiralen', 'Toldbodgade 14, Kolding, Denmark', '해산물 레스토랑. 구글 지도 평점 4.6(리뷰 345개).', 'Seafood restaurant. Rated 4.6 on Google Maps (345 reviews).'),
  place('kolding-fine_dining-4', 'kolding', 'fine_dining', 'Madkælderen Koldinghus', 'Koldinghus 1, Kolding, Denmark', '덴마크 요리 식당. 구글 지도 평점 4.5(리뷰 909개).', 'Danish restaurant. Rated 4.5 on Google Maps (909 reviews).'),
  place('kolding-fine_dining-5', 'kolding', 'fine_dining', 'Den Hvide Hest', 'Søndergade 30A, Kolding, Denmark', '덴마크 요리 식당. 구글 지도 평점 4.5(리뷰 156개).', 'Danish restaurant. Rated 4.5 on Google Maps (156 reviews).'),
  place('kolding-bakery-1', 'kolding', 'bakery', 'Ølands Surdejsbageri', 'Bredgade 6b, Kolding, Denmark', '빵집. 구글 지도 평점 4.8(리뷰 306개).', 'Bakery. Rated 4.8 on Google Maps (306 reviews).'),
  place('kolding-bakery-2', 'kolding', 'bakery', 'Gertz', 'Agtrupvej 148, Kolding, Denmark', '과자점. 구글 지도 평점 4.5(리뷰 438개).', 'Pastry shop. Rated 4.5 on Google Maps (438 reviews).'),
  place('kolding-bakery-3', 'kolding', 'bakery', 'Seest Bageri Bramdrupdam', 'Centervej 5, Kolding, Denmark', '빵집. 구글 지도 평점 4.5(리뷰 173개).', 'Bakery. Rated 4.5 on Google Maps (173 reviews).'),
  place('kolding-bakery-4', 'kolding', 'bakery', 'Seest Bageri', 'Lerbjergvej 2, Kolding, Denmark', '과자점. 구글 지도 평점 4.4(리뷰 305개).', 'Pastry shop. Rated 4.4 on Google Maps (305 reviews).'),
  place('kolding-bakery-5', 'kolding', 'bakery', 'Roxy bakery Kolding', 'Agtrupvej 98, Kolding, Denmark', '빵집. 구글 지도 평점 4.3(리뷰 553개).', 'Bakery. Rated 4.3 on Google Maps (553 reviews).'),
  place('kolding-cafe-1', 'kolding', 'cafe', 'Freddy\'s Café', 'Banegårdspladsen 8, Kolding, Denmark', '카페. 구글 지도 평점 4.8(리뷰 176개).', 'Café. Rated 4.8 on Google Maps (176 reviews).'),
  place('kolding-cafe-2', 'kolding', 'cafe', 'Spilcaféen', 'Jernbanegade 11, Kolding, Denmark', '카페. 구글 지도 평점 4.8(리뷰 91개).', 'Café. Rated 4.8 on Google Maps (91 reviews).'),
  place('kolding-cafe-3', 'kolding', 'cafe', 'Books & Beans', 'A L Passagen 1, Kolding, Denmark', '카페. 구글 지도 평점 4.6(리뷰 184개).', 'Café. Rated 4.6 on Google Maps (184 reviews).'),
  place('kolding-cafe-4', 'kolding', 'cafe', 'Café Klein', 'Søndertorv 7, Kolding, Denmark', '카페. 구글 지도 평점 4.5(리뷰 684개).', 'Café. Rated 4.5 on Google Maps (684 reviews).'),
  place('kolding-cafe-5', 'kolding', 'cafe', 'the mokka café', 'A L Passagen 9, Kolding, Denmark', '브라세리. 구글 지도 평점 4.4(리뷰 1055개).', 'Brasserie. Rated 4.4 on Google Maps (1055 reviews).'),

  // —— esbjerg: restaurants, bakeries and cafés (2026-11-28) ——
  place('esbjerg-fine_dining-1', 'esbjerg', 'fine_dining', 'Hos Ingeborg', 'Kongensgade 22, Esbjerg, Denmark', '레스토랑. 구글 지도 평점 4.8(리뷰 821개).', 'Restaurant. Rated 4.8 on Google Maps (821 reviews).'),
  place('esbjerg-fine_dining-2', 'esbjerg', 'fine_dining', 'Le Viet', 'Englandsgade 25, Esbjerg, Denmark', '베트남 요리 식당. 구글 지도 평점 4.9(리뷰 172개).', 'Vietnamese restaurant. Rated 4.9 on Google Maps (172 reviews).'),
  place('esbjerg-fine_dining-3', 'esbjerg', 'fine_dining', 'Spisestuen', 'Danmarksgade 49, Esbjerg, Denmark', '덴마크 요리 식당. 구글 지도 평점 4.5(리뷰 651개).', 'Danish restaurant. Rated 4.5 on Google Maps (651 reviews).'),
  place('esbjerg-fine_dining-4', 'esbjerg', 'fine_dining', 'Dronning Louise', 'Torvet 19, Esbjerg, Denmark', '덴마크 요리 식당. 구글 지도 평점 4.3(리뷰 2211개).', 'Danish restaurant. Rated 4.3 on Google Maps (2211 reviews).'),
  place('esbjerg-bakery-1', 'esbjerg', 'bakery', 'BrødBoxen', 'Torvegade 53, Esbjerg, Denmark', '과자점. 구글 지도 평점 4.7(리뷰 474개).', 'Pastry shop. Rated 4.7 on Google Maps (474 reviews).'),
  place('esbjerg-bakery-2', 'esbjerg', 'bakery', 'GuldBageren', 'Nørregade 73, Esbjerg, Denmark', '과자점. 구글 지도 평점 4.4(리뷰 351개).', 'Pastry shop. Rated 4.4 on Google Maps (351 reviews).'),
  place('esbjerg-bakery-3', 'esbjerg', 'bakery', 'Højvangs Bageri', 'Tarphagevej 53, Esbjerg, Denmark', '빵집. 구글 지도 평점 4.3(리뷰 330개).', 'Bakery. Rated 4.3 on Google Maps (330 reviews).'),
  place('esbjerg-bakery-4', 'esbjerg', 'bakery', 'Tarp Bageri', 'Tarp Byvej 49, Esbjerg, Denmark', '빵집. 구글 지도 평점 4.3(리뷰 495개).', 'Bakery. Rated 4.3 on Google Maps (495 reviews).'),
  place('esbjerg-cafe-1', 'esbjerg', 'cafe', 'Café Danmark', 'Vesterhavsgade 37, Esbjerg, Denmark', '카페. 구글 지도 평점 4.8(리뷰 612개).', 'Café. Rated 4.8 on Google Maps (612 reviews).'),
  place('esbjerg-cafe-2', 'esbjerg', 'cafe', 'Kaffesmeden', 'Smedegade 5, Esbjerg, Denmark', '카페. 구글 지도 평점 4.8(리뷰 694개).', 'Café. Rated 4.8 on Google Maps (694 reviews).'),
  place('esbjerg-cafe-3', 'esbjerg', 'cafe', 'Bean Machine', 'Kronprinsensgade 99, Esbjerg, Denmark', '카페. 구글 지도 평점 4.8(리뷰 165개).', 'Café. Rated 4.8 on Google Maps (165 reviews).'),
  place('esbjerg-cafe-4', 'esbjerg', 'cafe', 'TOVET - Café & Restaurant', 'Grådybet 71, Esbjerg, Denmark', '카페. 구글 지도 평점 4.7(리뷰 230개).', 'Café. Rated 4.7 on Google Maps (230 reviews).'),
  place('esbjerg-cafe-5', 'esbjerg', 'cafe', 'Cafe & Galleri Patricia', 'Stormgade 5, Esbjerg, Denmark', '카페. 구글 지도 평점 4.6(리뷰 129개).', 'Café. Rated 4.6 on Google Maps (129 reviews).'),

  // —— sonderborg: restaurants, bakeries and cafés (2026-11-28) ——
  place('sonderborg-fine_dining-1', 'sonderborg', 'fine_dining', 'Restaurant Syttende', 'Nørre Havnegade 25, Sønderborg, Denmark', '현대 요리 레스토랑. 미쉐린 1스타. 구글 지도 평점 4.9(리뷰 68개).', 'Modern cuisine restaurant. One MICHELIN star. Rated 4.9 on Google Maps (68 reviews).', { michelin: 'star1' }),
  place('sonderborg-fine_dining-2', 'sonderborg', 'fine_dining', 'Pronto Sønderborg (Shawarma House)', 'Store Rådhusgade 21, Sønderborg, Denmark', '샤와르마 식당. 구글 지도 평점 5.0(리뷰 339개).', 'Shawarma restaurant. Rated 5.0 on Google Maps (339 reviews).'),
  place('sonderborg-fine_dining-3', 'sonderborg', 'fine_dining', 'Toki Restaurant', 'Jernbanegade 47, Sønderborg, Denmark', '스시 레스토랑. 구글 지도 평점 4.6(리뷰 111개).', 'Sushi restaurant. Rated 4.6 on Google Maps (111 reviews).'),
  place('sonderborg-fine_dining-4', 'sonderborg', 'fine_dining', 'Restaurant Colosseum', 'Sønder Havnegade 24, Sønderborg, Denmark', '레스토랑. 구글 지도 평점 4.3(리뷰 1869개).', 'Restaurant. Rated 4.3 on Google Maps (1869 reviews).'),
  place('sonderborg-fine_dining-5', 'sonderborg', 'fine_dining', 'Torve-Hallen', 'Nørre Havnegade 28, Sønderborg, Denmark', '레스토랑. 구글 지도 평점 4.3(리뷰 2515개).', 'Restaurant. Rated 4.3 on Google Maps (2515 reviews).'),
  place('sonderborg-bakery-1', 'sonderborg', 'bakery', 'The City\'s Breadhouse', 'Møllegade 70, Sønderborg, Denmark', '빵집. 구글 지도 평점 4.5(리뷰 709개).', 'Bakery. Rated 4.5 on Google Maps (709 reviews).'),
  place('sonderborg-bakery-2', 'sonderborg', 'bakery', 'Lagkagehuset', 'Jernbanegade 28, Sønderborg, Denmark', '빵집. 구글 지도 평점 4.3(리뷰 442개).', 'Bakery. Rated 4.3 on Google Maps (442 reviews).'),
  place('sonderborg-cafe-1', 'sonderborg', 'cafe', 'Kislings', 'Perlegade 49, Sønderborg, Denmark', '카페. 구글 지도 평점 4.7(리뷰 855개).', 'Café. Rated 4.7 on Google Maps (855 reviews).'),
  place('sonderborg-cafe-2', 'sonderborg', 'cafe', 'Café Fika', 'Kastanie Allé 2, Sønderborg, Denmark', '카페. 구글 지도 평점 4.7(리뷰 304개).', 'Café. Rated 4.7 on Google Maps (304 reviews).'),
  place('sonderborg-cafe-3', 'sonderborg', 'cafe', 'Café Kjukken', 'Nørre Havnegade 15, Sønderborg, Denmark', '카페. 구글 지도 평점 4.6(리뷰 336개).', 'Café. Rated 4.6 on Google Maps (336 reviews).'),
  place('sonderborg-cafe-4', 'sonderborg', 'cafe', 'Iskonditoriet', 'Sønder Havnegade 16, Sønderborg, Denmark', '카페. 구글 지도 평점 4.6(리뷰 774개).', 'Café. Rated 4.6 on Google Maps (774 reviews).'),
  place('sonderborg-cafe-5', 'sonderborg', 'cafe', 'sprød.', 'Perlegade 12A, Sønderborg, Denmark', '카페. 구글 지도 평점 4.5(리뷰 91개).', 'Café. Rated 4.5 on Google Maps (91 reviews).'),

  // —— svendborg: restaurants, bakeries and cafés (2026-11-28) ——
  place('svendborg-fine_dining-1', 'svendborg', 'fine_dining', 'Restaurant Resumé', 'Lundevej 5, Svendborg, Denmark', '레스토랑. 구글 지도 평점 4.8(리뷰 478개).', 'Restaurant. Rated 4.8 on Google Maps (478 reviews).'),
  place('svendborg-fine_dining-2', 'svendborg', 'fine_dining', 'Thude\'s Restaurant & Vinbar', 'Frederiksgade 11A, Svendborg, Denmark', '와인 바 레스토랑. 구글 지도 평점 4.7(리뷰 158개).', 'Wine bar and restaurant. Rated 4.7 on Google Maps (158 reviews).'),
  place('svendborg-fine_dining-3', 'svendborg', 'fine_dining', 'Salig Simons Gaard', 'Brogade 37A, Svendborg, Denmark', '레스토랑. 구글 지도 평점 4.6(리뷰 392개).', 'Restaurant. Rated 4.6 on Google Maps (392 reviews).'),
  place('svendborg-fine_dining-4', 'svendborg', 'fine_dining', 'Restaurant Svendborgsund', 'Havnepladsen 5, Svendborg, Denmark', '덴마크 요리 식당. 구글 지도 평점 4.3(리뷰 1379개).', 'Danish restaurant. Rated 4.3 on Google Maps (1379 reviews).'),
  place('svendborg-bakery-1', 'svendborg', 'bakery', 'Bager Wendorff', 'Vestergade 165, Svendborg, Denmark', '빵집. 구글 지도 평점 4.3(리뷰 610개).', 'Bakery. Rated 4.3 on Google Maps (610 reviews).'),
  place('svendborg-bakery-2', 'svendborg', 'bakery', 'Lolo - Bakery & Bar', 'Jessens Mole 5A, Svendborg, Denmark', '빵집. 구글 지도 평점 4.3(리뷰 188개).', 'Bakery. Rated 4.3 on Google Maps (188 reviews).'),
  place('svendborg-cafe-1', 'svendborg', 'cafe', 'Café Rouge Svendborg', 'Møllergade 21, Svendborg, Denmark', '카페. 구글 지도 평점 4.7(리뷰 183개).', 'Café. Rated 4.7 on Google Maps (183 reviews).'),

  // —— aeroskobing: restaurants, bakeries and cafés (2026-11-28) ——
  place('aeroskobing-fine_dining-1', 'aeroskobing', 'fine_dining', 'Kraut & Koala', 'Ærøskøbing Havn 4, Ærøskøbing, Denmark', '레스토랑. 구글 지도 평점 5.0(리뷰 132개).', 'Restaurant. Rated 5.0 on Google Maps (132 reviews).'),
  place('aeroskobing-fine_dining-2', 'aeroskobing', 'fine_dining', 'Landbogården', 'Vestergade 54, Ærøskøbing, Denmark', '레스토랑. 구글 지도 평점 4.7(리뷰 251개).', 'Restaurant. Rated 4.7 on Google Maps (251 reviews).'),
  place('aeroskobing-fine_dining-3', 'aeroskobing', 'fine_dining', 'Restaurant MUMM', 'Søndergade 12, Ærøskøbing, Denmark', '레스토랑. 구글 지도 평점 4.5(리뷰 564개).', 'Restaurant. Rated 4.5 on Google Maps (564 reviews).'),
  place('aeroskobing-fine_dining-4', 'aeroskobing', 'fine_dining', 'Cafe På Torvet', 'Torvet 7, Ærøskøbing, Denmark', '레스토랑. 구글 지도 평점 4.5(리뷰 111개).', 'Restaurant. Rated 4.5 on Google Maps (111 reviews).'),
  place('aeroskobing-bakery-1', 'aeroskobing', 'bakery', 'Ærøskøbing Bageri', 'Vestergade 62, Ærøskøbing, Denmark', '빵집. 구글 지도 평점 4.3(리뷰 245개).', 'Bakery. Rated 4.3 on Google Maps (245 reviews).'),
  place('aeroskobing-cafe-1', 'aeroskobing', 'cafe', 'Den Gamle Købmandsgaard', 'Torvet 5, Ærøskøbing, Denmark', '카페. 구글 지도 평점 4.6(리뷰 329개).', 'Café. Rated 4.6 on Google Maps (329 reviews).'),

  // —— randers: restaurants, bakeries and cafés (2026-11-28) ——
  place('randers-fine_dining-1', 'randers', 'fine_dining', 'Østergade', 'Østergade 1, Randers, Denmark', '레스토랑. 구글 지도 평점 4.7(리뷰 274개).', 'Restaurant. Rated 4.7 on Google Maps (274 reviews).'),
  place('randers-fine_dining-2', 'randers', 'fine_dining', 'Bistroteket', 'Kongens Ege 4, Randers, Denmark', '비스트로. 구글 지도 평점 4.6(리뷰 469개).', 'Bistro. Rated 4.6 on Google Maps (469 reviews).'),
  place('randers-fine_dining-3', 'randers', 'fine_dining', 'Pincho Nation', 'Østergrave 4, Randers, Denmark', '타파스 바. 구글 지도 평점 4.6(리뷰 344개).', 'Tapas bar. Rated 4.6 on Google Maps (344 reviews).'),
  place('randers-fine_dining-4', 'randers', 'fine_dining', 'Restaurant det gamle apothek', 'Adelgade 2, Randers, Denmark', '레스토랑. 구글 지도 평점 4.6(리뷰 458개).', 'Restaurant. Rated 4.6 on Google Maps (458 reviews).'),
  place('randers-bakery-1', 'randers', 'bakery', 'Helsted Bageren', 'Helstedvej 1, Randers, Denmark', '빵집. 구글 지도 평점 4.6(리뷰 545개).', 'Bakery. Rated 4.6 on Google Maps (545 reviews).'),
  place('randers-bakery-2', 'randers', 'bakery', 'Hornbæk Bageri', 'Fladbrovej 21, Randers, Denmark', '빵집. 구글 지도 평점 4.3(리뷰 697개).', 'Bakery. Rated 4.3 on Google Maps (697 reviews).'),
  place('randers-bakery-3', 'randers', 'bakery', 'Hornbæk Bageri Randers', 'Bredstrupsgade 3, Randers, Denmark', '빵집. 구글 지도 평점 4.3(리뷰 194개).', 'Bakery. Rated 4.3 on Google Maps (194 reviews).'),
  place('randers-cafe-1', 'randers', 'cafe', 'Operaen Randers', 'Vester Kirkestræde 12, Randers, Denmark', '브라세리. 구글 지도 평점 4.7(리뷰 324개).', 'Brasserie. Rated 4.7 on Google Maps (324 reviews).'),
  place('randers-cafe-2', 'randers', 'cafe', 'Cafe Jens Otto', 'Stemannsgade 9C, Randers, Denmark', '카페. 구글 지도 평점 4.3(리뷰 669개).', 'Café. Rated 4.3 on Google Maps (669 reviews).'),

  // —— silkeborg: restaurants, bakeries and cafés (2026-11-28) ——
  place('silkeborg-fine_dining-1', 'silkeborg', 'fine_dining', 'Restaurant Piaf', 'Nygade 31, Silkeborg, Denmark', '파인 다이닝 레스토랑. 구글 지도 평점 4.8(리뷰 144개).', 'Fine-dining restaurant. Rated 4.8 on Google Maps (144 reviews).'),
  place('silkeborg-fine_dining-2', 'silkeborg', 'fine_dining', 'Restaurant Amsuwan’s', 'Søndergade 32, Silkeborg, Denmark', '태국 요리 레스토랑. 구글 지도 평점 4.7(리뷰 166개).', 'Thai restaurant. Rated 4.7 on Google Maps (166 reviews).'),
  place('silkeborg-fine_dining-3', 'silkeborg', 'fine_dining', 'Sabel - Restaurant og Bar', 'Hostrupsgade 35, Silkeborg, Denmark', '레스토랑. 구글 지도 평점 4.6(리뷰 113개).', 'Restaurant. Rated 4.6 on Google Maps (113 reviews).'),
  place('silkeborg-fine_dining-4', 'silkeborg', 'fine_dining', 'Restaurant Flammen', 'Søtorvet 25, Silkeborg, Denmark', '레스토랑. 구글 지도 평점 4.6(리뷰 339개).', 'Restaurant. Rated 4.6 on Google Maps (339 reviews).'),
  place('silkeborg-fine_dining-5', 'silkeborg', 'fine_dining', 'Evald - Brasserie & cafe', 'Papirfabrikken 10B, Silkeborg, Denmark', '브라세리. 구글 지도 평점 4.3(리뷰 907개).', 'Brasserie. Rated 4.3 on Google Maps (907 reviews).'),
  place('silkeborg-bakery-1', 'silkeborg', 'bakery', 'Brandt Brød', 'Søtorvet 17, Silkeborg, Denmark', '과자점. 구글 지도 평점 4.4(리뷰 253개).', 'Pastry shop. Rated 4.4 on Google Maps (253 reviews).'),
  place('silkeborg-cafe-1', 'silkeborg', 'cafe', 'Kaffebaren', 'Vestergade 23, Silkeborg, Denmark', '카페. 구글 지도 평점 4.8(리뷰 110개).', 'Café. Rated 4.8 on Google Maps (110 reviews).'),
  place('silkeborg-cafe-2', 'silkeborg', 'cafe', 'Kaffekanden', 'Nygade 4D, Silkeborg, Denmark', '카페. 구글 지도 평점 4.7(리뷰 104개).', 'Café. Rated 4.7 on Google Maps (104 reviews).'),
  place('silkeborg-cafe-3', 'silkeborg', 'cafe', 'Pladeshoppen - kaffe & spisebar', 'Nygade 22C, Silkeborg, Denmark', '카페. 구글 지도 평점 4.7(리뷰 95개).', 'Café. Rated 4.7 on Google Maps (95 reviews).'),
  place('silkeborg-cafe-4', 'silkeborg', 'cafe', 'Café Korn - Silkeborg', 'Torvet 5, Silkeborg, Denmark', '브라세리. 구글 지도 평점 4.3(리뷰 177개).', 'Brasserie. Rated 4.3 on Google Maps (177 reviews).'),

  // —— viborg: restaurants, bakeries and cafés (2026-11-28) ——
  place('viborg-fine_dining-1', 'viborg', 'fine_dining', 'Brygger Bauers Grotter', 'Sct. Mathias Gade 61, Viborg, Denmark', '레스토랑. 구글 지도 평점 4.7(리뷰 347개).', 'Restaurant. Rated 4.7 on Google Maps (347 reviews).'),
  place('viborg-fine_dining-2', 'viborg', 'fine_dining', 'OX-M', 'St. Sct. Mikkels Gade 21A, Viborg, Denmark', '레스토랑. 구글 지도 평점 4.7(리뷰 165개).', 'Restaurant. Rated 4.7 on Google Maps (165 reviews).'),
  place('viborg-fine_dining-3', 'viborg', 'fine_dining', 'Den Gyldne Okse', 'St. Sct. Peder Stræde 11, Viborg, Denmark', '레스토랑. 구글 지도 평점 4.5(리뷰 636개).', 'Restaurant. Rated 4.5 on Google Maps (636 reviews).'),
  place('viborg-fine_dining-4', 'viborg', 'fine_dining', 'Latinerly', 'Sct. Mathias Gade 78, Viborg, Denmark', '레스토랑. 구글 지도 평점 4.4(리뷰 1614개).', 'Restaurant. Rated 4.4 on Google Maps (1614 reviews).'),
  place('viborg-fine_dining-5', 'viborg', 'fine_dining', 'Nytorv 11', 'Nytorv 11, Viborg, Denmark', '레스토랑. 구글 지도 평점 4.4(리뷰 1209개).', 'Restaurant. Rated 4.4 on Google Maps (1209 reviews).'),
  place('viborg-bakery-1', 'viborg', 'bakery', 'Simpel Surdej', 'Fischers Pl. 2b, Viborg, Denmark', '빵집. 구글 지도 평점 4.8(리뷰 192개).', 'Bakery. Rated 4.8 on Google Maps (192 reviews).'),
  place('viborg-bakery-2', 'viborg', 'bakery', 'Søster Lagkage', 'Gravene 43, Viborg, Denmark', '케이크 가게. 구글 지도 평점 4.5(리뷰 500개).', 'Cake shop. Rated 4.5 on Google Maps (500 reviews).'),
  place('viborg-bakery-3', 'viborg', 'bakery', 'Houlkær Brød', 'Odshøjvej 1A, Viborg, Denmark', '빵집. 구글 지도 평점 4.4(리뷰 682개).', 'Bakery. Rated 4.4 on Google Maps (682 reviews).'),
  place('viborg-bakery-4', 'viborg', 'bakery', 'Bakery By Doktor', 'Farvervej 2, Viborg, Denmark', '빵집. 구글 지도 평점 4.3(리뷰 534개).', 'Bakery. Rated 4.3 on Google Maps (534 reviews).'),
  place('viborg-cafe-1', 'viborg', 'cafe', 'THRYSØE - The & Kaffebar', 'Gravene 7, Viborg, Denmark', '찻집. 구글 지도 평점 4.9(리뷰 121개).', 'Tea room. Rated 4.9 on Google Maps (121 reviews).'),
  place('viborg-cafe-2', 'viborg', 'cafe', 'Les Jeunes', 'Jernbanegade 2, Viborg, Denmark', '카페. 구글 지도 평점 4.5(리뷰 271개).', 'Café. Rated 4.5 on Google Maps (271 reviews).'),
  place('viborg-cafe-3', 'viborg', 'cafe', 'Café Baghuset', 'Fischers Pl. 6, Viborg, Denmark', '카페. 구글 지도 평점 4.4(리뷰 1480개).', 'Café. Rated 4.4 on Google Maps (1480 reviews).'),

  // —— ebeltoft: restaurants, bakeries and cafés (2026-11-28) ——
  place('ebeltoft-fine_dining-1', 'ebeltoft', 'fine_dining', 'Molskroen', 'Hovedgaden 16, Ebeltoft, Denmark', '현대 요리 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.6(리뷰 438개).', 'Modern cuisine restaurant. Listed in the MICHELIN Guide. Rated 4.6 on Google Maps (438 reviews).'),
  place('ebeltoft-fine_dining-2', 'ebeltoft', 'fine_dining', 'Manzana Tapas Bar', 'Adelgade 44, Ebeltoft, Denmark', '타파스 바. 구글 지도 평점 4.9(리뷰 162개).', 'Tapas bar. Rated 4.9 on Google Maps (162 reviews).'),
  place('ebeltoft-fine_dining-3', 'ebeltoft', 'fine_dining', 'Brødrenes Madbar', 'Kystvejen 137, Ebeltoft, Denmark', '레스토랑. 구글 지도 평점 4.8(리뷰 215개).', 'Restaurant. Rated 4.8 on Google Maps (215 reviews).'),
  place('ebeltoft-fine_dining-4', 'ebeltoft', 'fine_dining', 'Restaurant Støvlen', 'Adelgade 24, Ebeltoft, Denmark', '레스토랑. 구글 지도 평점 4.6(리뷰 391개).', 'Restaurant. Rated 4.6 on Google Maps (391 reviews).'),
  place('ebeltoft-fine_dining-5', 'ebeltoft', 'fine_dining', 'Restaurant Mellem Jyder', 'Juulsbakke 3, Ebeltoft, Denmark', '덴마크 요리 식당. 구글 지도 평점 4.4(리뷰 1619개).', 'Danish restaurant. Rated 4.4 on Google Maps (1619 reviews).'),
  place('ebeltoft-bakery-1', 'ebeltoft', 'bakery', 'Strandvejens Konditori', 'Vibæk Strandvej 12, Ebeltoft, Denmark', '과자점. 구글 지도 평점 4.6(리뷰 903개).', 'Pastry shop. Rated 4.6 on Google Maps (903 reviews).'),
  place('ebeltoft-cafe-1', 'ebeltoft', 'cafe', 'Go’ Kaffe', 'Havnevej 1, Ebeltoft, Denmark', '카페. 구글 지도 평점 5.0(리뷰 162개).', 'Café. Rated 5.0 on Google Maps (162 reviews).'),
  place('ebeltoft-cafe-2', 'ebeltoft', 'cafe', 'Café Sicilia', 'Adelgade 19, Ebeltoft, Denmark', '카페. 구글 지도 평점 4.6(리뷰 259개).', 'Café. Rated 4.6 on Google Maps (259 reviews).'),

  // —— frederikshavn: restaurants, bakeries and cafés (2026-11-28) ——
  place('frederikshavn-fine_dining-1', 'frederikshavn', 'fine_dining', 'KYSTFOLK', 'Lodsgade 8A, Frederikshavn, Denmark', '덴마크 요리 식당. 구글 지도 평점 5.0(리뷰 131개).', 'Danish restaurant. Rated 5.0 on Google Maps (131 reviews).'),
  place('frederikshavn-fine_dining-2', 'frederikshavn', 'fine_dining', 'Restaurant Sæson', 'Danmarksgade 69E, Frederikshavn, Denmark', '덴마크 요리 식당. 구글 지도 평점 4.8(리뷰 104개).', 'Danish restaurant. Rated 4.8 on Google Maps (104 reviews).'),
  place('frederikshavn-fine_dining-3', 'frederikshavn', 'fine_dining', 'Smørgåsen', 'Danmarksgade 59, Frederikshavn, Denmark', '덴마크 요리 식당. 구글 지도 평점 4.6(리뷰 706개).', 'Danish restaurant. Rated 4.6 on Google Maps (706 reviews).'),
  place('frederikshavn-fine_dining-4', 'frederikshavn', 'fine_dining', 'Bone\'s Frederikshavn', 'Havnegade 8, Frederikshavn, Denmark', '레스토랑. 구글 지도 평점 4.3(리뷰 1297개).', 'Restaurant. Rated 4.3 on Google Maps (1297 reviews).'),
  place('frederikshavn-bakery-1', 'frederikshavn', 'bakery', 'Bager Madsen', 'Vestergade 18A, Frederikshavn, Denmark', '빵집. 구글 지도 평점 4.5(리뷰 380개).', 'Bakery. Rated 4.5 on Google Maps (380 reviews).'),
  place('frederikshavn-cafe-1', 'frederikshavn', 'cafe', 'Kaffe Station', 'Danmarksgade 50A, Frederikshavn, Denmark', '카페. 구글 지도 평점 4.6(리뷰 355개).', 'Café. Rated 4.6 on Google Maps (355 reviews).'),
  place('frederikshavn-cafe-2', 'frederikshavn', 'cafe', 'Cafe\' Feen', 'Danmarksgade 5, Frederikshavn, Denmark', '카페. 구글 지도 평점 4.6(리뷰 477개).', 'Café. Rated 4.6 on Google Maps (477 reviews).'),
  place('frederikshavn-cafe-3', 'frederikshavn', 'cafe', 'Farmors Café', 'Danmarksgade 37, Frederikshavn, Denmark', '카페. 구글 지도 평점 4.3(리뷰 667개).', 'Café. Rated 4.3 on Google Maps (667 reviews).'),
  place('frederikshavn-cafe-4', 'frederikshavn', 'cafe', '2takt Café & Brasserie', 'Søndergade 18A, Frederikshavn, Denmark', '브라세리. 구글 지도 평점 4.4(리뷰 1122개).', 'Brasserie. Rated 4.4 on Google Maps (1122 reviews).'),

  // —— hirtshals: restaurants, bakeries and cafés (2026-11-28) ——
  place('hirtshals-fine_dining-1', 'hirtshals', 'fine_dining', 'Restaurant Villa Vest', 'Strandvejen 138, Lønstrup, Denmark', '뢴스트루프에 있는 창작 요리 레스토랑. 미쉐린 1스타. 구글 지도 평점 4.5(리뷰 424개).', 'Creative restaurant in Lønstrup. One MICHELIN star. Rated 4.5 on Google Maps (424 reviews).', { michelin: 'star1' }),
  place('hirtshals-fine_dining-2', 'hirtshals', 'fine_dining', 'Restaurant Abstrakt', 'Sydvestkajen 7a, Hirtshals, Denmark', '레스토랑. 구글 지도 평점 4.8(리뷰 306개).', 'Restaurant. Rated 4.8 on Google Maps (306 reviews).'),
  place('hirtshals-fine_dining-3', 'hirtshals', 'fine_dining', 'Hirtshals Fiskehus', 'Sydvestkajen 7, Hirtshals, Denmark', '해산물 레스토랑. 구글 지도 평점 4.5(리뷰 3700개).', 'Seafood restaurant. Rated 4.5 on Google Maps (3700 reviews).'),
  place('hirtshals-fine_dining-4', 'hirtshals', 'fine_dining', 'Cafe Møller', 'Havnegade 7, Hirtshals, Denmark', '레스토랑. 구글 지도 평점 4.6(리뷰 713개).', 'Restaurant. Rated 4.6 on Google Maps (713 reviews).'),
  place('hirtshals-fine_dining-5', 'hirtshals', 'fine_dining', 'normann\'s', 'Nørregade 23, Hirtshals, Denmark', '레스토랑. 구글 지도 평점 4.5(리뷰 384개).', 'Restaurant. Rated 4.5 on Google Maps (384 reviews).'),
  place('hirtshals-bakery-1', 'hirtshals', 'bakery', 'KonditorBager Hirtshals', 'Jyllandsgade 4, Hirtshals, Denmark', '빵집. 구글 지도 평점 4.5(리뷰 356개).', 'Bakery. Rated 4.5 on Google Maps (356 reviews).'),
  place('hirtshals-cafe-1', 'hirtshals', 'cafe', 'Lilleheden Cafe & Restaurant', 'Hjørringgade 2, Hirtshals, Denmark', '카페. 구글 지도 평점 4.3(리뷰 2273개).', 'Café. Rated 4.3 on Google Maps (2273 reviews).'),

  // —— thisted: restaurants, bakeries and cafés (2026-11-28) ——
  place('thisted-fine_dining-1', 'thisted', 'fine_dining', 'Restaurant TRI', 'Vesterhavsvej 5a, Agger, Denmark', '아게르에 있는 창작 요리 레스토랑. 미쉐린 1스타. 구글 지도 평점 4.9(리뷰 55개).', 'Creative restaurant in Agger. One MICHELIN star. Rated 4.9 on Google Maps (55 reviews).', { michelin: 'star1' }),
  place('thisted-fine_dining-2', 'thisted', 'fine_dining', 'Fiskehuset Thisted', 'Havnen 31, Thisted, Denmark', '해산물 레스토랑. 구글 지도 평점 4.5(리뷰 783개).', 'Seafood restaurant. Rated 4.5 on Google Maps (783 reviews).'),
  place('thisted-fine_dining-3', 'thisted', 'fine_dining', 'Cafe Baghuset', 'Vestergade 22, Thisted, Denmark', '레스토랑. 구글 지도 평점 4.4(리뷰 559개).', 'Restaurant. Rated 4.4 on Google Maps (559 reviews).'),
  place('thisted-bakery-1', 'thisted', 'bakery', 'Munkens Bageri', 'Vestergade 59, Thisted, Denmark', '빵집. 구글 지도 평점 4.3(리뷰 293개).', 'Bakery. Rated 4.3 on Google Maps (293 reviews).'),
  place('thisted-cafe-1', 'thisted', 'cafe', 'Alina\'s', 'Vestergade 30, Thisted, Denmark', '카페. 구글 지도 평점 4.7(리뷰 118개).', 'Café. Rated 4.7 on Google Maps (118 reviews).'),
]
