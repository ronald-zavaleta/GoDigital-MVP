export type AuthorityResult = "ALLOW" | "DENY";

export interface AuthorityEvaluation {
  readonly result: AuthorityResult;
  readonly policyVersion: string;
  readonly evaluatedAt: string;
}
