'use strict';

const buttonEl = document.querySelector('.btn-mobile-nav');
const headerEl = document.querySelector('.header');

buttonEl.addEventListener('click', (e) =>
  headerEl.classList.toggle('nav-open'),
);
