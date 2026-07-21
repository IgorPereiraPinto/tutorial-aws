# Regras do projeto — AWS Analytics Hub

Este arquivo é a fonte central de regras do projeto. `CLAUDE.md` e
`AGENTS.md` fazem referência a ele em vez de repetir seu conteúdo.

## Objetivo

Construir um hub HTML consultivo, modular e responsivo sobre serviços
de dados e analytics da AWS (Quick Sight, Athena, S3 e, em fase
posterior, SageMaker AI), voltado a analistas de dados e BI que
precisam de consulta rápida.

## Escopo

- O hub é construído em etapas. Cada entrega cobre uma parte definida
  do projeto (fundação visual, depois conteúdo técnico por serviço).
- Conteúdo técnico sobre serviços AWS só é escrito quando explicitamente
  solicitado e deve ser validado em fontes oficiais da AWS antes da
  publicação.
- O projeto é fictício para fins de portfólio e estudo. Não representa
  documentação oficial da AWS nem de qualquer empresa real.

## Padrão editorial

- Todo conteúdo é escrito em português do Brasil.
- Linguagem profissional, natural, objetiva e didática, orientada à
  consulta rápida.
- Evitar: introduções genéricas, elogios artificiais, excesso de
  adjetivos, conclusões vazias, frases promocionais, emojis
  decorativos, listas de preenchimento, lorem ipsum, afirmações
  categóricas sem fonte.

## Princípios técnicos

- HTML5 semântico, CSS moderno, JavaScript puro. Sem framework, sem
  ferramenta de build, sem dependência externa obrigatória.
- Caminhos relativos em todas as páginas, compatíveis com publicação
  em subdiretório (`/tutorial-aws/` no GitHub Pages).
- JSON de `data/` sempre válido, nunca vazio (usar `[]` ou `{}` quando
  não houver conteúdo ainda).
- Sem estilos ou JavaScript inline. Sem variáveis globais
  desnecessárias. Sem abstrações ou componentes sem uso na entrega
  atual.

## Identidade visual

Tokens definidos em `styles/tokens.css`:

| Token | Valor | Uso |
|---|---|---|
| Azul profundo | `#17324D` | cor primária |
| Azul de apoio | `#2F6B8A` | links, textos de apoio |
| Turquesa | `#2A9D8F` | destaque/ativo |
| Âmbar | `#E9A23B` | foco e alertas |
| Fundo | `#F4F6F8` | fundo principal |
| Borda | `#D9E0E6` | divisórias |
| Texto | `#1F2933` | texto principal |

Nenhuma marca, logotipo ou identidade visual de empresa real é
reproduzida neste projeto.

## Acessibilidade

- Link "Pular para o conteúdo", landmarks semânticos, headings
  hierárquicos.
- Foco sempre visível (`:focus-visible`), nunca removido sem
  substituto.
- `aria-expanded`, `aria-controls` e `aria-current` usados nos
  componentes interativos (accordion, menu, breadcrumb).
- Menu móvel: fecha com Escape, clique no overlay ou seleção de item;
  devolve foco ao botão que abriu; bloqueia scroll do body enquanto
  aberto.
- Cor nunca é o único indicador de estado (status sempre acompanhado
  de texto).
- `prefers-reduced-motion` respeitado nas transições.

## Responsividade

- Abordagem mobile first.
- Breakpoints de referência: até 639px (celular), 640–1023px
  (tablet), 1024–1439px (notebook), 1440px+ (desktop amplo).
- Menu off-canvas em celular e tablet; menu estático expansível/
  retrátil a partir de notebook.
- Sem scroll horizontal indesejado.

## Segurança

- Nenhuma credencial, chave ou dado sensível é versionado.
- `.claude/` é local à sessão de trabalho e está listado no
  `.gitignore` e em `.git/info/exclude`.
- `assets/screenshots/raw/` nunca é versionado; apenas versões
  sanitizadas em `assets/screenshots/sanitized/`.

## Política de fontes

Toda afirmação técnica sobre limites, preços ou comportamento de
serviços AWS deve ser validada na documentação oficial da AWS antes
da publicação. Nenhuma informação técnica é inventada.

## Política de sanitização

Capturas de tela só entram no repositório depois de sanitizadas:
sem dados reais de conta, sem identificadores internos, sem
informação de clientes ou de terceiros.

## Fluxo de aprovação

- Uma entrega por vez. A próxima etapa só começa após aprovação
  explícita do usuário sobre a etapa anterior.
- Mudanças de escopo, estrutura de diretórios ou arquitetura são
  propostas antes de aplicadas, com justificativa registrada no
  relatório da entrega.

## Restrições de Git

Nenhuma ferramenta (Claude Code, revisores automatizados ou agentes)
executa `git add`, `commit`, `push`, criação de branch, Pull Request,
merge ou configuração de GitHub Pages sem autorização explícita do
usuário para aquela ação específica.
