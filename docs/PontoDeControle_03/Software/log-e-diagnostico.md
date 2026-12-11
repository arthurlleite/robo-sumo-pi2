# Log na Placa e Ferramentas de Diagnóstico

- **Ponto de Controle:** PC3
- **Área:** Software
- **Frente:** Coordenação (ferramentas de teste)
- **Responsável:** Diego Sousa Leite

## Introdução

No PC2, o log do robô só existia com o cabo USB ligado. Na arena isso não serve: o robô luta solto, e o cabo atrapalha justamente nos momentos que interessam (a borda e as quedas). No PC3, o firmware ganhou um **log gravado na própria placa**, além de scripts para medir os sensores na bancada e acompanhar o firmware de combate ao vivo.

Foi com essas ferramentas que se descobriram os cabos trocados, a faixa vista como alvo e o padrão das quedas ([Testes na Arena](testes-na-arena.md) e [Fuga de Borda e Quedas](fuga-de-borda-e-quedas.md)).

## Ferramentas

<p align="center"><strong>Tabela 1: Ferramentas de diagnóstico criadas no PC3.</strong></p>

| Ferramenta | Onde | Para que serve | MR |
| :-- | :-- | :-- | :-- |
| Log na flash | `components/log_flash`, partição `registro` de 2 MB | Grava o log de cada luta na placa, sem cabo. Cada vez que a placa liga é uma sessão nova | [!72](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/72) |
| `scripts/baixar-log.py` | Computador | Baixa as sessões da placa pelo cabo (~7 s) | [!72](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/72) |
| Linha `bordas` no log | Firmware de combate | Os 4 sensores de borda, as marcas de "passou da beirada" e os motores, a cada mudança | [!72](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/72) |
| `scripts/ver-vl53.py` | Firmware de bancada | O que cada VL53 vê, com o sinal, em vários limiares e recortes na mesma rodada | [!71](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/71), [!72](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/72) |
| `scripts/ver-alvo.py` | Firmware de combate | Ao vivo: quais sensores veem o alvo e o estado do robô | [!72](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/72) |
| `scripts/ensaio-vl53.py` e comando de bancada dos VL53 | Firmware de bancada | Ensaio de distância e sinal dos VL53 | [!68](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/68) |
| `scripts/log-serial.py` e comando `fator` | Computador e firmware de bancada | Grava o log da serial num arquivo e ajusta o fator de correção dos motores sem recompilar | [!62](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/62) |
| Log por Wi-Fi | `components/log_wifi`, build `log-wifi` | O log do combate pela rede, **só para teste** (a luta não pode ter comunicação externa) | [!63](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/63) |
| Sondagem do 0x29 | Firmware de combate | Quando um VL53 cai, diz se ele reiniciou (responde no endereço de fábrica) ou ficou mudo | [!71](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/71) |
| Simulador do firmware | `tools/simulador` ([!75](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software/-/merge_requests/75)) | O mesmo firmware rodando no computador, com visor dos logs da placa | Ver [Simulador](simulador.md) |

<p align="center">Fonte: autoria própria.</p>

## Log na flash

### Como funciona

O ESP32-S3 do robô tem 16 MB de flash. A tabela de partições (`partitions.csv`) reserva 2 MB para a partição `registro`. Toda linha que o firmware imprime na serial (`ESP_LOGx`) também é gravada ali.

- Cada vez que a placa liga é uma **sessão** nova, com número de sequência. As sessões antigas ficam guardadas até o espaço dar a volta.
- O log começa com o motivo do reset (chave geral, *brownout*, *watchdog*...), o que ajuda a separar "a placa reiniciou" de "o robô caiu".
- O modo **competição sai sem log**: o build não compila com ele ligado (`CONFIG_ROBO_LOG_FLASH`).

### Como ler

Depois da luta, pluga o cabo e roda:

```bash
python3 scripts/baixar-log.py                 # as 3 últimas sessões
python3 scripts/baixar-log.py --sessoes 6     # mais sessões
python3 scripts/baixar-log.py --arquivo dump.bin   # decodifica um dump salvo
```

O script lê a 115200 baud. Mais rápido, a USB da placa corrompe os dados. Leva ~7 s.

### A linha `bordas`

Desde a versão de 19/11, a cada mudança nos sensores de borda ou nos motores o log grava uma linha como esta:

```text
I (28932) Robo: bordas FE1 FD0 TE1 TD1 | fora FE0 FD1 TE0 TD0 | motores 100 -100
```

<p align="center"><strong>Tabela 2: Campos da linha bordas.</strong></p>

| Campo | Significado |
| :-- | :-- |
| `(28932)` | Tempo desde o boot, em ms |
| `bordas FE1 FD0 TE1 TD1` | Cada sensor: 1 = branco, 0 = preto. Aqui a frente-esquerda e as duas traseiras estão no branco |
| `fora FE0 FD1 TE0 TD0` | Marcas de "passou da beirada": o firmware acha que a frente-direita já saiu da tábua |
| `motores 100 -100` | Comando dos motores esquerdo e direito, em %: aqui, girando no lugar para a direita |

<p align="center">Fonte: autoria própria.</p>

Com essa linha e o vídeo lado a lado, dá para explicar cada queda, quadro a quadro. Também aparecem no log o plano de cada fuga (`fuga: plano FRENTE, repeticao 1`), as mudanças de estado, a detecção dos VL53 e a duração do laço (`laco: media 10 us, maximo 38 us`).

## Logs de 19/11

Os logs das lutas de 19/11 foram baixados da placa e estão nesta documentação.

<p align="center"><strong>Tabela 3: Logs gravados na placa em 19/11.</strong></p>

| Arquivo | Luta | Tem a linha `bordas`? |
| :-- | :-- | :-: |
| [log-placa-arena-vazia-19-11.txt](assets/logs/log-placa-arena-vazia-19-11.txt) | 17:16, pinos destrocados | não |
| [log-placa-roi-19-11.txt](assets/logs/log-placa-roi-19-11.txt) | 17:48, recorte (ROI) | não |
| [log-placa-dir-gira-19-11.txt](assets/logs/log-placa-dir-gira-19-11.txt) | 17:57, DIR sozinho só gira | não |
| [log-placa-arco-19-11.txt](assets/logs/log-placa-arco-19-11.txt) | 18:12, busca em arco | não |
| [log-placa-arco2-19-11.txt](assets/logs/log-placa-arco2-19-11.txt) | 18:20, sem limite com sensor morto | não |
| [log-placa-queda-19-11.txt](assets/logs/log-placa-queda-19-11.txt) | ~18:30, 216 s, queda no fim | não |
| [log-placa-quedas2-19-11.txt](assets/logs/log-placa-quedas2-19-11.txt) | ~18:45, 20 s e 132 s, as duas com queda | sim |
| [log-placa-queda3-19-11.txt](assets/logs/log-placa-queda3-19-11.txt) | 18:58, regra do canto | sim |
| [log-placa-queda4-19-11.txt](assets/logs/log-placa-queda4-19-11.txt) | 19:06, queda na quina | sim |
| [log-placa-queda5-19-11.txt](assets/logs/log-placa-queda5-19-11.txt) | 19:14, preso na faixa | sim |
| [log-placa-1924-19-11.txt](assets/logs/log-placa-1924-19-11.txt) | 19:24, girando na faixa | sim |
| [log-placa-1931-19-11.txt](assets/logs/log-placa-1931-19-11.txt) | 19:31, volta ao firmware das 17:57 | não |
| [log-placa-lutas-19-11.txt](assets/logs/log-placa-lutas-19-11.txt) | Outras sessões curtas do dia | não |

<p align="center">Fonte: autoria própria.</p>

O mesmo log pode ser aberto no **visor de log** do [Simulador](simulador.md#visor-de-log), que mostra numa linha do tempo o estado, os sensores e os motores de cada instante.

## Medir os sensores de inimigo

### Na bancada: `ver-vl53.py`

Com o firmware de bancada gravado, o script mede os 3 VL53 várias vezes por rodada e compara limiares e recortes na hora:

```bash
python3 scripts/ver-vl53.py /dev/cu.usbmodem101 --sinais 1024,512,256
python3 scripts/ver-vl53.py /dev/cu.usbmodem101 --por-sensor esq=512,centro=256,dir=512
python3 scripts/ver-vl53.py /dev/cu.usbmodem101 --roi "16 8 8 11"        # só a metade de cima
python3 scripts/ver-vl53.py /dev/cu.usbmodem101 --l0sinais 250,100,50    # limites do VL53L0X
```

Foi assim que saíram as tabelas de alcance, de limiar e do recorte em [Testes na Arena](testes-na-arena.md#1911-tarde-sensores-de-inimigo-na-bancada).

### No combate: `ver-alvo.py`

```bash
python3 scripts/log-serial.py /dev/cu.usbmodem101 combate.txt   # num terminal
python3 scripts/ver-alvo.py combate.txt                          # em outro
```

Com o firmware de combate, o `log-serial.py` grava a serial num arquivo, e o `ver-alvo.py` lê esse arquivo enquanto ele cresce e mostra, a cada meio segundo, quais sensores veem o alvo, a direção concluída (`ESQ`, `CENTRO`, `ESQ_E_DIR`...) e o estado do robô. Com ele se mediu, por exemplo, que o objeto inclinado a 50 cm era lido como `ESQ_E_DIR` em ~98% do tempo.

## Referências

1. GRUPO 03. *Firmware do Robô de Sumô (repositório `software`): README, `components/log_flash` e `scripts/`.* Disponível em: [repositório software](https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/software).
2. ESPRESSIF. *ESP-IDF Programming Guide: Partition Tables.* Disponível em: [docs.espressif.com](https://docs.espressif.com/projects/esp-idf/en/stable/esp32s3/api-guides/partition-tables.html).

## Histórico de Versões

<p align="center"><strong>Tabela 4: Histórico de versões.</strong></p>

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 24/11/2026 | Criação da página: log na flash, linha `bordas`, logs de 19/11 e scripts de diagnóstico | Diego Sousa Leite |
| 1.1 | 01/12/2026 | Simulador na `main` (!75) | Diego Sousa Leite |

<p align="center">Fonte: autoria própria.</p>
