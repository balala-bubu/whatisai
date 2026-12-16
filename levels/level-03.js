/* ===================== 第 3 關：AI 怎麼看圖片 ===================== */
(() => {

const PAL = { r: '#E8443A', g: '#2F9E55', w: '#FFB3AE', y: '#FFD23F', o: '#FF6B2C', b: '#5B9BFF', k: '#15172A', p: '#F7A8CB', t: '#A0582A', d: '#7A4A2A', h: '#FFF1BF', R: '#C9592A' };
const PICS = {
  sun: { n: '太陽', rows: ['................', '.......o........', '..o....o....o...', '...o.......o....', '.....yyyyy......', '....yyyyyyy.....', '...yyyyyyyyy....', 'oo.yyyyyyyyy.oo.', '...yyyyyyyyy....', '...yyyyyyyyy....', '....yyyyyyy.....', '.....yyyyy......', '...o.......o....', '..o....o....o...', '.......o........', '................'] },
  fish: { n: '魚', rows: ['................', '................', '.......bb.......', '......bbbb......', '...bbbbbbbbb..oo', '..bbbbbbbbbbbooo', '.bbkbbbbbbbbbbo.', '.bbbbbbbbbbbbo..', '.bbbbbbbbbbbbbo.', '..bbbbbbbbbbbooo', '...bbbbbbbbb..oo', '......bbbb......', '.......bb.......', '................', '................', '................'] },
  house: { n: '房子', rows: ['.......RR.......', '......RRRR......', '.....RRRRRR.....', '....RRRRRRRR....', '...RRRRRRRRRR...', '..RRRRRRRRRRRR..', '.RRRRRRRRRRRRRR.', '..hhhhhhhhhhhh..', '..hhbbhhhhbbhh..', '..hhbbhhhhbbhh..', '..hhhhhhhhhhhh..', '..hhhhhddhhhhh..', '..hhhhhddhhhhh..', '..hhhhhddhhhhh..', '..hhhhhddhhhhh..', '................'] },
  heart: { n: '愛心', rows: ['................', '................', '...ppp....ppp...', '..ppppp..ppppp..', '.pppppppppppppp.', '.pppppppppppppp.', '.pppppppppppppp.', '..pppppppppppp..', '...pppppppppp...', '....pppppppp....', '.....pppppp.....', '......pppp......', '.......pp.......', '................', '................', '................'] },
  tree: { n: '樹', rows: ['.......gg.......', '......gggg......', '.....gggggg.....', '....gggggggg....', '.....gggggg.....', '....gggggggg....', '...gggggggggg...', '....gggggggg....', '...gggggggggg...', '..gggggggggggg..', '.gggggggggggggg.', '.......tt.......', '.......tt.......', '.......tt.......', '......tttt......', '................'] }
};
const APPLE = ['................', '.......gg.......', '......gg........', '....rrr.rrr.....', '...rrrrrrrrr....', '..rrrrrrrrrrr...', '..rrwrrrrrrrr...', '..rwwrrrrrrrr...', '..rrrrrrrrrrr...', '..rrrrrrrrrrr...', '..rrrrrrrrrrr...', '...rrrrrrrrr....', '....rrrrrrr.....', '.....rrrrr......', '................', '................'];
const KEYS = Object.keys(PICS);
const pix = (rows, x, y, c, bg = null, grid = false) => rows.map((r, j) => [...r].map((ch, i) => (ch === '.' && !bg) ? '' : `<rect x="${x + i * c}" y="${y + j * c}" width="${c}" height="${c}" fill="${ch === '.' ? bg : PAL[ch]}"${grid ? ' stroke="#15172A" stroke-opacity=".25" stroke-width="1"' : ''}/>`).join('')).join('');
const appleArt = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -40 C-50 -70 -96 -30 -86 20 C-78 70 -40 96 0 80 C40 96 78 70 86 20 C96 -30 50 -70 0 -40Z" fill="#E8443A"/><path d="M-50 -20 C-62 0 -60 24 -50 40" stroke="#FFB3AE" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M0 -40 C0 -60 4 -76 14 -86" stroke="#7A4A2A" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M12 -66 C30 -90 60 -86 66 -76 C50 -60 26 -58 12 -66Z" fill="#2F9E55"/></g>`;
/* 把 16×16 縮成 n×n（每塊多數決），給 4×4 的模糊圖用 */
const shrink = (rows, n) => { const k = 16 / n, out = []; for (let j = 0; j < n; j++) { let r = ''; for (let i = 0; i < n; i++) { const cnt = {}; for (let y = 0; y < k; y++) for (let x = 0; x < k; x++) { const ch = rows[j * k + y][i * k + x]; cnt[ch] = (cnt[ch] || 0) + 1; } const best = Object.entries(cnt).sort((a, b) => b[1] - a[1]); r += best[0][0] === '.' && best[1] && best[1][1] >= k * k * 0.3 ? best[1][0] : best[0][0]; } out.push(r); } return out; };

const STORY = [
  { mood: 'happy', text: '今天的任務：搞懂電腦是怎麼「看」圖片的！我先拿一張蘋果照片來研究。',
    svg: `<rect width="400" height="360" fill="#FFF1BF"/>${A('fly', 0, photo(100, 24, 200, 230, '#DCE3FF', appleArt(92, 108, 0.95), -3, '蘋果照片'))}${A('pop', 0.9, label(200, 290, '任務：電腦怎麼看圖片？', '#1D3FE0', '#fff'))}` },
  { mood: 'think', text: '我把照片一直放大、一直放大……咦？邊邊開始變得一格一格的。',
    svg: `<rect width="400" height="360" fill="#DCE3FF"/>${A('pop', 0, appleArt(110, 170, 0.8))}${A('pop', 0.5, '<path d="M190 170 h40" stroke="#15172A" stroke-width="6" stroke-linecap="round"/><path d="M222 158 l14 12 -14 12" fill="none" stroke="#15172A" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>')}${A('pop', 0.9, `<rect x="248" y="70" width="140" height="200" rx="16" fill="#fff"/><g clip-path="url(#zc)"><clipPath id="zc"><rect x="256" y="78" width="124" height="184" rx="10"/></clipPath>${pix(APPLE.slice(3, 12).map((r) => r.slice(1, 8)), 256, 78, 20, '#DCE3FF', true)}</g>`)}${A('pop', 1.4, label(200, 296, '放大、再放大', '#fff', '#15172A'))}` },
  { mood: 'learn', count: 1000000, text: '放到最大，圖片原來是很多小方塊，叫作「像素」。一張手機照片，可能有上百萬個像素！',
    svg: `<rect width="400" height="360" fill="#FCDDEB"/>${A('pop', 0, `<rect x="72" y="20" width="256" height="256" rx="12" fill="#fff"/>${pix(APPLE, 80, 28, 15, '#F3F3F1', true)}`)}${ring(110, 135, 22, 0.6)}${A('pop', 1.1, label(110, 92, '1 格 = 1 個像素', '#1D3FE0', '#fff', 17))}${label(200, 290, '上百萬個像素', '#15172A', '#fff').replace('上百萬', '<tspan id="cnt">0</tspan> ')}` },
  { mood: 'yay', text: '我看到的不是蘋果，是很多紅色方塊排成圓形，上面有一點綠色。我從顏色和形狀的規律，認出它是蘋果！',
    svg: `<rect width="400" height="360" fill="#F3F3F1"/>${pix(APPLE, 72, 16, 16, null, true)}${ring(200, 150, 92, 0.3)}${ring(206, 44, 22, 1.0)}${A('pop', 1.4, label(110, 220, '紅色圓形', '#fff', '#15172A', 18))}${A('pop', 1.7, label(300, 30, '一點綠色', '#fff', '#15172A', 18))}${A('pop', 2.2, label(200, 290, '我猜：是蘋果！', '#2F9E55', '#fff'))}` },
  { mood: 'huh', text: '可是如果像素太少，只剩 16 格……這是蘋果？番茄？還是紅色的球？我就不確定了。',
    svg: `<rect width="400" height="360" fill="#F3F3F1"/>${A('pop', 0, `<rect x="110" y="16" width="180" height="180" rx="12" fill="#fff"/>${pix(shrink(APPLE, 4), 118, 24, 41, '#F3F3F1', true)}`)}${['蘋果？', '番茄？', '紅色的球？'].map((t, i) => A('pop', 0.8 + i * 0.4, label(70 + i * 130, 220, t, '#fff', '#15172A', 18))).join('')}${A('pop', 2.2, label(200, 290, '像素太少，猜不準', '#15172A', '#fff'))}` },
  { mood: 'happy', text: '像素太少，細節就不見了，我很容易猜錯；像素夠多，形狀和顏色才看得清楚。AI 就是從像素的顏色和形狀裡找規律！',
    svg: `<rect width="400" height="360" fill="#DCE3FF"/>${A('pop', 0, `<rect x="16" y="40" width="112" height="112" rx="10" fill="#fff"/>${pix(shrink(APPLE, 4), 22, 46, 25, '#F3F3F1', true)}<text x="72" y="182" text-anchor="middle" font-size="18" font-weight="900">16 格</text>`)}${A('pop', 0.5, `<rect x="144" y="40" width="112" height="112" rx="10" fill="#fff"/>${pix(shrink(APPLE, 8), 150, 46, 12.5, '#F3F3F1', true)}<text x="200" y="182" text-anchor="middle" font-size="18" font-weight="900">64 格</text>`)}${A('pop', 1.0, `<rect x="272" y="40" width="112" height="112" rx="10" fill="#fff"/>${pix(APPLE, 278, 46, 6.25, '#F3F3F1')}<text x="328" y="182" text-anchor="middle" font-size="18" font-weight="900">256 格</text>`)}${A('pop', 1.6, label(200, 216, '像素太少：看不出來', '#1D3FE0', '#fff'))}${A('pop', 2.0, label(200, 280, '像素夠多：看得清楚', '#2F9E55', '#fff'))}` }
];
const MORE = '<b>想知道更多</b><br>每個像素的顏色，在電腦裡其實是<b>一組數字</b>：紅色有多少、綠色有多少、藍色有多少。所以對 AI 來說，一張照片就是一大串數字！<br>現在有些 AI 可以同時<b>看圖、聽聲音、讀文字</b>，這叫「多模態」。<br>還有一件有趣的事：像素也不是越多越好。很多 AI 看照片之前，會先把照片<b>縮小</b>，只要形狀和顏色看得清楚就夠了，這樣算得比較快。';
const BRIDGE = [
  { mood: 'happy', text: '換你來挑戰！圖片會從少少的像素慢慢變清楚，看看 AI 猜測的機率有什麼變化，選出正確答案！玩完再換你畫圖給我猜。',
    svg: () => `<rect width="400" height="360" fill="#FFF1BF"/>${A('pop', 0, `<rect x="100" y="24" width="200" height="200" rx="12" fill="#2A2D45"/>${pix(PICS.fish.rows.map((r, j) => [...r].map((c, i) => ((i * 7 + j * 11) % 5 < 2 ? c : '.')).join('')), 108, 32, 11.5, '#3C4060')}`)}${A('pop', 0.6, say2(110, 262, '我來猜！'))}${A('pop', 1.0, say2(290, 262, '我也要猜！'))}${A('pop', 1.4, label(200, 300, '比賽：誰先猜到？', '#1D3FE0', '#fff'))}` }
];

/* ---- 遊戲：像素大揭秘 ----
   阿芽的「眼睛」：比對露出來的像素跟每種圖的規律有多像（真的在瀏覽器裡算） */
const ON = {}; KEYS.forEach((k) => { ON[k] = PICS[k].rows.join('').split('').map((c) => (c === '.' ? 0 : 1)); });
function revealScores(target, shown) {
  const t = ON[target], out = {};
  KEYS.forEach((k) => { let same = 0; shown.forEach((i) => { if (ON[k][i] === t[i]) same++; }); out[k] = shown.length ? same / shown.length : 0; });
  return out;
}
/* 畫圖辨識：先把格子模糊一點，再算跟每種圖有多像（餘弦相似度） */
function down(bits, n) { if (n === 16) return bits.slice(); const k = 16 / n, o = []; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { let s = 0; for (let y = 0; y < k; y++) for (let x = 0; x < k; x++) s += bits[(j * k + y) * 16 + i * k + x]; o.push(s >= (k * k) / 2 ? 1 : 0); } return o; }
function blur(b, n) { const o = []; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { let s = 0; for (let y = -1; y <= 1; y++) for (let x = -1; x <= 1; x++) { const X = i + x, Y = j + y; if (X >= 0 && Y >= 0 && X < n && Y < n) s += b[Y * n + X] * (x || y ? 0.5 : 1); } o.push(s); } return o; }
function cos(a, b) { let d = 0, x = 0, y = 0; a.forEach((v, i) => { d += v * b[i]; x += v * v; y += b[i] * b[i]; }); return x && y ? d / Math.sqrt(x * y) : 0; }
function drawScores(bits, n) { const me = blur(bits, n), out = {}; KEYS.forEach((k) => { out[k] = cos(me, blur(down(ON[k], n), n)); }); return out; }
const toPct = (sc) => { const v = KEYS.map((k) => Math.pow(Math.max(sc[k], 0.001), 8)), s = v.reduce((a, b) => a + b, 0); const o = {}; KEYS.forEach((k, i) => { o[k] = Math.round(v[i] / s * 100); }); return o; };
const barsHTML = (pct, k = 3) => `<div class="bars">${KEYS.slice().sort((a, b) => pct[b] - pct[a]).slice(0, k).map((k, i) => `<div class="bar ${i ? '' : 'top'}"><span>${PICS[k].n}</span><i><b style="width:${pct[k]}%"></b></i><span>${pct[k]}%</span></div>`).join('')}</div>`;

document.head.insertAdjacentHTML('beforeend', `<style>
.pgrid{display:grid;background:#2A2D45;border-radius:14px;padding:6px;gap:1px;touch-action:none;margin:0 auto;width:100%;max-width:236px;aspect-ratio:1}
.pgrid i{background:#3C4060;border-radius:2px}
.pgrid.draw{background:#C9CBD3}.pgrid.draw i{background:#fff}
.pgrid.draw i.on{background:var(--blue)}
</style>`);

const game = (() => {
  let st, timer = 0;
  const ROUNDS = 3;
  function stopT() { clearInterval(timer); timer = 0; }
  function newRound(G) {
    stopT();
    const target = st.order[st.round];
    Object.assign(st, { target, shown: [], left: shuffle([...Array(256).keys()]), ayaSaid: null, wrong: new Set(), over: false });
    G.say('圖片要開始露出來囉！你猜到就按下面的答案。', 'think');
    timer = setInterval(() => tick(G), 2000); tick(G);
  }
  function tick(G) {
    if (st.over || !st.main.isConnected) { stopT(); return; }
    for (let i = 0; i < 12 && st.left.length; i++) st.shown.push(st.left.pop());
    const sc = revealScores(st.target, st.shown), pct = toPct(sc), top = KEYS.slice().sort((a, b) => sc[b] - sc[a]);
    st.pct = pct;
    if (!st.ayaSaid && st.shown.length >= 36 && sc[top[0]] >= 0.92 && sc[top[0]] - sc[top[1]] >= 0.07) {
      st.ayaSaid = top[0];
      G.say(`我看了 ${st.shown.length} 個像素，我猜是「${PICS[top[0]].n}」！你呢？`, 'yay');
    }
    if (!st.left.length) endRound(G, null);
    render(G);
  }
  function endRound(G, kidWon) {
    st.over = true; stopT();
    st.shown = [...Array(256).keys()];
    if (kidWon) st.kid++; else if (st.ayaSaid === st.target) st.aya++;
  }
  function pickReveal(G, k) {
    if (st.over) return;
    if (k === st.target) {
      const ayaFirst = st.ayaSaid === st.target;
      endRound(G, !ayaFirst);
      G.say(ayaFirst ? `答對了！不過我比你早一點點猜到，我只看了一部分像素就找到規律。` : `你先猜到了！答案是「${PICS[k].n}」。你只看了 ${st.shownBefore || '一些'} 個像素就認出來，好厲害！`, ayaFirst ? 'happy' : 'yay');
    } else { st.wrong.add(k); G.say(`不是「${PICS[k].n}」喔，像素還不夠多，再等一下看清楚一點。`, 'huh'); }
    render(G);
  }
  function render(G) {
    const m = G.main; st.main = m;
    if (st.phase === 'reveal') {
      const on = new Set(st.shown), rows = PICS[st.target].rows.join('');
      st.shownBefore = st.shown.length;
      m.innerHTML = partBar(0, ['猜圖比賽', '畫給阿芽猜'])
        + `<div class="gamehead"><span>第 ${st.round + 1} / ${ROUNDS} 張</span><div class="meter"><i style="width:${st.shown.length / 256 * 100}%"></i></div><span>${st.shown.length} 格</span></div>
        <div class="pgrid" style="grid-template-columns:repeat(16,1fr)" aria-label="露出了 ${st.shown.length} 個像素">${[...rows].map((c, i) => `<i${on.has(i) ? ` style="background:${c === '.' ? '#F3F3F1' : PAL[c]}"` : ''}></i>`).join('')}</div>
        <div class="g3" style="grid-template-columns:repeat(5,minmax(0,1fr));gap:5px">${KEYS.map((k) => `<button class="tile ${st.over && k === st.target ? 'ok' : ''}" data-k="${k}" ${st.wrong.has(k) || st.over ? 'disabled' : ''} style="min-height:48px;font-size:16px">${PICS[k].n}</button>`).join('')}</div>
        <div class="card" style="padding:10px 14px"><div class="note" style="margin-bottom:4px">阿芽的把握度</div>${barsHTML(st.pct || toPct(revealScores(st.target, [])))}</div>`;
      m.querySelectorAll('[data-k]').forEach((b) => b.onclick = () => pickReveal(G, b.dataset.k));
      const last = st.round === ROUNDS - 1;
      G.setNext(st.over ? (last ? '換你畫圖給阿芽猜' : '下一張') : '猜到就點上面的答案', st.over, () => { if (last) { st.phase = 'draw'; st.n = 8; st.bits = Array(64).fill(0); st.guess = null; st.subject = null; st.color = 1; G.say('換你畫！先選你想畫什麼，再開始畫，最後讓我猜猜看。', 'think'); render(G); } else { st.round++; newRound(G); render(G); } });
      return;
    }
    const n = st.n;
    if (!st.subject) {
      m.innerHTML = partBar(1, ['猜圖比賽', '畫給阿芽猜'])
        + `<div class="card" style="padding:12px 14px"><div class="note" style="margin-bottom:8px">第 1 步：選一個你想畫的東西</div><div class="g3" style="grid-template-columns:repeat(5,minmax(0,1fr));gap:5px">${KEYS.map((k) => `<button class="tile" data-sub="${k}" style="min-height:48px;font-size:16px">${PICS[k].n}</button>`).join('')}</div></div>`;
      m.querySelectorAll('[data-sub]').forEach((b) => b.onclick = () => { st.subject = b.dataset.sub; G.say(`你選了「${PICS[st.subject].n}」！先在 8×8 的大格子上畫畫看，可以換顏色，畫錯就用橡皮擦。畫好按「阿芽猜猜看」，我不會偷看答案喔！`, 'think'); render(G); });
      G.setNext('先選要畫什麼', false, () => {});
      return;
    }
    const COLORS = ['', '#15172A', '#E8443A', '#FF6B2C', '#FFD23F', '#2F9E55', '#5B9BFF', '#8E5BD8', '#7A4A2A'], CN = ['', '黑', '紅', '橘', '黃', '綠', '藍', '紫', '咖啡'], LIGHT = new Set([4]);
    m.innerHTML = partBar(1, ['猜圖比賽', '畫給阿芽猜'])
      + `<div class="gamehead" style="font-size:15px"><span>畫「${PICS[st.subject].n}」· ${n}×${n} 格子</span><span style="flex:1"></span><button class="small" id="clr" style="min-height:40px;padding:4px 12px">擦掉重畫</button></div>
      <div style="display:flex;flex-wrap:wrap;gap:5px;justify-content:center;margin:0 0 8px">${[1, 2, 3, 4, 5, 6, 7, 8].map((i) => `<button data-col="${i}" aria-label="${CN[i]}色" aria-pressed="${st.color === i}" style="min-height:40px;min-width:44px;padding:0 6px;border-radius:12px;font-weight:900;font-size:14px;background:${COLORS[i]};color:${LIGHT.has(i) ? '#15172A' : '#fff'};border:3px solid ${st.color === i ? (i === 1 ? '#FFD23F' : '#15172A') : 'transparent'};box-shadow:${st.color === i ? '0 0 0 2px #fff inset' : 'none'}">${CN[i]}</button>`).join('')}<button data-col="0" aria-label="橡皮擦" aria-pressed="${st.color === 0}" style="min-height:40px;min-width:56px;padding:0 6px;border-radius:12px;font-weight:900;font-size:14px;background:#fff;color:#15172A;border:3px solid ${st.color === 0 ? '#15172A' : '#C9CBD3'}">橡皮擦</button></div>
      <div class="pgrid draw" id="pg" style="grid-template-columns:repeat(${n},1fr)">${st.bits.map((b, i) => `<i data-i="${i}" class="${b ? 'on' : ''}"${b ? ` style="background:${COLORS[b]}"` : ''}></i>`).join('')}</div>
      ${st.guess ? `<div class="card" style="padding:10px 14px">${barsHTML(st.guess, 2)}${n === 16 && st.sure[8] != null ? `<div class="note" style="margin-top:6px">阿芽認出「${PICS[st.subject].n}」的把握度：8×8 時 <b>${st.sure[8]}%</b> → 16×16 時 <b>${st.sure[16]}%</b></div>` : ''}</div>`
        : `<button class="btn ghost" id="guess">阿芽猜猜看</button>`}`;
    m.querySelectorAll('[data-col]').forEach((b) => b.onclick = () => { st.color = +b.dataset.col; render(G); });
    const pg = m.querySelector('#pg'); let painting = false, val = 1;
    const paint = (e) => { const el = document.elementFromPoint(e.clientX, e.clientY); if (el && el.parentNode === pg && el.dataset.i) { const i = +el.dataset.i; if (st.bits[i] !== val) { st.bits[i] = val; el.classList.toggle('on', !!val); el.style.background = val ? COLORS[val] : ''; } } };
    pg.onpointerdown = (e) => { const el = e.target; if (!el.dataset.i) return; painting = true; val = (!st.color || st.bits[+el.dataset.i] === st.color) ? 0 : st.color; pg.setPointerCapture(e.pointerId); paint(e); if (st.guess) { st.guess = null; render(G); } };
    pg.onpointermove = (e) => { if (painting) paint(e); };
    pg.onpointerup = pg.onpointercancel = () => { painting = false; };
    m.querySelector('#clr').onclick = () => { st.bits = Array(n * n).fill(0); st.guess = null; render(G); };
    const gb = m.querySelector('#guess');
    if (gb) gb.onclick = () => {
      const cnt = st.bits.filter(Boolean).length;
      if (cnt < (n === 16 ? 12 : 5)) { G.say('格子還太空了，多畫幾格我才看得出來！', 'huh'); return; }
      const ink = st.bits.map((v) => (v ? 1 : 0)); const sc = drawScores(n === 16 ? ink : (() => { const b = Array(256).fill(0); ink.forEach((v, i) => { if (v) { const x = (i % 8) * 2, y = Math.floor(i / 8) * 2; [0, 1].forEach((a) => [0, 1].forEach((c) => { b[(y + a) * 16 + x + c] = 1; })); } }); return b; })(), n);
      st.guess = toPct(sc);
      const top = KEYS.slice().sort((a, b) => st.guess[b] - st.guess[a])[0], real = st.subject, sure = st.guess[top];
      if (!st.done[n]) { st.done[n] = true; if (top === real) st.drawRight++; }
      st.sure[n] = st.guess[real];
      if (n === 8) G.say(top === real ? `我猜是「${PICS[top].n}」，猜對了，不過把握度只有 ${sure}%。格子太少了，我只看得出大概的樣子，很多圖看起來都差不多。按下面，把格子換成 16×16 再畫一次！` : `我猜是「${PICS[top].n}」，可是你畫的是${PICS[real].n}，我猜錯了！格子太少了，我只看得出大概的樣子。按下面，把格子換成 16×16 再畫一次！`, top === real ? 'think' : 'huh');
      else if (top === real) G.say(`格子變多，細節出來了，我就猜對了！認出「${PICS[real].n}」的把握度從 ${st.sure[8]}% 變成 ${st.sure[16]}%。像素越多，我看得越清楚。`, 'yay');
      else G.say(`我猜是「${PICS[top].n}」，還是猜錯了。格子變多了，試試把${PICS[real].n}的細節畫得更清楚，再讓我猜一次！`, 'huh');
      render(G);
    };
    if (n === 8) G.setNext(st.done[8] ? '把格子換成 16×16' : '畫好後，讓阿芽猜猜看', !!st.done[8], () => { st.n = 16; st.bits = Array(256).fill(0); st.guess = null; G.say(`格子變小、變多了，有 256 格！再畫一次同樣的「${PICS[st.subject].n}」，這次可以畫出更多細節，看我會不會更有把握。`, 'think'); render(G); });
    else G.setNext(st.done[16] ? '去做小測驗' : '用 16×16 再畫一次', !!st.done[16], () => { stopT(); G.done(); });
  }
  return {
    start(G) { stopT(); st = { phase: 'reveal', round: 0, order: shuffle(KEYS).slice(0, ROUNDS), kid: 0, aya: 0, done: {}, sure: {}, drawRight: 0 }; st.main = G.main; newRound(G); render(G); },
    stat() { return ['猜圖比賽你贏', `${st ? st.kid : 0} / ${ROUNDS}`]; }
  };
})();

const QUIZ = [
  { q: '電腦裡的圖片是由什麼組成的？', opts: ['很多叫作「像素」的小色塊', '很多條細細的線，一條一條連起來', '一張一張縮得很小的真實照片'], a: 0,
    hint: '想想阿芽把蘋果照片放大之後，看到了什麼？', why: '對！數位圖片是由很多叫作像素的小色塊組成的。' },
  { q: '圖片的像素太少時，AI 會怎麼樣？', opts: ['會猜得更準，因為看到的東西比較簡單', '完全不受影響，因為 AI 比人的眼睛厲害', '比較容易猜錯，因為細節不見了'], a: 2,
    hint: '只剩 16 格的時候，阿芽分得出蘋果和番茄嗎？', why: '沒錯！像素太少，形狀和顏色的細節不見了，AI 就找不到規律，容易猜錯。' }
];

LEVELS[3] = {
  no: 3, title: 'AI 怎麼看圖片', part: '鏡頭眼',
  tasks: { story: '任務：搞懂電腦怎麼看圖片', bridge: '換你來考阿芽', game: '猜圖比賽，再畫圖給阿芽猜', quiz: '選一個答案，答錯可以再試' },
  story: STORY, more: MORE,
  bridge: BRIDGE, bridgeGo: '開始比賽',
  game, quiz: QUIZ,
  doneText: '阿芽裝上了「鏡頭眼」，可以看圖片了！記得：圖片是很多像素組成的，AI 從像素的顏色和形狀找規律；像素太少、細節不見，就容易猜錯。'
};
})();
