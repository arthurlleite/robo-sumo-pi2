# Teste do Circuito de Alimentação

**Ponto de Controle:** PC2
**Área:** Energia
**Execução dos ensaios:** Pamela Pitombeira de Castro
**Documentação e relatório original:** Guilherme Almeida Quirino
**Instrumento:** multímetro digital Minipa ET-1507B, tensão contínua
**Documento original:** [Teste do Circuito de Alimentação PI2 (PDF)](assets/teste-alimentacao/Teste_Circuito_Alimentacao_PI2.pdf)

---

## 1. Objetivo

Concluída a montagem do circuito de distribuição de energia em placa perfurada, a equipe de Energia realizou uma campanha de ensaios com dois objetivos:

1. verificar se cada estágio da cadeia de alimentação entrega a tensão prevista no [Dimensionamento do Sistema de Alimentação](../../PontoDeControle_01/Eletronica-Energia/dimensionamento-energetico.md);
2. avaliar o comportamento da bateria durante 5 minutos de operação contínua, que é a autonomia mínima exigida pelo RFE-02.

## 2. Cadeia de alimentação ensaiada

O circuito foi energizado pelo pack Li-ion 18650 3S3P de 5400 mAh, que substituiu a bateria LiPo de 2200 mAh especificada no PC1 (ver [Memória de Cálculo do PC2](memoria-de-calculo.md#1-bateria-adotada-recalculo-da-autonomia)).

| Estágio | Componente | Função |
| :--- | :--- | :--- |
| 1 | Pack 3S3P com BMS 3S de 40 A, fusível de lâmina e chave geral | Entrada da distribuição, barramento de 12 V |
| 2 | Regulador chaveado (buck), identificado como MP1584 neste relatório | Reduz o barramento para 5 V |
| 3 | Regulador linear externo de 5 V para 3,3 V | Alimenta os sensores (TCRT5000 e VL53L1X) e a lógica dos drivers |
| 4 | Regulador linear integrado à placa ESP32-S3 | Gera os 3,3 V internos do microcontrolador a partir dos 5 V |

Sobre o estágio 2: o MP1584 foi o conversor proposto no dimensionamento; na montagem, segundo a coordenação de Eletrônica, foi usado o buck que a equipe já tinha, registrado como LM2596 no esquemático. Os dois cumprem a mesma função, e os valores medidos valem para o conversor montado. O estágio 3, linear, foi acrescentado para eliminar o ruído de chaveamento do buck antes dos sensores.

O fusível de lâmina fica em série com o polo positivo, na saída da bateria, e protege a fiação de potência contra curto-circuito. Ele complementa o BMS, que atua contra sobrecarga, descarga profunda e sobrecorrente.

## 3. Medições por estágio

### 3.1 Barramento de 12 V

A primeira medição foi feita na entrada da placa de distribuição, depois do fusível e da chave geral, para avaliar a tensão efetivamente disponível ao circuito e não apenas a dos terminais da bateria. Resultado: **12,47 V**.

![Multímetro indicando 12,47 V medidos na entrada da placa de distribuição, depois do fusível e da chave geral](assets/teste-alimentacao/fig3-barramento-12v.jpg){ width="320" }

O valor é próximo da tensão de plena carga do pack (12,6 V) e bem acima da nominal (11,1 V), o que indica bateria praticamente carregada. A diferença de cerca de 0,13 V em relação a 12,6 V é compatível com o estado de carga e com a queda no fusível, na chave e nas conexões.

### 3.2 Regulador chaveado de 5 V (MP1584)

Na saída do MP1584, ajustado para 5 V: **5,015 V**, desvio de +0,3 % em relação ao nominal.

![Multímetro indicando 5,015 V na saída do regulador chaveado MP1584](assets/teste-alimentacao/fig4-buck-mp1584-5v.jpg){ width="320" }

### 3.3 Regulador linear externo de 3,3 V

Na saída do regulador linear de 5 V para 3,3 V, que alimenta os sensores e a lógica dos drivers: **3,286 V**, desvio de −0,4 %, dentro da faixa de operação dos dispositivos.

![Multímetro indicando 3,286 V na saída do regulador linear externo de 3,3 V](assets/teste-alimentacao/fig5-linear-externo-3v3.jpg){ width="320" }

Como esse regulador é alimentado pela saída de 5 V do buck, a corrente que ele consome é igual à que fornece às cargas de 3,3 V, já contabilizada nos 0,37 A do dimensionamento. A potência dissipada é:

```
P_diss = (V_entrada − V_saída) × I_carga = (5,0 − 3,3) × 0,13 A ≈ 0,22 W
```

Valor compatível com um regulador linear sem dissipador dedicado (o cálculo da margem de corrente está na [Memória de Cálculo](memoria-de-calculo.md#4-reguladores-rfe-04)).

### 3.4 Alimentação da ESP32-S3

Na entrada de alimentação da ESP32-S3: **5,015 V**, idêntico à saída do buck, o que indica queda desprezível na fiação entre o regulador e o microcontrolador. Na saída do regulador linear integrado à placa: **3,329 V**, dentro da faixa de operação do componente (3,0 a 3,6 V).

![Multímetro indicando 5,015 V na entrada de alimentação da placa ESP32-S3](assets/teste-alimentacao/fig6-esp32s3-entrada-5v.jpg){ width="320" }

![Multímetro indicando 3,329 V na saída do regulador integrado da placa ESP32-S3](assets/teste-alimentacao/fig7-esp32s3-linear-3v3.jpg){ width="320" }

## 4. Ensaio de operação contínua de 5 minutos

O sistema foi mantido em operação contínua por 5 minutos, **com a eletrônica de controle energizada e os motores desligados**. A tensão do barramento passou de 12,50 V para 12,47 V:

```
ΔV      = 12,50 − 12,47 = 0,03 V
ΔV / Δt = 0,03 V / 5 min = 0,006 V/min (0,36 V/h)
```

A corrente não foi medida diretamente. A taxa de descarga foi estimada a partir da corrente da eletrônica calculada no dimensionamento, de 0,18 A refletida no barramento de 12 V:

```
C-rate          = I / C = 0,18 A / 5,4 Ah ≈ 0,033 C
Carga consumida = I × t = 0,18 A × (5/60) h = 0,015 Ah = 15 mAh
Fração do pack  = 15 mAh / 5400 mAh ≈ 0,28 %
Autonomia teórica nesse regime = 5,4 Ah / 0,18 A = 30 h
```

A queda de 0,03 V é coerente com a baixa taxa de descarga, já que, próximo da plena carga, a curva de descarga de células Li-ion é praticamente plana. A resolução do multímetro (0,01 V) é da mesma ordem de grandeza da variação medida, então o resultado deve ser lido qualitativamente.

!!! warning "Limite deste ensaio"
    Este ensaio valida apenas o regime da eletrônica de controle. A condição crítica do projeto, com 18 A nos dois motores em rotor bloqueado (3,3 C), **não foi ensaiada**. Também houve, em 16/10/2026, uma execução de 5 minutos com os dois motores a 100 % (rodas no ar), registrada no [Registro de Testes de Motores e Drivers](registro-testes-motores-drivers.md#3-operacao-continua-de-5-minutos-a-100), sem valores de tensão próprios: a coordenação de Eletrônica confirmou que as medições registradas são as deste documento. A corrente não foi medida em nenhum dos ensaios, por isso a taxa de descarga acima usa o valor teórico. Para o PC3 fica a recomendação de medir a corrente real com o multímetro em série e registrar a tensão do barramento com os motores acionados e sob carga, verificando a queda de tensão e o comportamento do fusível e do BMS nos picos.

## 5. Síntese dos resultados

| Ponto de medição | Tensão esperada | Tensão medida | Desvio | Resultado |
| :--- | :---: | :---: | :---: | :---: |
| Entrada da distribuição (após fusível e chave) | 11,1 a 12,6 V | 12,47 V | Dentro da faixa do pack | Aprovado |
| Saída do buck MP1584 | 5,0 V | 5,015 V | +0,3 % | Aprovado |
| Saída do linear externo | 3,3 V | 3,286 V | −0,4 % | Aprovado |
| Alimentação da ESP32-S3 | 5,0 V | 5,015 V | +0,3 % | Aprovado |
| Linear integrado da ESP32-S3 | 3,3 V | 3,329 V | +0,9 % | Aprovado |
| Barramento após 5 min, motores desligados | Queda desprezível | 12,50 → 12,47 V | −0,03 V | Aprovado (regime da eletrônica) |

Os resultados confirmam que a cadeia de alimentação opera conforme o dimensionamento: o barramento chega à distribuição com queda desprezível, os estágios de regulação entregam tensões muito próximas das nominais e a bateria sustenta o regime da eletrônica praticamente sem perda de tensão.

## 6. Rastreabilidade com os requisitos

| Requisito | O que este ensaio demonstra | Situação no PC2 |
| :--- | :--- | :--- |
| RFE-01 (alimentação embarcada) | Toda a cadeia funciona a partir do pack, sem fonte externa | Aprovado |
| RFE-02 (5 min em carga máxima) | 5 min com a eletrônica, sem os motores; a carga máxima não foi ensaiada | Parcial |
| RFE-03 (barramento de lógica separado) | Barramentos de 5 V e 3,3 V regulados e independentes do de 12 V | Aprovado em vazio; o teste com motores em partida (TSTMOT-14) fica para o PC3 |
| RFE-04 (regulador com margem de 50 %) | Tensões dentro da faixa; a margem é calculada na Memória de Cálculo | Aprovado por análise |
| RFE-07 (chave geral) | A chave está na entrada da distribuição e a medição de 12,47 V foi feita depois dela | Aprovado por inspeção |
| RFE-09 (fusível) | Fusível em série no positivo, na saída da bateria | Instalado; dimensionamento a confirmar (ver Memória de Cálculo) |

## Referências

GRUPO 03. **Teste do Circuito de Alimentação PI2.** Relatório de ensaio da equipe de Energia, com ensaios executados por Pamela Pitombeira de Castro e documento elaborado por Guilherme Almeida Quirino. Brasília, 2026. Disponível em: [PDF](assets/teste-alimentacao/Teste_Circuito_Alimentacao_PI2.pdf).

GRUPO 03. **Dimensionamento do Sistema de Alimentação.** Brasília, 2026. Disponível em: [PC1, Eletrônica e Energia](../../PontoDeControle_01/Eletronica-Energia/dimensionamento-energetico.md).

MINIPA. **ET-1507B: manual de instruções.** São Paulo: Minipa, [s. d.].

## Histórico de Versões

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 17/10/2026 | Publicação do relatório de ensaio do circuito de alimentação de Guilherme Almeida Quirino, com as fotos das medições, a síntese e a rastreabilidade com os requisitos | Arthur Carvalho Leite |
| 1.1 | 17/10/2026 | Crédito da execução dos ensaios a Pamela Pitombeira de Castro e da documentação a Guilherme Almeida Quirino, conforme a coordenação de Eletrônica | Arthur Carvalho Leite |
