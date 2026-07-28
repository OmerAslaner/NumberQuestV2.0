import os
import math
import random
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageOps

# Load fonts
FONT_TITLE_7 = ImageFont.truetype(r'C:\Windows\Fonts\segoeuib.ttf', 54)
FONT_MED_7   = ImageFont.truetype(r'C:\Windows\Fonts\segoeuiz.ttf', 30)
FONT_BADGE_7 = ImageFont.truetype(r'C:\Windows\Fonts\segoeuib.ttf', 22)

FONT_TITLE_10 = ImageFont.truetype(r'C:\Windows\Fonts\segoeuib.ttf', 72)
FONT_MED_10   = ImageFont.truetype(r'C:\Windows\Fonts\segoeuiz.ttf', 40)
FONT_BADGE_10 = ImageFont.truetype(r'C:\Windows\Fonts\segoeuib.ttf', 30)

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

def draw_dynamic_background(item, canvas_w, canvas_h):
    canvas = Image.new('RGBA', (canvas_w, canvas_h), (10, 14, 26, 255))
    draw = ImageDraw.Draw(canvas)
    
    # 1. Gradient
    for y in range(canvas_h):
        t = y / canvas_h
        r = int(14 + (22 - 14) * t + 8 * math.sin(t * math.pi))
        g = int(16 + (10 - 16) * t)
        b = int(36 + (48 - 36) * t + 10 * math.cos(t * math.pi))
        draw.line([(0, y), (canvas_w, y)], fill=(r, g, b, 255))

    # 2. Glows
    g1_color = item['glow_color']
    g2_color = item['glow_color2']

    def add_glow(cx, cy, r_max, color, max_alpha=130):
        glow = Image.new('RGBA', (r_max*2, r_max*2), (0,0,0,0))
        gdraw = ImageDraw.Draw(glow)
        for r in range(r_max, 0, -10):
            alpha = int(max_alpha * (1 - r / r_max)**1.8)
            gdraw.ellipse([r_max-r, r_max-r, r_max+r, r_max+r], fill=(color[0], color[1], color[2], alpha))
        glow = glow.filter(ImageFilter.GaussianBlur(40))
        canvas.paste(glow, (cx - r_max, cy - r_max), glow)

    add_glow(canvas_w // 2, int(canvas_h * 0.2), int(canvas_w * 0.45), g1_color, 140)
    add_glow(int(canvas_w * 0.15), canvas_h // 2, int(canvas_w * 0.4), g2_color, 110)
    add_glow(int(canvas_w * 0.85), int(canvas_h * 0.75), int(canvas_w * 0.5), g1_color, 130)

    # 3. Dynamic waves
    waves = Image.new('RGBA', (canvas_w, canvas_h), (0,0,0,0))
    wdraw = ImageDraw.Draw(waves)
    
    for offset, color in [(-120, g1_color), (80, g2_color), (300, g1_color)]:
        points = []
        for x in range(-50, canvas_w + 50, 20):
            y = int(canvas_h * 0.45 + offset + math.sin(x * 0.004 + offset) * (canvas_h*0.08) + math.cos(x * 0.003) * 40)
            points.append((x, y))
        if len(points) > 1:
            wdraw.line(points, fill=(color[0], color[1], color[2], 40), width=int(canvas_w * 0.025))
            wdraw.line(points, fill=(255, 255, 255, 80), width=int(canvas_w * 0.004))

    waves = waves.filter(ImageFilter.GaussianBlur(15))
    canvas.paste(waves, (0,0), waves)

    # 4. Floating particles
    symbols_layer = Image.new('RGBA', (canvas_w, canvas_h), (0,0,0,0))
    sdraw = ImageDraw.Draw(symbols_layer)
    random.seed(42 + hash(item['id']))
    syms = item['symbols']
    
    scale_factor = canvas_w / 1080.0
    for i in range(22):
        sx = random.randint(40, canvas_w - 40)
        sy = random.randint(60, canvas_h - 60)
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

    # Bokeh
    for i in range(30):
        bx = random.randint(20, canvas_w - 20)
        by = random.randint(20, canvas_h - 20)
        br = int(random.randint(4, 16) * scale_factor)
        bcolor = g1_color if i % 2 == 0 else g2_color
        sdraw.ellipse([bx-br, by-br, bx+br, by+br], fill=(bcolor[0], bcolor[1], bcolor[2], random.randint(40, 120)))

    symbols_layer = symbols_layer.filter(ImageFilter.GaussianBlur(2))
    canvas.paste(symbols_layer, (0,0), symbols_layer)

    return canvas

def create_tablet_mockup(screen_img, item, target_width, target_height, bezel=24, corner_r=40):
    sw, sh = target_width, target_height
    screen_resized = ImageOps.fit(screen_img, (sw, sh), Image.Resampling.LANCZOS)
    
    fw, fh = sw + bezel*2, sh + bezel*2

    tablet = Image.new('RGBA', (fw, fh), (0,0,0,0))
    tablet_draw = ImageDraw.Draw(tablet)
    
    g1 = item['glow_color']

    # Metallic Tablet Frame
    tablet_draw.rounded_rectangle([0, 0, fw, fh], radius=corner_r + bezel//2, fill=(20, 28, 42, 255), outline=g1, width=4)
    tablet_draw.rounded_rectangle([bezel-4, bezel-4, fw-bezel+4, fh-bezel+4], radius=corner_r+2, fill=(10, 14, 23, 255))
    
    # Paste screen content correctly!
    screen_mask = Image.new('L', (sw, sh), 0)
    mask_draw = ImageDraw.Draw(screen_mask)
    mask_draw.rounded_rectangle([0, 0, sw, sh], radius=corner_r, fill=255)
    
    tablet.paste(screen_resized, (bezel, bezel), screen_mask)
    
    # Front Camera Lens Dot at top center
    cam_r = 8
    tablet_draw.ellipse([fw//2 - cam_r, bezel//2 - cam_r, fw//2 + cam_r, bezel//2 + cam_r], fill=(8, 12, 20, 255))
    tablet_draw.ellipse([fw//2 - cam_r+3, bezel//2 - cam_r+3, fw//2 + cam_r-3, bezel//2 + cam_r-3], fill=(30, 40, 60, 255))

    # Glass sheen
    sheen = Image.new('RGBA', (fw, fh), (0,0,0,0))
    sheen_draw = ImageDraw.Draw(sheen)
    sheen_draw.polygon([(bezel, bezel), (int(fw*0.82), bezel), (int(fw*0.25), fh-bezel), (bezel, fh-bezel)], fill=(255, 255, 255, 14))
    
    tablet = Image.alpha_composite(tablet, sheen)
    return tablet

def generate_tablet_screenshot(item, out_path, canvas_w, canvas_h, target_sw, target_sh, font_bold, font_med, font_badge):
    canvas = draw_dynamic_background(item, canvas_w, canvas_h)
    draw = ImageDraw.Draw(canvas)

    # Header Card
    card_w = int(canvas_w * 0.88)
    card_h = int(canvas_h * 0.12)
    card_x = (canvas_w - card_w) // 2
    card_y = int(canvas_h * 0.04)

    card = Image.new('RGBA', (card_w, card_h), (0,0,0,0))
    cdraw = ImageDraw.Draw(card)
    cdraw.rounded_rectangle([0, 0, card_w, card_h], radius=24, fill=(15, 23, 42, 175), outline=(255, 255, 255, 40), width=1)
    canvas.paste(card, (card_x, card_y), card)

    # Badge
    badge_text = item['badge']
    bbox = font_badge.getbbox(badge_text)
    bw = (bbox[2] - bbox[0]) + 44
    bh = (bbox[3] - bbox[1]) + 24
    bx = (canvas_w - bw) // 2
    by = card_y + int(card_h * 0.12)

    gc = item['glow_color']
    draw.rounded_rectangle([bx, by, bx + bw, by + bh], radius=bh//2, fill=(gc[0], gc[1], gc[2], 55), outline=gc, width=2)
    draw.text((canvas_w//2, by + bh//2), badge_text, font=font_badge, fill=gc, anchor='mm')
    
    # Title
    draw.text((canvas_w//2, card_y + int(card_h * 0.50)), item['title'], font=font_bold, fill=(255, 255, 255, 255), anchor='mm')
    
    # Subtitle
    draw.text((canvas_w//2, card_y + int(card_h * 0.78)), item['subtitle'], font=font_med, fill=(203, 213, 225, 255), anchor='mm')

    # Tablet Mockup
    screen_src = Image.open(item['src']).convert('RGBA')
    bezel_size = 24 if canvas_w == 1200 else 32
    corner_r = 44 if canvas_w == 1200 else 54
    tablet = create_tablet_mockup(screen_src, item, target_sw, target_sh, bezel=bezel_size, corner_r=corner_r)
    
    # Shadow
    shadow = Image.new('RGBA', (tablet.width + 100, tablet.height + 100), (0,0,0,0))
    sdraw = ImageDraw.Draw(shadow)
    sdraw.rounded_rectangle([50, 50, tablet.width+50, tablet.height+50], radius=60, fill=(0, 0, 0, 210))
    shadow = shadow.filter(ImageFilter.GaussianBlur(40))
    
    tablet_x = (canvas_w - tablet.width) // 2
    tablet_y = card_y + card_h + int(canvas_h * 0.03)
    
    canvas.paste(shadow, (tablet_x - 50, tablet_y - 15), shadow)
    canvas.paste(tablet, (tablet_x, tablet_y), tablet.split()[3])
    
    final_img = canvas.convert('RGB')
    final_img.save(out_path, 'PNG', quality=95)
    print('Successfully Generated Tablet Graphic:', out_path)

# --- DIRECTORIES ---
dir_7in  = r'c:\Users\Omar\Desktop\numberquest\play_store_assets\tablet_7inch'
dir_10in = r'c:\Users\Omar\Desktop\numberquest\play_store_assets\tablet_10inch'

art_7in  = r'C:\Users\Omar\.gemini\antigravity\brain\40cc0c47-61a3-494b-a039-1856b428faea\play_store_screenshots\tablet_7inch'
art_10in = r'C:\Users\Omar\.gemini\antigravity\brain\40cc0c47-61a3-494b-a039-1856b428faea\play_store_screenshots\tablet_10inch'

for d in [dir_7in, dir_10in, art_7in, art_10in]:
    os.makedirs(d, exist_ok=True)

# Generate 7-inch Tablet Screenshots (1200 x 1920 px, 16:10 Portrait)
print("=== GENERATING 7-INCH TABLET SCREENSHOTS (1200 x 1920) ===")
for sc in screenshots:
    fname = f"tablet_7in_{sc['id']}.png"
    generate_tablet_screenshot(
        sc, os.path.join(dir_7in, fname),
        canvas_w=1200, canvas_h=1920,
        target_sw=800, target_sh=1360,
        font_bold=FONT_TITLE_7, font_med=FONT_MED_7, font_badge=FONT_BADGE_7
    )
    generate_tablet_screenshot(
        sc, os.path.join(art_7in, fname),
        canvas_w=1200, canvas_h=1920,
        target_sw=800, target_sh=1360,
        font_bold=FONT_TITLE_7, font_med=FONT_MED_7, font_badge=FONT_BADGE_7
    )

# Generate 10-inch Tablet Screenshots (1600 x 2560 px, 16:10 Retina/WQXGA Portrait)
print("\n=== GENERATING 10-INCH TABLET SCREENSHOTS (1600 x 2560) ===")
for sc in screenshots:
    fname = f"tablet_10in_{sc['id']}.png"
    generate_tablet_screenshot(
        sc, os.path.join(dir_10in, fname),
        canvas_w=1600, canvas_h=2560,
        target_sw=1060, target_sh=1800,
        font_bold=FONT_TITLE_10, font_med=FONT_MED_10, font_badge=FONT_BADGE_10
    )
    generate_tablet_screenshot(
        sc, os.path.join(art_10in, fname),
        canvas_w=1600, canvas_h=2560,
        target_sw=1060, target_sh=1800,
        font_bold=FONT_TITLE_10, font_med=FONT_MED_10, font_badge=FONT_BADGE_10
    )

print("\nALL TABLET SCREENSHOTS (7-INCH & 10-INCH) GENERATED PERFECTLY!")
