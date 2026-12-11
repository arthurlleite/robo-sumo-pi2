# Estruturas: Visão Geral da Estrutura

## 3 Visão Geral da Estrutura

A estrutura do robô foi projetada com o objetivo de proporcionar elevada resistência a impactos frontais, manter um centro de gravidade baixo e garantir boa aderência das rodas. A Figura 3 apresenta uma vista lateral explodida dos componentes mecânicos e de alguns sensores, evidenciando suas posições relativas e os respectivos sentidos de inserção.

<img src="../imagens/figura3.png" alt="Vista lateral explodida com setas de montagem: painel superior, plataforma intermediária, painel traseiro e painéis laterais em ACM, cantoneiras e suportes de motor em PETG, assoalho com sensor de borda, rampas superior e inferior em alumínio, sensor de distância e roda motriz de 55 × 20 mm" style="display:block; margin:0 auto; width:100%; max-width:640px; aspect-ratio:16/10; object-fit:contain">

<p align="center"><strong>Figura 3: Vista lateral explodida. As setas seguem a direção de montagem de cada peça.</strong></p>


> Componentes indicados na figura:
>
> - Painel superior: ACM preto 3 mm
> - Plataforma intermediária: ACM preto 3 mm
> - Painel traseiro: ACM preto 3 mm
> - Painel lateral (2×): ACM preto 3 mm
> - Cantoneira (38×): PETG preto, M4
> - Suporte do motor (2×): PETG preto, impressão 3D, com motor 36GP-3530
> - Assoalho: ACM preto 3 mm
> - Sensor de borda: TCRT5000
> - Rampa superior: Al 5052-H32 1 mm
> - Sensor de distância: VL53L1X (3×)
> - Rampa inferior: Al 5052-H32 3 mm
> - Roda motriz (2×): ∅55 × 20, silicone Shore A 30, cubo em PETG

Na configuração final, duas indicações da figura mudaram. As duas rampas foram dimensionadas e compradas em chapa de alumínio 5052-H32 de **1,5 mm** (seções [6.4.4 e 6.4.5 do Cálculo Estrutural](calculo_estrutural.md)), e não de 1 mm e 3 mm. Dos três sensores de distância, dois são VL53L1X e um é VL53L0X, como registrado na [Integração dos Subsistemas](../Geral/integracao.md). A frente também passou a ter um rodízio esférico no lugar das rodas livres (seção 2).

### 3.1 Sistema de Fixação dos Painéis

Devido à natureza dinâmica dos carregamentos e impactos aos quais a estrutura estará submetida, serão empregados fixadores passantes, conforme o arranjo apresentado na Figura 4.

<img src="../imagens/figura4.png" alt="Corte esquemático da união em L entre o painel lateral e o assoalho de ACM: cantoneira interna em PETG, parafusos M4 passantes com arruelas e porcas nos dois lados" style="display:block; margin:0 auto; width:100%; max-width:640px; aspect-ratio:16/10; object-fit:contain">

<p align="center"><strong>Figura 4: Corte esquemático da união entre painéis de ACM por cantoneira interna impressa em PETG, parafusos M4 passantes, arruelas e porcas. Desenho ilustrativo, sem escala</strong></p>


> Elementos indicados: painel lateral em ACM, cantoneira interna, arruelas, porca, assoalho em ACM, parafusos M4 passantes.

A escolha pela fixação passante se deve à maior confiabilidade da união mecânica, uma vez que o aperto é realizado pelo conjunto parafuso e porca, sem depender de roscas no ACM. Além disso, a utilização de arruelas permite distribuir a carga sobre uma área maior do painel, reduzindo a concentração de tensões. A abertura de roscas diretamente no ACM não é adequada devido à baixa resistência do núcleo, enquanto a utilização de insertos roscados exige espessura e resistência suficientes para garantir uma fixação segura.

As cantoneiras permitem a união dos painéis em ângulo reto, contribuindo para manter o alinhamento e a estabilidade geométrica do chassi. As abas fornecem superfícies de apoio para a fixação e permitem transmitir esforços entre os painéis, sem depender de roscas nas bordas das chapas de ACM. Além disso, essa solução facilita a montagem e a desmontagem da estrutura para acesso aos componentes internos. As cantoneiras são impressas em PETG preto, o que permite ajustar a geometria de cada união e reduz a massa em relação às cantoneiras metálicas comerciais.

O painel traseiro, os dois painéis laterais e o assoalho formam uma estrutura em U, que concentra os esforços de impacto e sustenta os motores e a bateria. Nessas uniões, além dos parafusos, as placas são coladas aos painéis com adesivo epóxi bicomponente. A colagem impede o deslizamento entre as peças quando o aperto dos parafusos afrouxa com a vibração. Antes da aplicação, a pintura do ACM é lixada na região de colagem para garantir a aderência. As demais uniões permanecem apenas parafusadas, mantendo a possibilidade de desmontagem para acesso aos componentes internos.

### 3.2 Critério de escolha dos materiais

A Tabela 1 apresenta as propriedades de alguns dos materiais considerados para a fabricação das peças do robô.

**Tabela 1:** Propriedades mecânicas dos materiais considerados para a estrutura

| Material | E (GPa) | σe (MPa) | ρ (g/cm³) |
|---|---|---|---|
| ACM | 6,2 | 135 | 1,27 |
| ABS extrudado | 2,3 | 40 | 1,04 |
| PSAI | 2,0 | 25 | 1,04 |
| PLA | 3,5 | 50 | 1,24 |
| Al 5052-H32 | 69 | 193 | 2,68 |
| Al 6061-T6 | 69 | 276 | 2,70 |
| Aço ASTM A36 | 200 | 250 | 7,85 |
| Aço Inox AISI 304 | 193 | 215 | 8,00 |
| SAE 4140 | 205 | 655 | 7,85 |

Foram escolhidos os seguintes materiais para a estrutura:

**ACM 3,0 mm**

- **Elevada Rigidez Específica:** O efeito de placa sanduíche confere alto momento de inércia à flexão com massa de apenas 3,8 kg/m².
- **Eliminação de Laminação:** Substitui o processo complexo de colagem/soldagem química de ABS/PSAI, já sendo fornecido pronto na espessura comercial padrão de 3,0 mm.
- **Amenização de Ruído:** O acabamento com pintura preta fosca de fábrica impede reflexões parasitas nos sensores IR (TCRT5000) e nos sensores de distância por tempo de voo (VL53L1X e VL53L0X).
- **Facilidade de Usinagem:** Facilmente usinado em CNC Router convencional.

**Alumínio 5052-H32 nas rampas**

- **Interface de contato:** carga pontual contra o piso e contra o adversário, não distribuída.
- As janelas de sensor são concentradores de tensão no meio da face de impacto, em ABS trincariam a partir do canto.
- **Modo de falha melhor:** plasticidade.
- **Custo em massa desprezível:** as duas rampas somam 63 g.
- **5052-H32 e não 6061-T6:** o 6061-T6 quase não existe no mercado em chapa fina.


## Histórico de Versões

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 04/12/2026 | Criação da página | Letícia Resende da Silva |
| 1.1 | 04/12/2026 | Título da página, texto alternativo das figuras e revisão ortográfica | Arthur Carvalho Leite |
| 1.2 | 04/12/2026 | Espessura final das rampas (1,5 mm), modelos dos sensores de distância e rodízio esférico em relação à Figura 3 | Arthur Carvalho Leite |
