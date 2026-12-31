"""Prepare web media from the original assets (originals are only read, never modified)."""
import os, json, shutil
import fitz
from PIL import Image
import numpy as np

SRC = r"D:/هنيدي-كار"
OUT = r"D:/هنيدي-كار/heneidy-auto/public/media"
SCR = os.path.join(os.path.dirname(os.path.abspath(__file__)), ".work")
A = "all/"
C = "Abu-Heneidy-Corolla-1/"
F = "Abu-Heneidy-Fortuner/"
B = "toyota-fernotshar-black/"
L = "LX570/"

# kind: ext = exterior, int = interior, det = detail
CARS = {
    "fortuner-2021": [
        (B + "de6121d7-b8b6-496a-94f3-5ae1b9b519c2.jfif", "ext"),
        (B + "b5f8c7ee-ae19-4e55-8805-21beba7e8f65.jfif", "ext"),
        (B + "693ec91c-252a-4f8b-af0b-7d68ef92eb1d.jfif", "ext"),
        (B + "6dbae87c-1708-4693-b056-8f9ca027b418.jfif", "ext"),
        (B + "464a0c27-ae75-4736-a779-78c6332f9393.jfif", "ext"),
    ],
    "lexus-lx570": [
        (L + "895922097_1127551333471361_3132521701162731927_n.jpg", "ext"),
        (L + "895877546_1127549830138178_1272908336059894151_n.jpg", "ext"),
        (L + "897040476_1127550586804769_410812212938679675_n.jpg", "ext"),
        (L + "897087422_1127549836804844_436733435984442645_n.jpg", "ext"),
        (L + "897252716_1127550993471395_2657384448907396700_n.jpg", "int"),
        (L + "896205581_1127550970138064_2032596885611291250_n.jpg", "int"),
        (L + "899630971_1127550910138070_287954211970977129_n.jpg", "int"),
        (L + "897308894_1127550740138087_8401713643352358654_n.jpg", "int"),
        (L + "897040483_1127551130138048_6628517720400601077_n.jpg", "det"),
        (L + "895429906_1127550566804771_1386556628416286160_n.jpg", "int"),
    ],
    "mercedes-e250": [
        (A + "96a313fa-cc86-493f-9799-3175705a83d0.jfif", "ext"),
        (A + "e307cfc1-0bf9-49d8-ba55-ec38700c26b7.jfif", "ext"),
        (A + "2dd88b96-e343-43c5-b2ad-913cd7a59b44.jfif", "ext"),
        (A + "1f124f3a-8d54-4bb4-b353-c0d9fa905b96.jfif", "ext"),
        (A + "4e048ba1-d14d-44f9-9528-1eee7b0c16a5.jfif", "ext"),
        (A + "d7c4f1e0-9456-4639-b5e4-c395051cdfd5.jfif", "det"),
        (A + "79ecc3bb-7ee9-47c2-abe9-1a2fec1faedf.jfif", "det"),
        (A + "ec84e9f7-c62a-4036-8154-e3fc16532950.jfif", "det"),
        (A + "62eca183-55d9-4bb1-965b-5296d4fbbc4e.jfif", "int"),
        (A + "b07d3c66-556c-4579-bcc7-dbdaecf92438.jfif", "int"),
    ],
    "land-cruiser": [
        (A + "95649e2a-8423-4481-898a-cee4ba306612.jfif", "ext"),
        (A + "bfaf5a63-b5cc-4c27-b98b-58167da7f929.jfif", "ext"),
        (A + "ce3d84fe-d9d2-47e4-a9e1-7d5f0ec2e738.jfif", "ext"),
        (A + "1ccebb0a-3701-403a-a481-581c3d8c8199.jfif", "det"),
        (A + "f840dc14-4016-4866-9e3e-9b522aaecfa4.jfif", "det"),
        (A + "e5eb8915-2a91-4e88-8341-2d707554c4fa.jfif", "det"),
        (A + "a8c36c47-3306-4dab-b0bd-1d6926fc69ee.jfif", "int"),
        (A + "53779ed9-27a8-409d-a7b9-122ec849431c.jfif", "int"),
        (A + "2cb29453-1a3e-4ec1-ad51-9cf6b4bdeb8c.jfif", "det"),
    ],
    "fortuner-black": [
        (A + "27ab24d3-97d0-488a-93a7-60a0069aa7cd.jfif", "ext"),
        (A + "c2b04858-27b1-40bc-b975-d3d46678098b.jfif", "ext"),
        (A + "8b0a9511-d878-4d09-81fc-c6d6519f0816.jfif", "ext"),
        (A + "9360f504-c548-4efb-bd84-2a371957fdda.jfif", "det"),
        (A + "1885d3eb-0d29-489f-a8fa-634e635533da.jfif", "det"),
        (A + "251f30a6-82d0-460a-be0a-217bc67b5525.jfif", "det"),
        (A + "880d6a3d-48c9-41de-889c-e175db7e26f6.jfif", "det"),
        (A + "b9f0fa5e-1478-4a0f-a673-d1d0796fad16.jfif", "int"),
        (A + "d18d0565-63f7-404d-917e-781dfe35b662.jfif", "int"),
        (A + "b7544141-e0a0-4def-a697-81410dccb85c.jfif", "int"),
    ],
    "fortuner-silver": [
        (A + "32a76765-82bb-459c-ab29-daac2679b6b3.jfif", "ext"),
        (F + "MH-Fortuner-06.png", "ext"),
        (F + "d84bda30-54c5-4896-a970-5d2b2b2e011f.png", "ext"),
        (F + "MH-Fortuner-02.png", "det"),
        (F + "MH-Fortuner-03.png", "det"),
        (F + "MH-Fortuner-05.png", "int"),
        (A + "d05549e3-544b-4d15-96fd-aae9d3c9d4ea.jfif", "int"),
        (F + "MH-Fortuner-04.png", "int"),
    ],
    "corolla": [
        (C + "MH-Corolla-01.png", "ext"),
        (A + "c19a0293-9769-4e56-ac58-21be61b505e8.jfif", "ext"),
        (C + "MH-Corolla-05.png", "ext"),
        (A + "8b34a0e0-66e6-4bb4-81c8-b354e6ba9504.jfif", "ext"),
        (C + "MH-Corolla-02.png", "det"),
        (C + "MH-Corolla-04.png", "det"),
    ],
    "mercedes-c180": [
        (A + "b2cc0552-44ad-4e12-97c8-a12fbad92ed4.jfif", "ext"),
    ],
}


def load(rel):
    return Image.open(os.path.join(SRC, rel)).convert("RGB")


def save_webp(im, dst, max_w, q=82):
    if im.width > max_w:
        im = im.resize((max_w, round(im.height * max_w / im.width)), Image.LANCZOS)
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    im.save(dst, "WEBP", quality=q, method=6)
    return im.size


os.makedirs(SCR, exist_ok=True)
manifest = {}
for slug, items in CARS.items():
    if os.path.isdir(f"{OUT}/cars/{slug}"):
        shutil.rmtree(f"{OUT}/cars/{slug}")
    manifest[slug] = []
    for i, (rel, kind) in enumerate(items, 1):
        im = load(rel)
        w, h = save_webp(im, f"{OUT}/cars/{slug}/{i:02d}.webp", 1600 if im.width > im.height else 1200)
        manifest[slug].append({"src": f"/media/cars/{slug}/{i:02d}.webp", "w": w, "h": h, "kind": kind})
    print(slug, len(items))
with open(f"{SCR}/manifest.json", "w", encoding="utf-8") as fh:
    json.dump(manifest, fh, indent=1)

# Frames for FFmpeg: portrait 4:5 reels per car, landscape for hero
for slug, items in CARS.items():
    d = f"{SCR}/reel/{slug}"
    shutil.rmtree(d, ignore_errors=True)
    os.makedirs(d)
    n = 0
    for rel, kind in items:
        im = load(rel)
        if im.width > im.height:
            continue
        # center-crop to 4:5
        tw = round(im.height * 4 / 5)
        if tw <= im.width:
            x = (im.width - tw) // 2
            im = im.crop((x, 0, x + tw, im.height))
        else:
            th = round(im.width * 5 / 4)
            y = (im.height - th) // 2
            im = im.crop((0, y, im.width, y + th))
        n += 1
        im.resize((1080, 1350), Image.LANCZOS).save(f"{d}/{n:02d}.jpg", quality=95)

HERO_L = ["27ab24d3-97d0-488a-93a7-60a0069aa7cd", "32a76765-82bb-459c-ab29-daac2679b6b3", "95649e2a-8423-4481-898a-cee4ba306612", "2dd88b96-e343-43c5-b2ad-913cd7a59b44"]
HERO_P = [F + "d84bda30-54c5-4896-a970-5d2b2b2e011f.png", F + "MH-Fortuner-06.png", A + "bfaf5a63-b5cc-4c27-b98b-58167da7f929.jfif", C + "MH-Corolla-05.png"]
d = f"{SCR}/hero"
shutil.rmtree(d, ignore_errors=True)
os.makedirs(d + "/l"); os.makedirs(d + "/p")
for i, n in enumerate(HERO_L, 1):
    load(A + n + ".jfif").resize((1920, 1280), Image.LANCZOS).save(f"{d}/l/{i:02d}.jpg", quality=95)
for i, rel in enumerate(HERO_P, 1):
    im = load(rel)
    tw = round(im.height * 4 / 5)
    if tw <= im.width:
        x = (im.width - tw) // 2; im = im.crop((x, 0, x + tw, im.height))
    else:
        th = round(im.width * 5 / 4); y = im.height - th; im = im.crop((0, y, im.width, y + th))
    im.resize((1080, 1350), Image.LANCZOS).save(f"{d}/p/{i:02d}.jpg", quality=95)

# Showroom (real facade shots)
save_webp(load(C + "MH-Corolla-05.png"), f"{OUT}/showroom/facade-day.webp", 1440, 84)
save_webp(load(F + "MH-Fortuner-06.png"), f"{OUT}/showroom/facade-night.webp", 1440, 84)
save_webp(load(A + "e307cfc1-0bf9-49d8-ba55-ec38700c26b7.jfif"), f"{OUT}/showroom/mh-sign.webp", 1280, 84)
save_webp(load("عن-هنيدي-اوتوا/b09601ae-b432-4340-bf2a-7f133219da4b.jfif"), f"{OUT}/showroom/corolla-headlight.webp", 1200)

# Approved MH logo, extracted from the brand guide (dark variant: white + gold on black)
doc = fitz.open(f"{SRC}/Abu-Heneidy-Auto-Guide.pdf")
pm = fitz.Pixmap(doc, 34)
dark = np.asarray(Image.frombytes("RGB", (pm.width, pm.height), pm.samples)).astype(np.float32) / 255.0
mx = dark.max(axis=2)
alpha = np.clip((mx - 0.04) / 0.96, 0, 1)
rgb = dark / np.maximum(mx[..., None], 1e-6)
logo = Image.fromarray((np.dstack([np.clip(rgb, 0, 1), alpha]) * 255).astype(np.uint8), "RGBA")
logo = logo.crop(logo.getbbox())
side = max(logo.size)
sq = Image.new("RGBA", (side, side), (0, 0, 0, 0))
sq.paste(logo, ((side - logo.width) // 2, (side - logo.height) // 2))
os.makedirs(f"{OUT}/logos", exist_ok=True)
sq.resize((512, 512), Image.LANCZOS).save(f"{OUT}/logos/mh-mark.png", optimize=True)
sq.save(f"{SCR}/mh-full.png")

# Site icons now come from the owner's chosen logo: run scripts/make_icons.py after this script.
APP = r"D:/هنيدي-كار/heneidy-auto/src/app"
for name, size, pad in [("icon.png", 512, 0.14), ("apple-icon.png", 180, 0.16)]:
    bg = Image.new("RGBA", (size, size), (0, 0, 0, 255))
    inner = round(size * (1 - 2 * pad))
    bg.alpha_composite(sq.resize((inner, inner), Image.LANCZOS), ((size - inner) // 2, (size - inner) // 2))
    bg.convert("RGB").save(f"{APP}/{name}")
ico = Image.new("RGBA", (64, 64), (0, 0, 0, 255))
ico.alpha_composite(sq.resize((56, 56), Image.LANCZOS), (4, 4))
ico.save(f"{APP}/favicon.ico", sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])
print("logo", sq.size)

# Light-background MH logo, from the same brand-guide page (black + gold on white)
pm = fitz.Pixmap(doc, 35)
if pm.alpha:
    pm = fitz.Pixmap(pm, 0)
light = np.asarray(Image.frombytes("RGB", (pm.width, pm.height), pm.samples)).astype(np.float32) / 255.0
ink = 1.0 - light.min(axis=2)
alpha = np.clip((ink - 0.04) / 0.5, 0, 1)
logo_l = Image.fromarray((np.dstack([light, alpha]) * 255).astype(np.uint8), "RGBA")
logo_l = logo_l.crop(logo_l.getbbox())
side = max(logo_l.size)
sq = Image.new("RGBA", (side, side), (0, 0, 0, 0))
sq.paste(logo_l, ((side - logo_l.width) // 2, (side - logo_l.height) // 2))
sq.resize((512, 512), Image.LANCZOS).save(f"{OUT}/logos/mh-mark-light.png", optimize=True)
print("logo light", sq.size)
