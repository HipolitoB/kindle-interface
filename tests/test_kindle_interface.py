from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parent.parent


class TestKindleInterface(unittest.TestCase):
    def test_required_assets_and_eink_controls(self) -> None:
        html = (ROOT / "index.html").read_text(encoding="utf-8")
        css = (ROOT / "styles.css").read_text(encoding="utf-8")
        js = (ROOT / "reader.js").read_text(encoding="utf-8")
        for needle in ('id="book-select"', 'id="font-inc"', 'id="bookmark-btn"', 'id="prev-btn"', 'id="next-btn"'):
            self.assertIn(needle, html)
        self.assertIn("--paper: #f3efe6", css)
        self.assertIn("ArrowRight", js)
        self.assertIn("bookmarks", js)


if __name__ == "__main__":
    unittest.main()
