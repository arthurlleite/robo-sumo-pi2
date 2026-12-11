## Análise de Sensoriamento do Inimigo

*Ponto de Controle: P1*
*Área: Eletrônica*
*Responsável: João Artur Leles Ferreira Pinheiro*

!!! note "Complemento do PC2"
    Os cálculos que justificam a escolha de cada componente, com as margens obtidas, estão na [Justificativa Técnica dos Componentes](../../PontoDeControle_02/Eletronica-Energia/justificativa-componentes.md) do PC2. As mudanças de componentes entre o PC1 e o PC2 estão nas [adequações de projeto](../../PontoDeControle_02/Eletronica-Energia/memoria-de-calculo.md#10-adequacoes-de-projeto-desde-o-pc1).

### 1. Escolha do Sensor
Para o sensoriamento frontal, optou-se pela utilização de **3 Sensores a Laser ToF (Time-of-Flight) VL53L1X**.

**Justificativa:** 
Sensores digitais comuns falham com oponentes de carcaça fosca ou preta (que absorvem a luz). O VL53L1X, por usar a tecnologia de "Tempo de Voo" de um laser, calcula a distância real em milímetros independentemente da cor ou refletividade do alvo. Ele utiliza comunicação I2C, o que permite obter leituras à distância (e não apenas um sinal binário), facilitando o controle proporcional de velocidade e ataque.

### 2. Funcionamento Geral do Sensor
O sensor baseia-se na emissão de fótons e medição de tempo:
1. Um minúsculo laser invisível (VCSEL) emite pulsos de luz infravermelha.
2. Essa luz viaja pelo ar, reflete no robô adversário e retorna ao receptor (SPAD) do sensor.
3. O chip calcula o tempo exato que o fóton levou para ir e voltar (Time of Flight). Conhecendo a velocidade da luz, ele determina a distância exata do inimigo em milímetros (com alcance de até 4 metros).

### 3. Pinos Necessários para Conexão
Como o VL53L1X utiliza o protocolo de comunicação I2C, a pinagem é diferente de um sensor digital comum. Utilizaremos 5 pinos:
*   **VIN / VCC:** Alimentação de energia (compatível com os 3.3V do ESP32).
*   **GND:** Aterramento.
*   **SDA:** Linha de Dados do I2C.
*   **SCL:** Linha de Clock (Relógio) do I2C.
*   **XSHUT:** Pino de Shutdown (Desligamento). Essencial para alterar os endereços I2C via software na inicialização.
*   **INT:** Pino de Interrupção, configurado para disparar quando uma distância limite é atingida.

### 4. Definição do Campo de Visão Frontal (3 Sensores)
O VL53L1X permite programação do *Field of View* (FoV). Configurando o cone de abertura para os **25°** definidos na estratégia geométrica, criaremos uma "parede" de detecção contínua.

A organização será a seguinte:
*   **Sensor Central (SC):** Posicionado a 0° (apontando reto). Cobrirá a área de -12,5° a +12,5° à frente do robô.
*   **Sensor Esquerdo (SE):** Rotacionado fisicamente a -25° para a esquerda. Cobrirá a área de -12,5° a -37,5°, cruzando com a visão do SC.
*   **Sensor Direito (SD):** Rotacionado fisicamente a +25° para a direita. Cobrirá a área de +12,5° a +37,5°.

**Resultado:** Essa topologia garante um **campo de visão frontal contínuo de 75° (-37,5° a +37,5°)**. O diferencial do ToF é que, além de saber o lado que o inimigo está, o robô saberá exatamente a quantos milímetros ele está, permitindo acelerar gradativamente.

### 5. Diagrama Básico de Conexão com ESP32

Para conectar os 3 sensores simultaneamente, **todos compartilharão os mesmos pinos SDA e SCL**. No entanto, **cada pino XSHUT e INT deve ir para uma porta digital separada** no ESP32.

| Módulo VL53L1X | Pino no ESP32 | Descrição da Conexão |
| :--- | :--- | :--- |
| **VCC** (Todos) | **3V3** | Alimentação comum |
| **GND** (Todos) | **GND** | Aterramento comum |
| **SDA** (Todos) | **GPIO 21** | Linha de Dados I2C (Padrão ESP32) |
| **SCL** (Todos) | **GPIO 22** | Linha de Clock I2C (Padrão ESP32) |
| **XSHUT** (Esquerdo) | **GPIO 32** | Controle de Boot do Sensor Esquerdo |
| **XSHUT** (Central) | **GPIO 33** | Controle de Boot do Sensor Central |
| **XSHUT** (Direito) | **GPIO 25** | Controle de Boot do Sensor Direito |
| **INT** (Esquerdo) | **GPIO 19** | Interrupção de hardware (Gatilho de distância SE) |
| **INT** (Central) | **GPIO 18** | Interrupção de hardware (Gatilho de distância SC) |
| **INT** (Direito) | **GPIO 5** | Interrupção de hardware (Gatilho de distância SD) |

*(Obs: Os pinos GPIO 19, 18 e 5 foram escolhidos como exemplo por suportarem interrupções sem interferir no boot do ESP32).*

### Tabela de Função dos Pinos do Sensor

| **Pino** | **Nome** | **Tipo** | **Função no Robô** |
|---|---|---|---|
| **VIN / VCC** | Alimentação (Power) | Energia | Recebe a tensão positiva para ligar o circuito (3.3V). |
| **GND** | Aterramento (Ground) | Terra | Referência de 0V para fechar o circuito. Conectado ao GND do ESP32. |
| **SDA** | I2C Data | Dados | Trafega os pacotes de dados contendo a distância do inimigo em milímetros. |
| **SCL** | I2C Clock | Sincronismo | Sincroniza a velocidade da comunicação de dados entre os sensores e o ESP32. |
| **XSHUT** | Shutdown | Controle Digital | Em estado `LOW` (0), desliga o sensor. Em `HIGH` (1), liga o sensor. Usado para inicialização seletiva e troca de endereços I2C. |
| **INT** | Interrupt | Saída Digital / Evento | Pode ser configurado via software para ativar uma interrupção no ESP32 assim que o sensor detectar um inimigo na distância configurada. Evita que o microcontrolador gaste processamento lendo o I2C constantemente. |

## Histórico de Versão

| Versão | Data | Descrição | Responsável |
| ------ | ---- | --------- | ----------- |
| 1.0    | 10/09/2026     |Criação do Documento| João Artur Leles Ferreira Pinheiro |
| 1.1 | 17/10/2026 | Link para os cálculos de campo de visão, alcance e taxa de leitura do VL53L1X no PC2 | Arthur Carvalho Leite |
