<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

## Normas permanentes do FastMart

- Utilizar português como idioma predominante em nomes de componentes, funções, variáveis, tipos, ficheiros e comentários. Manter em inglês os nomes impostos pelas APIs e convenções técnicas.
- Escrever comentários em português apenas quando esclareçam finalidade, lógica ou decisões que não sejam evidentes.
- Preferir alterações simples e modulares, preservar o comportamento existente e não introduzir dependências sem necessidade concreta.
- Centralizar os textos apresentados aos utilizadores em `src/idiomas/`, mantendo os idiomas com a mesma estrutura tipada e usando português como idioma inicial.
- Centralizar cores e tipografia do Design System em variáveis CSS globais; integrar tokens com Tailwind CSS 4 através de `@theme`.
- Organizar funcionalidades por domínio em `src/features/` e reutilizações em `src/components/`, `src/lib/`, `src/hooks/`, `src/types/` e `src/config/`. Criar cada pasta quando incluir código ou documentação útil; não adicionar ficheiros ou pastas vazios.
- Manter o frontend independente do backend. Não inventar endpoints nem implementar lógica de servidor Java/Spring Boot neste repositório.
- Antes de alterar funcionalidades ou configurações do Next.js, consultar a documentação correspondente em `node_modules/next/dist/docs/` e preservar os blocos de instruções geridos pelo Next.js neste ficheiro.
- Validar as alterações com os comandos de lint, build e testes relevantes já definidos pelo projecto; não ocultar erros desactivando verificações.
