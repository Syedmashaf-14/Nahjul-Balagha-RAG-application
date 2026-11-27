import { NextRequest } from 'next/server';
import { getSessionUserId } from '@/config/auth';
import { noteRepository } from '@/db/repositories/note.repository';
import { CreateNoteSchema } from '@/types/api.types';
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
    const rawCollectionId = searchParams.get('collectionId');
    const collectionId = rawCollectionId && isValidObjectId(rawCollectionId) ? rawCollectionId : undefined;
    const q = searchParams.get('q')?.trim();

    if (q) {
      const searchResults = await noteRepository.search(userId, q);
      return successResponse({ notes: searchResults, total: searchResults.length });
    }

    const result = await noteRepository.listByUser(userId, { page, limit, collectionId });
    return successResponse(result);
  } catch (err: unknown) {
    return safeErrorResponse(err, 'NotesGET');
  }
}

export async function POST(req: NextRequest) {
  try {
    const userId = await getSessionUserId();
    const body = await req.json();
    const validated = CreateNoteSchema.safeParse(body);

    if (!validated.success) {
      return errorResponse(formatZodError(validated.error) || 'Invalid note data', 400);
    }

    if (validated.data.collectionId && !isValidObjectId(validated.data.collectionId)) {
      return errorResponse('Invalid collection identifier', 400);
    }

    const note = await noteRepository.create(userId, validated.data);
    return successResponse(note, 201);
  } catch (err: unknown) {
    return safeErrorResponse(err, 'NotesPOST');
  }
}
