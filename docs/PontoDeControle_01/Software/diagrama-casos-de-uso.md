# Diagrama de Casos de Uso

- **Ponto de Controle:** PC1
- **Área:** Software
- **Frente responsável:** Sensor Inimigo

**Responsáveis pelo artefato:**

| Integrante | GitLab | Papel neste artefato |
| :--- | :--- | :--- |
| Pedro Henrique Fernandino da Silva | [phfla4255](https://gitlab.com/phfla4255) | Elaboração do diagrama |
| Danilo Carvalho Antunes | [Danilo-Carvalho-Antunes](https://gitlab.com/Danilo-Carvalho-Antunes) | Elaboração do diagrama |
| Letícia Resende da Silva | [LeticiaResende23](https://gitlab.com/LeticiaResende23) | Elaboração do diagrama |
| Diego Sousa Leite | [soousadiegoo](https://gitlab.com/soousadiegoo) | Elaboração do diagrama |

## 1. Introdução

Este artefato apresenta o **Diagrama de Casos de Uso** do robô de sumô autônomo do Grupo 03. Ele responde à pergunta mais externa que se pode fazer ao sistema: *quem interage com o robô, o que cada um espera dele e quais funcionalidades o robô precisa oferecer para que a partida aconteça conforme as regras do desafio?*

O diagrama é deliberadamente independente de tecnologia — não menciona ESP32, sensores, pinos nem linguagem de programação. Ele fixa **o que** o sistema faz, e não **como**. Essa fronteira é importante porque o mesmo conjunto de casos de uso continua válido mesmo que a equipe troque o sensor de distância, o driver de motor ou a estratégia de combate; o que muda nesse caso são os demais diagramas de Software, não este.

Conforme a divisão de responsabilidades definida no *Planejamento da Equipe de Software — Sumô de Robôs*, a construção deste diagrama coube à frente **Sensor Inimigo**, com a orientação de que ele deve englobar o **sistema inteiro** — e não apenas o escopo daquela frente —, o que exigiu levantamento das interações previstas junto às frentes de Controle do Motor, Sensor de Borda e Integração.

## 2. Metodologia

O diagrama foi elaborado na notação **UML 2.5 de Casos de Uso**, utilizando a ferramenta [draw.io](https://app.diagrams.net/), cujo arquivo-fonte editável está versionado junto com esta documentação. A construção seguiu quatro passos:

1. **Levantamento das fontes de requisito** — leitura das regras oficiais do Desafio de Sumô de Robôs e dos requisitos de alto nível já registrados no [Termo de Abertura](../Geral/termo-abertura.md), destacando toda obrigação que se traduzisse em um comportamento observável do robô (ativação manual, imobilidade de 5 ± 0,2 s, sinalização por LED, autonomia total durante a partida, prevenção de queda da borda da tábua).
2. **Identificação dos atores** — classificação em ator primário (quem inicia a interação e obtém valor dela) e atores secundários (entidades externas que participam do caso de uso sem iniciá-lo).
3. **Definição da fronteira do sistema** — o retângulo rotulado *Sistema: Robô de Sumô Autônomo* delimita o que é responsabilidade do firmware embarcado; tudo desenhado fora dele é ambiente.
4. **Decomposição por `«include»` e `«extend»`** — separação entre comportamento obrigatório (sempre executado) e comportamento condicional (executado apenas quando um evento do ambiente ocorre).

**Convenções de leitura adotadas**, conforme a legenda do próprio diagrama:

| Elemento | Significado |
| :--- | :--- |
| Linha cheia | Associação entre um ator e um caso de uso do qual ele participa |
| `«include»` | O caso de uso base **sempre** executa o caso incluído; a seta aponta do caso base para o caso incluído |
| `«extend»` | Comportamento **condicional**; a seta aponta do caso que estende para o caso base, e a condição é indicada entre colchetes |
| Retângulo externo | Fronteira do sistema — separa o firmware embarcado do ambiente |

## 3. Desenvolvimento

### 3.1 Diagrama

![Diagrama de Casos de Uso do robô de sumô autônomo, com o ator Operador ativando o robô e os atores secundários Ambiente da arena e Robô adversário](assets/diagrama-casos-de-uso.png)

<p align="center"><strong>Figura 1</strong> — Diagrama de Casos de Uso do Robô de Sumô Autônomo</p>

[Abrir imagem em tamanho original](assets/diagrama-casos-de-uso.png) · [Arquivo-fonte editável (diagrams.net)](assets/diagrama-casos-de-uso.drawio) · [Ver pasta de assets no GitLab](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/projeto-grupo-03/-/tree/main/docs/PontoDeControle_01/Software/assets)

### 3.2 Atores

| Ator | Tipo | Papel no sistema |
| :--- | :--- | :--- |
| **Operador (membro da equipe)** | Primário | Única pessoa autorizada a interagir com o robô. Atua em dois momentos: no início do round, acionando o botão de partida, e a qualquer instante, acionando o *kill switch* mecânico em caso de emergência. Fora esses dois pontos, não há interação humana — a regra do desafio proíbe qualquer controle externo depois do início da partida. |
| **Ambiente da arena** | Secundário | Representa a arena física, em especial a faixa de borda que delimita a área de combate. Não toma iniciativa: é a fonte do estímulo que o robô percebe no caso de uso *Detectar borda da arena*. |
| **Robô adversário** | Secundário | Representa o oponente. É simultaneamente o alvo do caso de uso *Atacar adversário* e a fonte do estímulo percebido em *Detectar adversário*. |

A modelagem de *Ambiente da arena* e *Robô adversário* como atores — e não como elementos internos — é o que torna explícito que o robô é um sistema **reativo**: seu comportamento em combate é determinado por eventos externos que ele não controla, e não por um roteiro fixo.

### 3.3 Casos de uso

| # | Caso de uso | Descrição |
| :-: | :--- | :--- |
| UC01 | **Ativar robô** | Caso de uso de entrada do sistema. O Operador aciona o botão de partida e, a partir daí, o robô assume o controle integral do round. É o único ponto em que uma ação humana dá início ao comportamento autônomo. |
| UC02 | **Acionar parada de emergência (*kill switch* mecânico)** | O Operador interrompe o funcionamento do robô a qualquer momento. Aparece como caso de uso porque é uma interação prevista do ator com o sistema, mas trata-se de um corte físico de alimentação — não depende do firmware para funcionar. |
| UC03 | Aguardar atraso de partida (5 s ± 0,2 s) | Após a ativação, o robô permanece obrigatoriamente imóvel pela janela de tempo exigida pelas regras, antes de qualquer movimento. |
| UC04 | Sinalizar estado do robô (LED) | Indicação visual externa do estado corrente: LED vermelho durante a espera e o atraso de partida, LED verde após o início efetivo do combate. |
| UC05 | **Executar combate autônomo** | Caso de uso central do sistema. Agrupa todo o comportamento do robô durante o round: procurar, atacar e escapar da borda, sem qualquer intervenção externa. |
| UC06 | Buscar adversário | Varredura da arena em busca do oponente. É o comportamento padrão do combate — o estado ao qual o robô sempre retorna quando não há alvo nem borda. |
| UC07 | Atacar adversário | Avanço e empurrão do oponente na direção da saída da arena, executado enquanto o contato/detecção se mantém. |
| UC08 | Executar fuga da borda | Manobra de recuo e reorientação disparada ao perceber o limite da arena, para impedir a derrota imediata prevista nas regras. |
| UC09 | Detectar borda da arena | Percepção do limite da área de combate a partir do estímulo do ambiente. |
| UC10 | Detectar adversário | Percepção da presença e da posição relativa do oponente. |

### 3.4 Relacionamentos

**Relações `«include»` — comportamento obrigatório:**

| Caso base | Inclui | Justificativa |
| :--- | :--- | :--- |
| Ativar robô | Aguardar atraso de partida | Não existe ativação válida sem a espera de 5 ± 0,2 s; ignorá-la implica penalidade em partida. |
| Ativar robô | Sinalizar estado do robô (LED) | A sinalização visual acompanha obrigatoriamente todo o ciclo de ativação e combate. |
| Ativar robô | Executar combate autônomo | Terminado o atraso, o combate começa automaticamente — não há uma segunda ação humana entre uma coisa e outra. |
| Executar combate autônomo | Buscar adversário | A busca é o comportamento-base do combate: sempre acontece, mesmo que nenhum oponente ou borda seja percebido. |
| Buscar adversário | Detectar adversário | Buscar é, por definição, executar continuamente a detecção. |
| Executar fuga da borda | Detectar borda da arena | A fuga só existe como consequência de uma detecção de borda. |

**Relações `«extend»` — comportamento condicional:**

| Caso que estende | Caso base | Condição |
| :--- | :--- | :--- |
| Executar fuga da borda | Executar combate autônomo | `[borda detectada]` |
| Atacar adversário | Executar combate autônomo | `[adversário detectado]` |

A escolha de `«extend»` para ataque e fuga — e não `«include»` — é o ponto de projeto mais relevante do diagrama: ela registra que **um round válido pode terminar sem que o robô ataque uma única vez ou chegue perto da borda**. Ataque e fuga são reações a eventos externos, não etapas obrigatórias de um roteiro.

### 3.5 Fluxo principal de leitura

Lendo o diagrama de cima para baixo e da esquerda para a direita, o ciclo completo de uma partida é:

1. O **Operador** aciona *Ativar robô* (UC01).
2. A ativação obriga a execução de *Aguardar atraso de partida* (UC03) e de *Sinalizar estado do robô* (UC04) — o LED vermelho comunica externamente que o robô está imóvel e no aguardo.
3. Encerrada a janela de 5 ± 0,2 s, a ativação entrega o controle a *Executar combate autônomo* (UC05), sinalizado pelo LED verde.
4. Dentro do combate, *Buscar adversário* (UC06) roda sempre, apoiando-se em *Detectar adversário* (UC10), alimentado pelo ator **Robô adversário**.
5. Quando a condição `[adversário detectado]` é satisfeita, *Atacar adversário* (UC07) estende o combate.
6. Quando a condição `[borda detectada]` é satisfeita — a partir do estímulo do ator **Ambiente da arena** em *Detectar borda da arena* (UC09) —, *Executar fuga da borda* (UC08) estende o combate.
7. Em qualquer instante do ciclo, o **Operador** pode acionar *Acionar parada de emergência* (UC02), encerrando o funcionamento independentemente do estado em que o robô estiver.

### 3.6 Rastreabilidade com as regras do desafio

| Regra do desafio | Caso de uso que a atende |
| :--- | :--- |
| Ativação manual por um integrante da equipe | UC01 — Ativar robô |
| Imobilidade obrigatória por 5 ± 0,2 s após a ativação | UC03 — Aguardar atraso de partida |
| Sinalização visual de estado (LED vermelho / LED verde) | UC04 — Sinalizar estado do robô |
| Robô 100% autônomo, sem controle externo após o início | UC05 — Executar combate autônomo (nenhuma associação com o ator Operador) |
| Vitória por empurrão / desestabilização do oponente | UC07 — Atacar adversário |
| Derrota imediata caso o próprio robô saia (caia) da tábua de combate | UC08/UC09 — Executar fuga da borda / Detectar borda da arena |
| Chave geral de fácil acesso | UC02 — Acionar parada de emergência |

O fato de o ator **Operador** não possuir nenhuma associação com *Executar combate autônomo* nem com seus casos derivados é, por si só, a representação gráfica do requisito de autonomia total: depois de UC01, a única linha que ainda liga o Operador ao sistema é a da parada de emergência.

## 4. Conclusão

O Diagrama de Casos de Uso fixa a fronteira do sistema e o escopo funcional do firmware para o PC1: dez casos de uso, um ator primário e dois atores secundários. Ele é o ponto de partida dos demais artefatos de Software — cada caso de uso listado aqui reaparece adiante ou como um estado da [Máquina de Estados](diagrama-maquina-de-estados.md), ou como um método das classes do [Diagrama de Classes](diagrama-de-classes.md), o que permite verificar se alguma funcionalidade prevista ficou sem implementação correspondente.

## 5. Documentos Relacionados

- [Diagrama de Classes](diagrama-de-classes.md) — estrutura orientada a objetos que realiza estes casos de uso.
- [Diagrama de Protocolos de Comunicação](diagrama-protocolos-comunicacao.md) — comunicação entre os componentes de software que realizam estes casos de uso.
- [Diagrama Funcional / Máquina de Estados](diagrama-maquina-de-estados.md) — sequenciamento temporal dos casos de uso de combate.
- [Software — PC1](index.md) — índice dos artefatos da área.
- [Termo de Abertura do Projeto](../Geral/termo-abertura.md) — requisitos de alto nível que originaram os casos de uso.

## 6. Referências

1. OBJECT MANAGEMENT GROUP. *OMG Unified Modeling Language (OMG UML), Version 2.5.1.* Needham: OMG, 2017. Disponível em: [https://www.omg.org/spec/UML/2.5.1/](https://www.omg.org/spec/UML/2.5.1/).
2. UNIVERSIDADE DE BRASÍLIA. *Desafio: Sumô de Robôs.* Brasília: Universidade de Brasília, 2026. Disponível em: [Regras do Desafio de Sumô de Robôs](https://drive.google.com/file/d/1H4QkGsBP4QyENfuXMokvxSG20EZYApXl/view?usp=sharing).
3. UNIVERSIDADE DE BRASÍLIA. *Plano de ensino: Projeto Integrador 2 - FGA0250, semestre 2026.2.* Brasília: Universidade de Brasília, 2026. Disponível em: [Plano de ensino PI2](https://drive.google.com/file/d/1yDFsERKb-zhfEwyTV8nZBif9z-dP4Jpj/view?usp=sharing).
4. GRUPO 03 - PROJETO INTEGRADOR 2. *Planejamento de Equipe de Software — Sumô de Robôs.* Brasília, 2026.

## Histórico de Versões

| Versão | Data | Descrição | Autor |
| :----: | :--- | :--- | :--- |
| 1.0 | 09/09/2026 | Elaboração do Diagrama de Casos de Uso e publicação do artefato | Pedro Henrique Fernandino da Silva, Danilo Carvalho Antunes, Letícia Resende da Silva, Diego Sousa Leite |
| 1.1 | 11/09/2026 | Imagem e arquivo-fonte movidos para uma pasta `assets/` local da área (antes em `docs/assets/`); adição do link para a pasta de assets no GitLab | Arthur Carvalho Leite |
