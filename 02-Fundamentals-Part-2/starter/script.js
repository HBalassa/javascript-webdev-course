"use strict"; // activate strict mode in order to write more secure javascript code.

/*
//////////////////////////
// Activating strict mode
// "use strict"; always has to be the first line of code in the js file
// It makes the code more secure

let hasDriversLicense = false;
const passTest = true;

if (passTest) hasDriversLicense = true;
if (hasDriversLicense) console.log("I can drive!");


//////////////////////////
// Functions
// functions are important to write DRY codes: Don't Repeat Yourself
// define the function
// this function doesnt return any value
function logger() {
  console.log("My name is Jonas");
}

// calling, running or invoking the function
logger();
logger();
logger();

function fruitProcessor(apples, oranges) {
  const juice = `Juice with ${apples} apples and ${oranges} oranges.`;
  return juice;
}

const appleJuice = fruitProcessor(5, 0);
console.log(appleJuice);

const appleOrangeJuice = fruitProcessor(2, 4);
console.log(appleOrangeJuice);


//////////////////////////
// Function declarations vs expressions
// Declaration:
// the big advantage of this, is that we can call the function before it is declared
console.log(calcAge1(1991)); // can be called before it is declared
function calcAge1(birthYear) {
  return 2037 - birthYear;
}

const age1 = calcAge1(1991);

// Expression:
// here the calcAge2 variable holds the function as a value
// actually functions are all just values, that can be strored in variables
// but here we cannot call the variable (so the function), before it is initialized
const calcAge2 = function (birthYear) {
  return 2037 - birthYear;
};

const age2 = calcAge2(1991);
console.log(age1, age2);


//////////////////////////
// Arrow functions
// just a shorter version of function expressions
// BUT they don't get a 'this' keyword!!

// The expression:
const calcAge2 = function (birthYear) {
  return 2037 - birthYear;
};

// Arrow function:
// the return happens automatically, if we have one parameter and one line of code to return
const calcAge3 = (birthYear) => 2037 - birthYear;
console.log(calcAge3(1991));

// but if we have more lines of code, we have to write return to return something
const yearsUntilRetirement = (birthYear, firstName) => {
  const age = 2037 - birthYear;
  const retirement = 65 - age;
  return `${firstName} retires in ${retirement} years`;
};

console.log(yearsUntilRetirement(1991, "Jonas"));
console.log(yearsUntilRetirement(1980, "Bob"));


//////////////////////////
// Functions calling other functions

function cutFruitPieces(fruit) {
  return fruit * 4;
}

function fruitProcessor(apples, oranges) {
  const applePieces = cutFruitPieces(apples);
  const orangePieces = cutFruitPieces(oranges);

  const juice = `Juice with ${applePieces} pieces of apple and ${orangePieces} pieces of orange.`;
  return juice;
}

console.log(fruitProcessor(2, 3));


//////////////////////////
// Reviewing functions
const calcAge = function (birthYear) {
  return 2037 - birthYear;
};

const yearsUntilRetirement = function (birthYear, firstName) {
  const age = calcAge(birthYear);
  const retirement = 65 - age;
  if (retirement > 0) {
    return retirement;
  } else {
    return -1;
  }
};

console.log(yearsUntilRetirement(1991, "Jonas"));
console.log(yearsUntilRetirement(1950, "Mike"));


//////////////////////////
// Arrays
const friend1 = "Michael";
const friend2 = "Steven";
const friend3 = "Peter";

const friends = ["Michael", "Steven", "Peter"];
console.log(friends);

// we can create arrays like this as well:
const y = new Array(1991, 1984, 2008, 2020);

console.log(friends[0]); // arrays are 0 based (the first element is at index 0)
console.log(friends[2]);

console.log(friends.length); // get the length of the array (the number of elements it has)
console.log(friends[friends.length - 1]); // get the last element

// only primitive values are unchangeable, so values of elements can be changed even if the array itself was initialized const
friends[2] = "Jay";
console.log(friends);
// we cannot do:
// friends = ["Bob", "Alice"];

const firstName = "Jonas";
const jonas = [firstName, "Schmedtmann", 2037 - 1991, "teacher", friends]; // arrays can store different type of elements
console.log(jonas);

// Exercise
const calcAge = function (birthYear) {
  return 2037 - birthYear;
};
const years = [1990, 1967, 2002, 2010, 2018];
const age1 = calcAge(years[0]);
const age2 = calcAge(years[1]);
const age3 = calcAge(years[years.length - 1]);
console.log(age1, age2, age3);

const ages = [
  calcAge(years[0]),
  calcAge(years[1]),
  calcAge(years[years.length - 1]),
];
console.log(ages);


//////////////////////////
// Array Operations
const friends = ["Michael", "Steven", "Peter"];

// Add elements
// push elements to the end of the array
const newLength = friends.push("Jay"); // the push function returns the new length
console.log(friends);
console.log(newLength);

// push elements to the begining of the array
friends.unshift("John");
console.log(friends);

// Remove elements
// remove the last element
const popped = friends.pop(); // returns the removed element
console.log(popped);
console.log(friends);

// remove the first element
friends.shift();
console.log(friends);

// Find elements
console.log(friends.indexOf("Steven")); // returns the index of the element in the input
console.log(friends.indexOf("Bob")); // if no element is called "Bob" than it returns -1

// check whether an element is part of the array or not (strict comparison!)
console.log(friends.includes("Steven")); // returns true
console.log(friends.includes("Bob")); // returns false

if (friends.includes("Peter")) {
  console.log("You have a friend called Peter");
}


//////////////////////////
// Objects
// This is an array
const jonasArray = [
  "Jonas",
  "Schmedtmann",
  2037 - 1991,
  "teacher",
  ["Michael", "Peter", "Steven"],
];

// an object by object literal syntax
const jonas = {
  firstName: "Jonas",
  lastName: "Schmedtmann",
  age: 2037 - 1991,
  job: "teacher",
  friends: ["Michael", "Peter", "Steven"],
};
// The keys are the properties of the objects
// In the objects the order does not matter!
// the order matters in arrays


//////////////////////////
// Dot vs bracket notation
const jonas = {
  firstName: "Jonas",
  lastName: "Schmedtmann",
  age: 2037 - 1991,
  job: "teacher",
  friends: ["Michael", "Peter", "Steven"],
};
console.log(jonas);
// getting a property of an object
console.log(jonas.lastName); // dot notation
console.log(jonas["lastName"]); // bracket notation -> here we can write any expression

const nameKey = "Name";
console.log(jonas["first" + nameKey]);
console.log(jonas[`last${nameKey}`]);

const interestedIn = prompt(
  "What do you want to know about Jonas? Choose between firstName, lastName, age, job and friends"
);
console.log(interestedIn);

// if the key does not exists than we get undefined
if (jonas[interestedIn]) {
  console.log(jonas[interestedIn]);
} else {
  console.log(
    "Wrong request! Choose between firstName, lastName, age, job and friends"
  );
}

// set a new property
jonas.location = "Portugal";
jonas["twitter"] = "&jonasschmedtman";
console.log(jonas);

// Challenge
// "Jonas has 3 friends and his best friend is called Michael"
console.log(
  `${jonas.firstName} has ${jonas.friends.length} friends and his best friend is called ${jonas.friends[0]}`
);


//////////////////////////
// Object methods
// we can add functions to objects, because functions are just values
// but only function expressions work, so function declaration does not work
const jonas = {
  firstName: "Jonas",
  lastName: "Schmedtmann",
  birthYear: 1991,
  job: "teacher",
  friends: ["Michael", "Peter", "Steven"],
  hasDriversLicense: true,

  // calcAge: function (birthYear) {
  //   return 2037 - birthYear;
  // },

  // calcAge: function () {
  //   // console.log(this); // the 'this' keyword is the object from which the method is called
  //   return 2037 - this.birthYear;
  // },

  calcAge: function () {
    this.age = 2037 - this.birthYear; // create a new property on the object that's key is "age"
    return this.age;
  },

  // Challenge
  getSummary: function () {
    return `${this.firstName} is a ${this.calcAge()}-year old ${
      this.job
    }, and he has ${this.hasDriversLicense ? "a" : "no"} driver's license.`;
  },
};

console.log(jonas.calcAge());
// console.log(jonas["calcAge"]()); // same here as well, just ugly

console.log(jonas.age);
console.log(jonas.age);
console.log(jonas.age);

// Challenge:
// "Jonas is a 46-year old teacher, and he has a/no driver's licanse."
console.log(jonas.getSummary());


//////////////////////////
// The for loop

// keeps runnung while condition is true
for (let rep = 1; rep <= 30; rep++) {
  console.log(`Lifting weights repetition ${rep}`);
}


//////////////////////////
// Looping arrays
const jonas = [
  "Jonas",
  "Schmedtmann",
  2037 - 1991,
  "teacher",
  ["Michael", "Peter", "Steven"],
  true,
];

const types = [];

for (let i = 0; i < jonas.length; i++) {
  console.log(jonas[i]);

  // Filling the array
  // types[i] = typeof jonas[i];
  types.push(typeof jonas[i]);
}
console.log(types);

const years = [1991, 2007, 1969, 2020];
const ages = [];

for (let i = 0; i < years.length; i++) {
  ages.push(2037 - years[i]);
}
console.log(ages);

// continue and break statement
// continue -> ends the current iteration and jumpts to the beginning of the next one
// break -> ends the whole loop and exits it
console.log("--- ONLY STRINGS ---");
for (let i = 0; i < jonas.length; i++) {
  if (typeof jonas[i] !== "string") continue;

  console.log(jonas[i]);
}

console.log("--- BREAK WITH NUMBER ---");
for (let i = 0; i < jonas.length; i++) {
  if (typeof jonas[i] === "number") break;
  console.log(jonas[i]);
}


//////////////////////////
// Looping backwards, loops in loops
const jonas = [
  "Jonas",
  "Schmedtmann",
  2037 - 1991,
  "teacher",
  ["Michael", "Peter", "Steven"],
  true,
];

for (let i = jonas.length - 1; i > -1; i--) {
  console.log(i, jonas[i]);
}

for (let excercise = 1; excercise < 4; excercise++) {
  console.log(`--- Starting excercise ${excercise}`);
  for (let rep = 1; rep < 6; rep++) {
    console.log(`Excercise ${excercise}: Lifting weights repetition ${rep}`);
  }
}


//////////////////////////
// The while loop
let rep = 1;
while (rep <= 10) {
  console.log(`Lifting weights repetition ${rep}`);
  rep++;
}

console.log("--- Dice game ---");
let dice = Math.trunc(Math.random() * 6) + 1;

while (dice !== 6) {
  console.log(`You rolled a ${dice}`);
  dice = Math.trunc(Math.random() * 6) + 1;
  if (dice === 6) console.log("Loop is about to end...");
}
*/
