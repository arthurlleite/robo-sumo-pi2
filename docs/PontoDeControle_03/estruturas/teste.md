## 8 Testes

Para validar o funcionamento estrutural do carrinho em condições de combate foi feita uma simulação numérica no software *Ansys Mechanical*, com o intuito de validar a escolha do chassi e de seus materiais. A simulação consiste na aplicação de uma pressão frontal, que simula o impacto gerado pelo contato com o carrinho adversário.

Foi considerado que os dois carrinhos sofrem um colisão frontal, e que ambos possuíam uma velocidade de 1m/s em sentidos opostos, parando logo após a colisão. O tempo de colisão considerado foi de 0,005s. A escolha da velocidade de 1 m/s foi feita por ser maior que a velocidade do próprio carrinho, que é de 0,377 m/s, e como se desconhece a velocidade de seus possíveis adversários, é importante garantir uma margem de segurança considerável para a simulação, pois se ele resiste mesmo nessa condição crítica, ele certamente resistiria a impactos menores.

### 8.1 Malha

A malha utilizada é apresentada na Figura 16, enquanto a Tabela 5, fornece as principais características da malha.

**Tabela 5:** Parâmetros e características da malha utilizada na simulação.

| Parâmetro | Descrição / Valor |
|---|---|
| Tipo de Elemento | SOLID187 |
| Número de Elementos | 31127 |
| Número de Nós | 122303 |
| Tamanho Médio do Elemento | 3,0 mm |

<img src="../imagens/figura16.png" alt="Modelo CAD da roda motriz: banda externa de silicone em cinza claro e cubo central em PETG preto com dentes radiais de travamento e furo para o eixo do motor" style="display:block; margin:0 auto; width:100%; max-width:640px; aspect-ratio:16/10; object-fit:contain">

<p align="center"><strong>Figura 16: Malha utilizada na simulação numérica</strong></p>


A geometria foi gerada com o uso do cad já existe. Seu formato foi importado para o *Ansys* e nele a malha foi contruída.

### 8.2 Simulação

Com o impacto frontal dos carrinhos de 3kg, que possuíam uma quantidade de movimento de 3kg.m/s cada, é gerada uma força média de 600N pelo teorema do impulso, essa força que será distribuída por toda a parte frontal da rampa, que corresponde a uma área de $0{,}0216\ m^2$. Ou seja, a pressão resultante na rampa do carrinho equivaleria a 27,74 MPa, e este foi o valor aplicado na superfície durante a simulação.

Os valores de interesse para a simulação foram a tensão resultante e a deformação, pois se a tensão excede o limite de escoamento do alumínio, que é de 160MPa, o carrinho será danificado durante o combate, e se a deformação for grande, também poderá acabar danificando componentes eletrônicos internos a estrutura, sendo estabelecido o limite de deformação de 1cm.

Os resultados podem ser vistos nas Figuras 17 e 18.

<img src="../imagens/figura17.png" alt="Modelo CAD da roda motriz: banda externa de silicone em cinza claro e cubo central em PETG preto com dentes radiais de travamento e furo para o eixo do motor" style="display:block; margin:0 auto; width:100%; max-width:640px; aspect-ratio:16/10; object-fit:contain">

<p align="center"><strong>Figura 17: Deformação</strong></p>

<img src="../imagens/figura18.png" alt="Modelo CAD da roda motriz: banda externa de silicone em cinza claro e cubo central em PETG preto com dentes radiais de travamento e furo para o eixo do motor" style="display:block; margin:0 auto; width:100%; max-width:640px; aspect-ratio:16/10; object-fit:contain">

<p align="center"><strong>Figura 18: Tensão</strong></p>


Como pode ser visto nas imagens, a estrutura atende aos requisitos previstos de tensão e deformação, com a tensão máxima correspondendo a 125,82 MPa. Para a deformação, ela não passa de 1mm, sendo o suficiente para proteger o restante dos componentes internos da estrutura. Vale ressaltar que o ponto máximo de tensão veio em uma região próxima a um furo na rampa, o que significa que este pode estar agindo como concentrador de tensão.

## Histórico de Versões

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 04/12/2026 | Criação da página | Letícia Resende da Silva |