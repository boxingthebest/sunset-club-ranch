#!/usr/bin/env python3
"""Render the homepage day-to-night hero film with smooth subpixel motion.

The earlier ffmpeg zoompan version stepped the zoom by whole pixels, which made
the hero visibly shake. This renders every frame with a bicubic affine transform
at the output resolution, so the push-in is fluid on desktop and mobile.

Usage: scripts/render_hero_film.py <clip1> <clip2> <clip3> <clip4> <out.mp4>
Clip order defines playback order; the first clip (Photo 01, the Main Backyard)
is the first thing visitors see.
"""
import math
import os
import subprocess
import sys
import tempfile
from PIL import Image

W, H = 1280, 720
FPS = 24
CLIP_FRAMES = 108          # 4.5 s per clip
OFFSET = 3.5               # seconds between clip starts
FADE = 1.0                 # crossfade seconds
ZOOM_FROM, ZOOM_TO = 1.0, 1.07
CROSS = int(FADE * FPS)


def ease(t):
    t = min(max(t, 0.0), 1.0)
    return t * t * (3 - 2 * t)


def crop16x9(im):
    # Downscale to 1600px wide before rendering: fewer high-frequency details,
    # less encoder shimmer, and a smaller file for mobile autoplay.
    im.thumbnail((1600, 1600), Image.LANCZOS)
    w, h = im.size
    if w / h > W / H:
        nw = int(h * W / H)
        x = (w - nw) // 2
        return im.crop((x, 0, x + nw, h))
    nh = int(w * H / W)
    y = (h - nh) // 2
    return im.crop((0, y, w, y + nh))


def frame(im, zoom):
    """Subpixel push-in toward the center of the 16:9 crop."""
    iw, ih = im.size
    sw, sh = iw / zoom, ih / zoom
    sx = (iw - sw) / 2
    sy = (ih - sh) / 2
    a, e = sw / W, sh / H
    return im.transform((W, H), Image.AFFINE, (a, 0, sx, 0, e, sy), resample=Image.BICUBIC)


def main():
    if len(sys.argv) != 6:
        sys.exit(__doc__)
    clips = [Image.open(p).convert('RGB') for p in sys.argv[1:5]]
    clips = [crop16x9(c) for c in clips]
    out = sys.argv[5]
    total = int(OFFSET * (len(clips) - 1) * FPS) + CLIP_FRAMES
    enc = subprocess.Popen([
        'ffmpeg', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}',
        '-r', str(FPS), '-i', '-', '-an', '-c:v', 'libx264', '-profile:v', 'high',
        '-preset', 'slow', '-crf', '26', '-pix_fmt', 'yuv420p', '-movflags', '+faststart',
        out, '-loglevel', 'error'], stdin=subprocess.PIPE)
    with tempfile.TemporaryDirectory() as tmp:
        # Pre-render each clip's frames once.
        paths = []
        for i, im in enumerate(clips):
            frames = []
            for f in range(CLIP_FRAMES):
                z = ZOOM_FROM + (ZOOM_TO - ZOOM_FROM) * ease(f / (CLIP_FRAMES - 1))
                fr = frame(im, z)
                p = os.path.join(tmp, f'{i}-{f:03d}.png')
                fr.save(p, compress_level=1)
                frames.append(p)
            paths.append(frames)
        starts = [int(i * OFFSET * FPS) for i in range(len(clips))]
        for n in range(total):
            active = [i for i, s in enumerate(starts) if s <= n < s + CLIP_FRAMES]
            if not active:
                continue
            layer = Image.open(paths[active[0]][n - starts[active[0]]])
            for i in active[1:]:
                nxt = Image.open(paths[i][n - starts[i]])
                w = ease((n - starts[i]) / CROSS)
                layer = Image.blend(layer, nxt, w)
            enc.stdin.write(layer.tobytes())
    enc.stdin.close()
    enc.wait()


if __name__ == '__main__':
    main()
