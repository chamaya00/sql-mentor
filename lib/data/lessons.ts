import { Lesson } from '@/types';

// In-memory data store for lessons
// In production, this would be replaced with a database like Vercel Postgres
export const lessons: Lesson[] = [
  {
    id: '1',
    title: 'What is SQL?',
    description: 'Learn the basics of SQL and why it\'s important',
    difficulty: 'beginner',
    order: 1,
    content: `# What is SQL?

SQL (Structured Query Language) is a programming language designed for managing data in relational databases.

## Why Learn SQL?

- **Universal**: Works across all major database systems
- **Powerful**: Can handle millions of records efficiently
- **In-demand**: One of the most requested skills in tech

## Key Concepts

SQL allows you to:
- **Query** data (retrieve information)
- **Insert** new records
- **Update** existing records
- **Delete** records

Think of a database as a collection of spreadsheets. Each spreadsheet is called a **table**, and SQL lets you ask questions about the data in those tables.

![Database Table Example](/images/table-example.png)

## Example

\`\`\`sql
SELECT * FROM users;
\`\`\`

This query retrieves all data from the "users" table.
`,
    imageUrl: '/images/sql-intro.png',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'SELECT Statement Basics',
    description: 'Learn how to retrieve data from tables',
    difficulty: 'beginner',
    order: 2,
    content: `# SELECT Statement

The SELECT statement is the most commonly used SQL command. It retrieves data from one or more tables.

## Basic Syntax

\`\`\`sql
SELECT column1, column2 FROM table_name;
\`\`\`

## Visual Representation

Imagine a table with student information:

| id | name | age | grade |
|----|------|-----|-------|
| 1  | Alice| 20  | A     |
| 2  | Bob  | 22  | B     |
| 3  | Carol| 21  | A     |

### Selecting Specific Columns

\`\`\`sql
SELECT name, grade FROM students;
\`\`\`

**Result:**
| name  | grade |
|-------|-------|
| Alice | A     |
| Bob   | B     |
| Carol | A     |

### Selecting All Columns

\`\`\`sql
SELECT * FROM students;
\`\`\`

The \`*\` means "all columns".

## Best Practices

- Specify column names instead of using \`*\` when you don't need all data
- Use clear, readable formatting
- Add comments for complex queries
`,
    imageUrl: '/images/select-basics.png',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'Filtering with WHERE',
    description: 'Learn to filter results using conditions',
    difficulty: 'beginner',
    order: 3,
    content: `# WHERE Clause

The WHERE clause filters records based on conditions.

## Syntax

\`\`\`sql
SELECT column1, column2
FROM table_name
WHERE condition;
\`\`\`

## Visual Example

Starting with our students table:

| id | name  | age | grade |
|----|-------|-----|-------|
| 1  | Alice | 20  | A     |
| 2  | Bob   | 22  | B     |
| 3  | Carol | 21  | A     |
| 4  | David | 23  | C     |

### Filtering by Grade

\`\`\`sql
SELECT name, age FROM students WHERE grade = 'A';
\`\`\`

**Result:**
| name  | age |
|-------|-----|
| Alice | 20  |
| Carol | 21  |

## Comparison Operators

- \`=\` Equal to
- \`<>\` or \`!=\` Not equal to
- \`>\` Greater than
- \`<\` Less than
- \`>=\` Greater than or equal to
- \`<=\` Less than or equal to

### Example: Age Filter

\`\`\`sql
SELECT name FROM students WHERE age >= 22;
\`\`\`

**Result:**
| name  |
|-------|
| Bob   |
| David |

## Combining Conditions

Use \`AND\`, \`OR\`, and \`NOT\`:

\`\`\`sql
SELECT name FROM students
WHERE age >= 21 AND grade = 'A';
\`\`\`

**Result:**
| name  |
|-------|
| Carol |
`,
    imageUrl: '/images/where-clause.png',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export function getAllLessons(): Lesson[] {
  return lessons.sort((a, b) => a.order - b.order);
}

export function getLessonById(id: string): Lesson | undefined {
  return lessons.find(lesson => lesson.id === id);
}

export function getLessonsByDifficulty(difficulty: Lesson['difficulty']): Lesson[] {
  return lessons
    .filter(lesson => lesson.difficulty === difficulty)
    .sort((a, b) => a.order - b.order);
}
