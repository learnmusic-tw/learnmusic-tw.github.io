/* Learnmusic 首頁動態特效：主視覺影片、聲波粒子、捲動動畫、卡片立體效果、3D 鋼琴延遲載入。
   原則：尊重「減少動態效果」設定；手機與省流量模式不載入影片、3D 改成點擊才載入。 */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var saveData = navigator.connection && navigator.connection.saveData;
  var desktop = window.matchMedia('(min-width: 861px) and (hover: hover)').matches;
  document.documentElement.classList.add('fx-on');
  if (reduce) document.documentElement.classList.add('fx-reduce');

  /* ---------- 音訊解鎖：Safari／iOS 只允許在使用者操作的「當下」啟動聲音，
     所以在任何點擊、觸控、按鍵時同步建立並喚醒 AudioContext，給 3D 鋼琴共用 ---------- */
  function unlockAudio() {
    try {
      if (navigator.audioSession) navigator.audioSession.type = 'playback'; // iOS 17+：靜音模式下仍可發聲
      var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      var ac = window.__lmAudio || (window.__lmAudio = new AC());
      if (ac.state !== 'running') {
        ac.resume();
        var b = ac.createBuffer(1, 1, 22050), src = ac.createBufferSource();
        src.buffer = b; src.connect(ac.destination); src.start(0);
      }
    } catch (e) {}
  }
  ['pointerdown', 'touchend', 'mousedown', 'click', 'keydown'].forEach(function (t) {
    document.addEventListener(t, function (e) {
      if (t === 'keydown' || (e.target.closest && e.target.closest('.piano-sec'))) unlockAudio();
    }, true);
  });

  /* ---------- 1. 主視覺循環影片（桌機才載入） ---------- */
  var vid = document.querySelector('.hero-video');
  if (vid && desktop && !reduce && !saveData) {
    vid.src = vid.dataset.src;
    vid.addEventListener('canplay', function () { vid.classList.add('ready'); }, { once: true });
    var p = vid.play(); if (p && p.catch) p.catch(function () {});
  }

  /* ---------- 2. 聲波粒子背景 ---------- */
  var cv = document.querySelector('.fx-wave');
  if (cv && !reduce) {
    var ctx = cv.getContext('2d'), W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    var mx = 0.3, my = 0.5, tmx = 0.3, tmy = 0.5, running = true, t0 = performance.now();
    var dots = [];
    function size() {
      var r = cv.getBoundingClientRect(); W = r.width; H = r.height;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = desktop ? 90 : 36; dots = [];
      for (var i = 0; i < n; i++) dots.push({ x: Math.random(), y: Math.random(), s: Math.random() * 1.6 + .4, v: Math.random() * .00012 + .00004, ph: Math.random() * 6.28 });
    }
    size(); window.addEventListener('resize', size);
    cv.parentElement.addEventListener('pointermove', function (e) {
      var r = cv.getBoundingClientRect(); tmx = (e.clientX - r.left) / r.width; tmy = (e.clientY - r.top) / r.height;
    });
    new IntersectionObserver(function (en) { running = en[0].isIntersecting; if (running) requestAnimationFrame(draw); }).observe(cv);
    var lines = desktop ? 14 : 7;
    function draw(now) {
      if (!running) return;
      var t = (now - t0) / 1000;
      mx += (tmx - mx) * .05; my += (tmy - my) * .05;
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';
      var cy = H * (.55 + (my - .5) * .15), amp = H * (.09 + mx * .06);
      for (var l = 0; l < lines; l++) {
        var k = l / lines, a = (1 - Math.abs(k - .5) * 1.6) * .55;
        ctx.beginPath();
        for (var x = 0; x <= W; x += 6) {
          var u = x / W, env = Math.sin(Math.PI * Math.min(1, u * 1.15));
          var y = cy + Math.sin(u * 7 + t * 1.1 + k * 2.2) * amp * env * (0.4 + k)
                     + Math.sin(u * 13 - t * .7 + k * 5) * amp * .25 * env;
          x ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
        }
        ctx.strokeStyle = l % 3 ? 'rgba(120,160,255,' + a * .55 + ')' : 'rgba(232,196,110,' + a + ')';
        ctx.lineWidth = l % 3 ? .7 : 1.1;
        ctx.stroke();
      }
      for (var i = 0; i < dots.length; i++) {
        var d = dots[i]; d.x += d.v * 16; if (d.x > 1) d.x = 0;
        var tw = .5 + .5 * Math.sin(t * 2 + d.ph);
        var dy = Math.sin(d.x * 7 + t * 1.1) * amp * .6;
        ctx.fillStyle = 'rgba(240,206,120,' + (.25 + tw * .6) + ')';
        ctx.beginPath(); ctx.arc(d.x * W, cy + dy + (d.y - .5) * H * .5, d.s * (0.6 + tw * .6), 0, 6.283); ctx.fill();
      }
      ctx.globalCompositeOperation = 'source-over';
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  /* ---------- 3a. 捲動進場：卡片立體翻入 ---------- */
  var reveal = document.querySelectorAll('.home .card, .home .post-cards li, .home .sec-t, .home .stats div, .piano-copy');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    reveal.forEach(function (el) {
      var sib = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
      el.classList.add('rv'); el.style.transitionDelay = (sib % 4) * 90 + 'ms'; io.observe(el);
    });
  }

  /* ---------- 3b. 卡片滑鼠立體傾斜（桌機） ---------- */
  if (desktop && !reduce) {
    document.querySelectorAll('.home .card').forEach(function (c) {
      c.addEventListener('pointermove', function (e) {
        var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        c.style.transform = 'perspective(800px) rotateY(' + x * 10 + 'deg) rotateX(' + -y * 10 + 'deg) translateY(-4px)';
        c.style.setProperty('--gx', (x + .5) * 100 + '%'); c.style.setProperty('--gy', (y + .5) * 100 + '%');
      });
      c.addEventListener('pointerleave', function () { c.style.transform = ''; });
    });
  }

  /* ---------- 3c. 飄過的音符（視差） ---------- */
  var layers = document.querySelectorAll('.notes-layer');
  if (layers.length && !reduce) {
    var glyphs = ['♪', '♫', '♩', '♬', '𝄞', '♭', '♯'];
    layers.forEach(function (L) {
      var n = desktop ? 14 : 6;
      for (var i = 0; i < n; i++) {
        var s = document.createElement('span');
        s.textContent = glyphs[i % glyphs.length];
        s.style.left = (Math.random() * 96) + '%'; s.style.top = (Math.random() * 90) + '%';
        s.style.fontSize = (18 + Math.random() * 34) + 'px';
        s.style.animationDelay = (-Math.random() * 12) + 's'; s.style.animationDuration = (9 + Math.random() * 8) + 's';
        s.dataset.k = (Math.random() * .5 + .15).toFixed(2);
        if (L.classList.contains('hero-notes')) { s.style.left = (45 + Math.random() * 50) + '%'; s.style.top = (35 + Math.random() * 55) + '%'; s.style.animationDuration = (6 + Math.random() * 6) + 's'; s.dataset.k = 0; }
        L.appendChild(s);
      }
    });
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () {
        layers.forEach(function (L) {
          var r = L.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
          var off = r.top + r.height / 2 - innerHeight / 2;
          L.querySelectorAll('span').forEach(function (s) { s.style.translate = '0 ' + (off * s.dataset.k).toFixed(1) + 'px'; });
        });
        ticking = false;
      });
    }, { passive: true });
  }

  /* ---------- 4. 3D 鋼琴：桌機接近時自動載入，手機／減少動態時點按鈕才載入 ---------- */
  var stage = document.querySelector('.piano-stage');
  if (stage) {
    var gl = (function () { try { var c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } })();
    var btn = stage.querySelector('.piano-load');
    var loading = null;
    function load() {
      if (!gl) return Promise.reject(new Error('no webgl'));
      if (loading) return loading;
      stage.classList.add('loading');
      loading = import(stage.dataset.module).then(function (m) { return m.init(stage); }).catch(function (e) {
        console.warn('3D piano failed', e); stage.classList.remove('loading'); stage.classList.add('failed'); throw e;
      });
      return loading;
    }
    var cad = document.querySelector('.piano-cadence');
    var sp = document.querySelector('.song-play'), sel = document.querySelector('.song-select');
    if (sp && sel) {
      var reset = function () { sp.textContent = '▶ 播放'; };
      sp.addEventListener('click', function () {
        load().then(function (api) { sp.textContent = api.toggleSong(sel.value, reset) ? '■ 停止' : '▶ 播放'; }).catch(function () {});
      });
      sel.addEventListener('change', function () { if (loading) loading.then(function (api) { api.stopSong(); }); reset(); });
    }
    if (cad) cad.addEventListener('click', function () { load().then(function (api) { api.cadence(); }).catch(function () {}); });
    if (!gl) stage.classList.add('nogl');
    if (btn) btn.addEventListener('click', function () { load().catch(function () {}); });
    if (gl && desktop && !reduce && !saveData) {
      new IntersectionObserver(function (en, o) { if (en[0].isIntersecting) { o.disconnect(); load().catch(function () {}); } }, { rootMargin: '400px' }).observe(stage);
    }
  }
})();
