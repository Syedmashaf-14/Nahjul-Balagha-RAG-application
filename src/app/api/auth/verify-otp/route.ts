import crypto from 'crypto';
import { NextRequest } from 'next/server';
import { connectDB } from '@/config/database';
import { UserModel } from '@/db/models/user.model';
import { OtpModel } from '@/db/models/otp.model';
import { userPreferencesRepository } from '@/db/repositories/user-preferences.repository';
import { successResponse, errorResponse } from '@/lib/response';
import { checkRateLimit, safeErrorResponse } from '@/lib/security';

const MAX_OTP_ATTEMPTS = 5;

export async function POST(req: NextRequest) {
  try {
    const rate = await checkRateLimit(req, 'auth');
    if (!rate.allowed) {
      return errorResponse(
        `Too many verification attempts. Please wait ${rate.retryAfterSec} seconds and try again.`,
        429
      );
    }

    await connectDB();
    const body = await req.json();
    const { email, otp } = body || {};

    if (!email || typeof email !== 'string' || !otp) {
      return errorResponse('Email and 6-digit OTP code are required', 400);
    }

    const cleanEmail = email.trim().toLowerCase();
    const cleanOtp = otp.toString().trim();

    if (!/^\d{6}$/.test(cleanOtp)) {
      return errorResponse('Verification code must be 6 digits', 400);
    }

    const otpRecord = await OtpModel.findOne({ email: cleanEmail });

    if (!otpRecord) {
      return errorResponse('No pending verification found or the code has expired. Please request a new code.', 404);
    }

    if (new Date() > otpRecord.expiresAt) {
      await OtpModel.deleteOne({ _id: otpRecord._id });
      return errorResponse('Verification code has expired. Please request a fresh code.', 410);
    }

    if ((otpRecord.attempts || 0) >= MAX_OTP_ATTEMPTS) {
      await OtpModel.deleteOne({ _id: otpRecord._id });
      return errorResponse('Too many incorrect verification attempts. Please request a new code.', 429);
    }

    // Timing-safe OTP comparison
    const expectedBuf = Buffer.from(String(otpRecord.otp).padEnd(6, '0'), 'utf8');
    const actualBuf = Buffer.from(cleanOtp.padEnd(6, '0'), 'utf8');
    const isMatch =
      expectedBuf.length === actualBuf.length &&
      crypto.timingSafeEqual(expectedBuf, actualBuf);

    if (!isMatch) {
      const nextAttempts = (otpRecord.attempts || 0) + 1;
      if (nextAttempts >= MAX_OTP_ATTEMPTS) {
        await OtpModel.deleteOne({ _id: otpRecord._id });
        return errorResponse('Too many incorrect verification attempts. Please request a new code.', 429);
      }
      await OtpModel.updateOne({ _id: otpRecord._id }, { $inc: { attempts: 1 } });
      return errorResponse('Incorrect verification code. Please check your email and try again.', 400);
    }

    let user = await UserModel.findOne({ email: cleanEmail });
    if (!user) {
      user = await UserModel.create({
        email: cleanEmail,
        name: otpRecord.name,
        passwordHash: otpRecord.passwordHash,
        emailVerified: new Date(),
        role: 'user',
        isActive: true,
      });
    }

    try {
      await userPreferencesRepository.updateByUserId(user._id.toString(), {
        language: (otpRecord.language as any) || 'english',
        explanationLevel: (otpRecord.explanationLevel as any) || 'intermediate',
      });
    } catch {
      await userPreferencesRepository.getByUserId(user._id.toString());
    }

    await OtpModel.deleteOne({ _id: otpRecord._id });

    return successResponse({
      message: 'Account successfully verified and activated!',
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err: unknown) {
    return safeErrorResponse(err, 'VerifyOtpAPI', 'Failed to verify code');
  }
}
