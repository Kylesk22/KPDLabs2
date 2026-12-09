"""Discovery files for the public KPD website, independent of SPA rendering."""
from xml.etree.ElementTree import Element, SubElement, tostring

from flask import Response, redirect

ORIGIN = "https://kpdlabs.com"
PUBLIC_PATHS = (
    "/", "/aboutus", "/contactus", "/pricing", "/crownandbridge", "/veneer",
    "/partial", "/denture", "/removable-program", "/resources",
    "/blogs", "/blogs/blog1", "/blogs/blog3", "/blogs/digital-denture-records",
)


def register_public_search(app):
    @app.get("/contact", strict_slashes=False)
    def legacy_public_contact():
        return redirect("/contactus", code=301)

    @app.get("/blogs/blog2", strict_slashes=False)
    def retired_zirconia_article():
        return Response(
            '<!doctype html><html lang="en"><meta charset="utf-8">'
            '<title>Article retired | KPD Labs</title>'
            '<h1>This article has been retired.</h1>'
            '<p><a href="/blogs">Return to the KPD blog</a></p></html>',
            status=410, mimetype="text/html",
        )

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
