# LOCAL infrastructure

LOCAL only. Never reuse these credentials in DEV/STAGING/PRODUCTION.

Pinned services:

- MongoDB 9.0.9 — canonical local replica-set test target;
- Temporal Server 1.32.3;
- NATS 2.15.3 with JetStream;
- Keycloak 26.8.2 for local OIDC;
- OpenTelemetry Collector Contrib 0.167.0;
- MinIO legacy release only as a LOCAL S3-compatible test double.

MinIO Community binaries became legacy/source-only after the repository was archived in 2026. It is therefore **not** a production selection; it is a local test dependency only.

Temporal uses PostgreSQL only for Temporal's own local persistence. PostgreSQL is not GoDigital canonical business storage.
