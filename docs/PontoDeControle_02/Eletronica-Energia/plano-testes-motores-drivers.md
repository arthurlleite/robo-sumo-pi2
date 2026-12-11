# Plano de Testes de Motores e Drivers

**Ponto de Controle:** PC2
**Área:** Eletrônica/Energia
**Responsáveis:** Ana Luiza Komatsu Aroeira, Arthur Carvalho Leite

---

## Introdução

Este documento define como validar o subsistema de motores e drivers antes de qualquer teste ser executado. Ele é o plano da Issue 3 do PC2 e serve de escopo fechado para a Issue 10, que executa os testes no protótipo.

**Componentes cobertos:** 2 motores 36GP-3530-1260 (12 V, redução planetária 50:1) e 2 drivers BTS7960 em módulo IBT-2.

**Requisitos cobertos:**

| Código | Requisito | Prioridade | Verificação |
|---|---|---|---|
| RFE-19 | Acionar de forma independente cada motor de tração, com controle de sentido e de velocidade por PWM | O | T |
| RFE-20 | O estágio de potência deve suportar a corrente de rotor bloqueado de cada motor com margem mínima de 30 % | O | A / T |
| RFE-21 | Permitir frenagem ativa e inversão de sentido, comandadas por firmware | O | T |
| RFE-03 | A partida dos motores não deve provocar reinicialização do microcontrolador | O | T |
| RFE-11 | Os transientes gerados pelos motores devem ser suprimidos junto à sua origem | O | T |

Os RFE-03 e RFE-11 são compartilhados com as áreas de Alimentação e de Proteção. Eles aparecem aqui porque a origem do distúrbio é o acionamento de potência, mas a verificação final acontece no circuito integrado, na Issue 15.

---

## Metodologia

O plano é dividido em duas partes, conforme a estrutura definida para as issues de levantamento.

**Parte A, componentes.** Verifica se motor e driver se comportam como o datasheet promete e se são compatíveis entre si e com o ESP32. São testes de caracterização: produzem os números que os testes da Parte B vão usar como referência.

**Parte B, requisitos.** Verifica se o subsistema atende aos RFEs, com critério de aceitação objetivo e medível.

A ordem importa. Os testes da Parte A precisam vir antes, porque o critério de aceitação de alguns testes da Parte B depende de valores levantados neles. Por exemplo, a margem de 30 % do RFE-20 só pode ser calculada depois que a corrente de rotor bloqueado real for medida.

### Instrumentos e segunda via

Cada teste tem uma via principal, com o instrumento adequado, e uma via alternativa, para o caso de o instrumento não estar disponível no laboratório. A via alternativa é sempre menos precisa, e isso fica registrado junto com o resultado.

| Grandeza | Via 1, preferencial | Via 2, alternativa |
|---|---|---|
| Tensão contínua | Multímetro | Não se aplica, item básico |
| Corrente até 5 A | Multímetro em série, escala de 10 A | Não se aplica |
| Corrente de rotor bloqueado, acima de 5 A | Alicate amperímetro de corrente contínua | Pinos `R_IS` e `L_IS` do BTS7960 lidos pelo ADC do ESP32, calibrados antes contra o multímetro em corrente baixa |
| Rotação | Tacômetro óptico | Duas opções sem instrumento: contagem de voltas em vídeo de celular comum, ou distância percorrida em tempo cronometrado, medida com trena |
| Temperatura do driver | Termômetro infravermelho ou termopar tipo K no multímetro | Sem instrumento, usar a proteção térmica interna do BTS7960 como critério, conforme P-07 |
| Ruído e transientes no barramento | Osciloscópio | ESP32 amostrando o barramento de 3,3 V pelo ADC, mais contagem de reinicializações por `esp_reset_reason` e contagem de transições espúrias nos canais de sensor |
| Tempo | Cronômetro do celular | Contagem de quadros no vídeo, a 240 quadros por segundo dá resolução de 4 ms |

A via 2 da corrente de rotor bloqueado funciona assim. O BTS7960 tem saída de sensoriamento de corrente nos pinos `R_IS` e `L_IS`, que injetam uma corrente proporcional à da carga. Com um resistor de 1 kΩ para o terra, isso vira uma tensão que o ADC do ESP32 lê. O procedimento é calibrar essa leitura em três pontos de corrente baixa, medidos com o multímetro em série, levantar a reta de conversão e só então aplicar no ensaio de rotor bloqueado. A incerteza é maior que a do alicate, mas o método é rastreável.

### Segurança do ensaio

Os ensaios de rotor bloqueado e de inversão de sentido são os de maior risco. Regras obrigatórias:

- Motor fixado mecanicamente à bancada antes de qualquer bloqueio de eixo. Motor solto com 9,4 kgf·cm de torque é projétil.
- Bloqueio de eixo com duração máxima de 3 s por tentativa, com no mínimo 60 s de resfriamento entre tentativas e no máximo 5 repetições.
- Interromper imediatamente se o dissipador do driver passar de 80 °C ou se houver cheiro de verniz queimado. Se não houver termômetro, interromper ao primeiro desarme do driver ou à primeira queda de rotação sem comando, que são o sinal da proteção térmica interna do BTS7960, e cumprir à risca os tempos de bloqueio e de resfriamento acima.
- Alimentação por fonte de bancada com limite de corrente ajustado em 12 A durante os ensaios de caracterização. A bateria LiPo só entra nos ensaios que exigem a fonte real.
- Fusível de 20 A instalado em todos os ensaios, inclusive os de bancada.

---

## Desenvolvimento

### 1. Parte A: testes de componente

| ID do teste | Tipo | Item validado | Método | Procedimento | Critério de aceitação | Instrumentos / materiais | Evidência a registrar | Pré-requisitos |
|---|---|---|---|---|---|---|---|---|
| TSTMOT-01 | Componente | Motor, sentido de giro | T | Alimentar cada motor isoladamente em 12 V, nas duas polaridades, com o eixo livre. Ver P-01 | O eixo gira nos dois sentidos e a inversão de polaridade inverte o sentido, nos dois motores | Fonte de bancada, multímetro | Vídeo dos dois sentidos, por motor | Issue 7 |
| TSTMOT-02 | Componente | Motor, corrente em vazio | T | Medir a corrente em regime com o eixo livre, por 60 s. Ver P-02 | Corrente entre 0,2 A e 0,6 A, com referência de 0,35 A no datasheet | Fonte de bancada, multímetro em série | Tabela com valor por motor e a média | TSTMOT-01 |
| TSTMOT-03 | Componente | Motor, ruído elétrico das escovas | T | Medir o ruído nos terminais do motor em rotação, antes e depois dos capacitores de supressão. Ver P-03 | Com os capacitores instalados, redução mensurável da amplitude do ruído em relação à medida sem eles | Osciloscópio, ou via 2 pelo ADC do ESP32 | Captura ou série de amostras, nas duas condições | TSTMOT-02 |
| TSTMOT-04 | Componente | Driver, pinagem de controle e habilitação | T | Percorrer a tabela verdade do IBT-2, conferindo o estado da saída em cada combinação. Ver P-04 | As cinco linhas da tabela verdade se confirmam, incluindo alta impedância com `R_EN` e `L_EN` em nível baixo | Fonte de bancada, multímetro, ESP32 com firmware de bancada | Tabela preenchida com a tensão medida em `M+` e `M−` por linha | Issue 7 |
| TSTMOT-05 | Componente | Driver, compatibilidade com nível lógico de 3,3 V | T | Comandar as entradas do driver diretamente com os GPIOs do ESP32, sem conversor de nível. As repetições são executadas por laço no firmware. Ver P-05 | O driver responde a 100 % dos comandos em 50 ciclos automáticos, sem acionamento intermitente | ESP32, multímetro | Log impresso pelo firmware e tensão medida no pino de entrada em nível alto | TSTMOT-04 |
| TSTMOT-06 | Componente | Driver, faixa de frequência de PWM | T | Varrer a frequência de PWM em 1, 5, 10, 20 e 25 kHz, com duty fixo em 50 %. Ver P-06 | A tensão média na saída se mantém dentro de ± 10 % entre as frequências, e o driver não desarma em nenhuma delas | ESP32, multímetro em tensão contínua | Tabela de frequência contra tensão média | TSTMOT-05 |
| TSTMOT-07 | Componente | Driver, comportamento térmico em operação | T | Operar o motor em carga nominal por 5 min contínuos, observando desarme e queda de rotação. Ver P-07 | O driver completa os 5 min sem desarme térmico e sem queda de rotação do motor. Havendo instrumento, registrar também o dissipador abaixo de 80 °C | Nenhum obrigatório. Opcional: termômetro infravermelho, termopar ou sensor DS18B20 | Vídeo dos 5 min com o horário visível, e série de temperatura se houver instrumento | TSTMOT-06 |

### 2. Parte B: testes de requisito

| ID do teste | Tipo | Item validado | Método | Procedimento | Critério de aceitação | Instrumentos / materiais | Evidência a registrar | Pré-requisitos |
|---|---|---|---|---|---|---|---|---|
| TSTMOT-08 | Requisito | RFE-19, acionamento independente e sentido | T | Comandar um motor por vez, nos dois sentidos, com o outro em repouso. Ver P-08 | Cada motor responde isoladamente e o motor não comandado permanece parado, em 10 repetições por combinação | ESP32 com firmware de bancada | Vídeo das quatro combinações | TSTMOT-05 |
| TSTMOT-09 | Requisito | RFE-19, controle de velocidade por PWM | T | Levantar a curva de duty contra rotação em 7 pontos, de 0 a 100 %. Ver P-09 | Rotação monotônica crescente com o duty, e zona morta identificada e registrada | Trena e cronômetro, ou câmera de celular. Tacômetro é opcional | Tabela e gráfico de duty contra rotação, por motor, e o vídeo ou as medições de distância | TSTMOT-08 |
| TSTMOT-10 | Requisito | RFE-20, corrente de rotor bloqueado | T | Bloquear o eixo por 3 s com duty de 100 % e medir a corrente. Ver P-10 | Corrente medida registrada, com valor de referência de 8,5 A no datasheet. Reprovar se ultrapassar 15,4 A | Alicate amperímetro, ou via 2 pelos pinos `R_IS` e `L_IS` | Foto ou leitura do instrumento e tempo de bloqueio. Temperatura antes e depois, se houver instrumento | TSTMOT-07, Issue 8 |
| TSTMOT-11 | Requisito | RFE-20, margem de 30 % | A | Comparar a capacidade contínua do driver com a corrente medida em TSTMOT-10. Ver P-11 | Capacidade contínua do driver maior ou igual a 1,3 vez a corrente medida | Memória de cálculo | Planilha de cálculo com a referência de capacidade adotada | TSTMOT-10 |
| TSTMOT-12 | Requisito | RFE-21, frenagem ativa | T | Comparar o tempo até a parada com freio ativo e com roda livre, a partir do mesmo duty. Ver P-12 | Tempo de parada com freio ativo igual ou inferior a 50 % do tempo em roda livre | Cronômetro ou vídeo | Vídeo das duas condições e tabela de tempos, 5 repetições cada | TSTMOT-09 |
| TSTMOT-13 | Requisito | RFE-21, inversão de sentido | T | Inverter o sentido a partir do regime, sem passar por parada comandada. Ver P-13 | O motor inverte em 20 repetições sem desarme do driver e sem abertura do fusível | Fonte de bancada com limite de corrente, alicate amperímetro, ou via 2 pelos pinos `R_IS` e `L_IS` | Vídeo, pico de corrente registrado e temperatura final, se houver instrumento | TSTMOT-12 |
| TSTMOT-14 | Requisito | RFE-03, partida dos motores não reinicia o ESP32 | T | Executar 20 partidas sucessivas com os dois motores, monitorando a reinicialização. Ver P-14 | Zero reinicializações em 20 partidas, e barramento de 3,3 V não cai abaixo de 3,0 V | ESP32 com leitura de `esp_reset_reason`, osciloscópio ou via 2 pelo ADC | Log das 20 partidas com a causa de reinicialização reportada | Issue 8, circuito integrado |
| TSTMOT-15 | Requisito | RFE-11, supressão de transientes | T | Medir o ruído no barramento de lógica e nos canais de sensor com os motores em carga máxima. Ver P-15 | Ruído no barramento de 3,3 V abaixo de 165 mV de pico a pico, que são 5 % da tensão nominal, e zero transições espúrias nos canais de sensor em 60 s | Osciloscópio, ou via 2 pelo ADC e contagem de transições | Captura ou série de amostras, com e sem os capacitores de supressão | TSTMOT-03, circuito integrado |

### 3. Procedimentos detalhados

**P-01, sentido de giro.** Fixar o motor na bancada. Ligar `M+` ao positivo e `M−` ao negativo da fonte, ajustada em 12 V com limite de 2 A. Observar e filmar o sentido. Inverter os dois cabos e repetir. Anotar qual polaridade corresponde ao avanço do robô, porque os dois motores ficam montados espelhados no chassi e um deles vai precisar da ligação invertida.

**P-02, corrente em vazio.** Multímetro na escala de 10 A, em série com o positivo. Eixo livre, 12 V. Esperar 60 s para a corrente estabilizar e anotar o valor. Repetir para o segundo motor. Diferença maior que 30 % entre os dois é sinal de problema em um deles e precisa ser registrada como não conformidade.

**P-03, ruído das escovas.** Com o motor girando em vazio, medir entre `M+` e `M−`. Via 1: osciloscópio em acoplamento alternado, escala de 100 mV por divisão, registrar a amplitude de pico a pico. Via 2: ESP32 amostrando pelo ADC a maior taxa possível, com divisor resistivo na entrada, registrar a diferença entre a maior e a menor amostra em uma janela de 1 s. Repetir a medida depois de soldar os três capacitores de 100 nF em cada motor, um entre os terminais e um de cada terminal para a carcaça.

**P-04, tabela verdade.** Com o motor desconectado, medir a tensão em `M+` e `M−` em relação ao terra, para cada combinação:

| `R_EN` | `L_EN` | `RPWM` | `LPWM` | Estado esperado |
|:-:|:-:|:-:|:-:|---|
| 0 | 0 | X | X | Alta impedância, leitura flutuante |
| 1 | 1 | 1 | 0 | `M+` próximo de 12 V, `M−` próximo de 0 V |
| 1 | 1 | 0 | 1 | `M+` próximo de 0 V, `M−` próximo de 12 V |
| 1 | 1 | 0 | 0 | Ambos próximos de 0 V, freio |
| 1 | 1 | 1 | 1 | Ambos próximos de 12 V, freio |

A linha com `RPWM` e `LPWM` em nível alto é conferida apenas em nível estático. PWM chaveando simultaneamente nas duas entradas não é testado, porque não é um modo de operação usado pelo firmware.

**P-05, nível lógico.** Ligar `RPWM` e `LPWM` diretamente aos GPIOs 25 e 26, sem conversor. Medir a tensão no pino de entrada do driver com o GPIO em nível alto, que deve ficar perto de 3,3 V. Os 50 ciclos de liga e desliga não são feitos à mão: o firmware de bancada executa o laço e imprime quantos ciclos tiveram resposta correta, o que leva menos de um minuto. Qualquer falha reprova e exige buffer 74HCT125 na montagem final.

**P-06, frequência de PWM.** Duty fixo em 50 %, motor em vazio. Para cada frequência da lista, medir a tensão média na saída com o multímetro em tensão contínua e a temperatura do dissipador após 60 s. Se não houver termômetro, vale o mesmo critério do P-07: o driver completa os 60 s em cada frequência sem desarmar e sem o motor perder rotação. O BTS7960 tem limite em torno de 25 kHz, então o ensaio confirma se os 20 kHz escolhidos estão em região segura.

**P-07, comportamento térmico.** Motor em carga, com a roda pressionada contra uma superfície que ofereça resistência, ou com freio mecânico parcial, por 5 min contínuos.

O critério principal não depende de instrumento. O BTS7960 tem proteção térmica interna que corta a saída quando a junção passa do limite, então o próprio chip funciona como sensor: se ele completa 5 min em carga sem cortar e sem o motor perder rotação, está operando dentro da faixa segura. Filmar os 5 min com o relógio visível, para a evidência mostrar a duração.

Havendo instrumento disponível, medir o ponto mais quente do dissipador a cada 30 s e registrar também a temperatura ambiente, porque o limite de 80 °C é absoluto e a diferença para o ambiente é o que indica a margem. Serve termômetro infravermelho, termopar tipo K acoplado ao multímetro, ou um sensor DS18B20 colado no dissipador e lido pelo ESP32, que custa poucos reais e já aparece em kits de prototipagem.

**P-08, acionamento independente.** Quatro combinações: esquerdo à frente, esquerdo à ré, direito à frente, direito à ré. Em cada uma, o motor não comandado deve permanecer parado. Dez repetições por combinação. Esse teste é o que prova a parte de "forma independente" do RFE-19.

**P-09, curva de duty.** Sete pontos de duty: 0, 15, 30, 45, 60, 80 e 100 %, com resolução de 10 bits no periférico LEDC. Para cada ponto, medir a rotação do motor. Registrar o duty mínimo em que o motor começa a girar, que é a zona morta.

A redução de 50:1 deixa o motor lento o bastante para dispensar tacômetro. No duty máximo são 120 rpm, ou 2 voltas por segundo. Três formas de medir, em ordem de preferência:

**Contagem em vídeo.** Colar uma marca branca na roda e filmar 30 s com a câmera comum do celular. A 30 quadros por segundo e 2 voltas por segundo, cada volta ocupa 15 quadros, o que é suficiente para contar quadro a quadro. Nos duties mais baixos fica ainda mais fácil, porque a roda gira menos. A rotação é o número de voltas dividido pelo tempo.

**Distância percorrida.** Apoiar a roda no chão, deixar o conjunto andar por 10 s cronometrados e medir a distância com trena. A rotação sai de `n = d / (π · D · t) · 60`, com `D` igual ao diâmetro da roda. No duty máximo são cerca de 3,8 m em 10 s com roda de 60 mm, bem dentro do que uma trena mede. Esse método tem a vantagem de medir a rotação já sob a carga real do atrito do piso.

**Encoder adaptado.** Se houver encoder disponível e tempo para acoplá-lo, é a medida mais precisa e permite levantar os sete pontos de uma vez. Não é pré-requisito para o teste.

**P-10, rotor bloqueado.** O ensaio mais delicado do plano. Motor fixado. Bloquear o eixo com morsa ou dispositivo mecânico rígido, nunca com a mão. Aplicar duty de 100 % por no máximo 3 s e ler a corrente. Via 1: alicate amperímetro no cabo positivo. Via 2: calibrar antes a leitura de `R_IS` e `L_IS` em três pontos de corrente baixa, de 0,5 A, 1 A e 2 A, medidos com o multímetro em série, levantar a reta de conversão e aplicá-la à leitura durante o bloqueio. Medir a temperatura do dissipador antes e depois. Se não houver termômetro, o controle térmico fica por conta do limite de 3 s por bloqueio e dos 60 s de resfriamento, e o ensaio é interrompido se o driver desarmar. Repetir no máximo 5 vezes, com 60 s entre tentativas.

**P-11, margem de 30 %.** Cálculo direto. A referência adotada para a capacidade do driver é a corrente contínua do módulo IBT-2 com o dissipador de fábrica, e não o pico de 43 A do chip, que é a figura de catálogo mais otimista. Adotando 20 A contínuos:

```
Margem = capacidade contínua / corrente de rotor bloqueado medida
Critério: Margem ≥ 1,30

Com o valor esperado de 8,5 A:
Margem = 20 / 8,5 = 2,35, ou 135 %
Corrente máxima admissível pelo critério = 20 / 1,30 = 15,4 A
```

Se a corrente medida em TSTMOT-10 ficar acima de 15,4 A, o requisito é reprovado e a adequação de projeto precisa ser registrada, seja por troca de driver, seja por limitação de corrente em firmware.

**P-12, frenagem ativa.** Acelerar o motor até duty de 60 % com a roda montada, em vazio. Na condição A, colocar as saídas em alta impedância com o comando `livre`, que leva `R_EN` e `L_EN` a nível baixo, e deixar em roda livre, medindo o tempo até a parada completa. Na condição B, aplicar freio ativo, que é `RPWM` e `LPWM` ambos em nível baixo com os enables ativos, e medir o mesmo tempo. Cinco repetições de cada. A comparação entre as duas condições é o que demonstra que a frenagem é ativa, e não desaceleração por inércia.

**P-13, inversão de sentido.** Partir do regime em duty de 60 % num sentido e comandar o sentido oposto sem passar por parada. Monitorar o pico de corrente, que é o momento de maior solicitação do driver em toda a operação do robô, porque a força contra eletromotriz soma com a tensão aplicada. Vinte repetições. Se não houver alicate amperímetro, o pico é lido pela via 2, com os pinos `R_IS` e `L_IS` calibrados como no P-10. Se não houver termômetro, a temperatura final deixa de ser registrada e vale o critério de o driver não desarmar nas vinte repetições. Se o fusível abrir, o requisito não é reprovado automaticamente, mas o firmware precisa de rampa de inversão e isso vira adequação de projeto.

**P-14, RFE-03.** Executa no circuito integrado, com alimentação já validada pela Issue 8. Firmware registra a causa da última reinicialização pela função `esp_reset_reason` e grava no log a cada boot. Executar 20 partidas com os dois motores em carga. Via 1: osciloscópio no barramento de 3,3 V para capturar o afundamento no instante da partida. Via 2: ESP32 amostrando o próprio barramento pelo ADC em alta taxa, registrando o valor mínimo da janela.

**P-15, RFE-11.** Executa no circuito integrado. Medir no barramento de 3,3 V e nas linhas de sensor, com os motores em carga máxima por 60 s. Contar transições espúrias nos canais digitais de sensor, que são mudanças de estado sem estímulo físico correspondente. Repetir a medida com e sem os capacitores de supressão nos motores, para demonstrar que a supressão acontece junto à origem, como o requisito exige.

### 4. Protótipo e circuito final

| Teste | Protótipo não integrado | Circuito final |
|---|:-:|:-:|
| TSTMOT-01 a TSTMOT-07 | Sim | Reexecutar |
| TSTMOT-08, TSTMOT-09 | Sim | Reexecutar |
| TSTMOT-10, TSTMOT-11 | Sim | Reexecutar |
| TSTMOT-12, TSTMOT-13 | Sim | Reexecutar |
| TSTMOT-14, RFE-03 | Não | Obrigatório |
| TSTMOT-15, RFE-11 | Parcial, só a parte de ruído nos terminais do motor | Obrigatório |

Os dois últimos dependem de os sensores e a alimentação definitiva estarem no mesmo circuito, porque o que se mede é a interferência de um subsistema sobre o outro. Testá-los em protótipo isolado não prova nada.

### 5. Firmware de bancada necessário

Levantar com a equipe de Software, referente ao RFE-34. Comandos mínimos pela porta serial:

| Comando | Função | Usado em |
|---|---|---|
| `motor <lado> <duty> <sentido>` | Aciona um motor isolado | TSTMOT-08, TSTMOT-09 |
| `ambos <duty> <sentido>` | Aciona os dois motores | TSTMOT-14 |
| `freio` | Aplica freio ativo nos dois | TSTMOT-12 |
| `livre` | Coloca as saídas em alta impedância | TSTMOT-12 |
| `inverte <lado>` | Inverte o sentido a partir do regime | TSTMOT-13 |
| `pwmfreq <hz>` | Altera a frequência de PWM em tempo de execução | TSTMOT-06 |
| `lercorrente` | Imprime a leitura dos pinos de sensoriamento | TSTMOT-10, via 2 |
| `lervbat` | Imprime a tensão do barramento | TSTMOT-14, via 2 |
| `motivoreset` | Imprime a causa da última reinicialização | TSTMOT-14 |

O comando `pwmfreq` e a leitura de corrente são os dois que mais dependem de aviso prévio para a equipe de Software, porque não existem na máquina de estados do combate.

### 6. Registro durante a execução

Para cada teste, conforme a documentação mínima definida para as Issues 8 a 13:

- Identificação do teste, RFE ou componente validado, data, responsável
- Versão do firmware testado, com o hash do commit
- Condições do ensaio: tensão de alimentação, carga aplicada, temperatura ambiente, superfície
- Qual via de instrumento foi usada, a 1 ou a 2, e por quê
- Dados brutos, em tabela
- Resultado contra o critério: aprovado, reprovado ou pendente
- Desvios e não conformidades, com a decisão tomada
- Se a decisão alterou especificação de componente, protocolo ou algoritmo, registrar explicitamente como adequação de projeto

### 7. Rastreabilidade

| RFE | Testes que o validam | Responsável pela execução |
|---|---|---|
| RFE-19 | TSTMOT-08, TSTMOT-09 | Issue 10 |
| RFE-20 | TSTMOT-10, TSTMOT-11 | Issue 10 |
| RFE-21 | TSTMOT-12, TSTMOT-13 | Issue 10 |
| RFE-03 | TSTMOT-14 | Issue 15, com Alimentação |
| RFE-11 | TSTMOT-03, TSTMOT-15 | Issue 15, com Proteção |

| Componente | Testes que o caracterizam |
|---|---|
| Motor 36GP-3530-1260 | TSTMOT-01, TSTMOT-02, TSTMOT-03 |
| Driver BTS7960 (IBT-2) | TSTMOT-04, TSTMOT-05, TSTMOT-06, TSTMOT-07 |

---

## Referências

GRUPO 03. **Requisitos Funcionais de Eletrônica**, versão 1.2. Brasília, 2026.

GRUPO 03. **Motores e Drivers: subsistema de tração.** Brasília, 2026.

INFINEON TECHNOLOGIES. **BTS7960 High Current PN Half Bridge: datasheet.** Neubiberg: Infineon Technologies, 2004.

ESPRESSIF SYSTEMS. **ESP32 Technical Reference Manual.** Xangai: Espressif Systems, 2023.

SONGPUWEI. **36GP-3530 Planetary Geared Motor: tabela de características.** 2026.

---

## Histórico de Versões

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 07/10/2026 | Elaboração do plano de testes de motores e drivers, partes A e B | Ana Luiza Komatsu Aroeira |
| 1.1 | 07/10/2026 | Revisão por Rodrigo Oliveira. TSTMOT-05, 07 e 09 ajustados para dispensar tacômetro e termômetro | Ana Luiza Komatsu Aroeira |
| 1.2 | 07/10/2026 | Alternativas sem termômetro e sem alicate amperímetro em P-06, P-10, P-13 e na regra de segurança. Correções na tabela verdade (P-04), na roda livre (P-12) e na reexecução no circuito final | Ana Luiza Komatsu Aroeira |
