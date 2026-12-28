# Makes small Newsreader files for the site from the @fontsource-variable/newsreader files in node_modules.
#
# The site sets Newsreader at weight 400 only (headings, plus one italic line on the home page), and at
# weight 500 only for the name in the header and footer. So the weight axis is pinned and the optical-size
# axis is kept: the text looks the same, but the files are much smaller. src/fonts.css loads them.
# The name "Grześkowiak" needs the letter "ś", which sits in the latin-ext file, so the Polish letters get
# a small file of their own instead of the whole latin-ext file.
#
# Usage: pip install fonttools brotli, then: python scripts/subset-fonts.py
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "node_modules/@fontsource-variable/newsreader/files"
OUT = ROOT / "src/fonts"

# ASCII, the no-break space and the punctuation the site uses (– — ‘ ’ “ ” · • … © ×), plus Ó and ó, the Danish letters, é and „.
TEXT = [0x20 + i for i in range(0x5F)] + [0xA0, 0xA9, 0xB7, 0xC5, 0xC6, 0xD3, 0xD7, 0xD8, 0xE5, 0xE6, 0xE9, 0xF3, 0xF8, 0x2013, 0x2014, 0x2018, 0x2019, 0x201C, 0x201D, 0x201E, 0x2022, 0x2026]
POLISH = [ord(c) for c in "ĄąĆćĘęŁłŃńŚśŹźŻż"]
BRAND = "Tomasz Grześkowiak"


def make(name, source, out, axes, unicodes=None, text=None):
    font = instancer.instantiateVariableFont(TTFont(SRC / f"newsreader-{source}.woff2"), axes)
    options = subset.Options()
    options.flavor = "woff2"
    options.layout_features = ["*"]
    sub = subset.Subsetter(options)
    sub.populate(unicodes=unicodes or [], text=text or "")
    sub.subset(font)
    font.flavor = "woff2"
    font.save(OUT / out)
    print(f"{name:<14} {out:<28} {(OUT / out).stat().st_size / 1024:5.1f} KB")


OUT.mkdir(exist_ok=True)
make("roman", "latin-opsz-normal", "newsreader-400.woff2", {"wght": 400}, TEXT)
make("roman, Polish", "latin-ext-opsz-normal", "newsreader-400-pl.woff2", {"wght": 400}, POLISH)
make("italic", "latin-opsz-italic", "newsreader-400-italic.woff2", {"wght": 400}, TEXT)
# The name in the header and footer: 500 at 21 px, so both axes are pinned.
make("name", "latin-opsz-normal", "newsreader-name.woff2", {"wght": 500, "opsz": 21}, text=BRAND.replace("ś", ""))
make("name, Polish", "latin-ext-opsz-normal", "newsreader-name-pl.woff2", {"wght": 500, "opsz": 21}, text="ś")
