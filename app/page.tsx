import Link from 'next/link';
import { BookOpen, Code, MessageSquare } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-16">
        <header className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
            SQL Mentor
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Master SQL from beginner to expert with interactive lessons, hands-on practice, and community support
          </p>
        </header>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Lessons Card */}
          <Link href="/lessons" className="group">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 h-full transition-transform group-hover:scale-105 group-hover:shadow-xl">
              <div className="flex justify-center mb-4">
                <div className="bg-blue-100 dark:bg-blue-900 p-4 rounded-full">
                  <BookOpen className="w-12 h-12 text-blue-600 dark:text-blue-300" />
                </div>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 text-center">
                Learn
              </h2>
              <p className="text-gray-600 dark:text-gray-300 text-center mb-4">
                Visual lessons that teach SQL concepts with pictures and clear explanations
              </p>
              <ul className="text-sm text-gray-500 dark:text-gray-400 space-y-2">
                <li>• Beginner to expert content</li>
                <li>• Visual diagrams</li>
                <li>• Step-by-step tutorials</li>
              </ul>
            </div>
          </Link>

          {/* Practice Card */}
          <Link href="/practice" className="group">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 h-full transition-transform group-hover:scale-105 group-hover:shadow-xl">
              <div className="flex justify-center mb-4">
                <div className="bg-green-100 dark:bg-green-900 p-4 rounded-full">
                  <Code className="w-12 h-12 text-green-600 dark:text-green-300" />
                </div>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 text-center">
                Practice
              </h2>
              <p className="text-gray-600 dark:text-gray-300 text-center mb-4">
                Write and run SQL queries against sample data with instant feedback
              </p>
              <ul className="text-sm text-gray-500 dark:text-gray-400 space-y-2">
                <li>• Interactive exercises</li>
                <li>• Real-time execution</li>
                <li>• Verified solutions</li>
              </ul>
            </div>
          </Link>

          {/* Q&A Card */}
          <Link href="/questions" className="group">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 h-full transition-transform group-hover:scale-105 group-hover:shadow-xl">
              <div className="flex justify-center mb-4">
                <div className="bg-purple-100 dark:bg-purple-900 p-4 rounded-full">
                  <MessageSquare className="w-12 h-12 text-purple-600 dark:text-purple-300" />
                </div>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 text-center">
                Ask
              </h2>
              <p className="text-gray-600 dark:text-gray-300 text-center mb-4">
                Get your SQL questions answered by AI and approved by expert moderators
              </p>
              <ul className="text-sm text-gray-500 dark:text-gray-400 space-y-2">
                <li>• AI-powered answers</li>
                <li>• Expert moderation</li>
                <li>• Community voting</li>
              </ul>
            </div>
          </Link>
        </div>

        <div className="mt-16 text-center">
          <div className="bg-blue-50 dark:bg-gray-800 rounded-lg p-8 max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Why SQL Mentor?
            </h3>
            <div className="grid md:grid-cols-3 gap-6 text-left">
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Visual Learning</h4>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Understand complex concepts through diagrams and visual examples
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Hands-On Practice</h4>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Learn by doing with real SQL queries and immediate feedback
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Expert Support</h4>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Get quality answers powered by AI and verified by experts
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
