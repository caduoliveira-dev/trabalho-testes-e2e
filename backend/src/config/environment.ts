import path from "path";
import dotenv from "dotenv";

type NodeEnvironment = "development" | "test" | "production";

const envFile =
  process.env.NODE_ENV === "test"
    ? ".env.test"
    : process.env.NODE_ENV === "production"
    ? ".env"
    : ".env";

dotenv.config({ path: path.resolve(process.cwd(), envFile) });

const parseNumber = (value: string | undefined, fallback: number): number => {
  if (!value) {
    return fallback;
  }

  const parsed = Number(value);
  return Number.isNaN(parsed) ? fallback : parsed;
};

const parseOrigins = (value?: string): string[] | undefined => {
  if (!value) {
    return undefined;
  }

  const origins = value
    .split(",")
    .map((origin) => origin.trim())
    .filter((origin) => origin.length > 0);

  return origins.length > 0 ? origins : undefined;
};

export const env = {
  nodeEnv: (process.env.NODE_ENV as NodeEnvironment) ?? "development",
  port: parseNumber(process.env.PORT, 3000),
  mongoUri: process.env.MONGO_URI ?? "mongodb://localhost:27017/auth-db",
  bcryptSaltRounds: parseNumber(process.env.BCRYPT_SALT_ROUNDS, 10),
  corsOrigins: parseOrigins(process.env.CORS_ORIGINS),
} as const;

export const isProduction = env.nodeEnv === "production";
