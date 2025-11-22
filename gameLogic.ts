import { Piece, Position, PieceType, Side, GameState } from './types';
import { BOARD_WIDTH, BOARD_HEIGHT } from './constants';

const isPosEqual = (p1: Position, p2: Position) => p1.x === p2.x && p1.y === p2.y;
const isWithinBoard = (p: Position) => p.x >= 0 && p.x < BOARD_WIDTH && p.y >= 0 && p.y < BOARD_HEIGHT;

export const getPieceAt = (pieces: Piece[], pos: Position): Piece | undefined => {
  return pieces.find(p => isPosEqual(p.position, pos));
};

// Helper: Check if a move stays within the "Palace" (3x3 area)
const isInPalace = (pos: Position, side: Side): boolean => {
  const xOk = pos.x >= 3 && pos.x <= 5;
  if (!xOk) return false;
  if (side === Side.RED) return pos.y >= 7 && pos.y <= 9;
  return pos.y >= 0 && pos.y <= 2;
};

// Helper: Check if crossed the river
const hasCrossedRiver = (pos: Position, side: Side): boolean => {
  if (side === Side.RED) return pos.y <= 4;
  return pos.y >= 5;
};

export const calculateValidMoves = (
  piece: Piece,
  allPieces: Piece[]
): Position[] => {
  const moves: Position[] = [];
  const { x, y } = piece.position;
  const side = piece.side;

  const addIfValid = (tx: number, ty: number) => {
    const targetPos = { x: tx, y: ty };
    if (!isWithinBoard(targetPos)) return;

    const targetPiece = getPieceAt(allPieces, targetPos);
    // Cannot capture own piece
    if (targetPiece && targetPiece.side === side) return;

    moves.push(targetPos);
  };

  // 1. GENERAL (Orthogonal 1 step, within Palace)
  if (piece.type === PieceType.GENERAL) {
    const offsets = [[0, 1], [0, -1], [1, 0], [-1, 0]];
    offsets.forEach(([dx, dy]) => {
      const tx = x + dx;
      const ty = y + dy;
      if (isInPalace({ x: tx, y: ty }, side)) {
        addIfValid(tx, ty);
      }
    });
    // Flying General Rule (can attack other general if no pieces in between) - Advanced, skipping for simplified kids version logic to prevent confusion, or implement if needed.
  }

  // 2. ADVISOR (Diagonal 1 step, within Palace)
  if (piece.type === PieceType.ADVISOR) {
    const offsets = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
    offsets.forEach(([dx, dy]) => {
      const tx = x + dx;
      const ty = y + dy;
      if (isInPalace({ x: tx, y: ty }, side)) {
        addIfValid(tx, ty);
      }
    });
  }

  // 3. ELEPHANT (Diagonal 2 steps, cannot cross river, eye cannot be blocked)
  if (piece.type === PieceType.ELEPHANT) {
    const offsets = [[2, 2], [2, -2], [-2, 2], [-2, -2]];
    offsets.forEach(([dx, dy]) => {
      const tx = x + dx;
      const ty = y + dy;
      const eyeX = x + dx / 2;
      const eyeY = y + dy / 2;
      
      // Constraint: Cannot cross river
      if (hasCrossedRiver({x: tx, y: ty}, side)) return;

      // Constraint: Eye blocked?
      if (!getPieceAt(allPieces, { x: eyeX, y: eyeY })) {
        addIfValid(tx, ty);
      }
    });
  }

  // 4. HORSE (L-shape, blocking leg check)
  if (piece.type === PieceType.HORSE) {
    // Potential moves: 2 straight, 1 side
    const potential = [
      { tx: x + 1, ty: y - 2, bx: x, by: y - 1 }, // Up-Right
      { tx: x - 1, ty: y - 2, bx: x, by: y - 1 }, // Up-Left
      { tx: x + 1, ty: y + 2, bx: x, by: y + 1 }, // Down-Right
      { tx: x - 1, ty: y + 2, bx: x, by: y + 1 }, // Down-Left
      { tx: x + 2, ty: y - 1, bx: x + 1, by: y }, // Right-Up
      { tx: x + 2, ty: y + 1, bx: x + 1, by: y }, // Right-Down
      { tx: x - 2, ty: y - 1, bx: x - 1, by: y }, // Left-Up
      { tx: x - 2, ty: y + 1, bx: x - 1, by: y }, // Left-Down
    ];

    potential.forEach(m => {
      // Check block leg
      if (isWithinBoard({ x: m.bx, y: m.by }) && !getPieceAt(allPieces, { x: m.bx, y: m.by })) {
        addIfValid(m.tx, m.ty);
      }
    });
  }

  // 5. CHARIOT (Orthogonal any distance, cannot jump)
  if (piece.type === PieceType.CHARIOT) {
    const dirs = [[0, 1], [0, -1], [1, 0], [-1, 0]];
    dirs.forEach(([dx, dy]) => {
      let i = 1;
      while (true) {
        const tx = x + dx * i;
        const ty = y + dy * i;
        if (!isWithinBoard({ x: tx, y: ty })) break;
        
        const p = getPieceAt(allPieces, { x: tx, y: ty });
        if (!p) {
          addIfValid(tx, ty);
        } else {
          if (p.side !== side) addIfValid(tx, ty); // Capture
          break; // Stop at first piece
        }
        i++;
      }
    });
  }

  // 6. CANNON (Like Chariot, but needs screen to capture)
  if (piece.type === PieceType.CANNON) {
    const dirs = [[0, 1], [0, -1], [1, 0], [-1, 0]];
    dirs.forEach(([dx, dy]) => {
      let i = 1;
      let screenFound = false;
      while (true) {
        const tx = x + dx * i;
        const ty = y + dy * i;
        if (!isWithinBoard({ x: tx, y: ty })) break;

        const p = getPieceAt(allPieces, { x: tx, y: ty });
        if (!screenFound) {
          if (!p) {
            addIfValid(tx, ty); // Move freely
          } else {
            screenFound = true; // Found the screen
          }
        } else {
          // If screen found, we can only land on an enemy piece (capture)
          if (p) {
            if (p.side !== side) addIfValid(tx, ty);
            break; // Can't go past capture target
          }
        }
        i++;
      }
    });
  }

  // 7. SOLDIER (1 step forward. After river, also 1 step sideways)
  if (piece.type === PieceType.SOLDIER) {
    const forwardDir = side === Side.RED ? -1 : 1; // Red moves up (-y), Black moves down (+y)
    
    // Forward
    addIfValid(x, y + forwardDir);

    // Sideways (if crossed river)
    if (hasCrossedRiver({ x, y }, side)) {
      addIfValid(x + 1, y);
      addIfValid(x - 1, y);
    }
  }

  return moves;
};
