import crypto from 'crypto';
import { NextRequest } from 'next/server';
import { RateLimiterMemory } from 'rate-limiter-flexible';
import { errorResponse } from './response';

export type RateLimitBucket = 'chat' | 'auth' | 'otp' | 'search';

const limiters: Record<RateLimitBucket, RateLimiterMemory> = {
  chat: new RateLimiterMemory({ points: 30, duration: 60 }),
  auth: new RateLimiterMemory({ points: 15, duration: 60 }),
  otp: new RateLimiterMemory({ points: 5, duration: 15 * 60 }),
  search: new RateLimiterMemory({ points: 90, duration: 60 }),
};

// Ephemeral fallback key strictly for non-production/build when NEXTAUTH_SECRET is unset
const EPHEMERAL_RUNTIME_KEY = crypto.randomBytes(32).toString('hex');

function getHmacSecret(): string {
  return process.env.NEXTAUTH_SECRET || process.env.AUTH_SECRET || EPHEMERAL_RUNTIME_KEY;
}

/**
 * Escapes all RegExp metacharacters to stop MongoDB NoSQL regex injection & ReDoS attacks.
 */
export function escapeRegex(input: string): string {
  return input.slice(0, 100).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Escapes HTML special characters before rendering user strings inside HTML (e.g., transactional emails).
 */
export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Validates whether an ID string is a well-formed 24-hex MongoDB ObjectId.
 */
export function isValidObjectId(id: string | undefined | null): boolean {
  return typeof id === 'string' && /^[0-9a-fA-F]{24}$/.test(id);
}

/**
 * Safely clamps pagination query parameters to prevent negative skips, NaN errors, or oversized reads.
 */
export function normalizePagination(
  pageRaw: string | null | undefined,
  limitRaw: string | null | undefined,
  maxLimit: number = 50
): { page: number; limit: number } {
  const parsedPage = parseInt(pageRaw || '1', 10);
  const parsedLimit = parseInt(limitRaw || '20', 10);

  const page = Number.isFinite(parsedPage) && parsedPage >= 1 ? Math.min(parsedPage, 1000) : 1;
  const limit =
    Number.isFinite(parsedLimit) && parsedLimit >= 1 ? Math.min(parsedLimit, maxLimit) : 20;

  return { page, limit };
}

/**
 * Extracts client IP cleanly from Next.js proxy headers for rate limiting.
 */
export function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  return req.headers.get('x-real-ip')?.trim() || 'unknown';
}

/**
 * Applies in-memory sliding/fixed window rate limiting per client IP & endpoint bucket.
 */
export async function checkRateLimit(
  req: NextRequest,
  bucket: RateLimitBucket
): Promise<{ allowed: boolean; retryAfterSec?: number }> {
  try {
    const key = `${bucket}:${getClientIp(req)}`;
    await limiters[bucket].consume(key);
    return { allowed: true };
  } catch (rateErr: unknown) {
    const errObj = rateErr as { msBeforeNext?: number } | null;
    const msBeforeNext = typeof errObj?.msBeforeNext === 'number' ? errObj.msBeforeNext : 60000;
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil(msBeforeNext / 1000)),
    };
  }
}

/**
 * Logs full error details server-side while returning a sanitized, non-leaking HTTP response.
 */
export function safeErrorResponse(
  err: unknown,
  contextLabel: string,
  fallbackMessage: string = 'An internal error occurred. Please try again later.'
) {
  console.error(`[API Error - ${contextLabel}]:`, err);
  const name = (err as { name?: string } | null)?.name;
  if (name === 'CastError') {
    return errorResponse('Invalid identifier format', 400);
  }
  return errorResponse(fallbackMessage, 500);
}

/**
 * Signs an isolated 24-hex guest ObjectId so clients cannot forge another user's guest cookie.
 */
export function signGuestId(guestId: string): string {
  const sig = crypto
    .createHmac('sha256', getHmacSecret())
    .update(guestId)
    .digest('hex')
    .slice(0, 32);
  return `${guestId}.${sig}`;
}

/**
 * Verifies an HMAC-signed guest cookie using timing-safe comparison.
 */
export function verifyGuestId(token: string | undefined | null): string | null {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [guestId, sig] = parts;
  if (!isValidObjectId(guestId) || !/^[0-9a-f]{32}$/.test(sig)) return null;

  const expectedSig = crypto
    .createHmac('sha256', getHmacSecret())
    .update(guestId)
    .digest('hex')
    .slice(0, 32);

  try {
    const a = Buffer.from(sig, 'hex');
    const b = Buffer.from(expectedSig, 'hex');
    if (a.length !== b.length) return null;
    return crypto.timingSafeEqual(a, b) ? guestId : null;
  } catch {
    return null;
  }
}
