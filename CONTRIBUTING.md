# Guia de Contribuição

Este documento explica como o grupo deve contribuir para a documentação do projeto. Leia antes de abrir sua primeira branch.

## Pré-requisitos

- Git instalado na sua máquina
- Acesso ao repositório: https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/projeto-grupo-03
- Conhecimento básico de Git e Markdown

## Fluxo de trabalho

### 1. Clone do repositório

```bash
git clone https://gitlab.com/unb-esw/fga-pi2/semestre-2026-02/grupo-03/projeto-grupo-03.git
cd projeto-grupo-03
```

### 2. Criação de branch

```bash
git checkout main
git pull origin main
git checkout -b tipo/nome-da-sua-contribuicao
```

**Padrão de branches:**

- `docs/...` → novo artefato ou atualização de documentação
- `feature/...` → novas funcionalidades (ex.: ajuste no mkdocs.yml, tema, plugins)
- `fix/...` → correções (links quebrados, erros de conteúdo, etc.)

### 3. Desenvolvimento

1. Para um novo artefato, copie [`template-artefato.md`](template-artefato.md) para a pasta da área/PC correspondente.
2. Preencha o conteúdo e adicione a página no `nav` do [`mkdocs.yml`](mkdocs.yml).
3. Rode `mkdocs serve` localmente e confira o resultado antes de commitar.

### 4. Commit

Utilize o padrão de [Conventional Commits](https://www.conventionalcommits.org/pt-br/):

```bash
git commit -m "docs: adiciona artefato de esquemáticos eletrônicos"
```

**Padrão de commits:**

- `docs:` documentação/conteúdo
- `feat:` nova funcionalidade (config, tema, plugin)
- `fix:` correção de bug/erro de conteúdo

### 5. Push e Merge Request

```bash
git push origin tipo/nome-da-sua-contribuicao
```

Abra um Merge Request para `main` no GitLab, descrevendo o que foi alterado, e peça revisão de pelo menos um colega antes do merge.

### 6. Deploy

O merge em `main` dispara o pipeline (`.gitlab-ci.yml`), que builda o site com MkDocs e publica automaticamente no GitLab Pages.
