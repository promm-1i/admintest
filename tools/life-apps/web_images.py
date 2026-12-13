"""Play store pictures -> web images for the life-app pages (public/<slug>/img/).

Each phone screenshot has its caption lines (and sometimes a small pill) baked into the top, y 127~388 of 1920.
The page sets those lines as real text beside the picture, so the caption band is cut off. By default the cut sits
40px above where the picture's content starts, but never into the caption; `crop` pins one row for every shot
(다달이, approved that way) and `crops` pins it for single shots. What is left keeps the store's own light ground (#F8F9F9) so it melts into the page.
Each picture is saved at 540 and 1080 wide (webp).

Some sets run store pictures 2 and 3 into each other (one phone straddles the edge, picture 2 has no caption).
`pano` joins them into one wide picture, cut at the same row, saved at 1080 and 2160 wide as shot-2-3-*.webp.

The share picture og-ko.jpg (1200x630) is the feature graphic scaled to 1200 wide, padded top and bottom with its
own edge colour.

Sources are the files Play serves now (sha256 matched against the ko-KR listing on 2026-12-01). Pick-log's live set
is older than its repo, so it was downloaded from the listing into play-todaychoice/.

Dutchpay, fridge, sudoku and onecard have photographed scenes (the caption sits on the photo, not on a flat ground), so
they pin `crop` (the first row below the caption) and the page rounds the picture's corners instead of fading it.
Their sources are the files Play serves now too (sha256 matched against the ko-KR listing on 2026-12-13, with bycolor
out-policy-1206 and yutnori out-106). `pat` is the source file name with {n} for the picture number (default
shot-{n}.png), `names` lists the files in order when they are not numbered, `feature` is the feature graphic's name.

Usage: python web_images.py <slug> [<slug> ...]   (prints each picture's size, for the page's width/height)
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]  # mintcl-netlify-spa
WEB = Path("C:/web-project")
OUT_MIX = "design/store/light-v1/out-mix"
OUT = "design/store/light-v1/out"

# src: folder with shot-N.png + feature-1024x500.png; shots: single pictures the page uses; pano: (2, 3) joined
APPS = {
    "dadal": {"src": WEB / "dadal/design/store/s25-v2", "crop": 400, "shots": [1, 2, 3, 4, 5, 6, 7, 8]},
    "shiftcalendar": {"src": WEB / "shiftcalendar" / OUT, "shots": [1, 4, 5, 6, 7, 8], "pano": (2, 3)},
    "giftwallet": {"src": WEB / "giftwallet" / OUT_MIX, "shots": [1, 2, 3, 4, 5, 6, 7, 8]},
    "schoolmeal": {"src": WEB / "schoolmeal" / OUT_MIX, "shots": [1, 2, 3, 4, 5, 6, 7, 8]},
    "petcare": {"src": WEB / "petcare" / OUT_MIX, "shots": [1, 2, 3, 4, 5, 6, 7, 8]},
    # 7: the plus pill runs into the phone's shadow, so the cut is pinned just under the pill
    "todayfood": {"src": WEB / "todayfood" / OUT, "shots": [1, 4, 5, 6, 7, 8], "pano": (2, 3), "crops": {7: 396}},
    "todaychoice": {"src": HERE / "play-todaychoice", "shots": [1, 4, 5, 6, 7], "pano": (2, 3)},
    "passwordgenerator": {"src": WEB / "passwordgenerator" / OUT, "shots": [1, 4, 5, 6, 7], "pano": (2, 3)},
    "randomlotto": {"src": WEB / "randomlotto" / OUT, "shots": [1, 4, 5, 6, 7, 8], "pano": (2, 3)},
    "wordpath": {"src": WEB / "wordpath" / OUT_MIX, "shots": [1, 2, 3, 4, 5, 6, 7, 8]},
    "dutchpay": {"src": WEB / "dutchpay/design/store/scene-v2/out/ko", "pat": "phone-{n}.png", "crop": 340,
                 "feature": WEB / "dutchpay/design/store/scene-v1/out/ko/feature-1024x500.png", "shots": [1, 2, 3, 4, 5, 6, 7, 8]},
    "fridge": {"src": WEB / "fridge/design/store/scene-v2/out/ko", "pat": "phone-{n}.png", "crop": 340, "shots": [1, 2, 3, 4, 5, 6, 7, 8]},
    "sudoku": {"src": WEB / "sudoku/design/store/scene-v2/out/ko", "pat": "phone-{n}.png", "crop": 350,
                "feature": WEB / "sudoku/design/store/scene-v1/out/ko/feature-1024x500.png", "shots": [1, 2, 3, 4, 5, 6, 7, 8]},
    "onecard": {
        "src": WEB / "onecard/design/store/v3/out/ko", "pat": "phone-{n}.png", "crop": 470, "shots": [1, 2, 3, 4, 5, 6, 7, 8],
    },
    "bycolor": {"src": WEB / "bycolor/design/store/light-v1/out-policy-1206", "shots": [1, 2, 3, 4, 5, 6, 7, 8]},
    "yutnori": {"src": WEB / "yutnori/design/store/light-v2B/out-106", "shots": [1, 2, 3, 4, 5, 6, 7, 8]},
}


def auto_crop(im: Image.Image) -> int:
    """First row to keep: 40px above the content, never above the end of the caption band (rows < 400)."""
    a = np.asarray(im).astype(int)
    rows = (np.abs(a - a[4, 4]).max(axis=2) > 10).any(axis=1)
    cap_end, y = 0, 0
    while y < len(rows):
        if rows[y]:
            y0 = y
            while y < len(rows) and rows[y]:
                y += 1
            if y > 400:  # the first band that reaches past the caption area is the picture's content
                return max(cap_end + 4, y0 - 40)
            cap_end = y
        y += 1
    return cap_end + 4


def save(im: Image.Image, out: Path, name: str, widths) -> None:
    for w in widths:
        h = round(im.height * w / im.width)
        im.resize((w, h), Image.LANCZOS).save(out / f"{name}-{w}.webp", "WEBP", quality=82, method=6)


def edge_colour(im: Image.Image) -> tuple:
    """Median colour of the feature graphic's top and bottom rows (its flat ground)."""
    px = [im.getpixel((x, y)) for y in (0, im.height - 1) for x in range(0, im.width, 8)]
    return tuple(sorted(c[i] for c in px)[len(px) // 2] for i in range(3))


def make(slug: str) -> None:
    cfg = APPS[slug]
    out = ROOT / "public" / slug / "img"
    out.mkdir(parents=True, exist_ok=True)
    name = lambda n: cfg["names"][n - 1] + ".png" if "names" in cfg else cfg.get("pat", "shot-{n}.png").format(n=n)
    load = lambda n: Image.open(cfg["src"] / name(n)).convert("RGB")
    for n in cfg["shots"]:
        im = load(n)
        top = cfg.get("crops", {}).get(n) or cfg.get("crop") or auto_crop(im)
        im = im.crop((0, top, im.width, im.height))
        save(im, out, f"shot-{n}", (540, 1080))
        print(f"{slug} shot-{n} 1080x{im.height} (cut {top})")
    if "pano" in cfg:
        a, b = (load(n) for n in cfg["pano"])
        top = max(auto_crop(a), auto_crop(b))
        pano = Image.new("RGB", (a.width + b.width, a.height))
        pano.paste(a, (0, 0))
        pano.paste(b, (a.width, 0))
        pano = pano.crop((0, top, pano.width, pano.height))
        save(pano, out, "shot-2-3", (1080, 2160))
        print(f"{slug} shot-2-3 2160x{pano.height} (cut {top})")
    feat = Image.open(cfg["src"] / cfg.get("feature", "feature-1024x500.png")).convert("RGB")
    scaled = feat.resize((1200, round(feat.height * 1200 / feat.width)), Image.LANCZOS)
    og = Image.new("RGB", (1200, 630), edge_colour(feat))
    og.paste(scaled, (0, (630 - scaled.height) // 2))
    og.save(out / "og-ko.jpg", "JPEG", quality=88, optimize=True, progressive=True)
    print(slug, "og-ko.jpg", og.size)


if __name__ == "__main__":
    for s in sys.argv[1:] or APPS:
        make(s)
