#!/usr/bin/env python3
"""Image inventory for the repository (facts only; judgments live in the audit note).

  python3 scripts/image-inventory.py            print a summary
  python3 scripts/image-inventory.py --write    write docs/torenthia/image-inventory.json
                                                and docs/torenthia/IMAGE-INVENTORY.md

For every tracked image file: format, pixel size, bytes, content hash, duplicate group,
card derivative, where it is deployed (from the flagged builds in .cache/sites, when
present), which rendered pages reference it, and how many source files outside docs/
mention it. Build first with `npm run check:sites` so the deployment columns are filled.

Reference matching is by file name against the rendered output, so a name built at run
time (for example a flag chosen by State key) shows up as deployed but with no page
reference; the note column says so.
"""
import hashlib, json, os, re, subprocess, sys
from collections import defaultdict
from PIL import Image

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
os.chdir(ROOT)
EXT = (".png", ".jpg", ".jpeg", ".webp", ".gif", ".svg", ".ico", ".avif")
SITES = ("framework", "torenthia")
TEXT_EXT = (".html", ".css", ".js", ".mjs", ".json", ".webmanifest", ".xml", ".txt", ".svg")
SRC_EXT = (".html", ".njk", ".liquid", ".md", ".js", ".mjs", ".cjs", ".json", ".css", ".yml", ".yaml", ".py")


# Files that carry the small four-point "sparkle" mark of a Gemini-made image in the lower-right
# corner. Found by template matching and confirmed by eye on 2026-11-29 (see the audit note);
# every other raster image was checked the same way and shows none. Update by hand after a clean-up.
# Cleaned 2026-12-01 (PR #458): Corwin-Hale, Dessa-Orin, Maren-Sollis, Petra-Vend, Yelka-Sarn.
SPARKLE_MARK = {
    "images/federated-republic-parchment.png", "images/Federated-Republic-Parchment-card.webp",
    "images/seal-watermark.png",
}


def tracked():
    out = subprocess.run(["git", "ls-files"], capture_output=True, text=True, check=True).stdout.splitlines()
    return out


def public_path(p):
    """images/x.png -> x.png; images/flags/x.svg -> flags/x.svg; other folders keep their path."""
    return p[len("images/"):] if p.startswith("images/") else p


def dims(path):
    if path.lower().endswith(".svg"):
        s = open(path, "r", errors="ignore").read(4000)
        m = re.search(r'viewBox="[\d.\-]+[ ,]+[\d.\-]+[ ,]+([\d.]+)[ ,]+([\d.]+)"', s)
        if m:
            return int(float(m.group(1))), int(float(m.group(2)))
        w = re.search(r'\bwidth="([\d.]+)', s); h = re.search(r'\bheight="([\d.]+)', s)
        return (int(float(w.group(1))), int(float(h.group(1)))) if w and h else (None, None)
    try:
        with Image.open(path) as im:
            return im.size
    except Exception:
        return (None, None)


def read_text_files(base):
    out = {}
    for d, _, fs in os.walk(base):
        for f in fs:
            if f.lower().endswith(TEXT_EXT):
                p = os.path.join(d, f)
                try:
                    out[os.path.relpath(p, base)] = open(p, "r", errors="ignore").read()
                except Exception:
                    pass
    return out


def main():
    files = tracked()
    images = [f for f in files if f.lower().endswith(EXT) and not f.startswith(("node_modules/", "_site/", ".cache/"))]
    outputs = {}
    for s in SITES:
        base = os.path.join(".cache/sites", s)
        if os.path.isdir(base):
            outputs[s] = (set(os.path.relpath(os.path.join(d, f), base) for d, _, fs in os.walk(base) for f in fs),
                          read_text_files(base))
    src = {f: None for f in files if f.lower().endswith(SRC_EXT) and not f.startswith(("docs/", "node_modules/", "_site/", ".cache/", "pdf/"))
           and os.path.getsize(f) < 3_000_000}
    for f in list(src):
        try:
            src[f] = open(f, "r", errors="ignore").read()
        except Exception:
            del src[f]

    rows, by_hash = [], defaultdict(list)
    for p in images:
        data = open(p, "rb").read()
        h = hashlib.sha256(data).hexdigest()[:12]
        by_hash[h].append(p)
        w, hgt = dims(p)
        rows.append({"path": p, "format": p.rsplit(".", 1)[-1].lower(), "width": w, "height": hgt,
                     "bytes": len(data), "sha": h})
    names_lower = defaultdict(list)
    for r in rows:
        names_lower[os.path.basename(r["path"]).lower()].append(r["path"])

    for r in rows:
        p = r["path"]; base = os.path.basename(p); stem = base.rsplit(".", 1)[0]
        pub = public_path(p)
        r["publicUrl"] = "/" + pub
        r["duplicateOf"] = [q for q in by_hash[r["sha"]] if q != p]
        r["caseCollision"] = [q for q in names_lower[base.lower()] if q != p]
        card = f"{os.path.dirname(p)}/{stem}-card.webp".lstrip("/")
        r["cardDerivative"] = card if card in {x["path"] for x in rows} and not stem.endswith("-card") else None
        r["sparkleMark"] = p in SPARKLE_MARK
        face = f"{os.path.dirname(p)}/{stem}-face.webp".lstrip("/")
        r["faceDerivative"] = face if face in {x["path"] for x in rows} and not stem.endswith(("-card", "-face")) else None
        suffix = next((s for s in ("-card", "-face") if stem.endswith(s)), None)
        r["isDerivative"] = bool(suffix)
        r["master"] = None
        if suffix:
            m = [x["path"] for x in rows if x["path"].rsplit(".", 1)[0] == p.rsplit(suffix + ".", 1)[0] and x["path"] != p and not x["path"].endswith(("-card.webp", "-face.webp"))]
            r["master"] = m[0] if m else None
        pat = re.compile(r"(?<![\w.\-])" + re.escape(base) + r"(?![\w\-])", re.I)
        dep, pages = {}, {}
        for s, (out_files, texts) in outputs.items():
            dep[s] = pub in out_files
            hits = sorted(k for k, t in texts.items() if k != pub and pat.search(t))
            pages[s] = {"count": len(hits), "examples": hits[:3]}
        r["deployed"] = dep
        r["renderedRefs"] = pages
        r["sourceRefs"] = sorted(k for k, t in src.items() if t and pat.search(t))[:6]
    return rows


def summary(rows):
    n = len(rows)
    fmt = defaultdict(int)
    for r in rows: fmt[r["format"]] += 1
    tot = sum(r["bytes"] for r in rows)
    return n, dict(fmt), tot


def md(rows):
    n, fmt, tot = summary(rows)
    have_build = any(r["deployed"] for r in rows)
    L = ["# Image inventory", "",
         "Generated by `python3 scripts/image-inventory.py --write`. Facts only: judgments are in `IMAGE-INVENTORY-AUDIT-20261129.md`.", "",
         f"**{n} tracked image files** ({', '.join(f'{v} {k}' for k, v in sorted(fmt.items()))}), {tot/1048576:.1f} MiB.", ""]
    if not have_build:
        L += ["No flagged build was present, so the deployment columns are empty.", ""]
    L += ["Columns: size in pixels; MiB; **Dep** is where the file is deployed (F framework site, T Torenthia site, from the flagged builds in `.cache/sites`); **Pages** counts rendered pages or scripts that name the file on each site; **Src** counts source files outside `docs/` that name it; **Notes** lists duplicates, derivatives and case collisions.", "",
         "| File | Pixels | MiB | Dep | Pages F/T | Src | Notes |", "| --- | --- | --- | --- | --- | --- | --- |"]
    for r in sorted(rows, key=lambda r: r["path"].lower()):
        d = "".join(s[0].upper() for s in SITES if r["deployed"].get(s)) or "-"
        pg = "/".join(str(r["renderedRefs"].get(s, {}).get("count", "")) for s in SITES)
        notes = []
        if r["duplicateOf"]: notes.append("same bytes as " + ", ".join(f"`{q}`" for q in r["duplicateOf"]))
        if r["caseCollision"]: notes.append("name differs only in case from " + ", ".join(f"`{q}`" for q in r["caseCollision"]))
        if r["sparkleMark"]: notes.append("**sparkle mark**")
        if r["cardDerivative"]: notes.append("has `-card.webp`")
        if r.get("faceDerivative"): notes.append("has `-face.webp` (Who's Who portrait)")
        if r["isDerivative"]: notes.append("derivative of " + (f"`{r['master']}`" if r["master"] else "(no master found)"))
        px = f"{r['width']}x{r['height']}" if r["width"] else "?"
        L.append(f"| `{r['path']}` | {px} | {r['bytes']/1048576:.2f} | {d} | {pg} | {len(r['sourceRefs'])} | {'; '.join(notes)} |")
    return "\n".join(L) + "\n"


if __name__ == "__main__":
    rows = main()
    if "--write" in sys.argv:
        json.dump(rows, open("docs/torenthia/image-inventory.json", "w"), indent=1, sort_keys=True)
        open("docs/torenthia/IMAGE-INVENTORY.md", "w").write(md(rows))
        n, fmt, tot = summary(rows)
        print(f"wrote {n} images, {tot/1048576:.1f} MiB")
    else:
        n, fmt, tot = summary(rows)
        print(n, fmt, f"{tot/1048576:.1f} MiB")
