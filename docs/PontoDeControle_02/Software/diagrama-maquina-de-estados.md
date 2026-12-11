# Diagrama Funcional / Máquina de Estados

- **Ponto de Controle:** PC2
- **Área:** Software
- **Responsável:** Marco Tulio Soares de Deus
- **Issue:** [INT-10](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/101) ([software#101](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/101))
- **Versão do PC1:** [Diagrama Funcional / Máquina de Estados do PC1](../../PontoDeControle_01/Software/diagrama-maquina-de-estados.md)

## Introdução

A máquina de estados diz, a cada instante da luta, o que o robô está fazendo e o que o faz mudar de comportamento. No PC1 ela foi desenhada antes do código. Agora ela está implementada no firmware e testada transição por transição. Esta página mostra a máquina como ela roda hoje e o que mudou em relação ao PC1.

**Os 8 estados e as 13 transições do PC1 continuam.** As mudanças são de detalhe, e quase todas vieram de pensar nas falhas:

- o que fazer se algo quebra **antes** de o robô começar a se mover;
- o que conta como falha durante a luta;
- quem vence quando duas coisas acontecem no mesmo instante.

## Metodologia

- **Fonte:** `components/robo/src/maquina_estados.cpp` (as transições), `robo.cpp` (como os eventos são calculados a cada ciclo), `manobra_fuga.cpp` e `main/combate.cpp`, na `main` do `software` em `f3249fc` (10/10/2026). Os testes em `test/host/testes/robo/test_maquina_estados.cpp` têm um caso por transição.
- **Notação:** UML 2.5 de máquina de estados no [draw.io](https://app.diagrams.net/), no mesmo layout e nas mesmas cores do PC1, para facilitar a comparação. As transições ganharam o número (T01 a T15), e as novas estão em azul.
- **Como o código implementa:** a cada ciclo de 10 ms, o `Robo` monta um `Eventos` com 6 sinais (botão, fim da partida, borda, oponente, manobra concluída e falha) e chama `proximoEstado(atual, eventos)`. É uma função pura: o mesmo estado com os mesmos eventos dá sempre o mesmo resultado.

## Adequações em relação ao PC1

A Tabela 1 resume as adequações em relação ao PC1.

<p align="center"><strong>Tabela 1: Adequações em relação ao PC1.</strong></p>

| # | O que mudou | No PC1 | No PC2 | Por quê |
| :-: | :-- | :-- | :-- | :-- |
| 1 | Falha antes da luta | `ESPERA` e `ATRASO_PARTIDA` não tinham transição de falha | **T14** e **T15**: falha nesses estados leva a `FALHA` | O robô ainda não se moveu, que é a definição de `FALHA` no PC1. Sem elas, o robô entraria na luta com a falha e andaria um ciclo antes de parar ([INT-6](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/97)) |
| 2 | Prioridade no mesmo ciclo | A ordem entre T11 (falha) e T08/T09 (borda) não estava definida | Falha > borda > oponente | Parar com segurança vem antes de fugir, e fugir vem antes de atacar. Confirmado com o Diego em 22/09/2026 ([INT-3](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/94)) |
| 3 | O que é falha no combate (T11) | "falha detectada", sem critério | Erro no PWM de um motor; borda `INCONSISTENTE` por mais de 300 ms; a mesma borda depois de 3 fugas seguidas; temporizador de segurança sem alimentar por mais de 50 ms | Cada item é algo que põe o robô em risco de cair ou de andar sem controle ([INT-6](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/97), [INT-7](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/98); Estratégia v1, A6) |
| 4 | O que **não** é falha | Não previsto | VL53L1X sem resposta e laço atrasado só ligam o modo degradado, sem mudar de estado | Perder um sensor de oponente não faz o robô cair; parar entregaria o round ([INT-6](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/97); Estratégia v1, 3.6) |
| 5 | Falha na inicialização (T03) | "falha no autoteste" | Contam a inicialização de LED, motor e borda, o autoteste da borda e o registro no Task Watchdog. Um VL53L1X que não inicia **não** leva a `FALHA` | Sem os VL53, o robô ainda gira e foge da borda; sem os sensores de borda, ele cairia ([INT-6](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/97), [BOR-3](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/76)) |
| 6 | Fim da fuga (T10) | "manobra concluída" | A manobra só termina com os 4 sensores de borda no preto. Se não, ela se repete dentro de `FUGA_BORDA`, e a terceira repetição vira falha (T11) | Um sensor travado no branco faria o robô fugir para sempre ([INT-7](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/98)) |
| 7 | Botão de partida (T04) | "botão de partida pressionado" | Vale a borda de aperto que passa pelo debounce (50 ms), e só em `ESPERA` | O repique do botão gera vários apertos falsos (RFE-23; [MOT-3](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/67), [INT-5](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/96)) |
| 8 | O que cada estado faz | Descrições curtas | `BUSCA`: gira e avança em fases. `ATAQUE`: 100% só com o sensor do centro vendo o oponente perto. `FUGA_BORDA`: freio → ré ou avanço → giro, sem rampa. LED vermelho também em `FALHA` e `PARADA_SEGURA` | Veio da [Estratégia de Combate v1](estrategia-de-combate-v1.md) ([INT-1](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/92), [INT-2](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/93), [INT-7](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/98)) e do `corParaEstado()` ([MOT-6](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/70)) |
| 9 | Reset | Só a chave geral (*kill switch*) | Chave geral, Task Watchdog (laço travado por 5 s) e queda de tensão (*brownout*) reiniciam a placa. Em todos, o robô volta a `INICIALIZACAO` e só anda com um novo aperto | O Task Watchdog cobre o caso que o temporizador de software não pega: o laço parado de vez ([INT-6](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/97), [MOT-5](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/69)) |

<p align="center">Fonte: autoria própria.</p>

## Desenvolvimento

### Diagrama

A Figura 1 mostra a máquina de estados implementada, com as transições novas em azul.

<p align="center"><strong>Figura 1: Máquina de estados do robô de sumô autônomo (PC2).</strong></p>

![Máquina de estados do PC2: INICIALIZACAO, ESPERA e ATRASO_PARTIDA levando ao estado composto COMBATE (BUSCA, ATAQUE, FUGA_BORDA), com FALHA e PARADA_SEGURA como estados terminais e as transições novas T14 e T15 em azul](assets/diagrama-maquina-de-estados.png)

<p align="center">Fonte: autoria própria.</p>

[Abrir imagem em tamanho original](assets/diagrama-maquina-de-estados.png) · [Arquivo-fonte editável (diagrams.net)](assets/diagrama-maquina-de-estados.drawio)

### Transições

A Tabela 2 lista as 15 transições e o que mudou em cada uma.

<p align="center"><strong>Tabela 2: Transições da máquina de estados.</strong></p>

| # | Origem | Evento | Destino | Mudou? |
| :-: | :-- | :-- | :-- | :-- |
| T01 | *(inicial)* | energização ou reset da placa | `INICIALIZACAO` | Reset também conta (adequação 9) |
| T02 | `INICIALIZACAO` | inicialização e autoteste da borda OK | `ESPERA` | Não |
| T03 | `INICIALIZACAO` | falha na inicialização ou no autoteste da borda | `FALHA` | Critério definido (adequação 5) |
| T04 | `ESPERA` | botão apertado, com debounce | `ATRASO_PARTIDA` | Debounce (adequação 7) |
| T05 | `ATRASO_PARTIDA` | 5 s desde o aperto (`ATRASO_PARTIDA_MS`) | `COMBATE` → `BUSCA` | Não |
| T06 | `BUSCA` | oponente detectado | `ATAQUE` | Não |
| T07 | `ATAQUE` | oponente perdido | `BUSCA` | Não |
| T08 | `BUSCA` | borda detectada | `FUGA_BORDA` | Não |
| T09 | `ATAQUE` | borda detectada (vence o oponente) | `FUGA_BORDA` | Não |
| T10 | `FUGA_BORDA` | manobra concluída, com os 4 sensores no preto | `BUSCA` | Critério definido (adequação 6) |
| T11 | `COMBATE` *(qualquer subestado)* | falha detectada (vence a borda e o oponente) | `PARADA_SEGURA` | Critério e prioridade (adequações 2 e 3) |
| T12 | `FALHA` | nenhum | *(final)* | Não |
| T13 | `PARADA_SEGURA` | nenhum | *(final)* | Não |
| **T14** | `ESPERA` | falha detectada | `FALHA` | **Nova** (adequação 1) |
| **T15** | `ATRASO_PARTIDA` | falha detectada | `FALHA` | **Nova** (adequação 1) |

<p align="center">Fonte: autoria própria.</p>

### Lendo o diagrama

- **Antes da luta** (de `INICIALIZACAO` a `ATRASO_PARTIDA`), os motores ficam desabilitados e o LED fica vermelho. Qualquer falha aqui leva a `FALHA`: o robô não chega a se mover.
- **Na luta** (`COMBATE`), o LED fica verde e a busca é o centro. O robô sai dela para atacar quando vê o oponente, e para fugir quando vê a borda. A borda sempre vence o ataque (T09), como no PC1.
- **Falha na luta** leva a `PARADA_SEGURA`: primeiro os motores freiam, depois o driver é desabilitado. É o que o método `aplicarSaidas()` faz em qualquer estado fora do combate.
- **Os dois estados terminais** só saem com reset. Depois de um reset, o robô volta a `INICIALIZACAO` e só anda com um novo aperto do botão.

## Referências

1. OBJECT MANAGEMENT GROUP. *OMG Unified Modeling Language (OMG UML), Version 2.5.1.* Needham: OMG, 2017. Disponível em: [https://www.omg.org/spec/UML/2.5.1/](https://www.omg.org/spec/UML/2.5.1/).
2. UNIVERSIDADE DE BRASÍLIA. *Desafio: Sumô de Robôs.* Brasília: Universidade de Brasília, 2026. Disponível em: [Regras do Desafio de Sumô de Robôs](https://drive.google.com/file/d/1H4QkGsBP4QyENfuXMokvxSG20EZYApXl/view?usp=sharing).
3. GRUPO 03 - PROJETO INTEGRADOR 2. *Repositório do firmware (`software`), branch `main`, commit `f3249fc`.* Disponível em: [https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software).
4. GRUPO 03 - PROJETO INTEGRADOR 2. [Diagrama Funcional / Máquina de Estados do PC1](../../PontoDeControle_01/Software/diagrama-maquina-de-estados.md) e [Estratégia de Combate v1](estrategia-de-combate-v1.md).

## Histórico de Versões

<p align="center"><strong>Tabela 3: Histórico de versões.</strong></p>

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 10/10/2026 | Máquina de Estados atualizada para o código da `main`, com as transições T14 e T15 e as adequações em relação ao PC1 (INT-10) | Marco Tulio Soares de Deus |

<p align="center">Fonte: autoria própria.</p>
