"""Convertit les captures PNG de docs/screenshots en JPEG 1600×1000 (q85) et les recopie dans public/screenshots."""
import glob, os, shutil
from PIL import Image

for png in sorted(glob.glob('docs/screenshots/*.png')):
    jpg = png[:-4] + '.jpg'
    im = Image.open(png).convert('RGB').resize((1600, 1000), Image.LANCZOS)
    im.save(jpg, 'JPEG', quality=85, optimize=True, progressive=True)
    for f in (png, jpg):
        shutil.copyfile(f, os.path.join('public/screenshots', os.path.basename(f)))
    print(os.path.basename(jpg), os.path.getsize(jpg) // 1024, 'Ko')
