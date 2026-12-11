# 6 Massa e Lista de Compras

## 6.1 Estimativa de Massa

As massas das chapas foram calculadas a partir da área líquida de cada peça no modelo CAD (contorno menos furos e recortes), multiplicada pela massa por área do material: ACM de 3 mm (1,27 g/cm³, ou 0,38 g/cm²) e alumínio 5052 de 1,5 mm (2,68 g/cm³, ou 0,40 g/cm²). As rodas (39 g cada traseira e 48 g cada dianteira, com rolamentos) e a bateria (420 g) foram pesadas. Os suportes e as cantoneiras impressos não estão no modelo CAD e foram estimados (†), com PETG (1,27 g/cm³). Parafusos, porcas e rolamentos usam aço (7,85 g/cm³). Os motores e a eletrônica são valores de catálogo, com incerteza da ordem de ± 10%.

| Conjunto | Material | Massa (g) | 
| :--- | :--- | ---: | 
| Painel lateral direito | ACM 3 mm | 22 | 
| Painel lateral esquerdo | ACM 3 mm | 22 | 
| Assoalho | ACM 3 mm | 105 | 
| Painel superior | ACM 3 mm | 40 | 
| Plataforma intermediária | ACM 3 mm | 34 | 
| Painel traseiro | ACM 3 mm | 56 | 
| Rampa superior | Al 5052, 1,5 mm | 65 | 
| Rampa inferior | Al 5052, 1,5 mm | 24 | 
| Suportes do motor (2 ×) (estimado) | PETG preto | 50 | 
| Suportes da roda livre (2 ×) (estimado) | PETG preto | 20 | 
| Suportes do sensor de distância (3 ×) (estimado) | PETG | 9 | 
| Rodas motrizes (2 ×) | PETG e borracha de silicone | 78 | 
| Rodas livres (2 ×) | PETG, borracha de silicone e rolamentos 626ZZ | 96 | 
| Motores (2 ×) | --- | 630 | 
| Bateria | --- | 420 | 
| PCI, drivers, sensores e cabeamento | --- | 190 | 
| Cantoneiras (38 ×) (estimado) | PETG preto | 52 | 
| Adesivo epóxi (estimado) | epóxi bicomponente | 5 | 
| Parafusos M4 (86 × 10 mm e 10 × 16 mm) | aço | 178 | 
| Porcas M4 (96 ×, normais e autotravantes) | aço | 86 | 
| Parafusos e porcas da eletrônica (28 conjuntos) | aço | 31 | 
| **Total** |  | **2213** | 
| **Margem até o limite de 3000 g (lastro disponível)** |  | **787** | 

<small>Estimativas: suportes impressos pelo volume aproximado das peças; cantoneiras impressas com abas de 15 × 15 mm (32 un) e 20 × 20 mm (6 un), largura de 12 e 15 mm, parede de 3 mm e preenchimento total; adesivo epóxi pela quantidade aplicada nas uniões. Parafusos M4 com cabeça Allen (1,8 g com 10 mm e 2,3 g com 16 mm) e porcas de 0,8 a 1,0 g; foram contados apenas os 96 conjuntos montados, não os comprados de reserva.</small>

## 6.2 Lista de compras

| Item | Especificação | Quantidade | Valor (R$) | 
| :--- | :--- | :--- | ---: | 
| ***Estrutura*** | | | |
| Chapa de ACM preto | 3 mm, peça de pelo menos 50 × 40 cm | 1 | 40* | 
| ***Rampa*** | | | |
| Chapa de alumínio 5052-H32 | 1,5 mm, peça de pelo menos 25 × 15 cm | 1 | 30* | 
| ***Impressão 3D e rodas*** | | | |
| Filamento PETG preto | 1,75 mm; cubos das rodas, suportes e cantoneiras (aprox. 180 g usados) | 1 kg | 74 | 
| Borracha de silicone | Shore A 30 | 1 kg | 80* | 
| Rolamento 626ZZ | 6 × 19 × 6 mm | 10 un | 50* | 
| ***Montagem*** | | | |
| Adesivo epóxi bicomponente | estrutura em U, cubos das rodas motrizes e suportes dos sensores | 23 g | 35 | 
| ***Fixação da estrutura*** | | | |
| Parafuso | M4 × 10 | 120 un | | 
| Parafuso | M4 × 16 | 10 un | | 
| Porca | M4, normal | 130 un | | 
| Porca | M4, autotravante com nylon | 130 un | | 
| ***Fixação da eletrônica (com porca)*** | | | |
| Parafuso M3 | furo Ø3 mm, sensores de borda | 4 un | | 
| Parafuso M3 | furo Ø3 mm, sensores de distância | 6 un | | 
| Parafuso M3 longo | furo Ø3,2 mm, driver | 8 un | | 
| Parafuso M2,5 | furo Ø2,9 mm, regulador | 2 un | | 
| Parafuso M2 | furo Ø2 mm, placas perfuradas | 8 un | | 
| Parafusos e porcas (estrutura e eletrônica), valor total pago | | | 60 | 
| **Total** | | | **369** | 

<small>* Valor estimado a partir de preços de referência de varejo; os demais são valores pagos ou de catálogo.</small>

**Origem das quantidades.** Os furos de 4 mm dos painéis no modelo CAD formam 38 pares em L, cada um correspondendo a uma cantoneira impressa com um parafuso em cada aba (76 parafusos). Somam-se os 4 furos de cada suporte do motor e de cada suporte da roda livre no assoalho (16 parafusos) e os 4 furos da rampa inferior, totalizando 96 parafusos M4 montados. Foram comprados 130 parafusos M4, com uma porca normal e uma autotravante para cada, deixando reserva para reposição. O comprimento de 10 mm cobre o painel de 3 mm, a aba da cantoneira e a porca; os de 16 mm são para os pontos com a base dos suportes impressos. Os parafusos da eletrônica seguem os furos das placas e sensores.

## Responsáveis

| Nomes |
|---|
| Giovana do Carmo |
| Fernanda Queiroz |
| Diego Baracho |
| Matheus Marques |
| Paulo Borba |

## Histórico de Versões

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 16/10/2026 | Criação da página | Letícia Resende da Silva |
| 2.0 | 17/10/2026 | Atualização da tabela | João Pedro Ferreira Moraes |