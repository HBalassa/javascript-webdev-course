'use strict';

/*
//////////////////////////
// Default parameters

const bookings = [];

function createBooking(
  flightNum,
  numPassengers = 1,
  price = 199 * numPassengers, // this only works for parameters specified before this parameter
) {
  // Old way of setting default values (ES5)
  // numPassengers = numPassengers || 1;
  // price = price || 199;

  const booking = {
    flightNum,
    numPassengers,
    price,
  };

  console.log(booking);

  bookings.push(booking);
}

createBooking('LH123');
createBooking('LH123', 2, 800);
createBooking('LH123', 2);
createBooking('LH123', 5);
createBooking('LH123', undefined, 1000); // setting a parameter undefined means we didn't set the parameter, so it will use the default value


//////////////////////////
// Passing arguments: Values vs. reference

const flight = 'LH234';
const jonas = {
  name: 'Jonas Schmedtmann',
  passport: 2141521412,
};

function checkIn(flightNum, passenger) {
  flightNum = 'LH999';
  passenger.name = 'Mr. ' + passenger.name;

  if (passenger.passport === 2141521412) {
    alert('Checked in');
  } else {
    alert('Wrong passport!');
  }
}

checkIn(flight, jonas);
console.log(flight);
console.log(jonas);

// Primitive types: strings, numbers, booleans
// They are added by their values into the function parameters (so the variable doesn't change, because a new variable is created with the name given in the parameter list)

// Reference types: objects, arrays
// Their reference is added as a parameter to the function, so the variable will change if we change them, because the new variable created inside the function only stores the address (or reference) of the variable passed in

function newPassport(person) {
  person.passport = Math.trunc(Math.random() * 1000000);
}

newPassport(jonas);
checkIn(flight, jonas);

// Passing by value
// Passing by reference (in JS we dont pass by reference, but we pass the reference as a value)


//////////////////////////
// First class and higher order functions

// first class functions: they are simply values, they are just another "type" of object
// For this reason we can store functions in variables and object properties (methods), and also we cann pass functions as arguments to other functions (they are called: callback functions), and we can return a function from another funciton
// There are function methods as well

// Higher order functions: recieves other functions as arguments or returns a new functions or both


//////////////////////////
// Callback functions

function oneWord(str) {
  return str.replaceAll(' ', '').toLowerCase();
}

function upperFirstWord(str) {
  const [first, ...others] = str.split(' ');
  return [first.toUpperCase(), ...others].join(' ');
}

// Higher order function
function transformer(str, fnc) {
  console.log(`Original string: ${str}`);
  console.log(`Transformed string: ${fnc(str)}`);
  console.log(`Transformed by: ${fnc.name}`); // functions have methods, the name method will return the name of the function
}

transformer('JavaScript is the best!', upperFirstWord);
console.log('\n');
transformer('JavaScript is the best!', oneWord);

function high5() {
  console.log('👋');
}

document.body.addEventListener('click', high5);

// ['Jonas', 'Martha', 'Adam'].forEach(high5);


//////////////////////////
// Returning functions

function greet(greeting) {
  return function (name) {
    console.log(`${greeting} ${name}`);
  };
}

const greeterHey = greet('Hey');

greeterHey('Jonas');
greeterHey('Steven');

greet('Hello')('Jonas'); // This looks a bit weird, but it works

// With arrow functions
const greetArrow = greeting => name => console.log(`${greeting} ${name}`);

greetArrow('Hi')('Jonas');



//////////////////////////
// The call and apply methods
// These methods allows us to set the 'this' keyword to any object we want to (so the function doesn't have to be a method)

const lufthansa = {
  airline: 'Lufthansa',
  iataCode: 'LH',
  bookings: [],
  book(flightNum, name) {
    console.log(
      `${name} booked a seat on ${this.airline} flight ${this.iataCode}${flightNum}`,
    );

    this.bookings.push({ flight: `${this.iataCode}${flightNum}`, name });
  },
};

lufthansa.book(239, 'Jonas Schmedtmann');
lufthansa.book(635, 'John Smith');

const eurowings = {
  airline: 'Eurowing',
  iataCode: 'EW',
  bookings: [],
};

const book = lufthansa.book;

// book(23, 'Sarah Williams'); // does not work, because the book is now a regular function, not a method and a regular function doesnt have the this keyword

// The call method
book.call(eurowings, 23, 'Sarah Williams'); // The call method's first argument is the object that will be the 'this' keyword in the function; then the rest of the arguments are the original function arguments
console.log(eurowings);

book.call(lufthansa, 239, 'Mary Cooper'); // Here the this keyword points to lufthansa
console.log(lufthansa);

const swiss = {
  airline: 'Swiss Air Lines',
  iataCode: 'LX',
  bookings: [],
};

book.call(swiss, 583, 'Mary Cooper');
console.log(swiss);

// The apply method
// The same as the call method, just instead of the original function arguments it receives an array of those
const flightData = [583, 'George Cooper'];

book.apply(swiss, flightData); // Here the original function's arguments are in an array
book.call(swiss, ...flightData); // This returns the same as above

//////////////////////////
// The bind method
// This also allows us to manually set the 'this' keyword to any function call, but it doesn't call the function, it just returns a new function, where the 'this' keyword is set to the value we passed into bind

const bookEW = book.bind(eurowings); // Here it returns a function thats 'this' keyword is always set to eurowings
const bookLH = book.bind(lufthansa);
const bookLX = book.bind(swiss);

bookEW(23, 'Steven Williams');

const bookEW23 = book.bind(eurowings, 23); // Here we not just set the 'this' keyword, but the first argument is set also to 23 (so the flightNum is 23)

bookEW23('Jonas Schmedtmann'); // Now this doesn't need the flightNum, just the name. The flightNum is 23 always.
bookEW23('Matha Cooper');

// With event listeners
lufthansa.planes = 300;
lufthansa.buyPlane = function () {
  console.log(this);
  this.planes++;
  console.log(this.planes);
};

// document.querySelector('.buy').addEventListener('click', lufthansa.buyPlane); // Now the 'this' keyword points to the button element, not the lufthansa object, because the event listener function so the button element is the one that calls the function

document
  .querySelector('.buy')
  .addEventListener('click', lufthansa.buyPlane.bind(lufthansa)); // But now, with the bind method, the 'this' keyword points to the lufthansa object, because the bind method returns a new function thats 'this' keyword is set by us manually

// Partial application -> we can preset parameters
const addTax = (rate, value) => value + value * rate;
console.log(addTax(0.1, 100));

const addVAT = addTax.bind(null, 0.23); // now since we don't have a 'this' keyword it is set to null, but the rate is always set to 0.23
console.log(addVAT(100));

// Challenge
const addTaxChallenge = rate => value => value + value * rate;
const addVATChallenge = addTaxChallenge(0.23);
console.log(addVATChallenge(100));


//////////////////////////
// Immediately Invoked Function Expressions

// we can create functions that are only executed once
// const runOnce = function () {
//   console.log('This will never run again');
// };

// runOnce(); // This can be executed several times

// But this one can be executed only once, because we dont store it in a variable, but call it immediately
(function () {
  console.log('This will never run again');
  const isPrivate = 23;
})();
// console.log(isPrivate); // not defined in this scope

(() => console.log('This will also never run again'))();

// This is used for data privacy, so that variables that are created inside that function cannot be reached outside of that function

// But now developers use this instead:
// Because const and let are block scoped, and they cannot be accessed outside of this block
{
  const isPrivate2 = 23;
}
// console.log(isPrivate2); // not defined in this scope


//////////////////////////
// Closures

function secureBooking() {
  let passengerCount = 0;

  return function () {
    passengerCount++;
    console.log(`${passengerCount} passengers`);
  };
}

const booker = secureBooking();

// Now the executional context of the secureBooking function is gone, but we can still access the passengerCount variable
// Closure: makes a function "remember" all the variables that existed at the function's birthplace
// this is the reason why the passengerCount is still accessible for the booker function
booker();
booker();
booker();

// Any function can access the variable environment of the executional context in which the function was created
// Even after that executional context is gone!
// the colusre is that variable environment attached to the variable environment of the function

// A closure gives a function access to all the variables of its parent function, even after that parent function has returned

// We dont create closures manually, JS creates it

console.dir(booker); // With this we can get many information about the function


//////////////////////////
// More closure examples

// Example 1
let f;

function g() {
  const a = 23;
  f = function () {
    console.log(a * 2);
  };
}

function h() {
  const b = 777;
  f = function () {
    console.log(b * 2);
  };
}

g();
f(); // f remembers a, after a is out of the call stack, because it was there when f was created

h();
f(); // is reassigned now, so it will create another output
console.dir(f); // now f doesnt have the variable 'a', because f was reassigned

// So the closure can change, if the function is reassigned

// Example 2
function boardPassengers(n, wait) {
  const perGroup = n / 3;

  // Set a timer
  setTimeout(() => {
    console.log(`We are now boarding all ${n} passengers`);
    console.log(`There are 3 groups, each with ${perGroup} passengers`);
  }, wait * 1000);

  console.log(`Will start boarding in ${wait} seconds`);
}

const perGroup = 1000;
boardPassengers(180, 3);

// The callback function in the timer was called independently from the boardPassengers function, but it remembered all the variables that were peresent when it was created, because of closure
// The closure has priority over the scope chain!
*/
