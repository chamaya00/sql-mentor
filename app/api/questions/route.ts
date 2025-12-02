import { NextRequest, NextResponse } from 'next/server';
import { addQuestion } from '@/lib/data/questions';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, content, tags, authorName } = body;

    if (!title || !content || !authorName) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const question = addQuestion({
      title,
      content,
      tags: tags || [],
      authorName,
    });

    return NextResponse.json(question, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to create question' },
      { status: 500 }
    );
  }
}
