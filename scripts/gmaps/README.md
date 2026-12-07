# Google Maps link check (2026-12)

1. `python3 scripts/gmaps/mklist.py <cc> <out-dir>` writes `<cc>.json`: [id, url-path, city lat, city lng] for every sight and place.
   Strip the `/maps/search/?api=1&query=` prefix before pasting into the page (the runner adds it).
2. In Chrome open https://www.google.com/maps, paste `runner.js` with javascript_tool, then `GM.run('gmXX', LIST)`.
   One item at a time, ~8.5 s each; progress shows in document.title; results in localStorage[key].
   Stops by itself on Google's "unusual traffic" page — do not work around it.
3. `GM.flag(key, LIST, firstPlaceId)` writes the suspicious ones to localStorage.gmOut.
   To read long results: open https://www.google.com/robots.txt in a second tab (same origin, same localStorage),
   put the text in a <pre>, and read it with get_page_text (javascript_tool output is cut at ~1,000 characters).
4. Candidates: `GM.chk(key, [[label, searchText, '0x..:0x..'?], ...])` opens each with &query_place_id= and records
   title + address, so chain branches can be matched by address.
Result codes: P = one place (t title, d km from city centre, c = '폐업함' permanently closed / '임시 휴업' temporarily closed);
L = list (n links, c candidates [name, feature id]); nf = "찾을 수 없음".
'폐업함' on Korean Google Maps means permanently closed (checked 2026-12-07: Obauer, Gragger, Weinhaus Happ).
A whole town opening for a sight that *is* the town (Rust, Rattenberg, Alpbach, St. Wolfgang) is left as is.
