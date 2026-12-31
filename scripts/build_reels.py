"""Build temporary Ken-Burns reels from the real photos (placeholders until real videos arrive)."""
import glob, os, subprocess, sys
from PIL import Image

SCR = os.path.join(os.path.dirname(os.path.abspath(__file__)), ".work")
PUB = r"D:/هنيدي-كار/heneidy-auto/public/media"
FPS = 30


def build(frames, out, w, h, shot=3.2, fade=0.7, crf=27, crop=None, upscale=3):
    cmd = ["ffmpeg", "-v", "error", "-y"]
    # one still per input; zoompan turns each still into d frames.
    # the first still is appended again (zooming out to 1.0) so the loop seam is invisible
    frames = list(frames) + [frames[0]]
    n = len(frames)
    for f in frames:
        cmd += ["-i", f]
    d = int(shot * FPS)
    parts = []
    for i in range(n):
        zin = i % 2 == 0 and i != n - 1
        z = f"'min(1+0.10*on/{d},1.10)'" if zin else f"'max(1.10-0.10*on/{d},1.0)'"
        pre = f"crop={crop}," if crop else ""
        parts.append(
            f"[{i}:v]{pre}scale={w*upscale}:{h*upscale}:flags=lanczos,"
            f"zoompan=z={z}:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={d}:s={w}x{h}:fps={FPS},"
            f"setsar=1,format=yuv420p[v{i}]"
        )
    last = "v0"
    for i in range(1, n):
        off = round(i * (shot - fade), 3)
        parts.append(f"[{last}][v{i}]xfade=transition=fade:duration={fade}:offset={off}[x{i}]")
        last = f"x{i}"
    total = n * shot - (n - 1) * fade
    parts.append(f"[{last}]null[out]")
    cmd += ["-filter_complex", ";".join(parts), "-map", "[out]", "-an",
            "-c:v", "libx264", "-preset", "slow", "-crf", str(crf), "-pix_fmt", "yuv420p",
            "-profile:v", "high", "-movflags", "+faststart", out]
    os.makedirs(os.path.dirname(out), exist_ok=True)
    subprocess.run(cmd, check=True)
    print(out, os.path.getsize(out) // 1024, "KB", f"{total:.1f}s")


def poster(src_jpg, out, w, crop_box=None):
    im = Image.open(src_jpg).convert("RGB")
    if crop_box:
        im = im.crop(crop_box)
    im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    os.makedirs(os.path.dirname(out), exist_ok=True)
    im.save(out, "WEBP", quality=80, method=6)


which = sys.argv[1] if len(sys.argv) > 1 else "all"

if which in ("all", "hero"):
    L = sorted(glob.glob(f"{SCR}/hero/l/*.jpg"))
    P = sorted(glob.glob(f"{SCR}/hero/p/*.jpg"))
    # 1920x1280 -> 16:9 crop, slightly favouring the lower part where the cars sit
    build(L, f"{PUB}/videos/hero-desktop.mp4", 1600, 900, shot=5.0, fade=1.2, crf=28, crop="1920:1080:0:130", upscale=2)
    build(P, f"{PUB}/videos/hero-mobile.mp4", 720, 900, shot=5.0, fade=1.2, crf=28, upscale=2)
    poster(L[0], f"{PUB}/posters/hero-desktop.webp", 1600, (0, 130, 1920, 1210))
    poster(P[0], f"{PUB}/posters/hero-mobile.webp", 720)

if which in ("all", "reels"):
    for d in sorted(glob.glob(f"{SCR}/reel/*")):
        slug = os.path.basename(d)
        fr = sorted(glob.glob(f"{d}/*.jpg"))[:6]
        if len(fr) < 3:
            continue
        build(fr, f"{PUB}/videos/reel-{slug}.mp4", 720, 900, shot=3.0, fade=0.6, crf=27)
        poster(fr[0], f"{PUB}/posters/reel-{slug}.webp", 720)
