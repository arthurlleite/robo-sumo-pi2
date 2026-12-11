# Eletrônica e Energia no PC2

Esta página reúne os artefatos de Eletrônica e Energia do Ponto de Controle 2 e mostra, requisito por requisito, o que já está validado, com qual evidência, e o que fica para o PC3.

## 1. Artefatos publicados

| Artefato | Responsáveis | O que apresenta |
| :--- | :--- | :--- |
| [Protótipos e Esquemático](diagrama-prototipo.md) | Paulo Henrique Rossi de Borba | Protótipos U10 (borda, LEDs e botão), U11 (sensores de distância), alimentação e drivers, com o mapeamento de pinos |
| [Esquemático Final](diagrama-final.md) | Rodrigo Henrique Klein de Borba Oliveira, Paulo Henrique Rossi de Borba | Esquemático integrado e fotos das placas |
| [Memória de Cálculo](memoria-de-calculo.md) | Arthur Carvalho Leite | Autonomia com a bateria adotada, ponto de operação do motor, fusível, condutores, reguladores, PWM, LEDs, distância de parada na borda e adequações de projeto |
| [Justificativa Técnica dos Componentes](justificativa-componentes.md) | Arthur Carvalho Leite | Por que cada componente foi escolhido, com o cálculo e a margem de cada um: microcontrolador, sensor de oponente, I²C, botão, entradas dos drivers, LEDs e tempos do firmware |
| [Teste do Circuito de Alimentação](teste-circuito-alimentacao.md) | Pamela Pitombeira de Castro (ensaios) e Guilherme Almeida Quirino (documentação) | Tensões medidas em cada estágio da alimentação e ensaio de 5 minutos |
| [Validação por Testes de Software](validacao-por-testes-de-software.md) | Arthur Carvalho Leite | Validação em camadas, 384 testes do firmware reexecutados e análise dos logs reais dos protótipos |
| [Plano de Testes de Motores e Drivers](plano-testes-motores-drivers.md) | Ana Luiza Komatsu Aroeira, Arthur Carvalho Leite | Plano TSTMOT-01 a 15 do subsistema de tração |
| [Registro de Testes de Motores e Drivers](registro-testes-motores-drivers.md) | Arthur Carvalho Leite | Resultado de cada TSTMOT com as evidências da sessão de 16/10 |
| [Plano de Testes do Sensoriamento de Borda](plano-testes-sensor-borda.md) | Raphaela Guimarães de Araújo dos Santos | Plano TST-BOR-01 a 14 |
| [Registro de Testes do Sensoriamento de Borda](registro-testes-borda.md) | Raphaela Guimarães de Araújo dos Santos, Arthur Carvalho Leite | Resultados do ensaio BOR-7, das 16 combinações e do protótipo de borda |
| [Plano de Testes de Indicadores e Interação](plano-testes-indicadores.md) | Raphaela Guimarães de Araújo dos Santos | Plano TST-INT-01 a 17 |
| [Registro de Testes de Indicadores e Interação](registro-testes-indicadores.md) | Raphaela Guimarães de Araújo dos Santos, Arthur Carvalho Leite | Atraso de partida, LEDs, botão e falhas |
| [Plano de Testes do Sensoriamento do Inimigo](plano-testes-inimigo.md) | João Artur Leles Ferreira Pinheiro | Plano TST-INI-01 a 24 |
| [Registro de Testes do Sensoriamento do Inimigo](registro-testes-inimigo.md) | João Artur Leles Ferreira Pinheiro | Resultados dos protótipos de 09/10 e 14/10 |

## 2. Como ler a situação dos requisitos

Cada requisito da Eletrônica tem um método de verificação, definido nos [Requisitos Funcionais](../../PontoDeControle_01/Eletronica-Energia/requisitos_elet.md): inspeção (I), análise (A), demonstração (D) ou teste (T). São os quatro métodos de verificação do *NASA Systems Engineering Handbook*, em que cada requisito é encerrado com evidência objetiva produzida por um deles (NASA, 2016). A situação no PC2 usa as mesmas categorias dos registros de teste:

- **Aprovado:** o critério do plano foi cumprido, com evidência registrada;
- **Aprovado por análise:** verificação por cálculo, quando o método do requisito admite análise;
- **Parcial:** há evidência, mas o critério do plano ainda não foi cumprido por inteiro;
- **Pendente:** não executado; vai para o PC3, em geral porque depende do robô montado.

## 3. Situação por requisito

| RFE | Requisito (resumo) | Método | Situação no PC2 | Evidência |
| :--- | :--- | :-: | :--- | :--- |
| RFE-01 | Alimentação só embarcada | I | Aprovado | [Teste de alimentação](teste-circuito-alimentacao.md) |
| RFE-02 | 5 min em carga máxima | T | Parcial: 5 min com a eletrônica (12,50 → 12,47 V) e 5 min com motores a 100 % sem carga; carga máxima pendente. Por análise, 14,4 min a 18 A | [Teste de alimentação](teste-circuito-alimentacao.md), [registro de motores](registro-testes-motores-drivers.md), [cálculo](memoria-de-calculo.md#1-bateria-adotada-recalculo-da-autonomia) |
| RFE-03 | Barramentos separados; partida sem reiniciar | T | Parcial: barramentos medidos; nenhum reinício em 27 acionamentos | [Registro de motores](registro-testes-motores-drivers.md) |
| RFE-04 | Regulador de 3,3 V com margem ≥ 50 % | A / T | Aprovado: margem de 669 % e 3,286 V medidos | [Cálculo](memoria-de-calculo.md#4-reguladores-rfe-04) |
| RFE-05 | Bateria isolada e fixada | I | Pendente: inspeção no robô montado | |
| RFE-06 | Troca da bateria sem desmontar | D | Pendente | |
| RFE-07 | Chave geral acessível | D | Parcial: chave instalada na entrada da distribuição; demonstração no robô pendente | [Teste de alimentação](teste-circuito-alimentacao.md) |
| RFE-08 | Chave geral para o movimento | D | Pendente | |
| RFE-09 | Fusível dimensionado | A / I | Parcial: 20 A instalado, abaixo da margem de 25 %; troca prevista para a entrega final, por decisão da coordenação | [Cálculo](memoria-de-calculo.md#3-fusivel-rfe-09) |
| RFE-10 | Proteção contra inversão de polaridade | I | Pendente | |
| RFE-11 | Supressão de transientes dos motores | T | Pendente: depende do circuito integrado | |
| RFE-12 | Imóvel após reset ou queda | D | Parcial: reset no meio do combate volta parado; 13 testes de firmware | [Registro de indicadores](registro-testes-indicadores.md) |
| RFE-13 | Detectar a borda em avanço e ré | T | Parcial: contraste aprovado; fuga aprovada em 15 cenários simulados; parada em 7,9 mm por análise | [Registro de borda](registro-testes-borda.md) |
| RFE-14 | Identificar a região da borda | T | Parcial: 16/16 combinações; teste em movimento pendente | [Registro de borda](registro-testes-borda.md) |
| RFE-15 | Limiar ajustável em campo | D | Pendente | |
| RFE-16 | Sensores íntegros com motores em carga | T | Pendente: depende do sistema completo | |
| RFE-17 | Autoteste dos sensores | T | Parcial: falha detectada no hardware; 17 testes de firmware | [Registro de borda](registro-testes-borda.md) |
| RFE-18 | Detectar o adversário | T | Parcial: 12 de 23 testes aprovados, 1 reprovado (módulo fraco), 3 parciais | [Registro do inimigo](registro-testes-inimigo.md) |
| RFE-19 | Motores independentes com PWM | T | Parcial: sentido e independência demonstrados; curva de velocidade pendente | [Registro de motores](registro-testes-motores-drivers.md) |
| RFE-20 | Potência com margem ≥ 30 % | A / T | Aprovado por análise: margem de 135 %; medição pendente | [Cálculo](memoria-de-calculo.md#5-estagio-de-potencia-rfe-20) |
| RFE-21 | Freio ativo e inversão | T | Parcial: freio ativo em 11 paradas no robô; inversão direta pendente | [Registro de motores](registro-testes-motores-drivers.md) |
| RFE-22 | Botão único e protegido | I / D | Parcial: firmware ignora aperto fora da espera | [Registro de indicadores](registro-testes-indicadores.md) |
| RFE-23 | Debounce do botão | T | Parcial: 18 testes de firmware aprovados | [Registro de indicadores](registro-testes-indicadores.md) |
| RFE-24 | 5 s ± 0,2 s | T | Parcial: 10 medições entre 4995 e 5001 ms | [Validação, seção 4.1](validacao-por-testes-de-software.md#41-atraso-de-partida-rfe-24) |
| RFE-25 | LED vermelho na espera | D | Parcial: observado no protótipo e testado no firmware | [Registro de indicadores](registro-testes-indicadores.md) |
| RFE-26 | LED verde no combate | D | Parcial: observado no protótipo e na simulação | [Registro de indicadores](registro-testes-indicadores.md) |
| RFE-27 | Sem protoboard nem fio solto | I | Parcial: circuito final em placa perfurada soldada, com conectores JST e XT60; inspeção no robô pendente | [Esquemático Final](diagrama-final.md) |
| RFE-28 | Condutores dimensionados | A / I | Parcial: bitolas do circuito final (12, 16, 18 e 26 AWG) atendem por análise; inspeção no robô pendente | [Cálculo](memoria-de-calculo.md#6-condutores-rfe-28) |
| RFE-29 a 33 | Separação de cabos, fixação, conectores polarizados, envelope e pontos de teste | I / T | Pendente: inspeção no robô montado | |
| RFE-34 | Modo de bancada | D | Aprovado: usado na sessão de 16/10; 25 testes de firmware | [Registro de motores](registro-testes-motores-drivers.md) |
| RFE-35 | Telemetria serial removível | I | Parcial: telemetria usada em todos os ensaios; inspeção da remoção pendente | |
| RFE-36 | Subsistema demonstrável isoladamente | T | Aprovado: 384 testes de firmware, bancada e logs dos protótipos | [Validação por testes de software](validacao-por-testes-de-software.md) |

**Resumo:** dos 36 requisitos, 5 estão aprovados (RFE-01, 04, 20, 34 e 36, sendo o RFE-20 por análise), 19 estão parciais (contando o RFE-28, com a análise feita e o ajuste recomendado) e 12 estão pendentes. Os pendentes dependem, quase todos, do robô montado com o circuito final, que é o escopo do PC3.

## 4. Conferência com as práticas de engenharia

A equipe conferiu se os métodos usados nos planos, nos ensaios e nos cálculos seguem o que as referências de engenharia recomendam.

| Prática adotada | Referência | Situação |
| :--- | :--- | :--- |
| Verificação de cada requisito por inspeção, análise, demonstração ou teste | NASA Systems Engineering Handbook (NASA, 2016) | Seguida: todos os RFE têm o método definido |
| Plano de teste, ficha por execução, registro e relatório de não conformidade | ISO/IEC/IEEE 29119-3, documentação de teste | Seguida: os planos e registros têm a mesma estrutura (plano, caso de teste, incidente) |
| Testes unitários com dublês do hardware, simulação e hardware no laço | Grenning (2011); Espressif (2026) | Seguida: testes em computador, Wokwi e ensaio no protótipo |
| Fusível com pelo menos 125 % da corrente contínua e sem exceder a capacidade do condutor | Regra dos 125 % para circuitos de corrente contínua | Aplicada na memória de cálculo; revelou ajuste necessário nos condutores |
| Modelo linear torque × rotação do motor de ímã permanente e ensaio de rotor bloqueado | Laboratórios de mecatrônica (UNIVERSITY OF UTAH, [s. d.]) | Seguida no cálculo e no plano TSTMOT-10 |
| Medição de capacidade de bateria por descarga a corrente constante até a tensão de corte | IEC 61960 (descarga de referência a 0,2 C) | **Ainda não feita:** os ensaios do PC2 mediram queda de tensão, não capacidade. Recomendada para o PC3 |
| Leitura de tensão pelo ADC do ESP32 dentro da faixa calibrada | Guia de programação do ESP-IDF | Seguida, com a ressalva registrada na validação do TCRT5000 |

## 5. Contribuições da equipe

A tabela mostra o que cada integrante de Eletrônica e Energia fez no PC2, com a evidência correspondente. É a mesma tabela da [Autoavaliação do PC2](../Geral/autoavaliacao.md), que reúne as três áreas.

| Integrante | Papel | Contribuição no PC2 | Evidências |
| :--- | :--- | :--- | :--- |
| Rodrigo Henrique Klein de Borba Oliveira | Coordenador de Eletrônica | Coordenação de Eletrônica e Energia. Montagem dos circuitos dos protótipos e do circuito final. Testes de integridade do circuito final, de acionamento dos motores e da alimentação em 16/10. Esquemático final, com Paulo. Revisão do plano de testes de motores. Decisões de projeto: regulador linear de 3,3 V para eliminar o ruído do buck e fusível de 20 A com troca na entrega final. Responsável pelos itens de eletrônica na lista de componentes | [Esquemático Final](diagrama-final.md); [plano de motores](plano-testes-motores-drivers.md), v1.1; [Memória de Cálculo](memoria-de-calculo.md#10-adequacoes-de-projeto-desde-o-pc1) |
| Pamela Pitombeira de Castro | Coordenador de Energia | Coordenação de Energia. Execução dos ensaios do circuito de alimentação e da bateria: tensões em cada estágio, operação contínua de 5 minutos e taxa de descarga | [Teste do Circuito de Alimentação](teste-circuito-alimentacao.md); [Registro de motores](registro-testes-motores-drivers.md); Divisão informada pela coordenação de Eletrônica em 17/10/2026 |
| Guilherme Almeida Quirino | Energia | Documentação do ensaio do circuito de alimentação, com o relatório, as fotos das medições e a síntese dos resultados. Lista de componentes de motor e driver enviada ao grupo de custos. Compra dos fios do circuito final e do frete | [Teste do Circuito de Alimentação](teste-circuito-alimentacao.md); [Custos](../Geral/custos.md); Divisão informada pela coordenação de Eletrônica em 17/10/2026 |
| Paulo Henrique Rossi de Borba | Eletrônica, com apoio em Aeroespacial | Páginas Protótipos e Esquemático (placas U10 e U11, alimentação, drivers e mapeamento de pinos) e Esquemático Final, com Rodrigo. Responsável, com a equipe, pelas páginas de Estruturas. Reestruturação do texto de custos do PC1. Compra da fonte carregadora da bateria e atualização da planilha de custos | [Protótipos e Esquemático](diagrama-prototipo.md); [MR !13](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/projeto-grupo-03/-/merge_requests/13); [Custos](../Geral/custos.md) |
| Raphaela Guimarães de Araújo dos Santos | Eletrônica | Plano de testes do sensoriamento de borda (TST-BOR-01 a 14) e plano de testes de indicadores e interação (TST-INT-01 a 17), com os modelos de registro de cada um | [Plano de borda](plano-testes-sensor-borda.md); [plano de indicadores](plano-testes-indicadores.md) |
| Ana Luiza Komatsu Aroeira | Eletrônica | Plano de testes de motores e drivers (TSTMOT-01 a 15), das versões 1.0 a 1.2, incluindo as alternativas sem termômetro e sem alicate amperímetro | [Plano de motores](plano-testes-motores-drivers.md); [MR !15](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/projeto-grupo-03/-/merge_requests/15) |
| João Artur Leles Ferreira Pinheiro | Software, atuando em Eletrônica | Plano (TST-INI-01 a 24) e registro de testes do sensoriamento do inimigo, com a rastreabilidade dos 101 testes de software da frente e a situação de cada teste | [Registro do inimigo](registro-testes-inimigo.md); [MR !29](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/projeto-grupo-03/-/merge_requests/29) |
| Arthur Carvalho Leite | Gerente de Qualidade, em Eletrônica | Gravação e publicação da reunião com os líderes de 30/09. Corresponsável pelo plano de testes de motores. Registro de testes de motores e drivers. Preenchimento dos registros de borda e indicadores com as evidências. Validação da eletrônica pelos testes de software, com a reexecução dos 384 testes e a análise dos logs dos protótipos. Memória de cálculo do PC2 e situação dos 36 requisitos de Eletrônica. Publicação do ensaio de alimentação. Página de custos, planilha atualizada e rateio. Checklist do plano de ensino, cronograma, autoavaliação e integração das branches da área | [MR !34](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/projeto-grupo-03/-/merge_requests/34); [Reuniões](../Geral/reunioes.md) |

## Referências

ESPRESSIF SYSTEMS. **Wokwi: ESP-IDF Programming Guide.** 2026. Disponível em: [docs.espressif.com](https://docs.espressif.com/projects/esp-idf/en/stable/esp32/third-party-tools/wokwi.html). Acesso em: 17 out. 2026.

GRENNING, J. W. **Test-Driven Development for Embedded C.** Raleigh: The Pragmatic Bookshelf, 2011.

INTERNATIONAL ELECTROTECHNICAL COMMISSION. **IEC 61960: Secondary lithium cells and batteries for portable applications.** Genebra: IEC, 2011.

ISO; IEC; IEEE. **ISO/IEC/IEEE 29119-3:2021: Software and systems engineering, Software testing, Part 3: Test documentation.** Genebra: ISO, 2021.

NASA. **NASA Systems Engineering Handbook**, SP-2016-6105 Rev. 2. Washington: NASA, 2016. Disponível em: [nasa.gov](https://www.nasa.gov/sites/default/files/atoms/files/nasa_systems_engineering_handbook_0.pdf). Acesso em: 17 out. 2026.

UNIVERSITY OF UTAH. **Torque-speed curve of a DC motor.** ME 3200 Mechatronics II Laboratory. Disponível em: [my.mech.utah.edu](https://my.mech.utah.edu/~me3200/labs/torquespeed.pdf). Acesso em: 17 out. 2026.

## Histórico de Versões

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 07/10/2026 | Criação da página da área no PC2, com o Plano de Testes de Motores e Drivers | Ana Luiza Komatsu Aroeira |
| 1.1 | 17/10/2026 | Inclusão de todos os artefatos da área no PC2, da situação de cada um dos 36 requisitos com a evidência correspondente e da conferência com as práticas de engenharia | Arthur Carvalho Leite |
| 1.2 | 17/10/2026 | Inclusão da tabela de contribuições da equipe de Eletrônica e Energia no PC2 | Arthur Carvalho Leite |
| 1.3 | 17/10/2026 | Divisão do trabalho de Energia: ensaios por Pamela Pitombeira de Castro e documentação por Guilherme Almeida Quirino | Arthur Carvalho Leite |
| 1.4 | 17/10/2026 | Inclusão da Justificativa Técnica dos Componentes na lista de artefatos | Arthur Carvalho Leite |
| 1.5 | 17/10/2026 | Situação do RFE-28 com as bitolas do circuito final | Arthur Carvalho Leite |
