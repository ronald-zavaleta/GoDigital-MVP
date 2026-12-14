export type Brand<T, B extends string> = T & { readonly __brand: B };

export interface CommandMeta {
  readonly commandId: string;
  readonly commandType: string;
  readonly correlationId: string;
  readonly tenantId: string;
  readonly idempotencyKey?: string;
  readonly expectedObjectVersion?: number;
}

export const DOMAIN_CORE_FOUNDATION = "mk2-m0" as const;
