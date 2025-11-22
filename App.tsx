import React, { useState } from 'react';
import { Board } from './components/Board';
import { ChatTutor } from './components/ChatTutor';
import { INITIAL_BOARD_SETUP, LESSONS, TRANSLATIONS } from './constants';
import { calculateValidMoves, getPieceAt } from './gameLogic';
import { GameState, Position, Side, Piece, Lesson, Language } from './types';
import { BookOpen, RotateCcw, Swords, Globe } from 'lucide-react';

const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>('zh');
  const t = TRANSLATIONS[language];

  const [gameState, setGameState] = useState<GameState>({
    pieces: INITIAL_BOARD_SETUP,
    turn: Side.RED,
    selectedPieceId: null,
    possibleMoves: [],
    gameOver: false,
    winner: null,
    history: [],
  });

  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [mode, setMode] = useState<'play' | 'learn'>('play');

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'zh' ? 'en' : 'zh');
  };

  // Load Lesson
  const loadLesson = (lesson: Lesson) => {
    setActiveLesson(lesson);
    setMode('learn');
    setGameState({
      pieces: [...lesson.setup],
      turn: Side.RED,
      selectedPieceId: null,
      possibleMoves: [],
      gameOver: false,
      winner: null,
      history: [],
    });
  };

  // Reset Game
  const resetGame = () => {
    setActiveLesson(null);
    setMode('play');
    setGameState({
      pieces: INITIAL_BOARD_SETUP,
      turn: Side.RED,
      selectedPieceId: null,
      possibleMoves: [],
      gameOver: false,
      winner: null,
      history: [],
    });
  };

  const handlePieceClick = (id: string) => {
    if (gameState.gameOver) return;

    const piece = gameState.pieces.find(p => p.id === id);
    if (!piece) return;

    // If clicked own piece, select it
    if (piece.side === gameState.turn) {
      const moves = calculateValidMoves(piece, gameState.pieces);
      setGameState(prev => ({
        ...prev,
        selectedPieceId: id,
        possibleMoves: moves
      }));
    } else if (gameState.selectedPieceId) {
      // If clicked enemy piece and it's a valid capture
      const isAttackable = gameState.possibleMoves.some(m => m.x === piece.position.x && m.y === piece.position.y);
      if (isAttackable) {
        executeMove(piece.position);
      }
    }
  };

  const handleSquareClick = (pos: Position) => {
    if (gameState.gameOver || !gameState.selectedPieceId) return;

    const isValidMove = gameState.possibleMoves.some(m => m.x === pos.x && m.y === pos.y);
    if (isValidMove) {
      executeMove(pos);
    } else {
      // Deselect if clicking empty invalid space
      setGameState(prev => ({
        ...prev,
        selectedPieceId: null,
        possibleMoves: []
      }));
    }
  };

  const executeMove = (targetPos: Position) => {
    const movingPiece = gameState.pieces.find(p => p.id === gameState.selectedPieceId);
    if (!movingPiece) return;

    // Check for capture
    const targetPiece = getPieceAt(gameState.pieces, targetPos);
    let newPieces = gameState.pieces.filter(p => p.id !== gameState.selectedPieceId); // Remove old position
    
    if (targetPiece) {
       // Remove captured piece
       newPieces = newPieces.filter(p => p.id !== targetPiece.id);
    }

    // Add piece at new position
    const movedPiece: Piece = { ...movingPiece, position: targetPos };
    newPieces.push(movedPiece);

    // Check win condition (General captured) - Simple version
    let winner = null;
    if (targetPiece && targetPiece.type === 'GENERAL') {
      winner = movingPiece.side;
    }

    setGameState(prev => ({
      ...prev,
      pieces: newPieces,
      turn: prev.turn === Side.RED ? Side.BLACK : Side.RED,
      selectedPieceId: null,
      possibleMoves: [],
      winner: winner,
      gameOver: !!winner,
      history: [...prev.history, `${movingPiece.label} -> (${targetPos.x},${targetPos.y})`]
    }));
  };

  const getSideLabel = (side: Side | null) => {
    if (!side) return '';
    return side === Side.RED ? t.red : t.black;
  };

  return (
    <div className="min-h-screen bg-wood-100 text-gray-800 font-sans">
      {/* Header */}
      <header className="bg-wood-800 text-wood-100 py-4 shadow-md">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center font-serif font-bold border-2 border-white">帅</div>
            <h1 className="text-2xl font-serif font-bold tracking-wide">{t.title}</h1>
          </div>
          <div className="flex gap-4">
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 px-4 py-2 bg-wood-700 text-wood-100 rounded-full hover:bg-wood-600 transition text-sm border border-wood-600"
            >
              <Globe size={16} /> {language === 'zh' ? 'English' : '中文'}
            </button>
            <button 
              onClick={resetGame}
              className="flex items-center gap-2 px-4 py-2 bg-wood-300 text-wood-900 rounded-full hover:bg-wood-200 transition font-bold text-sm"
            >
              <RotateCcw size={16} /> {t.reset}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 flex flex-col lg:flex-row gap-8">
        
        {/* Left: Lessons & Info */}
        <div className="w-full lg:w-1/4 space-y-6">
          <div className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-wood-300">
            <h2 className="text-xl font-bold text-wood-800 mb-4 flex items-center gap-2">
              <BookOpen className="text-red-600" /> {t.lessons}
            </h2>
            <div className="space-y-2">
              {LESSONS.map(lesson => (
                <button
                  key={lesson.id}
                  onClick={() => loadLesson(lesson)}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-all border ${
                    activeLesson?.id === lesson.id 
                      ? 'bg-wood-200 border-wood-800 font-bold shadow-inner' 
                      : 'bg-gray-50 border-gray-200 hover:bg-wood-100'
                  }`}
                >
                  {lesson.content[language].title}
                </button>
              ))}
            </div>
          </div>

          {activeLesson ? (
            <div className="bg-blue-50 rounded-xl shadow-md p-6 border-l-4 border-blue-500">
              <h3 className="font-bold text-blue-800 mb-2">{t.tip}</h3>
              <p className="text-blue-900">{activeLesson.content[language].instruction}</p>
            </div>
          ) : (
            <div className="bg-green-50 rounded-xl shadow-md p-6 border-l-4 border-green-500">
              <h3 className="font-bold text-green-800 mb-2 flex items-center gap-2">
                <Swords size={18}/> {t.freePlayTitle}
              </h3>
              <p className="text-green-900">{t.freePlayDesc}</p>
            </div>
          )}

          {gameState.winner && (
            <div className="bg-red-100 text-red-800 p-6 rounded-xl border-4 border-red-500 text-center animate-bounce">
              <h2 className="text-3xl font-bold mb-2">{t.gameOver}</h2>
              <p className="text-xl">{getSideLabel(gameState.winner)} {t.wins}</p>
              <button onClick={resetGame} className="mt-4 bg-red-600 text-white px-6 py-2 rounded-full font-bold hover:bg-red-700">{t.playAgain}</button>
            </div>
          )}
        </div>

        {/* Center: Board */}
        <div className="w-full lg:w-2/4 flex justify-center">
          <div className="w-full max-w-[600px]">
            <Board 
              gameState={gameState} 
              onPieceClick={handlePieceClick}
              onSquareClick={handleSquareClick}
            />
            <div className="mt-4 flex justify-between text-wood-800 font-bold text-sm">
               <span>{t.currentTurn} <span className={gameState.turn === Side.RED ? "text-red-600" : "text-gray-900"}>{getSideLabel(gameState.turn)}</span></span>
               <span>{t.moveHistory} {gameState.history.length}</span>
            </div>
          </div>
        </div>

        {/* Right: AI Tutor */}
        <div className="w-full lg:w-1/4 h-[600px] lg:h-auto">
          <ChatTutor 
            currentLessonTitle={activeLesson?.content[language].title} 
            language={language}
          />
        </div>

      </main>
    </div>
  );
};

export default App;
