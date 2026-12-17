"""Regenerate the bundled WOFF2 subsets from the two Google Fonts TTFs."""
from pathlib import Path
from sys import argv

from fontTools import subset

game = Path(__file__).resolve().parents[1]
fonts = game / "src/fonts"
fonts.mkdir(exist_ok=True)
_, japanese, numbers = argv
sources = [game / "index.html", *game.glob("src/*.js")]
letters = set("".join(src.read_text(encoding="utf8") for src in sources))
ascii_text = "".join(map(chr, range(32, 127)))
for source, name, chars in [
    (japanese, "noto-sans-jp", ascii_text + "".join(sorted(letters))),
    (numbers, "rajdhani-bold", ascii_text),
]:
    subset.main([
        source, "--text=" + chars, "--flavor=woff2", "--name-IDs=*",
        "--output-file=" + str(fonts / (name + ".woff2")),
    ])
