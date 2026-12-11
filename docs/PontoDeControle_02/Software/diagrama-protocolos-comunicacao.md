# Diagrama de Protocolos de Comunicação

- **Ponto de Controle:** PC2
- **Área:** Software
- **Responsável:** Marco Tulio Soares de Deus
- **Issue:** [INT-10](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/101) ([software#101](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/101))
- **Versão do PC1:** [Diagrama de Protocolos de Comunicação do PC1](../../PontoDeControle_01/Software/diagrama-protocolos-comunicacao.md)

## Introdução

Este diagrama mostra por onde a informação passa no robô: do sinal elétrico de um sensor até o comando que chega ao motor. Para cada ligação ele responde a três perguntas: **quem fala com quem**, **o que passa** e **por qual mecanismo** (chamada de método, interrupção ou protocolo elétrico).

No PC1 não havia código, e o diagrama deixou de propósito alguns detalhes "para a implementação", como a forma de passar o dado da interrupção para o laço. Agora esses detalhes existem. A arquitetura do PC1 se manteve: um laço sequencial, com a borda chegando por interrupção e com prioridade sobre o ataque.

As diferenças principais:

- **Sobrou um caminho assíncrono só, a borda.** O botão passou a ser lido por consulta (*polling*) a cada ciclo.
- **Entrou a HAL** entre as classes e o hardware.
- **Os protocolos ganharam os números reais**: I²C a 100 kHz, PWM a 20 kHz com 10 bits, um sinal de habilitação por driver.

## Metodologia

- **Fonte:** `main/combate.cpp` (quem chama quem no firmware de combate), `components/robo/src/robo.cpp`, `components/sensor_borda/src/sensor_borda.cpp`, `components/sensor_oponente/src/conjunto_sensores_oponente.cpp`, `components/robo_hal/` e `components/config/include/config/` (`config.h` e `pinos.h`), na `main` do `software` em `f3249fc` (10/10/2026).
- **Notação:** a mesma do PC1, no [draw.io](https://app.diagrams.net/):
    - linha preta: chamada de método;
    - linha laranja tracejada: passagem entre contextos de execução;
    - linha roxa: sinal elétrico, com o protocolo.
- **Organização:** o software no centro, agrupado pelo contexto em que roda (interrupção, laço, ESP-IDF), e o hardware embaixo. Toda linha roxa atravessa a HAL, porque nenhuma classe fala com o hardware sem ela.

## Adequações em relação ao PC1

A Tabela 1 mostra o que mudou em relação ao diagrama do PC1.

<p align="center"><strong>Tabela 1: Adequações em relação ao PC1.</strong></p>

| # | O que mudou | No PC1 | No PC2 | Por quê |
| :-: | :-- | :-- | :-- | :-- |
| 1 | Botão de partida | Lido por interrupção: um dos dois caminhos assíncronos | Lido por *polling* a cada ciclo de 10 ms (`DispositivosRobo::botaoPartidaApertado()`); o `Robo` detecta o aperto e aplica o debounce. A classe `BotaoPartida`, com interrupção ([MOT-6](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/70)), existe e é testada, mas o firmware de combate não a usa | Na integração ([INT-5](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/96)), o botão passou a ser lido junto com os outros sensores, pela mesma interface. O atraso máximo é um ciclo (10 ms), dentro dos ± 0,2 s da regra |
| 2 | Passagem da ISR para o laço | Não registrada: a primitiva ficou para a implementação | A ISR só marca uma flag atômica (`std::atomic_flag`). O laço confirma com o filtro de ruído no ciclo seguinte | O ESP32-S3 tem dois núcleos: a ISR e o laço podem rodar ao mesmo tempo ([BOR-4](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/77)) |
| 3 | Nível atual da borda | Só a detecção registrada pela ISR | O laço também lê o nível dos 4 pinos a cada ciclo (`lerNiveisBorda()`), para a fuga | A manobra precisa saber se um sensor acendeu no meio dela ([INT-7](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/98); Estratégia v1, A4) |
| 4 | VL53L1X | I²C bidirecional | I²C a **100 kHz**, consultando o registrador de "medida pronta" (*polling*). **XSHUT** (3 saídas digitais) para dar um endereço a cada sensor. Os pinos **INT** estão ligados, mas não são usados. Se o barramento travar, há rotina de recuperação | Os 3 sensores saem de fábrica com o mesmo endereço ([INI-4](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/86)). O laço de 10 ms é mais rápido que a medida mais curta (33 ms) ([INI-5](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/87)). 400 kHz não funcionou no protótipo ([INI-8](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/90)). Impacto pode travar o barramento ([INI-6](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/88)) |
| 5 | Motores | GPIO com PWM: 2 PWM e 2 EN por driver | PWM pelo LEDC a **20 kHz e 10 bits** (RPWM e LPWM) e **1 EN** digital por driver. Os pinos IS (corrente) não chegam na ESP32 | A Eletrônica uniu R_EN e L_EN na placa ([COO-3](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/61)). 20 kHz fica acima da faixa audível |
| 6 | LEDs | GPIO digital | GPIO de saída que aciona um transistor 2N2222 (LED de 12 V). Nível alto acende | Polaridade confirmada com a Eletrônica (`LED_ATIVO_ALTO`; [MOT-1](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/65), [MOT-6](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/70)) |
| 7 | Quem o `Robo` chama | `Motor`, `Led`, `SensorBorda` e `SensorOponente` direto | A interface `DispositivosRobo` (implementada por `DispositivosEsp`), que chama os dispositivos | O mesmo `Robo` roda nos testes com dispositivos de mentira ([INT-5](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/96)) |
| 8 | Componentes no laço | `Robo`, `SensorBorda`, `SensorOponente`, `EstrategiaCombate`, `Motor`, `Led` | Também `ManobraFuga`, a cadeia de estratégias (degradada → integrada → combate), `TemporizadorSegurancaEsp` e `ConjuntoSensoresOponente` | Ver o [Diagrama de Classes](diagrama-de-classes.md) ([INT-6](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/97), [INT-7](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/98), [INI-4](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/86)) |
| 9 | Execução | "laço de controle" | Tarefa do FreeRTOS `laco_robo`, a cada 10 ms (`vTaskDelayUntil`), vigiada pelo Task Watchdog | Período fixo e reset da placa se o laço travar ([INT-5](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/96), [INT-6](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/97)) |
| 10 | Log | Não previsto | Saída serial (UART0, 115200) nos modos combate e bancada. O build de competição não tem nenhuma saída serial | Ver o caminho sensor → decisão nos protótipos, que não têm motor. O requisito RFE-35 proíbe saída serial na competição ([COO-5](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/63)) |
| 11 | Placas | Uma placa | O mesmo código roda no robô (ESP32-S3) e nos dois protótipos do PC2 (ESP32 comum). Só muda o mapa de pinos, e o pino que a placa não tem é ignorado pela HAL | Os sensores são testados nos protótipos de borda e de inimigo, sem precisar do robô inteiro, e o mesmo código roda no robô |

<p align="center">Fonte: autoria própria.</p>

## Desenvolvimento

### Diagrama

A Figura 1 mostra o diagrama: o software no centro, agrupado pelo contexto em que roda, e o hardware embaixo.

<p align="center"><strong>Figura 1: Protocolos de comunicação entre os componentes de software e destes com o hardware (PC2).</strong></p>

![Diagrama de protocolos do PC2: tarefa do FreeRTOS e Task Watchdog, ISR de borda, laço de controle com Robo, estratégia, ManobraFuga e TemporizadorSegurancaEsp, DispositivosEsp com os dispositivos, HAL e hardware](assets/diagrama-protocolos-software.png)

<p align="center">Fonte: autoria própria.</p>

[Abrir imagem em tamanho original](assets/diagrama-protocolos-software.png) · [Arquivo-fonte editável (diagrams.net)](assets/diagrama-protocolos-software.drawio)

### Comunicações entre componentes de software

A Tabela 2 detalha cada ligação entre os componentes de software da Figura 1.

<p align="center"><strong>Tabela 2: Comunicações entre componentes de software.</strong></p>

| Origem | Destino | O que passa | Mecanismo |
| :-- | :-- | :-- | :-- |
| Tarefa `laco_robo` | `Robo` | `executar()`, a cada 10 ms | Chamada síncrona |
| ISR de borda (4×) | `SensorBorda` | a flag "este sensor viu branco" | Entre contextos |
| `Robo` | `DispositivosRobo` | lê: botão, borda (`LadoBorda`), nível dos 4 pinos, oponente (`DeteccaoOponente`) e falha | Chamada síncrona |
| `Robo` | `DispositivosRobo` | comanda: potência dos motores, habilitação, LED e limpeza da borda | Chamada síncrona |
| `Robo` | `EstrategiaRobo` | estado, borda e oponente → `ComandoMotores` (em `BUSCA` e `ATAQUE`) | Chamada síncrona |
| `Robo` | `ManobraFuga` | nível dos 4 pinos → `ComandoFuga` (em `FUGA_BORDA`) | Chamada síncrona |
| `Robo` | `TemporizadorSegurancaEsp` | `expirou()` e `alimentar()`, no mesmo ponto de cada ciclo | Chamada síncrona |
| `TemporizadorSegurancaEsp` | Task Watchdog | `esp_task_wdt_reset()` | Chamada síncrona ao ESP-IDF |
| `EstrategiaDegradada` | `ConjuntoSensoresOponente` | ciclos seguidos sem resposta de cada VL53 | Chamada síncrona |

<p align="center">Fonte: autoria própria.</p>

Continua valendo a regra do PC1: **só o `Robo` decide o que os atuadores fazem**. A estratégia e a fuga devolvem um comando, e é o `Robo` quem o aplica pela `DispositivosRobo`.

### Interfaces com o hardware

Pinos do robô (ESP32-S3, [`pinos.h`](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/components/config/include/config/pinos.h)). O mapa segue o esquemático da Eletrônica de 13/10/2026. A Tabela 3 mostra o protocolo e os pinos de cada dispositivo.

<p align="center"><strong>Tabela 3: Interfaces com o hardware.</strong></p>

| Dispositivo | Componente de software | Protocolo | Sentido | Pinos |
| :-- | :-- | :-- | :-- | :-- |
| 4 × TCRT5000 | `SensorBorda` e ISR de borda | GPIO digital, com interrupção na transição para o branco e leitura do nível | Entrada | FE 8, FD 18, TE 1, TD 2 |
| Botão R13-507 | `DispositivosEsp` (leitura a cada ciclo) | GPIO digital, fecha para 3,3 V, com *pull-down* interno | Entrada | 15 |
| 3 × VL53L1X (ou VL53L0X, reconhecido no boot) | `ConjuntoSensoresOponente` / `SensorOponente` | I²C a 100 kHz (SDA, SCL) + XSHUT (GPIO) | Bidirecional / saída | SDA 6, SCL 5 (pull-up de 3,3 kΩ na placa); XSHUT esq. 7, centro 47, dir. 38; INT 17, 21, 48 (não usados) |
| 2 × BTS7960 | `Motor` | PWM pelo LEDC, 20 kHz, 10 bits (RPWM, LPWM) + EN (GPIO) | Saída | esq. RPWM 14, LPWM 13, EN 12 · dir. RPWM 11, LPWM 10, EN 9 |
| LED vermelho e verde | `Led` | GPIO digital, via 2N2222 | Saída | vermelho 4, verde 16 |
| Computador (log) | `robo_hal/log.h` | UART0, 115200 baud | Saída | console do ESP-IDF |

<p align="center">Fonte: autoria própria.</p>

## Referências

1. ESPRESSIF SYSTEMS. *ESP-IDF Programming Guide.* Disponível em: [https://docs.espressif.com/projects/esp-idf/en/stable/](https://docs.espressif.com/projects/esp-idf/en/stable/).
2. STMICROELECTRONICS. *VL53L1X: Long distance ranging Time-of-Flight sensor.* Disponível em: [https://www.st.com/en/imaging-and-photonics-solutions/vl53l1x.html](https://www.st.com/en/imaging-and-photonics-solutions/vl53l1x.html).
3. INFINEON TECHNOLOGIES. *BTS7960: High Current PN Half Bridge.* Disponível em: [https://www.infineon.com/](https://www.infineon.com/).
4. GRUPO 03 - PROJETO INTEGRADOR 2. *Repositório do firmware (`software`), branch `main`, commit `f3249fc`.* Disponível em: [https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software).
5. GRUPO 03 - PROJETO INTEGRADOR 2. [Diagrama de Protocolos de Comunicação do PC1](../../PontoDeControle_01/Software/diagrama-protocolos-comunicacao.md).

## Histórico de Versões

<p align="center"><strong>Tabela 4: Histórico de versões.</strong></p>

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 10/10/2026 | Diagrama de Protocolos atualizado para o firmware de combate da `main`, com as adequações em relação ao PC1 (INT-10) | Marco Tulio Soares de Deus |
| 1.1 | 17/10/2026 | VL53L0X na tabela de interfaces | Diego Sousa Leite |

<p align="center">Fonte: autoria própria.</p>
