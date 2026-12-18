const button = document.querySelector('#wind');
const mascot = document.querySelector('.mascot');
const speech = mascot.querySelector('.speech');
const lines = ['오, 시원하다!', '어어, 날아간다!', '깃발만 말리려고 했는데…'];
let gusts = 0;
let settle;

button.addEventListener('click', () => {
  clearTimeout(settle);
  speech.textContent = lines[gusts++ % lines.length];
  mascot.classList.add('windy');
  settle = setTimeout(() => {
    mascot.classList.remove('windy');
    speech.textContent = '';
  }, 2800);
});
