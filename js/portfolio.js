'use strict';
const filters = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.skill-card');
const counter = document.querySelector('#skill-count');
filters.forEach(button => button.addEventListener('click', () => {
  const category = button.dataset.filter;
  filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  let count = 0;
  cards.forEach(card => {
    card.hidden = category !== 'all' && card.dataset.category !== category;
    if (!card.hidden) count++;
  });
  if (counter) counter.textContent = `${count} ${count === 1 ? 'área visible' : 'áreas visibles'}`;
}));
