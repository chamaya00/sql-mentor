import { NextRequest, NextResponse } from 'next/server';
import { approveAnswer } from '@/lib/data/questions';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { questionId, answerId, approvedBy } = body;

    if (!questionId || !answerId || !approvedBy) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const success = approveAnswer(questionId, answerId, approvedBy);

    if (!success) {
      return NextResponse.json(
        { error: 'Question or answer not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to approve answer' },
      { status: 500 }
    );
  }
}
