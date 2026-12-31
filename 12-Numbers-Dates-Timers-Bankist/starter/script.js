'use strict';

/////////////////////////////////////////////////
/////////////////////////////////////////////////
// BANKIST APP

/////////////////////////////////////////////////
// Data

// DIFFERENT DATA! Contains movement dates, currency and locale

const account1 = {
  owner: 'Jonas Schmedtmann',
  movements: [200, 455.23, -306.5, 25000, -642.21, -133.9, 79.97, 1300],
  interestRate: 1.2, // %
  pin: 1111,

  movementsDates: [
    '2019-11-18T21:31:17.178Z',
    '2019-12-23T07:42:02.383Z',
    '2020-01-28T09:15:04.904Z',
    '2020-04-01T10:17:24.185Z',
    '2026-02-20T16:33:06.386Z',
    '2026-02-21T14:43:26.374Z',
    '2026-02-22T18:49:59.371Z',
    '2026-02-23T12:01:20.894Z',
  ],
  currency: 'EUR',
  locale: 'pt-PT', // de-DE
};

const account2 = {
  owner: 'Jessica Davis',
  movements: [5000, 3400, -150, -790, -3210, -1000, 8500, -30],
  interestRate: 1.5,
  pin: 2222,

  movementsDates: [
    '2019-11-01T13:15:33.035Z',
    '2019-11-30T09:48:16.867Z',
    '2019-12-25T06:04:23.907Z',
    '2020-01-25T14:18:46.235Z',
    '2020-02-05T16:33:06.386Z',
    '2020-04-10T14:43:26.374Z',
    '2020-06-25T18:49:59.371Z',
    '2020-07-26T12:01:20.894Z',
  ],
  currency: 'USD',
  locale: 'en-US',
};

const accounts = [account1, account2];

/////////////////////////////////////////////////
// Elements
const labelWelcome = document.querySelector('.welcome');
const labelDate = document.querySelector('.date');
const labelBalance = document.querySelector('.balance__value');
const labelSumIn = document.querySelector('.summary__value--in');
const labelSumOut = document.querySelector('.summary__value--out');
const labelSumInterest = document.querySelector('.summary__value--interest');
const labelTimer = document.querySelector('.timer');

const containerApp = document.querySelector('.app');
const containerMovements = document.querySelector('.movements');

const btnLogin = document.querySelector('.login__btn');
const btnTransfer = document.querySelector('.form__btn--transfer');
const btnLoan = document.querySelector('.form__btn--loan');
const btnClose = document.querySelector('.form__btn--close');
const btnSort = document.querySelector('.btn--sort');

const inputLoginUsername = document.querySelector('.login__input--user');
const inputLoginPin = document.querySelector('.login__input--pin');
const inputTransferTo = document.querySelector('.form__input--to');
const inputTransferAmount = document.querySelector('.form__input--amount');
const inputLoanAmount = document.querySelector('.form__input--loan-amount');
const inputCloseUsername = document.querySelector('.form__input--user');
const inputClosePin = document.querySelector('.form__input--pin');

/////////////////////////////////////////////////
// Functions

const formatMovementDate = function (date, locale) {
  const calcDaysPassed = (date1, date2) =>
    Math.round(Math.abs(date2 - date1) / (1000 * 60 * 60 * 24));

  const daysPassed = calcDaysPassed(new Date(), date);

  if (daysPassed === 0) return 'Today';
  if (daysPassed === 1) return 'Yesterday';
  if (daysPassed <= 7) return `${daysPassed} days ago`;

  return new Intl.DateTimeFormat(locale).format(date);

  // const dateMovement = {
  //   day: `${date.getDate()}`.padStart(2, 0),
  //   month: `${date.getMonth() + 1}`.padStart(2, 0),
  //   year: date.getFullYear(),
  //   hour: `${date.getHours()}`.padStart(2, 0),
  //   min: `${date.getMinutes()}`.padStart(2, 0),
  // };

  // return `${dateMovement.day}/${dateMovement.month}/${dateMovement.year}`;
};

const formatCurr = function (value, locale, currency) {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency,
  }).format(value);
};

const displayMovements = function (acc, sort = false) {
  containerMovements.innerHTML = '';

  const combinedMovementsDates = acc.movements.map((mov, i) => ({
    movement: mov,
    movementDate: acc.movementsDates.at(i),
  }));

  if (sort)
    combinedMovementsDates.sort(({ movement: a }, { movement: b }) => a - b);

  combinedMovementsDates.forEach(function (obj, i) {
    const { movement, movementDate } = obj;

    const type = movement > 0 ? 'deposit' : 'withdrawal';

    // Calculate date
    const date = new Date(movementDate);
    const displayDate = formatMovementDate(date, acc.locale);

    // Format currency
    const formattedMov = formatCurr(movement, acc.locale, acc.currency);

    const html = `
      <div class="movements__row">
        <div class="movements__type movements__type--${type}">${
          i + 1
        } ${type}</div>
        <div class="movements__date">${displayDate}</div>
        <div class="movements__value">${formattedMov}</div>
      </div>
    `;

    containerMovements.insertAdjacentHTML('afterbegin', html);
  });
};

const calcDisplayBalance = function (acc) {
  acc.balance = acc.movements.reduce((acc, mov) => acc + mov, 0);
  labelBalance.textContent = formatCurr(acc.balance, acc.locale, acc.currency);
};

const calcDisplaySummary = function (acc) {
  const incomes = acc.movements
    .filter((mov) => mov > 0)
    .reduce((acc, mov) => acc + mov, 0);
  labelSumIn.textContent = formatCurr(incomes, acc.locale, acc.currency);

  const out = acc.movements
    .filter((mov) => mov < 0)
    .reduce((acc, mov) => acc + mov, 0);
  labelSumOut.textContent = formatCurr(Math.abs(out), acc.locale, acc.currency);

  const interest = acc.movements
    .filter((mov) => mov > 0)
    .map((deposit) => (deposit * acc.interestRate) / 100)
    .filter((int, i, arr) => {
      // console.log(arr);
      return int >= 1;
    })
    .reduce((acc, int) => acc + int, 0);
  labelSumInterest.textContent = formatCurr(interest, acc.locale, acc.currency);
};

const createUsernames = function (accs) {
  accs.forEach(function (acc) {
    acc.username = acc.owner
      .toLowerCase()
      .split(' ')
      .map((name) => name[0])
      .join('');
  });
};
createUsernames(accounts);

const updateUI = function (acc) {
  // Display movements
  displayMovements(acc);

  // Display balance
  calcDisplayBalance(acc);

  // Display summary
  calcDisplaySummary(acc);
};

const startLogoutTimer = function () {
  const tick = () => {
    const min = `${Math.trunc(time / 60)}`.padStart(2, 0);
    const sec = `${time % 60}`.padStart(2, 0);

    // In each call print the remaining time to UI
    labelTimer.textContent = `${min}:${sec}`;

    // When 0 seconds, stop timer and log out user
    if (time === 0) {
      clearInterval(timer);
      labelWelcome.textContent = `Log in to get started`;
      containerApp.style.opacity = 0;
    }

    // Decrease time
    time--;
  };

  // Set time to 5 mins
  let time = 60 * 2;

  // Call the timer every second
  tick();
  const timer = setInterval(tick, 1000);

  return timer;
};

///////////////////////////////////////
// Event handlers
let currentAccount, timer;

btnLogin.addEventListener('click', function (e) {
  // Prevent form from submitting
  e.preventDefault();

  currentAccount = accounts.find(
    (acc) => acc.username === inputLoginUsername.value,
  );

  if (currentAccount?.pin === +inputLoginPin.value) {
    // Display UI and message
    labelWelcome.textContent = `Welcome back, ${
      currentAccount.owner.split(' ')[0]
    }`;
    containerApp.style.opacity = 100;

    // Set current date: day/month/year
    const now = new Date();
    const options = {
      hour: 'numeric',
      minute: 'numeric',
      day: 'numeric',
      month: 'numeric',
      year: 'numeric',
      // weekday: 'long',
    };
    // const locale = navigator.language;
    const locale = currentAccount.locale;
    labelDate.textContent = new Intl.DateTimeFormat(locale, options).format(
      now,
    );
    // const currentDate = {
    //   day: `${now.getDate()}`.padStart(2, 0),
    //   month: `${now.getMonth() + 1}`.padStart(2, 0),
    //   year: now.getFullYear(),
    //   hour: `${now.getHours()}`.padStart(2, 0),
    //   min: `${now.getMinutes()}`.padStart(2, 0),
    // };
    // labelDate.textContent = `${currentDate.day}/${currentDate.month}/${currentDate.year}, ${currentDate.hour}:${currentDate.min}`;

    // Clear input fields
    inputLoginUsername.value = inputLoginPin.value = '';
    inputLoginPin.blur();

    // Start timer
    if (timer) clearInterval(timer);
    timer = startLogoutTimer();

    // Update UI
    updateUI(currentAccount);
  }
});

btnTransfer.addEventListener('click', function (e) {
  e.preventDefault();
  const amount = +inputTransferAmount.value;
  const receiverAcc = accounts.find(
    (acc) => acc.username === inputTransferTo.value,
  );
  inputTransferAmount.value = inputTransferTo.value = '';

  if (
    amount > 0 &&
    receiverAcc &&
    currentAccount.balance >= amount &&
    receiverAcc?.username !== currentAccount.username
  ) {
    // Doing the transfer
    currentAccount.movements.push(-amount);
    receiverAcc.movements.push(amount);

    // Add transfer date
    currentAccount.movementsDates.push(new Date().toISOString());
    receiverAcc.movementsDates.push(new Date().toISOString());

    // Update UI
    updateUI(currentAccount);

    // Reset timer
    clearInterval(timer);
    timer = startLogoutTimer();
  }
});

btnLoan.addEventListener('click', function (e) {
  e.preventDefault();

  const amount = Math.floor(inputLoanAmount.value);

  if (
    amount > 0 &&
    currentAccount.movements.some((mov) => mov >= amount * 0.1)
  ) {
    setTimeout(() => {
      // Add movement
      currentAccount.movements.push(amount);

      // Add loan date
      currentAccount.movementsDates.push(new Date().toISOString());

      // Update UI
      updateUI(currentAccount);

      // Reset timer
      clearInterval(timer);
      timer = startLogoutTimer();
    }, 2500);
  }
  inputLoanAmount.value = '';
});

btnClose.addEventListener('click', function (e) {
  e.preventDefault();

  if (
    inputCloseUsername.value === currentAccount.username &&
    +inputClosePin.value === currentAccount.pin
  ) {
    const index = accounts.findIndex(
      (acc) => acc.username === currentAccount.username,
    );
    // .indexOf(23)

    // Delete account
    accounts.splice(index, 1);

    // Hide UI
    containerApp.style.opacity = 0;
  }

  inputCloseUsername.value = inputClosePin.value = '';
});

let sorted = false;
btnSort.addEventListener('click', function (e) {
  e.preventDefault();
  displayMovements(currentAccount, !sorted);
  sorted = !sorted;
});

/////////////////////////////////////////////////
/////////////////////////////////////////////////
// LECTURES

/*
//////////////////////////////
// Converting and checking numbers

// All numbers are floating point numbers
console.log(23 === 23.0);

// Numbers are stored binary, so there are weird results for some operations
console.log(0.1 + 0.2);
console.log(0.1 + 0.2 === 0.3);

// Convert string to a number
console.log(Number('23'));
console.log(+'23'); //easier way

// Parsing
console.log(Number.parseInt('30px', 10)); // JS figures out that this is 30. Works only if the first letter is a number. The second argument is the base (default base 10)

console.log(Number.parseFloat('2.5rem'));
console.log(Number.parseInt('2.5rem')); // only the integer part

console.log(parseInt('23rme')); // can be called like this as well

// Check is the value is NaN
console.log(isNaN(20));
console.log(isNaN('20'));
console.log(isNaN(+'20X')); // This is NaN
console.log(23 / 0); // infinity
console.log(isNaN(23 / 0));

// Better to check that something is a number or not
console.log(Number.isFinite(20));
console.log(Number.isFinite('20'));
console.log(Number.isFinite(+'20X'));
console.log(Number.isFinite(NaN));
console.log(Number.isFinite(23 / 0));

// Checking integers
console.log(Number.isInteger(21.0));
console.log(Number.isInteger(21.2));
console.log(Number.isInteger('21'));


//////////////////////////////
// Math and rounding

// Sqrt
console.log(Math.sqrt(25));
console.log(25 ** (1 / 2));
console.log(8 ** (1 / 3));

// Max
console.log(Math.max(5, 12, 56, 2, -41, 0, 12));
console.log(Math.min(5, 12, 56, 2, -41, 0, 12));

// Constants
console.log(Math.PI * Number.parseFloat('10px') ** 2);

// Random
console.log(Math.trunc(Math.random() * 6) + 1);

const randomInt = (min, max) =>
  Math.floor(Math.random() * (max + 1 - min)) + min;

let arr = [];
for (let i = 0; i < 100; i++) {
  arr.push(randomInt(-10, 10));
}
console.log(arr);

// Rounding integers
console.log(Math.trunc(23.3)); // removes decimal parts
console.log(Math.trunc(23.9)); // removes decimal parts

console.log(Math.round(23.3)); // nearest integer
console.log(Math.round(23.9)); // nearest integer

console.log(Math.ceil(23.3)); // round up
console.log(Math.ceil(23.9)); // round up

console.log(Math.floor(23.9)); // round down
console.log(Math.floor(23.9)); // round down

// Rouding decimals
console.log((2.7).toFixed(0)); // returns a string, not a number
console.log((2.7).toFixed(3));
console.log(+(2.7345).toFixed(2)); // now it is a number with the + sign


//////////////////////////////
// The remainder operator
// Returns the remainder of the division

console.log(5 % 2);
console.log(8 % 3);

// Checking a number is even or odd
const isEven = (num) => num % 2 === 0;

console.log(isEven(4));
console.log(isEven(5));

// Checking a number is divisible by a number
const isDivisibleBy = (num, div) => num % div === 0;

console.log(isDivisibleBy(121, 11));

//
labelBalance.addEventListener('click', () => {
  [...document.querySelectorAll('.movements__row')].forEach((row, i) => {
    if (i % 2 === 0) row.style.backgroundColor = 'orangered';
    if (i % 3 === 0) row.style.backgroundColor = 'blue';
  });
});


//////////////////////////////
// Numeric separators

const diameter = 28_7_460_000_00_0; // we can put _ anywhere inside the number, it doesn't change the number, just makes it more readable
console.log(diameter);

const priceCents = 345_99;
console.log(priceCents);

const transferFee1 = 15_00;
const transferFee2 = 1_500;

// const PI = 3._1415; // This is not allowed. We can only put _ between two numbers

console.log(Number('230000'));
console.log(Number('230_000')); // This returns not a number
console.log(parseInt('230_000')); // This returns 230, not 230000


//////////////////////////////
// BigInt

// Numbers are stored in 53 bits, so the greatest number is:
console.log(2 ** 53 - 1);
console.log(Number.MAX_SAFE_INTEGER);

// BigInt
console.log(23578271784671286487126487162478n); // This is a BigInt number
console.log(BigInt(24124214));

// Operations
console.log(10000n + 10000n);
console.log(1241572187498217489n * 12847891724812749n);

const huge = 124128412849124971924n;
const num = 23;
// console.log(huge * num); // This is an error, since we cannot do operations on numbers and bigints
console.log(huge * BigInt(num));

console.log(20n > 15); // We can do logical operations
console.log(20n === 20);
console.log(20n == 20);
console.log(typeof 20n);
console.log(20n == '20');

// Divisions
console.log(11n / 3n); // cuts off the decimal part, since this is an int
console.log(11 / 3);


//////////////////////////////
// Creating Dates

// Create a data
// const now = new Date();
// console.log(now);

// console.log(new Date('Mon Feb 23 2026 20:51:02'));
// console.log(new Date('December 24, 2015'));

// console.log(new Date(account1.movementsDates[0]));

// console.log(new Date(2037, 10, 19, 15, 23, 5)); // The month is zero based in JS......
// console.log(new Date(2037, 10, 31)); // Automatically converted to Dec 1

// console.log(new Date(0));
// console.log(new Date(3 * 24 * 60 * 60 * 1000)); // This is a timestamp

// Methods
const future = new Date(2037, 10, 19, 15, 23);
console.log(future);

// Get methods
console.log(future.getFullYear());
console.log(future.getMonth());
console.log(future.getDate());
console.log(future.getDay()); // This is the day of the week
console.log(future.getHours());
console.log(future.getMinutes());
console.log(future.getSeconds());
console.log(future.toISOString());
console.log(future.getTime()); // To get the timestamp

console.log(new Date(2142253380000));

// Timestamp for now
console.log(Date.now());

// Same set methods
future.setFullYear(2040);
console.log(future);


//////////////////////////////
// Operation with dates

const future = new Date(2037, 10, 19, 15, 23);

console.log(+future); // This is a number, that is a timestamp

// Calculate the difference between dates
const calcDaysPassed = (date1, date2) =>
  Math.abs(date2 - date1) / (1000 * 60 * 60 * 24);

const days1 = calcDaysPassed(new Date(2037, 3, 4), new Date(2037, 3, 14));
console.log(days1);


//////////////////////////////
// Internationalizing Numbers

const num = 3886234.23;

const options = {
  style: 'currency',
  unit: 'celsius',
  currency: 'EUR',
  // useGrouping: false,
};

console.log('US:', new Intl.NumberFormat('en-US', options).format(num));
console.log('GER:', new Intl.NumberFormat('de-GE', options).format(num));
console.log('HU:', new Intl.NumberFormat('hu', options).format(num));
console.log(
  'Browser:',
  new Intl.NumberFormat(navigator.language, options).format(num),
);


//////////////////////////////
// Timers

// setTimeout -> runs just once
const ingredients = ['olives', 'tomato'];
const pizzaTimer = setTimeout(
  (ing1, ing2) =>
    console.log(`Here is yout pizza with ${ing1} and ${ing2}! 🍕`),
  1000,
  ...ingredients,
);
// setTimeout(callbackFunction, delayMS) -> after the delayMS time the callback function will be called
// All the arguments passed into the setTimeout function after the delayMS can be reached by the callback function
// IMPORTANT! The code execution won't stop here! The time is counted in the background. This is asynchronous JS
console.log('Waiting...');

// We can cancel the timeout during the delay is in run
if (ingredients.includes('spinach')) clearTimeout(pizzaTimer);

// setInterval -> keeps running until we stop it
setInterval(() => {
  const now = new Date();
  console.log(now);
}, 1000);
*/
