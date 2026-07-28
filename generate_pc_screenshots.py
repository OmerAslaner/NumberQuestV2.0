import os
import math
import random
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageOps

# Canvas dimensions (Standard 16:9 Landscape for Google Play Games on PC)
CANVAS_W = 1920
CANVAS_H = 1080

# Load fonts
FONT_BOLD = ImageFont.truetype(r'C:\Windows\Fonts\segoeuib.ttf', 54)
FONT_MEDIUM = ImageFont.truetype(r'C:\Windows\Fonts\segoeuiz.ttf', 28)
FONT_BADGE = ImageFont.truetype(r'C:\Windows\Fonts\segoeuib.ttf', 22)
FONT_MATH = ImageFont.truetype(r'C:\Windows\Fonts\segoeuib.ttf', 44)

screenshots = [
    {
        'id': '1_gameplay',
        'src': r'C:\Users\Omar\.gemini\antigravity\brain\5983e77c-dc79-48d7-91e7-e434846ad919\.user_uploaded\media__1784894693245.png',
        'badge': 'PLAY GAMES ON PC DENEYİMİ',
        'title': 'ZEKANI KONUŞTUR!',
        'subtitle': 'Büyük ekranda matematiksel bulmacalar ile zihnini zorla',
        'glow_color': (0, 229, 255),    # Cyan
        'glow_color2': (255, 0, 128),   # Pink
        'symbols': ['+', '×', '7', '÷', '=']
    },
    {
        'id': '2_roadmap',
        'src': r'C:\Users\Omar\.gemini\antigravity\brain\5983e77c-dc79-48d7-91e7-e434846ad919\.user_uploaded\media__1784894715711.png',
        'badge': 'GENİŞ HARİTA',
        'title': 'YÜZLERCE SEVİYE',
        'subtitle': 'Fare ve klavye kontrolü ile akıcı seviye takibi',
        'glow_color': (168, 85, 247),   # Purple
        'glow_color2': (0, 229, 255),   # Cyan
        'symbols': ['15', '16', '★', '17', '18']
    },
    {
        'id': '3_achievements',
        'src': r'C:\Users\Omar\.gemini\antigravity\brain\5983e77c-dc79-48d7-91e7-e434846ad919\.user_uploaded\media__1784894803228.png',
        'badge': 'GOOGLE PLAY BAŞARIMLARI',
        'title': 'ROZETLERİ KAZAN',
        'subtitle': 'PC\'de görevleri tamamla, başarımlarla zirveye tırman',
        'glow_color': (245, 158, 11),   # Gold
        'glow_color2': (236, 72, 153),  # Pink
        'symbols': ['🏆', '★', '100%', '✦', '🏅']
    },
    {
        'id': '4_profile',
        'src': r'C:\Users\Omar\.gemini\antigravity\brain\5983e77c-dc79-48d7-91e7-e434846ad919\.user_uploaded\media__1784894779809.png',
        'badge': 'ÇAPRAZ PLATFORM',
        'title': 'İLERLEMENİ KAYDET',
        'subtitle': 'Mobil ve PC arasında kesintisiz senkronizasyon',
        'glow_color': (59, 130, 246),   # Blue
        'glow_color2': (168, 85, 247),  # Purple
        'symbols': ['☁', '⚡', 'G', '💻', '✓']
    },
    {
        'id': '5_home',
        'src': r'C:\Users\Omar\.gemini\antigravity\brain\5983e77c-dc79-48d7-91e7-e434846ad919\.user_uploaded\media__1784894739562.png',
        'badge': 'NUMBER QUEST (PC)',
        'title': 'BENZERSİZ BULMACA DÜNYASI',
        'subtitle': 'Google Play Oyunlar (PC) ortamında yüksek performans',
        'glow_color': (20, 184, 166),   # Teal
        'glow_color2': (245, 158, 11),  # Gold
        'symbols': ['?', '9', '+', '42', '×']
    }
]

def draw_pc_background(item):
    canvas = Image.new('RGBA', (CANVAS_W, CANVAS_H), (10, 14, 26, 255))
    draw = ImageDraw.Draw(canvas)
    
    # 1. Horizontal dark gradient
    for x in range(CANVAS_W):
        t = x / CANVAS_W
        r = int(14 + (24 - 14) * t)
        g = int(16 + (12 - 16) * t)
        b = int(36 + (48 - 36) * t)
        draw.line([(x, 0), (x, CANVAS_H)], fill=(r, g, b, 255))

    # 2. Glowing ambient light spheres
    g1_color = item['glow_color']
    g2_color = item['glow_color2']

    def add_glow(cx, cy, r_max, color, max_alpha=140):
        glow = Image.new('RGBA', (r_max*2, r_max*2), (0,0,0,0))
        gdraw = ImageDraw.Draw(glow)
        for r in range(r_max, 0, -10):
            alpha = int(max_alpha * (1 - r / r_max)**1.8)
            gdraw.ellipse([r_max-r, r_max-r, r_max+r, r_max+r], fill=(color[0], color[1], color[2], alpha))
        glow = glow.filter(ImageFilter.GaussianBlur(40))
        canvas.paste(glow, (cx - r_max, cy - r_max), glow)

    add_glow(400, 300, 500, g1_color, 140)
    add_glow(1500, 700, 550, g2_color, 120)
    add_glow(1100, 200, 400, g1_color, 100)

    # 3. Dynamic sweeping energy waves across 16:9 canvas
    waves = Image.new('RGBA', (CANVAS_W, CANVAS_H), (0,0,0,0))
    wdraw = ImageDraw.Draw(waves)
    
    for offset, color in [(-100, g1_color), (120, g2_color), (320, g1_color)]:
        points = []
        for x in range(-50, CANVAS_W + 50, 25):
            y = int(CANVAS_H * 0.5 + offset + math.sin(x * 0.003 + offset) * 120 + math.cos(x * 0.002) * 50)
            points.append((x, y))
        if len(points) > 1:
            wdraw.line(points, fill=(color[0], color[1], color[2], 40), width=28)
            wdraw.line(points, fill=(255, 255, 255, 80), width=4)

    waves = waves.filter(ImageFilter.GaussianBlur(15))
    canvas.paste(waves, (0,0), waves)

    # 4. Floating math symbols & particles
    symbols_layer = Image.new('RGBA', (CANVAS_W, CANVAS_H), (0,0,0,0))
    sdraw = ImageDraw.Draw(symbols_layer)
    random.seed(42 + hash(item['id']))
    syms = item['symbols']
    
    for i in range(25):
        sx = random.randint(40, CANVAS_W - 40)
        sy = random.randint(40, CANVAS_H - 40)
        # Avoid placing right on text card
        if 80 < sy < 500 and 60 < sx < 900:
            continue
        # Avoid placing right inside monitor area
        if 80 < sy < 1000 and 1100 < sx < 1850:
            continue
            
        sym = random.choice(syms)
        size = random.randint(36, 68)
        sym_font = ImageFont.truetype(r'C:\Windows\Fonts\segoeuib.ttf', size)
        opacity = random.randint(40, 100)
        
        sdraw.text((sx+2, sy+2), sym, font=sym_font, fill=(g1_color[0], g1_color[1], g1_color[2], int(opacity*0.6)), anchor='mm')
        sdraw.text((sx, sy), sym, font=sym_font, fill=(255, 255, 255, opacity), anchor='mm')

    # Bokeh
    for i in range(35):
        bx = random.randint(20, CANVAS_W - 20)
        by = random.randint(20, CANVAS_H - 20)
        br = random.randint(5, 15)
        bcolor = g1_color if i % 2 == 0 else g2_color
        sdraw.ellipse([bx-br, by-br, bx+br, by+br], fill=(bcolor[0], bcolor[1], bcolor[2], random.randint(40, 120)))

    symbols_layer = symbols_layer.filter(ImageFilter.GaussianBlur(2))
    canvas.paste(symbols_layer, (0,0), symbols_layer)

    return canvas

def create_pc_monitor_mockup(screen_img, item, target_width=500, target_height=960):
    # Desktop gaming setup display
    sw, sh = target_width, target_height
    screen_resized = ImageOps.fit(screen_img, (sw, sh), Image.Resampling.LANCZOS)
    
    bezel = 16
    fw, fh = sw + bezel*2, sh + bezel*2
    corner_r = 32

    phone = Image.new('RGBA', (fw, fh), (0,0,0,0))
    phone_draw = ImageDraw.Draw(phone)
    
    g1 = item['glow_color']

    # Metallic Frame
    phone_draw.rounded_rectangle([0, 0, fw, fh], radius=corner_r + bezel//2, fill=(22, 30, 46, 255), outline=g1, width=3)
    phone_draw.rounded_rectangle([bezel-3, bezel-3, fw-bezel+3, fh-bezel+3], radius=corner_r+2, fill=(10, 14, 23, 255))
    
    # Paste screen content correctly!
    screen_mask = Image.new('L', (sw, sh), 0)
    mask_draw = ImageDraw.Draw(screen_mask)
    mask_draw.rounded_rectangle([0, 0, sw, sh], radius=corner_r, fill=255)
    
    phone.paste(screen_resized, (bezel, bezel), screen_mask)
    
    # Camera / Speaker notch
    pill_w, pill_h = 90, 22
    pill_x = (fw - pill_w) // 2
    pill_y = bezel + 10
    phone_draw.rounded_rectangle([pill_x, pill_y, pill_x + pill_w, pill_y + pill_h], radius=11, fill=(6, 10, 18, 255))

    # Glass sheen reflection
    sheen = Image.new('RGBA', (fw, fh), (0,0,0,0))
    sheen_draw = ImageDraw.Draw(sheen)
    sheen_draw.polygon([(bezel, bezel), (int(fw*0.82), bezel), (int(fw*0.28), fh-bezel), (bezel, fh-bezel)], fill=(255, 255, 255, 14))
    
    phone = Image.alpha_composite(phone, sheen)
    return phone

def generate_pc_screenshot(item, out_path):
    canvas = draw_pc_background(item)
    draw = ImageDraw.Draw(canvas)

    # 1. Left Text Section (Glassmorphic Header Card for 16:9 Landscape)
    card_w, card_h = 880, 360
    card_x = 90
    card_y = (CANVAS_H - card_h) // 2

    card = Image.new('RGBA', (card_w, card_h), (0,0,0,0))
    cdraw = ImageDraw.Draw(card)
    cdraw.rounded_rectangle([0, 0, card_w, card_h], radius=28, fill=(15, 23, 42, 185), outline=(255, 255, 255, 45), width=2)
    canvas.paste(card, (card_x, card_y), card)

    # Badge
    badge_text = f"  {item['badge']}  "
    bbox = FONT_BADGE.getbbox(badge_text)
    bw = (bbox[2] - bbox[0]) + 44
    bh = (bbox[3] - bbox[1]) + 24
    bx = card_x + 60
    by = card_y + 45

    gc = item['glow_color']
    draw.rounded_rectangle([bx, by, bx + bw, by + bh], radius=bh//2, fill=(gc[0], gc[1], gc[2], 60), outline=gc, width=2)
    draw.text((bx + bw//2, by + bh//2), item['badge'], font=FONT_BADGE, fill=gc, anchor='mm')
    
    # Title
    draw.text((card_x + 60, card_y + 155), item['title'], font=FONT_BOLD, fill=(255, 255, 255, 255), anchor='lm')
    
    # Subtitle
    draw.text((card_x + 60, card_y + 245), item['subtitle'], font=FONT_MEDIUM, fill=(203, 213, 225, 255), anchor='lm')

    # PC Badge Icon in Text Card
    pc_badge_text = "💻 Google Play Games on PC"
    draw.text((card_x + 60, card_y + 305), pc_badge_text, font=FONT_BADGE, fill=(148, 163, 184, 255), anchor='lm')

    # 2. Right Side: Phone / Device Display Mockup (Height ~ 920px)
    screen_src = Image.open(item['src']).convert('RGBA')
    phone = create_pc_monitor_mockup(screen_src, item, target_width=470, target_height=900)
    
    # Shadow
    shadow = Image.new('RGBA', (phone.width + 100, phone.height + 100), (0,0,0,0))
    sdraw = ImageDraw.Draw(shadow)
    sdraw.rounded_rectangle([50, 50, phone.width+50, phone.height+50], radius=55, fill=(0, 0, 0, 220))
    shadow = shadow.filter(ImageFilter.GaussianBlur(38))
    
    phone_x = 1250
    phone_y = (CANVAS_H - phone.height) // 2
    
    canvas.paste(shadow, (phone_x - 50, phone_y - 15), shadow)
    canvas.paste(phone, (phone_x, phone_y), phone.split()[3])
    
    # Save as 24-bit RGB PNG (1920 x 1080 px)
    final_img = canvas.convert('RGB')
    final_img.save(out_path, 'PNG', quality=95)
    print('Successfully Generated PC Store Graphic:', out_path)

out_dir = r'c:\Users\Omar\Desktop\numberquest\play_store_assets\pc_play_games'
art_dir = r'C:\Users\Omar\.gemini\antigravity\brain\40cc0c47-61a3-494b-a039-1856b428faea\play_store_screenshots\pc_play_games'
os.makedirs(out_dir, exist_ok=True)
os.makedirs(art_dir, exist_ok=True)

for sc in screenshots:
    fname = f"pc_{sc['id']}.png"
    p1 = os.path.join(out_dir, fname)
    p2 = os.path.join(art_dir, fname)
    generate_pc_screenshot(sc, p1)
    generate_pc_screenshot(sc, p2)

print("\nALL GOOGLE PLAY GAMES ON PC SCREENSHOTS (1920x1080 16:9) GENERATED PERFECTLY!")
