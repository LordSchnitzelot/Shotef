/* The drawings of Scrapbook that are more than a color or a font (scrapbook.css has the rest):
   - the desk under the notebook, painted once;
   - the title of the home screen, in the fat letters that one draws in a notebook, in English and in Hebrew;
   - the pen drawings of the three modes. Every line is drawn three times, never quite the same, and the copies
     are shown in turn, like in a hand-drawn film;
   - the paper plane that brings the tutor's answer. */
const INK = '#2340B0', PAPER = '#FFFDF6';
const $ = s => document.querySelector(s);

/* Numbers that look random but are always the same, so a drawing is the same each time. */
const some = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const wave = (x, seed) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return (some(i + seed * 57) * (1 - u) + some(i + 1 + seed * 57) * u) * 2 - 1; };

/* A line as a hand draws it: a little off everywhere. */
const probe = document.createElementNS('http://www.w3.org/2000/svg', 'path');
const byHand = (d, off, seed) => d.split(/(?=M)/).map((part, k) => {
  probe.setAttribute('d', part);
  const length = probe.getTotalLength(), n = Math.max(2, Math.ceil(length / 5));
  return 'M' + Array.from({ length: n + 1 }, (_, i) => {
    const p = probe.getPointAtLength(length * i / n);
    return `${(p.x + off * (wave(i * .55, seed + k) + .3 * wave(i * 1.7, seed + 9))).toFixed(1)} ${(p.y + off * (wave(i * .5 + 40, seed + k * 3) + .3 * wave(i * 1.6 + 9, seed + 4))).toFixed(1)}`;
  }).join('L');
}).join('');

/* ---------- The three drawings of the home screen, 96 by 88 ---------- */
const BUBBLES = 'M8 10C24 4 44 4 56 10C62 20 60 32 54 38C46 42 34 42 26 41L13 53L17 40C5 36 4 20 8 10ZM46 48C58 42 78 43 87 49C93 57 91 68 85 74L88 84L73 77C60 79 47 77 43 70C40 62 41 53 46 48Z';
const APPLE = 'M48 23C38 12 20 21 25 38C28 53 41 57 48 52C55 57 68 53 71 38C76 21 58 12 48 23Z', CARDS = 'M9 20L44 12L52 47L17 55ZM47 36L85 40L81 77L43 73Z';
const DRAWINGS = {
  /* "hi!" and "היי!" */
  chat: { fill: BUBBLES, color: PAPER, lines: [[BUBBLES, 2.4], ['M22 15L21 32M21 26C24 20 30 21 29 32M36 23L35 32M36.500 17.5L36.500 18M43 15L42 27M41.500 32L41.500 32.5', 2.2], ['M69 55C76 54 80 56 80 58L80 69M70 60L71 69M60 56C63 55 64 57 63 61M52 56C55 55 56 57 55 61M48.500 55L48 64M47.500 68.5L47.500 69', 2.2]] },
  guide: { fill: APPLE, color: '#EE8D7B', lines: [['M5 63C22 55 40 56 48 65C58 56 74 55 91 63L91 78C74 71 58 73 48 81C38 73 22 71 5 78ZM48 65L48 81M15 66C24 63 34 64 41 69M56 69C64 64 74 63 82 66', 2.4], [APPLE, 2.4], ['M48 23C47 16 49 11 53 7M54 15C60 6 68 8 71 10C67 18 59 19 54 15Z', 2.4], ['M33 27C29 32 30 38 32 42M57 27L52 47M61 27L56 47M65 28L60 46', 1.5]] },
  /* A card with A, a card with א, and arrows both ways. */
  drills: { fill: CARDS, color: PAPER, lines: [[CARDS, 2.4], ['M58 15C72 10 84 18 83 31M83 31L75 24M83 31L89 23M34 75C21 79 11 72 11 62M11 62L4 69M11 62L18 69', 2.4], ['M24 43L29 21L39 39M26 34L36 32', 3], ['M55 47L74 67M72 47C74 54 71 57 65 57M58 51C57 57 56 61 57 66', 3]] },
};
const drawing = ({ fill, color, lines }) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 288 88" fill="none" stroke="${INK}" stroke-linecap="round" stroke-linejoin="round">${[0, 1, 2].map(copy =>
  `<g transform="translate(${copy * 96})"><path d="${fill}" fill="${color}" stroke="none"/>${lines.map(([d, width], i) => `<path d="${byHand(d, .7, copy * 5 + i + 1)}" stroke-width="${width}"/><path d="${byHand(d, 1, copy * 5 + i + 30)}" stroke-width="${width * .55}"/>`).join('')}</g>`).join('')}</svg>`)}")`;

/* ---------- The title ---------- */
/* The bone of every letter of the app's name (app.title, strings.js), about 76 by 100: where its strokes go, and its
   width when that is not 70. A letter that is not here would be left out: another name needs its letters drawn. */
const BONES = {
  F: 'M68 8C48 4 30 8 13 6C15 38 11 66 14 97M14 51C30 47 42 50 57 48', L: 'M14 4C11 36 15 64 11 94C32 96 50 91 66 94', U: 'M10 4C8 28 8 48 10 66C15 104 61 104 66 64C68 44 66 26 69 4',
  E: 'M66 8C46 4 28 6 12 6C14 38 10 66 12 94C32 96 50 92 68 94M13 50C30 48 44 50 57 48', N: 'M8 96C10 60 8 30 12 4C34 34 50 66 68 94C70 62 66 34 70 2', T: 'M5 9C28 4 50 10 72 6M39 9C36 40 41 66 37 97',
  ש: 'M-10 8C-9 40 -5 70 5 91C27 96 49 95 66 91C80 74 84 40 85 6M38 8C40 36 35 60 20 84', ו: 'M19 13C34 6 49 10 48 28C50 50 46 72 47 95',
  ט: 'M42 23C46 3 76 2 77 38C79 74 66 94 39 94C10 94 0 76 1 46C2 30 1 18 0 5', ף: 'M31 50C15 54 4 42 7 27C12 4 44 2 57 14C69 25 65 50 65 68C66 86 63 100 64 112',
  '+': 'M39 22C36 42 40 60 37 80M9 52C28 49 48 54 67 50',
};
const WIDTHS = { L: 64, U: 78, ש: 108, ו: 56, ט: 98, ף: 84 }, COLORS = ['#FFFDF5', '#BFE3DB', '#FFC9B8', '#FBE08D']; // the first letter is white, and the others take turns
/* Each letter is drawn seven times: its bone thick in blue and thinner in a color, over three shadows. The shadows
   fall to the right, and the next letter there covers them. So in Hebrew the last letter is drawn first. */
function title(word) {
  const letters = [...word.toUpperCase()].filter(c => BONES[c]), rtl = /[א-ת]/.test(word);
  if (letters.length < 2) return '';
  const wide = letters.reduce((sum, c) => sum + (WIDTHS[c] || 70), 0), size = Math.min(.74, 286 / wide - .02), step = (300 - wide * size) / letters.length;
  let at = 18;
  const drawn = letters.map((c, i) => {
    const width = (WIDTHS[c] || 70) * size, x = at + width / 2; at += width + step;
    const line = (move, thick, color, seed) => `<path d="${byHand(BONES[c], .7, seed)}" transform="translate(${move} ${move * 1.2})" stroke="${color}" stroke-width="${thick}"/>`;
    return `<g class="ch" style="--i:${i}"><g transform="translate(${(rtl ? 336 - x : x).toFixed(1)} ${(58 + 8 * Math.sin(i * 1.9 + .5)).toFixed(1)}) rotate(${[-9, 6, -4, 8, -7, 5, -6, 9][i % 8] * (rtl ? .7 : 1)}) scale(${(size + .03 * some(i)).toFixed(2)}) translate(-38 -50)">${line(10, 30, INK, i)}${line(10, 24, '#FBF8EC', i)}${line(7, 28, INK, i)}${line(7, 23, '#8FA3E0', i)}${line(4, 29, INK, i)}${line(4, 24, '#FBF8EC', i)}${line(0, 32, INK, i)}${line(0, 25, COLORS[i && (i - 1) % 3 + 1], i)}</g></g>`;
  });
  return `<svg class="fat" viewBox="0 0 336 118" fill="none" stroke-linecap="round" stroke-linejoin="round">${(rtl ? drawn.reverse() : drawn).join('')}</svg>`;
}

/* ---------- The desk ---------- */
function paintDesk(canvas) {
  const W = canvas.width = 1200, H = canvas.height = 1000, c = canvas.getContext('2d');
  const knots = [[60, 300, 54], [1090, 640, 70], [640, 940, 44], [330, 60, 38]];
  c.fillStyle = '#B9814A'; c.fillRect(0, 0, W, H);
  /* The grain goes across, and around the knots. */
  for (let i = 0; i < 145; i++) {
    const y0 = i * 7.6 - 40;
    c.beginPath();
    for (let x = -10; x <= W + 10; x += 14) {
      let y = y0 + 5 * Math.sin(x * .006 + i * .22) + 2.4 * wave(x / 60, i);
      for (const [kx, ky, r] of knots) { const dx = (x - kx) / (r * 2.1), dy = (y0 - ky) / (r * 1.9); y += Math.sign(y0 - ky || 1) * r * .62 * Math.exp(-dx * dx - dy * dy); }
      c.lineTo(x, y);
    }
    c.strokeStyle = i % 5 ? '#8A5527' : '#DCA76C'; c.globalAlpha = .14 + .3 * some(i * 3); c.lineWidth = .8 + 2.6 * some(i * 7) ** 2; c.stroke();
  }
  c.strokeStyle = '#6E411B'; c.lineWidth = 1.6; c.globalAlpha = .3;
  for (const [x, y, r] of knots) for (let k = 0; k < 5; k++) { c.beginPath(); c.ellipse(x, y, r * (.1 + k * .1), r * (.06 + k * .062), .1, 0, 7); c.stroke(); }
}

export function enter(scene) {
  const root = document.documentElement, chat = $('#chat'), sky = $('#shore'), name = $('#title');
  scene.innerHTML = '<canvas class="desk"></canvas>';
  paintDesk(scene.firstChild);
  for (const [k, d] of Object.entries(DRAWINGS)) root.style.setProperty(`--d-${k}`, drawing(d));

  /* The title follows the language of the interface. */
  let word = '';
  const write = () => {
    if (document.body.dataset.view !== 'home' || word === name.textContent) return;
    word = name.textContent;
    const old = scene.querySelector('.fat'); if (old) old.remove();
    scene.insertAdjacentHTML('beforeend', title(word));
  };
  const renamed = new MutationObserver(write);
  renamed.observe(name, { childList: true, characterData: true, subtree: true });
  write();

  /* The tutor's answer flies in as a paper plane, and unfolds where it lands (scrapbook.css, unfold). */
  const arrived = new MutationObserver(changes => {
    const note = changes.flatMap(m => [...m.addedNodes]).find(n => n.classList && n.classList.contains('tutor'));
    if (!note || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    requestAnimationFrame(() => {
      const plane = document.createElement('i'), box = sky.getBoundingClientRect(), at = note.offsetTop - chat.scrollTop;
      plane.className = 'plane';
      plane.style.cssText = `left:${note.offsetLeft + 20}px;top:${Math.max(-20, Math.min(box.height - 220, at + 10))}px`;
      plane.onanimationend = () => plane.remove();
      sky.append(plane);
    });
  });
  arrived.observe(chat, { childList: true });
  return () => {
    renamed.disconnect(); arrived.disconnect(); sky.replaceChildren();
    for (const k of Object.keys(DRAWINGS)) root.style.removeProperty(`--d-${k}`);
  };
}
