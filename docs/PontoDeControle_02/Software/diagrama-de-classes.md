# Diagrama de Classes

- **Ponto de Controle:** PC2
- **Área:** Software
- **Responsável:** Marco Tulio Soares de Deus
- **Issue:** [INT-10](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/101) ([software#101](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/101))
- **Versão do PC1:** [Diagrama de Classes do PC1](../../PontoDeControle_01/Software/diagrama-de-classes.md)

## Introdução

No PC1, o Diagrama de Classes foi o contrato do firmware: ele dizia quais classes existiriam e como elas se ligariam antes de existir qualquer código. Esta página mostra o diagrama **como o código está hoje** no repositório [`software`](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software) e explica o que mudou e por quê.

A ideia central do PC1 continua valendo: o `Robo` orquestra tudo, a estratégia decide o movimento sem tocar no hardware, e cada periférico vira uma classe. O que mudou foi a forma de chegar lá:

- **Entrou a HAL**, uma camada entre as classes e o ESP-IDF. Com ela, o firmware inteiro é testado no computador, sem a placa.
- **O `Robo` deixou de conter os periféricos.** Ele passou a recebê-los por interfaces, e quem cria os objetos reais é o `main`.
- **Algumas classes do PC1 viraram várias**, porque o problema era maior do que parecia: o sensor de oponente, a estratégia e a fuga da borda.

## Metodologia

- **Fonte:** os headers em `components/*/include/`, o `main/combate.cpp` e o README de cada component, na `main` do `software` em `f3249fc` (10/10/2026). Os atributos e as operações estão como no código, inclusive os valores padrão.
- **Tipos:** um pino é `hal::Pino`, e não o `gpio_num_t` do ESP-IDF. Referências à HAL (`hal::Gpio&`, `hal::Relogio&`…) aparecem como atributos, sem seta, para não poluir as figuras.
- **Notação:** UML 2.5 no [draw.io](https://app.diagrams.net/). O arquivo editável [`diagrama-de-classes.drawio`](assets/diagrama-de-classes.drawio) tem uma página por figura. Funções livres (fora de classe) aparecem numa caixa `«funções»` com o nome do header, e caixas tracejadas são classes detalhadas em outra figura.
- **Divisão:** uma visão geral por camadas (Figura 1) e um detalhe por frente (Figuras 2 a 7). Num diagrama único com atributos e operações, os cerca de 70 tipos do firmware ficariam ilegíveis. Por isso a Figura 8 junta todas as classes e interfaces numa figura só, mas só com os nomes e as relações.
- **O que ficou de fora:**
    - **`bancada::Bancada`** ([COO-5](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/63)), o menu do modo bancada. Ela só entra no firmware com `MODO=bancada`, não é usada pelo `Robo` e fala direto com a HAL. É outro programa, então aparece só como nota na Figura 1.
    - **Os fakes da HAL** (`hal::fake`), que só existem nos testes. Aparecem como nota na Figura 2.

## Adequações em relação ao PC1

A Tabela 1 resume o que mudou em cada elemento do diagrama do PC1 e por quê.

<p align="center"><strong>Tabela 1: Adequações do Diagrama de Classes em relação ao PC1.</strong></p>

| # | O que mudou | No PC1 | No PC2 | Por quê |
| :-: | :-- | :-- | :-- | :-- |
| 1 | Camada HAL | As classes falavam direto com o ESP-IDF (`gpio_num_t`, `mcpwm_timer_handle_t`) | `robo_hal` com 4 interfaces (`Gpio`, `Pwm`, `BarramentoI2c`, `Relogio`): implementação real na placa e fakes nos testes. Pino é `hal::Pino` | Testar o firmware no computador antes de o hardware chegar, e rodar os testes no CI a cada MR ([COO-2](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/60)) |
| 2 | Quem contém os periféricos | `Robo` continha por valor os 2 `Motor`, os 2 `Led`, os sensores, a estratégia e o temporizador | `Robo` recebe 3 interfaces pelo construtor (`DispositivosRobo`, `EstrategiaRobo`, `TemporizadorSeguranca`). Os objetos reais ficam em `DispositivosEsp`, dentro do `ContextoCombate` estático do `main` | O mesmo `Robo` roda nos testes com dispositivos de mentira e nas três placas (robô e os dois protótipos do PC2). Continua sem alocação dinâmica ([INT-5](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/96)) |
| 3 | Operações do `Robo` | `ativar`, `avancar`, `virarEsquerda/Direita`, `recuar`, `parar`, `mudarEstado`, `entrarParadaSegura` | `inicializar()`, `executar()` e `estado()`. A transição é a função `proximoEstado(atual, Eventos)`, e `aplicarSaidas()` freia e desabilita os motores fora do combate | O movimento sai da estratégia e da fuga como um par de velocidades, então não precisa de um método por manobra. A máquina de estados virou função pura, testada transição a transição ([INT-3](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/94), [INT-5](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/96)) |
| 4 | `Motor` | 4 pinos (2 PWM e 2 EN), MCPWM, `inicializar(relogio)` | 2 PWM e **1 EN** por driver, PWM pelo `hal::Pwm` (LEDC na placa). `definirPotencia(pct, ignorarRampa)` com rampa, `fatorCorrecao_`, e `parar()` virou freio ativo | A Eletrônica uniu R_EN e L_EN na placa ([COO-3](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/61)). A rampa evita o reset por queda de tensão ([MOT-5](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/69)). O fator corrige o robô que puxa para um lado ([MOT-7](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/71)). A troca de MCPWM por LEDC veio com a HAL ([COO-2](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/60)) |
| 5 | `Led` | `pino_: gpio_num_t` | `hal::Pino` e `hal::Gpio&` injetado. Atributo novo `ativoAlto_`. Qual cor acende em cada estado saiu para `robo::corParaEstado()` | O LED é de 12 V e acende por um transistor 2N2222: a polaridade é configuração. O `Led` só liga e desliga um pino ([MOT-1](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/65), [MOT-6](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/70)) |
| 6 | Partida | Dentro de `Robo::ativar()`, com `atrasoPartidaMs_ = 5000` | Classes `Debounce` e `TemporizadorPartida`, compostas pelo `Robo`, e o valor em `config::ATRASO_PARTIDA_MS`. Há também `BotaoPartida` (botão por interrupção), testada mas **não usada** no firmware de combate | Testar o repique do botão e os 5 s ± 0,2 s sem esperar o tempo passar (RFE-23, RFE-24; [MOT-3](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/67), [MOT-6](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/70)) |
| 7 | `SensorBorda` | `posicao_: LadoBorda`, `volatile bool`, `tratarInterrupcao` | `posicao_: PosicaoSensor` (4 cantos), `std::atomic_flag`, `hal::Relogio&` para o filtro e `lerNivel()`. `LadoBorda` passou a ter 10 valores, calculados por `combinar()` | O filtro de ruído precisa de tempo (RFE-16). O ESP32-S3 tem dois núcleos. A fuga precisa saber o lado e ver um sensor que acende no meio da manobra ([BOR-1](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/74) a [BOR-4](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/77), [INT-7](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/98)) |
| 8 | Sensor de oponente | Uma classe `SensorOponente` (3×), com distância em cm, limiar e `filtrarRuido()` | `ConjuntoSensoresOponente` (dono dos 3), `SensorOponente` em mm com `esp_err_t`, `Filtro` (mediana de 3), `fundir()` → `DeteccaoOponente` com 5 direções, `RastreadorOponente`, e o autoteste e a recuperação do I²C | Os 3 sensores saem de fábrica com o mesmo endereço e só um dono da sequência de XSHUT resolve isso. Achar o oponente precisa dos três juntos. O I²C pode travar num impacto ([INI-1](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/83) a [INI-6](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/88)) |
| 9 | `EstrategiaCombate` | 3 atributos (velocidades, duração da fuga) e `decidirMovimento(bool, LadoBorda)` | Sem atributos (os valores estão no `config.h`). `decidirMovimento(LadoBorda, DeteccaoOponente, ContextoRobo)`. Por fora, `EstrategiaIntegrada` cuida do que depende de tempo, e `EstrategiaDegradada` das falhas de sensor | Um `bool` não basta para centralizar o alvo. A estratégia continua pura: não lê hardware nem relógio ([INT-2](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/93), [INT-6](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/97); Estratégia v1, A1 e A3) |
| 10 | `ManobraFuga` | Não existia (a fuga era o atributo `duracaoFugaMs_`) | Classe nova, composta pelo `Robo`: freio → ré ou avanço → giro, escolhido pelo lado da borda | A fuga é uma sequência com regras de interrupção e não pode travar o laço ([INT-7](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/98); Estratégia v1, A2) |
| 11 | `TemporizadorSeguranca` | Composto pelo `Robo`, com `uint32_t` | Classe com `hal::Relogio&`, `inicializar()` e `msDesdeUltimoSinal()`. O `Robo` só vê a interface; `TemporizadorSegurancaEsp` junta o de software ao Task Watchdog | O de software pega o ciclo atrasado; o laço travado é do Task Watchdog, que reinicia a placa ([INT-6](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/issues/97)) |
| 12 | `EstadoRobo` | 8 valores | **Sem mudança** | Os estados do PC1 cobriram o comportamento implementado |

<p align="center">Fonte: autoria própria.</p>

## Desenvolvimento

### Visão geral por camadas

A Figura 1 mostra o firmware inteiro em camadas, sem atributos nem operações.

<p align="center"><strong>Figura 1: Visão geral do firmware por camadas.</strong></p>

![Visão geral do firmware em camadas: main, orquestração, estratégia, dispositivos por frente, HAL e ESP-IDF, com config ao lado](assets/diagrama-de-classes-1-visao-geral.png)

<p align="center">Fonte: autoria própria.</p>

[Abrir imagem em tamanho original](assets/diagrama-de-classes-1-visao-geral.png) · [Arquivo-fonte editável (diagrams.net)](assets/diagrama-de-classes.drawio)

De cima para baixo: o `main` cria os objetos; o `Robo` decide o estado e pede o movimento à estratégia; os dispositivos de cada frente leem os sensores e acionam os atuadores; só a HAL fala com o ESP-IDF. O `config` (números ajustáveis e mapa de pinos) é usado por todas as camadas.

### HAL

A Figura 2 detalha a HAL, a camada que separa as classes do ESP-IDF.

<p align="center"><strong>Figura 2: HAL (robo_hal), frente de Coordenação.</strong></p>

![HAL: interfaces Gpio, Pwm, BarramentoI2c e Relogio, as implementações GpioEsp, PwmLedc, BarramentoI2cEsp e RelogioEsp, e os tipos Pino, Nivel, ModoPino e BordaInterrupcao](assets/diagrama-de-classes-2-hal.png)

<p align="center">Fonte: autoria própria.</p>

[Abrir imagem em tamanho original](assets/diagrama-de-classes-2-hal.png)

Cada interface tem duas implementações: a da placa (`...Esp`, `PwmLedc`) e a dos testes (`hal::fake`). As classes de cima nunca sabem qual das duas receberam. Um pino que a placa não tem vale `PINO_NAO_LIGADO`, e a HAL real o ignora: é assim que o mesmo código roda nos protótipos do PC2, que não têm motores.

### Controle do Motor

A Figura 3 mostra as classes do motor, dos LEDs e da partida.

<p align="center"><strong>Figura 3: Controle do Motor (motor, led e robo/partida).</strong></p>

![Controle do Motor: Motor com PinosMotor e as funções da ponte H, Led com CorLed, e Debounce, TemporizadorPartida e BotaoPartida](assets/diagrama-de-classes-3-controle-do-motor.png)

<p align="center">Fonte: autoria própria.</p>

[Abrir imagem em tamanho original](assets/diagrama-de-classes-3-controle-do-motor.png)

O `Motor` continua sendo o único ponto que escreve o PWM, mas a conta saiu para funções puras (`calcularSaida`, `passoRampa`, `corrigirSaida`), testadas sem placa. `parar()` é freio ativo e `desabilitar()` deixa a ponte solta, a mesma distinção de segurança do PC1.

`BotaoPartida` lê o botão por interrupção, mas o firmware de combate não a usa: o `Robo` lê o nível do pino a cada ciclo e passa pelo próprio `Debounce`. Isso aparece também no [Diagrama de Protocolos](diagrama-protocolos-comunicacao.md).

### Sensor de Borda

A Figura 4 mostra as classes e as funções do sensor de borda.

<p align="center"><strong>Figura 4: Sensor de Borda (sensor_borda).</strong></p>

![Sensor de Borda: SensorBorda, PosicaoSensor, LadoBorda com 10 valores, AutotesteResultado e as funções combinar, filtroValido e autoteste](assets/diagrama-de-classes-4-sensor-de-borda.png)

<p align="center">Fonte: autoria própria.</p>

[Abrir imagem em tamanho original](assets/diagrama-de-classes-4-sensor-de-borda.png)

Cada `SensorBorda` cuida de um canto. A interrupção só anota que o sensor viu branco, e o laço confirma com o filtro. `combinar()` junta os 4 resultados num `LadoBorda`, que diz para onde fugir. O funcionamento está detalhado na página do [Sensor de Borda](sensor-de-borda.md).

### Sensor Inimigo

A Figura 5 mostra as classes do sensor de oponente, da leitura de cada sensor até a fusão dos três.

<p align="center"><strong>Figura 5: Sensor Inimigo (sensor_oponente).</strong></p>

![Sensor Inimigo: ConjuntoSensoresOponente compondo 3 SensorOponente e 3 Filtro, a fusão em DeteccaoOponente, o RastreadorOponente e o autoteste com recuperação do I2C](assets/diagrama-de-classes-5-sensor-inimigo.png)

<p align="center">Fonte: autoria própria.</p>

[Abrir imagem em tamanho original](assets/diagrama-de-classes-5-sensor-inimigo.png)

O `ConjuntoSensoresOponente` é o que o PC1 chamava de "conjunto de sensores": acorda os três VL53L1X um por vez para dar um endereço a cada um e, a cada ciclo, lê quem tem medida nova, filtra e funde as três leituras numa `DeteccaoOponente`. O autoteste e a recuperação do I²C só dizem o que aconteceu; quem decide o que fazer é a Integração.

### Integração: `Robo` e raiz de composição

A Figura 6 mostra o `Robo`, as três interfaces que ele usa e onde os objetos reais são criados.

<p align="center"><strong>Figura 6: Integração: Robo, interfaces e raiz de composição.</strong></p>

![Integração: ContextoCombate compondo o Robo; o Robo com as interfaces DispositivosRobo, EstrategiaRobo e TemporizadorSeguranca; DispositivosEsp compondo motores, LEDs e sensores; TemporizadorSegurancaEsp com o temporizador de software](assets/diagrama-de-classes-6-robo.png)

<p align="center">Fonte: autoria própria.</p>

[Abrir imagem em tamanho original](assets/diagrama-de-classes-6-robo.png)

As multiplicidades do PC1 continuam, só mudaram de dono: 2 motores, 2 LEDs, 4 sensores de borda e 3 sensores de oponente, agora dentro de `DispositivosEsp`. O `Robo` continua sendo o único que decide o que os atuadores fazem, mas chama os atuadores pela interface `DispositivosRobo`.

### Integração: estratégia e manobra de fuga

A Figura 7 mostra as três camadas da estratégia e a manobra de fuga.

<p align="center"><strong>Figura 7: Integração: estratégia de combate e manobra de fuga.</strong></p>

![Estratégia: EstrategiaDegradada envolvendo EstrategiaIntegrada, que compõe a EstrategiaCombate pura; o modo degradado; e a ManobraFuga composta pelo Robo](assets/diagrama-de-classes-7-estrategia.png)

<p align="center">Fonte: autoria própria.</p>

[Abrir imagem em tamanho original](assets/diagrama-de-classes-7-estrategia.png)

São três camadas, uma dentro da outra:

- **`EstrategiaCombate`** é a mesma ideia do PC1: entra o que os sensores viram, sai o par de velocidades.
- **`EstrategiaIntegrada`** calcula o que depende de tempo: as fases da busca, a memória de onde o oponente sumiu e o "travado" empurrando.
- **`EstrategiaDegradada`** só mexe no resultado quando um sensor morreu ou o laço está atrasado.

Na fuga da borda, quem comanda é a `ManobraFuga`. Os detalhes de comportamento estão na [Estratégia de Combate v1](estrategia-de-combate-v1.md).

### Visão completa

A Figura 8 junta as Figuras 2 a 7 numa só, sem atributos e operações.

<p align="center"><strong>Figura 8: Visão completa: todas as classes e interfaces, só com nomes e relações.</strong></p>

![Visão completa: todas as classes e interfaces do firmware de combate, agrupadas por pacote, com composições, realizações, associações e dependências](assets/diagrama-de-classes-8-visao-completa.png)

<p align="center">Fonte: autoria própria.</p>

[Abrir imagem em tamanho original](assets/diagrama-de-classes-8-visao-completa.png)

De cima para baixo:
- o `ContextoCombate` cria tudo;
- o `Robo` orquestra pelas três interfaces;
- as frentes de borda, de inimigo e de motor ficam à esquerda;
- a HAL fica embaixo.

As setas mostram quem contém quem, quem implementa cada interface e quem guarda referência para quem.

## Referências

1. OBJECT MANAGEMENT GROUP. *OMG Unified Modeling Language (OMG UML), Version 2.5.1.* Needham: OMG, 2017. Disponível em: [https://www.omg.org/spec/UML/2.5.1/](https://www.omg.org/spec/UML/2.5.1/).
2. ESPRESSIF SYSTEMS. *ESP-IDF Programming Guide.* Disponível em: [https://docs.espressif.com/projects/esp-idf/en/stable/](https://docs.espressif.com/projects/esp-idf/en/stable/).
3. GRUPO 03 - PROJETO INTEGRADOR 2. *Repositório do firmware (`software`), branch `main`, commit `f3249fc`.* Disponível em: [https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software).
4. GRUPO 03 - PROJETO INTEGRADOR 2. [Diagrama de Classes do PC1](../../PontoDeControle_01/Software/diagrama-de-classes.md) e [Estratégia de Combate v1](estrategia-de-combate-v1.md).

## Histórico de Versões

<p align="center"><strong>Tabela 2: Histórico de versões.</strong></p>

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 10/10/2026 | Diagrama de Classes atualizado para o código da `main`, em sete figuras, com as adequações em relação ao PC1 (INT-10) | Marco Tulio Soares de Deus |
| 1.1 | 13/10/2026 | Figura 8, visão completa com todas as classes e interfaces | Diego Sousa Leite |

<p align="center">Fonte: autoria própria.</p>
