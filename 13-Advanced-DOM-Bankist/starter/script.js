'use strict';

const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const btnCloseModal = document.querySelector('.btn--close-modal');
const btnsOpenModal = document.querySelectorAll('.btn--show-modal');
const btnScrollTo = document.querySelector('.btn--scroll-to');
const section1 = document.querySelector('#section--1');
const tabs = document.querySelectorAll('.operations__tab');
const tabsContainer = document.querySelector('.operations__tab-container');
const tabsContent = document.querySelectorAll('.operations__content');
const nav = document.querySelector('.nav');
const header = document.querySelector('.header');

///////////////////////////////////////
// Modal window
const openModal = function (e) {
  e.preventDefault();
  modal.classList.remove('hidden');
  overlay.classList.remove('hidden');
};

const closeModal = function () {
  modal.classList.add('hidden');
  overlay.classList.add('hidden');
};

btnsOpenModal.forEach((btn) => btn.addEventListener('click', openModal));

btnCloseModal.addEventListener('click', closeModal);
overlay.addEventListener('click', closeModal);

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
    closeModal();
  }
});

///////////////////////////////////////
// Smooth scrolling (for Lear more)
btnScrollTo.addEventListener('click', () =>
  section1.scrollIntoView({ behavior: 'smooth' }),
);

///////////////////////////////////////
// Page navigation with a non-efficient way
// document.querySelectorAll('.nav__link').forEach((el) => {
//   el.addEventListener('click', function (e) {
//     e.preventDefault();

//     // Get the element
//     const id = this.getAttribute('href');
//     document.querySelector(id).scrollIntoView({ behavior: 'smooth' });
//   });
// });

// Page navigation with event delegation
// 1. Add event listener to a common parent element
document.querySelector('.nav__links').addEventListener('click', (e) => {
  e.preventDefault();

  // 2. Determine what element originated the event
  if (e.target.classList.contains('nav__link')) {
    const id = e.target.getAttribute('href');
    if (id !== '#')
      document.querySelector(id).scrollIntoView({ behavior: 'smooth' });
  }
});

///////////////////////////////////////
// Tabbed component (operations)
tabsContainer.addEventListener('click', (e) => {
  const clicked = e.target.closest('.operations__tab');

  if (!clicked) return;

  // remove previous active tab
  tabs.forEach((t) => t.classList.remove('operations__tab--active'));

  // add active tab
  clicked.classList.add('operations__tab--active');

  // remove previous content area
  tabsContent.forEach((c) => c.classList.remove('operations__content--active'));

  // add active content area
  document
    .querySelector(`.operations__content--${clicked.dataset.tab}`)
    .classList.add('operations__content--active');
});

///////////////////////////////////////
// Menu fade animation
const handleHover = function (e) {
  if (e.target.classList.contains('nav__link')) {
    const link = e.target;
    const siblings = link.closest('.nav').querySelectorAll('.nav__link');
    const logo = link.closest('.nav').querySelector('img');

    siblings.forEach((el) => {
      if (el !== link) el.style.opacity = this;
    });

    logo.style.opacity = this;
  }
};

// Passing an "argument" into handler. The bind method will add the value to the 'this' keyword
nav.addEventListener('mouseover', handleHover.bind(0.5));
nav.addEventListener('mouseout', handleHover.bind(1));

///////////////////////////////////////
// Sticky navigation -- non-efficient way
// const initialCoords = section1.getBoundingClientRect();
// window.addEventListener('scroll', (e) => {
//   if (window.scrollY > initialCoords.top) nav.classList.add('sticky');
//   else nav.classList.remove('sticky');
// });

// Sticky navigation -- intersection API
// const obsCallback = function (entries, observer) {
//   // enties is the array of the thresholds
//   entries.forEach((entry) => console.log(entry));
// };
// const obsOptions = {
//   root: null, // The element that the target is intersecting. 'null' means the entire viewport
//   threshold: [0, 0.2],
// };
// // The callback funtion is called each time the observed element (target element) is intersecting the root element at the threshold we defined (moving into and moving out of the view)
// const observer = new IntersectionObserver(obsCallback, obsOptions);
// observer.observe(section1);

const navHeight = nav.getBoundingClientRect().height;
const stickyNav = function (entries) {
  const entry = entries[0];
  if (!entry.isIntersecting) nav.classList.add('sticky');
  else nav.classList.remove('sticky');
};
const headerObserver = new IntersectionObserver(stickyNav, {
  root: null,
  threshold: 0,
  rootMargin: `-${navHeight}px`,
});
headerObserver.observe(header);

///////////////////////////////////////
// Revealing sections on scroll
const allSections = document.querySelectorAll('.section');
const revealSection = function (entries, observer) {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.remove('section--hidden');
    observer.unobserve(entry.target);
  });
};

const sectionObserver = new IntersectionObserver(revealSection, {
  root: null,
  threshold: 0.15,
});

allSections.forEach((s) => {
  sectionObserver.observe(s);
  s.classList.add('section--hidden');
});

///////////////////////////////////////
// Lazy loading images
const imgTargets = document.querySelectorAll('img[data-src]');

const loadImg = function (ents, obs) {
  const ent = ents[0];

  if (!ent.isIntersecting) return;

  // Replace src with data-src
  ent.target.src = ent.target.dataset.src;

  // remove the blur filter when the img is loaded
  ent.target.addEventListener('load', (e) =>
    e.target.classList.remove('lazy-img'),
  );

  // Stop observing
  obs.unobserve(ent.target);
};

const imgObserver = new IntersectionObserver(loadImg, {
  root: null,
  threshold: 0,
  rootMargin: '200px',
});

imgTargets.forEach((img) => imgObserver.observe(img));

///////////////////////////////////////
// Slider component
const slider = () => {
  const slides = document.querySelectorAll('.slide');
  const btnLeft = document.querySelector('.slider__btn--left');
  const btnRight = document.querySelector('.slider__btn--right');
  const dotsContainer = document.querySelector('.dots');

  let curSlide = 0;

  const createDots = () => {
    slides.forEach((_, i) => {
      dotsContainer.insertAdjacentHTML(
        'beforeend',
        `<button class="dots__dot" data-slide="${i}"></button>`,
      );
    });
  };

  const activateDot = (slide) => {
    document
      .querySelectorAll('.dots__dot')
      .forEach((dot) => dot.classList.remove('dots__dot--active'));

    document
      .querySelector(`.dots__dot[data-slide="${slide}"]`)
      .classList.add('dots__dot--active');
  };

  const goToSlide = (slide) =>
    slides.forEach(
      (s, i) => (s.style.transform = `translateX(${100 * (i - slide)}%)`),
    );

  const nextSlide = () => {
    if (curSlide === slides.length - 1) curSlide = 0;
    else curSlide++;

    goToSlide(curSlide);

    activateDot(curSlide);
  };

  const prevSlide = () => {
    if (curSlide === 0) curSlide = slides.length - 1;
    else curSlide--;

    goToSlide(curSlide);

    activateDot(curSlide);
  };

  const init = () => {
    createDots();
    activateDot(curSlide);
    goToSlide(curSlide);
  };

  init();

  // Event handlers
  btnRight.addEventListener('click', nextSlide);
  btnLeft.addEventListener('click', prevSlide);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') prevSlide();
    else if (e.key === 'ArrowRight') nextSlide();
  });

  dotsContainer.addEventListener('click', (e) => {
    if (!e.target.classList.contains('dots__dot')) return;

    curSlide = Number(e.target.dataset.slide);

    goToSlide(curSlide);

    activateDot(curSlide);
  });
};

slider();

///////////////////////////////////////
// LECTURES ///////////////////////////
///////////////////////////////////////
/*
///////////////////////////////////////
// Selecting, Creating and Deleting elements
console.log(document.documentElement);
console.log(document.head);
console.log(document.body);

// SELECTING
// querySelector
const header = document.querySelector('.header'); // Only selects the first occurence of the class
const allSections = document.querySelectorAll('.section');
console.log(allSections);

// getElementById
document.getElementById('section--1'); // Get the specific ID element

// getElementsByTagName
const allButtons = document.getElementsByTagName('button'); // gets all the <button></button> elements
console.log(allButtons); // This is an HTMLCollection. If the dom changes, this changes immediately as well. In the NodeList, it doesn't get refreshed

// getElementByClassName
console.log(document.getElementsByClassName('btn')); // This returns an HTMLCollection

// CREATING and INSERTING

// insertAdjacentHTML (earlier in this course)

// createElement
const message = document.createElement('div'); // This is not yet in the DOM (we cannot find it in our page), but the DOM object is created
message.classList.add('cookie-message');
message.textContent = 'We use cookies for improved functionality and analytics';
message.innerHTML =
  'We use cookies for improved functionality and analytics. <button class="btn btn--close-cookie" >Got it!</button>';

header.prepend(message); // Adds the element as the first child
header.append(message); // Adds the element as the last child
// The prepend and append does not only inserts elements, but moves them as well (so it doesn't create new element, if it's already existing on the page, it just moves them)

// header.append(message.cloneNode(true)); // Here like this we copy the element, and now it is not moved, but a new element is placed in the page

// before, after
header.before(message); // Appends an element before the other one
header.after(message); // Appends an element after the other one

// DELETING

// remove
document
  .querySelector('.btn--close-cookie')
  .addEventListener('click', () => message.remove()); // removes the element from the webpage, but the object still exists, just not on the webpage
console.log(message);


///////////////////////////////////////
// Styles, attributes and classes

const header = document.querySelector('.header');
const message = document.createElement('div');
message.classList.add('cookie-message');
message.innerHTML =
  'We use cookies for improved functionality and analytics. <button class="btn btn--close-cookie" >Got it!</button>';
header.append(message);

// Styles
message.style.backgroundColor = '#37383d'; // this is inline styles
message.style.width = '120%';

console.log(message.style.backgroundColor); // we can only read the inline styles like this

const messageStyle = getComputedStyle(message); // Here we get all the styles applied to the element
console.log(messageStyle.height); // We can access a property like this

message.style.height = Number.parseFloat(messageStyle.height) + 40 + 'px';

// CSS custom properties (CSS variables: --color-.....)
// :root is the document
document.documentElement.style.setProperty('--color-primary', 'orangered'); // here we can change the custom property

// Attributes (like src, alt, href...)
const logo = document.querySelector('.nav__logo');
console.log(logo.alt); // Get the alt
logo.alt = 'Beautiful minimalist logo'; // Change it like this
console.log(logo.alt);
console.log(logo.src); // Get the src
console.log(logo.className); // Get the class

console.log(logo.designer); // Since this is not a standard attribute, we cannot access it
console.log(logo.getAttribute('designer')); // But like this we can access it

logo.setAttribute('company', 'Bankist'); // Set custom attribute like this

console.log(logo.getAttribute('src')); // Here like this we only get the relative path of the image

const navBtn = document.querySelector('.nav__link--btn');
console.log(navBtn.href);
console.log(navBtn.getAttribute('href'));

// Data attributes (We use them, when we want to store data in the UI)
console.log(logo.dataset.versionNumber);

// Classes
logo.classList.add('c');
logo.classList.remove('c', 'j');
logo.classList.toggle('c');
logo.classList.contains('c');
logo.className = 'jonas'; // DONT USE THIS, because this overwrites every other classes


///////////////////////////////////////
// Smooth scrolling

const btnScrollTo = document.querySelector('.btn--scroll-to');
const section1 = document.querySelector('#section--1');

btnScrollTo.addEventListener('click', (e) => {
  const s1coords = section1.getBoundingClientRect();
  // console.log(s1coords);

  // console.log(e.target.getBoundingClientRect());

  // console.log('Current scroll (X/Y)', window.scrollX, window.scrollY);

  // console.log(
  //   'height/width viewport',
  //   document.documentElement.clientHeight,
  //   document.documentElement.clientWidth,
  // );

  // Scrolling without smooth scroll
  // window.scrollTo(
  //   s1coords.left + window.scrollX,
  //   s1coords.top + window.scrollY,
  // );

  // Scrolling with smooth scroll
  // window.scrollTo({
  //   left: s1coords.left + window.scrollX,
  //   top: s1coords.top + window.scrollY,
  //   behavior: 'smooth',
  // });

  // Scrolling with smooth scroll: the modern way
  section1.scrollIntoView({ behavior: 'smooth' });
});


///////////////////////////////////////
// Events and Event Handlers

const h1 = document.querySelector('h1');

const alertH1 = (e) => {
  console.log('addEventListener: Great! You are reading the heading! :D');
  h1.removeEventListener('mouseenter', alertH1); // remove the event
};

// addEventListener
h1.addEventListener('mouseenter', alertH1);

setTimeout(() => h1.removeEventListener('mouseenter', alertH1), 3000); // remove event

// As a css attribute
// h1.onmouseenter = (e) => {
//   console.log('addEventListener: Great! You are reading the heading! :D');
// };


///////////////////////////////////////
// Event propagination in practice

// propagination means, that if we have an event for an element, then if the parent elements have the same event, those will be executed as well
// For example, here if we create a 'click' event on a nav__link, nav__links and on the nav, if we click on the nav__link (the child of both the nav__links and nav) the callback function of all the three elements will be executed
// But if we click on the nav__links, only the callback function of the nav__links and nav will be executed, since nav__link is the child of nav__links, not the parent
// And if we click on the nav, only its own callback function will be executed, because it is the parent of both other elements (it is the highest in the DOM tree)

// The target of the event (e.target) is the same, but the currentTarget is equal to the 'this' keyword
// We can stop propagation: e.stopPropagation()

// The propagination happens in the bubbling phase, but we can set the event listener, so that it will happen on the capture phase, by setting a third argument of the addEventListener function true
// By this, we enable that the first execution will be the higher element in the DOM tree

const randomInt = (min, max) =>
  Math.floor(Math.random() * (max - min + 1) + min);
const randomColor = () =>
  `rgb(${randomInt(0, 255)}, ${randomInt(0, 255)}, ${randomInt(0, 255)})`;

document.querySelector('.nav__link').addEventListener('click', function (e) {
  this.style.backgroundColor = randomColor();
  console.log('LINK', e.target, e.currentTarget);

  // Stop propagation
  // e.stopPropagation();
});

document.querySelector('.nav__links').addEventListener('click', function (e) {
  this.style.backgroundColor = randomColor();
  console.log('CONTAINER', e.target, e.currentTarget);
});

document.querySelector('.nav').addEventListener(
  'click',
  function (e) {
    this.style.backgroundColor = randomColor();
    console.log('NAV', e.target, e.currentTarget);
  },
  false,
);


///////////////////////////////////////
// DOM Traversing
// Selecting elements based on other elements

const h1 = document.querySelector('h1');

// Going downwards: child
console.log(h1.querySelectorAll('.highlight')); // selects only the children of the h1 with the class highlight
console.log(h1.childNodes); // All the direct children nodes of h1 (all text, comments, and html elements)
console.log(h1.children); // Only the html elements (also direct children)
h1.firstElementChild.style.color = 'white'; // applies to the first child element of the h1
h1.lastElementChild.style.color = 'orangered';

// Goint upwards: parents
console.log(h1.parentNode); // The direct parent node of h1
console.log(h1.parentElement); // The direct parent element of h1

h1.closest('.header').style.background = 'var(--gradient-secondary)'; // Choose the closest element with the '.header' class

h1.closest('h1').style.color = 'var(--color-primary)'; // the closest can be itself

// closest() method is actually the opposite of querySelector() method, beacse closest() finds the closest element upwards (the parents), querySelector() searches the closest element downwards (children)

// Going sideways: siblings
console.log(h1.previousElementSibling); // The previous direct sibling element
console.log(h1.nextElementSibling); // the next direct sibling element

console.log(h1.previousSibling); // The same, just for nodes
console.log(h1.nextSibling);

// All the siblings:
console.log(h1.parentElement.children); // get all the siblings of h1 (including itself)
[...h1.parentElement.children].forEach((el) => {
  if (el !== h1) el.style.transform = 'scale(0.5)';
});


///////////////////////////////////////
// Lifecycle of DOM events

// DOMContentLoaded -> the event that happend if the DOM tree is build
// If we have the script tag at the end of the html content, the script will be loaded after the DOM is loaded, so we dont need this event listener
document.addEventListener('DOMContentLoaded', (e) => {
  console.log('HTML parsed and DOM tree built!', e);
});

// load -> if the DOM and all the images and external resources are loaded
window.addEventListener('load', (e) => {
  console.log('Page fully loaded', e);
});

// beforeunload -> happens before the user is leaving the page
window.addEventListener('beforeunload', (e) => {
  e.preventDefault();
  console.log(e);
});
*/
