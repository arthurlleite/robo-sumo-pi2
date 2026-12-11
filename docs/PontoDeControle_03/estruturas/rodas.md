# Estruturas: Rodas

## 4 Rodas

As rodas desempenham um papel fundamental no projeto do robô de sumô, uma vez que são responsáveis por transmitir o torque fornecido pelos motores para a superfície da arena por meio das forças de atrito desenvolvidas na região de contato. Dessa forma, suas características geométricas e o material utilizado influenciam diretamente a capacidade de tração e, consequentemente, o desempenho do robô durante o confronto.

Durante o desenvolvimento do projeto, foi estabelecido um diâmetro externo de 55 mm para as rodas. A Figura 5 apresenta o modelo CAD desenvolvido para as rodas, responsáveis pela tração do robô.

<img src="../imagens/figura5.png" alt="Modelo CAD da roda motriz: banda externa de silicone em cinza claro e cubo central em PETG preto com dentes radiais de travamento e furo para o eixo do motor" style="display:block; margin:0 auto; width:100%; max-width:640px; aspect-ratio:16/10; object-fit:contain">

<p align="center"><strong>Figura 5: Modelo CAD da roda motriz</strong></p>


O cubo das rodas possui uma geometria interna compatível com o eixo do motor, permitindo seu acoplamento direto. Para aumentar a segurança dessa conexão, utiliza-se adesivo epóxi bicomponente entre o eixo e o cubo, reduzindo a possibilidade de movimento relativo entre as peças durante o funcionamento. Dessa forma, busca-se evitar o surgimento de folgas e o desgaste do material impresso em 3D, além de reduzir o risco de desprendimento da roda durante a operação.

Além da forma de acoplamento, a geometria externa dos cubos foi desenvolvida de maneira a favorecer a união entre a peça impressa em 3D e o silicone que constitui a região externa da roda. Foram incorporados elementos geométricos que promovem o travamento mecânico do silicone ao redor do cubo, aumentando a área de contato e dificultando o movimento relativo ou o desprendimento entre os materiais durante o funcionamento do robô.

### 4.1 Critério de escolha dos materiais

As Tabelas 2 e 3 apresentam as propriedades aproximadas de alguns dos materiais considerados para a fabricação das rodas do robô.

**Tabela 2:** Propriedades dos filamentos considerados para a fabricação dos cubos

| Material | Resistência à tração (MPa) | Temperatura de transição vítrea (°C) |
|---|---|---|
| PLA | 56 | 55–60 |
| ABS | 44 | 95–105 |
| PETG | 53 | 80–85 |
| ASA | 48 | 100–105 |

**Tabela 3:** Propriedades dos materiais considerados para a fabricação das rodas

| Material | Dureza (Shore A) | Alongamento na ruptura (%) |
|---|---|---|
| Borracha de silicone | 10 | 1000 |
| Borracha de silicone | 20 | 620 |
| Borracha de silicone | 30 | 364 |
| Borracha de poliuretano | 30 | 1000 |
| Borracha de poliuretano | 40 | 660 |

Para a fabricação dos cubos das rodas, optou-se pelo PETG devido à sua combinação de resistência mecânica, resistência ao impacto e facilidade de impressão 3D. Essas características são importantes, uma vez que os cubos são responsáveis por transmitir o torque dos motores às rodas e devem suportar os esforços mecânicos durante o combate. Além disso, o PETG apresenta menor tendência ao empenamento durante a impressão quando comparado ao ABS e ao ASA.

Para a superfície das rodas, foi escolhida a borracha de silicone Shore A 30, devido à sua capacidade de deformação e à necessidade de proporcionar boa aderência ao piso da arena. Essa dureza foi considerada adequada por permitir a deformação da superfície de contato sem comprometer excessivamente a sustentação da roda. Além disso, como o robô será utilizado em uma única competição, a durabilidade a longo prazo não constitui um dos principais critérios de seleção.


## Histórico de Versões

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 04/12/2026 | Criação da página | Letícia Resende da Silva |
| 1.1 | 04/12/2026 | Título da página, texto alternativo das figuras e revisão ortográfica | Arthur Carvalho Leite |
