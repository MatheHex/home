// Complete recipes, individual materials and scene pack validation all stay
// with the original controllers. This view only routes their native controls.
const atlas = {
  'nocturne': './art/atlas/nocturne.webp',
  'auroral': './art/atlas/auroral.webp',
  'sidereal': './art/atlas/sidereal.webp',
  'gilt': './art/atlas/gilt.webp',
  'ricepaper': './art/atlas/ricepaper.webp',
  'abyssal': './art/atlas/abyssal.webp',
  'analog-afterimage': './art/atlas/analog-afterimage.webp',
  'art31-01': './art/atlas/art31-01.webp',
  'art31-02': './art/atlas/art31-02.webp',
  'art31-03': './art/atlas/art31-03.webp',
  'art31-04': './art/atlas/art31-04.webp',
  'art31-05': './art/atlas/art31-05.webp',
  'art31-06': './art/atlas/art31-06.webp',
  'art31-07': './art/atlas/art31-07.webp',
  'art31-08': './art/atlas/art31-08.webp',
  'art31-09': './art/atlas/art31-09.webp',
  'art31-10': './art/atlas/art31-10.webp',
  'art31-11': './art/atlas/art31-11.webp',
  'art31-12': './art/atlas/art31-12.webp',
  'art31-13': './art/atlas/art31-13.webp',
  'art31-14': './art/atlas/art31-14.webp',
  'art31-15': './art/atlas/art31-15.webp',
  'art31-16': './art/atlas/art31-16.webp',
  'art31-17': './art/atlas/art31-17.webp',
  'art31-18': './art/atlas/art31-18.webp',
  'art31-19': './art/atlas/art31-19.webp',
  'art31-20': './art/atlas/art31-20.webp',
  'aurora': './art/atlas/aurora.webp',
  'bamboo': './art/atlas/bamboo.webp',
  'cloisonne': './art/atlas/cloisonne.webp',
  'copper': './art/atlas/copper.webp',
  'court': './art/atlas/court.webp',
  'crystal': './art/atlas/crystal.webp',
  'flowing-nocturne': './art/atlas/flowing-nocturne.webp',
  'forest': './art/atlas/forest.webp',
  'gravity-mercury': './art/atlas/gravity-mercury.webp',
  'ink-resonance': './art/atlas/ink-resonance.webp',
  'inkstone': './art/atlas/inkstone.webp',
  'lacquer': './art/atlas/lacquer.webp',
  'lake': './art/atlas/lake.webp',
  'landscape': './art/atlas/landscape.webp',
  'moontide-suite': './art/atlas/moontide-suite.webp',
  'moonwhite-mist': './art/atlas/moonwhite-mist.webp',
  'neon': './art/atlas/neon.webp',
  'optic-nocturne': './art/atlas/optic-nocturne.webp',
  'origami': './art/atlas/origami.webp',
  'orrery': './art/atlas/orrery.webp',
  'pearl': './art/atlas/pearl.webp',
  'sandgold-erosion': './art/atlas/sandgold-erosion.webp',
  'spark-crown-night': './art/atlas/spark-crown-night.webp',
  'spectral-topology': './art/atlas/spectral-topology.webp',
  'stardust-nocturne': './art/atlas/stardust-nocturne.webp',
  'stars': './art/atlas/stars.webp',
  'stellar': './art/atlas/stellar.webp',
  'velour': './art/atlas/velour.webp',
  'vitrail': './art/atlas/vitrail.webp',
};

function node(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text != null) el.textContent = text;
  return el;
}

function glyph(name) {
  const paths = {
    close: 'M5 5l14 14M5 19 19 5',
    search: 'M18 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5.5 5.5',
    keys: 'M2 5h20v14H2zM6 5v8h2V5M16 5v8h2V5M7 13v6M17 13v6M12 5v14',
    check: 'M4 12.5l5 5L20 6.5',
    next: 'M8.5 4.5 16 12l-7.5 7.5',
    down: 'M5 9l7 7 7-7',
    up: 'M12 17V2m-6 6 6-6 6 6M3 14v7h18v-7',
    load: 'M12 2v15m-6-6 6 6 6-6M3 14v7h18v-7',
    reset: 'M5 4v5h5M5 9a8 8 0 1 1 0 7',
    edit: 'M5 14.5 16 3.5l4.5 4.4-11 11-6 1.6zM13.5 6 18 10.4',
    bookmark: 'M5.5 3h13v18L12 16.8 5.5 21z',
  };
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  const path = document.createElementNS(svg.namespaceURI, 'path');
  path.setAttribute('d', paths[name]);
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('class', 'at-glyph');
  svg.append(path);
  return svg;
}

function previewKeyboard(stage) {
  const keyboard = stage.querySelector('.theme-preview-keyboard');
  const pitches = [4, 6, 8];
  const active = Array.from(keyboard.querySelectorAll('.key:not([data-preview-static])'));
  const chromatic = Array.from(keyboard.querySelectorAll('.key.black'));
  // F3 .. D5. Retain the exact nodes used by the preview renderer, so C4,
  // E4 and G4 land on their own white keys with the correct black key gaps.
  const keys = [];
  for (let i = 0; i < 13; i++) {
    const white = active[pitches.indexOf(i)] || node('div', 'key');
    if (!pitches.includes(i)) white.dataset.previewStatic = '';
    white.style.setProperty('--at-key', i);
    keys.push(white);
  }
  for (const i of [1, 2, 3, 5, 6, 8, 9, 10, 12]) {
    const black = chromatic.shift() || node('div', 'key black');
    black.dataset.previewStatic = '';
    black.style.setProperty('--at-key', i);
    keys.push(black);
  }
  keyboard.replaceChildren(...keys);
  stage.querySelectorAll('.theme-preview-roll .note').forEach((el, i) => {
    el.style.setProperty('--at-key', pitches[i]);
    el.dataset.pitch = [60, 64, 67][i];
  });
}

export function mountAtelier() {
  const dialog = document.getElementById('themeDialog');
  if (!dialog || dialog.classList.contains('mm-atelier')) return;
  const get = id => document.getElementById(id);
  const find = selector => dialog.querySelector(selector);
  const all = selector => Array.from(dialog.querySelectorAll(selector));
  const stage = get('themePreview');
  const body = find('.theme-body');
  const testbed = find('.theme-testbed');
  if (!stage || !body || !testbed) return;
  previewKeyboard(stage);
  dialog.classList.add('mm-atelier');

  const shortNotes = new Set(all('[data-theme-note-skin]').map(el => el.dataset.themeNoteSkin));
  const sizeNotes = () => stage.classList.toggle('at-short', shortNotes.has(get('themeNoteSkin').value));
  sizeNotes();
  document.addEventListener('pianoroll-theme-change', sizeNotes, true);

  const heading = find('.dialog-head');
  const title = get('themeTitle');
  const close = get('themeClose');
  const menu = find('.art20-jumps');
  const panels = {};
  const tabs = {};
  const actions = find('.art20-actions');
  const packStatus = get('art20PackStatus');
  const packConfirm = get('art20PackConfirm');
  const packTitle = get('art20Title');
  const favorites = get('themeFavorites');
  const controls = find('.theme-custom');
  const album = find('.theme-album');
  const cabinet = find('.theme-cabinet');
  const spark = find('.theme-flash-recommendation');
  const reset = get('themeReset');
  const baseline = get('themeBaseline');
  const footer = find('.theme-footer');
  const options = find('.theme-options');
  const status = get('themeSaveStatus');
  const selectedName = get('themeTestbedTitle');
  const play = get('themePreviewButton');
  const recipe = find('.theme-recipe');
  const families = all('.theme-pack-card');
  const buttons = new Map(all('[data-theme-preset]').map(el => [el.dataset.themePreset, el]));
  const labels = new Map();
  const variants = new Map();
  const details = node('div', 'at-variants');
  const series = [
    ['画境五章', ['nocturne', 'auroral', 'sidereal', 'gilt', 'ricepaper']],
    ['炫彩场景', ['ink-resonance', 'sandgold-erosion', 'spectral-topology', 'gravity-mercury', 'analog-afterimage', 'lake', 'stellar', 'forest', 'court']],
    ['普通场景', ['crystal', 'aurora', 'cloisonne', 'abyssal', 'inkstone', 'velour']],
    ['演奏光场', ['moontide-suite', 'spark-crown-night', 'stardust-nocturne', 'moonwhite-mist', 'flowing-nocturne', 'optic-nocturne']],
    ['二十种画风', Array.from(buttons.keys()).filter(id => id.startsWith('art31-'))],
    ['经典画布', ['bamboo', 'neon', 'stars', 'landscape']],
    ['旧版搭配', ['vitrail', 'lacquer', 'copper', 'origami', 'orrery', 'pearl']],
  ];
  const known = new Set(series.flatMap(([, ids]) => ids));
  const others = Array.from(buttons.keys()).filter(id => !known.has(id));
  if (others.length) series.push(['其他场景', others]);

  function button(text, className, icon) {
    const el = node('button', className, text);
    el.type = 'button';
    if (icon) el.prepend(glyph(icon));
    return el;
  }
  function selectOption(select, value) {
    if (select.disabled) return;
    select.value = value;
    if (select.value === value) select.dispatchEvent(new Event('change', {bubbles: true}));
  }
  function cover(id, fallback) {
    const image = node('img', 'at-cover');
    image.alt = '';
    image.loading = 'lazy';
    image.decoding = 'async';
    image.width = 420;
    image.height = 230;
    image.draggable = false;
    const src = atlas[id] || fallback;
    if (src) image.src = src;
    return image;
  }
  function panel(key, trigger, caption, element = node('section')) {
    element.id ||= 'at-panel-' + key;
    trigger.id ||= 'at-tab-' + key;
    trigger.textContent = caption;
    trigger.setAttribute('role', 'tab');
    trigger.setAttribute('aria-controls', element.id);
    element.classList.add('at-panel');
    element.setAttribute('role', 'tabpanel');
    element.setAttribute('aria-labelledby', trigger.id);
    tabs[key] = trigger;
    panels[key] = element;
    menu.append(trigger);
    // Supplant the old scroll-to-heading shortcuts. All component, preview,
    // persistence and file handlers stay bound to their original elements.
    trigger.addEventListener('click', event => {
      event.stopImmediatePropagation();
      showPanel(key);
    }, true);
    return element;
  }
  function showPanel(key) {
    const enteringPreview = key === 'preview' && dialog.dataset.atView !== 'preview';
    dialog.dataset.atView = key;
    for (const [name, tab] of Object.entries(tabs)) {
      const active = name === key;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      if (name !== 'preview') panels[name].hidden = !active;
    }
    testbed.setAttribute('role', key === 'preview' ? 'tabpanel' : 'region');
    testbed.setAttribute('aria-labelledby', key === 'preview' ? tabs.preview.id : selectedName.id);
    if (enteringPreview && dialog.open) play.click();
  }
  menu.setAttribute('role', 'tablist');
  menu.setAttribute('aria-label', '主题与特效');
  close.replaceChildren(glyph('close'));
  const gallery = panel('gallery', get('art20JumpScenes'), '主题画册');
  const mix = panel('mix', get('art20JumpMix'), '自由搭配');
  panel('preview', get('art20JumpPreview'), '落键预览', testbed);
  const saves = panel('saved', get('art20JumpFavorites'), '我的搭配');
  const packs = panel('packs', button(), '场景包');
  menu.addEventListener('keydown', event => {
    const list = Object.values(tabs);
    const index = list.indexOf(event.target);
    if (index < 0 || event.altKey || event.metaKey || event.ctrlKey) return;
    const next = {ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: list.length - 1}[event.key];
    if (next === undefined) return;
    event.preventDefault();
    list[(next + list.length) % list.length].focus();
  });
  heading.replaceChildren(title, menu, close);

  const pane = node('div', 'at-stage');
  const nameBar = node('div', 'theme-testbed-heading');
  const caption = node('div', 'at-caption');
  const marker = node('span', 'at-series');
  const variantName = node('span', 'at-variant-name');
  const effectAlert = node('div', 'at-effect-alert');
  const storage = node('div', 'at-storage');
  const spot = node('div', 'at-spot');
  play.replaceChildren(glyph('keys'), '试看落键');
  caption.append(marker, selectedName, variantName);
  nameBar.append(caption, play);
  pane.append(stage);
  effectAlert.append(get('themeEffectStatus'), get('themeEffectRetry'));
  for (const family of families) {
    const variantsForScene = family.querySelector('.theme-pack-variants');
    if (!variantsForScene) continue;
    variants.set(family.dataset.themePack, variantsForScene);
    details.append(variantsForScene);
  }
  for (const [label, id] of [['参考线', 'themeGuides'], ['减少动态', 'themeReducedMotion']]) {
    const check = get(id);
    check.parentElement.replaceChildren(check, node('span', '', label));
  }
  reset.replaceChildren(glyph('reset'), '恢复竹影');
  reset.title = '恢复基准竹影、参考线及默认动态效果';
  storage.append(status);
  footer.replaceChildren(options, storage, reset);
  spot.append(pane, nameBar, details, recipe, effectAlert);
  testbed.replaceChildren(spot);
  const parts = ['Background', 'Palette', 'NoteSkin', 'Flash', 'Motion', 'FxIntensity'];
  Array.from(recipe.children).forEach((row, index) => {
    const jump = button('', 'at-part-link');
    jump.setAttribute('aria-label', '调整' + row.querySelector('dt').textContent);
    jump.append(glyph('next'));
    jump.addEventListener('click', () => {
      showPanel('mix');
      const control = get('theme' + parts[index]);
      const target = control.disabled ? get('themeFlash') : control;
      target.focus({preventScroll: true});
      target.scrollIntoView({block: 'nearest'});
    });
    row.append(jump);
  });

  const filters = node('div', 'at-tools');
  const selectBox = node('div', 'at-select');
  const filter = node('select', 'at-category');
  filter.id = 'atCategory';
  filter.setAttribute('aria-label', '场景分类');
  selectBox.append(filter, glyph('down'));
  const searchBox = node('div', 'at-search');
  const search = node('input');
  search.type = 'search';
  search.placeholder = '查找主题';
  search.setAttribute('aria-label', '查找主题');
  search.autocomplete = 'off';
  searchBox.append(glyph('search'), search);
  const scroll = node('div', 'at-scroll at-shelf');
  const groups = [];
  const empty = node('div', 'at-empty');
  const clear = button('查看全部', 'at-link');
  const summary = node('span', 'at-summary');
  summary.setAttribute('role', 'status');
  empty.append(node('p', '', '没有相符的主题'), clear);
  const regular = series.filter(([name]) => name !== '旧版搭配')
    .flatMap(([, ids]) => ids).filter(id => buttons.has(id));
  filter.add(new Option('全部场景 · ' + regular.length, ''));
  for (const [name, ids] of series) {
    const keys = ids.filter(id => buttons.has(id));
    if (!keys.length) continue;
    filter.add(new Option(name + ' · ' + keys.length, name));
    const group = node('section', 'at-series-group');
    const header = node('h3', 'at-subtitle', name);
    const grid = node('div', 'at-grid');
    if (name === '画境五章') grid.classList.add('atelier-originals');
    if (name === '二十种画风') grid.classList.add('art20-grid');
    grid.setAttribute('role', 'group');
    grid.setAttribute('aria-label', name);
    group.append(header, grid);
    const items = [];
    for (const id of keys) {
      const el = buttons.get(id);
      const text = el.querySelector('strong');
      const label = text.firstChild.textContent.trim();
      const words = (name + el.textContent).toLowerCase();
      labels.set(id, {label, name});
      el.classList.add('at-art');
      el.setAttribute('aria-label', '选用' + label + '完整主题');
      el.removeAttribute('aria-describedby');
      text.textContent = label;
      const photo = node('span', 'at-photo');
      const badge = node('span', 'at-check');
      badge.append(glyph('check'));
      photo.append(cover(id, el.querySelector('img')?.getAttribute('src')));
      el.replaceChildren(photo, text, badge);
      grid.append(el);
      items.push({el, words});
    }
    groups.push({name, group, header, items});
    scroll.append(group);
  }
  function filterCatalog() {
    const q = search.value.trim().toLowerCase();
    let found = 0;
    for (const {name, group, header, items} of groups) {
      const allowed = filter.value ? filter.value === name : name !== '旧版搭配';
      let count = 0;
      for (const {el, words} of items) {
        el.hidden = !words.includes(q);
        if (!el.hidden) count++;
      }
      header.hidden = !!filter.value;
      group.hidden = !allowed || !count;
      if (!group.hidden) found += count;
    }
    empty.hidden = !!found;
    summary.textContent = found + ' 套';
    scroll.scrollTop = 0;
  }
  search.addEventListener('input', filterCatalog);
  filter.addEventListener('change', filterCatalog);
  clear.addEventListener('click', () => {
    search.value = filter.value = '';
    filterCatalog();
    search.focus();
  });
  filters.append(selectBox, summary, searchBox);
  scroll.append(empty);
  gallery.append(filters, scroll);
  filterCatalog();

  // The material drawers and native selects are two views of exactly the
  // same controls. A tile must never bypass background decoding or saving.
  // Activated packs provide background-only pictures. Put them in the
  // album, not over the keys, bars and strikes in the complete preset stills.
  const familyForBackground = {
    'ink-paper': 'ink-resonance', sandgold: 'sandgold-erosion',
    'spectral-field': 'spectral-topology', 'mercury-void': 'gravity-mercury',
    'analog-grain': 'analog-afterimage',
  };
  for (const card of album.querySelectorAll('[data-theme-background]')) {
    const key = card.dataset.themeBackground;
    const id = familyForBackground[key] || key;
    if (buttons.has(id)) {
      card.querySelector('.theme-swatch')?.style.setProperty('--at-installed', 'var(--scene-cover-' + id + ',none)');
    }
  }
  const additional = [];
  for (const [section, id, kind, title] of [
    [album, 'themeBackground', 'background', '背景画册'],
    [cabinet, 'themePalette', 'palette', '琴键材质'],
  ]) {
    const select = get(id);
    const isArt = kind === 'background';
    const existing = new Set(Array.from(section.querySelectorAll('[data-theme-' + kind + ']'),
      item => item.getAttribute('data-theme-' + kind)));
    const extraGroups = new Map();
    for (const opt of select.options) {
      if (existing.has(opt.value)) continue;
      const key = opt.value.replace(/-keys$/, '');
      if (!buttons.has(key)) continue;
      const groupName = labels.get(key).name;
      if (!extraGroups.has(groupName)) {
        const family = node('details', 'theme-album-group');
        const grid = node('div', isArt ? 'theme-album-grid' : 'theme-material-grid');
        family.append(node('summary', '', groupName), grid);
        family.open = groupName === '画境五章';
        extraGroups.set(groupName, {family, grid});
      }
      const label = opt.textContent.split(' · ')[0];
      const item = button('', isArt ? 'theme-preset theme-background-card' : 'theme-material-card');
      const sample = node('span', isArt ? 'theme-swatch at-backdrop' : 'at-palette');
      sample.setAttribute('aria-hidden', 'true');
      if (isArt) {
        // The built-in pictures stay lazy while their <details> are closed.
        // Imported replacements use the same custom property as the stage.
        const n = key.match(/^art31-(\d+)$/)?.[1];
        const style = n ? 'var(--art20-background-' + n + ', var(--standalone-image-' + (121 + Number(n)) + '))'
          : 'var(--mm-' + key + ')';
        sample.style.backgroundImage = style;
      } else {
        sample.append(cover(key));
      }
      item.append(sample, node('strong', '', label));
      item.setAttribute('aria-label', '只更换' + (isArt ? '背景' : '琴键') + '为' + label);
      item.dataset.atValue = opt.value;
      item.addEventListener('click', () => selectOption(select, opt.value));
      additional.push({select, item});
      extraGroups.get(groupName).grid.append(item);
    }
    section.querySelector('.theme-gallery-hint')?.remove();
    const top = section.querySelector('summary');
    const count = node('small', '', select.options.length + (isArt ? ' 幅' : ' 款'));
    const current = isArt ? null : get('themeMaterialCurrent');
    top.replaceChildren(node('strong', '', title), count, glyph('down'));
    if (current) {current.hidden = true; top.append(current);}
    let previous = top;
    for (const {family} of extraGroups.values()) {
      previous.after(family);
      previous = family;
    }
  }
  for (const label of controls.querySelectorAll('label')) {
    const select = label.querySelector('select');
    const caption = node('span', 'at-field-name', label.firstChild.textContent.trim());
    const wrap = node('span', 'at-select');
    wrap.append(select, glyph('down'));
    label.replaceChildren(caption, wrap);
  }
  baseline.textContent = '基准竹影';
  baseline.title = '不使用触击特效与按压动作，保留动态和强度偏好';
  const flashHead = spark.querySelector('.theme-kicker');
  flashHead.textContent = '快捷触击';
  get('themeSparkCrownHint').hidden = true;
  for (const el of spark.querySelectorAll('button')) el.textContent = el.textContent.replace(/^选用/, '');
  const mixScroll = node('div', 'at-scroll at-mixer');
  mixScroll.append(controls, album, cabinet, spark, baseline);
  mix.append(mixScroll);

  favorites.open = true;
  favorites.querySelector('summary').hidden = true;
  const savesScroll = node('div', 'at-scroll at-saves');
  const saveHeader = node('h3', 'at-subtitle', '本机收藏');
  get('themeFavoritesHint').textContent = '可改名，最多 20 字。存当前会覆盖该位置。';
  const slots = Array.from(favorites.querySelectorAll('.theme-favorite-slot'));
  for (const [i, slot] of slots.entries()) {
    const n = i + 1;
    const name = get('themeFavoriteName' + n);
    const label = name.parentElement;
    name.setAttribute('aria-label', label.firstChild.textContent.trim());
    label.replaceChildren(name, glyph('edit'));
    const image = node('span', 'at-favorite-cover');
    image.setAttribute('aria-hidden', 'true');
    slot.prepend(image);
    function decorate() {
      const summary = get('themeFavoriteSummary' + n);
      const token = summary.dataset.parts || '';
      if (image.dataset.atSaved === token) return;
      image.dataset.atSaved = token;
      if (!token) return image.replaceChildren(glyph('bookmark'));
      const [id, background, palette, instrument] = token.split('|');
      if (id && atlas[id]) return image.replaceChildren(cover(id));
      // Match the actual album swatch (including activated scene packs).
      // The lower 28% of each gallery photograph is the keyboard itself.
      const swatch = album.querySelector('[data-theme-background="' + background + '"] .theme-swatch, [data-at-value="' + background + '"] .theme-swatch');
      const keys = cabinet.querySelector('[data-material-palette="' + palette + '"]');
      const picture = node('span', 'at-pairing');
      if (swatch) picture.append(swatch.cloneNode(true));
      if (instrument && atlas[instrument]) {
        const strip = node('span', 'at-strip');
        strip.append(cover(instrument));
        picture.append(strip);
      } else if (keys) picture.append(keys.cloneNode(true));
      image.replaceChildren(picture.childElementCount ? picture : glyph('keys'));
    }
    new MutationObserver(decorate).observe(get('themeFavoriteSummary' + n), {childList: true});
    decorate();
  }
  savesScroll.append(saveHeader, favorites);
  saves.append(savesScroll);

  const packScroll = node('div', 'at-scroll at-packs');
  const art = node('div', 'at-triptych');
  art.setAttribute('aria-hidden', 'true');
  for (const id of ['art31-01', 'art31-08', 'art31-02']) art.append(cover(id));
  packTitle.textContent = '导入场景包';
  const description = node('p', 'at-pack-caption', '选择本机的 .pianoscene.json 文件，检查后再安装。');
  if (packStatus.textContent.startsWith('内置20套')) {
    packStatus.textContent = '支持炫彩场景、普通场景和二十种画风。安装时保留当前搭配。';
  }
  const exportLink = actions.querySelector('a');
  const importButton = get('art20Import');
  const use = get('art20PackUse');
  importButton.prepend(glyph('load'));
  const exports = node('div', 'at-exports');
  exports.append(node('h3', 'at-subtitle', '导出内置场景包'));
  for (const [name, count, key] of [['炫彩场景', 9, 'colorful'], ['普通场景', 6, 'ordinary'], ['二十种画风', 20, 'art20']]) {
    const item = key === 'art20' ? exportLink : button('', 'secondary');
    if (key !== 'art20') item.dataset.exportScenePack = key;
    item.setAttribute('aria-label', '导出' + name + '场景包');
    item.replaceChildren(node('strong', '', name), node('small', '', count + ' 套'), glyph('up'));
    exports.append(item);
  }
  actions.prepend(importButton);
  const fileSize = node('span', 'at-file-size');
  const file = get('art20PackFile');
  file.addEventListener('change', () => {
    const bytes = file.files?.[0]?.size;
    fileSize.textContent = bytes ? (bytes / 1048576).toFixed(2) + ' MiB' : '';
  }, true);
  get('art20PackSummary').after(fileSize);
  packScroll.append(art, packTitle, description, actions, packStatus, packConfirm, exports);
  packs.append(packScroll);
  new MutationObserver(() => {
    if (dialog.dataset.atView !== 'packs' || !dialog.open) return;
    if (!packConfirm.hidden) {
      packConfirm.scrollIntoView({block: 'nearest'});
      get('art20PackCancel').focus({preventScroll:true});
    } else if (!use.disabled) use.focus();
    else importButton.focus();
  }).observe(packConfirm, {attributes: true, attributeFilter: ['hidden']});

  function sync() {
    const current = Array.from(buttons).find(([, el]) => el.getAttribute('aria-pressed') === 'true')?.[0];
    const selected = labels.get(current);
    const name = get('themeCurrent').textContent.split(' · ');
    selectedName.textContent = selected?.label || name[0];
    marker.textContent = selected?.name || '当前搭配';
    variantName.textContent = name.slice(1).join(' · ');
    for (const [id, family] of variants) family.hidden = current !== id;
    details.hidden = !variants.has(current);
    for (const {item, select} of additional) {
      item.setAttribute('aria-pressed', String(item.dataset.atValue === select.value));
    }
  }
  body.replaceChildren(testbed, gallery, mix, saves, packs);
  dialog.replaceChildren(heading, body, footer);
  document.addEventListener('pianoroll-theme-change', sync);
  showPanel('gallery');
  sync();
}
