# Sensor Inimigo

- **Ponto de Controle:** PC2
- **Área:** Software
- **Frente responsável:** Sensor Inimigo

<p align="center"><strong>Tabela 1: Responsáveis pelo artefato.</strong></p>

| Integrante | GitLab | Papel neste artefato |
| :--- | :--- | :--- |
| Gustavo Gontijo Lima | [Guga301104](https://gitlab.com/Guga301104) | Elaboração do documento |

<p align="center">Fonte: autoria própria.</p>

## 1. Introdução

Este artefato descreve como o robô do Grupo 03 **enxerga o oponente**: o que foi construído
entre o PC1 e o PC2, o que mudou em relação ao projeto original e quais evidências mostram
que funciona.

O robô detecta o adversário com **3 sensores VL53L1X** apontados para a frente (esquerda,
centro e direita), que medem distância por *tempo de voo*: disparam um laser infravermelho e
medem quanto tempo ele leva para voltar. Juntos eles cobrem um cone de cerca de **75°**. O
robô **não enxerga dos lados nem de trás**. Esse limite é da montagem, não do software, e
toda a estratégia de busca é construída em cima dele. O firmware também aceita o **VL53L0X**
no lugar de qualquer um dos três (seção 3.8).

A regra que mais pesa aqui é a do **comportamento seguro diante de leituras inválidas**: um
sensor de distância erra, e um erro que vira "oponente detectado" manda o robô atacar o
vazio, ou pior, em direção à borda. Boa parte do que está descrito abaixo existe para que
uma leitura ruim nunca vire uma distância.

## 2. Metodologia

O trabalho foi dividido em *issues* no repositório de software, cada uma com critério de
pronto verificável sem hardware, porque os módulos só chegaram no fim de setembro. A Tabela 2 lista essas issues.

<p align="center"><strong>Tabela 2: Issues da frente Sensor Inimigo.</strong></p>

| Issue | Escopo |
| :--- | :--- |
| [INI-1](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/83) | Escolha da biblioteca do VL53L1X e contrato de `SensorOponente` |
| [INI-2](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/84) | Fusão dos 3 sensores em `DeteccaoOponente` |
| [INI-3](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/85) | Filtro de ruído e validação de leitura |
| [INI-4](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/86) | Inicialização dos 3 sensores com XSHUT |
| [INI-5](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/87) | Leitura sem travar o laço principal |
| [INI-6](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/88) | Autoteste no boot e recuperação do I²C |
| [INI-10](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/106) | Sensor de mentira (*fake*) do VL53L1X para os testes |
| [INI-11](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/107) | Memória do alvo: último lado visto e tempo sem ver |
| [INI-7](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/89), [INI-8](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/90), [INI-12](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/108) | Ensaios em hardware |

<p align="center">Fonte: autoria própria.</p>

Duas regras de trabalho sustentam o resto:

- **Nenhuma classe conversa direto com o ESP-IDF.** Tudo passa pela HAL (*Hardware
  Abstraction Layer*) do firmware, o que permite trocar o sensor real por um de mentira e
  rodar o código no computador. Foi assim que as 8 *issues* de código fecharam antes de o
  hardware funcionar.
- **Valor que depende de ensaio não trava código.** Ele entra marcado `PROVISÓRIO` no
  `config.h`, e o código funciona com qualquer valor razoável. Quando o ensaio sai, muda uma
  linha, não o algoritmo.

## 3. Como funciona

### 3.1 Os três sensores e o cone frontal

Cada sensor cobre uma fatia do cone frontal, como mostra a Tabela 3.

<p align="center"><strong>Tabela 3: Setor de cada sensor.</strong></p>

| Sensor | Setor |
| :--- | :--- |
| ESQ | −37,5° a −12,5° |
| CENTRO | −12,5° a +12,5° |
| DIR | +12,5° a +37,5° |

<p align="center">Fonte: autoria própria.</p>

Os três ficam no **mesmo barramento I²C**, que é um par de fios (SDA e SCL) compartilhado,
onde cada dispositivo tem um endereço.

### 3.2 Inicialização: um endereço para cada um

Os 3 sensores saem de fábrica com o **mesmo endereço**, `0x29`. No mesmo barramento, os três
responderiam juntos e ninguém se entenderia. A solução usa o pino **XSHUT**, que liga e
desliga cada sensor:

1. desliga os 3 (XSHUT em nível baixo);
2. liga só o ESQ e troca o endereço dele para `0x30`;
3. liga o CENTRO e troca para `0x31`;
4. liga o DIR e troca para `0x32`.

Quem faz essa sequência é a classe `ConjuntoSensoresOponente`. **Um sensor que falha não
impede os outros**: ele volta para o estado desligado, porque senão continuaria em `0x29` e
responderia junto com o próximo, e o erro é reportado. Lutar com 2 sensores ou ir para falha
é decisão da frente de Integração, não desta.

### 3.3 Leitura sem travar o laço de combate

O laço principal do robô roda a cada ~10 ms e, nesse tempo, também precisa olhar a borda e
comandar os motores. Uma medida do VL53L1X demora dezenas de milissegundos, então **esperar a
medida ficar pronta deixaria o robô cego para a borda** nesse intervalo.

A leitura é por isso **não bloqueante**: a cada volta, o software pergunta a cada sensor se há
medida nova, lê só quem tem, e quem não tem conserva a última leitura filtrada. Nenhuma
chamada espera o laser.

**Decisão: polling, não interrupção.** O esquemático liga o pino INT de cada sensor, mas o
software lê o indicador de "dado pronto" pelo próprio I²C em vez de usar a linha física. A
informação é exatamente a mesma, o laço visita o sensor mais rápido do que a medida mais
curta possível, e ficam livres 3 interrupções de GPIO. Se um ensaio mostrar atraso, a mudança
é local.

### 3.4 Filtro de ruído e leitura inválida

Cada sensor tem o seu filtro, e ele faz duas coisas, nesta ordem.

**Primeiro valida.** A leitura é recusada se o I²C não respondeu, se o próprio sensor marcou a
medida como ruim (*range status*) ou se o valor está fora da faixa física do sensor. Recusada,
ela sai marcada como inválida e **com distância zero, nunca com uma distância**. É esta regra que
responde ao "comportamento seguro diante de leituras inválidas" exigido pelo desafio.

**Depois filtra**, com a **mediana das últimas 3 leituras boas**. Mediana e não média porque
ela derruba um pico isolado sem o atraso que uma média longa introduziria. Leitura inválida
não entra na janela, para não contaminar as próximas.

Há ainda uma proteção contra dado velho: **depois de 3 falhas seguidas, a janela é
esquecida**. Sem ela, um sensor mudo por um segundo que voltasse lendo 1200 mm faria a mediana
devolver os 200 mm medidos antes do apagão, abaixo do limiar de detecção; ou seja, o robô
atacaria um oponente que não está mais ali. Uma falha isolada não dispara o esquecimento,
porque engasgo de um ciclo é justamente o que a mediana existe para absorver.

### 3.5 Fusão: de três distâncias para uma decisão

A estratégia não quer três distâncias soltas; quer saber **se tem oponente, para que lado e a
que distância**. A fusão junta os três sensores numa `DeteccaoOponente`, com a direção em 5
setores (ESQ, CENTRO_ESQ, CENTRO, CENTRO_DIR, DIR): sensores vizinhos vendo o alvo ao mesmo
tempo indicam que ele está entre os dois. Há ainda um sexto caso, `ESQ_E_DIR`: os dois
laterais veem e o CENTRO não, o que indica um alvo largo bem à frente; a estratégia segue reto. Se nenhum sensor lê menos que o limiar de detecção
(`OPONENTE_DIST_MAX_MM`, hoje 800 mm), não há oponente.

### 3.6 Memória do alvo

Quando o oponente some do cone frontal, o robô precisa saber **para que lado girar**. A
detecção carrega por isso a última direção vista e há quanto tempo o alvo não aparece. Quem
usa esses dois campos é a Estratégia de Combate.

### 3.7 Autoteste no boot e recuperação do barramento

**No boot**, o software confere se os 3 sensores respondem com o identificador certo. O
diagnóstico distingue quatro situações, porque elas pedem providências diferentes. A Tabela 4 mostra o que cada uma significa.

<p align="center"><strong>Tabela 4: Situações do autoteste.</strong></p>

| Situação | Significa |
| :--- | :--- |
| `OK` | respondeu e o identificador bate |
| `SEM_RESPOSTA` | ninguém atendeu: XSHUT baixo, fio solto ou sensor morto |
| `ID_INESPERADO` | atendeu, mas não é o sensor esperado |
| `BARRAMENTO_TRAVADO` | deu timeout: o problema é a linha, não o sensor |

<p align="center">Fonte: autoria própria.</p>

A diferença entre as duas últimas é o ponto: **três sensores mudos não são a mesma coisa que
um barramento preso**. O barramento só é considerado travado com os 3 em timeout: um único
sensor respondendo já prova que a linha anda.

**Barramento travado.** Um impacto pode mexer num fio e deixar o barramento travado, com a
linha SDA presa em nível baixo e nenhum sensor respondendo. Para esse caso, o componente tem
uma rotina de recuperação: ela reinicia o barramento (o que gera os pulsos de clock que soltam
a linha), confere se ele voltou e só então manda reinicializar os sensores, repetindo até 3
vezes. Reinicializar sensor com a linha
ainda presa só gastaria tempo do laço para falhar de novo.

### 3.8 VL53L0X no lugar do VL53L1X

O módulo "VL53L0/1XV2" comprado para repor o sensor morto veio com o chip **VL53L0X**, que tem outro mapa de registradores (índice de 1 byte, endereço no `0x8A`, sem ROI). Com o firmware do VL53L1X, ele só dava medida inválida na bancada e sumia depois da troca de endereço.

O `SensorOponente` passou a descobrir o chip ao ligar, antes de qualquer acesso de 2 bytes: lê o registrador `0xC0` com índice de 1 byte, que é só leitura nos dois chips. Com `0xEE`, usa um driver próprio do VL53L0X (port da biblioteca da Pololu, licença MIT, que segue a API da ST); com qualquer outra resposta, segue como VL53L1X. O autoteste faz a mesma conta e aceita o `0xEE` como `OK`.

Dois ajustes saíram do ensaio de 14/10: o firmware de combate passou a acessar o sensor só **10 ms depois do XSHUT**, como a bancada já fazia, porque o VL53L0X travava o I²C se fosse consultado durante o boot; e o laço passou a fazer **uma transação I²C por sensor** em cada ciclo sem medida nova (a polaridade da interrupção do VL53L1X fica em cache e o dado pronto não é conferido duas vezes), o que trouxe o pico do laço de 13,4 ms para 8,7 ms com os 3 sensores.

## 4. Adequações em relação ao PC1

A Tabela 5 resume as adequações em relação ao PC1.

<p align="center"><strong>Tabela 5: Adequações em relação ao PC1.</strong></p>

| # | Adequação | Por quê |
| :--- | :--- | :--- |
| A1 | A estratégia passou a receber **direção e distância** (`DeteccaoOponente`), e não um `bool` | No diagrama de classes do PC1, `detectarOponente()` devolvia só "tem ou não tem". Sem a direção, o robô não sabe para que lado virar. |
| A2 | Surgiu a classe **`ConjuntoSensoresOponente`**, dona dos 3 sensores | A sequência de XSHUT precisa de alguém que enxergue os três. No `Robo`, ela vazaria detalhe de I²C para a orquestração e não daria para testar. |
| A3 | **Polling** em vez do pino INT | O esquemático ligou os 3 pinos INT, mas o diagrama de protocolos já previa leitura periódica. Ver 3.3. |
| A4 | O filtro virou uma **classe própria, uma por sensor** | No PC1 era um método `filtrarRuido(valor)`. A mediana precisa guardar histórico de cada sensor separadamente. |
| A5 | Métodos de hardware devolvem **`esp_err_t`**, e a distância sai por referência, em **milímetros inteiros** | Regra de código do firmware, e mm inteiro é o que o sensor entrega. O PC1 usava `double` em centímetros. |
| A6 | `SensorOponente` **não guarda mais a distância lida** | A última leitura boa mora no filtro. O PC1 previa um atributo `distanciaCm_` na classe do sensor. |
| A7 | O limiar de detecção saiu do sensor e foi para a **fusão** | O PC1 tinha `distanciaLimiteCm_` por sensor; decidir que há oponente depende dos três. |
| A8 | Nenhuma classe usa tipos do ESP-IDF: tudo passa pela **HAL** | É o que permite rodar o código no computador, sem a placa. Vale para o diagrama inteiro, não só para esta frente. |
| A9 | **Biblioteca escolhida:** ULD API oficial da ST (v3.4.0, BSD-3-Clause), fixada por *commit* e adaptada à HAL | O PC1 não definia a biblioteca. As alternativas avaliadas ou usavam o driver I²C antigo do ESP-IDF, ou gerenciavam o próprio barramento, ou liam a medida sem conferir se ela estava pronta. |
| A10 | O autoteste do oponente é do componente, e o `Robo` só chama | O PC1 punha o autoteste dentro de `Robo::inicializar()`. |
| A11 | **VL53L0X ou VL53L1X** em qualquer posição, descoberto no boot (seção 3.8) | O módulo de reposição veio com o VL53L0X. Sem a detecção, ele ficaria morto e o robô lutaria em modo degradado. |

<p align="center">Fonte: autoria própria.</p>

Essas adequações já estão no [Diagrama de Classes do PC2](diagrama-de-classes.md) (Figura 5, Sensor Inimigo).

## 5. Evidências

### 5.1 Testes no computador

Todo o código da frente roda sem a placa, com os sensores substituídos por um *fake* que
responde pelo I²C como um VL53L1X de verdade. O pipeline repete esses testes a cada *merge
request*. São **101 testes só desta frente**, de um total de 384 no repositório (tag `v0.5-pc2`), divididos como na Tabela 6.

<p align="center"><strong>Tabela 6: Testes em host do Sensor Inimigo.</strong></p>

| Conjunto | Testes | O que prova |
| :--- | ---: | :--- |
| Filtro | 23 | pico isolado some; leitura inválida nunca vira distância; a janela é esquecida depois de um apagão |
| Conjunto dos 3 sensores | 19 | sequência de XSHUT na ordem certa; sensor que falha não impede os outros; leitura não bloqueante |
| Autoteste e recuperação | 17 | sensor ausente é apontado; barramento travado é distinguido de sensor morto; a recuperação reinicializa os sensores |
| Um sensor (`SensorOponente`) | 13 | troca de endereço, "dado pronto" e propagação de erro |
| Fusão | 11 | cada sensor sozinho, pares vizinhos, os dois laterais sem o centro, os três juntos, alvo além do limiar |
| *Fake* do VL53L1X | 7 | o *fake* responde como o sensor real à biblioteca da ST |
| Memória do alvo | 4 | último lado visto e tempo sem ver |
| VL53L0X (!53) | 7 | o chip é reconhecido pelo ID `0xEE`; medida válida, inválida e sem alvo; autoteste sem gravar no L0X; conjunto com L1X nas pontas e L0X no centro |

<p align="center">Fonte: autoria própria.</p>

Além dos testes, o filtro e o autoteste passaram por **análise de mutação**: a implementação
foi quebrada de propósito em 27 pontos diferentes (índice de janela parado, limites trocados,
contador que não zera, verificação removida) e 26 dessas quebras foram detectadas por algum
teste. A única que passa é uma verificação defensiva exigida pela biblioteca, que nenhum teste
consegue separar.

### 5.2 Ensaios em hardware: protótipo de 09/10/2026

Os ensaios rodaram num protótipo em protoboard com ESP32 e módulos TOF400C, com roteiro
registrado no repositório de software (`docs/ensaios/`). Os logs e os vídeos estão nas
[evidências dos protótipos](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/docs/ensaios/evidencias-prototipos.md#protótipo-de-inimigo). A Tabela 7 resume o que foi verificado, e os Vídeos 1 a 3 são desse ensaio.

<p align="center"><strong>Tabela 7: Ensaio de 09/10/2026 no protótipo de inimigo.</strong></p>

| Item verificado | Resultado |
| :--- | :--- |
| Identificador no autoteste | `0xEACC` nos módulos que respondem |
| Endereçamento | ESQ, CENTRO e DIR aparecem como `OK` no boot, cada um no seu endereço (com um módulo bom em cada posição) |
| Detecção por lado | os três lados detectaram o alvo na direção certa, com transição `BUSCA → ATAQUE`, e `ATAQUE → BUSCA` ao retirar o alvo |
| Sensor ausente | o módulo morto é apontado no log e o robô segue em modo degradado, **sem ataque falso** |
| Tempo do laço | média de 3,4 ms com 2 sensores, máximo de 6,9 ms, picos raros de 10,2 a 10,5 ms |
| Timeouts de I²C | nenhum, depois dos ajustes abaixo |

<p align="center">Fonte: autoria própria.</p>

<p align="center"><strong>Vídeo 1: Primeiros testes com os sensores, usando a mão como alvo, com o log completo.</strong></p>

<video controls preload="metadata" style="display:block;margin:0 auto;max-width:100%;width:640px;"><source src="../assets/videos/inimigo-ensaio-mao-09-10.mp4" type="video/mp4"></video>

<p align="center">Fonte: autoria própria.</p>

[Abrir o vídeo](assets/videos/inimigo-ensaio-mao-09-10.mp4)

<p align="center"><strong>Vídeo 2: Objeto preto na frente de cada sensor e dos dois laterais juntos, com o log das leituras.</strong></p>

<video controls preload="metadata" style="display:block;margin:0 auto;max-width:100%;width:640px;"><source src="../assets/videos/inimigo-deteccao-por-lado-09-10.mp4" type="video/mp4"></video>

<p align="center">Fonte: autoria própria.</p>

[Abrir o vídeo](assets/videos/inimigo-deteccao-por-lado-09-10.mp4)

<p align="center"><strong>Vídeo 3: Alvo preto, com as trocas de estado no log.</strong></p>

<video controls preload="metadata" style="display:block;margin:0 auto;max-width:100%;max-height:520px;"><source src="../assets/videos/inimigo-ensaio-alvo-preto-09-10.mp4" type="video/mp4"></video>

<p align="center">Fonte: autoria própria.</p>

[Abrir o vídeo](assets/videos/inimigo-ensaio-alvo-preto-09-10.mp4)

Dois ajustes de parâmetro saíram do ensaio e já estão no `config.h`: o barramento desceu de
400 kHz para **100 kHz** (a 400 kHz não fechava transação na protoboard, com fios longos) e a
espera de boot do sensor subiu de 2 ms para **10 ms**, porque o módulo TOF400C tem regulador
próprio e demora mais que o chip sozinho.

**O ensaio confirmou a correção mais importante do período.** O identificador esperado estava
`0xEEAC`, copiado de um comentário do cabeçalho da ST que é herança do sensor anterior
(VL53L0X). O valor certo é `0xEACC`, do datasheet. Com o valor errado, o autoteste reprovaria
os 3 sensores bons e o robô iria para falha em vez de lutar. A correção foi aplicada em 06/10 e
o `0xEACC` apareceu no log do hardware em 09/10.

### 5.3 Ensaios em hardware: protótipo de 14/10/2026

Mesmo protótipo, com o módulo de reposição (VL53L0X) e o firmware do [!53](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/53). Montagem final: ESQ com o VL53L1X bom, CENTRO com o VL53L1X fraco e DIR com o VL53L0X. Pela Estratégia v1, as laterais são os "olhos de longe" e o centro é a "mira", que só precisa passar dos 300 mm de `DIST_ATAQUE_CENTRO_MM`. Logs e vídeo nas [evidências dos protótipos](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/blob/main/docs/ensaios/evidencias-prototipos.md#protótipo-de-inimigo-com-vl53l0x-1410). A Tabela 8 resume o que foi verificado, e o Vídeo 4 mostra o teste.

<p align="center"><strong>Tabela 8: Ensaio de 14/10/2026 no protótipo de inimigo.</strong></p>

| Item verificado | Resultado |
| :--- | :--- |
| Os 3 sensores juntos | `OK` nos três no boot, com o VL53L0X aparecendo como `id 0x00EE (VL53L0X)` |
| Alcance, com um carro como alvo | ESQ ~1,26 m, DIR (VL53L0X) ~1,29 m e CENTRO ~58 cm. Enquanto veem, os três dão a mesma distância |
| Película | No ESQ, a ~75 cm de uma parede: 3 de 6 medidas válidas com a película e 8 de 8 sem ela |
| Módulo fraco | Trocando ESQ e DIR de lugar, o alcance curto foi junto com o módulo: é do módulo, não da montagem |
| Sensor desconectado com a placa ligada | Declarado morto ~42 ms depois de sumir; o robô seguiu em modo degradado, sem travar o laço |
| Tempo do laço | Média de 2,9 ms e máximo de 8,7 ms, com os 3 sensores |

<p align="center">Fonte: autoria própria.</p>

<p align="center"><strong>Vídeo 4: Os 3 sensores no firmware de combate, com o log no terminal e o alvo na frente.</strong></p>

<video controls preload="metadata" style="display:block;margin:0 auto;max-width:100%;width:640px;"><source src="../assets/videos/inimigo-vl53l0x-14-10.mp4" type="video/mp4"></video>

<p align="center">Fonte: autoria própria.</p>

[Abrir o vídeo](assets/videos/inimigo-vl53l0x-14-10.mp4)

## 6. Documentos Relacionados

- [Detecção do Inimigo](../../PontoDeControle_01/Eletronica-Energia/deteccao_inimigo.md) - posicionamento dos 3 VL53L1X e o cone de 75°.
- [Diagrama de Classes](diagrama-de-classes.md) - as adequações da seção 4, na Figura 5 (Sensor Inimigo).
- [Diagrama de Protocolos de Comunicação](diagrama-protocolos-comunicacao.md) - leitura dos VL53L1X por I²C.
- [Diagrama Funcional / Máquina de Estados](diagrama-maquina-de-estados.md) - estados que a detecção alimenta.
- [Estratégia de Combate v1](estrategia-de-combate-v1.md) - como a detecção vira movimento.

## 7. Referências

1. UNIVERSIDADE DE BRASÍLIA. *Desafio: Sumô de Robôs.* Brasília: Universidade de Brasília, 2026. Disponível em: [Regras do Desafio de Sumô de Robôs](https://drive.google.com/file/d/1H4QkGsBP4QyENfuXMokvxSG20EZYApXl/view?usp=sharing).
2. STMICROELECTRONICS. *VL53L1X - Long distance ranging Time-of-Flight sensor.* Disponível em: [https://www.st.com/en/imaging-and-photonics-solutions/vl53l1x.html](https://www.st.com/en/imaging-and-photonics-solutions/vl53l1x.html).
3. STMICROELECTRONICS. *UM2510: A guide to using the VL53L1X ultra lite driver.* Disponível em: [https://www.st.com/resource/en/user_manual/um2510-a-guide-to-using-the-vl53l1x-ultra-lite-driver-stmicroelectronics.pdf](https://www.st.com/resource/en/user_manual/um2510-a-guide-to-using-the-vl53l1x-ultra-lite-driver-stmicroelectronics.pdf).

## Histórico de Versões

<p align="center"><strong>Tabela 9: Histórico de versões.</strong></p>

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 12/10/2026 | Criação do documento: como a detecção do oponente funciona, adequações em relação ao PC1, evidências de teste em host e do ensaio de 09/10 e pendências | Gustavo Gontijo Lima |
| 1.1 | 13/10/2026 | Recuperação do I²C não ligada ao combate (P7), diagramas do PC2 e link das evidências | Diego Sousa Leite |
| 1.2 | 13/10/2026 | Revisão das pendências | Diego Sousa Leite |
| 1.3 | 14/10/2026 | Total de testes alinhado à tag `v0.3-pc2` (DOC-1) | Gabriel Lima da Silva |
| 1.4 | 17/10/2026 | VL53L0X (3.8 e A11), ensaio de 14/10 com os 3 sensores e pendências revistas (P4 feita) | Diego Sousa Leite |

<p align="center">Fonte: autoria própria.</p>
