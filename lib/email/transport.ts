import nodemailer, { type Transporter } from "nodemailer";

/** Env var names only; values are never logged. */
const REQUIRED = [
  "EMAIL_ACCOUNT",
  "EMAIL_PASSWORD",
  "EMAIL_SMTP_HOST",
  "EMAIL_SMTP_PORT",
  "ADMIN_NOTIFY_EMAIL",
] as const;

export class EmailConfigError extends Error {
  constructor(public readonly missing: string[]) {
    super(`Email is not configured. Missing env vars: ${missing.join(", ")}. See .env.example.`);
    this.name = "EmailConfigError";
  }
}

export type MailConfig = {
  account: string;
  password: string;
  host: string;
  port: number;
  adminNotify: string[];
};

export function getMailConfig(): MailConfig {
  const missing = REQUIRED.filter((k) => !process.env[k]?.trim());
  if (missing.length) throw new EmailConfigError([...missing]);
  // One address or several, separated by commas (semicolons also work).
  const adminNotify = process.env.ADMIN_NOTIFY_EMAIL!.split(/[,;]/).map((a) => a.trim()).filter(Boolean);
  if (!adminNotify.length) throw new EmailConfigError(["ADMIN_NOTIFY_EMAIL"]);
  const port = Number(process.env.EMAIL_SMTP_PORT);
  if (!Number.isInteger(port) || port <= 0) throw new EmailConfigError(["EMAIL_SMTP_PORT (not a number)"]);
  return {
    account: process.env.EMAIL_ACCOUNT!.trim(),
    password: process.env.EMAIL_PASSWORD!,
    host: process.env.EMAIL_SMTP_HOST!.trim(),
    port,
    adminNotify,
  };
}

let cached: Transporter | undefined;

/** Lazy transport: built on first send, reused afterwards. secure = port 465. */
export function getTransport(): Transporter {
  if (cached) return cached;
  const c = getMailConfig();
  cached = nodemailer.createTransport({
    host: c.host,
    port: c.port,
    secure: c.port === 465,
    auth: { user: c.account, pass: c.password },
  });
  return cached;
}
