# 1 Introdução e Mudanças em relação ao PC1

## 1.1 Introdução

Este relatório apresenta o desenvolvimento estrutural de um robô de sumô da categoria de 3 kg, contemplando o dimensionamento analítico das chapas com base nos princípios da resistência dos materiais e a seleção dos motores responsáveis pelo sistema de propulsão.

Além disso, são apresentados os cálculos de dimensionamento dos motores elétricos, considerando os requisitos de torque e rotação. Por fim, o relatório descreve as principais modificações realizadas em relação ao projeto preliminar apresentado no PC1, bem como os procedimentos adotados para a fabricação do robô.

## 1.2 Mudanças com relação ao PC1

O projeto apresentado no PC1 correspondia a uma versão preliminar do robô. Com o avanço das etapas de fabricação e montagem dos componentes, bem como da integração com os demais subsistemas, tornou-se necessária a realização de algumas modificações em relação à concepção inicial. Nesta seção, são apresentadas e justificadas as principais alterações realizadas ao longo do desenvolvimento do projeto.

### 1.2.1 Chassi

O chassi foi o componente estrutural que passou pelas alterações mais significativas nesta etapa do projeto, sendo a principal delas a substituição do material inicialmente previsto para sua fabricação. Inicialmente, foi considerado o uso de plásticos ABS, com espessuras variando entre 3 mm e 4 mm para a fabricação das peças. No entanto, após uma análise dos preços e da disponibilidade dos materiais no mercado, optou-se por uma alternativa mais acessível, que não exigisse esperar pela entrega do produto. Outra desvantagem dos plásticos seria a necessidade de realizar a laminação por meio de soldagem química, acrescentando uma etapa ao processo de fabricação.

Para contornar essas limitações e otimizar o processo de fabricação, optou-se pela padronização de todas as peças estruturais, com exceção das rampas, em painel composto de alumínio (ACM) de 3,0 mm de espessura.

O ACM é constituído por um núcleo termoplástico de polietileno de baixa densidade imprensado entre duas lâminas externas de alumínio. Esta arquitetura sanduíche oferece uma relação rigidez/peso superior aos plásticos maciços, elimina a necessidade de colagem e laminação de chapas e permite usinagem direta e precisa.

As rampas de impacto constituem uma exceção à padronização em ACM, sendo mantidas em chapas de alumínio monolítico 5052-H32, com espessura de 1,5 mm. Essa escolha se deve ao fato de que as rampas estão sujeitas ao atrito direto com o piso e a condições severas de raspagem, além de apresentarem recortes para a instalação dos sensores de distância, que atuam como concentradores de tensão. O ACM não é adequado para essa aplicação devido ao risco de descolamento das lâminas por cisalhamento e ao desgaste prematuro do núcleo plástico exposto nas extremidades mais finas.

### 1.2.2 Retirada do fio de aço

No PC1, a borda de ataque da rampa inferior recebia um fio de aço SAE 4140 beneficiado (barra chata de 25 × 5 mm), aparafusado como peça de sacrifício contra a abrasão no contato com o piso e com o adversário. O componente foi retirado nesta etapa por três motivos:

1. Sua massa estimada de 196 g ficava concentrada na extremidade dianteira do robô, deslocando o centro de massa para a frente e reduzindo a carga normal sobre as rodas motrizes traseiras, o que diminui a tração disponível.
2. A barra de 5 mm aumentava a espessura da borda de ataque, dificultando a entrada da rampa inferior por baixo do adversário, e criava um degrau de rigidez sobre a chapa de 1,5 mm, com risco de empenamento em torno dos parafusos.
3. A usinagem do aço beneficiado exigiria ferramental adicional.

Como o robô será utilizado em uma única competição, o desgaste da borda de alumínio 5052-H32 é aceitável, e a rampa inferior pode ser substituída a baixo custo caso seja danificada.

### 1.2.3 Aumento da altura do robô

Durante a etapa de integração com a equipe de eletrônica, constatou-se que o modelo preliminar do robô não apresentava espaço suficiente para acomodar todos os componentes eletrônicos necessários. Dessa forma, foi necessário desenvolver um novo modelo CAD, disponível na Figura 1, elaborado em conjunto com a equipe de eletrônica, a fim de garantir a adequada disposição e acomodação de todos os componentes no interior da estrutura do robô.

![descrição da imagem](assets/images/figura1_cad_estrutura.png){ style="display:block; margin:0 auto; width:100%; max-width:640px; aspect-ratio:16/10; object-fit:contain" }

<p align="center"><strong>Figura 1: CAD da estrutura.</strong></p>

As principais mudanças consistem no aumento da altura do robô e na adição de uma plataforma intermediária, de modo a acomodar os motores e a bateria no primeiro nível e os demais componentes eletrônicos no nível superior, conforme apresentado em Figura 2.


![descrição da imagem](assets/images/Figura2_Andares_da_estrutura.png){ style="display:block; margin:0 auto; width:100%; max-width:640px; aspect-ratio:16/10; object-fit:contain" }

<p align="center"><strong>Figura 2: Andares da estrutura.</strong></p>

No primeiro andar, o espaço vazio é onde será colocada a bateria.

### 1.2.4 Rodas

Inicialmente, considerou-se a utilização de rodas comerciais. Entretanto, as opções encontradas no mercado nacional não apresentavam características adequadas às necessidades do projeto, enquanto alternativas específicas para robôs de sumô apresentavam custo elevado, principalmente devido à necessidade de importação. Diante disso, optou-se pelo desenvolvimento e fabricação das próprias rodas, possibilitando maior controle sobre suas dimensões, material e forma de acoplamento ao robô.

Os detalhes referentes ao projeto e à fabricação das rodas serão apresentados em seções posteriores (Seções 2.4, 2.5 e 5.2).

## Contribuições da equipe

A tabela mostra o que cada integrante de Estruturas fez no PC2, com a evidência correspondente. As páginas de Estruturas registram os responsáveis em conjunto; a divisão interna do trabalho foi informada pela coordenação da área em 17/10/2026 e também consta na [Autoavaliação do PC2](../Geral/autoavaliacao.md). Paulo Henrique Rossi de Borba, da Eletrônica, também consta como responsável pelas páginas, e Letícia Resende da Silva, de Software, publicou as páginas no repositório.

| Integrante | Papel | Contribuição no PC2 | Evidências |
| :--- | :--- | :--- | :--- |
| Giovana do Carmo Damasceno | Coordenador de Aeroespacial | Coordenação de Estruturas. Confecção das rodas, modelagem dos suportes e escrita das páginas de Estruturas do PC2. Compra do pack de bateria 3S3P | [Sistema de Propulsão](Sistema_de_Propulsão.md); [Projeto Mecânico](Projeto_Mecanico.md); [Custos](../Geral/custos.md); Divisão informada pela coordenação de Estruturas em 17/10/2026 |
| Fernanda Queiroz Sotero Caio | Aeroespacial | Corte e montagem da estrutura do chassi. Cotação dos materiais do chassi e das rodas na planilha de componentes | [Fabricação e Testes](Fabricação_e_Testes.md); planilha de componentes; Divisão informada pela coordenação de Estruturas em 17/10/2026 |
| Diego Baracho Rodovalho Varela | Aeroespacial | Modelagem em CAD e desenhos técnicos. Compra das 40 cantoneiras do chassi, em dois pacotes, com nota fiscal | [Projeto Mecânico](Projeto_Mecanico.md); [Custos](../Geral/custos.md); Divisão informada pela coordenação de Estruturas em 17/10/2026 |
| Matheus Marques Araujo | Aeroespacial | Simulação estrutural e desenhos técnicos | [Cálculo Estrutural](Cálculo_Estrutural.md); [Projeto Mecânico](Projeto_Mecanico.md); Divisão informada pela coordenação de Estruturas em 17/10/2026 |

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
| 1.1 | 17/10/2026 | Inclusão da tabela de contribuições da equipe de Estruturas no PC2, com a divisão do trabalho informada pela coordenação da área | Arthur Carvalho Leite |
