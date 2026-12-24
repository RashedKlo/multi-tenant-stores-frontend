const ONE_YEAR_IN_SECONDS = 60 * 60 * 24 * 365;

/** Single place that knows how client-written preference cookies look. */
export function writePreferenceCookie(name: string, value: string) {
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${ONE_YEAR_IN_SECONDS}; samesite=lax`;
}