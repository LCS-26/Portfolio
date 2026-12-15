(() => {
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.getElementById('menu');
  const setOpen = (open) => {
    menu?.classList.toggle('open', open);
    toggle?.setAttribute('aria-expanded', String(open));
  };
  if (toggle && menu) {
    toggle.addEventListener('click', () => setOpen(!menu.classList.contains('open')));
    menu.addEventListener('click', (e) => {
      if (e.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.classList.contains('open')) {
        setOpen(false);
        toggle.focus();
      }
    });
    document.addEventListener('click', (e) => {
      if (!menu.contains(e.target) && !toggle.contains(e.target)) setOpen(false);
    });
  }
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  const modal = document.getElementById('lightbox-modal');
  const modalImg = modal?.querySelector('img');
  const close = modal?.querySelector('.lightbox-close');
  if (!modal || !modalImg || !close) return;
  let previousFocus;
  const openImage = (image) => {
    previousFocus = image;
    modalImg.src = image.currentSrc || image.src;
    modalImg.alt = image.alt;
    modal.classList.add('visible');
    modal.setAttribute('aria-hidden', 'false');
    close.focus();
  };
  const closeImage = () => {
    modal.classList.remove('visible');
    modal.setAttribute('aria-hidden', 'true');
    modalImg.removeAttribute('src');
    previousFocus?.focus();
  };
  document.querySelectorAll('img.zoomable').forEach(image => {
    image.tabIndex = 0;
    image.setAttribute('role','button');
    image.setAttribute('aria-label', 'Enlarge ' + image.alt);
    image.addEventListener('click', () => openImage(image));
    image.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openImage(image);
      }
    });
  });
  close.addEventListener('click', closeImage);
  modal.addEventListener('click', e => {
    if (e.target === modal) closeImage();
  });
  modal.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeImage();
    if (e.key === 'Tab') {
      e.preventDefault();
      close.focus();
    }
  });
})();
