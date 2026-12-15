// Four original hand-drawn SVG scenes. Each render(side) draws the same picture;
// side "b" quietly changes exactly the seven spots listed in its diffs array,
// so the game logic and the artwork can never disagree about where a difference is.

const cloud = (x, y, s, fill, op = 0.92) => `
  <g transform="translate(${x} ${y}) scale(${s})" fill="${fill}" opacity="${op}">
    <ellipse cx="0" cy="0" rx="46" ry="20"/><ellipse cx="-30" cy="7" rx="30" ry="15"/>
    <ellipse cx="32" cy="7" rx="34" ry="16"/><ellipse cx="2" cy="-13" rx="28" ry="17"/>
  </g>`;

const bird = (x, y, s, stroke) => `
  <path d="M ${x - 13 * s} ${y} Q ${x - 5 * s} ${y - 9 * s} ${x} ${y}
           Q ${x + 5 * s} ${y - 9 * s} ${x + 13 * s} ${y}"
        fill="none" stroke="${stroke}" stroke-width="${2.6 * s}" stroke-linecap="round"/>`;

const pine = (x, y, s, dark = "#1e5c46", light = "#2e7d5b") => `
  <g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-5" y="34" width="10" height="26" rx="3" fill="#6b4423"/>
    <path d="M0 -78 L34 6 L-34 6 Z" fill="${dark}"/>
    <path d="M0 -52 L40 34 L-40 34 Z" fill="${light}"/>
    <path d="M0 -24 L44 58 L-44 58 Z" fill="${dark}"/>
  </g>`;

const lantern = (x, y, s, body, glow = true) => `
  <g transform="translate(${x} ${y}) scale(${s})">
    ${glow ? `<circle r="30" fill="${body}" opacity="0.20"/>` : ""}
    <line x1="0" y1="-34" x2="0" y2="-16" stroke="#2b2135" stroke-width="2.4"/>
    <rect x="-8" y="-18" width="16" height="5" rx="2" fill="#3a2a1a"/>
    <ellipse rx="17" ry="21" fill="${body}"/>
    <path d="M-17 0 Q0 7 17 0 M-14 -11 Q0 -5 14 -11 M-14 11 Q0 17 14 11"
          fill="none" stroke="rgba(90,40,0,.35)" stroke-width="1.8"/>
    <rect x="-8" y="14" width="16" height="5" rx="2" fill="#3a2a1a"/>
    <line x1="0" y1="19" x2="0" y2="30" stroke="#c94f4f" stroke-width="2.4"/>
  </g>`;

const cat = (x, y, s, fur, flip = 1) => `
  <g transform="translate(${x} ${y}) scale(${s * flip} ${s})">
    <path d="M16 8 Q40 2 38 -22" fill="none" stroke="${fur}" stroke-width="8" stroke-linecap="round"/>
    <ellipse cx="0" cy="4" rx="24" ry="16" fill="${fur}"/>
    <circle cx="-20" cy="-8" r="14" fill="${fur}"/>
    <path d="M-31 -18 L-28 -32 L-18 -22 Z M-12 -21 L-6 -33 L-2 -19 Z" fill="${fur}"/>
    <circle cx="-25" cy="-9" r="2.2" fill="#20242c"/><circle cx="-14" cy="-9" r="2.2" fill="#20242c"/>
    <path d="M-22 -2 Q-19 1 -16 -2" fill="none" stroke="#20242c" stroke-width="1.8" stroke-linecap="round"/>
    <rect x="-16" y="15" width="8" height="13" rx="4" fill="${fur}"/>
    <rect x="8" y="15" width="8" height="13" rx="4" fill="${fur}"/>
  </g>`;

const stars = (seed, n, w, h, color = "#ffffff") => {
  let out = "", s = seed;
  const rnd = () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
  for (let i = 0; i < n; i++) {
    const x = (rnd() * w).toFixed(1), y = (rnd() * h).toFixed(1), r = (0.9 + rnd() * 1.9).toFixed(1);
    out += `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" opacity="${(0.35 + rnd() * 0.65).toFixed(2)}"/>`;
  }
  return out;
};

/* ---------------- Scene 1: Harbor Dawn ---------------- */
function harbor(b) {
  return `
  <defs>
    <linearGradient id="hSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#7ec8e8"/><stop offset=".55" stop-color="#cdeef5"/>
      <stop offset="1" stop-color="#ffe3ae"/></linearGradient>
    <linearGradient id="hSea" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#3d9db8"/><stop offset="1" stop-color="#1d6f8e"/></linearGradient>
  </defs>
  <rect width="600" height="520" fill="url(#hSky)"/>
  <circle cx="92" cy="82" r="${b ? 34 : 44}" fill="${b ? "#ff8fab" : "#ffd166"}"/>
  <circle cx="92" cy="82" r="${b ? 47 : 58}" fill="${b ? "#ff8fab" : "#ffd166"}" opacity="0.22"/>
  ${cloud(238, 66, 0.9, "#ffffff")}${cloud(430, 48, 0.7, "#ffffff", 0.85)}${cloud(540, 104, 0.55, "#ffffff", 0.8)}
  ${bird(330, 118, 1, "#33566b")}${bird(372, 96, 0.8, "#33566b")}
  ${b ? bird(410, 92, 1.05, "#33566b") : ""}
  <path d="M0 252 Q120 196 250 238 T600 224 V330 H0 Z" fill="#7fb08a"/>
  <path d="M0 282 Q160 236 330 268 T600 258 V340 H0 Z" fill="#5d9671"/>
  <rect y="318" width="600" height="118" fill="url(#hSea)"/>
  ${[338, 362, 390, 414].map((y, i) => `<path d="M${20 + i * 34} ${y} q26 -8 52 0 t52 0 t52 0 t52 0 t52 0 t52 0 t52 0 t52 0" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="3" stroke-linecap="round"/>`).join("")}
  <!-- houses -->
  <g>
    <rect x="36" y="238" width="76" height="66" rx="4" fill="#fdf3d8"/>
    <path d="M28 242 L74 204 L120 242 Z" fill="#c8553d"/>
    <rect x="62" y="266" width="24" height="38" rx="3" fill="#7a4a2b"/>
    <rect x="44" y="252" width="16" height="16" fill="#a8d8ea" stroke="#7a4a2b" stroke-width="2.4"/>
    <rect x="90" y="252" width="16" height="16" fill="#a8d8ea" stroke="#7a4a2b" stroke-width="2.4"/>
    <rect x="128" y="224" width="88" height="80" rx="4" fill="#f6d8a8"/>
    <path d="M118 228 L172 186 L226 228 Z" fill="#8a5a3b"/>
    <rect x="158" y="262" width="28" height="42" rx="3" fill="#5d4037"/>
    <rect x="138" y="240" width="17" height="17" fill="#ffe9a8" stroke="#7a4a2b" stroke-width="2.4"/>
    <rect x="192" y="240" width="17" height="17" fill="#a8d8ea" stroke="#7a4a2b" stroke-width="2.4"/>
    <rect x="232" y="246" width="70" height="58" rx="4" fill="#e8f0e4"/>
    <path d="M224 250 L267 214 L310 250 Z" fill="#3d7a8c"/>
    <rect x="254" y="270" width="24" height="34" rx="3" fill="#46606b"/>
    <rect x="240" y="258" width="15" height="15" fill="#a8d8ea" stroke="#46606b" stroke-width="2.4"/>
    <line x1="338" y1="196" x2="338" y2="304" stroke="#6b4a2f" stroke-width="5" stroke-linecap="round"/>
    ${b ? "" : `<path d="M338 198 L376 210 L338 224 Z" fill="#e63946"/>`}
    <circle cx="338" cy="193" r="5" fill="#ffd166"/>
  </g>
  <!-- lighthouse -->
  <g>
    <path d="M448 330 L478 272 L548 272 L574 330 Z" fill="#8d99ae"/>
    <path d="M462 330 L486 290 L528 290 L552 330 Z" fill="#6c7a8d"/>
    <path d="M490 278 L498 168 L528 168 L536 278 Z" fill="#fdf6ec"/>
    <path d="M494 238 L532 238 L534 262 L492 262 Z" fill="#e63946"/>
    <path d="M497 196 L529 196 L530 218 L496 218 Z" fill="#e63946"/>
    <rect x="492" y="146" width="42" height="24" rx="4" fill="#33415c"/>
    <circle cx="513" cy="158" r="8" fill="${b ? "#5a6b84" : "#ffe66d"}"/>
    ${b ? "" : `<path d="M521 150 L588 128 L588 186 L521 166 Z" fill="#ffe66d" opacity="0.35"/>`}
    <path d="M486 148 L513 124 L540 148 Z" fill="#c8553d"/>
    <rect x="504" y="252" width="17" height="26" rx="7" fill="#33415c"/>
  </g>
  <!-- boats -->
  <g>
    <path d="M150 392 L262 392 L240 420 L172 420 Z" fill="#8a5a3b"/>
    <rect x="202" y="316" width="6" height="78" fill="#6b4a2f"/>
    <path d="M212 322 L212 388 L258 388 Z" fill="${b ? "#7b5ea7" : "#fdf6ec"}"/>
    <path d="M198 330 L198 388 L162 388 Z" fill="${b ? "#9d84c4" : "#f4a261"}"/>
    <circle cx="206" cy="404" r="5" fill="#ffd166"/><circle cx="228" cy="404" r="5" fill="#ffd166"/>
  </g>
  <g>
    <path d="M356 404 L442 404 L426 428 L372 428 Z" fill="#3d7a8c"/>
    <rect x="396" y="342" width="5" height="64" fill="#6b4a2f"/>
    <path d="M405 348 L405 400 L438 400 Z" fill="#fdf6ec"/>
    <path d="M392 356 L392 400 L364 400 Z" fill="#e63946"/>
  </g>
  <!-- dock -->
  <rect y="436" width="600" height="84" fill="#a9744f"/>
  ${[452, 472, 492].map(y => `<line x1="0" y1="${y}" x2="600" y2="${y}" stroke="#8a5a3b" stroke-width="3"/>`).join("")}
  ${[70, 190, 310, 430, 540].map(x => `<line x1="${x}" y1="436" x2="${x - 18}" y2="520" stroke="#8a5a3b" stroke-width="3"/>`).join("")}
  <g>
    <rect x="492" y="448" width="52" height="48" rx="4" fill="#c98d54" stroke="#8a5a3b" stroke-width="3"/>
    <path d="M492 472 H544 M518 448 V496" stroke="#8a5a3b" stroke-width="3"/>
    <path d="M518 456 l4.5 9 10 1.4 -7.2 7 1.7 9.9 -9 -4.7 -9 4.7 1.7 -9.9 -7.2 -7 10 -1.4 Z"
          fill="${b ? "#3d9db8" : "#ffd166"}" stroke="#8a5a3b" stroke-width="1.6"/>
    <rect x="446" y="464" width="40" height="36" rx="4" fill="#b07a45" stroke="#8a5a3b" stroke-width="3"/>
    <ellipse cx="312" cy="472" rx="30" ry="12" fill="none" stroke="#d9c39a" stroke-width="6"/>
    <ellipse cx="312" cy="464" rx="22" ry="9" fill="none" stroke="#c9ae7e" stroke-width="5"/>
  </g>
  ${b ? "" : cat(128, 466, 1, "#f4a261")}
  <g>
    <line x1="36" y1="436" x2="36" y2="376" stroke="#33415c" stroke-width="5" stroke-linecap="round"/>
    <circle cx="36" cy="366" r="11" fill="#ffe9a8" stroke="#33415c" stroke-width="3"/>
    <line x1="566" y1="436" x2="566" y2="384" stroke="#33415c" stroke-width="5" stroke-linecap="round"/>
    <circle cx="566" cy="374" r="11" fill="#ffe9a8" stroke="#33415c" stroke-width="3"/>
  </g>`;
}

/* ---------------- Scene 2: Night Market ---------------- */
function market(b) {
  const stall = (x, awning, sign) => `
  <g transform="translate(${x} 0)">
    <rect x="0" y="300" width="150" height="118" fill="#4a3550"/>
    <rect x="-8" y="386" width="166" height="18" rx="4" fill="#7a4a2b"/>
    ${[0, 1, 2, 3, 4].map(i => `<path d="M${-12 + i * 36} 300 L${6 + i * 36} 252 L${24 + i * 36} 300 Z" fill="${i % 2 ? "#fdf3d8" : awning}"/>`).join("")}
    <rect x="42" y="196" width="66" height="34" rx="7" fill="#2b2135" stroke="#ffd166" stroke-width="2.6"/>
    <text x="75" y="220" text-anchor="middle" font-family="Georgia,serif" font-size="19" font-weight="bold" fill="#ffd166">${sign}</text>
    <line x1="56" y1="196" x2="50" y2="168" stroke="#2b2135" stroke-width="2.4"/>
    <line x1="94" y1="196" x2="100" y2="168" stroke="#2b2135" stroke-width="2.4"/>
  </g>`;
  const fruitPile = (x, y, color, leaf) => `
  <g>${[[0, 0], [24, 2], [48, 0], [12, -17], [36, -17], [24, -33]].map(([dx, dy]) =>
    `<circle cx="${x + dx}" cy="${y + dy}" r="14" fill="${color}"/>`).join("")}
    <path d="M${x + 24} ${y - 46} q12 -12 24 -6 q-8 12 -24 6" fill="${leaf}"/></g>`;
  return `
  <defs>
    <linearGradient id="mSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#191436"/><stop offset=".6" stop-color="#33235c"/>
      <stop offset="1" stop-color="#5c2e5e"/></linearGradient>
  </defs>
  <rect width="600" height="520" fill="url(#mSky)"/>
  ${stars(42, 70, 600, 240)}
  ${b
    ? `<circle cx="512" cy="74" r="34" fill="#fdf3d8"/><circle cx="512" cy="74" r="46" fill="#fdf3d8" opacity="0.16"/>
       <circle cx="498" cy="62" r="6" fill="#e8d9b0"/><circle cx="524" cy="86" r="8" fill="#e8d9b0"/>`
    : `<path d="M536 42 A36 36 0 1 0 536 108 A28 28 0 1 1 536 42 Z" fill="#fdf3d8"/>
       <circle cx="512" cy="74" r="48" fill="#fdf3d8" opacity="0.13"/>`}
  <path d="M0 300 L70 236 L140 300 Z M430 300 L510 222 L600 300 Z" fill="#241a42"/>
  <rect x="452" y="252" width="16" height="20" fill="#ffd166" opacity="0.9"/>
  <rect x="52" y="262" width="14" height="18" fill="#ffd166" opacity="0.85"/>
  <!-- lantern strings -->
  <path d="M-10 92 Q150 150 310 96 T610 88" fill="none" stroke="#120e26" stroke-width="3"/>
  <path d="M-10 150 Q180 204 360 156 T610 146" fill="none" stroke="#120e26" stroke-width="3"/>
  ${lantern(70, 128, 0.95, "#ff6b61")}${lantern(168, 140, 0.85, "#ffb13d")}
  ${lantern(300, 128, 1.05, b ? "#4cc9f0" : "#ff8fab")}
  ${lantern(428, 134, 0.85, "#ffd166")}${lantern(528, 118, 0.8, "#ff6b61")}
  ${lantern(118, 196, 0.7, "#ffd166")}${b ? "" : lantern(368, 182, 0.72, "#8ac926")}
  ${lantern(492, 188, 0.7, "#ff8fab")}
  ${stall(28, "#c94f4f", b ? "PIE" : "TEA")}
  ${stall(228, "#2a9d8f", "SPICE")}
  ${stall(428, "#7b5ea7", "SILK")}
  <!-- goods -->
  <g>
    ${[58, 92, 126].map((x, i) => `<path d="M${x} 386 v-26 a10 10 0 0 1 20 0 v26 Z" fill="${["#e63946", "#ffb13d", "#2a9d8f"][i]}"/>
      <rect x="${x + 6}" y="346" width="8" height="8" fill="#3a2a1a"/>`).join("")}
    ${fruitPile(258, 380, b ? "#e63946" : "#ff9f1c", "#2e7d5b")}
    ${fruitPile(338, 380, "#8ac926", "#1e5c46")}
    ${[452, 492, 532].map((x, i) => `<path d="M${x} 330 q16 26 0 56 h-20 q-10 -28 0 -56 Z" fill="${["#ff8fab", "#4cc9f0", "#ffd166"][i]}" opacity="0.92"/>`).join("")}
  </g>
  <!-- owl on the silk stall -->
  ${b ? "" : `<g transform="translate(500 214)">
    <ellipse rx="17" ry="21" fill="#8a5a3b"/><circle cx="-6" cy="-8" r="6.5" fill="#fdf3d8"/>
    <circle cx="6" cy="-8" r="6.5" fill="#fdf3d8"/><circle cx="-6" cy="-8" r="2.8" fill="#20242c"/>
    <circle cx="6" cy="-8" r="2.8" fill="#20242c"/><path d="M-3 -1 L3 -1 L0 4 Z" fill="#ffb13d"/>
    <path d="M-14 -18 l6 6 M14 -18 l-6 6" stroke="#6b4423" stroke-width="4" stroke-linecap="round"/></g>`}
  <!-- shoppers -->
  <g>
    <circle cx="196" cy="428" r="15" fill="#f2c29b"/>
    <path d="M178 422 a18 14 0 0 1 36 0 Z" fill="#2a9d8f"/>
    <path d="M182 444 q14 -8 28 0 l6 52 h-40 Z" fill="#3d5a99"/>
    <rect x="214" y="462" width="24" height="28" rx="4" fill="#c98d54"/>
  </g>
  <g>
    <circle cx="404" cy="434" r="14" fill="#c68863"/>
    <path d="M388 430 a16 13 0 0 1 32 0 Z" fill="#5c2e5e"/>
    <path d="M391 449 q13 -7 26 0 l6 47 h-38 Z" fill="#c94f4f"/>
  </g>
  <g>
    <circle cx="556" cy="424" r="15" fill="#f2c29b"/>
    <path d="M536 418 a20 15 0 0 1 40 0 Z" fill="${b ? "#ffd166" : "#e63946"}"/>
    <rect x="532" y="416" width="48" height="7" rx="3.5" fill="${b ? "#ffb13d" : "#b02334"}"/>
    <path d="M542 440 q14 -8 28 0 l6 56 h-40 Z" fill="#2e7d5b"/>
  </g>
  <rect y="494" width="600" height="26" fill="#241a42"/>
  ${[40, 130, 230, 330, 430, 530].map(x => `<ellipse cx="${x}" cy="507" rx="38" ry="8" fill="#33235c"/>`).join("")}
  ${cat(96, 478, 0.8, "#3a3f4b")}`;
}

/* ---------------- Scene 3: Cabin Picnic ---------------- */
function cabin(b) {
  const flower = (x, y, c) => `<g transform="translate(${x} ${y})">
    ${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-7" rx="4.6" ry="7" fill="${c}" transform="rotate(${a})"/>`).join("")}
    <circle r="3.6" fill="#ffd166"/></g>`;
  const mushroom = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-6" y="0" width="12" height="18" rx="4" fill="#fdf3d8"/>
    <path d="M-20 2 A20 15 0 0 1 20 2 Z" fill="#e63946"/>
    <circle cx="-8" cy="-7" r="3.4" fill="#fff"/><circle cx="7" cy="-10" r="2.8" fill="#fff"/></g>`;
  return `
  <defs>
    <linearGradient id="cSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#8fd0f2"/><stop offset="1" stop-color="#e6f7e9"/></linearGradient>
  </defs>
  <rect width="600" height="520" fill="url(#cSky)"/>
  <circle cx="528" cy="66" r="34" fill="#ffd166"/><circle cx="528" cy="66" r="47" fill="#ffd166" opacity="0.22"/>
  ${cloud(120, 58, 0.8, "#ffffff")}${cloud(330, 44, 0.62, "#ffffff", 0.9)}
  ${bird(240, 104, 0.9, "#33566b")}${bird(282, 84, 0.7, "#33566b")}
  <g transform="translate(168 88) rotate(${b ? 18 : -8})">
    <path d="M0 -30 L24 0 L0 38 L-24 0 Z" fill="${b ? "#7b5ea7" : "#e63946"}"/>
    <path d="M0 -30 L24 0 L0 0 Z" fill="#ffd166"/><path d="M0 38 L-24 0 L0 0 Z" fill="#fdf3d8"/>
    <path d="M0 38 q-14 26 4 44 q16 16 2 34" fill="none" stroke="#33566b" stroke-width="2.4"/>
    <path d="M-6 62 l12 6 l-12 6 Z M2 96 l12 6 l-12 6 Z" fill="#2a9d8f"/>
  </g>
  <path d="M-20 300 L150 150 L300 300 Z" fill="#8fb8c9"/>
  <path d="M108 196 L150 150 L194 196 L168 184 L150 198 L132 184 Z" fill="#ffffff"/>
  <path d="M220 300 L390 168 L560 300 Z" fill="#7aa8bd"/>
  <path d="M352 204 L390 168 L430 204 L406 194 L390 206 L374 194 Z" fill="#ffffff"/>
  <rect y="292" width="600" height="228" fill="#69a85e"/>
  <path d="M0 330 Q200 300 420 326 T600 318 V520 H0 Z" fill="#7fbc6e"/>
  ${pine(52, 330, 1.15)}${pine(118, 352, 0.9, "#17503c", "#256b4e")}${pine(552, 338, 1.05)}
  ${pine(492, 316, 0.75, "#17503c", "#256b4e")}
  <!-- apple tree -->
  <g>
    <path d="M118 392 q6 -60 -4 -104 l16 0 q-4 48 8 104 Z" fill="#6b4423"/>
    <circle cx="84" cy="252" r="44" fill="#2e7d5b"/><circle cx="138" cy="238" r="48" fill="#359168"/>
    <circle cx="112" cy="286" r="42" fill="#2e7d5b"/>
    ${b ? "" : [[78, 238], [118, 222], [150, 258], [96, 282], [136, 292]].map(([x, y]) =>
      `<circle cx="${x}" cy="${y}" r="8" fill="#e63946"/><path d="M${x} ${y - 8} q4 -7 10 -6" stroke="#1e5c46" stroke-width="2.6" fill="none"/>`).join("")}
  </g>
  <!-- cabin -->
  <g>
    <rect x="286" y="300" width="168" height="118" rx="6" fill="#a9744f"/>
    ${[322, 346, 370, 394].map(y => `<line x1="286" y1="${y}" x2="454" y2="${y}" stroke="#8a5a3b" stroke-width="3.4"/>`).join("")}
    <path d="M268 304 L370 232 L472 304 Z" fill="#7a3b2e"/>
    <path d="M268 304 L370 232 L472 304 L452 304 L370 250 L288 304 Z" fill="#8f4636"/>
    <rect x="404" y="238" width="26" height="44" fill="#8d99ae"/>
    ${b ? "" : `<g fill="#ffffff" opacity="0.9">
      <circle cx="417" cy="222" r="11"/><circle cx="428" cy="200" r="14"/>
      <circle cx="444" cy="176" r="17" opacity="0.75"/></g>`}
    <rect x="352" y="348" width="40" height="70" rx="5" fill="#5d4037"/>
    <circle cx="384" cy="386" r="4" fill="#ffd166"/>
    <rect x="302" y="326" width="36" height="36" rx="4" fill="${b ? "#33415c" : "#ffe9a8"}" stroke="#5d4037" stroke-width="4"/>
    <path d="M320 326 V362 M302 344 H338" stroke="#5d4037" stroke-width="3"/>
    <rect x="406" y="326" width="36" height="36" rx="4" fill="#ffe9a8" stroke="#5d4037" stroke-width="4"/>
    <path d="M424 326 V362 M406 344 H442" stroke="#5d4037" stroke-width="3"/>
    <path d="M286 418 h168 l14 16 h-196 Z" fill="#8a5a3b"/>
  </g>
  <!-- pond + picnic -->
  <ellipse cx="520" cy="468" rx="86" ry="34" fill="#4db6d6"/>
  <ellipse cx="492" cy="458" rx="34" ry="9" fill="#a8e2f2" opacity="0.8"/>
  <g>
    <path d="M150 470 L330 446 L366 496 L186 514 Z" fill="${b ? "#2a9d8f" : "#e63946"}"/>
    <path d="M150 470 L330 446 L366 496 L186 514 Z" fill="none" stroke="#fdf3d8" stroke-width="5"/>
    ${[0, 1, 2, 3].map(i => `<path d="M${186 + i * 42} ${465 - i * 5} L${222 + i * 42} ${509 - i * 5}" stroke="rgba(253,243,216,.55)" stroke-width="9"/>`).join("")}
    <rect x="222" y="452" width="52" height="34" rx="6" fill="#c98d54" stroke="#8a5a3b" stroke-width="3"/>
    <path d="M222 466 q26 -24 52 0" fill="none" stroke="#8a5a3b" stroke-width="4"/>
    <circle cx="306" cy="472" r="15" fill="#fdf3d8"/><circle cx="306" cy="472" r="9" fill="#ffb13d"/>
    <circle cx="196" cy="486" r="13" fill="#fdf3d8"/><circle cx="196" cy="486" r="7.5" fill="#e63946"/>
  </g>
  ${b ? "" : `<g transform="translate(500 408)">
    <ellipse cx="0" cy="0" rx="30" ry="19" fill="#b07a45"/>
    <path d="M24 -8 L44 -34 L56 -28 L40 -2 Z" fill="#b07a45"/>
    <circle cx="52" cy="-32" r="12" fill="#c98d54"/>
    <path d="M46 -42 q-8 -18 -20 -20 M46 -42 q2 -18 14 -24" fill="none" stroke="#7a4a2b" stroke-width="4" stroke-linecap="round"/>
    <circle cx="56" cy="-34" r="2.6" fill="#20242c"/><circle cx="63" cy="-27" r="3" fill="#5d4037"/>
    <circle cx="-8" cy="-4" r="4.6" fill="#fdf3d8"/><circle cx="8" cy="4" r="4" fill="#fdf3d8"/>
    <rect x="-22" y="14" width="8" height="34" rx="4" fill="#9a6a3d"/><rect x="14" y="14" width="8" height="34" rx="4" fill="#9a6a3d"/>
    <path d="M-30 -8 q-12 2 -10 16" fill="none" stroke="#fdf3d8" stroke-width="7" stroke-linecap="round"/></g>`}
  ${mushroom(64, 458, 1)}${b ? mushroom(98, 470, 0.85) : ""}
  ${flower(160, 428, "#ff8fab")}${flower(452, 452, "#c77dff")}${flower(44, 500, "#ffffff")}
  ${flower(398, 500, "#ff8fab")}${flower(250, 424, "#ffffff")}
  ${cat(330, 500, 0.72, "#3a3f4b", -1)}`;
}

/* ---------------- Scene 4: Star Observatory ---------------- */
function observatory(b) {
  return `
  <defs>
    <linearGradient id="oSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0b1026"/><stop offset=".65" stop-color="#1d2a52"/>
      <stop offset="1" stop-color="#33477d"/></linearGradient>
  </defs>
  <rect width="600" height="520" fill="url(#oSky)"/>
  ${stars(7, 110, 600, 360)}
  <g transform="translate(150 80)">
    <path d="M0 ${b ? -26 : -15} L6 -6 L${b ? 26 : 15} 0 L6 6 L0 ${b ? 26 : 15} L-6 6 L-${b ? 26 : 15} 0 L-6 -6 Z"
          fill="${b ? "#ffd166" : "#fdf3d8"}"/>
    ${b ? `<circle r="34" fill="#ffd166" opacity="0.18"/>` : ""}
  </g>
  <path d="M60 150 q60 -34 120 -6" fill="none" stroke="#a8e2f2" stroke-width="3" stroke-linecap="round" opacity="0.8"/>
  <circle cx="62" cy="150" r="5" fill="#ffffff"/>
  <!-- ringed planet -->
  <g transform="translate(470 96)">
    <circle r="38" fill="#e5989b"/>
    <path d="M-38 -10 Q0 6 38 -10 L38 4 Q0 20 -38 4 Z" fill="#ffb4a2"/>
    <circle cx="-14" cy="-18" r="8" fill="#d97b82"/><circle cx="16" cy="20" r="6" fill="#d97b82"/>
    ${b ? "" : `<ellipse rx="68" ry="17" fill="none" stroke="#ffd166" stroke-width="8" transform="rotate(-14)"/>
    <ellipse rx="68" ry="17" fill="none" stroke="#ffe9a8" stroke-width="2.6" transform="rotate(-14)"/>`}
  </g>
  <circle cx="330" cy="70" r="17" fill="#fdf3d8"/>
  <circle cx="324" cy="64" r="4" fill="#e8d9b0"/><circle cx="338" cy="78" r="3" fill="#e8d9b0"/>
  <path d="M0 410 Q160 356 330 396 T600 384 V520 H0 Z" fill="#2c3a5e"/>
  <path d="M0 448 Q220 408 600 436 V520 H0 Z" fill="#22304f"/>
  <!-- observatory dome -->
  <g>
    <rect x="196" y="330" width="208" height="104" rx="8" fill="#e8e4d8"/>
    ${[356, 382, 408].map(y => `<line x1="196" y1="${y}" x2="404" y2="${y}" stroke="#c9c2ae" stroke-width="3"/>`).join("")}
    <path d="M188 334 A112 104 0 0 1 412 334 Z" fill="#7fb3d5"/>
    <path d="M188 334 A112 104 0 0 1 412 334" fill="none" stroke="#5b8db0" stroke-width="5"/>
    <path d="M282 238 L318 238 L330 334 L270 334 Z" fill="#16213f"/>
    <g transform="rotate(-32 330 300)">
      <rect x="318" y="284" width="128" height="30" rx="14" fill="${b ? "#e63946" : "#ffd166"}" stroke="#8a5a12" stroke-width="3"/>
      <rect x="430" y="279" width="24" height="40" rx="8" fill="#33415c"/>
      <circle cx="442" cy="299" r="10" fill="#a8e2f2"/>
      <rect x="300" y="290" width="24" height="18" rx="6" fill="#33415c"/>
    </g>
    <line x1="300" y1="150" x2="300" y2="196" stroke="#e8e4d8" stroke-width="4"/>
    <path d="M300 150 L338 160 L300 172 Z" fill="${b ? "#2a9d8f" : "#e63946"}"/>
    <rect x="282" y="382" width="36" height="52" rx="16" fill="#33415c"/>
    <circle cx="310" cy="410" r="3.6" fill="#ffd166"/>
    <rect x="222" y="360" width="30" height="30" rx="5" fill="#ffe9a8" stroke="#8a8570" stroke-width="3.4"/>
    <rect x="350" y="360" width="30" height="30" rx="5" fill="#ffe9a8" stroke="#8a8570" stroke-width="3.4"/>
  </g>
  <!-- rocket -->
  <g transform="translate(104 330)">
    <path d="M0 -104 Q34 -62 34 6 L34 62 L-34 62 L-34 6 Q-34 -62 0 -104 Z" fill="#f4f1e6"/>
    <path d="M0 -104 Q20 -78 28 -44 L-28 -44 Q-20 -78 0 -104 Z" fill="#e63946"/>
    <circle cx="0" cy="-8" r="17" fill="#a8e2f2" stroke="#33415c" stroke-width="4.4"/>
    ${b ? "" : `<circle cx="0" cy="34" r="11" fill="#a8e2f2" stroke="#33415c" stroke-width="3.6"/>`}
    <path d="M-34 30 Q-62 58 -58 92 L-34 76 Z" fill="#e63946"/>
    <path d="M34 30 Q62 58 58 92 L34 76 Z" fill="#e63946"/>
    <rect x="-18" y="62" width="36" height="14" rx="5" fill="#33415c"/>
    <path d="M-12 78 Q0 116 12 78 Q0 90 -12 78" fill="#ffb13d"/>
  </g>
  <!-- robot -->
  <g transform="translate(486 424)">
    <line x1="0" y1="-58" x2="0" y2="-80" stroke="#c9d4e8" stroke-width="4"/>
    <circle cx="0" cy="-86" r="8" fill="${b ? "#4cc9f0" : "#ffd166"}"/>
    ${b ? `<circle cx="-20" cy="-72" r="6" fill="#4cc9f0"/><circle cx="20" cy="-72" r="6" fill="#4cc9f0"/>
          <path d="M0 -58 L-20 -72 M0 -58 L20 -72" stroke="#c9d4e8" stroke-width="3.4"/>` : ""}
    <rect x="-30" y="-60" width="60" height="46" rx="14" fill="#dfe7f5"/>
    <circle cx="-12" cy="-40" r="6" fill="#16213f"/><circle cx="12" cy="-40" r="6" fill="#16213f"/>
    <path d="M-12 -24 Q0 -16 12 -24" fill="none" stroke="#16213f" stroke-width="3.4" stroke-linecap="round"/>
    <rect x="-24" y="-10" width="48" height="42" rx="10" fill="#7fb3d5"/>
    <path d="M0 8 l3.4 7 7.6 1 -5.5 5.3 1.3 7.5 -6.8 -3.6 -6.8 3.6 1.3 -7.5 -5.5 -5.3 7.6 -1 Z" fill="#ffd166"/>
    <path d="M-24 2 Q-46 -8 -50 -30" fill="none" stroke="#c9d4e8" stroke-width="10" stroke-linecap="round"/>
    <path d="M24 2 Q44 10 48 28" fill="none" stroke="#c9d4e8" stroke-width="10" stroke-linecap="round"/>
    <rect x="-18" y="34" width="13" height="26" rx="6" fill="#aebdd6"/>
    <rect x="6" y="34" width="13" height="26" rx="6" fill="#aebdd6"/>
  </g>
  <g>
    <ellipse cx="210" cy="468" rx="44" ry="13" fill="#1a2745"/>
    <ellipse cx="210" cy="464" rx="32" ry="9" fill="#33477d"/>
    ${b ? `<g transform="translate(210 448)">
      <path d="M0 16 V-8" stroke="#2e7d5b" stroke-width="4"/>
      ${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-15" rx="6" ry="10" fill="#ff8fab" transform="rotate(${a})"/>`).join("")}
      <circle cy="-8" r="5" fill="#ffd166"/></g>` : ""}
    <ellipse cx="386" cy="486" rx="36" ry="11" fill="#1a2745"/>
    <path d="M352 492 l18 -22 20 12 16 -18 18 28 Z" fill="#3d5178"/>
  </g>
  ${lantern(428, 372, 0.66, "#ffd166")}`;
}

export const LEVELS = [
  {
    id: "harbor", name: "Harbor Dawn", sub: "lighthouse & boats", seconds: 180, render: harbor,
    diffs: [
      { id: "sun", x: 92, y: 82, r: 52, label: "The sun shrank and turned pink" },
      { id: "bird", x: 410, y: 92, r: 34, label: "A third gull joined the sky" },
      { id: "flag", x: 356, y: 210, r: 38, label: "The red harbour flag vanished" },
      { id: "lamp", x: 513, y: 158, r: 42, label: "The lighthouse lamp went out" },
      { id: "sail", x: 214, y: 354, r: 52, label: "The big sails turned purple" },
      { id: "cat", x: 128, y: 462, r: 46, label: "The dock cat slipped away" },
      { id: "crate", x: 518, y: 470, r: 44, label: "The crate star turned blue" },
    ],
  },
  {
    id: "market", name: "Night Market", sub: "lanterns & stalls", seconds: 180, render: market,
    diffs: [
      { id: "moon", x: 512, y: 74, r: 50, label: "The crescent moon filled out" },
      { id: "lantern", x: 300, y: 128, r: 46, label: "The middle lantern turned blue" },
      { id: "sign", x: 103, y: 213, r: 44, label: "The TEA sign now sells PIE" },
      { id: "banner", x: 368, y: 182, r: 42, label: "A green lantern went missing" },
      { id: "owl", x: 500, y: 214, r: 40, label: "The owl left its rooftop" },
      { id: "fruit", x: 282, y: 362, r: 50, label: "The oranges became apples" },
      { id: "hat", x: 556, y: 412, r: 42, label: "Her red hat turned yellow" },
    ],
  },
  {
    id: "cabin", name: "Cabin Picnic", sub: "pines & blanket", seconds: 180, render: cabin,
    diffs: [
      { id: "kite", x: 168, y: 88, r: 50, label: "The kite turned purple and tilted" },
      { id: "smoke", x: 430, y: 198, r: 48, label: "The chimney smoke stopped" },
      { id: "apples", x: 114, y: 258, r: 58, label: "Every apple left the tree" },
      { id: "window", x: 320, y: 344, r: 40, label: "One cabin window went dark" },
      { id: "deer", x: 512, y: 392, r: 58, label: "The deer wandered off" },
      { id: "blanket", x: 256, y: 478, r: 58, label: "The picnic blanket turned teal" },
      { id: "mushroom", x: 84, y: 462, r: 44, label: "A second mushroom sprouted" },
    ],
  },
  {
    id: "observatory", name: "Star Observatory", sub: "rocket & robot", seconds: 180, render: observatory,
    diffs: [
      { id: "star", x: 150, y: 80, r: 44, label: "One star flared up gold" },
      { id: "planet", x: 470, y: 96, r: 62, label: "The planet lost its ring" },
      { id: "flag", x: 318, y: 160, r: 40, label: "The dome flag turned teal" },
      { id: "scope", x: 392, y: 262, r: 58, label: "The telescope turned red" },
      { id: "rocket", x: 104, y: 364, r: 44, label: "The rocket lost a window" },
      { id: "flower", x: 210, y: 456, r: 44, label: "A flower bloomed in the crater" },
      { id: "robot", x: 486, y: 348, r: 48, label: "The robot grew extra antennae" },
    ],
  },
];

export function sceneSvg(level, side) {
  return `<svg viewBox="0 0 600 520" role="img" aria-label="${level.name} ${side === "a" ? "original" : "twin"} picture" preserveAspectRatio="none">${level.render(side === "b")}</svg>`;
}
