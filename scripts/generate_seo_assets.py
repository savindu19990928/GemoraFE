import os
import base64
from PIL import Image, ImageDraw, ImageFont, ImageFilter

def main():
    os.makedirs('public', exist_ok=True)
    
    # 1. Load original logo
    orig = Image.open('public/logo.png').convert('RGBA')
    bbox = orig.getbbox()
    monogram = orig.crop(bbox)
    mw, mh = monogram.size
    print(f"Monogram cropped: {mw}x{mh}")
    
    # Transparent Favicon Generator (No background rect/box - 100% transparent for all browsers and search results)
    def create_transparent_icon(size):
        canvas = Image.new('RGBA', (size, size), (0, 0, 0, 0))
        
        # Center the gold monogram with comfortable margin
        margin = max(1, int(size * 0.04))
        avail_size = size - 2 * margin
        target_w = avail_size
        target_h = int(target_w * mh / mw)
        if target_h > avail_size:
            target_h = avail_size
            target_w = int(target_h * mw / mh)
            
        scaled = monogram.resize((target_w, target_h), Image.Resampling.LANCZOS)
        offset_x = (size - target_w) // 2
        offset_y = (size - target_h) // 2
        canvas.alpha_composite(scaled, (offset_x, offset_y))
        return canvas

    # 1. Generate PNGs of standard sizes with transparent backgrounds (including Google 48px multiples)
    sizes = {
        'public/favicon-16x16.png': 16,
        'public/favicon-32x32.png': 32,
        'public/favicon-48x48.png': 48,
        'public/favicon-96x96.png': 96,
        'public/favicon-144x144.png': 144,
        'public/favicon-192x192.png': 192,
        'public/favicon-512x512.png': 512,
        'public/apple-touch-icon.png': 180,
    }

    for path, s in sizes.items():
        img = create_transparent_icon(s)
        img.save(path, format='PNG')
        print(f"Saved {path} ({s}x{s}) [Transparent]")

    # 2. Generate multi-resolution transparent favicon.ico for Googlebot & browsers (16x16, 32x32, 48x48)
    ico_img = create_transparent_icon(256)
    ico_sizes = [(16, 16), (32, 32), (48, 48)]
    ico_img.save('public/favicon.ico', format='ICO', sizes=ico_sizes)
    ico_img.save('favicon.ico', format='ICO', sizes=ico_sizes)
    print("Saved public/favicon.ico and root favicon.ico with (16x16, 32x32, 48x48) [Transparent]")

    # 3. Generate transparent SVG favicon (No background <rect> for clean rendering)
    with open('public/favicon-192x192.png', 'rb') as f:
        b64_png = base64.b64encode(f.read()).decode('ascii')

    svg_content = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 192 192" width="192" height="192">
  <image href="data:image/png;base64,{b64_png}" width="192" height="192" />
</svg>'''

    with open('public/favicon.svg', 'w', encoding='utf-8') as f:
        f.write(svg_content)
    print("Saved public/favicon.svg [Transparent]")

    # 4. Generate og-image.jpg (1200x630) with rich dark background for social sharing
    og_width, og_height = 1200, 630
    og = Image.new('RGB', (og_width, og_height), (15, 16, 18)) # #0F1012
    draw = ImageDraw.Draw(og)
    
    # Subtle background gold radial glow
    glow = Image.new('RGBA', (og_width, og_height), (0, 0, 0, 0))
    glow_draw = ImageDraw.Draw(glow)
    glow_draw.ellipse([-100, -100, 500, 500], fill=(201, 162, 39, 32))
    glow_draw.ellipse([800, 200, 1400, 800], fill=(248, 220, 115, 20))
    glow = glow.filter(ImageFilter.GaussianBlur(80))
    og.paste(glow, (0, 0), glow)
    
    # Outer luxury gold hairline border
    draw.rectangle([24, 24, og_width - 25, og_height - 25], outline=(201, 162, 39, 80), width=1)
    draw.rectangle([28, 28, og_width - 29, og_height - 29], outline=(201, 162, 39, 40), width=1)

    # Place transparent monogram crest on the left
    crest_size = 280
    crest = create_transparent_icon(crest_size)
    og.paste(crest, (70, (og_height - crest_size) // 2), crest)

    # Wordmark or Brand Text on the right
    wordmark_path = 'public/zevora-wordmark.png'
    if os.path.exists(wordmark_path):
        wm = Image.open(wordmark_path).convert('RGBA')
        wm_target_w = 580
        wm_target_h = int(wm_target_w * wm.height / wm.width)
        wm_scaled = wm.resize((wm_target_w, wm_target_h), Image.Resampling.LANCZOS)
        og.paste(wm_scaled, (400, 150), wm_scaled)
    
    try:
        font_large = ImageFont.truetype('arial.ttf', 38)
        font_mid = ImageFont.truetype('arial.ttf', 24)
        font_small = ImageFont.truetype('arial.ttf', 18)
    except:
        font_large = ImageFont.load_default()
        font_mid = ImageFont.load_default()
        font_small = ImageFont.load_default()

    # Taglines
    draw.text((400, 310), "Custom T-Shirts & Branded Apparel Manufacturer", fill=(248, 246, 240), font=font_large)
    draw.text((400, 370), "Corporate Polos · Sports Jerseys · Event Tees · Uniforms", fill=(201, 162, 39), font=font_mid)
    draw.text((400, 420), "Japanese Precision Stitching · Italian Inks · Islandwide Delivery", fill=(170, 172, 178), font=font_mid)
    
    # Badge at bottom right
    draw.rectangle([400, 480, 720, 520], fill=(25, 27, 32), outline=(201, 162, 39, 120), width=1)
    draw.text((420, 492), "COLOMBO, SRI LANKA · zevoracustom.lk", fill=(201, 162, 39), font=font_small)

    og.save('public/og-image.jpg', format='JPEG', quality=95)
    print("Saved public/og-image.jpg (1200x630)")

if __name__ == '__main__':
    main()
