# Requisitos Funcionais — Eletrônica

**Ponto de Controle:** PC1
**Área:** Eletrônica/Energia
**Responsável:** Raphaela Guimarães.

---

## 1. Objetivo e escopo

Consolidar os requisitos funcionais do subsistema de eletrônica.

**Dentro do escopo:** alimentação e gerenciamento de energia, proteção e seccionamento elétrico, processamento embarcado, condicionamento e aquisição de sinais de sensores, acionamento de potência dos atuadores, interface de ativação e sinalização visual de estado, construção elétrica e testabilidade.

**Fora do escopo:** projeto mecânico do chassi e da transmissão, dimensionamento dos motores quanto a torque e redução, algoritmo de estratégia de combate e a especificação detalhada do sensor de borda, tratada em documento próprio.

---

## 2. Convenções

**Código**

Cada requisito é identificado por um código único no formato **RFE-XX** (Requisito Funcional de Eletrônica), numerado sequencialmente ao longo de todo o documento, na ordem em que aparece.

**Prioridade**

| Símbolo | Significado |
|---|---|
| O | Obrigatório. Não atendê-lo desclassifica o robô ou inviabiliza a operação |
| D | Desejável |
| F | Futuro ou opcional |

**Verificação**

| Símbolo | Método |
|---|---|
| I | Inspeção |
| A | Análise ou cálculo |
| T | Ensaio |
| D | Demonstração |

---

## 3. Requisitos

### 3.1 Alimentação e gerenciamento de energia

| Código | Requisito | Prioridade | Verificação |
|---|---|---|---|
| RFE-01 | O sistema deve ser alimentado exclusivamente por fonte de energia embarcada, sem qualquer conexão elétrica externa após o início da partida. | O | I |
| RFE-02 | O sistema de alimentação deve sustentar no mínimo 5 minutos de operação contínua com todos os atuadores em máxima carga de trabalho. | O | T |
| RFE-03 | A arquitetura de alimentação deve prover um barramento de potência para os atuadores e um barramento de lógica de 3,3 V para o microcontrolador e os sensores, com desacoplamento entre eles, de modo que a partida dos motores não provoque reinicialização do microcontrolador. | O | T |
| RFE-04 | O regulador do barramento de 3,3 V deve suportar o pico de consumo do microcontrolador e dos sensores com margem mínima de 50 %, inclusive durante afundamentos de tensão do barramento de potência. | O | A / T |
| RFE-05 | A bateria deve ser alojada em compartimento com isolamento térmico e fixação mecânica que impeça seu deslocamento sob impacto. | O | I |
| RFE-06 | O sistema deve permitir a recarga ou a substituição da bateria entre rounds, sem desmontagem estrutural do robô. | D | D |

### 3.2 Proteção e seccionamento elétrico

| Código | Requisito | Prioridade | Verificação |
|---|---|---|---|
| RFE-07 | O sistema deve possuir chave geral mecânica de fácil acesso externo, capaz de interromper a alimentação do circuito de potência por meio de um único acionamento manual. | O | D |
| RFE-08 | O acionamento da chave geral deve cessar todo o movimento do robô, independentemente do estado do firmware. | O | D |
| RFE-09 | O sistema deve possuir proteção contra sobrecorrente por fusível, dimensionado acima da corrente máxima de operação prevista e abaixo da capacidade de curto-circuito da bateria. | O | A / I |
| RFE-10 | A entrada de alimentação deve ser protegida contra inversão de polaridade. | D | I |
| RFE-11 | Os transientes gerados pelos motores devem ser suprimidos junto à sua origem, de modo a não perturbar o barramento de lógica nem os canais de sensor. | O | T |
| RFE-12 | Após acionamento da chave geral, reinicialização ou queda de energia, o robô deve permanecer imóvel e só poderá voltar a se mover mediante novo comando manual de ativação. | O | D |

### 3.3 Sensoriamento e aquisição

| Código | Requisito | Prioridade | Verificação |
|---|---|---|---|
| RFE-13 | O sistema deve detectar a faixa branca perimetral da arena em todas as direções principais de deslocamento, incluindo avanço e ré. | O | T |
| RFE-14 | O sistema deve identificar qual região do chassi detectou a borda, de modo a permitir manobra evasiva direcionada. | O | T |
| RFE-15 | O limiar de detecção de borda deve ser ajustável no local da competição, sem recompilação ou regravação de firmware. | O | D |
| RFE-16 | Os canais de sensor devem manter integridade de sinal com os motores operando em máxima carga, sem transições espúrias. | O | T |
| RFE-17 | O sistema deve realizar autoteste dos sensores na inicialização, verificando resposta e coerência antes de habilitar o estado armado. | D | T |
| RFE-18 | O sistema pode detectar a presença e a direção do robô adversário, para orientar a estratégia de ataque. | F | T |

### 3.4 Acionamento de potência

| Código | Requisito | Prioridade | Verificação |
|---|---|---|---|
| RFE-19 | O sistema deve acionar de forma independente cada motor de tração, com controle de sentido e de velocidade por modulação por largura de pulso. | O | T |
| RFE-20 | O estágio de potência deve suportar a corrente de rotor bloqueado de cada motor com margem mínima de 30 %. | O | A / T |
| RFE-21 | O sistema deve permitir frenagem ativa e inversão de sentido, comandadas por firmware. | O | T |

### 3.5 Ativação e sinalização de estado

| Código | Requisito | Prioridade | Verificação |
|---|---|---|---|
| RFE-22 | O sistema deve possuir um único botão de ativação manual, acessível externamente e protegido contra acionamento acidental durante o combate. | O | I / D |
| RFE-23 | O sinal do botão de ativação deve ser tratado contra repique, por hardware, por firmware ou por ambos. | O | T |
| RFE-24 | Após a ativação manual, o robô deve permanecer absolutamente imóvel por 5 s, com erro máximo de ± 0,2 s, medido entre o acionamento do botão e o primeiro comando não nulo aos motores. | O | T |
| RFE-25 | O sistema deve manter um LED vermelho aceso durante toda a janela de espera de 5 s. | O | D |
| RFE-26 | O sistema deve manter um LED verde aceso a partir do início do combate. | O | D |

### 3.6 Construção elétrica

| Código | Requisito | Prioridade | Verificação |
|---|---|---|---|
| RFE-27 | Não é permitido o uso de matriz de contato, conexões temporárias ou fiação solta sem fixação. Todas as conexões devem ser soldadas, conectorizadas ou integradas em placa de circuito impresso ou em placa de desenvolvimento devidamente fixada. | O | I |
| RFE-28 | Os condutores devem ser dimensionados por corrente e por queda de tensão admissível, com a seção adotada registrada no diagrama unifilar do projeto. | O | A / I |
| RFE-29 | O cabeamento de potência deve ser roteado fisicamente separado do cabeamento de sinal. | O | I |
| RFE-30 | Todas as placas, cabos e módulos devem estar fixados ao chassi de modo a resistir aos impactos do combate sem desprendimento. | O | T |
| RFE-31 | Os conectores devem ser polarizados ou chaveados mecanicamente, impossibilitando montagem invertida ou em posição incorreta. | D | I |
| RFE-32 | Todo o conjunto eletrônico deve caber no envelope de partida de 200 mm × 200 mm e respeitar o orçamento de massa alocado ao subsistema. | O | I |

### 3.7 Diagnóstico e testabilidade

| Código | Requisito | Prioridade | Verificação |
|---|---|---|---|
| RFE-33 | O sistema deve dispor de pontos de teste acessíveis para medição das tensões dos barramentos com o robô montado. | D | I |
| RFE-34 | O sistema deve possuir modo de bancada que exercite individualmente sensores, LEDs e motores, sem exigir a sequência completa de partida de combate. | D | D |
| RFE-35 | O sistema pode registrar telemetria por porta serial para fins de ensaio, desde que a conexão esteja fisicamente removida durante a partida. | D | I |
| RFE-36 | O subsistema deve ser demonstrável de forma isolada, mediante rotina de testes que comprove a correspondência entre sinais de entrada e sinais de saída, ainda que os demais subsistemas não estejam integrados. | O | D |

---



## Histórico de Versão
| Versão | Data       | Descrição                | Responsável           |
| ------ | ---------- | ------------------------ | --------------------- |
| 1.0    | 10/09/2026 |       Criação do template da página de Requisitos  | Paulo Henrique Rossi de Borba |
| 1.1    | 10/09/2026 |       Definição dos Requisitos  | Raphaela Guimarães de Araújo dos Santos |
| 1.2    | 11/09/2026 |       Coluna com código nas tabelas de requisitos  | Rodrigo Henrique Klein de Borba Oliveira |