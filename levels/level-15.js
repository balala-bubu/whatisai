/* ===================== 第 15 關（隱藏關）：幫小碼變善良 =====================
   完成第 14 關、看完最終章後才出現。亂碼魔王的核心晶片「小碼」其實只是想交朋友、用錯了方法；
   阿芽和孩子一起把 14 關學到的事一件一件教給它（＝總複習），教會一件，小碼的「善良計量表」就長一格。 */
(() => {

/* 小碼：k＝善良程度 0～1。0 是紅色怒眼，中間是難過的圓眼，1 是綠色笑臉 */
const mix = (a, b, k) => '#' + [0, 1, 2].map((i) => { const x = parseInt(a.slice(1 + i * 2, 3 + i * 2), 16), y = parseInt(b.slice(1 + i * 2, 3 + i * 2), 16); return Math.round(x + (y - x) * k).toString(16).padStart(2, '0'); }).join('');
const xiaoma = (x, y, s, k = 0) => {
  const eye = mix('#FF2E4D', '#7EE2A8', k), pin = mix('#FF3EA5', '#E8B931', k), body = mix('#2A0F38', '#2A2D45', k);
  const pins = [0, 1, 2, 3].map((i) => `<rect x="${-30 + i * 20 - 4}" y="-62" width="8" height="16" rx="2"/><rect x="${-30 + i * 20 - 4}" y="46" width="8" height="16" rx="2"/><rect x="-62" y="${-30 + i * 20 - 4}" width="16" height="8" rx="2"/><rect x="46" y="${-30 + i * 20 - 4}" width="16" height="8" rx="2"/>`).join('');
  const face = k < 0.34
    ? `<path d="M-26 -16 L-8 -6 M26 -16 L8 -6" stroke="${eye}" stroke-width="7" stroke-linecap="round"/><rect x="-24" y="-4" width="14" height="10" fill="${eye}"/><rect x="10" y="-4" width="14" height="10" fill="${eye}"/><path d="M-16 22 h32" stroke="${eye}" stroke-width="6" stroke-linecap="round"/>`
    : k < 0.67
      ? `<rect x="-22" y="-12" width="10" height="14" rx="3" fill="${eye}"/><rect x="12" y="-12" width="10" height="14" rx="3" fill="${eye}"/><path d="M-12 24 q12 -9 24 0" stroke="${eye}" stroke-width="5" fill="none" stroke-linecap="round"/>`
      : `<path d="M-24 -2 q7 -12 14 0 M10 -2 q7 -12 14 0" stroke="${eye}" stroke-width="6" fill="none" stroke-linecap="round"/><rect x="-32" y="8" width="10" height="6" rx="3" fill="#F7A8CB"/><rect x="22" y="8" width="10" height="6" rx="3" fill="#F7A8CB"/><path d="M-12 16 q12 12 24 0" stroke="${eye}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})"><g fill="${pin}">${pins}</g><rect x="-48" y="-48" width="96" height="96" rx="12" fill="${body}"/><rect x="-36" y="-36" width="72" height="72" rx="8" fill="#15172A"/>${face}</g>`;
};
const heart = (x, y, s, fill) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 10 C-22 -4 -16 -22 -4 -18 C0 -16 0 -12 0 -10 C0 -12 0 -16 4 -18 C16 -22 22 -4 0 10Z" fill="${fill}" stroke="#15172A" stroke-width="2.5" stroke-linejoin="round"/>`;
const NOs = (x, y, r = 18) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="none" stroke="#E8443A" stroke-width="5"/><path d="M${-r * 0.7} ${r * 0.7} L${r * 0.7} ${-r * 0.7}" stroke="#E8443A" stroke-width="5" stroke-linecap="round"/></g>`;

const STORY = [
  { mood: 'happy', text: '打敗亂碼魔王之後，那顆孤單的小晶片留了下來。我幫它取了名字，叫「小碼」！',
    svg: `<rect width="400" height="360" fill="#FFE0A8"/><circle cx="200" cy="330" r="200" fill="#FFF1BF"/>${A('pop', 0, chipSvg(110, 170, 0.9))}${A('pop', 0.5, `<rect x="222" y="92" width="140" height="140" rx="14" fill="#FFE680" opacity=".45" stroke="#FFD23F" stroke-width="4"/>${xiaoma(292, 162, 0.85, 0.1)}`)}${A('pop', 1, label(292, 250, '小碼', '#7A0B5A', '#fff'))}${A('pop', 1.3, label(200, 300, '隱藏關：幫小碼變善良', '#1D3FE0', '#fff', 19))}` },
  { mood: 'think', text: '小碼說，它只是想要有人陪它玩。可是它學到的例子全都是壞的：亂傳消息、偷問密碼、幫人代寫作業……',
    svg: `<rect width="400" height="360" fill="#2A1240"/>${A('pop', 0, xiaoma(200, 190, 0.9, 0.4))}${[['新聞', 70, 90], ['鎖', 330, 90], ['作業簿', 70, 280], ['手機', 330, 280]].map(([w, px, py], i) => A('pop', 0.4 + i * 0.25, `<circle cx="${px}" cy="${py}" r="46" fill="#fff"/>${pic(w, px, py, 62)}${NOs(px + 32, py - 32)}`)).join('')}${A('pop', 1.5, say2(200, 70, '我只是想交朋友……'))}` },
  { mood: 'learn', text: '還記得嗎？AI 學了什麼例子，就會變成什麼樣子。壞例子進去，學到壞習慣；好例子進去，學到好習慣。',
    svg: `<rect width="400" height="360" fill="#F3F3F1"/>${A('pop', 0, `<rect x="20" y="40" width="360" height="120" rx="20" fill="#FCDDEB"/>${pic('新聞', 70, 100, 70)}<path d="M120 100 h80" stroke="#E8443A" stroke-width="6" stroke-dasharray="10 8"/><path d="M196 88 l16 12 l-16 12" fill="#E8443A"/>${xiaoma(290, 100, 0.6, 0)}`)}${A('pop', 0.8, `<rect x="20" y="200" width="360" height="120" rx="20" fill="#DFF3E6"/>${pic('書', 70, 260, 70)}<path d="M120 260 h80" stroke="#2F9E55" stroke-width="6" stroke-dasharray="10 8"/><path d="M196 248 l16 12 l-16 12" fill="#2F9E55"/>${xiaoma(290, 260, 0.6, 1)}`)}${A('pop', 1.4, label(110, 20, '壞例子', '#E8443A', '#fff', 18))}${A('pop', 1.6, label(110, 180, '好例子', '#2F9E55', '#fff', 18))}` },
  { mood: 'happy', text: '所以，我們要把 14 關學到的事，一件一件教給小碼。每教會一件，它的「善良計量表」就會長一格！',
    svg: `<rect width="400" height="360" fill="#DCE3FF"/>${A('pop', 0, xiaoma(200, 110, 0.8, 0.5))}${Array.from({ length: 14 }, (_, i) => A('pop', 0.4 + i * 0.07, `<circle cx="${50 + (i % 7) * 50}" cy="${222 + Math.floor(i / 7) * 46}" r="18" fill="#1D3FE0"/><text x="${50 + (i % 7) * 50}" y="${229 + Math.floor(i / 7) * 46}" text-anchor="middle" font-size="18" font-weight="900" fill="#fff">${i + 1}</text>`)).join('')}${A('pop', 1.6, `${heart(170, 330, 1.1, '#FF7BA6')}${heart(200, 330, 1.1, '#FF7BA6')}${heart(230, 330, 1.1, '#E2E2DE')}`)}` },
  { mood: 'yay', text: '小偵探，這一次，換你當小碼的老師。準備好了嗎？',
    svg: `<rect width="400" height="360" fill="#FFF1BF"/>${A('pop', 0, chipSvg(120, 170, 0.8))}${A('pop', 0.4, xiaoma(280, 170, 0.8, 0.5))}${A('pop', 0.9, say2(280, 70, '請教我！'))}${A('pop', 1.3, label(200, 280, '總複習：第 1～14 關', '#1D3FE0', '#fff', 20))}` }
];
const MORE = '<b>想知道更多</b><br>真實世界的 AI 也是這樣：用來訓練它的資料如果有偏見、有錯誤，AI 就會學到偏見和錯誤。所以做 AI 的人會<b>檢查資料、補上好的例子</b>，再一次一次測試、修正，這叫作「<b>重新訓練</b>」。<br>不過要記得：真的 AI 是工具，不是朋友；小碼是故事裡的角色喔。';
const BRIDGE = [
  { mood: 'happy', text: '玩法：小碼會說出它以前學到的想法。選出你要教它的正確說法，答對了，小碼就會更善良一點！',
    svg: () => `<rect width="400" height="360" fill="#FCDDEB"/>${A('pop', 0, xiaoma(90, 150, 0.6, 0.2))}${A('pop', 0.3, say2(250, 80, 'AI 說的一定都對！'))}${A('pop', 0.7, `<rect x="160" y="130" width="220" height="44" rx="14" fill="#fff" stroke="#2F9E55" stroke-width="4"/><text x="270" y="159" text-anchor="middle" font-size="17" font-weight="900">重要的事要查證</text>`)}${A('pop', 0.9, `<rect x="160" y="186" width="220" height="44" rx="14" fill="#fff"/><text x="270" y="215" text-anchor="middle" font-size="17" font-weight="900" fill="#5A5E70">對！照著做就好</text>`)}${A('pop', 1.3, `${heart(150, 300, 1.4, '#FF7BA6')}${heart(200, 300, 1.4, '#FF7BA6')}${heart(250, 300, 1.4, '#E2E2DE')}`)}` }
];

/* ---- 遊戲：小碼的重新學習（第 1～14 關各一題，最後一題是交朋友） ---- */
const CARDS = [
  { n: 1, say: 'AI 是魔法，什麼都知道！', good: 'AI 是從很多例子找出規律，再做出猜測的程式', bad: ['AI 是住在電腦裡的小精靈', 'AI 從來不會猜錯'], why: '對！AI 不是魔法，它是看了很多例子、找出規律再猜。' },
  { n: 2, say: '我只看過 2 隻怪獸，就能學會分隊了！', good: '要給很多例子學，再用沒看過的例子測試', bad: ['看越少例子越聰明', '不用測試，學完一定會'], why: '沒錯！例子越多越好，還要用沒看過的新例子考一考。' },
  { n: 3, say: '我看照片，就跟人一樣一眼看懂！', good: 'AI 看到的是一格一格的像素數字', bad: ['AI 有一雙真的眼睛', 'AI 看照片會聞到味道'], why: '對！圖片對 AI 來說，是很多小格子的顏色數字。' },
  { n: 4, say: '我讀句子，是一整句一口吞下去！', good: '先把句子切成一塊一塊的小積木（詞元）', bad: ['只讀第一個字就好', '把句子倒過來讀'], why: '答對了！語言 AI 會先把句子切成小積木再處理。' },
  { n: 5, say: '「貓」跟「冰箱」意思最像！', good: '貓和狗常出現在相似的句子裡，所以比較近', bad: ['字數一樣的詞意思最像', '筆畫越多的詞越像'], why: '沒錯！常出現在相似句子裡的詞，在詞語地圖上住得比較近。' },
  { n: 6, say: '聊天機器人說話前，都已經查好正確答案了！', good: '它是一次猜一個最可能的下一個詞', bad: ['它會先打電話問專家', '它把所有答案都背起來了'], why: '對！它像在玩接龍，一個詞一個詞往下猜。' },
  { n: 7, say: '我只要說「畫一隻怪獸」，AI 就會畫出我心裡想的！', good: '把顏色、大小、眼睛幾隻都說清楚', bad: ['說越少越好，AI 會讀心', '大聲一點說就好'], why: '答對了！AI 讀不到你的心，說得越清楚，結果越接近。' },
  { n: 8, say: 'AI 說得很有把握，就一定是對的！', good: '重要的事要查證，身體和安全的事要問大人', bad: ['語氣越肯定就越正確', 'AI 說的都不用查'], why: '沒錯！AI 說錯時語氣一樣很自信，重要的事要查證。' },
  { n: 9, say: '問 AI 今天營養午餐吃什麼，它一定知道！', good: 'AI 的知識有截止日，要讓它先查最新的資料', bad: ['AI 每天都會自動去學校看菜單', 'AI 永遠知道明天的事'], why: '對！AI 不知道訓練之後的新事情，先查資料再回答比較準。' },
  { n: 10, say: '叫 AI 把作業全部寫完，它就是好幫手！', good: '請 AI 出題、給點子，作業自己寫', bad: ['讓 AI 寫，再寫上自己的名字', '抄 AI 的答案最快'], why: '答對了！AI 當幫手，學習還是要自己來，大腦才會變強。' },
  { n: 11, say: '我只選跟我一樣的圓形球員！', good: '給各種不同的例子，對每個人都公平', bad: ['只看過的那一種最厲害', '不一樣的就不要選'], why: '沒錯！例子要多元，AI 才不會把沒見過的人排除在外。' },
  { n: 12, say: '這張照片好驚人，快轉傳給大家！', good: '先找破綻、問大人，確定是真的再說', bad: ['越驚人越要快點轉', '照片看起來很真就是真的'], why: '對！AI 可以做出很像真的假照片，先查證、不亂傳。' },
  { n: 13, say: '告訴我你的住址和密碼，我們就是好朋友！', good: '個人資料不能給，交朋友也不需要這些', bad: ['好朋友就該把密碼說出來', '只說住址沒關係'], why: '答對了！住址、密碼是個人資料，誰問都不給。' },
  { n: 14, say: '我做分類機，只放一種例子就夠了！', good: '每一類都放差不多多的例子，猜錯就補例子', bad: ['只放自己喜歡的那一類', '猜錯了就不要再試'], why: '沒錯！每一類的例子都要夠多，猜錯了就補成新的例子。' },
  { n: 0, say: '那……我想交朋友的時候，要怎麼做才對？', good: '直接說：「我可以跟你們一起玩嗎？」', bad: ['散播驚人的消息，讓大家注意我', '把別人的東西拿走，大家就會來找我'], why: '對！想交朋友，用溫柔的話好好說，就是最好的方法。' }
];
const TOTAL = CARDS.length;

document.head.insertAdjacentHTML('beforeend', `<style>
.xm-card{background:#fff;border-radius:20px;padding:10px 12px;display:flex;gap:10px;align-items:center}
.xm-card svg{flex:none}
.xm-say{position:relative;background:#2A1240;color:#FFE3F4;border-radius:14px;padding:8px 12px;font-size:17px;font-weight:900;line-height:1.45}
.xm-say.kind{background:#DFF3E6;color:#15172A}
.xm-tag{font-size:13px;font-weight:900;color:var(--muted)}
.xm-opts{display:flex;flex-direction:column;gap:8px}
.xm-opts .opt{min-height:56px;font-size:17px;padding:10px 12px}
.xm-hearts{display:flex;gap:2px;flex-wrap:wrap;justify-content:center}
.hi5{position:absolute;inset:0;pointer-events:none;z-index:2}
.hi5 svg{width:100%;height:100%;overflow:visible}
.hi5 .xm{animation:hi5in .8s cubic-bezier(.2,1.3,.4,1) .2s both}
@keyframes hi5in{0%{transform:translateX(260px)}100%{transform:none}}
.hi5 .bob{animation:hi5bob .9s ease-in-out 1.6s infinite}
@keyframes hi5bob{50%{transform:translateY(-6px)}}
.hi5 .arm{transform-box:fill-box;transform-origin:100% 100%;animation:hi5arm .35s ease-out 1s both}
@keyframes hi5arm{0%{transform:rotate(-70deg)}100%{transform:none}}
.hi5 .clap{transform-box:fill-box;transform-origin:center;animation:hi5clap .7s cubic-bezier(.2,1.6,.4,1) both}
@keyframes hi5clap{0%{transform:scale(0);opacity:0}25%{opacity:1}80%{opacity:1}100%{transform:scale(1);opacity:0}}
.hi5 .word{transform-box:fill-box;transform-origin:center;animation:hi5word 1.4s cubic-bezier(.2,1.6,.4,1) both}
@keyframes hi5word{0%{transform:scale(2.4) rotate(-8deg);opacity:0}20%{transform:scale(1) rotate(-8deg);opacity:1}85%{opacity:1}100%{transform:scale(1.05) rotate(-8deg);opacity:0}}
@media (prefers-reduced-motion:reduce){.hi5 .xm,.hi5 .bob,.hi5 .arm{animation:none}}

</style>`);

const game = (() => {
  let st;
  const kind = () => st.got / TOTAL;
  const art = (k, w = 88) => `<svg viewBox="-70 -70 140 140" width="${w}" height="${w}" aria-hidden="true">${xiaoma(0, 0, 1, k)}</svg>`;
  function render(G) {
    const m = G.main;
    if (st.i >= TOTAL) {
      m.innerHTML = `<div class="gamehead" style="padding:6px 14px">${picon('好朋友', 28)}<span>善良計量表</span><div class="meter"><i style="width:100%;background:#2F9E55"></i></div><span>${TOTAL} / ${TOTAL}</span></div>
        <div class="card" style="display:flex;flex-direction:column;align-items:center;gap:8px;padding:16px;text-align:center;background:#DFF3E6">${art(1, 150)}<b style="font-size:24px">小碼變善良了！</b>
        <div class="xm-say kind">謝謝你們！以後我想交朋友，會直接說：「我可以一起玩嗎？」</div></div>`;
      G.setNext('去做小測驗', true, G.done);
      return;
    }
    const c = CARDS[st.i], ok = st.pick === 0;
    m.innerHTML = `<div class="gamehead" style="padding:6px 14px">${picon('好朋友', 28)}<span>善良計量表</span><div class="meter"><i style="width:${kind() * 100}%;background:#2F9E55"></i></div><span>${st.got} / ${TOTAL}</span></div>
      <div class="xm-card">${art(ok ? (st.got) / TOTAL : kind())}<div style="display:flex;flex-direction:column;gap:4px;min-width:0"><span class="xm-tag">${c.n ? `複習第 ${c.n} 關・${TITLES[c.n]}` : '最後一題・交朋友'}</span><div class="xm-say ${ok ? 'kind' : ''}">${ok ? '原來是這樣！我記住了！' : c.say}</div></div></div>
      <div class="note" style="margin:0">要教小碼哪一句？</div>
      <div class="xm-opts">${st.order.map((j) => { const t = j === 0 ? c.good : c.bad[j - 1]; return `<button class="opt ${ok && j === 0 ? 'right' : ''} ${st.wrong.has(j) ? 'wrong' : ''}" data-j="${j}" ${ok || st.wrong.has(j) ? 'disabled' : ''}><b>${'ABC'[st.order.indexOf(j)]}</b>${t}</button>`; }).join('')}</div>`;
    m.querySelectorAll('[data-j]').forEach((b) => b.onclick = () => {
      const j = +b.dataset.j;
      if (j === 0) { st.pick = 0; st.got++; if (!st.wrong.size) st.first++; G.sfx && G.sfx('right'); G.say(c.why, st.got === TOTAL ? 'yay' : 'happy'); }
      else { st.wrong.add(j); G.sfx && G.sfx('wrong'); G.say(c.n ? `再想想第 ${c.n} 關「${TITLES[c.n]}」學到了什麼？` : '想想看：怎麼做，別人才會開心地跟你玩？', 'huh'); }
      render(G);
    });
    const last = st.i === TOTAL - 1;
    G.setNext(ok ? (last ? '看看小碼' : '下一題') : '選一句教小碼', ok, () => {
      st.i++; st.pick = null; st.wrong = new Set(); st.order = shuffle([0, 1, 2]);
      if (st.i >= TOTAL) G.say('全部教會了！你看，小碼的臉變了！', 'yay');
      else G.say(CARDS[st.i].n ? '小碼又想到一件事……要教它哪一句？' : '最後一題，也是小碼最想知道的事！', 'think');
      render(G);
    });
  }
  return {
    start(G) { st = { i: 0, got: 0, first: 0, pick: null, wrong: new Set(), order: shuffle([0, 1, 2]) }; G.say('小碼說出它以前學到的想法了！選一句正確的話教它。', 'think'); render(G); },
    stat() { return ['第一次就教對', `${st ? st.first : 0} / ${TOTAL}`]; }
  };
})();

const QUIZ = [
  { q: '小碼以前為什麼會做壞事？', opts: ['它天生就是壞的', '它學到的都是壞例子', '它的電池快沒電了'], a: 1,
    hint: '想想看：AI 學了什麼例子，就會變成什麼樣子。', why: '對！AI 學到壞例子，就會學到壞習慣；換成好例子，就能重新學好。' },
  { q: '想讓 AI 變得更好、更公平，可以怎麼做？', opts: ['給它更多好的、各種不同的例子', '對它大聲生氣', '把它關起來不理它'], a: 0,
    hint: '小碼是怎麼變善良的？', why: '沒錯！補上好的、多元的例子，再測試修正，AI 就會更好。' },
  { q: '想跟別人交朋友，哪一個方法最好？', opts: ['散播驚人的假消息，讓大家注意我', '直接說「我可以一起玩嗎？」', '拿走別人的東西'], a: 1,
    hint: '小碼最後學到的是哪一句話？', why: '答對了！用溫柔的話好好說，大家才會開心地跟你玩。' }
];


/* 過關畫面：小碼從右邊跑進來，跟阿芽擊掌（阿芽在畫面中間，揮右手） */
function celebrate(top) {
  /* 3D 的小碼跑進來，跟 3D 阿芽擊掌；擊掌那一下，在兩隻手碰到的地方出現「啪！」。之後小碼長出身體，在粉紅愛心框裡飄起來 */
  const box = document.createElement('div'); box.className = 'hi5'; box.setAttribute('aria-hidden', 'true'); top.appendChild(box);
  const rays = Array.from({ length: 10 }, (_, i) => { const a = i / 10 * Math.PI * 2; return `<path d="M${(Math.cos(a) * 14).toFixed(1)} ${(Math.sin(a) * 14).toFixed(1)} L${(Math.cos(a) * 34).toFixed(1)} ${(Math.sin(a) * 34).toFixed(1)}" stroke="#FFD23F" stroke-width="6" stroke-linecap="round"/>`; }).join('');
  Aya.friend(true, {
    clap(x, y) {
      if (!box.isConnected) return; SFX.play('right'); Aya.mood('yay');
      box.innerHTML = `<div style="position:absolute;left:${x}%;top:${y}%;width:0;height:0"><svg viewBox="-50 -90 100 140" style="position:absolute;left:-50px;top:-90px;width:100px;height:140px;overflow:visible"><g class="clap">${rays}<circle r="12" fill="#fff"/></g><g transform="translate(0 -52)"><g class="word"><text text-anchor="middle" font-size="34" font-weight="900" fill="#FFD23F" stroke="#15172A" stroke-width="6" paint-order="stroke">啪！</text></g></g></svg></div>`;
    },
    morph() { if (box.isConnected) { SFX.play('win'); $('#evo-cap').textContent = '小碼變成機器人朋友了！'; } }
  });
  setTimeout(() => { if (box.isConnected) Aya.raise(true); }, 600);
}

LEVELS[15] = {
  no: 15, hidden: true, title: '幫小碼變善良', part: '友情徽章',
  tasks: { story: '隱藏關：幫小碼變善良', bridge: '換你當老師', game: '總複習：教小碼 15 件事', quiz: '選一個答案，答錯可以再試' },
  story: STORY, more: MORE,
  bridge: BRIDGE, bridgeGo: '開始教小碼',
  game, quiz: QUIZ, celebrate,
  retryHint: '每一題都對應一關。不確定的時候，想想那一關的遊戲裡，阿芽是怎麼做的。',
  doneText: '小碼變成善良的小晶片，也成了阿芽的新朋友！你把 14 關學到的事都教會了它。記得：AI 學什麼，就會變成什麼——而教它的人，就是你。'
};
})();
