import os
import math
import random
from PIL import Image, ImageDraw, ImageFont, ImageFilter

# Load Fonts
FONT_ICON_NUM  = ImageFont.truetype(r'C:\Windows\Fonts\segoeuib.ttf', 210)
FONT_ICON_SUB  = ImageFont.truetype(r'C:\Windows\Fonts\segoeuib.ttf', 44)

FONT_BANNER_TITLE = ImageFont.truetype(r'C:\Windows\Fonts\segoeuib.ttf', 72)
FONT_BANNER_SUB   = ImageFont.truetype(r'C:\Windows\Fonts\segoeuiz.ttf', 32)
FONT_BANNER_BADGE = ImageFont.truetype(r'C:\Windows\Fonts\segoeuib.ttf', 20)

FONT_PC_HERO_TITLE = ImageFont.truetype(r'C:\Windows\Fonts\segoeuib.ttf', 110)
FONT_PC_HERO_SUB   = ImageFont.truetype(r'C:\Windows\Fonts\segoeuiz.ttf', 48)
FONT_PC_HERO_BADGE = ImageFont.truetype(r'C:\Windows\Fonts\segoeuib.ttf', 28)

def draw_hexagon(draw, center, radius, fill, outline=None, width=1):
    cx, cy = center
    points = []
    for i in range(6):
        angle_deg = 60 * i - 30
        angle_rad = math.radians(angle_deg)
        x = cx + radius * math.cos(angle_rad)
        y = cy + radius * math.sin(angle_rad)
        points.append((x, y))
    draw.polygon(points, fill=fill, outline=outline, width=width)

# ==============================================================================
# 1. CREATE APP ICON / LOGO (512 x 512 px)
# ==============================================================================
def create_app_icon(out_path):
    W, H = 512, 512
    img = Image.new('RGBA', (W, H), (10, 14, 26, 255))
    draw = ImageDraw.Draw(img)

    # Background gradient
    for y in range(H):
        t = y / H
        r = int(12 + (28 - 12) * t)
        g = int(14 + (10 - 14) * t)
        b = int(32 + (58 - 32) * t)
        draw.line([(0, y), (W, y)], fill=(r, g, b, 255))

    # Glow layer
    glow = Image.new('RGBA', (W, H), (0,0,0,0))
    gdraw = ImageDraw.Draw(glow)
    for r in range(220, 0, -6):
        alpha = int(120 * (1 - r/220)**1.5)
        gdraw.ellipse([W//2-r, H//2-r, W//2+r, H//2+r], fill=(0, 229, 255, alpha))
    glow = glow.filter(ImageFilter.GaussianBlur(30))
    img.paste(glow, (0,0), glow)

    # Hexagon outer glow
    hex_glow = Image.new('RGBA', (W, H), (0,0,0,0))
    hdraw = ImageDraw.Draw(hex_glow)
    draw_hexagon(hdraw, (W//2, H//2 - 15), 180, fill=(255, 0, 128, 40), outline=(0, 229, 255, 255), width=8)
    hex_glow = hex_glow.filter(ImageFilter.GaussianBlur(15))
    img.paste(hex_glow, (0,0), hex_glow)

    # Main Hexagon node
    draw_hexagon(draw, (W//2, H//2 - 15), 170, fill=(18, 26, 44, 240), outline=(0, 229, 255, 255), width=6)

    # Inner accent hexagon
    draw_hexagon(draw, (W//2, H//2 - 15), 140, fill=(25, 34, 56, 200), outline=(236, 72, 153, 200), width=3)

    # Central glowing "N7" / Number Quest emblem
    draw.text((W//2 + 2, H//2 - 25), "N", font=FONT_ICON_NUM, fill=(0, 229, 255, 180), anchor='mm')
    draw.text((W//2, H//2 - 28), "N", font=FONT_ICON_NUM, fill=(255, 255, 255, 255), anchor='mm')

    # Subtitle text inside icon
    draw.text((W//2, H//2 + 150), "QUEST", font=FONT_ICON_SUB, fill=(0, 229, 255, 255), anchor='mm')

    final_img = img.convert('RGB')
    final_img.save(out_path, 'PNG', quality=95)
    print("Generated App Icon (512x512):", out_path)

# ==============================================================================
# 2. CREATE FEATURE GRAPHIC BANNER (1024 x 500 px)
# ==============================================================================
def create_feature_graphic(out_path):
    W, H = 1024, 500
    img = Image.new('RGBA', (W, H), (10, 14, 26, 255))
    draw = ImageDraw.Draw(img)

    # Gradient
    for x in range(W):
        t = x / W
        r = int(12 + (30 - 12) * t)
        g = int(14 + (12 - 14) * t)
        b = int(32 + (60 - 32) * t)
        draw.line([(x, 0), (x, H)], fill=(r, g, b, 255))

    # Glows
    glow = Image.new('RGBA', (W, H), (0,0,0,0))
    gdraw = ImageDraw.Draw(glow)
    for r in range(300, 0, -10):
        alpha = int(140 * (1 - r/300)**1.8)
        gdraw.ellipse([250-r, H//2-r, 250+r, H//2+r], fill=(0, 229, 255, alpha))
        gdraw.ellipse([800-r, H//2-r, 800+r, H//2+r], fill=(236, 72, 153, alpha))
    glow = glow.filter(ImageFilter.GaussianBlur(35))
    img.paste(glow, (0,0), glow)

    # Dynamic energy curves
    waves = Image.new('RGBA', (W, H), (0,0,0,0))
    wdraw = ImageDraw.Draw(waves)
    for offset, color in [(-60, (0, 229, 255)), (60, (236, 72, 153))]:
        points = [(x, int(H*0.5 + offset + math.sin(x*0.006 + offset)*60)) for x in range(-20, W+20, 15)]
        wdraw.line(points, fill=(color[0], color[1], color[2], 50), width=18)
        wdraw.line(points, fill=(255, 255, 255, 90), width=3)
    waves = waves.filter(ImageFilter.GaussianBlur(10))
    img.paste(waves, (0,0), waves)

    # Left Side: Logo & Text
    # Badge
    badge_text = "  MATEMATİK & MANTIK BULMACASI  "
    bbox = FONT_BANNER_BADGE.getbbox(badge_text)
    bw = (bbox[2] - bbox[0]) + 30
    bh = (bbox[3] - bbox[1]) + 18
    bx = 70
    by = 95
    draw.rounded_rectangle([bx, by, bx + bw, by + bh], radius=bh//2, fill=(0, 229, 255, 50), outline=(0, 229, 255, 255), width=2)
    draw.text((bx + bw//2, by + bh//2), "MATEMATİK & MANTIK BULMACASI", font=FONT_BANNER_BADGE, fill=(0, 229, 255, 255), anchor='mm')

    # Main Title
    draw.text((70, 205), "NUMBER QUEST", font=FONT_BANNER_TITLE, fill=(255, 255, 255, 255), anchor='lm')

    # Subtitle
    draw.text((70, 280), "Zekanı konuştur, zorlu sayı bulmacalarını çöz!", font=FONT_BANNER_SUB, fill=(203, 213, 225, 255), anchor='lm')

    # PC Play Badge
    draw.text((70, 360), "💻 Google Play Oyunlar (PC) Uyumlu", font=FONT_BANNER_BADGE, fill=(148, 163, 184, 255), anchor='lm')

    # Right Side: Glowing Hexagon Puzzle Graphics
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
    print("Generated Feature Graphic (1024x500):", out_path)

# ==============================================================================
# 3. CREATE GOOGLE PLAY GAMES ON PC HERO BANNER (1920 x 1080 px)
# ==============================================================================
def create_pc_hero_banner(out_path):
    W, H = 1920, 1080
    img = Image.new('RGBA', (W, H), (10, 14, 26, 255))
    draw = ImageDraw.Draw(img)

    # Rich Gradient
    for x in range(W):
        t = x / W
        r = int(12 + (36 - 12) * t)
        g = int(14 + (12 - 14) * t)
        b = int(32 + (64 - 32) * t)
        draw.line([(x, 0), (x, H)], fill=(r, g, b, 255))

    # Glows
    glow = Image.new('RGBA', (W, H), (0,0,0,0))
    gdraw = ImageDraw.Draw(glow)
    for r in range(550, 0, -12):
        alpha = int(150 * (1 - r/550)**1.8)
        gdraw.ellipse([450-r, H//2-r, 450+r, H//2+r], fill=(0, 229, 255, alpha))
        gdraw.ellipse([1500-r, H//2-r, 1500+r, H//2+r], fill=(236, 72, 153, alpha))
    glow = glow.filter(ImageFilter.GaussianBlur(40))
    img.paste(glow, (0,0), glow)

    # Dynamic Waves
    waves = Image.new('RGBA', (W, H), (0,0,0,0))
    wdraw = ImageDraw.Draw(waves)
    for offset, color in [(-120, (0, 229, 255)), (120, (236, 72, 153))]:
        points = [(x, int(H*0.5 + offset + math.sin(x*0.004 + offset)*140)) for x in range(-30, W+30, 20)]
        wdraw.line(points, fill=(color[0], color[1], color[2], 50), width=32)
        wdraw.line(points, fill=(255, 255, 255, 90), width=5)
    waves = waves.filter(ImageFilter.GaussianBlur(15))
    img.paste(waves, (0,0), waves)

    # Left Side Title & Info
    # Badge
    badge_text = "  GOOGLE PLAY OYUNLAR (PC) ÖNE ÇIKAN GÖRSEL  "
    bbox = FONT_PC_HERO_BADGE.getbbox(badge_text)
    bw = (bbox[2] - bbox[0]) + 50
    bh = (bbox[3] - bbox[1]) + 30
    bx = 120
    by = 220
    draw.rounded_rectangle([bx, by, bx + bw, by + bh], radius=bh//2, fill=(0, 229, 255, 55), outline=(0, 229, 255, 255), width=3)
    draw.text((bx + bw//2, by + bh//2), "GOOGLE PLAY OYUNLAR (PC) ÖNE ÇIKAN GÖRSEL", font=FONT_PC_HERO_BADGE, fill=(0, 229, 255, 255), anchor='mm')

    # Title
    draw.text((120, 420), "NUMBER QUEST", font=FONT_PC_HERO_TITLE, fill=(255, 255, 255, 255), anchor='lm')

    # Subtitle
    draw.text((120, 560), "Büyük ekranda fare ve klavye ile akıcı mantık bulmacası!", font=FONT_PC_HERO_SUB, fill=(203, 213, 225, 255), anchor='lm')

    draw.text((120, 680), "💻 4K Ultra HD • Çapraz Platform Bulut Kayıt • Yüksek FPS", font=FONT_PC_HERO_BADGE, fill=(148, 163, 184, 255), anchor='lm')

    # Right Side: Large 3D Hexagon Emblem
    centers = [(1450, 420), (1630, 310), (1630, 530), (1450, 640), (1270, 530), (1270, 310)]
    symbols = ['7', '3', '8', '4', '+', '×']
    for idx, (cx, cy) in enumerate(centers):
        col = (0, 229, 255) if idx % 2 == 0 else (236, 72, 153)
        draw_hexagon(draw, (cx, cy), 95, fill=(18, 26, 44, 235), outline=col, width=5)
        draw.text((cx, cy), symbols[idx], font=FONT_PC_HERO_SUB, fill=(255, 255, 255, 255), anchor='mm')

    final_img = img.convert('RGB')
    final_img.save(out_path, 'PNG', quality=95)
    print("Generated PC Play Games Hero Banner (1920x1080):", out_path)

# --- EXECUTION ---
dir_main = r'c:\Users\Omar\Desktop\numberquest\play_store_assets'
dir_pc   = r'c:\Users\Omar\Desktop\numberquest\play_store_assets\pc_play_games'

art_main = r'C:\Users\Omar\.gemini\antigravity\brain\40cc0c47-61a3-494b-a039-1856b428faea\play_store_screenshots'
art_pc   = r'C:\Users\Omar\.gemini\antigravity\brain\40cc0c47-61a3-494b-a039-1856b428faea\play_store_screenshots\pc_play_games'

for d in [dir_main, dir_pc, art_main, art_pc]:
    os.makedirs(d, exist_ok=True)

# 1. App Icon
create_app_icon(os.path.join(dir_main, "app_icon_512x512.png"))
create_app_icon(os.path.join(art_main, "app_icon_512x512.png"))

# 2. Feature Graphic Banner
create_feature_graphic(os.path.join(dir_main, "feature_graphic_1024x500.png"))
create_feature_graphic(os.path.join(art_main, "feature_graphic_1024x500.png"))

# 3. PC Play Games Hero Banner
create_pc_hero_banner(os.path.join(dir_pc, "pc_feature_banner_1920x1080.png"))
create_pc_hero_banner(os.path.join(art_pc, "pc_feature_banner_1920x1080.png"))

print("\nALL GOOGLE PLAY & PC PLAY GAMES LOGOS AND BANNERS GENERATED PERFECTLY!")
