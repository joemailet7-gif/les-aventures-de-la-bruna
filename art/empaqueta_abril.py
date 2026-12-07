"""Converteix els renders de la placeta, l'Abril i la torre a WebP."""
from pathlib import Path
import sys
from PIL import Image

renders = Path(sys.argv[1])
public = Path(__file__).resolve().parents[1] / 'public' / 'illustrat'

def frame(name):
    return Image.open(renders / f'{name}.png').convert('RGBA')

if (renders / 'tower.png').is_file():
    frame('tower').save(public / 'pantalla-tower.webp', quality=88, method=6)
poses = [frame('abril'), frame('abril-gest')]
celebration = [frame(f'abril-festa-{i:02}') for i in range(16)]
# Keep the feet aligned and leave headroom for the jump.
crop = (10, 9, 303, 302)
for name, pose in zip(['abril', 'abril-gest'], poses):
    pose.crop(crop).save(public / f'{name}.webp', quality=89)
frames = [im.crop(crop) for im in celebration]
frames[0].save(public / 'abril-festa.webp', save_all=True, append_images=frames[1:],
               duration=[62] * 15 + [800], loop=1, quality=84, method=4)
for i in range(1, 7):
    name = f'torre-{i}'
    if (renders / f'{name}.png').is_file():
        frame(name).save(public / f'{name}.webp', quality=89)
