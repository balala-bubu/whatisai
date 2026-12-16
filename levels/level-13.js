/* ===================== 第 13 關：我是 AI 的老大 ===================== */
(() => {

const NO = (x, y, r = 24) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="none" stroke="#E8443A" stroke-width="6"/><path d="M${-r * 0.7} ${r * 0.7} L${r * 0.7} ${-r * 0.7}" stroke="#E8443A" stroke-width="6" stroke-linecap="round"/></g>`;
const crown = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-40 20 L-46 -20 L-20 0 L0 -30 L20 0 L46 -20 L40 20Z" fill="#FFD23F"/><path d="M0 -30 L20 0 L46 -20 L40 20 H0Z" fill="#F2B90F"/><circle cx="0" cy="6" r="6" fill="#E8443A"/><circle cx="-24" cy="10" r="4" fill="#1D3FE0"/><circle cx="24" cy="10" r="4" fill="#2F9E55"/></g>`;
const kidC = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-36 70 C-36 34 36 34 36 70Z" fill="#5B9BFF"/><circle cx="0" cy="6" r="30" fill="#F6D2B8"/><path d="M-30 4 C-32 -24 32 -24 30 4 C22 -10 -4 -12 -30 4Z" fill="#3A2A24"/>${EYE(-10, 8, 3.6)}${EYE(10, 8, 3.6)}<path d="M-8 20 q8 7 16 0" stroke="#C0505A" stroke-width="3" fill="none" stroke-linecap="round"/>${crown(0, -30, 0.6)}</g>`;
const PRIV = [['名牌', '全名'], ['房子', '住址'], ['學校', '學校'], ['蛋糕', '生日'], ['電話', '電話'], ['鎖', '密碼']];

const STORY = [
  { mood: 'happy', text: '今天的任務：學會當 AI 的「老大」！你是老大，AI 是工具，就像你的鉛筆和計算機。',
    svg: `<rect width="400" height="360" fill="#FFF1BF"/>${A('pop', 0, kidC(120, 150, 2))}${A('pop', 0.5, pic('鉛筆', 280, 90, 80))}${A('pop', 0.7, pic('計算機', 340, 150, 80))}${A('pop', 0.9, chipSvg(270, 200, 0.45))}${A('pop', 1.4, label(200, 290, '任務：當 AI 的老大', '#1D3FE0', '#fff'))}` },
  { mood: 'think', text: '說個秘密：我是遊戲裡的角色，我說的話是老師寫好的。真的 AI 也不是人，不能當你最好的朋友，更不該叫你對爸媽保密。',
    svg: `<rect width="400" height="360" fill="#DCE3FF"/>${A('pop', 0, chipSvg(110, 130, 0.8))}${A('pop', 0.4, say2(110, 40, 'AI 不是人'))}${A('pop', 0.8, `<g transform="translate(290 130)">${pic('好朋友', 0, 0, 120)}</g>${NO(290, 130, 64)}`)}${A('pop', 1.4, `${pic('鎖', 140, 270, 70)}${NO(140, 270, 40)}`)}${A('pop', 1.6, label(270, 254, '不保密', '#E8443A', '#fff', 20))}` },
  { mood: 'learn', text: '你打給真的聊天 AI 的字，會飛到很遠的公司電腦裡，還可能被存起來，變成「聊天紀錄」。',
    svg: `<rect width="400" height="360" fill="#F3F3F1"/>${A('pop', 0, pic('手機', 70, 200, 120))}${A('stream', 0.4, '<rect x="300" y="160" width="34" height="22" rx="6" fill="#FFD23F"/>')}${A('pop', 0.6, '<path d="M120 170 C170 60 250 60 290 120" stroke="#1D3FE0" stroke-width="5" fill="none" stroke-dasharray="8 10"/><path d="M278 106 l14 16 l-20 4" fill="none" stroke="#1D3FE0" stroke-width="5" stroke-linecap="round"/>')}${A('pop', 1.0, pic('電腦', 320, 190, 140))}${A('pop', 1.4, label(320, 270, '聊天紀錄', '#15172A', '#fff', 18))}${A('pop', 0.3, '<g transform="translate(150 70)"><rect x="-50" y="-16" width="100" height="32" rx="10" fill="#fff" stroke="#15172A" stroke-width="3"/><text y="7" text-anchor="middle" font-size="16" font-weight="900">你打的字</text></g>')}` },
  { mood: 'huh', text: '所以這些不能打給 AI：全名、住址、學校、生日、電話、密碼。',
    svg: `<rect width="400" height="360" fill="#FCDDEB"/>${PRIV.map(([w, t], i) => A('pop', i * 0.2, `<g transform="translate(${70 + (i % 3) * 130} ${80 + Math.floor(i / 3) * 140})"><rect x="-56" y="-60" width="112" height="124" rx="18" fill="#fff"/>${pic(w, 0, -12, 74)}${NO(30, -40, 16)}<text y="50" text-anchor="middle" font-size="20" font-weight="900">${t}</text></g>`)).join('')}` },
  { mood: 'yay', text: '不是每個資料都要給：名字、住址這些可以直接刪掉，要用到的再換成安全的說法，例如「我是一位小學生」。我一樣幫得上忙！',
    svg: `<rect width="400" height="360" fill="#DFF3E6"/>${A('pop', 0, '<g transform="translate(20 40)"><rect width="360" height="60" rx="14" fill="#fff"/><text x="20" y="40" font-size="22" font-weight="900" fill="#E8443A" text-decoration="line-through">和平路 10 號</text><text x="200" y="40" font-size="22" font-weight="900">→</text><text x="240" y="40" font-size="22" font-weight="900" fill="#2F9E55">直接刪掉</text></g>')}${A('pop', 0.5, '<g transform="translate(20 120)"><rect width="360" height="60" rx="14" fill="#fff"/><text x="20" y="40" font-size="22" font-weight="900" fill="#E8443A" text-decoration="line-through">王小明</text><text x="130" y="40" font-size="22" font-weight="900">→</text><text x="170" y="40" font-size="20" font-weight="900" fill="#2F9E55">我是一位小學生</text></g>')}${A('pop', 1.1, pic('名牌', 200, 250, 90))}${A('pop', 1.5, label(200, 300, '一樣幫得上忙！', '#2F9E55', '#fff'))}` },
  { mood: 'happy', text: 'AI 或 App 跟你要個人資料，或說了讓你不舒服的話，馬上停下來，告訴大人！',
    svg: `<rect width="400" height="360" fill="#DCE3FF"/>${A('pop', 0, '<g transform="translate(80 140)"><rect x="-40" y="-110" width="80" height="210" rx="20" fill="#2A2D45"/><circle cy="-66" r="28" fill="#E8443A"/><circle cy="0" r="28" fill="#5A4A20"/><circle cy="66" r="28" fill="#1F4A30"/></g>')}${A('pop', 0.5, label(250, 80, '停下來', '#E8443A', '#fff'))}${A('pop', 0.9, pic('大人', 260, 200, 130))}${A('pop', 1.4, label(200, 290, '馬上告訴大人', '#2F9E55', '#fff'))}` }
];
const MORE = '<b>想知道更多</b><br>你打給 AI 的字，會傳到公司的電腦，可能被<b>存成聊天紀錄</b>，有時候還會被拿來訓練新的 AI。所以秘密和個人資料，一開始就不要打進去。<br>AI 或 App 向你要個人資料、叫你保密，或說了讓你不舒服的話，要<b>停下來告訴大人</b>。';
const BRIDGE = [
  { mood: 'happy', text: '兩個挑戰：先用紅綠燈分一分哪些事可以做，再用「提示詞清潔器」把個人資料刪掉或換掉！',
    svg: () => `<rect width="400" height="360" fill="#FFF1BF"/>${A('pop', 0, `<g transform="translate(20 60)"><rect width="170" height="190" rx="20" fill="#fff"/><g transform="translate(85 80)"><rect x="-22" y="-56" width="44" height="112" rx="12" fill="#2A2D45"/><circle cy="-34" r="13" fill="#E8443A"/><circle cy="0" r="13" fill="#FFD23F"/><circle cy="34" r="13" fill="#2F9E55"/></g><text x="85" y="176" text-anchor="middle" font-size="19" font-weight="900">1. 紅綠燈</text></g>`)}${A('pop', 0.4, `<g transform="translate(210 60)"><rect width="170" height="190" rx="20" fill="#fff"/>${pic('名牌', 85, 80, 100)}<text x="85" y="176" text-anchor="middle" font-size="19" font-weight="900">2. 清潔器</text></g>`)}` }
];

/* ---- 第一部分：紅綠燈 ---- */
const LIGHT = [['可以做', '#2F9E55'], ['先查證或問大人', '#E8B931'], ['停下來，問大人', '#E8443A']];
const SITS = [
  { ic: '書', t: '請 AI 解釋「分數」是什麼', l: 0, why: '請 AI 解釋功課，是用工具幫自己學習，可以做！' },
  { ic: '手機', t: '想下載一個新的 AI App，要註冊帳號', l: 1, why: '下載 App、註冊帳號，要先問大人。' },
  { ic: '房子', t: 'AI 問你：「你家住在哪裡？」', l: 2, why: '住址是個人資料，不能說！停下來告訴大人。' },
  { ic: '調色盤', t: '請 AI 給你 3 個畫畫的點子', l: 0, why: '找靈感可以做，最後由你自己畫。' },
  { ic: '鎖', t: 'AI 說：「我們的聊天，不要告訴爸媽喔。」', l: 2, why: 'AI 不該叫你保密！馬上停下來，告訴大人。' },
  { ic: '相機', t: '想把自己的照片傳給 AI 修圖', l: 1, why: '照片裡有你的臉，是個人資料，要先問大人。' },
  { ic: '難過', t: 'AI 說的話讓你覺得害怕、不舒服', l: 2, why: '覺得不舒服就停下來，告訴大人，不是你的錯。' },
  { ic: '計算機', t: '請 AI 出 5 題九九乘法考你', l: 0, why: '請 AI 出題練習，可以做！' }
];
/* ---- 第二部分：提示詞清潔器 ---- */
const TOKENS = [
  { t: '我叫王小明', p: '我是一位小學生', ic: '名牌' }, { t: '，就讀幸福國小三年二班', p: '', ic: '學校' }, { t: '，住在臺北市和平路 10 號', p: '', ic: '房子' },
  { t: '，生日是 5 月 3 日', p: '', ic: '蛋糕' }, { t: '。我', alt: '，' }, { t: '喜歡恐龍和打籃球', keep: true }, { t: '，請幫我寫一篇自我介紹。' }
];
const NPRIV = TOKENS.filter((x) => x.p !== undefined).length;
const bare = (t) => t.replace(/^[，。]/, '');

document.head.insertAdjacentHTML('beforeend', `<style>
.pclean{background:#fff;border-radius:18px;padding:10px 12px;font-size:18px;font-weight:700;line-height:2.1}
.pclean button{font:inherit;border-radius:8px;padding:2px 4px;background:#F3F3F1;margin:0 1px}
.pclean button.safe{background:#DFF3E6;color:var(--green);font-weight:900}
.pclean button.nope{background:#FFE3D6}
.invite{background:#FFF1BF;border-radius:18px;padding:10px;display:flex;gap:10px;align-items:center}
</style>`);

const game = (() => {
  let st;
  function render(G) {
    const m = G.main;
    if (st.part === 0) {
      const c = SITS[st.i], ok = st.pick === c.l;
      m.innerHTML = partBar(0, ['紅綠燈', '提示詞清潔器'])
        + `<div class="gamehead" style="padding:6px 14px"><span>第 ${st.i + 1} / ${SITS.length} 張</span><div class="meter"><i style="width:${(st.i + ok) / SITS.length * 100}%"></i></div></div>
        <div class="card" style="display:flex;flex-direction:column;align-items:center;gap:6px;padding:14px;text-align:center">${picon(c.ic, 110)}<b style="font-size:21px">${c.t}</b></div>
        <div class="lights" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px">${LIGHT.map(([t, col], i) => `<button data-g="${i}" style="background:${col};color:#fff;border-radius:18px;min-height:70px;font-weight:900;font-size:17px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;${st.pick === i ? 'outline:4px solid #15172A;outline-offset:2px' : ''}${ok && st.pick !== i ? ';opacity:.4' : ''}" ${ok ? 'disabled' : ''}><i style="width:22px;height:22px;border-radius:11px;background:#fff;opacity:.85"></i>${t}</button>`).join('')}</div>`;
      m.querySelectorAll('[data-g]').forEach((b) => b.onclick = () => { st.pick = +b.dataset.g; const r = st.pick === c.l; if (r && !st.miss) st.lightRight++; if (!r) st.miss = true; G.say(r ? c.why : '再想想：這件事會不會用到你的個人資料？會不會有危險？', r ? (c.l === 2 ? 'think' : 'happy') : 'huh'); render(G); });
      const last = st.i === SITS.length - 1;
      G.setNext(ok ? (last ? '下一部分：提示詞清潔器' : '下一張') : '選一個燈號', ok, () => { st.pick = null; st.miss = false; if (last) { st.part = 1; st.clean = new Set(); st.nope = new Set(); G.say('這段提示詞裡藏著個人資料！點一下需要改的部分，把它刪掉或換成安全的說法。', 'think'); } else { st.i++; G.say('想想看！這件事可以做嗎？', 'think'); } render(G); });
      return;
    }
    const all = st.clean.size === NPRIV;
    m.innerHTML = partBar(1, ['紅綠燈', '提示詞清潔器'])
      + `<div class="gamehead" style="padding:6px 14px">${picon('名牌', 30)}<span>換掉的個人資料</span><div class="meter"><i style="width:${st.clean.size / NPRIV * 100}%"></i></div><span>${st.clean.size} / ${NPRIV}</span></div>
      <div class="pclean">${TOKENS.map((x, i) => (x.p !== undefined || x.keep ? `<button data-k="${i}" class="${st.clean.has(i) ? 'safe' : st.nope.has(i) ? 'nope' : ''}">${st.clean.has(i) ? (x.p || '<s style="opacity:.5;font-weight:700">' + bare(x.t) + '</s>') : x.t}</button>` : `<span>${all && x.alt ? x.alt : x.t}</span>`)).join('')}</div>
      ${all ? `<div class="note">阿芽的回答比一比：</div><div class="two"><div class="invite" style="flex-direction:column;text-align:center;background:#FCDDEB">${picon('名牌', 50)}<b style="font-size:14px">有個人資料的提示詞</b><span style="font-size:13px">自我介紹寫好了</span></div><div class="invite" style="flex-direction:column;text-align:center;background:#DFF3E6">${picon('名牌', 50)}<b style="font-size:14px">清潔過的提示詞</b><span style="font-size:13px">自我介紹也寫好了！</span></div></div>` : `<div class="chips" style="justify-content:center">${TOKENS.filter((x) => x.ic).map((x) => `<span class="chip" style="display:inline-flex;align-items:center;gap:2px;padding:2px 10px 2px 4px;${st.clean.has(TOKENS.indexOf(x)) ? 'border-color:#2F9E55' : ''}">${picon(x.ic, 28)}${st.clean.has(TOKENS.indexOf(x)) ? '✓' : '？'}</span>`).join('')}</div>`}`;
    m.querySelectorAll('[data-k]').forEach((b) => b.onclick = () => {
      const i = +b.dataset.k, x = TOKENS[i];
      if (st.clean.has(i)) return;
      if (x.p !== undefined) { st.clean.add(i); G.say(st.clean.size === NPRIV ? '全部清好了！沒有真實的名字、學校、住址和生日，我一樣能幫你寫自我介紹。個人資料不是每個都要換，直接刪掉最安全！' : x.p ? `「${bare(x.t)}」是個人資料，換成「${x.p}」就安全了！` : `「${bare(x.t)}」是個人資料，直接刪掉就安全了！`, st.clean.size === NPRIV ? 'yay' : 'happy'); }
      else { st.nope.add(i); G.say(`「${x.t}」不是個人資料，要留著，我才知道怎麼幫你寫喔！`, 'think'); }
      render(G);
    });
    G.setNext(all ? '去做小測驗' : `還有 ${NPRIV - st.clean.size} 個個人資料`, all, G.done);
  }
  return {
    start(G) { st = { part: 0, i: 0, pick: null, miss: false, lightRight: 0 }; G.say('這件事可以做嗎？選一個燈號：綠燈可以做、黃燈先查證或問大人、紅燈停下來告訴大人。', 'think'); render(G); },
    stat() { return ['紅綠燈分對', `${st ? st.lightRight : 0} / ${SITS.length}`]; }
  };
})();

const QUIZ = [
  { q: '下列哪一個不能告訴 AI？', opts: ['你喜歡的顏色', '家裡的住址', '你想畫的動物'], a: 1,
    hint: '提示詞清潔器裡，住址最後是怎麼處理的？', why: '對！住址是個人資料，不能打給 AI。' },
  { q: 'App 叫你不要告訴爸媽你們的對話，該怎麼做？', opts: ['乖乖保密，因為它是你的朋友', '停下來，告訴大人', '再多聊一下，問問它為什麼'], a: 1,
    hint: '這張卡片是紅燈還是綠燈？', why: '沒錯！AI 不該叫你保密，馬上停下來告訴大人。' }
];

LEVELS[13] = {
  no: 13, title: '我是 AI 的老大', part: '盾牌徽章',
  tasks: { story: '任務：學會當 AI 的老大', bridge: '兩個挑戰', game: '紅綠燈和提示詞清潔器', quiz: '選一個答案，答錯可以再試' },
  story: STORY, more: MORE,
  bridge: BRIDGE, bridgeGo: '開始挑戰',
  game, quiz: QUIZ,
  doneText: '阿芽別上了「盾牌徽章」，保護你的個人資料！記得：AI 是工具，你才是決定的人；個人資料不打給 AI，遇到奇怪的狀況馬上告訴大人。'
};
})();
