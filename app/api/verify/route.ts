import { NextRequest, NextResponse } from 'next/server';
import { getExerciseById } from '@/lib/data/exercises';
import { executeQuery, normalizeQuery, compareResults } from '@/lib/sql-executor';
import { SubmissionResult } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { exerciseId, userQuery } = body as {
      exerciseId: string;
      userQuery: string;
    };

    if (!exerciseId || !userQuery) {
      return NextResponse.json(
        { error: 'Missing exercise ID or query' },
        { status: 400 }
      );
    }

    const exercise = getExerciseById(exerciseId);

    if (!exercise) {
      return NextResponse.json(
        { error: 'Exercise not found' },
        { status: 404 }
      );
    }

    // Execute user's query
    const userResult = await executeQuery(userQuery, exercise.sampleData);

    if (userResult.error) {
      const result: SubmissionResult = {
        isCorrect: false,
        message: `Query error: ${userResult.error}`,
        userResult,
      };
      return NextResponse.json(result);
    }

    // Execute correct query
    const correctResult = await executeQuery(
      exercise.correctAnswer,
      exercise.sampleData
    );

    // Compare results
    const isCorrect = compareResults(userResult, correctResult);

    const result: SubmissionResult = {
      isCorrect,
      message: isCorrect
        ? 'Your query is correct!'
        : 'The results don\'t match the expected output. Try again!',
      userResult,
      expectedResult: correctResult,
    };

    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to verify answer' },
      { status: 500 }
    );
  }
}
