"""Discovery files for the public KPD website, independent of SPA rendering."""
from xml.etree.ElementTree import Element, SubElement, tostring

from flask import Response

ORIGIN = "https://kpdlabs.com"
PUBLIC_PATHS = (
    "/", "/aboutus", "/contactus", "/pricing", "/crownandbridge", "/veneer",
    "/partial", "/denture", "/removable-program", "/resources",
    "/blogs", "/blogs/blog1", "/blogs/blog2", "/blogs/blog3", "/blogs/digital-denture-records",
)


def register_public_search(app):
    @app.get("/robots.txt")
    def public_robots():
        return Response(
            f"User-agent: *\nDisallow:\nSitemap: {ORIGIN}/sitemap.xml\n",
            mimetype="text/plain",
        )

    @app.get("/sitemap.xml")
    def public_sitemap():
        root = Element("urlset", xmlns="http://www.sitemaps.org/schemas/sitemap/0.9")
        for path in PUBLIC_PATHS:
            SubElement(SubElement(root, "url"), "loc").text = ORIGIN + path
        return Response(tostring(root, encoding="utf-8", xml_declaration=True),
                        mimetype="application/xml")
