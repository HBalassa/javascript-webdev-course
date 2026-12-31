'use strict';

// Select DOM elements
const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const btnCloseModal = document.querySelector('.btn--modal-close');
const btnsShowModal = document.querySelectorAll('.btn--show');

// Functions
function closeModal() {
  modal.classList.add('hidden');
  overlay.classList.add('hidden');
}

function openModal() {
  modal.classList.remove('hidden');
  overlay.classList.remove('hidden');
}

// Handling show modal btn click
for (let i = 0; i < btnsShowModal.length; i++) {
  btnsShowModal[i].addEventListener('click', openModal);
}

// Handling close btn click
btnCloseModal.addEventListener('click', closeModal);

// Clicking on the overlay
overlay.addEventListener('click', closeModal);

// Handling ESC keyboard event
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeModal();
});
