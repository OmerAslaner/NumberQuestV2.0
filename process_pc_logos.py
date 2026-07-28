import os
import math
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageOps

# Google Play Games on PC Logo Specifications:
# - Dimensions: 600 x 400 px
# - Format: Transparent PNG-24 (RGBA)
# - File size limit: Max 8 MB
# - Background: 100% Transparent (0 alpha)
# - Content: Centered Game Title Logo

CANVAS_W, CANVAS_H = 600, 400

# Directories
dir_pc = r'c:\Users\Omar\Desktop\numberquest\play_store_assets\pc_play_games'
art_pc = r'C:\Users\Omar\.gemini\antigravity\brain\40cc0c47-61a3-494b-a039-1856b428faea\play_store_screenshots\pc_play_games'
os.makedirs(dir_pc, exist_ok=True)
os.makedirs(art_pc, exist_ok=True)

# ==============================================================================
# 1. ADAPT USER'S UPLOADED ARTWORK LOGO (600 x 400 Transparent PNG)
# ==============================================================================
def create_adapted_pc_logo():
    src_path = r'C:\Users\Omar\.gemini\antigravity\brain\40cc0c47-61a3-494b-a039-1856b428faea\.user_uploaded\media__1784897321591.jpg'
    img = Image.open(src_path).convert('RGBA')

    # Crop the central logo artwork (Crown, Title "NUMBER QUEST", Math Symbols & Star Tile)
    # Removing outer rounded card frame [46, 46, 977, 981] -> Crop [110, 140, 914, 930]
    cropped_art = img.crop((110, 140, 914, 930))
    cw, ch = cropped_art.size

    # Build precision alpha matte (removing dark background colors)
    mask = Image.new('L', (cw, ch), 0)
    for y in range(ch):
        for x in range(cw):
            r, g, b, a = cropped_art.getpixel((x, y))
            max_c = max(r, g, b)
            
            # Remove dark navy background (r < 25, g < 30, b < 65)
            if max_c < 32:
                alpha = 0
            elif max_c < 75:
                alpha = int(255 * (max_c - 32) / 43)
            else:
                alpha = 255
            mask.putpixel((x, y), alpha)

    # Smooth mask edges slightly
    mask = mask.filter(ImageFilter.GaussianBlur(1))

    # Apply alpha mask
    logo_transparent = cropped_art.copy()
    logo_transparent.putalpha(mask)

    # Bounding box crop
    bbox = mask.getbbox()
    if bbox:
        logo_transparent = logo_transparent.crop(bbox)

    # Scale to fit inside 600x400 canvas while maintaining aspect ratio
    tw, th = logo_transparent.size
    scale = min(540 / tw, 360 / th)
    nw, nh = int(tw * scale), int(th * scale)

    resized_logo = logo_transparent.resize((nw, nh), Image.Resampling.LANCZOS)

    # Place centered on 600x400 transparent canvas
    canvas = Image.new('RGBA', (CANVAS_W, CANVAS_H), (0, 0, 0, 0))
    pos_x = (CANVAS_W - nw) // 2
    pos_y = (CANVAS_H - nh) // 2
    canvas.paste(resized_logo, (pos_x, pos_y), resized_logo)

    return canvas

# ==============================================================================
# 2. VECTOR 3D TEXT LOGO (600 x 400 Transparent PNG)
# ==============================================================================
def create_vector_pc_logo():
    canvas = Image.new('RGBA', (CANVAS_W, CANVAS_H), (0, 0, 0, 0))
    draw = ImageDraw.Draw(canvas)

    FONT_TITLE_1 = ImageFont.truetype(r'C:\Windows\Fonts\segoeuib.ttf', 76)
    FONT_TITLE_2 = ImageFont.truetype(r'C:\Windows\Fonts\segoeuib.ttf', 92)
    FONT_SUB     = ImageFont.truetype(r'C:\Windows\Fonts\segoeuib.ttf', 24)

    # Draw Crown Icon at top center
    crown_x, crown_y = CANVAS_W // 2, 55
    draw.polygon([
        (crown_x - 30, crown_y + 15),
        (crown_x - 45, crown_y - 20),
        (crown_x - 15, crown_y - 5),
        (crown_x, crown_y - 30),
        (crown_x + 15, crown_y - 5),
        (crown_x + 45, crown_y - 20),
        (crown_x + 30, crown_y + 15)
    ], fill=(0, 229, 255, 255), outline=(255, 255, 255, 255), width=2)
    draw.ellipse([crown_x - 5, crown_y - 35, crown_x + 5, crown_y - 25], fill=(255, 255, 255, 255))

    # Floating Math Symbols near Crown
    draw.text((crown_x - 120, crown_y - 10), "+", font=FONT_SUB, fill=(236, 72, 153, 230), anchor='mm')
    draw.text((crown_x - 80, crown_y - 25), "2", font=FONT_SUB, fill=(0, 229, 255, 230), anchor='mm')
    draw.text((crown_x + 80, crown_y - 25), "5", font=FONT_SUB, fill=(168, 85, 247, 230), anchor='mm')
    draw.text((crown_x + 120, crown_y - 10), "9", font=FONT_SUB, fill=(0, 229, 255, 230), anchor='mm')

    # 3D Text Shadow / Extrusion effect for "NUMBER"
    num_x, num_y = CANVAS_W // 2, 135
    for dx, dy in [(0, 6), (0, 4), (0, 2)]:
        draw.text((num_x + dx, num_y + dy), "NUMBER", font=FONT_TITLE_1, fill=(15, 23, 42, 255), anchor='mm')
    draw.text((num_x, num_y), "NUMBER", font=FONT_TITLE_1, fill=(255, 255, 255, 255), anchor='mm')

    # 3D Text Shadow / Extrusion effect for "QUEST" (Cyan & Magenta Gradient Fill)
    q_x, q_y = CANVAS_W // 2, 240
    for dx, dy in [(0, 8), (0, 6), (0, 4), (0, 2)]:
        draw.text((q_x + dx, q_y + dy), "QUEST", font=FONT_TITLE_2, fill=(10, 16, 32, 255), anchor='mm')
    draw.text((q_x, q_y), "QUEST", font=FONT_TITLE_2, fill=(0, 229, 255, 255), anchor='mm')

    # Bottom Star Tile
    star_x, star_y = CANVAS_W // 2, 335
    draw.rounded_rectangle([star_x - 110, star_y - 18, star_x + 110, star_y + 18], radius=12, fill=(0, 229, 255, 220), outline=(255, 255, 255, 255), width=2)
    draw.text((star_x, star_y), "★  MATH PUZZLE  ★", font=FONT_SUB, fill=(10, 14, 26, 255), anchor='mm')

    return canvas

# --- EXECUTION ---
print("=== GENERATING GOOGLE PLAY GAMES ON PC LOGO (600 x 400 TRANSPARENT PNG) ===")

# 1. Adapted Logo from User's Artwork
logo_adapted = create_adapted_pc_logo()
p_adapted_1 = os.path.join(dir_pc, "pc_logo_600x400.png")
p_adapted_2 = os.path.join(art_pc, "pc_logo_600x400.png")
logo_adapted.save(p_adapted_1, "PNG")
logo_adapted.save(p_adapted_2, "PNG")
print("Successfully generated PC Logo (Adapted):", p_adapted_1)

# 2. Vector Rendered 3D Logo
logo_vector = create_vector_pc_logo()
p_vector_1 = os.path.join(dir_pc, "pc_logo_vector_600x400.png")
p_vector_2 = os.path.join(art_pc, "pc_logo_vector_600x400.png")
logo_vector.save(p_vector_1, "PNG")
logo_vector.save(p_vector_2, "PNG")
print("Successfully generated PC Logo (Vector):", p_vector_1)

print("\nALL GOOGLE PLAY GAMES ON PC LOGO ASSETS (600x400 TRANSPARENT PNG) GENERATED PERFECTLY!")
