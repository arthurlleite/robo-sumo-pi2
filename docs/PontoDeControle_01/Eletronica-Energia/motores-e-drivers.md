# Motores e Drivers

**Ponto de Controle:** PC1
**Área:** Eletrônica/Energia
**Responsável:** Ana Luiza Komatsu Aroeira

## Introdução

Este artefato define os motores e o driver de potência do robô de sumô do Grupo 03, explica o funcionamento do driver escolhido e apresenta os pinos de ligação entre microcontrolador, driver e motor.

Considera-se a configuração de **duas rodas motrizes com direção diferencial (skid-steer)**, conforme definido pela equipe de Estruturas.

**Referência normativa:** Regra 2 (temporização de partida), Regra 4.1 (a estrutura deve suportar esforços de impacto e manobras bruscas) e Regra 4.2 (autonomia e construção elétrica) das Regras do Desafio de Sumô de Robôs.

## Metodologia

O **requisito de torque foi definido pela equipe de Estruturas**, a partir do dimensionamento do chassi, da massa do robô e do diâmetro de roda adotados. Coube a esta área verificar que o motor selecionado atende a esse requisito e especificar o acionamento eletrônico compatível.

A seleção do driver seguiu três critérios, nesta ordem:

**Capacidade de corrente.** Um combate de sumô é essencialmente uma sequência de rotores travados, com o robô empurrando o adversário parado. O driver precisa suportar a corrente de stall do motor de forma contínua, e não apenas em pico momentâneo.

**Tecnologia de chaveamento.** Drivers construídos com transistores bipolares retêm tensão dentro da própria ponte independentemente da corrente, e essa tensão vira calor. Drivers MOSFET, cuja perda é proporcional ao quadrado da corrente vezes uma resistência de condução muito baixa, dissipam uma fração disso.

**Compatibilidade com o ESP32.** Entradas aceitando nível lógico de 3,3 V e controle por PWM em frequência acima da faixa audível.

## Desenvolvimento

### 1. Motores

**2 × 36GP-3530-1260, 12 V, redução 50:1.**

| Característica | Valor |
| --- | --- |
| Tensão nominal | 12 V |
| Rotação sem carga | 120 rpm |
| Rotação sob carga nominal | 96 rpm |
| Torque nominal | 8,2 kgf·cm |
| Torque de rotor travado | 30 kgf·cm |
| Corrente sem carga | 0,35 A |
| Corrente nominal | 1,5 A |
| Corrente de rotor travado | 8,5 A |
| Potência | 15 W |
| Redutor | Planetário metálico, 36 mm de diâmetro |
| Comprimento do redutor | 38,7 mm |
| Eixo | Tipo H (achatado nas duas faces) |
| Peso | 432 g por unidade, sem o suporte |

**Por que este motor.** A variante de 120 rpm foi escolhida por atender ao requisito de torque definido pela equipe de Estruturas.

O redutor é **planetário e metálico**, o que atende diretamente à Regra 4.1. Diferente de um redutor de engrenagens paralelas, no qual o esforço passa por um único par de dentes engrenados, o planetário distribui a carga entre três ou mais engrenagens satélites simultaneamente. Isso multiplica a resistência a impacto e a manobras bruscas, que é o modo de falha mais provável em um robô de sumô.

Um ponto relevante do datasheet: as reduções a partir de 189:1 são marcadas pelo fabricante como **"proibido travar"**, ou seja, não toleram rotor travado prolongado. A redução de 50:1 adotada não tem essa restrição e admite operar travada, o que é exatamente o regime de um empurrão de sumô.

A velocidade final do robô depende do diâmetro de roda definido pela área de Estruturas. A título de referência, com roda de 60 mm os 96 rpm sob carga correspondem a 0,30 m/s.

**Sem encoder.** O motor não possui encoder e, nesta etapa, não será instalado nenhum. Caso a equipe de controle identifique necessidade de realimentação de velocidade ou de odometria na próxima fase do projeto, um encoder externo pode ser acoplado sem alteração do driver ou da arquitetura de potência — bastando reservar quatro GPIOs de entrada com interrupção.

### 2. Driver

**2 × BTS7960 (módulo IBT-2), ponte H de 43 A.**

| Característica | Valor |
| --- | --- |
| Tecnologia | MOSFET, duas meias-pontes formando uma ponte H completa |
| Corrente de pico | 43 A |
| Resistência de condução | ≈ 32 mΩ no caminho completo |
| Tensão de alimentação | 5,5 a 27 V |
| Nível lógico das entradas | Compatível com 3,3 V |
| Proteções internas | Sobretemperatura, sobrecorrente, subtensão e sobretensão |
| Peso | ≈ 66 g por unidade |

**Por que dois drivers.** A quantidade segue os lados, não as rodas. Em skid-steer cada lado precisa de comando independente, pois é a diferença de velocidade entre esquerda e direita que faz o robô curvar. Um módulo controla o motor esquerdo e o outro, o direito.

**Por que este driver.** Com 8,5 A de rotor travado por motor e um motor por canal, a margem sobre a capacidade do módulo é de 5,1×. A queda de tensão fica em 0,27 V e a dissipação em 2,3 W, valor que o dissipador do módulo comporta.

O **L298N foi reprovado**. Construído com transistores Darlington, ele retém de 2 a 3 V dentro da própria ponte independentemente da corrente. Nos 8,5 A de rotor travado deste motor, isso significaria dissipar mais de 20 W por canal, contra os cerca de 3 W que o encapsulamento comporta — desarme térmico imediato. Sua corrente máxima, de 2 A, também fica muito abaixo do necessário.

**Consumo e autonomia (Regra 4.2).** A corrente nominal somada dos dois motores é de 3,0 A e a de rotor travado, de 17 A. Para os 5 minutos de operação plena exigidos, isso corresponde a 0,25 Ah. Uma bateria de 11,1 V (3S) com 1500 mAh e taxa de descarga de 25C atende com folga superior a 5× em capacidade e entrega 37,5 A contínuos, acima do pico previsto. O dimensionamento definitivo, somando lógica e sensoriamento, é atribuição da área de Energia.

### 3. Funcionamento geral do driver

**Por que existe um driver.** Um pino do ESP32 entrega 3,3 V e no máximo 12 mA, cerca de 0,04 W. Cada motor da tração consome 15 W nominais. O driver é o conjunto de chaves eletrônicas que fica entre a bateria e o motor: o microcontrolador **não alimenta o motor**, apenas comanda a abertura e o fechamento dessas chaves, enquanto toda a energia vem da bateria. É a mesma relação entre um interruptor de parede e a lâmpada — o dedo não fornece energia, apenas comanda o contato.

**Ponte H.** Para inverter o sentido de giro é preciso trocar a polaridade nos terminais do motor. Isso é feito com quatro chaves dispostas em formato de "H", com o motor no travessão:

```
        B+ ───┬────────────┬───
              │            │
            [S1]         [S3]      S1 + S4 fechadas → sentido A
              │            │
        M+ ───┴──[MOTOR]──┴─── M−  S2 + S3 fechadas → sentido B
              │            │
            [S2]         [S4]      S2 + S4 fechadas → FREIO, terminais em GND
              │            │
        GND ──┴────────────┴───    todas abertas    → LIVRE, alta impedância
```

Fechar S1 e S2 ao mesmo tempo, ou S3 e S4, é curto-circuito direto da bateria. Em software, a regra correspondente é nunca aplicar PWM em RPWM e LPWM simultaneamente.

**Controle de velocidade por PWM.** A velocidade não é controlada por tensão analógica, e sim chaveando a ponte em alta frequência e variando a fração de tempo em que ela permanece ligada, o duty cycle. A indutância do próprio motor faz a média da corrente: com 50 % de duty o motor enxerga cerca de 5,6 V dos 11,1 V da bateria. Adota-se 20 kHz, acima da faixa audível e dentro do limite do BTS7960, com 10 bits de resolução no periférico LEDC do ESP32.

**O módulo IBT-2.** O BTS7960 é uma meia-ponte de alta corrente com driver integrado; o módulo contém dois desses chips, formando a ponte H completa, com bornes parafusados e dissipador.

| R_EN | L_EN | RPWM | LPWM | Estado do motor |
| :-: | :-: | :-: | :-: | --- |
| 0 | 0 | X | X | **Alta impedância**, motor livre — estado seguro de boot |
| 1 | 1 | PWM | 0 | Gira num sentido, velocidade proporcional ao duty |
| 1 | 1 | 0 | PWM | Gira no sentido oposto |
| 1 | 1 | 0 | 0 | **Freio**, ambos os terminais em GND |
| 1 | 1 | 1 | 1 | **Freio**, ambos os terminais em B+ |
| 1 | 1 | PWM | PWM | **Proibido** — curto na ponte |

### 4. Pinos de conexão

#### ESP32 → driver

| Função | GPIO | Tipo de pino | Destino |
| --- | --- | --- | --- |
| `RPWM_ESQ` | 25 | Saída PWM (LEDC) | IBT-2 #1, pino RPWM |
| `LPWM_ESQ` | 26 | Saída PWM (LEDC) | IBT-2 #1, pino LPWM |
| `RPWM_DIR` | 32 | Saída PWM (LEDC) | IBT-2 #2, pino RPWM |
| `LPWM_DIR` | 33 | Saída PWM (LEDC) | IBT-2 #2, pino LPWM |
| `DRV_EN` | 27 | Saída digital | R_EN e L_EN dos dois módulos |
| `I_SENSE` | 35 | Entrada analógica (ADC1) | R_IS e L_IS via resistor de 1 kΩ |

O PWM é gerado pelo periférico LEDC do ESP32 a 20 kHz, com 10 bits de resolução.

**Sobre a habilitação.** Os quatro pinos de habilitação (R_EN e L_EN de cada módulo) estão interligados em um único GPIO, o que permite desligar toda a tração com um comando só, colocando as saídas em alta impedância. A alternativa é usar um GPIO por módulo, o que possibilitaria desabilitar apenas um lado — útil para isolar falhas, ao custo de um pino a mais. A escolha entre as duas está em avaliação pela equipe.

#### Driver → motor

Ligação direta pelos bornes `M+` e `M−` do módulo, um motor por driver. Os bornes `B+` e `B−` recebem a alimentação, após o fusível e a chave geral.

#### GPIOs evitados

| GPIO | Motivo |
| --- | --- |
| 6 a 11 | Conectados à memória flash. O uso trava a placa |
| 0, 2, 12 e 15 | Pinos de strapping. Nível errado no boot impede a inicialização |
| 1 e 3 | UART0, usados para gravação e monitor serial |
| 34 a 39 | Somente entrada e sem pull-up interno. Adequados apenas para leituras como o `I_SENSE` |

#### Cuidados obrigatórios

**Pull-down de 10 kΩ** em RPWM, LPWM, R_EN e L_EN, do pino para o terra. Durante o boot do ESP32 os GPIOs ficam em alta impedância e, sem o pull-down, as entradas do driver flutuam e o robô pode se mover — o que violaria a Regra 2, quanto à imobilidade por 5 ± 0,2 s.

**Terra em estrela.** O terra de potência e o terra lógico devem se encontrar em um único ponto, junto ao borne B−. Fazer a corrente do motor circular pela malha de terra da lógica provoca reinicialização aleatória do ESP32.

### 5. Diagrama de conexão

![Conexão ESP32, driver e motor](assets/diagrama-pinos-esp32.svg)

[Abrir diagrama em tamanho original](assets/diagrama-pinos-esp32.svg) · [Ver pasta de assets no GitLab](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/projeto-grupo-03/-/tree/main/docs/PontoDeControle_01/Eletronica-Energia/assets)

### 6. Peso e custo

| Item | Qtd. | Peso unit. | Peso total | Custo |
| --- | --- | --- | --- | --- |
| Motor 36GP-3530-1260, 12 V, 50:1, com suporte | 2 | 432 g¹ | 864 g | R$ 168,34 |
| Driver BTS7960 (IBT-2) | 2 | ≈ 66 g | 132 g | R$ 49,76 |
| **Total** | | | **996 g** | **R$ 218,10** |

¹ Peso do motor isolado, conforme datasheet. O suporte de fixação adquirido junto não está incluído, de modo que o total real será ligeiramente superior.

Os 996 g representam cerca de 33 % do limite de 3,0 kg da Tabela 1, restando pouco mais de 2 kg para chassi, bateria, rodas, sensoriamento e lâmina frontal. Convém observar que massa é vantagem competitiva neste desafio, desde que mantida abaixo do limite: mais peso aumenta a força normal e, portanto, a tração disponível.

Os valores incluem os impostos de importação estimados. Rateado pelos 26 integrantes, o subsistema corresponde a R$ 8,39 por pessoa.

### 7. Onde comprar

| Item | Especificação exata | Link |
| --- | --- | --- |
| Motores | 36GP-3530-1260, velocidade **120RPM**, tensão e eixo **12V Shaft H-Type**, opção **Motor and bracket** | <https://pt.aliexpress.com/item/1005006214074335.html> |
| Driver | Módulo BTS7960 duplo, 43 A | <https://pt.aliexpress.com/item/1005009008479968.html> |

O anúncio dos motores oferece treze variantes de velocidade, de 8 a 1620 rpm, e seis combinações de tensão e eixo. A configuração adotada é **120RPM**, **12V Shaft H-Type** e **Motor and bracket**; qualquer outra combinação não corresponde às especificações deste documento.

A opção **Motor and bracket** inclui o suporte de fixação, peça específica deste formato de motor e de difícil aquisição avulsa.

O eixo tipo H é achatado nas duas faces, o que garante acoplamento sem deslizamento sob torque. **O cubo da roda precisa ter esse mesmo perfil**, e não a furação circular ou em D usada na maioria dos cubos comerciais. A compatibilidade deve ser verificada junto à área de Estruturas antes da definição da roda.

O anúncio do driver limita a compra a uma unidade por cliente, de modo que a segunda deve ser adquirida por outro integrante da equipe.

## Referências

UNIVERSIDADE DE BRASÍLIA. **Desafio: Sumô de Robôs.** Brasília: Universidade de Brasília, 2026.

INFINEON TECHNOLOGIES. **BTS7960 High Current PN Half Bridge: datasheet.** Neubiberg: Infineon Technologies, 2004.

ESPRESSIF SYSTEMS. **ESP32 Technical Reference Manual.** Xangai: Espressif Systems, 2023.

STMICROELECTRONICS. **L298 Dual Full-Bridge Driver: datasheet.** Genebra: STMicroelectronics, 2000.

## Histórico de Versão

| Versão | Data | Descrição | Responsável |
| ------ | ---- | --------- | ----------- |
| 1.0    | 08/09/2026 | Seleção de motores e driver, funcionamento da ponte H e pinagem de conexão | Ana Luiza Komatsu Aroeira |
| 1.1    | 11/09/2026 | Adição do link "Abrir em tamanho original" para o diagrama de conexão | Arthur Carvalho Leite |
| 1.2    | 11/09/2026 | Adição do link para a pasta de assets no GitLab | Arthur Carvalho Leite |
