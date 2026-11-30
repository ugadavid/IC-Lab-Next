"""Régénérer les ressources graphiques Windows avec Pillow et Microsoft Edge."""
import argparse
import io
from pathlib import Path
import struct
import subprocess
import tempfile

from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageOps

HERE = Path(__file__).resolve().parent
LOGOS = HERE.parents[1] / "assets" / "logos"
SIZES = (16, 24, 32, 48, 64, 128, 256)
PETROL = "#073b38"
MINT = "#c9e3d5"
AMBER = "#ffb32d"


def approved_symbol():
    # Coordonnées dans le logo approuvé 2172 × 724. Le nom commence à x = 650.
    logo = Image.open(LOGOS / "fuoricampo.png").convert("RGBA")
    base = Image.new("RGBA", logo.size)
    ImageDraw.Draw(base).polygon([(45, 224), (576, 156), (606, 501), (84, 562)], fill=MINT)
    return Image.alpha_composite(base, logo).crop((5, 49, 648, 669))


def icon(size, original, optical):
    small = size <= 32
    art = optical if small else original
    # Un liseré à l’extérieur de la pellicule la détache des thèmes sombres.
    side = size * 4
    layer = Image.new("RGBA", (side, side))
    inset = 1 if small else max(3, round(side * .018))
    art = ImageOps.contain(art, (side - 2*inset, side - 2*inset), Image.Resampling.LANCZOS)
    layer.alpha_composite(art, ((side-art.width)//2, (side-art.height)//2))
    radius = 3 if small else 2 * max(2, round(side * .004)) + 1
    edge = layer.getchannel("A").filter(ImageFilter.MaxFilter(radius))
    backing = Image.new("RGBA", layer.size, MINT)
    backing.putalpha(edge)
    result = Image.alpha_composite(backing, layer).resize((size,size), Image.Resampling.LANCZOS)
    if size in (16, 24):
        # Une rangée pleine par arête : conserver de vrais intervalles à 100 %.
        draw = ImageDraw.Draw(result)
        if size == 16:
            panel, bars, holes = (2, 9, 7, 11), [(3,10,3,11),(5,8,5,11),(7,9,7,11)], [(3,3),(7,2),(11,2),(4,13),(8,13),(12,12)]
        else:
            panel, bars, holes = (3, 14, 9, 17), [(4,15,4,17),(6,13,7,17),(9,14,9,17)], [(5,4),(11,3),(17,3),(6,20),(12,20),(18,19)]
        draw.rectangle(panel, fill=PETROL)
        for bar in bars:
            draw.rectangle(bar, fill=AMBER)
        for x,y in holes:
            draw.rectangle((x, y, x+1, y), fill=MINT)
    return result


def icon_file(images):
    # DIB + masque AND pour les petites icônes Win32, PNG pour les grandes.
    directory = bytearray()
    payload = bytearray()
    offset = 6 + 16 * len(images)
    for size, im in images.items():
        if size < 64:
            pixels = im.tobytes("raw", "BGRA", 0, -1)
            stride = ((size + 31) // 32) * 4
            mask = bytearray(stride * size)
            alpha = im.getchannel("A")
            for y in range(size):
                for x in range(size):
                    if not alpha.getpixel((x,y)):
                        mask[(size-1-y)*stride + x//8] |= 128 >> (x % 8)
            data = struct.pack("<IiiHHIIiiII", 40,size,size*2,1,32,0,len(pixels),0,0,0,0) + pixels + mask
        else:
            stream = io.BytesIO()
            im.save(stream, "PNG", optimize=True)
            data = stream.getvalue()
        directory.extend(struct.pack("<BBBBHHII", size%256,size%256,0,0,1,32,len(data),offset+len(payload)))
        payload.extend(data)
    return struct.pack("<HHH",0,1,len(images)) + directory + payload


def comparison(dest):
    # Relire les trames de l’ICO distribué, puis les coller à taille native.
    ico = Image.open(HERE / "fuoricampo.ico").ico
    sheet = Image.new("RGB", (934, 709), "#ffffff")
    draw = ImageDraw.Draw(sheet)
    font = ImageFont.truetype("segoeui.ttf", 16)
    title = ImageFont.truetype("segoeuib.ttf", 27)
    draw.text((22, 9), "Fuoricampo", fill=PETROL, font=title)
    draw.text((24, 50), "Icône Windows à taille réelle · affichage à 100 %", fill="#465653",font=font)
    centers = [53,139,225,320,427,568,783]
    for top,bg,fg in [(84,"#f3f5f2","#233e3a"),(394,"#222829","#ecf2ed")]:
        draw.rectangle((0,top,933,top+309), fill=bg)
        for n,x in zip(SIZES,centers):
            image = ico.getimage((n,n)).convert("RGBA")
            sheet.paste(image, (x-n//2,top+140-n//2), image)
            draw.text((x,top+282), f"{n} px", font=font, fill=fg, anchor="mm")
    sheet.save(dest, optimize=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--edge", type=Path, required=True, help="Chemin de msedge.exe")
    parser.add_argument("--planche", type=Path)
    args = parser.parse_args()
    original = approved_symbol()
    optical = Image.open(HERE / "symbole-optique.png").convert("RGBA")
    images = {n: icon(n,original,optical) for n in SIZES}
    (HERE / "fuoricampo.ico").write_bytes(icon_file(images))
    images[128].save(HERE / "entete.png", optimize=True)
    with tempfile.TemporaryDirectory() as tmp:
        photo = Path(tmp) / "accueil.png"
        subprocess.run([str(args.edge),"--headless","--disable-gpu","--hide-scrollbars",
                        "--no-first-run","--disable-background-networking","--disable-crashpad-for-testing",
                        "--user-data-dir="+str(Path(tmp)/"profil"),"--force-device-scale-factor=1",
                        "--window-size=492,942","--virtual-time-budget=2000","--screenshot="+str(photo),
                        (HERE/"accueil.html").as_uri()], check=True, timeout=45)
        with Image.open(photo) as im:
            if im.size != (492,942):
                raise ValueError("Taille inattendue du panneau d’accueil")
            im.convert("RGB").save(HERE/"accueil.png", optimize=True)
    if args.planche:
        comparison(args.planche)


if __name__ == "__main__":
    main()
