# guias -> PSD por pieza (GUIA, centro, PINTA AQUI) + hoja de contacto + manifiesto
import sys, os, re, base64, io, html, importlib.util, shutil
from PIL import Image, ImageDraw, ImageFont
T = os.path.join(os.environ['TEMP'], 'tn'); OUT = os.path.join(T, 'plantillas'); shutil.rmtree(OUT, ignore_errors=True); os.makedirs(OUT)
sp = importlib.util.spec_from_file_location('psd', 'F:/PERSONAL/JEFFERSON/ANIMACION/UNA MANCHA DE LUZ/psd.py'); sys.argv = ['psd', OUT]; psd = importlib.util.module_from_spec(sp); sp.loader.exec_module(psd)
d = open(os.path.join(T, 'guias.html'), encoding='utf8').read(); d = html.unescape(d[d.rindex('<pre>'):]); d = d[d.index('@@') + 2:d.rindex('@@')]
CAR = [('1 SPOT', 'spot_'), ('2 REINA', 'reina_'), ('3 ENEMIGOS', 'e_'), ('4 ANIMALES', 'a_'), ('5 FONDOS', 'fondo_')]
mini = []; n = 0
for li in d.strip().split('\n'):
    nom, w, h, url = li.split('|', 3); w, h = int(w), int(h); im = Image.open(io.BytesIO(base64.b64decode(url.split(',')[1]))).convert('RGBA')
    bb = im.getbbox(); assert bb, nom; borde = bb[0] < 2 or bb[1] < 2 or bb[2] > w - 2 or bb[3] > h - 2
    if borde and not nom.startswith('fondo'): print('TOCA EL BORDE', nom, bb, (w, h))
    car = next(c for c, p in CAR if nom.startswith(p)); os.makedirs(os.path.join(OUT, car), exist_ok=True)
    cen = Image.new('RGBA', (w, h), (0, 0, 0, 0)); dr = ImageDraw.Draw(cen)
    if not nom.startswith('fondo'):
        x, y = w // 2, h // 2; dr.line((x - 40, y, x + 40, y), fill=(255, 0, 90, 255), width=3); dr.line((x, y - 40, x, y + 40), fill=(255, 0, 90, 255), width=3); dr.ellipse((x - 14, y - 14, x + 14, y + 14), outline=(255, 0, 90, 255), width=3)
        if nom[:2] in ('e_', 'a_'): dr.line((0, y, w, y), fill=(0, 140, 255, 160), width=2)
    psd.W, psd.H = w, h; vac = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    psd.psd(os.path.join(OUT, car, nom + '.psd'), [('GUIA (no exportar)', im, 110, True), ('CENTRO DE GIRO (no exportar)', cen, 255, True), ('PINTA AQUI', vac, 255, True)]); n += 1
    m = Image.new('RGB', (220, 220), (122, 143, 192)); q = im.copy(); q.thumbnail((200, 180)); m.paste(q, ((220 - q.width) // 2, 8), q); c2 = cen.copy(); c2.thumbnail((200, 180)); m.paste(c2, ((220 - c2.width) // 2, 8), c2); ImageDraw.Draw(m).text((8, 200), nom, fill=(255, 255, 255)); mini.append(m)
co = 8; ho = Image.new('RGB', (co * 220, -(-len(mini) // co) * 220), (30, 20, 50))
for i, m in enumerate(mini): ho.paste(m, ((i % co) * 220, i // co * 220))
ho.save(os.path.join(OUT, 'TODAS LAS PIEZAS.png')); print(n, 'PSD')
