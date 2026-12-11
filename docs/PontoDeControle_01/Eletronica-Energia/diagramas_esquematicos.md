## Diagramas e Esquemáticos

**Ponto de Controle**: PC1
**Área**: Eletrônica\Energia
**Responsável**: Rodrigo Henrique Klein de Borba Oliveira e Guilherme Almeida Quirino

## 1. Introdução
Esse artefato apresenta os diagramas e esquemáticos do planejamento eletrônico e energético do projeto.


### 2. Diagrama Barramento de Alimentação
Através do diagrama de barramento de alimentação é possível consultar a tensão de alimentação de cada um dos componentes do sistema. Os barramentos estão descritos com mais detalhes em: [Dimensionamento Energético](dimensionamento-energetico.md).

![Diagrama de barramento de alimentação: bateria LiPo 11,1–12,6 V alimentando diretamente o barramento de 12 V dos motores e, via regulador MP1584, o barramento de 3,3 V da eletrônica de controle (ESP32-S3, sensores e drivers)](assets/BarramentoEnergetico.svg)

[Abrir diagrama em tamanho original](assets/BarramentoEnergetico.svg) · [Ver pasta de assets no GitLab](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/projeto-grupo-03/-/tree/main/docs/PontoDeControle_01/Eletronica-Energia/assets)

---
### 3. Diagrama de Protocolos de Comunicação
O diagrama de Protocolos de Comunicação descreve a comunicação de cada um dos componentes com o processador (ESP32-S3). Algumas ligações são colocadas como opcionais e serão definidas nos testes da etapa 3 de acordo com as estratégias de combate definidas pela equipe. O diagrama foi feito a partir das definições conceituais do sistema e das pesquisas individuais de cada um dos componentes contidas nos seguintes documentos: [Detecção do Inimigo](deteccao_inimigo.md), [Motores e Drivers](motores-e-drivers.md) e [Sensor de  Borda](sensor-borda-especificacao.md).

![Diagrama de protocolos de comunicação entre o ESP32-S3 e os demais componentes: sensores de borda (TCRT5000), sensores de detecção do inimigo (VL53L1X), drivers de motor (BTS7960) e indicadores (LEDs de estado e botão de partida)](assets/DiagramaProtocolosComunicacao.svg)

[Abrir diagrama em tamanho original](assets/DiagramaProtocolosComunicacao.svg) · [Ver pasta de assets no GitLab](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/projeto-grupo-03/-/tree/main/docs/PontoDeControle_01/Eletronica-Energia/assets)

---

### 4. Esquemático Geral
O esquemático geral do sistema descreve todas as conexões dos componentes utilizados. Descreve também o circuito de proteção e alimentação do robo. O esquemático foi feito a partir das definições conceituais do sistema e das pesquisas individuais de cada um dos componentes. Para descrição detalhada de cada um dos componentes, consultar: [Componentes](componentes.md).

![Esquemático geral do sistema, organizado em seis blocos: Alimentação e Proteção, Detecção de Borda, Detecção do Inimigo, Indicadores e Interação com Usuário, Processamento (ESP32-S3-N16R8) e Motores e Drivers](assets/SCH_PI2.svg)

[Abrir esquemático em tamanho original](assets/SCH_PI2.svg) · [Ver pasta de assets no GitLab](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/projeto-grupo-03/-/tree/main/docs/PontoDeControle_01/Eletronica-Energia/assets)

O esquemático também foi exportado em PDF diretamente do EasyEDA (V1.3), conforme o procedimento sugerido no plano de ensino para documentação feita em softwares de projeto específicos: [Esquematico_PI2.pdf](assets/Esquematico_PI2.pdf).

---

## Histórico de Versão
| Versão | Data       | Descrição                | Responsável           |
| ------ | ---------- | ------------------------ | --------------------- |
| 1.0    | 10/09/2026 | Início da página do Esquemático e dos Diagramas (Template) | Paulo Henrique Rossi de Borba |
| 1.1    | 10/09/2026 | Upload da versão inicial do Esquemático Geral | Rodrigo Henrique Klein de Borba Oliveira |
| 1.2    | 11/09/2026 | Circuito de Alimentação e Proteção no esquemático Geral | Guilherme Almeida Quirino |
| 1.3    | 11/09/2026 | Atualização do Esquemático Geral e texto explicativo | Rodrigo Henrique Klein de Borba Oliveira |
| 1.4    | 11/09/2026 | Upload Diagrama Barramento de Alimentação e Diagrama de Protocolos de Comunicação | Rodrigo Henrique Klein de Borba Oliveira |
| 1.5    | 11/09/2026 | Adição dos links "Abrir em tamanho original" para os três diagramas, para leitura mais confortável no GitLab Pages | Arthur Carvalho Leite |
| 1.6    | 11/09/2026 | Adição do link para a pasta de assets no GitLab; anexação do esquemático geral exportado em PDF do EasyEDA (Esquematico_PI2.pdf, V1.3) | Arthur Carvalho Leite |
| 1.7    | 11/09/2026 | Substituição do texto alternativo genérico ("inserir diagrama"/"inserir esquemático") por descrições reais das três imagens, para acessibilidade | Arthur Carvalho Leite |