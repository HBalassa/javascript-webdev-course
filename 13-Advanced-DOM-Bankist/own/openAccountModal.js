'use strict';

const modal = document.querySelector('.open-account-modal');
const overlay = document.querySelector('.overlay');
const btnClose = document.querySelector('.btn--modal-close');
const btnsShow = document.querySelectorAll('.btn--open-modal');

function closeModal() {
  modal.classList.add('hidden');
  overlay.classList.add('hidden');
}

function openModal() {
  modal.classList.remove('hidden');
  overlay.classList.remove('hidden');
}

btnsShow.forEach((btn) => btn.addEventListener('click', openModal));

btnClose.addEventListener('click', closeModal);

overlay.addEventListener('click', closeModal);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeModal();
});
