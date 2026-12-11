# Testes de Integração na Arena

- **Ponto de Controle:** PC3
- **Área:** Software
- **Frente:** Integração (testes no robô montado)
- **Responsável:** Diego Sousa Leite

## Introdução

No PC2, cada sensor foi testado num protótipo separado. No PC3, o firmware passou a rodar no **robô montado, na arena**. Esta página registra os testes de integração de **18 e 19/11/2026**: o que foi medido, o que se descobriu e o que mudou no código por causa disso.

O resumo: **em 18 e 19/11, com a estrutura antiga, os sensores funcionavam, mas o robô ainda caía sozinho, mesmo com a arena vazia.** As causas estão na seção [Lutas na arena vazia](#lutas-na-arena-vazia-1911-noite), e a análise de cada queda, em [Fuga de Borda e Quedas](fuga-de-borda-e-quedas.md). Com a estrutura nova (26/11), o robô foi reensaiado em todas as situações e não caiu.

Todos os logs citados foram gravados pela própria placa durante a luta, sem cabo, e estão em [Log na Placa e Diagnóstico](log-e-diagnostico.md#logs-de-1911).

## Contexto do teste

A Tabela 1 resume o robô e a arena usados nos testes.

<p align="center"><strong>Tabela 1: Robô e arena nos testes de 18 e 19/11.</strong></p>

| Item | Situação |
| :-- | :-- |
| Placa | ESP32-S3, ESP-IDF 5.5.5 |
| Chassi | **4 rodas** desde 18/11 (com 2 rodas o robô inclinava para a frente e os sensores de inimigo viam o chão), **rampa reta** e medidas do Fusion de 19,4 × 19,7 cm |
| Sensores de borda | 4 TCRT5000 nos cantos (FE, FD, TE, TD): 17,8 cm entre os lados e 12,6 cm entre frente e trás. Os da frente ficam 6,2 cm atrás da ponta da pá. No robô, **branco = nível baixo** |
| Sensores de inimigo | ESQ: VL53L1X bom. Meio: VL53L1X fraco (o módulo sempre leu mal e foi posto no meio de propósito). DIR: VL53L0X |
| Arena | Tábua de 2,20 m, área preta de 1,80 m e **faixa branca de 20 cm**. Fora da tábua é o piso, e lá o TCRT lê **preto**, porque não há reflexo |
| Prova | Achar uma caixa e empurrá-la para fora **sem cair em nenhum momento**. O robô começa em qualquer posição e orientação, sempre no preto. Não há tempo máximo. A luta de sumô é extra |

<p align="center">Fonte: autoria própria.</p>

## Linha do tempo das sessões

A Tabela 2 mostra as sessões na arena e o que cada uma mudou no firmware. As sessões de 11, 13 e 17/11 prepararam o terreno; as de 18 e 19/11 são o foco desta página.

<p align="center"><strong>Tabela 2: Sessões na arena no PC3.</strong></p>

| Data | O que aconteceu | O que mudou no firmware |
| :-- | :-- | :-- |
| 11/11 | Primeira fuga de borda no robô: a fuga era fraca e o robô saía pouco da faixa | [!67](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/67): ré de 300 para 500 ms, giro da fuga dobrado, memória do primeiro lado que tocou o branco e parada só com os 4 sensores no branco por 15 s |
| 13/11 | Fuga, empurrão e busca no robô | [!68](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/68) (VL53 a cada 33 ms) e [!69](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/69): giro da fuga a 100%, fuga repetida cresce 50%, empurrão no branco com o alvo colado e busca mais rápida (giro a 70%, avanço a 60%) |
| 17/11 | Rampa nova, reta | [!70](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/70): busca "anda reto e varre", alvo só vale confirmado por 60 ms e limiar de sinal de 512 kcps |
| 18/11 | Lutas, ataques a quem estava em volta da arena, troca para 4 rodas e quedas dos VL53 | [!71](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/71) (detalhes abaixo) |
| 19/11, tarde | Bancada dos sensores de inimigo na arena: cabos trocados, alcance e limiar por sensor | Pinos destrocados, limiar por sensor e filtro do chão no L0X |
| 19/11, noite | 13 lutas com a arena vazia e log gravado na placa | Várias mudanças seguidas na busca e na fuga. A versão que mais aguentou foi para a `main` em 23/11 ([!72](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/72)) |
| 23/11 | Volta da busca "anda e varre" | [!73](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/73): a busca em arco a 100% saiu |
| 26/11 | Estrutura nova, com os sensores de inimigo inclinados para cima | Motores religados com a polaridade invertida e cabos dos VL53 do meio e da direita trocados de novo: corrigidos no software ([!74](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/74)) |
| 27/11 | Apresentação do PC3 na arena, com a estrutura nova | O robô funcionou bem na demonstração |
| 01/12 | Teste final na arena, com a versão final | [!76](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/76): passo da busca de 600 para 1300 ms. **Sem quedas**. É a tag `v1.0-fit`, usada na FIT |

<p align="center">Fonte: autoria própria, com base nos merge requests do repositório software.</p>

## 18/11: lutas perdidas, 4 rodas e sensores caindo

### Lutas e arena vazia

Na noite de 18/11 (vídeos 1 a 5, na seção [Vídeos](#videos)), o robô lutou contra outro robô e também rodou sozinho na arena. Três problemas apareceram:

- **Atacava quem estava em volta da arena.** Sem adversário, o robô ia para a borda atrás das pessoas fora da tábua (Vídeo 1): os sensores de inimigo olhavam reto e enxergavam além da arena.
- **Não atacava o adversário onde ele estava.** A causa só foi achada no dia seguinte: os cabos do meio e da direita estavam trocados, e o robô achava que o adversário estava em outro lugar ([seção 19/11](#os-cabos-do-meio-e-da-direita-estavam-trocados)).
- **Não conseguiu empurrar o adversário** quando o achou (Vídeo 2).

### 2 rodas × 4 rodas

Com só as 2 rodas motrizes, o robô inclinava para a frente, a pá arrastava e os VL53 olhavam para o chão. A Tabela 3 mostra o efeito, com o robô **parado e a frente vazia**.

<p align="center"><strong>Tabela 3: Fantasmas dos sensores de inimigo com 2 e 4 rodas.</strong></p>

| Montagem | Tempo | Fantasmas | Quedas dos VL53 |
| :-- | :-: | :-- | :-: |
| 2 rodas, parado | ~1 min | ~470 leituras falsas, a 40–250 mm, nos 3 sensores | — |
| 4 rodas, parado | ~50 s | **0** | **0** |
| 4 rodas, rodando | 8 s | Nenhum ataque falso no meio da arena. Perto da borda, o ESQ "via" algo a 90–150 mm: a **faixa branca** | — |
| 4 rodas, caixa sendo movida | 27 s | Ataque contínuo a 40–85 mm, **sem perder o alvo** | 0 |

<p align="center">Fonte: autoria própria, com base no log do combate de 18/11.</p>

O grupo ficou com as 4 rodas: sem elas os sensores de inimigo não funcionam.

### VL53 perdendo energia

Quando um VL53 para de responder, o firmware pergunta quem responde no endereço de fábrica (0x29). Se o 0x29 responde, algum sensor **reiniciou**, o que indica queda de alimentação. Em 3,5 min de luta (17:37 a 17:40, ainda com 2 rodas), foram **21 quedas**, mostradas na Tabela 4.

<p align="center"><strong>Tabela 4: Quedas dos VL53 em 3,5 min (18/11).</strong></p>

| Quedas | ESQ | CENTRO | DIR | 0x29 |
| :-: | :-: | :-: | :-: | :-- |
| 5 | mudo | ok | ok | mudo |
| 3 | mudo | ok | ok | **responde (reiniciou)** |
| 3 | ok | ok | mudo | mudo |
| 2 | mudo | ok | mudo | mudo |
| 6 | mudo | mudo | mudo | mudo |
| 1 | mudo | mudo | mudo | **responde (reiniciou)** |
| 1 | ok | mudo | mudo | **responde (reiniciou)** |

<p align="center">Fonte: autoria própria, com base no log do combate de 18/11.</p>

- **O ESQ é o pior:** mudo em 17 das 21 quedas. A hipótese é mau contato no conector JST (VCC ou GND). Em 19/11 ele ainda caía, às vezes a cada ~2,5 s.
- Em 7 quedas os **3 caíram juntos**, uma delas com o robô parado, sem motor. Isso aponta para algo comum aos três (alimentação, chave ou barramento).
- Cada queda deixa o robô cego por ~0,5 s, enquanto o firmware religa o sensor. **O robô nunca travou:** a recuperação do I²C do [!61](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/61) (INT-12) funcionou na arena.
- **Depois, todos os conectores foram refeitos**, e todos os sensores foram retestados e funcionaram.

### O que entrou no !71

O [!71](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/71) (`0b34c2f`) juntou as correções da noite de 18/11:

- empurrão no branco só com o alvo a até **95 mm** (antes 150 mm), para não seguir um "alvo" que é a faixa;
- trava de lado na fuga: um canto conta para os dois lados, e a fuga repetida passa a crescer;
- **500 ms sem atacar** depois de uma fuga, porque o robô saía da fuga e atacava de novo a mesma borda;
- busca anda 600 ms (~30 cm) e varre 130 ms (~30°);
- sondagem do 0x29 quando um VL53 cai, para o log dizer se ele reiniciou;
- o script `ver-vl53.py`, para medir os sensores na bancada.

## 19/11, tarde: sensores de inimigo na bancada

Com o firmware de bancada e o `scripts/ver-vl53.py --sinais 1024,512,256`, os 3 VL53 foram medidos nos três limiares de sinal na mesma rodada. O alvo era um objeto preto fosco, em pé, com a face reta virada para o robô.

### Os cabos do meio e da direita estavam trocados

Os módulos tinham sido trocados de lugar (o L0X foi para a direita), mas os cabos de liga/desliga (XSHUT) ficaram nos pinos antigos. Tampando cada janela com o dedo, apareceu a troca da Tabela 5.

<p align="center"><strong>Tabela 5: Teste do dedo nas janelas dos VL53.</strong></p>

| Janela (vista por trás do robô) | Módulo | O software lia como | Correto |
| :-- | :-- | :-: | :-: |
| esquerda | VL53L1X (bom) | ESQ | ESQ |
| meio | VL53L1X (fraco) | **DIR** | CENTRO |
| direita | VL53L0X | **CENTRO** | DIR |

<p align="center">Fonte: autoria própria.</p>

**Efeito na luta:** com o adversário à direita, o robô achava que ele estava na frente e atacava reto, passando ao lado. É o que se vê nas lutas perdidas de 18/11. A correção foi no `config/pinos.h`: CENTRO passou para o XSHUT 38 e DIR para o 47.

### O que cada sensor vê

<p align="center"><strong>Tabela 6: Alcance de cada sensor de inimigo (objeto preto fosco, em pé).</strong></p>

| Distância | ESQ (L1X bom) | Meio (L1X fraco) | DIR (L0X) |
| :-- | :-- | :-- | :-- |
| 30 cm | Vê nos 3 limiares, sinal ~7 450 kcps | Só com limiar 256 (5 a 8 de 8 leituras), sinal ~690 | Vê, sinal ~585 |
| 50 cm | Vê nos 3, sinal ~4 500 | Não vê | Vê, sinal ~330 (perto do limite) |
| 74–80 cm | Vê nos 3, sinal ~1 700 (reto) ou ~920 (torto) | Não vê | Não vê (fora do alcance) |
| Frente vazia | Sem fantasma | Sem fantasma | Sem fantasma |

<p align="center">Fonte: autoria própria. Sinal do L1X em kcps; do L0X, em milésimos de MCPS.</p>

- O **ESQ** enxerga até 80 cm com folga. O caso no limite é o alvo escuro e torto (~920 kcps), que ficaria de fora com o limiar de 1 024 que estava no firmware.
- O **meio** só serve até ~30 cm.
- O **DIR** (L0X) alcança 50–55 cm, ou ~65–70 cm com o limite de sinal em 100.
- Com o alvo a 50 cm no centro, **ESQ e DIR veem juntos**. O firmware trata isso como alvo à frente (`ESQ_E_DIR`) e ataca reto, então o meio fraco faz pouca falta.

Daí saiu o **limiar por sensor**: 512 kcps no ESQ e 256 no meio. Para o L0X, o limite caiu para 100, com um **filtro do chão**: abaixo de 25 cm só vale leitura com sinal ≥ 250, porque os fantasmas do L0X ficaram perto (4–23 cm) e fracos (70–230).

### Objeto inclinado e leitura repetida

Uma superfície escura e lisa inclinada devolve pouca luz. "De ladinho", nenhum sensor via o objeto. A Tabela 7 mostra o DIR com um objeto inclinado a 50 cm.

<p align="center"><strong>Tabela 7: L0X com objeto inclinado a 50 cm.</strong></p>

| Limite do L0X | Objeto inclinado | Frente vazia |
| :-: | :-- | :-- |
| 250 (padrão) | Não vê (0–2 de 8) | Limpo |
| 100 | Vê a ~43 cm (8 de 8) | 1–4 de 8 leituras falsas |
| 50 | Vê a ~45 cm (8 de 8) | 2–4 de 8 leituras falsas |

<p align="center">Fonte: autoria própria.</p>

Para não atacar as leituras falsas do limite 100, uma leitura passou a valer só se a **anterior também foi boa e ficou a até 10 cm dela**. Com a frente vazia, as leituras soltas caíram de ~93 em 24 s (3 longas o bastante para virar ataque) para 3 em 17 s (nenhuma longa o bastante).

No firmware de combate (visor `scripts/ver-alvo.py`), o objeto inclinado a 50 cm foi lido como `ESQ_E_DIR` em ~98% do tempo, e o objeto reto a 80 cm, como `ESQ_E_DIR` ou `ESQ`. Nos dois casos o robô atacou.

## 19/11: a faixa branca vista como alvo

Os VL53 ficam a ~2 cm do chão, olhando reto. A parte de baixo do campo de visão (~27°) pega a faixa branca, que reflete muito. A Tabela 8 compara a faixa com objetos reais.

<p align="center"><strong>Tabela 8: Sinal da faixa branca e de objetos.</strong></p>

| Situação | ESQ (L1X) | Meio (L1X fraco) | DIR (L0X) |
| :-- | :-: | :-: | :-: |
| Objeto a 20 cm | 14 800 | 970 | 930 |
| Objeto a 15 cm | 18 400 | 2 760 | 2 550 |
| Objeto a 10 cm | 17 400 | 6 500 | 6 000 |
| Objeto inclinado a ~15 cm | 5 450 | ~500 (não vê) | 640 |
| **Faixa branca a 20 cm** | **5 650 (vê)** | 370 | **450 (vê)** |
| **Faixa branca a 15 cm** | **9 000 (vê)** | 880–1 100 (vê) | **690 (vê)** |

<p align="center">Fonte: autoria própria.</p>

**Pelo sinal não dá para separar a faixa do adversário inclinado** (5 650 contra 5 450 no ESQ). A saída testada foi o **recorte do campo (ROI)**: o VL53L1X deixa escolher quais pixels (SPADs) usar, e o firmware passou a usar só a **metade de cima** (16 × 8, centro no SPAD 60).

<p align="center"><strong>Tabela 9: Efeito do recorte (metade de cima).</strong></p>

| Com o recorte | ESQ | Meio |
| :-- | :-- | :-- |
| Faixa a 15 cm | Não vê | Não vê |
| Objeto a 15 / 30 / 50 / 80 cm | Vê (sinal 11 900 / 5 050 / 1 650 / 820) | Só até ~20 cm |
| Objeto inclinado a ~20 cm | Vê (2 700) | Não vê |

<p align="center">Fonte: autoria própria.</p>

O recorte resolve o ESQ, mas o sinal cai a ~1/3. O **L0X não tem recorte** e continua vendo a faixa a 20–30 cm, e o meio ainda a vê a ~10–15 cm.

!!! note "Decisão do grupo"
    A estrutura vai mudar, com os **sensores de inimigo inclinados para cima**, para não verem nem o chão nem a faixa. O trabalho de software nos sensores de inimigo foi pausado até a estrutura nova ficar pronta.

    A estrutura nova chegou em 26/11. Com ela, o robô foi reensaiado na arena em todas as situações, inclusive as que o derrubavam em 19/11, e não caiu. Ela foi usada na apresentação de 27/11, onde o robô funcionou bem. Com ela, os módulos dos VL53 mudaram de lugar outra vez, e o software foi acertado pelo mesmo teste do dedo ([!74](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/74)).

## Lutas na arena vazia (19/11, noite)

Foram 13 lutas **sem adversário**: todo "ataque" é falso. A cada luta, uma mudança de firmware. A Tabela 10 resume.

<p align="center"><strong>Tabela 10: Lutas na arena vazia em 19/11.</strong></p>

| Hora | Firmware (o que mudou) | Luta | Ataques | Fugas | Fugas > 3 s | Caiu? | Log |
| :-: | :-- | :-: | :-: | :-: | :-: | :-- | :-- |
| 17:16 | Pinos destrocados, limiares 512/512/250, log na flash | 84 s | 23 | 3 | 1 | não | [arena-vazia](assets/logs/log-placa-arena-vazia-19-11.txt) |
| 17:48 | + recorte (metade de cima) no ESQ e no meio | 142 s | 20 | 18 | 6 | não | [roi](assets/logs/log-placa-roi-19-11.txt) |
| 17:57 | + DIR sozinho só gira na busca | 44 s | 2 | 3 | 3 | não | [dir-gira](assets/logs/log-placa-dir-gira-19-11.txt) |
| 18:12 | + busca em arco a 100% | 37 s | 4 | 4 | 1 | não (ficou lento: VL53 morto, modo degradado) | [arco](assets/logs/log-placa-arco-19-11.txt) |
| 18:20 | + sem limite de velocidade com sensor morto | 122 s | 9 | 12 | 7 | não (7 s preso num canto) | [arco2](assets/logs/log-placa-arco2-19-11.txt) |
| ~18:30 | + fuga repetida só cresce a ré | **216 s** | 19 | 25 | 8 | **sim**, no fim | [queda](assets/logs/log-placa-queda-19-11.txt) |
| ~18:45 | + log dos 4 sensores de borda (`58d7dd6`, mesmo movimento) | 20 s | 1 | 1 | 0 | **sim** | [quedas2](assets/logs/log-placa-quedas2-19-11.txt) |
| ~18:45 | idem | **132 s** | 18 | 20 | 5 | **sim**, no fim | idem |
| 18:58 | + regra do canto e filtro de piscada | 32 s | 0 | 1 | 0 | **sim** (causado pela regra: revertida) | [queda3](assets/logs/log-placa-queda3-19-11.txt) |
| 19:06 | Regra do canto revertida | 133 s | 15 | 22 | 5 | **sim** (quina) | [queda4](assets/logs/log-placa-queda4-19-11.txt) |
| 19:14 | + trava da marca; alvo colado após a fuga não ataca | 50 s | 2 | 6 | 1 | **sim** (27 s preso na faixa) | [queda5](assets/logs/log-placa-queda5-19-11.txt) |
| 19:24 | + giro da fuga sem recomeço | 21 s | 2 | 2 | 1 | **sim** (girando na faixa) | [1924](assets/logs/log-placa-1924-19-11.txt) |
| 19:31 | Volta ao firmware das 17:57 | 98 s | 4 | 7 | 2 | **sim** | [1931](assets/logs/log-placa-1931-19-11.txt) |

<p align="center">Fonte: autoria própria, com base nos logs gravados na placa e nos vídeos.</p>

- A versão que **mais aguentou** foi a `58d7dd6` (216 s e 132 s), mas caiu no fim. **Nenhuma versão passou o dia sem cair:** a das 17:57, que não caiu em 44 s, caiu às 19:31 depois de 98 s.
- A partir das ~18:30, o robô caiu em quase toda luta. Várias mudanças foram feitas uma atrás da outra, sem tempo de medir cada uma.

### Ataques falsos levam o robô para a borda

Juntando os logs de 10 lutas, a Tabela 11 mostra onde terminaram os ataques falsos.

<p align="center"><strong>Tabela 11: Ataques falsos e borda.</strong></p>

| O ataque começou com o "alvo" a… | Ataques | Terminaram na borda |
| :-- | :-: | :-: |
| 10–20 cm | 70 | 59 |
| 20–30 cm | 30 | 18 |
| 30 cm ou mais | 13 | 5 |
| **Total** | **113** | **82** |

<p align="center">Fonte: autoria própria, com base nos logs gravados na placa.</p>

- **2 de cada 3 chegadas na faixa vieram de ataques falsos**, e a 100% de velocidade: abaixo de 30 cm o firmware libera a velocidade máxima de ataque.
- Fugas que começam num ataque são piores: **41%** passaram de 3 s, contra **18%** das que começam na busca.

## Vídeos

Os vídeos foram gravados com o celular e ficam numa [pasta do Google Drive](https://drive.google.com/drive/folders/1kmbeQ_lQwPFpYwjkvWBCwAP-aNBlXQLh). As quedas das 18:58 às 19:31 estão em [Fuga de Borda e Quedas](fuga-de-borda-e-quedas.md#as-quedas-de-1911), ao lado da linha do log de cada uma.

### Noite de 18/11

<div class="videos" markdown="0">
<figure class="video-vertical">
<iframe src="https://drive.google.com/file/d/1wDvo7dREUaFmGxwxuL0nKPmsxXPtAO2D/preview" allow="autoplay; fullscreen" allowfullscreen loading="lazy" title="Vídeo 1"></iframe>
<figcaption><strong>Vídeo 1:</strong> Arena, 18/11: sem adversário, o robô ataca as pessoas em volta da arena, que os sensores de inimigo enxergam fora da tábua. <a href="https://drive.google.com/file/d/1wDvo7dREUaFmGxwxuL0nKPmsxXPtAO2D/view" target="_blank">Abrir no Drive</a></figcaption>
</figure>
<figure class="video-vertical">
<iframe src="https://drive.google.com/file/d/1PU1qx5WRNozDWxPEHoZC530vkywT-LZC/preview" allow="autoplay; fullscreen" allowfullscreen loading="lazy" title="Vídeo 2"></iframe>
<figcaption><strong>Vídeo 2:</strong> Arena, 18/11: achou o adversário, mas faltou força. <a href="https://drive.google.com/file/d/1PU1qx5WRNozDWxPEHoZC530vkywT-LZC/view" target="_blank">Abrir no Drive</a></figcaption>
</figure>
<figure class="video-vertical">
<iframe src="https://drive.google.com/file/d/1O_sUfuy5tHVfOAtleYrYh2om36Uk5Qkp/preview" allow="autoplay; fullscreen" allowfullscreen loading="lazy" title="Vídeo 3"></iframe>
<figcaption><strong>Vídeo 3:</strong> Arena, 18/11: luta perdida 1. <a href="https://drive.google.com/file/d/1O_sUfuy5tHVfOAtleYrYh2om36Uk5Qkp/view" target="_blank">Abrir no Drive</a></figcaption>
</figure>
<figure class="video-vertical">
<iframe src="https://drive.google.com/file/d/1cxHlsRUwzLVmv314LVBhox5Qxi25C89w/preview" allow="autoplay; fullscreen" allowfullscreen loading="lazy" title="Vídeo 4"></iframe>
<figcaption><strong>Vídeo 4:</strong> Arena, 18/11: o robô sozinho na arena, buscando, chegando na faixa branca e voltando. <a href="https://drive.google.com/file/d/1cxHlsRUwzLVmv314LVBhox5Qxi25C89w/view" target="_blank">Abrir no Drive</a></figcaption>
</figure>
<figure class="video-vertical">
<iframe src="https://drive.google.com/file/d/16sU4J1BNK4hDLZW7jn6CADJ191o4D1VT/preview" allow="autoplay; fullscreen" allowfullscreen loading="lazy" title="Vídeo 5"></iframe>
<figcaption><strong>Vídeo 5:</strong> Arena, 18/11: o robô sozinho, andando perto da borda e fugindo da faixa branca. <a href="https://drive.google.com/file/d/16sU4J1BNK4hDLZW7jn6CADJ191o4D1VT/view" target="_blank">Abrir no Drive</a></figcaption>
</figure>
</div>

### Sensores de inimigo na bancada (19/11, tarde)

<div class="videos" markdown="0">
<figure class="video-vertical">
<iframe src="https://drive.google.com/file/d/13ceL7vLb2DRQpm9oA7cFWAsQ_AiWDIqc/preview" allow="autoplay; fullscreen" allowfullscreen loading="lazy" title="Vídeo 6"></iframe>
<figcaption><strong>Vídeo 6:</strong> 19/11: objeto a 80 cm na frente do robô parado. <a href="https://drive.google.com/file/d/13ceL7vLb2DRQpm9oA7cFWAsQ_AiWDIqc/view" target="_blank">Abrir no Drive</a></figcaption>
</figure>
<figure class="video-vertical">
<iframe src="https://drive.google.com/file/d/1RVmh7Xd9Pe7GrYKc6jaDi9MB9-yNpYKU/preview" allow="autoplay; fullscreen" allowfullscreen loading="lazy" title="Vídeo 7"></iframe>
<figcaption><strong>Vídeo 7:</strong> 19/11: objeto "de ladinho", que nenhum sensor vê. <a href="https://drive.google.com/file/d/1RVmh7Xd9Pe7GrYKc6jaDi9MB9-yNpYKU/view" target="_blank">Abrir no Drive</a></figcaption>
</figure>
<figure class="video-vertical">
<iframe src="https://drive.google.com/file/d/1BDZq5BH0sCfILm0gGY9EOLVpximJvvej/preview" allow="autoplay; fullscreen" allowfullscreen loading="lazy" title="Vídeo 8"></iframe>
<figcaption><strong>Vídeo 8:</strong> 19/11, 16:29: seguindo um alvo logo depois da beirada, chega torto na quina e cai. <a href="https://drive.google.com/file/d/1BDZq5BH0sCfILm0gGY9EOLVpximJvvej/view" target="_blank">Abrir no Drive</a></figcaption>
</figure>
<figure class="video-vertical">
<iframe src="https://drive.google.com/file/d/1SNLBH8ONFthBeeB8A8XRhZM6g2UZ0jDV/preview" allow="autoplay; fullscreen" allowfullscreen loading="lazy" title="Vídeo 9"></iframe>
<figcaption><strong>Vídeo 9:</strong> 19/11, 16:29: continuação do mesmo teste. <a href="https://drive.google.com/file/d/1SNLBH8ONFthBeeB8A8XRhZM6g2UZ0jDV/view" target="_blank">Abrir no Drive</a></figcaption>
</figure>
</div>

### Arena vazia (19/11, noite)

<div class="videos" markdown="0">
<figure class="video-vertical">
<iframe src="https://drive.google.com/file/d/1rQvhnpczmZGCEI5BdkjRt-OC147Cxsxw/preview" allow="autoplay; fullscreen" allowfullscreen loading="lazy" title="Vídeo 10"></iframe>
<figcaption><strong>Vídeo 10:</strong> 19/11, 17:16: arena vazia, 23 ataques falsos na faixa; não cai. <a href="https://drive.google.com/file/d/1rQvhnpczmZGCEI5BdkjRt-OC147Cxsxw/view" target="_blank">Abrir no Drive</a></figcaption>
</figure>
<figure class="video-vertical">
<iframe src="https://drive.google.com/file/d/110m5BLYgbKAclztotr5TYzuHgfp6IyX6/preview" allow="autoplay; fullscreen" allowfullscreen loading="lazy" title="Vídeo 11"></iframe>
<figcaption><strong>Vídeo 11:</strong> 19/11, 17:48: com o recorte (ROI); ainda ataca pelo DIR; não cai. <a href="https://drive.google.com/file/d/110m5BLYgbKAclztotr5TYzuHgfp6IyX6/view" target="_blank">Abrir no Drive</a></figcaption>
</figure>
<figure class="video-vertical">
<iframe src="https://drive.google.com/file/d/1mrMClu8e5hBm-NKMPVUF5zKnTlr9KAVw/preview" allow="autoplay; fullscreen" allowfullscreen loading="lazy" title="Vídeo 12"></iframe>
<figcaption><strong>Vídeo 12:</strong> 19/11, 17:57: só 2 ataques; não cai. <a href="https://drive.google.com/file/d/1mrMClu8e5hBm-NKMPVUF5zKnTlr9KAVw/view" target="_blank">Abrir no Drive</a></figcaption>
</figure>
<figure class="video-vertical">
<iframe src="https://drive.google.com/file/d/1ze8Nz16pxVssJd0QdFnlERXQBGhYHG80/preview" allow="autoplay; fullscreen" allowfullscreen loading="lazy" title="Vídeo 13"></iframe>
<figcaption><strong>Vídeo 13:</strong> 19/11, 18:12: o ESQ cai e o robô fica lento (modo degradado), de ~10 s em diante. <a href="https://drive.google.com/file/d/1ze8Nz16pxVssJd0QdFnlERXQBGhYHG80/view" target="_blank">Abrir no Drive</a></figcaption>
</figure>
<figure class="video-vertical">
<iframe src="https://drive.google.com/file/d/1T6a6Lt1q9JY5S-SzB2lHKuRAe1JwTfeZ/preview" allow="autoplay; fullscreen" allowfullscreen loading="lazy" title="Vídeo 14"></iframe>
<figcaption><strong>Vídeo 14:</strong> 19/11, 18:20: ~7 s preso girando num canto (de ~25 a 45 s). <a href="https://drive.google.com/file/d/1T6a6Lt1q9JY5S-SzB2lHKuRAe1JwTfeZ/view" target="_blank">Abrir no Drive</a></figcaption>
</figure>
</div>

## Referências

1. GRUPO 03. *Firmware do Robô de Sumô (repositório `software`).* Disponível em: [repositório software](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software).
2. GRUPO 03. *Roteiros dos testes presenciais do PC3 (TES-0 a TES-4).* Disponível em: [docs/ensaios](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/tree/main/docs/ensaios).
3. GRUPO 03. *Sensor Inimigo (PC2).* Disponível em: [Sensor Inimigo](../../PontoDeControle_02/Software/sensor-inimigo.md).
4. STMICROELECTRONICS. *VL53L1X: Time-of-Flight ranging sensor, datasheet.* (recorte do campo, ROI).

## Histórico de Versões

<p align="center"><strong>Tabela 12: Histórico de versões.</strong></p>

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 24/11/2026 | Criação da página com os testes de 18 e 19/11 | Diego Sousa Leite |
| 1.1 | 01/12/2026 | Estrutura nova (26/11) e apresentação de 27/11; ensaio de força retirado desta página | Diego Sousa Leite |
| 1.2 | 01/12/2026 | Reensaio com a estrutura nova; conectores refeitos e sensores retestados | Diego Sousa Leite |
| 1.3 | 01/12/2026 | Legendas dos vídeos de 18/11 conferidas com os vídeos | Diego Sousa Leite |
| 1.4 | 01/12/2026 | Informação datada sobre a caixa da prova retirada | Diego Sousa Leite |
| 1.5 | 01/12/2026 | Teste final de 01/12 e tag `v1.0-fit` | Diego Sousa Leite |

<p align="center">Fonte: autoria própria.</p>
