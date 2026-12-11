# 2 Projeto Mecânico: Estrutura e Rodas

## 2.1 Visão Geral da Estrutura

A estrutura do robô foi projetada com o objetivo de proporcionar elevada resistência a impactos frontais, manter um centro de gravidade baixo e garantir boa aderência das rodas. A Figura 3 apresenta uma vista lateral explodida dos componentes mecânicos e de alguns sensores, evidenciando suas posições relativas e os respectivos sentidos de inserção.

![descrição da imagem](assets/images/Figura3_Vista_lateral_explodida.png){ style="display:block; margin:0 auto; width:100%; max-width:640px; aspect-ratio:16/10; object-fit:contain" }

<p align="center"><strong>Figura 3: Vista lateral explodida. As setas seguem a direção de montagem de cada peça.</strong></p>

Componentes identificados na Figura 3:

| Componente | Qtd. | Material / Especificação |
|---|---|---|
| Painel superior | 1 | ACM preto 3 mm |
| Plataforma intermediária | 1 | ACM preto 3 mm |
| Painel traseiro | 1 | ACM preto 3 mm |
| Painel lateral | 2 | ACM preto 3 mm |
| Cantoneira | 38 | aço zincado, M4 |
| Suporte do motor | 2 | PETG preto, impressão 3D, com motor 36GP-3530 |
| Assoalho | 1 | ACM preto 3 mm |
| Sensor de borda | — | TCRT5000 |
| Suporte da roda livre | 2 | PETG preto, rolamento 626Z |
| Rampa superior | 1 | Al 5052-H32 1,5 mm |
| Suporte do sensor de distância | 3 | PETG, impressão 3D |
| Sensor de distância | 3 | VL53L1X |
| Rampa inferior | 1 | Al 5052-H32 1,5 mm |
| Roda motriz | 2 | ∅55 × 20, silicone Shore A 30, cubo em PETG |
| Roda livre | 2 | ∅55 × 20, silicone Shore A 30, cubo em PETG |

## 2.2 Sistema de Fixação dos Painéis

Devido à natureza dinâmica dos carregamentos e impactos aos quais a estrutura estará submetida, serão empregados fixadores passantes, conforme o arranjo apresentado na Figura 4.

![descrição da imagem](assets/images/Figura4_Corte_esquematico.png){ style="display:block; margin:0 auto; width:100%; max-width:640px; aspect-ratio:16/10; object-fit:contain" }

<p align="center"><strong>Figura 4: Corte esquemático da união entre painéis de ACM por cantoneira interna, parafusos M4 passantes, arruelas e porcas. Desenho ilustrativo, sem escala.</strong></p>

A escolha pela fixação passante se deve à maior confiabilidade da união mecânica, uma vez que o aperto é realizado pelo conjunto parafuso e porca, sem depender de roscas no ACM. Além disso, a utilização de arruelas permite distribuir a carga sobre uma área maior do painel, reduzindo a concentração de tensões. A abertura de roscas diretamente no ACM não é adequada devido à baixa resistência do núcleo, enquanto a utilização de insertos roscados exige espessura e resistência suficientes para garantir uma fixação segura.

As cantoneiras permitem a união dos painéis em ângulo reto, contribuindo para manter o alinhamento e a estabilidade geométrica do chassi. As abas fornecem superfícies de apoio para a fixação e permitem transmitir esforços entre os painéis, sem depender de roscas nas bordas das chapas de ACM. Além disso, essa solução facilita a montagem e a desmontagem da estrutura para acesso aos componentes internos.

## 2.3 Critério de Escolha dos Materiais da Estrutura

A Tabela 1 apresenta as propriedades de alguns dos materiais considerados para a fabricação das peças do robô.

**Tabela 1: Propriedades mecânicas dos materiais considerados para a estrutura**

| Material | E (GPa) | σe (MPa) | ρ (g/cm³) |
|---|---|---|---|
| ACM [6] | 6,2 | 135 | 1,27 |
| ABS extrudado | 2,3 | 40 | 1,04 |
| PSAI | 2,0 | 25 | 1,04 |
| PLA | 3,5 | 50 | 1,24 |
| Al 5052-H32 | 69 | 193 | 2,68 |
| Al 6061-T6 | 69 | 276 | 2,70 |
| Aço ASTM A36 | 200 | 250 | 7,85 |
| Aço Inox AISI 304 | 193 | 215 | 8,00 |
| SAE 4140 | 205 | 655 | 7,85 |

Foram escolhidos os seguintes materiais para a estrutura:

### ACM 3,0 mm

- **Elevada Rigidez Específica:** O efeito de placa sanduíche confere alto momento de inércia à flexão com massa de apenas 3,8 kg/m² [6].
- **Eliminação de Laminação:** Substitui o processo complexo de colagem/soldagem química de ABS/PSAI, já sendo fornecido pronto na espessura comercial padrão de 3,0 mm [6].
- **Amenização de Ruído:** O acabamento com pintura preta fosca de fábrica impede reflexões parasitas nos sensores IR (TCRT5000) e LiDAR (VL53L1X).
- **Facilidade de Usinagem:** Facilmente usinado em CNC Router convencional.

### Alumínio 5052-H32 nas rampas

- **Interface de contato:** carga pontual contra o piso e contra o adversário, não distribuída.
- As janelas de sensor são concentradores de tensão no meio da face de impacto, em ABS trincariam a partir do canto.
- **Modo de falha melhor:** plasticidade.
- **Custo em massa desprezível:** as duas rampas somam 63 g.
- **5052-H32 e não 6061-T6:** o 6061-T6 quase não existe no mercado em chapa fina.

## 2.4 Projeto das Rodas

As rodas desempenham um papel fundamental no projeto do robô de sumô, uma vez que são responsáveis por transmitir o torque fornecido pelos motores para a superfície da arena por meio das forças de atrito desenvolvidas na região de contato. Dessa forma, suas características geométricas e o material utilizado influenciam diretamente a capacidade de tração e, consequentemente, o desempenho do robô durante o confronto.

Durante o desenvolvimento do projeto, foi estabelecido um diâmetro externo de 55 mm para as rodas.

### 2.4.1 Rodas traseiras (motrizes)

A Figura 5 apresenta o modelo CAD desenvolvido para as rodas traseiras, responsáveis pela tração do robô.

![descrição da imagem](assets/images/Figura5_Rodas_traseiras.png){ style="display:block; margin:0 auto; width:100%; max-width:640px; aspect-ratio:16/10; object-fit:contain" }

<p align="center"><strong>Figura 5: Rodas traseiras.</strong></p>

Nessas rodas, o cubo possui uma geometria interna compatível com o eixo do motor, permitindo seu acoplamento direto. Para aumentar a segurança dessa conexão, pretende-se utilizar resina entre o eixo e o cubo, reduzindo a possibilidade de movimento relativo entre as peças durante o funcionamento. Dessa forma, busca-se evitar o surgimento de folgas e o desgaste do material impresso em 3D, além de reduzir o risco de desprendimento da roda durante a operação.

### 2.4.2 Rodas dianteiras (livres)

A Figura 6 apresenta o modelo CAD para as rodas dianteiras.

![descrição da imagem](assets/images/Figura6_Rodas_dianteiras.png){ style="display:block; margin:0 auto; width:100%; max-width:640px; aspect-ratio:16/10; object-fit:contain" }

<p align="center"><strong>Figura 6: Rodas dianteiras.</strong></p>

A principal diferença em relação às rodas traseiras está na forma de montagem. Enquanto as rodas traseiras são diretamente acopladas aos eixos dos motores e responsáveis pela transmissão do torque, as rodas dianteiras possuem função predominantemente de apoio e devem girar livremente. Para isso, serão utilizados rolamentos alojados no cubo das rodas, juntamente com um suporte fixado à base do robô, apresentado na Figura 7. Essa configuração permite a rotação das rodas dianteiras com menor resistência, sem a necessidade de utilização de motores adicionais.

![descrição da imagem](assets/images/Figura7_Suporte_das_rodas_da_frente.png){ style="display:block; margin:0 auto; width:100%; max-width:640px; aspect-ratio:16/10; object-fit:contain" }

<p align="center"><strong>Figura 7: Suporte das rodas da frente.</strong></p>

### 2.4.3 Ancoragem do silicone ao cubo

Além da forma de acoplamento, a geometria externa dos cubos foi desenvolvida de maneira a favorecer a união entre a peça impressa em 3D e o silicone que constitui a região externa da roda. Foram incorporados elementos geométricos que promovem o travamento mecânico do silicone ao redor do cubo, aumentando a área de contato e dificultando o movimento relativo ou o desprendimento entre os materiais durante o funcionamento do robô.

## 2.5 Critério de Escolha dos Materiais das Rodas

As Tabelas 2 e 3 apresentam as propriedades aproximadas de alguns dos materiais considerados para a fabricação das rodas do robô.

**Tabela 2: Propriedades dos filamentos considerados para a fabricação dos cubos [3]**

| Material | Resistência à tração (MPa) | Temperatura de transição vítrea (°C) |
|---|---|---|
| PLA | 56 | 55–60 |
| ABS | 44 | 95–105 |
| PETG | 53 | 80–85 |
| ASA | 48 | 100–105 |

**Tabela 3: Propriedades dos materiais considerados para a fabricação das rodas [4], [5]**

| Material | Dureza (Shore A) | Alongamento na ruptura (%) |
|---|---|---|
| Borracha de silicone [4] | 10 | 1000 |
| Borracha de silicone [4] | 20 | 620 |
| Borracha de silicone [4] | 30 | 364 |
| Borracha de poliuretano [5] | 30 | 1000 |
| Borracha de poliuretano [5] | 40 | 660 |

Para a fabricação dos cubos das rodas, optou-se pelo PETG devido à sua combinação de resistência mecânica, resistência ao impacto e facilidade de impressão 3D. Essas características são importantes, uma vez que os cubos são responsáveis por transmitir o torque dos motores às rodas e devem suportar os esforços mecânicos durante o combate. Além disso, o PETG apresenta menor tendência ao empenamento durante a impressão quando comparado ao ABS e ao ASA.

Para a superfície das rodas, foi escolhida a borracha de silicone Shore A 30, devido à sua capacidade de deformação e à necessidade de proporcionar boa aderência ao piso da arena. Essa dureza foi considerada adequada por permitir a deformação da superfície de contato sem comprometer excessivamente a sustentação da roda. Além disso, como o robô será utilizado em uma única competição, a durabilidade a longo prazo não constitui um dos principais critérios de seleção.

## Referências

[1] UYDUR, C. C. Assessment of dielectric strength for 3d printed solid materials in terms of insulation coordination. **Applied Sciences**, v. 14, n. 24, p. 11860, 2024. Disponível em: <https://doi.org/10.3390/app142411860>.

[2] Smooth-On. **Dragon Skin Series: Technical Data**. [S.l.]. Acesso em: 10 out. 2026. Disponível em: <https://www.smooth-on.com/product-line/dragon-skin/>.

[3] Smooth-On. **VytaFlex Series: Technical Data**. [S.l.]. Acesso em: 10 out. 2026. Disponível em: <https://www.smooth-on.com/product-line/vytaflex/>.

[4] Serilon. **Chapa de ACM Seribond**. Londrina, PR, s.d. Ficha técnica.


## Responsáveis

| Nomes |
|---|
| Giovana do Carmo|
| Fernanda Queiroz|
| Diego Baracho |
| Matheus Marques|
| Paulo Borba|


## Histórico de Versões

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 16/10/2026 | Criação da página | Letícia Resende da Silva |