# Estruturas: Fabricação

## 7 Fabricação

Concluída a modelagem, as peças da estrutura e as rodas foram fabricadas.

### 7.1 Chassi

Inicialmente, foi fabricado um protótipo para a realização de testes preliminares. Após a avaliação dos resultados, uma segunda estrutura foi fabricada em ACM preto, com o objetivo de constituir a versão definitiva do robô. Entretanto, durante essa etapa, foram identificados os dois problemas mencionados anteriormente, tornando necessária a fabricação de uma nova estrutura, com as devidas modificações.

As peças que compõem a estrutura do chassi foram cortadas por meio de uma fresadora CNC, conforme ilustrado na Figura 7.

<img src="../imagens/figura7.png" alt="Fresadora CNC cortando uma chapa de ACM com película amarela, com os recortes das janelas já abertos e cavacos sobre a mesa" style="display:block; margin:0 auto; width:100%; max-width:640px; aspect-ratio:16/10; object-fit:contain">

<p align="center"><strong>Figura 7: Processo de corte na fresadora</strong></p>


Para a montagem do chassi, foram utilizados parafusos M4, porcas e cantoneiras. Após a instalação de todos os componentes eletrônicos e da bateria, a massa total do robô ficou bem abaixo do limite de 3 kg. Essa condição prejudicou o desempenho durante os testes nos quais o robô precisava empurrar cargas. Para contornar esse problema, foi adicionado um lastro de aço de 400 g, constituído por uma peça de geometria em forma de anel.

Devido ao cronograma do projeto e à integração com a equipe de eletrônica, que já possuía circuitos montados no protótipo de ACM preto, não foi possível registrar uma fotografia do chassi isolado. Dessa forma, a Figura 8 apresenta a estrutura em sua configuração final, com os componentes eletrônicos e o lastro já instalados em seu interior.

<img src="../imagens/figura8.png" alt="Robô montado em vista isométrica: rampas de alumínio na frente, painéis de ACM preto com cantoneiras vermelhas, dissipadores dos drivers e botão vermelho no topo" style="display:block; margin:0 auto; width:100%; max-width:640px; aspect-ratio:16/10; object-fit:contain">

<p align="center"><strong>Figura 8: Robô pronto</strong></p>


No PC1 e no PC2, a massa do robô foi estimada e apresentada em tabelas. No PC3, essa estimativa foi dispensada, pois a massa real do robô já foi medida e é igual a 2573 g, como visto na Figura 9.

<img src="../imagens/figura9.png" alt="Robô completo sobre uma balança de cozinha cujo visor marca 2573 g" style="display:block; margin:0 auto; width:100%; max-width:640px; aspect-ratio:16/10; object-fit:contain">

<p align="center"><strong>Figura 9: Massa do robô pronto na balança (2573 g)</strong></p>


### 7.2 Rodas

As rodas foram fabricadas por meio do processo de moldagem de silicone. Como o procedimento adotado foi o mesmo para todas as rodas, esta seção apresenta apenas a fabricação de uma delas, a fim de evitar repetições e proporcionar maior fluidez à descrição.

Inicialmente, foi desenvolvido e fabricado um molde em PLA, cuja geometria é apresentada na Figura 10. Suas dimensões foram definidas de modo a produzir rodas com diâmetro externo de 55 mm e largura de 20 mm.

<img src="../imagens/figura10.png" alt="Modelo CAD do molde da roda: cilindro aberto com fundo vazado e pino central para posicionar o cubo" style="display:block; margin:0 auto; width:100%; max-width:640px; aspect-ratio:16/10; object-fit:contain">

<p align="center"><strong>Figura 10: Modelo CAD do molde das rodas</strong></p>


Após a impressão do molde em PLA, o cubo da roda foi posicionado em seu interior. Essa peça corresponde ao elemento central responsável pela conexão entre a roda e o eixo do motor. O modelo CAD desenvolvido para o cubo foi apresentado na Figura 5, sendo a peça preta central, enquanto a peça após a impressão é mostrada na Figura 11. O cubo foi fabricado por impressão 3D utilizando PETG.

<img src="../imagens/figura11.png" alt="Cubo da roda impresso em PETG preto, com dentes radiais em forma de T e furo central para o eixo" style="display:block; margin:0 auto; width:100%; max-width:640px; aspect-ratio:16/10; object-fit:contain">

<p align="center"><strong>Figura 11: Cubo da roda traseira</strong></p>


Com o molde e o cubo devidamente fabricados, iniciou-se o processo de preparação e moldagem do silicone. Os materiais e equipamentos utilizados durante essa etapa são apresentados na Figura 12.

<img src="../imagens/figura12.png" alt="Materiais sobre a mesa: balança, colher descartável, pincel, saco com o silicone, molde em PLA, cubo da roda, recipiente e frascos dos componentes" style="display:block; margin:0 auto; width:100%; max-width:640px; aspect-ratio:16/10; object-fit:contain">

<p align="center"><strong>Figura 12: Materiais e componentes utilizados na fabricação da roda. Da direita para a esquerda e de cima para baixo: componente A do silicone, vaselina, componente B (catalisador), pincel, colher descartável, recipiente descartável, balança, cubo da roda e molde em PLA.</strong></p>


Inicialmente, com o auxílio de um pincel, foi aplicada uma fina camada de vaselina sobre as superfícies internas do molde. A vaselina foi utilizada como agente desmoldante, com o objetivo de reduzir a aderência do silicone ao PLA e, consequentemente, facilitar a retirada da roda após o processo de cura. Em seguida, o cubo da roda foi encaixado no elemento de posicionamento central do molde, conforme apresentado na Figura 13. Esse posicionamento garante que o cubo permaneça centralizado durante o preenchimento do molde com silicone.

<img src="../imagens/figura13.png" alt="Cubo preto encaixado no centro do molde branco de PLA, antes do preenchimento" style="display:block; margin:0 auto; width:100%; max-width:640px; aspect-ratio:16/10; object-fit:contain">

<p align="center"><strong>Figura 13: Cubo da roda e molde</strong></p>


Para a preparação do silicone, foram utilizados 30 g do componente A e 0,6 g do componente B, correspondente ao catalisador, seguindo a proporção recomendada pelo fabricante. Os componentes foram misturados até a obtenção de uma mistura homogênea. Posteriormente, o silicone foi despejado cuidadosamente no molde, procurando minimizar a incorporação e o aprisionamento de bolhas de ar durante o preenchimento. O molde preenchido é apresentado na Figura 14.

<img src="../imagens/figura14.png" alt="Molde preenchido com silicone translúcido envolvendo os dentes do cubo preto" style="display:block; margin:0 auto; width:100%; max-width:640px; aspect-ratio:16/10; object-fit:contain">

<p align="center"><strong>Figura 14: Molde com silicone</strong></p>


Após o preenchimento, o conjunto permaneceu em repouso por aproximadamente 24 h, período destinado à cura do silicone. Ao término desse intervalo, a roda foi retirada do molde.

Todas as rodas foram fabricadas da mesma maneira, e o resultado final está na Figura 15. Nela, aparecem as rodas dianteiras, que foram posteriormente retiradas do projeto. Foram fabricadas rodas extras para termos uma margem de segurança.

<img src="../imagens/figura15.png" alt="Quatro rodas de silicone cinza já desmoldadas: duas com rolamento no centro, que eram as rodas dianteiras livres, e duas motrizes com cubo preto" style="display:block; margin:0 auto; width:100%; max-width:640px; aspect-ratio:16/10; object-fit:contain">

<p align="center"><strong>Figura 15: Rodas do robô</strong></p>

## Histórico de Versões

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 04/12/2026 | Criação da página | Letícia Resende da Silva |
| 1.1 | 04/12/2026 | Título da página, texto alternativo das figuras e revisão ortográfica | Arthur Carvalho Leite |
