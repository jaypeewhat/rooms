// ROOMS Download Site Script
(function(){
  const primaryBtn = document.getElementById('primaryDownload');
  const winLink = document.getElementById('winLink');
  const androidLink = document.getElementById('androidLink');
  const themeToggle = document.getElementById('themeToggle');

  // Live download URLs (MediaFire)
  const DOWNLOADS = {
    windows: 'https://www.mediafire.com/file/q6evyj0689u40hd/Hotel+Management+System+v3.exe/file',
    android: 'https://www.mediafire.com/file/zevcpmjr2i67oih/app-debug.apk/file',
  };

  // Set hrefs and open in new tab (keeps page visible)
  winLink.href = DOWNLOADS.windows; winLink.target = '_blank';
  androidLink.href = DOWNLOADS.android; androidLink.target = '_blank';

  // Update version labels shown in Checksums table (best-effort)
  const winVersionEl = document.getElementById('winVersion');
  const apkVersionEl = document.getElementById('apkVersion');
  if (winVersionEl) winVersionEl.textContent = 'v3';
  if (apkVersionEl) apkVersionEl.textContent = 'debug';

  function detectPlatform(){
    const ua = navigator.userAgent.toLowerCase();
    if (/windows|win32/.test(ua)) return 'windows';
    if (/android/.test(ua)) return 'android';
    return 'windows'; // default
  }


  // Theme toggle
  const root = document.documentElement;
  function currentTheme(){ return root.getAttribute('data-theme') || 'light'; }
  function toggleTheme(){
    const next = currentTheme() === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    localStorage.setItem('rooms-dl-theme', next);
    // Swap icons
    const moon = themeToggle.querySelector('.icon-moon');
    const sun = themeToggle.querySelector('.icon-sun');
    if (next === 'light') {
      moon.hidden = false; sun.hidden = true; themeToggle.setAttribute('data-theme-icon','dark');
    } else {
      moon.hidden = true; sun.hidden = false; themeToggle.setAttribute('data-theme-icon','light');
    }
  }
  themeToggle.addEventListener('click', toggleTheme);
  const savedTheme = localStorage.getItem('rooms-dl-theme');
  if (savedTheme) {
    root.setAttribute('data-theme', savedTheme);
    const moon = themeToggle.querySelector('.icon-moon');
    const sun = themeToggle.querySelector('.icon-sun');
    if (savedTheme === 'light') {
      moon.hidden = false; sun.hidden = true; themeToggle.setAttribute('data-theme-icon','dark');
    } else {
      moon.hidden = true; sun.hidden = false; themeToggle.setAttribute('data-theme-icon','light');
    }
  }

  // Lazy load hero screenshot (replace src when asset available)
  setTimeout(()=>{
    // heroShot.src = 'screenshot.png';
    // heroShot.hidden = false;
  }, 800);

  // Copy checksum buttons
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.target;
      const el = document.getElementById(id);
      if (!el) return;
      const val = el.textContent.trim();
      if (!val || /after release/i.test(val)) return;
      navigator.clipboard.writeText(val).then(()=>{
        const orig = btn.textContent;
        btn.textContent = 'Copied!';
        setTimeout(()=> btn.textContent = orig, 1400);
      });
    });
  });

  // Reveal on scroll
  const revealEls = [].slice.call(document.querySelectorAll('[data-reveal]'));
  const io = ('IntersectionObserver' in window) ? new IntersectionObserver((entries)=>{
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.getAttribute('data-delay');
        if (delay) entry.target.style.transitionDelay = delay+ 'ms';
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 }) : null;
  revealEls.forEach(el => io && io.observe(el));

  // Simple tilt (mousemove) for cards
  const tiltEls = [].slice.call(document.querySelectorAll('[data-tilt]'));
  const tilt = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left; const y = e.clientY - r.top;
    const xr = (x / r.width) * 2 - 1; // -1..1
    const yr = (y / r.height) * 2 - 1;
    el.style.transform = `rotateX(${ -yr * 6 }deg) rotateY(${ xr * 6 }deg) translateY(-4px)`;
  };
  const tiltReset = (e) => { e.currentTarget.style.transform=''; };
  tiltEls.forEach(el => {
    el.addEventListener('mousemove', tilt);
    el.addEventListener('mouseleave', tiltReset);
  });

  // Ripple effect on primary button
  primaryBtn.addEventListener('click', (e) => {
    const rect = primaryBtn.getBoundingClientRect();
    const span = document.createElement('span');
    const size = Math.max(rect.width, rect.height);
    span.className='ripple-ink';
    span.style.width = span.style.height = size + 'px';
    span.style.left = (e.clientX - rect.left - size/2) + 'px';
    span.style.top = (e.clientY - rect.top - size/2) + 'px';
    primaryBtn.appendChild(span);
    setTimeout(()=> span.remove(), 650);
  });

  // Simulated download progress (demo only)
  const progressBar = primaryBtn.querySelector('.progress-bar');
  function simulateProgress(cb){
    if (!progressBar) return;
    primaryBtn.dataset.downloading = 'true';
    progressBar.style.width='0%';
    let p = 0; const step = () => {
      p += Math.random() * 18 + 6; // variable speed
      if (p >= 100) { p = 100; }
      progressBar.style.width = p + '%';
      if (p >= 100) {
        primaryBtn.dataset.downloading='false';
        primaryBtn.dataset.complete='true';
        setTimeout(()=>{ primaryBtn.dataset.complete='false'; progressBar.style.width='0%'; }, 2200);
        cb && cb();
      } else {
  setTimeout(step, 320 + Math.random()*260);
      }
    };
    step();
  }

  // Platform command panels
  document.querySelectorAll('[data-open]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-open');
      const panel = document.querySelector(`[data-panel='${target}']`);
      if (!panel) return;
      const hidden = panel.hasAttribute('hidden');
      document.querySelectorAll('[data-panel]').forEach(p => p.setAttribute('hidden',''));
      if (hidden) panel.removeAttribute('hidden');
      else panel.setAttribute('hidden','');
    });
  });

  // Wrap original platform set to trigger progress simulation
  function wrapDownload(func){
    return function(){
      simulateProgress(()=> func());
    };
  }

  function setPrimaryWithProgress(platform){
    if (platform === 'android') {
      primaryBtn.querySelector('.btn-label').textContent = 'Download Android APK';
      primaryBtn.onclick = wrapDownload(()=> androidLink.click());
    } else {
      primaryBtn.querySelector('.btn-label').textContent = 'Download Windows Installer';
      primaryBtn.onclick = wrapDownload(()=> winLink.click());
    }
  }

  // Hero screenshot carousel loader
  const heroImg = document.getElementById('heroShot');
  const skeletonContainer = document.getElementById('heroSkeletons');
  const nextBtn = document.querySelector('#heroCarousel .next');
  const prevBtn = document.querySelector('#heroCarousel .prev');
  const dotsWrap = document.getElementById('carouselDots');
  const placeholderSvg = 'assets/preview-dashboard-placeholder.svg';
  // Auto-discover png files in assets (hard-coded list - adjust if naming changes)
  const discovered = [
    '046739b5-5352-48f3-a6d6-157f8ed3fb72.png',
    '418ff7c9-790c-4d34-8f3f-35ea496ca16f.png',
    '5da47199-7296-4d2b-a0ed-dac019609a5c.png',
    'a130b6f2-5d90-4f77-836c-4d19d8eca835.png',
    'dc2df814-6b48-40e2-8a15-fb8c01f32fc6.png'
  ].map(f => 'assets/' + f);
  let images = discovered.filter(Boolean);
  if (!images.length) images = [placeholderSvg];
  let index = 0;
  let autoplay = true;
  let autoTimer;

  function buildDots(){
    if (images.length <= 1) return; // no dots if single
    dotsWrap.innerHTML='';
    images.forEach((_, i) => {
      const b = document.createElement('button');
      b.setAttribute('aria-label','Show screenshot ' + (i+1));
      if (i === index) b.classList.add('active');
      b.addEventListener('click', ()=>{
        index = i; updateImage(true); resetAutoplay();
      });
      dotsWrap.appendChild(b);
    });
    dotsWrap.hidden = false;
  }

  function updateDots(){
    const buttons = dotsWrap.querySelectorAll('button');
    buttons.forEach((b,i)=>{
      b.classList.toggle('active', i===index);
    });
  }

  function updateImage(fade){
    const src = images[index] || placeholderSvg;
    if (fade) {
      heroImg.style.opacity='0';
      setTimeout(()=>{
        heroImg.src = src;
        requestAnimationFrame(()=> heroImg.style.opacity='1');
      },180);
    } else {
      heroImg.src = src;
    }
    heroImg.hidden = false;
    heroImg.style.transition='opacity .6s ease';
    if (skeletonContainer) skeletonContainer.style.display='none';
    updateDots();
  }

  function next(){ index = (index + 1) % images.length; updateImage(true); }
  function prev(){ index = (index - 1 + images.length) % images.length; updateImage(true); }

  function startAutoplay(){
    if (!autoplay || images.length <=1) return;
    autoTimer = setInterval(()=>{ next(); }, 5500);
  }
  function resetAutoplay(){
    clearInterval(autoTimer); startAutoplay();
  }

  if (images.length > 1){
    nextBtn.hidden = false; prevBtn.hidden = false;
    nextBtn.addEventListener('click', ()=>{ next(); resetAutoplay(); });
    prevBtn.addEventListener('click', ()=>{ prev(); resetAutoplay(); });
  }

  buildDots();
  updateImage(false);
  startAutoplay();

  // Initialize
  const platform = detectPlatform();
  setPrimaryWithProgress(platform);
})();