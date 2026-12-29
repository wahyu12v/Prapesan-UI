# Menyusun foto katalog: latar contoh (foto milik selesaiin.web.id) + layar Prapesan + kartu kaca.
import sys
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance
D = sys.argv[1]
SCREEN = sys.argv[2] if len(sys.argv) > 2 else 'layar-dashboard.png'
LAYER = sys.argv[3] if len(sys.argv) > 3 else 'kartu-layer.png'
OUT = sys.argv[4] if len(sys.argv) > 4 else 'prapesan-katalog'
base = Image.open(f'{D}/ref/contoh.jpg').convert('RGB')
W, H = base.size

# 1) Layar laptop: tempel screenshot dengan perspektif (sudut layar diukur dari foto)
quad = [(304, 136), (1007, 136), (1012, 577), (299, 577)]  # TL TR BR BL
shot = Image.open(f'{D}/bahan/{SCREEN}').convert('RGB')
sw, sh = shot.size
def coeffs(dst, src):
    A, B = [], []
    for (x, y), (u, v) in zip(dst, src):
        A += [[x, y, 1, 0, 0, 0, -u * x, -u * y], [0, 0, 0, x, y, 1, -v * x, -v * y]]; B += [u, v]
    # eliminasi Gauss 8x8 (tanpa numpy)
    M = [row + [b] for row, b in zip(A, B)]; n = 8
    for i in range(n):
        piv = max(range(i, n), key=lambda r: abs(M[r][i])); M[i], M[piv] = M[piv], M[i]
        for r in range(n):
            if r != i:
                f = M[r][i] / M[i][i]; M[r] = [a - f * c for a, c in zip(M[r], M[i])]
    return [M[i][n] / M[i][i] for i in range(n)]
SS = 3  # supersampling supaya tepi layar halus
big = shot.transform((W * SS, H * SS), Image.PERSPECTIVE, coeffs([(x * SS, y * SS) for x, y in quad], [(0, 0), (sw, 0), (sw, sh), (0, sh)]), Image.BICUBIC)
mask = Image.new('L', (W * SS, H * SS), 0); ImageDraw.Draw(mask).polygon([(x * SS, y * SS) for x, y in quad], fill=255)
big = big.resize((W, H), Image.LANCZOS); mask = mask.resize((W, H), Image.LANCZOS)
# layar sedikit lebih redup & hangat seperti foto aslinya
big = ImageEnhance.Brightness(big).enhance(0.985)
base.paste(big, (0, 0), mask)
# kamera / notch di tengah atas
d = ImageDraw.Draw(base)
d.rounded_rectangle((614, 133, 670, 150), radius=6, fill=(10, 11, 13))
# pantulan kaca halus di layar
gl = Image.new('L', (W, H), 0); ImageDraw.Draw(gl).polygon([(560, 136), (760, 136), (520, 577), (320, 577)], fill=14)
gl = gl.filter(ImageFilter.GaussianBlur(30)); m2 = Image.composite(gl, Image.new('L', (W, H), 0), mask)
base = Image.composite(Image.new('RGB', (W, H), (255, 255, 255)), base, m2)

# 2) Buramkan latar di bawah bingkai kaca
frames = [(80, 299, 396, 574), (941, 194, 1197, 462), (889, 467, 1121, 561)]
blur = base.filter(ImageFilter.GaussianBlur(14))
for x0, y0, x1, y1 in frames:
    fm = Image.new('L', (W, H), 0); ImageDraw.Draw(fm).rounded_rectangle((x0, y0, x1, y1), radius=20, fill=255)
    base = Image.composite(blur, base, fm)

# 3) Lapisan kartu (dirender 2x, transparan)
layer = Image.open(f'{D}/bahan/{LAYER}').convert('RGBA').resize((W, H), Image.LANCZOS)
out = Image.alpha_composite(base.convert('RGBA'), layer).convert('RGB')
out.save(f'{D}/{OUT}.jpg', quality=92, subsampling=0, dpi=(300, 300))
out.save(f'{D}/{OUT}.png')
print('ok', out.size)
