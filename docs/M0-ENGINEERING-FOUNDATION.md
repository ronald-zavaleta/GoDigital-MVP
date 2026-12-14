# M0 — Engineering Foundation

This branch implements the PLAN-01 M0 foundation only.

## Invariants

- legacy MVP artifacts are preserved;
- MK2 code lives in controlled monorepo boundaries;
- Core API is the future canonical command boundary;
- provider-specific behavior stays behind provider contracts/adapters;
- Temporal is not business truth;
- production is blocked;
- real providers are blocked;
- no Ground Control implementation is permitted.

## Exit evidence

M0 exits only when a clean clone can:

1. activate the pinned package manager;
2. install from lockfile;
3. run `pnpm check`;
4. validate Docker Compose configuration;
5. boot the approved LOCAL dependencies;
6. prove package-boundary checks;
7. build the foundation packages/apps.

M0 does not authorize M1 semantics unless this evidence is recorded.
