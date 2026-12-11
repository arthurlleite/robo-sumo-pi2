# Integração

- **Ponto de Controle:** PC2
- **Área:** Software
- **Frente:** Integração
- **Responsáveis:** Douglas Marinho Martins, Rodrigo Mattos de Figueiredo Ayres Bezerra e Enrico Martins Mantoan Zoratto

## Introdução

A frente de Integração junta as outras três (Controle do Motor, Sensor de Borda e Sensor Inimigo) num robô que luta sozinho. Ela é dona da estratégia de combate, do laço principal, da máquina de estados e do tratamento de falhas. Esta seção mostra o que mudou em relação ao PC1, como o firmware decide e reage a falhas e quais evidências mostram que funciona.

O código fica no repositório [`software`](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software), nos components [`robo`](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/tree/main/components/robo), [`estrategia`](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/tree/main/components/estrategia) e [`temporizador_seguranca`](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/tree/main/components/temporizador_seguranca), e no `main/combate.cpp` (issues [INT-1](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/92) a [INT-11](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/102)).

## Adequações em relação ao PC1

A Tabela 1 resume as adequações em relação ao PC1.

<p align="center"><strong>Tabela 1: Adequações em relação ao PC1.</strong></p>

| # | Adequação | No PC1 | No PC2 | Por quê |
| :-: | :-- | :-- | :-- | :-- |
| 1 | Falha antes da luta | `ESPERA` e `ATRASO_PARTIDA` não tinham transição de falha | Transições novas **T14** e **T15**: falha nesses estados leva a `FALHA` | O robô ainda não se moveu, que é a definição de `FALHA`. Sem elas, ele entraria na luta com a falha e andaria um ciclo antes de parar ([INT-6](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/97)) |
| 2 | Prioridade no mesmo ciclo | A ordem entre falha e borda não estava definida | Falha > borda > oponente | Parar com segurança vem antes de fugir, e fugir vem antes de atacar ([INT-3](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/94)) |
| 3 | O que é falha na luta | "falha detectada", sem critério | Erro no PWM de um motor, borda `INCONSISTENTE` por mais de 300 ms, a mesma borda depois de 3 fugas seguidas e o temporizador de segurança sem alimentar por mais de 50 ms | Cada item põe o robô em risco de cair ou de andar sem controle ([INT-6](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/97), [INT-7](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/98)) |
| 4 | Falha de sensor de oponente | Não previsto | **Modo degradado**: o robô continua lutando, mais devagar, e sem os 3 sensores entra em modo cego | Perder um sensor de oponente não faz o robô cair, e parar entregaria o round ([INT-6](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/97); Estratégia v1, 3.6) |
| 5 | Quem contém os periféricos | O `Robo` continha os motores, os LEDs, os sensores e a estratégia | O `Robo` recebe três interfaces (`DispositivosRobo`, `EstrategiaRobo`, `TemporizadorSeguranca`). Os objetos reais são criados uma vez no `main`, sem alocação dinâmica | O mesmo `Robo` roda nos testes em host com dispositivos de mentira e nas três placas ([INT-5](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/96)) |
| 6 | Fuga de borda | Um tempo fixo (`duracaoFugaMs_`) | Classe `ManobraFuga`: freio, ré ou avanço e giro, escolhidos pelo lado da borda, com regras para quando outro sensor acende no meio da manobra | A fuga é uma sequência com regras de interrupção e não pode travar o laço ([INT-7](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/98)) |
| 7 | Estratégia | `decidirMovimento(bool oponente, LadoBorda)` | `EstrategiaCombate` pura (direção e distância do oponente), `EstrategiaIntegrada` para o que depende de tempo (fases da busca, memória do alvo, travado) e `EstrategiaDegradada` para as falhas de sensor | Um `bool` não basta para centralizar o alvo, e a decisão pura continua testável sem relógio ([INT-2](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/93), [INT-6](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/97)) |
| 8 | Laço travado | Não previsto | Dois níveis: o temporizador de segurança de software pega o ciclo atrasado (`PARADA_SEGURA`), e o Task Watchdog do ESP-IDF reinicia a placa se o laço parar de vez (5 s) | Depois de qualquer reset, o robô volta para `ESPERA` e só anda com um novo aperto ([INT-6](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/97)) |
| 9 | Placas | Uma placa | O mesmo firmware roda no robô (ESP32-S3) e nos dois protótipos do PC2 (ESP32 comum), escolhidos no build | Os sensores são testados nos protótipos de borda e de inimigo, sem precisar do robô inteiro, e o mesmo código roda no robô |

<p align="center">Fonte: autoria própria.</p>

Os diagramas atualizados estão em [Diagrama de Classes](diagrama-de-classes.md), [Diagrama de Protocolos de Comunicação](diagrama-protocolos-comunicacao.md) e [Diagrama Funcional / Máquina de Estados](diagrama-maquina-de-estados.md).

## Estratégia de Combate v1 (resumo)

O documento completo está em [Estratégia de Combate v1](estrategia-de-combate-v1.md). A ideia cabe em uma frase: **não cair da arena vem primeiro, depois achar o oponente, e só então empurrar com tudo.**

**Prioridade em qualquer situação** (de cima para baixo):

1. `PARADA_SEGURA`: falha detectada durante o combate.
2. `FUGA_BORDA`: não cair vale mais que empurrar.
3. `ATAQUE`: oponente visível.
4. `BUSCA`: nada visível.

A Tabela 2 é a tabela de decisão, que vale quando nenhuma borda foi detectada. Os sensores de oponente são `ESQ`, `CENTRO` e `DIR`; "perto" significa CENTRO abaixo de `DIST_ATAQUE_CENTRO_MM` (300 mm).

<p align="center"><strong>Tabela 2: Decisão da estratégia sem borda detectada.</strong></p>

| Situação | Estado | O que o robô faz |
| :--- | :--- | :--- |
| Só CENTRO vê, **perto** | `ATAQUE` | Segue reto a 100% |
| Só CENTRO vê, **longe** | `ATAQUE` | Segue reto a 80% (velocidade plena só com o alvo confirmado) |
| CENTRO + um lateral | `ATAQUE` | Curva para o lado que viu, para centralizar |
| Só um lateral vê | `ATAQUE` | Curva fechada para o lado que viu |
| ESQ + DIR, sem CENTRO | `ATAQUE` | Segue reto a 80%: o alvo está entre os dois laterais, e sem o CENTRO não dá para confirmar que está perto |
| CENTRO "colado" por mais de 1,5 s | `ATAQUE` | Varia o ângulo do empurrão para tentar tirar o oponente pela lateral |
| Ninguém vê, oponente sumiu há pouco (< 0,5 s) | `BUSCA` | Gira no lugar para o lado onde ele foi visto por último |
| Ninguém vê, sem memória | `BUSCA` | Gira ~uma volta; se não achar, avança um pouco e gira no sentido contrário |

<p align="center">Fonte: autoria própria.</p>

**Fuga de borda.** Os 4 sensores de borda ficam nos cantos e só avisam quando já estão em cima da faixa branca. A reação depende de qual lado detectou, como mostra a Tabela 3.

<p align="center"><strong>Tabela 3: Manobra de fuga por lado da borda.</strong></p>

| Onde detectou | Manobra |
| :--- | :--- |
| Frente (`FRENTE`, `FRENTE_ESQ`, `FRENTE_DIR`) | Freia, dá ré (em curva se for canto) e gira para voltar ao centro |
| Trás (`TRAS`, `TRAS_ESQ`, `TRAS_DIR`) | Avança (em curva se for canto) |
| Lateral (`ESQUERDA`, `DIREITA`) | Gira 90° para dentro da arena e avança |
| Leitura impossível (`INCONSISTENTE`) | Para os motores; se persistir por mais de 300 ms, vai para `PARADA_SEGURA` |

<p align="center">Fonte: autoria própria.</p>

Terminada a manobra com os 4 sensores no preto, o robô volta para `BUSCA`. Se a borda continua acesa, a manobra se repete, e a terceira repetição com o mesmo lado leva à `PARADA_SEGURA` (sensor travado no branco).

## Como o firmware funciona

### Laço principal

O firmware repete um ciclo a cada **10 ms** (100 vezes por segundo), numa tarefa do FreeRTOS. Em cada ciclo, nesta ordem:

1. **Lê tudo.** O botão de partida, os 4 sensores de borda (a detecção confirmada e o nível atual de cada pino) e os 3 sensores de oponente.
2. **Confere falhas e alimenta o temporizador de segurança.** Os dois acontecem no mesmo ponto do ciclo, para o prazo cobrir uma volta inteira do laço (ver "Tratamento de falhas").
3. **Decide o estado**, com a prioridade **falha > borda > oponente**: se houver falha, ela vence; senão, a borda vence o ataque.
4. **Decide o movimento.** Na `FUGA_BORDA` quem comanda é a `ManobraFuga`; em `BUSCA` e `ATAQUE`, a estratégia.
5. **Aplica nos motores e no LED.** No combate, os drivers são habilitados antes do comando; fora dele, os motores freiam e só então o driver é desligado.

A borda vence o ataque porque cair da arena é a pior coisa que pode acontecer, e a falha vence a borda porque, com algo quebrado, nem a fuga é confiável.

### Máquina de estados

A Figura 1 mostra a máquina de estados do robô. Os detalhes de cada transição estão no [Diagrama Funcional / Máquina de Estados](diagrama-maquina-de-estados.md).

<p align="center"><strong>Figura 1: Máquina de estados do robô (PC2).</strong></p>

![Máquina de estados do PC2: INICIALIZACAO, ESPERA e ATRASO_PARTIDA levando ao estado composto COMBATE (BUSCA, ATAQUE, FUGA_BORDA), com FALHA e PARADA_SEGURA como estados terminais e as transições novas T14 e T15](assets/diagrama-maquina-de-estados.png)

<p align="center">Fonte: autoria própria.</p>

Em linguagem simples, a Tabela 4 descreve cada estado e a cor do LED.

<p align="center"><strong>Tabela 4: Estados do robô e cor do LED.</strong></p>

| Estado | O que está acontecendo | LED |
| :--- | :--- | :--- |
| `INICIALIZACAO` | Liga e testa os sensores | Vermelho |
| `ESPERA` | Pronto, aguardando o botão | Vermelho |
| `ATRASO_PARTIDA` | Botão apertado; o robô fica parado por 5 s (regra do desafio) | Vermelho |
| `BUSCA` | Procura o oponente | Verde |
| `ATAQUE` | Empurra o oponente | Verde |
| `FUGA_BORDA` | Sai da faixa branca e volta ao centro | Verde |
| `FALHA` | Algo falhou antes da luta; o robô nunca se moveu e não entra na luta | Vermelho |
| `PARADA_SEGURA` | Algo quebrou durante a luta; motores freados e desligados | Vermelho |

<p align="center">Fonte: autoria própria.</p>

`BUSCA`, `ATAQUE` e `FUGA_BORDA` formam o estado composto `COMBATE`. O fim do round e a intervenção do juiz são atendidos pela chave geral, que corta a alimentação; não são eventos da máquina.

### Tratamento de falhas

A Tabela 5 mostra a reação do robô a cada tipo de falha.

<p align="center"><strong>Tabela 5: Reação a cada tipo de falha.</strong></p>

| O que falha | O que o robô faz |
| :--- | :--- |
| Inicialização de LED, motor ou sensor de borda, ou o autoteste da borda | Vai para `FALHA` e não entra na luta |
| Qualquer falha em `ESPERA` ou `ATRASO_PARTIDA` (T14, T15) | `FALHA`: o robô ainda não se moveu |
| Erro no PWM de um motor durante a luta | `PARADA_SEGURA` |
| Leitura de borda impossível (`INCONSISTENTE`) por mais de 300 ms | `PARADA_SEGURA` |
| Mesma borda acesa depois de 3 fugas seguidas (sensor travado em "branco") | `PARADA_SEGURA` |
| Temporizador de segurança expira (o laço ficou mais de 50 ms sem responder) | `PARADA_SEGURA` |
| Laço parado de vez | O Task Watchdog reinicia a placa em 5 s, e o robô volta para `ESPERA` |
| Sensor de oponente morre (5 ciclos seguidos sem resposta no I²C) | Continua lutando em **modo degradado**: ataque limitado a 70% e busca a 30% |
| Os 3 sensores de oponente morrem | **Modo cego**: avança, foge da borda e repete |
| Ciclo do laço passa de 20 ms | Registra no log; 3 seguidos ativam o modo degradado |

<p align="center">Fonte: autoria própria.</p>

A regra por trás disso: falha de sensor de oponente não coloca o robô em risco de cair, então ele continua lutando. Falha de borda sim, então ele para.

## Evidências

### Testes automatizados (em host)

Os testes rodam no computador, sem hardware, sobre fakes de GPIO, PWM, relógio e I²C, e cobrem a lógica pura.

**Resultado na tag [`v0.5-pc2`](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/tags/v0.5-pc2): 384 testes em 49 suítes, todos passaram.** Para rodar: `./scripts/testes-host.sh`. A Tabela 6 mostra os principais grupos de teste.

<p align="center"><strong>Tabela 6: Testes em host da Integração.</strong></p>

| Grupo (suíte) | Testes | O que cobre |
| :--- | :-: | :--- |
| `MaquinaEstados` | 13 | Um teste por transição, T01 a T13, por exemplo `T09_AtaqueComBordaVenceEVaiParaFuga` |
| `MaquinaEstadosFalhas`, `FalhasRobo` | 2 + 13 | T14 e T15 (falha na espera e no atraso de partida vai para `FALHA`, sem ligar os motores); `PARADA_SEGURA` não volta a andar; laço atrasado e leitura travada levam à parada segura; reset no meio do combate volta para `ESPERA` sem motor; VL53 morto só deixa o robô mais lento |
| `Estrategia` | 15 | Cada linha das tabelas de decisão (3.2.1 a 3.2.3: casos **a** a **h**, travado, memória do alvo) |
| `EstrategiaIntegradaTeste`, `LadoVisto` | 7 + 4 | Busca (gira uma volta, avança e inverte o giro), memória do último lado visto, detecção de "travado" |
| `ModoDegradado`, `EstrategiaDegradadaTeste` | 18 + 12 | Comportamento com cada combinação de sensor de oponente morto, modo cego e contagem de ciclos atrasados |
| `ManobraFugaTest` | 19 | Fuga de cada lado, borda traseira no meio da ré, borda frontal nova durante o avanço, canto de 3 sensores, `INCONSISTENTE` e fuga repetida N vezes |
| `SensorBordaLadoBorda`, `SensorBordaTeste` | 4 + 11 | As 16 combinações dos 4 sensores de borda viram um dos 10 valores de `LadoBorda`; filtro de ruído |
| `CenarioRobo` | 13 | Cenários de combate completos, por exemplo `BordaTemPrioridadeSobreOponente` e `PartidaOponenteEsquerdaAosSeisSegundosEBordaAosSete` |
| Sensores de oponente (`Filtro`, `Autoteste`, `ConjuntoTeste`, `SensorOponenteTest`, `Vl53l0xTeste` e outras) | 101 | Filtro de mediana, autoteste, endereçamento dos 3 sensores (VL53L1X ou VL53L0X) e recuperação do barramento I²C. Detalhes no [Sensor Inimigo](sensor-inimigo.md) |
| Motores, botão, LEDs e bancada (`MotorTest`, `PonteH`, `Debounce`, `BotaoPartidaTeste`, `Bancada` e outras) | 89 | Ponte H nunca liga os dois sentidos juntos, rampa, partida de 5 s com debounce, modo bancada. Detalhes no [Controle do Motor](controle-do-motor.md) |

<p align="center">Fonte: autoria própria.</p>

### Simulação no Wokwi

O Wokwi roda o firmware de combate de verdade, com um analisador lógico nos pinos dos motores. Os roteiros, as figuras e os `.vcd` estão nas [evidências da simulação no Wokwi](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/docs/simulacao/evidencias-wokwi.md).

A Figura 2 mostra o circuito montado no Wokwi: a placa ESP32-S3, quatro botões brancos no lugar dos sensores de borda, o botão verde de partida, os LEDs vermelho e verde e o analisador lógico ligado aos pinos dos motores. A imagem é do teste de reset: depois de religar a placa no meio do combate, o robô voltou para `ESPERA`, com o LED vermelho aceso, e o log mostra o autoteste do boot. Os números de pino nos rótulos são os do mapa usado em 02/10/2026, antes do esquemático final.

<p align="center"><strong>Figura 2: Circuito do robô no Wokwi, depois de religar a placa no meio do combate.</strong></p>

![Circuito no Wokwi com a ESP32-S3, os botões de borda e de partida, os LEDs e o analisador lógico, com o LED vermelho aceso depois do reset](assets/integracao-wokwi-circuito.png)

<p align="center">Fonte: autoria própria, simulação no Wokwi.</p>

[Abrir imagem em tamanho original](assets/integracao-wokwi-circuito.png)

**[BOR-6 (#79)](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/79): fuga de borda.** As 15 combinações de sensores de borda e as regras 1, 2, 3 e 5 passaram. Em todas, a sequência de estados estava certa, o LED vermelho terminou aceso e o analisador lógico mostrou a manobra no lado correto. A regra 5 (sensor preso) levou à `PARADA_SEGURA` depois de 3 manobras iguais.

A Figura 3 é o monitor serial de um desses cenários, com os sensores da frente (FE e FD) no branco: o robô sai da espera (estado 1 → 2), entra na busca (2 → 3), foge da borda (3 → 5) e, como os sensores continuam no branco, vai para a parada segura (5 → 6).

<p align="center"><strong>Figura 3: Monitor serial do cenário de borda frontal no Wokwi.</strong></p>

![Monitor serial do Wokwi com o boot, o autoteste e as trocas de estado 1 para 2, 2 para 3, 3 para 5 e 5 para 6](assets/integracao-wokwi-log-borda.jpg)

<p align="center">Fonte: autoria própria, simulação no Wokwi.</p>

[Abrir imagem em tamanho original](assets/integracao-wokwi-log-borda.jpg)

- *Achado:* cada etapa da manobra durava 10 ms (um ciclo) a mais que o valor do `config.h`. A causa era a comparação de tempo exata com o relógio lido em pontos diferentes do ciclo, e foi corrigida no [!39](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/39).
- *Limitação:* o Wokwi não tem VL53L1X, então o robô nunca entra em `ATAQUE` e a borda durante o ataque não pode ser simulada. Esse caso é coberto pelos testes em host, como `CenarioRobo.BordaTemPrioridadeSobreOponente`.

**[INT-6 (#97)](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/97): reset no meio do combate.** Depois de cortar e religar, o robô volta para `ESPERA` com o LED vermelho, os drivers ficam desligados até o botão ser apertado e a partida leva 5,004 s, igual à de antes do corte.

A Figura 4 é o analisador lógico do mesmo teste: os sinais de habilitação dos drivers (D1 e D4) e os PWM dos motores ficam em 0 desde o boot até o novo aperto do botão (D6), e só sobem 5,004 s depois, junto com o LED verde. Isso mostra que o robô não se move sozinho depois de um reset.

<p align="center"><strong>Figura 4: Sinais dos motores depois de religar a placa no meio do combate.</strong></p>

![Analisador lógico depois do reset: EN e PWM em 0 até o aperto do botão, e EN e LED verde subindo 5,004 s depois](assets/motor-int6-reset-vcd.png)

<p align="center">Fonte: autoria própria, simulação no Wokwi.</p>

[Abrir imagem em tamanho original](assets/motor-int6-reset-vcd.png)

- *Achado:* nos primeiros ~1,37 s do boot, antes de o firmware assumir os pinos, alguns sinais dos drivers aparecem em nível alto. O pull-down de 10 kΩ nas entradas do BTS7960, que o documento de Motores e Drivers do PC1 já pede, mantém o robô parado nesse intervalo.

### Protótipos do PC2

O firmware de combate rodou nos dois protótipos com ESP32 comum, que não têm motores. A decisão do robô aparece no log serial e nos LEDs. Resultados, logs e vídeos nas [evidências dos protótipos](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/docs/ensaios/evidencias-prototipos.md). A Tabela 7 resume os resultados.

<p align="center"><strong>Tabela 7: Resultados nos protótipos do PC2.</strong></p>

| Protótipo | Issue | Resultado |
| :-- | :-- | :-- |
| Borda (4 TCRT5000, botão e LEDs) | [INT-8 (#99)](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/99) | Partida com 5000 ms exatos, LED vermelho nos 5 s e verde em `BUSCA`. Cada sensor de borda leva a `BUSCA -> FUGA_BORDA` com o lado certo, e `FE` + `TE` juntos dão `ESQUERDA`. Reset pelo EN no meio do combate volta para `ESPERA`, parado. Sensor desconectado leva a `FALHA`. Laço de 141 a 174 µs em combate |
| Inimigo (2 VL53L1X e 1 VL53L0X) | [INT-8 (#99)](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/99), [INI-8 (#90)](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/90) | Os 3 sensores juntos: `OK` no boot, `BUSCA -> ATAQUE` com a detecção no lado certo e, sem o alvo, a volta para `BUSCA`. Um VL53 desconectado com a placa ligada foi declarado morto em ~42 ms, e o robô seguiu lutando em modo degradado, sem ataque falso. Laço com média de 2,9 ms e máximo de 8,7 ms (14/10) |

<p align="center">Fonte: autoria própria.</p>

Com o branco parado sob um sensor durante a fuga, o protótipo de borda foi de `FUGA_BORDA` para `PARADA_SEGURA` em ~610 ms: é a regra 5 (sensor preso) agindo como esperado.

No robô (ESP32-S3), os motores rodaram com o firmware de bancada em 16/10: os dois nos dois sentidos, 5 min a 100% com as rodas no ar e reto no chão a 20% e a 100%, sem reinício da placa. Detalhes no [Controle do Motor](controle-do-motor.md#ensaios-no-robo).

## Adequações de build

O **mesmo código-fonte** gera o firmware das três placas. A placa é escolhida no build e o `CMakeLists.txt` cuida do resto: o chip, o `sdkconfig` e a definição de compilação que o `config.h` usa para ajustar só o que muda. Nenhuma lógica de estratégia é duplicada. A Tabela 8 mostra o que muda em cada placa.

<p align="center"><strong>Tabela 8: Placas do firmware.</strong></p>

| Placa | Comando | Chip | O que muda |
| :--- | :--- | :--- | :--- |
| Robô final (ESP32-S3 N16R8) | `./scripts/build.sh combate` (padrão `robo`) | `esp32s3`, com `sdkconfig.robo` | Botão fecha para 3,3 V (pull-down interno); sensores de borda leem baixo no branco |
| Protótipo de borda (ESP32 comum, 4 TCRT5000, botão e LEDs) | `./scripts/build.sh combate prototipo-borda` | `esp32`, com `sdkconfig.prototipo` | Botão fecha para 3,3 V (pull-down interno); sensores de borda leem baixo no branco; sem motores nem VL53 |
| Protótipo de inimigo (ESP32 comum, 3 sensores de oponente: VL53L1X ou VL53L0X) | `./scripts/build.sh combate prototipo-inimigo` | `esp32`, com `sdkconfig.prototipo` | Sem botão e sem sensores de borda: o combate parte sozinho 5 s depois de ligar e a borda nunca dispara. Serve para ver `BUSCA -> ATAQUE` com os VL53 de verdade |

<p align="center">Fonte: autoria própria.</p>

Cada placa tem o seu próprio mapa de pinos (`config/pinos.h`). Os testes em host conferem os três mapas (`Pinos`, `PinosPrototipoBorda` e `PinosPrototipoInimigo`): nenhum pino proibido para o chip, nenhum pino repetido e só os periféricos que a placa realmente tem.

**Modo do firmware.** Além da placa, o build escolhe o modo (primeiro argumento do `build.sh`), descrito na Tabela 9.

<p align="center"><strong>Tabela 9: Modos do firmware.</strong></p>

| Modo | Para quê |
| :--- | :--- |
| `combate` (padrão) | Laço de combate com log na serial, para desenvolver |
| `bancada` | Menu na serial para acionar cada peça isolada |
| `competicao` | Laço de combate sem nenhuma saída serial, com o `sdkconfig.competicao` |

<p align="center">Fonte: autoria própria.</p>

Cada combinação de modo e placa sai numa pasta de build própria (por exemplo, `build-bancada-prototipo-borda/`), com o próprio `sdkconfig`.

**Observação sobre o I²C.** O barramento dos VL53 roda a 100 kHz, porque 400 kHz não funcionou no protótipo de inimigo (protoboard, fios longos). O valor precisa ser revisto na placa do robô.

**Parâmetros provisórios.** Boa parte do `config.h` está marcada como `PROVISÓRIO` e depende dos ensaios com o robô montado ([MOT-7 (#71)](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/71)). Os testes cobrem os valores possíveis, e não só os atuais.

## Referências

1. GRUPO 03. *Estratégia de Combate v1.* Disponível em: [estrategia-de-combate-v1.md](estrategia-de-combate-v1.md).
2. GRUPO 03. *Firmware do Robô de Sumô (repositório `software`).* Disponível em: [README](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/README.md).
3. GRUPO 03. *Evidências da simulação no Wokwi* e *Evidências dos protótipos do PC2.* Disponível em: [evidencias-wokwi.md](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/docs/simulacao/evidencias-wokwi.md) e [evidencias-prototipos.md](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/docs/ensaios/evidencias-prototipos.md).
4. UNIVERSIDADE DE BRASÍLIA. *Desafio: Sumô de Robôs.* Brasília: Universidade de Brasília, 2026. Disponível em: [Regras do Desafio](https://drive.google.com/file/d/1H4QkGsBP4QyENfuXMokvxSG20EZYApXl/view?usp=sharing).

## Histórico de Versões

<p align="center"><strong>Tabela 10: Histórico de versões.</strong></p>

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 12/10/2026 | Versão inicial: estratégia resumida, funcionamento, evidências e adequações de build (INT-11) | Rodrigo Mattos de Figueiredo Ayres Bezerra |
| 1.1 | 13/10/2026 | Adequações em relação ao PC1, ordem do laço e LEDs corrigidos, caso ESQ + DIR como no código, evidências dos protótipos, figura do PC2 e formato do artefato | Diego Sousa Leite |
| 1.2 | 14/10/2026 | Total de testes alinhado à tag `v0.3-pc2` (DOC-1) | Gabriel Lima da Silva |
| 1.3 | 17/10/2026 | Protótipo de inimigo de 14/10 (VL53L0X, 3 sensores, sensor desconectado), testes dos motores no robô e tag `v0.5-pc2` | Diego Sousa Leite |

<p align="center">Fonte: autoria própria.</p>
