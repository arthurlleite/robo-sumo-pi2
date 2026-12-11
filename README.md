<h1 align="center">Robô de Sumô Autônomo · PI2 Grupo 03</h1>

<p align="center">
  <b>3º lugar no torneio de 02/12/2026</b> · robô de até 3 kg, ESP32, sensores ToF e de borda, pack 3S3P<br>
  Projeto Integrador 2 (FGA0250, 2026/2) · FCTE · Universidade de Brasília
</p>

<p align="center">
  <a href="https://arthurlleite.github.io/robo-sumo-pi2/"><b>Site da documentação</b></a> ·
  <a href="https://arthurlleite.github.io/robo-sumo-pi2/PontoDeControle_03/Geral/video/"><b>Vídeos</b></a> ·
  <a href="https://arthurlleite.github.io/robo-sumo-pi2/PontoDeControle_03/Geral/banner/"><b>Banner</b></a>
</p>

> Espelho público do repositório da disciplina, que é privado no GitLab da UnB. O projeto é de uma equipe de 26 estudantes de Engenharia (Automotiva, Aeroespacial, Eletrônica, Energia e Software); os créditos de cada artefato estão nas próprias páginas.

### Minha participação (Arthur Carvalho Leite)

- **Gerente de Qualidade**: atuei em todas as áreas (Estruturas, Eletrônica, Energia e Software), ajudando cada uma de perto; gestão da equipe (TAP, EAP, cronograma, riscos, RH, custos) e elaboração da documentação do projeto.
- **Memória de cálculo** da eletrônica e energia: autonomia da bateria, ponto de operação do motor, fusível, condutores e reguladores.
- **Justificativa técnica dos componentes** e **validação por testes de software** (384 testes do firmware reexecutados).
- Planos e registros de teste de **motores e drivers**, **sensor de borda** e **indicadores**.
- Responsável pelo **vídeo do projeto** (animação 3D narrada) e pela consolidação das entregas e relatórios.

### About (English)

Autonomous sumo robot (up to 3 kg) built by a 26-student, multidisciplinary team for the Integrative Project 2 course at the University of Brasília. It finds the opponent with time-of-flight sensors, pushes it off the ring and avoids falling off the edge with no external communication. **3rd place** in the class tournament. I was the team's **Quality Manager**, working across every area, running team management and writing the project documentation, and I also worked on **electronics**: power and current calculations, component selection, test plans for motors, drivers and edge sensors, software-based validation (384 firmware tests) and the project video. This is a public mirror of the course repository (private on GitLab).

---

# Projeto Integrador 2 — Grupo 03
## FCTE - Projeto Integrador 2 - 2026.2

Robô de sumô autônomo de até 3,0 kg, desenvolvido pelo Grupo 03 na disciplina Projeto Integrador 2 (FGA0250 — 2026.2), integrando as áreas de Automotiva/Aeroespacial (Estruturas), Eletrônica, Energia e Software da FCTE-UnB.

Este repositório reúne o código, os artefatos técnicos e a documentação de gerenciamento do projeto, organizada por Ponto de Controle (PC1, PC2, PC3) e por área de conhecimento (Geral, Eletrônica e Energia, Estruturas, Software), publicada via GitLab Pages usando [MkDocs](https://www.mkdocs.org/) + [Material for MkDocs](https://squidfunk.github.io/mkdocs-material/).

## Site

[Documentação do Grupo 03](https://arthurlleite.github.io/robo-sumo-pi2/)

## Estrutura do repositório

```
docs/
  index.md                          # página inicial (contexto do projeto e equipe)
  assets/
    stylesheets/                    # CSS extra do tema (site inteiro)
    images/                         # reservado para imagens de uso geral do site
  PontoDeControle_01/
    Geral/
      visao-geral.md                # contextualização do projeto, problema, objetivos
      termo-abertura.md             # Termo de Abertura do Projeto (PMBOK)
      eap.md                        # Estrutura Analítica do Projeto (EAP/WBS)
      tempo.md                      # definição, sequenciamento e cronograma de atividades
      riscos.md                     # levantamento de riscos por área e pela arena
      orcamento-custos.md           # orçamento, custos por área e planilha incorporada
      recursos-humanos.md           # alocação de cada integrante por área
      partes-interessadas.md        # stakeholders e organograma da equipe
      assets/                       # diagramas da área Geral (.svg e .drawio)
    Eletronica-Energia/
      index.md                      # visão da área, organização e artefatos publicados
      requisitos_elet.md            # requisitos funcionais de eletrônica (RFE)
      componentes.md                # componentes selecionados, por subsistema
      diagramas_esquematicos.md     # esquemático geral e diagramas de barramento/protocolo
      dimensionamento-energetico.md # memória de cálculo de corrente e bateria
      motores-e-drivers.md          # seleção de motores e driver de potência
      deteccao_inimigo.md           # sensor de detecção do adversário (VL53L1X)
      sensor-borda-especificacao.md # sensor de detecção de borda (TCRT5000)
      assets/                       # diagramas, esquemáticos (.svg/.drawio) e PDFs da área
    Estruturas/
      index.md                      # visão da área e artefatos publicados
      requisitos_estruturas.md      # requisitos dimensionais, mecânicos e de massa
      desenhos_cad.md                # vista isométrica, vistas técnicas e vista explodida
      materiais-e-custos.md         # materiais, massas e custos da estrutura
      assets_estr/                  # modelo CAD, desenhos técnicos (PDF) e imagens da área
    Software/
      index.md                      # organização em frentes, stack tecnológica e artefatos
      diagrama-casos-de-uso.md            # Diagrama de Casos de Uso
      diagrama-de-classes.md              # Diagrama de Classes
      diagrama-protocolos-comunicacao.md  # Diagrama de Protocolos de Comunicação
      diagrama-maquina-de-estados.md      # Diagrama Funcional / Máquina de Estados
      assets/                       # imagens (.png) e arquivos-fonte (.drawio) dos diagramas
  PontoDeControle_02/index.md       # página inicial do PC2 — objetivos/entregáveis previstos
  PontoDeControle_03/
    index.md                        # página inicial do PC3 — objetivos/entregáveis previstos
    Software/
      index.md                      # Software no PC3: mudanças do firmware, resultados e contribuições
      testes-na-arena.md            # testes de integração de 18 e 19/11, com vídeos
      fuga-de-borda-e-quedas.md     # fuga de borda, análise das quedas e modo prova
      log-e-diagnostico.md          # log gravado na placa e scripts de diagnóstico
      simulador.md                  # simulador do firmware (tools/simulador no repositório software)
      assets/                       # prints do simulador, página da fuga (HTML/PDF/3D) e logs da placa
mkdocs.yml                          # configuração e menu de navegação
.gitlab-ci.yml                      # pipeline de deploy no GitLab Pages
template-artefato.md                # modelo para criar novos artefatos
CONTRIBUTING.md                     # fluxo de branches e commits do grupo
```

**Sobre as pastas `assets/`:** cada área tem sua própria pasta de assets local (`assets/` ou, em Estruturas, `assets_estr/`), com as imagens, diagramas (`.svg`), fontes editáveis (`.drawio`) e documentos técnicos (`.pdf`) daquela área. A pasta `docs/assets/` na raiz é só para o que é do site como um todo (CSS do tema). Ao publicar um diagrama grande, o padrão adotado é: imagem embutida na página, seguida de um link "Abrir em tamanho original" e, quando houver `.drawio`, um link para o arquivo-fonte editável em [diagrams.net](https://app.diagrams.net/) e um link para a pasta de assets da área no GitLab.

Para os próximos pontos de controle, crie `docs/PontoDeControle_02/<Área>/` e `docs/PontoDeControle_03/<Área>/` seguindo o mesmo padrão usado no PC1 (um `index.md` de visão da área, os artefatos técnicos e uma pasta `assets/` local), e adicione as novas páginas na seção `nav` do `mkdocs.yml`.

## Como executar a documentação localmente

### Requisitos

- [Python 3](https://www.python.org/downloads/)
- Terminal: CMD, PowerShell, GitBash, etc.
- Gerenciador de pacotes: [Pip](https://pip.pypa.io/en/stable/installation/)

### Clonando o repositório

```bash
git clone https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/projeto-grupo-03.git
cd projeto-grupo-03
```

### Executando

```bash
# Instala as dependências
pip install -r requirements.txt

# Executa a documentação
mkdocs serve

# Acesse no navegador
http://127.0.0.1:8000/
```

### Validando antes de commitar

```bash
mkdocs build --strict
```

Corrige links internos quebrados, páginas fora do menu de navegação e demais erros de configuração antes de subir a alteração.

## Como criar um novo artefato

1. Copie [`template-artefato.md`](template-artefato.md) para a pasta da área e do PC correspondentes (ex.: `docs/PontoDeControle_01/Software/novo-artefato.md`).
2. Preencha o conteúdo, incluindo o Histórico de Versões no final da página.
3. Se o artefato tiver imagens, diagramas ou documentos, coloque-os na pasta `assets/` (ou `assets_estr/`) da própria área — não na pasta `docs/assets/` da raiz.
4. Adicione a página na seção `nav` do [`mkdocs.yml`](mkdocs.yml), dentro do PC e da área corretos.
5. Rode `mkdocs serve` para conferir se a página aparece corretamente no menu, e `mkdocs build --strict` antes de commitar.

Veja o [guia de contribuição](CONTRIBUTING.md) para o fluxo de branches e commits.
