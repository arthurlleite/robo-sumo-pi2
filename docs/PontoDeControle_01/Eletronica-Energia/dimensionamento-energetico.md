# Dimensionamento do Sistema de Alimentação

**Ponto de Controle:** PC1
**Área:** Energia
**Responsável:** Coordenação de Energia (Pamela Pitombeira de Castro, Guilherme Almeida Quirino)

Esta página é a transcrição integral do relatório técnico da equipe de Energia. O PDF original está disponível em dois locais: [no Google Drive](https://drive.google.com/file/d/1iwl10hKXbXAIozAZuR1jQHbN7qJrLszz/view?usp=drive_link) e, versionado junto com o restante do projeto, no próprio repositório do GitLab, em [`docs/PontoDeControle_01/Eletronica-Energia/assets/Dimensionamento_Energetico_v4.pdf`](assets/Dimensionamento_Energetico_v4.pdf).


## 1. Introdução

O dimensionamento da bateria de um robô de sumô deve considerar o cenário de maior exigência elétrica do sistema, que corresponde ao momento de disputa, quando os motores de tração operam próximos da condição de rotor bloqueado ao empurrar o oponente. A especificação do projeto exige autonomia mínima de 5 minutos contínuos nessa condição de carga máxima, valor adotado como referência para todo o dimensionamento a seguir.

O dimensionamento de fontes de energia para robôs de pequeno porte já foi tratado tanto na literatura nacional quanto na internacional. No âmbito nacional, Gallina (2019) descreve o desenvolvimento de um robô de mini sumô autônomo, discutindo a seleção de atuadores e da fonte de energia frente às restrições de peso da categoria. No âmbito internacional, Tirian et al. (2015) apresentam o projeto e a construção de um robô de mini sumô autônomo, tratando de forma semelhante o compromisso entre torque disponível, consumo elétrico e autonomia. Esses trabalhos confirmam que o par motor-bateria de um robô de sumô deve ser dimensionado para a condição de esforço máximo, e não para a operação em regime livre, o que orienta a abordagem adotada neste texto.

## 2. Metodologia

O dimensionamento foi realizado por meio de levantamento sistemático do consumo de cada subsistema do robô (tração, sensoriamento, processamento e drivers), seguido do cálculo da corrente total em condição de carga máxima e da capacidade mínima de bateria necessária para sustentar essa corrente pelo tempo mínimo de disputa especificado. Sempre que o fabricante disponibiliza o dado diretamente, como agora ocorre para a corrente de rotor bloqueado do motor 36GP-3530-1260, esse valor de catálogo é adotado como referência primária; nos demais casos, mantêm-se estimativas conservadoras amparadas em datasheet ou em literatura técnica. Margens de segurança são aplicadas tanto na corrente de projeto quanto na capacidade final da bateria, de forma a absorver perdas em conectores, fiação e drivers, além de variações de peça a peça inerentes à fabricação dos motores.

## 3. Desenvolvimento

### 3.1 Levantamento de consumo por subsistema

A arquitetura considerada é composta por dois motores de tração (configuração diferencial), quatro sensores de borda (TCRT5000), três sensores de distância por tempo de voo (VL53L1X), dois drivers de potência e um microcontrolador com conectividade sem fio, seguindo uma topologia de hardware amplamente empregada em robôs móveis de pequeno porte com Arduino/ESP32 (Tronto et al., 2024). Adota-se, por padrão, a utilização de quatro módulos TCRT5000 e três módulos VL53L1X, distribuídos de forma a ampliar a capacidade de detecção de bordas e obstáculos ao redor do robô. Dessa forma, os valores de corrente utilizados na memória de cálculo consideram a configuração completa prevista para o projeto.

| Subsistema | Qtd. | Tensão | Corrente nominal | Corrente em carga máxima |
| :--- | :---: | :--- | :--- | :--- |
| Motor 36GP-3530-1260 (12 V) | 2 | 12 V | 1,5 A cada (carga nominal) | 8,5 A cada (estol, catálogo) |
| Driver tipo BTS7960 | 2 | lógica 3,3 a 5,3 V | 3 mA cada (módulo) | corrente de potência passa pelo driver, sem somar à lógica |
| ESP32-S3 N16R8 | 1 | 3,0 a 3,6 V | ~150 a 250 mA (Wi-Fi ativo) | ~250 mA (valor de projeto) |
| TCRT5000 | 4 | 3,3 a 5 V | 10 a 20 mA cada | 20 mA cada |
| VL53L1X (ToF) | 3 | 3,3 a 5 V | ~20 mA cada (medição contínua) | ~40 mA cada (pico, com VCSEL) |

#### 3.1.1 Corrente de rotor bloqueado do motor (dado de catálogo)

A tabela de especificações do fabricante para o motorredutor 36GP-3530-1260 (Figura 1) fornece, para a tensão nominal de 12 V, três patamares de corrente válidos para qualquer relação de redução escolhida, já que a corrente elétrica de um motor CC depende da tensão aplicada e da resistência do enrolamento, e não da caixa de redução acoplada ao eixo:

- Corrente em vazio (no-load): 0,35 A;
- Corrente em carga nominal (rated load): 1,5 A, com potência nominal de 15 W;
- Corrente de rotor bloqueado (stall): 8,5 A.

![Figura 1 – Especificações elétricas do motorredutor 36GP-3530-1260 por relação de redução](assets/especificacao_motor.png)

[Abrir imagem em tamanho original](assets/especificacao_motor.png) · [Ver pasta de assets no GitLab](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/projeto-grupo-03/-/tree/main/docs/PontoDeControle_01/Eletronica-Energia/assets)

*Figura 1 – Especificações elétricas do motorredutor 36GP-3530-1260 por relação de redução (fonte: catálogo do fabricante, captura de página do fornecedor fornecida pelo autor deste trabalho, 2026).*

É visto que a corrente de estol costuma situar-se entre 5 e 10 vezes a corrente de regime de um motor CC com escovas; a razão entre a corrente de estol e a corrente de carga nominal do 36GP-3530-1260 (8,5 A / 1,5 A ≈ 5,7×) cai dentro dessa faixa, o que reforça a validade do dado agora disponível. Observa-se, entretanto, que o valor de catálogo (8,5 A) é sensivelmente maior do que a estimativa anterior, obtida pelo multiplicador de 8× sobre uma corrente nominal de 0,6 A (que resultava em 4,8 A por motor), a diferença decorre do fato de a corrente nominal real do motor ser 1,5 A, e não 0,6 A, valor que constava em uma especificação simplificada do fornecedor utilizada na versão anterior deste documento. Adota-se, portanto, o dado de catálogo diretamente, sem necessidade de multiplicador estimado:

```text
Imotor,máx = 8,5 A (valor de catálogo, 12 V)

Imotores,total = 2 × 8,5 = 17,0 A
```

A tabela do fabricante também indica que, na condição de rotor bloqueado, as relações de redução mais altas (369, 516 e 721) são classificadas como "Forbidden to be locked" (proibidas de operar bloqueadas). Isso deve ser observado na escolha da relação de redução do projeto: caso o robô utilize uma dessas relações, recomenda-se confirmar com o fabricante a corrente de estol aplicável e evitar manter o rotor bloqueado por períodos prolongados nessa configuração.

#### 3.1.2 Corrente do microcontrolador

De acordo com Last Minute Engineers (2026), medições de consumo do ESP32 em transmissão Wi-Fi indicam picos entre 180 mA e 240 mA, variando conforme o esquema de modulação, a potência de transmissão e a taxa de dados utilizada. A Espressif Systems ([s.d.]), fabricante do componente, indica que a fonte de alimentação deve fornecer corrente suficiente para picos de transmissão de RF da ordem de algumas centenas de miliampères. Com base nessas fontes, adota-se de forma conservadora 250 mA como valor de projeto para o ESP32-S3 N16R8 com Wi-Fi ativo.

#### 3.1.3 Corrente do sensor de distância VL53L1X

Segundo o datasheet da STMicroelectronics ([s.d.]), o VL53L1X apresenta corrente de pico de até 40 mA durante a operação de medição, considerando o consumo do emissor VCSEL, sendo o consumo médio durante a telemetria contínua tipicamente inferior a esse valor. Espboards ([s.d.]) resume esse comportamento como uma faixa de 20 a 40 mA durante a medição ativa. Adota-se de forma conservadora o valor de pico de 40 mA por unidade como referência de projeto, aplicado a dois módulos usados para ampliar o campo de detecção do oponente.

### 3.2 Memória de cálculo

#### 3.2.1 Corrente refletida da eletrônica de controle no barramento de 12 V

A eletrônica de controle (ESP32-S3, sensores TCRT5000 e sensores VL53L1X) é alimentada por um regulador MP1584 (buck 12 V → 5 V), com eficiência típica de 87%. Mikołajczyk et al. (2023), em revisão sistemática sobre fontes de energia de robôs móveis, destacam que o uso de conversores DC-DC para adequar a tensão do barramento de potência às exigências da eletrônica de controle é prática consolidada em sistemas robóticos de pequeno porte, sendo essa a lógica aplicada aqui:

```text
Ieletrônica,5V = 0,25 (ESP32-S3) + 0,04 (4× TCRT5000) + 0,08 (3× VL53L1X) = 0,64 A

Peletrônica = 5 V × 0,65 A = 3,25 W

Ieletrônica,12V = Peletrônica / (η × Vbateria) = 3,25 / (0,87 × 12) ≈ 0,31 A
```

#### 3.2.2 Corrente total em carga máxima

```text
Itotal = Imotores,total + Ieletrônica,12V = 17,0 + 0,31 ≈ 17,31 A
```

Adota-se 18 A como corrente de projeto, arredondada para cima como margem adicional frente a perdas em conectores, fiação e drivers, além da variação de peça a peça na corrente de estol do motor. Em comparação com a versão anterior deste documento, que adotava 10 A de corrente de projeto, o valor quase dobra, refletindo o fato de o dado de catálogo (8,5 A por motor) ser bem maior do que a estimativa anterior (4,8 A por motor).

#### 3.2.3 Capacidade mínima para 5 minutos em carga máxima

```text
t = 5 min = 5/60 h = 0,0833 h

Cmín = Itotal × t = 18 A × 0,0833 h = 1,5 Ah = 1500 mAh
```

Aplica-se margem de segurança de 30%, agora justificada principalmente pela variação de peça a peça e por efeitos de temperatura sobre a corrente de estol, e não mais pela incerteza quanto ao valor da própria corrente, já disponível em catálogo:

```text
Cprojeto = 1500 × 1,3 = 1950 mAh
```

Arredondando para valores comerciais padrão: 2000 a 2200 mAh.

#### 3.2.4 Verificação da taxa de descarga (C-rate)

```text
Crate = Itotal / Cbateria = 18 A / 2,2 Ah ≈ 8,2 C
```

Uma bateria LiPo com taxa de descarga contínua de 20 a 25 C fornece, nesse caso, entre 44 A e 55 A, aproximadamente 2,4 a 3,1 vezes o pico calculado, margem considerada adequada para absorver a incerteza remanescente sobre a corrente de rotor bloqueado (variação de peça a peça, temperatura do enrolamento, queda de tensão de barramento sob carga) e evitar queda de tensão sob carga.

### 3.3 Escolha e justificativa dos componentes

**Bateria recomendada:** LiPo 3S (11,1 V nominal, 12,6 V com carga plena), capacidade entre 2000 e 2200 mAh, taxa de descarga contínua de 20 a 25 C. E o diagrama, na figura 2, representativo mostra a configuração que vai ser.

- A configuração 3S entrega tensão nominal compatível com a faixa de operação de 12 V do motor 36GP-3530-1260, dispensando conversor elevador de tensão.
- A escolha da química LiPo é amparada pela literatura internacional sobre sistemas de propulsão de robôs móveis: Ghaderi et al. (2008), em projeto de robô omnidirecional autônomo para competições de robótica, adotaram baterias de polímero de lítio pela alta densidade de potência e de energia, associando a essa escolha um circuito de proteção contra descarga profunda, recomendação também seguida neste dimensionamento por meio do BMS ou alarme de subtensão.
- A capacidade de 2000 a 2200 mAh atende à exigência de 5 minutos contínuos em carga máxima com margem de 30%, respeitando o peso típico permitido em regulamentos de sumô de robôs, categoria em que, conforme apontam Mikołajczyk et al. (2023), peso e volume da bateria estão diretamente correlacionados à sua capacidade e competem com a massa disponível para lastro; a maior capacidade agora exigida (frente aos 1100–1300 mAh da versão anterior) deve ser reavaliada em conjunto com o orçamento de massa do robô.
- A taxa de 20 a 25 C garante corrente disponível de 2,4 a 3,1 vezes o pico estimado, preservando a tensão do barramento durante o empurrão.

**Reguladores necessários:**

- MP1584 (buck 12 V → 3,3 V), alimentando o ESP32-S3 (via pino 5V) e os sensores TCRT5000 e VL53L1X, todos compatíveis com 3,3 a 5 V. Um único módulo é suficiente, pois seu limite de 2 A contínuos (pico de 3 A) está muito acima dos 0,37 A exigidos por toda a eletrônica de controle.
- Alimentação de potência dos drivers BTS7960 diretamente do barramento de 12 V, dentro de sua faixa de entrada de 5 a 45 Vdc.
- Recomenda-se verificar se o regulador 3,3 V interno do ESP32-S3 suporta a corrente adicional exigida pela lógica dos drivers ou se é necessário um regulador linear dedicado.

![Figura 2 - Diagrama de Barramento](assets/BarramentoEnergetico.svg)

[Abrir diagrama em tamanho original](assets/BarramentoEnergetico.svg) · [Ver pasta de assets no GitLab](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/projeto-grupo-03/-/tree/main/docs/PontoDeControle_01/Eletronica-Energia/assets)

## 4. Estudo de Proteção

### 4.1. Fusível de proteção contra sobrecorrente

Para a escolha do fusível, adota-se a corrente total de projeto calculada no dimensionamento do sistema de alimentação, que reflete o dado de catálogo do motorredutor 36GP-3530-1260 (corrente de rotor bloqueado de 8,5 A por motor, valor superior à estimativa por multiplicador usada em versões anteriores do projeto):

```text
Itotal = 2 × 8,5 A (motores) + 0,18 A (eletrônica) ≈ 17,18 A, arredondado para 18 A de corrente de projeto.
```

Como no item anterior, os fusíveis automotivos de lâmina permanecem a escolha mais indicada, por serem mais baratos, de fácil substituição entre rodadas e por suportarem bem a vibração dos impactos característicos da disputa.

Aplica-se o fator de margem recomendado para fusíveis (entre 1,25 e 1,5) sobre a corrente de projeto atualizada:

```text
I = Itotal × fator de margem

I = 18 × 1,25 = 22,5 A (margem mínima)

I = 18 × 1,5 = 27 A (margem máxima)
```

Adotando a margem mínima recomendada de 1,25 é o suficiente para absorver transitórios de partida sem comprometer a proteção, o valor calculado (22,5 A) é arredondado para o fusível automotivo comercial mais próximo acima: 25 A. Esse valor mantém uma margem efetiva de aproximadamente 1,39 sobre a corrente de projeto, evitando tanto a queima do fusível em operação normal quanto uma proteção excessivamente frouxa.

Quanto à tensão nominal, o fusível deve suportar tensão igual ou superior à da bateria, uma LiPo 3S (11,1 V nominal, até 12,6 V com carga plena). Como a maioria dos fusíveis automotivos de lâmina é fabricada para 32 V, a compatibilidade é garantida com folga confortável.

As especificações do fusível serão:

- Altura: 1,8 cm.
- Largura: 2,0 cm.
- Espessura: 0,6 cm.

### 4.2. Chave geral (kill switch) mecânica

Este item é de fundamental importância: em caso de emergência, o robô deve ser desligado imediatamente, protegendo tanto a eletrônica quanto as pessoas ao redor do equipamento. A especificação elétrica da chave deve ser compatível com a corrente de projeto atualizada (18 A), e não com a estimativa anterior de aproximadamente 10 A:

**Corrente contínua:** a chave deve suportar com folga a corrente de operação normal do sistema, recomendando-se um componente especificado para no mínimo 20 A contínuos, margem confortável acima dos 18 A de projeto.

**Corrente de pico:** a chave deve suportar picos elevados (acima de 60 A a 100 A) por alguns segundos, tipicamente associados a transitórios de partida dos motores. Chaves subdimensionadas nesse quesito correm o risco de os contatos internos derreterem e colarem, impedindo o desligamento quando ele é mais necessário.

### 4.3. Isolamento térmico da bateria

Para o isolamento térmico da bateria, o foco deve estar no isolamento elétrico e na contenção mecânica (blindagem), e não na retenção de calor, a bateria precisa dissipar o calor gerado durante os combates, não o acumular.

A Fita de Kapton (poliamida) é uma escolha comum e adequada: resiste a temperaturas elevadas, isola eletricamente e possui espessura mínima, permitindo a dissipação de calor sem contato direto entre a bateria e o chassi metálico.

Para a blindagem mecânica, recomenda-se uma caixa de proteção em policarbonato ou impressa em filamento PETG/ABS, alojada internamente ao robô. A bateria não deve ser posicionada diretamente sobre os motores ou sobre as placas de circuito (drivers), pois esses componentes geram calor significativo e aqueceriam a bateria por condução indireta; recomenda-se uma folga de 1 mm a 2 mm entre a bateria e as paredes da caixa. Complementarmente, o robô deve prever pequenas aberturas de ventilação ou aproveitar o chassi de alumínio como elemento dissipador de calor.

## Referências
GRUPO 03 - PROJETO INTEGRADOR 2 (equipe de Energia). *Dimensionamento do Sistema de Alimentação.* Brasília, 2026. Disponível em: [Google Drive](https://drive.google.com/file/d/1iwl10hKXbXAIozAZuR1jQHbN7qJrLszz/view?usp=drive_link) e no repositório do projeto ([PDF](assets/Dimensionamento_Energetico_v4.pdf)).

ESPBOARDS. *ESP32 VL53L1X Time-of-Flight Sensor Pinout & Datasheet.* [S. l.: s. n.], [s. d.]. Disponível em: [espboards.dev/sensors/vl53l1x](https://www.espboards.dev/sensors/vl53l1x/). Acesso em: 7 set. 2026.

ESPRESSIF SYSTEMS. *ESP32-S3 Series Datasheet.* [S. l.]: Espressif Systems, [s. d.]. Disponível em: [esp32-s3_datasheet_en.pdf](https://cdn-shop.adafruit.com/product-files/5477/esp32-s3_datasheet_en.pdf). Acesso em: 7 set. 2026.

GALLINA, A. *Desenvolvimento de um robô de mini sumô autônomo destinado a competições de robótica.* 2019. Trabalho de Conclusão de Curso (Bacharelado em Engenharia de Computação) – Universidade Tecnológica Federal do Paraná, Pato Branco, 2019.

GHADERI, A.; SANADA, A.; NASSIRAEI, A. A.; ISHII, K.; GODLER, I. Power and propulsion systems design for an autonomous omni-directional mobile robot. In: APPLIED POWER ELECTRONICS CONFERENCE AND EXPOSITION (APEC), 23., 2008. *Anais [...]*. [S. l.]: IEEE, 2008. p. 267-272.

LAST MINUTE ENGINEERS. *Insight Into ESP32 Sleep Modes & Their Power Consumption.* [S. l.: s. n.], 2026. Disponível em: [lastminuteengineers.com](https://lastminuteengineers.com/esp32-sleep-modes-power-consumption/). Acesso em: 7 set. 2026.

MIKOŁAJCZYK, T.; MIKOŁAJEWSKI, D.; KŁODOWSKI, A.; ŁUKASZEWICZ, A.; MIKOŁAJEWSKA, E.; PACZKOWSKI, T.; MACKO, M.; SKORNIA, M. Energy Sources of Mobile Robot Power Systems: A Systematic Review and Comparison of Efficiency. *Applied Sciences*, v. 13, n. 13, p. 7547, 2023.

[FABRICANTE NÃO IDENTIFICADO]. *36GP-3530-1260 — tabela de especificações elétricas (No-Load, Rated Load, Stall) por relação de redução.* [S. l.: s. n.], [s. d.]. Captura de página do fornecedor fornecida pelo autor deste trabalho, 2026.

OLIVEIRA, M. M. *Estimativa do estado de carga de baterias em robôs móveis autônomos.* 2013. 80 f. Trabalho de Conclusão de Curso, 2013. Disponível em: [academia.edu](https://www.academia.edu/74780830/Estimativa_do_estado_de_carga_de_baterias_em_rob%C3%B4s_m%C3%B3veis_aut%C3%B4nomos). Acesso em: 7 set. 2026.

POLOLU CORPORATION. *Brushed DC Motor: 130-Size, 3V, 20kRPM, 4A Stall — FAQs.* Las Vegas: Pololu Corporation, [s. d.]. Disponível em: [pololu.com/product/1592/faqs](https://www.pololu.com/product/1592/faqs). Acesso em: 7 set. 2026.

STEVEN GONG. *Stall Current.* [S. l.: s. n.], [2024?]. Disponível em: [stevengong.co/notes/Stall-Current](https://stevengong.co/notes/Stall-Current). Acesso em: 7 set. 2026.

STMICROELECTRONICS. *VL53L1X: Time-of-Flight Ranging Sensor with Advanced Multi-Zone Ranging — Datasheet.* [S. l.]: STMicroelectronics, [s. d.]. Disponível em: [st.com/vl53l1x](https://www.st.com/resource/en/datasheet/vl53l1x.pdf). Acesso em: 7 set. 2026.

TIRIAN, G. O. et al. The Design and Construction of an Autonomous Mobile Mini-Sumo Robot. *Acta Technica Corviniensis – Bulletin of Engineering*, v. 8, n. 3, p. 151-154, 2015.

TRONTO, M.; OLIVEIRA, W. R. R.; RIBEIRO, W. S.; GERON, L. C.; SACHETTO, J. P. Desenvolvimento de um robô móvel controlado por Arduino na cultura maker. *Ciência & Tecnologia: FATEC-JB*, Jaboticabal, v. 16, n. 1, e16117, 2024. DOI: 10.52138/citec.v16i1.406.

Especificações de fábrica dos demais componentes (placa ESP32-S3 WROOM-1 N16R8, sensor TCRT5000, sensor de distância VL53L1X, driver de motor tipo BTS7960): dados de catálogo do fornecedor, conforme capturas de páginas de produto fornecidas pelo autor deste trabalho (2026).

## Histórico de Versões

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 10/09/2026 | Criação do documento base em PDF | Guilherme Almeida Quirino |
| 1.1 | 10/09/2026 | Publicação do dimensionamento do sistema de alimentação (motor, bateria e eletrônica de controle) na documentação do Grupo 03 | Arthur Carvalho Leite |
| 1.2 | 10/09/2026 | Adição do link para o PDF original (Google Drive e arquivo versionado no repositório do GitLab) | Arthur Carvalho Leite |
| 1.3 | 10/09/2026 | Atualização dos Cálculos | Guilherme Almeida Quirino |
| 1.4 | 10/09/2026 | Estudo de Proteção | Pamela Pitombeira de Castro |
| 1.5 | 11/09/2026 | Diagrama de Barramento energético | Rodrigo Henrique Klein de Borba oliveira |
| 1.6 | 11/09/2026 | Atualização dos Cálculos | Guilherme Almeida Quirino |
| 1.7 | 11/09/2026 | Adição dos links "Abrir em tamanho original" para a figura do motorredutor e o diagrama de barramento | Arthur Carvalho Leite |
