import { memberFlags } from "./flags/member";
import { permissionFlags } from "./flags/permissions";
import { TIMEOUT_KEPT_BITS } from "./timeout";

export const spaceVerificationLevels = {
  None: 0,
  VerifiedEmail: 1,
  AccountAge: 2,
  MemberAge: 3,
} as const;

export type SpaceVerificationLevel =
  (typeof spaceVerificationLevels)[keyof typeof spaceVerificationLevels];

export const MAX_SPACE_VERIFICATION_LEVEL = spaceVerificationLevels.MemberAge;

export const VERIFICATION_ACCOUNT_AGE_MS = 5 * 60 * 1000;
export const VERIFICATION_MEMBER_AGE_MS = 10 * 60 * 1000;

export type VerificationBlockReason =
  | "rules"
  | "email"
  | "accountAge"
  | "memberAge";

export interface VerificationBlock {
  reason: VerificationBlockReason;
  endsAt: number | null;
}

const timeOf = (value: Date | string | null | undefined): number | null => {
  if (value == null) return null;
  const time = new Date(value).getTime();
  return Number.isNaN(time) ? null : time;
};

export const isVerificationExempt = (bits: bigint, extraRoleCount: number) =>
  extraRoleCount > 0 ||
  (bits & permissionFlags.Administrator) === permissionFlags.Administrator ||
  (bits & permissionFlags.ManageSpace) === permissionFlags.ManageSpace;

export const isRulesScreeningExempt = (bits: bigint) =>
  (bits & permissionFlags.Administrator) === permissionFlags.Administrator ||
  (bits & permissionFlags.ManageSpace) === permissionFlags.ManageSpace;

export const hasPendingRules = (
  flags: bigint | string | number | null | undefined,
) =>
  (BigInt(flags ?? 0) & memberFlags.PendingRules) === memberFlags.PendingRules;

export const getRulesScreeningBlock = ({
  screeningEnabled,
  memberFlags: flags,
  bits,
}: {
  screeningEnabled: boolean | null | undefined;
  memberFlags: bigint | string | number | null | undefined;
  bits: bigint;
}): VerificationBlock | null => {
  if (!screeningEnabled || !hasPendingRules(flags)) return null;
  if (isRulesScreeningExempt(bits)) return null;
  return { reason: "rules", endsAt: null };
};

export const getVerificationBlock = ({
  level,
  emailVerified,
  accountCreatedAt,
  joinedAt,
  now = Date.now(),
}: {
  level: number | null | undefined;
  emailVerified: boolean;
  accountCreatedAt: Date | string | null | undefined;
  joinedAt: Date | string | null | undefined;
  now?: number;
}): VerificationBlock | null => {
  const effectiveLevel = level ?? spaceVerificationLevels.None;
  if (effectiveLevel >= spaceVerificationLevels.VerifiedEmail && !emailVerified)
    return { reason: "email", endsAt: null };

  if (effectiveLevel >= spaceVerificationLevels.AccountAge) {
    const createdAt = timeOf(accountCreatedAt);
    const endsAt =
      createdAt == null ? null : createdAt + VERIFICATION_ACCOUNT_AGE_MS;
    if (endsAt != null && endsAt > now) return { reason: "accountAge", endsAt };
  }

  if (effectiveLevel >= spaceVerificationLevels.MemberAge) {
    const joined = timeOf(joinedAt);
    const endsAt = joined == null ? null : joined + VERIFICATION_MEMBER_AGE_MS;
    if (endsAt != null && endsAt > now) return { reason: "memberAge", endsAt };
  }

  return null;
};

export const applyVerificationBits = (
  bits: bigint,
  block: VerificationBlock | null,
): bigint => {
  if (!block) return bits;
  if ((bits & permissionFlags.Administrator) === permissionFlags.Administrator)
    return bits;
  return bits & TIMEOUT_KEPT_BITS;
};
