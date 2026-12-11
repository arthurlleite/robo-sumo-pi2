# Registro de Testes — Indicadores e Interação com o Usuário

**Ponto de Controle:** PC2
**Área:** Eletrônica/Energia
**Issue:** ELE-13 (protótipo). Reaproveitado na ELE-15 (circuito final)
**Responsável:** Raphaela Guimarães de Araújo dos Santos
**Plano:** `plano-testes-indicadores.md` (TST-INT-01 a 17), da ELE-06
**Uso:** preenchido durante a execução, e não posteriormente. A coluna de regressão é preenchida no circuito final.

**Legenda de resultado:** Aprovado / Reprovado / Pendente / N/A.
**Evidências:** `assets/testes-indicadores/TST-INT-XX/` (CSV, capturas e vídeos).

---

## 1. Preparação da medição de tempo

- [ ] Firmware do medidor gravado na segunda ESP32, com hash registrado
- [ ] Firmware de bancada do U10 com os comandos de indicadores e o pino DBG, com hash registrado
- [ ] Canais ligados conforme a tabela abaixo, com GND comum
- [ ] Nenhum canal ligado ao coletor de um 2N2222A
- [ ] Osciloscópio configurado, se disponível: CH1 no botão, CH2 no DBG, 1 s/div, disparo único, 10 % de pré-disparo
- [ ] Medidor validado (TST-INT-01) antes das séries
- [ ] Câmera a 240 quadros/s enquadrando o botão e os LEDs

| Canal | Sinal | GPIO no U10 | GPIO no medidor |
|---|---|---|---|
| M1 | Botão | 18 | |
| M2 | LED vermelho | 25 | |
| M3 | LED verde | 33 | |
| M4 | DBG (protótipo) ou RPWM esquerdo (final) | | |
| M5 a M7 | LPWM esquerdo, RPWM e LPWM direitos (final) | — | |

Validação do medidor (TST-INT-01): via ____ · maior diferença ____ ms.

---

## 2. Ficha de registro por teste

Preencher uma ficha por execução. Os testes sem tabela própria na seção 3 são registrados apenas pela ficha, com os dados brutos anexados.

| Campo | Preenchimento |
|---|---|
| ID do teste | TST-INT-__ |
| Data e responsável | |
| Circuito testado | Protótipo U10 / circuito final |
| Versões de firmware (bancada e medidor) | |
| Pinagem | Botão __ · LEDs __ / __ · DBG __ · DIP __ |
| Pull-down do botão e janela de debounce | Interno / externo __ kΩ · __ ms |
| Alimentação dos LEDs | 5 V / fonte em __ V / LiPo |
| Instrumento e via | Via 1 / via 2 / via 3 |
| Dados brutos | |
| Resultado | Aprovado / Reprovado / Pendente |
| Não conformidades e decisão | |
| Adequação de projeto? | Não / Sim (seção 6) |

---

## 3. Dados exigidos na ELE-13

### 3.1 Série de medições dos 5 s (TST-INT-13 a 15)

**Série normal (toque firme de ≈ 0,3 s)**

| # | Δt (s) | Erro (ms) | # | Δt (s) | Erro (ms) | # | Δt (s) | Erro (ms) |
|---|---|---|---|---|---|---|---|---|
| 1 | | | 11 | | | 21 | | |
| 2 | | | 12 | | | 22 | | |
| 3 | | | 13 | | | 23 | | |
| 4 | | | 14 | | | 24 | | |
| 5 | | | 15 | | | 25 | | |
| 6 | | | 16 | | | 26 | | |
| 7 | | | 17 | | | 27 | | |
| 8 | | | 18 | | | 28 | | |
| 9 | | | 19 | | | 29 | | |
| 10 | | | 20 | | | 30 | | |

| Grandeza | Valor |
|---|---|
| Média de Δt (s) | |
| Desvio-padrão (ms) | |
| Mínimo e máximo (s) | |
| \|média − 5\| + 3σ (s) | |
| Resultado frente a ± 0,2 s | |

**Condições de robustez**

| # | Toque curto, Δt (s) | Toque longo, Δt (s) | Segundo toque, Δt (s) |
|---|---|---|---|
| 1 | | | |
| 2 | | | |
| 3 | | | |
| 4 | | | |
| 5 | | | |
| 6 | | | |
| 7 | | | |
| 8 | | | |
| 9 | | | |
| 10 | | | |
| Mínimo / máximo | | | |

LEDs nas 60 partidas: vermelho contínuo na janela em ____ / 60 · verde em até 20 ms do primeiro comando em ____ / 60.

### 3.2 Captura do repique do botão (TST-INT-03)

| Evento | Eventos | Transições por evento (média / máx.) | Duração do repique (média / máx., ms) | Capturas |
|---|---|---|---|---|
| Fechamento | 50 | | | |
| Abertura | 50 | | | |

Janela de debounce adotada: ____ ms (mínimo: dobro do repique máximo).

### 3.3 Vídeo da transição vermelho → verde (TST-INT-14 e 15)

| Arquivo | Ensaio | Quadros/s | Circuito | Observação |
|---|---|---|---|---|
| | | | | |
| | | | | |
| | | | | |

---

## 4. Plano × resultado × regressão

| ID | Item | Critério (resumo) | Protótipo (ELE-13) | Final (ELE-15) | Regressão | Evidência |
|---|---|---|---|---|---|---|
| TST-INT-01 | Medidor de tempo | Diferença ≤ 1 ms | Pendente | Se alterado | | |
| TST-INT-02 | Botão: contato | < 1 Ω pressionado, 20/20 | Pendente | N/A | | |
| TST-INT-03 | Botão: repique | Janela de debounce definida | Pendente | Pendente | | |
| TST-INT-04 | Botão: repouso e energização | Zero acionamentos falsos | Pendente | Pendente | | |
| TST-INT-05 | LED + 2N2222A | Vce ≤ 0,3 V; Ic/Ib ≤ 15 | Parcial: Ic/Ib = 3,4 (vermelho) e 4,7 (verde) por cálculo; Vce não medido | Pendente | | [Memória de Cálculo, seção 8](memoria-de-calculo.md#8-acionamento-dos-leds-pelo-2n2222a-tst-int-05) |
| TST-INT-06 | LEDs na energização | Sem acendimento indevido | Pendente | Pendente | | |
| TST-INT-07 | LEDs: visibilidade | 100 % a 3 m | Pendente (bancada) | Pendente (arena) | | |
| TST-INT-08 | DIP: leitura | Leituras corretas e estáveis | Pendente | Pendente | | |
| TST-INT-09 | DIP: momento da leitura | Mudanças posteriores ignoradas | Pendente | Pendente | | |
| TST-INT-10 | RFE-22: botão único e acessível | 30/30; EN e BOOT inacessíveis | N/A | Pendente | | |
| TST-INT-11 | RFE-22: acionamento acidental | Zero acionamentos falsos | Parcial: firmware aprovado (`BotaoPartidaTeste.B10`, aperto fora da espera é ignorado); ensaio físico pendente | Pendente | | [Validação por testes de software](validacao-por-testes-de-software.md#3-rastreabilidade-requisitos-da-eletronica-testes-de-software) |
| TST-INT-12 | RFE-23: repique | 100/100; 1 evento por rajada | Parcial: firmware aprovado em 18 testes (`Debounce`, `BotaoPartidaTeste`, `BotaoPartida`), incluindo cinco bordas em 3 ms contadas como um aperto; 100 acionamentos físicos pendentes | Pendente | | [Validação por testes de software](validacao-por-testes-de-software.md#3-rastreabilidade-requisitos-da-eletronica-testes-de-software) |
| TST-INT-13 | RFE-24: 5 ± 0,2 s | 60/60; \|média − 5\| + 3σ ≤ 0,2 s | Parcial: 10 de 60 medições, todas entre 4995 e 5001 ms; \|média − 5\| + 3σ = 10,1 ms, contra 200 ms permitidos. Medido pela troca de estado no log, sem motores | Pendente (PWM) | | [Validação, seção 4.1](validacao-por-testes-de-software.md#41-atraso-de-partida-rfe-24) |
| TST-INT-14 | RFE-25: LED vermelho | Fixo em até 100 ms, sem interrupção | Parcial: LED vermelho aceso nos 5 s de espera no protótipo de borda (13/10, vídeos A a C da equipe de Software) e testes `EstadoLeds` e `Led` aprovados; o tempo até acender não foi medido | Pendente | | [Validação por testes de software](validacao-por-testes-de-software.md) |
| TST-INT-15 | RFE-26: LED verde | Até 20 ms do primeiro comando | Parcial: na simulação do Wokwi, `LED_VERDE` sobe junto com os `EN` dos drivers, no mesmo ciclo de 10 ms; no protótipo, o verde acende em `BUSCA`. Medição física pendente | Pendente | | [Validação, seção 4.5](validacao-por-testes-de-software.md#45-sinais-nos-pinos-dos-drivers-simulacao-no-wokwi) |
| TST-INT-16 | RFE-12 (interface) | 30/30 sem comando aos motores | Parcial: reset pelo botão EN no meio do combate e corte do USB voltaram a `ESPERA`, parado e com LED vermelho (protótipo de borda, 13/10); 13 testes `FalhasRobo` aprovados. Faltam as 30 repetições | Pendente | | [Validação por testes de software](validacao-por-testes-de-software.md) |
| TST-INT-17 | Sinalização | 100 % de acerto | Pendente | Pendente | | |

| RFE | Prioridade | Testes | Protótipo (ELE-13) | Final (ELE-15) |
|---|---|---|---|---|
| RFE-22 | O | TST-INT-10, 11 | Pendente (parcial, firmware) | Pendente |
| RFE-23 | O | TST-INT-12 | Parcial (firmware aprovado) | Pendente |
| RFE-24 | O | TST-INT-13 | Parcial (10 medições aprovadas no log) | Pendente (fim no PWM) |
| RFE-25 | O | TST-INT-14 | Parcial (observado no protótipo) | Pendente |
| RFE-26 | O | TST-INT-15 | Parcial (simulação e protótipo) | Pendente |
| RFE-12 (interface) | O | TST-INT-16 | Parcial (uma execução e testes de firmware) | Pendente |

---

## 5. Evidências

| Teste | Arquivo | Tipo | Descrição |
|---|---|---|---|
| TST-INT-13 | [`int8-combate-borda.txt`](assets/dados-validacao/int8-combate-borda.txt) e logs do protótipo de inimigo em `assets/dados-validacao/` | Log serial | Trocas de estado `1 -> 2` e `2 -> 3` com o tempo do ESP32; dez medições do atraso |
| TST-INT-13 | [`atraso-partida.png`](assets/graficos/atraso-partida.png) | Gráfico | Dez medições contra a faixa de 4,8 a 5,2 s |
| TST-INT-12, 13, 14, 16 | [`relatorio-testes-host-v0.5-pc2.xml`](assets/dados-validacao/relatorio-testes-host-v0.5-pc2.xml) | Relatório de testes | 384 testes do firmware `v0.5-pc2`, 0 falhas, reexecutados em 17/10/2026 |
| TST-INT-15 | [`wokwi-bor6-cenario01-vcd.png`](assets/graficos/wokwi-bor6-cenario01-vcd.png) | Forma de onda simulada | `LED_VERDE` e `EN` dos drivers no analisador lógico do Wokwi |
| TST-INT-05 | [Memória de Cálculo](memoria-de-calculo.md) | Cálculo | Corrente de base e relação Ic/Ib dos dois LEDs |

---

## 6. Não conformidades e adequações de projeto

Adequações que alterem componente, protocolo ou algoritmo constam do relatório do PC2. Exemplos possíveis: pull-down externo no botão, filtro RC, alteração da janela de debounce, mudança do padrão de LED em `ESPERA` e troca de resistor de base.

| # | Teste | Desvio | Decisão | Adequação de projeto? | Responsável | Data |
|---|---|---|---|---|---|---|
| 1 | | | | | | |

---

## Histórico de Versões

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 09/10/2026 | Modelo de registro da ELE-13, com preparação da medição de tempo, dados exigidos, plano × resultado × regressão e adequações | Raphaela Guimarães de Araújo dos Santos |
| 1.1 | 17/10/2026 | Preenchimento dos resultados do protótipo com as evidências disponíveis: atraso de partida medido nos logs (TST-INT-13), testes de firmware do botão, dos LEDs e das falhas (TST-INT-11, 12, 14 e 16), simulação no Wokwi (TST-INT-15) e cálculo do acionamento dos LEDs (TST-INT-05) | Arthur Carvalho Leite |
