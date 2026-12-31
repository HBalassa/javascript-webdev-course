'use strict';

/*
///////////////////////////////////////
// Constructor functions and the 'new' operator
// The constructor function is the same as a normal function, the only difference is that we call it with the new operator
// Constructor functions always capitalized
// Arrow functions cannot be constructor functions (only expressions and declerations)

const Person = function (firstName, birthYear) {
  // Instance properties -> .firstName and .birthYear will be available in every instace we create
  this.firstName = firstName;
  this.birthYear = birthYear;

  // We can create methods in a construction function, BUT never do it, because this is not efficient
  // Instead of this we will use prototypes and prototypal inheritance
  // this.calcAge = function () {
  //   console.log(2037 - this.birthYear);
  // };
};

// Calling the function with the 'new' operator:
// 1. a new empty object is created
// 2. the function is called, and its 'this' keyword is set to the newly created empty object
// 3. the newly created object is linked to the prototype (so creates the __proto__ property on 'this', and sets its value to the prototype property of the constructor function)
// 4. the object is automatically returned from the function

const jonas = new Person('Jonas', 1991);
console.log(jonas);

const matilda = new Person('Matilda', 2017);
const jack = new Person('Jack', 1975);
console.log(matilda, jack);

// jonas, matilda and jack are 'instances' of Person
console.log(jonas instanceof Person);
console.log(matilda instanceof Person);
console.log(jack instanceof Person);

///////////////////////////////////////
// Prototypes
// Each function in JS automatically has a property called: 'prototype'
// Every object created from a constructor function get access to all the methods and properties that we define on the constructor prototype property: eg. Person.prototype
// So all the objects that are created from the constructor function will inherit all the methods and properties that are defined in the 'prototype' property

// Add a method to the prototype property
console.log(Person.prototype);
Person.prototype.calcAge = function () {
  console.log(2037 - this.birthYear);
};

// Now all the object (instances) of the Person constructor function gets acces to the calcAge() method
// Even though the method was added later to the prototype property
jonas.calcAge();
matilda.calcAge();
jack.calcAge();

// Important, that the calcAge() method is not in the jonas, matilda and jack objects. But they have access to it, because of prototypal inheritance
// So only one copy of calcAge() exists, but all the objects created from the Person constructor function can reuse that function

// So all the objects have access to the methods and properties of its prototype
console.log(jonas.__proto__); // This is the prototype property of the constructor function
console.log(jonas.__proto__ === Person.prototype); // This is true

// Person.prototype is actually not the prototype of person, it is what's going to be used as the prototype of all the objects that are created with the Person constructor function

console.log(Person.prototype.isPrototypeOf(jonas)); // this is true, because Person.prototype is the prototype of the instance jonas
console.log(Person.prototype.isPrototypeOf(Person)); // this is false, because Person.prototype is not the prototype of Person

// Set properties on the prototype
Person.prototype.species = 'Homo Sapiens';
console.log(jonas.species);

// .species is not jonas' own property, and we can check it:
console.log(jonas.hasOwnProperty('firstName')); // true
console.log(jonas.hasOwnProperty('species')); // false

// So the 'species' property is not the property of jonas, jonas just have access to it

///////////////////////////////////////
// Prototypal inheritance

console.log(jonas.__proto__); // Person.prototype
console.log(jonas.__proto__.__proto__); // Object.prototype
console.log(jonas.__proto__.__proto__.__proto__); // null

console.dir(Person.prototype.constructor); // Person() function

// Prototypes of arrays
const arr = [3, 6, 3, 1, 6, 7, 2, 4];
console.log(arr.__proto__); // Array.prototype
console.log(arr.__proto__ === Array.prototype); // true
console.log(arr.__proto__.__proto__); // Object.prototype

// We can add any new method to the prototype
Array.prototype.unique = function () {
  return [...new Set(this)];
};

// Now all the arrays will have access to this method, since they inherited it (prototypal inheritance)
console.log(arr.unique());

// But this is not a good idea to use this

const h1 = document.querySelector('h1');

console.dir((x) => x + 1);


///////////////////////////////////////
// ES6 classes
// JS classes are not the classical OOP classes, because they still do prototypal inheritance and behaviour delegation

// Expression
// const Person = class {};

// Decleration
class Person {
  // The constructor method
  // Whenever we create a new instance from the Person class with the 'new' operator, this constructor function is called
  constructor(firstName, birthYear) {
    this.firstName = firstName;
    this.birthYear = birthYear;
  }

  // We write the methods like this
  // But remember, all of these methods are not on the instance object, but on the prototype object, and all the instances get access to the properties of the prototype (prototypal inheritance)
  // So these methods are added to the .prototype property of the class (Person)
  calcAge() {
    console.log(2037 - this.birthYear);
  }

  greet() {
    console.log(`Hey ${this.firstName}!`);
  }
}

const jessica = new Person('Jessica', 1996);
console.log(jessica);
jessica.calcAge();

console.log(jessica.__proto__ === Person.prototype);

// Person.prototype.greet = function () {
//   console.log(`Hey ${this.firstName}!`);
// };

jessica.greet();

// Important thing about classes:
// 1. Classes are NOT hoisted
// 2. Classes are first-class citizens (we can pass them to functions and return them)
// 3. Classes are executed in strict mode


///////////////////////////////////////
// Setters and Getters
// Every objkect can have setter and getter properties, these are called assessor properties
// The normal properties are data properties

// OBJECTS
const account = {
  owner: 'jonas',
  movements: [200, 300, 120, 300],

  // A getter method
  get latest() {
    return this.movements.slice(-1).pop();
  },

  // A setter method
  // It needs to have exatly one argument
  // Its not mandatory to have setter and getter for the same property (one is enough)
  set latest(mov) {
    this.movements.push(mov);
  },
};

console.log(account.latest); // But we use it as a normal property
account.latest = 50; // we use it as a property as well
console.log(account.movements);

// CLASSES
class Person {
  constructor(fullName, birthYear) {
    this.fullName = fullName;
    this.birthYear = birthYear;
  }

  get age() {
    return 2037 - this.birthYear;
  }

  // SET A PROPERTY THAT ALREADY EXISTS
  // If we create a setter to a property name that already exists, then each time we set the fullName property anywhere, this setter method is executed (e.g. when we construct a new object, this is executed, since the constructor has the line: this.fullName = ...)
  // But inside the setter method, we cannot create the property like this: this.fullName, because it creates conflicts
  // So what we do instead, is to create the property name with an underscore before it: this._fullName
  set fullName(name) {
    if (name.includes(' ')) this._fullName = name;
    else console.warn(`${name} is not a full name!`);
  }

  // But now the property is ._fullName, not .fullName, so we have to create a getter for that
  // Here like this, the instance will still have the property: _fullName instead of fullName, but we can write e.g. jessica.fullName, because that calls this getter method, that returns _fullName
  get fullName() {
    return this._fullName;
  }
}

const jessica = new Person('Jessica Davis', 2017);
console.log(jessica.age);
console.log(jessica);
console.log(jessica.fullName);

const walter = new Person('Walter', 1965); // Here like this, walter doesnt have a full name
console.log(walter);
walter.fullName = 'Walter White'; // But we can set it correctly
console.log(walter);


///////////////////////////////////////
// Static methods
// They are attached to the constructor itself, not the prototype

// Constructor functions
const Person = function (firstName, birthYear) {
  this.firstName = firstName;
  this.birthYear = birthYear;
};

// Create a static method:
Person.hey = function () {
  console.log('Hey there 👋');

  // Here the 'this' keyword is the constructor funtion itself
  console.dir(this);
};

Person.hey();

const jonas = new Person('Jonas', 1991);
// jonas.hey(); // Not working, since .hey() is a static method attached to the constructor

// CLASSES
class PersonCl {
  constructor(firstName, birthYear) {
    this.firstName = firstName;
    this.birthYear = birthYear;
  }

  // Create the static method
  static hey() {
    console.log('Hey there 👋');

    console.dir(this);
  }
}

PersonCl.hey();


///////////////////////////////////////
// Object.create()
// The prototypal inheritance happens, but no .prototype property and no constructor function is needed
// We use this to set manually the prototype to any other object we want
// So Object.create(protoObj) creates a new object which prototype is the object we pass in as an argument

const PersonProto = {
  calcAge() {
    console.log(2037 - this.birthYear);
  },

  // This is not a constructor funtion
  init(firstName, birthYear) {
    this.firstName = firstName;
    this.birthYear = birthYear;
  },
};

const steven = Object.create(PersonProto);
// steven is now an empty object that has a prototype of PersonProto (so has one method: .calcAge() from the prototype inheritance)
console.log(steven);

// Now we set the properties manually
steven.name = 'Steven';
steven.birthYear = 2002;

// And we can call the mehotd, since steven inherited it
steven.calcAge();

console.log(steven.__proto__ === PersonProto); // returns true

// Set properties programitacally
const sarah = Object.create(PersonProto);
sarah.init('Sarah', 1979);
sarah.calcAge();


///////////////////////////////////////
// Inheritance between classes -- constructor functions

const Person = function (firstName, birthYear) {
  this.firstName = firstName;
  this.birthYear = birthYear;
};

Person.prototype.calcAge = function () {
  console.log(2037 - this.birthYear);
};

const Student = function (firstName, birthYear, course) {
  // Inheritance from the Person class
  // The call method calls the function, where the 'this' keyword is set manually (in this case to 'this', since that's the first argument of the call method)
  Person.call(this, firstName, birthYear);
  this.course = course;
};

// We set the Sudent.prototype object to have the Person.prototype as its prototype
// This means that Student.prototype.__proto__ === Person.prototype
// And Sudent.prototype === mike.__proto__
Student.prototype = Object.create(Person.prototype);

Student.prototype.introduce = function () {
  console.log(`My name is ${this.firstName} and I study ${this.course}`);
};

const mike = new Student('Mike', 2020, 'Computer Science');

mike.introduce();
mike.calcAge();

console.log(mike instanceof Student); // true
console.log(mike instanceof Person); // true

// Now JS thinks that Student.prototype.constructor is the Person
// This is because we set Student.prototype with Object.create
console.dir(Student.prototype.constructor);

// To solve this, set the Student.prototype.constructor to Student
Student.prototype.constructor = Student;
console.dir(Student.prototype.constructor);


///////////////////////////////////////
// Inheritance between classes -- classes

class Person {
  constructor(fullName, birthYear) {
    this.fullName = fullName;
    this.birthYear = birthYear;
  }

  calcAge() {
    console.log(2037 - this.birthYear);
  }

  greet() {
    console.log(`Hey ${this.firstName}!`);
  }

  get age() {
    return 2037 - this.birthYear;
  }

  set fullName(name) {
    if (name.includes(' ')) this._fullName = name;
    else console.warn(`${name} is not a full name!`);
  }

  get fullName() {
    return this._fullName;
  }

  static hey() {
    console.log('Hey there 👋');
  }
}

// Inherit from the class
// The extends keyword sets the prototype of Student.prototype to Person.prototype
class Student extends Person {
  constructor(fullName, birthYear, course) {
    // super() is the constructor funtion of the Person class in this case
    // This needs to happen first!
    // Without this, we cannot access the 'this' keyword
    // If we dont have more properties then the class from which we inherit, then the constructor part can be ommitted, since the super() function will be called automatically
    super(fullName, birthYear);
    this.course = course;
  }

  introduce() {
    console.log(`My name is ${this.fullName} and I study ${this.course}`);
  }

  // The new calcAge() method will be executed when we call it in the instance of the Student, beacause of the prototype chain
  // So if we create a method with the same name, it overrides the previous one (that we inherited from the parent class)
  calcAge() {
    console.log(
      `I'm ${2037 - this.birthYear} years old, but as a student I feel more like ${2037 - this.birthYear + 10}`,
    );
  }
}

const martha = new Student('Marhta Jones', 2012, 'Computer Science');
martha.introduce();
martha.calcAge();


///////////////////////////////////////
// Inheritance between classes -- Object.create

const PersonProto = {
  calcAge() {
    console.log(2037 - this.birthYear);
  },

  init(firstName, birthYear) {
    this.firstName = firstName;
    this.birthYear = birthYear;
  },
};

const steven = Object.create(PersonProto);
steven.init('Steven', 1991);

// Now StudentProto is the prototype of any Student instance (so it is equal to Student.prototype)
// Thus the prototype of StudentProto shall be PersonProto (which is the prototype of any Person instance)
// We can create it with the Object.create() function
const StudentProto = Object.create(PersonProto);
StudentProto.init = function (firstName, birthYear, course) {
  PersonProto.init.call(this, firstName, birthYear);
  this.course = course;
};

StudentProto.introduce = function () {
  console.log(`My name is ${this.firstName} and I study ${this.course}`);
};

const jay = Object.create(StudentProto);
jay.init('Jay', 2010, 'Computer Science');
jay.introduce();
jay.calcAge();


///////////////////////////////////////
// Another class example

class Account {
  constructor(owner, currency, pin) {
    this.owner = owner;
    this.currency = currency;
    this.pin = pin;
    this.movements = [];
    this.locale = navigator.language;

    console.log(`Thanks for opening an account, ${owner}`);
  }

  // Public interface
  deposit(val) {
    this.movements.push(val);
  }

  withdraw(val) {
    this.deposit(-val);
  }

  approveLoan(val) {
    return true;
  }

  requestLoan(val) {
    if (this.approveLoan(val)) {
      this.deposit(val);
      console.log('Loan approved');
    }
  }
}

const acc1 = new Account('Jonas', 'EUR', 1111);

// acc1.movements.push(250);
// acc1.movements.push(-140);

acc1.deposit(250);
acc1.withdraw(140);
acc1.requestLoan(1000);
acc1.approveLoan(1000);

console.log(acc1);
console.log(acc1.pin);


///////////////////////////////////////
// Encapsulation: making some properties and methods unreachable outside of the class

// 1) Public fields: public properties, that are accessible both inside and outside of the class
//    - field: a property that will be on all the instances (but not on the prototype!)
//    - the fields do not get inherited, like methods (that are added to the prototype to be inherited)
// 2) Private fields: private properties, that are accessible only inside the class
//    - The same idea that public fields follow, but they cannot be accessed outside of the class
// 3) Public methods: methods, that are accessible inside and outside of the class
// 4) Private methods: methods, that are accessible only inside of the class
// 5) STATIC version of all 4
//    - static methods are not accessible on the instance, but they are on the class itself

class Account {
  // PUBLIC FIELDS
  // These are the exact same as writing it to the constructor
  // But having these outside, makes the class more readable
  locale = navigator.language;
  bank = 'Bankist';

  // PRIVATE FIELDS
  #movements = [];
  #pin; // We must do this, but in the constructor funtion (or else) we can set a value to it

  constructor(owner, currency, pin) {
    // Instance properties (these are public fields as well, but we call it instance properties, because we set them based on the input data of an instance)
    this.owner = owner;
    this.currency = currency;
    // These are the same as writing it outside of the constructor function
    // this.locale = navigator.language;
    // this.bank = 'Bankist';

    // PRIVATE FIELDS -- redefining them (because they are already created in outside the constructor function)
    this.#pin = pin;

    console.log(`Thanks for opening an account, ${owner}`);
  }

  // PUBLIC METHODS - public interface
  getMovements() {
    return this.#movements;
  }

  deposit(val) {
    this.#movements.push(val);
  }

  withdraw(val) {
    this.deposit(-val);
  }

  requestLoan(val) {
    if (this.#approveLoan(val)) {
      this.deposit(val);
      console.log('Loan approved');
    }
  }

  // PRIVATE METHODS:
  #approveLoan(val) {
    return true;
  }
}

const acc1 = new Account('Jonas', 'EUR', 1111);

console.log(acc1);


///////////////////////////////////////
// Chaining methods

class Account {
  locale = navigator.language;
  bank = 'Bankist';

  #movements = [];
  #pin;

  constructor(owner, currency, pin) {
    this.owner = owner;
    this.currency = currency;
    this.#pin = pin;

    console.log(`Thanks for opening an account, ${owner}`);
  }

  getMovements() {
    // Since we return something else then 'this', this is not chainable
    return this.#movements;
  }

  deposit(val) {
    this.#movements.push(val);

    // For chaining methods, just retun the object itself
    return this;
  }

  withdraw(val) {
    this.deposit(-val);

    return this;
  }

  requestLoan(val) {
    if (this.#approveLoan(val)) {
      this.deposit(val);
      console.log('Loan approved');
    }

    return this;
  }

  #approveLoan(val) {
    return true;
  }
}

const acc1 = new Account('Jonas', 'EUR', 1111);

// Chaining methods
const movements = acc1
  .deposit(300)
  .withdraw(100)
  .withdraw(50)
  .requestLoan(25000)
  .withdraw(4000)
  .getMovements(); // We cannot chain more after this

console.log(acc1);
console.log(movements);
*/
