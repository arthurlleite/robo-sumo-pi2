# Visão Geral

Esta página contextualiza o projeto do Grupo 03 dentro da disciplina Projeto Integrador 2, apresenta o desafio proposto, a metodologia de trabalho do time, o problema a ser resolvido, a viabilidade técnica e financeira da solução e a conclusão desta primeira análise.

## 1. Introdução

Projeto Integrador 2 (FGA0250) é uma disciplina do currículo das engenharias da Faculdade de Ciências e Tecnologias em Engenharia (FCTE-UnB), Automotiva, Aeroespacial, Eletrônica, Energia e Software, cujo objetivo é consolidar, em um projeto prático multidisciplinar, os conhecimentos adquiridos ao longo do curso, resolvendo um problema real definido pelos próprios estudantes.

O Grupo 03 escolheu como desafio o **Sumô de Robôs**, competição de robótica inspirada na arte marcial japonesa em que duas plataformas totalmente autônomas se enfrentam dentro de uma arena delimitada, com o objetivo de empurrar o oponente para fora da área de combate ou provocar sua perda de estabilidade. A arena é uma tábua de madeira/compensado de **2,20 m × 2,20 m**, com uma área central de disputa de **1,80 m × 1,80 m** demarcada por uma linha branca perimetral de **0,20 m** de largura, sem desnível na borda. O robô que sair completamente da tábua (cair para fora dos seus limites) perde o round imediatamente.

Mais detalhes sobre o planejamento do projeto estão no [Termo de Abertura](termo-abertura.md), na [EAP](eap.md) e no [Tempo](tempo.md).

## 2. Metodologia

O desenvolvimento segue o ciclo de vida de quatro fases definido no plano de ensino, **Problematização**, **Concepção e detalhamento da solução**, **Projeto e construção de subsistemas** e **Integração de subsistemas e finalização do produto**, avaliado em três Pontos de Controle (PC1, PC2 e PC3), com os professores atuando como mentores/orientadores em uma abordagem de Aprendizagem Baseada em Projetos (PBL).

**Objetivo geral:** projetar, construir e validar um robô de sumô autônomo, com massa máxima de 3,0 kg, capaz de disputar partidas na arena da FCTE de forma segura, competitiva e em conformidade com as regras oficiais do desafio, integrando conhecimentos das áreas de Automotiva, Aeroespacial, Eletrônica, Energia e Software.

**Objetivos específicos:**

- Levantar e detalhar os requisitos funcionais e não funcionais do robô a partir das regras oficiais do desafio e do plano de ensino;
- Conceber uma arquitetura mecânica que garanta alinhamento estrutural dos eixos de tração, trajetórias retilíneas e resistência a impactos, respeitando o volume inicial de 20 cm × 20 cm;
- Projetar a arquitetura elétrica e eletrônica, com proteção contra sobrecorrente, isolamento térmico das baterias e chave geral (kill switch) de fácil acesso;
- Desenvolver o software embarcado responsável pela máquina de estados do combate (espera, temporização de partida, movimentação, detecção de limites e estratégia), com tratamento de falhas e temporizador de segurança;
- Garantir autonomia elétrica mínima contínua de 5 minutos em carga máxima de trabalho;
- Gerenciar o projeto segundo o PMBOK, com os artefatos de cada Ponto de Controle documentados e versionados no repositório.

A metodologia é multidisciplinar e distribuída por área de engenharia:

| Área | Contribuição principal no projeto |
| :--- | :--- |
| Automotiva / Aeroespacial | Estrutura, chassi, sistema de direção e mobilidade, resistência a impactos |
| Eletrônica | Circuitos de sensoriamento e atuação, proteção elétrica, conectorização, kill switch |
| Energia | Dimensionamento e gerenciamento da fonte de alimentação, autonomia elétrica |
| Software | Máquina de estados, lógica de combate, detecção de bordas, temporização, segurança |

A composição atual da equipe por área está detalhada na [página inicial](../../index.md#equipe) e na [planilha de organização do Grupo 03](https://docs.google.com/spreadsheets/d/e/2PACX-1vSHoFItxy0Y5snCTYnJAKsUBepk3agFP3ekUY9UmlLkGVZeBr2tAWuX0kcSi80-9XspEmobA2RTgT7o/pubhtml).

Em termos de visão de subsistemas, o robô é dividido em: **estrutura mecânica** (chassi, sistema de direção/mobilidade e proteção de quinas/pontas), **eletrônica e potência** (sensores, fiação soldada/conectorizada, fusíveis, isolamento térmico das baterias e chave geral de emergência), **energia** (baterias e gerenciamento energético dimensionados para 5 minutos de autonomia contínua) e **software embarcado** (máquina de estados do combate, temporização de 5 ± 0,2 s, detecção de limites/bordas e comportamento seguro diante de falhas).

## 3. Problema

O problema central do projeto é: **como projetar e construir, de forma multidisciplinar, um robô de sumô totalmente autônomo, que localize o adversário, empurre-o para fora da tábua de combate e evite ativamente cair de sua borda, respeitando um conjunto rígido de restrições de massa, dimensão, autonomia elétrica, segurança e ausência de comunicação externa durante a partida?** Resolver esse problema exige decisões integradas de mecânica/estrutura, eletrônica, energia e software, nenhuma área isolada é capaz de entregar um robô funcional.

A solução prevista é uma plataforma robótica autônoma, embarcando processamento, sensores, atuadores e fonte de energia próprios, sem qualquer comunicação sem fio ou controle externo durante a partida. Ao ser ativado manualmente por um integrante da equipe, o robô permanece imóvel durante 5 ± 0,2 segundos (indicado por um LED vermelho), passando então ao estado de combate (indicado por um LED verde), no qual executa sua estratégia de localização e empurrão do adversário enquanto evita ativamente cair para fora dos limites da tábua. A escolha de sensores (ultrassônicos, ópticos, chaves de fim de curso, etc.), da arquitetura de navegação e das estratégias de movimentação, incluindo a possibilidade de movimentos pré-programados, sem sensoriamento, é livre, desde que o funcionamento autônomo seja garantido.

## 4. Viabilidade Técnica e Financeira

A viabilidade técnica do projeto está condicionada ao cumprimento de um conjunto rígido de restrições definidas pelas regras oficiais do desafio:

- Massa total do robô estritamente menor ou igual a 3,0 kg no início da partida;
- Cabimento completo em área de 20 cm × 20 cm no momento da largada (altura livre);
- Proibição de desprendimento de peças com massa somada acima de 10 g;
- Robô 100% autônomo, sem RF, Wi-Fi, Bluetooth ou controle externo por cabo após o início;
- Imobilidade obrigatória durante 5 ± 0,2 segundos após a ativação manual, sob pena de penalidade;
- Derrota imediata caso o próprio robô saia (caia) da tábua de combate;
- Proibição de protoboards, conexões temporárias ou fiação solta, conexões devem ser soldadas, conectorizadas ou em PCI/PCB fixadas;
- Proteção contra sobrecorrente, isolamento térmico de baterias e chave geral de fácil acesso obrigatórios;
- Proibição de dispositivos perigosos, antidesportivos, substâncias, projéteis ou mecanismos que danifiquem a arena.

Do ponto de vista financeiro, o plano de ensino estabelece que a obtenção de recursos para a execução do projeto é responsabilidade do próprio grupo, dentro do prazo de um semestre letivo. O detalhamento do orçamento estimado e da forma de custeio está no [Termo de Abertura](termo-abertura.md#7-orcamento-e-custos), com base nos dados atualizados na [planilha de organização do Grupo 03](https://docs.google.com/spreadsheets/d/e/2PACX-1vSHoFItxy0Y5snCTYnJAKsUBepk3agFP3ekUY9UmlLkGVZeBr2tAWuX0kcSi80-9XspEmobA2RTgT7o/pubhtml).

## 5. Conclusão

O desafio de Sumô de Robôs é tecnicamente viável dentro do prazo de um semestre letivo, desde que a equipe mantenha disciplina de engenharia de requisitos e gerenciamento de projeto desde o primeiro Ponto de Controle. O projeto será considerado bem-sucedido quando:

- O robô cumprir todas as especificações gerais e de subsistema descritas nas regras oficiais do desafio;
- O robô executar de forma autônoma a sequência completa de inicialização, espera, movimentação, detecção de limites e estratégia de combate;
- Os subsistemas de estrutura, eletrônica, energia e software funcionarem de forma isolada e, quando possível, integrada, com evidências de teste documentadas;
- A equipe entregar, em cada Ponto de Controle, os artefatos de gerenciamento e técnicos previstos no plano de ensino, dentro dos prazos estabelecidos.

O planejamento detalhado dessas entregas está no [Termo de Abertura do Projeto](termo-abertura.md), na [EAP](eap.md) e no [Tempo](tempo.md).

## 6. Referências

1. PROJECT MANAGEMENT INSTITUTE. *A Guide to the Project Management Body of Knowledge (PMBOK Guide).* 7. ed. Newtown Square: Project Management Institute, 2021. Disponível em: [PMBOK Guide](https://drive.google.com/file/d/1PAfRmBeFtaY2Ol7WoaoCL1vgMM-6MuEY/view?usp=sharing).
2. UNIVERSIDADE DE BRASÍLIA. *Plano de ensino: Projeto Integrador 2 - FGA0250, semestre 2026.2.* Brasília: Universidade de Brasília, 2026. Disponível em: [Plano de ensino PI2](https://drive.google.com/file/d/1yDFsERKb-zhfEwyTV8nZBif9z-dP4Jpj/view?usp=sharing).
3. UNIVERSIDADE DE BRASÍLIA. *Desafio: Sumô de Robôs.* Brasília: Universidade de Brasília, 2026. Disponível em: [Regras do Desafio de Sumô de Robôs](https://drive.google.com/file/d/1H4QkGsBP4QyENfuXMokvxSG20EZYApXl/view?usp=sharing).
4. UNIVERSIDADE DE BRASÍLIA. *Arena de combate.* Brasília: Universidade de Brasília, 2026. Disponível em: [Arena de combate](https://drive.google.com/file/d/16B-JnjyuzxnRXifY3--fSkgDXNxXIdM1/view?usp=sharing).
5. GRUPO 03 - PROJETO INTEGRADOR 2. *Planilha de organização do Grupo 03.* Brasília, 2026. Disponível em: [Planilha de organização do Grupo 03](https://docs.google.com/spreadsheets/d/e/2PACX-1vSHoFItxy0Y5snCTYnJAKsUBepk3agFP3ekUY9UmlLkGVZeBr2tAWuX0kcSi80-9XspEmobA2RTgT7o/pubhtml).

## Histórico de Versões

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 05/09/2026 | Criação da visão geral e caracterização do projeto | Arthur Carvalho Leite |
| 1.1 | 10/09/2026 | Atualização dos links de planejamento para apontar para a EAP e para a página Tempo (antiga Cronograma) | Arthur Carvalho Leite |
| 1.2 | 11/09/2026 | Correção da regra de derrota: a arena é uma tábua com linha branca perimetral, e a derrota ocorre por queda da borda, não por colisão com parede | Arthur Carvalho Leite |
| 1.3 | 24/09/2026 | Reestruturação textual | Paulo Borba |
