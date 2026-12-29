/* ============================================================
   流程控制
   ============================================================ */
(function () {
  'use strict';

  var D = window.DATA, F = window.FIG, T = D.T;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var STEPS = [
    { n: '01', label: '种子', screens: ['part1', 'q1', 'q2', 'example'] },
    { n: '02', label: '萌发', screens: ['part2Intro', 'part2', 'seedling'] },
    { n: '03', label: '组织', screens: ['part3Intro', 'part3'] },
    { n: '04', label: '根', screens: ['p4intro', 'roots', 'rootprimary', 'rootmat', 'rootcompare', 'secondary', 'cambium', 'phellogen', 'laterals', 'microbes'] },
    { n: '05', label: '茎', screens: ['stemIntro', 'stemBasic', 'stemBud', 'stemBudTypes', 'stemTerms', 'stemTip', 'stemTunica', 'stemPrimary', 'stemDicotPrimary', 'stemDicotVascular', 'stemDicotSecondary', 'stemDicotCambium', 'stemDicotPhellogen', 'stemWoody', 'stemMonocot', 'stemCompare'] },
    { n: '06', label: '叶', screens: ['leafStart', 'leafIntro', 'leafMorph', 'leafDevelopment', 'leafStructure', 'leafGymnosperm', 'leafAbscission'] },
    { n: '07', label: '适应', screens: ['adaptStart', 'adaptIntro'] },
    { n: '08', label: '变态', screens: ['metaStart', 'metaIntro', 'metaStorage'] },
    { n: '09', label: '花', screens: ['flowerStart', 'flowerRepro', 'flowerIntro', 'flowerBud', 'flowerAnther', 'flowerPollen', 'flowerMaleTerms', 'flowerPistil', 'flowerOvuleDev', 'flowerPollination', 'flowerPollinationTypes', 'flowerFertilization'] },
    { n: '10', label: '种果', screens: ['fruitStart', 'seedTerms', 'seedDev', 'seedEmbryo', 'seedEndosperm', 'seedAppendages', 'fruit', 'dispersal', 'finale'] }
  ];

  var S = {
    screen: 'home',
    picked: new Set(),
    endosperm: null,
    cotyledon: null,
    combo: null,
    cards: [],
    timeline: [],
    tlSeq: 0,
    roundDone: false,
    p2: { stage: 'conditions', done: { water: false, warm: false, oxy: false } },
    seedlingType: null,
    p3Filter: 'all',
    p3Read: {},
    lifeMax: -1
  };

  /* 时间轴：页面名称 */
  var PAGE_LABELS = {
    home: '首页',
    part1: 'Part 1 · 种子',
    q1: '问题 01 · 种子结构',
    q2: '问题 02 · 种子类型',
    example: '种子图鉴',
    part2Intro: 'Part 2 · 萌发和幼苗',
    part2: 'Part 2 · 萌发条件',
    seedling: 'Part 2 · 幼苗类型',
    part3Intro: 'Part 3 · 关于植物的一切',
    part3: 'Part 3 · 植物组织',
    p4intro: 'Part 4 · 根',
    roots: '根尖四区',
    rootprimary: '根的初生结构',
    rootmat: '外始式 / 内始式',
    rootcompare: '单双子叶根的对比',
    secondary: '次生生长',
    cambium: '维管形成层',
    phellogen: '木栓形成层',
    laterals: '侧根',
    microbes: '根际微生物',
    stemIntro: 'Part 5 · 茎',
    stemBasic: '茎的结构',
    stemBud: '芽的结构',
    stemBudTypes: '芽的类型',
    stemTerms: '茎的形态术语',
    stemTip: '茎尖结构',
    stemTunica: '原套-原体假说',
    stemPrimary: '茎的初生生长',
    stemDicotPrimary: '双子叶茎的初生结构',
    stemDicotVascular: '双子叶茎的维管束',
    stemDicotSecondary: '双子叶茎的次生生长',
    stemDicotCambium: '维管形成层',
    stemDicotPhellogen: '木栓形成层',
    stemWoody: '多年生木本茎',
    stemMonocot: '单子叶植物茎',
    stemCompare: '单双子叶茎的对比',
    leafStart: 'Part 6 · 叶',
    leafIntro: '叶的主要功能',
    leafMorph: '叶的形态',
    leafDevelopment: '叶的系统发育',
    leafStructure: '叶片结构',
    leafGymnosperm: '裸子植物叶片特征',
    leafAbscission: '名词解释 · 离层的形成',
    adaptStart: 'Part 7 · 植物对环境的适应',
    adaptIntro: '植物对环境的适应',
    metaStart: 'Part 8 · 营养器官的变态',
    metaIntro: '营养器官的变态',
    metaStorage: '肉质直根的增粗',
    flowerStart: 'Part 9 · 花',
    flowerRepro: '繁殖方式',
    flowerIntro: '花的结构',
    flowerBud: '花芽分化',
    flowerAnther: '花药的结构',
    flowerPollen: '花粉粒的发生',
    flowerMaleTerms: '花粉败育与雄性不育',
    flowerPistil: '雌蕊、子房与胚珠',
    flowerOvuleDev: '胚珠与胚囊的发育',
    flowerPollination: '开花与传粉',
    flowerPollinationTypes: '风媒花与虫媒花',
    flowerFertilization: '双受精',
    fruitStart: 'Part 10 · 种子与果实',
    seedTerms: '特殊生殖与结实',
    seedDev: '种子的发育',
    seedEmbryo: '胚的发育',
    seedEndosperm: '胚乳的发育类型',
    seedAppendages: '种子上的附属物',
    fruit: '果实',
    dispersal: '果实和种子的传播',
    finale: '尾声 · 3D 回环',
    garden3d: '3D 花园'
  };
  /* 生命周期查看进度：种子 → 根 → 茎 → 叶 → 花 → 果 → 种子发育 → 回到种子 */
  var LIFE_STAGES = [
    { key: 'seed', label: '种子', target: 'part1' },
    { key: 'root', label: '根', target: 'p4intro' },
    { key: 'stem', label: '茎', target: 'stemIntro' },
    { key: 'leaf', label: '叶', target: 'leafStart' },
    { key: 'flower', label: '花', target: 'flowerStart' },
    { key: 'fruit', label: '果', target: 'fruitStart' },
    { key: 'seed-dev', label: '种子发育', target: 'seedDev' }
  ];
  function lifeStageOf(name) {
    if (['part1', 'q1', 'q2', 'example', 'part2Intro', 'part2', 'part3Intro', 'part3'].indexOf(name) >= 0) return 0;
    if (['p4intro', 'roots', 'rootprimary', 'rootmat', 'rootcompare', 'secondary', 'cambium', 'phellogen', 'laterals', 'microbes'].indexOf(name) >= 0) return 1;
    if (name.indexOf('stem') === 0) return 2;
    if (name.indexOf('leaf') === 0) return 3;
    if (name.indexOf('adapt') === 0 || name.indexOf('meta') === 0) return 3;
    if (name.indexOf('flower') === 0) return 4;
    if (name === 'fruitStart' || name === 'seedTerms' || name === 'fruit' || name === 'dispersal') return 5;
    if (name.indexOf('seed') === 0 || name === 'finale') return 6;
    return -1;
  }
  function pageLabel(name) { return PAGE_LABELS[name] || name; }
  function stepLabel(name) {
    var i = partIndex(name);
    return i < 0 ? '' : (STEPS[i].n + ' ' + STEPS[i].label);
  }

  /* ---------------- 屏幕 ---------------- */
  var pageWipe = $('#pageWipe');
  var transitioning = false, pendingScreen = null;
  var pendingFocus = null, skipNextPageLog = false;

  function applyScreen(name) {
    S.screen = name;
    if (name !== 'garden3d' && window.GARDEN3D && window.GARDEN3D.stop) window.GARDEN3D.stop();
    var lifeIdx = lifeStageOf(name);
    if (lifeIdx > S.lifeMax) { S.lifeMax = lifeIdx; saveLifeMax(); }
    $$('.screen').forEach(function (el) {
      var on = el.dataset.screen === name;
      el.classList.toggle('is-active', on);
      el.setAttribute('aria-hidden', on ? 'false' : 'true');
      if (on) {
        el.scrollTop = 0;
        el.classList.remove('is-enter');
        /* 幕布转场时不播入场动画：否则转场结束的那一刻动画才生效，会从透明闪一下 */
        if (!document.body.classList.contains('is-transitioning')) {
          void el.offsetWidth;
          el.classList.add('is-enter');
        }
      } else {
        el.classList.remove('is-enter');
      }
    });
    document.body.dataset.screen = name;
    if (skipNextPageLog) skipNextPageLog = false;
    else logEvent('page', pageLabel(name), { screen: name, sub: stepLabel(name) });
    renderScreen(name);
    hydrateTerms(document.querySelector('.screen.is-active'));
    updateHud();
    if (name === 'home' && window.GARDEN3D && window.GARDEN3D.preview) window.GARDEN3D.preview();
    if (name === 'home') {
      S.roundDone = false;
      renderGarden();
    }
    if (pendingFocus) {
      var focusFn = pendingFocus;
      pendingFocus = null;
      try { focusFn(); } catch (err) {}
    }
  }

  function renderScreen(name) {
    if (name === 'q2') renderQ2();
    if (name === 'example') renderExample();
    if (name === 'part2') renderPart2();
    if (name === 'part3') renderPart3();
    if (window.PART4 && ['p4intro', 'roots', 'rootprimary', 'rootmat', 'rootcompare', 'secondary', 'cambium', 'phellogen', 'laterals', 'microbes'].indexOf(name) >= 0) {
      window.PART4.render(name);
    }
    if (window.PART5 && name.indexOf('stem') === 0) window.PART5.render(name);
    if (window.PART6 && name.indexOf('leaf') === 0) window.PART6.render(name);
    if (window.PART7 && name.indexOf('adapt') === 0) window.PART7.render(name);
    if (window.PART8 && name.indexOf('meta') === 0) window.PART8.render(name);
    if (window.PART9 && name.indexOf('flower') === 0) window.PART9.render(name);
    if (window.PART10 && (name === 'seedTerms' || name === 'seedDev' || name === 'seedEmbryo' || name === 'seedEndosperm' || name === 'seedAppendages' || name === 'fruit' || name === 'dispersal' || name === 'finale')) window.PART10.render(name);
    if (name === 'garden3d' && window.GARDEN3D) window.GARDEN3D.render();
  }

  /* 转场：等遮罩完全盖满再换屏，避免下一页提前露出来 */
  var WIPE_IN_FALLBACK = 460;   // 盖满兜底（CSS 约 320ms）
  var WIPE_HOLD = 80;           // 盖满后停留
  var WIPE_OUT_FALLBACK = 460;  // 揭开兜底

  function go(name) {
    /* 同屏：只重绘，不转场（否则像 sinkToSoil 这种先改状态再 go 的流程会被卡住） */
    if (name === S.screen) {
      renderScreen(name);
      hydrateTerms(document.querySelector('.screen.is-active'));
      updateHud();
      return;
    }
    if (REDUCED || !pageWipe) {
      applyScreen(name);
      return;
    }
    if (transitioning) {
      pendingScreen = name;
      return;
    }
    var curtain = pageWipe.querySelector('span');
    transitioning = true;
    document.body.classList.add('is-transitioning');
    pageWipe.classList.add('is-on');

    var swapped = false;
    function swap() {
      if (swapped) return;
      swapped = true;
      curtain.removeEventListener('transitionend', onCovered);
      applyScreen(name);
      setTimeout(reveal, WIPE_HOLD);
    }
    function onCovered(e) {
      if (e.target === curtain && e.propertyName === 'transform') swap();
    }
    if (curtain) curtain.addEventListener('transitionend', onCovered);
    setTimeout(swap, WIPE_IN_FALLBACK);

    function reveal() {
      pageWipe.classList.remove('is-on');
      var done = false;
      function finish() {
        if (done) return;
        done = true;
        curtain.removeEventListener('transitionend', onRevealed);
        document.body.classList.remove('is-transitioning');
        transitioning = false;
        if (pendingScreen) {
          var next = pendingScreen;
          pendingScreen = null;
          setTimeout(function () { go(next); }, 60);
        }
      }
      function onRevealed(e) {
        if (e.target === curtain && e.propertyName === 'transform') finish();
      }
      if (curtain) curtain.addEventListener('transitionend', onRevealed);
      setTimeout(finish, WIPE_OUT_FALLBACK);
    }
  }

  function partIndex(name) {
    for (var i = 0; i < STEPS.length; i++) {
      if (STEPS[i].screens.indexOf(name) >= 0) return i;
    }
    return -1;
  }

  function updateReadingProgress() {
    var idx = partIndex(S.screen);
    var progress = $('#hudProgress');
    if (!progress) return;
    if (idx < 0) {
      progress.style.transform = 'scaleX(0)';
      return;
    }
    var active = document.querySelector('.screen.is-active');
    var max = active ? Math.max(0, active.scrollHeight - active.clientHeight) : 0;
    var local = max > 0 ? Math.min(1, Math.max(0, active.scrollTop / max)) : 0;
    var value = (idx + Math.max(.1, local)) / STEPS.length;
    progress.style.transform = 'scaleX(' + value.toFixed(4) + ')';
  }

  function updateHud() {
    var idx = partIndex(S.screen);
    var HUD_JUMP = ['part1', 'part2Intro', 'part3Intro', 'p4intro', 'stemIntro', 'leafStart', 'adaptStart', 'metaStart', 'flowerStart', 'fruitStart'];
    $('#hudStep').innerHTML = STEPS.map(function (step, i) {
      return '<button class="hud__node' + (i === idx ? ' is-on' : '') + (i < idx ? ' is-done' : '') + '"'
        + ' data-jump="' + (HUD_JUMP[i] || 'part1') + '" title="直接进入 ' + step.label + '">'
        + '<i></i><b>' + step.n + '</b><em>' + step.label + '</em></button>';
    }).join('');
    $('#hudCount').innerHTML = S.cards.length
      ? '<span>收集</span><b>' + S.cards.length + '</b>'
      : '';
    var hideHud = S.screen === 'home' || S.screen === 'garden3d' || S.screen === 'finale';
    $('#hud').setAttribute('aria-hidden', hideHud ? 'true' : 'false');
    $('#hud').style.opacity = hideHud ? 0 : 1;
    $('#notesTab').hidden = S.cards.length === 0;
    updateReadingProgress();
    updateLifeUI();
  }

  /* ----------------  toast ---------------- */
  var toastEl = $('#toast'), toastTimer;
  function tip(msg) {
    toastEl.innerHTML = '<svg viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' + msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-on'); }, 2400);
  }

  /* ---------------- 模态 ---------------- */
  var modal = $('#modal'), mBadge = $('#modalBadge'), mTitle = $('#modalTitle'),
      mBody = $('#modalBody'), mOk = $('#modalOk'), mAlt = $('#modalAlt');
  var modalDone = null, modalAltDone = null, lastFocus = null;

  function openModal(o) {
    lastFocus = document.activeElement;
    mBadge.textContent = o.kicker || '知识卡片';
    mBadge.classList.toggle('is-warn', !!o.warn);
    mTitle.innerHTML = o.title || '';
    mBody.innerHTML = o.html || '';
    mOk.textContent = o.ok || '继续';
    if (o.alt) { mAlt.hidden = false; mAlt.textContent = o.alt; modalAltDone = o.onAlt || null; }
    else { mAlt.hidden = true; modalAltDone = null; }
    modalDone = o.onDone || null;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    mOk.focus({ preventScroll: true });
    if (o.html) hydrateTerms(mBody, { auto: true });
  }
  function closeModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    modalDone = null; modalAltDone = null;
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  mOk.addEventListener('click', function () { var cb = modalDone; closeModal(); if (cb) cb(); });
  mAlt.addEventListener('click', function () { var cb = modalAltDone; closeModal(); if (cb) cb(); });

  /* ---------------- 知识卡 ---------------- */
  function cardHTML(c) {
    return '<div class="kc">' + c.rows.map(function (r) {
      return '<div class="kc__row"><span class="kc__k">' + r[0] + '</span><span class="kc__v">' + r[1] + '</span></div>';
    }).join('') + '</div>' + (c.foot ? '<p class="kc__foot">' + c.foot + '</p>' : '');
  }

  function showCard(c, opts) {
    opts = opts || {};
    openModal({
      kicker: opts.kicker || '知识卡片',
      warn: !!opts.warn,
      title: c.title,
      html: cardHTML(c),
      ok: opts.ok || '继续',
      onDone: opts.onDone
    });
  }

  function addCard(c, silent) {
    if (S.cards.some(function (x) { return x.id === c.id; })) return;
    S.cards.push(c);
    renderNotes();
    $('#notesCount').textContent = S.cards.length;
    $('#notesCount').classList.remove('bump');
    void $('#notesCount').offsetWidth;
    $('#notesCount').classList.add('bump');
    updateHud();
    logEvent('knowledge', c.title, {
      screen: S.screen,
      sub: '知识卡 · ' + pageLabel(S.screen),
      cardId: c.id
    });
    if (!silent) tip('已收进「知识卡」');
  }

  function renderNotes() {
    var body = $('#notesBody');
    $('#nCards').textContent = S.cards.length;
    if (!S.cards.length) {
      body.innerHTML = '<p class="notes__empty">还没有知识卡。<br>每答对一个问题、每看完一段动画，卡片都会收进这里。</p>';
      return;
    }
    body.innerHTML = S.cards.map(function (c) {
      return '<article class="note note--flat" data-card="' + c.id + '"><p class="note__t">' + c.title +
        '</p><div class="note__b">' + cardHTML(c) + '</div></article>';
    }).join('');
    hydrateTerms(body);
  }

  var replay = document.createElement('div');
  replay.className = 'replay';
  replay.innerHTML = '<div class="replay__bd"></div><div class="replay__card" id="replayCard"></div>';
  document.body.appendChild(replay);
  replay.addEventListener('click', function (e) {
    if (e.target.closest('.replay__bd') || e.target.closest('[data-close]')) {
      replay.classList.remove('is-open');
    }
  });

  function replayCard(id) {
    var c = S.cards.filter(function (x) { return x.id === id; })[0];
    if (!c) return;
    $('#replayCard').innerHTML = '<p class="modal__badge" style="color:var(--moss)">知识卡 · 复习</p>' +
      '<h3 class="modal__title" style="font-family:var(--serif);font-size:1.4rem;color:var(--green-900);margin:.2em 0 .8em">' + c.title + '</h3>' +
      cardHTML(c) + '<div class="modal__actions"><button class="btn btn--primary" data-close>收起</button></div>';
    replay.classList.add('is-open');
    hydrateTerms($('#replayCard'), { auto: false });
  }

  /* ---------------- 时间轴 ---------------- */
  var TL_KIND_LABEL = { page: '页面', choice: '选择', knowledge: '知识点' };

  function escHTML(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function tlTime(ms) {
    var d = new Date(ms);
    var h = d.getHours(), m = d.getMinutes();
    return (h < 10 ? '0' : '') + h + ':' + (m < 10 ? '0' : '') + m;
  }

  function updateTimelineCount() {
    var c = $('#timelineCount');
    if (!c) return;
    c.textContent = S.timeline.length;
    c.classList.remove('bump');
    void c.offsetWidth;
    c.classList.add('bump');
  }

  function logEvent(kind, label, opts) {
    opts = opts || {};
    var e = {
      id: ++S.tlSeq,
      kind: kind,
      label: label,
      sub: opts.sub || '',
      screen: opts.screen || S.screen,
      at: Date.now(),
      restore: opts.restore || null,
      focus: opts.focus || null,
      cardId: opts.cardId || null
    };
    S.timeline.push(e);
    if (S.timeline.length > 300) S.timeline.shift();
    updateTimelineCount();
    if ($('#timelinePanel') && $('#timelinePanel').classList.contains('is-open')) renderTimeline();
    return e;
  }

  function renderTimeline() {
    var body = $('#timelineBody');
    if (!body) return;
    var meta = $('#timelineMeta');
    if (meta) meta.textContent = S.timeline.length ? '共 ' + S.timeline.length + ' 步' : '';
    if (!S.timeline.length) {
      body.innerHTML = '<p class="tl-empty">还没有记录。<br>你点过的页面、做过的选择和学到的知识点，都会记在这里。</p>';
      return;
    }
    body.innerHTML = '<div class="tl">' + S.timeline.map(function (e) {
      return '<button class="tl__item tl__item--' + e.kind + '" type="button" data-tl="' + e.id + '">'
        + '<span class="tl__dot" aria-hidden="true"></span>'
        + '<span class="tl__meta"><span class="tl__kind">' + (TL_KIND_LABEL[e.kind] || '') + '</span><span class="tl__time">' + tlTime(e.at) + '</span></span>'
        + '<span class="tl__label">' + escHTML(e.label) + '</span>'
        + (e.sub ? '<span class="tl__sub">' + escHTML(e.sub) + '</span>' : '')
        + '</button>';
    }).join('') + '</div>';
    requestAnimationFrame(function () { body.scrollTop = body.scrollHeight; });
  }

  function focusNote(cardId) {
    var note = $('#notesBody .note[data-card="' + cardId + '"]');
    if (!note) return;
    note.classList.add('is-focus');
    setTimeout(function () { note.scrollIntoView({ block: 'center', behavior: REDUCED ? 'auto' : 'smooth' }); }, 60);
    setTimeout(function () { note.classList.remove('is-focus'); }, 2400);
  }

  function focusP3Card(index) {
    var card = $$('#p3Grid .kcard')[index];
    if (!card) return;
    card.classList.add('is-open');
    card.classList.add('is-read');
    var hd = card.querySelector('.kcard__hd');
    if (hd) hd.setAttribute('aria-expanded', 'true');
    setTimeout(function () { card.scrollIntoView({ block: 'center', behavior: REDUCED ? 'auto' : 'smooth' }); }, 80);
  }

  function focusZoneCard(zoneId) {
    var card = $('.zonecard[data-zone="' + zoneId + '"]');
    if (!card) return;
    setTimeout(function () { card.scrollIntoView({ block: 'center', behavior: REDUCED ? 'auto' : 'smooth' }); }, 80);
  }

  function openTimeline() {
    closeNotes();
    var p = $('#timelinePanel');
    if (!p) return;
    p.classList.add('is-open');
    p.setAttribute('aria-hidden', 'false');
    $('#timelineScrim').classList.add('is-on');
    document.body.classList.add('timeline-open');
    renderTimeline();
  }

  function closeTimeline() {
    var p = $('#timelinePanel');
    if (!p) return;
    p.classList.remove('is-open');
    p.setAttribute('aria-hidden', 'true');
    $('#timelineScrim').classList.remove('is-on');
    document.body.classList.remove('timeline-open');
  }

  function jumpTimeline(entry) {
    if (!entry) return;
    closeTimeline();
    var focusFn = entry.focus;
    if (entry.kind === 'knowledge' && entry.cardId) {
      focusFn = (function (cid) {
        return function () {
          openNotes();
          focusNote(cid);
        };
      })(entry.cardId);
    }
    if (entry.restore) entry.restore();
    var target = entry.screen || 'home';
    if (target === S.screen) {
      renderScreen(target);
      hydrateTerms(document.querySelector('.screen.is-active'));
      updateHud();
      if (focusFn) focusFn();
      return;
    }
    pendingFocus = focusFn || null;
    skipNextPageLog = true;
    go(target);
  }

  /* ---------------- 花园：每完成一轮学习，长出一盆植物 ---------------- */
  var GARDEN_KEY = 'seed-garden-v1';
  var GARDEN_NAMES = {
    '无胚乳|双子叶': '蚕豆',
    '无胚乳|单子叶': '慈姑',
    '有胚乳|双子叶': '蓖麻',
    '有胚乳|单子叶': '小麦'
  };

  function loadGarden() {
    try {
      var raw = window.localStorage.getItem(GARDEN_KEY);
      var arr = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(arr)) return [];
      return arr.filter(function (x) { return x && typeof x.combo === 'string'; });
    } catch (e) { return []; }
  }
  function saveGarden() {
    try { window.localStorage.setItem(GARDEN_KEY, JSON.stringify(garden)); } catch (e) {}
  }
  var garden = loadGarden();

  /* 生命周期查看进度也随花园一起记住 */
  var LIFE_KEY = 'seed-life-v1';
  function loadLifeMax() {
    try {
      var raw = window.localStorage.getItem(LIFE_KEY);
      if (raw === null) return -1;
      var n = parseInt(raw, 10);
      return (n >= -1 && n <= LIFE_STAGES.length - 1) ? n : -1;
    } catch (e) { return -1; }
  }
  function saveLifeMax() {
    try { window.localStorage.setItem(LIFE_KEY, String(S.lifeMax)); } catch (e) {}
  }
  S.lifeMax = loadLifeMax();

  function palmateLeaf(cx, cy, scale, rot) {
    var blades = '';
    [-72, -36, 0, 36, 72].forEach(function (a, i) {
      var cls = i % 2 ? 'gplant__leaf gplant__leaf--dark' : 'gplant__leaf';
      blades += '<g transform="rotate(' + a + ')"><path class="' + cls + '" d="M0 0 C8 -10 8 -30 0 -42 C-8 -30 -8 -10 0 0 Z"/></g>';
    });
    return '<g transform="translate(' + cx + ' ' + cy + ') rotate(' + rot + ') scale(' + scale + ')">' + blades + '</g>';
  }

  function wheatEar(x, y, rot) {
    var s = '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ')">';
    s += '<path class="gplant__stem gplant__stem--thin" d="M0 0 V44"/>';
    for (var k = 0; k < 5; k++) {
      var yy = 4 + k * 8;
      s += '<ellipse class="gplant__grain" cx="-4" cy="' + yy + '" rx="3" ry="5" transform="rotate(-18 -4 ' + yy + ')"/>';
      s += '<ellipse class="gplant__grain" cx="4" cy="' + yy + '" rx="3" ry="5" transform="rotate(18 4 ' + yy + ')"/>';
    }
    s += '<ellipse class="gplant__grain" cx="0" cy="2" rx="2.8" ry="5"/>';
    s += '</g>';
    return s;
  }

  function gardenPlantShapes(combo) {
    if (combo === '无胚乳|单子叶') {
      return '<path class="gplant__stem" d="M50 96 C48 80 43 66 36 54"/>'
        + '<path class="gplant__stem" d="M50 96 C51 76 53 58 57 44"/>'
        + '<path class="gplant__stem" d="M50 96 C49 82 47 72 45 64"/>'
        + '<g transform="translate(36 54) rotate(-20)"><path class="gplant__leaf" d="M0 -26 C7 -16 13 -7 16 2 C10 1 5 3 0 9 C-5 3 -10 1 -16 2 C-13 -7 -7 -16 0 -26 Z"/></g>'
        + '<g transform="translate(57 44) rotate(16) scale(.9)"><path class="gplant__leaf gplant__leaf--dark" d="M0 -26 C7 -16 13 -7 16 2 C10 1 5 3 0 9 C-5 3 -10 1 -16 2 C-13 -7 -7 -16 0 -26 Z"/></g>'
        + '<g transform="translate(45 64) rotate(4) scale(.72)"><path class="gplant__leaf gplant__leaf--light" d="M0 -26 C7 -16 13 -7 16 2 C10 1 5 3 0 9 C-5 3 -10 1 -16 2 C-13 -7 -7 -16 0 -26 Z"/></g>';
    }
    if (combo === '有胚乳|双子叶') {
      return '<path class="gplant__stem" d="M50 96 C50 78 50 64 50 50"/>'
        + '<path class="gplant__stem gplant__stem--thin" d="M50 78 C57 73 63 68 67 64"/>'
        + palmateLeaf(50, 50, 1, 0)
        + palmateLeaf(67, 64, 0.72, 12);
    }
    if (combo === '有胚乳|单子叶') {
      return '<path class="gplant__blade" d="M44 96 C38 72 32 50 30 28"/>'
        + '<path class="gplant__blade gplant__blade--light" d="M47 96 C43 68 40 44 42 20"/>'
        + '<path class="gplant__blade" d="M50 96 C50 66 50 38 50 14"/>'
        + '<path class="gplant__blade gplant__blade--light" d="M53 96 C57 68 60 44 58 20"/>'
        + '<path class="gplant__blade" d="M56 96 C62 72 68 50 70 28"/>'
        + wheatEar(42, 26, -8)
        + wheatEar(58, 32, 8);
    }
    /* 无胚乳|双子叶：蚕豆 */
    return '<path class="gplant__stem" d="M50 96 C50 80 50 64 50 46"/>'
      + '<path class="gplant__leaf" d="M50 76 C38 76 26 68 20 56 C32 52 44 56 50 66 Z"/>'
      + '<path class="gplant__leaf gplant__leaf--dark" d="M50 70 C62 70 74 62 80 50 C68 46 56 50 50 60 Z"/>'
      + '<path class="gplant__leaf gplant__leaf--light" d="M50 56 C42 50 39 40 42 30 C51 33 56 42 56 52 Z"/>'
      + '<path class="gplant__leaf gplant__leaf--light" d="M50 52 C58 48 65 37 63 27 C54 31 49 40 48 50 Z"/>'
      + '<path class="gplant__pod" d="M57 78 C64 79 71 85 73 93 C66 94 59 88 57 80 Z"/>';
  }

  function gardenPlantSvg(combo) {
    var name = GARDEN_NAMES[combo] || '幼苗';
    return '<svg class="gplant" viewBox="0 0 100 134" role="img" aria-label="' + escHTML(name) + '盆栽">'
      + '<ellipse class="gpot__shadow" cx="50" cy="128" rx="27" ry="4.4"/>'
      + '<g class="gplant__sway">' + gardenPlantShapes(combo) + '</g>'
      + '<path class="gpot__body" d="M31 99 H69 L63 127 H37 Z"/>'
      + '<rect class="gpot__rim" x="26" y="89" width="48" height="11" rx="4"/>'
      + '<ellipse class="gpot__soil" cx="50" cy="90" rx="21" ry="4.4"/>'
      + '</svg>';
  }

  function renderGarden() {
    var row = $('#gardenRow');
    if (!row) return;
    var count = $('#gardenCount');
    if (count) count.textContent = garden.length ? '已种下 ' + garden.length + ' 盆' : '还是空的';
    var h3dCount = $('#home3dCount');
    if (h3dCount) h3dCount.textContent = garden.length ? garden.length + ' 盆' : '空';
    if (!garden.length) {
      row.innerHTML = '<div class="garden__empty">花园里还没有植物。<br>完成一轮学习，就会在这里长出一盆。</div>';
      return;
    }
    row.innerHTML = garden.map(function (g, i) {
      var combo = g.combo || '';
      var name = GARDEN_NAMES[combo] || '幼苗';
      var d = (0.3 + (i % 5) * 0.45).toFixed(2);
      var sd = (4.1 + (i % 4) * 0.45).toFixed(2);
      return '<figure class="gpot" style="--d:-' + d + 's;--sd:' + sd + 's">'
        + '<div class="gpot__art" aria-hidden="true">' + gardenPlantSvg(combo) + '</div>'
        + '<figcaption class="gpot__cap"><b>' + String(i + 1).padStart(2, '0') + '</b><span>' + escHTML(name) + '</span></figcaption>'
        + '</figure>';
    }).join('');
    var scroll = $('#gardenScroll');
    if (scroll) requestAnimationFrame(function () { scroll.scrollLeft = scroll.scrollWidth; });
  }

  function completeRound() {
    if (S.roundDone) return null;
    S.roundDone = true;
    var entry = { combo: S.combo || '', at: Date.now() };
    garden.push(entry);
    if (garden.length > 120) garden = garden.slice(-120);
    saveGarden();
    renderGarden();
    if (S.screen !== 'finale') tip('花园里又多了一盆植物');
    return entry;
  }

  /* ---------------- 生命周期查看进度 ---------------- */
  var lifeModal = $('#lifeModal');
  var lifeClose = $('#lifeClose');
  var lifeModalBd = $('#lifeModalBd');

  function lifeInfo() {
    var max = Math.max(-1, Math.min(LIFE_STAGES.length - 1, S.lifeMax));
    var completed = max >= 0 ? max + 1 : 0;
    return { max: max, completed: completed, fraction: completed / LIFE_STAGES.length };
  }

  function lifeMiniSVG() {
    var info = lifeInfo();
    var R = 38, C = 2 * Math.PI * R;
    var off = C * (1 - info.fraction);
    return '<svg class="life-mini__svg" viewBox="0 0 100 100" aria-hidden="true">'
      + '<circle class="life-ring__track" cx="50" cy="50" r="' + R + '"/>'
      + '<circle class="life-ring__arc" cx="50" cy="50" r="' + R + '" stroke-dasharray="' + C.toFixed(2) + '" stroke-dashoffset="' + off.toFixed(2) + '" transform="rotate(-90 50 50)"/>'
      + '<text class="life-mini__txt" x="50" y="57" text-anchor="middle">' + info.completed + '/' + LIFE_STAGES.length + '</text>'
      + '</svg>';
  }

  function lifeBigSVG() {
    var info = lifeInfo();
    var cx = 210, cy = 210, R = 118, labelR = 156;
    var C = 2 * Math.PI * R;
    var off = C * (1 - info.fraction);
    var nodes = '';
    LIFE_STAGES.forEach(function (st, i) {
      var a = -Math.PI / 2 + i * (2 * Math.PI / LIFE_STAGES.length);
      var nx = cx + Math.cos(a) * R;
      var ny = cy + Math.sin(a) * R;
      var tx = cx + Math.cos(a) * labelR;
      var ty = cy + Math.sin(a) * labelR;
      var anchor = tx > cx + 10 ? 'start' : (tx < cx - 10 ? 'end' : 'middle');
      var done = i < info.completed;
      var current = i === info.max;
      var cls = 'life-node' + (done ? ' is-done' : '') + (current ? ' is-on' : '');
      var attrs = st.target ? ' data-life-go="' + st.target + '"' : ' data-life-soon="1"';
      nodes += '<g class="' + cls + '"' + attrs + '>'
        + '<circle class="life-node__dot" cx="' + nx.toFixed(1) + '" cy="' + ny.toFixed(1) + '" r="' + (current ? 9 : 7) + '"/>'
        + '<text class="life-node__label" x="' + tx.toFixed(1) + '" y="' + (ty + 4).toFixed(1) + '" text-anchor="' + anchor + '">' + st.label + '</text>'
        + '</g>';
    });
    return '<svg class="life-ring-big__svg" viewBox="0 0 420 420" role="img" aria-label="生命周期查看进度">'
      + '<circle class="life-ring-big__track" cx="' + cx + '" cy="' + cy + '" r="' + R + '"/>'
      + '<circle class="life-ring-big__arc" cx="' + cx + '" cy="' + cy + '" r="' + R + '" stroke-dasharray="' + C.toFixed(2) + '" stroke-dashoffset="' + off.toFixed(2) + '" transform="rotate(-90 ' + cx + ' ' + cy + ')"/>'
      + nodes
      + '<text class="life-ring-big__num" x="' + cx + '" y="' + (cy - 4) + '" text-anchor="middle">' + info.completed + '</text>'
      + '<text class="life-ring-big__den" x="' + cx + '" y="' + (cy + 28) + '" text-anchor="middle">/ ' + LIFE_STAGES.length + '</text>'
      + '<text class="life-ring-big__cap" x="' + cx + '" y="' + (cy + 52) + '" text-anchor="middle">查看进度</text>'
      + '</svg>';
  }

  function updateLifeUI() {
    var info = lifeInfo();
    var mini = lifeMiniSVG();
    $$('.life-mini').forEach(function (el) {
      el.innerHTML = mini;
      el.setAttribute('title', '查看生命周期进度：已查看 ' + info.completed + ' / ' + LIFE_STAGES.length + ' 个阶段');
      el.setAttribute('aria-label', '查看生命周期进度，已查看 ' + info.completed + ' / ' + LIFE_STAGES.length + ' 个阶段');
    });
    if (lifeModal && lifeModal.classList.contains('is-open')) renderLifeModal();
  }

  function renderLifeModal() {
    var ring = $('#lifeRingBig');
    if (ring) ring.innerHTML = lifeBigSVG();
    var hint = $('#lifeHint');
    if (hint) {
      var info = lifeInfo();
      hint.textContent = '已查看 ' + info.completed + ' / ' + LIFE_STAGES.length + ' 个阶段；点击已开放的阶段可跳转。';
    }
  }

  function openLifeModal() {
    if (!lifeModal) return;
    renderLifeModal();
    lifeModal.classList.add('is-open');
    lifeModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('life-open');
    if (lifeClose) lifeClose.focus({ preventScroll: true });
  }

  function closeLifeModal() {
    if (!lifeModal) return;
    lifeModal.classList.remove('is-open');
    lifeModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('life-open');
  }

  if (lifeClose) lifeClose.addEventListener('click', closeLifeModal);
  if (lifeModalBd) lifeModalBd.addEventListener('click', closeLifeModal);

  /* ---------------- 术语：行内中文 + 英文注释（单词卡已移除） ----------------
     自动扫描文本节点：把已知中文术语包成 <b class="term">术语</b><i class="term-en">en</i>。
     每个术语在同一屏只标注第一次，避免满屏都是括号。 */
  var autoTermsCache = null;
  function autoTerms() {
    if (autoTermsCache) return autoTermsCache;
    var list = [], map = {}, enMap = {};
    Object.keys(D.TERMS).forEach(function (slug) {
      var t = D.TERMS[slug];
      var zh = t.zh;
      if (!zh || !/^[\u4e00-\u9fa5]{1,8}$/.test(zh)) return;
      if (zh.length < 2) return;                 /* 单字「胚」「髓」交给手动 T() */
      if (map[zh]) return;
      map[zh] = t.en;
      if (!enMap[t.en]) enMap[t.en] = zh;
      list.push(zh);
    });
    list.sort(function (a, b) { return b.length - a.length; });
    autoTermsCache = { list: list, map: map, enMap: enMap };
    return autoTermsCache;
  }

  function escapeReg(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

  function annotateTerms(root) {
    if (!root) return;
    var auto = autoTerms();
    if (!auto.list.length) return;
    var re = new RegExp(auto.list.map(escapeReg).join('|'), 'g');
    var seen = {};
    /* 已有手动标注的术语（中文 / 已给英文），不再重复加 */
    var old = root.querySelectorAll ? root.querySelectorAll('.term') : [];
    Array.prototype.forEach.call(old, function (el) {
      var z = (el.textContent || '').trim();
      if (z) seen[z] = 1;
    });
    var oldEn = root.querySelectorAll ? root.querySelectorAll('.term-en') : [];
    Array.prototype.forEach.call(oldEn, function (el) {
      var en = (el.textContent || '').trim();
      if (auto.enMap[en]) seen[auto.enMap[en]] = 1;
    });
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        var p = node.parentNode;
        if (!p || p.nodeType !== 1) return NodeFilter.FILTER_REJECT;
        if (p.closest('.term,.term-en,svg,script,style,noscript,textarea,input,select,option,.fig__orig,.fig__svg')) {
          return NodeFilter.FILTER_REJECT;
        }
        /* 大标题不自动加英文注释 */
        if (p.closest('.home__title,.home__folio,.part__title,.part__kicker,.q-title,.pick__title,.ex__title,.ex__eyebrow,.p3__title,.p3__eyebrow,.p2__big,.modal__title,.kcard__t,.note__t,.kc__k,.stem-qa__q,.stem-table th,.finale__credits')) {
          return NodeFilter.FILTER_REJECT;
        }
        if (p.closest('button,.btn,.jump__b') && !p.closest('.kcard__t,.zonecard__hd')) {
          return NodeFilter.FILTER_REJECT;
        }
        if (!node.nodeValue || !/[\u4e00-\u9fa5]/.test(node.nodeValue)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (node) {
      var text = node.nodeValue, m, last = 0, frag = null;
      re.lastIndex = 0;
      while ((m = re.exec(text))) {
        var zh = m[0];
        if (seen[zh]) continue;
        var en = auto.map[zh];
        if (!en) continue;
        seen[zh] = 1;
        if (!frag) frag = document.createDocumentFragment();
        if (m.index > last) frag.appendChild(document.createTextNode(text.slice(last, m.index)));
        var b = document.createElement('b'); b.className = 'term'; b.textContent = zh;
        var i = document.createElement('i'); i.className = 'term-en'; i.textContent = en;
        frag.appendChild(b); frag.appendChild(i);
        last = m.index + zh.length;
      }
      if (frag) {
        if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
        node.parentNode.replaceChild(frag, node);
      }
    });
  }

  function hydrateTerms(root) { annotateTerms(root || document.body); }

  /* ---------------- 原图查看 ---------------- */
  var viewModal = $('#viewModal');
  function showOriginal(key) {
    var o = D.ORIGINALS[key];
    if (!o) return;
    $('#viewTitle').textContent = o.cap;
    $('#viewBody').innerHTML = '<img src="' + o.src + '" alt="' + o.cap + '">';
    var viewSrc = $('#viewSrc');
    if (viewSrc) {
      viewSrc.textContent = o.source
        ? ('来源：' + o.source + ' · 仅供对照，程序中的矢量图为示意重绘')
        : '来源：植物学（第二版）强胜 · 原图仅供对照，程序中的矢量图为示意重绘';
    }
    viewModal.classList.add('is-open');
    viewModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
  }
  function closeOriginal() {
    viewModal.classList.remove('is-open');
    viewModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }
  $('#viewClose').addEventListener('click', closeOriginal);
  viewModal.addEventListener('click', function (e) {
    if (e.target.classList.contains('modal__bd') || e.target.closest('.view__close')) closeOriginal();
  });
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-orig]');
    if (b) { e.preventDefault(); showOriginal(b.dataset.orig); return; }
    var v = e.target.closest('[data-vec]');
    if (v) { e.preventDefault(); openVector(v.dataset.vec); }
  });

  function openVector(key) {
    var map = { bean: F.bean, arrowhead: F.arrowhead, castor: F.castor, wheat: F.wheat };
    if (!map[key]) return;
    $('#viewTitle').textContent = '矢量重绘 · 放大查看（仅供参考）';
    $('#viewBody').innerHTML = '<div class="vec-zoom">' + map[key]() + '</div>';
    viewModal.classList.add('is-open');
    viewModal.setAttribute('aria-hidden', 'false');
  }

  /* ---------------- 抽屉 ---------------- */
  function openNotes() {
    closeTimeline();
    $('#notesPanel').classList.add('is-open');
    $('#notesPanel').setAttribute('aria-hidden', 'false');
    $('#notesScrim').classList.add('is-on');
    document.body.classList.add('notes-open');
  }
  function closeNotes() {
    $('#notesPanel').classList.remove('is-open');
    $('#notesPanel').setAttribute('aria-hidden', 'true');
    $('#notesScrim').classList.remove('is-on');
    document.body.classList.remove('notes-open');
  }
  $('#notesTab').addEventListener('click', openNotes);
  $('#notesScrim').addEventListener('click', closeNotes);
  $('#notesClose').addEventListener('click', closeNotes);

  $('#timelineTab').addEventListener('click', openTimeline);
  $('#timelineScrim').addEventListener('click', closeTimeline);
  $('#timelineClose').addEventListener('click', closeTimeline);
  $('#timelineBody').addEventListener('click', function (ev) {
    var b = ev.target.closest('.tl__item');
    if (!b) return;
    var entry = S.timeline.filter(function (x) { return String(x.id) === b.dataset.tl; })[0];
    if (entry) jumpTimeline(entry);
  });

  /* 术语背诵网站 */
  var siteModal = $('#siteModal'), siteFrame = $('#siteFrame');
  function openSite() {
    if (!siteFrame.getAttribute('src')) siteFrame.setAttribute('src', 'https://bigdipper88888.github.io/botany-voc/');
    siteModal.classList.add('is-open');
    siteModal.setAttribute('aria-hidden', 'false');
  }
  function closeSite() {
    siteModal.classList.remove('is-open');
    siteModal.setAttribute('aria-hidden', 'true');
  }
  $('#btnSite').addEventListener('click', openSite);
  $('#siteClose').addEventListener('click', closeSite);

  /* 入场动画播完自动摘掉标记，避免下次切换时残留 */
  document.addEventListener('animationend', function (e) {
    var el = e.target;
    if (el && el.classList && el.classList.contains && el.classList.contains('is-enter')) el.classList.remove('is-enter');
  });

  /* ---------------- 初始化 ---------------- */
  $('#homeBg').innerHTML = F.homeBg();
  $('#q1Art').innerHTML = F.seedOutline();
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (modal.classList.contains('is-open')) closeModal();
      if (viewModal.classList.contains('is-open')) closeOriginal();
      if (replay.classList.contains('is-open')) replay.classList.remove('is-open');
      if (siteModal.classList.contains('is-open')) closeSite();
      closeNotes();
      closeTimeline();
      closeLifeModal();
    }
  });

  /* ---------------- 直接跳转 ---------------- */
  function jumpTo(name) {
    if (name === 'part2' || name === 'part2Intro') {
      S.p2.stage = 'conditions';
      S.p2.done = { water: false, warm: false, oxy: false };
    }
    if ((name === 'part3' || name === 'part3Intro') && S.p3Filter == null) S.p3Filter = 'all';
    if (name === 'stemIntro' && S.screen === 'home' && window.PART5) window.PART5.reset();
    go(name);
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-jump]');
    if (!b) return;
    e.preventDefault();
    var t = b.dataset.jump;
    if (t === 'notes') { openNotes(); return; }
    jumpTo(t);
  });

  document.addEventListener('click', function (e) {
    var open = e.target.closest('.life-mini');
    if (open) { e.preventDefault(); openLifeModal(); return; }
    var stage = e.target.closest('[data-life-go]');
    if (stage) { closeLifeModal(); go(stage.getAttribute('data-life-go')); return; }
    var soon = e.target.closest('[data-life-soon]');
    if (soon) tip('花、果和种子发育的内容后续补充');
  });

  /* ---------------- 通用动效 ---------------- */
  document.addEventListener('pointerdown', function (e) {
    var btn = e.target.closest('.btn, .opt, .cond__btn, .chip, .p4zone, .cmp__row');
    if (!btn || btn.disabled || REDUCED) return;
    var r = btn.getBoundingClientRect();
    /* 涟漪画在按钮内部并裁切，避免溢出到外面看起来像按钮变大 */
    var size = Math.hypot(r.width, r.height) * 1.08;
    var ripple = document.createElement('span');
    ripple.className = 'press-ripple';
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = (e.clientX - r.left - size / 2) + 'px';
    ripple.style.top = (e.clientY - r.top - size / 2) + 'px';
    btn.appendChild(ripple);
    setTimeout(function () { ripple.remove(); }, 620);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var target = e.target.closest('[role="button"]');
    if (!target || target.closest('button')) return;
    e.preventDefault();
    target.click();
  });

  $$('.screen').forEach(function (screen) {
    screen.addEventListener('scroll', function () {
      if (document.body.dataset.screen === screen.dataset.screen) updateReadingProgress();
    }, { passive: true });
  });

  var home = $('.home');
  if (home && !REDUCED) {
    home.addEventListener('pointermove', function (e) {
      var x = (e.clientX / window.innerWidth - .5).toFixed(3);
      var y = (e.clientY / window.innerHeight - .5).toFixed(3);
      home.style.setProperty('--mx', x);
      home.style.setProperty('--my', y);
    });
    home.addEventListener('pointerleave', function () {
      home.style.setProperty('--mx', 0);
      home.style.setProperty('--my', 0);
    });
  }

  /* ---------------- 首页 ---------------- */
  $('#btnStart').addEventListener('click', function () {
    if (REDUCED) { go('part1'); return; }
    var drop = $('#drop');
    drop.innerHTML = '<svg viewBox="0 0 24 24" width="34" height="34"><path d="M12 3c3.9 0 6.8 3.4 6.8 7.9 0 4.7-3 9-6.8 9s-6.8-4.3-6.8-9C5.2 6.4 8.1 3 12 3Z" fill="#3D5F45"/><path d="M12 6.2c1.6 1.8 2.4 4 2.4 6.3 0 2.2-.8 4.2-2.4 5.8-1.6-1.6-2.4-3.6-2.4-5.8 0-2.3.8-4.5 2.4-6.3Z" fill="#A8BE8E"/></svg>';
    drop.classList.remove('is-on');
    void drop.offsetWidth;
    drop.classList.add('is-on');
    setTimeout(function () { go('part1'); }, 620);
  });

  document.addEventListener('click', function (e) {
    var g = e.target.closest('[data-goto]');
    if (g) { e.preventDefault(); go(g.dataset.goto); }
  });

  document.addEventListener('click', function (e) {
    if (e.target.closest('#p2CoverStart')) { e.preventDefault(); sinkToSoil(); }
  });

  document.addEventListener('click', function (e) {
    var card = e.target.closest('#home3d');
    if (!card) return;
    if (e.target.closest('.life-mini')) return;
    e.preventDefault();
    go('garden3d');
  });

  document.addEventListener('keydown', function (e) {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('#home3d')) {
      if (e.target.closest('.life-mini')) return;
      e.preventDefault();
      go('garden3d');
    }
  });

  /* ---------------- 问题一 ---------------- */
  var chips = $$('#chips .chip');
  function syncChips() {
    chips.forEach(function (c) {
      c.setAttribute('aria-pressed', S.picked.has(c.dataset.v) ? 'true' : 'false');
    });
    var art = $('#seedArt');
    art.classList.toggle('st-endo', S.picked.has('有胚乳'));
    art.classList.toggle('st-noendo', S.picked.has('无胚乳'));
    art.classList.toggle('st-embryo', S.picked.has('胚'));
    var selected = ['种皮', '胚', '有胚乳', '无胚乳'].filter(function (key) { return S.picked.has(key); });
    var basis = selected.filter(function (key) { return key !== '有胚乳' && key !== '无胚乳'; });
    var endo = selected.some(function (key) { return key === '有胚乳' || key === '无胚乳'; });
    var label = $('#qSelection');
    if (label) {
      var count = basis.length + (endo ? 1 : 0);
      label.innerHTML = '<b>' + count + ' / 3</b><span>个关键结构已选择</span>';
      label.classList.toggle('is-full', count === 3);
    }
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var v = chip.dataset.v;
      if (v === '有胚乳' || v === '无胚乳') S.picked.delete(v === '有胚乳' ? '无胚乳' : '有胚乳');
      if (S.picked.has(v)) S.picked.delete(v); else S.picked.add(v);
      $('#qFeedback').classList.remove('is-on');
      syncChips();
    });
  });

  function validateQ1() {
    var p = S.picked;
    if (!p.has('种皮')) return { ok: false, why: '还差一点：种子最外面那层保护结构，没有选。' };
    if (!p.has('胚')) return { ok: false, why: '还差一点：种子里那个幼小的植物体，没有选。' };
    if (!p.has('有胚乳') && !p.has('无胚乳')) return { ok: false, why: '还差一点：这颗种子把养料存在哪里？' };
    return { ok: true };
  }

  $('#btnConfirmQ1').addEventListener('click', function () {
    var r = validateQ1();
    if (!r.ok) {
      var fb = $('#qFeedback');
      fb.textContent = r.why;
      fb.classList.add('is-on');
      var card = $('#qCard');
      card.classList.remove('shake'); void card.offsetWidth; card.classList.add('shake');
      showCard(D.CARDS.seedStructure, {
        kicker: '知识卡片 · 对比一下',
        warn: true,
        ok: '再看一遍问题',
        onDone: function () {
          S.picked.clear(); syncChips();
          fb.textContent = '重新选一次吧——想想这三部分为什么缺一不可。';
          fb.classList.add('is-on');
        }
      });
      return;
    }
    S.endosperm = S.picked.has('有胚乳') ? '有胚乳' : '无胚乳';
    (function () {
      var pickedNow = Array.from(S.picked);
      var endoNow = S.endosperm;
      var chosen = ['种皮', '有胚乳', '无胚乳', '胚'].filter(function (k) { return S.picked.has(k); }).join(' + ');
      logEvent('choice', '种子结构：' + chosen, {
        screen: 'q1',
        sub: '问题 01 · 选择',
        restore: function () {
          S.picked = new Set(pickedNow);
          S.endosperm = endoNow;
          syncChips();
        }
      });
    })();
    showCard(D.CARDS.seedStructure, {
      kicker: '知识卡片 · 已收纳',
      onDone: function () { addCard(D.CARDS.seedStructure); go('q2'); }
    });
  });

  /* ---------------- 问题二 ---------------- */
  function renderQ2() {
    var endo = S.endosperm || '无胚乳';
    $('#q2Body').innerHTML = ''
      + '<p class="pick__eyebrow">问题 02</p>'
      + '<h2 class="pick__title">你要选择什么种子？</h2>'
      + '<p class="pick__sub">先决定它属于哪一类，再看看这一类里长什么样。</p>'
      + '<p class="pick__recall">上一题你的组合：种皮 · <b>' + endo + '</b> · 胚</p>'
      + '<div class="pick__grid">'
      + '<button class="opt" type="button" data-cot="单子叶"><span class="opt__art">'
      + '<svg viewBox="0 0 64 64"><path d="M32,10 C41,10 47,20 47,32 C47,44 41,54 32,54 C23,54 17,44 17,32 C17,20 23,10 32,10 Z" fill="#F3E7C8" stroke="#2C4A36" stroke-width="1.6"/><path d="M32,20 C36,20 38,26 38,33 C38,40 36,45 32,45 C28,45 26,40 26,33 C26,26 28,20 32,20 Z" fill="#DCC79B" opacity=".8"/><path d="M32,24 C34,28 35,31 35,34" stroke="#C1663C" stroke-width="1.3" fill="none" stroke-linecap="round"/><path d="M32,54 L32,60" stroke="#2C4A36" stroke-width="1.6" stroke-linecap="round"/></svg>'
      + '</span><span class="opt__txt"><span class="opt__t">单子叶</span><span class="opt__d">只有一片子叶<br>如小麦、慈姑、玉米</span></span></button>'
      + '<button class="opt" type="button" data-cot="双子叶"><span class="opt__art">'
      + '<svg viewBox="0 0 64 64"><path d="M32,12 C41,12 47,21 47,33 C47,45 41,54 32,54 C23,54 17,45 17,33 C17,21 23,12 32,12 Z" fill="#F3E7C8" stroke="#2C4A36" stroke-width="1.6"/><path d="M32,22 C30,27 29,31 29,35 C29,39 30,43 32,46 C34,43 35,39 35,35 C35,31 34,27 32,22 Z" fill="#DCC79B" opacity=".75"/><path d="M32,46 C27,46 23,49 21,53 C26,54 30,52 32,49 Z" fill="#A8BE8E" stroke="#3D5F45" stroke-width="1.2"/><path d="M32,46 C37,46 41,49 43,53 C38,54 34,52 32,49 Z" fill="#A8BE8E" stroke="#3D5F45" stroke-width="1.2"/><path d="M32,54 L32,60" stroke="#2C4A36" stroke-width="1.6" stroke-linecap="round"/></svg>'
      + '</span><span class="opt__txt"><span class="opt__t">双子叶</span><span class="opt__d">有两片子叶<br>如蚕豆、蓖麻、大豆</span></span></button>'
      + '</div>'
      + '<div class="pick__foot"><button class="btn btn--quiet" type="button" data-goto="q1">← 回到上一个问题</button></div>';
    $$('#q2Body .opt').forEach(function (b) {
      b.addEventListener('click', function () {
        var endoNow = S.endosperm || '无胚乳';
        var cotNow = b.dataset.cot;
        S.cotyledon = cotNow;
        S.combo = endoNow + '|' + cotNow;
        logEvent('choice', '种子类型：' + endoNow + ' · ' + cotNow, {
          screen: 'example',
          sub: '问题 02 · 选择',
          restore: function () {
            S.endosperm = endoNow;
            S.cotyledon = cotNow;
            S.combo = endoNow + '|' + cotNow;
          }
        });
        go('example');
      });
    });
  }
  $('#q2Body').addEventListener('click', function () { });

  /* ---------------- 图鉴 ---------------- */
  var FIGMAP = {
    '无胚乳|双子叶': { key: 'bean', fig: F.bean, title: '蚕豆：无胚乳 · 双子叶', terms: ['seed', 'seed-coat', 'endosperm', 'embryo'] },
    '无胚乳|单子叶': { key: 'arrowhead', fig: F.arrowhead, title: '慈姑：无胚乳 · 单子叶', terms: ['pericarp', 'seed-coat', 'endosperm', 'cotyledon'] },
    '有胚乳|双子叶': { key: 'castor', fig: F.castor, title: '蓖麻：有胚乳 · 双子叶', terms: ['caruncle', 'raphe', 'endosperm', 'cotyledon'] },
    '有胚乳|单子叶': { key: 'wheat', fig: F.wheat, title: '小麦：有胚乳 · 单子叶', terms: ['pericarp', 'aleurone', 'endosperm', 'scutellum'] }
  };

  function renderExample() {
    var info = FIGMAP[S.combo];
    if (!info) return;
    var type = D.SEED_TYPES[S.combo];
    var orig = D.ORIGINALS[info.key];
    var inner = ''
      + '<div class="ex__head">'
      +   '<div><p class="ex__eyebrow">种子图鉴</p>'
      +   '<p class="ex__title">' + info.title + '</p></div>'
      +   '<span class="ex__tag">' + S.endosperm + ' · ' + S.cotyledon + '</span>'
      + '</div>'
      + '<figure class="fig">'
      +   '<div class="fig__grid">'
      +     '<div class="fig__pane">'
      +       '<p class="fig__label"><b>矢量重绘</b><span class="fig__badge">仅供参考</span></p>'
      +       '<div class="fig__svg" data-vec="' + info.key + '" role="button" tabindex="0" aria-label="放大查看矢量重绘图">' + info.fig() + '</div>'
      +     '</div>'
      +     '<div class="fig__pane">'
      +       '<p class="fig__label"><b>课本原图</b><span class="fig__badge fig__badge--src">强胜《植物学》第二版</span></p>'
      +       '<div class="fig__orig" data-orig="' + info.key + '" role="button" tabindex="0" aria-label="放大查看课本原图">'
      +         '<img src="' + orig.src + '" alt="' + orig.cap + '">'
      +       '</div>'
      +     '</div>'
      +   '</div>'
      +   '<p class="fig__note"><b>矢量图仅为示意重绘</b>，线条、比例与原图不完全一致；对照原图看结构位置与名称。' + orig.cap + '</p>'
      + '</figure>'
      + '<div class="ex__note"><span>✳</span><span><b>注意：这只是举例。</b>它代表「' + S.endosperm + ' · ' + S.cotyledon +
           '」这一类种子，不代表你种下去的就一定是' + type.example + '——你种下的，是这一类种子。</span></div>'
      + '<div class="ex__terms"><span class="ex__terms-l">本图术语</span>' +
        info.terms.map(function (k) { return T(k); }).join('') + '</div>'
      + '<div class="ex__actions">'
      +   '<button class="btn btn--quiet" type="button" data-goto="q2">← 换一种</button>'
      +   '<button class="btn btn--primary" id="btnSow">就种下它</button>'
      + '</div>';
    $('#exInner').innerHTML = inner;
    $('#btnSow').addEventListener('click', function () {
      showCard(D.CARDS.seedTypes, {
        kicker: '知识卡片 · 已收纳',
        onDone: function () {
          addCard(D.CARDS.seedTypes);
          S.p2.stage = 'choice';
          go('part2');
        }
      });
    });
    hydrateTerms($('#exInner'), { auto: false });
  }

  /* ---------------- Part 2 ---------------- */
  var CONDITIONS = [
    { id: 'water', label: '充足水分', ico: '<path d="M12 3c3 4 5 7 5 10a5 5 0 1 1-10 0c0-3 2-6 5-10Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>' },
    { id: 'warm', label: '适宜温度', ico: '<circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 2v1.5M12 12.5V14M5.5 8H4M20 8h-1.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M9 20h6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>' },
    { id: 'oxy', label: '足够氧气', ico: '<circle cx="10" cy="13" r="5.5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.5" cy="8" r="2.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 12.5h.01M12 12.5h.01" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>' }
  ];

  function condButtons() {
    return CONDITIONS.map(function (c) {
      var done = S.p2.done[c.id];
      return '<button class="cond__btn' + (done ? ' is-done' : '') + '" data-cond="' + c.id + '" aria-pressed="' + (done ? 'true' : 'false') + '">'
        + '<svg class="ico" viewBox="0 0 24 24">' + c.ico + '</svg>' + c.label + '</button>';
    }).join('');
  }

  function renderPart2() {
    var st = S.p2.stage;
    if (st === 'seedlingChoice') return renderSeedlingChoice();
    if (st === 'seedlingAnim') return renderSeedlingAnim();
    if (st === 'after') return renderAfter();
    var box = $('#p2Inner');
    if (st === 'choice') {
      box.innerHTML = ''
        + '<div class="p2__panel" style="flex:1;align-items:center;justify-content:center;flex-direction:column;text-align:center;gap:18px">'
        + '<p class="pick__eyebrow">PART 1 · 完成</p>'
        + '<h2 class="p2__big">你种下了<br><em>' + S.endosperm + ' · ' + S.cotyledon + '</em> 的种子</h2>'
        + '<p class="p2__hint" style="text-align:center">接下来会发生什么？先复习一下刚收进侧边栏的知识卡，还是直接把它种进土里？</p>'
        + '<div class="choice__row">'
        +   '<button class="btn btn--ghost" id="btnReview">复习知识卡</button>'
        +   '<button class="btn btn--primary" id="btnGoP2">进入 Part 2</button>'
        + '</div></div>';
      $('#btnReview').addEventListener('click', function () { openNotes(); });
      $('#btnGoP2').addEventListener('click', function () { go('part2Intro'); });
      return;
    }

    box.innerHTML = ''
      + '<div class="p2__bar">'
      +   '<div><p class="ex__eyebrow">PART 2 · 萌发和幼苗</p>'
      +   '<p class="ex__title" style="margin-top:6px">' + (st === 'conditions' ? '种子还在土里等着' : '种子开始萌发了') + '</p></div>'
      +   (st === 'conditions'
          ? '<span class="ex__tag p2__condtag" id="p2CondTag"><b id="p2CondCount">0</b> / 3 条件</span>'
          : '<span class="ex__tag">土地切面</span>')
      + '</div>'
      + '<div class="p2__stage"><div class="p2__scene" id="p2Scene">' + F.soilScene() + '</div></div>'
      + '<div class="p2__panel" id="p2Panel">'
      +   '<p class="p2__hint" id="p2Hint">种子萌发需要三个条件，缺一不可。点掉它们，看看会发生什么。</p>'
      +   (st === 'conditions' ? '<div class="cond" id="condRow">' + condButtons() + '</div>' : '')
      + '</div>';
    bindConditions();
    hydrateTerms(box);
  }

  function bindConditions() {
    $$('#p2Panel [data-cond]').forEach(function (b) {
      b.addEventListener('click', function () { applyCondition(b.dataset.cond, b); });
    });
  }

  function applyCondition(id, btn) {
    S.p2.done[id] = true;
    btn.classList.add('is-done');
    btn.setAttribute('aria-pressed', 'true');
    var sc = $('#p2Scene');
    if (id === 'water') { var w = $('#p2Water'); w.style.opacity = 1; w.classList.add('is-play'); }
    if (id === 'warm') { var s = $('#p2Sun'); s.style.opacity = 1; var wm = $('#p2Warm'); wm.style.opacity = 1; wm.classList.add('is-play'); }
    if (id === 'oxy') { var o = $('#p2Oxy'); o.style.opacity = 1; o.classList.add('is-play'); }
    var all = S.p2.done.water && S.p2.done.warm && S.p2.done.oxy;
    var doneCount = ['water', 'warm', 'oxy'].filter(function (k) { return S.p2.done[k]; }).length;
    var condTag = $('#p2CondTag');
    if (condTag) {
      condTag.classList.toggle('is-ready', all);
      condTag.innerHTML = all ? '条件齐备 · 可以萌发' : '<b>' + doneCount + '</b> / 3 条件';
    }
    if (all) {
      $('#p2Hint').innerHTML = '三个条件都齐了。<b>种子开始吸水膨胀</b>——看它的变化。';
      var row = $('#condRow');
      if (row) row.insertAdjacentHTML('afterend', '<button class="btn btn--primary" id="btnGrow">看它萌发 →</button>');
      var g = $('#btnGrow');
      if (g) g.addEventListener('click', startGermination);
    }
  }

  function startGermination() {
    var btn = $('#btnGrow');
    if (btn) btn.remove();
    var sc = $('#p2Scene');
    var hint = $('#p2Hint');
    ['#p2Water', '#p2Oxy'].forEach(function (s) {
      var el = $(s);
      if (el) el.style.opacity = 0;
    });
    sc.classList.add('is-growing');
    var ttl = $('.p2__bar .ex__title');
    if (ttl) ttl.textContent = '萌发：胚根先出，胚芽后起';
    var row = $('#condRow');
    if (row) { row.style.transition = 'opacity .5s'; row.style.opacity = '.35'; row.style.pointerEvents = 'none'; }
    [
      [260, '种子吸水膨胀，种皮变软——<b>萌发</b>开始了。'],
      [980, '胚根先突破种皮，向下扎成<b>主根</b>。'],
      [2300, '根上长出侧根与根毛，吸水面积变大。'],
      [3050, '胚轴伸长，把<b>胚芽</b>向上顶。'],
      [3800, '胚芽顶破土面，幼叶正要展开。']
    ].forEach(function (s) {
      setTimeout(function () { hint.innerHTML = s[1]; }, s[0]);
    });
    setTimeout(function () {
      showCard(D.CARDS.germination, {
        kicker: '知识卡片 · 已收纳',
        onDone: function () {
          addCard(D.CARDS.germination);
          S.p2.stage = 'seedlingChoice';
          renderPart2();
        }
      });
    }, 5600);
  }

  function sinkToSoil() {
    var ov = document.createElement('div');
    ov.className = 'sink';
    ov.innerHTML = '<div class="sink__seed"><svg viewBox="0 0 24 24" width="40" height="40"><path d="M12 3c3.9 0 6.8 3.4 6.8 7.9 0 4.7-3 9-6.8 9s-6.8-4.3-6.8-9C5.2 6.4 8.1 3 12 3Z" fill="#3D5F45"/></svg></div><div class="sink__soil"></div>';
    document.body.appendChild(ov);
    requestAnimationFrame(function () { ov.classList.add('is-on'); });
    setTimeout(function () {
      ov.remove();
      S.p2.stage = 'conditions';
      S.p2.done = { water: false, warm: false, oxy: false };
      go('part2');
    }, REDUCED ? 100 : 1300);
  }

  /* ---------------- 幼苗类型 ---------------- */
  function renderSeedlingChoice() {
    $('#p2Inner').innerHTML = ''
      + '<div class="p2__panel" style="flex:1;align-items:center;justify-content:center;flex-direction:column;text-align:center;gap:16px">'
      + '<p class="pick__eyebrow">问题 03</p>'
      + '<h2 class="p2__big">这株幼苗，属于哪一种？</h2>'
      + '<p class="p2__hint" style="text-align:center">同样从土里长出来，子叶的去向却不一样。</p>'
      + '<div class="pick__grid" style="width:min(820px,100%)">'
      +   '<button class="opt" data-sd="epigeal"><span class="opt__art">'
      +     '<svg viewBox="0 0 64 64"><path d="M32,56 C32,44 32,34 32,24" stroke="#7E9A69" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M32,24 C24,16 14,14 8,18 C14,28 24,32 32,28 Z" fill="#A8BE8E"/><path d="M32,24 C40,16 50,14 56,18 C50,28 40,32 32,28 Z" fill="#BBD0A2"/><path d="M32,56 C32,48 30,42 28,36" stroke="#C08A5E" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>'
      +   '</span><span class="opt__txt"><span class="opt__t">子叶出土</span><span class="opt__d">epigeal · 下胚轴伸长<br>子叶被顶出地面</span></span></button>'
      +   '<button class="opt" data-sd="hypogeal"><span class="opt__art">'
      +     '<svg viewBox="0 0 64 64"><path d="M32,58 C32,46 32,34 32,22" stroke="#7E9A69" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="32" cy="52" rx="14" ry="9" fill="#CBB98E" stroke="#6B5A3A" stroke-width="1.6"/><path d="M32,22 C24,14 14,12 8,16 C14,26 24,30 32,26 Z" fill="#A8BE8E"/><path d="M32,22 C40,14 50,12 56,16 C50,26 40,30 32,26 Z" fill="#BBD0A2"/></svg>'
      +   '</span><span class="opt__txt"><span class="opt__t">子叶留土</span><span class="opt__d">hypogeal · 上胚轴伸长<br>子叶留在土中</span></span></button>'
      + '</div></div>';
    $$('#p2Inner .opt').forEach(function (b) {
      b.addEventListener('click', function () {
        var type = b.dataset.sd;
        S.seedlingType = type;
        S.p2.stage = 'seedlingAnim';
        logEvent('choice', '幼苗类型：' + (type === 'epigeal' ? '子叶出土' : '子叶留土'), {
          screen: 'part2',
          sub: 'Part 2 · 幼苗类型',
          restore: function () {
            S.seedlingType = type;
            S.p2.stage = 'after';
          }
        });
        renderPart2();
      });
    });
    hydrateTerms($('#p2Inner'));
  }

  function renderSeedlingAnim() {
    var epi = S.seedlingType === 'epigeal';
    var orig = D.ORIGINALS[epi ? 'epigeal' : 'hypogeal'];
    $('#p2Inner').innerHTML = ''
      + '<div class="p2__bar">'
      +   '<div><p class="ex__eyebrow">PART 2 · 幼苗</p>'
      +   '<p class="ex__title" style="margin-top:6px">' + (epi ? '子叶出土型' : '子叶留土型') + '</p></div>'
      +   '<span class="ex__tag">下胚轴 / 上胚轴</span>'
      + '</div>'
      + '<div class="p2__stage p2__stage--split">'
      +   '<div class="p2__scene" id="p2Scene">' + F.seedling(S.seedlingType) + '</div>'
      +   '<aside class="p2__ref">'
      +     '<p class="fig__label"><b>课本原图</b><span class="fig__badge fig__badge--src">强胜《植物学》第二版</span></p>'
      +     '<div class="fig__orig" data-orig="' + (epi ? 'epigeal' : 'hypogeal') + '" role="button" tabindex="0" aria-label="放大查看课本原图">'
      +       '<img src="' + orig.src + '" alt="' + orig.cap + '">'
      +     '</div>'
      +     '<p class="fig__note">动画与图示均为示意重绘；' + orig.cap + '</p>'
      +   '</aside>'
      + '</div>'
      + '<div class="p2__panel"><p class="p2__hint">' +
        (epi ? '<b>下胚轴</b>快速生长，弯成钩状把子叶顶出地面，子叶见光后变绿展开。'
             : '<b>上胚轴</b>快速生长，子叶留在土中继续供能，只有胚芽被送出地面。') +
        '</p></div>';
    var sc = $('#p2Scene');
    requestAnimationFrame(function () { sc.classList.add('is-playing'); });
    hydrateTerms($('#p2Inner'));
    setTimeout(function () {
      showCard(D.CARDS.seedling, {
        kicker: '知识卡片 · 已收纳',
        onDone: function () {
          addCard(D.CARDS.seedling);
          S.p2.stage = 'after';
          renderPart2();
        }
      });
    }, 2200);
  }

  function renderAfter() {
    $('#p2Inner').innerHTML = ''
      + '<div class="p2__panel" style="flex:1;align-items:center;justify-content:center;flex-direction:column;text-align:center;gap:16px">'
      + '<p class="pick__eyebrow">PART 2 · 完成</p>'
      + '<h2 class="p2__big">它已经是一株<br><em>' + (S.seedlingType === 'epigeal' ? '子叶出土' : '子叶留土') + '</em> 的幼苗了</h2>'
      + '<p class="p2__hint" style="text-align:center">接下来，该认识组成它的每一种组织了。</p>'
      + '<div class="choice__row">'
      +   '<button class="btn btn--ghost" id="btnReview2">复习知识卡</button>'
      +   '<button class="btn btn--primary" id="btnGoP3">进入 Part 3</button>'
      + '</div></div>';
    $('#btnReview2').addEventListener('click', function () { openNotes(); });
    $('#btnGoP3').addEventListener('click', function () { go('part3Intro'); });
    hydrateTerms($('#p2Inner'));
  }


  /* ---------------- Part 3 ---------------- */
  var P3_TOPICS = [
    { id: 'all', label: '全部', test: function () { return true; } },
    { id: 'cell', label: '细胞', test: function (i) { return i < 9; } },
    { id: 'tissue', label: '组织', test: function (i) { return i >= 9 && i < 32; } },
    { id: 'vascular', label: '维管', test: function (i) { return i >= 32; } }
  ];

  function p3Group(i) {
    return i < 9 ? 'cell' : (i < 32 ? 'tissue' : 'vascular');
  }

  function renderPart3() {
    var total = D.PART3.length;
    var getReadCount = function () {
      return Object.keys(S.p3Read).filter(function (k) { return S.p3Read[k]; }).length;
    };
    var readCount = getReadCount();
    var html = ''
      + '<div class="p3__head">'
      +   '<p class="p3__eyebrow">PART 3</p>'
      +   '<h2 class="p3__title">关于植物的一切</h2>'
      +   '<p class="p3__lead">在你真正进入植物这一生前，先了解它们的一切。<br>点开每一张卡，看细节。</p>'
      +   '<div class="p3__index" id="p3Filters" role="group" aria-label="知识卡主题筛选">'
      +     P3_TOPICS.map(function (topic) {
        var count = D.PART3.filter(function (_, i) { return topic.test(i); }).length;
        return '<button class="p3-filter' + (S.p3Filter === topic.id ? ' is-on' : '') + '" type="button" data-filter="' + topic.id + '" aria-pressed="' + (S.p3Filter === topic.id ? 'true' : 'false') + '">'
          + topic.label + '<b>' + count + '</b></button>';
      }).join('')
      +   '</div>'
      +   '<p class="p3__readbar"><span id="p3ReadStatus">已展开 ' + readCount + ' / ' + total + '</span><i><b id="p3ReadFill" style="transform:scaleX(' + (readCount / total).toFixed(4) + ')"></b></i></p>'
      + '</div>'
      + '<div class="p3__grid" id="p3Grid">' + D.PART3.map(function (c, i) {
        var img = c.img ? '<div class="fig__orig kcard__img" data-orig="' + c.img + '" role="button" tabindex="0" aria-label="放大查看原图">'
          + '<img src="' + D.ORIGINALS[c.img].src + '" alt="' + D.ORIGINALS[c.img].cap + '"></div>'
          + '<p class="kcard__cap">' + D.ORIGINALS[c.img].cap + ' · 点击放大</p>' : '';
        var group = p3Group(i);
        var read = !!S.p3Read[i];
        return '<article class="kcard' + (read ? ' is-read' : '') + '" data-i="' + i + '" data-group="' + group + '" style="--i:' + Math.min(i, 18) + '">'
          + '<button class="kcard__hd" type="button" aria-expanded="false"><span class="kcard__t">' + c.t + '</span>'
          + '<span class="kcard__x"><svg viewBox="0 0 24 24" width="14" height="14"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></span></button>'
          + '<div class="kcard__body"><div class="kcard__in"><div class="kcard__txt">' + c.b + img + '</div></div></div>'
          + '</article>';
      }).join('') + '</div>'
      + '<div class="p3__end">'
      +   '<button class="btn btn--primary" id="btnP3Next">继续</button>'
      + '</div>'
      + '<div class="ex__actions" style="justify-content:center;margin-top:clamp(12px,2vw,18px)">'
      +   '<button class="btn btn--quiet" id="btnNotes3">打开知识卡</button>'
      +   '<button class="btn btn--quiet" id="btnSite3">术语背诵 ↗</button>'
      +   '<button class="btn btn--quiet" data-goto="home">再种一颗</button>'
      + '</div>';
    $('#p3Inner').innerHTML = html;
    $$('.kcard__hd').forEach(function (h) {
      h.addEventListener('click', function () {
        var card = h.closest('.kcard');
        var idx = Number(card.dataset.i);
        var wasRead = !!S.p3Read[idx];
        var open = card.classList.toggle('is-open');
        h.setAttribute('aria-expanded', open ? 'true' : 'false');
        if (open) {
          S.p3Read[idx] = true;
          card.classList.add('is-read');
          var read = getReadCount();
          var topic = P3_TOPICS.filter(function (x) { return x.id === S.p3Filter; })[0];
          $('#p3ReadStatus').textContent = (S.p3Filter === 'all' ? '' : topic.label + ' · ') + '已展开 ' + read + ' / ' + total;
          $('#p3ReadFill').style.transform = 'scaleX(' + (read / total).toFixed(4) + ')';
          if (!wasRead && D.PART3[idx]) {
            logEvent('knowledge', D.PART3[idx].t, {
              screen: 'part3',
              sub: 'Part 3 · 知识卡',
              restore: function () { S.p3Filter = 'all'; },
              focus: (function (i) { return function () { focusP3Card(i); }; })(idx)
            });
          }
        }
      });
    });
    function applyP3Filter(id) {
      S.p3Filter = id;
      $$('.p3-filter', $('#p3Filters')).forEach(function (b) {
        var on = b.dataset.filter === id;
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      $$('.kcard', $('#p3Grid')).forEach(function (card) {
        card.classList.toggle('is-filtered', id !== 'all' && card.dataset.group !== id);
      });
      var topic = P3_TOPICS.filter(function (x) { return x.id === id; })[0];
      var visible = D.PART3.filter(function (_, i) { return topic.test(i); }).length;
      $('#p3ReadStatus').textContent = id === 'all'
        ? '已展开 ' + getReadCount() + ' / ' + total
        : topic.label + ' · ' + visible + ' 张';
    }
    applyP3Filter(S.p3Filter);
    $$('.p3-filter', $('#p3Filters')).forEach(function (b) {
      b.addEventListener('click', function () {
        applyP3Filter(b.dataset.filter);
      });
    });
    $('#btnP3Next').addEventListener('click', function () {
      if (window.PART4) { window.PART4.reset(); }
      go('p4intro');
    });
    $('#btnNotes3').addEventListener('click', openNotes);
    if ($('#btnSite3')) $('#btnSite3').addEventListener('click', openSite);
    hydrateTerms($('#p3Inner'), { auto: false });
  }

  /* ---------------- 对外接口（供 part4.js 使用） ---------------- */
  window.APP = {
    go: go,
    openModal: openModal,
    addCard: addCard,
    logEvent: logEvent,
    completeRound: completeRound,
    hydrate: function (root) { hydrateTerms(root, { auto: false }); },
    tip: tip,
    openNotes: openNotes,
    ORIGINALS: D.ORIGINALS,
    getCotyledon: function () { return S.cotyledon || '双子叶'; },
    getState: function () { return S; },
    getGarden: function () { return garden.slice(); },
    lifeRingSVG: function () { return lifeBigSVG(); }
  };

  /* ---------------- 启动 ---------------- */
  renderQ2();
  renderNotes();
  updateHud();
  syncChips();
  renderGarden();
  hydrateTerms(document.body, { auto: false });
  logEvent('page', pageLabel('home'), { screen: 'home' });

  /* 调试跳屏：?debug=q1 / ex-bean / part2 / part3 / p4intro */
  var dbg = new URLSearchParams(location.search).get('debug');
  if (dbg) {
    if (!new URLSearchParams(location.search).get('anim')) document.documentElement.classList.add('no-anim');
    /* 等 DOM 解析完（part4.js 也已执行）后再跳屏 */
    var runDebug = function () {
      if (dbg === 'q1') go('q1');
      else if (dbg === 'q1-picked') {
        S.picked.add('种皮'); S.picked.add('无胚乳'); S.picked.add('胚'); syncChips(); go('q1');
      } else if (dbg === 'q2') { S.endosperm = '无胚乳'; renderQ2(); go('q2'); }
      else if (dbg.indexOf('ex-') === 0) {
        S.endosperm = '无胚乳'; S.cotyledon = '双子叶'; S.combo = S.endosperm + '|' + S.cotyledon;
        if (dbg === 'ex-arrowhead') { S.endosperm = '无胚乳'; S.cotyledon = '单子叶'; S.combo = '无胚乳|单子叶'; }
        if (dbg === 'ex-castor') { S.endosperm = '有胚乳'; S.cotyledon = '双子叶'; S.combo = '有胚乳|双子叶'; }
        if (dbg === 'ex-wheat') { S.endosperm = '有胚乳'; S.cotyledon = '单子叶'; S.combo = '有胚乳|单子叶'; }
        go('example');
      } else if (dbg === 'p2') { S.p2.stage = 'conditions'; go('part2'); }
      else if (dbg === 'sd') { S.p2.stage = 'seedlingChoice'; go('part2'); }
      else if (dbg === 'sd-epi') { S.seedlingType = 'epigeal'; S.p2.stage = 'seedlingAnim'; go('part2'); }
      else if (dbg === 'sd-hypo') { S.seedlingType = 'hypogeal'; S.p2.stage = 'seedlingAnim'; go('part2'); }
      else if (dbg === 'p3') go('part3');
      else if (dbg === 'p4-primary') { S.cotyledon = '双子叶'; go('rootprimary'); }
      else if (dbg === 'p4-primary-mono') { S.cotyledon = '单子叶'; go('rootprimary'); }
      else if (dbg === 'p4-mat') go('rootmat');
      else if (dbg === 'p4-compare') go('rootcompare');
      else if (dbg === 'p4-secondary') go('secondary');
      else if (dbg === 'p4-cambium') go('cambium');
      else if (dbg === 'p4-phell') go('phellogen');
      else if (dbg === 'p4-lateral') go('laterals');
      else if (dbg === 'p4-microbe') go('microbes');
      else go(dbg);
    };
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', runDebug);
    } else {
      runDebug();
    }
  }
})();
