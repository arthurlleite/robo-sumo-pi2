# Ensaios do Robô Integrado

**Ponto de Controle:** PC3
**Área:** Estruturas, Energia e Eletrônica
**Responsável pelo registro:** Arthur Carvalho Leite
**Base:** ensaios da equipe com o robô montado, em novembro de 2026

---

## 1. Introdução

Esta página registra os ensaios feitos com o robô montado que não dependem do firmware de combate: a força de empurrão nas duas configurações de rodas, o ensaio de 5 minutos da bateria com o robô ligado e a revisão da estrutura que resultou deles. Os testes de software na arena estão em [Testes de Integração na Arena](../Software/testes-na-arena.md).

## 2. Ensaio de empurrão

O robô empurrou caixas de massa crescente até não conseguir mais tirá-las do lugar, em duas configurações:

| Configuração | Maior carga empurrada | Observação |
| :--- | :-: | :--- |
| **2 rodas** (só as motrizes, sem as rodas dianteiras) | **10 kg** | Mais carga sobre as rodas motrizes; o robô inclina para a frente |
| **4 rodas** (motrizes + 2 rodas livres na frente) | **5 kg** | Parte do peso vai para as rodas livres, que não tracionam |

![Robô montado sem as rodas dianteiras, com a rampa de alumínio apoiada no chão, os dissipadores dos drivers e os botões no painel superior](assets/ensaios/robo-sem-rodas-dianteiras.jpg){ style="max-width:520px;display:block;margin:0 auto" }

Figura 1: Robô na configuração de 2 rodas, com a rampa apoiada no piso. Fonte: equipe, 18/11/2026.

**Por que a força dobra sem as rodas dianteiras.** A força de tração máxima é o atrito nas rodas motrizes, F = μ · N, e N é só a parcela do peso que está sobre elas. Com 4 rodas, as livres da frente carregam parte do peso e não transmitem torque; sem elas, a frente apoia na rampa e quase todo o peso do robô vai para as rodas motrizes. O resultado medido, 10 kg contra 5 kg, é coerente com a carga normal nas rodas motrizes cair cerca da metade quando as rodas livres entram.

## 3. Ensaio de bateria ligada por 5 minutos

O robô ficou ligado por 5 minutos com todos os sistemas integrados energizados (ESP32-S3, sensores, lógica dos drivers e reguladores), **sem os motores sob carga**, com o multímetro no barramento de 12 V. A análise completa está em [Testes do Sistema de Alimentação com o Robô Integrado](../Energia/testes-alimentacao-integrada.md).

| Instante | Tensão do pack |
| :--- | :-: |
| Início | 12,14 V |
| 5 min 02 s | 12,04 V |
| **Queda** | **0,10 V (0,8 %)** |

<div class="grid" markdown>

![Multímetro Minipa ET-1507B marcando 12,14 V em corrente contínua no início do ensaio](assets/ensaios/bateria-inicio-12v14.jpg)

![Cronômetro do celular marcando 5 min 02 s ao lado do multímetro marcando 12,04 V](assets/ensaios/bateria-5min-12v04.jpg)

</div>

Figura 2: Tensão do pack no início e aos 5 min 02 s do ensaio. Fonte: equipe, 18/11/2026.

A queda de 0,10 V em 5 min 02 s é cerca de 3,3 vezes a do ensaio do PC2, que tinha só a eletrônica de controle ligada (0,03 V em 5 min). Pela proporção entre as taxas de queda, a Energia estimou cerca de **0,60 A** com todos os sistemas ligados, ou seja, 50 mAh em 5 minutos (0,93 % do pack). Com essa base e um perfil de corrente de batalha, a previsão para uma luta de 6 minutos é de 596 mAh, 11 % do pack.

!!! note "Correção em 04/12/2026"
    A versão 1.0 desta página descrevia este ensaio como feito com o robô empurrando uma carga e, com isso, marcava o RFE-02 como aprovado por teste. A equipe de Energia confirmou que os motores não estavam sob carga. O RFE-02 (5 min em carga máxima) fica **aprovado por análise**: 14,4 min a 18 A pela [Memória de Cálculo](../../PontoDeControle_02/Eletronica-Energia/memoria-de-calculo.md) e de 11 % a 18 % do pack numa batalha de 6 minutos ([Energia, seções 4 e 7](../Energia/testes-alimentacao-integrada.md#7-verificacao-de-consistencia)).

## 4. O dilema das rodas dianteiras

Os ensaios de empurrão e os testes de software mostraram que as rodas dianteiras mudam três coisas ao mesmo tempo:

| Efeito | Sem rodas dianteiras | Com rodas dianteiras |
| :--- | :--- | :--- |
| Força de empurrão | **Maior** (10 kg) | Menor (5 kg) |
| Sensores de oponente (VL53) | Olham para baixo: alcance menor e mais leituras falsas no chão | **Olham mais reto: enxergam o adversário mais longe** |
| Sensores de borda (TCRT5000) | **Mais perto do piso: detectam a faixa com mais exatidão** | Mais altos: leitura menos precisa da borda |

Em resumo: sem as rodas da frente o robô fica mais forte e vê melhor a borda, mas "enxerga" pior o adversário; com elas, enxerga melhor o adversário, mas fica mais fraco.

### Solução adotada: roda boba com altura ajustável

A equipe decidiu trocar as duas rodas livres por um **rodízio esférico (roda boba)** com altura ajustável, regulado numa altura intermediária: um pouco abaixo da altura das rodas livres atuais e um pouco acima da condição sem rodas. Assim:

- o robô inclina só o suficiente para mandar mais carga às rodas motrizes, recuperando parte da força;
- os VL53 continuam olhando para a frente o bastante para ver o adversário;
- os TCRT5000 ficam mais perto do piso do que com as rodas atuais;
- a altura pode ser ajustada na arena, por ensaio, até achar o melhor equilíbrio.

O rodízio esférico já foi comprado. A fixação proposta é por parafuso atravessando o assoalho, com espaçador para definir a altura.

## 5. Estrutura revisada

Para a montagem final, a equipe de Estruturas revisou cinco peças. Os arquivos-fonte do Fusion 360 estão no repositório:

| Peça | Miniatura | Arquivo |
| :--- | :-: | :--- |
| Rampa de alumínio | ![Rampa de alumínio](assets/cad/aluminio_rampa_22.png){ width="160" } | [ALUMINIO_RAMPA_22.f3d](assets/cad/ALUMINIO_RAMPA_22.f3d) |
| Assoalho | ![Assoalho](assets/cad/assoalho22.png){ width="160" } | [ASSOALHO22.f3d](assets/cad/ASSOALHO22.f3d) |
| Painel lateral direito | ![Painel lateral direito](assets/cad/painel_lado_direito22.png){ width="160" } | [PAINEL_LADO_DIREITO22.f3d](assets/cad/PAINEL_LADO_DIREITO22.f3d) |
| Painel lateral esquerdo, com furo para o carregador | ![Painel lateral esquerdo](assets/cad/painel_lado_esquerdo_com_furo_carregador.png){ width="160" } | [PAINEL_LADO_ESQUERDO_COM_FURO_CARREGADOR.f3d](assets/cad/PAINEL_LADO_ESQUERDO_COM_FURO_CARREGADOR.f3d) |
| Tampo superior | ![Tampo superior](assets/cad/tampo_do_cima.png){ width="160" } | [Tampo_do_cima.f3d](assets/cad/Tampo_do_cima.f3d) |

Destaque para o furo no painel esquerdo, que permite carregar a bateria sem desmontar o robô (relacionado ao RFE-06, troca e recarga sem desmontagem).

## 6. Impacto nos requisitos

| Requisito | Antes | Depois destes ensaios |
| :--- | :--- | :--- |
| RFE-02: 5 min em carga máxima | Parcial (5 min só com a eletrônica de controle) | **Aprovado por análise**: 5 min com todos os sistemas ligados, sem os motores sob carga (12,14 → 12,04 V, cerca de 0,60 A), e previsão de 11 % do pack numa batalha de 6 min; ensaio com carga máxima não realizado |
| Força de empurrão | Parcial (7,5 kg não saía com 4 rodas, em 18/11) | **Medida**: 10 kg com 2 rodas e 5 kg com 4 rodas; roda boba ajustável para equilibrar força e sensores |

## Referências

GRUPO 03. **Memória de Cálculo (PC2)**, **Testes de Integração na Arena** e **Fuga de Borda e Quedas (PC3)**. Nesta documentação.

HIBBELER, R. C. **Dinâmica: mecânica para engenharia**. 14. ed. São Paulo: Pearson, 2017.

## Histórico de Versões

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 24/11/2026 | Registro dos ensaios de empurrão e de bateria, do dilema das rodas dianteiras, da solução com roda boba ajustável e da estrutura revisada (arquivos do Fusion 360) | Arthur Carvalho Leite |
| 1.1 | 04/12/2026 | Correção da condição do ensaio de 5 min (todos os sistemas ligados, sem os motores sob carga), confirmada pela Energia; RFE-02 passa a aprovado por análise, com link para a página de Energia do PC3 | Arthur Carvalho Leite |
