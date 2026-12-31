/*
//////////////////////////
// Values and variables
let js = "amazing";
console.log(40 + 8 + 23 - 10);

console.log("Jonas");
console.log(23);

let firstName = "Jonas";
console.log(firstName);

let $apple_pie = 27; // we can write _ or $ in a variable name

let person = "jonas";
let PI = 3.1415;

let myFirstJob = "Programmer";
let myCurrentJob = "Teacher";


//////////////////////////
// Data Types
let jsIsFun = true; // The value stores the type of the variable, not the variable itself
console.log(jsIsFun);

// console.log(typeof true); // typeof is an operator
console.log(typeof jsIsFun);
// console.log(typeof 23);
// console.log(typeof "Jonas");

// Dynamic typing -- assign a new value to an existing variable
jsIsFun = "YES!";
console.log(typeof jsIsFun);

let year; // assing a variable without any value
console.log(year);
console.log(typeof year); // it becomes undefined

year = 1991;
console.log(typeof year);

console.log(typeof null);


//////////////////////////
// let, const and var
let age = 30; // let can be reassigned
age = 31;

const birthYear = 1991; // const value cannot be reassigned.

var job = "programmer"; // var is function scoped, so don't use them!
job = "teacher";

lastName = "Schmedtmann"; // Js creates a property on the global object so don't use it!
console.log(lastName);


//////////////////////////
// Basic operators
// Mathematical operators
const now = 2037;
const ageJonas = now - 1991;
const ageSarah = now - 2018;
console.log(ageJonas, ageSarah);

console.log(ageJonas * 2, ageJonas / 10, 2 ** 3); // 2 ** 3 = 2 * 2 * 2

// Concatenate strings
const firstName = "Jonas";
const lastName = "Schmedtman";
console.log(firstName + " " + lastName);

// The typeof is an operator as well

// assignment operators
let x = 10 + 5; // x = 15, bc of operator precedence
x += 10; // x = x + 10;
x *= 4;
x++; // x = x + 1
x--;
console.log(x);

// Comparison operators
console.log(ageJonas > ageSarah); // >, <, >=, <=
console.log(ageSarah >= 18);

const isFullAge = ageSarah >= 18;

console.log(now - 1991 > now - 2018); // >, <, >=, <= is the less important operator


//////////////////////////
// Operator precedence
const now = 2037;
const ageJonas = now - 1991;
const ageSarah = now - 2018;

console.log(now - 1991 > now - 2018);

let x, y;
x = y = 25 - 10 - 5;
console.log(x, y);

const averageAge = (ageJonas + ageSarah) / 2;
console.log(ageJonas, ageSarah, averageAge);


//////////////////////////
// Strings and Template Literals
const firstName = "Jonas";
const job = "teacher";
const birthYear = 1991;
const year = 2037;

const jonas =
  "I'm " + firstName + ", a " + (year - birthYear) + " years old " + job + "!";
console.log(jonas);

// Template literal
const jonasNew = `I'm ${firstName}, a ${year - birthYear} years old ${job}!`;
console.log(jonasNew);

console.log(`Just a regular string...`); // `` this is the template literal

console.log("String with \nmultiple \nlines");
console.log(`String with
multiple
lines`);


//////////////////////////
// If else statements
const age = 15;

if (age >= 18) {
  console.log("Sarah can start driving license.");
} else {
  const yearsLeft = 18 - age;
  console.log(`Sarah is too young. Wait another ${yearsLeft} years.`);
}

const birthYear = 1998;
let century;
if (birthYear <= 2000) {
  century = 20;
} else {
  century = 21;
}
console.log(century);


//////////////////////////
// Type Conversion and Coercion
// Conversion -> we do the convertion
const inputYear = "1991";
console.log(Number(inputYear), inputYear);
console.log(Number(inputYear) + 18);

console.log(Number("Jonas")); // returns NaN -> Not a number (invalid number)
console.log(typeof NaN); // returns number, since NaN is in fact a number just an invalid one
console.log(String(23), 23);

// Coenrcion -> JS does it automatically
console.log("I am " + 23 + " years old"); // the plus operator converts the numbers into strings
console.log("I am " + "23" + " years old"); // same as before
console.log("23" - "10" - 3); // The minus operator converts the strings into numbers
console.log("23" * "2"); // The multipliers and divider converts strings into numbers
console.log("23" / "2");

let n = "1" + 1; // "11"
n--; // 10
console.log(n);


//////////////////////////
// Truthy and Falsy values
// Falsy values: (they are not the boolean false, but when we convert them to boolean they return false value)
// The 5 falsy values: 0, "", undefined, null, NaN
// Everything else will be converted to true value
console.log(Boolean(0));
console.log(Boolean(undefined));
console.log(Boolean("Jonas"));
console.log(Boolean({})); // empty object is true, since its not a falsy value
console.log(Boolean(""));

const money = 100;
if (money) {
  console.log("Don't spend it all.");
} else {
  console.log("You should get a job.");
}

let height;
if (height) {
  console.log("YAY! Height is defined");
} else {
  console.log("Height is undefined");
}


//////////////////////////
// Equality operators
const age = "18";
if (age === 18) console.log("You just became an adult. (strict)");
// in  case of === it only returns true if both sides are exactly the same! (it does not support type coercion)

if (age == 18) console.log("You just became an adult. (loose)");
// as a general rule, avoid using == in scripts

const favourite = Number(prompt("What's your favourite number?")); // prompt returns a string by default
console.log(favourite);
console.log(typeof favourite);

if (favourite === 23) {
  console.log("Cool! 23 is an amazing number");
} else if (favourite === 7) {
  console.log("7 is also a cool number");
} else if (favourite === 9) {
  console.log("9 is also a cool number");
} else {
  console.log("Number is not 23 or 7");
}

if (favourite !== 23) console.log("Why not 23?");


//////////////////////////
// Logical operators
const hasDriversLicense = true;
const hasGoodVision = true;
console.log(hasDriversLicense && hasGoodVision);
console.log(hasDriversLicense || hasGoodVision);
console.log(!hasDriversLicense);

if (hasDriversLicense && hasGoodVision) {
  console.log("Sarah is able to drive!");
} else {
  console.log("Someone else should drive...");
}

const isTired = false;
console.log(hasDriversLicense && hasGoodVision && isTired);

if (hasDriversLicense && hasGoodVision && !isTired) {
  console.log("Sarah is able to drive!");
} else {
  console.log("Someone else should drive...");
}


//////////////////////////
// The switch statement
const day = "monday";

switch (day) {
  case "monday": // strict comparison (===)
    console.log("Plan my course structure");
    console.log("Go to coding meetup");
    break;
  case "tuesday":
    console.log("Prepare theory videos");
    break;
  case "wednesday":
  case "thursday":
    console.log("Write code examples");
    break;
  case "friday":
    console.log("Record videos");
    break;
  case "saturday":
  case "sunday":
    console.log("Enjoy the weekend");
    break;
  default:
    console.log("Not a valid day!");
}

if (day === "monday") {
  console.log("Plan my course structure");
  console.log("Go to coding meetup");
} else if (day === "tuesday") {
  console.log("Prepare theory videos");
} else if (day === "wednesday" || day === "thursday") {
  console.log("Write code examples");
} else if (day === "friday") {
  console.log("Record videos");
} else if (day === "saturday" || day === "sunday") {
  console.log("Enjoy the weekend");
} else {
  console.log("Not a valid day!");
}


//////////////////////////
// Statements and expressions
// expression -> produces a value
3 + 4;
1991;
true && false && !false;
// statement -> does not produces a value, just translates our actions into coding
if (23 > 10) {
  const str = "23 is bigger"; // this whole line of code is a statement, but the string "23 is bigger" itself is an expression
} // this is an if statement

// Inside template literals we can only insert expressions, not statements!


//////////////////////////
// Ternary operator
const age = 23;
age >= 18
  ? console.log("I like to dring wine.")
  : console.log("I like to dring water.");

const drink = age >= 18 ? "wine" : "water";
console.log(drink);

console.log(`I like to drink ${age >= 18 ? "wine" : "water"}.`);
*/
