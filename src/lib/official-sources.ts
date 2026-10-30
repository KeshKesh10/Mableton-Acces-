const officialPartnerHosts = new Set([
  "mabletonga.portal.civicclerk.com",
  "mabletonga.api.civicclerk.com",
]);

export function isOfficialSourceUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return (
      url.protocol === "https:" &&
      !url.username &&
      !url.password &&
      !url.port &&
      (url.hostname.endsWith(".gov") || officialPartnerHosts.has(url.hostname))
    );
  } catch {
    return false;
  }
}
