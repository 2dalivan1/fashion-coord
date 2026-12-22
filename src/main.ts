import { COLOR_HEX, ITEMS, MISSIONS, SLOTS, SLOT_LABEL, type Item, type Slot } from './game/catalog';
import { scoreOutfit, type Outfit } from './game/scoring';

const $ = <T extends HTMLElement>(id: string): T => document.getElementById(id) as T;

const keywordEl = $('keyword');
const requirementsEl = $('requirements');
const resultEl = $('result');
const modelEl = $('model');
const tabsEl = $('slot-tabs');
const gridEl = $('item-grid');

let missionIndex = Math.floor(Math.random() * MISSIONS.length);
let outfit: Outfit = {};
let activeSlot: Slot = 'top';

const mission = () => MISSIONS[missionIndex];

// 빈 칸은 연한 자리표시 실루엣으로 보여 준다
const EMPTY_FILL = '#E9E1EE';
const SKIN = '#F6D5BF';

function partFill(slot: Slot): { fill: string; stroke: string } {
  const item = outfit[slot];
  if (!item) return { fill: EMPTY_FILL, stroke: '#b9aacd' };
  return { fill: COLOR_HEX[item.color], stroke: 'rgba(0,0,0,0.25)' };
}

// 모델 실루엣. 아이템 색이 각 칸의 부위에 그대로 칠해진다.
function renderModel(): void {
  const bottom = partFill('bottom');
  const top = partFill('top');
  const outer = partFill('outer');
  const shoes = partFill('shoes');
  const bag = partFill('bag');
  modelEl.innerHTML = `
    <svg viewBox="0 0 200 400" xmlns="http://www.w3.org/2000/svg">
      <path d="M62 40 Q100 -6 138 40 L142 110 L58 110 Z" fill="#8B5A3C"/>
      <rect x="92" y="66" width="16" height="16" fill="${SKIN}"/>
      <circle cx="100" cy="48" r="24" fill="${SKIN}"/>
      <path d="M76 48 Q100 22 124 48 Q120 34 100 30 Q82 34 76 48 Z" fill="#8B5A3C"/>
      <polygon points="72,200 128,200 118,370 82,370" fill="${SKIN}"/>
      <polygon points="72,200 128,200 118,370 82,370" fill="${bottom.fill}" stroke="${bottom.stroke}" stroke-width="1.5" ${outfit.bottom ? '' : 'stroke-dasharray="4 3" fill-opacity="0.5"'}/>
      <polygon points="70,104 130,104 130,200 70,200" fill="${top.fill}" stroke="${top.stroke}" stroke-width="1.5" ${outfit.top ? '' : 'stroke-dasharray="4 3"'}/>
      <polygon points="58,100 142,100 148,250 52,250" fill="${outer.fill}" fill-opacity="${outfit.outer ? 0.92 : 0.5}" stroke="${outer.stroke}" stroke-width="1.5" ${outfit.outer ? '' : 'stroke-dasharray="4 3"'}/>
      <ellipse cx="82" cy="380" rx="16" ry="8" fill="${shoes.fill}" stroke="${shoes.stroke}" stroke-width="1.2"/>
      <ellipse cx="118" cy="380" rx="16" ry="8" fill="${shoes.fill}" stroke="${shoes.stroke}" stroke-width="1.2"/>
      <path d="M150 170 Q168 150 170 200" fill="none" stroke="#555" stroke-width="2"/>
      <rect x="150" y="196" width="34" height="38" rx="8" fill="${bag.fill}" stroke="${bag.stroke}" stroke-width="1.5"/>
    </svg>`;
}

function renderMission(): void {
  keywordEl.textContent = mission().keyword;
  const result = scoreOutfit(outfit, mission());
  requirementsEl.innerHTML = '';
  mission().requirements.forEach((req, i) => {
    const li = document.createElement('li');
    li.textContent = `${result.met[i] ? '✓ ' : '· '}${req.label}`;
    li.classList.toggle('met', result.met[i]);
    requirementsEl.appendChild(li);
  });
}

function renderTabs(): void {
  tabsEl.innerHTML = '';
  for (const slot of SLOTS) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `slot-tab${slot === activeSlot ? ' active' : ''}`;
    btn.textContent = SLOT_LABEL[slot];
    btn.addEventListener('click', () => {
      activeSlot = slot;
      renderTabs();
      renderItems();
    });
    tabsEl.appendChild(btn);
  }
}

function toggleItem(item: Item): void {
  outfit = { ...outfit, [item.slot]: outfit[item.slot]?.id === item.id ? undefined : item };
  resultEl.classList.add('hidden');
  renderAll();
}

function renderItems(): void {
  gridEl.innerHTML = '';
  for (const item of ITEMS.filter((i) => i.slot === activeSlot)) {
    const equipped = outfit[item.slot]?.id === item.id;
    const card = document.createElement('button');
    card.type = 'button';
    card.className = `item-card${equipped ? ' equipped' : ''}`;
    const swatch = document.createElement('span');
    swatch.className = 'swatch';
    swatch.style.background = COLOR_HEX[item.color];
    const label = document.createElement('span');
    label.textContent = item.name;
    card.append(swatch, label);
    card.addEventListener('click', () => toggleItem(item));
    gridEl.appendChild(card);
  }
}

function renderAll(): void {
  renderModel();
  renderMission();
  renderItems();
}

$('score-btn').addEventListener('click', () => {
  const r = scoreOutfit(outfit, mission());
  const metCount = r.met.filter(Boolean).length;
  const comment = r.total >= 90 ? '완벽한 코디!' : r.total >= 60 ? '좋아요, 조건을 조금 더 맞춰 보세요.' : '조건을 더 맞춰 보세요.';
  resultEl.textContent = `${r.total}점 · 미션 ${metCount}/${r.met.length} 달성 · ${r.filledCount}/${SLOTS.length} 칸 채움\n${comment}`;
  resultEl.classList.remove('hidden');
});

$('next-btn').addEventListener('click', () => {
  let next = missionIndex;
  while (next === missionIndex && MISSIONS.length > 1) {
    next = Math.floor(Math.random() * MISSIONS.length);
  }
  missionIndex = next;
  outfit = {};
  resultEl.classList.add('hidden');
  renderAll();
});

renderTabs();
renderAll();
