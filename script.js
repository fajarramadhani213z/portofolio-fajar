/* Interaksi antarmuka dan pemuatan proyek dari config.js. */
(() => {
  'use strict';
  const data = window.PORTFOLIO || {};
  const $ = (selector) => document.querySelector(selector);
  const all = (selector) => document.querySelectorAll(selector);
  const text = (value, fallback = '') => typeof value === 'string' ? value : fallback;
  const safeLink = (value) => {
    try {
      const url = new URL(value);
      return ['https:', 'http:'].includes(url.protocol) ? url.href : '';
    } catch { return ''; }
  };
  const element = (tag, className, content) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (content !== undefined) node.textContent = content;
    return node;
  };

  all('[data-profile]').forEach(node => {
    const value = data[node.dataset.profile];
    if (typeof value === 'string') node.textContent = value;
  });
  all('[data-school]').forEach(node => {
    const value = data.education?.[node.dataset.school];
    if (typeof value === 'string') node.textContent = value;
  });
  all('[data-skill]').forEach(card => {
    const value = Number(data.skills?.[card.dataset.skill]);
    if (!Number.isFinite(value)) return;
    const score = Math.max(0, Math.min(100, value));
    card.querySelector('.skill-number').textContent = score;
    card.querySelector('[role="progressbar"]').setAttribute('aria-valuenow', score);
    card.querySelector('.progress span').style.setProperty('--progress', score + '%');
  });

  // Menu horizontal di desktop, menu hamburger pada layar sempit.
  const toggle = $('#menu-toggle');
  const nav = $('#main-nav');
  const setMenu = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
    nav.classList.toggle('is-open', open);
  };
  if (nav && toggle) {
    document.documentElement.classList.add('js');
    toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
    window.matchMedia('(min-width: 981px)').addEventListener('change', () => setMenu(false));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        toggle.focus();
      }
    });
    const current = nav.querySelector(`[data-page="${document.body.dataset.currentPage}"]`);
    if (current) current.setAttribute('aria-current', 'page');
  }
  const topButton = $('#back-top');
  if (topButton) {
    topButton.hidden = false;
    topButton.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
      $('#top').focus({ preventScroll: true });
    });
  }

  const email = text(data.email).trim();
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    $('#email-link').href = 'mailto:' + email;
    $('#email-link').textContent = email;
    $('#email-link').hidden = false;
    $('#email-empty').hidden = true;
  }
  for (const [key, label] of [['github', 'GitHub'], ['instagram', 'Instagram']]) {
    const url = safeLink(data[key]);
    if (!url) continue;
    const link = element('a', 'social-link', label + ' ↗');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    $('#social-links').append(link);
    $('#social-empty').hidden = true;
  }

  const viewer = $('#viewer');
  let previousFocus;
  const canOpenDialog = viewer && typeof viewer.showModal === 'function';
  function openDetail(item, source) {
    if (!canOpenDialog) return;
    previousFocus = source;
    $('#viewer-title').textContent = item.title;
    $('#viewer-description').textContent = item.description;
    $('#viewer-type').textContent = 'PROYEK';
    const img = $('#viewer-image');
    img.hidden = !item.image;
    if (item.image) {
      img.referrerPolicy = 'no-referrer';
      img.src = item.image;
      img.alt = item.title;
    }
    else { img.removeAttribute('src'); img.alt = ''; }
    $('#viewer-tech').textContent = item.tech || '';
    $('#viewer-tech').hidden = !item.tech;
    const url = safeLink(item.url);
    $('#viewer-link').hidden = !url;
    if (url) $('#viewer-link').href = url;
    else $('#viewer-link').removeAttribute('href');
    viewer.showModal();
  }
  if (canOpenDialog) {
    $('#viewer-close').addEventListener('click', () => viewer.close());
    viewer.addEventListener('close', () => previousFocus?.focus());
    viewer.addEventListener('click', event => {
      const bounds = viewer.getBoundingClientRect();
      if (event.target === viewer && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) viewer.close();
    });
  }

  /* ==========================================================================
     FOTO PROFIL / AVATAR
     ========================================================================== */
  function applyProfilePhoto() {
    const avatarImg = document.getElementById('avatar-img');
    const avatarInitials = document.getElementById('avatar-initials');
    if (!avatarImg || !avatarInitials) return;

    const config = window.SITE_CONFIG || window.CONFIG || window.config || window.PORTFOLIO || {};
    const photoUrl = typeof config.fotoprofil === 'string' ? config.fotoprofil.trim() : '';

    if (!photoUrl) {
      avatarImg.hidden = true;
      avatarInitials.hidden = false;
      return;
    }

    avatarImg.referrerPolicy = 'no-referrer';

    avatarImg.addEventListener('load', () => {
      avatarImg.hidden = false;
      avatarInitials.hidden = true;
    }, { once: true });

    avatarImg.addEventListener('error', (event) => {
      event.preventDefault();
      avatarImg.hidden = true;
      avatarInitials.hidden = false;
    }, { once: true });

    avatarImg.src = photoUrl;
  }

  window.applyProfilePhoto = applyProfilePhoto;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyProfilePhoto);
  } else {
    applyProfilePhoto();
  }

  function createCard(item, placeholder = false) {
    const card = element('article', 'project-card');
    card.dataset.slot = String(item.slot);
    let visual;
    if (item.image) {
      visual = element('a', 'project-art image-art');
      visual.href = item.image;
      visual.setAttribute('aria-label', 'Lihat gambar ' + item.title);
      const image = element('img');
      image.referrerPolicy = 'no-referrer';
      image.addEventListener('error', () => {
        const fallback = element('div', 'project-art empty-art');
        fallback.append(element('span', '', String(item.slot).padStart(2, '0')), element('small', '', 'GAMBAR BELUM TERSEDIA'));
        visual.replaceWith(fallback);
        item.image = '';
      }, { once: true });
      image.src = item.image;
      image.alt = item.title;
      image.loading = 'lazy';
      visual.append(image);
      visual.addEventListener('click', event => {
        if (!canOpenDialog || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        openDetail(item, visual);
      });
    } else {
      visual = element('div', 'project-art empty-art');
      visual.setAttribute('aria-hidden', 'true');
      visual.append(element('span', '', String(item.slot).padStart(2, '0')), element('small', '', 'PROJECT FILE'));
    }
    const copy = element('div', 'card-copy');
    copy.append(element('p', 'card-status', placeholder ? 'MENUNGGU KARYA' : 'DOKUMENTASI PROYEK'));
    copy.append(element('h3', '', item.title), element('p', '', item.description));
    if (item.tech) copy.append(element('p', 'tech', item.tech));
    if (!placeholder) {
      const actions = element('div', 'card-actions');
      if (canOpenDialog) {
        const button = element('button', 'detail-button', 'Lihat detail ↗');
        button.type = 'button';
        button.addEventListener('click', () => openDetail(item, button));
        actions.append(button);
      }
      const url = safeLink(item.url);
      if (url) {
        const link = element('a', 'text-link', 'Buka proyek ↗');
        link.href = url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        actions.append(link);
      }
      copy.append(actions);
    }
    card.append(visual, copy);
    return card;
  }

  // Hanya baca proyek yang didaftarkan di config.js; tanpa scan folder.
  const projectGallery = $('[data-project-gallery]');
  if (projectGallery) {
    const items = Object.entries(data.projects || {})
      .filter(([slot, meta]) => /^\d+$/.test(slot) && Number(slot) > 0 && meta && typeof meta === 'object')
      .sort(([a], [b]) => Number(a) - Number(b))
      .map(([slot, meta]) => {
        let image = '';
        try {
          const value = text(meta.image).trim();
          if (value) {
            const parsed = new URL(value, document.baseURI);
            if (['https:', 'http:', 'file:'].includes(parsed.protocol)) image = parsed.href;
          }
        } catch { /* URL tidak valid: tampilkan kartu tanpa gambar. */ }
        return {
          slot: Number(slot), image,
          title: text(meta.title).trim() || 'Proyek ' + String(slot).padStart(2, '0'),
          description: text(meta.description), tech: text(meta.tech), url: text(meta.url)
        };
      });
    const chosen = projectGallery.dataset.home === 'true' ? items.slice(0, 3) : items;
    projectGallery.replaceChildren(...chosen.map(item => createCard(item)));
    $('#projects-state').hidden = items.length > 0;
    $('#projects-state').textContent = 'Belum ada dokumentasi proyek yang ditambahkan.';
  }
})();
