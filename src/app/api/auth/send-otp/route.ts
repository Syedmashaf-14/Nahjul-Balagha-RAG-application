import crypto from 'crypto';
import { NextRequest } from 'next/server';
import { connectDB } from '@/config/database';
import { UserModel } from '@/db/models/user.model';
import { OtpModel } from '@/db/models/otp.model';
import { emailService } from '@/services/email.service';
import bcrypt from 'bcryptjs';
import { RegisterUserSchema } from '@/types/user.types';
import { successResponse, errorResponse, formatZodError } from '@/lib/response';
import { checkRateLimit, safeErrorResponse } from '@/lib/security';

export async function POST(req: NextRequest) {
  try {
    const rate = await checkRateLimit(req, 'otp');
    if (!rate.allowed) {
      return errorResponse(
        `Too many verification requests. Please wait ${rate.retryAfterSec} seconds and try again.`,
        429
      );
    }

    await connectDB();
    const body = await req.json();
    const validated = RegisterUserSchema.safeParse(body);
    if (!validated.success) {
      return errorResponse(formatZodError(validated.error) || 'Invalid registration data', 400);
    }

    const { language, explanationLevel } = body || {};
    const cleanEmail = validated.data.email.trim().toLowerCase();
    const cleanName = validated.data.name.trim();

    const existingUser = await UserModel.findOne({ email: cleanEmail });
    if (existingUser) {
      return errorResponse('An account with this email already exists. Please sign in.', 409);
    }

    // Cryptographically secure 6-digit OTP
    const otp = crypto.randomInt(100000, 1000000).toString();
    const salt = await bcrypt.genSalt(12);
    const passwordHash = await bcrypt.hash(validated.data.password, salt);
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000);

    await OtpModel.findOneAndUpdate(
      { email: cleanEmail },
      {
        otp,
        name: cleanName,
        passwordHash,
        language: language === 'urdu' ? 'urdu' : 'english',
        explanationLevel: typeof explanationLevel === 'string' ? explanationLevel : 'intermediate',
        attempts: 0,
        expiresAt,
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    try {
      await emailService.sendOtpEmail({
        to: cleanEmail,
        name: cleanName,
        otp,
      });
    } catch (emailErr: unknown) {
      console.error('Failed sending verification email:', (emailErr as any)?.message);
      return errorResponse('Unable to dispatch verification code right now. Please try again later.', 500);
    }

    return successResponse({
      message: `A 6-digit verification code has been dispatched to ${cleanEmail}. Please check your inbox and spam folder.`,
      email: cleanEmail,
    });
  } catch (err: unknown) {
    return safeErrorResponse(err, 'SendOtpAPI', 'Failed to dispatch verification code');
  }
}
