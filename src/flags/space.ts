export const spaceFlags = {
  // Identity flags
  Verified: 1n << 0n,
  Official: 1n << 1n,
  Archived: 1n << 2n,
  Locked: 1n << 3n,
  Nsfw: 1n << 4n,
  Lockdown: 1n << 5n,
  Partnered: 1n << 6n,
  Discoverable: 1n << 7n,
  NsfwLocked: 1n << 8n,
} as const satisfies Record<string, bigint>;

export type SpaceFlag = keyof typeof spaceFlags;
export type SpaceFlags = typeof spaceFlags;

export const staffToggleableSpaceFlags = [
  "Verified",
  "Official",
  "Partnered",
  "Discoverable",
] as const satisfies readonly SpaceFlag[];

export type StaffToggleableSpaceFlag =
  (typeof staffToggleableSpaceFlags)[number];

export const isStaffToggleableSpaceFlag = (
  flag: string,
): flag is StaffToggleableSpaceFlag =>
  (staffToggleableSpaceFlags as readonly string[]).includes(flag);

const vanityMask = spaceFlags.Official | spaceFlags.Partnered;

export const spaceBadgeFlags = [
  "Official",
  "Partnered",
  "Verified",
] as const satisfies readonly SpaceFlag[];

export type SpaceBadgeFlag = (typeof spaceBadgeFlags)[number];

export const getSpaceBadge = (flags: bigint | string): SpaceBadgeFlag | null =>
  spaceBadgeFlags.find((flag) => (BigInt(flags) & spaceFlags[flag]) !== 0n) ??
  null;

export const canSpaceUseVanity = (flags: bigint | string) =>
  (BigInt(flags) & vanityMask) !== 0n;

const discoveryHiddenMask =
  spaceFlags.Archived | spaceFlags.Locked | spaceFlags.Lockdown;

export const isSpaceDiscoverable = (flags: bigint | string) =>
  (BigInt(flags) & spaceFlags.Discoverable) !== 0n &&
  (BigInt(flags) & discoveryHiddenMask) === 0n;

export const spaceDiscoveryHiddenMask = discoveryHiddenMask;
