import { NextRequest } from 'next/server';
import { getSessionUserId } from '@/config/auth';
import { bookmarkRepository } from '@/db/repositories/bookmark.repository';
import { CreateBookmarkSchema } from '@/types/api.types';
import { successResponse, errorResponse, formatZodError } from '@/lib/response';
import { isValidObjectId, normalizePagination, safeErrorResponse } from '@/lib/security';

export async function GET(req: NextRequest) {
  try {
    const userId = await getSessionUserId();
    const searchParams = req.nextUrl.searchParams;
    const { page, limit } = normalizePagination(
      searchParams.get('page'),
      searchParams.get('limit'),
      50
    );
    const passageType = searchParams.get('passageType') || undefined;
    const rawCollectionId = searchParams.get('collectionId');
    const collectionId = rawCollectionId && isValidObjectId(rawCollectionId) ? rawCollectionId : undefined;

    const result = await bookmarkRepository.listByUser(userId, {
      page,
      limit,
      passageType,
      collectionId,
    });

    return successResponse(result);
  } catch (err: unknown) {
    return safeErrorResponse(err, 'BookmarksGET');
  }
}

export async function POST(req: NextRequest) {
  try {
    const userId = await getSessionUserId();
    const body = await req.json();
    const validated = CreateBookmarkSchema.safeParse(body);

    if (!validated.success) {
      return errorResponse(formatZodError(validated.error) || 'Invalid bookmark data', 400);
    }

    if (validated.data.collectionId && !isValidObjectId(validated.data.collectionId)) {
      return errorResponse('Invalid collection identifier', 400);
    }

    const bookmark = await bookmarkRepository.create(userId, validated.data);
    return successResponse(bookmark, 201);
  } catch (err: unknown) {
    return safeErrorResponse(err, 'BookmarksPOST');
  }
}
