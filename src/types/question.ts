export type Difficulty = 'easy' | 'medium' | 'hard';

export interface Question {
  id: string | number;
  subject: string;
  difficulty: Difficulty;
  statement: string;
  options: string[];
  correctAnswer: number; // Índice do array options (ex: 0, 1, 2...)
  lastUsedAt?: string;   // Formato ISO (YYYY-MM-DD) ou Date
}