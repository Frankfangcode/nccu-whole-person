"""把 src/ 裡的檔案合成一個可以直接打開的 index.html。用法：python3 build.py"""
import base64
from pathlib import Path

ROOT = Path(__file__).parent
SRC = ROOT / "src" if (ROOT / "src").exists() else ROOT
TEXT = {"@@FIGS@@": "figures.js", "@@DATA@@": "data.js", "@@SCENE@@": "scene.js", "@@QUEST@@": "quests.js",
        "@@CV@@": "resume.js", "@@ME@@": "character.js", "@@MECSS@@": "character.css", "@@PLAN@@": "plan.js", "@@PLANCSS@@": "plan.css", "@@TOUR@@": "tour.js", "@@TOURCSS@@": "tour.css", "@@AVATAR@@": "avatar.min.js"}
BINARY = {"@@FIGBIN@@": "figures.bin", "@@TOYBIN@@": "toy-parts.bin"}

page = (SRC / "template.html").read_text(encoding="utf-8")
for mark, name in TEXT.items():
    if page.count(mark) != 1:
        raise SystemExit(f"template.html 裡應該剛好有一個 {mark}")
    page = page.replace(mark, (SRC / name).read_text(encoding="utf-8"))
for mark, name in BINARY.items():
    page = page.replace(mark, base64.b64encode((SRC / name).read_bytes()).decode())
(ROOT / "index.html").write_text(page, encoding="utf-8")
print(f"index.html 已更新，{len(page.encode()) // 1024} KB")
