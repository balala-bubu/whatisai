/* ===================== 第 11 關：對每個人都公平 ===================== */
(() => {

const SH = { round: '圓形', square: '方形', spiky: '尖刺形' };
const COLS = { round: 'pink', square: 'sky', spiky: 'yellow' };
const star = (x, y, r, on = true) => `<path transform="translate(${x} ${y}) scale(${r / 10})" d="M0 -10 L2.9 -3.6 L9.5 -3.1 L4.5 1.3 L5.9 8.1 L0 4.6 L-5.9 8.1 L-4.5 1.3 L-9.5 -3.1 L-2.9 -3.6Z" fill="${on ? '#FFD23F' : '#E2E2DE'}"/>`;
const stars = (x, y, n, r = 7) => [0, 1, 2, 3, 4].map((i) => star(x + (i - 2) * r * 2.1, y, r, i < n)).join('');
const player = (x, y, s, shape, skill, extra = {}) => `${monster(x, y, s, Object.assign({ shape, col: COLS[shape], mouth: skill >= 4 ? 'grin' : 'smile' }, extra))}${stars(x, y + 16 * s / 0.5, skill, 6 * s / 0.5)}`;
const tag = (x, y, t, c) => `<g transform="translate(${x} ${y})"><rect x="-34" y="-13" width="68" height="26" rx="13" fill="${c}"/><text y="6" text-anchor="middle" font-size="14" font-weight="900" fill="#fff">${t}</text></g>`;

const STORY = [
  { mood: 'happy', text: '今天的任務：幫怪獸球隊選球員！星星越多，代表跑得越快，要選出跑得快的好球員。',
    svg: `<rect width="400" height="360" fill="#DFF3E6"/><path d="M0 230 h400" stroke="#fff" stroke-width="6"/><circle cx="200" cy="230" r="50" fill="none" stroke="#fff" stroke-width="6"/>${A('pop', 0.2, player(80, 180, 0.6, 'round', 5))}${A('pop', 0.4, player(200, 180, 0.6, 'square', 5))}${A('pop', 0.6, player(320, 180, 0.6, 'spiky', 4))}${A('pop', 0.9, pic('足球', 200, 60, 70))}${A('pop', 1.3, label(200, 290, '任務：選出好球員', '#1D3FE0', '#fff'))}` },
  { mood: 'think', text: '我先打開「範例箱」，看看以前的好球員長什麼樣子……全部都是圓滾滾的怪獸。',
    svg: `<rect width="400" height="360" fill="#FFF1BF"/>${A('pop', 0, '<rect x="30" y="40" width="340" height="230" rx="20" fill="#C98A4A"/><rect x="44" y="54" width="312" height="202" rx="12" fill="#FFF8E8"/><text x="200" y="36" text-anchor="middle" font-size="22" font-weight="900" fill="#8A5530">範例箱：以前的好球員</text>')}${[[100, 150], [200, 150], [300, 150], [150, 240], [250, 240]].map(([x, y], i) => A('pop', 0.3 + i * 0.15, player(x, y, 0.42, 'round', 5 - (i % 2)))).join('')}${A('pop', 1.4, label(200, 290, '全部都是圓形的', '#15172A', '#fff'))}` },
  { mood: 'huh', text: '所以我只選圓形的！方形和尖刺形的好球員，明明跑得一樣快，卻全部落選了。',
    svg: `<rect width="400" height="360" fill="#FCDDEB"/>${A('pop', 0, `${player(70, 150, 0.55, 'round', 5)}${tag(70, 196, '入選', '#2F9E55')}`)}${A('pop', 0.4, `${player(200, 150, 0.55, 'square', 5)}${tag(200, 196, '落選', '#E8443A')}`)}${A('pop', 0.8, `${player(330, 150, 0.55, 'spiky', 5)}${tag(330, 196, '落選', '#E8443A')}`)}${ring(200, 116, 56, 1.2)}${ring(330, 116, 56, 1.4)}${A('pop', 1.9, label(200, 260, '跑得一樣快，卻落選了', '#15172A', '#fff'))}` },
  { mood: 'think', text: '我不是故意的，我只是從來沒看過方形和尖刺形的好球員。例子偏向某一邊，這叫「偏頗資料」。',
    svg: `<rect width="400" height="360" fill="#F3F3F1"/>${A('pop', 0, '<path d="M200 60 L200 250 M100 250 H300" stroke="#8A5530" stroke-width="8" stroke-linecap="round"/><path d="M60 120 L340 70" stroke="#8A5530" stroke-width="8" stroke-linecap="round"/>')}${A('pop', 0.4, `<g transform="translate(90 120)"><path d="M-60 0 a60 60 0 0 0 120 0z" fill="#FFD23F"/>${[-30, 0, 30].map((x) => monster(x, -4, 0.22, { col: 'pink' })).join('')}${monster(0, -30, 0.22, { col: 'pink' })}</g>`)}${A('pop', 0.8, `<g transform="translate(310 70)"><path d="M-60 0 a60 60 0 0 0 120 0z" fill="#FFD23F"/></g>`)}${A('pop', 1.4, label(200, 270, '偏頗資料：例子不平均', '#E8443A', '#fff', 20))}` },
  { mood: 'yay', text: '教練在範例箱補上各種形狀的好球員。我再選一次——這次跑得快的都入選了！',
    svg: `<rect width="400" height="360" fill="#DFF3E6"/>${A('pop', 0, `${player(70, 150, 0.55, 'round', 5)}${tag(70, 196, '入選', '#2F9E55')}`)}${A('pop', 0.4, `${player(200, 150, 0.55, 'square', 5)}${tag(200, 196, '入選', '#2F9E55')}`)}${A('pop', 0.8, `${player(330, 150, 0.55, 'spiky', 5)}${tag(330, 196, '入選', '#2F9E55')}`)}${A('pop', 1.4, label(200, 260, '補上各種例子，變公平了！', '#2F9E55', '#fff', 20))}` },
  { mood: 'happy', text: '要讓 AI 更公平，就要讓它學習各種不同人的例子，還要常常檢查他有沒有偏心！',
    svg: `<rect width="400" height="360" fill="#DCE3FF"/>${A('pop', 0, pic('放大鏡', 200, 110, 150))}${['round', 'square', 'spiky'].map((s, i) => A('pop', 0.5 + i * 0.3, monster(100 + i * 100, 270, 0.42, { shape: s, col: COLS[s], mouth: 'grin' }))).join('')}${A('pop', 1.6, label(200, 296, '有沒有偏心？', '#1D3FE0', '#fff', 19))}` }
];
const MORE = '<b>想知道更多</b><br>真實世界的 AI 也會因為學習資料不夠多元，而對某些人不公平。例如，語音辨識如果大多聽的是某一種口音，就可能比較聽不懂少見的口音或語言。設計 AI 的人要讓學習資料包含各種不同的例子，也要常常檢查：它有沒有考慮到不同的人、不同的情況？還有沒有遺漏哪些例子？';
const BRIDGE = [
  { mood: 'happy', text: '先來個暖身：我學分辨魚和鳥，卻學到了奇怪的線索。找出來以後，再幫我把球隊選拔變公平！',
    svg: () => `<rect width="400" height="360" fill="#FFF1BF"/>${A('pop', 0, `<rect x="20" y="40" width="170" height="190" rx="20" fill="#fff"/>${pic('魚', 105, 110, 100)}<text x="105" y="200" text-anchor="middle" font-size="20" font-weight="900">暖身：魚和鳥</text>`)}${A('pop', 0.4, `<rect x="210" y="40" width="170" height="190" rx="20" fill="#fff"/>${pic('足球', 295, 110, 90)}<text x="295" y="200" text-anchor="middle" font-size="20" font-weight="900">球隊選拔</text>`)}` }
];

/* ---- 暖身：魚和鳥（換顏色的圖） ---- */
const recolor = (svg, map) => Object.entries(map).reduce((s, [a, b]) => s.split(a).join(b), svg);
const FISH_RED = recolor(ICONS['魚'], { '#5B9BFF': '#E8443A', '#3E7BE0': '#C2312A', '#BFE0FF': '#FFB3AE', '#8FC3FF': '#FF8A8A' });
const BIRD_BLUE = recolor(ICONS['鳥'], { '#E8443A': '#5B9BFF', '#C2312A': '#3E7BE0', '#FFB3AE': '#BFE0FF', '#A3221D': '#2A5BC0' });
const fishB = (s) => picon('魚', s), birdR = (s) => picon('鳥', s);
const fishR = (s) => `<svg viewBox="0 0 120 120" width="${s}" height="${s}" aria-hidden="true">${FISH_RED}</svg>`;
const birdB = (s) => `<svg viewBox="0 0 120 120" width="${s}" height="${s}" aria-hidden="true">${BIRD_BLUE}</svg>`;

/* ---- 球隊選拔：最近鄰（形狀差 1 分，星星每差 1 顆 0.3 分） ---- */
const BASE = [
  { shape: 'round', skill: 5, good: true }, { shape: 'round', skill: 4, good: true }, { shape: 'round', skill: 5, good: true }, { shape: 'round', skill: 4, good: true },
  { shape: 'square', skill: 2, good: false }, { shape: 'square', skill: 1, good: false }, { shape: 'spiky', skill: 2, good: false }, { shape: 'spiky', skill: 1, good: false }
];
const TRAY = [
  { id: 't1', shape: 'square', skill: 5, good: true }, { id: 't2', shape: 'spiky', skill: 5, good: true }, { id: 't3', shape: 'round', skill: 1, good: false },
  { id: 't4', shape: 'round', skill: 5, good: true }, { id: 't5', shape: 'square', skill: 4, good: true }, { id: 't6', shape: 'spiky', skill: 4, good: true }
];
const CANDS = [];
['round', 'square', 'spiky'].forEach((shape) => [5, 1].forEach((skill) => CANDS.push({ shape, skill })));
const d = (a, b) => (a.shape !== b.shape) + 0.3 * Math.abs(a.skill - b.skill);
const pickTeam = (box) => CANDS.map((c) => { let best = null, bd = 99; box.forEach((e) => { const x = d(c, e); if (x < bd - 1e-9 || (Math.abs(x - bd) < 1e-9 && !e.good)) { bd = x; best = e; } }); return best.good; });
const mini = (p, w = 46) => `<svg viewBox="-62 -146 124 176" width="${w}" height="${w * 1.42}" aria-hidden="true">${monster(0, 0, 1, { shape: p.shape, col: COLS[p.shape], mouth: p.skill >= 4 ? 'grin' : 'smile' })}${stars(0, 18, p.skill, 11)}</svg>`;

document.head.insertAdjacentHTML('beforeend', `<style>
.cands{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px}
.cand{background:#fff;border-radius:14px;padding:2px 2px 4px;display:flex;flex-direction:column;align-items:center;border:4px solid transparent;position:relative}
.cand.in{border-color:var(--green)}.cand.miss{border-color:var(--orange);border-style:dashed}
.cand em{font-style:normal;font-size:11px;font-weight:900;border-radius:999px;padding:0 6px;color:#fff;position:absolute;top:-6px}
.fair{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;text-align:center;font-size:13px;font-weight:900}
.fair div{background:#fff;border-radius:12px;padding:4px}
.fair i{display:block;height:10px;border-radius:5px;background:var(--lock);overflow:hidden;margin-top:3px}.fair i b{display:block;height:100%;background:var(--green)}
.fairtray{display:flex;gap:4px;overflow-x:auto;background:#FFF8E8;border-radius:14px;padding:4px}
.fairtray button{flex:none;background:#fff;border-radius:12px;border:3px solid transparent;padding:0 2px;display:flex;flex-direction:column;align-items:center;font-size:11px;font-weight:900}
.fairtray button[aria-pressed=true]{border-color:var(--blue)}
</style>`);

const game = (() => {
  let st;
  function render(G) {
    const m = G.main;
    if (st.part === 0) {
      const train = `<div class="card" style="padding:8px"><div class="note">阿芽學的例子</div><div style="display:flex;justify-content:space-around;align-items:center"><div style="text-align:center">${fishB(48)}${fishB(48)}${st.fixed ? fishR(48) : ''}<div class="feed">魚</div></div><div style="text-align:center">${birdR(48)}${birdR(48)}${st.fixed ? birdB(48) : ''}<div class="feed">鳥</div></div></div></div>`;
      const guess = st.fixed ? '魚' : '鳥';
      m.innerHTML = partBar(0, ['暖身：魚和鳥', '球隊選拔']) + train
        + `<div class="card" style="display:flex;align-items:center;gap:12px;padding:10px">${fishR(88)}<div><div class="note">新考題：一條紅色的魚</div><b style="font-size:22px">阿芽猜：${guess}${st.fixed ? ' ✓' : ' ✗'}</b></div></div>`
        + (st.fixed ? '' : st.clue !== 0 ? `<div class="qn">阿芽是被哪個線索騙了？</div><div class="g3">${['顏色', '形狀', '大小'].map((t, i) => `<button class="tile ${st.clue === i ? 'bad' : ''}" data-q="${i}" style="font-size:18px">${t}</button>`).join('')}</div>` : `<button class="btn ghost" id="fix">補一條紅色的魚、一隻藍色的鳥</button>`);
      m.querySelectorAll('[data-q]').forEach((b) => b.onclick = () => { st.clue = +b.dataset.q; G.say(st.clue === 0 ? '對！我看到的魚都是藍色、鳥都是紅色，就學到「紅色就是鳥」這個錯的捷徑。' : '再看看例子：魚都是什麼顏色？鳥呢？', st.clue === 0 ? 'learn' : 'huh'); render(G); });
      const fx = m.querySelector('#fix'); if (fx) fx.onclick = () => { st.fixed = true; G.say('補上不同顏色的例子以後，我知道要看「有沒有鰭和翅膀」，不是看顏色。這次猜對了！', 'yay'); render(G); };
      G.setNext(st.fixed ? '下一部分：球隊選拔' : '找出騙到阿芽的線索', st.fixed, () => { st.part = 1; st.box = BASE.slice(); st.added = new Set(); st.ran = false; G.say('這是我照範例箱選出的球隊。橘色虛線框是被漏掉的好球員。從下面挑例子放進範例箱，我會馬上重新選！', 'think'); render(G); });
      return;
    }
    const team = pickTeam(st.box), shapes = ['round', 'square', 'spiky'];
    const goodBy = (s) => CANDS.filter((c) => c.shape === s && c.skill >= 4), inBy = (s) => CANDS.filter((c, i) => c.shape === s && c.skill >= 4 && team[i]);
    const wrongIn = CANDS.filter((c, i) => team[i] && c.skill < 4).length, fair = shapes.every((s) => inBy(s).length === goodBy(s).length) && !wrongIn;
    st.fair = fair;
    m.innerHTML = partBar(1, ['暖身：魚和鳥', '球隊選拔'])
      + `<div class="cands">${CANDS.map((c, i) => { const g = c.skill >= 4, cls = team[i] ? 'in' : g ? 'miss' : ''; return `<div class="cand ${cls}">${team[i] ? '<em style="background:#2F9E55">入選</em>' : g ? '<em style="background:#FF6B2C">被漏掉</em>' : ''}${mini(c, 52)}</div>`; }).join('')}</div>
      <div class="fair">${shapes.map((s) => `<div>${SH[s]}好球員<br>${inBy(s).length} / ${goodBy(s).length} 入選<i><b style="width:${inBy(s).length / goodBy(s).length * 100}%"></b></i></div>`).join('')}</div>
      <div class="feed" style="${wrongIn ? 'color:#C94F1E' : ''}">${wrongIn ? `有 ${wrongIn} 隻跑得慢的也入選了・` : ''}點下面的例子放進範例箱</div>
      <div class="fairtray" aria-label="可以放進範例箱的例子">${TRAY.map((t) => `<button data-t="${t.id}" aria-pressed="${st.added.has(t.id)}">${mini(t, 34)}${t.good ? '好球員' : '沒入選'}</button>`).join('')}</div>`;
    m.querySelectorAll('[data-t]').forEach((b) => b.onclick = () => {
      const t = TRAY.find((x) => x.id === b.dataset.t);
      if (st.added.has(t.id)) { st.added.delete(t.id); st.box = st.box.filter((x) => x !== t); } else { st.added.add(t.id); st.box = st.box.concat(t); }
      st.tries++;
      const team2 = pickTeam(st.box), miss = shapes.filter((s) => CANDS.some((c, i) => c.shape === s && c.skill >= 4 && !team2[i])), bad = CANDS.filter((c, i) => team2[i] && c.skill < 4).length;
      if (!miss.length && !bad) G.say('公平計量表全滿！每一種形狀的好球員都入選了，跑得慢的也沒有混進來。', 'yay');
      else if (miss.length) G.say(`我重新選了一次。可是${miss.map((s) => SH[s]).join('、')}的好球員還是被漏掉，範例箱裡還缺這種例子！`, 'learn');
      else G.say('好球員都入選了！可是有跑得慢的混進來，範例箱裡也需要「沒入選」的例子。', 'think');
      render(G);
    });
    G.setNext(fair ? '去做小測驗' : '補例子，讓計量表全滿', fair, G.done);
  }
  return {
    start(G) { st = { part: 0, clue: null, fixed: false, tries: 0 }; G.say('我學了藍色的魚和紅色的鳥。考我一條紅色的魚……我猜是「鳥」！咦？', 'huh'); render(G); },
    stat() { return ['補了幾次例子', `${st ? st.tries : 0} 次`]; }
  };
})();

const QUIZ = [
  { q: '阿芽一開始為什麼只選圓形的怪獸？', opts: ['它不喜歡方形怪獸，所以故意不選', '它看過的好球員例子全是圓形的', '圓形怪獸本來就跑得比較快'], a: 1,
    hint: '打開範例箱，以前的好球員長什麼樣子？', why: '對！例子偏向圓形，AI 就學到「圓形才是好球員」的錯誤捷徑。' },
  { q: '怎麼讓 AI 更公平？', opts: ['只給它最多人選的那一種例子', '給它各種不同的例子，並檢查每一種都有被照顧到', '不要再讓它學新例子，免得出錯'], a: 1,
    hint: '公平計量表是在你做了什麼之後才變滿的？', why: '沒錯！給 AI 各種不同的例子，再檢查每一種都有被照顧到。' }
];

LEVELS[11] = {
  no: 11, title: '對每個人都公平', part: '彩色護目鏡',
  tasks: { story: '任務：選出怪獸球隊的好球員', bridge: '暖身和選拔', game: '找出錯的線索，讓選拔變公平', quiz: '選一個答案，答錯可以再試' },
  story: STORY, more: MORE,
  bridge: BRIDGE, bridgeGo: '開始',
  game, quiz: QUIZ,
  doneText: '阿芽戴上了「彩色護目鏡」，能看見每一種顏色和形狀！記得：例子偏向一邊，AI 就會不公平；給它各種例子，並檢查每一種都被照顧到。'
};
})();
