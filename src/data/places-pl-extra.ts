import { place } from './placeFactory'
import type { Place } from '../types'

export const placesPLExtra: Place[] = [
  // —— warsaw ——

  place('warsaw-bakery-2', 'warsaw', 'bakery', 'A. Blikle', 'Nowy Świat 35, 00-029 Warszawa', '1869년부터 이어온 바르샤바의 대표 제과점. 장미잼 퐁치키가 유명합니다.', 'Warsaw\'s landmark pastry shop since 1869, famous for rose-jam pączki.'),

  place('warsaw-cafe-1', 'warsaw', 'cafe', 'Cafe Kafka', 'Oboźna 3, 00-340 Warszawa', '책장으로 둘러싸인 포비실레의 카페. 학생들이 많고 노트북 작업하기 좋습니다.', 'Book-lined café in Powiśle popular with students and good for laptop work.'),
  place('warsaw-cafe-2', 'warsaw', 'cafe', 'Cukiernia Pawłowicz', 'Chmielna 13, Warszawa', '갓 튀긴 퐁치키를 사려고 늘 줄 서는 흐미엘나 거리의 제과점.', 'Pastry shop on Chmielna with queues for hot pączki all year round.'),
  place('warsaw-cafe-3', 'warsaw', 'cafe', 'Forum', 'Elektoralna 11, 00-137 Warszawa', '폴란드 바리스타·에어로프레스 챔피언이 운영하는 스페셜티 커피숍.', 'Specialty coffee shop run by Polish barista and AeroPress champions.'),

  place('warsaw-korean-1', 'warsaw', 'korean', 'Miss Kimchi', 'Żelazna 28/30, Warszawa', '고른 반찬을 담아 주는 한식 구내식당 스타일 식당. 도시락과 한국식 치킨이 인기입니다.', 'Cafeteria-style Korean spot where staff fill your tray; bento boxes and Korean fried chicken are favourites.'),

  // —— krakow ——
  place('krakow-fine_dining-1', 'krakow', 'fine_dining', 'Starka', 'Józefa 14, 31-056 Kraków', '카지미에시의 폴란드 비스트로. 직접 숙성한 보드카와 만두·훈제 오리를 냅니다.', 'Polish bistro in Kazimierz with house-aged vodkas, dumplings and smoked duck.'),
  place('krakow-fine_dining-5', 'krakow', 'fine_dining', 'Pierwszy Stopień Restaurant', 'Krakowska 17, 31-062 Kraków', '카지미에시의 레스토랑. 지역 식재료로 폴란드·국제 요리를 내고 채식 메뉴가 많습니다.', 'Kazimierz restaurant cooking Polish and international dishes with local produce; plenty of vegetarian options.'),

  place('krakow-bakery-3', 'krakow', 'bakery', 'Chimney Cake Bakery', 'Basztowa 26A, 31-131 Kraków', '헝가리식 굴뚝빵 킈르퇴시칼라치 가게. 아이스크림을 굴뚝빵 콘에 담아 줍니다.', 'Hungarian chimney-cake shop that also serves ice cream in chimney-cake cones.'),
  place('krakow-bakery-4', 'krakow', 'bakery', 'Confectionery Under Arcades', 'Krakowska 5, 31-066 Kraków', '카지미에시 근처의 제과점. 퐁치키(잼 도넛)가 크라쿠프 최고 순위에 오른 적이 있습니다.', 'Pastry shop near Kazimierz whose pączki once topped a ranking of Kraków\'s best doughnuts.'),
  place('krakow-bakery-5', 'krakow', 'bakery', 'Lajkonik Piekarnia i Kawiarnia', 'Plac Dominikański 2, 31-043 Kraków', '크라쿠프 빵집 카페 체인 라이코니크의 도미니칸 광장 지점.', 'Dominican Square branch of the Kraków bakery-café chain Lajkonik.'),

  place('krakow-cafe-2', 'krakow', 'cafe', 'Gossip Cafe', 'Świętego Jana 30, 31-018 Kraków', '구시가의 아침·브런치 카페. 프렌치토스트와 오믈렛이 인기입니다.', 'Old Town breakfast and brunch café; French toast and omelettes are favourites.', { image: '/places/krakow-cafe-2.jpg' }),
  place('krakow-cafe-3', 'krakow', 'cafe', 'B.O.H.O Coffee&Bar', 'Stolarska 6, 31-043 Kraków', '아치형 창과 개성 있는 가구로 꾸민 카페 겸 바.', 'Café-bar with arched windows and eclectic furniture.'),
  place('krakow-cafe-4', 'krakow', 'cafe', 'Cytat Café', 'Miodowa 23, 31-055 Kraków', '중고 책으로 가득한 카지미에시의 문학 카페. 큰 커피에는 인용구를 적어 줍니다.', 'Literary café in Kazimierz full of second-hand books; large coffees come with a printed quote.'),
  place('krakow-cafe-5', 'krakow', 'cafe', 'Camelot Cafe', 'Św. Tomasza 17, 31-021 Kraków', '민속 공예품으로 꾸민 구시가의 카페. 지하에는 극장이 있습니다.', 'Old Town café decorated with folk art, with a theatre in its cellars.'),

  // —— gdansk ——
  place('gdansk-fine_dining-2', 'gdansk', 'fine_dining', 'Restauracja Bazar', 'Szafarnia 6, 80-755 Gdańsk', '폴란드 가정식을 새롭게 낸 레스토랑. 오리 피에로기가 인기입니다.', 'Restaurant giving Polish comfort food a twist; the duck dumplings are popular.'),
  place('gdansk-fine_dining-5', 'gdansk', 'fine_dining', 'Pierogarnia Mandu Gdańsk Śródmieście', 'Elżbietańska 4/8, 80-849 Gdańsk', '주문 즉시 빚는 피에로기 전문점. 글루텐 프리·채식 피에로기도 있습니다.', 'Pierogi house making dumplings to order, including gluten-free and vegetarian versions.'),

  place('gdansk-bakery-1', 'gdansk', 'bakery', 'Cukiernia W-Z', 'Słodowników 1, 80-823 Gdańsk, Poland', '그단스크에서 오래된 제과점 중 하나. 체리 퐁치키와 사과 샤를로트카가 인기입니다.', 'One of Gdańsk\'s oldest pastry shops; the cherry pączki and apple szarlotka are favourites.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Cukiernia%20W-Z%20Gda%C5%84sk&query_place_id=ChIJJeo-YJ9z_UYR0_ZYYPbXs-A' }),
  place('gdansk-bakery-4', 'gdansk', 'bakery', 'OMNI KAISER Patisserie', 'Długie Pobrzeże 13, 80-888 Gdańsk', '모트와바 강변의 현대식 제과점. 케이크와 디저트가 대표입니다.', 'Modern patisserie on the Motława waterfront, focused on cakes and desserts.'),

  place('gdansk-cafe-2', 'gdansk', 'cafe', 'Kawiarnia Drukarnia', 'Mariacka 36, 80-833 Gdańsk', '전후 첫 인쇄소 자리였던 마리아츠카 거리의 스페셜티 커피 카페. 브런치와 케이크가 인기입니다.', 'Specialty coffee café on Mariacka in a former printing house, popular for brunch and cakes.'),
  place('gdansk-cafe-3', 'gdansk', 'cafe', 'Leń', 'Ul. Piwna 52/53, 80-831 Gdańsk', '피브나 거리의 아늑한 카페. 브루잉 커피와 차, 직접 만든 치즈케이크를 냅니다.', 'Cosy café on Piwna with brewed coffee, many teas and homemade cheesecake.'),
  place('gdansk-cafe-4', 'gdansk', 'cafe', 'Kaffe Perro Negro', 'Świętego Ducha 37/39, 80-834 Gdańsk', '관광객 붐비는 곳에서 살짝 비켜난 아담한 카페. 에스프레소 토닉과 사과 파이가 인기입니다.', 'Intimate café a step away from the tourist crowds; espresso tonic and apple pie are favourites.'),
  place('gdansk-cafe-5', 'gdansk', 'cafe', 'Kawiarnia Retro', 'Ul. Piwna 5/6, 80-831 Gdańsk', '재봉틀 테이블로 꾸민 레트로 카페. 메밀 초콜릿 케이크가 유명합니다.', 'Retro café with sewing-machine tables, famous for its buckwheat chocolate cake.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kawiarnia%20Retro%20Gda%C5%84sk&query_place_id=ChIJT7C1t59z_UYRhcZnbfUUK48' }),

  // —— wroclaw ——
  place('wroclaw-fine_dining-1', 'wroclaw', 'fine_dining', 'Lwia Brama', 'Katedralna 9, 50-328 Wrocław', '오스트루프 툼스키 유일의 레스토랑. 붉은 벽돌 아치 천장의 중세 저택에서 전통 요리를 내고 미쉐린 가이드에 실려 있습니다.', 'The only restaurant on Ostrów Tumski, serving traditional dishes under red-brick vaults; listed in the MICHELIN Guide.'),

  place('wroclaw-bakery-1', 'wroclaw', 'bakery', 'Chimney Cake Bakery', 'Oławska 4, 50-123 Wrocław, Poland', '헝가리식 굴뚝빵을 눈앞에서 구워 주는 가게. 열 가지 토핑이 있습니다.', 'Shop baking Hungarian chimney cakes in front of you, with ten toppings.'),
  place('wroclaw-bakery-2', 'wroclaw', 'bakery', 'Poko Bakery & Cafe', 'Świętego Antoniego 2/4, 50-073 Wrocław', '빵집·제과점·카페를 합친 곳. 크루아상과 아침 샌드위치가 인기입니다.', 'Bakery, patisserie and café in one; croissants and breakfast sandwiches are popular.'),
  place('wroclaw-bakery-3', 'wroclaw', 'bakery', 'Dessert Boutique – Cukiernia Premium Wrocław', 'Świętego Mikołaja 43, 50-127 Wrocław', '옛 도넛 가게 자리의 디저트 가게. 1인용 모노디저트와 슈크림을 냅니다.', 'Dessert boutique in a former doughnut shop, selling single-portion desserts and cream puffs.'),

  place('wroclaw-cafe-1', 'wroclaw', 'cafe', 'Paloma', 'Plac Solny 8-9, 50-062 Wrocław, Poland', '우크라이나인이 운영하는 스페셜티 커피 로스터리 카페. 광장이 보이고 매장 뒤에서 원두를 볶습니다.', 'Ukrainian-owned specialty coffee roastery café overlooking the square, roasting at the back.'),
  place('wroclaw-cafe-2', 'wroclaw', 'cafe', 'Gniazdo', 'Świdnicka 36, 50-066 Wrocław', '케이크가 맛있기로 꼽히는 카페. 노트북 작업하기 좋고 여름엔 뒷마당이 열립니다.', 'Café known for some of the city\'s best cakes, laptop-friendly, with a backyard in summer.'),
  place('wroclaw-cafe-3', 'wroclaw', 'cafe', 'Vinyl Cafe', 'Kotlarska 35/36, 50-153 Wrocław', '레코드판과 책이 가득한 카페. 큰 머그 커피와 수제 맥주가 있고 음반을 사고팔 수 있습니다.', 'Café full of vinyl and books, with big mugs of coffee, craft beer and records to buy or trade.'),
  place('wroclaw-cafe-4', 'wroclaw', 'cafe', 'Chmiel kawę', 'Szewska 27A, 50-139 Wrocław', '계절마다 메뉴가 바뀌는 스페셜티 커피숍. 홉을 넣은 니트로 콜드브루가 대표이고 월요일은 쉽니다.', 'Specialty coffee shop with rotating seasonal menus and a hop-infused nitro cold brew; closed Mondays.'),
  place('wroclaw-cafe-5', 'wroclaw', 'cafe', 'Yerba Café', 'Księcia Witolda 21, 50-243 Wrocław', '강변 산책로의 예르바 마테 카페. 커피와 아침·브런치를 냅니다.', 'Riverside café specialising in yerba mate, with coffee, breakfast and brunch.'),

  // —— poznan ——
  place('poznan-fine_dining-3', 'poznan', 'fine_dining', 'Restauracja Vis A Vis Koziołków', 'Stary Rynek 40, 61-772 Poznań', '시청이 보이는 중앙광장의 레스토랑. 오리 콩피와 거위 버거를 냅니다.', 'Old Market Square restaurant facing the Town Hall, with duck confit and a goose burger.'),
  place('poznan-fine_dining-5', 'poznan', 'fine_dining', 'NOOKS', 'Poplińskich 1, 61-762 Poznań', '그릴 고기와 해산물이 중심인 지하 레스토랑. 미쉐린 가이드에 실렸고 예약을 권합니다.', 'Basement restaurant centred on grilled meat and seafood, listed in the MICHELIN Guide; booking advised.'),

  place('poznan-bakery-2', 'poznan', 'bakery', 'ROGAL Świętomarciński', 'Stary Rynek 11/17, 61-772 Poznań', '파베우 미에샤와가 운영하는 가족 제과점. 포즈난 명물 성 마르틴 크루아상을 매일 굽습니다.', 'Family pastry shop run by Paweł Mieszała, baking Poznań\'s St Martin\'s croissants daily.'),
  place('poznan-bakery-4', 'poznan', 'bakery', 'Artisan Poznań', 'Szkolna 9, 61-833 Poznań', '구시가의 빵집 겸 카페. 아침·샌드위치·수프·디저트를 냅니다.', 'Old Town bakery-café with breakfast, sandwiches, soups and desserts.'),

  place('poznan-cafe-2', 'poznan', 'cafe', 'Oldskulowa Cafe & Restaurant', 'Fredry 2, 61-701 Poznań', '허스키가 사는 레트로풍 카페. 다양한 추출 커피와 하루 종일 아침 메뉴를 냅니다.', 'Retro café with a resident husky, serving coffee by several brew methods and all-day breakfast.'),
  place('poznan-cafe-3', 'poznan', 'cafe', 'Stragan Kawiarnia', 'Ratajczaka 31, 61-816 Poznań', '2010년대 초부터 있는 스페셜티 커피 카페. 자체 로스터리 원두와 매일 굽는 베이글을 냅니다.', 'Specialty coffee café since the early 2010s, with beans from its own roastery and daily-baked bagels.'),
  place('poznan-cafe-4', 'poznan', 'cafe', 'LAGACCA Cafe', 'Woźna 21, 61-777 Poznań', '예지체의 브리스만을 이은 구시가 근처 스페셜티 커피 카페. 드립과 케멕스를 냅니다.', 'Specialty coffee café near the Old Market, successor to Jeżyce\'s Brisman, serving drip and Chemex.'),

  // —— zakopane ——
  place('zakopane-fine_dining-1', 'zakopane', 'fine_dining', 'Zakopiańska', 'Jagiellońska 18, 34-500 Zakopane', '관광 거리에서 조금 떨어진 산악풍 목조 인테리어의 레스토랑. 예전 이름은 가즈도프카입니다.', 'Restaurant with a wooden highland interior a little away from the tourist streets; formerly called Gazdówka.'),
  place('zakopane-fine_dining-2', 'zakopane', 'fine_dining', 'Gazdowo Kuźnia', 'Krupówki 1, 34-500 Zakopane', '1891년 자코파네 첫 호텔 건물의 산악 전통 식당. 돼지갈비와 송어 구이, 라이브 음악이 있습니다.', 'Highlander restaurant in the 1891 building of Zakopane\'s first hotel, with pork ribs, grilled trout and live music.'),
  place('zakopane-fine_dining-3', 'zakopane', 'fine_dining', 'Bąkowo Zohylina Niźnio', 'Józefa Piłsudskiego 6, 34-500 Zakopane', '민속풍으로 꾸민 산악 식당(카르치마). 여름엔 정원이 열립니다.', 'Folk-style highland karczma with a secluded garden in summer.'),
  place('zakopane-fine_dining-5', 'zakopane', 'fine_dining', 'Karczma Zapiecek', 'Krupówki 43, 34-500 Zakopane', '뻐꾸기시계로 꾸민 작은 식당. 돼지 정강이·갈비와 감자전 모스콜을 내고 산악 음악 공연이 있습니다.', 'Small cuckoo-clock-themed restaurant with pork knuckle, ribs and moskol flatbread, plus highlander music.'),

  place('zakopane-bakery-1', 'zakopane', 'bakery', 'Piekarnia-Cukiernia Dańca', 'ul. Kościeliska 5, 34-500 Zakopane, Poland', '빵집 겸 제과점 겸 아이스크림 가게.', 'Bakery, pastry shop and ice-cream parlour.'),
  place('zakopane-bakery-2', 'zakopane', 'bakery', 'Lviv Croissants', 'Krupówki 41, 34-500 Zakopane', '우크라이나 크루아상 체인의 자코파네 첫 매장(2025년 12월). 오스치펙 치즈를 넣은 \'산악 크루아상\'이 있습니다.', 'First Zakopane outlet (December 2025) of a Ukrainian croissant chain, with a mountain croissant filled with oscypek cheese.'),
  place('zakopane-bakery-3', 'zakopane', 'bakery', 'Cukiernia SAMANTA (Krupówki)', 'Krupówki 4a, 34-500 Zakopane', '크루푸프키 거리의 인기 제과점 체인 지점.', 'Krupówki-street branch of the popular Samanta confectionery chain.'),
  place('zakopane-bakery-4', 'zakopane', 'bakery', 'Cukiernia SAMANTA (Kasprusie)', 'Kasprusie 34, 34-500 Zakopane', '조부모 대부터 이어온 자코파네 가족 제과점의 카스프루시에 지점.', 'Kasprusie branch of a Zakopane family bakery dating back to the owner\'s grandparents.'),

  place('zakopane-cafe-1', 'zakopane', 'cafe', 'LA MANO Speciality Coffee', 'Władysława Orkana 1F, 34-500 Zakopane, Poland', '자코파네 최초의 스페셜티 커피숍 겸 와인 바. 시럽 없이 내리는 커피와 직접 만든 디저트가 있습니다.', 'Zakopane\'s first specialty coffee shop and wine bar, with syrup-free coffee and homemade desserts.'),
  place('zakopane-cafe-2', 'zakopane', 'cafe', 'STRH Bistro Art Cafe', 'Krupówki 4a (top floor), 34-500 Zakopane', '크루푸프키 거리 건물 꼭대기 층의 비스트로 카페. 타트라 산이 보이는 테라스가 있습니다.', 'Bistro café on the top floor of a Krupówki building, with a terrace facing the Tatras.'),
  place('zakopane-cafe-3', 'zakopane', 'cafe', 'Kawiarnia Filiżanki', 'Grunwaldzka 4A, 34-500 Zakopane', '산이 보이는 아늑한 아침 식사 카페. 글루텐 프리 메뉴와 아이 놀이 공간이 있습니다.', 'Cosy breakfast café with views, gluten-free options and a kids\' play corner.'),
  place('zakopane-cafe-5', 'zakopane', 'cafe', 'Cafe Tygodnik Podhalański', 'Tadeusza Kościuszki 3, 34-500 Zakopane', '타트라산이 보이는 옥상 카페. 파니니와 샐러드, 커피와 칵테일을 냅니다.', 'Rooftop café with Tatra views, serving panini, salads, coffee and cocktails.'),

  // —— torun ——
  place('torun-fine_dining-1', 'torun', 'fine_dining', '4 Pory Roku', 'Przedzamcze 6, 87-100 Toruń, Poland', '아르헨티나 출신 셰프의 계절 요리 레스토랑. 튜턴 기사단 성터 근처에 있습니다.', 'Seasonal restaurant led by an Argentinian chef, near the Teutonic castle ruins.'),
  place('torun-fine_dining-2', 'torun', 'fine_dining', 'Restauracja Chleb i Wino Toruń', 'Rynek Staromiejski 22, 87-100 Toruń', '구시가 광장의 이탈리아·지중해 레스토랑.', 'Italian and Mediterranean restaurant on the Old Town Square.'),
  place('torun-fine_dining-3', 'torun', 'fine_dining', 'Pierogarnia Stary Toruń', 'Most Pauliński 2/10, 87-100 Toruń', '삶거나 구운 피에로기와 주레크를 내는 만두 식당.', 'Dumpling restaurant serving boiled or fried pierogi and żurek.'),
  place('torun-fine_dining-4', 'torun', 'fine_dining', 'Restauracja Piernicova', 'Przedzamcze 6B, 87-100 Toruń', '구시가 성벽이 보이는 테라스의 폴란드 지역 요리 레스토랑. 미쉐린 빕 구르망.', 'Regional Polish restaurant with a terrace overlooking the old ramparts; MICHELIN Bib Gourmand.', { michelin: 'bib' }),

  place('torun-bakery-1', 'torun', 'bakery', 'Bread House Cafe', 'Fosa Staromiejska 2, 87-100 Toruń, Poland', '직접 굽는 빵과 베이글, 비건 아침 메뉴가 있는 카페.', 'Café with house-baked bread, bagels and vegan breakfasts.'),
  place('torun-bakery-4', 'torun', 'bakery', 'Kawiarnia i Cukiernia Lenkiewicz', 'Wielkie Garbary 14, 87-100 Toruń', '1945년부터 이어온 카페 겸 제과점. 퐁치키가 토룬 최고로 뽑힌 적이 있고 진저브레드 아이스크림이 있습니다.', 'Café and pastry shop since 1945, whose pączki were voted Toruń\'s best; try the gingerbread ice cream.'),
  place('torun-bakery-5', 'torun', 'bakery', 'Dobra Pączkarnia Toruń', 'Szeroka 23, 87-100 Toruń', '구시가의 퐁치키 가게. 피스타치오·초콜릿·장미 퐁치키가 있습니다.', 'Old Town pączki shop with pistachio, chocolate and rose fillings.'),

  place('torun-cafe-1', 'torun', 'cafe', 'Grande Coffee', 'Rynek Staromiejski 12, 87-100 Toruń, Poland', '토룬에서 가장 오래된 카페의 구시가 광장 지점. 차이와 커피가 인기입니다.', 'Old Town Square branch of Toruń\'s oldest café; chai and coffee are popular.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Grande%20Coffee%20Toru%C5%84&query_place_id=ChIJk1c5pR01A0cRnidIbFcAHjo' }),
  place('torun-cafe-2', 'torun', 'cafe', 'Projekt Nano', 'Podmurna 14, 87-100 Toruń', '구시가 성벽 안 골목의 카페. 드립 커피와 치즈케이크가 호평을 받습니다.', 'Café on a lane inside the old walls, praised for drip coffee and cheesecake.'),
  place('torun-cafe-3', 'torun', 'cafe', 'Torunianka Cafe', 'Franciszkańska 16/1, 87-100 Toruń', '피아노 라이브가 있는 구시가 카페. 사과 파이와 아이스크림이 유명합니다.', 'Old Town café with live piano, famous for apple pie with ice cream.'),

  // —— lublin: restaurants, bakeries and cafés (2026-11-04) ——
  place('lublin-fine_dining-1', 'lublin', 'fine_dining', '2PiEr', 'Artura Grottgera 2, 20-029 Lublin', '5층에 자리한 폴란드 전통 요리 레스토랑. 미쉐린 빕 구르망.', 'Traditional Polish restaurant on the 5th floor. MICHELIN Bib Gourmand.', { michelin: 'bib', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Restauracja%202PIER%20Lublin&query_place_id=ChIJHWpRmGZXIkcR-ZPjynCrTa4' }),
  place('lublin-fine_dining-2', 'lublin', 'fine_dining', 'Kuchnia Otwarta', 'Nałęczowska 18, 20-701 Lublin', '모던 요리 레스토랑. 미쉐린 가이드 선정.', 'Modern cooking. In the MICHELIN Guide.'),
  place('lublin-fine_dining-3', 'lublin', 'fine_dining', 'Perłowa Pijalnia Piwa', 'Bernardyńska 15A, 20-950 Lublin', '옛 펄 양조장의 맥주홀 겸 폴란드 요리 식당. 미쉐린 가이드 선정.', 'Beer hall and Polish restaurant at the old Perła brewery. In the MICHELIN Guide.'),
  place('lublin-fine_dining-4', 'lublin', 'fine_dining', 'Raj Utracony', 'Stanisława Leszczyńskiego 25, 20-068 Lublin', '중동 요리 레스토랑. 미쉐린 가이드 선정.', 'Middle Eastern restaurant. In the MICHELIN Guide.'),
  place('lublin-bakery-1', 'lublin', 'bakery', 'Piekarnia Kuźmiuk', 'Furmańska 4, 20-122 Lublin', '구시가 아래쪽의 빵집.', 'Bakery just below the Old Town.'),
  place('lublin-bakery-2', 'lublin', 'bakery', 'Bułka i Kromka', 'Rynek 5, 20-111 Lublin', '구시가 시장 광장의 빵집.', 'Bakery on the Old Town market square.'),
  place('lublin-cafe-1', 'lublin', 'cafe', 'The White Bear Coffee', 'Krakowskie Przedmieście 34, 20-002 Lublin', '중심 보행자 거리의 커피숍.', 'Coffee shop on the main pedestrian street.'),
  place('lublin-cafe-2', 'lublin', 'cafe', 'Święty Spokój Music Cafe', 'Bramowa 6, 20-111 Lublin', '구시가 골목의 음악 카페.', 'Music café in an old-town lane.'),

  // —— lodz: restaurants, bakeries and cafés (2026-11-04) ——
  place('lodz-fine_dining-1', 'lodz', 'fine_dining', 'Acanti', 'Romualda Traugutta 12, 90-107 Łódź', '호텔 트라우구타의 모던 요리 레스토랑. 미쉐린 빕 구르망.', 'Modern cooking at the Hotel Traugutta 12. MICHELIN Bib Gourmand.', { michelin: 'bib' }),
  place('lodz-fine_dining-2', 'lodz', 'fine_dining', 'Malinowa', 'Piotrkowska 72, 90-105 Łódź', '그랜드 호텔의 모던 요리 레스토랑. 미쉐린 가이드 선정.', 'Modern cooking at the Grand Hotel. In the MICHELIN Guide.'),
  place('lodz-fine_dining-3', 'lodz', 'fine_dining', 'Ogień i Sól', 'Piotrkowska 295A, 93-004 Łódź', '그릴·고기 요리 레스토랑. 미쉐린 가이드 선정.', 'Grill and meat restaurant. In the MICHELIN Guide.'),
  place('lodz-bakery-1', 'lodz', 'bakery', 'Słodko czy Wytrawnie', 'Piotrkowska 101, 90-425 Łódź', '표트르코프스카 거리의 빵·디저트 카페.', 'Bakery and dessert café on Piotrkowska.'),
  place('lodz-bakery-2', 'lodz', 'bakery', 'Montag Bakery', 'Piotrkowska 111, 90-425 Łódź', '표트르코프스카 거리의 빵집.', 'Bakery on Piotrkowska.'),
  place('lodz-cafe-1', 'lodz', 'cafe', 'The Brick Coffee Factory', 'Piotrkowska 136, 90-063 Łódź', '표트르코프스카 거리의 커피숍.', 'Coffee shop on Piotrkowska.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=The%20Brick%20Coffee%20Factory%20%C5%81%C3%B3d%C5%BA&query_place_id=ChIJJ6-vU9Q0GkcRBemxUIOWEQo' }),
  place('lodz-cafe-2', 'lodz', 'cafe', 'Cafe Verte', 'Piotrkowska 113, 90-430 Łódź', '표트르코프스카 거리의 카페.', 'Café on Piotrkowska.'),

  // —— czestochowa: restaurants, bakeries and cafés (2026-11-04) ——
  place('czestochowa-fine_dining-1', 'czestochowa', 'fine_dining', 'Dobry Rok', 'Aleja Najświętszej Maryi Panny 79, 42-200 Częstochowa', '성모 마리아 대로의 식당 겸 카페.', 'Restaurant and café on Holy Mary Avenue.'),
  place('czestochowa-fine_dining-2', 'czestochowa', 'fine_dining', 'Pireus', 'Wieluńska 12, 42-200 Częstochowa', '그리스 요리 식당.', 'Greek restaurant.'),
  place('czestochowa-bakery-1', 'czestochowa', 'bakery', 'Piekarnia Jędryka', 'Świętego Rocha 56, 42-200 Częstochowa', '1948년부터 이어온 빵집.', 'Bakery going since 1948.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Piekarnia%20J%C4%99dryka%20Cz%C4%99stochowa&query_place_id=ChIJZygpA2W2EEcRLdYcsv-HOIY' }),
  place('czestochowa-bakery-2', 'czestochowa', 'bakery', 'Sacre Bread', 'Mikołaja Kopernika 21, 42-217 Częstochowa', '시내의 빵집.', 'Bakery in the town.'),
  place('czestochowa-cafe-1', 'czestochowa', 'cafe', 'Sweet Home Cafe', '7 Kamienic 11, 42-200 Częstochowa', '시내의 카페.', 'Café in the town.'),
  place('czestochowa-cafe-2', 'czestochowa', 'cafe', 'Strzykawa', 'Śląska 12, 42-202 Częstochowa', '커피 로스터리 카페.', 'Coffee roaster’s café.'),

  // —— malbork: restaurants, bakeries and cafés (2026-11-04) ——
  place('malbork-fine_dining-1', 'malbork', 'fine_dining', 'Momo Restauracja', 'Piastowska 3, 82-200 Malbork', '성 근처의 레스토랑.', 'Restaurant near the castle.'),
  place('malbork-fine_dining-2', 'malbork', 'fine_dining', 'Kamienica', 'Tadeusza Kościuszki 25, 82-200 Malbork', '코시치우슈코 거리의 식당.', 'Restaurant on Kościuszki street.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kamienica%20Malbork&query_place_id=ChIJ-cJs8eZZ_UYRbJ6gJYAfnZI' }),
  place('malbork-bakery-1', 'malbork', 'bakery', 'Cukiernia Niucka', 'Tadeusza Kościuszki 5, 82-200 Malbork', '시내의 제과점 겸 카페.', 'Pastry shop and café in town.'),
  place('malbork-cafe-1', 'malbork', 'cafe', 'Retro', 'Tadeusza Kościuszki 25, 82-200 Malbork', '코시치우슈코 거리의 카페.', 'Café on Kościuszki street.'),

  // —— warsaw: restaurants, bakeries and cafés (2026-11-04) ——
  place('warsaw-bakery-3', 'warsaw', 'bakery', 'La Bomboniera', 'Al. Solidarności 82, 00-145 Warszawa', '솔리다르노시치 대로의 제과점.', 'Pastry shop on Solidarności Avenue.'),
  place('warsaw-bakery-4', 'warsaw', 'bakery', 'Canela Bakery', 'Chmielna 27, 00-020 Warszawa', '흐미엘나 거리의 빵집.', 'Bakery on Chmielna street.'),
  place('warsaw-bakery-5', 'warsaw', 'bakery', 'eter — vegan bakery', 'Hoża 5/7, 00-528 Warszawa', '비건 빵집 겸 스페셜티 커피 카페.', 'Vegan bakery and speciality coffee café.'),

  // —— warsaw: restaurants, bakeries and cafés (2026-11-22) ——
  place('warsaw-fine_dining-6', 'warsaw', 'fine_dining', 'hub.praga', 'Jagiellońska 22/LU1, 03-719 Warszawa', '프라가 지구의 레스토랑. 미쉐린 1스타.', 'Restaurant in the Praga district. One MICHELIN star.', { michelin: 'star1' }),
  place('warsaw-fine_dining-7', 'warsaw', 'fine_dining', 'Rozbrat 20', 'ul. Rozbrat 20, 00-447 Warszawa', '와인 바에서 시작한 레스토랑. 미쉐린 1스타.', 'Restaurant that grew out of a wine bar. One MICHELIN star.', { michelin: 'star1' }),
  place('warsaw-fine_dining-8', 'warsaw', 'fine_dining', 'NUTA', 'Plac Trzech Krzyży 10/14, 00-499 Warszawa', '세 십자가 광장의 레스토랑. 미쉐린 1스타.', 'Restaurant on Three Crosses Square. One MICHELIN star.', { michelin: 'star1' }),
  place('warsaw-fine_dining-9', 'warsaw', 'fine_dining', 'Alon Omakase', 'ul. Jana Pawła Woronicza 33C/U4, 02-640 Warszawa', '오마카세 레스토랑. 미쉐린 1스타.', 'Omakase restaurant. One MICHELIN star.', { michelin: 'star1' }),
  place('warsaw-fine_dining-10', 'warsaw', 'fine_dining', 'Koneser Grill', 'ul. Ząbkowska 29, 03-736 Warszawa', '프라가 코네세르 단지의 그릴 레스토랑. 미쉐린 빕 구르망.', 'Grill restaurant at the Koneser complex in Praga. MICHELIN Bib Gourmand.', { michelin: 'bib' }),

  // —— krakow: restaurants, bakeries and cafés (2026-11-22) ——
  place('krakow-fine_dining-6', 'krakow', 'fine_dining', 'Bottiglieria 1881', 'ul. Bocheńska 5, 31-061 Kraków', '카지미에시의 레스토랑. 미쉐린 2스타.', 'Restaurant in Kazimierz. Two MICHELIN stars.', { michelin: 'star2' }),
  place('krakow-fine_dining-7', 'krakow', 'fine_dining', 'Nat Bistro', 'ul. Krakowska 34, 31-062 Kraków', '카지미에시의 비스트로. 미쉐린 빕 구르망.', 'Bistro in Kazimierz. MICHELIN Bib Gourmand.', { michelin: 'bib' }),
  place('krakow-fine_dining-8', 'krakow', 'fine_dining', 'NOAH', 'ul. Meiselsa 24, 31-058 Kraków', '카지미에시의 레스토랑. 미쉐린 빕 구르망.', 'Restaurant in Kazimierz. MICHELIN Bib Gourmand.', { michelin: 'bib' }),

  // —— gdansk: restaurants, bakeries and cafés (2026-11-22) ——
  place('gdansk-fine_dining-6', 'gdansk', 'fine_dining', 'Arco by Paco Pérez', 'Olivia Centre 33rd floor, Al. Grunwaldzka 472c, 80-309 Gdańsk', '올리비아 센터 33층의 레스토랑. 미쉐린 1스타.', 'Restaurant on the 33rd floor of the Olivia Centre. One MICHELIN star.', { michelin: 'star1' }),
  place('gdansk-fine_dining-7', 'gdansk', 'fine_dining', 'Hewelke', 'ul. Jana Kilińskiego 7, 80-452 Gdańsk', '레스토랑. 미쉐린 빕 구르망.', 'Restaurant. MICHELIN Bib Gourmand.', { michelin: 'bib' }),
  place('gdansk-fine_dining-8', 'gdansk', 'fine_dining', 'Brut Bistro', 'Toruńska 25, 80-747 Gdańsk', '비스트로. 미쉐린 빕 구르망.', 'Bistro. MICHELIN Bib Gourmand.', { michelin: 'bib' }),

  // —— wroclaw: restaurants, bakeries and cafés (2026-11-22) ——
  place('wroclaw-fine_dining-6', 'wroclaw', 'fine_dining', 'Most', 'Księcia Witolda 1, 50-202 Wrocław', '레스토랑. 미쉐린 1스타.', 'Restaurant. One MICHELIN star.', { michelin: 'star1' }),
  place('wroclaw-fine_dining-7', 'wroclaw', 'fine_dining', 'BABA', 'Nożownicza 1D, 50-119 Wrocław', '구시가의 레스토랑. 미쉐린 1스타.', 'Old-town restaurant. One MICHELIN star.', { michelin: 'star1' }),
  place('wroclaw-fine_dining-8', 'wroclaw', 'fine_dining', 'IDA kuchnia i wino', 'ul. Łazienna 4, 50-133 Wrocław', '호텔 재즈의 레스토랑 겸 와인 바. 미쉐린 빕 구르망.', 'Restaurant and wine bar at Hotel Jazz. MICHELIN Bib Gourmand.', { michelin: 'bib' }),
  place('wroclaw-fine_dining-9', 'wroclaw', 'fine_dining', 'Pijalni', 'Michała Wrocławczyka 42/1u, 50-380 Wrocław', '레스토랑. 미쉐린 빕 구르망.', 'Restaurant. MICHELIN Bib Gourmand.', { michelin: 'bib' }),

  // —— poznan: restaurants, bakeries and cafés (2026-11-22) ——
  place('poznan-fine_dining-6', 'poznan', 'fine_dining', 'Muga', 'ul. Krysiewicza 5, 61-825 Poznań', '레스토랑. 미쉐린 1스타.', 'Restaurant. One MICHELIN star.', { michelin: 'star1' }),
  place('poznan-fine_dining-7', 'poznan', 'fine_dining', 'Fromażeria', 'ul. Ratajczaka 27, 61-814 Poznań', '레스토랑. 미쉐린 빕 구르망.', 'Restaurant. MICHELIN Bib Gourmand.', { michelin: 'bib' }),
  place('poznan-fine_dining-8', 'poznan', 'fine_dining', 'Posto', 'Kościelna 43/10, 60-537 Poznań', '레스토랑. 미쉐린 빕 구르망.', 'Restaurant. MICHELIN Bib Gourmand.', { michelin: 'bib' }),

  // —— zakopane: restaurants, bakeries and cafés (2026-11-22) ——
  place('zakopane-fine_dining-6', 'zakopane', 'fine_dining', 'Stary Niedźwiedź', 'Strążyska 33A, 34-500 Zakopane', '레스토랑. 미쉐린 빕 구르망.', 'Restaurant. MICHELIN Bib Gourmand.', { michelin: 'bib' }),

  // —— sopot: restaurants, bakeries and cafés (2026-11-29) ——
  place('sopot-fine_dining-1', 'sopot', 'fine_dining', 'Vinissimo', 'ul. Generała Józefa Bema 6, Sopot, Poland', '현대 요리 레스토랑. 미쉐린 빕 구르망. 구글 지도 평점 4.7(리뷰 1026개).', 'Modern cuisine restaurant. MICHELIN Bib Gourmand. Rated 4.7 on Google Maps (1026 reviews).', { michelin: 'bib' }),
  place('sopot-fine_dining-2', 'sopot', 'fine_dining', 'Fisherman', 'Grunwaldzka 89, Sopot, Poland', '해산물 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.8(리뷰 1212개).', 'Seafood restaurant. Listed in the MICHELIN Guide. Rated 4.8 on Google Maps (1212 reviews).'),
  place('sopot-fine_dining-3', 'sopot', 'fine_dining', 'Diuna', 'Aleja Franciszka Mamuszki 22, Sopot, Poland', '레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.8(리뷰 814개).', 'Restaurant. Listed in the MICHELIN Guide. Rated 4.8 on Google Maps (814 reviews).'),
  place('sopot-fine_dining-4', 'sopot', 'fine_dining', 'L’Entre Villes', 'Aleja Niepodległości 737, Sopot, Poland', '프랑스 요리 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.7(리뷰 1344개).', 'French restaurant. Listed in the MICHELIN Guide. Rated 4.7 on Google Maps (1344 reviews).'),
  place('sopot-fine_dining-5', 'sopot', 'fine_dining', 'Petit Paris', 'ul. Grunwaldzka 12/16, Sopot, Poland', '프랑스 요리 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.6(리뷰 1268개).', 'French restaurant. Listed in the MICHELIN Guide. Rated 4.6 on Google Maps (1268 reviews).'),
  place('sopot-bakery-1', 'sopot', 'bakery', 'Cinnamour cafe', 'Grunwaldzka 33, Sopot, Poland', '과자점. 구글 지도 평점 4.8(리뷰 513개).', 'Pastry shop. Rated 4.8 on Google Maps (513 reviews).'),
  place('sopot-bakery-2', 'sopot', 'bakery', 'OMNI KAISER Patisserie', 'Powstańców Warszawy 19, Sopot, Poland', '과자점. 구글 지도 평점 4.6(리뷰 1062개).', 'Pastry shop. Rated 4.6 on Google Maps (1062 reviews).'),
  place('sopot-bakery-3', 'sopot', 'bakery', 'Fenomen Deli', 'Grunwaldzka 89, Sopot, Poland', '빵집. 구글 지도 평점 4.8(리뷰 92개).', 'Bakery. Rated 4.8 on Google Maps (92 reviews).'),
  place('sopot-bakery-4', 'sopot', 'bakery', 'Piekarnia – Cukiernia Andrzej Szydłowski', 'Tadeusza Kościuszki 12B, Sopot, Poland', '빵집. 구글 지도 평점 4.5(리뷰 255개).', 'Bakery. Rated 4.5 on Google Maps (255 reviews).'),
  place('sopot-bakery-5', 'sopot', 'bakery', 'Cake Atelier', 'Aleja Niepodległości 794, Sopot, Poland', '케이크 가게. 구글 지도 평점 4.9(리뷰 186개).', 'Cake shop. Rated 4.9 on Google Maps (186 reviews).'),
  place('sopot-cafe-1', 'sopot', 'cafe', 'Kawa i Ludzie', 'Obrońców Westerplatte 2/4, Sopot, Poland', '카페. 구글 지도 평점 4.9(리뷰 851개).', 'Café. Rated 4.9 on Google Maps (851 reviews).'),
  place('sopot-cafe-2', 'sopot', 'cafe', 'Las Cafe', 'Jana Jerzego Haffnera 42, Sopot, Poland', '카페. 구글 지도 평점 4.7(리뷰 1996개).', 'Café. Rated 4.7 on Google Maps (1996 reviews).'),
  place('sopot-cafe-3', 'sopot', 'cafe', 'Kawiarnia Santa Cafe', 'Bohaterów Monte Cassino 38/5, Sopot, Poland', '카페. 구글 지도 평점 4.8(리뷰 1646개).', 'Café. Rated 4.8 on Google Maps (1646 reviews).'),
  place('sopot-cafe-4', 'sopot', 'cafe', 'La Crema d\'Italia Cafe', 'Bohaterów Monte Cassino 14, Sopot, Poland', '카페. 구글 지도 평점 4.8(리뷰 1515개).', 'Café. Rated 4.8 on Google Maps (1515 reviews).'),
  place('sopot-cafe-5', 'sopot', 'cafe', 'Capuccino Cafe Sopot', 'Aleja Niepodległości 899, Sopot, Poland', '카페. 구글 지도 평점 4.7(리뷰 1999개).', 'Café. Rated 4.7 on Google Maps (1999 reviews).'),

  // —— gdynia: restaurants, bakeries and cafés (2026-11-29) ——
  place('gdynia-fine_dining-1', 'gdynia', 'fine_dining', 'Oberża 86', 'ul. Starowiejska 30, Gdynia, Poland', '프랑스 요리 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.7(리뷰 1563개).', 'French restaurant. Listed in the MICHELIN Guide. Rated 4.7 on Google Maps (1563 reviews).'),
  place('gdynia-fine_dining-2', 'gdynia', 'fine_dining', 'Butchery & Wine', 'ul. Antoniego Abrahama 41, Gdynia, Poland', '스테이크 하우스. 미쉐린 가이드 소개. 구글 지도 평점 4.7(리뷰 418개).', 'Steakhouse. Listed in the MICHELIN Guide. Rated 4.7 on Google Maps (418 reviews).'),
  place('gdynia-fine_dining-3', 'gdynia', 'fine_dining', 'ViceVersa Gdynia', 'Bulwar Nadmorski im. Feliksa Nowowiejskiego 10, Gdynia, Poland', '이탈리아 요리 레스토랑. 구글 지도 평점 4.8(리뷰 6274개).', 'Italian restaurant. Rated 4.8 on Google Maps (6274 reviews).'),
  place('gdynia-fine_dining-4', 'gdynia', 'fine_dining', 'Pasta Miasta', 'Świętojańska 46, Gdynia, Poland', '이탈리아 요리 레스토랑. 구글 지도 평점 4.7(리뷰 7089개).', 'Italian restaurant. Rated 4.7 on Google Maps (7089 reviews).'),
  place('gdynia-fine_dining-5', 'gdynia', 'fine_dining', 'Taverna Zante', 'Władysława IV 49A, Gdynia, Poland', '그리스 요리 레스토랑. 구글 지도 평점 4.7(리뷰 2581개).', 'Greek restaurant. Rated 4.7 on Google Maps (2581 reviews).'),
  place('gdynia-bakery-1', 'gdynia', 'bakery', 'OMNI KAISER Patisserie', '10 Lutego 18a, Gdynia, Poland', '과자점. 구글 지도 평점 4.8(리뷰 506개).', 'Pastry shop. Rated 4.8 on Google Maps (506 reviews).'),
  place('gdynia-bakery-2', 'gdynia', 'bakery', 'Piekarnia Gruzińska Ketili Puri', '10 Lutego 19, Gdynia, Poland', '조지아식 빵집. 구글 지도 평점 4.8(리뷰 975개).', 'Georgian bakery. Rated 4.8 on Google Maps (975 reviews).'),
  place('gdynia-bakery-3', 'gdynia', 'bakery', 'Cukiernia Pączuś', 'Świętojańska 18, Gdynia, Poland', '폴란드식 도넛(퉁치키) 가게. 구글 지도 평점 4.7(리뷰 2293개).', 'Pączki (Polish doughnut) shop. Rated 4.7 on Google Maps (2293 reviews).'),
  place('gdynia-bakery-4', 'gdynia', 'bakery', 'Na precla', 'Świętojańska 59, Gdynia, Poland', '빵집. 구글 지도 평점 4.4(리뷰 121개).', 'Bakery. Rated 4.4 on Google Maps (121 reviews).'),
  place('gdynia-bakery-5', 'gdynia', 'bakery', 'Pokusa Bakery', 'Świętojańska 3, Gdynia, Poland', '빵집. 구글 지도 평점 4.3(리뷰 883개).', 'Bakery. Rated 4.3 on Google Maps (883 reviews).'),
  place('gdynia-cafe-1', 'gdynia', 'cafe', 'Black & White Coffee', 'Władysława IV 28, Gdynia, Poland', '카페. 구글 지도 평점 4.9(리뷰 1585개).', 'Café. Rated 4.9 on Google Maps (1585 reviews).'),
  place('gdynia-cafe-2', 'gdynia', 'cafe', 'Kate - Coffee&Cake', 'Armii Krajowej 23/I, Gdynia, Poland', '카페. 구글 지도 평점 4.9(리뷰 1102개).', 'Café. Rated 4.9 on Google Maps (1102 reviews).'),
  place('gdynia-cafe-3', 'gdynia', 'cafe', '500 Café', 'Armii Krajowej 13, Gdynia, Poland', '스페셜티 커피 바. 구글 지도 평점 4.9(리뷰 354개).', 'Specialty coffee bar. Rated 4.9 on Google Maps (354 reviews).'),
  place('gdynia-cafe-4', 'gdynia', 'cafe', 'White Cat Café', 'Władysława IV 7-15/lokal nr 4, Gdynia, Poland', '카페. 구글 지도 평점 4.7(리뷰 2225개).', 'Café. Rated 4.7 on Google Maps (2225 reviews).'),
  place('gdynia-cafe-5', 'gdynia', 'cafe', 'FLOW CAFE', 'Świętojańska 69, Gdynia, Poland', '카페. 구글 지도 평점 4.6(리뷰 1126개).', 'Café. Rated 4.6 on Google Maps (1126 reviews).'),

  // —— szczecin: restaurants, bakeries and cafés (2026-11-29) ——
  place('szczecin-fine_dining-1', 'szczecin', 'fine_dining', 'Tkacka 7', 'ul. Tkacka 7, Szczecin, Poland', '현대 요리 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.6(리뷰 1246개).', 'Modern cuisine restaurant. Listed in the MICHELIN Guide. Rated 4.6 on Google Maps (1246 reviews).'),
  place('szczecin-fine_dining-2', 'szczecin', 'fine_dining', 'Paprykarz Fish Market', 'Aleja Papieża Jana Pawła II 42, Szczecin, Poland', '해산물 레스토랑. 구글 지도 평점 4.7(리뷰 3400개).', 'Seafood restaurant. Rated 4.7 on Google Maps (3400 reviews).'),
  place('szczecin-fine_dining-3', 'szczecin', 'fine_dining', 'Baraż Restauracja', 'Kurkowa 4/2, Szczecin, Poland', '레스토랑. 구글 지도 평점 4.8(리뷰 1457개).', 'Restaurant. Rated 4.8 on Google Maps (1457 reviews).'),
  place('szczecin-fine_dining-4', 'szczecin', 'fine_dining', 'Brasileirinho', 'Sienna 10u/1, Szczecin, Poland', '브라질 요리 레스토랑. 구글 지도 평점 4.7(리뷰 3607개).', 'Brazilian restaurant. Rated 4.7 on Google Maps (3607 reviews).'),
  place('szczecin-fine_dining-5', 'szczecin', 'fine_dining', 'Karczma Polska', 'plac Lotników 3, Szczecin, Poland', '폴란드 요리 레스토랑. 구글 지도 평점 4.5(리뷰 7000개).', 'Polish restaurant. Rated 4.5 on Google Maps (7000 reviews).'),
  place('szczecin-bakery-1', 'szczecin', 'bakery', 'Nad Piekarnią Cafe & Bistrot', 'Krzywoustego 15/U3, Szczecin, Poland', '빵집. 구글 지도 평점 4.7(리뷰 1020개).', 'Bakery. Rated 4.7 on Google Maps (1020 reviews).'),
  place('szczecin-bakery-2', 'szczecin', 'bakery', 'Crazy Croissant', 'Bolesława Krzywoustego 20, Szczecin, Poland', '빵집. 구글 지도 평점 4.6(리뷰 285개).', 'Bakery. Rated 4.6 on Google Maps (285 reviews).'),
  place('szczecin-bakery-3', 'szczecin', 'bakery', 'LADY BAKER', 'Reymonta 3/lokal 95, Szczecin, Poland', '글루텐 없는 빵집. 구글 지도 평점 4.7(리뷰 179개).', 'Gluten-free bakery. Rated 4.7 on Google Maps (179 reviews).', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=LADY%20BAKER%20Szczecin&query_place_id=ChIJM_2_pHYJqkcRA-qGViLZsrQ' }),
  place('szczecin-bakery-4', 'szczecin', 'bakery', 'DEJLI by Dutkiewicz', 'Jagiellońska 14/U4, Szczecin, Poland', '빵집. 구글 지도 평점 4.3(리뷰 110개).', 'Bakery. Rated 4.3 on Google Maps (110 reviews).'),
  place('szczecin-cafe-1', 'szczecin', 'cafe', 'Café 22', 'Plac Rodła 8, Szczecin, Poland', '카페. 구글 지도 평점 4.5(리뷰 6490개).', 'Café. Rated 4.5 on Google Maps (6490 reviews).'),
  place('szczecin-cafe-2', 'szczecin', 'cafe', 'Kawiarnia Zaciszna Specialty Coffee', 'Pl. Teatralny 1, Szczecin, Poland', '스페셜티 커피 바. 구글 지도 평점 4.9(리뷰 258개).', 'Specialty coffee bar. Rated 4.9 on Google Maps (258 reviews).'),
  place('szczecin-cafe-3', 'szczecin', 'cafe', 'Orsola Coffee', 'plac Żołnierza Polskiego 3/1, Szczecin, Poland', '카페. 구글 지도 평점 4.6(리뷰 1355개).', 'Café. Rated 4.6 on Google Maps (1355 reviews).'),
  place('szczecin-cafe-4', 'szczecin', 'cafe', 'Przystań - Kawa i Wino', 'Generała Ludomiła Rayskiego 19, Szczecin, Poland', '카페. 구글 지도 평점 4.8(리뷰 499개).', 'Café. Rated 4.8 on Google Maps (499 reviews).', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Przysta%C5%84%20Kawa%20i%20Wino%20Szczecin&query_place_id=ChIJ074vTB0JqkcRu8hj9YFaqzs' }),
  place('szczecin-cafe-5', 'szczecin', 'cafe', 'MIEJSCE Speciality Coffee & Matcha', 'al. Wojska Polskiego 61, Szczecin, Poland', '스페셜티 커피 바. 구글 지도 평점 4.7(리뷰 338개).', 'Specialty coffee bar. Rated 4.7 on Google Maps (338 reviews).'),

  // —— olsztyn: restaurants, bakeries and cafés (2026-11-29) ——
  place('olsztyn-fine_dining-1', 'olsztyn', 'fine_dining', 'Da Andrea', 'Hugona Kołłątaja 15, Olsztyn, Poland', '이탈리아 요리 레스토랑. 미쉐린 빕 구르망. 구글 지도 평점 4.6(리뷰 980개).', 'Italian restaurant. MICHELIN Bib Gourmand. Rated 4.6 on Google Maps (980 reviews).', { michelin: 'bib' }),
  place('olsztyn-fine_dining-2', 'olsztyn', 'fine_dining', 'Prosta 38', 'ul. Prosta 38, Olsztyn, Poland', '레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.5(리뷰 2063개).', 'Restaurant. Listed in the MICHELIN Guide. Rated 4.5 on Google Maps (2063 reviews).'),
  place('olsztyn-fine_dining-3', 'olsztyn', 'fine_dining', 'Restauracja Port', 'Żeglarska 4, Olsztyn, Poland', '파인 다이닝 레스토랑. 구글 지도 평점 4.9(리뷰 2194개).', 'Fine-dining restaurant. Rated 4.9 on Google Maps (2194 reviews).'),
  place('olsztyn-fine_dining-4', 'olsztyn', 'fine_dining', 'Restauracja Przystań', 'Żeglarska 3, Olsztyn, Poland', '현대 요리 레스토랑. 구글 지도 평점 4.7(리뷰 7489개).', 'Modern cuisine restaurant. Rated 4.7 on Google Maps (7489 reviews).'),
  place('olsztyn-fine_dining-5', 'olsztyn', 'fine_dining', 'Cudne Manowce', 'Bolesława Chrobrego 4A, Olsztyn, Poland', '레스토랑. 구글 지도 평점 4.8(리뷰 3990개).', 'Restaurant. Rated 4.8 on Google Maps (3990 reviews).'),
  place('olsztyn-bakery-1', 'olsztyn', 'bakery', 'BO CHENEK Piekarnia Rzemieślnicza', 'al. Wojska Polskiego 5, Olsztyn, Poland', '빵집. 구글 지도 평점 4.9(리뷰 269개).', 'Bakery. Rated 4.9 on Google Maps (269 reviews).'),
  place('olsztyn-bakery-2', 'olsztyn', 'bakery', 'Piekarnia Podsiadły', 'Jerzego Lanca 3, Olsztyn, Poland', '빵집. 구글 지도 평점 4.8(리뷰 293개).', 'Bakery. Rated 4.8 on Google Maps (293 reviews).'),
  place('olsztyn-bakery-3', 'olsztyn', 'bakery', 'Piekarnia Gruzińska Ketili Puri', 'Seweryna Pieniężnego 10, Olsztyn, Poland', '조지아식 빵집. 구글 지도 평점 4.8(리뷰 331개).', 'Georgian bakery. Rated 4.8 on Google Maps (331 reviews).'),
  place('olsztyn-bakery-4', 'olsztyn', 'bakery', 'Cukiernia Delissi', 'Prosta 39, Olsztyn, Poland', '과자점. 구글 지도 평점 4.7(리뷰 179개).', 'Pastry shop. Rated 4.7 on Google Maps (179 reviews).'),
  place('olsztyn-bakery-5', 'olsztyn', 'bakery', 'Słodka Sztuka', 'Aleja Generała Władysława Sikorskiego 19, Olsztyn, Poland', '과자점. 구글 지도 평점 4.6(리뷰 734개).', 'Pastry shop. Rated 4.6 on Google Maps (734 reviews).'),
  place('olsztyn-cafe-1', 'olsztyn', 'cafe', 'House Cafe', 'Stare Miasto 11/16, Olsztyn, Poland', '카페. 구글 지도 평점 4.7(리뷰 2896개).', 'Café. Rated 4.7 on Google Maps (2896 reviews).'),
  place('olsztyn-cafe-2', 'olsztyn', 'cafe', 'Kawiarnia Moja', 'Stare Miasto 17/21/lok 32, Olsztyn, Poland', '카페. 구글 지도 평점 4.8(리뷰 811개).', 'Café. Rated 4.8 on Google Maps (811 reviews).'),
  place('olsztyn-cafe-3', 'olsztyn', 'cafe', 'Kawiarnia Kofik Olsztyn', 'Prosta 18/22, Olsztyn, Poland', '카페. 구글 지도 평점 4.8(리뷰 466개).', 'Café. Rated 4.8 on Google Maps (466 reviews).'),
  place('olsztyn-cafe-4', 'olsztyn', 'cafe', 'Kawiarnia SiSi', 'Stare Miasto 28, Olsztyn, Poland', '카페. 구글 지도 평점 4.7(리뷰 711개).', 'Café. Rated 4.7 on Google Maps (711 reviews).'),
  place('olsztyn-cafe-5', 'olsztyn', 'cafe', 'Cafe Szczęście', 'Seweryna Pieniężnego 5, Olsztyn, Poland', '카페. 구글 지도 평점 4.8(리뷰 229개).', 'Café. Rated 4.8 on Google Maps (229 reviews).'),

  // —— katowice: restaurants, bakeries and cafés (2026-11-29) ——
  place('katowice-fine_dining-1', 'katowice', 'fine_dining', 'KRZYWA Sztuka Wina', 'ul. Krzywa 9, Katowice, Poland', '지역 요리 레스토랑. 미쉐린 빕 구르망. 구글 지도 평점 4.8(리뷰 150개).', 'Regional cooking restaurant. MICHELIN Bib Gourmand. Rated 4.8 on Google Maps (150 reviews).', { michelin: 'bib' }),
  place('katowice-fine_dining-2', 'katowice', 'fine_dining', 'Amfora', 'ul. Francuska 1a, Katowice, Poland', '지중해 요리 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.7(리뷰 1621개).', 'Mediterranean restaurant. Listed in the MICHELIN Guide. Rated 4.7 on Google Maps (1621 reviews).'),
  place('katowice-fine_dining-3', 'katowice', 'fine_dining', 'Śląska Prohibicja', 'ul. Krawczyka 1, Nikiszowiec, Katowice, Poland', '폴란드 요리 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.7(리뷰 9307개).', 'Polish restaurant. Listed in the MICHELIN Guide. Rated 4.7 on Google Maps (9307 reviews).'),
  place('katowice-fine_dining-4', 'katowice', 'fine_dining', 'Młodnik', 'Panewnicka 224, Katowice, Poland', '지중해 요리 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.7(리뷰 1084개).', 'Mediterranean restaurant. Listed in the MICHELIN Guide. Rated 4.7 on Google Maps (1084 reviews).'),
  place('katowice-fine_dining-5', 'katowice', 'fine_dining', 'Tatiana', 'Staromiejska 5, Katowice, Poland', '레스토랑. 구글 지도 평점 4.8(리뷰 5135개).', 'Restaurant. Rated 4.8 on Google Maps (5135 reviews).'),
  place('katowice-bakery-1', 'katowice', 'bakery', 'Lokal Bakery', 'Misjonarzy Oblatów NMP 29, Katowice, Poland', '빵집. 구글 지도 평점 4.7(리뷰 1074개).', 'Bakery. Rated 4.7 on Google Maps (1074 reviews).'),
  place('katowice-bakery-2', 'katowice', 'bakery', 'Piekarnia&Bistro Złoty Osioł', 'Juliusza Słowackiego 12, Katowice, Poland', '빵집. 구글 지도 평점 4.9(리뷰 631개).', 'Bakery. Rated 4.9 on Google Maps (631 reviews).'),
  place('katowice-bakery-3', 'katowice', 'bakery', 'Lajkonik Piekarnia i Kawiarnia', 'Stawowa 8, Katowice, Poland', '빵집. 구글 지도 평점 4.5(리뷰 1140개).', 'Bakery. Rated 4.5 on Google Maps (1140 reviews).'),
  place('katowice-cafe-1', 'katowice', 'cafe', 'Kafej', 'Chorzowska 5, Katowice, Poland', '카페. 구글 지도 평점 4.7(리뷰 6682개).', 'Café. Rated 4.7 on Google Maps (6682 reviews).'),
  place('katowice-cafe-2', 'katowice', 'cafe', 'Zicherka Cafe', 'Fryderyka Chopina 8, Katowice, Poland', '카페. 구글 지도 평점 4.9(리뷰 1058개).', 'Café. Rated 4.9 on Google Maps (1058 reviews).'),
  place('katowice-cafe-3', 'katowice', 'cafe', 'KatoCoffee', 'Raciborska 10/lok 7u, Katowice, Poland', '스페셜티 커피 바. 구글 지도 평점 4.9(리뷰 1216개).', 'Specialty coffee bar. Rated 4.9 on Google Maps (1216 reviews).'),
  place('katowice-cafe-4', 'katowice', 'cafe', 'Black Woolf Coffee & Books', '3 Maja 25, Katowice, Poland', '카페. 구글 지도 평점 4.7(리뷰 1285개).', 'Café. Rated 4.7 on Google Maps (1285 reviews).'),
  place('katowice-cafe-5', 'katowice', 'cafe', 'Coffee-jka', 'Plebiscytowa 21, Katowice, Poland', '카페. 구글 지도 평점 4.8(리뷰 1327개).', 'Café. Rated 4.8 on Google Maps (1327 reviews).'),

  // —— tarnow: restaurants, bakeries and cafés (2026-11-29) ——
  place('tarnow-fine_dining-1', 'tarnow', 'fine_dining', 'Aurora', 'ul. Czerwona 49A, Tarnów, Poland', '폴란드 요리 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.6(리뷰 555개).', 'Polish restaurant. Listed in the MICHELIN Guide. Rated 4.6 on Google Maps (555 reviews).'),
  place('tarnow-fine_dining-2', 'tarnow', 'fine_dining', 'Frankie\'s', 'Wałowa 5/1, Tarnów, Poland', '레스토랑. 구글 지도 평점 4.8(리뷰 787개).', 'Restaurant. Rated 4.8 on Google Maps (787 reviews).'),
  place('tarnow-fine_dining-3', 'tarnow', 'fine_dining', 'Fiore Di Pasta', 'Kościuszki 1, Tarnów, Poland', '이탈리아 요리 레스토랑. 구글 지도 평점 4.9(리뷰 267개).', 'Italian restaurant. Rated 4.9 on Google Maps (267 reviews).'),
  place('tarnow-fine_dining-4', 'tarnow', 'fine_dining', 'Crazy PIG Tarnów', 'Błonie 5, Tarnów, Poland', '미국식 레스토랑. 구글 지도 평점 4.8(리뷰 1533개).', 'American restaurant. Rated 4.8 on Google Maps (1533 reviews).'),
  place('tarnow-fine_dining-5', 'tarnow', 'fine_dining', 'Bistro PRZEPIS', 'Plac Kazimierza Wielkiego 3, Tarnów, Poland', '비스트로. 구글 지도 평점 4.6(리뷰 1013개).', 'Bistro. Rated 4.6 on Google Maps (1013 reviews).'),
  place('tarnow-bakery-1', 'tarnow', 'bakery', 'Tandyr House Gruzińska Piekarnia', 'Krakowska 5, Tarnów, Poland', '조지아식 빵집. 구글 지도 평점 4.8(리뷰 393개).', 'Georgian bakery. Rated 4.8 on Google Maps (393 reviews).'),
  place('tarnow-bakery-2', 'tarnow', 'bakery', 'Schrupane', 'Nowy Świat 28/2, Tarnów, Poland', '빵집. 구글 지도 평점 4.7(리뷰 168개).', 'Bakery. Rated 4.7 on Google Maps (168 reviews).'),
  place('tarnow-bakery-3', 'tarnow', 'bakery', 'Filiżanka Bakery', 'Dąbrowskiego 10, Tarnów, Poland', '빵집. 구글 지도 평점 4.3(리뷰 204개).', 'Bakery. Rated 4.3 on Google Maps (204 reviews).'),
  place('tarnow-cafe-1', 'tarnow', 'cafe', 'Cafe Galeria', 'Rynek 4, Tarnów, Poland', '카페. 구글 지도 평점 4.9(리뷰 241개).', 'Café. Rated 4.9 on Google Maps (241 reviews).'),
  place('tarnow-cafe-2', 'tarnow', 'cafe', 'Granda', 'Wałowa 29, Tarnów, Poland', '카페. 구글 지도 평점 4.9(리뷰 245개).', 'Café. Rated 4.9 on Google Maps (245 reviews).'),
  place('tarnow-cafe-3', 'tarnow', 'cafe', 'Cafe Tramwaj', 'plac Sobieskiego, Tarnów, Poland', '카페. 구글 지도 평점 4.8(리뷰 1667개).', 'Café. Rated 4.8 on Google Maps (1667 reviews).'),
  place('tarnow-cafe-4', 'tarnow', 'cafe', 'Moment Resto Cafe', 'Wałowa 5, Tarnów, Poland', '카페. 구글 지도 평점 4.7(리뷰 296개).', 'Café. Rated 4.7 on Google Maps (296 reviews).'),
  place('tarnow-cafe-5', 'tarnow', 'cafe', 'Kawiarnia Mott Coffee Tarnów', 'Racławicka 14, Tarnów, Poland', '스페셜티 커피 바. 구글 지도 평점 4.9(리뷰 292개).', 'Specialty coffee bar. Rated 4.9 on Google Maps (292 reviews).'),

  // —— rzeszow: restaurants, bakeries and cafés (2026-11-29) ——
  place('rzeszow-fine_dining-1', 'rzeszow', 'fine_dining', 'Naama', 'Rynek 9, Rzeszów, Poland', '모로코 요리 레스토랑. 미쉐린 빕 구르망. 구글 지도 평점 4.8(리뷰 319개).', 'Moroccan restaurant. MICHELIN Bib Gourmand. Rated 4.8 on Google Maps (319 reviews).', { michelin: 'bib' }),
  place('rzeszow-fine_dining-2', 'rzeszow', 'fine_dining', 'Muro', 'Rynek 13, Rzeszów, Poland', '그릴 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.8(리뷰 372개).', 'Grill restaurant. Listed in the MICHELIN Guide. Rated 4.8 on Google Maps (372 reviews).', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Restauracja%20MURO%20Rzesz%C3%B3w&query_place_id=ChIJFYm2gDD7PEcRO2RIYRwVT7U' }),
  place('rzeszow-fine_dining-3', 'rzeszow', 'fine_dining', 'Okovita', 'ul. Sędziszowska 6, Rzeszów, Poland', '현대 요리 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.8(리뷰 662개).', 'Modern cuisine restaurant. Listed in the MICHELIN Guide. Rated 4.8 on Google Maps (662 reviews).'),
  place('rzeszow-fine_dining-4', 'rzeszow', 'fine_dining', 'Folk Kuchnia Lokalna', 'Rynek 20/23, Rzeszów, Poland', '폴란드 요리 레스토랑. 구글 지도 평점 4.7(리뷰 624개).', 'Polish restaurant. Rated 4.7 on Google Maps (624 reviews).'),
  place('rzeszow-fine_dining-5', 'rzeszow', 'fine_dining', 'Proza', 'Jana Karola Chodkiewicza 7, Rzeszów, Poland', '레스토랑. 구글 지도 평점 4.8(리뷰 1149개).', 'Restaurant. Rated 4.8 on Google Maps (1149 reviews).'),
  place('rzeszow-bakery-1', 'rzeszow', 'bakery', 'DELA piekarnia rzemieślnicza', '3 Maja 4, Rzeszów, Poland', '빵집. 구글 지도 평점 4.9(리뷰 140개).', 'Bakery. Rated 4.9 on Google Maps (140 reviews).'),
  place('rzeszow-bakery-2', 'rzeszow', 'bakery', 'Cynamonkownia Rzeszów', 'Rynek 25, Rzeszów, Poland', '시나몬롤 빵집. 구글 지도 평점 4.9(리뷰 118개).', 'Cinnamon-roll bakery. Rated 4.9 on Google Maps (118 reviews).'),
  place('rzeszow-bakery-3', 'rzeszow', 'bakery', 'Zawijane Cinnamon Rolls Bakery', 'Adama Asnyka 6, Rzeszów, Poland', '시나몬롤 빵집. 구글 지도 평점 4.6(리뷰 235개).', 'Cinnamon-roll bakery. Rated 4.6 on Google Maps (235 reviews).'),
  place('rzeszow-bakery-4', 'rzeszow', 'bakery', 'Le petit rêve - kawiarnia & piekarnia', 'Grunwaldzka 16 A, Rzeszów, Poland', '빵집. 구글 지도 평점 4.9(리뷰 989개).', 'Bakery. Rated 4.9 on Google Maps (989 reviews).'),
  place('rzeszow-cafe-1', 'rzeszow', 'cafe', 'Powoli cafe', 'Adama Mickiewicza 4, Rzeszów, Poland', '카페. 구글 지도 평점 4.8(리뷰 891개).', 'Café. Rated 4.8 on Google Maps (891 reviews).'),
  place('rzeszow-cafe-2', 'rzeszow', 'cafe', 'Dziarski Barista', 'Jana Matejki 8a, Rzeszów, Poland', '카페. 구글 지도 평점 4.9(리뷰 932개).', 'Café. Rated 4.9 on Google Maps (932 reviews).'),
  place('rzeszow-cafe-3', 'rzeszow', 'cafe', 'Kawa Rzeszowska', 'Tadeusza Kościuszki 3, Rzeszów, Poland', '카페. 구글 지도 평점 4.7(리뷰 1840개).', 'Café. Rated 4.7 on Google Maps (1840 reviews).'),
  place('rzeszow-cafe-4', 'rzeszow', 'cafe', 'Piętro Cafe', 'Rynek 10, Rzeszów, Poland', '카페. 구글 지도 평점 4.7(리뷰 750개).', 'Café. Rated 4.7 on Google Maps (750 reviews).'),
  place('rzeszow-cafe-5', 'rzeszow', 'cafe', 'Stary Piernik - cake & café', 'Tadeusza Kościuszki 9, Rzeszów, Poland', '카페. 구글 지도 평점 4.6(리뷰 2572개).', 'Café. Rated 4.6 on Google Maps (2572 reviews).'),

  // —— przemysl: restaurants, bakeries and cafés (2026-11-29) ——
  place('przemysl-fine_dining-1', 'przemysl', 'fine_dining', 'Restauracja Cuda Wianki', 'Rynek 5, Przemyśl, Poland', '폴란드 요리 레스토랑. 구글 지도 평점 4.7(리뷰 5616개).', 'Polish restaurant. Rated 4.7 on Google Maps (5616 reviews).'),
  place('przemysl-fine_dining-2', 'przemysl', 'fine_dining', 'La Costa', 'Wybrzeże Marszałka Józefa Piłsudskiego 19, Przemyśl, Poland', '레스토랑. 구글 지도 평점 4.7(리뷰 1439개).', 'Restaurant. Rated 4.7 on Google Maps (1439 reviews).'),
  place('przemysl-fine_dining-3', 'przemysl', 'fine_dining', 'Restauracja Dominikańska', 'plac Dominikański 3, Przemyśl, Poland', '폴란드 요리 레스토랑. 구글 지도 평점 4.6(리뷰 1434개).', 'Polish restaurant. Rated 4.6 on Google Maps (1434 reviews).'),
  place('przemysl-fine_dining-4', 'przemysl', 'fine_dining', 'Restauracja Na Górce', 'Armii Krajowej 13/A, Przemyśl, Poland', '폴란드 요리 레스토랑. 구글 지도 평점 4.5(리뷰 1930개).', 'Polish restaurant. Rated 4.5 on Google Maps (1930 reviews).'),
  place('przemysl-fine_dining-5', 'przemysl', 'fine_dining', 'AzitoSushi', 'Tadeusza Rejtana 3, Przemyśl, Poland', '스시 레스토랑. 구글 지도 평점 4.8(리뷰 359개).', 'Sushi restaurant. Rated 4.8 on Google Maps (359 reviews).'),
  place('przemysl-bakery-1', 'przemysl', 'bakery', 'Domowa Piekarnia & Spiżarnia', 'Rynek 6, Przemyśl, Poland', '빵집. 구글 지도 평점 4.8(리뷰 282개).', 'Bakery. Rated 4.8 on Google Maps (282 reviews).'),
  place('przemysl-bakery-2', 'przemysl', 'bakery', 'Kawiarnia Piekarnia', 'Stefana Czarnieckiego 19a, Przemyśl, Poland', '빵집. 구글 지도 평점 5.0(리뷰 902개).', 'Bakery. Rated 5.0 on Google Maps (902 reviews).'),
  place('przemysl-bakery-3', 'przemysl', 'bakery', 'Cukiernia Szanter', 'Rynek 8, Przemyśl, Poland', '과자점. 구글 지도 평점 4.6(리뷰 155개).', 'Pastry shop. Rated 4.6 on Google Maps (155 reviews).'),
  place('przemysl-bakery-4', 'przemysl', 'bakery', 'PRALINA cukiernia', 'Ostrowska 19, Przemyśl, Poland', '과자점. 구글 지도 평점 4.8(리뷰 112개).', 'Pastry shop. Rated 4.8 on Google Maps (112 reviews).'),
  place('przemysl-bakery-5', 'przemysl', 'bakery', 'Fiore', 'Kazimierza Wielkiego 17, Przemyśl, Poland', '디저트 가게. 구글 지도 평점 4.7(리뷰 5331개).', 'Dessert shop. Rated 4.7 on Google Maps (5331 reviews).'),
  place('przemysl-cafe-1', 'przemysl', 'cafe', 'Marcosso', 'Franciszkańska 13, Przemyśl, Poland', '카페. 구글 지도 평점 4.9(리뷰 357개).', 'Café. Rated 4.9 on Google Maps (357 reviews).'),
  place('przemysl-cafe-2', 'przemysl', 'cafe', 'Original Taste', 'Kazimierza Wielkiego 19, Przemyśl, Poland', '카페. 구글 지도 평점 4.8(리뷰 448개).', 'Café. Rated 4.8 on Google Maps (448 reviews).'),
  place('przemysl-cafe-3', 'przemysl', 'cafe', 'Miejsce Kawa i Zabawa', 'Rynek 10, Przemyśl, Poland', '카페. 구글 지도 평점 4.9(리뷰 469개).', 'Café. Rated 4.9 on Google Maps (469 reviews).'),
  place('przemysl-cafe-4', 'przemysl', 'cafe', 'Kardamon', 'Jarosława Dąbrowskiego 2, Przemyśl, Poland', '카페. 구글 지도 평점 4.7(리뷰 447개).', 'Café. Rated 4.7 on Google Maps (447 reviews).'),
  place('przemysl-cafe-5', 'przemysl', 'cafe', 'Coffee To4ka', 'Generała Józefa Sowińskiego 5, Przemyśl, Poland', '카페. 구글 지도 평점 4.7(리뷰 413개).', 'Café. Rated 4.7 on Google Maps (413 reviews).'),

  // —— walbrzych: restaurants, bakeries and cafés (2026-11-29) ——
  place('walbrzych-fine_dining-1', 'walbrzych', 'fine_dining', 'Biblioteka', 'Zamek Książ, Piastów Śląskich 1, Wałbrzych, Poland', '폴란드 요리 레스토랑. 미쉐린 빕 구르망. 구글 지도 평점 4.7(리뷰 632개).', 'Polish restaurant. MICHELIN Bib Gourmand. Rated 4.7 on Google Maps (632 reviews).', { michelin: 'bib' }),
  place('walbrzych-fine_dining-2', 'walbrzych', 'fine_dining', 'Dobra Nasza', 'Blankowa 8b, Wałbrzych, Poland', '폴란드 요리 레스토랑. 구글 지도 평점 4.7(리뷰 2143개).', 'Polish restaurant. Rated 4.7 on Google Maps (2143 reviews).'),
  place('walbrzych-fine_dining-3', 'walbrzych', 'fine_dining', 'Redpoint', 'plac Teatralny 5, Wałbrzych, Poland', '레스토랑. 구글 지도 평점 4.8(리뷰 517개).', 'Restaurant. Rated 4.8 on Google Maps (517 reviews).', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Redpoint%20Wa%C5%82brzych&query_place_id=ChIJrcsxs15XDkcRawuy6ki19mE' }),
  place('walbrzych-fine_dining-4', 'walbrzych', 'fine_dining', 'NA WAŁKU', 'Hetmańska 1C, Wałbrzych, Poland', '피자 식당. 구글 지도 평점 4.8(리뷰 2338개).', 'Pizza restaurant. Rated 4.8 on Google Maps (2338 reviews).'),
  place('walbrzych-fine_dining-5', 'walbrzych', 'fine_dining', 'Bajo Bongo Bistro', 'plac Magistracki 11, Wałbrzych, Poland', '비스트로. 구글 지도 평점 4.8(리뷰 92개).', 'Bistro. Rated 4.8 on Google Maps (92 reviews).'),
  place('walbrzych-bakery-1', 'walbrzych', 'bakery', 'Stara piekarnia', 'Ignacego Daszyńskiego 7, Wałbrzych, Poland', '빵집. 구글 지도 평점 4.8(리뷰 106개).', 'Bakery. Rated 4.8 on Google Maps (106 reviews).'),
  place('walbrzych-bakery-2', 'walbrzych', 'bakery', 'Cukiernia Oleńka', '1 Maja 2, Wałbrzych, Poland', '과자점. 구글 지도 평점 4.6(리뷰 112개).', 'Pastry shop. Rated 4.6 on Google Maps (112 reviews).'),
  place('walbrzych-bakery-3', 'walbrzych', 'bakery', 'Frąckowiak', 'Stanisława Dubois 2, Wałbrzych, Poland', '빵집. 구글 지도 평점 4.4(리뷰 147개).', 'Bakery. Rated 4.4 on Google Maps (147 reviews).'),
  place('walbrzych-cafe-2', 'walbrzych', 'cafe', 'Pozytywka Cafe', 'Rynek 2, Wałbrzych, Poland', '카페. 구글 지도 평점 4.8(리뷰 380개).', 'Café. Rated 4.8 on Google Maps (380 reviews).'),
  place('walbrzych-cafe-3', 'walbrzych', 'cafe', 'Zielona Sofa', 'Stanisława Moniuszki 9, Wałbrzych, Poland', '카페. 구글 지도 평점 4.5(리뷰 2567개).', 'Café. Rated 4.5 on Google Maps (2567 reviews).'),

  // —— jelenia-gora: restaurants, bakeries and cafés (2026-11-29) ——
  place('jelenia-gora-fine_dining-1', 'jelenia-gora', 'fine_dining', 'Vintage Bistro', 'PCK 2, Jelenia Góra, Poland', '비스트로. 구글 지도 평점 4.9(리뷰 2698개).', 'Bistro. Rated 4.9 on Google Maps (2698 reviews).'),
  place('jelenia-gora-fine_dining-2', 'jelenia-gora', 'fine_dining', 'Drama restobar', 'Aleja Wojska Polskiego 32, Jelenia Góra, Poland', '레스토랑. 구글 지도 평점 4.8(리뷰 1500개).', 'Restaurant. Rated 4.8 on Google Maps (1500 reviews).'),
  place('jelenia-gora-fine_dining-3', 'jelenia-gora', 'fine_dining', 'I Love Pasta', 'Wiejska 15A, Jelenia Góra, Poland', '이탈리아 요리 레스토랑. 구글 지도 평점 4.8(리뷰 2091개).', 'Italian restaurant. Rated 4.8 on Google Maps (2091 reviews).'),
  place('jelenia-gora-fine_dining-4', 'jelenia-gora', 'fine_dining', 'Cytrynowy Pieprz', 'Szkolna 1, Jelenia Góra, Poland', '이탈리아 요리 레스토랑. 구글 지도 평점 4.7(리뷰 2029개).', 'Italian restaurant. Rated 4.7 on Google Maps (2029 reviews).'),
  place('jelenia-gora-fine_dining-5', 'jelenia-gora', 'fine_dining', 'Mazurkowa Chata', 'Sudecka 72, Jelenia Góra, Poland', '폴란드 요리 레스토랑. 구글 지도 평점 4.6(리뷰 10132개).', 'Polish restaurant. Rated 4.6 on Google Maps (10132 reviews).'),
  place('jelenia-gora-bakery-1', 'jelenia-gora', 'bakery', 'ZEFIRIS', 'plac Ratuszowy 53, Jelenia Góra, Poland', '과자점. 구글 지도 평점 4.9(리뷰 123개).', 'Pastry shop. Rated 4.9 on Google Maps (123 reviews).'),
  place('jelenia-gora-bakery-2', 'jelenia-gora', 'bakery', 'Zakręcony Manufaktura Słodkości', 'plac Ratuszowy 27/28, Jelenia Góra, Poland', '과자점. 구글 지도 평점 4.8(리뷰 355개).', 'Pastry shop. Rated 4.8 on Google Maps (355 reviews).'),
  place('jelenia-gora-bakery-3', 'jelenia-gora', 'bakery', 'Pączkarnia Manufaktura', '1 Maja 10, Jelenia Góra, Poland', '폴란드식 도넛(퉁치키) 가게. 구글 지도 평점 4.5(리뷰 746개).', 'Pączki (Polish doughnut) shop. Rated 4.5 on Google Maps (746 reviews).'),
  place('jelenia-gora-bakery-4', 'jelenia-gora', 'bakery', 'Merkury. Cukiernia. Warszewski T.', 'Sudecka 63, Jelenia Góra, Poland', '케이크 가게. 구글 지도 평점 4.7(리뷰 92개).', 'Cake shop. Rated 4.7 on Google Maps (92 reviews).'),
  place('jelenia-gora-cafe-1', 'jelenia-gora', 'cafe', 'Caffe.Pati', 'Konopnickiej 9, Jelenia Góra, Poland', '카페. 구글 지도 평점 4.9(리뷰 575개).', 'Café. Rated 4.9 on Google Maps (575 reviews).'),
  place('jelenia-gora-cafe-2', 'jelenia-gora', 'cafe', 'Kawiarnia Krama', 'plac Ratuszowy 38/20, Jelenia Góra, Poland', '카페. 구글 지도 평점 4.8(리뷰 485개).', 'Café. Rated 4.8 on Google Maps (485 reviews).'),
  place('jelenia-gora-cafe-3', 'jelenia-gora', 'cafe', 'cukru.cafe', '1 Maja 39/lok 4, Jelenia Góra, Poland', '카페. 구글 지도 평점 4.7(리뷰 1681개).', 'Café. Rated 4.7 on Google Maps (1681 reviews).'),
  place('jelenia-gora-cafe-4', 'jelenia-gora', 'cafe', 'Palarnia kawy Aroma Cafe', 'plac Ratuszowy 30, Jelenia Góra, Poland', '직접 원두를 볶는 커피숍. 구글 지도 평점 4.7(리뷰 1638개).', 'Coffee roastery café. Rated 4.7 on Google Maps (1638 reviews).'),
  place('jelenia-gora-cafe-5', 'jelenia-gora', 'cafe', 'Cafe Hirschberg', 'Konopnickiej 1, Jelenia Góra, Poland', '카페. 구글 지도 평점 4.7(리뷰 118개).', 'Café. Rated 4.7 on Google Maps (118 reviews).'),

  // —— karpacz: restaurants, bakeries and cafés (2026-11-29) ——
  place('karpacz-fine_dining-1', 'karpacz', 'fine_dining', 'Restauracja Szyszka Smaku', 'Olimpijska 2, Karpacz, Poland', '폴란드 요리 레스토랑. 구글 지도 평점 4.8(리뷰 960개).', 'Polish restaurant. Rated 4.8 on Google Maps (960 reviews).'),
  place('karpacz-fine_dining-2', 'karpacz', 'fine_dining', 'Restauracja u Petiego', 'Parkowa 10, Karpacz, Poland', '레스토랑. 구글 지도 평점 4.7(리뷰 9708개).', 'Restaurant. Rated 4.7 on Google Maps (9708 reviews).'),
  place('karpacz-fine_dining-3', 'karpacz', 'fine_dining', 'Sowiduch Browar i Restauracja', 'Konstytucji 3-ego Maja 45 A, Karpacz, Poland', '직접 맥주를 빚는 양조장 식당. 구글 지도 평점 4.7(리뷰 11603개).', 'Brewpub restaurant. Rated 4.7 on Google Maps (11603 reviews).'),
  place('karpacz-fine_dining-4', 'karpacz', 'fine_dining', 'Restauracja Szum i Rosa', 'Strażacka 2b, Karpacz, Poland', '현대 요리 레스토랑. 구글 지도 평점 4.7(리뷰 2865개).', 'Modern cuisine restaurant. Rated 4.7 on Google Maps (2865 reviews).'),
  place('karpacz-fine_dining-5', 'karpacz', 'fine_dining', 'Pod Jesionami', 'Karkonoska 12, Karpacz, Poland', '폴란드 요리 레스토랑. 구글 지도 평점 4.6(리뷰 4777개).', 'Polish restaurant. Rated 4.6 on Google Maps (4777 reviews).'),
  place('karpacz-bakery-1', 'karpacz', 'bakery', 'Piekarnia mio Padre', 'Karkonoska 1, Karpacz, Poland', '빵집. 구글 지도 평점 4.8(리뷰 369개).', 'Bakery. Rated 4.8 on Google Maps (369 reviews).'),
  place('karpacz-bakery-2', 'karpacz', 'bakery', 'Piekarnia Pączkarnia Dżem Dobry', 'Konstytucji 3-ego Maja 74, Karpacz, Poland', '빵집. 구글 지도 평점 4.7(리뷰 530개).', 'Bakery. Rated 4.7 on Google Maps (530 reviews).'),
  place('karpacz-bakery-3', 'karpacz', 'bakery', 'Nasza Pączkarnia', 'Konstytucji 3-ego Maja 60, Karpacz, Poland', '폴란드식 도넛(퉁치키) 가게. 구글 지도 평점 4.7(리뷰 349개).', 'Pączki (Polish doughnut) shop. Rated 4.7 on Google Maps (349 reviews).'),
  place('karpacz-cafe-1', 'karpacz', 'cafe', 'Rondo Cafe', 'Konstytucji 3-ego Maja 32A, Karpacz, Poland', '카페. 구글 지도 평점 4.6(리뷰 1056개).', 'Café. Rated 4.6 on Google Maps (1056 reviews).'),
  place('karpacz-cafe-2', 'karpacz', 'cafe', 'Pijalnia Czekolady i Kawy w Karpaczu', 'Konstytucji 3-ego Maja 45 A, Karpacz, Poland', '카페. 구글 지도 평점 4.5(리뷰 4505개).', 'Café. Rated 4.5 on Google Maps (4505 reviews).'),
  place('karpacz-cafe-3', 'karpacz', 'cafe', 'Classico Cafe Karpacz', 'Konstytucji 3-ego Maja 50, Karpacz, Poland', '카페. 구글 지도 평점 4.4(리뷰 1412개).', 'Café. Rated 4.4 on Google Maps (1412 reviews).'),
  place('karpacz-cafe-4', 'karpacz', 'cafe', 'Kawiarnia-Cukiernia SPOKOJNA', 'Konstytucji 3-ego Maja 55A, Karpacz, Poland', '카페. 구글 지도 평점 4.4(리뷰 1748개).', 'Café. Rated 4.4 on Google Maps (1748 reviews).'),

  // —— gniezno: restaurants, bakeries and cafés (2026-11-29) ——
  place('gniezno-fine_dining-1', 'gniezno', 'fine_dining', 'Restauracja makaroNOWA', 'Rynek 10, Gniezno, Poland', '이탈리아 요리 레스토랑. 구글 지도 평점 4.9(리뷰 4650개).', 'Italian restaurant. Rated 4.9 on Google Maps (4650 reviews).'),
  place('gniezno-fine_dining-2', 'gniezno', 'fine_dining', 'SELFiE Restauracja', 'Gdańska 112, Gniezno, Poland', '레스토랑. 구글 지도 평점 4.9(리뷰 1256개).', 'Restaurant. Rated 4.9 on Google Maps (1256 reviews).'),
  place('gniezno-fine_dining-3', 'gniezno', 'fine_dining', 'Błogostan restauracja', 'Rynek 20, Gniezno, Poland', '레스토랑. 구글 지도 평점 4.9(리뷰 168개).', 'Restaurant. Rated 4.9 on Google Maps (168 reviews).'),
  place('gniezno-fine_dining-4', 'gniezno', 'fine_dining', 'Restauracja sushiNOWA', 'Rynek 19, Gniezno, Poland', '스시 레스토랑. 구글 지도 평점 4.9(리뷰 1789개).', 'Sushi restaurant. Rated 4.9 on Google Maps (1789 reviews).'),
  place('gniezno-fine_dining-5', 'gniezno', 'fine_dining', 'Tutti Santi Gniezno', 'Jana III Sobieskiego 17, Gniezno, Poland', '레스토랑. 구글 지도 평점 4.7(리뷰 1466개).', 'Restaurant. Rated 4.7 on Google Maps (1466 reviews).'),
  place('gniezno-bakery-1', 'gniezno', 'bakery', 'Noce i Dnie by Niemann', 'Chrobrego 1, Gniezno, Poland', '과자점. 구글 지도 평점 4.8(리뷰 376개).', 'Pastry shop. Rated 4.8 on Google Maps (376 reviews).'),
  place('gniezno-bakery-2', 'gniezno', 'bakery', 'Malinowa Kawiarnia Cukiernia', 'Rynek 9/1, Gniezno, Poland', '과자점. 구글 지도 평점 4.9(리뷰 1646개).', 'Pastry shop. Rated 4.9 on Google Maps (1646 reviews).'),
  place('gniezno-bakery-3', 'gniezno', 'bakery', 'Dzieńkowscy Cukiernia', 'Chrobrego 11, Gniezno, Poland', '과자점. 구글 지도 평점 4.7(리뷰 300개).', 'Pastry shop. Rated 4.7 on Google Maps (300 reviews).', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Dzie%C5%84kowscy%20Cukiernia%20Gniezno&query_place_id=ChIJT0vbQgCRBEcR1-63W27_OGU' }),
  place('gniezno-cafe-1', 'gniezno', 'cafe', 'Cud Cafe', 'Podgórna 7a/1, Gniezno, Poland', '카페. 구글 지도 평점 4.9(리뷰 1297개).', 'Café. Rated 4.9 on Google Maps (1297 reviews).'),
  place('gniezno-cafe-2', 'gniezno', 'cafe', 'Ciacho Bez Cukru', 'Moniuszki 4, Gniezno, Poland', '카페. 구글 지도 평점 4.9(리뷰 313개).', 'Café. Rated 4.9 on Google Maps (313 reviews).'),
  place('gniezno-cafe-3', 'gniezno', 'cafe', 'Misz-masz Cafe&Bistro', 'Rynek 5, Gniezno, Poland', '카페. 구글 지도 평점 4.4(리뷰 1838개).', 'Café. Rated 4.4 on Google Maps (1838 reviews).'),

  // —— zamosc: restaurants, bakeries and cafés (2026-11-29) ——
  place('zamosc-fine_dining-1', 'zamosc', 'fine_dining', 'Restauracja Piwnica pod Św. Kazimierzem', 'Rynek Wielki 6, Zamość, Poland', '폴란드 요리 레스토랑. 구글 지도 평점 4.6(리뷰 1207개).', 'Polish restaurant. Rated 4.6 on Google Maps (1207 reviews).'),
  place('zamosc-fine_dining-2', 'zamosc', 'fine_dining', 'PATIO Restauracja & Cocktail Bar', 'Kolegiacka 2, Zamość, Poland', '폴란드 요리 레스토랑. 구글 지도 평점 4.8(리뷰 266개).', 'Polish restaurant. Rated 4.8 on Google Maps (266 reviews).'),
  place('zamosc-fine_dining-3', 'zamosc', 'fine_dining', 'Bistro Powiedz Cześć', 'Bazyliańska 19, Zamość, Poland', '폴란드 요리 레스토랑. 구글 지도 평점 4.6(리뷰 681개).', 'Polish restaurant. Rated 4.6 on Google Maps (681 reviews).'),
  place('zamosc-fine_dining-4', 'zamosc', 'fine_dining', 'Stacja Smaku Zamość', 'Lwowska 30/1, Zamość, Poland', '비스트로. 구글 지도 평점 4.9(리뷰 119개).', 'Bistro. Rated 4.9 on Google Maps (119 reviews).'),
  place('zamosc-fine_dining-5', 'zamosc', 'fine_dining', 'Restauracja Bohema', 'Stanisława Staszica 29, Zamość, Poland', '폴란드 요리 레스토랑. 구글 지도 평점 4.4(리뷰 3722개).', 'Polish restaurant. Rated 4.4 on Google Maps (3722 reviews).'),
  place('zamosc-cafe-1', 'zamosc', 'cafe', 'Kawiarnia Mazagran', 'Pereca 16, Zamość, Poland', '카페. 구글 지도 평점 4.9(리뷰 1148개).', 'Café. Rated 4.9 on Google Maps (1148 reviews).'),
  place('zamosc-cafe-2', 'zamosc', 'cafe', 'Otwarta Café', 'Waleriana Łukasińskiego 4/15, Zamość, Poland', '카페. 구글 지도 평점 4.9(리뷰 323개).', 'Café. Rated 4.9 on Google Maps (323 reviews).'),
  place('zamosc-cafe-3', 'zamosc', 'cafe', 'Galicya cafe', 'Ludwika Zamenhofa 1, Zamość, Poland', '직접 원두를 볶는 커피숍. 구글 지도 평점 4.8(리뷰 361개).', 'Coffee roastery café. Rated 4.8 on Google Maps (361 reviews).'),
  place('zamosc-cafe-4', 'zamosc', 'cafe', 'Kawa na Ławę', 'Rynek Wielki 8, Zamość, Poland', '카페. 구글 지도 평점 4.7(리뷰 983개).', 'Café. Rated 4.7 on Google Maps (983 reviews).'),
  place('zamosc-cafe-5', 'zamosc', 'cafe', 'ARABESKA Kawiarnia Artystyczna', 'Bazyliańska 1/45, Zamość, Poland', '카페. 구글 지도 평점 4.6(리뷰 404개).', 'Café. Rated 4.6 on Google Maps (404 reviews).'),

  // —— kazimierz-dolny: restaurants, bakeries and cafés (2026-11-29) ——
  place('kazimierz-dolny-fine_dining-1', 'kazimierz-dolny', 'fine_dining', 'Restauracja Kaslik', 'Nadrzeczna 24, Kazimierz Dolny, Poland', '레바논 요리 식당. 구글 지도 평점 4.7(리뷰 5136개).', 'Lebanese restaurant. Rated 4.7 on Google Maps (5136 reviews).'),
  place('kazimierz-dolny-fine_dining-2', 'kazimierz-dolny', 'fine_dining', 'Restauracja Filiks', 'Sadowa 23, Kazimierz Dolny, Poland', '폴란드 요리 레스토랑. 구글 지도 평점 4.7(리뷰 2541개).', 'Polish restaurant. Rated 4.7 on Google Maps (2541 reviews).'),
  place('kazimierz-dolny-fine_dining-3', 'kazimierz-dolny', 'fine_dining', 'Hamsa Resto', 'Senatorska 15, Kazimierz Dolny, Poland', '레스토랑. 구글 지도 평점 4.7(리뷰 1711개).', 'Restaurant. Rated 4.7 on Google Maps (1711 reviews).'),
  place('kazimierz-dolny-fine_dining-4', 'kazimierz-dolny', 'fine_dining', 'Restauracja Stara Łaźnia', 'Senatorska 21, Kazimierz Dolny, Poland', '폴란드 요리 레스토랑. 구글 지도 평점 4.6(리뷰 2284개).', 'Polish restaurant. Rated 4.6 on Google Maps (2284 reviews).'),
  place('kazimierz-dolny-fine_dining-5', 'kazimierz-dolny', 'fine_dining', 'Akuku', 'Krakowska 3, Kazimierz Dolny, Poland', '레스토랑. 구글 지도 평점 4.5(리뷰 3419개).', 'Restaurant. Rated 4.5 on Google Maps (3419 reviews).'),
  place('kazimierz-dolny-bakery-1', 'kazimierz-dolny', 'bakery', 'Piekarnia Sarzyński', 'Nadrzeczna 6, Kazimierz Dolny, Poland', '빵집. 구글 지도 평점 4.6(리뷰 2814개).', 'Bakery. Rated 4.6 on Google Maps (2814 reviews).', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Piekarnia%20Sarzy%C5%84ski%20Kazimierz%20Dolny&query_place_id=ChIJa9aUPZF9IkcRZ8t9YjICREU' }),
  place('kazimierz-dolny-cafe-1', 'kazimierz-dolny', 'cafe', 'Czerwony Kapturek', 'Kwaskowa Góra 24, Kazimierz Dolny, Poland', '카페. 구글 지도 평점 4.9(리뷰 219개).', 'Café. Rated 4.9 on Google Maps (219 reviews).'),
  place('kazimierz-dolny-cafe-2', 'kazimierz-dolny', 'cafe', 'Herbaciarnia u Dziwisza', 'Krakowska 6, Kazimierz Dolny, Poland', '찻집. 구글 지도 평점 4.6(리뷰 2658개).', 'Tea room. Rated 4.6 on Google Maps (2658 reviews).'),
  place('kazimierz-dolny-cafe-3', 'kazimierz-dolny', 'cafe', 'Chocolate Cafe E.Wedel', 'Browarna 4, Kazimierz Dolny, Poland', '카페. 구글 지도 평점 4.3(리뷰 2418개).', 'Café. Rated 4.3 on Google Maps (2418 reviews).'),

  // —— sandomierz: restaurants, bakeries and cafés (2026-11-29) ——
  place('sandomierz-fine_dining-1', 'sandomierz', 'fine_dining', 'Siódme Wzgórze', 'Stefana Okrzei 9, Sandomierz, Poland', '폴란드 요리 레스토랑. 구글 지도 평점 4.7(리뷰 100개).', 'Polish restaurant. Rated 4.7 on Google Maps (100 reviews).'),
  place('sandomierz-fine_dining-2', 'sandomierz', 'fine_dining', 'Stara Piekarnia', 'Księdza Antoniego Rewery, Sandomierz, Poland', '폴란드 요리 레스토랑. 구글 지도 평점 4.6(리뷰 2249개).', 'Polish restaurant. Rated 4.6 on Google Maps (2249 reviews).'),
  place('sandomierz-fine_dining-3', 'sandomierz', 'fine_dining', 'Bistro Podwale', 'Wąwóz św. Jacka Odrowąża 8a, Sandomierz, Poland', '폴란드 요리 레스토랑. 구글 지도 평점 4.5(리뷰 3308개).', 'Polish restaurant. Rated 4.5 on Google Maps (3308 reviews).'),
  place('sandomierz-fine_dining-4', 'sandomierz', 'fine_dining', 'Lapidary under the Town Hall', 'Rynek 1, Sandomierz, Poland', '폴란드 요리 레스토랑. 구글 지도 평점 4.5(리뷰 3736개).', 'Polish restaurant. Rated 4.5 on Google Maps (3736 reviews).'),
  place('sandomierz-fine_dining-5', 'sandomierz', 'fine_dining', 'Sapori Sandomierz', 'Rynek 29, Sandomierz, Poland', '이탈리아 요리 레스토랑. 구글 지도 평점 4.5(리뷰 414개).', 'Italian restaurant. Rated 4.5 on Google Maps (414 reviews).'),
  place('sandomierz-bakery-1', 'sandomierz', 'bakery', 'Piekarnia Cukiernia Mokoszyn', 'Panoramiczna 16, Sandomierz, Poland', '빵집. 구글 지도 평점 4.8(리뷰 90개).', 'Bakery. Rated 4.8 on Google Maps (90 reviews).'),
  place('sandomierz-bakery-2', 'sandomierz', 'bakery', 'Cukiernia Motycze', 'Staromiejska 44, Sandomierz, Poland', '과자점. 구글 지도 평점 4.7(리뷰 144개).', 'Pastry shop. Rated 4.7 on Google Maps (144 reviews).'),
  place('sandomierz-bakery-3', 'sandomierz', 'bakery', 'Dobra Pączkarnia Sandomierz', 'Opatowska 11, Sandomierz, Poland', '폴란드식 도넛(퉁치키) 가게. 구글 지도 평점 4.5(리뷰 153개).', 'Pączki (Polish doughnut) shop. Rated 4.5 on Google Maps (153 reviews).'),
  place('sandomierz-cafe-1', 'sandomierz', 'cafe', 'Cafe Mała', 'Generała Michała Sokolnickiego 3, Sandomierz, Poland', '카페. 구글 지도 평점 4.8(리뷰 1359개).', 'Café. Rated 4.8 on Google Maps (1359 reviews).'),

  // —— bialowieza: restaurants, bakeries and cafés (2026-11-29) ——
  place('bialowieza-fine_dining-1', 'bialowieza', 'fine_dining', 'Carska', 'ul. Stacja Towarowa 4, Białowieża, Poland', '폴란드 요리 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.5(리뷰 3111개).', 'Polish restaurant. Listed in the MICHELIN Guide. Rated 4.5 on Google Maps (3111 reviews).', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Restauracja%20Carska%20Bia%C5%82owie%C5%BCa&query_place_id=ChIJyfbxSHpdIEcRfbS5cGAXYqE' }),
  place('bialowieza-fine_dining-2', 'bialowieza', 'fine_dining', 'Restauracja Stoczek 1929', 'Stoczek 74, Białowieża, Poland', '레스토랑. 구글 지도 평점 4.6(리뷰 1746개).', 'Restaurant. Rated 4.6 on Google Maps (1746 reviews).'),
  place('bialowieza-fine_dining-3', 'bialowieza', 'fine_dining', 'Restauracja Pokusa', 'Pałacowa 15, Białowieża, Poland', '폴란드 요리 레스토랑. 구글 지도 평점 4.5(리뷰 2465개).', 'Polish restaurant. Rated 4.5 on Google Maps (2465 reviews).'),
  place('bialowieza-fine_dining-4', 'bialowieza', 'fine_dining', 'Fanaberia', 'Stoczek 16, Białowieża, Poland', '레스토랑. 구글 지도 평점 4.5(리뷰 1399개).', 'Restaurant. Rated 4.5 on Google Maps (1399 reviews).'),
  place('bialowieza-fine_dining-5', 'bialowieza', 'fine_dining', 'Zajazd nad Stawami', 'Kolejowa 17, Białowieża, Poland', '폴란드 요리 레스토랑. 구글 지도 평점 4.6(리뷰 336개).', 'Polish restaurant. Rated 4.6 on Google Maps (336 reviews).', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Zajazd%20nad%20Stawami%20Bia%C5%82owie%C5%BCa&query_place_id=ChIJFxGJ9ftdIEcR0AXOyNZCoOM' }),

  // —— leba: restaurants, bakeries and cafés (2026-11-29) ——
  place('leba-fine_dining-1', 'leba', 'fine_dining', 'Tam Gdzie Zawsze', 'Nadmorska 5A, Łeba, Poland', '폴란드 요리 레스토랑. 구글 지도 평점 4.5(리뷰 3561개).', 'Polish restaurant. Rated 4.5 on Google Maps (3561 reviews).'),
  place('leba-fine_dining-2', 'leba', 'fine_dining', 'Restauracja i Pracownia HonoTu', 'Morska 1, Łeba, Poland', '폴란드 요리 레스토랑. 구글 지도 평점 4.4(리뷰 3346개).', 'Polish restaurant. Rated 4.4 on Google Maps (3346 reviews).', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Restauracja%20i%20Pracownia%20HonoTu%20%C5%81eba&query_place_id=ChIJdbeo5DJ4_kYRQH8S801MZ7s' }),
  place('leba-fine_dining-3', 'leba', 'fine_dining', 'Koga', 'Zygmunta Wróblewskiego 13, Łeba, Poland', '해산물 레스토랑. 구글 지도 평점 4.5(리뷰 2529개).', 'Seafood restaurant. Rated 4.5 on Google Maps (2529 reviews).'),
  place('leba-fine_dining-4', 'leba', 'fine_dining', 'NAPOLI- Vera Pizza Napoletana', 'ul. Wojska Polskiego 23a, Łeba, Poland', '피자 식당. 구글 지도 평점 4.7(리뷰 542개).', 'Pizza restaurant. Rated 4.7 on Google Maps (542 reviews).'),
  place('leba-fine_dining-5', 'leba', 'fine_dining', 'Restauracja NA OSTRZU MORZA Łeba', 'Nadmorska 7D, Łeba, Poland', '현대 요리 레스토랑. 구글 지도 평점 4.8(리뷰 497개).', 'Modern cuisine restaurant. Rated 4.8 on Google Maps (497 reviews).'),
  place('leba-bakery-1', 'leba', 'bakery', 'Piekarnia Manufaktura Płotka', 'Piekarska 1, Łeba, Poland', '빵집. 구글 지도 평점 4.6(리뷰 2387개).', 'Bakery. Rated 4.6 on Google Maps (2387 reviews).'),
  place('leba-bakery-2', 'leba', 'bakery', 'Cukiernia E.M. Wenta', '11 Listopada 2A, Łeba, Poland', '과자점. 구글 지도 평점 4.4(리뷰 570개).', 'Pastry shop. Rated 4.4 on Google Maps (570 reviews).'),
  place('leba-cafe-1', 'leba', 'cafe', 'Piekarnia Kawiarnia', 'Piekarska, Łeba, Poland', '카페. 구글 지도 평점 4.8(리뷰 481개).', 'Café. Rated 4.8 on Google Maps (481 reviews).'),
  place('leba-cafe-2', 'leba', 'cafe', 'Cafe Nr 5 Palarnia kawy Concept 5.0', 'Tadeusza Kościuszki 50, Łeba, Poland', '직접 원두를 볶는 커피숍. 구글 지도 평점 4.8(리뷰 200개).', 'Coffee roastery café. Rated 4.8 on Google Maps (200 reviews).'),

  // —— swinoujscie: restaurants, bakeries and cafés (2026-11-29) ——
  place('swinoujscie-fine_dining-1', 'swinoujscie', 'fine_dining', 'Polonaise', 'Aleja Baltic Park Molo 4, Świnoujście, Poland', '현대 요리 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.5(리뷰 77개).', 'Modern cuisine restaurant. Listed in the MICHELIN Guide. Rated 4.5 on Google Maps (77 reviews).'),
  place('swinoujscie-fine_dining-2', 'swinoujscie', 'fine_dining', 'Oyster', 'Aleja Baltic Park Molo 2, Świnoujście, Poland', '해산물 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.4(리뷰 230개).', 'Seafood restaurant. Listed in the MICHELIN Guide. Rated 4.4 on Google Maps (230 reviews).'),
  place('swinoujscie-fine_dining-3', 'swinoujscie', 'fine_dining', 'Kurna Chata', 'Marszałka Józefa Piłsudskiego 20, Świnoujście, Poland', '폴란드 요리 레스토랑. 구글 지도 평점 4.6(리뷰 8337개).', 'Polish restaurant. Rated 4.6 on Google Maps (8337 reviews).'),
  place('swinoujscie-fine_dining-4', 'swinoujscie', 'fine_dining', 'Restauracja Neptun', 'Generała Józefa Bema 1, Świnoujście, Poland', '폴란드 요리 레스토랑. 구글 지도 평점 4.6(리뷰 6038개).', 'Polish restaurant. Rated 4.6 on Google Maps (6038 reviews).'),
  place('swinoujscie-fine_dining-5', 'swinoujscie', 'fine_dining', 'Promenada Baltic Park Molo', 'Aleja Baltic Park Molo 3, Świnoujście, Poland', '레스토랑. 구글 지도 평점 4.6(리뷰 5086개).', 'Restaurant. Rated 4.6 on Google Maps (5086 reviews).'),
  place('swinoujscie-bakery-1', 'swinoujscie', 'bakery', 'Milli Vanilli', 'Bohaterów Września 9/2, Świnoujście, Poland', '빵집. 구글 지도 평점 4.8(리뷰 1436개).', 'Bakery. Rated 4.8 on Google Maps (1436 reviews).'),
  place('swinoujscie-bakery-2', 'swinoujscie', 'bakery', 'Gruzińska piekarnia', 'Bohaterów Września, Świnoujście, Poland', '조지아식 빵집. 구글 지도 평점 4.9(리뷰 307개).', 'Georgian bakery. Rated 4.9 on Google Maps (307 reviews).'),
  place('swinoujscie-bakery-3', 'swinoujscie', 'bakery', 'Zakwas kontrolowany', 'Bolesława Chrobrego 24, Świnoujście, Poland', '빵집. 구글 지도 평점 4.9(리뷰 107개).', 'Bakery. Rated 4.9 on Google Maps (107 reviews).'),
  place('swinoujscie-bakery-4', 'swinoujscie', 'bakery', 'Guliani', 'Bohaterów Września 53, Świnoujście, Poland', '빵집. 구글 지도 평점 5.0(리뷰 101개).', 'Bakery. Rated 5.0 on Google Maps (101 reviews).'),
  place('swinoujscie-cafe-1', 'swinoujscie', 'cafe', 'El Papa Cafe Hemingway', 'Bohaterów Września 69, Świnoujście, Poland', '카페. 구글 지도 평점 4.8(리뷰 1553개).', 'Café. Rated 4.8 on Google Maps (1553 reviews).'),
  place('swinoujscie-cafe-2', 'swinoujscie', 'cafe', 'CoffeeBar', 'Marynarzy 5, Świnoujście, Poland', '카페. 구글 지도 평점 4.7(리뷰 1221개).', 'Café. Rated 4.7 on Google Maps (1221 reviews).'),
  place('swinoujscie-cafe-3', 'swinoujscie', 'cafe', 'Costa del Cafe', 'Plac Wolności 5, Świnoujście, Poland', '카페. 구글 지도 평점 4.7(리뷰 1004개).', 'Café. Rated 4.7 on Google Maps (1004 reviews).'),
  place('swinoujscie-cafe-4', 'swinoujscie', 'cafe', 'Luna Świnoujście Caffè and Resto', 'Stefana Żeromskiego 79, Świnoujście, Poland', '카페. 구글 지도 평점 4.8(리뷰 792개).', 'Café. Rated 4.8 on Google Maps (792 reviews).'),
  place('swinoujscie-cafe-5', 'swinoujscie', 'cafe', 'Siesta Cafe', 'Wybrzeże Władysława IV 30A, Świnoujście, Poland', '카페. 구글 지도 평점 4.9(리뷰 323개).', 'Café. Rated 4.9 on Google Maps (323 reviews).'),

  // —— kolobrzeg: restaurants, bakeries and cafés (2026-11-29) ——
  place('kolobrzeg-fine_dining-1', 'kolobrzeg', 'fine_dining', 'Sublima', 'Hotel New Skanpol, ul. Dworcowa 10, Kołobrzeg, Poland', '현대 요리 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.7(리뷰 1008개).', 'Modern cuisine restaurant. Listed in the MICHELIN Guide. Rated 4.7 on Google Maps (1008 reviews).'),
  place('kolobrzeg-fine_dining-2', 'kolobrzeg', 'fine_dining', 'Restauracja Mamma', 'Towarowa 14, Kołobrzeg, Poland', '레스토랑. 구글 지도 평점 4.8(리뷰 10202개).', 'Restaurant. Rated 4.8 on Google Maps (10202 reviews).'),
  place('kolobrzeg-fine_dining-3', 'kolobrzeg', 'fine_dining', 'Fishka-Fishka Restauracja', 'Solna 12, Kołobrzeg, Poland', '생선 요리 레스토랑. 구글 지도 평점 4.6(리뷰 7992개).', 'Fish restaurant. Rated 4.6 on Google Maps (7992 reviews).'),
  place('kolobrzeg-fine_dining-4', 'kolobrzeg', 'fine_dining', 'Pod Winogronami', 'Towarowa 16/II, Kołobrzeg, Poland', '레스토랑. 구글 지도 평점 4.6(리뷰 6682개).', 'Restaurant. Rated 4.6 on Google Maps (6682 reviews).'),
  place('kolobrzeg-fine_dining-5', 'kolobrzeg', 'fine_dining', 'Restauracja FUEGO', 'Towarowa 14, Kołobrzeg, Poland', '현대 스페인 요리 레스토랑. 구글 지도 평점 4.8(리뷰 6252개).', 'Contemporary Spanish restaurant. Rated 4.8 on Google Maps (6252 reviews).'),
  place('kolobrzeg-bakery-1', 'kolobrzeg', 'bakery', 'OMNI KAISER Patisserie', 'Morska 6, Kołobrzeg, Poland', '과자점. 구글 지도 평점 4.8(리뷰 510개).', 'Pastry shop. Rated 4.8 on Google Maps (510 reviews).'),
  place('kolobrzeg-bakery-2', 'kolobrzeg', 'bakery', 'Dobra Pączkarnia Kołobrzeg', 'Giełdowa 7a, Kołobrzeg, Poland', '폴란드식 도넛(퉁치키) 가게. 구글 지도 평점 4.5(리뷰 279개).', 'Pączki (Polish doughnut) shop. Rated 4.5 on Google Maps (279 reviews).'),
  place('kolobrzeg-cafe-1', 'kolobrzeg', 'cafe', 'Colbergcoffee Palarnia Kawy', 'Stanisława Dubois 21A, Kołobrzeg, Poland', '직접 원두를 볶는 커피숍. 구글 지도 평점 4.9(리뷰 2094개).', 'Coffee roastery café. Rated 4.9 on Google Maps (2094 reviews).'),
  place('kolobrzeg-cafe-2', 'kolobrzeg', 'cafe', 'Kurort Café', 'Gen. Władysława Sikorskiego 9, Kołobrzeg, Poland', '카페. 구글 지도 평점 4.4(리뷰 1968개).', 'Café. Rated 4.4 on Google Maps (1968 reviews).', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kurort%20Caf%C3%A9%20Ko%C5%82obrzeg&query_place_id=ChIJYelIbY4VAEcRoQrG2MzwMuA' }),
  place('kolobrzeg-cafe-3', 'kolobrzeg', 'cafe', 'In Coffee Cup', 'G. Narutowicza 11, Kołobrzeg, Poland', '카페. 구글 지도 평점 4.5(리뷰 1268개).', 'Café. Rated 4.5 on Google Maps (1268 reviews).'),
  place('kolobrzeg-cafe-4', 'kolobrzeg', 'cafe', 'Café La Mer', 'Zwycięzców 15, Kołobrzeg, Poland', '카페. 구글 지도 평점 4.9(리뷰 1211개).', 'Café. Rated 4.9 on Google Maps (1211 reviews).'),
  place('kolobrzeg-cafe-5', 'kolobrzeg', 'cafe', 'Coffee & Cake by Marta Klim', 'Towarowa 14, Kołobrzeg, Poland', '카페. 구글 지도 평점 4.7(리뷰 368개).', 'Café. Rated 4.7 on Google Maps (368 reviews).'),

  // —— frombork: restaurants, bakeries and cafés (2026-11-29) ——
  place('frombork-fine_dining-1', 'frombork', 'fine_dining', 'Restauracja Akcent', 'Rybacka 4, Frombork, Poland', '레스토랑. 구글 지도 평점 4.3(리뷰 1127개).', 'Restaurant. Rated 4.3 on Google Maps (1127 reviews).'),
  place('frombork-fine_dining-2', 'frombork', 'fine_dining', 'Restauracja Narusa', 'Elbląska, Frombork, Poland', '레스토랑. 구글 지도 평점 4.3(리뷰 188개).', 'Restaurant. Rated 4.3 on Google Maps (188 reviews).'),
  place('frombork-cafe-1', 'frombork', 'cafe', 'Cafe Galeria - Wieża Wodna', 'Elbląska 2, Frombork, Poland', '카페. 구글 지도 평점 4.7(리뷰 420개).', 'Café. Rated 4.7 on Google Maps (420 reviews).'),

  // —— mikolajki: restaurants, bakeries and cafés (2026-11-29) ——
  place('mikolajki-fine_dining-1', 'mikolajki', 'fine_dining', 'Restauracja w Zatoce', 'Boutique Hotel Amax, aleja Spacerowa 7, Mikołajki, Poland', '지역 요리 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.8(리뷰 212개).', 'Regional cooking restaurant. Listed in the MICHELIN Guide. Rated 4.8 on Google Maps (212 reviews).', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Restauracja%20w%20Zatoce%20Miko%C5%82ajki&query_place_id=ChIJU6hcTXT24UYRm3SIEF3QNB0' }),
  place('mikolajki-fine_dining-2', 'mikolajki', 'fine_dining', 'Spiżarnia Restaurant', 'plac Handlowy 14, Mikołajki, Poland', '폴란드 요리 레스토랑. 구글 지도 평점 4.7(리뷰 6397개).', 'Polish restaurant. Rated 4.7 on Google Maps (6397 reviews).'),
  place('mikolajki-fine_dining-3', 'mikolajki', 'fine_dining', 'Kuchnie Świata', 'plac Wolności 11, Mikołajki, Poland', '레스토랑. 구글 지도 평점 4.4(리뷰 5007개).', 'Restaurant. Rated 4.4 on Google Maps (5007 reviews).'),
  place('mikolajki-fine_dining-4', 'mikolajki', 'fine_dining', 'Bart', 'Kowalska 2, Mikołajki, Poland', '폴란드 요리 레스토랑. 구글 지도 평점 4.6(리뷰 3368개).', 'Polish restaurant. Rated 4.6 on Google Maps (3368 reviews).'),
  place('mikolajki-fine_dining-5', 'mikolajki', 'fine_dining', 'Port Smaku', 'plac Wolności 13, Mikołajki, Poland', '생선 요리 레스토랑. 구글 지도 평점 4.3(리뷰 2781개).', 'Fish restaurant. Rated 4.3 on Google Maps (2781 reviews).'),
  place('mikolajki-bakery-1', 'mikolajki', 'bakery', 'Cukiernia-Kawiarnia-Piekarnia Wiesław Bieńkowski', '3 Maja 4, Mikołajki, Poland', '과자점. 구글 지도 평점 4.3(리뷰 317개).', 'Pastry shop. Rated 4.3 on Google Maps (317 reviews).'),
  place('mikolajki-cafe-1', 'mikolajki', 'cafe', 'Kuźnia Czekolady', 'aleja Kasztanowa 10, Mikołajki, Poland', '카페. 구글 지도 평점 4.6(리뷰 1222개).', 'Café. Rated 4.6 on Google Maps (1222 reviews).'),

  // —— elblag: restaurants, bakeries and cafés (2026-11-29) ——
  place('elblag-fine_dining-1', 'elblag', 'fine_dining', 'Studnia Smaków', 'Studzienna 31A, Elbląg, Poland', '폴란드 요리 레스토랑. 구글 지도 평점 4.7(리뷰 5530개).', 'Polish restaurant. Rated 4.7 on Google Maps (5530 reviews).'),
  place('elblag-fine_dining-2', 'elblag', 'fine_dining', 'Restauracja Strzecha', 'Studzienna 4/5, Elbląg, Poland', '이탈리아 요리 레스토랑. 구글 지도 평점 4.5(리뷰 4024개).', 'Italian restaurant. Rated 4.5 on Google Maps (4024 reviews).'),
  place('elblag-fine_dining-3', 'elblag', 'fine_dining', 'Restauracja Zmysły', 'Rybacka 46, Elbląg, Poland', '레스토랑. 구글 지도 평점 4.6(리뷰 2354개).', 'Restaurant. Rated 4.6 on Google Maps (2354 reviews).'),
  place('elblag-fine_dining-4', 'elblag', 'fine_dining', 'Restauracja Miko Sushi&More', 'Rybacka 41/42 / B, Elbląg, Poland', '스시 레스토랑. 구글 지도 평점 4.7(리뷰 1120개).', 'Sushi restaurant. Rated 4.7 on Google Maps (1120 reviews).'),
  place('elblag-fine_dining-5', 'elblag', 'fine_dining', 'Restauracja Propaganda', 'Studzienna 21/22e, Elbląg, Poland', '폴란드 요리 레스토랑. 구글 지도 평점 4.5(리뷰 967개).', 'Polish restaurant. Rated 4.5 on Google Maps (967 reviews).'),
  place('elblag-bakery-1', 'elblag', 'bakery', 'Piekarnia Gruzińska Swanetia', 'Stefana Żeromskiego 2, Elbląg, Poland', '조지아식 빵집. 구글 지도 평점 4.8(리뷰 133개).', 'Georgian bakery. Rated 4.8 on Google Maps (133 reviews).'),
  place('elblag-bakery-2', 'elblag', 'bakery', 'Aleja Słodkości', 'Słoneczna 3, Elbląg, Poland', '케이크 가게. 구글 지도 평점 5.0(리뷰 85개).', 'Cake shop. Rated 5.0 on Google Maps (85 reviews).'),
  place('elblag-cafe-1', 'elblag', 'cafe', 'Cafelek Good Coffee Place', 'Wigilijna 19/21, Elbląg, Poland', '카페. 구글 지도 평점 4.9(리뷰 1139개).', 'Café. Rated 4.9 on Google Maps (1139 reviews).'),
  place('elblag-cafe-2', 'elblag', 'cafe', 'Molto Bene - Caffé Bar', 'Stary Rynek 66, Elbląg, Poland', '카페. 구글 지도 평점 4.8(리뷰 611개).', 'Café. Rated 4.8 on Google Maps (611 reviews).'),
  place('elblag-cafe-3', 'elblag', 'cafe', 'Kawiarnia Amarena', 'Rzeźnicka 7/8B, Elbląg, Poland', '카페. 구글 지도 평점 4.7(리뷰 410개).', 'Café. Rated 4.7 on Google Maps (410 reviews).'),
  place('elblag-cafe-4', 'elblag', 'cafe', 'BROWNIE - coffee, cake & people', 'Stary Rynek 50a, Elbląg, Poland', '카페. 구글 지도 평점 4.8(리뷰 328개).', 'Café. Rated 4.8 on Google Maps (328 reviews).'),
  place('elblag-cafe-5', 'elblag', 'cafe', 'Kawiarnia za Rogiem', 'Kowalska 1-2 D, Elbląg, Poland', '카페. 구글 지도 평점 4.6(리뷰 320개).', 'Café. Rated 4.6 on Google Maps (320 reviews).'),

  // —— bialystok: restaurants, bakeries and cafés (2026-11-29) ——
  place('bialystok-fine_dining-1', 'bialystok', 'fine_dining', 'Sztuka Chleba i Wina', 'Krakowska 4, Białystok, Poland', '현대 요리 레스토랑. 미쉐린 빕 구르망. 구글 지도 평점 4.6(리뷰 516개).', 'Modern cuisine restaurant. MICHELIN Bib Gourmand. Rated 4.6 on Google Maps (516 reviews).', { michelin: 'bib' }),
  place('bialystok-fine_dining-2', 'bialystok', 'fine_dining', 'Kwestia Czasu / NAGO', 'ul. Wesoła 17, Białystok, Poland', '현대 요리 레스토랑. 미쉐린 빕 구르망. 구글 지도 평점 4.6(리뷰 1114개).', 'Modern cuisine restaurant. MICHELIN Bib Gourmand. Rated 4.6 on Google Maps (1114 reviews).', { michelin: 'bib' }),
  place('bialystok-fine_dining-3', 'bialystok', 'fine_dining', 'Sztuka Mięsa', 'Krakowska 11, Białystok, Poland', '그릴 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.7(리뷰 3940개).', 'Grill restaurant. Listed in the MICHELIN Guide. Rated 4.7 on Google Maps (3940 reviews).', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sztuka%20Mi%C4%99sa%20Bia%C5%82ystok&query_place_id=ChIJpWjYUA78H0cRYPWjnhoq6GI' }),
  place('bialystok-fine_dining-4', 'bialystok', 'fine_dining', 'Regiment', 'Hotel Traugutta3, ul. Romualda Traugutta 3, Białystok, Poland', '현대 요리 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.9(리뷰 1104개).', 'Modern cuisine restaurant. Listed in the MICHELIN Guide. Rated 4.9 on Google Maps (1104 reviews).', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Restauracja%20Regiment%20Bia%C5%82ystok&query_place_id=ChIJE1OTq9H9H0cRE7t3X59qosE' }),
  place('bialystok-fine_dining-5', 'bialystok', 'fine_dining', 'Skórka Bistro Wino', 'Hotel Villa Tradycja, ul. Włókiennicza 5, Białystok, Poland', '지역 요리 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.4(리뷰 102개).', 'Regional cooking restaurant. Listed in the MICHELIN Guide. Rated 4.4 on Google Maps (102 reviews).', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sk%C3%B3rka%20Bistro%20Wino%20Bia%C5%82ystok&query_place_id=ChIJK5nBRpj9H0cR5OtWhU_v4zA' }),
  place('bialystok-bakery-1', 'bialystok', 'bakery', 'Cukiernia Piekarnia Bezglutenowa Sweet Fit & Eat', 'Legionowa 30/6, Białystok, Poland', '글루텐 없는 빵집. 구글 지도 평점 4.5(리뷰 958개).', 'Gluten-free bakery. Rated 4.5 on Google Maps (958 reviews).'),
  place('bialystok-bakery-2', 'bialystok', 'bakery', 'Fit Cake Białystok', 'Jurowiecka 11/lok U3, Białystok, Poland', '과자점. 구글 지도 평점 4.8(리뷰 755개).', 'Pastry shop. Rated 4.8 on Google Maps (755 reviews).'),
  place('bialystok-cafe-1', 'bialystok', 'cafe', 'Kawiarnia Kafejeto', 'Mazowiecka 48, Białystok, Poland', '카페. 구글 지도 평점 4.7(리뷰 2240개).', 'Café. Rated 4.7 on Google Maps (2240 reviews).'),
  place('bialystok-cafe-2', 'bialystok', 'cafe', 'Accent Cafe and Bookstore', 'Rynek Kościuszki 17, Białystok, Poland', '카페. 구글 지도 평점 4.6(리뷰 1371개).', 'Café. Rated 4.6 on Google Maps (1371 reviews).'),
  place('bialystok-cafe-3', 'bialystok', 'cafe', 'Klubokawiarnia Duży Pokój', 'Icchoka Malmeda 3, Białystok, Poland', '카페. 구글 지도 평점 4.7(리뷰 1011개).', 'Café. Rated 4.7 on Google Maps (1011 reviews).'),
  place('bialystok-cafe-4', 'bialystok', 'cafe', 'Fly High Coffee', 'Lipowa 16, Białystok, Poland', '카페. 구글 지도 평점 4.5(리뷰 950개).', 'Café. Rated 4.5 on Google Maps (950 reviews).'),
  place('bialystok-cafe-5', 'bialystok', 'cafe', 'The White Bear Coffee Białystok Żelazna', 'Żelazna 7, Białystok, Poland', '카페. 구글 지도 평점 4.8(리뷰 612개).', 'Café. Rated 4.8 on Google Maps (612 reviews).'),

  // —— tykocin: restaurants, bakeries and cafés (2026-11-29) ——
  place('tykocin-fine_dining-1', 'tykocin', 'fine_dining', 'Alumnat Restauracja i Noclegi', 'Poświętna 1, Tykocin, Poland', '레스토랑. 구글 지도 평점 4.7(리뷰 2218개).', 'Restaurant. Rated 4.7 on Google Maps (2218 reviews).'),
  place('tykocin-fine_dining-2', 'tykocin', 'fine_dining', 'Opowieści z Narwi', 'plac Czarnieckiego 9, Tykocin, Poland', '레스토랑. 구글 지도 평점 4.4(리뷰 1447개).', 'Restaurant. Rated 4.4 on Google Maps (1447 reviews).'),
  place('tykocin-fine_dining-3', 'tykocin', 'fine_dining', 'Villa Regent', 'Sokołowska 3, Tykocin, Poland', '레스토랑. 구글 지도 평점 4.6(리뷰 1299개).', 'Restaurant. Rated 4.6 on Google Maps (1299 reviews).'),
  place('tykocin-fine_dining-4', 'tykocin', 'fine_dining', 'U Klemensa', 'plac Czarnieckiego 2, Tykocin, Poland', '레스토랑. 구글 지도 평점 4.9(리뷰 95개).', 'Restaurant. Rated 4.9 on Google Maps (95 reviews).'),
  place('tykocin-cafe-1', 'tykocin', 'cafe', 'Złota Kawiarenka', 'Złota 11, Tykocin, Poland', '카페. 구글 지도 평점 4.7(리뷰 697개).', 'Café. Rated 4.7 on Google Maps (697 reviews).'),

  // —— plock: restaurants, bakeries and cafés (2026-11-29) ——
  place('plock-fine_dining-1', 'plock', 'fine_dining', 'Karczma Pod Strzechą', 'Grodzka 5, Płock, Poland', '레스토랑. 구글 지도 평점 4.4(리뷰 2592개).', 'Restaurant. Rated 4.4 on Google Maps (2592 reviews).'),
  place('plock-fine_dining-2', 'plock', 'fine_dining', 'Oberża Pod Strzechą', 'Dobrzyńska 62C, Płock, Poland', '폴란드 요리 레스토랑. 구글 지도 평점 4.7(리뷰 2397개).', 'Polish restaurant. Rated 4.7 on Google Maps (2397 reviews).'),
  place('plock-fine_dining-3', 'plock', 'fine_dining', 'TIKKA MASALA', 'Tumska 5A/2, Płock, Poland', '파키스탄 요리 식당. 구글 지도 평점 4.9(리뷰 686개).', 'Pakistani restaurant. Rated 4.9 on Google Maps (686 reviews).'),
  place('plock-fine_dining-4', 'plock', 'fine_dining', 'Xin Chào Restaurants', 'aleja Jana Pawła II 23C, Płock, Poland', '베트남 요리 식당. 구글 지도 평점 4.8(리뷰 325개).', 'Vietnamese restaurant. Rated 4.8 on Google Maps (325 reviews).'),
  place('plock-fine_dining-5', 'plock', 'fine_dining', 'Corner House', 'Kolegialna 39, Płock, Poland', '레스토랑. 구글 지도 평점 4.7(리뷰 290개).', 'Restaurant. Rated 4.7 on Google Maps (290 reviews).'),
  place('plock-bakery-1', 'plock', 'bakery', 'Crazy Cakes', 'Królewiecka 3, Płock, Poland', '과자점. 구글 지도 평점 4.7(리뷰 89개).', 'Pastry shop. Rated 4.7 on Google Maps (89 reviews).'),
  place('plock-bakery-2', 'plock', 'bakery', 'Pączkownia', 'Konstantego Ildefonsa Gałczyńskiego 11, Płock, Poland', '폴란드식 도넛(퉁치키) 가게. 구글 지도 평점 4.9(리뷰 82개).', 'Pączki (Polish doughnut) shop. Rated 4.9 on Google Maps (82 reviews).'),
  place('plock-cafe-1', 'plock', 'cafe', 'Sempre cafe', 'Grodzka 9, Płock, Poland', '카페. 구글 지도 평점 4.5(리뷰 1460개).', 'Café. Rated 4.5 on Google Maps (1460 reviews).'),
  place('plock-cafe-2', 'plock', 'cafe', 'Caffe & bistro na deptaku', 'Tumska 5, Płock, Poland', '카페. 구글 지도 평점 4.5(리뷰 1060개).', 'Café. Rated 4.5 on Google Maps (1060 reviews).'),
  place('plock-cafe-3', 'plock', 'cafe', 'Pink\'na Cafe', '3 Maja 17, Płock, Poland', '카페. 구글 지도 평점 4.5(리뷰 504개).', 'Café. Rated 4.5 on Google Maps (504 reviews).'),
  place('plock-cafe-4', 'plock', 'cafe', 'Papuga', 'Grodzka 8/lok.1, Płock, Poland', '카페. 구글 지도 평점 4.6(리뷰 349개).', 'Café. Rated 4.6 on Google Maps (349 reviews).'),
  place('plock-cafe-5', 'plock', 'cafe', 'Ławka do kawy', 'aleja Floriana Kobylińskiego 2, Płock, Poland', '카페. 구글 지도 평점 4.9(리뷰 213개).', 'Café. Rated 4.9 on Google Maps (213 reviews).'),

  // —— lowicz: restaurants, bakeries and cafés (2026-11-29) ——
  place('lowicz-fine_dining-1', 'lowicz', 'fine_dining', 'Taxi Burger Łowicz', 'Poznańska 98, Łowicz, Poland', '햄버거 식당. 구글 지도 평점 5.0(리뷰 146개).', 'Burger restaurant. Rated 5.0 on Google Maps (146 reviews).'),
  place('lowicz-fine_dining-2', 'lowicz', 'fine_dining', 'Masala Polska', 'Nowy Rynek 17, Łowicz, Poland', '인도 요리 레스토랑. 구글 지도 평점 4.9(리뷰 121개).', 'Indian restaurant. Rated 4.9 on Google Maps (121 reviews).'),
  place('lowicz-fine_dining-3', 'lowicz', 'fine_dining', 'Zajazd Organistówka Łowicz', 'Poznańska 26, Łowicz, Poland', '레스토랑. 구글 지도 평점 4.5(리뷰 108개).', 'Restaurant. Rated 4.5 on Google Maps (108 reviews).'),
  place('lowicz-cafe-1', 'lowicz', 'cafe', 'Karma Caffe', 'Pijarska 3 A, Łowicz, Poland', '카페. 구글 지도 평점 4.6(리뷰 281개).', 'Café. Rated 4.6 on Google Maps (281 reviews).'),
  place('lowicz-cafe-2', 'lowicz', 'cafe', 'Łowiczanka Caffe', '3 Maja 12, Łowicz, Poland', '카페. 구글 지도 평점 4.3(리뷰 115개).', 'Café. Rated 4.3 on Google Maps (115 reviews).'),

  // —— kielce: restaurants, bakeries and cafés (2026-11-29) ——
  place('kielce-fine_dining-1', 'kielce', 'fine_dining', 'The Moment', 'Solna 4A, Kielce, Poland', '전통 요리 레스토랑. 미쉐린 빕 구르망. 구글 지도 평점 4.8(리뷰 290개).', 'Traditional cuisine restaurant. MICHELIN Bib Gourmand. Rated 4.8 on Google Maps (290 reviews).', { michelin: 'bib' }),
  place('kielce-fine_dining-2', 'kielce', 'fine_dining', 'Restauracja U Kucharzy Kielce', 'Czerwonego Krzyża 11, Kielce, Poland', '레스토랑. 구글 지도 평점 4.8(리뷰 4294개).', 'Restaurant. Rated 4.8 on Google Maps (4294 reviews).'),
  place('kielce-fine_dining-3', 'kielce', 'fine_dining', 'Chinkalnia Restauracja Gruzińska', 'Solna 4A/7U, Kielce, Poland', '조지아 요리 레스토랑. 구글 지도 평점 4.7(리뷰 3321개).', 'Georgian restaurant. Rated 4.7 on Google Maps (3321 reviews).'),
  place('kielce-fine_dining-4', 'kielce', 'fine_dining', 'Żółty Słoń', 'Zagnańska 49, Kielce, Poland', '퓨전 요리 레스토랑. 구글 지도 평점 4.7(리뷰 2578개).', 'Fusion restaurant. Rated 4.7 on Google Maps (2578 reviews).'),
  place('kielce-fine_dining-5', 'kielce', 'fine_dining', 'Sí Señor', 'Kozia 3, Kielce, Poland', '레스토랑. 구글 지도 평점 4.7(리뷰 1636개).', 'Restaurant. Rated 4.7 on Google Maps (1636 reviews).'),
  place('kielce-bakery-1', 'kielce', 'bakery', 'Cukiernia Dorotka', 'Wspólna 19, Kielce, Poland', '과자점. 구글 지도 평점 4.6(리뷰 987개).', 'Pastry shop. Rated 4.6 on Google Maps (987 reviews).'),
  place('kielce-bakery-2', 'kielce', 'bakery', 'World of Sweets Confectionary', 'Paderewskiego 34, Kielce, Poland', '빵집. 구글 지도 평점 4.5(리뷰 696개).', 'Bakery. Rated 4.5 on Google Maps (696 reviews).'),
  place('kielce-bakery-3', 'kielce', 'bakery', 'La Baguette', 'Silniczna 13, Kielce, Poland', '과자점. 구글 지도 평점 4.7(리뷰 382개).', 'Pastry shop. Rated 4.7 on Google Maps (382 reviews).'),
  place('kielce-bakery-4', 'kielce', 'bakery', 'Tandyr House Gruzińska Piekarnia', 'aleja IX Wieków Kielc 4A, Kielce, Poland', '조지아식 빵집. 구글 지도 평점 4.7(리뷰 270개).', 'Georgian bakery. Rated 4.7 on Google Maps (270 reviews).'),
  place('kielce-bakery-5', 'kielce', 'bakery', 'Ormianka', 'aleja IX Wieków Kielc 8E, Kielce, Poland', '빵집. 구글 지도 평점 4.8(리뷰 123개).', 'Bakery. Rated 4.8 on Google Maps (123 reviews).'),
  place('kielce-cafe-1', 'kielce', 'cafe', 'Plac Cafe', 'Henryka Sienkiewicza 29, Kielce, Poland', '카페. 구글 지도 평점 4.6(리뷰 1516개).', 'Café. Rated 4.6 on Google Maps (1516 reviews).'),
  place('kielce-cafe-2', 'kielce', 'cafe', 'MeetMe Cafè', 'Henryka Sienkiewicza 28, Kielce, Poland', '카페. 구글 지도 평점 4.7(리뷰 1348개).', 'Café. Rated 4.7 on Google Maps (1348 reviews).'),
  place('kielce-cafe-3', 'kielce', 'cafe', 'Mała Rozkosz Café', 'Mała 18, Kielce, Poland', '카페. 구글 지도 평점 4.8(리뷰 569개).', 'Café. Rated 4.8 on Google Maps (569 reviews).'),
  place('kielce-cafe-4', 'kielce', 'cafe', 'Calimero Cafe Paderewskiego', 'Paderewskiego 4c/2, Kielce, Poland', '카페. 구글 지도 평점 4.8(리뷰 563개).', 'Café. Rated 4.8 on Google Maps (563 reviews).'),
  place('kielce-cafe-5', 'kielce', 'cafe', 'PUNKT Cafe', 'Paderewskiego 4d/3, Kielce, Poland', '카페. 구글 지도 평점 4.8(리뷰 96개).', 'Café. Rated 4.8 on Google Maps (96 reviews).'),

  // —— pszczyna: restaurants, bakeries and cafés (2026-11-29) ——
  place('pszczyna-fine_dining-1', 'pszczyna', 'fine_dining', 'Steampunk', '8th Floor, Wodna Wieża, ul. Jana Kilińskiego 5, Pszczyna, Poland', '현대 요리 레스토랑. 미쉐린 1스타. 구글 지도 평점 4.6(리뷰 228개).', 'Modern cuisine restaurant. One MICHELIN star. Rated 4.6 on Google Maps (228 reviews).', { michelin: 'star1' }),
  place('pszczyna-fine_dining-2', 'pszczyna', 'fine_dining', 'Tickets Bistro & Wine', 'Wodna Wieża, ul. Jana Kilińskiego 5, Pszczyna, Poland', '지중해 요리 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.5(리뷰 271개).', 'Mediterranean restaurant. Listed in the MICHELIN Guide. Rated 4.5 on Google Maps (271 reviews).'),
  place('pszczyna-fine_dining-3', 'pszczyna', 'fine_dining', 'Warownia Pszczyńskich Rycerzy', 'Bielska 50, Pszczyna, Poland', '레스토랑. 구글 지도 평점 4.6(리뷰 3909개).', 'Restaurant. Rated 4.6 on Google Maps (3909 reviews).'),
  place('pszczyna-fine_dining-4', 'pszczyna', 'fine_dining', 'Buongiorno', 'Rynek 20, Pszczyna, Poland', '이탈리아 요리 레스토랑. 구글 지도 평점 4.7(리뷰 3511개).', 'Italian restaurant. Rated 4.7 on Google Maps (3511 reviews).'),
  place('pszczyna-fine_dining-5', 'pszczyna', 'fine_dining', 'Międzywojenna', 'Rynek 3, Pszczyna, Poland', '레스토랑. 구글 지도 평점 4.8(리뷰 1759개).', 'Restaurant. Rated 4.8 on Google Maps (1759 reviews).'),
  place('pszczyna-bakery-1', 'pszczyna', 'bakery', 'Piekarnia-Cukiernia „U Brzęczka”', 'Słoneczna 6, Pszczyna, Poland', '빵집. 구글 지도 평점 4.6(리뷰 1091개).', 'Bakery. Rated 4.6 on Google Maps (1091 reviews).'),
  place('pszczyna-bakery-2', 'pszczyna', 'bakery', 'Doughnut shop', 'Rynek 19, Pszczyna, Poland', '폴란드식 도넛(퉁치키) 가게. 구글 지도 평점 4.6(리뷰 508개).', 'Pączki (Polish doughnut) shop. Rated 4.6 on Google Maps (508 reviews).'),
  place('pszczyna-bakery-3', 'pszczyna', 'bakery', 'Piekarnia Ciastkarnia Jasiek', 'Partyzantów 17, Pszczyna, Poland', '빵집. 구글 지도 평점 4.7(리뷰 307개).', 'Bakery. Rated 4.7 on Google Maps (307 reviews).'),
  place('pszczyna-bakery-4', 'pszczyna', 'bakery', 'Petit Centralna', 'Bolesława Chrobrego 7, Pszczyna, Poland', '과자점. 구글 지도 평점 4.8(리뷰 162개).', 'Pastry shop. Rated 4.8 on Google Maps (162 reviews).'),
  place('pszczyna-cafe-1', 'pszczyna', 'cafe', 'Cafe u Śmieszka', 'Rynek 10, Pszczyna, Poland', '카페. 구글 지도 평점 4.5(리뷰 587개).', 'Café. Rated 4.5 on Google Maps (587 reviews).'),
  place('pszczyna-cafe-2', 'pszczyna', 'cafe', 'Cug Cafe kawiarnia', 'plac Dworcowy 1, Pszczyna, Poland', '카페. 구글 지도 평점 4.8(리뷰 564개).', 'Café. Rated 4.8 on Google Maps (564 reviews).'),
  place('pszczyna-cafe-3', 'pszczyna', 'cafe', 'Café juice bar', 'Rynek 9, Pszczyna, Poland', '카페. 구글 지도 평점 4.5(리뷰 343개).', 'Café. Rated 4.5 on Google Maps (343 reviews).'),
  place('pszczyna-cafe-4', 'pszczyna', 'cafe', 'Ańcla Cafe', 'Rynek 22, Pszczyna, Poland', '카페. 구글 지도 평점 4.8(리뷰 327개).', 'Café. Rated 4.8 on Google Maps (327 reviews).'),
  place('pszczyna-cafe-5', 'pszczyna', 'cafe', 'Centralna Klubokawiarnia', 'Władysława Jagiełły 1, Pszczyna, Poland', '카페. 구글 지도 평점 4.7(리뷰 93개).', 'Café. Rated 4.7 on Google Maps (93 reviews).'),

  // —— swidnica: restaurants, bakeries and cafés (2026-11-29) ——
  place('swidnica-fine_dining-1', 'swidnica', 'fine_dining', 'Restauracja Kryształowa Świdnica', 'Równa 3, Świdnica, Poland', '레스토랑. 구글 지도 평점 4.6(리뷰 6309개).', 'Restaurant. Rated 4.6 on Google Maps (6309 reviews).'),
  place('swidnica-fine_dining-2', 'swidnica', 'fine_dining', 'Restauracja Wieża', 'Nauczycielska 3, Świdnica, Poland', '피자 식당. 구글 지도 평점 4.6(리뷰 2665개).', 'Pizza restaurant. Rated 4.6 on Google Maps (2665 reviews).'),
  place('swidnica-fine_dining-3', 'swidnica', 'fine_dining', 'Restauracja Guacamole', 'Spółdzielcza 14, Świdnica, Poland', '멕시코 요리 식당. 구글 지도 평점 4.9(리뷰 2150개).', 'Mexican restaurant. Rated 4.9 on Google Maps (2150 reviews).'),
  place('swidnica-fine_dining-4', 'swidnica', 'fine_dining', 'Sotano Restaurant & Chill Bar', 'Rynek 37, Świdnica, Poland', '퓨전 요리 레스토랑. 구글 지도 평점 4.8(리뷰 1680개).', 'Fusion restaurant. Rated 4.8 on Google Maps (1680 reviews).'),
  place('swidnica-fine_dining-5', 'swidnica', 'fine_dining', 'Nieziemska Naleśnikarnia', 'Bohaterów Getta 14/16, Świdnica, Poland', '팬케이크(나레시니키) 식당. 구글 지도 평점 4.8(리뷰 1123개).', 'Crêpe (naleśniki) restaurant. Rated 4.8 on Google Maps (1123 reviews).'),
  place('swidnica-bakery-1', 'swidnica', 'bakery', 'u Piekarzy Chleb & Kawa', 'Bystrzycka 5A, Świdnica, Poland', '빵집. 구글 지도 평점 4.8(리뷰 163개).', 'Bakery. Rated 4.8 on Google Maps (163 reviews).'),
  place('swidnica-cafe-1', 'swidnica', 'cafe', '7niebo', 'plac Pokoju 7, Świdnica, Poland', '카페. 구글 지도 평점 4.5(리뷰 945개).', 'Café. Rated 4.5 on Google Maps (945 reviews).'),
  place('swidnica-cafe-2', 'swidnica', 'cafe', 'Chocoffee', 'Rynek 8, Świdnica, Poland', '카페. 구글 지도 평점 4.8(리뷰 365개).', 'Café. Rated 4.8 on Google Maps (365 reviews).'),
  place('swidnica-cafe-3', 'swidnica', 'cafe', 'Ciacho Caffe by Fajne Ciacho', 'Długa 1, Świdnica, Poland', '카페. 구글 지도 평점 4.5(리뷰 361개).', 'Café. Rated 4.5 on Google Maps (361 reviews).'),
  place('swidnica-cafe-4', 'swidnica', 'cafe', 'Cactus Cafe', 'Rynek 25, Świdnica, Poland', '카페. 구글 지도 평점 4.7(리뷰 197개).', 'Café. Rated 4.7 on Google Maps (197 reviews).'),
  place('swidnica-cafe-5', 'swidnica', 'cafe', 'Ważka Art Café', 'Wewnętrzna 3, Świdnica, Poland', '카페. 구글 지도 평점 4.6(리뷰 154개).', 'Café. Rated 4.6 on Google Maps (154 reviews).'),

  // —— klodzko: restaurants, bakeries and cafés (2026-11-29) ——
  place('klodzko-fine_dining-1', 'klodzko', 'fine_dining', 'Restauracja Korona', 'Noworudzka 1, Kłodzko, Poland', '폴란드 요리 레스토랑. 구글 지도 평점 4.8(리뷰 9285개).', 'Polish restaurant. Rated 4.8 on Google Maps (9285 reviews).'),
  place('klodzko-fine_dining-2', 'klodzko', 'fine_dining', 'LOBSTER restauracja', 'Artura Grottgera 8a, Kłodzko, Poland', '해산물 레스토랑. 구글 지도 평점 4.6(리뷰 754개).', 'Seafood restaurant. Rated 4.6 on Google Maps (754 reviews).'),
  place('klodzko-fine_dining-3', 'klodzko', 'fine_dining', 'Chill Burger', 'Zawiszy Czarnego 1c, Kłodzko, Poland', '햄버거 식당.', 'Burger restaurant.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Chill%20Burger%20K%C5%82odzko&query_place_id=ChIJb473y7YXDkcRtYSXoCgHq34' }),
  place('klodzko-fine_dining-4', 'klodzko', 'fine_dining', 'Błogostan Bistro & Wine', 'Połabska 3a, Kłodzko, Poland', '비스트로. 구글 지도 평점 4.8(리뷰 173개).', 'Bistro. Rated 4.8 on Google Maps (173 reviews).'),
  place('klodzko-fine_dining-5', 'klodzko', 'fine_dining', 'Ola Bistro - Bar Mleczny', 'Kościelna 4, Kłodzko, Poland', '바르 믈레치니(폴란드식 대중식당). 구글 지도 평점 4.8(리뷰 159개).', 'Bar mleczny (Polish milk bar). Rated 4.8 on Google Maps (159 reviews).'),
  place('klodzko-bakery-1', 'klodzko', 'bakery', 'Piekarnia & Cukiernia Machela', 'Grunwaldzka 2, Kłodzko, Poland', '빵집. 구글 지도 평점 4.7(리뷰 259개).', 'Bakery. Rated 4.7 on Google Maps (259 reviews).'),
  place('klodzko-cafe-1', 'klodzko', 'cafe', 'Kavosh', 'Kościelna 5, Kłodzko, Poland', '카페. 구글 지도 평점 4.7(리뷰 2106개).', 'Café. Rated 4.7 on Google Maps (2106 reviews).'),
  place('klodzko-cafe-2', 'klodzko', 'cafe', 'Mr Coffee', 'Tumska 4, Kłodzko, Poland', '카페. 구글 지도 평점 4.9(리뷰 1541개).', 'Café. Rated 4.9 on Google Maps (1541 reviews).'),
  place('klodzko-cafe-3', 'klodzko', 'cafe', 'Stempel Coffee Point', 'Bohaterów Getta 11, Kłodzko, Poland', '카페. 구글 지도 평점 4.9(리뷰 183개).', 'Café. Rated 4.9 on Google Maps (183 reviews).'),
  place('klodzko-cafe-4', 'klodzko', 'cafe', 'piaskowa café', 'Stwosza 6, Kłodzko, Poland', '카페. 구글 지도 평점 4.6(리뷰 161개).', 'Café. Rated 4.6 on Google Maps (161 reviews).'),

  // —— opole: restaurants, bakeries and cafés (2026-11-29) ——
  place('opole-fine_dining-1', 'opole', 'fine_dining', 'Restauracja Starka', 'Ostrówek 19, Opole, Poland', '폴란드 요리 레스토랑. 구글 지도 평점 4.7(리뷰 2280개).', 'Polish restaurant. Rated 4.7 on Google Maps (2280 reviews).'),
  place('opole-fine_dining-2', 'opole', 'fine_dining', 'Tulsi', 'Rynek 2, Opole, Poland', '인도 요리 레스토랑. 구글 지도 평점 4.7(리뷰 1744개).', 'Indian restaurant. Rated 4.7 on Google Maps (1744 reviews).'),
  place('opole-fine_dining-3', 'opole', 'fine_dining', 'La Finestra', 'Szpitalna 4, Opole, Poland', '이탈리아 요리 레스토랑. 구글 지도 평점 4.6(리뷰 1731개).', 'Italian restaurant. Rated 4.6 on Google Maps (1731 reviews).'),
  place('opole-fine_dining-4', 'opole', 'fine_dining', 'Pastaio', 'Klasztorna 1, Opole, Poland', '이탈리아 요리 레스토랑. 구글 지도 평점 4.9(리뷰 1054개).', 'Italian restaurant. Rated 4.9 on Google Maps (1054 reviews).'),
  place('opole-fine_dining-5', 'opole', 'fine_dining', 'Sono Napoli', 'plac Teatralny 12, Opole, Poland', '피자 식당. 구글 지도 평점 4.8(리뷰 1002개).', 'Pizza restaurant. Rated 4.8 on Google Maps (1002 reviews).'),
  place('opole-bakery-1', 'opole', 'bakery', 'Piekarnia Gruzińska Tandyr House', 'Ozimska 2, Opole, Poland', '조지아식 빵집. 구글 지도 평점 4.9(리뷰 1014개).', 'Georgian bakery. Rated 4.9 on Google Maps (1014 reviews).'),
  place('opole-bakery-2', 'opole', 'bakery', 'Pracownia Dobroci Cukiernia', 'Rynek 19, Opole, Poland', '과자점. 구글 지도 평점 4.7(리뷰 543개).', 'Pastry shop. Rated 4.7 on Google Maps (543 reviews).'),
  place('opole-bakery-3', 'opole', 'bakery', 'Niebo cukiernia kawiarnia', 'Księdza Hugona Kołłątaja 10/1, Opole, Poland', '과자점. 구글 지도 평점 4.7(리뷰 422개).', 'Pastry shop. Rated 4.7 on Google Maps (422 reviews).'),
  place('opole-bakery-4', 'opole', 'bakery', 'Precle Opolskie', 'Rynek 21, Opole, Poland', '빵집. 구글 지도 평점 4.9(리뷰 300개).', 'Bakery. Rated 4.9 on Google Maps (300 reviews).'),
  place('opole-cafe-1', 'opole', 'cafe', 'Pod Arkadami', 'Rynek 26, Opole, Poland', '카페. 구글 지도 평점 4.6(리뷰 1445개).', 'Café. Rated 4.6 on Google Maps (1445 reviews).'),
  place('opole-cafe-2', 'opole', 'cafe', 'Tutaj: Kawiarnia Palarnia kawy', 'Gen. Tadeusza Kościuszki 31/1A, Opole, Poland', '직접 원두를 볶는 커피숍. 구글 지도 평점 4.7(리뷰 868개).', 'Coffee roastery café. Rated 4.7 on Google Maps (868 reviews).'),
  place('opole-cafe-3', 'opole', 'cafe', 'Atelier Cafe', 'plac Jana Kazimierza 1A, Opole, Poland', '카페. 구글 지도 평점 4.7(리뷰 732개).', 'Café. Rated 4.7 on Google Maps (732 reviews).'),
  place('opole-cafe-4', 'opole', 'cafe', 'Bezcukrowa', 'Bronisława Koraszewskiego 5, Opole, Poland', '카페. 구글 지도 평점 4.8(리뷰 626개).', 'Café. Rated 4.8 on Google Maps (626 reviews).'),
  place('opole-cafe-5', 'opole', 'cafe', 'KYO MATCHA CAFE', 'Stefana Żeromskiego 5, Opole, Poland', '카페. 구글 지도 평점 4.9(리뷰 387개).', 'Café. Rated 4.9 on Google Maps (387 reviews).'),

  // —— zielona-gora: restaurants, bakeries and cafés (2026-11-29) ——
  place('zielona-gora-fine_dining-1', 'zielona-gora', 'fine_dining', 'Burger House', 'Kazimierza Wielkiego 6/1, Zielona Góra, Poland', '햄버거 식당. 구글 지도 평점 4.8(리뷰 4289개).', 'Burger restaurant. Rated 4.8 on Google Maps (4289 reviews).'),
  place('zielona-gora-fine_dining-2', 'zielona-gora', 'fine_dining', 'Restauracja il Vicolo', 'Zamkowa 2a, Zielona Góra, Poland', '레스토랑. 구글 지도 평점 4.8(리뷰 2631개).', 'Restaurant. Rated 4.8 on Google Maps (2631 reviews).'),
  place('zielona-gora-fine_dining-3', 'zielona-gora', 'fine_dining', 'Restauracja Wino i Grono', 'al. Wojska Polskiego 79, Zielona Góra, Poland', '레스토랑. 구글 지도 평점 4.8(리뷰 1397개).', 'Restaurant. Rated 4.8 on Google Maps (1397 reviews).'),
  place('zielona-gora-fine_dining-4', 'zielona-gora', 'fine_dining', 'Między Nami', 'ul. Aleja Niepodległości 11, Zielona Góra, Poland', '레스토랑. 구글 지도 평점 4.5(리뷰 1199개).', 'Restaurant. Rated 4.5 on Google Maps (1199 reviews).'),
  place('zielona-gora-fine_dining-5', 'zielona-gora', 'fine_dining', 'Sapori Pazzi Morning & More', 'Truskawkowa 1a, Zielona Góra, Poland', '레스토랑. 구글 지도 평점 4.8(리뷰 653개).', 'Restaurant. Rated 4.8 on Google Maps (653 reviews).'),
  place('zielona-gora-bakery-1', 'zielona-gora', 'bakery', 'Piekarnia / Kawiarnia Dwóch Ojców', 'Bohaterów Westerplatte 32, Zielona Góra, Poland', '빵집. 구글 지도 평점 4.9(리뷰 185개).', 'Bakery. Rated 4.9 on Google Maps (185 reviews).'),
  place('zielona-gora-bakery-2', 'zielona-gora', 'bakery', 'Pączkarnia Manufaktura', 'Stefana Żeromskiego 13, Zielona Góra, Poland', '폴란드식 도넛(퉁치키) 가게. 구글 지도 평점 4.9(리뷰 134개).', 'Pączki (Polish doughnut) shop. Rated 4.9 on Google Maps (134 reviews).', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=P%C4%85czkarnia%20Manufaktura%20Zielona%20G%C3%B3ra&query_place_id=ChIJcwUyMAATBkcR7AxdluDOWR8' }),
  place('zielona-gora-bakery-3', 'zielona-gora', 'bakery', 'Kruszonka Pracownia Cukiernicza', 'Zjednoczenia 92, Zielona Góra, Poland', '과자점. 구글 지도 평점 5.0(리뷰 134개).', 'Pastry shop. Rated 5.0 on Google Maps (134 reviews).'),
  place('zielona-gora-bakery-4', 'zielona-gora', 'bakery', 'reja bakery', 'Mikołaja Reja 2AB/1, Zielona Góra, Poland', '빵집. 구글 지도 평점 5.0(리뷰 114개).', 'Bakery. Rated 5.0 on Google Maps (114 reviews).'),
  place('zielona-gora-cafe-1', 'zielona-gora', 'cafe', 'Cafe Rosa', 'Stefana Żeromskiego 15, Zielona Góra, Poland', '카페. 구글 지도 평점 4.5(리뷰 873개).', 'Café. Rated 4.5 on Google Maps (873 reviews).'),
  place('zielona-gora-cafe-2', 'zielona-gora', 'cafe', 'Cafe Kratka', 'Jana III Sobieskiego 3/5, Zielona Góra, Poland', '카페. 구글 지도 평점 4.7(리뷰 696개).', 'Café. Rated 4.7 on Google Maps (696 reviews).'),
  place('zielona-gora-cafe-3', 'zielona-gora', 'cafe', 'Bonno Caffè', 'Stefana Żeromskiego 11, Zielona Góra, Poland', '카페. 구글 지도 평점 4.6(리뷰 347개).', 'Café. Rated 4.6 on Google Maps (347 reviews).'),
  place('zielona-gora-cafe-4', 'zielona-gora', 'cafe', 'Cafe Mariacka', 'Mariacka 1, Zielona Góra, Poland', '카페. 구글 지도 평점 4.8(리뷰 168개).', 'Café. Rated 4.8 on Google Maps (168 reviews).'),
  place('zielona-gora-cafe-5', 'zielona-gora', 'cafe', 'Kubek Café', 'Generała Władysława Sikorskiego 86, Zielona Góra, Poland', '카페. 구글 지도 평점 4.8(리뷰 96개).', 'Café. Rated 4.8 on Google Maps (96 reviews).'),
]
