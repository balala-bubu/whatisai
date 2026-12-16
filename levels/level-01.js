/* ===================== 第 1 關：AI 是找規律的高手 ===================== */
(() => {

/* 正面坐著的貓：原點在腳底中間，高約 215 */
const catArt = (x, y, s, f = {}) => {
  const fur = f.fur || '#F29A3A', dk = f.dk || '#C96A1B', lt = f.lt || '#FFE6C7', eye = f.eye || '#B7D35A';
  return `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M34 -16 C92 -14 100 -78 74 -112 C68 -120 56 -114 62 -105 C80 -80 72 -42 30 -36 Z" fill="${fur}"/>
  <path d="M64 -103 c3 -9 12 -12 17 -6" stroke="${dk}" stroke-width="9" fill="none" stroke-linecap="round"/>
  <path d="M70 -72 c8 -2 14 2 16 8" stroke="${dk}" stroke-width="8" fill="none" stroke-linecap="round"/>
  <path d="M-52 0 C-64 -62 -46 -112 0 -114 C46 -112 64 -62 52 0 Z" fill="${fur}"/>
  <path d="M-24 0 C-30 -40 -20 -80 0 -82 C20 -80 30 -40 24 0Z" fill="${lt}"/>
  <path d="M-50 -60 h12 M-52 -44 h12 M50 -60 h-12 M52 -44 h-12" stroke="${dk}" stroke-width="6" stroke-linecap="round"/>
  <rect x="-35" y="-50" width="22" height="50" rx="11" fill="${fur}"/><rect x="13" y="-50" width="22" height="50" rx="11" fill="${fur}"/>
  <ellipse cx="-24" cy="-5" rx="15" ry="8" fill="${lt}"/><ellipse cx="24" cy="-5" rx="15" ry="8" fill="${lt}"/>
  <path d="M-60 -158 L-54 -216 L-16 -190 Z" fill="${fur}"/><path d="M60 -158 L54 -216 L16 -190 Z" fill="${fur}"/>
  <path d="M-50 -166 L-48 -204 L-26 -190 Z" fill="#F7A8CB"/><path d="M50 -166 L48 -204 L26 -190 Z" fill="#F7A8CB"/>
  <ellipse cx="0" cy="-146" rx="64" ry="54" fill="${fur}"/>
  <path d="M-14 -194 l4 16 M0 -197 v19 M14 -194 l-4 16" stroke="${dk}" stroke-width="6" stroke-linecap="round"/>
  <path d="M-64 -150 h13 M-62 -138 h11 M64 -150 h-13 M62 -138 h-11" stroke="${dk}" stroke-width="5" stroke-linecap="round"/>
  <ellipse cx="0" cy="-118" rx="32" ry="21" fill="${lt}"/>
  <path d="M-40 -150 q12 -16 25 0 q-13 16 -25 0z" fill="${eye}" stroke="#15172A" stroke-width="2.5"/><ellipse cx="-27.5" cy="-150" rx="3.2" ry="10" fill="#15172A"/><circle cx="-23" cy="-155" r="2.6" fill="#fff"/>
  <path d="M40 -150 q-12 -16 -25 0 q13 16 25 0z" fill="${eye}" stroke="#15172A" stroke-width="2.5"/><ellipse cx="27.5" cy="-150" rx="3.2" ry="10" fill="#15172A"/><circle cx="32" cy="-155" r="2.6" fill="#fff"/>
  <path d="M-8 -130 h16 l-8 9z" fill="#E86A8A"/>
  <path d="M0 -121 v5 M0 -116 q-7 8 -14 2 M0 -116 q7 8 14 2" stroke="#15172A" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M-30 -124 L-92 -136 M-30 -118 L-94 -116 M-30 -112 L-88 -96 M30 -124 L92 -136 M30 -118 L94 -116 M30 -112 L88 -96" stroke="#15172A" stroke-width="2.4" stroke-linecap="round"/>
</g>`;
};
/* 側面的狐狸，面向左：原點在腳底中間 */
const foxArt = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M58 -56 C112 -46 156 -76 146 -136 C140 -168 104 -170 102 -138 C100 -104 92 -86 56 -86Z" fill="#E9742B"/>
  <path d="M146 -136 C142 -170 104 -172 102 -140 C116 -150 134 -150 146 -136Z" fill="#FFFFFF"/>
  <rect x="34" y="-56" width="15" height="56" rx="7" fill="#3A2A24"/><rect x="-46" y="-56" width="15" height="56" rx="7" fill="#3A2A24"/>
  <path d="M-62 -128 L-50 -184 L-40 -134Z" fill="#B8501C"/>
  <ellipse cx="10" cy="-74" rx="74" ry="38" fill="#E9742B"/>
  <rect x="54" y="-56" width="15" height="56" rx="7" fill="#3A2A24"/><rect x="-26" y="-56" width="15" height="56" rx="7" fill="#3A2A24"/>
  <path d="M-92 -112 C-84 -82 -64 -62 -30 -50 L-18 -98 C-40 -112 -56 -132 -60 -140Z" fill="#E9742B"/>
  <path d="M-70 -84 C-66 -66 -54 -56 -40 -52 C-44 -72 -50 -84 -58 -96Z" fill="#FFFFFF"/>
  <path d="M-48 -140 C-58 -154 -92 -150 -106 -130 L-142 -112 C-145 -105 -140 -100 -133 -100 L-96 -98 C-78 -94 -56 -98 -46 -114 Z" fill="#E9742B"/>
  <path d="M-142 -112 L-133 -100 L-96 -98 C-80 -96 -64 -100 -58 -110 C-82 -110 -112 -112 -142 -112Z" fill="#FFFFFF"/>
  <path d="M-80 -136 L-72 -192 L-52 -142Z" fill="#E9742B"/><path d="M-76 -142 L-71 -180 L-60 -146Z" fill="#3A2A24"/>
  <circle cx="-142" cy="-110" r="6" fill="#15172A"/>
  <path d="M-100 -126 q7 -7 15 -1 q-7 5 -15 1z" fill="#15172A"/>
</g>`;
const CATS = [
  { fur: '#F29A3A', dk: '#C96A1B', lt: '#FFE6C7' },
  { fur: '#8E92A3', dk: '#5A5E70', lt: '#E4E5EA' },
  { fur: '#2E2F3A', dk: '#15172A', lt: '#5A5E70', eye: '#FFD23F' },
  { fur: '#F6EEE2', dk: '#D7C6AE', lt: '#FFFFFF', eye: '#7FC8F5' },
  { fur: '#B07A52', dk: '#7A5034', lt: '#F0D9C2' },
  { fur: '#F29A3A', dk: '#C96A1B', lt: '#FFFFFF', eye: '#7FC8F5' }
];
const PBG = ['#DCE3FF', '#FFF1BF', '#FCDDEB', '#DFF3E6', '#DCE3FF', '#FFF1BF'];

const STORY = [
  { mood: 'happy', text: '嗨！我是阿芽，一顆扮演 AI 的小晶片，還什麼都不會。今天的任務：請你教我認識「貓」，讓我看到照片，就猜得出是不是貓！',
    svg: `<rect width="400" height="360" fill="#FFF1BF"/>${A('pop', 0, A('bob', 0, chipSvg(96, 150, 0.95)))}${A('pop', 0.3, '<path d="M150 150 h40" stroke="#15172A" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 10"/>')}${A('fly', 0.4, photo(196, 34, 180, 220, '#DCE3FF', catArt(82, 188, 0.82), 3, '這是什麼？'))}${A('wig', 1.0, '<g transform="translate(352 44)"><circle r="26" fill="#FF6B2C" stroke="#15172A" stroke-width="3"/><text y="11" text-anchor="middle" font-size="32" font-weight="900" fill="#fff">?</text></g>')}${A('pop', 1.4, label(200, 286, '任務：教阿芽認識貓', '#1D3FE0', '#fff'))}` },
  { mood: 'learn', count: 1000, text: '老師給我看好多貓的照片，一共有一千張！',
    svg: `<rect width="400" height="360" fill="#DCE3FF"/>${Array.from({ length: 16 }, (_, i) => A('stream', i * 0.08, photo(150, 60 + (i * 47) % 150, 96, 104, PBG[i % 6], catArt(40, 86, 0.36, CATS[i % 6])))).join('')}${CATS.map((c, i) => { const col = i % 3, row = Math.floor(i / 3), x = 20 + col * 124, y = 18 + row * 128; return A('pop', 1.25 + i * 0.12, photo(x, y, 112, 116, PBG[i], catArt(48, 99, 0.43, c), (i % 3 - 1) * 3)); }).join('')}${label(200, 286, '一共 1000 張', '#1D3FE0', '#fff').replace('1000', '<tspan id="cnt">0</tspan>')}` },
  { mood: 'think', text: '我發現：貓都有尖尖的耳朵、鬍鬚和長尾巴。這就是貓的「規律」。',
    svg: `<rect width="400" height="360" fill="#FCDDEB"/>${catArt(196, 338, 1.28)}${ring(128, 84, 32, 0.4)}${A('pop', 1.0, label(70, 12, '尖耳朵'))}${ring(110, 180, 36, 1.4)}${A('pop', 2.0, label(56, 226, '鬍鬚'))}${ring(298, 226, 38, 2.4)}${A('pop', 3.0, label(328, 280, '長尾巴'))}` },
  { mood: 'yay', text: '來了一張新照片。我用規律猜：「是貓！」我猜對了！',
    svg: `<rect width="400" height="360" fill="#F3F3F1"/>${A('fly', 0, photo(56, 14, 288, 268, '#DCE3FF', catArt(136, 218, 0.92, CATS[1]), -2, '新照片'))}${A('pop', 0.9, label(200, 296, '我猜：是貓！ 猜對了', '#2F9E55', '#fff'))}` },
  { mood: 'huh', text: '又來一張。牠也有尖耳朵和長尾巴，我猜是貓……其實是狐狸！我猜錯了。',
    svg: `<rect width="400" height="360" fill="#F3F3F1"/>${A('fly', 0, photo(24, 14, 352, 268, '#DFF3E6', `<rect y="170" width="336" height="60" fill="#B9E3C6"/>` + foxArt(158, 210, 0.86), 2, '新照片'))}${ring(124, 80, 28, 0.8)}${ring(304, 120, 34, 1.4)}${A('pop', 2.1, label(200, 296, '是貓？錯了，是狐狸！', '#15172A', '#fff'))}` },
  { mood: 'happy', text: 'AI 就像我：看很多例子，找出規律，再用規律來猜。常常猜對，也會猜錯。',
    svg: `<rect width="400" height="360" fill="#DCE3FF"/><g font-size="20" font-weight="900" text-anchor="middle" fill="#15172A">
      ${A('pop', 0.1, `<rect x="14" y="40" width="110" height="150" rx="22" fill="#fff"/>${photo(30, 56, 60, 64, '#FFF1BF', catArt(22, 54, 0.2, CATS[0]), -6)}${photo(52, 70, 60, 64, '#FCDDEB', catArt(22, 54, 0.2, CATS[2]), 5)}<text x="69" y="172">看例子</text>`)}
      ${A('pop', 0.6, '<path d="M126 112h16" stroke="#15172A" stroke-width="5" stroke-linecap="round"/>')}
      ${A('pop', 0.8, '<rect x="145" y="40" width="110" height="150" rx="22" fill="#fff"/><circle cx="192" cy="96" r="26" fill="#fff" stroke="#1D3FE0" stroke-width="8"/><path d="M211 115l20 20" stroke="#1D3FE0" stroke-width="10" stroke-linecap="round"/><text x="200" y="172">找規律</text>')}
      ${A('pop', 1.3, '<path d="M257 112h16" stroke="#15172A" stroke-width="5" stroke-linecap="round"/>')}
      ${A('pop', 1.5, '<rect x="276" y="40" width="110" height="150" rx="22" fill="#fff"/><text x="331" y="128" font-size="66" fill="#FF6B2C">?</text><text x="331" y="172">猜猜看</text>')}</g>
      ${A('pop', 2.1, label(200, 220, '常常猜對', '#2F9E55', '#fff'))}${A('pop', 2.5, label(200, 284, '也會猜錯', '#15172A', '#fff'))}` }
];
const MORE = '<b>想知道更多</b><br>AI 不是最近才有的，大約 70 年前就有人在研究了。那時候的電腦大得像一整個房間。現在 AI 變得這麼厲害，是因為三件事：<b>資料更多</b>、<b>電腦更快</b>、<b>學習的方法更好</b>。';
const TM = [
  { year: '約 70 年前', cap: '很久很久以前，電腦大得塞滿整個房間。', art: `<g transform="translate(300 150)"><rect x="-200" y="0" width="90" height="190" rx="8" fill="#DCE3FF" stroke="#15172A" stroke-width="4"/><rect x="-90" y="0" width="90" height="190" rx="8" fill="#DCE3FF" stroke="#15172A" stroke-width="4"/><rect x="20" y="0" width="90" height="190" rx="8" fill="#DCE3FF" stroke="#15172A" stroke-width="4"/><rect x="130" y="0" width="90" height="190" rx="8" fill="#DCE3FF" stroke="#15172A" stroke-width="4"/>${[-155,-45,65,175].map((x) => `<circle cx="${x}" cy="50" r="24" fill="#fff" stroke="#15172A" stroke-width="4"/><circle cx="${x}" cy="110" r="24" fill="#fff" stroke="#15172A" stroke-width="4"/><rect x="${x-25}" y="150" width="50" height="12" fill="#FFD23F"/>`).join('')}</g>` },
  { year: '約 40 年前', cap: '後來電腦變小了，可以放在書桌上。', art: `<g transform="translate(300 170)"><rect x="-110" y="0" width="220" height="150" rx="14" fill="#F3F3F1" stroke="#15172A" stroke-width="4"/><rect x="-90" y="18" width="180" height="104" rx="6" fill="#15172A"/><text x="-70" y="60" fill="#7EE2A8" font-size="26" font-family="monospace">C:\\&gt;_</text><rect x="-150" y="160" width="300" height="26" rx="6" fill="#F3F3F1" stroke="#15172A" stroke-width="4"/></g>` },
  { year: '約 20 年前', cap: '網路上的照片和文字越來越多，AI 有好多例子可以學。', art: `<g transform="translate(300 140)">${Array.from({ length: 12 }, (_, i) => `<rect x="${-210 + (i % 6) * 72}" y="${Math.floor(i / 6) * 90 + (i % 2) * 16}" width="60" height="70" rx="10" fill="${['#FFD23F', '#F7A8CB', '#7EE2A8', '#fff'][i % 4]}" stroke="#15172A" stroke-width="3"/>`).join('')}</g>` },
  { year: '現在', cap: '現在，AI 就在手機、電視和家裡的很多地方。', art: `<g transform="translate(300 140)"><rect x="-210" y="20" width="96" height="176" rx="18" fill="#15172A"/><rect x="-200" y="36" width="76" height="140" rx="8" fill="#7EE2A8"/><rect x="-60" y="40" width="200" height="130" rx="12" fill="#15172A"/><rect x="-50" y="50" width="180" height="110" rx="6" fill="#5B74F0"/><path d="M20 85l40 20-40 20z" fill="#fff"/><rect x="170" y="70" width="56" height="126" rx="28" fill="#FFD23F" stroke="#15172A" stroke-width="4"/><ellipse cx="198" cy="76" rx="20" ry="6" fill="#7EE2A8"/></g>` }
];

/* 房子裡的 12 樣東西 */
const ICON = {
  speaker: '<rect x="20" y="10" width="24" height="46" rx="12" fill="#1D3FE0"/><ellipse cx="32" cy="14" rx="9" ry="3.5" fill="#7EE2A8"/><g fill="#fff" opacity=".6"><circle cx="28" cy="32" r="2"/><circle cx="36" cy="32" r="2"/><circle cx="28" cy="40" r="2"/><circle cx="36" cy="40" r="2"/></g>',
  tv: '<rect x="6" y="12" width="52" height="34" rx="5" fill="#15172A"/><rect x="10" y="16" width="44" height="26" rx="3" fill="#5B74F0"/><path d="M27 23l11 6-11 6z" fill="#fff"/><rect x="24" y="48" width="16" height="6" rx="2" fill="#5A5E70"/>',
  lamp: '<rect x="16" y="8" width="32" height="48" rx="7" fill="#fff" stroke="#15172A" stroke-width="3"/><rect x="26" y="18" width="12" height="28" rx="4" fill="#FFD23F" stroke="#15172A" stroke-width="3"/>',
  clock: '<circle cx="32" cy="32" r="24" fill="#fff" stroke="#15172A" stroke-width="3"/><path d="M32 32V18M32 32l10 6" stroke="#15172A" stroke-width="3.5" stroke-linecap="round"/><circle cx="32" cy="32" r="3" fill="#FF6B2C"/>',
  vacuum: '<ellipse cx="32" cy="38" rx="26" ry="14" fill="#5A5E70"/><ellipse cx="32" cy="34" rx="26" ry="14" fill="#E2E2DE" stroke="#15172A" stroke-width="3"/><circle cx="32" cy="32" r="6" fill="#1D3FE0"/><path d="M14 26a22 10 0 0 1 36 0" fill="none" stroke="#2F9E55" stroke-width="3"/>',
  micro: '<rect x="6" y="14" width="52" height="36" rx="5" fill="#fff" stroke="#15172A" stroke-width="3"/><rect x="11" y="19" width="32" height="26" rx="3" fill="#15172A"/><g fill="#15172A"><circle cx="51" cy="24" r="2.5"/><circle cx="51" cy="32" r="2.5"/><rect x="47" y="38" width="8" height="5" rx="1"/></g>',
  fridge: '<rect x="16" y="4" width="32" height="56" rx="6" fill="#DCE3FF" stroke="#15172A" stroke-width="3"/><path d="M16 24h32" stroke="#15172A" stroke-width="3"/><path d="M42 12v6M42 30v10" stroke="#15172A" stroke-width="3" stroke-linecap="round"/>',
  calc: '<rect x="14" y="6" width="36" height="52" rx="6" fill="#FF6B2C" stroke="#15172A" stroke-width="3"/><rect x="19" y="11" width="26" height="12" rx="2" fill="#fff"/><g fill="#fff">' + [0, 1, 2].map((r) => [0, 1, 2].map((c) => `<rect x="${19 + c * 9}" y="${28 + r * 9}" width="7" height="7" rx="1.5"/>`).join('')).join('') + '</g>',
  phone: '<rect x="18" y="4" width="28" height="56" rx="6" fill="#15172A"/><rect x="21" y="10" width="22" height="42" rx="3" fill="#7EE2A8"/><circle cx="32" cy="27" r="7" fill="none" stroke="#15172A" stroke-width="2.5"/><path d="M24 44a8 6 0 0 1 16 0" fill="none" stroke="#15172A" stroke-width="2.5"/><path d="M23 14h4M37 14h4M23 14v4M41 14v4" stroke="#1D3FE0" stroke-width="2.5"/>',
  translate: '<rect x="6" y="10" width="52" height="40" rx="6" fill="#15172A"/><rect x="10" y="14" width="44" height="32" rx="3" fill="#fff"/><text x="21" y="37" font-size="16" font-weight="900" text-anchor="middle" fill="#1D3FE0">文</text><text x="43" y="37" font-size="16" font-weight="900" text-anchor="middle" fill="#FF6B2C">A</text><path d="M28 30h7M32 27l3 3-3 3" stroke="#15172A" stroke-width="2" fill="none"/>',
  alarm: '<circle cx="32" cy="36" r="20" fill="#F7A8CB" stroke="#15172A" stroke-width="3"/><circle cx="32" cy="36" r="14" fill="#fff"/><path d="M32 36v-8M32 36l6 3" stroke="#15172A" stroke-width="3" stroke-linecap="round"/><circle cx="16" cy="14" r="7" fill="#FFD23F" stroke="#15172A" stroke-width="3"/><circle cx="48" cy="14" r="7" fill="#FFD23F" stroke="#15172A" stroke-width="3"/>',
  fan: '<circle cx="32" cy="26" r="20" fill="#fff" stroke="#15172A" stroke-width="3"/><g fill="#1D3FE0"><ellipse cx="32" cy="16" rx="5" ry="9"/><ellipse cx="41" cy="31" rx="5" ry="9" transform="rotate(120 41 31)"/><ellipse cx="23" cy="31" rx="5" ry="9" transform="rotate(-120 23 31)"/></g><circle cx="32" cy="26" r="3" fill="#15172A"/><path d="M32 46v10M22 58h20" stroke="#15172A" stroke-width="4" stroke-linecap="round"/>'
};
const ROOMS = [
  { id: 'r1', name: '客廳', items: [
    { k: 'speaker', n: '智慧音箱', ai: true, say: '智慧音箱在猜：你剛剛說的話是哪些字？你想要它做什麼？它聽過很多人說話的例子，才學會猜。' },
    { k: 'tv', n: '會推薦影片的電視', ai: true, say: '電視在猜：你接下來可能想看什麼？它從很多人看影片的紀錄裡找規律。' },
    { k: 'lamp', n: '檯燈開關', ai: false, say: '檯燈開關不是 AI。按一下就亮、再按就關，它只照固定的規則做，不用猜。' },
    { k: 'clock', n: '時鐘', ai: false, say: '時鐘不是 AI。它每一秒固定往前走，不需要從例子學習。' }] },
  { id: 'r2', name: '廚房', items: [
    { k: 'vacuum', n: '掃地機器人', ai: true, say: '掃地機器人在猜：前面是牆壁、桌腳，還是可以走過去的地板？' },
    { k: 'micro', n: '微波爐', ai: false, say: '微波爐不是 AI。你設定幾分鐘，它就轉幾分鐘，不會自己猜。' },
    { k: 'fridge', n: '普通冰箱', ai: false, say: '普通冰箱不是 AI。它照設定好的溫度保持冰冰的，不會從例子學。' },
    { k: 'calc', n: '計算機', ai: false, say: '計算機不是 AI。1 加 1 一定等於 2，它照固定的算法算出答案，不是用猜的。' }] },
  { id: 'r3', name: '臥室', items: [
    { k: 'phone', n: '刷臉解鎖的手機', ai: true, say: '手機在猜：拿著手機的這張臉，是不是主人？它是看過主人的臉才學會的。' },
    { k: 'translate', n: '翻譯 App', ai: true, say: '翻譯 App 在猜：這句話換成另一種語言，最可能怎麼說？' },
    { k: 'alarm', n: '鬧鐘', ai: false, say: '鬧鐘不是 AI。時間到就響，那是你自己設定好的。' },
    { k: 'fan', n: '普通電風扇', ai: false, say: '普通電風扇不是 AI。按幾段就吹多大的風，它不會自己學。' }] }
];
const AI_TOTAL = ROOMS.flatMap((r) => r.items).filter((i) => i.ai).length;

const QUIZ = [
  { q: 'AI 是怎麼學會認貓的？', opts: ['請專家把每一種貓的名字都告訴它，它就會認了', '看很多貓的照片，找出共同的地方', '只要看過一張貓的照片，就能永遠認得所有貓'], a: 1,
    hint: '想想故事裡，阿芽看了幾張貓的照片？它發現了什麼？', why: '對！AI 看了很多例子，找出尖耳朵、鬍鬚、長尾巴這些規律。' },
  { q: 'AI 每次都會猜對嗎？', opts: ['不會錯，只要它看過夠多例子就一定猜對', '不會，它常常猜對，但也會猜錯', '只有遇到沒看過的東西才會錯，看過的一定對'], a: 1,
    hint: '還記得那隻狐狸嗎？阿芽把牠猜成什麼了？', why: '沒錯！AI 是用規律猜的，常常對，但也會錯，像把狐狸猜成貓。' }
];

const BRIDGE = [
  { mood: 'think', text: '剛剛我在猜：這張照片是不是貓？其實，生活裡有很多東西也會像我一樣「猜」，猜你想要做什麼！',
    svg: () => `<rect width="400" height="360" fill="#FFF1BF"/>
      ${A('pop', 0, chipSvg(66, 72, 0.55))}${A('fly', 0.2, photo(110, 18, 92, 104, '#DCE3FF', catArt(38, 86, 0.36, CATS[0]), 4))}${A('pop', 0.6, say2(290, 70, '我在猜：是貓嗎？'))}
      ${A('pop', 1.2, '<path d="M30 150 h340" stroke="#15172A" stroke-width="3" stroke-dasharray="4 8" stroke-linecap="round"/>')}
      ${A('pop', 1.4, label(200, 156, '生活裡也有…', '#1D3FE0', '#fff', 19))}
      ${[['speaker', 72, '你說什麼？'], ['tv', 200, '想看什麼？'], ['vacuum', 328, '是牆壁嗎？']].map(([k, x, t], i) => A('pop', 2.0 + i * 0.6, `<circle cx="${x}" cy="300" r="48" fill="#fff"/>${dev(ICON[k], x, 300)}`) + A('pop', 2.3 + i * 0.6, say2(x, 230, t))).join('')}` },
  { mood: 'happy', text: '其實 AI 離我們的生活一點都不遠！家裡就有很多東西，會猜我們想要什麼。我家就藏著 5 個，一起去找找看吧！',
    svg: () => `<rect width="400" height="360" fill="#DCE3FF"/>
      ${A('pop', 0, '<path d="M40 128 L200 30 L360 128 Z" fill="#FF6B2C" stroke="#15172A" stroke-width="4" stroke-linejoin="round"/><rect x="62" y="126" width="276" height="190" rx="10" fill="#fff" stroke="#15172A" stroke-width="4"/>')}
      ${[['客廳', 84, '#DCE3FF'], ['廚房', 172, '#FFF1BF'], ['臥室', 260, '#FCDDEB']].map(([n, x, c], i) => `<rect x="${x}" y="148" width="76" height="96" rx="10" fill="${c}" stroke="#15172A" stroke-width="3"/><text x="${x + 38}" y="270" text-anchor="middle" font-size="17" font-weight="900" fill="#15172A">${n}</text>` + A('wig', 0.5 + i * 0.35, `<g transform="translate(${x + 38} 196)"><circle r="24" fill="#FF6B2C" stroke="#15172A" stroke-width="3"/><text y="10" text-anchor="middle" font-size="30" font-weight="900" fill="#fff">?</text></g>`)).join('')}
      ${A('pop', 1.6, label(200, 300, 'AI 就在我們家裡', '#1D3FE0', '#fff', 20))}` }
];

/* ---- 遊戲：AI 偵探屋（G 是引擎給的工具，見設計文件「遊戲介面」） ---- */
const game = (() => {
  let st;
  function render(G) {
    const n = st.found.size, r = ROOMS[st.room];
    G.main.innerHTML = `<div class="gamehead"><span>找到 AI</span><div class="meter" aria-hidden="true"><i style="width:${n / AI_TOTAL * 100}%"></i></div><span>${n} / ${AI_TOTAL}</span></div>
      <div class="tabs" role="tablist">${ROOMS.map((x, i) => `<button role="tab" aria-selected="${i === st.room}" data-r="${i}">${x.name}${x.items.every((it) => st.seen.has(it.k)) ? tickSvg : ''}</button>`).join('')}</div>
      <div class="room ${r.id}" role="tabpanel">${r.items.map((it) => {
        const seen = st.seen.has(it.k), cls = seen ? (it.ai ? 'ai' : 'no') : '';
        return `<button class="item ${cls}" data-k="${it.k}" aria-label="${it.n}${seen ? (it.ai ? '，是 AI' : '，不是 AI') : ''}">${seen ? `<em>${it.ai ? 'AI' : '不是 AI'}</em>` : ''}<svg viewBox="0 0 64 64" aria-hidden="true">${ICON[it.k]}</svg>${it.n}</button>`;
      }).join('')}</div>`;
    G.main.querySelectorAll('.tabs button').forEach((b) => b.onclick = () => { st.room = +b.dataset.r; render(G); });
    G.main.querySelectorAll('.item').forEach((b) => b.onclick = () => pick(G, b.dataset.k));
    const roomDone = r.items.every((it) => st.seen.has(it.k));
    if (n === AI_TOTAL) G.setNext('去做小測驗', true, G.done);
    else if (roomDone) G.setNext(`去${ROOMS[(st.room + 1) % 3].name}找找`, true, () => { st.room = (st.room + 1) % 3; render(G); });
    else G.setNext(`還有 ${AI_TOTAL - n} 個 AI 沒找到`, false);
  }
  function pick(G, k) {
    const it = ROOMS.flatMap((r) => r.items).find((x) => x.k === k);
    st.seen.add(k); if (it.ai) st.found.add(k);
    render(G);
    if (it.ai && st.found.size === AI_TOTAL) G.say('5 個 AI 都找到了！' + it.say, 'yay');
    else G.say(it.say, it.ai ? 'happy' : 'huh');
    const el = G.main.querySelector(`.item[data-k="${k}"]`); if (el) el.focus();
  }
  return {
    start(G) { st = { room: 0, found: new Set(), seen: new Set() }; G.say('點點看！會「猜」的就是 AI，三個房間都要找喔。', 'think'); render(G); },
    stat() { return ['找到的 AI', `${st ? st.found.size : 0} / ${AI_TOTAL}`]; }
  };
})();

LEVELS[1] = {
  no: 1,
  title: 'AI 是找規律的高手',
  part: '螢幕臉',
  homeSub: '阿芽現在只是一顆小晶片。玩完第 1 關，它就會進化，長出第一個零件。',
  tasks: { story: '任務：教阿芽認識貓', bridge: '生活裡也有會「猜」的東西', game: '點點看，找出家裡 5 個會「猜」的 AI', quiz: '選一個答案，答錯可以再試' },
  story: STORY,
  more: MORE, timeline: TM, moreBtn: '坐時光機看一看',
  bridge: BRIDGE, bridgeGo: '開始找',
  game,
  quiz: QUIZ,
  doneText: '你幫阿芽裝上了「螢幕臉」，它醒過來了！記得：AI 會從例子找出規律，再用規律猜。常常猜對，也會猜錯。'
};
})();
