import { NextRequest } from 'next/server';
import { getAuthenticatedUserId, getSessionUserId } from '@/config/auth';
import { userRepository } from '@/db/repositories/user.repository';
import { UpdateProfileSchema } from '@/types/user.types';
import { successResponse, errorResponse, formatZodError } from '@/lib/response';
import { safeErrorResponse } from '@/lib/security';

export async function GET() {
  try {
    const authedId = await getAuthenticatedUserId();
    if (!authedId) {
      const guestId = await getSessionUserId();
      return successResponse({
        id: guestId,
        name: 'Guest Seeker',
        email: 'guest@nahj-al-balagha.org',
        role: 'user',
        image: null,
        isGuest: true,
      });
    }

    const user = await userRepository.findById(authedId);
    if (!user) {
      return errorResponse('User account not found', 404);
    }

    return successResponse({
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
      image: user.image,
      createdAt: user.createdAt,
    });
  } catch (err: unknown) {
    return safeErrorResponse(err, 'UsersMeGET');
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const authedId = await getAuthenticatedUserId();
    if (!authedId) {
      return errorResponse('Authentication required to update profile', 401);
    }

    const body = await req.json();
    const validated = UpdateProfileSchema.safeParse(body);

    if (!validated.success) {
      return errorResponse(formatZodError(validated.error) || 'Invalid profile data', 400);
    }

    const updated = await userRepository.updateProfile(authedId, validated.data);
    if (!updated) return errorResponse('User not found', 404);
    return successResponse({
      id: updated._id.toString(),
      name: updated.name,
      email: updated.email,
      image: updated.image,
    });
  } catch (err: unknown) {
    return safeErrorResponse(err, 'UsersMePATCH');
  }
}
