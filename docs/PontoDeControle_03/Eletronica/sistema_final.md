# Sistema Final - Eletrônica

**Ponto de Controle:** PC3

**Área:** Eletrônica

**Responsável:** Rodrigo Henrique Klein de Borba Oliveira

**Base:** robô montado na estrutura final, apresentado no PC3 (27/11/2026) e no torneio da FIT (02/12/2026)

---

## 1. Ponto de Controle 3 e apresentação

Durante o terceiro ponto de controle, o foco do subsistema de eletrônica foi montar o sistema na estrutura final e auxiliar nos testes de funcionamento do robô. As principais atividades foram:

- Solda dos conectores de potência;
- Montagem da distribuição de energia com conectores Wago;
- Crimpagem dos terminais dos conectores JST e Molex;
- Proteção da bateria;
- Fixação dos sensores, placas, bateria, botões e LEDs;
- Calibração dos sensores de borda;
- Montagem dos componentes através dos conectores;
- Acompanhamento dos testes para acionamento do sistema.

## 2. Sistema final

O sistema final foi montado em diferentes versões da estrutura. A seguir estão imagens do estado final do robô, apresentado no PC3 e na apresentação final.

![Vista frontal do robô montado: rampa de alumínio na frente, painéis em ACM preto com cantoneiras vermelhas, as três janelas dos sensores de oponente na parede frontal e, no topo, o LED vermelho aceso e o botão de partida](assets/sistema-final-61.jpg)

Figura 1: Vista frontal do robô final. Fonte: equipe, 2026.

![Vista de cima do robô montado: painel com os LEDs e o botão de partida, a ESP32-S3 na placa perfurada, os dissipadores dos dois drivers e um cabo vermelho de potência](assets/sistema-final-62.jpg)

Figura 2: Vista superior do robô final. Fonte: equipe, 2026.

Levantando o tampo superior do robô, é possível analisar o interior do sistema eletrônico.

![Interior do robô com o tampo levantado: placa perfurada com a ESP32-S3, conectores JST dos sensores, os dois drivers BTS7960 com dissipadores e a fiação de potência em vermelho](assets/sistema-final-63.jpg)

Figura 3: Interior do robô com o tampo levantado. Fonte: equipe, 2026.

Todos os componentes que não estavam diretamente montados na placa final foram ligados ao sistema por conectores específicos. Isso facilitou a montagem e a manutenção do robô. Todos os conectores têm uma única posição de encaixe, o que reduz bastante o risco de avaria de componentes. O único componente perdido foi um sensor TOF, na primeira etapa do projeto, por temperatura indevida na solda dos pinos.

![Detalhe da placa perfurada principal: ESP32-S3, fiação de sinal colorida, conectores JST e, abaixo, os dois drivers BTS7960 com os dissipadores](assets/sistema-final-64.jpg)

Figura 4: Placa principal e drivers dos motores. Fonte: equipe, 2026.

![Detalhe de um driver IBT-2 (BTS7960) com o conector XT60 da potência e os bornes verdes de saída para o motor, ao lado da placa principal](assets/sistema-final-65.jpg)

Figura 5: Driver IBT-2 com conectores dedicados. Fonte: equipe, 2026.

Até mesmo os drivers IBT-2 têm conectores dedicados diretamente na placa. Os conectores também tornaram o sistema modular: cada estrutura do robô (tampo, suporte intermediário, parede frontal e chassi principal) pode ser desmontada e desconectada sem afetar as outras.

## 3. Melhorias possíveis

Algumas melhorias possíveis para o circuito final seriam:

- Melhor acesso para a calibração dos sensores IR de borda;
- Consolidação da placa principal em uma PCB;
- Melhor organização dos fios no espaço interno do robô;
- Melhor acesso ao fusível geral do sistema;
- Pontos de teste facilmente acessíveis.

## 4. Documentos relacionados

- [Esquemático Final (PC2)](../../PontoDeControle_02/Eletronica-Energia/diagrama-final.md): continua válido para o robô final, conforme conferido pela Eletrônica em 04/12/2026
- [Integração dos Subsistemas](../Geral/integracao.md)

## Histórico de Versões

| Versão | Data | Descrição | Autor |
| :----: | :--- | :-------- | :---- |
| 1.0 | 04/12/2026 | Criação e escrita do documento. | Rodrigo Henrique Klein de Borba Oliveira |
| 1.1 | 04/12/2026 | Corrige referência das imagens | Rodrigo Henrique Klein de Borba Oliveira |
| 1.2 | 04/12/2026 | Fotos reduzidas para o site, legendas e texto alternativo das figuras, revisão ortográfica e documentos relacionados | Arthur Carvalho Leite |
| 1.3 | 04/12/2026 | Esquemático do PC2 confirmado como válido para o robô final | Arthur Carvalho Leite |
