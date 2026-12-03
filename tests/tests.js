import { expect } from 'https://cdn.jsdelivr.net/npm/chai@6.3.0/index.js'
import { X, O, bestMove, emptyBoard, emptySquares, hasWon, minimax } from '../game.js'

// Boards are written row by row as 9 characters, with '.' for an empty square.
const parse = cells => [...cells].map(cell => (cell === '.' ? null : cell))

describe('emptySquares()', () => {
  it('returns the index of every empty square', () => {
    expect(emptySquares(parse('XO.......'))).to.deep.equal([2, 3, 4, 5, 6, 7, 8])
    expect(emptySquares(parse('XOOXX..O.'))).to.deep.equal([5, 6, 8])
  })

  it('returns an empty array for a full board', () => {
    expect(emptySquares(parse('XOXXOOOXX'))).to.deep.equal([])
  })
})

describe('hasWon()', () => {
  it('is false on an empty board', () => {
    expect(hasWon(emptyBoard(), X)).to.equal(false)
  })

  it('detects every row, column and diagonal', () => {
    const lines = [
      'XXX......',
      '...XXX...',
      '......XXX',
      'X..X..X..',
      '.X..X..X.',
      '..X..X..X',
      'X...X...X',
      '..X.X.X..'
    ]
    for (const line of lines) expect(hasWon(parse(line), X), line).to.equal(true)
  })

  it('only counts the given symbol', () => {
    expect(hasWon(parse('XXX.OO...'), X)).to.equal(true)
    expect(hasWon(parse('XXX.OO...'), O)).to.equal(false)
  })

  it('needs all three squares of a line', () => {
    expect(hasWon(parse('X..XX....'), X)).to.equal(false)
    expect(hasWon(parse('.XXX.....'), X)).to.equal(false)
    expect(hasWon(parse('X.....X.X'), X)).to.equal(false)
  })
})

describe('minimax()', () => {
  it('takes a win straight away', () => {
    expect(minimax(parse('X..OO...X'), O)).to.deep.equal({ index: 5, score: 9 })
    expect(minimax(parse('O...O.XOX'), O)).to.deep.equal({ index: 1, score: 9 })
    expect(minimax(parse('XX.OO....'), X)).to.deep.equal({ index: 2, score: -9 })
  })

  it('blocks the opponent', () => {
    expect(minimax(parse('XX..O....'), O)).to.deep.equal({ index: 2, score: 0 })
    expect(minimax(parse('X...O.X..'), O)).to.deep.equal({ index: 3, score: 0 })
  })

  it('returns only a score once the game is over', () => {
    expect(minimax(parse('XXXOO....'), O)).to.deep.equal({ score: -10 })
    expect(minimax(parse('XOXXOOOXX'), X)).to.deep.equal({ score: 0 })
  })
})

describe('bestMove()', () => {
  it('opens in the centre', () => {
    expect(bestMove(emptyBoard(), X)).to.equal(4)
  })

  it('answers the centre with a corner, and anything else with the centre', () => {
    expect(bestMove(parse('....X....'), O)).to.equal(0)
    expect(bestMove(parse('X........'), O)).to.equal(4)
    expect(bestMove(parse('.X.......'), O)).to.equal(4)
  })

  it('never loses, whatever the opponent plays', () => {
    const results = { win: 0, draw: 0, loss: 0 }

    const playOut = (board, toMove, computer) => {
      const opponent = toMove === X ? O : X
      if (hasWon(board, opponent)) return results[opponent === computer ? 'win' : 'loss']++
      const squares = emptySquares(board)
      if (squares.length === 0) return results.draw++

      const candidates = toMove === computer ? [bestMove(board, computer)] : squares
      for (const index of candidates) {
        board[index] = toMove
        playOut(board, opponent, computer)
        board[index] = null
      }
    }

    for (const computer of [X, O]) {
      for (const first of [X, O]) playOut(emptyBoard(), first, computer)
    }

    expect(results.loss).to.equal(0)
    expect(results.win + results.draw).to.equal(1162)
  })
})
