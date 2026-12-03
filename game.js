export const X = 'X'
export const O = 'O'

const LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
]

export function emptyBoard() {
  return Array(9).fill(null)
}

export function emptySquares(board) {
  return board.flatMap((cell, index) => (cell === null ? [index] : []))
}

export function hasWon(board, symbol) {
  return LINES.some(line => line.every(index => board[index] === symbol))
}

// O maximises the score and X minimises it. Scaling by depth makes the
// computer take the quickest win and drag out a loss for as long as it can.
export function minimax(board, player, depth = 0) {
  if (hasWon(board, X)) return { score: depth - 10 }
  if (hasWon(board, O)) return { score: 10 - depth }

  const squares = emptySquares(board)
  if (squares.length === 0) return { score: 0 }

  const opponent = player === X ? O : X
  let best = null
  for (const index of squares) {
    board[index] = player
    const { score } = minimax(board, opponent, depth + 1)
    board[index] = null
    if (best === null || (player === O ? score > best.score : score < best.score)) {
      best = { index, score }
    }
  }
  return best
}

export function bestMove(board, player) {
  // The centre, or a corner if it's taken, is always a safe first move and
  // skips the two slowest searches (~550k and ~60k positions).
  if (emptySquares(board).length > 7) return board[4] === null ? 4 : 0
  return minimax(board, player).index
}
