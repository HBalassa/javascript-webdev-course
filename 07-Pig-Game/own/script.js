'use strict';

// Select DOM elements
const player0El = document.querySelector('.section--0');
const player1El = document.querySelector('.section--1');
const score0El = document.querySelector('#player-score--0');
const score1El = document.getElementById('player-score--1'); // this is faster
const current0El = document.getElementById('current-score--0');
const current1El = document.getElementById('current-score--1');
const diceEl = document.querySelector('.img-container');
const diceImgEl = document.querySelector('.img-dice');
const btnNew = document.querySelector('.btn--new-game');
const btnRoll = document.querySelector('.btn--roll-dice');
const btnHold = document.querySelector('.btn--hold');

// Variables
let scores, currentScore, activePlayer, isPlaying;

// Call the init function
init();

///////////////////////////////////
// FUNCTIONS
// Initialize function
function init() {
  // Initial variables
  scores = [0, 0];
  currentScore = 0;
  activePlayer = 0;
  isPlaying = true;

  // Initializing dom elements
  score0El.textContent = scores[0];
  score1El.textContent = scores[1];
  current0El.textContent = currentScore;
  current1El.textContent = currentScore;
  diceEl.classList.add('hidden');

  // remove classes
  player0El.classList.remove('section--winner');
  player1El.classList.remove('section--active');
  player1El.classList.remove('section--winner');

  // Set the active player in DOM
  player0El.classList.add('section--active');
}

///////////////////////////////////
// BUTTONS
// switch players function
function switchPlayer() {
  // set current score to 0
  currentScore = 0;
  document.getElementById(`current-score--${activePlayer}`).textContent =
    currentScore;

  // switch to the other player
  activePlayer = activePlayer === 0 ? 1 : 0;

  // Add active player style to the current player
  player0El.classList.toggle('section--active');
  player1El.classList.toggle('section--active');
}

// Roll the dice
btnRoll.addEventListener('click', () => {
  if (isPlaying) {
    // Generate random dice roll
    const dice = Math.trunc(Math.random() * 6) + 1;

    // Display dice
    diceEl.classList.remove('hidden');
    diceImgEl.src = `img/dice-${dice}.png`;
    diceImgEl.alt = `Dice showing ${dice}`;

    // Check for rolled 1
    if (dice !== 1) {
      currentScore += dice;

      // Select the current player
      document.getElementById(`current-score--${activePlayer}`).textContent =
        currentScore;
    } else {
      switchPlayer();
    }
  }
});

// Hold the current score
btnHold.addEventListener('click', () => {
  if (isPlaying) {
    // add current score to total score
    scores[activePlayer] += currentScore;

    currentScore = 0;
    document.getElementById(`current-score--${activePlayer}`).textContent =
      currentScore;
    document.getElementById(`player-score--${activePlayer}`).textContent =
      scores[activePlayer];

    // if score > 100: player wins
    if (scores[activePlayer] >= 100) {
      isPlaying = false;
      document
        .querySelector(`.section--${activePlayer}`)
        .classList.add('section--winner');
      document
        .querySelector(`.section--${activePlayer}`)
        .classList.remove('section--active');
      diceEl.classList.add('hidden');
    } else {
      // change active player
      switchPlayer();
    }
  }
});

// New game
btnNew.addEventListener('click', init);
