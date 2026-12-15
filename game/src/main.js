// Twin Lanterns — spot-the-difference game logic.
// Click either picture; a correct spot rings the difference on BOTH pictures,
// a wrong spot costs five seconds and breaks the combo. Keyboard players move
// a crosshair with the arrow keys and guess with Enter.
import { LEVELS, sceneSvg } from "./scenes.js";

const $ = (id) => document.getElementById(id);
const els = {
  a: $("panelA"), b: $("panelB"), found: $("foundCount"), remain: $("remainCount"),
  timer: $("timer"), score: $("score"), combo: $("combo"), message: $("message"),
  dots: $("dots"), levels: $("levels"), overlay: $("overlay"),
  ovEyebrow: $("overlayEyebrow"), ovTitle: $("overlayTitle"), ovText: $("overlayText"),
  ovStats: $("overlayStats"), ovPrimary: $("overlayPrimary"), ovSecondary: $("overlaySecondary"),
  hint: $("hintBtn"), hintsLeft: $("hintsLeft"), pause: $("pauseBtn"),
  sound: $("soundBtn"), restart: $("restartBtn"),
};

const state = {
  level: 0, found: new Set(), timeLeft: 0, score: 0, combo: 1, mistakes: 0,
  hints: 3, playing: false, paused: false, finished: new Set(),
  cross: { x: 300, y: 260 }, sound: true, lastTick: 0, totalScore: 0,
};

// ---- tiny WebAudio chimes (no audio files, works offline) ----
let audio = null;
function tone(freq, dur = 0.16, type = "sine", gain = 0.12, when = 0) {
  if (!state.sound) return;
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    const t = audio.currentTime + when;
    const osc = audio.createOscillator(), g = audio.createGain();
    osc.type = type; osc.frequency.value = freq;
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g).connect(audio.destination);
    osc.start(t); osc.stop(t + dur + 0.02);
  } catch { /* sound is decoration; never break the game for it */ }
}
const sndFound = () => { tone(880, 0.14); tone(1318, 0.2, "sine", 0.1, 0.09); };
const sndMiss = () => tone(196, 0.22, "triangle", 0.14);
const sndWin = () => [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.26, "sine", 0.12, i * 0.12));
const sndLose = () => [392, 330, 262].forEach((f, i) => tone(f, 0.3, "triangle", 0.12, i * 0.16));

// ---- rendering ----
function level() { return LEVELS[state.level]; }

function renderPanels() {
  els.a.innerHTML = sceneSvg(level(), "a") + '<div class="crosshair"></div>';
  els.b.innerHTML = sceneSvg(level(), "b") + '<div class="crosshair"></div>';
  let n = 0;
  for (const d of level().diffs) {
    if (!state.found.has(d.id)) continue;
    n++;
    for (const panel of [els.a, els.b]) {
      const m = document.createElement("div");
      m.className = "marker";
      m.dataset.n = n;
      m.style.left = `${(d.x / 600) * 100}%`;
      m.style.top = `${(d.y / 520) * 100}%`;
      m.style.width = `${(d.r * 2 / 600) * 100}%`;
      m.style.aspectRatio = "1";
      panel.appendChild(m);
    }
  }
  placeCrosshair();
}

function renderHud() {
  const total = level().diffs.length, got = state.found.size;
  els.found.textContent = `${got} / ${total}`;
  els.remain.textContent = total - got;
  const t = Math.max(0, Math.ceil(state.timeLeft));
  els.timer.textContent = `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
  els.timer.parentElement.classList.toggle("warn", t <= 30 && state.playing);
  els.score.textContent = state.score;
  els.combo.textContent = `×${state.combo}${state.combo >= 3 ? " 🔥" : ""}`;
  document.title = state.playing
    ? `Twin Lanterns — ${total - got} to find in ${level().name}`
    : "Twin Lanterns — Spot the Difference";
  els.hintsLeft.textContent = state.hints;
  els.hint.disabled = state.hints <= 0 || !state.playing;
  els.dots.innerHTML = level().diffs
    .map(d => `<span class="dot${state.found.has(d.id) ? " found" : ""}"></span>`).join("");
  els.pause.textContent = state.paused ? "Resume" : "Pause";
}

function renderLevels() {
  els.levels.innerHTML = "";
  LEVELS.forEach((lv, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "levelBtn" + (i === state.level ? " active" : "") + (state.finished.has(i) ? " done" : "");
    btn.innerHTML = `<span class="num">${state.finished.has(i) ? "✓" : i + 1}</span>${lv.name} <small>${lv.sub} · 7 to find</small>`;
    btn.addEventListener("click", () => startLevel(i));
    els.levels.appendChild(btn);
  });
}

function say(text) { els.message.textContent = text; }

// ---- game flow ----
function startLevel(i, keepScore = false) {
  state.level = i;
  state.found = new Set();
  state.timeLeft = level().seconds;
  state.combo = 1; state.mistakes = 0; state.hints = 3;
  state.playing = true; state.paused = false;
  if (!keepScore) { state.score = 0; }
  els.overlay.hidden = true;
  renderPanels(); renderHud(); renderLevels();
  say(`${level().name}: seven differences hide between the twins. Click either picture.`);
}

function endLevel(won) {
  state.playing = false;
  if (won) {
    state.finished.add(state.level);
    const bonus = Math.ceil(state.timeLeft) * 5;
    state.score += bonus;
    sndWin();
    els.ovEyebrow.textContent = state.finished.size === LEVELS.length ? "All four scenes cleared" : "Scene complete";
    els.ovTitle.textContent = "Every difference found!";
    els.ovText.textContent = `Time bonus +${bonus}. ` +
      level().diffs.map(d => d.label).join(" · ") + ".";
    els.ovPrimary.textContent = state.level < LEVELS.length - 1 ? "Next scene" : "Back to Harbor Dawn";
  } else {
    sndLose();
    const left = level().diffs.filter(d => !state.found.has(d.id));
    els.ovEyebrow.textContent = "Time up";
    els.ovTitle.textContent = `${left.length} still hiding`;
    els.ovText.textContent = "The ones that got away: " + left.map(d => d.label.toLowerCase()).join(" · ") + ".";
    els.ovPrimary.textContent = "Try this scene again";
  }
  els.ovStats.innerHTML = `
    <div><label>Found</label><strong>${state.found.size} / ${level().diffs.length}</strong></div>
    <div><label>Score</label><strong>${state.score}</strong></div>
    <div><label>Mistakes</label><strong>${state.mistakes}</strong></div>
    <div><label>Scenes done</label><strong>${state.finished.size} / ${LEVELS.length}</strong></div>`;
  els.ovSecondary.textContent = "Replay scene";
  els.overlay.hidden = false;
  renderHud(); renderLevels();
}

function guess(x, y, panel) {
  if (!state.playing || state.paused) return;
  const hit = level().diffs.find(d =>
    !state.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r);
  if (hit) {
    state.found.add(hit.id);
    const pts = 100 * state.combo;
    state.score += pts;
    state.combo = Math.min(5, state.combo + 1);
    sndFound();
    renderPanels(); renderHud();
    const left = level().diffs.length - state.found.size;
    say(`✓ ${hit.label}. +${pts} points — ${left === 0 ? "that was the last one!" : `${left} still to find.`}`);
    if (left === 0) setTimeout(() => endLevel(true), 650);
  } else {
    const already = level().diffs.some(d => state.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r);
    if (already) { say("That one is already ringed — keep hunting."); return; }
    state.mistakes++;
    state.combo = 1;
    state.timeLeft = Math.max(0, state.timeLeft - 5);
    sndMiss();
    const miss = document.createElement("div");
    miss.className = "miss"; miss.textContent = "✕";
    miss.style.left = `${(x / 600) * 100}%`;
    miss.style.top = `${(y / 520) * 100}%`;
    panel.appendChild(miss);
    setTimeout(() => miss.remove(), 850);
    panel.classList.remove("shake"); void panel.offsetWidth; panel.classList.add("shake");
    renderHud();
    say(`✕ Nothing differs there. −5 seconds, combo reset. ${level().diffs.length - state.found.size} still to find.`);
    if (state.timeLeft <= 0) endLevel(false);
  }
}

function useHint() {
  if (!state.playing || state.paused || state.hints <= 0) return;
  const left = level().diffs.filter(d => !state.found.has(d.id));
  if (!left.length) return;
  state.hints--;
  state.score = Math.max(0, state.score - 40);
  const d = left[Math.floor(Math.random() * left.length)];
  for (const panel of [els.a, els.b]) {
    const p = document.createElement("div");
    p.className = "hintPulse";
    p.style.left = `${(d.x / 600) * 100}%`;
    p.style.top = `${(d.y / 520) * 100}%`;
    p.style.width = `${((d.r + 46) * 2 / 600) * 100}%`;
    p.style.aspectRatio = "1";
    panel.appendChild(p);
    setTimeout(() => p.remove(), 2500);
  }
  tone(1175, 0.18, "sine", 0.08);
  renderHud();
  say("Hint: watch the blue rings — one difference hides inside. (−40 points)");
}

// ---- input ----
function panelPoint(ev, panel) {
  const r = panel.getBoundingClientRect();
  return {
    x: ((ev.clientX - r.left) / r.width) * 600,
    y: ((ev.clientY - r.top) / r.height) * 520,
  };
}
for (const panel of [els.a, els.b]) {
  panel.addEventListener("click", (ev) => {
    const p = panelPoint(ev, panel);
    guess(p.x, p.y, panel);
  });
  panel.addEventListener("focus", () => panel.classList.add("kb"));
  panel.addEventListener("blur", () => panel.classList.remove("kb"));
}
function placeCrosshair() {
  for (const panel of [els.a, els.b]) {
    const c = panel.querySelector(".crosshair");
    if (!c) continue;
    c.style.left = `${(state.cross.x / 600) * 100}%`;
    c.style.top = `${(state.cross.y / 520) * 100}%`;
  }
}
document.addEventListener("keydown", (ev) => {
  const k = ev.key.toLowerCase();
  if (k === "h") { useHint(); return; }
  if (k === "p") { togglePause(); return; }
  if (["1", "2", "3", "4"].includes(k)) { startLevel(Number(k) - 1); return; }
  const step = ev.shiftKey ? 36 : 14;
  let moved = true;
  if (ev.key === "ArrowLeft") state.cross.x = Math.max(0, state.cross.x - step);
  else if (ev.key === "ArrowRight") state.cross.x = Math.min(600, state.cross.x + step);
  else if (ev.key === "ArrowUp") state.cross.y = Math.max(0, state.cross.y - step);
  else if (ev.key === "ArrowDown") state.cross.y = Math.min(520, state.cross.y + step);
  else if (ev.key === "Enter" && (document.activeElement === els.a || document.activeElement === els.b)) {
    guess(state.cross.x, state.cross.y, document.activeElement);
  } else moved = false;
  if (moved) {
    ev.preventDefault();
    els.a.classList.add("kb"); els.b.classList.add("kb");
    placeCrosshair();
  }
});

function togglePause() {
  if (!state.playing) return;
  state.paused = !state.paused;
  renderHud();
  say(state.paused ? "Paused. Press P or Resume when you are ready." : "Back to the hunt.");
}
els.hint.addEventListener("click", useHint);
els.pause.addEventListener("click", togglePause);
els.restart.addEventListener("click", () => startLevel(state.level));
els.sound.addEventListener("click", () => {
  state.sound = !state.sound;
  els.sound.textContent = state.sound ? "Sound on" : "Sound off";
  els.sound.setAttribute("aria-pressed", String(state.sound));
});
els.ovPrimary.addEventListener("click", () => {
  const next = state.found.size === level().diffs.length
    ? (state.level + 1) % LEVELS.length : state.level;
  startLevel(next, true);
});
els.ovSecondary.addEventListener("click", () => startLevel(state.level, true));

// ---- clock ----
function tick(now) {
  const dt = Math.min(0.1, (now - state.lastTick) / 1000 || 0);
  state.lastTick = now;
  if (state.playing && !state.paused) {
    state.timeLeft -= dt;
    if (state.timeLeft <= 0) { state.timeLeft = 0; renderHud(); endLevel(false); }
    else if (Math.ceil(state.timeLeft) !== Number(els.timer.dataset.sec || -1)) {
      els.timer.dataset.sec = Math.ceil(state.timeLeft);
      renderHud();
    }
  }
  requestAnimationFrame(tick);
}

// ---- screenshot staging: ?shot=play|market|cabin|win freezes a real mid-game state ----
function stageShot(name) {
  const plan = {
    play:   { level: 0, found: ["sun", "sail", "cat"], score: 600, combo: 4, time: 141, hints: 3,
              msg: "✓ The dock cat slipped away. +300 points — 4 still to find." },
    market: { level: 1, found: ["moon", "sign"], score: 300, combo: 3, time: 158, hints: 2,
              msg: "✓ The TEA sign now sells PIE. +200 points — 5 still to find." },
    cabin:  { level: 2, found: ["kite", "apples", "blanket", "deer"], score: 1000, combo: 5, time: 104, hints: 2,
              msg: "✓ The deer wandered off. +400 points — 3 still to find." },
    observatory: { level: 3, found: ["planet", "scope", "robot"], score: 600, combo: 4, time: 127, hints: 2,
              msg: "✓ The robot grew extra antennae. +300 points — 4 still to find." },
    win:    { level: 3, found: ["star", "planet", "flag", "scope", "rocket", "flower", "robot"],
              score: 2100, combo: 5, time: 96, hints: 1, msg: "✓ The robot grew extra antennae. That was the last one!" },
  }[name];
  if (!plan) return false;
  state.level = plan.level;
  state.found = new Set(plan.found);
  state.score = plan.score; state.combo = plan.combo;
  state.timeLeft = plan.time; state.hints = plan.hints;
  state.playing = name !== "win"; state.paused = false;
  state.finished = new Set([0, 1, 2].slice(0, plan.level));
  renderPanels(); renderHud(); renderLevels();
  say(plan.msg);
  if (name === "win") {
    state.finished.add(3);
    els.ovEyebrow.textContent = "All four scenes cleared";
    els.ovTitle.textContent = "Every difference found!";
    els.ovText.textContent = "Time bonus +480. " + level().diffs.map(d => d.label).join(" · ") + ".";
    els.ovStats.innerHTML = `
      <div><label>Found</label><strong>7 / 7</strong></div>
      <div><label>Score</label><strong>2580</strong></div>
      <div><label>Mistakes</label><strong>1</strong></div>
      <div><label>Scenes done</label><strong>4 / 4</strong></div>`;
    els.ovPrimary.textContent = "Back to Harbor Dawn";
    els.ovSecondary.textContent = "Replay scene";
    els.overlay.hidden = false;
    renderLevels();
  }
  return true;
}

const shot = new URLSearchParams(location.search).get("shot");
if (!stageShot(shot)) startLevel(0);
requestAnimationFrame(tick);
