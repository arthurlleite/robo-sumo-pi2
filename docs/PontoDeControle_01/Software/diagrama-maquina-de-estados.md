# Diagrama Funcional / Máquina de Estados

- **Ponto de Controle:** PC1
- **Área:** Software
- **Frente responsável:** Integração

**Responsáveis pelo artefato:**

| Integrante | GitLab | Papel neste artefato |
| :--- | :--- | :--- |
| Douglas Marinho Martins | [M4RINH0](https://gitlab.com/M4RINH0) | Elaboração do diagrama |
| Rodrigo Mattos de Figueiredo Ayres Bezerra | [Rodrigomfab88](https://gitlab.com/Rodrigomfab88) | Elaboração do diagrama |
| Enrico Martins Mantoan Zoratto | [EnricoZoratto](https://gitlab.com/EnricoZoratto) | Elaboração do diagrama |
| Diego Sousa Leite | [soousadiegoo](https://gitlab.com/soousadiegoo) | Elaboração do diagrama |

## 1. Introdução

Este artefato apresenta o **Diagrama Funcional / Máquina de Estados** do robô de sumô autônomo do Grupo 03 — o artefato que consolida a lógica geral do firmware e responde à pergunta central do comportamento autônomo: *em cada instante da partida, o que o robô está fazendo, e o que precisa acontecer para que ele passe a fazer outra coisa?*

Enquanto o [Diagrama de Casos de Uso](diagrama-casos-de-uso.md) lista as funcionalidades e o [Diagrama de Classes](diagrama-de-classes.md) organiza o código, é aqui que o **tempo** entra na modelagem. A máquina de estados é o que garante que o robô nunca esteja em situação indefinida: cada evento — botão pressionado, borda detectada, oponente perdido, falha de sensor — tem um destino previsto. Em uma partida em que sair da tábua significa derrota imediata, essa completude não é preciosismo de modelagem: é o mecanismo que impede comportamento imprevisto em campo.

Conforme a divisão de responsabilidades do *Planejamento da Equipe de Software — Sumô de Robôs*, a construção deste diagrama coube à frente de **Integração**, cujo escopo é justamente a estruturação da máquina de estados geral e a unificação, em um laço principal, das classes desenvolvidas pelas demais frentes.

## 2. Metodologia

O diagrama foi elaborado na notação **UML 2.5 de Máquina de Estados**, com a ferramenta [draw.io](https://app.diagrams.net/) e arquivo-fonte editável versionado junto a esta documentação.

Convenções de leitura, conforme a legenda do próprio diagrama:

| Elemento | Significado |
| :--- | :--- |
| Círculo cheio | Pseudoestado inicial — ponto de entrada da máquina ao energizar |
| Círculo duplo | Estado final — encerramento do ciclo de operação |
| Retângulo arredondado | Estado; o texto secundário descreve a ação executada enquanto o robô permanece nele |
| Seta rotulada | Transição; o rótulo é o **evento** que a dispara |
| Retângulo tracejado (`COMBATE`) | **Estado composto** — agrupa subestados; uma seta que parte de sua borda vale para **qualquer** subestado interno |

O uso do **estado composto** é o recurso de modelagem mais importante do diagrama e o que o mantém legível: sem ele, a transição para `PARADA_SEGURA` precisaria ser desenhada três vezes, uma a partir de cada subestado de combate.

A modelagem partiu dos requisitos de comportamento registrados no [Termo de Abertura](../Geral/termo-abertura.md) e nas regras oficiais do desafio, e foi validada contra a enumeração `EstadoRobo` do diagrama de classes — os dois artefatos declaram o mesmo conjunto de estados.

## 3. Desenvolvimento

### 3.1 Diagrama

![Máquina de estados do robô, partindo de INICIALIZACAO e ESPERA, passando por ATRASO_PARTIDA para o estado composto COMBATE, com os subestados BUSCA, ATAQUE e FUGA_BORDA, e os estados terminais FALHA e PARADA_SEGURA](assets/diagrama-maquina-de-estados.png)

<p align="center"><strong>Figura 1</strong> — Máquina de Estados do Robô de Sumô Autônomo</p>

[Abrir imagem em tamanho original](assets/diagrama-maquina-de-estados.png) · [Arquivo-fonte editável (diagrams.net)](assets/diagrama-maquina-de-estados.drawio) · [Ver pasta de assets no GitLab](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/projeto-grupo-03/-/tree/main/docs/PontoDeControle_01/Software/assets)

### 3.2 Estados

| Estado | Ação executada no estado | Descrição |
| :--- | :--- | :--- |
| `INICIALIZACAO` | Autoteste dos sensores | Estado de entrada, alcançado ao energizar o robô. Configura os periféricos e verifica se sensores, drivers e barramentos respondem. É o único ponto em que uma falha de hardware pode ser detectada **antes** de o robô se mover. |
| `ESPERA` | LED vermelho aceso | O robô está pronto e aguarda o acionamento manual. O LED vermelho comunica externamente essa condição, conforme exigido pelas regras. |
| `ATRASO_PARTIDA` | Imóvel, LED vermelho aceso | Janela obrigatória de 5 ± 0,2 s após o acionamento, durante a qual o robô não pode se mover. |
| `BUSCA` | Varredura, LED verde aceso | Estado-base do combate: o robô percorre a arena procurando o adversário. O LED verde acende aqui, sinalizando que o combate começou. |
| `ATAQUE` | Empurra o oponente | Avanço em direção ao adversário detectado, com o objetivo de empurrá-lo para fora da arena. |
| `FUGA_BORDA` | Recua e reorienta | Manobra de escape acionada ao perceber o limite da arena — o comportamento que evita a derrota imediata por queda da borda da tábua. |
| `FALHA` | Motores desabilitados | Estado terminal alcançado quando o autoteste inicial não passa. O robô nunca chega a se mover. |
| `PARADA_SEGURA` | Motores parados e desabilitados | Estado terminal alcançado por falha detectada **durante** o combate. Os motores são parados e, além disso, desabilitados. |

### 3.3 Transições

| # | Origem | Evento | Destino |
| :-: | :--- | :--- | :--- |
| T01 | *(inicial)* | Energização do robô | `INICIALIZACAO` |
| T02 | `INICIALIZACAO` | autoteste concluído | `ESPERA` |
| T03 | `INICIALIZACAO` | falha no autoteste | `FALHA` |
| T04 | `ESPERA` | botão de partida pressionado | `ATRASO_PARTIDA` |
| T05 | `ATRASO_PARTIDA` | 5 s ± 0,2 s decorridos | `COMBATE` → `BUSCA` |
| T06 | `BUSCA` | oponente detectado | `ATAQUE` |
| T07 | `ATAQUE` | perde contato | `BUSCA` |
| T08 | `BUSCA` | borda detectada | `FUGA_BORDA` |
| T09 | `ATAQUE` | borda detectada (prioritária) | `FUGA_BORDA` |
| T10 | `FUGA_BORDA` | manobra concluída | `BUSCA` |
| T11 | `COMBATE` *(qualquer subestado)* | falha detectada | `PARADA_SEGURA` |
| T12 | `FALHA` | — | *(final)* |
| T13 | `PARADA_SEGURA` | — | *(final)* |

### 3.4 Sequência de partida

As transições T01 a T05 formam uma cadeia rígida, sem atalhos, que traduz diretamente as regras do desafio:

1. **Energização → `INICIALIZACAO`.** O autoteste roda antes de qualquer coisa. Um robô que se movesse com um sensor de borda defeituoso perderia o round na primeira aproximação da borda da tábua — daí a verificação ser pré-condição, e não diagnóstico posterior.
2. **`INICIALIZACAO` → `ESPERA`** (autoteste concluído) **ou → `FALHA`** (falha no autoteste). É o primeiro ponto de decisão da máquina, e o único caminho de entrada em `FALHA`.
3. **`ESPERA` → `ATRASO_PARTIDA`**, disparado pelo botão de partida. Essa é a **única** transição da máquina inteira provocada por uma ação humana — a representação, no domínio do tempo, do requisito de autonomia total registrado no diagrama de casos de uso.
4. **`ATRASO_PARTIDA` → `BUSCA`**, após 5 s ± 0,2 s. O robô permanece imóvel com o LED vermelho aceso durante toda a janela; só ao expirá-la o LED verde acende e o combate começa.

Vale notar que `ESPERA` e `ATRASO_PARTIDA` executam ações visualmente idênticas — imóvel, LED vermelho aceso — mas são estados distintos, e devem ser. Em `ESPERA` o robô aguarda indefinidamente por um evento externo; em `ATRASO_PARTIDA` ele conta um tempo determinado e transita sozinho. Fundi-los tornaria impossível verificar o cumprimento da janela de 5 ± 0,2 s.

### 3.5 O estado composto `COMBATE`

Todo o comportamento autônomo do round acontece dentro de `COMBATE`, que agrupa três subestados em um ciclo:

- **`BUSCA` é o centro.** Todas as transições internas partem dele ou retornam a ele. É o comportamento padrão: sem oponente à vista e sem borda por perto, o robô procura.
- **`ATAQUE` é um desvio temporário.** Entra-se nele por *oponente detectado* e sai-se por *perde contato* — de volta à busca. O robô não fica preso atacando: perdida a referência, ele volta a procurar.
- **`FUGA_BORDA` é o desvio de segurança.** Entra-se nele a partir de **qualquer** subestado — inclusive de `ATAQUE` — e sai-se por *manobra concluída*, retornando à busca.

O ciclo é fechado: não existe subestado do qual não se possa retornar a `BUSCA`, o que impede que o robô fique travado em um comportamento até o fim do round.

### 3.6 Prioridade da borda sobre o ataque

A transição **T09** (`ATAQUE` → `FUGA_BORDA`, rotulada *"borda detectada (prioritária)"*) é a decisão de projeto mais importante do diagrama.

O cenário que ela resolve é concreto e provável: o robô está empurrando o adversário com sucesso, avançando, e nesse exato movimento se aproxima da própria borda. Nesse instante os dois estímulos coexistem — há oponente detectado **e** há borda detectada. A palavra *prioritária* fixa a regra de desempate: **a borda sempre vence**.

A justificativa está nas regras do desafio. Empurrar o adversário para fora é a condição de vitória; sair da tábua é **derrota imediata**. Os dois desfechos não são simétricos, e a máquina de estados reflete essa assimetria — o robô abandona um ataque em andamento para se salvar. Essa mesma precedência precisa estar implementada no método `EstrategiaCombate::decidirMovimento()`, descrito no [Diagrama de Classes](diagrama-de-classes.md): ao avaliar as detecções recebidas, a condição de borda é testada antes da condição de oponente.

O suporte arquitetural para essa prioridade também já está previsto: conforme o [Diagrama de Protocolos de Comunicação](diagrama-protocolos-comunicacao.md), a detecção de borda é um dos dois únicos caminhos assíncronos do firmware: os quatro sensores TCRT5000 chegam ao microcontrolador por GPIO com **interrupção dedicada**, e não por consulta periódica — ela interrompe o que o firmware estiver fazendo, inclusive um ataque em curso.

### 3.7 Tratamento de falhas

A máquina prevê dois desfechos distintos para falha, e a diferença entre eles está no **momento** em que ocorre:

| | `FALHA` | `PARADA_SEGURA` |
| :--- | :--- | :--- |
| Quando ocorre | Antes da partida, no autoteste | Durante o combate |
| Origem | `INICIALIZACAO` | `COMBATE` (qualquer subestado) |
| Ação | Motores desabilitados | Motores parados **e** desabilitados |
| Movimento prévio | O robô nunca se moveu | O robô estava em movimento |

A distinção não é redundância: em `FALHA` basta impedir o acionamento, pois nada está girando; em `PARADA_SEGURA` é preciso primeiro **interromper** o movimento em curso e só então cortar a habilitação do driver — sequência que corresponde exatamente ao método `Robo::entrarParadaSegura()` do diagrama de classes.

A transição T11 é desenhada a partir da **borda** do estado composto, e não de um subestado específico. Isso significa que uma falha detectada em `BUSCA`, `ATAQUE` ou `FUGA_BORDA` leva igualmente à parada segura — o robô não precisa terminar a manobra em curso para reagir. Ambos os estados são terminais: conduzem ao estado final, e a saída deles só acontece por reinicialização.

### 3.8 A chave de segurança não é um estado

A nota no canto superior esquerdo do diagrama registra explicitamente que a **chave de segurança (*kill switch*) não gera transição**.

A chave corta a alimentação: o sistema é **desenergizado**, e não levado a um estado. Não existe seta para ela no diagrama porque, do ponto de vista da máquina de estados, não há para onde ir — o microcontrolador simplesmente deixa de executar.

A consequência prática está na própria nota: ao religar, o robô parte de `INICIALIZACAO` — refazendo o autoteste — e **só volta a se mover após um novo acionamento do botão de partida**. Não há retomada do estado anterior. Esse comportamento é deliberado: depois de uma parada de emergência, o robô nunca volta a se mover sozinho.

Modelar a chave como estado seria, além de incorreto, perigoso — sugeriria que o firmware participa da parada de emergência, quando toda a sua confiabilidade vem justamente de **não** depender dele. O detalhamento elétrico do corte de alimentação é matéria dos artefatos da área de Eletrônica e Energia.

### 3.9 Rastreabilidade com as regras do desafio

| Regra do desafio | Elemento da máquina que a atende |
| :--- | :--- |
| Ativação manual pelo operador | T04 — `ESPERA` → `ATRASO_PARTIDA` |
| Imobilidade por 5 ± 0,2 s após a ativação | Estado `ATRASO_PARTIDA` e transição T05 |
| LED vermelho na espera / LED verde no combate | Ações de `ESPERA`, `ATRASO_PARTIDA` e `BUSCA` |
| Robô 100% autônomo após o início | Ausência de qualquer transição por ação humana dentro de `COMBATE` |
| Vitória por empurrão do oponente | Estado `ATAQUE` |
| Derrota imediata por queda da borda da tábua | Estado `FUGA_BORDA` e a prioridade da transição T09 |
| Tratamento de falhas e comportamento seguro | Estados `FALHA` e `PARADA_SEGURA` |
| Chave geral de fácil acesso | Nota do *kill switch* — corte físico, fora da máquina |

## 4. Conclusão

A Máquina de Estados consolida, para o PC1, o comportamento dinâmico completo do firmware: oito estados, treze transições e um estado composto que agrupa o ciclo de combate. Ela integra em um único artefato as contribuições das quatro frentes de Software — a temporização e a sinalização da frente de Controle do Motor, a detecção prioritária da frente de Sensor de Borda, a percepção do adversário da frente de Sensor Inimigo e a orquestração da frente de Integração — e define, sem ambiguidade, o destino de cada evento previsto na partida. É o artefato que serve de referência direta para a implementação do laço principal na Fase 3 do projeto.

## 5. Documentos Relacionados

- [Diagrama de Classes](diagrama-de-classes.md) — enumeração `EstadoRobo` e métodos que realizam as transições.
- [Diagrama de Protocolos de Comunicação](diagrama-protocolos-comunicacao.md) — mecanismo pelo qual os eventos de hardware chegam ao laço de controle.
- [Diagrama de Casos de Uso](diagrama-casos-de-uso.md) — funcionalidades sequenciadas por esta máquina.
- [Software — PC1](index.md) — índice dos artefatos da área.
- [Termo de Abertura do Projeto](../Geral/termo-abertura.md) — requisitos de comportamento que originaram os estados.

## 6. Referências

1. OBJECT MANAGEMENT GROUP. *OMG Unified Modeling Language (OMG UML), Version 2.5.1.* Needham: OMG, 2017. Disponível em: [https://www.omg.org/spec/UML/2.5.1/](https://www.omg.org/spec/UML/2.5.1/).
2. UNIVERSIDADE DE BRASÍLIA. *Desafio: Sumô de Robôs.* Brasília: Universidade de Brasília, 2026. Disponível em: [Regras do Desafio de Sumô de Robôs](https://drive.google.com/file/d/1H4QkGsBP4QyENfuXMokvxSG20EZYApXl/view?usp=sharing).
3. UNIVERSIDADE DE BRASÍLIA. *Plano de ensino: Projeto Integrador 2 - FGA0250, semestre 2026.2.* Brasília: Universidade de Brasília, 2026. Disponível em: [Plano de ensino PI2](https://drive.google.com/file/d/1yDFsERKb-zhfEwyTV8nZBif9z-dP4Jpj/view?usp=sharing).
4. ESPRESSIF SYSTEMS. *ESP-IDF Programming Guide.* Disponível em: [https://docs.espressif.com/projects/esp-idf/en/stable/](https://docs.espressif.com/projects/esp-idf/en/stable/).
5. GRUPO 03 - PROJETO INTEGRADOR 2. *Planejamento de Equipe de Software — Sumô de Robôs.* Brasília, 2026.

## Histórico de Versões

| Versão | Data | Descrição | Autor |
| :----: | :--- | :--- | :--- |
| 1.0 | 09/09/2026 | Elaboração do Diagrama Funcional / Máquina de Estados e publicação do artefato | Douglas Marinho Martins, Rodrigo Mattos de Figueiredo Ayres Bezerra, Enrico Martins Mantoan Zoratto, Diego Sousa Leite |
| 1.1 | 11/09/2026 | Imagem e arquivo-fonte movidos para uma pasta `assets/` local da área (antes em `docs/assets/`); adição do link para a pasta de assets no GitLab | Arthur Carvalho Leite |
