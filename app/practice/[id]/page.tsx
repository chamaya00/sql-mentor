'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, Play, CheckCircle, XCircle, Lightbulb } from 'lucide-react';
import { Exercise, QueryResult } from '@/types';

export default function ExercisePage() {
  const params = useParams();
  const [exercise, setExercise] = useState<Exercise | null>(null);
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<QueryResult | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showHints, setShowHints] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch(`/api/exercises/${params.id}`)
      .then((res) => res.json())
      .then((data) => setExercise(data))
      .catch((err) => console.error('Failed to load exercise:', err));
  }, [params.id]);

  const runQuery = async () => {
    if (!exercise) return;

    setLoading(true);
    setResult(null);
    setIsCorrect(null);

    try {
      const response = await fetch('/api/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query,
          sampleData: exercise.sampleData,
        }),
      });

      const data = await response.json();
      setResult(data);
    } catch (error) {
      setResult({
        columns: [],
        rows: [],
        error: 'Failed to execute query',
      });
    } finally {
      setLoading(false);
    }
  };

  const checkAnswer = async () => {
    if (!exercise) return;

    setLoading(true);

    try {
      const response = await fetch('/api/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          exerciseId: exercise.id,
          userQuery: query,
        }),
      });

      const data = await response.json();
      setIsCorrect(data.isCorrect);

      if (data.isCorrect) {
        setResult({
          columns: ['Result'],
          rows: [['✓ Correct! ' + data.message]],
        });
      } else {
        setResult({
          columns: ['Result'],
          rows: [['✗ ' + data.message]],
          error: data.message,
        });
      }
    } catch (error) {
      setResult({
        columns: [],
        rows: [],
        error: 'Failed to verify answer',
      });
    } finally {
      setLoading(false);
    }
  };

  if (!exercise) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-gray-600 dark:text-gray-300">Loading...</div>
      </div>
    );
  }

  const difficultyColors = {
    beginner: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    intermediate: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    advanced: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
    expert: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <Link
          href="/practice"
          className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:underline mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Practice
        </Link>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Left: Instructions */}
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-gray-500 dark:text-gray-400 font-mono">
                  Exercise #{exercise.order}
                </span>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    difficultyColors[exercise.difficulty]
                  }`}
                >
                  {exercise.difficulty}
                </span>
              </div>

              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                {exercise.title}
              </h1>

              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                {exercise.question}
              </p>

              {exercise.hints && exercise.hints.length > 0 && (
                <div className="mb-6">
                  <button
                    onClick={() => setShowHints(!showHints)}
                    className="flex items-center gap-2 text-yellow-600 dark:text-yellow-400 hover:underline"
                  >
                    <Lightbulb className="w-4 h-4" />
                    {showHints ? 'Hide Hints' : 'Show Hints'}
                  </button>

                  {showHints && (
                    <ul className="mt-3 space-y-2 text-sm text-gray-600 dark:text-gray-300">
                      {exercise.hints.map((hint, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <span className="text-yellow-500">💡</span>
                          {hint}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}

              {isCorrect !== null && (
                <div
                  className={`p-4 rounded-lg ${
                    isCorrect
                      ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800'
                      : 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    {isCorrect ? (
                      <>
                        <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                        <span className="font-semibold text-green-900 dark:text-green-300">
                          Correct!
                        </span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-5 h-5 text-red-600 dark:text-red-400" />
                        <span className="font-semibold text-red-900 dark:text-red-300">
                          Not quite right
                        </span>
                      </>
                    )}
                  </div>
                  {isCorrect && (
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                      {exercise.explanation}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Sample Data */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Sample Data
              </h2>
              {exercise.sampleData.tables.map((table) => (
                <div key={table.name} className="mb-4">
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">
                    {table.name}
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="min-w-full text-sm border dark:border-gray-700">
                      <thead className="bg-gray-100 dark:bg-gray-700">
                        <tr>
                          {table.columns.map((col) => (
                            <th
                              key={col.name}
                              className="px-4 py-2 text-left text-gray-700 dark:text-gray-300 font-semibold border dark:border-gray-600"
                            >
                              {col.name}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {table.rows.map((row, rowIndex) => (
                          <tr
                            key={rowIndex}
                            className="border-b dark:border-gray-700"
                          >
                            {table.columns.map((col) => (
                              <td
                                key={col.name}
                                className="px-4 py-2 text-gray-600 dark:text-gray-300 border dark:border-gray-700"
                              >
                                {row[col.name]}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: SQL Editor and Results */}
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Your SQL Query
              </h2>

              <textarea
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Enter your SQL query here..."
                className="w-full h-40 p-4 font-mono text-sm bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />

              <div className="flex gap-3 mt-4">
                <button
                  onClick={runQuery}
                  disabled={loading || !query.trim()}
                  className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Play className="w-4 h-4" />
                  Run Query
                </button>
                <button
                  onClick={checkAnswer}
                  disabled={loading || !query.trim()}
                  className="flex items-center gap-2 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <CheckCircle className="w-4 h-4" />
                  Check Answer
                </button>
              </div>
            </div>

            {/* Results */}
            {result && (
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  Query Results
                </h2>

                {result.error ? (
                  <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                    <p className="text-red-800 dark:text-red-300 font-mono text-sm">
                      {result.error}
                    </p>
                  </div>
                ) : result.rows.length === 0 ? (
                  <p className="text-gray-500 dark:text-gray-400">
                    Query executed successfully. No results to display.
                  </p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="min-w-full text-sm border dark:border-gray-700">
                      <thead className="bg-gray-100 dark:bg-gray-700">
                        <tr>
                          {result.columns.map((col, index) => (
                            <th
                              key={index}
                              className="px-4 py-2 text-left text-gray-700 dark:text-gray-300 font-semibold border dark:border-gray-600"
                            >
                              {col}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {result.rows.map((row, rowIndex) => (
                          <tr
                            key={rowIndex}
                            className="border-b dark:border-gray-700"
                          >
                            {row.map((cell, cellIndex) => (
                              <td
                                key={cellIndex}
                                className="px-4 py-2 text-gray-600 dark:text-gray-300 border dark:border-gray-700"
                              >
                                {cell === null ? (
                                  <span className="text-gray-400 italic">
                                    NULL
                                  </span>
                                ) : (
                                  String(cell)
                                )}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
