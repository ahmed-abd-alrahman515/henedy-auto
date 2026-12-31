"""Site icons and the Google (schema.org) logo from the approved MH logo (owner's pick, 2027-01-01).
The original is only read. Re-run after changing SRC: python scripts/make_icons.py"""
from PIL import Image

SRC = r"D:/هنيدي-كار/MH-17-Logos/d1c08cce-d69d-4b0d-8171-0cdbef1c28c0.png"
ROOT = r"D:/هنيدي-كار/heneidy-auto"

im = Image.open(SRC).convert("RGB")
mark = im.crop(im.convert("L").point(lambda v: 255 if v > 40 else 0).getbbox())


def square(size, pad):
    """The mark centred on black, with `pad` (share of the side) on every edge."""
    out = Image.new("RGB", (size, size), (0, 0, 0))
    inner = round(size * (1 - 2 * pad))
    m = mark.copy()
    m.thumbnail((inner, inner), Image.LANCZOS)
    out.paste(m, ((size - m.width) // 2, (size - m.height) // 2))
    return out


square(512, 0.10).save(f"{ROOT}/public/media/logos/mh-logo-square.png", optimize=True)
square(512, 0.10).save(f"{ROOT}/src/app/icon.png", optimize=True)
square(180, 0.12).save(f"{ROOT}/src/app/apple-icon.png", optimize=True)
square(256, 0.06).convert("RGBA").save(f"{ROOT}/src/app/favicon.ico", sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])
print("icons written")
