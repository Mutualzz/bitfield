export const applicationBotFlags = {
  Public: 1n << 0n,
  MessageContent: 1n << 1n,
} as const satisfies Record<string, bigint>;

export type ApplicationBotFlag = keyof typeof applicationBotFlags;
export type ApplicationBotFlags = typeof applicationBotFlags;

export const editableApplicationBotFlags =
  applicationBotFlags.Public | applicationBotFlags.MessageContent;
