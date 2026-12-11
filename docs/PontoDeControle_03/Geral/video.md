# Vídeo do Projeto

**Ponto de Controle:** PC3 e FIT/FGA
**Área:** Geral
**Responsável:** Arthur Carvalho Leite

---

O plano de ensino pede um vídeo de propaganda da solução, e as orientações do PC3 pedem que o vídeo de funcionamento do robô esteja no Git. Esta página reúne a animação 3D do projeto, a demonstração do PC3, uma luta do torneio de 02/12 e os testes do robô real na arena.

## 1. Animação 3D do projeto

A animação conta o projeto do começo ao fim em cerca de 1 minuto e 50 segundos: a equipe, a integração entre as áreas, cada área produzindo a sua parte, a montagem do robô, a largada com os 5 s de LED vermelho, uma luta na arena, o ensaio das rodas dianteiras, o robô de perto e a vista explodida. O vídeo é narrado, e a versão interativa abaixo roda sem áudio.

<div class="video-horizontal" markdown="0">
<video controls preload="metadata" poster="../animacao/poster.jpg" style="width:100%;border-radius:6px">
  <source src="../animacao/animacao-grupo03.mp4" type="video/mp4">
  Seu navegador não reproduz vídeo MP4. <a href="../animacao/animacao-grupo03.mp4">Baixe o arquivo</a>.
</video>
</div>

<div class="repository-link">
  <a class="md-button md-button--primary" href="../animacao/index.html" target="_blank">Abrir a animação interativa (tempo real)</a>
  <a class="md-button" href="../animacao/animacao-grupo03.mp4" download>Baixar o vídeo narrado (MP4, 1280 × 720)</a>
</div>

| Tempo | Cena | O que mostra |
| :--- | :--- | :--- |
| 0:00 | Abertura | O robô se montando no centro do laboratório |
| 0:05 | Equipe | Os 26 integrantes em cartões, por área, com a função de cada um |
| 0:17 | Integração | As quatro áreas ligadas ao robô, com as interfaces entre elas |
| 0:25 | Software | O firmware sendo escrito e os testes em host contando até 461 |
| 0:32 | Estruturas | Painéis de ACM, rampas e rodas chegando ao chassi |
| 0:39 | Eletrônica | Componentes sendo soldados, trilhas acendendo e fios indo aos sensores |
| 0:46 | Energia | Cálculo da autonomia e montagem do pack 3S3P com o BMS |
| 0:53 | Montagem | Os subsistemas convergindo no robô |
| 1:00 | Largada | Espera de 5 s com LED vermelho e partida no verde |
| 1:08 | Combate | Encontro, empurrão do adversário para fora e fuga da borda |
| 1:19 | Ensaio das rodas | Com 4 rodas o robô empurra 5 kg e os sensores olham longe; sem as rodas da frente empurra 10 kg, mas os sensores olham para o chão; a roda boba ajustável fica no meio-termo ([Ensaios do Robô Integrado](ensaios-robo-integrado.md)) |
| 1:32 | O robô | Volta completa em close |
| 1:37 | Vista explodida | Cada peça identificada pela área de origem |

!!! info "Animação ilustrativa"
    A animação é uma peça de divulgação. As geometrias são simplificadas a partir do [CAD de Estruturas](../../PontoDeControle_02/Estruturas/DesenhosTecnicos.md) e a luta é encenada, sem simulação física. O desempenho real do robô está nos vídeos das seções 2 a 4 e em [Testes de Integração na Arena](../Software/testes-na-arena.md). O código da animação é o [`anim.js`](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/projeto-grupo-03/-/blob/main/docs/PontoDeControle_03/Geral/animacao/anim.js), em three.js; toda a cena é função do tempo, o que permite gravá-la quadro a quadro.

## 2. Apresentação do PC3 (27/11/2026)

Gravações da demonstração ao vivo do robô para a banca, na arena do LDTEA, com a estrutura nova. Elas mostram o funcionamento completo da versão final: a apresentação do robô, a largada com o LED vermelho nos 5 s de espera, o LED verde no combate, a busca pelo alvo e o ataque.

<div class="videos" markdown="0">
<figure class="video-vertical">
<video controls preload="metadata" style="width:100%"><source src="../videos/pc3-apresentacao-1.mp4" type="video/mp4"></video>
<figcaption>Parte 1 (2 min 39 s): apresentação do robô à banca e primeira demonstração na arena.</figcaption>
</figure>
<figure class="video-vertical">
<video controls preload="metadata" style="width:100%"><source src="../videos/pc3-apresentacao-2.mp4" type="video/mp4"></video>
<figcaption>Parte 2 (4 min 45 s): sequência de largadas, busca e ataque aos alvos na arena.</figcaption>
</figure>
<figure class="video-vertical">
<video controls preload="metadata" style="width:100%"><source src="../videos/pc3-apresentacao-3.mp4" type="video/mp4"></video>
<figcaption>Parte 3 (14 s): o robô junto à borda, com o alvo na arena.</figcaption>
</figure>
</div>

## 3. Torneio de sumô na FIT/FGA (02/12/2026)

O Grupo 03 terminou o torneio de sumô de robôs da disciplina em **3º lugar**, com a versão final do firmware (`v1.0-fit`). O vídeo abaixo é uma das lutas do grupo no torneio.

<div class="video-horizontal" markdown="0">
<video controls preload="metadata" style="width:100%;border-radius:6px"><source src="../videos/torneio-luta-02-12.mp4" type="video/mp4"></video>
</div>

Vídeo: luta do Grupo 03 no torneio de 02/12/2026 (40 s). Fonte: equipe.

## 4. Testes do robô real na arena (18 e 19/11/2026)

Os vídeos abaixo são do robô montado na arena, gravados nos testes de integração de 18 e 19/11/2026, ainda com a estrutura antiga. A lista completa, com a análise de cada luta, está em [Testes de Integração na Arena](../Software/testes-na-arena.md#videos).

<div class="videos" markdown="0">
<figure class="video-vertical">
<iframe src="https://drive.google.com/file/d/1PU1qx5WRNozDWxPEHoZC530vkywT-LZC/preview" allow="autoplay; fullscreen" allowfullscreen loading="lazy" title="Robô na arena, 18/11"></iframe>
<figcaption>Arena, 18/11: o robô encontra o adversário e empurra. <a href="https://drive.google.com/file/d/1PU1qx5WRNozDWxPEHoZC530vkywT-LZC/view" target="_blank">Abrir no Drive</a></figcaption>
</figure>
<figure class="video-vertical">
<iframe src="https://drive.google.com/file/d/13ceL7vLb2DRQpm9oA7cFWAsQ_AiWDIqc/preview" allow="autoplay; fullscreen" allowfullscreen loading="lazy" title="Sensor de inimigo, 19/11"></iframe>
<figcaption>19/11: detecção de um objeto a 80 cm. <a href="https://drive.google.com/file/d/13ceL7vLb2DRQpm9oA7cFWAsQ_AiWDIqc/view" target="_blank">Abrir no Drive</a></figcaption>
</figure>
</div>

## Histórico de Versões

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 24/11/2026 | Criação da página com a animação 3D do projeto (vídeo MP4 e versão interativa) e os vídeos do robô real na arena | Arthur Carvalho Leite |
| 1.1 | 24/11/2026 | Cena do ensaio das rodas dianteiras (força × visão dos sensores) e da roda boba ajustável | Arthur Carvalho Leite |
| 1.2 | 25/11/2026 | Vídeo com narração, sincronizada com cada cena | Arthur Carvalho Leite |
| 1.3 | 04/12/2026 | Vídeos da apresentação do PC3 (27/11) e de uma luta do torneio de 02/12, em que o grupo ficou em 3º lugar | Arthur Carvalho Leite |
