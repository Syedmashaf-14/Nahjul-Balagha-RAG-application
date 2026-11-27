import { NextRequest } from 'next/server';
import { z } from 'zod';
import { getSessionUserId } from '@/config/auth';
import { learningRepository } from '@/db/repositories/learning.repository';
import { successResponse, errorResponse, formatZodError } from '@/lib/response';
import { isValidObjectId, safeErrorResponse } from '@/lib/security';

const QuizSubmitPayloadSchema = z.object({
  learningPathId: z.string().max(100).optional(),
  lessonId: z.string().max(100).optional(),
  topic: z.string().max(120).optional(),
  questions: z
    .array(
      z.object({
        questionId: z.string().max(100),
        question: z.string().max(1000).optional(),
        options: z.array(z.string().max(500)).max(6).optional(),
        correctAnswer: z.number().int().min(0).max(5),
        explanation: z.string().max(2000).optional(),
        passageRef: z
          .object({
            type: z.string().max(30),
            number: z.number().int().positive(),
          })
          .optional(),
      })
    )
    .min(1)
    .max(25),
  userAnswers: z.record(z.string(), z.number().int().min(0).max(5)).default({}),
});

export async function POST(req: NextRequest) {
  try {
    const userId = await getSessionUserId();
    const body = await req.json();
    const validated = QuizSubmitPayloadSchema.safeParse(body);

    if (!validated.success) {
      return errorResponse(formatZodError(validated.error) || 'Invalid quiz submission payload', 400);
    }

    const { learningPathId, lessonId, topic, questions, userAnswers } = validated.data;

    if (learningPathId && !isValidObjectId(learningPathId)) {
      return errorResponse('Invalid learning path identifier', 400);
    }

    let correctCount = 0;
    const gradedQuestions = questions.map((q) => {
      const userAnswer = Object.prototype.hasOwnProperty.call(userAnswers, q.questionId)
        ? userAnswers[q.questionId]
        : null;
      const isCorrect = userAnswer === q.correctAnswer;
      if (isCorrect) correctCount++;
      return {
        ...q,
        userAnswer,
      };
    });

    const total = questions.length;
    const score = Math.round((correctCount / total) * 100);

    const saved = await learningRepository.saveQuizResult({
      userId,
      learningPathId,
      lessonId,
      topic: topic || 'General Wisdom',
      questions: gradedQuestions,
      score,
      totalQuestions: total,
      correctAnswers: correctCount,
    });

    if (learningPathId && lessonId && score >= 60) {
      await learningRepository.markLessonComplete(learningPathId, lessonId, userId);
    }

    return successResponse({
      quizResultId: saved._id.toString(),
      score,
      totalQuestions: total,
      correctAnswers: correctCount,
      passed: score >= 60,
      questions: gradedQuestions,
    });
  } catch (err: unknown) {
    return safeErrorResponse(err, 'QuizSubmitPOST');
  }
}
