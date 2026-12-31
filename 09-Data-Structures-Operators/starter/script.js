'use strict';

const weekdays = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

const openingHours = {
  // we can set property names like this as well.
  [weekdays[3]]: {
    open: 12,
    close: 22,
  },
  [weekdays[4]]: {
    open: 11,
    close: 23,
  },
  sat: {
    open: 0, // Open 24 hours
    close: 24,
  },
};

// Data needed for first part of the section
const restaurant = {
  name: 'Classico Italiano',
  location: 'Via Angelo Tavanti 23, Firenze, Italy',
  categories: ['Italian', 'Pizzeria', 'Vegetarian', 'Organic'],
  starterMenu: ['Focaccia', 'Bruschetta', 'Garlic Bread', 'Caprese Salad'],
  mainMenu: ['Pizza', 'Pasta', 'Risotto'],

  // Enhanced object literals
  openingHours, // This is the object that is outside of this object, but we copy it here

  // This is the newer way to write methods
  order(starterIndex, mainIndex) {
    return [this.starterMenu[starterIndex], this.mainMenu[mainIndex]];
  },

  orderDelivery: function ({
    starterIndex = 1,
    mainIndex = 0,
    time = '20:00',
    address,
  }) {
    console.log(
      `Order received! ${this.starterMenu[starterIndex]} and ${this.mainMenu[mainIndex]} will be delivered to ${address} at ${time}`,
    );
  },

  orderPasta: function (ing1, ing2, ing3) {
    console.log(
      `Here is your delicious pasta with ${ing1}, ${ing2} and ${ing3}.`,
    );
  },

  orderPizza: function (mainIngredient, ...otherIngredients) {
    console.log(mainIngredient);
    console.log(otherIngredients);
  },
};

/*
//////////////////////////
// Object destructuring
const { name, openingHours, categories } = restaurant; // destructuring an object

const {
  name: restaurantName,
  openingHours: hours,
  categories: tags,
} = restaurant; // here the name of the variables are the name after the colon (:)

const { menu = [], starterMenu: starters = [] } = restaurant; // give default value if the property doesn't exist on the object

// Mutating variables
let a = 111;
let b = 999;
const obj = { a: 23, b: 7, c: 14 };
({ a, b } = obj); // IMPORTANT to put into brackets
console.log(a, b);

// Nested objects
const {
  fri: { open: o, close: c },
} = openingHours;
console.log(open, close);

// Destructuring an object in the function call
restaurant.orderDelivery({
  time: '22:30',
  address: 'Via del Sole, 21',
  mainIndex: 2,
  starterIndex: 2,
});

restaurant.orderDelivery({ address: 'Via del Sole, 21', starterIndex: 2 });


//////////////////////////
// Destructuring arrays
// to break big arrays into smaller variables

const arr = [2, 3, 4];
const a = arr[0];
const b = arr[1];
const c = arr[2];

const [x, y, z] = arr; // the easier way of destructuring the array
console.log(x, y, z);
console.log(arr);

const [first, second] = restaurant.categories; // only extracts the first two elements
console.log(first, second);

const [, , third] = restaurant.categories; // here only the third element is extracted
console.log(third);

// switch variables
let [main, , secondary] = restaurant.categories;
console.log(main, secondary);
[secondary, main] = [main, secondary]; // the simplest way to change variables
console.log(main, secondary);

// return more elements from a function
const [starter, mainCourse] = restaurant.order(2, 0);
console.log(starter, mainCourse);

// case with nested arrays
const nested = [2, 4, [5, 6]];
const [i, , [j, k]] = nested;
console.log(i, j, k);

// set default values
const [p = 1, q = 1, r = 1] = [8, 9]; // there are more variable than values in the array, thus r will be equal to its default value
console.log(p, q, r);


//////////////////////////
// The spread operator
// The spread operator spreads an array into its elements at once
const arr = [7, 8, 9];
const badNewArr = [1, 2, arr[0], arr[1], arr[2]];
console.log(badNewArr);

const newArr = [1, 2, ...arr]; // ... is the spread operator. It takes all the elements of an array out individually
console.log(newArr);

console.log(newArr);
console.log(...newArr); // it logs the individual elements of the array

const newMenu = [...restaurant.mainMenu, 'Gnocci']; // Here we are creating a new array
console.log(newMenu);

// The spread operator doesnt make variables, just values, so it can be used only when values can be used
// The spread operator works on any iterables
// Iterables: arrays, strings, maps, sets. NOT objects

// Copy array
const mainMenuCopy = [...restaurant.mainMenu];

// Join two arrays
const menu = [...restaurant.starterMenu, ...restaurant.mainMenu];
console.log(menu);

const str = 'Jonas';
const letters = [...str, ' ', 'S.'];
console.log(letters);
console.log(...str);
// console.log(`${...str} Schedtmann`); // This is not correct

// const ingredients = [
//   prompt("Let's make pasta! Ingredient 1?"),
//   prompt("Let's make pasta! Ingredient 2?"),
//   prompt("Let's make pasta! Ingredient 3?"),
// ];

// restaurant.orderPasta(...ingredients);

// Objects
const newRestaurant = { foudedIn: 1998, ...restaurant, founder: 'Guiseppe' };
console.log(newRestaurant);

// Copy object
const restaurantCopy = { ...restaurant };
restaurantCopy.name = 'Ristorante Roma';
console.log(restaurant.name, restaurantCopy.name);


//////////////////////////
// The rest pattern
// Exact same syntax, but it makes the reverse of the spread operator
// It collects elements and makes them to an array

const arr = [1, 2, ...[3, 4]]; // the spread operator is on the right side of the = sign
const [a, b, ...others] = [1, 2, 3, 4, 5]; // The rest pattern is on the left side of = sign
console.log(a, b, others);

const [pizza, , risotto, ...otherFood] = [
  // The rest element must be the last one
  ...restaurant.mainMenu,
  ...restaurant.starterMenu,
];
console.log(pizza, risotto, otherFood);

// Objects
const { sat, ...weekdays } = restaurant.openingHours;
console.log(sat, weekdays);

// Functions
function add(...numbers) {
  // Here the rest parameter will create an array of all the arguments
  let sum = 0;
  for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
  }

  console.log(sum);
}

add(2, 3);
add(5, 3, 7, 2);
add(8, 2, 5, 3, 2, 1, 4);

const x = [23, 5, 7];
add(...x);

restaurant.orderPizza('mushrooms', 'onion', 'olives', 'spinach');
restaurant.orderPizza('mushrooms');


//////////////////////////
// Short circuiting (for || and &&)
// Logical operators can use ANY datatype, can return ANY data type. short-circuiting

// OR
// Short-circuiting for the OR operator: if the first operand is a truthy value, then they immediately return that value
console.log('---- OR ----');
console.log(3 || 'Jonas'); // returns 3
console.log('' || 'Jonas'); // returns 'Jonas'
console.log(true || 0); // returns true
console.log(undefined || null); // returns null

console.log(undefined || 0 || '' || 'hello' || 23 || null); // returns 'hello', because that is the first truthy value

// With the ternary operator
// restaurant.numGuests = 23;
const guests1 = restaurant.numGuests ? restaurant.numGuests : 10;
console.log(guests1);

// With short-circuiting
const guests2 = restaurant.numGuests || 10;
console.log(guests2);

// AND
// Short-circuiting for the AND operator: if the first operand is a falsy value, then they immediately return that value
// The exact opposite of the OR operator
console.log('---- AND ----');
console.log(0 && 'Jonas');
console.log(7 && 'Jonas'); // returns 'Jonas', since the first one was truthy

console.log('Hello' && 23 && null && 'Jonas'); // returns null, bc that is the first falsy value

if (restaurant.orderPasta) {
  restaurant.orderPizza('mushrooms', 'spinach', 'olives');
}

restaurant.orderPizza &&
  restaurant.orderPizza('mushrooms', 'spinach', 'olives'); // Here if the restaurant.orderPizza method doesnt exist, then nothing will happen, but if it exists, that the method is called and executed


//////////////////////////
// The nulish coalescing operator
restaurant.numGuests = 0;
const guests = restaurant.numGuests || 10; // since 0 is a falsy value short-circuiting with only the || operand will not work properly
console.log(guests);

// But with the nullish coalescing operator
// This is working, because the nullish operator works with nulish values, instead of falsy values
// Nulish values: null, undefinded (0 and '' are excluded)
// So it goes to the next operand only if it is a nullish value (null or undefined)
const guestsCorrect = restaurant.numGuests ?? 10;
console.log(guestsCorrect);


//////////////////////////
// Logical assignment operators
const rest1 = {
  name: 'Capri',
  // numGuests: 20,
  numGuests: 0,
};

const rest2 = {
  name: 'La Piazza',
  owner: 'Giovanni Rossi',
};

// rest1.numGuests = rest1.numGuests || 10;
// rest2.numGuests = rest2.numGuests || 10;

// OR assignment operator (||=): if the value of the variable is falsy, then it will assign the value on the right side to the variable
rest1.numGuests ||= 10;
rest2.numGuests ||= 10;

console.log(rest1.numGuests);
console.log(rest2.numGuests);

// The Nullish assignment operator (??=): if the value of the variable is nullish, then it will assign the value on the right side to the variable
rest1.numGuests ??= 10;
rest2.numGuests ??= 10;

console.log(rest1.numGuests);
console.log(rest2.numGuests);

// AND assignment operator (&&=): if the value of the variable is truthy, then it will assign the value on the right side to the variable
rest1.owner &&= '<ANONYMOUS>';
rest2.owner &&= '<ANONYMOUS>';

console.log(rest1.owner);
console.log(rest2.owner);


//////////////////////////
// The for-of loop
const menu = [...restaurant.starterMenu, ...restaurant.mainMenu];

for (const item of menu) console.log(item); // the 'item' variable will be the current array element at each iteration, but now we dont get the index, just the current element

for (const item of menu.entries()) console.log(item); // now the item variable is an array that's first element is the index, and the second element the the current element of the array

console.log([...menu.entries()]); // here the .entries() method creates an array of arrays, where each inside array has two elements: the index and the actual element of the array

// Other efficient way:
// Now we destructure the array into two variables: the index and the actual element
for (const [i, item] of menu.entries()) {
  console.log(`${i + 1}: ${item}.`);
}


//////////////////////////
// Optional Chaining
if (restaurant.openingHours.mon) console.log(restaurant.openingHours.mon.open);

// With optional chaining
console.log(restaurant.openingHours.mon?.open); // only if the property before ? exists, then go further. If it doesn't exist, then undefined shall be returned immediately
console.log(restaurant.openingHours?.mon?.open); // we can nest these

const days = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

for (const day of days) {
  const open = restaurant.openingHours[day]?.open ?? 'closed';
  console.log(`On ${day}, we open at ${open}`);
}

// Optional chaning on methods
console.log(restaurant.order?.(0, 1) ?? 'Method does not exists'); // if the method before ?. exists then it will go forward, if not it returns undefined
console.log(restaurant.orderRisotto?.(0, 1) ?? 'Method does not exists');

// And on arrays
const users = [{ name: 'Jonas', email: 'hello@jonas.io' }];

console.log(users[0]?.name ?? 'User array empty'); // if the array exists then it goes forward, if not then it will return undefined


//////////////////////////
// Looping objects

const properties = Object.keys(openingHours); // Object.keys(obj) returns the keys of an object in an array
console.log(properties);

let openStr = `We are open on ${properties.length} days: `;

// Looping over property names
for (const day of Object.keys(openingHours)) {
  openStr += `${day}, `;
}
console.log(openStr);

// Looping over property values
const values = Object.values(openingHours); // Object.values(obj) returns an array of the values of each key in the object
console.log(values);

// Looping over the entire object
const entries = Object.entries(openingHours); // Object.entries(openingHours) returns an array of arrays, where the inner array containst the key and value pair of the object
console.log(entries);

for (const [key, { open, close }] of entries) {
  console.log(`On ${key} we open at ${open} and close ar ${close}`);
}


//////////////////////////
// Sets
// Set: a collection of unique values (cannot have duplicates)
// Sets are also iterables
const ordersSet = new Set([
  'Pasta',
  'Pizza',
  'Pizza',
  'Risotto',
  'Pasta',
  'Pizza',
]); // Pass in an iterable into the constructor

console.log(ordersSet); // All the duplicates are gone. The order of the elements are irrelevant

console.log(new Set('Jonas')); // Strings are iterables as well

console.log(new Set()); // the set can be empty

// Properties, methods
console.log(ordersSet.size); // The number of elements of the Set

console.log(ordersSet.has('Pizza')); // Checks wether an element is in the Set
console.log(ordersSet.has('Bread'));

ordersSet.add('Garlic Bread'); // Add a new element to the set
ordersSet.add('Garlic Bread'); // It was added only if the set doesn't have the element yet

ordersSet.delete('Risotto'); // Remove an element

// ordersSet.clear(); // delete every element

console.log(ordersSet);

// There is no way of getting an element from the set (retrieve an element)

// Looping over sets
for (const item of ordersSet) {
  console.log(item);
}

// Example usage
const staff = ['Waiter', 'Chef', 'Waiter', 'Manager', 'Waiter', 'Chef'];
const staffUnique = [...new Set(staff)]; // With the spread operator, we create an array of the unique elements
console.log(staffUnique);
console.log(new Set(staff).size); // the number of unique positions

console.log(new Set('jonasschmedtmann').size); // number of unique characters in a String


//////////////////////////
// New operations on Sets
const italianFoods = new Set([
  'pasta',
  'gnocchi',
  'tomatoes',
  'olive oil',
  'garlic',
  'basil',
]);

const mexicanFoods = new Set([
  'tortillas',
  'beans',
  'rice',
  'tomatoes',
  'avocado',
  'garlic',
]);

// Check whick elements are in both sets
const commonFoods = italianFoods.intersection(mexicanFoods); // returns the set of elements that are in both sets at the same time
console.log('Intersection:', commonFoods);

console.log('Array of intersection:', [...commonFoods]);

const italianMexican = italianFoods.union(mexicanFoods); // returns the set of elements that are in all the sets
console.log('Union:', italianMexican);

console.log(
  'Union in an other way:',
  new Set([...italianFoods, ...mexicanFoods]),
);

const uniqueItalianFoods = italianFoods.difference(mexicanFoods); // returns a set of elements that are in italianFoods but not in mexicanFoods
console.log('Difference italian:', uniqueItalianFoods);

const uniqueMexicanFoods = mexicanFoods.difference(italianFoods); // returns a set of elements that are in mexicanFoods but not in italianFoods
console.log('Difference mexican:', uniqueMexicanFoods);

const uniqueItalianAndMexicanFoods =
  italianFoods.symmetricDifference(mexicanFoods); // returns a set of elements that are only in italian foods and mexican foods (so not in both)
console.log('Symmetric diff:', uniqueItalianAndMexicanFoods);

console.log(italianFoods.isDisjointFrom(mexicanFoods)); // checks wether a set has common elements with another set or not


//////////////////////////
// Maps
// Map: a data structure to map values to keys. The difference to objects is that a key of a Map can be any type
// In objects the keys are always strings, but in maps it can be any kind of key

const rest = new Map(); // Create an empty map with the constructor

rest.set('name', 'Classico Italiano'); // set a new key-value pair
rest.set(1, 'Firenze, Italy');

console.log(rest.set(2, 'Lisbon, Portugal')); // This always returns the map

rest
  .set('categories', ['Italian', 'Pizzeria', 'Vegetarian', 'Organic'])
  .set('open', 11)
  .set('close', 23)
  .set(true, 'We are open :D')
  .set(false, 'We are closed :('); // We can chain the .set method, since it returns the map

console.log(rest.get('name')); // with .get(key) method we can get back the valuo belonging to that key
console.log(rest.get(true));
console.log(rest.get(1));

const time = 21;
console.log(rest.get(time > rest.get('open') && time < rest.get('close')));

console.log(rest.has('categories')); // checks wether the map has a key or not

rest.delete(2); // delete the value belonging to the key
console.log(rest.has(2));

console.log(rest.size); // the number of elements

// rest.clear(); // remove all elements from sets

// Objects as keys
rest.set([1, 2], 'Test');

console.log(rest.get([1, 2])); // this returns undefined, because objects (arrays) are reference data types

const arr = [1, 2];
rest.set(arr, 'Test2');

console.log(rest.get(arr)); // This returns the value, since we passed the same object

rest.set(document.querySelector('h1'), 'Heading'); // we can set a DOM element as a key
console.log(rest);


//////////////////////////
// Maps: Iteration

const question = new Map([
  ['question', 'What is the best programming language in the world?'],
  [1, 'C'],
  [2, 'Java'],
  [3, 'JavaScript'],
  ['correct', 3],
  [true, 'Correct 🎉'],
  [false, 'Try again!'],
]); // This is another way of creating a map

console.log(question);

// Convert object to map
console.log(Object.entries(openingHours));
const hoursMap = new Map(Object.entries(openingHours));

console.log(hoursMap);

// Iteration on maps
console.log(question.get('question'));
for (const [key, value] of question) {
  if (typeof key === 'number') console.log(`Answe ${key}: ${value}`);
}
// const answer = Number(prompt('Your answer'));
const answer = 3;

console.log(question.get(question.get('correct') === answer));

// Convert map to array
console.log([...question]); // This returns an array of arrays
console.log([...question.entries()]); // The same as above
console.log([...question.values()]); // only the values
console.log([...question.keys()]); // only the keys


//////////////////////////
// Working with strings - Part 1

// The string methods always return a new string, it doesnt affect the string in which we call the method

const airline = 'TAP Air Portugal';
const plane = 'A320';

// []
console.log(plane[0]); // Get any character by its index
console.log(plane[1]);
console.log(plane[2]);

console.log('B737'[0]); // can do it directly on the string itself

// length
console.log(airline.length); // get the number of characters
console.log('B737'.length);

// indexOf, lastIndexOf
console.log(airline.indexOf('r')); // get the index of the specified substring (first appearance), if not the element, then returns -1
console.log(airline.lastIndexOf('r')); // same as before, just the last appearance
console.log(airline.indexOf('Portugal'));

// slice
console.log(airline.slice(4)); // slice(startIdx) -> returns the substring starting from startIdx
console.log(airline.slice(4, 7)); // slice(startIdx, endIdx), where endIdx is not included

// slicing the first word
console.log(airline.slice(0, airline.indexOf(' ')));

// slicing the last word
console.log(airline.slice(airline.lastIndexOf(' ') + 1));

console.log(airline.slice(-2)); // if the argument is negative, it starts slicing from the end of the string (-1 is the first letter from right)
console.log(airline.slice(1, -1));

// Small example
function checkMiddleSeat(seat) {
  // B and E are middle seats
  const c = seat.slice(-1);

  if (c === 'B' || c === 'E') console.log('You got the middle seat 😬');
  else console.log('You got lucky 😎');
}

checkMiddleSeat('11B');
checkMiddleSeat('13C');
checkMiddleSeat('3E');


//////////////////////////
// Working with strings - Part 2

const airline = 'TAP Air Portugal';

// toLowerCase, toUpperCase
console.log(airline.toLowerCase());
console.log(airline.toUpperCase());

// capitalization
const passenger = 'jOnAS';
const passengerLower = passenger.toLowerCase();
const passengerCorrect =
  passengerLower[0].toUpperCase() + passengerLower.slice(1);
console.log(passengerCorrect);

// As a function
function fixCapitalization(str) {
  return str.toLowerCase()[0].toUpperCase() + str.toLowerCase().slice(1);
}
console.log(fixCapitalization(passenger));

// Comparing emails
const email = 'hello@jonas.io';
const loginEmail = '  Hello@Jonas.Io \n';

const lowerEmail = loginEmail.toLowerCase();
const trimmedEmail = lowerEmail.trim(); // trim() removes the leading and trailing whitespaces
console.log(trimmedEmail);

const normalizeEmail = loginEmail.toLowerCase().trim();
console.log(normalizeEmail);

console.log(email === normalizeEmail);

// Replacing
const priceEU = '288,97€';
const priceUS = priceEU.replace('€', '$').replace(',', '.');
console.log(priceUS);

const announcement =
  'All passengers coma to boarding door 23. Boarding door 23!';

// The replace() method only replaces the first instance of a substring!
// but the replaceAll() replaces all instances of the substring

console.log(announcement.replaceAll('door', 'gate'));

console.log(announcement.replace(/door/g, 'gate')); // or with regular expression, but this is old school way

// includes, startsWith, endsWith
const plane = 'Airbus A320neo';

console.log(plane.includes('A320'));
console.log(plane.includes('Boeing'));
console.log(plane.includes('Air'));

if (plane.startsWith('Airbus') && plane.endsWith('neo'))
  console.log('Part of the new Airbus family');

// Practice excercise
function checkBaggage(items) {
  const baggage = items.toLowerCase();

  if (baggage.includes('knife') || baggage.includes('gun'))
    console.log('You are not allowed on board');
  else console.log('Welcome aboard!');
}

checkBaggage('I have a laptop, some Food, and a pocket Knife');
checkBaggage('Socks and camera');
checkBaggage('Got some snacks and a gun for protection');


//////////////////////////
// Working with strings - Part 3

// Split
console.log('a+very+nice+string'.split('+')); // splits up a string with a divider string
console.log('Jonas Schmedmann'.split(' '));

const [firstName, lastName] = 'Jonas Schmedtmann'.split(' ');

// Join
const newName = ['Mr.', firstName, lastName.toUpperCase()].join(' '); // Joins array of strings with the divider string
console.log(newName);

function capitalizeName(name) {
  const names = name.split(' ');

  const namesUpper = [];

  for (const item of names) {
    // namesUpper.push(item[0].toUpperCase() + item.slice(1));
    namesUpper.push(item.replace(item[0], item[0].toUpperCase()));
  }

  const newName = namesUpper.join(' ');

  console.log(newName);
}

capitalizeName('jessica ann smith davis');
capitalizeName('jonas schmedtmann');

// Padding a string
const message = 'Go to gate 23!';

console.log(message.padStart(25, '+')); // padStart(lengthOfString, paddingString), where lengthOfString is the desired length of the string

console.log('Jonas'.padStart(25, '+'));

console.log(message.padStart(25, '+').padEnd(35, '+'));
console.log('Jonas'.padStart(25, '+').padEnd(35, '+'));

// Example
function maskCreditCard(number) {
  const str = number + ''; // This converts the number to a string

  const last = str.slice(-4);

  return last.padStart(str.length, '*');
}

console.log(maskCreditCard(12895299));
console.log(maskCreditCard('48912456'));

// Repeat
const message2 = 'Bad weather... All Departures Delayed... ';

console.log(message2.repeat(5)); // repeating the string any times we want

function planesInLane(numPlanes) {
  console.log(`There are ${numPlanes} planes in line ${'✈'.repeat(numPlanes)}`);
}

planesInLane(5);
planesInLane(3);
planesInLane(12);
*/
