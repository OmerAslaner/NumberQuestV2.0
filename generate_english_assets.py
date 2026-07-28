import os
import math
import random
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageOps

# ==============================================================================
# ENGLISH ASSET CONFIGURATIONS
# ==============================================================================

screenshots_en = [
    {
        'id': '1_gameplay',
        'src': r'C:\Users\Omar\.gemini\antigravity\brain\5983e77c-dc79-48d7-91e7-e434846ad919\.user_uploaded\media__1784894693245.png',
        'badge': 'FUN BRAIN EXERCISE',
        'title': 'PROVE YOUR BRAINPOWER!',
        'subtitle': 'Challenge your mind with mathematical logic puzzles',
        'glow_color': (0, 229, 255),    # Cyan
        'glow_color2': (255, 0, 128),   # Pink
        'symbols': ['+', '×', '7', '÷', '=']
    },
    {
        'id': '2_roadmap',
        'src': r'C:\Users\Omar\.gemini\antigravity\brain\5983e77c-dc79-48d7-91e7-e434846ad919\.user_uploaded\media__1784894715711.png',
        'badge': 'LEVEL MAP',
        'title': 'HUNDREDS OF LEVELS',
        'subtitle': 'Progress step by step, unlock new puzzles',
        'glow_color': (168, 85, 247),   # Purple
        'glow_color2': (0, 229, 255),   # Cyan
        'symbols': ['15', '16', '★', '17', '18']
    },
    {
        'id': '3_achievements',
        'src': r'C:\Users\Omar\.gemini\antigravity\brain\5983e77c-dc79-48d7-91e7-e434846ad919\.user_uploaded\media__1784894803228.png',
        'badge': 'BADGES & REWARDS',
        'title': 'UNLOCK ACHIEVEMENTS',
        'subtitle': 'Complete tough quests, reach the top with badges',
        'glow_color': (245, 158, 11),   # Gold
        'glow_color2': (236, 72, 153),  # Pink
        'symbols': ['🏆', '★', '100%', '✦', '🏅']
    },
    {
        'id': '4_profile',
        'src': r'C:\Users\Omar\.gemini\antigravity\brain\5983e77c-dc79-48d7-91e7-e434846ad919\.user_uploaded\media__1784894779809.png',
        'badge': 'CLOUD SYNCRONIZATION',
        'title': 'SAVE YOUR PROGRESS',
        'subtitle': 'Sign in and play seamlessly across all devices',
        'glow_color': (59, 130, 246),   # Blue
        'glow_color2': (168, 85, 247),  # Purple
        'symbols': ['☁', '⚡', 'G', '👤', '✓']
    },
    {
        'id': '5_home',
        'src': r'C:\Users\Omar\.gemini\antigravity\brain\5983e77c-dc79-48d7-91e7-e434846ad919\.user_uploaded\media__1784894739562.png',
        'badge': 'NUMBER QUEST ADVENTURE',
        'title': 'UNIQUE PUZZLE WORLD',
        'subtitle': 'Sleek design and smooth gameplay mechanics',
        'glow_color': (20, 184, 166),   # Teal
        'glow_color2': (245, 158, 11),  # Gold
        'symbols': ['?', '9', '+', '42', '×']
    }
]

pc_screenshots_en = [
    {
        'id': '1_gameplay',
        'src': r'C:\Users\Omar\.gemini\antigravity\brain\5983e77c-dc79-48d7-91e7-e434846ad919\.user_uploaded\media__1784894693245.png',
        'badge': 'PLAY GAMES ON PC EXPERIENCE',
        'title': 'PROVE YOUR BRAINPOWER!',
        'subtitle': 'Challenge your mind on the big screen with math puzzles',
        'glow_color': (0, 229, 255),
        'glow_color2': (255, 0, 128),
        'symbols': ['+', '×', '7', '÷', '=']
    },
    {
        'id': '2_roadmap',
        'src': r'C:\Users\Omar\.gemini\antigravity\brain\5983e77c-dc79-48d7-91e7-e434846ad919\.user_uploaded\media__1784894715711.png',
        'badge': 'EXPANSIVE MAP',
        'title': 'HUNDREDS OF LEVELS',
        'subtitle': 'Smooth level progression with mouse & keyboard',
        'glow_color': (168, 85, 247),
        'glow_color2': (0, 229, 255),
        'symbols': ['15', '16', '★', '17', '18']
    },
    {
        'id': '3_achievements',
        'src': r'C:\Users\Omar\.gemini\antigravity\brain\5983e77c-dc79-48d7-91e7-e434846ad919\.user_uploaded\media__1784894803228.png',
        'badge': 'GOOGLE PLAY ACHIEVEMENTS',
        'title': 'UNLOCK BADGES',
        'subtitle': 'Complete quests on PC and climb to the top',
        'glow_color': (245, 158, 11),
        'glow_color2': (236, 72, 153),
        'symbols': ['🏆', '★', '100%', '✦', '🏅']
    },
    {
        'id': '4_profile',
        'src': r'C:\Users\Omar\.gemini\antigravity\brain\5983e77c-dc79-48d7-91e7-e434846ad919\.user_uploaded\media__1784894779809.png',
        'badge': 'CROSS-PLATFORM',
        'title': 'SAVE YOUR PROGRESS',
        'subtitle': 'Seamless cloud sync between mobile and PC',
        'glow_color': (59, 130, 246),
        'glow_color2': (168, 85, 247),
        'symbols': ['☁', '⚡', 'G', '💻', '✓']
    },
    {
        'id': '5_home',
        'src': r'C:\Users\Omar\.gemini\antigravity\brain\5983e77c-dc79-48d7-91e7-e434846ad919\.user_uploaded\media__1784894739562.png',
        'badge': 'NUMBER QUEST (PC)',
        'title': 'UNIQUE PUZZLE WORLD',
        'subtitle': 'High performance on Google Play Games on PC',
        'glow_color': (20, 184, 166),
        'glow_color2': (245, 158, 11),
        'symbols': ['?', '9', '+', '42', '×']
    }
]

# Fonts
FONT_BOLD_PHONE = ImageFont.truetype(r'C:\Windows\Fonts\segoeuib.ttf', 50)
FONT_MED_PHONE  = ImageFont.truetype(r'C:\Windows\Fonts\segoeuiz.ttf', 28)
FONT_BADGE_PHONE= ImageFont.truetype(r'C:\Windows\Fonts\segoeuib.ttf', 20)

FONT_TITLE_7 = ImageFont.truetype(r'C:\Windows\Fonts\segoeuib.ttf', 54)
FONT_MED_7   = ImageFont.truetype(r'C:\Windows\Fonts\segoeuiz.ttf', 30)
FONT_BADGE_7 = ImageFont.truetype(r'C:\Windows\Fonts\segoeuib.ttf', 22)

FONT_TITLE_10 = ImageFont.truetype(r'C:\Windows\Fonts\segoeuib.ttf', 72)
FONT_MED_10   = ImageFont.truetype(r'C:\Windows\Fonts\segoeuiz.ttf', 40)
FONT_BADGE_10 = ImageFont.truetype(r'C:\Windows\Fonts\segoeuib.ttf', 30)

FONT_PC_TITLE = ImageFont.truetype(r'C:\Windows\Fonts\segoeuib.ttf', 54)
FONT_PC_MED   = ImageFont.truetype(r'C:\Windows\Fonts\segoeuiz.ttf', 28)
FONT_PC_BADGE = ImageFont.truetype(r'C:\Windows\Fonts\segoeuib.ttf', 22)

FONT_BANNER_TITLE = ImageFont.truetype(r'C:\Windows\Fonts\segoeuib.ttf', 72)
FONT_BANNER_SUB   = ImageFont.truetype(r'C:\Windows\Fonts\segoeuiz.ttf', 32)
FONT_BANNER_BADGE = ImageFont.truetype(r'C:\Windows\Fonts\segoeuib.ttf', 20)

FONT_PC_HERO_TITLE = ImageFont.truetype(r'C:\Windows\Fonts\segoeuib.ttf', 110)
FONT_PC_HERO_SUB   = ImageFont.truetype(r'C:\Windows\Fonts\segoeuiz.ttf', 48)
FONT_PC_HERO_BADGE = ImageFont.truetype(r'C:\Windows\Fonts\segoeuib.ttf', 28)

def draw_hexagon(draw, center, radius, fill, outline=None, width=1):
    cx, cy = center
    points = [(cx + radius * math.cos(math.radians(60 * i - 30)), cy + radius * math.sin(math.radians(60 * i - 30))) for i in range(6)]
    draw.polygon(points, fill=fill, outline=outline, width=width)

def draw_dynamic_bg(item, cw, ch):
    canvas = Image.new('RGBA', (cw, ch), (10, 14, 26, 255))
    draw = ImageDraw.Draw(canvas)
    for y in range(ch):
        t = y / ch
        r = int(14 + (22 - 14) * t + 8 * math.sin(t * math.pi))
        g = int(16 + (10 - 16) * t)
        b = int(36 + (48 - 36) * t + 10 * math.cos(t * math.pi))
        draw.line([(0, y), (cw, y)], fill=(r, g, b, 255))

    g1_color, g2_color = item['glow_color'], item['glow_color2']
    def add_glow(cx, cy, r_max, color, max_alpha=130):
        glow = Image.new('RGBA', (r_max*2, r_max*2), (0,0,0,0))
        gdraw = ImageDraw.Draw(glow)
        for r in range(r_max, 0, -10):
            alpha = int(max_alpha * (1 - r / r_max)**1.8)
            gdraw.ellipse([r_max-r, r_max-r, r_max+r, r_max+r], fill=(color[0], color[1], color[2], alpha))
        glow = glow.filter(ImageFilter.GaussianBlur(40))
        canvas.paste(glow, (cx - r_max, cy - r_max), glow)

    add_glow(cw // 2, int(ch * 0.2), int(cw * 0.45), g1_color, 140)
    add_glow(int(cw * 0.15), ch // 2, int(cw * 0.4), g2_color, 110)
    add_glow(int(cw * 0.85), int(ch * 0.75), int(cw * 0.5), g1_color, 130)

    waves = Image.new('RGBA', (cw, ch), (0,0,0,0))
    wdraw = ImageDraw.Draw(waves)
    for offset, color in [(-120, g1_color), (80, g2_color), (300, g1_color)]:
        pts = [(x, int(ch * 0.45 + offset + math.sin(x * 0.004 + offset) * (ch*0.08) + math.cos(x * 0.003) * 40)) for x in range(-50, cw + 50, 20)]
        if len(pts) > 1:
            wdraw.line(pts, fill=(color[0], color[1], color[2], 40), width=int(cw * 0.025))
            wdraw.line(pts, fill=(255, 255, 255, 80), width=int(cw * 0.004))
    waves = waves.filter(ImageFilter.GaussianBlur(15))
    canvas.paste(waves, (0,0), waves)

    symbols_layer = Image.new('RGBA', (cw, ch), (0,0,0,0))
    sdraw = ImageDraw.Draw(symbols_layer)
    random.seed(42 + hash(item['id']))
    syms = item['symbols']
    scale_factor = cw / 1080.0
    for i in range(22):
        sx, sy = random.randint(40, cw - 40), random.randint(60, ch - 60)
        if 180*scale_factor < sy < 380*scale_factor and 150*scale_factor < sx < 930*scale_factor:
            continue
        if 400*scale_factor < sy < 1700*scale_factor and 120*scale_factor < sx < 960*scale_factor:
            continue
        sym = random.choice(syms)
        size = int(random.randint(32, 64) * scale_factor)
        sym_font = ImageFont.truetype(r'C:\Windows\Fonts\segoeuib.ttf', size)
        opacity = random.randint(40, 100)
        sdraw.text((sx+2, sy+2), sym, font=sym_font, fill=(g1_color[0], g1_color[1], g1_color[2], int(opacity*0.6)), anchor='mm')
        sdraw.text((sx, sy), sym, font=sym_font, fill=(255, 255, 255, opacity), anchor='mm')

    for i in range(30):
        bx, by = random.randint(20, cw - 20), random.randint(20, ch - 20)
        br = int(random.randint(4, 16) * scale_factor)
        bcolor = g1_color if i % 2 == 0 else g2_color
        sdraw.ellipse([bx-br, by-br, bx+br, by+br], fill=(bcolor[0], bcolor[1], bcolor[2], random.randint(40, 120)))

    symbols_layer = symbols_layer.filter(ImageFilter.GaussianBlur(2))
    canvas.paste(symbols_layer, (0,0), symbols_layer)
    return canvas

def create_device_mockup(screen_img, item, sw, sh, bezel=18, corner_r=48):
    screen_resized = ImageOps.fit(screen_img, (sw, sh), Image.Resampling.LANCZOS)
    fw, fh = sw + bezel*2, sh + bezel*2

    device = Image.new('RGBA', (fw, fh), (0,0,0,0))
    ddraw = ImageDraw.Draw(device)
    g1 = item['glow_color']

    ddraw.rounded_rectangle([0, 0, fw, fh], radius=corner_r + bezel//2, fill=(24, 32, 48, 255), outline=g1, width=3)
    ddraw.rounded_rectangle([bezel-3, bezel-3, fw-bezel+3, fh-bezel+3], radius=corner_r+2, fill=(10, 14, 23, 255))

    screen_mask = Image.new('L', (sw, sh), 0)
    mask_draw = ImageDraw.Draw(screen_mask)
    mask_draw.rounded_rectangle([0, 0, sw, sh], radius=corner_r, fill=255)
    device.paste(screen_resized, (bezel, bezel), screen_mask)

    pill_w, pill_h = 110, 26
    pill_x = (fw - pill_w) // 2
    pill_y = bezel + 14
    ddraw.rounded_rectangle([pill_x, pill_y, pill_x + pill_w, pill_y + pill_h], radius=13, fill=(5, 8, 15, 255))
    ddraw.ellipse([pill_x + 12, pill_y + 6, pill_x + 26, pill_y + 20], fill=(18, 24, 40, 255))

    sheen = Image.new('RGBA', (fw, fh), (0,0,0,0))
    sheen_draw = ImageDraw.Draw(sheen)
    sheen_draw.polygon([(bezel, bezel), (int(fw*0.8), bezel), (int(fw*0.3), fh-bezel), (bezel, fh-bezel)], fill=(255, 255, 255, 14))
    return Image.alpha_composite(device, sheen)

def generate_vertical_graphic(item, out_path, cw, ch, sw, sh, f_bold, f_med, f_badge):
    canvas = draw_dynamic_bg(item, cw, ch)
    draw = ImageDraw.Draw(canvas)

    card_w, card_h = int(cw * 0.88), int(ch * 0.12)
    card_x = (cw - card_w) // 2
    card_y = int(ch * 0.04)

    card = Image.new('RGBA', (card_w, card_h), (0,0,0,0))
    cdraw = ImageDraw.Draw(card)
    cdraw.rounded_rectangle([0, 0, card_w, card_h], radius=24, fill=(15, 23, 42, 175), outline=(255, 255, 255, 40), width=1)
    canvas.paste(card, (card_x, card_y), card)

    badge_text = item['badge']
    bbox = f_badge.getbbox(badge_text)
    bw = (bbox[2] - bbox[0]) + 40
    bh = (bbox[3] - bbox[1]) + 22
    bx = (cw - bw) // 2
    by = card_y + int(card_h * 0.12)

    gc = item['glow_color']
    draw.rounded_rectangle([bx, by, bx + bw, by + bh], radius=bh//2, fill=(gc[0], gc[1], gc[2], 55), outline=gc, width=2)
    draw.text((cw//2, by + bh//2), badge_text, font=f_badge, fill=gc, anchor='mm')

    draw.text((cw//2, card_y + int(card_h * 0.50)), item['title'], font=f_bold, fill=(255, 255, 255, 255), anchor='mm')
    draw.text((cw//2, card_y + int(card_h * 0.78)), item['subtitle'], font=f_med, fill=(203, 213, 225, 255), anchor='mm')

    screen_src = Image.open(item['src']).convert('RGBA')
    device = create_device_mockup(screen_src, item, sw, sh, bezel=18 if cw<=1200 else 28, corner_r=46 if cw<=1200 else 54)

    shadow = Image.new('RGBA', (device.width + 100, device.height + 100), (0,0,0,0))
    sdraw = ImageDraw.Draw(shadow)
    sdraw.rounded_rectangle([50, 50, device.width+50, device.height+50], radius=55, fill=(0, 0, 0, 210))
    shadow = shadow.filter(ImageFilter.GaussianBlur(35))

    dev_x = (cw - device.width) // 2
    dev_y = card_y + card_h + int(ch * 0.03)

    canvas.paste(shadow, (dev_x - 50, dev_y - 15), shadow)
    canvas.paste(device, (dev_x, dev_y), device.split()[3])

    final_img = canvas.convert('RGB')
    final_img.save(out_path, 'PNG', quality=95)
    print("Generated English Graphic:", out_path)

def generate_pc_graphic_en(item, out_path):
    CW, CH = 1920, 1080
    canvas = Image.new('RGBA', (CW, CH), (10, 14, 26, 255))
    draw = ImageDraw.Draw(canvas)

    for x in range(CW):
        t = x / CW
        r = int(14 + (24 - 14) * t)
        g = int(16 + (12 - 16) * t)
        b = int(36 + (48 - 36) * t)
        draw.line([(x, 0), (x, CH)], fill=(r, g, b, 255))

    g1, g2 = item['glow_color'], item['glow_color2']
    def add_glow(cx, cy, r_max, color, max_alpha=140):
        glow = Image.new('RGBA', (r_max*2, r_max*2), (0,0,0,0))
        gdraw = ImageDraw.Draw(glow)
        for r in range(r_max, 0, -10):
            alpha = int(max_alpha * (1 - r / r_max)**1.8)
            gdraw.ellipse([r_max-r, r_max-r, r_max+r, r_max+r], fill=(color[0], color[1], color[2], alpha))
        glow = glow.filter(ImageFilter.GaussianBlur(40))
        canvas.paste(glow, (cx - r_max, cy - r_max), glow)

    add_glow(400, 300, 500, g1, 140)
    add_glow(1500, 700, 550, g2, 120)

    waves = Image.new('RGBA', (CW, CH), (0,0,0,0))
    wdraw = ImageDraw.Draw(waves)
    for offset, color in [(-100, g1), (120, g2)]:
        pts = [(x, int(CH * 0.5 + offset + math.sin(x * 0.003 + offset) * 120)) for x in range(-50, CW + 50, 25)]
        wdraw.line(pts, fill=(color[0], color[1], color[2], 40), width=28)
        wdraw.line(pts, fill=(255, 255, 255, 80), width=4)
    waves = waves.filter(ImageFilter.GaussianBlur(15))
    canvas.paste(waves, (0,0), waves)

    card_w, card_h = 880, 360
    card_x, card_y = 90, (CH - card_h) // 2
    card = Image.new('RGBA', (card_w, card_h), (0,0,0,0))
    cdraw = ImageDraw.Draw(card)
    cdraw.rounded_rectangle([0, 0, card_w, card_h], radius=28, fill=(15, 23, 42, 185), outline=(255, 255, 255, 45), width=2)
    canvas.paste(card, (card_x, card_y), card)

    badge_text = f"  {item['badge']}  "
    bbox = FONT_PC_BADGE.getbbox(badge_text)
    bw = (bbox[2] - bbox[0]) + 44
    bh = (bbox[3] - bbox[1]) + 24
    bx, by = card_x + 60, card_y + 45
    draw.rounded_rectangle([bx, by, bx + bw, by + bh], radius=bh//2, fill=(g1[0], g1[1], g1[2], 60), outline=g1, width=2)
    draw.text((bx + bw//2, by + bh//2), item['badge'], font=FONT_PC_BADGE, fill=g1, anchor='mm')

    draw.text((card_x + 60, card_y + 155), item['title'], font=FONT_PC_TITLE, fill=(255, 255, 255, 255), anchor='lm')
    draw.text((card_x + 60, card_y + 245), item['subtitle'], font=FONT_PC_MED, fill=(203, 213, 225, 255), anchor='lm')
    draw.text((card_x + 60, card_y + 305), "💻 Google Play Games on PC", font=FONT_PC_BADGE, fill=(148, 163, 184, 255), anchor='lm')

    screen_src = Image.open(item['src']).convert('RGBA')
    device = create_device_mockup(screen_src, item, 470, 900, bezel=16, corner_r=32)

    shadow = Image.new('RGBA', (device.width + 100, device.height + 100), (0,0,0,0))
    sdraw = ImageDraw.Draw(shadow)
    sdraw.rounded_rectangle([50, 50, device.width+50, device.height+50], radius=55, fill=(0, 0, 0, 220))
    shadow = shadow.filter(ImageFilter.GaussianBlur(38))

    dev_x, dev_y = 1250, (CH - device.height) // 2
    canvas.paste(shadow, (dev_x - 50, dev_y - 15), shadow)
    canvas.paste(device, (dev_x, dev_y), device.split()[3])

    final_img = canvas.convert('RGB')
    final_img.save(out_path, 'PNG', quality=95)
    print("Generated English PC Graphic:", out_path)

def generate_feature_graphic_en(out_path):
    W, H = 1024, 500
    img = Image.new('RGBA', (W, H), (10, 14, 26, 255))
    draw = ImageDraw.Draw(img)

    for x in range(W):
        t = x / W
        r = int(12 + (30 - 12) * t)
        g = int(14 + (12 - 14) * t)
        b = int(32 + (60 - 32) * t)
        draw.line([(x, 0), (x, H)], fill=(r, g, b, 255))

    glow = Image.new('RGBA', (W, H), (0,0,0,0))
    gdraw = ImageDraw.Draw(glow)
    for r in range(300, 0, -10):
        alpha = int(140 * (1 - r/300)**1.8)
        gdraw.ellipse([250-r, H//2-r, 250+r, H//2+r], fill=(0, 229, 255, alpha))
        gdraw.ellipse([800-r, H//2-r, 800+r, H//2+r], fill=(236, 72, 153, alpha))
    glow = glow.filter(ImageFilter.GaussianBlur(35))
    img.paste(glow, (0,0), glow)

    waves = Image.new('RGBA', (W, H), (0,0,0,0))
    wdraw = ImageDraw.Draw(waves)
    for offset, color in [(-60, (0, 229, 255)), (60, (236, 72, 153))]:
        points = [(x, int(H*0.5 + offset + math.sin(x*0.006 + offset)*60)) for x in range(-20, W+20, 15)]
        wdraw.line(points, fill=(color[0], color[1], color[2], 50), width=18)
        wdraw.line(points, fill=(255, 255, 255, 90), width=3)
    waves = waves.filter(ImageFilter.GaussianBlur(10))
    img.paste(waves, (0,0), waves)

    badge_text = "  MATH & LOGIC PUZZLE  "
    bbox = FONT_BANNER_BADGE.getbbox(badge_text)
    bw = (bbox[2] - bbox[0]) + 30
    bh = (bbox[3] - bbox[1]) + 18
    bx, by = 70, 95
    draw.rounded_rectangle([bx, by, bx + bw, by + bh], radius=bh//2, fill=(0, 229, 255, 50), outline=(0, 229, 255, 255), width=2)
    draw.text((bx + bw//2, by + bh//2), "MATH & LOGIC PUZZLE", font=FONT_BANNER_BADGE, fill=(0, 229, 255, 255), anchor='mm')

    draw.text((70, 205), "NUMBER QUEST", font=FONT_BANNER_TITLE, fill=(255, 255, 255, 255), anchor='lm')
    draw.text((70, 280), "Prove your brainpower, solve math puzzles!", font=FONT_BANNER_SUB, fill=(203, 213, 225, 255), anchor='lm')
    draw.text((70, 360), "💻 Compatible with Google Play Games on PC", font=FONT_BANNER_BADGE, fill=(148, 163, 184, 255), anchor='lm')

    hex_layer = Image.new('RGBA', (W, H), (0,0,0,0))
    hdraw = ImageDraw.Draw(hex_layer)
    centers = [(780, 220), (890, 160), (890, 280), (780, 340), (670, 280), (670, 160)]
    symbols = ['6', '3', '8', '4', '+', '×']
    for idx, (cx, cy) in enumerate(centers):
        col = (0, 229, 255) if idx % 2 == 0 else (236, 72, 153)
        draw_hexagon(hdraw, (cx, cy), 52, fill=(20, 28, 48, 230), outline=col, width=3)
        hdraw.text((cx, cy), symbols[idx], font=FONT_BANNER_SUB, fill=(255, 255, 255, 255), anchor='mm')
    img.paste(hex_layer, (0,0), hex_layer)

    final_img = img.convert('RGB')
    final_img.save(out_path, 'PNG', quality=95)
    print("Generated English Feature Graphic:", out_path)

def generate_pc_hero_en(out_path):
    W, H = 1920, 1080
    img = Image.new('RGBA', (W, H), (10, 14, 26, 255))
    draw = ImageDraw.Draw(img)

    for x in range(W):
        t = x / W
        r = int(12 + (36 - 12) * t)
        g = int(14 + (12 - 14) * t)
        b = int(32 + (64 - 32) * t)
        draw.line([(x, 0), (x, H)], fill=(r, g, b, 255))

    glow = Image.new('RGBA', (W, H), (0,0,0,0))
    gdraw = ImageDraw.Draw(glow)
    for r in range(550, 0, -12):
        alpha = int(150 * (1 - r/550)**1.8)
        gdraw.ellipse([450-r, H//2-r, 450+r, H//2+r], fill=(0, 229, 255, alpha))
        gdraw.ellipse([1500-r, H//2-r, 1500+r, H//2+r], fill=(236, 72, 153, alpha))
    glow = glow.filter(ImageFilter.GaussianBlur(40))
    img.paste(glow, (0,0), glow)

    waves = Image.new('RGBA', (W, H), (0,0,0,0))
    wdraw = ImageDraw.Draw(waves)
    for offset, color in [(-120, (0, 229, 255)), (120, (236, 72, 153))]:
        points = [(x, int(H*0.5 + offset + math.sin(x*0.004 + offset)*140)) for x in range(-30, W+30, 20)]
        wdraw.line(points, fill=(color[0], color[1], color[2], 50), width=32)
        wdraw.line(points, fill=(255, 255, 255, 90), width=5)
    waves = waves.filter(ImageFilter.GaussianBlur(15))
    img.paste(waves, (0,0), waves)

    badge_text = "  GOOGLE PLAY GAMES ON PC FEATURE GRAPHIC  "
    bbox = FONT_PC_HERO_BADGE.getbbox(badge_text)
    bw = (bbox[2] - bbox[0]) + 50
    bh = (bbox[3] - bbox[1]) + 30
    bx, by = 120, 220
    draw.rounded_rectangle([bx, by, bx + bw, by + bh], radius=bh//2, fill=(0, 229, 255, 55), outline=(0, 229, 255, 255), width=3)
    draw.text((bx + bw//2, by + bh//2), "GOOGLE PLAY GAMES ON PC FEATURE GRAPHIC", font=FONT_PC_HERO_BADGE, fill=(0, 229, 255, 255), anchor='mm')

    draw.text((120, 420), "NUMBER QUEST", font=FONT_PC_HERO_TITLE, fill=(255, 255, 255, 255), anchor='lm')
    draw.text((120, 560), "Smooth math logic puzzle on the big screen with mouse & keyboard!", font=FONT_PC_HERO_SUB, fill=(203, 213, 225, 255), anchor='lm')
    draw.text((120, 680), "💻 4K Ultra HD • Cross-Platform Cloud Save • High FPS", font=FONT_PC_HERO_BADGE, fill=(148, 163, 184, 255), anchor='lm')

    centers = [(1450, 420), (1630, 310), (1630, 530), (1450, 640), (1270, 530), (1270, 310)]
    symbols = ['7', '3', '8', '4', '+', '×']
    for idx, (cx, cy) in enumerate(centers):
        col = (0, 229, 255) if idx % 2 == 0 else (236, 72, 153)
        draw_hexagon(draw, (cx, cy), 95, fill=(18, 26, 44, 235), outline=col, width=5)
        draw.text((cx, cy), symbols[idx], font=FONT_PC_HERO_SUB, fill=(255, 255, 255, 255), anchor='mm')

    final_img = img.convert('RGB')
    final_img.save(out_path, 'PNG', quality=95)
    print("Generated English PC Hero Graphic:", out_path)

# ==============================================================================
# MAIN EXECUTION
# ==============================================================================
root_en = r'c:\Users\Omar\Desktop\numberquest\play_store_assets\en'
art_en  = r'C:\Users\Omar\.gemini\antigravity\brain\40cc0c47-61a3-494b-a039-1856b428faea\play_store_screenshots\en'

dirs_en = [
    os.path.join(root_en, 'screenshots'),
    os.path.join(root_en, 'tablet_7inch'),
    os.path.join(root_en, 'tablet_10inch'),
    os.path.join(root_en, 'pc_play_games'),
    os.path.join(art_en, 'screenshots'),
    os.path.join(art_en, 'tablet_7inch'),
    os.path.join(art_en, 'tablet_10inch'),
    os.path.join(art_en, 'pc_play_games')
]

for d in dirs_en:
    os.makedirs(d, exist_ok=True)

print("=== GENERATING ALL ENGLISH PLAY STORE & PC ASSETS ===")

# 1. Phone Screenshots (1080 x 1920)
for sc in screenshots_en:
    fn = f"screenshot_{sc['id']}.png"
    generate_vertical_graphic(sc, os.path.join(root_en, 'screenshots', fn), 1080, 1920, 680, 1340, FONT_BOLD_PHONE, FONT_MED_PHONE, FONT_BADGE_PHONE)
    generate_vertical_graphic(sc, os.path.join(art_en, 'screenshots', fn), 1080, 1920, 680, 1340, FONT_BOLD_PHONE, FONT_MED_PHONE, FONT_BADGE_PHONE)

# 2. 7-inch Tablet Screenshots (1200 x 1920)
for sc in screenshots_en:
    fn = f"tablet_7in_{sc['id']}.png"
    generate_vertical_graphic(sc, os.path.join(root_en, 'tablet_7inch', fn), 1200, 1920, 800, 1360, FONT_TITLE_7, FONT_MED_7, FONT_BADGE_7)
    generate_vertical_graphic(sc, os.path.join(art_en, 'tablet_7inch', fn), 1200, 1920, 800, 1360, FONT_TITLE_7, FONT_MED_7, FONT_BADGE_7)

# 3. 10-inch Tablet Screenshots (1600 x 2560)
for sc in screenshots_en:
    fn = f"tablet_10in_{sc['id']}.png"
    generate_vertical_graphic(sc, os.path.join(root_en, 'tablet_10inch', fn), 1600, 2560, 1060, 1800, FONT_TITLE_10, FONT_MED_10, FONT_BADGE_10)
    generate_vertical_graphic(sc, os.path.join(art_en, 'tablet_10inch', fn), 1600, 2560, 1060, 1800, FONT_TITLE_10, FONT_MED_10, FONT_BADGE_10)

# 4. PC Play Games Screenshots (1920 x 1080)
for sc in pc_screenshots_en:
    fn = f"pc_{sc['id']}.png"
    generate_pc_graphic_en(sc, os.path.join(root_en, 'pc_play_games', fn))
    generate_pc_graphic_en(sc, os.path.join(art_en, 'pc_play_games', fn))

# 5. Feature Graphic (1024 x 500) & PC Hero Graphic (1920 x 1080)
generate_feature_graphic_en(os.path.join(root_en, 'feature_graphic_1024x500.png'))
generate_feature_graphic_en(os.path.join(art_en, 'feature_graphic_1024x500.png'))

generate_pc_hero_en(os.path.join(root_en, 'pc_play_games', 'pc_feature_banner_1920x1080.png'))
generate_pc_hero_en(os.path.join(art_en, 'pc_play_games', 'pc_feature_banner_1920x1080.png'))

# Copy App Icon and PC Logos to English directory as well
import shutil
src_icon = r'c:\Users\Omar\Desktop\numberquest\play_store_assets\app_icon_512x512.png'
shutil.copy(src_icon, os.path.join(root_en, 'app_icon_512x512.png'))
shutil.copy(src_icon, os.path.join(art_en, 'app_icon_512x512.png'))

src_logo1 = r'c:\Users\Omar\Desktop\numberquest\play_store_assets\pc_play_games\pc_logo_600x400.png'
src_logo2 = r'c:\Users\Omar\Desktop\numberquest\play_store_assets\pc_play_games\pc_logo_vector_600x400.png'
shutil.copy(src_logo1, os.path.join(root_en, 'pc_play_games', 'pc_logo_600x400.png'))
shutil.copy(src_logo1, os.path.join(art_en, 'pc_play_games', 'pc_logo_600x400.png'))
shutil.copy(src_logo2, os.path.join(root_en, 'pc_play_games', 'pc_logo_vector_600x400.png'))
shutil.copy(src_logo2, os.path.join(art_en, 'pc_play_games', 'pc_logo_vector_600x400.png'))

print("\nALL ENGLISH PLAY STORE & PC ASSETS GENERATED AND SAVED PERFECTLY!")
