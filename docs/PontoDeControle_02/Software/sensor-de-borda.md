# Sensor de Borda

- **Ponto de Controle:** PC2
- **Área:** Software
- **Frente:** Sensor de Borda
- **Responsáveis:** Marco Tulio Soares de Deus, João Vitor Lopes Ribeiro e João Pedro Ferreira Moraes

## Introdução

O sensor de borda impede que o robô saia da arena. São quatro módulos TCRT5000, um em cada canto do chassi, olhando para o chão: a área de luta é preta e a borda tem uma faixa branca de 200 mm. Se algum sensor vê branco, o robô está perto de cair e precisa fugir para o lado oposto.

No PC1, a Eletrônica escolheu o sensor, a quantidade e o posicionamento ([Sensor de Borda do PC1](../../PontoDeControle_01/Eletronica-Energia/sensor-borda-especificacao.md)). Esta página mostra o que o software mudou em relação a essa especificação, como a detecção funciona no firmware e quais evidências mostram que ela está correta.

O código fica no repositório [`software`](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software), no component [`sensor_borda`](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/tree/main/components/sensor_borda) (issues [BOR-1](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/74) a [BOR-8](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/81)).

## Adequações em relação ao PC1

A Tabela 1 resume o que o software mudou em relação à especificação do PC1.

<p align="center"><strong>Tabela 1: Adequações em relação ao PC1.</strong></p>

| # | Adequação | O que havia no PC1 | O que foi feito no PC2 | Por quê |
| :-: | :-- | :-- | :-- | :-- |
| 1 | Polaridade parametrizada | A polaridade da saída digital (DO) "varia entre fabricantes" e devia virar constante de configuração | `config::BORDA_NIVEL_BRANCO` diz qual nível (0 ou 1) significa branco. O gatilho da interrupção (descida ou subida) sai dele | O ensaio da [BOR-7](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/80) confirmou que o módulo comprado dá nível baixo no branco: `BORDA_NIVEL_BRANCO = 0`. O código continua funcionando com os dois valores, e os testes rodam com os dois |
| 2 | Filtro de ruído | Ruído dos motores listado como risco ("falsa detecção paralisa o robô") | Um branco só vale se continuar branco por `config::BORDA_FILTRO_US` (200 µs). Pulso que já acabou é descartado | Requisito RFE-16: os motores podem induzir pulsos falsos no fio do sensor |
| 3 | Autoteste no boot | Ensaio de "falha de sensor" previsto só no plano de validação | Ao ligar, com o robô sobre o preto, nenhum dos 4 sensores pode ler branco. Se algum ler, o robô vai para `FALHA` (LED) e não luta. O log aponta o canto (`FE`, `FD`, `TE`, `TD`) | Requisito RFE-17: sensor solto, com defeito ou mal ajustado é descoberto antes da luta |
| 4 | Mapa de pinos por placa | GPIO 36, 39, 34 e 35 de um ESP32-WROOM-32 | Um mapa por placa, escolhido no build: robô (ESP32-S3) e protótipo de borda (ESP32 comum). Ver a tabela abaixo | O robô passou a usar o ESP32-S3, que não tem esses pinos livres. No PC2 o hardware real é o protótipo de borda, com o mapa do esquemático da Eletrônica |
| 5 | Lado da borda | "Identificar qual região do chassi cruzou a borda" | Os 4 sensores viram um `LadoBorda` com 10 valores (`NENHUM`, 4 lados, 4 cantos e `INCONSISTENTE`). A estratégia escolhe a fuga a partir dele | Uma tabela única, testada nas 16 combinações, evita que cada parte do código interprete os sensores de um jeito |

<p align="center">Fonte: autoria própria.</p>

### Mapa de pinos

A Tabela 2 mostra o pino de cada sensor no PC1, no robô e no protótipo de borda.

<p align="center"><strong>Tabela 2: Mapa de pinos dos sensores de borda.</strong></p>

| Sensor | PC1 (sugestão, WROOM-32) | Robô, ESP32-S3 ([`pinos.h`](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/components/config/include/config/pinos.h)) | Protótipo de borda, ESP32 comum ([`pinos_prototipo_borda.h`](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/components/config/include/config/pinos_prototipo_borda.h)) |
| :-- | :-: | :-: | :-: |
| Frente-esquerda (S1, `FE`) | 36 | 8 | 32 |
| Frente-direita (S2, `FD`) | 39 | 18 | 23 |
| Trás-esquerda (S4, `TE`) | 35 | 1 | 26 |
| Trás-direita (S3, `TD`) | 34 | 2 | 4 |

<p align="center">Fonte: autoria própria.</p>

- No robô, o mapa segue o esquemático da Eletrônica de 13/10/2026.
- No protótipo de borda, as saídas analógicas (AO) dos TCRT estão ligadas nos GPIO 34, 35, 27 e 14. O firmware não as usa, e um teste impede que algum desses pinos vire saída.
- O PC1 numerava os sensores como S1 a S4 no sentido horário (S3 = trás-direita). O software usa o nome do canto, que é o mesmo das teclas do Wokwi e do log.

### Impacto do filtro na margem de frenagem

O filtro começa a contar quando o laço vê a anotação da interrupção, então a confirmação só sai na volta seguinte do laço. **Na prática, o filtro dura um ciclo do laço (10 ms)**, e toda detecção chega 10 ms mais tarde.

O PC1 reservou ≈2 ms para "interrupção e laço" num orçamento de 10 ms. Com o atraso extra, a velocidade máxima segura (185 mm de margem, sem ímãs) cai de ~1,4 para ~1,3 m/s. Isso custa ~1,4 mm a mais de frenagem na velocidade da busca (≈ 0,14 m/s, a 40%) e ~3,5 mm na velocidade máxima do motor (≈ 0,35 m/s), conforme a [Estratégia de Combate v1](estrategia-de-combate-v1.md#352-velocidade-com-a-roda-de-55-mm). Foi aceito.

## Como a detecção funciona

O robô roda um laço que se repete a cada 10 ms (100 vezes por segundo). Ler os 4 sensores a cada volta funcionaria, mas uma passagem rápida pelo branco entre duas leituras poderia se perder. Por isso a detecção é dividida em três passos:

1. **Interrupção (ISR).** Quando o pino de um sensor muda para o nível de branco, o processador para o que está fazendo e executa uma função curtíssima, que só **anota** "este sensor viu branco" (uma *flag*). Ela não lê o pino nem decide nada: interrupção precisa terminar rápido.
2. **Flag.** A anotação fica guardada até alguém consultar. Ela é atômica, porque a interrupção e o laço podem rodar em núcleos diferentes do ESP32.
3. **Laço.** A cada volta, o laço pergunta a cada sensor se ele viu borda (`detectarBorda()`). O sensor confere se ainda está no branco e se o filtro de ruído aceitou. Os 4 resultados viram um `LadoBorda` e a estratégia decide a fuga. Quando a manobra termina, o laço apaga as anotações (`limparDeteccao()`).

A Figura 1 mostra esses três passos, do sensor até a fuga.

<p align="center"><strong>Figura 1: Caminho de uma detecção de borda, do sensor até a fuga.</strong></p>

![Fluxo da detecção de borda: a ISR anota a flag, o laço confere se o sensor continua no branco e se o filtro aceitou, combina os 4 sensores em LadoBorda e a estratégia foge para o lado oposto](assets/borda-fluxo-deteccao.png)

<p align="center">Fonte: autoria própria.</p>

Dois detalhes evitam que uma borda real se perca:

- **Robô ligado em cima da faixa.** Não há transição para a interrupção anotar, então a inicialização lê o pino e já deixa a anotação feita.
- **Limpar não esconde a borda.** Se a manobra terminou e o sensor continua no branco, a anotação é refeita na hora.

### Do sensor ao lado da borda

Na escala do robô, a borda é uma reta. Os sensores no branco ficam todos do mesmo lado dela, e isso só produz nenhum, um canto, dois vizinhos, três ou os quatro, como mostra a Tabela 3.

<p align="center"><strong>Tabela 3: Dos sensores no branco ao lado da borda.</strong></p>

| Sensores no branco | `LadoBorda` | Fuga |
| :-- | :-- | :-- |
| nenhum | `NENHUM` | nenhuma |
| um canto (ex.: `FE`) | o canto (`FRENTE_ESQ`) | para o canto oposto |
| dois vizinhos (ex.: `FE` + `FD`) | o lado (`FRENTE`) | para o lado oposto |
| três (ex.: `FE` + `FD` + `TE`) | o canto oposto ao sensor apagado (`FRENTE_ESQ`) | para o canto do sensor apagado |
| diagonal (`FE` + `TD` ou `FD` + `TE`) ou os quatro | `INCONSISTENTE` | a Integração decide; continua sendo borda, nunca é ignorado |

<p align="center">Fonte: autoria própria.</p>

Uma diagonal não pode ser produzida por uma reta: é ruído, sensor com defeito ou um canto que já passou da borda (sem chão, o TCRT5000 não recebe reflexo e lê preto). A tabela completa, com as 16 combinações, está no [`sensor_borda.h`](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/components/sensor_borda/include/sensor_borda/sensor_borda.h).

## Evidências

A Tabela 4.3 das regras pede evidência de **detecção de borda**. Ela vem de três fontes, da mais barata para a mais próxima do robô real, resumidas na Tabela 4.

<p align="center"><strong>Tabela 4: Fontes de evidência da detecção de borda.</strong></p>

| Evidência | O que prova | Situação |
| :-- | :-- | :-- |
| [Testes em host](#testes-em-host) | A lógica: filtro, autoteste, as 16 combinações, ISR → flag → laço, as duas polaridades | Concluído, rodando no CI a cada MR |
| [Simulação no Wokwi](#simulacao-no-wokwi) | O firmware real, com a HAL real, foge para o lado certo nos 15 cenários | Concluído ([BOR-6 (#79)](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/79)) |
| [Ensaios no protótipo de borda](#ensaios-no-prototipo-de-borda) | Os TCRT5000 de verdade, com a polaridade e os pinos reais | Concluído: borda e autoteste ([INT-8](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/99)), polaridade e refletância ([BOR-7](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/80)) |

<p align="center">Fonte: autoria própria.</p>

### Testes em host

Os testes rodam no computador, com a HAL trocada por um fake que permite "fingir" que um sensor viu branco e disparar a interrupção (ver o [README do firmware](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/README.md#testes-em-host)). Todos passam na `main`, a cada MR, no job `testes-host` do CI. A Tabela 5 mostra o que cada arquivo cobre.

<p align="center"><strong>Tabela 5: Testes em host do Sensor de Borda.</strong></p>

| Arquivo | Testes | O que cobre |
| :-- | :-: | :-- |
| [`test_sensor_borda.cpp`](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/test/host/testes/sensor_borda/test_sensor_borda.cpp) | 11 | ISR → flag → laço: cada pino marca só o seu sensor, pulso de ruído não marca nada, branco mais curto que o filtro não marca, ruído não atrapalha uma borda real depois, limpar rearma, limpar não esconde sensor que continua no branco, robô ligado em cima da faixa detecta |
| [`test_autoteste.cpp`](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/test/host/testes/sensor_borda/test_autoteste.cpp) | 6 | Filtro rejeita pulso curto e aceita nível estável; autoteste passa no preto, falha e aponta o canto certo. **Todos rodam com `BORDA_NIVEL_BRANCO = 0` e `= 1`** |
| [`test_lado_borda.cpp`](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/test/host/testes/sensor_borda/test_lado_borda.cpp) | 4 | As 16 combinações seguem a regra geométrica, os quatro lados são simétricos, as diagonais são `INCONSISTENTE` |
| [`test_contrato.cpp`](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/test/host/testes/sensor_borda/test_contrato.cpp) | 3 | Os valores dos enums são distintos e `NENHUM` não é o zero |
| [`test_pinos_prototipo_borda.cpp`](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/test/host/testes/config/test_pinos_prototipo_borda.cpp) | 6 | Mapa do protótipo: nenhum pino proibido ou repetido, nenhum nas saídas analógicas dos TCRT |

<p align="center">Fonte: autoria própria.</p>

A borda também aparece nos testes de integração do robô, que provam, por exemplo, que ela tem prioridade sobre o ataque: `CenarioRobo.BordaTemPrioridadeSobreOponente`, `CenarioRobo.PartidaOponenteEsquerdaAosSeisSegundosEBordaAosSete` e `MaquinaEstados.T09_AtaqueComBordaVenceEVaiParaFuga`.

### Simulação no Wokwi

O Wokwi roda o firmware de combate de verdade, com os 4 TCRT5000 trocados por botões e os motores ligados a um analisador lógico. O [roteiro da BOR-6](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/docs/simulacao/bor-6-roteiro-borda-combate.md) cobre as 15 combinações de sensores que produzem borda e quatro regras da fuga.

- **Firmware:** `main` em `a15500f`, executado em 03/10/2026 por Marco Tulio.
- **Resultado:** **os 15 cenários e as regras 1, 2, 3 e 5 passaram.** Em todos, o log mostra a sequência certa de estados, sem `Autoteste borda falhou` no boot, e o `.vcd` mostra a manobra no lado certo.
- **Detalhe de cada cenário, com `.vcd` e log:** [evidências do Wokwi](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/docs/simulacao/evidencias-wokwi.md#bor-6-79-fuga-de-borda).

A Tabela 6 mostra um exemplo de cada tipo de cenário e a manobra que o analisador lógico registrou.

<p align="center"><strong>Tabela 6: Um cenário de cada tipo no Wokwi.</strong></p>

| Tipo | Exemplo | Manobra vista no `.vcd` |
| :-- | :-- | :-- |
| Canto frontal | `FE` → `FRENTE_ESQ` | freio → ré → giro à direita |
| Frente reta | `FE` + `FD` → `FRENTE` | freio → ré → giro maior |
| Canto traseiro | `TE` → `TRAS_ESQ` | avanço |
| Lateral | `FE` + `TE` → `ESQUERDA` | giro à direita → avanço |
| Diagonal | `FE` + `TD` → `INCONSISTENTE` | motores parados até a `PARADA_SEGURA` |
| Regra 1 | traseiro acende durante a ré | ré cortada, giro em seguida |
| Regra 2 | frontal acende durante o avanço | avanço cortado, manobra reiniciada |

<p align="center">Fonte: autoria própria.</p>

A Figura 2 é o analisador lógico do cenário 1. A tecla do sensor da frente-esquerda (`FE`) fica apertada, como se o robô estivesse parado em cima da faixa: ele freia, dá ré e gira à direita, para longe da borda. Como a tecla continua apertada, a manobra se repete três vezes e o robô vai para `PARADA_SEGURA`, que é a regra do sensor preso no branco funcionando.

<p align="center"><strong>Figura 2: Sinais dos motores no cenário 1 do Wokwi (sensor FE).</strong></p>

![Cenário 1 do Wokwi: FE → FRENTE_ESQ](assets/borda-bor6-cenario1-vcd.png)

<p align="center">Fonte: autoria própria, simulação no Wokwi.</p>

**Achados.** Cada etapa da manobra durou 10 ms (um ciclo do laço) a mais que o valor do `config.h`. A causa era a comparação de tempo exata com o relógio lido em pontos diferentes do ciclo, e foi corrigida no [!39](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/39). O Wokwi não tem o sensor de oponente (VL53L1X), então na simulação o robô nunca entra em `ATAQUE`, e a borda durante um ataque não aparece em nenhum cenário. Esse caso é coberto pelos testes de integração citados na seção de testes em host, como `CenarioRobo.BordaTemPrioridadeSobreOponente`.

### Ensaios no protótipo de borda

O protótipo de borda é um ESP32 comum com os 4 TCRT5000 em 3,3 V, o botão de partida e os 2 LEDs, sem motores. A decisão do robô aparece no log serial e nos LEDs. A Tabela 7 resume os ensaios feitos nele.

<p align="center"><strong>Tabela 7: Ensaios no protótipo de borda.</strong></p>

| Ensaio | Issue | O que verifica | Situação |
| :-- | :-- | :-- | :-- |
| Polaridade e refletância | [BOR-7 (#80)](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/work_items/80) | Tensão do AO sobre preto e branco a 2, 4, 6 e 8 mm; nível do DO no branco (fecha `BORDA_NIVEL_BRANCO`); o que o pino lê com o sensor desconectado; cada sensor marca o canto certo no modo bancada | **Concluído**: menor diferença preto × branco de 2,223 V a 4 mm (meta ≥ 1,0 V); DO baixo no branco, então `BORDA_NIVEL_BRANCO = 0`. Ver abaixo |
| Autoteste com sensor desconectado | [INT-8 (#99)](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/docs/ensaios/evidencias-prototipos.md#protótipo-de-borda-integração), item da [BOR-5](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/78) | Ligar o protótipo com um sensor desconectado: o LED indica `FALHA` | **Concluído**: o autoteste reprova e o robô vai para `FALHA`, sem se mover |
| Borda no firmware de combate | [INT-8 (#99)](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/docs/ensaios/evidencias-prototipos.md#protótipo-de-borda-integração) | Papel branco em cada sensor: o log mostra o lado certo (`borda: FRENTE_ESQ`...) e `estado 3 -> 5 (BUSCA -> FUGA_BORDA)` | **Concluído**: os 4 sensores, um por vez, deram `FRENTE_ESQ`, `FRENTE_DIR`, `TRAS_ESQ` e `TRAS_DIR`, cada um com `3 -> 5` e a volta `5 -> 3` em ~410 a 630 ms. `FE` + `TE` juntos deram `ESQUERDA` |

<p align="center">Fonte: autoria própria.</p>

Resultados da [INT-8 (#99)](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/99) (13/10/2026, firmware da `main` em `e06034f`, `combate prototipo-borda`):

- **Boot** sem `Autoteste borda falhou`, depois de ajustar os trimpots dos módulos.
- **Partida** com os 5000 ms exatos: LED vermelho nos 5 s e verde em `BUSCA`.
- **Tempo do laço** de 141 a 174 µs em combate, bem abaixo dos 10 ms do ciclo.
- **Polaridade:** o protótipo funcionou com `BORDA_NIVEL_BRANCO = 0` (autoteste no preto e detecção nos 4 sensores). A [BOR-7](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/80) confirmou o valor (abaixo).

Os Vídeos 1 a 3 mostram o protótipo de borda rodando o firmware de combate, com o botão, os sensores de borda e os LEDs, e o log da serial na tela acompanhando cada troca de estado.

<p align="center"><strong>Vídeo 1: Protótipo de borda no firmware de combate, primeira parte, com o log na tela.</strong></p>

<video controls preload="metadata" style="display:block;margin:0 auto;max-width:100%;width:640px;"><source src="../assets/videos/borda-combate-a-14-10.mp4" type="video/mp4"></video>

<p align="center">Fonte: autoria própria.</p>

[Abrir o vídeo](assets/videos/borda-combate-a-14-10.mp4)

<p align="center"><strong>Vídeo 2: Protótipo de borda no firmware de combate: sensores, botão e LEDs.</strong></p>

<video controls preload="metadata" style="display:block;margin:0 auto;max-width:100%;max-height:520px;"><source src="../assets/videos/borda-combate-b-14-10.mp4" type="video/mp4"></video>

<p align="center">Fonte: autoria própria.</p>

[Abrir o vídeo](assets/videos/borda-combate-b-14-10.mp4)

<p align="center"><strong>Vídeo 3: Protótipo de borda no firmware de combate, terceira parte, com o log na tela.</strong></p>

<video controls preload="metadata" style="display:block;margin:0 auto;max-width:100%;width:640px;"><source src="../assets/videos/borda-combate-c-14-10.mp4" type="video/mp4"></video>

<p align="center">Fonte: autoria própria.</p>

[Abrir o vídeo](assets/videos/borda-combate-c-14-10.mp4)

O log da serial (gravado pelo Enrico) fica nas [evidências dos protótipos](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/docs/ensaios/evidencias-prototipos.md#protótipo-de-borda-integração), no repositório do firmware.

#### Polaridade e refletância (BOR-7)

Ensaio de 09/10/2026, com o firmware de bancada (`./scripts/build.sh bancada prototipo-borda`), executado por João Vitor Lopes Ribeiro e João Artur Leles. Tensão da saída analógica (AO) de cada sensor sobre preto e branco, e a diferença entre as duas, na Tabela 8.

<p align="center"><strong>Tabela 8: Leituras de preto e branco por altura (BOR-7).</strong></p>

| Altura | Menor tensão no preto | Maior tensão no branco | Menor diferença (sensor) | Saída digital (DO) |
| :-: | :-: | :-: | :-: | :-- |
| 2 mm | 2,100 V | 0,129 V | 1,999 V (`TD`) | Preto nos 4 sobre o preto, branco nos 4 sobre o branco |
| 4 mm | 2,345 V | 0,137 V | 2,223 V (`TD`) | Idem |
| 6 mm | 2,577 V | 0,158 V | 2,441 V (`TD`) | Idem |
| 8 mm | 2,691 V | 0,183 V | 2,543 V (`TD`) | Idem |

<p align="center">Fonte: autoria própria.</p>

- **Refletância:** na altura padrão (4 mm), a menor diferença é de 2,223 V, bem acima da meta da Eletrônica (≥ 1,0 V).
- **Polaridade:** os módulos dão nível **baixo no branco** e alto no preto. `BORDA_NIVEL_BRANCO = 0` deixou de ser `PROVISÓRIO` no `config.h` ([!51](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/51)).
- **Sensor desconectado:** o pino lê **branco** e não muda sozinho. Ao ligar, o autoteste reprova e o robô vai para `FALHA`. Se o cabo soltar durante a luta, aquele canto fica em branco e o robô entra em fuga de borda; depois de `N_FUGAS_REPETIDAS` manobras com a mesma borda, vai para `PARADA_SEGURA`, como no cenário 1 do Wokwi (Figura 2).

O Vídeo 4 mostra o ensaio, com as leituras analógicas no multímetro e as digitais no log.

<p align="center"><strong>Vídeo 4: Ensaio de polaridade e refletância dos TCRT5000.</strong></p>

<iframe style="display:block;margin:0 auto;max-width:100%;" width="640" height="360" src="https://www.youtube.com/embed/IGqOwEd6tI4" title="Ensaio de polaridade e refletância do TCRT5000" frameborder="0" allowfullscreen></iframe>

<p align="center">Fonte: autoria própria.</p>

A tabela por sensor e o CSV estão nas [evidências dos protótipos](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/docs/ensaios/evidencias-prototipos.md#ensaio-de-polaridade-e-refletância-do-tcrt5000-bor-7).

## Referências

1. GRUPO 03. *Sensor de Borda (PC1, Eletrônica/Energia).* Disponível em: [sensor-borda-especificacao.md](../../PontoDeControle_01/Eletronica-Energia/sensor-borda-especificacao.md).
2. GRUPO 03. *Firmware do Robô de Sumô (repositório `software`).* Disponível em: [README](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/README.md).
3. GRUPO 03. *Evidências da simulação no Wokwi.* Disponível em: [evidencias-wokwi.md](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/docs/simulacao/evidencias-wokwi.md).
4. UNIVERSIDADE DE BRASÍLIA. *Desafio: Sumô de Robôs.* Brasília: Universidade de Brasília, 2026. Disponível em: [Regras do Desafio](https://drive.google.com/file/d/1H4QkGsBP4QyENfuXMokvxSG20EZYApXl/view?usp=sharing).

## Histórico de Versões

<p align="center"><strong>Tabela 9: Histórico de versões.</strong></p>

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 10/10/2026 | Criação da seção do Sensor de Borda no PC2: adequações, funcionamento e evidências (BOR-9) | Marco Tulio Soares de Deus |
| 1.1 | 13/10/2026 | Resultados do protótipo de borda (#99), correção dos +10 ms (!39) e testes na `main` | Diego Sousa Leite |
| 1.2 | 14/10/2026 | Resultado da BOR-7 (#80): polaridade confirmada e tabela preto × branco (DOC-1) | Gabriel Lima da Silva |
| 1.3 | 17/10/2026 | Velocidade da busca alinhada à Estratégia v1 e log do protótipo | Diego Sousa Leite |

<p align="center">Fonte: autoria própria.</p>
