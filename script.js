/**
 * Rafly Ridho' Sukardi — Architectural Dark Studio Portfolio Controller
 * Features:
 * - Quiet optional 8-bit Web Audio SFX
 * - 7-Pose Editorial Portrait Switcher & Inspector Lightbox
 * - Exhibition Project Rail + All-6 Grid View
 * - Project Download Engine (auto-detects local files in downloads/, supports external URLs,
 *   and always provides Project Dossier .md & Full Catalog via Blob fallback)
 * - Category Filters (Stack & Archive) + Roaming Chibi Cyber Wolf Bridge
 */

(function () {
  'use strict';

  const PROJECTS = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];

  // ==================== 1. Optional Subtle Audio SFX ====================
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

  function tone(freq, type = 'triangle', duration = 0.045, vol = 0.032) {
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
    } catch (_) {}
  }

  const SFX = {
    tap: () => tone(480, 'triangle', 0.035, 0.03),
    snap: () => {
      tone(380, 'triangle', 0.04, 0.035);
      setTimeout(() => tone(600, 'triangle', 0.055, 0.035), 40);
    },
    confirm: () => {
      tone(523.25, 'triangle', 0.045, 0.035);
      setTimeout(() => tone(783.99, 'triangle', 0.065, 0.035), 45);
    },
    download: () => {
      tone(440, 'triangle', 0.045, 0.04);
      setTimeout(() => tone(659.25, 'triangle', 0.045, 0.04), 50);
      setTimeout(() => tone(880, 'triangle', 0.075, 0.04), 100);
    },
    bark: () => {
      if (!sfxEnabled) return;
      try {
        ensureAudio();
        if (!audioCtx) return;
        const now = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(840, now + 0.08);
        osc.frequency.exponentialRampToValueAtTime(660, now + 0.16);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.2);
      } catch (_) {}
    },
    close: () => tone(340, 'triangle', 0.045, 0.03)
  };

  // ==================== 2. Header Controls & Scrollspy ====================
  const sfxToggle = document.getElementById('sfx-toggle');
  const mascotPingNav = document.getElementById('mascot-ping-nav');
  const navDownloadBtn = document.getElementById('nav-download-btn');
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');

  function syncSfxUI() {
    if (!sfxToggle) return;
    sfxToggle.setAttribute('aria-pressed', String(sfxEnabled));
    sfxToggle.textContent = sfxEnabled ? 'Suara: On' : 'Suara: Off';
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

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      const open = navMenu.classList.toggle('mobile-open');
      menuToggle.setAttribute('aria-expanded', String(open));
      SFX.tap();
    });
  }

  const navLinks = Array.from(document.querySelectorAll('.site-nav .nav-link'));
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

  // ==================== 3. Roaming Cyber Wolf Mascot Bridge ====================
  const wolfPet =
    typeof window.initCyberWolfPet === 'function'
      ? window.initCyberWolfPet({
          playCuteBark: () => SFX.bark(),
          onVisibilityChange: (visible) => {
            if (mascotPingNav) {
              mascotPingNav.textContent = visible ? 'Lycan' : 'Lycan (Off)';
            }
          }
        })
      : null;

  function wolfSpeak(text, withBark = false) {
    if (wolfPet) wolfPet.say(text, 3800, withBark);
  }

  if (mascotPingNav) {
    mascotPingNav.addEventListener('click', (e) => {
      if (e.shiftKey && wolfPet) {
        wolfPet.setVisible(!wolfPet.isVisible());
        SFX.tap();
      } else if (wolfPet) {
        wolfPet.pet();
      }
    });
  }

  // ==================== 4. Toast Notification ====================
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
      toastPct.textContent = '25%';
      toastFill.style.width = '25%';
      setTimeout(() => {
        toastPct.textContent = '78%';
        toastFill.style.width = '78%';
      }, 110);
      setTimeout(() => {
        toastPct.textContent = '100%';
        toastFill.style.width = '100%';
      }, 280);
    } else if (toastTrack) {
      toastTrack.hidden = true;
      toastPct.textContent = '';
    }

    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3400);
  }

  // ==================== 5. 7-Pose Portrait Switcher ====================
  const poseBtns = Array.from(document.querySelectorAll('.pose-thumb'));
  const mainAvatarImg = document.getElementById('main-avatar-img');
  const mainAvatarFrame = document.getElementById('main-avatar-frame');
  const poseActiveName = document.getElementById('pose-active-name');
  const poseCounter = document.getElementById('pose-counter');

  poseBtns.forEach((btn, idx) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const src = btn.dataset.src;
      const title = btn.dataset.title || `Pose ${idx + 1}`;
      poseBtns.forEach((b, i) => b.classList.toggle('active', i === idx));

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
      if (poseCounter) poseCounter.textContent = `${idx + 1} / ${poseBtns.length}`;
      SFX.tap();
      wolfSpeak(`Foto profil diganti ke "${title}".`);
    });
  });

  // ==================== 6. Skills Grid Filter ====================
  const skillFilterBtns = document.querySelectorAll('[data-skill-filter]');
  const skillItems = document.querySelectorAll('.skill-tile[data-skill-cat]');

  skillFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.skillFilter;
      skillFilterBtns.forEach((b) => b.classList.toggle('active', b === btn));
      skillItems.forEach((item) => {
        item.hidden = cat !== 'all' && item.dataset.skillCat !== cat;
      });
      SFX.tap();
    });
  });

  // ==================== 7. Download Detection & Transfer Engine ====================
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
          fileAvailability.set(item.id, { exists: true, sizeText: 'Tautan eksternal' });
          return;
        }
        if (item.isBrief) {
          fileAvailability.set(item.id, { exists: true, sizeText: 'Siap diunduh (.md)' });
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
              const sizeLabel = len ? `Siap diunduh (${formatBytes(len)})` : 'Siap diunduh';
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
      '- **Peran:** Full-Stack Web Developer, AR/Unity Builder & Asisten Lab Informatika UNRAM',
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
    const status = fileAvailability.get(item.id) || {
      exists: Boolean(item.isBrief || item.externalUrl)
    };

    if (item.externalUrl) {
      SFX.download();
      showToast('Mengunduh', `Membuka tautan unduhan: ${item.label}`, true);
      wolfSpeak(`Link unduhan ${project.shortLabel} dibuka.`);
      triggerUrlDownload(item.externalUrl, '');
      return;
    }

    if (item.isBrief) {
      const filename = (item.localPath || `${project.id}-brief.md`).split('/').pop();
      SFX.download();
      showToast('Unduhan selesai', `File ${filename} berhasil diunduh.`, true);
      wolfSpeak(`Dossier ${project.shortLabel} (${filename}) sudah diunduh~`);
      triggerBlobDownload(filename, buildBriefMarkdown(project));
      return;
    }

    if (status.exists && item.localPath) {
      const filename = item.localPath.split('/').pop();
      SFX.download();
      showToast('Unduhan dimulai', `Mengunduh ${filename}`, true);
      wolfSpeak(`File ${filename} sedang dikirim ke perangkatmu.`);
      triggerUrlDownload(item.localPath, filename);
      return;
    }

    SFX.tap();
    showToast(
      'File belum diunggah',
      `Letakkan file di "${item.localPath}" atau isi externalUrl di projects-data.js. Sementara itu kamu bisa unduh Project Dossier (.md).`,
      false
    );
  }

  // ==================== 8. Projects Exhibition Rail & Grid ====================
  const cartridgeRack = document.getElementById('cartridge-rack');
  const activeBay = document.getElementById('active-project-bay');
  const projectsDeckView = document.getElementById('projects-deck-view');
  const projectsGridView = document.getElementById('projects-grid-view');
  const slotIndicator = document.getElementById('slot-indicator');
  const prevProjectBtn = document.getElementById('project-prev-btn');
  const nextProjectBtn = document.getElementById('project-next-btn');
  const viewModeDeckBtn = document.getElementById('view-mode-deck');
  const viewModeGridBtn = document.getElementById('view-mode-grid');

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
          class="selector-tab ${isActive ? 'active' : ''}"
          role="tab"
          aria-selected="${isActive}"
          data-project-idx="${idx}"
        >
          <span class="selector-tab-top">
            <span class="selector-tab-title">${escapeHtml(p.shortLabel)}</span>
            <span class="selector-tab-year">${escapeHtml(p.year.split(' ')[0])}</span>
          </span>
          <span class="selector-tab-cat">${escapeHtml(p.category)}</span>
        </button>
      `;
    }).join('');

    cartridgeRack.querySelectorAll('.selector-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectProject(parseInt(btn.dataset.projectIdx || '0', 10));
      });
    });
  }

  function renderDownloadRowHTML(project, item) {
    const state = fileAvailability.get(item.id) || {
      exists: Boolean(item.isBrief || item.externalUrl),
      sizeText: item.isBrief ? 'Siap diunduh (.md)' : `Taruh di ${item.localPath}`
    };
    const fmtClass = `fmt-${(item.format || 'md').toLowerCase()}`;
    const ready = state.exists;
    const btnClass = ready ? (item.isBrief ? 'action-outline' : 'action-ready') : 'action-outline';
    const btnText = ready ? 'Unduh' : 'Info';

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
          class="action-btn action-xs ${btnClass} trigger-dl-btn"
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
      slotIndicator.textContent = `${activeProjectIndex + 1} / ${PROJECTS.length}`;
    }

    const downloadRows = (p.downloads || []).map((item) => renderDownloadRowHTML(p, item)).join('');
    const highlightsHTML = (p.highlights || []).map((item) => `<li>${escapeHtml(item)}</li>`).join('');
    const tagsHTML = (p.tags || [])
      .map((tag) => `<span class="tag-item">${escapeHtml(tag)}</span>`)
      .join('');

    activeBay.innerHTML = `
      <div class="stage-top-grid">
        <div
          class="stage-visual inspect-dynamic-btn"
          role="button"
          tabindex="0"
          title="Klik untuk memperbesar gambar proyek"
        >
          <img src="${escapeHtml(p.image)}" alt="Tampilan ${escapeHtml(p.title)}" />
          <span class="stage-status">${escapeHtml(p.status)}</span>
          <span class="frame-caption">Perbesar</span>
        </div>

        <div class="stage-details">
          <div class="stage-meta-line">${escapeHtml(p.year)} — ${escapeHtml(p.role)}</div>
          <h3 class="stage-title">${escapeHtml(p.title)}</h3>
          <div class="stage-org">${escapeHtml(p.org)}</div>
          <p class="stage-desc">${escapeHtml(p.description)}</p>
          <ul class="stage-highlights">${highlightsHTML}</ul>
          <div class="stage-tags">${tagsHTML}</div>
          <div class="stage-actions">
            <button
              type="button"
              class="action-btn action-primary action-sm open-project-dl-modal"
              data-project-id="${escapeHtml(p.id)}"
            >
              Unduh Proyek
            </button>
            ${
              p.liveUrl
                ? `<a href="${escapeHtml(
                    p.liveUrl
                  )}" target="_blank" rel="noopener noreferrer" class="action-btn action-ready action-sm">Buka Live Demo ↗</a>`
                : ''
            }
            <a
              href="${escapeHtml(p.repoUrl || 'https://github.com/ridho2830')}"
              target="_blank"
              rel="noopener noreferrer"
              class="action-btn action-outline action-sm"
            >
              GitHub ↗
            </a>
          </div>
        </div>
      </div>

      <div class="download-box">
        <div class="download-box-head">
          <span>Paket Unduhan Proyek</span>
          <span>${(p.downloads || []).length} berkas</span>
        </div>
        <div class="download-grid-strip">${downloadRows}</div>
      </div>
    `;

    const inspectBox = activeBay.querySelector('.inspect-dynamic-btn');
    if (inspectBox) {
      const openProjectInspect = () => {
        openModal(
          p.title,
          p.image,
          p.description,
          `${p.year} — ${p.role}, ${p.org}`,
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
      <article class="grid-project">
        <div class="grid-project-visual" data-inspect-idx="${idx}" role="button" tabindex="0">
          <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)}" loading="lazy" />
          <span class="stage-status">${escapeHtml(p.status)}</span>
        </div>
        <div class="grid-project-body">
          <div class="stage-meta-line">${escapeHtml(p.year)} — ${escapeHtml(p.category)}</div>
          <h3 class="grid-project-title">${escapeHtml(p.title)}</h3>
          <p class="grid-project-summary">${escapeHtml(p.summary)}</p>
          <div class="stage-tags">
            ${(p.tags || [])
              .slice(0, 4)
              .map((t) => `<span class="tag-item">${escapeHtml(t)}</span>`)
              .join('')}
          </div>
          <div class="grid-project-actions">
            <button
              type="button"
              class="action-btn action-primary action-xs grid-dl-btn"
              data-project-id="${escapeHtml(p.id)}"
            >
              Unduh Proyek
            </button>
            <button
              type="button"
              class="action-btn action-outline action-xs grid-open-deck-btn"
              data-project-idx="${idx}"
            >
              Lihat Detail
            </button>
            ${
              p.liveUrl
                ? `<a href="${escapeHtml(
                    p.liveUrl
                  )}" target="_blank" rel="noopener noreferrer" class="action-btn action-ready action-xs">Live ↗</a>`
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

    projectsGridView.querySelectorAll('.grid-project-visual').forEach((thumb) => {
      thumb.addEventListener('click', () => {
        const idx = parseInt(thumb.dataset.inspectIdx || '0', 10);
        const p = PROJECTS[idx];
        if (p) {
          openModal(
            p.title,
            p.image,
            p.description,
            `${p.year} — ${p.role}, ${p.org}`,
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
      wolfSpeak(`Menampilkan ${p.shortLabel} (${p.downloads.length} berkas unduhan).`);
    }
  }

  function setProjectViewMode(mode) {
    const isDeck = mode === 'deck';
    if (projectsDeckView) projectsDeckView.hidden = !isDeck;
    if (projectsGridView) projectsGridView.hidden = isDeck;
    if (viewModeDeckBtn) {
      viewModeDeckBtn.classList.toggle('active', isDeck);
      viewModeDeckBtn.setAttribute('aria-pressed', String(isDeck));
    }
    if (viewModeGridBtn) {
      viewModeGridBtn.classList.toggle('active', !isDeck);
      viewModeGridBtn.setAttribute('aria-pressed', String(!isDeck));
    }
    SFX.tap();
  }

  if (prevProjectBtn) prevProjectBtn.addEventListener('click', () => selectProject(activeProjectIndex - 1));
  if (nextProjectBtn) nextProjectBtn.addEventListener('click', () => selectProject(activeProjectIndex + 1));
  if (viewModeDeckBtn) viewModeDeckBtn.addEventListener('click', () => setProjectViewMode('deck'));
  if (viewModeGridBtn) viewModeGridBtn.addEventListener('click', () => setProjectViewMode('grid'));

  renderCartridgeRack();
  renderActiveProjectBay();
  renderProjectsGridView();

  // ==================== 9. Download Center Modal ====================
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
      dlModalHeading.textContent = `Paket Unduhan — ${filtered[0].shortLabel}`;
      dlModalSub.textContent = `Pilih berkas untuk ${filtered[0].title}. Project Dossier (.md) selalu siap diunduh langsung.`;
    } else {
      dlModalHeading.textContent = 'Pusat Unduhan Semua Proyek';
      dlModalSub.textContent =
        'Unduh dokumentasi teknis (.md), installer Android (.apk), atau source code (.zip) dari 6 proyek selesai.';
    }

    dlModalList.innerHTML = filtered
      .map(
        (p) => `
      <div class="dl-project-group">
        <div class="dl-project-head">
          <span class="dl-project-head-title">${escapeHtml(p.title)}</span>
          <span class="dl-project-head-code">${escapeHtml(p.year)}</span>
        </div>
        <div>
          ${(p.downloads || []).map((item) => renderDownloadRowHTML(p, item)).join('')}
        </div>
      </div>
    `
      )
      .join('');

    if (projectId && filtered.length === 1) {
      const showAllWrap = document.createElement('div');
      showAllWrap.style.marginTop = '4px';
      showAllWrap.innerHTML = `<button type="button" class="action-btn action-outline action-xs" id="dl-show-all-btn">Tampilkan Semua 6 Proyek</button>`;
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

  if (navDownloadBtn) navDownloadBtn.addEventListener('click', () => openDownloadCenter(null));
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
      showToast('Katalog diunduh', 'Rafly-Ridho-Portfolio-Catalog.md berhasil dibuat.', true);
      wolfSpeak('Katalog lengkap 6 proyek sudah diunduh!');
      triggerBlobDownload('Rafly-Ridho-Portfolio-Catalog.md', buildFullCatalogMarkdown());
    });
  }

  // ==================== 10. Archive Filter ====================
  const questFilterBtns = document.querySelectorAll('[data-quest-filter]');
  const archiveEntries = document.querySelectorAll('.ledger-entry[data-quest-cat]');

  questFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.questFilter;
      questFilterBtns.forEach((b) => b.classList.toggle('active', b === btn));
      archiveEntries.forEach((entry) => {
        entry.hidden = cat !== 'all' && entry.dataset.questCat !== cat;
      });
      SFX.tap();
    });
  });

  // ==================== 11. Inspector Lightbox Modal ====================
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
    if (modalTitleText) modalTitleText.textContent = 'Pratinjau';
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
        trigger.dataset.title || 'Pratinjau',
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

  // ==================== 12. Copy Email & Escape Shortcut ====================
  const copyEmailBtn = document.getElementById('copy-email-btn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = 'www.inya2830@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        SFX.confirm();
        showToast('Disalin', `Alamat email disalin: ${email}`);
        wolfSpeak('Alamat email masuk clipboard!');
      } catch (_) {
        showToast('Email', email);
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (dlModal && dlModal.classList.contains('open')) closeDownloadCenter();
      else if (modal && modal.classList.contains('open')) closeModal();
    }
  });

  // ==================== 13. Volumetric 3D Button Rigid-Body Spring & Torque Physics ====================
  (function init3DButtonPhysics() {
    const BTN_SELECTOR =
      '.action-btn, .quiet-tool, .menu-trigger, .tab-filter, .switch-btn, .selector-tab, .step-btn, .entry-link, .social-link, .modal-close-btn, .pose-thumb';
    const SPARK_COLORS = ['#F7D794', '#FBA17E', '#FF9A00', '#EE6200'];
    const reducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const springState = new WeakMap();
    const activeSprings = new Set();
    let springRaf = 0;

    function getBaseDepth(el) {
      if (
        el.classList.contains('action-xs') ||
        el.classList.contains('quiet-tool') ||
        el.classList.contains('entry-link') ||
        el.classList.contains('pose-thumb') ||
        el.classList.contains('modal-close-btn') ||
        el.classList.contains('menu-trigger')
      ) {
        return 4;
      }
      if (
        el.classList.contains('action-sm') ||
        el.classList.contains('tab-filter') ||
        el.classList.contains('switch-btn') ||
        el.classList.contains('step-btn') ||
        el.classList.contains('social-link')
      ) {
        return 5;
      }
      return 6;
    }

    function getSpring(el) {
      let s = springState.get(el);
      if (!s) {
        s = {
          el,
          baseDepth: getBaseDepth(el),
          y: 0,
          vy: 0,
          targetY: 0,
          rx: 0,
          vrx: 0,
          targetRx: 0,
          ry: 0,
          vry: 0,
          targetRy: 0,
          pressed: false
        };
        springState.set(el, s);
      }
      return s;
    }

    function applyButtonState(s) {
      const ratio = s.baseDepth > 0 ? s.y / s.baseDepth : 0;
      const depth = Math.max(0.8, s.baseDepth - s.y);
      const sx = 1 + ratio * 0.038;
      const sy = 1 - ratio * 0.062;
      s.el.style.setProperty('--btn-y', `${s.y.toFixed(2)}px`);
      s.el.style.setProperty('--btn-depth', `${depth.toFixed(2)}px`);
      s.el.style.setProperty('--btn-sx', sx.toFixed(4));
      s.el.style.setProperty('--btn-sy', sy.toFixed(4));
      s.el.style.setProperty('--tilt-x', `${s.rx.toFixed(2)}deg`);
      s.el.style.setProperty('--tilt-y', `${s.ry.toFixed(2)}deg`);
    }

    function tickSprings() {
      if (!activeSprings.size) {
        springRaf = 0;
        return;
      }

      activeSprings.forEach((s) => {
        if (!s.el.isConnected) {
          activeSprings.delete(s);
          return;
        }
        // Coupled 3-DOF under-damped spring (vertical plunge + angular torque wobble)
        const kY = s.pressed ? 0.38 : 0.23;
        const dY = s.pressed ? 0.6 : 0.73;
        s.vy = (s.vy + (s.targetY - s.y) * kY) * dY;
        s.y += s.vy;

        const kR = s.pressed ? 0.32 : 0.21;
        const dR = s.pressed ? 0.62 : 0.72;
        s.vrx = (s.vrx + (s.targetRx - s.rx) * kR) * dR;
        s.rx += s.vrx;
        s.vry = (s.vry + (s.targetRy - s.ry) * kR) * dR;
        s.ry += s.vry;

        applyButtonState(s);

        const settled =
          !s.pressed &&
          Math.abs(s.targetY - s.y) < 0.04 &&
          Math.abs(s.vy) < 0.04 &&
          Math.abs(s.targetRx - s.rx) < 0.08 &&
          Math.abs(s.vrx) < 0.08 &&
          Math.abs(s.targetRy - s.ry) < 0.08 &&
          Math.abs(s.vry) < 0.08;

        if (settled) {
          s.y = s.targetY;
          s.vy = 0;
          s.rx = s.targetRx;
          s.vrx = 0;
          s.ry = s.targetRy;
          s.vry = 0;
          applyButtonState(s);
          activeSprings.delete(s);
        }
      });

      springRaf = activeSprings.size ? requestAnimationFrame(tickSprings) : 0;
    }

    function wakeSpring(s) {
      activeSprings.add(s);
      if (!springRaf) springRaf = requestAnimationFrame(tickSprings);
    }

    function spawnPushSparks(x, y) {
      if (reducedMotion) return;
      const count = 7;
      for (let i = 0; i < count; i++) {
        const p = document.createElement('span');
        p.className = 'physics-spark';
        p.style.background = SPARK_COLORS[i % SPARK_COLORS.length];
        p.style.left = `${x - 3}px`;
        p.style.top = `${y - 3}px`;
        document.body.appendChild(p);

        const angle = -Math.PI * 0.12 - Math.random() * Math.PI * 0.76;
        const speed = 2.6 + Math.random() * 3.6;
        let px = 0;
        let py = 0;
        const vx = Math.cos(angle) * speed * (Math.random() > 0.5 ? 1 : -1);
        let vy = Math.sin(angle) * speed - 1.6;
        let life = 1;

        function stepSpark() {
          vy += 0.36;
          px += vx;
          py += vy;
          life -= 0.045;
          if (life <= 0) {
            p.remove();
            return;
          }
          p.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) scale(${life.toFixed(2)})`;
          p.style.opacity = life.toFixed(2);
          requestAnimationFrame(stepSpark);
        }
        requestAnimationFrame(stepSpark);
      }
    }

    // Smooth 3D magnetic perspective tilt on hover
    document.addEventListener(
      'pointermove',
      (e) => {
        if (reducedMotion) return;
        const btn = e.target.closest(BTN_SELECTOR);
        if (!btn) return;
        const rect = btn.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        const s = getSpring(btn);
        const tiltAmp = s.pressed ? 11 : 6.5;
        s.targetRx = -ny * tiltAmp;
        s.targetRy = nx * tiltAmp;
        wakeSpring(s);
      },
      { passive: true }
    );

    document.addEventListener('pointerout', (e) => {
      const btn = e.target.closest(BTN_SELECTOR);
      if (!btn || (e.relatedTarget && btn.contains(e.relatedTarget))) return;
      const s = springState.get(btn);
      if (!s) return;
      s.targetRx = 0;
      s.targetRy = 0;
      if (s.pressed) {
        s.pressed = false;
        s.targetY = 0;
        s.vy = -3.2;
      }
      wakeSpring(s);
    });

    // Physical Push Down (with off-center rotational torque impulse!)
    document.addEventListener('pointerdown', (e) => {
      const btn = e.target.closest(BTN_SELECTOR);
      if (!btn) return;
      const s = getSpring(btn);
      const rect = btn.getBoundingClientRect();
      const nx = rect.width ? ((e.clientX - rect.left) / rect.width - 0.5) * 2 : 0;
      const ny = rect.height ? ((e.clientY - rect.top) / rect.height - 0.5) * 2 : 0;

      s.pressed = true;
      s.targetY = s.baseDepth;
      if (reducedMotion) {
        s.y = s.baseDepth;
        applyButtonState(s);
      } else {
        s.vy += 2.6;
        s.targetRx = -ny * 11;
        s.targetRy = nx * 11;
        s.vrx += -ny * 3.5;
        s.vry += nx * 3.5;
        wakeSpring(s);
        spawnPushSparks(e.clientX, e.clientY);
      }
      // Mechanical key switch down-clack
      tone(195, 'triangle', 0.032, 0.038);
    });

    // Elastic Spring Release + Up-Thock
    function releaseAllPressed() {
      let hadPressed = false;
      activeSprings.forEach((s) => {
        if (s.pressed) {
          hadPressed = true;
          s.pressed = false;
          s.targetY = 0;
          s.vy = -3.8; // upward elastic spring rebound impulse
          s.vrx *= -0.6;
          s.vry *= -0.6;
          wakeSpring(s);
        }
      });
      if (hadPressed) {
        tone(310, 'triangle', 0.028, 0.025);
      }
    }

    window.addEventListener('pointerup', releaseAllPressed, { passive: true });
    window.addEventListener('pointercancel', releaseAllPressed, { passive: true });

    // Keyboard Enter/Space physical push support
    document.addEventListener('keydown', (e) => {
      if (e.repeat || (e.key !== 'Enter' && e.key !== ' ')) return;
      const btn = e.target.closest && e.target.closest(BTN_SELECTOR);
      if (!btn) return;
      const s = getSpring(btn);
      s.pressed = true;
      s.targetY = s.baseDepth;
      s.vy += 2.4;
      wakeSpring(s);
    });

    document.addEventListener('keyup', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      releaseAllPressed();
    });
  })();

  probeDownloadFiles();
})();
