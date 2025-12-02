import { Exercise } from '@/types';

// Sample exercises with data
export const exercises: Exercise[] = [
  {
    id: '1',
    title: 'Select All Employees',
    description: 'Retrieve all columns from the employees table',
    difficulty: 'beginner',
    order: 1,
    question: 'Write a query to select all employees from the employees table.',
    sampleData: {
      tables: [
        {
          name: 'employees',
          columns: [
            { name: 'id', type: 'INTEGER' },
            { name: 'name', type: 'TEXT' },
            { name: 'department', type: 'TEXT' },
            { name: 'salary', type: 'INTEGER' },
          ],
          rows: [
            { id: 1, name: 'John Doe', department: 'Engineering', salary: 75000 },
            { id: 2, name: 'Jane Smith', department: 'Marketing', salary: 65000 },
            { id: 3, name: 'Bob Johnson', department: 'Engineering', salary: 80000 },
            { id: 4, name: 'Alice Williams', department: 'HR', salary: 60000 },
          ],
        },
      ],
    },
    correctAnswer: 'SELECT * FROM employees;',
    explanation: 'The * symbol selects all columns from the specified table.',
    hints: [
      'Use the SELECT statement',
      'The * means all columns',
      'Don\'t forget the semicolon at the end',
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Filter by Department',
    description: 'Find employees in the Engineering department',
    difficulty: 'beginner',
    order: 2,
    question: 'Write a query to select all employees who work in the Engineering department.',
    sampleData: {
      tables: [
        {
          name: 'employees',
          columns: [
            { name: 'id', type: 'INTEGER' },
            { name: 'name', type: 'TEXT' },
            { name: 'department', type: 'TEXT' },
            { name: 'salary', type: 'INTEGER' },
          ],
          rows: [
            { id: 1, name: 'John Doe', department: 'Engineering', salary: 75000 },
            { id: 2, name: 'Jane Smith', department: 'Marketing', salary: 65000 },
            { id: 3, name: 'Bob Johnson', department: 'Engineering', salary: 80000 },
            { id: 4, name: 'Alice Williams', department: 'HR', salary: 60000 },
          ],
        },
      ],
    },
    correctAnswer: 'SELECT * FROM employees WHERE department = \'Engineering\';',
    explanation: 'Use the WHERE clause to filter rows based on a condition. Text values must be in quotes.',
    hints: [
      'Use the WHERE clause',
      'Text values need quotes',
      'Check the department column',
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'High Salary Filter',
    description: 'Find employees with salary greater than 70000',
    difficulty: 'beginner',
    order: 3,
    question: 'Write a query to select the name and salary of employees who earn more than $70,000.',
    sampleData: {
      tables: [
        {
          name: 'employees',
          columns: [
            { name: 'id', type: 'INTEGER' },
            { name: 'name', type: 'TEXT' },
            { name: 'department', type: 'TEXT' },
            { name: 'salary', type: 'INTEGER' },
          ],
          rows: [
            { id: 1, name: 'John Doe', department: 'Engineering', salary: 75000 },
            { id: 2, name: 'Jane Smith', department: 'Marketing', salary: 65000 },
            { id: 3, name: 'Bob Johnson', department: 'Engineering', salary: 80000 },
            { id: 4, name: 'Alice Williams', department: 'HR', salary: 60000 },
          ],
        },
      ],
    },
    correctAnswer: 'SELECT name, salary FROM employees WHERE salary > 70000;',
    explanation: 'Use comparison operators like > to filter numeric values. Select only the columns requested.',
    hints: [
      'Select only name and salary columns',
      'Use the > operator for greater than',
      'Numbers don\'t need quotes',
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '4',
    title: 'Count Employees',
    description: 'Learn to use aggregate functions',
    difficulty: 'intermediate',
    order: 4,
    question: 'Write a query to count how many employees are in the Engineering department.',
    sampleData: {
      tables: [
        {
          name: 'employees',
          columns: [
            { name: 'id', type: 'INTEGER' },
            { name: 'name', type: 'TEXT' },
            { name: 'department', type: 'TEXT' },
            { name: 'salary', type: 'INTEGER' },
          ],
          rows: [
            { id: 1, name: 'John Doe', department: 'Engineering', salary: 75000 },
            { id: 2, name: 'Jane Smith', department: 'Marketing', salary: 65000 },
            { id: 3, name: 'Bob Johnson', department: 'Engineering', salary: 80000 },
            { id: 4, name: 'Alice Williams', department: 'HR', salary: 60000 },
            { id: 5, name: 'Charlie Brown', department: 'Engineering', salary: 72000 },
          ],
        },
      ],
    },
    correctAnswer: 'SELECT COUNT(*) FROM employees WHERE department = \'Engineering\';',
    explanation: 'COUNT(*) counts all rows that match the WHERE condition.',
    hints: [
      'Use the COUNT() function',
      'Combine with WHERE to filter',
      'COUNT(*) counts all matching rows',
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export function getAllExercises(): Exercise[] {
  return exercises.sort((a, b) => a.order - b.order);
}

export function getExerciseById(id: string): Exercise | undefined {
  return exercises.find(exercise => exercise.id === id);
}

export function getExercisesByDifficulty(difficulty: Exercise['difficulty']): Exercise[] {
  return exercises
    .filter(exercise => exercise.difficulty === difficulty)
    .sort((a, b) => a.order - b.order);
}
