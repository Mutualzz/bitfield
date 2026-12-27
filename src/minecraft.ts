import { permissionFlags } from "./flags/permissions";

export const minecraftPermissions = [
  "ManageMinecraftBridge",
  "KickMinecraftPlayers",
  "BanMinecraftPlayers",
  "ManageMinecraftInventories",
] as const satisfies readonly (keyof typeof permissionFlags)[];

export type MinecraftPermission = (typeof minecraftPermissions)[number];

export const MINECRAFT_PERMISSION_BITS = minecraftPermissions.reduce(
  (bits, permission) => bits | permissionFlags[permission],
  0n,
);

export const withMinecraftPermissions = (bits: bigint): bigint =>
  (bits & permissionFlags.ManageSpace) === permissionFlags.ManageSpace
    ? bits | MINECRAFT_PERMISSION_BITS
    : bits;
