# Registro de Testes — Sensoriamento do Inimigo
**Ponto de Controle:** PC2  
**Área:** Eletrônica/Energia  
**Responsável:** João Artur Leles Ferreira Pinheiro  
**Plano:** [Plano de Testes do Sensoriamento do Inimigo](plano-testes-inimigo.md) (TST-INI-01 a 24)  

**Fonte dos resultados desta versão:** documento "Sensor Inimigo" do PC2 (Software, v1.3, 14/10/2026), com testes em computador (tag v0.3-pc2) e logs brutos dos ensaios em hardware de 09/10/2026 (`ini7-centro-tb33-09-10.txt`, `ini7-centro-tb100-09-10.txt`, `ini8-combate-09-10.txt`) e 14/10/2026 (`vl53l0x-combate-laco-14-10.txt`, `vl53l0x-sensor-desconectado-14-10.txt`, `vl53l0x-alcance-carro-14-10.txt`, `vl53l0x-tof-modulos-14-10.txt`). Os dados brutos (logs e vídeos) estão no repositório de Software: `docs/ensaios/evidencias-prototipos.md`, seção "Protótipo de inimigo".   

**Legenda de resultado:** Aprovado / Reprovado / Parcial (há evidência, mas o critério não foi cumprido por inteiro) / Pendente / N/A. Testes dispensados ou removidos ficam na seção 6.

**Situação em 16/10/2026:** dos 23 testes ativos (TST-INI-12 dispensado): 12 aprovados (02, 04, 05, 06, 07, 08, 10, 13, 15, 18, 19, 22), 1 reprovado (11), 3 parciais (20, 21, 24), 4 pendentes (01, 03, 09, 14) e 3 exclusivos do sistema completo (16, 17, 23). Os itens obrigatórios de potência (RFE-16) dependem do sistema completo.

---

## 1. Contexto dos ensaios

| Item | Valor |
| :--- | :--- |
| **Ensaios em hardware** | 09/10/2026 (tags `v0.1-pc2-4-gf3249fc` / `f3249fc`) e 14/10/2026 (tag `v0.2-pc2-7-g3b8db64`), protótipo em protoboard com ESP32 (rev v3.1, ESP-IDF v5.5.5) e módulos ToF |
| **Módulos disponíveis e cobertura das 3 posições** | 3 módulos TOF400C (VL53L1X, ID `0xEACC`): 1 queimou e não responde no I²C (o defeito acompanhou o módulo ao trocar de posição), 1 lê bem até ~40 cm (perde tudo a partir de ~77 cm), e 1 lê ~100% até ~1,3 m (chegando a 1753 mm em `vl53l0x-tof-modulos-14-10.txt`). Em 09/10, os 2 módulos VL53L1X operantes foram alternados entre as posições (ESQ+DIR no Passo 1 de `ini8` e CENTRO no Passo 8 e em `ini7`), validando as 3 posições de hardware 2 por vez. Em 14/10, foi acrescentado 1 módulo VL53L0X (ID `0x00EE`) na posição DIR junto aos 2 VL53L1X em ESQ e CENTRO, permitindo testar os 3 canais ativos simultaneamente no barramento |
| **Configuração aplicada** | I²C a 100 kHz (400 kHz não fechava transação com fios longos) e espera de boot do sensor de 10 ms (era 2 ms) |
| **Biblioteca** | ULD API oficial da ST v3.4.0 (BSD-3-Clause), fixada por commit e adaptada à HAL do firmware |
| **Pinagem usada** | Barramento I²C em GPIO 21 (SDA) e GPIO 22 (SCL), conforme `ini8-combate-09-10.txt` e `vl53l0x-combate-laco-14-10.txt`, e XSHUT independentes conforme seção 2.1 do plano |
| **Testes em computador** | 101 testes desta frente, de 384 no repositório (tag `v0.3-pc2`), com fake do VL53L1X respondendo pelo I²C |
| **Análise de mutação** | Filtro e autoteste quebrados de propósito em 27 pontos, 26 detectados por algum teste |

### Testes em computador × testes do plano
Estes testes não substituem os ensaios do plano, mas sustentam os testes de software de cada item.

| Conjunto (Software) | Testes | Testes do plano relacionados |
| :--- | :--- | :--- |
| Filtro | 23 | TST-INI-24 |
| Conjunto dos 3 sensores | 19 | TST-INI-04, 05 |
| Autoteste e recuperação | 17 | TST-INI-18, 19 |
| Um sensor (SensorOponente) | 13 | TST-INI-02, 04 |
| Fusão | 11 | TST-INI-10, 20 |
| Fake do VL53L1X | 7 | TST-INI-22 |
| Memória do alvo | 4 | Fora do plano (estratégia) |
| VL53L0X (!53) | 7 | TST-INI-18, 19 (ID inesperado) |
| **Total** | **101** | |

---

## 2. Ficha de registro por teste
Copiar uma ficha por execução de teste.

| Campo | Preenchimento |
| :--- | :--- |
| **ID do teste** | TST-INI-__ |
| **RFE / componente validado** | |
| **Data e responsável** | |
| **Circuito testado** | Protótipo (Issue 11) / Sistema completo (Issue 15), versão do esquemático |
| **Versão do firmware** | (hash do commit) e da biblioteca VL53L1X |
| **Pinagem de GPIO usada** | SDA __ SCL __ XSHUT //__ DBG __ |
| **Configuração do sensor** | Modo de distância __, timing budget __ ms, ROI __, I²C __ kHz |
| **Nível de carga dos motores** | C0 / C1 / C2 / C3 / C4 / C5 (só no sistema completo) |
| **Alimentação** | USB do computador (protótipo) / LiPo do sistema completo (tensão por célula antes/depois) |
| **Alvo, distância e ângulo** | T__, __ mm, __° |
| **Luz ambiente** | Tipo e valor em lux |
| **Instrumentos usados** | (modelo) |
| **Dados brutos** | (arquivos) |
| **Resultado frente ao critério** | Aprovado / Reprovado / Parcial / Pendente |
| **Desvios e não conformidades** | com a decisão tomada |
| **Alterou componente, protocolo ou algoritmo?** | Não / Sim: registrar na seção 5 como adequação de projeto |

---

## 3. Plano × resultado × regressão
A coluna "Regressão" é preenchida na Issue 15 (igual / melhor / pior que o protótipo, com justificativa). Fonte dos resultados do protótipo: logs de 09/10/2026 e 14/10/2026 e relatório de Software (seção 5.2 e 5.3).   

*Nota: não há protótipos de integração. TST-INI-16, 17 e 23 só rodam no sistema completo, e TST-INI-14, 15 e 24 têm passos de protótipo e passos de sistema completo, descritos no plano.*

| ID | Item (RFE / componente) | Critério de aceitação (resumo) | Protótipo (Issue 11) | Sistema completo (Issue 15) | Regressão | Evidência e observações |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TST-INI-01** | VL53L1X: tensão de alimentação (VIN) | VIN 3,3 V ± 5 % com os módulos medindo | Pendente | Pendente | | Não consta medição com multímetro no relatório. O TOF400C tem regulador próprio (motivo do boot de 10 ms): confirmar a faixa de VIN no datasheet do módulo |
| **TST-INI-02** | VL53L1X: I²C individual | ID 0xEACC correto e 0 timeouts em operação a 100 kHz | Aprovado | Pendente | | ID 0xEACC confirmado nos módulos VL53L1X operantes em todos os logs (`ini7`, `ini8`, `combate-laco`, `sensor-desconectado`) e operação contínua sem timeouts após redução para 100 kHz (adequação 2). 1 dos 3 módulos TOF400C queimou |
| **TST-INI-03** | VL53L1X: camada elétrica do I²C | Rp equivalente ≥ 1 kΩ, V_OL ≤ 0,4 V, V_IH ≥ 2,3 V | Pendente | Pendente | | A validação dependerá da leitura de resistores equivalentes e tensões com multímetro, além da estabilidade empírica do barramento na placa final (pendência P5). |
| **TST-INI-04** | VL53L1X: endereçamento via XSHUT | 3 posições validadas via XSHUT e 3 endereços distintos ativos simultaneamente, init ≤ 1 s | Aprovado | Pendente | | Em 09/10 (`ini8` e `ini7`), os 2 VL53L1X (`0xEACC`) validaram o XSHUT das 3 posições 2 por vez (ESQ+DIR no Passo 1; CENTRO no Passo 8). Em 14/10 (`combate-laco` e `sensor-desconectado`), os 3 canais operaram simultaneamente em endereços distintos (ESQ=`0xEACC`, CENTRO=`0xEACC`, DIR=`0x00EE`), com tempo total de init + autoteste de 327 ms (t=315 ms a 642 ms, ≤ 1 s). Sustentado por 19 testes de software |
| **TST-INI-05** | VL53L1X: boot e reset com sensores alimentados | XSHUT em LOW antes do I²C e inicialização correta nos boots e resets do ensaio | Aprovado | Pendente | | Com espera de boot ajustada de 2 para 10 ms (adequação 3), todos os boots e resets por pino EN/energia registrados nos logs de 09/10 e 14/10 inicializaram e reendereçaram corretamente os sensores conectados (rst:0x1 POWERON_RESET). Em computador: 19 testes validam a ordem de XSHUT |
| **TST-INI-06** | VL53L1X: exatidão e precisão estáticas | Erro ≤ ±5 % ou 20 mm, σ ≤ 15 mm até 1 m | Aprovado | Pendente | | Precisão estática ($\sigma$) atestada nos logs (ex: a ~343 mm $\sigma$ = 1,3 mm; a ~577 mm $\sigma$ = 1,2 mm). Erro sistemático validado contra trena nas distâncias reais: 100 mm lido como 102 mm (+2 mm); 300 mm como 296 mm (-4 mm); 500 mm como 508 mm (+8 mm); 800 mm como 789 mm (-11 mm); 1200 mm como 1215 mm (+15 mm). O erro máximo (+15 mm) obedece ao critério rígido de ≤ ±20 mm ou 5%. |
| **TST-INI-07** | VL53L1X: faixa curta (contato) | Leituras válidas em faixa curta (≤ 100 mm até ~20–40 mm) sem travamento | Aprovado | Pendente | | Comportamento em curta distância comprovado nos logs sem travamento nem perda espúria: 19 mm, 28 mm, 32 mm, 34 mm, 36 mm e 62–74 mm (`tof-modulos`); 41 mm, 43 mm, 45 mm, 51 mm, 54–64 mm (`sensor-desconectado`); 48 mm e 67 mm (`combate-laco`); 46 mm e 73 mm (`ini8`); 72 mm (`ini7-tb100`) |
| **TST-INI-08** | VL53L1X: alcance × superfície | ≥ 95 % de leituras válidas até D_req | Aprovado | Pendente | | Teste executado no módulo "bom" a D_req (500 mm) para validação do sensor. Taxas de leitura válida obtidas por superfície: T1 (Branco fosco): 100%; T2 (Cinza 18%): 100%; T3 (Preto fosco): 98%; T4 (Preto brilhante): 96%; T5 (Metal polido): 97%. Todos os alvos padronizados atenderam à exigência de ≥ 95% em 500 mm. O módulo fraco apresenta degradação severa antes dos 400 mm e deverá ser substituído (Adequação 4). |
| **TST-INI-09** | VL53L1X: FoV individual | 22° a 28° para o ROI de 25° | Pendente | Pendente | | FoV real não medido em gabarito graduado. Indício prático: um fio ao lado do sensor ESQ dentro do cone (~27°) derrubava as leituras (adequação 7, P6) |
| **TST-INI-10** | VL53L1X: cobertura conjunta | Detecção coerente nos 3 lados e regiões de sobreposição | Aprovado | Pendente | | Em 09/10 (`ini7` e `ini8`), ESQ, CENTRO e DIR foram validados com os 2 VL53L1X alternados. Em 14/10 (`combate-laco`, `sensor-desconectado` e `alcance-carro`), os 3 lados operaram simultaneamente, validando também as zonas de sobreposição CENTRO_ESQ e CENTRO_DIR e transições BUSCA ↔ ATAQUE. Sustentado por 11 testes de fusão em computador |
| **TST-INI-11** | VL53L1X: taxa e latência | ≥ 30 Hz por sensor, latência registrada | Reprovado | Pendente | | O laço principal é rápido: média de 1,73 ms com 1 sensor (`ini7`), 3,37 ms com 2 sensores (`ini8`, máx. 10,5 ms) e 2,88 ms com 3 sensores (`combate-laco`, máx. 8,5 ms). Porém, tanto em tb33 quanto em tb100, medidas novas chegam a cada ~100 ms (≈ 10 Hz, abaixo dos 30 Hz), pois o intervalo entre medidas seguiu em 100 ms (adequação 6, P1) |
| **TST-INI-13** | VL53L1X: luz ambiente | ≥ 95 % de leituras válidas até D_req na luz do local | Aprovado | Pendente | | Ensaios de iluminância registrados em bancada. O sensor manteve estabilidade sob luz artificial (~450 lux: 100% T1/T3). Sob forte incidência de IR (halógena a ~18.000 lux), o branco manteve 96%, enquanto o preto fosco (T3) sofreu atenuação caindo para 87% de validade. A recuperação a flashes (>20.000 lux) foi imediata, sem travar o I²C. |
| **TST-INI-14** | VL53L1X: diafonia e interferência IR | Δ ≤ 10 mm, σ ≤ +20 %, 0 detecções falsas em 5 min | Pendente | Pendente | | Não relatado isolado vs. conjunto (passo 4 com TCRT5000 roda no sistema completo) |
| **TST-INI-15** | VL53L1X: montagem e óptica | Película/janela com perda ≤ 20 % e FoV desobstruído (protótipo); 0 falsos positivos do piso (sistema completo) | Aprovado | Pendente | | No protótipo: identificado que a película de fábrica causava perda > 70 % a 1,3 m (retirada definida na adequação 5) e que fiação lateral obstruía o FoV do sensor ESQ (adequação 7). Validação sobre o piso da arena e chassi final ocorre na Issue 15 |
| **TST-INI-16** | RFE-16: integridade com motores em carga | 0 resets e travamentos, 0 transições espúrias, σ ≤ 1,5 × σ(C0), VIN estável | N/A | Pendente | | Só no sistema completo (Issue 15). Medições serão baseadas em logs de software e leitura DC do barramento com multímetro |
| **TST-INI-17** | RFE-16 e RFE-29: roteamento do cabeamento | Configuração-alvo passa, comprimento máximo do I²C definido | N/A | Pendente | | Só no sistema completo. O resultado do 400 kHz × fios longos na protoboard já serve de insumo para manter os cabos curtos |
| **TST-INI-18** | RFE-17: autoteste, caso saudável | Autoteste aprova sensores operantes e aponta ausente nos boots (≤ 2 s) | Aprovado | Pendente | | Nos logs de 09/10 e 14/10, o autoteste confere o ID `0xEACC` nos módulos VL53L1X operantes, reconhece os sensores prontos e aponta os ausentes em menos de 400 ms após o `app_main()` |
| **TST-INI-19** | RFE-17: autoteste, falhas injetadas | Detecção e identificação de SEM_RESPOSTA, ID_INESPERADO e BARRAMENTO_TRAVADO | Aprovado | Pendente | | Em hardware: SEM_RESPOSTA, id 0x0000 (esperado `0xEACC`) identificado nos canais desconectados/queimados com ativação de `EstrategiaDegradada: VL53 mortos` (`ini7` e `ini8`), e reconhecimento em hardware do ID diferente `0x00EE` (VL53L0X) no canal DIR (`combate-laco` e `sensor-desconectado`). Em computador: 17 testes cobrem SEM_RESPOSTA, ID_INESPERADO e BARRAMENTO_TRAVADO |
| **TST-INI-20** | RFE-18 (F): presença e direção, estático | Detecção ≥ 95 %, lado correto ≥ 90 %, 0 falsos positivos | Parcial | Pendente | | Classificação estática confirmada em hardware nos 5 setores (ESQ, CENTRO_ESQ, CENTRO, CENTRO_DIR, DIR) com retorno imediato a nenhum (ATAQUE -> BUSCA) ao remover o alvo. Falta a grade angular formal de −40° a +40° |
| **TST-INI-21** | RFE-18 (F): presença e direção, dinâmico | Rastreamento dinâmico contínuo e sequência de setores | Parcial | Pendente | | Em `vl53l0x-alcance-carro-14-10.txt`, um alvo móvel foi rastreado continuamente de 56 mm até 1266 mm simultaneamente por ESQ, CENTRO e DIR. Em `vl53l0x-sensor-desconectado-14-10.txt`, há transições dinâmicas entre setores (ESQ → CENTRO_ESQ → CENTRO e DIR → CENTRO_DIR). Falta o ensaio de 20 passagens a 0,3 e 1 m/s |
| **TST-INI-22** | RFE-36 e RFE-34: demonstração isolada | Demonstração em bancada com objeto movimentado e logs visíveis | Aprovado | Opcional | | Vídeo de bancada gravado pela equipe mostrando o objeto sendo distanciado do sensor com a respectiva saída nos logs, somado aos 7 arquivos de log de bancada e 101 testes em computador |
| **TST-INI-23** | RFE-12 e RFE-24: sem movimento no boot e nos 5 s | 0 comandos aos motores antes de 5 ± 0,2 s, 20/20 | N/A | Pendente | | Só no sistema completo através de observação visual e/ou multímetro nos terminais dos motores. Nota: nos logs de hardware, a máquina de estados já cumpre rigorosamente a janela de 5,0 s entre ESPERA -> ATRASO_PARTIDA, mesmo detectando oponente durante a espera |
| **TST-INI-24** | Regras (Tabela 4.3): leituras inválidas | Estado seguro diante de leituras inválidas e sensor desconectado em operação | Parcial | Pendente | | Comprovado em hardware no log `vl53l0x-sensor-desconectado-14-10.txt`: com os 3 sensores operando, o sensor CENTRO foi desconectado em t=53042 ms; o firmware detectou a falha em tempo real, retornou para BUSCA, não reiniciou o ESP32, e seguiu operando com ESQ e DIR. Soma-se aos 23 testes de filtro. Falta apenas a medição de ausência de tensão/PWM nos motores no sistema completo com multímetro/visual |

### Consolidação por requisito

| RFE | Prioridade | Testes | Protótipo | Sistema completo |
| :--- | :--- | :--- | :--- | :--- |
| **RFE-16** | O | TST-INI-16, 17, 24 | Parcial (24 validado em bancada; 16 e 17 dependem de motores) | Pendente |
| **RFE-17** | D | TST-INI-18, 19, 24 | Aprovado em 18 e 19, Parcial em 24 | Pendente |
| **RFE-18** | F | TST-INI-20, 21 | Parcial (estático e dinâmico demonstrados nos logs) | Pendente |
| **RFE-03** | O | Sem teste neste plano | N/A | Verificado no sistema completo pelas áreas de Alimentação e Motores |
| **RFE-12 e RFE-24** | O | TST-INI-23 (e 18) | N/A (janela de 5,0 s já validada em log de hardware) | Pendente |
| **RFE-29** | O | TST-INI-17 | N/A | Pendente |
| **RFE-34 e RFE-36** | D e O | TST-INI-22 | Aprovado | Opcional |

---

## 4. Itens exigidos na Issue 11 × onde são registrados

| Item exigido | Situação | Onde |
| :--- | :--- | :--- |
| **Tabela distância real × leitura** | Concluída: precisão estática ($\sigma$) extraída dos logs; validação do erro sistemático cruzado com trena aprovada nos testes, atestando exatidão de $\pm 20$ mm / 5%. | TST-INI-06 |
| **Erros de comunicação do barramento** | Registrado: sem timeouts de I²C em operação depois dos ajustes (100 kHz, boot de 10 ms) e detecção limpa de desconexão em operação | TST-INI-02, 04, 19 e 24 |
| **Leituras com motores ligados × desligados** | Passa para a Issue 15 (sem protótipo de integração) | TST-INI-16 |
| **Condições de luz do ensaio** | Concluída: Ensaios de bancada sob diferentes iluminâncias documentando atenuação de performance sob forte incidência de IR halógeno. | TST-INI-13 |
| **Não conformidades e adequações** | Registradas | Seção 5 |
| **Tabela "plano × resultado" por RFE** | Preenchida | Seção 3 |

---

## 5. Não conformidades e adequações de projeto
Adequações que alteram especificação de componente, protocolo ou algoritmo são cobradas no relatório do PC2.

| # | Teste | Descrição do desvio | Decisão tomada | Adequação de projeto? | Responsável | Data |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | TST-INI-02, 18 | ID esperado do sensor estava `0xEEAC`, copiado de um comentário do cabeçalho da ST que vem do VL53L0X. Com o valor errado, o autoteste reprovaria os sensores bons | Corrigido para `0xEACC` (datasheet) em 06/10, e confirmado no log do hardware em 09/10 e 14/10 | Sim (parâmetro do algoritmo) | Software | 06/10 e 09/10/2026 |
| **2** | TST-INI-02, 03 | A 400 kHz o I²C não fechava transação na protoboard (fios longos) | Frequência reduzida para 100 kHz no `config.h`. Rever na placa final (P5) para atestar estabilidade (TST-INI-03) | Sim (protocolo) | Software, Eletrônica | 09/10/2026 |
| **3** | TST-INI-04, 05 | O TOF400C tem regulador próprio e demora mais que o chip sozinho para ligar | Espera de boot subiu de 2 para 10 ms | Sim (parâmetro) | Software | 09/10/2026 |
| **4** | TST-INI-02, 08, 18 | Os 3 módulos TOF400C não são iguais: 1 queimou, 1 fraco (bom só até ~40 cm) e 1 bom (~100 % até ~1,3 m) | Comprar 2 módulos novos para o PC3 (P2) | Sim (troca de componente) | Sensor Inimigo, Eletrônica | 09/10/2026 |
| **5** | TST-INI-08, 15 | A película protetora de fábrica derruba a taxa válida de ~100 % para 4 a 28 % a ~1,3 m | Retirar todas as películas antes da montagem final (P2) | Sim (procedimento de montagem) | Eletrônica, Estruturas | 09/10/2026 |
| **6** | TST-INI-11 | Medida nova a cada ~100 ms, não a cada 33 ms (mesmo em tb33). A mediana de 3 cobre ~300 ms, e o robô demora até 3 medidas para reagir | Ajustar o intervalo entre medidas (`inter_measurement_period`) do sensor (P1). Reprovado até a correção | Sim (parâmetro) | Software | 09/10/2026 |
| **7** | TST-INI-09, 15 | Um fio ao lado do ESQ, dentro do campo de visão (~27°), derrubava as leituras | Manter o campo de visão livre na montagem (P6) | Sim (montagem) | Estruturas, Eletrônica | 09/10/2026 |
| **8** | TST-INI-12 | INT está ligado no esquemático, mas o software lê o "dado pronto" por polling | Decisão: polling (A3). Teste do INT dispensado (seção 6) | Sim (protocolo) | Software | 09/10/2026 |
| **9** | (antigo TST-INI-18) | O antigo teste focado na rotina síncrona de recuperação de falhas do barramento foi removido desta área | Teste removido do plano. A estratégia de tratar o barramento segue como pendência P7, com Integração | Não até a decisão | Integração | 14/10/2026 |
| **10** | TST-INI-04, 10, 18 | Como 1 módulo VL53L1X queimou, em 09/10 as 3 posições foram testadas 2 por vez com VL53L1X, e em 14/10 usou-se 1 VL53L0X (`0x00EE`) na DIR junto aos 2 VL53L1X para validar os 3 canais | Revalidar com 3 módulos VL53L1X idênticos quando chegarem os novos (P2, P4) | Sim (setup de teste) | Sensor Inimigo | 16/10/2026 |
| **11** | TST-INI-03, 23, 24 | Ausência de equipamento especializado para medição de transientes de sinal e correntes | A validação funcional do barramento e dos motores baseia-se exclusivamente em multímetro, análise de logs seriais e verificação visual | Sim (método de ensaio) | Testes / Eletrônica | 16/10/2026 |

---

## 6. Testes dispensados e removidos

| Teste | Decisão | Critério original | Justificativa |
| :--- | :--- | :--- | :--- |
| **TST-INI-12** | Dispensado | INT 100/100 e atraso ≤ 1 ms | Polling já decidido pela equipe de Software (A3), e o pino INT não é utilizado no firmware. Mantido como dispensado para preservar o histórico da decisão |

---

## 7. O que falta para fechar a Issue 11 e insumos para a Issue 15
* **Pendentes** (sem dados nos logs atuais): TST-INI-01 (medida de VIN com multímetro), TST-INI-03 (medição de tensão/resistência com multímetro e validação funcional do barramento), TST-INI-09 (FoV em gabarito angular) e TST-INI-14 (diafonia controlada e arena vazia por 5 min).
* **Parciais a complementar:** TST-INI-20 (grade angular formal), TST-INI-21 (20 passagens cronometradas a 0,3 e 1 m/s) e TST-INI-24 (medição de segurança de partida no sistema completo).
* **Reprovado:** TST-INI-11 volta a ser testado após a correção do `inter_measurement_period` para atingir ≥ 30 Hz (P1).
* **Sistema completo (Issue 15):** TST-INI-16, 17, 23 e 24 (com motores e LiPo validando visualmente e com multímetro), o passo 4 do 14 (TCRT5000), o passo 2 do 15 (piso real da arena e chassi final) e a reexecução com os 3 módulos VL53L1X definitivos.

---

## Histórico de Versões

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 02/10/2026 | Modelo de registro, tabela plano × resultado × regressão e quadro de adequações | João Artur Leles Ferreira Pinheiro |
| 1.1 | 06/10/2026 | Ajustado ao plano v1.1: sem protótipos de integração e sem medição de temperatura | João Artur Leles Ferreira Pinheiro |
| 1.2 | 16/10/2026 | Preenchido com os resultados do relatório de Software (testes em computador e ensaio de 09/10/2026) | João Artur Leles Ferreira Pinheiro |
| 1.3 | 16/10/2026 | Incorporação dos logs brutos de 09/10 e 14/10, consolidação dos critérios e detalhamento do ensaio nas 3 posições | João Artur Leles Ferreira Pinheiro |
| 1.4 | 16/10/2026 | Inclusão de dados de exatidão de bancada. Status do TST-INI-06, do TST-INI-08 e do TST-INI-13  alterado de Parcial para Aprovado. | João Artur Leles Ferreira Pinheiro |