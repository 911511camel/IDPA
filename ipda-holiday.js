
(() => {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const narrow = matchMedia('(max-width: 600px)');
  const colors = ['#ff6762', '#85e6a0', '#ffd36f', '#79c4ff'];
  const scriptHref = document.currentScript ? document.currentScript.src : location.href;

  // Festive 5-photo rotating background slideshow
  const bgPhotos = [
    { file: 'holiday-bg/bg-1.jpg', pos: 'center 45%' },
    { file: 'holiday-bg/bg-2.jpg', pos: 'center 38%' },
    { file: 'holiday-bg/bg-3.jpg', pos: 'center 22%' },
    { file: 'holiday-bg/bg-4.jpg', pos: 'center 35%' },
    { file: 'holiday-bg/bg-5.jpg', pos: 'center 25%' }
  ];
  const bgStage = document.createElement('div');
  bgStage.className = 'ipda-holiday-bg-stage';
  bgStage.setAttribute('aria-hidden', 'true');
  const bgSlides = bgPhotos.map((item, idx) => {
    const img = document.createElement('img');
    img.className = 'ipda-holiday-bg-slide' + (idx === 0 ? ' is-active' : '');
    img.src = new URL(item.file, scriptHref).href;
    img.alt = '';
    img.decoding = 'async';
    img.style.objectPosition = item.pos;
    bgStage.append(img);
    return img;
  });
  const bgScrim = document.createElement('div');
  bgScrim.className = 'ipda-holiday-bg-scrim';
  bgStage.append(bgScrim);
  document.body.prepend(bgStage);
  document.body.classList.add('ipda-holiday-has-bg');

  let bgIndex = 0;
  setInterval(() => {
    if (document.hidden || motion.matches) return;
    bgSlides[bgIndex].classList.remove('is-active');
    bgIndex = (bgIndex + 1) % bgSlides.length;
    bgSlides[bgIndex].classList.add('is-active');
  }, 7000);

  function decorate(parent, className, text = '') {
    const element = document.createElement('div');
    element.className = className;
    element.setAttribute('aria-hidden', 'true');
    element.textContent = text;
    parent.append(element);
    return element;
  }

  function garland(parent, count, top = false) {
    const strand = decorate(parent, 'ipda-holiday-garland' + (top ? ' ipda-holiday-garland--top' : ''));
    for (let i = 0; i < count; i++) {
      const bulb = document.createElement('span');
      bulb.className = 'ipda-holiday-bulb';
      bulb.style.setProperty('--bulb', colors[(i + Math.floor(i / 4)) % colors.length]);
      bulb.style.setProperty('--delay', (-((i * 7) % 19) / 5) + 's');
      strand.append(bulb);
    }
  }

  garland(document.body, 72, true);
  ['mission', 'pillars', 'news', 'gallery', 'leadership', 'connect'].forEach(id => {
    const section = document.getElementById(id);
    if (!section) return;
    section.classList.add('ipda-holiday-host');
    garland(section, 52);
  });
  const footer = document.querySelector('footer');
  if (footer) {
    footer.classList.add('ipda-holiday-host');
    decorate(footer, 'ipda-holiday-character ipda-holiday-tree ipda-holiday-tree--left', '🎄');
    decorate(footer, 'ipda-holiday-character ipda-holiday-tree ipda-holiday-tree--right', '🎄');
  }

  const cardSelector = [
    '.impact-ticker > div', '.hub-network', '#mission .rounded-xl.border', '#mission .rounded-xl.bg-navy-900',
    '#stakeholder-ecosystem', '#pillars .rounded-2xl.border', '#news .rounded-2xl.border',
    '#news a.rounded-xl.border', '#news figure:has(video)', '#gallery .gallery-item',
    '#leadership article', '#inquiry-form'
  ].join(',');
  document.querySelectorAll(cardSelector).forEach((card, index) => {
    card.classList.add('ipda-holiday-card');
    const family = decorate(card, 'ipda-holiday-snow-family');
    for (let i = 0; i < (index % 3 === 0 ? 3 : 2); i++) {
      const snowman = document.createElement('span');
      snowman.textContent = '⛄';
      family.append(snowman);
    }
  });

  const sleighs = Array.from({length: 3}, (_, index) => {
    const sleigh = decorate(document.body, 'ipda-holiday-santa', '🦌🛷🎅');
    sleigh.style.setProperty('--sleigh-lane', (index * 17) + 'px');
    sleigh.style.setProperty('--sleigh-delay', (index * 0.65) + 's');
    sleigh.addEventListener('animationend', () => sleigh.classList.remove('is-flying'));
    return sleigh;
  });
  const bursts = decorate(document.body, 'ipda-holiday-bursts');
  function burst(x, y, confetti, wait) {
    const cluster = decorate(bursts, 'ipda-holiday-burst' + (confetti ? ' ipda-holiday-confetti' : ''));
    cluster.style.setProperty('--x', x + '%');
    cluster.style.setProperty('--y', y + '%');
    const count = narrow.matches ? 16 : 27;
    for (let i = 0; i < count; i++) {
      const particle = document.createElement('span');
      particle.className = 'ipda-holiday-spark';
      const angle = confetti ? (-0.93 + 0.86 * Math.random()) * Math.PI : i * Math.PI * 2 / count;
      const distance = (narrow.matches ? 45 : 85) + Math.random() * 48;
      particle.style.setProperty('--dx', (Math.cos(angle) * distance) + 'px');
      particle.style.setProperty('--dy', (Math.sin(angle) * distance + (confetti ? 36 : 0)) + 'px');
      particle.style.setProperty('--spark', colors[i % colors.length]);
      particle.style.setProperty('--wait', (wait + Math.random() * 0.12) + 's');
      cluster.append(particle);
    }
    setTimeout(() => cluster.remove(), (wait + 2) * 1000);
  }

  function celebrate() {
    if (document.hidden || motion.matches) return;
    sleighs.slice(0, narrow.matches ? 2 : 3).forEach(sleigh => sleigh.classList.add('is-flying'));
    burst(16, 29, false, 0);
    burst(84, 27, false, 0.35);
    burst(8, 78, true, 0.55);
    burst(92, 81, true, 0.6);
    if (!narrow.matches) burst(70, 49, false, 0.85);
  }
  setInterval(celebrate, 30000);
  setTimeout(celebrate, 4200);

  const snow = document.createElement('canvas');
  snow.className = 'ipda-holiday-snow';
  snow.setAttribute('aria-hidden', 'true');
  document.body.append(snow);
  const flakesContext = snow.getContext('2d');
  if (flakesContext) {
    let flakes = [];
    let frame = 0;
    let last = 0;
    let paintTime = 0;
    let width = 0;
    let height = 0;
    function resizeSnow() {
      width = innerWidth;
      height = innerHeight;
      const scale = Math.min(devicePixelRatio || 1, 1.5);
      snow.width = Math.ceil(width * scale);
      snow.height = Math.ceil(height * scale);
      flakesContext.setTransform(scale, 0, 0, scale, 0, 0);
      flakes = Array.from({length: narrow.matches ? 47 : 112}, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 0.8 + Math.random() * 2.1,
        speed: 14 + Math.random() * 30,
        phase: Math.random() * Math.PI * 2
      }));
    }

    function paintSnow(time) {
      frame = requestAnimationFrame(paintSnow);
      if (time - paintTime < 31) return;
      paintTime = time;
      const elapsed = last ? Math.min(0.05, (time - last) / 1000) : 0;
      last = time;
      flakesContext.clearRect(0, 0, width, height);
      flakesContext.fillStyle = '#f8fbff';
      for (const flake of flakes) {
        flake.y += flake.speed * elapsed;
        flake.phase += elapsed * 0.85;
        if (flake.y > height + 6) {
          flake.y = -6;
          flake.x = Math.random() * width;
        }
        flakesContext.globalAlpha = 0.28 + flake.radius * 0.14;
        flakesContext.beginPath();
        flakesContext.arc(flake.x + Math.sin(flake.phase) * 12, flake.y, flake.radius, 0, Math.PI * 2);
        flakesContext.fill();
      }
    }

    function syncSnow() {
      cancelAnimationFrame(frame);
      last = 0;
      flakesContext.clearRect(0, 0, width, height);
      if (!motion.matches && !document.hidden) frame = requestAnimationFrame(paintSnow);
    }

    window.addEventListener('resize', resizeSnow, {passive:true});
    document.addEventListener('visibilitychange', syncSnow);
    motion.addEventListener('change', syncSnow);
    resizeSnow();
    syncSnow();
  }


  const music = document.createElement('audio');
  music.src = new URL('ipda-jingle-bells.wav', document.currentScript.src).href;
  music.loop = true;
  music.preload = 'auto';
  music.volume = 0.72;
  music.hidden = true;
  document.body.append(music);

  const sound = document.createElement('button');
  sound.type = 'button';
  sound.className = 'ipda-holiday-sound';
  document.body.append(sound);
  const preferenceKey = 'ipda-holiday-music';
  let wanted = true;
  try { wanted = localStorage.getItem(preferenceKey) !== 'off'; } catch {}

  function updateSound() {
    const playing = !music.paused;
    sound.setAttribute('aria-pressed', String(playing));
    sound.setAttribute('aria-label', playing ? 'Pause Jingle Bells' : 'Play Jingle Bells');
    sound.textContent = playing ? '♫ Pause music' : '♪ Play music';
  }

  function startMusic() {
    if (wanted && music.paused && !document.hidden) {
      music.play().catch(updateSound);
    }
  }

  sound.addEventListener('click', () => {
    wanted = music.paused;
    try { localStorage.setItem(preferenceKey, wanted ? 'on' : 'off'); } catch {}
    if (wanted) startMusic();
    else music.pause();
    updateSound();
  });
  ['playing','pause','error'].forEach(type => music.addEventListener(type, updateSound));
  ['click','pointerup','keydown','wheel','pointermove'].forEach(type => {
    window.addEventListener(type, event => {
      if (event.target !== sound) startMusic();
    }, {passive:true});
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) music.pause();
    else startMusic();
  });
  updateSound();
  startMusic();
})();
