# Diagrama de Protocolos de Comunicação

- **Ponto de Controle:** PC1
- **Área:** Software
- **Frente responsável:** Sensor de Borda

**Responsáveis pelo artefato:**

| Integrante | GitLab | Papel neste artefato |
| :--- | :--- | :--- |
| Marco Tulio Soares de Deus | [MarcoTulioSoares](https://gitlab.com/MarcoTulioSoares) | Elaboração do diagrama |
| João Vitor Lopes Ribeiro | [Joa0V](https://gitlab.com/Joa0V) | Elaboração do diagrama |
| João Pedro Ferreira Moraes | [JoaoPedro2206](https://gitlab.com/JoaoPedro2206) | Elaboração do diagrama |
| Diego Sousa Leite | [soousadiegoo](https://gitlab.com/soousadiegoo) | Elaboração do diagrama |

## 1. Introdução

Este artefato apresenta o **Diagrama de Protocolos de Comunicação** do robô de sumô autônomo do Grupo 03: o caminho completo que a informação percorre no sistema embarcado, desde o sinal elétrico que chega de um sensor até o comando que sai para um motor.

Um firmware não é um bloco único. É um conjunto de partes que precisam trocar informação entre si, e que na ponta conversam com dispositivos físicos. O diagrama responde, para cada troca, a três perguntas ao mesmo tempo — **quem fala com quem**, **que dado trafega** e **por qual mecanismo**.

O terceiro item é o que justifica um diagrama próprio, e ele tem duas naturezas distintas:

- **Entre componentes de software**, o mecanismo é a forma de execução: uma chamada direta de método, que devolve o resultado na hora, ou uma comunicação que atravessa contextos de execução, quando um evento de hardware interrompe o fluxo normal.
- **Entre software e hardware**, o mecanismo é o protocolo elétrico: GPIO digital, GPIO com modulação por largura de pulso, ou barramento I²C.

Este é também o ponto que separa este artefato do [Diagrama de Classes](diagrama-de-classes.md): lá está a **estrutura** do firmware — quem contém quem, com quais atributos e métodos —; aqui está o **fluxo e o mecanismo** — quem chama quem, e como.

Conforme a divisão de responsabilidades do *Planejamento da Equipe de Software — Sumô de Robôs*, a construção deste diagrama coube à frente **Sensor de Borda**, com a orientação de mapear a comunicação de **todo o sistema**, e não apenas da detecção de borda.

## 2. Metodologia

O diagrama foi elaborado na ferramenta [draw.io](https://app.diagrams.net/), com arquivo-fonte editável versionado junto a esta documentação.

Os componentes de software representados são as classes definidas no [Diagrama de Classes](diagrama-de-classes.md), agrupadas pelo **contexto de execução** em que rodam — contexto de interrupção ou laço de controle. Os dispositivos físicos ficam nas bordas, agrupados pelo papel que exercem: operação, sensoriamento, atuação e sinalização de status. Esse arranjo é a decisão de layout mais importante do diagrama: coloca o software no centro e torna visível, de relance, tanto quais comunicações atravessam contextos quanto onde o firmware encosta no mundo físico.

A notação usa três tipos de traço, conforme a legenda do próprio diagrama:

| Traço | Significado |
| :--- | :--- |
| Linha contínua preta | **Chamada síncrona de método** — quem chama para e espera o retorno; tudo acontece na mesma linha de execução, na ordem escrita no código |
| Linha tracejada | **Comunicação entre contextos de execução** — um evento de hardware interrompe o fluxo normal, e o dado é entregue ao laço para tratamento posterior |
| Linha contínua roxa | **Sinal elétrico** entre o microcontrolador e um dispositivo físico, anotado com o protocolo utilizado |

Por decisão de escopo, o diagrama **não registra a primitiva concreta** de sincronização entre contextos (flag protegida, fila do FreeRTOS ou notificação de task), nem assinaturas de funções da API do ESP-IDF, nem parâmetros de dimensionamento. No PC1 não há código escrito, e fixar esses detalhes seria apresentar como decidido o que só será definido na Fase 3 do projeto. O diagrama registra o **mecanismo**, que já decorre da arquitetura e pode ser sustentado hoje; a primitiva fica para a implementação.

## 3. Desenvolvimento

### 3.1 Diagrama

![Diagrama de protocolos de comunicação: dispositivos de hardware nas bordas, rotinas de interrupção e as classes Robo, SensorBorda, SensorOponente, EstrategiaCombate, Motor e Led no laço de controle](assets/diagrama-protocolos-software.png)

<p align="center"><strong>Figura 1</strong> — Protocolos de comunicação entre os componentes de software e destes com o hardware</p>

[Abrir imagem em tamanho original](assets/diagrama-protocolos-software.png) · [Arquivo-fonte editável (diagrams.net)](assets/diagrama-protocolos-software.drawio) · [Ver pasta de assets no GitLab](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/projeto-grupo-03/-/tree/main/docs/PontoDeControle_01/Software/assets)

### 3.2 Componentes

**Contexto de interrupção** — rotinas curtas, disparadas por eventos de hardware, que interrompem o que estiver em andamento:

| Componente | Papel |
| :--- | :--- |
| ISR de borda (4×) | Uma rotina por posição do chassi — frente-esquerda, frente-direita, traseira-esquerda, traseira-direita. Registra qual posição encontrou o limite da arena |
| ISR do botão de partida | Evento único por round. Registra o acionamento manual que dá início à contagem de partida |

**Laço de controle** — os componentes de software do firmware, todos executando sequencialmente:

| Componente | Papel |
| :--- | :--- |
| `Robo` | Laço de controle. Único componente que comanda atuadores |
| `SensorBorda` | Guarda a posição detectada até que o laço trate a ocorrência |
| `SensorOponente` | Mede a distância até o adversário e filtra o ruído da leitura |
| `EstrategiaCombate` | Decide o movimento a partir das detecções, sem acessar hardware |
| `Motor` (2×) | Tração diferencial |
| `Led` (2×) | Sinalização de estado |

Nenhum componente de software aqui é novo: cada caixa corresponde a uma classe já especificada no [Diagrama de Classes](diagrama-de-classes.md), e cada seta a uma chamada que já existe na assinatura dessas classes.

**Hardware** — os dispositivos físicos, agrupados pelo papel:

| Grupo | Dispositivo |
| :--- | :--- |
| Operação | Botão de partida **R13-507** |
| Sensores | 4 × sensor de borda **TCRT5000**; 3 × sensor de distância por tempo de voo **VL53L1X** |
| Atuadores | 2 × driver ponte H **BTS7960** |
| Status | LED vermelho (espera) e LED verde (combate iniciado) |

### 3.3 As comunicações entre componentes de software

| Origem | Destino | O que trafega | Mecanismo |
| :--- | :--- | :--- | :--- |
| ISR de borda (4×) | `SensorBorda` | Qual posição do chassi detectou a borda | Entre contextos |
| ISR do botão de partida | `Robo` | Acionamento do botão — evento único por round | Entre contextos |
| `Robo` | `SensorBorda` | Consulta de detecção → lado detectado; e limpeza da detecção após a manobra | Chamada síncrona |
| `Robo` | `SensorOponente` | Pedido de leitura filtrada → distância e presença do oponente | Chamada síncrona |
| `Robo` | `EstrategiaCombate` | Detecções apuradas — se há oponente e de que lado está a borda | Chamada síncrona |
| `EstrategiaCombate` | `Robo` | `ComandoMovimento` — as velocidades a aplicar em cada lado da tração | Retorno da chamada |
| `Robo` | `Motor` (2×) | Sentido, potência, parada e desabilitação | Chamada síncrona |
| `Robo` | `Led` (2×) | Estado de sinalização — vermelho na espera, verde no combate | Chamada síncrona |

Duas propriedades da arquitetura ficam visíveis de imediato.

A primeira é que **`Robo` é o único componente que comanda atuadores**. Nenhuma outra classe escreve em `Motor` ou `Led` — nem mesmo `EstrategiaCombate`, que decide o movimento mas apenas devolve o comando, sem executá-lo. Isso concentra em um único ponto a responsabilidade de parar e desabilitar os motores diante de uma falha, que é o comportamento exigido pelo estado `PARADA_SEGURA` da [Máquina de Estados](diagrama-maquina-de-estados.md).

A segunda é que `EstrategiaCombate` não conhece nenhum outro componente. Recebe dois valores simples, devolve um comando e não guarda nada — não acessa sensor, não escreve em atuador, não altera estado. É a única parte do firmware que pode ser exercitada inteiramente com valores escritos à mão, sem robô montado.

### 3.4 Os dois caminhos assíncronos

Num firmware embarcado há apenas duas formas de uma parte comunicar-se com outra. Na **chamada síncrona**, quem chama para, espera e recebe o retorno — tudo acontece em uma única linha de execução, na ordem escrita no código. Na **comunicação entre contextos**, algo acontece *quando ninguém pediu*: um evento de hardware dispara uma interrupção, o processador abandona o que estava fazendo, executa a rotina de atendimento e retorna. A partir daí existem duas linhas de execução e um dado compartilhado entre elas.

A distinção importa porque é nos pontos assíncronos que se concentram os riscos de projeto — condição de corrida, evento perdido, leitura de valor pela metade. Mapeá-los explicitamente é o que permite tratá-los com cuidado proporcional.

No firmware do robô existem **exatamente dois**:

| Caminho | Por que é assíncrono |
| :--- | :--- |
| Detecção de borda, vinda dos TCRT5000 | A borda pode aparecer a qualquer instante, inclusive durante um ataque em curso. Esperar o laço chegar na vez de consultar o sensor custaria latência — e latência, aqui, é derrota imediata |
| Acionamento do botão de partida R13-507 | No estado `ESPERA` o robô aguarda por tempo indeterminado, sem nenhuma outra tarefa a executar. A interrupção evita consultar repetidamente um pino que muda uma única vez por round, e mantém um mecanismo único de percepção de evento externo — o mesmo já usado pelos sensores de borda |

Todas as demais comunicações são síncronas, dentro do laço de controle. Essa é uma afirmação forte sobre a arquitetura: o firmware é um laço sequencial e previsível, com dois pontos de entrada assíncronos bem delimitados, e nenhum outro.

Dos dois, o da borda é o crítico. A rotina de interrupção **não executa a manobra de fuga** — ela apenas registra em `SensorBorda` qual posição detectou, e o laço trata em seguida. Manter a rotina curta é o que permite que ela responda com latência mínima. E a decisão que o laço toma a partir desse registro tem **prioridade sobre o ataque**: conforme a transição T09 da [Máquina de Estados](diagrama-maquina-de-estados.md), uma detecção de borda interrompe inclusive um `ATAQUE` em curso e leva a `FUGA_BORDA`. Empurrar o adversário é a condição de vitória, mas sair da tábua é derrota imediata — os dois desfechos não são simétricos, e a arquitetura reflete essa assimetria desde o nível da interrupção.

### 3.5 As interfaces com o hardware

Nas bordas do diagrama estão as ligações elétricas entre o microcontrolador e os dispositivos físicos, cada uma anotada com o protocolo utilizado:

| Dispositivo | Componente de software | Protocolo | Sentido |
| :--- | :--- | :--- | :--- |
| Botão de partida R13-507 | ISR do botão de partida | GPIO digital | Entrada |
| 4 × TCRT5000 | ISR de borda | GPIO digital | Entrada |
| 3 × VL53L1X | `SensorOponente` | I²C | Bidirecional |
| 2 × BTS7960 (driver ponte H) | `Motor` | GPIO com PWM | Saída |
| LED vermelho e LED verde | `Led` | GPIO digital | Saída |

Note a coerência entre o protocolo e a natureza do dado. A detecção de borda usa GPIO digital com interrupção porque precisa ser percebida **no instante em que ocorre** — é o caminho mais direto e de menor latência disponível. O botão de partida usa o mesmo caminho por outra razão: o robô aguarda ocioso no estado `ESPERA`, e a interrupção poupa consulta repetida a um pino que muda uma vez por round. A leitura de distância, que exige configurar o sensor e receber um valor de volta, usa um barramento **bidirecional**, o I²C. E o comando de velocidade dos motores, que é uma grandeza contínua e não um evento, usa modulação por largura de pulso.

`Motor`, `Led`, `SensorBorda` e `SensorOponente` são a fronteira do firmware com o hardware: cada uma encapsula o acesso ao periférico correspondente, de modo que nenhum outro componente do software precise conhecer pinos ou protocolos elétricos. `Robo` comanda `Motor` por chamada de método; é `Motor` quem escreve no periférico.

Essa separação é o que dá longevidade ao diagrama. Trocar o sensor de distância ou o driver de motor altera a implementação interna dessas quatro classes e as anotações de protocolo nas bordas, mas não altera nenhuma seta do núcleo de software.

## 4. Conclusão

O artefato especifica, para o PC1, como a informação circula no sistema embarcado, em duas camadas.

Entre os **componentes de software**, sustenta uma afirmação verificável sobre a arquitetura: das oito comunicações internas, **seis são chamadas síncronas** dentro do laço de controle e apenas **duas são assíncronas** — a detecção de borda e o acionamento do botão de partida, ambas chegando por interrupção. Delimitar esses dois pontos é o que permite tratá-los com o cuidado que exigem, e é onde se apoia a prioridade da borda sobre o ataque. O diagrama também fixa que `Robo` é o único componente autorizado a comandar atuadores, concentrando em um ponto único a responsabilidade de parar o robô diante de falha.

Entre **software e hardware**, especifica cinco interfaces e o protocolo de cada uma, com a escolha de protocolo coerente com a natureza do dado: GPIO com interrupção para eventos, I²C para leitura configurável, PWM para grandeza contínua. Essa camada é o contrato de integração com as áreas de Eletrônica e Energia para a Fase 3 do projeto.

Todo elemento de software representado deriva de artefatos já entregues: os componentes vêm do [Diagrama de Classes](diagrama-de-classes.md) e a prioridade da borda, da [Máquina de Estados](diagrama-maquina-de-estados.md). Nenhuma decisão de implementação foi antecipada.

## 5. Documentos Relacionados

- [Diagrama de Classes](diagrama-de-classes.md) — estrutura das classes que aqui aparecem se comunicando.
- [Diagrama Funcional / Máquina de Estados](diagrama-maquina-de-estados.md) — comportamento que essas comunicações produzem ao longo do round.
- [Diagrama de Casos de Uso](diagrama-casos-de-uso.md) — funcionalidades realizadas por esses componentes.
- [Software — PC1](index.md) — índice dos artefatos da área.

## 6. Referências

1. ESPRESSIF SYSTEMS. *ESP-IDF Programming Guide.* Disponível em: [https://docs.espressif.com/projects/esp-idf/en/stable/](https://docs.espressif.com/projects/esp-idf/en/stable/).
2. STMICROELECTRONICS. *VL53L1X — Long distance ranging Time-of-Flight sensor.* Disponível em: [https://www.st.com/en/imaging-and-photonics-solutions/vl53l1x.html](https://www.st.com/en/imaging-and-photonics-solutions/vl53l1x.html).
3. INFINEON TECHNOLOGIES. *BTS7960 — High Current PN Half Bridge.* Disponível em: [https://www.infineon.com/](https://www.infineon.com/).
4. UNIVERSIDADE DE BRASÍLIA. *Desafio: Sumô de Robôs.* Brasília: Universidade de Brasília, 2026. Disponível em: [Regras do Desafio de Sumô de Robôs](https://drive.google.com/file/d/1H4QkGsBP4QyENfuXMokvxSG20EZYApXl/view?usp=sharing).
5. UNIVERSIDADE DE BRASÍLIA. *Plano de ensino: Projeto Integrador 2 - FGA0250, semestre 2026.2.* Brasília: Universidade de Brasília, 2026. Disponível em: [Plano de ensino PI2](https://drive.google.com/file/d/1yDFsERKb-zhfEwyTV8nZBif9z-dP4Jpj/view?usp=sharing).
6. GRUPO 03 - PROJETO INTEGRADOR 2. *Planejamento de Equipe de Software — Sumô de Robôs.* Brasília, 2026.

## Histórico de Versões

| Versão | Data | Descrição | Autor |
| :----: | :--- | :--- | :--- |
| 1.0 | 10/09/2026 | Elaboração do Diagrama de Protocolos de Comunicação e publicação do artefato | Marco Tulio Soares de Deus, João Vitor Lopes Ribeiro, João Pedro Ferreira Moraes, Diego Sousa Leite |
| 1.1 | 11/09/2026 | Imagem e arquivo-fonte movidos para uma pasta `assets/` local da área (antes em `docs/assets/`); adição do link para a pasta de assets no GitLab | Arthur Carvalho Leite |
