const BOARD_SIZE = 15;
const DIRECTIONS = [
  [0, 1],   // horizontal right
  [1, 0],   // vertical down
  [1, 1],   // diagonal down-right
  [1, -1],  // diagonal down-left
  [0, -1],  // horizontal left
  [-1, 0],  // vertical up
  [-1, -1], // diagonal up-left
  [-1, 1],  // diagonal up-right
];

interface BoardResult {
  board: string[][];
  positions: Map<string, Array<[number, number]>>;
}

const createEmptyBoard = (): string[][] => {
  return Array(BOARD_SIZE)
    .fill(null)
    .map(() => Array(BOARD_SIZE).fill(""));
};

const canPlaceWord = (
  board: string[][],
  word: string,
  row: number,
  col: number,
  direction: number[]
): boolean => {
  const [dRow, dCol] = direction;

  for (let i = 0; i < word.length; i++) {
    const newRow = row + dRow * i;
    const newCol = col + dCol * i;

    if (
      newRow < 0 ||
      newRow >= BOARD_SIZE ||
      newCol < 0 ||
      newCol >= BOARD_SIZE
    ) {
      return false;
    }

    if (board[newRow][newCol] !== "" && board[newRow][newCol] !== word[i]) {
      return false;
    }
  }

  return true;
};

const placeWord = (
  board: string[][],
  word: string,
  row: number,
  col: number,
  direction: number[]
): Array<[number, number]> => {
  const [dRow, dCol] = direction;
  const positions: Array<[number, number]> = [];

  for (let i = 0; i < word.length; i++) {
    const newRow = row + dRow * i;
    const newCol = col + dCol * i;
    board[newRow][newCol] = word[i];
    positions.push([newRow, newCol]);
  }

  return positions;
};

const fillEmptyCells = (board: string[][]): void => {
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  for (let i = 0; i < BOARD_SIZE; i++) {
    for (let j = 0; j < BOARD_SIZE; j++) {
      if (board[i][j] === "") {
        board[i][j] = letters[Math.floor(Math.random() * letters.length)];
      }
    }
  }
};

export const generateBoard = (words: string[]): BoardResult => {
  const board = createEmptyBoard();
  const positions = new Map<string, Array<[number, number]>>();
  const sortedWords = [...words].sort((a, b) => b.length - a.length);

  for (const word of sortedWords) {
    let placed = false;
    let attempts = 0;
    const maxAttempts = 100;

    while (!placed && attempts < maxAttempts) {
      const row = Math.floor(Math.random() * BOARD_SIZE);
      const col = Math.floor(Math.random() * BOARD_SIZE);
      const direction = DIRECTIONS[Math.floor(Math.random() * DIRECTIONS.length)];

      if (canPlaceWord(board, word, row, col, direction)) {
        const wordPositions = placeWord(board, word, row, col, direction);
        positions.set(word, wordPositions);
        placed = true;
      }

      attempts++;
    }

    if (!placed) {
      console.warn(`Could not place word: ${word}`);
    }
  }

  fillEmptyCells(board);

  return { board, positions };
};
