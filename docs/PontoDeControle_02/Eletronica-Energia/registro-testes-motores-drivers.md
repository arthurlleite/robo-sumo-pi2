# Registro de Testes de Motores e Drivers

**Ponto de Controle:** PC2
**Área:** Eletrônica/Energia
**Plano:** [Plano de Testes de Motores e Drivers](plano-testes-motores-drivers.md) (TSTMOT-01 a 15), v1.2
**Responsável pelo registro:** Arthur Carvalho Leite

**Legenda de resultado:** Aprovado / Parcial (há evidência, mas o critério do plano não foi cumprido por inteiro) / Pendente (não executado; vai para o PC3) / Aprovado por análise (verificação por cálculo, método A do plano).

---

## 1. Fontes das evidências

Este registro documenta o que foi efetivamente validado no subsistema de tração até 17/10/2026, a partir de três fontes, citadas em cada linha da tabela:

| Fonte | Data | O que contém |
| :--- | :--- | :--- |
| **S1.** Sessão de testes dos motores no robô | 16/10/2026 | Saída serial completa da placa ([`motores-16-10.txt`](assets/dados-validacao/motores-16-10.txt)) e três vídeos (rodas no ar, andando reto, empurrando uma caixa). ESP32-S3-N16R8, dois BTS7960 (IBT-2), dois motores 36GP-3530-1260, firmware de bancada da tag `v0.4-pc2`. Execução registrada pela equipe de Software (Diego Sousa Leite) nas evidências do robô |
| **S2.** Relato do coordenador de Eletrônica | 16/10/2026 | Testes de integridade do circuito final, acionamento dos motores e circuito de alimentação, com a bateria (acompanhado por Pamela Pitombeira de Castro) |
| **S3.** Testes em computador do firmware | 17/10/2026 | 384 testes, 0 falhas, na tag `v0.5-pc2`, reexecutados para este registro ([relatório XML](assets/dados-validacao/relatorio-testes-host-v0.5-pc2.xml)). Detalhes em [Validação da Eletrônica por Testes de Software](validacao-por-testes-de-software.md) |

O arquivo da S1 é uma transcrição da saída da placa durante a sessão: os arquivos de log gravados no computador se perderam, conforme registrado pela equipe de Software. A versão do firmware e os comandos estão completos.

## 2. Resumo da sessão de 16/10

| Item | Valor |
| :--- | :--- |
| Acionamentos registrados | 27 (12 comandos `motor`, 11 comandos `reto` e 4 no ensaio contínuo de 5 min) |
| Desabilitações comandadas (`x`) | 19, todas com os dois drivers voltando a `desabilitado` |
| Reinícios da placa durante a sessão | 0 (nenhum `rst:` ou novo boot no log) |
| Maior duty aplicado | 100 % (RPWM = 1023, resolução de 10 bits) |
| Maior tempo contínuo | 300 s a 100 %, nos dois motores ao mesmo tempo |
| Frequência de PWM | 20 kHz, fixa no `config.h` |

## 3. Operação contínua de 5 minutos a 100 %

O ensaio mais longo da sessão manteve os dois motores com RPWM = 1023 (100 %) de 17:30:16 a 17:35:16, com uma marca de tempo a cada 10 s no log, e terminou com o comando `x` desabilitando os dois drivers às 17:35:16. As rodas estavam no ar.

| Grandeza | Resultado | Observação |
| :--- | :--- | :--- |
| Duração | 300 s (17:30:16 → 17:35:16) | 30 marcas de 10 s no log, sem lacuna |
| Desarme térmico do driver | Nenhum | Os dois motores seguiram girando até o comando de parada |
| Reinício do ESP32 | Nenhum | O boot aparece uma única vez, antes da sessão |
| Tensão da bateria | Queda pequena, segundo S2 | Os valores medidos estão no Teste do Circuito de Alimentação; não há registro separado para esta execução com motores |
| Carga mecânica | Vazio (rodas no ar) | Corrente de cada motor próxima da de vazio (0,35 A no catálogo), muito abaixo da de projeto |

!!! warning "Duas execuções de 5 minutos com resultados diferentes"
    Há duas execuções de 5 minutos na documentação do PC2. A do [Teste do Circuito de Alimentação](teste-circuito-alimentacao.md), com os **motores desligados**, tem as tensões medidas (12,50 → 12,47 V). A desta sessão, com os **motores a 100 % e as rodas no ar**, tem o log completo. A coordenação de Eletrônica confirmou em 17/10 que os valores medidos de tensão são os do documento de Energia, e a equipe de Energia informou que a corrente não foi medida em nenhum dos ensaios. Por isso, nesta execução com motores, a autonomia fica demonstrada pelo log de 300 s, mas sem valores de tensão próprios. Nenhuma das duas execuções reproduz a condição de projeto de 18 A, com os motores travados. Para fechar o RFE-02 no PC3, o ensaio deve ser repetido com os motores em carga, medindo a corrente com o multímetro em série e a tensão no início e no fim.

## 4. Plano × resultado

| ID | Item | Critério do plano (resumo) | Resultado | Evidência e justificativa |
| :--- | :--- | :--- | :---: | :--- |
| TSTMOT-01 | Sentido de giro | O eixo gira nos dois sentidos, nos dois motores | **Aprovado** | S1, seção 1: `motor e 20`, `motor e -20`, `motor d 20` e `motor d -20` giraram os dois motores nos dois sentidos, conferidos no vídeo com as rodas no ar. Executado pela cadeia completa (ESP32 → driver → motor), e não pela fonte de bancada direta, o que prova o mesmo critério e também a ligação do driver |
| TSTMOT-02 | Corrente em vazio | 0,2 a 0,6 A por motor | Pendente | Corrente não medida na sessão |
| TSTMOT-03 | Ruído das escovas | Redução com os capacitores | Pendente | Sem osciloscópio nem a via 2 implementada |
| TSTMOT-04 | Tabela verdade do IBT-2 | As cinco linhas confirmadas | **Parcial** | O lado do comando está validado: a placa reporta `RPWM`, `LPWM` e `EN` em cada comando (por exemplo, `20% -> RPWM 204, LPWM 0, EN 1` e `-20% -> RPWM 0, LPWM 204, EN 1`), os testes `PonteH.T01` a `T08` conferem a tabela no firmware (S3) e a simulação no Wokwi registra os mesmos sinais no analisador lógico. Faltam as tensões em `M+` e `M−` medidas com multímetro |
| TSTMOT-05 | Nível lógico de 3,3 V | 100 % de resposta em 50 ciclos | **Parcial** | Os 27 acionamentos da sessão foram atendidos pelos drivers comandados diretamente pelos GPIOs do ESP32-S3, sem falha. O laço automático de 50 ciclos com contagem impressa não foi executado |
| TSTMOT-06 | Varredura de frequência de PWM | Tensão média estável de 1 a 25 kHz | Pendente | O firmware de bancada ainda não tem o comando `pwmfreq`; a sessão usou apenas os 20 kHz do projeto |
| TSTMOT-07 | Comportamento térmico | 5 min em carga sem desarme | **Parcial** | S1, seção 3: 300 s a 100 % nos dois motores sem desarme e sem queda de rotação aparente, mas com as rodas no ar, ou seja, sem a carga nominal pedida pelo plano |
| TSTMOT-08 | RFE-19, acionamento independente | Motor não comandado parado, 10 repetições por combinação | **Parcial** | S1, seção 1: cada motor comandado sozinho nos dois sentidos com o outro desabilitado, uma vez por combinação (o plano pede dez). Os testes `MotorTest.T01` a `T07` (S3) conferem no firmware que cada motor tem os próprios canais de PWM |
| TSTMOT-09 | RFE-19, curva duty × rotação | Rotação monotônica e zona morta | Pendente | Os motores foram acionados a 20, 50, 80 e 100 %, mas a rotação não foi medida em nenhum ponto |
| TSTMOT-10 | RFE-20, rotor bloqueado | Corrente registrada; reprova acima de 15,4 A | Pendente | Ensaio de risco, depende de fixação na bancada e de alicate amperímetro ou da via 2 |
| TSTMOT-11 | RFE-20, margem de 30 % | Capacidade ≥ 1,3 × corrente medida | **Aprovado por análise** | Com o valor de catálogo de 8,5 A: margem de 20 / 8,5 = 2,35 (135 %). Reavaliar com a corrente medida no TSTMOT-10. Cálculo na [Memória de Cálculo](memoria-de-calculo.md#5-estagio-de-potencia-rfe-20) |
| TSTMOT-12 | RFE-21, frenagem ativa | Parada com freio ≤ 50 % do tempo em roda livre | **Parcial** | S1, seção 4: os 11 comandos `reto` terminaram com `freio ativo` e o robô parou sozinho no chão, sem depender do computador. A comparação cronometrada com a roda livre não foi feita |
| TSTMOT-13 | RFE-21, inversão de sentido | 20 inversões sem desarme | Pendente | Na sessão, a inversão sempre passou por uma parada de 1,5 s. A inversão direta é coberta no firmware pelos testes `MotorTest.T09` (atravessa o zero pela rampa) e `PonteH.T06` (nunca liga RPWM e LPWM juntos), mas falta o ensaio físico |
| TSTMOT-14 | RFE-03, partida sem reiniciar o ESP32 | 0 reinícios em 20 partidas; 3,3 V ≥ 3,0 V | **Parcial** | Nenhum reinício em 27 acionamentos, incluindo 7 arrancadas a 100 % no chão. Falta a rotina `partidas 20` do firmware de bancada com `esp_reset_reason` registrado e a medição do barramento de 3,3 V na partida |
| TSTMOT-15 | RFE-11, supressão de transientes | Ruído no 3,3 V < 165 mV; 0 transições espúrias | Pendente | Depende do circuito integrado com os sensores; previsto para o PC3 |

### 4.1 Situação por requisito

| RFE | Testes | Situação no PC2 |
| :--- | :--- | :--- |
| RFE-19 | TSTMOT-08, 09 | Parcial: acionamento independente e sentido demonstrados; curva de velocidade pendente |
| RFE-20 | TSTMOT-10, 11 | Aprovado por análise com o valor de catálogo; medição pendente |
| RFE-21 | TSTMOT-12, 13 | Parcial: freio ativo demonstrado no robô; comparação cronometrada e inversão direta pendentes |
| RFE-03 | TSTMOT-14 | Parcial: nenhum reinício observado; registro formal de 20 partidas pendente |
| RFE-11 | TSTMOT-03, 15 | Pendente para o PC3 |

## 5. O que fica para o PC3

| Pendência | Testes | Necessidade |
| :--- | :--- | :--- |
| Medir corrente em vazio e em rotor bloqueado | TSTMOT-02, 10 | Multímetro em série (vazio) e alicate amperímetro ou leitura de `R_IS`/`L_IS` (bloqueio) |
| Curva duty × rotação e zona morta | TSTMOT-09 | Vídeo com marca na roda ou distância cronometrada, como no P-09 |
| Comparar freio ativo e roda livre | TSTMOT-12 | Cronômetro ou vídeo, 5 repetições de cada |
| Inversão direta e 20 partidas | TSTMOT-13, 14 | Comando `partidas 20` já existe na bancada; registrar o `esp_reset_reason` |
| Varredura de PWM e leituras de corrente e tensão | TSTMOT-06, 10, 14 | Pedir à equipe de Software os comandos `pwmfreq`, `lercorrente` e `lervbat` |
| Ruído nos barramentos | TSTMOT-03, 15 | Osciloscópio ou via 2 pelo ADC, no circuito integrado |
| Tensão da bateria com os motores sob carga | RFE-02 | Repetir os 5 min com carga, anotando as tensões de início e fim |

## Referências

GRUPO 03. **Plano de Testes de Motores e Drivers**, versão 1.2. Elaborado por Ana Luiza Komatsu Aroeira. Brasília, 2026.

GRUPO 03 (Software). **Evidências do robô (ESP32-S3)**: motores, 16/10/2026. Repositório `software`, `docs/ensaios/evidencias-robo.md`.

GRUPO 03. **Teste do Circuito de Alimentação PI2.** Elaborado por Guilherme Almeida Quirino. Brasília, 2026.

INFINEON TECHNOLOGIES. **BTS7960 High Current PN Half Bridge: datasheet.** Neubiberg: Infineon Technologies, 2004.

## Histórico de Versões

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 17/10/2026 | Registro da execução do plano de motores e drivers com as evidências da sessão de 16/10, o relato do coordenador e os testes em computador, com a situação de cada TSTMOT e as pendências para o PC3 | Arthur Carvalho Leite |
