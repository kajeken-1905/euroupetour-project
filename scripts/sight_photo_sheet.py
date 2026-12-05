#!/usr/bin/env python3
"""Pick sheet + apply for city cards and sight photos (2nd-pass reviews).

Rows come from .picker/<set>_cfg.json (keys: "<city>-city" or "<city>-hN"), candidates from
.picker/<set>_res.json (made by .picker/wide_search.py <set>).

  python3 scripts/sight_photo_sheet.py sheet <set> "<title>"   -> .picker/<set>_candidates.html
  python3 scripts/sight_photo_sheet.py apply <set>             -> reads .picker/<set>_picks.json

City cards are cropped to 960x300 (3.2:1); sight photos are kept at 800px wide (height capped at
800x660). Credits are appended to scripts/landmark_photo_credits.txt. Open the sheet through the
picker server (python3 scripts/place_photo_picker.py serve) at http://127.0.0.1:8765/<set>_candidates.html.
"""

from __future__ import annotations

import html
import io
import json
import os
import re
import sys
import urllib.parse

from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "scripts"))
import place_photo_picker as P  # noqa: E402

W = P.WORK
CITIES = os.path.join(ROOT, "src/data/cities.ts")
CREDITS = os.path.join(ROOT, "scripts/landmark_photo_credits.txt")


def split(pid: str) -> tuple[str, str]:
    city, kind = pid.rsplit("-", 1)
    return city, kind  # kind = "city" or "hN"


def descriptions() -> dict[str, str]:
    src = open(CITIES, encoding="utf-8").read()
    out = {}
    for m in re.finditer(r'\n    id: "([^"]+)",[\s\S]*?blurb: \{\s*ko: "([^"]*)"', src):
        out.setdefault(m.group(1) + "-city", m.group(2))
    for m in re.finditer(r'id: "([^"]+-h\d+)",\s*name: \{[^}]*\},\s*description: \{ ko: "([^"]*)"', src):
        out[m.group(1)] = m.group(2)
    return out


def crop(im: Image.Image, ratio: float, top: bool = False) -> Image.Image:
    w, h = im.size
    if w / h > ratio:
        nw = int(h * ratio)
        return im.crop(((w - nw) // 2, 0, (w - nw) // 2 + nw, h))
    nh = int(w / ratio)
    y = 0 if top else (h - nh) // 3
    return im.crop((0, y, w, y + nh))


def cmd_sheet(s: str, title: str) -> None:
    cfg, res, desc = P.load(f"{s}_cfg.json"), P.load(f"{s}_res.json"), descriptions()
    os.makedirs(os.path.join(W, "t"), exist_ok=True)
    sec, sel = [], {}
    for pid, c in cfg.items():
        city, kind = split(pid)
        is_city = kind == "city"
        ratio, size = (3.2, (400, 125)) if is_city else (2.86, (400, 140))
        cards = []
        for j, x in enumerate(res.get(pid, []), 1):
            if j in c.get("drop", []):
                continue
            k = f"{pid}-{j}"
            im = ImageOps.exif_transpose(Image.open(os.path.join(W, x["file"]))).convert("RGB")
            crop(im, ratio).resize(size).save(os.path.join(W, f"t/{s}_{k}.jpg"), quality=85)
            sel[k] = dict(pid=pid, **x)
            cards.append(
                f'<div class="c pick" data-pid="{pid}" data-key="{k}" onclick="pick(this)" style="width:420px"><b>{j}</b>'
                f'<div class="sq"><img src="t/{s}_{k}.jpg" width={size[0]} height={size[1]} loading="lazy"></div>'
                f'<p class="src">{html.escape(x["title"][:80])}<br>{html.escape(x["lic"])} · {html.escape(x["artist"][:40])} · '
                f'<a href="{x["page"]}" target="_blank" onclick="event.stopPropagation()">원본</a></p></div>')
        cards.append(f'<div class="c pick sel" data-pid="{pid}" data-key="" onclick="pick(this)"><b>선택 안 함</b>'
                     f'<div class="sq"><div class="nobox">사진 없이<br>두기</div></div></div>')
        what = "도시 카드 사진 (3.2:1)" if is_city else "관광 포인트 사진 (카드 비율)"
        d = desc.get(pid, "")
        dp = (f'<p class="desc" style="margin:2px 0 8px;color:#4a4138;font-size:14px;line-height:1.5;max-width:900px">'
              f'{html.escape(d)}</p>') if d else ""
        sec.append(f'<section class="row"><h3>{html.escape(c["name"])} <span class="en">{pid} · {what} · '
                   f'{len(cards) - 1}장</span></h3>{dp}<div class="grid">{"".join(cards)}</div></section>')
    P.dump(sel, f"{s}_sel.json")
    bar = ('<div class="bar"><button onclick="save()">선택 저장</button><span class="msg">선택 <b id="n">0</b>곳 · '
           '곳마다 사진 한 장을 클릭하세요 · <span id="msg"></span></span></div>')
    page = (f'<!doctype html><meta charset="utf-8"><title>{html.escape(title)}</title>{P.SHEET_CSS}'
            f'{P.SHEET_JS % json.dumps(s)}<h1>{html.escape(title)}</h1>'
            '<p>위키미디어·플리커의 CC0·CC BY·CC BY-SA만 (NC·ND 제외) · 실제 카드 비율로 잘라 보여 줍니다 · '
            '곳마다 한 장씩 골라 주세요(맞는 사진이 없으면 "선택 안 함")</p>'
            f'{bar}{"".join(sec)}')
    open(os.path.join(W, f"{s}_candidates.html"), "w", encoding="utf-8").write(page)
    print(len(sel), "candidates →", f"http://127.0.0.1:8765/{s}_candidates.html")


def full_url(x: dict) -> str:
    # Special:FilePath gets 429 quickly; a standard-width (1280px) thumbnail on upload.wikimedia.org does not.
    u = x["img"].split("?")[0]
    if "upload.wikimedia.org" in u and "/thumb/" not in u:
        base, name = u.rsplit("/", 1)
        thumb = base.replace("/commons/", "/commons/thumb/", 1) + f"/{name}/1280px-{name}"
        if name.lower().endswith((".tif", ".tiff")):
            thumb += ".jpg"
        return thumb
    return x["img"]


def curl(url: str) -> bytes | None:
    import subprocess
    import time
    for i in range(4):
        r = subprocess.run(["curl", "-s", "-L", "-m", "60", "-A", P.UA + " (personal travel app)", "-w", "\n%{http_code}", url],
                           capture_output=True)
        body, _, code = r.stdout.rpartition(b"\n")
        if code == b"200" and len(body) > 5000:
            return body
        time.sleep(10 * (i + 1))
    return None


def cmd_apply(s: str) -> None:
    sel = P.load(f"{s}_sel.json")
    picks = P.load(f"{s}_picks.json")["picks"]
    lines = []
    for pid, k in picks.items():
        x = sel[k]
        city, kind = split(pid)
        b = open(os.path.join(ROOT, x["local"]), "rb").read() if x.get("local") else (curl(full_url(x)) or curl(x["img"]))
        if not b:
            print("FAILED", pid, k)
            continue
        im = ImageOps.exif_transpose(Image.open(io.BytesIO(b))).convert("RGB")
        if kind == "city":
            rel = f"cities/{city}.jpg"
            im = crop(im, 3.2).resize((960, 300), Image.LANCZOS)
        else:
            rel = f"highlights/{city}-{kind[1:]}.jpg"
            if im.width / im.height < 800 / 660:
                im = crop(im, 800 / 660, top=True)
            im = im.resize((800, round(800 * im.height / im.width)), Image.LANCZOS)
        im.save(os.path.join(ROOT, "public", rel), quality=78)
        lic = x["lic"] if x["lic"].upper() in ("CC0", "PUBLIC DOMAIN") or x["lic"].startswith("CC") else "CC " + x["lic"]
        lines.append(f'{rel} | {x["page"]} | {lic} | {x["artist"]}')
        print("ok", rel)
    with open(CREDITS, "a", encoding="utf-8") as f:
        f.write("\n".join(lines) + "\n")
    print(len(lines), "applied")


if __name__ == "__main__":
    a = sys.argv[1:]
    if a[0] == "sheet":
        cmd_sheet(a[1], a[2])
    elif a[0] == "apply":
        cmd_apply(a[1])
