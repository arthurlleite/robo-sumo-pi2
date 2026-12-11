# Plano de Testes — Indicadores e Interação com o Usuário

**Ponto de Controle:** PC2
**Área:** Eletrônica/Energia
**Issue:** ELE-06. Execução no protótipo: ELE-13. Reexecução no circuito final: ELE-15
**Responsável:** Raphaela Guimarães de Araújo dos Santos
**Componentes:** botão de ativação R13-507, 2× LED de estado de 12 V acionados por 2N2222A, DIP switch de estratégia
**RFEs cobertos:** RFE-22 a RFE-26 (RFE-24 em conjunto com Processamento). Interface: RFE-12
**Arquivos relacionados:** `registro-testes-indicadores.md`

---

## Introdução

Este documento define o plano de validação da interface de ativação e de sinalização do robô. O ponto central é a temporização de partida: após o acionamento do botão, o robô deve permanecer imóvel por 5 ± 0,2 s. Como essa tolerância é da mesma ordem do tempo de reação humana, a medição deve ser instrumentada, não se admitindo cronometragem manual. A estrutura segue a dos planos de testes de Motores e Drivers, do Sensoriamento do Inimigo e do [Sensoriamento de Borda](plano-testes-sensor-borda.md).

| Código | Requisito | Prioridade | Verificação |
|---|---|---|---|
| RFE-22 | Possuir um único botão de ativação, acessível externamente e protegido contra acionamento acidental durante o combate | O | I / D |
| RFE-23 | Tratar o repique do sinal do botão, por hardware, por firmware ou por ambos | O | T |
| RFE-24 | Permanecer imóvel por 5 ± 0,2 s, medidos entre o acionamento do botão e o primeiro comando não nulo aos motores | O | T |
| RFE-25 | Manter o LED vermelho aceso durante toda a janela de espera de 5 s | O | D |
| RFE-26 | Manter o LED verde aceso a partir do início do combate | O | D |
| RFE-12 (interface) | Após chave geral, reinicialização ou queda de energia, não se mover sem novo acionamento manual | O | D |

O RFE-24 é verificado em conjunto com Processamento, responsável pela contagem de tempo no firmware. O RFE-12 é tratado como interface, restrito ao botão e aos LEDs.

---

## Metodologia

A **Parte A** caracteriza o botão, o circuito de LED com 2N2222A e o DIP switch, e valida o instrumento de medição de tempo. A **Parte B** verifica o atendimento a cada RFE com critério de aceitação objetivo. A janela de debounce do RFE-23, por exemplo, é definida a partir do repique medido no TST-INT-03.

### Hardware de referência

Protótipo U10, registrado na página Protótipos e Esquemático, o mesmo que atende os sensores de borda (ESP32-WROOM-32D).

| Sinal | GPIO | Ligação no protótipo |
|---|---|---|
| PBT (botão) | GPIO18 | Botão entre +3,3 V e o GPIO; nível alto com o botão pressionado |
| RLED | GPIO25 | Base do Q4 (2N2222A) por 1 kΩ, com 10 kΩ entre base e GND; LED vermelho em +5 V com 330 Ω |
| GLED | GPIO33 | Base do Q3 (2N2222A) por 1 kΩ, com 10 kΩ entre base e GND; LED verde em +5 V com 220 Ω |
| DIP switch | A definir | Ausente no diagrama de protótipos |

O R13-507 é um botão pulsante de 16 mm, sem trava e normalmente aberto. No circuito final, os LEDs são de 12 V com resistor interno, alimentados pelo barramento da bateria no mesmo arranjo com 2N2222A. Por isso, os ensaios de corrente e de visibilidade também utilizam os LEDs definitivos, em bancada.

### Medição de tempo

- **Início:** primeira borda de subida do sinal do botão, correspondente ao fechamento elétrico do contato.
- **Fim:** primeiro comando não nulo aos motores. No circuito final, primeira borda em qualquer das quatro entradas de PWM dos drivers. No protótipo, sem motores no U10, subida de um pino de marcação (DBG) acionado pelo firmware no instante do primeiro comando.

| Grandeza | Via 1 | Via 2 |
|---|---|---|
| Tempo de partida | Osciloscópio, 1 s/div, disparo único no botão | Medidor com segunda ESP32 |
| Repique do botão | Osciloscópio, 2 ms/div, disparo único | Medidor com segunda ESP32 |
| Corrente do LED | Multímetro em série | Tensão no resistor dividida pela resistência (protótipo) |
| Vbe e Vce | Multímetro | — |
| Visibilidade | Observadores e vídeo | Vídeo |
| Luz ambiente | Luxímetro | Aplicativo de celular |

O medidor da via 2 é uma segunda ESP32 com entradas por interrupção e registro de tempo em µs. Sua incerteza, de ≈ 0,05 ms em 5 s para um cristal de ± 10 ppm, é muito inferior à tolerância; por depender de firmware próprio, porém, o medidor é validado contra o osciloscópio antes das séries (TST-INT-01). O vídeo a 240 quadros/s é empregado apenas como evidência visual, pois o instante do toque não coincide com o fechamento elétrico do contato.

| Canal | Sinal | Ponto de ligação | Registro |
|---|---|---|---|
| M1 | Botão | GPIO18 do U10 | Todas as bordas nos primeiros 50 ms e o instante da primeira |
| M2 | LED vermelho | GPIO25 do U10 | Acionamentos e desligamentos |
| M3 | LED verde | GPIO33 do U10 | Acionamentos e desligamentos |
| M4 a M7 | Comando dos motores | DBG (protótipo) ou as 4 entradas de PWM (final) | Primeira borda de cada canal, com desarme posterior do canal |

As ligações exigem GND comum e apenas sinais de 3,3 V. O coletor do 2N2222A não deve ser ligado ao medidor, pois atinge até 12,6 V com o LED apagado; o estado do LED é lido no GPIO de comando.

### Sinalização de estados (proposta)

Os planos de borda e do inimigo atribuem a esta issue a sinalização de autoteste e de falha. A proposta reserva o vermelho fixo a `ATRASO_PARTIDA` e o verde fixo ao combate, conforme as regras, e utiliza piscadas nos demais estados, com pisca rápido indicando falha.

| Estado | LED vermelho | LED verde |
|---|---|---|
| `INICIALIZACAO` | Pisca a 1 Hz, em fase com o verde | Pisca a 1 Hz, em fase com o vermelho |
| `FALHA` | Pisca a 5 Hz | Apagado |
| `ESPERA` | Pisca a 1 Hz | Apagado |
| `ATRASO_PARTIDA` | **Aceso fixo** | Apagado |
| Combate (`BUSCA`, `ATAQUE`, `FUGA_BORDA`) | Apagado | **Aceso fixo** |
| `PARADA_SEGURA` | Apagado | Pisca a 5 Hz |

Na [Máquina de Estados](../../PontoDeControle_01/Software/diagrama-maquina-de-estados.md) do PC1, o vermelho permanece fixo em `ESPERA` e em `ATRASO_PARTIDA`, de modo que o acionamento do botão não produz mudança visível. Com `ESPERA` piscando, a passagem para vermelho fixo confirma o registro do acionamento. A proposta depende de validação com o Software.

### Segurança do ensaio

Os LEDs de 12 V são ensaiados com fonte de bancada limitada a 100 mA. Nos ensaios do circuito final com motores (TST-INT-13 e 16), aplicam-se as regras do plano de Motores e Drivers: rodas no ar ou área livre, fusível instalado e chave geral acessível.

---

## Desenvolvimento

### 1. Parte A: testes de componente

| ID do teste | Tipo | Item validado | Método | Procedimento | Critério de aceitação | Instrumentos / materiais | Evidência a registrar | Pré-requisitos |
|---|---|---|---|---|---|---|---|---|
| TST-INT-01 | Instrumento | Medidor de tempo | T | Medição simultânea de 10 partidas pelo medidor e pelo osciloscópio. Ver P-01 | Diferença ≤ 1 ms em 10/10, ou ≤ 10 ms contra vídeo a 240 quadros/s em 5/5 | Osciloscópio, medidor, U10 (`partida`) | Tabela comparativa | Firmware do medidor |
| TST-INT-02 | Componente | Botão: contato | T | Resistência solto e pressionado em 20 acionamentos. Ver P-02 | Aberto solto; < 1 Ω pressionado; retorno da tecla em 20/20 | Multímetro | Tabela | ELE-07 |
| TST-INT-03 | Componente | Botão: repique | T | Captura de 50 fechamentos e 50 aberturas. Ver P-03 | Repique máximo registrado e janela de debounce definida | Osciloscópio ou medidor | Capturas, média e máximo | TST-INT-01, 02 |
| TST-INT-04 | Componente | Botão: repouso e energização | T | Ciclos de energia, resets, repouso e energização com o botão pressionado. Ver P-04 | Zero acionamentos falsos; partida apenas após soltura e novo acionamento | U10 (`botao`), medidor | Log | TST-INT-02 |
| TST-INT-05 | Componente | LED + 2N2222A: corrente e saturação | T | Medição de Vbe, Vce, Ib e Ic com os LEDs do protótipo e os definitivos. Ver P-05 | Vce ≤ 0,3 V; Ic/Ib ≤ 15; corrente dentro da especificação do LED; LED apagado em nível baixo | Multímetro, fonte ajustável | Tabela por LED e tensão | ELE-07 |
| TST-INT-06 | Componente | LEDs na energização | T | 20 ciclos de energia e 20 resets. Ver P-06 | Nenhum acendimento fora do padrão de `INICIALIZACAO` | Medidor, câmera | Log e vídeo | TST-INT-05 |
| TST-INT-07 | Componente | LEDs: visibilidade | T / D | Identificação do estado por 3 observadores a 3 m, nos 4 lados. Ver P-07 | 100 % de acerto em 10,5 V e 12,6 V; cor identificável em vídeo | LEDs de 12 V, fonte, luxímetro, câmera | Tabela de acertos, vídeo | TST-INT-05 |
| TST-INT-08 | Componente | DIP switch: leitura | T | Todas as combinações, 3 vezes cada, com 1.000 leituras consecutivas. Ver P-08 | 100 % de leituras corretas e estáveis | U10 (`dip`), multímetro | Tabela combinação × leitura | Pinagem do DIP |
| TST-INT-09 | Componente | DIP switch: momento da leitura | T | Mudança do DIP antes e depois do acionamento. Ver P-09 | Estratégia definida no acionamento; mudanças posteriores ignoradas em 15/15 | U10 (`partida`, `dip`) | Log | TST-INT-08 |

### 2. Parte B: testes de requisito

| ID do teste | Tipo | Item validado | Método | Procedimento | Critério de aceitação | Instrumentos / materiais | Evidência a registrar | Pré-requisitos |
|---|---|---|---|---|---|---|---|---|
| TST-INT-10 | Requisito | RFE-22, botão único e acessível | I / D | Inspeção e 30 acionamentos com o robô na posição de partida. Ver P-10 | Botão único; 30/30 sem ferramenta e sem deslocar o robô; EN e BOOT inacessíveis | Robô montado | Fotos e vídeo | Carcaça montada |
| TST-INT-11 | Requisito | RFE-22, acionamento acidental | D / T | Carga sobre o botão, toques fora de `ESPERA` e impactos. Ver P-11 | Zero acionamentos e eventos falsos; toques fora de `ESPERA` ignorados em 20/20 | Placa de MDF, peso de 5 kg, U10, robô montado | Log e vídeo | TST-INT-04 |
| TST-INT-12 | Requisito | RFE-23, tratamento de repique | T | Acionamentos reais, repique sintético e pulsos isolados. Ver P-12 | 100/100 sem duplicados ou perdas; 1 evento por rajada; zero eventos para pulsos curtos | U10 (`botao`), medidor como gerador | Log | TST-INT-03, 04 |
| TST-INT-13 | Requisito | RFE-24, temporização de 5 ± 0,2 s | T | 60 partidas em 4 condições de acionamento. Ver P-13 | 60/60 entre 4,8 e 5,2 s; série normal com \|média − 5\| + 3σ ≤ 0,2 s | Medidor ou osciloscópio, câmera | Série de medições e estatísticas | TST-INT-01, 12 |
| TST-INT-14 | Requisito | RFE-25, LED vermelho | D | Medição junto com o TST-INT-13. Ver P-14 | Vermelho fixo em até 100 ms após o acionamento, sem interrupção; apagamento em até 20 ms do primeiro comando | Medidor, câmera | Log e vídeo da transição | TST-INT-13 |
| TST-INT-15 | Requisito | RFE-26, LED verde | D | Medição junto com o TST-INT-13 e 5 min de combate simulado. Ver P-15 | Verde aceso em até 20 ms do primeiro comando, apagado na janela e contínuo no combate | Medidor, câmera | Log e vídeo | TST-INT-13 |
| TST-INT-16 | Requisito | RFE-12 (interface), reinicialização | T | Reset e corte de energia em 3 estados, 10 vezes cada. Ver P-16 | 30/30 em `ESPERA`, sem comando aos motores até novo acionamento | Medidor, U10 (`partida`) | Log | TST-INT-13 |
| TST-INT-17 | Requisito | Sinalização de autoteste e falha | D | Identificação dos padrões por 3 observadores. Ver P-17 | 100 % de acerto; nenhum padrão confundível com vermelho ou verde fixo | U10 (`sinal`) | Tabela de acertos | TST-INT-07 |

### 3. Procedimentos detalhados

**P-01, medidor.** Ligar os canais do medidor e o osciloscópio (CH1 no botão, CH2 no DBG), com GND comum. Executar 10 partidas e comparar os intervalos. Na ausência de osciloscópio, comparar 5 partidas com vídeo a 240 quadros/s e registrar a via utilizada.

**P-02, contato.** Com o botão desconectado do circuito, medir a resistência entre terminais em 20 acionamentos e verificar o retorno da tecla.

**P-03, repique.** Com o pull-down configurado (registrar se interno ou externo), capturar 50 fechamentos e 50 aberturas, variando a forma de acionamento. Registrar, por evento, o número de transições e a duração entre a primeira e a última borda. A janela de debounce deve ser de, no mínimo, o dobro do repique máximo; acima de 50 ms, avalia-se filtro RC no hardware.

**P-04, repouso e energização.** O botão liga o GPIO18 ao +3,3 V sem pull-down externo; sem pull-down configurado, a entrada flutua e pode ser interpretada como acionamento.

1. Executar 50 ciclos de energia e 50 resets sem tocar no botão.
2. Manter 10 min em `ESPERA`, manipulando os cabos.
3. Energizar 10 vezes com o botão pressionado: a contagem só pode iniciar após soltura e novo acionamento, o que confirma disparo por borda.
4. Se for utilizado o pull-down interno, repetir o passo 1 com pull-down externo de 10 kΩ.

**P-05, LED + 2N2222A.** Com o GPIO em nível alto, medir V(GPIO), V(base), Vbe, Vce e a corrente do LED, e calcular Ib = [V(GPIO) − V(base)] / 1 kΩ − V(base) / 10 kΩ. Com o GPIO em nível baixo, verificar a ausência de brilho residual. Medir os LEDs do protótipo (5 V) e os LEDs definitivos no mesmo arranjo, com a fonte em 10,5 V, 11,1 V e 12,6 V. Valores esperados: Ib ≈ 2,5 mA e, para LED de até 20 mA, Ic/Ib ≈ 8, com Vce ≈ 0,1 V.

**P-06, energização.** Com o medidor nos GPIOs dos LEDs, executar 20 ciclos de energia e 20 resets, com filmagem. O resistor de 10 kΩ entre base e GND mantém o transistor em corte antes da configuração do GPIO.

**P-07, visibilidade.** LEDs definitivos fixados em placa que simula o tampo, na posição do CAD. Três observadores a 3 m, em cada um dos 4 lados, identificam 10 apresentações aleatórias (vermelho, verde ou apagados), com a fonte em 10,5 V e em 12,6 V. A iluminação é registrada em lux. A filmagem a 3 m deve permitir a identificação da cor; em caso de saturação da imagem, a exposição é ajustada e registrada.

**P-08, leitura do DIP.** O número de posições, os pinos e o significado das combinações são definidos previamente com o Software. Ligação recomendada: chave entre GPIO e GND, com pull-up interno (nível baixo indica chave ligada), evitando os pinos de strapping (0, 2, 5, 12 e 15) e os pinos 34 a 39, sem pull interno. Conferir a continuidade de cada chave e, para cada combinação, executar `dip` 3 vezes, com reinicialização entre leituras, além de 1.000 leituras consecutivas.

**P-09, momento da leitura.** Recomenda-se a leitura do DIP no instante do acionamento do botão, com a estratégia mantida até o fim do round. Procedimento, 5 vezes por caso: mudança em `ESPERA` seguida de acionamento (estratégia nova aplicada); mudança em `ATRASO_PARTIDA` e em combate simulado (mudanças ignoradas).

**P-10, botão único e acessível.** Com o robô na posição de partida e a posição das rodas marcada no piso, três operadores acionam o botão 10 vezes cada, com um dedo e sem ferramentas, sem deslocamento do robô. Na inspeção, verificar a unicidade do botão de ativação, sua distinção em relação à chave geral e a inacessibilidade externa dos botões EN e BOOT da placa, uma vez que o EN reinicia a ESP32.

**P-11, acionamento acidental.**

1. *Mecânica.* Placa rígida de MDF de 100 × 100 mm sobre a região do botão, com carga de 5 kg ou força equivalente, 10 vezes e em ângulos diferentes. O critério exige botão rebaixado ou anel de proteção mais alto que a tecla, a definir com Estruturas.
2. *Firmware.* 10 toques em `ATRASO_PARTIDA`, sem reinício da contagem, e 10 toques em combate simulado, sem mudança de estado.
3. *Impactos.* 10 batidas com martelo de borracha próximas ao botão, em `ESPERA` e em combate simulado.

No protótipo, apenas a verificação 2 é aplicável.

**P-12, tratamento de repique.** Com o firmware em `botao`, que contabiliza os eventos filtrados sem alterar o estado:

1. *Acionamentos reais:* 100 toques (25 rápidos, 25 lentos, 25 firmes e 25 hesitantes), sem duplicados, sem perdas e sem evento na soltura.
2. *Repique sintético:* botão desconectado e saída do medidor ligada ao GPIO18 por 1 kΩ, com rajadas de 2, 5, 10 e 20 pulsos distribuídas em até o dobro do repique máximo, seguidas de 200 ms em nível alto; 10 rajadas por configuração.
3. *Pulsos isolados:* 20 pulsos de 10 µs, 100 µs, 1 ms e metade da janela de debounce, sem nenhum evento, o que garante que ruído em `ESPERA` não dispara a partida.

**P-13, temporização.** No protótipo, o comando `partida` executa a sequência real, e o pino DBG marca o primeiro comando não nulo. No circuito final, os canais de comando são ligados às entradas de PWM dos drivers, com rodas no ar ou área livre.

| Condição | Acionamento | Repetições |
|---|---|---|
| Normal | Toque firme de ≈ 0,3 s | 30 |
| Toque curto | Toque de ≈ 0,1 s | 10 |
| Toque longo | Botão mantido por ≈ 1,5 s | 10 |
| Segundo toque | Novo toque ≈ 1 s após o primeiro | 10 |

O toque longo verifica que a contagem se inicia no acionamento, e não na soltura; o segundo toque verifica que a contagem não é reiniciada.

```
erro = Δt − 5,000 s
Critério individual: |erro| ≤ 0,200 s em todos os 60 ensaios
Critério da série normal: |média do erro| + 3 · desvio-padrão ≤ 0,200 s
```

O critério da série exige que a média acrescida de três desvios-padrão permaneça na tolerância, o que cobre 99,7 % das partidas sob distribuição normal.

Recomenda-se ao firmware registrar o instante da primeira borda na interrupção, e não o da confirmação do debounce, agendar o fim da janela por temporizador de hardware e nunca iniciar a contagem na soltura. Erro sistemático de dezenas de milissegundos indica contagem a partir da confirmação do debounce; erro igual à duração do toque indica contagem a partir da soltura. No circuito final, eventual comunicação entre placas é incluída na medição de ponta a ponta.

**P-14, LED vermelho.** Canal M2, nas 60 partidas do P-13. Ao menos 3 partidas são filmadas em câmera lenta, com o botão e os LEDs enquadrados, para compor o vídeo da transição exigido na ELE-13. O critério de 100 ms aplica-se tanto à proposta de `ESPERA` piscando quanto à máquina de estados atual.

**P-15, LED verde.** Canal M3, nas 60 partidas do P-13, seguido de 5 min de combate simulado com alternância entre `BUSCA`, `ATAQUE` e `FUGA_BORDA`, sem apagamento do verde.

**P-16, reinicialização.** Para cada estado (`ESPERA`, `ATRASO_PARTIDA` e combate), 5 resets pelo EN e 5 cortes de energia (USB no protótipo; chave geral no circuito final), com espera de 30 s sem acionamento após cada reinício. Complementa o TST-INI-24.

**P-17, sinalização.** Cada padrão é exibido com `sinal <estado>` a três observadores, de posse da tabela de sinalização e sem conhecimento da ordem, em 2 apresentações por estado.

### 4. Protótipo e circuito final

| Teste | Protótipo U10 (ELE-13) | Circuito final (ELE-15) |
|---|:-:|:-:|
| TST-INT-01, 02 | Sim | Não é necessário reexecutar |
| TST-INT-03, 04, 06, 12 | Sim | Reexecutar com o botão e o cabeamento definitivos |
| TST-INT-05, 07 | Sim, com os LEDs definitivos em bancada | Reexecutar com a bateria; o TST-INT-07 na arena |
| TST-INT-08, 09 | Sim, se o DIP estiver montado | Reexecutar |
| TST-INT-10 | Não | Obrigatório |
| TST-INT-11 | Parcial (firmware) | Obrigatório (mecânica e impactos) |
| TST-INT-13 a 17 | Sim, com o DBG como ponto de fim | Obrigatório, com as entradas de PWM como ponto de fim |

Para o PC2, são demonstráveis no protótipo a Parte A, os TST-INT-12 a 17 e a verificação de firmware do TST-INT-11.

### 5. Firmware de bancada

O firmware de bancada do U10 é o mesmo do [plano de Borda](plano-testes-sensor-borda.md), acrescido dos comandos abaixo, a desenvolver com o Software.

| Comando | Função | Usado em |
|---|---|---|
| `botao` | Registra as bordas do botão, em µs, e os eventos filtrados, sem alterar o estado | TST-INT-03, 04 e 12 |
| `debounce <ms>` | Ajusta a janela de debounce em execução | TST-INT-12 |
| `led <vermelho\|verde> <liga\|desliga\|pisca> [hz]` | Comanda um LED isoladamente | TST-INT-05 a 07 |
| `dip` | Exibe os bits do DIP e a estratégia decodificada | TST-INT-08 e 09 |
| `partida` | Executa a sequência `ESPERA` → `ATRASO_PARTIDA` → combate simulado, acionando o DBG no primeiro comando | TST-INT-01, 11, 13 a 16 |
| `combate <s>` | Mantém o combate simulado por `<s>` segundos | TST-INT-11 e 15 |
| `sinal <estado>` | Exibe o padrão de LEDs de um estado | TST-INT-17 |

O firmware do medidor (segunda ESP32) oferece os comandos `medir` (registro dos canais M1 a M7 em CSV, uma linha por ensaio), `repique <n>` (bordas do botão nos 50 ms seguintes à primeira), `gerar <pulsos> <ms> <n>` (rajadas de repique sintético) e `pulso <us> <n>` (pulsos isolados). O pino DBG, os pinos do DIP e as interrupções do botão devem ser informados previamente ao Software, por não existirem no firmware de combate.

### 6. Registro

Cada execução é registrada em `registro-testes-indicadores.md` durante o ensaio, com identificação, circuito, pinagem, versões de firmware, janela de debounce, tipo de pull-down, tensão dos LEDs, via de instrumento, dados brutos, resultado, não conformidades e eventuais adequações de projeto.

### 7. Insumos para o circuito final (ELE-14)

| Resultado | Teste | Decisão de projeto |
|---|---|---|
| Pull-down do botão | TST-INT-04 | Resistor externo de 10 kΩ, independente de configuração de firmware |
| Repique máximo | TST-INT-03 | Filtro RC, se a janela de debounce exceder 50 ms |
| Saturação com os LEDs de 12 V | TST-INT-05 | Confirmação dos resistores de base (1 kΩ e 10 kΩ) |
| Proteção do botão; EN e BOOT cobertos | TST-INT-10, 11 | Rebaixo ou anel de proteção, com Estruturas |
| Visibilidade | TST-INT-07 | Posição dos LEDs no tampo |
| Pinagem do DIP | TST-INT-08 | Pinos na placa e acesso com o robô montado |
| Medição no circuito final | TST-INT-13 | Pontos de teste para botão, LEDs e entradas de PWM |

### 8. Rastreabilidade

| RFE | Testes | Base na Parte A |
|---|---|---|
| RFE-22 | TST-INT-10, 11 | TST-INT-02, 04 |
| RFE-23 | TST-INT-12 | TST-INT-03 |
| RFE-24 | TST-INT-13 | TST-INT-01 |
| RFE-25 | TST-INT-14 | TST-INT-05 a 07 |
| RFE-26 | TST-INT-15 | TST-INT-05 a 07 |
| RFE-12 (interface) | TST-INT-16, com TST-INI-24 | TST-INT-04, 06 |
| Sinalização de autoteste e falha | TST-INT-17, usada nos TST-BOR-13 e 14 e nos TST-INI-19 e 20 | TST-INT-07 |

### 9. Pontos a confirmar

Os itens 3 e 4 condicionam, respectivamente, os TST-INT-08 e 09 e os TST-INT-01 e 13 a 16.

| # | Ponto | Impacto | Responsáveis |
|---|---|---|---|
| 1 | Botão sem pull-down externo no protótipo; recomenda-se resistor de 10 kΩ no circuito final | TST-INT-04 e segurança da partida | Rodrigo, Software |
| 2 | Vermelho fixo em `ESPERA` na máquina de estados atual; proposta de pisca nesse estado | TST-INT-14 e 17 | Software, Rodrigo |
| 3 | DIP switch sem definição de posições, pinos e significado. Sugestão: 4 posições nos GPIOs 13, 16, 17 e 19 do U10, com pull-up interno | TST-INT-08 e 09 | Software, Rodrigo |
| 4 | Pino DBG no protótipo. Sugestão: GPIO22 do U10 | TST-INT-01, 13 a 16 | Software |
| 5 | Arquitetura com duas placas ESP32: eventual comunicação entre placas integra o tempo de partida | TST-INT-13 no circuito final | Rodrigo, Software |
| 6 | Especificação dos LEDs de 12 V (corrente e ângulo de visão) | TST-INT-05 e 07 | Rodrigo |
| 7 | Posição e proteção do botão na carcaça; cobertura dos botões EN e BOOT | TST-INT-10 e 11 | Estruturas |

---

## Referências

GRUPO 03. **Requisitos Funcionais de Eletrônica**, versão 1.2. Brasília, 2026.

GRUPO 03. **Componentes.** Brasília, 2026.

GRUPO 03. **Protótipos e Esquemático.** Brasília, 2026.

GRUPO 03. **Diagrama Funcional / Máquina de Estados.** Brasília, 2026.

GRUPO 03. **Estratégia de Combate v1.** Brasília, 2026.

GRUPO 03. **Plano de Testes de Motores e Drivers.** Brasília, 2026.

GRUPO 03. **Plano de Testes — Sensoriamento do Inimigo.** Brasília, 2026.

GRUPO 03. **Plano de Testes — Sensoriamento de Borda.** Brasília, 2026.

ON SEMICONDUCTOR. **P2N2222A Amplifier Transistor NPN Silicon: datasheet.**

ESPRESSIF SYSTEMS. **ESP32 Series Datasheet.** Xangai: Espressif Systems, 2023.

---

## Histórico de Versões

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 09/10/2026 | Elaboração do plano de testes de indicadores e interação com o usuário, partes A e B | Raphaela Guimarães de Araújo dos Santos |