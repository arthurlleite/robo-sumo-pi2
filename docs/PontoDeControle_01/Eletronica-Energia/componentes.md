# Componentes

**Ponto de Controle:** PC1
**Área:** Eletrônica/Energia
**Responsável:** Rodrigo Oliveira, Guilherme Quirino, Raphaela Guimarães, Pamela Pitombeira, Ana Komatsu e João Leles.

!!! note "Complemento do PC2"
    Os cálculos que justificam a escolha de cada componente, com as margens obtidas, estão na [Justificativa Técnica dos Componentes](../../PontoDeControle_02/Eletronica-Energia/justificativa-componentes.md) do PC2. As mudanças de componentes entre o PC1 e o PC2 estão nas [adequações de projeto](../../PontoDeControle_02/Eletronica-Energia/memoria-de-calculo.md#10-adequacoes-de-projeto-desde-o-pc1).

## 1. Introdução
Este artefato descreve os componentes selecionados para o robo sumô. O robo está dividido em diferentes áreas, cada área com seus componentes especificados.
## 2. Áreas do Robo
### 2.1 Circuito de Alimentação
**Componente**: Bateria LiPo 3S 2200mAh 25C.

A alimentação do sistema será feita por uma bateria LiPo 3S (11,1V nominal, 12,6V com carga plena), com capacidade de 2200mAh e taxa de descarga contínua de 25C. A tensão nominal da configuração 3S é compatível com a faixa de operação de 12V do motor 36GP-3530-1260, dispensando o uso de conversor elevador de tensão. A capacidade escolhida atende à exigência de 5 minutos contínuos de autonomia em condição de carga máxima (cenário de disputa, com os motores próximos da condição de rotor bloqueado), já incluindo margem de segurança de 30% sobre o consumo calculado. A taxa de descarga de 25C garante corrente disponível de aproximadamente 3 vezes o pico de corrente estimado para o sistema, preservando a tensão do barramento durante o empurrão.
- - -
**Componente**: Regulador Buck MP1584 (12V → 3,3V).

Para alimentação da eletrônica de controle (ESP32-S3, sensores TCRT5000 e VL53L1X), será utilizado um único módulo regulador buck MP1584, ajustado para converter a tensão de 12V do barramento principal diretamente para 3,3V, eliminando a necessidade de um estágio intermediário em 5V. Essa escolha garante que todos os componentes de lógica operem na mesma faixa de tensão nativa (3,3V), evitando problemas de compatibilidade de nível lógico entre módulos alimentados em tensões diferentes. A ESP32-S3 será alimentada diretamente pelo pino 3V3 da placa, contornando o regulador onboard da própria placa de desenvolvimento.
- - -

Para detalhes da análise e do dimensionamento da capacidade e corrente da bateria, consultar: [Dimensionamento Energético](dimensionamento-energetico.md).
### 2.2 Circuito de Proteção
**Componente**: Fusível Automotivo 32V 25A.

Os fusíveis automotivos de lâmina foram escolhidos por serem mais baratos, de fácil substituição entre rodadas e por suportarem bem a vibração dos impactos característicos da disputa.
- - -
**Componente**: Chave geral (kill switch) mecânica

A chave mecânica servirá para desligar imediatamente a alimentação do robo em caso de emergência. A chave deve atender os requisitos de tensão e corrente determinados pelo dimensionamento.
- - -

Para detalhes da análise e do dimensionamento dos componentes de proteção, consultar: [Dimensionamento Energético](dimensionamento-energetico.md).

### 2.3 Processamento
**Componente**: Módulo de desenvolvimento ESP32-S3.

O processamento do sistema vai ser feito através de uma ESP32-S3. O processador atende com sobra os requisitos de controle e processamento do sistema. A familiaridade dos desenvolvedores do firmware com o processador e a vantagem do grupo já possuir a placa foram os fatores determinantes para a escolha do componente.
### 2.4 Motores e Drivers
**Componente**: Driver Bts7960 Ibt-2.

Módulo responsável pelo controle de velocidade e direção dos motores. Possui alta margem de corrente, permitindo picos de corrente nos motores de até 43 A. Serão necessários dois módulos, um para cada motor.
- - -
**Componente**: Motor DC 36GP-3530.

Motores responsáveis pelo acionamento das rodas do robo. Os motores operam em 12V e possuem redução, proporcionando 120RPM.
- - -
Para detalhes da análise e escolha dos motores e drivers, consultar: [Motores e Drivers](motores-e-drivers.md).
### 2.5 Detecção do Inimigo
**Componente**: Sensor IR TOF Vl53l1x.

Para detecção do inimigo foi escolhido o sensor infravermelho Vl53l1x. O sensor utiliza o tempo de voo para calcular a distância do objeto a frente. Serão utilizados 3 sensores posicionados na frente do robo.
Para detalhes da análise e escolha do sensor Vl53l1x, consultar: [Sensor Inimigo](deteccao_inimigo.md).
### 2.6 Detecção de Borda
**Componente**: Sensor IR TCRT5000.

Para detecção das bordas da arena foi escolhido o sensor infravermelho TCRT5000. O sensor possui par emissor/receptor infravermelho encapsulado, e permite a leitura tanto por saída analógica quanto digital. Durante os testes do módulo na próxima estapa será decidido se a leitura será feita pela saída digital (resultado da comparação do LM393) ou anlógica (leitura da tensão do receptor). Para detalhes da análise e escolha do sensor TCRT5000, consultar: [Sensor de Borda](sensor-borda-especificacao.md).
### 2.7 Indicadores e Interação com Usuário
**Componente**: LED indicador vermelho e verde.

Para indicação do funcionamento do sistema serão utilizados dois leds de 12V. Os leds já possuem difusor e encasulamento apropriado. Por serem alimentados com 12V, serão controlados com circuito usando transistores bipolares NPN 2N2222 (correção feita no PC2: a versão anterior chamava o 2N2222 de MOSFET).
- - -
**Componente**: Botão R13-507.

Botão responsável por dar início a luta. Quando o botão é pressionado, o sistema inicia a contagem de 5 segundos para o começo do round.
- - -
## Referências

## Histórico de Versão

| Versão | Data | Descrição | Responsável |
| ------ | ---- | --------- | ----------- |
| 1.0    |   10/09/2026   |Criação do Documento|Rodrigo Henrique Klein de Borba Oliveira|
| 1.1    |   10/09/2026   |Adiciona circuito de alimentação|Rodrigo Henrique Klein de Borba Oliveira e Guilherme Almeida Quirino|
| 1.2    |   11/09/2026   |Adiciona circuito de proteção.|Pamela Pitombeira de Castro eRodrigo Henrique Klein de Borba Oliveira.|
| 1.3 | 17/10/2026 | Correção do tipo do 2N2222 (transistor bipolar NPN) e link para a justificativa técnica dos componentes do PC2 | Arthur Carvalho Leite |
