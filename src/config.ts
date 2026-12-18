export type Config = { port: number };

export function loadConfig(env: Record<string, string | undefined>): Config {
  // TODO: Read PORT from env, reject missing or invalid values, and convert it to a number.
  // This temporary value lets you start the server before you implement config.
  return { port: 3000 };
}
