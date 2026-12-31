'use strict';

const books = [
  {
    title: 'Algorithms',
    author: ['Robert Sedgewick', 'Kevin Wayne'],
    publisher: 'Addison-Wesley Professional',
    publicationDate: '2011-03-24',
    edition: 4,
    keywords: [
      'computer science',
      'programming',
      'algorithms',
      'data structures',
      'java',
      'math',
      'software',
      'engineering',
    ],
    pages: 976,
    format: 'hardcover',
    ISBN: '9780321573513',
    language: 'English',
    programmingLanguage: 'Java',
    onlineContent: true,
    thirdParty: {
      goodreads: {
        rating: 4.41,
        ratingsCount: 1733,
        reviewsCount: 63,
        fiveStarRatingCount: 976,
        oneStarRatingCount: 13,
      },
    },
    highlighted: true,
  },
  {
    title: 'Structure and Interpretation of Computer Programs',
    author: [
      'Harold Abelson',
      'Gerald Jay Sussman',
      'Julie Sussman (Contributor)',
    ],
    publisher: 'The MIT Press',
    publicationDate: '2022-04-12',
    edition: 2,
    keywords: [
      'computer science',
      'programming',
      'javascript',
      'software',
      'engineering',
    ],
    pages: 640,
    format: 'paperback',
    ISBN: '9780262543231',
    language: 'English',
    programmingLanguage: 'JavaScript',
    onlineContent: false,
    thirdParty: {
      goodreads: {
        rating: 4.36,
        ratingsCount: 14,
        reviewsCount: 3,
        fiveStarRatingCount: 8,
        oneStarRatingCount: 0,
      },
    },
    highlighted: true,
  },
  {
    title: "Computer Systems: A Programmer's Perspective",
    author: ['Randal E. Bryant', "David Richard O'Hallaron"],
    publisher: 'Prentice Hall',
    publicationDate: '2002-01-01',
    edition: 1,
    keywords: [
      'computer science',
      'computer systems',
      'programming',
      'software',
      'C',
      'engineering',
    ],
    pages: 978,
    format: 'hardcover',
    ISBN: '9780130340740',
    language: 'English',
    programmingLanguage: 'C',
    onlineContent: false,
    thirdParty: {
      goodreads: {
        rating: 4.44,
        ratingsCount: 1010,
        reviewsCount: 57,
        fiveStarRatingCount: 638,
        oneStarRatingCount: 16,
      },
    },
    highlighted: true,
  },
  {
    title: 'Operating System Concepts',
    author: ['Abraham Silberschatz', 'Peter B. Galvin', 'Greg Gagne'],
    publisher: 'John Wiley & Sons',
    publicationDate: '2004-12-14',
    edition: 10,
    keywords: [
      'computer science',
      'operating systems',
      'programming',
      'software',
      'C',
      'Java',
      'engineering',
    ],
    pages: 921,
    format: 'hardcover',
    ISBN: '9780471694663',
    language: 'English',
    programmingLanguage: 'C, Java',
    onlineContent: false,
    thirdParty: {
      goodreads: {
        rating: 3.9,
        ratingsCount: 2131,
        reviewsCount: 114,
        fiveStarRatingCount: 728,
        oneStarRatingCount: 65,
      },
    },
  },
  {
    title: 'Engineering Mathematics',
    author: ['K.A. Stroud', 'Dexter J. Booth'],
    publisher: 'Palgrave',
    publicationDate: '2007-01-01',
    edition: 14,
    keywords: ['mathematics', 'engineering'],
    pages: 1288,
    format: 'paperback',
    ISBN: '9781403942463',
    language: 'English',
    programmingLanguage: null,
    onlineContent: true,
    thirdParty: {
      goodreads: {
        rating: 4.35,
        ratingsCount: 370,
        reviewsCount: 18,
        fiveStarRatingCount: 211,
        oneStarRatingCount: 6,
      },
    },
    highlighted: true,
  },
  {
    title: 'The Personal MBA: Master the Art of Business',
    author: 'Josh Kaufman',
    publisher: 'Portfolio',
    publicationDate: '2010-12-30',
    keywords: ['business'],
    pages: 416,
    format: 'hardcover',
    ISBN: '9781591843528',
    language: 'English',
    thirdParty: {
      goodreads: {
        rating: 4.11,
        ratingsCount: 40119,
        reviewsCount: 1351,
        fiveStarRatingCount: 18033,
        oneStarRatingCount: 1090,
      },
    },
  },
  {
    title: 'Crafting Interpreters',
    author: 'Robert Nystrom',
    publisher: 'Genever Benning',
    publicationDate: '2021-07-28',
    keywords: [
      'computer science',
      'compilers',
      'engineering',
      'interpreters',
      'software',
      'engineering',
    ],
    pages: 865,
    format: 'paperback',
    ISBN: '9780990582939',
    language: 'English',
    thirdParty: {
      goodreads: {
        rating: 4.7,
        ratingsCount: 253,
        reviewsCount: 23,
        fiveStarRatingCount: 193,
        oneStarRatingCount: 0,
      },
    },
  },
  {
    title: 'Deep Work: Rules for Focused Success in a Distracted World',
    author: 'Cal Newport',
    publisher: 'Grand Central Publishing',
    publicationDate: '2016-01-05',
    edition: 1,
    keywords: ['work', 'focus', 'personal development', 'business'],
    pages: 296,
    format: 'hardcover',
    ISBN: '9781455586691',
    language: 'English',
    thirdParty: {
      goodreads: {
        rating: 4.19,
        ratingsCount: 144584,
        reviewsCount: 11598,
        fiveStarRatingCount: 63405,
        oneStarRatingCount: 1808,
      },
    },
    highlighted: true,
  },
];

/*
//////////////////////////
// Destructuring arrays
const [firstBook, secondBook] = books;

const [, , thirdBook] = books;

const ratings = [
  ['rating', 4.19],
  ['ratingsCount', 144584],
];

const [[, rating], [, ratingsCount]] = ratings;
// console.log(rating, ratingsCount);

const ratingStars = [63405, 1808];
const [fiveStarRatings, oneStarRatings, threeStarRatings = 0] = ratingStars;


//////////////////////////
// Destructuring objects
const { title, author, ISBN } = books[0];
console.log(title, author, ISBN);

const { keywords: tags } = books[0];
console.log(tags);

const { language, programmingLanguage = 'unknown' } = books[6];
console.log(language, programmingLanguage);

let bookTitle = 'unknown';
let bookAuthor = 'unknown';

({ title: bookTitle, author: bookAuthor } = books[0]);
console.log(bookTitle, bookAuthor);

const {
  thirdParty: {
    goodreads: { rating: bookRating },
  },
} = books[0];
console.log(bookRating);

function printBookInfo({ title, author, year = 'year unknown' }) {
  console.log(`${title} by ${author}, ${year}`);
}

printBookInfo({
  title: 'Algorithms',
  author: 'Robert Sedgewick',
  year: '2011',
});

printBookInfo(books[6]);


//////////////////////////
// The spread operator
const bookAuthors = [...books[0].author, ...books[1].author];
console.log(bookAuthors);

function spellWord(str) {
  console.log(...str);
}

spellWord('JavaScript');


//////////////////////////
// The rest pattern
const [mainKeyword, ...rest] = books[0].keywords;
console.log(mainKeyword, rest);

function printBookAuthorsCount(title, ...authors) {
  console.log(`The book ${title} has ${authors.length} authors.`);
}

printBookAuthorsCount('Algorithms', 'Robert Sedgewick', 'Kevin Wayne');


//////////////////////////
// Short circuiting
function hasExamplesInJava(bookObj) {
  return bookObj.programmingLanguage === 'Java' || 'no data available';
}

console.log(hasExamplesInJava(books[0]));
console.log(hasExamplesInJava(books[1]));

for (let i = 0; i < books.length; i++) {
  books[i].onlineContent &&
    console.log(`"${books[i].title}" provides online content`);
}


//////////////////////////
// The nullish coalescing operator
for (let i = 0; i < books.length; i++) {
  books[i].onlineContent ??
    console.log(
      `"${books[i].title}" provides no data about its online content.`,
    );
}


//////////////////////////
// Logical assignment operators
for (let i = 0; i < books.length; i++) {
  books[i].edition ||= 1;
}

for (let i = 0; i < books.length; i++) {
  if (books[i].thirdParty.goodreads.rating < 4.2)
    books[i].highlighted &&= false;
}


//////////////////////////
// The for-of loop
let pageSum = 0;

for (const item of books) {
  pageSum += item.pages;
}

const allAuthors = [];

for (const item of books) {
  if (typeof item.author === 'string') allAuthors.push(item.author);
  else for (const item2 of item.author) allAuthors.push(item2);
}

for (const [i, item] of allAuthors.entries()) {
  console.log(`${i + 1}. ${item}`);
}


//////////////////////////
// Enhanced object literals
const bookData = [
  ['title', 'Computer Networking: A Top-Down Approach'],
  ['author', ['James F. Kurose', 'Keith W. Ross']],
  ['publisher', 'Addison Wesley'],
];

const newBook = {
  [bookData[0][0]]: bookData[0][1],
  [bookData[1][0]]: bookData[1][1],
  [bookData[2][0]]: bookData[2][1],
};

const pages = 880;

const newBook2 = {
  title: 'The C Programming Language',
  author: ['Brian W. Kernighan', 'Dennis M. Ritchie'],
  pages,
};


//////////////////////////
// Optional chaining
function getFirstKeyword(bookObj) {
  return bookObj.keywords?.[0];
}

console.log(getFirstKeyword(books[0]));
console.log(getFirstKeyword({}));


//////////////////////////
// Looping objects
const entries = [];

for (const key of Object.keys(books[0].thirdParty.goodreads)) {
  entries.push([key]);
}

for (const [i, item] of Object.values(
  books[0].thirdParty.goodreads,
).entries()) {
  entries[i].push(item);
}

const entries2 = Object.entries(books[0].thirdParty.goodreads);


//////////////////////////
// Sets
const allKeywords = [];

for (const item of books) allKeywords.push(...item.keywords);

const uniqueKeywords = new Set(allKeywords);

uniqueKeywords.add('coding');
uniqueKeywords.add('science');

uniqueKeywords.delete('business');

const uniqueKeywordsArr = [...uniqueKeywords];

uniqueKeywords.clear();


//////////////////////////
// Maps

// [['title', 'Clean Code'], ['author', 'Robert C. Martin']]

const bookMap = new Map();

bookMap.set('title', 'Clean Code').set('author', 'Robert C. Martin');

bookMap.set('pages', 464);

console.log(`${bookMap.get('title')} by ${bookMap.get('author')}`);

console.log(bookMap.size);

bookMap.get('author') && console.log('The author of the book is known');


//////////////////////////
// Maps: Iteration

const firstBookMap = new Map(Object.entries(books[0]));

console.log('Keys that has numbers as values:');
for (const [key, value] of firstBookMap) {
  if (typeof value === 'number') console.log(key);
}


//////////////////////////
// Working with strings - Part 1

console.log(
  books[0].ISBN[6],
  books[0].ISBN[4],
  books[0].ISBN[9],
  books[0].ISBN[8],
);

const quote =
  'A computer once beat me at chess, but it was no match for me at kick boxing';

console.log(quote.indexOf('chess'));

console.log(quote.slice(quote.indexOf('boxing')));

function isContributor(author) {
  return author.slice(-'(Contributor)'.length) === '(Contributor)';
}

console.log(isContributor('Julie Sussman (Contributor)'));
console.log(isContributor('Robert Sedgewick'));


//////////////////////////
// Working with strings - Part 2

function normalizeAuthorName(author) {
  function isContributor(author) {
    return author.lastIndexOf('(contributor)') === -1;
  }

  function capitalize(name) {
    return name[0].toUpperCase() + name.slice(1);
  }

  // Starts here
  author = author.toLowerCase().trim();

  let firstName = author.slice(0, author.indexOf(' '));

  let lastName;
  if (isContributor(author)) lastName = author.slice(author.indexOf(' ') + 1);
  else
    lastName = author.slice(author.indexOf(' ') + 1, author.lastIndexOf(' '));

  firstName = capitalize(firstName);
  lastName = capitalize(lastName);

  return `${firstName} ${lastName}`;
}

console.log(normalizeAuthorName('agatha chriStie (Contributor'));
console.log(normalizeAuthorName('  JuliE sussMan (Contributor)'));

const newBookTitle = books[1].title.replace('Programs', 'Software');

function logBookTheme(bookTitle) {
  bookTitle = bookTitle.toLowerCase().trim();

  if (bookTitle.startsWith('computer'))
    console.log('This book is about computers');

  if (bookTitle.includes('algortithms') && bookTitle.includes('structures'))
    console.log('This book is about algorithms and data structures');

  if (
    (bookTitle.endsWith('system') || bookTitle.endsWith('systems')) &&
    !bookTitle.includes('operating')
  )
    console.log(
      'This book is about some systems, but definitely not about operating systems',
    );
}


//////////////////////////
// Working with strings - Part 3
const bookCategories =
  'science;computing;computer science;algorithms;business;operating systems;networking;electronics';

function logBookCategories(categories) {
  const categoriesArr = categories.split(';');

  for (const item of categoriesArr) console.log(item);
}

logBookCategories(bookCategories);

// 2.
function getKeywordsAsString(books) {
  const keywords = [];

  for (const book of books) keywords.push(...book.keywords);

  const uniqueKeywords = [...new Set(keywords)];

  return uniqueKeywords.join(';');
}

console.log(getKeywordsAsString(books));

// 3.
const bookChapters = [
  ['The Basics', 14],
  ['Sorting', 254],
  ['Searching', 372],
  ['Graphs', 526],
  ['Strings', 706],
];

function logBookChapters(bookChapters) {
  for (const [chapter, page] of bookChapters) {
    const formattedStr = [chapter.padEnd(20, '_'), page].join(' ');
    console.log(formattedStr);
  }
}

logBookChapters(bookChapters);
*/
