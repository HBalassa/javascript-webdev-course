'use strict';

/////////////////////////////////////////////////
/////////////////////////////////////////////////
// BANKIST APP

// Data
const account1 = {
  owner: 'Jonas Schmedtmann',
  movements: [200, 450, -400, 3000, -650, -130, 70, 1300],
  interestRate: 1.2, // %
  pin: 1111,
  type: 'premium',
};

const account2 = {
  owner: 'Jessica Davis',
  movements: [5000, 3400, -150, -790, -3210, -1000, 8500, -30],
  interestRate: 1.5,
  pin: 2222,
  type: 'standard',
};

const account3 = {
  owner: 'Steven Thomas Williams',
  movements: [200, -200, 340, -300, -20, 50, 400, -460],
  interestRate: 0.7,
  pin: 3333,
  type: 'premium',
};

const account4 = {
  owner: 'Sarah Smith',
  movements: [430, 1000, 700, 50, 90],
  interestRate: 1,
  pin: 4444,
  type: 'basic',
};

const accounts = [account1, account2, account3, account4];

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

// Generate usernames from the accounts
function createUsernames(accs) {
  accs.forEach((acc) => {
    acc.username = acc.owner
      .split(' ')
      .map((str) => str[0].toLowerCase())
      .join('');
  });
}

createUsernames(accounts);

// Display the movements
function displayMovements(movements, sort = false) {
  // Free up the container
  containerMovements.innerHTML = '';

  // Sort movements - with the slice method to create a copy of the array (so not to mutate the original array)
  const movs = sort ? movements.slice().sort((a, b) => a - b) : movements;

  // Insert the movements to the container
  movs.forEach((mov, i) => {
    const type = mov > 0 ? 'deposit' : 'withdrawal';

    const html = `
      <div class="movements__row">
        <div class="movements__type movements__type--${type}">${i + 1} ${type}</div>
        <div class="movements__date">3 days ago</div>
        <div class="movements__value">${mov} €</div>
      </div>
    `;

    containerMovements.insertAdjacentHTML('afterbegin', html);
  });
}

// Calculate the user's balance
function calcDisplayBalance(acc) {
  acc.balance = acc.movements.reduce((acc, mov) => acc + mov, 0);
  labelBalance.textContent = `${acc.balance}€`;
}

// Calculate the summaries: IN, OUT, INTEREST
function calcDisplaySummary(acc) {
  // Get the movements
  const movements = acc.movements;
  const interestRate = acc.interestRate;

  // Calculate IN
  const moneyIn = movements
    .filter((mov) => mov > 0)
    .reduce((sum, mov) => sum + mov, 0);
  labelSumIn.textContent = `${moneyIn}€`;

  // Calculate OUT
  const moneyOut = movements
    .filter((mov) => mov < 0)
    .reduce((sum, mov) => sum + Math.abs(mov), 0);
  labelSumOut.textContent = `${moneyOut}€`;

  // Calculate interest - 1.2% of the deposited money, if it's at least 1€
  const moneyInterest = movements
    .filter((mov) => mov > 0)
    .map((mov) => (mov * interestRate) / 100)
    .filter((mov) => mov >= 1)
    .reduce((sum, mov) => sum + mov);
  labelSumInterest.textContent = `${moneyInterest}€`;
}

// Update UI
function updateUI(acc) {
  // Display movements
  displayMovements(acc.movements);

  // Display balance
  calcDisplayBalance(acc);

  // Display summary
  calcDisplaySummary(acc);
}

//// Event handlers
// Login to the account
let currentAccount;
btnLogin.addEventListener('click', (event) => {
  // Prevent form from submitting
  event.preventDefault();

  currentAccount = accounts.find(
    (acc) => acc.username === inputLoginUsername.value,
  );

  if (currentAccount?.pin === Number(inputLoginPin.value)) {
    // Display UI and welcome message
    labelWelcome.textContent = `Welcome back ${currentAccount.owner.split(' ')[0]}`;
    containerApp.style.opacity = 100;

    // Clear input fields
    inputLoginUsername.value = '';
    inputLoginPin.value = '';
    inputLoginPin.blur(); // remove focus from the element
    inputLoginUsername.blur();

    // update the UI
    updateUI(currentAccount);
  }
});

// Transfer money
btnTransfer.addEventListener('click', (event) => {
  // Prevent from submitting
  event.preventDefault();

  // Get the amount
  const amount = Number(inputTransferAmount.value);

  // Get the account
  const receiverAcc = accounts.find(
    (acc) => acc.username === inputTransferTo.value,
  );

  // Clear the elements
  inputTransferAmount.value = '';
  inputTransferTo.value = '';
  inputTransferAmount.blur();
  inputTransferTo.blur();

  // Check the amount and the username
  if (
    amount > 0 &&
    receiverAcc &&
    currentAccount.balance > amount &&
    receiverAcc?.username !== currentAccount.username
  ) {
    // Add a negative movement to the current user
    currentAccount.movements.push(-amount);

    // Add a positive movement to the recipient
    receiverAcc.movements.push(amount);

    // update the UI
    updateUI(currentAccount);
  }
});

// Request loan
btnLoan.addEventListener('click', (e) => {
  // Prevent default behaviour
  e.preventDefault();

  // Get the requested amount
  const amount = Number(inputLoanAmount.value);

  // Check the amount ( it has to be positive and at least 10% of any of the deposits)
  if (
    amount > 0 &&
    currentAccount.movements.some((mov) => mov >= amount * 0.1)
  ) {
    // Add the amount to the movements
    currentAccount.movements.push(amount);

    // update the UI
    updateUI(currentAccount);
  }

  // Clear the input field
  inputLoanAmount.value = '';
  inputLoanAmount.blur();
});

// Close account
btnClose.addEventListener('click', (e) => {
  // Prevent default behaviour of the form
  e.preventDefault();

  // Check the username and pin
  if (
    currentAccount.username === inputCloseUsername.value &&
    currentAccount.pin === Number(inputClosePin.value)
  ) {
    // Calculate the index of the current account
    const index = accounts.findIndex(
      (acc) => acc.username === currentAccount.username,
    );

    // Delete the current account from the accounts array
    accounts.splice(index, 1);

    // Hide the UI
    containerApp.style.opacity = 0;
  }

  // Clear the inputs
  inputClosePin.value = '';
  inputCloseUsername.value = '';
  inputClosePin.blur();
  inputCloseUsername.blur();
});

// Sort movements
let sorted = false;
btnSort.addEventListener('click', (e) => {
  // Prevent default behaviour
  e.preventDefault();

  displayMovements(currentAccount.movements, !sorted);

  sorted = !sorted;
});

/////////////////////////////////////////////////
/////////////////////////////////////////////////
// LECTURES

// const currencies = new Map([
//   ['USD', 'United States dollar'],
//   ['EUR', 'Euro'],
//   ['GBP', 'Pound sterling'],
// ]);

// const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];

/////////////////////////////////////////////////
/*
/////////////////////////////////
// Simple array methods
let arr = ['a', 'b', 'c', 'd', 'e'];

// SLICE - returns a new array for the extracted parts
console.log(arr.slice(2));
console.log(arr.slice(2, 4)); // The end parameter is not included
console.log(arr.slice(-2)); // slices the array from the end
console.log(arr.slice(1, -1));
console.log(arr.slice()); // This creates a shallow copy of the array
console.log([...arr]); // same shallow copy

// SPLICE - changes the original array
console.log(arr.splice(2));
console.log(arr); // only the first two elements remained
console.log(arr.splice(-1)); // remove the last element

// REVERSE - reverses the original array
arr = ['a', 'b', 'c', 'd', 'e'];
const arr2 = ['j', 'i', 'h', 'g', 'f'];
console.log(arr2.reverse());
console.log(arr2);

// CONCAT - concatanate two array
const letters = arr.concat(arr2);
console.log(letters);
console.log([...arr, ...arr2]); // same result as concat

// JOIN
console.log(letters.join(' - '));


/////////////////////////////////
// The at method

const arr = [23, 11, 64];
console.log(arr[0]);
console.log(arr.at(0)); // same as indexing

console.log(arr[arr.length - 1]); // the last element
console.log(arr.slice(-1)[0]); // same but with the slice method, that returns an array, that's why we need its first and only element
console.log(arr.at(-1)); // the same, just simpler with the at method

console.log('jonas'.at(-1)); // we can use the at method in strings as well


/////////////////////////////////
// The forEach method

const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];

for (const [i, movement] of movements.entries()) {
  if (movement > 0) console.log(`Movement ${i + 1}: You deposited ${movement}`);
  else console.log(`Movement ${i + 1}: You withdrew ${Math.abs(movement)}`);
}

console.log('--- forEach ---');

// With the forEach method
movements.forEach((mov, i, arr) => {
  if (mov > 0) console.log(`Movement ${i + 1}: You deposited ${mov}`);
  else console.log(`Movement ${i + 1}: You withdrew ${Math.abs(mov)}`);
});

// For every element it calls the callback function
// The callback function recieves arguments: the current element of the array, the index of the current element and the whole array: array.forEach((element, index, array) => {})

// One key difference: we cannot get out of the forEach loop (break and continue doesnt work!)
// So the forEach method will always loop over the whole array!


/////////////////////////////////
// The forEach method for Maps and Sets

// MAP
// The forEach method also works on Maps, where the callback function has the arguments: value (the current value), key (the current key), map (the whole map)
const currencies = new Map([
  ['USD', 'United States dollar'],
  ['EUR', 'Euro'],
  ['GBP', 'Pound sterling'],
]);

currencies.forEach((value, key, map) => {
  console.log(`${key}: ${value}`);
});

// SET
// the forEach method also works on sets, but here the callback function has the arguments: value (the current element), value2 (the same as value), set (the whole set)
// There is value and value2 just to make sure, that the forEach method has 3 arguments for every data structure
const currenciesUnique = new Set(['USD', 'GBP', 'EUR', 'USD', 'EUR']);
console.log(currenciesUnique);

currenciesUnique.forEach((value, _, set) => {
  // _ as a parameter represents a value that is not used
  console.log(`${value}`);
});


/////////////////////////////////
// Map, filter, reduce methods

// MAP
// Similar to the forEach method, but the difference is that it creates a brand new array
// So it takes an array, loops over its elements, and each iteration a callback function is executed, and the result of the callback function is put into a new array
// "It maps the values the original array to a brand new array"

// FILTER
// It filters elements of the original array that staisfies a certain condition
// The filtered elements are put into a new array, thus the original array is not changed

// REDUCE
// it reduces all the elements into one single value and returns the new value, so the original array is not changed


/////////////////////////////////
// The map method

const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];

const eurToUsd = 1.1;

const movementsUsd = movements.map((mov) => mov * eurToUsd); // This is the value that will be added to the new array

console.log(movements);
console.log(movementsUsd);

// The same with the for-of loop
const movementsUsdfor = [];
for (const item of movements) movementsUsdfor.push(item * eurToUsd);
console.log(movementsUsdfor);

// the map method also gets access to the index and the whole array as well
const movementDescriptions = movements.map(
  (mov, i, arr) =>
    `Movement ${i + 1}: You ${mov > 0 ? 'deposited' : 'withdrew'} ${Math.abs(mov)}`,
);
console.log(movementDescriptions);


/////////////////////////////////
// The filter method
// The condition is in the callback funtion
// If the callback function returns true, then the element is pushed into a new array

const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];

const deposits = movements.filter((mov) => mov > 0); // if the return is true, the element is pushed into the new array
console.log(movements);
console.log(deposits);

// The sam with for-of loop
const depositsFor = [];
for (const item of movements) if (item > 0) depositsFor.push(item);
console.log(depositsFor);

// Array of withdrawals
const withdrawals = movements.filter((mov) => mov < 0);
console.log(withdrawals);

// The callback function also gets the arguments index and the whole array, just we hardly ever use them


/////////////////////////////////
// The reduce method

const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];

// The arguments of reduce: callback function, the initial value of the accumulator
// The arguments of the callback function: accumulator -> like a snowball, so the value that is taken from one iteration to the following one until the end of the array; currentValue -> the current element of the array; index -> the index of the current element
// in each iteration we return the updated accumulator
// at the end of the array, the final accumulator is returned, so just a single value
const balance = movements.reduce((acc, cur, i) => {
  console.log(`Iteration ${i}: ${acc} + ${cur}`);
  return acc + cur;
}, 0);
console.log(balance);

// The same with for-of
let balance2 = 0;
for (const item of movements) balance2 += item;
console.log(balance2);

// The maximum value of an array
const maxMovement = movements.reduce(
  (max, mov) => (mov > max ? mov : max),
  movements[0],
);
console.log(maxMovement);


/////////////////////////////////
// Chaining methods

const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];
const eurToUSD = 1.1;

const totalDepositsUSD = movements
  .filter((mov) => mov > 0)
  .map((mov) => mov * eurToUSD)
  .reduce((acc, mov) => acc + mov, 0);
console.log(totalDepositsUSD);


/////////////////////////////////
// The find method
// We use the find method to retrieve one element from an array based on a condition

const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];

// Returns the first element in which the callback function returns true
const firstWidthdrawal = movements.find((mov) => mov < 0); // so the first element that is less then 0 is going to be returned here

console.log(movements);
console.log(firstWidthdrawal);

// Find only returns one element, that satisfies a condition (so the first element when the callback function returns true)

console.log(accounts);
const account = accounts.find((acc) => acc.owner === 'Jessica Davis');
console.log(account);

// Same with the for-of loop
let accountFor;
for (const item of accounts) {
  if (item.owner === 'Jessica Davis') {
    accountFor = item;
    break;
  }
}
console.log(accountFor);


/////////////////////////////////
// The findIndex method
// returns the first index of the founded element (first occurence)


/////////////////////////////////
// The findLast and findLastIndex method
// searches the element and index from the end of the array (so tha last occurence is picked)

const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];

const lastWithdrawal = movements.findLast((mov) => mov < 0); // The method searches from the end of the array
console.log(lastWithdrawal);

// 'Your latest large (greater than 2000€) movement was X movements ago'
const lastLargeMovementIndex = movements.findLastIndex(
  (mov) => Math.abs(mov) > 2000,
);
console.log(
  `Your latest large (greater than 2000€) movement was ${movements.length - lastLargeMovementIndex} movements ago, and it was ${movements[lastLargeMovementIndex]}€`,
);


/////////////////////////////////
// some and every methods

const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];

console.log(movements.includes(-130)); // returns true if any value is equal to the value in the argument

// SOME
// returns true if any of the elements satisfy a condition
const anyDeposits = movements.some((mov) => mov > 0); // returns true if the callback function returns true for any of the elements
console.log(anyDeposits);

// EVERY
// returns true if all of the elements satisfy the condition
console.log(movements.every((mov) => mov > 0));
console.log(account4.movements.every((mov) => mov > 0));

// Separate callback
const deposit = (mov) => mov > 0;
console.log(movements.every(deposit)); // we can pass an already defined function as a callback function


/////////////////////////////////
// flat and flatMap methods

// FLAT: creates a 1D array
const arr = [[1, 2, 3], [4, 5, 6], 7, 8];
console.log(arr.flat());

const arrDeep = [[[1, 2], 3], [4, [5, 6]], 7, 8];
console.log(arrDeep.flat()); // the depth is 1 by default
console.log(arrDeep.flat(2)); // now we set the depth to 2

const accountMovements = accounts.map((acc) => acc.movements);
const allMovements = accountMovements.flat();
console.log(allMovements);
const overallBalance = allMovements.reduce((sum, mov) => sum + mov, 0);
console.log(overallBalance);

// with chaining
const overallBalance2 = accounts
  .map((acc) => acc.movements)
  .flat()
  .reduce((sum, mov) => sum + mov);
console.log(overallBalance2);

// FLATMAP: combines a flat and a map method (better for performance)
// Flatmap only goes 1 level deep and cannot be changed
const overallBalance3 = accounts
  .flatMap((acc) => acc.movements)
  .reduce((sum, mov) => sum + mov);
console.log(overallBalance3);


/////////////////////////////////
// Sorting arrays

// Strings
const owners = ['Jonas', 'Zach', 'Adam', 'Martha'];
console.log(owners.sort()); // Sorts the original array and mutates it
console.log(owners);

// Numbers
const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];
// console.log(movements.sort()); // The numbers are alpabetically ordered (based on UTF-16) code, so this way the numbers won't be sorted

// SORT NUMBERS ASCENDING ORDER
// in the callback function if it returns something < 0, then 'a' will be before 'b'
// if it returns something > 0, then 'b' will be before 'a'
movements.sort((a, b) => a - b); // here the result of the subtraction will be negative, if b > a, so then 'a' will be before 'b'; but if the difference is positive, then a > b, so then 'b' will be before 'a'
console.log(movements);

// SORT NUMBERT DESCENDING ORDER
movements.sort((a, b) => b - a);
console.log(movements);


/////////////////////////////////
// Array grouping
// to gruop the elements based on some condition

const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];

const groupedMovements = Object.groupBy(movements, (mov) =>
  mov > 0 ? 'deposits' : 'withdrawals',
);
console.log(groupedMovements);

// We create an object that key is going to be the returned keyword, and the value (element of the array) will be added to the key
// There can be many more groups

const groupedByActivity = Object.groupBy(accounts, (acc) => {
  const movementCount = acc.movements.length;

  if (movementCount >= 8) return 'very active';
  if (movementCount >= 4) return 'active';
  if (movementCount >= 1) return 'moderate';
  else return 'inactive';
});
console.log(groupedByActivity);

const groupedAccounts = Object.groupBy(accounts, ({ type }) => type);
console.log(groupedAccounts);


/////////////////////////////////
// More way of creating and filling arrays

const arr = [1, 2, 3, 4, 5];
console.log(new Array(1, 2, 3, 4, 5));

// Empty arrays + fill method
const x = new Array(7); // created a new array with 7 empty elements
console.log(x);

x.fill(1); // Fills up the entire array with a specific value
x.fill(1, 3, 5); // The second parameter is the beginIndex and the third is the endIndex parameter
console.log(x);

arr.fill(23, 2, 6);
console.log(arr);

// Array.from
const y = Array.from({ length: 7 }, () => 1); // in the callback function we can create anything, the function will be called as many times as the length of the array. The return value of the callback function will be added to the array
console.log(y);

const z = Array.from({ length: 7 }, (_, i) => i + 1); // the cb funtion has two arguments: current element, and the index
console.log(z);

// Create an array with 100 random dice rolls
const randomDice = Array.from(
  { length: 100 },
  () => Math.trunc(Math.random() * 6) + 1,
);
console.log(randomDice);

// Create arrays from iterables
labelBalance.addEventListener('click', () => {
  const movementsUI = Array.from(
    document.querySelectorAll('.movements__value'),
    (el) => Number(el.textContent.replace('€', '')),
  );

  console.log(movementsUI);

  const movementsUI2 = [...document.querySelectorAll('.movements__value')];
  console.log(movementsUI2);
});


/////////////////////////////////
// Non-destructive alternatives
// destructive methods: mutate the original arrays

// toReversed method
const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];
console.log(movements);
// const reversedMov = movements.reverse(); // reverse() mutates the original array
const reversedMov = movements.toReversed(); // toReversed() doesnt
console.log(reversedMov);
console.log(movements);

// toSorted and toSpliced doesn't mutate the original array, but do the same as the sort and spliced methods

// Change elements wihtoud mutate the original array
// movements[1] = 2000;
const newMovements = movements.with(1, 2000); // at position 1 change the value to 2000
console.log(newMovements);
console.log(movements);


/////////////////////////////////
// Array methods practice

// 1. Calculate the sum of deposits
const bankDepositSum = accounts
  .flatMap((acc) => acc.movements)
  .filter((el) => el > 0)
  .reduce((sum, el) => sum + el, 0);
console.log('Sum of deposits:', bankDepositSum);

// 2. Count the deposits with at least 1000 dollars
// const numDeposits1000 = accounts
//   .flatMap((acc) => acc.movements)
//   .filter((el) => el >= 1000).length;
const numDeposits1000 = accounts
  .flatMap((acc) => acc.movements)
  .reduce((num, el) => (el >= 1000 ? ++num : num), 0);
console.log('Number of deposits with at least 1000:', numDeposits1000);

// 3. Create an object that contains the sum of deposits and withdrawals
const { sumDeposits, sumWithdrawals } = accounts
  .flatMap((acc) => acc.movements)
  .reduce(
    (obj, el) => {
      if (el > 0) obj.sumDeposits += el;
      else obj.sumWithdrawals += Math.abs(el);
      return obj;
    },
    { sumDeposits: 0, sumWithdrawals: 0 },
  );
console.log(
  'Sum of deposits:',
  sumDeposits,
  'and withdrawals:',
  sumWithdrawals,
);

// 4. Create a function that makes a string title cased
// eg. 'this is a nice title' -> 'This Is a Nice Title'
function convertTitleCase(str) {
  // Capitalize function
  const capitalize = (str) => str.replace(str[0], str[0].toUpperCase());

  // Exeptions:
  const exceptions = ['a', 'an', 'and', 'the', 'but', 'or', 'on', 'in', 'with'];

  return capitalize(
    str
      .toLowerCase() // Everything to lower case
      .split(' ') // Create an array of the individual words
      .map((el) => (exceptions.includes(el) ? el : capitalize(el))) // make the first letter uppercase if needed
      .join(' '), // create a string from the array
  ); // Then at the end capitalize the first letter
}

console.log(
  convertTitleCase('this is A tEXt that Is nOt tiTle cASED: aN APPLE'),
);
console.log(convertTitleCase('A AN THE BUT OR ON IN WITH'));
*/
