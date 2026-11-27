import { getSessionUserId } from '@/config/auth';
import { learningRepository } from '@/db/repositories/learning.repository';
import { successResponse } from '@/lib/response';
import { safeErrorResponse } from '@/lib/security';

export async function GET() {
  try {
    const userId = await getSessionUserId();
    const progress = await learningRepository.getOverallProgress(userId);
    return successResponse(progress);
  } catch (err: unknown) {
    return safeErrorResponse(err, 'LearningProgressGET');
  }
}
