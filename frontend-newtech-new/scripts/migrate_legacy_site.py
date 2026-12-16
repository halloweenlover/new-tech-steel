"""Build the public WordPress migration from the SQL export and server ZIP."""
import html
import json
import re
import shutil
import subprocess
import sys
import tempfile
import zipfile
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path, PurePosixPath
from urllib.parse import quote, unquote, urlsplit
from xml.sax.saxutils import escape

FRONTEND = Path(__file__).resolve().parents[1]
ROOT = FRONTEND.parent
SITE = "https://newtechsteels.com"
HOSTS = {"newtechsteels.com", "www.newtechsteels.com", "newtechsteels.in", "www.newtechsteels.in"}
MEDIA = ("/wp-content/uploads/", "/assets/", "/images/")
EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp", ".avif", ".gif", ".bmp", ".ico", ".pdf", ".mp4", ".webm", ".mp3", ".webp"}
TAGS = set("h1 h2 h3 h4 h5 h6 p br hr div span strong b em i u s small sub sup mark blockquote cite pre code ul ol li dl dt dd a img picture source figure figcaption table thead tbody tfoot tr th td caption colgroup col details summary video audio".split())
VOID = set("br hr img source col".split())
BLOCKED = set("script style iframe object embed form button noscript".split())
ATTRS = set("href src srcset alt title width height colspan rowspan scope start id poster controls type".split())
PUBLIC_TYPES = {"post", "page", "product", "testimonial", "cpt_layouts"}
CACHE = "wp-content/cache/airlift/newtechsteels.com/"
PRODUCT_ALIASES = {
    "/product/silos-storage-tank/": "/product/silos-storage-tank-manufacturer/",
    "/product/liquid-storage-tanks/": "/product/liquid-storage-tanks-manufacturer/",
}
# Older paths still linked by the archived articles or tracked by WordPress.
LINKED_ALIASES = {
    "/zinc-aluminum-tank-manufacturer/": "/product/zinc-aluminum-tank-manufacturing-company/",
    "/etp-stp-storage-tanks-in-delhi/": "/product/etp-stp-storage-tanks-in-delhi/",
    "/one-stop-shop-for-corrugated-prefabricated-and-galvanized-steel-water-tanks/": "/product/corrugated-prefabricated-galvanised-steel-tank/",
    "/product/one-stop-shop-for-corrugated-prefabricated-and-galvanized-steel-water-tanks/": "/product/corrugated-prefabricated-galvanised-steel-tank/",
    "/fire-fighting-steel-storage-tank/": "/new/industrial-fire-water-tank/",
    "/product/fire-fighting-steel-storage-tank/": "/new/industrial-fire-water-tank/",
    "/industrial-ro-or-dm-water-storage-tanks/": "/new/dm-water-tank/",
    "/product/industrial-ro-or-dm-water-storage-tanks/": "/new/dm-water-tank/",
    "/new/zinc-aluminium-water-tank-manufacture/": "/new/zinc-aluminium-water-tank-manufacturer/",
    "/product/commercial-water-storage-tanks-in-delhi/": "/product/commercial-water-storage-tanks-in-india/",
    "/product/customized-water-storage-tanks-in-delhi/": "/product/customized-water-storage-tanks-in-india/",
    "/product/steel-tank-manufacturers/": "/new/water-tank-manufacturers/",
    "/new/over-head-water-tank/": "/new/overhead-water-tank/",
}


def value(*values):
    return next((item for item in values if item and item != "NULL"), "")


def location(url):
    return urlsplit(html.unescape(url)).path or "/"


class Content(HTMLParser):
    def __init__(self, localize):
        super().__init__(convert_charrefs=True)
        self.localize = localize
        self.output = []
        self.blocked = []

    def handle_starttag(self, tag, attrs):
        if tag in BLOCKED:
            self.blocked.append(tag)
        if self.blocked or tag not in TAGS:
            return
        attributes = []
        for key, val in attrs:
            if key not in ATTRS or val is None:
                continue
            if key in {"src", "poster", "href"}:
                val = self.localize(val)
                if not val:
                    continue
            if key == "srcset":
                candidates = []
                for candidate in val.split(","):
                    parts = candidate.strip().split(maxsplit=1)
                    if parts and (url := self.localize(parts[0])):
                        candidates.append(" ".join([url, *parts[1:]]))
                val = ", ".join(candidates)
                if not val:
                    continue
            attributes.append(f' {key}="{html.escape(val, quote=True)}"')
        self.output.append(f"<{tag}{''.join(attributes)}>")

    def handle_endtag(self, tag):
        if self.blocked:
            if tag == self.blocked[-1]:
                self.blocked.pop()
        elif tag in TAGS and tag not in VOID:
            self.output.append(f"</{tag}>")

    def handle_data(self, data):
        if not self.blocked:
            self.output.append(html.escape(data, quote=False))


def widgets(nodes):
    for node in nodes:
        if "widgetType" in node:
            yield node["widgetType"], node.get("settings", {})
        yield from widgets(node.get("elements", []))


def media_fields(data):
    if isinstance(data, dict):
        if isinstance(data.get("url"), str):
            yield data["url"]
        for val in data.values():
            yield from media_fields(val)
    elif isinstance(data, list):
        for item in data:
            yield from media_fields(item)


def main():
    dump = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT.parent / "u698971952_gry3T.sql"
    archive = Path(sys.argv[2]) if len(sys.argv) > 2 else ROOT.parent / "_public_html.zip"
    with tempfile.TemporaryDirectory() as temp:
        snapshot = Path(temp) / "snapshot.json"
        subprocess.run([sys.executable, FRONTEND / "scripts/extract_wordpress_sql.py", dump, snapshot], check=True)
        source = json.loads(snapshot.read_text(encoding="utf-8"))

    with zipfile.ZipFile(archive) as backup:
        assets = {}
        missing_assets = set()
        cached = {}
        unresolved = set()
        for name in backup.namelist():
            if not name.startswith(CACHE) or not name.endswith("index-https.html"):
                continue
            path = "/" + name[len(CACHE):-len("index-https.html")]
            raw = backup.read(name).decode("utf-8", errors="replace")
            if not re.search(r'<body\b', raw, re.I):
                continue
            schemas = []
            for match in re.finditer(r'<script\b[^>]*type=["\']application/ld\+json["\'][^>]*>(.*?)</script>', raw, re.I | re.S):
                try:
                    schemas.append(json.loads(match[1]))
                except ValueError:
                    continue
            cached[path] = {"schema": schemas, "html": raw}

        def localize(url):
            url = html.unescape(url).strip()
            if url.startswith("//") and ("/" + url.lstrip("/")) in LINKED_ALIASES:
                url = "/" + url.lstrip("/")
            try:
                parts = urlsplit(url)
            except ValueError:
                return ""
            if parts.scheme.lower() not in {"", "http", "https", "mailto", "tel"}:
                return ""
            if not parts.netloc and not parts.path.startswith("/"):
                return url
            if parts.netloc and parts.hostname not in HOSTS:
                return url
            path = unquote(parts.path or "/")
            if path.startswith(MEDIA):
                member = path.lstrip("/")
                archived = member
                if member.startswith("wp-content/uploads/") and member not in backup.NameToInfo:
                    archived = member.replace("wp-content/uploads/", "wp-content/updraft/uploads-old/", 1)
                if archived in backup.NameToInfo and PurePosixPath(member).suffix.lower() in EXTENSIONS:
                    assets[member] = archived
                    return quote(path, safe="/")
                if not (FRONTEND / "public" / member).is_file():
                    missing_assets.add(path)
                    return url if parts.netloc else SITE + url
            return parts._replace(scheme="", netloc="").geturl() or "/"

        def clean(markup):
            parser = Content(localize)
            parser.feed(markup)
            parser.close()
            return "".join(parser.output).strip()

        attachments = {item["id"]: item for item in source["attachments"]}
        alt_by_url = {location(item["url"]): item["alt"] for item in attachments.values() if item["url"]}
        records = []
        for entry in source["records"]:
            kind = entry["type"]
            if kind not in PUBLIC_TYPES:
                continue
            meta, seo = entry["meta"], entry["seo"]
            url = location(entry["url"])
            if kind == "product" and url == "/":
                url = f'/product/{entry["slug"]}/'
            aliases = []
            if url in PRODUCT_ALIASES:
                aliases.append(url)
                url = PRODUCT_ALIASES[url]
            aliases.extend(path for path, target in LINKED_ALIASES.items() if target == url)
            for old_slug in entry.get("oldSlugs", []):
                old_path = url.rsplit("/", 2)[0] + "/" + old_slug + "/"
                if old_path != url and old_path not in aliases:
                    aliases.append(old_path)
            title = html.unescape(entry["title"])
            try:
                elements = json.loads(value(meta.get("_elementor_data")) or "[]")
            except ValueError:
                elements = []
            element_widgets = list(widgets(elements)) if isinstance(elements, list) else []
            content = clean(entry["content"])
            category = kind == "product" or entry["parent"] in {"26946", "28224"} or entry["slug"] == "fusion-bond-epoxy-tank"
            gallery = {}
            if kind == "page" or category:
                for widget, settings in element_widgets:
                    for image in media_fields(settings):
                        if PurePosixPath(location(image)).suffix.lower() in EXTENSIONS - {".pdf", ".mp4", ".webm", ".mp3"}:
                            gallery[localize(image)] = alt_by_url.get(location(image), "")
            for identifier in value(meta.get("_product_image_gallery")).split(","):
                item = attachments.get(identifier)
                if item:
                    gallery[localize(item["url"])] = item["alt"]
            if not content and element_widgets:
                fallback = []
                for widget, settings in element_widgets:
                    if widget == "heading" and settings.get("title"):
                        tag = settings.get("header_size", "h2")
                        tag = tag if tag in {"h1", "h2", "h3", "h4", "h5", "h6"} else "h2"
                        fallback.append(f'<{tag}>{settings["title"]}</{tag}>')
                    elif widget == "text-editor":
                        fallback.append(settings.get("editor", ""))
                content = clean("".join(fallback))
            image = localize(value(entry["featuredImage"], seo.get("open_graph_image"), next(iter(gallery), "")))
            if category or entry["slug"] in {"gallery", "project", "product"}:
                for gallery_image, alt in gallery.items():
                    if gallery_image and gallery_image != image and html.escape(gallery_image, quote=True) not in content:
                        content += f'<figure><img src="{html.escape(gallery_image, quote=True)}" alt="{html.escape(alt, quote=True)}"></figure>'
            canonical = value(seo.get("canonical"), meta.get("_yoast_wpseo_canonical"), meta.get("rank_math_canonical_url")) or SITE + url
            seo_title = html.unescape(value(seo.get("title"), meta.get("_yoast_wpseo_title"), meta.get("rank_math_title"), title))
            summary = html.unescape(value(seo.get("description"), meta.get("_yoast_wpseo_metadesc"), meta.get("rank_math_description"), entry["excerpt"]))
            schemas = next((cached[p]["schema"] for p in [url, *aliases] if p in cached), [])
            records.append({
                "id": entry["id"], "type": kind, "slug": entry["slug"], "title": title,
                "url": url, "aliases": aliases, "content": content, "date": entry["date"],
                "modified": entry["modified"], "excerpt": clean(entry["excerpt"]),
                "image": image, "imageAlt": entry["featuredImageAlt"] or alt_by_url.get(location(image), ""),
                "product": category, "terms": entry["terms"], "seoTitle": seo_title,
                "seoDescription": summary, "canonical": canonical, "schema": schemas,
                "ogTitle": value(seo.get("open_graph_title"), meta.get("rank_math_facebook_title"), seo_title),
                "ogDescription": value(seo.get("open_graph_description"), meta.get("rank_math_facebook_description"), summary),
                "ogImage": localize(value(seo.get("open_graph_image"), meta.get("rank_math_facebook_image"), image)),
                "twitterTitle": value(seo.get("twitter_title")),
                "twitterDescription": value(seo.get("twitter_description")),
                "twitterImage": localize(value(seo.get("twitter_image"))),
                "noindex": value(seo.get("is_robots_noindex")) == "1",
            })

        for member in backup.namelist():
            if member.startswith(("assets/", "images/")) and PurePosixPath(member).suffix.lower() in EXTENSIONS:
                localize("/" + member)
        for member in sorted(assets):
            target = FRONTEND / "public" / member
            if not target.resolve().is_relative_to((FRONTEND / "public").resolve()):
                raise ValueError(f"Invalid media path: {member}")
            if not target.exists():
                target.parent.mkdir(parents=True, exist_ok=True)
                with backup.open(assets[member]) as original, target.open("xb") as copy:
                    shutil.copyfileobj(original, copy)

        sitemap = backup.read("sitemap.html").decode("utf-8")
        sitemap_paths = sorted({location(url) for url in re.findall(r'href="(https?://newtechsteels\.com[^"]*)"', sitemap)})
        archive_paths = {}
        bases = {"category": "category", "post_tag": "tag", "product_cat": "product-category", "product_tag": "product-tag"}
        taxonomy_by_term = {(term["taxonomy"], term["termId"]): term for term in source["taxonomies"]}
        for term in source["taxonomies"]:
            taxonomy = term["taxonomy"]
            base = bases.get(taxonomy)
            if not base:
                continue
            hierarchy = [term["slug"]]
            parent = taxonomy_by_term.get((taxonomy, term["parent"]))
            while parent and parent["slug"] not in hierarchy:
                hierarchy.insert(0, parent["slug"])
                parent = taxonomy_by_term.get((taxonomy, parent["parent"]))
            path = f'/{base}/{"/".join(hierarchy)}/'
            archive = {**term, "url": path}
            archive_paths[path] = archive
            archive_paths.setdefault(f'/{base}/{term["slug"]}/', archive)
        paths = {path for record in records for path in [record["url"], *record["aliases"]]} | archive_paths.keys()
        unresolved.update(set(sitemap_paths) - paths)
        print("Public records:", dict(Counter(item["type"] for item in records)))
        print("Sitemap paths:", len(sitemap_paths), "unmapped:", sorted(unresolved))
        print("Referenced local media:", len(assets), "missing:", sorted(missing_assets))
        print("Cached paths outside inventory:", sorted(cached.keys() - paths))
        public = {"records": records, "archives": archive_paths, "sitemap": sitemap_paths}
        def save_json(name, data):
            target = FRONTEND / "data" / name
            serialized = json.dumps(data, ensure_ascii=False, separators=(",", ":"))
            if not target.exists() or target.read_text(encoding="utf-8") != serialized:
                target.write_text(serialized, encoding="utf-8")

        save_json("legacyPublic.json", public)
        cards = sorted(records, key=lambda record: record["date"], reverse=True)
        pages = {record["url"] for record in records if record["type"] == "page"}
        save_json("legacyCards.json", {
            "blogs": [{
                "_id": record["id"], "slug": record["slug"],
                "url": f'/blogs-{record["slug"]}/' if record["url"] in pages else record["url"],
                "title": record["title"], "image": record["image"], "imageAlt": record["imageAlt"],
                "customDate": record["date"], "createdAt": record["date"],
                "category": next((term["name"] for term in record["terms"] if term["taxonomy"] == "category"), ""),
                "metaDescription": record["seoDescription"] or html.unescape(re.sub(r"<[^>]*>", " ", record["excerpt"])),
                "description": html.unescape(re.sub(r"<[^>]*>", " ", record["content"]))[:320],
            } for record in cards if record["type"] == "post"],
            "products": [{
                "_id": record["id"], "name": record["title"], "slug": record["slug"],
                "url": record["url"], "image": record["image"], "imageAlt": record["imageAlt"],
                "summary": record["seoDescription"],
            } for record in records if record["type"] == "page" and (record["product"] or record["url"] == "/project/")],
            "blogCategories": [{"url": path, "name": term["name"]} for path, term in archive_paths.items()
                               if term["taxonomy"] == "category" and path == term["url"]],
        })
        indexable = {record["url"] for record in records
                     if not record["noindex"] and record["canonical"] == SITE + record["url"]}
        indexable.update(path for path in sitemap_paths if path in archive_paths)
        xml = ('<?xml version="1.0" encoding="UTF-8"?>\n'
               '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
               + "".join(f"  <url><loc>{escape(SITE + path)}</loc></url>\n" for path in sorted(indexable))
               + "</urlset>\n")
        for name in ("sitemap.xml", "wp-sitemap.xml"):
            target = FRONTEND / "public" / name
            if not target.exists() or target.read_text(encoding="utf-8") != xml:
                target.write_text(xml, encoding="utf-8")

        for name in ("feed.rss", "llms.txt"):
            target = FRONTEND / "public" / name
            if name in backup.NameToInfo:
                archived = backup.read(name)
                if not target.exists() or target.read_bytes() != archived:
                    target.write_bytes(archived)
        html_sitemap = FRONTEND / "public/sitemap.html"
        if html_sitemap.exists():
            titles = {record["url"]: record["title"] for record in records}
            titles.update((path, term["name"]) for path, term in archive_paths.items())
            titles["/"] = "Home"
            links = "\n".join(f'        <li><a href="{html.escape(path, quote=True)}">{html.escape(titles.get(path, path))}</a></li>'
                              for path in sitemap_paths)
            current = html_sitemap.read_text(encoding="utf-8")
            updated = re.sub(r"<ul>.*?</ul>", lambda _: "<ul>\n" + links + "\n      </ul>", current, count=1, flags=re.S)
            if current != updated:
                html_sitemap.write_text(updated, encoding="utf-8")


if __name__ == "__main__":
    main()
