import "dotenv/config";

const getRequiredEnv = (name) => {
  const value = process.env[name];

  if (
    typeof value !== "string" ||
    value.trim() === ""
  ) {
    throw new Error(
      `${name} environment variable zorunludur.`,
    );
  }

  return value;
};

const parsePort = (value) => {
  const port = Number(value ?? 3000);

  if (
    !Number.isSafeInteger(port) ||
    port < 1 ||
    port > 65535
  ) {
    throw new Error(
      "PORT 1 ile 65535 arasında tam sayı olmalıdır.",
    );
  }

  return port;
};

const getPositiveIntegerEnv = (
  name,
  max = Number.MAX_SAFE_INTEGER,
) => {
  const value = getRequiredEnv(name);
  const number = Number(value);

  if (
    !Number.isSafeInteger(number) ||
    number <= 0 ||
    number > max
  ) {
    throw new Error(
      `${name} 1 ile ${max} arasında tam sayı olmalıdır.`,
    );
  }

  return number;
};

const LOG_LEVELS = [
  "fatal",
  "error",
  "warn",
  "info",
  "debug",
  "trace",
  "silent",
];

const parseLogLevel = (value) => {
  const logLevel =
    (value ?? "info")
      .trim()
      .toLowerCase();

  if (!LOG_LEVELS.includes(logLevel)) {
    throw new Error(
      "LOG_LEVEL geçerli bir log seviyesi olmalıdır.",
    );
  }

  return logLevel;
};

const parseTrustProxyHops = (value) => {
  const hops = Number(value ?? 0);

  if (!Number.isSafeInteger(hops) || hops < 0) {
    throw new Error("TRUST_PROXY_HOPS sıfır veya pozitif tam sayı olmalıdır.");
  }

  return hops;
};

export const env = {
  avatarStorage: process.env.AVATAR_STORAGE?.trim() || "local",
  cloudinaryCloudName: process.env.CLOUDINARY_CLOUD_NAME?.trim() || "",
  cloudinaryApiKey: process.env.CLOUDINARY_API_KEY?.trim() || "",
  cloudinaryApiSecret: process.env.CLOUDINARY_API_SECRET?.trim() || "",
  smtpHost: getRequiredEnv("SMTP_HOST"),
  smtpPort: getPositiveIntegerEnv("SMTP_PORT", 65535),
  smtpUser: getRequiredEnv("SMTP_USER"),
  smtpPass: getRequiredEnv("SMTP_PASS"),
  emailFrom: getRequiredEnv("EMAIL_FROM"),
  appBaseUrl: getRequiredEnv("APP_BASE_URL"),
  supportEmailTo: process.env.SUPPORT_EMAIL_TO?.trim() || null,
  jwtAccessSecret: getRequiredEnv("JWT_ACCESS_SECRET"),
  nodeEnv: process.env.NODE_ENV ?? "development",
  sessionSecret: getRequiredEnv("SESSION_SECRET"),
  trustProxyHops: parseTrustProxyHops(
    process.env.TRUST_PROXY_HOPS,
  ),
  mongodbUrl: getRequiredEnv(
    "MONGODB_URL",
  ),
  port: parsePort(process.env.PORT),
  corsOrigin: getRequiredEnv("CORS_ORIGIN"),
  rateLimitWindowMs: getPositiveIntegerEnv(
    "RATE_LIMIT_WINDOW_MS",
    2147483647,
  ),
  rateLimitLimit: getPositiveIntegerEnv(
    "RATE_LIMIT_LIMIT",
  ),
  logLevel: parseLogLevel(
    process.env.LOG_LEVEL,
  ),
};

const appUrl = new URL(env.appBaseUrl);
if (!["http:", "https:"].includes(appUrl.protocol)) {
  throw new Error("APP_BASE_URL HTTP(S) adresi olmalı.");
}

if (!["local", "cloudinary"].includes(env.avatarStorage)) {
  throw new Error("AVATAR_STORAGE local veya cloudinary olmalı.");
}

if (env.avatarStorage === "cloudinary" &&
    (!env.cloudinaryCloudName || !env.cloudinaryApiKey ||
     !env.cloudinaryApiSecret)) {
  throw new Error("Cloudinary ortam ayarları eksik.");
}
