# Requisitos Estruturais

**Ponto de Controle:** PC1  
**Área:** Estruturas  
**Responsáveis:** Giovana do Carmo, Fernanda Queiroz, Diego Baracho, Matheus Marques e Paulo Borba

## Introdução

Este artefato apresenta os requisitos estruturais do robô de sumô do Grupo 03. Os requisitos orientam o desenvolvimento do chassi, das rampas, das tampas, dos suportes, das rodas e dos demais componentes mecânicos do robô.

O documento considera a concepção estrutural representada nos desenhos técnicos desenvolvidos para o PC1.

## Metodologia

Os requisitos foram definidos a partir:

- das regras do Desafio de Sumô de Robôs;
- das dimensões apresentadas nos desenhos técnicos;
- da massa máxima prevista para o robô;
- da necessidade de integração entre estrutura, eletrônica e controle;
- da resistência necessária para suportar colisões e manobras bruscas;
- da necessidade de fabricação, montagem e manutenção dos componentes.

Os requisitos são classificados como dimensionais, mecânicos, funcionais, de integração e de documentação.

## Desenvolvimento

### 1. Requisitos dimensionais

| ID | Requisito | Critério de atendimento |
| :--- | :--- | :--- |
| EST-D01 | A estrutura deve respeitar as dimensões máximas permitidas pelas regras da competição. | Verificação por meio dos desenhos técnicos e do modelo CAD. |
| EST-D02 | A estrutura deve possuir aproximadamente 200 mm de comprimento e 200 mm de largura, conforme o modelo atual. | Conferência nas vistas técnicas. |
| EST-D03 | A altura da estrutura deve ser compatível com o desenho desenvolvido, cuja referência atual é de aproximadamente 75 mm. | Conferência na vista frontal e no modelo CAD. |
| EST-D04 | As rodas, rampas, sensores e demais componentes devem estar posicionados conforme o projeto mecânico. | Verificação na vista explodida e no modelo CAD. |
| EST-D05 | Os componentes devem possuir espaço suficiente para montagem, fixação e manutenção. | Inspeção do modelo e da montagem física. |

### 2. Requisitos de massa

| ID | Requisito | Critério de atendimento |
| :--- | :--- | :--- |
| EST-M01 | A massa total do robô deve permanecer dentro do limite estabelecido pelas regras da competição. | Pesagem do robô completo. |
| EST-M02 | A massa estimada da estrutura deve ser registrada antes da fabricação. | Tabela de materiais e custos. |
| EST-M03 | A distribuição de massa deve favorecer a estabilidade e a tração do robô. | Avaliação da posição dos componentes e do centro de massa. |
| EST-M04 | Deve ser possível adicionar ou remover lastro para ajustar a massa final do robô. | Verificação do espaço destinado ao lastro. |

### 3. Requisitos mecânicos

| ID | Requisito | Critério de atendimento |
| :--- | :--- | :--- |
| EST-MEC01 | A estrutura deve suportar impactos, empurrões e manobras bruscas durante o combate. | Análise do material, da geometria e dos pontos de fixação. |
| EST-MEC02 | As rampas devem possuir rigidez suficiente para não sofrerem deformação excessiva durante o contato com o adversário. | Verificação do material e da espessura adotados. |
| EST-MEC03 | As tampas e painéis devem permanecer fixos durante a operação do robô. | Inspeção dos elementos de fixação. |
| EST-MEC04 | Os suportes dos motores devem impedir deslocamentos que prejudiquem o alinhamento das rodas. | Verificação da montagem dos motores. |
| EST-MEC05 | As rodas devem ser compatíveis com os eixos dos motores e permanecer firmemente acopladas. | Conferência do perfil do eixo e do cubo da roda. |
| EST-MEC06 | As peças estruturais não devem apresentar arestas ou elementos que possam comprometer a segurança ou a operação do robô. | Inspeção visual da fabricação e da montagem. |

### 4. Requisitos de materiais

| ID | Requisito | Critério de atendimento |
| :--- | :--- | :--- |
| EST-MAT01 | Os materiais devem ser adequados à função mecânica de cada componente. | Justificativa registrada no documento de materiais. |
| EST-MAT02 | Os materiais devem apresentar resistência compatível com os esforços esperados. | Avaliação das propriedades do material e da aplicação. |
| EST-MAT03 | Os materiais devem ser compatíveis com os processos de fabricação disponíveis para o grupo. | Verificação da possibilidade de corte, furação, dobra e montagem. |
| EST-MAT04 | A seleção dos materiais deve considerar massa, custo, disponibilidade e facilidade de substituição. | Comparação registrada na documentação de materiais e custos. |

### 5. Requisitos de integração

| ID | Requisito | Critério de atendimento |
| :--- | :--- | :--- |
| EST-INT01 | A estrutura deve permitir a instalação dos motores e dos respectivos drivers. | Conferência dos espaços e pontos de fixação. |
| EST-INT02 | A estrutura deve permitir a instalação dos sensores de distância e de borda. | Verificação dos suportes e posicionamentos no modelo CAD. |
| EST-INT03 | A estrutura deve permitir a passagem e a organização dos cabos. | Inspeção do modelo e da montagem. |
| EST-INT04 | Os componentes eletrônicos devem permanecer protegidos contra impactos e deslocamentos. | Verificação das tampas, suportes e pontos de fixação. |
| EST-INT05 | A estrutura deve permitir acesso aos componentes para manutenção e substituição. | Avaliação do processo de desmontagem e montagem. |

### 6. Requisitos de documentação

| ID | Requisito | Critério de atendimento |
| :--- | :--- | :--- |
| EST-DOC01 | A estrutura deve ser representada por modelo CAD ou desenho técnico equivalente. | Disponibilização dos arquivos de projeto. |
| EST-DOC02 | Os desenhos devem apresentar vistas suficientes para compreender a geometria da estrutura. | Inclusão das vistas isométrica, laterais e explodida. |
| EST-DOC03 | As principais dimensões devem estar identificadas nos desenhos técnicos. | Conferência das cotas apresentadas. |
| EST-DOC04 | A vista explodida deve identificar os principais componentes da montagem. | Conferência da numeração e da tabela de componentes. |
| EST-DOC05 | As alterações realizadas no projeto devem ser registradas no histórico de versão. | Atualização do histórico deste e dos demais artefatos. |

## 7. Rastreabilidade dos desenhos

Os requisitos deste documento são representados nos seguintes arquivos de apoio:

| Arquivo | Requisitos relacionados |
| :--- | :--- |
| Vista Isométrica | EST-D01, EST-D04, EST-MEC01 |
| Vistas Laterais | EST-D01, EST-D02, EST-D03, EST-D05 |
| Vista Explodida | EST-D04, EST-MEC03, EST-INT01, EST-INT02 |
| Tabela de materiais | EST-M01, EST-M02, EST-MAT01, EST-MAT04 |

## Referências

- Regras do Desafio de Sumô de Robôs.
- Desenhos técnicos desenvolvidos pela área de Estruturas.
- Modelo CAD do robô de sumô do Grupo 03.
- Documentação de materiais e custos da estrutura.
- Documentação geral do Projeto Integrador 2.

## Histórico de Versão

| Versão | Data | Descrição | Responsáveis |
| :--- | :--- | :--- | :--- |
| 1.0 | 10/09/2026 | Criação dos requisitos estruturais do PC1. | Paulo Henrique Rossi de Borba |