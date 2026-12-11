# Software no PC3

- **Ponto de Controle:** PC3
- **Área:** Software
- **Frente:** Todas (consolidação)
- **Responsável:** Diego Sousa Leite

!!! info "Onde está o código"
    Todo o firmware do robô está no repositório **[`software`](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software)** do GitLab. A versão final do robô é a tag **[`v1.0-fit`](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/tags/v1.0-fit)** (`274c42a`, 01/12/2026), usada na apresentação na FIT: o firmware da estrutura nova ([!74](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/74)), o simulador ([!75](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/75)) e o passo da busca de 1300 ms ([!76](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/76)), e o [README do firmware](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/README.md) explica como compilar, gravar e rodar os testes.

## Introdução

Esta página é a entrada da área de Software no PC3. No PC2, cada parte do firmware foi provada sozinha: os sensores em protótipos e os motores na bancada. No PC3, a etapa de **integração e testes do produto**, o firmware passou a rodar **no robô montado, na arena**.

A página responde a três perguntas:

1. **O que mudou** no firmware desde o PC2, e por quê.
2. **O que os testes no robô mostraram**, com números.
3. **Se o robô final atende aos requisitos de software** das regras do desafio.

O resumo: o firmware ficou mais robusto, ganhou ferramentas de diagnóstico e as causas dos problemas foram medidas. Nos testes de 19/11, com a estrutura antiga, **o robô ainda caía sozinho na borda**, principalmente porque os sensores de inimigo viam a faixa branca como adversário. A **estrutura nova**, com esses sensores inclinados para cima, chegou em 26/11. Com a estrutura nova, o robô foi **reensaiado na arena em todas as situações, inclusive as que derrubavam o robô em 19/11** (canto e deitado na faixa), **e não caiu**. Ela foi usada na **apresentação de 27/11, na arena, onde o robô funcionou bem**, e em 01/12 a versão final (tag `v1.0-fit`) foi testada de novo na arena, **sem quedas**.

**Versão avaliada.** A tag [`v1.0-fit`](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/tags/v1.0-fit) (`274c42a`), com os merge requests de [!60](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/60) a [!76](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/76). Nela, **461 testes em host, em 51 suítes, rodam: 460 passam e 1 é pulado** (o da busca em arco, que está desligada). No PC2 eram 384.

## Artefatos do PC3

A Tabela 1 lista as páginas de Software do PC3 e a pergunta que cada uma responde.

<p align="center"><strong>Tabela 1: Artefatos de Software do PC3.</strong></p>

| Artefato | O que responde |
| :-- | :-- |
| [Testes de Integração na Arena](testes-na-arena.md) | O que se mediu no robô em 18 e 19/11: cabos trocados, alcance dos sensores, a faixa vista como alvo e as 13 lutas na arena vazia, com vídeos |
| [Fuga de Borda e Quedas](fuga-de-borda-e-quedas.md) | Como a fuga funciona, por que o robô caiu em 19/11 e como a estrutura nova resolveu |
| [Log na Placa e Diagnóstico](log-e-diagnostico.md) | O log gravado na placa, a linha `bordas`, os logs de 19/11 e os scripts de medição |
| [Simulador do Firmware](simulador.md) | O mesmo firmware rodando no computador numa arena simulada: cenários, resultados e limites |

<p align="center">Fonte: autoria própria.</p>

## Adequações em relação ao PC2

A Tabela 2 resume o que mudou no firmware no PC3. Cada linha leva ao merge request e à página com os detalhes.

<p align="center"><strong>Tabela 2: Mudanças no firmware no PC3.</strong></p>

| # | Data | MR | Mudança | Por quê | Detalhe |
| :-: | :-- | :-- | :-- | :-- | :-- |
| 1 | 28/10 | [!61](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/61) | **Recuperação do I²C dos VL53 no combate** (INT-12): um sensor que cai é religado sem parar o laço | No PC2 a recuperação existia, mas o combate não a chamava | [Arena, VL53 perdendo energia](testes-na-arena.md#vl53-perdendo-energia) |
| 2 | 28/10 | [!60](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/60) | Roteiros dos testes presenciais do PC3 (TES-0 a TES-4) | Planejar cada ida à arena | [docs/ensaios](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/tree/main/docs/ensaios) |
| 3 | 28/10 | [!62](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/62) | Comando `fator` na bancada e script `log-serial.py` (COO-11) | Ajustar os motores sem recompilar e guardar o log | [Diagnóstico](log-e-diagnostico.md) |
| 4 | 04/11 | [!64](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/64) | Pinos dos LEDs corrigidos e **pisca do vermelho** nos 5 s de partida | No robô, os LEDs estavam trocados | — |
| 5 | 06/11 | [!63](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/63) | Log do combate por Wi-Fi, **só em build de teste** | Ver o log sem cabo; a luta não pode ter comunicação externa | [Diagnóstico](log-e-diagnostico.md) |
| 6 | 11/11 | [!66](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/66) | Fim do pânico no ESP32-S3 quando um VL53 não responde | A placa entrava em pânico e reiniciava | — |
| 7 | 11/11 | [!67](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/67) | Fuga mais longa, memória do primeiro lado e parada só com os 4 brancos por 15 s | A fuga era fraca no robô | [Fuga, evolução](fuga-de-borda-e-quedas.md#como-a-fuga-mudou-no-pc3) |
| 8 | 13/11 | [!68](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/68) | VL53 a cada 33 ms e ensaio de bancada dos VL53 | Medir o alcance real no robô | [Diagnóstico](log-e-diagnostico.md) |
| 9 | 13/11 | [!69](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/69) | Giro da fuga a 100%, fuga repetida cresce, empurrão no branco e busca mais rápida | Teste na arena de 13/11 | [Fuga, evolução](fuga-de-borda-e-quedas.md#como-a-fuga-mudou-no-pc3) |
| 10 | 17/11 | [!70](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/70) | Busca **"anda reto e varre"**; alvo só vale confirmado por 60 ms | Rampa nova, reta, e a busca da arena de 13/11 | [Arena, linha do tempo](testes-na-arena.md#linha-do-tempo-das-sessoes) |
| 11 | 18/11 | [!71](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/71) | Empurrão no branco só a ≤ 95 mm, trava de lado na fuga, 500 ms sem atacar depois da fuga, sondagem do 0x29 | Lutas perdidas e laço de fuga de 18/11 | [Arena, 18/11](testes-na-arena.md#o-que-entrou-no-71) |
| 12 | 23/11 | [!72](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/72) | **Log gravado na placa**; pinos dos VL53 destrocados; limiar por sensor, filtro do chão no L0X, leitura só vale repetida e recorte (ROI); "passou da beirada"; fuga repetida cresce só a ré | Os testes de 19/11; é a versão que mais aguentou na arena | [Arena, 19/11](testes-na-arena.md#1911-tarde-sensores-de-inimigo-na-bancada), [Fuga](fuga-de-borda-e-quedas.md) |
| 13 | 23/11 | [!73](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/73) | Busca volta para "anda e varre" (60/70%) no lugar do arco a 100% | Na arena, o arco deu ~3 vezes mais quedas por minuto | [Fuga, quedas](fuga-de-borda-e-quedas.md#as-quedas-de-1911) |
| 14 | 01/12 | [!74](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/74) | **Versão da estrutura nova:** frente e ré trocadas nos dois drivers (motores religados invertidos em 26/11), pinos dos VL53 do meio e da direita acertados de novo e a opção `BORDA_TD_DESLIGADO` para ignorar o sensor traseiro direito se o fio soltar (desligada) | A estrutura nova de 26/11, usada na apresentação de 27/11 | [Arena, linha do tempo](testes-na-arena.md#linha-do-tempo-das-sessoes) |
| 15 | 01/12 | [!75](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/75) | **Simulador do firmware** em `tools/simulador`: o mesmo firmware rodando no computador, com 18 cenários de teste e visor dos logs da placa | Testar cada mudança antes da arena | [Simulador](simulador.md) |
| 16 | 01/12 | [!76](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/76) | Passo da busca de 600 para **1300 ms** (~25 cm a 60%) | Ajuste final na arena de 01/12; é a versão da tag `v1.0-fit` | [Testes na Arena](testes-na-arena.md#linha-do-tempo-das-sessoes) |

<p align="center">Fonte: autoria própria, com base nos merge requests do repositório software.</p>

## Resultados

<p align="center"><strong>Tabela 3: Principais resultados do PC3.</strong></p>

| Resultado | Número | Onde |
| :-- | :-- | :-- |
| Testes em host | 461 em 51 suítes (460 passam, 1 pulado); eram 384 no PC2 | `./scripts/testes-host.sh` |
| Fantasmas dos VL53, robô parado | ~470 por minuto com 2 rodas → **0** com 4 rodas | [Arena](testes-na-arena.md#2-rodas-4-rodas) |
| Quedas dos VL53 | 21 em 3,5 min, **sem travar o robô** | [Arena](testes-na-arena.md#vl53-perdendo-energia) |
| Alcance dos sensores de inimigo | ESQ até 80 cm; DIR (L0X) 50–70 cm; meio só até ~30 cm | [Arena](testes-na-arena.md#o-que-cada-sensor-ve) |
| Ataques falsos na arena vazia | 113, dos quais 82 terminaram na borda | [Arena](testes-na-arena.md#ataques-falsos-levam-o-robo-para-a-borda) |
| Luta mais longa na arena vazia | 216 s (3,6 min), com queda no fim | [Arena](testes-na-arena.md#lutas-na-arena-vazia-1911-noite) |
| Prova no simulador (60 largadas sorteadas, firmware `ce483ec`) | Caixa fora em 53 de 60; prova completa sem cair em 39 de 60 | [Simulador](simulador.md#o-que-o-simulador-ja-mostrou) |

<p align="center">Fonte: autoria própria.</p>

## Requisitos de software no robô final

A Tabela 4.3 das regras do desafio ("Requisitos de software e embarcados") tem três itens. As Tabelas 4, 5 e 6 quebram cada um nas exigências que ele contém e mostram a evidência no **robô final**, com a estrutura nova. É a continuação da [matriz de evidências do PC2](../../PontoDeControle_02/Software/index.md#evidencias-da-tabela-43), que trazia as evidências dos protótipos e dos testes em host.

### Execução autônoma e sequência de operação

<p align="center"><strong>Tabela 4: Execução autônoma e sequência de operação no robô final.</strong></p>

| Exigência | Evidência no robô | Onde | Situação |
| :-- | :-- | :-- | :-- |
| Inicialização com autoteste | Autoteste da borda e dos VL53 a cada boot. Com um sensor de borda falho, o robô vai para `FALHA` e não luta (log de 19/11, 19:24) | [Log na Placa](log-e-diagnostico.md) | Atendido |
| Espera de 5 ± 0,2 s | **18 largadas** registradas pela placa em 19/11: de `ATRASO_PARTIDA` para `BUSCA` entre **4 997 e 5 003 ms** | [Logs de 19/11](log-e-diagnostico.md#logs-de-1911) | Atendido |
| LED vermelho na espera e verde no combate | Pinos dos LEDs corrigidos no robô e vermelho piscando nos 5 s ([!64](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/64)) | [Testes na Arena](testes-na-arena.md) | Atendido |
| Movimentação | Busca, ataque e fuga no robô de 4 rodas, com o sentido dos motores acertado para a estrutura nova ([!74](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/74)) | [Testes na Arena](testes-na-arena.md#linha-do-tempo-das-sessoes) | Atendido |
| Detecção de limites | Com a estrutura nova, o robô foi reensaiado nas situações que o derrubavam em 19/11 (canto e deitado na faixa) e não caiu | [Fuga de Borda e Quedas](fuga-de-borda-e-quedas.md#depois-da-estrutura-nova) | Atendido |
| Estratégia de combate | Busca, ataca e empurra: 27 s acompanhando uma caixa em movimento sem perder o alvo (18/11). Com a estrutura nova, funcionou bem na apresentação de 27/11 | [Testes na Arena](testes-na-arena.md#2-rodas-4-rodas) | Atendido |
| Sem comunicação externa | O firmware de combate não liga Wi-Fi nem Bluetooth. O log por Wi-Fi existe só num build de teste ([!63](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/63)), e o modo competição sai sem log | [Log na Placa](log-e-diagnostico.md#ferramentas) | Atendido |

<p align="center">Fonte: autoria própria, com base na Tabela 4.3 das regras do desafio.</p>

### Arquitetura e segurança do sistema

<p align="center"><strong>Tabela 5: Arquitetura e segurança do sistema no robô final.</strong></p>

| Exigência | Evidência no robô | Onde | Situação |
| :-- | :-- | :-- | :-- |
| Máquina de estados claramente definida | A máquina de estados **não mudou no PC3**: continua valendo o diagrama do PC2, com as transições T01 a T15. Cada mudança de estado vai para o log da placa | [Diagrama Funcional / Máquina de Estados (PC2)](../../PontoDeControle_02/Software/diagrama-maquina-de-estados.md) | Atendido |
| Tratamento de falhas | 21 quedas dos VL53 em 3,5 min sem travar o robô, com recuperação do I²C ([!61](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/61)) e modo degradado. Depois, os conectores foram refeitos e todos os sensores retestados | [Testes na Arena](testes-na-arena.md#vl53-perdendo-energia) | Atendido |
| Temporizador de segurança | Limite de 50 ms. Nos logs de 19/11, o laço levou no máximo **15,9 ms** | [Logs de 19/11](log-e-diagnostico.md#logs-de-1911) | Atendido |
| Parada imediata pela chave geral | A chave corta a alimentação (hardware). Ao religar, a placa registra o motivo do reset ("energização: chave geral ou pino EN") e volta para `ESPERA` | [Log na Placa](log-e-diagnostico.md#como-funciona) | Atendido |
| Sem movimento após reinício ou queda de energia | Nas **55 vezes** que a placa foi ligada em 19/11, nenhuma saiu de `ESPERA` sem o botão: em 19 o primeiro passo foi `ESPERA → ATRASO_PARTIDA`, depois do aperto, e nas outras o robô ficou parado | [Logs de 19/11](log-e-diagnostico.md#logs-de-1911) | Atendido |

<p align="center">Fonte: autoria própria, com base na Tabela 4.3 das regras do desafio.</p>

### Entregáveis e documentação

<p align="center"><strong>Tabela 6: Entregáveis e documentação de software.</strong></p>

| Exigência | Evidência | Onde | Situação |
| :-- | :-- | :-- | :-- |
| Código-fonte versionado | Repositório `software`, com MRs revisados de !60 a !76 no PC3, CI em todo MR e a tag `v1.0-fit` da versão final | [Repositório](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software) | Atendido |
| Diagrama funcional | Máquina de estados do PC2, sem mudança no PC3 | [Diagrama Funcional (PC2)](../../PontoDeControle_02/Software/diagrama-maquina-de-estados.md) | Atendido |
| Instruções de compilação | README do firmware e a seção [Como reproduzir](#como-reproduzir), abaixo | [README](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/README.md) | Atendido |
| Testes dos **sensores** | VL53: alcance de cada sensor a 30, 50 e 80 cm, faixa vista como alvo e recorte (ROI); TCRT: os 4 sensores na arena, com a linha `bordas` do log | [Testes na Arena](testes-na-arena.md#1911-tarde-sensores-de-inimigo-na-bancada) | Atendido |
| Testes dos **atuadores** | Motores no robô em todas as lutas de 18 e 19/11 e sentido acertado na estrutura nova (26/11); 461 testes em host | [Testes na Arena](testes-na-arena.md) | Atendido |
| Testes de **temporização** | Largada de 5 s em 18 largadas (4 997 a 5 003 ms) e laço de no máximo 15,9 ms | [Logs de 19/11](log-e-diagnostico.md#logs-de-1911) | Atendido |
| Testes de **detecção de borda** | 13 lutas analisadas em 19/11, reensaio com a estrutura nova, 18 cenários no simulador e 461 testes em host | [Fuga de Borda e Quedas](fuga-de-borda-e-quedas.md), [Simulador](simulador.md) | Atendido |
| Comportamento seguro diante de **leituras inválidas** | VL53 caído vira modo degradado, sem ataque falso; filtro do chão no VL53L0X; leitura só vale repetida; sensor de borda falho leva à `FALHA` no boot | [Testes na Arena](testes-na-arena.md#objeto-inclinado-e-leitura-repetida) | Atendido |

<p align="center">Fonte: autoria própria, com base na Tabela 4.3 das regras do desafio.</p>

## Como reproduzir

A Tabela 7 reúne os comandos para repetir cada evidência, todos a partir da raiz do repositório `software`, na versão final (`git checkout v1.0-fit`).

<p align="center"><strong>Tabela 7: Como reproduzir as evidências.</strong></p>

| O quê | Comando | Instruções |
| :-- | :-- | :-- |
| Testes em host | `./scripts/testes-host.sh` | [README, Testes em host](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/README.md#testes-em-host) |
| Firmware de combate | `./scripts/build.sh combate robo` | [README, Compilar o firmware](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/README.md#compilar-o-firmware) |
| Log gravado na placa | `python3 scripts/baixar-log.py` | [Log na Placa e Diagnóstico](log-e-diagnostico.md#como-ler) |
| Simulador e cenários | `cmake -S tools/simulador -B ../build-simulador -G Ninja`, `cmake --build ../build-simulador` e `ctest --test-dir ../build-simulador` | [Simulador do Firmware](simulador.md#como-rodar) |

<p align="center">Fonte: autoria própria.</p>

## Mudanças descartadas

As mudanças da fuga testadas em 19/11 e descartadas ficaram guardadas como *patch*, fora da `main`, para voltar se precisar ([Fuga de Borda e Quedas](fuga-de-borda-e-quedas.md#o-que-foi-tentado-em-1911)).

## Contribuições da equipe

A Tabela 8 mostra quem fez o quê na área de Software no PC3. Todo o código do PC3 (MRs !60 a !76, inclusive o simulador) foi escrito pela Coordenação. A contribuição dos demais integrantes vem da autoavaliação de Software que cada um preencheu. A coluna **Testes na arena** diz se o integrante testou o robô na arena e trabalhou para descobrir o que estava errado, em qualquer das sessões do PC3.

<p align="center"><strong>Tabela 8: Contribuições da equipe de Software no PC3.</strong></p>

| Integrante | Frente | O que fez | Testes na arena |
| :-- | :-- | :-- | :-: |
| **Diego Sousa Leite** | Coordenação | Todo o código do PC3: recuperação do I²C no combate, LEDs, log por Wi-Fi e log gravado na placa, correções da fuga, da busca e dos sensores de inimigo de cada sessão na arena (MRs [!60](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/60) a [!76](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/76)), scripts de diagnóstico e o simulador do firmware. Roteiros dos testes presenciais (TES-0 a TES-4), **condução de todos os testes na arena**, análise das quedas e esta documentação | Sim |
| Gabriel Lima da Silva | Controle do Motor | Ajudou na montagem do robô | Não |
| Gabriel Soares dos Anjos | Controle do Motor | Ajudou na montagem do robô com a Estruturas, no encapamento dos fios dos sensores e no teste dos suportes dos sensores de inimigo | Não |
| Letícia Torres Soares Martins | Controle do Motor | Esteve em alguns dos dias de montagem do robô, ajudando a Eletrônica e a Estruturas na montagem do sistema de motorização | Não |
| Marco Tulio Soares de Deus | Sensor de Borda | Ajudou bastante na documentação e na organização da área. Testou o firmware no [Simulador](simulador.md) | Não |
| João Vitor Lopes Ribeiro | Sensor de Borda | Esteve em todos os encontros do PC3. Ajudou na montagem estrutural e eletrônica do robô e testou, com a equipe, os sensores de borda e de inimigo, a movimentação e o comportamento do robô na arena | Sim |
| João Pedro Ferreira Moraes | Sensor de Borda | Ficou disponível para apoio geral à equipe no PC3, sem tarefa ou frente específica | Não |
| Pedro Henrique Fernandino da Silva | Sensor Inimigo | Ajudou na montagem dos fios do robô | Não |
| Danilo Carvalho Antunes | Sensor Inimigo | Apoiou a Eletrônica e a Estruturas na montagem e na análise do robô, com soldagens de bancada, medições de tensão e conferência de conexões | Não |
| Letícia Resende da Silva | Sensor Inimigo | Ajudou na montagem do robô, testou os sensores de borda e de inimigo na bancada, antes de o robô estar totalmente montado, e testou o robô na arena, gravando os testes em vídeo. Subiu a documentação de Estruturas para o repositório | Sim |
| Gustavo Gontijo Lima | Sensor Inimigo | Ajudou em algumas montagens de fios do robô | Não |
| Douglas Marinho Martins | Integração | Ajudou na montagem do robô integrado, soldando componentes na placa perfurada do circuito final com o coordenador de Eletrônica | Não |
| Rodrigo Mattos de Figueiredo Ayres Bezerra | Integração | Ajudou a Eletrônica e a Estruturas na montagem e nos ajustes do robô | Só em 13/11 |
| Enrico Martins Mantoan Zoratto | Integração | Ajudou em ajustes com a Eletrônica e a Estruturas | Não |

<p align="center">Fonte: autoria própria.</p>

## Referências

1. UNIVERSIDADE DE BRASÍLIA. *Desafio: Sumô de Robôs.* Brasília: Universidade de Brasília, 2026. Disponível em: [Regras do Desafio](https://drive.google.com/file/d/1H4QkGsBP4QyENfuXMokvxSG20EZYApXl/view?usp=sharing).
2. GRUPO 03. *Firmware do Robô de Sumô (repositório `software`).* Disponível em: [README](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/README.md).
3. GRUPO 03. *Roteiros dos testes presenciais do PC3.* Disponível em: [docs/ensaios](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/tree/main/docs/ensaios).
4. GRUPO 03. *Software no PC2.* Disponível em: [Software no PC2](../../PontoDeControle_02/Software/index.md).

## Histórico de Versões

<p align="center"><strong>Tabela 9: Histórico de versões.</strong></p>

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 24/11/2026 | Criação da página de Software do PC3: mudanças do firmware, resultados, pendências e contribuições | Diego Sousa Leite |
| 1.1 | 01/12/2026 | Estrutura nova (!74), simulador na `main` (!75), apresentação de 27/11 e pendências atualizadas | Diego Sousa Leite |
| 1.2 | 01/12/2026 | Reensaio com a estrutura nova | Diego Sousa Leite |
| 1.3 | 01/12/2026 | Requisitos de software no robô final, item por item da Tabela 4.3, e como reproduzir (o postmortem saiu da documentação) | Diego Sousa Leite |
| 1.4 | 01/12/2026 | Contribuições da equipe no PC3, a partir da autoavaliação de Software | Diego Sousa Leite |
| 1.5 | 01/12/2026 | Versão final: tag `v1.0-fit` (!76) e teste na arena de 01/12 sem quedas | Diego Sousa Leite |
| 1.6 | 01/12/2026 | Introdução ajustada à página final | Diego Sousa Leite |

<p align="center">Fonte: autoria própria.</p>
