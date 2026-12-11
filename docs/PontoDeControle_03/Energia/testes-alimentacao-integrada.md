# Testes do Sistema de Alimentação com o Robô Integrado

**Ponto de Controle:** PC3
**Área:** Energia
**Responsável:** Guilherme Almeida Quirino
**Base:** ensaio de operação contínua com o robô integrado (18/11/2026) e previsão de descarga para uma batalha de 6 minutos

---

## 1. Metodologia

Concluída a montagem do circuito de distribuição de energia, realizou-se um novo ensaio de operação contínua, desta vez com todos os sistemas integrados do robô energizados: a ESP32-S3, os sensores TCRT5000 e VL53L1X, a lógica dos drivers de motor e os reguladores de tensão. Em relação ao [ensaio do PC2](../../PontoDeControle_02/Eletronica-Energia/teste-circuito-alimentacao.md), no qual apenas a eletrônica de controle permaneceu ligada, o objetivo é verificar o efeito da carga adicional sobre a tensão do barramento de 12 V e, a partir dele, prever a descarga da bateria ao longo de uma batalha com duração total de 6 minutos.

A tensão do barramento foi medida em corrente contínua com o multímetro digital Minipa ET-1507B, com o circuito energizado pelo pack Li-ion 18650 3S3P de 5,4 Ah. O tempo foi registrado com o cronômetro de um smartphone, com resolução de centésimos de segundo. Foram feitas duas leituras: uma no início da operação e outra ao final do intervalo de 5 min 02 s.

## 2. Bateria e proteção

O pack é protegido por um BMS 3S de 40 A, que atua contra sobrecarga, descarga profunda e sobrecorrente. Em série com o polo positivo foi instalado um fusível automotivo de lâmina, dimensionado a partir da corrente de *stall* dos dois motores (9,74 A) com fator de margem de 1,25, conforme a Equação 1:

$$
I_{fusível} = I_{stall} \times 1{,}25 = 9{,}74 \times 1{,}25 = 12{,}175\ \text{A} \approx 12\ \text{A} \tag{1}
$$

Adotou-se, portanto, o fusível de 12 A. Sua tensão nominal, de 32 V na maioria dos modelos automotivos, é superior à tensão máxima do pack (12,6 V). A chave geral mecânica (*kill switch*) deve suportar a corrente contínua de operação, tipicamente entre 10 A e 30 A, e picos superiores a 60 A, de modo que seus contatos não colem em caso de sobrecorrente e o desligamento de emergência permaneça garantido.

Quanto ao isolamento da bateria, a solução adotada passou a ser a fita isolante comum, em substituição à fita de Kapton (poliimida) prevista anteriormente. A fita isolante comum, em geral de PVC, cumpre a função de isolamento elétrico entre o pack e o chassi metálico e entre os terminais expostos, além de ser de baixo custo e de fácil aplicação e substituição entre as rodadas. Em contrapartida, sua classe térmica é inferior à da poliimida, tipicamente da ordem de 80 °C, valor que deve ser confirmado na ficha técnica do fabricante. Por esse motivo, recomenda-se manter a bateria afastada de motores e drivers, que geram calor significativo, aplicar a fita em camadas sobrepostas nos pontos de contato com o chassi e verificar sua integridade antes de cada rodada.

!!! warning "Correção: o cálculo do fusível considerou um só motor (ver a seção 7)"
    Os 9,74 A são a corrente de *stall* de **um** motor, e o fusível de 12 A ($9{,}74 \times 1{,}25 = 12{,}2$ A) foi dimensionado como se houvesse um motor só. Com os dois motores, o *stall* chega a 19,48 A e a regra dos 125 % leva a 24,35 A, ou seja, ao fusível de **25 A** da [Memória de Cálculo](../../PontoDeControle_02/Eletronica-Energia/memoria-de-calculo.md#3-fusivel-rfe-09). O robô final usa o fusível de **20 A**, o mesmo do PC2. A [seção 7](#7-verificacao-de-consistencia) traz o recálculo.

## 3. Ensaio de operação contínua com todos os sistemas ligados

As Figuras 1 e 2 mostram as leituras do barramento de 12 V no início e ao final do ensaio. A tensão passou de 12,14 V para 12,04 V, com o cronômetro indicando 05:02,07 na segunda leitura.

<div class="grid" markdown>

![Multímetro Minipa ET-1507B marcando 12,14 V em corrente contínua no início do ensaio](../Geral/assets/ensaios/bateria-inicio-12v14.jpg)

![Cronômetro do celular marcando 5 min 02 s ao lado do multímetro marcando 12,04 V](../Geral/assets/ensaios/bateria-5min-12v04.jpg)

</div>

Figura 1: Tensão do barramento de 12 V no início do ensaio (à esquerda) e Figura 2: após 5 min 02 s com todos os sistemas ligados (à direita). Fonte: equipe, 2026.

A variação de tensão e a taxa de queda, calculadas a partir das leituras, são:

$$
\Delta V = 12{,}14 - 12{,}04 = 0{,}10\ \text{V} \tag{2}
$$

$$
\Delta t = 5\ \text{min}\ 02{,}07\ \text{s} \approx 5{,}035\ \text{min} \tag{3}
$$

$$
\frac{\Delta V}{\Delta t} = \frac{0{,}10\ \text{V}}{5{,}035\ \text{min}} \approx 0{,}0199\ \text{V/min}\ (1{,}19\ \text{V/h}) \tag{4}
$$

No ensaio anterior, com apenas a eletrônica de controle ligada, a queda foi de 0,006 V/min, associada à corrente de 0,18 A estimada no dimensionamento. A taxa atual é, portanto, cerca de 3,3 vezes maior, o que indica um consumo substancialmente superior quando todos os sistemas integrados estão ativos.

Como a corrente não foi medida diretamente, estimou-se seu valor supondo que, na região praticamente plana da curva de descarga das células Li-ion, a taxa de queda de tensão seja proporcional à corrente drenada:

$$
I \approx 0{,}18\ \text{A} \times \frac{0{,}0199}{0{,}006} \approx 0{,}60\ \text{A} \tag{5}
$$

$$
C_{rate} = \frac{I}{C_{bateria}} = \frac{0{,}60\ \text{A}}{5{,}4\ \text{Ah}} \approx 0{,}11\ \text{C} \tag{6}
$$

$$
Q = I \times t = 0{,}60\ \text{A} \times \frac{5{,}035}{60}\ \text{h} \approx 50\ \text{mAh}\ (\approx 0{,}93\ \%\ \text{da capacidade}) \tag{7}
$$

Nessa condição, a autonomia teórica seria de 5,4 Ah / 0,60 A ≈ 9 h. Essa estimativa deve ser interpretada com cautela, por três razões:

1. A resolução do multímetro (0,01 V) implica incerteza de até ±0,02 V sobre a diferença medida, o que equivale a uma faixa de corrente estimada de aproximadamente 0,48 A a 0,71 A.
2. A bateria iniciou este ensaio com tensão menor (12,14 V) do que a do ensaio anterior (12,50 V), isto é, em um estado de carga mais baixo, no qual a curva de descarga é menos plana.
3. A tensão lida sob carga inclui a queda resistiva na fiação, no fusível e na chave, de modo que a proporcionalidade adotada é apenas uma aproximação.

## 4. Cenário de descarga prevista para a batalha de 6 minutos

Para prever o comportamento da bateria em uma batalha de 6 minutos, adotou-se um perfil de corrente composto pela corrente da eletrônica com todos os sistemas ligados ($I_e \approx 0{,}60$ A, obtida na seção 3) somada à corrente dos motores, expressa como fração $k$ da corrente de *stall* dos dois motores (9,74 A):

$$
I(t) = I_e + k(t) \times I_{stall} \tag{8}
$$

O perfil foi construído como seis ciclos idênticos de 60 s, cada um com três fases típicas de uma luta de sumô: busca e aproximação do oponente, empurrão e travamento (motores próximos ao *stall*). Os valores de $k$ são hipóteses de projeto e devem ser substituídos por dados medidos em ensaios com os motores sob carga. A Tabela 1 apresenta as fases e as correntes resultantes.

<p align="center"><strong>Tabela 1: Perfil de corrente adotado em cada ciclo de 60 s.</strong></p>

| Fase | Duração (s) | k | Motores (A) | Corrente total (A) | Taxa (C) |
| :--- | :-: | :-: | :-: | :-: | :-: |
| Busca e aproximação | 30 | 0,30 | 2,92 | 3,52 | 0,65 |
| Empurrão | 20 | 0,70 | 6,82 | 7,41 | 1,37 |
| Travamento (*stall*) | 10 | 1,00 | 9,74 | 10,34 | 1,91 |
| **Média do ciclo** | **60** | **0,55** | **5,36** | **5,95** | **1,10** |

<p align="center">Fonte: autoria própria, 2026.</p>

Integrando a corrente ao longo dos 360 s, obtém-se uma carga consumida de aproximadamente 596 mAh, equivalente a 11,0 % da capacidade de 5,4 Ah, com taxa média de descarga de 1,10 C e pico de 1,91 C. Se esse perfil se repetisse indefinidamente, a bateria sustentaria cerca de 54 min de combate contínuo, o que representa uma margem muito ampla em relação à batalha de 6 minutos.

Como referência, calcularam-se dois limites: o consumo apenas da eletrônica durante os 6 minutos, de cerca de 60 mAh (1,1 %), e a condição crítica do projeto, com corrente constante de 18 A (3,3 C), que consumiria 1800 mAh (33,3 %) no mesmo intervalo. A Figura 3 mostra a corrente de um ciclo do perfil, que se repete seis vezes, e a Figura 4 mostra a capacidade acumulada consumida nos três casos.

![Gráfico de degraus da corrente em um ciclo de 60 s: 3,52 A (0,65 C) na busca e aproximação de 0 a 30 s, 7,41 A (1,37 C) no empurrão de 30 a 50 s e 10,34 A (1,91 C) no travamento de 50 a 60 s. Linha tracejada na média do ciclo, 5,95 A (1,10 C), e linha pontilhada vermelha no fusível de 12 A](assets/corrente-ciclo-batalha.png)

Figura 3: Corrente prevista em um ciclo de 60 s, repetido seis vezes na batalha. Fonte: autoria própria, 2026.

![Gráfico da capacidade consumida, em porcentagem de 5,4 Ah, ao longo de 6 minutos de batalha: a condição crítica de 18 A constantes chega a 33,3 % (1800 mAh), a batalha prevista pelo perfil da Tabela 1 chega a 11,0 % (596 mAh) e somente a eletrônica, a 0,60 A, chega a 1,1 % (60 mAh)](assets/capacidade-consumida-batalha.png)

Figura 4: Capacidade acumulada consumida da bateria durante a batalha de 6 minutos. Fonte: autoria própria, 2026.

O resultado indica que a capacidade da bateria não é o fator limitante: ao final da batalha restariam cerca de 89 % da carga no perfil previsto e 67 % mesmo na condição crítica. O ponto de atenção é a corrente de pico. O valor de 10,34 A no travamento é inferior ao do fusível de 12 A, com margem de aproximadamente 14 %, e muito inferior ao limite de 40 A do BMS. Por outro lado, a margem em relação ao fusível é estreita, e travamentos prolongados ou picos acima do *stall* nominal podem causar sua atuação durante a luta. Observa-se ainda que o modelo não inclui o afundamento da tensão sob carga, devido à resistência interna do pack, que reduz a tensão disponível nos picos e não foi avaliado neste ensaio.

## 5. Síntese dos resultados

<p align="center"><strong>Tabela 2: Comparação entre os ensaios e a previsão de batalha.</strong></p>

| Parâmetro | Ensaio do PC2 (somente eletrônica de controle) | Ensaio do PC3 (todos os sistemas ligados) | Batalha prevista (6 min) |
| :--- | :-: | :-: | :-: |
| Tensão do barramento | 12,50 → 12,47 V | 12,14 → 12,04 V | Não modelada |
| Taxa de queda de tensão | 0,006 V/min | 0,0199 V/min | Não se aplica |
| Corrente | 0,18 A (estimada) | ≈ 0,60 A (estimada) | Média 5,95 A, pico 10,34 A |
| Taxa de descarga | ≈ 0,033 C | ≈ 0,11 C | Média 1,10 C, pico 1,91 C |
| Capacidade consumida | 15 mAh em 5 min | ≈ 50 mAh em 5,035 min | ≈ 596 mAh (11,0 %) |

<p align="center">Fonte: autoria própria, 2026.</p>

Os resultados mostram que, com todos os sistemas integrados ligados, o consumo da eletrônica é cerca de 3,3 vezes superior ao do ensaio anterior, mas ainda baixo frente à capacidade do pack. Na batalha prevista de 6 minutos, a bateria entrega a energia necessária com ampla folga de carga, e a principal restrição passa a ser a corrente de pico em relação ao fusível de 12 A.

## 6. Limitações e continuidade

Os valores de corrente deste documento são estimativas e não medições. Como continuidade, recomenda-se:

1. medir a corrente real com o multímetro em série, com todos os sistemas ligados;
2. registrar a tensão do barramento com os motores acionados e sob carga, verificando o afundamento nos picos;
3. levantar a fração $k$ de cada fase a partir de ensaios de combate simulado, para substituir as hipóteses da Tabela 1;
4. verificar o comportamento do fusível, do BMS e da fita isolante, em especial sua temperatura, após uma sequência completa de 6 minutos.

## 7. Verificação de consistência

Na revisão para a entrega final, a Gerência de Qualidade comparou este documento com o restante da documentação de Energia e Eletrônica. Dois pontos foram encontrados: a corrente usada no dimensionamento do fusível e a condição do ensaio de 5 minutos.

### 7.1 Corrente de *stall* e fusível

| Fonte | *Stall* dos dois motores | Fusível |
| :--- | :-: | :-: |
| [Motores e Drivers (PC1)](../../PontoDeControle_01/Eletronica-Energia/motores-e-drivers.md), catálogo do 36GP-3530 | 8,5 A por motor, **17 A** nos dois | Não se aplica |
| [Memória de Cálculo (PC2)](../../PontoDeControle_02/Eletronica-Energia/memoria-de-calculo.md#3-fusivel-rfe-09) | 18 A (corrente de projeto) | 20 A instalado; **25 A** recomendado para a entrega final |
| Este documento (PC3), como escrito na seção 2 | 9,74 A | 12 A |
| Este documento (PC3), corrigido em 04/12 | 9,74 A por motor, **19,48 A** nos dois | **25 A** pela regra dos 125 %; **20 A** instalado |

Na revisão de 04/12, a Eletrônica confirmou que o cálculo da seção 2 considerou um só motor: os 9,74 A valem por motor. O perfil da Tabela 1, que usou 9,74 A como corrente total dos motores, foi refeito na Tabela 3 com os dois motores (19,48 A) e, para comparação, com o *stall* de catálogo (17 A).

<p align="center"><strong>Tabela 3: Perfil da Tabela 1 recalculado com os dois motores (19,48 A) e com o stall de catálogo (17 A).</strong></p>

| Fase | k | Com 9,74 A (Tabela 1) | Com 19,48 A (dois motores) | Taxa com 19,48 A | Com 17 A (catálogo) |
| :--- | :-: | :-: | :-: | :-: | :-: |
| Busca e aproximação | 0,30 | 3,52 A | 6,44 A | 1,19 C | 5,70 A |
| Empurrão | 0,70 | 7,41 A | **14,24 A** | 2,64 C | 12,50 A |
| Travamento (*stall*) | 1,00 | 10,34 A | **20,08 A** | 3,72 C | 17,60 A |
| Média do ciclo | 0,55 | 5,95 A | 11,31 A | 2,10 C | 9,95 A |
| Consumo em 6 min | | 596 mAh (11,0 %) | 1131 mAh (21,0 %) | | 995 mAh (18,4 %) |

<p align="center">Fonte: cálculo da Gerência de Qualidade com a Equação 8 e os valores de k da Tabela 1.</p>

A conclusão sobre a **bateria não muda**: com os dois motores, a batalha de 6 minutos consome cerca de um quinto do pack (21 %), A taxa de pico, porém, sobe para 3,72 C, cerca de 6,7 A por célula nas três células em paralelo, acima dos 6 A por célula que a [Memória de Cálculo](../../PontoDeControle_02/Eletronica-Energia/memoria-de-calculo.md) já indicava conferir na especificação das células 18650. A conclusão sobre o **fusível muda**: com 12 A, as fases de empurrão e de travamento ficariam acima da corrente nominal, e o fusível poderia abrir no meio da luta.

**Resolução:** o dimensionamento correto é o do PC2. Com os dois motores, a corrente de *stall* é de 19,48 A e a regra dos 125 % leva a 24,35 A, ou seja, ao fusível de 25 A. O robô final usa o fusível de **20 A**, que fica acima do *stall* dos dois motores, mas abaixo da margem de 25 %, a mesma situação já registrada no RFE-09 do PC2. A [Memória de Cálculo](../../PontoDeControle_02/Eletronica-Energia/memoria-de-calculo.md#3-fusivel-rfe-09) lembra que, na prática, as rodas derrapam antes do *stall* e a corrente típica de empurrão fica perto de 4,2 A, o que é coerente com o fusível de 20 A não ter aberto nos testes nem no torneio. A medição de corrente com os motores sob carga (item 2 da seção 6) continua recomendada para fechar a margem.

### 7.2 Condição do ensaio de 5 minutos

As leituras de 12,14 V e 12,04 V são as mesmas fotos da página [Ensaios do Robô Integrado](../Geral/ensaios-robo-integrado.md#3-ensaio-de-bateria-ligada-por-5-minutos), que antes descrevia o ensaio como feito com o robô empurrando uma carga. A equipe de Energia confirmou a condição deste documento: todos os sistemas ligados, **sem os motores sob carga**. A página de Ensaios foi corrigida, e o RFE-02 (5 min em carga máxima) fica como **aprovado por análise**: 14,4 min a 18 A pela [Memória de Cálculo](../../PontoDeControle_02/Eletronica-Energia/memoria-de-calculo.md#1-bateria-adotada-recalculo-da-autonomia) e 11 % a 18 % do pack numa batalha de 6 minutos por esta página. O ensaio com carga máxima continua como recomendação (seção 6).

## Referências

GRUPO 03. **Teste do Circuito de Alimentação (PC2)**, **Memória de Cálculo (PC2)** e **Ensaios do Robô Integrado (PC3)**. Nesta documentação.

GRUPO 03. **Dimensionamento do Sistema de Alimentação (PC1)**. Nesta documentação.

GRUPO 03. **Motores e Drivers (PC1)**. Nesta documentação.

UNIVERSIDADE DE BRASÍLIA. **Desafio: Sumô de Robôs** e **Regulamento de Batalha de PI2**. Brasília, 2026.

## Histórico de Versões

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 02/12/2026 | Ensaio com todos os sistemas ligados, estimativa de corrente, perfil de batalha de 6 min e curvas de descarga (documento de Energia) | Guilherme Almeida Quirino |
| 1.1 | 04/12/2026 | Publicação no site: equações em LaTeX, figuras com texto alternativo faixa de corrente pela incerteza do multímetro recalculada (0,48 a 0,72 A) e Kapton corrigido para poliimida | Arthur Carvalho Leite |
| 1.2 | 04/12/2026 | Verificação de consistência: stall de catálogo (17 A) contra os 9,74 A, efeito no fusível de 12 A e condição do ensaio de 5 min, com o RFE-02 aprovado por análise | Arthur Carvalho Leite |
| 1.3 | 04/12/2026 | Correção confirmada pela Eletrônica: os 9,74 A são por motor; recálculo com os dois motores (19,48 A, 1131 mAh em 6 min) e fusível de 25 A pela regra dos 125 %, com 20 A instalado | Arthur Carvalho Leite |
| 1.4 | 04/12/2026 | Faixa de corrente pela incerteza do multímetro volta a 0,48 a 0,71 A, como no documento original (o limite superior é 0,715 A) | Arthur Carvalho Leite |
