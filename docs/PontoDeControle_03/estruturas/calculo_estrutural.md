# Estruturas: Cálculo Estrutural

## 6 Cálculo Estrutural e Dimensionamento

### 6.1 Objetivo e Hipóteses

Verificar os painéis de ACM de 3 mm e determinar a espessura mínima das chapas de alumínio das rampas a partir do carregamento dinâmico convertido em esforço estático equivalente. Adota-se um critério de segurança uniforme para todo o conjunto. As dimensões, os recortes e as condições de fixação de cada peça foram retirados do modelo CAD da montagem final, e os painéis são tratados como vigas sob flexão simples.

### 6.2 Casos de Carregamento

Em conformidade com as regras da competição, armas ativas rotativas, projéteis e martelos são proibidos. Logo, o choque frontal inelástico entre dois veículos de 3,0 kg na velocidade nominal de 1,5 m/s rege o carregamento. A variação da quantidade de movimento (impulso $J$) é expressa por:

$$
J = m \Delta v = 3{,}0 \times 1{,}5 = 4{,}5 \ \mathrm{N \cdot s} \quad (12)
$$

A força média decorrente se relaciona diretamente com o tempo de contato ($\Delta t$):

| Tempo de contato | Força média |
|---|---|
| 10 ms — contato metal contra metal | 450 N |
| 20 ms | 225 N |
| 30 ms | 150 N |
| 40 ms | 112 N |

**Força de Projeto Adotada: F = 300 N.** Assume-se o cenário de choque plástico de 30 ms de duração associado a um fator de pico dinâmico igual a 2 aplicado sobre o valor médio. Essa força é aplicada a qualquer painel frontal/externo diretamente exposto.

Para o assoalho, o esforço adotado provém da queda após a rampa ser levantada. Considera-se um coeficiente de impacto vertical de 5g sobre os componentes nele fixados: lastro (1141 g), motores (630 g), bateria (185 g) e circuitos eletrônicos (190 g), totalizando 2,15 kg. A força peso dinâmica vertical resulta em:

$$W = 2{,}146 \times 5 \times 9{,}81 = 105{,}26\ \text{N} \Longrightarrow \text{Adota-se } W = 106\ \text{N} \tag{13}$$

O lastro de 1141 g é o previsto no projeto do PC2. O lastro instalado no robô final tem 400 g ([Fabricação, seção 7.1](fabricacao.md#71-chassi)), o que leva a $1{,}405 \times 5 \times 9{,}81 = 68{,}9$ N. A verificação do assoalho com 106 N fica, portanto, a favor da segurança.

### 6.3 Modelagem Matemática dos Painéis

A Figura 6 ilustra as condições de contorno adotadas para cada seção do robô.


<img src="../imagens/figura6.png" alt="Três modelos de viga: assoalho biapoiado com carga distribuída w, rampa superior apoiada nas laterais com carga distribuída w e rampa inferior engastada em balanço com carga F na ponta" style="display:block; margin:0 auto; width:100%; max-width:640px; aspect-ratio:16/10; object-fit:contain">

<p align="center"><strong>Figura 6: Modelos adotados para cada painel.</strong></p>


> - Assoalho: biapoiada, carga distribuída $w$
> - Rampa superior: apoiada nas laterais, carga distribuída $w$
> - Rampa inferior: em balanço, carga $F$

As formulações de flexão, módulo de resistência ($Z = bh^2/6$) e momento de inércia ($I = bh^3/12$) utilizadas são:

$$\sigma = \frac{M}{Z}, \qquad M_{biapoiada} = \frac{WL}{8}, \qquad M_{balanço} = FL$$

$$\delta_{biapoiada} = \frac{5WL^3}{384EI}, \qquad \delta_{balanço} = \frac{FL^3}{3EI}$$

**Modelo do ACM como Painel Sanduíche**

O ACM de 3 mm é formado por duas peles de alumínio de $t_f = 0{,}3$ mm e um núcleo de polietileno de 2,4 mm, espessura de pele coerente com a massa por área de 3,8 kg/m². Nesse arranjo, as peles resistem à flexão e o núcleo apenas as mantém afastadas e transmite o cisalhamento. Por isso o painel não é calculado como chapa maciça: a rigidez e a tensão saem das peles, separadas pela distância $d = t - t_f = 2{,}7$ mm entre seus planos médios.

$$
\sigma_f = \frac{M}{b \, t_f \, d}, \qquad (EI)_{\mathrm{ACM}} = \frac{E_f \, t_f \, d^2}{2} \, b = 75\,452 \, b \ \mathrm{N \cdot mm^2}, \qquad \tau_{\text{núcleo}} = \frac{V}{b \, d} \quad (14)
$$

com $E_f = 69$ GPa e $\sigma_e = 135$ MPa das peles. Em relação ao cálculo como chapa maciça com o módulo da Tabela 1, o modelo sanduíche resulta em rigidez cerca de cinco vezes maior e em tensão de flexão 1,85 vez maior, de modo que nenhum dos dois efeitos pode ser desprezado.

**Critério Unificado de Dimensionamento (FS ≥ 2)**

Todas as peças foram dimensionadas para FS = 2, com três regras aplicadas igualmente:

1. **Tensão:** $\sigma \leq \sigma_e/2$, contra o escoamento e não contra a ruptura, já que deformação permanente já inviabiliza a peça.
2. **Flecha funcional:** onde a deformação tem limite físico, o mesmo fator se aplica à folga disponível, $\delta \leq \text{folga}/2$.
3. **Recortes:** janelas e rasgos que cruzam a seção de momento máximo são descontados da largura ($b$).

Para as rampas de alumínio, isolando a espessura na condição de tensão limite:

$$t_{min} = \sqrt{\frac{6M}{b\,\sigma_{adm}}}, \qquad \sigma_{adm,Al} = 96{,}5\ \text{MPa} \tag{15}$$

e a espessura calculada é arredondada para a próxima chapa comercial. Para o ACM, cuja espessura é fixa em 3 mm, verifica-se $\sigma_f \leq \sigma_{adm,ACM} = 67{,}5$ MPa.

### 6.4 Dimensionamento por Componente

#### 6.4.1 Assoalho

Dimensões de 194 × 172 mm. No modelo CAD, o assoalho é fixado aos painéis laterais e ao painel traseiro por cantoneiras, e a borda frontal fica livre. Adota-se uma viga biapoiada entre os painéis laterais ($L$ = 194 mm, $b$ = 172 mm), o que desconsidera o apoio traseiro e corresponde à flecha na borda livre. A carga é $W$ = 106 N e a folga ao solo é de 2,0 mm ($\delta_{adm}$ = 1,0 mm).

| Verificação | Valor | FS |
|---|---|---|
| Momento, $M = WL/8$ | 2570,5 N·mm | — |
| Tensão nas peles, $\sigma_f$ | 18,5 MPa | 7,32 |
| Flecha, $\delta = 5WL^3/(384EI)$ | 0,78 mm | 2,58 |
| Cisalhamento no núcleo | 0,11 MPa | — |

A flecha governa. O ACM de 3,0 mm atende, com FS = 2,58 em relação à folga ao solo.

#### 6.4.2 Painel Traseiro

Painel de 200 × 85 mm, fixado nas quatro bordas (painéis laterais, assoalho e painel superior). O vão governante é a altura de 85 mm, com $M = FL/8 = 300 \times 85/8 = 3187{,}5$ N·mm. Na faixa das três janelas de ventilação (30 + 40 + 30 = 100 mm), a largura útil é $b$ = 100 mm.

| Verificação | Valor | FS |
|---|---|---|
| Tensão nas peles, $\sigma_f$ | 39,4 MPa | 3,43 |
| Cisalhamento no núcleo | 0,56 MPa | — |

O ACM de 3,0 mm atende.

#### 6.4.3 Painel Superior

Painel de 200 × 114 mm, com dois recortes (110 × 55 mm e 45 × 35 mm) e um furo de ∅18 mm. No modelo CAD, ele é fixado aos painéis laterais e ao painel traseiro, e a borda frontal fica livre. Nessa condição, o painel trabalha como viga biapoiada entre os painéis laterais ($L$ = 194 mm), e a seção central cruza o recorte de 55 mm, restando $b$ = 114 − 55 = 59 mm.

| Fixação | M (N·mm) | σf (MPa) | FS |
|---|---|---|---|
| Atual: laterais e traseira ($L$ = 194, $b$ = 59) | 7275 | 152,2 | 0,89 |
| Com a borda frontal fixada ($L$ = 114, $b$ = 90) | 4275 | 58,6 | 2,30 |

> **Pendência de projeto:** com a fixação atual, o painel superior não atende (FS = 0,89). Fixando também a borda frontal, ou reduzindo o recorte de 110 × 55 mm, o ACM de 3 mm passa a atender (FS = 2,30 com a borda frontal fixada).

#### 6.4.4 Rampa Superior (Alumínio 5052-H32)

Chapa de 200 × 81,9 mm (comprimento medido no declive), inclinada a cerca de 48°, com três janelas de 10×9 mm para os sensores VL53L1X. No modelo CAD, a rampa é fixada apenas nas bordas laterais, por duas cantoneiras de cada lado, com as linhas de parafusos a 180 mm uma da outra. Nessa condição ela trabalha como viga biapoiada entre as laterais ($L$ = 180 mm), com a largura descontada da janela central ($b$ = 81,9 − 9 = 72,9 mm) e $M = FL/8 = 6750$ N·mm.

| Espessura | σ (MPa) | FS |
|---|---|---|
| 1,5 mm | 246,9 | 0,78 |
| 2,0 mm | 138,9 | 1,39 |
| 2,5 mm | 88,9 | 2,17 |
| 3,0 mm | 61,7 | 3,13 |

Com a fixação atual, $t_{min}$ = 2,40 mm. Se a rampa for fixada nas quatro bordas, o vão governante passa a ser o comprimento no declive ($L$ = 81,9 mm, $b$ = 200 − 3 × 10 = 170 mm), e a chapa de 1,5 mm atende com FS = 4,01 ($t_{min}$ = 1,06 mm).

> **Pendência de projeto:** o requisito de fixação nas quatro bordas, estabelecido no PC1, não está atendido no modelo CAD atual. Com a fixação apenas nas laterais, a chapa de 1,5 mm não atende (FS = 0,78).

#### 6.4.5 Rampa Inferior (Alumínio 5052-H32)

Trabalha como lâmina frontal inclinada a 20°, em balanço de 24,8 mm entre a linha de parafusos e a ponta, inserindo-se sob a base adversária. No caso crítico, suporta o peso integral do oponente (3,0 kg ou 29,4 N) concentrado em 40 mm de contato na extremidade livre.

| Espessura | σ (MPa) | FS | Flecha δ (mm) |
|---|---|---|---|
| 1,0 mm | 109,4 | 1,76 | 0,65 |
| 1,2 mm | 76,0 | 2,54 | 0,38 |
| 1,5 mm | 48,6 | 3,97 | 0,19 |
| 2,0 mm | 27,3 | 7,06 | 0,08 |

$$t_{min} = \sqrt{\frac{6 \times 29{,}4 \times 24{,}8}{40 \times 96{,}5}} = 1{,}06\ \text{mm} \tag{16}$$

Verifica-se também o impacto frontal de projeto ($F$ = 300 N), aplicado na ponta e distribuído na largura de 200 mm da lâmina, como nos demais painéis expostos. Com a inclinação de 20°, a componente normal à lâmina é $300 \sin 20° = 102{,}6$ N, que gera $M$ = 2545 N·mm e $\sigma$ = 33,9 MPa em 1,5 mm (FS = 5,69). A componente ao longo da lâmina, de 282 N, produz compressão de apenas 0,94 MPa. O peso do oponente concentrado continua sendo o caso governante.

Adota-se chapa comercial de 1,5 mm (FS = 3,97 e flecha de 0,19 mm).

#### 6.4.6 Painel Lateral

No modelo CAD, o painel lateral tem 85 mm de altura e a cava da roda tem raio de 29,5 mm, com centro a 25,5 mm da base. A seção crítica é o ligamento acima da cava, com altura de 85 − (25,5 + 29,5) = 30 mm, que transmite metade da carga frontal ($P$ = 150 N). O ligamento é idealizado como coluna de seção 30 × 3 mm em ACM e comprimento livre $L$ = 59 mm, com $P_{cr} = \pi^2 (EI)_{ACM}/(KL)^2$.

| Verificação | Valor | FS |
|---|---|---|
| Flambagem, extremidades engastadas ($K$ = 0,5) | $P_{cr}$ = 25 671 N | 171 |
| Flambagem, extremidades articuladas ($K$ = 1) | $P_{cr}$ = 6 418 N | 42,8 |
| Compressão nas peles, $P/(2\,h\,t_f)$ | 8,3 MPa | 16,2 |

A compressão nas peles governa. O ACM de 3,0 mm atende com folga.

### 6.5 Resumo

| Peça | Espessura | FS | Critério governante |
|---|---|---|---|
| Assoalho | ACM 3 mm | 2,58 | flecha contra a folga ao solo |
| Painel lateral | ACM 3 mm | 16,2 | compressão nas peles do ligamento |
| Painel traseiro | ACM 3 mm | 3,43 | flexão na faixa das janelas |
| Painel superior | ACM 3 mm | 0,89\* | flexão com a borda frontal livre |
| Rampa superior | Al 5052-H32 1,5 mm | 0,78\* | flexão com apoio só nas laterais |
| Rampa inferior | Al 5052-H32 1,5 mm | 3,97 | flexão em balanço |

\* Pendência de projeto: não atende com a fixação atual do modelo CAD. Com a borda frontal do painel superior fixada, FS = 2,30; com a rampa superior fixada nas quatro bordas, FS = 4,01.

### 6.6 Limitações da Análise Estrutural

- **Análise estática equivalente.** O tempo de contato de 30 ms é estimado, não medido.
- **Modelos de viga e placa.** Os recortes que cruzam a seção de momento máximo foram descontados da largura, mas a concentração de tensão nos cantos dos recortes não foi calculada.
- O ACM foi modelado como sanduíche com peles de 0,3 mm, valor inferido da massa por área; convém confirmar a espessura das peles com o fornecedor. Falhas locais do núcleo, como esmagamento sob os parafusos e enrugamento das peles, não foram verificadas.
- O impacto frontal na rampa inferior foi considerado distribuído na largura da lâmina. Se toda a força de 300 N se concentrar em 40 mm, como num choque de quina, a chapa de 1,5 mm fica com FS = 1,14.
- A rampa superior foi descrita com a inclinação de cerca de 48° do modelo anterior; na configuração final ela é vertical (seção 2). Como o cálculo da seção 6.4.4 já aplica a força de projeto inteira na direção normal à chapa, o resultado vale também para a rampa vertical.
- **Fadiga** não foi verificada. Para a duração de uma competição, o número de ciclos é baixo o suficiente para que escoamento seja o critério dominante.

### 6.7 Justificativa Individual dos Componentes

| Peça | Material | Justificativa |
|---|---|---|
| Painéis laterais, traseiro e superior, assoalho e plataforma intermediária | ACM, 3 mm | Padronização, disponibilidade e usinagem em CNC, dispensando a laminação prevista para o ABS. O modelo equivalente foi atualizado; confirmar sua aplicação ao painel comprado, à geometria atual e às falhas locais. |
| Rampas superior e inferior | Alumínio, 1,5 mm | Contato frontal e com o piso. |
| Rodas motrizes (2) | Silicone Shore A 30 e cubos em PETG; 55 × 20 mm | Fabricação própria para adequar geometria e acoplamento. Duas rodas traseiras motrizes. |
| Rodízio esférico (1) | Comercial | Substituiu as duas rodas livres dianteiras após os testes: apoia a frente com menos contato com o solo e melhorou o controle do robô (seção 2). |
| Suporte do motor (2×) | PETG preto, impressão 3D | Envolve a caixa de redução e prende o motor ao assoalho por 4 parafusos M4 (furos de ∅4,5 mm), aliviando o eixo de saída dos esforços de impacto no acionamento direto. Geometria sob medida para o motor 36GP-3530. |
| Suporte do sensor de borda (4×) | PETG, impressão 3D | Posiciona cada sensor por cima do furo no assoalho, mais simples de imprimir do que de usinar. É fixado com adesivo epóxi. |
| Cantoneiras (38×) | PETG preto, impressão 3D | Unem os painéis em ângulo reto sem depender de rosca no ACM. Impressas, têm a geometria ajustada a cada união e pesam cerca de um terço das metálicas. |
| Fixação | Parafusos M4, porcas e arruelas | Fixação passante para montagem e manutenção. |
| Adesivo epóxi | Bicomponente | Reforça as uniões da estrutura em U (painel traseiro, painéis laterais e assoalho), fixa os cubos das rodas motrizes nos eixos dos motores e prende os suportes dos sensores de distância. |

## Histórico de Versões

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 04/12/2026 | Criação da página | Letícia Resende da Silva |
| 1.1 | 04/12/2026 | Título da página, texto alternativo das figuras e revisão ortográfica | Arthur Carvalho Leite |
| 1.2 | 04/12/2026 | Lastro instalado de 400 g frente ao previsto no cálculo, rampa superior vertical nas limitações e rodízio esférico no lugar das rodas livres na tabela 6.7 | Arthur Carvalho Leite |
