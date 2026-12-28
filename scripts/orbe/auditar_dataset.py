#!/usr/bin/env python3
"""Audita el dataset del Rating ORBE (solo lectura; no incluye datos).

Uso: python3 -I auditar_dataset.py combinado.json [rezago-<estado>.json ...]
"""
import collections
import json
import sys

G = {"PORTAL CAÍDO O SIN SITIO": 50, "SIN CATÁLOGO": 45,
     "CATÁLOGO DESACTUALIZADO": 35, "SOLO TRANSACCIONAL": 25, "AL DÍA": 5}
CAMPOS = ["calificacion", "clase_rezago", "clave_inegi", "fecha_evidencia",
          "fuente_url", "url_catalogo", "ruta_contacto_ventanilla",
          "lugar_ranking_nacional"]


def cargar(ruta):
    with open(ruta, encoding="utf-8") as f:
        return json.load(f)


def nombre(r):
    return r.get("nombre") or r.get("municipio")


def auditar_combinado(d):
    cal, pv = d["calificados"], d["por_verificar"]
    print(f"calificados={len(cal)} por_verificar={len(pv)}")
    print("por clase:", dict(collections.Counter(r["clase_rezago"] for r in cal)))
    print("por estado:", dict(collections.Counter(r["estado"] for r in cal)))
    print("por verificar:", dict(collections.Counter(r["estado"] for r in pv)))
    for r in cal:
        c = r["componentes"]
        if sum(c.values()) != r["calificacion"] or G[r["clase_rezago"]] != c["G"]:
            print("  FÓRMULA no cuadra:", r["estado"], nombre(r), c, r["calificacion"])
    lugares = sorted(r["lugar_ranking_nacional"] for r in cal)
    if lugares != list(range(1, len(cal) + 1)):
        print("  RANKING con huecos o repetidos")
    claves = collections.Counter((r["estado"], nombre(r)) for r in cal + pv)
    print("  repetidos:", [k for k, v in claves.items() if v > 1])
    print("url_catalogo:", sum(bool(r.get("url_catalogo")) for r in cal))
    print("ruta de contacto 'por verificar':",
          sum(str(r.get("ruta_contacto_ventanilla", "")).lower().startswith("por verificar")
              for r in cal))
    print("sin clave_inegi:", sum(not r.get("clave_inegi") for r in cal))


def auditar_estado(ruta, d):
    x = cargar(ruta)
    filas = []
    for k in ("municipios", "clasificados", "por_verificar"):
        if isinstance(x.get(k), list):
            filas += [r for r in x[k] if isinstance(r, dict)]
        if k == "municipios" and filas:
            break
    estado = x.get("estado") or next((r["estado"] for r in filas if r.get("estado")), None)
    todos = d["calificados"] + d["por_verificar"]
    idx = {(r["estado"], nombre(r)): r for r in todos}
    difs = collections.defaultdict(list)
    vistos = set()
    for r in filas:
        est = r.get("estado") or estado or ("Nayarit" if "nayarit" in ruta else None)
        estado = estado or est
        vistos.add(nombre(r))
        m = idx.get((est, nombre(r)))
        if m is None:
            difs["ausente en combinado"].append((nombre(r), None, None))
            continue
        if "clasificacion_rezago" in r:
            r = dict(r, clase_rezago=r["clasificacion_rezago"])
        for c in CAMPOS:
            if c in r and str(r[c]).lower() != str(m.get(c)).lower():
                difs[c].append((nombre(r), r[c], m.get(c)))
    for r in todos:
        if r["estado"] == estado and nombre(r) not in vistos and r.get("tipo") != "estatal":
            difs["ausente en archivo estatal"].append((nombre(r), None, None))
    print(f"\n== {ruta}: {len(filas)} registros")
    if "avance" in x:
        print("  avance:", x["avance"], "| lista 'pendientes':", x.get("pendientes"))
    for c, v in difs.items():
        print(f"  {c}: {len(v)} diferencias")
        for n, a, b in v:
            print(f"    {n}: estado={str(a)[:80]!r} combinado={str(b)[:80]!r}")


if __name__ == "__main__":
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    comb = cargar(sys.argv[1])
    auditar_combinado(comb)
    for ruta in sys.argv[2:]:
        auditar_estado(ruta, comb)
