/* ================= level-98.js：阿芽的故事（序章＋最終章，Three.js 動畫） =================
   不是關卡。自己掛上畫面，不必改 engine.html：
   - 第一次打開網站：自動播放「序章」（完全體阿芽被亂碼軍團打散，只剩晶片，請螢幕前的勇士幫忙）
   - 點左上角「AI 小偵探」打開的選單：「重新播放開場動畫」「測試：播放結尾動畫」（測試不用先完成 14 關）
   - 第 14 關完成畫面：出現「看最終決戰！」按鈕（跟結業證書按鈕一起出現）
   - 兩段動畫右上角都有「跳過」
   動畫元素：Three.js 場景、漫畫分鏡（scissor 多鏡頭）、集中線、衝擊格（反白）、狀聲詞、
   名牌／招式名卡、Web Audio 合成音效。阿芽模型照 engine.html 的 Aya 複製一份（第 14 階段完全體）。 */
const Saga = (() => {
  const T = window.THREE;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SEEN = 'sagaIntroSeen';

  /* ---------- 樣式與畫面 ---------- */
  document.head.insertAdjacentHTML('beforeend', `<style>
.saga{position:fixed;inset:0;z-index:50;background:#05060C;overflow:hidden;color:#fff;user-select:none;-webkit-user-select:none;touch-action:manipulation}
.sg-stage{position:absolute;inset:0}
.sg-sky{position:absolute;inset:0;transition:background 1s}
.saga canvas{position:absolute;inset:0;width:100%;height:100%;display:block;transition:filter .8s}
.sg-stage.gray canvas{filter:grayscale(1) brightness(.75)}
.sg-stage.inv canvas,.sg-stage.inv .sg-sky{filter:invert(1) grayscale(1) contrast(1.8);transition:none}
.sg-speed{position:absolute;inset:0;width:100%;height:100%;opacity:0;pointer-events:none;transition:opacity .15s}
.sg-speed.on{opacity:.9;animation:sgspd .1s steps(2) infinite}
@keyframes sgspd{50%{transform:rotate(2deg) scale(1.03)}}
.sg-frames{position:absolute;inset:0;pointer-events:none}
.sg-frames div{position:absolute;border:5px solid #15172A;border-radius:3px;animation:sgpanel .3s ease-out both}
@keyframes sgpanel{0%{transform:scale(1.08);opacity:0}100%{transform:none;opacity:1}}
.sg-fx{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.sg-boom{position:absolute;font-weight:900;font-size:clamp(40px,13vw,86px);line-height:1;color:var(--c,#FFD23F);-webkit-text-stroke:3px #15172A;paint-order:stroke fill;text-shadow:5px 5px 0 #15172A;transform:translate(-50%,-50%) rotate(var(--r));animation:sgboom 1s cubic-bezier(.2,1.6,.4,1) both;white-space:nowrap}
@keyframes sgboom{0%{transform:translate(-50%,-50%) rotate(var(--r)) scale(2.6);opacity:0}16%{transform:translate(-50%,-50%) rotate(var(--r)) scale(1);opacity:1}78%{opacity:1}100%{transform:translate(-50%,-50%) rotate(var(--r)) scale(1.12);opacity:0}}
.sg-bub{position:absolute;max-width:78%;width:max-content;background:#fff;color:#15172A;border:4px solid #15172A;border-radius:26px;padding:9px 16px;font-size:clamp(17px,4.8vw,24px);font-weight:900;line-height:1.4;transform:translate(-50%,-50%);animation:sgbub .35s cubic-bezier(.3,1.7,.5,1) both;text-align:center}
.sg-bub.evil{background:#2A1240;color:#FFE3F4;border-color:#FF3EA5;border-radius:8px;box-shadow:5px 5px 0 #FF3EA5}
.sg-bub.hero{box-shadow:5px 5px 0 #1D3FE0}
.sg-bub.small{font-size:clamp(15px,4.2vw,20px)}
@keyframes sgbub{0%{transform:translate(-50%,-50%) scale(0)}100%{transform:translate(-50%,-50%) scale(1)}}
.sg-card{position:absolute;left:0;top:16%;padding:10px 28px 12px 22px;background:var(--c,#1D3FE0);color:#fff;transform:skewX(-12deg);animation:sgcard .45s cubic-bezier(.2,1.2,.3,1) both;box-shadow:8px 8px 0 #15172A;border:4px solid #15172A;border-left:0;max-width:92%}
.sg-card b{display:block;font-size:clamp(26px,8vw,46px);font-weight:900;line-height:1.15;transform:skewX(12deg)}
.sg-card small{display:block;font-size:clamp(14px,4vw,19px);font-weight:700;opacity:.92;transform:skewX(12deg)}
@keyframes sgcard{0%{transform:translateX(-110%) skewX(-12deg)}100%{transform:skewX(-12deg)}}
.sg-card.skill{left:auto;right:0;top:auto;bottom:27%;border-left:4px solid #15172A;border-right:0;background:linear-gradient(90deg,#FF6B2C,#FFD23F);color:#15172A;animation-name:sgcard2;padding:10px 22px 12px 28px}
.sg-card.skill b{font-size:clamp(22px,6.6vw,40px)}
@keyframes sgcard2{0%{transform:translateX(110%) skewX(-12deg)}100%{transform:skewX(-12deg)}}
.sg-flash{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}
.sg-flash.go{animation:sgflash .7s ease-out}
@keyframes sgflash{0%{opacity:.95}100%{opacity:0}}
.sg-bars i{position:absolute;left:0;right:0;height:0;background:#000;transition:height .6s;z-index:2;pointer-events:none}
.sg-bars i:first-child{top:0}.sg-bars i:last-child{bottom:0}
.saga.cine .sg-bars i{height:7vh}
.sg-cap{position:absolute;left:50%;bottom:calc(14px + env(safe-area-inset-bottom));transform:translateX(-50%);width:min(92vw,560px);text-align:center;font-size:clamp(18px,5vw,24px);font-weight:900;line-height:1.45;padding:10px 16px;background:rgba(10,12,28,.82);border-radius:18px;z-index:3;pointer-events:none;animation:sgcap .4s ease-out both}
.sg-cap:empty{display:none}
@keyframes sgcap{0%{opacity:0;transform:translate(-50%,8px)}100%{opacity:1;transform:translateX(-50%)}}
.sg-top{position:absolute;top:calc(10px + env(safe-area-inset-top));right:10px;display:flex;gap:8px;z-index:6}
.sg-top button{background:rgba(255,255,255,.92);color:#1D3FE0;border-radius:999px;padding:6px 14px;font-weight:900;font-size:15px;min-height:44px}
.sg-tap{position:absolute;inset:0;z-index:1}
.sg-hint{position:absolute;left:12px;top:calc(18px + env(safe-area-inset-top));font-size:13px;font-weight:700;opacity:.7;z-index:6;pointer-events:none}
.sg-ring{position:absolute;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;background:#2A2D45;border:3px solid #15172A;color:#8A8EA8;display:grid;place-items:center;font-weight:900;font-size:18px;transition:all .2s}
.sg-ring.on{background:#FFD23F;color:#15172A;box-shadow:0 0 22px #FFD23F;transform:scale(1.2)}
.sg-menu{position:absolute;inset:0;z-index:5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px;text-align:center}
.sg-menu.full{background:radial-gradient(circle at 50% 38%,#2C4BE8 0,#11206E 55%,#05060C 100%)}
.sg-menu.end{justify-content:flex-end;padding-bottom:calc(24px + env(safe-area-inset-bottom));background:linear-gradient(transparent 45%,rgba(5,6,12,.88))}
.sg-menu h1{font-size:clamp(30px,9vw,50px);line-height:1.2;text-shadow:4px 4px 0 #15172A}
.sg-menu p{margin:0;font-size:clamp(16px,4.6vw,20px);font-weight:700;max-width:460px;line-height:1.6}
.sg-menu .pill{background:#FFD23F;color:#15172A;align-self:center}
.sg-menu .btn{max-width:340px}
.sg-menu .btn.line{border-color:#fff;color:#fff}
.sg-menu small{font-size:13px;opacity:.75}
.sg-pulse{animation:sgpulse 1.3s ease-in-out infinite}
@keyframes sgpulse{50%{transform:scale(1.05);box-shadow:0 0 0 8px rgba(255,210,63,.45)}}
.sg-mrow{display:flex;flex-direction:column;gap:8px;padding-top:12px;border-top:2px dashed var(--lock)}
.sg-mrow b{font-size:15px;font-weight:900;color:var(--muted)}
</style>`);

  document.body.insertAdjacentHTML('beforeend', `<div class="saga hidden" id="saga" role="dialog" aria-modal="true" aria-label="阿芽的故事動畫">
  <div class="sg-stage" id="sg-stage"><div class="sg-sky" id="sg-sky"></div>
    <svg class="sg-speed" id="sg-speed" viewBox="-100 -100 200 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"></svg>
    <div class="sg-frames" id="sg-frames"></div><div class="sg-fx" id="sg-fx"></div><div class="sg-flash" id="sg-flash"></div></div>
  <div class="sg-tap" id="sg-tap"></div>
  <div class="sg-bars"><i></i><i></i></div>
  <div class="sg-hint" id="sg-hint">點畫面可以快轉</div>
  <div class="sg-cap" id="sg-cap" aria-live="polite"></div>
  <div class="sg-top"><button id="sg-snd" aria-pressed="true">音效 開</button><button id="sg-skip">跳過</button></div>
  <div class="sg-menu full" id="sg-menu"></div>
</div>`);
  const el = (id) => document.getElementById(id);
  const ui = { root: el('saga'), stage: el('sg-stage'), sky: el('sg-sky'), speed: el('sg-speed'), frames: el('sg-frames'), fx: el('sg-fx'), flash: el('sg-flash'), cap: el('sg-cap'), menu: el('sg-menu'), tap: el('sg-tap') };
  /* 集中線：從畫面外往中間的細三角形，中間留一個空圓 */
  {
    let s = ''; for (let i = 0; i < 72; i++) { const a = i / 72 * Math.PI * 2 + (i % 3) * 0.02, w = 0.006 + (i % 4) * 0.004, r0 = 48 + ((i * 37) % 28); s += `<path d="M${Math.cos(a - w) * 160} ${Math.sin(a - w) * 160}L${Math.cos(a) * r0} ${Math.sin(a) * r0}L${Math.cos(a + w) * 160} ${Math.sin(a + w) * 160}Z"/>`; }
    ui.speed.innerHTML = `<g fill="currentColor">${s}</g>`;
  }

  /* ---------- 音效（Web Audio 合成，不用下載檔案） ---------- */
  const SFX = (() => {
    let ctx = null, master = null, music = null, on = store.get('sagaSound', true);
    function init() {
      if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); master = ctx.createGain(); master.gain.value = on ? 0.55 : 0; master.connect(ctx.destination); } catch (e) { ctx = null; } }
      if (ctx && ctx.state === 'suspended') ctx.resume();
    }
    function tone(type, f0, f1, dur, vol = 0.25, delay = 0) {
      if (!ctx) return; const t = ctx.currentTime + delay, o = ctx.createOscillator(), g = ctx.createGain();
      o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.05);
    }
    let nbuf = null;
    function noise(dur, vol, f0, f1, ft = 'bandpass', delay = 0) {
      if (!ctx) return; const t = ctx.currentTime + delay;
      if (!nbuf) { nbuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = nbuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
      const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
      s.buffer = nbuf; s.loop = true; f.type = ft; f.Q.value = 1.2; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur);
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      s.connect(f); f.connect(g); g.connect(master); s.start(t); s.stop(t + dur + 0.05);
    }
    const P = {
      whoosh: () => noise(0.55, 0.35, 300, 3500),
      boom: () => { tone('sine', 150, 32, 0.9, 0.8); noise(0.6, 0.55, 1500, 80, 'lowpass'); },
      hit: () => { tone('square', 320, 60, 0.18, 0.22); noise(0.22, 0.45, 3200, 400); },
      zap: () => { tone('sawtooth', 1600, 180, 0.3, 0.14); tone('square', 900, 120, 0.3, 0.08); },
      alarm: () => { for (let i = 0; i < 4; i++) tone('square', i % 2 ? 620 : 880, i % 2 ? 620 : 880, 0.22, 0.12, i * 0.26); },
      glitch: () => { for (let i = 0; i < 7; i++) tone('square', 120 + Math.random() * 1600, 80 + Math.random() * 900, 0.05, 0.1, i * 0.045); },
      sparkle: () => [1318, 1568, 2093, 2637].forEach((f, i) => tone('triangle', f, f, 0.35, 0.12, i * 0.07)),
      power: () => { tone('sawtooth', 110, 880, 1.1, 0.12); noise(1.1, 0.12, 200, 5000); },
      beep: (k = 0) => tone('square', 660 * Math.pow(2, k / 12), 660 * Math.pow(2, k / 12), 0.1, 0.09),
      thump: () => tone('sine', 75, 40, 0.4, 0.7),
      laugh: () => { for (let i = 0; i < 5; i++) tone('sawtooth', 190 - i * 10, 150 - i * 10, 0.17, 0.16, i * 0.2); },
      land: () => { tone('sine', 110, 40, 0.5, 0.8); noise(0.4, 0.4, 900, 100, 'lowpass'); },
      win: () => [523, 659, 784, 1046, 784, 1046].forEach((f, i) => tone('triangle', f, f, i > 3 ? 0.7 : 0.25, 0.16, i * 0.14)),
      blip: () => tone('sine', 1200, 1700, 0.12, 0.1)
    };
    /* 背景音：低沉嗡嗡聲（緊張）或明亮和弦（英雄） */
    function startMusic(kind) {
      stopMusic(); if (!ctx) return;
      const g = ctx.createGain(), f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = kind === 'hero' ? 1400 : 500;
      g.gain.setValueAtTime(0.0001, ctx.currentTime); g.gain.exponentialRampToValueAtTime(kind === 'hero' ? 0.05 : 0.07, ctx.currentTime + 1.5);
      const fr = kind === 'hero' ? [261.6, 329.6, 392, 523.3] : [55, 82.4, 110, 116.5];
      const os = fr.map((x, i) => { const o = ctx.createOscillator(); o.type = kind === 'hero' ? 'triangle' : 'sawtooth'; o.frequency.value = x; o.detune.value = (i - 1.5) * 6; o.connect(f); o.start(); return o; });
      f.connect(g); g.connect(master); music = { g, os };
    }
    function stopMusic() { if (!music || !ctx) return; const m = music; music = null; m.g.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.3); setTimeout(() => m.os.forEach((o) => { try { o.stop(); } catch (e) {} }), 1500); }
    function toggle() { on = !on; store.set('sagaSound', on); if (master) master.gain.value = on ? 0.55 : 0; return on; }
    return { init, play: (n, a) => { try { P[n] && P[n](a); } catch (e) {} }, startMusic, stopMusic, toggle, get on() { return on; } };
  })();
  const sndBtn = el('sg-snd');
  const sndLabel = () => { sndBtn.textContent = SFX.on ? '音效 開' : '音效 關'; sndBtn.setAttribute('aria-pressed', SFX.on); };
  sndBtn.onclick = (e) => { e.stopPropagation(); SFX.init(); SFX.toggle(); sndLabel(); };
  sndLabel();

  /* ---------- 2D 疊加效果 ---------- */
  const fx = {
    clear() { ui.fx.innerHTML = ''; ui.cap.textContent = ''; ui.speed.classList.remove('on'); },
    boom(text, x = 50, y = 40, color = '#FFD23F', rot = -8) { const d = document.createElement('div'); d.className = 'sg-boom'; d.textContent = text; d.style.cssText = `left:${x}%;top:${y}%;--r:${rot}deg;--c:${color}`; ui.fx.appendChild(d); setTimeout(() => d.remove(), 1000); },
    bub(text, x, y, kind = '', id) { if (id) { const old = ui.fx.querySelector(`[data-b="${id}"]`); if (old) old.remove(); } const d = document.createElement('div'); d.className = 'sg-bub ' + kind; d.textContent = text; d.style.left = x + '%'; d.style.top = y + '%'; if (id) d.dataset.b = id; ui.fx.appendChild(d); return d; },
    card(title, sub, color, skill) { ui.fx.querySelectorAll(skill ? '.sg-card.skill' : '.sg-card:not(.skill)').forEach((n) => n.remove()); const d = document.createElement('div'); d.className = 'sg-card' + (skill ? ' skill' : ''); if (color) d.style.setProperty('--c', color); d.innerHTML = `<b>${title}</b>${sub ? `<small>${sub}</small>` : ''}`; ui.fx.appendChild(d); },
    cap(text) { ui.cap.textContent = ''; void ui.cap.offsetWidth; ui.cap.textContent = text; },
    speed(on, color = '#fff') { ui.speed.style.color = color; ui.speed.classList.toggle('on', on && !reduce); },
    flash() { if (reduce) return; ui.flash.classList.remove('go'); void ui.flash.offsetWidth; ui.flash.classList.add('go'); },
    /* 衝擊格：畫面瞬間反白（間隔至少 1 秒，避免連續閃爍） */
    lastInv: -9,
    impact(now) { if (reduce || now - fx.lastInv < 1) return; fx.lastInv = now; ui.stage.classList.add('inv'); setTimeout(() => ui.stage.classList.remove('inv'), 90); },
    gray(on) { ui.stage.classList.toggle('gray', on); },
    sky(k) { if (fx._sky === k) return; fx._sky = k; ui.sky.style.background = SKY[k] || k; }
  };
  const SKY = {
    night: 'linear-gradient(#060B2E,#13237A 60%,#2C4BE8)',
    day: 'linear-gradient(#4FA3F7,#9FD3FF 55%,#E6F4FF)',
    hero: 'radial-gradient(circle at 50% 42%,#FFF6C8 0,#FFD23F 30%,#FF6B2C 75%)',
    alarm: 'linear-gradient(#22052E,#7A0B5A 55%,#FF3E6C)',
    fog: 'linear-gradient(#1B1530,#3B2F55 60%,#5C4C7A)',
    dark: '#04050A',
    boss: 'radial-gradient(circle at 50% 35%,#5B1E73 0,#22082E 60%,#08020C)',
    paper: '#FFFDF5 radial-gradient(#15172A22 1px,transparent 1.6px) 0 0/9px 9px',
    sunrise: 'linear-gradient(#5BB8FF,#BFE3FF 45%,#FFE0A8 75%,#FFB36B)',
    gold: 'radial-gradient(circle at 50% 45%,#FFFFFF 0,#FFE680 25%,#FF9A3C 70%,#C2410C)'
  };

  if (!T) return { play(kind, done) { if (kind === 'intro') store.set(SEEN, true); done && done(); }, allDone: () => false, ok: false };

  /* ---------- 3D 場景（第一次播放才建立） ---------- */
  let W = null;
  const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
  const mat = (c, o = {}) => new T.MeshStandardMaterial(Object.assign({ color: c, flatShading: true, roughness: 0.85, metalness: 0 }, o));
  const basic = (c, o = {}) => new T.MeshBasicMaterial(Object.assign({ color: c }, o));
  const add = (p, geo, color, x = 0, y = 0, z = 0, o) => { const m = new T.Mesh(geo, color && color.isMaterial ? color : mat(color, o)); m.position.set(x, y, z); p.add(m); return m; };
  const C = { blue: 0x1D3FE0, blueLight: 0x5B74F0, ink: 0x15172A, chip: 0x2A2D45, gold: 0xE8B931, orange: 0xFF6B2C, pink: 0xF7A8CB, green: 0x2F9E55, leaf: 0x5CC46F, yellow: 0xFFD23F, white: 0xF3F3F1, clay: 0xC9592A, brown: 0xA0582A, evil: 0xFF3EA5 };
  const roundSlab = (Wd, H, D, R, bev) => {
    const sh = new T.Shape();
    sh.moveTo(-Wd/2+R, -H/2); sh.lineTo(Wd/2-R, -H/2); sh.quadraticCurveTo(Wd/2, -H/2, Wd/2, -H/2+R); sh.lineTo(Wd/2, H/2-R); sh.quadraticCurveTo(Wd/2, H/2, Wd/2-R, H/2);
    sh.lineTo(-Wd/2+R, H/2); sh.quadraticCurveTo(-Wd/2, H/2, -Wd/2, H/2-R); sh.lineTo(-Wd/2, -H/2+R); sh.quadraticCurveTo(-Wd/2, -H/2, -Wd/2+R, -H/2);
    const g = new T.ExtrudeGeometry(sh, { depth: D, curveSegments: 2, bevelEnabled: true, bevelThickness: bev, bevelSize: bev, bevelSegments: 1 }); g.center(); return g;
  };
  const textTex = (text, bg, fg, w = 320, h = 96, fs = 46) => {
    const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d');
    x.fillStyle = bg; x.beginPath(); if (x.roundRect) x.roundRect(4, 4, w - 8, h - 8, 22); else x.rect(4, 4, w - 8, h - 8); x.fill();
    x.lineWidth = 6; x.strokeStyle = '#15172A'; x.stroke();
    x.fillStyle = fg; x.font = `900 ${fs}px Huninn, "Noto Sans TC", sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, w / 2, h / 2 + 3);
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t;
  };
  const label = (text, bg = '#FF3EA5', fg = '#fff', sc = 1) => { const s = new T.Sprite(new T.SpriteMaterial({ map: textTex(text, bg, fg), fog: false, transparent: true })); s.scale.set(2.2 * sc, 0.66 * sc, 1); return s; };

  /* ===== 阿芽（完全體）：位置和 engine.html 的 stage 14 一樣 ===== */
  const GROUND = 0.35, LEG = 0.6, HW = 2.4, HH = 1.86, TOP = HH / 2 + 0.08, BW = 1.6, BH = 1.1, BD = 0.8, BHALF = BH / 2 + 0.1, BFRONT = BD / 2 + 0.1;
  function layout(hasBody, hasLegs) {
    if (!hasBody) return { headY: 1.8 };
    const bottom = hasLegs ? GROUND + LEG : GROUND + 0.18;
    return { bodyY: bottom + BHALF, top: bottom + BHALF * 2, headY: bottom + BHALF * 2 + 0.2 + TOP };
  }
  function buildAya() {
    const A = { pose: { L: 0, R: 0, Lx: 0, Rx: 0 }, hop: -1, yaw: 0, lean: 0, squash: 0 };
    const bot = A.bot = new T.Group();
    const head = A.head = new T.Group(); bot.add(head);
    // 晶片
    const chip = A.chip = new T.Group(); head.add(chip);
    chip.add(new T.Mesh(new T.BoxGeometry(1.5, 1.5, 0.3), mat(C.chip)));
    for (let s = 0; s < 4; s++) for (let i = 0; i < 4; i++) {
      const p = new T.Mesh(new T.BoxGeometry(0.12, 0.26, 0.1), mat(C.gold, { metalness: 0.3, roughness: 0.5 })), off = -0.48 + i * 0.32;
      if (s === 0) p.position.set(off, 0.86, 0); if (s === 1) p.position.set(off, -0.86, 0);
      if (s === 2) { p.position.set(-0.86, off, 0); p.rotation.z = Math.PI / 2; } if (s === 3) { p.position.set(0.86, off, 0); p.rotation.z = Math.PI / 2; }
      chip.add(p);
    }
    A.cc = document.createElement('canvas'); A.cc.width = A.cc.height = 32;
    A.chipTex = new T.CanvasTexture(A.cc); A.chipTex.magFilter = A.chipTex.minFilter = T.NearestFilter; A.chipTex.colorSpace = T.SRGBColorSpace;
    const cs = new T.Mesh(new T.PlaneGeometry(1.12, 1.12), basic(0xffffff, { map: A.chipTex })); cs.position.z = 0.152; chip.add(cs);
    // 螢幕臉
    const face = A.face = new T.Group(); face.position.set(0, 0, 0.05); head.add(face);
    face.add(new T.Mesh(roundSlab(HW, HH, 0.3, 0.36, 0.08), mat(C.blue)));
    add(face, new T.BoxGeometry(2.0, 1.5, 0.08), C.ink, 0, 0, 0.22);
    A.fc = document.createElement('canvas'); A.fc.width = 64; A.fc.height = 48;
    A.faceTex = new T.CanvasTexture(A.fc); A.faceTex.magFilter = A.faceTex.minFilter = T.NearestFilter; A.faceTex.colorSpace = T.SRGBColorSpace;
    add(face, new T.PlaneGeometry(1.86, 1.36), basic(0xffffff, { map: A.faceTex }), 0, 0, 0.265);
    add(face, new T.BoxGeometry(0.34, 0.08, 0.06), C.yellow, 0, -0.82, 0.2);
    // 鍵盤底座（身體掉了以後才露出來，跟 stage 4–6 一樣坐在螢幕下面）
    const keyboard = A.keyboard = new T.Group(); head.add(keyboard);
    add(keyboard, new T.CylinderGeometry(0.16, 0.22, 0.22, 6), C.ink, 0, -TOP - 0.06, -0.05);
    const kb = new T.Group(); kb.position.set(0, -TOP - 0.3, 0.18); kb.rotation.x = 0.12; keyboard.add(kb);
    add(kb, new T.BoxGeometry(2.7, 0.2, 1.25), C.chip);
    for (let r = 0; r < 3; r++) for (let k = 0; k < 7; k++) add(kb, new T.BoxGeometry(0.27, 0.1, 0.25), [C.white, C.yellow, C.white, C.pink, C.white, C.green][(r + k) % 6], -1.05 + k * 0.35, 0.14, -0.38 + r * 0.36);
    keyboard.visible = false;
    // 鏡頭眼
    const camEye = A.camEye = new T.Group(); camEye.position.set(0.72, TOP, 0.05); head.add(camEye);
    add(camEye, new T.CylinderGeometry(0.07, 0.09, 0.14, 6), C.ink, 0, 0.06, 0);
    add(camEye, new T.BoxGeometry(0.5, 0.34, 0.42), C.white, 0, 0.29, 0);
    add(camEye, new T.CylinderGeometry(0.15, 0.17, 0.16, 8), C.ink, 0, 0.29, 0.27).rotation.x = Math.PI / 2;
    add(camEye, new T.CircleGeometry(0.1, 8), basic(0x7EE2A8), 0, 0.29, 0.355);
    // 天線
    const antenna = A.antenna = new T.Group(); antenna.position.set(-0.72, TOP, 0); head.add(antenna);
    add(antenna, new T.CylinderGeometry(0.13, 0.16, 0.1, 6), C.ink, 0, 0.05, 0);
    const antRod = A.antRod = new T.Group(); antRod.position.y = 0.08; antenna.add(antRod);
    add(antRod, new T.CylinderGeometry(0.035, 0.035, 0.72, 5), C.ink, 0, 0.36, 0);
    add(antRod, new T.IcosahedronGeometry(0.15, 0), C.yellow, 0, 0.78, 0);
    // 旋鈕耳朵
    const ears = A.ears = new T.Group(); head.add(ears);
    [-1, 1].forEach((side) => {
      const e = new T.Group(); e.position.set(side * (HW / 2 + 0.06), 0.18, 0.05); e.rotation.z = Math.PI / 2; ears.add(e);
      add(e, new T.CylinderGeometry(0.36, 0.36, 0.16, 10), C.yellow, 0, -side * 0.08, 0);
      const k = new T.Group(); k.position.y = -side * 0.22; e.add(k);
      add(k, new T.CylinderGeometry(0.25, 0.27, 0.16, 8), C.orange); add(k, new T.BoxGeometry(0.06, 0.06, 0.2), C.ink, 0, -side * 0.08, 0.13);
    });
    // 彩色護目鏡
    const goggles = A.goggles = new T.Group(); goggles.position.set(0, 0.72, 0); head.add(goggles);
    add(goggles, new T.BoxGeometry(HW + 0.2, 0.16, 0.06), C.ink, 0, 0, 0.33);
    [-1, 1].forEach((s) => add(goggles, new T.BoxGeometry(0.06, 0.16, 0.6), C.ink, s * (HW / 2 + 0.1), 0, 0.05));
    const rb = document.createElement('canvas'); rb.width = rb.height = 64;
    { const r = rb.getContext('2d'); ['#FF6B2C', '#FFD23F', '#7EE2A8', '#5B9BFF', '#B78CFF', '#F7A8CB'].forEach((c, i) => { r.fillStyle = c; r.fillRect(0, i * 11, 64, 11); }); r.fillStyle = 'rgba(255,255,255,.55)'; r.fillRect(12, 8, 10, 26); }
    const rbTex = new T.CanvasTexture(rb); rbTex.colorSpace = T.SRGBColorSpace;
    [-1, 1].forEach((s) => { add(goggles, new T.CylinderGeometry(0.29, 0.29, 0.14, 10), C.ink, s * 0.45, 0.02, 0.38).rotation.x = Math.PI / 2; add(goggles, new T.CircleGeometry(0.23, 10), basic(0xffffff, { map: rbTex }), s * 0.45, 0.02, 0.456); });
    add(goggles, new T.BoxGeometry(0.22, 0.08, 0.08), C.ink, 0, 0.02, 0.4);
    // 盆栽小芽（最終章會開花）
    const pot = A.pot = new T.Group(); pot.position.set(0, TOP, 0); head.add(pot);
    add(pot, new T.CylinderGeometry(0.38, 0.27, 0.4, 8), C.clay, 0, 0.2, 0);
    add(pot, new T.CylinderGeometry(0.44, 0.44, 0.12, 8), 0xE0703A, 0, 0.42, 0);
    add(pot, new T.CylinderGeometry(0.39, 0.39, 0.05, 8), 0x5B3A22, 0, 0.47, 0);
    const sprout = A.sprout = new T.Group(); sprout.position.y = 0.48; pot.add(sprout);
    const blade = (parent, pos, yaw, lean, len, wid, color, cup) => {
      const sh = new T.Shape(); sh.moveTo(0, 0); sh.quadraticCurveTo(wid, len * 0.35, 0, len); sh.quadraticCurveTo(-wid, len * 0.35, 0, 0);
      const g = new T.Group(); g.position.copy(pos); g.rotation.y = yaw;
      const m = new T.Mesh(new T.ExtrudeGeometry(sh, { depth: 0.04, curveSegments: 3, bevelEnabled: false }), mat(color));
      m.rotation.order = 'ZXY'; m.rotation.z = -lean; m.rotation.x = -cup; g.add(m); parent.add(g);
    };
    {
      const h = 0.5, curve = new T.CatmullRomCurve3([V(0, 0, 0), V(0.05, h * 0.35, 0.02), V(-0.04, h * 0.7, 0), V(0, h, 0)]);
      sprout.add(new T.Mesh(new T.TubeGeometry(curve, 8, 0.05, 5, false), mat(C.green)));
      const tip = curve.getPoint(1);
      blade(sprout, tip, 0.25, 1.05, 0.42, 0.25, C.leaf, 0.35); blade(sprout, tip, Math.PI + 0.25, 1.05, 0.42, 0.25, C.leaf, 0.35);
      const fl = A.flower = new T.Group(); fl.position.copy(tip); fl.position.y += 0.02; fl.rotation.x = 0.5; sprout.add(fl);
      for (let i = 0; i < 6; i++) blade(fl, V(0, 0.08, 0), i / 6 * Math.PI * 2, 1.25, 0.46, 0.22, 0xFF8FB8, -0.25);
      const ctr = add(fl, new T.IcosahedronGeometry(0.16, 0), C.yellow, 0, 0.12, 0); ctr.scale.set(1, 0.55, 1);
      fl.scale.setScalar(0.001);
    }
    // 身體
    const body = A.body = new T.Group(); bot.add(body);
    add(body, roundSlab(BW, BH, BD, 0.34, 0.1), C.blue);
    add(body, new T.CylinderGeometry(0.3, 0.36, 0.24, 8), C.ink, 0, BHALF + 0.08, 0);
    const speaker = A.speaker = new T.Group(); speaker.position.set(-0.26, 0.2, BFRONT); body.add(speaker);
    add(speaker, new T.CylinderGeometry(0.33, 0.33, 0.08, 12), C.ink).rotation.x = Math.PI / 2;
    [0.25, 0.16].forEach((r) => add(speaker, new T.TorusGeometry(r, 0.025, 3, 12), C.blueLight, 0, 0, 0.05));
    add(speaker, new T.IcosahedronGeometry(0.09, 0), C.yellow, 0, 0, 0.06);
    const keys = new T.Group(); keys.position.set(0, -0.22, BFRONT); body.add(keys);
    [C.yellow, C.pink, C.green, C.white].forEach((c, i) => add(keys, new T.BoxGeometry(0.2, 0.14, 0.08), c, -0.45 + i * 0.25, 0, 0.02));
    // 腳
    const legs = A.legs = new T.Group(); bot.add(legs);
    [-1, 1].forEach((s) => {
      add(legs, new T.CylinderGeometry(0.11, 0.11, LEG - 0.1, 6), C.ink, s * 0.48, GROUND + 0.2 + (LEG - 0.1) / 2, 0);
      add(legs, new T.SphereGeometry(0.36, 7, 3, 0, Math.PI * 2, 0, Math.PI / 2), C.orange, s * 0.48, GROUND + 0.03, 0.1).scale.set(1, 0.85, 1.3);
      add(legs, new T.CylinderGeometry(0.36, 0.36, 0.06, 7), 0xC2410C, s * 0.48, GROUND + 0.03, 0.1).scale.set(1, 1, 1.3);
    });
    // 書包
    const pack = A.pack = new T.Group(); pack.position.set(0, 0.05, -BFRONT - 0.22); body.add(pack);
    add(pack, new T.BoxGeometry(1.25, 1.0, 0.42), C.yellow); add(pack, new T.BoxGeometry(1.3, 0.38, 0.47), C.orange, 0, 0.36, -0.01);
    add(pack, new T.BoxGeometry(0.8, 0.4, 0.14), C.orange, 0, -0.18, -0.25);
    add(pack, new T.BoxGeometry(0.45, 0.38, 0.13), C.green, -0.26, 0.6, 0.02).rotation.z = 0.12;
    add(pack, new T.BoxGeometry(0.34, 0.44, 0.03), 0xffffff, 0.22, 0.64, 0.06).rotation.z = -0.18;
    [-1, 1].forEach((s) => { add(pack, new T.BoxGeometry(0.13, 0.06, BFRONT * 2 + 0.3), C.orange, s * 0.66, BHALF - 0.04, BFRONT + 0.22); add(pack, new T.BoxGeometry(0.13, 0.5, 0.06), C.orange, s * 0.66, BHALF - 0.3, BFRONT * 2 + 0.36); });
    // 工具腰帶（筆、尺）
    const belt = A.belt = new T.Group(); belt.position.y = -BHALF + 0.18; body.add(belt);
    add(belt, new T.BoxGeometry(BW + 0.26, 0.2, BD + 0.26), C.brown); add(belt, new T.BoxGeometry(0.28, 0.24, 0.06), C.yellow, 0, 0, BFRONT + 0.04);
    const pz = BFRONT + 0.1;
    add(belt, new T.BoxGeometry(0.34, 0.32, 0.18), C.green, 0.6, -0.04, pz);
    const pen = A.pen = new T.Group(); pen.position.set(0.66, 0.2, pz); pen.rotation.z = -0.2; belt.add(pen);
    add(pen, new T.CylinderGeometry(0.06, 0.06, 0.42, 6), C.yellow); add(pen, new T.CylinderGeometry(0.062, 0.062, 0.08, 6), C.pink, 0, 0.24, 0);
    add(pen, new T.ConeGeometry(0.06, 0.12, 6), 0xF2D2A9, 0, -0.27, 0).rotation.x = Math.PI;
    add(belt, new T.BoxGeometry(0.34, 0.32, 0.18), C.green, -0.6, -0.04, pz);
    const ruler = new T.Group(); ruler.position.set(-0.66, 0.22, pz - 0.02); ruler.rotation.z = 0.15; belt.add(ruler);
    add(ruler, new T.BoxGeometry(0.14, 0.62, 0.04), 0xFFF1BF);
    // 手臂＋放大鏡
    const arm = (side) => {
      const g = new T.Group(); g.userData.side = side; bot.add(g);
      add(g, new T.CylinderGeometry(0.09, 0.09, 0.56, 6), C.ink, 0, -0.28, 0); add(g, new T.SphereGeometry(0.13, 6, 4), C.ink);
      add(g, new T.IcosahedronGeometry(0.24, 0), C.pink, 0, -0.72, 0); return g;
    };
    A.armL = arm(-1); A.armR = arm(1);
    const mag = A.magnifier = new T.Group(); mag.position.set(0.02, -0.72, 0.2); mag.rotation.z = -0.5; A.armR.add(mag);
    add(mag, new T.CylinderGeometry(0.055, 0.065, 0.42, 6), C.brown, 0, 0.18, 0); add(mag, new T.TorusGeometry(0.3, 0.06, 5, 14), C.yellow, 0, 0.66, 0);
    A.lens = add(mag, new T.CircleGeometry(0.28, 14), new T.MeshStandardMaterial({ color: 0xBFE8FF, transparent: true, opacity: 0.55, roughness: 0.2, side: T.DoubleSide }), 0, 0.66, 0);
    // 盾牌徽章
    const badge = A.badge = new T.Group(); badge.position.set(0.36, 0.2, BFRONT + 0.03); body.add(badge);
    const shield = (s) => { const p = new T.Shape(); p.moveTo(0, 0.25 * s); p.lineTo(0.2 * s, 0.18 * s); p.lineTo(0.2 * s, -0.02 * s); p.quadraticCurveTo(0.17 * s, -0.2 * s, 0, -0.29 * s); p.quadraticCurveTo(-0.17 * s, -0.2 * s, -0.2 * s, -0.02 * s); p.lineTo(-0.2 * s, 0.18 * s); p.closePath(); return p; };
    A.shieldShape = shield;
    add(badge, new T.ExtrudeGeometry(shield(1.15), { depth: 0.06, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 1 }), C.yellow);
    add(badge, new T.ExtrudeGeometry(shield(0.78), { depth: 0.06, bevelEnabled: false }), C.green, 0, 0, 0.05);
    // 披風
    const cape = A.cape = new T.Group(); body.add(cape);
    add(cape, new T.CylinderGeometry(0.98, 1.4, 1.95, 12, 1, true, Math.PI / 2 + 0.12, Math.PI - 0.24), C.yellow, 0, BHALF - 0.95, 0, { side: T.DoubleSide });
    add(cape, new T.TorusGeometry(0.42, 0.07, 4, 10, Math.PI), C.yellow, 0, BHALF + 0.06, 0).rotation.x = Math.PI / 2;
    // 影子
    A.shadow = new T.Mesh(new T.CircleGeometry(1.3, 20), basic(0x05082A, { transparent: true, opacity: 0.35 }));
    A.shadow.rotation.x = -Math.PI / 2; A.shadow.position.y = GROUND + 0.01; A.shadow.scale.set(1.15, 0.5, 1);
    // 記住原本的位置，重播時還原
    A.orig = [];
    const keep = (o) => A.orig.push([o, o.parent, o.position.clone(), o.quaternion.clone(), o.scale.clone()]);
    [head, chip, face, keyboard, camEye, antenna, ears, goggles, pot, body, legs, pack, belt, pen, A.armL, A.armR, mag, badge, cape].forEach(keep);
    return A;
  }

  /* 像素臉 */
  const MINT = '#7EE2A8', PINK = '#F7A8CB', BG = '#15172A';
  function faceOf(A, m) {
    A.mode = m; const x = A.fc.getContext('2d'), d = (a, b, w = 1, h = 1, c = MINT) => { x.fillStyle = c; x.fillRect(a * 2, b * 2, w * 2, h * 2); };
    x.fillStyle = BG; x.fillRect(0, 0, 64, 48); x.fillStyle = 'rgba(255,255,255,0.04)'; for (let y = 0; y < 48; y += 4) x.fillRect(0, y, 64, 1);
    const cheeks = () => { d(5, 14, 3, 2, PINK); d(24, 14, 3, 2, PINK); }, he = (c, y) => { d(c-2, y+1); d(c-1, y); d(c, y-1); d(c+1, y); d(c+2, y+1); };
    if (m === 'happy') { if (A.blink) { d(8, 10, 5); d(19, 10, 5); } else { he(10, 10); he(21, 10); } cheeks(); d(12, 15); d(13, 16, 6); d(19, 15); }
    if (m === 'angry') { d(7, 6, 2); d(9, 7, 2); d(11, 8, 2); d(19, 8, 2); d(21, 7, 2); d(23, 6, 2); d(9, 10, 2, 3); d(21, 10, 2, 3); d(12, 17, 8); }
    if (m === 'hurt') { for (let i = -2; i <= 2; i++) { d(10 + i, 10 + i); d(10 + i, 10 - i); d(21 + i, 10 + i); d(21 + i, 10 - i); } for (let i = 0; i < 8; i++) d(12 + i, 17 - (i % 2)); }
    if (m === 'yay') { [[10, 9], [21, 9]].forEach(([a, b]) => { d(a, b-2, 1, 5); d(a-2, b, 5, 1); d(a-1, b-1, 3, 3); }); cheeks(); d(12, 15, 8); d(12, 16, 1, 2); d(19, 16, 1, 2); d(13, 18, 6); d(13, 16, 6, 2, PINK); }
    if (m === 'glitch') { const cs = [MINT, PINK, '#FF3EA5', '#5B9BFF', '#fff']; for (let i = 0; i < 34; i++) d(Math.random() * 32 | 0, Math.random() * 24 | 0, 1 + (Math.random() * 5 | 0), 1, cs[i % 5]); }
    A.faceTex.needsUpdate = true;
  }
  function chipOf(A, m) {
    A.cmode = m; const x = A.cc.getContext('2d'), d = (a, b, w = 1, h = 1, c = MINT) => { x.fillStyle = c; x.fillRect(a * 2, b * 2, w * 2, h * 2); };
    x.fillStyle = BG; x.fillRect(0, 0, 32, 32);
    if (m === 'weak') { d(3, 7, 3, 1, '#3F7A5C'); d(10, 7, 3, 1, '#3F7A5C'); }
    if (m === 'sad') { d(4, 6, 1, 2); d(11, 6, 1, 2); d(3, 5, 2, 1); d(11, 5, 2, 1); d(6, 11, 4); d(5, 12); d(10, 12); }
    if (m === 'hope') { d(4, 6, 1, 2); d(11, 6, 1, 2); d(2, 9, 2, 1, PINK); d(12, 9, 2, 1, PINK); d(6, 10); d(7, 11, 2); d(9, 10); }
    if (m === 'happy') { d(3, 7); d(4, 6); d(5, 7); d(10, 7); d(11, 6); d(12, 7); d(2, 9, 2, 1, PINK); d(12, 9, 2, 1, PINK); d(6, 10); d(7, 11, 2); d(9, 10); }
    A.chipTex.needsUpdate = true;
  }

  /* 亂碼軍團小兵 */
  const MINIONS = { fake: ['假消息', 0x7B2FF7], spy: ['偷個資', 0x4B1D8F], bias: ['偏見', 0xB0148C], lie: ['亂編答案', 0x6A2C91], doer: ['代寫功課', 0x8A2BE2], deep: ['假照片', 0x5B2BB5] };
  function photoTex() { /* 有 6 根手指的假照片 */
    const c = document.createElement('canvas'); c.width = 128; c.height = 100; const x = c.getContext('2d');
    x.fillStyle = '#BFE3FF'; x.fillRect(0, 0, 128, 100); x.fillStyle = '#7CC46F'; x.fillRect(0, 70, 128, 30);
    x.fillStyle = '#F2C29B'; x.beginPath(); if (x.roundRect) x.roundRect(40, 46, 48, 40, 12); else x.rect(40, 46, 48, 40); x.fill();
    for (let i = 0; i < 6; i++) { x.beginPath(); if (x.roundRect) x.roundRect(36 + i * 9.5, 16 + Math.abs(i - 2.5) * 4, 8, 36, 4); else x.rect(36 + i * 9.5, 16, 8, 36); x.fill(); }
    x.strokeStyle = '#fff'; x.lineWidth = 8; x.strokeRect(0, 0, 128, 100);
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t;
  }
  function minion(kind) {
    const [name, col] = MINIONS[kind], g = new T.Group(), b = new T.Group(); g.add(b);
    add(b, new T.IcosahedronGeometry(0.6, 0), col, 0, 0, 0, { emissive: col, emissiveIntensity: 0.25 });
    add(b, new T.SphereGeometry(0.3, 10, 8), 0xffffff, 0, 0.05, 0.45).scale.z = 0.5;
    const pupil = add(b, new T.SphereGeometry(0.14, 8, 6), C.ink, 0, 0.05, 0.6);
    add(b, new T.BoxGeometry(0.5, 0.09, 0.09), C.ink, 0, 0.38, 0.5).rotation.z = kind === 'spy' ? -0.35 : 0.35;
    const shards = new T.Group(); b.add(shards);
    for (let i = 0; i < 5; i++) { const s = add(shards, new T.BoxGeometry(0.14, 0.14, 0.14), basic(i % 2 ? 0xFF3EA5 : 0x3EF0FF)); s.userData.a = i / 5 * Math.PI * 2; }
    if (kind === 'fake') { const m = add(b, new T.ConeGeometry(0.22, 0.55, 8, 1, true), C.yellow, 0.62, -0.1, 0.3, { side: T.DoubleSide }); m.rotation.z = Math.PI / 2; m.rotation.y = -0.6; }
    if (kind === 'spy') { add(b, new T.TorusGeometry(0.16, 0.05, 4, 10), C.gold, 0.66, 0, 0.2); add(b, new T.BoxGeometry(0.34, 0.07, 0.07), C.gold, 0.9, 0, 0.2); }
    if (kind === 'doer') { const p = new T.Group(); p.position.set(0.66, 0, 0.25); p.rotation.z = -0.6; b.add(p); add(p, new T.CylinderGeometry(0.07, 0.07, 0.6, 6), C.yellow); add(p, new T.ConeGeometry(0.07, 0.16, 6), 0xF2D2A9, 0, -0.38, 0).rotation.x = Math.PI; }
    if (kind === 'lie') { const q = add(b, new T.TorusGeometry(0.18, 0.06, 4, 10, Math.PI * 1.5), 0x3EF0FF, 0, 1.0, 0); q.rotation.z = -Math.PI / 2; add(b, new T.IcosahedronGeometry(0.07, 0), 0x3EF0FF, 0, 0.66, 0); }
    if (kind === 'bias') { add(b, new T.BoxGeometry(0.9, 0.12, 0.12), C.ink, 0, -0.62, 0.3); add(b, new T.BoxGeometry(0.12, 0.5, 0.12), C.ink, -0.45, -0.4, 0.3); add(b, new T.BoxGeometry(0.12, 0.5, 0.12), C.ink, 0.45, -0.4, 0.3); }
    if (kind === 'deep') { const ph = add(b, new T.PlaneGeometry(1.15, 0.9), basic(0xffffff, { map: photoTex(), side: T.DoubleSide }), 0.15, -0.55, 0.75); ph.rotation.x = -0.15; g.userData.photo = ph; }
    const lb = label(name); lb.position.y = 1.15; g.add(lb);
    g.userData = Object.assign(g.userData, { kind, b, shards, pupil, t0: Math.random() * 9, base: null, pop: -1 });
    return g;
  }
  /* ===== 亂碼魔王：巨大機器人（照首頁魔王島上的小魔王放大：紫色機身、黑螢幕臉、紅眼睛、黃色角）
     身上每個零件都是一種「壞用法」，最終章會被阿芽的道具一個一個拆掉，最後只剩一顆邪惡晶片 ===== */
  const EVIL = 0x4B2E6B;
  function evilChip() {
    const g = new T.Group();
    add(g, new T.BoxGeometry(1.6, 1.6, 0.32), 0x2A0F38, 0, 0, 0, { emissive: 0x3A0A4A, emissiveIntensity: 0.6 });
    for (let s = 0; s < 4; s++) for (let i = 0; i < 4; i++) {
      const p = add(g, new T.BoxGeometry(0.13, 0.28, 0.1), basic(0xFF3EA5, { fog: false })), off = -0.51 + i * 0.34;
      if (s === 0) p.position.set(off, 0.92, 0); if (s === 1) p.position.set(off, -0.92, 0);
      if (s === 2) { p.position.set(-0.92, off, 0); p.rotation.z = Math.PI / 2; } if (s === 3) { p.position.set(0.92, off, 0); p.rotation.z = Math.PI / 2; }
    }
    const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d');
    const d = (a, b, w = 1, h = 1, col = '#FF2E4D') => { x.fillStyle = col; x.fillRect(a * 2, b * 2, w * 2, h * 2); };
    x.fillStyle = '#1A0820'; x.fillRect(0, 0, 32, 32);
    d(2, 4); d(3, 5); d(4, 6, 2); d(13, 4); d(12, 5); d(10, 6, 2); d(3, 8, 3, 2); d(10, 8, 3, 2);
    for (let i = 0; i < 9; i++) d(3 + i, 12 - (i % 2));
    const t = new T.CanvasTexture(c); t.magFilter = t.minFilter = T.NearestFilter; t.colorSpace = T.SRGBColorSpace;
    add(g, new T.PlaneGeometry(1.2, 1.2), basic(0xffffff, { map: t, fog: false }), 0, 0, 0.17);
    return g;
  }
  function makeBoss() {
    const B = new T.Group(), P = {};
    const legs = P.legs = new T.Group(); B.add(legs);
    [-1, 1].forEach((s) => {
      add(legs, new T.CylinderGeometry(1.1, 1.1, 0.9, 10), C.ink, s * 1.6, 1.1, 0).rotation.z = Math.PI / 2;
      add(legs, new T.CylinderGeometry(0.45, 0.45, 0.95, 8), 0x8E9088, s * 1.6, 1.1, 0).rotation.z = Math.PI / 2;
      add(legs, new T.BoxGeometry(0.9, 0.45, 2.5), 0x2A1A3A, s * 1.6, 0.22, 0);
    });
    const body = P.body = new T.Group(); body.position.y = 3.9; B.add(body);
    add(body, new T.BoxGeometry(4.6, 3.4, 2.8), EVIL);
    for (let i = 0; i < 5; i++) add(body, new T.BoxGeometry(0.5, 0.3, 0.1), 0xC9CBD3, -1.0 + i * 0.5, -0.7, 1.42);
    add(body, new T.CylinderGeometry(0.55, 0.55, 0.12, 10), C.ink, 0, 0.55, 1.42).rotation.x = Math.PI / 2;
    add(body, new T.CircleGeometry(0.38, 10), basic(0xFF3EA5, { fog: false }), 0, 0.55, 1.49);
    const head = P.head = new T.Group(); head.position.y = 7.1; B.add(head);
    add(head, new T.BoxGeometry(3.8, 2.8, 2.6), EVIL);
    add(head, new T.BoxGeometry(3.1, 1.9, 0.08), C.ink, 0, 0.1, 1.31);
    P.eyeM = basic(0xFF2E4D, { fog: false });
    [-1, 1].forEach((s) => {
      add(head, new T.BoxGeometry(0.8, 0.36, 0.08), P.eyeM, s * 0.75, 0.35, 1.37).rotation.z = s * 0.28;
      add(head, new T.ConeGeometry(0.35, 1.3, 5), C.yellow, s * 1.5, 1.9, 0).rotation.z = -s * 0.35;
    });
    // 1 偏見眼罩：只看得見一種顏色
    const visor = P.visor = new T.Group(); visor.position.set(0, 0.35, 1.48); head.add(visor);
    add(visor, new T.BoxGeometry(3.4, 0.78, 0.25), 0x8E1B3B, 0, 0, 0, { emissive: 0x8E1B3B, emissiveIntensity: 0.4 });
    [-1, 1].forEach((s) => add(visor, new T.BoxGeometry(0.95, 0.42, 0.1), basic(0x5A0018, { fog: false }), s * 0.75, 0, 0.14));
    // 6 轉傳天線：一直放送假消息
    const ant = P.antenna = new T.Group(); ant.position.set(0, 1.4, 0); head.add(ant);
    add(ant, new T.CylinderGeometry(0.1, 0.14, 1.8, 6), C.ink, 0, 0.9, 0);
    add(ant, new T.IcosahedronGeometry(0.32, 0), basic(0xFF3EA5, { fog: false }), 0, 1.9, 0);
    P.antRings = [0, 1, 2].map(() => { const r = add(ant, new T.TorusGeometry(0.5, 0.05, 4, 16), basic(0xFF3EA5, { transparent: true, fog: false }), 0, 1.9, 0); r.rotation.x = Math.PI / 2; return r; });
    // 3 胡說喇叭：嘴巴
    const mega = P.mega = new T.Group(); mega.position.set(0, -0.45, 1.35); head.add(mega);
    add(mega, new T.ConeGeometry(0.75, 1.3, 10, 1, true), C.yellow, 0, 0, 0.65, { side: T.DoubleSide }).rotation.x = -Math.PI / 2;
    add(mega, new T.CylinderGeometry(0.26, 0.26, 0.3, 8), C.ink).rotation.x = Math.PI / 2;
    // 2 假照片投影機：左肩
    const proj = P.proj = new T.Group(); proj.position.set(-2.6, 6.35, 0); B.add(proj);
    add(proj, new T.BoxGeometry(1.3, 1.0, 1.3), 0x3A3D55);
    add(proj, new T.CylinderGeometry(0.35, 0.4, 0.5, 10), C.ink, 0, 0, 0.85).rotation.x = Math.PI / 2;
    add(proj, new T.CircleGeometry(0.3, 10), basic(0xFF8FD0, { fog: false }), 0, 0, 1.11);
    P.photo = add(proj, new T.PlaneGeometry(2.2, 1.7), basic(0xffffff, { map: photoTex(), side: T.DoubleSide, fog: false }), -0.4, 1.7, 2.4); P.photo.rotation.y = 0.25;
    // 4 偷資料爪：右手
    const claw = P.claw = new T.Group(); claw.position.set(2.75, 5.3, 0); claw.rotation.set(-0.3, 0, 0.25); B.add(claw);
    add(claw, new T.SphereGeometry(0.55, 8, 6), 0x3A3D55); add(claw, new T.CylinderGeometry(0.28, 0.28, 2.4, 8), C.ink, 0, -1.2, 0);
    const hand = P.hand = new T.Group(); hand.position.y = -2.6; claw.add(hand);
    add(hand, new T.BoxGeometry(0.9, 0.5, 0.9), EVIL);
    for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2; add(hand, new T.ConeGeometry(0.17, 0.85, 5), 0xC9CBD3, Math.cos(a) * 0.32, -0.6, Math.sin(a) * 0.32).rotation.x = Math.PI; }
    // 5 代寫機械手：左手拿大鉛筆
    const penArm = P.penArm = new T.Group(); penArm.position.set(-2.75, 5.1, 0.2); penArm.rotation.z = -0.25; B.add(penArm);
    add(penArm, new T.SphereGeometry(0.55, 8, 6), 0x3A3D55); add(penArm, new T.CylinderGeometry(0.28, 0.28, 2.2, 8), C.ink, 0, -1.1, 0);
    const pen = new T.Group(); pen.position.set(0, -2.5, 0.3); pen.rotation.x = -0.9; penArm.add(pen);
    add(pen, new T.CylinderGeometry(0.22, 0.22, 2.2, 6), C.yellow); add(pen, new T.CylinderGeometry(0.23, 0.23, 0.35, 6), C.pink, 0, 1.25, 0);
    add(pen, new T.ConeGeometry(0.22, 0.5, 6), 0xF2D2A9, 0, -1.35, 0).rotation.x = Math.PI;
    // 核心：邪惡晶片（最後才露出來）
    const core = P.core = evilChip(); core.position.set(0, 3.9, 0.2); core.visible = false; B.add(core);
    P.label = label('亂碼魔王', '#7A0B5A', '#fff', 1.5); P.label.position.y = 10.9; B.add(P.label);
    P.orig = [legs, body, head, visor, ant, mega, proj, claw, hand, penArm, core].map((o) => [o, o.parent, o.position.clone(), o.quaternion.clone(), o.scale.clone()]);
    B.userData = P; return B;
  }

  /* ===== 四個世界的浮島＋魔王的岩漿島（照首頁浮島的樣子放大） ===== */
  const IW = 6.4, ID = 4.4, TOPY = GROUND - 0.02;
  const ISLES = [
    { name: '世界一・阿芽學習中', place: '教室草原', col: '#1D3FE0', top: -8, x: -112, z: -12, s: 2.4 },
    { name: '世界二・語言工廠', place: '工廠和輸送帶', col: '#16867A', top: -5, x: -84, z: -28, s: 2.4 },
    { name: '世界三・聰明使用館', place: '圖書館', col: '#C2541B', top: -7, x: -56, z: -8, s: 2.4 },
    { name: '世界四・AI 小公民', place: '小鎮', col: '#2C8A4B', top: -4, x: -28, z: -22, s: 2.4 },
    { name: '岩漿島', place: '亂碼魔王的家', col: '#241B3D', top: GROUND, x: 0, z: -2, s: 3 }
  ];
  const floorAt = (x, z) => { let f = -80; ISLES.forEach((S) => { if (Math.abs(x - S.x) < IW / 2 * S.s - 0.3 && Math.abs(z - S.z) < ID / 2 * S.s - 0.3) f = Math.max(f, S.top); }); return f; };
  function buildIsland(i, spin) {
    const S = ISLES[i], g = new T.Group(); g.scale.setScalar(S.s); g.position.set(S.x, S.top - TOPY * S.s, S.z);
    const flat = (m, y) => { m.rotation.x = -Math.PI / 2; m.position.y = y; return m; };
    const [top, side] = [[0x7CC85A, 0x9A5A2E], [0xB9C3DD, 0x4A4E66], [0xF1E2C2, 0xB0623A], [0x8FD16A, 0x9A5A2E], [0x3A3D55, 0x1B1D2E]][i];
    flat(add(g, roundSlab(IW - 0.1, ID - 0.1, 0.9, 0.7, 0.12), side), TOPY - 0.98);
    flat(add(g, roundSlab(IW, ID, 0.26, 0.74, 0.08), top), TOPY - 0.21);
    add(g, new T.ConeGeometry(2.4, 2.6, 7), side, 0, TOPY - 2.7, 0).rotation.x = Math.PI;
    const P = (geo, c, x, y, z, o) => add(g, geo, c, x, TOPY + y, z, o);
    const box = (w, h, d) => new T.BoxGeometry(w, h, d), cyl = (a, b, h, n = 8) => new T.CylinderGeometry(a, b, h, n), glow = (c) => basic(c, { fog: false });
    if (i === 0) { // 教室草原：大樹、黑板、書本、像素方塊
      P(cyl(0.2, 0.28, 1.3, 6), C.brown, -2.35, 0.65, -1.3); P(new T.IcosahedronGeometry(0.95, 0), 0x3FA34D, -2.35, 1.75, -1.3); P(new T.IcosahedronGeometry(0.62, 0), C.leaf, -1.85, 2.2, -1.0);
      P(box(1.75, 1.15, 0.1), C.brown, 2.15, 1.35, -1.45); P(box(1.55, 0.95, 0.06), 0x2F6B4F, 2.15, 1.35, -1.39);
      [[-0.45, 0.25, 0.5], [-0.3, 0.05, 0.75], [-0.35, -0.15, 0.4]].forEach(([x, y, w]) => P(box(w, 0.06, 0.03), 0xffffff, 2.15 + x + w / 2, 1.35 + y, -1.35));
      [-1, 1].forEach((s) => P(cyl(0.05, 0.05, 0.8, 5), C.brown, 2.15 + s * 0.7, 0.4, -1.5));
      [[0xE8443A, 0], [0x1D3FE0, 0.22], [0xFFD23F, 0.42]].forEach(([c, y], k) => { P(box(0.75 - k * 0.08, 0.2, 0.55), c, 2.3, 0.1 + y, 1.25).rotation.y = k * 0.35; });
      [[0, 0, 0xFFD23F], [0.34, 0, 0xF7A8CB], [0.17, 0.32, 0x5B9BFF], [-0.2, 0, 0x7EE2A8]].forEach(([x, y, c]) => P(box(0.3, 0.3, 0.3), c, -2.2 + x, 0.15 + y, 1.3));
    }
    if (i === 1) { // 語言工廠：工廠、煙囪、齒輪、輸送帶上的文字積木
      P(box(2.2, 1.3, 1.1), 0xF3EDE4, 1.9, 0.65, -1.4);
      for (let k = 0; k < 3; k++) P(box(0.78, 0.12, 1.15), C.orange, 1.15 + k * 0.73, 1.45, -1.4).rotation.z = 0.5;
      P(cyl(0.26, 0.3, 2.3, 8), C.clay, 2.75, 1.15, -1.75);
      const gear = new T.Group(); gear.position.set(-2.3, TOPY + 1.35, -1.35); g.add(gear);
      add(gear, cyl(0.62, 0.62, 0.22, 12), C.yellow).rotation.x = Math.PI / 2;
      for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2; add(gear, box(0.22, 0.26, 0.22), C.yellow, Math.cos(a) * 0.72, Math.sin(a) * 0.72, 0).rotation.z = a; }
      spin.push([gear, 'spin']); P(box(0.12, 1.0, 0.12), C.chip, -2.3, 0.5, -1.45);
      P(box(5.4, 0.2, 0.75), C.chip, 0, 0.32, 1.45);
      const belt = new T.Group(); belt.position.set(0, TOPY + 0.6, 1.45); g.add(belt);
      [0xFFD23F, 0xF7A8CB, 0x7EE2A8, 0x8FC3FF, 0xFF8A4C].forEach((c, k) => add(belt, box(0.42, 0.42, 0.42), c, -2.0 + k * 1.0, 0, 0)); spin.push([belt, 'slide']);
    }
    if (i === 2) { // 聰明使用館：圖書館、書架、大放大鏡
      P(box(2.6, 0.2, 1.2), 0xffffff, -1.65, 0.1, -1.45);
      for (let k = 0; k < 4; k++) P(cyl(0.13, 0.15, 1.35, 8), 0xffffff, -2.6 + k * 0.63, 0.88, -1.2);
      P(box(2.4, 1.2, 0.5), 0xDCE3FF, -1.65, 0.8, -1.8); P(box(2.8, 0.22, 1.3), 0xffffff, -1.65, 1.66, -1.45);
      { const sh = new T.Shape(); sh.moveTo(-1.4, 0); sh.lineTo(1.4, 0); sh.lineTo(0, 0.6); sh.closePath(); const geo = new T.ExtrudeGeometry(sh, { depth: 1.2, bevelEnabled: false }); geo.translate(0, 0, -0.6); P(geo, C.blue, -1.65, 1.77, -1.45); }
      P(box(1.25, 1.7, 0.5), C.brown, 2.2, 0.85, -1.45);
      const BK = [0xE8443A, 0x1D3FE0, 0xFFD23F, 0x2F9E55, 0xF7A8CB, 0xFF8A4C];
      for (let r = 0; r < 3; r++) for (let k = 0; k < 5; k++) P(box(0.17, 0.4 - (k % 2) * 0.06, 0.3), BK[(k + r * 2) % 6], 1.8 + k * 0.2, 0.35 + r * 0.52, -1.25);
      const mg = new T.Group(); mg.position.set(-2.35, TOPY, 1.0); mg.rotation.z = 0.25; g.add(mg);
      add(mg, cyl(0.08, 0.1, 0.9, 6), C.brown, 0, 0.45, 0); add(mg, new T.TorusGeometry(0.48, 0.1, 5, 16), C.yellow, 0, 1.4, 0);
    }
    if (i === 3) { // AI 小公民：小房子、紅綠燈、天平、石頭小路
      const house = (x, z, wall, roof, s = 1) => { P(box(1.0 * s, 0.85 * s, 0.95 * s), wall, x, 0.42 * s, z); P(new T.ConeGeometry(0.85 * s, 0.65 * s, 4), roof, x, 0.85 * s + 0.32 * s, z).rotation.y = Math.PI / 4; };
      house(-2.25, -1.35, 0xFFF1BF, 0xE8443A, 1.1); house(2.25, -1.45, 0xFCDDEB, 0x1D3FE0, 1.0); house(-0.95, -1.75, 0xDCE3FF, 0xFF8A4C, 0.75);
      P(cyl(0.05, 0.05, 1.5, 5), C.ink, 2.55, 0.75, 0.75); P(box(0.36, 0.95, 0.28), C.ink, 2.55, 1.7, 0.75);
      [[0xFF4B3E, 0.28], [0xFFD23F, 0], [0x3BD16F, -0.28]].forEach(([c, y]) => P(new T.IcosahedronGeometry(0.1, 0), glow(c), 2.55, 1.7 + y, 0.9));
      P(cyl(0.05, 0.05, 1.1, 5), C.gold, -2.3, 0.6, 1.1);
      const beam = new T.Group(); beam.position.set(-2.3, TOPY + 1.15, 1.1); g.add(beam); add(beam, box(1.3, 0.07, 0.07), C.gold);
      [-1, 1].forEach((s) => add(beam, cyl(0.26, 0.2, 0.06, 10), C.gold, s * 0.6, -0.42, 0)); spin.push([beam, 'tilt']);
    }
    if (i === 4) { // 岩漿島：發光裂縫、石頭、三個分類箱
      [[-1.2, 1.3, 1.6, 0.4], [0.9, -0.2, 1.4, -0.7], [-2.2, -0.6, 1.1, 0.2], [2.2, 1.6, 1.0, -0.3]].forEach(([x, z, w, r]) => { P(box(w, 0.03, 0.09), glow(0xFF6B2C), x, 0.02, z).rotation.y = r; });
      [[0xE8443A, 1.9], [0x1D3FE0, 2.4], [0x2F9E55, 2.9]].forEach(([c, x]) => { P(box(0.42, 0.4, 0.42), c, x, 0.2, -0.5); P(box(0.46, 0.05, 0.46), 0xffffff, x, 0.42, -0.5); });
      [[2.7, 1.2, 0.9], [-2.8, 1.0, 0.7], [-2.6, -1.6, 0.6]].forEach(([x, z, h]) => P(new T.ConeGeometry(0.28, h, 5), 0x2A2D45, x, h / 2, z));
    }
    return g;
  }

  function build() {
    const renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    ui.stage.insertBefore(renderer.domElement, ui.speed);
    const scene = new T.Scene(); scene.fog = new T.FogExp2(0xBFE3FF, 0.006);
    const cam = new T.PerspectiveCamera(40, 1, 0.1, 400);
    const hemi = new T.HemisphereLight(0xffffff, 0x3B4BA8, 1.3); scene.add(hemi);
    const sun = new T.DirectionalLight(0xffffff, 1.5); sun.position.set(4, 8, 6); scene.add(sun);
    const rim = new T.PointLight(0xFF3EA5, 0, 40, 0); rim.position.set(0, 7, -3); scene.add(rim);
    const spin = [], isles = ISLES.map((_, i) => { const g = buildIsland(i, spin); scene.add(g); return g; });
    // 雲
    const cloudM = mat(0xffffff, { roughness: 1 });
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 18; i++) { const c = new T.Group(); c.position.set(-130 + rnd() * 160, -18 + rnd() * 8 + (i % 3 === 0 ? 30 : 0), -50 + rnd() * 40); for (let k = 0; k < 4; k++) add(c, new T.IcosahedronGeometry(1.6 + rnd() * 1.6, 0), cloudM, k * 2.2 - 3, rnd(), rnd() * 1.5); scene.add(c); }
    const sp = new Float32Array(300 * 3); for (let i = 0; i < 300; i++) { const a = rnd() * Math.PI * 2, e = 0.1 + rnd() * 1.3; sp.set([Math.cos(a) * Math.cos(e) * 160 - 50, Math.sin(e) * 160, Math.sin(a) * Math.cos(e) * 160], i * 3); }
    const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.BufferAttribute(sp, 3));
    const stars = new T.Points(sg, new T.PointsMaterial({ color: 0xffffff, size: 0.8, fog: false })); scene.add(stars);
    const A = buildAya(); scene.add(A.bot); scene.add(A.shadow);
    const mins = {}; Object.keys(MINIONS).forEach((k) => { mins[k] = minion(k); mins[k].visible = false; scene.add(mins[k]); });
    const extras = []; for (let i = 0; i < 6; i++) { const m = minion(Object.keys(MINIONS)[i]); m.children[1].visible = false; m.visible = false; scene.add(m); extras.push(m); }
    const boss = makeBoss(); boss.position.set(0, GROUND, -7.6); boss.visible = false; scene.add(boss);
    const rocket = boss.userData.hand.clone(); rocket.visible = false; rocket.scale.setScalar(1.3); scene.add(rocket);
    const pcols = [0xFF3EA5, 0x3EF0FF, 0xFFD23F, 0x7EE2A8, 0xffffff, 0xB78CFF].map((c) => basic(c, { fog: false })), pgeo = new T.BoxGeometry(0.16, 0.16, 0.16);
    const parts = []; for (let i = 0; i < 220; i++) { const m = new T.Mesh(pgeo, pcols[i % 6]); m.visible = false; scene.add(m); parts.push({ m, v: V(), life: 0, tgt: null }); }
    const bolts = []; const bgeo = new T.OctahedronGeometry(0.22, 0), bmat = basic(0xFF3EA5, { fog: false }); for (let i = 0; i < 16; i++) { const m = new T.Mesh(bgeo, bmat); m.visible = false; scene.add(m); bolts.push({ m, t: -1 }); }
    const rings = []; for (let i = 0; i < 6; i++) { const m = new T.Mesh(new T.TorusGeometry(1, 0.08, 4, 32), basic(0xFFD23F, { transparent: true, fog: false })); m.visible = false; scene.add(m); rings.push({ m, t: -1 }); }
    const beamGeo = new T.CylinderGeometry(1, 1, 1, 10, 1, true), beamMat = () => basic(0xFFD23F, { transparent: true, opacity: 0.85, fog: false, side: T.DoubleSide, depthWrite: false });
    const beams = []; for (let i = 0; i < 8; i++) { const m = new T.Mesh(beamGeo, beamMat()); m.visible = false; scene.add(m); beams.push(m); }
    const pillars = []; for (let i = 0; i < 18; i++) { const m = new T.Mesh(beamGeo, beamMat()); m.visible = false; scene.add(m); pillars.push(m); }
    const props = {};
    props.card = new T.Mesh(new T.PlaneGeometry(0.9, 1.15), basic(0xffffff, { map: textTex('✓ 查證', '#fff', '#2F9E55', 200, 256, 54), side: T.DoubleSide, fog: false }));
    props.shield = new T.Mesh(new T.ExtrudeGeometry(A.shieldShape(8), { depth: 0.15, bevelEnabled: false }), basic(0xFFD23F, { transparent: true, opacity: 0.55, fog: false, side: T.DoubleSide, depthWrite: false }));
    props.check = new T.Group();
    { const pts = [V(-0.7, 0.1, 0), V(-0.2, -0.45, 0), V(0.8, 0.7, 0)]; for (let i = 0; i < 2; i++) { const a = pts[i], b = pts[i + 1], m = new T.Mesh(new T.BoxGeometry(a.distanceTo(b), 0.2, 0.2), basic(0xFFD23F, { fog: false })); m.position.copy(a).add(b).multiplyScalar(0.5); m.rotation.z = Math.atan2(b.y - a.y, b.x - a.x); props.check.add(m); } }
    props.capsule = new T.Group();
    props.capsule.add(new T.Mesh(new T.BoxGeometry(2.3, 2.3, 2.3), basic(0xFFE680, { transparent: true, opacity: 0.25, fog: false, depthWrite: false })));
    props.capsule.add(new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(2.3, 2.3, 2.3)), new T.LineBasicMaterial({ color: 0xFFD23F, fog: false })));
    { const tag = label('證物', '#FFD23F', '#15172A', 0.6); tag.position.set(0, 1.6, 0); props.capsule.add(tag); }
    Object.values(props).forEach((p) => { p.visible = false; scene.add(p); });
    return { renderer, scene, cam, hemi, sun, rim, isles, spin, stars, A, mins, extras, boss, rocket, parts, bolts, rings, beams, pillars, props, flying: [] };
  }

  /* ---------- 小工具 ---------- */
  const ease = (p) => p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
  const easeOut = (p) => 1 - Math.pow(1 - p, 3);
  const clamp01 = (x) => Math.max(0, Math.min(1, x));
  const seg = (t, a, b) => clamp01((t - a) / (b - a));
  const lerpV = (a, b, k) => a.clone().lerp(b, k);
  const wpos = (o) => { const v = V(); o.updateMatrixWorld(true); o.getWorldPosition(v); return v; };
  const isleTop = (i) => V(ISLES[i].x, ISLES[i].top, ISLES[i].z);
  /* 鏡頭：讓半徑 r 的球剛好塞進畫面（直式手機也一樣好看） */
  function place(cam, look, dir, r, aspect, fov = 40) {
    cam.fov = fov; cam.aspect = aspect;
    const vf = fov * Math.PI / 180, hf = 2 * Math.atan(Math.tan(vf / 2) * aspect), d = r / Math.sin(Math.min(vf, hf) / 2);
    cam.position.copy(dir).normalize().multiplyScalar(d).add(look); cam.lookAt(look); cam.updateProjectionMatrix();
  }
  let view = { look: V(0, 2, 0), dir: V(0, 0.2, 1), r: 5 }, panels = null, shake = 0, clock = 0;
  const pcam = new T.PerspectiveCamera(40, 1, 0.1, 400);
  function setPanels(list) {
    panels = list; ui.root.classList.toggle('cine', !list);
    ui.frames.innerHTML = list ? list.map((p) => `<div style="left:calc(${p.r[0] * 100}% + 6px);top:calc(${p.r[1] * 100}% + 6px);width:calc(${p.r[2] * 100}% - 12px);height:calc(${p.r[3] * 100}% - 12px)"></div>`).join('') : '';
    if (list) fx.sky('paper');
  }
  function render() {
    const { renderer, scene, cam } = W, c = renderer.domElement, w = c.clientWidth, h = c.clientHeight;
    if (!w || !h) return;
    const sz = renderer.getSize(new T.Vector2()); if (sz.x !== w || sz.y !== h) renderer.setSize(w, h, false);
    if (!panels) {
      renderer.setScissorTest(false); renderer.setViewport(0, 0, w, h); renderer.setClearColor(0x000000, 0);
      place(cam, view.look, view.dir, view.r, w / h, view.fov);
      if (shake > 0.001 && !reduce) { cam.position.x += (Math.random() - 0.5) * shake; cam.position.y += (Math.random() - 0.5) * shake; }
      renderer.render(scene, cam);
    } else {
      renderer.setScissorTest(true);
      panels.forEach((p) => {
        const x = p.r[0] * w + 6, y = p.r[1] * h + 6, pw = p.r[2] * w - 12, ph = p.r[3] * h - 12;
        renderer.setViewport(x, h - y - ph, pw, ph); renderer.setScissor(x, h - y - ph, pw, ph); renderer.setClearColor(p.bg || 0xDCE3FF, 1);
        place(pcam, p.look, p.dir, p.r2, pw / ph, p.fov || 34); renderer.render(scene, pcam);
      });
    }
  }
  function burst(pos, n = 24, sp = 4, life = 1.1) { let k = 0; for (const p of W.parts) { if (p.life > 0) continue; p.m.visible = true; p.m.position.copy(pos); p.v.set((Math.random() - 0.5) * sp, Math.random() * sp * 0.8, (Math.random() - 0.5) * sp); p.life = life * (0.6 + Math.random() * 0.6); p.tgt = null; if (++k >= n) break; } }
  function bolt(from, to, dur, onHit) { const b = W.bolts.find((x) => x.t < 0); if (!b) { onHit && onHit(); return; } Object.assign(b, { from: from.clone(), to: to.clone(), dur, t: 0, onHit }); b.m.visible = true; }
  function ring(pos, color = 0xFFD23F, maxR = 4, dur = 0.7, flat = true) { const r = W.rings.find((x) => x.t < 0) || W.rings[0]; Object.assign(r, { t: 0, maxR, dur }); r.m.position.copy(pos); r.m.material.color.set(color); r.m.rotation.set(flat ? -Math.PI / 2 : 0, 0, 0); r.m.visible = true; }
  function beamMesh(m, a, b, width, color, op = 0.85) { const d = b.clone().sub(a), len = d.length(); m.visible = true; m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); m.scale.set(width, len, width); m.material.color.set(color); m.material.opacity = op; }
  const beam = (i, a, b, w, c, op) => beamMesh(W.beams[i], a, b, w, c, op);
  const beamsOff = () => W.beams.forEach((m) => { m.visible = false; });
  function glow(o, c, k) { o.traverse((m) => { if (m.isMesh && m.material.emissive) { m.material.emissive.set(c); m.material.emissiveIntensity = k; } }); }
  function fling(o, v, w) { W.scene.attach(o); W.flying.push({ o, v, w: w || V(Math.random() * 8 - 4, Math.random() * 8 - 4, Math.random() * 8 - 4), home: null }); }
  /* 計算 from 面向 to 的 Y 軸角度 */
  const yawTo = (from, to) => Math.atan2(to.x - from.x, to.z - from.z);
  /* 把阿芽的零件打飛：指定 worldIdx (0~4) 時沿拋物線精準落在該世界浮島上 */
  function knock(o, power = 1, worldIdx = null, slot = 0) {
    const A = W.A;
    if (o === A.legs) A.hasLegs = false;
    if (o === A.body) { A.hasBody = false; A.keyboard.visible = true; }
    if (worldIdx != null) {
      const S = ISLES[worldIdx];
      const ang = slot * 1.65 + worldIdx * 0.9;
      const rx = (IW / 2 * S.s - 2.6) * (0.45 + (slot % 2) * 0.35);
      const rz = (ID / 2 * S.s - 2.0) * (0.45 + ((slot + 1) % 2) * 0.35);
      const land = V(S.x + Math.cos(ang) * rx, S.top + 0.35, S.z + Math.sin(ang) * rz);
      W.scene.attach(o);
      W.flying.push({
        o, hs: o.position.clone(), land, ht: 0, hdur: 0.9 + (slot % 3) * 0.15,
        arc: 4.5 + (slot % 2) * 1.5,
        w: V(Math.random() * 8 - 4, Math.random() * 8 - 4, Math.random() * 8 - 4),
        worldIdx, rest: false
      });
      return;
    }
    const dir = wpos(o).sub(wpos(A.bot).add(V(0, 2, 0))); dir.y = 0;
    if (dir.lengthSq() < 0.01) dir.set(Math.random() - 0.5, 0, 0.6); dir.normalize();
    fling(o, V(dir.x * 2.4 * power, 2.5 + Math.random() * 2, dir.z * 2.4 * power));
  }
  function minionShow(k, pos, pop = true) { const m = W.mins[k]; m.visible = true; m.position.copy(pos); m.userData.base = pos.clone(); m.userData.pop = pop ? 0 : 1; m.scale.setScalar(pop ? 0.001 : 1); return m; }
  function minionKill(m) { burst(wpos(m), 40, 6); m.visible = false; }

  /* ---------- 每一幀的共同更新 ---------- */
  function common(dt) {
    const { A, mins, extras, boss } = W, t = clock;
    const L = layout(A.hasBody, A.hasLegs), k = 1 - Math.exp(-dt * 7);
    if (!A.headFree) A.head.position.y += (L.headY - A.head.position.y) * k;
    if (A.hasBody) A.body.position.y += (L.bodyY - A.body.position.y) * k;
    [A.armL, A.armR].forEach((g) => {
      if (g.parent !== A.bot) return; const s = g.userData.side;
      const tx = A.hasBody ? s * (BW / 2 + 0.2) : s * (HW / 2 + 0.12), ty = A.hasBody ? L.top - 0.3 : L.headY - 0.42, base = A.hasBody ? s * 0.32 : s * 0.5;
      g.position.x += (tx - g.position.x) * k; g.position.y += (ty - g.position.y) * k; g.position.z = A.hasBody ? 0 : 0.05;
      g.rotation.z += (base + (s < 0 ? -A.pose.L : A.pose.R) + Math.sin(t * 2.2 + s) * 0.06 - g.rotation.z) * k;
      g.rotation.x += ((s < 0 ? A.pose.Lx : A.pose.Rx) - g.rotation.x) * k;
    });
    A.antRod.rotation.z = Math.sin(t * 3.1) * 0.12; A.sprout.rotation.z = Math.sin(t * 1.7) * 0.1;
    if (A.cape.parent === A.body) A.cape.rotation.x = -0.08 - Math.sin(t * 2.4) * 0.07;
    if (!A.fly) {
      let y = A.float ? Math.sin(t * 2.2) * 0.05 : Math.sin(t * 3.2) * 0.03;
      let sy = 1, sx = 1;
      if (A.hop >= 0) {
        A.hop += dt; const p = A.hop / 0.6;
        if (p >= 1) { A.hop = -1; A.squash = -0.22; }
        else { y += Math.sin(p * Math.PI) * 0.9; sy = 1 + Math.sin(p * Math.PI) * 0.14; sx = 1 / Math.sqrt(sy); }
      }
      A.squash *= Math.exp(-dt * 10);
      A.bot.scale.set(sx * (1 - A.squash * 0.6), sy * (1 + A.squash), sx * (1 - A.squash * 0.6));
      A.bot.position.y = A.baseY + (A.dropY || 0) + y;
      let dy = A.yaw - A.bot.rotation.y;
      dy = ((dy + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
      A.bot.rotation.y += dy * k;
      A.bot.rotation.x += (A.lean - A.bot.rotation.x) * k;
      A.lean *= Math.exp(-dt * 6);
      if (!A.headFree) A.head.rotation.z += (Math.sin(t * 2.1) * 0.05 - A.head.rotation.z) * k;
      A.shadow.visible = !A.headFree && A.bot.position.y < A.baseY + 3; A.shadow.position.set(A.bot.position.x, A.baseY + GROUND + 0.01, A.bot.position.z);
    } else { A.bot.scale.setScalar(1); A.shadow.visible = false; }
    if (A.mode === 'happy') { A.bt = (A.bt || 2) - dt; if (A.bt < 0 && !A.blink) { A.blink = true; faceOf(A, 'happy'); } if (A.bt < -0.14) { A.blink = false; A.bt = 2 + Math.random() * 2; faceOf(A, 'happy'); } }
    W.flying.forEach((f) => {
      if (!f.o.visible) return;
      if (f.land) {
        if (f.rest) return;
        f.ht += dt; const p = clamp01(f.ht / f.hdur), e = easeOut(p);
        f.o.position.copy(f.hs).lerp(f.land, e);
        const bounce = p > 0.82 ? Math.sin(((p - 0.82) / 0.18) * Math.PI) * 0.9 : Math.sin((p / 0.82) * Math.PI) * f.arc;
        f.o.position.y += bounce;
        f.o.rotation.x += f.w.x * dt * (1 - p * 0.7); f.o.rotation.y += f.w.y * dt * (1 - p * 0.7); f.o.rotation.z += f.w.z * dt * (1 - p * 0.7);
        if (p >= 1) { f.o.position.copy(f.land); f.rest = true; burst(f.land, 12, 3.2, 0.6); ring(f.land, 0xFFD23F, 2.2, 0.6); }
        return;
      }
      if (f.home) { f.ht += dt; const p = clamp01(f.ht / f.hdur), e = ease(p); f.o.position.copy(f.hs).lerp(f.home, e); f.o.position.y += Math.sin(p * Math.PI) * f.arc; f.o.rotation.x += dt * 6; f.o.rotation.y += dt * 4; if (p >= 1) f.o.visible = false; return; }
      if (f.rest) return;
      f.v.y -= 14 * dt; f.o.position.addScaledVector(f.v, dt); f.o.rotation.x += f.w.x * dt; f.o.rotation.y += f.w.y * dt; f.o.rotation.z += f.w.z * dt;
      const floor = floorAt(f.o.position.x, f.o.position.z) + 0.2;
      if (f.o.position.y < floor && f.o.position.y > floor - 2) { f.o.position.y = floor; f.v.y = Math.abs(f.v.y) * 0.3; f.v.x *= 0.5; f.v.z *= 0.5; f.w.multiplyScalar(0.5); if (Math.abs(f.v.y) < 0.6) { f.v.set(0, 0, 0); f.rest = true; } }
      if (f.o.position.y < -70) f.o.visible = false;
    });
    [...Object.values(mins), ...extras].forEach((m) => {
      if (!m.visible) return; const u = m.userData;
      if (u.pop >= 0 && u.pop < 1) { u.pop = Math.min(1, u.pop + dt * 2.5); const p = u.pop, c = 1.7; m.scale.setScalar(Math.max(0.001, 1 + (c + 1) * Math.pow(p - 1, 3) + c * Math.pow(p - 1, 2))); }
      if (u.base) m.position.y = u.base.y + Math.sin(t * 2 + u.t0) * 0.15;
      u.b.rotation.y = Math.sin(t * 1.3 + u.t0) * 0.35;
      u.shards.children.forEach((s, i) => { const a = s.userData.a + t * 2; s.position.set(Math.cos(a) * 0.85, Math.sin(a * 1.3) * 0.3, Math.sin(a) * 0.85); s.visible = Math.sin(t * 17 + i) > -0.6; });
      if (u.look) m.lookAt(u.look);
    });
    if (boss.visible) {
      const P = boss.userData;
      if (P.body.parent === boss) P.body.position.y = 3.9 + Math.sin(t * 2.4) * 0.1;
      if (P.head.parent === boss) P.head.position.y = 7.1 + Math.sin(t * 2.4 - 0.4) * 0.12;
      if (P.claw.parent === boss) P.claw.rotation.z = 0.25 + Math.sin(t * 2.0) * 0.08;
      if (P.penArm.parent === boss) P.penArm.rotation.z = -0.25 - Math.sin(t * 2.0) * 0.08;
      P.antRings.forEach((r, i) => { const q = (t * 0.8 + i / 3) % 1; r.scale.setScalar(1 + q * 3); r.material.opacity = 1 - q; });
      if (P.core.visible) { P.core.rotation.y = Math.sin(t * 1.5) * 0.25; P.core.position.y = 3.9 + Math.sin(t * 2) * 0.15 + (P.coreLift || 0); }
      if (P.label.parent === boss) P.label.material.opacity = 1;
    }
    W.spin.forEach(([o, kind]) => { if (kind === 'spin') o.rotation.z = t * 0.6; if (kind === 'slide') o.position.x = ((t * 0.5) % 1) - 0.5; if (kind === 'tilt') o.rotation.z = Math.sin(t * 1.2) * 0.12; });
    W.parts.forEach((p) => {
      if (p.life <= 0) return; p.life -= dt;
      if (p.tgt) { p.tt += dt; const q = clamp01(p.tt / p.dur), e = ease(q); p.m.position.copy(p.from).lerp(p.tgt, e); p.m.position.y += Math.sin(q * Math.PI) * 8; if (q >= 1) p.life = 0; }
      else { p.v.y -= 6 * dt; p.m.position.addScaledVector(p.v, dt); }
      p.m.rotation.x += dt * 5; p.m.rotation.y += dt * 4; p.m.scale.setScalar(p.tgt ? 2 : Math.max(0.05, p.life)); if (p.life <= 0) p.m.visible = false;
    });
    W.bolts.forEach((b) => { if (b.t < 0) return; b.t += dt; const p = clamp01(b.t / b.dur); b.m.position.copy(b.from).lerp(b.to, p); b.m.position.y += Math.sin(p * Math.PI) * 0.8; b.m.rotation.x += dt * 12; if (p >= 1) { b.t = -1; b.m.visible = false; b.onHit && b.onHit(); } });
    W.rings.forEach((r) => { if (r.t < 0) return; r.t += dt; const p = clamp01(r.t / r.dur); r.m.scale.setScalar(0.1 + p * r.maxR); r.m.material.opacity = 1 - p; if (p >= 1) { r.t = -1; r.m.visible = false; } });
    shake *= Math.exp(-dt * 6);
  }

  /* ---------- 導演：依序播放鏡頭 ---------- */
  let shots = null, si = -1, st = 0, raf = 0, last = 0, curKind = '', onDone = null, running = false;
  function startShot(i) {
    si = i; st = 0; fx.clear(); setPanels(null); beamsOff();
    const s = shots[si]; if (!s) return end();
    ui.root.classList.toggle('cine', !s.menu);
    Object.keys(s).forEach((k) => { if (!['d', 'enter', 'up', 'menu'].includes(k)) delete s[k]; });
    s.fired = {}; s.enter && s.enter(s);
  }
  const once = (s, key, cond, fn) => { if (cond && !s.fired[key]) { s.fired[key] = true; fn(); } };
  function loop(now) {
    raf = requestAnimationFrame(loop);
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now; clock += dt;
    const s = shots[si];
    if (s) { st += dt; s.up && s.up(s.d ? clamp01(st / s.d) : 0, st, dt, s); }
    common(dt); render();
    if (s && s.d && st >= s.d) startShot(si + 1);
  }
  function skipShot() { const s = shots[si]; if (!s || !s.d || st < 0.5) return; s.up && s.up(1, s.d, 0, s); st = s.d; }
  ui.tap.onclick = () => { if (running) skipShot(); };
  el('sg-skip').onclick = (e) => { e.stopPropagation(); if (curKind === 'intro') store.set(SEEN, true); end(true); };
  function end(skipped) {
    running = false; cancelAnimationFrame(raf); SFX.stopMusic(); fx.clear(); fx.gray(false);
    ui.root.classList.add('hidden'); document.body.style.overflow = '';
    const cb = onDone; onDone = null; cb && cb(skipped);
  }
  function setFog(c, d) { W.scene.fog.color.set(c); W.scene.fog.density = d; }
  const fogTo = (c, d, k) => { W.scene.fog.color.lerp(new T.Color(c), Math.min(1, k)); W.scene.fog.density += (d - W.scene.fog.density) * Math.min(1, k); };
  function light(h, s) { W.hemi.intensity = h; W.sun.intensity = s; }

  /* 場景重設：完全體、魔王完整、晴朗的天空 */
  function resetWorld(mood) {
    const { A, boss } = W, P = boss.userData;
    A.orig.forEach(([o, p, pos, q, s]) => { p.add(o); o.position.copy(pos); o.quaternion.copy(q); o.scale.copy(s); o.visible = true; });
    P.orig.forEach(([o, p, pos, q, s]) => { p.add(o); o.position.copy(pos); o.quaternion.copy(q); o.scale.copy(s); o.visible = true; });
    W.flying = []; A.hasBody = A.hasLegs = true; A.headFree = false; A.fly = false; A.dropY = 0; A.baseY = 0; A.float = false; A.pose = { L: 0, R: 0, Lx: 0, Rx: 0 }; A.yaw = 0; A.hop = -1; A.lean = 0; A.squash = 0;
    A.bot.position.set(0, 0, 0); A.bot.rotation.set(0, 0, 0); A.bot.scale.setScalar(1); A.keyboard.visible = false;
    A.chip.position.set(0, 0, -0.32); A.chip.scale.setScalar(0.7); A.chip.rotation.set(0, Math.PI, 0);
    A.head.rotation.set(0, 0, 0); A.head.position.y = layout(true, true).headY; A.body.position.y = layout(true, true).bodyY;
    A.armL.position.set(-1, 1.95, 0); A.armR.position.set(1, 1.95, 0);
    A.flower.scale.setScalar(0.001); glow(A.bot, 0, 1);
    faceOf(A, 'happy'); chipOf(A, 'happy');
    Object.values(W.mins).concat(W.extras).forEach((m) => { m.visible = false; m.userData.look = null; m.rotation.set(0, 0, 0); });
    boss.visible = false; boss.position.set(0, GROUND, -7.6); boss.rotation.set(0, 0, 0); boss.scale.setScalar(1); P.core.visible = false; P.coreLift = 0; P.label.visible = true; P.eyeM.color.setHex(0xFF2E4D); W.rocket.visible = false;
    W.parts.forEach((p) => { p.life = 0; p.m.visible = false; }); W.bolts.forEach((b) => { b.t = -1; b.m.visible = false; });
    W.pillars.forEach((m) => { m.visible = false; }); Object.values(W.props).forEach((p) => { p.visible = false; p.scale.setScalar(1); });
    W.stars.visible = false; setFog(0xBFE3FF, 0.006); W.rim.intensity = 0; W.hemi.color.set(0xffffff); light(1.3, 1.5);
    fx.gray(false); fx.sky(mood || 'day'); shake = 0;
  }

  /* ======================= 序章 =======================
     岩漿島上，亂碼魔王一拳把阿芽打飛；阿芽飛過世界四→三→二→一，每飛過一個世界就掉下那個世界的零件，
     最後只剩晶片掉在教室草原。零件掉在哪個世界，孩子就在哪個世界把它找回來。 */
  const FLIGHT = [V(0, 0, 0), V(-10, 13, -8), V(-28, 1.5, -22), V(-42, 7, -15), V(-56, -1.5, -8), V(-70, 6, -18), V(-84, 0.5, -28), V(-98, 4, -20), V(-111, -3, -12.5)];
  function introShots() {
    const A = W.A, P = W.boss.userData;
    const path = new T.CatmullRomCurve3(FLIGHT);
    /* [路徑位置, 要掉的零件, 目標世界索引(0~3), 該島第幾個落點] */
    const DROPS = [
      [0.20, A.badge, 3, 0], [0.235, A.magnifier, 3, 1], [0.27, A.goggles, 3, 2],
      [0.44, A.belt, 2, 0], [0.47, A.pack, 2, 1], [0.50, A.legs, 2, 2], [0.535, A.body, 2, 3],
      [0.70, A.ears, 1, 0], [0.735, A.antenna, 1, 1], [0.77, A.keyboard, 1, 2],
      [0.91, A.camEye, 0, 0], [0.94, A.armL, 0, 1], [0.955, A.armR, 0, 2], [0.985, A.face, 0, 3]
    ];
    const WORLD_AT = [[0.13, 3, '盾牌、放大鏡、護目鏡……掉進了 AI 小鎮！'], [0.38, 2, '書包、腰帶、雙腳、身體……掉進了圖書館！'], [0.63, 1, '耳朵、天線、鍵盤……掉進了語言工廠！'], [0.84, 0, '鏡頭眼、雙手、螢幕臉……']];
    const SND = ['咻——', '喀啦！', '啪！', '碰！', '咚！'];
    const front = [V(-4.5, 4.5, 1), V(4.2, 5, 0.5), V(-2.6, 6.2, -1.5), V(2.8, 6.5, -2), V(-5.2, 2.6, -1.8), V(5.4, 3, -1.4)];
    const FLY = 13.5;
    const list = [
      { menu: true, enter() {
        resetWorld('day'); view = { look: V(-60, -2, -16), dir: V(0.2, 0.5, 1), r: 60 };
        ui.menu.className = 'sg-menu full'; ui.menu.classList.remove('hidden');
        ui.menu.innerHTML = `<span class="pill">序章</span><h1>阿芽被打飛了！</h1><p>阿芽本來是很厲害的守護者。可是有一天……</p><button class="btn white sg-pulse" id="sg-go">▶ 開始看故事</button><small>約 1 分半・有音效・點畫面可以快轉</small>`;
        el('sg-go').onclick = (e) => { e.stopPropagation(); SFX.init(); SFX.startMusic('hero'); ui.menu.classList.add('hidden'); startShot(si + 1); };
      } },
      { d: 7, enter() { fx.sky('day'); SFX.play('whoosh'); }, up(p, t, dt, s) {
        const e = ease(p);
        view = { look: lerpV(V(-112, -6, -12), V(0, 3, -3), e), dir: V(0.15 + e * 0.15, 0.45 - e * 0.15, 1), r: 17 - Math.sin(e * Math.PI) * 3 - e * 5 };
        once(s, 'a', t > 0.3, () => fx.cap('AI 的世界裡，漂著四座浮島：教室草原、語言工廠、圖書館，還有 AI 小鎮。'));
        once(s, 'b', t > 4.2, () => { fx.cap('世界的盡頭，有一座黑漆漆的岩漿島……'); fx.sky('fog'); setFog(0x5C4C7A, 0.008); });
      } },
      { d: 4.6, enter() { fx.sky('hero'); fx.speed(true, '#FFF6C8'); SFX.play('whoosh'); SFX.play('sparkle'); faceOf(A, 'yay'); A.pose.R = 2.5; A.hop = 0; }, up(p, t, dt, s) {
        view = { look: V(0, 2.4, 0), dir: V(-0.3, 0.12, 1), r: 3.4 - p * 0.5 };
        once(s, 'n', t > 0.35, () => fx.card('完全體・阿芽', '四個世界的守護者', '#1D3FE0'));
        once(s, 'c', t > 1.2, () => fx.cap('守護四個世界的，是完全體的阿芽。真的假的、安不安全，它一眼就看得出來。'));
        once(s, 'o', t > 2.8, () => fx.speed(false));
      } },
      { d: 4, enter() { fx.sky('alarm'); setFog(0x3A0B3F, 0.008); W.rim.intensity = 2.5; SFX.startMusic('tense'); SFX.play('alarm'); SFX.play('glitch'); A.pose.R = 0; faceOf(A, 'angry');
        Object.keys(MINIONS).forEach((k, i) => minionShow(k, front[i])); W.extras.forEach((m, i) => { m.visible = true; m.userData.pop = 0; m.scale.setScalar(0.001); m.position.set((i - 2.5) * 3, 7 + (i % 2) * 1.5, -3 - (i % 3)); m.userData.base = m.position.clone(); }); shake = 0.4;
      }, up(p, t, dt, s) {
        view = { look: V(0, 4, 0), dir: V(0, 0.08, 1), r: 9 + p };
        once(s, 'b', t > 0.2, () => fx.boom('轟隆隆——！', 50, 26, '#FF3E6C', -6));
        once(s, 'g', t > 1.6, () => { SFX.play('glitch'); shake = 0.25; });
        once(s, 'c', t > 1.2, () => fx.cap('直到有一天，岩漿島突然醒了過來！'));
      } },
      { d: 6.8, enter(s) {
        W.mins.bias.userData.base = V(-5.2, 2.6, -1.8); W.mins.lie.userData.base = V(-2.6, 2.6, -1.8); W.mins.lie.position.copy(W.mins.lie.userData.base);
        const mk = (k, rect, bg, dir, r2) => ({ r: rect, bg, look: wpos(W.mins[k]).add(V(0, 0.2, 0)), dir, r2 });
        s.list = [mk('fake', [0, 0, 1, 0.33], 0xF7A8CB, V(0.3, 0.1, 1), 1.3), mk('spy', [0, 0.33, 0.5, 0.34], 0xDCE3FF, V(-0.3, 0.1, 1), 1.05), mk('doer', [0.5, 0.33, 0.5, 0.34], 0xFFF1BF, V(0.3, 0.1, 1), 1.05),
          { r: [0, 0.67, 1, 0.33], bg: 0xFCDDEB, look: V(-3.9, 2.8, -1.8), dir: V(0, 0.1, 1), r2: 2.4 }];
      }, up(p, t, dt, s) {
        const n = t < 1.3 ? 1 : t < 2.4 ? 2 : t < 3.4 ? 3 : 4;
        if (s.n !== n || !panels) { s.n = n; setPanels(s.list.slice(0, n)); SFX.play(n === 1 ? 'whoosh' : 'blip'); }
        once(s, 'a', t > 0.3, () => fx.bub('快轉傳！這是真的啦！', 50, 6, 'evil small'));
        once(s, 'b', t > 1.5, () => fx.bub('你的密碼是幾號？', 25, 38, 'evil small'));
        once(s, 'c', t > 2.5, () => fx.bub('作業我全幫你寫！', 75, 38, 'evil small'));
        once(s, 'd', t > 3.5, () => { fx.bub('跟我不一樣的，滾開！', 28, 72, 'evil small'); fx.bub('不知道？那就亂編！', 72, 92, 'evil small'); });
        once(s, 'e', t > 4.6, () => fx.cap('亂碼小兵冒出來了！它們專門散播假消息、偷個資，還想讓大家不再自己動腦。'));
      } },
      { d: 5.8, enter() { fx.sky('boss'); setFog(0x2A1A40, 0.01); W.rim.intensity = 2; const b = W.boss; b.visible = true; b.position.y = GROUND - 11; P.eyeM.color.setHex(0x441020); }, up(p, t, dt, s) {
        const b = W.boss; b.position.y = GROUND - 11 + easeOut(seg(t, 0, 2.4)) * 11; if (t < 2.4) shake = Math.max(shake, 0.25);
        view = { look: V(0, 5.5, -7.6), dir: V(0.15, 0.05, 1), r: 9 - ease(seg(t, 2.6, 3.2)) * 3 };
        once(s, 'e', t > 2.6, () => { P.eyeM.color.setHex(0xFF2E4D); SFX.play('boom'); shake = 0.8; fx.impact(clock); fx.speed(true, '#FF3EA5'); fx.boom('轟——！', 50, 22, '#FF3E6C', 6); });
        once(s, 'n', t > 3.1, () => { fx.speed(false); fx.card('亂碼魔王', '想讓大家吵架、難過的大壞蛋', '#7A0B5A'); });
        once(s, 'b', t > 3.9, () => fx.bub('讓大家都分不清真假吧！', 50, 70, 'evil'));
      } },
      { d: 3.2, enter() { fx.sky('alarm'); fx.speed(true); faceOf(A, 'angry'); SFX.play('power'); }, up(p, t, dt, s) {
        view = { look: V(0, 3.35, 0), dir: V(0.12, 0.05, 1), r: 1.7 - p * 0.25, fov: 36 };
        once(s, 'b', t > 0.4, () => fx.bub('不准你搗亂！', 50, 18, 'hero'));
      } },
      { d: 4.6, enter() {
        fx.sky('alarm'); W.boss.visible = true;
        Object.values(W.mins).forEach((m) => { if (m.visible) m.userData.look = wpos(A.head); });
      }, up(p, t, dt, s) {
        view = { look: V(0, 3.6, -1.5), dir: V(0.6, 0.3, 1), r: 7.5 };
        ['fake', 'spy', 'doer'].forEach((k, i) => {
          const m = W.mins[k];
          once(s, 'e' + i, t > 0.15 + i * 0.95, () => {
            A.yaw = yawTo(A.bot.position, m.position);
            bolt(wpos(m), wpos(A.head), 0.28, () => { A.hop = 0; SFX.play('whoosh'); });
          });
          once(s, 'z' + i, t > 0.45 + i * 0.95, () => {
            A.yaw = yawTo(A.bot.position, m.position);
            SFX.play('zap'); s.b = { k, t: 0 }; A.pose.R = 1.6; A.pose.Rx = -0.9; A.lean = 0.2;
          });
          once(s, 'k' + i, t > 0.85 + i * 0.95, () => {
            minionKill(m); SFX.play('hit');
            fx.boom(['砰！', '碰！', '啪！'][i], 30 + i * 20, 30 + (i % 2) * 14, '#FFD23F', i % 2 ? 8 : -8);
            shake = 0.3; A.pose.R = 0; A.pose.Rx = 0;
          });
        });
        if (s.b && s.b.t < 0.4) { s.b.t += dt; beam(0, wpos(A.armR), wpos(W.mins[s.b.k]), 0.12, 0xFFD23F); if (s.b.t >= 0.4) beamsOff(); }
        once(s, 'c', t > 0.4, () => fx.cap('阿芽一口氣打倒了好幾個小兵——'));
      } },
      { d: 3.4, enter() { SFX.play('glitch'); A.yaw = Math.PI; A.pose.L = 1.3; A.pose.R = 1.3; A.pose.Lx = -0.9; A.pose.Rx = -0.9; }, up(p, t, dt, s) {
        view = { look: V(0, 4, -3.8), dir: V(1, 0.25, 0.35), r: 7 };
        const hand = P.hand, from = wpos(hand), to = wpos(A.head);
        if (t < 0.8) P.claw.rotation.x = -0.3 - seg(t, 0, 0.8) * 0.9;
        once(s, 'say', t > 0.1, () => fx.bub('滾開吧！', 50, 18, 'evil'));
        once(s, 'go', t > 0.8, () => { P.claw.rotation.x = -0.3; hand.visible = false; W.rocket.visible = true; W.rocket.position.copy(from); SFX.play('whoosh'); fx.speed(true); s.from = from; A.lean = -0.25; });
        if (s.from && t < 1.5) { W.rocket.position.copy(s.from).lerp(to, seg(t, 0.8, 1.45)); W.rocket.lookAt(to); W.rocket.rotateX(-Math.PI / 2); }
        once(s, 'hit', t > 1.45, () => {
          SFX.play('boom'); fx.impact(clock); shake = 1; fx.boom('轟！！', 50, 36, '#fff', -10);
          faceOf(A, 'hurt'); A.pose.L = A.pose.R = A.pose.Lx = A.pose.Rx = 0;
          knock(A.cape, 1.2, 4, 0); knock(A.pot, 1.2, 4, 1); burst(to, 20, 6); fx.speed(false);
          A.fly = true; s.t0 = t;
        });
        if (s.t0 != null) { const q = t - s.t0; A.bot.position.copy(path.getPoint(Math.min(0.03, q * 0.03))); A.bot.rotation.z = q * 9; W.rocket.position.lerp(s.from, Math.min(1, q * 2)); }
      } },
      { d: FLY, enter(s) { A.fly = true; fx.sky('day'); setFog(0xBFE3FF, 0.006); W.rim.intensity = 0; fx.speed(true, '#ffffff'); SFX.play('whoosh'); P.hand.visible = true; W.rocket.visible = false; faceOf(A, 'hurt'); s.u = 0.03; }, up(p, t, dt, s) {
        s.u = Math.max(s.u, 0.03 + p * 0.97); const u = Math.min(1, s.u), pos = path.getPoint(u), ahead = path.getPoint(Math.min(1, u + 0.01));
        A.bot.position.copy(pos); A.bot.rotation.set(Math.sin(t * 3) * 0.4, 0, t * 7);
        const vel = ahead.clone().sub(pos).setY(0).normalize();
        view = { look: pos.clone().add(V(0, 0.6, 0)), dir: V(vel.z, 0, -vel.x).add(V(0, 0.75, 0)).addScaledVector(vel, -0.35), r: 7 + Math.sin(u * Math.PI * 8) * 1.2 };
        DROPS.forEach(([at, o, wIdx, slot], i) => once(s, 'd' + i, u >= at, () => {
          if (o === A.face) { A.chip.position.set(0, 0, 0); A.chip.scale.setScalar(1); A.chip.rotation.set(0, 0, 0); chipOf(A, 'weak'); }
          knock(o, 0.5, wIdx, slot); SFX.play(i % 3 ? 'hit' : 'whoosh'); fx.boom(SND[i % SND.length], 25 + (i * 31) % 50, 24 + (i * 17) % 22, i % 2 ? '#FFD23F' : '#fff', (i % 2 ? 1 : -1) * (5 + (i % 3) * 4));
          if (i % 4 === 3) faceOf(A, 'glitch');
        }));
        WORLD_AT.forEach(([at, w, cap], i) => once(s, 'w' + i, u >= at, () => { const S = ISLES[w]; fx.card(S.name, S.place, S.col); fx.cap(cap); SFX.play('blip'); }));
        once(s, 'c0', t > 0.2, () => fx.cap('阿芽被打飛了！一路飛過四個世界——'));
      } },
      { d: 4.8, enter(s) { const pos = A.bot.position.clone(); fx.speed(false); A.fly = true; A.bot.rotation.set(0, 0, 0); A.headFree = true; s.top = ISLES[0].top; A.bot.position.set(pos.x, s.top, pos.z); A.head.position.y = pos.y - s.top + 1.8; s.h0 = A.head.position.y; SFX.stopMusic(); }, up(p, t, dt, s) {
        const q = seg(t, 0, 1.1);
        A.head.position.y = s.h0 + (0.17 - s.h0) * (q * q) + (q >= 1 ? Math.abs(Math.sin(seg(t, 1.1, 1.8) * Math.PI)) * (1 - seg(t, 1.1, 1.8)) * 0.6 : 0);
        A.head.rotation.x = -q * (Math.PI / 2 - 0.12); A.head.rotation.z = q * 0.3;
        view = { look: wpos(A.chip).add(V(0, 0.4, 0)), dir: V(0.35, 0.6, 1), r: 3 + seg(t, 1.2, 4) * 1.5 };
        once(s, 'land', t > 1.1, () => { SFX.play('land'); burst(wpos(A.chip), 20, 4); shake = 0.7; fx.boom('咚！', 50, 40, '#fff', -6); fx.impact(clock); });
        once(s, 'g', t > 1.5, () => fx.gray(true));
        once(s, 'off', t > 2.4, () => { chipOf(A, 'off'); SFX.play('thump'); });
        once(s, 'c', t > 2.0, () => fx.cap('最後，只剩下一顆小小的晶片，掉在世界一的教室草原上。'));
      } },
      { d: 5.2, enter() { fx.gray(false); fx.sky('fog'); W.boss.visible = true; SFX.play('laugh'); W.rim.intensity = 2; }, up(p, t, dt, s) {
        view = { look: lerpV(V(0, 6, -7.6), V(-45, -2, -14), ease(seg(t, 1.8, 5))), dir: V(0.3, 0.3, 1), r: 8 + ease(seg(t, 1.8, 5)) * 26 };
        fogTo(0x4B3F66, 0.03, dt * 0.8); light(1.3 - p * 0.7, 1.5 - p * 1.0);
        once(s, 'b', t > 0.6, () => fx.bub('哈哈哈！再也沒有人能阻止我了！', 50, 22, 'evil'));
        once(s, 'l2', t > 2.4, () => SFX.play('laugh'));
        once(s, 'c', t > 2.2, () => fx.cap('迷霧慢慢蓋住了四個世界。'));
      } },
      { d: 5.4, enter() { fx.sky('dark'); setFog(0x1B1530, 0.03); W.rim.intensity = 0; }, up(p, t, dt, s) {
        view = { look: wpos(A.chip), dir: V(0, 1, 0.45), r: 1.05 - p * 0.2, fov: 34 };
        once(s, 'w1', t > 1.6, () => { chipOf(A, 'weak'); SFX.play('beep', 0); });
        once(s, 'w0', t > 1.9, () => chipOf(A, 'off'));
        once(s, 'w2', t > 2.4, () => { chipOf(A, 'weak'); SFX.play('beep', 4); });
        once(s, 'h', t > 3.1, () => { chipOf(A, 'sad'); SFX.play('beep', 7); ring(wpos(A.chip), 0x7EE2A8, 2.4, 0.9); });
        once(s, 'c', t > 1.4, () => fx.cap('……等一下。晶片，還在閃！'));
      } },
      { d: 6.2, enter() { A.head.rotation.set(0, 0, 0); A.float = true; }, up(p, t, dt, s) {
        A.head.position.y += (1.25 + Math.sin(clock * 2.2) * 0.06 - A.head.position.y) * Math.min(1, dt * 4);
        view = { look: wpos(A.bot).add(V(0, 1.25, 0)), dir: V(0, 0.05, 1), r: 1.25, fov: 36 };
        once(s, 'a', t > 0.4, () => fx.bub('我……把學過的東西，全部忘光了。', 50, 22, 'hero', 'chip'));
        once(s, 'b', t > 3.1, () => { chipOf(A, 'hope'); fx.bub('可是我的零件還在！它們就掉在四個世界裡。', 50, 22, 'hero', 'chip'); SFX.play('blip'); });
      } },
      { d: 6.6, enter() { fx.sky('night'); setFog(0x1B1530, 0.006); W.stars.visible = true; light(1.25, 0.9); SFX.startMusic('hero');
        W.flying.filter((f) => f.o.visible && f.worldIdx != null && f.worldIdx < 4).forEach((f, i) => {
          if (f.land && !f.rest) { f.o.position.copy(f.land); f.rest = true; }
          glow(f.o, 0xFFD23F, 0.9);
          if (W.pillars[i]) beamMesh(W.pillars[i], wpos(f.o), wpos(f.o).add(V(0, 22, 0)), 0.4, 0xFFE680, 0.6);
        }); }, up(p, t, dt, s) {
        view = { look: V(-62, -4, -17), dir: V(0.1, 0.6, 0.8), r: 40 + p * 5 };
        once(s, 'c', t > 0.4, () => fx.cap('14 個零件，就在四個世界裡發著光，等著被找回來。'));
        once(s, 's', t > 0.6, () => SFX.play('sparkle'));
        [3, 2, 1, 0].forEach((w, i) => once(s, 'w' + w, t > 1.2 + i * 1.1, () => { fx.card(ISLES[w].name, ISLES[w].place, ISLES[w].col); SFX.play('beep', 7 + i * 2); }));
      } },
      { menu: true, enter(s) {
        W.pillars.forEach((m) => { m.visible = false; }); A.headFree = true; A.float = true; A.head.position.y = 1.25; chipOf(A, 'hope'); fx.sky('night');
        view = { look: wpos(A.bot).add(V(0, 1.2, 0)), dir: V(0, 0.05, 1), r: 1.5, fov: 36 };
        fx.bub('螢幕前的你——對，就是你！', 50, 16, 'hero', 'chip'); SFX.play('blip');
        setTimeout(() => { if (running && shots[si] === s) fx.bub('你願意當我的老師，陪我一關一關把零件找回來嗎？', 50, 16, 'hero', 'chip'); }, 2600);
        ui.menu.className = 'sg-menu end'; ui.menu.classList.remove('hidden');
        ui.menu.innerHTML = `<p>阿芽需要一位<b style="color:#FFD23F">螢幕前的勇士</b>。<br>從世界一出發，教會它 14 件事、找回 14 個零件，一起打敗亂碼魔王！</p><button class="btn white sg-pulse" id="sg-yes">我願意！出發</button><button class="btn line" id="sg-re" style="min-height:50px;font-size:17px">再看一次</button>`;
        el('sg-yes').onclick = (e) => { e.stopPropagation(); SFX.play('win'); store.set(SEEN, true); setTimeout(() => end(false), 500); };
        el('sg-re').onclick = (e) => { e.stopPropagation(); ui.menu.classList.add('hidden'); resetWorld('day'); SFX.startMusic('hero'); startShot(1); };
      } }
    ];
    return list;
  }

  /* ======================= 最終章 =======================
     阿芽用每個世界學到的道具，一個一個拆掉亂碼魔王身上的「壞用法」零件；最後魔王變回一顆邪惡晶片，被收進證物盒。 */
  const SKILLS = [
    { part: 'goggles', bp: 'visor', fx: 'rainbow', r2: 2.2, foeSay: '戴上偏見眼罩，我只看得見跟我一樣的！', aya: '每個人都該被公平對待。', skill: '彩虹護目鏡・公平之眼！', lesson: '第 11 關：AI 看的例子不夠多元，就會不公平。' },
    { part: 'magnifier', bp: 'proj', fx: 'lens', r2: 2.6, foeSay: '看！這張照片百分之百是真的！', aya: '等等，我仔細看看……', skill: '放大鏡・破綻搜查！', lesson: '第 12 關：AI 做的假照片，常常藏著破綻。', boom: '6 根手指？假的！' },
    { part: 'pack', bp: 'mega', fx: 'card', r2: 1.9, foeSay: '月亮是起司做的！我說的都是真的！', aya: '我先翻書查一查。', skill: '資料卡・先查再說！', lesson: '第 9 關：不確定的事，要找可靠的資料確認。' },
    { part: 'badge', bp: 'claw', fx: 'shield', r2: 2.6, foeSay: '把你的住址和密碼交出來！', aya: '個人資料，不給！', skill: '盾牌徽章・個資守護！', lesson: '第 13 關：名字、地址、密碼，不隨便告訴別人。' },
    { part: 'pen', bp: 'penArm', fx: 'check', r2: 2.6, foeSay: '作文我幫你寫好了，抄就好！', aya: '謝謝，但我想自己寫。', skill: '工具腰帶・自己動手！', lesson: '第 10 關：AI 可以當幫手，但學習要自己來。' },
    { part: 'legs', bp: 'antenna', fx: 'stomp', r2: 2.2, foeSay: '快轉傳！不轉就倒大楣！', aya: '先查證，再轉傳！', skill: '穩穩雙腳・不被牽著走！', lesson: '第 8 關：看到嚇人的消息，先停一下、查一查。' }
  ];
  const BOSS_NAME = { visor: '偏見眼罩', proj: '假照片投影機', mega: '亂編大喇叭', claw: '偷資料大爪', penArm: '代寫機械手', antenna: '轉傳天線' };
  function skillShot(k, i) {
    const A = W.A, P = W.boss.userData, side = i % 2 ? -1 : 1;
    const partObj = () => A[k.part], bossObj = () => P[k.bp];
    const tgtOf = () => k.bp === 'proj' ? wpos(P.proj).lerp(wpos(P.photo), 0.5) : wpos(bossObj());
    return { d: 4.6, enter(s) {
      A.yaw = Math.PI; faceOf(A, 'angry'); fx.sky('alarm');
      W.boss.position.set(0, GROUND, -7.6); W.boss.rotation.set(0, 0, 0);
      s.tgt = tgtOf(); s.recoil = 0;
    }, up(p, t, dt, s) {
      const src = wpos(partObj()), tgt = s.tgt, aya = V(0, 2.6, 0);
      if (s.recoil > 0.001) {
        s.recoil *= Math.exp(-dt * 5);
        W.boss.position.z = -7.6 - s.recoil * 1.4;
        W.boss.rotation.x = -s.recoil * 0.22;
      }
      if (t < 1.8) {
        W.boss.rotation.x = Math.sin(t * 6) * 0.04 + 0.06;
        if (!s.pan) {
          s.pan = true;
          const toAya = aya.clone().sub(tgt).setY(0).normalize().applyAxisAngle(V(0, 1, 0), side * 0.75).add(V(0, 0.2, 0));
          const toBoss = tgt.clone().sub(aya).setY(0).normalize().applyAxisAngle(V(0, 1, 0), -side * 0.55).add(V(0, 0.28, 0));
          setPanels([{ r: [0, 0, 1, 0.5], bg: 0xFCDDEB, look: tgt, dir: toAya, r2: k.r2 },
                     { r: [0, 0.5, 1, 0.5], bg: 0xDCE3FF, look: k.part === 'legs' ? V(0, 0.7, 0) : src, dir: k.part === 'pack' ? V(side * 0.3, 0.3, 1) : toBoss, r2: k.part === 'legs' ? 1.3 : 0.95 }]);
          fx.bub(k.foeSay, 50, 41, 'evil small'); SFX.play('glitch');
        }
        once(s, 'aya', t > 0.9, () => { fx.bub(k.aya, 50, 58, 'hero small'); SFX.play('blip'); A.hop = 0; });
        return;
      }
      once(s, 'full', true, () => {
        W.boss.rotation.x = 0;
        setPanels(null); fx.clear(); fx.sky('hero'); fx.speed(true, '#FFF6C8'); SFX.play('power'); glow(partObj(), 0xFFD23F, 1);
        fx.card(k.skill, '', '', true);
        A.lean = 0.22;
        if (k.part === 'magnifier') { A.pose.R = 2.2; A.pose.Rx = -1.0; }
        else { A.pose.Rx = -1.1; }
        if (k.fx === 'stomp') A.hop = 0;
        if (k.fx !== 'shield') bolt(tgt, aya, 0.45);
      });
      const mid = aya.clone().add(tgt).multiplyScalar(0.5);
      view = { look: mid.add(V(0, -0.6, 0)), dir: V(side * 0.85, 0.3, 0.65), r: aya.distanceTo(tgt) / 2 + 3.6 };
      const f = seg(t, 2.3, 3.2);
      if (t > 2.3 && t < 3.25) {
        if (k.fx === 'rainbow') [0xFF6B2C, 0xFFD23F, 0x7EE2A8, 0x5B9BFF, 0xB78CFF, 0xF7A8CB].forEach((c, j) => beam(j, src.clone().add(V(0, (j - 2.5) * 0.08, 0)), src.clone().lerp(tgt, f).add(V(0, (j - 2.5) * 0.1 * (1 - f), 0)), 0.06, c, 0.95));
        if (k.fx === 'lens') beam(0, src, src.clone().lerp(wpos(P.photo), f), 0.05 + f * 0.4, 0xFFF6C8, 0.55);
        if (k.fx === 'card') { const c = W.props.card; c.visible = true; c.position.copy(src).lerp(tgt, f); c.position.y += Math.sin(f * Math.PI) * 2; c.rotation.y = f * 12; c.scale.setScalar(0.8 + f); }
        if (k.fx === 'check') { const c = W.props.check; c.visible = true; c.position.copy(src).lerp(tgt, ease(f)); c.position.y += 0.6; c.scale.setScalar(0.6 + f * 1.4); c.lookAt(W.cam.position); }
        if (k.fx === 'shield') {
          const sh = W.props.shield, shp = aya.clone().lerp(tgt, 0.22); sh.visible = true; sh.position.copy(shp); sh.lookAt(tgt); sh.scale.setScalar(Math.min(1, f * 4) * 0.3);
          if (!s.r0) { s.r0 = wpos(P.hand); P.hand.visible = false; W.rocket.visible = true; }
          const q = f < 0.5 ? f * 2 : 2 - f * 2; W.rocket.position.copy(s.r0).lerp(shp, q); W.rocket.lookAt(shp); W.rocket.rotateX(-Math.PI / 2);
        }
      }
      if (k.fx === 'shield') once(s, 'clang', t > 2.75, () => { SFX.play('hit'); fx.boom('鏘！', 50, 30, '#fff', 8); shake = 0.4; A.lean = -0.18; });
      if (k.fx === 'stomp') { once(s, 'land', t > 2.3, () => { SFX.play('land'); ring(V(0, GROUND + 0.1, 0), 0xFFD23F, 11, 0.9); shake = 0.6; A.squash = -0.3; }); }
      once(s, 'zap', t > 2.3, () => SFX.play(k.fx === 'card' || k.fx === 'check' ? 'whoosh' : 'zap'));
      once(s, 'off', t > 3.0, () => fx.speed(false));
      once(s, 'pop', t > 3.25, () => {
        beamsOff(); ['card', 'check', 'shield'].forEach((x) => { W.props[x].visible = false; }); W.rocket.visible = false; if (k.bp === 'claw') P.hand.visible = true;
        fling(bossObj(), V(side * 3, 7, 5)); burst(tgt, 40, 7); SFX.play('boom'); fx.flash(); shake = 0.6; s.recoil = 1;
        fx.boom(k.boom || `${BOSS_NAME[k.bp]}，拆掉！`, 50, 34, '#FFD23F', side * 6); glow(partObj(), 0x000000, 1); A.pose.R = 0; A.pose.Rx = 0; faceOf(A, 'yay');
      });
      once(s, 'les', t > 3.4, () => fx.cap(k.lesson));
    } };
  }
  function endingShots() {
    const A = W.A, P = W.boss.userData;
    const list = [
      { menu: true, enter() {
        resetWorld('fog'); setFog(0x3B2F55, 0.026); light(0.7, 0.5); W.boss.visible = true; W.rim.intensity = 2;
        view = { look: V(-20, 2, -12), dir: V(0.5, 0.35, 1), r: 32 };
        ui.menu.className = 'sg-menu full'; ui.menu.classList.remove('hidden');
        ui.menu.innerHTML = `<span class="pill">最終章</span><h1>決戰亂碼魔王</h1><p>14 個零件全部找回來了。這一次，阿芽要帶著你教它的一切，回到岩漿島！</p><button class="btn white sg-pulse" id="sg-go">▶ 出發決戰</button><small>約 2 分鐘・有音效・點畫面可以快轉</small>`;
        el('sg-go').onclick = (e) => { e.stopPropagation(); SFX.init(); SFX.startMusic('hero'); ui.menu.classList.add('hidden'); startShot(si + 1); };
      } },
      { d: 5.4, enter() { fx.sky('fog'); A.dropY = 14; A.yaw = Math.PI; A.bot.rotation.y = Math.PI; faceOf(A, 'angry'); }, up(p, t, dt, s) {
        const q = seg(t, 0.3, 1.3); A.dropY = 14 * (1 - q * q);
        view = { look: V(0, 3.5, -2.5), dir: V(0.35, 0.2, 1), r: 7.5 };
        once(s, 'land', t > 1.3, () => { A.dropY = 0; A.squash = -0.35; SFX.play('land'); ring(V(0, GROUND + 0.1, 0), 0xffffff, 6, 0.8); burst(V(0, GROUND + 0.3, 0), 30, 5); shake = 0.9; fx.boom('咚！', 50, 70, '#fff', -4); });
        once(s, 'n', t > 1.9, () => fx.card('完全體・阿芽', '14 個零件　全部到齊', '#1D3FE0'));
        once(s, 'c', t > 2.4, () => fx.cap('14 個零件全部找回來了——完全體阿芽，回來了！'));
      } },
      { d: 4.2, enter() { fx.sky('boss'); SFX.play('laugh'); }, up(p, t, dt, s) {
        view = { look: V(0, 7.6, -7.6), dir: V(0, -0.05, 1), r: 3.6 - p * 0.4 };
        once(s, 'b', t > 0.4, () => fx.bub('又是你？你不過是一台機器！', 50, 76, 'evil'));
      } },
      { d: 4.6, enter() { fx.sky('hero'); fx.speed(true, '#FFF6C8'); SFX.play('power'); A.yaw = Math.PI; }, up(p, t, dt, s) {
        view = { look: V(0, 3.4, 0), dir: V(0.15, 0.06, -1), r: 1.75, fov: 36 };
        once(s, 'a', t > 0.3, () => fx.bub('沒錯，我是 AI。', 50, 16, 'hero', 'aya'));
        once(s, 'b', t > 2.0, () => { faceOf(A, 'yay'); A.hop = 0; fx.bub('但教我的小偵探，一直跟我在一起！', 50, 16, 'hero', 'aya'); SFX.play('sparkle'); });
      } },
      ...SKILLS.map(skillShot),
      { d: 4.4, enter() { fx.sky('boss'); A.yaw = Math.PI; SFX.play('glitch'); }, up(p, t, dt, s) {
        shake = Math.max(shake, 0.2);
        view = { look: V(0, 5, -7.6), dir: V(0.2, 0.1, 1), r: 6.5 + p };
        once(s, 'b', t > 0.4, () => fx.bub('可惡……就算零件全被拆掉，我還是要讓大家吵架！', 50, 72, 'evil'));
      } },
      { d: 7.8, enter(s) {
        fx.sky('gold'); faceOf(A, 'angry'); A.yaw = 0; s.rings = [];
        const box = document.createElement('div'); box.style.cssText = 'position:absolute;inset:0'; ui.fx.appendChild(box);
        for (let i = 0; i < 14; i++) { const a = -Math.PI / 2 + i / 14 * Math.PI * 2, d = document.createElement('div'); d.className = 'sg-ring'; d.textContent = i + 1; d.style.left = `calc(50% + ${Math.cos(a) * 38}vmin)`; d.style.top = `calc(44% + ${Math.sin(a) * 38}vmin)`; box.appendChild(d); s.rings.push(d); }
        s.box = box;
      }, up(p, t, dt, s) {
        const order = [A.face, A.armR, A.camEye, A.speaker, A.antenna, A.ears, A.body, A.legs, A.pack, A.belt, A.goggles, A.magnifier, A.badge, A.pot];
        if (t < 3.4) view = { look: V(0, 2.3, 0), dir: V(0, 0.15, 1), r: 3.2 + t * 0.15 };
        s.rings.forEach((d, i) => once(s, 'r' + i, t > 0.2 + i * 0.2, () => { d.classList.add('on'); SFX.play('beep', i); glow(order[i], 0xFFD23F, 0.7); }));
        once(s, 'cap', t > 0.3, () => fx.cap('第 1 關到第 14 關，你教過阿芽的每一件事——'));
        once(s, 'sk', t > 3.3, () => { s.box.remove(); fx.speed(true, '#fff'); fx.card('全零件合體——小偵探光束！', '', '', true); SFX.play('power'); fx.cap(''); A.yaw = Math.PI; A.pose.R = 2.4; A.pose.L = 2.4; });
        if (t >= 3.4) {
          view = { look: V(0, 4, -3.8), dir: V(1, 0.3, 0.35), r: 8.5 };
          const from = wpos(A.speaker), to = wpos(P.body);
          if (t > 4.4 && t < 6.4) {
            const push = ease(seg(t, 4.4, 6.25));
            const clash = from.clone().lerp(to, 0.35 + push * 0.65);
            const w = 0.5 + Math.sin(clock * 40) * 0.08;
            beam(0, from, clash, w * 2.2, 0xFFF6C8, 0.5);
            beam(1, from, clash, w, 0xFFD23F, 0.95);
            if (push < 0.95) beam(2, to, clash, w * 1.1 * (1 - push * 0.4), 0xFF3EA5, 0.85);
            else W.beams[2].visible = false;
            if (Math.random() < 0.35) burst(clash, 4, 5, 0.35);
            A.lean = 0.18;
            shake = Math.max(shake, 0.4);
          }
          once(s, 'fire', t > 4.4, () => { SFX.play('zap'); SFX.play('boom'); fx.impact(clock); fx.boom('轟轟轟——！', 50, 26, '#FFD23F', -6); });
          once(s, 'hit', t > 6.3, () => { beamsOff(); fx.impact(clock); SFX.play('boom'); burst(to, 60, 10, 1.4);
            fling(P.head, V(-2, 9, 2)); fling(P.body, V(3, 6, 3)); fling(P.legs, V(0, 4, -2)); P.label.visible = false; P.core.visible = true; P.coreLift = 0.6; });
        }
      } },
      { d: 6.6, enter() { fx.flash(); fx.speed(false); A.pose.R = A.pose.L = 0; glow(A.bot, 0, 1); fx.sky('boss'); SFX.play('glitch'); }, up(p, t, dt, s) {
        view = { look: wpos(P.core), dir: V(0.15, 0.08, 1), r: 1.7, fov: 36 };
        once(s, 'n', t > 0.5, () => fx.card('真面目：邪惡晶片', '亂碼魔王的核心', '#7A0B5A'));
        once(s, 'b', t > 1.5, () => fx.bub('我只是……想讓大家吵架、難過……', 50, 74, 'evil'));
        once(s, 'c', t > 3.6, () => fx.cap('原來，亂碼魔王也只是一顆晶片——一顆只學了壞例子、被拿來做壞事的晶片。'));
      } },
      { d: 5.6, enter() { fx.sky('fog'); faceOf(A, 'happy'); }, up(p, t, dt, s) {
        view = { look: V(0, 3.6, -3.8), dir: V(0.9, 0.25, 0.5), r: 6.5 };
        const cap = W.props.capsule;
        once(s, 'a', t > 0.2, () => fx.bub('AI 學了什麼，就會變成什麼。你只是學錯了。', 50, 16, 'hero', 'aya'));
        once(s, 'go', t > 2.0, () => { cap.visible = true; SFX.play('power'); });
        if (cap.visible) { cap.position.copy(wpos(P.core)); cap.scale.setScalar(Math.max(1, 4 - seg(t, 2.0, 2.9) * 3)); cap.rotation.y = t * 0.6; }
        once(s, 'lock', t > 2.9, () => { SFX.play('land'); fx.boom('證物收押！', 50, 34, '#FFD23F', -5); shake = 0.4; });
        once(s, 'c', t > 3.4, () => fx.cap('邪惡晶片被收進了證物盒，再也不能亂來了。'));
      } },
      { d: 6.4, enter() { fx.sky('fog'); W.rim.intensity = 0; SFX.play('sparkle'); W.stars.visible = true;
        const from = wpos(P.core); let n = 0;
        for (const q of W.parts) { if (n >= 100) break; const w = n % 4, top = isleTop(w); q.m.visible = true; q.from = from.clone(); q.m.position.copy(from); q.tgt = top.add(V((Math.random() - 0.5) * 10, 0.5, (Math.random() - 0.5) * 7)); q.tt = -Math.random() * 1.0; q.dur = 2; q.life = 4; n++; }
      }, up(p, t, dt, s) {
        view = { look: V(-50, -2, -14), dir: V(0.25, 0.45, 1), r: 40 + p * 8 };
        const k = seg(t, 1.6, 5);
        if (k > 0) { fx.sky(k > 0.35 ? 'sunrise' : 'fog'); fogTo(0xFFE0A8, 0.004, dt * 1.5); light(0.7 + k * 0.6, 0.5 + k * 1.0); W.hemi.color.lerp(new T.Color(0xFFF1D6), dt); }
        once(s, 'c', t > 0.5, () => fx.cap('迷霧散了。亂碼變回整齊的資料，回到了四個世界。'));
        once(s, 'win', t > 2.2, () => SFX.play('win'));
      } },
      { d: 5.4, enter() { fx.sky('sunrise'); setFog(0xFFE0A8, 0.004); light(1.3, 1.5); A.yaw = 0; A.float = true; SFX.play('sparkle'); }, up(p, t, dt, s) {
        view = { look: V(0, 4.3, 0), dir: V(0.1, 0.5, 1), r: 1.6 + p * 0.5, fov: 36 };
        A.flower.scale.setScalar(Math.max(0.001, easeOut(seg(t, 0.6, 2.2)) * 1.1));
        once(s, 'h', t > 2.2, () => { A.hop = 0; ring(wpos(A.flower), 0xF7A8CB, 3, 0.8, false); SFX.play('sparkle'); });
        once(s, 'c', t > 0.8, () => fx.cap('阿芽頭上的小芽，開花了。'));
      } },
      { menu: true, enter(s) {
        A.float = true; faceOf(A, 'happy'); fx.sky('sunrise'); A.yaw = 0;
        view = { look: V(0, 1.2, 0), dir: V(-0.2, 0.1, 1), r: 4.4 };
        A.pose.R = 2.3; A.hop = 0; SFX.play('win');
        fx.bub('謝謝你一路陪著我，小偵探！', 50, 13, 'hero', 'aya');
        setTimeout(() => { if (running && shots[si] === s) { fx.bub('沒有你，我找不回自己。', 50, 13, 'hero', 'aya'); A.pose.R = 0; } }, 3200);
        ui.menu.className = 'sg-menu end'; ui.menu.classList.remove('hidden');
        ui.menu.innerHTML = `<p>AI 很厲害，但會思考、會查證、會保護自己的<b style="color:#FFD23F">你</b>，<br>才是真正的偵探。</p><button class="btn white sg-pulse" id="sg-cert">看我的結業證書</button><button class="btn line" id="sg-home" style="min-height:50px;font-size:17px">回到首頁</button><button class="btn line" id="sg-re" style="min-height:44px;font-size:15px;border-width:2px">再看一次</button>`;
        el('sg-cert').onclick = (e) => { e.stopPropagation(); end(false); if (typeof certificate === 'function') certificate(); };
        el('sg-home').onclick = (e) => { e.stopPropagation(); end(false); if (typeof renderHome === 'function') renderHome(); };
        el('sg-re').onclick = (e) => { e.stopPropagation(); ui.menu.classList.add('hidden'); startShot(0); };
        /* 從選單「測試」播放、還沒完成 14 關時，不出現結業證書按鈕 */
        if (!Saga.allDone()) el('sg-cert').classList.add('hidden');
      } }
    ];
    return list;
  }

  /* ---------- 對外 ---------- */
  function play(kind, done) {
    if (!W) { try { W = build(); } catch (e) { W = null; if (kind === 'intro') store.set(SEEN, true); done && done(); return; } }
    curKind = kind; onDone = done; ui.root.classList.remove('hidden'); document.body.style.overflow = 'hidden';
    ui.menu.classList.add('hidden'); fx.clear(); fx.gray(false);
    resetWorld(kind === 'intro' ? 'day' : 'fog');
    shots = kind === 'intro' ? introShots() : endingShots();
    running = true; last = performance.now(); cancelAnimationFrame(raf); startShot(0); raf = requestAnimationFrame(loop);
  }
  const allDone = () => { try { return Object.keys(store.get('ayaProgress', { done: {} }).done).length >= 14; } catch (e) { return false; } };
  return { play, allDone, ok: true };
})();

/* ---------- 接到左上角選單與完成畫面 ---------- */
{
  /* 點左上角「AI 小偵探」打開的選單：多一區「故事動畫」（選單是點了才建立，所以用 MutationObserver 補上按鈕） */
  new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach((n) => {
    if (!(n.nodeType === 1 && n.classList.contains('menu'))) return;
    const sheet = n.querySelector('.sheet'), anchor = sheet && (sheet.querySelector('[data-r]') || sheet.querySelector('[data-x]'));
    if (!anchor || sheet.querySelector('.sg-mrow')) return;
    anchor.insertAdjacentHTML('beforebegin', '<div class="sg-mrow"><b>故事動畫</b><button class="btn ghost" data-sg="intro">▶ 重新播放開場動畫</button><button class="btn ghost" data-sg="ending">測試：播放結尾動畫</button></div>');
    sheet.querySelectorAll('[data-sg]').forEach((b) => b.onclick = () => { n.remove(); Saga.play(b.dataset.sg); });
  }))).observe(document.body, { childList: true });
  /* 第 14 個零件到手後，完成畫面多一顆「看最終決戰！」（跟結業證書按鈕同時出現） */
  const cert = document.getElementById('cert');
  if (cert) {
    cert.insertAdjacentHTML('beforebegin', '<button class="btn white hidden sg-pulse" id="sg-d-end" style="background:#FFD23F;color:#15172A">看最終決戰！</button>');
    const b = document.getElementById('sg-d-end');
    b.onclick = () => Saga.play('ending');
    new MutationObserver(() => b.classList.toggle('hidden', cert.classList.contains('hidden') || !Saga.allDone())).observe(cert, { attributes: true, attributeFilter: ['class'] });
  }
  /* 第一次打開網站：自動播放序章（看完、按「我願意」或跳過，都會記下來，之後不再自動播） */
  if (!store.get('sagaIntroSeen', false)) setTimeout(() => Saga.play('intro'), 0);
}
