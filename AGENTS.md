# AGENTS.md

Instructions for any coding agent working in this repo. `CLAUDE.md` is a symlink to this file.

## Repository overview

`eslint-plugin-react-import` enforces one style for `react` imports.
Setup and conventions follow [eslint-plugin-stylelint-plugin](https://github.com/marcalexiei/eslint-plugin-stylelint-plugin).

## Common commands

```bash
pnpm build          # zshy, ESM and CJS, to dist/
pnpm test           # run the test suite (needs a build first)
pnpm test:coverage  # run it with coverage + thresholds
pnpm typecheck      # tsc
pnpm lint           # lint:js + lint:docs + lint:knip (lint:docs needs a build first)
pnpm lint:publish   # attw over the packed tarball (needs a build first)
pnpm format         # prettier --write
pnpm build:docs     # rebuild the plugin + regenerate rule docs
pnpm validate       # format, build, every lint, test and typecheck
```

## Architecture

- `src/rules/consistent-syntax.ts` holds the rule and what differs between the `namespace`, `default` and `named` syntaxes.
- `src/utils/consistent-syntax-shared.ts` holds the listeners they share.
- `src/configs/recommended.ts` builds the `recommended` config.
- `tests/` lints the projects of `tests/fixtures`, which load the plugin from `dist`. Their errors are deliberate.

`zshy` stays on 0.8: 0.9 needs TypeScript 7.1, which typescript-eslint does not support yet.

`lint:publish` ignores `false-cjs`: `zshy` writes one `types` entry, for CommonJS, in `exports`.

## Quality expectations

- Add or update specs to cover the new or modified behavior. Never lower a coverage threshold.
- Update the rule docs when a rule's behavior changes, then run `pnpm build:docs`.
- Comments are short: one line where one line does, for a non-obvious decision.
- Add a changeset for every user-facing change: its summary is a conventional-commits title, as `pnpm lint:changesets` checks.

## Releasing

Releases use Changesets and npm staged publishing: <https://marcalexiei.github.io/contribute/release-npm-staged-publishing.html>
