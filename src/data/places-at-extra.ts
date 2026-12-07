import { place } from './placeFactory'
import type { Place } from '../types'

export const placesATExtra: Place[] = [
  // —— vienna ——
  place('vienna-fine_dining-1', 'vienna', 'fine_dining', 'Steirereck', 'Am Heumarkt 2A, Vienna', '도나우 운하변 미슐랭 파인 다이닝.', 'Canal-side Michelin fine dining.', { michelin: 'star3', image: '/places/vienna-fine_dining-1.jpg' }),
  place('vienna-fine_dining-2', 'vienna', 'fine_dining', 'Restaurant TIAN', 'Himmelpfortgasse 23, Vienna', '채식 파인 다이닝.', 'Vegetarian fine dining.', { michelin: 'star1' }),
  place('vienna-fine_dining-3', 'vienna', 'fine_dining', 'Mraz & Sohn', 'Wallensteinstraße 59, 1200 Vienna, Austria', '창의 코스 다이닝.', 'Creative tasting menus.', { michelin: 'star2' }),
  place('vienna-fine_dining-4', 'vienna', 'fine_dining', 'Plachutta Wollzeile', 'Wollzeile 38, 1010 Wien', '타펠슈피츠 클래식.', 'Classic Tafelspitz.', { image: '/places/vienna-fine_dining-4.jpg' }),
  place('vienna-fine_dining-5', 'vienna', 'fine_dining', 'Figlmüller', 'Wollzeile 5, 1010 Wien', '1905년부터 슈니첼을 내 온 식당. 점심에는 자리가 차니 예약을 권합니다.', 'Serving schnitzel since 1905; book ahead as lunch fills up.', { image: '/places/vienna-fine_dining-5.jpg' }),
  place('vienna-bakery-2', 'vienna', 'bakery', 'Der Mann', 'Mariahilfer Straße 1, 1060 Wien', '빈 곳곳에 지점이 있는 빵집 체인.', 'Bakery chain with branches across Vienna.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Der%20Mann%20Mariahilfer%20Stra%C3%9Fe%201%2C%201060%20Wien&query_place_id=ChIJubT6r5oHbUcRj0U_5WkI8UU' }),
  place('vienna-bakery-3', 'vienna', 'bakery', 'Demel', 'Kohlmarkt 14, 1010 Wien', '호프부르크 근처의 옛 황실 납품 제과점(1786년 창업).', 'Former imperial court confectioner near the Hofburg, founded 1786.', { image: '/places/vienna-bakery-3.jpg' }),
  place('vienna-bakery-5', 'vienna', 'bakery', 'Kurkonditorei Oberlaa', 'Neuer Markt 16, 1010 Wien', '빈에 여러 지점을 둔 제과점 체인의 노이어 마르크트 본점.', 'Neuer Markt flagship of a Viennese pâtisserie chain.', { image: '/places/vienna-bakery-5.jpg' }),
  place('vienna-cafe-1', 'vienna', 'cafe', 'Café Central', 'Herrengasse 14, 1010 Wien', '1876년 문을 연 빈의 대표 커피하우스. 2026년 3월부터 대대적인 보수로 닫고 그해 겨울 다시 열 예정이라는 보도가 있으니 가기 전에 확인하세요(그동안 프라이웅 3에 임시 매장 운영).', 'Vienna’s landmark coffee house, opened 1876. Reported closed for a major renovation from March 2026 with reopening planned for winter 2026—check before going (a pop-up runs at Freyung 3 meanwhile).', { image: '/places/vienna-cafe-1.jpg' }),
  place('vienna-cafe-2', 'vienna', 'cafe', 'Café Sacher', 'Philharmonikerstraße 4, 1010 Wien', '자허 호텔 안의 카페. 원조 자허토르테로 유명합니다.', 'Café inside Hotel Sacher, home of the original Sachertorte.', { image: '/places/vienna-cafe-2.jpg', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Caf%C3%A9%20Sacher%20Philharmonikerstra%C3%9Fe%204%2C%201010%20Wien&query_place_id=ChIJI85wbpwHbUcR2nlviUzwg9s' }),
  place('vienna-cafe-3', 'vienna', 'cafe', 'Café Hawelka', 'Dorotheergasse 6, 1010 Wien', '1939년부터 하벨카 가족이 운영하는 커피하우스. 저녁 8시부터 부흐텔른을 냅니다.', 'Coffee house run by the Hawelka family since 1939; Buchteln served from 8 pm.', { image: '/places/vienna-cafe-3.jpg' }),
  place('vienna-cafe-4', 'vienna', 'cafe', 'Balthasar Kaffee Bar', 'Praterstraße 38, 1020 Wien', '스페셜티 커피.', 'Specialty coffee.'),
  place('vienna-cafe-5', 'vienna', 'cafe', 'Kaffemik', 'Zollergasse 5, 1070 Wien', '7구의 모던 스페셜티 커피.', "Modern specialty coffee in Vienna's 7th district.", { image: '/places/vienna-cafe-5.jpg' }),
  place('vienna-korean-1', 'vienna', 'korean', 'Yori', 'Wiesingerstraße 8, 1010 Wien', '1구의 한식당. 테이블 바비큐와 라면·찌개·덮밥을 냅니다.', 'Korean restaurant in the 1st district with tabletop barbecue, ramyeon, stews and rice dishes.'),
  place('vienna-korean-2', 'vienna', 'korean', 'Vienna Bunsik', 'Fasangasse 15, 1030 Wien', '떡볶이·김밥·라면 등 가족 운영 분식.', 'Family-run bunsik counter — tteokbokki, kimbap, ramyeon.'),
  place('vienna-korean-3', 'vienna', 'korean', 'Das Kimchi', 'Marxergasse 15, 1030 Wien', '란트슈트라세의 한식당. 비빔밥·불고기·바비큐와 채식 메뉴가 있습니다.', 'Landstraße Korean restaurant with bibimbap, bulgogi, barbecue and vegetarian dishes.'),
  place('vienna-korean-4', 'vienna', 'korean', 'Sang Sang', 'Gumpendorferstraße 14, 1060 Wien', '6구의 아시아 식당. 한식과 스시를 냅니다.', 'Asian restaurant in the 6th district serving Korean food and sushi.'),
  place('vienna-korean-5', 'vienna', 'korean', 'Gaon', 'Apollogasse 20/1, 1070 Wien', '7구의 한식당. 비빔밥·불고기·테이블 바비큐와 물냉면이 있습니다.', 'Korean restaurant in the 7th district with bibimbap, bulgogi, tabletop barbecue and cold noodles.'),

  // —— linz ——
  place('linz-fine_dining-1', 'linz', 'fine_dining', 'Verdi', 'Pachmayrstraße 137, 4040 Linz', '도시 북쪽 언덕의 미쉐린 1스타 레스토랑입니다.', 'One-Michelin-star restaurant on the hills north of the city.', { michelin: 'star1' }),
  place('linz-fine_dining-2', 'linz', 'fine_dining', 'Rossbarth', 'Klammstraße 7, 4020 Linz', '구시가 근처의 미쉐린 1스타 레스토랑입니다.', 'One-Michelin-star restaurant near the old town.', { michelin: 'star1' }),
  place('linz-fine_dining-3', 'linz', 'fine_dining', 'Kliemstein Vino Vitis', 'Obere Donaulände 15, 4020 Linz', '도나우 강변 옛 소금 창고 건물의 미쉐린 1스타 레스토랑입니다(2026년 새로 받음).', 'One-Michelin-star restaurant in the old Salzamt building on the Danube (new in 2026).', { michelin: 'star1' }),
  // —— kitzbuhel ——
  place('kitzbuhel-fine_dining-1', 'kitzbuhel', 'fine_dining', 'Les Deux Kitzbühel', 'Franz-Reisch-Straße 7, 6370 Kitzbühel', '시내 중심의 프렌치 브라세리로 미쉐린 1스타를 받았습니다.', 'A French brasserie in the town centre with one Michelin star.', { michelin: 'star1' }),
  // —— bregenz ——
  place('bregenz-fine_dining-1', 'bregenz', 'fine_dining', 'Mangold', 'Pfänderstraße 3, 6911 Lochau', '브레겐츠 바로 옆 로하우의 가족 경영 레스토랑으로 미쉐린 1스타를 받았습니다.', 'A family-run restaurant in Lochau, right next to Bregenz, with one Michelin star.', { michelin: 'star1' }),
  place('bregenz-fine_dining-2', 'bregenz', 'fine_dining', 'Guth', 'Wälderstraße 10, 6923 Lauterach', '브레겐츠 옆 라우테라흐의 미쉐린 1스타 레스토랑입니다.', 'One-Michelin-star restaurant in Lauterach, next to Bregenz.', { michelin: 'star1' }),
  // —— salzburg ——
  place('salzburg-fine_dining-1', 'salzburg', 'fine_dining', 'Esszimmer', 'Müllner Hauptstraße 33, 5020 Salzburg', '미쉐린 1스타 레스토랑.', 'One-Michelin-star restaurant.', { michelin: 'star1' }),
  place('salzburg-fine_dining-2', 'salzburg', 'fine_dining', 'St. Peter Stiftskulinarium', 'Sankt-Peter-Bezirk 1/4, 5020 Salzburg', '803년 문헌에 처음 등장하는 유럽에서 가장 오래된 레스토랑, 잘츠부르거 노케를로 유명.', 'Europe\'s oldest restaurant, first documented in 803, famous for its Salzburger Nockerl.'),
  place('salzburg-fine_dining-3', 'salzburg', 'fine_dining', 'Ikarus', 'Wilhelm-Spazier-Straße 7A, Hangar-7, 5020 Salzburg', '매달 세계적인 셰프가 바뀌는 미슐랭 2스타 레스토랑, 항가-7에 위치.', 'Two-Michelin-star restaurant in Hangar-7 with a rotating monthly guest chef.', { michelin: 'star2' }),
  place('salzburg-fine_dining-4', 'salzburg', 'fine_dining', 'Zum Eulenspiegel', 'Hagenauerplatz 2, 5020 Salzburg', '모차르트 생가 맞은편, 미로 같은 옛 가옥의 전통 오스트리아 레스토랑.', 'Traditional Austrian restaurant in a warren-like old house opposite Mozart\'s birthplace.', { image: '/places/salzburg-fine_dining-4.jpg' }),
  place('salzburg-bakery-1', 'salzburg', 'bakery', 'The Bakery by Didi Maier', 'Europastraße 1 (Europark), 5020 Salzburg', '유로파크 쇼핑센터 안의 1950년대풍 베이커리 카페.', '1950s-style bakery-café inside the Europark shopping centre.'),
  place('salzburg-bakery-2', 'salzburg', 'bakery', 'Café-Konditorei Fürst', 'Brodgasse 13, 5020 Salzburg', '1884년부터 이어온 구시가 제과점. 오리지널 모차르트쿠겔을 지금도 매일 손으로 만듭니다.', 'Old Town pastry shop since 1884, still hand-making the original Mozartkugel daily.'),
  place('salzburg-cafe-1', 'salzburg', 'cafe', 'Café Tomaselli', 'Alter Markt 9, 5020 Salzburg', '알터 마르크트의 오래된 커피하우스. 예약을 받지 않습니다.', 'Historic coffee house on the Alter Markt; no reservations.', { image: '/places/salzburg-cafe-1.jpg' }),
  place('salzburg-cafe-2', 'salzburg', 'cafe', 'Café Bazar', 'Schwarzstraße 3, 5020 Salzburg', '1882년부터 카페가 있던 잘차흐 강변 건물의 커피하우스. 아침 식사를 종일 냅니다.', 'Riverside coffee house in a building home to a café since 1882; breakfast all day.', { image: '/places/salzburg-cafe-2.jpg' }),
  place('salzburg-cafe-3', 'salzburg', 'cafe', 'Kaffee-Alchemie', 'Rudolfskai 38, 5020 Salzburg', '잘츠부르크 스페셜티 커피 씬을 대표하는 로스터리 카페.', 'Roastery café at the forefront of Salzburg\'s specialty coffee scene.'),
  place('salzburg-cafe-4', 'salzburg', 'cafe', '220 Grad', 'Wiener-Philharmoniker-Gasse 9, 5020 Salzburg', '축제극장 인근의 자가 로스팅 카페.', 'House-roasting café near the Festspielhaus.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=220%20Grad%20Wiener-Philharmoniker-Gasse%209%2C%205020%20Salzburg&query_place_id=ChIJo2i5TmiRdkcR5uHkIdNU-tM' }),

  // —— innsbruck ——
  place('innsbruck-fine_dining-1', 'innsbruck', 'fine_dining', 'Ottoburg', 'Herzog-Friedrich-Straße 1, 6020 Innsbruck', '구시가 옛 탑 건물 여러 층에 자리한 티롤 요리 식당. 인 강과 황금지붕이 보입니다.', 'Tyrolean restaurant over several floors of an old tower, with views of the Inn and the Golden Roof.', { image: '/places/innsbruck-fine_dining-1.jpg' }),
  place('innsbruck-fine_dining-2', 'innsbruck', 'fine_dining', 'Die Wilderin', 'Seilergasse 5, 6020 Innsbruck', '제철 티롤 재료로 매일 바뀌는 메뉴를 내는 구시가 식당. 통째로 들여온 고기를 직접 손질합니다. 예약을 권합니다.', 'Old Town restaurant with a daily menu from seasonal Tyrolean produce, butchering whole animals in-house; booking recommended.'),
  place('innsbruck-fine_dining-3', 'innsbruck', 'fine_dining', 'Lichtblick', 'Maria-Theresien-Straße 18 (Rathausgalerien, 7th floor), 6020 Innsbruck', '라트하우스갈레리엔 7층의 레스토랑. 낮에는 카페, 저녁에는 코스 요리이고 지붕과 알프스가 보입니다.', 'Seventh-floor restaurant in the Rathausgalerien—café by day, set menus by night—with views over rooftops and the Alps.'),
  place('innsbruck-bakery-2', 'innsbruck', 'bakery', 'Café-Konditorei Munding', 'Kiebachgasse 16, 6020 Innsbruck', '1803년부터 이어온 티롤에서 가장 오래된 제과점.', 'Tyrol\'s oldest patisserie, in business since 1803.'),
  place('innsbruck-bakery-3', 'innsbruck', 'bakery', 'Strudel-Café Kröll', 'Hofgasse 6, 6020 Innsbruck', '황금지붕 인근 골목의 슈트루델 전문 카페.', 'Strudel specialist in an alley near the Golden Roof.', { image: '/places/innsbruck-bakery-3.jpg' }),
  place('innsbruck-cafe-1', 'innsbruck', 'cafe', 'Café Katzung', 'Herzog-Friedrich-Straße 16, 6020 Innsbruck, Austria', '늦은 고딕 양식 카충하우스 건물의 구시가 카페.', 'Old Town café in the late-Gothic Katzunghaus.'),
  place('innsbruck-cafe-2', 'innsbruck', 'cafe', 'Café Central', 'Gilmstraße 5, 6020 Innsbruck', '1884년부터 이어온 빈 스타일 커피하우스. 신문이 많고 일요일·공휴일에 쉽니다.', 'Viennese-style coffee house since 1884, with plenty of newspapers; closed Sundays and holidays.', { image: '/places/innsbruck-cafe-2.jpg', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Caf%C3%A9%20Central%20Gilmstra%C3%9Fe%205%2C%206020%20Innsbruck&query_place_id=ChIJ5Tl8lfxrnUcRl5chm6TY6KI' }),

  // —— graz ——
  place('graz-fine_dining-1', 'graz', 'fine_dining', 'Artis', 'Schmiedgasse 20, 8010 Graz', '미쉐린 가이드 등재 레스토랑.', 'Michelin Guide-listed restaurant.', { michelin: 'star1' }),
  place('graz-fine_dining-2', 'graz', 'fine_dining', 'Der Steirer', 'Belgiergasse 1, 8020 Graz', '구시가 인근의 트렌디한 슈타이어마르크 요리 비스트로 겸 레스토랑.', 'Trendy Styrian bistro-restaurant near the Old Town.', { image: '/places/graz-fine_dining-2.jpg' }),
  place('graz-fine_dining-3', 'graz', 'fine_dining', 'Landhauskeller', 'Schmiedgasse 9, 8010 Graz', '르네상스 안뜰에 자리한 역사적인 오스트리아 요리 레스토랑.', 'Historic Austrian restaurant set in a Renaissance courtyard.'),
  place('graz-fine_dining-4', 'graz', 'fine_dining', 'Aiola Upstairs', 'Schlossberg 2, 8010 Graz', '슐로스베르크 위의 레스토랑. 유리벽 너머로 그라츠 지붕이 내려다보이고 예약을 권합니다.', 'Restaurant on the Schlossberg with glass walls overlooking Graz’s rooftops; booking recommended.'),
  place('graz-bakery-1', 'graz', 'bakery', 'Bäckerei Sorger', 'Sporgasse 4, 8010 Graz', '슈타이어마르크의 빵집 체인. 구시가 슈포르가세의 본점은 역사적인 건물에 있습니다.', 'Styrian bakery chain; its Sporgasse flagship sits in a historic Old Town building.'),
  place('graz-bakery-2', 'graz', 'bakery', 'Hofbäckerei Edegger-Tax', 'Hofgasse 6, 8010 Graz', '1569년부터 이어온 그라츠에서 가장 오래된 빵집, 조각된 목재 파사드로 유명.', 'Graz\'s oldest bakery, since 1569, known for its carved wooden shopfront.', { image: '/places/graz-bakery-2.jpg' }),
  place('graz-bakery-3', 'graz', 'bakery', 'Konditorei Philipp', 'Krenngasse 38, 8010 Graz', '케이크·프랄린·아이스크림으로 알려진 그라츠의 제과점.', 'Graz pastry shop known for cakes, pralines and ice cream.'),
  place('graz-cafe-1', 'graz', 'cafe', 'Martin Auer', 'Hans-Sachs-Gasse 4, 8010 Graz (Kindercafé)', '그라츠에 지점이 많은 빵집 카페 체인. 투멜플라츠의 키즈 카페 지점은 아이와 가기 좋습니다.', 'Graz bakery-café chain with many branches; the Tummelplatz Kindercafé suits families.'),
  place('graz-cafe-2', 'graz', 'cafe', 'Tribeka', 'Grieskai 2, 8020 Graz', '현지인이 즐겨 찾는 그라츠의 대표 스페셜티 커피 카페.', 'One of Graz\'s go-to specialty coffee cafés, a local favourite.', { image: '/places/graz-cafe-2.jpg' }),
  place('graz-cafe-3', 'graz', 'cafe', 'Café Fotter', 'Attemsgasse 6, 8010 Graz', '1922년 문을 연 대학가의 오래된 카페. 장미 정원이 있습니다.', 'University-quarter café open since 1922, with a rose garden.', { image: '/places/graz-cafe-3.jpg' }),

  // —— hallstatt ——
  place('hallstatt-fine_dining-1', 'hallstatt', 'fine_dining', 'Bräugasthof Lobisser', 'Seestraße 120, 4830 Hallstatt', '15세기부터 이어온 호숫가 여관 식당. 5~10월에 호수 테라스를 엽니다.', 'Lakeside inn restaurant dating from the 15th century; the lake terrace opens May–October.', { image: '/places/hallstatt-fine_dining-1.jpg' }),

  place('hallstatt-bakery-1', 'hallstatt', 'bakery', 'Maislinger', 'Seestraße 156, 4830 Hallstatt, Austria', '호숫가의 빵집 겸 카페. 소금 광산 염수와 자체 사워도우로 매일 빵을 굽습니다.', 'Lakeside bakery-café baking daily with salt-mine brine and its own sourdough.'),
  place('hallstatt-cafe-1', 'hallstatt', 'cafe', 'Café Derbl', 'Marktplatz 61, 4830 Hallstatt', '마르크트 광장의 카페 겸 식당. 직접 만든 케이크와 지역 요리를 냅니다.', 'Café-restaurant on the market square serving homemade cakes and regional dishes.'),

  // —— durnstein ——
  place('durnstein-fine_dining-1', 'durnstein', 'fine_dining', 'Loibnerhof', 'Unterloiben 7, 3601 Dürnstein', '운터로이벤 마을의 바하우 향토 요리 식당. 미쉐린 가이드 선정.', 'Wachau country cooking in Unterloiben. In the MICHELIN Guide.'),
  place('durnstein-bakery-1', 'durnstein', 'bakery', 'Bäckerei Schmidl', 'Dürnstein 21, 3601 Dürnstein', '마을 중심 거리의 빵집. 바하우 전통 빵 라벨을 굽습니다.', 'Bakery on the main street, baking the Wachau’s traditional Laberl rolls.'),

  // —— bad-ischl ——
  place('bad-ischl-fine_dining-1', 'bad-ischl', 'fine_dining', 'Spoarherd Gastropub', 'Leitenbergerstraße 2, 4820 Bad Ischl', '시내의 가스트로펍.', 'Gastropub in the town.'),
  place('bad-ischl-bakery-1', 'bad-ischl', 'bakery', 'Konditorei Zauner', 'Pfarrgasse 7, 4820 Bad Ischl', '1832년에 문을 연 제과점. 츠아우너슈톨렌이 대표 과자입니다.', 'Confectioner founded in 1832, known for its Zaunerstollen.'),
  place('bad-ischl-cafe-1', 'bad-ischl', 'cafe', 'Rührwerk Bad Ischl', 'Kaiser-Franz-Josef-Straße 3-5, 4820 Bad Ischl', '시내 중심의 카페.', 'Café in the town centre.'),
  place('bad-ischl-cafe-2', 'bad-ischl', 'cafe', 'Café Bar Johann', 'Schröpferplatz 2, 4820 Bad Ischl', '슈뢰퍼 광장의 카페.', 'Café on the Schröpferplatz.'),

  // —— werfen ——
  place('werfen-fine_dining-2', 'werfen', 'fine_dining', 'Stiege No1', 'Markt 10, 5450 Werfen', '마르크트 거리의 레스토랑.', 'Restaurant on the Markt.'),

  // —— zell-am-see ——
  place('zell-am-see-fine_dining-1', 'zell-am-see', 'fine_dining', 'Erlhof', 'Erlhofweg 11, 5700 Zell am See', '호수 동쪽 호텔의 잘츠부르크 향토 요리 식당. 미쉐린 가이드 선정.', 'Regional cooking at a hotel on the east shore of the lake. In the MICHELIN Guide.'),
  place('zell-am-see-fine_dining-2', 'zell-am-see', 'fine_dining', 'Seecamp Restaurant by Rudi Eder', 'Thumersbacher Straße 34, 5700 Zell am See', '호숫가 캠핑장의 오스트리아 요리 식당.', 'Austrian restaurant at the lakeside campsite.'),
  place('zell-am-see-bakery-1', 'zell-am-see', 'bakery', 'Bäckerei Unterberger', 'Postplatz 4, 5700 Zell am See', '시내 우체국 광장의 빵집.', 'Bakery on the Postplatz in the centre.'),
  place('zell-am-see-cafe-1', 'zell-am-see', 'cafe', 'Bella Bean Coffee Roastery', 'Schloßplatz 2a, 5700 Zell am See', '시내 중심의 스페셜티 커피 로스터리.', 'Speciality coffee roastery in the centre.'),

  // —— klagenfurt ——
  place('klagenfurt-fine_dining-1', 'klagenfurt', 'fine_dining', 'Gasthaus im Landhaushof', 'Landhaushof 1, 9020 Klagenfurt', '주 의사당 안뜰의 오스트리아 요리 식당.', 'Austrian restaurant in the courtyard of the Landhaus.'),
  place('klagenfurt-fine_dining-2', 'klagenfurt', 'fine_dining', 'Zum Heiligen Josef', 'Osterwitzgasse 7, 9020 Klagenfurt', '구시가의 오스트리아 요리 식당.', 'Austrian restaurant in the old town.'),
  place('klagenfurt-fine_dining-3', 'klagenfurt', 'fine_dining', 'Das Vogelhaus', 'Domgasse 22, 9020 Klagenfurt', '대성당 근처의 케른텐 향토 요리 식당. 미쉐린 가이드 선정.', 'Carinthian cooking near the cathedral. In the MICHELIN Guide.'),
  place('klagenfurt-bakery-1', 'klagenfurt', 'bakery', 'Fahrnberger Cafe Konditorei', 'St. Veiter Straße 144, 9020 Klagenfurt', '시내 북쪽의 제과점 겸 카페.', 'Pastry shop and café north of the centre.'),
  place('klagenfurt-cafe-1', 'klagenfurt', 'cafe', 'Phoenix Book Café', 'Alter Platz 24, 9020 Klagenfurt', '알터 플라츠의 책 카페.', 'Book café on the Alter Platz.'),
  place('klagenfurt-cafe-2', 'klagenfurt', 'cafe', 'Zero Gravity Specialty Coffee', 'Pernhartgasse 12, 9020 Klagenfurt', '구시가의 스페셜티 커피 카페.', 'Speciality coffee café in the old town.'),

  // —— linz: bakeries and cafés (2026-11-04) ——
  place('linz-bakery-1', 'linz', 'bakery', 'k.u.k. Hofbäckerei', 'Pfarrgasse 17, 4020 Linz', '구시가의 옛 궁정 빵집 겸 카페.', 'Old former court bakery and café in the old town.'),
  place('linz-cafe-1', 'linz', 'cafe', 'tiktak café', 'Landstraße 119, 4020 Linz', '란트슈트라세의 카페.', 'Café on the Landstraße.'),
  place('linz-cafe-2', 'linz', 'cafe', 'Teesalon Madame Wu', 'Altstadt 13, 4020 Linz', '구시가의 찻집.', 'Tea room in the old town.'),

  // —— kitzbuhel: bakeries and cafés (2026-11-04) ——
  place('kitzbuhel-bakery-1', 'kitzbuhel', 'bakery', 'KISINI Bäckerei Café-Bar', 'Kirchgasse 1, 6370 Kitzbühel', '구시가의 빵집 겸 카페.', 'Bakery-café in the old town.'),
  place('kitzbuhel-cafe-1', 'kitzbuhel', 'cafe', 'cafe ecKing', 'Schwarzseestraße 17, 6370 Kitzbühel', '슈바르츠제 거리의 카페.', 'Café on the Schwarzseestraße.'),
  place('kitzbuhel-cafe-2', 'kitzbuhel', 'cafe', 'Café Evi', 'Hornweg 5, 6370 Kitzbühel', '호른 길의 카페.', 'Café on the Hornweg.'),

  // —— bregenz: bakeries and cafés (2026-11-04) ——
  place('bregenz-bakery-1', 'bregenz', 'bakery', 'See Bäckerei', 'Mehrerauerstraße 28, 6900 Bregenz', '메레라우 거리의 빵집.', 'Bakery on the Mehrerauerstraße.'),
  place('bregenz-cafe-1', 'bregenz', 'cafe', 'La Cafè Bregenz', 'Kaiserstraße 2, 6900 Bregenz', '시내 중심 카이저 거리의 카페.', 'Café on the Kaiserstraße in the centre.'),
  place('bregenz-cafe-2', 'bregenz', 'cafe', 'Cafesito', 'Anton-Schneider-Straße 8, 6900 Bregenz', '시내 중심의 카페.', 'Café in the centre.'),

  // —— durnstein: restaurants, bakeries and cafés (2026-11-21) ——
  place('durnstein-fine_dining-2', 'durnstein', 'fine_dining', 'Schnitzer\'s seit 1988', 'Dürnstein 4, 3601 Dürnstein', '마을 중심 거리의 식당. 구글 지도 평점 4.6.', 'Restaurant on the village’s main street. Rated 4.6 on Google Maps.'),
  place('durnstein-fine_dining-3', 'durnstein', 'fine_dining', 'Fesslhütte', 'Dürnsteiner Waldhütten 23, 3601 Dürnstein', '마을 위 숲속의 오스트리아 요리 산장 식당. 구글 지도 평점 4.7.', 'Austrian forest-hut restaurant in the woods above the village. Rated 4.7 on Google Maps.'),
  place('durnstein-fine_dining-4', 'durnstein', 'fine_dining', 'Wachauerstube Loiben', 'Unterloiben 24, 3601 Dürnstein', '운터로이벤의 오스트리아 요리 식당. 구글 지도 평점 4.5.', 'Austrian restaurant in Unterloiben. Rated 4.5 on Google Maps.'),
  place('durnstein-cafe-1', 'durnstein', 'cafe', 'Schloss Greisslerei', 'Dürnstein 32, 3601 Dürnstein', '마을 중심의 식료품점 겸 카페. 구글 지도 평점 4.7.', 'Delicatessen and café in the village centre. Rated 4.7 on Google Maps.'),

  // —— st-wolfgang: restaurants, bakeries and cafés (2026-11-22) ——
  place('st-wolfgang-fine_dining-1', 'st-wolfgang', 'fine_dining', 'Paula', 'Markt 88, 5360 St. Wolfgang im Salzkammergut', '장크트볼프강의 미쉐린 1스타 레스토랑.', 'One-MICHELIN-star restaurant in St. Wolfgang.', { michelin: 'star1', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Paula%20Markt%2088%2C%205360%20St.%20Wolfgang%20im%20Salzkammergut&query_place_id=ChIJ6-vfv-exdkcRxmLeaNjoU-o' }),
  place('st-wolfgang-fine_dining-2', 'st-wolfgang', 'fine_dining', 'Poll\'s Kaiserterrasse', 'Markt 74, 5360 St. Wolfgang im Salzkammergut', '백마 여관 호텔 안의 레스토랑으로 미쉐린 가이드에 실려 있습니다.', 'Restaurant in the Weisses Rössl hotel, listed in the MICHELIN Guide.'),
  place('st-wolfgang-fine_dining-3', 'st-wolfgang', 'fine_dining', 'Genussschmied', 'Markt 30, 5360 St. Wolfgang im Salzkammergut', '마을 중심의 퓨전 레스토랑. 구글 지도 평점 4.6.', 'Fusion restaurant in the village centre. Rated 4.6 on Google Maps.'),
  place('st-wolfgang-fine_dining-4', 'st-wolfgang', 'fine_dining', 'Dorf-Alm zu St. Wolfgang', 'Markt 123, 5360 St. Wolfgang im Salzkammergut', '오스트리아 산장풍 식당. 구글 지도 평점 4.5.', 'Austrian alpine-hut-style restaurant. Rated 4.5 on Google Maps.'),
  place('st-wolfgang-fine_dining-5', 'st-wolfgang', 'fine_dining', 'PAUL der Wirt', 'Markt 54, 5360 St. Wolfgang im Salzkammergut', '마을 중심의 식당. 구글 지도 평점 4.5.', 'Restaurant in the village centre. Rated 4.5 on Google Maps.'),
  place('st-wolfgang-bakery-1', 'st-wolfgang', 'bakery', 'Café Konditorei Lebzelterei Wallner', 'Markt 29, 5360 St. Wolfgang im Salzkammergut', '교회 근처의 제과점 겸 카페로, 생강 과자 레프쿠헨을 굽습니다. 구글 지도 평점 4.4.', 'Patisserie-café near the church, baking gingerbread. Rated 4.4 on Google Maps.'),
  place('st-wolfgang-cafe-1', 'st-wolfgang', 'cafe', 'Kaffeewerkstatt', 'Markt 140, 5360 St. Wolfgang im Salzkammergut', '마을 중심의 카페. 구글 지도 평점 4.6.', 'Café in the village centre. Rated 4.6 on Google Maps.'),

  // —— melk: restaurants, bakeries and cafés (2026-11-22) ——
  place('melk-fine_dining-1', 'melk', 'fine_dining', 'Mahlzeit in Melk', 'Linzer Straße 7/1, 3390 Melk', '구시가의 식당. 구글 지도 평점 4.8.', 'Restaurant in the old town. Rated 4.8 on Google Maps.'),
  place('melk-fine_dining-2', 'melk', 'fine_dining', 'Restaurant zur Post Melk', 'Linzer Straße 1, 3390 Melk', '구시가의 오스트리아 식당. 구글 지도 평점 4.7.', 'Austrian restaurant in the old town. Rated 4.7 on Google Maps.'),
  place('melk-bakery-1', 'melk', 'bakery', 'Bäckerei Konditorei Mistlbacher', 'Hauptstraße 1, 3390 Melk', '구시가의 빵집 겸 제과점. 구글 지도 평점 4.3.', 'Bakery and patisserie in the old town. Rated 4.3 on Google Maps.'),
  place('melk-bakery-2', 'melk', 'bakery', 'Bäckerei Teufner', 'Abt-Karl-Straße 98, 3390 Melk', '멜크의 빵집. 구글 지도 평점 4.5.', 'Bakery in Melk. Rated 4.5 on Google Maps.'),
  place('melk-bakery-3', 'melk', 'bakery', 'Haubis Backstube & Café Melk', 'Löwenpark 1, 3390 Melk', '빵집 겸 카페. 구글 지도 평점 4.4.', 'Bakery-café. Rated 4.4 on Google Maps.'),
  place('melk-cafe-1', 'melk', 'cafe', 'Cafe Teufner', 'Wiener Straße 36, 3390 Melk', '구시가의 카페 겸 제과점. 구글 지도 평점 4.7.', 'Café and patisserie in the old town. Rated 4.7 on Google Maps.'),
  place('melk-cafe-2', 'melk', 'cafe', 'Corrado Cafe', 'Rathausplatz 9, 3390 Melk', '시청 광장의 카페. 구글 지도 평점 4.4.', 'Café on the town-hall square. Rated 4.4 on Google Maps.'),
  place('melk-cafe-3', 'melk', 'cafe', 'Stifts-Restaurant', 'Abt-Berthold-Dietmayr-Straße 3, 3390 Melk', '멜크 수도원 앞의 카페 겸 식당. 구글 지도 평점 4.3.', 'Café-restaurant by Melk Abbey. Rated 4.3 on Google Maps.'),

  // —— eisenstadt: restaurants, bakeries and cafés (2026-11-22) ——
  place('eisenstadt-fine_dining-1', 'eisenstadt', 'fine_dining', 'Taubenkobel', 'Hauptstraße 31, 7081 Schützen am Gebirge', '아이젠슈타트와 노이지들러 호수 사이 쉬첸 마을의 미쉐린 2스타 레스토랑.', 'Two-MICHELIN-star restaurant in Schützen am Gebirge, between Eisenstadt and Lake Neusiedl.', { michelin: 'star2' }),
  place('eisenstadt-fine_dining-2', 'eisenstadt', 'fine_dining', 'Gasthof OHR', 'Ruster Straße 51, 7000 Eisenstadt', '아이젠슈타트의 향토 요리 식당으로 미쉐린 가이드에 실려 있습니다.', 'Regional-cuisine inn in Eisenstadt, listed in the MICHELIN Guide.'),
  place('eisenstadt-fine_dining-3', 'eisenstadt', 'fine_dining', 'Kirchenwirt', 'Rathausplatz 18, 7071 Rust', '루스트 광장의 오스트리아 식당으로 미쉐린 가이드에 실려 있습니다.', 'Austrian restaurant on the square in Rust, listed in the MICHELIN Guide.'),
  place('eisenstadt-fine_dining-4', 'eisenstadt', 'fine_dining', 'Im Hofgassl', 'Rathausplatz 10, 7071 Rust', '루스트 광장의 향토 요리 식당으로 미쉐린 가이드에 실려 있습니다.', 'Regional-cuisine restaurant on the square in Rust, listed in the MICHELIN Guide.'),
  place('eisenstadt-fine_dining-5', 'eisenstadt', 'fine_dining', 'Gut Purbach', 'Hauptgasse 64, 7083 Purbach am Neusiedler See', '호숫가 와인 마을 푸르바흐의 레스토랑으로 미쉐린 가이드에 실려 있습니다.', 'Restaurant in the lakeside wine village of Purbach, listed in the MICHELIN Guide.'),
  place('eisenstadt-bakery-1', 'eisenstadt', 'bakery', 'Chez Paul', 'Colmarplatz 1, 7000 Eisenstadt', '빵과 식료품을 파는 비스트로. 구글 지도 평점 4.7.', 'Bistro selling bread and delicatessen. Rated 4.7 on Google Maps.'),
  place('eisenstadt-cafe-1', 'eisenstadt', 'cafe', 'Cafe Im Hof', 'Hauptstraße 26, 7000 Eisenstadt', '중심 거리 안뜰의 카페. 구글 지도 평점 4.8.', 'Courtyard café on the main street. Rated 4.8 on Google Maps.'),
  place('eisenstadt-cafe-2', 'eisenstadt', 'cafe', '2Beans Kaffeerösterei', 'Kleinhöfleiner Hauptstraße 8, 7000 Eisenstadt', '원두를 직접 볶는 카페. 구글 지도 평점 4.6.', 'Roastery café. Rated 4.6 on Google Maps.'),
  place('eisenstadt-cafe-3', 'eisenstadt', 'cafe', 'Café Central by Takitos', 'Hauptstraße 40, 7000 Eisenstadt', '중심 거리의 카페. 구글 지도 평점 4.4.', 'Café on the main street. Rated 4.4 on Google Maps.'),

  // —— alpbach: restaurants, bakeries and cafés (2026-11-22) ——
  place('alpbach-fine_dining-1', 'alpbach', 'fine_dining', 'Fuggerstube', 'Alpbach 166, 6236 Alpbach', '알프바흐의 레스토랑으로 미쉐린 가이드에 실려 있습니다.', 'Restaurant in Alpbach, listed in the MICHELIN Guide.'),
  place('alpbach-fine_dining-2', 'alpbach', 'fine_dining', 'Jausenstüberl Oberthaler', 'Alpbach 119, 6236 Alpbach', '알프바흐 골짜기의 작은 식당. 구글 지도 평점 4.9.', 'Small restaurant in the Alpbach valley. Rated 4.9 on Google Maps.'),
  place('alpbach-fine_dining-3', 'alpbach', 'fine_dining', 'Postalm', 'Alpbach 184/b, 6236 Alpbach', '마을 중심의 식당. 구글 지도 평점 4.3.', 'Restaurant in the village centre. Rated 4.3 on Google Maps.'),
  place('alpbach-cafe-1', 'alpbach', 'cafe', 'Bikerei 701', 'Alpbach 701, 6236 Alpbach', '마을의 카페. 구글 지도 평점 4.8.', 'Café in the village. Rated 4.8 on Google Maps.'),

  // —— 2026-12-07 Austria batch 1 new cities: MICHELIN Guide Austria (guide.michelin.com, read 2026-12-07) ——
  // —— rust ——
  place('rust-fine_dining-1', 'rust', 'fine_dining', 'Kirchenwirt', 'Rathausplatz 18, 7071 Rust', '구시가 시청 광장의 식당. 부르겐란트 향토 요리를 냅니다. 미쉐린 빕 구르망.', 'Restaurant on the town-hall square serving regional Burgenland cooking. MICHELIN Bib Gourmand.', { michelin: 'bib' }),
  place('rust-fine_dining-2', 'rust', 'fine_dining', 'Im Hofgassl', 'Rathausplatz 10, 7071 Rust', '시청 광장의 식당. 제철 향토 요리를 냅니다. 미쉐린 가이드 선정.', 'Restaurant on the town-hall square serving seasonal regional cooking. Listed in the MICHELIN Guide.'),
  // —— baden ——
  place('baden-fine_dining-1', 'baden', 'fine_dining', 'Le Rendez-Vous', 'Weilburgstraße 3, 2500 Baden', '프랑스 요리 레스토랑. 미쉐린 가이드 선정.', 'French restaurant. Listed in the MICHELIN Guide.'),
  // —— steyr ——
  place('steyr-fine_dining-1', 'steyr', 'fine_dining', 'Lukas Kapeller', 'Damberggasse 27, 4400 Steyr', '제철 재료로 현대 요리를 내는 레스토랑. 미쉐린 1스타.', 'Modern cooking with seasonal produce. One MICHELIN star.', { michelin: 'star1', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Lukas%20Kapeller%20Damberggasse%2027%2C%204400%20Steyr&query_place_id=ChIJSQmCNfbFc0cRpgPuyIO-aSk' }),
  // —— gmunden ——
  place('gmunden-fine_dining-1', 'gmunden', 'fine_dining', 'Zum Goldenen Hirschen – Hirschenstube', 'Linzer Straße 4, 4810 Gmunden', '전통 요리와 현대 요리를 함께 내는 식당. 미쉐린 가이드 선정.', 'Traditional and contemporary cooking. Listed in the MICHELIN Guide.'),
  // —— mondsee ——
  place('mondsee-fine_dining-1', 'mondsee', 'fine_dining', 'Lackner', 'Mondseestraße 1, 5310 Mondsee', '호숫가의 식당. 농장과 지역 재료로 요리합니다. 미쉐린 가이드 선정.', 'Lakeside restaurant cooking with farm and local produce. Listed in the MICHELIN Guide.'),
  // —— st-gilgen ——
  place('st-gilgen-fine_dining-1', 'st-gilgen', 'fine_dining', 'Atelier Fischer', 'Ischler Straße 16, 5340 St. Gilgen', '창의적인 현대 요리를 내는 레스토랑. 미쉐린 1스타.', 'Creative modern cooking. One MICHELIN star.', { michelin: 'star1' }),
  place('st-gilgen-fine_dining-2', 'st-gilgen', 'fine_dining', 'Batzenhäusl', 'Schmalnau 1, 5340 St. Gilgen', '프랑스·인터내셔널 요리를 내는 식당. 미쉐린 가이드 선정.', 'French and international cooking. Listed in the MICHELIN Guide.'),
  place('st-gilgen-fine_dining-3', 'st-gilgen', 'fine_dining', 'Luckys Restaurant Haus am Hang', 'Mondsee-Bundesstraße 10, 5340 St. Gilgen', '클래식·인터내셔널 요리를 내는 레스토랑. 미쉐린 가이드 선정.', 'Classic and international cooking. Listed in the MICHELIN Guide.'),
  // —— hall-in-tirol ——
  place('hall-in-tirol-fine_dining-1', 'hall-in-tirol', 'fine_dining', 'Schwarzer Adler', 'Eugenstraße 3, 6060 Hall in Tirol', '구시가 골목 옛 나무 천장 아래의 레스토랑. 제철 현대 요리 코스를 냅니다. 미쉐린 2스타.', 'Old-town restaurant under a fine old wooden ceiling, serving a seasonal modern set menu. Two MICHELIN stars.', { michelin: 'star2' }),
  place('hall-in-tirol-fine_dining-2', 'hall-in-tirol', 'fine_dining', 'Secco', 'Eugenstraße 3, 6060 Hall in Tirol', '슈바르처 아들러와 같은 건물의 비스트로. 아시아 풍미를 더한 향토 요리를 냅니다. 미쉐린 빕 구르망.', 'Bistro in the same building as Schwarzer Adler, serving regional cooking with Asian touches. MICHELIN Bib Gourmand.', { michelin: 'bib' }),
  // —— kufstein ——
  place('kufstein-fine_dining-1', 'kufstein', 'fine_dining', "MINUTE'S", 'Theatergasse 1, 6330 Kufstein', '이탈리아 요리 식당. 미쉐린 가이드 선정.', 'Italian restaurant. Listed in the MICHELIN Guide.'),
  // —— mayrhofen ——
  place('mayrhofen-fine_dining-1', 'mayrhofen', 'fine_dining', 'KLE', 'Dornaustraße 612, 6290 Mayrhofen', '부티크 호텔 안의 현대 요리 레스토랑. 미쉐린 가이드 선정.', 'Contemporary cooking in a boutique hotel. Listed in the MICHELIN Guide.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Restaurant%20Kle%20Mayrhofen' }),
  // —— lienz ——
  place('lienz-fine_dining-1', 'lienz', 'fine_dining', 'Ansitz 12', 'Schweizergasse 40, 9900 Lienz', '구시가 옛 저택의 레스토랑. 제철 재료로 오스트리아 요리를 냅니다. 미쉐린 1스타.', 'Restaurant in an old town mansion, serving seasonal Austrian cooking. One MICHELIN star.', { michelin: 'star1' }),
  // —— seefeld ——
  place('seefeld-fine_dining-1', 'seefeld', 'fine_dining', 'Zomm', 'Leutascher Straße 485, 6100 Seefeld in Tirol', '현대 요리와 클래식 요리를 함께 내는 레스토랑. 미쉐린 가이드 선정.', 'Contemporary and classic cooking. Listed in the MICHELIN Guide.'),
  // —— velden ——
  place('velden-fine_dining-1', 'velden', 'fine_dining', 'Im Garten', 'Europaplatz 1, 9220 Velden am Wörthersee', '호숫가 호텔 제호텔 후베르투스호프의 레스토랑. 농장 재료로 제철 요리를 냅니다. 미쉐린 가이드 선정.', 'Restaurant of the lakeside Seehotel Hubertushof, cooking seasonal farm produce. Listed in the MICHELIN Guide.'),
  place('velden-fine_dining-2', 'velden', 'fine_dining', 'Seespitz', 'Schlosspark 1, 9220 Velden am Wörthersee', '벨덴 성 옆 호숫가 레스토랑. 아시아와 서양 요리를 냅니다. 미쉐린 가이드 선정.', 'Lakeside restaurant by Velden Castle, serving Asian and Western dishes. Listed in the MICHELIN Guide.'),
  // —— feldkirch ——
  place('feldkirch-fine_dining-1', 'feldkirch', 'fine_dining', 'Gutwinski', 'Rosengasse 6, 6800 Feldkirch', '구시가 호텔의 레스토랑. 농장 재료로 인터내셔널 요리를 냅니다. 미쉐린 가이드 선정.', 'Old-town hotel restaurant cooking international dishes with farm produce. Listed in the MICHELIN Guide.'),
  // —— villach ——
  place('villach-fine_dining-1', 'villach', 'fine_dining', 'Aurea', 'Paracelsusgasse 6, 9500 Villach', '창의적인 현대 요리를 내는 레스토랑. 미쉐린 가이드 선정.', 'Creative modern cooking. Listed in the MICHELIN Guide.'),
  place('villach-fine_dining-2', 'villach', 'fine_dining', 'Frierss Feines Haus', 'Gewerbezeile 2b, 9500 Villach', '케른텐 햄·소시지 명가 프리어스의 레스토랑. 향토 요리에 다른 나라 풍미를 더합니다. 미쉐린 가이드 선정.', 'Restaurant of the Carinthian ham and sausage maker Frierss, adding outside flavours to regional cooking. Listed in the MICHELIN Guide.'),
  // —— mariazell ——
  place('mariazell-fine_dining-1', 'mariazell', 'fine_dining', 'Lurgbauer', 'Lurg 1, 8630 Mariazell', '시골 농가 식당. 제철 재료로 요리합니다. 미쉐린 가이드 선정.', 'Country farmhouse restaurant cooking with seasonal produce. Listed in the MICHELIN Guide.'),
]
