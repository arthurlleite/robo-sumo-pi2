# Esquemático Final

**Ponto de Controle**: PC2  
**Área**: Eletrônica/Energia  
**Responsável**: Rodrigo Henrique Klein de Borba Oliveira e Paulo Henrique Rossi de Borba

Esta página apresenta o esquemático final integrado e um registro fotográfico da placa do circuito final.

## 1. Esquemático final integrado

![Figura 1 – Esquemático final integrado do robô](assets/diagrama_final.png)

## 2. Planejamento do circuito final
A partir do esquemático foi possível realizar o planejamento do layout físico do circuito final. Para isso, foram tirados prints do modelo 3D das placas perfuradas e desenhado as trilhas em um aplicativo de desenho. A Figura 2 a seguir mostra o planejamento do circuito.

![Figura 2 – Planejamento do circuito final](assets/planejamento_circuitoFinal.svg)

## 3. Vista da placa do circuito final

A fotografia mostra as faces das placas e suas interligações físicas.
![Figura 3 – Face frontal da placa do circuito final](assets/circuitoFinal_frente.jpg)
![Figura 4 – Face traseira da placa do circuito final](assets/circuitoFinal_verso.jpg)


Para as fotografias da montagem dos protótipos, consulte [Protótipos e Esquemático](diagrama-prototipo.md).

## 4. Conectores
O circuito final utiliza diversos conectores para os diferentes componentes. Para ESP32 e drivers foram utilizados conectores fêmea de barramento. Para leds, alimentação principal da lógica e botão conectores molex de 2 pinos. Para sensores TOF e borda, conectores jst de 6 e 4 pinos respectivamente. Para conexão da bateria e chave geral, conectores XT60.

## 5. Alimentação e Proteção

O circuito recebe energia da bateria LiPo. Conforme o esquemático, a entrada passa primeiro pelo fusível de 20 A e depois pela chave geral. O conversor U39 (LM2596) fornece +5 V, e o regulador U38 (AMS1117) converte essa tensão para +3,3 V. O GND é compartilhado pelos circuitos. Foram utilizados dois reguladores, um do tipo buck e outro linear, para melhor regular a tensão de 12V da bateria. O buck possui maior eficiência, e por isso foi utilizado para reduzir a maior parte da tensão. Porém, o buck produz ruído na comutação, por isso, foi colocado um regulador linear para reduzir de 5V para 3.3V, filtrando assim o ruído proveniente da comutação.

![Figura 5 – Esquemático de Alimentação e Proteção](assets/diagramaAleProt.png)

![Figura 6 – Montagem do módulo de alimentação com marcações](assets/prototipo-alimentacao-numerado.png)

### Legenda Alimentação e Proteção
| Número | Elemento visível | Correspondência no esquemático |
| --- | --- | --- |
| 1 | Módulo conversor DC-DC | U39 — LM2596 |
| 2 | Conector amarelo da bateria (XT60) | U35 — entrada da bateria LiPo |
| 3 | Fio vermelho/alaranjado | Condutor positivo da alimentação que leva aos driver dos motores e ao regulador buck. |
| 4 | Fio preto | Retorno negativo da bateria e referência comum GND em estrela (cada aterramento de potência e de lógica se ligam diretamente a bateria, sem compartilhar condutores.) |

### 5.1. Ligações da alimentação

| Componente ou conexão | Ligação | Função |
| --- | --- | --- |
| Bateria LiPo (U35) | Terminal positivo → fusível Fuse2 (20 A) | Alimentação de entrada |
| Fusível Fuse2 (20 A) | Saída → chave SWITCH2 | Proteção contra sobrecorrente |
| Chave SWITCH2 | Saída → barramento de +12 V | Interrupção geral da alimentação |
| Conversor U39 (LM2596) | Entrada: +12 V; saída: +5 V | Conversão para alimentação intermediária |
| Regulador U38 (AMS1117) | Entrada: +5 V; saída: +3,3 V | Alimentação dos circuitos de lógica |
| GND | Bateria, regulador, drivers e componentes eletrônicos | Referência comum do circuito |

### 5.2. Condutores
Os condutores foram escolhidos baseado na corrente esperada de cada barramento. Até a chave geral são utilizados fios 12 AWG para suportarem os 25A. Para os drivers e motores foram utilizados cabos 16 AWG para suportarem 8.5A. A alimentação da placa utiliza fios 18 AWG. As ligações de lógica utilizam condutores 26 AWG.

## 6. Motores e Drivers

O acionamento dos motores utiliza dois drivers BTS7960, um para cada lado do robô. Os sinais PWM controlam o acionamento dos motores, enquanto os sinais de habilitação permitem ativar os drivers.No circuito final, a lógica dos driver é conectada diretamente as placas do circuito final através de conectores de barramento.

![Figura 7 – Esquemático de Motores e Drivers](assets/diagramaMotor.png)

![Figura 8 – Integração dos motores, drivers e alimentação no robô](assets/integracao-robo-numerado.png)

### Legenda Motores e Drivers
| Número | Elemento visível | Correspondência no esquemático |
| --- | --- | --- |
| 1 | Módulo conversor DC-DC | U39 — LM2596 |
| 2 | Conector amarelo da bateria (XT60) | U35 — entrada da bateria LiPo |
| 3 | Conjunto de motores | U27 e U28 |
| 4 | Driver BTS7960 visível; o segundo está ao lado | U37 e U36 |

Os números 3 e 4 identificam os respectivos conjuntos; o esquemático distingue os lados direito e esquerdo por seus identificadores e sinais.

### 6.1. Ligações dos drivers BTS7960

| Lado | Driver | Sinais PWM | Habilitação | Motor |
| --- | --- | --- | --- | --- |
| Direito | BTS7960 do lado direito | `PWM_R_D` e `PWM_L_D` | `EN_D` | Motor direito |
| Esquerdo | BTS7960 do lado esquerdo | `PWM_R_E` e `PWM_L_E` | `EN_E` | Motor esquerdo |

### 6.2. Ligações de potência

| Conexão do driver | Ligação |
| --- | --- |
| `B+` | Barramento de +12 V, após a chave geral e o fusível |
| `B-` | GND comum |
| `M+` e `M-` | Terminais do motor correspondente |
| `VCC` | +3,3 V, conforme indicado no esquemático |
| `GND` | GND comum do sistema |

## Histórico de Versões

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 16/10/2026 | Criação da página | Paulo Henrique Rossi de Borba, Rodrigo Henrique Klein de Borba Oliveira |
| 1.1 | 17/10/2026 | Adicionando novas informações | Paulo Henrique Rossi de Borba, Rodrigo Henrique Klein de Borba Oliveira |
| 1.2 | 17/10/2026 | Especificando montagem. | Paulo Henrique Rossi de Borba, Rodrigo Henrique Klein de Borba Oliveira |