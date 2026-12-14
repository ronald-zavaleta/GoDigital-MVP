export interface CorrelationContext {
  readonly correlationId: string;
  readonly causationId?: string;
  readonly tenantId: string;
  readonly canonicalObjectRef?: string;
}
