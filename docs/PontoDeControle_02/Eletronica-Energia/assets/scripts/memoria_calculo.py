"""Memória de cálculo da Eletrônica e Energia (PC2): gráficos e números.

Gera em assets/graficos/:
- autonomia-bateria.png: autonomia × corrente para a bateria do PC1 e a adotada;
- curva-motor.png: modelo linear torque × rotação e torque × corrente do 36GP-3530 (50:1),
  com os pontos de catálogo e o limite de aderência da roda;
- calculos.json: todos os valores usados na página memoria-de-calculo.md.

Uso, a partir da raiz do repositório:

    python docs/PontoDeControle_02/Eletronica-Energia/assets/scripts/memoria_calculo.py
"""

import json
import math
from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt  # noqa: E402

SAIDA = Path(__file__).resolve().parents[1] / "graficos"
SAIDA.mkdir(exist_ok=True)

SERIES = ["#2a78d6", "#eb6834", "#1baf7a", "#eda100"]
SUPERFICIE, TEXTO, TEXTO_2, GRADE, LIMITE = "#fcfcfb", "#0b0b0b", "#52514e", "#e4e3df", "#7a7974"
plt.rcParams.update({
    "font.family": "DejaVu Sans", "font.size": 10, "axes.edgecolor": GRADE,
    "axes.labelcolor": TEXTO_2, "axes.titlecolor": TEXTO, "xtick.color": TEXTO_2,
    "ytick.color": TEXTO_2, "figure.facecolor": SUPERFICIE, "axes.facecolor": SUPERFICIE,
    "savefig.facecolor": SUPERFICIE,
})
G = 9.81

# ---------------------------------------------------------------------------
# Dados de entrada (fontes indicadas na página)
# ---------------------------------------------------------------------------
V_BARRAMENTO = 12.47          # V, medido (Teste do Circuito de Alimentação)
I_ELETRONICA_12V = 0.18       # A, dimensionamento energético do PC1
I_MOTOR_VAZIO = 0.35          # A, catálogo 36GP-3530 a 12 V
I_MOTOR_NOMINAL = 1.5         # A, catálogo
I_MOTOR_ESTOL = 8.5           # A, catálogo
T_NOMINAL_KGFCM = 8.2         # kgf·cm, catálogo, redução 50:1
T_ESTOL_KGFCM = 30.0          # kgf·cm, catálogo, redução 50:1
RPM_VAZIO = 120               # rpm, catálogo, redução 50:1
RPM_NOMINAL = 96              # rpm, catálogo, redução 50:1
RAIO_RODA_M = 0.0275          # m, Estruturas (v = 34,6 cm/s a 120 rpm)
MASSA_KG = 3.0                # kg, limite da regra
MU = 1.5                      # coeficiente de atrito adotado por Estruturas
I_PROJETO = 18.0              # A, corrente de projeto do PC1
FRACAO_UTIL = 0.8             # fração da capacidade usada antes do corte do BMS (premissa)


def kgfcm_para_nm(t):
    return t * G / 100


# ---------------------------------------------------------------------------
# 1. Bateria
# ---------------------------------------------------------------------------
def autonomia_min(capacidade_ah, corrente_a):
    return FRACAO_UTIL * capacidade_ah / corrente_a * 60


# ---------------------------------------------------------------------------
# 2. Motor: modelo linear do motor CC com redução, a 12 V
# ---------------------------------------------------------------------------
def rpm_modelo(t_kgfcm):
    return RPM_VAZIO * (1 - t_kgfcm / T_ESTOL_KGFCM)


def corrente_modelo(t_kgfcm):
    return I_MOTOR_VAZIO + (I_MOTOR_ESTOL - I_MOTOR_VAZIO) * t_kgfcm / T_ESTOL_KGFCM


T_ADERENCIA_KGFCM = MU * MASSA_KG * RAIO_RODA_M * 100 / 2   # por motor, kgf·cm


def main():
    r = {}

    # --- bateria
    pontos = {
        "eletronica_sem_motores": I_ELETRONICA_12V,
        "motores_em_vazio_rodas_no_ar": I_ELETRONICA_12V + 2 * I_MOTOR_VAZIO,
        "empurrando_no_limite_de_aderencia": I_ELETRONICA_12V + 2 * corrente_modelo(T_ADERENCIA_KGFCM),
        "projeto_rotor_bloqueado": I_PROJETO,
    }
    r["bateria"] = {
        nome: {
            "corrente_a": round(i, 2),
            "autonomia_lipo_2200_min": round(autonomia_min(2.2, i), 1),
            "autonomia_pack_5400_min": round(autonomia_min(5.4, i), 1),
            "c_rate_pack_5400": round(i / 5.4, 2),
        }
        for nome, i in pontos.items()
    }

    correntes = [0.1 * 1.08 ** k for k in range(0, 73)]
    fig, ax = plt.subplots(figsize=(7.5, 4.1))
    for cor, cap, rot in ((SERIES[1], 2.2, "LiPo 3S 2200 mAh (especificada no PC1)"),
                          (SERIES[0], 5.4, "Li-ion 3S3P 5400 mAh (adotada)")):
        ax.plot(correntes, [autonomia_min(cap, i) for i in correntes], color=cor, lw=2, label=rot)
    ax.axhline(5, color=LIMITE, lw=1, ls="--")
    ax.text(0.36, 5.5, "requisito: 5 min (RFE-02)", fontsize=9, color=TEXTO_2)
    marcas = [("eletrônica\n0,18 A", I_ELETRONICA_12V),
              ("rodas no ar\n0,88 A", pontos["motores_em_vazio_rodas_no_ar"]),
              ("empurrando\n4,2 A", pontos["empurrando_no_limite_de_aderencia"]),
              ("projeto\n18 A", I_PROJETO)]
    for rot, i in marcas:
        ax.axvline(i, color=GRADE, lw=1.2, zorder=0)
        ax.text(i, 2.15, rot, ha="center", va="bottom", fontsize=8, color=TEXTO_2)
    ax.scatter([I_PROJETO, I_PROJETO], [autonomia_min(5.4, I_PROJETO), autonomia_min(2.2, I_PROJETO)],
               color=[SERIES[0], SERIES[1]], s=46, edgecolor=SUPERFICIE, linewidth=2, zorder=3)
    ax.annotate(f"{autonomia_min(5.4, I_PROJETO):.1f} min".replace(".", ","),
                (I_PROJETO, autonomia_min(5.4, I_PROJETO)), xytext=(-46, 6),
                textcoords="offset points", fontsize=9, color=TEXTO)
    ax.annotate(f"{autonomia_min(2.2, I_PROJETO):.1f} min".replace(".", ","),
                (I_PROJETO, autonomia_min(2.2, I_PROJETO)), xytext=(-50, 5),
                textcoords="offset points", fontsize=9, color=TEXTO)
    ax.set_xscale("log")
    ax.set_yscale("log")
    ax.set_xlim(0.1, 25)
    ax.set_ylim(2, 3000)
    ax.set_xlabel("Corrente total no barramento de 12 V (A), escala log")
    ax.set_ylabel("Autonomia (min), escala log")
    ax.set_title("Autonomia estimada por corrente, com 80 % da capacidade útil", loc="left", fontsize=11)
    ax.legend(frameon=False, loc="upper right", fontsize=9)
    ax.grid(color=GRADE, lw=0.6, which="major")
    for lado in ("top", "right"):
        ax.spines[lado].set_visible(False)
    fig.tight_layout()
    fig.savefig(SAIDA / "autonomia-bateria.png", dpi=160)
    plt.close(fig)

    # --- motor
    torques = [T_ESTOL_KGFCM * k / 100 for k in range(0, 101)]
    r["motor"] = {
        "torque_aderencia_por_motor_kgfcm": round(T_ADERENCIA_KGFCM, 2),
        "rpm_modelo_na_aderencia": round(rpm_modelo(T_ADERENCIA_KGFCM), 1),
        "corrente_modelo_na_aderencia_a": round(corrente_modelo(T_ADERENCIA_KGFCM), 2),
        "rpm_modelo_no_nominal": round(rpm_modelo(T_NOMINAL_KGFCM), 1),
        "corrente_modelo_no_nominal_a": round(corrente_modelo(T_NOMINAL_KGFCM), 2),
        "forca_roda_estol_por_motor_n": round(kgfcm_para_nm(T_ESTOL_KGFCM) / RAIO_RODA_M, 1),
        "forca_tracao_maxima_aderencia_n": round(MU * MASSA_KG * G, 1),
        "potencia_mecanica_max_w": round(kgfcm_para_nm(T_ESTOL_KGFCM / 2) * (RPM_VAZIO / 2) * 2 * math.pi / 60, 2),
        "velocidade_max_m_s": round(RPM_VAZIO * 2 * math.pi / 60 * RAIO_RODA_M, 3),
    }

    fig, (a1, a2) = plt.subplots(1, 2, figsize=(9.2, 3.9))
    for ax, y_mod, y_cat, rot_y, cor in (
        (a1, [rpm_modelo(t) for t in torques], [RPM_VAZIO, RPM_NOMINAL, 0], "Rotação na saída (rpm)", SERIES[0]),
        (a2, [corrente_modelo(t) for t in torques], [I_MOTOR_VAZIO, I_MOTOR_NOMINAL, I_MOTOR_ESTOL],
         "Corrente (A)", SERIES[1]),
    ):
        ax.axvspan(T_ADERENCIA_KGFCM, T_ESTOL_KGFCM, color=GRADE, alpha=0.5, lw=0)
        ax.plot(torques, y_mod, color=cor, lw=2, label="Modelo linear")
        ax.scatter([0, T_NOMINAL_KGFCM, T_ESTOL_KGFCM], y_cat, s=46, color=TEXTO_2, edgecolor=SUPERFICIE,
                   linewidth=2, zorder=3, label="Catálogo (vazio, nominal, estol)")
        ax.axvline(T_ADERENCIA_KGFCM, color=LIMITE, lw=1, ls="--")
        ax.set_xlabel("Torque por motor (kgf·cm)")
        ax.set_ylabel(rot_y)
        ax.grid(color=GRADE, lw=0.6)
        for lado in ("top", "right"):
            ax.spines[lado].set_visible(False)
    a1.text(T_ADERENCIA_KGFCM + 0.6, 128, "roda patina\n(μ = 1,5)", fontsize=8, color=TEXTO_2, va="top")
    a1.set_ylim(0, 132)
    a2.set_ylim(0, 9.4)
    a1.set_title("Rotação × torque", loc="left", fontsize=10.5)
    a2.set_title("Corrente × torque", loc="left", fontsize=10.5)
    a2.legend(frameon=False, loc="upper left", fontsize=8.5)
    fig.suptitle("Motor 36GP-3530, redução 50:1, a 12 V", x=0.01, ha="left", fontsize=11, color=TEXTO)
    fig.tight_layout()
    fig.savefig(SAIDA / "curva-motor.png", dpi=160)
    plt.close(fig)

    # --- proteção, condutores e reguladores
    r["fusivel"] = {f"{f} A": round(f / I_PROJETO, 2) for f in (20, 25)}
    awg = {"18 AWG": (0.823, 20.95, 16), "16 AWG": (1.31, 13.17, 22), "14 AWG": (2.08, 8.28, 32)}
    comprimento_ida_volta_m = 0.5
    r["condutores"] = {
        nome: {
            "secao_mm2": s, "resistencia_mohm_m": rho,
            "ampacidade_chassis_a": amp,
            "queda_18a_v": round(I_PROJETO * rho / 1000 * comprimento_ida_volta_m, 3),
            "queda_18a_pct": round(100 * I_PROJETO * rho / 1000 * comprimento_ida_volta_m / V_BARRAMENTO, 2),
            "queda_8_5a_ramal_v": round(I_MOTOR_ESTOL * rho / 1000 * comprimento_ida_volta_m, 3),
            "densidade_18a_a_mm2": round(I_PROJETO / s, 1),
        }
        for nome, (s, rho, amp) in awg.items()
    }
    r["reguladores"] = {
        "buck_mp1584": {"capacidade_a": 2.0, "carga_a": 0.37, "margem_pct": round(100 * (2.0 / 0.37 - 1))},
        "linear_ams1117": {"capacidade_a": 1.0, "carga_a": 0.13, "margem_pct": round(100 * (1.0 / 0.13 - 1)),
                           "dissipacao_w": round((5.0 - 3.3) * 0.13, 3),
                           "elevacao_temp_c_sot223": round((5.0 - 3.3) * 0.13 * 90, 1)},
    }
    # PWM no LEDC do ESP32
    r["pwm"] = {
        "contagens_por_periodo_80mhz": int(80e6 / 20e3),
        "resolucao_maxima_bits": int(math.floor(math.log2(80e6 / 20e3))),
        "passo_tensao_mv_10bits": round(V_BARRAMENTO / 1023 * 1000, 1),
        "tabela_duty": [
            {"duty_pct": d, "contagem": round(d / 100 * 1023), "tensao_media_v": round(d / 100 * V_BARRAMENTO, 2),
             "rpm_vazio_esperado": round(d / 100 * V_BARRAMENTO / 12 * RPM_VAZIO)}
            for d in (0, 15, 30, 45, 60, 80, 100)
        ],
    }
    # Sensoriamento de corrente do BTS7960 (via 2 do TSTMOT-10)
    k_ilis = 8500
    r["sensor_corrente_bts7960"] = [
        {"corrente_a": i, "v_is_1k_v": round(i / k_ilis * 1000, 3),
         "contagens_adc_12bits": round(i / k_ilis * 1000 / 3.3 * 4095)}
        for i in (0.5, 1.0, 2.0, 8.5, 15.4)
    ]
    # Circuito de LED com 2N2222A (protótipo U10)
    ib = (3.3 - 0.7) / 1000 - 0.7 / 10000
    leds = {"vermelho": (330, 2.0), "verde": (220, 2.2)}
    r["led_2n2222"] = {
        "ib_ma": round(ib * 1000, 2),
        **{cor: {"ic_ma": round((5 - vf - 0.2) / rc * 1000, 1),
                 "ic_ib": round((5 - vf - 0.2) / rc / ib, 1)} for cor, (rc, vf) in leds.items()},
    }
    # Detecção de borda: distância percorrida até reagir e até parar
    v = r["motor"]["velocidade_max_m_s"]
    latencia_s = 200e-6 + 10.74e-3
    desacel = MU * G
    r["borda"] = {
        "velocidade_m_s": v,
        "latencia_pior_caso_ms": round(latencia_s * 1000, 2),
        "distancia_latencia_mm": round(v * latencia_s * 1000, 1),
        "distancia_frenagem_mm": round(v ** 2 / (2 * desacel) * 1000, 1),
        "distancia_total_mm": round((v * latencia_s + v ** 2 / (2 * desacel)) * 1000, 1),
        "faixa_branca_mm": 200,
    }

    (SAIDA / "calculos.json").write_text(json.dumps(r, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps(r, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main()
