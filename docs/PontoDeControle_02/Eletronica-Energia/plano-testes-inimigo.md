# Plano de Testes — Sensoriamento do Inimigo
**Ponto de Controle:** PC2 (Fase 1, Issue 4)  
**Área:** Eletrônica/Energia  
**Responsável:** João Artur Leles Ferreira Pinheiro  
**Componentes:** 3× sensor ToF VL53L1X (esquerdo, central, direito)  
**Executado em:** Issue 11 (protótipo: ESP32 alimentado por cabo USB do computador + 3 sensores) e Issue 15 (sistema completo). Não haverá protótipos de integração: testes que dependem de outras áreas ou da bateria são executados no sistema completo.  
**Arquivos relacionados:** `registro-testes-inimigo.md`  
**RFEs cobertos:** RFE-18 (F), RFE-16 e RFE-17 (compartilhados com Borda). Interfaces: RFE-12, 24, 29, 34, 36.  
**Base:** `deteccao_inimigo.md` v1.0, `componentes.md` v1.2, `motores-e-drivers.md` v1.2, `requisitos_elet.md` v1.2, `dimensionamento-energetico.md` v1.7, `sensor-borda-especificacao.md` v1.2, CAD de Estruturas v1.1 e Regras do Desafio de Sumô de Robôs (Tabelas 1 a 5) e texto das Issues 8 a 15.

---

## 1. Objetivo e escopo
Planejar a validação dos sensores de detecção do adversário em duas frentes:

*   **Parte A (componentes):** o VL53L1X escolhido se comporta como esperado (comunicação, endereçamento, alcance, campo de visão, taxa, luz ambiente, superfícies) e é compatível com o restante do circuito.
*   **Parte B (requisitos):** o subsistema atende RFE-16, RFE-17 e, se houver tempo, RFE-18.

**Fora do escopo:** lógica de estratégia de combate (Software) e posicionamento mecânico dos sensores (Estruturas). Este plano apenas define as condições que o posicionamento precisa atender para os testes serem válidos.

---

## 2. Alertas e pontos em aberto
Inconsistências encontradas nos artefatos atuais. Nenhum item bloqueia a montagem do protótipo nem o início dos testes: cada um é tratado como alerta, e o valor efetivamente adotado deve ser registrado no cabeçalho do log do teste.

| Ponto | Evidência | Impacto no teste | Ação sugerida |
| :--- | :--- | :--- | :--- |
| **1** | **Alerta: GPIOs compartilhados entre documentos.** As pinagens dos documentos são apenas ilustrativas de como poderia ser ligado, não a definitiva. Coincidências: XSHUT do inimigo em GPIO 32, 33 e 25 (`deteccao_inimigo.md`) = RPWM_DIR, LPWM_DIR e RPWM_ESQ (`motores-e-drivers.md`). I_SENSE (GPIO 35) = S4 da borda (`sensor-borda-especificacao.md`). AO da borda em 32/33 (diagrama) = os mesmos XSHUT/RPWM. No esquemático do protótipo, o sensor usa IO25, IO26, IO32 e IO33, os mesmos GPIOs que o documento de motores usa para os PWM (25, 26, 32 e 33). | Nenhum no protótipo (sem motores). No sistema completo, um dos dois conjuntos precisa ser remapeado. | Registrar no cabeçalho do log a pinagem usada. Definir a pinagem única do sistema completo no esquemático geral antes dos testes 16 e 17. |
| **2** | **Alerta: placa do protótipo × placa final.** O esquemático do protótipo usa ESP32-WROOM-32D DevKit (ESP32 clássico). `componentes.md` prevê ESP32-S3-N16R8. Numeração e disponibilidade de GPIO mudam. No S3 os GPIOs 22 a 25 não existem e os 26 a 37 são usados por flash/PSRAM na variante N16R8 (conferir no datasheet). | Resultados do protótipo valem para o sensor, não para a pinagem. | Revalidar I2C e XSHUT na placa final (reexecução da Issue 15). |

### 2.1 Pinagem do protótipo (esquemático recebido)
O protótipo usa um ESP32-WROOM-32D DevKit e três módulos TOF400C (U21, U22 e U23). Os módulos são alimentados pelo pino 3V3 do ESP32 (que recebe 5 V do cabo USB), com GND comum. SDA e SCL são compartilhados, e cada módulo tem INT e SHUT próprios.

| Sinal | GPIO | Módulo | Pino do módulo |
| :--- | :--- | :--- | :--- |
| **SDA** | IO21 | U21, U22 e U23 | SDA (3) |
| **SCL** | IO22 | U21, U22 e U23 | SCL (4) |
| **L_TOF_SHUT** | IO13 | U21 (esquerdo, E) | SHUT (6) |
| **L_TOF_INT** | IO14 | U21 (esquerdo, E) | INT (5) |
| **M_TOF_SHUT** | IO26 | U22 (central, C) | SHUT (6) |
| **M_TOF_INT** | IO25 | U22 (central, C) | INT (5) |
| **R_TOF_SHUT** | IO33 | U23 (direito, D) | SHUT (6) |
| **R_TOF_INT** | IO32 | U23 (direito, D) | INT (5) |
| **3V3** | 3V3 | U21, U22 e U23 | VIN (1) |
| **GND** | GND | U21, U22 e U23 | GND (2) |

*   **Nomes no plano:** L = esquerdo (E), M = central (C), R = direito (D), assumindo que M é o sensor do meio.
*   **I2C:** IO21 e IO22 são os pinos padrão do ESP32 clássico.
*   **Pinos de risco:** nenhum dos GPIOs usados é de strapping (0, 2, 12 e 15) nem de flash (6 a 11). IO27 está livre e pode servir de GPIO extra para debug e logs.
*   **Pull-ups:** o esquemático não mostra pull-ups externos em SDA, SCL, INT e SHUT, então dependem dos pull-ups do módulo, que o teste TST-INI-03 mede. Se o módulo puxa SHUT para cima, os 3 sensores sobem no endereço 0x29 até o firmware levar SHUT a LOW (TST-INI-05).
*   **Módulo:** o rótulo no esquemático é TOF400C. Confirmar no datasheet do módulo que ele usa o VL53L1X, e a faixa de VIN, o regulador e os pull-ups onboard.
*   **Alimentação:** o pino 5V do ESP32 não é usado. Com USB, VIN vem do regulador de 3,3 V da própria DevKit.

---

## 3. Convenções
Critérios numéricos "(proposto)" são sugestões razoáveis a ratificar na revisão, contra o datasheet do VL53L1X e a estratégia.

**Condições-padrão** (valem quando o teste não disser outra coisa): VIN = 3,3 V ± 5 % (3,135 a 3,465 V), ambiente interno com iluminação artificial, alvo T1 a 300 mm, modo de distância e timing budget a confirmar com Software (valores de partida: modo Long e 33 ms), N = 200 amostras por ponto, I2C a 100 kHz no protótipo (400 kHz a avaliar na placa final).

**Alvos de teste**
| Alvo | Descrição | Uso |
| :--- | :--- | :--- |
| **T1** | Papel/cartolina branco fosco, painel ≥ 200 × 100 mm | Referência, calibração de offset |
| **T2** | Cartão cinza 18 % (fotográfico), mesmo tamanho | Referência do datasheet |
| **T3** | Preto fosco (EVA, feltro ou tinta fosca), mesmo tamanho | Pior caso de refletância |
| **T4** | Preto brilhante (acrílico ou plástico polido) | Reflexão especular |
| **T5** | Metal polido (alumínio ou aço) | Lâmina de adversário |
| **T6** | Poste estreito Ø ≈ 30 mm | Medição de FoV |

**Níveis de carga dos motores** (usados nos testes 16 e 17, no sistema completo)
| Nível | Condição |
| :--- | :--- |
| **C0** | Baseline: motores parados, drivers desabilitados |
| **C1** | Drivers habilitados, PWM = 0 (freio) |
| **C2** | PWM 50 % e 100 %, rodas no ar |
| **C3** | Rotor bloqueado nos dois motores (≈ 8,5 A cada), em pulsos curtos. Duração e intervalo máximos definidos pela Issue 3 (sugestão: ≤ 3 s, intervalo ≥ 10 s) |
| **C4** | Inversões bruscas de sentido (100 % avante ↔ ré a cada 500 ms) e freio ativo |
| **C5** | C3 + C4 alternados, com sensores de borda e LEDs ativos |

---

## 4. Parte A — Componentes
*Nota: TST-INI-12 foi dispensado (polling já decidido). Os IDs foram mantidos na Parte A.*

| ID | Tipo | Item validado | Método | Procedimento | Critério de aceitação | Instrumentos / materiais | Evidência | Pré-requisitos |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TST-INI-01** | Componente | Tensão de alimentação (VIN) do VL53L1X | T | 1. Com o protótipo alimentado pelo USB, medir com multímetro a tensão em VIN dos módulos com os sensores em ranging contínuo.<br>2. No sistema completo, repetir a medida no conector do sensor. | 1. VIN = 3,3 V ± 5 % com os módulos medindo | Multímetro | Foto do setup, valores medidos | Protótipo montado (Issue 7). Bateria e regulador ficam com a Alimentação |
| **TST-INI-02** | Componente | Comunicação I2C individual | T | 1. Ligar e habilitar o sensor no barramento.<br>2. Ler o ID do sensor (valor esperado `0xEACC`).<br>3. Verificar operação contínua sem timeout no barramento I2C. | ID `0xEACC` lido corretamente nos módulos operantes e 0 timeouts no barramento a 100 kHz | Protótipo, firmware de teste | Log serial, versão da biblioteca | 1. Issue 7, TST-INI-01 |
| **TST-INI-03** | Componente | Camada elétrica do barramento I2C | T | 1. Com tudo desligado, medir resistência de SDA e SCL a VIN de cada módulo.<br>2. Calcular Rp equivalente.<br>3. Com os 3 ligados, medir níveis lógicos com multímetro e atestar estabilidade funcional. | 1. Rp equivalente ≥ 1 kΩ. V_OL ≤ 0,4 V. V_IH ≥ 2,3 V. Estabilidade empírica do barramento validada. | Multímetro | Valores medidos e log funcional | TST-INI-02 |
| **TST-INI-04** | Componente | Atribuição de endereços via XSHUT | T | 1. Todos os XSHUT em LOW, aguardar 10 ms.<br>2. Habilitar um sensor por vez e atribuir endereço exclusivo.<br>3. Validar o controle de XSHUT nas 3 posições e a operação simultânea.<br>4. Repetir em múltiplos ciclos. | 3 posições endereçadas e validadas sem conflito, respondendo o ID esperado em todos os ciclos, com tempo total de init ≤ 1 s | Protótipo, monitor serial | Log serial do ESP32 | 1. TST-INI-02 |
| **TST-INI-05** | Componente | Estado de boot e reset do ESP com sensores alimentados | T | 1. Configurar sequência de boot mantendo XSHUT em LOW com espera de 10 ms.<br>2. Com sensores alimentados e endereçados, reiniciar o ESP32 e reexecutar init. | Firmware leva todos os XSHUT a LOW antes de transação I2C e conclui a inicialização correta | Protótipo, monitor serial | Log serial de boot | 1. TST-INI-04 |
| **TST-INI-06** | Componente | Exatidão e precisão estáticas | T | 1. Calibrar offset a 100 mm com T1.<br>2. Medir alvos em distâncias conhecidas (50 a 1800 mm).<br>3. Registrar média, desvio-padrão ($\sigma$) e %. | Erro sistemático ≤ ±5 % ou ±20 mm (o maior). $\sigma$ ≤ 15 mm até 1 m | Trena/régua, gabarito, firmware | Log serial/CSV bruto, estatísticas de erro | 1. TST-INI-02 |
| **TST-INI-07** | Componente | Comportamento em faixa curta (contato) | T | 1. Aproximar o alvo abaixo de 100 mm até a proximidade imediata do sensor.<br>2. Registrar as leituras. | Leituras válidas e contínuas em faixa curta (≤ 100 mm até ~20–40 mm), sem travamento ou perda espúria | Régua/alvo, protótipo | Log serial abaixo de 100 mm | 1. TST-INI-02 |
| **TST-INI-08** | Componente | Alcance máximo × superfície | T | 1. Afastar o alvo até a taxa de leituras válidas cair abaixo de 95 %.<br>2. Registrar a distância-limite.<br>3. Repetir com superfícies T1 a T5. | ≥ 95 % de leituras válidas até D_req (proposto 500 mm; desejável 1000 mm). | Trena, alvos | Log serial, tabela alcance × alvo | 1. TST-INI-06 |
| **TST-INI-09** | Componente | Campo de visão real de cada sensor | T | 1. Fixar sensor em gabarito.<br>2. Mover T6 lateralmente em 300 mm e 600 mm, em passos de 2°.<br>3. Registrar ângulos de detecção. | 1. FoV medido entre 22° e 28° (proposto) para o ROI de ~25°. | Gabarito angular, T6, firmware | Curva detecção × ângulo | TST-INI-06 |
| **TST-INI-10** | Componente | Cobertura conjunta e atribuição de lado | T | 1. Montar os sensores nas posições ESQ, CENTRO e DIR.<br>2. Movimentar o alvo frente aos setores e regiões intermediárias.<br>3. Verificar a fusão nos logs. | Detecção coerente com a geometria nos 3 lados e nas regiões de sobreposição, com transições corretas | Protótipo, alvo | Log serial e testes de fusão | 1. TST-INI-04 |
| **TST-INI-11** | Componente | Taxa de leitura e latência | T | 1. Configurar timing budget (33 ms e 100 ms).<br>2. Medir o tempo de execução do laço e período efetivo.<br>3. Calcular a latência. | ≥ 30 Hz por sensor (período ≤ 33 ms) e tempo de laço compatível, com latência registrada | Protótipo, firmware | Log serial com tempos em µs | 1. TST-INI-04 |
| **TST-INI-12** (dispensado) | Componente | Pino INT × polling | T | Dispensado: leitura definida por polling em software. | Decisão INT × polling registrada | — | Decisão registrada | TST-INI-11 |
| **TST-INI-13** | Componente | Luz ambiente | T | 1. Medir T1 e T3 sob: escuro, luz interna, janela, halógena.<br>2. Simular flashes/lanterna.<br>3. Registrar % de leituras. | 1. Sob iluminação do local, ≥ 95 % de leituras válidas até D_req. Degradação documentada | Luxímetro, lâmpada halógena, lanterna | Tabela condição × desempenho | TST-INI-08 |
| **TST-INI-14** | Componente | Diafonia entre sensores e interferência IR | T | 1. Cada sensor sozinho.<br>2. Repetir com os três juntos.<br>3. Arena vazia por 5 min.<br>4. Sistema completo: TCRT5000 ligados. | 1. Deslocamento médio ≤ 10 mm e aumento de $\sigma$ ≤ 20 %. 0 detecções falsas em 5 min | Protótipo, módulo extra, sensores de borda | CSV/log comparativo | TST-INI-10 |
| **TST-INI-15** | Componente | Montagem, óptica no chassi e entorno da arena | A / T | 1. Avaliar efeito da película protetora e desobstrução no protótipo.<br>2. Sistema completo: conferir FoV livre e rodar 5 min em arena vazia. | No protótipo: definir retirada da película. No sistema completo: 0 falsos positivos e nenhum elemento no FoV | Protótipo, CAD, piso da arena | Log comparativo com/sem película, fotos | Passos 1 e 2 executados separadamente |

---

## 5. Parte B — Requisitos
**Regra de execução:** não haverá protótipos de integração. O protótipo desta área é o ESP32 alimentado por cabo USB do computador + os 3 sensores. Testes que dependem de outras áreas (motores, bateria, sensores de borda, botão, LEDs, chassi) são executados no sistema completo (Issue 15): TST-INI-16, 17, 23 e 24 (aceite final com motores), o passo 4 do TST-INI-14 e o passo 2 do TST-INI-15. Os demais rodam no protótipo (Issue 11) e são reexecutados no sistema completo.

| ID | Tipo | Item validado | Método | Procedimento | Critério de aceitação | Instrumentos / materiais | Evidência | Pré-requisitos |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TST-INI-16** | Requisito | RFE-16 (O): integridade de sinal com motores em máxima carga | T | 1. Alvo T1 fixo e condição "sem alvo".<br>2. Para cada nível C0 a C5, registrar 5 min com alimentação LiPo.<br>3. Registrar erros I2C, resets e tensão VIN via multímetro e log.<br>4. Calcular métricas. | (i) 0 resets e travamentos.<br>(ii) 0 transições espúrias em C2 a C5.<br>(iii) $\sigma$ em C2 a C5 ≤ 1,5 × $\sigma$ em C0.<br>(iv) VIN dentro da faixa estável, sem resets de brownout. | Multímetro, LiPo, sistema completo | Logs CSV, relatório de métricas | Execução: sistema completo (Issue 15) |
| **TST-INI-17** | Requisito | RFE-16 e RFE-29: sensibilidade ao roteamento do cabeamento | T / I | 1. Rodar C4 com cabos afastados.<br>2. Repetir com cabos paralelos à potência.<br>3. Registrar a diferença nos logs. | 1. Configuração-alvo passa. Diferença documentada e comprimento máximo do cabo definido | Mesmo setup do 16 | Fotos do roteamento, métricas | Execução: sistema completo |
| **TST-INI-18** | Requisito | RFE-17 (D): autoteste, caso saudável | T | 1. Implementar autoteste no boot (ID, status, prontidão).<br>2. Executar na inicialização do protótipo. | Autoteste aprova operantes e aponta ausentes (tempo ≤ 2 s). Nenhum comando aos motores (RFE-12) | Protótipo, firmware | Log serial de inicialização | 1. TST-INI-04, TST-INI-05 |
| **TST-INI-19** | Requisito | RFE-17 (D): autoteste, falhas injetadas | T | 1. Submeter autoteste a falhas: sem resposta, ID diferente, barramento travado.<br>2. Verificar a estratégia degradada. | Identificação correta do sensor defeituoso registrando EstrategiaDegradada sem causar ataque falso | Protótipo e suite de testes | Log serial e relatório | 1. TST-INI-18 |
| **TST-INI-20** | Requisito | RFE-18 (F): presença e direção, estático | T | 1. Posicionar T3 em 100 a D_req, de −40° a +40°.<br>2. Registrar a classificação do firmware e a distância. | Detecção ≥ 95 % em [−35°, +35°]. Lado correto ≥ 90 %. 0 falsos positivos em arena vazia por 5 min | Gabarito angular, T3 | Matriz de confusão, log serial | 1. TST-INI-10 |
| **TST-INI-21** | Requisito | RFE-18 (F): presença e direção, dinâmico | T | 1. Movimentar o alvo pelo campo de visão.<br>2. Registrar a evolução contínua e transição de setores. | Rastreamento contínuo até D_req e transição coerente. Aceite final: 20 passagens com ≥ 95 % de detecção | Alvo móvel/carrinho | Log de percurso dinâmico, vídeo | 1. TST-INI-20, TST-INI-11 |
| **TST-INI-22** | Requisito | RFE-36 e RFE-34: demonstração isolada do subsistema | D | 1. Executar rotina de bancada movimentando objeto.<br>2. Registrar em vídeo e log a resposta. | Demonstração registrada em vídeo e logs comprovando detecção, sustentada por testes automatizados | Protótipo, firmware de bancada | Vídeo de bancada e logs | 1. TST-INI-10 |
| **TST-INI-23** | Requisito | RFE-12 e 24: motores no boot e janela de 5 s | T | 1. Com alvo, energizar, resetar e pressionar botão.<br>2. Medir com multímetro (tensão DC) e validar visualmente (LEDs ou rodas em falso) os comandos aos motores durante o boot e a janela de 5 s. | 0 comandos aos motores antes de 5 s ± 0,2 s. 20/20 repetições no sistema completo | Multímetro, sistema completo | Log de transição e laudo visual/multímetro | Execução: sistema completo |
| **TST-INI-24** | Requisito | Regras, Tabela 4.3 (leituras inválidas) com RFE-16 e RFE-17 | T | 1. Injetar leituras inválidas e desconexão.<br>2. Verificar transição para estado seguro.<br>3. Sistema completo: verificar ausência de disparo dos motores via inspeção e multímetro. | Detecção imediata de falha, saída filtrada segura, 0 resets, 20/20 repetições sem acionamento errático dos motores | Protótipo, sistema completo, multímetro | Log serial, tabela falha × comportamento | TST-INI-18 |

---

## 6. Medição da integridade de sinal com motores ligados (sistema completo)

**Definições**
*   **Leitura válida:** `range_status = 0` da biblioteca.
*   **Leitura espúria (alvo estático):** amostra válida com $\vert{}d - \text{mediana do baseline C0}\vert{} > \max(3\sigma_{\text{C0}}, 20\text{ mm})$.
*   **Transição espúria:** mudança do estado "detectado / não detectado" (limiar de $D_{\text{det}}$) sem que o alvo tenha se movido. Medir na saída bruta e na saída filtrada pelo firmware. O caso "sem alvo" captura detecções fantasma causadas por ruído.
*   **Travamento do barramento:** transação I2C com timeout registrado pelo firmware. Contar também NACKs.
*   **Reset:** causa lida via `esp_reset_reason()` (brownout, watchdog, panic) e registrada a cada boot.   

**Instrumentação**
*   **Multímetro:** Monitorar a tensão média em VIN do sensor e no barramento principal de 12V.
*   **Logs de firmware:** Como não há analisador lógico ou osciloscópio, o firmware deve obrigatoriamente registrar e imprimir (via Serial) a contagem de NACKs e timeouts do barramento, além de relatar resets e tempos de laço anômalos.
*   **Alimentação** pela LiPo do sistema completo, pois o afundamento do barramento sob carga faz parte do fenômeno testado.

**Procedimento resumido:** este ensaio só roda no sistema completo. Para cada nível C0 a C5, 5 min contínuos, com os 3 sensores lendo em paralelo, com e sem alvo. Calcular as métricas por sensor e comparar com C0. O ensaio vale como evidência de RFE-16 somente se C3 e C4 forem executados com os motores realmente em carga (rotor bloqueado).

---

## 7. Protótipo × sistema completo e regressão
Não haverá protótipos de integração. O protótipo desta área é o ESP32 alimentado por cabo USB do computador + os 3 sensores (seção 2.1). A Issue 15 exige reexecutar todos os testes com os mesmos critérios de aceitação e preencher uma tabela de regressão (protótipo × final), disponível em `registro-testes-inimigo.md`.

| Testes | Protótipo (Issue 11) | Sistema completo (Issue 15) | Observação |
| :--- | :--- | :--- | :--- |
| **01** | Aceite (VIN via USB) | Reexecutar só a medida de VIN no conector | Bateria e regulador são testados pela Alimentação |
| **02 a 13** | Aceite | Reexecutar, mesmo critério | Adaptar gabarito angular ao chassi (medir montado) |
| **14** | Aceite (passos 1 a 3) | Aceite do passo 4 e reexecução dos demais | Crosstalk com sensores de borda depende do posicionamento |
| **15** | Aceite (passo 1) | Aceite (passo 2) | Depende da rampa, janela e altura finais (CAD) |
| **16, 17** | Não se aplica | Aceite | Depende de motores, bateria, roteamento e aterramento |
| **18, 19** | Aceite | Reexecutar | Critério "nenhum comando aos motores" exige sistema completo |
| **20, 21** | Aceite, se em escopo | Reexecutar 20 | O 21 pode usar adversário simulado na rodada ponta a ponta |
| **22** | Aceite (RFE-36) | Opcional | Cobre RFE-36 se o subsistema não integrar |
| **23** | Não se aplica | Aceite | Depende de botão, motores e firmware completo |
| **24** | Evidência de desconexão e filtro | Aceite final com motores | Evidência exigida pelas Regras (Tab. 4.3) |

Na rodada simulada de ponta a ponta da Issue 15, incluir um adversário simulado e registrar no log a detecção e o lado (evidência de RFE-18, se em escopo). Também na Issue 15: inspeção de fixação mecânica de sensores e conectores sob impacto (RFE-30), por teste de choque do robô.

---

## 8. Instrumentos, materiais e riscos
**Instrumentos:** multímetro, luxímetro (ou app), trena/réguas e gabarito angular com transferidor, cabo USB e notebook para logs.

**Materiais:** alvos T1 a T6, módulos VL53L1X (+1 reserva para TST-INI-14), cabos e conectores, gabarito de fixação (impressão 3D), piso da arena ou material equivalente (inclusive faixa branca), carrinho/trilho para o teste dinâmico. No sistema completo: LiPo carregada e inspecionada.

**Riscos e cuidados**
*   **Motores bloqueados (C3, sistema completo):** rodas fixadas ou no gabarito, tempo máximo de bloqueio e limite térmico do driver conforme Issue 3, mão fora da área de movimento, kill switch ao alcance.
*   **LiPo (sistema completo):** seguir os cuidados da Issue 1 (local de teste, tensão de corte por célula, sem bateria danificada). Fusível instalado nos ensaios com carga.
*   **Laser:** o VL53L1X é Classe 1 e seguro a olho nu. Não olhar para o emissor através de lente de aumento ou instrumento óptico.
*   **Regras (Tabela 5):** é proibido emitir com a intenção de cegar ou saturar sensores de outros robôs. O VL53L1X não deve ter emissor adicional nem potência alterada. O módulo extra do TST-INI-14 serve apenas como adversário de teste.
*   **ESD e curto em módulo:** manusear com cuidado e conferir polaridade antes de energizar. Manter módulo reserva.
*   **Teste de falhas (18 e 19):** curtos em SDA e remoção de pinos exigem cautela. Se a fonte com limite de corrente não estiver disponível, evite forçar curtos diretos no hardware; dê preferência para simular essas falhas via software ou desconectando os fios de sinal (SDA/SCL) em vez de fechá-los com o GND/VCC.

---

## 9. Dependências com outras issues

| Issue | Dependência |
| :--- | :--- |
| **1 (Alimentação)** | Testes de bateria e regulador ficam com a Alimentação. Este plano só confere a tensão VIN no conector do sensor (TST-INI-01). O consumo dos sensores segue o datasheet e fica com a Alimentação. |
| **2 (Proteção) / 3 (Motores)** | Procedimento de rotor bloqueado e limites térmicos (C3), pinagem dos drivers (alerta 1), supressão de transientes (RFE-11) já ativa no sistema completo. |
| **5 (Borda)** | RFE-16 e RFE-17 compartilhados. Sugestão: perfil de carga C0 a C5 e firmware de autoteste comuns para reaproveitar. Os TCRT5000 entram no passo 4 do TST-INI-14. Unificar perfil mais exigente. |
| **6 (Indicadores)** | Sinalização de falha do autoteste (TST-INI-19), medição do RFE-24 (TST-INI-23). |
| **7 (Protótipos)** | Não haverá protótipos de integração. O protótipo é o ESP32 por USB + 3 sensores, ligado conforme esquemático (seção 2.1). |
| **8 (Testes de Alimentação)** | Bateria e regulador testados pela Alimentação, sem dependência deste plano. |
| **10 (Testes de Motores)** | Níveis de carga C1 a C5 e firmware de motores. Rotor bloqueado (C3) roda depois da liberação de segurança. |
| **11 (Testes do inimigo)** | Execução deste plano, documentando em `registro-testes-inimigo.md`. |
| **14 (Circuito final)** | Insumos para o ponto de congelamento do design (seção 12.2). |
| **15 (Teste final)** | Reexecução de todos os testes (seção 7), tabela de regressão e aceite dos RFEs compartilhados (RFE-16). |
| **Estruturas** | Posição, altura, inclinação e janela dos sensores (TST-INI-15). Pedir do CAD altura do eixo óptico, inclinação e distância. Alvos representativos. |
| **Software** | Firmware de teste, filtros (N de M), parâmetros D_req, modo e timing budget. |

---

## 10. Rastreabilidade

| Requisito / item | Testes |
| :--- | :--- |
| **RFE-16 (O)** | TST-INI-16, 17 (base: 03, 11, 14). Executados no sistema completo (Issue 15) |
| **RFE-17 (D)** | TST-INI-18, 19 (base: 04, 05) |
| **RFE-18 (F)** | TST-INI-20, 21 (base: 06 a 11, 13) |
| **RFE-03** | Sem teste neste plano. Verificado por Alimentação/Motores |
| **RFE-12 / RFE-24** | TST-INI-23 (e 18, quanto a RFE-12) |
| **RFE-29** | TST-INI-17 |
| **RFE-34 / RFE-36** | TST-INI-22 |
| **Componente VL53L1X** | TST-INI-01 a 15 |
| **Regras, Tab. 4.3** | TST-INI-24 |
| **Regras, Tab. 5** | TST-INI-14 (módulo extra só como adversário de teste) |

Cobertura do checklist da issue: testes de comunicação, endereçamento, alcance, FoV, taxa, luz e superfícies (seção 4), template dos RFEs (seção 5), integridade de sinal (seção 6), protótipo × sistema completo (seção 7). O firmware de teste é desenvolvido com Software, e seus requisitos de log estão na seção 6.

---

## 11. Ordem de execução sugerida
1.  Registrar a pinagem do protótipo (seção 2.1) no cabeçalho dos logs. Os alertas da seção 2 não bloqueiam.
2.  Protótipo (Issue 11): testes de fumaça 01 a 05.
3.  Caracterização: 06 a 11 e 13, mais 14 (passos 1 a 3) e 15 (passo 1).
4.  Desejável no protótipo: 18 e 19.
5.  Se houver tempo: 20 a 22.
6.  Sistema completo (Issue 15): reexecução de todos os testes e, em especial, os que dependem de outras áreas: 16 e 17 (RFE-16 é O e é o mais crítico), 23 e 24, o passo 4 do 14 e o passo 2 do 15.

Resultados que alterem componente, protocolo ou algoritmo (modo de distância, filtro, endereçamento, sensor, posição) devem ser registrados como adequação de projeto para o relatório do PC2. Os logs e relatórios gerados são também as "evidências de testes dos sensores" exigidas pelas Regras (Tabela 4.3).

---

## 12. Documentação durante a execução e insumos para as Issues 14 e 15

### 12.1 Registro
Cada execução é registrada na ficha de `registro-testes-inimigo.md` (seção 2), e o consolidado "plano × resultado × regressão" fica na seção 3 do mesmo arquivo. O mapeamento dos itens exigidos na Issue 11 (distância real × leitura, erros do barramento, motores ligados × desligados, condições de luz) está na seção 4 do arquivo. Sem protótipo de integração, o item "leituras com motores ligados × desligados" da Issue 11 passa a ser documentado na Issue 15 (TST-INI-16), e vale ajustar o texto da Issue 11.

### 12.2 Ponto de congelamento do design (insumo da Issue 14)
Resultados que precisam estar disponíveis antes de fabricar a versão final:

| Resultado | Teste | Decisão de projeto que depende dele |
| :--- | :--- | :--- |
| **Endereçamento e comportamento do XSHUT** | 04, 05 | Fiação dos 3 XSHUT e dos pull-ups/pull-downs no PCB |
| **Pull-ups do I2C** | 03 | Conectores, roteamento e valor dos pull-ups. O comprimento máximo é validado depois (TST-INI-17) |
| **FoV e cobertura conjunta** | 09, 10 | Ângulos e posição dos sensores no chassi |
| **Altura, janela e oclusão** | 15 | Altura do eixo óptico, janela e ângulos finais |

Só podem ser medidos no sistema completo, depois do congelamento: 16, 17, 23 e 24 (com motores). Como não há protótipo de integração, o desenho final já deve prever desacoplamento local, separação entre cabos de potência e de sinal (RFE-29) e pontos de teste (RFE-33), com margem para retrabalho. Também podem chegar depois: 13, 20, 21 e 22.

### 12.3 Requisitos de hardware do subsistema para o circuito final
*   Conector polarizado por sensor (RFE-31) com VIN, GND, SDA, SCL, XSHUT e, se usado, INT.
*   Pontos de teste para SDA, SCL e 3,3 V (RFE-33) e um GPIO extra acessível para debug e logs.
*   Cabeamento de sinal separado do de potência (RFE-29) e fixado ao chassi (RFE-30).

---

## Histórico de Versões

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 02/10/2026 | Primeira versão do plano de testes do sensoriamento do inimigo | João Artur Leles Ferreira Pinheiro |
| 1.1 | 06/10/2026 | Feedback aplicado: sem protótipos de integração, removidos testes de temperatura e ajustada pinagem. | João Artur Leles Ferreira Pinheiro |
| 1.2 | 16/10/2026 | TST-INI-12 dispensado, antigo TST-INI-18 (recuperação) removido, menções a osciloscópio substituídas e numeração das tabelas/rastreabilidade ajustada. | João Artur Leles Ferreira Pinheiro |