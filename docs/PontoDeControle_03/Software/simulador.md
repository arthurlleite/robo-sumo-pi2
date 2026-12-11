# Simulador do Firmware

- **Ponto de Controle:** PC3
- **Área:** Software
- **Frente:** Coordenação (ferramentas de teste)
- **Responsável:** Diego Sousa Leite

!!! info "Onde está"
    O simulador está na `main` do repositório [`software`](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software), em `tools/simulador`, desde o [!75](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/75) (01/12/2026). A documentação técnica completa fica no `tools/simulador/README.md`.

## Introdução

Cada ida à arena custa uma tarde, e em 19/11 várias mudanças foram testadas uma atrás da outra, sem tempo de medir cada uma ([Fuga de Borda e Quedas](fuga-de-borda-e-quedas.md)). Para testar o firmware sem depender da arena, o grupo fez um simulador.

**O mesmo código que roda no ESP32-S3 é compilado no computador e ligado a uma arena simulada.** Os motores, os sensores de borda (TCRT5000) e os sensores de oponente (VL53L1X e VL53L0X) são trocados por versões simuladas que respondem como o hardware, inclusive no nível dos registradores I²C dos VL53. Assim, a máquina de estados, a fuga de borda, a busca e o ataque são exatamente os do robô. A física (motores, atrito das rodas, massa, empurrão, queda da tábua) foi calibrada com medidas do robô real. Cada situação vista na arena virou um cenário de teste, e o simulador também abre os logs gravados na placa para rever uma luta.

<figure markdown>
  ![Janela do simulador na prova](assets/simulador/01-janela-prova.png)
  <figcaption>Figura 1: A janela do simulador na prova: o robô empurrando a caixa a 100% (estado ATAQUE). Fonte: autoria própria.</figcaption>
</figure>

## Vídeos

<div class="videos" markdown="0">
<figure class="video-horizontal">
<iframe src="https://drive.google.com/file/d/14WfEG9LAQuNDm3LTixLwJJMkA72JFEWX/preview" allow="autoplay; fullscreen" allowfullscreen loading="lazy" title="Vídeo 1"></iframe>
<figcaption><strong>Vídeo 1:</strong> Simulador: as simulações principais (~2 min). <a href="https://drive.google.com/file/d/14WfEG9LAQuNDm3LTixLwJJMkA72JFEWX/view" target="_blank">Abrir no Drive</a></figcaption>
</figure>
<figure class="video-horizontal">
<iframe src="https://drive.google.com/file/d/1MG4QXYWLRHfoSy4B5b-ekghd6pDY1K7J/preview" allow="autoplay; fullscreen" allowfullscreen loading="lazy" title="Vídeo 2"></iframe>
<figcaption><strong>Vídeo 2:</strong> Simulador: o que cada parte da janela faz (~3 min). <a href="https://drive.google.com/file/d/1MG4QXYWLRHfoSy4B5b-ekghd6pDY1K7J/view" target="_blank">Abrir no Drive</a></figcaption>
</figure>
</div>

## Como funciona

### Mesmo código, hardware simulado

O firmware já tinha uma camada **HAL** desde o PC2 (`hal::Gpio`, `hal::Pwm`, `hal::BarramentoI2c`, `hal::Relogio`), usada nos testes em host. O simulador aproveita essa camada: o CMake compila os `.cpp` de `components/` direto da árvore, como os testes de host, e no lugar do ESP-IDF entram as peças falsas da HAL e dos VL53. O laço do combate é montado como o `main/combate.cpp` monta.

- Os pinos dos TCRT passam pelo `GpioFake`, então a interrupção e o filtro do `SensorBorda` rodam de verdade.
- Os VL53 simulados **respondem aos registradores**: o firmware grava o recorte (ROI) e pede as medidas como na placa, e a recuperação do I²C roda quando um sensor "cai".
- **Nenhum arquivo do firmware foi mudado para caber no simulador.** Dá para simular outra versão apontando o build para outra cópia do código, e a janela mostra o commit que entrou.

```mermaid
flowchart LR
    subgraph FW["Firmware (components/, sem mudanças)"]
        ROBO[Robo + máquina de estados]
        FUGA[ManobraFuga]
        EST[Estratégia]
        SB[SensorBorda]
        SO[Conjunto VL53 + ROI + recuperação I²C]
        MOT[Motor + rampa]
    end
    subgraph HAL["HAL falsa"]
        GPIO[GpioFake]
        PWM[PwmFake]
        I2C[Barramento I²C falso]
        REL[Relógio]
    end
    subgraph SIM["Arena simulada"]
        FIS[Física plana, passos de 1 ms]
        TCRT[TCRT: branco / preto / fora]
        VL[VL53: registradores + campo de visão]
        TELA[Janela 3D + visor de log]
    end
    SB --> GPIO --> TCRT
    SO --> I2C --> VL
    MOT --> PWM --> FIS
    ROBO --> REL
    TCRT --> FIS
    VL --> FIS
    FIS --> TELA
```

<p align="center">Figura 2: O firmware ligado à arena simulada pela HAL. Fonte: autoria própria.</p>

### Física

O laço do firmware roda a cada **10 ms**, como na placa, e a física anda em subpassos de **1 ms**:

- **Tração diferencial** com a reta do motor CC. Acima do atrito, a roda patina. EN alto com duty 0 é o freio do BTS7960.
- **4 ou 2 rodas.** Com 2, a pá arrasta, o robô inclina e os VL53 veem o chão (o problema de 18/11).
- **Colisão e empurrão** entre os corpos, com massa e inércia.
- **Queda** quando o centro de massa sai da tábua.
- **TCRT:** branco na faixa, preto no preto e **preto fora da tábua**, como na arena.
- **VL53:** um campo com o recorte (ROI) que o firmware grava, a distância ao objeto mais perto (adversário, caixa, pessoas), uma medida a cada 33 ms, e os "fantasmas" da faixa e do chão.

### Calibração com o robô real

<p align="center"><strong>Tabela 1: Medidas usadas no simulador.</strong></p>

| Grandeza | Valor | De onde vem |
| :-- | :-- | :-- |
| Medidas do robô | 19,4 × 19,7 cm; TCRT a 17,8 × 12,6 cm e a 6,2 cm da ponta da pá; VL53 a 2 cm do chão | CAD no Fusion |
| Massa | 2,3 kg | Pesagem |
| Velocidade a 100% | 0,32 m/s (motor de 120 rpm, roda de 55 mm) | Conferida num vídeo da arena (~0,3 m/s). Antes o simulador usava 0,8 m/s, a estimativa do `config.h`, e andava 2,5 vezes mais rápido que o robô |
| Pá | Entra embaixo de outro robô e tira 40% do peso dele | **Estimado**. Com isso o robô leva um carrinho parado e freado para fora em ~5 s, como se vê na arena |

<p align="center">Fonte: autoria própria.</p>

## Cenários de teste

Cada situação da arena virou um arquivo `.cen`, que diz onde começa cada corpo, o que atrapalha os sensores e **o que se espera** (por exemplo, "a caixa cai e o robô não cai"). Cada cenário vira um teste do `ctest`.

<p align="center"><strong>Tabela 2: Cenários do simulador.</strong></p>

| Cenário | O que reproduz | `ce483ec` (busca com passo de 600 ms) | `v1.0-fit` (versão final, passo de 1300 ms) |
| :-- | :-- | :-- | :-- |
| `prova-caixa-a-frente` | A prova, com a caixa de 4 kg à frente | Caixa fora aos 5,5 s; o robô fica | Caixa fora aos 5,5 s; o robô fica |
| `prova-caixa-atras` | A prova, largando de costas para a caixa | Caixa fora aos 27 s; o robô fica | O robô não cai, mas **fica preso numa fuga** até o fim dos 90 s e não tira a caixa |
| `prova-caixa-no-canto` | A prova com a caixa perto do canto | Caixa fora aos 7,5 s, **mas o robô cai aos 19 s** | Caixa fora aos 6,7 s; **o robô fica** |
| `beirada-traseira` | Traseira na faixa, robô torto | **Cai aos 19 s** | **Cai aos 19 s** |
| `frente-para-fora`, `empurrado-de-costas` | Posto na faixa com a frente fora (18/11); adversário empurrando por trás | Cai (falhas conhecidas, marcadas como tal) | Cai (falhas conhecidas, marcadas como tal) |
| `arena-vazia`, `faixa-como-alvo`, `faixa-como-alvo-19-11`, `pessoas-fora-da-arena` | A arena vazia de 19/11 e os ataques falsos | Dão o esperado | Dão o esperado |
| `quedas-vl53` | VL53 caindo no meio da luta, como em 18/11 | O firmware recupera o I²C | O firmware recupera o I²C |
| `caixa-7-5kg`, `caixa-11kg`, `robo-parado`, `empurra-empurra-na-borda`, `frente-para-fora-empurrando`, `fuga-lateral-esquerda`, `adversario-anda-reto` | Empurrão de caixas e situações de 18 e 19/11 | Dão o esperado | Dão o esperado |

<p align="center">Fonte: autoria própria.</p>

São **45 testes** (27 do próprio simulador e 18 cenários). Na versão final (`v1.0-fit`), **43 passam**. Os 2 que falham são `beirada-traseira`, em que o robô cai, e `prova-caixa-atras`, em que ele não cai mas fica preso numa fuga e não tira a caixa. Com o passo maior da busca, o `prova-caixa-no-canto`, que antes caía, passou a tirar a caixa sem cair. Na arena, com a estrutura nova e a versão final, **essas mesmas situações foram testadas em 01/12 e o robô não caiu**: são falhas do modelo do simulador, não do robô.

## O que o simulador já mostrou

### As versões lado a lado

Com o robô de hoje (4 rodas, 2,3 kg, 0,32 m/s), cada linha da Tabela 3 tem **60 largadas sorteadas**, como na prova (robô em qualquer ponto do preto, virado para qualquer lado), com lutas de 2 min e a prova de 90 s.

As medições abaixo foram feitas com o `ce483ec`, a versão do robô até 26/11. A versão final (`v1.0-fit`) mudou o passo da busca (!76), e as 60 largadas sorteadas não foram refeitas com ela; os cenários fixos com as duas versões estão na Tabela 2.

<p align="center"><strong>Tabela 3: Três versões do firmware no simulador.</strong></p>

| Condição | `ce483ec` (anda e varre, a do robô até 26/11) | `52fc474` (arco a 100%) | `db5c2d6` (sensores de 19/11) |
| :-- | :-- | :-- | :-- |
| Arena vazia | 0 quedas | 0 quedas | 0 quedas |
| Faixa vista como em 19/11 | 0 quedas, 0,1 ataque falso/min | 0 quedas, 0,1/min | 0 quedas, 0,1/min |
| Pessoas em volta | 0 quedas, 4,5 ataques falsos/min | 0 quedas, 6,7/min | 1 queda, 6,8/min |
| Prova: caixa fora | 53 de 60, em 22 s (média) | 50 de 60, em 16 s | 50 de 60, em 15 s |
| Prova: completa sem cair | 39 de 60 | 40 de 60 | 39 de 60 |
| Prova: o robô cai | 17 (13 depois da caixa) | 14 (9 depois) | 20 (9 antes da caixa) |

<p align="center">Fonte: autoria própria.</p>

- O `ce483ec` faz menos ataques falsos com gente em volta (4,5 contra 6,7 por minuto). Na prova, as três versões tiram a caixa em ~85% das largadas e **caem em 23% a 33% delas**.
- **A queda que sobra no `ce483ec` tem sempre a mesma cara, e é a da arena.** O robô fica na faixa com 3 ou 4 TCRT no branco (os 12,6 cm entre frente e trás cabem na faixa de 20 cm), um sensor volta para o preto do lado de dentro, o firmware marca "passou da beirada" nele, e o plano seguinte leva o robô para a beirada de verdade, quase sempre num canto (Figura 3).
- A pá explica por que, na arena, o robô empurra um carrinho parado com facilidade: sem ela, dois robôs iguais empatam.

<figure markdown>
  ![Queda no canto no simulador](assets/simulador/08-queda-no-canto.png)
  <figcaption>Figura 3: A queda que sobrava no `ce483ec`, com o raio-X ligado: a caixa já saiu, o robô está no canto com os sensores no branco e a borda lida é INCONSISTENTE, logo antes de cair. Fonte: autoria própria.</figcaption>
</figure>

### Mais situações

<p align="center"><strong>Tabela 4: Outros prints do simulador.</strong></p>

| Print | O que mostra |
| :-- | :-- |
| ![Robô de perto](assets/simulador/02-robo-de-perto.png){ width="300" } | O robô em 3D, de perto, com as medidas do Fusion |
| ![Fuga de borda com raio-X](assets/simulador/04-raio-x-fuga-de-borda.png){ width="300" } | Câmera atrás e raio-X ligado: fuga de borda com a frente no branco |
| ![Ataque falso numa pessoa](assets/simulador/05-ataque-falso-pessoa.png){ width="300" } | De cima: o VL53 do meio vendo uma pessoa fora da arena (cone violeta), um ataque falso |
| ![VL53 caídos](assets/simulador/06-vl53-caidos.png){ width="300" } | Os três VL53 caídos: no painel, MUDO, modo degradado e "recuperando o I²C" |
| ![Pá e carrinho parado](assets/simulador/07-pa-e-carrinho-parado.png){ width="300" } | A pá levando um carrinho parado e freado para fora |

<p align="center">Fonte: autoria própria.</p>

## Visor de log

O mesmo programa abre um **log gravado na placa** ([Log na Placa e Diagnóstico](log-e-diagnostico.md)) ou a serial ao vivo, e mostra, na linha do tempo, o estado, os sensores de borda e os motores de cada instante. O log não tem a posição do robô, então o robô fica no meio da tábua e mostra o que o log diz no cursor. Na Figura 4, o log real de 19/11, às 19:24, na fuga logo antes da queda.

<figure markdown>
  ![Visor do log da placa](assets/simulador/09-visor-log-da-placa.png)
  <figcaption>Figura 4: O visor com o log de 19/11, 19:24. Fonte: autoria própria.</figcaption>
</figure>

## Como rodar

Precisa de CMake, Ninja e SDL2. Na raiz do repositório `software`:

```bash
cmake -S tools/simulador -B ../build-simulador -G Ninja
cmake --build ../build-simulador
../build-simulador/simulador                                   # janela (começa pela prova da caixa)
../build-simulador/simulador --sem-tela tools/simulador/cenarios/arena-vazia.cen   # um teste, sem janela
../build-simulador/simulador --todos                           # os 18 cenários
ctest --test-dir ../build-simulador                            # todos os testes
../build-simulador/simulador --log log-da-placa.txt            # visor de um log gravado
../build-simulador/simulador --serial                          # visor ao vivo, pelo cabo
```

**Teclas:** espaço pausa, N avança 10 ms, R reinicia, L sorteia outra largada, 1/2/3 trocam a câmera, X liga o raio-X, T o rastro, + e − mudam a velocidade. **Mouse:** arrastar na arena gira a câmera, o botão direito a desloca, a rodinha aproxima, e arrastar o robô ou o adversário muda ele de lugar.

## Guia da janela

Cada recorte abaixo tem círculos numerados ao lado de cada controle, e a tabela diz o que cada número faz. O [vídeo 2](#videos) mostra cada um funcionando.

??? note "Barra do alto: a partida"
    ![Barra do alto, partida](assets/simulador/z01-topo-partida.png)

    | Nº | Controle | O que faz |
    | :-: | :-- | :-- |
    | 1 | Sumô · firmware ce483ec | O commit do firmware que o simulador compilou (no print, o ce483ec, a versão do robô em 24/11) |
    | 2 | Reiniciar partida (R) | Recomeça o cenário do zero, com a mesma largada |
    | 3 | Pausar / continuar (espaço) | Para e solta a simulação |
    | 4 | Um passo (N) | Avança um ciclo do laço do firmware: 10 ms |
    | 5 | Nova largada (L) | Sorteia o robô em qualquer ponto do preto, virado para qualquer lado, e o adversário em outro ponto, como na prova |
    | 6 | Velocidade | De 0,25× a 4× o tempo real; em 1× o robô anda como na arena |
    | 7 | Relógio da luta | Conta a partir do fim dos 5 s de largada |

??? note "Barra do alto: câmera e camadas"
    ![Barra do alto, câmera e camadas](assets/simulador/z02-topo-camera-e-camadas.png)

    | Nº | Controle | O que faz |
    | :-: | :-- | :-- |
    | 1 | Órbita (1) | Câmera em volta da arena: arrastar gira, a rodinha aproxima |
    | 2 | Atrás do robô (2) | Câmera que segue o robô |
    | 3 | De cima (3) | A arena vista de cima |
    | 4 | Raio-X (X) | Corpo transparente: aparecem os 4 TCRT embaixo do robô, brancos quando veem a faixa |
    | 5 | Rastro (T) | O caminho do robô: azul na busca, vermelho no ataque, amarelo na fuga |
    | 6 | Campos dos VL53 | O cone de cada sensor, na cor do que viu (verde: adversário; âmbar: faixa ou chão; violeta: pessoa) |
    | 7 | Gaveta | Abre e fecha o log e a linha do tempo |

??? note "Painel da esquerda: robô e cenário"
    ![Robô e cenário](assets/simulador/z03-robo-e-cenario.png)

    | Nº | Controle | O que faz |
    | :-: | :-- | :-- |
    | 1 | 4 rodas / 2 rodas | O robô simulado. 4 rodas é o de hoje; com 2, a pá arrasta, o robô inclina e os VL53 veem o chão |
    | 2 | Velocidade a 100% | 0,32 m/s (motor de 120 rpm, roda de 55 mm) |
    | 3 | Massa | 2,3 kg |
    | 4 | A pá levanta | Quanto do peso de outro robô a pá tira das rodas dele (40%, estimado) |
    | 5 | Cenário | Escolhe um dos 18 cenários; embaixo, a descrição |
    | 6 | Espera | O que o teste confere (ex.: a caixa cai e o robô não cai) |
    | 7 | Pular os 5 s da largada | Começa a luta direto |
    | 8 | Pausar quando cair | Para a simulação no instante em que o robô cai |
    | 9 | Adversário | Nada, parado, caixa, reto ou empurra |
    | 10 | Ajustes do adversário | Aqui, a massa da caixa; os outros tipos estão abaixo |

??? note "Painel da esquerda: os adversários"
    ![Adversário caixa](assets/simulador/z04-adversario-caixa.png){ width="32%" }
    ![Adversário parado](assets/simulador/z05-adversario-parado.png){ width="32%" }
    ![Adversário que empurra](assets/simulador/z06-adversario-empurra.png){ width="32%" }

    | Print | Nº | Controle | O que faz |
    | :-- | :-: | :-- | :-- |
    | Caixa | 2 a 4 | Massa, lado, atrito no chão | A caixa da prova (4 kg, 30 cm e atrito 0,14 por padrão) |
    | Caixa | 5 | Pôr em outro lugar | Sorteia uma posição no preto, longe do robô |
    | Parado | 2 | Motores freados | O freio do BTS7960 (EN alto, duty 0); desligado, só o redutor segura |
    | Parado | 3 | Pá baixa, como a nossa | De frente, duas pás se anulam e dois robôs iguais empatam |
    | Empurra | 2 | Velocidade | A velocidade do adversário que anda |
    | Empurra | 3 | Vira na faixa branca | O adversário vira quando chega na faixa (ou segue reto e cai) |
    | Empurra | 4 | Pá baixa | Como no parado |

??? note "Painel da esquerda: o que atrapalha os VL53"
    ![Sensores](assets/simulador/z07-sensores.png)

    | Nº | Controle | O que faz |
    | :-: | :-- | :-- |
    | 1 | Fantasmas da faixa branca | A parte de baixo do campo pega a faixa (o que se viu em 19/11) |
    | 2 | Fantasmas do chão | Robô inclinado (o problema das 2 rodas em 18/11) |
    | 3 | Pessoas em volta da arena | Gente fora da tábua, que o VL53 enxerga |
    | 4 | Ruído na distância | Ruído em mm nas medidas |
    | 5 | Medidas ruins | Parte das leituras volta inválida |
    | 6 | Quedas do ESQ por minuto | O VL53 da esquerda caindo ao acaso (em 18/11 foram 21 quedas em 3,5 min) |
    | 7 | Mudo / Sem energia (0x29) | O tipo de queda: para de responder, ou reinicia e volta no 0x29 |
    | 8 | Duração | Quanto tempo o sensor fica fora |
    | 9 | ESQ, CENTRO, DIR, Todos | Derruba o sensor agora; o firmware tem de recuperar o I²C sozinho |

??? note "Painel da direita: o que o firmware está fazendo"
    ![Painel direito](assets/simulador/z08-painel-direito.png)

    | Nº | Item | O que mostra |
    | :-: | :-- | :-- |
    | 1 | Estado e LED | O estado da máquina (BUSCA, ATAQUE, FUGA_BORDA...) e o LED do robô |
    | 2 | Detalhe | O alvo, o plano da fuga, o passo da busca |
    | 3 | Motores | O comando de cada motor, de −100% a +100% |
    | 4 | Sensores de borda | FE, FD, TE, TD: branco, preto, sem chão e o anel vermelho de "passou da beirada" |
    | 5 | Detecção | O que a fusão dos VL53 concluiu (ex.: CENTRO a 41 mm) |
    | 6 | Cada VL53 | A distância, o tipo (L1X ou L0X), o recorte e a origem da leitura (adversário, faixa, chão, pessoa) |
    | 7 | Resultado | Se o robô e o adversário caíram, fugas e ataques, a maior fuga seguida |

??? note "Gaveta de baixo: log e linha do tempo"
    ![Gaveta, log](assets/simulador/z09-gaveta-log.png)
    ![Gaveta, linha do tempo](assets/simulador/z10-gaveta-linha-do-tempo.png)

    | Print | Nº | Item | O que faz |
    | :-- | :-: | :-- | :-- |
    | Log | 1 | Filtro | Mostra só as linhas com o texto digitado |
    | Log | 2 | Rolar junto | O log acompanha a última linha |
    | Log | 3 | Linhas | As mesmas linhas que a placa imprime na serial, com o tempo do firmware |
    | Linha do tempo | 1 a 5 | Estado, Borda, Oponente, Fuga, Eventos | Cada faixa da linha do tempo; a rodinha aproxima, o botão direito arrasta e o clique move o cursor |

??? note "Visor de log"
    ![Visor, topo](assets/simulador/z11-visor-topo.png)
    ![Visor, painel esquerdo](assets/simulador/z12-visor-painel-esquerdo.png){ width="48%" }
    ![Visor, painel direito](assets/simulador/z13-visor-painel-direito.png){ width="48%" }

    | Print | Nº | Item | O que faz |
    | :-- | :-: | :-- | :-- |
    | Topo | 1 a 3 | Começo, Tocar/Pausar, Fim | Toca o log gravado |
    | Topo | 4 | Velocidade | De 1× a 64× |
    | Topo | 5 | Cursor | O tempo desde o começo do log |
    | Esquerdo | 1 | Fonte | O arquivo, as linhas, as sessões (cada reset da placa é uma) e a duração |
    | Esquerdo | 2 | Como ler | O log não tem posição: o robô fica no meio da tábua e mostra o que o log diz no cursor |
    | Direito | 1 a 3 | Estado no cursor | O estado, a sessão, o tempo desde o boot e o plano da fuga naquele instante |
    | Direito | 4 e 5 | Sensores e motores | Da linha `bordas` do log: os 4 TCRT, as marcas de beirada e os motores |
    | Direito | 6 | Oponente | A detecção daquele instante |

## Limites do simulador

!!! warning "É uma simulação com estimativas"
    **Não serve como prova de que o robô não cai, nem de que ele cai.** Em 19/11, com a estrutura antiga, o simulador caía **menos** que a arena: a arena vazia não cai em nenhuma versão, e na arena o robô caiu em quase toda luta. Em 01/12, com a estrutura nova, foi o contrário: o robô não caiu na arena nem nas situações que ainda falham no simulador. Na arena, o arco a 100% deu ~3 vezes mais quedas por minuto que o "anda e varre", e no simulador as duas versões não caem com a arena vazia.

O que explica a diferença é o que o simulador ainda não tem:

- **O giro no lugar com 4 rodas nunca foi medido.** A fuga é toda por tempo, e o simulador gira pelo atrito lateral estimado das rodas. É o que mais falta medir.
- A patinação real, a **piscada dos TCRT na divisa** e a tábua real (desnível, emendas, pintura gasta).
- O VL53 é um **modelo geométrico**: um cone com o recorte, a distância ao objeto mais perto e os fantasmas com uma probabilidade. Não simula a ótica nem o sinal do sensor, então os limiares de sinal do firmware não cortam nada aqui.
- Estimados, não medidos: o quanto a pá levanta (40%), o arrasto do redutor de um robô desligado e o atrito lateral das rodas.


## Animação no Fusion × simulador

Antes do simulador, em 11/11, o grupo fez uma **animação no Fusion 360** com a montagem do robô e o comportamento planejado (Vídeo 3). São coisas diferentes:

<p align="center"><strong>Tabela 5: Animação no Fusion e simulador.</strong></p>

| | Animação no Fusion (11/11) | Simulador (23–24/11) |
| :-- | :-- | :-- |
| O que roda | Um roteiro feito à mão, a partir da lógica do firmware de 11/11 (`ab86db9`): busca de 1,4 s girando e 0,3 s avançando, tabela de detecção e planos de fuga com os tempos do `config.h` | **O firmware de verdade**, o mesmo que está no robô |
| Física | Nenhuma: os movimentos são posições animadas | Motores, atrito, patinação, massa, empurrão e queda, calibrados com o robô |
| Sensores | VL53 olhando reto para a frente, como em 11/11 | VL53 com recorte, fantasmas e quedas; TCRT com "preto fora da tábua" |
| Fuga de borda | Sempre funciona | Reproduz a queda no canto vista na arena |
| Serve para | Mostrar a montagem (16 etapas), a partida (LED vermelho piscando por 5 s, depois verde), uma luta e o teste de borda nas quatro bordas | Testar mudanças do firmware antes da arena |

<p align="center">Fonte: autoria própria.</p>

<div class="videos" markdown="0">
<figure class="video-horizontal">
<iframe src="https://drive.google.com/file/d/1g8VDNK4wAt-O42beN2N2ZS1f5NlMUeJX/preview" allow="autoplay; fullscreen" allowfullscreen loading="lazy" title="Vídeo 3"></iframe>
<figcaption><strong>Vídeo 3:</strong> Animação no Fusion 360: montagem, partida, luta e teste de borda (comportamento planejado em 11/11). <a href="https://drive.google.com/file/d/1g8VDNK4wAt-O42beN2N2ZS1f5NlMUeJX/view" target="_blank">Abrir no Drive</a></figcaption>
</figure>
</div>

O vídeo tem 55 s: montagem (0–15 s), partida (15–21 s), batalha contra um carrinho que também se move (21–29 s) e teste de borda nas quatro bordas (29–55 s). O comportamento do oponente, a vantagem da rampa e as posições de partida são decisões de roteiro, não vêm do firmware. **Ele não mostra a lógica de 18 e 19/11 nem as quedas reais**, e nele a fuga sempre funciona porque não há patinação, piscada nem "preto fora da tábua".

## Referências

1. GRUPO 03. *Simulador do robô de sumô (`tools/simulador/README.md`).* Repositório [`software`](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software).
2. GRUPO 03. *Diagrama de Classes (PC2): a camada HAL.* Disponível em: [Diagrama de Classes](../../PontoDeControle_02/Software/diagrama-de-classes.md).
3. OCORNUT. *Dear ImGui.* Disponível em: [github.com/ocornut/imgui](https://github.com/ocornut/imgui).
4. SDL. *Simple DirectMedia Layer.* Disponível em: [libsdl.org](https://www.libsdl.org/).

## Histórico de Versões

<p align="center"><strong>Tabela 6: Histórico de versões.</strong></p>

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 24/11/2026 | Criação da página do simulador do firmware, com prints, vídeos e o guia da janela | Diego Sousa Leite |
| 1.1 | 01/12/2026 | Simulador na `main` (!75); força de empurrão retirada da calibração | Diego Sousa Leite |
| 1.2 | 01/12/2026 | Medições pendentes retiradas dos limites | Diego Sousa Leite |
| 1.3 | 01/12/2026 | Cenários rodados com a versão final (`v1.0-fit`) | Diego Sousa Leite |
| 1.4 | 01/12/2026 | As situações que falham no simulador foram testadas na arena, sem quedas | Diego Sousa Leite |

<p align="center">Fonte: autoria própria.</p>
