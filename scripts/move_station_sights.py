#!/usr/bin/env python3
"""2026-11-29 (user request): Madrid Atocha (madrid-h14) and Porto São Bento (porto-h6) leave the sights list and live only
as airport/station/port cards. The sight text (1892 iron-roofed hall with a tropical garden, under renovation; ~20,000
azulejo tiles) moves into the gateway card's 'about', the photo moves to public/gateways/, and the sight's visit info,
itinerary stop and map pin are removed. Run once."""
import json, os, re, shutil
from add_daytrip_places import rd, wr

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
MOVES = [('madrid', 14, 'es', 'gw-madrid-atocha',
          "'스페인 최대의 기차역. 바르셀로나·세비야·말라가·발렌시아행 고속열차(AVE·iryo·OUIGO)와 근교선이 출발합니다.|",
          "'스페인 최대의 기차역. 바르셀로나·세비야·말라가·발렌시아행 고속열차(AVE·iryo·OUIGO)와 근교선이 출발합니다. 1892년 철골 지붕의 옛 역사 안에 열대 정원을 꾸몄으며, 옛 역사는 리모델링 공사 중입니다.|",
          "plus Cercanías.',", "plus Cercanías. The 1892 iron-roofed old hall is planted as a tropical garden and is being renovated.',"),
         ('porto', 6, 'pt', 'gw-porto-sao-bento',
          "about: '도루 강변 열차와 근교선이 출발합니다.",
          "about: '역 홀이 약 2만 장의 아줄레주 벽화로 뒤덮인 기차역입니다. 도루 강변 열차와 근교선이 출발합니다.",
          "|Douro valley and suburban trains;", "|A station whose hall is covered in about 20,000 azulejo tiles. Douro valley and suburban trains;")]

c = rd('cities.ts')
for city, n, cc, gw, ka, kb, ea, eb in MOVES:
    hid = f'{city}-h{n}'
    m = re.search(r'\n      \{\n        id: "%s",.*?\n      \},' % re.escape(hid), c, re.S)
    assert m, hid
    c = c[:m.start()] + c[m.end():]
    g = rd(f'gateways/{cc}.ts')
    for a, b in ((f"    highlightId: '{hid}',\n", f"    image: '/gateways/{gw}.jpg',\n"), (ka, kb), (ea, eb)):
        assert g.count(a) == 1, (cc, a)
        g = g.replace(a, b)
    wr(f'gateways/{cc}.ts', g)
    shutil.move(f'{ROOT}/public/highlights/{city}-{n}.jpg', f'{ROOT}/public/gateways/{gw}.jpg')
    for f in ('visit-iberia.ts', 'geo.ts'):
        s = rd(f)
        s2 = re.sub(r"^  '%s': .*\n" % re.escape(hid), '', s, flags=re.M)
        assert s2 != s, (f, hid)
        wr(f, s2)
    p = f'{ROOT}/scripts/itinerary/geo.json'
    d = json.load(open(p)); d.pop(hid, None); json.dump(d, open(p, 'w'), ensure_ascii=False)
wr('cities.ts', c)
it = rd('itinerary-iberia.ts')
for a, b in (("['레이나 소피아와 소로야|Reina Sofía & Sorolla', 14, 18, 31, 23, 12]", "['레이나 소피아와 소로야|Reina Sofía & Sorolla', 18, 31, 23, 12]"),
             ("23, 19, 27, 17, 6, 11, 12, 13, 1, 25]", "23, 19, 27, 17, 11, 12, 13, 1, 25]")):
    assert it.count(a) == 1, a
    it = it.replace(a, b)
wr('itinerary-iberia.ts', it)
