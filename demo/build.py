"""Inline CSS, JS, fonts and client logos into one self-contained demo file."""
import base64, json, pathlib, sys
ROOT = pathlib.Path(__file__).parent
LIBS = pathlib.Path(sys.argv[1])  # folder holding node_modules with gsap, lenis, @fontsource
CONTENT = ROOT.parent / "content"
nm = LIBS / "node_modules"
b64 = lambda p: base64.b64encode(p.read_bytes()).decode()
fonts = [("Fraunces", "fraunces", w, st) for w, st in [(400, "italic"), (600, "normal"), (700, "normal"), (800, "normal")]]
fonts += [("Inter", "inter", w, "normal") for w in (400, 500, 600, 700)] + [("Arvo", "arvo", 700, "normal")]
css_fonts = "".join(
    f'@font-face{{font-family:"{fam}";font-weight:{w};font-style:{st};font-display:swap;'
    f'src:url(data:font/woff2;base64,{b64(nm/"@fontsource"/d/"files"/f"{d}-latin-{w}-{st}.woff2")}) format("woff2")}}'
    for fam, d, w, st in fonts)
clients = json.loads((CONTENT / "clients.json").read_text())["clients"]
logos = {}
for c in clients:
    if c.get("logo"):
        p = CONTENT / c["logo"]
        mime = "image/svg+xml" if p.suffix == ".svg" else "image/png"
        logos[c["logo"]] = f"data:{mime};base64,{b64(p)}"
src = ROOT / "src"
html = (src / "index.html").read_text()
for key, val in {
    "/*FONTS*/": css_fonts, "/*CSS*/": (src / "styles.css").read_text(),
    "/*GSAP*/": (nm / "gsap/dist/gsap.min.js").read_text(), "/*ST*/": (nm / "gsap/dist/ScrollTrigger.min.js").read_text(),
    "/*LENIS*/": (nm / "lenis/dist/lenis.min.js").read_text(),
    "/*CLIENTS*/": json.dumps(clients), "/*LOGOS*/": json.dumps(logos), "/*APP*/": (src / "app.js").read_text(),
}.items():
    html = html.replace(key, val.replace("</script", "<\\/script"))
out = ROOT / "sisdial-demo.html"
out.write_text(html)
print(out, f"{out.stat().st_size/1024:.0f} KB")
