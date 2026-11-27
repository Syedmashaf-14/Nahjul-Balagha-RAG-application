import { NextRequest } from 'next/server';
import { getSessionUserId } from '@/config/auth';
import { learningRepository } from '@/db/repositories/learning.repository';
import { successResponse, errorResponse } from '@/lib/response';
import { isValidObjectId, safeErrorResponse } from '@/lib/security';

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    if (!isValidObjectId(id)) return errorResponse('Invalid learning path identifier', 400);
    const userId = await getSessionUserId();
    const path = await learningRepository.getLearningPathById(id, userId);

    if (!path) return errorResponse('Learning path not found', 404);
    return successResponse(path);
  } catch (err: unknown) {
    return safeErrorResponse(err, 'LearningPathByIdGET');
  }
}
