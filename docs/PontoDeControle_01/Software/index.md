# Software — PC1

Artefatos de Software para este Ponto de Controle. Esta página apresenta a organização da área e indexa os artefatos já publicados.

## Organização da área

A área de Software do Grupo 03 é coordenada por **Diego Sousa Leite** e organizada em quatro frentes de trabalho, além da coordenação. O coordenador não fica alocado em uma frente fixa: a atuação é flutuante, passando periodicamente por todos os times para oferecer suporte técnico no desenvolvimento do código, parear na resolução de bugs e garantir que a arquitetura geral do sistema esteja alinhada entre as frentes.

| Frente | Integrantes | GitLab | Escopo principal |
| :--- | :--- | :--- | :--- |
| Coordenação | Diego Sousa Leite | [soousadiegoo](https://gitlab.com/soousadiegoo) | Gestão do ciclo de vida, acompanhamento do cronograma, validação da arquitetura C++ e suporte técnico. |
| Sensor Inimigo | Pedro Henrique Fernandino da Silva<br>Danilo Carvalho Antunes<br>Letícia Resende da Silva | [phfla4255](https://gitlab.com/phfla4255)<br>[Danilo-Carvalho-Antunes](https://gitlab.com/Danilo-Carvalho-Antunes)<br>[LeticiaResende23](https://gitlab.com/LeticiaResende23) | Implementação da lógica de leitura e tratamento de dados dos sensores de detecção do adversário. |
| Controle do Motor | Gabriel Lima da Silva<br>Gabriel Soares dos Anjos<br>Letícia Torres Soares Martins | [gabriel-lima258](https://gitlab.com/gabriel-lima258)<br>[SAnjos3](https://gitlab.com/SAnjos3)<br>[leticiatmartins](https://gitlab.com/leticiatmartins) | Atuação sobre os motores, controle dos LEDs de estado e implementação do atraso obrigatório de partida. |
| Sensor de Borda | Marco Tulio Soares de Deus<br>João Vitor Lopes Ribeiro<br>João Pedro Ferreira Moraes | [MarcoTulioSoares](https://gitlab.com/MarcoTulioSoares)<br>[Joa0V](https://gitlab.com/Joa0V)<br>[JoaoPedro2206](https://gitlab.com/JoaoPedro2206) | Detecção prioritária dos limites da arena via interrupções (ISRs), para evitar a queda da borda da tábua. |
| Integração | Douglas Marinho Martins<br>Rodrigo Mattos de Figueiredo Ayres Bezerra<br>Enrico Martins Mantoan Zoratto | [M4RINH0](https://gitlab.com/M4RINH0)<br>[Rodrigomfab88](https://gitlab.com/Rodrigomfab88)<br>[EnricoZoratto](https://gitlab.com/EnricoZoratto) | Estruturação da máquina de estados geral, consolidação e versionamento. |

## Stack tecnológica

| Item | Definição |
| :--- | :--- |
| Hardware alvo | **ESP32-S3** (família ESP) |
| Framework | **ESP-IDF** (Espressif IoT Development Framework) |
| Linguagem | **C++**, com foco em orientação a objetos para mapeamento de hardware |
| Ferramenta de diagramação | [draw.io](https://app.diagrams.net/) nos diagramas de Casos de Uso, Protocolos de Comunicação e Máquina de Estados — arquivos-fonte versionados em [`docs/PontoDeControle_01/Software/assets/`](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/projeto-grupo-03/-/tree/main/docs/PontoDeControle_01/Software/assets); [Lucidchart](https://www.lucidchart.com/) no Diagrama de Classes |

## Artefatos publicados

Cada frente é "dona" de um tipo de diagrama e o construiu englobando o **sistema inteiro**, coletando junto às demais frentes as informações necessárias.

| Artefato | Frente | Responsáveis | O que responde |
| :--- | :--- | :--- | :--- |
| [Diagrama de Casos de Uso](diagrama-casos-de-uso.md) | Sensor Inimigo | Pedro Henrique Fernandino da Silva, Danilo Carvalho Antunes, Letícia Resende da Silva, Diego Sousa Leite | Quem interage com o robô e quais funcionalidades ele precisa oferecer. |
| [Diagrama de Classes](diagrama-de-classes.md) | Controle do Motor | Gabriel Lima da Silva, Gabriel Soares dos Anjos, Letícia Torres Soares Martins (revisão: Diego Sousa Leite) | Como o firmware C++ se organiza em classes, atributos, métodos e relacionamentos. |
| [Diagrama de Protocolos de Comunicação](diagrama-protocolos-comunicacao.md) | Sensor de Borda | Marco Tulio Soares de Deus, João Vitor Lopes Ribeiro, João Pedro Ferreira Moraes, Diego Sousa Leite | Como a informação circula no sistema: entre os componentes do firmware e entre estes e os dispositivos físicos. |
| [Diagrama Funcional / Máquina de Estados](diagrama-maquina-de-estados.md) | Integração | Douglas Marinho Martins, Rodrigo Mattos de Figueiredo Ayres Bezerra, Enrico Martins Mantoan Zoratto, Diego Sousa Leite | Em que estado o robô está a cada instante e o que dispara cada transição. |

Os quatro artefatos são complementares e se referenciam mutuamente: os casos de uso definem o escopo funcional, a máquina de estados o sequencia no tempo, o diagrama de classes o realiza em código e o diagrama de protocolos mostra como esses componentes conversam em tempo de execução. A enumeração `EstadoRobo` do diagrama de classes e os estados da máquina de estados são o mesmo conjunto, e os componentes do diagrama de protocolos são exatamente as classes definidas no diagrama de classes.

## Histórico de Versões

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 11/09/2026 | Atualização do index para entrega, com a organização da área, a stack tecnológica e a tabela de artefatos publicados | Diego Sousa Leite |
| 1.1 | 11/09/2026 | Atualização do caminho dos arquivos-fonte após a mudança para a pasta `assets/` local da área | Arthur Carvalho Leite |
