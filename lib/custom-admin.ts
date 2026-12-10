import { createHmac, timingSafeEqual } from "node:crypto";

import type { SchoolId } from "@/data/schools";

const ADMIN_SESSION_MAX_AGE = 60 * 60 * 24 * 7;

type AdminConfig = {
  cookieName: string;
  usernameKey: string;
  passwordKey: string;
  secretKey: string;
  username: string;
  password: string;
  secret: string;
};

const ADMIN_CONFIGS: Partial<Record<SchoolId, AdminConfig>> = {
  "st-jacinta": {
    cookieName: "st-jacinta-admin-session",
    usernameKey: "ST_JACINTA_ADMIN_USERNAME",
    passwordKey: "ST_JACINTA_ADMIN_PASSWORD",
    secretKey: "ST_JACINTA_ADMIN_SESSION_SECRET",
    username: process.env.ST_JACINTA_ADMIN_USERNAME?.trim() ?? "",
    password: process.env.ST_JACINTA_ADMIN_PASSWORD?.trim() ?? "",
    secret: process.env.ST_JACINTA_ADMIN_SESSION_SECRET?.trim() ?? ""
  },
  "king-david": {
    cookieName: "king-david-admin-session",
    usernameKey: "KING_DAVID_ADMIN_USERNAME",
    passwordKey: "KING_DAVID_ADMIN_PASSWORD",
    secretKey: "KING_DAVID_ADMIN_SESSION_SECRET",
    username: process.env.KING_DAVID_ADMIN_USERNAME?.trim() ?? "",
    password: process.env.KING_DAVID_ADMIN_PASSWORD?.trim() ?? "",
    secret: process.env.KING_DAVID_ADMIN_SESSION_SECRET?.trim() ?? ""
  }
};

type AdminSessionPayload = {
  schoolId: SchoolId;
  username: string;
  expiresAt: number;
};

export function getAdminSessionCookieName(schoolId: SchoolId) {
  return ADMIN_CONFIGS[schoolId]?.cookieName ?? `${schoolId}-admin-session`;
}

function encodeBase64Url(value: string) {
  return Buffer.from(value, "utf8").toString("base64url");
}

function decodeBase64Url(value: string) {
  return Buffer.from(value, "base64url").toString("utf8");
}

function sign(value: string, secret: string) {
  return createHmac("sha256", secret).update(value).digest("base64url");
}

export function isCustomAdminEnabledForSchool(schoolId: SchoolId) {
  return schoolId in ADMIN_CONFIGS;
}

export function hasCustomAdminConfig(schoolId: SchoolId) {
  const config = ADMIN_CONFIGS[schoolId];
  return Boolean(config?.username && config.password && config.secret);
}

export function getCustomAdminMissingConfigKeys(schoolId: SchoolId) {
  const config = ADMIN_CONFIGS[schoolId];

  if (!config) {
    return [];
  }

  const missingKeys: string[] = [];

  if (!config.username) {
    missingKeys.push(config.usernameKey);
  }

  if (!config.password) {
    missingKeys.push(config.passwordKey);
  }

  if (!config.secret) {
    missingKeys.push(config.secretKey);
  }

  return missingKeys;
}

export function validateCustomAdminCredentials(schoolId: SchoolId, username: string, password: string) {
  const config = ADMIN_CONFIGS[schoolId];

  return Boolean(config && config.username && username === config.username && password === config.password);
}

export function createAdminSessionToken(schoolId: SchoolId) {
  const config = ADMIN_CONFIGS[schoolId];

  if (!config) {
    throw new Error("Admin is not enabled for this school.");
  }

  const payload: AdminSessionPayload = {
    schoolId,
    username: config.username,
    expiresAt: Date.now() + ADMIN_SESSION_MAX_AGE * 1000
  };
  const encodedPayload = encodeBase64Url(JSON.stringify(payload));
  const signature = sign(encodedPayload, config.secret);

  return `${encodedPayload}.${signature}`;
}

export function verifyAdminSessionToken(
  schoolId: SchoolId,
  token: string | undefined | null
): AdminSessionPayload | null {
  const config = ADMIN_CONFIGS[schoolId];

  if (!token || !config?.secret) {
    return null;
  }

  const [encodedPayload, signature] = token.split(".");

  if (!encodedPayload || !signature) {
    return null;
  }

  const expectedSignature = sign(encodedPayload, config.secret);
  const signatureBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expectedSignature);

  if (signatureBuffer.length !== expectedBuffer.length) {
    return null;
  }

  if (!timingSafeEqual(signatureBuffer, expectedBuffer)) {
    return null;
  }

  try {
    const payload = JSON.parse(decodeBase64Url(encodedPayload)) as AdminSessionPayload;

    if (
      payload.schoolId !== schoolId ||
      payload.username !== config.username ||
      payload.expiresAt <= Date.now()
    ) {
      return null;
    }

    return payload;
  } catch {
    return null;
  }
}

export function getAdminSessionMaxAge() {
  return ADMIN_SESSION_MAX_AGE;
}
