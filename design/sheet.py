"""Contact sheet: python sheet.py <out.png> <cols> <thumb_w> <png> [png ...] (each thumb cropped to max height thumb_w*1.4)"""
import sys
from PIL import Image

out, cols, tw = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])
ims = []
for p in sys.argv[4:]:
    im = Image.open(p).convert('RGB')
    s = tw / im.width
    im = im.resize((tw, int(im.height * s)))
    ims.append(im.crop((0, 0, tw, min(im.height, int(tw * float(__import__('os').environ.get('RATIO', '1.4')))))))
rows = (len(ims) + cols - 1) // cols
rh = [max(i.height for i in ims[r * cols:(r + 1) * cols]) for r in range(rows)]
sheet = Image.new('RGB', (cols * (tw + 16) + 16, sum(rh) + 16 * (rows + 1)), (60, 56, 54))
y = 16
for r in range(rows):
    for c, im in enumerate(ims[r * cols:(r + 1) * cols]):
        sheet.paste(im, (16 + c * (tw + 16), y))
    y += rh[r] + 16
sheet.save(out)
print(out, sheet.size)
