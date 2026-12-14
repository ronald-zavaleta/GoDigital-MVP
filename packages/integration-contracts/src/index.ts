export interface ExternalContext {
  readonly externalSystemId: string;
  readonly correlationId: string;
  readonly externalProcessRef?: string;
  readonly externalCaseRef?: string;
  readonly externalSubjectRef?: string;
}

export interface ExternalCommandEnvelope<T> {
  readonly contractVersion: "1";
  readonly commandId: string;
  readonly idempotencyKey: string;
  readonly commandType: string;
  readonly tenantRef: string;
  readonly businessEntityRef?: string;
  readonly correlationId: string;
  readonly externalContext?: ExternalContext;
  readonly expectedObjectVersion?: number;
  readonly payload: T;
}
