#!/usr/bin/env python3
"""Guardián de las reglas: ningún reel se renderiza sin pasar este filtro.

Pasar el filtro NO autoriza publicar: la luz verde final es el voto de Miguel.
Uso: guardian.py  (revisa reels.json; sale con error si algún reel no pasa)

El filtro revisa el guion. No escucha el audio ni confirma que la fuente siga vigente.
"""
import json, re, sys
from pathlib import Path

# Cifras selladas por reel. Una cifra que no esté aquí bloquea el video.
CIFRAS = {
    "01-pension": {"6,400"},
    "02-uma-2026": {"2026", "117.31", "3,566.22", "42,794.64", "1,173.10", "10"},
    "03-refrendo": {"31", "30", "809", "2025", "4"},
    "05-tope-codi": {"8,000"},
    "06-ley-codi": set(),
    "07-poblacion-nayarit": {
        "7,683", "11,536", "12,230", "13,719", "15,393", "19,321", "24,096", "24,911",
        "29,299", "30,064", "33,567", "37,135", "37,232", "41,518", "47,550", "65,229",
        "77,436", "93,981", "187,632", "425,924", "1,235,456", "2020"},
}
DOMINIOS_OFICIALES = ("hacienda.minayarit.gob.mx/", "tramites.nayarit.gob.mx/")
PROHIBIDO = {
    "carnada de interacción (Facebook la castiga)":
        r"\b(comenta|comparte esto|comp[aá]rtelo|etiqueta a|dale (like|me gusta)|like si)\b",
    "pide datos personales":
        r"\b(env[ií]a|manda|escribe|comp[aá]rte|deja|dime)\w*\b[^.]{0,30}\b(NSS|CURP|contraseña|NIP|n[uú]mero de tarjeta)\b",
    "se presenta como gobierno":
        r"\b(somos el gobierno|p[aá]gina oficial del gobierno|el gobierno te informa)\b",
    "promesa absoluta":
        r"\b(garantizado|100% seguro|sin ning[uú]n riesgo)\b",
}
MESES = "enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre"
TITULO_BASE = "¿Estás pasando por esto?"

def textos(reel):
    """Todo lo que se ve o se oye (la línea de fuente incluida)."""
    out = [reel.get("pregunta", ""), reel.get("advertencia", ""), reel.get("fuente", "")]
    for seg in [reel.get("gancho"), *reel.get("pasos", []), reel.get("cierre"), reel.get("enlace")]:
        if seg:
            out += [seg.get("titulo", ""), seg.get("voz", ""), *seg.get("pantalla", [])]
    return " ".join(out)

def titulo(reel):
    g = reel.get("gancho")
    return g.get("titulo", TITULO_BASE) if g else None

def revisar(reel, lote):
    """Devuelve la lista de faltas; vacía = pasa."""
    rid, faltas = reel["id"], []
    if "bloqueado" in reel:
        return [reel["bloqueado"]]
    todo = textos(reel)
    if not reel.get("fuente"):
        faltas.append("no tiene fuente")
    if rid not in CIFRAS:
        faltas.append("no tiene cifras selladas: nadie ha revisado sus datos")
    else:
        sin_fuente = re.sub(r"Fuente.*|EV-\d+|ficha \d+", "", todo.replace(reel.get("fuente", ""), ""))
        sin_fuente = sin_fuente.replace("/vehiculo-4", "/vehiculo")
        nuevas = set(re.findall(r"\d+(?:[.,]\d+)*", sin_fuente)) - CIFRAS[rid]
        if nuevas:
            faltas.append(f"cifras sin sello: {sorted(nuevas)}")
    for nombre, patron in PROHIBIDO.items():
        if re.search(patron, todo, re.I):
            faltas.append(nombre)
    link = "".join(reel.get("enlace", {}).get("pantalla", []))
    if link and not link.startswith(DOMINIOS_OFICIALES):
        faltas.append(f"enlace fuera de dominios oficiales: {link}")
    t = titulo(reel)
    if t and [titulo(r) for r in lote if "bloqueado" not in r].count(t) > 1:
        faltas.append(f"apertura repetida en el lote: {t}")

    # reglas propias de cada guion, tomadas del encargo
    if rid == "01-pension" and re.search(rf"\b\d{{1,2}} de ({MESES})|deposita\w* el", todo, re.I):
        faltas.append("afirma una fecha de depósito")
    if rid == "03-refrendo" and not ("809" in reel.get("advertencia", "") and "2025" in reel.get("advertencia", "")):
        faltas.append("falta la advertencia del monto ($809, Ley de Ingresos 2025)")
    if rid == "04-nss" and "nunca pide ni guarda" not in todo:
        faltas.append("falta la línea: marIA nunca pide ni guarda el NSS")
    if rid == "06-ley-codi" and "no impone CoDi" not in todo:
        faltas.append("falta aclarar que la ley no impone CoDi")
    if rid == "07-poblacion-nayarit":
        pob = [int(m.group(1).replace(",", "")) for p in reel["pasos"] for l in p["pantalla"]
               if (m := re.search(r"(\d+,\d{3})$", l))]
        if len(pob) != 20 or pob != sorted(pob) or sum(pob) != 1235456:
            faltas.append("la tabla no son 20 municipios en orden que sumen 1,235,456")
    return faltas

def main():
    lote = json.loads(Path(__file__).with_name("reels.json").read_text())
    mal = 0
    for r in lote:
        f = revisar(r, lote)
        mal += bool(f) and "bloqueado" not in r
        print(f"{r['id']:24} {'PASA' if not f else 'NO PASA: ' + '; '.join(f)}")
    sys.exit(1 if mal else 0)

if __name__ == "__main__":
    main()
