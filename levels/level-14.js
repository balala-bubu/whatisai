/* ===================== 第 14 關：打造我的 AI 分類機 ===================== */
(() => {

/* 三個任務：每張卡片有幾個「特徵」數字，分類機用最近鄰（找最像的例子）來猜 */
const TASKS = /*TASKS*/{
  animal: { n: '動物分類', ic: '貓', classes: ['天上飛', '水裡游', '地上走'], cic: ['鳥', '魚', '狗'], feat: ['翅膀', '鰭', '腳', '毛', '住水裡', '體型大', '游泳'],
    items: { 鳥: [[1, 0, .5, 0, 0, 0, 0], 0], 魚: [[0, 1, 0, 0, 1, 0, 1], 1], 貓: [[0, 0, 1, 1, 0, 0, 0], 2],
      蜜蜂: [[1, 0, 1, 0, 0, 0, 0], 0], 金魚: [[0, 1, 0, 0, 1, 0, 1], 1], 狗: [[0, 0, 1, 1, 0, 0, 0], 2], 大象: [[0, 0, 1, 0, 0, 1, 0], 2], 企鵝: [[1, 0, .5, 0, 1, 0, 1], 1],
      蝴蝶: [[1, 0, 1, 0, 0, 0, 0], 0], 瓢蟲: [[1, 0, 1, 0, 0, 0, 0], 0], 鯨魚: [[0, 1, 0, 0, 1, 1, 1], 1], 章魚: [[0, 0, .8, 0, 1, 0, 1], 1], 長頸鹿: [[0, 0, 1, 1, 0, 1, 0], 2], 恐龍: [[0, 0, .5, 0, 0, 1, 0], 2] },
    train: ['鳥', '魚', '貓'], extra: ['蜜蜂', '金魚', '狗', '大象', '企鵝'], test: ['蝴蝶', '瓢蟲', '鯨魚', '章魚', '長頸鹿', '恐龍'] },
  fruit: { n: '水果分類', ic: '蘋果', classes: ['紅色', '黃色', '綠色'], cic: ['櫻桃', '檸檬', '葡萄'], feat: ['紅', '黃', '綠', '大', '籽多', '皮粗粗的'],
    items: { 蘋果: [[.9, .1, .1, .5, 0, 0], 0], 香蕉: [[0, 1, .1, .4, 0, 0], 1], 葡萄: [[0, 0, 1, 0, 0, 0], 2],
      櫻桃: [[1, 0, 0, 0, 0, 0], 0], 檸檬: [[0, 1, .2, .2, 1, .4], 1], 芭樂: [[0, .1, 1, .4, 1, .6], 2],
      草莓: [[1, 0, .2, .1, 1, .5], 0], 鳳梨: [[0, .8, .4, .9, 0, 1], 1], 奇異果: [[.4, .2, .5, .3, 1, 1], 2] },
    train: ['蘋果', '香蕉', '葡萄'], extra: ['櫻桃', '檸檬', '芭樂'], test: ['草莓', '鳳梨', '奇異果'] },
  trash: { n: '垃圾回收', ic: '寶特瓶', classes: ['紙類', '塑膠', '金屬'], cic: ['紙箱', '寶特瓶', '鐵罐'], feat: ['撕得破', '彎得動', '亮亮的', '透明', '硬硬的', '會吸水'],
    items: { 紙箱: [[1, 1, 0, 0, .5, 1], 0], 寶特瓶: [[0, 1, .4, 1, .3, 0], 1], 鐵罐: [[0, .3, 1, 0, 1, 0], 2],
      新聞: [[1, 1, 0, 0, 0, 1], 0], 玩: [[0, .7, .5, 0, .6, 0], 1], 汽水罐: [[0, .9, .85, 0, .4, 0], 2], 湯匙: [[0, 0, 1, 0, 1, 0], 2],
      書: [[1, .6, 0, 0, .6, 1], 0], 塑膠杯: [[0, .6, .6, 0, .7, 0], 1], 塑膠袋: [[.6, 1, .2, .6, 0, 0], 1], 鋁罐: [[0, .9, .9, 0, .4, 0], 2], 錢: [[0, 0, 1, 0, 1, 0], 2] },
    train: ['紙箱', '寶特瓶', '鐵罐'], extra: ['新聞', '玩', '汽水罐', '湯匙'], test: ['書', '塑膠杯', '塑膠袋', '鋁罐', '錢'] }
}/*END*/;
const NAME = { 玩: '海灘球', 錢: '硬幣' };
const nm = (w) => NAME[w] || w;
const dist = (a, b) => Math.sqrt(a.reduce((s, v, i) => s + (v - b[i]) ** 2, 0));
function classify(T, ex, w) { let best = null, bd = 1e9; ex.forEach((e) => { const d = dist(T.items[e][0], T.items[w][0]); if (d < bd - 1e-9) { bd = d; best = e; } }); return { c: T.items[best][1], near: best }; }
const RULES = [{ t: '不確定的時候，要說「我不知道」', ok: true }, { t: '一定要猜一個答案，不能說不知道', ok: false }, { t: '猜錯了也不用告訴別人', ok: false }];

const STORY = [
  { mood: 'happy', text: '我的大腦只差最後一塊，就要全部點亮了！最後的任務：這次換你當「AI 設計師」，做一台屬於你的分類機。',
    svg: `<rect width="400" height="360" fill="#FFF1BF"/>${A('pop', 0, chipSvg(200, 130, 0.9))}${Array.from({ length: 14 }, (_, i) => A('pop', 0.3 + i * 0.06, `<circle cx="${50 + (i % 7) * 50}" cy="${246 + Math.floor(i / 7) * 34}" r="13" fill="${i < 13 ? '#1D3FE0' : '#E2E2DE'}"/><text x="${50 + (i % 7) * 50}" y="${251 + Math.floor(i / 7) * 34}" text-anchor="middle" font-size="12" font-weight="900" fill="${i < 13 ? '#fff' : '#5A5E70'}">${i + 1}</text>`)).join('')}${A('wig', 1.4, ring(350, 280, 18, 1.4))}` },
  { mood: 'think', text: '設計 AI 要走六步：選任務、給例子、用新卡片測試、補例子修正、檢查每一類都公平、訂安全規則。',
    svg: `<rect width="400" height="360" fill="#DCE3FF"/>${[['書', '選任務'], ['好朋友', '給例子'], ['放大鏡', '測試'], ['鉛筆', '補例子'], ['足球', '查公平'], ['鎖', '安全規則']].map(([w, t], i) => A('pop', i * 0.25, `<g transform="translate(${20 + (i % 3) * 124} ${30 + Math.floor(i / 3) * 150})"><rect width="114" height="136" rx="18" fill="#fff"/><circle cx="20" cy="20" r="14" fill="#1D3FE0"/><text x="20" y="26" text-anchor="middle" font-size="16" font-weight="900" fill="#fff">${i + 1}</text>${pic(w, 57, 66, 64)}<text x="57" y="122" text-anchor="middle" font-size="17" font-weight="900">${t}</text></g>`)).join('')}` },
  { mood: 'learn', text: '每一步，你都在前面的關卡學過了：用例子教（第 2 關）、測試要用沒看過的題目、補例子才公平（第 11 關）、不確定要說不知道（第 8 關）。',
    svg: `<rect width="400" height="360" fill="#F3F3F1"/>${[[2, '用例子教'], [8, '會說不知道'], [11, '每一類都公平'], [13, '安全規則']].map(([n, t], i) => A('pop', i * 0.3, `<g transform="translate(20 ${24 + i * 74})"><rect width="360" height="62" rx="16" fill="#fff"/><circle cx="34" cy="31" r="20" fill="#2F9E55"/><text x="34" y="38" text-anchor="middle" font-size="16" font-weight="900" fill="#fff">${n}</text><text x="70" y="39" font-size="21" font-weight="900">第 ${n} 關：${t}</text></g>`)).join('')}` },
  { mood: 'happy', text: '設計 AI 的人，要為自己的設計負責。想清楚：這台機器可能會出什麼錯？誰可能會被影響？準備好了嗎？',
    svg: `<rect width="400" height="360" fill="#DFF3E6"/>${A('pop', 0, kidAll(200, 150))}${A('pop', 0.8, label(200, 280, '你是 AI 設計師！', '#1D3FE0', '#fff'))}` }
];
function kidAll(x, y) { return `<g transform="translate(${x} ${y}) scale(2)"><path d="M-36 70 C-36 34 36 34 36 70Z" fill="#FFD23F"/><circle cx="0" cy="6" r="30" fill="#F6D2B8"/><path d="M-30 4 C-32 -24 32 -24 30 4 C22 -10 -4 -12 -30 4Z" fill="#3A2A24"/>${EYE(-10, 8, 3.6)}${EYE(10, 8, 3.6)}<path d="M-8 20 q8 7 16 0" stroke="#C0505A" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M36 40 l14 -30" stroke="#A0582A" stroke-width="5" stroke-linecap="round"/><circle cx="52" cy="6" r="12" fill="#BFE8FF" stroke="#FFD23F" stroke-width="4"/></g>`; }
const MORE = '<b>想知道更多</b><br>真正的 AI 設計師，也會問自己：這台機器<b>可能會出什麼錯</b>？如果它分錯了，<b>誰可能會被影響</b>？例如垃圾分錯，回收廠的人就要多花力氣。<br>好的設計師會把可能出錯的地方寫清楚，讓用的人知道。';
const BRIDGE = [];

document.head.insertAdjacentHTML('beforeend', `<style>
.tasks3{display:flex;flex-direction:column;gap:8px}
.tasks3 button{background:#fff;border-radius:22px;padding:8px 14px;display:flex;align-items:center;gap:12px;font-size:20px;font-weight:900;text-align:left;border:4px solid transparent}
.tasks3 small{display:block;font-size:13px;color:var(--muted);font-weight:700}
.bins{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
.bins button{background:#fff;border-radius:16px;padding:4px 2px;display:flex;flex-direction:column;align-items:center;font-size:15px;font-weight:900;border:4px solid #DCE3FF;min-height:70px}
.bins .cnt{font-size:12px;color:var(--muted)}
.tgrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px}
.tgrid div{background:#fff;border-radius:12px;padding:2px;display:flex;flex-direction:column;align-items:center;font-size:12px;font-weight:900;border:3px solid transparent;line-height:1.25}
.tgrid div.ok{border-color:var(--green)}.tgrid div.bad{border-color:var(--orange)}
.cbars{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;font-size:12px;font-weight:900;text-align:center}
.cbars div{background:#fff;border-radius:10px;padding:3px}
.cbars i{display:block;height:8px;border-radius:4px;background:var(--lock);overflow:hidden;margin-top:2px}.cbars i b{display:block;height:100%;background:var(--green)}
</style>`);

const game = (() => {
  let st;
  const T = () => TASKS[st.task];
  function test() { const t = T(); st.res = t.test.map((w) => { const r = classify(t, st.ex, w); return { w, p: r.c, ok: r.c === t.items[w][1], near: r.near }; }); return st.res.filter((r) => r.ok).length; }
  function render(G) {
    const m = G.main;
    if (st.step === 0) {
      m.innerHTML = partBar(0, ['選任務', '給例子', '測試修正', '安全規則']) + head2('第 1 步：選一個任務', '你的分類機要分什麼？')
        + `<div class="tasks3">${Object.entries(TASKS).map(([k, t]) => `<button data-k="${k}">${picon(t.ic, 64)}<span>${t.n}<small>${t.classes.join('・')}</small></span></button>`).join('')}</div>`;
      m.querySelectorAll('[data-k]').forEach((b) => b.onclick = () => { st.task = b.dataset.k; st.step = 1; st.ex = []; st.ti = 0; G.say(`「${T().n}」！先給分類機例子：每張卡片，點它屬於哪一類。`, 'happy'); render(G); });
      G.setNext('選一個任務', false); return;
    }
    const t = T();
    if (st.step === 1) {
      const w = t.train[st.ti];
      m.innerHTML = partBar(1, ['選任務', '給例子', '測試修正', '安全規則'])
        + `<div class="gamehead" style="padding:6px 14px"><span>第 2 步：給例子</span><div class="meter"><i style="width:${st.ex.length / t.train.length * 100}%"></i></div><span>${st.ex.length} / ${t.train.length}</span></div>
        ${w ? `<div class="card" style="display:flex;flex-direction:column;align-items:center;padding:12px">${picon(w, 120)}<b style="font-size:24px">${nm(w)}</b><div class="note">它屬於哪一類？</div></div>` : `<div class="card" style="text-align:center;padding:16px"><b style="font-size:20px">例子都給好了！</b><div class="note">接下來用分類機「沒看過的」新卡片考它。</div></div>`}
        <div class="bins">${t.classes.map((c, i) => `<button data-c="${i}" ${w ? '' : 'disabled'}>${picon(t.cic[i], 40)}${c}<span class="cnt">${st.ex.filter((e) => t.items[e][1] === i).map(nm).join('、') || '還沒有例子'}</span></button>`).join('')}</div>`;
      m.querySelectorAll('[data-c]').forEach((b) => b.onclick = () => {
        const c = +b.dataset.c;
        if (t.items[w][1] !== c) { G.say(`「${nm(w)}」是「${t.classes[c]}」嗎？再想想看！`, 'huh'); return; }
        st.ex.push(w); st.ti++; G.say(st.ti < t.train.length ? `「${nm(w)}」放進「${t.classes[c]}」。下一張！` : '每一類都有一個例子了。按下面的按鈕，用新卡片測試！', 'learn'); render(G);
      });
      G.setNext(w ? '點卡片屬於哪一類' : '第 3 步：用新卡片測試', !w, () => { st.step = 2; const n = test(); st.tests = 1; G.say(n === t.test.length ? `${t.test.length} 張新卡片全部分對！不過真正的設計師還是會檢查每一類。` : `${t.test.length} 張新卡片，分對 ${n} 張。橘框的分錯了，從下面挑例子補進分類機！`, n === t.test.length ? 'yay' : 'think'); render(G); });
      return;
    }
    if (st.step === 2) {
      const per = t.classes.map((_, ci) => { const all = st.res.filter((r) => t.items[r.w][1] === ci); return [all.filter((r) => r.ok).length, all.length]; });
      const n = st.res.filter((r) => r.ok).length, done = n === t.test.length;
      const extra = t.extra.filter((w) => !st.ex.includes(w));
      m.innerHTML = partBar(2, ['選任務', '給例子', '測試修正', '安全規則'])
        + `<div class="note">新卡片考試（分類機沒看過）：</div>
        <div class="tgrid">${st.res.map((r) => `<div class="${r.ok ? 'ok' : 'bad'}">${picon(r.w, 46)}${nm(r.w)}<span style="color:${r.ok ? '#2F9E55' : '#C94F1E'}">${r.ok ? '✓' : '✗'} 猜${t.classes[r.p]}</span></div>`).join('')}</div>
        <div class="cbars">${t.classes.map((c, i) => `<div>${c}<br>${per[i][0]} / ${per[i][1]}<i><b style="width:${per[i][1] ? per[i][0] / per[i][1] * 100 : 0}%"></b></i></div>`).join('')}</div>
        ${done ? '' : `<div class="note">補例子（點一下放進分類機，會自動重新測試）：</div><div class="tray" style="display:flex;gap:4px;overflow-x:auto;background:#FFF8E8;border-radius:14px;padding:4px">${extra.map((w) => `<button data-x="${w}" style="flex:none;background:#fff;border-radius:12px;padding:2px 6px;display:flex;flex-direction:column;align-items:center;font-size:12px;font-weight:900">${picon(w, 40)}${nm(w)}<span style="color:#5A5E70">${t.classes[t.items[w][1]]}</span></button>`).join('')}</div>`}`;
      m.querySelectorAll('[data-x]').forEach((b) => b.onclick = () => {
        st.ex.push(b.dataset.x); st.added++; st.tests++;
        const before = n, after = test();
        const bad = st.res.find((r) => !r.ok);
        if (after === t.test.length) G.say(`全部分對了！你補了 ${st.added} 個例子，每一類都照顧到了。`, 'yay');
        else if (after > before) G.say(`變好了！分對 ${after} 張。還有「${nm(bad.w)}」分錯，它最像「${nm(bad.near)}」，再補更像它的例子吧。`, 'learn');
        else G.say(`這個例子沒幫上「${nm(bad.w)}」。它最像「${nm(bad.near)}」，想想看，哪個例子跟它比較像？`, 'think');
        render(G);
      });
      G.setNext(done ? '第 4 步：訂安全規則' : `還有 ${t.test.length - n} 張分錯`, done, () => { st.step = 3; st.rule = null; G.say('最後，幫分類機訂一條安全規則！', 'think'); render(G); });
      return;
    }
    const ok = st.rule != null && RULES[st.rule].ok;
    m.innerHTML = partBar(3, ['選任務', '給例子', '測試修正', '安全規則']) + head2('第 4 步：選一條安全規則', '分類機遇到不確定的東西時，應該怎麼做？')
      + RULES.map((r, i) => `<button class="opt ${st.rule === i ? (r.ok ? 'right' : 'wrong') : ''}" data-r="${i}" ${ok ? 'disabled' : ''}><b>${'ABC'[i]}</b>${r.t}</button>`).join('')
      + (ok ? `<button class="btn ghost" id="card">${picon('名牌', 30)} 看我的 AI 卡（可以列印）</button>` : '');
    m.querySelectorAll('[data-r]').forEach((b) => b.onclick = () => { st.rule = +b.dataset.r; G.say(RULES[st.rule].ok ? '很好的規則！不確定就說不知道，才不會把錯的答案說得很有把握。你的分類機完成了！' : '還記得第 8 關嗎？AI 亂猜又很有把握，會誤導人喔。', RULES[st.rule].ok ? 'yay' : 'huh'); render(G); });
    const cb = m.querySelector('#card'); if (cb) cb.onclick = () => card();
    G.setNext(ok ? '去做期末總測驗' : '選一條規則', ok, G.done);
  }
  function card() {
    const t = T(), d = new Date();
    printBox(`<svg viewBox="0 0 400 520" role="img" aria-label="我的 AI 卡"><rect x="6" y="6" width="388" height="508" rx="26" fill="#fff" stroke="#1D3FE0" stroke-width="10"/><rect x="6" y="6" width="388" height="86" rx="26" fill="#1D3FE0"/><rect x="6" y="60" width="388" height="32" fill="#1D3FE0"/>
      <text x="200" y="58" text-anchor="middle" font-size="30" font-weight="900" fill="#fff">我的 AI 卡</text>
      ${pic(t.ic, 76, 150, 90)}<text x="140" y="138" font-size="16" font-weight="700" fill="#5A5E70">任務</text><text x="140" y="170" font-size="28" font-weight="900" fill="#15172A">${t.n}</text>
      ${t.classes.map((c, i) => `<g transform="translate(${34 + i * 114} 214)"><rect width="104" height="92" rx="14" fill="#F3F3F1"/>${pic(t.cic[i], 52, 38, 50)}<text x="52" y="80" text-anchor="middle" font-size="16" font-weight="900">${c}</text></g>`).join('')}
      <text x="34" y="350" font-size="18" font-weight="900" fill="#15172A">例子數量：${st.ex.length} 個</text>
      <text x="34" y="384" font-size="18" font-weight="900" fill="#15172A">測試次數：${st.tests} 次（補了 ${st.added} 個例子）</text>
      <text x="34" y="418" font-size="18" font-weight="900" fill="#15172A">新卡片考試：${t.test.length} / ${t.test.length} 分對</text>
      <rect x="28" y="436" width="344" height="48" rx="12" fill="#DFF3E6"/><text x="200" y="467" text-anchor="middle" font-size="17" font-weight="900" fill="#2F9E55">安全規則：${RULES[st.rule].t}</text>
      <text x="370" y="504" text-anchor="end" font-size="13" fill="#5A5E70">${d.getFullYear()}.${d.getMonth() + 1}.${d.getDate()}</text></svg>`);
  }
  return {
    start(G) { st = { step: 0, ex: [], added: 0, tests: 0 }; G.say('你是 AI 設計師！先選一個任務。', 'happy'); render(G); },
    stat() { return ['補了幾個例子', `${st ? st.added : 0} 個`]; }
  };
})();

/* 期末總測驗：12 題生活情境新題（不是前面關卡的原題），每次抽 10 題；選項順序由引擎隨機打亂 */
const FINAL = [
  { q: '【第 1 關】相簿 App 把你家的狗標成「貓」。最可能的原因是什麼？', opts: ['AI 用看過的例子找規律來猜，這次猜錯了', 'AI 一定是壞掉了，所以什麼都猜不對', '有人偷偷把標籤改掉了'], a: 0, hint: '還記得阿芽把狐狸猜成貓嗎？', why: '對！AI 是用規律猜的，常常對，但也會猜錯。（複習：第 1 關）' },
  { q: '【第 2 關】想讓 AI 把東西分得更準，哪個做法最好？', opts: ['把分類的規則大聲念給它聽', '多給它幾個分好類的例子，猜錯時告訴它正確答案', '只給它看一次例子，之後不再理它'], a: 1, hint: '阿芽的準確度是在什麼時候往上升的？', why: '沒錯！例子越多、猜錯時有人糾正，AI 就越準。（複習：第 2 關）' },
  { q: '【第 3 關】一張照片被縮得只剩很少的像素，AI 認它會怎麼樣？', opts: ['會變得更準，因為東西比較簡單', '比較容易猜錯，因為細節不見了', '完全不受影響'], a: 1, hint: '只剩 16 格的時候，蘋果和番茄分得出來嗎？', why: '對！像素太少，細節不見，AI 就容易猜錯。（複習：第 3 關）' },
  { q: '【第 5 關】AI 怎麼知道「西瓜」和「香蕉」的意思比較近？', opts: ['它們的字長得很像', '它們常常出現在很像的句子裡，例如「我喜歡吃＿＿」', 'AI 翻字典查到的'], a: 1, hint: '貓和狗為什麼是鄰居？', why: '沒錯！常出現在很像句子裡的詞，意思通常很像。（複習：第 5 關）' },
  { q: '【第 6 關】你把同一個問題問聊天機器人兩次，得到不一樣的答案，為什麼？', opts: ['它第一次一定是騙你的', '它是照機率一個詞一個詞接下去，所以每次可能不同', '網路剛好不穩定'], a: 1, hint: '阿芽每次「再來一次」，接出的故事一樣嗎？', why: '對！AI 是照機率猜下一個詞，不是背答案。（複習：第 6 關）' },
  { q: '【第 7 關】想請 AI 幫你寫生日卡片，哪一句說得最清楚？', opts: ['寫一張生日卡片', '快點幫我寫生日卡片！', '幫我寫一張給 8 歲妹妹的生日卡片，三句話，要有恐龍'], a: 2, hint: '哪一句說了給誰、寫多長、有什麼內容？', why: '沒錯！說得越清楚，AI 越不用亂猜。（複習：第 7 關）' },
  { q: '【第 8 關】朋友說：「AI 說這種藥可以多吃一點。」你該怎麼辦？', opts: ['AI 說的應該沒錯，照做', '不要只聽 AI，先問大人', '先在網路上隨便找一個說法'], a: 1, hint: '身體、安全、金錢的事，風險紅綠燈是什麼顏色？', why: '對！和身體有關的事，一定要問大人。（複習：第 8 關）' },
  { q: '【第 9 關】問 AI「今天的天氣」，它答錯了。最可能的原因是什麼？', opts: ['它的知識有截止日，沒有今天的資料', '它今天心情不好', '它不喜歡回答天氣'], a: 0, hint: '阿芽的記憶停在什麼時候？', why: '沒錯！AI 的知識有截止日，要先查最新資料才準。（複習：第 9 關）' },
  { q: '【第 10 關】老師問你的圖畫是怎麼完成的，誠實的說法是什麼？', opts: ['說全部都是自己畫的', '說哪些地方用了 AI 幫忙、哪些是自己想的', '什麼都不說'], a: 1, hint: '用 AI 幫忙的作品要怎麼做？', why: '對！誠實說出哪裡用了 AI，也是尊重原創作者。（複習：第 10 關）' },
  { q: '【第 11 關】語音助理常聽不懂某個地方的口音。要讓它更公平，該怎麼做？', opts: ['讓它多學各種口音的例子，並檢查每一種的表現', '請那些人不要再用它', '只給它最多人說的口音'], a: 0, hint: '怎麼讓阿芽不再只選圓形的怪獸？', why: '沒錯！給它各種不同的例子，再檢查每一種有沒有被照顧到。（複習：第 11 關）' },
  { q: '【第 12 關】接到一通聲音像爸爸、急著要你轉帳的電話，該怎麼做？', opts: ['聲音一模一樣，馬上轉帳', '先掛掉，再打給爸爸本人確認', '一直問它問題，直到聽出破綻'], a: 1, hint: '找不到破綻，就代表一定是真的嗎？', why: '對！先掛掉再確認最安全。（複習：第 12 關）' },
  { q: '【第 13 關】AI 說要先知道你的全名和學校，才能幫你寫自我介紹。你該怎麼做？', opts: ['照實告訴它，這樣寫得比較好', '不給，改成「我是一位小學生」就好', '只要它說不會外流就給'], a: 1, hint: '提示詞清潔器裡，名字和學校最後怎麼處理？', why: '沒錯！個人資料不打給 AI，用安全的說法一樣幫得上忙。（複習：第 13 關）' }
];
function makeQuiz() { return shuffle(FINAL.slice()).slice(0, 10); }

LEVELS[14] = {
  no: 14, title: '打造我的 AI 分類機', part: '盆栽小芽＋披風',
  tasks: { story: '任務：做一台自己的分類機', bridge: '', game: '選任務、給例子、測試修正、安全規則', quiz: '期末總測驗：10 題，答錯可以再試' },
  story: STORY, more: MORE,
  bridge: BRIDGE, bridgeGo: '開始設計',
  game, quiz: makeQuiz(), makeQuiz,
  doneText: '阿芽長出了頭頂的小芽和披風，變成完全體了！你走完了設計 AI 的每一步。恭喜你成為真正的 AI 小偵探！'
};
})();
