import { NextRequest } from 'next/server';
import { getSessionUserId } from '@/config/auth';
import { conversationRepository } from '@/db/repositories/conversation.repository';
import { ChatFeedbackSchema } from '@/types/conversation.types';
import { successResponse, errorResponse, formatZodError } from '@/lib/response';
import { isValidObjectId, safeErrorResponse } from '@/lib/security';

export async function POST(req: NextRequest) {
  try {
    const userId = await getSessionUserId();
    const body = await req.json();
    const validated = ChatFeedbackSchema.safeParse(body);

    if (!validated.success) {
      return errorResponse(formatZodError(validated.error) || 'Invalid feedback', 400);
    }

    if (!isValidObjectId(validated.data.messageId)) {
      // Ephemeral client-only message ID (offline DB fallback): acknowledge gracefully without DB error
      return successResponse({ recorded: true });
    }

    const ok = await conversationRepository.setFeedback(
      validated.data.messageId,
      userId,
      {
        rating: validated.data.rating,
        comment: validated.data.comment,
      }
    );

    return successResponse({ recorded: ok });
  } catch (err: unknown) {
    return safeErrorResponse(err, 'ChatFeedbackPOST');
  }
}
