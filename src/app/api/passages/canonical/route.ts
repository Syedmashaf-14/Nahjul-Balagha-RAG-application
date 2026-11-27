import { NextRequest } from 'next/server';
import { SEED_PASSAGES } from '@/ingestion/seed-data';
import { successResponse, errorResponse } from '@/lib/response';
import { normalizePagination } from '@/lib/security';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const type = searchParams.get('type')?.toLowerCase().trim();
  const numberParam = searchParams.get('number');
  const limitParam = searchParams.get('limit');
  const pageParam = searchParams.get('page');

  let results = [...SEED_PASSAGES];

  if (type) {
    results = results.filter((p) => p.chapter?.toLowerCase().includes(type));
  }

  if (numberParam) {
    const num = parseInt(numberParam, 10);
    if (!Number.isFinite(num) || num < 1) {
      return errorResponse('Invalid passage number', 400);
    }
    results = results.filter((p) => p.number === num);
  }

  // Only slice when explicit pagination/limit is supplied, defaulting cap if huge
  if (limitParam || pageParam) {
    const { page, limit } = normalizePagination(pageParam, limitParam || '100', 850);
    const start = (page - 1) * limit;
    results = results.slice(start, start + limit);
  }

  return successResponse(results);
}
