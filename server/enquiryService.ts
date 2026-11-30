import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import nodemailer from 'nodemailer';
import { JURISDICTION_ALLOWLIST, isValidJurisdictionSlug } from './dailyRulesService.ts';

export const DEFAULT_ENQUIRY_EMAIL = 'contact@bizsetupglobal.com';
export const DEFAULT_ENQUIRY_PHONE = '+919008742316';

export interface EnquiryInput {
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  countrySlug: string;
  countryName: string;
  stateName: string;
  entityStructure: string;
  serviceScope: string;
  message: string;
}

export interface StoredEnquiryRecord extends EnquiryInput {
  referenceId: string;
  submittedAtIso: string;
  destinationEmail: string;
  destinationPhone: string;
  delivery: {
    stored: boolean;
    emailSent: boolean;
    smsSent: boolean;
    whatsappSent: boolean;
  };
}

export interface EnquiryValidationResult {
  valid: boolean;
  isBot?: boolean;
  fieldErrors?: Record<string, string>;
  data?: EnquiryInput;
}

const DATA_DIR = path.resolve(process.cwd(), '.data');
const ENQUIRIES_FILE = path.resolve(DATA_DIR, 'enquiries.jsonl');

const COUNTRY_ISO_BY_SLUG: Record<string, string> = {
  india: 'IN',
  'united-states': 'US',
  'united-kingdom': 'GB',
  canada: 'CA',
  'united-arab-emirates': 'AE',
  singapore: 'SG',
  thailand: 'TH',
  philippines: 'PH',
  vietnam: 'VN',
  china: 'CN',
  'hong-kong': 'HK',
  russia: 'RU',
  estonia: 'EE',
  netherlands: 'NL',
  germany: 'DE',
  indonesia: 'ID',
  mauritius: 'MU',
  australia: 'AU',
};

// Sliding-window in-memory rate limiter (max 8 submissions per 15 minutes per IP)
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 8;
const ipSubmissionLog = new Map<string, number[]>();

export function checkEnquiryRateLimit(ipKey: string): { allowed: boolean; retryAfterSeconds?: number } {
  const now = Date.now();
  const cutoff = now - RATE_LIMIT_WINDOW_MS;

  // Periodic lightweight cleanup to keep memory bounded
  if (ipSubmissionLog.size > 500) {
    for (const [key, timestamps] of ipSubmissionLog.entries()) {
      const recent = timestamps.filter((t) => t > cutoff);
      if (recent.length === 0) {
        ipSubmissionLog.delete(key);
      } else {
        ipSubmissionLog.set(key, recent);
      }
    }
  }

  const history = (ipSubmissionLog.get(ipKey) ?? []).filter((t) => t > cutoff);
  if (history.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = history[0] ?? now;
    const retryAfterSeconds = Math.max(1, Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000));
    return { allowed: false, retryAfterSeconds };
  }

  history.push(now);
  ipSubmissionLog.set(ipKey, history);
  return { allowed: true };
}

function cleanSingleLine(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\r\n\t]+/g, ' ').replace(/\s{2,}/g, ' ').trim().slice(0, maxLen);
}

function cleanMultiLine(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim().slice(0, maxLen);
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const PLACEHOLDER_ENV_VALUES = new Set([
  'na',
  'n/a',
  'none',
  'null',
  'undefined',
  '-',
  'todo',
  'tbd',
  'changeme',
  'placeholder',
  'false',
]);

function getConfiguredEnvValue(raw: string | undefined): string | undefined {
  if (!raw) return undefined;
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  const lower = trimmed.toLowerCase();
  if (
    PLACEHOLDER_ENV_VALUES.has(lower) ||
    lower.startsWith('my_') ||
    lower.startsWith('your_')
  ) {
    return undefined;
  }
  return trimmed;
}

function isValidSmtpHost(host: string): boolean {
  return /^[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/.test(host);
}

function normalizeDestinationEmail(raw: string | undefined): string {
  const configured = getConfiguredEnvValue(raw);
  if (configured && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(configured)) {
    return cleanSingleLine(configured, 160);
  }
  return DEFAULT_ENQUIRY_EMAIL;
}

function normalizeDestinationPhone(raw: string | undefined): string {
  const configured = getConfiguredEnvValue(raw);
  const cleaned = (configured || DEFAULT_ENQUIRY_PHONE).replace(/[^\d+]/g, '');
  const digits = cleaned.replace(/\D/g, '');
  if (digits.length < 7 || digits.length > 15) return DEFAULT_ENQUIRY_PHONE;
  if (cleaned.startsWith('+')) return cleaned;
  if (digits.length === 10) return `+91${digits}`;
  return `+${digits}`;
}

export function validateEnquiryPayload(rawBody: unknown): EnquiryValidationResult {
  if (!rawBody || typeof rawBody !== 'object' || Array.isArray(rawBody)) {
    return {
      valid: false,
      fieldErrors: { form: 'Invalid enquiry payload.' },
    };
  }

  const body = rawBody as Record<string, unknown>;

  // Silent honeypot check for automated spam bots
  if (typeof body.companyWebsite === 'string' && body.companyWebsite.trim().length > 0) {
    return { valid: false, isBot: true };
  }

  const fullName = cleanSingleLine(body.fullName, 120);
  const email = cleanSingleLine(body.email, 160).toLowerCase();
  const phone = cleanSingleLine(body.phone, 32);
  const companyName = cleanSingleLine(body.companyName, 160);
  const rawSlug = cleanSingleLine(body.countrySlug, 60).toLowerCase();
  const stateName = cleanSingleLine(body.stateName, 140);
  const entityStructure = cleanSingleLine(body.entityStructure, 160);
  const serviceScope = cleanSingleLine(body.serviceScope, 160) || 'Company Incorporation';
  const message = cleanMultiLine(body.message, 3000);

  const fieldErrors: Record<string, string> = {};

  if (fullName.length < 2) {
    fieldErrors.fullName = 'Please enter your full name.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailPattern.test(email)) {
    fieldErrors.email = 'Please provide a valid email address.';
  }

  const phoneDigits = phone.replace(/[\s\-().+]/g, '');
  if (phoneDigits.length < 7 || phoneDigits.length > 15 || !/^\d+$/.test(phoneDigits)) {
    fieldErrors.phone =
      'Enter a valid phone / WhatsApp number with country code (e.g. +91 90087 42316).';
  }

  if (message.length < 15) {
    fieldErrors.message =
      'Please briefly describe your business model, ownership, or target timeline (min 15 characters).';
  }

  const countrySlug = isValidJurisdictionSlug(rawSlug) ? rawSlug : 'india';
  const countryName = JURISDICTION_ALLOWLIST[countrySlug]?.name ?? 'India';

  if (Object.keys(fieldErrors).length > 0) {
    return { valid: false, fieldErrors };
  }

  return {
    valid: true,
    data: {
      fullName,
      email,
      phone,
      companyName,
      countrySlug,
      countryName,
      stateName,
      entityStructure,
      serviceScope,
      message,
    },
  };
}

function generateReferenceId(countrySlug: string): string {
  const iso = COUNTRY_ISO_BY_SLUG[countrySlug] ?? 'GL';
  const token = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `BSG-${iso}-${token}`;
}

function persistEnquiryRecord(record: StoredEnquiryRecord): boolean {
  try {
    const resolvedFile = path.resolve(ENQUIRIES_FILE);
    if (!resolvedFile.startsWith(DATA_DIR + path.sep)) {
      return false;
    }
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.appendFileSync(resolvedFile, `${JSON.stringify(record)}\n`, {
      encoding: 'utf8',
      mode: 0o600,
    });
    return true;
  } catch (err) {
    console.error('[enquiry] Failed to persist record:', err instanceof Error ? err.message : err);
    return false;
  }
}

async function sendEnquiryEmail(
  record: Omit<StoredEnquiryRecord, 'delivery'>
): Promise<boolean> {
  const host = getConfiguredEnvValue(process.env.SMTP_HOST);
  const user = getConfiguredEnvValue(process.env.SMTP_USER);
  const pass = getConfiguredEnvValue(process.env.SMTP_PASS);

  if (!host || !user || !pass || !isValidSmtpHost(host)) {
    return false;
  }

  const parsedPort = Number(getConfiguredEnvValue(process.env.SMTP_PORT));
  const port = Number.isFinite(parsedPort) && parsedPort > 0 && parsedPort <= 65535 ? parsedPort : 587;
  const secure = process.env.SMTP_SECURE === 'true' || port === 465;
  const configuredFrom = getConfiguredEnvValue(process.env.SMTP_FROM);
  const fromAddress =
    configuredFrom && configuredFrom.includes('@')
      ? configuredFrom
      : user.includes('@')
        ? `BSG BizSetupGlobal <${user}>`
        : `BSG BizSetupGlobal <${DEFAULT_ENQUIRY_EMAIL}>`;

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });

  const subject = `[${record.referenceId}] New Business Enquiry — ${record.countryName} (${record.serviceScope})`;

  const textBody = [
    `New Client Business Enquiry — BSG BizSetupGlobal`,
    `Reference ID: ${record.referenceId}`,
    `Submitted At: ${record.submittedAtIso}`,
    ``,
    `Client Details`,
    `Full Name: ${record.fullName}`,
    `Work Email: ${record.email}`,
    `Phone / WhatsApp: ${record.phone}`,
    `Company Name: ${record.companyName || 'Not specified'}`,
    ``,
    `Advisory Scope`,
    `Target Jurisdiction: ${record.countryName}`,
    `Preferred State / Zone: ${record.stateName || 'Not specified'}`,
    `Entity Structure: ${record.entityStructure || 'General Market Advisory'}`,
    `Service Required: ${record.serviceScope}`,
    ``,
    `Requirement & Timeline:`,
    record.message,
  ].join('\n');

  const htmlBody = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; color: #0B1D33; max-width: 640px; margin: 0 auto; border: 1px solid #E2E8F0; border-radius: 12px; overflow: hidden;">
      <div style="background: #0B1D33; color: #FFFFFF; padding: 20px 24px; border-bottom: 3px solid #C9A45C;">
        <div style="font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #E5C987; font-weight: 600;">
          BSG BizSetupGlobal · Client Advisory Enquiry
        </div>
        <h2 style="margin: 6px 0 0; font-size: 20px; font-weight: 700;">
          ${escapeHtml(record.countryName)} — ${escapeHtml(record.serviceScope)}
        </h2>
        <div style="margin-top: 6px; font-size: 12px; color: #CBD5E1;">
          Reference: <strong>${escapeHtml(record.referenceId)}</strong> · ${escapeHtml(record.submittedAtIso)}
        </div>
      </div>

      <div style="padding: 24px; background: #FFFFFF;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr>
            <td style="padding: 8px 0; color: #475569; width: 180px;">Full Name</td>
            <td style="padding: 8px 0; font-weight: 600; color: #0B1D33;">${escapeHtml(record.fullName)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #475569;">Work Email</td>
            <td style="padding: 8px 0; font-weight: 600; color: #0B1D33;">${escapeHtml(record.email)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #475569;">Phone / WhatsApp</td>
            <td style="padding: 8px 0; font-weight: 600; color: #0B1D33;">${escapeHtml(record.phone)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #475569;">Company Name</td>
            <td style="padding: 8px 0; color: #0B1D33;">${escapeHtml(record.companyName || 'Not specified')}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #475569;">Jurisdiction &amp; Hub</td>
            <td style="padding: 8px 0; font-weight: 600; color: #0B1D33;">${escapeHtml(record.countryName)}${record.stateName ? ` · ${escapeHtml(record.stateName)}` : ''}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #475569;">Entity Structure</td>
            <td style="padding: 8px 0; color: #0B1D33;">${escapeHtml(record.entityStructure || 'General Market Advisory')}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #475569;">Service Scope</td>
            <td style="padding: 8px 0; color: #0B1D33;">${escapeHtml(record.serviceScope)}</td>
          </tr>
        </table>

        <div style="margin-top: 20px; padding: 16px; background: #F5F7FA; border-left: 3px solid #C9A45C; border-radius: 6px;">
          <div style="font-size: 12px; font-weight: 600; color: #9A742B; margin-bottom: 6px;">
            Client Requirement &amp; Timeline
          </div>
          <div style="font-size: 14px; line-height: 1.6; color: #263445; white-space: pre-wrap;">${escapeHtml(record.message)}</div>
        </div>
      </div>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: fromAddress,
      to: record.destinationEmail,
      replyTo: record.email,
      subject,
      text: textBody,
      html: htmlBody,
    });
    return true;
  } catch (err) {
    console.warn('[enquiry] SMTP dispatch skipped:', err instanceof Error ? err.message : err);
    return false;
  }
}

async function sendTwilioMessage(params: {
  accountSid: string;
  authToken: string;
  from: string;
  to: string;
  body: string;
}): Promise<boolean> {
  if (!/^AC[a-fA-F0-9]{32}$/.test(params.accountSid)) {
    return false;
  }

  const endpoint = `https://api.twilio.com/2010-04-01/Accounts/${params.accountSid}/Messages.json`;
  const basicAuth = Buffer.from(`${params.accountSid}:${params.authToken}`).toString('base64');
  const formBody = new URLSearchParams({
    From: params.from,
    To: params.to,
    Body: params.body,
  });

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        Authorization: `Basic ${basicAuth}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formBody.toString(),
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) {
      console.warn(`[enquiry] Twilio alert skipped (HTTP ${res.status})`);
      return false;
    }
    return true;
  } catch (err) {
    console.warn('[enquiry] Twilio dispatch skipped:', err instanceof Error ? err.message : err);
    return false;
  }
}

async function sendPhoneAlerts(
  record: Omit<StoredEnquiryRecord, 'delivery'>
): Promise<{ smsSent: boolean; whatsappSent: boolean }> {
  const accountSid = getConfiguredEnvValue(process.env.TWILIO_ACCOUNT_SID);
  const authToken = getConfiguredEnvValue(process.env.TWILIO_AUTH_TOKEN);
  const smsFrom = getConfiguredEnvValue(process.env.TWILIO_FROM_NUMBER);
  const whatsappFrom = getConfiguredEnvValue(process.env.TWILIO_WHATSAPP_FROM);

  if (!accountSid || !authToken || (!smsFrom && !whatsappFrom)) {
    return { smsSent: false, whatsappSent: false };
  }

  const summarySnippet =
    record.message.length > 260 ? `${record.message.slice(0, 257)}...` : record.message;

  const alertBody = [
    `New BSG Enquiry [${record.referenceId}]`,
    `Name: ${record.fullName}`,
    `Phone: ${record.phone}`,
    `Email: ${record.email}`,
    `Market: ${record.countryName}${record.stateName ? ` (${record.stateName})` : ''}`,
    `Service: ${record.serviceScope}`,
    `Query: ${summarySnippet}`,
  ].join('\n');

  const [smsSent, whatsappSent] = await Promise.all([
    smsFrom
      ? sendTwilioMessage({
          accountSid,
          authToken,
          from: smsFrom,
          to: record.destinationPhone,
          body: alertBody,
        })
      : Promise.resolve(false),
    whatsappFrom
      ? sendTwilioMessage({
          accountSid,
          authToken,
          from: whatsappFrom.startsWith('whatsapp:') ? whatsappFrom : `whatsapp:${whatsappFrom}`,
          to: `whatsapp:${record.destinationPhone}`,
          body: alertBody,
        })
      : Promise.resolve(false),
  ]);

  return { smsSent, whatsappSent };
}

export async function processClientEnquiry(
  data: EnquiryInput
): Promise<StoredEnquiryRecord> {
  const destinationEmail = normalizeDestinationEmail(process.env.ENQUIRY_TO_EMAIL);
  const destinationPhone = normalizeDestinationPhone(process.env.ENQUIRY_TO_PHONE);

  const baseRecord = {
    ...data,
    referenceId: generateReferenceId(data.countrySlug),
    submittedAtIso: new Date().toISOString(),
    destinationEmail,
    destinationPhone,
  };

  const [emailSent, phoneResult] = await Promise.all([
    sendEnquiryEmail(baseRecord),
    sendPhoneAlerts(baseRecord),
  ]);

  const fullRecord: StoredEnquiryRecord = {
    ...baseRecord,
    delivery: {
      stored: false,
      emailSent,
      smsSent: phoneResult.smsSent,
      whatsappSent: phoneResult.whatsappSent,
    },
  };

  fullRecord.delivery.stored = persistEnquiryRecord(fullRecord);
  return fullRecord;
}
