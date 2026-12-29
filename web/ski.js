const ride = document.querySelector('#ride');
const slope = document.querySelector('.slope');
ride.hidden = false;
ride.addEventListener('click', () => {
  const riding = slope.classList.toggle('riding');
  slope.classList.toggle('carving', !riding);
  ride.querySelector('span').textContent = riding ? '레인파라 내려가기' : '곤돌라 타기';
  slope.querySelector('.speech').textContent = riding ? '아~ 따뜻하다.' : '쌩쌩~';
});

// 링크와 본문은 스크립트 없이도 시즌 순서대로 읽을 수 있다.
const links = [...document.querySelectorAll('.years a')];
const winters = links.map(link => document.getElementById(link.hash.slice(1)));
const next = document.createElement('a');
next.className = 'next-winter';

function showWinter(link) {
  links.forEach((item, i) => {
    winters[i].hidden = item !== link;
    if (item === link) item.setAttribute('aria-current', 'true');
    else item.removeAttribute('aria-current');
  });
  const index = links.indexOf(link);
  const following = links[index + 1] || links[0];
  next.href = following.hash;
  next.textContent = following === links[0]
    ? following.firstChild.textContent + ' 첫 시즌부터 읽기 →'
    : '다음 겨울 · ' + following.firstChild.textContent + ' ' + following.querySelector('span').textContent + ' →';
  winters[index].querySelector('.entry').append(next);
}

function openLinkedWinter() {
  const link = links.find(item => item.hash === location.hash);
  if (!location.hash) showWinter(links.at(-1));
  if (link) {
    showWinter(link);
    // 직접 진입하거나 뒤로 가면 대상이 이전에 숨겨져 있었을 수 있다.
    document.querySelector('.years').scrollIntoView({ behavior: 'instant' });
  }
}

showWinter(links.find(link => link.hash === location.hash) || links.at(-1));
window.addEventListener('hashchange', openLinkedWinter);
document.querySelector('#seasons').addEventListener('click', event => {
  const target = event.target.closest('.years a, .next-winter');
  if (!target || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  event.preventDefault();
  const link = links.find(item => item.hash === target.hash);
  showWinter(link);
  if (location.hash !== link.hash) history.pushState(null, '', link.hash);
  if (target === next) {
    link.focus({ preventScroll: true });
    document.querySelector('.years').scrollIntoView({ behavior: 'instant' });
  }
});

document.querySelectorAll('.portrait button').forEach(button => {
  button.hidden = false;
  button.addEventListener('click', () => {
    button.closest('.portrait').classList.toggle('changed');
    const nextLabel = button.dataset.alternate;
    button.dataset.alternate = button.textContent;
    button.textContent = nextLabel;
  });
});
