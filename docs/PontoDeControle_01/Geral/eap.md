# Estrutura Analítica do Projeto (EAP)

A Estrutura Analítica do Projeto (EAP), ou *Work Breakdown Structure* (WBS), decompõe hierarquicamente todo o escopo necessário para a entrega do robô sumô do Grupo 03, englobando desde a gestão do projeto até a documentação final. Esta decomposição serve como base para a definição e o sequenciamento das atividades detalhadas na seção de [Tempo](tempo.md).

## 1. Diagrama da EAP

<div style="overflow-x:auto;">
<img src="../assets/eap.svg" alt="Figura 1: Diagrama em árvore da EAP do Grupo 03. O robô sumô ocupa o nível de topo, desdobrando-se em sete grandes áreas de entrega (gerenciamento do projeto, Estrutura e Mobilidade, Eletrônica, Energia, Software, Integração e Testes, e Documentação e Entrega Final) e seus respectivos pacotes de trabalho." style="max-width:100%; height:auto;">
</div>

O arquivo-fonte editável do diagrama (formato [diagrams.net](https://app.diagrams.net/)) está em [`docs/PontoDeControle_01/Geral/assets/eap.drawio`](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/projeto-grupo-03/-/blob/main/docs/PontoDeControle_01/Geral/assets/eap.drawio), para editar visualmente, baixe o arquivo e abra em app.diagrams.net (File → Open from → Device). [Ver pasta de assets no GitLab](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/projeto-grupo-03/-/tree/main/docs/PontoDeControle_01/Geral/assets).

??? note "Versão em texto do diagrama (acessibilidade)"
    - **1. Robô de Sumô - Grupo 03**
        - **1.1 Gerenciamento do Projeto**: 1.1.1 Termo de Abertura · 1.1.2 EAP/WBS · 1.1.3 Tempo · 1.1.4 Orçamento e Custos · 1.1.5 Riscos · 1.1.6 Relatórios e apresentações dos PCs
        - **1.2 Estrutura e Mobilidade**: 1.2.1 Desenhos técnicos mecânicos · 1.2.2 Sistema de direção/mobilidade · 1.2.3 Fabricação e montagem do chassi · 1.2.4 Proteção de quinas
        - **1.3 Eletrônica**: 1.3.1 Esquemático geral dos circuitos · 1.3.2 Diagrama de protocolo de comunicação · 1.3.3 Proteção elétrica (fusíveis e kill switch) · 1.3.4 Montagem e soldagem dos circuitos
        - **1.4 Energia**: 1.4.1 Dimensionamento do sistema de alimentação · 1.4.2 Escolha de bateria e reguladores · 1.4.3 Testes de autonomia
        - **1.5 Software**: 1.5.1 Diagrama de casos de uso · 1.5.2 Diagrama de classes · 1.5.3 Diagrama de protocolos de comunicação · 1.5.4 Máquina de estados do combate · 1.5.5 Implementação do firmware embarcado · 1.5.6 Testes de software
        - **1.6 Integração e Testes**: 1.6.1 Integração dos subsistemas · 1.6.2 Testes na arena · 1.6.3 Testes de segurança e confiabilidade
        - **1.7 Documentação e Entrega Final**: 1.7.1 Documentação técnica final · 1.7.2 Banner de apresentação · 1.7.3 Vídeo de apresentação

## 2. Dicionário da EAP

| Código | Pacote de trabalho | Entregável | PC relacionado |
| :--- | :--- | :--- | :---: |
| 1.1.1 | Termo de Abertura | Documento de abertura conforme PMBOK | PC1 |
| 1.1.2 | EAP/WBS | Esta página | PC1 |
| 1.1.3 | Tempo | Definição, sequenciamento e cronograma de atividades | PC1 |
| 1.1.4 | Orçamento e Custos | Estimativa de custos e planilha de acompanhamento | PC1 |
| 1.1.5 | Riscos | Levantamento de riscos por área e planos de mitigação | PC1 |
| 1.1.6 | Relatórios e apresentações | Relatórios e slides de PC1, PC2 e PC3 | PC1–PC3 |
| 1.2.1 | Desenhos técnicos mecânicos | Vistas ortográficas e perspectiva do chassi, eixos e peças estruturais | PC1 |
| 1.2.2 | Sistema de direção/mobilidade | Definição do tipo de tração e direção do robô | PC1 |
| 1.2.3 | Fabricação e montagem do chassi | Chassi fabricado e montado | PC2 |
| 1.2.4 | Proteção de quinas | Proteções removíveis nas quinas/pontas do robô | PC2 |
| 1.3.1 | Esquemático geral dos circuitos | Esquemático único de Eletrônica e Energia, com identificação dos componentes (dispensa diagrama unifilar/trifilar separado, conforme orientação do professor da área) | PC1 |
| 1.3.2 | Diagrama de protocolo de comunicação | Comunicação entre microcontrolador, sensores, atuadores e software | PC1 |
| 1.3.3 | Proteção elétrica | Fusíveis e chave geral (kill switch) | PC2 |
| 1.3.4 | Montagem e soldagem dos circuitos | Circuitos soldados/conectorizados, sem protoboard | PC2 |
| 1.4.1 | Dimensionamento do sistema de alimentação | Memória de cálculo de corrente e capacidade de bateria | PC1 |
| 1.4.2 | Escolha de bateria e reguladores | Especificação de bateria e conversores DC-DC | PC1 |
| 1.4.3 | Testes de autonomia | Evidência de autonomia mínima de 5 minutos em carga plena | PC2 |
| 1.5.1 | Diagrama de casos de uso | Casos de uso do sistema embarcado | PC1 |
| 1.5.2 | Diagrama de classes | Estrutura de classes/módulos do firmware | PC1 |
| 1.5.3 | Diagrama de protocolos de comunicação (software) | Comunicação entre módulos de sensoriamento, controle e atuação | PC1 |
| 1.5.4 | Máquina de estados do combate | Estados de espera, combate e falha, com temporizador de segurança | PC2 |
| 1.5.5 | Implementação do firmware embarcado | Código-fonte versionado no repositório | PC2 |
| 1.5.6 | Testes de software | Evidências de teste de sensores, atuadores e temporização | PC2 |
| 1.6.1 | Integração dos subsistemas | Robô com estrutura, eletrônica, energia e software integrados | PC2–PC3 |
| 1.6.2 | Testes na arena | Testes de detecção do oponente e prevenção de queda da borda da tábua | PC3 |
| 1.6.3 | Testes de segurança e confiabilidade | Evidências de segurança elétrica, tração/empurrão e confiabilidade | PC3 |
| 1.7.1 | Documentação técnica final | Documentação atualizada em todos os repositórios do projeto | PC3 |
| 1.7.2 | Banner de apresentação | Banner do projeto para a FIT/FGA | PC3 |
| 1.7.3 | Vídeo de apresentação | Vídeo demonstrando o funcionamento completo da solução | PC3 |

## 3. Documentos Relacionados

- [Termo de Abertura do Projeto](termo-abertura.md)
- [Tempo](tempo.md)
- [Visão Geral](visao-geral.md)

## 4. Referências

1. PROJECT MANAGEMENT INSTITUTE. *A Guide to the Project Management Body of Knowledge (PMBOK Guide).* 7. ed. Newtown Square: Project Management Institute, 2021. Disponível em: [PMBOK Guide](https://drive.google.com/file/d/1PAfRmBeFtaY2Ol7WoaoCL1vgMM-6MuEY/view?usp=sharing).
2. UNIVERSIDADE DE BRASÍLIA. *Plano de ensino: Projeto Integrador 2 - FGA0250, semestre 2026.2.* Brasília: Universidade de Brasília, 2026. Disponível em: [Plano de ensino PI2](https://drive.google.com/file/d/1yDFsERKb-zhfEwyTV8nZBif9z-dP4Jpj/view?usp=sharing).
3. UNIVERSIDADE DE BRASÍLIA. *Desafio: Sumô de Robôs.* Brasília: Universidade de Brasília, 2026. Disponível em: [Regras do Desafio de Sumô de Robôs](https://drive.google.com/file/d/1H4QkGsBP4QyENfuXMokvxSG20EZYApXl/view?usp=sharing).

## Histórico de Versões

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 10/09/2026 | Criação da Estrutura Analítica do Projeto (EAP/WBS) | Arthur Carvalho Leite |
| 1.1 | 10/09/2026 | Substituição do diagrama Mermaid (que não renderizava no GitLab Pages) por um diagrama SVG estático, com arquivo-fonte editável em diagrams.net (.drawio) e versão em texto como alternativa acessível; unificação dos itens 1.3.1/1.3.2 duplicados no dicionário da EAP | Arthur Carvalho Leite |
| 1.2 | 11/09/2026 | Correção da regra de derrota no item 1.6.2 (queda da borda da tábua, não mais colisão com parede) | Arthur Carvalho Leite |
| 1.3 | 11/09/2026 | Diagrama e fonte movidos para uma pasta `assets/` local da área Geral (antes em `docs/assets/`); adição do link para a pasta de assets no GitLab | Arthur Carvalho Leite |
| 1.4 | 24/09/2026 | Reestruturação textual | Paulo Borba |
