const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const requestsByKey = new Map<string, number[]>();

// This is a basic per-instance limit.
export function isRateLimited(key: string): boolean {
  const now = Date.now();
  for (const [requestKey, timestamps] of requestsByKey) {
    const recentTimestamps = timestamps.filter(
      (timestamp) => now - timestamp < WINDOW_MS,
    );
    if (recentTimestamps.length === 0) {
      requestsByKey.delete(requestKey);
    } else {
      requestsByKey.set(requestKey, recentTimestamps);
    }
  }

  const recentRequests = requestsByKey.get(key) ?? [];

  if (recentRequests.length >= MAX_REQUESTS) {
    return true;
  }

  recentRequests.push(now);
  requestsByKey.set(key, recentRequests);
  return false;
}
