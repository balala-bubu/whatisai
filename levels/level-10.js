/* ===================== 第 10 關：AI 是幫手還是代勞者 ===================== */
(() => {

const kid = (x, y, s, mood = 'smile') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-34 60 C-34 26 34 26 34 60Z" fill="#F7A8CB"/><circle cx="0" cy="0" r="30" fill="#F6D2B8"/><path d="M-32 -2 C-34 -30 34 -30 32 -2 C26 -16 -6 -20 -32 -2Z" fill="#3A2A24"/><path d="M-32 -4 C-40 10 -36 26 -30 30 L-26 0Z M32 -4 C40 10 36 26 30 30 L26 0Z" fill="#3A2A24"/>${EYE(-10, 2, 3.6)}${EYE(10, 2, 3.6)}${mood === 'sad' ? '<path d="M-8 18 q8 -6 16 0" stroke="#C0505A" stroke-width="3" fill="none" stroke-linecap="round"/>' : '<path d="M-8 14 q8 7 16 0" stroke="#C0505A" stroke-width="3" fill="none" stroke-linecap="round"/>'}<ellipse cx="-18" cy="12" rx="5" ry="3" fill="#F7A8CB"/><ellipse cx="18" cy="12" rx="5" ry="3" fill="#F7A8CB"/></g>`;
const NO = (x, y, r = 30) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="none" stroke="#E8443A" stroke-width="7"/><path d="M${-r * 0.7} ${r * 0.7} L${r * 0.7} ${-r * 0.7}" stroke="#E8443A" stroke-width="7" stroke-linecap="round"/></g>`;

const STORY = [
  { mood: 'happy', text: '今天的任務：小安的美勞作業是「畫一隻世界上沒有的動物」，我要來幫忙！',
    svg: `<rect width="400" height="360" fill="#FFF1BF"/>${A('pop', 0, kid(120, 160, 2))}${A('pop', 0.5, pic('調色盤', 290, 110, 110))}${A('pop', 0.8, pic('鉛筆', 300, 200, 80))}${A('pop', 1.3, label(200, 290, '任務：幫小安完成美勞作業', '#1D3FE0', '#fff', 19))}` },
  { mood: 'huh', text: '我說：「我幫你全部畫好吧！」小安很開心。可是老師問她怎麼想出來的，她一句話也說不出來……',
    svg: `<rect width="400" height="360" fill="#FCDDEB"/>${A('fly', 0, photo(20, 26, 170, 190, '#DCE3FF', `<g transform="translate(77 86)">${monster(0, 40, 0.8, { col: 'purple', eyes: 3, horn: true, shape: 'spiky' })}</g>`, -3, '阿芽畫的'))}${A('pop', 0.8, kid(290, 120, 1.6, 'sad'))}${A('pop', 1.2, say2(290, 30, '我也不知道……'))}${A('pop', 1.6, label(200, 280, '作業是阿芽做的', '#15172A', '#fff'))}` },
  { mood: 'think', text: '如果我幫你把作業全部做完，你的大腦就沒有機會運動了。這叫「代勞」，就是別人替你做完。',
    svg: `<rect width="400" height="360" fill="#F3F3F1"/>${A('pop', 0, `<g transform="translate(110 140)"><ellipse rx="80" ry="64" fill="#F7A8CB"/><path d="M-50 -20 q20 -20 40 0 q20 20 40 0 q10 -10 20 -6 M-60 20 q20 -16 40 4 q20 16 50 -4" stroke="#E98BB2" stroke-width="8" fill="none" stroke-linecap="round"/><text y="100" text-anchor="middle" font-size="20" font-weight="900">你的大腦</text></g>`)}${A('pop', 0.6, `<g transform="translate(300 120)">${pic('睡覺', 0, 0, 120)}</g>`)}${A('pop', 1.1, label(300, 200, '沒運動到', '#15172A', '#fff', 18))}${A('pop', 1.6, label(200, 280, '代勞 = 別人替你做完', '#E8443A', '#fff', 20))}` },
  { mood: 'yay', text: '所以我改當「靈感小幫手」：給點子、出題、解釋。小安自己選了「鯨魚＋圖書館」，畫出一隻會借書的鯨魚！',
    svg: `<rect width="400" height="360" fill="#DFF3E6"/>${A('pop', 0, `<rect x="20" y="20" width="110" height="90" rx="16" fill="#fff"/>${pic('鯨魚', 75, 65, 80)}`)}${A('pop', 0.3, '<text x="150" y="76" font-size="36" font-weight="900" fill="#1D3FE0">＋</text>')}${A('pop', 0.5, `<rect x="186" y="20" width="110" height="90" rx="16" fill="#fff"/>${pic('圖書館', 241, 65, 80)}`)}${A('pop', 0.8, pic('燈泡', 345, 60, 70))}${A('fly', 1.2, photo(90, 128, 220, 170, '#DCF0FF', `${pic('鯨魚', 102, 74, 130)}${pic('書', 132, 96, 56)}`, 2, '小安自己畫的'))}` },
  { mood: 'learn', text: 'AI 也會畫圖、作曲、把照片換成不同畫風。可是它是看過很多人的作品才學會的，所以要尊重原來的創作者。',
    svg: `<rect width="400" height="360" fill="#DCE3FF"/>${[['調色盤', 70], ['音符', 200], ['鉛筆', 330]].map(([w, x], i) => A('pop', i * 0.25, `<rect x="${x - 56}" y="24" width="112" height="112" rx="18" fill="#fff"/>${pic(w, x, 80, 84)}`)).join('')}${A('pop', 1.0, '<path d="M200 150 v40" stroke="#15172A" stroke-width="5" stroke-linecap="round"/>')}${A('pop', 1.2, `${[60, 120, 180, 240, 300].map((x, i) => kid(x + 20, 236, 0.7, 'smile')).join('')}`)}${A('pop', 1.8, label(200, 290, '尊重原來的創作者', '#1D3FE0', '#fff'))}` },
  { mood: 'happy', text: '點子和選擇，由你決定；用 AI 幫忙做的作品，要誠實告訴大家哪裡用了 AI。',
    svg: `<rect width="400" height="360" fill="#FFF1BF"/>${A('pop', 0, photo(90, 20, 220, 200, '#DCF0FF', `${pic('鯨魚', 102, 70, 130)}${pic('書', 132, 92, 56)}`, -2))}${A('pop', 0.8, `<g transform="translate(200 220)"><rect x="-130" y="0" width="260" height="46" rx="12" fill="#fff" stroke="#15172A" stroke-width="3"/><text y="30" text-anchor="middle" font-size="17" font-weight="900">點子：小安＋阿芽給的靈感</text></g>`)}${A('pop', 1.4, label(200, 286, '誠實標示哪裡用了 AI', '#2F9E55', '#fff'))}` }
];
const MORE = '<b>想知道更多</b><br>AI 是看過很多人的畫和音樂，才學會畫畫和作曲的。那些作品原本是畫家、音樂家辛苦創作的，所以要<b>尊重原創作者</b>，不能把別人的作品說成是自己的。<br>用 AI 幫忙做出來的作品，要<b>誠實標示</b>，例如「圖片由 AI 協助製作」。';
const BRIDGE = [
  { mood: 'happy', text: '三個挑戰：先分分看哪些是「幫手」、哪些是「代勞」，再用點子混合機畫畫，最後聽音樂猜猜看！',
    svg: () => `<rect width="400" height="360" fill="#FFF1BF"/>${[['好朋友', '幫手？代勞？'], ['燈泡', '點子混合機'], ['音符', '聽聽看']].map(([w, t], i) => A('pop', i * 0.3, `<g transform="translate(${14 + i * 128} 70)"><rect width="116" height="170" rx="18" fill="#fff" stroke="#15172A" stroke-width="3"/><text x="58" y="34" text-anchor="middle" font-size="26" font-weight="900" fill="#1D3FE0">${i + 1}</text>${pic(w, 58, 92, 74)}<text x="58" y="152" text-anchor="middle" font-size="16" font-weight="900">${t}</text></g>`)).join('')}` }
];

/* ---- 第一部分：請求卡 ---- */
const REQ = [
  { ic: '計算機', t: '幫我出 5 題乘法練習', h: true },
  { ic: '日記', t: '幫我寫完今天的日記', h: false },
  { ic: '下雨', t: '解釋為什麼會下雨', h: true },
  { ic: '書', t: '幫我寫好整篇讀書心得', h: false },
  { ic: '燈泡', t: '給我 3 個畫畫的點子', h: true },
  { ic: '作業簿', t: '把數學作業答案全部寫出來', h: false },
  { ic: '鉛筆', t: '幫我檢查作文有沒有錯字', h: true },
  { ic: '調色盤', t: '幫我畫好美勞作業交給老師', h: false }
];
/* ---- 第二部分：點子混合機 ---- */
const MIX_A = ['鯨魚', '恐龍', '企鵝', '兔子', '章魚', '長頸鹿'], MIX_B = ['圖書館', '城堡', '火山', '公車', '冰淇淋', '森林'];
/* ---- 第三部分：音樂（真的在瀏覽器裡學一點點旋律，再自己作曲） ---- */
const SONGS = [
  'C C G G A A G F F E E D D C G G F F E E D G G F F E E D C C G G A A G F F E E D D C',   // 小星星（傳統兒歌）
  'E D C D E E E D D D E G G E D C D E E E E D D E D C',                                     // 瑪莉有隻小綿羊（傳統兒歌）
  'C D E C C D E C E F G E F G G A G F E C G A G F E C C G C C G C'                         // 兩隻老虎（傳統兒歌）
].map((s) => s.split(' '));
const NEXT = {}; SONGS.forEach((s) => s.forEach((n, i) => { if (i) (NEXT[s[i - 1]] = NEXT[s[i - 1]] || []).push(n); }));
const compose = () => { const out = ['C']; while (out.length < 14) { const c = NEXT[out[out.length - 1]] || ['C']; out.push(c[Math.floor(Math.random() * c.length)]); } out.push('C'); return out; };
const HUMAN = SONGS[0].slice(0, 14);
const FREQ = { C: 523.3, D: 587.3, E: 659.3, F: 698.5, G: 784, A: 880, B: 987.8 };
let actx = null;
function play(notes, onNote, onEnd) {
  try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { actx = null; }
  const step = 340; notes.forEach((n, i) => setTimeout(() => {
    onNote(i);
    if (actx) { const o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime; o.type = 'triangle'; o.frequency.value = FREQ[n]; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.25, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3); o.connect(g).connect(actx.destination); o.start(t); o.stop(t + 0.32); }
  }, i * step));
  setTimeout(onEnd, notes.length * step + 200);
}
const roll = (notes, at) => `<svg viewBox="0 0 300 70" width="100%" height="62" aria-hidden="true"><rect width="300" height="70" rx="10" fill="#F3F3F1"/>${notes.map((n, i) => { const y = 60 - 'CDEFGAB'.indexOf(n) * 8; return `<rect x="${8 + i * 19}" y="${y - 6}" width="15" height="9" rx="4" fill="${i === at ? '#FF6B2C' : i < at ? '#1D3FE0' : '#B9C6FF'}"/>`; }).join('')}</svg>`;

document.head.insertAdjacentHTML('beforeend', `<style>
.lever{display:flex;align-items:center;gap:8px;justify-content:center}
.slot{width:96px;height:96px;border-radius:20px;background:#fff;display:grid;place-items:center;border:4px solid var(--blue)}
.slot.spin svg{animation:bob .25s linear infinite}
.pad{background:#fff;border-radius:20px;overflow:hidden;touch-action:none;border:3px solid #D6D6D0}
.pad canvas{display:block;width:100%;height:200px}
.pens{display:flex;gap:6px;justify-content:center;align-items:center}
.pens button{width:40px;height:40px;border-radius:20px;border:4px solid #fff;box-shadow:0 0 0 2px #D6D6D0}
.pens button[aria-pressed=true]{box-shadow:0 0 0 3px var(--ink)}
.song{background:#fff;border-radius:20px;padding:8px 12px;display:flex;flex-direction:column;gap:4px;border:4px solid transparent}
.song.pick{border-color:var(--blue)}
</style>`);

const game = (() => {
  let st;
  function render(G) {
    const m = G.main;
    if (st.part === 0) {
      const r = REQ[st.i], ok = st.ans === r.h;
      m.innerHTML = partBar(0, ['幫手？代勞？', '點子混合機', '聽聽看'])
        + `<div class="gamehead" style="padding:6px 14px"><span>第 ${st.i + 1} / ${REQ.length} 張</span><div class="meter"><i style="width:${(st.i + ok) / REQ.length * 100}%"></i></div></div>
        <div class="card" style="display:flex;flex-direction:column;align-items:center;gap:6px;padding:16px">${picon(r.ic, 110)}<div class="note">有人對 AI 說：</div><b style="font-size:22px;text-align:center">「${r.t}」</b></div>
        <div class="two"><button class="btn green" data-h="1" ${ok ? 'disabled' : ''}>幫手</button><button class="btn orange" data-h="0" ${ok ? 'disabled' : ''}>代勞</button></div>`;
      m.querySelectorAll('[data-h]').forEach((b) => b.onclick = () => { st.ans = b.dataset.h === '1'; const good = st.ans === r.h; if (good && !st.miss) st.sortRight++; if (!good) st.miss = true; G.say(good ? (r.h ? '這是「幫手」！AI 幫你練習、解釋、給點子，最後還是你自己動腦。' : '這是「代勞」！AI 直接幫你做完，你的大腦就沒運動到了。') : '再想想：做完以後，是誰學到了東西？', good ? 'happy' : 'huh'); render(G); });
      const last = st.i === REQ.length - 1;
      G.setNext(ok ? (last ? '下一部分：點子混合機' : '下一張') : '選幫手或代勞', ok, () => { st.ans = null; st.miss = false; if (last) { st.part = 1; st.mix = null; st.ink = 0; G.say('拉一下拉桿，我給你兩個點子，你來把它們混在一起畫出來！', 'think'); } else st.i++; render(G); });
      return;
    }
    if (st.part === 1) {
      const [a, b] = st.mix || ['', ''];
      m.innerHTML = partBar(1, ['幫手？代勞？', '點子混合機', '聽聽看'])
        + `<div class="lever"><div class="slot ${st.spin ? 'spin' : ''}">${a ? picon(a, 76) : '<b style="font-size:40px;color:#C9CBD3">?</b>'}</div><b style="font-size:30px;color:#1D3FE0">＋</b><div class="slot ${st.spin ? 'spin' : ''}">${b ? picon(b, 76) : '<b style="font-size:40px;color:#C9CBD3">?</b>'}</div><button class="small" id="pull" style="min-height:96px;border-radius:20px">拉<br>桿</button></div>
        <div class="feed">${a ? `點子：<b style="color:#1D3FE0">${a}＋${b}</b>　你來畫！` : '先拉拉桿拿點子'}</div>
        <div class="pad"><canvas id="cv" width="680" height="440" aria-label="畫布"></canvas></div>
        <div class="pens">${['#15172A', '#1D3FE0', '#E8443A', '#2F9E55', '#FFB020'].map((c) => `<button data-p="${c}" style="background:${c}" aria-pressed="${st.pen === c}" aria-label="顏色"></button>`).join('')}<button class="small" id="clr" style="min-height:40px;padding:4px 12px;white-space:nowrap;flex:none">擦掉</button></div>`;
      const cv = m.querySelector('#cv'), cx = cv.getContext('2d');
      if (st.img) { const im = new Image(); im.onload = () => cx.drawImage(im, 0, 0); im.src = st.img; }
      let down = false, last = null;
      const pt = (e) => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * cv.width, (e.clientY - r.top) / r.height * cv.height]; };
      cv.onpointerdown = (e) => { if (!st.mix) { G.say('先拉拉桿拿點子！', 'think'); return; } down = true; last = pt(e); cv.setPointerCapture(e.pointerId); };
      cv.onpointermove = (e) => { if (!down) return; const p = pt(e); cx.strokeStyle = st.pen; cx.lineWidth = 9; cx.lineCap = 'round'; cx.beginPath(); cx.moveTo(...last); cx.lineTo(...p); cx.stroke(); st.ink += Math.hypot(p[0] - last[0], p[1] - last[1]); last = p; };
      cv.onpointerup = cv.onpointercancel = () => { if (!down) return; down = false; st.img = cv.toDataURL(); if (st.ink > 600 && !st.praised) { st.praised = true; G.say(`好有創意！「${a}＋${b}」是阿芽給的點子，但怎麼畫、畫成什麼樣子，都是你自己決定的。`, 'yay'); } setN(); };
      m.querySelector('#clr').onclick = () => { cx.clearRect(0, 0, cv.width, cv.height); st.img = null; st.ink = 0; st.praised = false; setN(); };
      m.querySelectorAll('[data-p]').forEach((b2) => b2.onclick = () => { st.pen = b2.dataset.p; m.querySelectorAll('[data-p]').forEach((x) => x.setAttribute('aria-pressed', x.dataset.p === st.pen)); });
      m.querySelector('#pull').onclick = () => {
        st.spin = true; st.img = null; st.ink = 0; st.praised = false; let k = 0;
        const iv = setInterval(() => { st.mix = [MIX_A[Math.floor(Math.random() * 6)], MIX_B[Math.floor(Math.random() * 6)]]; if (++k > 8) { clearInterval(iv); st.spin = false; st.pulls++; G.say(`點子出來了：「${st.mix[0]}＋${st.mix[1]}」！牠會長什麼樣子？在畫布上畫出來吧。不喜歡可以再拉一次。`, 'happy'); } if (m.isConnected) render(G); }, 90);
      };
      const setN = () => G.setNext(st.ink > 600 ? '下一部分：聽聽看' : '在畫布上畫出你的點子', st.ink > 600, () => { st.part = 2; st.order = Math.random() < 0.5 ? ['ai', 'human'] : ['human', 'ai']; st.ai = compose(); st.heard = new Set(); st.guess = null; st.why = null; G.say('有一段音樂是人寫的兒歌，一段是我剛剛自己作的曲。先聽兩段，再猜哪一段是 AI 做的！', 'think'); render(G); });
      setN(); return;
    }
    const tunes = { ai: st.ai, human: HUMAN };
    m.innerHTML = partBar(2, ['幫手？代勞？', '點子混合機', '聽聽看'])
      + st.order.map((k, i) => `<div class="song ${st.guess === i ? 'pick' : ''}"><div style="display:flex;align-items:center;gap:8px">${picon('音符', 36)}<b style="font-size:18px;flex:1">音樂 ${'AB'[i]}${st.guess != null && st.revealed ? `：${k === 'ai' ? '阿芽作曲' : '傳統兒歌《小星星》'}` : ''}</b><button class="small" data-play="${i}">${st.playing === i ? '播放中…' : '▶ 播放'}</button></div>${st.revealed ? '' : `<div id="roll${i}">${roll(tunes[k], st.at && st.playing === i ? st.at : -1)}</div>`}</div>`).join('')
      + (st.heard.size < 2 ? '<div class="feed">兩段都聽完，才能猜喔</div>'
        : st.guess == null || !st.revealed ? `<div class="qn">哪一段是 AI 做的？</div><div class="two">${[0, 1].map((i) => `<button class="btn ghost" data-g="${i}">音樂 ${'AB'[i]}</button>`).join('')}</div>`
          : `<div class="qn">為什麼要標示「這是 AI 做的」？</div>${['這樣大家才知道哪裡用了 AI，也是尊重原來的創作者', '因為 AI 的音樂一定比較難聽', '不用標示，沒有人會發現'].map((t, i) => `<button class="opt ${st.why === i ? (i === 0 ? 'right' : 'wrong') : ''}" data-w="${i}" ${st.why === 0 ? 'disabled' : ''} style="min-height:48px;padding:6px 12px;font-size:16px"><b>${'ABC'[i]}</b>${t}</button>`).join('')}`);
    m.querySelectorAll('[data-play]').forEach((b) => b.onclick = () => {
      if (st.playing != null) return; const i = +b.dataset.play; st.playing = i; st.at = 0; render(G);
      play(tunes[st.order[i]], (n) => { st.at = n; const el = m.querySelector('#roll' + i); if (el) el.innerHTML = roll(tunes[st.order[i]], n); }, () => { st.playing = null; st.heard.add(i); if (m.isConnected) render(G); });
    });
    m.querySelectorAll('[data-g]').forEach((b) => b.onclick = () => { st.guess = +b.dataset.g; st.revealed = true; const right = st.order[st.guess] === 'ai'; if (right) st.musicRight = 1; G.say(right ? '猜對了！我是學了三首兒歌「哪個音後面常接哪個音」，再自己一個音一個音接出來的。' : `其實音樂 ${'AB'[st.order.indexOf('ai')]} 才是我做的！AI 做的作品，有時候很難分辨。`, right ? 'yay' : 'huh'); render(G); });
    m.querySelectorAll('[data-w]').forEach((b) => b.onclick = () => { st.why = +b.dataset.w; G.say(st.why === 0 ? '對！誠實標示，大家就知道哪裡用了 AI，也是尊重寫兒歌的人。' : '再想想，標示是為了誠實和尊重喔。', st.why === 0 ? 'yay' : 'huh'); render(G); });
    G.setNext(st.why === 0 ? '去做小測驗' : '聽一聽、猜一猜', st.why === 0, G.done);
  }
  return {
    start(G) { st = { part: 0, i: 0, ans: null, miss: false, sortRight: 0, pen: '#15172A', pulls: 0, heard: new Set(), playing: null }; G.say('這些請求，AI 是在當「幫手」，還是「代勞」？', 'think'); render(G); },
    stat() { return ['幫手代勞分對', `${st ? st.sortRight : 0} / ${REQ.length}`]; }
  };
})();

const QUIZ = [
  { q: '「幫我寫完讀書心得」是幫手還是代勞？', opts: ['幫手', '代勞', '都不是'], a: 1,
    hint: '寫完以後，是誰學到了東西？', why: '對！AI 直接幫你寫完就是代勞，你的大腦沒機會運動。' },
  { q: '用 AI 幫忙做出的作品，應該怎麼做？', opts: ['說全部都是自己做的，這樣比較厲害', '誠實告訴大家哪裡用了 AI', '什麼都不說，反正老師看不出來'], a: 1,
    hint: '聽聽看的最後一題，你選了什麼？', why: '沒錯！誠實標示哪裡用了 AI，也是尊重原創作者。' }
];

LEVELS[10] = {
  no: 10, title: 'AI 是幫手還是代勞者', part: '工具腰帶',
  tasks: { story: '任務：幫小安完成美勞作業', bridge: '三個挑戰', game: '分一分、畫一畫、聽一聽', quiz: '選一個答案，答錯可以再試' },
  story: STORY, more: MORE,
  bridge: BRIDGE, bridgeGo: '開始挑戰',
  game, quiz: QUIZ,
  doneText: '阿芽繫上了「工具腰帶」，插著畫筆和尺！記得：讓 AI 當幫手不當代勞者；點子和選擇由你決定，用了 AI 要誠實標示。'
};
})();
