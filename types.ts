export enum Side {
  RED = 'RED',
  BLACK = 'BLACK',
}

export enum PieceType {
  GENERAL = 'GENERAL', // Shuai/Jiang
  ADVISOR = 'ADVISOR', // Shi
  ELEPHANT = 'ELEPHANT', // Xiang/Xiang
  HORSE = 'HORSE', // Ma
  CHARIOT = 'CHARIOT', // Ju
  CANNON = 'CANNON', // Pao
  SOLDIER = 'SOLDIER', // Bing/Zu
}

export interface Position {
  x: number; // 0-8 (Files)
  y: number; // 0-9 (Ranks). 0-4 is Red territory usually (if Red plays bottom)
}

export interface Piece {
  id: string;
  type: PieceType;
  side: Side;
  position: Position;
  label: string; // Chinese character
}

export interface GameState {
  pieces: Piece[];
  turn: Side;
  selectedPieceId: string | null;
  possibleMoves: Position[];
  gameOver: boolean;
  winner: Side | null;
  history: string[];
}

export type Language = 'en' | 'zh';

interface LessonContent {
  title: string;
  description: string;
  instruction: string;
}

export interface Lesson {
  id: string;
  setup: Piece[]; // Custom board setup for the lesson
  content: {
    en: LessonContent;
    zh: LessonContent;
  }
}
