# Ponto de Controle 2

Esta página apresenta os objetivos do Ponto de Controle 2 (PC2), o que o plano de ensino exige para ele e onde, nesta documentação, está cada entrega do Grupo 03.

## Objetivos do PC2

Segundo o plano de ensino da disciplina, o PC2 avalia os resultados da **Fase 3, Projeto e construção de subsistemas da solução proposta**, na qual a equipe deve:

- Realizar o projeto dos componentes e subsistemas do robô com base em critérios técnicos de engenharia (modelagem, cálculos, simulações e testes computacionais);
- Construir os componentes e subsistemas previstos (estrutura, eletrônica, energia e software embarcado);
- Testar os componentes e subsistemas;
- Avaliar e homologar os resultados obtidos.

## Datas oficiais

| Atividade | Data |
| :--- | :--- |
| Entrega do relatório do PC2 | 17/10/2026 ou 19/10/2026, conforme a data da apresentação |
| Apresentações do PC2 | 21/10/2026 e 23/10/2026 |

## Checklist do plano de ensino

A tabela confere cada exigência do plano de ensino para o PC2 com o artefato que a atende.

| Exigência do plano de ensino | Onde está | Situação |
| :--- | :--- | :--- |
| Projeto com modelagem e cálculos matemáticos | Estruturas: [Sistema de Propulsão](Estruturas/Sistema_de_Propulsão.md) e [Cálculo Estrutural](Estruturas/Cálculo_Estrutural.md). Eletrônica e Energia: [Memória de Cálculo](Eletronica-Energia/memoria-de-calculo.md) | Atendida |
| Simulação e testes computacionais | Estruturas: simulação numérica em [Fabricação e Testes](Estruturas/Fabricação_e_Testes.md). Software: 384 testes em computador e simulação no Wokwi. Eletrônica: [Validação por Testes de Software](Eletronica-Energia/validacao-por-testes-de-software.md) | Atendida |
| Construção dos subsistemas | Chassi e rodas em [Fabricação e Testes](Estruturas/Fabricação_e_Testes.md); placas em [Protótipos e Esquemático](Eletronica-Energia/diagrama-prototipo.md) e [Esquemático Final](Eletronica-Energia/diagrama-final.md); firmware na tag `v0.5-pc2` | Atendida |
| Teste dos componentes e subsistemas | Registros de teste de [motores](Eletronica-Energia/registro-testes-motores-drivers.md), [borda](Eletronica-Energia/registro-testes-borda.md), [indicadores](Eletronica-Energia/registro-testes-indicadores.md) e [inimigo](Eletronica-Energia/registro-testes-inimigo.md); [Teste do Circuito de Alimentação](Eletronica-Energia/teste-circuito-alimentacao.md); [Integração](Software/integracao.md) do Software; teste de fixação de Estruturas | Atendida, com testes parciais e pendentes registrados para o PC3 |
| Avaliação e homologação dos resultados | Situação de cada requisito de Eletrônica em [Eletrônica e Energia no PC2](Eletronica-Energia/index.md#3-situacao-por-requisito) | Atendida para Eletrônica; nas demais áreas, nos respectivos documentos |
| Adequações que impactaram componentes, protocolos e algoritmos | Software: seção "Adequações em relação ao PC1" da [visão geral](Software/index.md). Estruturas: [Introdução e Mudanças](Estruturas/introducao_mudancas.md). Eletrônica e Energia: seção 10 da [Memória de Cálculo](Eletronica-Energia/memoria-de-calculo.md#10-adequacoes-de-projeto-desde-o-pc1) | Atendida |
| Demonstração de funcionamento de todos os subsistemas, considerando a integração | Robô com ESP32-S3, drivers e motores acionado em 16/10 (andando reto, freando e empurrando uma caixa); protótipos de borda e de inimigo em combate; integração descrita em [Integração](Software/integracao.md) | Parcial: motores integrados ao robô; sensores de borda e de distância demonstrados nos protótipos, ainda não montados no robô |
| Custos e orçamento | [Custos e Gastos Realizados](Geral/custos.md) | Atendida |
| Autoavaliação individual de cada integrante, anexada ao relatório | [Autoavaliação do PC2](Geral/autoavaliacao.md), com os 26 integrantes divididos por área, e tabelas de contribuição em cada área | **Atendido**: os 26 integrantes têm contribuição documentada; cada integrante deve revisar a própria linha antes do anexo ao relatório |
| Pasta com relatórios e apresentações dos pontos de controle no repositório | [Relatórios e Apresentações](../relatorios-e-apresentacoes/index.md): relatórios do PC1 e do PC2 em PDF, slides do PC1 (Figma) e do PC2 (Canva, PowerPoint e PDF) | Atendido |

## Artefatos por área

- **Geral:** [Custos e Gastos Realizados](Geral/custos.md), [Reuniões](Geral/reunioes.md), [Autoavaliação](Geral/autoavaliacao.md) e [Relatório e Apresentação do PC2](Geral/relatorio-e-apresentacao.md)
- **Eletrônica e Energia:** [visão geral da área](Eletronica-Energia/index.md), com a lista de todos os planos, registros, cálculos e ensaios
- **Software:** [visão geral da área](Software/index.md)
- **Estruturas:** [Introdução e Mudanças](Estruturas/introducao_mudancas.md)

## Contribuições por área

A tabela geral com os 26 integrantes está na [Autoavaliação do PC2](Geral/autoavaliacao.md). Cada área também tem a própria tabela, com o que cada integrante fez e a evidência correspondente:

| Área | Tabela de contribuições |
| :--- | :--- |
| Eletrônica e Energia | [Contribuições da equipe de Eletrônica e Energia](Eletronica-Energia/index.md#5-contribuicoes-da-equipe) |
| Software | [Contribuições da equipe de Software](Software/index.md#contribuicoes-da-equipe) |
| Estruturas | [Contribuições da equipe de Estruturas](Estruturas/introducao_mudancas.md#contribuicoes-da-equipe) |

O detalhamento das atividades entre o PC1 e o PC2 está no [Tempo](../PontoDeControle_01/Geral/tempo.md).

## Referências

1. UNIVERSIDADE DE BRASÍLIA. *Plano de ensino: Projeto Integrador 2 - FGA0250, semestre 2026.2.* Brasília: Universidade de Brasília, 2026. Disponível em: [Plano de ensino PI2](https://drive.google.com/file/d/1yDFsERKb-zhfEwyTV8nZBif9z-dP4Jpj/view?usp=sharing).
2. UNIVERSIDADE DE BRASÍLIA. *Desafio: Sumô de Robôs.* Brasília: Universidade de Brasília, 2026. Disponível em: [Regras do Desafio de Sumô de Robôs](https://drive.google.com/file/d/1H4QkGsBP4QyENfuXMokvxSG20EZYApXl/view?usp=sharing).

## Histórico de Versões

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 05/09/2026 | Criação da página inicial do PC2 com objetivos e entregáveis previstos no plano de ensino | Arthur Carvalho Leite |
| 1.1 | 10/09/2026 | Atualização do link de cronograma para a página Tempo | Arthur Carvalho Leite |
| 1.2 | 17/10/2026 | Checklist das exigências do plano de ensino para o PC2, com o artefato que atende cada uma e as pendências do grupo | Arthur Carvalho Leite |
| 1.3 | 17/10/2026 | Autoavaliação consolidada e página de reuniões incluídas no checklist | Arthur Carvalho Leite |
| 1.4 | 17/10/2026 | Autoavaliação marcada como atendida | Arthur Carvalho Leite |
| 1.5 | 17/10/2026 | Atalhos para a autoavaliação, as reuniões e as tabelas de contribuição de cada área | Arthur Carvalho Leite |
| 1.6 | 17/10/2026 | Pasta de relatórios e apresentações marcada como atendida | Arthur Carvalho Leite |
