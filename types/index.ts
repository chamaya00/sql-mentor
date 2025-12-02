// Core types for the SQL Mentor platform

export interface Lesson {
  id: string;
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  order: number;
  content: string; // Markdown content
  imageUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Exercise {
  id: string;
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  order: number;
  question: string;
  sampleData: SampleData;
  correctAnswer: string; // The correct SQL query
  explanation: string;
  hints?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface SampleData {
  tables: Table[];
}

export interface Table {
  name: string;
  columns: Column[];
  rows: Record<string, any>[];
}

export interface Column {
  name: string;
  type: 'TEXT' | 'INTEGER' | 'REAL' | 'BLOB';
}

export interface Question {
  id: string;
  title: string;
  content: string;
  tags: string[];
  authorName: string;
  createdAt: string;
  updatedAt: string;
  answers: Answer[];
}

export interface Answer {
  id: string;
  questionId: string;
  content: string;
  isAiGenerated: boolean;
  isApproved: boolean;
  approvedBy?: string;
  authorName?: string;
  votes: number;
  createdAt: string;
  updatedAt: string;
}

export interface QueryResult {
  columns: string[];
  rows: any[][];
  error?: string;
}

export interface SubmissionResult {
  isCorrect: boolean;
  message: string;
  userResult?: QueryResult;
  expectedResult?: QueryResult;
}
