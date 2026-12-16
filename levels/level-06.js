/* ===================== 第 6 關：聊天機器人在玩接龍 ===================== */
(() => {

/* 光條：x,y 左上；w 最長寬度 */
const lightBars = (x, y, items, w = 200, d = 0) => items.map(([t, p], i) => A('pop', d + i * 0.3, `<g transform="translate(${x} ${y + i * 58})"><rect width="${w + 130}" height="46" rx="14" fill="#fff" stroke="#15172A" stroke-width="3"/>${pic(t, 26, 23, 40)}<text x="${ICONS[t] ? 50 : 16}" y="31" font-size="20" font-weight="900">${t}</text><rect x="104" y="14" width="${w}" height="18" rx="9" fill="#E2E2DE"/><rect x="104" y="14" width="${w * p / 100}" height="18" rx="9" fill="${i ? '#5B74F0' : '#2F9E55'}"/><text x="${w + 118}" y="31" text-anchor="end" font-size="16" font-weight="900" fill="#5A5E70">${p}%</text></g>`)).join('');
const machine = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-150" y="0" width="300" height="74" rx="18" fill="#1D3FE0" stroke="#15172A" stroke-width="4"/><text y="47" text-anchor="middle" font-size="24" font-weight="900" fill="#fff">接龍機</text><circle cx="-120" cy="37" r="10" fill="#FFD23F"/><circle cx="120" cy="37" r="10" fill="#7EE2A8"/></g>`;

const STORY = [
  { mood: 'happy', text: '今天的任務：和我一起編一個故事！詞語小鎮旁邊，有一台神奇的「接龍機」。',
    svg: `<rect width="400" height="360" fill="#FFF1BF"/>${A('pop', 0, machine(200, 60))}${A('pop', 0.5, '<g transform="translate(200 160)"><rect x="-160" y="0" width="320" height="56" rx="14" fill="#fff" stroke="#15172A" stroke-width="3"/><text y="37" text-anchor="middle" font-size="24" font-weight="900">從前從前，有一隻……</text></g>')}${A('pop', 1.1, label(200, 286, '任務：和阿芽一起編故事', '#1D3FE0', '#fff'))}` },
  { mood: 'think', text: '我說「從前從前，有一隻……」，機器上就跳出幾個詞，每個詞旁邊都有一條長短不同的光條。',
    svg: `<rect width="400" height="360" fill="#DCE3FF"/>${machine(200, 14)}${lightBars(35, 110, [['小貓', 46], ['小狗', 31], ['恐龍', 23]], 200, 0.4)}` },
  { mood: 'learn', text: '光條越長，代表這個詞越常接在後面。我讀過比圖書館還多的文字，所以知道哪些詞常常接在一起。',
    svg: `<rect width="400" height="360" fill="#FCDDEB"/>${Array.from({ length: 4 }, (_, r) => `<rect x="24" y="${40 + r * 60}" width="200" height="8" fill="#A0582A"/>${Array.from({ length: 9 }, (_, i) => A('pop', r * 0.15 + i * 0.05, `<rect x="${30 + i * 21}" y="${4 + r * 60}" width="17" height="36" rx="3" fill="${['#1D3FE0', '#FFD23F', '#2F9E55', '#FF6B2C', '#F7A8CB'][(i + r) % 5]}" stroke="#15172A" stroke-width="2"/>`)).join('')}`).join('')}${A('pop', 1.2, chipSvg(310, 120, 0.6))}${A('stream', 1.4, '<rect x="120" y="60" width="30" height="40" rx="4" fill="#fff" stroke="#15172A" stroke-width="2"/>')}${A('pop', 1.8, label(200, 290, '讀了好多好多字', '#1D3FE0', '#fff'))}` },
  { mood: 'yay', text: '來考考我：「床前明月……」我猜「光」！猜對了，這句詩我讀過好多次。',
    svg: `<rect width="400" height="360" fill="#F3F3F1"/>${A('fly', 0, '<g transform="translate(200 20)"><rect x="-150" y="0" width="300" height="56" rx="14" fill="#fff" stroke="#15172A" stroke-width="3"/><text y="37" text-anchor="middle" font-size="25" font-weight="900">床前明月……</text></g>')}${lightBars(35, 100, [['光', 60], ['亮', 20], ['圓', 20]], 200, 0.5)}${A('pop', 1.8, label(200, 290, '我猜：光！ 猜對了', '#2F9E55', '#fff'))}` },
  { mood: 'huh', text: '可是，同樣的開頭再接一次，我接出來的故事竟然不一樣！因為我不是在背答案，是一次猜一個詞。',
    svg: `<rect width="400" height="360" fill="#F3F3F1"/>${A('fly', 0, '<g transform="translate(16 30)"><rect width="368" height="100" rx="14" fill="#fff" stroke="#15172A" stroke-width="3"/><text x="18" y="40" font-size="20" font-weight="900" fill="#5A5E70">第 1 次</text><text x="18" y="76" font-size="21" font-weight="900">有一隻小貓住在森林裡。</text></g>')}${A('fly', 0.6, '<g transform="translate(16 150)"><rect width="368" height="100" rx="14" fill="#fff" stroke="#15172A" stroke-width="3"/><text x="18" y="40" font-size="20" font-weight="900" fill="#5A5E70">第 2 次</text><text x="18" y="76" font-size="21" font-weight="900">有一隻恐龍很愛唱歌。</text></g>')}${A('pop', 1.4, label(200, 286, '同一個開頭，不一樣的故事', '#15172A', '#fff', 20))}` },
  { mood: 'happy', text: '聊天機器人寫句子，就像玩接龍：一個詞、一個詞地，猜下一個最可能出現的詞。',
    svg: `<rect width="400" height="360" fill="#DCE3FF"/>${['從前', '有', '一隻', '小貓', '……'].map((t, i) => A('pop', 0.2 + i * 0.35, `<g transform="translate(${14 + i * 76} 100)"><rect width="68" height="56" rx="12" fill="${['#FFD23F', '#F7A8CB', '#7EE2A8', '#8FC3FF', '#fff'][i]}" stroke="#15172A" stroke-width="3"/><text x="34" y="37" text-anchor="middle" font-size="${t.length > 1 ? 20 : 24}" font-weight="900">${t}</text></g>`)).join('')}${A('pop', 2.0, label(200, 220, '一次猜一個詞', '#1D3FE0', '#fff'))}${A('pop', 2.4, label(200, 284, '就像在玩接龍', '#2F9E55', '#fff'))}` }
];
const MORE = '<b>想知道更多</b><br>每個候選詞都有一個「<b>機率</b>」，就是光條的長短。AI 不一定選最高的，所以有時候會出現意外的回答。<br>聊天機器人讀完很多文字以後，還要再經過「<b>後續訓練</b>」，才學會好好跟人對話。<br>「接龍」只是方便理解的比喻：科學家發現，真的 AI 在說出字以前，裡面其實已經先做了某種規劃，比接龍複雜得多。';
const BRIDGE = [
  { mood: 'happy', text: '我們先來玩「猜下一個詞」，再一起接龍編故事！每一輪我給你 3 個詞和機率，你可以選最常見的，也可以選最奇怪的。',
    svg: () => `<rect width="400" height="360" fill="#FFF1BF"/>${machine(200, 20)}${lightBars(35, 116, [['小貓', 46], ['小狗', 31], ['恐龍', 23]], 200, 0.3)}${A('wig', 1.4, '<g transform="translate(40 139)"><circle r="16" fill="#FF6B2C" stroke="#15172A" stroke-width="3"/></g>')}` }
];

/* ---- 小小語言模型：數「哪兩個、三個詞常常連在一起」，再算機率（真的在瀏覽器裡算） ---- */
const CORPUS = `床前 明月 光 。|床前 明月 光 。|床前 明月 光 。|天上 明月 亮 。|天上 明月 圓 。|一閃 一閃 亮 晶晶 。|一閃 一閃 亮 晶晶 。|一閃 一閃 亮 晶晶 。|星星 一閃 一閃 亮 亮 的 。|祝 你 生日 快樂 。|祝 你 生日 快樂 。|祝 你 生日 快樂 。|祝 你 生日 有 蛋糕 。|祝 你 天天 快樂 。
從前從前 有 一隻 小貓 住在 森林 裡 。|從前從前 有 一隻 小狗 住在 海邊 。|從前從前 有 一隻 小貓 很 愛 睡覺 。|從前從前 有 一隻 恐龍 很 愛 唱歌 。|從前從前 有 一隻 小狗 很 愛 吃 冰淇淋 。|從前從前 有 一隻 小貓 很 愛 吃 魚 。|從前從前 有 一個 公主 住在 城堡 裡 。
小貓 住在 森林 裡 。|小狗 很 愛 跑步 。|恐龍 住在 火山 旁邊 。|小貓 很 愛 吃 魚 。|恐龍 很 愛 吃 冰淇淋 。|公主 很 愛 唱歌 。|小狗 住在 海邊 。|有一天 小貓 遇到 一隻 恐龍 。|有一天 小狗 遇到 一個 公主 。|有一天 恐龍 遇到 一隻 小貓 。|有一天 他們 一起 去 海邊 玩 。|有一天 他們 一起 吃 冰淇淋 。|小貓 和 小狗 變成 好朋友 。|恐龍 和 公主 變成 好朋友 。|他們 一起 去 森林 玩 。|他們 一起 唱歌 。|住在 森林 裡 的 小貓 很 愛 睡覺 。|住在 海邊 的 小狗 很 愛 游泳 。`.split(/[|\n]/).map((s) => s.trim().split(' '));
const BI = {}, TRI = {}, UNI = {};
CORPUS.forEach((s) => s.forEach((w, i) => { UNI[w] = (UNI[w] || 0) + 1; if (i > 0) { const k = s[i - 1]; (BI[k] = BI[k] || {})[w] = (BI[k][w] || 0) + 1; } if (i > 1) { const k = s[i - 2] + ' ' + s[i - 1]; (TRI[k] = TRI[k] || {})[w] = (TRI[k][w] || 0) + 1; } }));
/* 下一個詞的機率：先看前兩個詞，找不到再看前一個詞 */
function nextProbs(ctx) {
  const a = ctx[ctx.length - 2], b = ctx[ctx.length - 1];
  const tab = (a && TRI[a + ' ' + b]) || BI[b] || UNI, tot = Object.values(tab).reduce((x, y) => x + y, 0);
  return Object.entries(tab).map(([w, c]) => [w, c / tot]).sort((x, y) => y[1] - x[1]);
}
const sample = (ps) => { let r = Math.random(); for (const [w, p] of ps) { r -= p; if (r <= 0) return w; } return ps[ps.length - 1][0]; };
const join = (ws) => ws.join('').replace('從前從前', '從前從前，').replace(/。有一天/g, '。有一天，');
const GUESS = [
  { ctx: ['明月'], show: '床前明月', pic: '月亮', opts: ['光', '亮', '圓'] },
  { ctx: ['亮'], show: '一閃一閃亮', pic: '星星', opts: ['晶晶', '亮', '的'] },
  { ctx: ['生日'], show: '祝你生日', pic: '蛋糕', opts: ['快樂', '有', '蛋糕'] }
];
const START = ['從前從前', '有', '一隻'];
/* 繪本：故事裡出現的東西，一個一個畫出來 */
const book = (ws, bg = '#FFF1BF', big = 58) => { const seen = [...new Set(ws.filter((w) => ICONS[w] && w !== '他們'))]; return `<div style="background:${bg};border-radius:18px;padding:8px;display:flex;gap:4px;align-items:flex-end;justify-content:center;min-height:${big + 16}px;flex-wrap:wrap">${seen.length ? seen.map((w) => `<span style="display:flex;flex-direction:column;align-items:center;font-size:12px;font-weight:900;color:#5A5E70">${picon(w, big)}${w}</span>`).join('') : '<span class="note" style="align-self:center">故事裡出現的東西，會畫在這裡</span>'}</div>`; };

const game = (() => {
  let st, iv = 0;
  const pct = (p) => Math.max(1, Math.round(p * 100));
  const bars = (list, hi) => `<div class="bars">${list.map(([w, p], i) => `<div class="bar ${(hi ? w === hi : i === 0) ? 'top' : ''}"><span>${w === '。' ? '。（結束）' : w}</span><i><b style="width:${pct(p)}%"></b></i><span>${pct(p)}%</span></div>`).join('')}</div>`;
  function render(G) {
    const m = G.main;
    if (st.part === 0) {
      const g = GUESS[st.gi], ps = nextProbs(g.ctx), sh = g.opts.map((w) => [w, (ps.find((x) => x[0] === w) || [w, 0])[1]]);
      m.innerHTML = partBar(0, ['猜下一個詞', '一起接龍', '再來一次'])
        + `<div class="gamehead"><span>第 ${st.gi + 1} / ${GUESS.length} 句</span></div>
        <div class="card" style="display:flex;align-items:center;justify-content:center;gap:8px;font-size:28px;font-weight:900">${picon(g.pic, 52)}${g.show}<span style="color:#1D3FE0">＿＿</span></div>
        <div class="g3">${g.opts.map((w) => `<button class="tile ${st.pick === w ? (w === ps[0][0] ? 'ok' : 'bad') : ''}" data-w="${w}" ${st.pick ? 'disabled' : ''} style="font-size:22px">${picon(w, 56) || `<span style="height:56px;display:grid;place-items:center;font-size:34px;color:#B9BBC4">?</span>`}${w}</button>`).join('')}</div>
        ${st.pick ? `<div class="card" style="padding:12px 14px"><div class="note" style="margin-bottom:6px">阿芽的猜測光條</div>${bars(sh)}</div>` : ''}`;
      m.querySelectorAll('[data-w]').forEach((b) => b.onclick = () => { st.pick = b.dataset.w; const same = st.pick === ps[0][0]; if (same) st.sameAsAya++; G.say(same ? `我們都猜「${ps[0][0]}」！在我讀過的句子裡，「${g.show}」後面最常接「${ps[0][0]}」。` : `你猜「${st.pick}」，我猜「${ps[0][0]}」，因為我讀過的句子裡，它最常出現在後面。`, same ? 'yay' : 'think'); render(G); });
      const last = st.gi === GUESS.length - 1;
      G.setNext(st.pick ? (last ? '下一部分：一起接龍' : '下一句') : '選一個詞', !!st.pick, () => { st.pick = null; if (last) { st.part = 1; st.story = START.slice(); G.say('「從前從前，有一隻……」接下來呢？選一個詞！', 'think'); } else st.gi++; render(G); });
      return;
    }
    if (st.part === 1) {
      const ps = nextProbs(st.story), top = ps.slice(0, 3), ended = st.story[st.story.length - 1] === '。' && st.story.filter((w) => w === '。').length >= 2;
      m.innerHTML = partBar(1, ['猜下一個詞', '一起接龍', '再來一次'])
        + `${book(st.story)}<div class="card" style="font-size:20px;font-weight:900;line-height:1.55;padding:10px 14px">${join(st.story)}${ended ? '' : '<span style="color:#1D3FE0">＿＿</span>'}</div>
        ${ended ? '' : `<div class="card" style="padding:12px 14px"><div class="note" style="margin-bottom:6px">接龍機的候選詞（點一個）</div><div class="bars">${top.map(([w, p], i) => `<button class="bar ${i ? '' : 'top'}" data-w="${w}" style="background:#F3F3F1;border-radius:14px;padding:8px 10px;width:100%;text-align:left"><span style="display:flex;align-items:center;gap:4px">${picon(w, 30)}${w === '。' ? '。結束' : w}</span><i><b style="width:${pct(p)}%"></b></i><span>${pct(p)}%</span></button>`).join('')}</div></div>`}`;
      m.querySelectorAll('[data-w]').forEach((b) => b.onclick = () => {
        const w = b.dataset.w, rank = top.findIndex((x) => x[0] === w);
        st.story.push(w); if (rank === 0) st.common++; else st.odd++;
        if (w === '。' && st.story.filter((x) => x === '。').length === 1) { st.story.push('有一天'); G.say('第一句完成！我自動接上「有一天」，再接一句！', 'happy'); }
        else if (w === '。') G.say(`我們的故事完成了！你選了 ${st.common} 次最常見的、${st.odd} 次比較意外的詞。`, 'yay');
        else G.say(rank === 0 ? `「${w}」是最常接在這裡的詞。下一個呢？` : `「${w}」比較少見，故事變得有點意外！下一個呢？`, rank === 0 ? 'happy' : 'learn');
        if (st.story.length > 22 && w !== '。') { st.story.push('。'); }
        render(G);
      });
      G.setNext(ended ? '下一部分：再來一次' : '一直接到「。結束」', ended, () => { st.part = 2; st.auto = []; st.autoDone = false; G.say('同樣用「從前從前，有一隻」開頭，這次我自己接，按「再來一次」看看！', 'think'); render(G); });
      return;
    }
    m.innerHTML = partBar(2, ['猜下一個詞', '一起接龍', '再來一次'])
      + `<div class="card" style="padding:10px 12px;display:flex;flex-direction:column;gap:6px"><div class="note">我們一起編的</div>${book(st.story, '#FFF1BF', 40)}<div style="font-size:17px;font-weight:900">${join(st.story)}</div></div>
      ${st.auto.map((a, i) => `<div class="card" style="padding:10px 12px;background:#DCE3FF;display:flex;flex-direction:column;gap:6px"><div class="note">阿芽自己接的第 ${i + 1} 次</div>${book(a, '#fff', 40)}<div style="font-size:17px;font-weight:900">${join(a)}</div></div>`).slice(-1).join('')}
      <button class="btn ghost" id="again2" ${iv ? 'disabled' : ''}>再來一次</button>`;
    m.querySelector('#again2').onclick = () => {
      const a = START.slice(); st.auto.push(a); let n = 0;
      clearInterval(iv); iv = setInterval(() => {
        if (!m.isConnected) { clearInterval(iv); iv = 0; return; }
        const w = sample(nextProbs(a)); a.push(w); n++;
        if (w === '。' && a.filter((x) => x === '。').length === 1) a.push('有一天');
        if ((w === '。' && a.filter((x) => x === '。').length >= 2) || n > 24) { if (a[a.length - 1] !== '。') a.push('。'); clearInterval(iv); iv = 0; st.autoDone = true;
          G.say(st.auto.length > 1 ? '你看，同樣的開頭，每次接出來的故事都不一樣！因為我每次都是照機率「抽」下一個詞。' : '這是我接的故事。再按一次「再來一次」，看看會不會一樣？', st.auto.length > 1 ? 'yay' : 'think'); }
        render(G);
      }, 350);
      render(G);
    };
    G.setNext(st.auto.length >= 2 && st.autoDone ? '去做小測驗' : '按兩次「再來一次」比比看', st.auto.length >= 2 && st.autoDone, () => { clearInterval(iv); iv = 0; G.done(); });
  }
  return {
    start(G) { clearInterval(iv); iv = 0; st = { part: 0, gi: 0, pick: null, sameAsAya: 0, story: [], common: 0, odd: 0, auto: [], autoDone: false }; G.say('先暖身！這些句子的下一個詞是什麼？你選完，再看看我的猜測。', 'think'); render(G); },
    stat() { return ['和阿芽猜得一樣', `${st ? st.sameAsAya : 0} / ${GUESS.length}`]; }
  };
})();

const QUIZ = [
  { q: '聊天機器人是怎麼寫出一句話的？', opts: ['先把整句話都想好，再分成詞念出來', '一次猜一個可能的下一個詞', '從網路上找一整句現成的話貼過來'], a: 1,
    hint: '想想接龍機：它每次給你幾個詞？', why: '對！聊天機器人像玩接龍，一個詞一個詞地猜下一個詞。' },
  { q: '同一個問題問兩次，答案一定一樣嗎？', opts: ['一定一樣，因為問題一樣', '不一定，因為它是照機率猜下一個詞', '一定不一樣，因為 AI 每次都故意換'], a: 1,
    hint: '按兩次「再來一次」，阿芽接出的故事一樣嗎？', why: '沒錯！AI 是照機率猜下一個詞，不是背答案，所以每次可能不一樣。' }
];

LEVELS[6] = {
  no: 6, title: '聊天機器人在玩接龍', part: '旋鈕耳朵',
  tasks: { story: '任務：和阿芽一起編故事', bridge: '玩接龍的方法', game: '猜下一個詞，再一起接龍', quiz: '選一個答案，答錯可以再試' },
  story: STORY, more: MORE,
  bridge: BRIDGE, bridgeGo: '開始接龍',
  game, quiz: QUIZ,
  doneText: '阿芽裝上了「旋鈕耳朵」，第一階段完成，變成一台會說話的小電腦！記得：聊天機器人是一個詞一個詞地猜下一個詞，所以同一個問題，答案可能不一樣。'
};
})();
