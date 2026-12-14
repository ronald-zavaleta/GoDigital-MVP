# GoDigital MK2

This branch contains the controlled GoDigital MK2 implementation monorepo authorized by **PLAN-01 — Financial Operations Slice 1**.

## Build authorization

Authorized:

- PLAN-01 M0..M9 only;
- non-production Financial Provider Simulator;
- LOCAL / CI_TEST / DEV / STAGING implementation work.

Not authorized:

- production deployment;
- real money movement;
- real bank integration;
- SUNAT/OSE actions;
- production Odoo mutation;
- Ground Control implementation;
- out-of-scope GoDigital modules.

## Historical repository content

Pre-existing MVP documents and `vault/` content are preserved for history. They are **not** the MK2 implementation source of truth.

The MK2 design/architecture source of truth remains the frozen documentation repository:

`thradexIT/vtkall-go-digital-docs`

## Toolchain

- Node.js: 24 LTS baseline; CI pins 24.24.0.
- pnpm: 12.29.0.
- TypeScript: 7.0.2.

## Bootstrap

```bash
corepack enable
corepack prepare pnpm@12.29.0 --activate
pnpm install
pnpm check
```

Local infrastructure:

```bash
pnpm infra:up
pnpm infra:status
pnpm infra:down
```

## Monorepo structure

```text
apps/
packages/
infra/
scripts/
tests/
```

Business semantics must not be invented in BUILD. If code exposes a frozen-contract defect, stop the affected slice and return it to explicit change control.
