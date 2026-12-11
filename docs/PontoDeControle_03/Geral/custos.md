# Custos Finais do Projeto

**Ponto de Controle:** PC3
**Área:** Geral (gerenciamento de custos)
**Responsável:** Arthur Carvalho Leite
**Base:** planilha de organização do Grupo 03 em 04/12/2026

---

## 1. Introdução

Esta página fecha o ciclo de custos do projeto. No [PC1](../../PontoDeControle_01/Geral/orcamento-custos.md) o grupo apresentou uma estimativa baseada em cotações; no [PC2](../../PontoDeControle_02/Geral/custos.md) começou a registrar as compras, quem pagou e o rateio. No PC3, com o robô montado, a lista de componentes passou a refletir tudo o que de fato foi comprado para construí-lo, inclusive os materiais dos protótipos.

## 2. Resultado

<div class="grid cards" markdown>

- **R$ 1.973,97**
  Custo total do projeto, todo já pago

- **R$ 75,92**
  Custo por integrante (26 integrantes)

- **52 itens**
  Na lista de componentes, 3 com custo a confirmar

- **+63,9 %**
  Em relação à estimativa do PC1 (R$ 1.204,74)

</div>

Não há mais itens só cotados: tudo o que está no robô foi comprado ou já estava disponível com a equipe. O sensor de obstáculo LM393 está marcado como **Descartado**, porque a borda é lida pelos TCRT5000 e o adversário pelos VL53, e não entra nos totais.

## 3. Evolução do orçamento

| Indicador | PC1 (11/09) | PC2 (17/10) | PC3 (24/11) | **Final (04/12)** |
| :--- | --: | --: | --: | --: |
| Total estimado | R$ 1.204,74 | R$ 1.692,45 | R$ 1.767,03 | **R$ 1.973,97** |
| Total já gasto | R$ 0,00 | R$ 1.237,15 | R$ 1.767,03 | **R$ 1.973,97** |
| Total só cotado | R$ 1.204,74 | R$ 455,30 | R$ 0,00 | **R$ 0,00** |
| Estimado por integrante | R$ 46,34 | R$ 65,09 | R$ 67,96 | **R$ 75,92** |
| Gasto por integrante | Não se aplica | R$ 47,58 | R$ 67,96 | **R$ 75,92** |

Do PC3 para o fechamento, o total subiu R$ 206,94 (11,7 %) com quatro compras registradas na planilha depois de 24/11:

| Item | Valor | Pagador | Data da compra | Uso |
| :--- | --: | :--- | :-: | :--- |
| Chapa de ABS dupla camada, 610 × 300 × 1,5 mm | R$ 100,96 | Diego Baracho Rodovalho Varela | 25/09/2026 | Protótipos da estrutura, antes da troca para ACM |
| Chapa de PS preto, 2 mm × 100 × 50 cm | R$ 46,99 | Diego Baracho Rodovalho Varela | 28/09/2026 | Protótipos da estrutura; valor já descontado de R$ 50,00 da revenda de parte da chapa |
| Placa de ACM | R$ 40,00 | Rodrigo Henrique Klein de Borba Oliveira | Sem data na planilha | Estrutura |
| Rodízios esféricos (4 unidades) | R$ 18,99 | Diego Baracho Rodovalho Varela | 18/11/2026 | Roda boba no lugar das 2 rodas dianteiras livres ([Ensaios](ensaios-robo-integrado.md#4-o-dilema-das-rodas-dianteiras)) |

As chapas de ABS e PS foram compradas em setembro, mas só entraram na planilha no fechamento. Em relação ao PC1, as causas do aumento são o circuito final soldado (conectores, placas perfuradas, solda e fios), a troca da bateria LiPo de 2200 mAh pelo pack Li-ion 3S3P de 5400 mAh com carregador, a fabricação própria das rodas e os materiais dos protótipos da estrutura.

## 4. Custos por área

<div class="cost-bars" markdown>

| Área | Gasto | Participação |
| :--- | --: | :--- |
| Mecânica / Chassi | R$ 600,79 | <span class="bar" style="--w:30.4%"></span> 30,4 % |
| Montagem / Acabamento | R$ 552,68 | <span class="bar" style="--w:28.0%"></span> 28,0 % |
| Tração / Motores | R$ 346,14 | <span class="bar" style="--w:17.5%"></span> 17,5 % |
| Energia / Bateria | R$ 247,44 | <span class="bar" style="--w:12.5%"></span> 12,5 % |
| Sensores | R$ 166,50 | <span class="bar" style="--w:8.4%"></span> 8,4 % |
| Segurança / Elétrica | R$ 30,13 | <span class="bar" style="--w:1.5%"></span> 1,5 % |
| Outros (frete) | R$ 15,24 | <span class="bar" style="--w:0.8%"></span> 0,8 % |
| Sinalização | R$ 15,05 | <span class="bar" style="--w:0.8%"></span> 0,8 % |
| Controle / Processador | R$ 0,00 | <span class="bar" style="--w:0%"></span> ESP32-S3 já disponível |
| **Total** | **R$ 1.973,97** | 100 % |

</div>

Com as chapas dos protótipos, a segunda placa de ACM e os rodízios, **Mecânica e Chassi** passou a ser a maior fatia. **Montagem e Acabamento** reúne a fixação M4 da estrutura (R$ 172,50), os fios e conectores do circuito final e as protoboards dos protótipos. Os subsistemas de **tração** (2 motores 36GP-3530 e 2 drivers BTS7960) e **energia** (pack 3S3P e carregador) somam juntos 30 % do custo.

## 5. Correções feitas na planilha

### 5.1 Em 04/12/2026

A planilha do Google Sheets baixada em 04/12 trazia as quatro compras novas, mas não tinha as correções de 24/11. Na versão final:

| # | Problema | Efeito | Correção |
| :-: | :--- | :--- | :--- |
| 1 | As fórmulas por área e o total estimado voltaram a somar só até a linha 47 | Total estimado de R$ 1.768,30 contra R$ 1.973,97 gastos; as compras das linhas 48 a 54 ficavam fora das áreas | Todas as faixas até a linha 200, ignorando itens descartados |
| 2 | Placa de ACM (linha 38) sem área e com subtotal digitado | Ficava fora do custo por área | Área Mecânica / Chassi e fórmula do subtotal |
| 3 | Driver BTS7960 de novo em Controle / Processador | Distorcia o custo por área | Movido para Tração / Motores |
| 4 | Rodízios esféricos em Montagem / Acabamento | Rodas, rolamentos e rodízios em áreas diferentes | Movidos para Mecânica / Chassi |
| 5 | Itens montados no robô sem custo (buck LM2596, fio 12 AWG, resistores) tinham sumido | Lista de componentes incompleta | Incluídos de novo, com custo a confirmar (amarelo) |
| 6 | Não havia a aba de evolução | | Aba **06 - Evolução do Orçamento** com a linha Final calculada pela aba 03 |

### 5.2 Erro na versão de 24/11 desta página

A tabela de custos por área de 24/11 mostrava Sensores com R$ 197,50, somando os R$ 31,00 do LM393 já descartado; a soma das áreas dava R$ 1.798,03, e não os R$ 1.767,03 do total. O valor correto de Sensores era R$ 166,50 nas duas datas.

!!! note "Observações sobre a planilha"
    - **Itens com custo a confirmar:** o buck LM2596 já estava com a equipe, segundo a [Memória de Cálculo](../../PontoDeControle_02/Eletronica-Energia/memoria-de-calculo.md); o fio 12 AWG e os resistores podem ter vindo da compra de "fios para o circuito final" ou do estoque da equipe. Se algum deles foi comprado, basta preencher valor, pagador e data na aba 03.
    - **Pagador da bateria:** a planilha mantém o pack 3S3P como pago por Diego Baracho Rodovalho Varela; a página de custos do PC2 o atribuía a Giovana do Carmo Damasceno. O rateio abaixo segue a planilha.
    - **Planilha on-line:** a planilha incorporada no fim desta página é a do Google Sheets e só mostra os números corrigidos depois que o arquivo final for importado nela.

## 6. Rateio final

```
Cota por integrante = total gasto / integrantes = R$ 1.973,97 / 26 = R$ 75,92
Saldo de quem pagou = total pago − cota   (positivo: tem valor a receber do grupo)
```

| Pagador | Total pago | Itens | Saldo em relação à cota |
| :--- | --: | :-: | --: |
| Rodrigo Henrique Klein de Borba Oliveira | R$ 677,75 | 22 | + R$ 601,83 |
| Diego Baracho Rodovalho Varela | R$ 432,81 | 7 | + R$ 356,89 |
| Paulo Henrique Rossi de Borba | R$ 334,67 | 13 | + R$ 258,75 |
| Giovana do Carmo Damasceno | R$ 219,00 | 3 | + R$ 143,08 |
| Fernanda Queiroz Sotero Caio | R$ 212,50 | 2 | + R$ 136,58 |
| Guilherme Almeida Quirino | R$ 97,24 | 2 | + R$ 21,32 |
| **Total** | **R$ 1.973,97** | **49** | |

Os seis pagadores somam exatamente o total gasto, ou seja, nenhum item comprado está sem pagador. Os outros 20 integrantes devem R$ 75,92 cada ao grupo, para ressarcir os seis acima na proporção dos saldos.

## 7. Planilha

- **Planilha final, com fórmulas e todas as abas (.xlsx):** [Organizacao_Grupo3_PI2_Final_04-12-2026.xlsx](assets/Organizacao_Grupo3_PI2_Final_04-12-2026.xlsx)
- **Dados por área (.csv):** [custos-por-area-04-12-2026.csv](assets/custos-por-area-04-12-2026.csv)
- **Versão de 24/11/2026 (.ods), mantida como registro do PC3:** [Organizacao_Grupo3_PI2_PC3_24-11-2026.ods](assets/Organizacao_Grupo3_PI2_PC3_24-11-2026.ods) e [custos-por-area-24-11-2026.csv](assets/custos-por-area-24-11-2026.csv)

Abas do arquivo final: 01 - Equipe, 02 - Disponibilidade, 03 - Componentes, 04 - Resumo Financeiro, 05 - Gastos e Rateio e 06 - Evolução do Orçamento.

<div style="overflow-x:auto;">
<iframe src="https://docs.google.com/spreadsheets/d/e/2PACX-1vSHoFItxy0Y5snCTYnJAKsUBepk3agFP3ekUY9UmlLkGVZeBr2tAWuX0kcSi80-9XspEmobA2RTgT7o/pubhtml?widget=true&amp;headers=false#gid=2069378432"
        style="width:100%; min-width:700px; height:560px; border:1px solid var(--md-default-fg-color--lightest, #ccc);"
        loading="lazy" title="Planilha de organização do Grupo 03"></iframe>
</div>

## 8. Documentos relacionados

- [Orçamento e Custos do PC1](../../PontoDeControle_01/Geral/orcamento-custos.md)
- [Custos e Gastos Realizados do PC2](../../PontoDeControle_02/Geral/custos.md)
- [Massa e Lista de Compras (Estruturas)](../../PontoDeControle_02/Estruturas/Massa_e_Lista_de_Compras.md)

## Referências

GRUPO 03. **Planilha de organização do Grupo 03.** Brasília, 2026. Disponível em: [planilha publicada](https://docs.google.com/spreadsheets/d/e/2PACX-1vSHoFItxy0Y5snCTYnJAKsUBepk3agFP3ekUY9UmlLkGVZeBr2tAWuX0kcSi80-9XspEmobA2RTgT7o/pubhtml).

PROJECT MANAGEMENT INSTITUTE. **Um guia do conhecimento em gerenciamento de projetos (Guia PMBOK)**: gerenciamento dos custos do projeto. Newtown Square: PMI, 2017.

UNIVERSIDADE DE BRASÍLIA. **Plano de ensino: Projeto Integrador 2, FGA0250, semestre 2026.2.** Brasília, 2026.

## Histórico de Versões

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 24/11/2026 | Fechamento dos custos do projeto: evolução PC1 → PC2 → PC3, custos por área, correções da planilha, rateio final e arquivo .ods completo | Arthur Carvalho Leite |
| 1.1 | 04/12/2026 | Custos finais de 04/12 (R$ 1.973,97; R$ 75,92 por integrante) com as compras registradas depois de 24/11, correções da planilha do Google Sheets, correção do valor de Sensores e planilha final em .xlsx | Arthur Carvalho Leite |
