"""Offline checks for public crawl files; no app services or customer data."""
import sys
import unittest
from pathlib import Path
from xml.etree import ElementTree

from flask import Flask

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "src"))
from api.public_search import register_public_search


class PublicSearchTests(unittest.TestCase):
    def setUp(self):
        app = Flask(__name__)
        app.add_url_rule("/<path:path>", "spa", lambda path: "<title>KPD Labs</title>")
        register_public_search(app)
        self.client = app.test_client()

    def test_sitemap_is_real_xml_and_uses_canonical_public_pages(self):
        response = self.client.get("/sitemap.xml")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.mimetype, "application/xml")
        ns = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}
        urls = [x.text for x in ElementTree.fromstring(response.data).findall("s:url/s:loc", ns)]
        self.assertIn("https://kpdlabs.com/denture", urls)
        self.assertIn("https://kpdlabs.com/blogs/blog3", urls)
        self.assertNotIn("https://kpdlabs.com/blogs/blog2", urls)
        self.assertEqual(len(urls), len(set(urls)))
        self.assertTrue(all(u.startswith("https://kpdlabs.com/") for u in urls))
        self.assertFalse(any(p in u for u in urls for p in ("/admin", "/account", "/api", "/login", "/signup")))
        routes = (ROOT / "src/front/js/layout.js").read_text(encoding="utf-8")
        import re
        for url in urls:
            self.assertRegex(routes, r'path\s*=\s*"' + re.escape(url.removeprefix("https://kpdlabs.com")) + '"')

    def test_legacy_contact_redirects_to_canonical_page(self):
        for path in ("/contact", "/contact/"):
            response = self.client.get(path)
            self.assertEqual(response.status_code, 301)
            self.assertEqual(response.headers["Location"], "/contactus")
        self.assertEqual(self.client.get("/contactus").status_code, 200)

    def test_retired_article_returns_gone(self):
        for path in ("/blogs/blog2", "/blogs/blog2/"):
            response = self.client.get(path)
            self.assertEqual(response.status_code, 410)
            self.assertIn('href="/blogs"', response.get_data(as_text=True))

    def test_robots_points_to_public_sitemap(self):
        response = self.client.get("/robots.txt")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.mimetype, "text/plain")
        self.assertIn("Sitemap: https://kpdlabs.com/sitemap.xml", response.get_data(as_text=True))
        self.assertNotIn("Disallow: /", response.get_data(as_text=True))


if __name__ == "__main__":
    unittest.main()
