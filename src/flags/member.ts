export const memberFlags = {
  // Identity flags
  Owner: 1n << 0n,
  HideUnfollowedChannels: 1n << 1n,
  OnboardingStarted: 1n << 2n,
  OnboardingCompleted: 1n << 3n,
  PendingRules: 1n << 4n,
};

export type MemberFlag = keyof typeof memberFlags;
export type MemberFlags = typeof memberFlags;
