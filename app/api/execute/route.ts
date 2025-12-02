import { NextRequest, NextResponse } from 'next/server';
import { executeQuery } from '@/lib/sql-executor';
import { SampleData } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { query, sampleData } = body as {
      query: string;
      sampleData: SampleData;
    };

    if (!query || !sampleData) {
      return NextResponse.json(
        { error: 'Missing query or sample data' },
        { status: 400 }
      );
    }

    const result = await executeQuery(query, sampleData);
    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to execute query' },
      { status: 500 }
    );
  }
}
