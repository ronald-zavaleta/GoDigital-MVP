export type RecoveryStatus = "OPEN" | "DISPOSITIONED" | "CLEARED";

export interface RecoveryRef {
  readonly recoveryCaseId: string;
  readonly status: RecoveryStatus;
}
