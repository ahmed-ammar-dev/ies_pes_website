import sys, os, json
from PIL import Image
root = sys.argv[1]
pub = os.path.join(root, 'public')
out = {}
for dp, _, files in os.walk(os.path.join(pub, 'images')):
    for f in files:
        if not f.endswith('.webp') or '.w480.' in f or '.w960.' in f:
            continue
        p = os.path.join(dp, f)
        im = Image.open(p)
        w, h = im.size
        made = []
        for tw in (480, 960):
            if w <= tw * 1.25:
                continue
            q = p[:-5] + f'.w{tw}.webp'
            if not os.path.exists(q):
                r = im.convert('RGBA' if im.mode in ('RGBA', 'LA', 'P') else 'RGB').resize((tw, round(h * tw / w)), Image.LANCZOS)
                r.save(q, 'WEBP', quality=84, method=6)
            made.append(tw)
        if made:
            rel = '/' + os.path.relpath(p, pub).replace(os.sep, '/')
            out[rel] = {'w': w, 'v': made}
with open(os.path.join(root, 'src', 'data', 'imageVariants.json'), 'w', encoding='utf-8') as fh:
    json.dump(out, fh, ensure_ascii=False, indent=0, sort_keys=True)
print(len(out), 'images with variants')
