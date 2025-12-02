import { NextRequest, NextResponse } from 'next/server';
import { getQuestionById } from '@/lib/data/questions';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const question = getQuestionById(id);

  if (!question) {
    return NextResponse.json(
      { error: 'Question not found' },
      { status: 404 }
    );
  }

  return NextResponse.json(question);
}
