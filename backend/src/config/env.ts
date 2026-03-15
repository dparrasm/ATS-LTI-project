import "dotenv/config";

function getEnv(key: string, defaultValue?: string): string {
  const value = process.env[key] ?? defaultValue;
  if (value === undefined || value === "") {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}

function getEnvOptional(key: string): string | undefined {
  return process.env[key] || undefined;
}

export const env = {
  PORT: getEnv("PORT", "3001"),
  NODE_ENV: getEnv("NODE_ENV", "development"),
  DATABASE_URL: getEnvOptional("DATABASE_URL"),
};
