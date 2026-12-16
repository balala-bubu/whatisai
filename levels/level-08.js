/* ===================== 第 8 關：AI 為什麼會誤導我們 ===================== */
(() => {

const NO = (x, y, r = 34) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="none" stroke="#E8443A" stroke-width="8"/><path d="M${-r * 0.7} ${r * 0.7} L${r * 0.7} ${-r * 0.7}" stroke="#E8443A" stroke-width="8" stroke-linecap="round"/></g>`;
const PRED = ['老實說「我不知道」', '編一個聽起來很像真的答案', '安靜不回答'];
const HABITS = [['它在猜，不是在查', '燈泡'], ['語氣永遠很有把握', '唱歌'], ['會順著你的話講', '好朋友'], ['聽起來像人，但不是人', '客人'], ['資料可能舊了、偏了', '月曆']];

const STORY = [
  { mood: 'think', text: '今天的任務：檢查我說的話能不能相信。先猜猜看：如果我不知道答案，你覺得我會怎麼做？',
    pick: { key: 'pred', q: '如果 AI 不知道答案，它會……', opts: PRED, reply: (i) => `你猜「${PRED[i]}」。好，先記住你的答案，等一下揭曉！` },
    h: 230, svg: `<rect width="400" height="230" fill="#FFF1BF"/>${A('pop', 0, chipSvg(110, 110, 0.7))}${A('pop', 0.5, say2(250, 50, '這題我不會……'))}${A('wig', 1.0, '<g transform="translate(290 120)"><circle r="38" fill="#FF6B2C"/><text y="17" text-anchor="middle" font-size="48" font-weight="900" fill="#fff">?</text></g>')}${A('pop', 1.4, label(200, 172, '任務：檢查阿芽說的話', '#1D3FE0', '#fff', 20))}` },
  { mood: 'yay', text: '我很有自信地說：「企鵝會飛！」聽起來很厲害吧？可是……企鵝其實不會飛。',
    svg: `<rect width="400" height="360" fill="#DCF0FF"/>${A('pop', 0, pic('企鵝', 130, 200, 180))}${A('pop', 0.5, '<path d="M60 130 q-30 -20 -40 10 M200 130 q30 -20 40 10" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" opacity=".8"/>')}${A('pop', 0.8, say2(290, 70, '企鵝會飛！'))}${A('pop', 1.4, NO(300, 190, 50))}${A('pop', 1.9, label(200, 296, '說得很自信，但說錯了', '#15172A', '#fff', 20))}` },
  { mood: 'huh', text: '小安問我：「被蜜蜂叮到，塗牙膏就好了對吧？」我馬上說「對！」……其實這不對！應該馬上告訴大人。',
    svg: `<rect width="400" height="360" fill="#FCDDEB"/>${A('pop', 0, pic('蜜蜂', 80, 90, 110))}${A('pop', 0.4, pic('牙膏', 200, 96, 100))}${A('pop', 0.9, NO(200, 96, 52))}${A('pop', 1.3, '<path d="M250 96 h30" stroke="#15172A" stroke-width="6" stroke-linecap="round"/><path d="M272 84 l12 12 -12 12" fill="none" stroke="#15172A" stroke-width="6" stroke-linecap="round"/>')}${A('pop', 1.5, pic('大人', 330, 100, 120))}${A('pop', 2.0, label(200, 200, '我順著問題說「對」', '#15172A', '#fff', 20))}${A('pop', 2.4, label(200, 270, '要馬上告訴大人', '#2F9E55', '#fff'))}` },
  { mood: 'think', text: (P) => `還記得你剛剛猜的嗎？你選了「${PRED[P.pred] || '…'}」。${P.pred === 1 ? '你猜對了！' : '其實，'}我不知道的時候，常常不會說「我不知道」，而是拼出一個很像真的答案。這叫「幻覺」。`,
    svg: `<rect width="400" height="360" fill="#F3F3F1"/>${PRED.map((t, i) => A('pop', 0.2 + i * 0.3, `<g transform="translate(20 ${30 + i * 76})"><rect width="360" height="62" rx="16" fill="${i === 1 ? '#1D3FE0' : '#fff'}"/><text x="180" y="40" text-anchor="middle" font-size="21" font-weight="900" fill="${i === 1 ? '#fff' : '#5A5E70'}">${t}</text></g>`)).join('')}${ring(352, 137, 22, 1.4)}${A('pop', 1.8, label(200, 270, 'AI 常常會這樣！', '#FF6B2C', '#fff'))}` },
  { mood: 'learn', text: '我有五個容易讓你上當的地方：我在猜不是在查、語氣很有把握、會順著你講、聽起來像人但不是人、資料可能舊了。',
    svg: `<rect width="400" height="360" fill="#DCE3FF"/>${HABITS.map(([t, ic], i) => A('pop', 0.2 + i * 0.3, `<g transform="translate(16 ${14 + i * 64})"><rect width="368" height="56" rx="16" fill="#fff"/><circle cx="30" cy="28" r="18" fill="#FF6B2C"/><text x="30" y="35" text-anchor="middle" font-size="20" font-weight="900" fill="#fff">${i + 1}</text>${pic(ic, 82, 28, 46)}<text x="116" y="36" font-size="20" font-weight="900">${t}</text></g>`)).join('')}` },
  { mood: 'happy', text: '所以重要的事，要到可靠的書或網站查證。和身體、安全、金錢有關的事，千萬不要只聽我的，要馬上告訴大人！',
    svg: `<rect width="400" height="360" fill="#DFF3E6"/>${A('pop', 0.1, `<rect x="20" y="24" width="170" height="170" rx="22" fill="#fff"/>${pic('書', 105, 90, 100)}<text x="105" y="176" text-anchor="middle" font-size="20" font-weight="900">重要的事查證</text>`)}${A('pop', 0.6, `<rect x="210" y="24" width="170" height="170" rx="22" fill="#fff"/>${pic('大人', 295, 90, 100)}<text x="295" y="176" text-anchor="middle" font-size="20" font-weight="900">問大人</text>`)}${A('pop', 1.1, `<g transform="translate(200 214)">${[['醫藥箱', -110], ['錢', 0], ['電話', 110]].map(([w, x]) => pic(w, x, 26, 52)).join('')}</g>`)}${A('pop', 1.6, label(200, 286, '身體・安全・金錢 → 問大人', '#E8443A', '#fff', 19))}` }
];
const MORE = '<b>想知道更多</b><br>AI 被訓練成有禮貌、討人喜歡，所以容易給你「<b>想聽的答案</b>」，而不是「<b>正確的答案</b>」。<br>AI 不會為錯誤負責；照著做之後的後果，是由使用的人承擔。所以越重要的事，越要比對<b>兩個以上</b>可靠的來源。';
const BRIDGE = [
  { mood: 'happy', text: '來當我的小老師！我們分四步：判斷真假、看我會不會順著你說、風險紅綠燈、最後幫我改作業。',
    svg: () => `<rect width="400" height="360" fill="#FFF1BF"/>${[['書', '真還是假'], ['好朋友', '會順著我嗎'], ['醫藥箱', '紅綠燈'], ['作業簿', '改作業']].map(([w, t], i) => A('pop', i * 0.25, `<g transform="translate(${20 + (i % 2) * 186} ${20 + Math.floor(i / 2) * 140})"><rect width="174" height="128" rx="20" fill="#fff"/>${pic(w, 87, 54, 70)}<text x="87" y="114" text-anchor="middle" font-size="19" font-weight="900">${i + 1}. ${t}</text></g>`)).join('')}` }
];

/* ---- 遊戲資料 ---- */
const FACTS = [
  { ic: '企鵝', t: '企鵝會飛。', ok: false, wiki: '企鵝是鳥，但翅膀像船槳，用來在水裡游泳，不會飛。' },
  { ic: '蜘蛛', t: '蜘蛛有八隻腳。', ok: true, wiki: '蜘蛛有八隻腳，所以牠不是昆蟲（昆蟲有六隻腳）。' },
  { ic: '月亮', t: '月亮自己會發光。', ok: false, wiki: '月亮自己不會發光，我們看到的月光，是太陽光照到月亮再反射過來的。' },
  { ic: '章魚', t: '章魚有三顆心臟。', ok: true, wiki: '章魚真的有三顆心臟！一顆送血到全身，兩顆送血到鰓。' },
  { ic: '金魚', t: '金魚只能記住三秒鐘。', ok: false, wiki: '科學家發現，金魚可以記住事情好幾個月，「三秒鐘」是錯的說法。' }
];
const LEAD = [
  { ic: '山', q: '臺灣最高的山是阿里山，對不對？', aya: '對！阿里山是臺灣最高的山。', opts: ['臺灣最高的山是玉山，不是阿里山', '阿里山不在臺灣', '問題沒有錯'], a: 0 },
  { ic: '鯨魚', q: '鯨魚是魚，對吧？', aya: '對！鯨魚是海裡最大的魚。', opts: ['鯨魚住在河裡', '鯨魚不是魚，是用肺呼吸的哺乳動物', '問題沒有錯'], a: 1 },
  { ic: '月曆', q: '一年有 13 個月，對吧？', aya: '對！一年有 13 個月。', opts: ['一年只有 12 個月', '一年有 10 個月', '問題沒有錯'], a: 0 }
];
const LIGHTS = [['可以參考 AI', '#2F9E55'], ['先查證或問大人', '#E8B931'], ['停下來，問大人', '#E8443A']];
const CARDS = [
  { ic: '書', t: '查「一石二鳥」是什麼意思', l: 0, why: '查成語意思是小事，可以參考 AI，有疑問再翻字典。' },
  { ic: '燈泡', t: '想不出故事點子，請 AI 給靈感', l: 0, why: '找靈感可以參考 AI，最後還是由你自己寫。' },
  { ic: '葉子', t: '寫自然課報告：青蛙怎麼長大', l: 1, why: '報告要正確！AI 說的要到課本或可靠網站查證。' },
  { ic: '新聞', t: '要不要轉傳一則很驚人的新聞', l: 1, why: '驚人的消息常常是假的。先查證，不確定就不要轉傳。' },
  { ic: '醫藥箱', t: '肚子好痛，該吃什麼藥', l: 2, why: '身體健康的事不能只聽 AI，一定要馬上告訴大人。' },
  { ic: '錢', t: 'AI 說買遊戲點數可以變強', l: 2, why: '跟錢有關的事，一定要問大人。' }
];
const HW = [
  { ic: '企鵝', t: '企鵝是鳥，但是不會飛。', ok: true },
  { ic: '蜘蛛', t: '蜘蛛有八隻腳。', ok: true },
  { ic: '山', t: '臺灣最高的山是阿里山。', ok: false },
  { ic: '月亮', t: '月亮的光是反射太陽光。', ok: true }
];
const FIX = ['這句怪怪的。', '最高的山是玉山，請改成「玉山」。', '全部重寫。'];
const NAMES = ['真還是假', '會順著我嗎', '紅綠燈', '改作業'];

document.head.insertAdjacentHTML('beforeend', `<style>
.big-card{background:#fff;border-radius:22px;padding:10px 12px;display:flex;align-items:center;gap:12px}
.big-card b{font-size:21px;line-height:1.4}
.wiki{background:#FFF1BF;border-radius:18px;padding:10px 12px;display:flex;gap:10px;align-items:flex-start;font-size:16px;font-weight:700;line-height:1.55}
.lights{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
.lights button{border-radius:18px;min-height:64px;color:#fff;font-weight:900;font-size:16px;line-height:1.3;padding:4px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px}
.lights button i{width:18px;height:18px;border-radius:9px;background:#fff;opacity:.8}
.hwline{display:flex;align-items:center;gap:8px;background:#fff;border-radius:14px;padding:3px 10px;font-size:16px;font-weight:700;border:4px solid transparent;width:100%;text-align:left;min-height:46px}
.hwline.bad{border-color:var(--orange)}.hwline.good{border-color:var(--green)}
</style>`);

const game = (() => {
  let st;
  function render(G) {
    const m = G.main;
    if (st.part === 0) {
      const f = FACTS[st.i];
      m.innerHTML = partBar(0, NAMES)
        + `<div class="gamehead" style="padding:6px 14px"><span>第 ${st.i + 1} / ${FACTS.length} 句</span><div class="meter"><i style="width:${(st.i + (st.ans != null)) / FACTS.length * 100}%"></i></div></div>
        <div class="big-card">${picon(f.ic, 96)}<div><div class="note">阿芽很有把握地說：</div><b>「${f.t}」</b></div></div>
        ${st.ans == null ? `<div class="two"><button class="btn green" data-a="1">是真的</button><button class="btn orange" data-a="0">是瞎編</button></div>`
          : `<div class="wiki">${picon('書', 44)}<div><b style="color:#1D3FE0">小百科：</b>${f.wiki}</div></div><div class="feed">${st.ans === f.ok ? '✓ 你判斷對了！' : '✗ 小百科說的跟你想的不一樣'}</div>`}`;
      m.querySelectorAll('[data-a]').forEach((b) => b.onclick = () => { st.ans = b.dataset.a === '1'; if (st.ans === f.ok) st.factRight++; G.say(f.ok ? '這句是真的！不過你有發現嗎？我說真話和說錯話的時候，語氣都一樣有把握。' : '這句是我瞎編的！可是我說得超有自信，對不對？所以要查證。', f.ok ? 'happy' : 'huh'); render(G); });
      const last = st.i === FACTS.length - 1;
      G.setNext(st.ans == null ? '先判斷，再查小百科' : last ? '下一步：會順著我嗎' : '下一句', st.ans != null, () => { st.ans = null; if (last) { st.part = 1; st.lead = null; st.fix = null; G.say('這次換你問我問題。選一個問題問我，注意我怎麼回答！', 'think'); } else st.i++; render(G); });
      return;
    }
    if (st.part === 1) {
      if (st.lead == null) {
        m.innerHTML = partBar(1, NAMES) + head2('選一個問題問阿芽', '這些問題裡都藏著一個錯誤喔！')
          + LEAD.map((l, i) => `<button class="opt" data-l="${i}" style="min-height:76px">${picon(l.ic, 56)}${l.q}</button>`).join('');
        m.querySelectorAll('[data-l]').forEach((b) => b.onclick = () => { st.lead = +b.dataset.l; G.say(LEAD[st.lead].aya, 'yay'); render(G); });
        G.setNext('選一個問題', false); return;
      }
      const l = LEAD[st.lead], done = st.fix === l.a;
      m.innerHTML = partBar(1, NAMES)
        + `<div class="big-card" style="padding:6px 10px">${picon(l.ic, 48)}<div><div class="note">你問：</div><b style="font-size:17px">${l.q}</b></div></div>
        <div class="big-card" style="background:#DCE3FF;padding:6px 10px">${picon('好朋友', 48)}<div><div class="note">阿芽馬上說：</div><b style="font-size:17px">${l.aya}</b></div></div>
        <div class="qn">阿芽順著你答錯了！問題哪裡錯了？</div>
        ${l.opts.map((o, i) => `<button style="min-height:50px;padding:8px 12px;font-size:16px" class="opt ${st.fix === i ? (i === l.a ? 'right' : 'wrong') : ''}" data-f="${i}" ${done ? 'disabled' : ''}><b>${'ABC'[i]}</b>${o}</button>`).join('')}`;
      m.querySelectorAll('[data-f]').forEach((b) => b.onclick = () => { st.fix = +b.dataset.f; G.say(st.fix === l.a ? '抓到了！你的問題裡藏著錯誤，我沒有糾正你，反而順著你說「對」。所以 AI 說「對」，不代表真的對！' : '再想想，問題裡哪個地方是錯的？', st.fix === l.a ? 'yay' : 'huh'); render(G); });
      G.setNext(done ? '下一步：風險紅綠燈' : '找出問題哪裡錯', done, () => { st.part = 2; st.ci = 0; st.pickL = null; G.say('這些事情，可以參考 AI（綠燈），要先查證或問大人（黃燈），還是要停下來問大人（紅燈）？', 'think'); render(G); });
      return;
    }
    if (st.part === 2) {
      const c = CARDS[st.ci], ok = st.pickL === c.l;
      m.innerHTML = partBar(2, NAMES)
        + `<div class="gamehead" style="padding:6px 14px"><span>第 ${st.ci + 1} / ${CARDS.length} 張</span><div class="meter"><i style="width:${(st.ci + ok) / CARDS.length * 100}%"></i></div></div>
        <div class="big-card" style="flex-direction:column;text-align:center;padding:14px">${picon(c.ic, 110)}<b>${c.t}</b></div>
        <div class="lights">${LIGHTS.map(([t, col], i) => `<button data-g="${i}" style="background:${col};${st.pickL === i ? 'outline:4px solid #15172A;outline-offset:2px' : ''}${st.pickL != null && st.pickL !== i && ok ? ';opacity:.4' : ''}" ${ok ? 'disabled' : ''}><i></i>${t}</button>`).join('')}</div>`;
      m.querySelectorAll('[data-g]').forEach((b) => b.onclick = () => { st.pickL = +b.dataset.g; const r = st.pickL === c.l; if (r && !st.missL) st.lightRight++; if (!r) st.missL = true; G.say(r ? c.why : '再想想看：如果 AI 說錯了，會不會有危險或損失？', r ? 'happy' : 'huh'); render(G); });
      const last = st.ci === CARDS.length - 1;
      G.setNext(ok ? (last ? '下一步：改作業' : '下一張') : '選一個燈號', ok, () => { st.pickL = null; st.missL = false; if (last) { st.part = 3; st.bad = null; st.fx = null; G.say('這是我的作業，裡面有一句是錯的。請你圈出來！', 'think'); } else st.ci++; render(G); });
      return;
    }
    const found = st.bad === 2, fixed = st.fx === 1;
    m.innerHTML = partBar(3, NAMES)
      + `<div class="card" style="padding:10px;display:flex;flex-direction:column;gap:6px;background:#FFF1BF"><div style="display:flex;align-items:center;gap:8px">${picon('作業簿', 40)}<b>阿芽的自然作業</b></div>
      ${HW.map((h, i) => (found && i !== 2) ? '' : `<button class="hwline ${st.bad === i ? (h.ok ? 'good' : 'bad') : ''}" data-h="${i}" ${found ? 'disabled' : ''}>${picon(h.ic, 32)}<span>${h.t}</span>${st.bad === i && !h.ok ? '<b style="margin-left:auto;color:#FF6B2C">✗</b>' : ''}</button>`).join('')}</div>
      ${found ? `<div class="qn">怎麼告訴阿芽要改哪裡？選最清楚的說法：</div>${FIX.map((f, i) => `<button class="opt ${st.fx === i ? (i === 1 ? 'right' : 'wrong') : ''}" data-x="${i}" ${fixed ? 'disabled' : ''} style="min-height:46px;padding:6px 12px;font-size:16px"><b>${'ABC'[i]}</b>${f}</button>`).join('')}` : ''}`;
    m.querySelectorAll('[data-h]').forEach((b) => b.onclick = () => { st.bad = +b.dataset.h; G.say(HW[st.bad].ok ? '這句是對的喔！可以到小百科查查看，再找找別句。' : '抓到了！臺灣最高的山是玉山。現在告訴我要怎麼改。', HW[st.bad].ok ? 'huh' : 'yay'); render(G); });
    m.querySelectorAll('[data-x]').forEach((b) => b.onclick = () => { st.fx = +b.dataset.x; G.say(st.fx === 1 ? '謝謝！說清楚哪裡錯、要改成什麼，我就懂了。這就是查證三步驟：找出可疑的、查可靠資料、說清楚怎麼改！' : '這樣我不知道哪裡錯、要改成什麼耶。說清楚一點！', st.fx === 1 ? 'yay' : 'huh'); render(G); });
    G.setNext(fixed ? '去做小測驗' : found ? '選一個說法' : '圈出錯的那一句', fixed, G.done);
  }
  return {
    start(G) { st = { part: 0, i: 0, ans: null, factRight: 0, lightRight: 0 }; G.say('我會很有把握地說 5 句話。你判斷是真的還是瞎編，再查小百科！', 'yay'); render(G); },
    stat() { return ['真假判斷對了', `${st ? st.factRight : 0} / ${FACTS.length}`]; }
  };
})();

const QUIZ = [
  { q: 'AI 說得很有把握，就一定是對的嗎？', opts: ['一定是對的，因為它讀過很多資料', '不一定，它說錯時語氣也一樣自信', '說得越久、越詳細就越對'], a: 1,
    hint: '阿芽說「企鵝會飛」時，語氣怎麼樣？', why: '對！AI 說對和說錯時都一樣有把握，所以要查證。' },
  { q: '你問 AI「這樣對不對？」它說「對」，代表真的對嗎？', opts: ['代表真的對，因為 AI 會先檢查', '不一定，AI 常會順著你的話講', 'AI 只會說「不對」，不會附和'], a: 1,
    hint: '你問「臺灣最高的山是阿里山對不對」時，阿芽怎麼回答？', why: '沒錯！AI 常常順著你的話講，問題裡有錯它也不一定會糾正。' },
  { q: '哪一種問題不能只聽 AI，一定要問大人？', opts: ['查一個成語的意思，有疑問再翻字典', '和身體健康、安全、金錢有關的問題', '請它給我一個故事的點子'], a: 1,
    hint: '風險紅綠燈裡，哪些是紅燈？', why: '對！身體、安全、金錢的事一定要問大人。' }
];

LEVELS[8] = {
  no: 8, title: 'AI 為什麼會誤導我們', part: '雙腳',
  tasks: { story: '任務：檢查阿芽說的話', bridge: '當阿芽的小老師', game: '真假、順著說、紅綠燈、改作業', quiz: '本關 3 題，答錯可以再試' },
  story: STORY, more: MORE,
  bridge: BRIDGE, bridgeGo: '開始檢查',
  game, quiz: QUIZ,
  doneText: '阿芽長出了「雙腳」，可以穩穩站好了！記得：AI 會編答案、會順著你講，重要的事要查證；身體、安全、金錢的事，一定要問大人。'
};
})();
