export interface VersionedRoot {
  readonly id: string;
  readonly tenantId: string;
  readonly objectVersion: number;
}

export const PERSISTENCE_FOUNDATION = "official-mongodb-driver-required-in-M2" as const;
