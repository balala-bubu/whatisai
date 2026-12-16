/* ===================== 第 5 關：意思相近的詞住在一起 ===================== */
(() => {

const house = (x, y, t, c, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-40 -2 L0 -36 L40 -2Z" fill="${c}" stroke="#15172A" stroke-width="3" stroke-linejoin="round"/><rect x="-32" y="-4" width="64" height="44" rx="6" fill="#fff" stroke="#15172A" stroke-width="3"/>${pic(t, 0, 18, 38)}<rect x="${-t.length * 9 - 6}" y="44" width="${t.length * 18 + 12}" height="22" rx="11" fill="#fff"/><text y="61" text-anchor="middle" font-size="16" font-weight="900" fill="#15172A">${t}</text></g>`;
const town = (anim) => {
  const H = [[60, 70, '貓', '#F7A8CB'], [150, 60, '狗', '#F7A8CB'], [96, 160, '兔子', '#F7A8CB'], [290, 60, '冰箱', '#8FC3FF'], [350, 150, '電視', '#8FC3FF'], [230, 210, '蘋果', '#FFD23F'], [330, 250, '香蕉', '#FFD23F']];
  return `<rect width="400" height="360" fill="#DFF3E6"/><path d="M0 200 C120 170 220 300 400 210" stroke="#fff" stroke-width="22" fill="none"/>${H.map(([x, y, t, c], i) => (anim ? A('pop', 0.2 + i * 0.15, house(x, y, t, c)) : house(x, y, t, c))).join('')}`;
};

const STORY = [
  { mood: 'happy', text: '今天的任務：搞懂哪些詞的意思很像！切好的詞語積木，被送到了「詞語小鎮」。',
    svg: `${town(true)}${A('pop', 1.4, label(200, 296, '任務：哪些詞意思很像？', '#1D3FE0', '#fff'))}` },
  { mood: 'think', text: '在小鎮裡，每個詞都有自己的房子。「貓」住在「狗」的隔壁，「冰箱」住在很遠的另一區。',
    svg: `${town(false)}${ring(110, 96, 70, 0.3)}${ring(316, 126, 60, 1.0)}${A('pop', 1.6, label(110, 190, '鄰居', '#fff', '#15172A', 18))}${A('pop', 1.9, label(316, 10, '住很遠', '#fff', '#15172A', 18))}` },
  { mood: 'learn', text: '我沒有查字典喔！我是讀了很多句子：「我家養了一隻貓」「我家養了一隻狗」……貓和狗常常出現在很像的句子裡。',
    svg: `<rect width="400" height="360" fill="#FFF1BF"/>${['貓', '狗'].map((w, i) => A('fly', 0.2 + i * 0.5, `<g transform="translate(20 ${50 + i * 90})"><rect width="360" height="64" rx="14" fill="#fff" stroke="#15172A" stroke-width="3"/><text x="24" y="42" font-size="26" font-weight="900">我家養了一隻</text><rect x="196" y="10" width="64" height="44" rx="10" fill="#F7A8CB" stroke="#15172A" stroke-width="3"/><text x="228" y="42" text-anchor="middle" font-size="26" font-weight="900">${w}</text></g>`)).join('')}${A('pop', 1.4, '<path d="M30 238 h340" stroke="#15172A" stroke-width="3" stroke-dasharray="4 8"/>')}${A('pop', 1.6, label(200, 262, '前面的詞一樣 → 鄰居', '#1D3FE0', '#fff', 20))}` },
  { mood: 'yay', text: '我也常看到「我家養了一隻兔子」。所以我猜：「兔子」也住在貓和狗附近！猜對了。',
    svg: `<rect width="400" height="360" fill="#F3F3F1"/>${A('fly', 0, `<g transform="translate(20 30)"><rect width="360" height="64" rx="14" fill="#fff" stroke="#15172A" stroke-width="3"/><text x="24" y="42" font-size="26" font-weight="900">我家養了一隻</text><rect x="196" y="10" width="90" height="44" rx="10" fill="#F7A8CB" stroke="#15172A" stroke-width="3"/><text x="241" y="42" text-anchor="middle" font-size="26" font-weight="900">兔子</text></g>`)}${A('pop', 0.6, house(110, 170, '貓', '#F7A8CB'))}${A('pop', 0.8, house(200, 170, '狗', '#F7A8CB'))}${A('pop', 1.2, house(290, 170, '兔子', '#F7A8CB'))}${ring(290, 182, 50, 1.4)}${A('pop', 2.0, label(200, 270, '兔子住進來！猜對了', '#2F9E55', '#fff'))}` },
  { mood: 'huh', text: '可是「蘋果」有點麻煩：「蘋果很好吃」和「蘋果出了新手機」，同一個詞，意思不一樣！我差點把它搬到手機旁邊。',
    svg: `<rect width="400" height="360" fill="#F3F3F1"/>${A('fly', 0, '<g transform="translate(16 26)"><rect width="368" height="56" rx="14" fill="#fff" stroke="#15172A" stroke-width="3"/><text x="184" y="38" text-anchor="middle" font-size="24" font-weight="900">蘋果很好吃</text></g>')}${A('fly', 0.4, '<g transform="translate(16 96)"><rect width="368" height="56" rx="14" fill="#fff" stroke="#15172A" stroke-width="3"/><text x="184" y="38" text-anchor="middle" font-size="24" font-weight="900">蘋果出了新手機</text></g>')}${A('pop', 1.0, house(90, 230, '香蕉', '#FFD23F'))}${A('pop', 1.2, house(310, 230, '手機', '#8FC3FF'))}${A('wig', 1.6, house(200, 220, '蘋果', '#FFD23F'))}${A('pop', 2.0, label(200, 286, '同一個詞，兩種意思', '#15172A', '#fff'))}` },
  { mood: 'happy', text: 'AI 腦中有一張好大的「詞語地圖」，意思相近的詞住得近。它是看一個詞常常和哪些詞一起出現，才知道誰是鄰居。',
    svg: `${town(false)}<rect width="400" height="360" fill="#fff" opacity=".35"/>${A('pop', 0.3, label(200, 220, '意思相近 → 住得近', '#1D3FE0', '#fff'))}${A('pop', 0.8, label(200, 284, '看「常常和誰一起出現」', '#2F9E55', '#fff', 20))}` }
];
const MORE = '<b>想知道更多</b><br>這張地圖在 AI 裡面其實是<b>一串數字</b>，就像房子的地址，叫作「<b>詞向量</b>」。地址很近的詞，意思就很像。<br>同一個詞在不同句子裡，意思可能不同，像「蘋果很好吃」和「蘋果出了新手機」。新的 AI 會看前後的句子，幫同一個詞換到不同的地址。';
const BRIDGE = [
  { mood: 'happy', text: '換你當小鎮規劃師！把 12 個詞分到 4 個區，意思像的住在一起。分好以後，看看我自己算出來的地圖！',
    svg: () => `<rect width="400" height="360" fill="#FFF1BF"/>${[['#FCDDEB', 20, 30], ['#DCE3FF', 206, 30], ['#FFF1BF', 20, 160], ['#DFF3E6', 206, 160]].map(([c, x, y], i) => A('pop', i * 0.2, `<rect x="${x}" y="${y}" width="174" height="116" rx="18" fill="${c}" stroke="#15172A" stroke-width="3"/><text x="${x + 87}" y="${y + 66}" text-anchor="middle" font-size="22" font-weight="900" fill="#5A5E70">${'ABCD'[i]} 區</text>`)).join('')}${A('pop', 1.0, label(200, 296, '12 個詞，分到 4 區', '#1D3FE0', '#fff'))}` }
];

/* ---- 阿芽的詞語地圖：從小小的句子庫算出「常常一起出現」的次數，再畫成 2D 地圖（真的在瀏覽器裡算） ---- */
const WORDS = ['貓', '狗', '兔子', '蘋果', '香蕉', '西瓜', '公車', '火車', '腳踏車', '冰箱', '電視', '洗衣機'];
const CORPUS = `我家 養 了 一隻 貓|貓 會 喵喵 叫|我家 養 了 一隻 狗|狗 會 汪汪 叫|我家 養 了 一隻 兔子|兔子 很 可愛|貓 和 狗 都 很 可愛|兔子 喜歡 吃 紅蘿蔔|狗 喜歡 在 公園 跑|貓 的 毛 很 軟|兔子 的 毛 很 軟|狗 的 毛 很 軟|幫 貓 洗澡|幫 狗 洗澡
我 喜歡 吃 蘋果|我 喜歡 吃 香蕉|我 喜歡 吃 西瓜|香蕉 很 甜|西瓜 很 甜|蘋果 很 甜|媽媽 買 了 一顆 西瓜|媽媽 買 了 一顆 蘋果|媽媽 買 了 一串 香蕉|把 蘋果 切 開|把 西瓜 切 開|香蕉 是 黃色 的 水果|蘋果 是 紅色 的 水果|西瓜 是 夏天 的 水果
我 坐 公車 去 上學|我們 坐 火車 去 旅行|我 騎 腳踏車 去 公園|公車 跑 得 很 快|火車 跑 得 很 快|腳踏車 騎 得 很 快|在 車站 等 公車|在 車站 等 火車|爸爸 騎 腳踏車 上班|爸爸 坐 公車 上班|火車 開 進 車站
冰箱 要 插電|電視 要 插電|洗衣機 要 插電|打開 冰箱 拿 飲料|打開 電視 看 卡通|打開 洗衣機 洗 衣服|家裡 的 冰箱 壞 了|家裡 的 電視 壞 了|家裡 的 洗衣機 壞 了|請 師傅 修 冰箱|請 師傅 修 洗衣機|買 了 新 的 電視`.split(/[|\n]/).map((s) => s.trim().split(' '));
const CTX = [...new Set(CORPUS.flat())];
const VEC = {};
WORDS.forEach((w) => { const v = CTX.map(() => 0); CORPUS.forEach((s) => { if (s.includes(w)) s.forEach((c) => { if (c !== w) v[CTX.indexOf(c)]++; }); }); const n = Math.hypot(...v) || 1; VEC[w] = v.map((x) => x / n); });
const sim = (a, b) => VEC[a].reduce((s, x, i) => s + x * VEC[b][i], 0);
/* 把相似度變成 2D 地圖：越像的詞，目標距離越短，讓點慢慢移到最合適的位置（類似 MDS） */
const MAP = (() => {
  const n = WORDS.length, T = WORDS.map((a) => WORDS.map((b) => Math.pow(1 - sim(a, b), 0.6)));
  let P = WORDS.map((_, i) => [Math.cos(i / n * Math.PI * 2 + i * 0.37), Math.sin(i / n * Math.PI * 2 + i * 0.37)]);
  for (let it = 0; it < 900; it++) {
    const lr = 0.05 * (1 - it / 1000);
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { if (i === j) continue;
      const dx = P[i][0] - P[j][0], dy = P[i][1] - P[j][1], d = Math.hypot(dx, dy) || 1e-3, g = (d - T[i][j]) / d;
      P[i][0] -= lr * g * dx; P[i][1] -= lr * g * dy; }
  }
  const xs = P.map((p) => p[0]), ys = P.map((p) => p[1]), mnx = Math.min(...xs), mxx = Math.max(...xs), mny = Math.min(...ys), mxy = Math.max(...ys);
  const Q = P.map((p) => [40 + (p[0] - mnx) / (mxx - mnx || 1) * 280, 30 + (p[1] - mny) / (mxy - mny || 1) * 150]);
  for (let it = 0; it < 400; it++) for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {   // 名字不要疊在一起
    const dx = Q[j][0] - Q[i][0], dy = Q[j][1] - Q[i][1];
    if (Math.abs(dx) < 60 && Math.abs(dy) < 50) { const px = (60 - Math.abs(dx)) / 2, py = (50 - Math.abs(dy)) / 2;
      if (px < py) { const sx = dx < 0 ? -1 : 1; Q[i][0] -= sx * px * 0.5; Q[j][0] += sx * px * 0.5; } else { const sy = dy < 0 ? -1 : 1; Q[i][1] -= sy * py * 0.5; Q[j][1] += sy * py * 0.5; } }
  }
  const out = {}; WORDS.forEach((w, i) => { out[w] = [Math.max(30, Math.min(330, Q[i][0])), Math.max(24, Math.min(190, Q[i][1]))]; });
  return out;
})();
/* 阿芽自己分 4 區：一直把最像的兩群合起來，合到剩 4 群 */
const CLUSTER = (() => {
  let g = WORDS.map((w) => [w]);
  const link = (A2, B2) => { let s = 0; A2.forEach((a) => B2.forEach((b) => { s += sim(a, b); })); return s / (A2.length * B2.length); };
  while (g.length > 4) { let best = [-9, 0, 1]; for (let i = 0; i < g.length; i++) for (let j = i + 1; j < g.length; j++) { const l = link(g[i], g[j]); if (l > best[0]) best = [l, i, j]; } g[best[1]] = g[best[1]].concat(g[best[2]]); g.splice(best[2], 1); }
  const out = {}; g.forEach((grp, i) => grp.forEach((w) => { out[w] = i; })); return out;
})();
const CCOL = ['#F7A8CB', '#FFD23F', '#8FC3FF', '#7EE2A8'];
const ZONES = [['A 區', '#FCDDEB'], ['B 區', '#DCE3FF'], ['C 區', '#FFF1BF'], ['D 區', '#DFF3E6']];
/* 填空：每個詞跟「我家、養、了、一隻」一起出現幾次 */
const FILL = ['我家', '養', '一隻'];
const fit = (w) => CORPUS.filter((s) => s.includes(w)).reduce((a, s) => a + FILL.filter((c) => s.includes(c)).length, 0);
const FIT_OK = new Set(WORDS.filter((w) => fit(w) > 0));

document.head.insertAdjacentHTML('beforeend', `<style>
.zones{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.zone{border-radius:18px;padding:8px;min-height:92px;border:3px solid transparent;display:flex;flex-direction:column;gap:4px;align-items:flex-start;text-align:left}
.zone.can{border-color:var(--blue);border-style:dashed}
.zone b{font-size:14px;color:var(--muted)}
.zone .chips .chip{padding:2px 8px 2px 4px;min-height:40px;font-size:15px}
.chip.pic{display:inline-flex;align-items:center;gap:2px;padding:2px 10px 2px 4px}
.tray{background:#fff;border-radius:18px;padding:8px;min-height:60px}
.mapc{background:#DFF3E6;border-radius:20px;overflow:hidden}
.mapc svg{display:block;width:100%;height:auto}
</style>`);

const game = (() => {
  let st;
  function mapSVG(hi) {
    return `<svg viewBox="0 0 360 210" role="img" aria-label="阿芽的詞語地圖">${WORDS.map((w) => { const [x, y] = MAP[w], c = CCOL[CLUSTER[w]], on = hi && hi.has(w); return `<g transform="translate(${x} ${y})">${on ? '<circle r="24" fill="none" stroke="#1D3FE0" stroke-width="5"/>' : ''}<circle r="19" fill="${c}" opacity=".55"/>${pic(w, 0, 0, 30)}<text y="31" text-anchor="middle" font-size="${w.length > 2 ? 14 : 16}" font-weight="900" fill="#15172A" paint-order="stroke" stroke="#DFF3E6" stroke-width="4">${w}</text></g>`; }).join('')}</svg>`;
  }
  function render(G) {
    const m = G.main;
    if (st.part === 0) {
      const left = WORDS.filter((w) => st.place[w] == null);
      m.innerHTML = partBar(0, ['分一分', '阿芽的地圖', '填空挑戰'])
        + `<div class="tray"><div class="note" style="margin-bottom:4px">${st.sel ? `把「${st.sel}」放到哪一區？點一個區。` : left.length ? '先點一個詞，再點要放的區（點區裡的詞可以拿回來）' : '12 個詞都住好了！'}</div><div class="chips">${left.map((w) => `<button class="chip pic" data-w="${w}" aria-pressed="${st.sel === w}">${picon(w, 30)}${w}</button>`).join('')}</div></div>
        <div class="zones">${ZONES.map(([n, c], z) => `<div class="zone ${st.sel ? 'can' : ''}" data-z="${z}" style="background:${c}" role="button" tabindex="0" aria-label="${n}"><b>${n}</b><div class="chips">${WORDS.filter((w) => st.place[w] === z).map((w) => `<button class="chip pic" data-back="${w}">${picon(w, 26)}${w}</button>`).join('')}</div></div>`).join('')}</div>`;
      m.querySelectorAll('[data-w]').forEach((b) => b.onclick = () => { st.sel = st.sel === b.dataset.w ? null : b.dataset.w; render(G); });
      m.querySelectorAll('[data-back]').forEach((b) => b.onclick = (e) => { e.stopPropagation(); if (st.sel) { st.place[st.sel] = st.place[b.dataset.back]; st.sel = null; } else delete st.place[b.dataset.back]; render(G); });
      m.querySelectorAll('[data-z]').forEach((d) => d.onclick = () => { if (!st.sel) return; const w = st.sel; st.place[w] = +d.dataset.z; st.sel = null; const mates = WORDS.filter((x) => x !== w && st.place[x] === +d.dataset.z); G.say(mates.length ? `「${w}」搬進${ZONES[+d.dataset.z][0]}，和「${mates.join('、')}」當鄰居。` : `「${w}」搬進${ZONES[+d.dataset.z][0]}！`, 'happy'); render(G); });
      G.setNext(left.length ? `還有 ${left.length} 個詞沒地方住` : '看看阿芽的地圖', !left.length, () => { st.part = 1; score(G); render(G); });
      return;
    }
    if (st.part === 1) {
      m.innerHTML = partBar(1, ['分一分', '阿芽的地圖', '填空挑戰'])
        + `<div class="mapc">${mapSVG()}</div>
        <div class="card" style="padding:10px 14px"><b>你的分法</b><div class="chips" style="margin-top:6px">${ZONES.map(([n, c], z) => `<span class="chip" style="background:${c};border-color:${c};font-size:14px">${WORDS.filter((w) => st.place[w] === z).join('、') || '（空）'}</span>`).join('')}</div>
        <div class="feed" style="margin-top:8px">住在一起的 ${st.pairs} 對鄰居裡，有 <b style="color:#1D3FE0">${st.same}</b> 對阿芽也覺得是鄰居</div></div>`;
      G.setNext('下一部分：填空挑戰', true, () => { st.part = 2; G.say('最後一關：「我家養了一隻＿＿」，哪些詞可以填進去？可以選很多個。', 'think'); render(G); });
      return;
    }
    const ok = st.checked && st.wrongFill === 0;
    m.innerHTML = partBar(2, ['分一分', '阿芽的地圖', '填空挑戰'])
      + `<div class="card" style="padding:10px;display:flex;align-items:center;justify-content:center;gap:8px;font-size:24px;font-weight:900">${picon('房子', 44)}我家養了一隻<span style="color:#1D3FE0">${ok ? [...FIT_OK].map((w) => picon(w, 34)).join('') : '＿＿'}</span></div>
      <div class="chips" style="justify-content:center">${WORDS.map((w) => `<button class="chip pic ${st.checked && st.fill.has(w) ? (FIT_OK.has(w) ? 'ok' : 'bad') : ''}" data-f="${w}" aria-pressed="${st.fill.has(w)}" ${ok ? 'disabled' : ''}>${picon(w, 26)}${w}</button>`).join('')}</div>
      ${ok ? `<div class="mapc">${mapSVG(FIT_OK)}</div>` : `<button class="btn ghost" id="chk" ${st.fill.size ? '' : 'disabled'}>對答案</button>`}`;
    m.querySelectorAll('[data-f]').forEach((b) => b.onclick = () => { const w = b.dataset.f; st.fill.has(w) ? st.fill.delete(w) : st.fill.add(w); st.checked = false; render(G); });
    const c = m.querySelector('#chk');
    if (c) c.onclick = () => {
      st.checked = true; st.wrongFill = [...st.fill].filter((w) => !FIT_OK.has(w)).length; const miss = [...FIT_OK].filter((w) => !st.fill.has(w));
      if (!st.wrongFill && !miss.length) G.say(`全對！在我的地圖上，「${[...FIT_OK].join('、')}」都住在同一區。能填進同一個空格的詞，意思通常很像。`, 'yay');
      else if (st.wrongFill) G.say(`「${[...st.fill].filter((w) => !FIT_OK.has(w)).join('、')}」可以養在家裡嗎？橘框的再想想。`, 'huh');
      else { st.wrongFill = 1; G.say(`還有可以填的詞喔！家裡還可以養什麼？`, 'think'); }
      render(G);
    };
    G.setNext(ok ? '去做小測驗' : '選好按「對答案」', ok, G.done);
  }
  function score(G) {
    let pairs = 0, same = 0;
    for (let i = 0; i < WORDS.length; i++) for (let j = i + 1; j < WORDS.length; j++) { const a = WORDS[i], b = WORDS[j]; if (st.place[a] === st.place[b]) { pairs++; if (CLUSTER[a] === CLUSTER[b]) same++; } }
    st.pairs = pairs; st.same = same;
    const far = WORDS.find((w) => WORDS.some((x) => x !== w && st.place[x] === st.place[w] && CLUSTER[x] !== CLUSTER[w]));
    G.say(same === pairs ? '哇，你的分法跟我的地圖幾乎一樣！同一個顏色的點，就是我覺得的鄰居。' : `我是看句子算出來的：同一個顏色的點是我的鄰居。你把「${far}」放的地方跟我不一樣，你是怎麼想的呢？`, same === pairs ? 'yay' : 'think');
  }
  return {
    start(G) { st = { part: 0, place: {}, sel: null, fill: new Set(), checked: false, wrongFill: 0, pairs: 0, same: 0 }; G.say('先點一個詞，再點一個區。意思像的詞，放在同一區！', 'think'); render(G); },
    stat() { return ['和阿芽一樣的鄰居', `${st ? st.same : 0} / ${st ? st.pairs : 0} 對`]; }
  };
})();

const QUIZ = [
  { q: 'AI 怎麼知道兩個詞的意思很像？', opts: ['翻字典，看兩個詞的解釋像不像', '看它們是不是常常出現在很像的句子裡', '看兩個詞的字長得像不像'], a: 1,
    hint: '阿芽是讀了什麼，才知道貓和狗是鄰居？', why: '對！常常出現在很像的句子裡的詞，意思通常很像，AI 就讓它們住得近。' },
  { q: '在詞語地圖上，「貓」比較靠近「狗」還是「冰箱」？', opts: ['狗', '冰箱，因為它們都是家裡的東西', '一樣近，因為三個都是名詞'], a: 0,
    hint: '「我家養了一隻＿＿」，哪一個可以填進去？', why: '沒錯！貓和狗常常出現在很像的句子裡，所以是鄰居。' }
];

LEVELS[5] = {
  no: 5, title: '意思相近的詞住在一起', part: '天線',
  tasks: { story: '任務：搞懂哪些詞意思很像', bridge: '換你當小鎮規劃師', game: '分一分、看地圖、填空挑戰', quiz: '選一個答案，答錯可以再試' },
  story: STORY, more: MORE,
  bridge: BRIDGE, bridgeGo: '開始規劃',
  game, quiz: QUIZ,
  doneText: '阿芽裝上了「天線」，收得到詞語小鎮的地圖了！記得：AI 看詞常常和誰一起出現，把意思相近的詞放在地圖上很近的地方。'
};
})();
