/* ===================== 第 12 關：真的還是 AI 做的 ===================== */
(() => {

const hat = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="70" ry="14" fill="#1D3FE0"/><path d="M-40 0 C-40 -60 40 -60 40 0Z" fill="#1D3FE0"/><path d="M-40 -8 h80 v-12 h-80z" fill="#FFD23F"/><circle cx="26" cy="-30" r="8" fill="#F7A8CB"/></g>`;
const hatCat = (x, y, s, col) => `${catFull(x, y, s, col)}${hat(x, y - 196 * s, s)}`;
/* 有 6 根手指的手套 */
const glove = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 10 C-26 -8 -20 -14 -14 -14 H14 C20 -14 26 -8 22 10 Z" fill="#FF8A4C"/>${[-18, -11, -4, 3, 10, 17].map((fx, i) => `<rect x="${fx - 3}" y="${-34 + Math.abs(i - 2.5) * 3}" width="6.5" height="${24 - Math.abs(i - 2.5) * 3}" rx="3.2" fill="#FF8A4C"/>`).join('')}<rect x="-22" y="6" width="44" height="10" rx="4" fill="#E2622A"/></g>`;
/* 第一張：公園裡戴帽子的貓（6 個破綻） */
const SCENE1 = `<rect width="400" height="300" fill="#DCF0FF"/><rect y="200" width="400" height="100" fill="#9ED98A"/>${pic('太陽', 345, 46, 70)}
  <ellipse cx="128" cy="222" rx="54" ry="12" fill="#2F7A40" opacity=".35"/><rect x="74" y="120" width="14" height="96" fill="#8A5530"/><circle cx="80" cy="100" r="46" fill="#5CC46F"/><circle cx="96" cy="112" r="32" fill="#3FAE5C"/><circle cx="66" cy="86" r="12" fill="#8EDC8C"/>
  <rect x="176" y="182" width="130" height="10" rx="4" fill="#C98A4A"/><rect x="176" y="164" width="130" height="8" rx="4" fill="#C98A4A"/><rect x="186" y="192" width="8" height="26" fill="#5A5E70"/><rect x="288" y="192" width="8" height="14" fill="#5A5E70"/>
  ${hatCat(244, 184, 0.32, { fur: '#8E92A3', dk: '#5A5E70', lt: '#E4E5EA' })}<path d="M272 178 C296 170 300 140 284 128" stroke="#8E92A3" stroke-width="7" fill="none" stroke-linecap="round"/>
  ${glove(200, 176, 0.75)}
  <rect x="348" y="110" width="6" height="110" fill="#5A5E70"/><circle cx="351" cy="102" r="26" fill="#fff" stroke="#2A2D45" stroke-width="5"/>${['12', '7', '13', '7', '0'].map((t, i) => `<text x="${351 + [0, 15, 0, -15, 9][i]}" y="${102 + [-12, 5, 20, 5, -4][i]}" text-anchor="middle" font-size="9" font-weight="900" fill="#15172A">${t}</text>`).join('')}<path d="M351 102 V88 M351 102 L362 106 M351 102 L340 96" stroke="#15172A" stroke-width="2.4" stroke-linecap="round"/>
  <rect x="20" y="222" width="70" height="40" rx="6" fill="#fff" stroke="#8A5530" stroke-width="3"/><rect x="51" y="262" width="8" height="24" fill="#8A5530"/><path d="M30 238 q6 -10 10 0 t8 2 M50 236 l6 8 l4 -10 M66 244 q4 -12 10 -2 q2 6 6 0 M32 252 h12 M56 252 q6 4 18 -2" stroke="#15172A" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
const FLAWS1 = [
  { x: 200, y: 160, r: 30, t: '手套有 6 根手指', why: '手指的數量是 AI 以前很常畫錯的地方，新的 AI 已經比較少錯了。' },
  { x: 351, y: 102, r: 32, t: '時鐘的數字亂掉了', why: '有兩個 7、還有 13 和 0，指針也有三根。' },
  { x: 55, y: 244, r: 36, t: '招牌上的字看不懂', why: 'AI 常常寫出像字、又不是字的「假字」。' },
  { x: 292, y: 210, r: 22, t: '長椅少一隻腳，浮在空中', why: 'AI 不一定懂東西要怎麼站穩。' },
  { x: 130, y: 222, r: 34, t: '影子的方向錯了', why: '太陽在右邊，樹的影子卻也在右邊。' },
  { x: 285, y: 150, r: 26, t: '貓有兩條尾巴', why: 'AI 有時會多畫或少畫身體的一部分。' }
];
/* 第二張：比較難的廚房桌子（2 個小破綻） */
const SCENE2 = `<rect width="400" height="300" fill="#FFF1BF"/><rect y="190" width="400" height="110" fill="#C98A4A"/><rect y="190" width="400" height="10" fill="#E0A766"/>
  <rect x="250" y="20" width="120" height="100" rx="8" fill="#DCF0FF" stroke="#fff" stroke-width="8"/><path d="M310 20 v100 M250 70 h120" stroke="#fff" stroke-width="6"/>
  <ellipse cx="150" cy="200" rx="90" ry="16" fill="#8A5530" opacity=".3"/><path d="M70 160 C70 200 230 200 230 160Z" fill="#F7A8CB"/><ellipse cx="150" cy="160" rx="80" ry="14" fill="#F48DB8"/>${pic('蘋果', 120, 140, 54)}${pic('香蕉', 168, 136, 60)}${pic('草莓', 140, 150, 34)}
  <ellipse cx="310" cy="215" rx="40" ry="10" fill="#fff"/><rect x="290" y="160" width="40" height="52" rx="6" fill="#fff" stroke="#C9CBD3" stroke-width="3"/><path d="M330 172 c14 0 14 26 0 26" stroke="#C9CBD3" stroke-width="5" fill="none"/><path d="M290 172 c-14 0 -14 26 0 26" stroke="#C9CBD3" stroke-width="5" fill="none"/><rect x="294" y="166" width="32" height="10" fill="#8A5530"/>
  <path d="M40 236 h90" stroke="#C9CBD3" stroke-width="6" stroke-linecap="round"/><path d="M130 236 c6 -6 10 -12 20 -12 M130 236 c6 -2 12 -4 22 -4 M130 236 c6 2 12 4 22 4 M130 236 c4 6 10 12 18 14" stroke="#C9CBD3" stroke-width="3.5" fill="none" stroke-linecap="round"/><ellipse cx="168" cy="236" rx="16" ry="9" fill="#DCDCD8"/>`;
const FLAWS2 = [
  { x: 310, y: 186, r: 40, t: '杯子兩邊都有把手', why: '仔細看，這種小地方很容易被忽略。' },
  { x: 152, y: 236, r: 28, t: '叉子融進湯匙裡', why: '兩樣東西黏成一樣，是 AI 圖常見的破綻。' }
];

const STORY = [
  { mood: 'happy', text: '今天的任務：當「圖片偵探」，學會判斷一張圖能不能相信！',
    svg: `<rect width="400" height="360" fill="#FFF1BF"/>${A('pop', 0, photo(30, 40, 150, 170, '#DCF0FF', catFull(66, 140, 0.5), -4, '真的？'))}${A('pop', 0.3, photo(220, 40, 150, 170, '#DCF0FF', hatCat(66, 140, 0.5, { fur: '#8E92A3', dk: '#5A5E70', lt: '#E4E5EA' }), 4, 'AI 做的？'))}${A('pop', 0.9, pic('放大鏡', 200, 210, 90))}${A('pop', 1.3, label(200, 290, '任務：當圖片偵探', '#1D3FE0', '#fff'))}` },
  { mood: 'learn', text: '我打出「一隻戴帽子的貓」，畫面上馬上出現一張很像照片的圖。',
    svg: `<rect width="400" height="360" fill="#DCE3FF"/>${A('pop', 0, '<rect x="30" y="20" width="340" height="50" rx="14" fill="#fff" stroke="#15172A" stroke-width="3"/><text x="50" y="53" font-size="21" font-weight="900">一隻戴帽子的貓</text><rect x="300" y="28" width="60" height="34" rx="10" fill="#1D3FE0"/><text x="330" y="52" text-anchor="middle" font-size="16" font-weight="900" fill="#fff">做圖</text>')}${A('fly', 0.6, photo(90, 84, 220, 220, '#DCF0FF', `<rect y="150" width="204" height="60" fill="#9ED98A"/>${hatCat(100, 186, 0.62, { fur: '#8E92A3', dk: '#5A5E70', lt: '#E4E5EA' })}`, 2))}` },
  { mood: 'think', text: '這隻貓從來沒戴過這頂帽子，是我做出來的！AI 還可以模仿聲音、做出影片。',
    svg: `<rect width="400" height="360" fill="#F3F3F1"/>${A('pop', 0, `<rect x="20" y="40" width="110" height="140" rx="18" fill="#fff"/>${hatCat(75, 160, 0.42, { fur: '#8E92A3', dk: '#5A5E70', lt: '#E4E5EA' })}`)}${A('pop', 0.4, `<rect x="145" y="40" width="110" height="140" rx="18" fill="#fff"/>${pic('音符', 200, 100, 80)}<text x="200" y="166" text-anchor="middle" font-size="18" font-weight="900">聲音</text>`)}${A('pop', 0.8, `<rect x="270" y="40" width="110" height="140" rx="18" fill="#fff"/>${pic('電視', 325, 100, 84)}<text x="325" y="166" text-anchor="middle" font-size="18" font-weight="900">影片</text>`)}${A('pop', 1.4, label(200, 230, 'AI 都可以做出來', '#1D3FE0', '#fff'))}` },
  { mood: 'yay', text: '有時候我會留下小破綻：多出來的手指、亂掉的時鐘、看不懂的字。看到破綻就要小心，這張圖可能是 AI 做的。',
    svg: `<rect width="400" height="360" fill="#FCDDEB"/>${A('pop', 0, `<rect x="20" y="40" width="110" height="140" rx="18" fill="#fff"/>${glove(75, 116, 1.6)}<text x="75" y="166" text-anchor="middle" font-size="16" font-weight="900">6 根手指</text>`)}${A('pop', 0.4, `<rect x="145" y="40" width="110" height="140" rx="18" fill="#fff"/><g transform="translate(200 100)"><circle r="40" fill="#fff" stroke="#2A2D45" stroke-width="6"/>${['12', '7', '13', '7'].map((t, i) => `<text x="${[0, 24, 0, -24][i]}" y="${[-20, 6, 32, 6][i]}" text-anchor="middle" font-size="15" font-weight="900">${t}</text>`).join('')}</g><text x="200" y="166" text-anchor="middle" font-size="16" font-weight="900">亂掉的時鐘</text>`)}${A('pop', 0.8, `<rect x="270" y="40" width="110" height="140" rx="18" fill="#fff"/><path d="M290 90 q10 -16 18 0 t14 4 M330 86 l10 14 l6 -16 M290 116 h20 M318 116 q10 6 40 -4" stroke="#15172A" stroke-width="4" fill="none" stroke-linecap="round"/><text x="325" y="166" text-anchor="middle" font-size="16" font-weight="900">看不懂的字</text>`)}${ring(75, 96, 46, 1.2)}${ring(200, 100, 46, 1.6)}${ring(325, 102, 46, 2.0)}${A('pop', 2.4, label(200, 230, '有破綻，要小心！', '#2F9E55', '#fff'))}` },
  { mood: 'huh', text: '可是新的 AI 越來越厲害，很多圖一個破綻都沒有，連大人也看不出來。所以，找不到破綻，不代表一定是真的。',
    svg: `<rect width="400" height="360" fill="#F3F3F1"/>${A('fly', 0, photo(60, 20, 280, 220, '#DCF0FF', `<rect y="140" width="264" height="64" fill="#9ED98A"/>${catFull(130, 180, 0.66)}`, -2, '真的還是 AI？'))}${A('pop', 0.8, pic('放大鏡', 300, 210, 90))}${A('pop', 1.4, label(200, 284, '找不到破綻 ≠ 一定是真的', '#15172A', '#fff', 19))}` },
  { mood: 'happy', text: '所以比找破綻更重要的是查來源：是誰發的？別的地方也有報導嗎？不確定就先問大人，不要馬上轉傳。',
    svg: `<rect width="400" height="360" fill="#DFF3E6"/>${A('pop', 0, pic('手機', 105, 140, 150))}${A('pop', 0.5, '<text x="105" y="132" text-anchor="middle" font-size="42" font-weight="900" fill="#E8443A">!?</text>')}${A('pop', 0.9, label(290, 50, '① 誰發的？', '#1D3FE0', '#fff'))}${A('pop', 1.3, label(290, 110, '② 別處也有嗎？', '#1D3FE0', '#fff'))}${A('pop', 1.7, label(290, 170, '③ 問大人', '#1D3FE0', '#fff'))}${A('pop', 2.2, label(200, 270, '不確定，先不要轉傳', '#2F9E55', '#fff'))}` }
];
const MORE = '<b>想知道更多</b><br>用 AI 冒充真人的影片或聲音，叫作「<b>深偽</b>」，可能被壞人拿來詐騙。<br>如果接到電話，聽起來像熟悉的家人或朋友，卻急著要錢或要密碼，<b>先掛掉，再打給家人確認</b>。';
const BRIDGE = [
  { mood: 'happy', text: '拿起放大鏡！第一張圖藏了 6 個破綻，點你覺得奇怪的地方。第二張比較難喔！',
    svg: () => `<rect width="400" height="360" fill="#FFF1BF"/>${A('pop', 0, `<g transform="translate(40 30) scale(0.8)"><rect width="400" height="300" rx="16" fill="#fff"/><svg width="400" height="300" viewBox="0 0 400 300">${SCENE1}</svg></g>`)}${A('pop', 0.6, pic('放大鏡', 330, 240, 110))}${A('pop', 1.0, label(150, 286, '找出 6 個破綻', '#1D3FE0', '#fff'))}` }
];

document.head.insertAdjacentHTML('beforeend', `<style>
.scene{position:relative;background:#fff;border-radius:20px;overflow:hidden;touch-action:manipulation}
.scene svg{display:block;width:100%;height:auto}
.found{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px}
.found div{background:#fff;border-radius:12px;padding:4px 8px;font-size:13px;line-height:1.3;font-weight:900;display:flex;gap:6px;align-items:center}
.found div.no{color:var(--muted);background:#ECECE8}
</style>`);

const game = (() => {
  let st;
  function render(G) {
    const m = G.main, F = st.pic === 0 ? FLAWS1 : FLAWS2, S = st.pic === 0 ? SCENE1 : SCENE2, got = st.got[st.pic];
    const marks = F.map((f, i) => (got.has(i) ? `<circle cx="${f.x}" cy="${f.y}" r="${f.r}" fill="none" stroke="#2F9E55" stroke-width="5"/><g transform="translate(${f.x + f.r * 0.7} ${f.y - f.r * 0.7})"><circle r="10" fill="#2F9E55"/><path d="M-5 0 l3 4 l7 -7" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></g>` : '')).join('');
    const tap = st.tap ? `<g transform="translate(${st.tap[0]} ${st.tap[1]})"><circle r="26" fill="#BFE8FF" opacity=".35"/><circle r="26" fill="none" stroke="${st.tap[2] ? '#2F9E55' : '#FFD23F'}" stroke-width="6"/><path d="M18 18 L34 34" stroke="#A0582A" stroke-width="8" stroke-linecap="round"/></g>` : '';
    const done = got.size === F.length || st.gave[st.pic];
    const hintI = !done && st.miss >= 2 ? F.findIndex((f, i) => !got.has(i)) : -1;
    const hintRing = hintI >= 0 ? `<circle cx="${F[hintI].x}" cy="${F[hintI].y}" r="${F[hintI].r + 26}" fill="none" stroke="#FFD23F" stroke-width="5" stroke-dasharray="10 8"/>` : '';
    m.innerHTML = partBar(st.pic, ['第一張：公園', '第二張：廚房'])
      + `<div class="gamehead" style="padding:6px 14px">${picon('放大鏡', 30)}<span>找到破綻</span><div class="meter"><i style="width:${got.size / F.length * 100}%"></i></div><span>${got.size} / ${F.length}</span></div>
      <div class="scene"><svg viewBox="0 0 400 300" id="sc" role="img" aria-label="一張可能是 AI 做的圖，點奇怪的地方">${S}${marks}${hintRing}${tap}</svg></div>
      <div class="found">${F.map((f, i) => `<div class="${got.has(i) ? '' : 'no'}">${got.has(i) ? '✓ ' + f.t : '？'}</div>`).join('')}</div>
      ${!done && st.miss >= 3 ? '<button class="btn ghost" id="giveup" style="min-height:46px">我找不到了</button>' : ''}`;
    m.querySelector('#sc').onclick = (e) => {
      if (done) return;
      const r = e.currentTarget.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 400, y = (e.clientY - r.top) / r.height * 300;
      const hit = F.findIndex((f, i) => !got.has(i) && Math.hypot(f.x - x, f.y - y) <= f.r + 8);
      st.tap = [x, y, hit >= 0];
      if (hit >= 0) { got.add(hit); st.real++; G.say(`找到了！${F[hit].t}。${F[hit].why}`, got.size === F.length ? 'yay' : 'happy'); }
      else { st.miss++; if (st.miss === 2) { G.say('黃色虛線圈起來的地方，還有一個破綻喔！', 'think'); render(G); return; } G.say(F.some((f, i) => got.has(i) && Math.hypot(f.x - x, f.y - y) <= f.r + 8) ? '這個已經找到囉，找找別的地方！' : '這裡看起來沒問題，再仔細看看別的地方。', 'think'); }
      render(G);
    };
    const gu = m.querySelector('#giveup'); if (gu) gu.onclick = () => { st.gave[st.pic] = true; F.forEach((f, i) => got.add(i)); G.say(st.pic === 0 ? '沒關係！剩下的破綻我幫你圈出來了，看看每一個寫了什麼。找不到破綻，不代表圖是真的。' : '沒關係！這張圖做得很像真的，很難找到破綻。記住：找不到破綻，不代表一定是真的。', 'think'); render(G); };
    if (st.pic === 0) G.setNext(done ? '第二張：比較難喔' : `還有 ${F.length - got.size} 個破綻`, done, () => { st.pic = 1; st.tap = null; st.miss = 0; G.say('第二張比較難！破綻很小。真的找不到，也可以說「我找不到了」。', 'think'); render(G); });
    else G.setNext(done ? '去做小測驗' : '找找看，或按「我找不到了」', done, G.done);
  }
  return {
    start(G) { st = { pic: 0, got: [new Set(), new Set()], tap: null, miss: 0, gave: [false, false], real: 0 }; G.say('點一點圖上奇怪的地方，放大鏡會幫你檢查！', 'think'); render(G); },
    stat() { return ['找到的破綻', `${st ? st.real : 0} / 8`]; }
  };
})();

const QUIZ = [
  { q: '一張圖仔細看了，找不到任何破綻，代表什麼？', opts: ['一定是真的照片，因為沒有破綻', '不一定，可能是做得很好的 AI 圖', '一定是 AI 做的，因為太完美了'], a: 1,
    hint: '第二張廚房的圖，破綻是不是很難找？新的 AI 越來越厲害喔。', why: '對！新的 AI 常常一個破綻都沒有，所以找不到破綻，不代表一定是真的。' },
  { q: '看到一張很驚人的圖，最好先做什麼？', opts: ['只要數手指有沒有六根就夠了', '看是誰發的、別的地方有沒有報導，不確定就問大人', '馬上轉傳給大家，讓大家都知道'], a: 1,
    hint: '破綻不一定找得到，還有什麼方法可以查？', why: '沒錯！查來源比找破綻更可靠，不確定就先問大人，不要轉傳。' }
];

LEVELS[12] = {
  no: 12, title: '真的還是 AI 做的', part: '放大鏡',
  tasks: { story: '任務：判斷一張圖能不能相信', bridge: '拿起放大鏡', game: '在圖上找出 AI 的破綻', quiz: '選一個答案，答錯可以再試' },
  story: STORY, more: MORE,
  bridge: BRIDGE, bridgeGo: '開始搜查',
  game, quiz: QUIZ,
  doneText: '阿芽拿到了「放大鏡」！記得：AI 可以做出很像真的圖片、聲音和影片。有破綻要小心，找不到破綻也不代表是真的；最可靠的是查來源，不確定就問大人。'
};
})();
