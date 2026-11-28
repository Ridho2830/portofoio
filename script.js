/**
 * RAFLY.OS // Handheld DevKit Portfolio Engine
 * Features:
 * - 8-Bit Web Audio Synthesizer (SFX Toggle)
 * - DMG Light / Midnight Graphite Shell Switcher + CRT Scanline Toggle
 * - Interactive LCD Tabs, 7-Pose Portrait Switcher & Working D-Pad / A-B Hardware Controls
 * - Tactile Project Cartridge Bay + All-6 Grid Mode
 * - Project Download Engine (Auto-detects local files in downloads/, supports external URLs,
 *   and always provides working Project Brief .md & Full Catalog downloads with Blob fallback)
 * - Category Filters (Skills & Achievements) + Retro OS Inspector Lightbox
 */

(function () {
  'use strict';

  const PROJECTS = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];

  // ==================== 1. Web Audio 8-Bit Synth ====================
  let audioCtx = null;
  let sfxEnabled = localStorage.getItem('rafly_sfx') !== 'false';

  function ensureAudio() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
  }

  function tone(freq, type = 'square', duration = 0.06, vol = 0.05) {
    if (!sfxEnabled) return;
    try {
      ensureAudio();
      if (!audioCtx) return;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(vol, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (_) {
      // Ignore autoplay errors
    }
  }

  const SFX = {
    tap: () => tone(520, 'square', 0.04, 0.045),
    snap: () => {
      tone(340, 'triangle', 0.05, 0.06);
      setTimeout(() => tone(640, 'square', 0.07, 0.05), 45);
    },
    confirm: () => {
      tone(523.25, 'square', 0.05, 0.05);
      setTimeout(() => tone(783.99, 'square', 0.08, 0.05), 55);
    },
    download: () => {
      tone(440, 'triangle', 0.05, 0.055);
      setTimeout(() => tone(587.33, 'square', 0.05, 0.055), 55);
      setTimeout(() => tone(880, 'square', 0.09, 0.055), 115);
    },
    howl: () => {
      // 8-bit Cyber Werewolf synth howl glide
      if (!sfxEnabled) return;
      try {
        ensureAudio();
        if (!audioCtx) return;
        const now = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(240, now);
        osc.frequency.exponentialRampToValueAtTime(620, now + 0.14);
        osc.frequency.exponentialRampToValueAtTime(540, now + 0.28);
        osc.frequency.exponentialRampToValueAtTime(310, now + 0.42);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.44);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.45);
      } catch (_) {}
    },
    close: () => {
      tone(480, 'square', 0.04, 0.045);
      setTimeout(() => tone(310, 'square', 0.06, 0.045), 40);
    }
  };

  // ==================== 2. Hardware Switches & Live Clock ====================
  const sfxToggle = document.getElementById('sfx-toggle');
  const crtToggle = document.getElementById('crt-toggle');
  const crtOverlay = document.getElementById('crt-overlay');
  const mascotPingNav = document.getElementById('mascot-ping-nav');
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  const osClock = document.getElementById('os-clock');

  function syncSfxUI() {
    if (!sfxToggle) return;
    sfxToggle.setAttribute('aria-pressed', String(sfxEnabled));
    const led = sfxToggle.querySelector('.switch-led');
    if (led) led.classList.toggle('on', sfxEnabled);
  }
  syncSfxUI();

  if (sfxToggle) {
    sfxToggle.addEventListener('click', () => {
      sfxEnabled = !sfxEnabled;
      localStorage.setItem('rafly_sfx', String(sfxEnabled));
      syncSfxUI();
      if (sfxEnabled) SFX.confirm();
    });
  }

  let crtEnabled = localStorage.getItem('rafly_crt') === 'true';
  function syncCrtUI() {
    if (crtOverlay) crtOverlay.style.display = crtEnabled ? 'block' : 'none';
    if (!crtToggle) return;
    crtToggle.setAttribute('aria-pressed', String(crtEnabled));
    const led = crtToggle.querySelector('.switch-led');
    if (led) led.classList.toggle('on', crtEnabled);
  }
  syncCrtUI();

  if (crtToggle) {
    crtToggle.addEventListener('click', () => {
      crtEnabled = !crtEnabled;
      localStorage.setItem('rafly_crt', String(crtEnabled));
      syncCrtUI();
      SFX.tap();
    });
  }

  // ==================== 2B. Cyber Werewolf Mascot (LYCAN-01) ====================
  const wolfDock = document.getElementById('wolf-dock');
  const wolfDockToggle = document.getElementById('wolf-dock-toggle');
  const wolfPetBtn = document.getElementById('wolf-pet-btn');
  const wolfHowlBtn = document.getElementById('wolf-howl-btn');
  const wolfDlShortcut = document.getElementById('wolf-dl-shortcut');
  const wolfSpeech = document.getElementById('wolf-speech');
  const heroWolfBtn = document.getElementById('hero-wolf-btn');

  const WOLF_QUIPS = [
    'LYCAN-01 siaga! Semua 6 cartridge proyek siap dipasang dan diunduh.',
    'Visor hijau aktif — tidak ada bug terdeteksi di sektor ini, bro.',
    'Coba klik cartridge ASAK AR atau LaptoWise buat cek detail & paket unduhannya!',
    'Mode malam penuh terkunci. Mata aman buat jelajah kode tengah malam.',
    'Awooo-01! Tekan tombol Download buat ambil Project Dossier (.md) atau katalog lengkap.'
  ];
  let wolfQuipIdx = 0;

  function pulseWolfAvatars() {
    [heroWolfBtn, wolfPetBtn].forEach((el) => {
      if (!el) return;
      el.classList.remove('wolf-pulse');
      void el.offsetWidth;
      el.classList.add('wolf-pulse');
      setTimeout(() => el.classList.remove('wolf-pulse'), 500);
    });
  }

  function wolfSpeak(text, withHowl = false) {
    if (wolfSpeech) wolfSpeech.textContent = text;
    pulseWolfAvatars();
    if (withHowl) SFX.howl();
  }

  function setWolfCollapsed(collapsed) {
    if (!wolfDock || !wolfDockToggle) return;
    wolfDock.classList.toggle('collapsed', collapsed);
    wolfDockToggle.textContent = collapsed ? '+' : '−';
    wolfDockToggle.setAttribute('aria-expanded', String(!collapsed));
    localStorage.setItem('rafly_wolf_collapsed', String(collapsed));
  }

  const savedWolfCollapsed =
    localStorage.getItem('rafly_wolf_collapsed') !== null
      ? localStorage.getItem('rafly_wolf_collapsed') === 'true'
      : window.innerWidth <= 768;
  setWolfCollapsed(savedWolfCollapsed);

  function triggerWolfGreeting() {
    if (wolfDock && wolfDock.classList.contains('collapsed')) {
      setWolfCollapsed(false);
    }
    const line = WOLF_QUIPS[wolfQuipIdx % WOLF_QUIPS.length];
    wolfQuipIdx += 1;
    wolfSpeak(line, true);
    if (lcdReadoutText) lcdReadoutText.textContent = line;
  }

  if (wolfDockToggle) {
    wolfDockToggle.addEventListener('click', () => {
      const next = !wolfDock.classList.contains('collapsed');
      setWolfCollapsed(next);
      SFX.tap();
    });
  }

  if (wolfPetBtn) wolfPetBtn.addEventListener('click', triggerWolfGreeting);
  if (wolfHowlBtn) wolfHowlBtn.addEventListener('click', triggerWolfGreeting);
  if (heroWolfBtn) heroWolfBtn.addEventListener('click', triggerWolfGreeting);
  if (mascotPingNav) mascotPingNav.addEventListener('click', triggerWolfGreeting);
  if (wolfDlShortcut) wolfDlShortcut.addEventListener('click', () => openDownloadCenter(null));

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      const open = navMenu.classList.toggle('mobile-open');
      menuToggle.setAttribute('aria-expanded', String(open));
      SFX.tap();
    });
  }

  function updateClock() {
    if (!osClock) return;
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    osClock.textContent = `${hh}:${mm}`;
  }
  updateClock();
  setInterval(updateClock, 30000);

  // Scrollspy for top nav
  const navLinks = Array.from(document.querySelectorAll('.os-nav .nav-link'));
  const observedSections = navLinks
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && observedSections.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = '#' + entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === id);
            });
          }
        });
      },
      { rootMargin: '-30% 0px -55% 0px' }
    );
    observedSections.forEach((sec) => io.observe(sec));
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (navMenu && navMenu.classList.contains('mobile-open')) {
        navMenu.classList.remove('mobile-open');
        if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
      }
      SFX.tap();
    });
  });

  // ==================== 3. Retro Transfer Toast ====================
  const toastEl = document.getElementById('os-toast');
  const toastTitle = document.getElementById('toast-title');
  const toastPct = document.getElementById('toast-pct');
  const toastMsg = document.getElementById('toast-msg');
  const toastTrack = document.getElementById('toast-progress-track');
  const toastFill = document.getElementById('toast-progress-fill');
  let toastTimer = null;

  function showToast(title, message, withProgress = false) {
    if (!toastEl) return;
    clearTimeout(toastTimer);
    toastTitle.textContent = title;
    toastMsg.textContent = message;
    toastEl.hidden = false;

    if (withProgress && toastTrack && toastFill) {
      toastTrack.hidden = false;
      toastPct.textContent = '15%';
      toastFill.style.width = '15%';
      setTimeout(() => {
        toastPct.textContent = '68%';
        toastFill.style.width = '68%';
      }, 120);
      setTimeout(() => {
        toastPct.textContent = '100%';
        toastFill.style.width = '100%';
      }, 340);
    } else if (toastTrack) {
      toastTrack.hidden = true;
      toastPct.textContent = '';
    }

    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3400);
  }

  // ==================== 4. Hero LCD Tabs, Pose Selector & D-Pad ====================
  const LCD_MESSAGES = [
    '6 proyek selesai (Web Enterprise, AR Unity, & AI Web) dengan 14 sertifikat & penghargaan terverifikasi.',
    'Stack utama: Laravel, Next.js 16, TypeScript, MySQL, Supabase, Unity 6 + Vuforia AR, Python & Gemini API.',
    'Juara II Inovasi Daerah Mataram 2025, Juara BudayaGo! 2025, HKI Kemenkumham RI, & Security Disclosure UNRAM.'
  ];

  const lcdTabs = Array.from(document.querySelectorAll('.lcd-tab'));
  const lcdReadoutText = document.getElementById('lcd-readout-text');
  let activeLcdTab = 0;

  function selectLcdTab(index) {
    activeLcdTab = (index + LCD_MESSAGES.length) % LCD_MESSAGES.length;
    lcdTabs.forEach((tab, i) => {
      const isCurrent = i === activeLcdTab;
      tab.classList.toggle('active', isCurrent);
      tab.setAttribute('aria-selected', String(isCurrent));
    });
    if (lcdReadoutText) {
      lcdReadoutText.textContent = LCD_MESSAGES[activeLcdTab];
    }
    SFX.tap();
  }

  lcdTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      selectLcdTab(parseInt(tab.dataset.lcdTab || '0', 10));
    });
  });

  // 7-Pose Portrait Switcher
  const poseBtns = Array.from(document.querySelectorAll('.pose-chip'));
  const mainAvatarImg = document.getElementById('main-avatar-img');
  const mainAvatarFrame = document.getElementById('main-avatar-frame');
  const poseActiveName = document.getElementById('pose-active-name');
  const poseCounter = document.getElementById('pose-counter');
  let activePoseIdx = 0;

  function selectPose(index, silent = false) {
    if (!poseBtns.length) return;
    activePoseIdx = (index + poseBtns.length) % poseBtns.length;
    const btn = poseBtns[activePoseIdx];
    const src = btn.dataset.src;
    const title = btn.dataset.title || `Pose ${activePoseIdx + 1}`;

    poseBtns.forEach((b, i) => b.classList.toggle('active', i === activePoseIdx));
    if (mainAvatarImg && src) {
      mainAvatarImg.style.opacity = '0.35';
      setTimeout(() => {
        mainAvatarImg.src = src;
        mainAvatarImg.style.opacity = '1';
      }, 90);
    }
    if (mainAvatarFrame && src) {
      mainAvatarFrame.dataset.img = src;
      mainAvatarFrame.dataset.title = `Rafly Ridho' Sukardi — ${title}`;
    }
    if (poseActiveName) poseActiveName.textContent = title;
    if (poseCounter) poseCounter.textContent = `${activePoseIdx + 1} / ${poseBtns.length}`;
    if (!silent) {
      SFX.tap();
      wolfSpeak(`Pose aktif diganti ke "${title}". Cocok!`);
    }
  }

  poseBtns.forEach((btn, idx) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      selectPose(idx);
    });
  });

  // Physical D-Pad & A/B/LYCAN/Start bindings
  const dpadUp = document.getElementById('dpad-up');
  const dpadDown = document.getElementById('dpad-down');
  const dpadLeft = document.getElementById('dpad-left');
  const dpadRight = document.getElementById('dpad-right');
  const hwBtnA = document.getElementById('hw-btn-a');
  const hwBtnB = document.getElementById('hw-btn-b');
  const hwSelect = document.getElementById('hw-select');
  const hwStart = document.getElementById('hw-start');

  if (dpadUp) dpadUp.addEventListener('click', () => selectLcdTab(activeLcdTab - 1));
  if (dpadDown) dpadDown.addEventListener('click', () => selectLcdTab(activeLcdTab + 1));
  if (dpadLeft) dpadLeft.addEventListener('click', () => selectPose(activePoseIdx - 1));
  if (dpadRight) dpadRight.addEventListener('click', () => selectPose(activePoseIdx + 1));
  if (hwSelect) hwSelect.addEventListener('click', triggerWolfGreeting);
  if (hwStart) {
    hwStart.addEventListener('click', () => {
      SFX.confirm();
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    });
  }
  if (hwBtnA) {
    hwBtnA.addEventListener('click', () => {
      SFX.confirm();
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    });
  }
  if (hwBtnB) {
    hwBtnB.addEventListener('click', () => openDownloadCenter(null));
  }

  // ==================== 5. Skills LED Meters & Category Filter ====================
  document.querySelectorAll('.led-meter').forEach((meter) => {
    const level = Math.max(0, Math.min(10, parseInt(meter.dataset.level || '8', 10)));
    meter.innerHTML = '';
    for (let i = 0; i < 10; i++) {
      const seg = document.createElement('span');
      seg.className = 'led-seg' + (i < level ? ' filled' : '');
      meter.appendChild(seg);
    }
  });

  const skillFilterBtns = document.querySelectorAll('[data-skill-filter]');
  const skillCards = document.querySelectorAll('.chip-card[data-skill-cat]');

  skillFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.skillFilter;
      skillFilterBtns.forEach((b) => b.classList.toggle('active', b === btn));
      skillCards.forEach((card) => {
        card.hidden = cat !== 'all' && card.dataset.skillCat !== cat;
      });
      SFX.tap();
    });
  });

  // ==================== 6. Download Detection & Transfer Engine ====================
  // Cache HEAD probe status for local download paths: { exists: boolean, sizeText: string }
  const fileAvailability = new Map();

  function formatBytes(bytes) {
    if (!Number.isFinite(bytes) || bytes <= 0) return '';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  async function probeDownloadFiles() {
    const canFetch = window.location.protocol === 'http:' || window.location.protocol === 'https:';
    const tasks = [];

    PROJECTS.forEach((project) => {
      (project.downloads || []).forEach((item) => {
        if (item.externalUrl) {
          fileAvailability.set(item.id, { exists: true, sizeText: 'Tautan Eksternal' });
          return;
        }
        if (item.isBrief) {
          fileAvailability.set(item.id, { exists: true, sizeText: 'Siap Unduh (.md)' });
          return;
        }
        if (!canFetch || !item.localPath) {
          fileAvailability.set(item.id, { exists: false, sizeText: `Taruh file: ${item.localPath}` });
          return;
        }

        const p = fetch(item.localPath, { method: 'HEAD', cache: 'no-store' })
          .then((res) => {
            if (res.ok) {
              const len = parseInt(res.headers.get('content-length') || '0', 10);
              const sizeLabel = len ? `Siap Unduh (${formatBytes(len)})` : 'Siap Unduh';
              fileAvailability.set(item.id, { exists: true, sizeText: sizeLabel });
            } else {
              fileAvailability.set(item.id, {
                exists: false,
                sizeText: `Belum diunggah (${item.localPath})`
              });
            }
          })
          .catch(() => {
            fileAvailability.set(item.id, {
              exists: false,
              sizeText: `Belum diunggah (${item.localPath})`
            });
          });
        tasks.push(p);
      });
    });

    await Promise.all(tasks);
    // Refresh UI once availability probes finish
    renderActiveProjectBay();
    if (dlModal && dlModal.classList.contains('open')) {
      renderDownloadModalContent(activeDlModalProjectId);
    }
  }

  function buildBriefMarkdown(project) {
    const lines = [
      `# ${project.title}`,
      '',
      `- **Kode:** ${project.code}`,
      `- **Pengembang:** Rafly Ridho' Sukardi (${project.role})`,
      `- **Institusi / Keterangan:** ${project.org}`,
      `- **Tahun:** ${project.year}`,
      `- **Status:** ${project.status}`,
      `- **Tech Stack:** ${project.tags.join(', ')}`,
      project.liveUrl ? `- **Live Demo:** ${project.liveUrl}` : null,
      project.repoUrl ? `- **GitHub:** ${project.repoUrl}` : null,
      '',
      '## Ringkasan Proyek',
      project.description,
      '',
      '## Sorotan Utama',
      ...(project.highlights || []).map((h) => `- ${h}`),
      '',
      '## Kontak',
      "- Nama: Rafly Ridho' Sukardi",
      '- Email: www.inya2830@gmail.com',
      '- GitHub: https://github.com/ridho2830',
      '- LinkedIn: https://www.linkedin.com/in/rafly-sukardi-58b7061aa/'
    ].filter((line) => line !== null);

    return lines.join('\n');
  }

  function buildFullCatalogMarkdown() {
    const header = [
      "# Katalog Proyek Portofolio — Rafly Ridho' Sukardi",
      '',
      '- **Peran:** Web Developer, AR/Unity Builder & Asisten Lab Informatika Universitas Mataram',
      '- **GitHub:** https://github.com/ridho2830',
      '- **LinkedIn:** https://www.linkedin.com/in/rafly-sukardi-58b7061aa/',
      '- **Email:** www.inya2830@gmail.com',
      '',
      '---',
      ''
    ];

    const body = PROJECTS.map((p, idx) =>
      [
        `## ${idx + 1}. ${p.title} (${p.year})`,
        `- **Peran:** ${p.role}`,
        `- **Institusi / Status:** ${p.org} (${p.status})`,
        `- **Tech Stack:** ${p.tags.join(', ')}`,
        p.liveUrl ? `- **Live URL:** ${p.liveUrl}` : null,
        '',
        p.description,
        '',
        ...(p.highlights || []).map((h) => `- ${h}`),
        ''
      ]
        .filter((l) => l !== null)
        .join('\n')
    );

    return header.concat(body).join('\n');
  }

  function triggerBlobDownload(filename, textContent) {
    const blob = new Blob([textContent], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function triggerUrlDownload(url, suggestedName) {
    const a = document.createElement('a');
    a.href = url;
    if (suggestedName) a.download = suggestedName;
    if (/^https?:\/\//i.test(url)) {
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    }
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  function executeProjectDownload(project, item) {
    const status = fileAvailability.get(item.id) || { exists: Boolean(item.isBrief || item.externalUrl) };

    if (item.externalUrl) {
      SFX.download();
      showToast('DOWNLOADING', `Membuka tautan unduhan: ${item.label}`, true);
      wolfSpeak(`Link unduhan ${project.shortLabel} dibuka. Gas cek filenya!`);
      triggerUrlDownload(item.externalUrl, '');
      return;
    }

    if (item.isBrief) {
      const filename = (item.localPath || `${project.id}-brief.md`).split('/').pop();
      SFX.download();
      showToast('FILE TRANSFER', `Mengunduh ${filename}`, true);
      wolfSpeak(`Transfer selesai! Dossier ${project.shortLabel} (${filename}) sudah dikirim.`);
      // Use Blob directly so it works reliably on both http:// and file://
      triggerBlobDownload(filename, buildBriefMarkdown(project));
      return;
    }

    if (status.exists && item.localPath) {
      const filename = item.localPath.split('/').pop();
      SFX.download();
      showToast('FILE TRANSFER', `Mengunduh ${filename}`, true);
      wolfSpeak(`Mantap! File ${filename} lagi diunduh ke perangkatmu.`);
      triggerUrlDownload(item.localPath, filename);
      return;
    }

    // File not yet dropped into downloads/
    SFX.tap();
    showToast(
      'PAKET BELUM DIUNGGAH',
      `Taruh file di "${item.localPath}" atau isi externalUrl di projects-data.js. Sementara itu kamu bisa unduh Project Dossier (.md).`,
      false
    );
  }

  // ==================== 7. Projects Cartridge Bay & Grid Renderer ====================
  const cartridgeRack = document.getElementById('cartridge-rack');
  const activeBay = document.getElementById('active-project-bay');
  const projectsDeckView = document.getElementById('projects-deck-view');
  const projectsGridView = document.getElementById('projects-grid-view');
  const slotIndicator = document.getElementById('slot-indicator');
  const prevProjectBtn = document.getElementById('project-prev-btn');
  const nextProjectBtn = document.getElementById('project-next-btn');
  const viewModeDeckBtn = document.getElementById('view-mode-deck');
  const viewModeGridBtn = document.getElementById('view-mode-grid');
  const deckStepControls = document.getElementById('deck-step-controls');

  let activeProjectIndex = 0;

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderCartridgeRack() {
    if (!cartridgeRack) return;
    cartridgeRack.innerHTML = PROJECTS.map((p, idx) => {
      const isActive = idx === activeProjectIndex;
      return `
        <button
          type="button"
          class="cartridge-item ${isActive ? 'active' : ''}"
          role="tab"
          aria-selected="${isActive}"
          data-accent="${escapeHtml(p.accent)}"
          data-project-idx="${idx}"
        >
          <span class="cart-code">${escapeHtml(p.code)}</span>
          <span class="cart-label">${escapeHtml(p.shortLabel)}</span>
          <span class="cart-cat">${escapeHtml(p.category)}</span>
        </button>
      `;
    }).join('');

    cartridgeRack.querySelectorAll('.cartridge-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.projectIdx || '0', 10);
        selectProject(idx);
      });
    });
  }

  function renderDownloadRowHTML(project, item) {
    const state = fileAvailability.get(item.id) || {
      exists: Boolean(item.isBrief || item.externalUrl),
      sizeText: item.isBrief ? 'Siap Unduh (.md)' : `Taruh di ${item.localPath}`
    };
    const fmtClass = `fmt-${(item.format || 'md').toLowerCase()}`;
    const ready = state.exists;
    const btnClass = ready ? (item.isBrief ? 'btn-shell' : 'btn-emerald') : 'btn-shell';
    const btnText = ready ? 'Unduh' : 'Info File';

    return `
      <div class="dl-file-row">
        <div class="dl-file-info">
          <span class="dl-format-badge ${fmtClass}">${escapeHtml(item.format)}</span>
          <div class="dl-file-text">
            <div class="dl-file-name">${escapeHtml(item.label)}</div>
            <div class="dl-file-meta ${ready ? 'ready' : ''}">${escapeHtml(state.sizeText)}</div>
          </div>
        </div>
        <button
          type="button"
          class="tactile-btn btn-xs ${btnClass} trigger-dl-btn"
          data-project-id="${escapeHtml(project.id)}"
          data-dl-id="${escapeHtml(item.id)}"
        >
          ${btnText}
        </button>
      </div>
    `;
  }

  function bindDownloadButtons(container) {
    if (!container) return;
    container.querySelectorAll('.trigger-dl-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const proj = PROJECTS.find((p) => p.id === btn.dataset.projectId);
        if (!proj) return;
        const item = (proj.downloads || []).find((d) => d.id === btn.dataset.dlId);
        if (!item) return;
        executeProjectDownload(proj, item);
      });
    });
  }

  function renderActiveProjectBay() {
    if (!activeBay || !PROJECTS.length) return;
    const p = PROJECTS[activeProjectIndex];
    if (slotIndicator) {
      slotIndicator.textContent = `${String(activeProjectIndex + 1).padStart(2, '0')} / ${String(
        PROJECTS.length
      ).padStart(2, '0')}`;
    }

    const downloadRows = (p.downloads || []).map((item) => renderDownloadRowHTML(p, item)).join('');
    const highlightsHTML = (p.highlights || [])
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join('');
    const tagsHTML = (p.tags || [])
      .map((tag) => `<span class="stack-tag">${escapeHtml(tag)}</span>`)
      .join('');

    activeBay.innerHTML = `
      <div class="bay-monitor-col">
        <div class="bay-monitor-bezel">
          <div class="bay-monitor-top">
            <span>${escapeHtml(p.code)} // ${escapeHtml(p.category)}</span>
            <span class="bay-status-pill">${escapeHtml(p.status)}</span>
          </div>
          <div
            class="bay-screen-frame inspect-dynamic-btn"
            role="button"
            tabindex="0"
            title="Klik untuk memperbesar gambar proyek"
          >
            <img src="${escapeHtml(p.image)}" alt="Tampilan ${escapeHtml(p.title)}" />
            <span class="bay-zoom-hint">Perbesar</span>
          </div>
        </div>

        <div class="download-tray">
          <div class="download-tray-head">
            <span>PAKET UNDUHAN PROYEK</span>
            <span>${(p.downloads || []).length} FILE</span>
          </div>
          <div class="download-tray-list">
            ${downloadRows}
          </div>
        </div>
      </div>

      <div class="bay-details-col">
        <div class="bay-meta-strip">
          <span class="bay-meta-chip">${escapeHtml(p.year)}</span>
          <span class="bay-meta-chip">${escapeHtml(p.role)}</span>
        </div>

        <h3 class="bay-title">${escapeHtml(p.title)}</h3>
        <div class="bay-org">${escapeHtml(p.org)}</div>
        <p class="bay-desc">${escapeHtml(p.description)}</p>

        <ul class="bay-highlights">${highlightsHTML}</ul>

        <div class="bay-tags">${tagsHTML}</div>

        <div class="bay-action-row">
          <button
            type="button"
            class="tactile-btn btn-sm btn-primary open-project-dl-modal"
            data-project-id="${escapeHtml(p.id)}"
          >
            Unduh Proyek
          </button>
          ${
            p.liveUrl
              ? `<a href="${escapeHtml(
                  p.liveUrl
                )}" target="_blank" rel="noopener noreferrer" class="tactile-btn btn-sm btn-emerald">Live Demo ↗</a>`
              : ''
          }
          <a
            href="${escapeHtml(p.repoUrl || 'https://github.com/ridho2830')}"
            target="_blank"
            rel="noopener noreferrer"
            class="tactile-btn btn-sm btn-shell"
          >
            GitHub ↗
          </a>
        </div>
      </div>
    `;

    // Bind dynamic inspect & downloads
    const inspectBox = activeBay.querySelector('.inspect-dynamic-btn');
    if (inspectBox) {
      const openProjectInspect = () => {
        openModal(
          p.title,
          p.image,
          p.description,
          `${p.year} • ${p.role} • ${p.org}`,
          p.liveUrl || p.repoUrl || ''
        );
      };
      inspectBox.addEventListener('click', openProjectInspect);
      inspectBox.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openProjectInspect();
        }
      });
    }

    const dlModalBtn = activeBay.querySelector('.open-project-dl-modal');
    if (dlModalBtn) {
      dlModalBtn.addEventListener('click', () => openDownloadCenter(p.id));
    }

    bindDownloadButtons(activeBay);
  }

  function renderProjectsGridView() {
    if (!projectsGridView) return;
    projectsGridView.innerHTML = PROJECTS.map(
      (p, idx) => `
      <article class="catalog-card">
        <div class="catalog-thumb" data-inspect-idx="${idx}" role="button" tabindex="0">
          <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)}" loading="lazy" />
          <span class="catalog-badge">${escapeHtml(p.code)} • ${escapeHtml(p.status)}</span>
        </div>
        <div class="catalog-body">
          <div class="bay-meta-strip">
            <span class="bay-meta-chip">${escapeHtml(p.year)}</span>
            <span class="bay-meta-chip">${escapeHtml(p.category)}</span>
          </div>
          <h3 class="catalog-title">${escapeHtml(p.title)}</h3>
          <p class="catalog-summary">${escapeHtml(p.summary)}</p>
          <div class="bay-tags">
            ${(p.tags || [])
              .slice(0, 4)
              .map((t) => `<span class="stack-tag">${escapeHtml(t)}</span>`)
              .join('')}
          </div>
          <div class="catalog-actions">
            <button
              type="button"
              class="tactile-btn btn-xs btn-primary grid-dl-btn"
              data-project-id="${escapeHtml(p.id)}"
            >
              Unduh Proyek
            </button>
            <button
              type="button"
              class="tactile-btn btn-xs btn-shell grid-open-deck-btn"
              data-project-idx="${idx}"
            >
              Buka di Console
            </button>
            ${
              p.liveUrl
                ? `<a href="${escapeHtml(
                    p.liveUrl
                  )}" target="_blank" rel="noopener noreferrer" class="tactile-btn btn-xs btn-emerald">Live ↗</a>`
                : ''
            }
          </div>
        </div>
      </article>
    `
    ).join('');

    projectsGridView.querySelectorAll('.grid-dl-btn').forEach((btn) => {
      btn.addEventListener('click', () => openDownloadCenter(btn.dataset.projectId));
    });

    projectsGridView.querySelectorAll('.grid-open-deck-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.projectIdx || '0', 10);
        setProjectViewMode('deck');
        selectProject(idx);
      });
    });

    projectsGridView.querySelectorAll('.catalog-thumb').forEach((thumb) => {
      thumb.addEventListener('click', () => {
        const idx = parseInt(thumb.dataset.inspectIdx || '0', 10);
        const p = PROJECTS[idx];
        if (p) {
          openModal(
            p.title,
            p.image,
            p.description,
            `${p.year} • ${p.role} • ${p.org}`,
            p.liveUrl || p.repoUrl || ''
          );
        }
      });
    });
  }

  function selectProject(index) {
    if (!PROJECTS.length) return;
    activeProjectIndex = (index + PROJECTS.length) % PROJECTS.length;
    renderCartridgeRack();
    renderActiveProjectBay();
    SFX.snap();
    const p = PROJECTS[activeProjectIndex];
    if (p) {
      wolfSpeak(`Cartridge ${p.code}: ${p.shortLabel} terpasang! ${p.downloads.length} slot paket unduhan tersedia.`);
    }
  }

  function setProjectViewMode(mode) {
    const isDeck = mode === 'deck';
    if (projectsDeckView) projectsDeckView.hidden = !isDeck;
    if (projectsGridView) projectsGridView.hidden = isDeck;
    if (deckStepControls) deckStepControls.style.display = isDeck ? 'flex' : 'none';
    if (viewModeDeckBtn) viewModeDeckBtn.setAttribute('aria-pressed', String(isDeck));
    if (viewModeGridBtn) viewModeGridBtn.setAttribute('aria-pressed', String(!isDeck));
    SFX.tap();
  }

  if (prevProjectBtn) prevProjectBtn.addEventListener('click', () => selectProject(activeProjectIndex - 1));
  if (nextProjectBtn) nextProjectBtn.addEventListener('click', () => selectProject(activeProjectIndex + 1));
  if (viewModeDeckBtn) viewModeDeckBtn.addEventListener('click', () => setProjectViewMode('deck'));
  if (viewModeGridBtn) viewModeGridBtn.addEventListener('click', () => setProjectViewMode('grid'));

  // Initial projects render
  renderCartridgeRack();
  renderActiveProjectBay();
  renderProjectsGridView();

  // ==================== 8. Download Center Modal ====================
  const dlModal = document.getElementById('download-modal');
  const dlModalClose = document.getElementById('dl-modal-close');
  const dlModalHeading = document.getElementById('dl-modal-heading');
  const dlModalSub = document.getElementById('dl-modal-sub');
  const dlModalList = document.getElementById('dl-modal-list');
  const downloadCatalogBtn = document.getElementById('download-catalog-btn');
  const heroDownloadCenterBtn = document.getElementById('hero-download-center-btn');
  const openDownloadCenterBtn = document.getElementById('open-download-center-btn');

  let activeDlModalProjectId = null;

  function renderDownloadModalContent(projectId) {
    if (!dlModalList) return;
    const filtered = projectId ? PROJECTS.filter((p) => p.id === projectId) : PROJECTS;

    if (projectId && filtered.length === 1) {
      dlModalHeading.textContent = `Unduh Paket — ${filtered[0].shortLabel}`;
      dlModalSub.textContent = `Pilih paket file untuk ${filtered[0].title}. File Project Dossier (.md) selalu siap diunduh langsung.`;
    } else {
      dlModalHeading.textContent = 'Pusat Unduhan Semua Proyek';
      dlModalSub.textContent =
        'Unduh dokumentasi teknis (.md), installer Android (.apk), atau source code (.zip) dari 6 proyek yang telah dikerjakan.';
    }

    dlModalList.innerHTML = filtered
      .map(
        (p) => `
      <div class="dl-project-group">
        <div class="dl-project-head">
          <span class="dl-project-head-title">${escapeHtml(p.title)}</span>
          <span class="dl-project-head-code">${escapeHtml(p.code)} • ${escapeHtml(p.year)}</span>
        </div>
        <div class="download-tray-list">
          ${(p.downloads || []).map((item) => renderDownloadRowHTML(p, item)).join('')}
        </div>
      </div>
    `
      )
      .join('');

    if (projectId && filtered.length === 1) {
      const showAllWrap = document.createElement('div');
      showAllWrap.style.marginTop = '4px';
      showAllWrap.innerHTML = `<button type="button" class="tactile-btn btn-xs btn-shell" id="dl-show-all-btn">Lihat Paket Semua 6 Proyek</button>`;
      dlModalList.appendChild(showAllWrap);
      showAllWrap.querySelector('#dl-show-all-btn').addEventListener('click', () => {
        activeDlModalProjectId = null;
        renderDownloadModalContent(null);
        SFX.tap();
      });
    }

    bindDownloadButtons(dlModalList);
  }

  function openDownloadCenter(projectId) {
    if (!dlModal) return;
    activeDlModalProjectId = projectId || null;
    renderDownloadModalContent(activeDlModalProjectId);
    dlModal.classList.add('open');
    dlModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    SFX.confirm();
  }

  function closeDownloadCenter() {
    if (!dlModal) return;
    dlModal.classList.remove('open');
    dlModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    SFX.close();
  }

  if (heroDownloadCenterBtn) heroDownloadCenterBtn.addEventListener('click', () => openDownloadCenter(null));
  if (openDownloadCenterBtn) openDownloadCenterBtn.addEventListener('click', () => openDownloadCenter(null));
  if (dlModalClose) dlModalClose.addEventListener('click', closeDownloadCenter);
  if (dlModal) {
    dlModal.addEventListener('click', (e) => {
      if (e.target === dlModal) closeDownloadCenter();
    });
  }

  if (downloadCatalogBtn) {
    downloadCatalogBtn.addEventListener('click', () => {
      SFX.download();
      showToast('CATALOG EXPORT', 'Mengunduh Rafly-Ridho-Portfolio-Catalog.md', true);
      triggerBlobDownload('Rafly-Ridho-Portfolio-Catalog.md', buildFullCatalogMarkdown());
    });
  }

  // ==================== 9. Achievements Category Filter ====================
  const questFilterBtns = document.querySelectorAll('[data-quest-filter]');
  const archiveCards = document.querySelectorAll('.archive-card[data-quest-cat]');

  questFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.questFilter;
      questFilterBtns.forEach((b) => b.classList.toggle('active', b === btn));
      archiveCards.forEach((card) => {
        card.hidden = cat !== 'all' && card.dataset.questCat !== cat;
      });
      SFX.tap();
    });
  });

  // ==================== 10. Inspector Lightbox Modal ====================
  const modal = document.getElementById('pixel-modal');
  const modalCloseBtn = document.getElementById('modal-close');
  const modalTitleText = document.getElementById('modal-title-text');
  const modalImg = document.getElementById('modal-img');
  const modalPdf = document.getElementById('modal-pdf');
  const modalMetaText = document.getElementById('modal-meta-text');
  const modalHeadingText = document.getElementById('modal-heading-text');
  const modalDescText = document.getElementById('modal-desc-text');
  const modalActionsBar = document.getElementById('modal-actions-bar');
  const modalLinkBtn = document.getElementById('modal-link-btn');

  function openModal(title, mediaSrc, desc, meta, link) {
    if (!modal) return;
    if (modalTitleText) modalTitleText.textContent = `INSPECT // ${title.slice(0, 34)}`;
    if (modalHeadingText) modalHeadingText.textContent = title;
    if (modalDescText) modalDescText.textContent = desc;
    if (modalMetaText) modalMetaText.textContent = meta || 'Terverifikasi';

    const isPdf = (mediaSrc || '').toLowerCase().endsWith('.pdf');
    if (modalImg && modalPdf) {
      if (isPdf) {
        modalImg.hidden = true;
        modalImg.src = '';
        modalPdf.hidden = false;
        modalPdf.src = mediaSrc;
      } else {
        modalPdf.hidden = true;
        modalPdf.src = '';
        modalImg.hidden = false;
        modalImg.src = mediaSrc;
        modalImg.alt = title;
      }
    }

    if (modalActionsBar && modalLinkBtn) {
      if (link) {
        modalLinkBtn.href = link;
        if (link.includes('dicoding.com')) {
          modalLinkBtn.textContent = 'Verifikasi Kredensial Dicoding ↗';
        } else if (link.includes('github.com')) {
          modalLinkBtn.textContent = 'Lihat GitHub ↗';
        } else {
          modalLinkBtn.textContent = 'Buka Website Live ↗';
        }
        modalActionsBar.hidden = false;
      } else {
        modalActionsBar.hidden = true;
        modalLinkBtn.href = '#';
      }
    }

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    SFX.confirm();
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (modalPdf) modalPdf.src = '';
    SFX.close();
  }

  document.querySelectorAll('.inspect-btn').forEach((trigger) => {
    const handler = (e) => {
      if (e.target.closest('a')) return;
      e.stopPropagation();
      openModal(
        trigger.dataset.title || 'Preview',
        trigger.dataset.img || '',
        trigger.dataset.desc || '',
        trigger.dataset.meta || '',
        trigger.dataset.link || ''
      );
    };
    trigger.addEventListener('click', handler);
    if (trigger.getAttribute('role') === 'button') {
      trigger.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handler(e);
        }
      });
    }
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  // ==================== 11. Copy Email & Global Keyboard Shortcuts ====================
  const copyEmailBtn = document.getElementById('copy-email-btn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = 'www.inya2830@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        SFX.confirm();
        showToast('CLIPBOARD', `Email disalin: ${email}`);
      } catch (_) {
        showToast('EMAIL', email);
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (dlModal && dlModal.classList.contains('open')) closeDownloadCenter();
      else if (modal && modal.classList.contains('open')) closeModal();
    }
  });

  // Start async probe for local download files
  probeDownloadFiles();
})();
