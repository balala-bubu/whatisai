/* ===================== 第 2 關：用例子教 AI ===================== */
(() => {

const RED = '#FF6B2C', BLUE = '#1D3FE0';
const box = (x, y, w, h, c, t) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="20" fill="#fff" stroke="${c}" stroke-width="5"/><rect x="${x + w / 2 - 44}" y="${y - 16}" width="88" height="32" rx="16" fill="${c}"/><text x="${x + w / 2}" y="${y + 7}" text-anchor="middle" font-size="18" font-weight="900" fill="#fff">${t}</text>`;

const STORY = [
  { mood: 'happy', text: '今天的任務：幫老師把毛球怪獸分成「紅隊」和「藍隊」！可是……沒有人告訴我分隊的規則。',
    svg: `<rect width="400" height="360" fill="#DFF3E6"/>
      ${[[70, 150, 'pink', 1, true], [180, 130, 'yellow', 2, false], [300, 150, 'green', 2, true], [120, 270, 'yellow', 1, false], [250, 280, 'pink', 2, false]].map(([x, y, c, e, h], i) => A('pop', i * 0.15, A('bob', 0, monster(x, y, 0.62, { col: c, eyes: e, horn: h, shape: i % 2 ? 'square' : 'round', mouth: i % 3 ? 'smile' : 'o' })))).join('')}
      ${A('wig', 1.0, '<g transform="translate(350 48)"><circle r="26" fill="#FF6B2C" stroke="#15172A" stroke-width="3"/><text y="11" text-anchor="middle" font-size="32" font-weight="900" fill="#fff">?</text></g>')}
      ${A('pop', 1.2, label(200, 300, '任務：把怪獸分成兩隊', '#1D3FE0', '#fff'))}` },
  { mood: 'think', text: '老師沒有給我規則清單，只是把幾隻怪獸分好隊，讓我看看例子。',
    svg: `<rect width="400" height="360" fill="#FFF1BF"/>${box(16, 40, 176, 240, RED, '紅隊')}${box(208, 40, 176, 240, BLUE, '藍隊')}
      ${A('fly', 0.1, monster(62, 150, 0.5, { col: 'pink', horn: true }))}${A('fly', 0.3, monster(146, 150, 0.5, { col: 'yellow', horn: true, shape: 'square' }))}${A('fly', 0.5, monster(104, 262, 0.5, { col: 'green', horn: true, eyes: 1 }))}
      ${A('fly', 0.7, monster(254, 150, 0.5, { col: 'pink', shape: 'square' }))}${A('fly', 0.9, monster(338, 150, 0.5, { col: 'green', eyes: 1 }))}${A('fly', 1.1, monster(296, 262, 0.5, { col: 'yellow' }))}
      ${A('pop', 1.5, label(200, 300, '這些就是「例子」', '#fff', '#15172A'))}` },
  { mood: 'think', text: '我仔細看：紅隊的怪獸頭上都有角，藍隊的都沒有角。這個規律是我自己找到的！',
    svg: `<rect width="400" height="360" fill="#FCDDEB"/>${box(16, 40, 176, 240, RED, '紅隊')}${box(208, 40, 176, 240, BLUE, '藍隊')}
      ${monster(62, 150, 0.5, { col: 'pink', horn: true })}${monster(146, 150, 0.5, { col: 'yellow', horn: true, shape: 'square' })}${monster(104, 262, 0.5, { col: 'green', horn: true, eyes: 1 })}
      ${monster(254, 150, 0.5, { col: 'pink', shape: 'square' })}${monster(338, 150, 0.5, { col: 'green', eyes: 1 })}${monster(296, 262, 0.5, { col: 'yellow' })}
      ${ring(62, 92, 24, 0.3)}${ring(146, 92, 24, 0.7)}${ring(104, 204, 24, 1.1)}${A('pop', 1.7, label(200, 300, '有角 → 紅隊', RED, '#fff'))}` },
  { mood: 'yay', text: '來了一隻新怪獸，牠有角。我用規律猜：「紅隊！」老師說：答對了！',
    svg: `<rect width="400" height="360" fill="#F3F3F1"/>${A('fly', 0, photo(80, 18, 240, 250, '#DCE3FF', monster(112, 214, 0.95, { col: 'purple', horn: true, shape: 'square', mouth: 'grin' }), -2, '新怪獸'))}${A('pop', 0.9, label(200, 290, '我猜：紅隊！ 猜對了', '#2F9E55', '#fff'))}` },
  { mood: 'huh', text: '又來一隻粉紅色的，紅隊好多粉紅色……我猜紅隊。錯了！牠沒有角，是藍隊。老師告訴我答案，我就記住了。',
    svg: `<rect width="400" height="360" fill="#F3F3F1"/>${A('fly', 0, photo(80, 18, 240, 250, '#FCDDEB', monster(112, 214, 0.95, { col: 'pink', eyes: 1, mouth: 'o' }), 2, '新怪獸'))}${ring(200, 92, 40, 0.8)}${A('pop', 1.5, label(200, 290, '紅隊？錯了，是藍隊！', '#15172A', '#fff'))}` },
  { mood: 'happy', text: '沒有人給我規則，我是看例子自己學會的，這就叫「訓練」。猜錯時告訴我答案，例子越多，我猜得越準！',
    svg: `<rect width="400" height="360" fill="#DCE3FF"/><g font-size="20" font-weight="900" text-anchor="middle" fill="#15172A">
      ${A('pop', 0.1, `<rect x="14" y="40" width="110" height="150" rx="22" fill="#fff"/>${monster(50, 118, 0.32, { col: 'pink', horn: true })}${monster(90, 118, 0.32, { col: 'green' })}<text x="69" y="172">看例子</text>`)}
      ${A('pop', 0.6, '<path d="M126 112h16" stroke="#15172A" stroke-width="5" stroke-linecap="round"/>')}
      ${A('pop', 0.8, `<rect x="145" y="40" width="110" height="150" rx="22" fill="#fff"/><text x="200" y="124" font-size="52" fill="#FF6B2C">?</text><text x="200" y="172">猜猜看</text>`)}
      ${A('pop', 1.3, '<path d="M257 112h16" stroke="#15172A" stroke-width="5" stroke-linecap="round"/>')}
      ${A('pop', 1.5, '<rect x="276" y="40" width="110" height="150" rx="22" fill="#fff"/><path d="M308 110l14 14 28-30" fill="none" stroke="#2F9E55" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><text x="331" y="172">對答案</text>')}</g>
      ${A('pop', 2.1, label(200, 220, '這就是「訓練」', '#1D3FE0', '#fff'))}${A('pop', 2.5, label(200, 284, '例子越多，猜得越準', '#2F9E55', '#fff'))}` }
];
const MORE = '<b>想知道更多</b><br>用來教 AI 的例子叫「<b>訓練資料</b>」，用來考 AI 的新例子叫「<b>測試資料</b>」。考題不能是教過的題目，不然看不出 AI 是真的學會了，還是只是背下來。等一下遊戲裡的「準確度」，就是用阿芽<b>還沒看過</b>的怪獸來考它喔！';
const BRIDGE = [
  { mood: 'happy', text: '換你當老師！你先想一條「祕密規則」，再用例子教我。我看不到你的規則，只能看例子猜。目標：讓我連續猜對 5 隻！',
    svg: () => `<rect width="400" height="360" fill="#FFF1BF"/>${A('pop', 0, chipSvg(90, 110, 0.7))}${A('pop', 0.4, say2(250, 70, '你的規則是什麼？'))}
      ${A('pop', 0.8, `<g transform="translate(220 110)"><rect width="150" height="96" rx="14" fill="#fff" stroke="#15172A" stroke-width="4"/><rect x="58" y="-22" width="34" height="34" rx="6" fill="none" stroke="#15172A" stroke-width="5"/><text x="75" y="64" text-anchor="middle" font-size="22" font-weight="900" fill="#1D3FE0">祕密規則</text></g>`)}
      ${[0, 1, 2, 3, 4].map((i) => A('pop', 1.2 + i * 0.2, `<circle cx="${80 + i * 60}" cy="290" r="22" fill="#2F9E55"/><path d="M${70 + i * 60} 290l7 7 14-14" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`)).join('')}
      ${A('pop', 2.3, label(200, 226, '連續猜對 5 隻就成功', '#1D3FE0', '#fff', 19))}` }
];

/* ---- 遊戲：怪獸分隊賽（最近鄰 1-NN，在瀏覽器裡真的計算） ---- */
/* 每條規則附一對範例（紅隊一隻、藍隊一隻，只差在規則看的地方） */
const RULES = [
  { id: 'horn', t: '有角的是紅隊', f: (m) => m.horn, ex: [{ shape: 'round', col: 'green', horn: true, eyes: 2 }, { shape: 'round', col: 'green', horn: false, eyes: 2 }] },
  { id: 'round', t: '圓滾滾的是紅隊', f: (m) => m.shape === 'round', ex: [{ shape: 'round', col: 'pink', horn: false, eyes: 2 }, { shape: 'square', col: 'pink', horn: false, eyes: 2 }] },
  { id: 'one', t: '只有一隻眼睛的是紅隊', f: (m) => m.eyes === 1, ex: [{ shape: 'square', col: 'yellow', horn: false, eyes: 1 }, { shape: 'square', col: 'yellow', horn: false, eyes: 2 }] }
];
const ALL = [];
['round', 'square'].forEach((shape) => ['pink', 'yellow', 'green'].forEach((col) => [false, true].forEach((horn) => [1, 2].forEach((eyes) => ALL.push({ shape, col, horn, eyes, id: `${shape}-${col}-${horn}-${eyes}` })))));
const dist = (a, b) => (a.shape !== b.shape) + (a.col !== b.col) + (a.horn !== b.horn) + (a.eyes !== b.eyes);
/* 找最近的例子；一樣近的例子投票，平手時聽最新的例子 */
function predict(ex, m) {
  let best = 9; ex.forEach((e) => { best = Math.min(best, dist(e, m)); });
  const near = ex.filter((e) => dist(e, m) === best), red = near.filter((e) => e.team === 'red').length, blue = near.length - red;
  return { team: red > blue ? 'red' : blue > red ? 'blue' : near[near.length - 1].team, near, best };
}
const art = (m, s, mouth) => `<svg viewBox="-70 -150 140 154" width="${s}" height="${s * 1.1}" aria-hidden="true">${monster(0, 0, 1, Object.assign({}, m, { mouth: mouth || 'smile' }))}</svg>`;
/* 出題順序：紅隊、藍隊各一半，打散，但同一隊最多連續 2 隻，孩子一定會兩邊都按到 */
function makePool(rule) {
  const R = shuffle(ALL.filter(rule.f)), B = shuffle(ALL.filter((m) => !rule.f(m))), out = [];
  let last = null, run = 0;
  while (R.length || B.length) {
    let red = !B.length ? true : !R.length ? false : Math.random() < 0.5;
    if (run >= 2 && R.length && B.length) red = last !== 'red';
    const t = red ? 'red' : 'blue'; run = t === last ? run + 1 : 1; last = t;
    out.push((red ? R : B).shift());
  }
  return out;
}
const describe = (m) => `${m.shape === 'round' ? '圓滾滾' : '方方的'}、${MCOL_NAME[m.col]}、${m.horn ? '有角' : '沒有角'}、${m.eyes === 1 ? '一隻眼睛' : '兩隻眼睛'}`;

const game = (() => {
  let st;
  const teamName = (t) => (t === 'red' ? '紅隊' : '藍隊');
  function accuracy() {
    const test = ALL.filter((m) => !st.ex.some((e) => e.id === m.id));
    if (!st.ex.length || !test.length) return 0;
    return Math.round(test.filter((m) => predict(st.ex, m).team === (st.rule.f(m) ? 'red' : 'blue')).length / test.length * 100);
  }
  function nextMon() { if (!st.pool.length && st.rule) st.pool = makePool(st.rule); st.cur = st.pool.shift() || null; st.guess = st.phase === 'guess' && st.cur ? predict(st.ex, st.cur) : null; }
  function render(G) {
    const m = G.main;
    if (st.phase === 'rule') {
      const pair = (r) => `<span style="display:flex;gap:4px;flex:none">${r.ex.map((e, k) => `<span style="display:flex;flex-direction:column;align-items:center;font-size:12px;font-weight:900;color:${k ? BLUE : RED}">${art(e, 40)}${k ? '藍隊' : '紅隊'}</span>`).join('')}</span>`;
      m.innerHTML = head2('第一步：選一條祕密規則', '阿芽看不到你選了什麼，它只能看你給的例子。')
        + RULES.map((r, i) => `<button class="opt" data-i="${i}" style="padding:8px 12px"><b>${'ABC'[i]}</b><span style="flex:1">${r.t}，其他是藍隊</span>${pair(r)}</button>`).join('');
      m.querySelectorAll('.opt').forEach((b) => b.onclick = () => { st.rule = RULES[+b.dataset.i]; st.pool = makePool(st.rule); st.phase = 'teach'; nextMon(); G.say('好，我把眼睛遮起來了！照你的規則把怪獸分隊給我看：紅隊、藍隊各教我 2 隻。', 'think'); render(G); });
      G.setNext('先選一條規則', false); return;
    }
    const acc = accuracy(), red = st.ex.filter((e) => e.team === 'red'), blue = st.ex.filter((e) => e.team === 'blue');
    const shelf = (list, c, t) => `<div style="display:flex;align-items:center;gap:4px;background:#fff;border-radius:16px;padding:4px 8px;border:3px solid ${c};min-height:52px;overflow:hidden"><b style="color:${c};font-size:15px;flex:none">${t}</b>${list.slice(-7).map((e) => art(e, 34)).join('')}${list.length > 7 ? `<small>+${list.length - 7}</small>` : ''}</div>`;
    const guessTag = st.phase === 'guess' && st.guess ? `<span class="tag" style="background:${st.guess.team === 'red' ? RED : BLUE};font-size:16px;padding:4px 12px">阿芽猜：${teamName(st.guess.team)}</span>` : `<span class="tag" style="background:#5A5E70;font-size:16px;padding:4px 12px">請你告訴阿芽</span>`;
    const ruleBar = `<div style="display:flex;align-items:center;gap:8px;background:#FFF4C7;border:3px solid #FFD23F;border-radius:18px;padding:4px 10px;font-size:15px;font-weight:900"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" style="flex:none"><path d="M8 11V7.5a4 4 0 0 1 8 0V11" fill="none" stroke="#15172A" stroke-width="2.4"/><rect x="4.5" y="10" width="15" height="12" rx="3" fill="#15172A"/></svg><span style="flex:1">你的規則：<span style="color:${RED}">${st.rule.t}</span></span>${st.rule.ex.map((e) => art(e, 26)).join('')}</div>`;
    m.innerHTML = ruleBar + `<div class="gamehead"><span>${st.phase === 'teach' ? '教阿芽' : '連續猜對'}</span><div class="meter" aria-hidden="true"><i style="width:${st.phase === 'teach' ? Math.min(100, (Math.min(2, st.ex.filter((e) => e.team === 'red').length) + Math.min(2, st.ex.filter((e) => e.team === 'blue').length)) / 4 * 100) : st.streak / 5 * 100}%"></i></div><span>${st.phase === 'teach' ? `紅 ${Math.min(2, red.length)}／藍 ${Math.min(2, blue.length)}` : `${st.streak} / 5`}</span></div>
      <div class="card" style="display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px">${st.cur ? art(st.cur, 104, st.phase === 'guess' ? 'o' : 'smile') : ''}${guessTag}<div class="note">${st.cur ? describe(st.cur) : ''}</div></div>
      <div class="two"><button class="btn orange" data-t="red">紅隊</button><button class="btn" data-t="blue">藍隊</button></div>
      ${shelf(red, RED, '紅隊')}${shelf(blue, BLUE, '藍隊')}
      <div class="feed">準確度（考阿芽還沒看過的 ${ALL.length - st.ex.length} 隻）：<b style="color:#1D3FE0">${st.ex.length ? acc + '%' : '—'}</b></div>`;
    m.querySelectorAll('[data-t]').forEach((b) => b.onclick = () => answer(G, b.dataset.t));
    if (st.streak >= 5) G.setNext('去做小測驗', true, G.done);
    else G.setNext(st.phase === 'teach' ? '點紅隊或藍隊' : `還要連續猜對 ${5 - st.streak} 隻`, false);
  }
  function answer(G, t) {
    if (!st.cur || st.streak >= 5) return;
    const right = st.rule.f(st.cur) ? 'red' : 'blue';
    if (t !== right) { G.toast(`咦？照你的祕密規則「${st.rule.t}」，這隻應該是${teamName(right)}喔。`); return; }
    const mon = Object.assign({}, st.cur, { team: t });
    if (st.phase === 'teach') {
      st.ex.push(mon); st.taught++;
      const nr = st.ex.filter((e) => e.team === 'red').length, nb = st.ex.length - nr;
      if (nr >= 2 && nb >= 2) { st.phase = 'guess'; nextMon(); G.say(`我記住 ${st.ex.length} 個例子了！換我來猜，你再告訴我正確答案。`, 'learn'); }
      else { nextMon(); G.say(`收到！這隻是${teamName(t)}。現在紅隊 ${nr} 隻、藍隊 ${nb} 隻，兩隊都要有 2 隻喔。`, 'learn'); }
    } else {
      const ok = st.guess.team === t; st.tries++; if (ok) { st.streak++; st.right++; } else st.streak = 0;
      st.ex.push(mon);
      const near = st.guess.near[st.guess.near.length - 1];
      if (st.streak >= 5) G.say(`連續猜對 5 隻！我只看了 ${st.ex.length} 個例子，準確度變成 ${accuracy()}%。你是很棒的老師！`, 'yay');
      else if (ok) G.say(`猜對了！牠最像我看過的一隻${describe(near).split('、').slice(0, 3).join('、')}的${teamName(near.team)}怪獸。`, 'happy');
      else G.say(`啊，猜錯了，連勝重新算。我記住這隻是${teamName(t)}，現在有 ${st.ex.length} 個例子了。`, 'huh');
      if (st.streak < 5) nextMon();
    }
    render(G);
  }
  return {
    start(G) { st = { phase: 'rule', rule: null, ex: [], pool: shuffle(ALL), cur: null, guess: null, streak: 0, tries: 0, right: 0, taught: 0 }; G.say('你來當老師！先偷偷選一條分隊規則，不要告訴我喔。', 'think'); render(G); },
    stat() { return ['教了幾個例子', `${st ? st.ex.length : 0} 個`]; }
  };
})();

const QUIZ = [
  { q: '阿芽是怎麼學會分隊的？', opts: ['有人給它一張規則清單', '看你分好隊的例子，自己找出規律', '它把所有怪獸的名字背起來，再照名字分隊'], a: 1,
    hint: '你有告訴阿芽你的祕密規則嗎？你給了它什麼？', why: '對！沒有人給規則，阿芽是看分好隊的例子，自己找出規律。這叫「訓練」。' },
  { q: '要讓阿芽猜得更準，可以怎麼做？', opts: ['只給它看一次例子，之後就不理它', '給它更多例子，猜錯時告訴它答案', '把例子都藏起來，讓它自己想'], a: 1,
    hint: '遊戲裡的準確度，是在什麼時候往上升的？', why: '沒錯！例子越多、錯了有人糾正，AI 就猜得越準。' }
];

LEVELS[2] = {
  no: 2, title: '用例子教 AI', part: '雙手',
  tasks: { story: '任務：把毛球怪獸分成兩隊', bridge: '換你當老師', game: '用例子教阿芽，讓它連續猜對 5 隻', quiz: '選一個答案，答錯可以再試' },
  story: STORY, more: MORE,
  bridge: BRIDGE, bridgeGo: '開始教',
  game, quiz: QUIZ,
  doneText: '阿芽長出了「雙手」，可以幫忙分類了！記得：AI 是看例子自己找規律，這叫訓練；例子越多，猜得越準。'
};
})();

