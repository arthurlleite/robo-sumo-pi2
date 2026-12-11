"""Gera custos-por-area.png a partir de custos-por-area-17-10-2026.csv (snapshot da planilha)."""
import csv
from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt  # noqa: E402

AQUI = Path(__file__).resolve().parent
linhas = list(csv.DictReader((AQUI / "custos-por-area-17-10-2026.csv").open(encoding="utf-8")))
linhas.sort(key=lambda r: float(r["gasto"]) + float(r["so_cotado"]))
areas = [r["area"] for r in linhas]
gasto = [float(r["gasto"]) for r in linhas]
cotado = [float(r["so_cotado"]) for r in linhas]

SUP, T2, GR = "#fcfcfb", "#52514e", "#e4e3df"
plt.rcParams.update({"font.family": "DejaVu Sans", "font.size": 10, "axes.edgecolor": GR, "xtick.color": T2,
                     "ytick.color": T2, "axes.labelcolor": T2, "figure.facecolor": SUP, "axes.facecolor": SUP,
                     "savefig.facecolor": SUP})
fig, ax = plt.subplots(figsize=(7.8, 4.2))
y = range(len(areas))
ax.barh(y, gasto, height=0.62, color="#2a78d6", label="Já gasto (comprado ou recebido)")
ax.barh(y, cotado, left=gasto, height=0.62, color="#eb6834", label="Só cotado", edgecolor=SUP, linewidth=2)
for i, (g, c) in enumerate(zip(gasto, cotado)):
    ax.text(g + c + 6, i, f"R$ {g + c:,.2f}".replace(",", "X").replace(".", ",").replace("X", "."),
            va="center", fontsize=8.5, color=T2)
ax.set_yticks(list(y))
ax.set_yticklabels(areas, fontsize=9)
ax.set_xlabel("Valor (R$)")
ax.set_xlim(0, 430)
ax.set_title("Custos por área: já gasto e ainda só cotado (planilha em 17/10/2026)", loc="left", fontsize=11)
ax.legend(frameon=False, loc="lower right", fontsize=9)
ax.grid(axis="x", color=GR, lw=0.8)
ax.set_axisbelow(True)
for lado in ("top", "right"):
    ax.spines[lado].set_visible(False)
fig.tight_layout()
fig.savefig(AQUI / "custos-por-area.png", dpi=160)
