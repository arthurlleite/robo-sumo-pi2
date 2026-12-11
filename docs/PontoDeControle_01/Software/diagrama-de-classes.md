# Diagrama de Classes

- **Ponto de Controle:** PC1
- **Área:** Software
- **Frente responsável:** Controle do Motor

**Responsáveis pelo artefato:**

| Integrante | GitLab | Papel neste artefato |
| :--- | :--- | :--- |
| Gabriel Lima da Silva | [gabriel-lima258](https://gitlab.com/gabriel-lima258) | Elaboração do diagrama |
| Gabriel Soares dos Anjos | [SAnjos3](https://gitlab.com/SAnjos3) | Elaboração do diagrama |
| Letícia Torres Soares Martins | [leticiatmartins](https://gitlab.com/leticiatmartins) | Elaboração do diagrama |
| Diego Sousa Leite | [soousadiegoo](https://gitlab.com/soousadiegoo) | Revisão técnica |

## 1. Introdução

Este artefato apresenta o **Diagrama de Classes** do firmware do robô de sumô autônomo do Grupo 03. Se o [Diagrama de Casos de Uso](diagrama-casos-de-uso.md) define *o que* o sistema faz, este diagrama define **como esse comportamento é organizado em código**: quais classes existem, o que cada uma guarda, o que cada uma sabe fazer e como elas se compõem.

A decisão de projeto que sustenta todo o diagrama é a adotada no planejamento da área de Software: o firmware será escrito em **C++ sobre o framework ESP-IDF**, com forte uso de **orientação a objetos para mapear o hardware**. Na prática, isso significa que cada periférico físico do robô — motor, LED, sensor de borda, sensor de distância — vira uma classe, e o acesso a registradores e drivers do ESP-IDF fica encapsulado dentro dela. O restante do sistema conversa com objetos, não com pinos.

Conforme a divisão de responsabilidades do *Planejamento da Equipe de Software — Sumô de Robôs*, a construção deste diagrama coube à frente **Controle do Motor**, com a orientação de mapear a estrutura orientada a objetos de **todo o firmware**, e não apenas da camada de atuação.

## 2. Metodologia

O diagrama foi elaborado na ferramenta [Lucidchart](https://www.lucidchart.com/), na notação **UML 2.5 de Classes** — diferente dos demais diagramas desta área, produzidos no draw.io. Cada classe é representada em três compartimentos — nome, atributos e operações — com os qualificadores de visibilidade `-` (privado) e `+` (público).

Além da notação UML, foram adotadas as convenções abaixo, herdadas do estilo de código C++ do projeto e das APIs do ESP-IDF:

| Convenção | Significado |
| :--- | :--- |
| Sufixo `_` nos atributos (`potencia_`, `estado_`) | Marca atributo de instância privado — padrão de nomenclatura adotado pelo time para o firmware. |
| Tipo de retorno `esp_err_t` | Tipo de erro padrão do ESP-IDF. Todo método que conversa com hardware devolve um código de erro em vez de lançar exceção, permitindo tratar falhas de inicialização sem custo de *exceptions* no embarcado. |
| Tipo `gpio_num_t` | Enumeração do ESP-IDF que identifica um pino físico do microcontrolador. |
| Tipo `mcpwm_timer_handle_t` | Handle do periférico **MCPWM** do ESP32, usado para gerar os sinais PWM que controlam a velocidade dos motores. |
| Método de tratamento de interrupção (`tratarInterrupcao()`) | *Interrupt Service Routine* — rotina executada em contexto de interrupção, com restrições de tempo e de chamadas permitidas. |
| `volatile` em atributo | Sinaliza que o valor pode ser alterado fora do fluxo normal de execução (dentro de uma ISR), impedindo que o compilador otimize a leitura. |

A legenda do próprio diagrama fixa a leitura dos relacionamentos:

| Símbolo | Relacionamento | Leitura |
| :--- | :--- | :--- |
| Linha com losango preenchido (◆) | **Composição** (relação todo-parte) | O todo contém e controla a parte; a parte não existe sem o todo. O losango fica sempre do lado do todo. |
| Linha tracejada com seta | **Dependência** (usa / depende) | Uma classe usa a outra temporariamente, sem ser sua proprietária. |
| Números nas pontas (`1`, `2`, `4`) | **Multiplicidade** | Quantidade de instâncias envolvidas em cada ponta da relação. |

## 3. Desenvolvimento

### 3.1 Diagrama

![Diagrama de Classes do firmware do robô, com a classe Robo ao centro compondo Motor, Led, SensorBorda, SensorOponente e EstrategiaCombate, além da enumeração EstadoRobo](assets/diagrama-de-classes.png)

<p align="center"><strong>Figura 1</strong> — Diagrama de Classes do firmware do Robô de Sumô Autônomo</p>

[Abrir imagem em tamanho original](assets/diagrama-de-classes.png) · [Ver pasta de assets no GitLab](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/projeto-grupo-03/-/tree/main/docs/PontoDeControle_01/Software/assets)

Este diagrama foi feito no Lucidchart (sem arquivo-fonte local versionado); os demais diagramas de Software têm o `.drawio` editável na pasta de assets acima.

### 3.2 Visão geral da arquitetura

O diagrama é organizado em torno de uma classe central e três camadas:

| Camada | Classes | Papel |
| :--- | :--- | :--- |
| **Orquestração** | `Robo` | Dona de todos os periféricos e do estado corrente. É o ponto único onde o comportamento do robô é coordenado. |
| **Decisão** | `EstrategiaCombate`, `ComandoMovimento`, `EstadoRobo` | Separa a *política* de combate (o que fazer diante do que os sensores leem) do *mecanismo* (como acionar o hardware). |
| **Abstração de hardware** | `Motor`, `Led`, `SensorBorda`, `SensorOponente` | Encapsulam o acesso ao ESP-IDF. Cada classe conhece seus pinos e seus periféricos, e mais nada do sistema. |
| **Vigilância** | `TemporizadorSeguranca` | Verifica se o laço de controle continua progredindo dentro do prazo esperado. |

O ganho dessa separação é direto para o trabalho em paralelo previsto no planejamento: as frentes **Controle do Motor**, **Sensor de Borda** e **Sensor Inimigo** desenvolvem suas classes de forma independente, e a frente de **Integração** as unifica sob `Robo` sem precisar alterar o código interno de cada uma.

### 3.3 Classe `Robo` — orquestração

Classe central do firmware. Agrega todos os periféricos por composição, guarda o estado corrente e expõe os comandos de movimento de alto nível.

**Atributos**

| Atributo | Tipo | Descrição |
| :--- | :--- | :--- |
| `motorEsquerdo_` / `motorDireito_` | `Motor` | Os dois motores de tração, controlados de forma independente — é a diferença de velocidade entre eles que produz as curvas. |
| `ledVermelho_` / `ledVerde_` | `Led` | Sinalizadores de estado exigidos pelas regras: vermelho na espera, verde no combate. |
| `sensorBorda_` | `SensorBorda` | Conjunto de sensores de detecção do limite da arena. |
| `sensorOponente_` | `SensorOponente` | Conjunto de sensores de detecção do adversário. |
| `estrategia_` | `EstrategiaCombate` | Objeto que decide o próximo estado a partir das leituras dos sensores. |
| `estado_` | `EstadoRobo` | Estado corrente da máquina de estados. |
| `atrasoPartidaMs_` | `uint32_t = 5000` | Atraso obrigatório de partida, já inicializado em **5000 ms** — a materialização em código da regra dos 5 ± 0,2 s. |

**Operações**

| Operação | Retorno | Descrição |
| :--- | :--- | :--- |
| `inicializar()` | `esp_err_t` | Inicializa todos os periféricos agregados e executa o autoteste. Um retorno diferente de `ESP_OK` leva o robô ao estado `FALHA`. |
| `ativar()` | `void` | Dispara a sequência de partida a partir do acionamento do botão. |
| `executar()` | `void` | Laço principal do firmware: lê sensores, consulta a estratégia e aplica a ação correspondente ao estado corrente. |
| `avancar(potencia)` | `void` | Aciona ambos os motores para frente. |
| `virarEsquerda(potencia)` / `virarDireita(potencia)` | `void` | Aciona os motores em sentidos ou potências distintos para girar o robô. |
| `recuar(potencia)` | `void` | Aciona ambos os motores para trás — base da manobra de fuga da borda. |
| `parar()` | `void` | Zera a potência dos motores. |
| `mudarEstado(novoEstado)` | `void` | Executa a transição de estado, atualizando `estado_` e a sinalização por LED. |
| `entrarParadaSegura()` | `void` | Leva o robô ao estado `PARADA_SEGURA`: motores parados **e** desabilitados. |
| `checarFalha()` | `bool` | Avalia, a cada iteração, se alguma condição de falha está presente — inclusive a expiração do temporizador de segurança. É a origem da transição T11 da [Máquina de Estados](diagrama-maquina-de-estados.md). |

O parâmetro `potencia: int` presente nos comandos de movimento é um **percentual**, e não um valor bruto de PWM — a conversão para o *duty cycle* real fica confinada em `Motor::aplicarPwm()`.

### 3.4 Classe `Motor` — atuação

Abstrai um motor DC acionado por driver de ponte H, escondendo o periférico MCPWM do ESP32.

**Atributos:** `pinoPwmDireito_`, `pinoPwmEsquerdo_`, `pinoHabilitaDireito_`, `pinoHabilitaEsquerdo_` (`gpio_num_t`), `potencia_` (`int`) e `habilitado_` (`bool`).

Os **quatro pinos por motor** correspondem diretamente ao driver de ponte H BTS7960: dois sinais de PWM (um por sentido de rotação) e dois sinais de habilitação, conforme a interface registrada no [Diagrama de Protocolos de Comunicação](diagrama-protocolos-comunicacao.md).

**Operações**

| Operação | Retorno | Descrição |
| :--- | :--- | :--- |
| `inicializar(relogio)` | `esp_err_t` | Configura os GPIOs e vincula o motor a um `mcpwm_timer_handle_t`. Receber o *timer* como parâmetro — em vez de criá-lo internamente — permite que os dois motores compartilhem a mesma base de tempo e girem em sincronia. |
| `definirPotencia(percentual)` | `esp_err_t` | Ajusta a potência sem alterar o sentido de rotação. |
| `girarParaFrente(potencia)` / `girarParaTras(potencia)` | `esp_err_t` | Define sentido e potência em uma única chamada. |
| `parar()` | `esp_err_t` | Zera a potência, mantendo o motor habilitado. |
| `habilitar()` / `desabilitar()` | `void` | Atuam sobre os pinos de habilitação do driver. `desabilitar()` é o que garante que, em `PARADA_SEGURA`, o motor não volte a girar por ruído ou por um comando residual. |
| `aplicarPwm(percentual)` | `esp_err_t` | **Privado.** Único ponto do firmware que converte percentual em *duty cycle* e escreve no periférico. |

A distinção entre `parar()` e `desabilitar()` é intencional e tem consequência de segurança: parar apenas zera a referência de velocidade; desabilitar corta a habilitação do driver.

### 3.5 Classe `Led` — sinalização

A menor classe do diagrama, e proposital: encapsula um único pino de saída digital.

**Atributos:** `pino_` (`gpio_num_t`), `cor_` (`CorLed`) e `ligado_` (`bool`).
**Operações:** `inicializar()` (`esp_err_t`), `ligar()`, `desligar()` e `definirEstado(ligado: bool)`.

`definirEstado(bool)` existe ao lado de `ligar()`/`desligar()` para permitir escrever a sinalização de forma declarativa a partir do estado corrente — por exemplo, `ledVerde_.definirEstado(estado_ == EstadoRobo::BUSCA)` — em vez de espalhar condicionais pelo código de transição.

### 3.6 Classe `SensorBorda` — percepção por interrupção

Responsável pela detecção do limite da arena, que é o requisito de **menor latência** do sistema: uma detecção tardia significa derrota imediata do round. Por isso esta classe é a única do diagrama construída em torno de interrupções.

Cada instância vigia **um** sensor: recebe no construtor o pino e a posição do chassi que representa. Essa é a razão de a multiplicidade ser 4 — quatro objetos, um por posição. A alternativa, de uma única classe com um método de tratamento por canto, faria cada um dos quatro objetos carregar três métodos que nunca usaria.

**Atributos**

| Atributo | Tipo | Descrição |
| :--- | :--- | :--- |
| `pino_` | `gpio_num_t` | Pino de leitura deste sensor. |
| `posicao_` | `LadoBorda` | Posição do chassi que esta instância vigia, fixada na construção do objeto. É o que permite saber **onde** a borda foi encontrada. |
| `interrupcaoAtiva_` | `volatile bool` | *Flag* escrita dentro da ISR e lida no laço principal. O `volatile` é obrigatório aqui: sem ele, o compilador pode otimizar a leitura no laço e a detecção nunca ser percebida. |

**Operações**

| Operação | Retorno | Descrição |
| :--- | :--- | :--- |
| `SensorBorda(pino, posicao)` | — | Construtor. Recebe o pino e a posição do chassi, deixando cada instância responsável por um único sensor. |
| `inicializar()` | `esp_err_t` | Configura o GPIO como entrada e registra a rotina de interrupção. |
| `detectarBorda()` | `bool` | Consultado pelo laço principal para saber se há detecção pendente. |
| `limparDeteccao()` | `void` | Rearma a detecção após a manobra de fuga ser concluída. |
| `tratarInterrupcao(arg: void*)` | `void` | **Privado e `static`.** É o *handler* efetivamente registrado no driver GPIO do ESP-IDF, que só aceita ponteiro para função livre; o `void* arg` carrega o ponteiro da instância, permitindo à função estática despachar para o objeto correto. Esse é o padrão clássico de ponte entre a API C do ESP-IDF e o código C++ orientado a objetos. |

### 3.7 Classe `SensorOponente` — percepção do adversário

Abstrai a medição de distância até o oponente.

**Atributos:** `distanciaCm_` (`double`) — última leitura —, `distanciaLimiteCm_` (`double`) — limiar a partir do qual o alvo é considerado detectado —, `xshutPin_` (`gpio_num_t`) e `enderecoI2c_` (`uint8_t`).

Os dois últimos existem porque os três sensores compartilham o mesmo barramento I²C e saem de fábrica com o mesmo endereço. O pino **XSHUT** permite manter um sensor desligado enquanto os outros são configurados, de modo que cada um receba no *boot* um `enderecoI2c_` próprio. Sem isso, os três não conseguiriam conviver no mesmo par de linhas.

**Operações**

| Operação | Retorno | Descrição |
| :--- | :--- | :--- |
| `inicializar()` | `esp_err_t` | Configura o sensor e o barramento de comunicação. |
| `ler()` | `LeituraSensor` | Leitura bruta do sensor. |
| `medirDistanciaCm()` | `double` | Converte a leitura em distância em centímetros. |
| `detectarOponente()` | `bool` | Compara a distância medida com `distanciaLimiteCm_` e devolve a decisão. |
| `filtrarRuido(valor)` | `double` | Filtragem das leituras. É o método que atende diretamente à orientação do planejamento de *"filtrar ruídos para garantir comportamento seguro"*: sem filtro, uma única leitura espúria pode disparar um ataque contra o vazio — ou, pior, contra a saída da arena. |

Note a assimetria de projeto entre os dois sensores: a borda é tratada por **interrupção** (evento raro, crítico, exige latência mínima) e o oponente por **consulta periódica com filtragem** (leitura contínua, tolerante a alguns milissegundos de atraso, mas sensível a ruído).

### 3.8 Enumeração `EstadoRobo` e classe `EstrategiaCombate`

A enumeração `EstadoRobo` define os oito estados possíveis do firmware:

`INICIALIZACAO` · `ESPERA` · `ATRASO_PARTIDA` · `BUSCA` · `ATAQUE` · `FUGA_BORDA` · `PARADA_SEGURA` · `FALHA`

Os oito valores correspondem, um a um, aos oito estados desenhados no [Diagrama Funcional / Máquina de Estados](diagrama-maquina-de-estados.md) — a enumeração é o ponto de contato formal entre os dois artefatos, e essa correspondência exata permite verificar que nenhum estado existe em um sem existir no outro.

`EstrategiaCombate` concentra a política de combate, isolada do acionamento de hardware:

| Membro | Tipo / Retorno | Descrição |
| :--- | :--- | :--- |
| `velocidadeBusca_` | `int` | Potência aplicada durante a varredura. |
| `velocidadeAtaque_` | `int` | Potência aplicada no empurrão — tipicamente maior que a de busca. |
| `duracaoFugaMs_` | `uint32_t` | Duração da manobra de recuo e reorientação. |
| `decidirMovimento(oponenteDetectado, borda)` | `ComandoMovimento` | Recebe duas informações já apuradas — se há oponente e de que lado está a borda — e devolve o comando de movimento correspondente. |

`ComandoMovimento` é o objeto devolvido por essa decisão, e carrega apenas `velocidadeDireita` e `velocidadeEsquerda`: as duas grandezas que descrevem qualquer manobra de uma plataforma de tração diferencial. Avançar, girar no próprio eixo e recuar são todos casos particulares de um par de velocidades.

Duas características fazem dessa a classe mais fácil de testar do firmware. Ela **não acessa hardware** — recebe um `bool` e um `LadoBorda`, não os objetos de sensor — e **não altera estado algum**: devolve um valor e nada mais. Dá para exercitar toda a política de combate com valores de entrada escritos à mão, sem robô montado.

Essa é também a razão de a estratégia não comandar o robô diretamente. Se ela recebesse `Robo` para executar as manobras, as duas classes ficariam mutuamente dependentes: `Robo` contém `EstrategiaCombate`, e a estratégia passaria a depender de `Robo`. Devolver um comando em vez de executá-lo elimina esse acoplamento — a estratégia decide, `Robo` executa —, e mantém toda mudança de estado concentrada em um lugar só.

### 3.9 Classe `TemporizadorSeguranca` — vigilância do laço

Atende ao **temporizador de segurança** exigido pela Tabela 4.3 das regras do desafio, ao lado da máquina de estados, do tratamento de falhas e da parada pela chave geral.

**Atributos:** `limiteMs_` (`uint32_t`) — prazo máximo tolerado entre dois sinais — e `ultimoSinalMs_` (`uint32_t`) — instante do último sinal recebido.

**Operações**

| Operação | Retorno | Descrição |
| :--- | :--- | :--- |
| `alimentar()` | `void` | Registra que o laço de controle completou mais uma iteração. Chamado a cada volta de `Robo::executar()`. |
| `expirou()` | `bool` | Informa se o prazo foi ultrapassado desde o último sinal. Consultado por `Robo::checarFalha()`. |

O funcionamento é o de um cão de guarda: enquanto o laço roda normalmente, ele é alimentado e nunca expira. Se uma iteração demora mais que `limiteMs_` — por um sensor que parou de responder ou uma operação que travou e voltou —, `expirou()` passa a devolver verdadeiro, `checarFalha()` percebe e o robô vai para `PARADA_SEGURA`.

!!! note "Alcance deste temporizador"
    Por ser verificado pelo próprio laço de controle, ele detecta **lentidão e travamentos que se resolvem**, mas não o caso em que o laço para de executar definitivamente — nessa situação ninguém chegaria a chamar `expirou()`. A cobertura desse cenário depende de um mecanismo fora do firmware: o temporizador de hardware do microcontrolador, associado a pinos de habilitação do driver de motor em nível baixo por padrão na inicialização, de modo que os motores parem por via elétrica. Essa parte é objeto de definição conjunta com a área de Eletrônica.

### 3.10 Relacionamentos e multiplicidades

| Origem | Relacionamento | Destino | Multiplicidade | Leitura |
| :--- | :--- | :--- | :--- | :--- |
| `Robo` | Composição | `Motor` | 1 ◆—— 2 | Um robô possui exatamente dois motores de tração — tração diferencial. |
| `Robo` | Composição | `Led` | 1 ◆—— 2 | Dois LEDs: vermelho (espera) e verde (combate). |
| `Robo` | Composição | `SensorBorda` | 1 ◆—— 4 | Quatro sensores de borda, um por posição do chassi — cada instância construída com seu pino e sua posição. |
| `Robo` | Composição | `SensorOponente` | 1 ◆—— 3 | Três sensores de distância, cobrindo frente e laterais. |
| `Robo` | Composição | `EstrategiaCombate` | 1 ◆—— 1 | O robô possui uma única estratégia ativa. |
| `Robo` | Composição | `TemporizadorSeguranca` | 1 ◆—— 1 | Um único temporizador vigiando o laço de controle. |
| `Robo` | Dependência (*usa*) | `EstadoRobo` | — | O robô lê e escreve o estado corrente, mas não define os valores possíveis. |
| `EstrategiaCombate` | Dependência (*usa*) | `ComandoMovimento` | — | A estratégia produz o comando de movimento, mas não o retém: devolve e esquece. |

O uso de **composição** (e não agregação) em todas as relações estruturais tem significado direto no código embarcado: os periféricos são membros por valor de `Robo`, alocados junto com ele, sem alocação dinâmica de memória em tempo de execução — prática recomendada em sistemas embarcados, onde fragmentação de *heap* durante uma partida seria um risco desnecessário. O ciclo de vida das partes é o ciclo de vida do todo.

As multiplicidades **4** (borda) e **3** (oponente) são consistentes com o hardware registrado no [Diagrama de Protocolos de Comunicação](diagrama-protocolos-comunicacao.md): 4 × TCRT5000, um por posição do chassi, e 3 × VL53L1X cobrindo frente e laterais.

## 4. Conclusão

O Diagrama de Classes entrega, para o PC1, a estrutura orientada a objetos completa do firmware: nove elementos (oito classes e uma enumeração), com atributos, operações e relacionamentos definidos.

A arquitetura escolhida — uma classe orquestradora compondo abstrações de hardware, com a política de combate isolada numa classe de estratégia sem acesso a hardware nem estado próprio — atende ao objetivo de permitir que as quatro frentes de Software trabalhem em paralelo e que a frente de Integração unifique o resultado sem retrabalho. Duas decisões sustentam isso: `Robo` é o único ponto onde o estado muda e onde os atuadores são comandados, e nenhuma classe depende de quem a contém. Serve como contrato de implementação para a Fase 3 do projeto (PC2).

## 5. Documentos Relacionados

- [Diagrama de Casos de Uso](diagrama-casos-de-uso.md) — funcionalidades que estas classes realizam.
- [Diagrama de Protocolos de Comunicação](diagrama-protocolos-comunicacao.md) — como estas classes se comunicam entre si e com o hardware que encapsulam.
- [Diagrama Funcional / Máquina de Estados](diagrama-maquina-de-estados.md) — comportamento dinâmico dos valores de `EstadoRobo`.
- [Software — PC1](index.md) — índice dos artefatos da área.

## 6. Referências

1. OBJECT MANAGEMENT GROUP. *OMG Unified Modeling Language (OMG UML), Version 2.5.1.* Needham: OMG, 2017. Disponível em: [https://www.omg.org/spec/UML/2.5.1/](https://www.omg.org/spec/UML/2.5.1/).
2. ESPRESSIF SYSTEMS. *ESP-IDF Programming Guide.* Disponível em: [https://docs.espressif.com/projects/esp-idf/en/stable/](https://docs.espressif.com/projects/esp-idf/en/stable/).
3. ESPRESSIF SYSTEMS. *Motor Control Pulse Width Modulator (MCPWM) — ESP-IDF API Reference.* Disponível em: [https://docs.espressif.com/projects/esp-idf/en/stable/esp32s3/api-reference/peripherals/mcpwm.html](https://docs.espressif.com/projects/esp-idf/en/stable/esp32s3/api-reference/peripherals/mcpwm.html).
4. UNIVERSIDADE DE BRASÍLIA. *Desafio: Sumô de Robôs.* Brasília: Universidade de Brasília, 2026. Disponível em: [Regras do Desafio de Sumô de Robôs](https://drive.google.com/file/d/1H4QkGsBP4QyENfuXMokvxSG20EZYApXl/view?usp=sharing).
5. GRUPO 03 - PROJETO INTEGRADOR 2. *Planejamento de Equipe de Software — Sumô de Robôs.* Brasília, 2026.

## Histórico de Versões

| Versão | Data | Descrição | Autor |
| :----: | :--- | :--- | :--- |
| 1.0 | 10/09/2026 | Elaboração do Diagrama de Classes e publicação do artefato | Gabriel Lima da Silva, Gabriel Soares dos Anjos, Letícia Torres Soares Martins (revisão: Diego Sousa Leite) |
| 1.1 | 11/09/2026 | Imagem movida para uma pasta `assets/` local da área (antes em `docs/assets/`); adição do link para a pasta de assets no GitLab | Arthur Carvalho Leite |
