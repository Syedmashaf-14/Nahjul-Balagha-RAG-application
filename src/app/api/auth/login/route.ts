import { NextRequest } from 'next/server';
import { connectDB } from '@/config/database';
import { userRepository } from '@/db/repositories/user.repository';
import bcrypt from 'bcryptjs';
import { successResponse, errorResponse } from '@/lib/response';
import { checkRateLimit, safeErrorResponse } from '@/lib/security';

export async function POST(req: NextRequest) {
  try {
    const rate = await checkRateLimit(req, 'auth');
    if (!rate.allowed) {
      return errorResponse(
        `Too many login attempts. Please try again in ${rate.retryAfterSec} seconds.`,
        429
      );
    }

    await connectDB();
    const body = await req.json();
    const { email, password } = body || {};

    if (!email || typeof email !== 'string' || !email.trim()) {
      return errorResponse('Email address is required', 400);
    }

    if (!password || typeof password !== 'string') {
      return errorResponse('Password is required', 400);
    }

    const cleanEmail = email.trim().toLowerCase();

    // Generic error message for both missing user and wrong password to prevent account enumeration
    const user = await userRepository.findByEmail(cleanEmail);
    if (!user) {
      return errorResponse('Invalid email or password. Please verify your credentials.', 401);
    }

    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
    if (!isPasswordValid) {
      return errorResponse('Invalid email or password. Please verify your credentials.', 401);
    }

    try {
      await userRepository.updateLastLogin(user._id.toString());
    } catch {
      // Non-blocking log update
    }

    return successResponse({
      message: 'Login successful',
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err: unknown) {
    return safeErrorResponse(err, 'LoginAPI', 'Authentication error. Please try again later.');
  }
}
