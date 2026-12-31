'use strict';

/*
// Select an element by class
console.log(document.querySelector('.message-text').textContent);

// change the textContent of one of the elements
document.querySelector('.message-text').textContent = '🎉 Correct Number!';

// score and number
document.querySelector('.number').textContent = 13;
document.querySelector('.score-value').textContent = 20;

// input fiels
document.querySelector('.input-number').value = 23;
console.log(document.querySelector('.input-number').value);
*/

// Define secret number
let secretNumber = generateRandomNumber();

// The initial score
let score = 20;

// The initial highscore
let highscore = 0;

// Functions
function displayMessage(message) {
  document.querySelector('.message-text').textContent = message;
}

function generateRandomNumber() {
  return Math.trunc(Math.random() * 20) + 1;
}

// Handling check button click
document.querySelector('.btn--check').addEventListener('click', () => {
  const guess = Number(document.querySelector('.input-number').value);

  // When there's no input
  if (!guess) {
    displayMessage('⛔ No number!');

    // When player wins
  } else if (guess === secretNumber) {
    displayMessage('🎉 Correct Number!');
    document.querySelector('.number').textContent = secretNumber;

    document.querySelector('body').style.backgroundColor = '#60b347';
    document.querySelector('.number-container').style.width = '30rem';

    if (score > highscore) {
      highscore = score;
      document.querySelector('.highscore-value').textContent = highscore;
    }

    // When guess is wrong
  } else if (guess !== secretNumber) {
    if (score > 1) {
      displayMessage(guess > secretNumber ? '📈 Too high!' : '📉 Too low!');
      score--;
      document.querySelector('.score-value').textContent = score;
    } else {
      displayMessage('💥 You lost the game!');
      score = 0;
      document.querySelector('.score-value').textContent = score;
    }
  }
});

// Handling again button click
document.querySelector('.btn--again').addEventListener('click', () => {
  document.querySelector('.number').textContent = '?';
  secretNumber = generateRandomNumber();

  document.querySelector('body').style.backgroundColor = '';
  document.querySelector('.number-container').style.width = '';

  displayMessage('Start guessing...');

  score = 20;
  document.querySelector('.score-value').textContent = score;

  document.querySelector('.input-number').value = 0;
});
