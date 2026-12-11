# Ponto de Controle 3

Esta página apresenta o que o plano de ensino e as orientações dos professores pedem para o Ponto de Controle 3 (PC3) e para a entrega final, e onde, nesta documentação, está cada entrega do Grupo 03.

## Objetivos do PC3

Segundo o plano de ensino, o PC3 avalia a **Fase 4: Integração de subsistemas e finalização do produto**, na qual a equipe deve:

- Integrar os componentes e subsistemas conforme a arquitetura proposta;
- Testar o produto final e comprovar o funcionamento da solução;
- Avaliar e homologar o produto final do projeto.

Nas orientações do PC3 publicadas no Teams, o professor Alex Reis acrescentou a **verificação do atendimento aos requisitos de desenvolvimento do robô** apresentados no início do semestre e sugeriu um *pitch* com todas as funcionalidades e a demonstração ao vivo do robô.

## Datas e local

| Atividade | Data e horário | Local |
| :--- | :--- | :--- |
| **Apresentação do PC3 do Grupo 03** | **27/11/2026 (sexta), 14h30** | Prédio LDTEA, laboratório da arena |
| Torneio de sumô, FIT/FGA e reapresentação do PC3 | 02/12/2026 (quarta) | FIT/FGA |
| Entrega da documentação final, banner digital e vídeo no Git | 04/12/2026 | Links em resposta à mensagem do professor no Teams |

Ordem das apresentações de 27/11: 14h00 Grupo 4, **14h30 Grupo 3**, 15h00 Grupo 8, 15h30 Grupo 2, 16h00 Grupo 1, 16h30 Grupo 7 e 17h00 Grupo 5.

### Torneio de 02/12

Pelo [Regulamento de Batalha de PI2](#referencias), o Grupo 03 luta duas vezes na fase de grupos:

| Rodada | Luta |
| :-: | :--- |
| 4 | Grupo 8 × **Grupo 3** |
| 6 | **Grupo 3** × Grupo 5 |

Cada luta tem 3 rounds de até 2 minutos na arena de 1,80 × 2,20 m, com largada a 1 m do adversário, de frente para ele. Vitória vale 3 pontos, luta sem vitória 1 ponto e robô parado 0 ponto. Perde o round quem sair 100 % da área de combate, ficar parado mais de 5 s, perder mais de 10 g de peças ou fizer largada falsa antes dos 5 ± 0,2 s. Os 4 melhores vão às semifinais.

**Resultado:** o Grupo 03 terminou o torneio em **3º lugar**, com a versão final do firmware (`v1.0-fit`). Uma das lutas está em [Vídeo do Projeto](Geral/video.md#3-torneio-de-sumo-na-fitfga-02122026).

## Checklist da entrega final

| Exigência | Origem | Onde está | Situação |
| :--- | :--- | :--- | :--- |
| Testes de integração e funcionamento do protótipo | Plano de ensino | [Integração dos Subsistemas](Geral/integracao.md); [Ensaios do Robô Integrado](Geral/ensaios-robo-integrado.md); [Testes na Arena](Software/testes-na-arena.md) | Atendido |
| Demonstração do funcionamento completo | Plano de ensino; orientações | Ao vivo, em 27/11, na arena; gravações em [Vídeo do Projeto](Geral/video.md#2-apresentacao-do-pc3-27112026) | Atendido |
| Verificação dos requisitos do início do semestre | Orientações | [Integração, seção 5](Geral/integracao.md#5-situacao-dos-requisitos-no-robo-integrado); [Software, requisitos no robô final](Software/index.md#requisitos-de-software-no-robo-final) | Atendido |
| Documentação técnica atualizada no repositório | Plano de ensino; orientações | Esta seção e as páginas de cada área | Atendido |
| Banner digital no Git | Plano de ensino; orientações | [Banner do Projeto](Geral/banner.md) | Atendido |
| Vídeo de funcionamento completo no Git | Plano de ensino; orientações | [Vídeo do Projeto](Geral/video.md) | Atendido: animação narrada, demonstração do PC3 e luta do torneio |
| Apresentação (*pitch*) | Orientações | [Relatórios e Apresentações](../relatorios-e-apresentacoes/index.md) | Atendido |
| Custos finais | Plano de ensino (PMBOK) | [Custos Finais](Geral/custos.md) | Atendido |
| Cronograma atualizado | Plano de ensino (PMBOK) | [Tempo](../PontoDeControle_01/Geral/tempo.md#43-do-pc2-ao-pc3-fase-4) | Atendido |
| Autoavaliação de cada integrante | Plano de ensino | [Autoavaliação do PC3](Geral/autoavaliacao.md) | Atendido: 26 integrantes; autonota do semestre de Gerência, Estruturas, Eletrônica e Energia |
| Testes por subsistema | Plano de ensino | [Energia](Energia/testes-alimentacao-integrada.md), [Eletrônica](Eletronica/sistema_final.md), [Estruturas](estruturas/teste.md), [Software](Software/testes-na-arena.md) | Atendido |
| Links do relatório no Teams | Orientações | Resposta à mensagem "Orientações - PC3" | A fazer até 04/12 |

## Artefatos do PC3

| Área | Artefatos |
| :--- | :-------- |
| Geral | [Integração dos Subsistemas](Geral/integracao.md), [Ensaios do Robô Integrado](Geral/ensaios-robo-integrado.md), [Custos Finais](Geral/custos.md), [Banner do Projeto](Geral/banner.md), [Vídeo do Projeto](Geral/video.md), [Autoavaliação](Geral/autoavaliacao.md) |
| Software | [Software no PC3](Software/index.md), [Testes de Integração na Arena](Software/testes-na-arena.md), [Fuga de Borda e Quedas](Software/fuga-de-borda-e-quedas.md), [Log na Placa e Diagnóstico](Software/log-e-diagnostico.md) e [Simulador do Firmware](Software/simulador.md) |
| Energia | [Testes do Sistema de Alimentação com o Robô Integrado](Energia/testes-alimentacao-integrada.md) |
| Eletrônica | [Sistema Final](Eletronica/sistema_final.md) |
| Estruturas | [Introdução e Mudanças](estruturas/introducao_mudancas.md), [Visão Geral da Estrutura](estruturas/visao_geral.md), [Sistema de Propulsão](estruturas/propulsao.md), [Rodas](estruturas/rodas.md), [Cálculo Estrutural](estruturas/calculo_estrutural.md), [Fabricação](estruturas/fabricacao.md) e [Testes](estruturas/teste.md), com a simulação no Ansys |

O cronograma das atividades entre o PC2 e o PC3 está no [Tempo](../PontoDeControle_01/Geral/tempo.md).

## Referências

1. UNIVERSIDADE DE BRASÍLIA. *Plano de ensino: Projeto Integrador 2 - FGA0250, semestre 2026.2.* Brasília: Universidade de Brasília, 2026. Disponível em: [Plano de ensino PI2](https://drive.google.com/file/d/1yDFsERKb-zhfEwyTV8nZBif9z-dP4Jpj/view?usp=sharing).
2. UNIVERSIDADE DE BRASÍLIA. *Desafio: Sumô de Robôs.* Brasília: Universidade de Brasília, 2026. Disponível em: [Regras do Desafio de Sumô de Robôs](https://drive.google.com/file/d/1H4QkGsBP4QyENfuXMokvxSG20EZYApXl/view?usp=sharing).
3. UNIVERSIDADE DE BRASÍLIA. *Regulamento de Batalha de PI2: Desafio Sumô de Robôs.* Brasília: Universidade de Brasília, 2026.
4. REIS, A. *Orientações - PC3.* Mensagem no canal Geral da equipe Projeto Integrador 2, Microsoft Teams, 24 nov. 2026.

## Histórico de Versões

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 05/09/2026 | Criação da página inicial do PC3 com objetivos e entregáveis previstos no plano de ensino | Arthur Carvalho Leite |
| 1.1 | 10/09/2026 | Atualização do link de cronograma para a página Tempo | Arthur Carvalho Leite |
| 1.2 | 24/11/2026 | Links para os artefatos de Software do PC3 | Diego Sousa Leite |
| 1.3 | 24/11/2026 | Orientações do PC3 (horário e local da apresentação, entrega de 04/12), lutas do torneio, checklist da entrega final e artefatos gerais do PC3 | Arthur Carvalho Leite |
| 1.4 | 04/12/2026 | Resultado do torneio (3º lugar), checklist da entrega final atualizado e artefatos de Energia, Eletrônica e Estruturas do PC3 | Arthur Carvalho Leite |
