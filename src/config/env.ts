import dotenv from 'dotenv';

dotenv.config();

export type Credentials = {
  accessCode: string;
  email: string;
  password: string;
};

/** Staging gate code. Override with ACCESS_CODE in .env if it changes. */
const DEFAULT_ACCESS_CODE = '786858';

function read(name: string): string {
  return process.env[name]?.trim() ?? '';
}

export const env = {
  userBaseURL: read('BASE_URL') || 'https://app.staging.datumsynq.dev',
  adminBaseURL: read('ADMIN_BASE_URL') || 'https://manage.staging.datumsynq.dev',
  accessCode: read('ACCESS_CODE') || DEFAULT_ACCESS_CODE,
  email: read('USER_EMAIL'),
  password: process.env.USER_PASSWORD ?? '',
  adminEmail: read('ADMIN_EMAIL'),
  adminPassword: process.env.ADMIN_PASSWORD ?? '',
  /** Current 6-digit authenticator code. It expires quickly, so prefer a fresh value. */
  adminTotp: read('ADMIN_TOTP'),
};

export function hasAccount(): boolean {
  return Boolean(env.email && env.password);
}

export function hasAdminAccount(): boolean {
  return Boolean(env.adminEmail && env.adminPassword);
}

export function credentials(): Credentials {
  const missing = [
    !env.email ? 'USER_EMAIL' : '',
    !env.password ? 'USER_PASSWORD' : '',
  ].filter(Boolean);

  if (missing.length > 0) {
    throw new Error(`Add ${missing.join(', ')} to .env (see .env.example).`);
  }

  return {
    accessCode: env.accessCode,
    email: env.email,
    password: env.password,
  };
}

export function adminCredentials(): Credentials {
  const missing = [
    !env.adminEmail ? 'ADMIN_EMAIL' : '',
    !env.adminPassword ? 'ADMIN_PASSWORD' : '',
  ].filter(Boolean);

  if (missing.length > 0) {
    throw new Error(`Add ${missing.join(', ')} to .env (see .env.example).`);
  }

  return {
    accessCode: env.accessCode,
    email: env.adminEmail,
    password: env.adminPassword,
  };
}
