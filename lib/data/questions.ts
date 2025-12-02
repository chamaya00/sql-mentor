import { Question, Answer } from '@/types';

// In-memory data store for questions and answers
export const questions: Question[] = [
  {
    id: '1',
    title: 'What is the difference between WHERE and HAVING?',
    content: 'I\'m confused about when to use WHERE vs HAVING in my SQL queries. Can someone explain the difference with examples?',
    tags: ['filtering', 'aggregation', 'beginner'],
    authorName: 'SQLNewbie',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    updatedAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    answers: [
      {
        id: '1',
        questionId: '1',
        content: `The key difference is:

- **WHERE** filters rows before grouping/aggregation
- **HAVING** filters groups after aggregation

Example:
\`\`\`sql
-- WHERE: Filter rows before counting
SELECT department, COUNT(*)
FROM employees
WHERE salary > 50000
GROUP BY department;

-- HAVING: Filter groups after counting
SELECT department, COUNT(*) as emp_count
FROM employees
GROUP BY department
HAVING COUNT(*) > 5;
\`\`\`

Think of it as: WHERE filters individual records, HAVING filters aggregated results.`,
        isAiGenerated: true,
        isApproved: true,
        approvedBy: 'admin',
        votes: 15,
        createdAt: new Date(Date.now() - 86400000).toISOString(),
        updatedAt: new Date(Date.now() - 86400000).toISOString(),
      },
    ],
  },
  {
    id: '2',
    title: 'How do I join multiple tables?',
    content: 'I have three tables: users, orders, and products. How can I join them all together to get user information with their order details?',
    tags: ['joins', 'intermediate', 'multiple-tables'],
    authorName: 'DataExplorer',
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
    updatedAt: new Date(Date.now() - 86400000 * 5).toISOString(),
    answers: [],
  },
];

export function getAllQuestions(): Question[] {
  return questions.sort((a, b) =>
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function getQuestionById(id: string): Question | undefined {
  return questions.find(q => q.id === id);
}

export function addQuestion(question: Omit<Question, 'id' | 'createdAt' | 'updatedAt' | 'answers'>): Question {
  const newQuestion: Question = {
    ...question,
    id: String(questions.length + 1),
    answers: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  questions.push(newQuestion);
  return newQuestion;
}

export function addAnswer(questionId: string, answer: Omit<Answer, 'id' | 'createdAt' | 'updatedAt'>): Answer | null {
  const question = questions.find(q => q.id === questionId);
  if (!question) return null;

  const newAnswer: Answer = {
    ...answer,
    id: String(Date.now()),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  question.answers.push(newAnswer);
  question.updatedAt = new Date().toISOString();

  return newAnswer;
}

export function approveAnswer(questionId: string, answerId: string, approvedBy: string): boolean {
  const question = questions.find(q => q.id === questionId);
  if (!question) return false;

  const answer = question.answers.find(a => a.id === answerId);
  if (!answer) return false;

  answer.isApproved = true;
  answer.approvedBy = approvedBy;
  answer.updatedAt = new Date().toISOString();

  return true;
}
