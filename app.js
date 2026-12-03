import { X, O, bestMove, emptyBoard, emptySquares, hasWon } from './game.js'

const startButton = document.querySelector('.startGame')
const infoBox = document.querySelector('.infoBox')
const boardElement = document.querySelector('.board')
const squares = [...document.querySelectorAll('.gridSquare')]

let board = emptyBoard()
let currentPlayer = X
let playerTypes = {}
let playing = false

function selected(name) {
  return document.querySelector(`input[name="${name}"]:checked`).value
}

function showResult(message, result = '') {
  infoBox.textContent = message
  infoBox.dataset.result = result
}

startButton.addEventListener('click', () => {
  playerTypes = { [X]: selected('playerOne'), [O]: selected('playerTwo') }
  currentPlayer = selected('startPlayer')
  board = emptyBoard()
  for (const square of squares) square.textContent = ''
  showResult('')
  playing = true
  nextTurn()
})

boardElement.addEventListener('click', event => {
  const index = squares.indexOf(event.target.closest('.gridSquare'))
  if (!playing || playerTypes[currentPlayer] !== 'human') return
  if (index === -1 || board[index] !== null) return
  play(index)
})

function nextTurn() {
  if (playerTypes[currentPlayer] === 'computer') play(bestMove(board, currentPlayer))
}

function play(index) {
  board[index] = currentPlayer
  squares[index].textContent = currentPlayer

  if (hasWon(board, currentPlayer)) {
    endGame(`${currentPlayer === X ? 'Player One' : 'Player Two'} has won!`, 'win')
  } else if (emptySquares(board).length === 0) {
    endGame("It's a draw.", 'draw')
  } else {
    currentPlayer = currentPlayer === X ? O : X
    nextTurn()
  }
}

function endGame(message, result) {
  playing = false
  showResult(message, result)
  startButton.textContent = 'Re-start Game'
}
