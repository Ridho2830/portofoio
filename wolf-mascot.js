/**
 * LYCAN-01 // Cute Chibi Pixel Cyber Wolf — Roaming & Idle Companion Engine
 * Renders crisp transparent pixel-art sprites on Canvas:
 * - Walks autonomously across the bottom of the screen, pauses to idle/blink, curls up to nap (zZz)
 * - Click to pet (happy bounce + smiling ^ ^ visor eyes + pixel heart + cute yip + speech bubble)
 * - Double-click to toggle Follow Cursor vs Free Roam mode (updates ROAM / FOLLOW badge)
 * - Syncs an animated cute chibi portrait inside the Hero LCD Codec Box (#hero-wolf-canvas)
 */

(function () {
  'use strict';

  const PALETTE = {
    '.': null,
    K: '#0e1118', // crisp dark outline
    W: '#edf4fc', // fluffy white cheeks, chest, paws, tail tip
    G: '#94a3b8', // soft silver-blue wolf fur
    D: '#64748b', // fur shading
    P: '#f48fb1', // cute pink inner ears
    C: '#62e89b', // glowing mint cyber visor
    L: '#c8ffe0', // bright visor highlight
    B: '#262c3a', // dark cyber visor band & collar
    M: '#e04372', // crimson-magenta collar LED & heart
    Z: '#68d5ff'  // sleepy floating Zzz
  };

  // 22x18 Cute Chibi Cyber Wolf (facing RIGHT)
  const FRAMES = {
    idle1: [
      '......................',
      '.....KK.....KK........',
      '....KGGK...KGGK.......',
      '....KGPK...KGPK.......',
      '....KGGKKKKKGGK.......',
      '...KGGGGGGGGGGGK......',
      '...KGGGBBBBBBBBKK.....',
      '..KGGGBCLCCCLCCBK.....',
      '..KWWGBCKCCCKCCCK.....',
      '..KWWWWBCCCCCCCCK.....',
      '...KWWWWWWKKWWWK......',
      '.KK..KKBBBMBBBK.......',
      'KWWK.KGGWWWWGGK.......',
      'KWGKKGGGWWWWGGK.......',
      '.KGGKGGGGGGGGGK.......',
      '....KGGK...KGGK.......',
      '....KWWK...KWWK.......',
      '.....KK.....KK........'
    ],
    idle2: [
      '......................',
      '......................',
      '.....KK.....KK........',
      '....KGGK...KGGK.......',
      '....KGPK...KGPK.......',
      '....KGGKKKKKGGK.......',
      '...KGGGGGGGGGGGK......',
      '...KGGGBBBBBBBBKK.....',
      '..KGGGBCLCCCLCCBK.....',
      '..KWWGBCKCCCKCCCK.....',
      '..KWWWWBCCCCCCCCK.....',
      'KK.KWWWWWWKKWWWK......',
      'WWK..KKBBBMBBBK.......',
      'KGGKKGGWWWWGGK........',
      '.KGGKGGGGGGGGGK.......',
      '....KGGK...KGGK.......',
      '....KWWK...KWWK.......',
      '.....KK.....KK........'
    ],
    blink: [
      '......................',
      '.....KK.....KK........',
      '....KGGK...KGGK.......',
      '....KGPK...KGPK.......',
      '....KGGKKKKKGGK.......',
      '...KGGGGGGGGGGGK......',
      '...KGGGBBBBBBBBKK.....',
      '..KGGGBCCCCCCCCBK.....',
      '..KWWGBKKKKKKKKCK.....',
      '..KWWWWBCCCCCCCCK.....',
      '...KWWWWWWKKWWWK......',
      '.KK..KKBBBMBBBK.......',
      'KWWK.KGGWWWWGGK.......',
      'KWGKKGGGWWWWGGK.......',
      '.KGGKGGGGGGGGGK.......',
      '....KGGK...KGGK.......',
      '....KWWK...KWWK.......',
      '.....KK.....KK........'
    ],
    walk1: [
      '......................',
      '.....KK.....KK........',
      '....KGGK...KGGK.......',
      '....KGPK...KGPK.......',
      '....KGGKKKKKGGK.......',
      '...KGGGGGGGGGGGK......',
      '...KGGGBBBBBBBBKK.....',
      '..KGGGBCLCCCLCCBK.....',
      '..KWWGBCKCCCKCCCK.....',
      '..KWWWWBCCCCCCCCK.....',
      '...KWWWWWWKKWWWK......',
      'KK...KKBBBMBBBK.......',
      'KWWK.KGGWWWWGGK.......',
      '.KGGKGGGWWWWGGK.......',
      '..KGGGGGGGGGGGK.......',
      '...KGGK.....KGGK......',
      '..KWWK.......KWWK.....',
      '...KK.........KK......'
    ],
    walk2: [
      '......................',
      '......................',
      '.....KK.....KK........',
      '....KGGK...KGGK.......',
      '....KGPK...KGPK.......',
      '....KGGKKKKKGGK.......',
      '...KGGGGGGGGGGGK......',
      '...KGGGBBBBBBBBKK.....',
      '..KGGGBCLCCCLCCBK.....',
      '..KWWGBCKCCCKCCCK.....',
      '..KWWWWBCCCCCCCCK.....',
      '.KKKWWWWWWKKWWWK......',
      'KWWK.KKBBBMBBBK.......',
      'KWGKKGGWWWWGGK........',
      '.KGGKGGGGGGGGGK.......',
      '.....KGGK.KGGK........',
      '.....KWWK.KWWK........',
      '......KK...KK.........'
    ],
    happy: [
      '............MM.MM.....',
      '.....KK....MMMMMMM....',
      '....KGGK...KGGMMM.....',
      '....KGPK...KGP.M......',
      '....KGGKKKKKGGK.......',
      '...KGGGGGGGGGGGK......',
      '...KGGGBBBBBBBBKK.....',
      '..KGGGBCKCCCKCCBK.....',
      '..KWWGBKCKCKCKCCK.....',
      '..KWWWWBCCCCCCCCK.....',
      'KK.KWWWWWWKKWWWK......',
      'KWWK.KKBBBMBBBK.......',
      '.KGGKGGWWWWGGK........',
      '..KGGGGGGGGGGGK.......',
      '...KGGK....KGGK.......',
      '...KWWK....KWWK.......',
      '....KK......KK........',
      '......................'
    ],
    sleep1: [
      '................ZZZ...',
      '.................Z....',
      '................ZZZ...',
      '.............Z........',
      '......................',
      '......................',
      '......................',
      '......KK.....KK.......',
      '.....KGGK...KGGK......',
      '.....KGPK...KGPK......',
      '.....KGGKKKKKGGK......',
      '....KGGGGGGGGGGGK.....',
      '.KK.KGGGBBBBBBBBKK....',
      'KWWKKWWGBCCCCCCCCK....',
      'KWGKKWWWBKKKKKKKKK....',
      '.KGGGGWWWWWWBBBMBK....',
      '..KWWWWGGGGGGGGWWK....',
      '...KKKKKKKKKKKKKK.....'
    ],
    sleep2: [
      '......................',
      '.................ZZZ..',
      '..................Z...',
      '.................ZZZ..',
      '..............Z.......',
      '......................',
      '......................',
      '......KK.....KK.......',
      '.....KGGK...KGGK......',
      '.....KGPK...KGPK......',
      '.....KGGKKKKKGGK......',
      '....KGGGGGGGGGGGK.....',
      'KK..KGGGBBBBBBBBKK....',
      'KWWKKWWGBCCCCCCCCK....',
      'KWGKKWWWBKKKKKKKKK....',
      '.KGGGGWWWWWWBBBMBK....',
      '..KWWWWGGGGGGGGWWK....',
      '...KKKKKKKKKKKKKK.....'
    ]
  };

  function drawFrame(ctx, frameName, scale, flipLeft, offsetY = 0) {
    const grid = FRAMES[frameName] || FRAMES.idle1;
    const rows = grid.length;
    const cols = grid[0].length;
    const ox = Math.floor((ctx.canvas.width - cols * scale) / 2);
    const oy = Math.floor(ctx.canvas.height - rows * scale) + offsetY;

    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    ctx.save();
    if (flipLeft) {
      ctx.translate(ctx.canvas.width, 0);
      ctx.scale(-1, 1);
    }
    for (let r = 0; r < rows; r++) {
      const line = grid[r];
      for (let c = 0; c < cols; c++) {
        const color = PALETTE[line[c]];
        if (!color) continue;
        ctx.fillStyle = color;
        ctx.fillRect(ox + c * scale, oy + r * scale, scale, scale);
      }
    }
    ctx.restore();
  }

  window.initCyberWolfPet = function initCyberWolfPet(options = {}) {
    const playCuteBark = typeof options.playCuteBark === 'function' ? options.playCuteBark : () => {};
    const onSpeak = typeof options.onSpeak === 'function' ? options.onSpeak : () => {};
    const onVisibilityChange =
      typeof options.onVisibilityChange === 'function' ? options.onVisibilityChange : () => {};

    // 1. Hero LCD Codec Mini Animated Wolf
    const heroCanvas = document.getElementById('hero-wolf-canvas');
    let heroCtx = null;
    let heroHappyUntil = 0;
    let heroTick = 0;

    if (heroCanvas) {
      heroCanvas.width = 66;
      heroCanvas.height = 54;
      heroCtx = heroCanvas.getContext('2d');
      if (heroCtx) heroCtx.imageSmoothingEnabled = false;
    }

    function renderHeroWolf() {
      if (!heroCtx) return;
      heroTick++;
      const now = Date.now();
      let frame = 'idle1';
      if (now < heroHappyUntil) frame = 'happy';
      else if (heroTick % 17 === 0) frame = 'blink';
      else if (heroTick % 2 === 1) frame = 'idle2';
      drawFrame(heroCtx, frame, 3, false, 0);
    }

    if (heroCtx) {
      renderHeroWolf();
      setInterval(renderHeroWolf, 340);
    }

    // 2. Live Roaming Wolf Pet at Bottom of Viewport
    const stage = document.getElementById('wolf-pet');
    const spriteBtn = document.getElementById('wolf-sprite-btn');
    const canvas = document.getElementById('wolf-canvas');
    const bubble = document.getElementById('wolf-bubble');
    const bubbleText = document.getElementById('wolf-bubble-text');
    const modeChip = document.getElementById('wolf-mode-chip');
    const reducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!stage || !canvas) return null;

    canvas.width = 72;
    canvas.height = 66;
    const ctx = canvas.getContext('2d');
    if (ctx) ctx.imageSmoothingEnabled = false;

    const QUIPS = [
      'Awoo~ ^-^ Klik cartridge proyek di atas buat liat & download filenya!',
      'Hehe, lagi jalan-jalan patroli cari bug... aman semua bro!',
      'Double-click aku kalau mau aku ikutin kursor kamu~',
      'Keren kan portofolio Rafly? Cobain tombol D-Pad konsolnya juga!',
      'Klik tombol Download Center buat unduh Project Dossier (.md) ya~',
      'Lagi santai di bawah layar. Elus aku lagi kalau bosen ^-^'
    ];
    let quipIdx = 0;

    const pet = {
      x: Math.min(130, Math.max(24, window.innerWidth * 0.14)),
      targetX: Math.min(380, Math.max(120, window.innerWidth * 0.42)),
      facingLeft: false,
      state: reducedMotion ? 'idle' : 'walk', // 'walk' | 'idle' | 'happy' | 'sleep'
      stateUntil: Date.now() + 4500,
      idleStreak: 0,
      followMouse: false,
      mouseX: 220,
      visible: localStorage.getItem('rafly_wolf_visible') !== 'false',
      hopUntil: 0,
      frameTick: 0,
      lastFrameTime: 0,
      bubbleTimer: null
    };

    function updateModeChip() {
      if (modeChip) modeChip.textContent = pet.followMouse ? 'FOLLOW' : 'ROAM';
    }
    updateModeChip();

    function applyVisibility(vis) {
      pet.visible = vis;
      stage.hidden = !vis;
      localStorage.setItem('rafly_wolf_visible', String(vis));
      onVisibilityChange(vis);
    }
    applyVisibility(pet.visible);

    function say(text, duration = 4000, withBark = false) {
      if (!pet.visible) applyVisibility(true);
      clearTimeout(pet.bubbleTimer);
      if (bubble && bubbleText) {
        bubbleText.textContent = text;
        bubble.hidden = false;
        bubble.classList.toggle('align-right', pet.x > window.innerWidth - 270);
      }
      pet.state = 'happy';
      pet.stateUntil = Date.now() + 1450;
      pet.hopUntil = Date.now() + 420;
      pet.idleStreak = 0;
      heroHappyUntil = Date.now() + 1600;
      renderHeroWolf();
      if (withBark) playCuteBark();
      onSpeak(text);

      pet.bubbleTimer = setTimeout(() => {
        if (bubble) bubble.hidden = true;
      }, duration);
    }

    function petWolf() {
      const msg = QUIPS[quipIdx % QUIPS.length];
      quipIdx += 1;
      say(msg, 4200, true);
    }

    function pickNextState() {
      if (reducedMotion) {
        pet.state = 'idle';
        pet.stateUntil = Date.now() + 5000;
        return;
      }

      const margin = 24;
      const maxX = Math.max(margin + 40, window.innerWidth - 72 - margin);

      if (pet.followMouse) {
        pet.state = 'walk';
        pet.stateUntil = Date.now() + 3500;
        return;
      }

      const r = Math.random();
      if (pet.state === 'walk') {
        pet.state = 'idle';
        pet.idleStreak += 1;
        pet.stateUntil = Date.now() + 2600 + Math.random() * 2400;
      } else if (pet.state === 'idle' && pet.idleStreak >= 2 && r < 0.42) {
        pet.state = 'sleep';
        pet.idleStreak = 0;
        pet.stateUntil = Date.now() + 6200 + Math.random() * 3500;
      } else {
        pet.state = 'walk';
        let nextX = margin + Math.random() * (maxX - margin);
        if (Math.abs(nextX - pet.x) < 110) {
          nextX = pet.x + (pet.x < maxX / 2 ? 180 : -180);
        }
        pet.targetX = Math.max(margin, Math.min(maxX, nextX));
        pet.facingLeft = pet.targetX < pet.x;
        pet.stateUntil = Date.now() + 6500;
      }
    }

    function loop(ts) {
      if (pet.visible && ctx) {
        const now = Date.now();
        const maxX = Math.max(24, window.innerWidth - 72 - 20);
        pet.x = Math.max(16, Math.min(maxX, pet.x));

        if (!reducedMotion && pet.state === 'walk') {
          const dest = pet.followMouse
            ? Math.max(16, Math.min(maxX, pet.mouseX - 36))
            : pet.targetX;
          const dx = dest - pet.x;
          const speed = pet.followMouse ? 2.2 : 1.15;

          if (Math.abs(dx) <= 4) {
            if (pet.followMouse) {
              pet.state = 'idle';
              pet.stateUntil = now + 1000;
            } else {
              pickNextState();
            }
          } else {
            pet.facingLeft = dx < 0;
            pet.x += Math.sign(dx) * Math.min(speed, Math.abs(dx));
          }
        } else if (
          pet.followMouse &&
          pet.state === 'idle' &&
          Math.abs(pet.mouseX - 36 - pet.x) > 52
        ) {
          pet.state = 'walk';
        }

        if (now >= pet.stateUntil && (!pet.followMouse || pet.state === 'happy')) {
          pickNextState();
        }

        stage.style.transform = `translate3d(${Math.round(pet.x)}px, 0, 0)`;

        const stepMs =
          pet.state === 'walk'
            ? 165
            : pet.state === 'sleep'
              ? 520
              : pet.state === 'happy'
                ? 180
                : 340;

        if (ts - pet.lastFrameTime >= stepMs || now < pet.hopUntil) {
          if (ts - pet.lastFrameTime >= stepMs) {
            pet.lastFrameTime = ts;
            pet.frameTick++;
          }

          let frame = 'idle1';
          if (pet.state === 'walk') frame = pet.frameTick % 2 === 0 ? 'walk1' : 'walk2';
          else if (pet.state === 'happy') frame = 'happy';
          else if (pet.state === 'sleep') frame = pet.frameTick % 2 === 0 ? 'sleep1' : 'sleep2';
          else frame = pet.frameTick % 14 === 0 ? 'blink' : pet.frameTick % 2 === 0 ? 'idle1' : 'idle2';

          let hopY = 0;
          if (now < pet.hopUntil) {
            const p = 1 - (pet.hopUntil - now) / 420;
            hopY = -Math.round(Math.sin(p * Math.PI) * 10);
          }

          drawFrame(ctx, frame, 3, pet.facingLeft, hopY);
        }
      }

      requestAnimationFrame(loop);
    }

    drawFrame(ctx, 'idle1', 3, false, 0);
    requestAnimationFrame(loop);

    document.addEventListener(
      'mousemove',
      (e) => {
        pet.mouseX = e.clientX;
      },
      { passive: true }
    );

    if (spriteBtn) {
      let clickTimer = null;
      spriteBtn.addEventListener('click', () => {
        clearTimeout(clickTimer);
        clickTimer = setTimeout(() => petWolf(), 180);
      });

      spriteBtn.addEventListener('dblclick', (e) => {
        e.preventDefault();
        clearTimeout(clickTimer);
        pet.followMouse = !pet.followMouse;
        updateModeChip();
        say(
          pet.followMouse
            ? 'Mode FOLLOW aktif! Aku ikutin kursor kamu ya~ ^-^'
            : 'Mode ROAM aktif! Aku jalan-jalan santai lagi~',
          3600,
          true
        );
      });
    }

    // Friendly greeting shortly after page load
    setTimeout(() => {
      if (pet.visible && bubble && bubble.hidden) {
        if (bubbleText) {
          bubbleText.textContent = 'Halo bro! Aku LYCAN-01, klik aku atau double-click biar ikut kursor~';
          bubble.hidden = false;
          pet.bubbleTimer = setTimeout(() => {
            bubble.hidden = true;
          }, 4200);
        }
      }
    }, 900);

    return {
      say,
      pet: petWolf,
      setVisible: applyVisibility,
      isVisible: () => pet.visible
    };
  };
})();
