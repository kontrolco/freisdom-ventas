#!/usr/bin/env python3
"""Modelo del contador para FREISDOM (NIIF para pymes).

Solo biblioteca estándar. Lee founder/numbers.json (CFO v2) y arma:
- 36 meses (año 1 = CFO; años 2 y 3 = SUPUESTO del contador).
- Estado de resultados, situación financiera y flujo de efectivo (indirecto).
- VPN, TIR, ROI, payback, punto de equilibrio y sensibilidades.

Uso: python3 founder/contador/modelo.py
Escribe founder/contador/resultados.json y founder/contador/resultados.md.
"""
import json
import os

AQUI = os.path.dirname(os.path.abspath(__file__))
NUMEROS = os.path.join(AQUI, "..", "numbers.json")

with open(NUMEROS, encoding="utf-8") as f:
    N = json.load(f)

# ---------------------------------------------------------------- insumos
PRECIO = N["price"]                                  # 600.000
VAR = {v["label"]: v["cost"] for v in N["variable"]}
NUBE_CLIENTE = 40000
SOPORTE = 100000
COMISION = 60000
RECAUDO_TASA = 0.03                                  # 18.000 / 600.000
assert abs(sum(VAR.values()) - (NUBE_CLIENTE + SOPORTE + COMISION + PRECIO * RECAUDO_TASA)) < 1

FUNDADOR = 4980600
CONTADOR_EXT = 800000
NUBE_BASE = 500000
LICENCIAS = 200000
CANAL = 500000
WEBINARS = 100000                                    # 4 al año (corregido)
CASOS = 125000                                       # 1,5 M una vez, repartido en el año 1
EJECUTIVO = 3060085                                  # tesis 9.2, SUPUESTO desde el mes 13
FIJO_CFO = sum(v["cost"] for v in N["fixed_monthly"])
assert FIJO_CFO == 10205600

PORTATIL = 3500000                                   # Sección 17
CONSTITUCION = 1500000                               # Sección 18 -> gasto
MARCA = 1500000                                      # Sección 18 -> gasto (por verificar)
DATOS = 1500000                                      # Sección 18 -> gasto
RESERVA = 4500000                                    # efectivo restringido, no gasto
STARTUP_CFO = sum(v["cost"] for v in N["startup"])
assert STARTUP_CFO == PORTATIL + CONSTITUCION + MARCA + DATOS + RESERVA == 12500000

VIDA_PORTATIL_MESES = 36                             # SUPUESTO: 3 años, línea recta
SMMLV_2026 = 1750905
SUBVENCION = 42 * SMMLV_2026                         # 73.538.010
TASA_RENTA = 0.35                                    # por verificar
TASAS = [0.15, 0.25]
HORAS_ARRANQUE = 20                                  # tesis 10.2
TARIFA_HORA = 50000                                  # ESTIMADO del CFO

RAMPA_Y1 = N["ramp_per_day"]                         # clientes activos meses 1-12
assert len(RAMPA_Y1) == 12


def clientes(n_meses=36, netos=2):
    c = list(RAMPA_Y1)
    while len(c) < n_meses:
        c.append(c[-1] + netos)
    return c


def correr(arranque=1000000, subvencion=True, mes_subvencion=4,
           dev_4m_hasta=6, comision_solo_primer_anio=False,
           costo_carga=0, precio=PRECIO):
    act = clientes()
    nuevos = [act[0]] + [act[i] - act[i - 1] for i in range(1, 36)]
    # cohortes para la comisión solo del primer año
    m = []
    for i in range(36):
        mes = i + 1
        a, n = act[i], nuevos[i]
        if comision_solo_primer_anio:
            en_primer_anio = sum(nuevos[max(0, i - 11):i + 1])
        else:
            en_primer_anio = a
        ing_sus = a * precio
        ing_arr = n * arranque
        costo_serv = a * (NUBE_CLIENTE + SOPORTE) + NUBE_BASE + n * costo_carga
        comision = en_primer_anio * COMISION * precio / PRECIO
        recaudo = RECAUDO_TASA * (ing_sus + ing_arr)
        dev = 4000000 if mes <= dev_4m_hasta else 2000000
        casos = CASOS if mes <= 12 else 0
        ejecutivo = EJECUTIVO if mes >= 13 else 0
        startup_gasto = (CONSTITUCION + MARCA + DATOS) if mes == 1 else 0
        dep = PORTATIL / VIDA_PORTATIL_MESES
        gasto_ventas = comision + recaudo + CANAL + WEBINARS + casos + ejecutivo
        gasto_admin = FUNDADOR + CONTADOR_EXT + LICENCIAS + startup_gasto + dep
        gasto_desarrollo = dev
        ebit = ing_sus + ing_arr - costo_serv - gasto_ventas - gasto_admin - gasto_desarrollo
        # flujo operativo antes de impuestos (sin depreciación, sin gastos de arranque)
        flujo_op = ebit + dep + startup_gasto
        m.append(dict(mes=mes, activos=a, nuevos=n, ing_sus=ing_sus, ing_arr=ing_arr,
                      costo_serv=costo_serv, comision=comision, recaudo=recaudo,
                      canal=CANAL, webinars=WEBINARS, casos=casos, ejecutivo=ejecutivo,
                      fundador=FUNDADOR, contador=CONTADOR_EXT, licencias=LICENCIAS,
                      startup_gasto=startup_gasto, dep=dep, dev=dev,
                      gasto_ventas=gasto_ventas, gasto_admin=gasto_admin,
                      ebit=ebit, flujo_op=flujo_op))

    # impuesto anual con compensación de pérdidas (subvención fuera de la base: por verificar)
    anios = []
    perdida_acum = 0.0
    for y in range(3):
        mm = m[12 * y:12 * y + 12]
        s = lambda k: sum(x[k] for x in mm)
        ebit = s("ebit")
        base = ebit
        if base < 0:
            perdida_acum += -base
            renta_liq = 0.0
        else:
            comp = min(base, perdida_acum)
            perdida_acum -= comp
            renta_liq = base - comp
        imp = renta_liq * TASA_RENTA
        anios.append(dict(
            anio=y + 1, clientes_cierre=mm[-1]["activos"], nuevos=s("nuevos"),
            ing_sus=s("ing_sus"), ing_arr=s("ing_arr"), costo_serv=s("costo_serv"),
            comision=s("comision"), recaudo=s("recaudo"), canal=s("canal"),
            webinars=s("webinars"), casos=s("casos"), ejecutivo=s("ejecutivo"),
            fundador=s("fundador"), contador=s("contador"), licencias=s("licencias"),
            startup_gasto=s("startup_gasto"), dep=s("dep"), dev=s("dev"),
            gasto_ventas=s("gasto_ventas"), gasto_admin=s("gasto_admin"),
            ebit=ebit, impuesto=imp, perdida_por_compensar=perdida_acum,
            flujo_op=s("flujo_op")))
    for a in anios:
        a["ingresos"] = a["ing_sus"] + a["ing_arr"]
        a["utilidad_bruta"] = a["ingresos"] - a["costo_serv"]
        a["utilidad_neta"] = a["ebit"] - a["impuesto"]

    # caja mensual: impuesto del año y se paga en el mes 4 del año y+1 (supuesto)
    caja = 0.0
    caja_serie = []
    for i, x in enumerate(m):
        mes = i + 1
        flujo = x["flujo_op"]
        if mes == 1:
            flujo -= PORTATIL + CONSTITUCION + MARCA + DATOS
        if subvencion and mes == mes_subvencion:
            flujo += SUBVENCION
        if mes in (16, 28):
            flujo -= anios[(mes - 16) // 12]["impuesto"]
        caja += flujo
        caja_serie.append(caja)
    # la reserva de 4,5 M debe estar siempre en caja (efectivo restringido)
    financiacion = max(0.0, max(RESERVA - c for c in caja_serie))
    mes_peor = caja_serie.index(min(caja_serie)) + 1

    # flujos del proyecto (sin subvención), anuales, impuesto causado
    t0 = -(PORTATIL + CONSTITUCION + MARCA + DATOS + RESERVA)
    flujos = [t0] + [a["flujo_op"] - a["impuesto"] for a in anios]
    flujos[3] += RESERVA                             # se libera la reserva al final
    flujos_sub = list(flujos)
    if subvencion:
        flujos_sub[1] += SUBVENCION

    # payback mensual del proyecto (sin subvención)
    acum = -(PORTATIL + CONSTITUCION + MARCA + DATOS)
    payback = None
    imp_mes = [anios[i // 12]["impuesto"] / 12 for i in range(36)]
    for i, x in enumerate(m):
        acum += x["flujo_op"] - imp_mes[i]
        if acum >= 0 and payback is None:
            payback = i + 1

    return dict(meses=m, anios=anios, caja=caja_serie, financiacion=financiacion,
                mes_peor_caja=mes_peor, flujos=flujos, flujos_con_subvencion=flujos_sub,
                payback_mes=payback, args=dict(arranque=arranque, subvencion=subvencion,
                mes_subvencion=mes_subvencion, dev_4m_hasta=dev_4m_hasta,
                comision_solo_primer_anio=comision_solo_primer_anio,
                costo_carga=costo_carga, precio=precio))


def vpn(r, fl):
    return sum(f / (1 + r) ** t for t, f in enumerate(fl))


def tir(fl):
    cambios = sum(1 for a, b in zip(fl, fl[1:]) if (a < 0) != (b < 0))
    if cambios == 0:
        return None, "no definida (todos los flujos tienen el mismo signo)"
    lo, hi = -0.99, 10.0
    flo, fhi = vpn(lo, fl), vpn(hi, fl)
    if flo * fhi > 0:
        return None, "no definida en el rango -99 % a 1.000 %"
    for _ in range(300):
        mid = (lo + hi) / 2
        fm = vpn(mid, fl)
        if (fm > 0) == (flo > 0):
            lo, flo = mid, fm
        else:
            hi = mid
    nota = "única" if cambios == 1 else f"{cambios} cambios de signo: puede haber más de una"
    return (lo + hi) / 2, nota


def balance(res, subvencion):
    """Situación financiera al cierre de cada año. La financiación por conseguir
    entra como aporte en el mes 1 (SUPUESTO: aporte de socios o deuda sin costo)."""
    out = []
    utilidades = 0.0
    for y, a in enumerate(res["anios"]):
        utilidades += a["utilidad_neta"]
        caja_total = res["caja"][12 * y + 11] + res["financiacion"]
        ppe = PORTATIL - a["dep"] * (y + 1)
        imp_pagar = a["impuesto"]
        sub = SUBVENCION if subvencion else 0.0
        activos = caja_total + ppe
        pasivos = imp_pagar + sub
        patrimonio = res["financiacion"] + utilidades
        out.append(dict(anio=y + 1, efectivo_disponible=caja_total - RESERVA,
                        efectivo_restringido=RESERVA, ppe_neto=ppe, activos=activos,
                        impuesto_por_pagar=imp_pagar, subvencion_por_condonar=sub,
                        pasivos=pasivos, aportes=res["financiacion"],
                        resultados_acumulados=utilidades, patrimonio=patrimonio,
                        cuadra=abs(activos - pasivos - patrimonio) < 1))
    return out


def flujo_indirecto(res, subvencion):
    out = []
    imp_pagar_prev = 0.0
    for y, a in enumerate(res["anios"]):
        d_imp = a["impuesto"] - imp_pagar_prev
        imp_pagar_prev = a["impuesto"]
        operacion = a["utilidad_neta"] + a["dep"] + d_imp
        inversion = -PORTATIL if y == 0 else 0.0
        sub = SUBVENCION if (subvencion and y == 0) else 0.0
        aportes = res["financiacion"] if y == 0 else 0.0
        neto = operacion + inversion + sub + aportes
        out.append(dict(anio=y + 1, utilidad_neta=a["utilidad_neta"], depreciacion=a["dep"],
                        var_impuesto=d_imp, operacion=operacion, inversion=inversion,
                        subvencion=sub, aportes=aportes, neto=neto))
    return out


def cop(x):
    if x is None:
        return "n/d"
    s = f"{abs(x):,.0f}".replace(",", ".")
    return ("-" if x < -0.5 else "") + s


def m_(x):
    return (f"{x / 1e6:,.1f}".replace(",", "X").replace(".", ",").replace("X", ".")) + " M"


def pct(x):
    return "n/d" if x is None else f"{x * 100:.1f} %".replace(".", ",")


# ---------------------------------------------------------------- corridas
base = correr()
base_sin = correr(subvencion=False)
esc = {
    "Base: arranque 1,0 M": base,
    "Arranque 1,5 M (lista)": correr(arranque=1500000),
    "Arranque 0": correr(arranque=0),
    "Arranque 1,0 M con costo de carga 20 h x 50.000": correr(costo_carga=HORAS_ARRANQUE * TARIFA_HORA),
    "Desarrollador en 4 M hasta el mes 9": correr(dev_4m_hasta=9),
    "Comisión solo el primer año de cada cliente": correr(comision_solo_primer_anio=True),
    "Precio -10 %": correr(precio=PRECIO * 0.9),
}

L = []
p = L.append
p("# Resultados del modelo del contador (generado por modelo.py)\n")
p(f"Subvención: 42 x {cop(SMMLV_2026)} = {cop(SUBVENCION)}. Tasa de renta usada: {pct(TASA_RENTA)} (por verificar).\n")

act = clientes()
p("## Clientes activos (SUPUESTO después del mes 12)\n")
p("| Mes | 1 | 6 | 12 | 13 | 24 | 36 |\n|---|---:|---:|---:|---:|---:|---:|")
p("| Clientes | " + " | ".join(str(act[i - 1]) for i in (1, 6, 12, 13, 24, 36)) + " |\n")

def estado_resultados(res, titulo):
    p(f"## Estado de resultados: {titulo}\n")
    p("| Concepto | Año 1 | Año 2 | Año 3 |\n|---|---:|---:|---:|")
    A = res["anios"]
    filas = [("Ingresos por suscripción (Secc. 23)", "ing_sus"),
             ("Ingresos por arranque (Secc. 23)", "ing_arr"),
             ("**Ingresos totales**", "ingresos"),
             ("Costo de prestación (nube, soporte)", "costo_serv"),
             ("**Utilidad bruta**", "utilidad_bruta"),
             ("Gastos de ventas (comisión, recaudo, canal, webinars, casos, ejecutivo)", "gasto_ventas"),
             ("Gastos de administración (fundador, contador, licencias, constitución, depreciación)", "gasto_admin"),
             ("Gasto de desarrollo de software (Secc. 18)", "dev"),
             ("**Utilidad operativa**", "ebit"),
             ("Impuesto de renta (35 %, por verificar)", "impuesto"),
             ("**Utilidad neta**", "utilidad_neta")]
    for nom, k in filas:
        p(f"| {nom} | " + " | ".join(cop(a[k]) for a in A) + " |")
    p("| Margen bruto | " + " | ".join(pct(a["utilidad_bruta"] / a["ingresos"]) for a in A) + " |")
    p("| Margen operativo | " + " | ".join(pct(a["ebit"] / a["ingresos"]) for a in A) + " |")
    p("| Pérdida fiscal por compensar al cierre | " + " | ".join(cop(a["perdida_por_compensar"]) for a in A) + " |\n")

estado_resultados(base, "base (arranque 1,0 M)")

for nombre, res, sub in (("con subvención", base, True), ("sin subvención", base_sin, False)):
    p(f"## Situación financiera al cierre: {nombre}\n")
    B = balance(res, sub)
    p("| Concepto | Año 1 | Año 2 | Año 3 |\n|---|---:|---:|---:|")
    for nom, k in (("Efectivo disponible", "efectivo_disponible"), ("Efectivo restringido (reserva garantía)", "efectivo_restringido"),
                   ("PPE neta (portátil)", "ppe_neto"), ("**Total activos**", "activos"),
                   ("Impuesto por pagar", "impuesto_por_pagar"), ("Subvención por condonar (Secc. 24)", "subvencion_por_condonar"),
                   ("**Total pasivos**", "pasivos"), ("Aportes o deuda por conseguir (SUPUESTO)", "aportes"),
                   ("Resultados acumulados", "resultados_acumulados"), ("**Total patrimonio**", "patrimonio")):
        p(f"| {nom} | " + " | ".join(cop(b[k]) for b in B) + " |")
    p("| Cuadra | " + " | ".join("sí" if b["cuadra"] else "NO" for b in B) + " |\n")
    p(f"## Flujo de efectivo (indirecto): {nombre}\n")
    F = flujo_indirecto(res, sub)
    p("| Concepto | Año 1 | Año 2 | Año 3 |\n|---|---:|---:|---:|")
    for nom, k in (("Utilidad neta", "utilidad_neta"), ("+ Depreciación", "depreciacion"), ("+ Aumento impuesto por pagar", "var_impuesto"),
                   ("**Flujo de operación**", "operacion"), ("Compra de portátil (inversión)", "inversion"),
                   ("Capital semilla Fondo Emprender (aparte)", "subvencion"), ("Aportes o deuda por conseguir", "aportes"),
                   ("**Variación del efectivo**", "neto")):
        p(f"| {nom} | " + " | ".join(cop(f[k]) for f in F) + " |")
    p("")

p("## Caja: con y sin capital semilla (arranque 1,0 M)\n")
p("| Mes | Caja acumulada sin fondo | Caja acumulada con fondo (mes 4) |\n|---:|---:|---:|")
for mes in (1, 3, 4, 6, 9, 12, 15, 18, 24, 30, 36):
    p(f"| {mes} | {cop(base_sin['caja'][mes - 1])} | {cop(base['caja'][mes - 1])} |")
p(f"\n- Financiación necesaria (incluye mantener la reserva de 4,5 M): sin fondo {cop(base_sin['financiacion'])}; con fondo {cop(base['financiacion'])}.")
p(f"- Peor mes de caja: sin fondo mes {base_sin['mes_peor_caja']}; con fondo mes {base['mes_peor_caja']}.")
mins_y1 = min(base_sin["caja"][:12])
p(f"- Caja mínima del año 1 sin fondo: {cop(mins_y1)}.\n")
# mes en que se agota el fondo
agota = None
for i, c in enumerate(base["caja"]):
    if i >= 3 and c < RESERVA:
        agota = i + 1
        break
p(f"- Con el fondo en el mes 4, la caja baja de la reserva por primera vez en el mes: {agota}.\n")
# variante: fondo en el mes 1 y en el mes 7
for ms in (1, 7):
    r = correr(mes_subvencion=ms)
    p(f"- Si el fondo llega el mes {ms}: financiación adicional necesaria {cop(r['financiacion'])}.")
p("")

p("## Conciliación: utilidad operativa del año 1, CFO frente a contador\n")
y1 = base["anios"][0]
cfo_y1 = sum((a * (PRECIO - sum(VAR.values())) - FIJO_CFO) for a in RAMPA_Y1)
rec_arr = RECAUDO_TASA * y1["ing_arr"]
p("| Paso | Valor |\n|---|---:|")
p(f"| Utilidad operativa año 1 según el CFO | {cop(cfo_y1)} |")
p(f"| + Ingresos por arranque (19 clientes nuevos x 1,0 M) | {cop(y1['ing_arr'])} |")
p(f"| - Recaudo del 3 % sobre el arranque | {cop(-rec_arr)} |")
p(f"| - Constitución, marca y datos llevados a gasto (Secc. 18) | {cop(-(CONSTITUCION + MARCA + DATOS))} |")
p(f"| - Depreciación del portátil (Secc. 17, 3 años) | {cop(-y1['dep'])} |")
p(f"| = Utilidad operativa año 1 según el contador | {cop(y1['ebit'])} |")
p(f"| Control | {'cuadra' if abs(cfo_y1 + y1['ing_arr'] - rec_arr - 4500000 - y1['dep'] - y1['ebit']) < 1 else 'NO cuadra'} |\n")
p(f"- De la inversión inicial del CFO ({cop(STARTUP_CFO)}): activo PPE {cop(PORTATIL)}; gasto {cop(CONSTITUCION + MARCA + DATOS)}; efectivo restringido {cop(RESERVA)}.")
p(f"- Costo de cargar los datos de un cliente nuevo (20 h x 50.000, no está en el CFO): {cop(HORAS_ARRANQUE * TARIFA_HORA)} por cliente; {cop(HORAS_ARRANQUE * TARIFA_HORA * y1['nuevos'])} en el año 1.\n")

p("## Indicadores (base, arranque 1,0 M)\n")
contrib = PRECIO - sum(VAR.values())
fijo_y23 = FUNDADOR + 2000000 + CONTADOR_EXT + NUBE_BASE + LICENCIAS + CANAL + WEBINARS + EJECUTIVO
import math
p(f"- Aporte por cliente: {cop(contrib)} ({pct(contrib / PRECIO)}).")
p(f"- Equilibrio año 1 (fijos CFO {cop(FIJO_CFO)}): {math.ceil(FIJO_CFO / contrib)} clientes.")
p(f"- Equilibrio años 2-3 (fijos {cop(fijo_y23)} con ejecutivo): {math.ceil(fijo_y23 / contrib)} clientes.")
p(f"- Equilibrio años 2-3 si la comisión deja de pagarse tras el primer año del cliente (aporte {cop(contrib + COMISION)}): {math.ceil(fijo_y23 / (contrib + COMISION))} clientes.")
p(f"- Mes en que la utilidad operativa mensual pasa a positiva: {next((x['mes'] for x in base['meses'] if x['ebit'] > 0), 'no en 36 meses')}.")
p(f"- Flujos del proyecto sin subvención (t0..t3): {', '.join(cop(f) for f in base['flujos'])}.")
for r in TASAS:
    p(f"- VPN al {pct(r)}: sin subvención {cop(vpn(r, base['flujos']))}; con subvención {cop(vpn(r, base['flujos_con_subvencion']))}.")
t, nota = tir(base["flujos"])
p(f"- TIR sin subvención: {pct(t)} ({nota}).")
t2, nota2 = tir(base["flujos_con_subvencion"])
p(f"- TIR con subvención: {pct(t2)} ({nota2}).")
util3 = sum(a["utilidad_neta"] for a in base["anios"])
p(f"- Utilidad neta acumulada 3 años: {cop(util3)}. ROI = utilidad neta acumulada / financiación máxima sin fondo ({cop(base_sin['financiacion'])}): {pct(util3 / base_sin['financiacion'])}.")
p(f"- Payback del proyecto (sin subvención, mensual, desde la inversión inicial): mes {base['payback_mes'] or 'no en 36 meses'}.\n")

p("## Sensibilidades\n")
p("| Escenario | Utilidad neta año 1 | Utilidad neta año 3 | Financiación sin fondo | Financiación con fondo (mes 4) | VPN 15 % | VPN 25 % | TIR | Payback |\n|---|---:|---:|---:|---:|---:|---:|---:|---:|")
sens = {}
for nom, r in esc.items():
    rs = correr(**{**r["args"], "subvencion": False})
    t, nota = tir(r["flujos"])
    fila = dict(un1=r["anios"][0]["utilidad_neta"], un3=r["anios"][2]["utilidad_neta"],
                fin_sin=rs["financiacion"], fin_con=r["financiacion"],
                vpn15=vpn(0.15, r["flujos"]), vpn25=vpn(0.25, r["flujos"]), tir=t, tir_nota=nota,
                payback=r["payback_mes"])
    sens[nom] = fila
    p(f"| {nom} | {cop(fila['un1'])} | {cop(fila['un3'])} | {cop(fila['fin_sin'])} | {cop(fila['fin_con'])} | {cop(fila['vpn15'])} | {cop(fila['vpn25'])} | {pct(t)} | {fila['payback'] or '> 36'} |")
p("")

p("## Contraste con la tesis (300 clientes en el año 3: SIN EVIDENCIA)\n")
y3 = base["anios"][2]
nuevos_necesarios = (300 - RAMPA_Y1[-1]) / 24
p(f"- Tesis: 300 clientes y ~3.600 M de ingresos en el año 3. Este modelo (SUPUESTO): {y3['clientes_cierre']} clientes al mes 36 e ingresos del año 3 de {cop(y3['ingresos'])}.")
p(f"- Para llegar de {RAMPA_Y1[-1]} a 300 clientes entre los meses 13 y 36 hacen falta {nuevos_necesarios:.1f} clientes nuevos netos al mes, frente a 2 en este modelo.".replace(".", ",", 1))
p(f"- Eso es {pct(nuevos_necesarios / 20)} de cierre sobre 20 demos al mes (tesis 10.2) y {pct(nuevos_necesarios / 12)} de la capacidad de 12 implementaciones al mes (tesis 10.2).")
p(f"- 300 clientes x 600.000 x 12 = {cop(300 * PRECIO * 12)}: ni al precio aprobado la cifra de 3.600 M cuadra (la tesis supone ~1 M por cliente).\n")

with open(os.path.join(AQUI, "resultados.md"), "w", encoding="utf-8") as f:
    f.write("\n".join(L) + "\n")

salida = dict(subvencion=SUBVENCION, tasa_renta=TASA_RENTA, clientes=act,
              base=dict(anios=base["anios"], financiacion_con=base["financiacion"],
                        financiacion_sin=base_sin["financiacion"], flujos=base["flujos"],
                        flujos_con_subvencion=base["flujos_con_subvencion"],
                        payback_mes=base["payback_mes"],
                        vpn={str(r): vpn(r, base["flujos"]) for r in TASAS},
                        tir=tir(base["flujos"])[0]),
              sensibilidades=sens)
with open(os.path.join(AQUI, "resultados.json"), "w", encoding="utf-8") as f:
    json.dump(salida, f, ensure_ascii=False, indent=1)

print("\n".join(L))
