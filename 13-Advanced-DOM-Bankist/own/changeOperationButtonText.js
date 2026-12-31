'use strict';

const buttonEls = [...document.querySelectorAll('.operation-btn')];
const texts = buttonEls.map((btn) => btn.innerHTML);

window.addEventListener('resize', (e) => {
  const width = e.currentTarget.outerWidth;
  if (width <= 624)
    buttonEls.forEach((btn, i) => (btn.innerHTML = `<span>0${i + 1}</span>`));
  else buttonEls.forEach((btn, i) => (btn.innerHTML = texts[i]));
});
