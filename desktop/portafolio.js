(() => {
  const root = document.documentElement;
  const updateScale = () => root.style.setProperty('--scale', String(root.clientWidth / 1920));
  updateScale();
  window.addEventListener('resize', updateScale, { passive: true });

  const byId = id => document.querySelector('[data-node-id="' + id + '"]');
  byId('90:7371').addEventListener('click', () => { location.hash = 'proyectos'; });
  const about = document.getElementById('sobre-mi');
  const desktopWindows = [...about.querySelectorAll('[data-name^="Ventana · "]')];
  const biography = byId('90:7913');
  const folder = about.querySelector('[data-name="Carpetas"]');
  folder.setAttribute('aria-label', 'Abrir las ventanas de Sobre mí');

  function windowContent(panel) {
    const content = document.createElement('div');
    content.className = 'window-copy';
    if (panel.contains(biography)) {
      biography.querySelectorAll('p').forEach(paragraph => {
        const copy = paragraph.textContent.trim().replaceAll('\u200b', '');
        if (!copy) return;
        const text = document.createElement('p');
        text.textContent = copy;
        content.append(text);
      });
    } else {
      const image = panel.querySelector('[data-name^="image "] img');
      if (image) {
        const photo = document.createElement('img');
        photo.src = image.src;
        const labels = {
          'Ventana · me.exe': 'Retrato de Luis Manuel Rubio',
          'Ventana · City.exe': 'Bandera de Barranquilla',
          'Ventana · U.exe': 'Universidad Sergio Arboleda'
        };
        photo.alt = labels[panel.dataset.name] || '';
        content.append(photo);
      }
    }
    return content;
  }

  const dialog = document.createElement('dialog');
  dialog.className = 'bio-dialog';
  document.body.append(dialog);
  function openWindow(panel) {
    const title = panel.dataset.name.split(' · ')[1];
    dialog.replaceChildren();
    dialog.setAttribute('aria-label', title);
    const bar = document.createElement('div');
    bar.className = 'window-bar';
    bar.append(title);
    const closeButton = document.createElement('button');
    closeButton.textContent = '×';
    closeButton.setAttribute('aria-label', 'Cerrar ventana');
    closeButton.addEventListener('click', () => dialog.close());
    bar.append(closeButton);
    dialog.append(bar, windowContent(panel));
    dialog.showModal();
    closeButton.focus();
  }
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });

  function bindControl(control, label, activate) {
    control.setAttribute('role', 'button');
    control.setAttribute('tabindex', '0');
    control.setAttribute('aria-label', label);
    control.addEventListener('click', activate);
    control.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        activate();
      }
    });
  }
  desktopWindows.forEach(panel => {
    panel.querySelectorAll('[data-name="Cerrar"],[data-name="Minimizar"],[data-name="Maximizar"]').forEach(control => {
      const action = control.dataset.name;
      bindControl(control, action + ' ' + panel.dataset.name.split(' · ')[1], () => {
        if (action === 'Maximizar') openWindow(panel);
        else {
          panel.hidden = true;
          folder.focus();
        }
      });
    });
  });
  const opening = [
    {center:'968.04px 358.5px', rise:56.01, delay:40, duration:270},
    {center:'484px 539px', rise:70.45, delay:335, duration:210},
    {center:'851px 726.5px', rise:34.10, delay:570, duration:210},
    {center:'1108.5px 871.5px', rise:34.10, delay:805, duration:210}
  ];
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const mobilePanels = new Map();
  let openingAnimations = [];

  function revealWindows() {
    openingAnimations.forEach(animation => animation.cancel());
    openingAnimations = [];
    if (!reducedMotion.matches) {
      desktopWindows.forEach((panel, index) => {
        if (panel.hidden) return;
        const timing = opening[index];
        for (const [element, origin, rise] of [
          [panel, timing.center, timing.rise],
          [mobilePanels.get(panel), 'center', Math.min(timing.rise, 24)]
        ]) {
          element.style.transformOrigin = origin;
          openingAnimations.push(element.animate([
            {opacity:0, visibility:'hidden', translate:'0 ' + rise + 'px', scale:.68},
            {opacity:1, visibility:'visible', translate:'none', scale:1}
          ], {duration:timing.duration, delay:timing.delay, easing:'ease-out', fill:'backwards'}));
        }
      });
    }
    about.classList.remove('windows-waiting');
  }
  folder.addEventListener('click', () => {
    desktopWindows.forEach(panel => { panel.hidden = false; });
    revealWindows();
  });
  const mobile = document.createElement('div');
  mobile.className = 'mobile-windows';
  const heading = document.createElement('h2');
  heading.textContent = 'Sobre mí';
  mobile.append(heading);
  [desktopWindows[1],desktopWindows[0],...desktopWindows.slice(2)].forEach(panel => {
    const article = document.createElement('article');
    article.dataset.window = panel.dataset.name;
    mobilePanels.set(panel, article);
    const bar = document.createElement('div');
    const name = panel.dataset.name.split(' · ')[1];
    bar.className = 'window-bar';
    bar.append(name);
    const maximize = document.createElement('button');
    maximize.textContent = '□';
    maximize.setAttribute('aria-label', 'Ampliar ' + name);
    maximize.addEventListener('click', () => openWindow(panel));
    bar.append(maximize);
    const content = windowContent(panel);
    if (content.firstElementChild?.tagName === 'IMG') {
      const figure = document.createElement('figure');
      figure.append(content.firstElementChild);
      article.append(bar,figure);
    } else article.append(bar,content);
    mobile.append(article);
  });
  about.append(mobile);
  if (!reducedMotion.matches) about.classList.add('windows-waiting');
  let windowObserver;
  let sectionInView = false;
  function observeWindows() {
    windowObserver?.disconnect();
    const margin = Math.round(window.innerHeight * .35);
    windowObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !sectionInView) revealWindows();
      if (!entry.isIntersecting && !reducedMotion.matches) about.classList.add('windows-waiting');
      sectionInView = entry.isIntersecting;
    }, { rootMargin:'0px 0px -' + margin + 'px 0px' });
    windowObserver.observe(about);
  }
  observeWindows();
  window.addEventListener('resize', observeWindows, { passive:true });
  reducedMotion.addEventListener('change', event => {
    if (event.matches) revealWindows();
  });
})();
