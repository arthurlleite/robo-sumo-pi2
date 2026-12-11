# 5 Fabricação e Testes

Após a modelagem de todos os componentes, foi feita a fabricação dos componentes necessários.

## 5.1 Fabricação do Chassi

Antes de realizar o corte definitivo das peças na placa de ACM preta, optou-se pela fabricação de um protótipo destinado à realização de testes e à verificação do posicionamento e da integração dos componentes eletrônicos à estrutura. Para essa etapa, também foi utilizado ACM com espessura de 3 mm, porém em cores diferentes, aproveitando materiais já disponíveis na faculdade.

As peças que compõem a estrutura do chassi foram cortadas por meio de uma fresadora CNC, conforme ilustrado na Figura 9.

![descrição da imagem](assets/images/Figura9_Processo_de_corte_na_fresadora.png){ style="display:block; margin:0 auto; width:100%; max-width:640px; aspect-ratio:16/10; object-fit:contain" }

<p align="center"><strong>Figura 9: Processo de corte na fresadora.</strong></p>

Para a montagem do chassi, foram utilizados parafusos M4, porcas e cantoneiras. A Figura 10 apresenta o chassi após a conclusão das etapas de fabricação e montagem.

![descrição da imagem](assets/images/Figura10_Chassi_pronto.png){ style="display:block; margin:0 auto; width:100%; max-width:640px; aspect-ratio:16/10; object-fit:contain" }

<p align="center"><strong>Figura 10: Chassi pronto.</strong></p>

## 5.2 Fabricação das Rodas

As rodas foram fabricadas por meio do processo de moldagem de silicone. Como o procedimento adotado foi o mesmo para todas as rodas, esta seção apresenta apenas a fabricação de uma delas, a fim de evitar repetições e proporcionar maior fluidez à descrição.

### 5.2.1 Molde e cubo

Inicialmente, foi desenvolvido e fabricado um molde em PLA, cuja geometria é apresentada na Figura 11. Suas dimensões foram definidas de modo a produzir rodas com diâmetro externo de 55 mm e largura de 20 mm.

![descrição da imagem](assets/images/Figura_11_Modelo_CAD_do_molde_das_rodas.png){ style="display:block; margin:0 auto; width:100%; max-width:640px; aspect-ratio:16/10; object-fit:contain" }

<p align="center"><strong>Figura 11: Modelo CAD do molde das rodas.</strong></p>

Após a impressão do molde em PLA, o cubo da roda foi posicionado em seu interior. Essa peça corresponde ao elemento central responsável pela conexão entre a roda e o eixo do motor. O modelo CAD desenvolvido para o cubo foi apresentado na Figura 5, sendo a peça preta central, enquanto a peça após a impressão é mostrada na Figura 12. O cubo foi fabricado por impressão 3D utilizando PETG.

![descrição da imagem](assets/images/Figura12_Cubo%20da_roda_traseira.png){ style="display:block; margin:0 auto; width:100%; max-width:640px; aspect-ratio:16/10; object-fit:contain" }

<p align="center"><strong>Figura 12: Cubo da roda traseira.</strong></p>


### 5.2.2 Preparação e moldagem do silicone

Com o molde e o cubo devidamente fabricados, iniciou-se o processo de preparação e moldagem do silicone. Os materiais e equipamentos utilizados durante essa etapa são apresentados na Figura 13.

![descrição da imagem](assets/images/Figura13_Materiais_e_componente.png){ style="display:block; margin:0 auto; width:100%; max-width:640px; aspect-ratio:16/10; object-fit:contain" }

<p align="center"><strong>Figura 13: Materiais e componentes utilizados na fabricação da roda. Da direita para a esquerda e de cima para baixo: componente A do silicone, vaselina, componente B (catalisador), pincel, colher descartável, recipiente descartável, balança, cubo da roda e molde em PLA.</strong></p>

Inicialmente, com o auxílio de um pincel, foi aplicada uma fina camada de vaselina sobre as superfícies internas do molde. A vaselina foi utilizada como agente desmoldante, com o objetivo de reduzir a aderência do silicone ao PLA e, consequentemente, facilitar a retirada da roda após o processo de cura. Em seguida, o cubo da roda foi encaixado no elemento de posicionamento central do molde, conforme apresentado na Figura 14. Esse posicionamento garante que o cubo permaneça centralizado durante o preenchimento do molde com silicone.

![descrição da imagem](assets/images/Figura14_Cubo_da_roda_e_molde.png){ style="display:block; margin:0 auto; width:100%; max-width:640px; aspect-ratio:16/10; object-fit:contain" }

<p align="center"><strong>Figura 14: Cubo da roda e molde.</strong></p>

Para a preparação do silicone, foram utilizados 30 g do componente A e 0,6 g do componente B, correspondente ao catalisador, seguindo a proporção recomendada pelo fabricante. Os componentes foram misturados até a obtenção de uma mistura homogênea. Posteriormente, o silicone foi despejado cuidadosamente no molde, procurando minimizar a incorporação e o aprisionamento de bolhas de ar durante o preenchimento. O molde preenchido é apresentado na Figura 15.

![descrição da imagem](assets/images/Figura15_%20Molde_com_silicone.png){ style="display:block; margin:0 auto; width:100%; max-width:640px; aspect-ratio:16/10; object-fit:contain" }

<p align="center"><strong>Figura 15: Molde com silicone.</strong></p>{ style="width:100%; max-width:640px; aspect-ratio:16/10; object-fit:contain"}

### 5.2.3 Cura e resultado final

Após o preenchimento, o conjunto permaneceu em repouso por aproximadamente 24 h, período destinado à cura do silicone. Ao término desse intervalo, a roda foi retirada do molde.

Todas as rodas foram fabricadas da mesma maneira, e o resultado final está na Figura 16. Foram fabricadas rodas extras para termos uma margem de segurança.

![descrição da imagem](assets/images/Figura16_Rodas_do_robo.png){ style="display:block; margin:0 auto; width:100%; max-width:640px; aspect-ratio:16/10; object-fit:contain" }

<p align="center"><strong>Figura 16: Rodas do robô.</strong></p>

## 5.3 Simulação Numérica

Para validar o funcionamento estrutural do carrinho em condições de combate foi feita uma simulação numérica no software *Ansys Mechanical*, com o intuito de validar a escolha do chassi e de seus materiais. A simulação consiste na aplicação de uma pressão frontal, que simula o impacto gerado pelo contato com o carrinho adversário.

### 5.3.1 Premissas

Foi considerado que os dois carrinhos sofrem um colisão frontal, e que ambos possuíam uma velocidade de 1 m/s em sentidos opostos, parando logo após a colisão. O tempo de colisão considerado foi de 0,005 s. A escolha da velocidade de 1 m/s foi feita por ser maior que a velocidade do próprio carrinho, que é de 0,377 m/s, e como se desconhece a velocidade de seus possíveis adversários, é importante garantir uma margem de segurança considerável para a simulação, pois se ele resiste mesmo nessa condição crítica, ele certamente resistiria a impactos menores.

### 5.3.2 Malha

A malha utilizada é apresentada na Figura 17, enquanto a Tabela 5, fornece as principais características da malha.

A geometria foi gerada com o uso do cad já existe. Seu formato foi importado para o *Ansys* e nele a malha foi contruída.

![descrição da imagem](assets/images/Figura17_%20Malha_utilizada_na_simulacao_numerica.png){ style="display:block; margin:0 auto; width:100%; max-width:640px; aspect-ratio:16/10; object-fit:contain" }

<p align="center"><strong>Figura 17: Malha utilizada na simulação numérica.</strong></p>

**Tabela 5: Parâmetros e características da malha utilizada na simulação.**

| Parâmetro | Descrição / Valor |
|---|---|
| Tipo de Elemento | SOLID187 |
| Número de Elementos | 177.141 |
| Número de Nós | 366.102 |
| Tamanho Médio do Elemento | 2,0 mm |

### 5.3.3 Carregamento e resultados

Com o impacto frontal dos carrinhos de 3 kg, que possuíam uma quantidade de movimento de 3 kg·m/s cada, é gerada uma força média de 600 N pelo teorema do impulso, essa força que será distribuída por toda a parte frontal da rampa, que corresponde a uma área de 0,0216 m². Ou seja, a pressão resultante na rampa do carrinho equivaleria a 27,74 MPa, e este foi o valor aplicado na superfície durante a simulação.

Os valores de interesse para a simulação foram a tensão resultante e a deformação, pois se a tensão excede o limite de escoamento do alumínio, que é de 160 MPa, o carrinho será danificado durante o combate, e se a deformação for grande, também poderá acabar danificando componentes eletrônicos internos a estrutura, sendo estabelecido o limite de deformação de 1 cm.

Os resultados podem ser vistos nas Figuras 18 e 19.

![descrição da imagem](assets/images/Figura18_Deformação.png){ style="display:block; margin:0 auto; width:100%; max-width:640px; aspect-ratio:16/10; object-fit:contain" }

<p align="center"><strong>Figura 18: Deformação.</strong></p>

> Ansys — B: Static Structural, Total Deformation, Unit: mm, Time: 1 s, 10/10/2026 15:04. Deformação máxima: **2,7852 mm**; mínima: 0 mm.

![descrição da imagem](assets/images/Figura19_Tensao.png){ style="display:block; margin:0 auto; width:100%; max-width:640px; aspect-ratio:16/10; object-fit:contain" }

<p align="center"><strong>Figura 19: Tensão.</strong></p>

> Ansys — B: Static Structural, Equivalent (von-Mises) Stress, Unit: MPa, Time: 1 s, 10/10/2026 15:07. Tensão máxima: **109,47 MPa**; mínima: 0 MPa.

Como pode ser visto nas imagens, a estrutura atende aos requisitos previstos de tensão e deformação, com a tensão máxima correspondendo a 109,5 MPa, que garante uma margem de segurança de 1,46. Para a deformação, ela não passa de 3 mm, sendo o suficiente para proteger o restante dos componentes internos da estrutura. Vale ressaltar que o ponto máximo de tensão veio em uma região próxima a dois furos na rampa, o que significa que estes podem estar agindo como concentradores de tensão.

## 5.4 Teste de Fixação

Após a montagem da estrutura do chassi, iniciou-se a avaliação de sua capacidade de suportar o peso dos componentes eletrônicos. Inicialmente, planejava-se realizar um teste utilizando como referência a massa da bateria, por ser o componente mais pesado do conjunto. Entretanto, durante a própria montagem, foram identificadas falhas estruturais no segundo andar do chassi, evidenciando a importância da fabricação prévia de um protótipo. A região traseira desse andar sofreu uma ruptura completa, enquanto a região de união entre suas laterais apresentou rachaduras, conforme pode ser visto na Figura 20. Diante disso, serão realizadas modificações no modelo CAD, visando corrigir os problemas identificados para o próximo ponto de controle.

![descrição da imagem](assets/images/Figura20_Segundo_andar_do_robo.png){ style="display:block; margin:0 auto; width:100%; max-width:640px; aspect-ratio:16/10; object-fit:contain" }

<p align="center"><strong>Figura 20: Segundo andar do robô, que apresentou falha.</strong></p>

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