from PIL import Image
from pathlib import Path

slides = [
    Path("assets/carousel_v2/slide_01_bandwidth_trap.png"),
    Path("assets/carousel_v2/slide_02_jcurve_bypass.png"),
    Path("assets/carousel_v2/slide_03_demo_to_workflow_loop.png"),
    Path("assets/carousel_v2/slide_04_operating_principle.png"),
]

imgs = [Image.open(p).convert("RGB") for p in slides]
out = Path("assets/carousel_v2/linkedin_carousel_advanced_therapeutics_v2.pdf")
imgs[0].save(out, save_all=True, append_images=imgs[1:], resolution=150.0)
print(f"Saved {out} ({out.stat().st_size / 1024 / 1024:.2f} MB, {len(imgs)} slides)")
