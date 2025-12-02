'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, ThumbsUp, Sparkles, CheckCircle } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import rehypeHighlight from 'rehype-highlight';
import { Question } from '@/types';

export default function QuestionDetailPage() {
  const params = useParams();
  const [question, setQuestion] = useState<Question | null>(null);
  const [loading, setLoading] = useState(false);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    loadQuestion();
  }, [params.id]);

  const loadQuestion = async () => {
    try {
      const response = await fetch(`/api/questions/${params.id}`);
      const data = await response.json();
      setQuestion(data);
    } catch (error) {
      console.error('Failed to load question:', error);
    }
  };

  const generateAIAnswer = async () => {
    if (!question) return;

    setGenerating(true);
    try {
      const response = await fetch('/api/generate-answer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questionId: question.id,
          questionTitle: question.title,
          questionContent: question.content,
        }),
      });

      if (response.ok) {
        await loadQuestion();
      }
    } catch (error) {
      console.error('Failed to generate answer:', error);
    } finally {
      setGenerating(false);
    }
  };

  const approveAnswer = async (answerId: string) => {
    if (!question) return;

    setLoading(true);
    try {
      const response = await fetch('/api/approve-answer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questionId: question.id,
          answerId,
          approvedBy: 'moderator',
        }),
      });

      if (response.ok) {
        await loadQuestion();
      }
    } catch (error) {
      console.error('Failed to approve answer:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!question) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-gray-600 dark:text-gray-300">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Link
          href="/questions"
          className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:underline mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Questions
        </Link>

        {/* Question */}
        <article className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-6">
          <header className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              {question.title}
            </h1>
            <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
              <span>Asked by {question.authorName}</span>
              <span>•</span>
              <span>
                {new Date(question.createdAt).toLocaleDateString()}
              </span>
            </div>
          </header>

          <div className="prose prose-lg dark:prose-invert max-w-none mb-6">
            <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
              {question.content}
            </p>
          </div>

          <div className="flex gap-2">
            {question.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 rounded-full text-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </article>

        {/* Answers Section */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              {question.answers.length}{' '}
              {question.answers.length === 1 ? 'Answer' : 'Answers'}
            </h2>
            <button
              onClick={generateAIAnswer}
              disabled={generating}
              className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Sparkles className="w-4 h-4" />
              {generating ? 'Generating...' : 'Generate AI Answer'}
            </button>
          </div>

          <div className="space-y-6">
            {question.answers.map((answer) => (
              <div
                key={answer.id}
                className={`border-l-4 pl-6 py-4 ${
                  answer.isApproved
                    ? 'border-green-500 bg-green-50 dark:bg-green-900/10'
                    : 'border-gray-300 dark:border-gray-700'
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    {answer.isAiGenerated && (
                      <span className="flex items-center gap-1 px-2 py-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 rounded text-xs font-semibold">
                        <Sparkles className="w-3 h-3" />
                        AI Generated
                      </span>
                    )}
                    {answer.isApproved && (
                      <span className="flex items-center gap-1 px-2 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded text-xs font-semibold">
                        <CheckCircle className="w-3 h-3" />
                        Approved
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                    <button className="flex items-center gap-1 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                      <ThumbsUp className="w-4 h-4" />
                      {answer.votes}
                    </button>
                  </div>
                </div>

                <div className="prose dark:prose-invert max-w-none mb-4">
                  <ReactMarkdown rehypePlugins={[rehypeHighlight]}>
                    {answer.content}
                  </ReactMarkdown>
                </div>

                <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                  <span>
                    {new Date(answer.createdAt).toLocaleDateString()}
                    {answer.authorName && ` by ${answer.authorName}`}
                    {answer.approvedBy && ` • Approved by ${answer.approvedBy}`}
                  </span>
                  {answer.isAiGenerated && !answer.isApproved && (
                    <button
                      onClick={() => approveAnswer(answer.id)}
                      disabled={loading}
                      className="px-4 py-1 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm font-semibold"
                    >
                      Approve Answer
                    </button>
                  )}
                </div>
              </div>
            ))}

            {question.answers.length === 0 && (
              <div className="text-center py-8">
                <p className="text-gray-500 dark:text-gray-400 mb-4">
                  No answers yet. Generate an AI answer to get started!
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
