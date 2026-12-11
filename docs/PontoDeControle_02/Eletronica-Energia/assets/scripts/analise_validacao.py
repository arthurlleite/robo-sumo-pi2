"""Análise dos dados reais de ensaio usados na validação da Eletrônica (PC2).

Lê os arquivos de assets/dados-validacao/ (logs seriais dos protótipos, CSV do
ensaio BOR-7 e o relatório XML dos testes em computador) e gera:

- os gráficos em assets/graficos/;
- as tabelas de resultado em assets/graficos/resultados.json.

Uso, a partir da raiz do repositório:

    python docs/PontoDeControle_02/Eletronica-Energia/assets/scripts/analise_validacao.py

Depende só de matplotlib.
"""

import csv
import json
import re
import statistics
import xml.etree.ElementTree as ET
from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt  # noqa: E402

ASSETS = Path(__file__).resolve().parents[1]
DADOS = ASSETS / "dados-validacao"
SAIDA = ASSETS / "graficos"
SAIDA.mkdir(exist_ok=True)

# ADC de 12 bits do ESP32, conversão nominal linear (sem a curva de calibração do chip).
ADC_FUNDO_ESCALA = 4095
ADC_TENSAO_REF_V = 3.3

# Paleta categórica de referência (slots 1 a 4) e tokens de texto/superfície.
SERIES = ["#2a78d6", "#eb6834", "#1baf7a", "#eda100"]
SUPERFICIE = "#fcfcfb"
TEXTO = "#0b0b0b"
TEXTO_2 = "#52514e"
GRADE = "#e4e3df"
LIMITE = "#7a7974"

plt.rcParams.update({
    "font.family": "DejaVu Sans",
    "font.size": 10,
    "axes.edgecolor": GRADE,
    "axes.labelcolor": TEXTO_2,
    "axes.titlecolor": TEXTO,
    "xtick.color": TEXTO_2,
    "ytick.color": TEXTO_2,
    "figure.facecolor": SUPERFICIE,
    "axes.facecolor": SUPERFICIE,
    "savefig.facecolor": SUPERFICIE,
})


def ler_log(nome):
    return (DADOS / nome).read_text(encoding="utf-8", errors="replace").replace("\x00", "")


# ---------------------------------------------------------------------------
# 1. Atraso de partida (RFE-24): ESPERA -> ATRASO_PARTIDA -> BUSCA nos logs
# ---------------------------------------------------------------------------
LOGS_PARTIDA = {
    "ini7-centro-tb33-09-10.txt": "Inimigo, 09/10",
    "ini7-centro-tb100-09-10.txt": "Inimigo, 09/10",
    "ini8-combate-09-10.txt": "Inimigo, 09/10",
    "int8-combate-borda.txt": "Borda, 13/10",
    "vl53l0x-combate-laco-14-10.txt": "Inimigo, 14/10",
    "vl53l0x-sensor-desconectado-14-10.txt": "Inimigo, 14/10",
}
RE_ESTADO = re.compile(r"\((\d+)\) Robo: estado (1 -> 2|2 -> 3)")


def medir_atrasos():
    medidas = []
    for arquivo, sessao in LOGS_PARTIDA.items():
        inicio = None
        for t, transicao in RE_ESTADO.findall(ler_log(arquivo)):
            if transicao == "1 -> 2":
                inicio = int(t)
            elif inicio is not None:
                medidas.append({"arquivo": arquivo, "sessao": sessao, "atraso_ms": int(t) - inicio})
                inicio = None
    return medidas


def grafico_atrasos(medidas):
    valores = [m["atraso_ms"] for m in medidas]
    fig, ax = plt.subplots(figsize=(7.5, 3.6))
    ax.axhspan(4800, 5200, color=GRADE, alpha=0.55, lw=0)
    ax.axhline(5000, color=LIMITE, lw=1, ls="--")
    ax.text(len(valores) + 2.4, 5200, "limite 5,2 s", va="bottom", ha="right", color=TEXTO_2, fontsize=9)
    ax.text(len(valores) + 2.4, 4800, "limite 4,8 s", va="top", ha="right", color=TEXTO_2, fontsize=9)
    ax.text(len(valores) + 2.4, 5000, "nominal 5,0 s", va="bottom", ha="right", color=TEXTO_2, fontsize=9)
    ax.scatter(range(1, len(valores) + 1), valores, s=46, color=SERIES[0], edgecolor=SUPERFICIE,
               linewidth=2, zorder=3)
    ax.set_ylim(4750, 5250)
    ax.set_xlim(0.4, len(valores) + 2.5)
    ax.set_xticks(range(1, len(valores) + 1))
    ax.set_xlabel("Medição (boot do protótipo)")
    ax.set_ylabel("Atraso de partida (ms)")
    ax.set_title("Atraso de partida medido nos logs dos protótipos", loc="left", fontsize=11)
    ax.grid(axis="y", color=GRADE, lw=0.8)
    for lado in ("top", "right"):
        ax.spines[lado].set_visible(False)
    fig.tight_layout()
    fig.savefig(SAIDA / "atraso-partida.png", dpi=160)
    plt.close(fig)


# ---------------------------------------------------------------------------
# 2. Tempo do laço de controle, por configuração de sensores
# ---------------------------------------------------------------------------
RE_LACO = re.compile(r"laco: media (\d+) us, maximo (\d+) us")
CONFIG_LACO = [
    ("Borda, sem VL53\n(int8, 13/10)", "int8-combate-borda.txt"),
    ("1 VL53L1X\n(ini7, 09/10)", "ini7-centro-tb33-09-10.txt"),
    ("2 VL53L1X\n(ini8, 09/10)", "ini8-combate-09-10.txt"),
    ("2 VL53L1X + 1 VL53L0X\n(14/10)", "vl53l0x-combate-laco-14-10.txt"),
]


def medir_laco():
    resultado = []
    for rotulo, arquivo in CONFIG_LACO:
        pares = [(int(a), int(b)) for a, b in RE_LACO.findall(ler_log(arquivo))]
        medias = [p[0] for p in pares]
        maximos = [p[1] for p in pares]
        resultado.append({
            "configuracao": rotulo.replace("\n", " "),
            "arquivo": arquivo,
            "janelas_de_1s": len(pares),
            "media_us": round(statistics.mean(medias)),
            "maximo_us": max(maximos),
        })
    return resultado


def grafico_laco(laco):
    rotulos = [c[0] for c in CONFIG_LACO]
    medias = [r["media_us"] / 1000 for r in laco]
    maximos = [r["maximo_us"] / 1000 for r in laco]
    x = range(len(rotulos))
    largura = 0.34
    fig, ax = plt.subplots(figsize=(7.5, 3.9))
    ax.bar([i - largura / 2 - 0.01 for i in x], medias, largura, color=SERIES[0], label="Média")
    ax.bar([i + largura / 2 + 0.01 for i in x], maximos, largura, color=SERIES[1], label="Máximo")
    for i, (m, mx) in enumerate(zip(medias, maximos)):
        ax.text(i + largura / 2 + 0.01, mx + 0.3, f"{mx:.1f}".replace(".", ","), ha="center",
                va="bottom", fontsize=8, color=TEXTO_2)
    ax.axhline(20, color=LIMITE, lw=1, ls="--")
    ax.text(len(rotulos) - 0.5, 20.3, "TEMPO_LACO_MAX_MS = 20 ms", ha="right", va="bottom",
            fontsize=9, color=TEXTO_2)
    ax.set_xticks(list(x))
    ax.set_xticklabels(rotulos, fontsize=8.5)
    ax.set_ylabel("Tempo do laço (ms)")
    ax.set_ylim(0, 23)
    ax.set_title("Tempo do laço de controle medido no ESP32, por configuração", loc="left", fontsize=11)
    ax.legend(frameon=False, loc="upper left", bbox_to_anchor=(0.0, 0.84))
    ax.grid(axis="y", color=GRADE, lw=0.8)
    ax.set_axisbelow(True)
    for lado in ("top", "right"):
        ax.spines[lado].set_visible(False)
    fig.tight_layout()
    fig.savefig(SAIDA / "tempo-laco.png", dpi=160)
    plt.close(fig)


# ---------------------------------------------------------------------------
# 3. Contraste do TCRT5000 (BOR-7): preto x branco por altura
# ---------------------------------------------------------------------------
def contagens_para_volts(contagens):
    return contagens * ADC_TENSAO_REF_V / ADC_FUNDO_ESCALA


def ler_bor7():
    linhas = list(csv.reader((DADOS / "bor-7-leituras-analogicas.csv").open(encoding="utf-8")))
    resultado = []
    i = 0
    while i < len(linhas):
        linha = linhas[i]
        if linha and linha[0].endswith("mm"):
            altura = int(linha[0].replace("mm", ""))
            sensores = linha[1:5]
            preto = [int(v) for v in linhas[i + 1][1:5]]
            branco = [int(v) for v in linhas[i + 2][1:5]]
            for s, p, b in zip(sensores, preto, branco):
                resultado.append({
                    "altura_mm": altura, "sensor": s,
                    "preto_contagens": p, "branco_contagens": b,
                    "preto_v": round(contagens_para_volts(p), 3),
                    "branco_v": round(contagens_para_volts(b), 3),
                    "contraste_v": round(contagens_para_volts(p - b), 3),
                })
            i += 3
        i += 1
    return resultado


def grafico_bor7(bor7):
    sensores = ["FRONT LEFT", "FRONT RIGHT", "BACK LEFT", "BACK RIGHT"]
    nomes = {"FRONT LEFT": "Frente esq. (FL)", "FRONT RIGHT": "Frente dir. (FR)",
             "BACK LEFT": "Trás esq. (BL)", "BACK RIGHT": "Trás dir. (BR)"}
    fig, ax = plt.subplots(figsize=(7.5, 3.9))
    for cor, s in zip(SERIES, sensores):
        pontos = sorted((r["altura_mm"], r["contraste_v"]) for r in bor7 if r["sensor"] == s)
        ax.plot([p[0] for p in pontos], [p[1] for p in pontos], color=cor, lw=2, marker="o",
                markersize=7, markeredgecolor=SUPERFICIE, markeredgewidth=2, label=nomes[s])
    ax.axhline(1.0, color=LIMITE, lw=1, ls="--")
    ax.text(9.5, 1.04, "meta ΔV ≥ 1,0 V", va="bottom", ha="right", fontsize=9, color=TEXTO_2)
    ax.axvline(4, color=GRADE, lw=6, zorder=0)
    ax.text(4, 0.12, "altura de trabalho\n4 mm", ha="center", fontsize=8.5, color=TEXTO_2)
    ax.set_xticks([2, 4, 6, 8])
    ax.set_xlim(1.6, 9.6)
    ax.set_ylim(0, 2.6)
    ax.set_xlabel("Altura do sensor em relação ao piso (mm)")
    ax.set_ylabel("Contraste preto − branco (V)")
    ax.set_title("Contraste do TCRT5000 por altura (ensaio BOR-7)", loc="left", fontsize=11)
    ax.legend(frameon=False, loc="lower right", ncol=2, fontsize=8.5)
    ax.grid(axis="y", color=GRADE, lw=0.8)
    for lado in ("top", "right"):
        ax.spines[lado].set_visible(False)
    fig.tight_layout()
    fig.savefig(SAIDA / "contraste-tcrt5000.png", dpi=160)
    plt.close(fig)


def dispersao_4mm(bor7):
    r4 = [r for r in bor7 if r["altura_mm"] == 4]
    pretos = [r["preto_v"] for r in r4]
    contraste_medio = statistics.mean(r["contraste_v"] for r in r4)
    return {
        "preto_min_v": min(pretos), "preto_max_v": max(pretos),
        "contraste_medio_v": round(contraste_medio, 3),
        "contraste_min_v": min(r["contraste_v"] for r in r4),
        "dispersao_pct": round(100 * (max(pretos) - min(pretos)) / contraste_medio, 1),
    }


# ---------------------------------------------------------------------------
# 4. Testes em computador (GoogleTest XML)
# ---------------------------------------------------------------------------
def resumo_testes():
    raiz = ET.parse(DADOS / "relatorio-testes-host-v0.5-pc2.xml").getroot()
    suites = {s.get("name"): {"testes": int(s.get("tests")), "falhas": int(s.get("failures"))}
              for s in raiz.iter("testsuite")}
    return {"total": int(raiz.get("tests")), "falhas": int(raiz.get("failures")),
            "suites": len(suites), "por_suite": suites}


def main():
    atrasos = medir_atrasos()
    valores = [m["atraso_ms"] for m in atrasos]
    laco = medir_laco()
    bor7 = ler_bor7()
    resultados = {
        "atraso_partida": {
            "medidas": atrasos,
            "n": len(valores),
            "media_ms": round(statistics.mean(valores), 1),
            "desvio_padrao_ms": round(statistics.stdev(valores), 2),
            "min_ms": min(valores), "max_ms": max(valores),
            "criterio_ms": round(abs(statistics.mean(valores) - 5000) + 3 * statistics.stdev(valores), 1),
        },
        "tempo_laco": laco,
        "bor7": bor7,
        "bor7_4mm": dispersao_4mm(bor7),
        "testes_host": resumo_testes(),
    }
    grafico_atrasos(atrasos)
    grafico_laco(laco)
    grafico_bor7(bor7)
    (SAIDA / "resultados.json").write_text(json.dumps(resultados, ensure_ascii=False, indent=2),
                                           encoding="utf-8")
    print(json.dumps({k: v for k, v in resultados.items() if k != "bor7"}, ensure_ascii=False,
                     indent=2)[:3000])


if __name__ == "__main__":
    main()
