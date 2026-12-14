export type ProviderEffect = "CONFIRMED" | "REJECTED" | "KNOWN_NO_EFFECT" | "UNKNOWN_EFFECT";

export interface ProviderExecutionRequest<TPayload> {
  readonly executionIntentId: string;
  readonly providerIdempotencyKey: string;
  readonly payload: TPayload;
}

export interface ProviderExecutionResult {
  readonly providerExecutionId?: string;
  readonly effect: ProviderEffect;
}

export interface ProviderAdapter<TPayload> {
  execute(request: ProviderExecutionRequest<TPayload>): Promise<ProviderExecutionResult>;
}
