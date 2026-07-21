# AWS Analytics Hub

## Objetivo

Hub HTML consultivo, modular e responsivo sobre serviços de dados e
analytics da AWS, voltado a analistas de dados e BI que precisam de
consulta rápida. Cobre Amazon Quick Sight, Athena, S3 e, em fase
posterior, SageMaker AI.

## Status atual

Fundação visual e estrutural: shell de navegação, design tokens,
página inicial e páginas estruturais dos quatro serviços. Nenhum
conteúdo técnico sobre os serviços AWS foi escrito ainda.

## Áreas planejadas

| Área | Status |
|---|---|
| Quick Sight | Em construção |
| Athena | Planejado |
| S3 | Planejado |
| SageMaker AI | Planejado |

## Tecnologias

HTML5 semântico, CSS moderno (com design tokens em `styles/tokens.css`)
e JavaScript puro. Sem framework, sem ferramenta de build, sem
dependência externa.

## Estrutura resumida

```
tutorial-aws/
├── index.html              página inicial
├── pages/                  páginas estruturais por serviço
├── styles/                 tokens, base, layout, componentes, responsivo
├── scripts/                navegação, accordion, busca, bootstrap
├── data/                   JSON de apoio (ainda sem conteúdo real)
├── docs/                   regras do projeto e material de apoio
├── assets/                 imagens, diagramas e capturas sanitizadas
└── .claude/                configuração local, não versionada
```

## Como executar localmente

A partir da raiz do projeto:

```
python -m http.server 5500
```

Alternativa comum em ambientes Windows onde `python` não está no PATH:

```
py -m http.server 5500
```

Endereço local esperado:

```
http://localhost:5500/
```

Abrir os arquivos diretamente via `file://` não é suficiente; use um
servidor estático.

## Regras básicas de contribuição

- Uma entrega por vez, aprovada antes da próxima etapa.
- Nenhuma afirmação técnica sobre AWS sem validação em fonte oficial.
- Nenhum `commit`, `push`, branch ou Pull Request sem autorização
  explícita para aquela ação.
- Regras completas em [`docs/project-rules.md`](docs/project-rules.md).

## Fluxo de validação

Cada entrega é revisada contra os checklists de
[`AGENTS.md`](AGENTS.md) antes de ser considerada concluída.

## Avisos

- Limites, preços e procedimentos da AWS mencionados em etapas
  futuras devem ser revalidados na documentação oficial da AWS antes
  de qualquer decisão real baseada neles.
- Este projeto usa conteúdo fictício, construído para fins de estudo
  e portfólio.
- Nenhuma marca, logotipo ou identidade visual de terceiros é
  utilizada neste projeto.
