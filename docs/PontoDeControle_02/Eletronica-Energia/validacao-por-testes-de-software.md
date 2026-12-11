# Validação da Eletrônica por Testes de Software

**Ponto de Controle:** PC2
**Área:** Eletrônica/Energia
**Responsável:** Arthur Carvalho Leite
**Firmware avaliado:** tag `v0.5-pc2` do repositório de Software (a versão avaliada no PC2)

---

## 1. Introdução

O plano de ensino prevê que, se o projeto como um todo não funcionar, cada subsistema pode ser avaliado em separado, e que a equipe de hardware e software embarcado deve "mostrar que, dados certos valores de sinais de entrada nas placas/circuitos eletrônicos, os valores dos sinais de saída correspondem ao projetado/esperado". O RFE-36 da Eletrônica traduz essa exigência: o subsistema deve ser demonstrável de forma isolada, mediante rotina de testes que comprove a correspondência entre entrada e saída.

Parte dessa demonstração não precisa de bancada. O firmware do robô foi escrito com uma camada de abstração de hardware (HAL), e por isso quase todo o código roda também no computador, com "fakes" no lugar dos pinos, do PWM, do barramento I²C e do relógio. Os testes da equipe de Software usam essas fakes para conferir **qual sinal elétrico o ESP32 colocaria em cada pino** diante de cada entrada. Esta página reaproveita esses testes, e os logs dos ensaios em hardware, como evidência da Eletrônica, conforme orientação da coordenação da área: documentar a partir dos testes realizados pela equipe de Software, e não reproduzir o documento deles.

## 2. Metodologia

### 2.1 Validação em camadas

A literatura de sistemas embarcados descreve a validação em camadas: testes no computador com dublês de hardware, simulação, testes no microcontrolador e testes com o hardware real no laço (*hardware-in-the-loop*, HIL), cada um cobrindo o que o anterior não alcança. Compilar o código para o computador e testá-lo localmente é muito rápido, mas só cobre a parte independente de hardware; o que depende do componente físico precisa de ensaio real (DEADLOCK READER, [s. d.]). O uso de *mocks* e *fakes* é o que torna viável testar unitariamente sistemas embarcados (BOULDER ENGINEERING STUDIO, [s. d.]; GRENNING, 2011). Ferramentas como o Wokwi integram a simulação do ESP32 ao fluxo de testes do ESP-IDF (ESPRESSIF, 2026).

O projeto usa quatro camadas. A tabela mostra o que cada uma prova e o que **não** prova:

| Camada | Onde roda | O que prova para a Eletrônica | O que não prova |
| :--- | :--- | :--- | :--- |
| **1. Teste em computador** (GoogleTest + fakes da HAL) | Computador | A lógica de comando de cada saída: tabela verdade da ponte H, que RPWM e LPWM nunca ligam juntos, LEDs por estado, temporização de 5 s, debounce, tratamento de sensor desconectado | Que o pino certo foi soldado no lugar certo, que o sensor enxerga a faixa branca, que a bateria aguenta |
| **2. Simulação** (Wokwi, analisador lógico) | Computador, com o binário real do ESP32 | Os sinais elétricos nos pinos de saída ao longo do tempo, com o firmware compilado para o chip | Comportamento analógico, ruído, corrente |
| **3. Log do hardware real** (protótipos e robô) | ESP32 e ESP32-S3 | Tempos medidos pelo próprio microcontrolador (atraso de partida, laço de controle), detecção pelos sensores reais, ausência de reinício | Grandezas elétricas que o firmware não mede (tensão, corrente) |
| **4. Medição com instrumento** | Bancada | Tensões, correntes e contraste óptico | Lógica de firmware |

As camadas 3 e 4 são as que efetivamente validam o hardware; as camadas 1 e 2 garantem que, quando o hardware recebe ou produz um sinal, o firmware o trata como o projeto da Eletrônica especificou.

### 2.2 Reprodução dos testes em computador

Os testes foram reexecutados para este documento, a partir do repositório de Software, sem nenhuma modificação:

| Item | Valor |
| :--- | :--- |
| Versão | tag `v0.5-pc2` (commit `e4450dc`) |
| Data da execução | 17/10/2026 |
| Comando | `./scripts/testes-host.sh` (CMake + Ninja, GoogleTest 1.15.2) |
| Compilador | g++ 15.2.0 |
| **Resultado** | **384 testes em 49 conjuntos, 0 falhas** |
| Relatório | [`relatorio-testes-host-v0.5-pc2.xml`](assets/dados-validacao/relatorio-testes-host-v0.5-pc2.xml) |

## 3. Rastreabilidade: requisitos da Eletrônica × testes de software

A tabela relaciona cada requisito da Eletrônica que tem componente de firmware com os conjuntos de teste que o cobrem. O número entre parênteses é a quantidade de testes do conjunto, todos aprovados.

| RFE | Requisito (resumo) | Conjuntos de teste em computador | O que o teste confere no sinal |
| :--- | :--- | :--- | :--- |
| RFE-08 / RFE-12 | Parada e imobilidade após reset ou queda | `FalhasRobo` (13), `MaquinaEstados` (13) | `ResetNoMeioDoCombateVoltaParaEsperaSemMotor`, `FalhaNaEsperaNuncaLigaOsMotores`: EN dos drivers em nível baixo |
| RFE-13 / RFE-14 | Detectar a borda e identificar a região | `SensorBorda` (6), `SensorBordaLadoBorda` (4), `ContratoSensorBorda` (3), `ManobraFugaTest` (19) | As 16 combinações dos 4 sensores e o sentido da manobra de fuga |
| RFE-16 | Integridade de sinal dos sensores | `SensorBorda.T01_FiltroRejeitaPulsoCurto`, `T02_FiltroAceitaNivelEstavel` | Pulsos mais curtos que 200 µs (`BORDA_FILTRO_US`) não viram borda |
| RFE-17 | Autoteste dos sensores | `Autoteste` (17), `SensorBorda.T03`/`T04` | Sensor ausente ou incoerente leva a `FALHA`, sem motor |
| RFE-18 | Detecção do adversário | `SensorOponenteTest` (13), `Filtro` (23), `ConjuntoTeste` (18), `Vl53l0xTeste` (6) | Leitura inválida do VL53 não vira "oponente detectado" |
| RFE-19 | Acionamento independente com PWM | `MotorTest` (14), `MotorFatorTest` (3), `PonteH` (11) | Cada motor usa só os próprios canais; duty de 0 a 1023 |
| RFE-21 | Frenagem ativa e inversão | `PonteH.T07_FreioIgnoraPercentualEMantemEnLigado`, `MotorTest.T09`, `T11` | Freio com EN alto e RPWM = LPWM = 0; inversão atravessa o zero pela rampa |
| Proteção da ponte H | RPWM e LPWM nunca juntos (curto) | `PonteH.T06_NuncaLigaRpwmELpwmAoMesmoTempo`, `MotorTest.T06` | Em nenhuma transição os dois lados ficam ativos |
| RFE-23 | Debounce do botão | `Debounce` (7), `BotaoPartidaTeste` (9), `BotaoPartida` (2) | Cinco bordas em 3 ms contam como um aperto; janela de 50 ms |
| RFE-24 | 5 s ± 0,2 s de imobilidade | `TemporizadorPartida` (8), `Partida` (1) | `T09_FalsoEm4790msEVerdadeiroEm5000ms`: falso em 4,79 s, verdadeiro em 5,00 s |
| RFE-25 / RFE-26 | LED vermelho na espera, verde no combate | `Led` (9), `EstadoLeds` (2) | `VermelhoForaDoCombate`, `VerdeDuranteOCombate`, nas duas polaridades de LED |
| Pinagem | Nenhum pino proibido ou repetido | `Pinos` (2), `PinosPrototipoBorda` (6), `PinosPrototipoInimigo` (5) | Saídas fora dos pinos só de entrada do ESP32 e do S3 |
| RFE-34 | Modo de bancada | `Bancada` (23), `BancadaTof` (2) | Comandos `motor`, `reto`, `freio`, `livre`, `partidas` |
| Segurança do laço | Temporizador de segurança | `TemporizadorSeguranca` (2), `TemporizadorSegurancaTeste` (4) | Laço travado por mais de 50 ms leva a `PARADA_SEGURA` |

## 4. Análises com dados reais de hardware

Os números desta seção foram calculados pelo script [`analise_validacao.py`](assets/scripts/analise_validacao.py) a partir dos logs seriais brutos dos protótipos, copiados para a pasta `assets/dados-validacao/` desta área no repositório. Para regenerar, a partir da raiz do repositório: `python docs/PontoDeControle_02/Eletronica-Energia/assets/scripts/analise_validacao.py`.

### 4.1 Atraso de partida (RFE-24)

O firmware registra no log o instante de cada troca de estado, com o relógio do próprio ESP32. A diferença entre `estado 1 -> 2` (fim da espera, início do atraso) e `estado 2 -> 3` (início da busca) é o atraso de partida medido pelo microcontrolador. Os logs dos protótipos têm dez dessas medições, em quatro sessões diferentes:

![Gráfico de pontos: dez medições do atraso de partida entre 4995 e 5001 ms, todas sobre a linha de 5000 ms e muito dentro da faixa de 4800 a 5200 ms](assets/graficos/atraso-partida.png)

| # | Log | Sessão | Atraso (ms) |
| :-: | :--- | :--- | :-: |
| 1 | `ini7-centro-tb33-09-10.txt` | Protótipo de inimigo, 09/10 | 4995 |
| 2 | `ini7-centro-tb100-09-10.txt` | Protótipo de inimigo, 09/10 | 4996 |
| 3 | `ini8-combate-09-10.txt` | Protótipo de inimigo, 09/10 | 4995 |
| 4 | `ini8-combate-09-10.txt` | Protótipo de inimigo, 09/10 | 5001 |
| 5 | `ini8-combate-09-10.txt` | Protótipo de inimigo, 09/10 | 4995 |
| 6 | `int8-combate-borda.txt` | Protótipo de borda, 13/10 | 5000 |
| 7 | `vl53l0x-combate-laco-14-10.txt` | Protótipo de inimigo, 14/10 | 4996 |
| 8 | `vl53l0x-sensor-desconectado-14-10.txt` | Protótipo de inimigo, 14/10 | 4996 |
| 9 | `vl53l0x-sensor-desconectado-14-10.txt` | Protótipo de inimigo, 14/10 | 4999 |
| 10 | `vl53l0x-sensor-desconectado-14-10.txt` | Protótipo de inimigo, 14/10 | 4995 |

```
n = 10      média = 4996,8 ms      desvio padrão s = 2,3 ms      mín. = 4995 ms      máx. = 5001 ms

Critério do plano de indicadores (TST-INT-13):  |média − 5000| + 3s ≤ 200 ms
|4996,8 − 5000| + 3 × 2,3 = 3,2 + 6,9 = 10,1 ms  ≤  200 ms  →  atende, com folga de 190 ms
```

**Leitura do resultado.** A dispersão de alguns milissegundos é a granularidade do laço de 10 ms e do instante em que a linha de log é impressa, não um erro do temporizador. Duas ressalvas impedem chamar o RFE-24 de aprovado: o plano pede 60 repetições, e o requisito mede do **aperto do botão até o primeiro comando não nulo aos motores**, enquanto os protótipos não têm motor. A medida aqui é a da troca de estado. Situação: **parcial, com resultado muito favorável**; a medição definitiva, com o canal de PWM no analisador lógico, fica para o circuito final.

### 4.2 Tempo do laço de controle

O firmware imprime, a cada segundo, a média e o máximo do tempo gasto em uma volta do laço. O limite de projeto é `TEMPO_LACO_MAX_MS = 20 ms` (duas vezes o período de 10 ms), e o temporizador de segurança para o robô se o laço travar por mais de 50 ms. O tempo do laço cresce com o número de sensores no barramento I²C:

![Gráfico de barras: tempo médio e máximo do laço por configuração. Sem VL53, máximo de 0,3 ms; com 1 VL53L1X, 5,7 ms; com 2 VL53L1X, 10,7 ms; com 2 VL53L1X e 1 VL53L0X, 8,5 ms; todos abaixo da linha de 20 ms](assets/graficos/tempo-laco.png)

| Configuração | Log | Janelas de 1 s | Média (µs) | Máximo (µs) | Folga sobre 20 ms |
| :--- | :--- | :-: | :-: | :-: | :-: |
| Borda, sem VL53 | `int8-combate-borda.txt` | 38 | 40 | 262 | 76 × |
| 1 VL53L1X | `ini7-centro-tb33-09-10.txt` | 565 | 1743 | 5659 | 3,5 × |
| 2 VL53L1X | `ini8-combate-09-10.txt` | 677 | 2979 | 10 740 | 1,9 × |
| 2 VL53L1X + 1 VL53L0X | `vl53l0x-combate-laco-14-10.txt` | 31 | 2888 | 8533 | 2,3 × |

Em nenhuma das 1311 janelas de 1 s o laço passou de 20 ms. O pior caso, 10,74 ms, aconteceu com dois sensores de distância no barramento a 100 kHz. Para o circuito final, com três sensores, a folga prevista é menor que 2 vezes, então o tempo do laço precisa ser remedido no PC3.

### 4.3 Contraste óptico do TCRT5000 (RFE-13, TST-BOR-02 e 03)

O ensaio BOR-7 mediu a saída analógica dos quatro sensores de borda sobre superfície preta e branca, a 2, 4, 6 e 8 mm do piso, com o ADC de 12 bits do ESP32 ([CSV bruto](assets/dados-validacao/bor-7-leituras-analogicas.csv)). A conversão para tensão usa a relação nominal do ADC:

```
V = contagens × 3,3 V / 4095
```

!!! note "Correção na leitura do CSV original"
    A linha `DIFF(BLACK, WHITE)(V)` do CSV traz, por exemplo, "2,421" para o sensor BL a 2 mm. Esse número é a diferença em **contagens do ADC dividida por 1000** (2550 − 129 = 2421 contagens), e não volts. Em volts, a diferença é 2421 × 3,3 / 4095 = **1,95 V**. Os valores desta página já estão corrigidos.

![Gráfico de linhas: contraste preto menos branco em volts por altura, para os quatro sensores, todos entre 1,6 e 2,3 V, acima da meta de 1,0 V em todas as alturas](assets/graficos/contraste-tcrt5000.png)

| Sensor | Preto a 4 mm (V) | Branco a 4 mm (V) | Contraste a 4 mm (V) | Contraste a 2 / 6 / 8 mm (V) |
| :--- | :-: | :-: | :-: | :-: |
| Frente esq. (FL) | 2,173 | 0,106 | **2,068** | 1,620 / 2,231 / 2,219 |
| Frente dir. (FR) | 1,928 | 0,108 | **1,820** | 1,962 / 2,206 / 2,088 |
| Trás esq. (BL) | 2,281 | 0,110 | **2,170** | 1,951 / 2,247 / 2,217 |
| Trás dir. (BR) | 1,890 | 0,098 | **1,791** | 1,611 / 1,967 / 2,049 |

```
Meta da Eletrônica: ΔV ≥ 1,0 V na altura de trabalho de 4 mm
Pior sensor a 4 mm (BR): 1,791 V  →  atende, com 79 % de margem sobre a meta

Uniformidade (TST-BOR-03): dispersão de V(preto) / contraste médio < 25 %
(2,281 − 1,890) / 1,962 = 19,9 %  →  atende
```

**Ressalva de medição.** No ESP32 clássico, com atenuação de 11 dB, a faixa recomendada para leitura calibrada vai até cerca de 2450 mV, e a conversão é menos precisa nas extremidades (ESPRESSIF, 2019). As leituras de preto ficam dentro dessa faixa e as de branco ficam abaixo de 150 mV, onde o erro é maior. Mesmo assim, o erro possível é de dezenas de milivolts, e o pior contraste medido (1,79 V) fica muito acima da meta de 1,0 V. O próprio robô não depende dessa conversão: ele lê a saída digital do comparador do módulo, ajustada pelo trimpot (RFE-15).

### 4.4 Identificação da região da borda: as 16 combinações (RFE-14, TST-BOR-09)

Para registrar a saída real, e não apenas "teste aprovado", foi compilado um programa curto que chama a função `combinar()` do firmware `v0.5-pc2` com as 16 combinações dos quatro sensores ([saída em CSV](assets/dados-validacao/combinacoes-borda-firmware-v0.5-pc2.csv)). A coluna "Esperado" é a do plano de testes do sensoriamento de borda:

| FL | FR | BL | BR | Esperado (plano) | Saída do firmware | Confere |
| :-: | :-: | :-: | :-: | :--- | :--- | :-: |
| 0 | 0 | 0 | 0 | `NENHUM` | `NENHUM` | Sim |
| 1 | 0 | 0 | 0 | `FRENTE_ESQ` | `FRENTE_ESQ` | Sim |
| 0 | 1 | 0 | 0 | `FRENTE_DIR` | `FRENTE_DIR` | Sim |
| 0 | 0 | 1 | 0 | `TRAS_ESQ` | `TRAS_ESQ` | Sim |
| 0 | 0 | 0 | 1 | `TRAS_DIR` | `TRAS_DIR` | Sim |
| 1 | 1 | 0 | 0 | `FRENTE` | `FRENTE` | Sim |
| 0 | 0 | 1 | 1 | `TRAS` | `TRAS` | Sim |
| 1 | 0 | 1 | 0 | `ESQUERDA` | `ESQUERDA` | Sim |
| 0 | 1 | 0 | 1 | `DIREITA` | `DIREITA` | Sim |
| 1 | 0 | 0 | 1 | `INCONSISTENTE` | `INCONSISTENTE` | Sim |
| 0 | 1 | 1 | 0 | `INCONSISTENTE` | `INCONSISTENTE` | Sim |
| 1 | 1 | 1 | 0 | `FRENTE_ESQ` | `FRENTE_ESQ` | Sim |
| 1 | 1 | 0 | 1 | `FRENTE_DIR` | `FRENTE_DIR` | Sim |
| 1 | 0 | 1 | 1 | `TRAS_ESQ` | `TRAS_ESQ` | Sim |
| 0 | 1 | 1 | 1 | `TRAS_DIR` | `TRAS_DIR` | Sim |
| 1 | 1 | 1 | 1 | `INCONSISTENTE` | `INCONSISTENTE` | Sim |

**16 de 16 conferem.** No hardware, o protótipo de borda (13/10) confirmou os quatro cantos isolados e a combinação FL + BL (`ESQUERDA`), com a troca `BUSCA → FUGA_BORDA` entre 410 e 630 ms de duração.

### 4.5 Sinais nos pinos dos drivers: simulação no Wokwi

A equipe de Software rodou o binário real do firmware no simulador Wokwi com um analisador lógico nos pinos dos drivers, nos 15 cenários de borda do roteiro BOR-6, e todos passaram. A figura abaixo é do cenário 1 (sensor frontal esquerdo): ela mostra, em nível de sinal elétrico, o que a Eletrônica especificou para a ponte H.

![Forma de onda do Wokwi no cenário 1 da BOR-6: RPWM e LPWM do motor esquerdo se alternam e nunca ficam altos ao mesmo tempo, os sinais EN dos dois drivers sobem na entrada em combate e descem na parada segura, junto com o LED verde](assets/graficos/wokwi-bor6-cenario01-vcd.png)

O que a figura demonstra para a Eletrônica:

- **Sem curto na ponte H:** `ESQ_RPWM` (frente) e `ESQ_LPWM` (ré) nunca ficam ativos ao mesmo tempo; o mesmo vale para o motor direito.
- **Habilitação:** `ESQ_EN` e `DIR_EN` sobem na entrada em `BUSCA` e descem na `PARADA_SEGURA`, levando as saídas dos drivers a alta impedância.
- **Sinalização:** o `LED_VERDE` acende com o combate e apaga na parada (RFE-26).
- **Duty:** os níveis de 30, 70 e 100 % aparecem como comandados pela manobra.

Figura: simulação BOR-6, executada por Marco Tulio Soares de Deus (equipe de Software), 03/10/2026.

## 5. Limites desta validação

| Não validado por esta página | Onde fica |
| :--- | :--- |
| Tensões dos barramentos e da bateria | [Teste do Circuito de Alimentação](teste-circuito-alimentacao.md) |
| Corrente dos motores, rotor bloqueado e curva de velocidade | [Registro de Testes de Motores e Drivers](registro-testes-motores-drivers.md), pendente para o PC3 |
| Ruído nos barramentos com motores em carga (RFE-11, RFE-16) | PC3, no circuito integrado |
| Atraso de partida medido até o primeiro PWM não nulo, 60 repetições | PC3, com o analisador lógico no canal de PWM |
| Detecção da borda em movimento sobre a arena real | PC3 |

## Referências

BOULDER ENGINEERING STUDIO. **Embedded TDD: Mocking.** [S. l.], [s. d.]. Disponível em: [boulderes.com](https://www.boulderes.com/resource-library/embedded-tdd-mocking). Acesso em: 17 out. 2026.

DEADLOCK READER. **Automated testing of the firmware.** [S. l.], [s. d.]. Disponível em: [deadlock-reader-sw.readthedocs.io](https://deadlock-reader-sw.readthedocs.io/en/devel/testing.html). Acesso em: 17 out. 2026.

ESPRESSIF SYSTEMS. **Analog to Digital Converter: ESP-IDF Programming Guide v3.1.5.** [S. l.]: Espressif Systems, 2019. Disponível em: [docs.espressif.com](https://docs.espressif.com/projects/esp-idf/en/v3.1.5/api-reference/peripherals/adc.html). Acesso em: 17 out. 2026.

ESPRESSIF SYSTEMS. **Wokwi: ESP-IDF Programming Guide.** [S. l.]: Espressif Systems, 2026. Disponível em: [docs.espressif.com](https://docs.espressif.com/projects/esp-idf/en/stable/esp32/third-party-tools/wokwi.html). Acesso em: 17 out. 2026.

GRENNING, J. W. **Test-Driven Development for Embedded C.** Raleigh: The Pragmatic Bookshelf, 2011.

GRUPO 03 (Software). **Evidências dos protótipos do PC2** e **Evidências da simulação no Wokwi.** Repositório `software`, `docs/ensaios/` e `docs/simulacao/`, tag `v0.5-pc2`. Brasília, 2026.

TWEEDE GOLF. **PoC for universal hardware-in-the-loop HAL test suite.** Nijmegen, [s. d.]. Disponível em: [tweedegolf.nl](https://tweedegolf.nl/en/blog/240/PoC-for-universal-hardware-in-the-loop-HAL-test-suite/). Acesso em: 17 out. 2026.

UNIVERSIDADE DE BRASÍLIA. **Plano de ensino: Projeto Integrador 2 - FGA0250, semestre 2026.2.** Brasília, 2026.

## Histórico de Versões

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 17/10/2026 | Criação da página: metodologia de validação em camadas, reexecução dos 384 testes da tag v0.5-pc2, rastreabilidade com os RFE e análise dos dados reais de atraso de partida, tempo do laço, contraste do TCRT5000, 16 combinações de borda e sinais do Wokwi | Arthur Carvalho Leite |
