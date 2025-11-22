import React from 'react';
import { Piece as PieceType, Side } from '../types';

interface PieceProps {
  piece: PieceType;
  isSelected: boolean;
  onClick: () => void;
  style?: React.CSSProperties;
}

export const PieceComponent: React.FC<PieceProps> = ({ piece, isSelected, onClick, style }) => {
  const isRed = piece.side === Side.RED;
  
  // Colors
  const bgColor = '#fdf6e3'; // Ivory-like
  const ringColor = isRed ? '#d63031' : '#2d3436';
  const textColor = isRed ? '#d63031' : '#2d3436';

  return (
    <div
      className="absolute transition-all duration-300 ease-out p-1 cursor-pointer z-10"
      style={style}
      onClick={(e) => {
        e.stopPropagation(); // Prevent board click
        onClick();
      }}
    >
      <div className={`
        w-full h-full rounded-full border-4 shadow-md flex items-center justify-center relative
        ${isSelected ? 'ring-4 ring-yellow-400 scale-110 z-20' : 'hover:scale-105'}
      `}
      style={{
        backgroundColor: bgColor,
        borderColor: ringColor,
        boxShadow: 'inset 0 -4px 4px rgba(0,0,0,0.1), 0 4px 4px rgba(0,0,0,0.3)'
      }}
      >
        <div 
          className="w-[80%] h-[80%] rounded-full border border-dashed border-opacity-30 flex items-center justify-center"
          style={{ borderColor: ringColor }}
        >
          <span 
            className="font-serif font-bold text-2xl sm:text-3xl md:text-4xl select-none"
            style={{ 
              color: textColor,
              textShadow: '1px 1px 0px rgba(255,255,255,0.5)'
            }}
          >
            {piece.label}
          </span>
        </div>
      </div>
    </div>
  );
};