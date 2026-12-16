/* ===================== 第 9 關：先翻書再回答 ===================== */
(() => {

const gate = `<rect width="400" height="360" fill="#DCF0FF"/><rect x="0" y="250" width="400" height="110" fill="#E9E4D6"/>${pic('學校', 200, 150, 220)}`;
const NO = (x, y, r = 30) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="none" stroke="#E8443A" stroke-width="7"/><path d="M${-r * 0.7} ${r * 0.7} L${r * 0.7} ${-r * 0.7}" stroke="#E8443A" stroke-width="7" stroke-linecap="round"/></g>`;
const cardSvg = (x, y, ic, t, sub, faded) => `<g transform="translate(${x} ${y})" opacity="${faded ? 0.55 : 1}"><rect width="150" height="120" rx="14" fill="#fff" stroke="#15172A" stroke-width="3"/>${pic(ic, 75, 46, 64)}<text x="75" y="96" text-anchor="middle" font-size="17" font-weight="900">${t}</text>${sub ? `<text x="75" y="113" text-anchor="middle" font-size="13" font-weight="700" fill="#5A5E70">${sub}</text>` : ''}</g>`;

const STORY = [
  { mood: 'happy', text: '今天的任務：回答大家「今天」的問題！我站在學校大門口，第一個問題來了：「今天的營養午餐是什麼？」',
    svg: `${gate}${A('pop', 0.4, chipSvg(80, 290, 0.5))}${A('pop', 0.8, say2(240, 40, '今天午餐吃什麼？'))}${A('pop', 1.0, pic('客人', 330, 280, 100))}${A('pop', 1.4, label(200, 300, '任務：回答今天的問題', '#1D3FE0', '#fff', 19))}` },
  { mood: 'huh', text: '我的記憶停在去年，只好用猜的：「炒麵！」結果今天是咖哩飯，我答錯了。',
    svg: `<rect width="400" height="360" fill="#FCDDEB"/>${A('pop', 0, photo(24, 30, 160, 190, '#FFF1BF', pic('午餐', 72, 74, 120), -3, '我記得：炒麵'))}${A('pop', 0.3, NO(104, 110, 56))}${A('fly', 0.8, photo(216, 30, 160, 190, '#DFF3E6', pic('午餐', 72, 74, 120), 3, '今天：咖哩飯'))}${A('pop', 1.5, label(200, 270, '記憶停在去年，答錯了', '#15172A', '#fff', 20))}` },
  { mood: 'think', text: '我會的東西，都是訓練時讀過的資料。訓練結束以後發生的事，我就不知道了，這叫「資料截止日」。',
    svg: `<rect width="400" height="360" fill="#F3F3F1"/>${A('pop', 0, '<path d="M30 170 h340" stroke="#15172A" stroke-width="6" stroke-linecap="round"/>')}${[['書', 70], ['新聞', 140], ['圖書館', 210]].map(([w, x], i) => A('pop', 0.3 + i * 0.25, pic(w, x, 120, 66))).join('')}${A('pop', 1.2, '<path d="M262 80 v150" stroke="#E8443A" stroke-width="5" stroke-dasharray="8 8"/>')}${A('pop', 1.4, label(262, 236, '截止日', '#E8443A', '#fff', 18))}${A('pop', 1.8, `<g opacity=".5">${pic('月曆', 330, 120, 66)}</g><text x="330" y="70" text-anchor="middle" font-size="40" font-weight="900" fill="#5A5E70">?</text>`)}${A('pop', 2.2, label(140, 190, '我讀過的', '#1D3FE0', '#fff', 18))}${A('pop', 2.5, label(200, 290, '之後的事，我不知道', '#15172A', '#fff'))}` },
  { mood: 'learn', text: '後來我學會一招：先走進圖書館翻資料、看看公告欄，再來回答！',
    svg: `<rect width="400" height="360" fill="#DFF3E6"/>${A('pop', 0, pic('圖書館', 110, 140, 170))}${A('pop', 0.5, pic('公告欄', 300, 140, 150))}${A('pop', 1.0, chipSvg(200, 270, 0.45))}${A('pop', 1.4, say2(200, 210, '先查一查！'))}` },
  { mood: 'yay', text: '我看了這週的菜單，再回答：「今天是咖哩飯！」答對了！',
    svg: `<rect width="400" height="360" fill="#F3F3F1"/>${A('fly', 0, cardSvg(30, 40, '午餐', '本週菜單', '星期二：咖哩飯'))}${A('pop', 0.6, '<path d="M196 100 h30" stroke="#15172A" stroke-width="6" stroke-linecap="round"/><path d="M218 88 l12 12 -12 12" fill="none" stroke="#15172A" stroke-width="6" stroke-linecap="round"/>')}${A('pop', 0.9, say2(310, 70, '今天是咖哩飯！'))}${A('pop', 1.0, chipSvg(310, 150, 0.4))}${A('pop', 1.5, label(200, 260, '先查再答，答對了！', '#2F9E55', '#fff'))}` },
  { mood: 'happy', text: '只靠記憶回答，就像「閉書考」，容易記錯；先查資料再回答，就像「開書考」，比較準！',
    svg: `<rect width="400" height="360" fill="#DCE3FF"/>${A('pop', 0.1, `<rect x="20" y="30" width="170" height="200" rx="22" fill="#fff"/><g opacity=".9">${pic('書', 105, 100, 90)}</g>${NO(105, 100, 48)}<text x="105" y="190" text-anchor="middle" font-size="22" font-weight="900">閉書考</text><text x="105" y="216" text-anchor="middle" font-size="16" font-weight="700" fill="#5A5E70">只靠記憶</text>`)}${A('pop', 0.6, `<rect x="210" y="30" width="170" height="200" rx="22" fill="#fff"/>${pic('書', 295, 100, 100)}<text x="295" y="190" text-anchor="middle" font-size="22" font-weight="900">開書考</text><text x="295" y="216" text-anchor="middle" font-size="16" font-weight="700" fill="#5A5E70">先查再答</text>`)}${A('pop', 1.2, label(200, 260, '先查資料再回答，比較準', '#2F9E55', '#fff', 20))}` }
];
const MORE = '<b>想知道更多</b><br>讓 AI 先查資料再回答，大學裡叫作「<b>RAG</b>」（檢索增強生成）。<br>不過，AI 查到的資料如果本身是錯的或過期的，答案還是會錯！所以要看看 AI <b>引用了哪些來源</b>，來源可不可靠、是不是最新的。';
const BRIDGE = [
  { mood: 'happy', text: '我們來考三回合：第一回合閉書考，第二回合開書考，第三回合……有陷阱喔！',
    svg: () => `<rect width="400" height="360" fill="#FFF1BF"/>${[['書', '閉書考', '#E2E2DE'], ['圖書館', '開書考', '#DFF3E6'], ['月曆', '陷阱回合', '#FCDDEB']].map(([w, t, c], i) => A('pop', i * 0.3, `<g transform="translate(${14 + i * 128} 60)"><rect width="116" height="170" rx="18" fill="${c}" stroke="#15172A" stroke-width="3"/><text x="58" y="34" text-anchor="middle" font-size="26" font-weight="900" fill="#1D3FE0">${i + 1}</text>${pic(w, 58, 92, 74)}<text x="58" y="152" text-anchor="middle" font-size="18" font-weight="900">${t}</text></g>`)).join('')}${A('wig', 1.2, '<g transform="translate(350 70)"><circle r="20" fill="#E8443A"/><text y="8" text-anchor="middle" font-size="24" font-weight="900" fill="#fff">!</text></g>')}` }
];

/* ---- 開書考：真的會「找資料」的阿芽 ----
   每張資料卡有關鍵詞；問題裡出現越多關鍵詞，分數越高；阿芽用分數最高的卡片回答（沒有就說不知道） */
const QS = [
  { ic: '午餐', q: '今天的營養午餐是什麼？', mem: '炒麵', ans: '咖哩飯' },
  { ic: '獎盃', q: '運動會是哪一天？', mem: '10 月 30 日', ans: '11 月 20 日' },
  { ic: '天氣', q: '明天會下雨嗎？', mem: '不會，是晴天', ans: '會下雨，要帶傘' },
  { ic: '書', q: '圖書館這週有什麼新書？', mem: '《海洋小百科》', ans: '《恐龍大百科》' },
  { ic: '大人', q: '我們學校的校長姓什麼？', mem: '姓林', ans: '姓林' }
];
const CARDS = [
  { id: 'menu', ic: '午餐', t: '本週菜單', sub: '星期二：咖哩飯', keys: ['午餐', '吃'], a: { 0: '咖哩飯' } },
  { id: 'cal', ic: '月曆', t: '今年行事曆', sub: '運動會：11 月 20 日', keys: ['運動會'], a: { 1: '11 月 20 日' } },
  { id: 'wx', ic: '天氣', t: '天氣預報', sub: '明天：下雨', keys: ['明天', '下雨', '天氣'], a: { 2: '會下雨，要帶傘' } },
  { id: 'lib', ic: '圖書館', t: '圖書館公告', sub: '新書：恐龍大百科', keys: ['圖書館', '新書', '書'], a: { 3: '《恐龍大百科》' } },
  { id: 'intro', ic: '學校', t: '學校介紹', sub: '校長：林校長', keys: ['校長', '學校'], a: { 4: '姓林' } },
  { id: 'dino', ic: '恐龍', t: '恐龍圖鑑', sub: '暴龍住在很久以前', keys: ['恐龍', '書', '圖書館', '新書', '這週'], a: { 3: '《暴龍的一天》' } }
];
const OLD = { id: 'old', ic: '月曆', t: '去年行事曆', sub: '去年運動會：10 月 30 日', keys: ['運動會', '哪一天', '運動'], a: { 1: '10 月 30 日' }, old: true };
function retrieve(qi, bag) {
  let best = null, bs = 0;
  bag.forEach((c) => { const s = c.keys.filter((k) => QS[qi].q.includes(k)).length; if (s > bs) { bs = s; best = c; } });
  return best ? { card: best, text: best.a[qi] || '（這張卡片沒寫答案）' } : null;
}

document.head.insertAdjacentHTML('beforeend', `<style>
.shelf{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
.dcard{background:#fff;border-radius:14px;padding:4px 2px 6px;display:flex;flex-direction:column;align-items:center;font-size:13px;font-weight:900;line-height:1.25;border:4px solid transparent;position:relative;min-height:86px}
.dcard small{font-size:11px;font-weight:700;color:var(--muted)}
.dcard[aria-pressed=true]{border-color:var(--blue)}
.dcard[aria-pressed=true]:after{content:"書包裡";position:absolute;top:-8px;right:-2px;background:var(--blue);color:#fff;font-size:11px;border-radius:999px;padding:0 6px}
.dcard.old{background:#ECE6D6}
.qrow{display:grid;grid-template-columns:30px minmax(0,1fr) auto;gap:6px;align-items:center;background:#fff;border-radius:14px;padding:4px 8px;font-size:14px;font-weight:700;line-height:1.3}
.qrow .r{font-size:13px;font-weight:900;border-radius:999px;padding:2px 8px;white-space:nowrap;max-width:9.5em;overflow:hidden;text-overflow:ellipsis}
.qrow .r.ok{background:#DFF3E6;color:#2F9E55}.qrow .r.no{background:#FFE3D6;color:#C94F1E}.qrow .r.q{background:#F3F3F1;color:#5A5E70}
</style>`);

const game = (() => {
  let st;
  const rowsHTML = (res) => QS.map((q, i) => { const r = res[i]; return `<div class="qrow">${picon(q.ic, 30)}<span>${q.q}</span>${r ? `<span class="r ${r.cls}">${r.cls === 'ok' ? '✓' : r.cls === 'no' ? '✗' : ''} ${r.t}</span>` : '<span></span>'}</div>`; }).join('');
  function askAll() {
    st.res = QS.map((q, i) => { const hit = retrieve(i, st.bag); if (!hit) return { cls: 'q', t: '查不到，不知道' }; return { cls: hit.text === q.ans ? 'ok' : 'no', t: hit.text, from: hit.card }; });
    return st.res.filter((r) => r.cls === 'ok').length;
  }
  function render(G) {
    const m = G.main;
    if (st.part === 0) {
      const res = QS.map((q) => (st.reveal ? { cls: q.mem === q.ans ? 'ok' : 'no', t: q.mem } : { cls: 'q', t: q.mem }));
      m.innerHTML = partBar(0, ['閉書考', '開書考', '陷阱回合'])
        + head2('阿芽只靠記憶回答', st.reveal ? '對照今天的正確答案：' : '阿芽的記憶停在去年。它答對幾題？')
        + `<div style="display:flex;flex-direction:column;gap:5px">${rowsHTML(res)}</div>`
        + (st.reveal ? `<div class="qn">阿芽答對幾題？</div><div class="g3">${[0, 1, 2].map((n) => `<button class="tile ${st.cnt === n ? (n === 1 ? 'ok' : 'bad') : ''}" data-n="${n}" ${st.cnt === 1 ? 'disabled' : ''} style="font-size:20px">${n} 題</button>`).join('')}</div>` : `<button class="btn ghost" id="rev">看今天的正確答案</button>`);
      const rv = m.querySelector('#rev'); if (rv) rv.onclick = () => { st.reveal = true; G.say('綠色是對的、橘色是錯的。數數看我答對幾題？', 'think'); render(G); };
      m.querySelectorAll('[data-n]').forEach((b) => b.onclick = () => { st.cnt = +b.dataset.n; G.say(st.cnt === 1 ? '只對 1 題！而且只有「校長姓什麼」這種不常改變的事。今天、最新的事，我只靠記憶就會答錯。' : '再數一次，綠色的有幾個？', st.cnt === 1 ? 'huh' : 'think'); render(G); });
      G.setNext(st.cnt === 1 ? '第二回合：開書考' : '數數看阿芽答對幾題', st.cnt === 1, () => { st.part = 1; st.bag = []; st.res = null; G.say('開書考！幫我從資料架挑卡片放進書包，我會先查再回答。', 'think'); render(G); });
      return;
    }
    const shelf = st.part === 2 ? [OLD, ...CARDS.filter((c) => c.id !== 'dino')] : CARDS;
    const score = st.res ? st.res.filter((r) => r.cls === 'ok').length : 0, win = st.res && score === QS.length && st.asked;
    m.innerHTML = partBar(st.part, ['閉書考', '開書考', '陷阱回合'])
      + `<div class="shelf">${shelf.map((c) => `<button class="dcard ${c.old ? 'old' : ''}" data-c="${c.id}" aria-pressed="${st.bag.includes(c)}">${picon(c.ic, 40)}${c.t}<small>${c.sub}</small></button>`).join('')}</div>
      <div style="display:flex;flex-direction:column;gap:4px">${rowsHTML(st.res || [])}</div>`;
    m.querySelectorAll('[data-c]').forEach((b) => b.onclick = () => { const c = shelf.find((x) => x.id === b.dataset.c); st.bag = st.bag.includes(c) ? st.bag.filter((x) => x !== c) : st.bag.concat(c); st.res = null; st.asked = false; render(G); });
    if (win) G.setNext(st.part === 1 ? '第三回合：陷阱回合' : '去做小測驗', true, () => {
      if (st.part === 1) { st.part = 2; st.bag = st.bag.filter((c) => c.id !== 'dino').concat(OLD); st.res = null; st.asked = false; G.say('咦？有人在我的書包裡偷放了一張卡片……我們先問問看！', 'think'); render(G); } else G.done();
    });
    else G.setNext(st.bag.length ? '請阿芽先查再回答' : '先挑卡片放進書包', !!st.bag.length, () => {
      st.asked = true; st.tries++;
      const n = askAll(), oldHit = st.res.find((r) => r.from && r.from.old), wrongSrc = st.res.find((r) => r.cls === 'no' && r.from);
      if (n === QS.length) G.say(st.part === 1 ? `5 題全對！我每一題都先查了卡片。開書考真的比較準！` : '全對！拿掉過期的卡片以後，我就查到今年的資料了。', 'yay');
      else if (oldHit) G.say(`運動會我答「10 月 30 日」，因為我查到了「去年行事曆」！資料過期了，答案也會錯。把它拿出書包吧！`, 'huh');
      else if (wrongSrc) G.say(`「${QS[st.res.indexOf(wrongSrc)].q}」我查到的是「${wrongSrc.from.t}」，這張卡片不對題，所以我答錯了。`, 'huh');
      else G.say(`答對 ${n} 題。查不到的題目，我老實說不知道。再放幾張對的卡片進書包吧！`, 'think');
      render(G);
    });
  }
  return {
    start(G) { st = { part: 0, reveal: false, cnt: null, bag: [], res: null, asked: false, tries: 0 }; G.say('第一回合：閉書考！我不看任何資料，只靠記憶回答 5 題。', 'think'); render(G); },
    stat() { return ['請阿芽查了幾次', `${st ? st.tries : 0} 次`]; }
  };
})();

const QUIZ = [
  { q: '為什麼 AI 可能不知道昨天發生的事？', opts: ['它只會回答三天以內的事', '它的知識只到訓練結束那天', '它不能讀新聞，只能讀小說'], a: 1,
    hint: '阿芽的記憶停在什麼時候？', why: '對！AI 只知道訓練時讀過的資料，之後的事它不知道。' },
  { q: '讓 AI 先查資料再回答，就像哪一種考試？', opts: ['開書考，可以翻資料再回答', '閉書考，只能靠記憶回答', '小考，只考一題'], a: 0,
    hint: '可以翻書的考試叫什麼？', why: '沒錯！先查資料再回答就像開書考。但也要注意資料有沒有過期喔！' }
];

LEVELS[9] = {
  no: 9, title: '先翻書再回答', part: '書包',
  tasks: { story: '任務：回答「今天」的問題', bridge: '三回合挑戰', game: '閉書考、開書考、陷阱回合', quiz: '選一個答案，答錯可以再試' },
  story: STORY, more: MORE,
  bridge: BRIDGE, bridgeGo: '開始考試',
  game, quiz: QUIZ,
  doneText: '阿芽背上了「書包」，裡面裝著資料卡！記得：AI 的知識有截止日；先查資料再回答比較準，但也要檢查資料是不是最新、可靠的。'
};
})();
