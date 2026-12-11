# Memória de Cálculo de Eletrônica e Energia

**Ponto de Controle:** PC2
**Área:** Eletrônica/Energia
**Responsável:** Arthur Carvalho Leite

---

## Introdução

O PC2 avalia a Fase 3 do projeto, que o plano de ensino define como "modelagem e cálculos matemáticos, simulação, testes computacionais", além da construção e do teste dos subsistemas. Esta página reúne os cálculos que sustentam as escolhas de Eletrônica e Energia depois das mudanças feitas desde o PC1, e completa as verificações por análise (método "A" dos requisitos) que ainda não estavam calculadas: margem dos reguladores (RFE-04), dimensionamento do fusível (RFE-09), dos condutores (RFE-28) e do estágio de potência (RFE-20).

Os valores e gráficos são gerados pelo script [`memoria_calculo.py`](assets/scripts/memoria_calculo.py), que grava todos os números em [`calculos.json`](assets/graficos/calculos.json). As premissas estão declaradas em cada seção; quando um valor vem de medição, a fonte é indicada.

**Dados de entrada**

| Grandeza | Valor | Fonte |
| :--- | :--- | :--- |
| Tensão do barramento | 12,47 V | Medida no [Teste do Circuito de Alimentação](teste-circuito-alimentacao.md) |
| Corrente da eletrônica no barramento de 12 V | 0,18 A | Dimensionamento energético do PC1 |
| Motor 36GP-3530, redução 50:1, a 12 V | 120 rpm e 0,35 A em vazio; 96 rpm, 8,2 kgf·cm e 1,5 A no nominal; 30 kgf·cm e 8,5 A em estol | Catálogo do fabricante |
| Raio da roda | 27,5 mm | Estruturas, PC2 (v = 34,6 cm/s a 120 rpm) |
| Massa máxima do robô | 3,0 kg | Regra do desafio |
| Coeficiente de atrito pneu e piso | 1,5 | Estruturas, PC2 |
| Corrente de projeto | 18 A | Dimensionamento energético do PC1 |

## 1. Bateria adotada: recálculo da autonomia

O PC1 especificou uma LiPo 3S de 2200 mAh. O pack comprado e ensaiado é um Li-ion 18650 3S3P de 5400 mAh, com BMS 3S de 40 A. Essa troca é uma adequação de projeto e exige refazer a verificação do RFE-02 (5 minutos em carga máxima).

A autonomia é estimada considerando que 80 % da capacidade nominal é utilizável antes do corte por subtensão do BMS. A premissa é conservadora para células 18650 e despreza o efeito Peukert, que reduz a capacidade em correntes altas; por isso o valor no ponto de 18 A deve ser lido como estimativa, a confirmar em ensaio.

```
t = 0,8 × C / I

Pack adotado, ponto de projeto (18 A):   t = 0,8 × 5,4 Ah / 18 A = 0,240 h = 14,4 min
LiPo do PC1,  ponto de projeto (18 A):   t = 0,8 × 2,2 Ah / 18 A = 0,098 h =  5,9 min

Margem sobre o requisito de 5 min:   pack adotado 2,9 vezes   |   LiPo do PC1 1,2 vez
Taxa de descarga no ponto de projeto: C-rate = 18 A / 5,4 Ah = 3,33 C
```

![Gráfico em escala log das duas baterias: autonomia em minutos por corrente em ampères. No ponto de projeto de 18 A, o pack de 5400 mAh dá 14,4 minutos e a LiPo do PC1 dá 5,9 minutos, ambas acima da linha do requisito de 5 minutos](assets/graficos/autonomia-bateria.png)

| Condição | Corrente total (A) | Autonomia, LiPo 2200 mAh | Autonomia, pack 5400 mAh | C-rate do pack |
| :--- | :-: | :-: | :-: | :-: |
| Só a eletrônica, motores desligados | 0,18 | 587 min | 1440 min | 0,03 C |
| Motores a 100 % com as rodas no ar | 0,88 | 120 min | 295 min | 0,16 C |
| Empurrando no limite de aderência (seção 2) | 4,24 | 25 min | 61 min | 0,79 C |
| Projeto: dois motores travados | 18,0 | 5,9 min | 14,4 min | 3,33 C |

A troca da bateria quase triplicou a margem do RFE-02. A LiPo do PC1 atendia ao requisito com apenas 18 % de folga no pior caso, o que não absorveria o envelhecimento das células nem a perda por Peukert. Em contrapartida, o pack 3S3P é mais pesado, e a massa precisa entrar no orçamento de massa de Estruturas.

A condição de 3,33 C exige que as células 18650 suportem pelo menos 18 A / 3 células em paralelo = **6 A por célula** de forma contínua. A especificação de descarga das células usadas não está registrada na compra; ela precisa ser conferida no PC3, porque células de 1C ou 2C não atenderiam ao ponto de projeto.

## 2. Motor: ponto de operação real e corrente esperada

O dimensionamento do PC1 adotou o pior caso, com os dois motores em rotor bloqueado (17 A). Esse caso existe, mas não é o regime típico de um empurrão. A força que a roda transmite ao piso é limitada pela aderência: acima dela, a roda patina, e o motor não chega ao estol.

```
Força de tração máxima (aderência):  F = μ × m × g = 1,5 × 3,0 × 9,81 = 44,1 N
Torque por motor no limite:          T = F × R / 2 = 44,1 × 0,0275 / 2 = 0,607 N·m = 6,19 kgf·cm
Força que um motor faria em estol:   F = T_estol / R = 2,94 N·m / 0,0275 m = 107 N por motor
```

O motor, portanto, tem torque sobrando: em estol, cada um empurraria 107 N, mais que o dobro do que a aderência do robô inteiro permite (44,1 N). O limite do empurrão é o atrito, não o motor. O mesmo valor de 6,19 kgf·cm aparece no cálculo de Estruturas, o que confirma a coerência entre as áreas.

Para estimar a corrente nesse ponto, usa-se o modelo linear do motor de corrente contínua, no qual rotação e corrente variam linearmente entre o vazio e o estol. É o modelo usual para motores de ímã permanente, cuja curva de torque cai de forma aproximadamente linear com a rotação (UNIVERSITY OF UTAH, [s. d.]):

```
n(T) = n_vazio × (1 − T / T_estol)
I(T) = I_vazio + (I_estol − I_vazio) × T / T_estol

No limite de aderência (T = 6,19 kgf·cm):
n = 120 × (1 − 6,19 / 30) = 95 rpm
I = 0,35 + (8,5 − 0,35) × 6,19 / 30 = 2,03 A por motor   →   4,24 A no total, com a eletrônica
```

![Dois gráficos do motor 36GP-3530 a 12 V: rotação e corrente em função do torque, pelo modelo linear, com os três pontos de catálogo e a faixa acima de 6,19 kgf·cm sombreada, onde a roda patina](assets/graficos/curva-motor.png)

**Limite do modelo.** O ponto nominal do catálogo (8,2 kgf·cm, 96 rpm, 1,5 A) fica fora da reta: o modelo prevê 87 rpm e 2,58 A. A diferença vem das perdas da caixa de redução, que o modelo linear não representa. O modelo é, portanto, conservador para a corrente (superestima), o que é a direção segura para o dimensionamento. A curva real será levantada no TSTMOT-09 do [plano de motores](plano-testes-motores-drivers.md).

**Consequência para o projeto.** A corrente típica de combate fica em torno de 4,2 A, e não 18 A. Os 18 A continuam valendo como corrente de projeto do fusível, dos condutores e da bateria, porque o travamento mecânico pode acontecer (roda presa contra o adversário ou contra a borda). O que muda é a autonomia realista em combate: cerca de 1 hora com o pack adotado.

## 3. Fusível (RFE-09)

O RFE-09 pede fusível acima da corrente máxima de operação e abaixo da capacidade de curto da bateria. A prática usual em circuitos de corrente contínua é a regra dos 125 %: a corrente nominal do fusível deve ser pelo menos 1,25 vez a corrente contínua da carga, para evitar a abertura por fadiga térmica, e **não pode ultrapassar a capacidade de corrente do condutor que ele protege** (VIOX, 2025; JEFFERSON LAB, [s. d.]). O PC1 adotou esse fator (1,25 a 1,5) e chegou a 22,5 A, escolhendo um fusível de 25 A. O esquemático do protótipo, porém, registra um fusível de 20 A.

| Fusível | Relação com 18 A | Fator do PC1 (1,25 a 1,5) | Abaixo do BMS de 40 A |
| :--- | :-: | :-: | :-: |
| 20 A | 1,11 | Não atende | Sim |
| 25 A | 1,39 | Atende | Sim |

Com 20 A, o fusível opera com apenas 11 % de folga sobre a corrente de travamento dos dois motores. Em teoria, ele não atende à margem de 25 %.

**Decisão da coordenação de Eletrônica (17/10/2026):** o fusível de 20 A fica no circuito do PC2 e será trocado na entrega final. Há duas justificativas para manter o de 20 A até lá:

1. O firmware não usa o Wi-Fi do ESP32, então a eletrônica consome menos que os 250 mA adotados no dimensionamento.
2. As rodas derrapam muito antes do estol. Pela seção 2, a corrente típica ao empurrar é de 4,2 A, cerca de um quarto da de projeto, e os 18 A só aparecem com a roda travada mecanicamente.

A troca segue como pendência para o PC3. Os condutores do circuito final já foram dimensionados para os 25 A (seção 6). A coordenação com o BMS está correta nos dois casos: o fusível abre antes da proteção de 40 A do BMS. A escolha do fusível amarra a bitola dos condutores, verificada na seção 6.

## 4. Reguladores (RFE-04)

O RFE-04 exige que o regulador de 3,3 V suporte o pico de consumo com margem mínima de 50 %.

```
Margem = capacidade / carga − 1

Buck MP1584 (12 → 5 V):        2,0 A / 0,37 A − 1 = 441 %
Linear AMS1117 (5 → 3,3 V):    1,0 A / 0,13 A − 1 = 669 %   →   atende ao RFE-04 (≥ 50 %)

Dissipação no linear:   P = (5,0 − 3,3) V × 0,13 A = 0,22 W
Elevação de temperatura (encapsulamento SOT-223, θJA ≈ 90 °C/W):   ΔT = 0,22 × 90 ≈ 20 °C
```

Com a temperatura ambiente de 30 °C, a junção ficaria perto de 50 °C, muito abaixo do limite de 125 °C do componente. As tensões medidas nos dois reguladores (5,015 V e 3,286 V) confirmam que eles operam dentro da regulação.

**Por que um regulador linear depois do buck.** O conversor chaveado (buck) é eficiente para baixar de 12 V para 5 V, mas produz ondulação na frequência de chaveamento. Sensores ópticos e de distância e a lógica dos drivers são sensíveis a esse ruído. Por isso, a coordenação de Eletrônica acrescentou um regulador linear de 5 V para 3,3 V depois do buck: o linear atenua a ondulação que vem da entrada e entrega um barramento de 3,3 V limpo. O custo é a dissipação calculada acima (0,22 W), pequena porque a corrente de 3,3 V é baixa. É a mesma lógica do RFE-03, que pede barramentos de potência e de lógica desacoplados.

**Componente do buck.** O dimensionamento do PC1 propôs o MP1584. Na montagem, segundo a coordenação de Eletrônica, foi usado o conversor buck que já estava disponível com a equipe; o esquemático do protótipo o registra como LM2596. Os dois cumprem a mesma função neste projeto (12 V para 5 V com folga de corrente: 0,37 A de carga contra 2 A do MP1584 e 3 A do LM2596), então a troca não altera nenhum cálculo desta página.

## 5. Estágio de potência (RFE-20)

O RFE-20 pede margem mínima de 30 % sobre a corrente de rotor bloqueado de cada motor. Adotando a capacidade contínua do módulo IBT-2 com o dissipador de fábrica (20 A), e não o pico de 43 A do chip:

```
Margem = 20 A / 8,5 A = 2,35   (135 % de margem)   →   atende ao RFE-20 (≥ 30 %)
Corrente máxima admissível pelo critério:   20 / 1,30 = 15,4 A
```

O valor de 8,5 A é de catálogo. O TSTMOT-10 vai medir a corrente real; se ela passar de 15,4 A, o requisito é reprovado.

**Medição pela via 2 (pinos de corrente do BTS7960).** O plano prevê ler a corrente pelos pinos `R_IS` e `L_IS` quando não houver alicate amperímetro. O BTS7960 injeta nesses pinos uma corrente proporcional à da carga, com razão típica k = 8500. Com um resistor de 1 kΩ para o terra:

```
V_IS = (I_carga / 8500) × 1000 Ω
```

| Corrente no motor (A) | V_IS com 1 kΩ (V) | Contagens no ADC de 12 bits (3,3 V) |
| :-: | :-: | :-: |
| 0,5 | 0,059 | 73 |
| 1,0 | 0,118 | 146 |
| 2,0 | 0,235 | 292 |
| 8,5 | 1,000 | 1241 |
| 15,4 | 1,812 | 2248 |

A faixa de interesse cabe no ADC sem saturar, e o limite de reprovação (15,4 A) corresponde a 1,81 V. Na placa do robô, os pinos IS não estão ligados ao ESP32 (mapa de pinos do firmware, tag `v0.5-pc2`), então essa leitura é feita na bancada, com o multímetro nos pinos do módulo. A razão k varia de peça para peça, por isso o plano manda calibrar em três pontos (0,5, 1 e 2 A) contra o multímetro antes de aplicar a reta ao ensaio de bloqueio.

## 6. Condutores (RFE-28)

O RFE-28 exige que os condutores sejam dimensionados por corrente e por queda de tensão. A coordenação de Eletrônica definiu as bitolas no documento do circuito final, separando o circuito em quatro trechos pela corrente que cada um conduz:

| Trecho | Bitola | Corrente máxima no trecho |
| :--- | :-: | :--- |
| Bateria, fusível e chave geral (trecho de 25 A) | 12 AWG | Corrente nominal do fusível de 25 A |
| Potência dos motores e dos drivers | 16 AWG | Estol de um motor, 8,5 A |
| Alimentação do circuito final (entrada do buck) | 18 AWG | Eletrônica refletida em 12 V, 0,31 A |
| Lógica na placa (sinais e 3,3 V) | 26 AWG | Toda a lógica, 0,37 A no pior caso |

A verificação usa 0,5 m de condutor (ida e volta) em cada trecho, comprimento que deve ser conferido na montagem final, e a capacidade usual para fiação de chassi em ar livre:

```
ΔV = I × R × L        ΔV% = ΔV / 12,47 V
```

| Bitola | Seção (mm²) | Resistência (mΩ/m) | Capacidade em fiação de chassi (A) | Corrente no trecho (A) | Folga de corrente | Queda em 0,5 m |
| :--- | :-: | :-: | :-: | :-: | :-: | :-: |
| 12 AWG | 3,31 | 5,21 | 41 | 25 | 1,64 × | 0,065 V (0,52 %) |
| 16 AWG | 1,31 | 13,17 | 22 | 8,5 | 2,59 × | 0,056 V (0,45 %) |
| 18 AWG | 0,823 | 20,95 | 16 | 0,31 | 52 × | 0,003 V |
| 26 AWG | 0,129 | 133,9 | 2,2 | 0,37 | 5,9 × | 0,025 V (0,75 % de 3,3 V) |

São três verificações:

1. **Corrente.** Todas as bitolas suportam a corrente do próprio trecho com folga, a menor delas de 1,64 vez no trecho de 25 A.
2. **Queda de tensão.** Todas ficam abaixo de 1 %, contra o limite usual de 3 %.
3. **Coordenação com o fusível.** O trecho comum em 12 AWG (41 A) suporta a corrente nominal do fusível de 25 A, então o fusível protege esse condutor. Os ramais dos motores em 16 AWG (22 A) ficam abaixo dos 25 A do fusível, situação prevista na prática de circuitos de motor (NEC, artigo 430): o condutor do ramal é dimensionado pela corrente do motor, com pelo menos 125 % dela (1,25 × 8,5 = 10,6 A, contra 22 A), e o fusível a montante cuida do curto-circuito. Como o motor não consegue puxar mais que a corrente de estol, o ramal não sofre sobrecarga contínua acima de 8,5 A.

**Conclusão:** o dimensionamento do circuito final atende ao RFE-28 por análise. Uma versão anterior desta seção, feita só com o fio de 18 AWG da planilha de compras, recomendava 14 AWG no trecho comum; o 12 AWG adotado supera essa recomendação. Falta a inspeção no robô montado.

## 7. PWM dos motores

O firmware gera o PWM pelo periférico LEDC do ESP32, a 20 kHz (acima da faixa audível) com 10 bits de resolução.

```
Contagens por período:   80 MHz / 20 kHz = 4000   →   resolução máxima de 11 bits (2^11 = 2048 ≤ 4000)
Resolução adotada:       10 bits (0 a 1023)        →   cabe com folga
Passo de tensão:         12,47 V / 1023 = 12,2 mV por contagem
Tensão média na saída:   V = duty × V_barramento
```

A tabela é a referência teórica para o TSTMOT-09 (curva de duty contra rotação). A rotação em vazio é estimada pela proporção com a tensão, a partir dos 120 rpm a 12 V; a zona morta do motor, que o ensaio vai medir, não está representada.

| Duty (%) | Contagem (10 bits) | Tensão média (V) | Rotação em vazio esperada (rpm) |
| :-: | :-: | :-: | :-: |
| 0 | 0 | 0,00 | 0 |
| 15 | 153 | 1,87 | 19 |
| 30 | 307 | 3,74 | 37 |
| 45 | 460 | 5,61 | 56 |
| 60 | 614 | 7,48 | 75 |
| 80 | 818 | 9,98 | 100 |
| 100 | 1023 | 12,47 | 125 |

Os valores de contagem conferem com o log da sessão de 16/10: 20 % deu RPWM 204, 50 % deu 511, 80 % deu 818 e 100 % deu 1023.

## 8. Acionamento dos LEDs pelo 2N2222A (TST-INT-05)

No protótipo U10, cada LED é acionado por um 2N2222A, com 1 kΩ entre o GPIO e a base e 10 kΩ entre a base e o terra. Os LEDs ficam em 5 V, com 330 Ω no vermelho e 220 Ω no verde. O critério do plano de indicadores é a saturação garantida, com relação Ic/Ib de no máximo 15.

```
Corrente de base:   Ib = (3,3 − 0,7) / 1000 − 0,7 / 10000 = 2,53 mA

LED vermelho (Vf ≈ 2,0 V):   Ic = (5,0 − 2,0 − 0,2) / 330 = 8,5 mA    →   Ic/Ib = 3,4
LED verde    (Vf ≈ 2,2 V):   Ic = (5,0 − 2,2 − 0,2) / 220 = 11,8 mA   →   Ic/Ib = 4,7
```

As duas relações ficam bem abaixo de 15, o que garante o transistor saturado (Vce próximo de 0,2 V) com folga para a variação do ganho entre peças. No circuito final, com LEDs de 12 V e resistor interno, a corrente de coletor depende do LED escolhido e precisa ser medida.

## 9. Detecção de borda: distância até parar

A faixa branca da arena tem 200 mm. A pergunta é quanto o robô avança sobre ela, depois que um sensor cruza a borda, até parar.

```
Velocidade máxima:      v = 120 rpm × 2π / 60 × 0,0275 m = 0,346 m/s
Latência no pior caso:  filtro do sensor (0,2 ms) + laço mais lento medido (10,74 ms) = 10,9 ms
Distância na latência:  0,346 × 0,0109 = 3,8 mm
Frenagem (a = μ × g = 14,7 m/s²):   d = v² / (2a) = 0,346² / 29,4 = 4,1 mm
Total:                  7,9 mm, contra uma faixa de 200 mm
```

O robô para em menos de 4 % da largura da faixa, mesmo com o laço no pior tempo medido em hardware. A frenagem real, com o freio ativo do driver, depende do tempo de resposta do motor, que o cálculo considera instantâneo; ainda assim, a folga é grande o suficiente para absorver um tempo de resposta várias vezes maior. O critério do TST-BOR-07 (penetração de no máximo 92 mm) fica, por análise, atendido com margem de mais de dez vezes.

## 10. Adequações de projeto desde o PC1

O plano de ensino pede que o relatório do PC2 apresente as adequações que impactaram a especificação de componentes. Para a Eletrônica e Energia:

| Item | PC1 | PC2 | Situação |
| :--- | :--- | :--- | :--- |
| Bateria | LiPo 3S 2200 mAh, 25 C | Li-ion 18650 3S3P 5400 mAh com BMS 3S de 40 A | Adotada e ensaiada; conferir a taxa de descarga das células (6 A por célula) |
| Microcontrolador | ESP32 | ESP32-S3-N16R8 no robô; ESP32 WROOM-32D nos protótipos | Adotado |
| Sensor de distância | 3 × VL53L1X | 2 × VL53L1X e 1 × VL53L0X no protótipo de 14/10; um módulo VL53L1X queimado | Compra de 2 módulos novos recomendada pela equipe de Software |
| Fusível | 25 A | 20 A no circuito do PC2 | Troca prevista para a entrega final, por decisão da coordenação em 17/10 (seção 3) |
| Buck 12 → 5 V | MP1584 (proposta teórica) | Conversor buck disponível com a equipe, registrado como LM2596 no esquemático | Adotado; mesma função e folga de corrente maior (seção 4) |
| Barramento de 3,3 V | Regulador da placa | Regulador linear externo (AMS1117) depois do buck, para sensores e lógica dos drivers, eliminando o ruído de chaveamento | Adotado e medido (3,286 V) |
| Diagrama unifilar | Previsto | Substituído pelo esquemático geral, por orientação do professor de Energia | Adotado |
| Condutores | Não dimensionados | 12 AWG no trecho de 25 A, 16 AWG na potência dos motores, 18 AWG na alimentação do circuito final e 26 AWG na lógica | Definido pela coordenação no circuito final e verificado na seção 6 |

## Referências

JEFFERSON LAB. **Fuse sizing guide.** Newport News: Thomas Jefferson National Accelerator Facility, [s. d.]. Disponível em: [hallaweb.jlab.org](https://hallaweb.jlab.org/tech/Detectors/public_html/hall_a/miscellaneous_info/ref_fusesizingguide.pdf). Acesso em: 17 out. 2026.

NATIONAL FIRE PROTECTION ASSOCIATION. **NFPA 70: National Electrical Code**, artigo 430 (motores, circuitos de motor e controladores). Quincy: NFPA, 2023.

POWERSTREAM TECHNOLOGY. **American Wire Gauge table and AWG electrical current load limits.** [S. l.], [s. d.]. Tabela de capacidade para fiação de chassi.

UNIVERSITY OF UTAH. **Torque-speed curve of a DC motor.** ME 3200 Mechatronics II Laboratory. Salt Lake City, [s. d.]. Disponível em: [my.mech.utah.edu](https://my.mech.utah.edu/~me3200/labs/torquespeed.pdf). Acesso em: 17 out. 2026.

VIOX ELECTRIC. **How to choose the correct fuse size for your 12V electrical system.** [S. l.], 2025. Disponível em: [viox.com](https://viox.com/choose-fuse-size-12v-system/). Acesso em: 17 out. 2026.

BOYLESTAD, R. L.; NASHELSKY, L. **Dispositivos eletrônicos e teoria de circuitos.** 11. ed. São Paulo: Pearson, 2013.

ESPRESSIF SYSTEMS. **ESP32 Technical Reference Manual: LED PWM Controller.** Xangai: Espressif Systems, 2023.

GRUPO 03. **Dimensionamento do Sistema de Alimentação.** PC1, Eletrônica e Energia. Brasília, 2026.

GRUPO 03. **Sistema de Propulsão.** PC2, Estruturas. Brasília, 2026.

GRUPO 03. **Teste do Circuito de Alimentação PI2.** Elaborado por Guilherme Almeida Quirino. Brasília, 2026.

INFINEON TECHNOLOGIES. **BTS7960 High Current PN Half Bridge: datasheet.** Neubiberg: Infineon Technologies, 2004.

SONGPUWEI. **36GP-3530 Planetary Geared Motor: tabela de características.** 2026.

## Histórico de Versões

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 17/10/2026 | Criação da memória de cálculo do PC2: autonomia com a bateria adotada, ponto de operação do motor, fusível, reguladores, estágio de potência e via 2 de corrente, condutores, PWM, LEDs, distância de parada na borda e adequações de projeto | Arthur Carvalho Leite |
| 1.1 | 17/10/2026 | Decisões da coordenação sobre o fusível e o buck, justificativa do regulador linear depois do buck e observação de que os pinos IS não chegam ao ESP32 no robô | Arthur Carvalho Leite |
| 1.2 | 17/10/2026 | Condutores do circuito final definidos pela coordenação (12, 16, 18 e 26 AWG) e verificados por corrente, queda de tensão e coordenação com o fusível | Arthur Carvalho Leite |
