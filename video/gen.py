import math, os, sys, random, unicodedata
from multiprocessing import Pool
from PIL import Image, ImageDraw, ImageFilter, ImageChops

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "frames")
PORTRAIT = "/Users/albnclv/Documents/Claudecodedev/Portfolio/public/portrait.jpg"
W, H, LW, LH = 1080, 1920, 270, 480
SCENE_S, GROUND = 6, 250

GL = {}
for ch, r in {
 "A":"01110,10001,10001,11111,10001,10001,10001","B":"11110,10001,10001,11110,10001,10001,11110",
 "C":"01110,10001,10000,10000,10000,10001,01110","D":"11110,10001,10001,10001,10001,10001,11110",
 "E":"11111,10000,10000,11110,10000,10000,11111","F":"11111,10000,10000,11110,10000,10000,10000",
 "G":"01110,10001,10000,10111,10001,10001,01111","H":"10001,10001,10001,11111,10001,10001,10001",
 "I":"01110,00100,00100,00100,00100,00100,01110","J":"00111,00010,00010,00010,00010,10010,01100",
 "K":"10001,10010,10100,11000,10100,10010,10001","L":"10000,10000,10000,10000,10000,10000,11111",
 "M":"10001,11011,10101,10101,10001,10001,10001","N":"10001,11001,10101,10011,10001,10001,10001",
 "O":"01110,10001,10001,10001,10001,10001,01110","P":"11110,10001,10001,11110,10000,10000,10000",
 "Q":"01110,10001,10001,10001,10101,10010,01101","R":"11110,10001,10001,11110,10100,10010,10001",
 "S":"01111,10000,10000,01110,00001,00001,11110","T":"11111,00100,00100,00100,00100,00100,00100",
 "U":"10001,10001,10001,10001,10001,10001,01110","V":"10001,10001,10001,10001,10001,01010,00100",
 "W":"10001,10001,10001,10101,10101,11011,10001","X":"10001,10001,01010,00100,01010,10001,10001",
 "Y":"10001,10001,01010,00100,00100,00100,00100","Z":"11111,00001,00010,00100,01000,10000,11111",
 "0":"01110,10001,10011,10101,11001,10001,01110","1":"00100,01100,00100,00100,00100,00100,01110",
 "2":"01110,10001,00001,00010,00100,01000,11111","3":"11110,00001,00001,01110,00001,00001,11110",
 "4":"00010,00110,01010,10010,11111,00010,00010","5":"11111,10000,11110,00001,00001,10001,01110",
 "6":"00110,01000,10000,11110,10001,10001,01110","7":"11111,00001,00010,00100,01000,01000,01000",
 "8":"01110,10001,10001,01110,10001,10001,01110","9":"01110,10001,10001,01111,00001,00010,01100",
 ".":"00000,00000,00000,00000,00000,01100,01100",",":"00000,00000,00000,00000,01100,00100,01000",
 ":":"00000,01100,01100,00000,01100,01100,00000","'":"00100,00100,01000,00000,00000,00000,00000",
 "-":"00000,00000,00000,11111,00000,00000,00000","+":"00000,00100,00100,11111,00100,00100,00000",
 "&":"01100,10010,10100,01000,10101,10010,01101","/":"00001,00001,00010,00100,01000,10000,10000",
 "!":"00100,00100,00100,00100,00100,00000,00100",">":"10000,01000,00100,00010,00100,01000,10000",
 " ":"00000,00000,00000,00000,00000,00000,00000","?":"01110,10001,00010,00100,00100,00000,00100",
 "%":"11001,11010,00010,00100,01000,01011,10011",
}.items(): GL[ch] = r.split(",")

def text_w(s, sc): return len(s) * 6 * sc - sc

def draw_text(d, x, y, s, sc, col, shadow=(0, 0, 0)):
    cx = x
    for ch in unicodedata.normalize("NFD", s.upper()):
        if unicodedata.combining(ch):
            ax = cx - 6 * sc
            pts = {0x301: [(3, -2), (2, -1)], 0x300: [(1, -2), (2, -1)], 0x302: [(2, -2), (1, -1), (3, -1)],
                   0x327: [(2, 7), (1, 8)]}.get(ord(ch), [])
            for (px, py) in pts:
                for c, o in ((shadow, sc), (col, 0)):
                    d.rectangle([ax + px * sc + o, y + py * sc + o, ax + px * sc + o + sc - 1, y + py * sc + o + sc - 1], fill=c)
            continue
        g = GL.get(ch, GL["?"])
        for c, o in ((shadow, sc), (col, 0)):
            for ry, row in enumerate(g):
                for rx, v in enumerate(row):
                    if v == "1":
                        X, Y = cx + rx * sc + o, y + ry * sc + o
                        d.rectangle([X, Y, X + sc - 1, Y + sc - 1], fill=c)
        cx += 6 * sc

def lerp(a, b, t): return tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(3))
def ease(x): x = max(0, min(1, x)); return 1 - (1 - x) ** 3

SCENES = [
 dict(chap="PRESS START", per="", title="ALBAN CALVO", land="gate",
      lines=["RESPONSABLE IA &", "AUTOMATISATION,", "EN ALTERNANCE CHEZ TALCOLR."], stat=None,
      sky=((20, 16, 60), (130, 60, 130)), acc=(255, 214, 90)),
 dict(chap="CHAPITRE 1", per="2020 > 2025", title="INFRA & CLOUD", land="server",
      lines=["5 ANS D'ADMIN SYSTEMES", "ET RESEAUX EN PRODUCTION,", "DE LA PME AU GROUPE:", "500 SERVEURS."], stat=95,
      sky=((10, 30, 70), (40, 130, 160)), acc=(120, 230, 255)),
 dict(chap="CHAPITRE 2", per="2020 > 2025", title="CYBERSECURITE", land="shield",
      lines=["LA SECURITE COMME REFLEXE:", "RESEAU, SAUVEGARDES", "IMMUABLES, DETECTION.", "FORTINET VEEAM DARKTRACE"], stat=85,
      sky=((30, 10, 40), (160, 50, 80)), acc=(255, 120, 130)),
 dict(chap="CHAPITRE 3", per="2025 > AUJ.", title="AGENTS IA & RAG", land="crystal",
      lines=["AGENTS A MEMOIRE VECTORIELLE", "QUI REPONDENT DEPUIS UNE", "BASE DOCUMENTAIRE, SOURCES", "A L'APPUI."], stat=90,
      sky=((10, 20, 60), (100, 40, 150)), acc=(200, 140, 255)),
 dict(chap="CHAPITRE 4", per="2025 > AUJ.", title="N8N & MAKE", land="nodes",
      lines=["PROCESSUS DE BOUT EN BOUT:", "WEBHOOKS, APIS, BASES", "DE DONNEES, NOTIFICATIONS.", "HOME LAB DOCKER + SUPABASE"], stat=92,
      sky=((60, 25, 60), (245, 145, 70)), acc=(255, 170, 80)),
 dict(chap="CHAPITRE 5", per="2025 > AUJ.", title="VIBE CODING", land="laptop",
      lines=["DES INTERFACES WEB COMPLETES", "SANS CODE TRADITIONNEL.", "CLAUDE CODE, LOVABLE, BOLT.", "CE SITE EN EST LA PREUVE."], stat=85,
      sky=((8, 30, 40), (40, 150, 115)), acc=(120, 255, 170)),
 dict(chap="CHAPITRE 6", per="JAN. 2026 > JAN. 2027", title="TALCOLR", land="castle",
      lines=["RESP. IA & AUTOMATISATION", "EN ALTERNANCE.", "CHEF DE PROJET IA & NO-CODE", "OREEGAMI, TITRE RNCP NIV. 6"], stat=75,
      sky=((50, 40, 90), (250, 195, 115)), acc=(255, 220, 110)),
 dict(chap="CHAPITRE 7", per="2025 > AUJ.", title="RGPD & EU AI ACT", land="scroll",
      lines=["CONFORMITE DES LA CONCEPTION", "DES AUTOMATISATIONS,", "PAS RATTRAPEE APRES COUP."], stat=80,
      sky=((10, 20, 80), (60, 95, 205)), acc=(255, 225, 90)),
 dict(chap="FIN DU TRAILER", per="", title="A SUIVRE...", land="portrait",
      lines=["MERCI D'AVOIR REGARDE.", "MON PORTFOLIO EN LIGNE:", "LIEN EN BIO."], stat=None,
      sky=((20, 16, 60), (130, 60, 130)), acc=(255, 214, 90)),
]
TYPE_START, TYPE_RATE = 0.9, 30

HERO = ["....hhhhhh....", "...hhhhhhhh...", "..hhhhhhhhhh..", "..hhssssssss..",
        "..hskssssksh..", "...hssssssh...", "....hssssh....", "...bbbbbbbb...", "..bbbbbbbbbb..", "..bbbyyyybbb..",
        ".sbbbbbbbbbbs.", ".sbbbbbbbbbbs.", "..bbbbbbbbbb..", "..bbbbbbbbbb..", "...gggggggg..."]
LEGS_A = ["...nnn..nnn...", "...nnn..nnn...", "...nnn..nnn...", "..kkkk..kkkk.."]
LEGS_B = ["...nnnnnnnn...", "...nnnnnnnn...", "...nnnnnnnn...", "...kkkkkkkk..."]
PAL = dict(h=(60, 40, 35), s=(242, 196, 156), k=(25, 20, 30), b=(40, 125, 170), y=(255, 214, 90), g=(120, 80, 50),
           n=(70, 60, 110))

def put(d, ox, oy, s, x, y, w, h, c):
    if w <= 0 or h <= 0: return
    d.rectangle([ox + x * s, oy + y * s, ox + (x + w) * s - 1, oy + (y + h) * s - 1], fill=c + (255,))

def draw_hero(d, x, y, walking, t):
    s = 2
    odd = walking and int(t * 6) % 2 == 1
    rows = HERO + (LEGS_B if odd else LEGS_A)
    ox, oy = x - 7 * s, y - len(rows) * s - (s if odd else 0)
    for r, row in enumerate(rows):
        for c, ch in enumerate(row):
            if ch != ".": put(d, ox, oy, s, c, r, 1, 1, PAL[ch])

def landmark(d, kind, x, y, t, acc):
    s = 2
    P = lambda a, b, w, h, c: put(d, x, y, s, a, b, w, h, c)
    if kind == "server":
        for off, hh in ((-14, 20), (2, 28)):
            P(off, -hh, 12, hh, (38, 42, 60)); P(off, -hh, 12, 1, (90, 100, 130))
            for i in range(hh // 4):
                P(off + 1, -hh + 2 + i * 4, 10, 3, (22, 25, 38))
                col = [(80, 255, 130), (255, 90, 90), (255, 210, 80)][(int(t * 6) + i * 3) % 3]
                P(off + 2, -hh + 3 + i * 4, 1, 1, col); P(off + 4, -hh + 3 + i * 4, 4, 1, (60, 66, 90))
    elif kind == "shield":
        for r in range(32):
            w = 11 if r < 18 else max(0, 11 - (r - 18) * 11 // 15)
            base = (60, 90, 170) if abs(r - (t * 14) % 32) > 1.5 else (200, 230, 255)
            P(-w, -34 + r, 2 * w, 1, base)
            P(-w, -34 + r, 1, 1, (170, 200, 255)); P(w - 1, -34 + r, 1, 1, (170, 200, 255))
        P(-4, -20, 8, 7, (255, 214, 90)); P(-3, -25, 1, 5, (255, 214, 90)); P(2, -25, 1, 5, (255, 214, 90)); P(-3, -26, 6, 1, (255, 214, 90))
        P(-1, -18, 2, 3, (90, 60, 20))
    elif kind == "crystal":
        dy = round(2 * math.sin(t * 3))
        for r in range(-15, 16):
            w = 10 - abs(r) * 10 // 15
            P(-w, -27 + r + dy, w, 1, (190, 140, 255)); P(0, -27 + r + dy, w, 1, (110, 70, 210))
        for i in range(6):
            a = t * 2 + i * math.pi / 3
            P(round(15 * math.cos(a)), -27 + dy + round(7 * math.sin(a)), 2, 2, (255, 255, 255) if i % 2 else (120, 240, 255))
        P(-1, -28 + dy, 2, 2, (255, 255, 255))
    elif kind == "nodes":
        pts = [(-18, -16, (255, 150, 60)), (-5, -28, (255, 90, 160)), (8, -16, (60, 220, 200))]
        for a, b in ((0, 1), (1, 2)):
            ax, ay, bx, by = pts[a][0] + 5, pts[a][1] + 5, pts[b][0] + 5, pts[b][1] + 5
            for i in range(21):
                f = i / 20; P(round(ax + (bx - ax) * f), round(ay + (by - ay) * f), 1, 1, (150, 150, 190))
            for k in range(2):
                f = (t * 0.7 + k * 0.5 + a * 0.2) % 1; P(round(ax + (bx - ax) * f), round(ay + (by - ay) * f), 2, 2, (255, 255, 255))
        for (nx, ny, c) in pts:
            P(nx, ny, 10, 10, (30, 30, 50)); P(nx + 1, ny + 1, 8, 8, c); P(nx + 3, ny + 3, 4, 4, (255, 255, 255))
    elif kind == "laptop":
        P(-15, -26, 30, 20, (50, 55, 75)); P(-13, -24, 26, 16, (10, 18, 28))
        cols = [(120, 240, 255), (255, 130, 190), (255, 214, 90), (140, 255, 160)]
        for i in range(6):
            w = 4 + ((i * 7 + int(t * 4) * (i % 3 + 1)) % 14); P(-12 + (i % 2) * 2, -23 + i * 2, w, 1, cols[(i + int(t * 2)) % 4])
        if int(t * 3) % 2: P(-12, -10, 1, 1, (255, 255, 255))
        P(-19, -6, 38, 3, (120, 125, 150)); P(-4, -6, 8, 1, (80, 85, 110))
    elif kind == "castle":
        stone, dark = (150, 150, 175), (95, 95, 125)
        P(-9, -28, 18, 28, stone); P(-17, -20, 7, 20, dark); P(10, -20, 7, 20, dark)
        for cx in (-9, -5, -1, 3, 7): P(cx, -30, 2, 2, stone)
        for cx in (-17, -13, 10, 14): P(cx, -22, 2, 2, dark)
        P(-3, -11, 6, 11, (30, 25, 45)); P(-2, -13, 4, 2, (30, 25, 45))
        P(-6, -22, 2, 3, (255, 214, 90)); P(4, -22, 2, 3, (255, 214, 90))
        P(0, -38, 1, 8, (200, 200, 200))
        for i in range(5): P(1 + i, -38 + round(math.sin(t * 6 + i)), 1, 3 - (i // 3), acc)
    elif kind == "scroll":
        P(-13, -32, 26, 32, (236, 220, 170)); P(-15, -34, 30, 3, (200, 165, 110)); P(-15, -3, 30, 3, (200, 165, 110))
        P(-9, -29, 18, 18, (30, 60, 170))
        for i in range(12):
            a = i * math.pi / 6 + t * 0.3
            c = (255, 225, 90) if (int(t * 4) + i) % 5 else (255, 255, 255)
            P(round(6 * math.cos(a)) - 1, -20 + round(6 * math.sin(a)), 2, 2, c)
        for i in range(3): P(-10, -9 + i * 3, 20 - (i * 5 % 7), 1, (130, 110, 80))
    elif kind == "gate":
        P(-14, -34, 6, 34, (70, 60, 120)); P(8, -34, 6, 34, (70, 60, 120)); P(-14, -38, 28, 5, (90, 80, 150))
        P(-8, -30, 16, 30, (20, 15, 40))
        for i in range(8):
            hh = int(abs(math.sin(t * 2 + i)) * 2)
            P(-8 + i * 2, -29 + hh, 1, 28 - hh, (255, 214, 90) if i % 2 else (255, 170, 60))

def make_bg(sc, t, scroll):
    top, bot = sc["sky"]
    im = Image.new("RGB", (LW, LH)); d = ImageDraw.Draw(im)
    for yy in range(LH):
        d.line([(0, yy), (LW, yy)], fill=lerp(top, bot, min(1, yy / GROUND) ** 1.3))
    rnd = random.Random(7)
    for i in range(70):
        sx, sy = rnd.randrange(LW), rnd.randrange(int(GROUND * 0.7))
        if (int(t * 3) + i) % 4: d.point((sx, sy), fill=(255, 255, 255))
    dark = (10, 10, 30)
    far, mid, gr = lerp(bot, dark, 0.45), lerp(bot, dark, 0.65), lerp(bot, dark, 0.8)
    for x in range(LW):
        for (col, par, base, amp) in ((far, 0.15, GROUND - 60, 36), (mid, 0.4, GROUND - 28, 22)):
            xx = (x + scroll * par) / 540 * 2 * math.pi
            h = amp * (0.5 + 0.28 * math.sin(xx * 2 + base) + 0.14 * math.sin(xx * 5 + 1) + 0.08 * math.sin(xx * 11))
            d.line([(x, base - h), (x, GROUND)], fill=col)
    d.rectangle([0, GROUND, LW, LH], fill=gr)
    d.rectangle([0, GROUND, LW, GROUND + 1], fill=lerp(gr, (120, 220, 120), 0.35))
    for i in range(0, 540, 45):
        tx = (i - scroll) % 540 - 40
        if -20 < tx < LW + 20:
            th = 28 + (i * 7 % 16)
            for r in range(th):
                w = 1 + r * 9 // th
                d.line([(tx - w, GROUND - th + r), (tx + w, GROUND - th + r)], fill=lerp(gr, (40, 150, 90), 0.4 + 0.1 * (i % 3)))
            d.rectangle([tx - 1, GROUND - 3, tx + 1, GROUND], fill=(50, 30, 30))
    for i in range(0, 540, 30):
        px = (i - scroll * 1.3) % 540 - 20
        d.line([(px, GROUND + 14), (px + 10, GROUND + 14)], fill=lerp(gr, (255, 255, 255), 0.12))
    return im

VIG = None
def vignette():
    global VIG
    if VIG is None:
        small = Image.new("L", (54, 96)); px = small.load()
        for y in range(96):
            for x in range(54):
                dx, dy = (x - 27) / 27, (y - 48) / 48
                px[x, y] = int(255 * max(0.35, 1 - 0.55 * (dx * dx * 0.5 + dy * dy * 0.7)))
        VIG = small.resize((W, H), Image.BICUBIC).convert("RGB")
    return VIG

def render(args):
    si, k = args
    sc = SCENES[si]; t = k / 12.0
    T_ARR = 2.2
    p = ease(t / T_ARR); scroll = 420 * p
    portrait_scene = sc["land"] == "portrait"
    bg = make_bg(sc, t, 0 if portrait_scene else scroll)
    blurred = bg.filter(ImageFilter.GaussianBlur(1.4))
    mask = Image.new("L", (LW, LH)); md = ImageDraw.Draw(mask)
    for yy in range(LH):
        a = 0 if 195 <= yy <= 285 else (min(1, (195 - yy) / 110) if yy < 195 else min(1, (yy - 285) / 80))
        md.line([(0, yy), (LW, yy)], fill=int(255 * a * 0.85))
    bg = Image.composite(blurred, bg, mask)
    spr = Image.new("RGBA", (LW, LH), (0, 0, 0, 0)); sd = ImageDraw.Draw(spr)
    if portrait_scene:
        im = Image.open(PORTRAIT).convert("RGB"); s0 = min(im.size)
        im = im.crop(((im.width - s0) // 2, 0, (im.width - s0) // 2 + s0, s0)).resize((40, 40), Image.BILINEAR)
        pt = im.quantize(28).convert("RGB").resize((80, 80), Image.NEAREST)
        cx0, cy0 = 135, GROUND - 90
        sd.rectangle([cx0 - 46, cy0 - 6, cx0 + 46, cy0 + 86], fill=(255, 214, 90, 255))
        sd.rectangle([cx0 - 43, cy0 - 3, cx0 + 43, cy0 + 83], fill=(40, 30, 70, 255))
        spr.paste(pt, (cx0 - 40, cy0))
    else:
        lx = round(330 - (330 - 190) * p)
        landmark(sd, sc["land"], lx, GROUND + 4, t, sc["acc"])
        draw_hero(sd, 85, GROUND + 4, t < T_ARR, t)
    comp_small = bg.convert("RGBA"); comp_small.alpha_composite(spr); comp_small = comp_small.convert("RGB")
    bloom = comp_small.point(lambda v: max(0, v - 170) * 3).filter(ImageFilter.GaussianBlur(5)).resize((W, H), Image.BICUBIC)
    frame = bg.resize((W, H), Image.BICUBIC).convert("RGBA")
    frame.alpha_composite(spr.resize((W, H), Image.NEAREST))
    frame = frame.convert("RGB")
    frame = ImageChops.add(frame, bloom.point(lambda v: int(v * 0.6)))
    frame = ImageChops.multiply(frame, vignette())
    d = ImageDraw.Draw(frame)
    acc = sc["acc"]; white = (245, 245, 255)
    cx = lambda s, scl: (W - text_w(s, scl)) // 2
    d.rectangle([0, 0, W, 6], fill=acc)
    draw_text(d, cx(sc["chap"], 5), 190, sc["chap"], 5, white)
    if sc["per"]: draw_text(d, cx(sc["per"], 4), 245, sc["per"], 4, acc)
    tsc = max(5, min(9, 960 // (len(sc["title"]) * 6)))
    draw_text(d, cx(sc["title"], tsc), 300 + (int(t * 2) % 2 if si == 0 else 0), sc["title"], tsc, acc)
    bx0, by0, bx1, by1 = 60, 1070, 1020, 1500
    for yy in range(by0, by1):
        d.line([(bx0, yy), (bx1, yy)], fill=lerp((22, 34, 120), (6, 10, 52), (yy - by0) / (by1 - by0)))
    d.rectangle([bx0, by0, bx1, by1], outline=white, width=6)
    d.rectangle([bx0 + 12, by0 + 12, bx1 - 12, by1 - 12], outline=(130, 150, 230), width=3)
    n = int(max(0, t - TYPE_START) * TYPE_RATE); typed = n > 0
    y = by0 + 45
    for line in sc["lines"]:
        draw_text(d, bx0 + 50, y, line[:max(0, n)], 5, white); n -= len(line); y += 52
    if sc["stat"] is not None:
        v = int(sc["stat"] * ease((t - 2.5) / 1.8))
        draw_text(d, bx0 + 50, 1385, "MAITRISE", 4, acc)
        draw_text(d, bx1 - 50 - text_w("%d%%" % v, 4), 1385, "%d%%" % v, 4, white)
        d.rectangle([bx0 + 50, 1425, bx1 - 50, 1460], outline=white, width=3)
        segs = 20; sw = (bx1 - bx0 - 112) // segs; fill = round(v / 100 * segs)
        for i in range(segs):
            d.rectangle([bx0 + 56 + i * sw, 1431, bx0 + 56 + i * sw + sw - 4, 1454], fill=acc if i < fill else (30, 40, 90))
    elif int(t * 2) % 2 == 0 and t > 3.5:
        msg = "> NOUVELLE PARTIE" if si == 0 else ""
        if msg: draw_text(d, cx(msg, 5), 1410, msg, 5, acc)
    for j in (0, 1):
        frame.save(os.path.join(OUT, "s%d" % si, "f_%04d.png" % (k * 2 + j)))
    return si, k

if __name__ == "__main__":
    only = [int(a) for a in sys.argv[1:]] or range(len(SCENES))
    jobs = []
    for si in only:
        os.makedirs(os.path.join(OUT, "s%d" % si), exist_ok=True)
        jobs += [(si, k) for k in range(SCENE_S * 12)]
    with Pool(5) as p:
        for i, _ in enumerate(p.imap_unordered(render, jobs, chunksize=4)):
            if i % 100 == 0: print(i, "/", len(jobs), flush=True)
    print("done")
