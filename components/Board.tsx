import React from 'react';
import { BOARD_WIDTH, BOARD_HEIGHT } from '../constants';
import { GameState, Position } from '../types';
import { PieceComponent } from './Piece';

interface BoardProps {
  gameState: GameState;
  onSquareClick: (pos: Position) => void;
  onPieceClick: (id: string) => void;
}

export const Board: React.FC<BoardProps> = ({ gameState, onSquareClick, onPieceClick }) => {
  
  // Helper to calculate exact CSS position based on SVG coordinates
  // SVG is 90x100. Grid starts at (4.5, 4.5) with gap 10.
  // Formula: Percent = (StartOffset + Coord * Gap - HalfPieceSize) / TotalSize * 100
  const getPositionStyle = (x: number, y: number) => ({
    left: `${(x * 10 + 4.5 - 5) / 90 * 100}%`, // (x * 10 - 0.5) / 90
    top: `${(y * 10 + 4.5 - 5) / 100 * 100}%`, // (y * 10 - 0.5) / 100
    width: `${10 / 90 * 100}%`, // 11.11%
    height: '10%', // 10%
  });

  // Valid Move Indicators
  const validMoves = gameState.possibleMoves.map((pos, idx) => (
    <div
      key={`move-${idx}`}
      className="absolute pointer-events-none z-0 flex items-center justify-center"
      style={getPositionStyle(pos.x, pos.y)}
    >
      <div className="w-4 h-4 bg-green-500/60 rounded-full animate-pulse" />
    </div>
  ));

  // Click Targets (Invisible grid over intersections)
  const clickTargets = [];
  for (let y = 0; y < BOARD_HEIGHT; y++) {
    for (let x = 0; x < BOARD_WIDTH; x++) {
      clickTargets.push(
        <div
          key={`click-${x}-${y}`}
          className="absolute z-0 cursor-pointer hover:bg-wood-800/10 rounded-full transition-colors"
          style={getPositionStyle(x, y)}
          onClick={() => onSquareClick({ x, y })}
        />
      );
    }
  }

  return (
    <div className="relative w-full aspect-[9/10] bg-wood-200 shadow-2xl rounded-lg border-4 border-wood-800 p-[4%] select-none">
      {/* Inner Board Area - Matches SVG Coordinate System */}
      <div className="relative w-full h-full">
        
        {/* SVG Background for board lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none text-wood-800 opacity-70" viewBox="0 0 90 100">
           {/* Outer Border */}
           <rect x="0" y="0" width="90" height="100" fill="none" stroke="currentColor" strokeWidth="0.5" />
           
           {/* Horizontal Lines */}
           {Array.from({length: 10}).map((_, i) => (
             <line key={`h-${i}`} x1="4.5" y1={4.5 + i * 10} x2="85.5" y2={4.5 + i * 10} stroke="currentColor" strokeWidth="0.3" />
           ))}
           {/* Vertical Lines (split by river) */}
           {Array.from({length: 9}).map((_, i) => (
             <React.Fragment key={`v-${i}`}>
               {/* Top Half */}
               <line x1={4.5 + i * 10} y1="4.5" x2={4.5 + i * 10} y2="44.5" stroke="currentColor" strokeWidth="0.3" />
               {/* Bottom Half */}
               <line x1={4.5 + i * 10} y1="54.5" x2={4.5 + i * 10} y2="94.5" stroke="currentColor" strokeWidth="0.3" />
             </React.Fragment>
           ))}
           {/* River Sides Vertical (only outer edges) */}
            <line x1="4.5" y1="44.5" x2="4.5" y2="54.5" stroke="currentColor" strokeWidth="0.3" />
            <line x1="85.5" y1="44.5" x2="85.5" y2="54.5" stroke="currentColor" strokeWidth="0.3" />

           {/* Palaces */}
           {/* Top Palace */}
           <line x1="34.5" y1="4.5" x2="54.5" y2="24.5" stroke="currentColor" strokeWidth="0.3" />
           <line x1="54.5" y1="4.5" x2="34.5" y2="24.5" stroke="currentColor" strokeWidth="0.3" />
           {/* Bottom Palace */}
           <line x1="34.5" y1="94.5" x2="54.5" y2="74.5" stroke="currentColor" strokeWidth="0.3" />
           <line x1="54.5" y1="94.5" x2="34.5" y2="74.5" stroke="currentColor" strokeWidth="0.3" />

           {/* River Text */}
           <text x="25" y="49.5" fontSize="4" fontFamily="serif" textAnchor="middle" alignmentBaseline="middle" fill="currentColor">楚 河</text>
           <text x="65" y="49.5" fontSize="4" fontFamily="serif" textAnchor="middle" alignmentBaseline="middle" fill="currentColor">漢 界</text>
        </svg>

        {/* Interactive Layer */}
        <div className="absolute inset-0 w-full h-full">
            {clickTargets}
            {validMoves}
            {gameState.pieces.map(p => (
            <PieceComponent 
                key={p.id} 
                piece={p} 
                isSelected={gameState.selectedPieceId === p.id}
                onClick={() => onPieceClick(p.id)}
                style={getPositionStyle(p.position.x, p.position.y)}
            />
            ))}
        </div>
      </div>
    </div>
  );
};