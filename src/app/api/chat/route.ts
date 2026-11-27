import { NextRequest } from 'next/server';
import { getSessionUserId } from '@/config/auth';
import { OPENROUTER_TEXT_MODELS } from '@/config/llm';
import { conversationRepository } from '@/db/repositories/conversation.repository';
import { ragService } from '@/rag/generation/rag-service';
import { ensureKnowledgeBaseSeeded } from '@/ingestion/seed-runner';
import { ChatRequestSchema, ChatResponsePayload } from '@/types/conversation.types';
import { successResponse, errorResponse, formatZodError } from '@/lib/response';
import { checkRateLimit, isValidObjectId, safeErrorResponse } from '@/lib/security';

// Seed knowledge base on initial boot
let isSeeded = false;

export async function POST(req: NextRequest) {
  const startTime = Date.now();
  try {
    const rate = await checkRateLimit(req, 'chat');
    if (!rate.allowed) {
      return errorResponse(
        `Too many requests. Please wait ${rate.retryAfterSec} seconds and try again.`,
        429
      );
    }

    if (!isSeeded) {
      await ensureKnowledgeBaseSeeded();
      isSeeded = true;
    }

    const userId = await getSessionUserId();
    const body = await req.json();
    const validated = ChatRequestSchema.safeParse(body);

    if (!validated.success) {
      return errorResponse(formatZodError(validated.error) || 'Invalid chat message payload', 400);
    }

    const { message, image, passageRef, overrides } = validated.data;
    let conversationId = validated.data.conversationId;
    let conversationSummary: string | null = null;

    try {
      // Only reuse conversationId if it is a valid MongoDB ObjectId belonging to this user
      if (!conversationId || !isValidObjectId(conversationId)) {
        const title =
          message.length > 50 ? `${message.substring(0, 47)}...` : message;

        const newConv = await conversationRepository.createConversation({
          userId,
          title,
          type: passageRef ? 'passage_exploration' : 'general',
          passageRef,
        });
        conversationId = newConv._id.toString();
      } else {
        const existingConv = await conversationRepository.findById(conversationId, userId);
        if (!existingConv) {
          // Do not allow writing into another user's conversationId; start a fresh one
          const newConv = await conversationRepository.createConversation({
            userId,
            title: message.length > 50 ? `${message.substring(0, 47)}...` : message,
            type: passageRef ? 'passage_exploration' : 'general',
            passageRef,
          });
          conversationId = newConv._id.toString();
        }
      }

      await conversationRepository.addMessage({
        conversationId,
        userId,
        role: 'user',
        content: message,
        imageUrl: image || null,
      });

      const recentMessages = await conversationRepository.getMessages(conversationId, userId, 6);
      conversationSummary = recentMessages
        .map((m) => {
          const cit = (m as any).citations?.[0];
          const citRef = cit ? ` [REFERENCED: ${cit.passageType?.toUpperCase()} #${cit.passageNumber}]` : '';
          return `${m.role.toUpperCase()}: ${m.content.substring(0, 300)}${citRef}`;
        })
        .join('\n');
    } catch (dbErr) {
      console.warn('MongoDB conversation persistence skipped (offline/connecting):', (dbErr as any)?.message);
      conversationId = conversationId || `conv-${Date.now()}`;
    }

    // Run Personalized RAG Pipeline (supporting multimodal vision images)
    const ragResult = await ragService.generateAnswer(
      userId,
      {
        message,
        image,
        passageRef,
        overrides,
      },
      conversationSummary
    );

    // Record assistant's grounded response in MongoDB with exact citations
    let messageId = Date.now().toString();
    try {
      if (isValidObjectId(conversationId)) {
        const savedAssistantMsg = await conversationRepository.addMessage({
          conversationId,
          userId,
          role: 'assistant',
          content: ragResult.answer,
          citations: ragResult.citations,
          metadata: {
            model: process.env.LLM_MODEL || OPENROUTER_TEXT_MODELS[0],
            personalizationApplied: true,
            documentsRetrieved: ragResult.citations.length,
            latencyMs: Date.now() - startTime,
          },
        });
        messageId = savedAssistantMsg._id.toString();
      }
    } catch (dbErr) {
      console.warn('MongoDB message persistence skipped (offline/connecting):', (dbErr as any)?.message);
    }

    const payload: ChatResponsePayload = {
      conversationId,
      messageId,
      content: ragResult.answer,
      citations: ragResult.citations,
      relatedTopics: ragResult.relatedTopics,
      suggestedFollowUps: ragResult.suggestedFollowUps,
      confidenceLevel: ragResult.confidenceLevel,
      disclaimer: ragResult.disclaimer,
    };

    return successResponse(payload);
  } catch (err: unknown) {
    return safeErrorResponse(err, 'ChatAPI', 'Error processing chat query. Please try again.');
  }
}
