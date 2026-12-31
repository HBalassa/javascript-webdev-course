'use strict';

/*
//////////////////////////
// Scope chain
function calcAge(birthYear) {
  const age = 2037 - birthYear;

  function printAge() {
    let output = `${firstName}, you are ${age}, born in ${birthYear}`;
    console.log(output);

    if (birthYear >= 1989 && birthYear <= 1996) {
      var millenial = true;

      // strange: we can declare a variable with the same name as in the parent scope
      // here the parent scoped variable is simply not taken into consideration, so it doesn't change the outer variable at all
      // BUT you still cannot declare two same named variable in the current scope
      // This works bc JS searches first on the current scope, and if it didn't find the variable, it looks up to the parent scope.
      // But if JS finds the variable in the current scope then it doesn't start looking up...
      const firstName = 'Steven';

      // Reassign an outer's scope variable
      output = 'NEW OUTPUT!';

      const str = `Oh, and you're a millenial ${firstName}`;
      console.log(str);

      function add(a, b) {
        return a + b;
      }

      add(2, 3); // functions are block-scoped but only in strict mode!
    }

    console.log(output);

    console.log(millenial); // var variables are not block scoped
  }

  printAge();

  return age;
}

const firstName = 'Jonas';
calcAge(1991);


//////////////////////////
// Hoisting and TDZ
// Variables
console.log(me);
// console.log(job);  // Reference error
// console.log(year); // Reference error

var me = 'Jonas';
let job = 'teacher';
const year = 1991;

// Functions
console.log(addDecl(2, 3));
// console.log(addExpr(2, 3));  // Reference error. because it is a const
// console.log(addArrow(2, 3)); // addArrow is undefined, so its not a function, because it was declared with var

function addDecl(a, b) {
  return a + b;
}

const addExpr = function (a, b) {
  return a + b;
};

var addArrow = (a, b) => a + b;

// Example
if (!numProducts) deleteShoppingCart(); // Beacuse of hoisting the var variable is undefined here, so that's why the line will be executed.

var numProducts = 10; // Don't use var!

function deleteShoppingCart() {
  console.log('All products deleted!');
}

var x = 1; // var variables will create a property on the global window object
let y = 2;
const z = 3;

console.log(x === window.x); // true
console.log(y === window.y); // false
console.log(z === window.z); // false


//////////////////////////
// The 'this' keyword
console.log(this); // this is the window object

const calcAge = function (birthYear) {
  console.log(2037 - birthYear);
  console.log(this); // in strict mode, this is undefined
};

calcAge(1991);

const calcAgeArrow = birthYear => {
  console.log(2037 - birthYear);
  console.log(this); // the arrow function does not get its own this keyword, so 'this' will be the parent's this keyword, so the window
};

calcAgeArrow(1980);

const jonas = {
  year: 1991,
  calcAge: function () {
    console.log(this); // here the 'this' keyword will be the object calling the method
    console.log(2037 - this.year);
  },
};

jonas.calcAge(); // in this case, 'this' equals to jonas

const matilda = {
  year: 2017,
};

matilda.calcAge = jonas.calcAge; // method borrowing -> now matilda will have a method of calcAge
matilda.calcAge(); // the 'this' keyword now the object matilda

const f = jonas.calcAge;
// f(); // here the 'this' keyword is undefined, since the function is not a method of an object, and we are in strict mode


//////////////////////////
// Regular vs arrow funcitons
const jonas = {
  year: 1991,
  calcAge: function () {
    console.log(this); // here the 'this' keyword will be the object calling the method
    console.log(2037 - this.year);

    const self = this; // this can be a solution
    const isMillenial = function () {
      // console.log(this);
      // console.log(this.year >= 1981 && this.year <= 1996); // here the 'this' keyword is undefined, since this is not a method, just a function

      // one solution is to assign a variable to the 'this' keyword outside of the function
      console.log(self);
      console.log(self.year >= 1981 && self.year <= 1996);
    };
    isMillenial();

    // Another solution is to create an arrow function, because it doesn't have its own 'this' keyword, so the 'this' keyword will be parent's 'this' keyword, which is in this case the object calling the calcAge method
    const isMillenialArrow = () => {
      console.log(this);
      console.log(this.year >= 1981 && this.year <= 1996);
    };
    isMillenialArrow();
  },

  // greet: () => console.log(`Hey ${this.firstName}`), // the 'this' keyword doesn't work in the arrow function, so dont use arrow functions as methods
};
// jonas.greet();
console.log(this.firstName); // the firstName property doesn't exist on the window object, so this.firstName returns undefined

var firstName = 'Matilda'; // but var created a property in the window object

jonas.calcAge();

// The 'arguments' keyword
// The 'arguments' keyword is an array of the arguments passed into the function
const addExpr = function (a, b) {
  console.log(arguments);
  return a + b;
};
addExpr(2, 5);
addExpr(2, 3, 4, 5, 6); // Here we didn't specify that this function can have this many arguments, but the 'arguments' keyword will conain all of them in the list

const addArrow = (a, b) => {
  console.log(arguments);
  return a + b;
}; // The arrow function doesn't get the 'arguments' keyword!

addArrow(2, 3, 4, 5); // Here error: arguments is not defined


//////////////////////////
// Object references
const jessica1 = {
  firstName: 'Jessica',
  lastName: 'Williams',
  age: 27,
};

function marryPerson(originalPerson, newLastName) {
  originalPerson.lastName = newLastName;
  return originalPerson;
}

const marriedJessica = marryPerson(jessica1, 'Davis');

// const marriedJessica = jessica;
// marriedJessica.lastName = 'Davis';

console.log('Before:', jessica1);
console.log('After:', marriedJessica);

const jessica = {
  firstName: 'Jessica',
  lastName: 'Williams',
  age: 27,
  family: ['Alice', 'Bob'],
};

// Shallow copy (first level copy)
const jessicaCopy = { ...jessica }; // this is the spread operator. Here all the properties of jessica is copied to a new object {} that will be stored in the jessicaCopy variable
jessicaCopy.lastName = 'Davis'; // Here only the jessicaCopy object's property will be changed

console.log(jessica, jessicaCopy);

jessicaCopy.family.push('Mary');
jessicaCopy.family.push('John'); // but in these two lines not only jessicaCopy's family changes, but jessica's family changes as well. This is because the array is a reference as well (arrays are objects as well), so only the reference was copied to jessicaCopy. The spread operator only copied the first level of the jessica object.

console.log(jessica, jessicaCopy);

// Deep copy/clone
const jessicaClone = structuredClone(jessica); // this function makes a deep copy (all level copy) of the object

jessicaClone.family.push('Andrew');
jessicaClone.family.push('Mark');

console.log('Original', jessica);
console.log('Clone', jessicaClone);
*/
