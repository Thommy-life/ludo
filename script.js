// Set up the board
const board = document.getElementById("board");
const diceResultText = document.getElementById("diceResult");
const rollButton = document.getElementById("rollButton");
const player1 = document.getElementById("player1");
const player2 = document.getElementById("player2");

// Board setup
const gridSize = 10;
let cells = [];
for (let i = 0; i < gridSize * gridSize; i++) {
  const cell = document.createElement("div");
  board.appendChild(cell);
  cells.push(cell);
}

// Player  positions 
let player1Position = 0;
let player2Position = 0;
let currentPlayer = 1; 
let gameActive = true;

const turnInfo = document.getElementById("turnInfo");

//  players on the board
function updatePlayerPosition() {
  const offset = 5; 
  player1.style.transform = `translate(${(player1Position % gridSize) * 55 + offset}px, ${Math.floor(player1Position / gridSize) * 55 + offset}px)`;
  player2.style.transform = `translate(${(player2Position % gridSize) * 55 + offset}px, ${Math.floor(player2Position / gridSize) * 55 + offset}px)`;
}

// Roll the dice and move the current player
function rollDice() {
  if (!gameActive) return;
  
  const dice = Math.floor(Math.random() * 6) + 1;
  diceResultText.textContent = `Dice Result: ${dice}`;

  // Move the current player
  if (currentPlayer === 1) {
    player1Position += dice;
    if (player1Position > 99) player1Position = 99; 
    updatePlayerPosition();
    if (player1Position === 99) {
      alert("Player 1 wins!");
      gameActive = false;
      return;
    }
    // Switch to player 2
    currentPlayer = 2;
    turnInfo.textContent = "Current Turn: Player 2";
  } else {
    player2Position += dice;
    if (player2Position > 99) player2Position = 99; 
    updatePlayerPosition();
    if (player2Position === 99) {
      alert("Player 2 wins!");
      gameActive = false;
      return;
    }
    // Switch to player 1
    currentPlayer = 1;
    turnInfo.textContent = "Current Turn: Player 1";
  }
}

// Event listener for the roll button
rollButton.addEventListener("click", rollDice);

// Initialize the board and player positions
updatePlayerPosition();
