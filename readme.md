# Memory Card Game

A classic memory matching game built with HTML, CSS, and JavaScript.

## Description

Flip cards to find matching pairs in this engaging memory game. Test your memory skills by matching all pairs in the fewest moves and shortest time possible.

## Features

- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Card Flip Animations**: Smooth 3D flip animations for better user experience
- **Game Statistics**: Track moves, time, and progress
- **Win Detection**: Celebratory message when all pairs are matched
- **Score Calculation**: Final score based on moves and time
- **Keyboard Support**: Press 'R' to restart the game
- **Accessibility**: Clean, semantic HTML structure

## How to Play

1. Click on any card to flip it and reveal the symbol
2. Click on another card to find its matching pair
3. If the two cards match, they will stay face up
4. If they don't match, they will flip back after a short delay
5. Try to find all matching pairs with the fewest moves and in the shortest time
6. Use the "Restart Game" button or press 'R' to start a new game

## Setup Instructions

1. Download all four files:
   - `index.html`
   - `styles.css`
   - `mediaqueries.css`
   - `script.js`

2. Place all files in the same directory

3. Open `index.html` in a web browser

No additional setup or dependencies required!

## File Structure

memory-game/
│
├── index.html # Main HTML structure
├── styles.css # Main styling
├── mediaqueries.css # Responsive design rules
├── script.js # Game logic and functionality
└── README.md # Project documentation


## Browser Compatibility

Works in all modern browsers including:
- Chrome
- Firefox
- Safari
- Edge

## Game Rules

- The game starts when you flip the first card
- Find all 8 matching pairs
- Your score is calculated based on moves and time
- Lower moves and faster time result in higher scores

## Customization

You can easily customize the game by:
- Changing card symbols in the `cardSymbols` array in `script.js`
- Modifying colors in `styles.css`
- Adjusting grid size by changing the `grid-template-columns` in CSS
- Adding more card pairs by updating the `totalPairs` constant

Enjoy playing the Memory Card Game!