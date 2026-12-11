# Plano de Testes — Sensoriamento de Borda

**Ponto de Controle:** PC2
**Área:** Eletrônica/Energia
**Issue:** ELE-05. Execução no protótipo: ELE-12. Reexecução no circuito final: ELE-15
**Responsável:** Raphaela Guimarães de Araújo dos Santos
**Componentes:** 4× módulo sensor de linha TCRT5000 com comparador LM393 (FL, FR, BL, BR)
**RFEs cobertos:** RFE-13 a RFE-17 (RFE-16 e RFE-17 compartilhados com Detecção do Inimigo)
**Arquivos relacionados:** `registro-testes-borda.md`

---

## Introdução

Este documento define o plano de validação do sensoriamento de borda, subsistema crítico do robô, uma vez que a saída da tábua implica derrota imediata. A estrutura segue a dos planos de testes de Motores e Drivers e do Sensoriamento do Inimigo.

| Código | Requisito | Prioridade | Verificação |
|---|---|---|---|
| RFE-13 | Detectar a faixa branca perimetral em todas as direções principais de deslocamento, incluindo avanço e ré | O | T |
| RFE-14 | Identificar a região do chassi que detectou a borda, para permitir manobra evasiva direcionada | O | T |
| RFE-15 | Permitir o ajuste do limiar de detecção no local da competição, sem recompilação ou regravação de firmware | O | D |
| RFE-16 | Manter a integridade de sinal dos canais de sensor com os motores em máxima carga, sem transições espúrias | O | T |
| RFE-17 | Realizar autoteste dos sensores na inicialização, antes de habilitar o estado armado | D | T |

---

## Metodologia

A **Parte A** caracteriza o módulo TCRT5000 quanto a contraste, estabilidade e comportamento elétrico, conforme as premissas da [Especificação do Sensor de Borda](../../PontoDeControle_01/Eletronica-Energia/sensor-borda-especificacao.md). A **Parte B** verifica o atendimento a cada RFE com critério de aceitação objetivo. Os valores obtidos na Parte A alimentam a Parte B.

### Hardware de referência

Protótipo U10, registrado na página Protótipos e Esquemático: ESP32 DevKitC (ESP32-WROOM-32D), alimentada por USB e dedicada aos sensores de borda, aos LEDs e ao botão.

| Sensor | Posição | DO | AO |
|---|---|---|---|
| FL | Frente-esquerda | GPIO32 | GPIO35 (ADC1) |
| FR | Frente-direita | GPIO23 | GPIO34 (ADC1) |
| BL | Trás-esquerda | GPIO26 | GPIO14 (ADC2) |
| BR | Trás-direita | GPIO4 | GPIO27 (ADC2) |

Os módulos são alimentados em 3,3 V, sem pull-up externo e sem capacitor de desacoplamento. Na especificação, FL, FR, BR e BL correspondem a S1, S2, S3 e S4. A pinagem efetiva deve constar no cabeçalho de cada log, pois a do circuito final será definida na ELE-14.

### Superfícies e gabaritos

Os ensaios de refletância exigem a arena real ou amostra pintada com a mesma tinta e o mesmo acabamento. Papel, cartolina e fita isolante não são representativos.

| Item | Descrição | Uso |
|---|---|---|
| S1 | Placas de compensado de ≈ 150 × 150 mm, uma preta e uma branca | Parte A |
| S2 | Painel de compensado preto de no mínimo 1,2 × 0,6 m, com faixa branca de 200 mm em um dos lados maiores | TST-BOR-07, 08, 10 e 12 |
| S3 | Cartões branco e preto foscos de ≈ 50 × 50 mm | TST-BOR-09, 13 e 14 (lógica e cabeamento) |
| G1 | Placa de 200 × 200 mm com os 4 módulos nos cantos, a 15 mm das bordas, e pés deslizantes que posicionam a face dos sensores a 4 mm da superfície | Etapa de protótipo dos TST-BOR-07 e 10 |

### Instrumentos e segunda via

| Grandeza | Via 1 | Via 2 |
|---|---|---|
| Tensão em AO | Multímetro | ADC do U10, média de 200 amostras, calibrado contra o multímetro |
| Transições em DO | Osciloscópio | Contagem por interrupção no firmware |
| Penetração na faixa | Vídeo a 240 quadros/s com régua ao lado da trajetória | Vídeo a 30 quadros/s, com a resolução registrada |
| Altura do sensor | Paquímetro | Calços de 1 mm |
| Luz ambiente | Luxímetro | Aplicativo de celular |

### Segurança do ensaio

Os ensaios com motores em carga (TST-BOR-12) seguem as regras do plano de Motores e Drivers: bloqueio de no máximo 3 s, resfriamento mínimo de 60 s, até 5 repetições, fusível de 20 A e chave geral acessível. Nas passagens com o robô (TST-BOR-07 e 08), um operador permanece fora da faixa para contê-lo.

---

## Desenvolvimento

### 1. Parte A: testes de componente

Os 6 módulos adquiridos (4 em uso e 2 reservas) são identificados de M1 a M6.

| ID do teste | Tipo | Item validado | Método | Procedimento | Critério de aceitação | Instrumentos / materiais | Evidência a registrar | Pré-requisitos |
|---|---|---|---|---|---|---|---|---|
| TST-BOR-01 | Componente | Variante, polaridade de DO e consumo | T / I | Conferência de pinos e trimpot; medição dos resistores, da corrente em 3,3 V e do nível de DO sobre preto e branco. Ver P-01 | Mesma polaridade e mesmos resistores nos 6 módulos. Corrente ≤ 37 mA por módulo. DO em nível lógico válido | Multímetro, fonte de 3,3 V, S1 | Tabela por módulo | ELE-07 |
| TST-BOR-02 | Componente | Contraste × altura | T | Leitura de AO sobre preto e branco entre 2 e 8 mm. Ver P-02 | Contraste ≥ 1,0 V entre 3 e 5 mm | Multímetro ou ADC do U10, paquímetro, calços, S1 | Tabela e gráfico por módulo | TST-BOR-01 |
| TST-BOR-03 | Componente | Uniformidade entre módulos | A | Comparação dos resultados do TST-BOR-02 a 4 mm. Ver P-03 | Dispersão de V(preto) < 25 % do contraste médio | Dados do TST-BOR-02 | Tabela comparativa e módulos selecionados | TST-BOR-02 |
| TST-BOR-04 | Componente | Comutação de DO na transição | T | 10 travessias lentas e 10 rápidas da linha preto/branco, com contagem de transições. Ver P-04 | Transições por travessia registradas e tempo de bloqueio da interrupção definido | U10 (`contar`), S1 | Log CSV | TST-BOR-01, P-11 |
| TST-BOR-05 | Componente | Luz ambiente | T | Leitura de AO e DO a 4 mm em 4 condições de iluminação, com e sem saia opaca. Ver P-05 | Variação de V(preto) < 30 % do contraste; DO estável | Multímetro ou ADC do U10, lâmpada halógena, luxímetro, S1 | Tabela condição × leitura | TST-BOR-02 |
| TST-BOR-06 | Componente | Leitura com fio desconectado | T | Desconexão de DO, VCC e GND, uma por vez, para cada configuração de pull interno. Ver P-06 | Toda desconexão lida como "branco"; nível alto ≥ 2,5 V com o sensor conectado | U10 (`pull`), multímetro, S1 | Tabela fio × pull × leitura | TST-BOR-01 |

### 2. Parte B: testes de requisito

| ID do teste | Tipo | Item validado | Método | Procedimento | Critério de aceitação | Instrumentos / materiais | Evidência a registrar | Pré-requisitos |
|---|---|---|---|---|---|---|---|---|
| TST-BOR-07 | Requisito | RFE-13, detecção em avanço e ré | T | Protótipo: 50 passagens do G1. Circuito final: 68 passagens do robô, com parada na primeira detecção. Ver P-07 | 100 % de detecção. No circuito final, penetração ≤ 92 mm (metade dos 185 mm disponíveis) | G1 e U10; robô montado; S2, câmera, régua, gabarito de ângulo | Vídeos, log CSV, tabela de passagens | Parte A, TST-BOR-11. Etapa final: ELE-10 |
| TST-BOR-08 | Requisito | RFE-13, com a manobra de fuga | T | Passagens a 100 % com a `ManobraFuga`. Ver P-08 | Retorno à área preta em 100 % das passagens, sem que o robô deixe a tábua | Igual à etapa final do TST-BOR-07 | Vídeos e log | TST-BOR-07, `ManobraFuga` implementada |
| TST-BOR-09 | Requisito | RFE-14, 16 combinações | T | Sensores cobertos com cartões brancos em todas as combinações. Ver P-09 | 16/16 com o `LadoBorda` esperado | U10 (`monitor`), S3 | Tabela e vídeo | TST-BOR-01 |
| TST-BOR-10 | Requisito | RFE-14, identificação em movimento | T | Sequência de sensores nas passagens do TST-BOR-07. Ver P-10 | Primeiro sensor correto em 100 % das passagens | Igual ao TST-BOR-07 | Log CSV | TST-BOR-09 |
| TST-BOR-11 | Requisito | RFE-15, ajuste do limiar em campo | D | Calibração dos 4 trimpots e demonstração de recalibração. Ver P-11 | 4 sensores recalibrados em até 5 min, sem computador, com o mesmo firmware antes e depois | Chave de fenda, multímetro, S2 | Vídeo, versão do firmware, tempo | TST-BOR-02 |
| TST-BOR-12 | Requisito | RFE-16, motores em carga | T | Contagem de transições nos níveis C0 a C5. Ver P-12 | Zero transições espúrias | Sistema completo, LiPo, osciloscópio ou firmware, S2 | Contagem por nível, capturas | Circuito final, ELE-10, TST-INI-16 |
| TST-BOR-13 | Requisito | RFE-17, autoteste saudável | T | Autoteste em 10 inicializações. Ver P-13 | 10/10 aprovados, em até 1 min, sem comando aos motores | U10 (`autoteste`), S2 ou S3 | Log | TST-BOR-06 |
| TST-BOR-14 | Requisito | RFE-17, falhas injetadas | T | Injeção de 8 tipos de falha. Ver P-14 | 100 % detectadas, com o sensor identificado e o estado armado bloqueado | Igual ao TST-BOR-13 | Tabela falha × resultado | TST-BOR-13 |

### 3. Procedimentos detalhados

**P-01, recebimento.** Com o módulo desenergizado, medir o resistor de pull-up da saída e o resistor série do emissor. Em 3,3 V, medir a corrente e o nível de DO sobre preto e sobre branco. A polaridade usual é DO em nível baixo sobre branco; o valor confirmado define a lógica do firmware e o P-06.

**P-02, contraste × altura.** Ajustar a altura com calços para 2, 3, 4, 5, 6 e 8 mm, com conferência por paquímetro, e ler AO sobre as placas preta e branca: 3 leituras por ponto (via 1) ou média de 200 amostras (via 2). Em caso de reprovação, repetir com alimentação de 5 V e pull-up refeito para 3,3 V (solução B da especificação). Persistindo a reprovação, aplica-se a contingência prevista na especificação.

**P-03, uniformidade.** Os 4 módulos de menor dispersão são destinados ao robô; os demais permanecem como reserva calibrada.

**P-04, comutação.** O LM393 do módulo não possui histerese, e a saída pode oscilar na transição, gerando múltiplas interrupções. Com o trimpot calibrado, realizar 10 travessias a ≈ 1 cm/s e 10 em velocidade de robô, contando as transições. Com osciloscópio, medir também a duração da oscilação. O tempo de bloqueio da interrupção, durante o qual novas bordas do mesmo canal são ignoradas, é definido a partir desse valor, com margem.

**P-05, luz ambiente.** Sensor a 4 mm, sobre preto e sobre branco, com e sem saia opaca, nas condições:

| Condição | Montagem |
|---|---|
| L1 | Ambiente escurecido |
| L2 | Iluminação do laboratório |
| L3 | Lâmpada halógena ou incandescente a 30 cm, com incidência lateral |
| L4 | Luz solar direta, quando possível |

A condição L3 exige fonte com emissão infravermelha; LED branco não representa o pior caso. Se a aprovação depender da saia opaca, ela passa a ser requisito do suporte, a definir com Estruturas.

**P-06, fio desconectado.** Com o sensor sobre preto, desconectar DO, VCC e GND, um por vez, para cada configuração de pull (nenhum, pull-up, pull-down). Adota-se a configuração em que toda desconexão é lida como "branco", estado detectado pelo autoteste e pelas regras de fuga repetida da [Estratégia de Combate v1](../Software/estrategia-de-combate-v1.md). Um sensor travado em "preto", ao contrário, não é detectável em combate. Confirmada a polaridade do P-01, a hipótese é o pull-down interno (≈ 45 kΩ), que forma divisor com o pull-up do módulo; o nível alto de DO deve permanecer acima de 2,5 V. O resultado encerra a pendência P1 da Estratégia de Combate v1.

**P-07, passagens pela faixa.**

*Protótipo (ELE-12).* O G1 é ligado ao U10 por cabos de ≈ 50 cm, com o firmware em `monitor`, e deslocado manualmente do preto para a faixa, guiado pelo gabarito de ângulo. São realizadas 5 passagens em avanço e 5 em ré para cada ângulo da tabela (50 no total), todas filmadas. Esta etapa avalia detecção e identificação do canto; a distância de parada é avaliada apenas no circuito final.

*Circuito final (ELE-15).* Painel S2 com no mínimo 1,0 m de preto antes da faixa, régua ao lado da trajetória e filmagem superior em câmera lenta. A altura real de cada sensor é registrada antes do ensaio. No modo `borda`, o robô avança em linha reta, aplica freio ativo na primeira detecção e registra instante e sensor.

| Sentido | PWM | Ângulos em relação à borda | Repetições |
|---|---|---|---|
| Avanço | 100 % (≈ 0,35 m/s) | 90°, 45° e 15°, pela esquerda e pela direita | 5 por ângulo |
| Ré | 100 % | Os mesmos 5 ângulos | 5 por ângulo |
| Avanço e ré | 25 %, 50 % e 75 % | 90° | 3 por velocidade |

Em cada passagem, mede-se no vídeo a penetração, isto é, a distância entre a linha preto/branco e a posição final do sensor que detectou. O valor previsto a 0,35 m/s é inferior a 20 mm; valores próximos de 92 mm indicam problema de latência ou de frenagem.

**P-08, manobra de fuga.** Repetir as 50 passagens a 100 % com a `ManobraFuga` da Estratégia de Combate v1 no lugar da parada simples. Em todas as passagens, o `LadoBorda` deve retornar a `NENHUM` sem que nenhuma parte do robô deixe a tábua.

**P-09, 16 combinações.** Com o G1 ou o robô sobre preto, cobrir os sensores com cartões brancos em cada combinação e conferir o `LadoBorda`:

| Sensores sobre branco | `LadoBorda` esperado |
|---|---|
| nenhum | `NENHUM` |
| FL / FR / BL / BR | `FRENTE_ESQ` / `FRENTE_DIR` / `TRAS_ESQ` / `TRAS_DIR` |
| FL + FR / BL + BR | `FRENTE` / `TRAS` |
| FL + BL / FR + BR | `ESQUERDA` / `DIREITA` |
| FL + BR / FR + BL | `INCONSISTENTE` |
| FL + FR + BL / FL + FR + BR | `FRENTE_ESQ` / `FRENTE_DIR` |
| FL + BL + BR / FR + BL + BR | `TRAS_ESQ` / `TRAS_DIR` |
| todos | `INCONSISTENTE` |

A tabela segue o mapeamento da BOR-1; havendo divergência no código, prevalece a BOR-1. O ensaio identifica, em especial, cabos trocados entre cantos. Executado no protótipo, serve também como demonstração isolada do subsistema (RFE-36).

**P-10, identificação em movimento.** O primeiro sensor aceso deve ser o do canto que entra primeiro na faixa: FL ou FR em avanço a 90°, BL ou BR em ré a 90°, e o sensor do lado da aproximação nos ângulos de 45° e 15°. No circuito final, registra-se também o intervalo entre os dois sensores frontais nas passagens a 90°. Com 2° de desalinhamento e 170 mm entre sensores, esse intervalo é de ≈ 17 ms a 0,35 m/s, período em que o `LadoBorda` indica canto, e não frente. A distribuição medida é repassada ao Software para a definição de uma eventual janela de decisão.

**P-11, calibração em campo.** O limiar corresponde à tensão de referência do LM393, ajustada pelo trimpot de cada módulo. Com a leitura pela saída digital, o ajuste independe do firmware.

Calibração:

1. Sensores sobre preto, motores desabilitados.
2. Medir V(preto) em AO e, com o sensor sobre a faixa, V(branco).
3. Ajustar o trimpot até a tensão no pino central atingir [V(preto) + V(branco)] / 2.
4. Conferir o LED do módulo: apagado sobre preto, aceso sobre branco.
5. Marcar a posição do trimpot e executar o autoteste (P-13).

Na ausência de multímetro, o trimpot é ajustado no ponto médio entre as posições de comutação observadas pelo LED do módulo sobre preto e sobre branco.

Demonstração: exibir a versão e o hash do firmware; desajustar um trimpot até a leitura "branco" sobre preto; constatar a reprovação no autoteste; recalibrar, cronometrando; exibir o autoteste aprovado com a mesma versão e o mesmo hash. No robô montado, o critério exige furos de acesso aos trimpots (Estruturas) e conector de teste com os quatro AO e o GND, que também atende ao RFE-33.

**P-12, motores em carga.** Executado no sistema completo, na mesma sessão do TST-INI-16, com os níveis de carga do plano do inimigo e os limites de rotor bloqueado do plano de motores:

| Nível | Condição | Duração |
|---|---|---|
| C0 | Motores parados, drivers desabilitados (referência) | 5 min |
| C1 | Drivers habilitados, PWM = 0 (freio) | 5 min |
| C2 | Rodas no ar, PWM de 10 % a 100 % em degraus de 10 % | 5 min |
| C3 | Rotor bloqueado nos dois motores, a 100 % | 5 pulsos de 3 s, com 60 s de resfriamento |
| C4 | Inversões de 100 % avante para 100 % ré a cada 500 ms, com freio ativo | 5 min |
| C5 | C3 e C4 alternados, com LEDs ativos | 5 pulsos de C3 intercalados com 60 s de C4 |

Nos níveis com rodas no ar, o robô é apoiado pelo chassi, com uma placa S2 a 4 mm dos sensores. Todos os níveis são executados com os sensores sobre preto, e C2 e C4 são repetidos sobre branco. O firmware opera em `contar`, e o notebook deve estar alimentado por bateria, para evitar laço de terra pelo USB. Com osciloscópio, CH1 monitora DO de um sensor frontal e CH2, o 3,3 V dos módulos.

Em caso de reprovação, aplica-se uma mitigação por vez, repetindo o nível reprovado: capacitor de 100 nF junto a cada módulo; filtro RC em DO (por exemplo, 1 kΩ e 1 nF, com atraso de ≈ 1 µs); confirmação por firmware dentro do limite de 2 ms de latência, registrada como adequação de projeto. O resultado também constitui evidência da parte de canais de sensor do TSTMOT-15 (RFE-11).

**P-13, autoteste.** Rotina executada em `INICIALIZACAO`, conforme a Estratégia de Combate v1:

1. Com os sensores sobre preto, os 4 devem ler "preto". A etapa detecta sensor travado em "branco" e, com a configuração do P-06, sensor desconectado.
2. O operador passa um cartão branco sob cada sensor, na ordem FL, FR, BR, BL. Cada sensor deve ler "branco" com os demais em "preto". A etapa detecta sensor travado em "preto" e cabos trocados.
3. Etapa não cumprida em 10 s por sensor leva a `FALHA`, e o robô não é armado.

O LED do módulo indica a leitura ao operador, e os LEDs de estado seguem a sinalização definida no [plano de Indicadores](plano-testes-indicadores.md). Nenhum comando é enviado aos motores durante a rotina (RFE-12).

**P-14, falhas injetadas.**

| # | Falha | Resultado esperado |
|---|---|---|
| 1 | DO desconectado | `FALHA` na etapa 1, com o sensor identificado |
| 2 | VCC desconectado | `FALHA`, com o sensor identificado |
| 3 | GND desconectado | `FALHA`, com o sensor identificado |
| 4 | Trimpot com leitura "branco" sobre preto | `FALHA` na etapa 1 |
| 5 | Trimpot sem leitura "branco" | `FALHA` na etapa 2 |
| 6 | Cabos de FL e FR trocados | `FALHA` na etapa 2 |
| 7 | Cabos de BL e BR trocados | `FALHA` na etapa 2 |
| 8 | Cartão fora da ordem | `FALHA` na etapa 2 |

O autoteste dos VL53L1X integra a mesma rotina (TST-INI-19 e 20). Como o autoteste ocorre apenas na inicialização, uma falha em "preto" durante o combate não é detectável, o que justifica sua execução antes de cada luta.

### 4. Protótipo e circuito final

| Teste | Protótipo U10 (ELE-12) | Circuito final (ELE-15) |
|---|:-:|:-:|
| TST-BOR-01 a 03 | Sim | Repetir o TST-BOR-02 se a altura real sair de 4 ± 1 mm |
| TST-BOR-04 a 06 | Sim | Reexecutar; o TST-BOR-05 na arena |
| TST-BOR-07 e 10 | Sim, com o G1 | Obrigatório, com o robô |
| TST-BOR-08 e 12 | Não | Obrigatório |
| TST-BOR-09, 13 e 14 | Sim | Reexecutar |
| TST-BOR-11 | Sim, procedimento e demonstração | Obrigatório, com acesso aos trimpots no robô montado |

O TST-BOR-12 depende do cabeamento, do roteamento e da distância aos drivers do circuito final, e não tem validade em protótipo isolado. Para o PC2, são demonstráveis no protótipo a Parte A e os TST-BOR-07, 09, 10, 11, 13 e 14.

### 5. Firmware de bancada

O firmware de bancada do U10 atende também ao [plano de Indicadores](plano-testes-indicadores.md), e os comandos de motor são os do plano de Motores e Drivers. Comandos específicos da borda, a desenvolver com o Software:

| Comando | Função | Usado em |
|---|---|---|
| `versao` | Exibe versão e hash do firmware, também impressos na inicialização | TST-BOR-11 |
| `lerao <s>` | Exibe média e desvio de 200 amostras de AO por sensor, a cada `<s>` segundos | TST-BOR-02, 03 e 05 |
| `monitor` | Registra cada mudança nos sensores, com instante, níveis e `LadoBorda` | TST-BOR-07, 09 e 10 |
| `contar <s>` | Conta as transições de cada canal por interrupção durante `<s>` segundos | TST-BOR-04 e 12 |
| `pull <nenhum\|cima\|baixo>` | Configura o pull interno dos GPIOs de DO | TST-BOR-06 |
| `borda <frente\|re> <pwm>` | Avança até a primeira detecção, aplica freio ativo e registra instante e sensores | TST-BOR-07 e 10 |
| `autoteste` | Executa a rotina do P-13 | TST-BOR-11, 13 e 14 |

Nos logs, 1 representa "branco" e 0, "preto", com a polaridade do módulo já corrigida. O cabo USB é utilizado apenas nos ensaios (RFE-35).

### 6. Registro

Cada execução é registrada em `registro-testes-borda.md` durante o ensaio, com identificação, circuito, pinagem, versão do firmware, condições, via de instrumento, dados brutos, resultado, não conformidades e eventuais adequações de projeto.

### 7. Insumos para o circuito final (ELE-14)

| Resultado | Teste | Decisão de projeto |
|---|---|---|
| Polaridade de DO | TST-BOR-01 | Lógica de leitura no firmware |
| Contraste em 3,3 V | TST-BOR-02 | Alimentação dos módulos em 3,3 V (solução A) ou 5 V (solução B) |
| Saída digital ou analógica | TST-BOR-02 a 05 | Manutenção da saída digital, se aprovados |
| Saia opaca | TST-BOR-05 | Projeto do suporte, com Estruturas |
| Configuração de pull | TST-BOR-06 | Resistor na placa ou configuração de firmware |
| Acesso aos trimpots e aos AO | TST-BOR-11 | Furos na carcaça e conector de teste |

Como o TST-BOR-12 só ocorre após a montagem final, recomenda-se prever na placa as posições do capacitor de 100 nF e do filtro RC em DO, para montagem posterior se necessário.

### 8. Rastreabilidade

| RFE | Testes | Base na Parte A |
|---|---|---|
| RFE-13 | TST-BOR-07, 08 | TST-BOR-02, 03 e 05 |
| RFE-14 | TST-BOR-09, 10 | TST-BOR-01 |
| RFE-15 | TST-BOR-11 | TST-BOR-02 |
| RFE-16 | TST-BOR-12, com TST-INI-16 | TST-BOR-04 |
| RFE-17 | TST-BOR-13, 14, com TST-INI-19 e 20 | TST-BOR-06 |
| RFE-36 (complementar) | TST-BOR-09 no protótipo | — |

### 9. Pontos a confirmar

| # | Ponto | Impacto | Responsáveis |
|---|---|---|---|
| 1 | Arquitetura com duas placas ESP32: se o U10 não comandar os motores, a comunicação entre placas integra a latência entre detecção e frenagem | Orçamento de latência de 10 ms e TST-BOR-07 | Rodrigo, Software |
| 2 | AO de BL e BR em pinos do ADC2, inoperante com Wi-Fi ativo | Via 2 dos TST-BOR-02, 03 e 05 | Software |
| 3 | Intervalo do rotor bloqueado: 10 s no plano do inimigo e 60 s no de motores; este plano adota 60 s | TST-BOR-12 e TST-INI-16 | João, Ana |
| 4 | Tinta e acabamento da arena | Superfícies S1 e S2 | Professor |
| 5 | Altura real dos sensores no chassi, considerando a folga de 2 mm do assoalho | TST-BOR-02 e 07 | Estruturas |

---

## Referências

GRUPO 03. **Especificação do Sensor de Borda.** Brasília, 2026.

GRUPO 03. **Requisitos Funcionais de Eletrônica**, versão 1.2. Brasília, 2026.

GRUPO 03. **Protótipos e Esquemático.** Brasília, 2026.

GRUPO 03. **Estratégia de Combate v1.** Brasília, 2026.

GRUPO 03. **Plano de Testes de Motores e Drivers.** Brasília, 2026.

GRUPO 03. **Plano de Testes — Sensoriamento do Inimigo.** Brasília, 2026.

GRUPO 03. **Plano de Testes — Indicadores e Interação com o Usuário.** Brasília, 2026.

VISHAY SEMICONDUCTORS. **TCRT5000 Reflective Optical Sensor with Transistor Output: datasheet.**

TEXAS INSTRUMENTS. **LM393 Dual Differential Comparator: datasheet.**

ESPRESSIF SYSTEMS. **ESP32 Technical Reference Manual.** Xangai: Espressif Systems, 2023.

---

## Histórico de Versões

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 09/10/2026 | Elaboração do plano de testes do sensoriamento de borda, partes A e B | Raphaela Guimarães de Araújo dos Santos |