import { NextRequest, NextResponse } from 'next/server';
import { getExerciseById } from '@/lib/data/exercises';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const exercise = getExerciseById(id);

  if (!exercise) {
    return NextResponse.json(
      { error: 'Exercise not found' },
      { status: 404 }
    );
  }

  return NextResponse.json(exercise);
}
