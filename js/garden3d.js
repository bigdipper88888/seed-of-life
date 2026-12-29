/* ============================================================
   独立 3D 花园｜Three.js / WebGL
   读取现有花园数据，按盆栽组合生成 3D 植物；可拖动旋转、缩放。
   ============================================================ */
(function () {
  'use strict';

  var T = window.THREE, A = window.APP;
  var STAGE = document.getElementById('garden3dStage');
  var PREVIEW = document.getElementById('home3dCanvas');
  var REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var MAX_SHOW = 24;
  var DPR_CAP = 2;

  if (!STAGE) {
    window.GARDEN3D = { render: function () {}, preview: function () {}, stop: function () {} };
    return;
  }

  function ui(id) { return document.getElementById(id); }
  var el = {
    count: ui('garden3dCount'),
    empty: ui('garden3dEmpty'),
    fallback: ui('garden3dFallback'),
    reset: ui('garden3dReset'),
    labels: ui('garden3dLabels'),
    bubbles: ui('garden3dBubbles'),
    fx: ui('garden3dFx'),
    tools: ui('garden3dTools'),
    hint: document.querySelector('.garden3d__hint')
  };
  var toolButtons = Array.prototype.slice.call(document.querySelectorAll('[data-garden-tool]'));

  function showFallback() {
    if (el.fallback) el.fallback.hidden = false;
    if (el.empty) el.empty.hidden = true;
    if (el.hint) el.hint.style.display = 'none';
    if (el.count) el.count.textContent = '3D 花园';
  }

  if (!T || !A || !A.getGarden) {
    showFallback();
    window.GARDEN3D = { render: showFallback, preview: function () {}, stop: function () {} };
    return;
  }

  var COMBOS = {
    '无胚乳|双子叶': { key: 'bean', name: '蚕豆' },
    '无胚乳|单子叶': { key: 'arrowhead', name: '慈姑' },
    '有胚乳|双子叶': { key: 'castor', name: '蓖麻' },
    '有胚乳|单子叶': { key: 'wheat', name: '小麦' }
  };

  var CHAT = {
    bean: {
      self: [
        '今天阳光不错，我要多晒一会儿。',
        '我的豆荚正在慢慢鼓起来。',
        '别看我个子不高，我的根可抓得很牢。',
        '叶子上挂着露珠，亮晶晶的。',
        '光合作用进行中，请勿打扰。',
        '风一来，我就想跟着摇两下。'
      ]
    },
    arrowhead: {
      self: [
        '我的叶子像小箭头，厉害吧？',
        '水边长大的孩子，不怕湿。',
        '我的块茎藏在土里，别踩到哦。',
        '风一吹，我的长叶柄就晃呀晃。',
        '有阳光的时候，我最精神。',
        '主人，今天也来看看我的新叶子吧。'
      ]
    },
    castor: {
      self: [
        '我个子高，先替你们挡挡风。',
        '我的叶子像手掌，能接住一大片阳光。',
        '红色的果子还没熟，先别摘呀。',
        '站得高，看得远，也晒得足。',
        '风大的时候，我得把根抓得更紧。',
        '我好像又长高了一点点。'
      ]
    },
    wheat: {
      self: [
        '我的麦穗越来越沉了。',
        '风来啦，大家一起摇一摇！',
        '别看我细，我可站得稳。',
        '成熟的颜色，是太阳给的。',
        '我们麦穗多了，沙沙声也多了。',
        '今天也要好好抽穗呀。'
      ]
    }
  };

  var CONVERSATIONS = [
    ['{neighbor}，你挡住我的阳光啦。', '那我往旁边挪一挪。'],
    ['风来啦，{neighbor}，我们一起站稳。', '好呀，我的根抓得可牢了。'],
    ['{neighbor}，你今天喝水了吗？', '喝了，土里凉凉的。'],
    ['{neighbor}，主人今天来看我们了。', '那我们精神一点，摇给他看！'],
    ['{neighbor}，你最近长高了吗？', '长了一点，叶子也多了。'],
    ['{neighbor}，你说光合作用难不难？', '不难，晒晒太阳就好。'],
    ['{neighbor}，我好像听见风的声音了。', '是呀，叶子都在沙沙响。'],
    ['{neighbor}，我们比赛谁先开花吧。', '好呀，不过我要先长壮一点。']
  ];

  var CARE_LINES = {
    water: {
      normal: [
        '咕嘟咕嘟，喝饱啦！',
        '谢谢，土里凉凉的。',
        '叶子都精神起来了。',
        '水分刚刚好，舒服！'
      ],
      warning: [
        '我已经喝饱啦，别浇太多，根会喘不过气的。',
        '水太多啦，土里都要积水了。'
      ]
    },
    fert: {
      normal: [
        '谢谢营养，我要长得更壮！',
        '肥料到了，叶子绿油油的。',
        '感觉浑身都有力气。',
        '营养刚刚好，我要继续长高。'
      ],
      warning: [
        '营养太多啦，薄肥勤施才好。',
        '我有点吃不消，慢慢来。'
      ]
    }
  };

  var state = {
    inited: false,
    running: false,
    raf: 0,
    last: 0,
    lastInteract: 0,
    mode: 'page',
    host: STAGE,
    scene: null,
    camera: null,
    renderer: null,
    plants: null,
    plantRoots: [],
    labels: [],
    sway: [],
    motes: null,
    world: null,
    sig: null,
    fit: { fov: 34, theta: 0.3, phi: 1.05, radius: 9.2, targetY: 1.0 },
    orbit: { theta: 0.3, phi: 1.05, radius: 9.2, targetY: 1.0 },
    pointers: new Map(),
    drag: false,
    dragMoved: false,
    downPoint: null,
    pinch: 0,
    userTouched: false,
    showLabels: true,
    tool: null,
    bubbles: [],
    timers: [],
    talkCount: 0,
    materials: {},
    geos: {}
  };

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function now() { return performance.now(); }

  function disposeLabel(label) {
    if (!label) return;
    if (label.material) {
      if (label.material.map) label.material.map.dispose();
      label.material.dispose();
    }
  }

  function init() {
    if (state.inited) return;

    try {
      state.scene = new T.Scene();
      state.camera = new T.PerspectiveCamera(34, 1, 0.1, 120);

      state.renderer = new T.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      });
      state.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, DPR_CAP));
      state.renderer.setClearColor(0x000000, 0);
      state.renderer.shadowMap.enabled = true;
      state.renderer.shadowMap.type = T.PCFSoftShadowMap;
      state.renderer.outputEncoding = T.sRGBEncoding;

      var canvas = state.renderer.domElement;
      canvas.setAttribute('aria-label', '可旋转的 3D 花园');
      canvas.setAttribute('role', 'img');
      canvas.tabIndex = 0;
      (state.host || STAGE).appendChild(canvas);

      var hemi = new T.HemisphereLight(0xfff7df, 0x617750, 0.64);
      state.scene.add(hemi);

      var sun = new T.DirectionalLight(0xfff3d4, 0.86);
      sun.position.set(5.5, 10, 6.5);
      sun.castShadow = true;
      sun.shadow.mapSize.set(1024, 1024);
      sun.shadow.camera.left = -6;
      sun.shadow.camera.right = 6;
      sun.shadow.camera.top = 6;
      sun.shadow.camera.bottom = -6;
      sun.shadow.camera.near = 0.5;
      sun.shadow.camera.far = 28;
      sun.shadow.bias = -0.0007;
      state.scene.add(sun);
      state.scene.add(sun.target);

      var fill = new T.DirectionalLight(0xbfd5ff, 0.14);
      fill.position.set(-7, 4, -5);
      state.scene.add(fill);

      createSharedResources();
      buildWorld();
      bindControls();

      state.inited = true;
      if (el.fallback) el.fallback.hidden = true;
    } catch (err) {
      showFallback();
    }
  }

  /* ---------------- 材质与几何 ---------------- */
  function createSharedResources() {
    var m = state.materials;
    m.pot = new T.MeshStandardMaterial({ color: 0xa85f3c, roughness: 0.86, metalness: 0 });
    m.potRim = new T.MeshStandardMaterial({ color: 0xc7865b, roughness: 0.82, metalness: 0 });
    m.soil = new T.MeshStandardMaterial({ color: 0x4b3827, roughness: 1, metalness: 0 });
    m.grass = new T.MeshStandardMaterial({ color: 0x76945a, roughness: 1, metalness: 0 });
    m.grassDark = new T.MeshStandardMaterial({ color: 0x5f7f4a, roughness: 1, metalness: 0 });
    m.earth = new T.MeshStandardMaterial({ color: 0x6f5036, roughness: 1, metalness: 0 });
    m.rock = new T.MeshStandardMaterial({ color: 0x77705f, roughness: 1, metalness: 0 });
    m.stem = new T.MeshStandardMaterial({ color: 0x54733b, roughness: 0.9, metalness: 0 });
    m.stemCastor = new T.MeshStandardMaterial({ color: 0x5b5038, roughness: 0.9, metalness: 0 });
    m.leafBean = new T.MeshStandardMaterial({ color: 0x64894f, roughness: 0.82, metalness: 0, side: T.DoubleSide });
    m.leafBean2 = new T.MeshStandardMaterial({ color: 0x759a5d, roughness: 0.82, metalness: 0, side: T.DoubleSide });
    m.leafArrow = new T.MeshStandardMaterial({ color: 0x548351, roughness: 0.86, metalness: 0, side: T.DoubleSide });
    m.leafCastor = new T.MeshStandardMaterial({ color: 0x477441, roughness: 0.86, metalness: 0, side: T.DoubleSide });
    m.leafCastor2 = new T.MeshStandardMaterial({ color: 0x568650, roughness: 0.86, metalness: 0, side: T.DoubleSide });
    m.leafWheat = new T.MeshStandardMaterial({ color: 0x809d54, roughness: 0.9, metalness: 0, side: T.DoubleSide });
    m.grain = new T.MeshStandardMaterial({ color: 0xc9a94f, roughness: 0.85, metalness: 0 });
    m.awn = new T.MeshStandardMaterial({ color: 0xb99743, roughness: 0.9, metalness: 0 });
    m.flower = new T.MeshStandardMaterial({ color: 0xf4efe0, roughness: 0.9, metalness: 0 });
    m.flowerYellow = new T.MeshStandardMaterial({ color: 0xe7c85e, roughness: 0.9, metalness: 0 });
    m.flowerCenter = new T.MeshStandardMaterial({ color: 0xc9983e, roughness: 0.9, metalness: 0 });
    m.seed = new T.MeshStandardMaterial({ color: 0x7f5a3a, roughness: 0.95, metalness: 0 });
    m.shadow = null;

    var g = state.geos;
    g.pot = new T.CylinderGeometry(0.42, 0.32, 0.55, 22, 1);
    g.potRim = new T.CylinderGeometry(0.49, 0.46, 0.11, 22, 1);
    g.soil = new T.CylinderGeometry(0.38, 0.38, 0.04, 22, 1);

    g.beanLeaf = makeLeafGeo(beanShape());
    g.arrowLeaf = makeLeafGeo(arrowShape());
    g.castorLeaflet = makeLeafGeo(castorLeafletShape());
    g.wheatLeaf = makeLeafGeo(wheatLeafShape());
    g.grain = new T.SphereGeometry(1, 12, 8);
    g.smallSphere = new T.SphereGeometry(1, 12, 8);
    g.stem = new T.CylinderGeometry(1, 1, 1, 8, 1);
    g.cone = new T.ConeGeometry(1, 1, 5, 1);
  }

  function makeLeafGeo(shape) {
    var geo = new T.ExtrudeGeometry(shape, {
      depth: 0.028,
      bevelEnabled: false,
      curveSegments: 10
    });
    geo.translate(0, 0, -0.014);
    geo.computeVertexNormals();
    return geo;
  }

  function beanShape() {
    var s = new T.Shape();
    s.moveTo(0, 0.04);
    s.bezierCurveTo(0.34, 0.18, 0.34, 0.62, 0, 1.02);
    s.bezierCurveTo(-0.34, 0.62, -0.34, 0.18, 0, 0.04);
    return s;
  }

  function arrowShape() {
    var s = new T.Shape();
    s.moveTo(0, 1.05);
    s.lineTo(0.38, 0.30);
    s.lineTo(0.17, 0.39);
    s.lineTo(0, 0.13);
    s.lineTo(-0.17, 0.39);
    s.lineTo(-0.38, 0.30);
    s.closePath();
    return s;
  }

  function castorLeafletShape() {
    var s = new T.Shape();
    s.moveTo(0, 0);
    s.bezierCurveTo(0.19, 0.19, 0.22, 0.63, 0, 1.05);
    s.bezierCurveTo(-0.22, 0.63, -0.19, 0.19, 0, 0);
    return s;
  }

  function wheatLeafShape() {
    var s = new T.Shape();
    s.moveTo(0, 0);
    s.bezierCurveTo(0.07, 0.25, 0.06, 0.76, 0, 1.18);
    s.bezierCurveTo(-0.06, 0.76, -0.07, 0.25, 0, 0);
    return s;
  }

  /* ---------------- 世界：浮岛、草地、阴影 ---------------- */
  function buildWorld() {
    var m = state.materials, g = state.geos;
    state.world = new T.Group();
    state.scene.add(state.world);

    var grassTop = new T.Mesh(new T.CylinderGeometry(3.8, 4.0, 0.22, 72, 1), m.grass);
    grassTop.position.y = -0.11;
    grassTop.receiveShadow = true;
    state.world.add(grassTop);

    var earth = new T.Mesh(new T.CylinderGeometry(4.0, 2.2, 1.05, 64, 1), m.earth);
    earth.position.y = -0.74;
    earth.castShadow = true;
    earth.receiveShadow = true;
    state.world.add(earth);

    var tip = new T.Mesh(new T.ConeGeometry(2.2, 1.25, 48, 1), m.rock);
    tip.rotation.x = Math.PI;
    tip.position.y = -1.9;
    tip.castShadow = true;
    state.world.add(tip);

    addSoftShadow();
    addGrassTufts();
    addFlowers();
    addMotes();
  }

  function addSoftShadow() {
    var c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    var ctx = c.getContext('2d');
    var grd = ctx.createRadialGradient(128, 128, 12, 128, 128, 124);
    grd.addColorStop(0, 'rgba(22,40,30,.34)');
    grd.addColorStop(0.55, 'rgba(22,40,30,.16)');
    grd.addColorStop(1, 'rgba(22,40,30,0)');
    ctx.fillStyle = grd;
    ctx.fillRect(0, 0, 256, 256);
    var tex = new T.CanvasTexture(c);
    tex.encoding = T.sRGBEncoding;
    var mat = new T.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, opacity: 0.9 });
    var plane = new T.Mesh(new T.PlaneGeometry(13, 13), mat);
    plane.rotation.x = -Math.PI / 2;
    plane.position.y = -2.75;
    state.world.add(plane);
  }

  function rnd(i) {
    var x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
    return x - Math.floor(x);
  }

  function addGrassTufts() {
    var g = state.geos, m = state.materials;
    var mat = new T.MeshStandardMaterial({ color: 0x62824d, roughness: 1, metalness: 0 });
    for (var i = 0; i < 120; i++) {
      var angle = rnd(i + 1) * Math.PI * 2;
      var radius = 2.95 + rnd(i + 11) * 0.8;
      var h = 0.12 + rnd(i + 21) * 0.2;
      var blade = new T.Mesh(g.cone, mat);
      blade.scale.set(0.024 + rnd(i + 31) * 0.018, h, 0.024);
      blade.position.set(Math.cos(angle) * radius, h / 2, Math.sin(angle) * radius);
      blade.rotation.z = (rnd(i + 41) - 0.5) * 0.45;
      blade.rotation.x = (rnd(i + 51) - 0.5) * 0.45;
      blade.castShadow = false;
      state.world.add(blade);
    }
  }

  function addFlowers() {
    var g = state.geos, m = state.materials;
    for (var i = 0; i < 30; i++) {
      var angle = rnd(i + 201) * Math.PI * 2;
      var radius = 2.85 + rnd(i + 211) * 0.95;
      var h = 0.14 + rnd(i + 221) * 0.16;
      var flower = new T.Group();
      var stem = new T.Mesh(new T.CylinderGeometry(0.009, 0.009, h, 5), m.stem);
      stem.position.y = h / 2;
      flower.add(stem);
      var head = new T.Mesh(g.smallSphere, i % 4 === 0 ? m.flowerYellow : m.flower);
      head.scale.set(0.03, 0.03, 0.03);
      head.position.y = h;
      flower.add(head);
      flower.position.set(Math.cos(angle) * radius, 0, Math.sin(angle) * radius);
      state.world.add(flower);
    }
  }

  function addMotes() {
    var geo = new T.BufferGeometry();
    var count = 90;
    var pos = new Float32Array(count * 3);
    for (var i = 0; i < count; i++) {
      pos[i * 3] = (rnd(i + 401) - 0.5) * 20;
      pos[i * 3 + 1] = 0.4 + rnd(i + 411) * 7.2;
      pos[i * 3 + 2] = (rnd(i + 421) - 0.5) * 18;
    }
    geo.setAttribute('position', new T.BufferAttribute(pos, 3));
    var mat = new T.PointsMaterial({
      color: 0xfff3c6,
      size: 0.038,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      sizeAttenuation: true
    });
    var pts = new T.Points(geo, mat);
    state.motes = pts;
    state.world.add(pts);
  }

  /* ---------------- 视角与控制 ---------------- */
  function computeFit() {
    var host = state.host || STAGE;
    var w = host.clientWidth || window.innerWidth;
    var h = host.clientHeight || window.innerHeight;
    var aspect = w / Math.max(1, h);
    var portrait = aspect < 0.86;
    var fov = portrait ? 52 : 34;
    var tan = Math.tan(fov * Math.PI / 360);
    var wantWidth = state.mode === 'preview'
      ? (portrait ? 8.6 : 9.7)
      : (portrait ? 9.2 : 10.8);
    var radius = wantWidth / (2 * tan * Math.max(0.05, aspect));
    radius = clamp(radius, portrait ? 12.5 : 7.8, portrait ? 24 : 13.5);
    return {
      fov: fov,
      aspect: aspect,
      portrait: portrait,
      theta: portrait ? -0.14 : 0.28,
      phi: portrait ? 1.04 : 1.07,
      radius: radius,
      targetY: portrait ? 1.2 : 1.0
    };
  }

  function applyFit(reset) {
    state.fit = computeFit();
    if (reset) {
      state.orbit.theta = state.fit.theta;
      state.orbit.phi = state.fit.phi;
      state.orbit.radius = state.fit.radius;
      state.orbit.targetY = state.fit.targetY;
      state.userTouched = false;
    }
    state.camera.fov = state.fit.fov;
    state.camera.aspect = state.fit.aspect;
    state.camera.updateProjectionMatrix();
  }

  function resize() {
    if (!state.renderer || !state.camera) return;
    var host = state.host || STAGE;
    var w = host.clientWidth || window.innerWidth;
    var h = host.clientHeight || window.innerHeight;
    if (!w || !h) return;
    state.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, DPR_CAP));
    state.renderer.setSize(w, h, true);
    if (state.fit) {
      state.camera.fov = state.fit.fov;
      state.camera.aspect = w / h;
      state.camera.updateProjectionMatrix();
    }
  }

  function mountHost(host) {
    if (!state.renderer || !host) return;
    var canvas = state.renderer.domElement;
    if (canvas.parentNode !== host) host.appendChild(canvas);
  }

  function applyLabelVisibility() {
    var visible = state.mode === 'page' && state.showLabels;
    state.labels.forEach(function (label) {
      if (label) label.visible = visible;
    });
  }

  function updateToolUI() {
    toolButtons.forEach(function (btn) {
      var on = btn.dataset.gardenTool === state.tool;
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (state.renderer) {
      state.renderer.domElement.style.cursor = state.tool ? 'crosshair' : '';
    }
    if (el.hint) {
      if (state.tool === 'water') {
        el.hint.innerHTML = '<span>点击植物浇水</span><i></i><span>再点“浇水”退出</span>';
      } else if (state.tool === 'fert') {
        el.hint.innerHTML = '<span>点击植物施肥</span><i></i><span>再点“施肥”退出</span>';
      } else {
        el.hint.innerHTML = '<span>拖动旋转</span><i></i><span>缩放</span><i></i><span>点击植物说话</span><i></i><span>双击复位</span>';
      }
    }
  }

  function setTool(tool) {
    state.tool = state.tool === tool ? null : tool;
    updateToolUI();
  }

  function resetTool() {
    state.tool = null;
    updateToolUI();
  }

  function updateCamera() {
    var o = state.orbit;
    var r = o.radius;
    var sp = Math.sin(o.phi);
    state.camera.position.set(
      Math.sin(o.theta) * sp * r,
      o.targetY + Math.cos(o.phi) * r,
      Math.cos(o.theta) * sp * r
    );
    state.camera.lookAt(0, o.targetY, 0);
  }

  function resetView() {
    applyFit(true);
    updateCamera();
  }

  function bindControls() {
    var canvas = state.renderer.domElement;
    canvas.addEventListener('pointerdown', function (e) {
      canvas.setPointerCapture(e.pointerId);
      state.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      state.drag = state.pointers.size === 1;
      state.dragMoved = false;
      state.downPoint = { x: e.clientX, y: e.clientY };
      if (state.pointers.size === 2) {
        state.pinch = pinchDistance();
        state.drag = false;
      }
      state.lastInteract = now();
      state.userTouched = true;
      e.preventDefault();
    });

    canvas.addEventListener('pointermove', function (e) {
      var p = state.pointers.get(e.pointerId);
      if (!p) return;
      var dx = e.clientX - p.x, dy = e.clientY - p.y;
      p.x = e.clientX; p.y = e.clientY;
      if (state.downPoint && Math.hypot(e.clientX - state.downPoint.x, e.clientY - state.downPoint.y) > 6) {
        state.dragMoved = true;
      }
      if (state.pointers.size === 1 && state.drag) {
        state.orbit.theta -= dx * 0.0052;
        state.orbit.phi = clamp(state.orbit.phi - dy * 0.0042, 0.54, 1.47);
      } else if (state.pointers.size === 2) {
        var d = pinchDistance();
        if (state.pinch > 0 && d > 0) {
          state.orbit.radius = clamp(state.orbit.radius * (state.pinch / d), state.fit.radius * 0.6, state.fit.radius * 1.9);
        }
        state.pinch = d;
      }
      state.lastInteract = now();
      state.userTouched = true;
      updateCamera();
    });

    function endPointer(e) {
      state.pointers.delete(e.pointerId);
      if (state.pointers.size < 2) state.pinch = 0;
      state.drag = state.pointers.size === 1;
      state.lastInteract = now();
    }
    canvas.addEventListener('pointerup', function (e) {
      var wasSingle = state.pointers.size === 1;
      var clicked = wasSingle && !state.dragMoved;
      endPointer(e);
      if (clicked) pickPlant(e.clientX, e.clientY);
    });
    canvas.addEventListener('pointercancel', endPointer);
    canvas.addEventListener('lostpointercapture', endPointer);

    canvas.addEventListener('wheel', function (e) {
      e.preventDefault();
      var k = e.deltaY > 0 ? 1 : -1;
      var step = Math.max(0.18, state.orbit.radius * 0.065);
      state.orbit.radius = clamp(state.orbit.radius + k * step, state.fit.radius * 0.6, state.fit.radius * 1.9);
      state.lastInteract = now();
      state.userTouched = true;
      updateCamera();
    }, { passive: false });

    canvas.addEventListener('dblclick', function (e) {
      e.preventDefault();
      resetView();
    });

    window.addEventListener('resize', function () {
      if (!state.inited) return;
      var hadTouch = state.userTouched;
      state.fit = computeFit();
      if (!hadTouch) {
        state.orbit.theta = state.fit.theta;
        state.orbit.phi = state.fit.phi;
        state.orbit.radius = state.fit.radius;
        state.orbit.targetY = state.fit.targetY;
      }
      resize();
      updateCamera();
    });

    if (el.reset) {
      el.reset.addEventListener('click', function () {
        resetView();
      });
    }
    if (el.labels) {
      el.labels.addEventListener('click', function () {
        state.showLabels = !state.showLabels;
        applyLabelVisibility();
        updateLabelsButton();
      });
    }
    toolButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        setTool(btn.dataset.gardenTool);
      });
    });
  }

  function pinchDistance() {
    var pts = Array.from(state.pointers.values());
    if (pts.length < 2) return 0;
    return Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
  }

  /* ---------------- 盆栽模型 ---------------- */
  function makeStem(radius, height, mat, taper) {
    var m = new T.Mesh(
      new T.CylinderGeometry(radius * (taper || 0.82), radius, height, 8, 1),
      mat
    );
    m.position.y = height / 2;
    m.castShadow = true;
    m.receiveShadow = true;
    return m;
  }

  function addLeaf(parent, geo, mat, y, angle, length, tilt) {
    var holder = new T.Group();
    holder.position.y = y;
    holder.rotation.y = angle;
    var leaf = new T.Mesh(geo, mat);
    leaf.scale.setScalar(length);
    leaf.rotation.x = -Math.PI / 2 + (tilt || 0);
    leaf.castShadow = true;
    leaf.receiveShadow = true;
    holder.add(leaf);
    parent.add(holder);
    return leaf;
  }

  function createPot() {
    var g = state.geos, m = state.materials;
    var pot = new T.Group();
    var body = new T.Mesh(g.pot, m.pot);
    body.position.y = 0.275;
    body.castShadow = true;
    body.receiveShadow = true;
    pot.add(body);
    var rim = new T.Mesh(g.potRim, m.potRim);
    rim.position.y = 0.55;
    rim.castShadow = true;
    rim.receiveShadow = true;
    pot.add(rim);
    var soil = new T.Mesh(g.soil, m.soil);
    soil.position.y = 0.605;
    soil.receiveShadow = true;
    pot.add(soil);
    return pot;
  }

  function palmLeaf(scale) {
    var g = new T.Group();
    var m = state.materials;
    var angles = [-1.12, -0.58, 0, 0.58, 1.12];
    angles.forEach(function (a, i) {
      var holder = new T.Group();
      holder.rotation.y = a;
      var leaf = new T.Mesh(state.geos.castorLeaflet, i % 2 ? m.leafCastor : m.leafCastor2);
      leaf.scale.setScalar((i === 2 ? 0.98 : 0.84) * (scale || 1));
      leaf.rotation.x = -Math.PI / 2 + 0.12;
      leaf.castShadow = true;
      holder.add(leaf);
      g.add(holder);
    });
    return g;
  }

  function createEar() {
    var g = new T.Group();
    var m = state.materials;
    var axis = new T.Mesh(new T.CylinderGeometry(0.012, 0.012, 0.42, 5), m.stem);
    axis.position.y = 0.21;
    g.add(axis);
    for (var i = 0; i < 9; i++) {
      var grain = new T.Mesh(state.geos.grain, m.grain);
      grain.scale.set(0.06, 0.12, 0.06);
      grain.position.set((i % 2 ? 0.052 : -0.052), 0.08 + i * 0.043, (i % 3 - 1) * 0.016);
      grain.rotation.z = i % 2 ? -0.38 : 0.38;
      grain.castShadow = true;
      g.add(grain);
    }
    for (var k = 0; k < 4; k++) {
      var awn = new T.Mesh(new T.CylinderGeometry(0.006, 0.006, 0.46, 4), m.awn);
      awn.position.set((k - 1.5) * 0.028, 0.5, (k % 2 - 0.5) * 0.025);
      awn.rotation.z = (k - 1.5) * 0.12;
      g.add(awn);
    }
    return g;
  }

  function createBeanPlant() {
    var g = new T.Group();
    var m = state.materials;
    g.add(makeStem(0.045, 1.22, m.stem, 0.72));
    var levels = [0.34, 0.57, 0.8, 1.03];
    levels.forEach(function (y, i) {
      var a = 0.4 + i * 0.7;
      addLeaf(g, state.geos.beanLeaf, i % 2 ? m.leafBean : m.leafBean2, y, a, 0.55, 0.18);
      addLeaf(g, state.geos.beanLeaf, i % 2 ? m.leafBean : m.leafBean2, y - 0.04, a + Math.PI, 0.5, 0.22);
    });
    addLeaf(g, state.geos.beanLeaf, m.leafBean2, 1.16, 0.9, 0.34, 0.46);
    addLeaf(g, state.geos.beanLeaf, m.leafBean2, 1.16, 3.9, 0.32, 0.46);
    for (var f = 0; f < 3; f++) {
      var flower = new T.Mesh(state.geos.smallSphere, m.flower);
      flower.scale.set(0.045, 0.04, 0.045);
      flower.position.set(Math.cos(f * 2.1) * 0.15, 0.83 + f * 0.07, Math.sin(f * 2.1) * 0.15);
      g.add(flower);
    }
    return g;
  }

  function createArrowheadPlant() {
    var g = new T.Group();
    var m = state.materials;
    for (var i = 0; i < 6; i++) {
      var angle = i * Math.PI * 2 / 6 + 0.3;
      var h = 1.05 + (i % 2) * 0.34;
      var holder = new T.Group();
      holder.rotation.y = angle;
      holder.rotation.z = -(0.16 + (i % 3) * 0.09);
      var stem = makeStem(0.026, h, m.stem, 0.7);
      holder.add(stem);
      var leaf = new T.Mesh(state.geos.arrowLeaf, i % 2 ? m.leafArrow : m.leafCastor2);
      leaf.scale.setScalar(0.5);
      leaf.rotation.x = -Math.PI / 2 + 0.22;
      leaf.position.y = h;
      leaf.castShadow = true;
      holder.add(leaf);
      g.add(holder);
    }
    var bud = new T.Mesh(state.geos.smallSphere, m.flower);
    bud.scale.set(0.04, 0.05, 0.04);
    bud.position.set(0, 1.5, 0);
    g.add(bud);
    return g;
  }

  function createCastorPlant() {
    var g = new T.Group();
    var m = state.materials;
    g.add(makeStem(0.06, 1.72, m.stemCastor, 0.7));
    var levels = [0.46, 0.85, 1.22, 1.5];
    levels.forEach(function (y, i) {
      var leaf = palmLeaf(1.04 - i * 0.09);
      leaf.position.y = y;
      leaf.rotation.y = i * 1.25 + 0.4;
      leaf.rotation.z = 0.08;
      g.add(leaf);
    });
    // 蓖麻的红色小果
    for (var f = 0; f < 3; f++) {
      var pod = new T.Mesh(new T.SphereGeometry(0.075, 10, 8), m.grain);
      pod.material = new T.MeshStandardMaterial({ color: 0x9a5d45, roughness: 0.9 });
      pod.position.set(Math.cos(f * 2.3) * 0.18, 0.7 + f * 0.12, Math.sin(f * 2.3) * 0.18);
      g.add(pod);
    }
    return g;
  }

  function createWheatPlant() {
    var g = new T.Group();
    var m = state.materials;
    for (var i = 0; i < 7; i++) {
      var angle = i * 2.399;
      var radius = i === 0 ? 0 : 0.14 + (i % 2) * 0.12;
      var h = 1.0 + (i % 3) * 0.17;
      var stem = new T.Mesh(new T.CylinderGeometry(0.012, 0.018, h, 5), m.stem);
      stem.position.set(Math.cos(angle) * radius, h / 2, Math.sin(angle) * radius);
      stem.rotation.z = Math.cos(angle) * 0.08;
      stem.rotation.x = Math.sin(angle) * 0.08;
      stem.castShadow = true;
      g.add(stem);
      var ear = createEar();
      ear.position.set(Math.cos(angle) * radius + Math.sin(stem.rotation.z) * h * 0.5, h, Math.sin(angle) * radius);
      ear.rotation.z = stem.rotation.z * 1.2;
      g.add(ear);
      if (i % 2 === 0) {
        addLeaf(g, state.geos.wheatLeaf, m.leafWheat, 0.18 + (i % 3) * 0.12, angle + 0.8, 0.72, 0.76);
      }
    }
    return g;
  }

  function createPlant(entry, x, z, index) {
    var info = COMBOS[entry.combo] || COMBOS['无胚乳|双子叶'];
    var holder = new T.Group();
    holder.position.set(x, 0, z);
    holder.userData.plantIndex = index;
    holder.userData.plantName = info.name;
    holder.userData.plantType = info.key;
    holder.userData.combo = entry.combo;
    holder.userData.speechY = 2.45;
    var pot = createPot();
    holder.add(pot);

    var model;
    if (info.key === 'arrowhead') model = createArrowheadPlant();
    else if (info.key === 'castor') model = createCastorPlant();
    else if (info.key === 'wheat') model = createWheatPlant();
    else model = createBeanPlant();

    model.position.y = 0.61;
    model.rotation.y = (index * 1.37) % (Math.PI * 2) * 0.25;
    holder.add(model);

    state.sway.push({
      group: model,
      root: holder,
      baseY: model.position.y,
      phase: index * 1.73 + 0.4,
      amp: info.key === 'wheat' ? 0.042 : (info.key === 'castor' ? 0.028 : 0.03)
    });

    var label = createLabel(index + 1, info.name);
    if (label) {
      label.position.y = 2.12;
      holder.add(label);
      state.labels.push(label);
    }
    return holder;
  }

  function clearBubbles() {
    if (el.bubbles) {
      while (el.bubbles.firstChild) el.bubbles.removeChild(el.bubbles.firstChild);
    }
    state.bubbles = [];
    state.timers.forEach(function (t) { clearTimeout(t); });
    state.timers = [];
  }

  function addBubble(root, text, kind, otherName, lift) {
    if (!el.bubbles || !root) return;
    var b = document.createElement('div');
    b.className = 'garden3d__bubble' + (kind === 'reply' ? ' is-reply' : '') + (kind === 'water' ? ' is-water' : '') + (kind === 'fert' ? ' is-fert' : '');
    b.dataset.type = root.userData.plantType || 'bean';
    var k = document.createElement('span');
    k.className = 'garden3d__bubble-k';
    if (kind === 'self') k.textContent = root.userData.plantName + ' · 自言自语';
    else if (kind === 'water') k.textContent = root.userData.plantName + ' · 浇水';
    else if (kind === 'fert') k.textContent = root.userData.plantName + ' · 施肥';
    else if (kind === 'reply') k.textContent = root.userData.plantName + ' ↪ ' + otherName;
    else k.textContent = root.userData.plantName + ' → ' + otherName;
    var p = document.createElement('p');
    p.textContent = text;
    b.appendChild(k);
    b.appendChild(p);
    el.bubbles.appendChild(b);
    state.bubbles.push({
      el: b,
      root: root,
      y: (root.userData.speechY || 2.45) + (lift || 0),
      expires: now() + 6800,
      born: now()
    });
    while (state.bubbles.length > 6) {
      var old = state.bubbles.shift();
      if (old && old.el && old.el.parentNode) old.el.parentNode.removeChild(old.el);
    }
  }

  function updateBubbles() {
    if (!el.bubbles || !state.bubbles.length) return;
    var host = state.host || STAGE;
    var w = host.clientWidth || window.innerWidth;
    var h = host.clientHeight || window.innerHeight;
    var v = new T.Vector3();
    var nowMs = now();
    for (var i = state.bubbles.length - 1; i >= 0; i--) {
      var b = state.bubbles[i];
      if (b.expires <= nowMs) {
        if (b.el.parentNode) b.el.parentNode.removeChild(b.el);
        state.bubbles.splice(i, 1);
        continue;
      }
      v.set(b.root.position.x, b.y, b.root.position.z).project(state.camera);
      if (v.z < -1 || v.z > 1) {
        b.el.style.visibility = 'hidden';
        continue;
      }
      b.el.style.visibility = '';
      b.el.style.left = ((v.x * 0.5 + 0.5) * w) + 'px';
      b.el.style.top = ((-v.y * 0.5 + 0.5) * h) + 'px';
    }
  }

  function nearestNeighbor(root) {
    var best = null, min = 99;
    state.plantRoots.forEach(function (other) {
      if (!other || other === root) return;
      var dx = other.position.x - root.position.x;
      var dz = other.position.z - root.position.z;
      var d = Math.sqrt(dx * dx + dz * dz);
      if (d < min) { min = d; best = other; }
    });
    return best && min < 2.15 ? best : null;
  }

  function pickPlant(clientX, clientY) {
    if (state.mode !== 'page' || !state.plantRoots.length) return;
    var rect = state.renderer.domElement.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    var nx = ((clientX - rect.left) / rect.width) * 2 - 1;
    var ny = -((clientY - rect.top) / rect.height) * 2 + 1;
    var ray = new T.Raycaster();
    ray.setFromCamera(new T.Vector2(nx, ny), state.camera);
    var hits = ray.intersectObjects(state.plantRoots, true);
    if (!hits.length) return;
    var obj = hits[0].object;
    while (obj && obj.userData && obj.userData.plantIndex === undefined) obj = obj.parent;
    if (!obj) return;
    if (state.tool === 'water' || state.tool === 'fert') applyCare(obj, state.tool);
    else triggerSpeech(obj);
  }

  function applyCare(root, type) {
    clearBubbles();
    var u = root.userData;
    var prop = type === 'water' ? 'waterCount' : 'fertCount';
    var count = (u[prop] || 0) + 1;
    u[prop] = count;
    var book = CARE_LINES[type] || CARE_LINES.water;
    var pool = count >= 3 ? book.warning : book.normal;
    var line = pool[Math.floor(Math.random() * pool.length)];
    addBubble(root, line, type);
    spawnCareFx(root, type);
    u.careAt = now();
    u.careType = type;
  }

  function projectPoint(root, y) {
    var host = state.host || STAGE;
    var v = new T.Vector3(root.position.x, y, root.position.z).project(state.camera);
    return {
      x: (v.x * 0.5 + 0.5) * host.clientWidth,
      y: (-v.y * 0.5 + 0.5) * host.clientHeight,
      z: v.z
    };
  }

  function spawnCareFx(root, type) {
    if (!el.fx) return;
    var pos = projectPoint(root, type === 'water' ? 0.78 : 1.05);
    if (pos.z < -1 || pos.z > 1) return;
    var wrap = document.createElement('div');
    wrap.className = 'garden3d__fx-item';
    wrap.style.left = pos.x + 'px';
    wrap.style.top = pos.y + 'px';
    var i, node;
    if (type === 'water') {
      node = document.createElement('span');
      node.className = 'garden3d__ripple';
      wrap.appendChild(node);
      for (i = 0; i < 10; i++) {
        node = document.createElement('span');
        node.className = 'garden3d__drop';
        node.style.setProperty('--x', ((Math.random() * 80) - 40).toFixed(1) + 'px');
        node.style.setProperty('--d', (Math.random() * 0.32).toFixed(2) + 's');
        wrap.appendChild(node);
      }
    } else {
      for (i = 0; i < 18; i++) {
        node = document.createElement('span');
        node.className = 'garden3d__spark';
        node.style.setProperty('--x', ((Math.random() * 86) - 43).toFixed(1) + 'px');
        node.style.setProperty('--y', ((Math.random() * 22) - 11).toFixed(1) + 'px');
        node.style.setProperty('--dx', ((Math.random() * 70) - 35).toFixed(1) + 'px');
        node.style.setProperty('--dy', (-(30 + Math.random() * 55)).toFixed(1) + 'px');
        node.style.setProperty('--d', (Math.random() * 0.34).toFixed(2) + 's');
        wrap.appendChild(node);
      }
    }
    el.fx.appendChild(wrap);
    setTimeout(function () {
      if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
    }, 1700);
  }

  function triggerSpeech(root) {
    clearBubbles();
    var type = root.userData.plantType || 'bean';
    var lines = CHAT[type] || CHAT.bean;
    var neighbor = nearestNeighbor(root);
    var doTalk = !!neighbor && (state.talkCount % 2 === 1);
    state.talkCount++;

    if (!doTalk) {
      var selfLine = lines.self[Math.floor(Math.random() * lines.self.length)];
      addBubble(root, selfLine, 'self');
      return;
    }

    var pair = CONVERSATIONS[Math.floor(Math.random() * CONVERSATIONS.length)];
    var said = pair[0].replace(/\{neighbor\}/g, neighbor.userData.plantName);
    addBubble(root, said, 'say', neighbor.userData.plantName, 0.26);
    var timer = setTimeout(function () {
      if (!state.running || state.mode !== 'page' || document.body.dataset.screen !== 'garden3d') return;
      if (state.plantRoots.indexOf(neighbor) < 0) return;
      addBubble(neighbor, pair[1], 'reply', root.userData.plantName, -0.06);
    }, 1200);
    state.timers.push(timer);
  }

  function createLabel(number, name) {
    var canvas = document.createElement('canvas');
    canvas.width = 320; canvas.height = 76;
    var ctx = canvas.getContext('2d');
    var text = String(number).padStart(2, '0') + '  ' + name;
    ctx.clearRect(0, 0, 320, 76);
    ctx.font = '600 32px "PingFang SC","Microsoft YaHei","Noto Sans SC",sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    var w = Math.min(300, ctx.measureText(text).width + 54);
    var x = (320 - w) / 2, y = 13, h = 50, r = 25;
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
    ctx.fillStyle = 'rgba(252,248,236,.94)';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(44,74,54,.2)';
    ctx.stroke();
    ctx.fillStyle = '#2C4A36';
    ctx.fillText(text, 160, 39);

    var tex = new T.CanvasTexture(canvas);
    tex.encoding = T.sRGBEncoding;
    tex.minFilter = T.LinearFilter;
    var mat = new T.SpriteMaterial({
      map: tex,
      transparent: true,
      depthTest: false,
      depthWrite: false
    });
    var sprite = new T.Sprite(mat);
    sprite.scale.set(0.92, 0.218, 1);
    sprite.renderOrder = 20;
    sprite.visible = state.mode === 'page' && state.showLabels;
    return sprite;
  }

  function updateLabelsButton() {
    if (!el.labels) return;
    el.labels.classList.toggle('is-on', state.showLabels);
    el.labels.setAttribute('aria-pressed', state.showLabels ? 'true' : 'false');
    el.labels.textContent = state.showLabels ? '隐藏名称' : '显示名称';
  }

  function layoutPositions(n) {
    var rows = n <= 6 ? 1 : Math.ceil(n / 6);
    var perRow = Math.ceil(n / rows);
    var spacing = perRow <= 4 ? 1.35 : 1.08;
    var rowSpacing = 1.18;
    var positions = [];
    var idx = 0;
    for (var r = 0; r < rows; r++) {
      var count = Math.min(perRow, n - idx);
      var z = (r - (rows - 1) / 2) * rowSpacing;
      for (var c = 0; c < count; c++) {
        positions.push({ x: (c - (count - 1) / 2) * spacing, z: z });
        idx++;
      }
    }
    return positions;
  }

  function syncGarden() {
    var all = A.getGarden();
    if (!Array.isArray(all)) all = [];
    var total = all.length;
    var offset = Math.max(0, total - MAX_SHOW);
    var items = all.slice(offset);
    var sig = total + '|' + items.map(function (x) { return x.combo + '@' + x.at; }).join(',');

    if (el.count) {
      el.count.textContent = '共 ' + total + ' 盆' + (total > MAX_SHOW ? ' · 展示最近 ' + MAX_SHOW + ' 盆' : '');
    }
    if (el.empty) el.empty.hidden = total !== 0;
    if (el.labels) el.labels.hidden = total === 0;
    if (el.tools) el.tools.hidden = total === 0;

    if (state.sig === sig && state.plants) {
      updateLabelsButton();
      return;
    }
    state.sig = sig;
    state.showLabels = items.length > 0 && items.length <= 8;
    updateLabelsButton();
    clearBubbles();

    if (state.plants) {
      state.scene.remove(state.plants);
      if (state.plants.traverse) {
        state.plants.traverse(function (obj) {
          if (obj.isMesh && obj.geometry && obj.userData.ownedGeo) {
            obj.geometry.dispose();
          }
        });
      }
    }
    state.labels.forEach(disposeLabel);
    state.labels = [];
    state.sway = [];
    state.plantRoots = [];

    state.plants = new T.Group();
    state.scene.add(state.plants);

    if (!items.length) {
      applyLabelVisibility();
      return;
    }

    var pos = layoutPositions(items.length);
    items.forEach(function (entry, i) {
      var p = pos[i];
      var root = createPlant(entry, p.x, p.z, offset + i, total);
      state.plants.add(root);
      state.plantRoots.push(root);
    });
    applyLabelVisibility();
  }

  /* ---------------- 主循环 ---------------- */
  function loop(ts) {
    if (!state.running) return;
    var scr = document.body.dataset.screen;
    if (state.mode === 'preview') {
      if (scr !== 'home' && scr !== 'finale') {
        state.running = false;
        state.raf = 0;
        return;
      }
    } else if (scr !== 'garden3d') {
      state.running = false;
      state.raf = 0;
      return;
    }
    state.raf = requestAnimationFrame(loop);
    var t = ts * 0.001;
    var dt = Math.min(0.05, Math.max(0.001, (ts - state.last) / 1000));
    state.last = ts;

    if (!REDUCED && !state.pointers.size && now() - state.lastInteract > 4200) {
      state.orbit.theta += dt * (state.mode === 'preview' ? 0.018 : 0.036);
    }

    if (!REDUCED) {
      var gust = 0.55 + 0.3 * Math.sin(t * 0.63) + 0.18 * Math.sin(t * 1.31 + 0.7) + 0.1 * Math.sin(t * 2.2 + 1.6);
      for (var i = 0; i < state.sway.length; i++) {
        var s = state.sway[i];
        s.group.rotation.z = Math.sin(t * 1.12 + s.phase) * s.amp * (0.55 + gust) + gust * 0.009;
        s.group.rotation.x = Math.sin(t * 0.86 + s.phase * 1.4) * s.amp * 0.62 * (0.5 + gust);
        if (s.root && s.root.userData.careAt) {
          var ck = (now() - s.root.userData.careAt) / 880;
          if (ck < 1) {
            var wave = Math.sin(ck * Math.PI * 5) * (1 - ck);
            s.group.rotation.z += wave * (s.root.userData.careType === 'fert' ? 0.058 : 0.042);
            s.group.position.y = s.baseY + Math.sin(ck * Math.PI) * (s.root.userData.careType === 'fert' ? 0.058 : 0.034);
          } else {
            s.root.userData.careAt = 0;
            s.group.position.y = s.baseY;
          }
        }
      }
      if (state.motes) {
        state.motes.rotation.y = t * 0.03 + gust * 0.03;
        state.motes.position.y = Math.sin(t * 0.35) * 0.12;
      }
    }

    updateCamera();
    updateBubbles();
    state.renderer.render(state.scene, state.camera);
  }

  function showHost(mode, host) {
    state.mode = mode;
    state.host = host || STAGE;
    if (!state.inited) init();
    if (!state.renderer) return false;
    mountHost(state.host);
    if (mode === 'preview') clearBubbles();
    resetTool();
    return true;
  }

  function render() {
    if (!showHost('page', STAGE)) return;
    applyFit(true);
    resize();
    syncGarden();
    applyLabelVisibility();
    state.running = true;
    state.last = now();
    state.lastInteract = now();
    if (!state.raf) state.raf = requestAnimationFrame(loop);
    updateCamera();
  }

  function preview(host) {
    var target = host || PREVIEW;
    if (!target) return;
    if (!showHost('preview', target)) return;
    applyFit(true);
    resize();
    syncGarden();
    applyLabelVisibility();
    state.running = true;
    state.last = now();
    state.lastInteract = now();
    if (!state.raf) state.raf = requestAnimationFrame(loop);
    updateCamera();
  }

  function stop() {
    state.running = false;
    if (state.raf) {
      cancelAnimationFrame(state.raf);
      state.raf = 0;
    }
    if (state.pointers && state.pointers.size) {
      state.pointers.clear();
      state.drag = false;
      state.pinch = 0;
    }
    clearBubbles();
    resetTool();
    if (el.fx) el.fx.innerHTML = '';
  }

  window.GARDEN3D = { render: render, preview: preview, stop: stop };

  if (A.getState && A.getState().screen === 'home') preview();
})();
