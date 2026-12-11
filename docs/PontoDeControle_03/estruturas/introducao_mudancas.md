# Estruturas: Introdução e Mudanças

## 1 Introdução

Esta documentação apresenta o desenvolvimento estrutural de um robô de sumô da categoria de 3 kg, abrangendo o dimensionamento analítico dos elementos estruturais, com base nos princípios da Resistência dos Materiais, e a seleção dos motores responsáveis pelo sistema de propulsão.

São apresentados os cálculos de dimensionamento dos motores elétricos, considerando os requisitos de torque e rotação necessários ao desempenho do robô. Além disso, o relatório descreve as principais modificações implementadas em relação ao projeto preliminar apresentado no PC2, bem como os procedimentos adotados durante a fabricação, a montagem e a integração da estrutura com os demais subsistemas.

| Integrante | Papel | Contribuição no PC3 |
|---|---|---|
| Giovana do Carmo Damasceno | Coordenadora de Aeroespacial | Montagem da estrutura, impressão de componentes, modelagem de peças no CAD e escrita das páginas de Estruturas do PC3 |
| Fernanda Queiroz Sotero Caio | Aeroespacial | Montagem da estrutura, impressão de componentes e modelagem de peças no CAD |
| Diego Baracho Rodovalho Varela | Aeroespacial | Montagem da estrutura, modelagem de peças em CAD e compra do rodízio esférico |
| Matheus Marques Araujo | Aeroespacial | Simulação estrutural e desenhos técnicos |

## 2 Mudanças com relação ao PC2

O projeto apresentado no PC2 correspondia a uma versão preliminar do robô. Entretanto, ao longo das etapas de fabricação, montagem e integração dos componentes dos diferentes subsistemas, bem como durante a realização dos testes práticos, foram identificadas necessidades de ajustes e modificações em relação à concepção inicial. Dessa forma, esta seção apresenta as principais alterações implementadas durante o desenvolvimento do projeto, acompanhadas das respectivas justificativas. Todas as modificações foram incorporadas à documentação atualizada.

Durante os testes, foram identificados dois aspectos que necessitavam de modificações. O primeiro estava relacionado à posição do sensor de distância infravermelho instalado na rampa superior. Verificou-se que, para seu funcionamento adequado, o sensor precisava ser posicionado verticalmente. Inicialmente, foram consideradas duas alternativas: aumentar o diâmetro do furo na rampa superior e instalar suportes para posicionar os sensores na orientação desejada ou alterar a inclinação da própria rampa, posicionando-a verticalmente. Como os integrantes das demais áreas já haviam realizado testes considerando a segunda configuração, foi optado por manter essa disposição, evitando a necessidade de repetir os testes e realizar novas adaptações nos demais subsistemas. Dessa forma, a rampa superior passou a ser posicionada na vertical.

A segunda alteração esteve relacionada à configuração do sistema de rodas. Inicialmente, o robô possuía quatro rodas, sendo duas traseiras motrizes e duas dianteiras de apoio. Entretanto, durante os testes práticos, observou-se que o robô apresentava melhor tração e controle de movimentação utilizando apenas as duas rodas traseiras. Com base nesses resultados, foi decidido retirar as rodas dianteiras e instalar um rodízio esférico na parte frontal do assoalho. Essa configuração permitiu manter o apoio da parte dianteira do robô, reduzindo a quantidade de rodas em contato com o solo e melhorando seu comportamento durante a movimentação.

Em decorrência dessas modificações, foi necessário desenvolver um novo modelo CAD, apresentado na Figura 1. Sua elaboração ocorreu em conjunto com os demais subsistemas, de modo a garantir o posicionamento e a acomodação adequados de todos os componentes no interior da estrutura do robô.

<img src="../imagens/figura1.png" alt="Modelo CAD isométrico do robô montado: painel frontal vertical com três janelas de sensores, rampa inferior inclinada à frente, painéis em ACM unidos por cantoneiras, drivers com dissipadores e a ESP32-S3 no topo e a roda motriz na lateral" style="display:block; margin:0 auto; width:100%; max-width:640px; aspect-ratio:16/10; object-fit:contain">

<p align="center"><strong>Figura 1: CAD da estrutura</strong></p>


A Figura 2 mostra a disposição dos componentes eletrônicos e do lastro no interior do robô, sem a bateria.

<img src="../imagens/figura2.png" alt="Três vistas de cima do modelo CAD: (a) andar inferior com os dois motores e os quatro sensores de borda nos cantos; (b) andar intermediário com os dois drivers, o regulador, a ESP32-S3 na placa perfurada e o botão; (c) andar superior com o painel recortado sobre os mesmos componentes" style="display:block; margin:0 auto; width:100%; max-width:640px; aspect-ratio:16/10; object-fit:contain">

<p align="center"><strong>Figura 2: Andares da estrutura</strong></p>


No andar inferior, o espaço vazio é onde será colocada a bateria.


## Histórico de Versões

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 04/12/2026 | Criação da página | Letícia Resende da Silva |
| 1.1 | 04/12/2026 | Título da página, texto alternativo das figuras e revisão ortográfica | Arthur Carvalho Leite |
