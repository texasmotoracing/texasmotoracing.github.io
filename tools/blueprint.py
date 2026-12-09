"""Make the blueprint copies of the CAD line drawings shown in the home page's machine section.

    python3 tools/blueprint.py   # public/drawings/side.png -> side-blueprint.png, front.png -> front-blueprint.png

White fill becomes navy (#1A2C48), dark lines become cream (#F4F0E8); transparency is kept.
"""
import numpy as np
from PIL import Image

for name in ['side', 'front']:
    a = np.asarray(Image.open(f'public/drawings/{name}.png').convert('RGBA')).astype(float)
    lum = (a[..., :3] @ [0.299, 0.587, 0.114])[..., None]
    t = np.clip((255 - lum) / (255 - 42), 0, 1)  # 0 = white fill, 1 = line
    col = np.array([26, 44, 72.]) * (1 - t) + np.array([244, 240, 232.]) * t
    out = np.concatenate([col, a[..., 3:4]], -1).astype(np.uint8)
    Image.fromarray(out, 'RGBA').save(f'public/drawings/{name}-blueprint.png', optimize=True)
