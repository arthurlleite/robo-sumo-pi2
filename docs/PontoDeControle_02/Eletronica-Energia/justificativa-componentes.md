# Justificativa Técnica dos Componentes

**Ponto de Controle:** PC2
**Área:** Eletrônica e Energia
**Responsável:** Arthur Carvalho Leite

---

## 1. Introdução

Esta página reúne, em um só lugar, o motivo de cada componente da eletrônica do robô ter sido escolhido e de cada parâmetro elétrico ter o valor que tem. Para cada item, o raciocínio segue a mesma ordem:

1. **Requisito:** o que o componente precisa atender (regra do desafio, requisito RFE ou necessidade de outra área).
2. **Alternativas:** o que mais poderia ser usado.
3. **Cálculo:** a conta que mostra se a escolha atende, com a margem obtida.
4. **Decisão e evidência:** o que foi adotado e onde está a prova (ensaio, log ou teste).

Parte desses cálculos já estava nas páginas do PC1 e na [Memória de Cálculo do PC2](memoria-de-calculo.md); nesses casos, o quadro da seção 2 aponta para lá. As seções 3 a 9 trazem os cálculos que ainda não existiam: o orçamento de pinos do microcontrolador, a geometria e a taxa do sensor de oponente, o barramento I²C, o botão de partida, as entradas dos drivers, os LEDs e os parâmetros de tempo do firmware que dependem da eletrônica.

Os dados de pinos e de parâmetros vêm do firmware da tag `v0.5-pc2` do repositório de Software (`components/config/include/config/pinos.h` e `config.h`), que segue o esquemático da Eletrônica de 13/10/2026.

## 2. Quadro-resumo das escolhas

| Componente | Por que foi escolhido | Número que sustenta a escolha | Onde está o cálculo |
| :--- | :--- | :--- | :--- |
| Bateria Li-ion 3S3P, 5400 mAh, com BMS de 40 A | Tensão nominal de 11,1 V compatível com os motores de 12 V, sem conversor elevador; capacidade para 5 min em carga máxima | Autonomia de 14,4 min a 18 A, contra 5 min exigidos | [Memória de Cálculo, seção 1](memoria-de-calculo.md#1-bateria-adotada-recalculo-da-autonomia); [Dimensionamento Energético (PC1)](../../PontoDeControle_01/Eletronica-Energia/dimensionamento-energetico.md) |
| Motor 36GP-3530, 12 V, 120 rpm, redutor planetário 50:1 | Atende ao torque exigido por Estruturas e admite rotor travado, que é o regime de um empurrão | Torque exigido de 7,74 kgf·cm contra 8,2 kgf·cm nominais; estol de 30 kgf·cm contra 15,48 exigidos | [Sistema de Propulsão (Estruturas)](../Estruturas/Sistema_de_Propulsão.md); [Motores e Drivers (PC1)](../../PontoDeControle_01/Eletronica-Energia/motores-e-drivers.md) |
| Driver BTS7960 (módulo IBT-2), um por motor | Ponte H com MOSFETs, perda baixa no rotor travado; o L298N foi reprovado | Margem de 2,35 sobre 8,5 A (RFE-20 pede 1,30); dissipação de 2,3 W | [Memória de Cálculo, seção 5](memoria-de-calculo.md#5-estagio-de-potencia-rfe-20); [Motores e Drivers (PC1)](../../PontoDeControle_01/Eletronica-Energia/motores-e-drivers.md) |
| Fusível de lâmina automotivo | Barato, troca rápida entre rodadas, resiste a vibração | 25 A = 1,39 × 18 A (regra dos 125 %); 20 A no PC2, com troca prevista | [Memória de Cálculo, seção 3](memoria-de-calculo.md#3-fusivel-rfe-09) |
| Chave geral mecânica | Desligamento imediato exigido pelas regras | No mínimo 20 A contínuos, acima dos 18 A de projeto | [Dimensionamento Energético (PC1), seção 4.2](../../PontoDeControle_01/Eletronica-Energia/dimensionamento-energetico.md) |
| Buck 12 → 5 V e regulador linear 5 → 3,3 V | Buck pela eficiência na queda grande de tensão; linear depois dele para tirar o ruído de chaveamento do barramento da lógica | Margens de corrente de 441 % e 669 %; 3,286 V medidos | [Memória de Cálculo, seção 4](memoria-de-calculo.md#4-reguladores-rfe-04) |
| Condutores | Corrente de cada trecho e coordenação com o fusível | 12 AWG no trecho de 25 A (41 A), 16 AWG nos motores, 18 AWG no circuito final e 26 AWG na lógica | [Memória de Cálculo, seção 6](memoria-de-calculo.md#6-condutores-rfe-28) |
| ESP32-S3-N16R8 | Pinos, canais de PWM e processamento suficientes; a placa já estava com o grupo | 21 pinos usados de 25 livres; 4 de 8 canais de PWM | Seção 3 desta página |
| 3 × VL53L1X | Mede distância independentemente da cor do adversário | Cone de 27°, 77° de cobertura com os três; 30 leituras por segundo | Seção 4 desta página; [Sensoriamento do Inimigo (PC1)](../../PontoDeControle_01/Eletronica-Energia/deteccao_inimigo.md) |
| Pull-ups de 3,3 kΩ no I²C | Faixa permitida pela especificação do I²C | 967 Ω < 3,3 kΩ < limite de tempo de subida | Seção 5 desta página |
| 4 × TCRT5000 | Contraste óptico entre tinta preta e branca, sem degrau na arena | Contraste mínimo de 1,79 V; parada em 7,9 mm numa faixa de 200 mm | [Sensor de Borda (PC1)](../../PontoDeControle_01/Eletronica-Energia/sensor-borda-especificacao.md); [Memória de Cálculo, seção 9](memoria-de-calculo.md#9-deteccao-de-borda-distancia-ate-parar) |
| Botão R13-507 com pull-down interno | Partida manual exigida pelas regras | Debounce de 50 ms, 8 vezes o maior repique medido na literatura | Seção 6 desta página |
| Pull-down de 10 kΩ nas entradas dos drivers | Motores parados durante o boot (Regra 2) | 0,33 mA por pino | Seção 7 desta página |
| LEDs de 12 V acionados por 2N2222A | O GPIO de 3,3 V não acende um LED de 12 V sozinho | Saturação garantida até 38 mA de coletor | Seção 8 desta página; [Memória de Cálculo, seção 8](memoria-de-calculo.md#8-acionamento-dos-leds-pelo-2n2222a-tst-int-05) |

## 3. Microcontrolador: ESP32-S3-N16R8

**Requisito.** O microcontrolador precisa comandar dois drivers (dois sinais de PWM e uma habilitação por driver), ler quatro sensores de borda, conversar com três sensores de distância por I²C, acender dois LEDs e ler o botão de partida, tudo dentro de um laço de 10 ms.

**Orçamento de pinos.** A contagem sai do mapa de pinos do robô no firmware:

| Função | Pinos | Quantidade |
| :--- | :--- | :-: |
| PWM dos motores (RPWM e LPWM de cada driver) | 14, 13, 11, 10 | 4 |
| Habilitação dos drivers (R_EN e L_EN unidos em cada módulo) | 12, 9 | 2 |
| Sensores de borda, saída digital | 8, 18, 1, 2 | 4 |
| Barramento I²C (SDA e SCL) | 6, 5 | 2 |
| XSHUT dos sensores de distância | 7, 47, 38 | 3 |
| INT dos sensores de distância | 17, 21, 48 | 3 |
| LEDs | 4, 16 | 2 |
| Botão de partida | 15 | 1 |
| **Total** | | **21** |

```
GPIOs do ESP32-S3:                     45   (GPIO 0 a 21 e 26 a 48)
Proibidos no projeto:                  20   (26 a 37: flash e PSRAM; 0, 3, 45 e 46: strapping;
                                              19 e 20: USB; 43 e 44: UART0)
Disponíveis:                           45 − 20 = 25
Usados:                                21
Folga:                                 4 pinos (16 %)
```

**Periférico de PWM.** O LEDC do ESP32-S3 tem 8 canais; os motores usam 4. A resolução máxima a 20 kHz, com o relógio de 80 MHz, é:

```
n ≤ log2(80 000 000 / 20 000) = log2(4000) = 11,97   →   até 11 bits
```

O firmware usa 10 bits (0 a 1023), dentro do limite. A frequência de 20 kHz fica acima da faixa audível, como já justificado em [Motores e Drivers (PC1)](../../PontoDeControle_01/Eletronica-Energia/motores-e-drivers.md).

**Processamento.** O pior tempo de laço medido em hardware foi de 10,74 ms, com dois VL53L1X no barramento, e a média ficou bem abaixo do período de 10 ms ([Validação por Testes de Software, seção 4.2](validacao-por-testes-de-software.md)). O tempo é dominado pela espera do I²C, e não pela CPU.

**Alternativa descartada.** Um Arduino Uno (ATmega328P) tem 20 pinos de E/S no total e 6 saídas de PWM. Os 21 pinos necessários já não caberiam, sem contar a falta de folga para o I²C e para expansão. O ESP32-S3 atende com folga e tinha duas vantagens práticas: a placa já estava com o grupo e a equipe de Software já trabalhava com o ESP-IDF.

**Evidência.** O teste `test_pinos.cpp` do firmware falha se algum pino proibido ou repetido entrar no mapa.

## 4. Sensor de oponente: 3 × VL53L1X

**Requisito.** Detectar o adversário à frente e dizer de que lado ele está (RFE-18), qualquer que seja a cor da carcaça dele.

**Por que tempo de voo.** Um sensor infravermelho por reflexão mede a intensidade da luz que volta, e uma carcaça preta e fosca devolve pouca luz. O VL53L1X mede o tempo que um pulso de laser leva para ir e voltar, então a distância não depende da cor. O argumento completo está em [Sensoriamento do Inimigo (PC1)](../../PontoDeControle_01/Eletronica-Energia/deteccao_inimigo.md).

**Modo de distância.** O VL53L1X tem dois modos principais: curto, com alcance de até 1,3 m e maior imunidade à luz ambiente, e longo, com até 4 m e pior desempenho sob luz forte. A área preta da arena tem 1,80 m de lado:

```
Lado da área preta:            1,80 m
Diagonal da área preta:        1,80 × √2 = 2,55 m
Limiar de detecção (firmware): 800 mm   (44 % do lado)
```

O modo curto foi o escolhido. Ele cobre com folga o limiar de 800 mm, e a luz do anfiteatro pesa mais do que o alcance extra, já que um adversário a mais de 1,3 m ainda não é ameaça. A procura além desse raio fica por conta da manobra de busca.

**Campo de visão.** Com a região de interesse cheia (16 × 16 SPADs, configuração do firmware), o cone de cada sensor tem 27°. Com os laterais girados ±25° em relação ao central:

```
Cobertura total:               25 + 25 + 27 = 77°   (de −38,5° a +38,5°)
Sobreposição entre vizinhos:   27 − 25 = 2°          (sem ponto cego entre os cones)

Largura vista pelo sensor central:   w = 2 × d × tan(13,5°)
  a 300 mm (distância de ataque):    w = 144 mm
  a 800 mm (limiar de detecção):     w = 384 mm
Largura vista pelos três a 800 mm:   2 × 800 × tan(38,5°) = 1273 mm
```

A 300 mm, o cone central tem 144 mm de largura, menos que os 200 mm da frente do nosso próprio chassi. Por isso, um adversário de porte parecido, quando está perto e centralizado, ocupa o cone central inteiro; quando ele sai para um lado, o sensor lateral daquele lado passa a vê-lo, e a estratégia sabe para onde virar.

**Taxa de leitura.** O *timing budget* de 33 ms limita cada sensor a cerca de 30 leituras por segundo. Supondo que o adversário tenha velocidade parecida com a nossa:

```
Nossa velocidade máxima:        v = 120 rpm × 2π / 60 × 0,0275 m = 0,346 m/s
Aproximação dos dois robôs:     2 × 0,346 = 0,69 m/s
Distância entre duas leituras:  0,69 × 0,033 = 23 mm
Atraso da mediana de 3:         cerca de 1 leitura   →   mais 23 mm
```

Entre o adversário cruzar o limiar de 800 mm e o firmware confirmar a detecção, os robôs se aproximam cerca de 46 mm, ou seja, ainda sobram mais de 700 mm para reagir. O *timing budget* de 33 ms foi preferido aos 20 ms do mínimo do modo curto porque o tempo maior reduz o ruído da medida, e a taxa resultante ainda é três vezes menor que a do laço (uma leitura nova a cada três ou quatro voltas).

**Evidência.** O alcance de 40 a 1300 mm do módulo bom foi medido no ensaio INI-7 de 09/10 ([Registro de Testes do Sensoriamento do Inimigo](registro-testes-inimigo.md)).

## 5. Barramento I²C: resistores de pull-up e frequência

**Requisito.** Os três sensores de distância compartilham o mesmo par SDA e SCL. As linhas do I²C são de dreno aberto: os dispositivos só puxam a linha para baixo, e quem a leva para cima é o resistor de pull-up. A placa do robô usa 3,3 kΩ (R17 e R18).

**Limite inferior.** O resistor não pode ser tão baixo que o dispositivo não consiga puxar a linha para o nível baixo. A especificação do I²C garante 3 mA de dreno com tensão baixa de no máximo 0,4 V:

```
Rp,mín = (VDD − VOL,máx) / IOL = (3,3 − 0,4) / 0,003 = 967 Ω
```

**Limite superior.** O resistor também não pode ser tão alto que a linha demore a subir. O tempo de subida, de 30 % a 70 % da tensão, vale tr = 0,8473 × Rp × Cb. Isolando a capacitância máxima do barramento para Rp = 3,3 kΩ:

```
Modo padrão (100 kHz, tr ≤ 1000 ns):   Cb,máx = 1000 / (0,8473 × 3,3) = 358 pF
Modo rápido (400 kHz, tr ≤ 300 ns):    Cb,máx =  300 / (0,8473 × 3,3) = 107 pF
```

**Decisão.** O valor de 3,3 kΩ fica dentro da faixa permitida (acima de 967 Ω). A conta também explica um achado do ensaio de 09/10: a 400 kHz as transações não fechavam na protoboard, com fios longos. A 400 kHz o barramento tolera só 107 pF, enquanto a 100 kHz tolera 358 pF, mais de três vezes mais. Fios longos e protoboard somam capacitância com facilidade, e por isso o firmware passou a usar 100 kHz. Na placa do robô, com trilhas curtas, a frequência pode ser revista.

**Pull-ups dos módulos.** Os módulos TOF400C trazem resistores de pull-up próprios. Com três módulos ligados, eles ficariam em paralelo com os da placa e baixariam a resistência resultante. Por isso, a coordenação de Eletrônica removeu os pull-ups dos módulos, e o barramento ficou só com os 3,3 kΩ externos da placa (R17 e R18), valor que atende aos dois limites calculados acima.

## 6. Botão de partida: entrada e debounce

**Requisito.** A Regra 2 exige que o robô fique parado por 5 ± 0,2 s depois do comando de partida. O botão precisa, portanto, gerar uma única partida por aperto, sem atrasar a contagem.

**Entrada.** No robô, o botão R13-507 liga o GPIO 15 aos 3,3 V, e o firmware ativa o pull-down interno. O pull-down do ESP32-S3 é da ordem de 45 kΩ (valor típico; há medições perto de 20 kΩ):

```
Corrente com o botão apertado:   3,3 V / 45 kΩ = 73 µA   (até 165 µA se for 20 kΩ)
```

A corrente é desprezível. Como o resistor interno é fraco, um cabo longo até o botão pode captar ruído. Se o ensaio mostrar disparos falsos, a correção é um pull-down externo de 10 kΩ.

**Debounce.** Ao fechar, o contato metálico repica e gera várias bordas em poucos milissegundos. Ganssle mediu o repique de vários tipos de chave, 300 acionamentos cada: a média foi de cerca de 1,6 ms e o maior valor, 6,2 ms. O firmware ignora as bordas que chegam até 50 ms depois da primeira:

```
Margem sobre o pior repique medido:   50 / 6,2 = 8 vezes
```

O detalhe importante é que **a primeira borda conta**: a contagem dos 5 s começa no aperto, e o debounce só descarta os repiques que vêm depois. Assim, o debounce não acrescenta atraso à partida. O valor de 50 ms continua provisório no firmware até a medição do repique do próprio R13-507 (MOT-8).

**Evidência.** Nas 10 partidas medidas nos logs dos protótipos, o atraso ficou entre 4995 e 5001 ms, com média de 4996,8 ms, dentro dos ± 200 ms da regra ([Validação por Testes de Software, seção 4.1](validacao-por-testes-de-software.md)).

## 7. Entradas dos drivers: resistores de pull-down

**Requisito.** Durante o boot do ESP32, os GPIOs ficam em alta impedância. Sem um nível definido, as entradas do driver flutuam e o robô pode se mexer antes da hora, violando a Regra 2.

**Cálculo.** Com 10 kΩ do pino para o terra:

```
Corrente quando o GPIO está em nível alto:   3,3 V / 10 kΩ = 0,33 mA por pino
```

Esse valor é muito pequeno perto do que um GPIO fornece, então o pull-down não carrega a saída do ESP32. Além de manter o nível baixo no boot, o resistor é baixo o bastante para vencer a fuga e o ruído captado pelos fios até o driver.

**Reforço no firmware.** O firmware mantém R_EN e L_EN em nível baixo até o fim da contagem de partida. Com a habilitação desligada, o driver deixa o motor livre mesmo que um sinal de PWM apareça ([Controle do Motor](../Software/controle-do-motor.md)).

## 8. LEDs de 12 V e o transistor 2N2222A

**Correção do PC1.** A página de [Componentes (PC1)](../../PontoDeControle_01/Eletronica-Energia/componentes.md) chamava o 2N2222 de MOSFET. O 2N2222 é um **transistor bipolar NPN**, e o cálculo correto é o de saturação pela corrente de base, e não o de tensão de *gate*.

**Requisito.** O GPIO fornece 3,3 V, e o LED indicador do robô é de 12 V. O transistor funciona como chave: o GPIO controla a base, e a corrente do LED vem do barramento de 12 V.

**Cálculo.** Com os mesmos resistores de base do protótipo (1 kΩ do GPIO até a base e 10 kΩ da base ao terra), a corrente de base é de 2,53 mA ([Memória de Cálculo, seção 8](memoria-de-calculo.md#8-acionamento-dos-leds-pelo-2n2222a-tst-int-05)). Para a saturação ser garantida, o critério do plano de indicadores limita a relação entre corrente de coletor e de base a 15:

```
Ic,máx para saturação garantida = 15 × 2,53 mA = 38 mA
```

Um LED indicador de 12 V com resistor interno costuma consumir algumas dezenas de miliamperes. Se a corrente medida no LED escolhido passar de 38 mA, basta reduzir o resistor de base para 680 Ω. O 2N2222A suporta até 600 mA no coletor, então ele próprio não é o limite.

## 9. Parâmetros de tempo do firmware que dependem da eletrônica

| Parâmetro | Valor | De onde vem o número |
| :--- | :-: | :--- |
| Período do laço (`PERIODO_LACO_MS`) | 10 ms | Na velocidade máxima de 0,346 m/s, o robô anda 3,5 mm por volta do laço, desprezível perto dos 200 mm da faixa branca. O laço também roda três vezes mais rápido que a chegada de leituras novas dos VL53L1X (33 ms) |
| Laço atrasado (`TEMPO_LACO_MAX_MS`) | 20 ms | Dois períodos. O pior laço medido foi de 10,74 ms, então o limite só dispara em falha real |
| Temporizador de segurança (`LIMITE_TEMPORIZADOR_SEG_MS`) | 50 ms | Cinco períodos sem resposta. Na velocidade máxima, o robô anda 17 mm nesse tempo antes de parar |
| Filtro da borda (`BORDA_FILTRO_US`) | 200 µs | Entra na conta da distância de parada, que dá 7,9 mm no total ([Memória de Cálculo, seção 9](memoria-de-calculo.md#9-deteccao-de-borda-distancia-ate-parar)) |
| Frequência do I²C (`I2C_FREQUENCIA_HZ`) | 100 kHz | Seção 5: tolera 358 pF no barramento, contra 107 pF a 400 kHz |
| Debounce do botão (`DEBOUNCE_BOTAO_MS`) | 50 ms | Seção 6: 8 vezes o maior repique medido por Ganssle |

**Tempo de giro de 180° (`TEMPO_GIRO_180_MS` = 400 ms).** A [Estratégia de Combate](../Software/estrategia-de-combate-v1.md) já aponta que esse valor só fecha com uma bitola de cerca de 6 cm. A conta, em um giro no próprio eixo sem escorregamento, é:

```
Velocidade da roda a 70 %:   0,70 × 0,346 = 0,242 m/s
Tempo para girar 180°:       t = (π × B / 2) / v

  B = 0,06 m   →   t = 0,39 s
  B = 0,15 m   →   t = 0,97 s
  B = 0,20 m   →   t = 1,30 s
```

A bitola real ainda não está publicada nas páginas de Estruturas, mas o painel frontal do chassi tem 200 mm de largura, então a bitola deve ficar bem acima de 6 cm. Para uma bitola entre 15 e 20 cm, os 400 ms atuais giram o robô só de 55° a 74°, e não 180°. Os valores derivados (90°, 135° e o giro da busca) herdam o mesmo erro. A recomendação é medir o giro no ensaio MOT-7, já previsto no `config.h`, e corrigir o valor. Até lá, ele deve ser tratado como provisório, como o próprio firmware indica.

## 10. Medições que ainda faltam

Os cálculos acima dependem de alguns valores que ainda não foram medidos no robô:

| Medição | Para que serve | Ensaio |
| :--- | :--- | :--- |
| Corrente de cada motor empurrando e travado | Confirmar os 8,5 A de catálogo usados no fusível, no driver e na bateria | TSTMOT-10 |
| Repique do botão R13-507 | Confirmar o debounce de 50 ms | MOT-8 |
| Corrente do LED de 12 V | Confirmar a saturação do 2N2222A (até 38 mA) | TST-INT-05 |
| Tempo real do giro de 180° | Corrigir `TEMPO_GIRO_180_MS` | MOT-7 |

## Referências

ESPRESSIF SYSTEMS. **ESP32-S3 Series Datasheet.** Xangai: Espressif Systems, 2023. Seções de GPIO e características elétricas.

ESPRESSIF SYSTEMS. **ESP32-S3 Technical Reference Manual**, capítulo do LED PWM Controller (LEDC). Xangai: Espressif Systems, 2023.

GANSSLE, J. **A Guide to Debouncing.** Baltimore: The Ganssle Group, 2008. Disponível em: [ganssle.com/debouncing.htm](https://www.ganssle.com/debouncing.htm). Acesso em: 17 out. 2026.

MICROCHIP TECHNOLOGY. **External Pull-up Resistor Selection** (I²C). Chandler: Microchip Technology, [s. d.]. Disponível em: [onlinedocs.microchip.com](https://onlinedocs.microchip.com/oxy/GUID-04DAA7D3-9FC2-45F2-B757-157190106490-en-US-2/GUID-BF6D3274-0298-4A07-B52E-5325D1FFF969.html). Acesso em: 17 out. 2026.

NXP SEMICONDUCTORS. **UM10204: I²C-bus specification and user manual.** Eindhoven: NXP Semiconductors, 2021.

STMICROELECTRONICS. **UM2510: A guide to using the VL53L1X ultra lite driver.** Genebra: STMicroelectronics, [s. d.]. Disponível em: [st.com](https://www.st.com/resource/en/user_manual/um2510-a-guide-to-using-the-vl53l1x-ultra-lite-driver-stmicroelectronics.pdf). Acesso em: 17 out. 2026.

STMICROELECTRONICS. **VL53L1X: Time-of-Flight ranging sensor, datasheet DS12385.** Genebra: STMicroelectronics, [s. d.].

TEXAS INSTRUMENTS. **SLVA689: I²C Bus Pullup Resistor Calculation.** Dallas: Texas Instruments, 2015. Disponível em: [ti.com/lit/SLVA689](https://ti.com/lit/SLVA689). Acesso em: 17 out. 2026.

UNIVERSIDADE DE BRASÍLIA. **Desafio: Sumô de Robôs.** Brasília: Universidade de Brasília, 2026.

## Histórico de Versões

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 17/10/2026 | Criação da página: quadro com a justificativa de cada componente e cálculos do microcontrolador, do sensor de oponente, do I²C, do botão, das entradas dos drivers, dos LEDs e dos tempos do firmware | Arthur Carvalho Leite |
| 1.1 | 17/10/2026 | Bitolas do circuito final e remoção dos pull-ups dos módulos TOF400C, conforme a coordenação de Eletrônica | Arthur Carvalho Leite |
