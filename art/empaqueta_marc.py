"""Converteix els renders de la clariana i en Marc a recursos WebP."""
from pathlib import Path
import sys
from PIL import Image

renders = Path(sys.argv[1])
public = Path(__file__).resolve().parents[1] / 'public' / 'illustrat'
if (renders / 'football.png').exists():
    art = Image.open(renders / 'football.png')
    art.save(public / 'pantalla-football.webp', quality=88, method=6)

def frame(n):
    return Image.open(renders / f'marc-{n:02}.png').convert('RGBA')

# Feet align near the bottom in all three overworld poses.
for i, label in [(0, 'marc'), (1, 'marc-gest')]:
    frame(i).crop((46, 101, 252, 307)).save(public / f'{label}.webp', quality=89)
frame(2).crop((222, 15, 260, 53)).save(public / 'pilota-marc.webp', quality=91)
sequence = [frame(i).crop((67, 5, 267, 315)) for i in range(2, 58)]
sequence[0].save(public / 'marc-rescat.webp', save_all=True, append_images=sequence[1:],
                 duration=[67] * (len(sequence) - 1) + [1100], loop=1, quality=82, method=4)
frame(57).crop((67, 5, 267, 315)).save(public / 'marc-rescat-final.webp', quality=86)

for i in range(12):
    name = f'marc-juga-{i:02}'
    Image.open(renders / f'{name}.png').crop((46, 101, 252, 307)).save(public / f'{name}.webp', quality=89)
