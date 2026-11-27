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
  baseURL: read('BASE_URL') || 'https://app.staging.datumsynq.dev',
  accessCode: read('ACCESS_CODE') || DEFAULT_ACCESS_CODE,
  email: read('USER_EMAIL'),
  password: process.env.USER_PASSWORD ?? '',
};

/** True when an account is available for the signed-in journey. */
export function hasAccount(): boolean {
  return Boolean(env.email && env.password);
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
