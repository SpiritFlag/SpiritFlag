// A cheer only affects the daytime stand. The last scene stays quiet.
const button = document.querySelector('#cheer');
const crowd = document.querySelector('.cheer-zone');
const callout = crowd.querySelector('.shout');
const chants = ['오오오오!! kt wiz!', '어? 저 노래 이젠 알아!', '우리 kt wiz!'];
let count = 0;
let quiet;
button.hidden = false;
button.addEventListener('click', () => {
  clearTimeout(quiet);
  callout.textContent = chants[count++ % chants.length];
  crowd.classList.add('cheering');
  quiet = setTimeout(() => {
    crowd.classList.remove('cheering');
    callout.textContent = '';
  }, 2700);
});

// The original, complete line score stays readable without JavaScript.
const chapters = Array.from(document.querySelectorAll('.innings-story article'));
const links = document.querySelectorAll('.innings a');
const keeper = document.querySelector('.scorekeeper');
const lines = Array.from(keeper.querySelectorAll('tbody tr'), row => {
  const cells = Array.from(row.querySelectorAll('td'));
  const total = cells.pop();
  return { cells, total, runs: cells.map(cell => cell.textContent) };
});
const scores = [document.querySelector('#bears-score'), document.querySelector('#wiz-score')];
let current = -1;

function showInning(index) {
  if (index === current) return;
  current = index;
  const chapter = chapters[index];
  const halves = Number(chapter.dataset.halves);
  links.forEach((link, i) => {
    if (i === index) link.setAttribute('aria-current', 'step');
    else link.removeAttribute('aria-current');
  });
  document.querySelector('#inning').textContent = links[index].textContent;
  document.querySelector('#allegiance').textContent = chapter.dataset.team;
  lines.forEach(({ cells, total, runs }, team) => {
    let sum = 0;
    cells.forEach((cell, inning) => {
      const played = 2 * inning + team < halves;
      cell.textContent = played ? runs[inning] : '·';
      if (played && runs[inning] !== 'X') sum += Number(runs[inning]);
    });
    total.textContent = sum;
    scores[team].textContent = sum;
  });
}

const compact = matchMedia('(max-width: 800px)');
function followStory() {
  const line = compact.matches && getComputedStyle(keeper).position === 'sticky'
    ? keeper.offsetHeight + 64
    : Math.min(window.innerHeight * .42, window.innerHeight * .23 + 165);
  const next = chapters.findIndex(chapter => chapter.getBoundingClientRect().top > line);
  showInning(next < 0 ? chapters.length - 1 : Math.max(0, next - 1));
}

function resize() {
  keeper.parentElement.style.setProperty('--board-height', keeper.offsetHeight + 'px');
  followStory();
}

let pending = false;
window.addEventListener('scroll', () => {
  if (pending) return;
  pending = true;
  requestAnimationFrame(() => {
    followStory();
    pending = false;
  });
}, { passive: true });
new ResizeObserver(resize).observe(keeper);
window.addEventListener('resize', resize);
window.addEventListener('pageshow', resize);
resize();
