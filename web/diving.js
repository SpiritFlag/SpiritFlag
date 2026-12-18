const wardrobe = document.querySelector('.wardrobe');
const suits = wardrobe.querySelectorAll('button');
for (const button of suits) {
  button.addEventListener('click', () => {
    wardrobe.classList.toggle('travel', button.dataset.suit === 'travel');
    for (const suit of suits) suit.setAttribute('aria-pressed', String(button === suit));
  });
}

const story = document.querySelector('#story');
if (location.hash === '#story') story.open = true;
document.querySelector('a[href="#story"]').addEventListener('click', () => {
  story.open = true;
});

// The order matches the five columns of gear-icons.svg. Filter without reordering.
const items = [
  ['WATERPROOF', 'W7', '국내용 슈트 · 5mm', '양쪽 허벅지에 포켓이 있습니다. 빈칸이 두 개 생겼습니다. 뭘 더 사야 할까요?'],
  ['WATERPROOF', 'Neoskin', '해외용 슈트 · 1mm', '수면 아래가 궁금해서 시작한 취미가 어느새 해외용 슈트까지 갖추게 됐습니다.'],
  ['WATERPROOF', 'Hair Protector', '해외용 후드', '유령에게 씌워 보았습니다. 보호할 머리카락이 없습니다.'],
  ['WATERPROOF', 'H2 Long', '국내용 롱 후드', '목 아래까지 길게 내려오는 후드입니다.'],
  ['WATERPROOF', 'G1 Gloves', '글러브 · 3mm', '손에는 워터프루프 G1, 손목에는 가민 G1. 제조사가 달라도 세트 같은 기분입니다.'],
  ['WATERPROOF', 'B2 Semidry Boots', '부츠 · 6.5mm', '착용 조건이 하나 있습니다. 발이 있어야 합니다.'],
  ['WATERPROOF', 'T30 Swimsuit', '스윔슈트', '블랙에 청록색 포인트가 들어간 반바지형 스윔슈트입니다.'],
  ['TUSA', '교정렌즈 마스크', '블랙 · 2안식', '바닷속이 보고 싶어서 들어갔는데 안 보이면 억울하잖아요. 명동 아이닥안경에서 교정렌즈를 부착했습니다. 협찬 아닙니다. 내돈내산입니다.'],
  ['GARMIN', 'Descent G1 Solar', '다이브 컴퓨터 · 블랙', '하루 종일 컴퓨터 앞에 앉아 있다가 바다에 들어가려고 컴퓨터를 하나 더 샀습니다.'],
  ['SEAMONSTER', '4200 Pro Light', '수중 랜턴 · 블랙 · 4,200 lm', '잘 보려고 교정렌즈를 맞췄습니다. 어두워서 랜턴도 샀습니다. 이제 바다도 저한테 뭔가 보여 줄 의무가 있다고 생각합니다.'],
  ['SCUBAPRO', '마커 부이', '반폐쇄형 SMB · 1.4m', 'DIVER BELOW. 아래에 사람이 있습니다. 개발자도 사람입니다.'],
  ['SCUBAPRO', 'S-TEK Spinner Spool', '다이빙 스풀', '마커 부이와 한 쌍입니다. 물론 브랜드도 맞췄습니다.'],
  ['WATERPROOF', 'Dry Bag', '백팩형 드라이 백', '장비를 담으려고 가방을 샀습니다. 그런데 가방에 자리가 조금 남습니다.'],
  ['WATERPROOF', 'Suit Hanger × 2', '슈트 행거 · 2개', '슈트가 두 벌이니까 옷걸이도 두 개가 필요합니다. 여기까지는 합리적입니다. 굳이 옷걸이까지 워터프루프여야 했냐고요?'],
  ['BARREL', '아쿠아 3부 재머', '수영복 · 아쿠아홀릭', '슈트 안에 입는 수영복입니다. 바다에 들어가려고 바다 무늬를 골랐습니다.'],
  ['BARREL', '서프 드라이 백 10L', '타이다이 · 10L', '작은 가방으로는 부족할 때를 위해.'],
  ['BARREL', '서프 드라이 백 4L', '타이다이 · 4L', '큰 가방까지는 필요 없을 때를 위해.'],
  ['BARREL', '테크 아쿠아 러너', '아쿠아 슈즈 · 블랙', '물 밖에서도 신을 신발이 필요합니다.'],
  ['BARREL', '베이직 가드 베스트', '수상활동용 베스트 · 블랙', '등에 적힌 한마디, LIFE IS SWELL.'],
  ['BARREL', '퍼지 밸브 롤업 스노클', '스노클 · 블랙', '돌돌 말아서 챙길 수 있는 스노클입니다.'],
];

const inventory = document.querySelector('.inventory');
const filters = document.querySelector('.filters');
const dialog = document.querySelector('dialog');
const position = index => (index % 5) * 25 + '% ' + Math.floor(index / 5) * 100 / 3 + '%';

function showItem(index) {
  const [brand, model, spec, note] = items[index];
  const hanger = model === 'Suit Hanger × 2';
  dialog.classList.toggle('legend', hanger);
  dialog.querySelector('.art').style.backgroundPosition = position(index);
  dialog.querySelector('.kicker').textContent = hanger ? '전설 칭호 획득' : brand;
  dialog.querySelector('h2').textContent = hanger ? '옷걸이까지 워터프루프' : model;
  dialog.querySelector('.spec').textContent = hanger ? model : spec;
  dialog.querySelector('#item-note').textContent = note;
  if (hanger) {
    const answer = document.createElement('strong');
    answer.textContent = '네.';
    dialog.querySelector('#item-note').append(answer);
  }
  dialog.showModal();
}

items.forEach(([brand, model], index) => {
  const li = document.createElement('li');
  const button = document.createElement('button');
  const art = document.createElement('span');
  const label = document.createElement('small');
  li.dataset.brand = brand;
  art.className = 'art';
  art.style.backgroundPosition = position(index);
  label.textContent = brand;
  button.setAttribute('aria-haspopup', 'dialog');
  button.append(art, label, model);
  button.addEventListener('click', () => showItem(index));
  li.append(button);
  inventory.append(li);
});

for (const brand of ['전체', ...new Set(items.map(item => item[0]))]) {
  const filter = document.createElement('button');
  const all = brand === '전체';
  filter.textContent = all ? '전체 ' + items.length : brand;
  filter.setAttribute('aria-pressed', String(all));
  filter.addEventListener('click', () => {
    for (const option of filters.children) option.setAttribute('aria-pressed', String(option === filter));
    for (const li of inventory.children) li.hidden = !all && li.dataset.brand !== brand;
  });
  filters.append(filter);
}
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});
