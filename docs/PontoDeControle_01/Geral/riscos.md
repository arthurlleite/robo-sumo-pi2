# Riscos

Esta página apresenta o levantamento completo de riscos do projeto do Grupo 03, seguindo a abordagem do PMBOK: identificação, avaliação qualitativa de probabilidade e impacto, definição de estratégias de mitigação e de planos de contingência, revisados a cada Ponto de Controle. É referenciada, em versão resumida, pelo [Termo de Abertura do Projeto](termo-abertura.md).

O levantamento cobre os riscos de gerenciamento, os riscos específicos de cada área técnica (Estrutura/Mobilidade, Eletrônica, Energia e Software) e os riscos associados ao ambiente de disputa (arena).

## 1. Gerenciamento e Riscos Gerais

| Risco | Probabilidade | Impacto | Mitigação | Contingência |
| :--- | :---: | :---: | :--- | :--- |
| Atraso na aquisição de componentes eletrônicos/mecânicos | Alta | Médio | Antecipar compras logo após a definição da arquitetura (Fase 2); manter fornecedores alternativos mapeados | Uso de componentes de reposição já disponíveis com a equipe ou nos laboratórios da FCTE |
| Indisponibilidade de laboratórios em horários necessários | Média | Médio | Agendamento antecipado junto ao responsável de cada laboratório, respeitando o horário de funcionamento | Reorganizar o cronograma interno aproveitando a folga planejada antes de cada entrega |
| Indisponibilidade de algum integrante em datas críticas | Média | Baixo | Alocação clara de responsáveis por atividade na EAP e no cronograma | Redistribuição de tarefas entre os demais integrantes da mesma área |
| Orçamento insuficiente para concluir todos os subsistemas | Média | Alto | Priorizar no orçamento os itens críticos de segurança e tração; acompanhar a planilha de custos a cada semana | Rateio adicional entre a equipe ou substituição por componentes de menor custo/reaproveitados |
| Falha de integração entre subsistemas (mecânica, eletrônica, software) | Média | Alto | Testes unitários por subsistema antes de cada tentativa de integração, conforme o [Tempo](tempo.md) | Demonstrar cada subsistema isoladamente nos Pontos de Controle, como previsto no plano de ensino |

## 2. Estrutura e Mobilidade (Aeroespacial/Automotiva)

| Risco | Probabilidade | Impacto | Mitigação | Contingência |
| :--- | :---: | :---: | :--- | :--- |
| Robô ultrapassar a massa máxima de 3,0 kg | Média | Alto (desclassificação) | Orçamento de massa por subsistema desde a Fase 2; pesagem de protótipos ao longo da construção | Substituição de peças por material mais leve ou remoção de reforços não essenciais |
| Robô não caber no volume de 20 × 20 cm na largada | Baixa | Alto (desclassificação) | Validação dimensional do CAD antes da fabricação de qualquer peça | Redesenho de mecanismos de expansão para depois do início da partida |
| Deformação do chassi por impacto (perda de alinhamento dos eixos) | Média | Médio | Escolha de material e espessura adequados; testes de impacto controlados antes do PC2 | Reforço estrutural pontual nas áreas mais solicitadas |
| Desprendimento de peças acima de 10 g durante o combate | Baixa | Alto (penalidade imediata) | Fixação reforçada de peças de proteção e acessórios (parafusos, travas, adesivo estrutural) | Inspeção e reaperto antes de cada round |

## 3. Eletrônica

| Risco | Probabilidade | Impacto | Mitigação | Contingência |
| :--- | :---: | :---: | :--- | :--- |
| Curto-circuito ou sobrecorrente nos circuitos | Baixa | Alto (dano a componentes/incêndio) | Fusíveis dimensionados por ramo, revisão dos diagramas antes da montagem | Chave geral (kill switch) de fácil acesso para desligamento imediato |
| Falha em conector/solda por vibração ou impacto durante o combate | Média | Médio | Uso de conectores travados (JST, XT60, bornes parafusados), proibição de protoboard/fiação solta | Kit de reparo rápido (conectores e fios sobressalentes) para troca entre rounds |
| Ruído eletromagnético afetando sensores | Baixa | Médio | Roteamento cuidadoso da fiação, separação entre cabos de potência e de sinal | Tratamento de leituras inválidas por software (parada segura), conforme a arquitetura de segurança |

## 4. Energia

| Risco | Probabilidade | Impacto | Mitigação | Contingência |
| :--- | :---: | :---: | :--- | :--- |
| Autonomia da bateria inferior aos 5 minutos exigidos | Média | Alto (desclassificação) | Dimensionamento com margem de segurança de 30% (ver [Dimensionamento do Sistema de Alimentação](../Eletronica-Energia/dimensionamento-energetico.md)) | Bateria reserva pré-carregada para troca entre rounds |
| Queda de tensão sob carga máxima (pico de corrente dos motores) | Média | Médio | Taxa de descarga (C-rate) da bateria dimensionada com folga acima do pico calculado | Capacitor de desacoplamento no barramento de potência |
| Superaquecimento da bateria | Baixa | Alto (risco de segurança) | Isolamento térmico das baterias (exigência das regras), monitoramento de temperatura | Interrupção imediata via chave geral |

## 5. Software

| Risco | Probabilidade | Impacto | Mitigação | Contingência |
| :--- | :---: | :---: | :--- | :--- |
| Falha na detecção/prevenção de queda da borda da tábua | Média | Alto (derrota imediata) | Testes dedicados de detecção de borda antes da integração final; redundância de sensoriamento | Estratégia de movimento pré-programado como fallback, sem depender de sensores |
| Travamento do firmware durante o combate | Baixa | Alto | Temporizador de segurança (watchdog) e máquina de estados bem definida | Parada segura automática do robô em caso de falha detectada |
| Movimento antes dos 5 ± 0,2 s de espera | Baixa | Médio (penalidade) | Testes de temporização isolados antes da integração completa | Recalibração do temporizador com margem adicional |

## 6. Arena e Ambiente de Disputa

| Risco | Probabilidade | Impacto | Mitigação | Contingência |
| :--- | :---: | :---: | :--- | :--- |
| Piso da tábua com atrito diferente do observado nos testes internos | Média | Médio | Testes na arena oficial (ou piso equivalente em madeira/compensado) antes do PC3 | Ajuste fino dos parâmetros de tração/controle no dia da disputa |
| Iluminação do ambiente afetando sensores ópticos/infravermelhos | Baixa | Médio | Testes sob condições de luz semelhantes às do Anfiteatro da UED | Filtragem de leituras por software ou uso de sensores menos sensíveis à luz ambiente |
| Colisão com o robô adversário fora do padrão esperado | Baixa | Médio | Reforço estrutural nas áreas de maior exposição a impacto (frente e laterais) | Peças de reposição rápida (quinas, parafusos, conectores) disponíveis na equipe durante a competição |

Este levantamento é revisado e atualizado a cada Ponto de Controle pela equipe, com apoio dos coordenadores de cada área.

## 7. Documentos Relacionados

- [Termo de Abertura do Projeto](termo-abertura.md)
- [Tempo](tempo.md)
- [Orçamento e Custos](orcamento-custos.md)

## 8. Referências

1. PROJECT MANAGEMENT INSTITUTE. *A Guide to the Project Management Body of Knowledge (PMBOK Guide).* 7. ed. Newtown Square: Project Management Institute, 2021. Disponível em: [PMBOK Guide](https://drive.google.com/file/d/1PAfRmBeFtaY2Ol7WoaoCL1vgMM-6MuEY/view?usp=sharing).
2. UNIVERSIDADE DE BRASÍLIA. *Desafio: Sumô de Robôs.* Brasília: Universidade de Brasília, 2026. Disponível em: [Regras do Desafio de Sumô de Robôs](https://drive.google.com/file/d/1H4QkGsBP4QyENfuXMokvxSG20EZYApXl/view?usp=sharing).

## Histórico de Versões

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 11/09/2026 | Página criada a partir da seção "Riscos" do Termo de Abertura, como artefato próprio | Arthur Carvalho Leite |
