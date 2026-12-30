"""把 src/ 裡的檔案合成一個可以直接打開的 index.html。用法：python3 build.py"""
from pathlib import Path

ROOT = Path(__file__).parent
SRC = ROOT / "src"
PARTS = {
    "@@FIGS@@": "figures.js",
    "@@DATA@@": "data.js",
    "@@SCENE@@": "scene.js",
    "@@QUEST@@": "quests.js",
    "@@CV@@": "resume.js",
}

page = (SRC / "template.html").read_text(encoding="utf-8")
for mark, name in PARTS.items():
    if page.count(mark) != 1:
        raise SystemExit(f"template.html 裡應該剛好有一個 {mark}")
    page = page.replace(mark, (SRC / name).read_text(encoding="utf-8"))
(ROOT / "index.html").write_text(page, encoding="utf-8")
print(f"index.html 已更新，{len(page.encode()) // 1024} KB")
