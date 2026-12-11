# Tempo

Esta página detalha a gestão do tempo do projeto do Grupo 03, seguindo as três atividades da área de conhecimento de Tempo do PMBOK: **definição de atividades**, **sequenciamento de atividades** e **cronograma de atividades**. O objetivo é mostrar não apenas as datas, mas o que precisa ser produzido por cada área e em que ordem, do início do semestre até a entrega final.

## 1. Metodologia

A gestão do tempo segue o ciclo de vida de quatro fases definido no plano de ensino, **Fase 1: Problematização**, **Fase 2: Concepção e detalhamento da solução**, **Fase 3: Projeto e construção de subsistemas** e **Fase 4: Integração de subsistemas e finalização do produto**. A partir da Estrutura Analítica do Projeto ([EAP](eap.md)), as atividades foram identificadas por área técnica, sequenciadas conforme suas dependências e distribuídas no cronograma em intervalos semanais, com folga interna antes de cada entrega oficial do plano de ensino.

!!! warning "Ajuste de datas"
    As datas oficiais de PC1, PC2, PC3, reapresentação e FIT/FGA podem ser ajustadas pelos professores em função da quantidade de grupos da disciplina, conforme indicado no plano de ensino. As datas internas (sem essa marcação) são metas de planejamento da equipe e podem ser reajustadas conforme o andamento do projeto.

## 2. Definição de Atividades

A tabela abaixo lista os principais pacotes de trabalho e entregáveis identificados para o PC1, organizados por área técnica, com base nos requisitos explícitos do plano de ensino (pré-projeto com desenhos técnicos, diagramas elétricos/eletrônicos e documentação de software) e nas exigências de gerenciamento do PMBOK.

| Área | Atividade / Entregável | Descrição |
| :--- | :--- | :--- |
| Gerenciamento | Termo de Abertura do Projeto (TAP) | Documento de abertura do projeto conforme o PMBOK |
| Gerenciamento | Estrutura Analítica do Projeto (EAP/WBS) | Decomposição hierárquica de todo o trabalho do projeto |
| Gerenciamento | Tempo, definição, sequenciamento e cronograma de atividades | Esta página |
| Gerenciamento | Estimativa de custos e orçamento | [Orçamento e Custos](orcamento-custos.md) |
| Gerenciamento | Alocação de recursos humanos | [Recursos Humanos](recursos-humanos.md) e [Partes Interessadas](partes-interessadas.md) |
| Gerenciamento | Levantamento de riscos e planos de mitigação | [Riscos](riscos.md) |
| Estruturas (Automotiva/Aeroespacial) | Desenhos técnicos mecânicos refinados | Vistas ortográficas (1º diedro) e perspectiva do chassi, eixos e demais peças estruturais, com indicação de material e cotagem |
| Estruturas (Automotiva/Aeroespacial) | Sistema de direção e mobilidade | Definição do tipo de tração/direção (diferencial, skid-steer, omnidirecional, etc.) |
| Eletrônica | Esquemático geral dos circuitos (Eletrônica + Energia) | Circuitos com identificação dos componentes utilizados; dispensa diagrama unifilar/trifilar separado, conforme orientação do professor da área |
| Eletrônica | Diagrama de barramento de alimentação | Interface entre o sistema de alimentação e os circuitos eletrônicos |
| Eletrônica | Diagrama de protocolos de comunicação entre elementos | Comunicação microcontrolador↔microcontrolador, microcontrolador↔sensor, microcontrolador↔atuador, microcontrolador↔software |
| Energia | Dimensionamento do sistema de alimentação | Memória de cálculo de corrente, capacidade de bateria e autonomia. Ver [Dimensionamento do Sistema de Alimentação](../Eletronica-Energia/dimensionamento-energetico.md) |
| Energia | Escolha de bateria e reguladores | Especificação de química, capacidade e taxa de descarga da bateria, e dos conversores DC-DC |
| Software | Diagrama de casos de uso | Casos de uso do sistema embarcado (ativação, espera, combate, parada de emergência) |
| Software | Diagrama de classes | Estrutura de classes/módulos do firmware embarcado |
| Software | Diagrama de protocolos de comunicação entre componentes do software | Comunicação entre os módulos de sensoriamento, controle e atuação |
| Software | Máquina de estados do combate | Estados de espera, combate e falha, com temporizador de segurança |

## 3. Sequenciamento de Atividades

As atividades técnicas dependem, em primeiro lugar, do entendimento do problema e da definição preliminar da arquitetura da solução. A partir daí, os diagramas de cada área podem ser produzidos em paralelo, com duas dependências relevantes entre áreas: o dimensionamento de energia precisa estar concluído antes de fechar o diagrama de barramento de alimentação da Eletrônica, e a definição da estrutura mecânica (posicionamento de motores e sensores) precisa estar disponível antes dos diagramas esquemáticos definitivos.

<div style="overflow-x:auto;">
<img src="../assets/tempo-sequenciamento.svg" alt="Fluxo do sequenciamento de atividades: Entendimento do problema leva à Definição preliminar da arquitetura, que se ramifica em três atividades paralelas (Estruturas, Energia, Software); Estruturas e Energia alimentam o Esquemático geral da Eletrônica, que junto com o diagrama de Software converge no Diagrama de protocolos de comunicação, seguido pela Consolidação do relatório, Revisão técnica e textual, e Entrega do relatório e apresentação do PC1." style="max-width:100%; height:auto;">
</div>

O arquivo-fonte editável do diagrama (formato [diagrams.net](https://app.diagrams.net/)) está em [`docs/PontoDeControle_01/Geral/assets/tempo-sequenciamento.drawio`](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/projeto-grupo-03/-/blob/main/docs/PontoDeControle_01/Geral/assets/tempo-sequenciamento.drawio), para editar visualmente, baixe o arquivo e abra em app.diagrams.net (File → Open from → Device). [Ver pasta de assets no GitLab](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/projeto-grupo-03/-/tree/main/docs/PontoDeControle_01/Geral/assets).

A ordem de execução, com suas dependências, é a seguinte:

1. Entendimento do problema e levantamento de requisitos (todo o grupo);
2. Definição preliminar da arquitetura da solução (depende de 1);
3. Em paralelo, a partir da arquitetura definida em 2:
    - Estruturas - desenhos técnicos mecânicos;
    - Energia - dimensionamento do sistema de alimentação;
    - Software - diagrama de classes e de casos de uso;
4. Eletrônica - esquemático geral dos circuitos (depende dos desenhos de Estruturas e do dimensionamento de Energia, item 3, para posicionar componentes e fechar os parâmetros do barramento de alimentação);
5. Diagrama de protocolos de comunicação entre elementos (depende do esquemático da Eletrônica, item 4, e dos diagramas de Software, item 3);
6. Consolidação do relatório do PC1 (depende de todos os itens anteriores);
7. Revisão técnica e textual do relatório (depende de 6);
8. Entrega do relatório e apresentação do PC1 (depende de 7).

## 4. Cronograma de Atividades

### 4.1 Até o PC1 -Fases 1 e 2

| Período | Fase | Atividade | Responsável | Entregável / resultado esperado | Situação |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **12–14/08/2026** *(marco oficial)* | - | Apresentação do plano de ensino e definição de temas e grupos | Turma / Grupo 03 | Grupo formado e desafio escolhido | Concluído (marco oficial) |
| 17–21/08/2026 | Fase 1 | Entendimento do problema: leitura do plano de ensino, das regras do desafio e do documento da arena | Todo o grupo | Entendimento compartilhado do problema | Concluído |
| 24–28/08/2026 | Fase 1 | Levantamento de requisitos funcionais e não funcionais e análise de viabilidade técnica/financeira | Todo o grupo | Lista de requisitos de alto nível | Concluído |
| 31/08–04/09/2026 | Fase 1 → Fase 2 | Definição preliminar da arquitetura da solução e divisão das áreas técnicas | Coordenadores por área | Arquitetura preliminar e áreas alocadas | Concluído |
| 31/08–04/09/2026 | Fase 2 | Organização gerencial: Termo de Abertura, EAP/WBS, Tempo, estimativa de custos, alocação de RH e levantamento de riscos | Gerência de Qualidade / coordenadores de área | TAP, EAP, Tempo, custos, riscos | Concluído |
| 07–11/09/2026 | Fase 2 → Fase 3 | Desenhos técnicos mecânicos (Estruturas); esquemático geral e diagrama de protocolo de comunicação (Eletrônica); dimensionamento do sistema de alimentação (Energia); diagramas de classes e de casos de uso (Software) | Estruturas · Eletrônica/Energia · Software | Desenhos e diagramas do pré-projeto por área | Concluído |
| 07–11/09/2026 | -| Organização das evidências e elaboração do relatório do PC1 | Todo o grupo | Relatório do PC1 | Concluído |
| 08–10/09/2026 | -| Revisão técnica e textual do relatório com os coordenadores de área | Diretor de Qualidade | Relatório revisado | Concluído |
| **11 ou 14/09/2026** *(marco oficial)* | -| Entrega do relatório do PC1 e dos links dos repositórios | Todo o grupo | Relatório e repositório entregues | Concluído |
| 14–15/09/2026 | -| Preparação e ensaio da apresentação do PC1 | Todo o grupo | Apresentação ensaiada | Concluído |
| **16 e 18/09/2026** *(marco oficial)* | -| Ponto de Controle 1 (PC1) | Todo o grupo | Apresentação à banca examinadora | Concluído |
| **18 e 26/09/2026** | -| Correção da entrega do PC1 | Todo o grupo | Correção da entrega do PC1 | Concluído |

### 4.2 Do PC1 ao PC2 -Fase 3

| Período | Atividade | Responsável | Entregável / resultado esperado | Situação |
| :--- | :--- | :--- | :--- | :--- |
| 21–25/09/2026 | Análise do feedback da banca do PC1 e revisão de requisitos | Todo o grupo | Requisitos e arquitetura atualizados | Concluído: correções do PC1 iniciadas em 24/09 e mescladas na `main` em 17/10 |
| 28/09–02/10/2026 | Adequações na especificação de componentes e protocolos; compra e recebimento dos componentes | Coordenadores de área | Componentes adquiridos | Concluído com atraso: compras e recebimentos entre 08/10 e 16/10 (ver [Custos do PC2](../../PontoDeControle_02/Geral/custos.md)) |
| 05–09/10/2026 | Fabricação do chassi e início da montagem elétrica | Estruturas · Eletrônica/Energia | Chassi fabricado; circuitos montados | Concluído: chassi e rodas fabricados; placas perfuradas montadas |
| 12–14/10/2026 | Montagem mecânica completa e implementação do software embarcado | Estruturas · Software | Robô montado; firmware inicial | Concluído: robô acionado em 16/10 com o firmware `v0.4-pc2` |
| 12–14/10/2026 | Testes unitários dos subsistemas: sensores, motores e alimentação | Eletrônica/Energia · Software | Evidências de teste por subsistema | Parcial: ver os registros de teste do PC2 |
| 15–17/10/2026 | Primeira integração dos subsistemas e demonstração de funcionamento integrado | Todo o grupo | Demonstração integrada | Parcial: motores integrados ao robô; sensores demonstrados nos protótipos |
| 15–17/10/2026 | Registro das evidências e elaboração do relatório do PC2 | Todo o grupo | Relatório do PC2 | Concluído: evidências registradas na documentação do PC2 |
| **17 ou 19/10/2026** *(marco oficial)* | Entrega do relatório do PC2 | Todo o grupo | Relatório entregue | Concluído |
| 19–20/10/2026 | Revisão do relatório, preparação e ensaio da apresentação | Diretor de Qualidade / todo o grupo | Apresentação ensaiada | Concluído |
| **21 e 23/10/2026** *(marco oficial)* | Ponto de Controle 2 (PC2) - demonstração de funcionamento integrado dos subsistemas | Todo o grupo | Apresentação à banca examinadora | Concluído |

### 4.3 Do PC2 ao PC3 - Fase 4

| Período | Atividade | Responsável | Entregável / resultado esperado | Situação |
| :--- | :--- | :--- | :--- | :--- |
| **21 e 23/10/2026** *(marco oficial)* | Ponto de Controle 2 (PC2) | Todo o grupo | Apresentação à banca examinadora | Concluído |
| 26–30/10/2026 | Análise do feedback do PC2; recuperação do I²C dos VL53 no combate e roteiros dos testes presenciais (TES-0 a TES-4) | Todo o grupo · Software | Plano de correções e roteiros de teste | Concluído: MRs !60, !61 e !62 em 28/10 |
| 02–06/11/2026 | Integração final dos subsistemas no robô; correção dos pinos dos LEDs e log do combate por Wi-Fi em build de teste | Software · Eletrônica/Energia | Robô integrado | Concluído: MRs !63 e !64 (04 e 06/11) |
| 09–13/11/2026 | Testes de detecção do oponente e de prevenção de queda na arena; primeira fuga de borda no robô | Software · Eletrônica/Energia | Evidências de teste de detecção | Concluído: sessão na arena de 13/11; MRs !66 a !69 |
| 16–20/11/2026 | Testes na arena com rampa nova, troca de 2 para 4 rodas, lutas e 13 lutas com a arena vazia com log gravado na placa | Todo o grupo | Evidências de teste na arena | Concluído: sessões de 17, 18 e 19/11 ([Testes na Arena](../../PontoDeControle_03/Software/testes-na-arena.md)) |
| 21–24/11/2026 | Versão do firmware que mais aguentou na `main` (`ce483ec`); simulador do firmware; documentação de Software, integração, custos finais, banner, animação e slides do PC3 | Software · Gerência de Qualidade | Documentação do PC3 | Concluído: MRs !72 e !73 em 23/11; páginas do PC3 em 24/11 |
| 24–26/11/2026 | Estrutura nova com os VL53 inclinados para cima; conector do VL53 esquerdo; ensaios M1 a M5 da fuga; ensaio da bateria | Estruturas · Eletrônica/Energia · Software | Robô na configuração final | Concluído: estrutura nova em 26/11 e ensaio da bateria ([Ensaios com o Robô Integrado](../../PontoDeControle_03/Geral/ensaios-robo-integrado.md)) |
| 26/11/2026 | Ensaio do *pitch* e da demonstração ao vivo | Todo o grupo | Apresentação ensaiada | Concluído |
| **27/11/2026, 14h30** *(marco oficial)* | Ponto de Controle 3 (PC3), Prédio LDTEA, laboratório da arena | Todo o grupo | Demonstração do funcionamento completo e verificação dos requisitos | Concluído: apresentação gravada ([Vídeo do projeto](../../PontoDeControle_03/Geral/video.md)) |
| 28/11–01/12/2026 | Correções da banca, modo prova e fuga em malha fechada, gravação do vídeo real de funcionamento | Todo o grupo | Versão final congelada e vídeo | Concluído: conectores refeitos e reensaio na arena sem quedas em 01/12 (versão `v1.0-fit`); o modo prova e a fuga em malha fechada não foram necessários ([Integração](../../PontoDeControle_03/Geral/integracao.md)) |
| **02/12/2026** *(marco oficial)* | Torneio de sumô (rodada 4: Grupo 8 × Grupo 3; rodada 6: Grupo 3 × Grupo 5), FIT/FGA e reapresentação do PC3 | Todo o grupo | Lutas e apresentação na feira | Concluído: 3º lugar no torneio ([PC3](../../PontoDeControle_03/index.md)) |
| 02–04/12/2026 | Atualização final da documentação com os resultados do torneio e autoavaliação | Todo o grupo | Repositório final | Concluído em 04/12: energia, custos finais, torneio, vídeos, banner e revisão de Estruturas (MRs !47 a !52) |
| **04/12/2026** *(marco oficial)* | Entrega da documentação final, banner digital e vídeo no Git; links enviados no Teams | Todo o grupo | Repositório com documentação final | Concluído no repositório em 04/12 |

## 5. Documentos Relacionados

- [Visão Geral](visao-geral.md)
- [Termo de Abertura do Projeto](termo-abertura.md)
- [Estrutura Analítica do Projeto (EAP)](eap.md)
- [Página inicial e equipe](../../index.md)

## 6. Referências

1. UNIVERSIDADE DE BRASÍLIA. *Plano de ensino: Projeto Integrador 2 - FGA0250, semestre 2026.2.* Brasília: Universidade de Brasília, 2026. Disponível em: [Plano de ensino PI2](https://drive.google.com/file/d/1yDFsERKb-zhfEwyTV8nZBif9z-dP4Jpj/view?usp=sharing).
2. UNIVERSIDADE DE BRASÍLIA. *Desafio: Sumô de Robôs.* Brasília: Universidade de Brasília, 2026. Disponível em: [Regras do Desafio de Sumô de Robôs](https://drive.google.com/file/d/1H4QkGsBP4QyENfuXMokvxSG20EZYApXl/view?usp=sharing).
3. PROJECT MANAGEMENT INSTITUTE. *A Guide to the Project Management Body of Knowledge (PMBOK Guide).* 7. ed. Newtown Square: Project Management Institute, 2021. Disponível em: [PMBOK Guide](https://drive.google.com/file/d/1PAfRmBeFtaY2Ol7WoaoCL1vgMM-6MuEY/view?usp=sharing).
4. GRUPO 03 - PROJETO INTEGRADOR 2. *Planilha de organização do Grupo 03.* Brasília, 2026. Disponível em: [Planilha de organização do Grupo 03](https://docs.google.com/spreadsheets/d/e/2PACX-1vSHoFItxy0Y5snCTYnJAKsUBepk3agFP3ekUY9UmlLkGVZeBr2tAWuX0kcSi80-9XspEmobA2RTgT7o/pubhtml).

## Histórico de Versões

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 05/09/2026 | Elaboração do cronograma integrado de PC1, PC2 e PC3 | Arthur Carvalho Leite |
| 1.1 | 10/09/2026 | Página renomeada de "Cronograma" para "Tempo"; adição da Definição e do Sequenciamento de Atividades (com diagrama de dependências) por área técnica; atualização da situação das atividades do PC1 para Concluído | Arthur Carvalho Leite |
| 1.2 | 10/09/2026 | Substituição do diagrama Mermaid do Sequenciamento de Atividades (que não renderizava no GitLab Pages) por um diagrama SVG estático, com arquivo-fonte editável em diagrams.net (.drawio) e lista textual como alternativa acessível | Arthur Carvalho Leite |
| 1.3 | 11/09/2026 | Correção da regra de derrota (queda da borda da tábua, não mais colisão com parede) e atualização dos links de custos, RH e riscos para os novos artefatos próprios | Arthur Carvalho Leite |
| 1.4 | 11/09/2026 | Diagrama e fonte movidos para uma pasta `assets/` local da área Geral (antes em `docs/assets/`); adição do link para a pasta de assets no GitLab | Arthur Carvalho Leite |
| 1.5 | 24/09/2026 | Adicionando a data da correção do PC1 | Paulo Borba |
| 1.6 | 17/10/2026 | Atualização da situação das atividades entre o PC1 e o PC2 com base nas evidências registradas | Arthur Carvalho Leite |
| 1.7 | 24/11/2026 | Situação real das atividades entre o PC2 e o PC3, horário e local do PC3 (27/11, 14h30, LDTEA), lutas do torneio de 02/12 e entrega final de 04/12 | Arthur Carvalho Leite |
| 1.8 | 04/12/2026 | Situação real das atividades de 24/11 a 04/12: estrutura nova, PC3, reensaio de 01/12, 3º lugar no torneio, ensaio do pitch e documentação final | Arthur Carvalho Leite |
