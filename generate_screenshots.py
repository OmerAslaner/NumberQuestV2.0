import os
import math
import random
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageOps

# Canvas dimensions (Standard 9:16 Google Play Store Phone Screenshot format)
CANVAS_W = 1080
CANVAS_H = 1920

# Load fonts
FONT_BOLD = ImageFont.truetype(r'C:\Windows\Fonts\segoeuib.ttf', 52)
FONT_MEDIUM = ImageFont.truetype(r'C:\Windows\Fonts\segoeuiz.ttf', 28)
FONT_BADGE = ImageFont.truetype(r'C:\Windows\Fonts\segoeuib.ttf', 20)

# Screenshots configuration
screenshots = [
    {
        'id': '1_gameplay',
        'src': r'C:\Users\Omar\.gemini\antigravity\brain\5983e77c-dc79-48d7-91e7-e434846ad919\.user_uploaded\media__1784894693245.png',
        'badge': 'EĞLENCELİ BEYİN JİMNASTİĞİ',
        'title': 'ZEKANI KONUŞTUR!',
        'subtitle': 'Matematiksel mantık bulmacaları ile zihnini zorla',
        'glow_color': (0, 229, 255),    # Cyan
        'glow_color2': (255, 0, 128),   # Pink
        'symbols': ['+', '×', '7', '÷', '=']
    },
    {
        'id': '2_roadmap',
        'src': r'C:\Users\Omar\.gemini\antigravity\brain\5983e77c-dc79-48d7-91e7-e434846ad919\.user_uploaded\media__1784894715711.png',
        'badge': 'SEVİYE HARİTASI',
        'title': 'YÜZLERCE SEVİYE',
        'subtitle': 'Adım adım ilerle, yeni bulmacaların kilidini aç',
        'glow_color': (168, 85, 247),   # Purple
        'glow_color2': (0, 229, 255),   # Cyan
        'symbols': ['15', '16', '★', '17', '18']
    },
    {
        'id': '3_achievements',
        'src': r'C:\Users\Omar\.gemini\antigravity\brain\5983e77c-dc79-48d7-91e7-e434846ad919\.user_uploaded\media__1784894803228.png',
        'badge': 'ROZETLER VE ÖDÜLLER',
        'title': 'BAŞARIMLARI KAZAN',
        'subtitle': 'Zorlu görevleri tamamla, başarımlarla zirveye ulaş',
        'glow_color': (245, 158, 11),   # Gold
        'glow_color2': (236, 72, 153),  # Pink
        'symbols': ['🏆', '★', '100%', '✦', '🏅']
    },
    {
        'id': '4_profile',
        'src': r'C:\Users\Omar\.gemini\antigravity\brain\5983e77c-dc79-48d7-91e7-e434846ad919\.user_uploaded\media__1784894779809.png',
        'badge': 'BULUT SENKRONİZASYONU',
        'title': 'İLERLEMENİ KAYDET',
        'subtitle': 'Giriş yap, kaldığın yerden tüm cihazlarında oyna',
        'glow_color': (59, 130, 246),   # Blue
        'glow_color2': (168, 85, 247),  # Purple
        'symbols': ['☁', '⚡', 'G', '👤', '✓']
    },
    {
        'id': '5_home',
        'src': r'C:\Users\Omar\.gemini\antigravity\brain\5983e77c-dc79-48d7-91e7-e434846ad919\.user_uploaded\media__1784894739562.png',
        'badge': 'NUMBER QUEST SERÜVENİ',
        'title': 'BENZERSİZ BULMACA DÜNYASI',
        'subtitle': 'Modern tasarım ve akıcı oyun mekanikleri',
        'glow_color': (20, 184, 166),   # Teal
        'glow_color2': (245, 158, 11),  # Gold
        'symbols': ['?', '9', '+', '42', '×']
    }
]

def draw_dynamic_background(item):
    canvas = Image.new('RGBA', (CANVAS_W, CANVAS_H), (10, 14, 26, 255))
    draw = ImageDraw.Draw(canvas)
    
    # 1. Base vibrant gradient
    for y in range(CANVAS_H):
        t = y / CANVAS_H
        r = int(14 + (22 - 14) * t + 8 * math.sin(t * math.pi))
        g = int(16 + (10 - 16) * t)
        b = int(36 + (48 - 36) * t + 10 * math.cos(t * math.pi))
        draw.line([(0, y), (CANVAS_W, y)], fill=(r, g, b, 255))

    # 2. Glowing ambient light spheres
    g1_color = item['glow_color']
    g2_color = item['glow_color2']

    def add_glow(cx, cy, r_max, color, max_alpha=130):
        glow = Image.new('RGBA', (r_max*2, r_max*2), (0,0,0,0))
        gdraw = ImageDraw.Draw(glow)
        for r in range(r_max, 0, -8):
            alpha = int(max_alpha * (1 - r / r_max)**1.8)
            gdraw.ellipse([r_max-r, r_max-r, r_max+r, r_max+r], fill=(color[0], color[1], color[2], alpha))
        glow = glow.filter(ImageFilter.GaussianBlur(40))
        canvas.paste(glow, (cx - r_max, cy - r_max), glow)

    add_glow(CANVAS_W // 2, 320, 500, g1_color, 140)
    add_glow(150, CANVAS_H // 2, 450, g2_color, 110)
    add_glow(CANVAS_W - 150, 1400, 550, g1_color, 130)

    # 3. Dynamic sweeping energy waves
    waves = Image.new('RGBA', (CANVAS_W, CANVAS_H), (0,0,0,0))
    wdraw = ImageDraw.Draw(waves)
    
    for offset, color in [(-120, g1_color), (80, g2_color), (300, g1_color)]:
        points = []
        for x in range(-50, CANVAS_W + 50, 15):
            y = int(CANVAS_H * 0.45 + offset + math.sin(x * 0.005 + offset) * 140 + math.cos(x * 0.003) * 60)
            points.append((x, y))
        if len(points) > 1:
            wdraw.line(points, fill=(color[0], color[1], color[2], 40), width=26)
            wdraw.line(points, fill=(255, 255, 255, 80), width=4)

    waves = waves.filter(ImageFilter.GaussianBlur(12))
    canvas.paste(waves, (0,0), waves)

    # 4. Floating glowing particles & math symbols
    symbols_layer = Image.new('RGBA', (CANVAS_W, CANVAS_H), (0,0,0,0))
    sdraw = ImageDraw.Draw(symbols_layer)

    random.seed(42 + hash(item['id']))
    syms = item['symbols']
    
    for i in range(20):
        sx = random.randint(40, CANVAS_W - 40)
        sy = random.randint(60, CANVAS_H - 60)
        if 180 < sy < 350 and 200 < sx < 880:
            continue
        if 400 < sy < 1650 and 160 < sx < 920:
            continue
            
        sym = random.choice(syms)
        size = random.randint(32, 64)
        sym_font = ImageFont.truetype(r'C:\Windows\Fonts\segoeuib.ttf', size)
        opacity = random.randint(40, 100)
        
        sdraw.text((sx+2, sy+2), sym, font=sym_font, fill=(g1_color[0], g1_color[1], g1_color[2], int(opacity*0.6)), anchor='mm')
        sdraw.text((sx, sy), sym, font=sym_font, fill=(255, 255, 255, opacity), anchor='mm')

    # Bokeh dots
    for i in range(30):
        bx = random.randint(20, CANVAS_W - 20)
        by = random.randint(20, CANVAS_H - 20)
        br = random.randint(4, 14)
        bcolor = g1_color if i % 2 == 0 else g2_color
        sdraw.ellipse([bx-br, by-br, bx+br, by+br], fill=(bcolor[0], bcolor[1], bcolor[2], random.randint(40, 120)))

    symbols_layer = symbols_layer.filter(ImageFilter.GaussianBlur(2))
    canvas.paste(symbols_layer, (0,0), symbols_layer)

    return canvas

def create_phone_mockup(screen_img, item, target_width=680, target_height=1340):
    sw, sh = target_width, target_height
    screen_resized = ImageOps.fit(screen_img, (sw, sh), Image.Resampling.LANCZOS)
    
    bezel = 18
    fw, fh = sw + bezel*2, sh + bezel*2
    corner_r = 48

    # Phone container
    phone = Image.new('RGBA', (fw, fh), (0,0,0,0))
    phone_draw = ImageDraw.Draw(phone)
    
    g1 = item['glow_color']

    # 1. Outer metallic frame with gradient outline
    phone_draw.rounded_rectangle([0, 0, fw, fh], radius=corner_r + bezel//2, fill=(24, 32, 48, 255), outline=g1, width=3)
    phone_draw.rounded_rectangle([bezel-3, bezel-3, fw-bezel+3, fh-bezel+3], radius=corner_r+2, fill=(10, 14, 23, 255))
    
    # 2. Paste screen screenshot correctly!
    screen_mask = Image.new('L', (sw, sh), 0)
    mask_draw = ImageDraw.Draw(screen_mask)
    mask_draw.rounded_rectangle([0, 0, sw, sh], radius=corner_r, fill=255)
    
    phone.paste(screen_resized, (bezel, bezel), screen_mask)
    
    # 3. Camera Punch Hole
    pill_w, pill_h = 110, 26
    pill_x = (fw - pill_w) // 2
    pill_y = bezel + 14
    phone_draw.rounded_rectangle([pill_x, pill_y, pill_x + pill_w, pill_y + pill_h], radius=13, fill=(5, 8, 15, 255))
    phone_draw.ellipse([pill_x + 12, pill_y + 6, pill_x + 26, pill_y + 20], fill=(18, 24, 40, 255))

    # 4. Glass sheen reflection (using alpha composite so it NEVER overwrites screen pixels!)
    sheen = Image.new('RGBA', (fw, fh), (0,0,0,0))
    sheen_draw = ImageDraw.Draw(sheen)
    sheen_draw.polygon([(bezel, bezel), (int(fw*0.8), bezel), (int(fw*0.3), fh-bezel), (bezel, fh-bezel)], fill=(255, 255, 255, 14))
    
    phone = Image.alpha_composite(phone, sheen)
    return phone

def generate_screenshot(item, out_path):
    canvas = draw_dynamic_background(item)
    draw = ImageDraw.Draw(canvas)

    # Glassmorphic Header Card
    card_w, card_h = 960, 230
    card_x = (CANVAS_W - card_w) // 2
    card_y = 70

    card = Image.new('RGBA', (card_w, card_h), (0,0,0,0))
    cdraw = ImageDraw.Draw(card)
    cdraw.rounded_rectangle([0, 0, card_w, card_h], radius=24, fill=(15, 23, 42, 175), outline=(255, 255, 255, 40), width=1)
    canvas.paste(card, (card_x, card_y), card)

    # Badge
    badge_text = item['badge']
    bbox = FONT_BADGE.getbbox(badge_text)
    bw = (bbox[2] - bbox[0]) + 40
    bh = (bbox[3] - bbox[1]) + 22
    bx = (CANVAS_W - bw) // 2
    by = card_y + 24

    gc = item['glow_color']
    draw.rounded_rectangle([bx, by, bx + bw, by + bh], radius=bh//2, fill=(gc[0], gc[1], gc[2], 55), outline=gc, width=2)
    draw.text((CANVAS_W//2, by + bh//2), badge_text, font=FONT_BADGE, fill=gc, anchor='mm')
    
    # Title
    draw.text((CANVAS_W//2, card_y + 115), item['title'], font=FONT_BOLD, fill=(255, 255, 255, 255), anchor='mm')
    
    # Subtitle
    draw.text((CANVAS_W//2, card_y + 175), item['subtitle'], font=FONT_MEDIUM, fill=(203, 213, 225, 255), anchor='mm')

    # Phone Mockup
    screen_src = Image.open(item['src']).convert('RGBA')
    phone = create_phone_mockup(screen_src, item, target_width=680, target_height=1340)
    
    # Shadow
    shadow = Image.new('RGBA', (phone.width + 100, phone.height + 100), (0,0,0,0))
    sdraw = ImageDraw.Draw(shadow)
    sdraw.rounded_rectangle([50, 50, phone.width+50, phone.height+50], radius=55, fill=(0, 0, 0, 210))
    shadow = shadow.filter(ImageFilter.GaussianBlur(35))
    
    phone_x = (CANVAS_W - phone.width) // 2
    phone_y = 350
    
    canvas.paste(shadow, (phone_x - 50, phone_y - 15), shadow)
    # Use phone.split()[3] (alpha channel) as mask so alpha_composite paste works 100% correctly!
    canvas.paste(phone, (phone_x, phone_y), phone.split()[3])
    
    # Save as 24-bit RGB PNG
    final_img = canvas.convert('RGB')
    final_img.save(out_path, 'PNG', quality=95)
    print('Successfully Generated:', out_path)

out_dir = r'c:\Users\Omar\Desktop\numberquest\play_store_assets\screenshots'
art_dir = r'C:\Users\Omar\.gemini\antigravity\brain\40cc0c47-61a3-494b-a039-1856b428faea\play_store_screenshots'
os.makedirs(out_dir, exist_ok=True)
os.makedirs(art_dir, exist_ok=True)

for sc in screenshots:
    fname = f"screenshot_{sc['id']}.png"
    p1 = os.path.join(out_dir, fname)
    p2 = os.path.join(art_dir, fname)
    generate_screenshot(sc, p1)
    generate_screenshot(sc, p2)

print("ALL 5 GOOGLE PLAY STORE SCREENSHOTS GENERATED PERFECTLY!")
