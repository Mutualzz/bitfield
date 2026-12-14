export const channelFlags = {
  RoundedIcon: 1n << 0n,
  NsfwLocked: 1n << 1n,
  RequireTag: 1n << 2n,
  Pinned: 1n << 3n,
} as const satisfies Record<string, bigint>;

export type ChannelFlag = keyof typeof channelFlags;
export type ChannelFlags = typeof channelFlags;
