const boardEl = document.getElementById('board');
const statusEl = document.getElementById('status');
const resetBtn = document.getElementById('reset');
const vsPlayerBtn = document.getElementById('vsPlayer');
const vsAIBtn = document.getElementById('vsAI');

let board, currentPlayer, gameActive, mode, winnerCells;

const WIN_PATTERNS = [
  [0,1,2], [3,4,5], [6,7,8], // rows
  [0,3,6], [1,4,7], [2,5,8], // cols
  [0,4,8], [2,4,6]           // diagonals
];

function initializeGame(selectedMode) {
  board = Array(9).fill(null);
  currentPlayer = 'X';
  gameActive = true;
  winnerCells = [];
  mode = selectedMode;
  renderBoard();
  updateStatus(`Player X's turn`);
}

function renderBoard() {
  boardEl.innerHTML = '';
  for (let i = 0; i < 9; i++) {
    const cell = document.createElement('div');
    cell.className = 'cell' + (winnerCells.includes(i) ? ' win' : '');
    cell.textContent = board[i] ? board[i] : '';
    cell.dataset.index = i;
    cell.addEventListener('click', handleCellClick, { once: true });
    boardEl.appendChild(cell);
  }
}

function handleCellClick(e) {
  if (!gameActive) return;
  const idx = +e.target.dataset.index;
  if (board[idx]) return;
  makeMove(idx, currentPlayer);

  if (mode === 'ai' && gameActive && currentPlayer === 'O') {
    setTimeout(() => {
      aiMove();
    }, 420);
  }
}

function makeMove(idx, player) {
  board[idx] = player;
  renderBoard();

  if (checkWinner(player)) {
    updateStatus(`Player ${player} wins!`);
    highlightWinner();
    gameActive = false;
    return;
  }

  if (board.every(cell => cell)) {
    updateStatus("It's a tie!");
    gameActive = false;
    return;
  }

  currentPlayer = (player === 'X') ? 'O' : 'X';
  updateStatus(`Player ${currentPlayer}'s turn`);
}

function checkWinner(player) {
  for(const pattern of WIN_PATTERNS) {
    if (pattern.every(idx => board[idx] === player)) {
      winnerCells = pattern;
      return true;
    }
  }
  return false;
}

function highlightWinner() {
  renderBoard();
}

function updateStatus(msg) {
  statusEl.textContent = msg;
}

function aiMove() {
  // Simple AI: Pick random empty cell
  let empty = board.map((v,i) => v===null ? i : null).filter(v=>v!==null);
  if(empty.length === 0) return;
  let idx = empty[Math.floor(Math.random() * empty.length)];
  makeMove(idx, 'O');
}

resetBtn.addEventListener('click', () => {
  if (mode) initializeGame(mode);
});

vsPlayerBtn.addEventListener('click', () => {
  initializeGame('pvp');
});
vsAIBtn.addEventListener('click', () => {
  initializeGame('ai');
});

// Start with mode selection screen
renderBoard();
