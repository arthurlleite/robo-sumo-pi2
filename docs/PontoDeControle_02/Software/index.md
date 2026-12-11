# Software no PC2

- **Ponto de Controle:** PC2
- **Área:** Software
- **Frente:** Todas (consolidação)
- **Responsável:** Gabriel Lima da Silva

!!! info "Onde está o código"
    Todo o firmware do robô está no repositório **[`software`](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software)** do GitLab. A versão avaliada no PC2 é a tag **[`v0.5-pc2`](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/tree/v0.5-pc2)**, e o [README do firmware](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/v0.5-pc2/README.md) explica como compilar, gravar e rodar os testes.

## Introdução

Esta página é a entrada da área de Software no PC2. Ela responde às duas perguntas da etapa:

1. **Quais adequações** foram feitas no projeto do PC1, nos componentes, nos protocolos e nos algoritmos.
2. **Quais evidências** mostram que cada subsistema funciona, item por item da Tabela 4.3 das regras do desafio.

Os detalhes ficam nas páginas de cada frente ([Controle do Motor](controle-do-motor.md), [Sensor de Borda](sensor-de-borda.md), [Sensor Inimigo](sensor-inimigo.md) e [Integração](integracao.md)), na [Estratégia de Combate v1](estrategia-de-combate-v1.md) e nos três diagramas atualizados. Esta página junta os resultados e aponta onde está cada um.

**De onde vêm as evidências.** No PC2, os sensores foram testados em **dois protótipos com ESP32 comum**: o de borda (4 TCRT5000, botão e LEDs) e o de inimigo (dois VL53L1X e um VL53L0X). Os **motores** rodaram no próprio robô, com o ESP32-S3 e o firmware de bancada, em 16/10.

**Versão avaliada.** Tudo nesta página se refere à tag [`v0.5-pc2`](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/tags/v0.5-pc2) do repositório [`software`](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software). Nela, **os 384 testes em host, em 49 suítes, passam**. É a `main` de 17/10/2026 (`e4450dc`), com o suporte ao VL53L0X ([!53](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/53)), as constantes do laço decididas nos protótipos ([!54](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/54)), o motor esquerdo com RPWM no GPIO 14 e LPWM no 13 ([!57](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/57)) e o caso ESQ + DIR sem o CENTRO seguindo reto ([!59](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/59)).

## Organização da área

A Tabela 1 mostra as frentes da área de Software e quem trabalhou em cada uma.

<p align="center"><strong>Tabela 1: Frentes e integrantes da área de Software.</strong></p>

| Frente | Integrantes | Página do PC2 |
| :--- | :--- | :--- |
| Coordenação | Diego Sousa Leite | Esta página |
| Controle do Motor | Gabriel Lima da Silva, Gabriel Soares dos Anjos e Letícia Torres Soares Martins | [Controle do Motor](controle-do-motor.md) |
| Sensor de Borda | Marco Tulio Soares de Deus, João Vitor Lopes Ribeiro e João Pedro Ferreira Moraes | [Sensor de Borda](sensor-de-borda.md) |
| Sensor Inimigo | Pedro Henrique Fernandino da Silva, Danilo Carvalho Antunes, Letícia Resende da Silva e Gustavo Gontijo Lima | [Sensor Inimigo](sensor-inimigo.md) |
| Integração | Douglas Marinho Martins, Rodrigo Mattos de Figueiredo Ayres Bezerra e Enrico Martins Mantoan Zoratto | [Integração](integracao.md) e [Estratégia de Combate v1](estrategia-de-combate-v1.md) |

<p align="center">Fonte: autoria própria.</p>

Os três diagramas atualizados estão na Tabela 2, com a pergunta que cada um responde.

<p align="center"><strong>Tabela 2: Diagramas de Software do PC2.</strong></p>

| Artefato | O que responde |
| :--- | :--- |
| [Diagrama de Classes](diagrama-de-classes.md) | Como o firmware se organiza hoje: HAL, frentes, `Robo` e estratégia (8 figuras) |
| [Diagrama de Protocolos de Comunicação](diagrama-protocolos-comunicacao.md) | Como a informação circula entre o firmware e os dispositivos (GPIO, PWM, I²C) |
| [Diagrama Funcional / Máquina de Estados](diagrama-maquina-de-estados.md) | Em que estado o robô está e o que dispara cada transição (T01 a T15) |

<p align="center">Fonte: autoria própria.</p>

## Adequações em relação ao PC1

Os quatro diagramas do PC1 foram o "contrato" da implementação. A Tabela 3 resume o que mudou e por quê; cada linha leva à explicação completa.

<p align="center"><strong>Tabela 3: Adequações em relação ao PC1.</strong></p>

| # | Onde | Adequação | Por quê | Detalhe |
| :-: | :-- | :-- | :-- | :-- |
| 1 | Todas | Camada **HAL** nova (`hal::Gpio`, `hal::Pwm`, `hal::BarramentoI2c`, `hal::Relogio`). Nenhuma classe usa tipos do ESP-IDF, e `gpio_num_t` virou `hal::Pino` | Permite rodar toda a lógica no computador, com *fakes*, e trocar a placa sem mexer nas classes | [Classes, Figura 2](diagrama-de-classes.md#hal) |
| 2 | Todas | O **mesmo firmware para três placas** (robô ESP32-S3 e os dois protótipos de ESP32 comum), escolhidas no build, cada uma com o próprio mapa de pinos | Os sensores são testados nos protótipos, sem precisar do robô inteiro, e o mesmo código roda no robô | [Integração](integracao.md#adequacoes-de-build) |
| 3 | Motor | PWM pelo **LEDC** (20 kHz, 10 bits) no lugar do MCPWM | O LEDC já existia na HAL e roda no Wokwi | [Motor](controle-do-motor.md#ledc-mcpwm) |
| 4 | Motor | **Freio ativo** em `parar()`, **rampa** de 20 pontos por ciclo e **fator de correção** por lado | Parar dentro dos 185 mm de margem, evitar *brownout* na partida e andar reto | [Motor](controle-do-motor.md#adequacoes-em-relacao-ao-pc1) |
| 5 | Borda | **Polaridade parametrizada** (`BORDA_NIVEL_BRANCO`), confirmada em 0 pelo ensaio da [BOR-7](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/80) | O nível do DO varia entre fabricantes | [Borda](sensor-de-borda.md#adequacoes-em-relacao-ao-pc1) |
| 6 | Borda | **Filtro de ruído** (200 µs), **autoteste no boot** e os 4 sensores combinados em um `LadoBorda` de 10 valores | Ruído dos motores não pode gerar fuga falsa, e sensor solto tem de ser descoberto antes da luta | [Borda](sensor-de-borda.md#adequacoes-em-relacao-ao-pc1) |
| 7 | Inimigo | `DeteccaoOponente` com **direção e distância**, e não mais um `bool` | Sem a direção, o robô não sabe para que lado virar | [Inimigo, seção 4](sensor-inimigo.md#4-adequacoes-em-relacao-ao-pc1) |
| 8 | Inimigo | `ConjuntoSensoresOponente` (XSHUT, endereços 0x30 a 0x32), **filtro de mediana por sensor**, leitura por **polling** e ID esperado `0xEACC` | O INT não é necessário a 100 Hz, e o ID antigo (`0xEEAC`) reprovaria sensores bons | [Inimigo, seção 4](sensor-inimigo.md#4-adequacoes-em-relacao-ao-pc1) e [Protocolos](diagrama-protocolos-comunicacao.md#adequacoes-em-relacao-ao-pc1) |
| 9 | Integração | `Robo` depende de três interfaces (`DispositivosRobo`, `EstrategiaRobo`, `TemporizadorSeguranca`), sem alocação dinâmica | O mesmo `Robo` roda nos testes e nas três placas | [Classes, Figura 6](diagrama-de-classes.md#integracao-robo-e-raiz-de-composicao) |
| 10 | Integração | Fuga de borda na classe **`ManobraFuga`**, com regras para borda nova no meio da manobra | Um tempo fixo não basta e não pode travar o laço | [Estratégia, 3.3](estrategia-de-combate-v1.md#33-manobra-de-fuga-manobrafuga-int-7) |
| 11 | Integração | Transições novas **T14 e T15** (falha em `ESPERA` e `ATRASO_PARTIDA` vai para `FALHA`) e prioridade **falha > borda > oponente** | O PC1 não tinha transição de falha antes da luta | [Máquina de Estados](diagrama-maquina-de-estados.md#adequacoes-em-relacao-ao-pc1) |
| 12 | Integração | **Modo degradado**: sem um sensor de oponente o robô luta mais devagar, e sem os três entra em modo cego | Perder um VL53 não faz o robô cair, e parar entregaria o round | [Integração](integracao.md#tratamento-de-falhas) |
| 13 | Integração | **Temporizador de segurança** (50 ms) e **Task Watchdog** do ESP-IDF (5 s) | O laço travado tem de parar o robô | [Integração](integracao.md#tratamento-de-falhas) |
| 14 | Inimigo | **VL53L0X ou VL53L1X em qualquer posição**: o chip é descoberto no boot (ID `0xEE` no `0xC0`), com driver próprio para o L0X, e o sensor só é acessado depois de 10 ms do XSHUT | O módulo comprado "VL53L0/1XV2" veio com o L0X, e consultá-lo durante o boot travava o I²C | [Evidências dos protótipos](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/docs/ensaios/evidencias-prototipos.md#protótipo-de-inimigo-com-vl53l0x-1410) |

<p align="center">Fonte: autoria própria.</p>

## Evidências da Tabela 4.3

A Tabela 4.3 das regras ("Requisitos de software e embarcados") tem três itens. As Tabelas 4, 5 e 6 quebram cada um nas exigências que ele contém e aponta, para cada exigência, a evidência e onde ela está.

**Status:** **Concluído** quando já há evidência em hardware do PC2 (ou o item não depende de hardware). **Parcial** quando a evidência vem só de testes em host e de simulação, porque o hardware necessário é do robô montado.

### Execução autônoma e sequência de operação

<p align="center"><strong>Tabela 4: Evidências da execução autônoma e da sequência de operação.</strong></p>

| Exigência | Evidência | Onde | Status |
| :-- | :-- | :-- | :-- |
| Inicialização com autoteste | Autoteste da borda e do oponente no boot; com um TCRT desconectado, o protótipo vai para `FALHA` sem se mover | [Borda, ensaios](sensor-de-borda.md#ensaios-no-prototipo-de-borda), [Inimigo, 3.7](sensor-inimigo.md#37-autoteste-no-boot-e-recuperacao-do-barramento) | Concluído |
| Espera de 5 ± 0,2 s | Host: parado em 4790 ms e partida em 5000 ms (`test_partida.cpp`, 27 testes). Wokwi: 10 de 10 rodadas entre 5000,9 e 5009,9 ms. Protótipo de borda: 5000 ms exatos | [Motor, evidências](controle-do-motor.md#evidencias), [Borda, ensaios](sensor-de-borda.md#ensaios-no-prototipo-de-borda) | Concluído |
| LED vermelho na espera e verde no combate (Tabela 2) | Host: `EstadoLeds.VermelhoForaDoCombate` e `VerdeDuranteOCombate`. Protótipo de borda: vermelho nos 5 s e verde em `BUSCA` | [Integração, máquina de estados](integracao.md#maquina-de-estados), [Borda, ensaios](sensor-de-borda.md#ensaios-no-prototipo-de-borda) | Concluído |
| Movimentação | Robô (16/10): andou reto no chão a 20% e a 100%, com o firmware de bancada, e empurrou uma caixa. Ver também "Atuadores", abaixo | [Motor, ensaios no robô](controle-do-motor.md#ensaios-no-robo) | Parcial |
| Detecção de limites | Os 4 sensores de borda no protótipo levam à fuga para o lado certo, e a fuga foi simulada nos 15 cenários do Wokwi. Ver também "Detecção de borda", abaixo | [Borda, evidências](sensor-de-borda.md#evidencias) | Concluído |
| Estratégia de combate | Host: `Estrategia` (15 testes, uma linha da tabela de decisão cada), `EstrategiaIntegradaTeste` e `CenarioRobo` (13 cenários completos). Protótipo de inimigo: `BUSCA -> ATAQUE` com os sensores reais | [Integração, evidências](integracao.md#evidencias), [Estratégia de Combate v1](estrategia-de-combate-v1.md) | Concluído |
| Sem comunicação externa | O firmware não inicializa Wi-Fi nem Bluetooth: nenhum component usa `esp_wifi` ou `esp_bt`. O modo `competicao` desliga também a saída serial (`sdkconfig.competicao`) | [Integração, adequações de build](integracao.md#adequacoes-de-build) | Concluído |

<p align="center">Fonte: autoria própria, com base na Tabela 4.3 das regras do desafio.</p>

### Arquitetura e segurança do sistema

<p align="center"><strong>Tabela 5: Evidências da arquitetura e da segurança do sistema.</strong></p>

| Exigência | Evidência | Onde | Status |
| :-- | :-- | :-- | :-- |
| Máquina de estados claramente definida | Diagrama com as transições T01 a T15. Host: `MaquinaEstados` tem um teste por transição, de T01 a T13, e `MaquinaEstadosFalhas` cobre T14 e T15 | [Máquina de Estados](diagrama-maquina-de-estados.md), [Integração, testes](integracao.md#testes-automatizados-em-host) | Concluído |
| Tratamento de falhas | Host: `FalhasRobo` (13), `ModoDegradado` (18), `EstrategiaDegradadaTeste` (12) e `ManobraFugaTest` (19). Protótipos: sensor de borda desconectado vai para `FALHA`; VL53 ausente leva ao modo degradado, sem ataque falso; VL53 desconectado com a placa ligada é declarado morto em ~42 ms e o robô segue lutando, sem travar o laço; branco preso sob um sensor leva à `PARADA_SEGURA` em ~610 ms | [Integração, tratamento de falhas](integracao.md#tratamento-de-falhas), [Integração, protótipos](integracao.md#prototipos-do-pc2) | Concluído |
| Temporizador de segurança | Host: `TemporizadorSeguranca` e `TemporizadorSegurancaTeste` (6 testes) e o laço atrasado levando à `PARADA_SEGURA` em `FalhasRobo`. Protótipos: laço de 141 a 174 µs (borda) e de 2,9 ms em média, 8,7 ms no máximo, com os 3 sensores (inimigo), contra um limite de 50 ms. As constantes deixaram de ser `PROVISÓRIO` (!54) | [Integração, tratamento de falhas](integracao.md#tratamento-de-falhas), [Integração, protótipos](integracao.md#prototipos-do-pc2) | Concluído |
| Parada imediata pela chave geral | A chave corta a alimentação: é hardware, da Eletrônica. Do lado do software, o fim do round e a intervenção do juiz não são eventos da máquina, e o que importa é o que acontece ao religar (próxima linha) | [Integração, máquina de estados](integracao.md#maquina-de-estados) | Eletrônica (hardware) |
| Sem movimento após reinício ou queda de energia | Host: `FalhasRobo.ResetNoMeioDoCombateVoltaParaEsperaSemMotor`. Wokwi ([INT-6](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/97)): depois de religar, EN e PWM em 0 até o aperto, e partida 5,004 s depois. Protótipo de borda: reset pelo EN e corte do USB voltam para `ESPERA`, parado | [Motor, simulação](controle-do-motor.md#simulacao-no-wokwi), [Integração, simulação](integracao.md#simulacao-no-wokwi) | Concluído |

<p align="center">Fonte: autoria própria, com base na Tabela 4.3 das regras do desafio.</p>

### Entregáveis e documentação

<p align="center"><strong>Tabela 6: Evidências dos entregáveis e da documentação.</strong></p>

| Exigência | Evidência | Onde | Status |
| :-- | :-- | :-- | :-- |
| Código-fonte versionado | Repositório `software` com MRs revisados, CI em todo MR e a tag `v0.5-pc2` | [Repositório](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software), [tag `v0.5-pc2`](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/tags/v0.5-pc2) | Concluído |
| Diagrama funcional | Máquina de estados do PC2 | [Diagrama Funcional / Máquina de Estados](diagrama-maquina-de-estados.md) | Concluído |
| Instruções de compilação | `./scripts/build.sh <modo> <placa>`, com Docker; gravação e testes no README | [README, Compilar o firmware](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/README.md#compilar-o-firmware), [Integração, adequações de build](integracao.md#adequacoes-de-build) | Concluído |
| Testes dos **sensores** | Borda: 24 testes em host, 15 de 15 cenários no Wokwi e os 4 TCRT no protótipo. Oponente: 101 testes em host e o protótipo com dois VL53L1X (ID `0xEACC`) e um VL53L0X (ID `0xEE`), com detecção no lado certo e alcance de ~1,3 m nas laterais | [Borda, evidências](sensor-de-borda.md#evidencias), [Inimigo, seção 5](sensor-inimigo.md#5-evidencias) | Concluído |
| Testes dos **atuadores** | Host: ponte H nunca liga os dois sentidos juntos, freio, rampa e fator de correção (`PonteH`, `MotorTest`, `MotorFatorTest`, 28 testes). Wokwi: duty de 29,9% e 29,7% para um alvo de 30%, e a manobra de fuga no lado certo nos 15 cenários. Robô (16/10): os dois motores nos dois sentidos, 5 min seguidos a 100% sem reinício da placa e reto no chão a 20% e a 100%, com vídeo | [Motor, evidências](controle-do-motor.md#evidencias) | Concluído |
| Testes de **temporização** | A partida de 5 s (acima), o ciclo de 10 ms e o temporizador de 50 ms. Correção de +10 ms por etapa da fuga, achada no Wokwi (!39) | [Motor, simulação](controle-do-motor.md#simulacao-no-wokwi), [Borda, simulação](sensor-de-borda.md#simulacao-no-wokwi) | Concluído |
| Testes de **detecção de borda** | Host: as 16 combinações dos 4 sensores, ISR → flag → laço e as duas polaridades. Wokwi: [BOR-6](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/79), 15 de 15 cenários e as regras 1, 2, 3 e 5. Protótipo: cada sensor dá o lado certo e `BUSCA -> FUGA_BORDA`. [BOR-7](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/80): menor diferença preto × branco de 2,223 V a 4 mm (meta ≥ 1,0 V) | [Borda, evidências](sensor-de-borda.md#evidencias) | Concluído |
| Comportamento seguro diante de **leituras inválidas** | Borda: leitura impossível (`INCONSISTENTE`) para os motores e, depois de 300 ms, vai para `PARADA_SEGURA`; pulso de ruído é descartado. Oponente: medida inválida nunca vira distância (`Filtro`, 23 testes, mutação com 26 de 27 quebras detectadas); sensor ausente não gera ataque falso | [Inimigo, 3.4](sensor-inimigo.md#34-filtro-de-ruido-e-leitura-invalida), [Integração, tratamento de falhas](integracao.md#tratamento-de-falhas) | Concluído |

<p align="center">Fonte: autoria própria, com base na Tabela 4.3 das regras do desafio.</p>

## Como reproduzir

A Tabela 7 reúne os comandos e as instruções para repetir cada evidência.

<p align="center"><strong>Tabela 7: Como reproduzir as evidências.</strong></p>

| O quê | Comando | Instruções |
| :-- | :-- | :-- |
| Testes em host | `./scripts/testes-host.sh` | [README, Testes em host](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/README.md#testes-em-host) |
| Firmware de combate | `./scripts/build.sh combate <placa>`, com a placa `robo` (padrão), `prototipo-borda` ou `prototipo-inimigo` | [README, Compilar o firmware](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/README.md#compilar-o-firmware) |
| Simulação no Wokwi | Roteiros da [BOR-6](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/79) e da [INT-6](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/97) | [Evidências do Wokwi](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/docs/simulacao/evidencias-wokwi.md) |
| Ensaios nos protótipos | Logs, tabelas e vídeos | [Evidências dos protótipos](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/docs/ensaios/evidencias-prototipos.md) |
| Testes dos motores no robô | Firmware de bancada, comandos `motor` e `reto`; log e vídeos | [Evidências do robô](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/docs/ensaios/evidencias-robo.md) |

<p align="center">Fonte: autoria própria.</p>

## Contribuições da equipe

A Tabela 8 mostra quem fez o quê na área de Software até o PC2, pelas *issues* e pelos *merge requests* de cada integrante nos repositórios [`software`](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software) e de documentação. ⭐ marca os destaques nos testes em hardware.

<p align="center"><strong>Tabela 8: Contribuições da equipe de Software.</strong></p>

| Integrante | Frente | O que fez | MRs |
| :-- | :-- | :-- | :-- |
| **Diego Sousa Leite** ⭐ | Coordenação | Criou a base do firmware (projeto, HAL, configuração, testes em host, CI e simulação no Wokwi), planejou e distribuiu as tarefas de todas as frentes e revisou os MRs da equipe. Fechou o mapa de pinos com a Eletrônica, adaptou o firmware aos protótipos e ao sensor VL53L0X, **conduziu os testes em hardware dos protótipos e dos motores no robô** e consolidou a documentação e as versões do PC2 | 31 no `software`, 11 na documentação |
| Gabriel Lima da Silva | Controle do Motor | Contratos de `Motor` e `Led` ([MOT-1](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/65)); classe `Led`, botão e sequência de partida ([MOT-6](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/70)); fator de correção e roteiro dos ensaios do motor ([MOT-7](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/71)); página de Software do PC2 ([DOC-1](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/103)) | [!11](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/11), [!23](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/23), [!40](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/40), [docs!26](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/projeto-grupo-03/-/merge_requests/26) |
| Gabriel Soares dos Anjos | Controle do Motor | Debounce do botão e atraso de partida de 5 s ([MOT-3](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/67)); rampa de aceleração ([MOT-5](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/69)); página do Controle do Motor ([MOT-9](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/73)) | [!13](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/13), [!32](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/32), [docs!18](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/projeto-grupo-03/-/merge_requests/18) |
| Letícia Torres Soares Martins | Controle do Motor | Lógica da ponte H, que nunca liga os dois sentidos juntos ([MOT-2](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/66)); classe `Motor` sobre a HAL ([MOT-4](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/68)) | [!16](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/16), [!27](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/27) |
| Marco Tulio Soares de Deus | Sensor de Borda | Contrato de `SensorBorda` e `LadoBorda` ([BOR-1](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/74)); 15 cenários de borda no Wokwi ([BOR-6](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/79)); página do Sensor de Borda ([BOR-9](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/82)); diagramas de Software do PC2 ([INT-10](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/101)) | [!9](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/9), [!33](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/33), [docs!10](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/projeto-grupo-03/-/merge_requests/10), [docs!16](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/projeto-grupo-03/-/merge_requests/16), [docs!17](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/projeto-grupo-03/-/merge_requests/17) |
| **João Vitor Lopes Ribeiro** ⭐ | Sensor de Borda | Os 4 sensores viram `LadoBorda` ([BOR-2](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/75)); autoteste da borda na inicialização ([BOR-5](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/78)); **ensaio de polaridade e refletância dos TCRT5000 em 4 alturas, com vídeo e tabela ([BOR-7](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/80))**; **testes do protótipo de borda**. Destaque: foi peça-chave nos testes em hardware da borda. Ajudou na montagem dos circuitos dos protótipos no horário das aulas | [!15](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/15), [!37](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/37), [!51](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/51) |
| João Pedro Ferreira Moraes | Sensor de Borda | Filtro de ruído e autoteste da borda ([BOR-3](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/76)); `SensorBorda` com interrupção ([BOR-4](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/77)) | [!12](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/12), [!28](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/28) |
| Pedro Henrique Fernandino da Silva | Sensor Inimigo | Fusão dos 3 sensores em `DeteccaoOponente` ([INI-2](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/84)); endereços dos 3 VL53 por XSHUT ([INI-4](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/86)); ensaios no protótipo de inimigo ([INI-7](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/89), [INI-8](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/90)). Ajudou na montagem dos circuitos dos protótipos no horário das aulas | [!10](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/10), [!25](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/25) |
| Danilo Carvalho Antunes | Sensor Inimigo | Leitura dos 3 sensores sem travar o laço ([INI-5](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/87)); sensor de mentira (*fake*) do VL53L1X para os testes ([INI-10](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/106)). Ajudou na montagem dos circuitos dos protótipos no horário das aulas | [!19](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/19), [!35](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/35) |
| Letícia Resende da Silva | Sensor Inimigo | Biblioteca do VL53L1X e contrato de `SensorOponente` ([INI-1](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/83)); rastreio do último lado visto ([INI-11](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/107)); ensaios no protótipo, com os vídeos ([INI-7](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/89), [INI-8](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/90)) | [!14](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/14), [!29](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/29) |
| Gustavo Gontijo Lima | Sensor Inimigo | Filtro de ruído e leitura inválida ([INI-3](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/85)); autoteste e recuperação do I²C ([INI-6](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/88)); página do Sensor Inimigo ([INI-9](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/91)) | [!6](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/6), [!24](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/24), [docs!19](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/projeto-grupo-03/-/merge_requests/19) |
| Douglas Marinho Martins | Integração | Estratégia de Combate v1 ([INT-1](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/92)); tratamento de falhas, temporizador de segurança e modo degradado ([INT-6](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/97)); tag `v0.1-pc2` ([INT-8](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/99)) | [!36](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/36) |
| Rodrigo Mattos de Figueiredo Ayres Bezerra | Integração | `EstrategiaCombate::decidirMovimento` ([INT-2](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/93)); manobra de fuga da borda ([INT-7](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/98)); página de Integração ([INT-11](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/102)) | [!7](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/7), [!31](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/31), [docs!20](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/projeto-grupo-03/-/merge_requests/20) |
| **Enrico Martins Mantoan Zoratto** ⭐ | Integração | Máquina de estados ([INT-3](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/94)); classe `Robo` e laço principal ([INT-5](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/96)); **testes do protótipo de borda no firmware de combate: partida, os 4 sensores, reset e sensor desconectado, com vídeos e log ([INT-8](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/99))**. Destaque: foi peça-chave nos testes em hardware da integração. Ajudou na montagem dos circuitos dos protótipos no horário das aulas | [!5](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/5), [!30](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/30) |

<p align="center">Fonte: autoria própria.</p>

## Tasks do PC2

A Tabela 9 lista as 46 *tasks* de Software concluídas no PC2, por frente. Cada código abre a *issue* no GitLab, com a descrição, os critérios de pronto e os MRs ligados a ela. A mesma lista pode ser vista direto no GitLab, nas [*issues* fechadas do marco PC2](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/?state=closed&milestone_title=PC2).

<p align="center"><strong>Tabela 9: Tasks de Software concluídas no PC2.</strong></p>

| Frente | Task | O que foi feito | Responsável |
| :-- | :-- | :-- | :-- |
| Coordenação | [COO-1](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/59) | Criar o projeto ESP-IDF e a estrutura de testes em host | Diego Sousa Leite |
| Coordenação | [COO-2](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/60) | Criar a HAL, o config.h e o pinos.h provisório | Diego Sousa Leite |
| Coordenação | [COO-3](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/61) | Fechar o mapa de pinos do ESP32-S3 com a Eletrônica | Diego Sousa Leite |
| Coordenação | [COO-4](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/62) | Regras de trabalho do repositório e cronograma atualizado | Diego Sousa Leite |
| Coordenação | [COO-5](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/63) | Modo bancada e logging serial | Diego Sousa Leite |
| Coordenação | [COO-7](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/109) | Ignorar qualquer diretório de build no git | Diego Sousa Leite |
| Coordenação | [COO-8](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/110) | Simulação no Wokwi com wokwi-cli no pipeline (escopo reduzido) | Diego Sousa Leite |
| Coordenação | [COO-9](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/111) | Fechar as 3 pendências do mapa de pinos com a Eletrônica | Diego Sousa Leite |
| Coordenação | [COO-10](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/112) | HAL I²C: "ninguém respondeu" devolve o mesmo erro na placa e nos testes | Diego Sousa Leite |
| Controle do Motor | [MOT-1](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/65) | Escrever os contratos (headers) de Motor e Led e decidir LEDC × MCPWM | Gabriel Lima da Silva |
| Controle do Motor | [MOT-2](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/66) | Lógica da ponte H: percentual → sinais do driver, com trava de segurança | Letícia Torres Soares Martins |
| Controle do Motor | [MOT-3](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/67) | Lógica do debounce do botão e do atraso de partida de 5 s | Gabriel Soares dos Anjos |
| Controle do Motor | [MOT-4](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/68) | Implementar a classe Motor sobre a HAL | Letícia Torres Soares Martins |
| Controle do Motor | [MOT-5](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/69) | Rampa de aceleração para não reiniciar a placa | Gabriel Soares dos Anjos |
| Controle do Motor | [MOT-6](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/70) | Classe Led, botão com interrupção e sequência de partida na simulação | Gabriel Lima da Silva |
| Controle do Motor | [MOT-9](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/73) | Documentar a frente de Controle do Motor no PC2 | Gabriel Soares dos Anjos |
| Sensor de Borda | [BOR-1](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/74) | Escrever o contrato (header) de SensorBorda e o enum LadoBorda | Marco Tulio Soares de Deus |
| Sensor de Borda | [BOR-2](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/75) | Lógica que converte os 4 sensores em LadoBorda | João Vitor Lopes Ribeiro |
| Sensor de Borda | [BOR-3](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/76) | Lógica do filtro de ruído e do autoteste da borda | João Pedro Ferreira Moraes |
| Sensor de Borda | [BOR-4](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/77) | Implementar SensorBorda com interrupção (ISR) sobre a HAL | João Pedro Ferreira Moraes |
| Sensor de Borda | [BOR-5](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/78) | Integrar o autoteste da borda à inicialização do robô | João Vitor Lopes Ribeiro |
| Sensor de Borda | [BOR-6](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/79) | Testar os cenários de borda na simulação | Marco Tulio Soares de Deus |
| Sensor de Borda | [BOR-7](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/80) | Ensaio de polaridade e refletância do TCRT5000 (com a Eletrônica) | João Vitor Lopes Ribeiro |
| Sensor de Borda | [BOR-9](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/82) | Documentar a frente de Sensor de Borda no PC2 | Marco Tulio Soares de Deus |
| Sensor Inimigo | [INI-1](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/83) | Escolher a biblioteca do VL53L1X e escrever o contrato de SensorOponente | Letícia Resende da Silva |
| Sensor Inimigo | [INI-2](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/84) | Juntar os 3 sensores em DeteccaoOponente (direção e distância) | Pedro Henrique Fernandino da Silva |
| Sensor Inimigo | [INI-3](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/85) | Lógica do filtro de ruído e de leitura inválida do VL53L1X | Gustavo Gontijo Lima |
| Sensor Inimigo | [INI-4](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/86) | Inicializar os 3 VL53L1X com endereços diferentes (XSHUT) | Pedro Henrique Fernandino da Silva |
| Sensor Inimigo | [INI-5](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/87) | Leitura dos 3 sensores sem travar o laço principal | Danilo Carvalho Antunes |
| Sensor Inimigo | [INI-6](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/88) | Autoteste dos sensores de oponente e recuperação do I²C | Gustavo Gontijo Lima |
| Sensor Inimigo | [INI-7](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/89) | Ensaio de precisão do sensor inimigo | Letícia Resende da Silva e Pedro Henrique Fernandino da Silva |
| Sensor Inimigo | [INI-8](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/90) | Validação em hardware da leitura dos 3 sensores | Letícia Resende da Silva e Pedro Henrique Fernandino da Silva |
| Sensor Inimigo | [INI-9](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/91) | Documentar a frente de Sensor Inimigo no PC2 | Gustavo Gontijo Lima |
| Sensor Inimigo | [INI-10](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/106) | Criar o VL53L1X fake para os testes em host | Danilo Carvalho Antunes |
| Sensor Inimigo | [INI-11](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/107) | Rastrear o oponente: último lado visto e tempo sem vê-lo | Letícia Resende da Silva |
| Integração | [INT-1](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/92) | Estratégia de Combate v1: o que o robô faz em cada situação | Douglas Marinho Martins |
| Integração | [INT-2](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/93) | Implementar EstrategiaCombate::decidirMovimento com testes | Rodrigo Mattos de Figueiredo Ayres Bezerra |
| Integração | [INT-3](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/94) | Máquina de estados do robô como lógica testável | Enrico Martins Mantoan Zoratto |
| Integração | [INT-5](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/96) | Classe Robo: laço principal que liga tudo | Enrico Martins Mantoan Zoratto |
| Integração | [INT-6](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/97) | Tratamento de falhas, temporizador de segurança e reset seguro | Douglas Marinho Martins |
| Integração | [INT-7](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/98) | Manobra de fuga de borda sem travar o laço | Rodrigo Mattos de Figueiredo Ayres Bezerra |
| Integração | [INT-8](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/99) | Integração no hardware: versão v0.1-pc2 e teste em bancada | Douglas Marinho Martins e Enrico Martins Mantoan Zoratto |
| Integração | [INT-10](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/101) | Atualizar os diagramas de Software com as mudanças do PC2 | Marco Tulio Soares de Deus |
| Integração | [INT-11](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/102) | Documentar a frente de Integração no PC2 | Rodrigo Mattos de Figueiredo Ayres Bezerra |
| Documentação | [DOC-1](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/103) | Página de Software do PC2 (consolidação) | Gabriel Lima da Silva |
| Documentação | [DOC-2](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/104) | README do firmware: como compilar, gravar e testar | Diego Sousa Leite |

<p align="center">Fonte: autoria própria, com base nas issues do repositório software.</p>

## Referências

1. UNIVERSIDADE DE BRASÍLIA. *Desafio: Sumô de Robôs.* Brasília: Universidade de Brasília, 2026. Disponível em: [Regras do Desafio](https://drive.google.com/file/d/1H4QkGsBP4QyENfuXMokvxSG20EZYApXl/view?usp=sharing).
2. GRUPO 03. *Firmware do Robô de Sumô (repositório `software`).* Disponível em: [README](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/README.md).
3. GRUPO 03. *Evidências da simulação no Wokwi* e *Evidências dos protótipos do PC2.* Disponível em: [evidencias-wokwi.md](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/docs/simulacao/evidencias-wokwi.md) e [evidencias-prototipos.md](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/docs/ensaios/evidencias-prototipos.md).
4. GRUPO 03. *Software (PC1).* Disponível em: [Visão Geral de Software do PC1](../../PontoDeControle_01/Software/index.md).

## Histórico de Versões

<p align="center"><strong>Tabela 10: Histórico de versões.</strong></p>

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 14/10/2026 | Criação da página de Software do PC2: adequações, matriz de evidências da Tabela 4.3 e pendências (DOC-1) | Gabriel Lima da Silva |
| 1.1 | 14/10/2026 | Tag `v0.3-pc2`, VL53L0X no protótipo de inimigo, laço com os 3 sensores e correções da revisão | Diego Sousa Leite |
| 1.2 | 17/10/2026 | Tag `v0.5-pc2`, testes dos motores no robô (16/10) e protótipo de inimigo de 14/10 | Diego Sousa Leite |
| 1.3 | 17/10/2026 | Contribuições da equipe | Diego Sousa Leite |
| 1.4 | 17/10/2026 | Link para o código e tabela das tasks do PC2 | Diego Sousa Leite |

<p align="center">Fonte: autoria própria.</p>
