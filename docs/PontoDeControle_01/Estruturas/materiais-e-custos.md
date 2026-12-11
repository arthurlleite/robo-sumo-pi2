# Materiais e Custos 

**Ponto de Controle:** PC1<br>
**Área:** Estruturas<br>
**Responsáveis:** Fernanda Queiroz, Diego Baracho, Matheus Marques e Paulo Borba

## 1. Introdução

Este relatório consolida a concepção estrutural, o dimensionamento analítico das chapas por resistência dos materiais e o cálculo de seleção dos atuadores de propulsão para um robô de sumô da categoria 3 kg.

Abrange a análise de impacto estática para determinação das espessuras críticas dos painéis (ABS, Alumínio 5052-H32 e Aço SAE 4140), o balanceamento dinâmico de massa e centro de gravidade, a viabilidade de montagem/fabricação em fresadora CNC, a justificativa mecânica de acionamento direto sem eixos intermediários e o dimensionamento dinâmico de torque, RPM e margens de frenagem dos motores elétricos.

## 2. Visão Geral da Estrutura

A arquitetura do robô foi desenvolvida visando máxima resistência diante de impactos frontais, baixo centro de gravidade e boa aderência nas rodas. A figura a seguir apresenta a vista lateral explodida dos componentes mecânicos, além de alguns sensores, ilustrando seus posicionamentos relativos e sentidos de inserção.

![Vista lateral explodida](./assets_estr/vista_lateral_explodida.png)

**Figura 1:** Vista lateral explodida. As setas seguem a direção de montagem de cada peça.

### 2.1 Estratégia de Fabricação e Montagem

A disponibilidade dos materiais condicionou a seleção das espessuras, sendo adotadas chapas de menor espessura, como ABS de 1,5 mm e chapas de PS ou materiais alternativos de 2 mm, além de chapas de alumínio de 1,5 mm. Essas dimensões foram selecionadas em função da disponibilidade imediata desses materiais em estoque junto aos fornecedores.

Como nenhuma das peças estruturais atende aos fatores de segurança mínimos quando fabricada em camada única com as espessuras comerciais disponíveis, será adotada a laminação das placas de ABS por meio de soldagem química com acetona. Esse processo será aplicado exclusivamente às placas de ABS, permitindo obter a espessura necessária para atender aos requisitos estruturais do robô. Já as chapas de alumínio serão empregadas em camada única, sendo utilizadas nas rampas.

### 2.2 Sistema de Fixação dos Painéis

Devido à natureza dinâmica dos carregamentos e impactos aos quais a estrutura estará submetida, serão empregados fixadores passantes, conforme o arranjo apresentado a seguir.

![Vista lateral explodida](./assets_estr/fixacao_paineis.png)

**Figura 2:** Fixação padrão dos painéis: parafuso passante com arruela de aba larga e porca do lado
oposto

### 2.3 Critério de escolha dos materiais

**ABS preto na estrutura**
- O limite de 3000 g é teto: estrutura leve vira lastro que se posiciona onde interessa (1248 g livres, todos atrás do eixo motriz).
- Carga distribuída e branda, pior caso é de aproximadamente 150 N de colisão frontal.
- Rigidez vem da caixa, não do material: painéis soldados com acetona formam monocoque.
- Corte rápido na fresadora.
- Preto é funcional: evita reflexão parásita nos sensores (VL53L1X e TCRT5000).

**Alumínio 5052-H32 nas rampas**
- Interface de contato: carga pontual contra o piso e contra o adversário, não distribuída.
- As janelas de sensor são concentradores de tensão no meio da face de impacto, em ABS trincariam a partir do canto.
- Modo de falha melhor: plasticidade.
- Custo em massa desprezível: as duas rampas somam 63 g.
- 5052-H32 e não 6061-T6: o 6061-T6 quase não existe no mercado em chapa fina.

**Aço só no fio de ataque**
- Requisito diferente: dureza superficial contra abrasão.
- Aço nas rampas não seria ideal: 261 g adicionais na dianteira e no topo deslocam o centro de massa 10 mm para a frente e tiram aproximadamente 5 N das rodas motrizes.

### 2.4 Justificativa do Acionamento Direto

Optou-se pelo acionamento direto dos motores, extremamente comum em robôs de sumô, sem a utilização de eixos intermediários passantes. Um eixo passante ocuparia um volume útil considerável no compartimento interno, comprometendo o arranjo dos componentes eletrônicos e da bateria.

Com o acionamento direto, são eliminados acoplamentos, mancais e elementos de travamento, componentes que constituem pontos potenciais de falha sob impacto.

Sem eixos adicionais, a roda motriz opera em balanço acoplada diretamente no eixo de saída da caixa de redução, transmitindo o peso da seção traseira e os choques radialmente à haste do motor. Conforme folha de dados do fabricante, a carga radial máxima admissível no eixo de saída é de 3,0 kgf. Com 4 rodas apoiando o robô de 3 kgf, o carregamento nominal estático médio é de 0,75 kgf por roda (25% do limite do fabricante). Como impactos severos geram picos dinâmicos superiores, adota-se um suporte envolvente de fixação estrutural fornecido pelo fabricante do motor para amarração rígida das caixas redutoras diretamente no chassi.

## 3. Cálculo Estrutural e Dimensionamento

### 3.1 Objetivo e Hipóteses

Determinar a espessura mínima de cada painel a partir do carregamento dinâmico convertido em esforço estático equivalente. Adota-se um critério de segurança uniforme para todo o conjunto, equilibrando a redução de massa com a estabilidade elástica. A análise trata os painéis sob flexão simples por formulações clássicas de vigas e placas.

### 3.2 Casos de Carregamento

Em conformidade com as regras da competição, armas ativas rotativas, projéteis e martelos são proibidos. Logo, o choque frontal inelástico entre dois veículos de 3,0 kg na velocidade nominal de 1,5 m/s rege o carregamento. A variação da quantidade de movimento (impulso $J$) é expressa por:

$$J = m \Delta v = 3{,}0 \times 1{,}5 = 4{,}5\ \text{N}\cdot\text{s}$$

A força média decorrente se relaciona diretamente com o tempo de contato ($\Delta t$):

| Tempo de contato | Força média |
|---|---:|
| 10 ms — contato metal contra metal | 450 N |
| 20 ms | 225 N |
| 30 ms | 150 N |
| 40 ms | 112 N |

**Força de Projeto Adotada: F = 300 N.** Se assume o cenário de choque plástico de 30 ms de duração associado a um fator de pico dinâmico igual a 2 aplicado sobre o valor médio. Essa força é aplicada a qualquer painel frontal/externo diretamente exposto.

Para o assoalho, o esforço adotado provém da queda após a rampa ser levantada. Se considera um coeficiente de impacto vertical de 5g sobre os componentes nele fixados: lastro (1141 g), motores (430 g), bateria (185 g) e circuitos eletrônicos (190 g), totalizando 1,95 kg. A força peso dinâmica vertical resulta em:

$$W = 1{,}95 \times 5 \times 9{,}81 = 95{,}65\ \text{N} \implies \text{Adota-se } W = 98\ \text{N}$$

### 3.3 Propriedades dos materiais

| Material | E (GPa) | σₑ (MPa) | ρ (g/cm³) |
|---|---:|---:|---:|
| ABS extrudado | 2,3 | 40 | 1,04 |
| PSAI (alternativa) | 2,0 | 25 | 1,04 |
| PLA (impresso 3D - alt.) | 3,5 | 50 | 1,24 |
| Al 5052-H32 | 69 | 193 | 2,68 |
| Al 6061-T6 (alternativa) | 69 | 276 | 2,70 |
| Aço ASTM A36 (alternativa) | 200 | 250 | 7,85 |
| Aço Inox AISI 304 (alternativa) | 193 | 215 | 8,00 |
| SAE 4140 beneficiado | 205 | 655 | 7,85 |

Coeficiente de Poisson do ABS adotado: $\nu = 0{,}35$.

### 3.4 Modelagem Matemática dos Painéis

![Vista lateral explodida](./assets_estr/modelos_calculo.png)

<p align="center"> A Figura 3 ilustra as condições de contorno adotadas para cada seção do robô. </p>

As formulações de flexão, módulo de resistência ($Z = bh^2/6$) e momento de inércia ($I = bh^3/12$) utilizadas são:

$$\sigma = \frac{M}{Z}, \qquad M_{\text{biapoiada}} = \frac{WL}{8}, \qquad M_{\text{balanço}} = FL$$

$$\delta_{\text{biapoiada}} = \frac{5WL^3}{384EI}, \qquad \delta_{\text{balanço}} = \frac{FL^3}{3EI}$$

#### Critério Unificado de Dimensionamento (FS ≥ 2)

Todas as peças foram dimensionadas para **FS = 2**, com três regras aplicadas igualmente:

1. **Tensão:** $\sigma \le \sigma_e / 2$, contra o escoamento e não contra a ruptura, já que deformação permanente já inviabiliza a peça.
2. **Flecha funcional:** onde a deformação tem limite físico, o mesmo fator se aplica à folga disponível, $\delta \le \text{folga}/2$.
3. **Recortes:** janelas e rasgos que cruzam a seção de momento máximo são descontados da largura ($b$).

Isolando a espessura $t_{\min}$ na condição de tensão limite:

$$t_{\min} = \sqrt{\frac{6M}{b \, (\sigma_e / 2)}}$$

A espessura calculada é então arredondada para a próxima chapa comercial.

### 3.5 Dimensionamento por Componente

#### Chão / Assoalho

Dimensões de 188 × 198 mm, sob carregamento vertical W = 98 N e folga de 2,0 mm ao solo ($\delta_{\text{adm}} \le 1{,}0$ mm). Pelo critério de resistência estática, $t_{\min} = 1{,}87$ mm. A rigidez à flexão governa. Para apoio em 4 bordas com placa simplesmente apoiada:

$$\delta = 0{,}00406 \frac{q a^4}{D}, \quad \text{onde} \quad D = \frac{E h^3}{12(1-\nu^2)}$$

| Espessura | Apoio em 2 bordas — Flecha (mm) | Apoio em 2 bordas — FS | Apoio em 4 bordas — Flecha (mm) | Apoio em 4 bordas — FS |
|---|---:|---:|---:|---:|
| 3 mm | 8,28 | 0,24 | 2,26 | 0,88 |
| 4 mm | 3,49 | 0,57 | 0,96 | **2,09** |
| 5 mm | 1,79 | 1,12 | 0,49 | 4,09 |
| 6 mm | 1,03 | 1,93 | 0,28 | 7,07 |

Sem apoio nas quatro bordas, seria necessária uma espessura de 6,07 mm. Parafusando-se o assoalho nas quatro extremidades (laterais, tampo traseiro e estrutura da rampa dianteira), a espessura de 4,0 mm atende com flecha de 0,96 mm e FS = 2,09.

**Mínimo: 4 mm, condicionado à fixação nas 4 bordas.**

#### Tampo Traseiro

Painel de 200 × 70 mm apoiado nas 4 bordas. O vão governante é de 70 mm, gerando $M = \frac{FL}{8} = \frac{300 \times 70}{8} = 2625$ N·mm. O pico de momento fletor ocorre na linha média, onde 3 aberturas de resfriamento (30 + 40 + 30 = 100 mm) reduzem a largura útil para b = 100 mm.

| Espessura | b útil (mm) | σ (MPa) | FS |
|---|---:|---:|---:|
| 2 mm | 100 | 39,4 | 1,02 |
| 3 mm | 100 | 17,5 | **2,29** |

$t_{\min} = 2{,}81$ mm. **Adota-se chapa comercial de 3,0 mm.**

#### Tampo Superior (Cima)

Dimensões de 200 × 121,5 mm apoiado nas 4 margens. Vão curto de 121,5 mm, $M = 4556$ N·mm. A presença de 3 rasgos de alívio térmico (3 × 15 mm) reduz a largura para b = 155 mm.

| Espessura | σ (MPa) | FS |
|---|---:|---:|
| 2 mm | 44,1 | 0,91 |
| 3 mm | 19,6 | **2,04** |

$t_{\min} = 2{,}97$ mm. **Adota-se chapa comercial de 3,0 mm.**

#### Rampa Superior (Alumínio 5052-H32)

Recebe os esforços frontais diretos. Na linha de centro encontram-se 3 recortes para os sensores VL53L1X (3 × 12 mm), reduzindo a largura resistente de 200 mm para 164 mm.

| Condição de Apoio | 1,0 mm | 1,2 mm | 1,5 mm |
|---|---:|---:|---:|
| Apoio apenas nas 2 laterais (L = 200 mm) | FS = 0,27 | FS = 0,39 | FS = 0,61 |
| Apoio em todas as 4 bordas (L = 63,7 mm, b = 164 mm) | **FS = 2,21** | FS = 3,18 | FS = 4,97 |

Sob fixação em 4 bordas, $t_{\min} = 0{,}95$ mm. **Adota-se espessura comercial de 1,0 mm.**

> **Requisito de projeto:** a Rampa Cima deve ser parafusada ao longo das quatro bordas. Aumentar a espessura não compensa a falta de apoio.

#### Rampa Inferior (Alumínio 5052-H32)

Trabalha como lâmina frontal em balanço de 37 mm sob ângulo de 14°, inserindo-se sob a base adversária. No caso crítico, suporta o peso integral do oponente (3,0 kg ou 29,4 N) concentrado em 40 mm de contato na extremidade livre.

| Espessura | σ (MPa) | FS | Flecha δ (mm) |
|---|---:|---:|---:|
| 1,0 mm | 163,2 | 1,18 | 2,16 |
| 1,2 mm | 113,3 | 1,70 | 1,25 |
| 1,5 mm | 72,5 | **2,66** | 0,64 |
| 2,0 mm | 40,8 | 4,73 | 0,27 |

$$t_{\min} = \sqrt{\frac{6 \times 29{,}4 \times 37}{40 \times (193/2)}} = 1{,}30\ \text{mm}$$

**Adota-se chapa comercial de 1,5 mm** (FS = 2,66 e flecha de 0,64 mm).

#### Tampo Lateral

A seção mais crítica se localiza na seção estreita acima do recorte da cava da roda (altura de $70 - (25{,}5 + 29{,}5) = 15$ mm), transmitindo metade da carga frontal (P = 150 N). Três modos de falha foram calculados:

| Verificação | Condição | t_min |
|---|---|---:|
| Compressão no ligamento | $\sigma = P/(15\,t) \le \sigma_e/2$ | 0,50 mm |
| Esmagamento no furo M3 | 75 N por parafuso | 1,25 mm |
| Flambagem do ligamento | $P_{cr} \ge 2P$ | **2,10 mm** |

Para a flambagem, o ligamento foi tratado como coluna de 15 mm de altura com vão livre igual à corda do arco, 59 mm, engastada nas extremidades (K = 0,5):

$$P_{cr} = \frac{\pi^2 E I}{(K L)^2}, \qquad I = \frac{15\,t^3}{12}$$

| Espessura | Carga Crítica Pcr (N) | FS |
|---|---:|---:|
| 2,0 mm | 261 | 1,74 |
| 3,0 mm | 880 | **5,87** |
| 6,0 mm | 7043 | 46,95 |

**Adota-se espessura de 3,0 mm.**

### 3.6 Resumo

| Peça | Calculado | Comercial | FS | Critério governante |
|---|---:|---:|---:|---|
| Chão | 4,0 mm* | 4 mm | 2,09 | flecha contra folga ao solo |
| Tampo do lado | 2,10 mm | 3 mm | 5,87 | flambagem do ligamento |
| Tampo do cima | 2,97 mm | 3 mm | 2,04 | flexão com rasgos |
| Tampo de trás | 2,81 mm | 3 mm | 2,29 | flexão com janelas |
| Rampa Cima | 0,95 mm* | 1,0 mm | 2,21 | flexão com janelas |
| Rampa Baixo | 1,30 mm | 1,5 mm | 2,66 | flexão em balanço |

*\* Condicionado à fixação nas quatro bordas.*

### 3.7 Limitações da Análise Estrutural

- Análise estática equivalente. O tempo de contato de 30 ms é estimado, não medido.
- Modelos de viga e placa. Os recortes que cruzam a seção de momento máximo foram descontados da largura, mas a concentração de tensão nos cantos dos recortes não foi calculada.
- Propriedades do ABS variam com fabricante e com a temperatura. Os valores adotados são típicos de chapa extrudada à temperatura ambiente.
- Fadiga não foi verificada. Para a duração de uma competição, o número de ciclos é baixo o suficiente para que escoamento seja o critério dominante.

## 4. Justificativa Individual dos Componentes

| Peça | Material | Justificativa |
|---|---|---|
| Tampo Lateral (2×) | ABS preto extrudado, 3 mm | **Escolha:** Carrega os arcos de roda e os apoios de eixo. O critério governante é a flambagem do ligamento de 15 mm acima do arco de roda; com 3 mm (FS=5,87). **Descartados:** O *PSAI* foi descartado por ter menor tensão de escoamento (σₑ = 25 MPa), exigindo chapa de 4 mm. O *PLA* perdeu por ser frágil ao impacto. Aço e Alumínio foram descartados por adicionarem massa desnecessária na estrutura lateral. |
| Chão | ABS preto extrudado, 4 mm | **Escolha:** Recebe os suportes de motor, o lastro e os TCRT5000. O critério governante é a flecha contra a folga ao solo de 2 mm: com 4 mm e fixação nas quatro bordas, a flecha fica em 0,96 mm (FS=2,09). **Descartados:** O *PSAI* não atinge a rigidez necessária sem aumentar a espessura para 5 mm. O *Alumínio 5052-H32* (2 mm) entregaria excelente rigidez, porém adicionaria ~110 g no fundo do robô, comprometendo o orçamento de massa. |
| Tampo Superior | ABS preto extrudado, 3 mm | **Escolha:** Só fecha e ventila. Os 3 mm poupam massa no ponto mais alto do robô, o que baixa o centro de gravidade sem custo estrutural. **Descartados:** O *Alumínio 5052-H32* (1 mm) adicionaria peso na parte superior sem benefício estrutural, elevando o CG. O *PLA* perdeu pelo risco de empenamento/deformação térmica devido à dissipação de calor dos motores e eletrônica sob o tampo fechado. |
| Tampo Traseiro | ABS preto extrudado, 3 mm | **Escolha:** Fechamento menos exposto a impactos diretos. **Descartados:** Usar qualquer liga metálica aqui seria desperdício de massa em uma região de baixo esforço estrutural. |
| Rampa Superior | Al 5052-H32, 1,0 mm | **Escolha:** Absorve impactos frontais diretos. Trabalha como placa de vão curto fixa nas 4 bordas (33 g, FS=2,21). **Descartados:** O *ABS (3 mm)* trincaria nas janelas dos sensores VL53L1X devido à concentração de tensões e pesaria 104 g. O *Aço ASTM A36* (1,0 mm) adicionaria +261 g na extrema dianteira, deslocando o CG 10 mm para a frente de forma indesejada. |
| Rampa Inferior | Al 5052-H32, 1,5 mm | **Escolha:** Lâmina em balanço a 14°. Excelente tenacidade e ductilidade (amassa em vez de fraturar subitamente). **Descartados:** O *Al 6061-T6* perdeu por menor disponibilidade comercial em chapas finas (≤1,5 mm) e maior tendência à trinca por fadiga sob dobra. O *Inox AISI 304* traria alta resistência, porém sua densidade (8,00 g/cm³) tornaria a rampa pesada, sobrecarregando a parte frontal. |
| Suporte sensor (3×) | ABS preto, barra 20 × 20 | **Escolha:** Usinado em fresa a partir de barra sólida. **Descartados:** A impressão em *PLA/PETG* foi descartada para manter a padronização do processo de usinagem. |
| Fio de aço | SAE 4140 beneficiado, barra chata 25 × 5 | **Escolha:** Peça de sacrifício submetida a contato contínuo contra o piso e a rampa adversária (30 HRC, σₑ = 655 MPa). **Descartados:** O *Aço ASTM A36* (σₑ = 250 MPa) e o *Inox 304* (σₑ = 215 MPa) perderam por apresentarem baixa dureza e limite de escoamento muito inferior; amassariam e desgastariam rapidamente na primeira colisão, exigindo trocas constantes entre as rodadas. |
| Roda (4×) | Comercial, ∅55 × 18, furo ∅6 | Roda pronta de borracha macia dispensa usinar cubo, tornear molde e moldar silicone. O ∅55 mantém os 2 mm de folga no arco R29,5 do modelo. As duas traseiras são motrizes e montam direto no eixo do motor. |
| Mancais dianteiros | Eixo ∅6 h6 + 2 × 686ZZ por roda | As duas rodas da frente são livres, então precisam girar sobre eixo fixo. Cada cubo recebe dois rolamentos 686ZZ (6 × 13 × 5), o que exige abrir o furo do cubo de ∅6 para ∅13 — operação de torno em peça comprada. Bucha lisa desgasta e cria folga lateral, que desalinha a roda. |
| Fixadores | Parafuso M3 + arruela + porca | Ver Figura de fixação dos painéis. A porca trabalha contra a face do painel; rosca cortada direto no ABS arranca sob impacto repetido. |

## 5. Estimativa de Massa

As massas foram calculadas integrando o volume das peças no modelo CAD e suas respectivas massas específicas: ABS (1,04 g/cm³), Alumínio 5052 (2,68 g/cm³) e Aço 4140 (7,85 g/cm³). Os itens comprados prontos (rodas, motores, bateria, eletrônica) são valores de catálogo, com incerteza da ordem de ±10%.

| Conjunto | Material | Massa (g) |
|---|---|---:|
| Tampo do lado (2 × 15) | ABS 3 mm | 29 |
| Chão | ABS 4 mm | 155 |
| Tampo do cima | ABS 3 mm | 65 |
| Tampo de trás | ABS 3 mm | 37 |
| Suporte sensor (3×) | ABS usinado | 4 |
| Rampa Cima | Al 5052, 1,0 mm | 33 |
| Rampa Baixo | Al 5052, 1,5 mm | 30 |
| Fio de aço | SAE 4140, 25 × 5 | 196 |
| Rodas (4 × 60) | comercial | 240 |
| Eixo dianteiro, rolamentos e anéis | aço | 38 |
| Motores 37D (2 × 215) | — | 430 |
| Bateria | — | 450 |
| PCI, drivers, sensores e cabeamento | — | 190 |
| Parafusaria, porcas e arruelas | inox | 120 |
| **Subtotal** | | **2017** |
| **Lastro disponível** | chumbo ou aço | **983** |
| **Massa total** | | **3000** |

1. **Conforto de Lastro (983 g):** A estrutura leve permite uma margem que tolera até erro nas massas estimadas, garantindo que o limite regulamentar estrito de 3000 g seja atingido na pesagem. Como o veículo adota tração puramente traseira, este lastro denso deve ser concentrado no plano Y < 41 mm (entre o painel traseiro e o arco da roda traseira), maximizando a força normal nas rodas trativas e impedindo que as rodas motrizes patinem.
2. **Otimização do Fio de Aço:** A barra de sacrifício frontal de SAE 4140 representa 196 g (mais de 11% de toda a massa estrutural) situada no ponto de maior balanço dianteiro. Substituir a barra de 25 × 5 mm por uma de 20 × 4 mm reduz a massa frontal para 126 g sem perda de função. Isso viabiliza a migração de 70 g diretamente da dianteira alta para o lastro baixo traseiro, aumentando a força útil de tração.

## 6. Dimensionamento e Seleção do Sistema de Propulsão

A escolha do motor foi feita buscando atender alguns critérios, que serão discutidos a seguir.

### 6.1 Critérios de Torque e Aceleração

O torque mínimo necessário para projetar o robô para a frente com a maior aceleração possível é determinado a partir de um sistema de equações que representa o equilíbrio das forças e dos momentos atuantes no conjunto robô-solo. A força responsável pela aceleração longitudinal do robô é a força de atrito estático exercida pelo solo sobre as rodas motrizes. Dessa forma, o torque fornecido pelo motor deve ser suficiente para gerar a força de tração necessária, sem exceder o limite de aderência entre as rodas e o solo. Caso esse limite seja ultrapassado, ocorre o escorregamento das rodas, fazendo com que parte do torque disponível não seja convertida em força de tração e reduzindo a eficiência da propulsão. Assim, a condição ideal de projeto corresponde ao limite de aderência, no qual a força de tração atinge o valor máximo de atrito estático sem que ocorra deslizamento. A equação a seguir descreve essa condição ideal:

$$T_{\text{motor}} = T_{\text{atrito}} = R \cdot P \cdot \mu$$

Onde R é o raio da roda, P é o peso correspondente à massa máxima do robô e μ é o coeficiente de atrito piso–pneu adotado como μ = 1,5.

$$T_{\text{motor total}} = 132\text{,}4 \, \text{N}\cdot\text{cm}$$

Sendo a tração distribuída entre 2 motores, o carregamento por atuador é:

$$T_{\text{motor unit}} = \frac{132{,}4}{2} = 66{,}2\ \text{N}\cdot\text{cm} \approx 6{,}24\ \text{kgf}\cdot\text{cm}$$

Para garantir operação contínua sem superaquecimento térmico da armadura nem sobrecarga dos enrolamentos, aplica-se um fator de segurança de 1,25:

$$T_{\text{continuo req}} = 6{,}24 \times 1{,}25 = 7{,}8\ \text{kgf}\cdot\text{cm}$$

Qualquer motor que opera continuamente acima deste valor opera dentro do requisito de torque contínuo (Hibbeler, 2017).

### 6.2 Disputa entre carrinhos

Outro parâmetro importante é a capacidade do motor de disputar com outros carrinhos, para este caso considera-se que ambos estejam parados e exercendo forças um no outro. Nesta condição a força máxima que o carrinho pode exercer muda a depender de sua geometria e da geometria de seu adversário. Uma estimativa grosseira seria considerar o peso dos dois carrinhos somados para a abordagem, dobrando o peso e assim, o torque. O torque de travamento da caixa (*stall*) dos motores combinados deve superar:

$$T_{\text{stall unit}} \ge 2 \times 7{,}8 = 15{,}6\ \text{kgf}\cdot\text{cm}$$

### 6.3 Critérios de Velocidade de Rotação (RPM)

A terceira e última característica utilizada para a escolha do motor é o valor de RPM. Para essa determinação foi idealizado um limite superior e um inferior. O limite inferior diz respeito ao tempo necessário para o carrinho cruzar a diagonal da arena, equivalente a 3,11 m. É estabelecido um tempo máximo de travessia total de 10 s. A rotação angular da roda pode ser encontrada por:

$$\omega = \frac{v}{R} = 10{,}37\ \text{rad/s}$$

Em RPM esse valor equivale a 99,3 RPM (Norton, 2013). Arredondando, o limite inferior se torna 100 RPM.

Para evitar a saída involuntária da arena durante manobras de varredura ou aproximação, a velocidade linear máxima do robô não deve fazer com que o veículo percorra uma distância superior à margem de frenagem de segurança, estabelecida como 3 cm, durante a janela de latência de detecção da ponte H com o solo, que é de 50 ms. Para esse tempo a velocidade máxima permitida seria de 60 cm/s o que, para a roda utilizada, equivale a 191 RPM. Assim, a margem de RPM (x) do motor deve estar entre o intervalo:

$$100\ \text{RPM} < x < 191\ \text{RPM}$$

### 6.4 Motor Selecionado e Confronto de Desempenho

Com base nas restrições dimensionadas, foi selecionado o motor **12V Motor 36GP-3530**.

**Especificações Técnicas do Motor Selecionado**
- **Tensão Nominal:** 12 V
- **Velocidade Angular de Saída:** 120 RPM
- **Torque de Carga Contínuo:** 8,2 kgf·cm
- **Torque de Bloqueio (Stall):** 30,0 kgf·cm

Algumas informações adicionais sobre o comportamento deste motor em comparação com os requisitos fornecidos e com o contexto da competição são apresentadas:

**Validação dos Parâmetros Dinâmicos do Robô**

- **Velocidade Máxima Linear:**
  $$v = \omega R = 37{,}7\ \text{cm/s}$$
- **Tempo Real de Travessia Diagonal da Arena:**
  $$t = \frac{3{,}11\ \text{m}}{0{,}377\ \text{m/s}} = 8{,}2\ \text{s} \quad (< 10\ \text{s})$$
- **Deslocamento durante a Latência da Ponte H (50 ms):**
  $$d = 37{,}7\ \text{cm/s} \times 0{,}05\ \text{s} = 1{,}89\ \text{cm} \approx 1{,}9\ \text{cm} \quad (< 3{,}0\ \text{cm})$$
- **Margem de Torque Contínuo Utilizada:**
  $$\frac{T_{\text{demanda}}}{T_{\text{motor}}} = \frac{6{,}24\ \text{kgf}\cdot\text{cm}}{8{,}2\ \text{kgf}\cdot\text{cm}} = 76{,}1\% \approx 76\%$$
- **Margem de Torque em Stall:** O torque de stall de 30,0 kgf·cm supera amplamente os 15,6 kgf·cm exigidos.

## 7. Lista de compras

**Estrutura**

| Item | Especificação | Quantidade |
|---|---|---|
| Chapa de ABS preto | 610 × 300 × 1.5 mm | 2 folhas |
| Chapa de ABS preto | 100 × 50 × 2 mm | 1 folha |
| Barra de ABS preto | 20 × 20 mm | 100 mm |

**Rampa**

| Item | Especificação | Quantidade |
|---|---|---|
| Chapa de alumínio 5052-H32 | 1,5 mm, 250 × 50 mm | 1 |
| Barra chata SAE 4140 beneficiado | 25 × 5 mm | 250 mm |

**Rodas**

| Item | Especificação | Quantidade |
|---|---|---|
| Roda de borracha | ∅55 × 18 mm, furo ∅6 | 4 un |
| Eixo retificado ∅6 h6 | rodas livres dianteiras | 100 mm |
| Rolamento 686ZZ | 6 × 13 × 5 mm | 4 un |
| Anel elástico externo | ∅6 | 4 un |

**Fixação**

| Item | Especificação | Quantidade |
|---|---|---|
| Porca sextavada inox | M3 | 80 un |
| Porca autotravante com nylon | M3 | 30 un |
| Porca sextavada inox | M4 | 20 un |
| Parafuso Allen inox | M3 × 10 | 40 un |
| Parafuso Allen inox | M3 × 16 | 40 un |
| Parafuso Allen inox | M3 × 25 | 20 un |
| Parafuso Allen inox | M4 × 20 | 20 un |
| Arruela de aba larga | M3 | 80 un |
| Arruela de aba larga | M4 | 20 un |
| Trava-rosca média | Loctite 243 | 10 mL |

**Montagem**

| Item | Especificação | Quantidade |
|---|---|---|
| Acetona P.A. | solda química do ABS | 1 L |

**Ferramental e consumíveis de CNC**

| Item | Especificação | Quantidade |
|---|---|---|
| Fresa de 1 corte para plástico | ∅6 mm | 2 un |
| Fresa de 1 corte para plástico | ∅3 mm | 2 un |
| Fresa metal duro para alumínio | ∅4 mm, sem cobertura ou ZrN | 3 un |
| Querosene ou álcool isopropílico | lubrificação no corte do alumínio | 1 L |
| MDF para base sacrificial | 15 mm, 500 × 1000 | 1 |

## Referências

- HIBBELER, Russell Charles. *Dinâmica: Mecânica para Engenharia*. 14. ed. São Paulo: Pearson Education do Brasil, 2017.
- NORTON, Robert L. *Projeto de Máquinas: uma abordagem integrada*. 4. ed. Porto Alegre: Bookman, 2013.
---

# Histórico de Versão

| Versão | Data | Descrição | Responsáveis |
| :--- | :--- | :--- | :--- |
| 1.0 | 26/09/2026 | Criação do artefato de materiais estruturais baseado no PC1. | Letícia Resende |
