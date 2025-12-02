import { NextRequest, NextResponse } from 'next/server';
import { addAnswer } from '@/lib/data/questions';
import Anthropic from '@anthropic-ai/sdk';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { questionId, questionTitle, questionContent } = body;

    if (!questionId || !questionTitle || !questionContent) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Check if API key is configured
    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      // Return a fallback answer when API key is not configured
      const fallbackAnswer = `Thank you for your question about "${questionTitle}".

This is a demonstration answer. To enable AI-powered answers, please configure your ANTHROPIC_API_KEY environment variable.

In the meantime, here are some general tips for SQL:
- Always test your queries on sample data first
- Use EXPLAIN to understand query performance
- Consider using indexes for frequently queried columns
- Break complex queries into smaller, testable parts

For specific help with your question, please consult the SQL documentation or ask in community forums.`;

      const answer = addAnswer(questionId, {
        questionId,
        content: fallbackAnswer,
        isAiGenerated: true,
        isApproved: false,
        votes: 0,
      });

      return NextResponse.json(answer);
    }

    // Initialize Anthropic client
    const anthropic = new Anthropic({
      apiKey: apiKey,
    });

    // Generate answer using Claude
    const message = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 1024,
      messages: [
        {
          role: 'user',
          content: `You are a helpful SQL expert. A user has asked the following question:

Title: ${questionTitle}

Question: ${questionContent}

Please provide a clear, helpful answer with examples where appropriate. Format your response in markdown.`,
        },
      ],
    });

    const answerContent =
      message.content[0].type === 'text' ? message.content[0].text : '';

    // Add the answer to the question
    const answer = addAnswer(questionId, {
      questionId,
      content: answerContent,
      isAiGenerated: true,
      isApproved: false,
      votes: 0,
    });

    return NextResponse.json(answer);
  } catch (error: any) {
    console.error('Error generating answer:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate answer' },
      { status: 500 }
    );
  }
}
