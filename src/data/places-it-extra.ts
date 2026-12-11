import { place } from './placeFactory'
import type { Place } from '../types'

export const placesITExtra: Place[] = [
  // —— rome ——
  place('rome-fine_dining-1', 'rome', 'fine_dining', 'La Pergola', 'Via Alberto Cadlolo 101, 00136 Rome, Italy', '로마 카발리에리 호텔 9층의 하인츠 베크 레스토랑. 로마의 유일한 미쉐린 3스타입니다.', 'Heinz Beck\'s restaurant on the ninth floor of the Rome Cavalieri, the city\'s only three-Michelin-star table.', { michelin: 'star3' }),
  place('rome-fine_dining-2', 'rome', 'fine_dining', 'Roscioli Salumeria', 'Via dei Giubbonari 21, 00186 Rome, Italy', '살루메리아·파스타.', 'Salumeria and pasta.', { image: '/places/rome-fine_dining-2.jpg' }),
  place('rome-fine_dining-3', 'rome', 'fine_dining', 'Armando al Pantheon', "Salita de' Crescenzi 31, 00186 Rome, Italy", '클래식 로마 트라토리아.', 'Classic Roman trattoria.'),
  place('rome-fine_dining-4', 'rome', 'fine_dining', 'Da Enzo al 29', 'Via dei Vascellari 29, 00153 Rome, Italy', '트라스테베레 트라토리아.', 'Trastevere trattoria.', { image: '/places/rome-fine_dining-4.jpg' }),
  place('rome-fine_dining-5', 'rome', 'fine_dining', 'Felice a Testaccio', 'Via Mastro Giorgio 29, 00153 Rome, Italy', '카르보나라·로컬 클래식.', 'Carbonara and local classics.'),
  place('rome-bakery-2', 'rome', 'bakery', 'Pasticceria Boccione', "Via del Portico d'Ottavia 1, 00186 Rome, Italy", '유대인 게토의 간판 없는 코셔 제과점. 사워체리·리코타 타르트와 피차 에브라이카로 유명하고 토요일은 쉽니다.', 'Sign-less kosher bakery in the Jewish Ghetto, famous for its sour-cherry and ricotta tart and pizza ebraica; closed Saturdays.', { image: '/places/rome-bakery-2.jpg' }),
  place('rome-bakery-3', 'rome', 'bakery', 'Antico Forno Roscioli', 'Via dei Chiavari 34, 00186 Roma', '캄포 데 피오리 근처의 3대째 이어온 빵집. 무게로 파는 피자 비앙카·로사가 유명합니다.', 'Third-generation bakery near Campo de’ Fiori, known for pizza bianca and rossa sold by weight.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Antico%20Forno%20Roscioli%20Roma' }),
  place('rome-bakery-4', 'rome', 'bakery', 'Regoli', 'Via dello Statuto 60, 00185 Roma', '피아차 비토리오 근처의 오래된 제과점. 생크림을 가득 채운 마리토초로 유명합니다.', 'Long-standing pastry shop near Piazza Vittorio, famous for cream-filled maritozzi.'),
  place('rome-bakery-5', 'rome', 'bakery', "Forno Campo de' Fiori", "Campo de' Fiori 22, 00186 Roma, Italy", '캄포 데 피오리 광장의 빵집. 피자 비앙카가 있습니다.', 'Bakery on Campo de’ Fiori with pizza bianca.'),
  place('rome-cafe-1', 'rome', 'cafe', 'Sant\'Eustachio Il Caffè', 'Piazza di Sant’Eustachio 82, 00186 Roma', '로마 에스프레소 클래식.', 'Classic Roman espresso.', { image: '/places/rome-cafe-1.jpg' }),
  place('rome-cafe-2', 'rome', 'cafe', 'Tazza d\'Oro', 'Via degli Orfani 84, 00186 Roma', '판테온 옆 커피 로스터리 바. 크림을 얹은 커피 그라니타가 유명하고 일요일에 쉽니다.', 'Coffee bar by the Pantheon, famous for coffee granita with cream; closed Sundays.', { image: '/places/rome-cafe-2.jpg' }),
  place('rome-cafe-3', 'rome', 'cafe', 'Sciascia Caffè', 'Via Fabio Massimo 80/A, 00192 Roma', '역사적 카페.', 'Historic café.'),
  place('rome-cafe-4', 'rome', 'cafe', 'Faro - Caffè Specialty', 'Via Piave 55, 00187 Rome, Italy', '스페셜티 커피.', 'Specialty coffee.'),
  place('rome-cafe-5', 'rome', 'cafe', 'Barnum Cafè', 'Via del Pellegrino 87, 00186 Roma, Italy', '캄포 데 피오리 근처의 스페셜티 커피숍.', 'Specialty coffee shop just off Campo de’ Fiori.'),
  place('rome-korean-1', 'rome', 'korean', 'Gainn', 'Via dei Mille 18, 00185 Roma', '테르미니역 근처의 한식당. 미쉐린 가이드에 실려 있고 2026년 1월 운영진이 바뀌었습니다.', 'Korean restaurant near Termini, listed in the MICHELIN Guide; under new management since January 2026.'),
  place('rome-korean-2', 'rome', 'korean', 'Galbi', 'Via Cremera 25, 00198 Roma, Italy', '숯불 직화로 굽는 정통 한국식 바비큐 레스토랑', 'Authentic Korean BBQ restaurant grilling over oak coals'),
  place('rome-korean-3', 'rome', 'korean', 'StarBaps', 'Via di Santa Maria Maggiore 116, 00184 Roma, Italy', '비빔밥·불고기 등 정통 한식을 선보이는 로마의 한식당', 'Rome Korean restaurant serving traditional dishes like bibimbap and bulgogi'),
  place('rome-korean-4', 'rome', 'korean', 'Seoul Restaurant', 'Via Filippo Turati 49, 00185 Roma, Italy', '테르미니역 인근의 정통 한식당', 'Authentic Korean restaurant near Rome\'s Termini station'),
  place('rome-korean-5', 'rome', 'korean', 'Ristorante Midam', 'Via Filippo Turati 54-56, 00185 Roma, Italy', '가정식 백반을 내는 로마의 한식당.', 'Rome Korean restaurant serving home-style set meals.'),

  // —— milan ——
  place('milan-fine_dining-1', 'milan', 'fine_dining', 'Ratanà', 'Via Gaetano de Castillia 28, 20124 Milano', '옛 철도 건물을 고친 레스토랑. 밀라노·롬바르디아 요리를 현대적으로 내고 매일 엽니다. 미쉐린 가이드에 실려 있습니다.', 'Restaurant in a converted railway building serving modern Milanese and Lombard cooking, open daily; listed in the MICHELIN Guide.'),
  place('milan-korean-1', 'milan', 'korean', 'Ginmi', 'Via Giovanni Paisiello 7, 20131 Milano', '돌솥비빔밥을 내는 한식당.', 'Korean restaurant serving dolsot bibimbap.'),
  place('milan-korean-2', 'milan', 'korean', 'Seoul Ristorante Coreano', 'Corso Cristoforo Colombo 4, 20144 Milan, Italy', '밀라노의 한식당.', 'Korean restaurant in Milan.'),
  place('milan-bakery-1', 'milan', 'bakery', 'Marchesi 1824', 'Via Santa Maria alla Porta 11/a, 20123 Milano', '스포르체스코 성 근처, 1824년부터 이어진 밀라노의 제과점.', 'Milan pastry shop near Castello Sforzesco, operating since 1824.'),
  place('milan-bakery-2', 'milan', 'bakery', 'Pavé', 'Via Felice Casati 27, 20124 Milano', '크루아상을 다양하게 굽는 빵집.', 'Bakery with many kinds of croissants.'),
  place('milan-cafe-1', 'milan', 'cafe', 'Cova Montenapoleone', 'Via Montenapoleone 8, 20121 Milano', '몬테나폴레오네 거리의 케이크 가게 겸 카페.', 'Cake shop and café on Via Montenapoleone.'),
  place('milan-cafe-2', 'milan', 'cafe', 'Orsonero Coffee', 'Via Giuseppe Broggi 15, 20129 Milano, Italy', '밀라노의 커피숍.', 'Coffee shop in Milan.'),
  place('milan-cafe-3', 'milan', 'cafe', "Debbie's", 'Corso Garibaldi 22, 20121 Milano, Italy', '브레라 지구의 작은 카페. 구운 포카치아 샌드위치와 피스타치오 페이스트리, 커피로 인기가 많고 좌석이 적습니다.', 'Tiny Brera café known for toasted focaccia sandwiches, pistachio pastries and coffee; very few seats.'),
  place('milan-cafe-4', 'milan', 'cafe', 'Crazy Cat Café', 'Via Napo Torriani 5, 20124 Milano, Italy', '2015년 문을 연 밀라노 첫 고양이 카페. 구조된 고양이들이 사는 카페 겸 비스트로이고 한 번에 30명까지 들어갑니다.', 'Milan\'s first cat café (2015), a café-bistro home to rescued cats, with a 30-person limit.'),
  place('milan-cafe-5', 'milan', 'cafe', 'Caffè Napoli Giardino', 'Via Gaetano Giardino 1, 20123 Milano', '밀라노의 커피숍.', 'Coffee shop in Milan.'),

  // —— florence ——
  place('florence-fine_dining-1', 'florence', 'fine_dining', 'Enoteca Pinchiorri', 'Via Ghibellina 87, 50122 Firenze', '피렌체의 미쉐린 3스타 레스토랑. 화~토 저녁에 엽니다.', 'Three-Michelin-star restaurant in Florence; Tuesday to Saturday evenings.', { michelin: 'star3', image: '/places/florence-fine_dining-1.jpg' }),
  place('florence-fine_dining-2', 'florence', 'fine_dining', "All'Antico Vinaio", 'Via dei Neri 65r, 50122 Firenze, Italy', '피렌체의 파니니 가게. 줄이 길 때가 많습니다.', 'Florence panini shop; there is often a queue.', { image: '/places/florence-fine_dining-2.jpg' }),
  place('florence-fine_dining-3', 'florence', 'fine_dining', 'Trattoria Sostanza', 'Via del Porcellana 25/R, 50123 Firenze, Italy', '버터에 익힌 닭고기(폴로 알 부로)를 내는 피렌체의 오래된 트라토리아.', 'Long-established Florence trattoria serving pollo al burro.'),
  place('florence-fine_dining-4', 'florence', 'fine_dining', 'Trattoria Cammillo', 'Borgo San Jacopo 57/r, 50125 Firenze, Italy', '1945년부터 가족이 운영하는 트라토리아. 아티초크 튀김이 있습니다.', 'Family-run trattoria since 1945 serving fried artichokes.'),
  place('florence-fine_dining-5', 'florence', 'fine_dining', 'Trattoria Da Mario', 'Via Rosina 2, 50123 Firenze, Italy', '산 로렌초 시장 근처의 트라토리아.', 'Trattoria near the San Lorenzo market.'),
  place('florence-fine_dining-6', 'florence', 'fine_dining', "Trattoria dall'Oste", 'Via Luigi Alamanni 3/5r, 50123 Firenze, Italy', '산타 마리아 노벨라역 앞의 피렌체식 티본스테이크(비스테카 알라 피오렌티나) 전문 트라토리아. 토스카나 키아니나 소 같은 인증 소고기를 숙성해 숯불에 굽습니다. 피렌체에 지점이 여러 곳 있습니다.', 'Bistecca alla fiorentina specialist by Santa Maria Novella station, grilling aged, certified beef such as Tuscan Chianina over embers; several branches in Florence.', { image: '/places/florence-fine_dining-6.jpg', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Trattoria%20Dalloste%20SMN&query_place_id=ChIJCUaWOFpXKhMRpU5ZnsUqAgE' }),
  place('florence-korean-1', 'florence', 'korean', 'Goong', 'Borgo Ognissanti 68R, 50123 Firenze, Italy', '오니산티 지구의 정통 한식당', 'Authentic Korean restaurant in the Ognissanti district'),
  place('florence-korean-2', 'florence', 'korean', 'Gangnam', 'Via Guelfa 46, 50123 Firenze, Italy', '피렌체 중심가의 한국식 바비큐 식당.', 'Korean barbecue restaurant in central Florence.'),
  place('florence-korean-5', 'florence', 'korean', 'Hallasan', 'Via Guelfa 98R, 50129 Firenze', '피렌체 중심가에서 고베규를 취급하는 몇 안 되는 고급 한식 바비큐 레스토랑', 'Upscale Korean BBQ restaurant, one of the few in central Florence licensed to serve Kobe beef'),
  place('florence-bakery-1', 'florence', 'bakery', 'Pugi Forno', 'Piazza San Marco 9B, 50121 Firenze, Italy', '1925년부터 이어진 피렌체의 빵집.', 'Florence bakery operating since 1925.'),
  place('florence-bakery-2', 'florence', 'bakery', 'Dolci e Dolcezze', 'Piazza Cesare Beccaria 8/R, 50121 Firenze', '밀가루 없는 초콜릿 케이크가 있는 피렌체의 파티스리.', 'Florence pâtisserie with a flourless chocolate cake.'),
  place('florence-bakery-3', 'florence', 'bakery', 'Cantinetta dei Verrazzano', 'Via dei Tavolini 18 Rosso, 50122 Firenze, Italy', '빵집·와인 바·카페를 함께 하는 피렌체의 가게. 직접 구운 포카치아가 있습니다.', 'Florence bakery, wine bar and café with focaccia baked in-house.'),
  place('florence-bakery-4', 'florence', 'bakery', 'Pasticceria Buonamici', "Via dell'Orto 27R, 50124 Firenze, Italy", '산 프레디아노 지구의 파티스리. 브리오슈와 봄볼로니가 있습니다.', 'San Frediano pâtisserie with brioche and bomboloni.'),
  place('florence-bakery-5', 'florence', 'bakery', 'Forno Becagli', 'Borgo Ognissanti 92 Rosso, 50123 Firenze, Italy', '샌드위치를 파는 피렌체의 빵집. 줄이 길 때가 많습니다.', 'Florence bakery selling sandwiches; often a queue.'),
  place('florence-cafe-1', 'florence', 'cafe', 'Rivoire', 'Piazza della Signoria 5r, 50122 Firenze, Italy', '1872년부터 이어진 피렌체의 카페. 핫초콜릿이 있습니다.', 'Florence café operating since 1872, with hot chocolate.', { image: '/places/florence-cafe-1.jpg' }),
  place('florence-cafe-2', 'florence', 'cafe', 'Ditta Artigianale', 'Via dei Neri 30/32R, 50122 Firenze, Italy', '2013년 챔피언 바리스타가 설립한 피렌체 스페셜티 커피의 선구자', "Florence's specialty coffee pioneer, founded in 2013 by a champion barista"),
  place('florence-cafe-3', 'florence', 'cafe', 'Coffee Mantra', 'Borgo La Croce 71r, 50121 Firenze, Italy', '산타 크로체 지구 보르고 라 크로체의 스페셜티 커피숍. 싱글 오리진 필터·에스프레소와 식물성 우유 음료를 냅니다.', 'Speciality coffee bar on Borgo La Croce in Santa Croce, serving single-origin filter and espresso with any plant milk.'),
  place('florence-cafe-4', 'florence', 'cafe', 'Melaleuca', 'Lungarno delle Grazie 18, 50122 Firenze, Italy', '아르노 강변에 위치한 호주인 운영 베이커리 겸 카페', 'Australian-run bakery and café overlooking the Arno river'),

  // —— venice ——
  place('venice-fine_dining-1', 'venice', 'fine_dining', 'Antiche Carampane', 'Rio Terà de le Carampane 1911, 30125 Venezia', '1983년부터 가족이 운영하는 산폴로의 해산물 트라토리아. 화~토요일만 열고 예약을 권합니다.', 'Family-run San Polo seafood trattoria since 1983; open Tuesday to Saturday, booking advised.'),
  place('venice-fine_dining-2', 'venice', 'fine_dining', "All'Arco", 'San Polo 436, 30125 Venezia', '리알토 시장 근처의 서서 먹는 치케티 바. 바칼라 만테카토가 유명하고 오후 일찍 닫습니다.', 'Standing-only cicchetti bar near the Rialto market, famous for baccalà mantecato; closes early afternoon.'),
  place('venice-fine_dining-3', 'venice', 'fine_dining', 'Cantina Do Mori', 'Sestiere San Polo 429, 30125 Venezia', '1462년부터 이어졌다고 알려진 베네치아의 바카로(선술집).', 'Venetian bacaro said to date back to 1462.'),
  place('venice-bakery-1', 'venice', 'bakery', 'Pasticceria Tonolo', 'Calle San Pantalon 3764, 30123 Venezia, Italy', '1953년부터 이어온 도르소두로의 제과점. 포카차가 대표 메뉴이고 월요일은 쉽니다.', 'Dorsoduro pastry shop open since 1953, famous for its focaccia; closed Mondays.'),
  place('venice-bakery-2', 'venice', 'bakery', 'Pasticceria Toletta', 'Ponte de le Maravegie, Dorsoduro 1192, 30123 Venezia, Italy', '아카데미아 다리 근처 도르소두로의 동네 제과점. 크루아상과 포카차 베네치아나를 냅니다.', 'Neighbourhood pastry shop in Dorsoduro near the Accademia bridge, with croissants and focaccia veneziana.'),
  place('venice-bakery-3', 'venice', 'bakery', 'Pasticceria Rizzardini', 'Campiello dei Meloni 1415, 30125 Venezia, Italy', '1742년부터 영업해 온 베네치아에서 가장 오래된 제과점. 부솔라이 과자와 카니발 프리톨레로 유명합니다.', 'Venice\'s oldest working pastry shop, open since 1742, known for bussolai biscuits and Carnival fritole.'),
  place('venice-bakery-4', 'venice', 'bakery', 'Pasticceria Bonifacio', 'C. degli Albanesi 4237, 30122 Venezia, Italy', '1935년 문을 연 카스텔로의 작은 제과점. 미니 피자와 마말루키 튀김 과자로 알려졌습니다.', 'Small Castello pastry shop opened in 1935, known for its mini pizzas and mammalucchi fritters.'),
  place('venice-bakery-5', 'venice', 'bakery', 'Venice Bakery - Master Artisan', 'Calle de le Rasse 4537, 30122 Venezia, Italy', '산마르코 지역의 새 베이커리. 빵 굽는 모습을 보며 크루아상과 포카차 샌드위치를 먹을 수 있습니다.', 'Newer bakery in the San Marco area where you can watch the bakers; croissants and focaccia sandwiches.'),
  place('venice-cafe-1', 'venice', 'cafe', 'Rosa Salva', 'San Marco 950, Calle Fiubera, 30124 Venezia, Italy', '1870년대부터 이어온 베네치아의 제과점 겸 카페. 카푸치노와 케이크로 알려졌습니다.', 'Venetian pastry shop and café dating from the 1870s, known for its cappuccino and cakes.', { image: '/places/venice-cafe-1.jpg' }),
  place('venice-cafe-2', 'venice', 'cafe', 'Caffè Florian', 'P.za San Marco 57, 30124 Venezia, Italy', '1720년 문을 연 산마르코 광장의 카페.', 'Café on St Mark’s Square, opened in 1720.', { image: '/places/venice-cafe-2.jpg' }),
  place('venice-cafe-3', 'venice', 'cafe', 'Caffè del Doge', 'Rialto, Calle dei Cinque 609, 30125 Venezia, Italy', '리알토 다리 근처, 원래 로스팅하던 자리에 있는 커피 바. 싱글 오리진 에스프레소를 냅니다.', 'Coffee bar near the Rialto Bridge on its original roasting site, serving single-origin espresso.'),
  place('venice-cafe-4', 'venice', 'cafe', 'Torrefazione Cannaregio', 'Fondamenta dei Ormesini 2804, 30121 Venezia, Italy', '1930년부터 커피를 볶아 온 카나레조의 로스터리 바. 운하 옆 자리가 있습니다.', 'Cannaregio roastery bar roasting coffee since 1930, with seats by the canal.'),
  place('venice-cafe-5', 'venice', 'cafe', 'Dolce Vita Venezia', 'Sestiere Dorsoduro 3956A, 30123 Venezia, Italy', '도르소두로의 바 겸 카페. 아침 페이스트리부터 저녁 칵테일까지 내고 피스타치오 크루아상이 인기입니다.', 'Dorsoduro bar-café serving morning pastries through evening cocktails; the pistachio croissant is a favourite.'),
  place('venice-korean-1', 'venice', 'korean', 'Bada Korean Restaurant', 'Via Sertorio Orsato 3M, 30175 Venezia', '메스트레의 한식당. 해물파전과 김밥이 인기이고 주차장이 있습니다.', 'Korean restaurant in Mestre, popular for haemul pajeon and gimbap, with parking.'),
  place('venice-korean-2', 'venice', 'korean', 'Manna Korean Restaurant', 'Via Riccardo Zandonai 7, 30174 Venezia', '메스트레에서 한국인 가족이 운영하는 한식당. 만두·치킨·된장찌개를 내고 예약을 권합니다.', 'Family-run Korean restaurant in Mestre serving mandu, fried chicken and doenjang jjigae; booking advised.'),

  // —— naples ——
  place('naples-fine_dining-1', 'naples', 'fine_dining', 'Palazzo Petrucci', 'Via Posillipo 16 b/c, 80123 Napoli', '포실리포 해안의 미쉐린 가이드 레스토랑.', 'Michelin Guide restaurant on the Posillipo waterfront.'),
  place('naples-fine_dining-2', 'naples', 'fine_dining', 'La Notizia 53', 'Via Michelangelo da Caravaggio 53/55, 80126 Napoli', '나폴리 정통 피체리아.', 'Traditional Neapolitan pizzeria.'),
  place('naples-fine_dining-3', 'naples', 'fine_dining', '50 Kalò', 'Piazza Sannazaro 201, 80121 Napoli', '산나자로 광장의 피체리아. 미쉐린 가이드에 실려 있습니다.', 'Pizzeria on Piazza Sannazaro, listed in the MICHELIN Guide.', { image: '/places/naples-fine_dining-3.jpg' }),
  place('naples-bakery-1', 'naples', 'bakery', 'Scaturchio', 'Piazza San Domenico Maggiore 19, 80134 Napoli, Italy', '1910년부터 이어온 나폴리 구시가지의 유서 깊은 베이커리', 'Historic Naples bakery in the old town dating back to 1910'),
  place('naples-bakery-2', 'naples', 'bakery', 'Sfogliatelle Attanasio', 'Vico Ferrovia 1, 80142 Napoli, Italy', '나폴리 중앙역 근처의 스폴리아텔라 가게.', 'Sfogliatella shop near Naples central station.'),
  place('naples-bakery-3', 'naples', 'bakery', 'Moccia Panificio dal 1936', 'Via San Pasquale a Chiaia 21, 80121 Napoli', '1936년부터 이어온 나폴리의 제과점.', 'Naples bakery operating since 1936.'),
  place('naples-cafe-1', 'naples', 'cafe', 'Gran Caffè Gambrinus', 'Via Chiaia 1, 80132 Napoli, Italy', '1860년부터 이어진 나폴리의 문학 카페.', 'Naples literary café operating since 1860.'),
  place('naples-cafe-2', 'naples', 'cafe', 'Sansone Coffee Artisan Microroastery', 'C.so Vittorio Emanuele 610, 80128 Napoli, Italy', '30㎡ 크기의 작은 마이크로 로스터리 카페. 주인이 직접 볶은 원두로 에스프레소를 냅니다.', 'Tiny 30 m² micro-roastery café where the owner roasts the beans for the espresso in-house.'),
  place('naples-cafe-3', 'naples', 'cafe', "It's | caffè & bistrot", 'Via Monteoliveto 67, 80134 Napoli, Italy', '나폴리의 카페 겸 비스트로.', 'Café and bistro in Naples.'),
  place('naples-cafe-4', 'naples', 'cafe', 'Caffè Ciorfito', 'Via San Biagio Dei Librai 90/91, 80138 Napoli, Italy', '스파카나폴리 거리의 나폴리 에스프레소 바.', 'Espresso bar on the Spaccanapoli street in Naples.'),
  place('naples-cafe-5', 'naples', 'cafe', 'Centrale del Caffé', 'Via Benedetto Croce 16, 80134 Napoli, Italy', '나폴리의 에스프레소 바.', 'Espresso bar in Naples.'),

  // —— bologna ——
  place('bologna-fine_dining-1', 'bologna', 'fine_dining', 'All\'Osteria Bottega', 'Via Santa Caterina 51, 40123 Bologna', '에밀리아 요리 트라토리아. 미쉐린 가이드에 실려 있고 매일 자리가 차니 예약하세요. 화~토요일에 엽니다.', 'Trattoria serving Emilian cooking, listed in the MICHELIN Guide; fully booked daily, so reserve; open Tuesday to Saturday.'),
  place('bologna-fine_dining-2', 'bologna', 'fine_dining', 'Da Cesari', "Via de' Carbonesi 8, 40123 Bologna, Italy", '1955년부터 이어온 가족 운영 볼로냐 전통 레스토랑.', 'Family-run traditional Bolognese restaurant since 1955.'),
  place('bologna-fine_dining-3', 'bologna', 'fine_dining', "Osteria dell'Orsa", 'Via Mentana 1F, 40126 Bologna', '대학가의 캐주얼한 볼로냐 요리 오스테리아. 탈리아텔레가 있습니다.', 'Casual Bolognese osteria in the university district serving tagliatelle.'),
  place('bologna-bakery-2', 'bologna', 'bakery', 'Paolo Atti & Figli Panificio', 'Via Drapperie 6a, 40124 Bologna, Italy', '볼로냐의 역사적인 제과점, 시장 골목 드라페리에 거리에 위치.', 'Historic bakery in Bologna, on Via Drapperie in the old market district.'),
  place('bologna-bakery-3', 'bologna', 'bakery', 'Forno Brisa Galliera', 'Via Galliera 34d, 40121 Bologna, Italy', '빵과 스페셜티 커피를 함께 파는 볼로냐의 가게.', 'Bologna bakery and specialty coffee shop.'),
  place('bologna-bakery-5', 'bologna', 'bakery', "Il Forno di Un Chicco", "Via de' Falegnami 16a, 40124 Bologna, Italy", '볼로냐의 빵집.', 'Bakery in Bologna.'),
  place('bologna-cafe-1', 'bologna', 'cafe', 'Caffè Terzi', 'Via Guglielmo Oberdan 10/D, 40126 Bologna', '볼로냐의 스페셜티 커피숍.', 'Specialty coffee shop in Bologna.'),
  place('bologna-cafe-2', 'bologna', 'cafe', 'Aroma Specialty Coffees', 'Via Porta Nova 12/b, 40123 Bologna', '볼로냐의 스페셜티 커피숍.', 'Specialty coffee shop in Bologna.'),
  place('bologna-cafe-4', 'bologna', 'cafe', 'Mister Coffee Bistrò', 'Via Riva di Reno 65/M, 40121 Bologna, Italy', '볼로냐의 커피 비스트로.', 'Coffee bistro in Bologna.'),
  place('bologna-korean-1', 'bologna', 'korean', 'Soon - Ristorante Coreano', 'Viale Antonio Silvani 10/h, Bologna', '볼로냐 대로변의 정통 한식당, 비빔밥·불고기·떡볶이로 호평.', 'Authentic Korean restaurant on a main road in Bologna, praised for its bibimbap, bulgogi and tteokbokki.'),

  // —— verona ——
  place('verona-fine_dining-1', 'verona', 'fine_dining', 'Ristorante il Desco', 'Via Dietro San Sebastiano 7, 37121 Verona', '베로나의 미쉐린 1스타 레스토랑. 일·월요일은 쉽니다.', 'One-Michelin-star restaurant in Verona; closed Sundays and Mondays.', { michelin: 'star1' }),
  place('verona-fine_dining-2', 'verona', 'fine_dining', 'Osteria del Bugiardo', 'Corso Porta Borsari 17/A, 37121 Verona', '부글리오니 와이너리가 운영하는 오스테리아. 살루미·치즈 보드와 리파소 와인이 인기입니다.', 'Osteria run by the Buglioni winery, popular for salumi and cheese boards with a glass of Ripasso.'),
  place('verona-fine_dining-3', 'verona', 'fine_dining', 'Antica Bottega del Vino', 'Vicolo Scudo di Francia 3, 37121 Verona', '에르베 광장 근처의 역사적인 와인 레스토랑. 4,500종이 넘는 와인 리스트와 아마로네 리소토로 유명합니다.', 'Historic wine restaurant near Piazza Erbe, famous for a list of over 4,500 labels and Amarone risotto.', { image: '/places/verona-fine_dining-3.jpg' }),
  place('verona-bakery-1', 'verona', 'bakery', 'Elk Bakery', 'Via IV Novembre 1A, 37126 Verona, Italy', '홈메이드 브런치를 내는 베로나의 빵집 겸 카페.', 'Verona bakery café serving homemade brunch.'),
  place('verona-bakery-2', 'verona', 'bakery', 'Il Tiramisù di Giulietta', 'Via Cappello 21, 37121 Verona, Italy', '줄리엣의 집 옆 티라미수 전문점. 가게 안에서 발코니가 보입니다.', 'Tiramisu shop next to Juliet\'s House, with a view of the balcony from inside.'),
  place('verona-bakery-3', 'verona', 'bakery', 'Pasticceria Roma', 'Via Cesena 14, 37135 Verona, Italy', '전용 작업실에서 만든 글루텐 프리 디저트로 알려진 제과점. 수요일은 쉽니다.', 'Pastry shop known for gluten-free desserts made in a dedicated lab; closed Wednesdays.'),
  place('verona-bakery-4', 'verona', 'bakery', 'Pasticceria Flego', 'Corso Porta Borsari 9, 37121 Verona, Italy', '1947년 이곳에서 시작한 가족 제과점. 나달린과 바치 디 줄리에타로 알려졌습니다.', 'Family pastry shop that started here in 1947, known for nadalin and Baci di Giulietta.'),
  place('verona-bakery-5', 'verona', 'bakery', 'GLORIA Pasticceria', 'Via Albere 3, 37138 Verona, Italy', '포르타 팔리오 근처 기차역에서 가까운 제과점. 월요일은 쉽니다.', 'Pastry shop near Porta Palio, a few minutes from the train station; closed Mondays.'),
  place('verona-cafe-1', 'verona', 'cafe', 'Antica Pasticceria Piazza Isolo', 'Interrato dell\'Acqua Morta, Piazza Isolo, Verona, Italy', '도시에서 손꼽히는 코르네토를 내는 제과점. 아침과 브런치도 냅니다.', 'Pastry shop serving some of the city\'s best cornetti, with breakfast and brunch too.'),
  place('verona-cafe-2', 'verona', 'cafe', 'BASƎ - Verona by Garage Coffee Bros.', 'Vicolo San Silvestro 29, 37122 Verona, Italy', '가라주 커피 브로스가 직접 볶는 플래그십 스페셜티 커피숍. 아레나에서 걸어서 5분입니다.', 'Garage Coffee Bros\' flagship specialty coffee shop, roasting its own beans, five minutes\' walk from the Arena.'),
  place('verona-cafe-3', 'verona', 'cafe', 'Ammazza Caffé', 'Vicolo Volto Cittadella 12/A, 37122 Verona, Italy', '2022년 문을 연 스페셜티 커피 바. 직접 만든 토닉 워터로도 알려졌고 화요일은 쉽니다.', 'Specialty coffee bar opened in 2022, also known for its homemade tonic waters; closed Tuesdays.'),
  place('verona-cafe-4', 'verona', 'cafe', 'Bar at the Cathedral Cafe', 'Piazza Duomo 4, 37121 Verona, Italy', '대성당 바로 옆의 카페 겸 제과점. 포도덩굴 그늘이 드리운 안뜰 자리가 있습니다.', 'Café and pastry shop right beside the cathedral, with a vine-shaded courtyard.'),
  place('verona-cafe-5', 'verona', 'cafe', 'Caffè & Parole', 'Piazza Duomo 1A, 37121 Verona, Italy', '두오모 바로 옆, 책으로 꾸민 밝은 비스트로 카페. 매일 오전 8시~오후 6시.', 'Bright, book-lined bistro café right by the Duomo; open daily 8am to 6pm.'),

  // —— turin ——
  place('turin-fine_dining-1', 'turin', 'fine_dining', 'Al Gatto Nero', 'Corso Filippo Turati 14, 10128 Torino', '1920년대부터 바넬리 가족이 운영하는 레스토랑. 토스카나 풍미를 더한 피에몬테 요리를 내고 일요일은 쉽니다.', 'Restaurant run by the Vannelli family since the 1920s, serving Piedmontese food with Tuscan touches; closed Sundays.'),
  place('turin-fine_dining-2', 'turin', 'fine_dining', 'La Taverna dei Mercanti', 'Via Santa Chiara 13, 10122 Torino', '구시가의 오래된 트라토리아. 수제 파스타와 피에몬테 요리를 내고 일요일은 쉽니다.', 'Long-running trattoria in the old quarter serving homemade pasta and Piedmontese dishes; closed Sundays.'),
  place('turin-bakery-1', 'turin', 'bakery', 'Perino Vesco', 'Via Cavour 10, Torino, Italy', '안드레아 페리노의 사워도우 빵집. 이틀 발효한 파네토네로 유명합니다.', 'Andrea Perino\'s sourdough bakery, known for its two-day proved panettone.'),
  place('turin-bakery-2', 'turin', 'bakery', 'Piscitella', "Via dell'Arsenale 34, 10121 Torino, Italy", '2022년 문을 연 캄파니아식 제과점. 튀긴 크루아상으로 알려졌습니다.', 'Campanian-style pastry shop opened in 2022, known for its fried croissant.'),
  place('turin-bakery-3', 'turin', 'bakery', 'Pasticceria Venier', 'Via Monte di Pietà 22, 10121 Torino, Italy', '좌석이 거의 없는 작은 전통 제과점. 움베르티니와 자허 케이크로 알려졌습니다.', 'Tiny traditional pasticceria with barely any seats, known for its Umbertini and Sacher torte.'),
  place('turin-bakery-4', 'turin', 'bakery', 'Cabaret Pasticceria dal 1991', 'Via dei Mercanti 8b, 10122 Torino, Italy', '2024년 보르고 데이 메르칸티에 문을 연 전통 제과점. 유리벽 너머로 작업실이 보입니다.', 'Traditional pastry shop opened in 2024 in the Borgo dei Mercanti, with a glass wall onto the workshop.'),
  place('turin-cafe-1', 'turin', 'cafe', 'Roma già Talmone', 'Piazza Carlo Felice 36, 10123 Torino, Italy', '1936년 초콜릿 가게로 시작한 카페. 아침 식사로 유명합니다.', 'Café that began as a chocolate shop in 1936, popular for breakfast.', { image: '/places/turin-cafe-1.jpg' }),
  place('turin-cafe-2', 'turin', 'cafe', 'Caffé Al Bicerin', 'Piazza della Consolata 5, 10122 Torino, Italy', '비체린 음료가 탄생한 역사적인 카페. 수요일은 쉽니다.', 'Historic café where the bicerin drink was born; closed Wednesdays.', { image: '/places/turin-cafe-2.jpg' }),
  place('turin-cafe-3', 'turin', 'cafe', 'Baratti & Milano', 'P.za Castello 29, 10121 Torino, Italy', '1875년부터 갈레리아 수발피나에 자리한 역사적 카페 겸 초콜릿 가게. 월요일은 쉽니다.', 'Historic café and chocolatier in the Galleria Subalpina since 1875; closed Mondays.', { image: '/places/turin-cafe-3.jpg' }),
  place('turin-cafe-4', 'turin', 'cafe', 'Orso Laboratorio del Caffè', 'Via Claudio Luigi Berthollet 30h, 10125 Torino, Italy', '2014년 문을 연 산살바리오의 스페셜티 커피 바. V60·콜드브루를 냅니다.', 'Specialty coffee bar in San Salvario, open since 2014, serving V60 and cold brew.'),
  place('turin-cafe-5', 'turin', 'cafe', 'ARTIFACT - Specialty Coffee', 'Via della Misericordia 3c, 10122 Torino, Italy', '토리노의 스페셜티 커피숍.', 'Specialty coffee shop in Turin.'),
  place('turin-korean-1', 'turin', 'korean', 'Sonamu Korean Restaurant', 'Corso Peschiera 160, 10138 Torino', '2023년 문을 연 한식당. 비빔밥과 한국식 바비큐를 내고 수요일은 쉽니다.', 'Korean restaurant opened in 2023, serving bibimbap and Korean barbecue; closed Wednesdays.'),

  // —— amalfi ——
  place('amalfi-fine_dining-1', 'amalfi', 'fine_dining', 'Da Gemma', 'Via Fra Gerardo Sasso 11, 84011 Amalfi', '아말피의 역사적인 시푸드 레스토랑.', 'Historic seafood restaurant in Amalfi.'),
  place('amalfi-fine_dining-2', 'amalfi', 'fine_dining', 'La Caravella dal 1959', 'Via Matteo Camera 12, 84011 Amalfi', '1959년 문을 연 아말피의 미쉐린 1스타 레스토랑. 화요일은 쉽니다.', 'One-Michelin-star Amalfi restaurant, opened in 1959; closed Tuesdays.', { michelin: 'star1' }),
  place('amalfi-bakery-1', 'amalfi', 'bakery', 'Pasticceria Andrea Pansa', 'Piazza Duomo 40, 84011 Amalfi', '1830년부터 이어온 아말피의 역사적인 제과점, 두오모 광장 바로 옆에 위치', 'Historic Amalfi pastry shop since 1830, right next to the Duomo square'),
  place('amalfi-bakery-3', 'amalfi', 'bakery', 'Pasticceria Savoia', 'Via Matteo Camera 2, 84011 Amalfi, Italy', '아말피의 케이크 전문점.', 'Cake shop in Amalfi.'),
  place('amalfi-cafe-2', 'amalfi', 'cafe', 'Bar Della Valle', 'Via Cardinale Marino del Giudice 2, 84011 Amalfi, Italy', '아말피의 카페.', 'Café in Amalfi.'),
  place('amalfi-cafe-3', 'amalfi', 'cafe', 'Masaniello Art Café', 'Largo Cesareo Console 7, 84011 Amalfi, Italy', '아말피의 아트 카페.', 'Art-themed café in Amalfi.'),

  // —— siena ——
  place('siena-fine_dining-2', 'siena', 'fine_dining', 'Caffè Fiaschetteria Il Pulcino', 'Via dei Termini 91, 53100 Siena', '홈메이드 피치(시에나식 파스타)를 내는 점심 식당.', 'Lunch spot serving homemade pici pasta.'),
  place('siena-bakery-2', 'siena', 'bakery', "Pasticceria Nannini Conca D'Oro", 'Via Banchi di Sopra 24, 53100 Siena, Italy', '시에나의 제과점 난니니.', 'Nannini pastry shop in Siena.', { image: '/places/siena-bakery-2.jpg' }),
  place('siena-bakery-3', 'siena', 'bakery', 'Pasticceria Buti Siena', 'Viale Vittorio Emanuele II 53, 53100 Siena, Italy', '시에나의 케이크 전문점.', 'Cake shop in Siena.'),
  place('siena-bakery-4', 'siena', 'bakery', 'Bakery Il Magnifico', 'Via dei Pellegrini 27, 53100 Siena, Italy', '시에나의 베이커리.', 'Bakery in Siena.'),
  place('siena-bakery-5', 'siena', 'bakery', 'Pasticceria Corsini Siena', 'Via Armando Diaz 4, 53100 Siena', '시에나의 케이크 전문점.', 'Cake shop in Siena.'),
  place('siena-cafe-2', 'siena', 'cafe', 'Torrefazione Fiorella', 'Via di Città 13, 53100 Siena, Italy', '시에나의 에스프레소 바.', 'Espresso bar in Siena.'),

  // —— genoa ——
  place('genoa-fine_dining-2', 'genoa', 'fine_dining', 'Trattoria delle Grazie', 'Via delle Grazie 48, 16128 Genova', '제노바의 리구리아 요리 전문 트라토리아.', 'Trattoria in Genoa specializing in Ligurian cuisine.'),
  place('genoa-fine_dining-4', 'genoa', 'fine_dining', 'Da Leccarsi i Baffi', 'Piazza Cavour 91r, 16128 Genova, Italy', '제노바의 리구리아 요리 전문점.', 'Ligurian cuisine specialist in Genoa.'),
  place('genoa-fine_dining-5', 'genoa', 'fine_dining', 'Zeffirino Genova', 'Via XX Settembre 20, 16121 Genova, Italy', '제노바의 이탈리아 레스토랑.', 'Italian restaurant in Genoa.'),
  place('genoa-bakery-1', 'genoa', 'bakery', 'Antico Forno della Casana', 'Vico della Casana 17r, 16123 Genova', '포카치아를 굽는 제노바 구시가의 전통 빵집.', 'Traditional Genoa Old Town bakery baking focaccia.'),
  place('genoa-bakery-2', 'genoa', 'bakery', 'Focaccia e Dintorni', 'Via di Canneto il Curto 54, 16123 Genova', '제노바 소토리파 골목의 포카치아 가게.', 'Focaccia shop in Genoa’s Sottoripa arcades.'),
  place('genoa-cafe-1', 'genoa', 'cafe', 'Fratelli Klainguti', 'Piazza Soziglia 98, 16123 Genova', '1828년 스위스 출신 형제가 연 소찔리아 광장의 역사적인 바 겸 제과점. 복원을 거쳐 2025년에 다시 문을 열었습니다.', 'Historic bar and pastry shop on Piazza Soziglia, founded in 1828 by Swiss brothers and reopened after restoration in 2025.'),
  place('genoa-cafe-2', 'genoa', 'cafe', 'Caffè Fratelli Nadotti', 'Via della Maddalena 42r, 16124 Genova, Italy', '제노바의 에스프레소 바.', 'Espresso bar in Genoa.'),
  place('genoa-cafe-3', 'genoa', 'cafe', 'Caffetteria San Luca', 'Via San Luca 5r, 16123 Genova', '제노바의 커피숍.', 'Coffee shop in Genoa.'),
  place('genoa-cafe-4', 'genoa', 'cafe', 'Caffetteria Sangiorgio', 'Via Luccoli 87r, 16123 Genova', '제노바 루콜리 거리의 커피숍.', 'Coffee shop on Via Luccoli in Genoa.'),
  place('genoa-cafe-5', 'genoa', 'cafe', 'TAZZE PAZZE Specialty Coffee', 'Piazza Cinque Lampadi 69r, 16123 Genova', '구시가 한가운데 18㎡ 크기의 작은 스페셜티 커피숍. 직접 로스팅한 원두로 V60 핸드드립과 콜드브루를 냅니다.', 'Tiny 18 m² speciality coffee bar in the old town, roasting its own beans for V60 pour-overs and cold brew.'),

  // —— palermo ——
  place('palermo-fine_dining-1', 'palermo', 'fine_dining', 'Gagini Restaurant', 'Via dei Cassari 35, 90133 Palermo', '구시가의 현대 요리 레스토랑.', 'Modern-cuisine restaurant in the old town.'),
  place('palermo-fine_dining-2', 'palermo', 'fine_dining', "Nni Franco 'u Vastiddaru", 'Via Vittorio Emanuele 102, 90133 Palermo', '판 콘 라 밀차(비장 샌드위치)를 파는 팔레르모 길거리 음식 가게.', 'Palermo street-food shop selling pane con la milza (spleen sandwiches).'),

  place('palermo-bakery-1', 'palermo', 'bakery', 'Pasticceria Oscar 1965', 'Via Mariano Migliaccio 39, 90144 Palermo', '1965년부터 이어온 리베르타 지구의 제과점. 주문하면 바로 채워 주는 카놀리와 카사타·젤라토로 유명합니다.', 'Pastry shop in the Libertà district since 1965, known for cannoli filled to order, cassata and gelato.'),
  place('palermo-bakery-2', 'palermo', 'bakery', 'Pasticceria Cappello', 'Via Colonna Rotta 68, 90133 Palermo, Italy', '초콜릿·헤이즐넛 크림을 일곱 겹으로 쌓은 세테벨리 케이크로 유명한 팔레르모의 제과점.', 'Palermo pastry shop famous for its setteveli, a seven-layer chocolate and hazelnut cake.'),
  place('palermo-bakery-3', 'palermo', 'bakery', 'Cannoli & Co.', 'Via Maqueda 266, 90133 Palermo', '팔레르모의 카놀리 전문점.', 'Cannoli specialist in Palermo.'),
  place('palermo-bakery-4', 'palermo', 'bakery', 'I Segreti del Chiostro', 'P.za Bellini 33, 90133 Palermo, Italy', '산타 카테리나 수도원 안의 제과점. 수녀원에서 전해 온 옛 조리법으로 카놀리·카사타·과자를 만들고, 카놀리는 주문 즉시 채워 줍니다.', 'Pastry shop inside the Santa Caterina monastery, baking cannoli, cassata and biscuits from old convent recipes; cannoli are filled to order.'),
  place('palermo-cafe-1', 'palermo', 'cafe', 'Bakery Cafe', 'Via Giuseppe La Masa 3/a, 90144 Palermo', '팔레르모의 베이커리 카페', 'Bakery café in Palermo'),

  // —— como ——
  place('como-cafe-1', 'como', 'cafe', 'Caffè Lariano', 'Via Fratelli Cairoli 2, 22100 Como', '2026년 문을 연 팔라초 산 고타르도 호텔 1층의 올데이 비스트로 카페.', 'All-day bistro café on the ground floor of the Palazzo San Gottardo hotel, opened in 2026.'),
  place('como-bakery-2', 'como', 'bakery', 'Pasticceria Poletti', 'Strada provinciale 71 Vecchia Regina 34, 22012 Cernobbio, Italy', '브리오슈가 있는 체르노비오의 카페 겸 빵집.', 'Cernobbio café-bakery with brioche.'),

  // —— bergamo ——
  place('bergamo-fine_dining-1', 'bergamo', 'fine_dining', 'Da Mimmo', 'Via Bartolomeo Colleoni 17, 24129 Bergamo', '14세기 건물에 있는 윗마을(치타 알타)의 레스토랑(1956년부터).', 'Upper-town restaurant in a 14th-century building (since 1956).'),
  place('bergamo-bakery-1', 'bergamo', 'bakery', 'Pasticceria Cavour', 'Via Gombito 7, 24129 Bergamo', '폴렌타 에 오제이(베르가모 과자)를 파는 제과점.', 'Pastry shop selling polenta e osei, a Bergamo sweet.'),
  place('bergamo-bakery-2', 'bergamo', 'bakery', 'Il Fornaio', 'Via Bartolomeo Colleoni 3, 24129 Bergamo', '윗마을의 조각 피자·포카치아 빵집.', 'Upper-town bakery for pizza by the slice and focaccia.'),

  // —— stresa ——
  place('stresa-bakery-1', 'stresa', 'bakery', 'Pasticceria Marcolini', 'Via Vincenzo de Vit 14, 28838 Stresa', '1959년부터 마르게리티네 비스킷을 굽는 스트레사 제과점.', 'Stresa pastry shop baking Margheritine biscuits since 1959.'),
  place('stresa-fine_dining-1', 'stresa', 'fine_dining', 'Piccolo Lago', 'Via Filippo Turati 87, 28802 Mergozzo', '메르고초 호숫가의 마르코 사코 셰프 레스토랑(스트레사에서 차로 15분). 오래 미쉐린 2스타였으나 2025년판부터 별이 없고, 2027년판엔 실리지 않았습니다. 구글 지도 평점 4.6.', 'Chef Marco Sacco\'s lakeside restaurant at Mergozzo, 15 minutes\' drive from Stresa; long a two-Michelin-star address, it has held no stars since the 2025 guide and is not in the 2027 guide. Rated 4.6 on Google Maps.'),

  // —— sirmione ——
  place('sirmione-fine_dining-1', 'sirmione', 'fine_dining', 'La Rucola 2.0', 'Vicolo Strentelle 3, 25019 Sirmione', '스칼리제라 성 근처의 미쉐린 1스타 레스토랑. 일요일은 쉽니다.', 'One-Michelin-star restaurant near the Scaliger Castle; closed Sundays.', { michelin: 'star1' }),

  // —— padua ——
  place('padua-cafe-1', 'padua', 'cafe', 'Caffè Pedrocchi', 'Via VIII Febbraio 15, 35122 Padova', '\'문 없는 카페\'로 불린 1831년 개업 역사 카페.', 'Historic 1831 café, once called the \'café without doors\'.', { image: '/places/padua-cafe-1.jpg' }),
  place('padua-bakery-1', 'padua', 'bakery', 'Pasticceria Biasetto', 'Via Facciolati 12, 35126 Padova', '월드 페이스트리 챔피언 루이지 비아세토의 제과점.', 'Pastry shop of world pastry champion Luigi Biasetto.'),

  // —— trieste ——
  place('trieste-fine_dining-1', 'trieste', 'fine_dining', 'Buffet da Pepi', 'Via della Cassa di Risparmio 3, 34121 Trieste', '1897년 개업, 트리에스테식 삶은 고기 뷔페의 원조.', 'Since 1897, the original Trieste boiled-meat buffet.'),
  place('trieste-cafe-1', 'trieste', 'cafe', 'Caffè San Marco', 'Via Cesare Battisti 18, 34125 Trieste', '문인들이 모이던 1914년 개업 역사 카페 겸 서점.', 'Literary coffee house and bookshop opened in 1914.', { image: '/places/trieste-cafe-1.jpg' }),

  // —— bolzano ——
  place('bolzano-fine_dining-1', 'bolzano', 'fine_dining', 'Batzen Häusl', 'Via Andreas Hofer 30, 39100 Bolzano', '수제 맥주와 남티롤 향토 요리를 내는 전통 스투베.', 'Traditional stube with house beer and South Tyrolean dishes.'),
  place('bolzano-bakery-1', 'bolzano', 'bakery', 'Panificio Grandi', 'Via dei Bottai 18, 39100 Bolzano', '프레첼·슈트루델·양귀비씨 빵을 굽는 볼차노의 빵집.', 'Bolzano bakery with pretzels, strudel and poppy-seed pastries.'),
  place('bolzano-cafe-1', 'bolzano', 'cafe', 'Loacker Moccaria', 'Piazza Walther 11, 39100 Bolzano, Italy', '발터 광장의 로아커 웨이퍼 카페.', 'Loacker\'s wafer café on Piazza Walther.'),

  // —— cortina ——
  place('cortina-fine_dining-1', 'cortina', 'fine_dining', 'El Brite de Larieto', 'Passo Tre Croci, Località Larieto, 32043 Cortina d\'Ampezzo', '숲속 농장에서 운영하는 팜투테이블 알프스 레스토랑.', 'Farm-to-table alpine restaurant in a larch forest.'),
  place('cortina-bakery-1', 'cortina', 'bakery', 'Pasticceria Lovat', 'Corso Italia 65, 32043 Cortina d\'Ampezzo', '핫초콜릿과 미니 샌드위치가 있는 코르소 이탈리아의 제과점.', 'Corso Italia pastry shop with hot chocolate and mini sandwiches.'),
  place('cortina-bakery-2', 'cortina', 'bakery', 'Pasticceria Alverà', 'Piazza Pittori Fratelli Ghedina 14, 32043 Cortina d\'Ampezzo', '봄볼로니가 있는 오래된 빵집.', 'Long-established bakery with bomboloni.'),

  // —— portofino ——
  place('portofino-fine_dining-1', 'portofino', 'fine_dining', 'Ristorante Puny', 'Piazza Martiri dell\'Olivetta 5, 16034 Portofino', '항구 광장의 해산물 레스토랑.', 'Seafood restaurant on the harbour piazzetta.'),
  place('portofino-bakery-2', 'portofino', 'bakery', 'Panificio Canale', 'Via Roma 30, 16034 Portofino, Italy', '1911년 문을 연 포르토피노의 빵집. 양파·치즈 포카치아가 있습니다.', 'Portofino bakery open since 1911, with onion and cheese focaccia.'),

  // —— cinque-terre ——
  place('cinque-terre-fine_dining-1', 'cinque-terre', 'fine_dining', 'Ristorante Belforte', 'Via Guidoni 42, 19018 Vernazza', '베르나차 항구 옛 요새 위 바다 전망 레스토랑.', 'Sea-view restaurant built into Vernazza\'s old fortress.'),
  place('cinque-terre-cafe-1', 'cinque-terre', 'cafe', 'Nessun Dorma', 'Località Punta Bonfiglio, 19017 Manarola', '푼타 본필리오 절벽 위 테라스의 와인 바. 마나롤라 전경을 보며 브루스케타·치즈 플래터·칵테일을 즐기고, 비 오는 날과 겨울에는 쉽니다.', 'Cliff-top terrace wine bar at Punta Bonfiglio with views over Manarola, serving bruschetta, cheese boards and cocktails; closed in rain and in winter.'),
  place('cinque-terre-fine_dining-2', 'cinque-terre', 'fine_dining', 'Trattoria dal Billy', 'Via Aldo Rollandi 122, 19017 Manarola', '마나롤라 위 언덕의 바다 전망 트라토리아.', 'Hilltop trattoria above Manarola with sea views.'),
  place('cinque-terre-bakery-2', 'cinque-terre', 'bakery', 'Pizzeria & Focacceria La Cambusa', 'Via Renato Birolli 114, 19017 Manarola, Italy', '마나롤라 중심 골목의 조각 포카치아·피자 가게', 'Focaccia and pizza by the slice on Manarola’s main lane', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Pizzeria%20La%20Cambusa%20Manarola&query_place_id=ChIJJQD2SIP61BIR0WksrBL3aqE' }),

  // —— modena ——
  place('modena-fine_dining-1', 'modena', 'fine_dining', 'Osteria Francescana', 'Via Stella 22, 41121 Modena', '셰프 마시모 보투라의 미쉐린 3스타 레스토랑.', 'Three-Michelin-star restaurant of chef Massimo Bottura.', { michelin: 'star3', image: '/places/modena-fine_dining-1.jpg' }),
  place('modena-fine_dining-2', 'modena', 'fine_dining', 'Hosteria Giusti', 'Vicolo Squallore 46, 41121 Modena', '오래된 살루메리아 주스티 뒤편의 작은 식당. 모데나 전통 요리를 내고 일·월요일은 쉽니다. 미쉐린 가이드에 실려 있습니다.', 'Tiny dining room behind the historic Giusti salumeria serving traditional Modenese dishes; closed Sundays and Mondays; listed in the MICHELIN Guide.'),
  place('modena-fine_dining-3', 'modena', 'fine_dining', 'Trattoria Aldina', 'Via Albinelli 40, 41121 Modena', '가정식 모데나 요리를 내는 시장 옆 트라토리아.', 'Home-style Modenese trattoria by the market.'),
  place('modena-cafe-1', 'modena', 'cafe', 'Bar Schiavoni', 'Mercato Albinelli, Via Albinelli, 41121 Modena', '알비넬리 시장 안 뇨코 프리토 샌드위치 바.', 'Sandwich bar inside Mercato Albinelli serving gnocco fritto.'),

  // —— parma ——
  place('parma-fine_dining-1', 'parma', 'fine_dining', 'Trattoria del Tribunale', 'Vicolo Politi 5, 43121 Parma', '현지인이 즐겨 찾는 파르마 전통 요리 트라토리아.', 'Local-favorite trattoria for classic Parma dishes.'),
  place('parma-fine_dining-2', 'parma', 'fine_dining', 'Ristorante Gallo d\'Oro', 'Borgo della Salina 3, 43121 Parma', '토르타 프리타와 프로슈토 모둠을 내는 식당.', 'Restaurant serving torta fritta with prosciutto platters.'),

  // —— ravenna ——
  place('ravenna-fine_dining-1', 'ravenna', 'fine_dining', 'Ca\' de Ven', 'Via Corrado Ricci 24, 48121 Ravenna', '16세기 향신료 창고를 개조한 피아디나·와인 식당.', 'Piadina and wine in a 16th-century spice warehouse.'),
  place('ravenna-fine_dining-2', 'ravenna', 'fine_dining', 'Osteria dei Battibecchi', 'Via della Tesoreria Vecchia 16, 48121 Ravenna', '포폴로 광장 근처의 로마냐 향토 요리 식당.', 'Romagna cooking just off Piazza del Popolo.'),
  place('ravenna-fine_dining-3', 'ravenna', 'fine_dining', 'L\'Acciuga Osteria', 'Viale Francesco Baracca 74, 48121 Ravenna', '라벤나의 해산물 오스테리아.', 'Seafood osteria in Ravenna.'),

  // —— lucca ——
  place('lucca-fine_dining-1', 'lucca', 'fine_dining', 'Buca di Sant\'Antonio', 'Via della Cervia 3, 55100 Lucca', '1782년부터 이어진 루카의 오래된 레스토랑. 토스카나 전통 요리를 내고 일·월요일은 쉽니다. 미쉐린 가이드에 실려 있습니다.', 'One of Lucca’s oldest restaurants, dating from 1782, serving classic Tuscan dishes; closed Sundays and Mondays; listed in the MICHELIN Guide.'),
  place('lucca-bakery-1', 'lucca', 'bakery', 'Taddeucci', 'Piazza San Michele 34, 55100 Lucca', '1881년부터 루카 명물 부첼라토를 굽는 제과점.', 'Baking Lucca\'s buccellato since 1881.', { image: '/places/lucca-bakery-1.jpg' }),
  place('lucca-bakery-2', 'lucca', 'bakery', 'Pizzeria Da Felice', 'Via Buia 12, 55100 Lucca', '산 미켈레 성당 근처의 100년 된 가족 운영 피자 가게. 무게로 파는 조각 피자와 병아리콩 전병 체치나로 유명합니다.', 'Century-old family pizzeria near San Michele, selling pizza by weight and known for cecina chickpea flatbread.'),

  // —— montepulciano ——
  place('montepulciano-fine_dining-1', 'montepulciano', 'fine_dining', 'La Grotta', 'Via di San Biagio 15, 53045 Montepulciano', '산 비아조 성당 맞은편의 토스카나 레스토랑.', 'Tuscan restaurant facing the Tempio di San Biagio.'),
  place('montepulciano-fine_dining-2', 'montepulciano', 'fine_dining', 'Osteria Acquacheta', 'Via del Teatro 22, 53045 Montepulciano', '비스테카 알라 피오렌티나를 내는 작은 오스테리아.', 'Small osteria serving bistecca alla fiorentina.'),
  place('montepulciano-cafe-1', 'montepulciano', 'cafe', 'Caffè Poliziano', 'Via di Voltaia nel Corso 27, 53045 Montepulciano', '1868년 개업, 계곡 전망 테라스의 아르누보 카페.', 'Art Nouveau café from 1868 with a valley-view terrace.', { image: '/places/montepulciano-cafe-1.jpg' }),

  // —— assisi ——
  place('assisi-bakery-1', 'assisi', 'bakery', 'Pasticceria Sensi', 'Corso Giuseppe Mazzini 14, 06081 Assisi', '아시시 과자 로차타를 파는 제과점.', 'Pastry shop selling Assisi’s rocciata.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Bar%20Pasticceria%20Sensi%20Assisi&query_place_id=ChIJ04zb1WidLhMRKIbk9tmCzLk' }),

  // —— perugia ——
  place('perugia-cafe-1', 'perugia', 'cafe', 'Pasticceria Sandri', 'Corso Vannucci 32, 06121 Perugia', '1860년 개업, 프레스코 천장의 역사 카페 겸 제과점.', 'Historic café-pastry shop from 1860 with frescoed ceilings.', { image: '/places/perugia-cafe-1.jpg' }),
  place('perugia-fine_dining-1', 'perugia', 'fine_dining', 'Osteria a Priori', 'Via dei Priori 39, 06123 Perugia', '슬로푸드 원칙의 움브리아 향토 요리 오스테리아.', 'Slow Food-minded osteria serving Umbrian dishes.'),

  // —— orvieto ——
  place('orvieto-fine_dining-1', 'orvieto', 'fine_dining', 'Trattoria del Moro Aronne', 'Via San Leonardo 7, 05018 Orvieto', '수제 파스타의 가족 운영 오르비에토 트라토리아.', 'Family-run Orvieto trattoria with handmade pasta.'),
  place('orvieto-fine_dining-2', 'orvieto', 'fine_dining', 'I Sette Consoli', "Piazza Sant'Angelo 1/A, 05018 Orvieto, Italy", '대성당이 보이는 정원의 오르비에토 레스토랑.', 'Orvieto restaurant with a garden facing the cathedral.'),

  // —— capri ——
  place('capri-fine_dining-1', 'capri', 'fine_dining', 'Da Paolino', 'Via Palazzo a Mare 11, 80073 Capri', '레몬 나무 아래에서 카프리 요리를 내는 식당. 디저트 뷔페가 있습니다.', 'Restaurant serving Caprese food under lemon trees, with a dessert buffet.', { image: '/places/capri-fine_dining-1.jpg' }),
  place('capri-fine_dining-2', 'capri', 'fine_dining', 'Aurora', 'Via Fuorlovado 18, 80073 Capri', '얇은 피자와 카프레제를 내는 카프리의 식당.', 'Capri restaurant serving thin-crust pizza and caprese.'),
  place('capri-bakery-1', 'capri', 'bakery', 'Gelateria Buonocore', 'Via Vittorio Emanuele 35, 80073 Capri', '1950년부터 이어진 수제 와플콘 젤라테리아.', 'Family gelateria with fresh waffle cones since 1950.'),

  // —— sorrento ——
  place('sorrento-bakery-1', 'sorrento', 'bakery', 'Gelateria Primavera', 'Corso Italia 142, 80067 Sorrento', '코르소 이탈리아의 유명 젤라테리아. 40가지가 넘는 맛을 내고 벽에는 다녀간 유명인 사진이 가득합니다.', 'Well-known gelateria on Corso Italia with over 40 flavours and walls covered in photos of celebrity visitors.'),
  place('sorrento-fine_dining-1', 'sorrento', 'fine_dining', 'Trattoria Da Emilia', 'Via Marina Grande 62, 80067 Sorrento', '1947년부터 마리나 그란데 항구 앞에서 해산물을 내는 식당.', 'Seafood trattoria on the Marina Grande harbor since 1947.'),
  place('sorrento-cafe-1', 'sorrento', 'cafe', 'Bar Ercolano', 'Piazza Tasso, 80067 Sorrento, Italy', '타소 광장의 역사 깊은 카페.', 'Long-running café on Piazza Tasso.'),

  // —— pompeii ——
  place('pompeii-fine_dining-1', 'pompeii', 'fine_dining', 'President', 'Piazza Schettini 12/13, 80045 Pompei', '폼페이의 미쉐린 1스타 레스토랑. 월·화요일은 쉽니다.', 'One-Michelin-star restaurant in Pompei; closed Mondays and Tuesdays.', { michelin: 'star1' }),
  place('pompeii-bakery-1', 'pompeii', 'bakery', 'Pasticceria De Vivo', 'Via Roma 36, 80045 Pompei', '유적 입구 200m 거리, 1955년 개업 제과점 겸 젤라테리아.', '1955 pastry shop and gelateria 200 m from the ruins.'),

  // —— matera ——
  place('matera-fine_dining-1', 'matera', 'fine_dining', 'Baccanti', "Via Sant'Angelo 58/61, 75100 Matera, Italy", '사시 동굴 속 바실리카타 향토 요리 레스토랑.', 'Cave restaurant in the Sassi serving Lucanian cuisine.'),
  place('matera-fine_dining-2', 'matera', 'fine_dining', 'Vitantonio Lombardo', 'Via Madonna delle Virtù 13, 75100 Matera', '응회암 동굴 속 미쉐린 1스타 레스토랑.', 'Michelin one-star restaurant set in a tufa cave.', { michelin: 'star1' }),
  place('matera-fine_dining-3', 'matera', 'fine_dining', 'Osteria Pico', 'Via Fiorentini 42, 75100 Matera', '동굴 구조 속 남부 이탈리아 가정식 오스테리아.', 'Cave osteria serving southern Italian classics.'),

  // —— bari ——
  place('bari-bakery-1', 'bari', 'bakery', 'Panificio Fiore', 'Strada Palazzo di Città 38, 70122 Bari', '옛 성당 안 장작 화덕에서 포카치아 바레제를 굽는 100년 빵집.', 'Century-old bakery in a former church, famed for focaccia barese.'),
  place('bari-fine_dining-1', 'bari', 'fine_dining', 'La Uascezze', "Corte Sant'Agostino 2-4, 70121 Bari, Italy", '산 니콜라 성당 근처 오레키에테 등 바리 향토 요리.', 'Barese dishes like orecchiette near San Nicola.'),
  place('bari-fine_dining-2', 'bari', 'fine_dining', 'Mastro Ciccio', 'Corso Vittorio Emanuele II 15, 70122 Bari, Italy', '문어 파니노를 파는 풀리아 길거리 음식 가게.', 'Puglian street-food shop selling octopus panini.'),

  // —— alberobello ——
  place('alberobello-fine_dining-1', 'alberobello', 'fine_dining', 'Il Poeta Contadino', 'Via Indipendenza 21, 70011 Alberobello', '트룰리 마을의 오래된 레스토랑. 와인 스펙테이터 그랜드 어워드를 받은 방대한 와인 리스트가 있습니다.', 'Long-standing restaurant in the trulli town, with a vast wine list that holds a Wine Spectator Grand Award.'),

  // —— polignano-a-mare ——
  place('polignano-a-mare-cafe-1', 'polignano-a-mare', 'cafe', 'Il Super Mago del Gelo Mario Campanella', 'Piazza Giuseppe Garibaldi 22, 70044 Polignano a Mare', '1935년 개업, 카페 스페치알레와 젤라토의 원조.', 'Since 1935, home of the Caffè Speciale and gelato.'),

  // —— lecce ——
  place('lecce-bakery-1', 'lecce', 'bakery', 'Caffè Alvino', "Piazza Sant'Oronzo 30, 73100 Lecce, Italy", '원형극장 앞 광장의 파스티치오토 명가.', 'Pasticciotto institution on Piazza Sant\'Oronzo.'),
  place('lecce-bakery-2', 'lecce', 'bakery', 'Natale Pasticceria', 'Via Salvatore Trinchese 7, 73100 Lecce, Italy', '산토론초 광장 인근의 제과점 겸 젤라테리아.', 'Pastry shop and gelateria near Piazza Sant\'Oronzo.'),
  place('lecce-fine_dining-1', 'lecce', 'fine_dining', 'Alle Due Corti', 'Corte dei Giugni 1, 73100 Lecce', '치체리 에 트리아 등 살렌토 전통 요리 식당.', 'Traditional Salento cooking such as ciceri e tria.'),
  place('lecce-fine_dining-2', 'lecce', 'fine_dining', 'Doppiozero', 'Via Guglielmo Paladini 2, 73100 Lecce, Italy', '대성당 뒤 골목의 작은 비스트로.', 'Small bistro on a lane behind the cathedral.', { image: '/places/lecce-fine_dining-2.jpg' }),

  // —— tropea ——
  place('tropea-bakery-1', 'tropea', 'bakery', 'Gelateria Tonino', 'Corso Vittorio Emanuele 52, 89861 Tropea, Italy', '붉은 양파·은두야 같은 독특한 맛의 젤라토로 알려진 가게.', 'Gelateria known for unusual flavours such as red onion and nduja alongside the classics.'),
  place('tropea-fine_dining-1', 'tropea', 'fine_dining', 'Osteria del Pescatore', 'Via del Monte 7, 89861 Tropea, Italy', '트로페아 대성당 근처 구시가의 해산물 오스테리아. 황새치 요리가 대표적이고 양이 넉넉합니다.', 'Seafood osteria in the old town near the cathedral; swordfish is the speciality and portions are generous.'),

  // —— taormina ——
  place('taormina-cafe-1', 'taormina', 'cafe', 'Bam Bar', 'Via di Giovanni 45, 98039 Taormina', '타오르미나의 그라니타 가게.', 'Granita shop in Taormina.', { image: '/places/taormina-cafe-1.jpg' }),
  place('taormina-bakery-1', 'taormina', 'bakery', 'Pasticceria D\'Amore', 'Via Costantino Patricio 28, 98039 Taormina', '카놀리와 그라니타를 파는 수제 제과점.', 'Artisan pastry shop with cannoli and granita.'),

  // —— catania ——
  place('catania-bakery-1', 'catania', 'bakery', 'Pasticceria Savia', 'Via Etnea 302, 95131 Catania', '1897년 개업, 거대한 아란치니의 명가.', 'Since 1897, famed for giant arancini.'),
  place('catania-fine_dining-1', 'catania', 'fine_dining', 'Osteria Antica Marina', 'Via Pardo 29, 95121 Catania', '어시장 안 해산물 오스테리아.', 'Seafood osteria inside the fish market.'),

  // —— siracusa ——
  place('siracusa-fine_dining-1', 'siracusa', 'fine_dining', 'Caseificio Borderi', 'Via Emmanuele de Benedictis 6, 96100 Siracusa', '오르티자 시장의 큰 파니니 가게.', 'Ortigia market deli with big panini.', { image: '/places/siracusa-fine_dining-1.jpg' }),
  place('siracusa-fine_dining-2', 'siracusa', 'fine_dining', 'Ristorante Don Camillo', 'Via Maestranza 96, 96100 Siracusa', '시칠리아 고전 요리를 정교하게 내는 오르티자 레스토랑.', 'Ortigia restaurant with refined classic Sicilian dishes.'),
  place('siracusa-bakery-1', 'siracusa', 'bakery', 'Pasticceria Artale', 'Via Landolina 32, 96100 Siracusa', '카놀리·카사타·그라니타의 오르티자 제과점.', 'Ortigia pastry shop for cannoli, cassata and granita.'),

  // —— agrigento ——
  place('agrigento-fine_dining-1', 'agrigento', 'fine_dining', 'Osteria Expanificio', 'Piazza Sinatra 16, 92100 Agrigento', '피란델로 극장과 전망대 사이, 옛 빵집 건물의 시칠리아 향토 요리 식당. 속 채운 정어리·카포나타 등을 냅니다.', 'Sicilian trattoria in a former bakery between the Pirandello theatre and the belvedere, serving stuffed sardines, caponata and veal rolls.', { michelin: 'bib' }),
  place('agrigento-bakery-1', 'agrigento', 'bakery', 'Le Cuspidi', 'Piazza Cavour 19, 92100 Agrigento', '바다가 보이는 광장의 젤라테리아 겸 제과점. 피스타치오 젤라토와 카놀리가 인기이고 화요일은 쉽니다.', 'Gelateria and pastry shop on a raised square with sea views, known for pistachio gelato and cannoli; closed Tuesdays.'),

  // —— cefalu ——
  place('cefalu-fine_dining-1', 'cefalu', 'fine_dining', 'Ostaria del Duomo', 'Via Seminario 5, 90015 Cefalù', '대성당 광장 가장자리의 레스토랑.', 'Restaurant on the edge of the cathedral square.'),
  place('cefalu-bakery-2', 'cefalu', 'bakery', 'Pasticceria Cangelosi', 'Via Aldo Moro 13, 90015 Cefalù, Italy', '비녜와 미니 카놀리가 있는 제과점.', 'Pastry shop with bignè and mini cannoli.'),

  // —— cagliari ——
  place('cagliari-fine_dining-1', 'cagliari', 'fine_dining', 'Sa Domu Sarda', 'Via Sassari 51, 09124 Cagliari', '사르데냐 향토 고기 요리와 와인 레스토랑.', 'Traditional Sardinian meat dishes and wine.'),
  place('cagliari-bakery-1', 'cagliari', 'bakery', 'Pasticceria Piemontese', 'Via Enrico Lai 4, 09128 Cagliari', '크림 칸노치니를 파는 제과점.', 'Pastry shop selling cream cannoncini.'),

  // —— alghero ——
  place('alghero-fine_dining-1', 'alghero', 'fine_dining', 'Al Tuguri', 'Via Maiorca 113, 07041 Alghero', '1973년 개업, 24석의 사르데냐·카탈루냐 요리 식당.', '24-seat Sardinian-Catalan restaurant opened in 1973.'),
  place('alghero-fine_dining-2', 'alghero', 'fine_dining', 'Mabrouk', 'Via Santa Barbara 4, 07041 Alghero', '저녁에만 여는 코스형 생선 요리 전문점.', 'Evening-only fixed-menu fish restaurant.'),
  place('alghero-bakery-1', 'alghero', 'bakery', 'Bar Pasticceria Ciro', 'Via Sassari 35b, 07041 Alghero', '알게로 시내의 바 겸 제과점.', 'Bar and pastry shop in central Alghero.'),

  // —— mantua ——
  place('mantua-fine_dining-1', 'mantua', 'fine_dining', 'Antica Osteria Ai Ranari', 'Via Trieste 11, 46100 Mantova', '호박 토르텔리와 리소토 알라 필로타를 내는 소박한 오스테리아.', 'Simple osteria serving pumpkin tortelli and risotto alla pilota.'),
  place('mantua-fine_dining-2', 'mantua', 'fine_dining', 'Osteria Piazza Sordello 26', 'Piazza Sordello 26, 46100 Mantova', '두칼레 궁전 앞 광장에서 호박 토르텔리를 내는 식당.', 'Restaurant on the square facing Palazzo Ducale, serving tortelli di zucca.'),
  place('mantua-fine_dining-3', 'mantua', 'fine_dining', 'Osteria La Bottega', 'Via Filippo Corridoni 44, 46100 Mantova', '당나귀 스트라코토와 카푼세이 등 만토바 향토 요리를 내는 아늑한 오스테리아.', 'Cosy osteria serving Mantuan dishes such as stracotto d\'asino (braised donkey) and capunsei.'),

  // —— vicenza ——
  place('vicenza-fine_dining-2', 'vicenza', 'fine_dining', 'Trattoria Ponte delle Bele', "Contra' Ponte delle Bele 5, 36100 Vicenza, Italy", '포르타 카스텔로 근처의 오래된 트라토리아. 바칼라·비골리와 티롤 요리를 냅니다.', 'Long-standing trattoria near Porta Castello serving baccalà, bigoli and Tyrolean dishes.'),
  place('vicenza-fine_dining-4', 'vicenza', 'fine_dining', 'Giorgio & Chiara', "Strada di Ca' Balbi 377, 36100 Vicenza, Italy", '비첸차 외곽의 레스토랑. 폴렌타와 피자가 호평을 받고 월요일은 쉽니다.', 'Restaurant on the edge of Vicenza, praised for its polenta and pizzas; closed Mondays.'),

  // —— ferrara ——
  place('ferrara-fine_dining-1', 'ferrara', 'fine_dining', 'Hostaria Savonarola', 'Piazza Girolamo Savonarola 18, 44121 Ferrara', '에스텐세 성 바로 앞, 호박 카펠라치의 가정식 트라토리아.', 'Family-style trattoria by the castle, known for pumpkin cappellacci.'),
  place('ferrara-fine_dining-2', 'ferrara', 'fine_dining', 'Trattoria Da Noemi', 'Via Ragno 31, 44121 Ferrara, Italy', '페라라 전통 요리를 정갈하게 내는 트라토리아.', 'Refined take on traditional Ferrarese cooking.'),
  place('ferrara-fine_dining-3', 'ferrara', 'fine_dining', 'Osteria I Quattro Angeli', 'Piazza Castello 10, 44121 Ferrara', '에스텐세 성이 보이는 광장의 오스테리아.', 'Osteria on the square facing Castello Estense.'),
  place('ferrara-bakery-1', 'ferrara', 'bakery', 'Panificio Cappelli', 'Via Ripagrande 4/6, 44121 Ferrara, Italy', '페라라 빵 코피아를 굽는 빵집 겸 트라토리아.', 'Bakery-trattoria baking Ferrara’s coppia bread.'),

  // —— urbino ——
  place('urbino-fine_dining-1', 'urbino', 'fine_dining', 'Osteria Km 0', 'Via Francesco Puccinotti 21, 61029 Urbino, Italy', '대성당 앞, 크레샤 스폴리아타와 지역 식재료 요리.', 'Facing the cathedral; crescia sfogliata and local produce.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Osteria%20Km0%20Urbino' }),
  place('urbino-fine_dining-2', 'urbino', 'fine_dining', 'Ragno D\'Oro', 'Via Don Minzoni 2/4, 61029 Urbino', '성벽 밖 라파엘로 기념비 옆, 크레샤 스폴리아타 명소.', 'Just outside the walls by Raphael\'s monument; famed for crescia.'),
  place('urbino-fine_dining-4', 'urbino', 'fine_dining', 'Il Cortegiano', 'Via Francesco Puccinotti 13, 61029 Urbino, Italy', '15세기 저택에 자리한 바 겸 레스토랑. 대성당이 보이는 테라스가 있습니다.', 'Bar-restaurant in a 15th-century palazzo with a terrace facing the cathedral.'),

  // —— positano ——
  place('positano-fine_dining-1', 'positano', 'fine_dining', 'Da Vincenzo', 'Viale Pasitea 172/178, 84017 Positano', '절벽 위 가족 식당(1958년부터). 해산물 스칼라티엘리가 있습니다.', 'Cliffside family restaurant (since 1958) serving seafood scialatielli.'),
  place('positano-fine_dining-2', 'positano', 'fine_dining', 'Chez Black', 'Via del Brigantino 19, 84017 Positano', '1949년 개업, 스피아자 그란데 해변 바로 앞의 해산물 레스토랑.', 'Beachfront seafood institution on Spiaggia Grande since 1949.'),
  place('positano-bakery-1', 'positano', 'bakery', 'La Zagara', 'Via dei Mulini 10, 84017 Positano', '델리치아 알 리모네 같은 디저트를 파는 제과점.', 'Pastry shop with desserts such as delizia al limone.'),
  place('positano-bakery-2', 'positano', 'bakery', 'Collina Bakery', 'Via Cristoforo Colombo 1/3, 84017 Positano, Italy', '페이스트리·샌드위치·티라미수를 파는 합리적인 가격의 베이커리 카페.', 'Well-priced bakery café for pastries, sandwiches and tiramisu.'),

  // —— olbia ——
  place('olbia-fine_dining-3', 'olbia', 'fine_dining', 'La Briciola', 'Località Liscia di Vacca, 07021 Porto Cervo, Italy', '문어 요리를 내는 아늑한 식당.', 'Cosy restaurant serving octopus.'),

  // —— cala-gonone ——
  place('cala-gonone-fine_dining-1', 'cala-gonone', 'fine_dining', 'Il Nuovo Gabbiano', 'Piazza del Porto, 08022 Cala Gonone, Italy', '항구 광장의 해산물 레스토랑.', 'Seafood restaurant on the harbour square.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Ristorante%20Il%20Nuovo%20Gabbiano%20Cala%20Gonone&query_place_id=ChIJ4Ya9io_33hIRbZtcLk_hDIo' }),
  place('cala-gonone-fine_dining-3', 'cala-gonone', 'fine_dining', 'La Poltrona', 'Zona Centro Sportivo, 08022 Cala Gonone, Italy', '현지인이 즐겨 찾는 피자·레스토랑.', 'Local-favourite pizzeria-restaurant.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=La%20Poltrona%20Cala%20Gonone&query_place_id=ChIJ4Qj5yk_13hIRBW7T8U2DhA0' }),

  // —— pisa ——
  place('pisa-fine_dining-1', 'pisa', 'fine_dining', 'Erbaluigia', 'Via San Frediano 10/12, 56126 Pisa', '구시가의 컨템퍼러리 토스카나 요리 레스토랑. 미쉐린 가이드 선정.', 'Contemporary Tuscan cooking in the old town. In the MICHELIN Guide.'),
  place('pisa-fine_dining-2', 'pisa', 'fine_dining', 'Osteria I Santi', 'Via Santa Maria 71, 56126 Pisa', '사탑 가는 길의 이탈리아 요리 식당.', 'Italian restaurant on the street to the Leaning Tower.'),
  place('pisa-fine_dining-3', 'pisa', 'fine_dining', 'Il Peperoncino', 'Via Santa Maria 95, 56126 Pisa', '사탑 가는 길의 이탈리아 요리 식당.', 'Italian restaurant on the street to the Leaning Tower.'),
  place('pisa-bakery-1', 'pisa', 'bakery', 'Bombolove Pisa', 'Piazza Garibaldi 14, 56126 Pisa', '가리발디 광장의 봄볼로네(이탈리아 도넛) 가게.', 'Bomboloni (Italian doughnut) shop on the Piazza Garibaldi.'),
  place('pisa-cafe-1', 'pisa', 'cafe', 'Filter Coffee Lab', 'Via Santa Maria 30, 56126 Pisa', '스페셜티 커피 카페.', 'Speciality coffee café.'),
  place('pisa-cafe-2', 'pisa', 'cafe', 'Caffè Letterario Volta Pagina', 'Via San Martino 71, 56125 Pisa', '아르노강 남쪽의 책 카페.', 'Literary café south of the Arno.'),

  // —— san-gimignano ——
  place('san-gimignano-fine_dining-1', 'san-gimignano', 'fine_dining', 'Linfa', 'Piazza Sant\'Agostino 19/A, 53037 San Gimignano', '산타고스티노 광장의 창의 요리 레스토랑. 2027년판에서 새로 미쉐린 1스타를 받았습니다.', 'Creative cooking on the Piazza Sant’Agostino. New MICHELIN star in the 2027 guide.', { michelin: 'star1' }),
  place('san-gimignano-fine_dining-2', 'san-gimignano', 'fine_dining', 'San Martino 26', 'Via San Martino 26, 53037 San Gimignano', '성벽 안의 토스카나 요리 레스토랑. 미쉐린 가이드 선정.', 'Tuscan cooking inside the walls. In the MICHELIN Guide.'),
  place('san-gimignano-fine_dining-3', 'san-gimignano', 'fine_dining', 'Le Vecchie Mura', 'Via Piandornella 15, 53037 San Gimignano', '옛 성벽 아래 공간의 토스카나 요리 식당.', 'Tuscan restaurant in a space under the old walls.'),
  place('san-gimignano-bakery-1', 'san-gimignano', 'bakery', 'Forno Boboli', 'Via San Matteo 92, 53037 San Gimignano', '1909년부터 이어온 산 마테오 거리의 빵집.', 'Bakery on Via San Matteo, going since 1909.'),
  place('san-gimignano-bakery-2', 'san-gimignano', 'bakery', 'Pasticceria Il Criollo', 'Via dei Fossi 3A, 53037 San Gimignano', '성벽 밖의 제과점.', 'Pastry shop outside the walls.'),

  // —— ravenna: bakeries and cafés (2026-11-04) ——
  place('ravenna-bakery-1', 'ravenna', 'bakery', 'Pasticceria caffetteria 3 Sorelle', 'Via Armando Diaz 83, 48121 Ravenna', '디아츠 거리의 제과점 겸 카페.', 'Pastry shop and café on Via Diaz.'),
  place('ravenna-bakery-2', 'ravenna', 'bakery', 'Pasticceria Veneziana', 'Via Salara 15, 48121 Ravenna', '시내 중심의 제과점.', 'Pastry shop in the centre.'),
  place('ravenna-cafe-1', 'ravenna', 'cafe', 'Caffetteria Guidarello', 'Via Giuseppe Pasolini 21/A, 48121 Ravenna', '초콜릿 가게를 겸한 카페.', 'Café that is also a chocolate shop.'),
  place('ravenna-cafe-2', 'ravenna', 'cafe', 'Caffè Mazzini', 'Via Giuseppe Mazzini 17, 48121 Ravenna', '시내 중심의 카페.', 'Café in the centre.'),

  // —— orvieto: bakeries and cafés (2026-11-04) ——
  place('orvieto-bakery-1', 'orvieto', 'bakery', 'Dolceamaro', 'Corso Cavour 78, 05018 Orvieto', '구시가 카보우르 거리의 제과점.', 'Pastry shop on the Corso Cavour in the old town.'),
  place('orvieto-bakery-2', 'orvieto', 'bakery', 'La Dolceria', 'Piazza Olona 5, 05018 Orvieto', '구시가의 제과점.', 'Pastry shop in the old town.'),

  // —— matera: bakeries and cafés (2026-11-04) ——
  place('matera-bakery-1', 'matera', 'bakery', 'Panificio Paoluccio Perrone', 'Via del Corso 22, 75100 Matera', '시내 중심의 빵집.', 'Bakery in the centre.'),
  place('matera-bakery-2', 'matera', 'bakery', 'Panificio De Palo', 'Piazza degli Olmi 53-55, 75100 Matera', '시내의 빵집.', 'Bakery in the town.'),
  place('matera-cafe-1', 'matera', 'cafe', 'Caffetteria Di Simine', 'Via Vitantonio Conversi 1, 75100 Matera', '시내의 카페 바.', 'Café-bar in the town.'),
  place('matera-cafe-2', 'matera', 'cafe', 'Gahvè', 'Via San Biagio 32, 75100 Matera', '산 비아조 거리의 카페.', 'Café on Via San Biagio.'),

  // —— alberobello: bakeries and cafés (2026-11-04) ——
  place('alberobello-bakery-1', 'alberobello', 'bakery', 'La Lira Focacceria', 'Largo Martellotta 67, 70011 Alberobello', '트룰리 지구 아래의 포카치아 가게.', 'Focaccia shop below the trulli district.'),
  place('alberobello-cafe-1', 'alberobello', 'cafe', '88 Gradi Caffè & Gusto', 'Via Piave 12, 70011 Alberobello', '시내의 카페 바.', 'Café-bar in the town.'),

  // —— mantua: bakeries and cafés (2026-11-04) ——
  place('mantua-bakery-1', 'mantua', 'bakery', 'Pane al Pane', 'Via San Giorgio 18, 46100 Mantova', '두칼레 궁전 근처의 빵집.', 'Bakery near the Palazzo Ducale.'),
  place('mantua-bakery-2', 'mantua', 'bakery', 'La DolCeLia', 'Via Cesare Battisti 11, 46100 Mantova', '시내 중심의 디저트 가게.', 'Dessert shop in the centre.'),
  place('mantua-cafe-1', 'mantua', 'cafe', 'Elena Coffee Bar', 'Via XX Settembre 28, 46100 Mantova', '시내 중심의 에스프레소 바.', 'Espresso bar in the centre.'),

  // —— vicenza: bakeries and cafés (2026-11-04) ——
  place('vicenza-cafe-1', 'vicenza', 'cafe', 'Caffetteria Bar Pigafetta', 'Contrà Pescaria 12, 36100 Vicenza', '구시가의 카페.', 'Café in the old town.'),
  place('vicenza-cafe-2', 'vicenza', 'cafe', 'HOSEN Specialty Coffee & Bakery', 'Piazza Matteotti 35, 36100 Vicenza', '테아트로 올림피코 근처의 스페셜티 커피 카페 겸 빵집.', 'Speciality coffee and bakery near the Teatro Olimpico.'),

  // —— urbino: bakeries and cafés (2026-11-04) ——
  place('urbino-bakery-1', 'urbino', 'bakery', 'Cornetteria Peccati Di Gola', 'Via Giuseppe Mazzini 28, 61029 Urbino', '구시가의 코르네토(크루아상) 가게.', 'Cornetto (croissant) shop in the old town.'),
  place('urbino-cafe-1', 'urbino', 'cafe', 'Camera A Sud', 'Via Donato Bramante 14, 61029 Urbino', '구시가의 카페 바.', 'Café-bar in the old town.'),

  // —— olbia: bakeries and cafés (2026-11-04) ——
  place('olbia-bakery-1', 'olbia', 'bakery', 'Ammentos, I Dolci di Lauretta', 'Via Alessandro Nanni 2B, 07026 Olbia', '사르데냐 전통 과자 가게.', 'Shop for traditional Sardinian sweets.'),
  place('olbia-cafe-1', 'olbia', 'cafe', 'Cafè Gregorio', 'Corso Umberto, 07026 Olbia', '중심가의 카페.', 'Café on the main street.'),
  place('olbia-cafe-2', 'olbia', 'cafe', 'La Dolce Vita Café', 'Corso Vittorio Veneto 31, 07026 Olbia', '시내의 에스프레소 바.', 'Espresso bar in the town.'),

  // —— parma: bakeries and cafés (2026-11-04) ——
  place('parma-bakery-1', 'parma', 'bakery', 'Bombé Farini', 'Strada Luigi Carlo Farini 19/a, 43121 Parma', '시내 중심의 파티스리 겸 비스트로.', 'Pastry shop and bistro in the centre.'),
  place('parma-cafe-1', 'parma', 'cafe', 'Magnolia Café', 'Strada Duomo 6/A, 43121 Parma', '대성당 근처의 카페 바.', 'Café-bar near the cathedral.'),
  place('parma-cafe-2', 'parma', 'cafe', 'Bar Espresso Napoletano', 'Via Giambattista Bodoni 1/E, 43121 Parma', '나폴리식 에스프레소를 내는 커피숍.', 'Coffee shop serving Neapolitan-style espresso.'),

  // —— ortisei: restaurants, bakeries and cafés (2026-11-07) ——
  place('ortisei-fine_dining-1', 'ortisei', 'fine_dining', 'Anna Stuben', 'Via Vidalong 3, 39046 Ortisei, Italy', '호텔 가르데나 안의 창의 요리 레스토랑. 미쉐린 1스타.', 'Creative cuisine in the Hotel Gardena. One MICHELIN star.', { michelin: 'star1' }),
  place('ortisei-fine_dining-2', 'ortisei', 'fine_dining', 'Tubladel', 'Via Trebinger 22, 39046 Ortisei, Italy', '옛 목조 헛간을 고친 남티롤 향토 요리 식당. 미쉐린 가이드 선정.', 'South Tyrolean regional cooking in a converted wooden barn. In the MICHELIN Guide.'),
  place('ortisei-cafe-1', 'ortisei', 'cafe', 'Cafe Surëdl', 'Streda Roma, 39046 Ortisei, Italy', '마을 중심의 작은 카페.', 'A small café in the village centre.'),
  place('ortisei-cafe-2', 'ortisei', 'cafe', 'Pitla Stua', 'Strada Rezia 202, 39046 Ortisei, Italy', '중심 거리 레치아 길의 아늑한 카페 겸 바.', 'A cosy café-bar on the main Strada Rezia.'),

  // —— merano: restaurants, bakeries and cafés (2026-11-07) ——
  place('merano-fine_dining-1', 'merano', 'fine_dining', 'Sissi', 'Via Galilei 44, 39012 Merano, Italy', '아르누보 저택의 현대 요리 레스토랑. 미쉐린 1스타.', 'Modern cuisine in an Art Nouveau villa. One MICHELIN star.', { michelin: 'star1' }),
  place('merano-fine_dining-2', 'merano', 'fine_dining', 'Prezioso', 'Via Fragsburg 3, 39012 Merano, Italy', '언덕 위 호텔의 알프스 요리 레스토랑. 미쉐린 1스타.', 'Alpine cuisine at a hillside hotel. One MICHELIN star.', { michelin: 'star1' }),
  place('merano-fine_dining-3', 'merano', 'fine_dining', 'In Viaggio - Claudio Melis', 'Via Belvedere 17, 39012 Merano, Italy', '셰프 클라우디오 멜리스의 창의 요리. 미쉐린 1스타.', 'Chef Claudio Melis’s creative cooking. One MICHELIN star.', { michelin: 'star1' }),
  place('merano-fine_dining-4', 'merano', 'fine_dining', 'The Tasting Room by Marcello Corrado', 'Via Winkel 70, 39012 Merano, Italy', '시식 코스 중심의 창의 요리 레스토랑. 미쉐린 가이드 선정.', 'Creative tasting-menu restaurant. In the MICHELIN Guide.'),
  place('merano-bakery-1', 'merano', 'bakery', 'Forno Ivo De Pellegrin', 'Via delle Corse 141A, 39012 Merano, Italy', '시내의 작은 동네 빵집.', 'A small neighbourhood bakery in town.'),
  place('merano-bakery-2', 'merano', 'bakery', 'Erb Bäckerei Konditorei Untermais', 'Via Matteotti 40, 39012 Merano, Italy', '메라노의 오랜 빵집 겸 제과점 에르프의 마이아 바사 지점.', 'The Maia Bassa branch of Erb, Merano’s long-standing bakery and pâtisserie.'),
  place('merano-cafe-1', 'merano', 'cafe', 'Caffè Wandelhalle', 'Passeggiata d’Inverno 25, 39012 Merano, Italy', '겨울 산책로 회랑 안의 카페.', 'A café inside the colonnade on the Winter Promenade.'),
  place('merano-cafe-2', 'merano', 'cafe', 'Café Darling', 'Passeggiata d’Inverno 5, 39012 Merano, Italy', '파서강 가 겨울 산책로의 카페.', 'A café on the Winter Promenade by the Passer.'),

  // —— trento: restaurants, bakeries and cafés (2026-11-07) ——
  place('trento-fine_dining-1', 'trento', 'fine_dining', 'Osteria a "Le Due Spade"', 'Via Don Arcangelo Rizzi 11, 38122 Trento, Italy', '16세기부터 이어진 오래된 식당의 현대 요리. 미쉐린 가이드 선정.', 'Modern cooking in a dining room dating back to the 16th century. In the MICHELIN Guide.'),
  place('trento-fine_dining-2', 'trento', 'fine_dining', 'Scrigno del Duomo', 'Piazza Duomo 29, 38122 Trento, Italy', '두오모 광장의 현대 요리 레스토랑. 미쉐린 가이드 선정.', 'Modern cuisine on the cathedral square. In the MICHELIN Guide.'),
  place('trento-fine_dining-3', 'trento', 'fine_dining', 'Osteria Il Cappello', 'Piazzetta Bruno Lunelli 5, 38122 Trento, Italy', '구시가 작은 광장의 클래식 요리 식당. 미쉐린 가이드 선정.', 'Classic cooking on a little old-town square. In the MICHELIN Guide.'),
  place('trento-fine_dining-4', 'trento', 'fine_dining', 'Augurio', 'Via Dietro le Mura B 16, 38122 Trento, Italy', '성벽 아래의 시골풍 요리 식당. 미쉐린 가이드 선정.', 'Country cooking below the old walls. In the MICHELIN Guide.'),
  place('trento-bakery-1', 'trento', 'bakery', 'Pasticceria Cara Siria', 'Via Torre d’Augusto 21, 38122 Trento, Italy', '구시가의 과자점.', 'A pastry shop in the old town.'),
  place('trento-bakery-2', 'trento', 'bakery', 'Pasticceria Filippi & Gardumi', 'Via Bolghera 34, 38122 Trento, Italy', '케이크와 과자로 이름난 과자점.', 'A pâtisserie known for its cakes and pastries.'),
  place('trento-cafe-1', 'trento', 'cafe', 'Casa del Caffè', 'Via San Pietro 38, 38122 Trento, Italy', '구시가의 커피 전문점.', 'A coffee house in the old town.'),
  place('trento-cafe-2', 'trento', 'cafe', 'Casa del Cioccolato', 'Via Rodolfo Belenzani 21, 38122 Trento, Italy', '초콜릿과 핫초코를 파는 구시가의 카페.', 'An old-town café for chocolates and hot chocolate.'),

  // —— aosta: restaurants, bakeries and cafés (2026-11-07) ——
  place('aosta-fine_dining-1', 'aosta', 'fine_dining', 'Vecchio Ristoro', 'Via Tourneuve 4, 11100 Aosta, Italy', '옛 방앗간 건물의 발레다오스타 요리. 미쉐린 1스타.', 'Aosta Valley cooking in an old mill. One MICHELIN star.', { michelin: 'star1' }),
  place('aosta-fine_dining-2', 'aosta', 'fine_dining', 'Paolo Griffa al Caffè Nazionale', 'Piazza Emile Chanoux 9, 11100 Aosta, Italy', '광장의 역사적 카페 건물 안 창의 요리. 미쉐린 1스타.', 'Creative cuisine in the historic café on the main square. One MICHELIN star.', { michelin: 'star1' }),
  place('aosta-fine_dining-3', 'aosta', 'fine_dining', 'Osteria da Nando', 'Via Sant’Anselmo 99, 11100 Aosta, Italy', '발레다오스타 향토 요리 식당. 미쉐린 가이드 선정.', 'Aosta Valley regional cooking. In the MICHELIN Guide.'),
  place('aosta-fine_dining-4', 'aosta', 'fine_dining', 'Gina casa con cucina', 'Via Croce di Città 25, 11100 Aosta, Italy', '구시가의 현대 요리 식당. 미쉐린 가이드 선정.', 'Modern cooking in the old town. In the MICHELIN Guide.'),
  place('aosta-bakery-1', 'aosta', 'bakery', 'Pasticceria De Santis', 'Via Roma 3/B, 11100 Aosta, Italy', '시내 중심의 과자점.', 'A pastry shop in the centre.'),
  place('aosta-bakery-2', 'aosta', 'bakery', 'Gatò Pasticceria e Caffè', 'Via Monsignore de Sales 34, 11100 Aosta, Italy', '과자점 겸 카페.', 'A pâtisserie and café.'),
  place('aosta-cafe-1', 'aosta', 'cafe', 'Caffetteria Dolce&Salato', 'Via Giuseppe Mazzini 12, 11100 Aosta, Italy', '시내의 작은 카페.', 'A small café in town.'),

  // —— arezzo: restaurants, bakeries and cafés (2026-11-07) ——
  place('arezzo-fine_dining-1', 'arezzo', 'fine_dining', 'Osteria Grande', 'Piazza Grande 26, 52100 Arezzo, Italy', '그란데 광장의 현대 이탈리아 요리. 미쉐린 가이드 선정.', 'Contemporary Italian cooking on the Piazza Grande. In the MICHELIN Guide.'),
  place('arezzo-fine_dining-2', 'arezzo', 'fine_dining', 'Le Chiavi d’Oro', 'Piazza San Francesco 7, 52100 Arezzo, Italy', '산 프란체스코 성당 앞의 현대 요리 레스토랑. 미쉐린 가이드 선정.', 'Modern cuisine opposite the Basilica of San Francesco. In the MICHELIN Guide.'),
  place('arezzo-bakery-1', 'arezzo', 'bakery', 'Pasticceria F.lli Bruschi', 'Via di San Domenico 42, 52100 Arezzo, Italy', '구시가의 과자점.', 'A pastry shop in the old town.'),
  place('arezzo-bakery-2', 'arezzo', 'bakery', 'Pasticceria Cioccolateria Le Mura', 'Via della Chimera 2, 52100 Arezzo, Italy', '성벽 가의 과자점 겸 초콜릿 가게.', 'A pastry and chocolate shop by the walls.'),
  place('arezzo-cafe-1', 'arezzo', 'cafe', 'Caffè Via Veneto', 'Via Vittorio Veneto 65, 52100 Arezzo, Italy', '동네 카페.', 'A neighbourhood café.'),

  // —— cortona: restaurants, bakeries and cafés (2026-11-07) ——
  place('cortona-fine_dining-1', 'cortona', 'fine_dining', 'La Bucaccia', 'Via Ghibellina 17, 52044 Cortona, Italy', '중세 저택 지하의 토스카나 요리 식당. 미쉐린 빕 구르망.', 'Tuscan cooking in a medieval palazzo’s cellar. MICHELIN Bib Gourmand.', { michelin: 'bib' }),
  place('cortona-fine_dining-2', 'cortona', 'fine_dining', 'Osteria del Teatro', 'Via Maffei 2, 52044 Cortona, Italy', '극장 옆 토스카나 요리 식당. 미쉐린 가이드 선정.', 'Tuscan cooking beside the theatre. In the MICHELIN Guide.'),
  place('cortona-fine_dining-3', 'cortona', 'fine_dining', 'Il Falconiere', 'Località San Martino a Bocena 370, 52044 Cortona, Italy', '마을 아래 언덕의 별장 호텔 레스토랑. 미쉐린 1스타.', 'The restaurant of a country-villa hotel on the hillside below town. One MICHELIN star.', { michelin: 'star1' }),
  place('cortona-bakery-1', 'cortona', 'bakery', 'Pasticceria Vannelli', 'Viale Regina Elena 13, 52044 Cortona, Italy', '마을 성벽 아래의 과자점.', 'A pastry shop just below the town walls.'),

  // —— gubbio: restaurants, bakeries and cafés (2026-11-07) ——
  place('gubbio-fine_dining-1', 'gubbio', 'fine_dining', 'Orto Osteria dalla terra', 'Via Camillo Benso Conte di Cavour 27, 06024 Gubbio, Italy', '제철 채소를 내세운 구시가 식당.', 'An old-town restaurant built around seasonal produce.'),
  place('gubbio-fine_dining-2', 'gubbio', 'fine_dining', 'Osteria dei Re', 'Via Camillo Benso Conte di Cavour 15B, 06024 Gubbio, Italy', '움브리아 향토 요리 식당.', 'Umbrian regional cooking.'),
  place('gubbio-fine_dining-3', 'gubbio', 'fine_dining', 'Locanda del Tartufo', 'Via dei Consoli 111, 06024 Gubbio, Italy', '콘솔리 거리의 송로버섯 요리 식당.', 'Truffle dishes on Via dei Consoli.'),
  place('gubbio-fine_dining-4', 'gubbio', 'fine_dining', 'Osteria del Bottaccione', 'Via di Giove Pennino 25, 06024 Gubbio, Italy', '마을 위 계곡 길의 향토 요리 식당.', 'Regional cooking on the gorge road above town.'),
  place('gubbio-bakery-1', 'gubbio', 'bakery', 'Pasticceria Gli Angeli', 'Via Tifernate 204, 06024 Gubbio, Italy', '성벽 밖의 과자점 겸 바.', 'A pastry shop and bar outside the walls.'),
  place('gubbio-cafe-1', 'gubbio', 'cafe', 'La Garibaldi - Caffetteria e Pasticceria', 'Corso Giuseppe Garibaldi 42, 06024 Gubbio, Italy', '구시가 중심 거리의 카페 겸 과자점.', 'A café and pastry shop on the old town’s main street.'),

  // —— spoleto: restaurants, bakeries and cafés (2026-11-07) ——
  place('spoleto-fine_dining-1', 'spoleto', 'fine_dining', 'Apollinare', 'Via Sant’Agata 14, 06049 Spoleto, Italy', '로마 극장 옆 옛 수도원 건물의 현대 이탈리아 요리. 미쉐린 가이드 선정.', 'Contemporary Italian cooking in a former convent by the Roman theatre. In the MICHELIN Guide.'),
  place('spoleto-fine_dining-2', 'spoleto', 'fine_dining', 'San Lorenzo', 'Piazza Sordini 6, 06049 Spoleto, Italy', '생선·해산물 요리 식당. 미쉐린 가이드 선정.', 'Fish and seafood restaurant. In the MICHELIN Guide.'),
  place('spoleto-bakery-1', 'spoleto', 'bakery', 'Pasticceria Tebro', 'Via Minervio 1, 06049 Spoleto, Italy', '구시가의 오래된 과자점.', 'A long-established pastry shop in the old town.'),

  // —— ostuni: restaurants, bakeries and cafés (2026-11-07) ——
  place('ostuni-fine_dining-1', 'ostuni', 'fine_dining', 'Osteria Piazzetta Cattedrale', 'Largo Arcidiacono Trinchera 7, 72017 Ostuni, Italy', '대성당 옆 작은 광장의 풀리아 요리 식당. 미쉐린 빕 구르망.', 'Apulian cooking on the little square by the cathedral. MICHELIN Bib Gourmand.', { michelin: 'bib' }),
  place('ostuni-fine_dining-2', 'ostuni', 'fine_dining', 'Osteria Ricanatti', 'Corso Cavour 37, 72017 Ostuni, Italy', '구시가 아래 거리의 현대 요리 식당. 미쉐린 가이드 선정.', 'Modern cooking on the street below the old town. In the MICHELIN Guide.'),
  place('ostuni-fine_dining-3', 'ostuni', 'fine_dining', 'Restaurant 700', 'Largo Michele Ayroldi Carissimo 14, 72017 Ostuni, Italy', '구시가의 현대 요리 레스토랑. 미쉐린 가이드 선정.', 'Contemporary restaurant in the old town. In the MICHELIN Guide.'),
  place('ostuni-bakery-1', 'ostuni', 'bakery', 'Bar Pasticceria da Pasquale', 'Via Francesco Tanzarella Vitale, 72017 Ostuni, Italy', '풀리아 과자로 이름난 바 겸 과자점.', 'A bar and pastry shop known for Apulian sweets.'),
  place('ostuni-cafe-1', 'ostuni', 'cafe', 'Caffetteria D’Amico', 'Corso Giuseppe Mazzini 33, 72017 Ostuni, Italy', '시내 중심의 커피 전문점.', 'A coffee bar in the centre.'),

  // —— ischia: restaurants, bakeries and cafés (2026-11-07) ——
  place('ischia-fine_dining-1', 'ischia', 'fine_dining', 'daní maison', 'Via Montetignuso 4, 80077 Ischia, Italy', '정원 속 옛 농가의 현대 요리. 미쉐린 2스타.', 'Contemporary cuisine in an old farmhouse set in a garden. Two MICHELIN stars.', { michelin: 'star2' }),
  place('ischia-fine_dining-2', 'ischia', 'fine_dining', 'Umberto a Mare', 'Via del Soccorso 8, 80075 Forio, Italy', '포리오 소코르소 성당 아래 바닷가의 해산물 요리. 미쉐린 1스타.', 'Seafood by the sea below Forio’s Soccorso church. One MICHELIN star.', { michelin: 'star1' }),
  place('ischia-fine_dining-3', 'ischia', 'fine_dining', 'Indaco', 'Piazza Santa Restituta 1, 80076 Lacco Ameno, Italy', '라코 아메노 호텔의 바다 앞 창의 요리. 미쉐린 1스타.', 'Creative cuisine by the sea at a Lacco Ameno hotel. One MICHELIN star.', { michelin: 'star1' }),
  place('ischia-fine_dining-4', 'ischia', 'fine_dining', 'Il Saturnino', 'Via Soprascaro 17, 80075 Forio, Italy', '포리오의 생선·해산물 식당. 미쉐린 가이드 선정.', 'Fish and seafood restaurant in Forio. In the MICHELIN Guide.'),
  place('ischia-bakery-1', 'ischia', 'bakery', 'Pasticceria Caffetteria Gelateria Ascione', 'II Traversa Via Morgioni 2, 80077 Ischia, Italy', '이스키아 포르토의 과자점 겸 카페.', 'A pastry shop and café in Ischia Porto.'),

  // —— ragusa: restaurants, bakeries and cafés (2026-11-07) ——
  place('ragusa-fine_dining-1', 'ragusa', 'fine_dining', 'Duomo', 'Via Capitano Bocchieri 31, 97100 Ragusa, Italy', '이블라 대성당 근처의 현대 시칠리아 요리. 미쉐린 2스타.', 'Contemporary Sicilian cuisine near Ibla’s cathedral. Two MICHELIN stars.', { michelin: 'star2' }),
  place('ragusa-fine_dining-2', 'ragusa', 'fine_dining', 'Locanda Don Serafino', 'Via Avv. Ottaviano 13, 97100 Ragusa, Italy', '동굴 같은 바위 방의 창의 요리. 미쉐린 1스타.', 'Creative cuisine in a cave-like rock-hewn room. One MICHELIN star.', { michelin: 'star1', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Ristorante%20Locanda%20Don%20Serafino%20Ragusa&query_place_id=ChIJe7N7uXiZERMRXmEGHV5njqg' }),
  place('ragusa-fine_dining-3', 'ragusa', 'fine_dining', 'I Banchi', 'Via Orfanotrofio 39, 97100 Ragusa, Italy', '빵집을 겸한 시칠리아 요리 비스트로. 미쉐린 가이드 선정.', 'A Sicilian bistro with its own bakery. In the MICHELIN Guide.'),
  place('ragusa-bakery-1', 'ragusa', 'bakery', 'Pasticceria Iudice', 'Via Giardino 23, 97100 Ragusa, Italy', '이블라의 과자점.', 'A pastry shop in Ibla.'),
  place('ragusa-cafe-1', 'ragusa', 'cafe', 'Caffè Siciliano', 'Giardino Ibleo, Via Giardino, 97100 Ragusa, Italy', '이블레오 정원 안 키오스크 카페.', 'A kiosk café inside the Giardino Ibleo.'),
  place('ragusa-cafe-2', 'ragusa', 'cafe', 'Caffè Italia', 'Piazza San Giovanni 29, 97100 Ragusa, Italy', '위 시가 대성당 광장의 카페.', 'A café on the cathedral square in the upper town.'),

  // —— trapani: restaurants, bakeries and cafés (2026-11-07) ——
  place('trapani-fine_dining-1', 'trapani', 'fine_dining', 'Osteria il Moro', 'Via Giuseppe Garibaldi 86, 91100 Trapani, Italy', '구시가의 현대 요리 식당. 미쉐린 가이드 선정.', 'Contemporary cooking in the old town. In the MICHELIN Guide.'),
  place('trapani-fine_dining-2', 'trapani', 'fine_dining', 'La Bettolaccia', 'Via Generale Enrico Fardella 25, 91100 Trapani, Italy', '쿠스쿠스 등 트라파니 향토 요리 식당.', 'Trapani regional dishes such as fish couscous.'),
  place('trapani-fine_dining-3', 'trapani', 'fine_dining', 'Al Vicoletto Ristorantino Tipico', 'Via Biscottai 6, 91100 Trapani, Italy', '구시가 골목의 해산물 식당.', 'A seafood restaurant in an old-town lane.'),
  place('trapani-fine_dining-4', 'trapani', 'fine_dining', 'Ristorante Santa Chiara 19', 'Piazza Principessa Jolanda, 91100 Trapani, Italy', '구시가의 시칠리아 요리 식당.', 'Sicilian cooking in the old town.'),
  place('trapani-bakery-1', 'trapani', 'bakery', 'Pasticceria La Rinascente', 'Via Gatti 3, 91100 Trapani, Italy', '구시가 골목의 과자점.', 'A pastry shop in an old-town lane.'),
  place('trapani-bakery-2', 'trapani', 'bakery', 'Pasticceria Maria Grammatico', 'Via Vittorio Emanuele 14, 91016 Erice, Italy', '에리체 수녀원 아몬드 과자의 전통을 잇는 유명 과자점.', 'The famous Erice pastry shop carrying on the convent tradition of almond sweets.'),

  // —— lipari: restaurants, bakeries and cafés (2026-11-24) ——
  place('lipari-fine_dining-1', 'lipari', 'fine_dining', 'I Tenerumi', 'Via Vulcanello, Isola Vulcano, 98055, Italy', '불칸섬 불카넬로 쪽 리조트 안의 채식 레스토랑. 미쉐린 2스타. 리파리에서 배로 약 10분.', 'Vegetarian restaurant in a resort on Vulcano’s Vulcanello side. Two MICHELIN stars. About 10 min by boat from Lipari.', { michelin: 'star2' }),
  place('lipari-fine_dining-2', 'lipari', 'fine_dining', 'Il Cappero', 'Via Vulcanello, Isola Vulcano, 98055, Italy', '불칸섬 불카넬로 쪽 리조트 안의 지중해 요리 레스토랑. 미쉐린 1스타. 리파리에서 배로 약 10분.', 'Mediterranean restaurant in a resort on Vulcano’s Vulcanello side. One MICHELIN star. About 10 min by boat from Lipari.', { michelin: 'star1' }),
  place('lipari-fine_dining-3', 'lipari', 'fine_dining', 'Signum', 'Via Pastifico 12, Malfa, 98050, Italy', '살리나섬 말파 마을 호텔의 시칠리아 요리 레스토랑. 미쉐린 1스타. 리파리에서 배로 살리나까지 간 뒤 이동합니다.', 'Sicilian restaurant in a hotel in Malfa on Salina. One MICHELIN star. Take the boat from Lipari to Salina, then on to Malfa.', { michelin: 'star1', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Hotel%20Signum%20Malfa&query_place_id=ChIJa25JkC1uFhMR7VIMcd5xXT4' }),
  place('lipari-fine_dining-4', 'lipari', 'fine_dining', 'Trattoria da Pina di Maniaci', 'Strada Provinciale 179, Isola Vulcano, 98055, Italy', '불칸섬의 시칠리아 가정식 트라토리아. 미쉐린 빕 구르망.', 'Sicilian home-style trattoria on Vulcano. MICHELIN Bib Gourmand.', { michelin: 'bib' }),
  place('lipari-fine_dining-5', 'lipari', 'fine_dining', 'Trattoria del Vicolo', 'Vico Ulisse 17, Lipari, 98055, Italy', '리파리 시내 골목 안의 시칠리아 요리 트라토리아. 미쉐린 가이드 소개. 구글 지도 평점 4.4.', 'Sicilian trattoria in a lane in Lipari town. Listed in the MICHELIN Guide; rated 4.4 on Google Maps.'),
  place('lipari-bakery-1', 'lipari', 'bakery', 'Arte e Sapori di Pino D\'Ambra', 'Vico Morfeo 50, Lipari', '리파리 시내의 과자점. 시칠리아 과자를 냅니다. 구글 지도 평점 4.8.', 'Pastry shop in Lipari town for Sicilian pastries. Rated 4.8 on Google Maps.'),
  place('lipari-cafe-1', 'lipari', 'cafe', 'Caffè La Vela', 'Piazza di Sant\'Onofrio 2, Lipari', '마리나 코르타 근처 광장의 카페 겸 비스트로. 구글 지도 평점 4.5.', 'Café-bistro on a square near Marina Corta. Rated 4.5 on Google Maps.'),
  place('lipari-cafe-2', 'lipari', 'cafe', 'Eden Bar', 'Corso Vittorio Emanuele II 133, Lipari', '리파리 중심가의 카페 바. 구글 지도 평점 4.4.', 'Café-bar on Lipari’s main street. Rated 4.4 on Google Maps.'),
  place('lipari-cafe-3', 'lipari', 'cafe', 'Bar D\'Ambra', 'Piazza di Marina Corta 5, Lipari', '마리나 코르타 항구 앞 카페 바. 구글 지도 평점 4.3.', 'Café-bar on the Marina Corta harbour. Rated 4.3 on Google Maps.'),
  place('lipari-cafe-4', 'lipari', 'cafe', 'Cafè La Precchia', 'Corso Vittorio Emanuele II 191, Lipari', '리파리 중심가의 카페 바. 구글 지도 평점 4.3.', 'Café-bar on Lipari’s main street. Rated 4.3 on Google Maps.'),

  // —— treviso: restaurants, bakeries and cafés (2026-11-24) ——
  place('treviso-fine_dining-1', 'treviso', 'fine_dining', 'Feria', 'Via della Quercia 8, Treviso, 31100, Italy', '트레비소의 인도네시아 요리 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.9.', 'Indonesian restaurant in Treviso. Listed in the MICHELIN Guide; rated 4.9 on Google Maps.'),
  place('treviso-fine_dining-2', 'treviso', 'fine_dining', 'Pierre - Trattoria Sartoriale', 'Viale dei Mille 1/c, Treviso, 31100, Italy', '현대식 요리를 내는 트라토리아. 미쉐린 가이드 소개. 구글 지도 평점 4.8.', 'Trattoria serving modern cooking. Listed in the MICHELIN Guide; rated 4.8 on Google Maps.'),
  place('treviso-fine_dining-3', 'treviso', 'fine_dining', 'MARdiVINO', 'Strada del Nascimben 1/a, Treviso, 31100, Italy', '해산물 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.6.', 'Fish and seafood restaurant. Listed in the MICHELIN Guide; rated 4.6 on Google Maps.'),
  place('treviso-fine_dining-4', 'treviso', 'fine_dining', 'Le Beccherie', 'Piazza Giannino Ancilotto 9, Treviso, 31100, Italy', '구시가의 오래된 향토 요리 레스토랑으로, 티라미수를 처음 낸 곳으로 알려져 있습니다. 미쉐린 가이드 소개. 구글 지도 평점 4.5.', 'Long-standing old-town restaurant of country cooking, known as the place where tiramisù was first served. Listed in the MICHELIN Guide; rated 4.5 on Google Maps.'),
  place('treviso-fine_dining-5', 'treviso', 'fine_dining', 'Antico Morer', 'Via Riccati 28, Treviso, 31100, Italy', '구시가의 해산물 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.5.', 'Fish and seafood restaurant in the old town. Listed in the MICHELIN Guide; rated 4.5 on Google Maps.'),
  place('treviso-bakery-1', 'treviso', 'bakery', 'Panificio Gritti', 'Via Montello 58, Treviso', '동네 빵집. 구글 지도 평점 4.8.', 'Neighbourhood bakery. Rated 4.8 on Google Maps.'),
  place('treviso-bakery-2', 'treviso', 'bakery', 'Panificio Bongermino', 'Via Fra\' Giocondo 19, Treviso', '구시가 안의 빵집. 구글 지도 평점 4.7.', 'Bakery inside the old town. Rated 4.7 on Google Maps.'),
  place('treviso-bakery-3', 'treviso', 'bakery', 'I Sapori del Grano', 'Viale B. Burchiellati 60, Treviso', '성벽 바로 바깥의 빵집 겸 과자점. 구글 지도 평점 4.7.', 'Bakery and pastry shop just outside the walls. Rated 4.7 on Google Maps.'),
  place('treviso-bakery-4', 'treviso', 'bakery', 'Panificio Vacilotto', 'Viale Luigi Luzzatti 76, Treviso', '동네 빵집. 구글 지도 평점 4.7.', 'Neighbourhood bakery. Rated 4.7 on Google Maps.'),
  place('treviso-bakery-5', 'treviso', 'bakery', 'NonSoloPane', 'Piazza S. Pio X 2, Treviso', '빵과 과자를 파는 동네 빵집. 구글 지도 평점 4.7.', 'Neighbourhood bakery for bread and pastries. Rated 4.7 on Google Maps.'),
  place('treviso-cafe-1', 'treviso', 'cafe', 'Taste Coffee & More', 'Vicolo Trevisi 16/21, Treviso', '구시가의 스페셜티 커피 카페. 구글 지도 평점 4.9.', 'Specialty coffee café in the old town. Rated 4.9 on Google Maps.'),
  place('treviso-cafe-2', 'treviso', 'cafe', 'WOOD Treviso', 'Via dei Lombardi 10, Treviso', '구시가의 커피 전문점. 구글 지도 평점 4.8.', 'Coffee shop in the old town. Rated 4.8 on Google Maps.'),
  place('treviso-cafe-3', 'treviso', 'cafe', 'Caffè e Cioccolato Treviso', 'Via Pola 4, Treviso', '커피와 핫초콜릿을 내는 카페. 구글 지도 평점 4.8.', 'Café for coffee and hot chocolate. Rated 4.8 on Google Maps.'),
  place('treviso-cafe-4', 'treviso', 'cafe', 'Bar Caffè Manin', 'Via Daniele Manin 53, Treviso', '구시가의 카페 바. 구글 지도 평점 4.7.', 'Café-bar in the old town. Rated 4.7 on Google Maps.'),
  place('treviso-cafe-5', 'treviso', 'cafe', 'Cooofe - Treviso', 'Via Martiri della Libertà 70, Treviso', '구시가의 에스프레소 바. 구글 지도 평점 4.5.', 'Espresso bar in the old town. Rated 4.5 on Google Maps.'),
  // Italy batch 1 cities — MICHELIN Guide (2026-12-11)
  place('tivoli-fine_dining-1', 'tivoli', 'fine_dining', 'Al Madrigale | Nuova Cucina Rurale', 'Via Ponte Gregoriano 1, 00019 Tivoli', '중세 저택 안 우아한 식당에서 라치오 시골 재료로 현대 요리를 냅니다. 미쉐린 1스타.', 'Modern cooking from Lazio country produce in an elegant room inside a medieval palazzo. One MICHELIN star.', { michelin: 'star1', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Al%20Madrigale%20Tivoli' }),
  place('tivoli-fine_dining-2', 'tivoli', 'fine_dining', 'NUH Osteria Contemporanea', 'Via della Missione 56/58, 00019 Tivoli', '구시가의 젊은 셰프가 라치오 전통 요리를 현대적으로 풀어냅니다. 미쉐린 가이드 선정.', 'A young chef in the old town reworking Lazio traditions. Listed in the MICHELIN Guide.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=NUH%20Osteria%20Contemporanea%20Tivoli' }),
  place('tivoli-fine_dining-3', 'tivoli', 'fine_dining', 'Li Somari', 'Piazza Rivarola 21, 00019 Tivoli', '구시가 입구 광장의 라치오 전통 요리 식당. 미쉐린 가이드 선정.', 'Traditional Lazio cooking on the square at the entrance to the old town. Listed in the MICHELIN Guide.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Li%20Somari%20Tivoli' }),
  place('tivoli-fine_dining-4', 'tivoli', 'fine_dining', 'Sibilla', 'Via della Sibilla 50, 00019 Tivoli', '베스타 신전 옆 협곡 위의 오래된 가족 식당. 미쉐린 가이드 선정.', 'A long-established family restaurant beside the Temple of Vesta, above the gorge. Listed in the MICHELIN Guide.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Ristorante%20Sibilla%20Tivoli' }),
  place('bellagio-fine_dining-1', 'bellagio', 'fine_dining', 'Mistral', 'Via Teresio Olivelli 1, 22021 Bellagio', '곶 끝 그랜드 호텔 빌라 세르벨로니의 호숫가 현대 요리 레스토랑. 미쉐린 가이드 선정.', 'Modern cooking by the lake at the Grand Hotel Villa Serbelloni, at the tip of the promontory. Listed in the MICHELIN Guide.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Ristorante%20Mistral%20Bellagio' }),
  place('riva-del-garda-fine_dining-1', 'riva-del-garda', 'fine_dining', 'Al Volt', 'Via Fiume 73, 38066 Riva del Garda', '구시가 골목 안의 정통 지역 요리 식당. 미쉐린 가이드 선정.', 'Classic regional cooking in a lane of the old town. Listed in the MICHELIN Guide.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Ristorante%20Al%20Volt%20Riva%20del%20Garda' }),
  place('udine-fine_dining-1', 'udine', 'fine_dining', 'Vitello d\'Oro', 'Via Erasmo Valvason 4, 33100 Udine', '구시가 한가운데의 오래된 식당으로, 해산물과 프리울리 요리를 냅니다. 미쉐린 가이드 선정.', 'A long-established restaurant in the old town serving seafood and Friulian dishes. Listed in the MICHELIN Guide.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Vitello%20d%27Oro%20Udine' }),
  place('udine-fine_dining-2', 'udine', 'fine_dining', 'Hostaria alla Tavernetta', 'Via Artico di Prampero 2, 33100 Udine', '가족이 꾸리는 아늑한 프리울리 전통 요리 식당. 미쉐린 가이드 선정.', 'A warm, family-run restaurant of traditional Friulian cooking. Listed in the MICHELIN Guide.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Hostaria%20alla%20Tavernetta%20Udine' }),
  place('volterra-fine_dining-1', 'volterra', 'fine_dining', 'Enoteca Del Duca', 'Via di Castello 2, 56048 Volterra', '구시가 중심의 토스카나 요리 식당 겸 와인 바. 미쉐린 가이드 선정.', 'Tuscan cooking and a wine cellar in the old town. Listed in the MICHELIN Guide.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Enoteca%20Del%20Duca%20Volterra' }),
  place('montalcino-fine_dining-1', 'montalcino', 'fine_dining', 'Taverna del Grappolo Blu', 'Scale di via Moglio 1, 53024 Montalcino', '마을 한가운데 계단 골목의 소박한 토스카나 요리 식당. 미쉐린 가이드 선정.', 'A rustic Tuscan tavern on a stepped lane in the heart of the village. Listed in the MICHELIN Guide.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Taverna%20del%20Grappolo%20Blu%20Montalcino' }),
  place('montalcino-fine_dining-2', 'montalcino', 'fine_dining', 'Boccon DiVino', 'Via Traversa dei Monti 201, 53024 Montalcino', '마을 끝 농가를 고친 식당으로, 테라스에서 발도르차가 보입니다. 미쉐린 가이드 선정.', 'A restored farmhouse at the edge of town, its terrace looking over the Val d’Orcia. Listed in the MICHELIN Guide.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Boccon%20DiVino%20Montalcino' }),
  place('montalcino-fine_dining-3', 'montalcino', 'fine_dining', 'Campo del Drago', 'Località Castiglion del Bosco, 53024 Montalcino', '포도밭 사이 카스틸리온 델 보스코 영지의 레스토랑. 마을에서 차로 약 30분입니다. 미쉐린 2스타.', 'The restaurant of the Castiglion del Bosco estate among the vineyards, about 30 min by car from the village. Two MICHELIN stars.', { michelin: 'star2', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Campo%20del%20Drago%20Castiglion%20del%20Bosco' }),
  place('montalcino-fine_dining-4', 'montalcino', 'fine_dining', 'La Sala dei Grappoli', 'Castello di Poggio alle Mura, 53024 Montalcino', '반피 와이너리의 포조 알레 무라 성 안 레스토랑. 마을에서 차로 약 25분입니다. 미쉐린 1스타.', 'Inside the Castello di Poggio alle Mura of the Banfi winery, about 25 min by car from the village. One MICHELIN star.', { michelin: 'star1', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=La%20Sala%20dei%20Grappoli%20Castello%20Banfi' }),
  place('caserta-fine_dining-1', 'caserta', 'fine_dining', 'Sunrise Restaurant', 'Corso Trieste 112, 81100 Caserta', '시내 중심의 해산물과 현대 이탈리아 요리 레스토랑. 미쉐린 가이드 선정.', 'Seafood and contemporary Italian cooking in the town centre. Listed in the MICHELIN Guide.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sunrise%20Restaurant%20Caserta' }),
  place('caserta-fine_dining-2', 'caserta', 'fine_dining', 'Le Colonne', 'Viale Giulio Douhet 7/9, 81100 Caserta', '왕궁 근처 대리석 기둥 식당의 캄파니아 요리. 미쉐린 가이드 선정.', 'Campanian cooking in a marble-columned dining room near the palace. Listed in the MICHELIN Guide.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Le%20Colonne%20Caserta' }),
  place('caserta-fine_dining-3', 'caserta', 'fine_dining', 'Antica Locanda', 'Piazza della Seta, 81100 San Leucio, Caserta', '산 레우초 비단 마을 광장의 트라토리아식 식당. 미쉐린 가이드 선정.', 'A trattoria-style restaurant on the square of the San Leucio silk village. Listed in the MICHELIN Guide.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Antica%20Locanda%20San%20Leucio' }),
  place('paestum-fine_dining-1', 'paestum', 'fine_dining', 'Osteria Arbustico', 'Via Porta Sirena, 84047 Paestum', '고고학 공원 성문 바로 옆의 현대 캄파니아 요리. 미쉐린 1스타.', 'Modern Campanian cooking right beside a gate of the archaeological park. One MICHELIN star.', { michelin: 'star1', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Osteria%20Arbustico%20Paestum' }),
  place('paestum-fine_dining-2', 'paestum', 'fine_dining', 'Tre Olivi', 'Via Poseidonia 41, 84047 Paestum', '사보이 호텔 안의 창의적인 칠렌토 요리 레스토랑. 미쉐린 1스타.', 'Creative Cilento cooking at the Savoy Hotel. One MICHELIN star.', { michelin: 'star1', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Tre%20Olivi%20Paestum' }),
  place('paestum-fine_dining-3', 'paestum', 'fine_dining', 'Le Trabe', 'Via Capo di Fiume 4, 84047 Paestum', '샘물이 흐르는 카포디피우메 영지의 옛 방앗간 레스토랑. 미쉐린 1스타.', 'In an old mill on the spring-fed Capodifiume estate. One MICHELIN star.', { michelin: 'star1', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Le%20Trabe%20Paestum' }),
  place('paestum-fine_dining-4', 'paestum', 'fine_dining', 'Da Nonna Sceppa', 'Via Laura 45, 84047 Paestum', '1960년대 할머니 주세파가 연 캄파니아 전통 요리 식당. 미쉐린 가이드 선정.', 'A traditional Campanian inn founded in the 1960s by Grandma Giuseppa. Listed in the MICHELIN Guide.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Da%20Nonna%20Sceppa%20Paestum' }),
  place('otranto-fine_dining-1', 'otranto', 'fine_dining', 'Retrogusto', 'Via Tenente Eula 7, 73028 Otranto', '구시가에서 조금 떨어진 현대 풀리아 요리 식당. 미쉐린 가이드 선정.', 'Modern Apulian cooking a little back from the old town. Listed in the MICHELIN Guide.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Retrogusto%20Otranto' }),
  place('noto-fine_dining-1', 'noto', 'fine_dining', 'Crocifisso', 'Via Principe Umberto 46, 96017 Noto', '위 동네 크로치피소 성당 근처의 현대 시칠리아 요리. 미쉐린 1스타.', 'Contemporary Sicilian cooking in the upper town near the Crocifisso church. One MICHELIN star.', { michelin: 'star1', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Ristorante%20Crocifisso%20Noto' }),
  place('modica-fine_dining-1', 'modica', 'fine_dining', 'Dabbanna', 'Piazza Principe di Napoli 8/9, 97015 Modica', '1971년 할아버지의 통닭집에서 시작한 시칠리아 요리 식당. 미쉐린 가이드 선정.', 'Sicilian cooking that began as grandfather Carmelo’s rotisserie in 1971. Listed in the MICHELIN Guide.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Dabbanna%20Modica&query_place_id=ChIJT7eFMMiQERMR8fdrky84-u4' }),
  place('modica-fine_dining-2', 'modica', 'fine_dining', 'Radici', 'Via Grimaldi 55, 97015 Modica', '셰프 아쿠르시오 크라파로의 소박한 시칠리아 전통 요리 식당. 미쉐린 가이드 선정.', 'Chef Accursio Craparo’s simple restaurant of traditional Sicilian dishes. Listed in the MICHELIN Guide.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Radici%20Modica' }),
  place('modica-fine_dining-3', 'modica', 'fine_dining', 'Fattoria delle Torri', 'Vico Napolitano 14, 97015 Modica', '구시가의 테라스 정원에서 내는 현대 시칠리아 요리. 미쉐린 가이드 선정.', 'Modern Sicilian cooking with a garden terrace in the old town. Listed in the MICHELIN Guide.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Fattoria%20delle%20Torri%20Modica' }),
  // Italy batch 2 cities — MICHELIN Guide (2026-12-11)
  place('alba-fine_dining-1', 'alba', 'fine_dining', 'Piazza Duomo', 'Piazza Risorgimento 4, 12051 Alba', '대성당 광장 2층의 엔리코 크리파 셰프 레스토랑으로, 랑게 채소밭 재료로 창작 요리를 냅니다. 미쉐린 3스타.', 'Chef Enrico Crippa’s restaurant above the cathedral square, creative cooking from his own Langhe gardens. Three MICHELIN stars.', { michelin: 'star3', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Piazza%20Duomo%20Alba%20ristorante&query_place_id=ChIJSw-GLl2z0hIRX8zyKXltoq8' }),
  place('alba-fine_dining-2', 'alba', 'fine_dining', 'Locanda del Pilone', 'Frazione Madonna di Como 34, 12051 Alba', '시내 남쪽 포도밭 언덕 위의 창작 요리 레스토랑. 미쉐린 1스타.', 'Creative cooking on a vineyard hill south of town. One MICHELIN star.', { michelin: 'star1', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Locanda%20del%20Pilone%20Alba' }),
  place('alba-fine_dining-3', 'alba', 'fine_dining', 'Ventuno.1', 'Via Cuneo 8, 12051 Alba', '구시가의 피에몬테 요리 식당. 미쉐린 가이드 선정.', 'Piedmontese cooking in the old town. Listed in the MICHELIN Guide.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Ventuno.1%20Alba' }),
  place('alba-fine_dining-4', 'alba', 'fine_dining', 'Trattoria del Bollito', 'Via Don Giacomo Alberione 3/e, 12051 Alba', '피에몬테식 삶은 고기 요리 ‘볼리토 미스토’가 대표인 트라토리아. 미쉐린 가이드 선정.', 'A trattoria known for Piedmont’s bollito misto of boiled meats. Listed in the MICHELIN Guide.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Trattoria%20del%20Bollito%20Alba' }),
  place('bassano-del-grappa-fine_dining-1', 'bassano-del-grappa', 'fine_dining', 'Ca\' 7', 'Via Cunizza da Romano 4, 36061 Bassano del Grappa', '시내 북쪽의 해산물 레스토랑. 미쉐린 가이드 선정.', 'A seafood restaurant north of the centre. Listed in the MICHELIN Guide.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Ca%27%207%20Bassano%20del%20Grappa' }),
  place('rimini-fine_dining-1', 'rimini', 'fine_dining', 'Abocar Due Cucine', 'Via Carlo Farini 13, 47921 Rimini', '아르헨티나와 이탈리아 두 부엌을 섞은 구시가의 창작 요리 레스토랑. 미쉐린 1스타.', 'Creative cooking that blends Argentine and Italian kitchens, in the old town. One MICHELIN star.', { michelin: 'star1', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Abocar%20Due%20Cucine%20Rimini' }),
  place('rimini-fine_dining-2', 'rimini', 'fine_dining', 'Osteria de Börg', 'Via Forzieri 12, 47921 Rimini', '티베리우스 다리 건너 산 줄리아노 어부 동네의 로마냐 요리 식당. 미쉐린 빕 구르망.', 'Romagna cooking in the old fishermen’s quarter of San Giuliano, across the Bridge of Tiberius. MICHELIN Bib Gourmand.', { michelin: 'bib', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Osteria%20de%20B%C3%B6rg%20Rimini' }),
  place('rimini-fine_dining-3', 'rimini', 'fine_dining', 'Quartopiano', 'Via Chiabrera 34/c, 47924 Rimini', '건물 4층의 창작 요리 레스토랑. 미쉐린 가이드 선정.', 'Creative cooking on the fourth floor. Listed in the MICHELIN Guide.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Quartopiano%20Rimini' }),
  place('loreto-fine_dining-1', 'loreto', 'fine_dining', 'Andreina', 'Via Brodolini 2, 60025 Loreto', '셰프 에리코 레카나티의 현대 요리 레스토랑으로, 숯불 요리로 이름났습니다. 미쉐린 1스타.', 'Chef Errico Recanati’s modern cooking, famed for its open-fire grill. One MICHELIN star.', { michelin: 'star1', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Ristorante%20Andreina%20Loreto' }),
  place('l-aquila-fine_dining-1', 'l-aquila', 'fine_dining', 'FØRMA contemporary restaurant', 'Via Fortebraccio 53, 67100 L’Aquila', '구시가의 창작 요리 레스토랑. 미쉐린 가이드 선정.', 'Creative cooking in the old town. Listed in the MICHELIN Guide.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=F%C3%98RMA%20contemporary%20restaurant%20L%E2%80%99Aquila' }),
  place('sulmona-fine_dining-1', 'sulmona', 'fine_dining', 'Clemente', 'Piazza Santa Monica, 67039 Sulmona', '구시가 광장의 아브루초 전통 요리 식당. 미쉐린 빕 구르망.', 'Traditional Abruzzo cooking on a square in the old town. MICHELIN Bib Gourmand.', { michelin: 'bib', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Ristorante%20Clemente%20Sulmona' }),
  place('termoli-fine_dining-1', 'termoli', 'fine_dining', 'Svevia', 'Via Giudicato Vecchio 24, 86039 Termoli', '성벽 마을 안의 지중해 요리 식당. 미쉐린 가이드 선정.', 'Mediterranean cooking inside the walled old town. Listed in the MICHELIN Guide.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Ristorante%20Svevia%20Termoli' }),
  place('termoli-fine_dining-2', 'termoli', 'fine_dining', 'Federico II', 'Via Duomo 30, 86039 Termoli', '대성당 근처 구시가의 해산물 식당. 미쉐린 가이드 선정.', 'Seafood in the old town near the cathedral. Listed in the MICHELIN Guide.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Federico%20II%20Termoli' }),
  place('maratea-fine_dining-1', 'maratea', 'fine_dining', 'Taverna Rovita', 'Via Rovita 13, 85046 Maratea', '구시가 골목의 바실리카타 요리 식당. 미쉐린 가이드 선정.', 'Basilicata cooking in a lane of the old village. Listed in the MICHELIN Guide.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Taverna%20Rovita%20Maratea' }),
  place('reggio-calabria-fine_dining-1', 'reggio-calabria', 'fine_dining', 'La Ristobottega', 'Via Vittorio Veneto 46A, 89121 Reggio Calabria', '칼라브리아 재료로 만드는 지역 요리 식당. 미쉐린 가이드 선정.', 'Calabrian cooking from regional produce. Listed in the MICHELIN Guide.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=La%20Ristobottega%20Reggio%20Calabria' }),
  place('reggio-calabria-fine_dining-2', 'reggio-calabria', 'fine_dining', 'L\'A Gourmet L\'Accademia', 'Largo Cristoforo Colombo 6, 89125 Reggio Calabria', '해안 산책로 옆의 해산물 레스토랑. 미쉐린 가이드 선정.', 'A seafood restaurant beside the seafront promenade. Listed in the MICHELIN Guide.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=L%27A%20Gourmet%20L%27Accademia%20Reggio%20Calabria' }),
]
