export interface TenantExecutionContext {
  readonly environmentId: string;
  readonly tenantId: string;
  readonly businessEntityId?: string;
  readonly partitionRef: string;
}
