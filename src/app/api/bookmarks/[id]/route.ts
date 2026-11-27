import { NextRequest } from 'next/server';
import { getSessionUserId } from '@/config/auth';
import { bookmarkRepository } from '@/db/repositories/bookmark.repository';
import { successResponse, errorResponse } from '@/lib/response';
import { isValidObjectId, safeErrorResponse } from '@/lib/security';

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    if (!isValidObjectId(id)) {
      return errorResponse('Invalid bookmark identifier', 400);
    }
    const userId = await getSessionUserId();
    const ok = await bookmarkRepository.delete(id, userId);
    return successResponse({ deleted: ok });
  } catch (err: unknown) {
    return safeErrorResponse(err, 'BookmarksDELETE');
  }
}
