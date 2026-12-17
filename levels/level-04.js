/* ===================== 第 4 關：把句子切成小積木 ===================== */
(() => {

const BC = ['#FFD23F', '#F7A8CB', '#7EE2A8', '#8FC3FF', '#FF8A4C', '#B78CFF'];
/* 一塊文字積木：x 是左邊、y 是上緣 */
const blk = (x, y, t, i, id) => { const w = t.length * 26 + 22; return `<g transform="translate(${x} ${y})"><rect width="${w}" height="50" rx="10" fill="${BC[i % BC.length]}" stroke="#15172A" stroke-width="3"/><text x="${w / 2}" y="34" text-anchor="middle" font-size="24" font-weight="900" fill="#15172A">${t}</text>${id != null ? `<g transform="translate(${w / 2} 66)"><rect x="-28" y="-14" width="56" height="28" rx="14" fill="#1D3FE0"/><text y="7" text-anchor="middle" font-size="16" font-weight="900" fill="#fff">#${id}</text></g>` : ''}</g>`; };
const blkW = (t) => t.length * 26 + 22;
const row = (x, y, parts, ids, gap = 8, anim = true) => { let cx = x; return parts.map((t, i) => { const s = blk(cx, y, t, i, ids ? ids[i] : null); cx += blkW(t) + gap; return anim ? A('pop', 0.3 + i * 0.25, s) : s; }).join(''); };
const belt = (y) => `<rect x="0" y="${y}" width="400" height="26" fill="#5A5E70"/>${Array.from({ length: 9 }, (_, i) => `<circle cx="${22 + i * 46}" cy="${y + 13}" r="8" fill="#2A2D45"/>`).join('')}`;
const cutter = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-46" y="-80" width="92" height="70" rx="12" fill="#1D3FE0" stroke="#15172A" stroke-width="4"/><text y="-38" text-anchor="middle" font-size="19" font-weight="900" fill="#fff">切割機</text><path d="M-14 -10 h28 l-14 34z" fill="#E2E2DE" stroke="#15172A" stroke-width="3" stroke-linejoin="round"/></g>`;

const STORY = [
  { mood: 'happy', text: '今天的任務：幫我讀懂一句話！我走進「語言工廠」，看到一條長長的輸送帶，上面放著一句話。',
    svg: `<rect width="400" height="360" fill="#FFF1BF"/>${A('pop', 0, '<rect x="20" y="40" width="360" height="150" rx="18" fill="#fff" stroke="#15172A" stroke-width="4"/><path d="M20 90 h360" stroke="#15172A" stroke-width="4"/><text x="200" y="76" text-anchor="middle" font-size="24" font-weight="900" fill="#1D3FE0">語言工廠</text>')}${belt(216)}${A('fly', 0.4, `<rect x="70" y="160" width="260" height="54" rx="10" fill="#fff" stroke="#15172A" stroke-width="3"/><text x="200" y="196" text-anchor="middle" font-size="25" font-weight="900">我喜歡吃蘋果</text>`)}${A('pop', 1.1, label(200, 286, '任務：幫阿芽讀懂一句話', '#1D3FE0', '#fff'))}` },
  { mood: 'think', text: '句子被送進切割機，咔嚓、咔嚓！整句話被切成一塊一塊的小積木。',
    svg: `<rect width="400" height="360" fill="#DCE3FF"/>${cutter(200, 130)}${belt(220)}${row(24, 166, ['我', '喜歡', '吃', '蘋果'])}${A('pop', 1.4, label(200, 286, '咔嚓！切成小積木', '#fff', '#15172A'))}` },
  { mood: 'learn', text: '每一塊積木都被貼上一個號碼牌。其實我不認得字，我只認得號碼！',
    svg: `<rect width="400" height="360" fill="#FCDDEB"/>${row(24, 70, ['我', '喜歡', '吃', '蘋果'], [25, 1814, 203, 9527])}${A('pop', 1.6, '<path d="M60 180 h280" stroke="#15172A" stroke-width="4" stroke-dasharray="4 8" stroke-linecap="round"/>')}${A('pop', 1.9, `<text x="200" y="232" text-anchor="middle" font-size="28" font-weight="900" fill="#1D3FE0">25　1814　203　9527</text>`)}${A('pop', 2.3, label(200, 270, '阿芽看到的是號碼', '#1D3FE0', '#fff'))}` },
  { mood: 'yay', text: '「我／喜歡／吃／蘋果」，切成 4 塊，每塊的號碼我都認得。我讀懂了！',
    svg: `<rect width="400" height="360" fill="#F3F3F1"/>${row(24, 60, ['我', '喜歡', '吃', '蘋果'], [25, 1814, 203, 9527])}${A('pop', 1.5, chipSvg(200, 230, 0.6))}${A('pop', 1.8, label(200, 296, '切對了，讀懂了！', '#2F9E55', '#fff'))}` },
  { mood: 'huh', text: '可是來了一句「今天是下雨天地面積水」。切的地方不一樣，唸出來的意思就差很多！',
    svg: `<rect width="400" height="360" fill="#F3F3F1"/>${A('fly', 0, '<rect x="14" y="30" width="372" height="56" rx="12" fill="#fff" stroke="#15172A" stroke-width="3"/><text x="200" y="68" text-anchor="middle" font-size="25" font-weight="900">今天是下雨天地面積水</text>')}
      ${A('pop', 0.8, '<text x="200" y="150" text-anchor="middle" font-size="24" font-weight="900" fill="#15172A">今天／是／下雨天／地面／積水</text>')}${A('pop', 0.8, '<text x="200" y="196" text-anchor="middle" font-size="17" font-weight="900" fill="#2F9E55">地上有一灘一灘的水</text>')}
      ${A('pop', 1.6, '<text x="200" y="250" text-anchor="middle" font-size="24" font-weight="900" fill="#15172A">今天／是／下雨／天地／面積／水</text>')}${A('pop', 1.6, '<text x="200" y="296" text-anchor="middle" font-size="17" font-weight="900" fill="#FF6B2C">天地？面積？好奇怪！</text>')}
      ${A('wig', 2.2, '<g transform="translate(360 300)"><circle r="24" fill="#FF6B2C" stroke="#15172A" stroke-width="3"/><text y="10" text-anchor="middle" font-size="30" font-weight="900" fill="#fff">?</text></g>')}` },
  { mood: 'happy', text: '人是看意思來斷句。可是我切積木的時候不看意思，只照我的「積木表」切：常見的字黏成一塊，少見的就拆開。這些小積木叫作「詞元」。',
    svg: `<rect width="400" height="360" fill="#DCE3FF"/><g font-size="20" font-weight="900" text-anchor="middle" fill="#15172A">
      ${A('pop', 0.1, '<rect x="14" y="40" width="110" height="150" rx="22" fill="#fff"/><text x="69" y="108" font-size="22">一句話</text><text x="69" y="172">讀進來</text>')}
      ${A('pop', 0.6, '<path d="M126 112h16" stroke="#15172A" stroke-width="5" stroke-linecap="round"/>')}
      ${A('pop', 0.8, `<rect x="145" y="40" width="110" height="150" rx="22" fill="#fff"/><rect x="160" y="80" width="34" height="34" rx="6" fill="#FFD23F" stroke="#15172A" stroke-width="3"/><rect x="200" y="80" width="40" height="34" rx="6" fill="#F7A8CB" stroke="#15172A" stroke-width="3"/><text x="200" y="172">切積木</text>`)}
      ${A('pop', 1.3, '<path d="M257 112h16" stroke="#15172A" stroke-width="5" stroke-linecap="round"/>')}
      ${A('pop', 1.5, '<rect x="276" y="40" width="110" height="150" rx="22" fill="#fff"/><text x="331" y="112" font-size="28" fill="#1D3FE0">#25</text><text x="331" y="172">換號碼</text>')}</g>
      ${A('pop', 2.1, label(200, 220, '小積木叫「詞元」', '#1D3FE0', '#fff'))}${A('pop', 2.5, label(200, 284, '照積木表切，不看意思', '#2F9E55', '#fff'))}` }
];
const MORE = '<b>想知道更多</b><br>AI 切出來的積木，<b>不一定是我們認得的詞</b>，有時候一個詞被切成好幾塊，有時候好幾個字黏成一塊。<br>有些 AI 讀的大多是英文，積木表裡的中文積木比較少，所以同樣的意思，<b>中文要切成比英文更多塊</b>。積木越多，AI 要花的力氣和錢就越多，這對說中文的人有點不公平，叫作「詞元不公平」。<br>遊戲裡的切割機是簡化版。真正的 AI 每一個的積木表都不一樣，切出來的塊數也不同。';
const BRIDGE = [
  { mood: 'happy', text: '換你來操作切割機！在兩個字中間點一下，就會切一刀；再點一下，刀子就收起來。',
    svg: () => `<rect width="400" height="360" fill="#FFF1BF"/>${cutter(200, 110)}${belt(210)}${A('pop', 0.3, `<rect x="40" y="150" width="320" height="58" rx="10" fill="#fff" stroke="#15172A" stroke-width="3"/>${[...'今天是下雨天地面積水'].map((c, i) => `<text x="${64 + i * 30}" y="188" text-anchor="middle" font-size="24" font-weight="900">${c}</text>`).join('')}`)}${A('pop', 0.9, '<path d="M124 140 v80" stroke="#FF6B2C" stroke-width="5" stroke-dasharray="6 6"/><circle cx="124" cy="140" r="10" fill="#FF6B2C"/>')}${A('pop', 1.3, label(200, 280, '點一下 = 切一刀', '#1D3FE0', '#fff'))}` }
];

/* ---- 小型斷詞器：從一小段文字算出常見的詞，再用「最長的先配」來切（真的在瀏覽器裡算） ---- */
const CORPUS = '我喜歡吃蘋果。我喜歡小狗。小明喜歡吃蛋糕。媽媽買了蛋糕。我們去動物園。動物園有大象。我們去公園看小狗。小明去學校。學校有很多小朋友。今天我吃了蛋糕。我們喜歡畫畫。爸爸去公園跑步。媽媽喜歡蘋果。小朋友去動物園看大象。';
const CAND = ['我們', '喜歡', '蘋果', '小狗', '小明', '蛋糕', '媽媽', '爸爸', '動物園', '動物', '大象', '公園', '學校', '小朋友', '今天', '很多', '畫畫', '跑步', '草莓', '長頸鹿', '冰淇淋'];
const count = (w) => CORPUS.split(w).length - 1;
const VOCAB = CAND.filter((w) => count(w) >= 2).sort((a, b) => b.length - a.length);
const ID = {}; [...new Set([...VOCAB, ...CORPUS])].forEach((w, i) => { ID[w] = 101 + i * 37 % 997 + i; });
const idOf = (t) => ID[t] || (500 + [...t].reduce((a, c) => a + c.charCodeAt(0), 0) % 4000);
function tokenize(s) { const out = []; let i = 0; while (i < s.length) { const w = VOCAB.find((v) => s.startsWith(v, i)); const t = w || s[i]; out.push(t); i += t.length; } return out; }

/* 第三部分：一個「讀英文長大」的 AI 怎麼切：常見英文字 1 塊；中文只有很常見的字 1 塊，其他字拆成 2 塊 */
const COMMON = new Set('我小天很好今的是人大。'.split(''));
const zhTok = (s) => [...s].flatMap((c) => (COMMON.has(c) ? [c] : [c + '¹', c + '²']));
const EN = { 'I like kittens.': ['I', ' like', ' kit', 'tens', '.'], 'The weather is nice today.': ['The', ' weather', ' is', ' nice', ' today', '.'] };
const PAIRS = [['我喜歡小貓。', 'I like kittens.'], ['今天天氣很好。', 'The weather is nice today.']];

const READ = {
  A: { cuts: ['1,2,5,7', '2,5,7'], parts: ['今天', '是', '下雨天', '地面', '積水'], say: '「今天／是／下雨天／地面／積水」，下雨了，地上積了好多水！' },
  B: { cuts: ['1,2,4,6,8'], parts: ['今天', '是', '下雨', '天地', '面積', '水'], say: '「今天／是／下雨／天地／面積／水」，天地？面積？字都一樣，意思卻變得好奇怪！' }
};
const S1 = '今天是下雨天地面積水';
const SENTS = ['我喜歡吃草莓蛋糕', '小朋友去動物園看長頸鹿'];

document.head.insertAdjacentHTML('beforeend', `<style>
.scene{background:#DCE3FF;border-radius:20px;overflow:hidden}.scene svg{display:block;width:100%;height:auto}
.cutrow{display:flex;justify-content:center;align-items:center;background:#fff;border-radius:20px;padding:8px 4px}
.cutrow .ch{font-size:21px;font-weight:900;width:19px;text-align:center}
.cutrow .gap{width:13px;height:50px;border-radius:6px;display:grid;place-items:center;background:#ECECE8;position:relative;z-index:1}
.cutrow .gap:before{content:"";position:absolute;inset:-12px -11.5px}
.cutrow .gap{background:transparent;border:2px dashed #B9BBC6;cursor:pointer}
.cutrow .gap:not(.on):hover,.cutrow .gap:not(.on):active,.cutrow .gap:not(.on):focus-visible{background:#FFE9DE;border-color:var(--orange)}
.cutrow .gap:not(.on):hover:after,.cutrow .gap:not(.on):active:after,.cutrow .gap:not(.on):focus-visible:after{content:"✂";font-size:14px;color:var(--orange);width:auto;height:auto;background:none}
.cutrow .gap.on{background:var(--orange);border:2px solid var(--orange)}
.cutrow .gap .finger{position:absolute;top:34px;left:50%;font-size:26px;transform:translateX(-50%);animation:tap 1s ease-in-out infinite;pointer-events:none}
@keyframes tap{0%,100%{transform:translate(-50%,0)}50%{transform:translate(-50%,-10px)}}
.cutrow .ch.glow{color:var(--blue);background:#FFF1BF;border-radius:6px;box-shadow:0 0 0 3px #FFD23F;animation:bob 1.2s ease-in-out infinite}
.cutrow .gap.on:after{content:"";width:3px;height:38px;background:#fff;border-radius:2px}
.blocks{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}
.blocks span{border:3px solid var(--ink);border-radius:10px;padding:4px 10px;font-size:20px;font-weight:900;display:flex;flex-direction:column;align-items:center;line-height:1.2}
.blocks span small{font-size:12px;color:#fff;background:var(--blue);border-radius:999px;padding:0 6px;margin-top:2px}
.blocks span.diff{outline:4px solid var(--orange);outline-offset:2px}
.blocks.mini span{font-size:16px;padding:2px 6px;border-width:2px}
</style>`);
const blocksHTML = (parts, ids, diff, mini) => `<div class="blocks ${mini ? 'mini' : ''}">${parts.map((t, i) => `<span class="${diff && diff.has(i) ? 'diff' : ''}" style="background:${BC[i % BC.length]}">${ICONS[t] ? picon(t, mini ? 26 : 32) : ''}${t.replace(/[¹²]/, '')}${t.match(/[¹²]/) ? `<small>${t.endsWith('¹') ? '前半' : '後半'}</small>` : ids ? `<small>#${ids[i]}</small>` : ''}</span>`).join('')}</div>`;
const split = (s, cuts) => { const out = []; let a = 0; [...cuts].sort((x, y) => x - y).forEach((c) => { out.push(s.slice(a, c + 1)); a = c + 1; }); out.push(s.slice(a)); return out; };

/* 第一部分的小劇場：下雨天、主人家、客人；切對了就演出那個意思 */
const scene0 = (k) => `<svg viewBox="0 0 360 120" role="img" aria-label="${k === 'A' ? '下雨天，地上積了水' : k === 'B' ? '切錯了，意思變奇怪' : '下雨天'}"><rect width="360" height="120" fill="${k ? '#DCE3FF' : '#C9D3F5'}"/>${pic('下雨', 50, 34, 60)}${pic('下雨', 300, 30, 50)}<path d="M0 108 h360" stroke="#8FA0D8" stroke-width="6"/>${pic('房子', 150, 70, 84)}
  ${k === 'A' ? '<ellipse cx="80" cy="110" rx="40" ry="6" fill="#6F8FE8"/><ellipse cx="250" cy="110" rx="55" ry="7" fill="#6F8FE8"/>' : k === 'B' ? '<text x="250" y="80" font-size="40" font-weight="900" fill="#FF6B2C">?!</text>' : ''}</svg>`;
const SENT_PIC = [['草莓', '蛋糕'], ['大象', '長頸鹿']], PAIR_PIC = ['貓', '太陽'];
const game = (() => {
  let st;
  const cutUI = (s, cuts, glow = new Set(), finger = -1) => `<div class="cutrow">${[...s].map((c, i) => `<span class="ch ${glow.has(i) ? 'glow' : ''}">${c}</span>${i < s.length - 1 ? `<button class="gap ${cuts.has(i) ? 'on' : ''}" data-g="${i}" aria-label="在「${c}」後面${cuts.has(i) ? '收起刀子' : '切一刀'}" aria-pressed="${cuts.has(i)}">${i === finger ? '<span class="finger" aria-hidden="true">👆</span>' : ''}</button>` : ''}`).join('')}</div>`;
  /* 第一部分的提示：要找的切法、該黏在一起的字、30 秒沒動作的提醒 */
  const TARGET = () => (st.found.has('A') ? 'B' : 'A');
  const GLOW = { A: [3, 4, 5], B: [5, 6, 7, 8] };
  const IDLE = { A: '試試看在「下雨天」後面切一刀？', B: '試試看在「下雨」後面切一刀？' };
  function idle(G) {
    clearTimeout(st.idleT);
    if (st.part !== 0 || st.found.size === 2) return;
    st.idleT = setTimeout(() => { if (st.part === 0 && G.main.isConnected && st.found.size < 2) G.say(IDLE[TARGET()], 'think'); }, 30000);
  }
  function bindGaps(G) { G.main.querySelectorAll('[data-g]').forEach((b) => b.onclick = () => { const g = +b.dataset.g; st.cuts.has(g) ? st.cuts.delete(g) : st.cuts.add(g); st.result = null; st.demo = false; idle(G); render(G); }); }
  function render(G) {
    const m = G.main;
    if (st.part === 0) {
      const found = ['A', 'B'].filter((k) => st.found.has(k)).length;
      m.innerHTML = partBar(0, ['切切看', '比比看', '數數看'])
        + `<div class="gamehead"><span>已找到 ${found}／2 種切法</span><div class="meter"><i style="width:${found * 50}%"></i></div></div>
        ${cutUI(S1, st.cuts, st.glow ? new Set(GLOW[st.glow]) : new Set(), st.demo ? 1 : -1)}
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:-4px"><span class="note" style="font-size:14px">切好按下面的「唸唸看」</span><button class="small" id="reset" style="min-height:40px;padding:4px 14px" ${st.cuts.size ? '' : 'disabled'}>重來</button></div>
        <div class="scene">${scene0(st.last)}</div>
        <div class="card" style="padding:10px">${blocksHTML(split(S1, st.cuts), null, null, true)}</div>
        <div class="chips" style="justify-content:center">${['A', 'B'].map((k) => `<span class="chip ${st.found.has(k) ? 'ok' : ''}">${st.found.has(k) ? '✓ ' + (k === 'A' ? '地面積水' : '天地、面積') : '？ 還沒找到'}</span>`).join('')}</div>`;
      bindGaps(G);
      m.querySelector('#reset').onclick = () => { st.cuts = new Set(); st.demo = false; st.last = null; idle(G); render(G); };
      const readIt = () => {
        const key = [...st.cuts].sort((a, b) => a - b).join(','), hit = ['A', 'B'].find((k) => READ[k].cuts.includes(key));
        st.tries++; st.demo = false; idle(G);
        st.last = hit || null;
        if (hit) { const isNew = !st.found.has(hit); st.found.add(hit); st.wrong = 0; st.glow = null; G.say(READ[hit].say + (st.found.size < 2 ? '　換個地方切，找找另一個意思！' : '　同一句話，停的地方不同，意思就差很多！人是看意思來斷句的，等一下看看我切積木，跟你有什麼不一樣。'), isNew ? 'yay' : 'happy'); if (st.found.size === 2) clearTimeout(st.idleT); }
        else if (!st.cuts.size) G.say('一刀都還沒切喔！在字和字中間的虛線點一下。', 'huh');
        else {
          /* 答錯分級提示：第 1 次只提醒；第 2 次起讓該黏在一起的字發亮；第 3 次起阿芽示範下一刀 */
          st.wrong++;
          const tg = TARGET(), want = new Set(READ[tg].cuts[0].split(',').map(Number));
          if (st.wrong === 1) G.say('唸起來怪怪的，換個地方切切看！', 'huh');
          else if (st.wrong === 2) { st.glow = tg; G.say(`看看發亮的字：「${GLOW[tg].map((i) => S1[i]).join('')}」，這幾個字常常黏在一起喔！`, 'huh'); }
          else {
            st.glow = tg;
            [...st.cuts].forEach((c) => { if (!want.has(c)) st.cuts.delete(c); });
            const next = [...want].sort((a, b) => a - b).find((c) => !st.cuts.has(c));
            if (next != null) st.cuts.add(next);
            G.say(`我來示範：先把不對的刀收起來，再在「${S1[next]}」後面切一刀。剩下的換你接著切完，再按下面的「唸唸看」！`, 'think');
          }
        }
        render(G);
      };
      /* 「唸唸看」放在固定在底部的主按鈕上，手機上不會被蓋住或需要往下捲 */
      if (st.found.size < 2) { G.setNext(st.cuts.size ? '唸唸看，是什麼意思？' : '先在字中間切一刀', st.cuts.size > 0, readIt); return; }
      G.setNext('下一部分：比比看', true, () => { clearTimeout(st.idleT); st.part = 1; st.si = 0; st.cuts = new Set(); st.shown = false; G.say('現在換你斷詞：把句子切成一個一個「詞」，再看看我是怎麼切的。', 'think'); render(G); });
      return;
    }
    if (st.part === 1) {
      const s = SENTS[st.si], mine = split(s, st.cuts);
      let aya = '';
      if (st.shown) {
        const t = tokenize(s), mineSet = new Set(mine), diff = new Set(t.map((x, i) => (mineSet.has(x) ? -1 : i)).filter((i) => i >= 0));
        aya = `<div class="card" style="padding:12px;display:flex;flex-direction:column;gap:6px"><b style="font-size:15px">阿芽的切法（${t.length} 塊，橘框＝和你不一樣）</b>${blocksHTML(t, t.map(idOf), diff, true)}</div>`;
      }
      m.innerHTML = partBar(1, ['切切看', '比比看', '數數看'])
        + `<div class="gamehead" style="padding:6px 14px">${SENT_PIC[st.si].map((w) => picon(w, 34)).join('')}<span>第 ${st.si + 1} / ${SENTS.length} 句</span><span style="flex:1"></span><span>你切成 ${mine.length} 塊</span></div>
        ${cutUI(s, st.cuts)}
        <div class="card" style="padding:12px;display:flex;flex-direction:column;gap:6px"><b style="font-size:15px">你的切法</b>${blocksHTML(mine, null, null, true)}</div>
        ${aya || `<button class="btn ghost" id="aya" ${st.cuts.size ? '' : 'disabled'}>看看阿芽怎麼切</button>`}`;
      bindGaps(G);
      const ab = m.querySelector('#aya');
      if (ab) ab.onclick = () => {
        st.shown = true;
        const t = tokenize(s), odd = t.filter((x) => x.length === 1 && !'我吃去看的了'.includes(x));
        G.say(odd.length ? `我把「${odd.join('')}」切成一個字一個字，因為我讀過的文章裡很少看到它，我不認得這個詞。AI 切積木不看意思，只看它常不常看到，所以切法跟人不一定一樣！` : '我們切得差不多！', 'think');
        render(G);
      };
      const last = st.si === SENTS.length - 1;
      G.setNext(st.shown ? (last ? '下一部分：數數看' : '下一句') : '先切一切，再看阿芽怎麼切', st.shown, () => {
        if (last) { st.part = 2; st.pi = 0; st.ans = null; G.say('這是一個「讀英文長大」的 AI。同一個意思，中文和英文各切成幾塊？哪一邊比較多？', 'think'); }
        else { st.si++; st.cuts = new Set(); st.shown = false; G.say('再一句！切好再看我怎麼切。', 'think'); }
        render(G);
      });
      return;
    }
    const [zh, en] = PAIRS[st.pi], zt = zhTok(zh), et = EN[en];
    m.innerHTML = partBar(2, ['切切看', '比比看', '數數看'])
      + `<div class="gamehead" style="padding:6px 14px">${picon(PAIR_PIC[st.pi], 40)}<span>第 ${st.pi + 1} / ${PAIRS.length} 組：同一個意思</span></div>
      <div class="card" style="padding:12px;display:flex;flex-direction:column;gap:6px"><b>中文：${zh}</b>${blocksHTML(zt, null, null, true)}${st.ans ? `<div class="feed">${zt.length} 塊</div>` : ''}</div>
      <div class="card" style="padding:12px;display:flex;flex-direction:column;gap:6px"><b>英文：${en}</b>${blocksHTML(et, null, null, true)}${st.ans ? `<div class="feed">${et.length} 塊</div>` : ''}</div>
      <div class="g3">${['中文比較多', '一樣多', '英文比較多'].map((t, i) => `<button class="tile ${st.ans === i ? (i === 0 ? 'ok' : 'bad') : ''}" data-a="${i}" ${st.ans === 0 ? 'disabled' : ''} style="font-size:16px">${t}</button>`).join('')}</div>`;
    m.querySelectorAll('[data-a]').forEach((b) => b.onclick = () => {
      st.ans = +b.dataset.a;
      if (st.ans === 0) { st.zhMore++; G.say(`對！中文切成 ${zt.length} 塊，英文只有 ${et.length} 塊。這個 AI 不熟的中文字，要拆成「前半」「後半」兩塊，所以用中文比較吃虧。`, 'yay'); }
      else G.say('再數一次！小方塊上寫「前半」「後半」的，是一個字被拆成兩塊喔。', 'huh');
      render(G);
    });
    const last = st.pi === PAIRS.length - 1, ok = st.ans === 0;
    G.setNext(ok ? (last ? '去做小測驗' : '下一組') : '數一數，選一個答案', ok, () => { if (last) G.done(); else { st.pi++; st.ans = null; G.say('再比一組！', 'think'); render(G); } });
  }
  return {
    start(G) { if (st) clearTimeout(st.idleT); st = { part: 0, cuts: new Set([1]), demo: true, found: new Set(), tries: 0, wrong: 0, glow: null, zhMore: 0 }; G.say('字和字中間的小縫可以點，點一下就切一刀！我先幫你在「今天」後面切了一刀，再點一次可以收起來。切好按最下面的「唸唸看」，找出兩種不一樣的切法！', 'think'); idle(G); render(G); },
    stat() { return ['找到的意思', `${st ? st.found.size : 0} / 2`]; }
  };
})();

const QUIZ = [
  { q: '語言 AI 讀句子的第一步是什麼？', opts: ['把整句話存成一個大號碼，再整個記下來', '把句子切成一塊一塊的小積木', '先把句子翻成英文，再慢慢讀'], a: 1,
    hint: '想想語言工廠的切割機做了什麼事？', why: '對！AI 會先把句子切成小積木（詞元），再把每塊換成號碼。' },
  { q: 'AI 切出來的積木，一定是我們認得的詞嗎？', opts: ['一定是，AI 只會切成我們認得的詞', '不一定，有時候會把一個詞拆開', '是的，因為 AI 的積木表只有英文字'], a: 1,
    hint: '阿芽把「長頸鹿」切成什麼樣子？', why: '沒錯！AI 不認得的詞，可能被拆成一個字一個字，甚至半個字。' }
];

LEVELS[4] = {
  no: 4, title: '把句子切成小積木', part: '鍵盤底座',
  tasks: { story: '任務：幫阿芽讀懂一句話', bridge: '換你操作切割機', game: '切一切、比一比、數一數', quiz: '選一個答案，答錯可以再試' },
  story: STORY, more: MORE,
  bridge: BRIDGE, bridgeGo: '開始切',
  game, quiz: QUIZ,
  doneText: '阿芽坐上了「鍵盤底座」，像一台會讀字的電腦了！記得：語言 AI 會先把句子切成小積木（詞元），再換成號碼；AI 的切法跟人不一定一樣。'
};
})();
