# Termo de Abertura do Projeto

Este documento formaliza a abertura do projeto do Grupo 03 na disciplina Projeto Integrador 2 (FGA0250), seguindo a estrutura recomendada pelo *PMBOK Guide* (7ª edição) e os requisitos definidos no plano de ensino da disciplina. Os tópicos a seguir tratam da introdução e identificação do projeto, da descrição do produto e do seu escopo, da justificativa para a escolha do desafio, dos objetivos gerais e específicos, de um resumo da gestão do tempo, dos riscos, do orçamento e das partes interessadas, cada um deles detalhado por completo em um artefato próprio, das restrições e premissas assumidas, das referências utilizadas e do histórico de versões desta página. A gestão do tempo está em [Tempo](tempo.md), a decomposição do trabalho na [Estrutura Analítica do Projeto (EAP)](eap.md), o levantamento de riscos em [Riscos](riscos.md), o detalhamento financeiro em [Orçamento e Custos](orcamento-custos.md), a estrutura organizacional em [Partes Interessadas](partes-interessadas.md) e a alocação individual da equipe em [Recursos Humanos](recursos-humanos.md).

## 1. Introdução

| Campo | Descrição |
| :--- | :--- |
| Nome do projeto | Robô de Sumô - Grupo 03 |
| Disciplina | Projeto Integrador 2 (FGA0250) - 2026.2 |
| Instituição | Universidade de Brasília - Faculdade de Ciências e Tecnologias em Engenharia (FCTE) |
| Desafio | Sumô de Robôs |
| Duração prevista | 1 semestre letivo (agosto a dezembro de 2026) |
| Repositório do projeto | [GitLab do Grupo 03](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/projeto-grupo-03) |

Este documento é submetido à avaliação da banca examinadora de professores da FCTE nos Pontos de Controle da disciplina, servindo como referência de escopo, requisitos e planejamento para todo o semestre. Ele complementa a [Visão Geral](visao-geral.md) do projeto e antecede o detalhamento do [Tempo](tempo.md) e da [EAP](eap.md).

## 2. Descrição

**Problema e oportunidade:** o problema a resolver é como projetar, construir e integrar, dentro de um semestre letivo e com recursos financiados pelo próprio grupo, um robô de sumô totalmente autônomo que localize o adversário, evite cair da tábua de combate e vença por empurrão ou desestabilização, respeitando limites estritos de massa (≤ 3,0 kg), dimensão inicial (20 cm × 20 cm) e segurança elétrica. A oportunidade é aplicar, de forma prática e competitiva, conhecimentos de mecânica estrutural, eletrônica de potência, gerenciamento energético e sistemas embarcados autônomos.

**Descrição de alto nível do produto:** o produto é uma plataforma robótica autônoma de até 3,0 kg, que embarca toda a sua fonte de energia, processamento, sensores (quando utilizados) e atuadores, sem qualquer dependência de comunicação externa durante o combate. Ao ser ativado manualmente, permanece imóvel por 5 ± 0,2 segundos (LED vermelho) antes de iniciar sua estratégia de combate (LED verde), localizando e empurrando o adversário enquanto evita cair para fora da tábua.

**Requisitos de alto nível:**

| Requisito | Origem |
| :--- | :--- |
| Massa total ≤ 3,0 kg no início da partida | Regras do desafio - Especificações gerais |
| Cabimento em área de 20 cm × 20 cm na largada | Regras do desafio - Especificações gerais |
| Robô 100% autônomo, sem RF/Wi-Fi/Bluetooth/cabo após o início | Regras do desafio - Operação, controle e autonomia |
| Imobilidade obrigatória por 5 ± 0,2 s após ativação manual | Regras do desafio - Temporização de partida |
| Sinalização por LED vermelho (espera) e LED verde (combate iniciado) | Regras do desafio - Sinalização visual de estado |
| Derrota imediata caso o próprio robô saia (caia) da tábua de combate | Regras do desafio - Critério de derrota por saída da área |
| Autonomia elétrica mínima contínua de 5 minutos em carga plena | Regras do desafio - Requisitos de eletrônica e potência |
| Proibição de protoboard, conexões temporárias ou fiação solta | Regras do desafio - Construção elétrica e cabeamento |
| Proteção contra sobrecorrente, isolamento térmico e chave geral | Regras do desafio - Proteção e seccionamento elétrico |
| Máquina de estados, tratamento de falhas e temporizador de segurança | Regras do desafio - Arquitetura e segurança do sistema |
| Entrega de código-fonte versionado e evidências de teste | Regras do desafio - Entregáveis e documentação |

**Escopo de alto nível:** fazem parte do escopo o levantamento de requisitos e a arquitetura da solução; o projeto mecânico do chassi, sistema de direção/mobilidade e proteção de quinas; a arquitetura elétrica/eletrônica (sensores, atuadores, proteção contra sobrecorrente, kill switch); o dimensionamento e a integração do sistema de energia; o desenvolvimento do software embarcado; a integração dos subsistemas e testes na arena (ou ambiente equivalente); e a documentação técnica e gerencial exigida nos três Pontos de Controle.

**Itens fora do escopo:** participação em competições oficiais fora do contexto da disciplina; desenvolvimento de múltiplos robôs ou variantes; qualquer comunicação sem fio, telemetria remota ou controle externo durante o combate; dispositivos proibidos pelas regras do desafio (armas, substâncias, projéteis, dispositivos inflamáveis, emissores de interferência); manutenção do projeto após a entrega final de 04/12/2026.

## 3. Justificativa

Projeto Integrador 2 exige que grupos multidisciplinares de estudantes das engenharias da FCTE resolvam, em um semestre, um problema real que combine conhecimentos de mais de uma engenharia. O Grupo 03 optou pelo desafio de Sumô de Robôs por reunir de forma natural as competências das cinco áreas do curso: mecânica e mobilidade (Automotiva/Aeroespacial), sensoriamento e potência (Eletrônica/Energia) e controle autônomo (Software). O desafio é regido por um conjunto formal de regras técnicas (massa, geometria, autonomia, segurança elétrica e comportamento de combate), o que exige do grupo disciplina de engenharia de requisitos e gerenciamento de projeto desde o primeiro Ponto de Controle. Competências diretamente relevantes para a atuação profissional dos integrantes nas cinco engenharias da FCTE.

## 4. Objetivos

### 4.1 Gerais

Projetar, construir e validar, até o final do semestre 2026.2, um robô de sumô autônomo com massa máxima de 3,0 kg, apto a competir na arena da FCTE em conformidade com as regras oficiais do desafio, integrando as áreas de Automotiva, Aeroespacial, Eletrônica, Energia e Software.

### 4.2 Específicos

- Levantar e formalizar os requisitos funcionais e não funcionais do robô a partir das regras do desafio e do plano de ensino;
- Definir e detalhar a arquitetura da solução (mecânica, elétrica/eletrônica e de software) até o final da Fase 2 do ciclo de vida do projeto;
- Projetar e construir os subsistemas do robô (estrutura, potência, sensoriamento e software embarcado) até o final da Fase 3;
- Integrar os subsistemas e validar o funcionamento completo do robô até o final da Fase 4, incluindo testes na arena oficial;
- Cumprir a gestão de tempo, custo, riscos e recursos humanos do projeto segundo a metodologia do PMBOK, com os artefatos exigidos entregues em cada Ponto de Controle.

O projeto será considerado bem-sucedido e aceito quando o robô cumprir a massa e a geometria máximas, operar de forma 100% autônoma, executar corretamente a temporização e a sinalização de partida, e quando cada subsistema apresentar evidências de teste funcional, mesmo que a integração completa não seja alcançada em todos os Pontos de Controle.

## 5. Tempo

A gestão do tempo do projeto segue as três atividades do PMBOK para a área de conhecimento de Tempo, **definição de atividades**, **sequenciamento de atividades** e **cronograma de atividades**, detalhadas por completo no artefato dedicado de [Tempo](tempo.md). Esta seção resume a finalidade de cada etapa e apresenta os marcos oficiais estabelecidos no plano de ensino da disciplina.

**Definição de atividades:** identifica, por área técnica, os pacotes de trabalho e entregáveis exigidos pelo plano de ensino para o PC1, por exemplo, os desenhos técnicos mecânicos (Estruturas), o esquemático geral dos circuitos e o diagrama de protocolo de comunicação (Eletrônica, sem diagrama unifilar/trifilar separado, conforme orientação do professor da área), o dimensionamento do sistema de alimentação (Energia) e os diagramas de classes, casos de uso e protocolos de comunicação entre componentes (Software), além dos artefatos de gerenciamento (TAP, EAP, riscos, custos).

**Sequenciamento de atividades:** define a ordem lógica e as dependências entre essas atividades, por exemplo, a arquitetura da solução precisa estar definida antes dos diagramas técnicos de cada área, e o dimensionamento de energia precisa estar concluído antes de fechar os diagramas de barramento de alimentação da Eletrônica.

**Cronograma de atividades:** distribui as atividades no tempo, da Fase 1 até a entrega final, com folga interna antes de cada entrega oficial.

| Marco | Data oficial |
| :--- | :--- |
| Apresentação do plano de ensino | 12/08/2026 |
| Definição de temas e grupos | 14/08/2026 |
| Entrega do relatório do PC1 e links dos repositórios | 11/09/2026 ou 14/09/2026 |
| Ponto de Controle 1 (PC1) | 16/09/2026 e 18/09/2026 |
| Entrega do relatório do PC2 | 17/10/2026 ou 19/10/2026 |
| Ponto de Controle 2 (PC2) | 21/10/2026 e 23/10/2026 |
| Ponto de Controle 3 (PC3) | 25/11/2026 e 27/11/2026 |
| Reapresentação do PC3 (quando autorizada) | 02/12/2026 |
| Apresentação na FIT/FGA | 02/12/2026 |
| Documentação final do projeto | 04/12/2026 |

Os principais entregáveis associados a esses marcos são: Termo de Abertura, EAP/WBS, Tempo (definição, sequenciamento e cronograma de atividades) e estimativa de custos (PC1); desenhos técnicos, diagramas elétricos/eletrônicos e documentação preliminar de software (PC1); demonstração de funcionamento integrado dos subsistemas (PC2); robô funcional integrado e testado, banner e vídeo de apresentação (PC3); e a documentação técnica final versionada no repositório.

!!! note "Ajuste de datas"
    As datas oficiais podem ser ajustadas pelos professores em função da quantidade de grupos, conforme indicado no plano de ensino da disciplina.

## 6. Riscos

O gerenciamento de riscos do projeto segue as diretrizes do guia PMBOK, englobando a identificação, a avaliação qualitativa de probabilidade e impacto, a definição de estratégias de mitigação e a elaboração de planos de contingência, com revisões periódicas a cada Ponto de Controle (PC). O mapeamento completo, que contempla as ameaças de gestão, os riscos específicos de cada subsistema (Estruturas/Mobilidade, Eletrônica, Energia e Software) e os cenários do ambiente de disputa, encontra-se documentado no artefato dedicado de [Riscos](riscos.md). Entre as prioridades atuais, destacam-se a possibilidade de ultrapassar o limite máximo de massa de 3,0 kg, eventuais falhas na detecção e prevenção de queda da borda do dohyo e atrasos na aquisição de componentes essenciais.

## 7. Orçamento e Custos

Conforme estabelecido no plano de ensino, a viabilização financeira do projeto cabe integralmente ao grupo, não havendo aporte institucional. O desenvolvimento baseia-se no uso da infraestrutura de laboratórios, máquinas e equipamentos da FCTE, aliado à aquisição própria dos componentes eletrônicos, mecânicos e de energia. Para consultar o detalhamento completo dos custos e a planilha orçamentária por item e subsistema, acesse a página de [Orçamento e Custos](orcamento-custos.md).

| Indicador | Valor registrado na planilha |
| :--- | :--- |
| Total estimado | R$ 1.204,74 |
| Quantidade de integrantes | 26 |
| Valor estimado por integrante | R$ 46,34 |

## 8. Partes Interessadas (StakeHolders)

A identificação das partes interessadas (Grupo 03, professores da disciplina, coordenação dos laboratórios da FCTE e demais equipes) e a estrutura organizacional da equipe, representada por seu organograma com a Liderança Geral, a Gerência de Qualidade e as quatro áreas técnicas, estão detalhadas na página de [Partes Interessadas (StakeHolders)](partes-interessadas.md). O mapeamento das atribuições e papéis individuais de cada membro encontra-se em [Recursos Humanos](recursos-humanos.md).

O presente Termo de Abertura possui validação interna da equipe do Grupo 03 e segue para apreciação da banca examinadora nos Pontos de Controle da disciplina.

## 9. Restrições

**Premissas assumidas pela equipe:**

- A composição da equipe permanecerá a registrada na planilha de organização, salvo remanejamentos internos já previstos;
- Os laboratórios, máquinas e ferramentas da FCTE estarão disponíveis mediante acordo prévio com o responsável de cada laboratório;
- Os componentes necessários poderão ser adquiridos dentro do prazo do semestre letivo;
- As datas oficiais de PC1, PC2 e PC3 serão mantidas, podendo sofrer ajustes conforme indicado pelos professores.

**Restrições do projeto:**

- Massa total do robô estritamente menor ou igual a 3,0 kg;
- Geometria de partida limitada a 20 cm × 20 cm, com altura livre;
- Proibição de desprendimento de peças com massa somada acima de 10 g;
- Proibição de qualquer comunicação sem fio ou controle externo por cabo após o início da partida;
- Obrigatoriedade de imobilidade durante 5 ± 0,2 s após a ativação;
- Proibição de protoboards, conexões temporárias ou fiação solta, conexões soldadas, conectorizadas ou em PCI/PCB fixadas;
- Obrigatoriedade de proteção contra sobrecorrente, isolamento térmico das baterias e chave geral de fácil acesso;
- Prazo de 1 semestre letivo para conclusão do projeto;
- Orçamento custeado exclusivamente pelo próprio grupo, sem financiamento institucional;
- Uso dos laboratórios da FCTE condicionado às regras de segurança (calçado fechado, calça comprida, camisa de manga curta e EPIs/EPCs do ambiente) e à disponibilidade dos espaços.

## 10. Referências

1. PROJECT MANAGEMENT INSTITUTE. *A Guide to the Project Management Body of Knowledge (PMBOK Guide).* 7. ed. Newtown Square: Project Management Institute, 2021. Disponível em: [PMBOK Guide](https://drive.google.com/file/d/1PAfRmBeFtaY2Ol7WoaoCL1vgMM-6MuEY/view?usp=sharing).
2. UNIVERSIDADE DE BRASÍLIA. *Plano de ensino: Projeto Integrador 2 - FGA0250, semestre 2026.2.* Brasília: Universidade de Brasília, 2026. Disponível em: [Plano de ensino PI2](https://drive.google.com/file/d/1yDFsERKb-zhfEwyTV8nZBif9z-dP4Jpj/view?usp=sharing).
3. UNIVERSIDADE DE BRASÍLIA. *Desafio: Sumô de Robôs.* Brasília: Universidade de Brasília, 2026. Disponível em: [Regras do Desafio de Sumô de Robôs](https://drive.google.com/file/d/1H4QkGsBP4QyENfuXMokvxSG20EZYApXl/view?usp=sharing).
4. UNIVERSIDADE DE BRASÍLIA. *Arena de combate.* Brasília: Universidade de Brasília, 2026. Disponível em: [Arena de combate](https://drive.google.com/file/d/16B-JnjyuzxnRXifY3--fSkgDXNxXIdM1/view?usp=sharing).
5. GRUPO 03 - PROJETO INTEGRADOR 2. *Planilha de organização do Grupo 03.* Brasília, 2026. Disponível em: [Planilha de organização do Grupo 03](https://docs.google.com/spreadsheets/d/e/2PACX-1vSHoFItxy0Y5snCTYnJAKsUBepk3agFP3ekUY9UmlLkGVZeBr2tAWuX0kcSi80-9XspEmobA2RTgT7o/pubhtml).

## Histórico de Versões

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 05/09/2026 | Elaboração do Termo de Abertura conforme o PMBOK | Arthur Carvalho Leite |
| 1.1 | 10/09/2026 | Substituição do Cronograma Geral por Tempo (definição, sequenciamento e cronograma de atividades), expansão completa dos Riscos por área e pela arena, incorporação da planilha de custos via iframe e link para a EAP | Arthur Carvalho Leite |
| 1.2 | 10/09/2026 | Planilha incorporada trocada para abrir na aba "Componentes", com a aba "Resumo Financeiro" acessível por clique dentro do próprio iframe | Arthur Carvalho Leite |
| 1.3 | 11/09/2026 | Seções Riscos, Orçamento e Custos e Partes Interessadas transformadas em artefatos próprios (Riscos, Orçamento e Custos, Partes Interessadas e Recursos Humanos), com esta página passando a trazer apenas o resumo de cada tema; correção da regra de derrota (agora por queda da borda da tábua, não mais por colisão com parede) | Arthur Carvalho Leite |
| 1.4 | 11/09/2026 | Atualização dos indicadores de Orçamento e Custos com os valores mais recentes da planilha (26 de 26 itens preenchidos, incluindo os custos de Estruturas) | Arthur Carvalho Leite |
| 1.5 | 24/09/2026 | Reestruturação textual | Paulo Borba |