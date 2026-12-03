/* Interacciones de los componentes de Prototipo interactivo 2. */
(() => {
  'use strict';
  const byNode = (id, scope = document) => scope.querySelector('[data-node-id="' + id + '"]');
  const create = (tag, className, text) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text) element.textContent = text;
    return element;
  };
  const mobile = matchMedia('(max-width: 1024px)');
  for (const [id, text] of [[7382,'Mis habilidades'],[7411,'Mis herramientas'],[7516,'Proyectos'],[7430,'Contacto']]) {
    const target = byNode('90:' + id);
    const art = create('img', 'section-wordmark');
    art.src = 'desktop/assets/titulo-' + id + '.svg';
    art.alt = text;
    target.replaceChildren(art);
    target.setAttribute('role', 'heading');
    target.setAttribute('aria-level', '2');
  }
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  function makeButton(element, label, activate) {
    element.role = 'button';
    element.tabIndex = 0;
    element.setAttribute('aria-label', label);
    element.addEventListener('click', activate);
    element.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        if (!event.repeat) element.click();
      }
    });
  }

  function fitArt(element, originalWidth, availableWidth) {
    element.style.setProperty('--fit', Math.min(1, availableWidth / originalWidth));
  }

  function responsiveCollection(id, selector, className) {
    const root = byNode(id);
    const elements = [...root.querySelectorAll(selector)];
    const grid = create('div', 'collection-grid ' + className);
    root.append(grid);
    const placements = elements.map(element => {
      const datum = getComputedStyle(element);
      const width = parseFloat(datum.width);
      const height = parseFloat(datum.height);
      const place = document.createComment('Position de la capa');
      const box = create('div', 'art-cell');
      element.before(place);
      grid.append(box);
      box.style.aspectRatio = width + ' / ' + height;
      return { element, place, box, width };
    });
    const update = () => {
      for (const { element, place, box, width } of placements) {
        if (mobile.matches) {
          if (element.parentElement !== box) box.append(element);
          fitArt(element, width, box.clientWidth);
        } else {
          if (element.parentElement === box) place.after(element);
          element.style.removeProperty('--fit');
        }
      }
    };
    new ResizeObserver(update).observe(root);
    mobile.addEventListener('change', update);
    update();
    return elements;
  }

  responsiveCollection('90:7381', ':scope > [data-component^="Habilidades"]', 'skill-grid');

  const cassettes = responsiveCollection('90:7394', ':scope > [data-component$="CaseteInteractivo"]', 'cassette-grid');
  for (const cassette of cassettes) {
    const name = cassette.querySelector('[data-name^="Casete ·"]').dataset.name.split(' · ')[1];
    const picture = cassette.querySelector('img');
    const resting = picture.getAttribute('src');
    const playing = resting.replace(/\.svg$/, '-giro.svg');
    let pinned = false;
    let hovered = false;
    const update = () => {
      const active = pinned || hovered;
      cassette.classList.toggle('playing', active);
      cassette.setAttribute('aria-pressed', String(pinned));
      picture.setAttribute('src', active && !reduced.matches ? playing : resting);
    };
    makeButton(cassette, 'Reproducir casete de ' + name, () => { pinned = !pinned; update(); });
    cassette.addEventListener('pointerenter', event => { hovered = event.pointerType === 'mouse'; update(); });
    cassette.addEventListener('pointerleave', () => { hovered = false; update(); });
    cassette.addEventListener('blur', () => { pinned = false; update(); });
    reduced.addEventListener('change', update);
    update();
  }

  const records = [
  {
    "name": "Mascotas Muvdi",
    "discipline": "Transmedia · Diseño de personajes / 2025",
    "summary": "Cuatro personajes con historias propias invitan a descubrir el Parque Muvdi.",
    "slug": "mascotas-muvdi",
    "color": "#4b6900",
    "caption": 1193,
    "cover": 7507,
    "hotspot": 7519
  },
  {
    "name": "AC Valhalla",
    "discipline": "Redes sociales · Diseño de uniformes / 2024",
    "summary": "Contenido deportivo para redes y uniformes para mi primer club universitario.",
    "slug": "ac-valhalla",
    "color": "#7b1725",
    "caption": 1194,
    "cover": 7508,
    "hotspot": 7520
  },
  {
    "name": "Emotion Engine",
    "discipline": "Diseño móvil · Diseño de personajes · Investigación / 2026",
    "summary": "Registro diario, minijuegos y chat para el bienestar de estudiantes universitarios.",
    "slug": "emotion-engine",
    "color": "#7e2687",
    "caption": 1195,
    "cover": 7510,
    "hotspot": 7522
  },
  {
    "name": "LM Studios",
    "discipline": "Branding e identidad · Diseño web · Redes sociales · Transmedia / 2026",
    "summary": "Historias, personajes y universos propios en un proyecto personal de exploración creativa.",
    "slug": "lm-studios",
    "color": "#685600",
    "caption": 1196,
    "cover": 7512,
    "hotspot": 7524
  },
  {
    "name": "Galaxy United",
    "discipline": "Branding e identidad · Redes sociales · Diseño de uniformes · Diseño deportivo / 2026",
    "summary": "Una identidad para el club, sus uniformes y su campaña en redes.",
    "slug": "galaxy-united",
    "color": "#18253b",
    "caption": 1197,
    "cover": 7513,
    "hotspot": 7525
  },
  {
    "name": "El baúl de TukuToon",
    "discipline": "Transmedia · Diseño móvil · Diseño de empaques / 2026",
    "summary": "Empaque, aplicación y recuerdos digitales en una experiencia transmedia.",
    "slug": "el-baul-de-tukutoon",
    "color": "#184c83",
    "caption": 1198,
    "cover": 7511,
    "hotspot": 7523
  },
  {
    "name": "NX Play",
    "discipline": "Diseño móvil · Investigación / 2026",
    "summary": "Investigación en curso sobre un perfil que reúna las cuentas de videojuegos.",
    "slug": "nx-play",
    "color": "#4b2386",
    "caption": 1199,
    "cover": 7509,
    "hotspot": 7521
  },
  {
    "name": "Strix",
    "discipline": "Branding e identidad · Diseño web · Diseño de uniformes / 2025",
    "summary": "Dos caminos para personalizar uniformes deportivos.",
    "slug": "strix",
    "color": "#292529",
    "caption": 1200,
    "cover": 7506,
    "hotspot": 7518
  },
  {
    "name": "Football Life",
    "discipline": "Diseño móvil · Investigación · Gamificación / 2026",
    "summary": "Una experiencia móvil para aprender sobre fútbol a través del juego.",
    "slug": "football-life",
    "color": "#1b5b42",
    "caption": 1201,
    "cover": 7505,
    "hotspot": 7517
  }
];
  const gallery = byNode('90:7490');
  const backdrop = byNode('90:7491');
  const backgrounds = {
    'mascotas-muvdi': ['#c4d265', 'e1939.webp'],
    'ac-valhalla': ['#e10503', 'd8d60.webp'],
    'emotion-engine': ['#bfb5f5', '30489.webp'],
    'lm-studios': ['#fad91a', 'a1d23.webp'],
    'galaxy-united': ['#101d37', '0dc79.webp'],
    'el-baul-de-tukutoon': ['#2600ff', '6e5af.webp'],
    'nx-play': ['#38216a', 'b26fe.webp'],
    'strix': ['#39322c', 'a0701.webp'],
    'football-life': ['#124b35', '5f956.webp']
  };
  backdrop.setAttribute('aria-hidden', 'true');
  const sceneLayers = new Map(Object.entries(backgrounds).map(([slug, [color, source]]) => {
    const layer = create('div', 'project-scene');
    layer.style.backgroundColor = color;
    layer.dataset.project = slug;
    const art = create('img');
    art.alt = '';
    art.loading = 'lazy';
    art.decoding = 'async';
    art.src = 'proyectos/arte/' + source;
    layer.append(art);
    backdrop.append(layer);
    return [slug, layer];
  }));
  const panel = byNode('90:7493');
  const instruction = byNode('90:7498');
  const detail = create('div', 'gallery-detail');
  const heading = create('div', 'gallery-identity');
  const name = create('strong');
  const discipline = create('span');
  const summary = create('p', 'gallery-summary');
  const visit = create('a', 'gallery-open', 'Ver proyecto');
  const thumb = create('img', 'gallery-thumb');
  thumb.alt = '';
  heading.append(name, discipline);
  detail.append(thumb, heading, summary, visit);
  panel.append(detail);
  // Filas de variantes y columnas de portadas, en el orden de los nueve proyectos.
  const galleryLayouts = [[[9,387,348,416],[369,516,132,158],[513,516,132,158],[699.8,516,132,158],[894,516,132,158],[1088.3,516,132,158],[1282.5,516,132,158],[1476.8,516,132,158],[1671,516,132,158]],[[59.3,516,132,158],[203.3,387,348,416],[563.3,516,132,158],[707.3,516,132,158],[894,516,132,158],[1088.3,516,132,158],[1282.5,516,132,158],[1476.8,516,132,158],[1671,516,132,158]],[[109.5,516,132,158],[253.5,516,132,158],[397.5,387,348,416],[757.5,516,132,158],[901.5,516,132,158],[1088.3,516,132,158],[1282.5,516,132,158],[1476.8,516,132,158],[1671,516,132,158]],[[117,516,132,158],[303.8,516,132,158],[447.8,516,132,158],[591.8,387,348,416],[951.8,516,132,158],[1095.8,516,132,158],[1282.5,516,132,158],[1476.8,516,132,158],[1671,516,132,158]],[[117,516,132,158],[311.3,516,132,158],[498,516,132,158],[642,516,132,158],[786,387,348,416],[1146,516,132,158],[1290,516,132,158],[1476.8,516,132,158],[1671,516,132,158]],[[117,516,132,158],[311.3,516,132,158],[505.5,516,132,158],[692.3,516,132,158],[836.3,516,132,158],[980.3,387,348,416],[1340.3,516,132,158],[1484.3,516,132,158],[1671,516,132,158]],[[117,516,132,158],[311.3,516,132,158],[505.5,516,132,158],[699.8,516,132,158],[886.5,516,132,158],[1030.5,516,132,158],[1174.5,387,348,416],[1534.5,516,132,158],[1678.5,516,132,158]],[[117,516,132,158],[311.3,516,132,158],[505.5,516,132,158],[699.8,516,132,158],[894,516,132,158],[1080.8,516,132,158],[1224.8,516,132,158],[1368.8,387,348,416],[1728.8,516,132,158]],[[117,516,132,158],[311.3,516,132,158],[505.5,516,132,158],[699.8,516,132,158],[894,516,132,158],[1088.3,516,132,158],[1275,516,132,158],[1419,516,132,158],[1563,387,348,416]]];
  const cards = [];
  const mobileGrid = create('div', 'project-grid');
  gallery.append(mobileGrid);
  function select(record) {
    panel.classList.toggle('has-preview', Boolean(record));
    instruction.hidden = Boolean(record);
    const layout = !mobile.matches && record ? galleryLayouts[records.indexOf(record)] : null;
    gallery.classList.toggle('previewing', Boolean(layout));
    gallery.classList.toggle('has-project-scene', Boolean(record));
    for (const [slug, layer] of sceneLayers) {
      layer.classList.toggle('active', slug === record?.slug);
    }
    cards.forEach((card, index) => {
      card.link.classList.toggle('selected-cover', record === card.record);
      ['left','top','width','height'].forEach((prop, axis) => {
        if (layout) card.link.style[prop] = layout[index][axis] + 'px';
        else card.link.style.removeProperty(prop);
      });
    });
    if (!record) return;
    name.textContent = record.name;
    discipline.textContent = record.discipline;
    summary.textContent = record.summary;
    visit.href = record.href;
    thumb.src = record.image;
    panel.style.setProperty('--case-color', record.color);
  }
  for (const record of records) {
    const link = byNode('90:' + record.hotspot);
    const cover = byNode('90:' + record.cover);
    const caption = byNode('185:' + record.caption);
    record.image = cover.querySelector('img').getAttribute('src');
    record.href = 'proyectos/' + record.slug + '/index.html';
    link.href = record.href;
    link.classList.add('project-link');
    link.setAttribute('aria-label', 'Ver proyecto ' + record.name);
    const place = document.createComment(record.name);
    link.before(place);
    cover.classList.add('project-cover');
    caption.classList.add('project-caption');
    link.append(cover, caption);
    link.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') select(record); });
    link.addEventListener('focus', () => select(record));
    cards.push({ link, place, record });
  }
  function arrangeGallery() {
    for (const { link, place } of cards) {
      if (mobile.matches) mobileGrid.append(link);
      else place.after(link);
    }
    select(null);
  }
  arrangeGallery();
  mobile.addEventListener('change', arrangeGallery);
  gallery.addEventListener('pointerleave', () => { if (!gallery.contains(document.activeElement)) select(null); });
  gallery.addEventListener('focusout', event => { if (!gallery.contains(event.relatedTarget)) select(null); });

  const phone = byNode('90:8677');
  const on = byNode('90:8769');
  const screenLight = byNode('90:8768');
  const social = [['90:8740','90:7448'],['90:8748','90:7446'],['90:8754','90:7447'],['90:8761','90:7447']];
  const links = social.map(([id, source]) => {
    const original = byNode(id);
    const link = create('a');
    for (const attr of original.attributes) link.setAttribute(attr.name, attr.value);
    link.href = byNode(source).href;
    if (!link.href.startsWith('mailto:')) { link.target = '_blank'; link.rel = 'noopener noreferrer'; }
    link.replaceChildren(...original.childNodes);
    original.replaceWith(link);
    return link;
  });
  let powered = false;
  function togglePhone(next) {
    powered = next;
    phone.classList.toggle('powered', powered);
    screenLight.setAttribute('aria-hidden', 'true');
    on.tabIndex = powered ? -1 : 0;
    on.setAttribute('aria-hidden', String(powered));
    for (const link of links) {
      link.inert = !powered;
      link.tabIndex = powered ? 0 : -1;
    }
  }
  let bootTimer;
  function bootPhone() {
    if (powered || phone.classList.contains('booting')) return;
    phone.classList.add('booting');
    bootTimer = setTimeout(() => { phone.classList.remove('booting'); togglePhone(true); }, reduced.matches ? 0 : 230);
  }
  phone.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') bootPhone(); });
  makeButton(on, 'Encender el teléfono de contacto', () => {
    bootPhone();
    if (on.matches(':focus-visible')) setTimeout(() => links[0].focus({preventScroll:true}), 240);
  });
  phone.addEventListener('click', event => {
    if (!powered && !event.target.closest('a')) bootPhone();
  });
  const powerKey = byNode('90:8772');
  makeButton(powerKey, 'Encender o apagar la pantalla', event => {
    event.stopPropagation();
    clearTimeout(bootTimer);
    phone.classList.remove("booting");
    if (powered) togglePhone(false); else bootPhone();
  });
  togglePhone(false);
  new ResizeObserver(() => fitArt(phone, 1153, phone.closest('section').clientWidth - 12)).observe(phone.closest('section'));
  for (const [index, id] of ['inicio','sobre-mi','habilidades','proyectos','contacto'].entries()) {
    const link = byNode('90:' + (7441 + index));
    link.addEventListener('click', () => { location.hash = id; });
  }
})();

