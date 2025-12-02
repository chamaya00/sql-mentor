import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getLessonById, getAllLessons } from '@/lib/data/lessons';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import rehypeHighlight from 'rehype-highlight';
import 'highlight.js/styles/github-dark.css';

export async function generateStaticParams() {
  const lessons = getAllLessons();
  return lessons.map((lesson) => ({
    id: lesson.id,
  }));
}

export default function LessonPage({ params }: { params: { id: string } }) {
  const lesson = getLessonById(params.id);

  if (!lesson) {
    notFound();
  }

  const lessons = getAllLessons();
  const currentIndex = lessons.findIndex((l) => l.id === lesson.id);
  const previousLesson = currentIndex > 0 ? lessons[currentIndex - 1] : null;
  const nextLesson =
    currentIndex < lessons.length - 1 ? lessons[currentIndex + 1] : null;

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
          href="/lessons"
          className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:underline mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Lessons
        </Link>

        <article className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8">
          <header className="mb-6">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-gray-500 dark:text-gray-400 font-mono">
                Lesson #{lesson.order}
              </span>
              <span
                className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  difficultyColors[lesson.difficulty]
                }`}
              >
                {lesson.difficulty}
              </span>
            </div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              {lesson.title}
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              {lesson.description}
            </p>
          </header>

          <div className="prose prose-lg dark:prose-invert max-w-none">
            <ReactMarkdown rehypePlugins={[rehypeHighlight]}>
              {lesson.content}
            </ReactMarkdown>
          </div>
        </article>

        {/* Navigation */}
        <nav className="flex justify-between items-center gap-4">
          {previousLesson ? (
            <Link
              href={`/lessons/${previousLesson.id}`}
              className="flex items-center gap-2 bg-white dark:bg-gray-800 px-6 py-3 rounded-lg shadow hover:shadow-lg transition-shadow"
            >
              <ArrowLeft className="w-4 h-4" />
              <div className="text-left">
                <div className="text-xs text-gray-500 dark:text-gray-400">
                  Previous
                </div>
                <div className="font-semibold text-gray-900 dark:text-white">
                  {previousLesson.title}
                </div>
              </div>
            </Link>
          ) : (
            <div />
          )}

          {nextLesson ? (
            <Link
              href={`/lessons/${nextLesson.id}`}
              className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg shadow hover:bg-blue-700 transition-colors ml-auto"
            >
              <div className="text-right">
                <div className="text-xs opacity-90">Next</div>
                <div className="font-semibold">{nextLesson.title}</div>
              </div>
              <ArrowRight className="w-4 h-4" />
            </Link>
          ) : (
            <div />
          )}
        </nav>
      </div>
    </div>
  );
}
