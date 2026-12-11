# Controle do Motor

- **Ponto de Controle:** PC2
- **Área:** Software
- **Frente:** Controle do Motor
- **Responsáveis:** Gabriel Lima da Silva, Gabriel Soares dos Anjos e Letícia Torres Soares Martins

## Introdução

O robô tem dois motores, um de cada lado, e faz curva girando um lado mais rápido que o outro (*skid-steer*). Cada motor está ligado a um driver BTS7960 (ponte H). O firmware comanda cada driver com dois sinais de PWM, um por sentido de giro, e um pino de habilitação (EN). A frente também é dona da partida: o botão, o atraso de 5 s e os LEDs.

A base desta seção são dois documentos do PC1: [Motores e Drivers](../../PontoDeControle_01/Eletronica-Energia/motores-e-drivers.md), em que a Eletrônica escolheu motor, driver e pinos, e o [Diagrama de Classes do PC1](../../PontoDeControle_01/Software/diagrama-de-classes.md), que definiu a classe `Motor`. Aqui registramos o que mudou desde então, como o código funciona e o que já foi testado. A classe como está hoje aparece no [Diagrama de Classes do PC2](diagrama-de-classes.md) (Figura 3, Controle do Motor).

O código está no repositório [`software`](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software): component [`motor`](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/tree/main/components/motor) ([MOT-1](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/65), [MOT-2](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/66), [MOT-4](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/68), [MOT-5](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/69) e [MOT-7](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/71)), partida no component [`robo`](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/tree/main/components/robo) ([MOT-3](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/67)) e LEDs no component [`led`](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/tree/main/components/led) ([MOT-6](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/70)).

## Adequações em relação ao PC1

A Tabela 1 resume as adequações em relação ao PC1.

<p align="center"><strong>Tabela 1: Adequações em relação ao PC1.</strong></p>

| # | Adequação | No PC1 | No PC2 | Motivo |
| :-: | :-- | :-- | :-- | :-- |
| 1 | PWM pelo LEDC | O Diagrama de Classes usava o MCPWM (`mcpwm_timer_handle_t` em `inicializar`), e o doc de Motores e Drivers usava o LEDC | LEDC a 20 kHz e 10 bits, por trás da interface `hal::Pwm`. O `Motor` não sabe qual periférico gera o PWM, e `inicializar()` não recebe mais o *timer* | O LEDC já existia na HAL e roda no Wokwi. A comparação completa está em [LEDC × MCPWM](#ledc-mcpwm) |
| 2 | Um EN por driver | O doc de Motores e Drivers ligava os 4 EN num único `DRV_EN`, ainda em avaliação. O Diagrama de Classes tinha 2 EN por motor | A Eletrônica uniu R_EN e L_EN na placa, e cada driver tem o seu EN. `habilitar()` e `desabilitar()` agem só no próprio lado | Permite desligar um motor sem mexer no outro |
| 3 | Freio ativo em `parar()` | `parar()` zerava a potência e mantinha o motor habilitado | `parar()` põe duty 0 nos dois lados com EN alto. O BTS7960 liga os dois transistores de baixo, o motor fica em curto e para mais rápido. `desabilitar()` baixa o EN e deixa o motor solto. Depois de um `desabilitar()`, o `parar()` não religa o EN | A margem até a borda é de 185 mm, e em roda livre o robô não para a tempo. `desabilitar()` é o estado de falha (`PARADA_SEGURA`), e só um `habilitar()` tira o motor dele |
| 4 | Rampa de aceleração | Não existia. O pico de corrente da partida só entrava no dimensionamento da bateria | A potência muda no máximo `RAMPA_PCT_POR_CICLO` (20 pontos) a cada ciclo do laço, ao acelerar, ao desacelerar e ao inverter. Um pedido de 0 freia na hora, e a fuga de borda pode pular a rampa | Sair de parado para 100%, ou inverter de uma vez, derruba a tensão da bateria e pode reiniciar o ESP32 por *brownout*. Reiniciar no meio da luta é derrota (RFE-03). Ver [a rampa](#a-rampa) |
| 5 | Fator de correção por lado | Não existia | O construtor do `Motor` recebe um `fatorCorrecao` entre 0 e 1, que multiplica o duty de saída. Os valores ficam em `FATOR_CORRECAO_MOTOR_ESQ/DIR`, no `config.h` | Os dois motores nunca giram igual, e o robô puxa para um lado. O lado mais rápido recebe fator menor que 1 ([MOT-7](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/71)) |
| 6 | Pinos do ESP32-S3 | GPIO 25, 26, 32 e 33 para PWM e 27 para o `DRV_EN`, num ESP32-WROOM-32 | Pinos do ESP32-S3, na tabela abaixo | O robô passou a usar o ESP32-S3. O mapa segue o esquemático da Eletrônica de 13/10/2026 |

<p align="center">Fonte: autoria própria.</p>

### LEDC × MCPWM

A escolha saiu na [MOT-1](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/65), e o Gabriel Lima registrou o motivo no [MR !11](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/11) do repositório `software`, usando os três critérios da issue, comparados na Tabela 2.

<p align="center"><strong>Tabela 2: Comparação entre LEDC e MCPWM.</strong></p>

| Critério | LEDC (escolhido) | MCPWM |
| :-- | :-- | :-- |
| Facilidade de uso | *Timer*, canal e duty. A HAL já tinha o `hal::PwmLedc` desde a [COO-2](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/60) | *Timer*, operador, comparador e gerador para chegar ao mesmo sinal. Não existe na HAL |
| Suporte no simulador | O Wokwi simula | O Wokwi não simula, e as simulações da partida e da fuga de borda ficariam sem o PWM dos motores |
| Sincronismo entre os motores | Todos os canais usam o mesmo *timer*, com a mesma frequência e resolução, e o *skid-steer* só precisa disso | Oferece sincronismo de fase e tempo morto por hardware, que não usamos: o BTS7960 tem RPWM e LPWM independentes, e o software já impede PWM nos dois lados |

<p align="center">Fonte: autoria própria.</p>

Se o MCPWM fizer falta no futuro, basta escrever outra implementação de `hal::Pwm`, sem tocar no `Motor`.

### Mapa de pinos

A Tabela 3 mostra o pino de cada sinal no PC1 e no robô atual, com o canal do LEDC.

<p align="center"><strong>Tabela 3: Mapa de pinos dos motores.</strong></p>

| Sinal | PC1 (WROOM-32) | Robô, ESP32-S3 ([`pinos.h`](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/components/config/include/config/pinos.h)) | Canal do LEDC |
| :-- | :-: | :-: | :-: |
| RPWM esquerdo (frente) | 25 | 14 | 0 |
| LPWM esquerdo (ré) | 26 | 13 | 1 |
| EN esquerdo (R_EN + L_EN) | 27 (`DRV_EN`, comum aos dois) | 12 | - |
| RPWM direito (frente) | 32 | 11 | 2 |
| LPWM direito (ré) | 33 | 10 | 3 |
| EN direito (R_EN + L_EN) | 27 (`DRV_EN`, comum aos dois) | 9 | - |
| Corrente (IS) esquerdo / direito | 35 (`I_SENSE`, comum aos dois) | não ligado | - |

<p align="center">Fonte: autoria própria.</p>

- No esquemático final, os pinos IS (corrente) dos drivers não chegam na ESP32, e o firmware não lê a corrente.
- Os protótipos do PC2 (borda e inimigo) não têm motores. Neles, os pinos do motor valem `PINO_NAO_LIGADO` e a HAL descarta as escritas.

## Funcionamento

### Do percentual ao driver

Para quem chama o `Motor`, a potência é um percentual com sinal: `definirPotencia(50)` anda para a frente a meia velocidade, `definirPotencia(-100)` dá ré total e `definirPotencia(0)` para. Em cada chamada, o `Motor` faz quatro contas:

1. Limita o pedido a [-100, 100].
2. Aplica a rampa: anda no máximo 20 pontos na direção do pedido.
3. Converte o percentual nos sinais do driver com `calcularSaida`. Valor positivo vai para o RPWM, negativo para o LPWM, e o módulo vira duty de 0 a 1023 (10 bits). Com 50%, sai RPWM = 511 e LPWM = 0.
4. Multiplica o duty pelo fator de correção do lado, com `corrigirSaida`.

Depois das contas, o `Motor` escreve nos pinos numa ordem fixa: zera os dois PWM e só então liga o lado novo. Na ordem inversa, os dois lados passariam um instante em PWM, o que fecha um curto na bateria. Quando o pedido é desabilitar, o EN cai antes de qualquer outra escrita.

A Figura 1 resume esse caminho, do pedido de potência até os pinos do driver.

<p align="center"><strong>Figura 1: Caminho de um pedido de potência até o driver.</strong></p>

![Fluxo do definirPotencia: limita o pedido, aplica a rampa quando o pedido não é zero nem fuga, converte em RPWM, LPWM e EN, corrige pelo fator do lado e escreve nos pinos](assets/motor-fluxo-potencia.png)

<p align="center">Fonte: autoria própria.</p>

Os passos 2 a 4 são funções puras, declaradas em [`ponte_h.h`](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/components/motor/include/motor/ponte_h.h): recebem números e devolvem números, sem acessar hardware. Isso permite testá-las no computador, incluindo a garantia de que RPWM e LPWM nunca saem ligados juntos.

### Parar, frear e desabilitar

A Tabela 4 compara as três formas de parar o motor.

<p align="center"><strong>Tabela 4: Formas de parar o motor.</strong></p>

| Método | Efeito no driver | Uso |
| :-- | :-- | :-- |
| `definirPotencia(0)` ou `parar()` | Duty 0 nos dois lados com EN alto (freio ativo) | Fim de manobra, antes de inverter o sentido e na saída do combate |
| `desabilitar()` | EN baixo, ponte em alta impedância, motor solto | Falha (`PARADA_SEGURA`) e boot. Os comandos de giro ficam bloqueados até um `habilitar()` |
| `inicializar()` | Configura o EN primeiro e o deixa baixo, depois zera os dois canais | Ao ligar a placa. Se um canal falhar na configuração, o driver continua desligado |

<p align="center">Fonte: autoria própria.</p>

### A rampa

A rampa limita quanto a potência de um motor pode mudar de um ciclo do laço para o outro. Sem ela, um pedido de 0% para 100% chegaria ao driver de uma vez, e o motor puxaria da bateria um pico de corrente capaz de derrubar a tensão da placa. Com a rampa, a potência sobe em degraus. O laço do robô roda a cada 10 ms e chama `definirPotencia` uma vez por motor em cada volta. Com passo de 20 pontos, a Tabela 5 mostra quanto tempo cada mudança leva.

<p align="center"><strong>Tabela 5: Tempo de cada mudança de potência com a rampa.</strong></p>

| Mudança pedida | Chamadas | Tempo |
| :-- | :-: | :-: |
| 0% → 100% | 5 (20, 40, 60, 80, 100) | 50 ms |
| 100% → -100% | 10 (80, 60, ..., 0, ..., -100) | 100 ms |
| qualquer valor → 0% | 1 | imediato |

<p align="center">Fonte: autoria própria.</p>

A inversão passa pelo zero aos poucos, porque é nela que o pico de corrente é maior. O pedido de 0 não passa pela rampa: frear não puxa corrente da bateria, e o contrato do `motor.h` define 0 como `parar()`.

A fuga de borda também pula a rampa. O `Robo` passa `ignorarRampa = true` para o `Motor` apenas no estado `FUGA_BORDA`. A ré da fuga dura 300 ms, e com a rampa ela gastaria os primeiros 50 ms subindo até -100%. Busca e ataque continuam usando a rampa.

O passo de 20 pontos é provisório. O teste em hardware são 20 partidas bruscas (0 → 100% e 100% → -100%) sem reiniciar a placa, e o valor diminui se houver reset. O detector de *brownout* do ESP32 está ligado (`CONFIG_ESP_BROWNOUT_DET`, no `sdkconfig.defaults`), e a cada boot o firmware escreve no log o motivo do último reset (`Motivo do reset: brownout`). Assim o ensaio identifica se a placa reiniciou por queda de tensão.

### Partida: botão, 5 s e LEDs

Pelas regras, o robô fica parado por 5 s ± 0,2 s depois do aperto do botão, com o LED vermelho aceso (RFE-24, RFE-25). Duas classes do `robo` cuidam disso. Nenhuma delas espera o tempo passar: as duas recebem o horário atual como parâmetro, e o laço segue rodando.

- `Debounce`: o botão mecânico repica e gera várias bordas num aperto só (RFE-23). A primeira borda conta e inicia a contagem, e as bordas dentro de `DEBOUNCE_BOTAO_MS` (50 ms, provisório) são ignoradas. A janela começa no último aperto aceito, e não na última borda, para que ruído constante no pino não segure a partida.
- `TemporizadorPartida`: conta `ATRASO_PARTIDA_MS` (5000 ms) a partir do aperto aceito. Durante a contagem, os motores ficam desabilitados e o LED vermelho aceso. No fim, o robô entra em busca e acende o LED verde.

A classe `Led` só liga e desliga um pino. Os LEDs são de 12 V e acendem por um transistor 2N2222, por isso o nível lógico que acende é configurável (`LED_ATIVO_ALTO`, confirmado com a Eletrônica).

## Evidências

Os protótipos do PC2 não têm motor. Em 16/10, os motores rodaram no próprio robô (ESP32-S3), com o firmware de bancada: é a primeira evidência em hardware desta frente. A Tabela 6 resume as três fontes de evidência.

<p align="center"><strong>Tabela 6: Fontes de evidência do Controle do Motor.</strong></p>

| Evidência | O que mostra | Situação |
| :-- | :-- | :-- |
| [Testes em host](#testes-em-host) | A lógica: ponte H sem curto, freio e desabilitação, rampa, fator de correção, debounce e 5 s | Concluído, roda no CI em todo MR |
| [Simulação no Wokwi](#simulacao-no-wokwi) | O firmware real com o LEDC real: motores parados no boot, 5 s até a partida, duty de cada lado e sentido das manobras da fuga | Concluído ([MOT-6](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/70), [INT-6](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/97) e [BOR-6](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/79)) |
| [Ensaios no robô](#ensaios-no-robo) | Os motores reais: sentido, potência máxima por 5 min e andar no chão | Concluído (16/10) |

<p align="center">Fonte: autoria própria.</p>

### Testes em host

Os testes rodam no computador. A HAL é trocada por um *fake* que registra cada escrita de PWM e de EN (instruções no [README do firmware](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/README.md#testes-em-host)). Na tag [`v0.5-pc2`](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/tags/v0.5-pc2), os 384 testes do firmware passam. A Tabela 7 mostra o que cada arquivo de teste cobre.

<p align="center"><strong>Tabela 7: Testes em host do Controle do Motor.</strong></p>

| Arquivo | Testes | Cobertura |
| :-- | :-: | :-- |
| [`test_ponte_h.cpp`](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/test/host/testes/motor/test_ponte_h.cpp) | 11 | 50% → RPWM 511; -50% → LPWM 511; 0, ±100 e ±150 (limitado a 100); nenhuma entrada liga RPWM e LPWM juntos; freio com EN alto; desabilitado com EN baixo; passo da rampa nos dois sentidos; fator de correção arredondado e limitado a [0, 1] |
| [`test_motor.cpp`](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/test/host/testes/motor/test_motor.cpp) | 17 | Driver desabilitado e PWM de 20 kHz / 10 bits após `inicializar()`; frente e ré nos canais certos; freio e desabilitação; comandos ignorados até `habilitar()`; troca de sentido sem os dois PWM ativos; `parar()` não religa depois de `desabilitar()`; rampa de 0 a 100% e de 100% a -100%; fuga e freio sem rampa; fator de correção no duty sem alterar a rampa |
| [`test_partida.cpp`](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/test/host/testes/robo/test_partida.cpp) | 27 | Debounce (T01 a T07): cinco bordas em 3 ms contam como um aperto, a primeira borda vale, a janela conta do último aperto aceito. Atraso (T08 a T16): parado em 4790 ms e partida em 5000 ms, cancelar e reiniciar, tempo acima de 32 bits, repique não reinicia os 5 s. Botão por interrupção (B01 a B11): repique no aperto e na soltura gera um evento só, aperto fora da `ESPERA` é ignorado |
| [`test_led.cpp`](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/test/host/testes/led/test_led.cpp) | 9 | LED apagado depois de `inicializar()`, ligar e desligar nas duas polaridades, polaridade padrão lida do `config.h`, pino inválido não acende |
| [`test_bancada.cpp`](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/test/host/testes/bancada/test_bancada.cpp) | 11 (motor) | Comandos dos ensaios da [MOT-7](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/71): `motor` liga só o PWM do sentido pedido, `x` desabilita os dois, `reto` sobe pela rampa e freia no fim, `giro` gira os lados em sentidos opostos, `partidas` repete o ciclo sem curto na ponte (com rampa e em degrau) e o Enter freia na hora |

<p align="center">Fonte: autoria própria.</p>

No `Robo`, o teste `CenarioRobo.SoAFugaIgnoraARampaDosMotores` confere que só o estado `FUGA_BORDA` pede ao `Motor` para pular a rampa.

### Simulação no Wokwi

O Wokwi executa o firmware de combate com os pinos dos dois BTS7960 (D0 a D5), o botão (D6) e o LED verde (D7) ligados a um analisador lógico. Ao parar a simulação, o Wokwi gera um `.vcd` com esses sinais. A Tabela 8 resume as execuções, e as Figuras 2 a 5 mostram os sinais. O mapeamento dos canais e todas as figuras estão nas [evidências do Wokwi](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/docs/simulacao/evidencias-wokwi.md).

<p align="center"><strong>Tabela 8: Execuções no Wokwi.</strong></p>

| Execução | O que o `.vcd` mostra | Resultado |
| :-- | :-- | :-- |
| [Partida, MOT-6 (#70)](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/work_items/70), 10 rodadas | Do aperto ao LED verde: mínimo de 5000,9 ms e máximo de 5009,9 ms. Antes do aperto, vermelho aceso e verde apagado. Cada aperto teve de 59 a 193 bordas de repique e gerou um evento só | 10 de 10 dentro de 5 s ± 0,2 s |
| [Reset no meio do combate, INT-6 (#97)](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/docs/simulacao/evidencias-wokwi.md#int-6-97-reset-no-meio-do-combate) | Com o firmware no controle dos pinos, EN e PWM ficam em 0 até o aperto, inclusive depois de religar. Do aperto ao EN dos drivers: 5,004 s. Duty em combate, com alvo de 30%: 29,9% no esquerdo e 29,7% no direito | OK |
| [Fuga de borda, BOR-6 (#79)](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/docs/simulacao/evidencias-wokwi.md#bor-6-79-fuga-de-borda), 15 cenários | Freio, ré e giro (ou avanço) com o PWM no lado certo, e RPWM e LPWM de um mesmo driver nunca ligados juntos | OK |
| Rampa, comando `partidas 1` na bancada | Com rampa, a subida chega a 100% em 31 ms e a inversão de 100% para -100% leva 10 degraus de 10 ms (de 500 a 591 ms). Com `degrau`, os dois saltos são imediatos. Nas duas execuções, RPWM e LPWM do mesmo driver não ficam altos ao mesmo tempo | OK |

<p align="center">Fonte: autoria própria.</p>

A Figura 2 é a evidência da espera de 5 s exigida pelas regras. Em cada uma das 10 rodadas da partida no Wokwi, o analisador lógico mediu o tempo entre o aperto do botão e o LED verde: todas ficaram entre 5000,9 e 5009,9 ms, dentro dos 5 s ± 0,2 s.

<p align="center"><strong>Figura 2: Tempo entre o aperto do botão e o LED verde nas 10 rodadas da partida no Wokwi.</strong></p>

![Tempo entre o aperto do botão e o LED verde nas 10 rodadas do Wokwi, todas entre 5000,9 e 5009,9 ms](assets/motor-mot6-partida-medicoes.png)

<p align="center">Fonte: autoria própria, simulação no Wokwi.</p>

[Abrir imagem em tamanho original](assets/motor-mot6-partida-medicoes.png)

A Figura 3 mostra que o robô não anda sozinho depois de um reset, outra exigência das regras. A placa foi religada no meio do combate: os EN (D1 e D4) e os PWM ficam em 0 até o novo aperto do botão (D6), e os motores só são habilitados 5,004 s depois, junto com o LED verde.

<p align="center"><strong>Figura 3: Sinais dos motores depois de religar a placa no meio do combate.</strong></p>

![Sinais do Wokwi depois de religar a placa no meio do combate: EN e PWM dos motores em 0 até o aperto do botão, e EN e LED verde subindo 5,004 s depois](assets/motor-int6-reset-vcd.png)

<p align="center">Fonte: autoria própria, simulação no Wokwi.</p>

[Abrir imagem em tamanho original](assets/motor-int6-reset-vcd.png)

A Figura 4 mostra os motores durante uma fuga de borda, no cenário em que o sensor da frente-esquerda vê o branco. O robô dá ré com a roda direita mais lenta, (-100, -30), e gira à direita, (+70, -70), três vezes seguidas. O PWM salta direto para o valor pedido porque a fuga pula a rampa, e o RPWM e o LPWM de um mesmo driver nunca aparecem ligados juntos.

<p align="center"><strong>Figura 4: Sinais dos motores na fuga de borda do cenário 1 (sensor FE).</strong></p>

![Sinais do Wokwi no cenário 1 da fuga de borda: ré e giro à direita repetidos três vezes, com o PWM saltando direto para o valor pedido](assets/motor-bor6-cenario1-vcd.png)

<p align="center">Fonte: autoria própria, simulação no Wokwi.</p>

[Abrir imagem em tamanho original](assets/motor-bor6-cenario1-vcd.png)

Na Figura 3, dentro da faixa cinza (cerca de 1,4 s), alguns sinais dos drivers aparecem em nível alto, inclusive os dois PWM do motor esquerdo. Nesse intervalo o firmware ainda não rodou e não controla os pinos. Quem mantém o robô parado é o pull-down de 10 kΩ nas entradas do BTS7960, que o doc de [Motores e Drivers](../../PontoDeControle_01/Eletronica-Energia/motores-e-drivers.md#4-pinos-de-conexao) já pede.

A Figura 5 mostra a rampa funcionando no firmware real. Com a rampa, a inversão de 100% para -100% desce em 10 degraus de 10 ms; com `degrau`, os saltos são imediatos. A bancada usa as mesmas funções do `Motor` (`passoRampa`, `calcularSaida` e `corrigirSaida`). Na subida, o degrau de 20% dura um único período de PWM porque a bancada aplica os dois primeiros passos em seguida; no combate, o `Motor` aplica um passo por ciclo do laço.

<p align="center"><strong>Figura 5: Duty dos dois motores no comando partidas 1, com e sem rampa.</strong></p>

![Duty dos dois motores no Wokwi durante o comando partidas da bancada: com a rampa, a inversão desce em degraus de 20% a cada 10 ms; sem a rampa, salta de uma vez](assets/motor-rampa-wokwi.png)

<p align="center">Fonte: autoria própria, simulação no Wokwi.</p>

[Abrir imagem em tamanho original](assets/motor-rampa-wokwi.png)

### Ensaios no robô

Em 16/10/2026, robô com a placa principal (ESP32-S3-N16R8), os dois BTS7960 e a bateria, com o firmware de bancada da tag [`v0.4-pc2`](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/tags/v0.4-pc2). Os comandos foram enviados pela serial e o log das respostas está nas [evidências do robô](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/docs/ensaios/evidencias-robo.md). A Tabela 9 resume os testes, e os Vídeos 1 a 3 mostram o robô.

<p align="center"><strong>Tabela 9: Testes dos motores no robô em 16/10/2026.</strong></p>

| Teste | Resultado |
| :-- | :-- |
| Sentido de giro, 20%, rodas no ar | Os dois motores giram no sentido certo, para frente e para trás, cada um no seu canal (esquerdo: RPWM no GPIO 14, LPWM no 13) |
| 50% e 80%, rodas no ar | Os dois motores juntos, nos dois sentidos, com parada antes de inverter. Sem reinício da placa |
| 5 minutos seguidos a 100%, rodas no ar | Os dois motores com duty 1023 de 17:30:16 a 17:35:16. A placa não reiniciou, e o comando `x` no fim desabilitou os dois |
| `reto` no chão a 20% | 1,5 s, 3 s e duas vezes 10 s: o robô anda e freia sozinho no fim do tempo |
| `reto` no chão a 100% | Seis vezes por 2 s e uma por 4 s: arrancada pela rampa e freio ativo no fim, sem reinício da placa |

<p align="center">Fonte: autoria própria.</p>

O `reto` passa pela rampa e pelo fator de correção do `config.h`, como o combate, e o próprio firmware freia no fim do tempo, mesmo se o computador se desconectar. O fator de correção está em 1000/1000 nos dois lados.

<p align="center"><strong>Vídeo 1: Os dois motores girando com as rodas no ar.</strong></p>

<video controls preload="metadata" style="display:block;margin:0 auto;max-width:100%;max-height:520px;"><source src="../assets/videos/robo-motores-no-ar-16-10.mp4" type="video/mp4"></video>

<p align="center">Fonte: autoria própria.</p>

[Abrir o vídeo](assets/videos/robo-motores-no-ar-16-10.mp4)

<p align="center"><strong>Vídeo 2: Robô andando reto com o comando reto e freando no fim.</strong></p>

<video controls preload="metadata" style="display:block;margin:0 auto;max-width:100%;width:640px;"><source src="../assets/videos/robo-motores-andando-reto-16-10.mp4" type="video/mp4"></video>

<p align="center">Fonte: autoria própria.</p>

[Abrir o vídeo](assets/videos/robo-motores-andando-reto-16-10.mp4)

<p align="center"><strong>Vídeo 3: Robô empurrando uma caixa de papelão, com o log da serial no computador.</strong></p>

<video controls preload="metadata" style="display:block;margin:0 auto;max-width:100%;width:640px;"><source src="../assets/videos/robo-motores-empurrando-caixa-16-10.mp4" type="video/mp4"></video>

<p align="center">Fonte: autoria própria.</p>

[Abrir o vídeo](assets/videos/robo-motores-empurrando-caixa-16-10.mp4)

## Referências

1. GRUPO 03. *Motores e Drivers (PC1, Eletrônica/Energia).* Disponível em: [motores-e-drivers.md](../../PontoDeControle_01/Eletronica-Energia/motores-e-drivers.md).
2. GRUPO 03. *Diagrama de Classes (PC1 e PC2, Software).* Disponível em: [PC1](../../PontoDeControle_01/Software/diagrama-de-classes.md) e [PC2](diagrama-de-classes.md).
3. GRUPO 03. *Firmware do Robô de Sumô (repositório `software`): component `motor`.* Disponível em: [README do component](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/components/motor/README.md).
4. GRUPO 03. *Evidências da simulação no Wokwi.* Disponível em: [evidencias-wokwi.md](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/docs/simulacao/evidencias-wokwi.md).
5. INFINEON TECHNOLOGIES. *BTS7960 High Current PN Half Bridge: datasheet.* Neubiberg: Infineon Technologies, 2004.
6. ESPRESSIF SYSTEMS. *LED Control (LEDC): ESP-IDF API Reference, ESP32-S3.* Disponível em: [https://docs.espressif.com/projects/esp-idf/en/stable/esp32s3/api-reference/peripherals/ledc.html](https://docs.espressif.com/projects/esp-idf/en/stable/esp32s3/api-reference/peripherals/ledc.html).
7. UNIVERSIDADE DE BRASÍLIA. *Desafio: Sumô de Robôs.* Brasília: Universidade de Brasília, 2026. Disponível em: [Regras do Desafio](https://drive.google.com/file/d/1H4QkGsBP4QyENfuXMokvxSG20EZYApXl/view?usp=sharing).

## Histórico de Versões

<p align="center"><strong>Tabela 10: Histórico de versões.</strong></p>

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 10/10/2026 | Criação da seção do Controle do Motor no PC2, com adequações, funcionamento e evidências (MOT-9) | Gabriel Soares dos Anjos |
| 1.1 | 13/10/2026 | Link para o Diagrama de Classes do PC2 | Diego Sousa Leite |
| 1.2 | 14/10/2026 | Total de testes alinhado à tag `v0.3-pc2` (DOC-1) | Gabriel Lima da Silva |
| 1.3 | 17/10/2026 | Primeiros testes dos motores no robô (16/10), com vídeos, e tag `v0.5-pc2` | Diego Sousa Leite |

<p align="center">Fonte: autoria própria.</p>
