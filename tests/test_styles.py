"""Run with python -m unittest discover -s tests after installing Playwright Chromium."""
import json
import unittest
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
STUDIO = ROOT / "assets/templates/html-studio"


def load(name):
    return json.loads((ROOT / name).read_text(encoding="utf8"))


class Styles(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.pw = sync_playwright().start()
        cls.browser = cls.pw.chromium.launch()

    @classmethod
    def tearDownClass(cls):
        cls.browser.close()
        cls.pw.stop()

    def setUp(self):
        self.page = self.browser.new_page(viewport={"width": 390, "height": 844})
        self.page.set_default_timeout(5000)
        self.errors = []
        self.page.on("pageerror", lambda err: self.errors.append(str(err)))
        self.page.route("https://**/*", lambda r: r.abort())
        self.page.add_init_script("""{
          window.drawn = [];
          const proto = CanvasRenderingContext2D.prototype;
          const fill = proto.fillText;
          proto.fillText = function(value, ...args) {
            if (this.canvas.id === 'host-recap' || this.canvas.id === 'pg-canvas')
              window.drawn.push(value);
            return fill.call(this, value, ...args);
          };
        }""")

    def tearDown(self):
        self.page.close()
        self.assertEqual(self.errors, [])

    def studio(self, query, **art):
        m = load("examples/sample-manifest-code-lofi.json")
        m["track"]["clip_start"] = 2
        m["art_direction"].update(art)
        self.page.route("http://studio.test/**", lambda r: (
            r.fulfill(json=m) if r.request.url.endswith("song_manifest.json")
            else r.fulfill(path=STUDIO / r.request.url.split("/")[-1].split("?")[0])
            if r.request.url.split("?")[0].endswith((".html", ".css", ".js")) else r.abort()
        ))
        self.page.goto("http://studio.test/index.html?render=1&" + query)
        self.page.wait_for_function("window.__LYRIC_STUDIO__?.ready", timeout=5000)

    def seek(self, t):
        return self.page.evaluate("""t => {
          drawn.length = 0;
          __LYRIC_STUDIO__.seekTo(t);
          return document.body.className.split(' ').find(v => v.startsWith('variant-')).slice(8);
        }""", t)

    def test_story_clip_offset_duration_cap_and_seek(self):
        self.studio("variant=wrapped-story&duration=8&overlays=", sequence=["vscode-cinema"])
        for t, vid in [(2, "orbit"), (4, "tempo"), (6, "echo"), (10, "triptych"), (3, "orbit")]:
            self.assertEqual(self.seek(t), "wrapped-" + vid)
            drawn = self.page.evaluate("drawn")
            self.assertTrue(drawn)
            for label in ["LYTUNE  /  RECAP", "ON REPEAT", "Midnight Compile", "LOFI SYNTAX", "LO"]:
                self.assertNotIn(label, drawn)

    def test_manifest_and_brand_switch(self):
        self.studio("", sequence=["wrapped-orbit", "vscode-cinema"], overlays=["watermark", "labels"])
        self.assertEqual(self.seek(3), "wrapped-orbit")
        self.assertIn("ON REPEAT", self.page.evaluate("drawn"))
        self.assertIn("LYTUNE  /  RECAP", self.page.evaluate("drawn"))
        self.assertEqual(self.seek(10), "vscode-cinema")
        self.assertIn("Lytune Studio", self.page.locator("#vsc-window-title").inner_text())
        self.assertEqual(self.page.locator(".variant-host").count(), 2)

    def test_all_scene_hosts(self):
        variants = load("assets/variants.json")
        ids = [v for v in variants if v != "wrapped-story"]
        self.studio("duration=14", sequence=ids)
        for i, vid in enumerate(ids):
            with self.subTest(vid=vid):
                self.assertEqual(self.seek(2 + (i + 0.5) * 14 / len(ids)), vid)
                visible = self.page.locator(".variant-host:visible")
                self.assertEqual(visible.count(), 1)
                self.assertEqual(visible.evaluate("e => getComputedStyle(e).opacity"), "1")
                self.assertEqual(visible.get_attribute("id") == "host-recap", vid in variants["wrapped-story"]["sequence"])
                self.assertNotIn("lytune", visible.inner_text().lower())

    def test_playground_catalog(self):
        self.page.goto((ROOT / "docs/index.html").as_uri())
        self.page.wait_for_load_state("networkidle")
        ids = self.page.evaluate("""() => {
          const picker = document.querySelector('#pg-variant-select');
          return Array.from(picker.options, option => {
            picker.value = option.value;
            picker.dispatchEvent(new Event('change'));
            return option.value;
          });
        }""")
        self.assertEqual(set(ids), set(load("assets/variants.json")))
        self.assertNotIn("lytune", self.page.evaluate("drawn.join(' ').toLowerCase()"))

    def test_offline_demo_export(self):
        p = self.page
        p.goto((ROOT / "docs/index.html").as_uri())
        p.wait_for_function("document.querySelector('#pg-photo-name').textContent === 'Night Train'")
        self.assertEqual(p.inner_text("#pg-title"), "Triptych")
        with p.expect_download() as result:
            p.click("#pg-export-png")
        with result.value.path().open("rb") as png:
            self.assertEqual(png.read(8), b"\x89PNG\r\n\x1a\n")
        p.click("#pg-play-btn")
        p.wait_for_function("Number(document.querySelector('#pg-scrubber').value) > 7.3")
        p.click("#pg-play-btn")
        p.click("#pg-photo-clear")
        self.assertEqual(p.inner_text("#pg-photo-name"), "No cover")

    def test_style_search_and_guide(self):
        p = self.page
        p.goto((ROOT / "docs/index.html").as_uri())
        p.wait_for_load_state("networkidle")
        p.select_option("#category", "Editors")
        p.fill("#variant-search", "kursor cinema")
        p.click('[data-variant="vscode-cinema"]')
        self.assertEqual(p.inner_text("#pg-title"), "VS Code Cinema")
        p.click("#notes-btn")
        self.assertEqual(p.locator("#note-images img").count(), 4)
        self.assertIn("cursor", p.inner_text("#note-en"))
        self.assertIn("kursor", p.inner_text("#note-id"))
        self.assertTrue(p.locator("#note-guide").get_attribute("href").endswith("/vscode-cinema.md"))
        p.keyboard.press("Escape")
        p.fill("#variant-search", "nonexistentstyle")
        p.click("#clear-filters")
        self.assertEqual(p.locator(".variant-tile:visible").count(), len(load("assets/variants.json")))

    def test_agent_prompt(self):
        p = self.page
        p.goto((ROOT / "docs/index.html").as_uri() + "?variant=vscode-cinema&theme=vscode-dracula")
        p.wait_for_load_state("networkidle")
        p.click("#help-btn")
        prompt = p.locator("#qs-code")
        self.assertTrue(prompt.inner_text().startswith("/lytune-studio demo style=vscode-cinema theme=vscode-dracula"))
        self.assertTrue(prompt.inner_text().endswith(" preview"))
        p.select_option("#agent-app", "$")
        p.uncheck("#agent-preview")
        p.keyboard.press("Escape")
        p.click("#pg-story")
        p.select_option("#pg-aspect", "1:1")
        p.click("summary:has-text('Watermark')")
        p.click("#pg-clean")
        p.click("#help-btn")
        self.assertTrue(prompt.inner_text().startswith("$lytune-studio demo mix=wrapped-orbit,wrapped-tempo,wrapped-echo,wrapped-triptych"))
        self.assertIn("aspect=1:1 clean", prompt.inner_text())
        self.assertNotIn("preview", prompt.inner_text())
        p.click('[data-tab="cli"]')
        self.assertTrue(p.locator("#agent-options").is_hidden())
        p.click('[data-tab="skill"]')
        self.assertTrue(prompt.inner_text().startswith("$lytune-studio"))
        self.assertTrue(p.locator("#agent-guide").get_attribute("href").endswith("COMMANDS.md"))

    def test_prompt_while_cover_loads(self):
        p = self.page
        p.add_init_script("""{
            const OriginalImage = window.Image;
            window.Image = class extends OriginalImage {
                set src(value) {
                    if (value.startsWith('data:image/jpeg')) {
                        window.finishCover = () => { super.src = value; };
                    } else super.src = value;
                }
            };
        }""")
        p.goto((ROOT / "docs/index.html").as_uri())
        p.wait_for_function("typeof window.finishCover === 'function'")
        p.click("#help-btn")
        self.assertNotIn("photo=none", p.inner_text("#qs-code"))
        p.keyboard.press("Escape")
        p.evaluate("window.finishCover()")
        p.click("#pg-photo-clear")
        p.click("#help-btn")
        self.assertIn("photo=none", p.inner_text("#qs-code"))

    def test_playground(self):
        p = self.page
        p.goto((ROOT / "docs/index.html").as_uri() + "?variant=wrapped-story&theme=wrapped-acid-lime")
        p.wait_for_load_state("networkidle")
        self.assertIn("4 scenes", p.inner_text("#pg-timing"))
        self.assertNotIn("LYTUNE  /  RECAP", p.evaluate("drawn"))
        p.click("#pg-story")
        p.click("#pg-add-scene")
        p.locator("#pg-scenes select").last.select_option("lyrics-karaoke-glow")
        p.click("summary:has-text('Render with the CLI')")
        self.assertIn("lyrics-karaoke-glow", p.inner_text("#pg-cmd"))
        p.click('[aria-label="Remove style 5"]')
        p.click("summary:has-text('Watermark')")
        p.check('input[value="watermark"]')
        self.assertIn("LYTUNE  /  RECAP", p.evaluate("drawn"))
        p.click("#pg-clean")
        p.locator("#pg-scrubber").evaluate("s => { s.value = 1; s.dispatchEvent(new Event('input')); }")
        self.assertIn("--clean", p.inner_text("#pg-cmd"))
        self.assertLessEqual(p.evaluate("document.documentElement.scrollWidth"), 390)
        words = ["Malam", "berlalu", "perlahan", "namun", "kita", "tetap", "bernyanyi", "ma" * 70, "akhir"]
        p.click("summary:has-text('Custom Lyrics')")
        p.fill("#pg-lyrics-input", " ".join(words))
        for aspect in ["9:16", "1:1", "16:9"]:
            p.evaluate("drawn.length = 0")
            p.select_option("#pg-aspect", aspect)
            self.assertEqual("".join(p.evaluate("drawn")), "".join(words))
            self.assertFalse(p.evaluate("""() => {
              const c = document.querySelector('#pg-canvas');
              const ctx = c.getContext('2d');
              const fit = LytuneRecap.fitWords(ctx, drawn, 300, 140, 52, 'Arial');
              return fit.lines.some(row => row.width > 300) || fit.lines.length * fit.leading > 140;
            }"""))
