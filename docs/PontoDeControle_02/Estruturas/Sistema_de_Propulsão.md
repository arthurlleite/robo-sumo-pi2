# 3 Dimensionamento e Seleção do Sistema de Propulsão

A escolha do motor foi feita buscando atender alguns critérios, que serão discutidos a seguir.

## 3.1 Critérios de Torque e Aceleração

O torque mínimo necessário para projetar o robô para a frente com a maior aceleração possível é determinado a partir de um sistema de equações que representa o equilíbrio das forças e dos momentos atuantes no conjunto robô-solo. A força responsável pela aceleração longitudinal do robô é a força de atrito estático exercida pelo solo sobre as rodas motrizes. Dessa forma, o torque fornecido pelo motor deve ser suficiente para gerar a força de tração necessária, sem exceder o limite de aderência entre as rodas e o solo. Caso esse limite seja ultrapassado, ocorre o escorregamento das rodas, fazendo com que parte do torque disponível não seja convertida em força de tração e reduzindo a eficiência da propulsão. Assim, a condição ideal de projeto corresponde ao limite de aderência, no qual a força de tração atinge o valor máximo de atrito estático sem que ocorra deslizamento. A Equação 1 descreve essa condição ideal.

$$T_{motor} = T_{atrito} = R \cdot P \cdot \mu \tag{1}$$

Onde $R$ é o raio da roda, $P$ é o peso correspondente à massa máxima do robô e $\mu$ é o coeficiente de atrito piso–pneu adotado como $\mu = 1{,}5$.

$$T_{\text{motor,total}} = 121{,}40\ \text{N}\cdot\text{cm} \qquad (2)$$

Sendo a tração distribuída entre 2 motores, o carregamento por atuador é:

$$T_{\text{motor,unit}} = \frac{121{,}40}{2} = 60{,}70\ \text{N}\cdot\text{cm} \approx 6{,}19\ \text{kgf}\cdot\text{cm} \qquad (3)$$

Para garantir operação contínua sem superaquecimento térmico da armadura nem sobrecarga dos enrolamentos, aplica-se um fator de segurança de 1,25:

$$T_{\text{contínuo,req}} = 6{,}19 \times 1{,}25 = 7{,}74\ \text{kgf}\cdot\text{cm} \qquad (4)$$

Qualquer motor que opera continuamente acima deste valor opera dentro do requisito de torque contínuo [1].

## 3.2 Disputa entre Carrinhos

Outro parâmetro importante é a capacidade do motor de disputar com outros carrinhos, para este caso considera-se que ambos estejam parados e exercendo forças um no outro. Nesta condição a força máxima que o carrinho pode exercer muda a depender de sua geometria e da geometria de seu adversário. Uma estimativa grosseira seria considerar o peso dos dois carrinhos somados para a abordagem, dobrando o peso e assim, o torque. O torque de travamento da caixa (*stall*) dos motores combinados deve superar:

$$T_{\text{stall,unit}} \geq 2 \times 7{,}74 = 15{,}48\ \text{kgf}\cdot\text{cm} \qquad (5)$$

## 3.3 Critérios de Velocidade de Rotação (RPM)

A terceira e última característica utilizada para a escolha do motor é o valor de RPM. Para essa determinação foi idealizado um limite superior e um inferior. O limite inferior diz respeito ao tempo necessário para o carrinho cruzar a diagonal da arena, equivalente a 2,55 m. É estabelecido um tempo máximo de travessia total de 10 s. A rotação angular da roda pode ser encontrada pela Equação 6:

$$\omega = \frac{v}{R} = 9{,}27\ \text{rad/s} \tag{6}$$

Em RPM esse valor equivale a 89 RPM [2].

Para evitar a saída involuntária da arena durante manobras de varredura ou aproximação, a velocidade linear máxima do robô não deve fazer com que o veículo percorra uma distância superior à margem de frenagem de segurança, estabelecida como 3 cm, durante a janela de latência de detecção da ponte H com o solo, que é de 50 ms. Para esse tempo a velocidade máxima permitida seria de 60 cm/s o que, para a roda utilizada, equivale a 208 RPM. Assim, a margem de RPM ($x$) do motor deve estar entre o intervalo:

$$89\ \text{RPM} < x < 208\ \text{RPM} \tag{7}$$

## 3.4 Motor Selecionado e Confronto de Desempenho

Com base nas restrições dimensionadas, foi selecionado o motor **12V Motor 36GP-3530**.

### Especificações Técnicas do Motor Selecionado

- Tensão Nominal: 12 V
- Velocidade Angular de Saída: 120 RPM
- Torque de Carga Contínuo: 8,2 kgf·cm
- Torque de Bloqueio (*Stall*): 30,0 kgf·cm

Algumas informações adicionais sobre o comportamento deste motor em comparação com os requisitos fornecidos e com o contexto da competição são apresentadas:

### Validação dos Parâmetros Dinâmicos do Robô

- **Velocidade Máxima Linear:**

$$v = \omega R = 34{,}6\ \text{cm/s} \tag{8}$$

- **Tempo Real de Travessia Diagonal da Arena:**

$$t = \frac{2{,}55\ \text{m}}{0{,}3456\ \text{m/s}} = 7{,}4\ \text{s}\ (< 10\ \text{s}) \tag{9}$$

- **Deslocamento durante a Latência da Ponte H (50 ms):**

$$d = 34{,}6\ \text{cm/s} \times 0{,}05\ \text{s} = 1{,}73\ \text{cm}\ (< 3{,}0\ \text{cm}) \tag{10}$$

- **Margem de Torque Contínuo Utilizada:**

$$\frac{T_{\text{demanda}}}{T_{\text{motor}}} = \frac{6{,}19\ \text{kgf}\cdot\text{cm}}{8{,}2\ \text{kgf}\cdot\text{cm}} = 75{,}5\% \qquad (11)$$

- **Margem de Torque em Stall:** O torque de stall de 30,0 kgf·cm supera amplamente os 15,48 kgf·cm exigidos.

## 3.5 Justificativa do Acionamento Direto

Optou-se pelo acionamento direto dos motores, extremamente comum em robôs de sumô, sem a utilização de eixos intermediários passantes. Um eixo passante ocuparia um volume útil considerável no compartimento interno, comprometendo o arranjo dos componentes eletrônicos e da bateria.

Com o acionamento direto, são eliminados acoplamentos, mancais e elementos de travamento, componentes que constituem pontos potenciais de falha sob impacto.

Sem eixos adicionais, a roda motriz opera em balanço acoplada diretamente no eixo de saída da caixa de redução, transmitindo o peso da seção traseira e os choques radialmente à haste do motor. Conforme folha de dados do fabricante, a carga radial máxima admissível no eixo de saída é de 3,0 kgf. Com 4 rodas apoiando o robô de 3 kgf, o carregamento nominal estático médio é de 0,75 kgf por roda (25% do limite do fabricante). Como impactos severos geram picos dinâmicos superiores, adota-se um suporte envolvente de fixação estrutural para amarração das caixas redutoras do motor diretamente no chassi.

## Referências

[1] HIBBELER, R. C. **Dinâmica: Mecânica para Engenharia**. 14. ed. São Paulo: Pearson Education do Brasil, 2017.

[2] NORTON, R. L. **Projeto de Máquinas: uma abordagem integrada**. 4. ed. Porto Alegre: Bookman, 2013.


## Responsáveis

| Nomes |
|---|
| Giovana do Carmo|
| Fernanda Queiroz|
| Diego Baracho |
| Matheus Marques|
| Paulo Borba|


## Histórico de Versões

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 16/10/2026 | Criação da página | Letícia Resende da Silva |
