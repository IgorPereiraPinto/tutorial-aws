# AGENTS.md — AWS Analytics Hub

Critérios de revisão neutros para qualquer ferramenta ou agente que
audite este repositório. As regras de fundo estão em
[`docs/project-rules.md`](docs/project-rules.md); este arquivo apenas
traduz essas regras em checklists de verificação.

Um revisor não altera o escopo da entrega em análise. Divergências de
escopo são reportadas ao usuário, não corrigidas por conta própria.

## Checklist de HTML

- [ ] `<html lang="pt-BR">` presente.
- [ ] `<meta charset="UTF-8">` e meta viewport presentes.
- [ ] Título específico e descritivo por página.
- [ ] HTML semântico (`header`, `nav`, `main`, `aside`, headings
      hierárquicos).
- [ ] Caminhos relativos, nenhum caminho absoluto iniciado por `/`.
- [ ] Sem `lorem ipsum` e sem links quebrados.

## Checklist de CSS

- [ ] Cores, espaçamentos e tipografia usam tokens de
      `styles/tokens.css`, sem hexadecimais soltos nos demais arquivos.
- [ ] Sem estilos inline.
- [ ] Regras responsivas mobile-first, sem scroll horizontal
      indesejado.

## Checklist de JavaScript

- [ ] Sem JavaScript inline.
- [ ] Sem variáveis globais desnecessárias além do namespace do
      projeto.
- [ ] Erros de `fetch` e de parse tratados quando arquivos JSON forem
      consumidos.
- [ ] Sem `alert()`, sem erros ou warnings evitáveis no console.

## Checklist de acessibilidade

- [ ] Link "Pular para o conteúdo" funcional.
- [ ] Foco visível em todos os elementos interativos.
- [ ] `aria-expanded`, `aria-controls` e `aria-current` corretos nos
      componentes de navegação.
- [ ] Menu móvel fecha com Escape, overlay e seleção de item, e
      devolve foco ao botão que o abriu.
- [ ] Cor nunca é o único indicador de estado.
- [ ] `prefers-reduced-motion` respeitado.

## Checklist de responsividade

- [ ] Layout correto nos quatro breakpoints de referência (até 639px,
      640–1023px, 1024–1439px, 1440px+).
- [ ] Menu off-canvas em celular/tablet e estático a partir de
      notebook.

## Checklist de segurança

- [ ] Nenhuma credencial, chave ou dado sensível versionado.
- [ ] `.claude/` ausente do `git status` (coberto por `.gitignore` e
      `.git/info/exclude`).
- [ ] `assets/screenshots/raw/` fora do versionamento; apenas
      conteúdo sanitizado em `assets/screenshots/sanitized/`.

## Checklist editorial

- [ ] Texto em português do Brasil, sem vícios de IA (introduções
      genéricas, elogios artificiais, conclusões vazias, frases
      promocionais).
- [ ] Nenhuma marca, logotipo ou dado de empresa real.

## Validação de conteúdo AWS

- [ ] Toda afirmação técnica sobre serviços AWS (limites, preços,
      comportamento) está validada na documentação oficial da AWS.
- [ ] Nenhuma informação técnica é apresentada sem essa validação.
