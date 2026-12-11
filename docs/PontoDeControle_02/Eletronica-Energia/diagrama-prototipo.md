# Protótipos e Esquemático

**Ponto de Controle**: PC2
**Área**: Eletrônica\Energia
**Responsável**: Rodrigo Henrique Klein de Borba Oliveira e Paulo Henrique Rossi de Borba

## 1. Introdução

Esta página registra os protótipos de bancada e as ligações eletrônicas representadas no esquemático do projeto. No protótipo, U10 e U11 são duas placas ESP32 DevKitC independentes, cada uma equipada com seu próprio módulo ESP32-WROOM-32D. A U10 é dedicada aos sensores de borda, aos LEDs e ao botão; a U11, aos três sensores TOF. Essa configuração refere-se somente ao protótipo e não define, por si só, a arquitetura da versão final. Ambas as placas do protótipo usam o ESP32 convencional, não o ESP32-S3.

## 2. Esquemático do Protótipo

O esquemático a seguir apresenta as conexões dos sensores de borda, dos LEDs indicadores, do botão de partida, dos sensores TOF e das duas placas ESP32.

![Figura 1 – Esquemático](assets/diagrama_prototipos.png)

[Esquematico_PI2.pdf](assets/diagrama_prototipos.pdf).

## 3. Protótipo U10 — Sensores de borda, LEDs e botão

A U10 recebe os sinais analógicos e digitais dos quatro sensores de borda. Também controla os LEDs verde e vermelho por transistores e recebe o sinal do botão `PBT`.

![Figura 2 – Diagrama U10](assets/diagramau10.png)

![Figura 3 – Protótipo U10](assets/placaU10.png)

### Legenda do Protótipo U10
| Número | Definição |
| --- | --- |
| 1  | ESP32    |                                 
| 2  | Sensor de Borda - Canto Superior Esquerdo |
| 3  | Sensor de Borda - Canto Superior Direito  |
| 4  | Sensor de Borda - Canto Inferior Esquerdo |
| 5  | Sensor de Borda - Canto Inferior Direito  |
| 6  | Botão                                     |
| 7  | Protoboard                                |
| 8  | LEDs                                      |
| 9  | Resistores                                |
| 10 | Transistores                              |

### 3.1. Mapeamento dos pinos da U10

| Número do Pino | GPIO | Conexão | Descrição |
| -------- | -------- | -------- | -------- |
| 1  | EN          | -         | - |
| 2  | VP / GPIO36 | -         | - |
| 3  | VN / GPIO39 | -         | - |
| 4  | GPIO34      | FR_LINE_A | Saída analógica do sensor de linha dianteiro direito  |
| 5  | GPIO35      | FL_LINE_A | Saída analógica do sensor de linha dianteiro esquerdo |
| 6  | GPIO32      | FL_LINE_D | Saída digital do sensor de linha dianteiro esquerdo   |
| 7  | GPIO33      | GLED      | Sinal de controle do LED verde                        |
| 8  | GPIO25      | RLED      | Sinal de controle do LED vermelho                     |
| 9  | GPIO26      | BL_LINE_D | Saída digital do sensor de linha traseiro esquerdo    |
| 10 | GPIO27      | BR_LINE_A | Saída analógica do sensor de linha traseiro direito   |
| 11 | GPIO14      | BL_LINE_A | Saída analógica do sensor de linha traseiro esquerdo  |
| 12 | GPIO12      | -         | - |
| 13 | GPIO13      | -         | - |
| 14 | GND         | -         | - |
| 15 | 5V          | -         | - |
| 16 | GPIO23      | FR_LINE_D | Saída digital do sensor de linha dianteiro direito    |
| 17 | GPIO22      | -         | - |
| 18 | TX/ GPIO01  | -         | - |
| 19 | RX/ GPIO03  | -         | - |
| 20 | GPIO21      | -         | - |
| 21 | GPIO19      | -         | - |
| 22 | GPIO18      | PBT       | Sinal do botão de pressão                             |
| 23 | GPIO05      | -         | - |
| 24 | GPIO17      | -         | - |
| 25 | GPIO16      | -         | - |
| 26 | GPIO04      | BR_LINE_D | Saída digital do sensor de linha traseiro direito     |
| 27 | GPIO02      | -         | - |
| 28 | GPIO15      | -         | - |
| 29 | GND         | -         | - |
| 30 | 3V3         | -         | - |

Observação: A alimentação é fornecida diretamente à placa ESP32.

### 3.2. Sensores de borda

| Componente | Pino 1 — A0 | Pino 2 — D0 | Pino 3 — GND | Pino 4 — VCC |
| -------- | -------- | -------- | -------- | -------- |
| U4 | FL_LINE_A | FL_LINE_D | GND | +3,3 V |
| U5 | FR_LINE_A | FR_LINE_D | GND | +3,3 V |
| U6 | BL_LINE_A | BL_LINE_D | GND | +3,3 V |
| U9 | BR_LINE_A | BR_LINE_D | GND | +3,3 V |

### 3.3. LEDs, botão e transistores

| Componente | Pino ou conexão | Ligação |
|---|---|---|
| Botão             | Pino 1  | +3,3 V |
| Botão             | Pino 2  | PBT → U10, GPIO18 |
| LED verde LED4    | Anodo   | +5 V através de R12 (220 Ω) |
| LED verde LED4    | Catodo  | Coletor de Q3 |
| Q3 — 2N2222A      | Base    | GLED através de R8 (1 kΩ); R7 (10 kΩ) liga a base ao GND |
| Q3 — 2N2222A      | Emissor | GND |
| LED vermelho LED3 | Anodo   | +5 V através de R11 (330 Ω) |
| LED vermelho LED3 | Catodo  | Coletor de Q4 |
| Q4 — 2N2222A      | Base    | RLED através de R10 (1 kΩ); R9 (10 kΩ) liga a base ao GND |
| Q4 — 2N2222A      | Emissor | GND |

## 4. Protótipo U11 — Sensores TOF

A U11 compartilha as linhas I²C `SDA` e `SCL` entre três sensores TOF. Cada sensor possui sinais individuais de interrupção (`INT`) e desligamento (`SHUT`).

![Figura 4 – Protótipo U11](assets/diagramau11.png)

![Figura 5 – Protótipo U11](assets/placau11.png)

### Legenda do Protótipo U11
| Número | Definição |
| --- | --- |
| 1  | ESP32               |
| 2  | Módulo TOF Direito  |
| 3  | Módulo TOF Central  |
| 4  | Módulo TOF Esquerdo |
| 5  | Protoboard          |

### 4.1. Mapeamento dos pinos da U11

| Número do Pino | GPIO | Conexão | Descrição |
| -------- | -------- | -------- | -------- | 
| 1  | EN          | -         | - |
| 2  | VP / GPIO36 | -         | - |
| 3  | VN / GPIO39 | -         | - |
| 4  | GPIO34      | -         | - |
| 5  | GPIO35      | -         | - |
| 6  | GPIO32      | R_TOF_INT | Interrupção do sensor TOF direito               |
| 7  | GPIO33      | R_TOF_SHUT| Controle de desligamento do sensor TOF direito  |
| 8  | GPIO25      | M_TOF_INT | Interrupção do sensor TOF central               |
| 9  | GPIO26      | M_TOF_SHUT| Controle de desligamento do sensor TOF central  |
| 10 | GPIO27      | -         | - |
| 11 | GPIO14      | L_TOF_INT | Interrupção do sensor TOF esquerdo              |
| 12 | GPIO12      | -         | - |
| 13 | GPIO13      | L_TOF_SHUT| Controle de desligamento do sensor TOF esquerdo |
| 14 | GND         | -         | - |
| 15 | 5V          | -         | - |
| 16 | GPIO23      | -         | - |
| 17 | GPIO22      | SCL       | Linha de clock do barramento I²C                |
| 18 | TX/ GPIO01  | -         | - |
| 19 | RX/ GPIO03  | -         | - |
| 20 | GPIO21      | SDA       | Linha de dados do barramento I²C                |
| 21 | GPIO19      | -         | - |
| 22 | GPIO18      | -         | - |
| 23 | GPIO05      | -         | - |
| 24 | GPIO17      | -         | - |
| 25 | GPIO16      | -         | - |
| 26 | GPIO04      | -         | - |
| 27 | GPIO02      | -         | - |
| 28 | GPIO15      | -         | - |
| 29 | GND         | -         | - |
| 30 | 3V3         | -         | - |

Observação: A alimentação é fornecida diretamente à placa ESP32.

### 4.2. Ligações dos módulos TOF400C

| Componente | VIN (1) | GND (2) | SDA (3) | SCL (4) | INT (5) | SHUT (6) |
|---|---|---|---|---|---|---|
| U21 — esquerdo | +3,3 V | GND | SDA | SCL | L_TOF_INT | L_TOF_SHUT |
| U22 — central  | +3,3 V | GND | SDA | SCL | M_TOF_INT | M_TOF_SHUT |
| U23 — direito  | +3,3 V | GND | SDA | SCL | R_TOF_INT | R_TOF_SHUT |

## Histórico de Versões

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 07/10/2026 | Criação da página | Paulo Henrique Rossi de Borba, Rodrigo Henrique Klein de Borba Oliveira |
| 1.1 | 16/10/2026 | Adicionando informações| Paulo Henrique Rossi de Borba, Rodrigo Henrique Klein de Borba Oliveira |
| 1.2 | 17/10/2026 | Adicionando informações| Paulo Henrique Rossi de Borba, Rodrigo Henrique Klein de Borba Oliveira |
