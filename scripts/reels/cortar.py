#!/usr/bin/env python3
"""Parte la narración completa de un reel en los segmentos que pide render.py.

  cortar.py narracion.mp3 salida/<id> 2.10 6.45 ...   (segundos donde cambia el segmento)

Aplica la velocidad estándar de marIA (90) sin cambiar el tono.
"""
import subprocess, sys
from pathlib import Path

src, out, cortes = sys.argv[1], Path(sys.argv[2]), [float(x) for x in sys.argv[3:]]
out.mkdir(parents=True, exist_ok=True)
marcas = [0.0, *cortes, None]
for i, (a, b) in enumerate(zip(marcas, marcas[1:])):
    tramo = ["-ss", str(a)] + (["-to", str(b)] if b else [])
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", src, *tramo,
                    "-af", "atempo=0.9", "-q:a", "2", str(out / f"{i:02d}.mp3")], check=True)
