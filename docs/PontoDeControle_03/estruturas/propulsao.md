# Estruturas: Sistema de Propulsão

## 5 Dimensionamento e Seleção do Sistema de Propulsão

A escolha do motor foi feita buscando atender alguns critérios, que serão discutidos a seguir.

### 5.1 Critérios de Torque e Aceleração

O torque mínimo necessário para projetar o robô para a frente com a maior aceleração possível é determinado a partir de um sistema de equações que representa o equilíbrio das forças e dos momentos atuantes no conjunto robô-solo. A força responsável pela aceleração longitudinal do robô é a força de atrito estático exercida pelo solo sobre as rodas motrizes. Dessa forma, o torque fornecido pelo motor deve ser suficiente para gerar a força de tração necessária, sem exceder o limite de aderência entre as rodas e o solo. Caso esse limite seja ultrapassado, ocorre o escorregamento das rodas, fazendo com que parte do torque disponível não seja convertida em força de tração e reduzindo a eficiência da propulsão. Assim, a condição ideal de projeto corresponde ao limite de aderência, no qual a força de tração atinge o valor máximo de atrito estático sem que ocorra deslizamento. A Equação 1 descreve essa condição ideal.

$$T_{\text{motor}} = T_{\text{atrito}} = R \cdot P \cdot \mu \qquad (1)$$

Onde $R$ é o raio da roda, $P$ é o peso correspondente à massa máxima do robô e $\mu$ é o coeficiente de atrito piso–pneu adotado como $\mu = 1{,}5$. Com $R = 2{,}75$ cm (roda de 55 mm) e $P = 3{,}0 \times 9{,}81 = 29{,}43$ N:

$$
T_{\mathrm{motor,total}} = 2{,}75 \times 29{,}43 \times 1{,}5 = 121{,}40 \ \mathrm{N \cdot cm} \quad (2)
$$

Sendo a tração distribuída entre 2 motores, o carregamento por atuador é:

$$
T_{\mathrm{motor,unit}} = \frac{121{,}40}{2} = 60{,}70 \ \mathrm{N \cdot cm} \approx 6{,}19 \ \mathrm{kgf \cdot cm} \quad (3)
$$

Para garantir operação contínua sem superaquecimento térmico da armadura nem sobrecarga dos enrolamentos, aplica-se um fator de segurança de 1,25:

$$
T_{\text{contínuo,req}} = 6{,}19 \times 1{,}25 = 7{,}74 \ \mathrm{kgf \cdot cm} \quad (4)
$$

Assim, o motor escolhido deve ter torque contínuo nominal de pelo menos 7,74 kgf·cm.

### 5.2 Disputa entre carrinhos

Outro parâmetro importante é a capacidade do motor de disputar com outros carrinhos, para este caso considera-se que ambos estejam parados e exercendo forças um no outro. Nesta condição a força máxima que o carrinho pode exercer muda a depender de sua geometria e da geometria de seu adversário. Uma estimativa grosseira é considerar o peso dos dois carrinhos somados, o que dobra o peso e, portanto, o torque. O torque de travamento (stall) de cada motor deve superar:

$$
T_{\mathrm{stall,unit}} \geq 2 \times 7{,}74 = 15{,}48 \ \mathrm{kgf \cdot cm} \quad (5)
$$

### 5.3 Critérios de Velocidade de Rotação (RPM)

A terceira e última característica utilizada para a escolha do motor é o valor de RPM. Para essa determinação foi idealizado um limite superior e um inferior. O limite inferior diz respeito ao tempo necessário para o carrinho cruzar a diagonal da arena, equivalente a 2,55 m. É estabelecido um tempo máximo de travessia total de 10 s, o que exige $v = 2{,}55 / 10 = 0{,}255$ m/s. A velocidade angular da roda é dada pela Equação 6:

$$\omega = \frac{v}{R} = \frac{0{,}255}{0{,}0275} = 9{,}27\ \text{rad/s} \tag{6}$$

Em rotação, esse valor equivale a $9{,}27 \times 60 / (2\pi) \approx 89$ RPM.

Para evitar a saída involuntária da arena durante manobras de varredura ou aproximação, a velocidade linear máxima do robô não deve fazer com que o veículo percorra uma distância superior à margem de frenagem de segurança, estabelecida como 3 cm, durante a janela de latência de detecção da ponte H com o solo, que é de 50 ms. Nesse tempo, a velocidade máxima permitida é $3 / 0{,}05 = 60$ cm/s, o que, para a roda utilizada, equivale a $\omega = 60 / 2{,}75 = 21{,}8$ rad/s, ou 208 RPM. Assim, a margem de RPM ($x$) do motor deve estar entre o intervalo:

$$89\ \text{RPM} < x < 208\ \text{RPM} \tag{7}$$

### 5.4 Motor Selecionado e Confronto de Desempenho

Com base nas restrições dimensionadas, foi selecionado o motor 36GP-3530 de 12 V.

**Especificações Técnicas do Motor Selecionado**

- Tensão Nominal: 12 V
- Velocidade Angular de Saída: 120 RPM
- Torque de Carga Contínuo: 8,2 kgf·cm
- Torque de Bloqueio (Stall): 30,0 kgf·cm

Algumas informações adicionais sobre o comportamento deste motor em comparação com os requisitos fornecidos e com o contexto da competição são apresentadas:

**Validação dos Parâmetros Dinâmicos do Robô**

- Velocidade Máxima Linear:

$$v = \omega R = \frac{120 \times 2\pi}{60} \times 2{,}75 = 12{,}57 \times 2{,}75 = 34{,}6\ \text{cm/s} \tag{8}$$

- Tempo Real de Travessia Diagonal da Arena:

$$t = \frac{2{,}55\ \text{m}}{0{,}3456\ \text{m/s}} = 7{,}4\ \text{s}\ (< 10\ \text{s}) \tag{9}$$

- Deslocamento durante a Latência da Ponte H (50 ms):

$$d = 34{,}6\ \text{cm/s} \times 0{,}05\ \text{s} = 1{,}73\ \text{cm}\ (< 3{,}0\ \text{cm}) \tag{10}$$

- Margem de Torque Contínuo Utilizada:

$$
\frac{T_{\mathrm{demanda}}}{T_{\mathrm{motor}}} = \frac{6{,}19 \ \mathrm{kgf \cdot cm}}{8{,}2 \ \mathrm{kgf \cdot cm}} = 75{,}5\% \quad (11)
$$

- **Margem de Torque em Stall:** O torque de stall de 30,0 kgf·cm supera amplamente os 15,48 kgf·cm exigidos.

### 5.5 Justificativa do Acionamento Direto

Foi escolhido o acionamento direto dos motores, extremamente comum em robôs de sumô, sem a utilização de eixos intermediários passantes. Um eixo passante ocuparia um volume útil considerável no compartimento interno, comprometendo o arranjo dos componentes eletrônicos e da bateria. Com o acionamento direto, são eliminados acoplamentos, mancais e elementos de travamento, componentes que constituem pontos potenciais de falha sob impacto. Sem eixos adicionais, a roda motriz opera acoplada diretamente no eixo de saída da caixa de redução, transmitindo o peso da seção traseira e os choques radialmente à haste do motor.

## Histórico de Versões

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 04/12/2026 | Criação da página | Letícia Resende da Silva |
| 1.1 | 04/12/2026 | Título da página, texto alternativo das figuras e revisão ortográfica | Arthur Carvalho Leite |
| 1.2 | 04/12/2026 | Substituição numérica nas Equações 2, 6 e 8, dedução dos limites de 89 e 208 RPM no lugar das marcas (??) e stall exigido por motor | Arthur Carvalho Leite |
