# Registro de Testes — Sensoriamento de Borda

**Ponto de Controle:** PC2
**Área:** Eletrônica/Energia
**Issue:** ELE-12 (protótipo). Reaproveitado na ELE-15 (circuito final)
**Responsável:** Raphaela Guimarães de Araújo dos Santos
**Plano:** `plano-testes-sensor-borda.md` (TST-BOR-01 a 14), da ELE-05
**Uso:** preenchido durante a execução, e não posteriormente. A coluna de regressão é preenchida no circuito final.

**Legenda de resultado:** Aprovado / Reprovado / Pendente / N/A.
**Evidências:** `assets/testes-borda/TST-BOR-XX/` (CSV, vídeos, fotos e capturas).

---

## 1. Preparação do setup

- [ ] Tinta e acabamento da arena confirmados com o professor
- [ ] Superfícies S1 (placas de 150 × 150 mm) e S2 (painel de 1,2 × 0,6 m com faixa branca de 200 mm) pintadas com as mesmas latas, com a linha preto/branco mascarada
- [ ] Cartões S3, branco e preto foscos
- [ ] Gabarito G1 montado, com a face dos sensores a 4 mm da superfície, conferida com paquímetro
- [ ] Gabarito de ângulo (90°, 45° e 15°, para os dois lados)
- [ ] Suporte e calços de 1 mm para o TST-BOR-02; lâmpada halógena para o TST-BOR-05
- [ ] Firmware de bancada gravado no U10 e pinagem conferida contra o plano
- [ ] Câmera lenta e régua para os vídeos

| Item | Registro |
|---|---|
| Tintas (marca, linha e acabamento) | |
| Superfície utilizada | Arena real / compensado pintado / outra: |
| Altura dos sensores no G1 (FL, FR, BL, BR) | __ / __ / __ / __ mm |
| Versão do firmware de bancada (hash) | |
| Pinagem (DO e AO) | |

Se a superfície não for a arena real, os TST-BOR-02 e 05 são repetidos sobre a arena na ELE-15.

---

## 2. Ficha de registro por teste

Preencher uma ficha por execução. Os testes sem tabela própria na seção 3 são registrados apenas pela ficha, com os dados brutos anexados.

| Campo | Preenchimento |
|---|---|
| ID do teste | TST-BOR-__ |
| Data e responsável | |
| Circuito testado | Protótipo U10 / circuito final |
| Versão do firmware (hash) | |
| Módulos utilizados | M__, M__, M__, M__ |
| Alimentação e pull interno | 3,3 V / 5 V · nenhum / pull-up / pull-down |
| Superfície, altura e luz ambiente | S__ · __ mm · __ lx |
| Nível de carga dos motores | C0 a C5 / N/A |
| Instrumento e via | Via 1 / via 2 |
| Dados brutos | |
| Resultado | Aprovado / Reprovado / Pendente |
| Não conformidades e decisão | |
| Adequação de projeto? | Não / Sim (seção 6) |

---

## 3. Dados exigidos na ELE-12

### 3.1 Leituras sobre a faixa e o piso (TST-BOR-02 e 03)

| Módulo | V(preto) a 4 mm (V) | V(branco) a 4 mm (V) | Contraste (V) | Via |
|---|---|---|---|---|
| M1 | | | | |
| M2 | | | | |
| M3 | | | | |
| M4 | | | | |
| M5 | | | | |
| M6 | | | | |

| Contraste (V) por altura | 2 mm | 3 mm | 4 mm | 5 mm | 6 mm | 8 mm |
|---|---|---|---|---|---|---|
| M1 | | | | | | |
| M2 | | | | | | |
| M3 | | | | | | |
| M4 | | | | | | |
| M5 | | | | | | |
| M6 | | | | | | |

Módulos adotados: FL __ · FR __ · BL __ · BR __ · reservas __ e __. Dispersão de V(preto): ____ % do contraste médio.

**Resultados obtidos no ensaio BOR-7 (protótipo de borda, ESP32 WROOM-32D, TCRT5000 em 3,3 V).** As leituras foram feitas pelo ADC de 12 bits e identificadas pela posição do sensor, e não pelo número do módulo. A conversão para volts é V = contagens × 3,3 / 4095; o cálculo completo, o gráfico e a ressalva sobre a precisão do ADC estão em [Validação por testes de software, seção 4.3](validacao-por-testes-de-software.md#43-contraste-optico-do-tcrt5000-rfe-13-tst-bor-02-e-03).

| Posição | V(preto) a 4 mm (V) | V(branco) a 4 mm (V) | Contraste (V) | Via |
|---|---|---|---|---|
| FL | 2,173 | 0,106 | 2,068 | ADC do ESP32 |
| FR | 1,928 | 0,108 | 1,820 | ADC do ESP32 |
| BL | 2,281 | 0,110 | 2,170 | ADC do ESP32 |
| BR | 1,890 | 0,098 | 1,791 | ADC do ESP32 |

| Contraste (V) por altura | 2 mm | 3 mm | 4 mm | 5 mm | 6 mm | 8 mm |
|---|---|---|---|---|---|---|
| FL | 1,620 | não medido | 2,068 | não medido | 2,231 | 2,219 |
| FR | 1,962 | não medido | 1,820 | não medido | 2,206 | 2,088 |
| BL | 1,951 | não medido | 2,170 | não medido | 2,247 | 2,217 |
| BR | 1,611 | não medido | 1,791 | não medido | 1,967 | 2,049 |

Dispersão de V(preto) a 4 mm: (2,281 − 1,890) / 1,962 = **19,9 %** do contraste médio.

### 3.2 Limiar adotado (TST-BOR-11)

| Sensor | Módulo | V(preto) (V) | V(branco) (V) | V de referência (V) | Trimpot marcado | Data |
|---|---|---|---|---|---|---|
| FL | | | | | | |
| FR | | | | | | |
| BL | | | | | | |
| BR | | | | | | |

Demonstração sem recompilação: hash antes ____ · hash depois ____ · tempo de recalibração ____ · vídeo ____.

### 3.3 Detecção em avanço e ré e região detectada (TST-BOR-07 e 10)

**Protótipo, com o gabarito G1**

| Sentido | Ângulo | Passagens | Detectadas | Primeiro sensor esperado | Primeiro sensor correto | Vídeos |
|---|---|---|---|---|---|---|
| Avanço | 90° | 5 | | FL ou FR | | |
| Avanço | 45° esquerda | 5 | | FL | | |
| Avanço | 45° direita | 5 | | FR | | |
| Avanço | 15° esquerda | 5 | | FL | | |
| Avanço | 15° direita | 5 | | FR | | |
| Ré | 90° | 5 | | BL ou BR | | |
| Ré | 45° esquerda | 5 | | BL | | |
| Ré | 45° direita | 5 | | BR | | |
| Ré | 15° esquerda | 5 | | BL | | |
| Ré | 15° direita | 5 | | BR | | |

**Circuito final, com o robô (ELE-15)**

| Sentido | PWM | Ângulo | Passagens | Detectadas | Primeiro sensor correto | Penetração média / máx. (mm) | Vídeos |
|---|---|---|---|---|---|---|---|
| Avanço | 100 % | 90° | 5 | | | | |
| Avanço | 100 % | 45° esquerda | 5 | | | | |
| Avanço | 100 % | 45° direita | 5 | | | | |
| Avanço | 100 % | 15° esquerda | 5 | | | | |
| Avanço | 100 % | 15° direita | 5 | | | | |
| Ré | 100 % | 90° | 5 | | | | |
| Ré | 100 % | 45° esquerda | 5 | | | | |
| Ré | 100 % | 45° direita | 5 | | | | |
| Ré | 100 % | 15° esquerda | 5 | | | | |
| Ré | 100 % | 15° direita | 5 | | | | |
| Avanço | 25 / 50 / 75 % | 90° | 3 cada | | | | |
| Ré | 25 / 50 / 75 % | 90° | 3 cada | | | | |

Intervalo entre os sensores frontais a 90° e 100 %: média ____ ms · máximo ____ ms.

### 3.4 Mapeamento das 16 combinações (TST-BOR-09)

| Sensores sobre branco | Esperado | Protótipo | Final |
|---|---|---|---|
| nenhum | `NENHUM` | `NENHUM` (firmware) | |
| FL | `FRENTE_ESQ` | `FRENTE_ESQ` (firmware e hardware) | |
| FR | `FRENTE_DIR` | `FRENTE_DIR` (firmware e hardware) | |
| BL | `TRAS_ESQ` | `TRAS_ESQ` (firmware e hardware) | |
| BR | `TRAS_DIR` | `TRAS_DIR` (firmware e hardware) | |
| FL + FR | `FRENTE` | `FRENTE` (firmware) | |
| BL + BR | `TRAS` | `TRAS` (firmware) | |
| FL + BL | `ESQUERDA` | `ESQUERDA` (firmware e hardware) | |
| FR + BR | `DIREITA` | `DIREITA` (firmware) | |
| FL + BR | `INCONSISTENTE` | `INCONSISTENTE` (firmware) | |
| FR + BL | `INCONSISTENTE` | `INCONSISTENTE` (firmware) | |
| FL + FR + BL | `FRENTE_ESQ` | `FRENTE_ESQ` (firmware) | |
| FL + FR + BR | `FRENTE_DIR` | `FRENTE_DIR` (firmware) | |
| FL + BL + BR | `TRAS_ESQ` | `TRAS_ESQ` (firmware) | |
| FR + BL + BR | `TRAS_DIR` | `TRAS_DIR` (firmware) | |
| todos | `INCONSISTENTE` | `INCONSISTENTE` (firmware) | |

---

Na coluna Protótipo, "firmware" indica a saída real da função `combinar()` da tag `v0.5-pc2` ([CSV](assets/dados-validacao/combinacoes-borda-firmware-v0.5-pc2.csv)), e "hardware" indica a confirmação no protótipo de borda em 13/10/2026.

## 4. Plano × resultado × regressão

| ID | Item | Critério (resumo) | Protótipo (ELE-12) | Final (ELE-15) | Regressão | Evidência |
|---|---|---|---|---|---|---|
| TST-BOR-01 | Variante, polaridade e consumo | Mesma polaridade; ≤ 37 mA | Pendente | N/A | | |
| TST-BOR-02 | Contraste × altura | ≥ 1,0 V entre 3 e 5 mm | Aprovado: mínimo de 1,791 V a 4 mm; 3 e 5 mm não medidos, mas 2 e 6 mm também passam de 1,6 V | Se necessário | | BOR-7, seção 3.1 |
| TST-BOR-03 | Uniformidade | Dispersão < 25 % | Aprovado: 19,9 % | N/A | | BOR-7, seção 3.1 |
| TST-BOR-04 | Comutação na transição | Tempo de bloqueio definido | Pendente | Pendente | | |
| TST-BOR-05 | Luz ambiente | Variação < 30 %; DO estável | Pendente | Pendente (arena) | | |
| TST-BOR-06 | Fio desconectado | Desconexão lida como "branco" | Não conforme ao critério: com um sensor desconectado, o autoteste reprova e o robô vai para `FALHA`, sem se mover (13/10). Ver seção 6 | Pendente | | Evidências do protótipo de borda (Software) |
| TST-BOR-07 | RFE-13: avanço e ré | 100 %; penetração ≤ 92 mm | Pendente (G1). Por análise, a parada ocorre em 7,9 mm | Pendente | | [Memória de Cálculo, seção 9](memoria-de-calculo.md#9-deteccao-de-borda-distancia-ate-parar) |
| TST-BOR-08 | RFE-13: manobra de fuga | 100 % sem deixar a tábua | Parcial (simulação): 15 de 15 cenários de fuga corretos no Wokwi, com o sentido da manobra conferido no analisador lógico | Pendente | | [Validação, seção 4.5](validacao-por-testes-de-software.md#45-sinais-nos-pinos-dos-drivers-simulacao-no-wokwi) |
| TST-BOR-09 | RFE-14: 16 combinações | 16/16 | Aprovado: 16/16 na saída do firmware; 5 combinações confirmadas no hardware | Pendente | | Seção 3.4 |
| TST-BOR-10 | RFE-14: em movimento | Primeiro sensor correto em 100 % | Pendente (G1) | Pendente | | |
| TST-BOR-11 | RFE-15: ajuste em campo | ≤ 5 min, firmware inalterado | Pendente | Pendente | | |
| TST-BOR-12 | RFE-16: motores em carga | Zero transições espúrias | N/A | Pendente | | |
| TST-BOR-13 | RFE-17: autoteste saudável | 10/10, ≤ 1 min | Parcial: boot sem falha de autoteste depois do ajuste dos trimpots (13/10); faltam as 10 repetições cronometradas | Pendente | | Evidências do protótipo de borda (Software) |
| TST-BOR-14 | RFE-17: falhas injetadas | 100 % detectadas | Parcial: sensor desconectado detectado no hardware; 17 testes `Autoteste` aprovados em computador | Pendente | | [Validação por testes de software](validacao-por-testes-de-software.md) |

| RFE | Prioridade | Testes | Protótipo (ELE-12) | Final (ELE-15) |
|---|---|---|---|---|
| RFE-13 | O | TST-BOR-07, 08 | Parcial (fuga aprovada em simulação; contraste aprovado) | Pendente |
| RFE-14 | O | TST-BOR-09, 10 | Parcial (TST-BOR-09 aprovado; TST-BOR-10 pendente) | Pendente |
| RFE-15 | O | TST-BOR-11 | Pendente (sem acesso no robô) | Pendente |
| RFE-16 | O | TST-BOR-12 | N/A (depende do circuito final) | Pendente |
| RFE-17 | D | TST-BOR-13, 14 | Parcial | Pendente |

---

## 5. Evidências

| Teste | Arquivo | Tipo | Descrição |
|---|---|---|---|
| TST-BOR-02, 03 | [`bor-7-leituras-analogicas.csv`](assets/dados-validacao/bor-7-leituras-analogicas.csv) | CSV | Leituras do ADC sobre preto e branco a 2, 4, 6 e 8 mm |
| TST-BOR-02 | [`contraste-tcrt5000.png`](assets/graficos/contraste-tcrt5000.png) | Gráfico | Contraste por altura contra a meta de 1,0 V |
| TST-BOR-09 | [`combinacoes-borda-firmware-v0.5-pc2.csv`](assets/dados-validacao/combinacoes-borda-firmware-v0.5-pc2.csv) | CSV | Saída da função `combinar()` nas 16 combinações |
| TST-BOR-06, 13, 14 | [`int8-combate-borda.txt`](assets/dados-validacao/int8-combate-borda.txt) | Log serial | Protótipo de borda em combate, 13/10/2026 |
| TST-BOR-08 | [`wokwi-bor6-cenario01-vcd.png`](assets/graficos/wokwi-bor6-cenario01-vcd.png) | Forma de onda simulada | Manobra de fuga no analisador lógico do Wokwi |

---

## 6. Não conformidades e adequações de projeto

Adequações que alterem componente, protocolo ou algoritmo constam do relatório do PC2. Exemplos previstos na ELE-12: altura dos sensores fora de 4 ± 1 mm, limiar reajustado, posição de sensor alterada, mudança de pull e inclusão de capacitor ou filtro.

| # | Teste | Desvio | Decisão | Adequação de projeto? | Responsável | Data |
|---|---|---|---|---|---|---|
| 1 | TST-BOR-06 | O plano espera que o fio desconectado seja lido como "branco", o que dispara a fuga. O firmware detecta o sensor ausente no autoteste e vai para `FALHA`, com o robô parado | A definir com a equipe de Software: manter `FALHA` no boot (mais seguro antes do combate) e adotar "branco" apenas para desconexão durante o combate, ou revisar o critério do plano | Sim, se o critério ou o algoritmo mudar | Eletrônica (borda) e Software | 17/10/2026 |

---

## Histórico de Versões

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 09/10/2026 | Modelo de registro da ELE-12, com preparação do setup, dados exigidos, plano × resultado × regressão e adequações | Raphaela Guimarães de Araújo dos Santos |
| 1.1 | 17/10/2026 | Preenchimento dos resultados do protótipo com o ensaio BOR-7 (TST-BOR-02 e 03), as 16 combinações da saída do firmware (TST-BOR-09), as evidências do protótipo de borda e da simulação (TST-BOR-06, 08, 13 e 14) e registro da não conformidade do TST-BOR-06 | Arthur Carvalho Leite |
