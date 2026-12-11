# Estratégia de Combate v1

- **Ponto de Controle:** PC2
- **Área:** Software
- **Frente responsável:** Integração

<p align="center"><strong>Tabela 1: Responsáveis pelo artefato.</strong></p>

| Integrante | GitLab | Papel neste artefato |
| :--- | :--- | :--- |
| Douglas Marinho Martins | [M4RINH0](https://gitlab.com/M4RINH0) | Elaboração do documento |

<p align="center">Fonte: autoria própria.</p>

## 1. Introdução

Este artefato define a **estratégia de combate** do robô de sumô autônomo do Grupo 03: o que cada estado da [Máquina de Estados](diagrama-maquina-de-estados.md) faz nos motores e o que dispara cada troca de estado durante o round. A Máquina de Estados diz *em que estado* o robô está; este documento diz *como* ele se comporta dentro de cada um.

A ideia geral é simples: **não cair da arena vem sempre em primeiro lugar**, depois **achar o oponente**, e só então **empurrar com tudo**.

**Os 3 sensores de oponente têm papéis diferentes:**

- **Sensores laterais (ESQ e DIR) - "os olhos de longe":** trabalham com a distância máxima para **encontrar** o oponente. Quando um deles vê algo, o robô vira para aquele lado até colocar o oponente na frente.
- **Sensor do centro (CENTRO) - "a mira":** depois que o robô está alinhado, é ele que confirma o alvo e mede a distância até o oponente: longe, o robô vai até ele em velocidade reduzida; **perto** (distância menor), o robô **ataca a 100%**.

**Como é uma luta, passo a passo:**

1. **Início (após os 5 s):** se o oponente já está na frente, ataca direto. Se não, gira procurando.
2. **Procurando:** o robô gira no lugar, em velocidade controlada, porque só enxerga para frente. Se o oponente acabou de sumir, gira para o lado onde ele foi visto por último. Se deu uma volta inteira sem achar nada, anda um pouco e gira de novo para o outro lado.
3. **Achou:** vira até centralizar e parte para cima. Só acelera ao máximo quando tem certeza de onde está o oponente (CENTRO vendo perto); antes disso, anda em velocidade reduzida. Se ficar travado empurrando, muda um pouco o ângulo para tentar tirar o oponente pela lateral.
4. **Chegou na borda:** o robô só percebe a borda quando pelo menos um dos cantos já está em cima da faixa branca, sem aviso de distância. A faixa é larga (20 cm) e o robô só perde se sair totalmente da tábua, então há espaço para reagir: qualquer que seja a situação, ele para tudo, sai da linha (ré ou avanço, conforme o sensor) e gira para voltar ao centro da arena. Depois volta a procurar.
5. **Se algo quebrar:** o robô continua lutando com o que sobrou, mais devagar. Se não tiver mais como confiar na leitura da borda, ele vai para a parada segura.

## 2. Metodologia

A estratégia foi construída sobre os artefatos de Software do PC1, sem alterar estados nem transições da Máquina de Estados: cada comportamento novo é uma **sub-etapa interna** de um estado existente ou um **parâmetro**. Onde a estratégia precisou de algo que o [Diagrama de Classes](../../PontoDeControle_01/Software/diagrama-de-classes.md) não previa, a mudança está registrada na seção 4 (Adequações em relação ao PC1).

As informações físicas (sensores, rodas, motores) vêm dos artefatos das áreas de Eletrônica e Energia e de Estruturas do PC1, complementadas por respostas das áreas durante a elaboração (seção 3.1.5). Os comportamentos são descritos em tabelas de entrada → saída nos motores, para que cada linha vire um caso de teste. Os parâmetros numéricos seguem o formato do `config.h` do firmware e estão no arquivo [`config_estrategia.h`](assets/config_estrategia.h).

O trabalho está dividido em *issues* do GitLab, listadas na Tabela 2 e citadas ao longo do texto.

<p align="center"><strong>Tabela 2: Issues relacionadas à estratégia.</strong></p>

| Issue | Frente | Escopo |
| :--- | :--- | :--- |
| [INT-1](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/92) | Integração | Este documento (definição da estratégia) |
| [INT-2](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/93) | Integração | Implementação de `decidirMovimento` (seção 3.2) |
| [INT-6](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/97) | Integração | Tratamento de falhas e modo degradado (seção 3.6) |
| [INT-7](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/98) | Integração | Implementação da `ManobraFuga` (seção 3.3) |
| [BOR-1](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/74) | Sensor de Borda | Mapeamento dos 4 sensores de borda para o `LadoBorda` (10 valores) |
| [INI-3](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/85) | Sensor Inimigo | Filtro e fusão das leituras dos VL53L1X (descarta leituras acima de `OPONENTE_DIST_MAX_MM`) |

<p align="center">Fonte: autoria própria.</p>

## 3. Desenvolvimento

### 3.1 Escopo e premissas

#### 3.1.1 Estados utilizados

Este documento usa os oito estados do PC1 e as quinze transições do [Diagrama Funcional / Máquina de Estados do PC2](diagrama-maquina-de-estados.md): as treze do PC1 (T01 a T13) e **T14** e **T15**, em que uma falha em `ESPERA` ou em `ATRASO_PARTIDA` leva a `FALHA`, porque o robô ainda não se moveu. A Figura 1 mostra a máquina de estados.

<p align="center"><strong>Figura 1: Máquina de estados do robô (PC2).</strong></p>

![Máquina de estados do PC2: INICIALIZACAO, ESPERA e ATRASO_PARTIDA levando ao estado composto COMBATE (BUSCA, ATAQUE, FUGA_BORDA), com FALHA e PARADA_SEGURA como estados terminais e as transições T14 e T15](assets/diagrama-maquina-de-estados.png)

<p align="center">Fonte: autoria própria.</p>

[Abrir imagem em tamanho original](assets/diagrama-maquina-de-estados.png) · A numeração das transições é a da tabela "Transições" do [Diagrama Funcional / Máquina de Estados](diagrama-maquina-de-estados.md#transicoes).

Os dois estados terminais seguem o PC1 (§3.7 da Máquina de Estados) e estão descritos na Tabela 3.

<p align="center"><strong>Tabela 3: Estados terminais.</strong></p>

| Estado | Quando | Motores |
| :--- | :--- | :--- |
| `FALHA` | Autoteste de `INICIALIZACAO` não passou (T03), inclusive o autoteste dos sensores de borda da seção 3.6.1, ou falha em `ESPERA` ou `ATRASO_PARTIDA` (T14, T15). O robô nunca se moveu | desabilitados |
| `PARADA_SEGURA` | Falha detectada **durante** o `COMBATE` (T11): borda inconsistente persistente (seção 3.3.1), fuga repetida sem sair da borda (seção 3.3.3, regra 5) ou temporizador de segurança expirado (seção 3.6.3) | parados e desabilitados |

<p align="center">Fonte: autoria própria.</p>

O fim do round e a intervenção do juiz **não são eventos da máquina**: são atendidos pela chave geral, que corta a alimentação (§3.8 da Máquina de Estados).

#### 3.1.2 Sensores considerados

A Tabela 4 lista os sensores e os nomes usados neste documento.

<p align="center"><strong>Tabela 4: Sensores considerados.</strong></p>

| Sensor | Quantidade | Nomes neste documento |
| :--- | :--- | :--- |
| Borda (TCRT5000) | 4 | `FL`, `FR` (frente esq/dir), `BL`, `BR` (trás esq/dir) |
| Oponente (VL53L1X ou VL53L0X) | 3 | `ESQ`, `CENTRO`, `DIR` (SE, SC e SD na [Detecção do Inimigo](../../PontoDeControle_01/Eletronica-Energia/deteccao_inimigo.md)) - cone frontal combinado de 75°, não vê lados nem trás. Setores da fusão: ESQ de -37,5° a -12,5°, CENTRO de -12,5° a +12,5° e DIR de +12,5° a +37,5° (ROI 16x16). O firmware aceita o VL53L0X em qualquer posição ([Sensor Inimigo](sensor-inimigo.md), seção 3.8) |

<p align="center">Fonte: autoria própria.</p>

**Convenção de motores:** `(esq, dir)` em % de -100 a +100, positivo = para frente. É o par `velocidadeEsquerda` / `velocidadeDireita` do `ComandoMovimento` do Diagrama de Classes.

#### 3.1.3 Prioridade (vale para qualquer situação)

```
1. PARADA_SEGURA  (falha detectada durante o combate)
2. FUGA_BORDA     (não cair > empurrar)
3. ATAQUE         (oponente visível)
4. BUSCA          (nada visível)
```

A detecção de borda chega por interrupção (ISR de borda, conforme o [Diagrama de Protocolos de Comunicação](../../PontoDeControle_01/Software/diagrama-protocolos-comunicacao.md)) e é tratada pelo laço **no início de cada ciclo, antes de qualquer outra decisão**, o que realiza a transição T09.

#### 3.1.4 Divisão entre INT-2 e INT-7

A Tabela 5 separa o que é decisão pura do que é sequência no tempo.

<p align="center"><strong>Tabela 5: Divisão entre a decisão de movimento e a manobra de fuga.</strong></p>

| Parte | Issue | Natureza | Seção |
| :--- | :--- | :--- | :--- |
| `decidirMovimento` | [INT-2](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/93) | Função pura: entradas → (esq, dir). Sem estado, sem relógio | 3.2 |
| `ManobraFuga` | [INT-7](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/98) | Sequência temporizada (freio, ré, giro, avanço) | 3.3 |

<p align="center">Fonte: autoria própria.</p>

Para `decidirMovimento` continuar pura, como exige o Diagrama de Classes, tudo que depende de tempo chega **como entrada** calculada por quem chama (`Robo`, que executa a máquina de estados), conforme a Tabela 6.

<p align="center"><strong>Tabela 6: Entradas que dependem de tempo.</strong></p>

| Entrada | Quem calcula | Usada em |
| :--- | :--- | :--- |
| `ultimoLadoVisto` (ESQ, DIR ou NENHUM, já expirado após `TEMPO_MEMORIA_ALVO_MS`) | `Robo` | tabela 3.2.1, linha 2 |
| `faseBusca` (GIRO ou AVANCO, e o sentido do giro) | `Robo` | tabela 3.2.1, linha 3 / seção 3.5 |
| `travado` e o lado da variação | `Robo` | seção 3.2.3 |
| `modoDegradado` (velocidades limitadas) | `Robo` | seção 3.6 |

<p align="center">Fonte: autoria própria.</p>

Assim o critério "todas as linhas testadas" da [INT-2](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/93) cobre só a seção 3.2, com testes sem relógio.

#### 3.1.5 Dados confirmados pelas áreas

A Tabela 7 reúne os dados que as outras áreas confirmaram e o impacto de cada um na estratégia.

<p align="center"><strong>Tabela 7: Dados confirmados pelas áreas.</strong></p>

| Área | Informação | Impacto |
| :--- | :--- | :--- |
| Estruturas | Diâmetro da roda: **55 mm** ([Materiais e Custos](../../PontoDeControle_01/Estruturas/materiais-e-custos.md)) | Fecha a conversão rpm → m/s (seção 3.5.2) |
| Estruturas | Raio de giro mínimo: **zero** (giro no próprio eixo, rodas em sentidos opostos) | Todos os giros de fuga e busca são **no lugar** |
| Eletrônica | Motor de **120 rpm** sem carga e **96 rpm** sob carga nominal, sem encoder ([Motores e Drivers](../../PontoDeControle_01/Eletronica-Energia/motores-e-drivers.md)) | Velocidade máxima do robô ≈ 0,35 m/s (seção 3.5.2); tempos de giro só por ensaio |
| Eletrônica | Sensores de borda são de seguidor de linha, **voltados para o chão**: só dão 1 **em cima** da faixa branca, sem alcance para antecipar a borda | O robô sempre reage **já sobre a faixa** (seção 3.3.4) |
| Eletrônica | Faixa branca de **200 mm**. Cruzar a faixa não é derrota: o round só é perdido quando o robô sai completamente da tábua ([Especificação do Sensor de Borda](../../PontoDeControle_01/Eletronica-Energia/sensor-borda-especificacao.md)) | 185 mm de margem para reagir e parar (seção 3.3.4) |
| Eletrônica | Velocidade plena **só com certeza de onde está o oponente**; antes disso, velocidade reduzida | `VEL_ATAQUE_PCT` só com o CENTRO vendo perto (seção 3.2.2) |
| Eletrônica | Sensores de borda **não informam** quando param de funcionar | Falha de borda só é detectável no autoteste ou por leitura inconsistente (seção 3.6.1) |
| Eletrônica | VL53L1X pode informar falha | Base da seção 3.6.2 |
| Sensor Inimigo | VL53L1X em modo Short: *timing budget* de **33 ms** (`OPONENTE_TIMING_BUDGET_MS`), alcance físico de 40 a 1300 mm e limiar de detecção de **800 mm** (`OPONENTE_DIST_MAX_MM`). A fusão da [INI-3](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/85) descarta leituras acima de 800 mm para evitar falsos positivos fora da arena | Define quando um VL53 "vê" o oponente (seção 3.2) e o giro máximo da busca (seção 3.5.2) |
| Eletrônica | Driver pode inverter frente → ré direto, mas com **pico de corrente** | Mantido o freio curto antes de inverter (`TEMPO_FREIO_INVERSAO_MS`) |
| Eletrônica | Calibração dos sensores de borda é **manual, por trimpot** | Entra no checklist antes da luta (`INICIALIZACAO`) |

<p align="center">Fonte: autoria própria, com dados das áreas de Eletrônica e Energia, Estruturas e Sensor Inimigo.</p>

#### 3.1.6 Como a borda é percebida

As premissas sobre a percepção da borda estão na Tabela 8.

<p align="center"><strong>Tabela 8: Premissas sobre a percepção da borda.</strong></p>

| # | Premissa | Consequência para a estratégia |
| :-: | :--- | :--- |
| 1 | Os 4 sensores de borda ficam nos **cantos** do chassi, voltados para o chão, com recuo de 15 mm das faces externas | Cada sensor vigia um canto; o `LadoBorda` diz qual canto ou lado entrou na faixa |
| 2 | A borda só é percebida quando **pelo menos um canto já está em cima da faixa branca**. Não há medição de distância até a borda | O robô não sabe que está chegando, só que já chegou. Toda reação começa com o robô sobre a faixa |
| 3 | A faixa branca tem **200 mm** de largura | É a zona de reação: descontado o recuo do sensor, sobram **185 mm** a partir do canto que detectou (seção 3.3.4) |
| 4 | Estar sobre a faixa não é derrota: o round só é perdido quando o robô **sai completamente da tábua** | A fuga (freio, ré ou avanço, giro) tem que começar e terminar sem que o robô inteiro deixe a tábua; tocar ou cruzar parte da faixa é aceitável |
| 5 | Se houver lâmina ou rampa projetada à frente dos sensores frontais, ela cruza a borda antes da detecção | O comprimento dessa projeção é descontado dos 185 mm |

<p align="center">Fonte: autoria própria, com base na [Especificação do Sensor de Borda](../../PontoDeControle_01/Eletronica-Energia/sensor-borda-especificacao.md) do PC1.</p>

### 3.2 Decisão de movimento - `decidirMovimento` (INT-2)

Vale **só quando `LadoBorda` = NENHUM**. Se houver borda, `Robo` já está em `FUGA_BORDA` e quem manda é a `ManobraFuga` (seção 3.3).

Um VL53 **vê** o oponente quando a fusão da [INI-3](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/85) entrega leitura válida, ou seja, até `OPONENTE_DIST_MAX_MM` (800 mm). Leituras acima disso já chegam descartadas. A distinção **perto / longe** vale só para o CENTRO: perto é abaixo de `DIST_ATAQUE_CENTRO_MM`.

#### 3.2.1 Tabela

A Tabela 9 resume a decisão quando nenhuma borda foi detectada.

<p align="center"><strong>Tabela 9: Decisão de movimento sem borda detectada.</strong></p>

| # | Situação | Estado | Motores (esq, dir) |
| :-: | :--- | :--- | :--- |
| 1 | Algum VL53 vê o oponente | `ATAQUE` | conforme a tabela 3.2.2 (ou 3.2.3, se `travado`) |
| 2 | Nenhum vê, `ultimoLadoVisto` ≠ NENHUM | `BUSCA` | gira no lugar para o lado visto (±`VEL_BUSCA_GIRO_PCT`) |
| 3 | Nenhum vê, `ultimoLadoVisto` = NENHUM | `BUSCA` | conforme `faseBusca` (seção 3.5) |

<p align="center">Fonte: autoria própria.</p>

#### 3.2.2 Como curvar até centralizar

**Velocidade plena só com o alvo confirmado:** `VEL_ATAQUE_PCT` só é usada quando o CENTRO vê o oponente perto. Antes disso, a roda mais rápida anda a `VEL_APROXIMACAO_PCT`. A Tabela 10 mostra o comando de cada caso. Nos casos **c** e **d**, `V` = `VEL_ATAQUE_PCT` se o CENTRO estiver perto e `VEL_APROXIMACAO_PCT` se estiver longe.

<p align="center"><strong>Tabela 10: Comandos dos motores conforme os sensores que veem o alvo.</strong></p>

| # | VL53 que veem o alvo | Motores (esq, dir) |
| :-: | :--- | :--- |
| a | só CENTRO, perto | (`VEL_ATAQUE_PCT`, `VEL_ATAQUE_PCT`) |
| b | só CENTRO, longe | (`VEL_APROXIMACAO_PCT`, `VEL_APROXIMACAO_PCT`) |
| c | CENTRO + ESQ | (`VEL_AJUSTE_PCT`, `V`) |
| d | CENTRO + DIR | (`V`, `VEL_AJUSTE_PCT`) |
| e | só ESQ | (`VEL_GIRO_SUAVE_PCT`, `VEL_APROXIMACAO_PCT`) |
| f | só DIR | (`VEL_APROXIMACAO_PCT`, `VEL_GIRO_SUAVE_PCT`) |
| g | ESQ + CENTRO + DIR | igual a **a** ou **b**, conforme a distância do CENTRO (alvo largo e centralizado) |
| h | ESQ + DIR, sem CENTRO | (`VEL_APROXIMACAO_PCT`, `VEL_APROXIMACAO_PCT`) - mesma regra do modo CENTRO morto (seção 3.6.2): sem o CENTRO não dá para saber se o oponente está perto |

<p align="center">Fonte: autoria própria.</p>

!!! note "Por que `VEL_APROXIMACAO_PCT` é menor que `VEL_ATAQUE_PCT`"
    Os sensores de borda são voltados para o chão e só avisam em cima da faixa branca, sem alcance para antecipar. A seção 3.3.4 mostra que o robô para com folga dentro da faixa depois de detectá-la, mas o risco está em chegar embalado: se o oponente desviar no último instante, o robô segue em direção à borda na velocidade em que estava. Por isso, como combinado com a Eletrônica e previsto na Especificação do Sensor de Borda, a velocidade plena só é liberada quando o CENTRO confirma o oponente perto. O valor de 80% é provisório e deve ser ajustado nos ensaios.

#### 3.2.3 Empurrando travado

`Robo` considera o robô **travado** quando o CENTRO lê abaixo de `DIST_CONTATO_MM` por mais de `TEMPO_TRAVADO_MS` seguidos. Com `travado` = verdadeiro, a função alterna um desvio de ângulo, por exemplo (`VEL_ATAQUE_PCT`, `VEL_AJUSTE_PCT`) e depois o inverso, a cada `TEMPO_VARIACAO_MS`. O lado da vez também chega como entrada.

### 3.3 Manobra de fuga - `ManobraFuga` (INT-7)

Executada por `Robo` enquanto está em `FUGA_BORDA`, sempre com pelo menos um canto do robô já em cima da faixa branca (seção 3.1.6). A entrada é o `LadoBorda` já calculado pela [BOR-1](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/74) (10 valores). Este documento **não refaz** o mapeamento sensores → `LadoBorda`, só diz o que fazer com cada valor.

> Os nomes abaixo seguem a tabela da [BOR-1](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/74). Se algum nome do enum for diferente no código, vale o do código.

#### 3.3.1 Tabela por valor de `LadoBorda`

A Tabela 11 mostra a manobra para cada valor de `LadoBorda`.

<p align="center"><strong>Tabela 11: Manobra de fuga para cada valor de LadoBorda.</strong></p>

| `LadoBorda` | Sensores ([BOR-1](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/74)) | Manobra (esq, dir) |
| :--- | :--- | :--- |
| `NENHUM` | nenhum | sem fuga, segue `decidirMovimento` |
| `FRENTE` | FL+FR | freio `TEMPO_FREIO_INVERSAO_MS` → ré (-`VEL_FUGA_PCT`, -`VEL_FUGA_PCT`) por `TEMPO_RE_FUGA_MS` → giro no lugar à direita (+`VEL_GIRO_PCT`, -`VEL_GIRO_PCT`) por `TEMPO_GIRO_180_MS` |
| `FRENTE_ESQ` | só FL, ou canto de 3 sensores (ver 3.3.2) | freio → ré em curva (-`VEL_FUGA_PCT`, -`VEL_GIRO_SUAVE_PCT`) por `TEMPO_RE_FUGA_MS` → giro no lugar à direita por `TEMPO_GIRO_135_MS` |
| `FRENTE_DIR` | só FR, ou canto de 3 sensores | freio → ré em curva (-`VEL_GIRO_SUAVE_PCT`, -`VEL_FUGA_PCT`) → giro no lugar à esquerda por `TEMPO_GIRO_135_MS` |
| `TRAS` | BL+BR | avança (+`VEL_FUGA_PCT`, +`VEL_FUGA_PCT`) por `TEMPO_AVANCO_FUGA_MS` |
| `TRAS_ESQ` | só BL, ou canto de 3 sensores | avança em curva (+`VEL_FUGA_PCT`, +`VEL_GIRO_SUAVE_PCT`) por `TEMPO_AVANCO_FUGA_MS` |
| `TRAS_DIR` | só BR, ou canto de 3 sensores | avança em curva (+`VEL_GIRO_SUAVE_PCT`, +`VEL_FUGA_PCT`) por `TEMPO_AVANCO_FUGA_MS` |
| `ESQUERDA` | FL+BL (lateral esquerda na linha) | giro no lugar à direita por `TEMPO_GIRO_90_MS` → avança por `TEMPO_AVANCO_FUGA_MS` |
| `DIREITA` | FR+BR (lateral direita na linha) | giro no lugar à esquerda por `TEMPO_GIRO_90_MS` → avança por `TEMPO_AVANCO_FUGA_MS` |
| `INCONSISTENTE` | diagonais (FL+BR, FR+BL) e os 4 sensores | motores (0, 0) e relê. Persistindo por mais de `TEMPO_BORDA_INCONSISTENTE_MS` → falha detectada → `PARADA_SEGURA` (T11) |

<p align="center">Fonte: autoria própria.</p>

**Oponente na frente não muda nada nesta tabela:** a borda sempre vence.

A ré em curva (em vez de ré reta) nas bordas de canto leva a traseira para o lado **de dentro** da arena, o que também resolve o canto de 3 sensores, onde um sensor traseiro já começa aceso.

#### 3.3.2 Cantos de 3 sensores

Conforme a [BOR-1](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/74), 3 sensores acesos indicam um **canto determinado**: a arena está do lado do sensor **apagado**. A manobra é a do canto correspondente na tabela 3.3.1, como resume a Tabela 12.

<p align="center"><strong>Tabela 12: Manobra nos cantos de 3 sensores.</strong></p>

| Sensor apagado | Arena está para | Manobra usada |
| :--- | :--- | :--- |
| BR | trás-direita | a de `FRENTE_ESQ` (ré curvando a traseira para a direita) |
| BL | trás-esquerda | a de `FRENTE_DIR` |
| FR | frente-direita | a de `TRAS_ESQ` (avança curvando para a direita) |
| FL | frente-esquerda | a de `TRAS_DIR` |

<p align="center">Fonte: autoria própria.</p>

#### 3.3.3 Regras durante a manobra

As regras que valem durante a manobra estão na Tabela 13.

<p align="center"><strong>Tabela 13: Regras durante a manobra de fuga.</strong></p>

| # | Situação | Ação |
| :-: | :--- | :--- |
| 1 | Um sensor traseiro que estava **apagado** acende durante a ré | aborta a ré e vai direto para o giro |
| 2 | Um sensor frontal que estava **apagado** acende durante o avanço | reinicia a manobra pelo novo `LadoBorda` |
| 3 | `LadoBorda` vira `INCONSISTENTE` no meio da manobra | motores (0, 0), mesma regra da tabela 3.3.1 |
| 4 | Manobra terminou com `LadoBorda` = NENHUM | manobra concluída → `BUSCA` (T10). Se algum VL53 vê o oponente, o ciclo seguinte já dispara T06 → `ATAQUE` |
| 5 | Manobra terminou e a borda **continua acesa** | reinicia a manobra pelo `LadoBorda` atual. Se o **mesmo** `LadoBorda` continuar ativo depois de `N_FUGAS_REPETIDAS` manobras seguidas → falha detectada → `PARADA_SEGURA` (T11). O contador zera quando `LadoBorda` volta a NENHUM |

<p align="center">Fonte: autoria própria.</p>

A regra 5 cobre um sensor que morre **lendo sempre 1** (branco): sem ela, o `LadoBorda` ficaria fixo, por exemplo em `FRENTE_ESQ` com o FL travado, e o robô repetiria a fuga até o fim do round.

Sensores que **já estavam acesos** no início da manobra não disparam as regras 1 e 2 (é o caso do canto de 3 sensores). As regras 1 e 2 precisam do **nível atual** de cada sensor, e não só da detecção registrada pela ISR (adequação A4, seção 4).

#### 3.3.4 Latência (o sensor só avisa em cima da faixa)

```
distância percorrida antes de reagir ≈ v · (t_leitura_borda + t_laço + t_freio)
```

Como o canto só detecta a faixa quando já está em cima dela (seção 3.1.6), a distância percorrida até o robô parar precisa caber nos **185 mm** entre o sensor e o fim da faixa. A [Especificação do Sensor de Borda](../../PontoDeControle_01/Eletronica-Energia/sensor-borda-especificacao.md) adota **10 ms** de latência total. Na velocidade máxima do motor especificado (≈ 0,35 m/s, seção 3.5.2), isso dá cerca de **3,5 mm** até começar a frear, mais cerca de **10 mm** de frenagem (com a = 5,9 m/s²), bem abaixo dos 185 mm disponíveis. Essa margem só vale com **frenagem ativa**, que a mesma especificação exige.

### 3.4 Abertura

Não há manobra de abertura separada. Depois dos 5 s do `ATRASO_PARTIDA`, o robô entra direto em `BUSCA` (T05) e, se o CENTRO já vê o oponente, vai para `ATAQUE` no ciclo seguinte (T06). Se ninguém vê, a busca da seção 3.5 começa pelo giro no lugar.

### 3.5 Busca - achar um oponente fora do cone frontal

O cone de 75° não enxerga lados nem trás, então o robô **precisa girar**.

#### 3.5.1 Sequência (quem avança as fases é `Robo`)

1. **Memória do alvo** (tabela 3.2.1, linha 2): se `ultimoLadoVisto` ≠ NENHUM, gira **para o lado onde ele sumiu**.
2. **`faseBusca` = GIRO:** gira no lugar a `VEL_BUSCA_GIRO_PCT` até achar ou completar ~360° (`TEMPO_GIRO_360_BUSCA_MS`).
3. **`faseBusca` = AVANCO:** se deu uma volta sem achar, avança reto a `VEL_BUSCA_AVANCO_PCT` por `TEMPO_BUSCA_AVANCO_MS` e volta ao passo 2 **invertendo o sentido do giro**.
4. Qualquer VL53 vê o oponente → **`ATAQUE`** (T06), com a curva até centralizar da tabela 3.2.2. O ataque a 100% só começa com o CENTRO perto.

#### 3.5.2 Velocidade com a roda de 55 mm

```
v (m/s) = rpm_roda · π · 0,055 / 60
120 rpm (sem carga)  →  v ≈ 0,35 m/s
 96 rpm (com carga)  →  v ≈ 0,28 m/s
```

A Especificação do Sensor de Borda recomenda **no máximo 1,0 m/s na busca**, o que corresponde a ≈ 347 rpm na roda. Com o motor especificado (120 rpm), **o robô não chega a esse limite nem a 100%**, então ele não restringe `VEL_BUSCA_GIRO_PCT` e `VEL_BUSCA_AVANCO_PCT`. A fórmula continua valendo se o motor mudar: `VEL_BUSCA_*_PCT ≤ 347 / rpm_roda_a_100% · 100`.

Com o valor provisório de 40%, a busca anda a ≈ 0,14 m/s. Se nos ensaios a busca ficar lenta demais, o valor pode subir sem violar o limite de borda.

Para não "pular" o oponente durante o giro, ele precisa ficar em cada setor de 25° por pelo menos 2 leituras do VL53. Com o *timing budget* de 33 ms:

```
ω_max ≈ 25° / (2 · 33 ms) ≈ 380 °/s
ω_giro = 2 · v_roda / B
```

A 40%, a roda anda a ≈ 0,14 m/s, e o giro fica abaixo de 380 °/s para qualquer bitola acima de ≈ 4 cm. Mesmo a 100% (≈ 0,35 m/s), o limite só é passado com bitola abaixo de ≈ 10 cm. Com o motor atual, o sensor não limita a velocidade de busca.

#### 3.5.3 Tempos de giro (derivados, não chutados)

Como o giro é no próprio eixo, o tempo é proporcional ao ângulo. O único valor medido é o `TEMPO_GIRO_180_MS`, que **já existe** no `config.h`; os demais saem dele:

```
TEMPO_GIRO_90_MS         = TEMPO_GIRO_180_MS / 2
TEMPO_GIRO_135_MS        = TEMPO_GIRO_180_MS * 3 / 4
TEMPO_GIRO_360_BUSCA_MS  = 2 * TEMPO_GIRO_180_MS * VEL_GIRO_PCT / VEL_BUSCA_GIRO_PCT
```

Com a bitola (B), o `TEMPO_GIRO_180_MS` pode ser conferido pela fórmula `t = (π · B / 2) / v_roda`. A `VEL_GIRO_PCT` = 70%, a roda anda a ≈ 0,24 m/s. Com a bitola do chassi, o giro de 180° tende a levar mais que os 400 ms atuais, que são um valor de partida a medir no robô.

### 3.6 Falhas

#### 3.6.1 Sensor de borda

A Eletrônica confirmou que o sensor de borda **não avisa** quando para de funcionar. Então:

- **Antes da luta (`INICIALIZACAO`):** conferir a calibração pelo trimpot e fazer o autoteste: com o robô no preto, os 4 devem ler 0; passando cada sensor sobre o branco, cada um deve ler 1. Sensor que não responde → `FALHA` (T03), e o robô **não entra na luta** até ser corrigido.
- **Durante a luta:** os sinais disponíveis são `LadoBorda` = `INCONSISTENTE` persistente (seção 3.3.1) e a mesma borda acesa depois de `N_FUGAS_REPETIDAS` manobras (seção 3.3.3, regra 5, que pega um sensor travado em 1). Os dois levam a `PARADA_SEGURA` (T11).

#### 3.6.2 Sensores de oponente (VL53)

**Critério de sensor morto:** `semRespostaConsecutivas()` do `ConjuntoSensoresOponente` ≥ `FALHAS_CONSEC_VL53_MORTO` (5 ciclos, ≈ 50 ms). O contador sobe a cada ciclo em que o sensor não responde no I²C e zera em qualquer resposta, válida ou não. Medida inválida de um sensor que responde ("nada no alcance") **não** conta: um sensor apontado para o vazio está vivo. No protótipo, um VL53 desconectado com a placa ligada foi declarado morto ~42 ms depois de sumir ([INT-8](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/99), 14/10).

Falha de VL53 **não leva a `PARADA_SEGURA`**: o robô ainda consegue lutar sem risco de cair, então continua em modo degradado. A Tabela 14 mostra o comportamento em cada caso.

<p align="center"><strong>Tabela 14: Comportamento com sensores de oponente mortos.</strong></p>

| Falha | Comportamento |
| :--- | :--- |
| 1 lateral (ESQ ou DIR) morto | Continua. Ataque centraliza só com CENTRO + lateral que resta; busca gira preferencialmente para o lado do sensor vivo |
| CENTRO morto | Continua. "Centralizado" = ESQ e DIR veem ao mesmo tempo → (`VEL_APROXIMACAO_PCT`, `VEL_APROXIMACAO_PCT`), como no caso **h** da tabela 3.2.2; só um vê → curva para ele |
| 2 mortos | Continua com 1: gira até o sensor vivo ver, então avança reto |
| 3 mortos | **Modo cego:** sem `ATAQUE`. Avança a `VEL_BUSCA_AVANCO_PCT`, faz a fuga normal ao chegar na borda, e repete. Empurra o que encontrar pelo caminho |

<p align="center">Fonte: autoria própria.</p>

Em todos os casos acima, `modoDegradado` = verdadeiro: ataque limitado a `VEL_ATAQUE_DEGRADADO_PCT` e busca a `VEL_BUSCA_DEGRADADO_PCT`.

#### 3.6.3 Laço de controle atrasado

A Tabela 15 mostra a reação a um laço de controle atrasado.

<p align="center"><strong>Tabela 15: Reação ao laço de controle atrasado.</strong></p>

| Situação | Comportamento |
| :--- | :--- |
| Ciclo > `TEMPO_LACO_MAX_MS` (1 vez) | Registra (log), segue |
| `N_LACO_ATRASOS` ciclos atrasados seguidos | `modoDegradado` = verdadeiro (menos distância percorrida entre leituras de borda) |
| `TemporizadorSeguranca::expirou()` (sem alimentação por > `LIMITE_TEMPORIZADOR_SEG_MS`) | `Robo::checarFalha()` detecta → `PARADA_SEGURA` (T11) |

<p align="center">Fonte: autoria própria.</p>

#### 3.6.4 Energia

Antes de toda **inversão brusca** (frente → ré), aplicar freio por `TEMPO_FREIO_INVERSAO_MS` para reduzir o pico de corrente que a Eletrônica apontou.

### 3.7 Parâmetros

Formato do repositório: `constexpr` dentro de `namespace config`. **Um nome por conceito, um valor por nome.** Um nome repetido deve dar erro de compilação (sem `#ifndef`).

#### 3.7.1 Já existem no `config.h` (reutilizados, sem alteração)

A Tabela 16 lista as constantes que já existiam no `config.h` e são reutilizadas.

<p align="center"><strong>Tabela 16: Constantes reutilizadas do config.h.</strong></p>

| Constante | Valor atual | Uso neste documento |
| :--- | :--- | :--- |
| `config::TEMPO_GIRO_180_MS` | 400 | fuga `FRENTE`; base dos outros giros |
| `config::TEMPO_RE_FUGA_MS` | 300 | ré de todas as fugas frontais |
| `config::VEL_GIRO_PCT` | 70 | giros no lugar da fuga |
| `config::VEL_GIRO_SUAVE_PCT` | 30 | roda interna das curvas (ataque e fuga de canto) |
| `config::LIMITE_TEMPORIZADOR_SEG_MS` | 50 | temporizador de segurança |
| `config::VEL_ATAQUE_PCT` | 100 | ataque |
| `config::OPONENTE_DIST_MAX_MM` | 800 | limiar para um VL53 "ver" o oponente (Sensor Inimigo, seção 3.2) |
| `config::OPONENTE_TIMING_BUDGET_MS` | 33 | período de leitura dos VL53, base do giro máximo da busca (seção 3.5.2) |

<p align="center">Fonte: autoria própria.</p>

#### 3.7.2 Novos (acrescentados em `config.h`)

As constantes novas estão na Tabela 17. Quase todas são estimativas, a ajustar nos ensaios com o robô; as três do laço e do sensor morto foram mantidas depois dos testes nos protótipos.

<p align="center"><strong>Tabela 17: Constantes novas no config.h.</strong></p>

| Constante | Valor v1 | Unidade | Base |
| :--- | :--- | :--- | :--- |
| `VEL_FUGA_PCT` | 100 | % | estimado |
| `TEMPO_GIRO_90_MS` | derivado (200) | ms | `TEMPO_GIRO_180_MS / 2` |
| `TEMPO_GIRO_135_MS` | derivado (300) | ms | `TEMPO_GIRO_180_MS * 3 / 4` |
| `TEMPO_AVANCO_FUGA_MS` | 200 | ms | estimado |
| `TEMPO_FREIO_INVERSAO_MS` | 20 | ms | estimado |
| `TEMPO_BORDA_INCONSISTENTE_MS` | 300 | ms | estimado |
| `N_FUGAS_REPETIDAS` | 3 | manobras | estimado (seção 3.3.3, regra 5) |
| `DIST_ATAQUE_CENTRO_MM` | 300 | mm | estimado |
| `DIST_CONTATO_MM` | 60 | mm | estimado (seção 3.2.3); acima do alcance mínimo de 40 mm do VL53 |
| `VEL_APROXIMACAO_PCT` | 80 | % | estimado; velocidade reduzida até o alvo ser confirmado (nota da seção 3.2.2) |
| `VEL_AJUSTE_PCT` | 70 | % | estimado |
| `TEMPO_TRAVADO_MS` | 1500 | ms | estimado |
| `TEMPO_VARIACAO_MS` | 150 | ms | estimado |
| `TEMPO_MEMORIA_ALVO_MS` | 500 | ms | estimado |
| `VEL_BUSCA_GIRO_PCT` | 40 | % | estimado; limite de borda não restringe com o motor atual (seção 3.5.2) |
| `VEL_BUSCA_AVANCO_PCT` | 40 | % | idem |
| `TEMPO_GIRO_360_BUSCA_MS` | derivado (1400) | ms | seção 3.5.3 |
| `TEMPO_BUSCA_AVANCO_MS` | 300 | ms | estimado |
| `VEL_ATAQUE_DEGRADADO_PCT` | 70 | % | estimado |
| `VEL_BUSCA_DEGRADADO_PCT` | 30 | % | estimado |
| `FALHAS_CONSEC_VL53_MORTO` | 5 | ciclos | mantido na [INT-8](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/99) (~42 ms no protótipo) |
| `TEMPO_LACO_MAX_MS` | 20 | ms | 2 × período nominal de 10 ms; mantido na [INT-8](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/99) (pico de 8,7 ms no protótipo) |
| `N_LACO_ATRASOS` | 3 | ciclos | mantido na [INT-8](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/99) |

<p align="center">Fonte: autoria própria.</p>

O trecho de código está em [`config_estrategia.h`](assets/config_estrategia.h), para colar dentro do `namespace config` do `config.h`.

## 4. Adequações em relação ao PC1

Os estados do PC1 continuam os mesmos, e as transições T14 e T15 estão no [Diagrama Funcional / Máquina de Estados](diagrama-maquina-de-estados.md). As adequações da Tabela 18 afetam o [Diagrama de Classes](../../PontoDeControle_01/Software/diagrama-de-classes.md) e são o insumo de Software para o relatório de adequações do PC2.

<p align="center"><strong>Tabela 18: Adequações em relação ao PC1.</strong></p>

| # | Elemento no PC1 | Adequação | Motivo |
| :-: | :--- | :--- | :--- |
| A1 | `EstrategiaCombate::decidirMovimento(oponenteDetectado: bool, borda: LadoBorda)`, que testa a borda antes do oponente | A função passa a receber as leituras dos 3 VL53 (com distância) e as entradas temporais da seção 3.1.4, e só é chamada com `LadoBorda` = NENHUM. O teste de borda antes do oponente passa para `Robo`, no início do ciclo | Um `bool` de oponente não basta para centralizar o alvo (tabela 3.2.2); a função continua pura e sem hardware, como o PC1 exige |
| A2 | `EstrategiaCombate::duracaoFugaMs_` (fuga como uma duração única) | Nova classe `ManobraFuga`, composta por `Robo`, que guarda a fase da manobra e devolve um `ComandoMovimento` a cada ciclo enquanto o estado é `FUGA_BORDA` | A fuga é uma sequência temporizada com regras de aborto (seção 3.3.3). Colocá-la em `EstrategiaCombate` quebraria a pureza da estratégia; como parte de `Robo`, mantém `Robo` como único componente que comanda atuadores |
| A3 | Atributos `velocidadeBusca_`, `velocidadeAtaque_` e `duracaoFugaMs_` de `EstrategiaCombate` | Substituídos pelas constantes de `namespace config` da seção 3.7 | Um valor por nome, compartilhado entre estratégia, fuga e testes |
| A4 | `SensorBorda` expõe só a detecção registrada pela ISR (`detectarBorda()` / `limparDeteccao()`) | Nova operação de leitura do **nível atual** do sensor (por exemplo, `lerNivel()`), mantendo a ISR como gatilho da T08/T09 | As regras 1 e 2 da seção 3.3.3 dependem de saber se um sensor **acendeu durante** a manobra |
| A5 | `LadoBorda` usado como `posicao_` de cada `SensorBorda` (4 posições) | Enumeração ampliada para os 10 valores da [BOR-1](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/74); as 4 posições continuam como valores do enum | A fuga precisa distinguir lateral, frente/trás inteiros, cantos e leitura inconsistente |
| A6 | T11 "falha detectada" sem critério definido | Critério fixado: borda inconsistente persistente, a mesma borda acesa depois de `N_FUGAS_REPETIDAS` manobras (sensor travado em 1) e temporizador de segurança expirado levam a `PARADA_SEGURA`; falhas de VL53 e laço atrasado levam só a modo degradado, sem transição | Um VL53 perdido não coloca o robô em risco de cair; parar o robô entregaria o round |

<p align="center">Fonte: autoria própria.</p>

## 5. Conclusão

Este documento fecha, para o PC2, o comportamento de cada estado de combate - busca, ataque e fuga da borda - e o tratamento de falhas durante o round, sobre os estados da Máquina de Estados. As tabelas das seções 3.2 e 3.3 são o contrato das implementações [INT-2](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/93) e [INT-7](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/98), e os parâmetros da seção 3.7 são o ponto único de ajuste para os ensaios.

## 6. Documentos Relacionados

- [Diagrama Funcional / Máquina de Estados](diagrama-maquina-de-estados.md) - estados e transições que esta estratégia preenche.
- [Diagrama de Classes](../../PontoDeControle_01/Software/diagrama-de-classes.md) - `Robo`, `EstrategiaCombate`, `ComandoMovimento` e `SensorBorda`, alvos das adequações da seção 4.
- [Diagrama de Protocolos de Comunicação](../../PontoDeControle_01/Software/diagrama-protocolos-comunicacao.md) - ISR de borda e leitura dos VL53L1X por I²C.
- [Especificação do Sensor de Borda](../../PontoDeControle_01/Eletronica-Energia/sensor-borda-especificacao.md) - latência, distância de parada e limite de 1,0 m/s na busca.
- [Detecção do Inimigo](../../PontoDeControle_01/Eletronica-Energia/deteccao_inimigo.md) - posicionamento dos 3 VL53L1X e cone de 75°.
- [Motores e Drivers](../../PontoDeControle_01/Eletronica-Energia/motores-e-drivers.md) - rotação do motor e frenagem.
- [Materiais e Custos](../../PontoDeControle_01/Estruturas/materiais-e-custos.md) - roda de 55 mm.

## 7. Referências

1. UNIVERSIDADE DE BRASÍLIA. *Desafio: Sumô de Robôs.* Brasília: Universidade de Brasília, 2026. Disponível em: [Regras do Desafio de Sumô de Robôs](https://drive.google.com/file/d/1H4QkGsBP4QyENfuXMokvxSG20EZYApXl/view?usp=sharing).
2. STMICROELECTRONICS. *VL53L1X - Long distance ranging Time-of-Flight sensor.* Disponível em: [https://www.st.com/en/imaging-and-photonics-solutions/vl53l1x.html](https://www.st.com/en/imaging-and-photonics-solutions/vl53l1x.html).
3. GRUPO 03 - PROJETO INTEGRADOR 2. *Planejamento de Equipe de Software - Sumô de Robôs.* Brasília, 2026.

## Histórico de Versões

<p align="center"><strong>Tabela 19: Histórico de versões.</strong></p>

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 26/09/2026 | Criação do documento para revisão com as outras áreas | Douglas Marinho |
| 1.1 | 30/09/2026 | Ajustes da revisão do MR: padrão do PC1, parâmetros no `config.h`, fuga pelos 10 valores do `LadoBorda`, `FALHA` e `PARADA_SEGURA` alinhados à Máquina de Estados, velocidades para o motor de 120 rpm, dados do Sensor Inimigo (33 ms, 800 mm), velocidade plena só com o alvo confirmado, adequações e pendências | Douglas Marinho |
| 1.2 | 17/10/2026 | Revisão do PC2: alinhamento ao firmware implementado, constantes decididas na INT-8 e pendências atualizadas | Diego Sousa Leite |

<p align="center">Fonte: autoria própria.</p>
