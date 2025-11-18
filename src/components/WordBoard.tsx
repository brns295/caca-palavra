import { useState, useCallback } from "react";
import { cn } from "@/lib/utils";

interface WordBoardProps {
  board: string[][];
  wordPositions: Map<string, Array<[number, number]>>;
  foundWords: string[];
  onWordFound: (word: string) => void;
}

interface Selection {
  start: [number, number] | null;
  current: [number, number] | null;
  cells: Set<string>;
}

export const WordBoard = ({ board, wordPositions, foundWords, onWordFound }: WordBoardProps) => {
  const [selection, setSelection] = useState<Selection>({
    start: null,
    current: null,
    cells: new Set(),
  });
  const [isSelecting, setIsSelecting] = useState(false);

  const getCellKey = (row: number, col: number) => `${row}-${col}`;

  const getCellsInLine = (start: [number, number], end: [number, number]): Set<string> => {
    const cells = new Set<string>();
    const [startRow, startCol] = start;
    const [endRow, endCol] = end;

    const rowDiff = endRow - startRow;
    const colDiff = endCol - startCol;
    const steps = Math.max(Math.abs(rowDiff), Math.abs(colDiff));

    if (steps === 0) {
      cells.add(getCellKey(startRow, startCol));
      return cells;
    }

    const rowStep = rowDiff / steps;
    const colStep = colDiff / steps;

    for (let i = 0; i <= steps; i++) {
      const row = Math.round(startRow + rowStep * i);
      const col = Math.round(startCol + colStep * i);
      cells.add(getCellKey(row, col));
    }

    return cells;
  };

  const checkForWord = useCallback(() => {
    if (!selection.start || !selection.current) return;

    const selectedWord = Array.from(selection.cells)
      .sort()
      .map((key) => {
        const [row, col] = key.split("-").map(Number);
        return board[row][col];
      })
      .join("");

    for (const [word, positions] of wordPositions.entries()) {
      if (foundWords.includes(word)) continue;

      const wordPositionsSet = new Set(positions.map(([r, c]) => getCellKey(r, c)));

      if (
        selection.cells.size === wordPositionsSet.size &&
        Array.from(selection.cells).every((cell) => wordPositionsSet.has(cell))
      ) {
        onWordFound(word);
        break;
      }
    }
  }, [selection, board, wordPositions, foundWords, onWordFound]);

  const handleMouseDown = (row: number, col: number) => {
    setIsSelecting(true);
    const cells = new Set([getCellKey(row, col)]);
    setSelection({
      start: [row, col],
      current: [row, col],
      cells,
    });
  };

  const handleMouseEnter = (row: number, col: number) => {
    if (!isSelecting || !selection.start) return;

    const cells = getCellsInLine(selection.start, [row, col]);
    setSelection({
      ...selection,
      current: [row, col],
      cells,
    });
  };

  const handleMouseUp = () => {
    if (isSelecting) {
      checkForWord();
      setIsSelecting(false);
      setSelection({
        start: null,
        current: null,
        cells: new Set(),
      });
    }
  };

  const isCellInFoundWord = (row: number, col: number): boolean => {
    const cellKey = getCellKey(row, col);
    for (const word of foundWords) {
      const positions = wordPositions.get(word);
      if (positions?.some(([r, c]) => getCellKey(r, c) === cellKey)) {
        return true;
      }
    }
    return false;
  };

  return (
    <div
      className="select-none"
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      <div
        className="grid gap-1 mx-auto"
        style={{
          gridTemplateColumns: `repeat(${board[0].length}, minmax(0, 1fr))`,
          maxWidth: "600px",
        }}
      >
        {board.map((row, i) =>
          row.map((cell, j) => {
            const cellKey = getCellKey(i, j);
            const isSelected = selection.cells.has(cellKey);
            const isFound = isCellInFoundWord(i, j);

            return (
              <div
                key={cellKey}
                onMouseDown={() => handleMouseDown(i, j)}
                onMouseEnter={() => handleMouseEnter(i, j)}
                className={cn(
                  "aspect-square flex items-center justify-center font-bold text-sm md:text-base rounded cursor-pointer transition-all duration-200",
                  "border border-border",
                  isFound && "bg-success/20 text-success border-success",
                  isSelected && !isFound && "bg-primary/20 text-primary border-primary scale-105",
                  !isSelected && !isFound && "bg-card text-foreground hover:bg-muted"
                )}
              >
                {cell}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
