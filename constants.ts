import { Piece, PieceType, Side, Lesson } from './types';

export const BOARD_WIDTH = 9;
export const BOARD_HEIGHT = 10;

// Helper to create initial pieces
const createPiece = (id: string, type: PieceType, side: Side, x: number, y: number, label: string): Piece => ({
  id, type, side, position: { x, y }, label
});

export const INITIAL_BOARD_SETUP: Piece[] = [
  // RED (Bottom, y=9 to y=5 mostly)
  createPiece('r-gen', PieceType.GENERAL, Side.RED, 4, 9, '帅'),
  createPiece('r-adv-1', PieceType.ADVISOR, Side.RED, 3, 9, '仕'),
  createPiece('r-adv-2', PieceType.ADVISOR, Side.RED, 5, 9, '仕'),
  createPiece('r-ele-1', PieceType.ELEPHANT, Side.RED, 2, 9, '相'),
  createPiece('r-ele-2', PieceType.ELEPHANT, Side.RED, 6, 9, '相'),
  createPiece('r-hrs-1', PieceType.HORSE, Side.RED, 1, 9, '傌'),
  createPiece('r-hrs-2', PieceType.HORSE, Side.RED, 7, 9, '傌'),
  createPiece('r-cha-1', PieceType.CHARIOT, Side.RED, 0, 9, '俥'),
  createPiece('r-cha-2', PieceType.CHARIOT, Side.RED, 8, 9, '俥'),
  createPiece('r-can-1', PieceType.CANNON, Side.RED, 1, 7, '炮'),
  createPiece('r-can-2', PieceType.CANNON, Side.RED, 7, 7, '炮'),
  createPiece('r-sol-1', PieceType.SOLDIER, Side.RED, 0, 6, '兵'),
  createPiece('r-sol-2', PieceType.SOLDIER, Side.RED, 2, 6, '兵'),
  createPiece('r-sol-3', PieceType.SOLDIER, Side.RED, 4, 6, '兵'),
  createPiece('r-sol-4', PieceType.SOLDIER, Side.RED, 6, 6, '兵'),
  createPiece('r-sol-5', PieceType.SOLDIER, Side.RED, 8, 6, '兵'),

  // BLACK (Top, y=0 to y=4 mostly)
  createPiece('b-gen', PieceType.GENERAL, Side.BLACK, 4, 0, '将'),
  createPiece('b-adv-1', PieceType.ADVISOR, Side.BLACK, 3, 0, '士'),
  createPiece('b-adv-2', PieceType.ADVISOR, Side.BLACK, 5, 0, '士'),
  createPiece('b-ele-1', PieceType.ELEPHANT, Side.BLACK, 2, 0, '象'),
  createPiece('b-ele-2', PieceType.ELEPHANT, Side.BLACK, 6, 0, '象'),
  createPiece('b-hrs-1', PieceType.HORSE, Side.BLACK, 1, 0, '馬'),
  createPiece('b-hrs-2', PieceType.HORSE, Side.BLACK, 7, 0, '馬'),
  createPiece('b-cha-1', PieceType.CHARIOT, Side.BLACK, 0, 0, '車'),
  createPiece('b-cha-2', PieceType.CHARIOT, Side.BLACK, 8, 0, '車'),
  createPiece('b-can-1', PieceType.CANNON, Side.BLACK, 1, 2, '砲'),
  createPiece('b-can-2', PieceType.CANNON, Side.BLACK, 7, 2, '砲'),
  createPiece('b-sol-1', PieceType.SOLDIER, Side.BLACK, 0, 3, '卒'),
  createPiece('b-sol-2', PieceType.SOLDIER, Side.BLACK, 2, 3, '卒'),
  createPiece('b-sol-3', PieceType.SOLDIER, Side.BLACK, 4, 3, '卒'),
  createPiece('b-sol-4', PieceType.SOLDIER, Side.BLACK, 6, 3, '卒'),
  createPiece('b-sol-5', PieceType.SOLDIER, Side.BLACK, 8, 3, '卒'),
];

export const TRANSLATIONS = {
  en: {
    title: "Xiangqi Academy",
    reset: "Reset / Free Play",
    lessons: "Lessons",
    tip: "Tip:",
    freePlayTitle: "Free Play Mode",
    freePlayDesc: "Practice with a full board. Red moves first!",
    gameOver: "Game Over!",
    wins: "Wins! 🎉",
    playAgain: "Play Again",
    currentTurn: "Current Turn:",
    moveHistory: "Move History:",
    red: "RED",
    black: "BLACK",
    chatTitle: "Master Panda's Chat",
    chatPlaceholder: "Ask about a piece...",
    chatSending: "Thinking...",
    chatWelcome: "Ni Hao! 👋 I am your Xiangqi Tutor. Ask me anything about the rules or how to play!",
    chatError: "Oops! I lost my connection to the wisdom scroll. Please check your API key.",
  },
  zh: {
    title: "象棋少儿学堂",
    reset: "重置 / 自由对弈",
    lessons: "课程列表",
    tip: "提示：",
    freePlayTitle: "自由对弈模式",
    freePlayDesc: "使用完整棋盘进行练习。红方先行！",
    gameOver: "游戏结束！",
    wins: "获胜！🎉",
    playAgain: "再来一局",
    currentTurn: "当前回合：",
    moveHistory: "步数：",
    red: "红方",
    black: "黑方",
    chatTitle: "熊猫大师",
    chatPlaceholder: "问问关于棋子的问题...",
    chatSending: "思考中...",
    chatWelcome: "你好！👋 我是你的象棋导师。关于规则或玩法，尽管问我！",
    chatError: "哎呀！我和智慧卷轴断开连接了。请检查你的 API 密钥。",
  }
};

export const LESSONS: Lesson[] = [
  {
    id: 'lesson-1',
    setup: [
      createPiece('r-gen', PieceType.GENERAL, Side.RED, 4, 8, '帅'),
      createPiece('b-gen', PieceType.GENERAL, Side.BLACK, 4, 0, '将'),
    ],
    content: {
      en: {
        title: '1. The General (帅/将)',
        description: 'Learn about the most important piece.',
        instruction: 'The General moves 1 step horizontally or vertically, but cannot leave the Palace (the 3x3 box with diagonals). Move the Red General!',
      },
      zh: {
        title: '1. 将帅 (帅/将)',
        description: '了解最重要的棋子。',
        instruction: '将帅只能在九宫格（带有斜线的3x3方格）内行走，每次只能水平或垂直移动一步。试试移动红帅！',
      }
    }
  },
  {
    id: 'lesson-2',
    setup: [
      createPiece('r-cha', PieceType.CHARIOT, Side.RED, 4, 5, '俥'),
      createPiece('b-sol', PieceType.SOLDIER, Side.BLACK, 4, 2, '卒'),
      createPiece('b-gen', PieceType.GENERAL, Side.BLACK, 4, 0, '将'),
    ],
    content: {
      en: {
        title: '2. The Chariot (俥/車)',
        description: 'The most powerful piece.',
        instruction: 'The Chariot (Rook) moves any distance horizontally or vertically. Capture the Black Soldier!',
      },
      zh: {
        title: '2. 车 (俥/車)',
        description: '威力最大的棋子。',
        instruction: '车（ju）可以水平或垂直移动任意距离。去吃掉那个黑卒！',
      }
    }
  },
  {
    id: 'lesson-3',
    setup: [
      createPiece('r-hrs', PieceType.HORSE, Side.RED, 4, 6, '傌'),
      createPiece('b-sol-block', PieceType.SOLDIER, Side.BLACK, 4, 5, '卒'), // Blocking leg example
      createPiece('b-gen', PieceType.GENERAL, Side.BLACK, 4, 0, '将'),
    ],
    content: {
      en: {
        title: '3. The Horse (傌/馬)',
        description: 'Gallop across the board.',
        instruction: 'The Horse moves "1 forward, 1 diagonal" (L-shape). But beware of "blocking legs"! Try to jump over the river.',
      },
      zh: {
        title: '3. 马 (傌/馬)',
        description: '纵横驰骋。',
        instruction: '马走“日”字（L形）。但是要注意“别马脚”！试着跳过楚河汉界。',
      }
    }
  },
  {
    id: 'lesson-4',
    setup: [
      createPiece('r-can', PieceType.CANNON, Side.RED, 4, 5, '炮'),
      createPiece('b-sol-platform', PieceType.SOLDIER, Side.BLACK, 4, 2, '卒'),
      createPiece('b-gen', PieceType.GENERAL, Side.BLACK, 4, 0, '将'),
    ],
    content: {
      en: {
        title: '4. The Cannon (炮/砲)',
        description: 'Jump to capture!',
        instruction: 'Cannons move like Chariots but need a "platform" (another piece) to jump over to capture. Use the Red Cannon to capture the Black General by jumping over the black soldier.',
      },
      zh: {
        title: '4. 炮 (炮/砲)',
        description: '隔山打牛！',
        instruction: '炮移动像车一样，但是吃子时需要一个“炮架”（另一个棋子）来跳跃。利用黑卒做炮架，控制红炮去吃掉黑将！',
      }
    }
  }
];
