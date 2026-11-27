import { NextRequest } from 'next/server';
import { getSessionUserId } from '@/config/auth';
import { conversationRepository } from '@/db/repositories/conversation.repository';
import { successResponse } from '@/lib/response';
import { normalizePagination, safeErrorResponse } from '@/lib/security';

export async function GET(req: NextRequest) {
  try {
    const userId = await getSessionUserId();
    const searchParams = req.nextUrl.searchParams;
    const { page, limit } = normalizePagination(
      searchParams.get('page'),
      searchParams.get('limit'),
      50
    );
    const type = searchParams.get('type') || undefined;

    const result = await conversationRepository.listByUser(userId, { page, limit, type });
    return successResponse(result);
  } catch (err: unknown) {
    return safeErrorResponse(err, 'ConversationsGET');
  }
}
