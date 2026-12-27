export const systemChannelFlags = {
  SuppressJoinNotifications: 1 << 0,
  SuppressJoinNotificationReplies: 1 << 3,
} as const satisfies Record<string, number>;

export type SystemChannelFlag = keyof typeof systemChannelFlags;

export const systemChannelFlagsMask = Object.values(systemChannelFlags).reduce(
  (mask, flag) => mask | flag,
  0,
);

export const hasSystemChannelFlag = (
  flags: number | null | undefined,
  flag: SystemChannelFlag,
) => ((flags ?? 0) & systemChannelFlags[flag]) !== 0;
