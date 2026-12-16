"""Copy original public media from the extracted site and prepare existing UI content."""
import html
import json
import re
import shutil
from pathlib import Path

FRONTEND = Path(__file__).resolve().parents[1]
SOURCE = FRONTEND.parent / "newtechol-backup"
UPLOADS = Path("wp-content/uploads")
PUBLIC = FRONTEND / "public"
SUPPORTED = {".png", ".jpeg", ".jpg", ".webp", ".gif", ".avif", ".mp4", ".webm", ".pdf"}

def paragraphs(markup):
    return [html.unescape(re.sub(r"<[^>]+>", "", text)).strip()
            for text in re.findall(r"<p(?:\s[^>]*)?>(.*?)</p>", markup, re.S)
            if re.sub(r"<[^>]+>", "", text).strip()]

def main():
    count = 0
    for source in (SOURCE / UPLOADS).glob("20*/**/*"):
        if (source.suffix.lower() not in SUPPORTED or not source.is_file()
                or re.search(r"-\d+x\d+\.|\.bv\.|\.(?:jpg|jpeg|png)\.webp$", source.name, re.I)):
            continue
        target = PUBLIC / source.relative_to(SOURCE)
        if not target.exists() or target.stat().st_size != source.stat().st_size:
            target.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(source, target)
            count += 1
    records = json.loads((FRONTEND / "data/legacyPublic.json").read_text(encoding="utf-8"))["records"]
    pages = {x["url"]: x for x in records}
    about = pages["/about-us/"]["content"]
    intro, rest = about.split("<h2>Founder</h2>", 1)
    founder, rest = rest.split("<h2>Director</h2>", 1)
    director, technology = rest.split("<h3>Our Technology</h3>", 1)
    technology, values = technology.split("<h2>Vision, Mission and Values</h2>", 1)
    home = pages["/"]["content"]
    logos = list(dict.fromkeys(re.findall(r'<img\b[^>]*\bsrc="([^"]*(?:brand-logo-|client_2-|Moral-Overseas)[^"]*)"', home)))
    logos = list(dict.fromkeys(logos + re.findall(r'<img\b[^>]*\bsrc="([^"]+)"', values)))
    contacts = paragraphs(pages["/contact-us/"]["content"])
    slots = {
        "logo": "/wp-content/uploads/2023/03/new_tech_steels_light_logo.png",
        "colorLogo": "/wp-content/uploads/2025/03/cropped-New-techlogo.png",
        "aboutImage": pages["/about-us/"]["image"],
        "intro": paragraphs(intro), "founder": paragraphs(founder), "director": paragraphs(director),
        "linkedIntro": next(text for text in re.findall(r"<p>(.*?)</p>", intro, re.S) if "<a " in text),
        "linkedFounder": next(text for text in re.findall(r"<p>(.*?)</p>", founder, re.S) if "<a " in text),
        "technology": [text.replace("\u00e2\u201c\u2021", "\u24c7").replace("\u00c2", "") for text in paragraphs(technology)],
        "values": [html.unescape(re.sub(r"<[^>]+>", "", text)).replace("\ufffd", "\u2019")
                   for text in re.findall(r"<li>(.*?)</li>", values, re.S)],
        "factoryImage": "/wp-content/uploads/2024/02/DPS-Tank.jpg",
        "additionalVideo": "/wp-content/uploads/2025/10/WhatsApp-Video-2025-10-11-at-3.36.17-PM.mp4",
        "contactIntro": contacts[0],
        "founderImage": "/wp-content/uploads/2025/07/AT.webp",
        "directorImage": "/wp-content/uploads/2025/07/PK.webp",
        "desktopVideo": "/wp-content/uploads/2025/05/newtech-video.mp4",
        "mobileVideo": "/wp-content/uploads/2025/10/new-tech-25-9-25-1.mp4",
        "contactVideo": "/wp-content/uploads/2024/01/NEW-TECH-STEELS.mp4",
        "partners": logos,
    }
    for path in [slots[k] for k in ("logo", "colorLogo", "aboutImage", "founderImage", "directorImage",
                                   "desktopVideo", "mobileVideo", "contactVideo", "factoryImage", "additionalVideo")] + logos:
        if not (PUBLIC / path.lstrip("/")).is_file():
            raise FileNotFoundError(path)
    (FRONTEND / "data/legacyCompany.json").write_text(
        json.dumps(slots, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Copied {count} original public media files, prepared {len(logos)} partner logos.")

if __name__ == "__main__":
    main()
