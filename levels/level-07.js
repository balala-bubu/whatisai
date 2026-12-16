/* ===================== 第 7 關：把話說清楚 ===================== */
(() => {

const shop = `<rect width="400" height="360" fill="#FFF1BF"/><rect x="30" y="70" width="340" height="220" rx="16" fill="#fff"/><path d="M20 70 h360 l-16 -40 h-328z" fill="#FF6B2C"/>${Array.from({ length: 8 }, (_, i) => `<path d="M${36 + i * 41} 30 h20 l-6 40 h-20z" fill="#fff" opacity=".5"/>`).join('')}<rect x="120" y="84" width="160" height="40" rx="20" fill="#1D3FE0"/><text x="200" y="111" text-anchor="middle" font-size="22" font-weight="900" fill="#fff">怪獸訂製所</text><rect x="30" y="250" width="340" height="40" fill="#F3EDE4"/>`;
const thought = (x, y, w, h, inner) => `<g><circle cx="${x - w / 2 + 10}" cy="${y + h + 16}" r="7" fill="#fff" stroke="#15172A" stroke-width="3"/><circle cx="${x - w / 2 + 22}" cy="${y + h + 4}" r="10" fill="#fff" stroke="#15172A" stroke-width="3"/><rect x="${x - w / 2}" y="${y}" width="${w}" height="${h}" rx="${h / 2.4}" fill="#fff" stroke="#15172A" stroke-width="3"/>${inner}</g>`;
const TARGET0 = { col: 'green', size: 0.75, eyes: 3, horn: true, mouth: 'smile' };

const STORY = [
  { mood: 'happy', text: '今天的任務：我開了一間「怪獸訂製所」！客人說想要什麼樣的怪獸，我就幫他做出來。',
    svg: `${shop}${A('pop', 0.3, monster(90, 244, 0.55, { col: 'purple', horn: true }))}${A('pop', 0.5, monster(200, 244, 0.7, { col: 'yellow', shape: 'square', mouth: 'grin' }))}${A('pop', 0.7, monster(310, 244, 0.55, { col: 'sky', eyes: 1, shape: 'spiky' }))}${A('pop', 1.2, label(200, 300, '任務：做出客人想要的怪獸', '#1D3FE0', '#fff', 20))}` },
  { mood: 'think', text: '第一位客人走進來，只說了一句：「我要一隻怪獸。」嗯……什麼樣的怪獸呢？',
    svg: `<rect width="400" height="360" fill="#DCE3FF"/>${A('pop', 0, pic('客人', 110, 230, 170))}${A('pop', 0.6, say2(250, 80, '我要一隻怪獸。'))}${A('pop', 1.2, chipSvg(300, 230, 0.6))}${A('wig', 1.6, '<g transform="translate(350 160)"><circle r="22" fill="#FF6B2C" stroke="#15172A" stroke-width="3"/><text y="10" text-anchor="middle" font-size="28" font-weight="900" fill="#fff">?</text></g>')}` },
  { mood: 'huh', text: '我只好用猜的，做了一隻大大的粉紅色怪獸。客人說：「不是啦！我想要小小的、綠色的、三隻眼睛的！」',
    svg: `<rect width="400" height="360" fill="#FCDDEB"/>${A('fly', 0, photo(20, 60, 170, 210, '#fff', monster(77, 178, 0.95, { col: 'pink', mouth: 'grin' }), -3, '阿芽猜的'))}${A('pop', 0.8, thought(290, 40, 180, 150, monster(290, 170, 0.6, Object.assign({}, TARGET0))))}${A('pop', 1.0, pic('客人', 300, 270, 90))}${A('pop', 1.6, label(110, 290, '不是這隻！', '#15172A', '#fff', 19))}` },
  { mood: 'yay', text: '第二次，客人說清楚了：「小小的、綠色、三隻眼睛、有角、在笑。」我一次就做對了！',
    svg: `<rect width="400" height="360" fill="#F3F3F1"/>${A('pop', 0, `<g transform="translate(16 20)"><rect width="368" height="90" rx="16" fill="#fff" stroke="#15172A" stroke-width="3"/>${['小小的', '綠色', '三隻眼', '有角', '在笑'].map((t, i) => `<g transform="translate(${14 + i * 70} 24)"><rect width="64" height="42" rx="12" fill="${['#FFF1BF', '#DFF3E6', '#DCE3FF', '#FCDDEB', '#FFF1BF'][i]}"/><text x="32" y="28" text-anchor="middle" font-size="16" font-weight="900">${t}</text></g>`).join('')}</g>`)}${A('fly', 0.6, photo(110, 120, 180, 168, '#DFF3E6', monster(82, 130, 0.7, TARGET0), 2))}${A('pop', 1.4, label(200, 296, '說清楚，一次就做對！', '#2F9E55', '#fff'))}` },
  { mood: 'think', text: 'AI 讀不到你心裡想的，只能照你寫的去做。你沒有說的地方，它只好用猜的。',
    svg: `<rect width="400" height="360" fill="#DCE3FF"/>${A('pop', 0, pic('客人', 100, 180, 160))}${A('pop', 0.4, thought(110, 30, 150, 80, monster(110, 100, 0.4, TARGET0)))}${A('pop', 0.9, '<path d="M190 180 h40" stroke="#15172A" stroke-width="6" stroke-linecap="round" stroke-dasharray="4 10"/><path d="M194 160 l32 40 M226 160 l-32 40" stroke="#E8443A" stroke-width="8" stroke-linecap="round"/>')}${A('pop', 1.2, chipSvg(300, 180, 0.6))}${A('pop', 1.6, label(200, 286, 'AI 看不到你心裡想的', '#15172A', '#fff'))}` },
  { mood: 'happy', text: '給 AI 的指令叫作「提示詞」。把顏色、大小、數量、給誰用都說清楚，結果就會更接近你要的！',
    svg: `<rect width="400" height="360" fill="#FFF1BF"/>${A('pop', 0, '<rect x="40" y="24" width="320" height="230" rx="20" fill="#fff" stroke="#15172A" stroke-width="3"/><text x="200" y="66" text-anchor="middle" font-size="24" font-weight="900" fill="#1D3FE0">好提示詞的配方</text>')}${[['要做什麼', '畫一隻怪獸'], ['長什麼樣', '綠色、小小的'], ['有多少', '三隻眼睛'], ['給誰用', '給一年級看']].map(([a, b], i) => A('pop', 0.4 + i * 0.35, `<g transform="translate(60 ${86 + i * 40})"><circle cx="12" cy="12" r="12" fill="#2F9E55"/><path d="M6 12 l4 4 l8 -8" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/><text x="34" y="19" font-size="19" font-weight="900">${a}：</text><text x="140" y="19" font-size="19" font-weight="700" fill="#5A5E70">${b}</text></g>`)).join('')}${A('pop', 2.0, label(200, 270, '這就是「提示詞」', '#1D3FE0', '#fff'))}` }
];
const MORE = '<b>想知道更多</b><br>提示詞就像一個句子，有「<b>動作</b>」（畫、翻譯、整理），也有「<b>參與者</b>」（對象、風格、格式）。<br>細節太少，AI 只好用猜的；可是要求太多、還互相打架（例如「又大又小」），AI 也會搞不清楚。說得<b>剛剛好、不矛盾</b>最棒！';
const BRIDGE = [
  { mood: 'happy', text: '換你來下指令！左邊是客人想要的怪獸，你點卡片拼出提示詞，讓我做出一模一樣的。',
    svg: () => `<rect width="400" height="360" fill="#DFF3E6"/>${A('pop', 0, photo(20, 30, 170, 190, '#fff', monster(77, 160, 0.7, { col: 'orange', eyes: 1, horn: true, mouth: 'o' }), -2, '客人要的'))}${A('pop', 0.4, photo(210, 30, 170, 190, '#fff', `<text x="77" y="100" text-anchor="middle" font-size="60" font-weight="900" fill="#B9BBC4">?</text>`, 2, '阿芽做的'))}${['顏色', '大小', '眼睛', '角', '表情'].map((t, i) => A('pop', 1.0 + i * 0.15, `<g transform="translate(${18 + i * 74} 248)"><rect width="68" height="44" rx="14" fill="#fff" stroke="#1D3FE0" stroke-width="3"/><text x="34" y="29" text-anchor="middle" font-size="18" font-weight="900" fill="#1D3FE0">${t}</text></g>`)).join('')}` }
];

/* ---- 遊戲：怪獸訂製所 ---- */
const CATS = [
  { k: 'col', n: '顏色', opts: ['pink', 'yellow', 'green', 'purple', 'orange', 'sky'], word: (v) => MCOL_NAME[v] },
  { k: 'size', n: '大小', opts: [0.65, 0.85, 1.05], word: (v) => ({ 0.65: '小小的', 0.85: '中等的', 1.05: '大大的' })[v] },
  { k: 'eyes', n: '眼睛', opts: [1, 2, 3], word: (v) => ['', '一隻眼睛', '兩隻眼睛', '三隻眼睛'][v] },
  { k: 'horn', n: '角', opts: [true, false], word: (v) => (v ? '有角' : '沒有角') },
  { k: 'mouth', n: '表情', opts: ['smile', 'grin', 'o', 'sad'], word: (v) => ({ smile: '微笑', grin: '大笑', o: '驚訝', sad: '難過' })[v] }
];
const optIcon = (c, v) => {
  if (c.k === 'col') return `<svg viewBox="0 0 40 40" width="34" height="34"><circle cx="20" cy="20" r="16" fill="${MCOL[v]}"/><circle cx="14" cy="14" r="4" fill="#fff" opacity=".6"/></svg>`;
  const m = { col: 'green', size: 0.85, eyes: 2, horn: false, mouth: 'smile' }; m[c.k] = v;
  const sc = c.k === 'size' ? v * 0.33 : 0.3;
  return `<svg viewBox="-28 -58 56 60" width="40" height="40">${monster(0, 0, sc, Object.assign(m, { size: 1 }))}</svg>`;
};
const monSVG = (m, w = 150) => `<svg viewBox="-68 -150 136 154" width="${w}" height="${w * 1.13}" aria-hidden="true">${monster(0, 0, 1, Object.assign({ size: 1 }, m))}</svg>`;
const rand = (a) => a[Math.floor(Math.random() * a.length)];

document.head.insertAdjacentHTML('beforeend', `<style>
.vs{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px}
.vs .card{padding:6px;display:flex;flex-direction:column;align-items:center;gap:2px;min-height:150px;justify-content:flex-end}
.vs small{font-size:13px;font-weight:900;color:var(--muted)}
.prompt{background:#fff;border-radius:18px;padding:10px 12px;font-size:17px;font-weight:900;line-height:1.6;border:3px dashed var(--blue)}
.prompt em{font-style:normal;background:#DCE3FF;border-radius:8px;padding:0 6px;color:var(--blue)}
.cattabs{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px}
.cattabs button{background:#fff;border-radius:12px;min-height:44px;font-size:15px;font-weight:900;position:relative}
.cattabs button[aria-selected=true]{background:var(--blue);color:#fff}
.cattabs button.set:after{content:"";position:absolute;top:4px;right:4px;width:8px;height:8px;border-radius:4px;background:var(--green)}
.optrow{display:flex;gap:5px;justify-content:center}
.optrow .tile{flex:1;max-width:72px;min-height:58px;padding:4px 2px;font-size:12px}
.marks{display:flex;gap:4px;justify-content:center;flex-wrap:wrap}
.marks span{font-size:12px;font-weight:900;border-radius:999px;padding:1px 7px}
</style>`);

const game = (() => {
  let st;
  const TARGETS = () => { const a = []; while (a.length < 2) { const t = { col: rand(CATS[0].opts), size: rand(CATS[1].opts), eyes: rand(CATS[2].opts), horn: rand(CATS[3].opts), mouth: rand(CATS[4].opts) }; if (!a.length || t.col !== a[0].col) a.push(t); } return a; };
  const promptText = () => { const parts = CATS.filter((c) => st.p[c.k] !== undefined).map((c) => `<em>${c.word(st.p[c.k])}</em>`); return `畫一隻${parts.length ? parts.join('、') + '的' : ''}怪獸`; };
  function make(G) {
    st.made = {}; CATS.forEach((c) => { st.made[c.k] = st.p[c.k] !== undefined ? st.p[c.k] : rand(c.opts); });
    st.tries++; st.roundTries++;
    const right = CATS.filter((c) => st.made[c.k] === st.t[c.k]).length, guessed = CATS.filter((c) => st.p[c.k] === undefined).map((c) => c.n);
    st.right = right;
    if (right === 5) { st.won++; G.say(st.roundTries === 1 ? '一次就做對了！你的提示詞好清楚！' : `做對了！你用了 ${st.roundTries} 次就讓我做出一模一樣的怪獸。`, 'yay'); }
    else if (guessed.length) G.say(`有 ${right} 個地方一樣。你沒有說「${guessed.join('、')}」，我只好用猜的！`, 'huh');
    else G.say(`有 ${right} 個地方一樣。比比看，哪裡跟客人要的不一樣？`, 'think');
    render(G);
  }
  function render(G) {
    const m = G.main;
    if (st.phase === 'bonus') {
      const OPTS = [{ t: '寫故事。', ok: false }, { t: '幫我寫一個 5 句話的故事，主角是一隻怕黑的小貓，要寫給一年級的弟弟聽。', ok: true }, { t: '故事故事故事！快一點！', ok: false }];
      m.innerHTML = head2('加分關：哪一句最清楚？', '有人對 AI 說「幫我寫故事」。選出最清楚的改寫。')
        + `<div class="card" style="display:flex;align-items:center;gap:10px;padding:10px">${picon('書', 56)}<div style="font-size:20px;font-weight:900">「幫我寫故事」</div></div>`
        + OPTS.map((o, i) => `<button class="opt ${st.bonus === i ? (o.ok ? 'right' : 'wrong') : ''}" data-b="${i}" ${st.bonus != null && OPTS[st.bonus].ok ? 'disabled' : ''}><b>${'ABC'[i]}</b>${o.t}</button>`).join('');
      m.querySelectorAll('[data-b]').forEach((b) => b.onclick = () => { st.bonus = +b.dataset.b; const ok = OPTS[st.bonus].ok; G.say(ok ? 'B 最清楚！它說了要寫幾句、主角是誰、有什麼特別、寫給誰看。我就不用亂猜了！' : '這句還是沒說故事要寫什麼、寫給誰，我只好用猜的。再選一次！', ok ? 'yay' : 'huh'); render(G); });
      const done = st.bonus != null && OPTS[st.bonus].ok;
      G.setNext(done ? '去做小測驗' : '選一個最清楚的', done, G.done);
      return;
    }
    const c = CATS[st.cat], ok = st.right === 5 && st.made;
    m.innerHTML = `<div class="gamehead" style="padding:6px 14px"><span>第 ${st.ri + 1} / 2 位客人</span><span style="flex:1"></span><span>下了 ${st.roundTries} 次指令</span></div>
      <div class="vs"><div class="card"><small>客人想要的</small>${monSVG(st.t, 110)}</div>
      <div class="card" style="${ok ? 'outline:4px solid #2F9E55' : ''}"><small>阿芽做的</small>${st.made ? monSVG(st.made, 92) + `<div class="marks">${CATS.map((x) => `<span style="background:${st.made[x.k] === st.t[x.k] ? '#DFF3E6;color:#2F9E55' : '#FFE3D6;color:#C94F1E'}">${x.n}${st.made[x.k] === st.t[x.k] ? '✓' : '✗'}</span>`).join('')}</div>` : `<div style="height:110px;display:grid;place-items:center;font-size:54px;font-weight:900;color:#C9CBD3">?</div>`}</div></div>
      <div class="prompt">${promptText()}</div>
      ${ok ? '' : `<div class="cattabs" role="tablist">${CATS.map((x, i) => `<button role="tab" aria-selected="${i === st.cat}" class="${st.p[x.k] !== undefined ? 'set' : ''}" data-c="${i}">${x.n}</button>`).join('')}</div>
      <div class="optrow">${c.opts.map((v, i) => `<button class="tile" data-o="${i}" aria-pressed="${st.p[c.k] === v}">${optIcon(c, v)}${c.word(v)}</button>`).join('')}</div>
`}`;
    m.querySelectorAll('[data-c]').forEach((b) => b.onclick = () => { st.cat = +b.dataset.c; render(G); });
    m.querySelectorAll('[data-o]').forEach((b) => b.onclick = () => { const v = c.opts[+b.dataset.o]; if (st.p[c.k] === v) delete st.p[c.k]; else st.p[c.k] = v; if (st.cat < 4 && st.p[c.k] !== undefined) st.cat++; render(G); });
    if (ok) G.setNext(st.ri === 0 ? '下一位客人' : '加分關', true, () => { if (st.ri === 0) { st.ri = 1; st.t = st.ts[1]; st.p = {}; st.made = null; st.right = 0; st.cat = 0; st.roundTries = 0; G.say('第二位客人來了！這次你會怎麼下指令？', 'think'); } else { st.phase = 'bonus'; st.bonus = null; G.say('最後一題：選出最清楚的提示詞！', 'think'); } render(G); });
    else G.setNext('請阿芽做做看', true, () => make(G));
  }
  return {
    start(G) { st = { phase: 'make', ts: TARGETS(), ri: 0, p: {}, made: null, cat: 0, tries: 0, roundTries: 0, won: 0, right: 0 }; st.t = st.ts[0]; G.say('先不選任何卡片，直接按下面的「請阿芽做做看」，看看會怎樣？', 'think'); render(G); },
    stat() { return ['總共下了幾次指令', `${st ? st.tries : 0} 次`]; }
  };
})();

const QUIZ = [
  { q: '「畫一隻怪獸」和「畫一隻小小的、綠色、三隻眼睛的怪獸」，哪一個比較清楚？', opts: ['畫一隻怪獸', '畫一隻小小的、綠色、三隻眼睛的怪獸', '兩個一樣清楚，因為都是畫怪獸'], a: 1,
    hint: '哪一句說了顏色、大小和眼睛數？', why: '對！說出細節，AI 就不用亂猜，結果更接近你要的。' },
  { q: 'AI 能不能知道你心裡想的是什麼？', opts: ['有時候能，AI 會猜你在想什麼，而且都猜對', '不能，它只能照你寫的去做', '能，只要你打字的時候用很大的力氣'], a: 1,
    hint: '第一位客人只說「我要一隻怪獸」，阿芽做對了嗎？', why: '沒錯！AI 讀不到你的心，所以要把話說清楚。' }
];

LEVELS[7] = {
  no: 7, title: '把話說清楚', part: '身體＋喇叭',
  tasks: { story: '任務：做出客人想要的怪獸', bridge: '換你來下指令', game: '拼出提示詞，做出一模一樣的怪獸', quiz: '選一個答案，答錯可以再試' },
  story: STORY, more: MORE,
  bridge: BRIDGE, bridgeGo: '開始下指令',
  game, quiz: QUIZ,
  doneText: '阿芽長出了「身體」，胸口還有會說話的「喇叭」！記得：AI 讀不到你的心，提示詞說得越清楚，結果越接近你要的。'
};
})();
