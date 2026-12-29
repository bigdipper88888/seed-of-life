/* ============================================================
   Part 6：营养器官 · 叶
   叶的主要功能 → 叶的形态 → 叶的发育 → 叶片结构 → 裸子植物叶片
   ============================================================ */
(function (global) {
  'use strict';

  var A = global.APP, D = global.DATA;
  var O = A.ORIGINALS || D.ORIGINALS;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- 叶的内容数据 ---------------- */
  var LEAF_FUNCS = [
    { t: '光合作用', b: '光合作用主要发生在叶肉细胞中：叶绿体利用光能把二氧化碳和水合成有机物，并释放氧气。' },
    { t: '蒸腾作用', b: '蒸腾作用是水分以水蒸气形式通过气孔散失；它能促进水和无机盐的吸收与运输，并帮助植物散热。' }
  ];

  var LEAF_ARRANGE = [
    { t: '互生', b: '每个节上只生一片叶。' },
    { t: '对生', b: '每个节上生两片叶，相对排列。' },
    { t: '轮生', b: '每个节上生三片或三片以上的叶，呈轮状排列。' },
    { t: '簇生', b: '多个叶簇生在短枝上。' },
    { t: '单叶', b: '一个叶柄上只生一个叶片，叶片与叶柄之间不具关节。' },
    { t: '复叶', b: '一个叶柄上生两个或两个以上小叶，小叶着生在叶轴上。' }
  ];

  var LEAF_MORPH_DICOT = [
    { t: '叶片', b: '叶的主要部分，是光合作用的主要场所。' },
    { t: '叶柄', b: '叶基部的轴状结构，将叶片连接至茎，具有支持和疏导作用。' },
    { t: '托叶', b: '叶柄基部两端的附属物，成对存在，较小，早落；用于保护幼叶和腋芽。' }
  ];

  var LEAF_MORPH_MONOCOT = [
    { t: '叶鞘', b: '位于节周围，保护腋芽和居间分生组织，具有疏导、支持作用。' },
    { t: '叶片', b: '条形，平行脉，主脉粗。' },
    { t: '叶舌', b: '叶片腹面的膜状突起物，防止雨水、灰尘、昆虫等异物进入叶鞘。' }
  ];

  var LEAF_DEV = [
    { t: '叶原基', b: '叶原基起源于茎顶端生长锥；形式为外起源（原套表层）；发育方式：平周分裂 → 叶原基 → 幼叶。' },
    { t: '发育顺序', b: '托叶 → 叶片 → 叶柄。' },
    { t: '生物学意义', b: '托叶先生长，保护腋芽；叶柄最后生长，完成叶镶嵌现象，方便植物适应环境。' },
    { t: '顶端生长', b: '幼叶迅速伸长，轴性生长阶段。' },
    { t: '居间生长', b: '幼叶展开后，叶片各处细胞继续分裂、分化。' },
    { t: '边缘生长', b: '分裂最活跃的部位是叶尖和叶缘。' }
  ];

  var LEAF_STRUCT_DICOT = [
    { t: '表皮', b: '表皮（含角质层）有上表皮和下表皮，细胞形状不规则。' },
    { t: '气孔器', b: '气孔器由肾形保卫细胞和气孔组成。' },
    { t: '上下表皮判断', b: '下表皮气孔器更多（防止过度蒸腾）；海绵组织靠近下表皮，栅栏组织靠近上表皮；维管束中木质部靠近上表皮，韧皮部靠近下表皮（单子叶也适用）。' },
    { t: '叶肉', b: '叶肉分化为栅栏组织和海绵组织：栅栏组织为一层长柱状细胞，排列紧密，富含叶绿体，靠近上表皮；海绵组织为多层形状不规则的细胞，排列松散，叶绿体含量少，靠近下表皮。具有海绵组织和栅栏组织分化的叶片称为异面叶。' },
    { t: '叶脉', b: '叶脉为网状脉。主脉和大侧脉中，木质部靠近上表皮，韧皮部靠近下表皮；形成层在很短时间内存在，几乎不分裂。继续分级，各级叶脉越来越细：束中形成层消失，木质部和韧皮部细胞数量变少。脉梢：木质部仅几个管胞，没有导管；韧皮部仅几个筛管，没有伴胞；外有维管束鞘。' }
  ];

  var LEAF_STRUCT_MONOCOT = [
    { t: '表皮', b: '表皮（含角质层）有上、下表皮，细胞形状不规则。上表皮含泡状细胞（运动细胞），与叶片卷曲有关；下表皮有长细胞、短细胞（硅细胞、栓细胞）。' },
    { t: '气孔器', b: '气孔器由哑铃状保卫细胞、副卫细胞和气孔组成。' },
    { t: '上下表皮判断', b: '维管束中木质部靠近上表皮，韧皮部靠近下表皮；泡状细胞在上表皮。' },
    { t: '叶肉', b: '叶肉为等面叶，细胞形状不规则。' },
    { t: '叶脉', b: '叶脉为平行脉，具维管束鞘。C3植物：维管束鞘为2层细胞，外层薄壁细胞，内层厚壁细胞。C4植物：高光效，维管束鞘为1层薄壁细胞；形成花环结构，维管束鞘外紧贴叶肉细胞。' }
  ];

  var LEAF_GYMNOSPERM = [
    { t: '表皮', b: '表皮为单层厚壁细胞，外覆发达的角质层；气孔下陷，减少水分损失。' },
    { t: '下皮层', b: '下皮层位于表皮下，由一层至数层木质化的厚壁细胞组成，具保护和支持作用。' },
    { t: '叶肉', b: '叶肉为等面叶；有明显的内皮层；细胞壁向内褶叠以扩大光合面积；叶肉中具树脂道。' },
    { t: '维管组织', b: '维管组织含1或2个维管束，位于内皮层以内。' }
  ];

  var LEAF_ABSCISSION_TEXT = '落叶前叶柄基部皮层细胞反分化、分裂成数层扁平薄壁细胞，随后胞间层发生黏液化而分解或初生壁解体，形成离层；离层所对应外层细胞和内部维管束薄壁细胞发生溶解，发生溶解的细胞称为离区。离层细胞彼此连接松散，在叶的重力和风吹雨打下从枝上脱落。';

  var LEAF_ABSCISSION = [
    { t: '离层', b: '落叶前叶柄基部皮层细胞反分化、分裂成数层扁平薄壁细胞，随后胞间层发生黏液化而分解或初生壁解体，形成离层。' },
    { t: '离区', b: '离层所对应外层细胞和内部维管束薄壁细胞发生溶解，发生溶解的细胞称为离区。' },
    { t: '脱落', b: '离层细胞彼此连接松散，在叶的重力和风吹雨打下从枝上脱落。' }
  ];

  function joinItems(items) {
    return items.map(function (x) { return '<b>' + x.t + '</b>：' + x.b; }).join('<br>');
  }

  var C6 = {
    functions: {
      id: 'leaf-functions',
      title: '叶的主要功能',
      rows: LEAF_FUNCS.map(function (x) { return [x.t, x.b]; })
    },
    arrangement: {
      id: 'leaf-arrangement',
      title: '叶序与叶的形态',
      rows: LEAF_ARRANGE.map(function (x) { return [x.t, x.b]; }),
      foot: '叶序是叶在茎上的排列方式；单叶与复叶是叶的形态。'
    },
    morph: {
      id: 'leaf-morphology',
      title: '叶的形态：完全叶与禾本科叶',
      rows: [
        ['双子叶', joinItems(LEAF_MORPH_DICOT)],
        ['单子叶', joinItems(LEAF_MORPH_MONOCOT)]
      ],
      foot: '双子叶完全叶 = 叶片 + 叶柄 + 托叶。'
    },
    development: {
      id: 'leaf-development',
      title: '叶的系统发育',
      rows: LEAF_DEV.map(function (x) { return [x.t, x.b]; }),
      foot: '叶原基 → 幼叶；叶的发育顺序：托叶 → 叶片 → 叶柄。'
    },
    structure: {
      id: 'leaf-structure',
      title: '双子叶与单子叶叶片结构',
      rows: [
        ['双子叶', joinItems(LEAF_STRUCT_DICOT)],
        ['单子叶', joinItems(LEAF_STRUCT_MONOCOT)]
      ],
      foot: '双子叶：异面叶、网状脉；单子叶：等面叶、平行脉。'
    },
    gymnosperm: {
      id: 'leaf-gymnosperm',
      title: '裸子植物叶片特征',
      rows: LEAF_GYMNOSPERM.map(function (x) { return [x.t, x.b]; })
    },
    abscission: {
      id: 'leaf-abscission',
      title: '名词解释：离层的形成',
      rows: LEAF_ABSCISSION.map(function (x) { return [x.t, x.b]; })
    }
  };

  /* ---------------- 左右分栏与卡片 ---------------- */
  function joinMap(rows, cls) {
    return '<div class="leaf-cmp-list">' + rows.map(function (x) {
      return '<div class="' + (cls || 'leaf-block') + '"><p class="kcard__t ' + (cls || 'leaf-block') + '__t">' + x.t + '</p><p>' + x.b + '</p></div>';
    }).join('') + '</div>';
  }

  function head6(kicker, title, lead) {
    return '<div class="p4head">'
      + '<p class="ex__eyebrow">' + kicker + '</p>'
      + '<h2 class="ex__title">' + title + '</h2>'
      + (lead ? '<p class="p4hint">' + lead + '</p>' : '')
      + '</div>';
  }

  function origBlock(key, badge) {
    var o = O[key];
    if (!o) return '';
    return '<div class="fig__orig" data-orig="' + key + '" role="button" tabindex="0" aria-label="放大查看' + o.cap + '">'
      + '<img src="' + o.src + '" alt="' + o.cap + '"></div>'
      + '<p class="fig__note">' + (badge || '') + o.cap + '</p>';
  }

  function leafList(items) {
    return '<ul class="leaf-ul">' + items.map(function (x) {
      return '<li><b>' + x.t + '</b>：' + x.b + '</li>';
    }).join('') + '</ul>';
  }

  /* ---------------- 完全叶矢量 ---------------- */
  function leafMark(n, px, py, lx, ly, side) {
    var s = side === 'left' ? -1 : 1;
    return '<line class="s5-lead" x1="' + px + '" y1="' + py + '" x2="' + (lx - s * 14) + '" y2="' + ly + '"/>'
      + '<circle class="s5-num" cx="' + lx + '" cy="' + ly + '" r="14"/>'
      + '<text class="s5-numt" x="' + lx + '" y="' + (ly + 5) + '" text-anchor="middle">' + n + '</text>';
  }

  function completeLeafArt() {
    var veins = ''
      + '<path d="M218 382 C184 352 154 316 140 276"/>'
      + '<path d="M218 326 C182 296 154 258 142 218"/>'
      + '<path d="M220 268 C190 236 170 202 162 166"/>'
      + '<path d="M222 390 C254 362 282 328 296 288"/>'
      + '<path d="M222 332 C256 302 286 262 298 222"/>'
      + '<path d="M222 274 C248 244 270 210 280 176"/>';
    var marks = leafMark(1, 300, 220, 366, 188, 'right')
      + leafMark(2, 212, 492, 330, 504, 'right')
      + leafMark(3, 170, 482, 78, 504, 'left');
    return '<svg class="stem-svg leaf-svg" viewBox="0 0 460 560" role="img" aria-label="完全叶示意">'
      + '<ellipse cx="230" cy="530" rx="150" ry="16" fill="#DED3BB" opacity=".45"/>'
      + '<path d="M98 526 C160 510 300 510 362 526" fill="none" stroke="#8A6B45" stroke-width="12" stroke-linecap="round"/>'
      + '<path d="M208 464 C207 486 211 503 220 516" fill="none" stroke="#8A6B45" stroke-width="9" stroke-linecap="round"/>'
      + '<path d="M220 465 C132 410 82 318 92 222 C104 132 160 66 220 30 C280 66 336 132 348 222 C358 318 308 410 220 465 Z" fill="#AFC68E" stroke="#3E5F44" stroke-width="2.2"/>'
      + '<g fill="none" stroke="#6B8B54" stroke-width="1.4" opacity=".78">' + veins + '</g>'
      + '<path d="M218 452 C214 330 212 190 220 48" fill="none" stroke="#4F6E45" stroke-width="3" stroke-linecap="round"/>'
      + '<path d="M198 466 C176 456 160 464 150 486 C174 490 191 483 201 474 Z" fill="#C7D9AC" stroke="#4F6E45" stroke-width="1.4"/>'
      + '<path d="M242 466 C264 456 280 464 290 486 C266 490 249 483 239 474 Z" fill="#C7D9AC" stroke="#4F6E45" stroke-width="1.4"/>'
      + marks + '</svg>';
  }

  function leafIcon(i) {
    if (i === 0) {
      return '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="17" cy="7" r="3" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M5 18c3-7 8-10 14-10-1 7-5 12-11 12-1 0-2 0-3-2Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M7 16c2-3 5-5 9-7" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>';
    }
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c3 4 5 7 5 10a5 5 0 1 1-10 0c0-3 2-6 5-10Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M7 14c2-2 4-2 5 0s3 2 5 0" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><path d="M12 10v7" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" opacity=".55"/></svg>';
  }

  /* ---------------- 渲染 ---------------- */
  function renderIntro() {
    A.addCard(C6.functions, true);
    A.addCard(C6.arrangement, true);
    var box = $('#leafIntroInner');
    box.innerHTML = head6('PART 6 · 叶', '叶：光合作用与蒸腾作用', '叶是植物进行光合作用和蒸腾作用的主要器官。先认识叶的主要功能，再看看叶序和叶的形态。')
      + '<div class="leaf-fn-grid">' + LEAF_FUNCS.map(function (x, i) {
        return '<article class="leaf-fn leaf-fn--' + (i === 0 ? 'photo' : 'trans') + '">'
          + '<div class="leaf-fn__ico">' + leafIcon(i) + '</div>'
          + '<p class="kcard__t leaf-fn__k">' + x.t + '</p>'
          + '<p class="leaf-fn__d">' + x.b + '</p>'
          + '</article>';
      }).join('') + '</div>'
      + '<figure class="fig" style="max-width:1000px;margin-left:auto;margin-right:auto">'
      +   '<div class="fig__pane"><p class="fig__label"><b>叶序与叶的形态</b><span class="fig__badge fig__badge--src">策划案参考图</span></p>'
      +   origBlock('leaf-arrangement', '') + '</div>'
      + '</figure>'
      + '<div class="leaf-order-grid">' + LEAF_ARRANGE.map(function (x) {
        return '<div class="leaf-order"><b>' + x.t + '</b><span>' + x.b + '</span></div>';
      }).join('') + '</div>'
      + '<div class="p3__end"><button class="btn btn--primary" id="leafIntroNext">下一页：叶的形态</button></div>';
    $('#leafIntroNext').addEventListener('click', function () { A.go('leafMorph'); });
  }

  function renderMorph() {
    A.addCard(C6.morph);
    var box = $('#leafMorphInner');
    box.innerHTML = head6('PART 6 · 叶的形态', '叶的形态：双子叶与单子叶', '一个页面分成两大部分：左边是双子叶植物的完全叶，右边是单子叶植物（禾本科）的叶。')
      + '<div class="leaf-split">'
      +   '<section class="leaf-panel leaf-panel--dicot">'
      +     '<div class="leaf-panel__head">'
      +       '<p class="leaf-panel__eyebrow">DICOT</p>'
      +       '<h3 class="kcard__t leaf-panel__title">双子叶植物</h3>'
      +       '<p class="leaf-panel__lead">完全叶</p>'
      +     '</div>'
      +     '<div class="leaf-panel__art"><div class="stem-svgbox">' + completeLeafArt() + '</div></div>'
      +     '<div class="p4legend"><span class="p4legend__i"><b>1</b>叶片</span><span class="p4legend__i"><b>2</b>叶柄</span><span class="p4legend__i"><b>3</b>托叶</span></div>'
      +     leafList(LEAF_MORPH_DICOT)
      +   '</section>'
      +   '<section class="leaf-panel leaf-panel--monocot">'
      +     '<div class="leaf-panel__head">'
      +       '<p class="leaf-panel__eyebrow">MONOCOT</p>'
      +       '<h3 class="kcard__t leaf-panel__title">单子叶植物</h3>'
      +       '<p class="leaf-panel__lead">禾本科叶的组成</p>'
      +     '</div>'
      +     '<figure class="leaf-panel__fig">' + origBlock('leaf-monocot-morph', '') + '</figure>'
      +     leafList(LEAF_MORPH_MONOCOT)
      +   '</section>'
      + '</div>'
      + '<div class="p3__end"><button class="btn btn--primary" id="leafMorphNext">下一页：叶的系统发育</button></div>';
    $('#leafMorphNext').addEventListener('click', function () { A.go('leafDevelopment'); });
  }

  function renderDevelopment() {
    A.addCard(C6.development);
    var box = $('#leafDevelopmentInner');
    box.innerHTML = head6('PART 6 · 叶的发育', '叶的系统发育', '叶原基从哪里来？一片叶按什么顺序长出来？又是怎样长大的？')
      + '<div class="leaf-dev">'
      +   '<section class="leaf-dev__card">'
      +     '<p class="kcard__t leaf-dev__t">叶原基的起源</p>'
      +     '<p>叶原基起源于<b>茎顶端生长锥</b>；形式为<b>外起源</b>（原套表层）；发育方式：<b>平周分裂</b> → <b>叶原基</b> → <b>幼叶</b>。</p>'
      +   '</section>'
      +   '<section class="leaf-dev__card">'
      +     '<p class="kcard__t leaf-dev__t">叶的发育顺序</p>'
      +     '<div class="leaf-flow"><span>托叶</span><i>→</i><span>叶片</span><i>→</i><span>叶柄</span></div>'
      +     '<p><b>生物学意义</b>：托叶先生长，保护腋芽；叶柄最后生长，完成<b>叶镶嵌</b>现象，方便植物适应环境。</p>'
      +   '</section>'
      +   '<section class="leaf-dev__card leaf-dev__card--wide">'
      +     '<p class="kcard__t leaf-dev__t">生长方式：均匀生长方式</p>'
      +     '<div class="leaf-growth">'
      +       '<div><b>顶端生长</b><span>幼叶迅速伸长，轴性生长阶段。</span></div>'
      +       '<div><b>居间生长</b><span>幼叶展开后，叶片各处细胞继续分裂、分化。</span></div>'
      +       '<div><b>边缘生长</b><span>分裂最活跃的部位是叶尖和叶缘。</span></div>'
      +     '</div>'
      +   '</section>'
      + '</div>'
      + '<div class="p3__end"><button class="btn btn--primary" id="leafDevNext">下一页：叶片的结构</button></div>';
    $('#leafDevNext').addEventListener('click', function () { A.go('leafStructure'); });
  }

  function structureBlocks(items, kind) {
    return items.map(function (x) {
      var extra = '';
      if (kind === 'dicot' && x.t === '叶脉') {
        extra = '<figure class="leaf-block__fig">' + origBlock('leaf-vein-hierarchy', '') + '</figure>';
      }
      if (kind === 'monocot' && x.t === '叶肉') {
        extra = '<figure class="leaf-block__fig">' + origBlock('leaf-monocot-mesophyll', '') + '</figure>';
      }
      if (kind === 'monocot' && x.t === '叶脉') {
        extra = '<figure class="leaf-block__fig">' + origBlock('leaf-wheat', '') + '</figure>';
      }
      return '<div class="leaf-block"><p class="kcard__t leaf-block__t">' + x.t + '</p><p>' + x.b + '</p>' + extra + '</div>';
    }).join('');
  }

  function renderStructure() {
    A.addCard(C6.structure);
    var box = $('#leafStructureInner');
    box.innerHTML = head6('PART 6 · 叶片结构', '双子叶与单子叶的叶片结构', '两类叶片写在一起，用不同颜色区分：绿色栏是双子叶，赭色栏是单子叶。')
      + '<figure class="fig leaf-compare-ref">'
      +   '<div class="fig__pane"><p class="fig__label"><b>等面叶与异面叶对照</b><span class="fig__badge fig__badge--src">课本参考图</span></p>'
      +   origBlock('leaf-comparison', '') + '</div>'
      + '</figure>'
      + '<div class="leaf-cmp">'
      +   '<section class="leaf-col leaf-col--dicot">'
      +     '<div class="leaf-col__head"><p class="leaf-col__kicker">DICOT</p><h3 class="kcard__t leaf-col__title">双子叶植物叶片</h3><p class="leaf-col__tag">异面叶 · 网状脉</p></div>'
      +     structureBlocks(LEAF_STRUCT_DICOT, 'dicot')
      +   '</section>'
      +   '<section class="leaf-col leaf-col--monocot">'
      +     '<div class="leaf-col__head"><p class="leaf-col__kicker">MONOCOT</p><h3 class="kcard__t leaf-col__title">单子叶植物叶片</h3><p class="leaf-col__tag">等面叶 · 平行脉</p></div>'
      +     structureBlocks(LEAF_STRUCT_MONOCOT, 'monocot')
      +   '</section>'
      + '</div>'
      + '<div class="p3__end"><button class="btn btn--primary" id="leafStructureNext">下一页：裸子植物叶片特征速览</button></div>';
    $('#leafStructureNext').addEventListener('click', function () { A.go('leafGymnosperm'); });
  }

  function renderGymnosperm() {
    A.addCard(C6.gymnosperm, true);
    var box = $('#leafGymnospermInner');
    box.innerHTML = head6('PART 6 · 裸子植物叶片', '裸子植物叶片特征速览', '厚壁表皮、发达角质层、下陷气孔与下皮层，是裸子植物叶片适应陆生环境的常见特征。')
      + '<figure class="fig" style="max-width:820px;margin-left:auto;margin-right:auto">'
      +   '<div class="fig__pane"><p class="fig__label"><b>裸子植物叶片</b><span class="fig__badge fig__badge--src">策划案参考图</span></p>'
      +   origBlock('leaf-gymnosperm', '') + '</div>'
      + '</figure>'
      + '<div class="leaf-gym-grid">' + LEAF_GYMNOSPERM.map(function (x) {
        return '<article class="leaf-gym"><p class="kcard__t leaf-gym__t">' + x.t + '</p><p>' + x.b + '</p></article>';
      }).join('') + '</div>'
      + '<div class="p3__end"><button class="btn btn--primary" id="leafGymNext">下一页：名词解释 · 离层的形成</button></div>';
    $('#leafGymNext').addEventListener('click', function () { A.go('leafAbscission'); });
  }

  function renderAbscission() {
    A.addCard(C6.abscission, true);
    var box = $('#leafAbscissionInner');
    box.innerHTML = head6('PART 6 · 名词解释', '名词解释：离层的形成', '落叶前，叶的基部会发生哪些变化？')
      + '<article class="leaf-def">'
      +   '<p class="leaf-def__label">名词解释</p>'
      +   '<h3 class="kcard__t leaf-def__title">离层的形成</h3>'
      +   '<p class="leaf-def__txt">' + LEAF_ABSCISSION_TEXT + '</p>'
      + '</article>'
      + '<div class="p3__end">'
      +   '<button class="btn btn--ghost" id="leafReview">复习知识卡</button>'
      +   '<button class="btn btn--primary" id="leafNext">下一页：植物对环境的适应</button>'
      + '</div>';
    $('#leafReview').addEventListener('click', function () { A.openNotes(); });
    $('#leafNext').addEventListener('click', function () { A.go('adaptStart'); });
  }

  /* ---------------- 对外接口 ---------------- */
  function render(name) {
    if (name === 'leafIntro') renderIntro();
    if (name === 'leafMorph') renderMorph();
    if (name === 'leafDevelopment') renderDevelopment();
    if (name === 'leafStructure') renderStructure();
    if (name === 'leafGymnosperm') renderGymnosperm();
    if (name === 'leafAbscission') renderAbscission();
  }

  global.PART6 = { render: render };
})(window);
