/** Remote hosts such as Render reject a connection that does not use TLS. */
export function postgresSsl(url: string): "require" | undefined {
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return "require";
  }

  if (parsed.searchParams.get("sslmode")) return undefined;

  const host = parsed.hostname;
  if (host === "localhost" || host === "127.0.0.1" || host === "::1") return undefined;
  return "require";
}
