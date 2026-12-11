# Sensor de Borda

**Ponto de Controle:** PC1
**Área:** Eletrônica/Energia
**Responsável:** Raphaela Guimarães.

---

## 1. Objetivo e escopo

Definir e justificar o sensor responsável por detectar a borda da arena, sua quantidade, seu posicionamento no chassi e sua interface elétrica com o ESP32.

A saída da área de combate é critério direto de derrota. Isso torna o sensor de borda um item crítico: sua falha custa o round imediatamente, independentemente de quão bem funcionem os demais subsistemas do robô.

Ficam fora do escopo a estratégia de combate, o algoritmo de manobra evasiva e a detecção do robô oponente.

---

## 2. A arena

| Parâmetro | Valor |
|---|---|
| Dimensão externa total | 2,20 m × 2,20 m |
| Área central (preta) | 1,80 m × 1,80 m |
| Largura da faixa branca perimetral | 0,20 m |
| Material | Chapa de madeira / compensado |
| Acabamento | Pintura preta na área central, pintura branca na faixa |
| Desnível na borda | Ausente (chapa apoiada sobre o piso) |

Três consequências de projeto decorrem diretamente dessa geometria.

**Não existe degrau a ser detectado.** A arena é uma chapa plana apoiada no piso do anfiteatro. Sensores de distância apontados para o solo são inaplicáveis a esta função. A única grandeza física disponível para distinguir "dentro" de "borda" é o contraste óptico entre a tinta preta e a tinta branca.

**A margem de reação é generosa.** A faixa branca de 200 mm é uma zona de aviso muito ampla quando comparada ao padrão japonês de sumô, que usa 25 mm em dohyô de 1,54 m. Isso reduz drasticamente a exigência de velocidade de resposta e permite adotar uma solução simples e barata sem comprometer a confiabilidade.

**O contraste é de tinta contra tinta, não de fita contra madeira.** A refletância no infravermelho próximo depende do pigmento, e não da cor percebida a olho nu. Algumas tintas pretas, especialmente as que não usam negro de fumo, refletem infravermelho de forma significativa. Esse é o principal risco do subsistema.

---

## 3. O que o sensor precisa entregar

- Distinguir a superfície preta da faixa branca com margem de sinal suficiente para operar com limiar fixo.
- Latência de detecção de no máximo 2 ms, do cruzamento óptico ao sinal estável na entrada do ESP32.
- Operar sob a iluminação do anfiteatro sem falso negativo por luz ambiente.
- Fornecer saída compatível com nível lógico de 3,3 V.
- Permitir ajuste de limiar no local da competição, sem recompilar firmware.
- Suportar os impactos e vibrações do combate sem desalinhamento.
- Consumir no máximo 150 mA no barramento de 3,3 V, somados todos os canais.
- Permitir identificar qual região do chassi cruzou a borda, para orientar a manobra evasiva.

---

## 4. Escolha do sensor

### 4.1 Alternativas avaliadas

| Opção | Princípio | Distância de trabalho | Custo unit. aprox. | Avaliação |
|---|---|---|---|---|
| **Módulo sensor óptico reflexivo TCRT5000 com comparador LM393** | Refletância infravermelha, emissor e receptor no mesmo encapsulamento, separados por barreira óptica | 1–5 mm (pico ≈ 2,5 mm) | R$ 6–12 | **Selecionado.** Melhor relação entre contraste, custo e disponibilidade. Saída digital pronta e limiar ajustável |
| Módulo de obstáculo infravermelho (LED e fotodiodo separados, sem barreira óptica) | Refletância infravermelha de feixe largo | 20–300 mm ajustável | R$ 5–10 | Descartado. O feixe largo enxerga também o piso fora da arena e a lateral do robô adversário. É projetado para detectar presença de obstáculo, não para discriminar refletância de superfície |
| QRE1113 / QTR-1RC (Pololu) | Refletância infravermelha, encapsulamento reduzido | 1–3 mm | R$ 30–60 | Superior em repetibilidade, mas o custo e o prazo de importação não se justificam diante da margem de 200 mm disponível. Mantido como contingência |
| Sensor de cor (TCS3200 / TCS34725) | Colorimetria RGB com LED branco | 5–15 mm | R$ 25–40 | Descartado como solução primária. O tempo de integração fica na faixa de dezenas de milissegundos, incompatível com a latência exigida. Considerado apenas como contingência caso a tinta preta se mostre refletiva no infravermelho |
| Tempo de voo (VL53L0X) apontado ao solo | Medida de distância | 30–1200 mm | R$ 25–40 | Inaplicável. A arena não possui degrau |
| LDR com LED branco | Fotorresistência | 3–10 mm | R$ 3 | Descartado. Tempo de resposta de 10 a 100 ms e forte deriva com temperatura e com luz ambiente |

### 4.2 Decisão e justificativa

**Selecionado: módulo sensor óptico reflexivo TCRT5000 com comparador LM393 — 4 unidades.**

O módulo reúne três elementos numa única placa: o par emissor/receptor infravermelho encapsulado no TCRT5000, um trimpot que define a tensão de referência e um comparador LM393 que converte a leitura em nível lógico.

**Adequação ao princípio físico disponível.** Sem degrau na borda, o contraste de refletância é a única grandeza mensurável. O TCRT5000 é um sensor de refletância dedicado, com barreira óptica interna que impede o acoplamento direto entre emissor e receptor — característica que os módulos de obstáculo não têm e que é justamente o que garante a leitura da superfície logo abaixo do sensor.

**Margem de reação compatível.** A faixa de 200 mm dispensa a precisão de sensores de alto desempenho. O cálculo da Seção 6.4 mostra que o conjunto atende com folga à velocidade máxima prevista para o robô.

**Saída digital rápida e pronta para uso.** O comparador entrega uma transição limpa em coletor aberto, com atraso de propagação da ordem de microssegundos. A entrada do ESP32 pode ser tratada por interrupção externa, sem consumir tempo de laço nem canal de conversor analógico-digital.

**Limiar ajustável em campo.** O trimpot permite calibrar o ponto de disparo diante da arena real, no dia da competição, sem alterar firmware. É a mitigação direta do risco de refletância imprevista da tinta.

**Custo, disponibilidade e manutenibilidade.** Componente de prateleira no mercado nacional, com reposição imediata. É viável levar unidades reservas à competição e substituir um módulo danificado por impacto em poucos minutos.

**Baixa complexidade de integração.** Três fios por sensor, sem barramento compartilhado, sem biblioteca de protocolo e sem risco de travamento de barramento — situação em que um sensor defeituoso derrubaria os demais, como aconteceria em I²C.

### 4.3 Variantes comerciais: atenção na aquisição

O termo "módulo sensor de linha TCRT5000" abrange formatos distintos no mercado, e nem todos servem para esta aplicação.

| Variante | Descrição | Adequação |
|---|---|---|
| **Canal único, com trimpot, saída digital e saída analógica** | Uma placa pequena por sensor, com quatro pinos | **Especificada.** Permite montagem independente nos quatro cantos do chassi e mantém a saída analógica disponível para calibração |
| Canal único, apenas com saída digital | Mesma placa, sem o pino analógico exposto | Funciona em operação, mas inviabiliza o levantamento da curva de refletância da arena. Aquisição desaconselhada |
| Barra de 2, 3, 4 ou 5 canais | Todos os sensores numa única placa alinhada | Inadequada. O formato pressupõe sensores enfileirados na dianteira, como em seguidor de linha. Não permite cobrir a traseira do chassi nem posicionar sensores nos cantos |
| TCRT5000 avulso | Apenas o encapsulamento, sem placa | Exige projetar o condicionamento e o comparador na placa própria da equipe. Tecnicamente superior em integração, mas acrescenta escopo de projeto de PCI. Não adotado nesta iteração |

Critério de compra: quatro módulos de canal único, com trimpot e com os pinos VCC, GND, saída digital e saída analógica expostos, mais duas unidades reservas.

Comprar todas as unidades do mesmo lote e do mesmo fornecedor não é formalidade. Módulos de fabricantes diferentes variam no valor do resistor série do emissor, na polaridade da saída digital e no valor do resistor de pull-up, o que produziria comportamento assimétrico entre os quatro cantos do robô.

---

## 5. Funcionamento

### 5.1 Princípio físico

O TCRT5000 contém um LED emissor de infravermelho, com comprimento de onda em torno de 950 nm, e um fototransistor receptor. Os dois ficam lado a lado no mesmo encapsulamento, separados por uma barreira óptica opaca que impede o receptor de enxergar o emissor diretamente.

O emissor ilumina a superfície continuamente. Parte da radiação volta e incide sobre o fototransistor:

- **Superfície branca** → alta refletância → alta corrente de coletor no fototransistor.
- **Superfície preta** → baixa refletância, pois a tinta absorve a radiação → baixa corrente de coletor.

A corrente do fototransistor circula por um resistor de carga e se converte em tensão. Essa tensão é a grandeza que representa a refletância da superfície sob o sensor.

### 5.2 Cadeia de sinal

```
  Superfície da arena
          ▲   │
   (emite)│   │(reflete)
          │   ▼
  ┌───────────────────┐
  │  LED IR ─ Fototr. │   TCRT5000
  └─────────┬─────────┘
            │  tensão proporcional à refletância
            ▼
     ┌──────────────┐
     │   Trimpot    │──── tensão de referência (limiar ajustável)
     └──────┬───────┘
            ▼
     ┌──────────────┐
     │    LM393     │   comparador: V_sensor  x  V_limiar
     │ (coletor     │
     │  aberto)     │
     └──────┬───────┘
            │
   ┌────────┴────────┐
   │  pull-up + LED  │
   │   indicador     │
   └────────┬────────┘
            ▼
      DO ──► GPIO do ESP32 (nível lógico, borda detectável por interrupção)

      AO ──► (saída analógica bruta, tomada antes do comparador)
```

### 5.3 Comportamento das saídas

**Saída digital (DO).** Comuta quando a tensão do fototransistor cruza o limiar ajustado no trimpot. A polaridade — nível baixo sobre branco ou sobre preto — varia entre fabricantes e precisa ser levantada experimentalmente com o módulo adquirido, antes de ser fixada no firmware. A polaridade deve ficar exposta como constante de configuração, e não embutida na lógica de decisão.

**Saída analógica (AO).** Entrega a tensão bruta do fototransistor. Não é usada no laço de combate, mas é o instrumento correto para levantar a curva de refletância da arena e escolher o ponto de ajuste do trimpot durante os testes.

### 5.4 Limitações conhecidas

| Limitação | Efeito | Mitigação adotada |
|---|---|---|
| Faixa útil de altura estreita, de 1 a 5 mm | Perda de contraste se o sensor subir demais ou raspar o piso | Suporte com rasgo de ajuste vertical e altura nominal de 4 ± 1 mm |
| Sensibilidade à luz ambiente: o fototransistor responde a infravermelho de qualquer origem, inclusive lâmpadas incandescentes e luz solar | Falso "branco" com o robô sobre área preta | Saia opaca ao redor de cada sensor, montagem baixa e calibração no local com a iluminação de competição ligada |
| Emissor sempre ligado, sem modulação | Não há rejeição ativa de luz ambiente | Aceito, mitigado pela blindagem física. Evolução possível: chavear a alimentação dos emissores por GPIO e medir a diferença entre emissor ligado e desligado pela saída analógica |
| Dependência do pigmento da tinta, não da cor aparente | Risco de contraste insuficiente | Ensaio obrigatório sobre a arena real ou sobre amostra do mesmo lote de tinta, antes de congelar o projeto |
| Superfície com brilho, em tinta acetinada ou brilhante | Reflexão especular pode saturar o receptor mesmo sobre o preto | Ensaio. Inclinação do sensor em 5 a 10° caso se confirme |

---

## 6. Quantidade e posicionamento

### 6.1 Quantidade: quatro sensores

| Quantidade | Cobertura | Avaliação |
|---|---|---|
| 2 (frontais) | Somente avanço | Insuficiente. O robô perde o round quando é empurrado para fora, ou seja, andando de ré. Sem sensores traseiros, o cenário mais provável de derrota fica descoberto |
| **4 (um por canto)** | Avanço, ré e aproximações oblíquas, com identificação de lado | **Adotado.** Cobre todas as direções principais de deslocamento com o menor número de canais |
| 6 (quatro cantos e duas laterais) | Acrescenta detecção lateral pura | Ganho marginal. Num chassi de 200 × 200 mm com tração diferencial, o deslocamento puramente lateral não é condição de operação prevista. O custo em cabeamento, massa e pinos não se justifica nesta iteração |

Os quatro sensores são identificados como S1 (frente-esquerda), S2 (frente-direita), S3 (trás-direita) e S4 (trás-esquerda). Prever duas unidades reservas, já calibradas, no kit de competição.

### 6.2 Posicionamento no chassi

```
                        FRENTE
        ┌──────────────────────────────────────┐
   ▲    │  ● S1                        S2 ●    │   ▲
   │15  │                                      │   │15
   ▼    │                                      │   ▼
        │                                      │
        │            [ ESP32 / PCI ]           │
        │                                      │
   ▲    │                                      │   ▲
   │15  │  ● S4                        S3 ●    │   │15
   ▼    └──────────────────────────────────────┘   ▼
                       TRASEIRA
        │◄──15──►│                    │◄──15──►│
        │◄──────────── 200 mm ────────────────►│

        Cotas em milímetros, referidas ao envelope de partida.
        Recuo de 15 mm em relação a cada face externa.
```

Critérios que definem o posicionamento:

- **O mais próximo possível do perímetro.** Cada milímetro de recuo é subtraído diretamente da distância disponível para frear.
- **Recuo mínimo de 15 mm** em relação à face externa, para proteger o sensor do contato direto com o robô adversário e com a rampa de ataque.
- **Simetria nos dois eixos**, de modo que o comportamento evasivo seja idêntico em avanço e em ré.
- **Atenção à lâmina frontal.** Se a estrutura mecânica projetar uma lâmina à frente do chassi, S1 e S2 ficam atrás dela e a lâmina cruzará a borda antes da detecção. O comprimento dessa projeção precisa ser somado ao recuo efetivo no cálculo da seção seguinte. Este ponto exige alinhamento com a equipe de mecânica.
- **Nenhum sensor na sombra** de rodas, esteiras ou suportes, que reduziriam a iluminação da superfície e deslocariam o limiar.

### 6.3 Altura de montagem

| Parâmetro | Valor |
|---|---|
| Altura nominal da face do sensor ao piso | 4 mm |
| Tolerância admissível | ± 1 mm |
| Faixa de ajuste do suporte | 2 a 8 mm |

O suporte deve ser impresso em 3D com rasgo vertical, ou furo oblongo, para ajuste fino. O sensor deve ficar recuado dentro de um alojamento, de modo que o próprio suporte funcione como batente contra impacto e como saia óptica contra luz ambiente.

Pontos a verificar com a equipe de mecânica: altura livre do solo compatível com 4 mm de altura de sensor; empenamento da chapa de compensado e emendas entre chapas, que podem gerar variação local de altura; e deformação do suporte sob impacto, já que o sensor não pode sair permanentemente da faixa útil.

### 6.4 Margem de frenagem

Distância disponível entre a detecção e a saída da chapa:

```
d_disponível = 200 mm (faixa branca) − 15 mm (recuo do sensor) = 185 mm
```

Distância necessária para parar:

```
d_parada = v · t_reação + v² / (2 · a)
```

Orçamento de latência:

| Etapa | Contribuição |
|---|---|
| Sensor, comparador e filtro do módulo | ≈ 1 ms |
| Interrupção e laço de controle do ESP32 | ≈ 2 ms |
| Driver e inversão da corrente no motor | ≈ 5 ms |
| **Total adotado** | **10 ms** |

A desaceleração é limitada pela tração disponível, `a = μ · N / m`. Com massa de 3,0 kg e coeficiente de atrito de aproximadamente 0,6, para borracha sobre madeira pintada:

- Sem força normal adicional: `a ≈ 5,9 m/s²`
- Com 30 N de força normal adicional, obtidos por ímãs: `a ≈ 11,9 m/s²`

| Velocidade | d_parada (a = 5,9 m/s²) | d_parada (a = 11,9 m/s²) |
|---|---|---|
| 0,5 m/s | 26 mm | 16 mm |
| 1,0 m/s | 95 mm | 52 mm |
| 1,5 m/s | 206 mm — não atende | 110 mm |
| 2,0 m/s | 359 mm — não atende | 188 mm — não atende |

Conclusões:

- Com 185 mm disponíveis e sem força normal adicional, a velocidade máxima segura fica em torno de **1,4 m/s**.
- Com sistema de aumento de força normal, a margem se estende até cerca de **1,9 m/s**.
- Recomenda-se limitar a velocidade em modo de busca a **1,0 m/s**, o que dá 95 mm de distância de parada e fator de segurança próximo de 1,9, liberando velocidade plena apenas em modo de ataque, quando o robô já está em contato com o adversário.
- A frenagem ativa, por curto nos terminais do motor ou por inversão, é necessária. Em roda livre a desaceleração cai a uma fração dos valores acima e a margem se perde.

Esses valores precisam ser confirmados experimentalmente depois que motores e rodas forem definidos.

---

## 7. Interface elétrica com o ESP32

### 7.1 Pinos do módulo sensor

| Pino | Direção | Função |
|---|---|---|
| VCC | entrada | Alimentação do módulo: emissor infravermelho, comparador e LEDs indicadores |
| GND | — | Referência |
| DO | saída | Saída digital do comparador, em coletor aberto com pull-up no próprio módulo |
| AO | saída | Tensão bruta do fototransistor |

### 7.2 Tipos de pino necessários no ESP32

| Sinal | Tipo de pino no ESP32 | Requisitos |
|---|---|---|
| VCC | Saída do barramento de 3,3 V (pino `3V3`) | Cerca de 20 mA por módulo, ou 80 mA para os quatro |
| GND | `GND` | Referência comum, com aterramento em estrela junto à placa de lógica |
| DO | **Entrada digital com capacidade de interrupção** | Qualquer GPIO. Nível de entrada obrigatoriamente até 3,3 V |
| AO | **Entrada analógica do bloco ADC1** | Faixa de 0 a 3,3 V. Somente ADC1: o ADC2 tem restrições de uso e não deve ser empregado |

### 7.3 Compatibilidade de nível lógico

Este é o ponto de maior atenção da integração. O ESP32 opera com lógica de 3,3 V e **não é tolerante a 5 V** nas entradas. Os módulos costumam ser alimentados em 5 V, caso em que o pull-up interno leva a saída digital a 5 V em repouso, o que degrada o GPIO ao longo do tempo.

| Solução | Como fazer | Observação |
|---|---|---|
| **A — alimentar o módulo em 3,3 V** | Ligar VCC ao barramento de 3,3 V | **Recomendada.** O LM393 opera a partir de 2 V. A corrente do emissor cai, já que o resistor série costuma ser dimensionado para 5 V, reduzindo a emissão. É aceitável a 4 mm de altura, mas precisa ser confirmado em ensaio |
| B — alimentar em 5 V e refazer o pull-up | Remover o resistor de pull-up do módulo e instalar 10 kΩ da saída digital para 3,3 V | Aproveita a emissão plena do infravermelho. Exige retrabalho no módulo. Funciona porque a saída do comparador é em coletor aberto |
| C — alimentar em 5 V com divisor ou conversor de nível | Divisor de 10 kΩ e 20 kΩ, ou CI de translação | Acrescenta componentes e atraso, sem vantagem sobre a solução B |

Adotada a solução A, mantendo a B como contingência caso o ensaio de contraste indique margem insuficiente.

### 7.4 Alocação sugerida de GPIO

Referência: ESP32-WROOM-32, placa DevKit V1. Ajustar caso a equipe adote outra variante.

| Sensor | GPIO sugerido | Justificativa |
|---|---|---|
| S1 (frente-esquerda) | GPIO 36 (VP) | Os pinos de 34 a 39 são somente entrada, o que os torna ideais para sensores e libera os GPIOs bidirecionais para os drivers de motor |
| S2 (frente-direita) | GPIO 39 (VN) | idem |
| S3 (trás-direita) | GPIO 34 | idem |
| S4 (trás-esquerda) | GPIO 35 | idem |

Restrições a respeitar na alocação:

- Evitar os GPIOs 0, 2, 5, 12 e 15, que são pinos de strapping: o nível presente neles durante o boot altera o modo de inicialização do ESP32.
- Não utilizar os GPIOs de 6 a 11, ligados à memória flash interna.
- Os pinos de 34 a 39 não possuem pull-up nem pull-down internos. Como o módulo já traz pull-up próprio, isso não é problema em operação normal. Ainda assim, prever um pull-up externo de 10 kΩ na placa, para que a entrada assuma estado definido caso o conector se solte durante o combate.

### 7.5 Diagrama de conexão

<div style="overflow-x:auto;">
<img src="../assets/diagrama-conexao-sensor-borda.svg" alt="Diagrama de conexão entre o barramento de 3,3 V, o ESP32-WROOM-32 e o módulo TCRT5000+LM393 (S1..S4): o pino 3V3 do ESP32 alimenta o VCC dos sensores, o GND é referência comum, a saída digital DO vai para um GPIO de entrada com interrupção (34/35/36/39) e a saída analógica AO vai para um GPIO com ADC1 (32/33)." style="max-width:100%; height:auto;">
</div>

O arquivo-fonte editável do diagrama (formato [diagrams.net](https://app.diagrams.net/)) está em [`docs/PontoDeControle_01/Eletronica-Energia/assets/diagrama-conexao-sensor-borda.drawio`](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/projeto-grupo-03/-/blob/main/docs/PontoDeControle_01/Eletronica-Energia/assets/diagrama-conexao-sensor-borda.drawio) — para editar visualmente, baixe o arquivo e abra em app.diagrams.net (File → Open from → Device). [Ver pasta de assets no GitLab](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/projeto-grupo-03/-/tree/main/docs/PontoDeControle_01/Eletronica-Energia/assets).

### 7.6 Cabeamento e imunidade a ruído

- **Conector JST-XH de três vias** por sensor, com VCC, GND e saída digital, chaveado mecanicamente para impedir inversão.
- **Cabo trançado de três vias**, 26 AWG, com o condutor de GND adjacente ao de sinal.
- **Capacitor cerâmico de 100 nF** entre VCC e GND, montado junto ao módulo, para desacoplamento local.
- **Roteamento fisicamente separado** dos cabos de potência dos motores. Onde o cruzamento for inevitável, que ocorra em ângulo reto.
- **Sem protoboard e sem fiação solta.** Todas as conexões soldadas ou conectorizadas, com os cabos fixados ao chassi por abraçadeiras ou passa-fios, sem trechos livres sujeitos a vibração.

---

## 8. Plano de validação

| # | Ensaio | Critério de aceitação |
|---|---|---|
| 1 | Curva de refletância: ler a saída analógica sobre preto e sobre branco, com o módulo a 2, 4, 6 e 8 mm de altura | Diferença de tensão entre preto e branco de no mínimo 1,0 V na altura de 4 mm |
| 2 | Contraste com alimentação em 3,3 V comparado a 5 V | Contraste em 3,3 V suficiente para ajuste estável do trimpot. Caso contrário, migrar para a solução B da Seção 7.3 |
| 3 | Imunidade à luz ambiente: repetir o ensaio 1 com a iluminação do anfiteatro ligada e desligada, e sob incidência direta de luminária | Variação da leitura sobre o preto inferior a 30 % da margem de contraste |
| 4 | Ruído de motor: monitorar as quatro saídas digitais com os motores em carga máxima, robô suspenso, por 60 s | Nenhuma transição espúria |
| 5 | Distância de parada: acelerar até velocidade plena em direção à faixa branca e medir a distância percorrida após a detecção | Parada dentro de 185 mm, em 20 repetições sem falha |
| 6 | Cobertura direcional: aproximar da borda em avanço, em ré e nas quatro diagonais | Detecção correta e identificação do sensor acionado em todos os casos |
| 7 | Falha de sensor: desconectar cada sensor com o robô em operação | Sistema entra em parada segura |
| 8 | Resistência a impacto: 10 colisões frontais em velocidade plena contra anteparo rígido | Altura dos sensores mantida em 4 ± 1 mm, sem módulo solto ou trincado |

Os ensaios 1, 2 e 3 devem ser executados sobre a arena definitiva ou sobre amostra pintada com o mesmo lote de tinta. Realizá-los sobre papel ou fita isolante não é representativo e invalida a calibração.

---

## 9. Riscos

| Risco | Probabilidade | Impacto | Mitigação |
|---|---|---|---|
| A tinta preta reflete infravermelho de forma significativa, anulando o contraste | Média | Crítico | Antecipar o ensaio de curva de refletância sobre a arena real. Contingência: sensor de cor com LED branco, ou par LED branco e fototransistor visível, aceitando maior latência |
| Luz ambiente do anfiteatro satura o fototransistor | Média | Alto | Saia opaca no suporte, montagem baixa e calibração no local. Contingência: chavear os emissores por GPIO e medir por diferença |
| Empenamento ou emenda da chapa altera a altura efetiva | Média | Médio | Tolerância de ± 1 mm no projeto do suporte, inspeção da arena antes da partida e recalibração do trimpot no local |
| Sensor danificado ou deslocado por impacto | Alta | Alto | Alojamento recuado, duas unidades reservas calibradas e ensaio de impacto |
| Ruído dos motores gera falsa detecção e paralisa o robô no centro da arena | Média | Alto | Desacoplamento, cabo trançado e separação física dos cabos de potência |
| Lâmina frontal projeta-se além dos sensores e cruza a borda antes da detecção | Média | Alto | Alinhamento com a mecânica e recálculo da margem de frenagem com o recuo efetivo |
| Polaridade da saída digital diferente da suposta no firmware | Baixa | Médio | Levantar experimentalmente e expor a polaridade como constante de configuração |

---

## 10. Lista de materiais

| Item | Qtd. | Observação |
|---|---|---|
| Módulo sensor de linha TCRT5000, canal único, com comparador LM393, trimpot e pinos VCC / GND / DO / AO | 6 | 4 em uso e 2 reservas, mesmo lote e mesmo fornecedor. Não utilizar barra multicanal |
| Conector JST-XH de 3 vias, macho e fêmea | 6 pares | |
| Cabo flexível de 3 vias, 26 AWG, trançado | 1,5 m | |
| Resistor de 10 kΩ, 1/8 W | 4 | Pull-up externo na placa |
| Capacitor cerâmico de 100 nF | 6 | Desacoplamento junto a cada módulo |
| Suporte impresso em 3D, com rasgo de ajuste vertical e saia óptica | 4 | Projeto sob responsabilidade da mecânica |
| Parafuso M2 × 8 mm com porca | 8 | Fixação dos módulos aos suportes |

---

## 11. Pontos em aberto

1. Variante do ESP32 adotada pela equipe. A alocação de GPIO da Seção 7.4 vale para o WROOM-32 e precisa ser revista para as demais.
2. ~~Critério exato de derrota na nova arena: a perda ocorre ao tocar a faixa branca ou ao sair completamente da chapa?~~ **Resolvido:** a perda ocorre quando o robô sai completamente da tábua (cai para fora dela); tocar ou cruzar a faixa branca, por si só, não é derrota. A hipótese adotada neste documento, com parada dentro da faixa branca, está confirmada.
3. Geometria final do chassi: recuo real dos sensores, projeção da lâmina frontal e altura livre do solo.
4. Velocidade máxima real do robô, após definição de motores, redução e rodas.
5. Uso ou não de sistema de aumento de força normal, que altera diretamente a velocidade máxima segura.
6. Espessura da chapa da arena, para avaliar se existe degrau residual na borda externa.


## Histórico de Versão

| Versão | Data | Descrição | Responsável |
| ------ | ---- | --------- | ----------- |
| 1.0    |   10/09/2026   |Criação do Documento|Raphaela Guimarães|
| 1.1    |   11/09/2026   |Substituição do diagrama Mermaid da Seção 7.5 (que não renderizava no GitLab Pages) por um diagrama SVG estático, com arquivo-fonte editável em diagrams.net; confirmação do critério de derrota por saída da tábua (Seção 11, item 2)|Arthur Carvalho Leite|
| 1.2    |   11/09/2026   |Adição do link para a pasta de assets no GitLab|Arthur Carvalho Leite|