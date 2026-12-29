# Membuat lapisan kartu kaca (HTML) untuk foto katalog. Posisi bingkai sama dengan foto contoh.
import sys, json
FRAMES = {'L': (80, 299, 316, 275), 'R': (941, 194, 256, 268), 'B': (889, 467, 232, 94)}
cfg = json.load(open(sys.argv[1], encoding='utf8'))
def slot(k, v):
    x, y, w, h = FRAMES[k]
    inner = f'<img src="{v["img"]}" style="width:100%;height:100%;object-fit:contain">' if 'img' in v else v['html']
    return f'<div class="glass" style="left:{x}px;top:{y}px;width:{w}px;height:{h}px"><div class="in" style="background:{v.get("bg", "#fff")}">{inner}</div></div>'
p = cfg['pill']
html = f'''<!DOCTYPE html><html><head><meta charset="utf-8">{cfg.get("head", "")}<style>
html,body{{background:transparent!important;width:1280px;height:800px;margin:0;overflow:hidden}} body{{position:relative;font-family:{cfg.get("font", "sans-serif")}}}
.glass{{position:absolute;box-sizing:border-box;border-radius:20px;padding:10px;background:rgba(255,255,255,.30);border:1px solid rgba(255,255,255,.7);box-shadow:0 22px 44px -14px rgba(10,15,20,.5),0 4px 10px rgba(10,15,20,.12),inset 0 1px 0 rgba(255,255,255,.8)}}
.in{{border-radius:13px;height:100%;overflow:hidden;box-sizing:border-box;display:flex;align-items:center;justify-content:center}}
</style></head><body>
<div style="position:absolute;left:268px;top:206px;width:132px;height:41px;box-sizing:border-box;border-radius:10px;background:{p["bg"]};color:{p["fg"]};box-shadow:0 10px 22px -8px rgba(10,15,20,.55),0 2px 5px rgba(10,15,20,.15);display:flex;align-items:center;justify-content:center;gap:7px;font-size:12.5px;font-weight:600;{p.get("style", "")}">{p["html"]}</div>
{"".join(slot(k, v) for k, v in cfg["slots"].items())}
</body></html>'''
open(sys.argv[2], 'w', encoding='utf8').write(html)
