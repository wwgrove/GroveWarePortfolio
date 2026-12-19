import json
import sys
from pathlib import Path

from PIL import Image, ImageOps


for entry in json.load(sys.stdin):
    source = Path(entry["source"])
    destination = Path(entry["destination"])
    destination.parent.mkdir(parents=True, exist_ok=True)
    with Image.open(source) as original:
        image = ImageOps.exif_transpose(original).convert("RGBA")
        image.thumbnail((1200, 630), Image.Resampling.LANCZOS)
        canvas = Image.new("RGB", (1200, 630), "#f2f2f2")
        canvas.paste(image, ((1200 - image.width) // 2, (630 - image.height) // 2), image)
        canvas.save(destination, "JPEG", quality=85, optimize=True)
