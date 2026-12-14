"""Split a tall PNG into review chunks: python preview.py <png> <outdir> [chunk_px] [scale]"""
import sys
from PIL import Image

src, out = sys.argv[1], sys.argv[2]
chunk = int(sys.argv[3]) if len(sys.argv) > 3 else 2000
scale = float(sys.argv[4]) if len(sys.argv) > 4 else 0.5
im = Image.open(src)
w, h = im.size
name = src.replace('\\', '/').split('/')[-1][:-4]
for i, y in enumerate(range(0, h, chunk)):
    part = im.crop((0, y, w, min(h, y + chunk)))
    part.resize((int(part.width * scale), int(part.height * scale))).save(f'{out}/{name}-{i}.png')
    print(f'{out}/{name}-{i}.png')
