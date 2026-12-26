#!/usr/bin/env python3
"""Plantilla de reel de marIA (1080x1920): pregunta, pasos, advertencia, voz y subtítulos.

Voz: una sola toma por reel en <audio>/<id>.mp3 y los tiempos de cambio de imagen
en <audio>/<id>.cortes.json. Si falta alguno, ese reel NO se renderiza: no hay voz sustituta.

  render.py --textos                 lista el texto exacto de cada segmento de voz
  render.py --maqueta DIR            imágenes fijas para revisar diseño (sin voz)
  render.py --audio DIR --salida DIR videos + tiempos.json
"""
import argparse, json, subprocess, tempfile, time
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
from guardian import revisar

W, H, FPS = 1080, 1920, 30
VELOCIDAD = 0.9  # "velocidad 90": el modelo de voz no la trae, se aplica aquí
BG, PANEL, TEXT, MUTED = "#04101b", "#081725", "#f3f8fb", "#a3b8c4"
CYAN, WARN = "#59efe0", "#ffc700"
FONTS = "/usr/share/fonts/truetype/dejavu/DejaVuSans{}.ttf"

def font(size, bold=True):
    return ImageFont.truetype(FONTS.format("-Bold" if bold else ""), size)

def wrap(d, text, f, width):
    lines, cur = [], ""
    for word in text.split():
        probe = f"{cur} {word}".strip()
        if cur and d.textlength(probe, font=f) > width:
            lines.append(cur); cur = word
        else:
            cur = probe
    return lines + [cur]

def block(d, texts, box, size, color, gap=24):
    """Centra los textos en la caja, reduciendo la letra hasta que quepan."""
    x0, y0, x1, y1 = box
    while True:
        f = font(size)
        groups = [wrap(d, t, f, x1 - x0) for t in texts]
        lh = int(size * 1.25)
        total = sum(len(g) for g in groups) * lh + gap * (len(groups) - 1)
        widest = max(d.textlength(l, font=f) for g in groups for l in g)
        if (total <= y1 - y0 and widest <= x1 - x0) or size <= 30:
            break
        size -= 2
    y = y0 + (y1 - y0 - total) / 2
    for g in groups:
        for line in g:
            d.text(((x0 + x1) / 2, y), line, font=f, fill=color, anchor="ma")
            y += lh
        y += gap

def emblema(d, cx=W / 2, cy=128, r=72):
    """Ancla visual de marIA: aro cian, inicial y punto ámbar, siempre igual."""
    f = font(76)
    ancho = 2 * r + 28 + d.textlength("marIA", font=f)
    x = cx - ancho / 2
    d.ellipse((x, cy - r, x + 2 * r, cy + r), fill=PANEL, outline=CYAN, width=10)
    d.text((x + r, cy - 4), "m", font=font(92), fill=TEXT, anchor="mm")
    d.ellipse((x + 2 * r - 34, cy - r + 2, x + 2 * r + 4, cy - r + 40), fill=WARN, outline=BG, width=6)
    d.text((x + 2 * r + 28, cy), "marIA", font=f, fill=CYAN, anchor="lm")

def segmentos(reel):
    segs = [{"tipo": "pregunta", "pantalla": [], "voz": reel["pregunta"]}]
    if reel.get("gancho"):  # apertura: "¿Estás pasando por esto?" + la situación
        segs.insert(0, dict(reel["gancho"], tipo="gancho"))
    segs += [dict(p, tipo="paso") for p in reel["pasos"]]
    if reel.get("advertencia"):
        segs.append({"tipo": "advertencia", "pantalla": [reel["advertencia"]], "voz": reel["advertencia"]})
    if reel.get("enlace"):  # cierre: dónde pagar
        segs.append(dict(reel["enlace"], tipo="enlace"))
    elif reel.get("cierre"):  # cierre sin enlace
        segs.append(dict(reel["cierre"], tipo="cierre"))
    return segs

def subtitulos(voz, n=60):
    out, cur = [], ""
    for word in voz.split():
        if cur and len(cur) + len(word) + 1 > n:
            out.append(cur); cur = word
        else:
            cur = f"{cur} {word}".strip()
    return out + [cur]

def cuadro(reel, seg, sub):
    im = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(im)
    emblema(d)
    if seg["tipo"] == "gancho":
        block(d, [seg.get("titulo", "¿Estás pasando por esto?")], (80, 260, W - 80, 640), 96, CYAN)
        block(d, seg["pantalla"], (90, 680, W - 90, 1320), 72, TEXT)
    elif seg["tipo"] == "pregunta":
        block(d, [reel["pregunta"]], (80, 320, W - 80, 1320), 104, TEXT)
    else:
        block(d, [reel["pregunta"]], (80, 240, W - 80, 540), 60, MUTED)
        warn = seg["tipo"] == "advertencia"
        d.rounded_rectangle((60, 580, W - 60, 1340), 40, fill=PANEL,
                            outline=WARN if warn else CYAN, width=6)
        if seg["tipo"] == "cierre":
            block(d, ["Pregúntale a marIA"], (110, 620, W - 110, 1300), 110, WARN)
        elif seg["tipo"] == "enlace":
            d.text((W / 2, 640), "Paga aquí (oficial)", font=font(58), fill=CYAN, anchor="ma")
            block(d, seg["pantalla"], (100, 750, W - 100, 1090), 58, TEXT)
            block(d, ["Pregúntale a marIA"], (100, 1140, W - 100, 1310), 66, WARN)
        elif warn:
            d.text((W / 2, 630), "ADVERTENCIA", font=font(58), fill=WARN, anchor="ma")
            block(d, seg["pantalla"], (110, 730, W - 110, 1300), 66, TEXT)
        else:
            block(d, seg["pantalla"], (110, 620, W - 110, 1300), 104, TEXT)
    # margen inferior libre: ahí van los botones y el texto de Facebook
    block(d, [sub], (80, 1370, W - 80, 1560), 46, TEXT)
    block(d, ["Fuente: " + reel["fuente"]], (80, 1580, W - 80, 1680), 32, MUTED)
    return im

def duracion(path):
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries",
        "format=duration", "-of", "csv=p=0", str(path)]))

def ffmpeg(*args):
    subprocess.run(["ffmpeg", "-y", "-v", "error", *map(str, args)], check=True)

def render(reel, audio, salida):
    """Una sola toma de voz por reel: el audio nunca se corta, solo cambia la imagen."""
    segs = segmentos(reel)
    voz, marcas = audio / f"{reel['id']}.mp3", audio / f"{reel['id']}.cortes.json"
    faltan = [p.name for p in (voz, marcas) if not p.is_file()]
    if faltan:
        raise FileNotFoundError(f"voz no disponible, faltan {faltan}")
    # cortes: segundo de la toma original en que empieza la primera palabra de cada segmento
    cortes = json.loads(marcas.read_text())
    if len(cortes) != len(segs):
        raise ValueError(f"{reel['id']}: {len(cortes)} cortes para {len(segs)} segmentos")
    t0 = time.monotonic()
    fin = duracion(voz) / VELOCIDAD + 0.5
    ini = [0] + [c / VELOCIDAD - 0.08 for c in cortes[1:]] + [fin]
    with tempfile.TemporaryDirectory() as tmp:
        tmp, lista = Path(tmp), []
        for i, seg in enumerate(segs):
            dur = ini[i + 1] - ini[i]
            subs = subtitulos(seg["voz"])
            total = sum(map(len, subs))
            for j, sub in enumerate(subs):
                png = tmp / f"{i:02d}_{j:02d}.png"
                cuadro(reel, seg, sub).save(png)
                lista.append(f"file '{png}'\nduration {dur * len(sub) / total:.3f}\n")
        lista.append(f"file '{png}'\n")
        txt = tmp / "cuadros.txt"; txt.write_text("".join(lista))
        out = salida / f"{reel['id']}.mp4"
        ffmpeg("-f", "concat", "-safe", "0", "-i", txt, "-i", voz,
               "-vf", f"fps={FPS},tpad=stop_mode=clone:stop_duration=2,format=yuv420p",
               "-af", f"atempo={VELOCIDAD},apad", "-t", f"{fin:.3f}",
               "-c:v", "libx264", "-profile:v", "main", "-level", "4.0", "-g", FPS * 2,
               "-c:a", "aac", "-b:a", "128k", "-ar", "48000", "-ac", "2",
               "-movflags", "+faststart", out)
    return out, time.monotonic() - t0

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--guiones", default=Path(__file__).with_name("reels.json"), type=Path)
    ap.add_argument("--textos", action="store_true")
    ap.add_argument("--maqueta", type=Path)
    ap.add_argument("--audio", type=Path)
    ap.add_argument("--salida", type=Path)
    a = ap.parse_args()
    reels = json.loads(a.guiones.read_text())
    if a.textos:
        for r in reels:
            if "bloqueado" not in r:
                for i, s in enumerate(segmentos(r)):
                    print(f"{r['id']}/{i:02d}\t{s['voz']}")
        return
    if a.maqueta:
        a.maqueta.mkdir(parents=True, exist_ok=True)
        for r in reels:
            if "bloqueado" not in r:
                for i, s in enumerate(segmentos(r)):
                    cuadro(r, s, subtitulos(s["voz"])[0]).save(a.maqueta / f"{r['id']}_{i:02d}.png")
        return
    if not (a.audio and a.salida):
        ap.error("se requieren --audio y --salida")
    a.salida.mkdir(parents=True, exist_ok=True)
    informe, t0 = {}, time.monotonic()
    for r in reels:
        if "bloqueado" in r:
            informe[r["id"]] = {"bloqueado": r["bloqueado"]}; continue
        faltas = revisar(r, reels)
        if faltas:  # sin pasar el guardián no hay video
            informe[r["id"]] = {"bloqueado": "guardián: " + "; ".join(faltas)}; continue
        try:
            out, seg = render(r, a.audio, a.salida)
            informe[r["id"]] = {"archivo": str(out), "segundos_render": round(seg, 1)}
        except FileNotFoundError as e:
            informe[r["id"]] = {"bloqueado": str(e)}
    res = {"reels": informe, "segundos_lote": round(time.monotonic() - t0, 1)}
    (a.salida / "tiempos.json").write_text(json.dumps(res, ensure_ascii=False, indent=1))
    print(json.dumps(res, ensure_ascii=False, indent=1))

if __name__ == "__main__":
    main()
