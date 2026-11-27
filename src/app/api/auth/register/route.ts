import { NextRequest } from 'next/server';
import { userRepository } from '@/db/repositories/user.repository';
import { userPreferencesRepository } from '@/db/repositories/user-preferences.repository';
import { RegisterUserSchema } from '@/types/user.types';
import { successResponse, errorResponse, formatZodError } from '@/lib/response';
import { checkRateLimit, safeErrorResponse } from '@/lib/security';

export async function POST(req: NextRequest) {
  try {
    const rate = await checkRateLimit(req, 'auth');
    if (!rate.allowed) {
      return errorResponse(
        `Too many registration attempts. Please try again in ${rate.retryAfterSec} seconds.`,
        429
      );
    }

    // Prevent bypassing email OTP verification when transactional SMTP is configured
    const emailConfigured = Boolean(
      (process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD) ||
        (process.env.SMTP_USER && process.env.SMTP_PASS)
    );
    if (emailConfigured) {
      return errorResponse('Email verification via OTP is required to register an account.', 403);
    }

    const body = await req.json();
    const validated = RegisterUserSchema.safeParse(body);

    if (!validated.success) {
      return errorResponse(formatZodError(validated.error) || 'Invalid input data', 400);
    }

    const existingUser = await userRepository.findByEmail(validated.data.email);
    if (existingUser) {
      return errorResponse('User with this email already exists', 409);
    }

    const user = await userRepository.create(validated.data);
    await userPreferencesRepository.getByUserId(user._id.toString());

    return successResponse(
      {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role,
      },
      201
    );
  } catch (err: unknown) {
    return safeErrorResponse(err, 'RegisterAPI', 'Failed to register user');
  }
}
