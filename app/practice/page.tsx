import Link from 'next/link';
import { getAllExercises } from '@/lib/data/exercises';
import { ArrowLeft, Code } from 'lucide-react';

export default function PracticePage() {
  const exercises = getAllExercises();

  const difficultyColors = {
    beginner: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    intermediate: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    advanced: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
    expert: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
  };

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

        <header className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Code className="w-10 h-10 text-green-600 dark:text-green-400" />
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
              SQL Practice
            </h1>
          </div>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Write and execute SQL queries to solve problems with sample data
          </p>
        </header>

        <div className="space-y-4">
          {exercises.map((exercise) => (
            <Link
              key={exercise.id}
              href={`/practice/${exercise.id}`}
              className="block bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-lg transition-shadow p-6"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-gray-500 dark:text-gray-400 font-mono text-sm">
                      #{exercise.order}
                    </span>
                    <span
                      className={`px-2 py-1 rounded text-xs font-semibold ${
                        difficultyColors[exercise.difficulty]
                      }`}
                    >
                      {exercise.difficulty}
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    {exercise.title}
                  </h2>
                  <p className="text-gray-600 dark:text-gray-300">
                    {exercise.description}
                  </p>
                </div>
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
            </Link>
          ))}
        </div>

        {exercises.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              No exercises available yet. Check back soon!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
