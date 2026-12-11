# Autoavaliação do PC2

**Ponto de Controle:** PC2
**Área:** Geral
**Responsável pela consolidação:** Arthur Carvalho Leite

---

## 1. Introdução

O plano de ensino determina que, em todos os pontos de controle, os integrantes do grupo façam uma autoavaliação anexada ao relatório: uma tabela com o nome de cada aluno e a descrição de como ele contribuiu individualmente para o projeto. A nota de cada ponto de controle é individual e considera as atividades de cada integrante.

## 2. Como a tabela foi montada

Cada contribuição desta página tem uma evidência verificável:

- commits e *merge requests* nos repositórios [de documentação](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/projeto-grupo-03) e [de Software](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software);
- campos de responsável e histórico de versões das páginas do PC2;
- registros de execução dos ensaios ("executado por", "vídeos gravados por");
- compras registradas na [página de custos](custos.md).

Na área de Software, a base é a tabela de contribuições publicada pela própria coordenação da área, na [visão geral de Software do PC2](../Software/index.md#contribuicoes-da-equipe).

Algumas pessoas trabalharam em frentes que não deixam rastro no repositório, como montagem em laboratório, compras e reuniões. Quando a única evidência é coletiva ou indireta, a tabela diz isso, e **cada integrante deve revisar a própria linha e completar o que fez fora do repositório** antes do anexo ao relatório.

## 3. Tabela geral por área

### 3.1 Estruturas (Automotiva e Aeroespacial)

| Integrante | Papel | Contribuição no PC2 | Evidências |
| :--- | :--- | :--- | :--- |
| Giovana do Carmo Damasceno | Coordenador de Aeroespacial | Coordenação de Estruturas. Confecção das rodas, modelagem dos suportes e escrita das páginas de Estruturas do PC2. Compra do pack de bateria 3S3P | [Sistema de Propulsão](../Estruturas/Sistema_de_Propulsão.md); [Projeto Mecânico](../Estruturas/Projeto_Mecanico.md); [Custos](custos.md); Divisão informada pela coordenação de Estruturas em 17/10/2026 |
| Fernanda Queiroz Sotero Caio | Aeroespacial | Corte e montagem da estrutura do chassi. Cotação dos materiais do chassi e das rodas na planilha de componentes | [Fabricação e Testes](../Estruturas/Fabricação_e_Testes.md); planilha de componentes; Divisão informada pela coordenação de Estruturas em 17/10/2026 |
| Diego Baracho Rodovalho Varela | Aeroespacial | Modelagem em CAD e desenhos técnicos. Compra das 40 cantoneiras do chassi, em dois pacotes, com nota fiscal | [Projeto Mecânico](../Estruturas/Projeto_Mecanico.md); [Custos](custos.md); Divisão informada pela coordenação de Estruturas em 17/10/2026 |
| Matheus Marques Araujo | Aeroespacial | Simulação estrutural e desenhos técnicos | [Cálculo Estrutural](../Estruturas/Cálculo_Estrutural.md); [Projeto Mecânico](../Estruturas/Projeto_Mecanico.md); Divisão informada pela coordenação de Estruturas em 17/10/2026 |

### 3.2 Eletrônica e Energia

| Integrante | Papel | Contribuição no PC2 | Evidências |
| :--- | :--- | :--- | :--- |
| Rodrigo Henrique Klein de Borba Oliveira | Coordenador de Eletrônica | Coordenação de Eletrônica e Energia. Montagem dos circuitos dos protótipos e do circuito final. Testes de integridade do circuito final, de acionamento dos motores e da alimentação em 16/10. Esquemático final, com Paulo. Revisão do plano de testes de motores. Decisões de projeto: regulador linear de 3,3 V para eliminar o ruído do buck e fusível de 20 A com troca na entrega final. Responsável pelos itens de eletrônica na lista de componentes | [Esquemático Final](../Eletronica-Energia/diagrama-final.md); [plano de motores](../Eletronica-Energia/plano-testes-motores-drivers.md), v1.1; [Memória de Cálculo](../Eletronica-Energia/memoria-de-calculo.md#10-adequacoes-de-projeto-desde-o-pc1) |
| Pamela Pitombeira de Castro | Coordenador de Energia | Coordenação de Energia. Execução dos ensaios do circuito de alimentação e da bateria: tensões em cada estágio, operação contínua de 5 minutos e taxa de descarga | [Teste do Circuito de Alimentação](../Eletronica-Energia/teste-circuito-alimentacao.md); [Registro de motores](../Eletronica-Energia/registro-testes-motores-drivers.md); Divisão informada pela coordenação de Eletrônica em 17/10/2026 |
| Guilherme Almeida Quirino | Energia | Documentação do ensaio do circuito de alimentação, com o relatório, as fotos das medições e a síntese dos resultados. Lista de componentes de motor e driver enviada ao grupo de custos. Compra dos fios do circuito final e do frete | [Teste do Circuito de Alimentação](../Eletronica-Energia/teste-circuito-alimentacao.md); [Custos](custos.md); Divisão informada pela coordenação de Eletrônica em 17/10/2026 |
| Paulo Henrique Rossi de Borba | Eletrônica, com apoio em Aeroespacial | Páginas Protótipos e Esquemático (placas U10 e U11, alimentação, drivers e mapeamento de pinos) e Esquemático Final, com Rodrigo. Responsável, com a equipe, pelas páginas de Estruturas. Reestruturação do texto de custos do PC1. Compra da fonte carregadora da bateria e atualização da planilha de custos | [Protótipos e Esquemático](../Eletronica-Energia/diagrama-prototipo.md); [MR !13](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/projeto-grupo-03/-/merge_requests/13); [Custos](custos.md) |
| Raphaela Guimarães de Araújo dos Santos | Eletrônica | Plano de testes do sensoriamento de borda (TST-BOR-01 a 14) e plano de testes de indicadores e interação (TST-INT-01 a 17), com os modelos de registro de cada um | [Plano de borda](../Eletronica-Energia/plano-testes-sensor-borda.md); [plano de indicadores](../Eletronica-Energia/plano-testes-indicadores.md) |
| Ana Luiza Komatsu Aroeira | Eletrônica | Plano de testes de motores e drivers (TSTMOT-01 a 15), das versões 1.0 a 1.2, incluindo as alternativas sem termômetro e sem alicate amperímetro | [Plano de motores](../Eletronica-Energia/plano-testes-motores-drivers.md); [MR !15](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/projeto-grupo-03/-/merge_requests/15) |
| João Artur Leles Ferreira Pinheiro | Software, atuando em Eletrônica | Plano (TST-INI-01 a 24) e registro de testes do sensoriamento do inimigo, com a rastreabilidade dos 101 testes de software da frente e a situação de cada teste | [Registro do inimigo](../Eletronica-Energia/registro-testes-inimigo.md); [MR !29](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/projeto-grupo-03/-/merge_requests/29) |
| Arthur Carvalho Leite | Gerente de Qualidade, em Eletrônica | Gravação e publicação da reunião com os líderes de 30/09. Corresponsável pelo plano de testes de motores. Registro de testes de motores e drivers. Preenchimento dos registros de borda e indicadores com as evidências. Validação da eletrônica pelos testes de software, com a reexecução dos 384 testes e a análise dos logs dos protótipos. Memória de cálculo do PC2 e situação dos 36 requisitos de Eletrônica. Publicação do ensaio de alimentação. Página de custos, planilha atualizada e rateio. Checklist do plano de ensino, cronograma, autoavaliação e integração das branches da área | [MR !34](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/projeto-grupo-03/-/merge_requests/34); [Reuniões](reunioes.md) |

### 3.3 Software

| Integrante | Papel | Contribuição no PC2 | Evidências |
| :--- | :--- | :--- | :--- |
| Diego Sousa Leite | Coordenador de Software | Base do firmware (projeto, HAL, configuração, testes em computador, CI e simulação no Wokwi). Planejamento e distribuição das tarefas e revisão das MRs. Mapa de pinos com a Eletrônica, firmware dos protótipos e suporte ao VL53L0X. Condução dos testes em hardware dos protótipos e dos motores no robô. Consolidação da documentação e das versões do PC2 | 31 MRs no `software` e 11 na documentação |
| Gabriel Lima da Silva | Software, Controle do Motor | Contratos de `Motor` e `Led` (MOT-1); classe `Led`, botão e sequência de partida (MOT-6); fator de correção e roteiro dos ensaios do motor (MOT-7); página de Software do PC2 (DOC-1) | `software` !11, !23, !40; documentação !26 |
| Gabriel Soares dos Anjos | Software, Controle do Motor | Debounce do botão e atraso de partida de 5 s (MOT-3); rampa de aceleração (MOT-5); página do Controle do Motor (MOT-9) | `software` !13, !32; documentação !18 |
| Letícia Torres Soares Martins | Software, Controle do Motor | Lógica da ponte H, que nunca liga os dois sentidos juntos (MOT-2); classe `Motor` sobre a HAL (MOT-4) | `software` !16, !27 |
| Marco Tulio Soares de Deus | Software, Sensor de Borda | Contrato de `SensorBorda` e `LadoBorda` (BOR-1); 15 cenários de borda no Wokwi (BOR-6); página do Sensor de Borda (BOR-9); diagramas de Software do PC2 (INT-10) | `software` !9, !33; documentação !10, !16, !17 |
| João Vitor Lopes Ribeiro | Software, Sensor de Borda | Conversão dos 4 sensores em `LadoBorda` (BOR-2); autoteste da borda (BOR-5); ensaio de polaridade e refletância dos TCRT5000 em 4 alturas (BOR-7); testes do protótipo de borda | `software` !15, !37, !51 |
| João Pedro Ferreira Moraes | Software, Sensor de Borda | Filtro de ruído e autoteste da borda (BOR-3); `SensorBorda` com interrupção (BOR-4) | `software` !12, !28 |
| Pedro Henrique Fenandino da Silva | Software, Sensor Inimigo | Fusão dos 3 sensores em `DeteccaoOponente` (INI-2); endereços dos 3 VL53 por XSHUT (INI-4); ensaios no protótipo de inimigo (INI-7, INI-8) | `software` !10, !25 |
| Danilo Carvalho Antunes | Software, Sensor Inimigo | Leitura dos 3 sensores sem travar o laço (INI-5); *fake* do VL53L1X para os testes (INI-10) | `software` !19, !35 |
| Letícia Resende da Silva | Software, Sensor Inimigo | Biblioteca do VL53L1X e contrato de `SensorOponente` (INI-1); rastreio do último lado visto (INI-11); ensaios no protótipo, com os vídeos (INI-7, INI-8). Também publicou as páginas de Estruturas do PC2 no repositório | `software` !14, !29; commits das páginas de Estruturas |
| Gustavo Gontijo Lima | Software, Sensor Inimigo | Filtro de ruído e leitura inválida (INI-3); autoteste e recuperação do I²C (INI-6); página do Sensor Inimigo (INI-9) | `software` !6, !24; documentação !19 |
| Douglas Marinho Martins | Software, Integração | Estratégia de Combate v1 (INT-1); tratamento de falhas, temporizador de segurança e modo degradado (INT-6); tag `v0.1-pc2` (INT-8) | `software` !36 |
| Rodrigo Mattos de Figueiredo Ayres Bezerra | Software, Integração | `EstrategiaCombate::decidirMovimento` (INT-2); manobra de fuga da borda (INT-7); página de Integração (INT-11) | `software` !7, !31; documentação !20 |
| Enrico Martins Mantoan Zoratto | Software, Integração | Máquina de estados (INT-3); classe `Robo` e laço principal (INT-5); testes do protótipo de borda no firmware de combate, com vídeos e log (INT-8) | `software` !5, !30 |

## 4. Resumo

| Área | Integrantes | Com contribuição individual documentada | A completar pelo integrante |
| :--- | :-: | :-: | :--- |
| Estruturas | 4 | 4 | |
| Eletrônica e Energia | 8 | 8 | |
| Software | 14 | 14 | |
| **Total** | **26** | **26** | **0** |

## Referências

GRUPO 03 (Software). **Software no PC2: contribuições da equipe.** Brasília, 2026. Disponível em: [visão geral de Software do PC2](../Software/index.md).

UNIVERSIDADE DE BRASÍLIA. **Plano de ensino: Projeto Integrador 2, FGA0250, semestre 2026.2**, seção 7 (Avaliações). Brasília, 2026.

## Histórico de Versões

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 17/10/2026 | Consolidação da autoavaliação do PC2 com os 26 integrantes divididos por área, a partir dos commits, das MRs, dos documentos e da tabela de contribuições de Software | Arthur Carvalho Leite |
| 1.1 | 17/10/2026 | Divisão do trabalho de Estruturas conforme informado pela coordenação da área | Arthur Carvalho Leite |
| 1.2 | 17/10/2026 | Divisão do trabalho de Energia conforme a coordenação de Eletrônica; todos os 26 integrantes com contribuição documentada | Arthur Carvalho Leite |
