import { place } from './placeFactory'
import type { Place } from '../types'

export const placesPTExtra: Place[] = [
  // —— lisbon ——
  place('lisbon-fine_dining-1', 'lisbon', 'fine_dining', 'Belcanto', 'Rua Serpa Pinto 10A, 1200-410 Lisbon, Portugal', '셰프 주제 아빌레즈의 미쉐린 2스타 레스토랑. 일·월요일은 쉽니다.', 'Two-Michelin-star restaurant of chef José Avillez; closed Sundays and Mondays.', { michelin: 'star2' }),
  place('lisbon-fine_dining-2', 'lisbon', 'fine_dining', 'Time Out Market stalls', 'Praça D. Luís I 49, 1200-479 Lisbon, Portugal', '히베이라 시장 안의 푸드홀. 리스본 유명 셰프와 식당의 메뉴를 한곳에서 맛볼 수 있습니다.', 'Food hall in the Mercado da Ribeira bringing together stalls from well-known Lisbon chefs and restaurants.', { image: '/places/lisbon-fine_dining-2.jpg' }),
  place('lisbon-fine_dining-3', 'lisbon', 'fine_dining', 'Cervejaria Ramiro', 'Avenida Almirante Reis 1, 1150-007 Lisbon, Portugal', '1950년대부터 이어온 해산물 맥주집. 마늘 새우와 조개 요리가 유명하고 월요일은 쉽니다.', 'Seafood beer hall since the 1950s, famous for garlic prawns and clams; closed Mondays.', { image: '/places/lisbon-fine_dining-3.jpg' }),
  place('lisbon-fine_dining-4', 'lisbon', 'fine_dining', 'A Cevicheria', 'Rua Dom Pedro V 129, 1250-096 Lisbon, Portugal', '프린시프 헤알의 세비체 전문 레스토랑.', 'Ceviche restaurant in Príncipe Real.', { image: '/places/lisbon-fine_dining-4.jpg' }),
  place('lisbon-fine_dining-5', 'lisbon', 'fine_dining', 'Prado', 'Travessa das Pedras Negras 2, 1100-404 Lisbon, Portugal', '농장에서 식탁까지를 내세운 계절 요리 레스토랑. 나눠 먹는 작은 접시를 내고 미쉐린 가이드에 실려 있습니다.', 'Farm-to-table restaurant with seasonal sharing plates; listed in the MICHELIN Guide.'),
  place('lisbon-bakery-1', 'lisbon', 'bakery', 'Pastéis de Belém', 'Rua de Belém 84-92, 1300-085 Lisbon, Portugal', '1837년부터 수도원 비법으로 파스텔 드 벨렝(에그타르트)을 구워 온 원조 가게.', 'The original home of the pastel de Belém custard tart, baking from a monastery recipe since 1837.', { image: '/places/lisbon-bakery-1.jpg' }),
  place('lisbon-bakery-2', 'lisbon', 'bakery', 'Manteigaria', 'Rua do Loreto 2, 1200-108 Lisboa', '시아두 1호점. 20분마다 갓 구운 나타가 나옵니다.', 'The original Chiado shop, with fresh pastéis de nata every twenty minutes.', { image: '/places/lisbon-bakery-2.jpg' }),
  place('lisbon-bakery-3', 'lisbon', 'bakery', 'A Padaria Portuguesa (Chiado)', 'Rua Garrett 23, 1200-203 Lisboa', '로컬 베이커리 체인.', 'Local bakery chain.', { image: '/places/lisbon-bakery-3.jpg' }),
  place('lisbon-bakery-4', 'lisbon', 'bakery', 'Fábrica da Nata', 'Centro Colombo, Avenida Lusíada (Piso 2, Loja 091), 1500-392 Lisbon, Portugal', '콜롬부 쇼핑센터의 파스텔 드 나타 체인 지점. 따뜻한 나타를 냅니다.', 'Colombo shopping-centre branch of a pastel de nata chain, serving them warm.', { image: '/places/lisbon-bakery-4.jpg' }),
  place('lisbon-bakery-5', 'lisbon', 'bakery', 'Pastelaria O Careca', 'R. Duarte Pacheco Pereira 11D, 1400-139 Lisboa', '1954년부터 헤스텔루에서 영업해 온 빵집. 크루아상이 유명해 번호표를 뽑고 기다리며 화요일은 쉽니다.', 'Restelo bakery open since 1954, famous for croissants with a numbered-ticket queue; closed Tuesdays.', { image: '/places/lisbon-bakery-5.jpg' }),
  place('lisbon-cafe-1', 'lisbon', 'cafe', 'Café A Brasileira', 'Rua Garrett 120/122, 1200-273 Lisbon, Portugal', '1905년 문을 연 시아두의 역사적인 카페. 시인 페소아 동상이 앞에 있습니다.', 'Historic Chiado café opened in 1905, with the statue of poet Fernando Pessoa outside.', { image: '/places/lisbon-cafe-1.jpg' }),
  place('lisbon-cafe-3', 'lisbon', 'cafe', 'Fabrica Coffee Roasters', 'Rua das Portas de Santo Antão 136, 1150-269 Lisbon, Portugal', '리스본 스페셜티 커피 로스터리의 원조로 꼽히는 카페. 헤스타우라도르스 근처에 있습니다.', 'Seen as Lisbon\'s original specialty coffee roaster, near Restauradores.', { image: '/places/lisbon-cafe-3.jpg' }),
  place('lisbon-cafe-4', 'lisbon', 'cafe', 'Dear Breakfast', 'Rua das Gaivotas 17, 1200-336 Lisbon, Portugal', '2017년 문을 연 옛 창고 건물의 아침 식사 전문점. 에그 베네딕트 등 달걀 요리가 중심입니다.', 'Breakfast spot opened in 2017 in a former palace warehouse, centred on eggs Benedict and other egg dishes.'),
  place('lisbon-cafe-5', 'lisbon', 'cafe', 'Buna Specialty Coffee', 'Rua do Poço dos Negros 168, 1200-267 Lisboa', '포르투갈에서 처음 니트로 콜드브루를 낸 스페셜티 커피숍. 28번 트램 옆 모퉁이에 있습니다.', 'Specialty coffee shop that was first in Portugal to serve nitro cold brew, on a corner by the 28 tram.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Buna%20Lisboa&query_place_id=ChIJNwrP1Fc1GQ0Rh_wL-CRnKBQ' }),
  place('lisbon-korean-1', 'lisbon', 'korean', 'Pabul', 'Rua do Crucifixo 30, Lisboa', '바이샤의 한식당. 채식 메뉴도 있습니다.', 'Korean restaurant in the Baixa, with vegetarian options.'),
  place('lisbon-korean-2', 'lisbon', 'korean', 'Busan Table BBQ', 'Fontes Pereira de Melo 3E, 1050-115 Lisboa', '테이블 숯불에 직접 구워 먹는 한국식 바비큐. 와규가 대표입니다.', 'Korean barbecue with charcoal grills at the table; wagyu is the highlight.'),
  place('lisbon-korean-3', 'lisbon', 'korean', 'King Kimchi', 'Rua Latino Coelho 10A, 1050-136 Lisboa', '숯불 테이블 바비큐 한식당. 불고기와 삼겹살을 냅니다.', 'Korean charcoal table-barbecue restaurant with bulgogi and samgyeopsal.'),

  // —— porto ——
  place('porto-fine_dining-1', 'porto', 'fine_dining', 'dop', 'Largo de São Domingos 16, 4050-545 Porto', '리베이라 근처의 미쉐린 1스타 레스토랑. 일·월요일은 쉽니다.', 'One-Michelin-star restaurant near the Ribeira; closed Sundays and Mondays.', { michelin: 'star1' }),
  place('porto-fine_dining-2', 'porto', 'fine_dining', 'Dona Francesinha Porto Coliseu', 'R. de Passos Manuel 245, 4000-385 Porto', '프란세지냐를 내는 포르투의 식당.', 'Porto restaurant serving francesinha.'),
  place('porto-fine_dining-3', 'porto', 'fine_dining', 'Café Santiago', 'Rua Passos Manuel 226, 4000-382 Porto', '1959년부터 프란세지냐를 내는 식당.', 'Restaurant serving francesinha since 1959.'),
  place('porto-fine_dining-4', 'porto', 'fine_dining', 'Bufete Fase', 'R. de Santa Catarina 1147, 4000-457 Porto', '프란세지냐를 내는 작은 식당.', 'Small restaurant serving francesinha.'),
  place('porto-fine_dining-5', 'porto', 'fine_dining', 'Cantina 32', 'R. das Flores 32, 4050-262 Porto', '트렌디한 지중해·포르투갈 퓨전 다이닝.', 'Trendy Mediterranean-Portuguese fusion dining.', { image: '/places/porto-fine_dining-5.jpg' }),
  place('porto-bakery-1', 'porto', 'bakery', 'Manteigaria', 'Rua de Alexandre Braga 24, 4000-049 Porto, Portugal', '파스텔 드 나타를 굽는 포르투의 빵집.', 'Porto bakery baking pastéis de nata.'),
  place('porto-bakery-2', 'porto', 'bakery', 'Castro - Atelier de Pastéis de Nata', 'Rua de Mouzinho da Silveira 61, 4050-420 Porto', '따뜻하게 갓 구운 파스텔 드 나타 전문점.', 'Specialist in warm, freshly baked pastéis de nata.'),
  place('porto-bakery-3', 'porto', 'bakery', 'Confeitaria do Bolhão', 'Rua Formosa 339, 4000-252 Porto', '1919년부터 이어온 역사적 제과점.', 'Historic pastry shop since 1919.', { image: '/places/porto-bakery-3.jpg' }),
  place('porto-bakery-4', 'porto', 'bakery', 'My Green Pastry', 'Praça da República 195, 4050-498 Porto', '비건·글루텐프리 페이스트리 전문점.', 'Vegan and gluten-free pastry specialist.'),
  place('porto-cafe-1', 'porto', 'cafe', 'Combi Coffee', 'Rua do Morgado de Mateus nº29, 4000-334 Porto, Portugal', '봉핑 지구의 스페셜티 커피숍.', 'Specialty coffee shop in the Bonfim neighbourhood.', { image: '/places/porto-cafe-1.jpg' }),
  place('porto-cafe-3', 'porto', 'cafe', "C'Alma Specialty Coffee Room", 'R. de Passos Manuel 44, 4000-381 Porto', '역사적 건물 안 스페셜티 커피룸.', 'Specialty coffee room inside a historic building.'),
  place('porto-cafe-4', 'porto', 'cafe', 'Mesa 325', 'Avenida de Camilo 325, 4300-096 Porto', '봉핑 지구의 초기 스페셜티 커피숍.', "One of Porto's early specialty coffee shops in Bonfim."),
  place('porto-cafe-5', 'porto', 'cafe', 'Kiwa Cafe', 'Rua de Anselmo Braamcamp, 4000-224 Porto, Portugal', '말차와 티, 스페셜티 커피 전문점.', 'Specialist in matcha, tea and specialty coffee.'),
  place('porto-korean-1', 'porto', 'korean', 'Ondo Korean Kitchen', 'Rua de Sao Vitor 148, 4000-512 Porto', '비빔밥·치킨·떡볶이 등 정통·분식 메뉴.', 'Traditional and bunsik menu — bibimbap, fried chicken, tteokbokki.'),
  place('porto-korean-2', 'porto', 'korean', 'Han Table Barbecue', 'Rua do Almada 267, 4000-407 Porto', '합리적 가격의 한국식 바베큐.', 'Reasonably priced Korean barbecue.'),
  place('porto-korean-5', 'porto', 'korean', 'Seoulstice', 'Rua De Miguel Bombarda 319, 4050-381 Porto', '한국식 길거리 음식과 분식.', 'Korean street food and bunsik.'),

  // —— sintra ——
  place('sintra-fine_dining-1', 'sintra', 'fine_dining', 'Taberna Criativa', 'Av. Heliodoro Salgado 26, 2710-335 Sintra', '제철 재료의 촛불 레스토랑.', 'Candle-lit restaurant with seasonal dishes.'),
  place('sintra-fine_dining-2', 'sintra', 'fine_dining', 'Incomum by Luís Santos', 'Rua Dr. Alfredo da Costa 22, 2710-523 Sintra', '셰프 루이스 산투스의 캐주얼 레스토랑. 해산물 창작 요리를 냅니다.', 'Casual restaurant of chef Luís Santos serving creative seafood dishes.'),
  place('sintra-fine_dining-3', 'sintra', 'fine_dining', 'Dom Pipas', 'R. João de Deus 62, 2710-579 Sintra', '신트라역 근처의 가족 운영 포르투갈 식당. 바칼랴우 콩 나타스가 있습니다.', 'Family-run Portuguese restaurant near Sintra station serving bacalhau com natas.'),
  place('sintra-fine_dining-4', 'sintra', 'fine_dining', 'Tacho Real', 'Rua da Ferraria 4, 2710-555 Sintra', '17세기 건물의 구시가 식당. 대구 요리와 스테이크가 있습니다.', 'Old Town restaurant in a 17th-century building with cod dishes and steaks.', { image: '/places/sintra-fine_dining-4.jpg' }),
  place('sintra-bakery-1', 'sintra', 'bakery', 'Casa Piriquita', 'Rua das Padarias 1, 2710-603 Sintra', '1862년 문을 연 신트라의 제과점. 트라베세이루가 있습니다.', 'Sintra pastry shop founded in 1862, with travesseiros.', { image: '/places/sintra-bakery-1.jpg', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Piriquita%20Sintra&query_place_id=ChIJm0Z7GcDaHg0R4p03v1R9HKo' }),
  place('sintra-bakery-2', 'sintra', 'bakery', 'Fábrica das Verdadeiras Queijadas da Sapa', 'Volta do Duche 12, 2710-631 Sintra', '1756년부터 손으로 케이자다를 만들어온 신트라의 유서 깊은 제과점 겸 티룸.', 'Historic Sintra bakery and tea room hand-making queijadas since 1756.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Queijadas%20da%20Sapa&query_place_id=ChIJNdfCQ5XaHg0R9lIifYZOUYE' }),
  place('sintra-bakery-3', 'sintra', 'bakery', 'Casa do Preto', 'Estrada Chão de Meninos 40, 2710-194 Sintra', '1931년 문을 연 제과점. 트라베세이루와 케이자다가 있습니다.', 'Pastry shop open since 1931 with travesseiros and queijadas.'),
  place('sintra-cafe-1', 'sintra', 'cafe', 'Fábrica da Nata', 'Praça da República 6, 2710-616 Sintra', '포르투갈의 파스텔 드 나타 전통을 알리는 신트라의 카페', 'Sintra cafe dedicated to sharing Portugal\'s pastel de nata heritage'),
  place('sintra-cafe-2', 'sintra', 'cafe', 'Café Saudade', 'Av. Dr. Miguel Bombarda 6, 2710-590 Sintra', '1888년 케이자다 공장 건물을 고친 카페. 브런치와 차·커피가 있습니다.', 'Café in a restored 1888 queijada factory, serving brunch, tea and coffee.', { image: '/places/sintra-cafe-2.jpg' }),
  place('sintra-cafe-3', 'sintra', 'cafe', 'Garagem Café', 'Alameda Combatentes da Grande Guerra 12 A, 2710-426 Sintra', '신트라 기차역 인근, 성과 마을 전망을 즐길 수 있는 아늑한 에스프레소 바 겸 브런치 카페.', 'Cozy espresso bar and brunch café near Sintra train station with views of the castle and town.'),

  // —— faro ——
  place('faro-fine_dining-1', 'faro', 'fine_dining', 'Ria Formosa', 'Praça D. Francisco Gomes 2, 4º Andar, 8000-168 Faro', '호텔 파루 4층의 레스토랑. 마리나와 석호가 보이는 테라스에서 지중해·국제 요리를 냅니다.', 'Restaurant on the fourth floor of Hotel Faro, with a terrace over the marina and lagoon and Mediterranean dishes.'),
  place('faro-fine_dining-2', 'faro', 'fine_dining', 'Restaurante XIC', 'Rua Doutor Cândido Guerreiro 44-A, 8000-319 Faro', '시장 근처의 포르투갈 가정식 식당. 프란세지냐가 대표이고 화요일은 쉽니다.', 'Portuguese home-cooking restaurant near the market, best known for its francesinha; closed Tuesdays.'),
  place('faro-bakery-2', 'faro', 'bakery', 'Demo Urban Bakery', 'Rua Conselheiro Bivar 6, 8000-255 Faro', '저온 발효 빵과 프랑스식 페이스트리를 내는 구시가 빵집. 비건 메뉴도 있습니다.', 'Central bakery with slow-fermented bread and French-style pastries, plus vegan options.'),
  place('faro-cafe-2', 'faro', 'cafe', 'Chelsea Coffee & Brunch', 'Rua Dom Francisco Gomes 9, 8000-283 Faro', '구시가의 브런치 카페. 샥슈카와 비건 베이글, 스무디 볼을 내고 매일 엽니다.', 'Old-town brunch café with shakshuka, vegan bagels and smoothie bowls; open daily.'),

  // —— coimbra ——
  place('coimbra-fine_dining-2', 'coimbra', 'fine_dining', 'Zé Manel dos Ossos', 'Beco do Forno 12, 3000-192 Coimbra', '테이블 예닐곱 개의 작은 타스카. 돼지갈비 요리가 대표이고 예약을 받지 않으며 일요일은 쉽니다.', 'Tiny tasca of six or seven tables famous for pork ribs; no reservations, closed Sundays.'),
  place('coimbra-fine_dining-3', 'coimbra', 'fine_dining', 'Dux Taberna Urbana', 'R. Dr. Manuel Rodrigues 39, 3000-229 Coimbra', '바이샤의 타베르나. 다양한 페티스쿠와 오늘의 메뉴로 인기라 점심엔 예약을 권합니다.', 'Baixa tavern popular for its petiscos and dish of the day; book for lunch.'),
  place('coimbra-korean-1', 'coimbra', 'korean', 'Gangnam Korean BBQ', 'Praça do Comércio 12, Coimbra', '테이블 그릴에서 직접 구워 먹는 코임브라의 한국식 바비큐.', 'Korean barbecue in Coimbra where you grill at the table.', { image: '/places/coimbra-korean-1.jpg' }),
  place('coimbra-bakery-2', 'coimbra', 'bakery', 'Pastelaria Briosa', 'R. Ferreira Borges 211, 3000-180 Coimbra', '1955년 문을 연 바이샤의 제과점. 파스텔 드 텐투갈과 파스텔 드 산타 클라라가 대표입니다.', 'Baixa pastry shop opened in 1955, known for pastel de Tentúgal and pastel de Santa Clara.'),
  place('coimbra-cafe-1', 'coimbra', 'cafe', 'Café Santa Cruz', 'Praça 8 de Maio 4, 6, 7, 3000-300 Coimbra, Portugal', '1923년부터 옛 산타 크루즈 교회 건물에서 영업해 온 역사적인 카페. 파두 공연이 열립니다.', 'Historic café open since 1923 in the former Santa Cruz church building, with fado nights.', { image: '/places/coimbra-cafe-1.jpg' }),
  place('coimbra-cafe-2', 'coimbra', 'cafe', 'Nau Coffee - Specialty Coffee', 'Rua Borges Carneiro 64, 3000-079 Coimbra', '2024년 초 문을 연 스페셜티 커피숍. 토스트와 직접 만든 케이크를 냅니다.', 'Specialty coffee shop opened in early 2024, with toasts and homemade cakes.'),

  // —— funchal ——
  place('funchal-fine_dining-1', 'funchal', 'fine_dining', 'Il Gallo D\'Oro', 'Estrada Monumental 147, São Martinho, 9004-532 Funchal', '마데이라의 미쉐린 2스타 레스토랑. 화~토 저녁에 엽니다.', 'Two-Michelin-star restaurant in Madeira; Tuesday to Saturday evenings.', { michelin: 'star2', image: '/places/funchal-fine_dining-1.jpg' }),
  place('funchal-fine_dining-2', 'funchal', 'fine_dining', 'Restaurante Dos Combatentes', 'Rua Ivens 1-2, 9000-046 Funchal', '가족이 운영하는 푼샬 중심가의 전통 식당. 갈치와 에스페타다를 내고 일요일은 쉽니다.', 'Family-run traditional restaurant in central Funchal serving scabbardfish and espetada; closed Sundays.', { image: '/places/funchal-fine_dining-2.jpg' }),
  place('funchal-fine_dining-3', 'funchal', 'fine_dining', 'Marisqueira O Barqueiro', 'Rua Ponta da Cruz - Centro Comercial CentroMar, 9000-103 Funchal', '카보 지랑 쪽 노을이 보이는 해산물 식당. 모둠 해산물과 마늘 버터 삿갓조개가 인기입니다.', 'Seafood restaurant with sunset views towards Cabo Girão; mixed seafood platters and limpets in garlic butter are favourites.'),
  place('funchal-bakery-1', 'funchal', 'bakery', 'Padaria Pastelaria Mariazinha', 'R. Conde Carvalhal 125b, 9060-399 Funchal, Portugal', '1955년 마리아지냐의 이름을 딴 푼샬의 빵집. 파스텔 드 나타와 케이자다가 인기이고 늦게까지 엽니다.', 'Funchal bakery named after the baker Mariazinha (1955), popular for pastéis de nata and queijadas, open late.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Padaria%20Pastelaria%20Mariazinha&query_place_id=ChIJywOA6xdgYAwRDIk_JfxpyaU' }),
  place('funchal-bakery-2', 'funchal', 'bakery', 'Fábrica Santo António', 'Travessa do Forno 27-29, 9000-079 Funchal', '1893년 문을 연 마데이라 최초의 비스킷 공장 겸 가게. 사탕수수 꿀 케이크(볼루 드 멜)가 대표입니다.', 'Madeira\'s first biscuit factory and shop, founded in 1893, famous for bolo de mel sugarcane-honey cake.'),
  place('funchal-cafe-1', 'funchal', 'cafe', 'Maia Coffee Shop', 'Zarco N°25, São Martinho, 9000-023 Funchal, Portugal', '모퉁이의 작은 스페셜티 커피숍. 콜드브루와 말차가 인기이고 일요일은 쉽니다.', 'Small corner specialty coffee shop; cold brew and matcha are popular; closed Sundays.'),

  // —— lagos ——
  place('lagos-fine_dining-1', 'lagos', 'fine_dining', 'Don Sebastião', 'Rua 25 de Abril 20-22, 8600 Lagos', '1979년부터 구시가에서 영업해 온 포르투갈 레스토랑. 테이블에서 생선을 골라 요리해 주고 미쉐린 가이드에 실려 있습니다.', 'Portuguese restaurant in the old town since 1979, where fresh fish is shown at the table; listed in the MICHELIN Guide.'),
  place('lagos-fine_dining-2', 'lagos', 'fine_dining', 'Casinha do Petisco', 'R. da Oliveira 51, 8600-700 Lagos', '해산물 카타플라나로 유명한 작은 식당. 현금만 받고 예약을 권합니다.', 'Small restaurant famous for seafood cataplana; cash only, booking advised.'),
  place('lagos-fine_dining-3', 'lagos', 'fine_dining', 'Adega Típica A Forja', 'R. dos Ferreiros 17, 8600-330 Lagos', '\'파란 문\'으로 불리는 가족 운영 식당. 생선을 골라 구워 먹고 조개 카타플라나가 인기입니다.', 'Family-run \'blue door\' restaurant where you pick your fish; the clam cataplana is popular.'),
  place('lagos-bakery-1', 'lagos', 'bakery', 'Pastelaria Algarve', 'Rua da Porta de Portugal 89, 8600-701 Lagos, Portugal', '큼직한 파스텔 드 나타로 알려진 라고스의 전통 제과점. 현금만 받고 일요일은 쉽니다.', 'Traditional Lagos pastry shop known for big pastéis de nata; cash only, closed Sundays.'),
  place('lagos-bakery-2', 'lagos', 'bakery', 'Padaria Central', 'Rua 1º de Maio 27-29, 8600-757 Lagos', '1926년 문을 연 것으로 알려진 구시가 빵집. 빵과 나타, 아몬드 과자를 내고 일요일은 쉽니다.', 'Old-town bakery said to date from 1926, with bread, pastéis de nata and almond biscuits; closed Sundays.'),
  place('lagos-cafe-1', 'lagos', 'cafe', 'The Studio: Coffee Roaster & Brunch Cafe', 'Rua Soeiro da Costa 20, 8600-624 Lagos, Portugal', '직접 원두를 볶는 브런치 카페. 아보카도 토스트와 비건 메뉴가 있고 원격 근무자가 많이 찾습니다.', 'Brunch café roasting its own coffee, with avocado toast and vegan options, popular with remote workers.'),
  place('lagos-cafe-2', 'lagos', 'cafe', 'Coffee & Waves', 'Travessa do Cotovelo 10, 8600-631 Lagos', '서핑 테마의 스페셜티 커피숍. 비건 바나나 브레드와 토스트가 있고 일요일은 쉽니다.', 'Surf-themed specialty coffee shop with vegan banana bread and toasts; closed Sundays.'),

  // —— cascais ——
  place('cascais-fine_dining-1', 'cascais', 'fine_dining', 'Fortaleza do Guincho', 'Estrada do Guincho, 2750-642 Cascais', '기뉴 해안 17세기 요새 호텔의 미쉐린 1스타 레스토랑.', 'Michelin one-star restaurant in a 17th-century fortress hotel on the Guincho coast.', { michelin: 'star1', image: '/places/cascais-fine_dining-1.jpg', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Restaurante%20Fortaleza%20do%20Guincho&query_place_id=ChIJ_ThKLADDHg0Rvy71LDjIqwg' }),
  place('cascais-fine_dining-2', 'cascais', 'fine_dining', 'Mar do Inferno', 'Av. Rei Humberto II de Itália, 2750-800 Cascais', '보카 두 인페르누 바위 옆의 가족 운영 해산물 식당. 대서양이 보이는 테라스가 있고 수요일은 쉽니다.', 'Family-run seafood restaurant by the Boca do Inferno cliffs, with an Atlantic-view terrace; closed Wednesdays.'),
  place('cascais-cafe-1', 'cascais', 'cafe', 'Euphoria Specialty', 'Rua Afonso Sanches 12, 2750-282 Cascais, Portugal', '바닷가 근처의 브런치 카페. 스무디 볼과 토스트, 비건 메뉴가 있습니다.', 'Brunch café near the waterfront with smoothie bowls, toasts and vegan options.'),
  place('cascais-cafe-2', 'cascais', 'cafe', 'Kafeine Cascais', 'Marina de Cascais, Loja 42, 2750-800 Cascais', '카스카이스 마리나의 스페셜티 커피·브런치 카페. 저녁엔 칵테일과 스테이크도 냅니다.', 'Specialty coffee and brunch café at Cascais Marina, with cocktails and steaks in the evening.'),

  // —— aveiro ——
  place('aveiro-fine_dining-1', 'aveiro', 'fine_dining', 'Salpoente', 'Antigo Cais de S. Roque 83, 3800-256 Aveiro', '옛 소금 창고 두 채를 개조한 레스토랑. 셰프 두아르트 에이라가 석호 식재료로 요리하고 미쉐린 가이드에 실려 있습니다.', 'Restaurant in two former salt warehouses where chef Duarte Eira cooks with lagoon produce; listed in the MICHELIN Guide.'),
  place('aveiro-fine_dining-2', 'aveiro', 'fine_dining', 'Restaurante O Bairro', 'Largo da Praça do Peixe 24, 3800-243 Aveiro', '생선 시장 광장 옆의 모던 포르투갈 레스토랑. 해산물 밥과 리소토가 대표입니다.', 'Modern Portuguese restaurant by the old fish-market square, known for seafood rice and risottos.'),
  place('aveiro-bakery-2', 'aveiro', 'bakery', 'Confeitaria Peixinho', 'R. de Coimbra 9, 3810-086 Aveiro', '1856년부터 이어온 아베이루에서 가장 오래된 제과점 중 하나. 명물 오부스 몰레스로 유명합니다.', 'One of Aveiro\'s oldest pastry shops, dating from 1856 and famous for ovos moles.', { image: '/places/aveiro-bakery-2.jpg' }),
  place('aveiro-cafe-2', 'aveiro', 'cafe', 'Porta do Café', 'Rua de Luís Cipriano 23, 3810-128 Aveiro', '주인이 직접 내리는 스페셜티 커피숍. 귀리 우유 갈랑과 파스텔 드 나타가 있고 일요일은 쉽니다.', 'Specialty coffee shop where the owner is the barista; oat-milk galão and pastéis de nata; closed Sundays.'),

  // —— fatima ——
  place('fatima-fine_dining-1', 'fatima', 'fine_dining', 'Tia Alice', 'Avenida Irmã Lúcia de Jesus 152, 2495-557 Fátima', '성지에서 2km 떨어진 옛집의 전통 포르투갈 레스토랑. 바칼라우와 새끼염소 구이가 대표이고 미쉐린 가이드에 실려 있습니다.', 'Traditional Portuguese restaurant in an old house 2 km from the shrine, known for bacalhau and roast kid; listed in the MICHELIN Guide.'),
  place('fatima-fine_dining-2', 'fatima', 'fine_dining', 'A Tasquinha', 'Rua dos Monfortinos 18, 2495-446 Fátima', '푸짐한 포르투갈 가정식을 내는 오래된 식당.', 'Long-standing restaurant serving generous Portuguese home cooking.'),
  place('fatima-cafe-1', 'fatima', 'cafe', 'Apollo Caffé', 'Rua Jacinta Marto 10, 2495-450 Fátima, Portugal', '파티마 성지 근처의 카페 겸 레스토랑. 포르투갈·국제 요리와 젤라토를 냅니다.', 'Café-restaurant near the Fátima shrine with Portuguese and international dishes and gelato.'),

  // —— evora ——
  place('evora-fine_dining-1', 'evora', 'fine_dining', 'Origens Restaurant', 'Rua de Burgos 10, 7000-863 Évora', '구시가 골목의 비스트로. 알렌테주 전통을 현대적으로 풀고 미쉐린 가이드에 실려 있습니다.', 'Bistro on an old-town lane giving Alentejo traditions a modern take; listed in the MICHELIN Guide.'),
  place('evora-fine_dining-2', 'evora', 'fine_dining', 'Restaurante Fialho', 'Travessa das Mascarenhas 14, 7000-557 Évora', '1945년부터 3대째 이어온 알렌테주 요리 식당. 메추라기·자고새 요리와 수도원 디저트가 있고 월요일은 쉽니다.', 'Alentejo restaurant run by the same family since 1945, with partridge dishes and convent desserts; closed Mondays.'),
  place('evora-fine_dining-3', 'evora', 'fine_dining', 'Botequim da Mouraria', 'Rua da Mouraria 16A, 7000-585 Évora', '부부가 운영하는 9석 남짓 카운터 식당. 알렌테주 요리와 와인이 좋고 예약을 받지 않습니다.', 'Couple-run counter restaurant of about nine seats with Alentejo food and good wine; no reservations.'),
  place('evora-fine_dining-4', 'evora', 'fine_dining', 'Dom Joaquim', 'Rua dos Penedos 6, 7000-531 Évora, Portugal', '알렌테주 전통 요리에 현대적 터치를 더한 레스토랑. 수녀원 레시피 푸딩이 있고 미쉐린 가이드에 실려 있습니다.', 'Alentejo cooking with a modern touch and a convent-recipe pudding; listed in the MICHELIN Guide.'),
  place('evora-bakery-1', 'evora', 'bakery', 'Pastelaria Conventual Pão de Rala', 'Rua do Cicioso 47, 7000-658 Évora, Portugal', '에보라의 수도원 과자 전문점. 이름이 된 파웅 드 할라를 내고 좌석은 몇 개뿐입니다.', 'Évora shop for convent sweets, including its namesake pão de rala; only a few tables.'),
  place('evora-bakery-2', 'evora', 'bakery', 'The Bakery Lounge', 'R. de Burgos 6, 7000-863 Évora', '토스트·베이글·볼을 내는 아침·점심 카페. 현금만 받는다는 후기가 있습니다.', 'Breakfast and lunch café with toasts, bagels and bowls; reviews say cash only.'),
  place('evora-cafe-1', 'evora', 'cafe', 'Do Largo', 'Largo de Álvaro Velho 5, 7000-799 Évora, Portugal', '아늑한 지중해풍 카페. 비건·글루텐 프리 메뉴가 있고 월요일은 쉽니다.', 'Cosy Mediterranean-style café with vegan and gluten-free options; closed Mondays.'),

  // —— obidos ——
  place('obidos-fine_dining-2', 'obidos', 'fine_dining', 'A Nova Casa de Ramiro', 'Rua Porta do Vale, 2510-046 Óbidos', '성벽 근처의 포르투갈 전통 식당.', 'Traditional Portuguese restaurant near the town walls.'),
  place('obidos-bakery-1', 'obidos', 'bakery', 'Pastelaria Dom Afonso', 'R. Direita 113, 2510-057 Óbidos, Portugal', '커피와 케이크가 있는 오비두스의 카페.', 'Óbidos café with coffee and cakes.'),

  // —— braga ——
  place('braga-fine_dining-2', 'braga', 'fine_dining', 'Cozinha da Sé', 'Rua D. Frei Caetano Brandão 129, 4700-031 Braga', '대성당 근처의 미뉴 지방 요리 레스토랑. 새끼염소 구이가 대표이고 미쉐린 가이드에 실려 왔습니다.', 'Minho-cooking restaurant near the cathedral, known for roast kid and listed in the MICHELIN Guide.'),
  place('braga-fine_dining-3', 'braga', 'fine_dining', 'Restaurante Cruz Sobral', 'Campo das Hortas 7-8, 4700-210 Braga', '1926년부터 가족이 운영하는 장작 화덕 식당. 바칼라우 아 브라가와 오리밥이 대표입니다.', 'Family-run wood-oven restaurant since 1926, known for bacalhau à Braga and duck rice.'),
  place('braga-fine_dining-4', 'braga', 'fine_dining', 'Félix Taberna', 'Largo da Praça Velha 18, 4700-435 Braga', '포르타 노바 아치 옆의 전통 타베르나. 바칼라우와 오리밥을 냅니다.', 'Traditional tavern by the Porta Nova arch, serving bacalhau and duck rice.'),

  place('braga-bakery-1', 'braga', 'bakery', 'Pastelaria Ferreira Capa', 'R. dos Capelistas 45, 4700-307 Braga, Portugal', '100년 가까운 역사의 빵집 겸 레스토랑. 전통 페이스트리와 브런치를 냅니다.', 'Bakery and restaurant of nearly 100 years, with traditional pastries and brunch.'),
  place('braga-bakery-2', 'braga', 'bakery', 'Frigideiras do Cantinho', 'Largo São João do Souto 1, 4700-326 Braga', '1796년부터 같은 자리에서 영업해 온 브라가에서 가장 오래된 가게. 고기를 넣은 페이스트리 프리지데이라가 대표입니다.', 'Braga\'s oldest business, trading on the same spot since 1796, famous for the meat-filled frigideira pastry.'),
  place('braga-cafe-1', 'braga', 'cafe', 'Nordico Coffee Shop', 'Rua do Anjo 90A, 4700-305 Braga, Portugal', '브라가 스페셜티 커피의 선구자로 꼽히는 북유럽풍 카페. 뒷마당 테라스와 브런치가 있습니다.', 'Scandinavian-style café seen as Braga\'s specialty-coffee pioneer, with a back courtyard and brunch.'),
  place('braga-cafe-2', 'braga', 'cafe', 'Café A Brasileira', 'Largo do Barão de São Martinho, 4700-306 Braga', '1907년 3월 문을 연 브라가의 역사적인 카페. 독재 시절 반정부 인사들의 모임 장소였습니다.', 'Historic café opened in March 1907, once a meeting place of the opposition to the Salazar regime.', { image: '/places/braga-cafe-2.jpg', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=A%20Brasileira%20Braga&query_place_id=ChIJo9sg-sH-JA0R7aNxIFwCWVY' }),

  // —— nazare ——
  place('nazare-fine_dining-1', 'nazare', 'fine_dining', 'Pangeia Restaurante', 'Rua Abel da Silva 50, 2450-060 Nazaré', '대서양이 보이는 나자레의 레스토랑.', 'Nazaré restaurant with Atlantic views.'),
  place('nazare-fine_dining-2', 'nazare', 'fine_dining', 'Marisqueira O Casalinho', 'Praça Sousa Oliveira 7, 2450-159 Nazaré', '랍스터 해산물 밥을 내는 나자레의 해산물 식당.', 'Nazaré seafood restaurant serving seafood rice with lobster.'),
  place('nazare-bakery-1', 'nazare', 'bakery', 'Pastelaria Arcádia', 'R. Mouzinho de Albuquerque 25, 2450-256 Nazaré, Portugal', '페이스트리를 굽는 나자레의 제과점.', 'Nazaré pastry shop.'),
  place('nazare-cafe-1', 'nazare', 'cafe', 'Village Brunch & Coffee', 'Praça Sousa Oliveira nº25, 2450-159 Nazaré, Portugal', '모던한 실내의 나자레 브런치 커피숍.', 'Nazaré brunch coffee shop with a modern interior.'),

  // —— guimaraes ——
  place('guimaraes-fine_dining-1', 'guimaraes', 'fine_dining', 'A Cozinha por António Loureiro', 'Largo do Serralho 4, 4800-472 Guimarães', '셰프 안토니우 로레이루의 미쉐린 1스타 레스토랑.', 'Chef António Loureiro’s Michelin one-star restaurant.', { michelin: 'star1' }),
  place('guimaraes-fine_dining-2', 'guimaraes', 'fine_dining', 'Taberna Trovador', 'Largo do Trovador 10, 4810-451 Guimarães', '구시가 중심의 소박한 타스카. 바칼라우·로중이스·문어와 비뉴 베르드를 냅니다.', 'Rustic tasca in the centre serving bacalhau, rojões, octopus and vinho verde.'),
  place('guimaraes-fine_dining-3', 'guimaraes', 'fine_dining', 'Le Babachris', 'Largo Condessa do Juncal 19-21, 4800-159 Guimarães', '프랑스인 셰프가 운영하는 비스트로. 미쉐린 가이드에 실려 있습니다.', 'Bistro run by a French chef, listed in the MICHELIN Guide.'),
  place('guimaraes-fine_dining-4', 'guimaraes', 'fine_dining', 'Cor de Tangerina', 'Largo Martins Sarmento 89, 4800-432 Guimarães', '복원한 옛집의 채식 협동조합 레스토랑. 카페와 공정무역 가게를 함께 운영합니다.', 'Vegetarian cooperative restaurant in a restored old house, with a café and fair-trade shop.'),

  place('guimaraes-bakery-1', 'guimaraes', 'bakery', 'Pastelaria Clarinha', 'Rua de Santa Maria 44, 4800-443 Guimarães, Portugal', '1953년 토우랄 광장에서 시작해 2015년부터 산타 마리아 거리로 옮긴 제과점. 토르타 데 기마랑이스가 대표입니다.', 'Pastry shop founded on Largo do Toural in 1953, on Rua de Santa Maria since 2015, known for tortas de Guimarães.'),
  place('guimaraes-bakery-2', 'guimaraes', 'bakery', 'Casa Costinhas', 'Rua de Santa Maria 68, 4800-675 Guimarães', '산타 클라라 수녀원 레시피를 이어온 전통 과자점. 토르타 데 기마랑이스가 대표이고 주말은 쉽니다.', 'Traditional sweet shop keeping Santa Clara convent recipes, known for tortas de Guimarães; closed weekends.'),

  // —— tomar ——
  place('tomar-fine_dining-1', 'tomar', 'fine_dining', 'O Tabuleiro', 'R. Serpa Pinto 146, 2300 Tomar', '중심가의 포르투갈 요리 식당.', 'Portuguese restaurant on the main street.'),
  place('tomar-fine_dining-2', 'tomar', 'fine_dining', 'Tabernáculo do Rio', 'R. Marquês de Pombal 60, 2300-510 Tomar', '나방강 건너편의 식당.', 'Restaurant across the Nabão river.'),
  place('tomar-bakery-1', 'tomar', 'bakery', 'P\'tit Français', 'R. da Silva Magalhães 111, 2300-593 Tomar', '시내의 프랑스식 제과점.', 'French-style pastry shop in the town.'),
  place('tomar-cafe-1', 'tomar', 'cafe', 'Hanne Café', 'R. Serpa Pinto 57, 2300-592 Tomar', '중심가의 카페.', 'Café on the main street.'),

  // —— peso-da-regua: restaurants, bakeries and cafés (2026-11-08) ——
  place('peso-da-regua-fine_dining-1', 'peso-da-regua', 'fine_dining', 'Schistó', 'Rua de Vilarinho dos Freires, 5050-364 Peso da Régua, Portugal', '도루강을 내려다보는 현대 요리 레스토랑. 미쉐린 1스타.', 'Contemporary cuisine overlooking the Douro. One MICHELIN star.', { michelin: 'star1' }),
  place('peso-da-regua-fine_dining-2', 'peso-da-regua', 'fine_dining', 'Bomfim 1896', 'Quinta do Bomfim, 5085-060 Pinhão, Portugal', '피냥의 와인 농장 안 현대 요리 레스토랑. 미쉐린 가이드 선정.', 'Contemporary restaurant on a Pinhão wine estate. In the MICHELIN Guide.'),
  place('peso-da-regua-fine_dining-3', 'peso-da-regua', 'fine_dining', 'DOC', 'Estrada Nacional 222, 5110-214 Folgosa, Portugal', '강가에 떠 있는 듯한 현대 요리 레스토랑. 미쉐린 가이드 선정.', 'Modern cuisine on a riverside deck. In the MICHELIN Guide.'),
  place('peso-da-regua-fine_dining-4', 'peso-da-regua', 'fine_dining', 'Tasca da Quinta', 'Rua do Marquês de Pombal 42, Peso da Régua, Portugal', '도루 가정식 식당. 구글 지도 평점 4.8.', 'Douro home cooking. Rated 4.8 on Google Maps.'),
  place('peso-da-regua-bakery-1', 'peso-da-regua', 'bakery', 'Natas D\'Ouro', 'Avenida João Franco, Peso da Régua, Portugal', '에그타르트 전문 제과점.', 'Custard-tart bakery.'),
  place('peso-da-regua-cafe-1', 'peso-da-regua', 'cafe', 'Galripo Brunch & Coffee', 'Avenida João Franco, Peso da Régua, Portugal', '강변의 브런치 카페.', 'Riverside brunch café.'),

  // —— lamego: restaurants, bakeries and cafés (2026-11-08) ——
  place('lamego-fine_dining-1', 'lamego', 'fine_dining', 'Cozinha do Douro', 'Quinta Vale de Abraão, Samodães, 5100-758 Lamego, Portugal', '도루강 위 호텔의 현대 요리 레스토랑. 미쉐린 가이드 선정.', 'Contemporary cuisine in a hotel above the Douro. In the MICHELIN Guide.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Cozinha%20do%20Douro&query_place_id=ChIJF8o3v32tJA0RFJjqplxtZ70' }),
  place('lamego-bakery-1', 'lamego', 'bakery', 'Pastelaria da Sé', 'Rua Virgílio Correia 16, Lamego, Portugal', '대성당 옆 제과점.', 'Pastry shop by the cathedral.'),
  place('lamego-bakery-2', 'lamego', 'bakery', 'Pastelaria Scala', 'Avenida Visconde Guedes Teixeira 31, Lamego, Portugal', '시내 중심 제과점.', 'Pastry shop in the centre.'),

  // —— amarante: restaurants, bakeries and cafés (2026-11-08) ——
  place('amarante-fine_dining-1', 'amarante', 'fine_dining', 'Largo do Paço', 'Largo do Paço 6, 4600-017 Amarante, Portugal', '강변 호텔 안의 현대 요리 레스토랑. 미쉐린 1스타.', 'Modern cuisine in a riverside manor hotel. One MICHELIN star.', { michelin: 'star1' }),
  place('amarante-bakery-1', 'amarante', 'bakery', 'Confeitaria da Ponte', 'Rua 31 de Janeiro 186, Amarante, Portugal', '다리 옆 수녀원 과자 가게로, 테라스에서 강이 보입니다.', 'Convent-sweets shop by the bridge, with a river terrace.'),
  place('amarante-bakery-2', 'amarante', 'bakery', 'Confeitaria Tinoca', 'Rua 31 de Janeiro 62, Amarante, Portugal', '아마란트 전통 과자 가게.', 'Traditional Amarante sweets.'),

  // —— viana-do-castelo: restaurants, bakeries and cafés (2026-11-08) ——
  place('viana-do-castelo-fine_dining-1', 'viana-do-castelo', 'fine_dining', 'Tasquinha da Linda', 'Rua dos Mareantes A-10, 4900-351 Viana do Castelo, Portugal', '항구 앞 해산물 식당. 미쉐린 가이드 선정.', 'Seafood restaurant by the harbour. In the MICHELIN Guide.'),
  place('viana-do-castelo-bakery-1', 'viana-do-castelo', 'bakery', 'Pastelaria Natário', 'Rua Manuel Espregueira 37, Viana do Castelo, Portugal', '따뜻한 크림 과자 ‘볼라 드 베를림’으로 유명한 제과점.', 'Pastry shop famous for its warm cream-filled bolas de Berlim.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Manuel%20Nat%C3%A1rio&query_place_id=ChIJJZxVf_a2JQ0R6RRyQ3uxnoY' }),
  place('viana-do-castelo-bakery-2', 'viana-do-castelo', 'bakery', 'Confeitaria A Brasileira', 'Rua Sacadura Cabral 23, Viana do Castelo, Portugal', '구시가의 오래된 제과점.', 'Long-standing old-town confectioner.'),
  place('viana-do-castelo-cafe-1', 'viana-do-castelo', 'cafe', 'Peloton Café & Cycling', 'Rua do Poço 10, Viana do Castelo, Portugal', '자전거 테마 카페.', 'Cycling-themed café.'),

  // —— alcobaca: restaurants, bakeries and cafés (2026-11-08) ——
  place('alcobaca-fine_dining-1', 'alcobaca', 'fine_dining', 'António Padeiro', 'Rua Dom Maur Cocheril 27, Alcobaça, Portugal', '수도원 옆 전통 요리 식당. 구글 지도 평점 4.6.', 'Traditional cooking by the monastery. Rated 4.6 on Google Maps.'),
  place('alcobaca-fine_dining-2', 'alcobaca', 'fine_dining', 'O Cabeço', 'Rua Dona Elvina Machado 65, Alcobaça, Portugal', '포르투갈 가정식 식당. 구글 지도 평점 4.8.', 'Portuguese home cooking. Rated 4.8 on Google Maps.'),
  place('alcobaca-bakery-1', 'alcobaca', 'bakery', 'Pastelaria Alcôa', 'Praça 25 de Abril 44, Alcobaça, Portugal', '수녀원 과자로 이름난 수도원 앞 제과점.', 'Pastry shop opposite the monastery, known for convent sweets.'),
  place('alcobaca-bakery-2', 'alcobaca', 'bakery', 'Casa dos Doces Conventuais', 'Praça Dom Afonso Henriques 4, Alcobaça, Portugal', '수녀원 과자 전문점.', 'Convent-sweets shop.'),

  // —— setubal: restaurants, bakeries and cafés (2026-11-08) ——
  place('setubal-fine_dining-1', 'setubal', 'fine_dining', 'Pérola da Mourisca', 'Rua da Baía do Sado 9, Setúbal, Portugal', '사두강 가 해산물 식당. 구글 지도 평점 4.6.', 'Seafood restaurant by the Sado. Rated 4.6 on Google Maps.'),
  place('setubal-fine_dining-2', 'setubal', 'fine_dining', 'Oficina do Peixe', 'Rua Guilherme Gomes Fernandes 33, Setúbal, Portugal', '생선 요리 식당. 구글 지도 평점 4.5.', 'Fish restaurant. Rated 4.5 on Google Maps.'),
  place('setubal-bakery-1', 'setubal', 'bakery', 'Confeitaria d\'Arrábida', 'Avenida São Francisco Xavier 8, Setúbal, Portugal', '시내 제과점.', 'Pastry shop in town.'),
  place('setubal-bakery-2', 'setubal', 'bakery', 'Pastelaria Capri', 'Rua Álvaro Castelões 34, Setúbal, Portugal', '구시가 제과점.', 'Old-town pastry shop.'),

  // —— ericeira: restaurants, bakeries and cafés (2026-11-08) ——
  place('ericeira-fine_dining-1', 'ericeira', 'fine_dining', 'Mar d\'Areia', 'Rua da Fonte do Cabo 49, Ericeira, Portugal', '생선 요리 식당. 구글 지도 평점 4.6.', 'Fish restaurant. Rated 4.6 on Google Maps.'),
  place('ericeira-fine_dining-2', 'ericeira', 'fine_dining', 'Ribas Marisqueira', 'Rua Mendes Leal 32, Ericeira, Portugal', '해산물 식당. 구글 지도 평점 4.5.', 'Seafood restaurant. Rated 4.5 on Google Maps.'),
  place('ericeira-bakery-1', 'ericeira', 'bakery', 'Pastelaria Saloia', 'Rua Paroquial 9B, Ericeira, Portugal', '동네 제과점.', 'Neighbourhood pastry shop.'),
  place('ericeira-bakery-2', 'ericeira', 'bakery', 'O Pãozinho das Marias', 'Rua Florêncio Granate 10, Ericeira, Portugal', '빵집 겸 카페.', 'Bakery-café.', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=O%20P%C3%A3ozinho%20das%20Marias&query_place_id=ChIJ5Tz64g4nHw0RpsCynCnSeRE' }),
  place('ericeira-cafe-1', 'ericeira', 'cafe', 'Tiger & Chick', 'Rua do Caldeira 37A, Ericeira, Portugal', '커피와 디저트 카페.', 'Coffee and treats café.'),
  place('ericeira-cafe-2', 'ericeira', 'cafe', 'Dear Rose Café', 'Rua de Santo António 12A, Ericeira, Portugal', '구시가 커피 가게.', 'Old-village coffee shop.'),

  // —— manteigas: restaurants, bakeries and cafés (2026-11-08) ——
  place('manteigas-fine_dining-1', 'manteigas', 'fine_dining', 'Serra à Mesa', 'N232 2, Manteigas, Portugal', '산골 지방 요리 식당. 구글 지도 평점 4.8.', 'Mountain regional cooking. Rated 4.8 on Google Maps.'),
  place('manteigas-fine_dining-2', 'manteigas', 'fine_dining', 'Queijaria Manteigas', 'Rua 1.º de Maio 49, Manteigas, Portugal', '세하 치즈와 샤퀴테리를 내는 타파스 식당. 구글 지도 평점 4.7.', 'Tapas of Serra cheese and charcuterie. Rated 4.7 on Google Maps.'),

  // —— monsanto: restaurants, bakeries and cafés (2026-11-08) ——
  place('monsanto-fine_dining-1', 'monsanto', 'fine_dining', 'A Camponesa', 'Rua do Castelo 16, Monsanto, Portugal', '마을 골목의 작은 가정식 식당. 구글 지도 평점 4.9.', 'Small home-cooking restaurant in the village lanes. Rated 4.9 on Google Maps.'),
  place('monsanto-fine_dining-2', 'monsanto', 'fine_dining', 'Taverna Lusitana', 'Rua do Castelo 19, Monsanto, Portugal', '바위 마을의 타파스 바. 구글 지도 평점 4.4.', 'Tapas bar in the boulder village. Rated 4.4 on Google Maps.'),

  // —— tavira: restaurants, bakeries and cafés (2026-11-08) ——
  place('tavira-fine_dining-1', 'tavira', 'fine_dining', 'A Ver Tavira', 'Calçada da Galeria 13, 8800-306 Tavira, Portugal', '성 아래 테라스에서 지붕들이 내려다보이는 현대 요리 레스토랑. 미쉐린 1스타.', 'Modern cuisine on a terrace below the castle, over the rooftops. One MICHELIN star.', { michelin: 'star1' }),
  place('tavira-fine_dining-2', 'tavira', 'fine_dining', 'À Mesa', 'Rua Álvaro de Campos 14, 8800-320 Tavira, Portugal', '전통과 현대 요리 식당. 미쉐린 가이드 선정.', 'Traditional and modern cooking. In the MICHELIN Guide.'),
  place('tavira-fine_dining-3', 'tavira', 'fine_dining', 'Mesa Farta', 'Rua de Santo Estevão 2, 8800-386 Tavira, Portugal', '현대 요리 식당. 미쉐린 가이드 선정.', 'Contemporary restaurant. In the MICHELIN Guide.'),
  place('tavira-bakery-1', 'tavira', 'bakery', 'Bakery Porta Nova', 'Rua dos Namarrais 16, Tavira, Portugal', '구시가 제과점.', 'Old-town bakery.'),
  place('tavira-cafe-1', 'tavira', 'cafe', 'Formosa', 'Rua José Pires Padinha 180, Tavira, Portugal', '강변의 커피 가게.', 'Riverside coffee shop.'),

  // —— marvao: restaurants, bakeries and cafés (2026-11-08) ——
  place('marvao-fine_dining-1', 'marvao', 'fine_dining', 'fago', 'Travessa da Praça 2A, 7330-124 Marvão, Portugal', '성벽 마을 안의 현대 요리 식당. 미쉐린 가이드 선정.', 'Contemporary cooking inside the walled village. In the MICHELIN Guide.'),
  place('marvao-fine_dining-2', 'marvao', 'fine_dining', 'J.J. Videira', 'Rua Nova 11, Marvão, Portugal', '알렌테주 가정식 식당. 구글 지도 평점 4.6.', 'Alentejo home cooking. Rated 4.6 on Google Maps.'),

  // —— elvas: restaurants, bakeries and cafés (2026-11-08) ——
  place('elvas-fine_dining-1', 'elvas', 'fine_dining', 'Adega Regional', 'Rua de João Casqueiro 23, Elvas, Portugal', '알렌테주 전통 요리 식당. 구글 지도 평점 4.6.', 'Traditional Alentejo cooking. Rated 4.6 on Google Maps.'),
  place('elvas-fine_dining-2', 'elvas', 'fine_dining', 'Luís Cobra', 'Rua Évora 3A, Elvas, Portugal', '포르투갈 가정식 식당. 구글 지도 평점 4.8.', 'Portuguese home cooking. Rated 4.8 on Google Maps.'),

  // —— ponta-delgada: restaurants, bakeries and cafés (2026-11-08) ——
  place('ponta-delgada-fine_dining-1', 'ponta-delgada', 'fine_dining', 'Gastrónomo', 'Rua da Boa Nova 49, Ponta Delgada, Portugal', '아소르스 재료를 쓰는 식당. 구글 지도 평점 4.8.', 'Restaurant cooking with Azorean produce. Rated 4.8 on Google Maps.'),
  place('ponta-delgada-fine_dining-2', 'ponta-delgada', 'fine_dining', 'Rotas da Ilha Verde', 'Rua de Pedro Homem 49, Ponta Delgada, Portugal', '채식 식당. 구글 지도 평점 4.8.', 'Vegetarian restaurant. Rated 4.8 on Google Maps.'),
  place('ponta-delgada-cafe-1', 'ponta-delgada', 'cafe', 'GIZI Coffee and Bakeshop', 'Rua Carvalho Araújo 4, Ponta Delgada, Portugal', '커피와 구움과자 가게.', 'Coffee and bakeshop.'),
  place('ponta-delgada-cafe-2', 'ponta-delgada', 'cafe', 'Café da Linda', 'Rua de Baixo 56A, Ponta Delgada, Portugal', '동네 카페.', 'Neighbourhood café.'),

  // —— angra-do-heroismo: restaurants, bakeries and cafés (2026-11-08) ——
  place('angra-do-heroismo-fine_dining-1', 'angra-do-heroismo', 'fine_dining', 'Taberna Dona Viola', 'Rua do Rego 74, Angra do Heroísmo, Portugal', '구시가의 작은 선술집 식당. 구글 지도 평점 4.8.', 'Small old-town tavern. Rated 4.8 on Google Maps.'),
  place('angra-do-heroismo-fine_dining-2', 'angra-do-heroismo', 'fine_dining', 'O Cachalote', 'Rua do Rego 14, Angra do Heroísmo, Portugal', '해산물 식당. 구글 지도 평점 4.5.', 'Seafood restaurant. Rated 4.5 on Google Maps.'),
  place('angra-do-heroismo-bakery-1', 'angra-do-heroismo', 'bakery', 'O Forno Pastelaria', 'Rua de São João 67, Angra do Heroísmo, Portugal', '구시가 제과점.', 'Old-town pastry shop.'),
  place('angra-do-heroismo-bakery-2', 'angra-do-heroismo', 'bakery', 'Pastelaria Santa Bárbara', 'Rua da Guarita 12, Angra do Heroísmo, Portugal', '동네 빵집.', 'Neighbourhood bakery.'),

  // —— ponte-de-lima: restaurants, bakeries and cafés (2026-11-25) ——
  place('ponte-de-lima-fine_dining-1', 'ponte-de-lima', 'fine_dining', 'A Carvalheira', 'Rua do Eido Velho 73, 4990-620 Fornelos, Ponte de Lima, Portugal', '포르투갈 전통 요리 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.6(리뷰 1533개).', 'Traditional Portuguese restaurant. Listed in the MICHELIN Guide. Rated 4.6 on Google Maps (1533 reviews).'),
  place('ponte-de-lima-fine_dining-2', 'ponte-de-lima', 'fine_dining', 'Restaurante Rio Lima', 'Rua da Matriz 6, Ponte de Lima, Portugal', '레스토랑. 구글 지도 평점 4.8(리뷰 365개).', 'Restaurant. Rated 4.8 on Google Maps (365 reviews).'),
  place('ponte-de-lima-fine_dining-3', 'ponte-de-lima', 'fine_dining', 'Taberna Porta Vermelha', 'Largo da Freiria 33, Ponte de Lima, Portugal', '레스토랑. 구글 지도 평점 4.6(리뷰 447개).', 'Restaurant. Rated 4.6 on Google Maps (447 reviews).'),
  place('ponte-de-lima-fine_dining-4', 'ponte-de-lima', 'fine_dining', 'Taverna Vaca das Cordas', 'Rua Beato Francisco Pacheco 38, Ponte de Lima, Portugal', '레스토랑. 구글 지도 평점 4.5(리뷰 965개).', 'Restaurant. Rated 4.5 on Google Maps (965 reviews).'),
  place('ponte-de-lima-bakery-1', 'ponte-de-lima', 'bakery', 'Doce Encontro Pastelaria', 'Via do Foral Velho de Dona Teresa 19, Ponte de Lima, Portugal', '과자점. 구글 지도 평점 4.6(리뷰 306개).', 'Pastry shop. Rated 4.6 on Google Maps (306 reviews).'),
  place('ponte-de-lima-bakery-2', 'ponte-de-lima', 'bakery', 'Pastelaria Confeitaria Bijou', 'Rua Inácio Perestrelo 32, Ponte de Lima, Portugal', '과자점. 구글 지도 평점 4.4(리뷰 159개).', 'Pastry shop. Rated 4.4 on Google Maps (159 reviews).'),

  // —— geres: restaurants, bakeries and cafés (2026-11-25) ——
  place('geres-fine_dining-1', 'geres', 'fine_dining', 'Turismo', 'Rua Santa Marinha 294, Gerês, Portugal', '레스토랑. 구글 지도 평점 4.6(리뷰 829개).', 'Restaurant. Rated 4.6 on Google Maps (829 reviews).', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Restaurante%20Turismo%20Ger%C3%AAs&query_place_id=ChIJf-BIIHAZJQ0R1AgfdKJ8bow' }),
  place('geres-fine_dining-2', 'geres', 'fine_dining', 'Petiscos da Bó Gusta', 'Rua Augusto Sérgio Almeida Maia 1, Gerês, Portugal', '레스토랑. 구글 지도 평점 4.3(리뷰 1221개).', 'Restaurant. Rated 4.3 on Google Maps (1221 reviews).'),
  place('geres-cafe-1', 'geres', 'cafe', 'Coffee Bridge', 'Avenida das Pontes 35, Gerês, Portugal', '카페. 구글 지도 평점 4.4(리뷰 1694개).', 'Café. Rated 4.4 on Google Maps (1694 reviews).'),

  // —— braganca: restaurants, bakeries and cafés (2026-11-25) ——
  place('braganca-fine_dining-1', 'braganca', 'fine_dining', 'G Pousada', 'Pousada de São Bartolomeu, 5300-271 Bragança, Portugal', '창작 요리 레스토랑. 미쉐린 1스타.', 'Creative restaurant. One MICHELIN star.', { michelin: 'star1' }),
  place('braganca-fine_dining-2', 'braganca', 'fine_dining', 'Contradição', 'Rua da Cidadela 92, 5300-025 Bragança, Portugal', '포르투갈 전통 요리 레스토랑. 미쉐린 빕 구르망.', 'Traditional Portuguese restaurant. MICHELIN Bib Gourmand.', { michelin: 'bib' }),
  place('braganca-fine_dining-3', 'braganca', 'fine_dining', 'O Javali', 'Estrada do Portelo km 5, Bragança, Portugal', '지역 요리 레스토랑. 미쉐린 빕 구르망.', 'Regional cooking restaurant. MICHELIN Bib Gourmand.', { michelin: 'bib' }),
  place('braganca-fine_dining-4', 'braganca', 'fine_dining', 'Restaurante Solar Bragançano', 'Praça da Sé 34, Bragança, Portugal', '레스토랑. 구글 지도 평점 4.7(리뷰 2627개).', 'Restaurant. Rated 4.7 on Google Maps (2627 reviews).'),
  place('braganca-fine_dining-5', 'braganca', 'fine_dining', 'Alma Lusa', 'Rua Alexandre Herculano 74, Bragança, Portugal', '레스토랑. 구글 지도 평점 4.6(리뷰 908개).', 'Restaurant. Rated 4.6 on Google Maps (908 reviews).'),
  place('braganca-bakery-1', 'braganca', 'bakery', 'Casa da Zinha', 'Rua 5 de Outubro 28, Bragança, Portugal', '과자점. 구글 지도 평점 4.9(리뷰 303개).', 'Pastry shop. Rated 4.9 on Google Maps (303 reviews).'),
  place('braganca-bakery-2', 'braganca', 'bakery', 'Casa do Pão', 'Avenida Sá Carneiro 109, Bragança, Portugal', '빵집. 구글 지도 평점 4.6(리뷰 172개).', 'Bakery. Rated 4.6 on Google Maps (172 reviews).'),
  place('braganca-cafe-1', 'braganca', 'cafe', 'Salão de Chá Docemêndoa', 'Rua Abílio Beça 86, Bragança, Portugal', '찻집. 구글 지도 평점 4.5(리뷰 288개).', 'Tea room. Rated 4.5 on Google Maps (288 reviews).'),
  place('braganca-cafe-2', 'braganca', 'cafe', 'Pastelaria The Canelão & the Chocolate', 'Rua Padre António Vieira 1, Bragança, Portugal', '카페. 구글 지도 평점 4.5(리뷰 695개).', 'Café. Rated 4.5 on Google Maps (695 reviews).'),

  // —— vila-real: restaurants, bakeries and cafés (2026-11-25) ——
  place('vila-real-fine_dining-1', 'vila-real', 'fine_dining', 'Cais da Villa', 'Rua Monsenhor Jerónimo do Amaral, 5000-570 Vila Real, Portugal', '포르투갈 전통 요리 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.4(리뷰 1054개).', 'Traditional Portuguese restaurant. Listed in the MICHELIN Guide. Rated 4.4 on Google Maps (1054 reviews).'),
  place('vila-real-fine_dining-2', 'vila-real', 'fine_dining', 'Forneria', 'Rua António de Azevedo 86, Vila Real, Portugal', '레스토랑. 구글 지도 평점 4.6(리뷰 2217개).', 'Restaurant. Rated 4.6 on Google Maps (2217 reviews).'),
  place('vila-real-fine_dining-3', 'vila-real', 'fine_dining', 'Restaurante Tralha', 'Avenida Almeida Lucena 36, Vila Real, Portugal', '레스토랑. 구글 지도 평점 4.5(리뷰 1184개).', 'Restaurant. Rated 4.5 on Google Maps (1184 reviews).'),
  place('vila-real-fine_dining-4', 'vila-real', 'fine_dining', 'Restaurante Prego Douro', 'Rua Padre Filipe Borges 6, Vila Real, Portugal', '레스토랑. 구글 지도 평점 4.5(리뷰 494개).', 'Restaurant. Rated 4.5 on Google Maps (494 reviews).'),
  place('vila-real-bakery-1', 'vila-real', 'bakery', 'Pastelaria Casa Lapão', 'Rua da Misericórdia 64, Vila Real, Portugal', '과자점. 구글 지도 평점 4.6(리뷰 912개).', 'Pastry shop. Rated 4.6 on Google Maps (912 reviews).'),
  place('vila-real-bakery-2', 'vila-real', 'bakery', 'Pastelaria Gomes', 'Rua António de Azevedo 2, Vila Real, Portugal', '과자점. 구글 지도 평점 4.3(리뷰 2220개).', 'Pastry shop. Rated 4.3 on Google Maps (2220 reviews).'),
  place('vila-real-cafe-1', 'vila-real', 'cafe', 'Café Torrãozinho de Açúcar', 'Rua Dr. José Figueiredo 1, Vila Real, Portugal', '카페. 구글 지도 평점 4.8(리뷰 103개).', 'Café. Rated 4.8 on Google Maps (103 reviews).'),
  place('vila-real-cafe-2', 'vila-real', 'cafe', 'Bica Café', 'Rua de Santa Iria 1, Vila Real, Portugal', '카페. 구글 지도 평점 4.6(리뷰 96개).', 'Café. Rated 4.6 on Google Maps (96 reviews).'),

  // —— viseu: restaurants, bakeries and cafés (2026-11-25) ——
  place('viseu-fine_dining-1', 'viseu', 'fine_dining', 'Mesa de Lemos', '3500-541 Silgueiros, Viseu, Portugal', '실게이루스에 있는 창작 요리 레스토랑. 미쉐린 1스타.', 'Creative restaurant in Silgueiros. One MICHELIN star.', { michelin: 'star1' }),
  place('viseu-fine_dining-2', 'viseu', 'fine_dining', 'Flora (Food & Wine)', 'Rua Grão Vasco 21, 3500-138 Viseu, Portugal', '현대 요리 레스토랑. 미쉐린 빕 구르망.', 'Modern cuisine restaurant. MICHELIN Bib Gourmand.', { michelin: 'bib' }),
  place('viseu-fine_dining-3', 'viseu', 'fine_dining', '3 Pipos', 'Rua Santo Amaro 966, 3460-479 Tondela, Portugal', '톤다에 있는 지역 요리 레스토랑. 미쉐린 빕 구르망.', 'Regional cooking restaurant in Tonda. MICHELIN Bib Gourmand.', { michelin: 'bib' }),
  place('viseu-fine_dining-4', 'viseu', 'fine_dining', 'DeRaiz', 'Rua Capela 13, 3500-898 São João de Lourosa, Viseu, Portugal', '레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.7(리뷰 762개).', 'Restaurant. Listed in the MICHELIN Guide. Rated 4.7 on Google Maps (762 reviews).'),
  place('viseu-fine_dining-5', 'viseu', 'fine_dining', 'Restaurante À Nossa Mesa', 'Rua Poeta António José Pereira 53, Viseu, Portugal', '레스토랑. 구글 지도 평점 4.9(리뷰 91개).', 'Restaurant. Rated 4.9 on Google Maps (91 reviews).'),
  place('viseu-bakery-1', 'viseu', 'bakery', 'Sabor de Vitória', 'Rua Nova de Jugueiros 107, Viseu, Portugal', '과자점. 구글 지도 평점 4.8(리뷰 138개).', 'Pastry shop. Rated 4.8 on Google Maps (138 reviews).'),
  place('viseu-bakery-2', 'viseu', 'bakery', 'Pastelaria Capuchinha', 'Praça da República 16, Viseu, Portugal', '과자점. 구글 지도 평점 4.4(리뷰 1845개).', 'Pastry shop. Rated 4.4 on Google Maps (1845 reviews).'),
  place('viseu-cafe-1', 'viseu', 'cafe', 'Velvet Cupcake & Coffee', 'Praça D. João I, Viseu, Portugal', '카페. 구글 지도 평점 4.6(리뷰 794개).', 'Café. Rated 4.6 on Google Maps (794 reviews).'),
  place('viseu-cafe-2', 'viseu', 'cafe', 'Café do Teatro', 'Largo Mouzinho de Albuquerque 28, Viseu, Portugal', '카페. 구글 지도 평점 4.5(리뷰 232개).', 'Café. Rated 4.5 on Google Maps (232 reviews).'),

  // —— piodao: restaurants, bakeries and cafés (2026-11-25) ——
  place('piodao-fine_dining-1', 'piodao', 'fine_dining', 'O Fontinha', 'Rua Eugénio Correia, 3305-242 Piódão, Portugal', '포르투갈 전통 요리 레스토랑. 구글 지도 평점 4.8(리뷰 2300개).', 'Traditional Portuguese restaurant. Rated 4.8 on Google Maps (2300 reviews).'),
  place('piodao-fine_dining-2', 'piodao', 'fine_dining', 'Solar dos Pachecos', 'Largo Cónego Manuel Fernandes Nogueira, 3305-242 Piódão, Portugal', '포르투갈 전통 요리 레스토랑. 구글 지도 평점 4.7(리뷰 1701개).', 'Traditional Portuguese restaurant. Rated 4.7 on Google Maps (1701 reviews).'),

  // —— bucaco: restaurants, bakeries and cafés (2026-11-25) ——
  place('bucaco-fine_dining-1', 'bucaco', 'fine_dining', 'Restaurante Rei dos Leitões', 'EN1, Avenida da Restauração 17, 3050-382 Mealhada, Portugal', '메알랴다에 있는 새끼 돼지 통구이(레이탕) 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.3(리뷰 4714개).', 'Suckling-pig (leitão) restaurant in Mealhada. Listed in the MICHELIN Guide. Rated 4.3 on Google Maps (4714 reviews).'),
  place('bucaco-fine_dining-2', 'bucaco', 'fine_dining', 'Dona Sardinha', 'Rua Igreja 85, Luso, Portugal', '레스토랑. 구글 지도 평점 4.8(리뷰 541개).', 'Restaurant. Rated 4.8 on Google Maps (541 reviews).'),
  place('bucaco-fine_dining-3', 'bucaco', 'fine_dining', 'Pedra de Sal', 'Rua Dr. Francisco António Diniz 33, Luso, Portugal', '레스토랑. 구글 지도 평점 4.6(리뷰 1693개).', 'Restaurant. Rated 4.6 on Google Maps (1693 reviews).'),
  place('bucaco-cafe-1', 'bucaco', 'cafe', 'Café Belo', 'Rua Principal 25, Luso, Portugal', '카페. 구글 지도 평점 4.7(리뷰 702개).', 'Café. Rated 4.7 on Google Maps (702 reviews).', { mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Caf%C3%A9%20Belo%20Luso&query_place_id=ChIJgVrPIJEBIw0RrkckXE6U9Xo' }),

  // —— almeida: restaurants, bakeries and cafés (2026-11-25) ——
  place('almeida-fine_dining-1', 'almeida', 'fine_dining', 'Paiol Bar', 'Rua da Cruz 5, Almeida, Portugal', '레스토랑. 구글 지도 평점 4.6(리뷰 103개).', 'Restaurant. Rated 4.6 on Google Maps (103 reviews).'),
  place('almeida-fine_dining-2', 'almeida', 'fine_dining', 'Jardim de Almeida', 'Rua Serpa Pinto 23, Almeida, Portugal', '레스토랑. 구글 지도 평점 4.4(리뷰 229개).', 'Restaurant. Rated 4.4 on Google Maps (229 reviews).'),
  place('almeida-cafe-1', 'almeida', 'cafe', 'd\'Alma e Canela', 'Rua Comendador Cardoso 21, Almeida, Portugal', '카페. 구글 지도 평점 4.8(리뷰 82개).', 'Café. Rated 4.8 on Google Maps (82 reviews).'),

  // —— sesimbra: restaurants, bakeries and cafés (2026-11-25) ——
  place('sesimbra-fine_dining-1', 'sesimbra', 'fine_dining', 'Bistrot Vin\'tage', 'Rua dos Pescadores 18, Sesimbra, Portugal', '레스토랑. 구글 지도 평점 4.9(리뷰 630개).', 'Restaurant. Rated 4.9 on Google Maps (630 reviews).'),
  place('sesimbra-fine_dining-2', 'sesimbra', 'fine_dining', 'O Zagaia', 'Rua Dr. Peixoto Correia 33, Sesimbra, Portugal', '해산물 레스토랑. 구글 지도 평점 4.8(리뷰 1232개).', 'Seafood restaurant. Rated 4.8 on Google Maps (1232 reviews).'),
  place('sesimbra-fine_dining-3', 'sesimbra', 'fine_dining', 'Restaurante Cantinho da Regina', 'Rua Heliodoro Salgado 1G, Sesimbra, Portugal', '레스토랑. 구글 지도 평점 4.8(리뷰 767개).', 'Restaurant. Rated 4.8 on Google Maps (767 reviews).'),
  place('sesimbra-fine_dining-4', 'sesimbra', 'fine_dining', 'Casa Mateus', 'Rua Latino Coelho 7, Sesimbra, Portugal', '해산물 레스토랑. 구글 지도 평점 4.7(리뷰 2692개).', 'Seafood restaurant. Rated 4.7 on Google Maps (2692 reviews).'),
  place('sesimbra-fine_dining-5', 'sesimbra', 'fine_dining', 'O Batel', 'Avenida dos Náufragos 3, Sesimbra, Portugal', '해산물 레스토랑. 구글 지도 평점 4.7(리뷰 763개).', 'Seafood restaurant. Rated 4.7 on Google Maps (763 reviews).'),
  place('sesimbra-bakery-1', 'sesimbra', 'bakery', 'Natas D\'Ouro', 'Avenida 25 de Abril 6C, Sesimbra, Portugal', '과자점. 구글 지도 평점 4.9(리뷰 141개).', 'Pastry shop. Rated 4.9 on Google Maps (141 reviews).'),
  place('sesimbra-bakery-2', 'sesimbra', 'bakery', 'O Melhor Croissant da Minha Rua', 'Largo José António Pereira 4, Sesimbra, Portugal', '빵집. 구글 지도 평점 4.5(리뷰 2465개).', 'Bakery. Rated 4.5 on Google Maps (2465 reviews).'),
  place('sesimbra-cafe-1', 'sesimbra', 'cafe', 'Sabores da Alma', 'Rua Dr. Alberto Leite 67, Sesimbra, Portugal', '카페. 구글 지도 평점 4.8(리뷰 148개).', 'Café. Rated 4.8 on Google Maps (148 reviews).'),
  place('sesimbra-cafe-2', 'sesimbra', 'cafe', 'Aloha Café', 'Avenida 25 de Abril 9P, Sesimbra, Portugal', '카페. 구글 지도 평점 4.6(리뷰 857개).', 'Café. Rated 4.6 on Google Maps (857 reviews).'),

  // —— mertola: restaurants, bakeries and cafés (2026-11-25) ——
  place('mertola-fine_dining-1', 'mertola', 'fine_dining', 'Espaço Vila Velha', 'Rua Dom Sancho II 41, Mértola, Portugal', '레스토랑. 구글 지도 평점 4.6(리뷰 425개).', 'Restaurant. Rated 4.6 on Google Maps (425 reviews).'),
  place('mertola-fine_dining-2', 'mertola', 'fine_dining', 'Tamuje', 'Rua Dr. Serrão Martins 16, Mértola, Portugal', '레스토랑. 구글 지도 평점 4.5(리뷰 1443개).', 'Restaurant. Rated 4.5 on Google Maps (1443 reviews).'),

  // —— vila-nova-de-milfontes: restaurants, bakeries and cafés (2026-11-25) ——
  place('vila-nova-de-milfontes-fine_dining-1', 'vila-nova-de-milfontes', 'fine_dining', 'Restaurante Cantinho Mar e Sol', 'Rua Custódio Brás Pacheco 136, Vila Nova de Milfontes, Portugal', '레스토랑. 구글 지도 평점 4.7(리뷰 320개).', 'Restaurant. Rated 4.7 on Google Maps (320 reviews).'),
  place('vila-nova-de-milfontes-fine_dining-2', 'vila-nova-de-milfontes', 'fine_dining', 'Tasca do Celso', 'Rua dos Aviadores 34, Vila Nova de Milfontes, Portugal', '해산물 레스토랑. 구글 지도 평점 4.6(리뷰 4583개).', 'Seafood restaurant. Rated 4.6 on Google Maps (4583 reviews).'),
  place('vila-nova-de-milfontes-cafe-1', 'vila-nova-de-milfontes', 'cafe', 'Laréu Cafetaria', 'Largo do Rossio 18, Vila Nova de Milfontes, Portugal', '카페. 구글 지도 평점 4.9(리뷰 496개).', 'Café. Rated 4.9 on Google Maps (496 reviews).'),
  place('vila-nova-de-milfontes-bakery-1', 'vila-nova-de-milfontes', 'bakery', 'Pão Café e Companhia', 'Rua Custódio Brás Pacheco 32, Vila Nova de Milfontes, Portugal', '빵집. 구글 지도 평점 4.5(리뷰 2429개).', 'Bakery. Rated 4.5 on Google Maps (2429 reviews).'),

  // —— silves: restaurants, bakeries and cafés (2026-11-25) ——
  place('silves-fine_dining-1', 'silves', 'fine_dining', 'Bon Bon', 'Urbanização Cabeço de Pias, 8400-010 Carvoeiro, Portugal', '카르보에이루에 있는 현대 요리 레스토랑. 미쉐린 1스타.', 'Modern cuisine restaurant in Carvoeiro. One MICHELIN star.', { michelin: 'star1' }),
  place('silves-fine_dining-2', 'silves', 'fine_dining', 'Restaurante Parsley & Thyme', 'Rua Policarpo Dias 4, Silves, Portugal', '레스토랑. 구글 지도 평점 4.9(리뷰 405개).', 'Restaurant. Rated 4.9 on Google Maps (405 reviews).'),
  place('silves-fine_dining-3', 'silves', 'fine_dining', 'Restaurante O Segredo das Avós', 'Rua Cândido dos Reis 107, Silves, Portugal', '포르투갈 전통 요리 레스토랑. 구글 지도 평점 4.9(리뷰 320개).', 'Traditional Portuguese restaurant. Rated 4.9 on Google Maps (320 reviews).'),
  place('silves-bakery-1', 'silves', 'bakery', 'Pão & Coisas', 'Rua João de Deus 2, Silves, Portugal', '빵집. 구글 지도 평점 4.8(리뷰 145개).', 'Bakery. Rated 4.8 on Google Maps (145 reviews).'),
  place('silves-cafe-1', 'silves', 'cafe', 'd\'Brezel Coffee', 'Rua Francisco Pablos 1B, Silves, Portugal', '브런치 카페. 구글 지도 평점 4.9(리뷰 230개).', 'Brunch café. Rated 4.9 on Google Maps (230 reviews).'),
  place('silves-cafe-2', 'silves', 'cafe', 'Café & Companhia', 'Rua Elias Garcia 47, Silves, Portugal', '카페. 구글 지도 평점 4.7(리뷰 2170개).', 'Café. Rated 4.7 on Google Maps (2170 reviews).'),
  place('silves-cafe-3', 'silves', 'cafe', 'Café da Sé', 'Largo Jerónimo Osório 10A, Silves, Portugal', '카페. 구글 지도 평점 4.6(리뷰 430개).', 'Café. Rated 4.6 on Google Maps (430 reviews).'),

  // —— albufeira: restaurants, bakeries and cafés (2026-11-25) ——
  place('albufeira-fine_dining-1', 'albufeira', 'fine_dining', 'Vila Joya', 'Estrada da Galé, 8200-416 Albufeira, Portugal', '현대 요리 레스토랑. 미쉐린 2스타.', 'Modern cuisine restaurant. Two MICHELIN stars.', { michelin: 'star2' }),
  place('albufeira-fine_dining-2', 'albufeira', 'fine_dining', 'Ocean', 'Rua Anneliese Pohl, Alporchinhos, 8400-450 Porches, Portugal', '포르셰스에 있는 창작 요리 레스토랑. 미쉐린 2스타.', 'Creative restaurant in Porches. Two MICHELIN stars.', { michelin: 'star2' }),
  place('albufeira-fine_dining-3', 'albufeira', 'fine_dining', 'Al Quimia', 'EPIC SANA Algarve, Praia da Falésia, 8200-593 Albufeira, Portugal', '현대 요리 레스토랑. 미쉐린 가이드 소개. 구글 지도 평점 4.8(리뷰 283개).', 'Modern cuisine restaurant. Listed in the MICHELIN Guide. Rated 4.8 on Google Maps (283 reviews).'),
  place('albufeira-fine_dining-4', 'albufeira', 'fine_dining', 'Taberna Saudade', 'Travessa dos Arcos 11, Albufeira, Portugal', '레스토랑. 구글 지도 평점 4.8(리뷰 717개).', 'Restaurant. Rated 4.8 on Google Maps (717 reviews).'),
  place('albufeira-fine_dining-5', 'albufeira', 'fine_dining', 'Alfredo', 'Rua 5 de Outubro 11, Albufeira, Portugal', '레스토랑. 구글 지도 평점 4.7(리뷰 2855개).', 'Restaurant. Rated 4.7 on Google Maps (2855 reviews).'),
  place('albufeira-bakery-1', 'albufeira', 'bakery', 'Pastelaria O Cantinho', 'Rua Pedro Álvares Cabral 8, Albufeira, Portugal', '과자점. 구글 지도 평점 4.6(리뷰 174개).', 'Pastry shop. Rated 4.6 on Google Maps (174 reviews).'),
  place('albufeira-bakery-2', 'albufeira', 'bakery', 'Pastry Sweet Almond', 'Rua Fernando Pessoa 2, Albufeira, Portugal', '과자점. 구글 지도 평점 4.6(리뷰 318개).', 'Pastry shop. Rated 4.6 on Google Maps (318 reviews).'),
  place('albufeira-cafe-1', 'albufeira', 'cafe', 'Sugar Rabbit Kaffé', 'Rua Latino Coelho 42, Albufeira, Portugal', '카페. 구글 지도 평점 4.7(리뷰 1062개).', 'Café. Rated 4.7 on Google Maps (1062 reviews).'),

  // —— horta: restaurants, bakeries and cafés (2026-11-25) ——
  place('horta-fine_dining-1', 'horta', 'fine_dining', 'Ah! Boca Santa', 'Rua Serpa Pinto, 9900-099 Horta, Portugal', '레스토랑. 구글 지도 평점 4.9(리뷰 1114개).', 'Restaurant. Rated 4.9 on Google Maps (1114 reviews).'),
  place('horta-fine_dining-2', 'horta', 'fine_dining', 'Cantinho das Provas', 'Rua Conselheiro Medeiros 38, Horta, Portugal', '레스토랑. 구글 지도 평점 4.8(리뷰 219개).', 'Restaurant. Rated 4.8 on Google Maps (219 reviews).'),
  place('horta-cafe-1', 'horta', 'cafe', 'Café Silva', 'Rua Vasco da Gama 4, Horta, Portugal', '카페. 구글 지도 평점 4.7(리뷰 121개).', 'Café. Rated 4.7 on Google Maps (121 reviews).'),

  // —— pico: restaurants, bakeries and cafés (2026-11-25) ——
  place('pico-fine_dining-1', 'pico', 'fine_dining', 'O Cinco', 'Rua Carlos Dabney 5A, Madalena, Portugal', '레스토랑. 구글 지도 평점 4.6(리뷰 2361개).', 'Restaurant. Rated 4.6 on Google Maps (2361 reviews).'),
  place('pico-fine_dining-2', 'pico', 'fine_dining', 'O Petisca', 'Avenida Padre Nunes da Rosa, Madalena, Portugal', '레스토랑. 구글 지도 평점 4.6(리뷰 1826개).', 'Restaurant. Rated 4.6 on Google Maps (1826 reviews).'),
  place('pico-fine_dining-3', 'pico', 'fine_dining', 'Mercado Bife', 'Rua Carlos Dabney 6, Madalena, Portugal', '레스토랑. 구글 지도 평점 4.5(리뷰 763개).', 'Restaurant. Rated 4.5 on Google Maps (763 reviews).'),

  // —— porto-moniz: restaurants, bakeries and cafés (2026-11-25) ——
  place('porto-moniz-fine_dining-1', 'porto-moniz', 'fine_dining', 'Vila 77 North', 'ER101 73, Porto Moniz, Portugal', '레스토랑. 구글 지도 평점 4.9(리뷰 2094개).', 'Restaurant. Rated 4.9 on Google Maps (2094 reviews).'),
  place('porto-moniz-fine_dining-2', 'porto-moniz', 'fine_dining', 'Cantina Esmeralda Brilhante', 'Rua do Lugar 17, Porto Moniz, Portugal', '레스토랑. 구글 지도 평점 4.8(리뷰 492개).', 'Restaurant. Rated 4.8 on Google Maps (492 reviews).'),
  place('porto-moniz-fine_dining-3', 'porto-moniz', 'fine_dining', 'Laurus 77', 'Hotel Euro Moniz, Rua dos Alfarrobeiras, Porto Moniz, Portugal', '레스토랑. 구글 지도 평점 4.8(리뷰 135개).', 'Restaurant. Rated 4.8 on Google Maps (135 reviews).'),
  place('porto-moniz-bakery-1', 'porto-moniz', 'bakery', 'Bolo do Caco', 'Rua dos Alfarrobeiras 2a, Porto Moniz, Portugal', '빵집. 구글 지도 평점 4.7(리뷰 359개).', 'Bakery. Rated 4.7 on Google Maps (359 reviews).'),
]