from pathlib import Path
import shutil

FOLDER = Path("reality-check")
FILES = ["index.html", "style.css", "simulate.js", "app.js", "README.md"]

FOLDER.mkdir(exist_ok=True)

for name in FILES:
    source, target = Path(name), FOLDER / name
    if target.exists():
        print("Kept     ", target)
    elif source.exists():
        shutil.move(str(source), str(target))
        print("Moved    ", target)
    else:
        target.touch()
        print("Created  ", target)