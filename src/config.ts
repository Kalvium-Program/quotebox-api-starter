export type Config = { port: number };

export function loadConfig(env: Record<string, string | undefined>): Config {
  const rawPort = env.PORT?.trim();

  if (!rawPort) {
    throw new Error("PORT is required");
  }

  const port = Number(rawPort);

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("PORT must be an integer between 1 and 65535");
  }

  return { port };
}