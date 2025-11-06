// Game state variables
let cards = [];
let flippedCards = [];
let moves = 0;
let matchedPairs = 0;
let lockBoard = false;
let gameStarted = false;
let timer = 0;
let timerInterval = null;
const totalPairs = 8;

// Card symbols (using emojis for visual appeal)
const cardSymbols = ['🍎', '🍌', '🍒', '🍇', '🍊', '🍓', '🍑', '🥝'];

// DOM elements
const gameBoard = document.getElementById('game-board');
const movesDisplay = document.getElementById('moves');
const pairsDisplay = document.getElementById('pairs');
const timerDisplay = document.getElementById('timer');
const messageDisplay = document.getElementById('message');
const restartButton = document.getElementById('restart');

// Initialize the game
function initGame() {
    // Reset game state
    cards = [];
    flippedCards = [];
    moves = 0;
    matchedPairs = 0;
    lockBoard = false;
    gameStarted = false;
    timer = 0;
    
    // Clear any existing timer
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
    
    // Update displays
    movesDisplay.textContent = moves;
    pairsDisplay.textContent = `${matchedPairs}/${totalPairs}`;
    timerDisplay.textContent = timer;
    messageDisplay.textContent = 'Click any card to start the game!';
    messageDisplay.className = 'message';
    
    // Clear the game board
    gameBoard.innerHTML = '';
    
    // Create card pairs
    const gameCards = [...cardSymbols, ...cardSymbols];
    
    // Shuffle cards
    shuffleCards(gameCards);
    
    // Create card elements
    gameCards.forEach((symbol, index) => {
        const card = createCardElement(symbol, index);
        gameBoard.appendChild(card);
        cards.push(card);
    });
}

// Create a card element
function createCardElement(symbol, index) {
    const card = document.createElement('div');
    card.className = 'card';
    card.dataset.index = index;
    card.dataset.symbol = symbol;
    
    card.innerHTML = `
        <div class="card-inner">
            <div class="card-front">?</div>
            <div class="card-back">${symbol}</div>
        </div>
    `;
    
    card.addEventListener('click', flipCard);
    return card;
}

// Shuffle the cards using Fisher-Yates algorithm
function shuffleCards(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Start the game timer
function startTimer() {
    if (!gameStarted) {
        gameStarted = true;
        messageDisplay.textContent = 'Game started! Find all matching pairs.';
        timerInterval = setInterval(() => {
            timer++;
            timerDisplay.textContent = timer;
        }, 1000);
    }
}

// Handle card flipping
function flipCard() {
    if (lockBoard) return;
    if (this === flippedCards[0]) return;
    if (this.classList.contains('matched')) return;
    
    // Start timer on first card flip
    startTimer();
    
    this.classList.add('flipped');
    flippedCards.push(this);
    
    if (flippedCards.length === 2) {
        lockBoard = true;
        moves++;
        movesDisplay.textContent = moves;
        
        checkForMatch();
    }
}

// Check if the two flipped cards match
function checkForMatch() {
    const [card1, card2] = flippedCards;
    const isMatch = card1.dataset.symbol === card2.dataset.symbol;
    
    if (isMatch) {
        disableCards();
    } else {
        unflipCards();
    }
}

// Disable matched cards
function disableCards() {
    flippedCards.forEach(card => {
        card.classList.add('matched');
    });
    
    matchedPairs++;
    pairsDisplay.textContent = `${matchedPairs}/${totalPairs}`;
    
    if (matchedPairs === totalPairs) {
        endGame();
    } else {
        resetBoard();
    }
}

// Flip cards back if they don't match
function unflipCards() {
    setTimeout(() => {
        flippedCards.forEach(card => {
            card.classList.remove('flipped');
        });
        
        resetBoard();
    }, 1000);
}

// Reset the board after a turn
function resetBoard() {
    [lockBoard, flippedCards] = [false, []];
}

// End the game when all pairs are found
function endGame() {
    clearInterval(timerInterval);
    
    setTimeout(() => {
        const score = calculateScore();
        messageDisplay.textContent = `Congratulations! You won in ${moves} moves and ${timer} seconds! Score: ${score}`;
        messageDisplay.classList.add('win-message');
    }, 500);
}

// Calculate final score based on moves and time
function calculateScore() {
    const baseScore = 1000;
    const movePenalty = moves * 10;
    const timePenalty = timer * 5;
    const finalScore = Math.max(baseScore - movePenalty - timePenalty, 100);
    return finalScore;
}

// Event listener for restart button
restartButton.addEventListener('click', initGame);

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', initGame);

// Add keyboard support for accessibility
document.addEventListener('keydown', (event) => {
    if (event.key === 'r' || event.key === 'R') {
        initGame();
    }
});