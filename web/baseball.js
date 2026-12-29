// Keep links to the original innings and fan certificate working.
function followOldGameLink() {
  if (['#first', '#third', '#fourth', '#fifth', '#final', '#career'].includes(location.hash)) {
    location.replace('baseball-2018.html' + location.hash);
  }
}
followOldGameLink();
window.addEventListener('hashchange', followOldGameLink);

// A cheer only affects the daytime stand. The last scene stays quiet.
document.addEventListener('DOMContentLoaded', () => {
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
});
