# Fuga de Borda e Quedas

- **Ponto de Controle:** PC3
- **Área:** Software
- **Frente:** Integração (estratégia de borda)
- **Responsável:** Diego Sousa Leite

## Introdução

A regra mais importante da prova é **não cair**. A caixa tem de sair da arena, mas o robô não pode sair junto em nenhum momento. Por isso, a fuga de borda virou o centro do trabalho de software no PC3.

Esta página explica como a fuga funciona no firmware, como ela mudou ao longo do PC3, por que o robô ainda caiu nos testes de 19/11 e como a estrutura nova resolveu as quedas. Os dados de cada luta estão em [Testes de Integração na Arena](testes-na-arena.md).

## Como a fuga funciona

### Sensores e geometria

Os 4 TCRT5000 ficam nos cantos do chassi, olhando para o chão (Figura 1). Cada um diz só "branco" ou "preto".

<p align="center"><strong>Tabela 1: Medidas que importam para a fuga.</strong></p>

| Medida | Valor | Por que importa |
| :-- | :-- | :-- |
| Robô | 19,4 × 19,7 cm (Fusion) | Quase do tamanho da faixa branca (20 cm) |
| Sensores entre os lados | 17,8 cm | — |
| Sensores entre frente e trás | 12,6 cm | **Cabem inteiros na faixa**: o robô pode ficar com os 4 sensores no branco |
| Sensores da frente até a ponta da pá | 6,2 cm | Quando a frente vê branco, a pá já entrou 6,2 cm na faixa |
| Raio da quina girando no lugar | ~14 cm (diagonal de 27,6 cm) | A partir do preto, girar é seguro (14 < 20 cm). **Em cima da faixa, girar joga a quina para fora** |
| Pá no empurrão | ~1 cm da beirada quando a traseira toca o branco | O empurrão pode ir até a traseira ver branco |

<p align="center">Fonte: autoria própria, com as medidas do CAD no Fusion.</p>

<figure markdown>
  ![Posição dos sensores de borda](assets/fuga-borda/sensores-de-borda.png)
  <figcaption>Figura 1: Os sensores de borda ficam a 17,8 cm entre os lados e 12,6 cm entre frente e trás; os da frente estão 6,2 cm atrás da ponta da pá. Aqui só o FE está no branco (FRENTE_ESQ). Fonte: autoria própria, da página da fuga de borda.</figcaption>
</figure>

### Do sensor ao plano de fuga

O caminho é o mesmo do PC2 ([Sensor de Borda](../../PontoDeControle_02/Software/sensor-de-borda.md)): as 16 combinações dos 4 sensores viram um `LadoBorda` (frente, trás, lados, cantos ou `INCONSISTENTE`), e a classe `ManobraFuga` escolhe um **plano**, que é uma sequência de passos com tempo fixo. A Tabela 2 mostra os planos da versão final (tag `v1.0-fit`); eles não mudaram desde o `ce483ec` de 23/11.

<p align="center"><strong>Tabela 2: Planos de fuga na versão do robô.</strong></p>

| Borda vista | Manobra |
| :-- | :-- |
| Frente (FE e FD) | Freio de 20 ms → ré de 500 ms a 100% → giro de 1 200 ms a 100% |
| Canto da frente (FE ou FD) | Ré em curva de 500 ms → giro de 800 ms |
| Lado (FE e TE, ou FD e TD) | Giro de 800 ms para dentro → avanço de 200 ms |
| Trás (TE e TD) | Avanço de 200 ms |

<p align="center">Fonte: autoria própria, com base em `config.h` e `manobra_fuga.cpp`.</p>

Regras que valem para todos os planos:

- **Fuga repetida cresce.** Se a mesma região da borda aparece de novo em até 3 s, a ré cresce 50%, até 2 vezes. Um canto conta para os dois lados (!71).
- **Memória do primeiro lado.** O lado que tocou o branco primeiro manda, mesmo que outro sensor acenda no meio da manobra (!67).
- **Empurrão no branco.** Com o alvo colado (≤ 95 mm) desde o preto, o robô continua empurrando com a frente no branco, sem tempo máximo, até a traseira tocar o branco.
- **"Passou da beirada".** Fora da tábua o TCRT lê **preto**, igual à arena. Por isso, quando um sensor da ponta que vai na frente passa de branco para preto, o firmware marca aquela ponta como "fora" e não anda mais para ela. Essas marcas aparecem no log como `fora FE.. FD.. TE.. TD..`.
- **500 ms sem atacar** depois da fuga, para o robô não voltar direto à mesma borda.
- **Parada de segurança** se os 4 sensores ficarem no branco por 15 s.

### Material visual da fuga

A fuga foi desenhada numa página interativa e num modelo 3D, com as medidas do Fusion, atualizados para a versão final do firmware (tag `v1.0-fit`). As figuras abaixo são capturas dessa página e do 3D; os originais estão na Tabela 3.

<p align="center"><strong>Tabela 3: Material visual da fuga de borda.</strong></p>

| Material | Conteúdo |
| :-- | :-- |
| [Página da fuga (HTML)](assets/fuga-borda/fuga-borda.html) | Onde ficam os sensores, as 16 leituras e a fuga de cada uma, os 6 cenários de empurrão, a tabela de planos e tempos e as regras de beirada |
| [Página da fuga (PDF)](assets/fuga-borda/fuga-borda.pdf) | A mesma página, para imprimir ou anexar |
| [Fuga em 3D](assets/fuga-borda/fuga-3d.html) | 27 cenas de fuga e de empurrão num modelo 3D que pode ser girado e tocado passo a passo (abre no navegador) |

<p align="center">Fonte: autoria própria.</p>

#### As 16 leituras

Cada combinação dos 4 sensores vira uma leitura e um plano. Na Figura 2, cada linha é uma sequência: o momento em que os sensores tocam o branco (quadradinhos laranja) e a posição depois de cada passo da fuga. O contorno azul é a posição anterior e a linha pontilhada, o caminho.

<figure markdown>
  ![As 16 leituras dos sensores de borda e a fuga de cada uma](assets/fuga-borda/prints/casos.png)
  <figcaption>Figura 2: As 16 leituras dos 4 sensores e a fuga de cada uma, passo a passo. Amarelo: 3 sensores no branco (vale o canto que sobrou no preto); vermelho: leitura que uma linha reta não produz. Fonte: autoria própria.</figcaption>
</figure>

#### Empurrões

Empurrando ou sendo empurrado, quem decide é a borda e a distância do adversário. A Figura 3 mostra os 6 cenários, cada um em três momentos.

<figure markdown>
  ![Seis cenários de empurrão](assets/fuga-borda/prints/empurroes.png)
  <figcaption>Figura 3: Seis cenários de empurrão. Nosso robô é o cinza com a frente branca; o adversário é o quadrado escuro com a faixa verde. No último, ele nos empurra de volta: a frente sai do branco e marca beirada mesmo com ele colado; o robô foge de ré e a trava limpa a marca. Fonte: autoria própria.</figcaption>
</figure>

#### Planos e tempos

<figure markdown>
  ![Tabela completa de planos e tempos](assets/fuga-borda/prints/tabela.png)
  <figcaption>Figura 4: O plano, os tempos e o motivo de cada leitura (tempos da primeira fuga; toda fuga de frente começa com freio de 20 ms, ou 150 ms se vinha do ataque a 100%). Fonte: autoria própria.</figcaption>
</figure>

#### Durante a fuga e regras de beirada

<figure markdown>
  ![Regras durante a fuga](assets/fuga-borda/prints/durante.png)
  <figcaption>Figura 5: O que muda o plano no meio da fuga. Na fuga repetida na mesma borda, só a ré e o avanço crescem, até 2×; o giro não cresce. Fonte: autoria própria.</figcaption>
</figure>

<figure markdown>
  ![Regras de beirada da versão final](assets/fuga-borda/prints/hoje.png)
  <figcaption>Figura 6: Empurrar no branco e passar da beirada, na versão final do firmware. Fonte: autoria própria.</figcaption>
</figure>

#### A fuga em 3D

<div class="grid" markdown style="grid-template-columns: repeat(2, 1fr)">

![FE + FD: chega de frente](assets/fuga-borda/prints/3d-fe_fd.png)

![FE + FD + TE: chegou num canto](assets/fuga-borda/prints/3d-canto3.png)

![Nós empurramos e ele cai](assets/fuga-borda/prints/3d-p1.png)

![Ele nos empurra de volta na faixa](assets/fuga-borda/prints/3d-p6.png)

</div>

<p align="center">Figura 7: Quatro cenas do 3D: chegando de frente na borda, chegando num canto, nós empurrando o adversário para fora e ele nos empurrando de volta na faixa. O quadro no alto mostra os 4 sensores e a leitura daquele instante. Fonte: autoria própria.</p>

## Como a fuga mudou no PC3

<p align="center"><strong>Tabela 4: Evolução da fuga de borda no PC3.</strong></p>

| Data | MR | Mudança | Motivo |
| :-- | :-- | :-- | :-- |
| 11/11 | [!67](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/67) | Ré de 300 → 500 ms; giros dobrados; memória do primeiro lado; parada só com os 4 brancos por 15 s | A fuga era fraca e o robô saía pouco da faixa |
| 13/11 | [!69](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/69) | Giro da fuga a 100%; giro de frente de 2 para 3 × 180°; fuga repetida cresce 50%; empurrão no branco com alvo colado | Na arena, a fuga repetida no mesmo canto não crescia |
| 18/11 | [!71](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/71) | Trava de lado (canto conta para os dois lados); empurrão no branco só a ≤ 95 mm; 500 ms sem atacar depois da fuga | O laço "ataque → fuga → ataque" na mesma borda, de 10 s ou mais |
| 19/11 | [!72](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/72) | "Passou da beirada"; empurrão no branco sem tempo máximo; só quem já estava colado no preto empurra no branco; fuga repetida cresce só a ré, até 2× | A queda das 16:29 e o robô preso 7 s girando num canto (18:20) |

<p align="center">Fonte: autoria própria, com base nos merge requests do repositório software.</p>

## As quedas de 19/11

Com a arena vazia, o robô caiu em quase toda luta a partir das ~18:30. A Tabela 5 junta todas as quedas, e a Tabela 6 mostra as manobras testadas para corrigi-las.

<p align="center"><strong>Tabela 5: As quedas de 19/11.</strong></p>

| Queda | Situação | Vídeo |
| :-- | :-- | :-: |
| 16:29 | Seguindo um alvo logo depois da beirada, chegou torto na quina | 08 e 09 em [Testes na Arena](testes-na-arena.md#videos) |
| ~18:30 e ~18:45 (3 lutas) | Canto, 3–4 sensores no branco, girando no lugar e trocando de plano | sem vídeo (só o log) |
| 18:58 | Ré em linha reta com a traseira já fora (regra nova, revertida) | Vídeo 1 |
| 19:06 | Canto, frente pendurada, roda presa na ré; a marca de beirada foi apagada e ele avançou | Vídeo 2 |
| 19:14 | Deitado ao longo da faixa, 2 sensores piscando, 27 s indo e voltando | Vídeo 3 |
| 19:24 | Ataque falso, depois girando em cima da faixa | Vídeo 4 |
| 19:31 | Ataque falso num canto, fuga de 13 s trocando de plano | Vídeo 5 |

<p align="center">Fonte: autoria própria, com base nos logs gravados na placa e nos vídeos.</p>

<div class="videos" markdown="0">
<figure class="video-vertical">
<iframe src="https://drive.google.com/file/d/1fSc-TTiHdTxG4hVH8C9ZyrWcpXBNrx91/preview" allow="autoplay; fullscreen" allowfullscreen loading="lazy" title="Vídeo 1"></iframe>
<figcaption><strong>Vídeo 1:</strong> 19/11, 18:58: cai de ré, deitado na faixa (últimos ~12 s). <a href="https://drive.google.com/file/d/1fSc-TTiHdTxG4hVH8C9ZyrWcpXBNrx91/view" target="_blank">Abrir no Drive</a></figcaption>
</figure>
<figure class="video-vertical">
<iframe src="https://drive.google.com/file/d/1K9ZOB8oANdP3F46LS5tNqROtS70ctoH4/preview" allow="autoplay; fullscreen" allowfullscreen loading="lazy" title="Vídeo 2"></iframe>
<figcaption><strong>Vídeo 2:</strong> 19/11, 19:06: cai na quina, com a frente pendurada (últimos ~12 s). <a href="https://drive.google.com/file/d/1K9ZOB8oANdP3F46LS5tNqROtS70ctoH4/view" target="_blank">Abrir no Drive</a></figcaption>
</figure>
<figure class="video-vertical">
<iframe src="https://drive.google.com/file/d/1WdG76xpdgQ2wo6g3lzD2kzMc5I8RFhrH/preview" allow="autoplay; fullscreen" allowfullscreen loading="lazy" title="Vídeo 3"></iframe>
<figcaption><strong>Vídeo 3:</strong> 19/11, 19:14: 27 s indo e voltando deitado na faixa, até cair (últimos ~14 s). <a href="https://drive.google.com/file/d/1WdG76xpdgQ2wo6g3lzD2kzMc5I8RFhrH/view" target="_blank">Abrir no Drive</a></figcaption>
</figure>
<figure class="video-vertical">
<iframe src="https://drive.google.com/file/d/1hUthqFEHxVELC4LlVAUdSMKjkr9Wn60U/preview" allow="autoplay; fullscreen" allowfullscreen loading="lazy" title="Vídeo 4"></iframe>
<figcaption><strong>Vídeo 4:</strong> 19/11, 19:24: ataque falso e queda girando em cima da faixa (final). <a href="https://drive.google.com/file/d/1hUthqFEHxVELC4LlVAUdSMKjkr9Wn60U/view" target="_blank">Abrir no Drive</a></figcaption>
</figure>
<figure class="video-vertical">
<iframe src="https://drive.google.com/file/d/1ECuoz0XqlPIQx4gaRO4SQua7BrWMzTxk/preview" allow="autoplay; fullscreen" allowfullscreen loading="lazy" title="Vídeo 5"></iframe>
<figcaption><strong>Vídeo 5:</strong> 19/11, 19:31: ataque falso num canto, fuga longa e queda (final). <a href="https://drive.google.com/file/d/1ECuoz0XqlPIQx4gaRO4SQua7BrWMzTxk/view" target="_blank">Abrir no Drive</a></figcaption>
</figure>
</div>

### O padrão de toda queda

Juntando os logs e os vídeos, todas as quedas seguem o mesmo caminho:

```mermaid
flowchart TD
    A["Ataque falso a 100%<br/>(a faixa vista como alvo)<br/>ou busca raspando na faixa"] --> B["Entra fundo e torto na faixa,<br/>muitas vezes num canto"]
    B --> C["Fuga de tempo fixo e grande:<br/>ré de 500 ms a 100% anda ~30–40 cm,<br/>giro de 1 200 ms nunca medido em graus"]
    C --> D["Rodas patinam ao inverter<br/>de +100% para −100%"]
    C --> E["Sensor em cima da divisa pisca 1/0<br/>a cada 10–300 ms e recomeça a fuga<br/>com outro plano"]
    D --> F["Gira atravessado nas duas faixas<br/>ou vai e volta deitado na faixa"]
    E --> F
    F --> G["Fora da tábua o TCRT lê preto:<br/>o robô não sabe que uma ponta já saiu"]
    G --> H(["Uma quina sai da tábua: queda"])
```

<p align="center">Figura 8: O caminho comum das quedas de 19/11. Fonte: autoria própria.</p>

1. **O ataque falso leva o robô à faixa, e a toda.** O "alvo" é a própria faixa, a 10–30 cm bem na frente, e abaixo de 30 cm o firmware libera 100%. Dos 113 ataques falsos do dia, 82 terminaram na borda. Num canto há branco em dois lados, o que favorece ataque falso para dentro dele: das 7 quedas analisadas, 4 foram em canto e 3 com o robô deitado ao longo da faixa.
2. **A fuga é "às cegas", grande demais e a 100%.** A ré de 500 ms anda mais que a faixa de 20 cm. Num canto, a traseira bate na outra faixa, a ré é cortada e o robô gira atravessado. O giro de "3 × 180°" usa um tempo medido a 70%, mas roda a 100%, e nunca foi medido com 4 rodas.
3. **A roda patina.** Inverter de 100% para −100% de uma vez, num piso liso, faz a ré andar no tempo mas não no chão. Pode ser a "roda presa" das 19:06.
4. **O sensor pisca na divisa.** Um sensor bem em cima da divisa branco/preto alterna 1 e 0. O trecho do log de 19:24 abaixo mostra o TD piscando a cada 10–20 ms, enquanto o FD já está marcado como "fora":

    ```text
    I (28932) Robo: bordas FE1 FD0 TE1 TD1 | fora FE0 FD1 TE0 TD0 | motores 100 -100
    I (28941) Robo: bordas FE1 FD0 TE1 TD0 | fora FE0 FD1 TE0 TD0 | motores 100 -100
    I (28959) Robo: bordas FE1 FD0 TE1 TD1 | fora FE0 FD1 TE0 TD0 | motores 100 -100
    I (28982) Robo: bordas FE1 FD0 TE1 TD0 | fora FE0 FD1 TE0 TD0 | motores 100 -100
    I (29001) Robo: bordas FE1 FD0 TE1 TD1 | fora FE0 FD1 TE0 TD0 | motores 100 -100
    ```

    Cada piscada podia recomeçar a fuga com outro plano: ré, avanço, ré...

5. **Fora da tábua o sensor lê preto.** A regra "passou da beirada" é um palpite feito com o histórico do sensor, e ela erra justamente nos casos confusos: canto, deitado, piscando, roda presa.

**Chegando reto, devagar e longe do canto, a fuga resolve em ~1,5 s.** O problema não é a fuga em si, mas a situação em que o ataque falso e a velocidade colocam o robô.

### O que foi tentado em 19/11

Foram quatro tentativas, uma atrás da outra, com uma luta entre cada uma. A Tabela 6 mostra o resultado.

<p align="center"><strong>Tabela 6: Mudanças na fuga testadas em 19/11.</strong></p>

| Mudança | Resultado na arena | Destino |
| :-- | :-- | :-- |
| Fuga repetida no mesmo canto: o giro deixou de crescer, só a ré | Parou de ficar 7 s girando no canto | Na `main` (!72) |
| Canto: trocar o giro por ré ou avanço reto; filtro de 30 ms branco → preto; nunca andar para a ponta marcada "fora" | **Piorou:** caiu de ré às 18:58 (marca falsa e traseira fora sem marca) | Revertida |
| A trava não apaga a marca da frente enquanto a traseira está no branco; alvo colado logo depois da fuga não ataca | Os testes com o log passaram; na arena caiu de outro jeito (19:14) | Fora da `main` |
| O giro da fuga não é cortado por um sensor piscando | Acabou o vaivém de 27 s, mas caiu girando em cima da faixa (19:24) | Fora da `main` |
| Na busca, alvo a menos de 30 cm não começa o ataque | Não chegou a ser testada na arena | Fora da `main` |

<p align="center">Fonte: autoria própria.</p>

As mudanças que ficaram de fora foram guardadas como *patches*, para voltar se precisar. Em 23/11, a versão que mais aguentou na arena (`58d7dd6`) foi para a `main` no [!72](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/72), e o [!73](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/73) voltou a busca para "anda e varre" (60/70%) no lugar do arco a 100%.

## Depois da estrutura nova

A estrutura nova (26/11), com os sensores de inimigo inclinados para cima, tirou a causa principal das quedas: o ataque falso na faixa. Com ela, o robô foi **reensaiado na arena em todas as situações, inclusive canto e deitado na faixa, e não caiu**, com a fuga da Tabela 2. Na apresentação de 27/11, na arena, o robô funcionou bem. Em 01/12, a versão final (tag `v1.0-fit`, com o passo da busca de 1300 ms) foi testada de novo na arena, sem quedas.

## Referências

1. GRUPO 03. *Firmware do Robô de Sumô (repositório `software`).* Componentes `sensor_borda` e `robo` (`manobra_fuga.cpp`). Disponível em: [repositório software](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software).
2. GRUPO 03. *Sensor de Borda (PC2)* e *Estratégia de Combate v1 (PC2).* Disponível em: [Sensor de Borda](../../PontoDeControle_02/Software/sensor-de-borda.md) e [Estratégia de Combate v1](../../PontoDeControle_02/Software/estrategia-de-combate-v1.md).
3. UNIVERSIDADE DE BRASÍLIA. *Desafio: Sumô de Robôs.* Disponível em: [Regras do Desafio](https://drive.google.com/file/d/1H4QkGsBP4QyENfuXMokvxSG20EZYApXl/view?usp=sharing).

## Histórico de Versões

<p align="center"><strong>Tabela 7: Histórico de versões.</strong></p>

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 24/11/2026 | Criação da página: fuga de borda e análise das quedas de 19/11 | Diego Sousa Leite |
| 1.1 | 01/12/2026 | Versão do robô atualizada para a `main` em `85eed6d` | Diego Sousa Leite |
| 1.2 | 01/12/2026 | Reensaio com a estrutura nova: o robô não caiu; propostas e medições planejadas retiradas | Diego Sousa Leite |
| 1.3 | 01/12/2026 | Página da fuga, PDF e 3D atualizados para a versão final; capturas da página e do 3D (Figuras 2 a 7) | Diego Sousa Leite |
| 1.4 | 01/12/2026 | Tag `v1.0-fit` e teste final de 01/12 | Diego Sousa Leite |

<p align="center">Fonte: autoria própria.</p>
