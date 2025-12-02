export enum Difficulty {
  Beginner = '初级',
  Intermediate = '中级',
  Advanced = '高级'
}

export interface Example {
  bad: string;
  badExplanation: string;
  good: string;
  goodExplanation: string;
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  difficulty: Difficulty;
  content: string; // Markdown-like text
  keyTakeaways: string[];
  example: Example;
}

export interface ChatMessage {
  role: 'user' | 'model' | 'system';
  content: string;
  isError?: boolean;
}