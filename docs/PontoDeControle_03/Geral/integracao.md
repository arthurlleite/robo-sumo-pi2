# Integração dos Subsistemas

**Ponto de Controle:** PC3
**Área:** Geral (integração entre Estruturas, Energia, Eletrônica e Software)
**Responsável:** Arthur Carvalho Leite
**Base:** documentação de cada área até 24/11/2026

---

## 1. Introdução

O PC3 avalia a **Fase 4** do plano de ensino: integrar os subsistemas, testar o produto final e comprovar o funcionamento da solução. Esta página mostra como as quatro áreas se encaixam no robô montado, quais interfaces existem entre elas, o que a integração revelou e em que situação ficou cada requisito.

## 2. Arquitetura integrada

![Diagrama com os quatro subsistemas ligados ao robô integrado no centro. Estruturas: chassi em ACM, rampas de alumínio, rodas de silicone, com duas rodas motrizes e um rodízio esférico. Energia: pack Li-ion 3S3P, BMS, fusível, chave geral, buck e regulador linear. Eletrônica: dois drivers BTS7960, quatro TCRT5000 e três sensores VL53. Software: máquina de estados, busca, ataque e fuga, 461 testes e log na placa. As interfaces são o berço da bateria e a massa entre Estruturas e Energia, os barramentos de 12, 5 e 3,3 V entre Energia e Eletrônica, GPIO, PWM e I²C entre Eletrônica e Software, e a altura dos sensores e a configuração de rodas entre Estruturas e Software.](assets/integracao-subsistemas.svg)

Figura 1: Subsistemas e interfaces do robô integrado. Fonte: autoria própria.

| Subsistema | O que entrega ao robô | Ficha técnica |
| :--- | :--- | :--- |
| **Estruturas** (Aeroespacial e Automotiva) | Chassi de dois andares em ACM de 3 mm, rampas de ataque em alumínio 5052-H32 de 1,5 mm, rodas moldadas em silicone Shore A 30 com cubo de PETG, suportes impressos | 200 × 200 mm na largada, 2573 g pesados na configuração final (com lastro de aço de 400 g), 2 rodas motrizes atrás e rodízio esférico na frente |
| **Energia** | Pack Li-ion 3S3P (12,6 V, 5400 mAh) com BMS de 40 A, fusível, chave geral, buck 12 → 5 V e regulador linear 5 → 3,3 V | Autonomia de 14,4 min a 18 A por análise; 3,286 V medidos no barramento de lógica |
| **Eletrônica** | ESP32-S3, 2 drivers BTS7960, 2 motores 36GP-3530 (120 rpm), 4 sensores de borda TCRT5000, 2 VL53L1X e 1 VL53L0X, LEDs vermelho e verde, botão | Placa perfurada soldada, conectores JST, Molex e XT60; condutores de 12 a 26 AWG |
| **Software** | Firmware em camadas (HAL, sensores, motores, estratégia), máquina de estados com espera de 5 s, busca, ataque, fuga de borda, modo degradado e log | `main` em `ce483ec`; 461 testes em host (460 passam); simulador do firmware |

## 3. Interfaces entre as áreas

| Interface | Áreas | Como foi resolvida | Onde está documentado |
| :--- | :--- | :--- | :--- |
| Espaço interno e berço da bateria | Estruturas ↔ Energia | Robô mais alto e com plataforma intermediária: motores e bateria no 1º andar, eletrônica no 2º | [Introdução e Mudanças](../../PontoDeControle_02/Estruturas/introducao_mudancas.md) |
| Orçamento de massa | Estruturas ↔ Energia ↔ Eletrônica | 2213 g estimados no PC2; 2573 g pesados na configuração final, já com o lastro de aço de 400 g, 427 g abaixo do limite de 3 kg ([Fabricação](../estruturas/fabricacao.md#71-chassi)) | [Massa e Lista de Compras](../../PontoDeControle_02/Estruturas/Massa_e_Lista_de_Compras.md) |
| Barramentos de 12, 5 e 3,3 V | Energia ↔ Eletrônica | Potência dos motores separada da lógica; linear depois do buck para tirar o ruído de chaveamento | [Memória de Cálculo](../../PontoDeControle_02/Eletronica-Energia/memoria-de-calculo.md) |
| Torque e rotação dos motores | Estruturas ↔ Eletrônica | 7,74 kgf·cm exigidos em regime, motor de 8,2 kgf·cm; driver com margem de 135 % | [Sistema de Propulsão](../../PontoDeControle_02/Estruturas/Sistema_de_Propulsão.md) |
| Pinos, PWM e I²C | Eletrônica ↔ Software | PWM de 20 kHz pelo LEDC; I²C a 100 kHz com XSHUT por sensor; mapa de pinos em `config/pinos.h` | [Protótipos e Esquemático](../../PontoDeControle_02/Eletronica-Energia/diagrama-prototipo.md) |
| Altura e ângulo dos sensores | Estruturas ↔ Software | Os VL53 a 2 cm do chão viam a faixa branca; a estrutura nova inclina os sensores para cima | [Testes na Arena](../Software/testes-na-arena.md) |
| Número de rodas | Estruturas ↔ Software ↔ Eletrônica | Com 2 rodas: 10 kg de empurrão e borda mais exata, mas os VL53 viam o chão (~470 leituras falsas por minuto). Com 4 rodas: zero leituras falsas, mas só 5 kg. Solução: roda boba com altura ajustável ([Ensaios](ensaios-robo-integrado.md#4-o-dilema-das-rodas-dianteiras)) | [Testes na Arena](../Software/testes-na-arena.md#2-rodas-4-rodas) |

## 4. O que a integração revelou

Os testes do robô montado na arena, em 13, 18 e 19/11, mostraram problemas que nenhum ensaio isolado do PC2 mostrava. A Tabela abaixo resume os incidentes registrados em [Testes de Integração na Arena](../Software/testes-na-arena.md) e [Fuga de Borda e Quedas](../Software/fuga-de-borda-e-quedas.md) e a área que precisa agir.

| Incidente | Causa | Áreas envolvidas | Situação |
| :--- | :--- | :--- | :--- |
| Cabos dos VL53 do meio e da direita trocados | Mudança de montagem sem aviso ao software | Eletrônica, Software | Resolvido no `pinos.h`; acertado de novo na estrutura nova (!74) |
| Robô inclinado com 2 rodas, sensores vendo o chão | Decisão mecânica sem conferir o efeito nos sensores | Estruturas, Software | Resolvido com 4 rodas; força de empurrão caiu |
| VL53 perdendo energia (21 quedas em 3,5 min) | Provável mau contato no conector JST do sensor esquerdo | Eletrônica | Contornado no software (o robô não trava); depois, todos os conectores foram refeitos e os sensores retestados |
| Faixa branca vista como adversário | Sensores baixos e olhando reto | Estruturas, Software | Resolvido com a estrutura nova (26/11), com os sensores inclinados para cima |
| Robô caindo sozinho na borda | Ataque falso a 100 %, fuga por tempo fixo, TCRT digital lendo preto fora da tábua | Software, Eletrônica | Resolvido com a estrutura nova: reensaiado em todas as situações e, em 01/12, com a versão final (`v1.0-fit`), sem quedas |

**Lição de integração:** toda mudança de hardware precisa de um teste rápido de software logo depois da montagem: teste do dedo nos 3 VL53, os 4 TCRT no branco e no preto e o robô parado 1 minuto sem leitura falsa.

## 5. Situação dos requisitos no robô integrado

| Requisito do desafio | Situação | Evidência |
| :--- | :--- | :--- |
| Massa ≤ 3 kg e 20 × 20 cm na largada | Atendido | 2573 g pesados na configuração final, com lastro ([Fabricação](../estruturas/fabricacao.md#71-chassi)); desenho de conjunto 200 × 199,5 mm |
| Totalmente autônomo, sem comunicação externa na luta | Atendido | Builds de competição saem sem Wi-Fi e sem log |
| Espera de 5 ± 0,2 s com LED vermelho e LED verde no combate | Atendido | 10 medições entre 4995 e 5001 ms; pinos dos LEDs corrigidos no !64 |
| Movimentação, busca e ataque | Atendido | Busca "anda e varre", ataque e empurrão no robô de 4 rodas |
| Detecção da borda e fuga | Atendido | Com a estrutura nova, reensaiado nas situações que derrubavam o robô (canto e deitado na faixa) e, em 01/12, sem quedas ([Fuga de Borda e Quedas](../Software/fuga-de-borda-e-quedas.md#depois-da-estrutura-nova)) |
| Detecção do adversário | Atendido | Alcance de até 80 cm no sensor esquerdo; com a estrutura nova, os sensores inclinados não veem mais a faixa ([Testes na Arena](../Software/testes-na-arena.md)) |
| Força de empurrão | **Parcial** | 10 kg com 2 rodas e 5 kg com 4 rodas ([Ensaios do Robô Integrado](ensaios-robo-integrado.md)); configuração final com rodízio esférico, sem medição de força |
| Tratamento de falhas | Atendido | 21 quedas dos VL53 sem travar; modo degradado |
| Alimentação embarcada e chave geral | Atendido | Ensaio do circuito de alimentação e chave na entrada da distribuição |
| Autonomia de 5 min em carga | Atendido por análise | 14,4 min a 18 A pela Memória de Cálculo; 5 min com todos os sistemas ligados, sem os motores sob carga, de 12,14 V para 12,04 V; batalha de 6 min prevista em 11 % do pack ([Energia no PC3](../Energia/testes-alimentacao-integrada.md)) |
| Sem protoboard nem fio solto | Atendido | Circuito final em placa perfurada soldada |

## 6. Situação final

Antes do torneio de 02/12 foram feitos a estrutura nova com os VL53 inclinados (26/11), os conectores refeitos com todos os sensores retestados e o reensaio na arena, sem quedas (01/12, versão `v1.0-fit`). O modo prova e a fuga em malha fechada, propostos antes disso, não foram necessários. A Estruturas trocou as duas rodas dianteiras livres por um rodízio esférico na frente do assoalho ([Introdução e Mudanças](../estruturas/introducao_mudancas.md)), a solução do [dilema das rodas](ensaios-robo-integrado.md#4-o-dilema-das-rodas-dianteiras).

Com essa configuração, o robô foi demonstrado à banca no PC3 (27/11) e terminou o torneio de 02/12 em **3º lugar** ([Vídeo do Projeto](video.md)).

Ficam como recomendação para uma próxima versão do robô:

1. Medir a força de empurrão com o rodízio esférico, para fechar o requisito de força, que segue parcial.
2. Medir a corrente com os motores sob carga e confirmar o fusível instalado ([Energia no PC3, seção 7](../Energia/testes-alimentacao-integrada.md#7-verificacao-de-consistencia)).
3. As melhorias do circuito listadas em [Sistema Final - Eletrônica](../Eletronica/sistema_final.md#3-melhorias-possiveis), como a placa principal em PCB.

## Referências

GRUPO 03. **Software no PC3, Testes de Integração na Arena e Fuga de Borda e Quedas.** Nesta documentação.

GRUPO 03. **Eletrônica e Energia no PC2** e **Estruturas no PC2.** Nesta documentação.

UNIVERSIDADE DE BRASÍLIA. **Plano de ensino: Projeto Integrador 2, FGA0250, semestre 2026.2.** Brasília, 2026.

UNIVERSIDADE DE BRASÍLIA. **Desafio: Sumô de Robôs** e **Regulamento de Batalha de PI2.** Brasília, 2026.

## Histórico de Versões

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 24/11/2026 | Criação da página de integração: arquitetura, interfaces entre as áreas, incidentes da integração e situação dos requisitos no robô montado | Arthur Carvalho Leite |
| 1.1 | 24/11/2026 | Ensaios de empurrão (10 kg / 5 kg) e de bateria sob carga, e a solução da roda boba ajustável | Arthur Carvalho Leite |
| 1.2 | 01/12/2026 | Incidentes, requisitos e próximos passos atualizados com a estrutura nova e o teste de 01/12 (Software) | Diego Sousa Leite |
| 1.3 | 04/12/2026 | Autonomia de 5 min atendida por análise, conforme a página de Energia do PC3 (o ensaio de 5 min foi sem os motores sob carga) | Arthur Carvalho Leite |
| 1.4 | 04/12/2026 | Situação final no lugar dos próximos passos: rodízio esférico instalado, demonstração do PC3, 3º lugar no torneio e recomendações | Arthur Carvalho Leite |
| 1.5 | 04/12/2026 | Massa final de 2573 g, com o lastro de aço de 400 g, e configuração final das rodas, conforme a documentação de Estruturas do PC3; diagrama dos subsistemas atualizado com 2,57 kg e rodízio esférico | Arthur Carvalho Leite |
