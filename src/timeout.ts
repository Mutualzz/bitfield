import { permissionFlags } from "./flags/permissions";

export const MAX_TIMEOUT_MS = 28 * 24 * 60 * 60 * 1000;

export const TIMEOUT_KEPT_BITS =
  permissionFlags.ViewChannel | permissionFlags.ReadMessageHistory;

export const timeoutEndsAt = (
  timeoutUntil: Date | string | null | undefined,
): number | null => {
  if (timeoutUntil == null) return null;
  const endsAt = new Date(timeoutUntil).getTime();
  return Number.isNaN(endsAt) ? null : endsAt;
};

export const isTimedOut = (
  timeoutUntil: Date | string | null | undefined,
  now = Date.now(),
): boolean => {
  const endsAt = timeoutEndsAt(timeoutUntil);
  return endsAt != null && endsAt > now;
};

export const applyTimeoutBits = (
  bits: bigint,
  timeoutUntil: Date | string | null | undefined,
  now = Date.now(),
): bigint => {
  if (!isTimedOut(timeoutUntil, now)) return bits;
  if ((bits & permissionFlags.Administrator) === permissionFlags.Administrator)
    return bits;
  return bits & TIMEOUT_KEPT_BITS;
};
