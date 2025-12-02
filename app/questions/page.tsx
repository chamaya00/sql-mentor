import Link from 'next/link';
import { getAllQuestions } from '@/lib/data/questions';
import { ArrowLeft, MessageSquare, Plus } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default function QuestionsPage() {
  const questions = getAllQuestions();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Link
          href="/"
          className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:underline mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Link>

        <header className="mb-8 flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <MessageSquare className="w-10 h-10 text-purple-600 dark:text-purple-400" />
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
                Q&A Forum
              </h1>
            </div>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Ask questions and get AI-powered answers approved by experts
            </p>
          </div>
          <Link
            href="/questions/new"
            className="flex items-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Ask Question
          </Link>
        </header>

        <div className="space-y-4">
          {questions.map((question) => (
            <Link
              key={question.id}
              href={`/questions/${question.id}`}
              className="block bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-lg transition-shadow p-6"
            >
              <div className="flex items-start justify-between mb-3">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white flex-1">
                  {question.title}
                </h2>
                <div className="ml-4">
                  <svg
                    className="w-6 h-6 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </div>

              <p className="text-gray-600 dark:text-gray-300 mb-3 line-clamp-2">
                {question.content}
              </p>

              <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                <span>Asked by {question.authorName}</span>
                <span>•</span>
                <span>
                  {question.answers.length}{' '}
                  {question.answers.length === 1 ? 'answer' : 'answers'}
                </span>
                <span>•</span>
                <div className="flex gap-2">
                  {question.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>

        {questions.length === 0 && (
          <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-lg shadow">
            <MessageSquare className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 dark:text-gray-400 text-lg mb-4">
              No questions yet. Be the first to ask!
            </p>
            <Link
              href="/questions/new"
              className="inline-flex items-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Ask a Question
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
