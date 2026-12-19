import { place } from './placeFactory'
import type { Place } from '../types'

export const placesFRExtra: Place[] = [
  // —— paris ——
  place('paris-fine_dining-1', 'paris', 'fine_dining', 'Arpège', '84 Rue de Varenne, 75007 Paris, France', '셰프 알랭 파사르의 채소 중심 미쉐린 3스타 레스토랑. 주말은 쉽니다.', 'Three-Michelin-star vegetable-led restaurant of chef Alain Passard; closed at weekends.', { michelin: 'star3', image: '/places/paris-fine_dining-1.jpg' }),
  place('paris-fine_dining-2', 'paris', 'fine_dining', 'Le Comptoir du Relais', '9 Carrefour de l’Odéon, 75006 Paris, France', '오데옹 교차로의 비스트로. 미쉐린 가이드에 실려 있고 매일 정오부터 밤까지 엽니다.', 'Bistro on the Carrefour de l’Odéon, listed in the MICHELIN Guide, open daily from noon until late.', { image: '/places/paris-fine_dining-2.jpg' }),
  place('paris-fine_dining-3', 'paris', 'fine_dining', 'Septime', '80 Rue de Charonne, 75011 Paris, France', '샤론 거리의 미쉐린 1스타 레스토랑. 제철 코스를 내고 주말은 쉽니다.', 'Michelin one-star restaurant on Rue de Charonne serving seasonal tasting menus; closed weekends.', { michelin: 'star1' }),
  place('paris-fine_dining-4', 'paris', 'fine_dining', 'Bouillon Chartier', '7 Rue du Faubourg Montmartre, 75009 Paris, France', '1896년 문을 연 부용 식당. 아르누보 실내가 사적으로 지정돼 있고 예약 없이 줄을 서며 저렴한 프랑스 가정식을 냅니다.', 'Bouillon dining hall opened in 1896, with a listed Art Nouveau interior; no reservations, inexpensive classic French dishes.', { image: '/places/paris-fine_dining-4.jpg' }),
  place('paris-fine_dining-5', 'paris', 'fine_dining', 'L\'Ami Jean', '27 Rue Malar, 75007 Paris', '바스크 감성 비스트로.', 'Basque-spirited bistro.', { image: '/places/paris-fine_dining-5.jpg' }),
  place('paris-bakery-1', 'paris', 'bakery', 'Du Pain et des Idées', '34 Rue Yves Toudic, 75010 Paris, France', '생마르탱 운하 근처, 1875년부터 빵집이던 역사 기념물 가게. 팽 데 자미와 에스카르고(달팽이 모양 페이스트리)가 대표이고 주말은 쉽니다.', 'Bakery near Canal Saint-Martin in a listed shop dating from 1875, known for its pain des amis and escargot pastries; closed weekends.'),
  place('paris-bakery-2', 'paris', 'bakery', 'Poilâne', '38 Rue Debelleyme, 75003 Paris, France', '마레 지구의 푸알란 빵집 겸 카페. 둥근 사워도우 빵과 함께 빵을 곁들인 식사 메뉴가 있습니다. 월요일은 쉽니다.', 'Poilâne bakery-café in the Marais, with its round sourdough loaves and a bread-based dining menu; closed Mondays.', { image: '/places/paris-bakery-2.jpg' }),
  place('paris-bakery-3', 'paris', 'bakery', 'Stohrer', '51 Rue Montorgueil, 75002 Paris, France', '1730년 문을 연 파리에서 가장 오래된 제과점. 바바 오 럼이 대표이고 실내 장식이 역사 기념물입니다.', 'Paris’s oldest pâtisserie, founded in 1730, known for its baba au rhum, with a listed historic interior.', { image: '/places/paris-bakery-3.jpg' }),
  place('paris-bakery-4', 'paris', 'bakery', 'Blé Sucré', '7 Rue Antoine Vollon, 75012 Paris, France', '레드뤼롤랭 역 근처 광장 앞의 작은 빵집. 크루아상·팽오쇼콜라·레몬 타르트가 있고 월요일은 쉽니다.', 'Pocket-sized bakery facing a square near Ledru-Rollin, with croissants, pain au chocolat and lemon tart; closed Mondays.'),
  place('paris-bakery-5', 'paris', 'bakery', 'Boulangerie Utopie', '20 Rue Jean-Pierre Timbaud, 75011 Paris, France', '2024년 파리 바게트 대회 우승 빵집. 창의적인 비에누아즈리가 있고 월요일은 쉽니다.', 'Winner of the 2024 best-baguette competition in Paris, also known for inventive viennoiserie; closed Mondays.'),
  place('paris-bakery-6', 'paris', 'bakery', 'Ladurée Royale', '16 Rue Royale, 75008 Paris, France', '1862년 빵집으로 시작한 라뒤레의 본점 찻집. 마카롱이 대표이고 2층이 옛 살롱 드 테입니다.', 'Ladurée’s original tearoom, a bakery founded in 1862, famous for macarons; the upstairs rooms are the historic salon de thé.', { image: '/places/paris-bakery-6.jpg' }),
  place('paris-cafe-1', 'paris', 'cafe', 'Café de Flore', '172 Boulevard Saint-Germain, 75006 Paris, France', '1887년 문을 연 생제르맹의 카페. 사르트르와 보부아르가 글을 쓰던 곳이고 핫초콜릿이 유명합니다.', 'Saint-Germain café opened in 1887 where Sartre and Beauvoir wrote, known for its hot chocolate.', { image: '/places/paris-cafe-1.jpg' }),
  place('paris-cafe-3', 'paris', 'cafe', 'Coutume Café', '47 Rue de Babylone, 75007 Paris, France', '2011년 문을 연 파리 스페셜티 커피 1세대 로스터리 카페. 주말 브런치가 인기라 예약을 권합니다.', 'Pioneering Paris specialty roastery café opened in 2011; weekend brunch is popular, so book ahead.', { image: '/places/paris-cafe-3.jpg' }),
  place('paris-cafe-4', 'paris', 'cafe', 'Café Kitsuné', '32 Avenue de l’Opéra, 75002 Paris, France', '패션 브랜드 메종 키츠네의 카페. 매일 엽니다.', 'Café of fashion label Maison Kitsuné; open daily.', { image: '/places/paris-cafe-4.jpg' }),
  place('paris-cafe-5', 'paris', 'cafe', 'Ten Belles', '10 Rue de la Grange aux Belles, 75010 Paris, France', '생마르탱 운하 옆의 스페셜티 커피 카페. 2012년 문을 열었고 스콘·케이크 등 구움과자도 있습니다.', 'Specialty coffee café just off the Canal Saint-Martin, open since 2012, with scones, cakes and other bakes.', { image: '/places/paris-cafe-5.jpg' }),
  place('paris-korean-1', 'paris', 'korean', 'La Table de Mee', '6 Rue des Ciseaux, 75006 Paris', '생제르맹 시조 거리의 한식당. 미쉐린 가이드에 실려 있고 월요일은 쉽니다.', 'Korean restaurant on Rue des Ciseaux in Saint-Germain, listed in the MICHELIN Guide; closed Mondays.'),
  place('paris-korean-2', 'paris', 'korean', 'Guibine', '44 Rue Sainte-Anne, 75002 Paris, France', '생트안 거리의 한국식 바비큐 식당. 비빔밥·김치도 있고 예약 없이 줄을 섭니다. 월요일 휴무.', 'Korean barbecue on rue Sainte-Anne, also serving bibimbap and homemade kimchi; no reservations, closed Mondays.', { image: '/places/paris-korean-2.jpg' }),
  place('paris-korean-3', 'paris', 'korean', 'MariMari', "23 Rue d'Antin, 75002 Paris, France", '김밥 전문 길거리 음식점. 불고기·김치·채식 김밥 등이 있고 포장도 됩니다.', 'Kimbap street-food counter with bulgogi, kimchi and vegetarian rolls, to eat in at a few tables or take away.'),
  place('paris-korean-4', 'paris', 'korean', 'K-CHIMAEK', '139 Rue de Tolbiac, 75013 Paris, France', '뷰트오카유 근처 톨비아크 거리의 한국식 프라이드치킨 가게. 덮밥·버거도 있습니다.', 'Korean fried chicken shop on rue de Tolbiac near the Butte-aux-Cailles, also serving rice bowls and burgers.'),
  place('paris-korean-5', 'paris', 'korean', 'Kim Chi', '5 Rue de Louvois, 75002 Paris, France', '루부아 거리의 한식당. 일요일과 화·수요일 점심은 쉽니다.', 'Korean restaurant on rue de Louvois; closed Sundays and Tuesday and Wednesday lunchtimes.'),

  // —— lyon ——
  place('lyon-fine_dining-1', 'lyon', 'fine_dining', 'La Mère Brazier', '12 Rue Royale, 69001 Lyon', '리옹의 역사적인 미쉐린 2스타 레스토랑. 여는 날이 적으니 미리 확인하세요.', 'Historic two-Michelin-star restaurant in Lyon; open few days, so check ahead.', { michelin: 'star2', image: '/places/lyon-fine_dining-1.jpg' }),
  place('lyon-fine_dining-2', 'lyon', 'fine_dining', 'Café des Fédérations', '8 Rue du Major Martin, 69001 Lyon', '1872년에 문을 연 테로 광장 근처의 리옹 부숑. 크넬 같은 리옹 요리와 오늘의 메뉴가 있고 매일 엽니다.', 'Lyon bouchon near Place des Terreaux, founded 1872, serving classics such as quenelles and a daily menu; open daily.', { image: '/places/lyon-fine_dining-2.jpg' }),
  place('lyon-fine_dining-3', 'lyon', 'fine_dining', "Le Poêlon d'Or", "29 Rue des Remparts d'Ainay, 69002 Lyon", '1860년 와인 가게에서 시작한 아네 지구의 부숑. 크넬과 럼 바바가 있고 화~토요일에 엽니다.', 'Bouchon in the Ainay quarter, a wine counter founded in 1860, serving quenelles and rum baba; open Tuesday to Saturday.'),
  place('lyon-fine_dining-4', 'lyon', 'fine_dining', 'Bouchon Les Lyonnais', '19 Rue de la Bombarde, 69005 Lyon', '푸르비에르 언덕 아래 비외 리옹의 부숑. 타블리에 드 사푀르·크넬·프랄린 타르트가 있습니다.', 'Bouchon in Vieux Lyon below Fourvière, with tablier de sapeur, quenelles and praline tart.'),
  place('lyon-bakery-1', 'lyon', 'bakery', 'Boulangerie du Palais', '8 Rue du Palais de Justice, 69005 Lyon, France', '생장 지구의 빵집. 2023년 제과사 세바스티앵 부이예가 인수했고 분홍 프랄린 브리오슈·타르트가 대표입니다. 주말엔 줄이 깁니다.', 'Bakery in the Saint-Jean quarter taken over by pastry chef Sébastien Bouillet in 2023, known for pink praline brioche and tart; long weekend queues.', { image: '/places/lyon-bakery-1.jpg' }),
  place('lyon-bakery-2', 'lyon', 'bakery', 'Boulangerie Saint Paul', '8 Place Saint-Paul, 69005 Lyon, France', '비외 리옹 생폴 광장의 빵집. 팽오쇼콜라와 키슈·샌드위치가 있습니다.', 'Bakery on Place Saint-Paul in Vieux Lyon with pain au chocolat, quiches and sandwiches.'),
  place('lyon-bakery-3', 'lyon', 'bakery', 'Pralus La Boulangerie', '18 Quai Saint-Antoine, 69002 Lyon, France', '초콜릿 가문 프랄뤼가 2024년 리옹에 처음 연 빵집. 유기농 사워도우 빵을 무게로 팔고 강변 테라스가 있습니다.', 'The Pralus chocolate family’s first Lyon bakery (2024), selling organic sourdough loaves by weight, with a small riverside terrace.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Pralus%20La%20Boulangerie&query_place_id=ChIJ20ePfm_r9EcR0LHNoDrxV0Y' }),
  place('lyon-bakery-4', 'lyon', 'bakery', 'Aux Merveilleux De Fred', '32 Rue Grenette, 69002 Lyon, France', '머랭 케이크 메르베유로 알려진 제과 체인의 리옹 매장. 브리오슈도 있고 좌석은 없습니다.', 'Lyon branch of the pastry chain known for meringue merveilleux, also selling brioche; no seating.', { image: '/places/lyon-bakery-4.jpg' }),
  place('lyon-bakery-5', 'lyon', 'bakery', 'partisan boulanger', "2 Rue du Chariot d'Or, 69004 Lyon, France", '크루아루스의 빵집. 카무트·외알밀 등 옛 곡물 사워도우 빵을 굽습니다.', 'Croix-Rousse bakery baking sourdough loaves from heritage grains such as khorasan and einkorn.'),
  place('lyon-cafe-1', 'lyon', 'cafe', 'Slake Coffee House', '9 Rue de l\'Ancienne Préfecture, 69002 Lyon, France', '리옹 초기 스페셜티 커피숍 중 하나. 직접 만든 페이스트리가 있고 뒤쪽 방은 노트북 작업하기 좋습니다.', 'One of Lyon’s early specialty coffee shops, with homemade pastries and a back room good for laptop work.'),
  place('lyon-cafe-2', 'lyon', 'cafe', 'Puzzle Café', '1 Rue des Estrées, 69005 Lyon', '비외 리옹으로 옮긴 스페셜티 커피 카페. 수~일요일에 엽니다.', 'Specialty coffee café, now in Vieux Lyon; open Wednesday to Sunday.'),
  place('lyon-cafe-3', 'lyon', 'cafe', 'Café Mokxa', '5 Rue Bellecordière, 69002 Lyon', '2011년에 문을 연 리옹 로스터리 목사의 플래그십 카페. 에스프레소·카푸치노·필터를 한 번에 맛보는 세트가 있습니다.', 'Flagship café of Lyon roaster Mokxa, opened in 2011, with a trio of espresso, cappuccino and filter.'),

  // —— marseille ——
  place('marseille-fine_dining-1', 'marseille', 'fine_dining', 'Le Petit Nice Passedat', '17 Rue des Braves Anse de Maldormé, 13007 Marseille', '말도르메 해안의 미쉐린 3스타 해산물 레스토랑. 일·월요일은 쉽니다.', 'Three-Michelin-star seafood restaurant on the Anse de Maldormé; closed Sundays and Mondays.', { michelin: 'star3', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Le%20Petit%20Nice%20Passedat&query_place_id=ChIJOx6X5XrHyRIROex6seNwP_c' }),
  place('marseille-fine_dining-2', 'marseille', 'fine_dining', 'Une Table au Sud', '2 Quai du Port, 13002 Marseille', '구항구가 보이는 미쉐린 1스타 레스토랑. 일·월요일은 쉽니다.', 'One-Michelin-star restaurant overlooking the Old Port; closed Sundays and Mondays.', { michelin: 'star1' }),
  place('marseille-fine_dining-3', 'marseille', 'fine_dining', 'Chez Madie Les Galinettes', '138 Quai du Port, 13002 Marseille', '구항구 앞의 프로방스 가정식 식당. 부야베스와 고기·생선 요리가 있고 항구 쪽 테라스가 있습니다.', 'Traditional Provençal restaurant on the Old Port with bouillabaisse and meat and fish dishes, and a harbour terrace.'),
  place('marseille-fine_dining-4', 'marseille', 'fine_dining', 'Chez Fonfon', '140 Rue du Vallon des Auffes, 13007 Marseille', '발롱 데 조프 어촌 포구의 1952년 가족 식당. 부야베스로 알려져 있고 미쉐린 가이드에 실려 있습니다.', 'Family restaurant (1952) in the Vallon des Auffes fishing cove, known for bouillabaisse and listed in the MICHELIN Guide.', { image: '/places/marseille-fine_dining-4.jpg' }),
  place('marseille-fine_dining-5', 'marseille', 'fine_dining', 'Restaurant Péron', '56 Corniche Président John Fitzgerald Kennedy, 13007 Marseille', '1885년부터 식당이 있던 코르니슈 해안의 지중해 요리 레스토랑. 프리울 섬과 이프 성이 보이는 테라스가 있고 일·월요일은 쉽니다.', 'Mediterranean restaurant on the Corniche, a dining spot since 1885, with terrace views of the Frioul islands and Château d’If; closed Sundays and Mondays.'),
  place('marseille-bakery-1', 'marseille', 'bakery', 'Le Four des Navettes', '136 Rue Sainte, 13007 Marseille, France', '1781년에 문을 연 마르세유에서 가장 오래된 빵집. 18세기 아치형 화덕에서 나베트 과자만 굽고, 매년 성촉절엔 대주교가 화덕을 축복합니다.', 'Marseille’s oldest bakery (1781), baking only navette biscuits in its 18th-century vaulted oven, blessed each Candlemas by the archbishop.', { image: '/places/marseille-bakery-1.jpg' }),
  place('marseille-bakery-2', 'marseille', 'bakery', 'Le Bar à Pain MARSEILLE', '18 Cours Joseph Thierry, 13001 Marseille', '유기농 밀가루 사워도우 빵을 굽는 빵집 겸 카페. 브리오슈·샌드위치·타르트도 있고 일·월요일은 쉽니다.', 'Bakery-café baking organic-flour sourdough, plus brioche, sandwiches and tarts; closed Sundays and Mondays.'),
  place('marseille-cafe-1', 'marseille', 'cafe', 'Sylvain Depuichaffray', '66 Rue Grignan, 13006 Marseille, France', '2004년에 문을 연 제과점 겸 찻집. 밀푀유와 피낭시에가 대표이고 샐러드·샌드위치도 있습니다. 일요일은 쉽니다.', 'Pâtisserie and tearoom opened in 2004, known for millefeuille and financiers, with salads and sandwiches too; closed Sundays.'),
  place('marseille-cafe-2', 'marseille', 'cafe', 'Torréfaction Noailles', '56 la Canebière, 13001 Marseille', '카네비에르 거리의 커피 로스터 가게 겸 카페. 커피·차·초콜릿·과자를 매장에서 먹거나 살 수 있습니다.', 'Coffee roaster’s shop and café on La Canebière, selling coffee, tea, chocolate and sweets to enjoy in or take away.'),
  place('marseille-korean-1', 'marseille', 'korean', 'Mamaco – Madame Corée', '14 Rue Corneille, 13001 Marseille', '오페라 극장 근처의 한식당. 비빔밥·김치·한국식 고기구이가 있고 수요일은 쉽니다.', 'Korean restaurant near the Opéra with bibimbap, kimchi and Korean barbecue; closed Wednesdays.'),
  place('marseille-korean-2', 'marseille', 'korean', 'Busan', '6 Rue du Rouet, 13006 Marseille', '카스텔란 근처의 한식당. 한국식 고기구이가 중심이고 비빔밥·불고기·떡볶이도 있습니다. 일요일은 쉽니다.', 'Korean restaurant near Castellane focusing on Korean barbecue, with bibimbap, bulgogi and tteokbokki; closed Sundays.'),

  // —— nice ——
  place('nice-fine_dining-1', 'nice', 'fine_dining', 'Le Chantecler', '37 Promenade des Anglais, 06000 Nice', '영국인 산책로의 호텔 네그레스코 안 미쉐린 1스타 레스토랑.', 'Michelin one-star restaurant inside the Hôtel Negresco on the Promenade des Anglais.', { michelin: 'star1' }),
  place('nice-fine_dining-2', 'nice', 'fine_dining', 'Chez Pipo', '13 Rue Bavastro, 06300 Nice', '구항구 근처의 소카(병아리콩 전병) 식당. 장작불 돌화덕에 굽고 피살라디에르도 있습니다. 월·화요일은 쉽니다.', 'Socca (chickpea pancake) restaurant near the old port, baked in a wood-fired stone oven, with pissaladière too; closed Mondays and Tuesdays.', { image: '/places/nice-fine_dining-2.jpg' }),
  place('nice-fine_dining-3', 'nice', 'fine_dining', "Chez Thérésa", '28 Rue Droite, 06300 Nice', '1925년부터 영업한 구시가의 소카 가게. 장작 화덕에 굽고 살레야 시장에서도 팝니다. 월요일은 쉽니다.', 'Socca shop in Vieux Nice since 1925, baked in a wood oven and also sold at the Cours Saleya market; closed Mondays.'),
  place('nice-fine_dining-4', 'nice', 'fine_dining', "La Socca d'Or", '45 Rue Bonaparte, 06300 Nice', '1989년부터 영업한 구시가의 니스 요리 식당. 장작 화덕 소카·피살라디에르·파르시가 있고 수·일요일은 쉽니다.', 'Niçoise restaurant in the old town since 1989 with wood-fired socca, pissaladière and farcis; closed Wednesdays and Sundays.'),
  place('nice-bakery-1', 'nice', 'bakery', 'Pâtisserie Canet', '25 Boulevard Gambetta, 06000 Nice, France', '1927년부터 감베타 대로에서 영업한 제과점. 찻집 공간이 있고 일요일은 쉽니다.', 'Pâtisserie on Boulevard Gambetta since 1927, with a tearoom corner; closed Sundays.'),
  place('nice-bakery-2', 'nice', 'bakery', 'Boulangerie Jeannot', '8 Rue Saint-François de Paule, 06300 Nice', '구시가 오페라 극장 근처의 빵집. 비에누아즈리와 빵이 있고 매일 엽니다.', 'Bakery near the Opéra in Vieux Nice with viennoiserie and breads; open daily.'),
  place('nice-cafe-1', 'nice', 'cafe', 'Mama Baker', '13 Rue de Lépante, 06000 Nice, France', '유기농 사워도우 빵집 겸 카페. 시나몬롤과 비에누아즈리, 에스프레소가 있습니다. 일요일은 쉽니다.', 'Organic sourdough bakery-café with cinnamon rolls, viennoiserie and espresso; closed Sundays.'),
  place('nice-cafe-2', 'nice', 'cafe', 'Maison Karlie', '36 Rue Pastorelli, 06000 Nice', '구시가 근처의 작은 카페. 지역에서 볶은 원두로 필터 커피를 내고, 직접 구운 마들렌·피낭시에와 브런치가 있습니다.', 'Small café near the old town serving filter coffee from locally roasted beans, homemade madeleines and financiers, and brunch.'),

  // —— bordeaux ——
  place('bordeaux-fine_dining-1', 'bordeaux', 'fine_dining', 'Le Cent 33', '133 Rue du Jardin public, 33000 Bordeaux', '보르도의 미쉐린 1스타 레스토랑. 일·월요일은 쉽니다.', 'One-Michelin-star restaurant in Bordeaux; closed Sundays and Mondays.', { michelin: 'star1' }),
  place('bordeaux-fine_dining-2', 'bordeaux', 'fine_dining', 'La Tupina', '6 Rue Porte de la Monnaie, 33000 Bordeaux', '벽난로 불에 고기를 굽는 남서부 요리 식당. 미쉐린 가이드에 실려 있습니다.', 'South-West French restaurant cooking meat over an open hearth, listed in the MICHELIN Guide.', { image: '/places/bordeaux-fine_dining-2.jpg' }),
  place('bordeaux-fine_dining-3', 'bordeaux', 'fine_dining', 'Le Bouchon Bordelais', '2 Rue Courbin, 33000 Bordeaux', '중심가의 작은 비스트로. 제철 메뉴가 자주 바뀌고 4코스 정식이 있습니다. 일·월요일은 쉬고 예약을 권합니다.', 'Small central bistro with a frequently changing seasonal menu and a four-course set; closed Sundays and Mondays, booking advised.'),
  place('bordeaux-bakery-1', 'bordeaux', 'bakery', 'Cassonade', '53 Rue Saint-James, 33000 Bordeaux, France', '그로스 클로슈 종탑 건물의 카늘레 가게. 럼·바닐라·초콜릿·비건 카늘레가 있고 매일 엽니다.', 'Cannelé shop in the Grosse Cloche gate with rum, vanilla, chocolate and vegan cannelés; open daily.', { image: '/places/bordeaux-bakery-1.jpg' }),
  place('bordeaux-bakery-2', 'bordeaux', 'bakery', 'Boulangerie Louis Lamour', '7 Rue Ravez, 33000 Bordeaux', '중심가의 빵집. 시골빵·덴마크 페이스트리·쇼콜라틴이 있고 일요일은 쉽니다. 빵은 일찍 떨어집니다.', 'Central bakery with pain de campagne, Danish pastries and chocolatines; closed Sundays; bread sells out early.'),
  place('bordeaux-cafe-1', 'bordeaux', 'cafe', 'Goûtu par Oven Heaven', '51 Cours de la Marne, 33000 Bordeaux, France', '카퓌생 지구의 제과점 겸 스페셜티 커피 카페. 형제가 운영하며 커피는 직접 볶습니다. 시나몬롤·플랑·쇼콜라틴이 있고 월요일은 쉽니다.', 'Pastry and specialty coffee shop in the Capucins district run by two brothers who roast their own coffee; cinnamon rolls, flan and chocolatines; closed Mondays.'),
  place('bordeaux-cafe-2', 'bordeaux', 'cafe', 'Black List Café', '27 Place Pey Berland, 33000 Bordeaux', '페이 베를랑 광장의 작은 스페셜티 커피 카페. 필터 커피와 브런치, 직접 구운 쿠키가 있습니다.', 'Small specialty coffee café on Place Pey-Berland with filter coffee, brunch and house-baked cookies.'),
  place('bordeaux-korean-1', 'bordeaux', 'korean', 'Mokoji Grill', '45 Rue du Pas Saint Georges, 33000 Bordeaux', '한국식 고기구이 식당. 큰 철판에 고기와 채소를 함께 굽고 비빔밥·김치도 있습니다. 오픈테이블로 예약할 수 있습니다.', 'Korean barbecue restaurant grilling meat and vegetables on a large shared pan, plus bibimbap and kimchi; bookable on OpenTable.'),

  // —— colmar ——
  place('colmar-fine_dining-1', 'colmar', 'fine_dining', 'JY\'S', '3 Allée du Champ de Mars, 68000 Colmar', '셰프 장이브 실링제의 미쉐린 2스타 레스토랑입니다.', 'Two-Michelin-star restaurant of chef Jean-Yves Schillinger.', { michelin: 'star2' }),
  place('colmar-fine_dining-2', 'colmar', 'fine_dining', 'L\'Atelier du Peintre', '1 Rue Schongauer, 68000 Colmar', '구시가 골목의 미쉐린 1스타 레스토랑입니다.', 'One-Michelin-star restaurant in an old-town lane.', { michelin: 'star1' }),
  // —— strasbourg ——
  place('strasbourg-fine_dining-1', 'strasbourg', 'fine_dining', 'Chez Yvonne – S’Burjerstuewel', '10 Rue du Sanglier, 67000 Strasbourg', '대성당 근처의 오래된 알자스 전통 윈스튜브. 피노 누아로 조린 돼지 볼살이 대표 메뉴이고 미쉐린 가이드에 실려 있습니다.', 'Long-established Alsatian winstub near the cathedral, known for pork cheeks braised in pinot noir; listed in the MICHELIN Guide.', { image: '/places/strasbourg-fine_dining-1.jpg' }),
  place('strasbourg-fine_dining-2', 'strasbourg', 'fine_dining', 'Le Tire-Bouchon', '5 Rue des Tailleurs de Pierre, 67000 Strasbourg', '대성당 근처 마로키 거리 쪽의 알자스 전통 윈스튜브. 베코프·학센·비벨레스케스 등을 냅니다.', 'Traditional Alsatian winstub near the cathedral on the rue du Maroquin side, serving baeckeoffe, ham knuckle and bibeleskäs.', { image: '/places/strasbourg-fine_dining-2.jpg' }),
  place('strasbourg-fine_dining-3', 'strasbourg', 'fine_dining', 'Winstub Zuem Strissel', '5 Place de la Grande Boucherie, 67000 Strasbourg', '그랑드 부슈리 광장의 오래된 윈스튜브. 1385년 여관이던 건물로, 타르트 플랑베·슈크루트 등 알자스 요리를 냅니다.', 'Old winstub on Place de la Grande Boucherie, in a building that was an inn by 1385, serving tarte flambée, choucroute and other Alsatian dishes.'),
  place('strasbourg-fine_dining-4', 'strasbourg', 'bakery', "L'Atelier 116", '116 Grand Rue, 67000 Strasbourg', '그랑뤼 거리의 동네 베이커리. 빵과 페이스트리를 냅니다.', 'Neighbourhood bakery on the Grand Rue, selling bread and pastries.'),
  place('strasbourg-bakery-1', 'strasbourg', 'bakery', 'La Gare\'Mandise', '8 Place de la Gare, 67000 Strasbourg, France', '스트라스부르역 앞 광장의 베이커리 겸 찻집. 쿠인아망·브레첼·알자스 빵이 있고 일요일 오후는 쉽니다.', 'Bakery and tea room facing the station square, with kouign-amann, pretzels and Alsatian breads; closed Sunday afternoons.'),
  place('strasbourg-bakery-2', 'strasbourg', 'bakery', "L'Eden Libre de Gluten Strasbourg", '15 Place du Temple Neuf, 67000 Strasbourg, France', '탕플뇌프 광장의 글루텐프리 전문 베이커리 겸 찻집. 빵·키슈·에클레르 등을 모두 글루텐 없이 만듭니다.', 'Entirely gluten-free bakery and tea room on Place du Temple Neuf, with bread, quiches, éclairs and more.'),
  place('strasbourg-bakery-3', 'strasbourg', 'bakery', 'Au Pain De Mon Grand-père', '1 Rue des Hallebardes, 67000 Strasbourg, France', '대성당과 구텐베르크 광장 사이의 베이커리. 무화과빵·호밀빵·작은 쿠겔호프 등을 굽습니다. 월요일과 일요일 오후 휴무.', 'Bakery between the cathedral and Place Gutenberg, baking fig bread, rye loaves and mini kougelhopf; closed Mondays and Sunday afternoons.'),
  place('strasbourg-bakery-4', 'strasbourg', 'bakery', 'Les Mains Dans la Farine', '16 Rue du 22 Novembre, 67000 Strasbourg, France', '22 노벰브르 거리의 베이커리. 쿠겔호프·머랭·바게트를 냅니다.', 'Bakery on rue du 22 Novembre with kougelhopf, meringues and baguettes.'),
  place('strasbourg-cafe-1', 'strasbourg', 'cafe', 'Chez Christian', '10 Rue Mercière, 67000 Strasbourg', '대성당 바로 앞 메르시에르 거리의 파티스리·초콜릿 가게 겸 찻집.', 'Pâtisserie, chocolate shop and tea room on rue Mercière, right in front of the cathedral.', { image: '/places/strasbourg-cafe-1.jpg' }),
  place('strasbourg-cafe-2', 'strasbourg', 'cafe', 'Café Bretelles', '36 Rue du Bain aux Plantes, 67000 Strasbourg', '프티 프랑스 지구의 스페셜티 커피 카페. 플랫화이트·필터 커피와 수제 치즈케이크, 브런치를 냅니다.', 'Specialty coffee café in Petite France with flat whites, filter coffee, homemade cheesecake and brunch.'),
  place('strasbourg-korean-1', 'strasbourg', 'korean', 'Seoul Station', '24 Rue des Frères, 67000 Strasbourg', '2018년 문을 연 한식 길거리 음식점. 덮밥·비빔밥·회오리 감자·한국식 핫도그를 냅니다.', 'Korean street-food spot open since 2018, with rice bowls, bibimbap, tornado potatoes and Korean hot dogs.'),
  place('strasbourg-korean-2', 'strasbourg', 'korean', 'Miriné', '3 Rue du 22 Novembre, 67000 Strasbourg', '22 노벰브르 거리의 한식당. 비빔밥·프라이드치킨 등을 내고 포장도 됩니다.', 'Korean restaurant on rue du 22 Novembre with bibimbap, fried chicken and more; takeaway available.'),

  // —— annecy ——
  place('annecy-fine_dining-1', 'annecy', 'fine_dining', 'Cozna', '22 Faubourg Sainte-Claire, 74000 Annecy', '구시가 생트클레르 거리의 식당. 미쉐린 가이드에 실려 있습니다.', 'Restaurant on Faubourg Sainte-Claire in the old town, listed in the MICHELIN Guide.'),
  place('annecy-fine_dining-2', 'annecy', 'fine_dining', 'Savoie Bar', '1 Place Saint François de Sales, 74000 Annecy', '생프랑수아드살 광장의 사부아 요리 식당. 일요일은 쉽니다.', 'Savoyard restaurant on Place Saint-François-de-Sales; closed Sundays.'),
  place('annecy-fine_dining-3', 'annecy', 'fine_dining', 'Ô Savoyard', '1 Rue Perrière, 74000 Annecy', '운하 옆 샬레풍 건물의 사부아 요리 식당. 라클렛·타르티플레트·퐁뒤가 있습니다.', 'Savoyard restaurant in a chalet-style building by the canal, serving raclette, tartiflette and fondue.'),
  place('annecy-bakery-1', 'annecy', 'bakery', 'Boulangerie Rouge', '3 Rue du Lac, 74000 Annecy', '구시가 호숫가 길목의 빵집. 가토 드 사부아와 프랄린 브리오슈가 있습니다.', 'Old-town bakery near the lake with gâteau de Savoie and praline brioche.'),
  place('annecy-bakery-2', 'annecy', 'bakery', 'Boulangerie Pâtisserie Alexandre Perchat', '6 Rue Président Favre, 74000 Annecy', '봉리외 근처의 빵집. 크루아상·밀푀유·쿠키와 키슈가 있습니다.', 'Bakery near Bonlieu with croissants, millefeuille, cookies and quiches.'),
  place('annecy-cafe-2', 'annecy', 'cafe', 'Café Bunna', '17 Rue Jean-Jacques Rousseau, 74000 Annecy', '구시가의 작은 스페셜티 커피 카페. 라테와 당근 케이크가 있고 월·화요일은 쉽니다.', 'Small specialty coffee café in the old town with lattes and carrot cake; closed Mondays and Tuesdays.'),

  // —— aix-en-provence ——
  place('aix-en-provence-fine_dining-1', 'aix-en-provence', 'fine_dining', 'La Table de Pierre Reboul', 'Hôtel Renaissance, 320 Avenue Wolfgang Amadeus Mozart, 13100 Aix-en-Provence', '호텔 르네상스 안 미쉐린 1스타 레스토랑. 올리브를 주제로 한 창작 요리를 냅니다.', 'Michelin one-star restaurant in the Hôtel Renaissance, with creative cooking built around the olive.', { michelin: 'star1' }),
  place('aix-en-provence-fine_dining-2', 'aix-en-provence', 'fine_dining', 'Les Galinas', '10 Rue Constantin, 13100 Aix-en-Provence', '구시가 골목의 프로방스 가정식 비스트로. 미쉐린 빕 구르망이고 주말은 쉽니다.', 'Old-town bistro reviving Provençal home cooking with local produce; Michelin Bib Gourmand, closed weekends.', { michelin: 'bib' }),
  place('aix-en-provence-fine_dining-3', 'aix-en-provence', 'fine_dining', 'Licandro - Le Bistro', '18 Rue de la Couronne, 13100 Aix-en-Provence', '부부가 운영하는 작은 비스트로. 점심은 시장 요리를 내고 미쉐린 가이드에 실려 있습니다. 화·수요일은 쉽니다.', 'Small family bistro with market cooking at lunch, listed in the MICHELIN Guide; closed Tuesday and Wednesday.'),
  place('aix-en-provence-fine_dining-4', 'aix-en-provence', 'fine_dining', 'Âma Terra', 'Villa Saint-Ange, 7 Traverse Saint-Pierre, 13100 Aix-en-Provence', '호텔 빌라 생탕주의 레스토랑. 프로방스 풍미의 미식 요리와 테라스가 있고 미쉐린 가이드에 실려 있습니다.', 'Restaurant of the Villa Saint-Ange hotel, with gastronomic cooking with a Provençal accent and a terrace; listed in the MICHELIN Guide.'),
  place('aix-en-provence-bakery-1', 'aix-en-provence', 'bakery', 'Pâtisserie Béchard', '12 Cours Mirabeau, 13100 Aix-en-Provence', '미라보 거리의 오래된 제과점. 엑상프로방스 명물 과자 칼리송과 빵을 팝니다.', 'Long-standing pâtisserie on the Cours Mirabeau selling bread and Aix’s famous calissons.'),
  // —— saint-tropez ——
  place('saint-tropez-fine_dining-1', 'saint-tropez', 'fine_dining', 'La Vague d\'Or - Cheval Blanc St-Tropez', 'Plage de la Bouillabaisse, 83990 Saint-Tropez', '호텔 슈발 블랑 안 미쉐린 3스타 레스토랑. 해변을 바라보며 지중해 창작 요리를 냅니다.', 'Michelin three-star restaurant in the Cheval Blanc hotel, serving creative Mediterranean cooking by the beach.', { michelin: 'star3', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=La%20Vague%20d%27Or&query_place_id=ChIJv7t9tg7HzhIRIb3QOf7CP9E' }),
  place('saint-tropez-fine_dining-2', 'saint-tropez', 'fine_dining', 'Colette', 'Hôtel Sezz, 151 Route des Salins, 83990 Saint-Tropez', '호텔 세즈 안 미쉐린 1스타 레스토랑. 지역 생산자 재료로 코스를 냅니다.', 'Michelin one-star restaurant in the Hôtel Sezz, with tasting menus built on local producers.', { michelin: 'star1', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Restaurant%20Colette%20by%20Sezz&query_place_id=ChIJ09pmg87AzhIR9llFMfIexd0' }),
  place('saint-tropez-fine_dining-3', 'saint-tropez', 'fine_dining', 'Arnaud Donckele & Maxime Frédéric at Louis Vuitton', 'White 1921, Place des Lices, 83990 Saint-Tropez', '리스 광장 호텔 화이트 1921의 미쉐린 1스타 레스토랑. 지중해 요리를 냅니다.', 'Michelin one-star restaurant at the White 1921 hotel on Place des Lices, serving Mediterranean cooking.', { michelin: 'star1' }),
  // —— antibes ——
  place('antibes-fine_dining-1', 'antibes', 'fine_dining', 'Les Pêcheurs', 'Cap d\'Antibes Beach Hotel, 10 Boulevard du Maréchal Juin, 06160 Antibes', '캅 당티브 비치 호텔의 미쉐린 1스타 레스토랑. 바다를 보며 지중해 요리를 냅니다.', 'Michelin one-star restaurant at the Cap d’Antibes Beach Hotel, serving Mediterranean cooking by the sea.', { michelin: 'star1' }),
  place('antibes-fine_dining-2', 'antibes', 'fine_dining', 'Louroc - Hôtel du Cap-Eden-Roc', 'Hôtel du Cap-Eden-Roc, Boulevard J.F. Kennedy, 06160 Antibes', '캅 당티브 끝 호텔 뒤 캅에덴록의 미쉐린 1스타 레스토랑입니다.', 'Michelin one-star restaurant at the Hôtel du Cap-Eden-Roc on the tip of the cape.', { michelin: 'star1' }),
  place('antibes-fine_dining-3', 'antibes', 'fine_dining', 'La Passagère - Hôtel Belles Rives', 'Hôtel Belles Rives, 33 Boulevard Édouard Baudoin, 06160 Juan-les-Pins', '쥐앙레팽 해변 호텔 벨 리브의 미쉐린 1스타 창작 요리 레스토랑입니다.', 'Michelin one-star restaurant of creative cooking at the seafront Hôtel Belles Rives in Juan-les-Pins.', { michelin: 'star1' }),
  // —— grasse ——
  place('grasse-fine_dining-1', 'grasse', 'fine_dining', 'La Bastide Saint-Antoine', '48 Avenue Henri Dunant, 06130 Grasse', '올리브 숲 속 호텔의 프로방스 요리 레스토랑으로 미쉐린 가이드에 실려 있습니다.', 'Provençal restaurant in a hotel set among olive trees, listed in the MICHELIN Guide.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=La%20Bastide%20Saint-Antoine%20-%20Jacques%20Chibois&query_place_id=ChIJQ79G36UozBIRLiPsWYikag8' }),
  // —— saint-paul-de-vence ——
  place('saint-paul-de-vence-fine_dining-1', 'saint-paul-de-vence', 'fine_dining', 'La Table de Pierre', 'Domaine du Mas de Pierre, 2320 Route des Serres, 06570 Saint-Paul-de-Vence', '도멘 뒤 마 드 피에르 안 미쉐린 1스타 지중해 요리 레스토랑입니다.', 'Michelin one-star Mediterranean restaurant at the Domaine du Mas de Pierre.', { michelin: 'star1', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=La%20Table%20de%20Pierre&query_place_id=ChIJ_cJ8ShvTzRIRRZ5958j3itQ' }),
  // —— eze ——
  place('eze-fine_dining-1', 'eze', 'fine_dining', 'La Chèvre d\'Or', 'Rue du Barri, 06360 Èze', '절벽 위 호텔 샤토 드 라 셰브르 도르의 미쉐린 2스타 레스토랑. 지중해가 내려다보입니다.', 'Michelin two-star restaurant of the clifftop Château de la Chèvre d’Or, overlooking the Mediterranean.', { michelin: 'star2', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Restaurant%20La%20Ch%C3%A8vre%20d%27Or&query_place_id=ChIJvz5LoCnDzRIR7Kp0maxYW7Y' }),
  // —— menton ——
  place('menton-fine_dining-1', 'menton', 'fine_dining', 'Mirazur', '30 Avenue Aristide Briand, 06500 Menton', '셰프 마우로 콜라그레코의 미쉐린 3스타 레스토랑. 텃밭 채소와 바다 전망으로 유명합니다.', 'Chef Mauro Colagreco’s Michelin three-star restaurant, known for its kitchen gardens and sea views.', { michelin: 'star3' }),
  place('menton-fine_dining-2', 'menton', 'fine_dining', 'L\'Orangerie', '3 Rue de la Marne, 06500 Menton', '현대 요리를 합리적인 값에 내는 비스트로로 2026년 미쉐린 빕 구르망을 받았습니다.', 'Bistro serving modern cooking at fair prices, awarded a Michelin Bib Gourmand in 2026.', { michelin: 'bib' }),
  // —— arles ——
  place('arles-fine_dining-1', 'arles', 'fine_dining', 'La Chassagnette', 'Route du Sambuc, 13200 Arles', '카마르그 들판에 있는 미쉐린 1스타 레스토랑. 텃밭 채소 중심의 창작 요리를 냅니다(시내에서 차로 약 20분).', 'Michelin one-star restaurant in the Camargue fields, with creative cooking built on its kitchen garden (about 20 min by car from town).', { michelin: 'star1' }),
  place('arles-fine_dining-2', 'arles', 'fine_dining', 'Le Gibolin', '13 Rue des Porcelets, 13200 Arles', '미쉐린 빕 구르망에 오른 동네 비스트로. 시장 재료 요리와 내추럴 와인이 좋습니다.', 'Michelin Bib Gourmand neighbourhood bistro with market cooking and natural wines.', { michelin: 'bib' }),
  // —— les-baux-de-provence ——
  place('les-baux-de-provence-fine_dining-1', 'les-baux-de-provence', 'fine_dining', 'L\'Oustau de Baumanière', 'Mas de Baumanière, 13520 Les Baux-de-Provence', '마을 아래 계곡의 미쉐린 3스타 레스토랑. 셰프 글렌 비엘이 텃밭 채소로 프로방스 요리를 냅니다.', 'Michelin three-star restaurant in the valley below the village, where chef Glenn Viel cooks Provençal food from its gardens.', { michelin: 'star3', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Restaurant%20L%27Oustau%20de%20Baumani%C3%A8re&query_place_id=ChIJH_doE0LhtRIROj436AJRQ-k' }),
  place('les-baux-de-provence-fine_dining-2', 'les-baux-de-provence', 'fine_dining', 'L\'Aupiho - Domaine de Manville', 'Domaine de Manville, 13520 Les Baux-de-Provence', '골프장 리조트 도멘 드 망빌의 미쉐린 1스타 레스토랑입니다.', 'Michelin one-star restaurant at the Domaine de Manville resort.', { michelin: 'star1' }),
  // —— isle-sur-la-sorgue ——
  place('isle-sur-la-sorgue-fine_dining-1', 'isle-sur-la-sorgue', 'fine_dining', 'Le Vivier', '800 Cours Fernande Peyre, 84800 L\'Isle-sur-la-Sorgue', '소르그강 물가 테라스가 있는 미쉐린 1스타 레스토랑입니다.', 'Michelin one-star restaurant with a terrace over the Sorgue.', { michelin: 'star1' }),
  // —— cassis ——
  place('cassis-fine_dining-1', 'cassis', 'fine_dining', 'La Villa Madie', 'Avenue du Revestel, Anse de Corton, 13260 Cassis', '카나유 곶 아래 작은 만을 내려다보는 미쉐린 3스타 레스토랑입니다.', 'Michelin three-star restaurant overlooking a small cove below Cap Canaille.', { michelin: 'star3' }),
  // —— moustiers-sainte-marie ——
  place('moustiers-sainte-marie-fine_dining-1', 'moustiers-sainte-marie', 'fine_dining', 'La Bastide de Moustiers', 'Chemin de Quinson, 04360 Moustiers-Sainte-Marie', '알랭 뒤카스의 시골 저택 호텔 안 미쉐린 1스타 레스토랑입니다.', 'Michelin one-star restaurant in Alain Ducasse’s country-house hotel.', { michelin: 'star1' }),
  // —— carcassonne ——
  place('carcassonne-fine_dining-1', 'carcassonne', 'fine_dining', 'La Table de Franck Putelat', '80 Chemin des Anglais, 11000 Carcassonne', '시테 남쪽 아래의 미쉐린 2스타 레스토랑. 셰프 프랑크 퓌틀라의 창작 요리를 냅니다.', 'Michelin two-star restaurant just south of the Cité, with creative cooking by chef Franck Putelat.', { michelin: 'star2' }),
  // —— narbonne ——
  place('narbonne-fine_dining-1', 'narbonne', 'fine_dining', 'La Table Lionel Giraud', '68 Avenue du Général Leclerc, 11100 Narbonne', '셰프 리오넬 지로의 미쉐린 2스타 레스토랑입니다.', 'Michelin two-star restaurant of chef Lionel Giraud.', { michelin: 'star2' }),
  place('narbonne-fine_dining-2', 'narbonne', 'fine_dining', 'Cave à Vin & à Manger - Maison Saint-Crescent', '68 Avenue du Général Leclerc, 11100 Narbonne', '같은 건물의 와인 바 겸 식당으로 미쉐린 빕 구르망입니다.', 'Michelin Bib Gourmand wine bar and restaurant in the same house.', { michelin: 'bib' }),
  // —— perpignan ——
  place('perpignan-fine_dining-1', 'perpignan', 'fine_dining', 'La Galinette', '23 Rue Jean Payra, 66000 Perpignan', '셰프 크리스토프 콤의 미쉐린 1스타 레스토랑. 자기 텃밭 채소가 중심입니다.', 'Michelin one-star restaurant of chef Christophe Comes, built around vegetables from his own garden.', { michelin: 'star1' }),
  // —— collioure ——
  place('collioure-fine_dining-1', 'collioure', 'fine_dining', 'La Balette', 'Route de Port-Vendres, 66190 Collioure', '마을과 바다를 내려다보는 미쉐린 1스타 레스토랑. 셰프 로랑 르말의 지중해 요리입니다.', 'Michelin one-star restaurant overlooking the village and sea, with Mediterranean cooking by chef Laurent Lemal.', { michelin: 'star1' }),
  // —— sete ——
  place('sete-fine_dining-1', 'sete', 'fine_dining', 'Quai 17', '17 Quai Maréchal de Lattre de Tassigny, 34200 Sète', '운하 가의 미쉐린 빕 구르망 지중해 요리 식당입니다.', 'Michelin Bib Gourmand Mediterranean restaurant on the canal.', { michelin: 'bib' }),
  place('sete-fine_dining-2', 'sete', 'fine_dining', 'Paris Méditerranée', '47 Rue Pierre Sémard, 34200 Sète', '미쉐린 빕 구르망에 오른 현대 요리 비스트로입니다.', 'Michelin Bib Gourmand bistro of modern cooking.', { michelin: 'bib' }),
  // —— nimes ——
  place('nimes-fine_dining-1', 'nimes', 'fine_dining', 'Duende', 'Maison Albar Hotels L\'Imperator, Quai de la Fontaine, 30900 Nîmes', '호텔 로페라토르 안의 미쉐린 2스타 레스토랑. 피에르 가니에르와 함께해 온 셰프 니콜라 퐁텐의 요리입니다.', 'Michelin two-star restaurant in the Imperator hotel, with cooking by chef Nicolas Fontaine, long Pierre Gagnaire’s right hand.', { michelin: 'star2' }),
  place('nimes-fine_dining-2', 'nimes', 'fine_dining', 'Skab', '7 Rue de la République, 30000 Nîmes', '셰프 다미앵 산체스의 미쉐린 1스타 레스토랑입니다.', 'Michelin one-star restaurant of chef Damien Sanchez.', { michelin: 'star1' }),
  place('nimes-fine_dining-3', 'nimes', 'fine_dining', 'Jérôme Nutile', '351 Chemin Bas du Mas de Boudan, 30000 Nîmes', '프랑스 명장(MOF) 셰프 제롬 뉘틸의 미쉐린 1스타 레스토랑입니다.', 'Michelin one-star restaurant of chef Jérôme Nutile, a Meilleur Ouvrier de France.', { michelin: 'star1', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Restaurant%20Gastronomique%20J%C3%A9r%C3%B4me%20Nutile&query_place_id=ChIJowKfy40ttBIRVgUsoQW3OGg' }),
  // —— avignon ——
  place('avignon-fine_dining-1', 'avignon', 'fine_dining', 'La Mirande', '4 Place de l’Amirande, 84000 Avignon', '교황청 뒤편 호텔 라 미랑드의 레스토랑. 미쉐린 가이드에 실려 있고 목~일요일에 엽니다.', 'Restaurant of the Hôtel La Mirande behind the Papal Palace, listed in the MICHELIN Guide; open Thursday to Sunday.', { image: '/places/avignon-fine_dining-1.jpg', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Le%20Restaurant%20-%20La%20Mirande&query_place_id=ChIJFZP-dXHrtRIRbAZt3oNLyg8' }),
  place('avignon-fine_dining-2', 'avignon', 'fine_dining', 'Pollen', '18 Rue Joseph Vernet, 84000 Avignon', '미쉐린 1스타 레스토랑. 제철 지역 재료로 만드는 서프라이즈 코스를 내고 주말은 쉽니다.', 'Michelin one-star restaurant serving a surprise menu built on seasonal local produce; closed weekends.', { michelin: 'star1' }),
  place('avignon-fine_dining-3', 'avignon', 'fine_dining', "L'Agapé", '21 Place des Corps Saints, 84000 Avignon', '코르생 광장 테라스가 있는 현대 요리 식당. 미쉐린 가이드에 실려 있습니다.', 'Modern-cuisine restaurant with a terrace on Place des Corps-Saints, listed in the MICHELIN Guide.'),
  place('avignon-bakery-1', 'avignon', 'bakery', 'Maison Violette', '30 Place des Corps Saints, 84000 Avignon, France', '코르생 광장의 빵집. 옥수수·해초·스펠트 등 여러 곡물빵과 비에누아즈리가 있습니다.', 'Bakery on Place des Corps-Saints with many speciality breads (corn, seaweed, spelt) and viennoiserie.'),
  place('avignon-bakery-2', 'avignon', 'bakery', 'la PauZe | Boulangerie Pâtisseries Artisanale', '160 Avenue Pierre Semard, 84000 Avignon, France', '성벽 밖 피에르 세마르 대로의 동네 빵집. 매일 이른 아침부터 엽니다.', 'Neighbourhood bakery on Avenue Pierre Semard outside the walls, open daily from early morning.'),
  place('avignon-bakery-4', 'avignon', 'bakery', 'The Taste Factory', '48 Rue de la Bonneterie, 84000 Avignon, France', '제과사와 제빵사가 함께 운영하는 구시가 빵집(La Fabrique des Saveurs). 아망딘·크로캉·푸가스 같은 프로방스 과자가 있습니다.', 'Old-town bakery run by a pastry chef and a baker (also called La Fabrique des Saveurs), with Provençal amandines, croquants and fougasse.'),
  place('avignon-bakery-5', 'avignon', 'bakery', "Boulangerie Saint-Ruf - l'épi d'or", '63 Avenue Saint-Ruf, 84000 Avignon, France', '생뤼프 지구의 동네 빵집. 프랑스 빵과 함께 튀니지·중동식 과자도 있습니다.', 'Neighbourhood bakery in Saint-Ruf with French breads plus Tunisian and oriental pastries.'),
  place('avignon-cafe-1', 'avignon', 'cafe', 'Bella Ciao – Boulangerie Utopiste', '43 Rue des Fourbisseurs, 84000 Avignon, France', '유기농 사워도우 빵집. 제빵사가 밤샘 작업을 하지 않도록 오전 10시에 엽니다. 일·월요일은 쉽니다.', 'Organic sourdough bakery that opens at 10am so its bakers don’t work nights; closed Sundays and Mondays.'),
  place('avignon-cafe-2', 'avignon', 'cafe', 'Café Tulipe', '7 Rue des Trois Faucons, 84000 Avignon', '2019년에 문을 연 구시가 보행자 거리의 스페셜티 커피 카페. 브런치와 귀리우유 아이스 라테·말차가 있습니다.', 'Specialty coffee café on a pedestrian old-town street, opened in 2019, with brunch, oat-milk iced lattes and matcha.'),

  // —— toulouse ——
  place('toulouse-fine_dining-1', 'toulouse', 'fine_dining', 'Michel Sarran', '21 Boulevard Armand Duportal, 31000 Toulouse', '셰프 미셸 사랑의 미쉐린 1스타 레스토랑. 주말은 쉽니다.', 'One-Michelin-star restaurant of chef Michel Sarran; closed at weekends.', { michelin: 'star1' }),
  place('toulouse-fine_dining-2', 'toulouse', 'fine_dining', 'Le Colombier', '14 Rue de Bayard, 31000 Toulouse', '1870년대 하숙집 식당으로 시작한 카술레 전문점. 거위 카술레 등 남서프랑스 요리를 냅니다. 일요일 휴무.', 'Cassoulet house that began as a boarding-house dining room in the 1870s, serving goose cassoulet and other south-western dishes; closed Sundays.'),
  place('toulouse-fine_dining-3', 'toulouse', 'fine_dining', 'Émile', '13 Place Saint-Georges, 31000 Toulouse', '1947년부터 생조르주 광장을 지킨 남서프랑스 요리 식당. 카술레가 대표 메뉴이고 미쉐린 가이드에 실려 있습니다. 일·월요일 휴무.', 'South-western French restaurant on Place Saint-Georges since 1947, best known for its cassoulet; listed in the MICHELIN Guide; closed Sundays and Mondays.'),
  place('toulouse-bakery-2', 'toulouse', 'bakery', 'Les Frères Chapelier - Boulangerie Bio Artisanale', '23 Rue Léon Gambetta, 31000 Toulouse, France', '2018년 두 형제가 연 유기농 장인 베이커리. 지역 유기농 밀가루로 사워도우 빵을 굽습니다.', 'Organic artisan bakery opened by two brothers in 2018, baking sourdough loaves from local organic flour.'),
  place('toulouse-bakery-4', 'toulouse', 'bakery', 'Boulangerie Pâtisserie Saint Aubin', '38 Rue Pierre-Paul Riquet, 31000 Toulouse, France', '생토뱅 지구 리케 거리의 동네 제과점. 크루아상과 빵, 페이스트리를 냅니다.', 'Neighbourhood bakery-pâtisserie on rue Riquet in the Saint-Aubin quarter, with croissants, bread and pastries.'),
  place('toulouse-cafe-1', 'toulouse', 'cafe', 'L\'Autre Salon de Thé', '45 Rue des Tourneurs, 31000 Toulouse', '카피톨과 에스키롤 사이의 찻집 겸 브런치 카페. 2010년 문을 열었고 큼직한 케이크와 바노피 파이가 대표 디저트입니다.', 'Tea room and brunch café between the Capitole and Esquirol, open since 2010, known for big slices of cake and banoffee pie.'),
  place('toulouse-cafe-2', 'toulouse', 'cafe', 'La Fiancée', '54 Rue Peyrolières, 31000 Toulouse', '페롤리에르 거리의 스페셜티 커피 브런치 카페. 팬케이크·달걀 요리를 내고 위층 다락 좌석이 있습니다.', 'Specialty coffee and brunch café on rue Peyrolières, serving pancakes and egg dishes, with a mezzanine upstairs.'),
  place('toulouse-korean-1', 'toulouse', 'korean', 'Séoul Restaurant Coréen', '180 Avenue de Saint-Exupéry, Toulouse', '생텍쥐페리 거리의 한식당. 테이블에서 굽는 한국식 바비큐가 대표이고 비빔밥·순두부찌개도 있습니다.', 'Korean restaurant on avenue de Saint-Exupéry specialising in tabletop barbecue, also serving bibimbap and sundubu jjigae.'),
  place('toulouse-korean-2', 'toulouse', 'korean', 'Hwaban', '1 Place Riquet, 31000 Toulouse', '리케 광장의 한식 길거리 음식점. 비빔밥·김밥·만두·프라이드치킨을 내고 채식 메뉴와 테라스가 있습니다.', 'Korean street-food spot on Place Riquet with bibimbap, kimbap, mandu and fried chicken, vegetarian options and a terrace.'),

  // —— montpellier ——
  place('montpellier-fine_dining-1', 'montpellier', 'fine_dining', 'Le Jardin des Sens', 'Place de la Canourgue, 34000 Montpellier', '푸르셀 형제가 호텔 리셰 드 벨발(옛 시청 저택)에서 2021년 다시 연 미쉐린 1스타 레스토랑. 일·월요일은 쉽니다.', 'Michelin one-star restaurant reopened in 2021 by the Pourcel brothers in the Hôtel Richer de Belleval, a former town-hall mansion; closed Sundays and Mondays.', { michelin: 'star1', image: '/places/montpellier-fine_dining-1.jpg' }),
  place('montpellier-fine_dining-2', 'montpellier', 'fine_dining', 'Leclère', '8 Rue André-Michel, 34000 Montpellier', '몽펠리에의 미쉐린 1스타 레스토랑. 일·월요일은 쉽니다.', 'One-Michelin-star restaurant in Montpellier; closed Sundays and Mondays.', { michelin: 'star1' }),
  place('montpellier-bakery-2', 'montpellier', 'bakery', 'Des Rêves et du Pain', '10 Rue Eugène Lisbonne, 34000 Montpellier, France', '구시가 에퀴송의 천연 발효빵 빵집. 2015년 프랑스 최고 빵집에 뽑혔고 오래된 화덕을 씁니다.', 'Naturally leavened bakery in the Écusson old town, named Best Bakery in France in 2015, baking in an old oven.'),
  place('montpellier-bakery-3', 'montpellier', 'bakery', 'Maison Bonnaire', '45 Rue Saint-Guilhem, 34000 Montpellier, France', '생기욤 거리의 제과점 겸 빵집. 에클레르와 파네토네로 알려져 있고 토요일 아침엔 줄이 깁니다.', 'Pâtisserie-bakery on Rue Saint-Guilhem known for éclairs and panettone; long Saturday-morning queues.'),
  place('montpellier-bakery-4', 'montpellier', 'bakery', 'Daveloza St Denis', '6 Rue du Grand Saint-Jean, 34000 Montpellier, France', '에퀴송의 빵집. 유기농 밀가루와 천연 발효종으로 빵을 굽고 일·월요일은 쉽니다.', 'Écusson bakery using organic flour and natural sourdough; closed Sundays and Mondays.'),
  place('montpellier-bakery-5', 'montpellier', 'bakery', 'Pain Brut', '9 Boulevard Victor Hugo, 34000 Montpellier, France', '빅토르 위고 대로의 빵집. 피스타치오 롤·포카치아 등이 있고 비건 메뉴도 있습니다. 일·월요일은 쉽니다.', 'Bakery on Boulevard Victor-Hugo with pistachio rolls, focaccia and vegan options; closed Sundays and Mondays.'),
  place('montpellier-cafe-1', 'montpellier', 'bakery', 'PANA Boulangerie', '79 Rue du Faubourg Figuerolles, 34070 Montpellier', '포카차와 사워도우로 정평이 난 몽펠리에의 베이커리 카페', 'Highly recommended Montpellier bakery café known for focaccia and sourdough'),
  place('montpellier-cafe-2', 'montpellier', 'cafe', 'Café BUN', '5 Rue des Étuves, 34000 Montpellier', '구시가 에퀴송의 스페셜티 커피 카페. 직접 원두를 볶고 브런치와 비건 메뉴가 있습니다.', 'Specialty coffee café in the Écusson old town, roasting its own beans, with brunch and vegan options.'),

  // —— dijon ——
  place('dijon-fine_dining-2', 'dijon', 'fine_dining', "DZ'envies", '12 Rue Odebert, 21000 Dijon', '디종 중앙시장 근처의 식당. 미쉐린 가이드에 실려 있고 페르시예·외프 앙 뫼레트 같은 부르고뉴 요리와 점심 정식이 있습니다. 일·월요일은 쉽니다.', 'Restaurant near Dijon’s covered market, listed in the MICHELIN Guide, with Burgundian dishes such as jambon persillé and œufs en meurette and a lunch set; closed Sundays and Mondays.'),
  place('dijon-bakery-2', 'dijon', 'bakery', "Tartin'Art", '8 Rue Musette, 21000 Dijon', '구시가 뮈제트 거리의 빵집.', 'Bakery on Rue Musette in the old town.'),
  place('dijon-cafe-2', 'dijon', 'cafe', 'Espresso-T', '21 Rue de la Poste, 21000 Dijon', '직접 원두를 볶는 커피숍. 프랑스 바리스타 대회 결선 진출자가 운영하고 버블티·바나나 브레드도 있습니다. 일·월요일은 쉽니다.', 'Coffee shop roasting on site, run by a French barista championship finalist, with bubble tea and banana bread; closed Sundays and Mondays.'),

  // —— chamonix ——
  place('chamonix-fine_dining-1', 'chamonix', 'fine_dining', 'Restaurant Albert 1er', '38 Route du Bouchet, 74400 Chamonix-Mont-Blanc', '호텔 아모 알베르 1세의 미쉐린 1스타 레스토랑. 저녁에만 열고 수·목요일은 쉽니다.', 'Michelin one-star restaurant of the Hameau Albert 1er hotel; dinner only, closed Wednesdays and Thursdays.', { michelin: 'star1' }),
  place('chamonix-fine_dining-2', 'chamonix', 'fine_dining', 'Le Monchu', '1 Rue Lyret, 74400 Chamonix-Mont-Blanc', '카지노 근처, 옛 사부아 농가 자재로 지은 식당. 장작불 사부아 요리와 퐁뒤·라클렛이 있고 매일 엽니다.', 'Restaurant near the Casino built with parts of an old Savoyard farm, serving open-fire Savoyard dishes, fondue and raclette; open daily.'),
  place('chamonix-fine_dining-3', 'chamonix', 'fine_dining', 'La Calèche', '18 Rue du Docteur Paccard, 74400 Chamonix-Mont-Blanc', '1946년부터 한 가족이 운영하는 사부아 요리 식당. 옛 산악 장비와 스키로 꾸몄고 퐁뒤·라클렛·타르티플레트가 있습니다.', 'Savoyard restaurant run by the same family since 1946, decorated with old mountain gear and skis, serving fondue, raclette and tartiflette.', { image: '/places/chamonix-fine_dining-3.jpg' }),
  place('chamonix-bakery-1', 'chamonix', 'bakery', 'Le Fournil Chamoniard', '204 Avenue de l’Aiguille du Midi, 74400 Chamonix-Mont-Blanc, France', '에귀 뒤 미디 케이블카 역 근처의 빵집. 매일 아침 일찍 열어 아침 줄이 깁니다.', 'Bakery near the Aiguille du Midi cable car, open daily from early morning, with long queues at breakfast.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Le%20Fournil%20Chamoniard%20-%20Aiguille&query_place_id=ChIJOeNECnFOiUcRJ7pDoQcrBq8' }),
  place('chamonix-bakery-2', 'chamonix', 'bakery', "Boulangerie L'Al'Pain", '620 Route du Plagnolet, 74400 Chamonix-Mont-Blanc', '아르장티에르 쪽 플라뇰레 길의 빵집. 페이스트리·케이크와 커피가 있고 좌석이 넉넉합니다. 월요일은 쉽니다.', 'Bakery on Route du Plagnolet towards Argentière with pastries, cakes, coffee and plenty of seating; closed Mondays.'),
  place('chamonix-cafe-2', 'chamonix', 'cafe', 'Moody Coffee Roasters', "195 Avenue de l'Aiguille du Midi, 74400 Chamonix-Mont-Blanc", '직접 원두를 볶는 스페셜티 커피 카페. 매주 볶은 원두에 따라 메뉴가 바뀝니다.', 'Specialty coffee café roasting its own beans weekly; the coffee on offer depends on the latest roast.'),

  // —— giverny ——
  place('giverny-fine_dining-2', 'giverny', 'fine_dining', 'Ancien Hôtel Baudy', '81 Rue Claude Monet, 27620 Giverny', '인상파 화가들이 묵던 1890년대 여관 건물의 비스트로. 바우디 오믈렛이 대표 메뉴이고 정원 테라스가 있습니다.', 'Bistro in the 1890s inn where Impressionist painters stayed, known for its omelette Baudy, with a garden terrace.', { image: '/places/giverny-fine_dining-2.jpg' }),

  // —— fontainebleau ——
  place('fontainebleau-bakery-1', 'fontainebleau', 'bakery', 'Frédéric Cassel', '71 Rue Grande, 77300 Fontainebleau', '2013년 세계 제과 챔피언 프레데리크 카셀의 본점. 밀푀유와 마카롱이 있고 월요일은 쉽니다.', 'Flagship shop of 2013 world pastry champion Frédéric Cassel, with millefeuille and macarons; closed Mondays.', { image: '/places/fontainebleau-bakery-1.jpg' }),
  place('fontainebleau-fine_dining-1', 'fontainebleau', 'fine_dining', 'La Petite Ardoise', '16 Rue Montebello, 77300 Fontainebleau, France', '차양 테라스와 들보 천장의 파리풍 비스트로. 매일 바뀌는 요리와 와인 리스트가 있습니다.', 'Parisian-style bistro with an awning-shaded terrace and beamed room, daily-changing dishes and a good wine list.'),

  // —— chartres ——
  place('chartres-fine_dining-1', 'chartres', 'fine_dining', 'Le Georges', 'Le Grand Monarque, 22 Place des Épars, 28000 Chartres', '그랑 모나르크 호텔 안의 미쉐린 1스타 레스토랑. 일·월요일은 쉽니다.', 'One-Michelin-star restaurant in the Grand Monarque hotel; closed Sundays and Mondays.', { michelin: 'star1' }),

  // —— reims ——
  place('reims-fine_dining-1', 'reims', 'fine_dining', 'Le Parc Les Crayères', '64 Boulevard Henry Vasnier, 51100 Reims', '크레예르 저택 호텔의 미쉐린 2스타 레스토랑. 월·화요일은 쉽니다.', 'Two-Michelin-star restaurant in the Domaine Les Crayères; closed Mondays and Tuesdays.', { michelin: 'star2' }),
  place('reims-cafe-1', 'reims', 'cafe', 'Café du Palais', '14 Place Myron Herrick, 51100 Reims', '1930년부터 한 가족이 운영하는 카페 겸 비스트로. 1928년 아르데코 스테인드글라스 천장이 있고 바바 오 럼이 대표 디저트입니다.', 'Family-run café-bistro since 1930 under a 1928 Art Deco stained-glass ceiling, known for its baba au rhum.', { image: '/places/reims-cafe-1.jpg' }),
  place('reims-bakery-1', 'reims', 'bakery', 'Maison Fossier', '25 Cours Jean-Baptiste Langlet, 51100 Reims', '1756년 창업한 랭스 분홍 비스킷 과자점의 본점. 바닐라 비스킷·마카롱도 팝니다.', 'Flagship shop of the biscuit maker founded in 1756, famous for the pink biscuits of Reims; also vanilla biscuits and macarons.', { image: '/places/reims-bakery-1.jpg' }),

  // —— amboise ——
  place('amboise-fine_dining-1', 'amboise', 'fine_dining', 'L\'Écluse', 'Rue Racine, 37400 Amboise', '앙부아즈 성 근처의 비스트로노미 식당. 미쉐린 가이드에 실려 있고 버드나무 그늘 테라스가 있습니다. 일·월요일은 쉽니다.', 'Bistronomic restaurant near the château, listed in the MICHELIN Guide, with a willow-shaded terrace; closed Sundays and Mondays.'),
  place('amboise-bakery-1', 'amboise', 'bakery', 'Pâtisserie Bigot', '2 Rue Nationale, 37400 Amboise', '1913년부터 앙부아즈 성 맞은편에서 영업한 제과점 겸 찻집. 초콜릿·아이스크림·퓌 다무르가 있습니다.', 'Pâtisserie and tearoom opposite the Château d’Amboise since 1913, with chocolates, ice cream and puits d’amour.'),

  // —— rouen ——
  place('rouen-fine_dining-1', 'rouen', 'fine_dining', 'La Couronne', '31 Place du Vieux-Marché, 76000 Rouen', '1345년 문을 연 여관 겸 레스토랑으로 프랑스에서 가장 오래된 여관으로 소개됩니다. 테이블에서 눌러 내는 루앙식 오리 요리가 대표 메뉴입니다.', 'Inn-restaurant dating from 1345, billed as the oldest in France; its signature is duck à la rouennaise, pressed at the table.'),
  place('rouen-fine_dining-2', 'rouen', 'fine_dining', 'Gill', '8-9 Quai de la Bourse, 76000 Rouen', '질 투르나드르 셰프의 센강변 레스토랑. 현대 프랑스 요리와 루앙식 오리 요리를 냅니다.', 'Chef Gilles Tournadre’s restaurant on the Seine quay, serving modern French cooking and duck à la rouennaise.'),
  place('rouen-cafe-1', 'rouen', 'cafe', 'Dame Cakes', '70 Rue Saint-Romain, 76000 Rouen', '대성당 옆의 찻집 겸 파티스리. 루이 15세풍 실내에서 수제 케이크·타르트와 브런치를 냅니다.', 'Tea room and pâtisserie by the cathedral with a Louis XV-style interior, serving homemade cakes, tarts and brunch.', { image: '/places/rouen-cafe-1.jpg' }),

  // —— honfleur ——
  place('honfleur-fine_dining-1', 'honfleur', 'fine_dining', 'SaQuaNa', '22 Place Hamelin, 14600 Honfleur, France', '셰프 알렉상드르 부르다의 식당 겸 빵집·제과점. 미쉐린 가이드에 실려 있고 시간대에 따라 찻집으로도 운영하며 일본식 메뉴도 있습니다. 월·화요일은 쉽니다.', 'Chef Alexandre Bourdas’s restaurant, bakery and pâtisserie, listed in the MICHELIN Guide, doubling as a tearoom and with a Japanese section on the menu; closed Mondays and Tuesdays.'),
  place('honfleur-fine_dining-2', 'honfleur', 'fine_dining', 'La Fleur de Sel', '17 Rue Haute, 14600 Honfleur', '구시가의 현대 요리 식당. 미쉐린 가이드에 실려 있고 월·화요일은 쉽니다.', 'Modern-cuisine restaurant in the historic quarter, listed in the MICHELIN Guide; closed Mondays and Tuesdays.'),

  // —— etretat ——
  place('etretat-fine_dining-1', 'etretat', 'fine_dining', 'Le Clos Lupin', '37 Rue Alphonse Karr, 76790 Étretat, France', '모리스 르블랑이 아르센 뤼팽을 쓴 1900년 저택의 가족 비스트로. 매주 바뀌는 제철 코스를 내고 예약은 받지 않으니 일찍 가세요. 일·월요일은 쉽니다.', 'Family bistro in the 1900 mansion where Maurice Leblanc wrote Arsène Lupin, with a weekly seasonal set menu; no bookings, so arrive early; closed Sundays and Mondays.'),
  place('etretat-fine_dining-2', 'etretat', 'fine_dining', 'Le Donjon (Domaine Saint Clair)', 'Chemin de Saint-Clair, 76790 Étretat', '에트르타 절벽이 보이는 언덕 위 성 호텔의 레스토랑. 미쉐린 가이드에 실려 있고 페캉 어시장 해산물로 코스를 냅니다.', 'Restaurant of a hilltop château hotel overlooking the Étretat cliffs, listed in the MICHELIN Guide, with menus built on seafood from the Fécamp fish auction.'),

  // —— bayeux ——
  place('bayeux-fine_dining-1', 'bayeux', 'fine_dining', 'La Rapière', '53 Rue Saint-Jean, 14400 Bayeux', '15세기 건물의 식당. 미쉐린 가이드에 실려 있고 노르망디 재료로 요리합니다.', 'Restaurant in a 15th-century building, listed in the MICHELIN Guide, cooking with Normandy produce.'),
  place('bayeux-fine_dining-2', 'bayeux', 'fine_dining', 'Le Pommier', '38-40 Rue des Cuisiniers, 14400 Bayeux', '대성당 근처의 프랑스 가정식 식당. 오래 거래한 지역 생산자의 제철 재료로 요리하고 채식 메뉴도 있습니다.', 'Traditional French restaurant near the cathedral, cooking seasonal produce from long-standing local suppliers, with vegetarian options.'),

  // —— saint-malo ——
  place('saint-malo-fine_dining-1', 'saint-malo', 'fine_dining', 'Le Comptoir Breizh Café', '6 Rue de l\'Orme, 35400 Saint-Malo', '성곽 안 구시가지의 크레프 레스토랑. 유기농 메밀 갈레트와 60종이 넘는 사과주를 내고 미쉐린 가이드에 실려 있습니다.', 'Crêperie inside the walled town serving organic buckwheat galettes and over 60 ciders; listed in the MICHELIN Guide.'),

  // —— la-rochelle ——
  place('la-rochelle-fine_dining-1', 'la-rochelle', 'fine_dining', 'Christopher Coutanceau', 'Plage de la Concurrence, 17000 La Rochelle', '콩퀴랑스 해변의 미쉐린 3스타 해산물 레스토랑. 일·월요일은 쉽니다.', 'Three-Michelin-star seafood restaurant on the Plage de la Concurrence; closed Sundays and Mondays.', { michelin: 'star3' }),
  place('la-rochelle-fine_dining-2', 'la-rochelle', 'fine_dining', 'Bar André', '5 Rue Saint-Jean du Pérot, 17000 La Rochelle', '1947년부터 구항구 탑 아래에서 영업한 해산물 식당. 해산물 슈크루트와 피노 홍합 요리(무클라드)가 있습니다.', 'Restaurant at the foot of the Old Port towers since 1947, with seafood choucroute and mouclade.', { image: '/places/la-rochelle-fine_dining-2.jpg' }),

  // —— arcachon ——
  place('arcachon-fine_dining-1', 'arcachon', 'fine_dining', 'La Cabane du Mimbeau', '28 Avenue de la Conche, 33970 Lège-Cap-Ferret, France', '밈보 만에 면한 굴 시식 오두막. 굴·새우·테린을 지역 와인과 함께 냅니다. 성수기엔 예약하세요.', 'Oyster-tasting shack on the Mimbeau basin with oysters, shrimp and terrines plus local wine; book in season.'),
  place('arcachon-fine_dining-2', 'arcachon', 'fine_dining', 'Chez Boulan', '2 Rue des Palmiers, 33970 Lège-Cap-Ferret, France', '밈보 만과 필라 사구가 보이는 굴 양식 가족의 오두막. 수상 경력이 있는 굴을 냅니다.', 'Oyster farmers’ cabin facing the Mimbeau basin and the Dune du Pilat, serving their award-winning oysters.'),
  place('arcachon-fine_dining-3', 'arcachon', 'fine_dining', 'La Cabane d\'Hortense', 'Rue des Tamaris (Les Youkas), 33970 Lège-Cap-Ferret', '캅페레 레 유카스 굴 양식촌의 굴·해산물 오두막 식당.', 'Oyster and seafood shack in the Les Youkas oyster quarter of Cap Ferret.'),

  // —— biarritz ——
  place('biarritz-bakery-1', 'biarritz', 'bakery', 'Miremont', '1 Bis Place Georges Clemenceau, 64200 Biarritz', '1872년에 문을 연 클레망소 광장의 제과점 겸 찻집. 실내외 장식이 역사 기념물로 지정돼 있습니다.', 'Pâtisserie and tearoom on Place Clemenceau dating from 1872, its décor listed as a historic monument.', { image: '/places/biarritz-bakery-1.jpg' }),
  place('biarritz-fine_dining-1', 'biarritz', 'fine_dining', 'La Belloteka', '8 Rue du Centre, 64200 Biarritz', '레알 시장 근처의 숯불 그릴 식당 겸 바. 60일 숙성 갈리시아 소고기와 나눠 먹는 요리가 있고 저녁에만 엽니다.', 'Charcoal-grill restaurant and bar near Les Halles with 60-day-aged Galician beef and sharing plates; dinner only.'),

  // —— ajaccio ——
  place('ajaccio-fine_dining-1', 'ajaccio', 'fine_dining', 'A Nepita', '4 Rue San Lazaro, 20000 Ajaccio, France', '미쉐린 가이드에 실린 구시가의 작은 식당. 코르시카 재료로 현대적인 요리를 냅니다.', 'Small old-town restaurant listed in the MICHELIN Guide, cooking modern dishes with Corsican produce.'),
  place('ajaccio-fine_dining-2', 'ajaccio', 'fine_dining', 'A Terrazza (Les Mouettes)', '9 Cours Lucien Bonaparte, 20000 Ajaccio, France', '아작시오만에 면한 호텔 레 무에트의 테라스 레스토랑. 코르시카·남부 이탈리아풍 지중해 요리를 냅니다.', 'Terrace restaurant of Hôtel Les Mouettes on the Gulf of Ajaccio, serving Mediterranean dishes inspired by Corsica and southern Italy.'),
  place('ajaccio-fine_dining-3', 'ajaccio', 'fine_dining', 'Rosette et Charlot', '86 Rue Cardinal Fesch, 20000 Ajaccio, France', '카르디날 페슈 거리의 식당. 평일 점심·저녁과 토요일 점심에 엽니다.', 'Restaurant on Rue Cardinal Fesch, open weekday lunch and dinner and Saturday lunch.'),

  // —— bonifacio ——
  place('bonifacio-fine_dining-1', 'bonifacio', 'fine_dining', 'Da Passano', '53 Quai Jérôme Comparetti, 20169 Bonifacio, France', '항구 석회암 절벽을 파낸 아치형 공간의 타파스식 코르시카 식당 겸 와인 바. 미쉐린 가이드에 실려 있고 5~10월에 엽니다.', 'Tapas-style Corsican restaurant and wine bar in a vaulted room cut into the harbour cliff, listed in the MICHELIN Guide; open May to October.'),
  place('bonifacio-fine_dining-2', 'bonifacio', 'fine_dining', 'Kissing Pigs', '15 Quai Banda del Ferro, 20169 Bonifacio, France', '항구 끝의 코르시카 식당 겸 와인 바. 토종 돼지(누스트랄레) 샤퀴테리와 잔으로 파는 코르시카 와인 40여 종이 있습니다.', 'Corsican restaurant and wine bar at the end of the quay, with Nustrale pork charcuterie and over 40 Corsican wines by the glass.', { image: '/places/bonifacio-fine_dining-2.jpg' }),
  place('bonifacio-fine_dining-3', 'bonifacio', 'fine_dining', 'L\'A Cheda', 'Cavallo Morto, 20169 Bonifacio', '정원 텃밭 재료를 쓰는 호텔 레스토랑.', 'Hotel restaurant cooking from its own garden.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Restaurant%20Au%20Jardin%20d%27A%20Cheda&query_place_id=ChIJbxiTeu3X2xIRhNhkwcopm-o' }),

  // —— calvi ——
  place('calvi-fine_dining-1', 'calvi', 'fine_dining', 'Umami', 'Quai Adolphe Landry, 20260 Calvi, France', '칼비 항구 앞 코르시카 요리 식당. 정어리 구이·생선 수프 등 생선 요리가 중심이고 관광철에만 엽니다.', 'Corsican restaurant on the Calvi harbour focusing on fish such as grilled sardines and fish soup; open in season only.'),
  place('calvi-fine_dining-3', 'calvi', 'fine_dining', 'A Mandria di Pigna', 'Strada di a Croce, 20220 Pigna, France', '피냐 마을 입구 옛 양 우리 건물의 가족 식당. 미쉐린 가이드에 실려 있고 텃밭 채소와 장작불에 구운 새끼돼지·양고기를 냅니다. 4~10월 초에 엽니다(칼비에서 차로 20분).', 'Family restaurant in a former sheepfold at the entrance to Pigna, listed in the MICHELIN Guide, with garden vegetables and wood-fired suckling pig and lamb; open April to early October (20 min drive from Calvi).'),

  // —— gordes ——
  place('gordes-fine_dining-1', 'gordes', 'fine_dining', 'Les Bories', 'Route de l\'Abbaye de Sénanque, 84220 Gordes', '세낭크 수도원 가는 길 호텔의 모던 요리 레스토랑. 미쉐린 가이드 선정.', 'Modern cooking at a hotel on the road to Sénanque Abbey. In the MICHELIN Guide.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Les%20Bories%20restaurant%20Gordes' }),
  place('gordes-fine_dining-2', 'gordes', 'fine_dining', 'Le Teston', '19 impasse de la Tour Sarrazine, 84220 Gordes', '마을 안의 모던 프렌치 레스토랑.', 'Modern French restaurant in the village.'),
  place('gordes-bakery-1', 'gordes', 'bakery', 'Le Fournil de Mamie Jeanne', 'Route Neuve, 84220 Gordes', '마을의 빵집.', 'Village bakery.'),

  // —— aigues-mortes ——
  place('aigues-mortes-fine_dining-1', 'aigues-mortes', 'fine_dining', 'L\'Atelier de Nicolas', '28 rue Alsace-Lorraine, 30220 Aigues-Mortes', '성벽 안의 모던 요리 레스토랑. 미쉐린 가이드 선정.', 'Modern cooking inside the walls. In the MICHELIN Guide.'),
  place('aigues-mortes-fine_dining-2', 'aigues-mortes', 'fine_dining', 'Le Paiou', '1 rue du 4 Septembre, 30220 Aigues-Mortes', '성벽 안의 모던 프렌치 레스토랑.', 'Modern French restaurant inside the walls.'),
  place('aigues-mortes-bakery-1', 'aigues-mortes', 'bakery', 'Délices des Anges', '23 Grand Rue Jean Jaurès, 30220 Aigues-Mortes', '중심가의 과자점.', 'Sweet shop on the main street.'),
  place('aigues-mortes-cafe-1', 'aigues-mortes', 'cafe', 'Les Fées Café', '4 rue Émile Zola, 30220 Aigues-Mortes', '성벽 안의 카페.', 'Café inside the walls.'),

  // —— cannes ——
  place('cannes-fine_dining-1', 'cannes', 'fine_dining', 'La Cantine Provençale', '9 rue Bivouac Napoléon, 06400 Cannes', '프로방스 요리를 내는 식당.', 'Provençal restaurant.'),
  place('cannes-fine_dining-2', 'cannes', 'fine_dining', 'L\'Assiette Provençale', '9 quai Saint-Pierre, 06400 Cannes', '옛 항구 앞의 프로방스 요리 식당.', 'Provençal restaurant on the old port.'),
  place('cannes-bakery-1', 'cannes', 'bakery', 'Le Pain Paillasse', '49 rue Georges Clemenceau, 06400 Cannes', '르 쉬케 언덕 아래의 빵집.', 'Bakery below the Le Suquet hill.'),
  place('cannes-cafe-1', 'cannes', 'cafe', 'AMAMO Speciality Coffee', '74 rue Meynadier, 06400 Cannes', '메나디에 거리의 스페셜티 커피 카페.', 'Speciality coffee café on the Rue Meynadier.'),
  place('cannes-cafe-2', 'cannes', 'cafe', 'Cafés Sauvage', '12 rue Hélène Vagliano, 06400 Cannes', '시내 중심의 커피숍.', 'Coffee shop in the centre.'),

  // —— cassis: bakeries and cafés (2026-11-04) ——
  place('cassis-bakery-1', 'cassis', 'bakery', 'Boulangerie Lion', '28 rue Docteur Séverin Icard, 13260 Cassis', '마을 중심의 빵집.', 'Bakery in the village centre.'),
  place('cassis-cafe-1', 'cassis', 'cafe', 'Mamahé café', '26 rue de l\'Arène, 13260 Cassis', '브런치를 내는 카페.', 'Café serving brunch.'),
  place('cassis-cafe-2', 'cassis', 'cafe', 'Grain De Folie', '16 rue Docteur Séverin Icard, 13260 Cassis', '마을 중심의 카페.', 'Café in the village centre.'),

  // —— saint-tropez: bakeries and cafés (2026-11-04) ——
  place('saint-tropez-cafe-1', 'saint-tropez', 'cafe', 'AMA Matcha Lab', '15 rue des Remparts, 83990 Saint-Tropez', '구시가의 말차·스페셜티 커피 카페.', 'Matcha and speciality coffee café in the old town.'),

  // —— eze: bakeries and cafés (2026-11-04) ——
  place('eze-bakery-1', 'eze', 'bakery', 'Ma Première Boulangerie', 'Avenue de Verdun, 06360 Èze', '마을 아래 중간 코르니슈 도로변의 빵집.', 'Bakery on the Moyenne Corniche below the village.'),

  // —— menton: bakeries and cafés (2026-11-04) ——
  place('menton-bakery-1', 'menton', 'bakery', 'Atelier Boulanger', '49 rue d\'Adhémar de Lantagnac, 06500 Menton', '시내의 빵집.', 'Bakery in the town.'),
  place('menton-cafe-1', 'menton', 'cafe', 'Edwige Coffee', '3 rue Palmaro, 06500 Menton', '시내 중심의 커피숍.', 'Coffee shop in the centre.'),
  place('menton-cafe-2', 'menton', 'cafe', 'Panea', '11 avenue de Verdun, 06500 Menton', '베르됭 거리의 커피숍.', 'Coffee shop on the Avenue de Verdun.'),

  // —— colmar: bakeries and cafés (2026-11-04) ——
  place('colmar-bakery-1', 'colmar', 'bakery', 'Pâtisserie Gilg', '60 Grand Rue, 68000 Colmar', '구시가 그랑 뤼의 제과점.', 'Pâtisserie on the Grand Rue in the old town.'),
  place('colmar-cafe-1', 'colmar', 'cafe', 'La Bonneterie', '10A rue de la Poissonnerie, 68000 Colmar', '프티트 베니스 근처의 브런치 카페.', 'Brunch café near Petite Venise.'),
  place('colmar-cafe-2', 'colmar', 'cafe', 'AMETY Café', '6 rue des Tripiers, 68000 Colmar', '구시가의 커피·브런치 카페.', 'Coffee and brunch café in the old town.'),

  // —— arles: bakeries and cafés (2026-11-04) ——
  place('arles-bakery-1', 'arles', 'bakery', 'Pâtisserie Chocolaterie Masaki Yamamoto', '37 rue du 4 Septembre, 13200 Arles', '일본인 파티시에의 제과·초콜릿 가게.', 'Pâtisserie and chocolate shop run by a Japanese pastry chef.'),
  place('arles-bakery-2', 'arles', 'bakery', 'Peach', '2 rue de la République, 13200 Arles', '레퓌블리크 거리의 파티스리.', 'Pâtisserie on the Rue de la République.'),
  place('arles-cafe-1', 'arles', 'cafe', 'Le Petit Arles Coffee Shop', '29 rue de l\'Hôtel de Ville, 13200 Arles', '시청 거리의 커피숍.', 'Coffee shop on the Rue de l\'Hôtel de Ville.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Le%20Petit%20Arles%20Coffee%20Shop%20Arles' }),

  // —— isle-sur-la-sorgue: bakeries and cafés (2026-11-04) ——
  place('isle-sur-la-sorgue-bakery-1', 'isle-sur-la-sorgue', 'bakery', 'La Maison Jouvaud', '5 avenue des Quatre Otages, 84800 L\'Isle-sur-la-Sorgue', '프로방스 제과점 주보의 가게.', 'Shop of the Provençal pâtissier Jouvaud.'),
  place('isle-sur-la-sorgue-bakery-2', 'isle-sur-la-sorgue', 'bakery', 'Boulangerie Lefèvre', '241 cours Fernande Peyre, 84800 L\'Isle-sur-la-Sorgue', '시내의 빵집.', 'Bakery in the town.'),
  place('isle-sur-la-sorgue-cafe-1', 'isle-sur-la-sorgue', 'cafe', 'French Coffee Shop', '2 rue Carnot, 84800 L\'Isle-sur-la-Sorgue', '시내 중심의 커피숍.', 'Coffee shop in the centre.'),

  // —— chartres: bakeries and cafés (2026-11-04) ——
  place('chartres-bakery-1', 'chartres', 'bakery', 'La Boulangerie de Marlène', '1 place des Halles, 28000 Chartres', '시장 광장의 빵집.', 'Bakery on the Place des Halles.'),
  place('chartres-bakery-2', 'chartres', 'bakery', 'Carré Vanille', '17 rue de la Pie, 28000 Chartres', '구시가의 제과점.', 'Pâtisserie in the old town.'),
  place('chartres-cafe-1', 'chartres', 'cafe', 'Le Comptoir de Sarah', '6 place Billard, 28000 Chartres', '비야르 광장의 브런치 카페.', 'Brunch café on the Place Billard.'),
  place('chartres-cafe-2', 'chartres', 'cafe', 'Stellata', '23 rue du Soleil d\'Or, 28000 Chartres', '대성당 근처의 스페셜티 커피 카페.', 'Speciality coffee café near the cathedral.'),

  // —— honfleur: bakeries and cafés (2026-11-04) ——
  place('honfleur-bakery-1', 'honfleur', 'bakery', 'Pollen', '12 rue Haute, 14600 Honfleur', '오트 거리의 파티스리.', 'Pâtisserie on the Rue Haute.'),
  place('honfleur-cafe-1', 'honfleur', 'cafe', 'Le Brunch Café', '4 rue des Logettes, 14600 Honfleur', '계단 위쪽의 브런치 찻집.', 'Brunch tea room at the top of the steps.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Le%20Brunch%20Caf%C3%A9&query_place_id=ChIJN2qv9Mcz4EcRZigcEUwAiL0' }),

  // —— etretat: bakeries and cafés (2026-11-04) ——
  place('etretat-bakery-1', 'etretat', 'bakery', 'Le Petit Accent', '38 rue Notre-Dame, 76790 Étretat', '마을 중심의 빵집.', 'Bakery in the village centre.'),
  place('etretat-bakery-2', 'etretat', 'bakery', 'MJ Maison Piquenot', '19 avenue George V, 76790 Étretat', '마을의 빵집.', 'Village bakery.'),

  // —— bayeux: bakeries and cafés (2026-11-04) ——
  place('bayeux-bakery-1', 'bayeux', 'bakery', 'La Pâtisserie de Guillaume', '20 rue Saint-Martin, 14400 Bayeux', '생마르탱 거리의 파티스리.', 'Pâtisserie on the Rue Saint-Martin.'),
  place('bayeux-bakery-2', 'bayeux', 'bakery', 'À la Reine Mathilde', '47 rue Saint-Martin, 14400 Bayeux', '생마르탱 거리의 오래된 파티스리 겸 찻집.', 'Long-established pâtisserie and tea room on the Rue Saint-Martin.'),
  place('bayeux-cafe-1', 'bayeux', 'cafe', 'Le Café Cuillère', '33 rue Saint-Jean, 14400 Bayeux', '생장 거리의 찻집.', 'Tea room on the Rue Saint-Jean.'),
  place('bayeux-cafe-2', 'bayeux', 'cafe', 'Bisette', '4 rue Saint-Jean, 14400 Bayeux', '생장 거리의 커피숍.', 'Coffee shop on the Rue Saint-Jean.'),

  // —— saint-malo: bakeries and cafés (2026-11-04) ——
  place('saint-malo-bakery-1', 'saint-malo', 'bakery', 'Boulangerie Pâtisserie de la Cathédrale', '1 rue du Pourpris, 35400 Saint-Malo', '성벽 안 대성당 근처의 빵집.', 'Bakery near the cathedral inside the walls.'),
  place('saint-malo-cafe-1', 'saint-malo', 'cafe', 'Cavoua Coffee Spot', '3 rue des Orbettes, 35400 Saint-Malo', '성벽 안의 카페.', 'Café inside the walls.'),

  // —— la-rochelle: bakeries and cafés (2026-11-04) ——
  place('la-rochelle-bakery-1', 'la-rochelle', 'bakery', 'Théo Chereau Pâtisserie', '7 rue du Minage, 17000 La Rochelle', '구시가 아케이드 거리의 파티스리.', 'Pâtisserie on an arcaded old-town street.'),
  place('la-rochelle-bakery-2', 'la-rochelle', 'bakery', 'Pâton Boulangerie', '57 quai Valin, 17000 La Rochelle', '옛 항구 부두의 빵집.', 'Bakery on the quay of the old port.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=P%C3%82TON%20Boulangerie&query_place_id=ChIJ9btigTBTAUgRVenCtYnUimE' }),
  place('la-rochelle-cafe-1', 'la-rochelle', 'cafe', 'Brother\'s Coffee Shop', '8 rue du Port, 17000 La Rochelle', '옛 항구 근처의 커피숍.', 'Coffee shop near the old port.'),
  place('la-rochelle-cafe-2', 'la-rochelle', 'cafe', 'Chez Albert', '3 rue Gargoulleau, 17000 La Rochelle', '구시가의 커피숍.', 'Coffee shop in the old town.'),

  // —— arcachon: bakeries and cafés (2026-11-04) ——
  place('arcachon-bakery-1', 'arcachon', 'bakery', 'Dunes Blanches Chez Pascal', '21 avenue Gambetta, 33120 Arcachon', '아르카숑 슈케트 과자 \'뒨 블랑슈\' 가게.', 'Shop for the Dunes Blanches, Arcachon’s cream-filled choux puffs.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Dunes%20Blanches%20Chez%20Pascal%20Arcachon&query_place_id=ChIJfwhw4wOfVA0R92WrX3S-r9E' }),
  place('arcachon-cafe-1', 'arcachon', 'cafe', 'Maison & Tartine', '6 place Lucien de Gracia, 33120 Arcachon', '시내의 브런치 카페.', 'Brunch café in the town.'),
  place('arcachon-cafe-2', 'arcachon', 'cafe', 'Blooming Café', '5 rue du Maréchal de Lattre de Tassigny, 33120 Arcachon', '시내의 브런치 카페.', 'Brunch café in the town.'),

  // —— ajaccio: bakeries and cafés (2026-11-04) ——
  place('ajaccio-bakery-1', 'ajaccio', 'bakery', 'Maison Galeani', '3 rue Cardinal Fesch, 20000 Ajaccio', '구시가 페슈 거리의 빵집.', 'Bakery on the Rue Cardinal Fesch in the old town.'),
  place('ajaccio-cafe-1', 'ajaccio', 'cafe', 'Carpe Diem Coffee Shop', '51 cours Napoléon, 20000 Ajaccio', '나폴레옹 대로의 커피숍.', 'Coffee shop on the Cours Napoléon.'),

  // —— bonifacio: bakeries and cafés (2026-11-04) ——
  place('bonifacio-bakery-1', 'bonifacio', 'bakery', 'L\'Ortulinu', 'Rue Paul Nicolaï, 20169 Bonifacio', '고지대 구시가의 빵집.', 'Bakery in the upper old town.'),
  place('bonifacio-bakery-2', 'bonifacio', 'bakery', 'Pâtisserie Sorba', 'Rue Saint-Dominique, 20169 Bonifacio', '고지대 구시가의 제과점.', 'Pastry shop in the upper old town.'),

  // —— calvi: bakeries and cafés (2026-11-04) ——
  place('calvi-bakery-1', 'calvi', 'bakery', 'Kelly\'s Pastry', '9 rue Maréchal Joffre, 20260 Calvi', '시내의 제과점.', 'Pastry shop in the town.'),

  // —— carcassonne: bakeries and cafés (2026-11-04) ——
  place('carcassonne-bakery-1', 'carcassonne', 'bakery', 'La Boulangerie de la Cité', '3 rue Saint-Louis, 11000 Carcassonne', '성채(라 시테) 안의 빵집.', 'Bakery inside La Cité.'),
  place('carcassonne-bakery-2', 'carcassonne', 'bakery', 'Boulangerie-Pâtisserie Papineau', '57 rue de Verdun, 11000 Carcassonne', '아랫마을(바스티드)의 빵집.', 'Bakery in the lower town (Bastide).'),
  place('carcassonne-cafe-1', 'carcassonne', 'cafe', 'Bay\'Cake', '37 boulevard Joseph Gay-Lussac, 11000 Carcassonne', '아랫마을의 브런치 카페.', 'Brunch café in the lower town.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Bay%27Cake%20Carcassonne' }),

  // —— narbonne: bakeries and cafés (2026-11-04) ——
  place('narbonne-bakery-1', 'narbonne', 'bakery', 'Chabana Pâtisserie Fine', '30 rue de l\'Ancien Courrier, 11100 Narbonne', '시내의 파티스리.', 'Pâtisserie in the town.'),
  place('narbonne-cafe-1', 'narbonne', 'cafe', 'Cortado', 'Place des Quatre Fontaines, 11100 Narbonne', '시내의 커피숍.', 'Coffee shop in the town.'),
  place('narbonne-cafe-2', 'narbonne', 'cafe', 'Bobarista Gourmet', '4 place de Verdun, 11100 Narbonne', '시청 근처 베르됭 광장의 커피숍.', 'Coffee shop on the Place de Verdun near the town hall.'),

  // —— perpignan: bakeries and cafés (2026-11-04) ——
  place('perpignan-cafe-1', 'perpignan', 'cafe', 'La Cafetière Catalane', '17 rue de l\'Ange, 66000 Perpignan', '구시가의 커피숍.', 'Coffee shop in the old town.'),
  place('perpignan-cafe-2', 'perpignan', 'cafe', 'FLOR café céramique', '7 rue du Castillet, 66000 Perpignan', '카스티예 성문 근처의 카페.', 'Café near the Castillet gate.'),

  // —— sete: bakeries and cafés (2026-11-04) ——
  place('sete-bakery-1', 'sete', 'bakery', 'Boulangerie Anthony Hersog', '66 Grand Rue Mario Roustan, 34200 Sète', '중심가의 빵집.', 'Bakery on the main street.'),
  place('sete-bakery-2', 'sete', 'bakery', 'La Carioca', '20 quai Maréchal de Lattre de Tassigny, 34200 Sète', '운하 부두의 유기농 빵집.', 'Organic bakery on the canal quay.'),
  place('sete-cafe-1', 'sete', 'cafe', 'Polponero Café', '9 rue Alsace-Lorraine, 34200 Sète', '시내의 커피숍.', 'Coffee shop in the town.'),
  place('sete-cafe-2', 'sete', 'cafe', 'Café Fleurette', '28 rue Alsace-Lorraine, 34200 Sète', '시내의 커피숍.', 'Coffee shop in the town.'),

  // —— nimes: bakeries and cafés (2026-11-04) ——
  place('nimes-bakery-1', 'nimes', 'bakery', 'Pâtisserie Francin', '25 rue de la République, 30900 Nîmes', '아레나 근처 레퓌블리크 거리의 파티스리.', 'Pâtisserie on the Rue de la République near the Arena.'),
  place('nimes-cafe-1', 'nimes', 'cafe', 'TEXTURES', '8 rue Racine, 30000 Nîmes', '구시가의 커피숍.', 'Coffee shop in the old town.'),
  place('nimes-cafe-2', 'nimes', 'cafe', 'Cafés Nadal', '7 rue Saint-Castor, 30000 Nîmes', '대성당 근처의 커피 로스터리 가게.', 'Coffee roaster’s shop near the cathedral.'),

  // —— antibes: bakeries and cafés (2026-11-04) ——
  place('antibes-bakery-1', 'antibes', 'bakery', 'Lilian Bonnefoi', '2 place du Safranier, 06600 Antibes', '구시가 사프라니에 지구의 파티스리.', 'Pâtisserie in the Safranier quarter of the old town.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Lilian%20Bonnefoi&query_place_id=ChIJv50utOrVzRIRzYFqQTPhFrE' }),
  place('antibes-bakery-2', 'antibes', 'bakery', 'Boulangerie Veziano', '2 rue de la Pompe, 06600 Antibes', '구시가의 빵집.', 'Bakery in the old town.'),
  place('antibes-cafe-1', 'antibes', 'cafe', 'NOMADS coffee', '3 rue Sade, 06600 Antibes', '구시가의 커피숍.', 'Coffee shop in the old town.'),
  place('antibes-cafe-2', 'antibes', 'cafe', 'La Torref de Fersen', '10 rue Lacan, 06600 Antibes', '구시가의 커피 로스터리.', 'Coffee roaster in the old town.'),

  // —— grasse: bakeries and cafés (2026-11-04) ——
  place('grasse-cafe-1', 'grasse', 'cafe', 'Café Fleur', '19 rue de l\'Oratoire, 06130 Grasse', '구시가의 커피숍.', 'Coffee shop in the old town.'),

  // —— saint-paul-de-vence: bakeries and cafés (2026-11-04) ——
  place('saint-paul-de-vence-cafe-1', 'saint-paul-de-vence', 'cafe', 'Selah Atelier', '2 rue du Bresc, 06570 Saint-Paul-de-Vence', '성벽 마을 안의 커피숍.', 'Coffee shop inside the walled village.'),

  // —— lille: restaurants, bakeries and cafés (2026-11-08) ——
  place('lille-fine_dining-1', 'lille', 'fine_dining', 'Ginko', '70 rue de l\'Hôpital-Militaire, 59000 Lille, France', '현대 요리 레스토랑. 미쉐린 1스타.', 'Modern cuisine. One MICHELIN star.', { michelin: 'star1' }),
  place('lille-fine_dining-2', 'lille', 'fine_dining', 'Pureté', '79 rue de la Monnaie, 59000 Lille, France', '비유 릴의 창의 요리 레스토랑. 미쉐린 1스타.', 'Creative cuisine in Vieux-Lille. One MICHELIN star.', { michelin: 'star1' }),
  place('lille-fine_dining-3', 'lille', 'fine_dining', 'Le Restaurant du Cerisier', '14 avenue du Peuple-Belge, 59000 Lille, France', '창의 요리 레스토랑. 미쉐린 1스타.', 'Creative cuisine. One MICHELIN star.', { michelin: 'star1' }),
  place('lille-fine_dining-4', 'lille', 'fine_dining', 'Sébastopol', '1 place Sébastopol, 59000 Lille, France', '세바스토폴 광장의 현대 요리 레스토랑. 미쉐린 가이드 선정.', 'Modern cuisine on Place Sébastopol. In the MICHELIN Guide.'),
  place('lille-bakery-1', 'lille', 'bakery', 'Méert', '27 rue Esquermoise, 59800 Lille, France', '1761년 문을 연 과자점으로, 바닐라 크림을 넣은 얇은 와플이 명물입니다.', 'The pâtisserie founded in 1761, famous for its thin vanilla-filled waffles.'),
  place('lille-bakery-2', 'lille', 'bakery', 'Boulangerie Vianney Degruson', '102 rue Saint-André, 59800 Lille, France', '비유 릴의 빵집 겸 과자점.', 'A bakery and pâtisserie in Vieux-Lille.'),
  place('lille-cafe-1', 'lille', 'cafe', 'Terres de Café', '6 rue de la Monnaie, 59800 Lille, France', '비유 릴의 스페셜티 커피 카페.', 'A specialty coffee café in Vieux-Lille.'),
  place('lille-cafe-2', 'lille', 'cafe', 'Elizabeth\'s', '71 rue Basse, 59800 Lille, France', '비유 릴의 영국식 티룸.', 'An English-style tea room in Vieux-Lille.'),

  // —— nantes: restaurants, bakeries and cafés (2026-11-08) ——
  place('nantes-fine_dining-1', 'nantes', 'fine_dining', 'Les Cadets', '15 rue des Hauts-Pavés, 44000 Nantes, France', '현대 요리 레스토랑. 미쉐린 1스타.', 'Modern cuisine. One MICHELIN star.', { michelin: 'star1' }),
  place('nantes-fine_dining-2', 'nantes', 'fine_dining', 'L\'Atlantide 1874 - Maison Guého', '5 rue de l\'Hermitage, 44100 Nantes, France', '루아르강이 내려다보이는 저택의 현대 요리. 미쉐린 1스타.', 'Modern cuisine in a mansion overlooking the Loire. One MICHELIN star.', { michelin: 'star1' }),
  place('nantes-fine_dining-3', 'nantes', 'fine_dining', 'LuluRouget', '4 place Albert-Camus, 44200 Nantes, France', '낭트섬의 현대 요리 레스토랑. 미쉐린 1스타.', 'Modern cuisine on the Île de Nantes. One MICHELIN star.', { michelin: 'star1' }),
  place('nantes-fine_dining-4', 'nantes', 'fine_dining', 'La Mandale', '32 rue Léon-Jamin, 44000 Nantes, France', '농장 식재료를 쓰는 작은 식당. 미쉐린 빕 구르망.', 'A small farm-to-table restaurant. MICHELIN Bib Gourmand.', { michelin: 'bib' }),
  place('nantes-fine_dining-5', 'nantes', 'fine_dining', 'OBBO', '10 allée des Tanneurs, 44000 Nantes, France', '현대 요리 비스트로. 미쉐린 빕 구르망.', 'A modern bistro. MICHELIN Bib Gourmand.', { michelin: 'bib' }),
  place('nantes-bakery-1', 'nantes', 'bakery', 'La Petite Boulangerie', '1 place Saint-Félix, 44000 Nantes, France', '동네 빵집.', 'A neighbourhood bakery.'),
  place('nantes-bakery-2', 'nantes', 'bakery', 'ArnO Boulangerie', '16 rue de Verdun, 44000 Nantes, France', '구시가의 빵집.', 'A bakery in the old centre.'),
  place('nantes-cafe-1', 'nantes', 'cafe', 'Madeleine Café', '7 rue Pelisson, 44000 Nantes, France', '커피 전문점.', 'A coffee shop.'),
  place('nantes-cafe-2', 'nantes', 'cafe', 'Café Penché', '17 rue des Vieilles-Douves, 44000 Nantes, France', '구시가의 카페.', 'A café in the old centre.'),

  // —— quimper: restaurants, bakeries and cafés (2026-11-08) ——
  place('quimper-fine_dining-1', 'quimper', 'fine_dining', 'Allium', '88 boulevard de Créac\'h-Gwen, 29000 Quimper, France', '창의 요리 레스토랑. 미쉐린 1스타.', 'Creative cuisine. One MICHELIN star.', { michelin: 'star1' }),
  place('quimper-fine_dining-2', 'quimper', 'fine_dining', 'Ti-Coz', '4 Hent-Koz, 29000 Quimper, France', '전통 요리 식당. 미쉐린 빕 구르망.', 'Traditional cooking. MICHELIN Bib Gourmand.', { michelin: 'bib' }),
  place('quimper-fine_dining-3', 'quimper', 'fine_dining', 'Éclosion', '3 rue Laennec, 29000 Quimper, France', '현대 요리 비스트로. 미쉐린 빕 구르망.', 'A modern bistro. MICHELIN Bib Gourmand.', { michelin: 'bib' }),
  place('quimper-fine_dining-4', 'quimper', 'fine_dining', 'Le Flaveur', '4 rue Duquesne, 29900 Concarneau, France', '콩카르노의 현대 요리 식당. 미쉐린 빕 구르망.', 'Modern cooking in Concarneau. MICHELIN Bib Gourmand.', { michelin: 'bib' }),
  place('quimper-fine_dining-5', 'quimper', 'fine_dining', 'Crêperie du Quartier', '16 rue du Sallé, 29000 Quimper, France', '버터 광장 옆의 크레프·갈레트 식당.', 'Crêpes and galettes beside the Place au Beurre.'),
  place('quimper-cafe-1', 'quimper', 'cafe', 'Sélène Café', '20 rue des Boucheries, 29000 Quimper, France', '구시가의 커피 전문점 겸 식료품점.', 'A coffee shop and fine-food store in the old town.'),
  place('quimper-cafe-2', 'quimper', 'cafe', 'Kafeenn Coffee Shop', '1 place au Beurre, 29000 Quimper, France', '버터 광장의 커피 전문점.', 'A coffee shop on the Place au Beurre.'),

  // —— blois: restaurants, bakeries and cafés (2026-11-08) ——
  place('blois-fine_dining-1', 'blois', 'fine_dining', 'Christophe Hay - Fleur de Loire', '26 quai Villebois-Mareuil, 41000 Blois, France', '루아르강 가 호텔의 현대·창의 요리. 미쉐린 2스타.', 'Modern, creative cuisine at a hotel on the Loire. Two MICHELIN stars.', { michelin: 'star2' }),
  place('blois-fine_dining-2', 'blois', 'fine_dining', 'Assa', '26 avenue du Maréchal-Maunoury, 41000 Blois, France', '루아르강이 보이는 창의 요리 레스토랑. 미쉐린 1스타.', 'Creative cuisine with Loire views. One MICHELIN star.', { michelin: 'star1' }),
  place('blois-fine_dining-3', 'blois', 'fine_dining', 'Le Médicis', '2 allée François-1er, 41000 Blois, France', '현대 요리 레스토랑. 미쉐린 가이드 선정.', 'Modern cuisine. In the MICHELIN Guide.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Le%20M%C3%A9dicis%20Restaurant&query_place_id=ChIJu1UwkppX40cR84Ke6T2Ddac' }),
  place('blois-bakery-1', 'blois', 'bakery', 'Boulangerie Chouquette', '2 rue Jean-de-La-Fontaine, 41000 Blois, France', '동네 빵집.', 'A neighbourhood bakery.'),
  place('blois-bakery-2', 'blois', 'bakery', 'Boulangerie Anaïs et Renan Picart', '7 rue du Commerce, 41000 Blois, France', '구시가의 빵집 겸 과자점.', 'A bakery and pâtisserie in the old town.'),
  place('blois-cafe-1', 'blois', 'cafe', 'Lauren\'s Coffee Shop', '10 rue Émile-Laurens, 41000 Blois, France', '커피 전문점.', 'A coffee shop.'),

  // —— nancy: restaurants, bakeries and cafés (2026-11-08) ——
  place('nancy-fine_dining-1', 'nancy', 'fine_dining', 'La Maison dans le Parc', '3 rue Sainte-Catherine, 54000 Nancy, France', '페피니에르 공원 옆 저택의 창의 요리. 미쉐린 1스타.', 'Creative cuisine in a house by the Pépinière park. One MICHELIN star.', { michelin: 'star1' }),
  place('nancy-fine_dining-2', 'nancy', 'fine_dining', 'Le Capu', '31 rue Gambetta, 54000 Nancy, France', '현대 요리 레스토랑. 미쉐린 가이드 선정.', 'Modern cuisine. In the MICHELIN Guide.'),
  place('nancy-fine_dining-3', 'nancy', 'fine_dining', 'Transparence - La Table de Patrick Fréchin', '28 rue Stanislas, 54000 Nancy, France', '스타니슬라스 거리의 현대 요리 레스토랑. 미쉐린 가이드 선정.', 'Modern cuisine on Rue Stanislas. In the MICHELIN Guide.'),
  place('nancy-bakery-1', 'nancy', 'bakery', 'Boulangerie Pâtisserie Jérôme Poiré', '134 rue Saint-Dizier, 54000 Nancy, France', '시내의 빵집 겸 과자점.', 'A bakery and pâtisserie in town.'),

  // —— grenoble: restaurants, bakeries and cafés (2026-11-08) ——
  place('grenoble-fine_dining-1', 'grenoble', 'fine_dining', 'Maison Fantin Latour - Stéphane Froidevaux', '1 rue Général-de-Beylie, 38000 Grenoble, France', '화가 팡탱 라투르의 옛 저택에서 내는 현대·창의 요리. 미쉐린 1스타.', 'Modern, creative cuisine in the painter Fantin-Latour’s former house. One MICHELIN star.', { michelin: 'star1' }),
  place('grenoble-fine_dining-2', 'grenoble', 'fine_dining', 'Tohu Bohu', '16 rue Chenoise, 38000 Grenoble, France', '구시가의 현대 요리 비스트로. 미쉐린 빕 구르망.', 'A modern bistro in the old town. MICHELIN Bib Gourmand.', { michelin: 'bib' }),
  place('grenoble-fine_dining-3', 'grenoble', 'fine_dining', 'L\'Amélyss', '3 boulevard Gambetta, 38000 Grenoble, France', '현대 요리 레스토랑. 미쉐린 가이드 선정.', 'Modern cuisine. In the MICHELIN Guide.'),
  place('grenoble-bakery-1', 'grenoble', 'bakery', 'Boulangerie Le Fournil Notre-Dame - Maison Briffod', '8 rue Frédéric-Taulier, 38000 Grenoble, France', '노트르담 구역의 빵집.', 'A bakery in the Notre-Dame quarter.'),
  place('grenoble-bakery-2', 'grenoble', 'bakery', 'Pâtisserie Sarrazin', '10 place Victor-Hugo, 38000 Grenoble, France', '빅토르 위고 광장의 과자점.', 'A pâtisserie on Place Victor-Hugo.'),
  place('grenoble-cafe-1', 'grenoble', 'cafe', 'Papapy', '4 place de Gordes, 38000 Grenoble, France', '구시가 광장의 티룸 겸 브런치 카페.', 'A tea room and brunch café on an old-town square.'),
  place('grenoble-cafe-2', 'grenoble', 'cafe', 'Tower Coffee', '6 place du Docteur-Léon-Martin, 38000 Grenoble, France', '커피 전문점.', 'A coffee shop.'),

  // —— clermont-ferrand: restaurants, bakeries and cafés (2026-11-08) ——
  place('clermont-ferrand-fine_dining-1', 'clermont-ferrand', 'fine_dining', 'Le Pré - Xavier Beaudiment', '3 route de la Baraque, 63000 Clermont-Ferrand, France', '화산 지대 식재료를 쓰는 창의 요리. 미쉐린 2스타.', 'Creative cuisine built on produce from the volcano country. Two MICHELIN stars.', { michelin: 'star2' }),
  place('clermont-ferrand-fine_dining-2', 'clermont-ferrand', 'fine_dining', 'Jean-Claude Leclerc', '12 rue Saint-Adjutor, 63000 Clermont-Ferrand, France', '현대 요리 레스토랑. 미쉐린 1스타.', 'Modern cuisine. One MICHELIN star.', { michelin: 'star1' }),
  place('clermont-ferrand-fine_dining-3', 'clermont-ferrand', 'fine_dining', 'L\'Ostal', '16 rue Claussmann, 63000 Clermont-Ferrand, France', '창의 요리 레스토랑. 미쉐린 1스타.', 'Creative cuisine. One MICHELIN star.', { michelin: 'star1' }),
  place('clermont-ferrand-fine_dining-4', 'clermont-ferrand', 'fine_dining', 'Le Chardonnay', '1 place Philippe-Marcombes, 63000 Clermont-Ferrand, France', '와인 비스트로. 미쉐린 빕 구르망.', 'A wine bistro. MICHELIN Bib Gourmand.', { michelin: 'bib' }),
  place('clermont-ferrand-bakery-1', 'clermont-ferrand', 'bakery', 'Pâtisserie Alexis Thauvin', '20 rue des Gras, 63000 Clermont-Ferrand, France', '대성당 앞 거리의 과자점.', 'A pâtisserie on the street below the cathedral.'),
  place('clermont-ferrand-cafe-1', 'clermont-ferrand', 'cafe', 'La Fée Carabosse', '7 rue des Vieillards, 63000 Clermont-Ferrand, France', '구시가의 티룸.', 'A tea room in the old town.'),
  place('clermont-ferrand-cafe-2', 'clermont-ferrand', 'cafe', 'Café Amour', '20 boulevard Desaix, 63000 Clermont-Ferrand, France', '커피 전문점.', 'A coffee shop.'),

  // —— le-puy-en-velay: restaurants, bakeries and cafés (2026-11-08) ——
  place('le-puy-en-velay-fine_dining-1', 'le-puy-en-velay', 'fine_dining', 'Le Chamarlenc', '19 rue Raphaël, 43000 Le Puy-en-Velay, France', '구시가의 창의 요리 레스토랑. 미쉐린 1스타.', 'Creative cuisine in the old town. One MICHELIN star.', { michelin: 'star1' }),
  place('le-puy-en-velay-fine_dining-2', 'le-puy-en-velay', 'fine_dining', 'L\'Émotion', '15 place Cadelade, 43000 Le Puy-en-Velay, France', '현대 요리 비스트로. 미쉐린 빕 구르망.', 'A modern bistro. MICHELIN Bib Gourmand.', { michelin: 'bib' }),
  place('le-puy-en-velay-bakery-1', 'le-puy-en-velay', 'bakery', 'La Constantinoise', '1 rue Portail-d\'Avignon, 43000 Le Puy-en-Velay, France', '구시가의 과자점.', 'A pâtisserie in the old town.'),
  place('le-puy-en-velay-bakery-2', 'le-puy-en-velay', 'bakery', 'Pâtisserie la Gourmandiz', '14 rue Porte-Aiguière, 43000 Le Puy-en-Velay, France', '시내의 과자점.', 'A pâtisserie in town.'),

  // —— sarlat: restaurants, bakeries and cafés (2026-11-08) ——
  place('sarlat-fine_dining-1', 'sarlat', 'fine_dining', 'La Belle Étoile', '285 promenade de la Batellerie, 24250 La Roque-Gageac, France', '도르도뉴강 가 절벽 마을의 전통 요리. 미쉐린 빕 구르망.', 'Traditional cooking in the cliffside village on the Dordogne. MICHELIN Bib Gourmand.', { michelin: 'bib' }),
  place('sarlat-fine_dining-2', 'sarlat', 'fine_dining', 'L\'Adresse', '12 rue Fénelon, 24200 Sarlat-la-Canéda, France', '구시가의 프랑스 요리 식당.', 'French cooking in the old town.'),
  place('sarlat-fine_dining-3', 'sarlat', 'fine_dining', 'Le Présidial', '6 rue Landry, 24200 Sarlat-la-Canéda, France', '옛 법원 저택과 정원의 페리고르 요리.', 'Périgord cooking in a former courthouse mansion and garden.'),
  place('sarlat-fine_dining-4', 'sarlat', 'fine_dining', 'Auberge Le Mirandol', '7 rue des Consuls, 24200 Sarlat-la-Canéda, France', '구시가 거리의 페리고르 향토 요리.', 'Périgord regional cooking on an old-town street.'),
  place('sarlat-bakery-1', 'sarlat', 'bakery', 'Maison Lissajoux', '8 avenue du Général-Leclerc, 24200 Sarlat-la-Canéda, France', '구시가 옆의 빵집 겸 과자점.', 'A bakery and pâtisserie beside the old town.'),

  // —— rocamadour: restaurants, bakeries and cafés (2026-11-08) ——
  place('rocamadour-fine_dining-1', 'rocamadour', 'fine_dining', 'Château de la Treyne', '3135 route des Deux-Châteaux, 46200 Lacave, France', '도르도뉴강 위 성 호텔의 현대 요리. 미쉐린 1스타.', 'Modern cuisine at a castle hotel above the Dordogne. One MICHELIN star.', { michelin: 'star1' }),
  place('rocamadour-fine_dining-2', 'rocamadour', 'fine_dining', 'Le Voyage d\'Ernestine', '182 Grand-Rue, 46500 Alvignac, France', '이웃 마을의 현대 요리 비스트로. 미쉐린 빕 구르망.', 'A modern bistro in a neighbouring village. MICHELIN Bib Gourmand.', { michelin: 'bib' }),
  place('rocamadour-fine_dining-3', 'rocamadour', 'fine_dining', 'Hôtel Restaurant Le Bellevue', 'L\'Hospitalet, 46500 Rocamadour, France', '절벽 마을 전망의 프랑스 요리 식당.', 'French cooking with a view of the cliff village.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=H%C3%B4tel%20Restaurant%20Le%20Bellevue&query_place_id=ChIJFZBJnbLFrBIRu95Wim3F9BQ' }),
  place('rocamadour-fine_dining-4', 'rocamadour', 'fine_dining', 'Beau Site', 'Rue Roland-le-Preux, 46500 Rocamadour, France', '중세 마을 안 호텔 식당.', 'The hotel restaurant inside the medieval village.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Beau%20Site%20-%20Jehan%20de%20Valon&query_place_id=ChIJjwADlSDFrBIR8WjCdea8LsE' }),

  // —— albi: restaurants, bakeries and cafés (2026-11-08) ——
  place('albi-fine_dining-1', 'albi', 'fine_dining', 'L\'Épicurien', '42 place Jean-Jaurès, 81000 Albi, France', '현대 요리 레스토랑. 미쉐린 빕 구르망.', 'Modern cuisine. MICHELIN Bib Gourmand.', { michelin: 'bib' }),
  place('albi-fine_dining-2', 'albi', 'fine_dining', 'Alchimy', '12 place du Palais, 81000 Albi, France', '온실 같은 방의 현대 요리 레스토랑. 미쉐린 가이드 선정.', 'Modern cuisine in a conservatory-like dining room. In the MICHELIN Guide.'),
  place('albi-bakery-1', 'albi', 'bakery', 'Cédric Millet Pâtisserie Fine', '102 rue Porta, 81000 Albi, France', '과자점.', 'A pâtisserie.'),
  place('albi-cafe-1', 'albi', 'cafe', 'Sweet Rose', '1 rue de l\'Oulmet, 81000 Albi, France', '구시가의 티룸.', 'A tea room in the old town.'),

  // —— saint-jean-pied-de-port: restaurants, bakeries and cafés (2026-11-08) ——
  place('saint-jean-pied-de-port-fine_dining-1', 'saint-jean-pied-de-port', 'fine_dining', 'Jarapea', '94 rue du Fronton, 64220 Irouléguy, France', '포도밭 마을의 현대 요리 식당. 미쉐린 빕 구르망.', 'Modern cooking in the wine village. MICHELIN Bib Gourmand.', { michelin: 'bib' }),
  place('saint-jean-pied-de-port-fine_dining-2', 'saint-jean-pied-de-port', 'fine_dining', 'Café de la Paix', '4 place Floquet, 64220 Saint-Jean-Pied-de-Port, France', '광장의 바스크 요리 식당 겸 카페.', 'Basque food and café on the main square.'),
  place('saint-jean-pied-de-port-fine_dining-3', 'saint-jean-pied-de-port', 'fine_dining', 'Restaurant Oillarburu', '8 rue de l\'Église, 64220 Saint-Jean-Pied-de-Port, France', '바스크 요리 식당.', 'Basque cooking.'),
  place('saint-jean-pied-de-port-bakery-1', 'saint-jean-pied-de-port', 'bakery', 'Pâtisserie Artizarra', '12 avenue Renaud, 64220 Saint-Jean-Pied-de-Port, France', '바스크 케이크를 굽는 과자점.', 'A pâtisserie baking gâteau basque.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=P%C3%A2tisserie%20Artizarra&query_place_id=ChIJQRo3vGPVUA0RJhbTn0th4bQ' }),

  // —— pau: restaurants, bakeries and cafés (2026-11-08) ——
  place('pau-fine_dining-1', 'pau', 'fine_dining', 'L\'Interprète', '8 rue des Orphelines, 64000 Pau, France', '현대 프랑스 요리 레스토랑.', 'Modern French cuisine.'),
  place('pau-fine_dining-2', 'pau', 'fine_dining', 'L\'Opéra', '10 rue Samonzet, 64000 Pau, France', '프랑스 요리 식당.', 'French cooking.'),
  place('pau-fine_dining-3', 'pau', 'fine_dining', 'Le Canard Royal', '13 rue du Moulin, 64000 Pau, France', '오리 요리를 내는 남서부 요리 식당.', 'South-western cooking built around duck.'),
  place('pau-bakery-1', 'pau', 'bakery', 'Maison Constanti', '10 rue Henri-IV, 64000 Pau, France', '성 근처의 과자점 겸 초콜릿 가게.', 'A pâtisserie and chocolatier near the castle.'),
  place('pau-bakery-2', 'pau', 'bakery', 'Boulangerie Grangé', '12 rue Maréchal-Foch, 64000 Pau, France', '시내의 빵집.', 'A bakery in town.'),

  // —— lourdes: restaurants, bakeries and cafés (2026-11-08) ——
  place('lourdes-fine_dining-1', 'lourdes', 'fine_dining', 'Le B', '66 rue de la Grotte, 65100 Lourdes, France', '성역 가는 길의 프랑스 요리 레스토랑.', 'French cuisine on the street to the sanctuary.'),
  place('lourdes-fine_dining-2', 'lourdes', 'fine_dining', 'O Piment Rouge', '37 rue de la Grotte, 65100 Lourdes, France', '남서부 향토 요리 식당.', 'South-western regional cooking.'),
  place('lourdes-fine_dining-3', 'lourdes', 'fine_dining', 'Restaurant Divin', '6 place de l\'Église, 65100 Lourdes, France', '포르투갈 요리 식당.', 'Portuguese cooking.'),
  place('lourdes-bakery-1', 'lourdes', 'bakery', 'Boulangerie des Pyrénées', '11 avenue François-Abadie, 65100 Lourdes, France', '시내의 빵집.', 'A bakery in town.'),

  // —— bastia: restaurants, bakeries and cafés (2026-11-08) ——
  place('bastia-fine_dining-1', 'bastia', 'fine_dining', 'ADN', '1 rue de l\'Ancienne-Poste, 20200 Bastia, France', '현대 요리 레스토랑. 미쉐린 가이드 선정.', 'Modern cuisine. In the MICHELIN Guide.'),
  place('bastia-fine_dining-2', 'bastia', 'fine_dining', 'Radiche', '4 place de l\'Hôtel-de-Ville, 20200 Bastia, France', '구시가 광장의 현대 요리 식당. 미쉐린 가이드 선정.', 'Modern cooking on the old-town square. In the MICHELIN Guide.'),
  place('bastia-fine_dining-3', 'bastia', 'fine_dining', 'Le Pirate', 'Port, 20222 Erbalunga, France', '카프 코르스 어촌 항구의 현대 요리 레스토랑. 미쉐린 가이드 선정.', 'Modern cuisine at the harbour of a Cap Corse fishing village. In the MICHELIN Guide.'),
  place('bastia-bakery-1', 'bastia', 'bakery', 'A Biscutteria', '14 rue Napoléon, 20200 Bastia, France', '코르시카 전통 과자 비스킷 가게.', 'A shop of traditional Corsican biscuits.'),
  place('bastia-bakery-2', 'bastia', 'bakery', 'Pâtisserie Chocolaterie Leoncini', '3 rue du Commandant-Luce-de-Casabianca, 20200 Bastia, France', '과자점 겸 초콜릿 가게.', 'A pâtisserie and chocolatier.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=P%C3%A2tisserie%20Chocolaterie%20Leoncini&query_place_id=ChIJG6D5-gMk1xIR4ZniNtrnnZg' }),

  // —— corte: restaurants, bakeries and cafés (2026-11-08) ——
  place('corte-fine_dining-1', 'corte', 'fine_dining', 'A Funtana', '1 ruelle de la Fontaine, 20250 Corte, France', '윗마을의 코르시카 요리 식당.', 'Corsican cooking in the upper town.'),
  place('corte-fine_dining-2', 'corte', 'fine_dining', 'U Museu', 'Rampe Ribanelle, 20250 Corte, France', '성채 아래의 코르시카 요리 식당.', 'Corsican cooking below the citadel.'),
  place('corte-fine_dining-3', 'corte', 'fine_dining', 'A Casuccia', '12 rue Scoliscia, 20250 Corte, France', '코르시카 향토 요리 식당.', 'Corsican regional cooking.'),
  place('corte-bakery-1', 'corte', 'bakery', 'Pâtisserie Casanova 1887', '4 cours Paoli, 20250 Corte, France', '1887년부터 이어 온 과자점.', 'A pâtisserie going since 1887.'),

  // —— tours: restaurants, bakeries and cafés (2026-11-22) ——
  place('tours-fine_dining-1', 'tours', 'fine_dining', 'Les Bartavelles', '33 rue Colbert, 37000 Tours', '콜베르 거리의 모던 프렌치 레스토랑으로 미쉐린 가이드에 실려 있습니다.', 'Modern French restaurant on Rue Colbert, listed in the MICHELIN Guide.'),
  place('tours-fine_dining-2', 'tours', 'fine_dining', 'Le Pavillon', '39 place Gaston-Paillhou, 37000 Tours', '가스통 파이유 광장의 프렌치 레스토랑으로 미쉐린 가이드에 실려 있습니다.', 'French restaurant on Place Gaston-Paillhou, listed in the MICHELIN Guide.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Le%20Pavillon%20d%27Olivier%20Arlot&query_place_id=ChIJgzttbADV_EcR0V0ZTYyHXNA' }),
  place('tours-fine_dining-3', 'tours', 'fine_dining', 'Casse-Cailloux', '26 rue Jehan-Fouquet, 37000 Tours', '시내의 모던 프렌치 비스트로로 미쉐린 가이드에 실려 있습니다.', 'Modern French bistro in the city centre, listed in the MICHELIN Guide.'),
  place('tours-fine_dining-4', 'tours', 'fine_dining', 'La Rissole', '51 place du Grand-Marché, 37000 Tours', '옛 시가지 그랑 마르셰 광장의 모던 프렌치 식당으로 미쉐린 가이드에 실려 있습니다.', 'Modern French restaurant on Place du Grand-Marché in the old town, listed in the MICHELIN Guide.'),
  place('tours-fine_dining-5', 'tours', 'fine_dining', 'Nobuki', '3 rue Buffon, 37000 Tours', '시내의 일식당으로 미쉐린 가이드에 실려 있습니다.', 'Japanese restaurant in the city centre, listed in the MICHELIN Guide.'),
  place('tours-bakery-1', 'tours', 'bakery', 'La Coquinière', '25 rue Giraudeau, 37000 Tours', '지로도 거리의 빵집·제과점. 구글 지도 평점 4.7.', 'Bakery and patisserie on Rue Giraudeau. Rated 4.7 on Google Maps.'),
  place('tours-bakery-2', 'tours', 'bakery', 'Boulangerie RC', '110 rue Colbert, 37000 Tours', '대성당 근처 콜베르 거리의 빵집. 구글 지도 평점 4.8.', 'Bakery on Rue Colbert near the cathedral. Rated 4.8 on Google Maps.'),
  place('tours-bakery-3', 'tours', 'bakery', 'Les 3 Grains', '61 rue de la Victoire, 37000 Tours', '시내 서쪽의 빵집. 구글 지도 평점 4.6.', 'Bakery west of the centre. Rated 4.6 on Google Maps.'),
  place('tours-bakery-4', 'tours', 'bakery', 'Around the Bread', '3 rue Auguste-Chevallier, 37000 Tours', '시내 남서쪽의 빵집. 구글 지도 평점 4.6.', 'Bakery south-west of the centre. Rated 4.6 on Google Maps.'),
  place('tours-cafe-1', 'tours', 'cafe', 'Popé Coffee Spot', '24 rue du Docteur-Bretonneau, 37000 Tours', '옛 시가지 근처의 스페셜티 커피숍. 구글 지도 평점 4.9.', 'Specialty coffee shop near the old town. Rated 4.9 on Google Maps.'),
  place('tours-cafe-2', 'tours', 'cafe', 'El Cafecito', '43 rue du Grand-Marché, 37000 Tours', '옛 시가지 그랑 마르셰 거리의 카페. 구글 지도 평점 4.7.', 'Café on Rue du Grand-Marché in the old town. Rated 4.7 on Google Maps.'),
  place('tours-cafe-3', 'tours', 'cafe', 'Le P\'tit Rex Café', '11 rue du Président-Merville, 37000 Tours', '옛 시가지의 작은 커피숍. 구글 지도 평점 4.8.', 'Small coffee shop in the old town. Rated 4.8 on Google Maps.'),
  place('tours-cafe-4', 'tours', 'cafe', 'Amunì Café', '94 rue du Commerce, 37000 Tours', '코메르스 거리의 커피숍. 구글 지도 평점 4.9.', 'Coffee shop on Rue du Commerce. Rated 4.9 on Google Maps.'),
  place('tours-cafe-5', 'tours', 'cafe', 'Le Petit Atelier', '61 rue Colbert, 37000 Tours', '콜베르 거리의 카페. 구글 지도 평점 4.6.', 'Café on Rue Colbert. Rated 4.6 on Google Maps.'),

  // —— saint-emilion: restaurants, bakeries and cafés (2026-11-22) ——
  place('saint-emilion-fine_dining-1', 'saint-emilion', 'fine_dining', 'La Table de Pavie', 'Hôtel de Pavie, 5 place du Clocher, 33330 Saint-Émilion', '종탑 광장 오텔 드 파비의 창작 요리 레스토랑. 미쉐린 2스타.', 'Creative fine dining at the Hôtel de Pavie on Place du Clocher; two MICHELIN stars.', { michelin: 'star2' }),
  place('saint-emilion-fine_dining-2', 'saint-emilion', 'fine_dining', 'Logis de la Cadène', '3 place du Marché-au-Bois, 33330 Saint-Émilion', '마을 안 모던 프렌치 레스토랑. 미쉐린 1스타.', 'Modern French restaurant in the village; one MICHELIN star.', { michelin: 'star1' }),
  place('saint-emilion-fine_dining-3', 'saint-emilion', 'fine_dining', 'Les Belles Perdrix de Troplong Mondot', 'Château Troplong Mondot, 33330 Saint-Émilion', '포도밭 샤토 트롤롱 몽도 안의 레스토랑. 미쉐린 1스타.', 'Restaurant at the Château Troplong Mondot wine estate; one MICHELIN star.', { michelin: 'star1' }),
  place('saint-emilion-fine_dining-4', 'saint-emilion', 'fine_dining', 'Le Tertre', '5 rue du Tertre-de-la-Tente, 33330 Saint-Émilion', '마을 골목의 창작 요리 식당으로 미쉐린 가이드에 실려 있습니다.', 'Creative cooking in a village lane, listed in the MICHELIN Guide.'),
  place('saint-emilion-fine_dining-5', 'saint-emilion', 'fine_dining', 'L\'Envers du Décor', '9 rue du Clocher, 33330 Saint-Émilion', '종탑 근처의 프렌치 비스트로로 미쉐린 가이드에 실려 있습니다.', 'Traditional French bistro near the bell tower, listed in the MICHELIN Guide.'),
  place('saint-emilion-bakery-1', 'saint-emilion', 'bakery', 'La Petite Perdrix', '6 place Bouqueyre, 33330 Saint-Émilion', '마을 아래쪽 부케르 광장의 빵집. 구글 지도 평점 4.8.', 'Bakery on Place Bouqueyre at the bottom of the village. Rated 4.8 on Google Maps.'),
  place('saint-emilion-bakery-2', 'saint-emilion', 'bakery', 'Macarons de Saint-Émilion – Nadia Fermigier', '9 rue Guadet, 33330 Saint-Émilion', '생테밀리옹 전통 마카롱을 파는 가게. 구글 지도 평점 4.5.', 'Shop selling Saint-Émilion’s traditional macarons. Rated 4.5 on Google Maps.'),

  // —— caen: restaurants, bakeries and cafés (2026-11-22) ——
  place('caen-fine_dining-1', 'caen', 'fine_dining', 'Magma', '24 rue Saint-Manvieu, 14000 Caen', '모던 프렌치 레스토랑으로 미쉐린 가이드에 실려 있습니다.', 'Modern French restaurant, listed in the MICHELIN Guide.'),
  place('caen-fine_dining-2', 'caen', 'fine_dining', 'Le Bouchon du Vaugueux', '12 rue Graindorge, 14000 Caen', '성 아래 보귀 지구의 프렌치 비스트로로 미쉐린 가이드에 실려 있습니다.', 'Traditional French bistro in the Vaugueux quarter below the castle, listed in the MICHELIN Guide.'),
  place('caen-fine_dining-3', 'caen', 'fine_dining', 'Le Dauphin', '29 rue Gémare, 14000 Caen', '성 근처의 모던 프렌치 레스토랑으로 미쉐린 가이드에 실려 있습니다.', 'Modern French restaurant near the castle, listed in the MICHELIN Guide.'),
  place('caen-fine_dining-4', 'caen', 'fine_dining', 'Stéphane Carbone', '14 rue de Courtonne, 14000 Caen', '쿠르톤 거리의 모던 프렌치 레스토랑으로 미쉐린 가이드에 실려 있습니다.', 'Modern French restaurant on Rue de Courtonne, listed in the MICHELIN Guide.'),
  place('caen-fine_dining-5', 'caen', 'fine_dining', 'À Contre Sens', '37 quai François-Mitterrand, 14000 Caen', '강변의 창작 요리 레스토랑으로 미쉐린 가이드에 실려 있습니다.', 'Creative cooking on the quayside, listed in the MICHELIN Guide.'),
  place('caen-bakery-1', 'caen', 'bakery', 'Talemelerie Guillaume', '52 rue du Vaugueux, 14000 Caen', '보귀 지구의 빵집. 구글 지도 평점 4.6.', 'Bakery in the Vaugueux quarter. Rated 4.6 on Google Maps.'),
  place('caen-bakery-2', 'caen', 'bakery', 'Tartines et Gourmandises', '20 rue Froide, 14000 Caen', '시내 중심 프루아드 거리의 빵집. 구글 지도 평점 4.5.', 'Bakery on Rue Froide in the centre. Rated 4.5 on Google Maps.'),
  place('caen-bakery-3', 'caen', 'bakery', 'Boulangerie Pâtisserie Persigny', '12 rue Caponière, 14000 Caen', '남자 수도원 근처의 빵집·제과점. 구글 지도 평점 4.7.', 'Bakery and patisserie near the Abbaye aux Hommes. Rated 4.7 on Google Maps.'),
  place('caen-bakery-4', 'caen', 'bakery', 'Boulangerie Calou', '28 rue Caponière, 14000 Caen', '남자 수도원 근처의 빵집. 구글 지도 평점 4.8.', 'Bakery near the Abbaye aux Hommes. Rated 4.8 on Google Maps.'),
  place('caen-bakery-5', 'caen', 'bakery', 'Graines de Copains', '13 boulevard Richemond, 14000 Caen', '시내 서쪽의 빵집. 구글 지도 평점 4.6.', 'Bakery west of the centre. Rated 4.6 on Google Maps.'),
  place('caen-cafe-1', 'caen', 'cafe', 'Arbuste Café', '4 rue Montoir-Poissonnerie, 14000 Caen', '생피에르 성당 근처의 커피숍. 구글 지도 평점 4.9.', 'Coffee shop near Saint-Pierre church. Rated 4.9 on Google Maps.'),
  place('caen-cafe-2', 'caen', 'cafe', 'Chez Nous', '28 rue Saint-Pierre, 14000 Caen', '생피에르 거리의 커피숍. 구글 지도 평점 4.8.', 'Coffee shop on Rue Saint-Pierre. Rated 4.8 on Google Maps.'),
  place('caen-cafe-3', 'caen', 'cafe', 'Kinkuro Coffeeshop-Pâtisserie', '40 rue Écuyère, 14000 Caen', '에퀴예르 거리의 커피숍·제과점. 구글 지도 평점 4.9.', 'Coffee shop and patisserie on Rue Écuyère. Rated 4.9 on Google Maps.'),
  place('caen-cafe-4', 'caen', 'cafe', 'BÖTA Café', '8 rue Saint-Laurent, 14000 Caen', '시내 중심의 커피숍. 구글 지도 평점 5.0.', 'Coffee shop in the centre. Rated 5.0 on Google Maps.'),
  place('caen-cafe-5', 'caen', 'cafe', 'Café Mapple Coffee', '3 rue Caponière, 14000 Caen', '남자 수도원 근처의 커피숍. 구글 지도 평점 4.8.', 'Coffee shop near the Abbaye aux Hommes. Rated 4.8 on Google Maps.'),

  // —— riquewihr: restaurants, bakeries and cafés (2026-11-22) ——
  place('riquewihr-fine_dining-1', 'riquewihr', 'fine_dining', 'La Table du Gourmet', '5 rue de la 1ère-Armée, 68340 Riquewihr', '마을 안 창작 요리 레스토랑. 미쉐린 1스타.', 'Creative fine dining in the village; one MICHELIN star.', { michelin: 'star1' }),
  place('riquewihr-fine_dining-2', 'riquewihr', 'fine_dining', 'La Grappe d\'Or', '1 rue des Écuries-Seigneuriales, 68340 Riquewihr', '알자스 전통 요리 식당으로 미쉐린 가이드에 실려 있습니다.', 'Traditional Alsatian restaurant, listed in the MICHELIN Guide.'),
  place('riquewihr-fine_dining-3', 'riquewihr', 'fine_dining', 'AOR La Table, le Goût et Nous', '2 rue de la Piscine, 68340 Riquewihr', '창작 요리 레스토랑으로 미쉐린 가이드에 실려 있습니다.', 'Creative restaurant, listed in the MICHELIN Guide.'),
  place('riquewihr-fine_dining-4', 'riquewihr', 'fine_dining', 'La Table de Sandrine', '18 avenue Jacques-Preiss, 68340 Riquewihr', '성벽 밖의 알자스 요리 식당. 구글 지도 평점 4.6.', 'Alsatian restaurant just outside the walls. Rated 4.6 on Google Maps.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=La%20Table%20de%20Sandrine&query_place_id=ChIJx22FjWVhkUcRuL19yVglDCE' }),
  place('riquewihr-fine_dining-5', 'riquewihr', 'fine_dining', 'Le Biergarten', '8 avenue Jacques-Preiss, 68340 Riquewihr', '성벽 밖의 브라스리. 구글 지도 평점 4.6.', 'Brasserie just outside the walls. Rated 4.6 on Google Maps.'),
  place('riquewihr-bakery-1', 'riquewihr', 'bakery', 'Kouglopf & Cie', '17 rue de la Couronne, 68340 Riquewihr', '알자스 전통 빵 쿠글로프를 굽는 빵집. 구글 지도 평점 4.7.', 'Bakery specialising in kougelhopf, the Alsatian brioche cake. Rated 4.7 on Google Maps.'),
  place('riquewihr-bakery-2', 'riquewihr', 'bakery', 'Maison Alsacienne de Biscuiterie', '49 rue du Général-de-Gaulle, 68340 Riquewihr', '중심 거리의 알자스 과자 가게. 구글 지도 평점 4.6.', 'Alsatian biscuit shop on the main street. Rated 4.6 on Google Maps.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Maison%20Alsacienne%20de%20Biscuiterie&query_place_id=ChIJZeMZEqpgkUcRGbPLRKXcOB0' }),
  place('riquewihr-bakery-3', 'riquewihr', 'bakery', 'Au Petit Délice', '45 rue du Général-de-Gaulle, 68340 Riquewihr', '중심 거리의 제과점. 구글 지도 평점 4.5.', 'Pastry shop on the main street. Rated 4.5 on Google Maps.'),

  // —— metz: restaurants, bakeries and cafés (2026-11-24) ——
  place('metz-fine_dining-1', 'metz', 'fine_dining', 'Yozora', 'Centre Pompidou-Metz, 1 Parvis des Droits-de-l\'Homme, 57000 Metz, France', '퐁피두 센터-메스 안의 창작 요리 레스토랑. 미쉐린 1스타.', 'Creative restaurant inside the Centre Pompidou-Metz. One MICHELIN star.', { michelin: 'star1' }),
  place('metz-fine_dining-2', 'metz', 'fine_dining', 'Timilìa', '20 Rue Vigne-Saint-Avold, 57000 Metz, France', '이탈리아 요리를 바탕으로 한 창작 요리 레스토랑. 미쉐린 1스타.', 'Creative restaurant with Italian roots. One MICHELIN star.', { michelin: 'star1' }),
  place('metz-fine_dining-3', 'metz', 'fine_dining', 'Le Jardin de Bellevue', '58 Rue Claude-Bernard, 57070 Metz, France', '현대 프랑스 요리 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.7(리뷰 715개).', 'Modern French restaurant. Listed in the MICHELIN Guide. Rated 4.7 on Google Maps (715 reviews).'),
  place('metz-fine_dining-4', 'metz', 'fine_dining', '83 Restaurant', '83 Rue Mazelle, 57000 Metz, France', '이탈리아 요리 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.6(리뷰 264개).', 'Italian restaurant. Listed in the MICHELIN Guide. Rated 4.6 on Google Maps (264 reviews).'),
  place('metz-fine_dining-5', 'metz', 'fine_dining', 'Derrière', '17 Rue de la Chèvre, 57000 Metz, France', '구시가지의 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.5(리뷰 1107개).', 'Restaurant in the old town. Listed in the MICHELIN Guide. Rated 4.5 on Google Maps (1107 reviews).'),
  place('metz-bakery-1', 'metz', 'bakery', 'Le Salon Bleu', '18 Rue de Ladoucette, 57000 Metz, France', '파티스리. 구글 지도 평점 4.6(리뷰 878개).', 'Patisserie. Rated 4.6 on Google Maps (878 reviews).'),
  place('metz-bakery-2', 'metz', 'bakery', 'Aux Merveilleux de Fred', '34 En Fournirue, 57000 Metz, France', '머랭 케이크 메르베이외 전문 파티스리. 구글 지도 평점 4.5(리뷰 471개).', 'Patisserie known for merveilleux meringue cakes. Rated 4.5 on Google Maps (471 reviews).', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Aux%20Merveilleux%20de%20Fred&query_place_id=ChIJX1s5Wh3clEcR0OZjvUcE7ME' }),
  place('metz-bakery-3', 'metz', 'bakery', 'Maison Caffet', '17 Rue du Grand Cerf, 57000 Metz, France', '파티스리. 구글 지도 평점 4.4(리뷰 465개).', 'Patisserie. Rated 4.4 on Google Maps (465 reviews).'),
  place('metz-bakery-5', 'metz', 'bakery', 'Maison Blond', '20 Rue du Neufbourg, 57000 Metz, France', '빵집. 구글 지도 평점 4.3(리뷰 114개).', 'Bakery. Rated 4.3 on Google Maps (114 reviews).'),
  place('metz-cafe-1', 'metz', 'cafe', 'FOX', '6 Rue Gambetta, 57000 Metz, France', '직접 원두를 볶는 커피숍. 기차역 근처. 구글 지도 평점 4.6(리뷰 3675개).', 'Coffee shop that roasts its own beans, near the station. Rated 4.6 on Google Maps (3675 reviews).'),
  place('metz-cafe-2', 'metz', 'cafe', 'Crush', '5 En Chaplerue, 57000 Metz, France', '커피숍. 구글 지도 평점 4.9(리뷰 512개).', 'Coffee shop. Rated 4.9 on Google Maps (512 reviews).'),
  place('metz-cafe-3', 'metz', 'cafe', 'Flowers Café', '70 En Fournirue, 57000 Metz, France', '커피숍. 구글 지도 평점 4.6(리뷰 130개).', 'Coffee shop. Rated 4.6 on Google Maps (130 reviews).'),
  place('metz-cafe-4', 'metz', 'cafe', 'L\'Atelier', '52 Rue Mazelle, 57000 Metz, France', '커피숍. 구글 지도 평점 4.9(리뷰 86개).', 'Coffee shop. Rated 4.9 on Google Maps (86 reviews).'),
  place('metz-cafe-5', 'metz', 'cafe', '3.96 Kaffe', '46 Place Saint-Louis, 57000 Metz, France', '생루이 광장의 카페. 구글 지도 평점 4.5(리뷰 674개).', 'Café on Place Saint-Louis. Rated 4.5 on Google Maps (674 reviews).'),

  // —— amiens: restaurants, bakeries and cafés (2026-11-24) ——
  place('amiens-fine_dining-1', 'amiens', 'fine_dining', 'L\'Ail des Ours', '11 Rue Sire-Firmin-Leroux, 80000 Amiens, France', '현대 프랑스 요리 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.7(리뷰 1119개).', 'Modern French restaurant. Listed in the MICHELIN Guide. Rated 4.7 on Google Maps (1119 reviews).'),
  place('amiens-fine_dining-2', 'amiens', 'fine_dining', 'Les Orfèvres', '14 Rue des Orfèvres, 80000 Amiens, France', '대성당 근처의 현대 프랑스 요리 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.5(리뷰 643개).', 'Modern French restaurant near the cathedral. Listed in the MICHELIN Guide. Rated 4.5 on Google Maps (643 reviews).'),
  place('amiens-fine_dining-3', 'amiens', 'fine_dining', 'Hyacinthe', '11 Rue Dusevel, 80000 Amiens, France', '프랑스 요리 레스토랑. 구글 지도 평점 4.8(리뷰 655개).', 'French restaurant. Rated 4.8 on Google Maps (655 reviews).'),
  place('amiens-fine_dining-4', 'amiens', 'fine_dining', 'Instinct', '44 Rue Jean Catelas, 80000 Amiens, France', '프랑스 요리 레스토랑. 구글 지도 평점 4.9(리뷰 393개).', 'French restaurant. Rated 4.9 on Google Maps (393 reviews).'),
  place('amiens-fine_dining-5', 'amiens', 'fine_dining', 'La Table Saint Firmin', '24 Rue Dusevel, 80000 Amiens, France', '프랑스 요리 레스토랑. 구글 지도 평점 4.7(리뷰 635개).', 'French restaurant. Rated 4.7 on Google Maps (635 reviews).'),
  place('amiens-bakery-1', 'amiens', 'bakery', 'La Bonne Baguette', '10 Rue Jean Catelas, 80000 Amiens, France', '빵집. 구글 지도 평점 4.6(리뷰 849개).', 'Bakery. Rated 4.6 on Google Maps (849 reviews).'),
  place('amiens-bakery-2', 'amiens', 'bakery', 'Les Spécialités de Quesnoy-le-Mont', '6 Rue des Vergeaux, 80000 Amiens, France', '파티스리. 구글 지도 평점 4.8(리뷰 142개).', 'Patisserie. Rated 4.8 on Google Maps (142 reviews).'),
  place('amiens-bakery-3', 'amiens', 'bakery', 'Les Gâteaux de Margot', '2 Rue Henri Barbusse, 80000 Amiens, France', '파티스리. 구글 지도 평점 4.5(리뷰 277개).', 'Patisserie. Rated 4.5 on Google Maps (277 reviews).'),
  place('amiens-bakery-4', 'amiens', 'bakery', 'La Mie Bio d\'ici', '13 Rue Dusevel, 80000 Amiens, France', '대성당 근처의 유기농 빵집. 구글 지도 평점 4.4(리뷰 439개).', 'Organic bakery near the cathedral. Rated 4.4 on Google Maps (439 reviews).'),
  place('amiens-bakery-5', 'amiens', 'bakery', 'Maison Guillot', '17 Rue Flatters, 80000 Amiens, France', '빵집. 구글 지도 평점 4.5(리뷰 124개).', 'Bakery. Rated 4.5 on Google Maps (124 reviews).'),
  place('amiens-cafe-1', 'amiens', 'cafe', 'Créa Latte', '7 Rue Florimond Leroux, 80000 Amiens, France', '카페. 구글 지도 평점 4.9(리뷰 191개).', 'Café. Rated 4.9 on Google Maps (191 reviews).', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Cr%C3%A9a%20Latte%20Amiens' }),
  place('amiens-cafe-2', 'amiens', 'cafe', 'Yolanda', '15 Rue Léon Blum, 80000 Amiens, France', '커피숍·브런치. 구글 지도 평점 4.7(리뷰 877개).', 'Coffee shop and brunch. Rated 4.7 on Google Maps (877 reviews).'),
  place('amiens-cafe-3', 'amiens', 'cafe', 'L\'Edito', '42 Rue de Noyon, 80000 Amiens, France', '기차역 근처의 커피숍. 구글 지도 평점 4.7(리뷰 701개).', 'Coffee shop near the station. Rated 4.7 on Google Maps (701 reviews).'),
  place('amiens-cafe-4', 'amiens', 'cafe', 'Coffea', '2 Rue Albert Dauphin, 80000 Amiens, France', '커피·차 가게 겸 카페. 구글 지도 평점 4.7(리뷰 115개).', 'Coffee and tea shop with café. Rated 4.7 on Google Maps (115 reviews).'),
  place('amiens-cafe-5', 'amiens', 'cafe', 'Le Café Pinson', '4 Place au Fil, 80000 Amiens, France', '생뢰 구역의 카페. 구글 지도 평점 4.6(리뷰 141개).', 'Café in the Saint-Leu quarter. Rated 4.6 on Google Maps (141 reviews).'),

  // —— rennes: restaurants, bakeries and cafés (2026-11-24) ——
  place('rennes-fine_dining-1', 'rennes', 'fine_dining', 'Maison Ronan Kervarrec', '1 Impasse du Vieux-Bourg, 35760 Saint-Grégoire, France', '렌 북쪽 근교 생그레구아르의 레스토랑. 미쉐린 2스타.', 'Restaurant in Saint-Grégoire on the northern edge of Rennes. Two MICHELIN stars.', { michelin: 'star2' }),
  place('rennes-fine_dining-2', 'rennes', 'fine_dining', 'Ima', '20 Boulevard de la Tour-d\'Auvergne, 35000 Rennes, France', '창작 요리 레스토랑. 미쉐린 1스타.', 'Creative restaurant. One MICHELIN star.', { michelin: 'star1' }),
  place('rennes-fine_dining-3', 'rennes', 'fine_dining', 'Racines', '4 Passage Antoinette-Caillot, 35000 Rennes, France', '현대 요리 레스토랑. 미쉐린 1스타.', 'Modern restaurant. One MICHELIN star.', { michelin: 'star1' }),
  place('rennes-fine_dining-4', 'rennes', 'fine_dining', 'La Petite Ourse', '48 Boulevard de la Liberté, 35000 Rennes, France', '미쉐린 빕 구르망. 구글 지도 평점 4.9.', 'MICHELIN Bib Gourmand. Rated 4.9 on Google Maps.', { michelin: 'bib' }),
  place('rennes-fine_dining-5', 'rennes', 'fine_dining', 'Fezi', '2 Rue des Carmes, 35000 Rennes, France', '미쉐린 빕 구르망. 구글 지도 평점 4.9.', 'MICHELIN Bib Gourmand. Rated 4.9 on Google Maps.', { michelin: 'bib' }),
  place('rennes-bakery-1', 'rennes', 'bakery', 'La Tête Enfarinée', '3 Rue de Coëtquen, 35000 Rennes, France', '빵집. 구글 지도 평점 4.7(리뷰 290개).', 'Bakery. Rated 4.7 on Google Maps (290 reviews).'),
  place('rennes-bakery-2', 'rennes', 'bakery', 'Boulangerie Fleur de Sel', '161 Rue Saint-Malo, 35000 Rennes, France', '빵집. 구글 지도 평점 4.8(리뷰 287개).', 'Bakery. Rated 4.8 on Google Maps (287 reviews).'),
  place('rennes-bakery-3', 'rennes', 'bakery', 'Le Fournil Vasselot', '13 Rue Vasselot, 35000 Rennes, France', '구시가지의 빵집. 구글 지도 평점 4.4(리뷰 1325개).', 'Bakery in the old town. Rated 4.4 on Google Maps (1325 reviews).'),
  place('rennes-bakery-4', 'rennes', 'bakery', 'Mordus, Pâtisserie de la Place', '5 Place Saint-Germain, 35000 Rennes, France', '파티스리. 구글 지도 평점 4.9(리뷰 102개).', 'Patisserie. Rated 4.9 on Google Maps (102 reviews).'),
  place('rennes-bakery-5', 'rennes', 'bakery', 'La Boulangerie du Thabor', '45 Rue de Paris, 35000 Rennes, France', '타보르 공원 근처의 빵집. 구글 지도 평점 4.5(리뷰 221개).', 'Bakery near the Parc du Thabor. Rated 4.5 on Google Maps (221 reviews).'),
  place('rennes-cafe-1', 'rennes', 'cafe', 'Café 1802', '34 Rue d\'Antrain, 35000 Rennes, France', '카페. 구글 지도 평점 4.8(리뷰 507개).', 'Café. Rated 4.8 on Google Maps (507 reviews).'),
  place('rennes-cafe-2', 'rennes', 'cafe', 'Oko Café Japonais', '10 Rue Baudrairie, 35000 Rennes, France', '일본식 카페. 구글 지도 평점 4.8(리뷰 464개).', 'Japanese-style café. Rated 4.8 on Google Maps (464 reviews).'),
  place('rennes-cafe-3', 'rennes', 'cafe', 'Ô Quai Café', '6 Quai Émile Zola, 35000 Rennes, France', '베트남식 커피를 내는 커피숍. 구글 지도 평점 4.9(리뷰 389개).', 'Coffee shop serving Vietnamese coffee. Rated 4.9 on Google Maps (389 reviews).'),
  place('rennes-cafe-4', 'rennes', 'cafe', 'Café Joyeux', '14 Rue Vasselot, 35000 Rennes, France', '커피숍. 구글 지도 평점 4.7(리뷰 786개).', 'Coffee shop. Rated 4.7 on Google Maps (786 reviews).'),
  place('rennes-cafe-5', 'rennes', 'cafe', 'Terres de Café', '3 Rue de la Parcheminerie, 35000 Rennes, France', '커피숍. 구글 지도 평점 4.9(리뷰 130개).', 'Coffee shop. Rated 4.9 on Google Maps (130 reviews).'),

  // —— carnac: restaurants, bakeries and cafés (2026-11-24) ——
  place('carnac-fine_dining-1', 'carnac', 'fine_dining', 'Côté Cuisine', '36 Avenue Zacharie-Le-Rouzic, 56340 Carnac, France', '미쉐린 1스타. 구글 지도 평점 4.7.', 'One MICHELIN star. Rated 4.7 on Google Maps.', { michelin: 'star1' }),
  place('carnac-fine_dining-2', 'carnac', 'fine_dining', 'Itsasoa', '1 Rue Ker Anna, 56340 Carnac, France', '현대 프랑스 요리 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.8(리뷰 599개).', 'Modern French restaurant. Listed in the MICHELIN Guide. Rated 4.8 on Google Maps (599 reviews).'),
  place('carnac-fine_dining-3', 'carnac', 'fine_dining', 'Le Cairn', '82 Avenue des Druides, 56340 Carnac, France', '호텔 르 셀티크 안의 레스토랑. 미쉐린 가이드 소개.', 'Restaurant in the Hôtel le Celtique. Listed in the MICHELIN Guide.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Le%20Celtique%20H%C3%B4tel%20%26%20Wellness%20-%20Carnac-Plage&query_place_id=ChIJMZhz3WVtEEgRd1JwLC_mWnM' }),
  place('carnac-fine_dining-4', 'carnac', 'fine_dining', 'La Calypso', '158 Rue du Pô, 56340 Carnac, France', '레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.5(리뷰 944개).', 'Restaurant. Listed in the MICHELIN Guide. Rated 4.5 on Google Maps (944 reviews).'),
  place('carnac-fine_dining-5', 'carnac', 'fine_dining', 'Granit', '5 Kerhueno, 56340 Carnac, France', '현대 프랑스 요리 레스토랑. 구글 지도 평점 4.8(리뷰 565개).', 'Modern French restaurant. Rated 4.8 on Google Maps (565 reviews).'),
  place('carnac-bakery-1', 'carnac', 'bakery', 'La Boulange', '1 Avenue des Druides, 56340 Carnac, France', '카르나크 해변 쪽 빵집. 구글 지도 평점 4.5(리뷰 1464개).', 'Bakery in Carnac-Plage. Rated 4.5 on Google Maps (1464 reviews).'),
  place('carnac-bakery-2', 'carnac', 'bakery', 'À 2 Pains d\'ici', '57 Avenue des Druides, 56340 Carnac, France', '카르나크 해변 쪽 빵집. 구글 지도 평점 4.4(리뷰 191개).', 'Bakery in Carnac-Plage. Rated 4.4 on Google Maps (191 reviews).'),
  place('carnac-bakery-3', 'carnac', 'bakery', 'Biscuiterie de Carnac', '55 Avenue des Druides, 56340 Carnac, France', '브르타뉴 과자 가게. 구글 지도 평점 4.3(리뷰 358개).', 'Shop selling Breton biscuits. Rated 4.3 on Google Maps (358 reviews).'),
  place('carnac-cafe-1', 'carnac', 'cafe', 'Sacré', '2 Allée du Clipper, 56340 Carnac, France', '커피숍·브런치. 구글 지도 평점 4.8(리뷰 219개).', 'Coffee shop and brunch. Rated 4.8 on Google Maps (219 reviews).'),

  // —— orange: restaurants, bakeries and cafés (2026-11-24) ——
  place('orange-fine_dining-1', 'orange', 'fine_dining', 'Le Mas des Aigras', 'Chemin des Aigras, 84100 Orange, France', '오랑주 근교의 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.6(리뷰 361개).', 'Restaurant just outside Orange. Listed in the MICHELIN Guide. Rated 4.6 on Google Maps (361 reviews).'),
  place('orange-fine_dining-2', 'orange', 'fine_dining', 'CCCP', '470 Boulevard Édouard Daladier, 84100 Orange, France', '레스토랑. 구글 지도 평점 4.9(리뷰 590개).', 'Restaurant. Rated 4.9 on Google Maps (590 reviews).'),
  place('orange-fine_dining-3', 'orange', 'fine_dining', 'Monteverdi', '443 Boulevard Édouard Daladier, 84100 Orange, France', '브라스리. 구글 지도 평점 4.7(리뷰 974개).', 'Brasserie. Rated 4.7 on Google Maps (974 reviews).'),
  place('orange-fine_dining-4', 'orange', 'fine_dining', 'Au Petit Patio', '58 Cours Aristide Briand, 84100 Orange, France', '프랑스 요리 레스토랑. 구글 지도 평점 4.7(리뷰 893개).', 'French restaurant. Rated 4.7 on Google Maps (893 reviews).'),
  place('orange-fine_dining-5', 'orange', 'fine_dining', 'Chez Jules', '5 Place Eugène Silvain, 84100 Orange, France', '구시가지 광장의 레스토랑. 구글 지도 평점 4.7(리뷰 839개).', 'Restaurant on a square in the old town. Rated 4.7 on Google Maps (839 reviews).'),
  place('orange-bakery-1', 'orange', 'bakery', 'Pâtisserie Jérôme Roland', '251 Avenue de l\'Arc de Triomphe, 84100 Orange, France', '파티스리. 구글 지도 평점 4.9(리뷰 338개).', 'Patisserie. Rated 4.9 on Google Maps (338 reviews).'),
  place('orange-bakery-2', 'orange', 'bakery', 'Joudel', '337 Avenue de Champlain, 84100 Orange, France', '빵집. 구글 지도 평점 4.7(리뷰 234개).', 'Bakery. Rated 4.7 on Google Maps (234 reviews).'),
  place('orange-bakery-3', 'orange', 'bakery', 'La Pétrie', '9 Rue Pourtoules, 84100 Orange, France', '빵집. 구글 지도 평점 4.7(리뷰 166개).', 'Bakery. Rated 4.7 on Google Maps (166 reviews).'),
  place('orange-bakery-4', 'orange', 'bakery', 'Boulangerie Pâtisserie Mienzo', '4 Place des Frères Mounet, 84100 Orange, France', '빵집. 구글 지도 평점 4.3(리뷰 164개).', 'Bakery. Rated 4.3 on Google Maps (164 reviews).'),
  place('orange-cafe-1', 'orange', 'cafe', 'Seno Café', '3 Place Langes, 84100 Orange, France', '커피숍. 구글 지도 평점 4.9(리뷰 111개).', 'Coffee shop. Rated 4.9 on Google Maps (111 reviews).'),
  place('orange-cafe-2', 'orange', 'cafe', 'Cocoon\'Age', '4 Place aux Herbes, 84100 Orange, France', '초콜릿 카페. 구글 지도 평점 4.9(리뷰 122개).', 'Chocolate café. Rated 4.9 on Google Maps (122 reviews).'),
  place('orange-cafe-3', 'orange', 'cafe', 'La Dinette', '7 bis Rue Victor Hugo, 84100 Orange, France', '커피숍. 구글 지도 평점 4.6(리뷰 327개).', 'Coffee shop. Rated 4.6 on Google Maps (327 reviews).'),
  place('orange-cafe-4', 'orange', 'cafe', 'La Sardine aux Yeux Bleus', '8 Rue Notre-Dame, 84100 Orange, France', '커피숍. 구글 지도 평점 4.6(리뷰 219개).', 'Coffee shop. Rated 4.6 on Google Maps (219 reviews).'),

  // —— bayonne: restaurants, bakeries and cafés (2026-11-24) ——
  place('bayonne-fine_dining-1', 'bayonne', 'fine_dining', 'La Table de Sébastien Gravé', '21 Quai Amiral-Dubourdieu, 64100 Bayonne, France', '니브강 변의 바스크 요리 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.8(리뷰 1724개).', 'Basque restaurant on the Nive. Listed in the MICHELIN Guide. Rated 4.8 on Google Maps (1724 reviews).'),
  place('bayonne-fine_dining-2', 'bayonne', 'fine_dining', 'Relief', '11 Rue Sainte-Catherine, 64100 Bayonne, France', '생테스프리 지구의 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.8(리뷰 967개).', 'Restaurant in the Saint-Esprit quarter. Listed in the MICHELIN Guide. Rated 4.8 on Google Maps (967 reviews).'),
  place('bayonne-fine_dining-3', 'bayonne', 'fine_dining', 'Nuance', '23 Rue des Cordeliers, 64100 Bayonne, France', '레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.8(리뷰 933개).', 'Restaurant. Listed in the MICHELIN Guide. Rated 4.8 on Google Maps (933 reviews).'),
  place('bayonne-fine_dining-4', 'bayonne', 'fine_dining', 'La Grange', '26 Quai Galuperie, 64100 Bayonne, France', '니브강 변의 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.7(리뷰 1246개).', 'Restaurant on the Nive. Listed in the MICHELIN Guide. Rated 4.7 on Google Maps (1246 reviews).'),
  place('bayonne-fine_dining-5', 'bayonne', 'fine_dining', 'Goxoki', '24 Rue Marengo, 64100 Bayonne, France', '레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.7(리뷰 640개).', 'Restaurant. Listed in the MICHELIN Guide. Rated 4.7 on Google Maps (640 reviews).'),
  place('bayonne-bakery-1', 'bayonne', 'bakery', 'Etikoa', '6 Place de la République, 64100 Bayonne, France', '유기농 빵집. 구글 지도 평점 4.9(리뷰 147개).', 'Organic bakery. Rated 4.9 on Google Maps (147 reviews).'),
  place('bayonne-bakery-2', 'bayonne', 'bakery', 'La Maison du Gâteau Basque', '27 Rue Frédéric Bastiat, 64100 Bayonne, France', '가토 바스크 가게. 구글 지도 평점 4.9(리뷰 260개).', 'Gâteau basque shop. Rated 4.9 on Google Maps (260 reviews).'),
  place('bayonne-bakery-3', 'bayonne', 'bakery', 'Au Gâteau Basque de Bayonne', '3 Rue Sainte-Ursule, 64100 Bayonne, France', '가토 바스크 가게. 구글 지도 평점 4.7(리뷰 380개).', 'Gâteau basque shop. Rated 4.7 on Google Maps (380 reviews).'),
  place('bayonne-bakery-4', 'bayonne', 'bakery', 'Josie Factory', '3 bis Rue Marengo, 64100 Bayonne, France', '빵집. 구글 지도 평점 4.6(리뷰 275개).', 'Bakery. Rated 4.6 on Google Maps (275 reviews).'),
  place('bayonne-bakery-5', 'bayonne', 'bakery', 'Etxe Goxoan', '6 Rue des Gouverneurs, 64100 Bayonne, France', '대성당 근처의 빵집. 구글 지도 평점 4.6(리뷰 91개).', 'Bakery near the cathedral. Rated 4.6 on Google Maps (91 reviews).'),
  place('bayonne-cafe-1', 'bayonne', 'cafe', 'Coffee Muxu', '3 Rue des Gouverneurs, 64100 Bayonne, France', '대성당 근처의 카페. 구글 지도 평점 4.5(리뷰 966개).', 'Café near the cathedral. Rated 4.5 on Google Maps (966 reviews).'),
  place('bayonne-cafe-2', 'bayonne', 'cafe', 'My Little Café', '17 Rue Port Neuf, 64100 Bayonne, France', '초콜릿 거리 포르뇌프 거리의 카페. 구글 지도 평점 4.8(리뷰 267개).', 'Café on the chocolate street, Rue Port Neuf. Rated 4.8 on Google Maps (267 reviews).'),
  place('bayonne-cafe-3', 'bayonne', 'cafe', 'Emilie and the Cool Kids', '35 Rue Victor Hugo, 64100 Bayonne, France', '커피숍. 구글 지도 평점 4.9(리뷰 218개).', 'Coffee shop. Rated 4.9 on Google Maps (218 reviews).'),
  place('bayonne-cafe-4', 'bayonne', 'cafe', 'Écume Café', '2 Rue des Carmes, 64100 Bayonne, France', '카페. 구글 지도 평점 4.9(리뷰 114개).', 'Café. Rated 4.9 on Google Maps (114 reviews).'),
  place('bayonne-cafe-5', 'bayonne', 'cafe', 'Le Café Lire', '4 Boulevard Jean d\'Amou, 64100 Bayonne, France', '서점 겸 카페. 구글 지도 평점 4.9(리뷰 101개).', 'Café and bookshop. Rated 4.9 on Google Maps (101 reviews).'),

  // —— uzes: restaurants, bakeries and cafés (2026-11-24) ——
  place('uzes-fine_dining-1', 'uzes', 'fine_dining', 'La Table d\'Uzès', 'Place de l\'Évêché, 30700 Uzès, France', '호텔 안의 레스토랑. 미쉐린 1스타.', 'Restaurant in a hotel. One MICHELIN star.', { michelin: 'star1' }),
  place('uzes-fine_dining-2', 'uzes', 'fine_dining', 'La Belle Vie', '4 Avenue Paul-Blisson, 30210 Saint-Hilaire-d\'Ozilhan, France', '위제스 근교 마을 생틸레르도질랑의 레스토랑. 미쉐린 1스타.', 'Restaurant in the nearby village of Saint-Hilaire-d\'Ozilhan. One MICHELIN star.', { michelin: 'star1' }),
  place('uzes-fine_dining-3', 'uzes', 'fine_dining', 'Le TEN', '10 Place Dampmartin, 30700 Uzès, France', '브라스리. 구글 지도 평점 4.8(리뷰 791개).', 'Brasserie. Rated 4.8 on Google Maps (791 reviews).'),
  place('uzes-fine_dining-4', 'uzes', 'fine_dining', 'L\'Uzège', '6 Boulevard Gambetta, 30700 Uzès, France', '프로방스 요리 레스토랑. 구글 지도 평점 4.8(리뷰 550개).', 'Provençal restaurant. Rated 4.8 on Google Maps (550 reviews).'),
  place('uzes-fine_dining-5', 'uzes', 'fine_dining', 'Bistro du Chai', '4 Boulevard Gambetta, 30700 Uzès, France', '프랑스 요리 비스트로. 구글 지도 평점 4.9(리뷰 231개).', 'French bistro. Rated 4.9 on Google Maps (231 reviews).'),
  place('uzes-bakery-1', 'uzes', 'bakery', 'Boulangerie Pâtisserie du Moutas', '5 Avenue Jean Jaurès, 30700 Uzès, France', '빵집. 구글 지도 평점 4.9(리뷰 572개).', 'Bakery. Rated 4.9 on Google Maps (572 reviews).'),
  place('uzes-bakery-2', 'uzes', 'bakery', 'La Fougasse d\'Uzès', '10 Rue Jacques d\'Uzès, 30700 Uzès, France', '빵집. 구글 지도 평점 4.4(리뷰 563개).', 'Bakery. Rated 4.4 on Google Maps (563 reviews).'),
  place('uzes-bakery-3', 'uzes', 'bakery', 'La Maison des Pains', '13 Avenue Maréchal Foch, 30700 Uzès, France', '빵집. 구글 지도 평점 4.4(리뷰 322개).', 'Bakery. Rated 4.4 on Google Maps (322 reviews).'),
  place('uzes-bakery-4', 'uzes', 'bakery', 'Des Gâteaux et Nous', '6 Boulevard des Alliés, 30700 Uzès, France', '파티스리·초콜릿 가게. 구글 지도 평점 4.5(리뷰 160개).', 'Patisserie and chocolate shop. Rated 4.5 on Google Maps (160 reviews).'),
  place('uzes-cafe-1', 'uzes', 'cafe', 'Le Café Ernest', '28 Boulevard Gambetta, 30700 Uzès, France', '카페 겸 브라스리. 구글 지도 평점 4.6(리뷰 966개).', 'Café-brasserie. Rated 4.6 on Google Maps (966 reviews).'),
  place('uzes-cafe-2', 'uzes', 'cafe', 'Le Vieux Café', '1 Boulevard Gambetta, 30700 Uzès, France', '카페 겸 브라스리. 구글 지도 평점 4.3(리뷰 821개).', 'Café-brasserie. Rated 4.3 on Google Maps (821 reviews).'),
  place('uzes-cafe-3', 'uzes', 'cafe', 'Café de l\'Hôtel', '11 Boulevard des Alliés, 30700 Uzès, France', '카페. 구글 지도 평점 4.7(리뷰 85개).', 'Café. Rated 4.7 on Google Maps (85 reviews).'),

  // —— vezelay: restaurants, bakeries and cafés (2026-11-24) ——
  place('vezelay-fine_dining-1', 'vezelay', 'fine_dining', 'Le Valucien', '11 Rue du Château, 89200 Vault-de-Lugny, France', '아발롱 근교 마을 보드뤼니의 레스토랑. 미쉐린 1스타.', 'Restaurant in Vault-de-Lugny near Avallon. One MICHELIN star.', { michelin: 'star1' }),
  place('vezelay-fine_dining-2', 'vezelay', 'fine_dining', 'Auberge des Chenets', '10 D606, 89200 Valloux, France', '아발롱 근교 발루의 여관 레스토랑. 미쉐린 빕 구르망. 구글 지도 평점 4.7.', 'Inn restaurant in Valloux near Avallon. MICHELIN Bib Gourmand. Rated 4.7 on Google Maps.', { michelin: 'bib' }),
  place('vezelay-fine_dining-3', 'vezelay', 'fine_dining', 'L\'Éternel', 'Hôtel de la Poste et du Lion d\'Or, 9 Place du Champ-de-Foire, 89450 Vézelay, France', '마을 입구 호텔 안의 레스토랑. 미쉐린 가이드 소개.', 'Restaurant in a hotel at the entrance to the village. Listed in the MICHELIN Guide.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Restaurant%20L%27%C3%89ternel%20-%20H%C3%B4tel%20de%20la%20Poste%20et%20du%20Lion%20d%27Or%20V%C3%A9zelay' }),
  place('vezelay-fine_dining-4', 'vezelay', 'fine_dining', 'Le P\'tit V', '22 Rue Saint-Étienne, 89450 Vézelay, France', '프랑스 요리 레스토랑. 구글 지도 평점 4.7(리뷰 253개).', 'French restaurant. Rated 4.7 on Google Maps (253 reviews).'),
  place('vezelay-fine_dining-5', 'vezelay', 'fine_dining', 'Cuisine à Vue', '46 Rue Saint-Étienne, 89450 Vézelay, France', '현대 프랑스 요리 레스토랑. 구글 지도 평점 4.7(리뷰 145개).', 'Modern French restaurant. Rated 4.7 on Google Maps (145 reviews).'),
]
