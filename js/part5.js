/* ============================================================
   Part 5：营养器官 · 茎
   茎的基本形态 → 芽 → 芽的类型 / 形态术语 → 茎尖 → 原套-原体
   → 初生生长 → 单双子叶茎的初生结构 → 次生生长 → 对比
   ============================================================ */
(function (global) {
  'use strict';

  var A = global.APP, D = global.DATA;
  var O = A.ORIGINALS || D.ORIGINALS;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var ST = {
    basic: 'fill',
    bud: 'fill',
    seenDicot: false,
    seenMonocot: false,
    viewedCambium: false,
    viewedPhellogen: false,
    camTimer: null
  };

  function reset() {
    ST.basic = 'fill';
    ST.bud = 'fill';
    ST.seenDicot = false;
    ST.seenMonocot = false;
    ST.viewedCambium = false;
    ST.viewedPhellogen = false;
    if (ST.camTimer) { clearTimeout(ST.camTimer); ST.camTimer = null; }
  }

  /* ---------------- 知识卡 ---------------- */
  var C5 = {
    basic: {
      id: 'stem-basic',
      title: '茎的结构包括什么？',
      rows: [
        ['顶芽', '生于茎的顶端，使茎继续向上生长。'],
        ['主茎', '植株地上部分的主轴，着生叶、芽和侧枝。'],
        ['节', '茎上着生叶的部位。'],
        ['节间', '相邻两个节之间的一段茎。'],
        ['侧芽', '生在叶腋内的芽，可发育为侧枝、叶或花。']
      ],
      foot: '茎的基本结构：顶芽、主茎、节、节间、侧芽。'
    },
    budStructure: {
      id: 'stem-bud-structure',
      title: '芽的结构',
      rows: [
        ['生长锥', '芽顶端的分生组织，不断产生新细胞，使芽向前生长。'],
        ['芽轴', '芽的中央轴，由节和节间组成。'],
        ['叶原基', '生长锥侧面产生的突起，将来发育为幼叶。'],
        ['腋芽原基', '叶原基基部腋处产生的突起，将来发育为腋芽。'],
        ['幼叶', '包在芽外围的未展开叶片。'],
        ['腋芽', '已经发育的侧芽，将来可长成侧枝。']
      ]
    },
    budTypes: {
      id: 'stem-bud-types',
      title: '芽的类型',
      rows: [
        ['按位置', '<b>定芽</b>：生长在枝上一定位置；<b>不定芽</b>：位置不固定，常生于茎的节间、根、叶或创伤部位。'],
        ['按性质', '<b>叶芽</b>：植物营养生长期所形成，是未发育营养枝的原始体；<b>花芽</b>：转入生殖生长时形成，是花或花序的原始体，外观较叶芽肥大；<b>混合芽</b>：既有叶原基和腋芽原基，又有花部原基。'],
        ['按结构', '<b>裸芽</b>：无芽鳞片保护，多见一年生草本；<b>鳞芽</b>：有芽鳞片保护，多见温带木本。'],
        ['着生方式', '<b>叠生芽</b>：一个节上长若干芽，彼此重叠，最下方的一个称为正芽，其余为副芽；<b>并列芽</b>：一个节上长若干芽，彼此并列，中央称为正芽，两侧为副芽；<b>柄下芽</b>：着生叶柄下方，为其基部延伸的部分所覆盖。'],
        ['按活动', '<b>活动芽</b>：能在当年生长季萌发新枝、花或花序；<b>休眠芽</b>：保持休眠状态不活动；<b>潜伏芽</b>：长期保持休眠状态，受到创伤、虫害后打破休眠。']
      ]
    },
    morph: {
      id: 'stem-morph-terms',
      title: '茎的形态特征名词',
      rows: [
        ['节', '茎上着生叶的部位。'],
        ['节间', '节与节之间的一段茎。'],
        ['长枝', '节间较长，营养生长旺盛。'],
        ['短枝', '节间较短，一般为繁殖枝。'],
        ['皮孔', '周皮上的通气结构，使内部组织与外界进行气体交换。'],
        ['叶痕', '多年生植物叶脱落后留下的痕迹。'],
        ['叶迹', '叶痕中茎通往叶的维管束横断面。'],
        ['枝痕', '花枝或小营养枝脱落后留下的痕迹。'],
        ['芽鳞痕', '鳞芽的芽鳞脱落后留下的痕迹。']
      ]
    },
    tip: {
      id: 'stem-tip-structure',
      title: '茎尖的三个区',
      rows: [
        ['分生区', '（生长锥）顶端分生组织所在，细胞不断分裂，使茎伸长并产生新的叶原基。'],
        ['伸长区', '细胞迅速纵向伸长，推动茎尖向前生长。'],
        ['成熟区', '细胞分化成熟，形成表皮、皮层、维管束和髓等初生结构。']
      ]
    },
    tunica: {
      id: 'stem-tunica-corpus',
      title: '原套-原体假说',
      rows: [
        ['原套', '茎尖顶端分生组织表面的一层或几层细胞，主要进行垂周分裂，形成原表皮。'],
        ['原体', '原套内部的一团细胞，可向各个方向分裂，形成基本分生组织和原形成层。'],
        ['分化去向', '原分生组织 → 初生分生组织（原表皮、基本分生组织、原形成层）→ 成熟组织（表皮、皮层、维管束、髓等）。']
      ]
    },
    primary: {
      id: 'stem-primary-growth',
      title: '茎的初生生长',
      rows: [
        ['顶端生长', '由顶端分生组织活动引起的生长。细胞伸长生长和分化，节数增加、节间伸长，并产生新的叶原基和腋芽原基。'],
        ['居间生长', '由居间分生组织活动引起的节间伸长。'],
        ['叶芽分化', '顶端分生组织开始平周分裂产生叶原基，属于外起源。']
      ]
    },
    dicotPrimary: {
      id: 'stem-dicot-primary',
      title: '双子叶植物茎的初生结构',
      rows: [
        ['根茎区别', '表皮：根主要吸收，茎主要保护；皮层：根无厚角组织，茎有厚角组织；内皮层：根有，茎无；维管束：根相间排列，茎为外韧无限维管束；发育：根外始式，茎木质部内始式、韧皮部外始式；髓：根无（多数），茎有。'],
        ['初生结构', '表皮 → 皮层 → 维管束（环状排列）→ 髓；维管束之间还有髓射线。']
      ]
    },
    dicotVascular: {
      id: 'stem-dicot-vascular',
      title: '双子叶茎的维管束',
      rows: [
        ['排列', '维管束在茎内呈环状排列，为外韧无限维管束。'],
        ['结构', '外侧是初生韧皮部，中间是束中形成层，内侧是初生木质部。'],
        ['功能', '初生韧皮部运输同化产物，初生木质部运输水和无机盐；束中形成层保留分裂能力，参与次生生长。']
      ]
    },
    cambium: {
      id: 'stem-cambium',
      title: '维管形成层的发生与活动',
      rows: [
        ['来源', '束中形成层（初生维管束内保留的分生组织）+ 束间形成层（髓射线细胞恢复分裂能力），两者连成一环。'],
        ['活动', '向外分裂产生次生韧皮部，向内分裂产生次生木质部；产生的木质部数量大于韧皮部。'],
        ['结果', '茎不断加粗，形成次生结构。']
      ]
    },
    phellogen: {
      id: 'stem-phellogen',
      title: '木栓形成层的发生与活动',
      rows: [
        ['发生位置', '因植物而异：皮层薄壁组织（桃、马铃薯）、厚角组织（花生、大豆）、皮层深处（棉）、表皮（苹果、梨、夹竹桃），甚至初生韧皮部（茶）。'],
        ['活动', '向外形成木栓层，向内形成栓内层；木栓层、木栓形成层、栓内层合称周皮。'],
        ['结果', '周皮形成后，表皮和皮层相继死亡脱落。']
      ]
    },
    woody: {
      id: 'stem-woody',
      title: '年轮、木材、早材与晚材',
      rows: [
        ['年轮', '由一个生长季内产生的次生木质部组成；一个活动期产生的次生木质部构成一个生长轮。一年只产生一个生长轮即称年轮，可用以推算树龄。'],
        ['木材', '次生木质部。'],
        ['早材', '又称春材。形成层分裂活动旺盛，产生更多木材。早材的导管、管胞口径更大，木材颜色较浅。'],
        ['晚材', '又称夏材。形成层分裂减弱，产生木材较少。晚材的导管、管胞口径较小，木材颜色更深。']
      ]
    },
    woodyQA: {
      id: 'stem-woody-qa',
      title: '为什么树怕剥皮而不怕空心？',
      rows: [
        ['环剥', '剥去树皮会切断韧皮部，同化产物无法向下运输，树会死亡。'],
        ['狭义树皮', '历年形成的周皮及周皮以外的死亡组织（仅最近产生的木栓层及其以外的枯死部分）。'],
        ['广义树皮', '维管形成层以外的所有组织系统，包括韧皮部、皮层（或无）、历年周皮及周皮外方的死亡组织。'],
        ['边材', '靠近树干边缘、近几年形成的次生木质部，颜色较浅；木薄壁组织有活性，导管能输导，兼具贮藏作用。'],
        ['心材', '靠近中央、较老的次生木质部，颜色较深；导管与管胞被侵填体堵塞，失去输导作用，木薄壁细胞死亡、失去贮藏作用。'],
        ['不怕空心', '空心去除的是已经失去输导作用的心材；只要外围的边材和树皮还在，水和同化产物仍能运输。']
      ]
    },
    monocot: {
      id: 'stem-monocot',
      title: '单子叶植物茎结构',
      rows: [
        ['特征', '1. 散生维管束；2. 没有皮层和中柱的分界；3. 主要结构：表皮、机械组织、基本组织。'],
        ['维管束', '有限维管束，无束中形成层，不能进行次生生长。'],
        ['髓腔', '有些单子叶植物茎中央形成髓腔（如水稻、小麦），玉米无髓腔。']
      ]
    },
    compare: {
      id: 'stem-compare',
      title: '单双子叶茎的对比',
      rows: [
        ['排列方式', '单子叶：散生；双子叶：环状。'],
        ['皮层边界', '单子叶：无；双子叶：有。'],
        ['髓腔', '单子叶：有些有、无髓；双子叶：有髓、无髓腔。'],
        ['中柱鞘', '单子叶：有；双子叶：无。'],
        ['形成层', '单子叶：无；双子叶：有。'],
        ['气腔', '单子叶：有；双子叶：无。']
      ]
    }
  };

  function flatCard(c) {
    var rows = c.rows.map(function (r) {
      return '<div class="kc__row"><span class="kc__k">' + r[0] + '</span><span class="kc__v">' + r[1] + '</span></div>';
    }).join('');
    return '<article class="kcard is-open">'
      + '<div class="kcard__hd"><span class="kcard__t">' + c.title + '</span></div>'
      + '<div class="kcard__body"><div class="kcard__in"><div class="kcard__txt">'
      + '<div class="kc">' + rows + '</div>'
      + (c.foot ? '<p class="kc__foot">' + c.foot + '</p>' : '')
      + '</div></div></div></article>';
  }

  function flatCards(keys) {
    return '<div class="stemcards">' + keys.map(function (k) { return flatCard(C5[k]); }).join('') + '</div>';
  }

  function addCards(keys) {
    keys.forEach(function (k) {
      var c = C5[k];
      if (c) A.addCard(c, true);
    });
  }

  /* ---------------- SVG 基础 ---------------- */
  function callout(c, showLabels) {
    var side = c.side === 'left' ? -1 : 1;
    var lx = c.lx, ly = c.ly;
    var tx = lx + side * 17;
    var anchor = side < 0 ? 'end' : 'start';
    return '<line class="s5-lead" x1="' + c.px + '" y1="' + c.py + '" x2="' + (lx - side * 14) + '" y2="' + ly + '"/>'
      + '<circle class="s5-num" cx="' + lx + '" cy="' + ly + '" r="14"/>'
      + '<text class="s5-numt" x="' + lx + '" y="' + (ly + 5) + '" text-anchor="middle">' + c.n + '</text>'
      + (showLabels ? '<text class="s5-lbl" x="' + tx + '" y="' + (ly + 5) + '" text-anchor="' + anchor + '">' + c.name + '</text>' : '');
  }

  /* 茎的基本形态：主茎、侧枝、叶、顶芽与侧芽 */
  function stemBasicArt(showLabels) {
    var base = ''
      + '<ellipse cx="270" cy="610" rx="170" ry="20" fill="#DED3BB" opacity=".55"/>'
      + '<g fill="none" stroke-linecap="round" stroke-linejoin="round">'
      +   '<path d="M270 600 C264 500 264 380 262 250 C260 180 260 130 258 80" stroke="#8A6B45" stroke-width="10"/>'
      +   '<path d="M262 350 C320 320 380 270 418 230" stroke="#8A6B45" stroke-width="6"/>'
      +   '<path d="M262 470 C220 450 180 420 150 380" stroke="#7B9E5E" stroke-width="4"/>'
      + '</g>'
      + '<g transform="translate(418 230) rotate(-28) scale(.9)">'
      +   '<path d="M0 0 C25 -30 80 -34 110 0 C80 34 25 30 0 0 Z" fill="#A9C48A" stroke="#5B7E4F" stroke-width="1.4"/>'
      +   '<path d="M10 0 C40 -4 72 -4 96 0" fill="none" stroke="#6F8E58" stroke-width="1.1" opacity=".65"/>'
      + '</g>'
      + '<g transform="translate(150 380) rotate(200) scale(.82)">'
      +   '<path d="M0 0 C25 -30 80 -34 110 0 C80 34 25 30 0 0 Z" fill="#C2D5A5" stroke="#5B7E4F" stroke-width="1.4"/>'
      +   '<path d="M10 0 C40 -4 72 -4 96 0" fill="none" stroke="#6F8E58" stroke-width="1.1" opacity=".65"/>'
      + '</g>'
      + '<path d="M251 86 C251 55 264 36 264 36 C264 36 277 55 277 86 Z" fill="#B8CE9B" stroke="#5B7E4F" stroke-width="1.4"/>'
      + '<path d="M274 342 C286 330 300 334 305 347 C294 353 282 353 274 347 Z" fill="#B8CE9B" stroke="#5B7E4F" stroke-width="1.4"/>';
    var marks = [
      { n: 1, name: '顶芽', px: 264, py: 60, lx: 380, ly: 66, side: 'right' },
      { n: 2, name: '主茎', px: 270, py: 560, lx: 380, ly: 574, side: 'right' },
      { n: 3, name: '节', px: 262, py: 350, lx: 380, ly: 350, side: 'right' },
      { n: 4, name: '节间', px: 263, py: 425, lx: 150, ly: 435, side: 'left' },
      { n: 5, name: '侧芽', px: 292, py: 342, lx: 380, ly: 260, side: 'right' }
    ];
    return '<svg class="stem-svg" viewBox="0 0 560 660" role="img" aria-label="茎的基本形态示意">'
      + base + marks.map(function (m) { return callout(m, showLabels); }).join('') + '</svg>';
  }

  /* 茎尖分区：分生区、伸长区、成熟区 */
  function stemTipArt() {
    var base = ''
      + '<g stroke-linejoin="round" stroke-linecap="round">'
      +   '<path d="M238 680 L238 210 C238 150 282 150 282 210 L282 680 Z" fill="#F4E8CC" stroke="#9A7A4C" stroke-width="1.8"/>'
      +   '<path d="M238 210 C238 152 282 152 282 210 Z" fill="#C8D9AC" stroke="#5B7E4F" stroke-width="1.8"/>'
      +   '<path d="M250 214 C226 190 218 160 232 138 C242 164 250 190 258 212 Z" fill="#AFC98F" stroke="#5B7E4F" stroke-width="1.4"/>'
      +   '<path d="M270 214 C294 190 302 160 288 138 C278 164 270 190 262 212 Z" fill="#AFC98F" stroke="#5B7E4F" stroke-width="1.4"/>'
      +   '<path d="M236 390 C180 360 154 290 166 210 C204 274 234 322 254 380 Z" fill="#DCE7C6" stroke="#5B7E4F" stroke-width="1.6"/>'
      +   '<path d="M284 390 C340 360 366 290 354 210 C316 274 286 322 266 380 Z" fill="#DCE7C6" stroke="#5B7E4F" stroke-width="1.6"/>'
      +   '<path d="M236 570 C170 535 150 460 162 380 C202 450 230 510 254 555 Z" fill="#E8EED8" stroke="#5B7E4F" stroke-width="1.6"/>'
      +   '<path d="M284 570 C350 535 370 460 358 380 C318 450 290 510 266 555 Z" fill="#E8EED8" stroke="#5B7E4F" stroke-width="1.6"/>'
      +   '<path d="M282 540 C330 555 372 570 414 584" fill="none" stroke="#7B9E5E" stroke-width="4"/>'
      +   '<ellipse cx="430" cy="590" rx="28" ry="13" transform="rotate(18 430 590)" fill="#C2D5A5" stroke="#5B7E4F" stroke-width="1.4"/>'
      + '</g>'
      + '<path d="M190 300 H328" stroke="#B9A578" stroke-width="1" stroke-dasharray="4 4" opacity=".65"/>'
      + '<path d="M190 440 H328" stroke="#B9A578" stroke-width="1" stroke-dasharray="4 4" opacity=".65"/>'
      + '<g class="s5-zone">'
      +   '<path d="M380 170 H392" stroke="#5B7E4F" stroke-width="1.4"/>'
      +   '<path d="M386 170 V300" stroke="#5B7E4F" stroke-width="1.4"/>'
      +   '<path d="M386 320 V440" stroke="#5B7E4F" stroke-width="1.4"/>'
      +   '<path d="M386 460 V650" stroke="#5B7E4F" stroke-width="1.4"/>'
      +   '<path d="M380 170 H392 M380 300 H392 M380 320 H392 M380 440 H392 M380 460 H392 M380 650 H392" stroke="#5B7E4F" stroke-width="1.4"/>'
      +   '<text class="s5-zone-t" x="404" y="238">分生区</text>'
      +   '<text class="s5-zone-s" x="404" y="260">（生长锥）</text>'
      +   '<text class="s5-zone-t" x="404" y="383">伸长区</text>'
      +   '<text class="s5-zone-t" x="404" y="558">成熟区</text>'
      + '</g>';
    return '<svg class="stem-svg" viewBox="0 0 620 720" role="img" aria-label="茎尖分区示意">' + base + '</svg>';
  }

  /* ---------------- 双子叶茎的横切与维管束 ---------------- */
  function dicotStemCross() {
    var cx = 260, cy = 260;
    var bundles = '';
    for (var i = 0; i < 8; i++) {
      var a = i * 45;
      bundles += '<g transform="translate(' + cx + ' ' + cy + ') rotate(' + a + ')">'
        + '<ellipse cx="171" cy="0" rx="15" ry="26" fill="#B8CE9B" stroke="#5B7E4F" stroke-width="1.2"/>'
        + '<ellipse cx="136" cy="0" rx="20" ry="27" fill="#D9B46D" stroke="#8A6B45" stroke-width="1.2"/>'
        + '<circle cx="129" cy="-8" r="5" fill="#F6E7C3" stroke="#8A6B45" stroke-width=".8"/>'
        + '<circle cx="128" cy="9" r="4" fill="#F6E7C3" stroke="#8A6B45" stroke-width=".8"/>'
        + '<line x1="154" y1="-24" x2="154" y2="24" stroke="#C1663C" stroke-width="2.6" stroke-linecap="round"/>'
        + '</g>';
    }
    var marks = ''
      + '<circle class="s5-mark" cx="260" cy="34" r="14"/><text class="s5-mark-t" x="260" y="39" text-anchor="middle">1</text>'
      + '<circle class="s5-mark" cx="260" cy="76" r="14"/><text class="s5-mark-t" x="260" y="81" text-anchor="middle">2</text>'
      + '<circle class="s5-mark" cx="412" cy="260" r="14"/><text class="s5-mark-t" x="412" y="265" text-anchor="middle">3</text>'
      + '<circle class="s5-mark" cx="260" cy="260" r="14"/><text class="s5-mark-t" x="260" y="265" text-anchor="middle">4</text>'
      + '<circle class="s5-mark" cx="362" cy="304" r="14"/><text class="s5-mark-t" x="362" y="309" text-anchor="middle">5</text>';
    return '<svg class="stem-svg" viewBox="0 0 520 520" role="img" aria-label="双子叶植物茎初生结构横切">'
      + '<circle cx="' + cx + '" cy="' + cy + '" r="232" fill="#FBF3DF" stroke="#3A3428" stroke-width="2"/>'
      + '<circle cx="' + cx + '" cy="' + cy + '" r="212" fill="#EFE2C2" stroke="#C8B58D" stroke-width="1.2"/>'
      + '<g stroke="#CDBB94" stroke-width="1" opacity=".5">'
      +   '<line x1="260" y1="165" x2="260" y2="90"/><line x1="330" y1="190" x2="401" y2="129"/>'
      +   '<line x1="355" y1="260" x2="430" y2="260"/><line x1="330" y1="330" x2="401" y2="391"/>'
      +   '<line x1="260" y1="355" x2="260" y2="430"/><line x1="190" y1="330" x2="119" y2="391"/>'
      +   '<line x1="165" y1="260" x2="90" y2="260"/><line x1="190" y1="190" x2="119" y2="129"/>'
      + '</g>'
      + '<circle cx="' + cx + '" cy="' + cy + '" r="88" fill="#F8EFDC" stroke="#C8B58D" stroke-width="1.4"/>'
      + bundles + marks + '</svg>';
  }

  function dicotBundleArt() {
    var phloemCells = '';
    var coords = [[188, 122], [214, 118], [240, 122], [266, 118], [292, 122], [180, 150], [206, 146], [232, 150], [258, 146], [284, 150], [310, 150], [194, 176], [220, 172], [246, 176], [272, 172], [298, 176]];
    coords.forEach(function (p) {
      phloemCells += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="8" fill="#D7E4C2" stroke="#8FB173" stroke-width="1"/>';
    });
    var xylemCells = '';
    var xy = [[200, 352, 20], [246, 360, 25], [294, 350, 18], [184, 388, 14], [226, 398, 17], [270, 394, 16], [313, 384, 13], [206, 424, 12], [250, 430, 14], [289, 422, 12]];
    xy.forEach(function (p) {
      xylemCells += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '" fill="#F3E2BC" stroke="#A8864F" stroke-width="1.1"/>';
    });
    for (var i = 0; i < 8; i++) {
      var x = 172 + i * 22;
      xylemCells += '<rect x="' + x + '" y="292" width="15" height="16" rx="5" fill="#D8B46E" stroke="#A8864F" stroke-width=".9"/>';
    }
    var marks = ''
      + '<circle class="s5-mark" cx="86" cy="150" r="14"/><text class="s5-mark-t" x="86" y="155" text-anchor="middle">1</text>'
      + '<circle class="s5-mark" cx="86" cy="260" r="14"/><text class="s5-mark-t" x="86" y="265" text-anchor="middle">2</text>'
      + '<circle class="s5-mark" cx="86" cy="388" r="14"/><text class="s5-mark-t" x="86" y="393" text-anchor="middle">3</text>';
    return '<svg class="stem-svg" viewBox="0 0 460 520" role="img" aria-label="双子叶茎维管束示意">'
      + '<path d="M100 80 C170 38 290 38 360 80 L332 442 C280 484 180 484 128 442 Z" fill="#FBF3E3" stroke="#3A3428" stroke-width="2"/>'
      + '<path d="M132 204 H330 L322 264 H140 Z" fill="#E8C08A" stroke="#A9875A" stroke-width="1.2"/>'
      + '<path d="M144 198 V270 M178 198 V270 M212 198 V270 M246 198 V270 M280 198 V270 M314 198 V270" stroke="#C1663C" stroke-width="2" opacity=".7"/>'
      + '<path d="M132 88 C180 58 280 58 328 88 L322 182 C280 202 180 202 140 182 Z" fill="#C7D9AC" stroke="#5B7E4F" stroke-width="1.3"/>'
      + phloemCells
      + '<path d="M140 266 L322 266 L306 442 C270 470 190 470 154 442 Z" fill="#E6D0A2" stroke="#8A6B45" stroke-width="1.3"/>'
      + xylemCells
      + marks + '</svg>';
  }

  /* 维管形成层：片段 → 环 → 次生结构 */
  function cambiumArt() {
    var bundles = '';
    for (var i = 0; i < 8; i++) {
      var a = i * 45;
      bundles += '<g transform="translate(260 260) rotate(' + a + ')">'
        + '<ellipse cx="170" cy="0" rx="14" ry="25" fill="#B8CE9B" stroke="#5B7E4F" stroke-width="1.1"/>'
        + '<ellipse cx="136" cy="0" rx="19" ry="26" fill="#D9B46D" stroke="#8A6B45" stroke-width="1.1"/>'
        + '<line x1="153" y1="-23" x2="153" y2="23" stroke="#C1663C" stroke-width="2.4" stroke-linecap="round"/>'
        + '</g>';
    }
    return '<svg class="stem-svg cam-art" viewBox="0 0 520 520" role="img" aria-label="双子叶茎次生生长动画">'
      + '<circle cx="260" cy="260" r="230" fill="#FBF3DF" stroke="#3A3428" stroke-width="2"/>'
      + '<circle cx="260" cy="260" r="208" fill="#EFE2C2" stroke="#C8B58D" stroke-width="1.2"/>'
      + '<circle cx="260" cy="260" r="92" fill="#F8EFDC" stroke="#C8B58D" stroke-width="1.2"/>'
      + '<g class="s5-secph"><circle cx="260" cy="260" r="163" fill="none" stroke="#B9D09A" stroke-width="14" opacity=".95"/></g>'
      + '<g class="s5-secxy"><circle cx="260" cy="260" r="137" fill="none" stroke="#D9B46D" stroke-width="28" opacity=".95"/></g>'
      + bundles
      + '<circle class="s5-bridge" cx="260" cy="260" r="152" fill="none" stroke="#C1663C" stroke-width="3" stroke-dasharray="10 8"/>'
      + '<circle class="s5-camring" cx="260" cy="260" r="152" fill="none" stroke="#C1663C" stroke-width="3"/>'
      + '</svg>';
  }

  /* 封面装饰 */
  function stemCoverArt() {
    return '<svg viewBox="0 0 520 720" aria-hidden="true">'
      + '<g fill="none" stroke="#2C4A36" stroke-width="2" stroke-linecap="round">'
      +   '<path d="M260 710 C252 580 252 450 256 330 C258 240 268 160 276 70"/>'
      +   '<path d="M256 430 C208 390 168 350 130 292"/>'
      +   '<path d="M258 360 C316 308 370 250 414 176"/>'
      +   '<path d="M254 540 C212 520 160 492 110 448"/>'
      +   '<path d="M260 510 C312 472 366 446 430 424"/>'
      + '</g>'
      + '<g fill="#6F9360" opacity=".88">'
      +   '<path d="M130 292 C70 282 42 246 32 204 C82 203 124 236 148 278 Z"/>'
      +   '<path d="M414 176 C430 112 474 78 518 68 C512 126 480 172 432 198 Z"/>'
      +   '<path d="M110 448 C54 444 20 414 8 372 C56 368 102 396 128 436 Z"/>'
      +   '<path d="M430 424 C446 362 490 330 532 322 C524 378 494 422 446 446 Z"/>'
      +   '<path d="M276 70 C256 42 256 18 268 0 C282 24 286 48 284 76 Z"/>'
      + '</g>'
      + '</svg>';
  }

  /* ---------------- 表格与图片辅助 ---------------- */
  function table(head, rows) {
    return '<div class="stem-tablewrap"><table class="stem-table"><thead><tr>'
      + head.map(function (h) { return '<th>' + h + '</th>'; }).join('')
      + '</tr></thead><tbody>'
      + rows.map(function (r) {
        return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>';
      }).join('')
      + '</tbody></table></div>';
  }

  function origBlock(key, badge) {
    var o = O[key];
    if (!o) return '';
    return '<div class="fig__orig" data-orig="' + key + '" role="button" tabindex="0" aria-label="放大查看' + o.cap + '">'
      + '<img src="' + o.src + '" alt="' + o.cap + '"></div>'
      + '<p class="fig__note">' + (badge || '') + o.cap + '</p>';
  }

  function head5(kicker, title, lead) {
    return '<div class="p4head">'
      + '<p class="ex__eyebrow">' + kicker + '</p>'
      + '<h2 class="ex__title">' + title + '</h2>'
      + (lead ? '<p class="p4hint">' + lead + '</p>' : '')
      + '</div>';
  }

  function btn(id, label, cls) {
    return '<button class="btn ' + (cls || 'btn--primary') + '" id="' + id + '">' + label + '</button>';
  }

  /* ---------------- 各级页面 ---------------- */
  function renderIntro() {
    $('#stemCoverArt').innerHTML = stemCoverArt();
    $('#stemStart').onclick = function () { A.go('stemBasic'); };
  }

  /* 茎的基本形态：填空 */
  function renderBasic() {
    var box = $('#stemBasicInner');
    if (!box) return;
    if (ST.basic === 'done') {
      addCards(['basic']);
      box.innerHTML = head5('PART 5 · 茎', '茎的结构', '填写正确：茎由顶芽、主茎、节、节间和侧芽组成。')
        + '<figure class="fig" style="margin:0">'
        +   '<div class="fig__grid">'
        +     '<div class="fig__pane">'
        +       '<p class="fig__label"><b>矢量重绘</b><span class="fig__badge">仅供参考</span></p>'
        +       '<div class="stem-svgbox">' + stemBasicArt(true) + '</div>'
        +     '</div>'
        +     '<div class="fig__pane">' + origBlock('stem-basic', '策划案参考图 · ') + '</div>'
        +   '</div>'
        +   '<p class="fig__note"><b>矢量图仅为示意重绘</b>，比例与原图不完全一致；左侧为参考图。</p>'
        + '</figure>'
        + '<div class="stemcards" style="margin-top:16px">' + flatCard(C5.basic) + '</div>'
        + '<div class="p3__end">' + btn('stemBasicNext', '下一步：聚焦顶芽') + '</div>';
      $('#stemBasicNext').addEventListener('click', function () { A.go('stemBud'); });
      A.hydrate(box);
      return;
    }

    box.innerHTML = head5('PART 5 · 茎', '给茎的五个部位写上名字', '点击放大之前，先在右侧填上：顶芽、主茎、节、节间、侧芽。')
      + '<div class="p4split">'
      +   '<div class="p4draw">' + stemBasicArt(false) + '</div>'
      +   '<div class="p4form">'
      +     [
            ['顶芽', 'terminal-bud'], ['主茎', 'main-stem'], ['节', 'node'], ['节间', 'internode'], ['侧芽', 'lateral-bud']
          ].map(function (x, i) {
            return '<label class="p4field"><span class="p4field__n">' + (i + 1) + '</span>'
              + '<input type="text" data-stem-input="' + x[1] + '" placeholder="填写名称" autocomplete="off">'
              + '<em class="p4field__ok">✓</em></label>';
          }).join('')
      +     '<div class="p4form__ops">' + btn('stemBasicCheck', '检查') + '<button class="btn btn--quiet" id="stemBasicAnswer">看答案</button></div>'
      +     '<p class="p4feedback" id="stemBasicFb"></p>'
      +   '</div>'
      + '</div>';
    $('#stemBasicCheck').addEventListener('click', checkBasic);
    $('#stemBasicAnswer').addEventListener('click', function () {
      $('#stemBasicInner [data-stem-input="terminal-bud"]').value = '顶芽';
      $('#stemBasicInner [data-stem-input="main-stem"]').value = '主茎';
      $('#stemBasicInner [data-stem-input="node"]').value = '节';
      $('#stemBasicInner [data-stem-input="internode"]').value = '节间';
      $('#stemBasicInner [data-stem-input="lateral-bud"]').value = '侧芽';
    });
    $$('[data-stem-input]', box).forEach(function (inp) {
      inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') checkBasic(); });
    });
    A.hydrate(box);
  }

  function checkBasic() {
    var want = { 'terminal-bud': '顶芽', 'main-stem': '主茎', 'node': '节', 'internode': '节间', 'lateral-bud': '侧芽' };
    var all = true;
    Object.keys(want).forEach(function (k) {
      var inp = $('#stemBasicInner [data-stem-input="' + k + '"]');
      var v = (inp.value || '').replace(/\s/g, '');
      var ok = v === want[k];
      inp.classList.toggle('is-ok', ok);
      inp.classList.toggle('is-bad', !ok);
      if (!ok) all = false;
    });
    var fb = $('#stemBasicFb');
    if (!all) {
      fb.textContent = '还有写错或没写的，再看看图：最上面是顶芽，往下是主茎、节和节间，侧芽长在叶腋里。';
      fb.classList.add('is-on');
      return;
    }
    ST.basic = 'done';
    A.tip('五个部位都填对了');
    A.logEvent('choice', '茎的基本结构：顶芽、主茎、节、节间、侧芽', { screen: 'stemBasic', sub: 'Part 5 · 茎的结构' });
    renderBasic();
  }

  /* 芽的结构：填空 */
  function renderBud() {
    var box = $('#stemBudInner');
    if (!box) return;
    if (ST.bud === 'done') {
      addCards(['budStructure']);
      box.innerHTML = head5('PART 5 · 芽', '芽的结构', '填写正确：生长锥、芽轴、叶原基、腋芽原基、幼叶、腋芽。')
        + '<figure class="fig" style="max-width:820px;margin-left:auto;margin-right:auto">'
        +   '<div class="fig__pane">'
        +     '<p class="fig__label"><b>参考图</b><span class="fig__badge fig__badge--src">策划案参考图</span></p>'
        +     origBlock('stem-bud', '')
        +   '</div>'
        + '</figure>'
        + '<div class="stemcards" style="margin-top:16px">' + flatCard(C5.budStructure) + '</div>'
        + '<div class="p3__end">' + btn('stemBudNext', '下一步：芽的类型') + '</div>';
      $('#stemBudNext').addEventListener('click', function () { A.go('stemBudTypes'); });
      A.hydrate(box);
      return;
    }

    var fields = [
      ['生长锥', 'growing-tip'], ['芽轴', 'bud-axis'], ['叶原基', 'leaf-primordium'],
      ['腋芽原基', 'axillary-bud-primordium'], ['幼叶', 'young-leaf'], ['腋芽', 'axillary-bud']
    ];
    box.innerHTML = head5('PART 5 · 芽', '给芽的六个部位写上名字', '芽是未发育的枝。对照左侧的纵切，在右侧填上名称。')
      + '<div class="p4split">'
      +   '<div class="p4draw p4draw--orig">'
      +     '<p class="fig__label"><b>参考图</b><span class="fig__badge fig__badge--src">策划案参考图</span></p>'
      +     origBlock('stem-bud', '')
      +   '</div>'
      +   '<div class="p4form">'
      +     fields.map(function (x, i) {
            return '<label class="p4field"><span class="p4field__n">' + (i + 1) + '</span>'
              + '<input type="text" data-stem-input="' + x[1] + '" placeholder="填写名称" autocomplete="off">'
              + '<em class="p4field__ok">✓</em></label>';
          }).join('')
      +     '<div class="p4form__ops">' + btn('stemBudCheck', '检查') + '<button class="btn btn--quiet" id="stemBudAnswer">看答案</button></div>'
      +     '<p class="p4feedback" id="stemBudFb"></p>'
      +   '</div>'
      + '</div>';
    $('#stemBudCheck').addEventListener('click', checkBud);
    $('#stemBudAnswer').addEventListener('click', function () {
      fields.forEach(function (x) {
        $('#stemBudInner [data-stem-input="' + x[1] + '"]').value = x[0];
      });
    });
    $$('[data-stem-input]', box).forEach(function (inp) {
      inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') checkBud(); });
    });
    A.hydrate(box);
  }

  function checkBud() {
    var want = {
      'growing-tip': '生长锥', 'bud-axis': '芽轴', 'leaf-primordium': '叶原基',
      'axillary-bud-primordium': '腋芽原基', 'young-leaf': '幼叶', 'axillary-bud': '腋芽'
    };
    var all = true;
    Object.keys(want).forEach(function (k) {
      var inp = $('#stemBudInner [data-stem-input="' + k + '"]');
      var v = (inp.value || '').replace(/\s/g, '');
      var ok = v === want[k];
      inp.classList.toggle('is-ok', ok);
      inp.classList.toggle('is-bad', !ok);
      if (!ok) all = false;
    });
    var fb = $('#stemBudFb');
    if (!all) {
      fb.textContent = '还有写错或没写的：最顶端是生长锥，中央是芽轴，两侧突起是叶原基，外面包着的是幼叶。';
      fb.classList.add('is-on');
      return;
    }
    ST.bud = 'done';
    A.tip('六个部位都填对了');
    A.logEvent('choice', '芽的结构：生长锥、芽轴、叶原基、腋芽原基、幼叶、腋芽', { screen: 'stemBud', sub: 'Part 5 · 芽的结构' });
    renderBud();
  }

  /* 芽的类型：全部展开 */
  function renderBudTypes() {
    addCards(['budTypes']);
    var box = $('#stemBudTypesInner');
    box.innerHTML = head5('PART 5 · 芽', '芽的类型', '按位置、性质、结构、着生方式和活动情况，可以把芽分成不同的类型。')
      + flatCards(['budTypes'])
      + '<div class="p3__end">' + btn('stemBudTypesNext', '下一页：形态特征名词') + '</div>';
    $('#stemBudTypesNext').addEventListener('click', function () { A.go('stemTerms'); });
  }

  /* 形态特征名词：全部展开 */
  function renderTerms() {
    addCards(['morph']);
    var box = $('#stemTermsInner');
    box.innerHTML = head5('PART 5 · 茎', '形态特征的名词解释', '枝上留着一整年的生长记录：叶痕、芽鳞痕、皮孔和枝痕。')
      + flatCards(['morph'])
      + '<figure class="fig" style="max-width:560px;margin-left:auto;margin-right:auto">'
      +   '<div class="fig__pane"><p class="fig__label"><b>参考图</b><span class="fig__badge fig__badge--src">图 5-4 / 图 5-5</span></p>'
      +   origBlock('stem-morph', '') + '</div>'
      + '</figure>'
      + '<div class="p3__end">' + btn('stemTermsNext', '下一页：茎尖结构') + '</div>';
    $('#stemTermsNext').addEventListener('click', function () { A.go('stemTip'); });
  }

  /* 茎尖结构 */
  function renderTip() {
    addCards(['tip']);
    var box = $('#stemTipInner');
    box.innerHTML = head5('PART 5 · 茎尖', '茎尖的三个区', '从顶端向下，茎尖依次分成：分生区（生长锥）、伸长区、成熟区。')
      + '<div class="fig">'
      +   '<div class="fig__grid">'
      +     '<div class="fig__pane"><p class="fig__label"><b>矢量重绘</b><span class="fig__badge">仅供参考</span></p>'
      +       '<div class="stem-svgbox">' + stemTipArt() + '</div></div>'
      +     '<div class="fig__pane">' + origBlock('stem-tip', '') + '</div>'
      +   '</div>'
      +   '<p class="fig__note">图 5-6　茎尖各区的基本结构。分生区（生长锥）→ 伸长区 → 成熟区。</p>'
      + '</div>'
      + flatCards(['tip'])
      + '<div class="p3__end">' + btn('stemTipNext', '下一页：原套-原体假说') + '</div>';
    $('#stemTipNext').addEventListener('click', function () { A.go('stemTunica'); });
  }

  /* 原套-原体 */
  function renderTunica() {
    addCards(['tunica']);
    var box = $('#stemTunicaInner');
    box.innerHTML = head5('PART 5 · 茎尖', '原套-原体假说', '茎尖顶端分生组织的表面细胞与内部细胞，分裂方式不同，形成不同的组织。')
      + flatCards(['tunica'])
      + '<div class="stem-gallery">'
      +   '<figure class="stem-gallery__i">' + origBlock('stem-tunica-1', '') + '</figure>'
      +   '<figure class="stem-gallery__i">' + origBlock('stem-tunica-2', '') + '</figure>'
      +   '<figure class="stem-gallery__i">' + origBlock('stem-tunica-3', '') + '</figure>'
      + '</div>'
      + '<div class="p3__end">' + btn('stemTunicaNext', '下一页：茎的初生生长') + '</div>';
    $('#stemTunicaNext').addEventListener('click', function () { A.go('stemPrimary'); });
  }

  /* 茎的初生生长 */
  function renderPrimaryGrowth() {
    addCards(['primary']);
    var box = $('#stemPrimaryInner');
    var mono = A.getCotyledon() === '单子叶';
    box.innerHTML = head5('PART 5 · 茎', '茎的初生生长', '顶端生长让茎变长；居间生长让节间伸长；叶芽分化产生新的叶原基。')
      + flatCards(['primary'])
      + '<figure class="fig">'
      +   '<div class="fig__pane"><p class="fig__label"><b>教材原文</b><span class="fig__badge fig__badge--src">叶芽的分化</span></p>'
      +   origBlock('stem-leaf-primordium', '') + '</div>'
      +   '<p class="fig__note">叶原基由顶端分生组织平周分裂产生，这种起源方式称为<b>外起源</b>。</p>'
      + '</figure>'
      + '<div class="p3__end">' + btn('stemPrimaryNext', mono ? '看单子叶植物茎结构' : '看双子叶植物茎的初生结构') + '</div>';
    $('#stemPrimaryNext').addEventListener('click', function () {
      A.go(mono ? 'stemMonocot' : 'stemDicotPrimary');
    });
  }

  /* 双子叶茎初生结构：根茎对比表 */
  function renderDicotPrimary() {
    ST.seenDicot = true;
    var box = $('#stemDicotPrimaryInner');
    box.innerHTML = head5('PART 5 · 双子叶茎', '先分清：根和茎的初生结构差在哪', '把根和茎放在同一张表里，看六个部位/功能的差别。')
      + table(['部位', '根', '茎'], [
        ['表皮', '主要负责吸收', '主要负责保护'],
        ['皮层', '无厚角组织', '有厚角组织'],
        ['内皮层', '因需要辅助吸收功能，有内皮层', '无'],
        ['维管束', '相间排列', '外韧无限维管束，数量更多、更大，和茎输送物质的功能协同'],
        ['发育形式', '外始式', '木质部内始式；韧皮部外始式'],
        ['髓', '无', '有']
      ])
      + '<div class="p3__end">' + btn('stemDicotPrimaryNext', '第三步：看双子叶茎的维管束') + '</div>';
    $('#stemDicotPrimaryNext').addEventListener('click', function () { A.go('stemDicotVascular'); });
  }

  /* 双子叶茎初生结构：维管束 */
  function renderDicotVascular() {
    ST.seenDicot = true;
    addCards(['dicotPrimary', 'dicotVascular']);
    var box = $('#stemDicotVascularInner');
    box.innerHTML = head5('PART 5 · 双子叶茎', '茎里的维管束，排成一圈', '横切面上，维管束在茎内环状排列；每个维管束都是外韧无限维管束。')
      + '<div class="stem-two">'
      +   '<div class="p4draw"><p class="fig__label"><b>茎横切</b><span class="fig__badge">环状排列</span></p>' + dicotStemCross() + '</div>'
      +   '<div class="p4draw"><p class="fig__label"><b>一个维管束</b><span class="fig__badge">外韧无限</span></p>' + dicotBundleArt() + '</div>'
      + '</div>'
      + '<div class="p4legend">'
      +   '<span class="p4legend__i"><b>1</b>表皮</span>'
      +   '<span class="p4legend__i"><b>2</b>皮层</span>'
      +   '<span class="p4legend__i"><b>3</b>维管束</span>'
      +   '<span class="p4legend__i"><b>4</b>髓</span>'
      +   '<span class="p4legend__i"><b>5</b>髓射线</span>'
      + '</div>'
      + '<p class="p4hint" style="margin-top:10px">一个维管束中：<b>1</b> 初生韧皮部在外，<b>2</b> 束中形成层在中，<b>3</b> 初生木质部在内。</p>'
      + '<figure class="fig">'
      +   '<div class="fig__pane"><p class="fig__label"><b>策划案参考图</b><span class="fig__badge fig__badge--src">维管束与横切</span></p>'
      +   origBlock('stem-dicot-vascular', '') + '</div>'
      + '</figure>'
      + flatCards(['dicotPrimary', 'dicotVascular'])
      + '<div class="p3__end">' + btn('stemVascularNext', '下一页：双子叶茎的次生生长') + '</div>';
    $('#stemVascularNext').addEventListener('click', function () { A.go('stemDicotSecondary'); });
  }

  /* 双子叶茎次生生长：选择维管形成层 / 木栓形成层 */
  function renderDicotSecondary() {
    ST.seenDicot = true;
    var box = $('#stemDicotSecondaryInner');
    var camDone = ST.viewedCambium ? ' · 已看过' : '';
    var phDone = ST.viewedPhellogen ? ' · 已看过' : '';
    box.innerHTML = head5('PART 5 · 双子叶茎', '茎的次生生长和次生结构', '茎还能继续加粗。先挑一个角度看：维管形成层，或者木栓形成层。')
      + '<div class="stem-choice">'
      +   '<button class="stem-choice__b" id="stemCamGo"><span class="stem-choice__n">01</span><span class="stem-choice__t">观察维管形成层' + camDone + '</span><span class="stem-choice__d">束中形成层 + 束间形成层 → 向外次生韧皮部，向内次生木质部</span></button>'
      +   '<button class="stem-choice__b" id="stemPhellGo"><span class="stem-choice__n">02</span><span class="stem-choice__t">观察木栓形成层' + phDone + '</span><span class="stem-choice__d">向外木栓层，向内栓内层；三者合称周皮</span></button>'
      + '</div>'
      + '<div class="p3__end"><button class="btn btn--quiet" id="stemSecondaryTip">两处都看完后，继续看多年生木本茎结构</button></div>';
    $('#stemCamGo').addEventListener('click', function () {
      A.logEvent('choice', '茎的次生生长：观察维管形成层', { screen: 'stemDicotCambium', sub: 'Part 5 · 茎的次生生长' });
      A.go('stemDicotCambium');
    });
    $('#stemPhellGo').addEventListener('click', function () {
      A.logEvent('choice', '茎的次生生长：观察木栓形成层', { screen: 'stemDicotPhellogen', sub: 'Part 5 · 茎的次生生长' });
      A.go('stemDicotPhellogen');
    });
    $('#stemSecondaryTip').addEventListener('click', function () {
      if (ST.viewedCambium && ST.viewedPhellogen) { A.go('stemWoody'); return; }
      A.tip('先进入任意一个选项；看完后可继续多年生木本茎结构。');
    });
  }

  /* 维管形成层 */
  function renderCambium() {
    ST.seenDicot = true;
    ST.viewedCambium = true;
    addCards(['cambium']);
    var box = $('#stemDicotCambiumInner');
    box.innerHTML = head5('PART 5 · 茎的次生生长', '维管形成层的发生和活动', '束中形成层与束间形成层连成一环；环形成后，向内产生次生木质部，向外产生次生韧皮部。')
      + flatCards(['cambium'])
      + '<div class="stem-camwrap">'
      +   '<div class="stem-camart" id="stemCamArt">' + cambiumArt() + '</div>'
      +   '<div class="stem-camops">' + btn('stemCamPlay', '播一遍次生生长', 'btn--ghost') + '<p class="p4feedback is-on" id="stemCamCap">点击播放</p></div>'
      + '</div>'
      + '<div class="stem-gallery">'
      +   '<figure class="stem-gallery__i">' + origBlock('stem-secondary-1', '') + '</figure>'
      +   '<figure class="stem-gallery__i">' + origBlock('stem-secondary-2', '') + '</figure>'
      + '</div>'
      + '<div class="p3__end">'
      +   '<button class="btn btn--ghost" id="stemCamOther">再看：木栓形成层</button>'
      +   '<button class="btn btn--primary" id="stemCamNext">继续：多年生木本茎结构</button>'
      + '</div>';
    $('#stemCamPlay').addEventListener('click', playCambium);
    $('#stemCamOther').addEventListener('click', function () {
      A.logEvent('choice', '茎的次生生长：再看木栓形成层', { screen: 'stemDicotPhellogen', sub: 'Part 5 · 茎的次生生长' });
      A.go('stemDicotPhellogen');
    });
    $('#stemCamNext').addEventListener('click', function () { A.go('stemWoody'); });
  }

  function playCambium() {
    var art = $('#stemCamArt');
    var cap = $('#stemCamCap');
    if (!art) return;
    art.classList.remove('s1', 's2');
    void art.offsetWidth;
    if (ST.camTimer) clearTimeout(ST.camTimer);
    if (REDUCED) {
      art.classList.add('s1', 's2');
      if (cap) cap.textContent = '次生木质部数量远大于次生韧皮部；茎逐年加粗。';
      return;
    }
    art.classList.add('s1');
    if (cap) cap.textContent = '① 束中形成层的细胞先分裂；束间形成层也恢复分裂能力，连成一环。';
    ST.camTimer = setTimeout(function () {
      art.classList.add('s2');
      if (cap) cap.textContent = '② 向外产生次生韧皮部，向内产生次生木质部；木质部数量远大于韧皮部。';
      ST.camTimer = null;
    }, 1300);
  }

  /* 木栓形成层 */
  function renderPhellogen() {
    ST.seenDicot = true;
    ST.viewedPhellogen = true;
    addCards(['phellogen']);
    var box = $('#stemDicotPhellogenInner');
    box.innerHTML = head5('PART 5 · 茎的次生生长', '木栓形成层的发生与活动', '木栓形成层的首次发生位置因植物而异；它向外形成木栓层，向内形成栓内层。')
      + flatCards(['phellogen'])
      + '<div class="ex__note" style="margin-top:14px"><span>✳</span><span><b>周皮</b>：木栓层、木栓形成层、栓内层三者合称。周皮形成后，表皮和皮层相继死亡脱落。</span></div>'
      + '<div class="p3__end">'
      +   '<button class="btn btn--ghost" id="stemPhellOther">再看：维管形成层</button>'
      +   '<button class="btn btn--primary" id="stemPhellNext">继续：多年生木本茎结构</button>'
      + '</div>';
    $('#stemPhellOther').addEventListener('click', function () {
      A.logEvent('choice', '茎的次生生长：再看维管形成层', { screen: 'stemDicotCambium', sub: 'Part 5 · 茎的次生生长' });
      A.go('stemDicotCambium');
    });
    $('#stemPhellNext').addEventListener('click', function () { A.go('stemWoody'); });
  }

  /* 多年生木本茎 + 树皮问答 */
  function renderWoody() {
    ST.seenDicot = true;
    addCards(['woody']);
    var box = $('#stemWoodyInner');
    box.innerHTML = head5('PART 5 · 多年生木本茎', '年轮、木材与树皮', '一个生长季留下一圈次生木质部。越靠近中央，木材越老。')
      + flatCards(['woody'])
      + '<article class="stem-qa" id="stemQa">'
      +   '<p class="stem-qa__q">为什么树怕剥皮（环剥）而不怕空心？</p>'
      +   '<p class="stem-qa__hint">先想一想：树皮里有什么？空心去掉的又是什么？</p>'
      +   '<button class="btn btn--ghost btn--sm" id="stemQaBtn">看答案</button>'
      +   '<div class="stem-qa__a" id="stemQaA" hidden></div>'
      + '</article>'
      + '<div class="p3__end" id="stemWoodyOps"></div>';
    $('#stemQaBtn').addEventListener('click', function () {
      var a = $('#stemQaA');
      a.hidden = false;
      a.innerHTML = '<div class="kc">'
        + C5.woodyQA.rows.map(function (r) {
          return '<div class="kc__row"><span class="kc__k">' + r[0] + '</span><span class="kc__v">' + r[1] + '</span></div>';
        }).join('')
        + '</div>';
      $('#stemQaBtn').hidden = true;
      addCards(['woodyQA']);
      A.hydrate(a);
    });
    drawWoodyOps();
  }

  function drawWoodyOps() {
    var ops = $('#stemWoodyOps');
    if (!ops) return;
    if (ST.seenMonocot) {
      ops.innerHTML = btn('stemWoodyNext', '进入单双子叶茎的对比');
      $('#stemWoodyNext').addEventListener('click', function () { A.go('stemCompare'); });
    } else {
      ops.innerHTML = '<button class="btn btn--quiet" id="stemWoodySkip">直接看对比</button>'
        + btn('stemWoodyNext', '查看单子叶植物的茎秆结构');
      $('#stemWoodyNext').addEventListener('click', function () {
        A.logEvent('choice', '茎：双子叶看完，查看单子叶植物的茎', { screen: 'stemMonocot', sub: 'Part 5 · 单双子叶茎' });
        A.go('stemMonocot');
      });
      $('#stemWoodySkip').addEventListener('click', function () {
        A.logEvent('choice', '茎：双子叶看完，直接看单双子叶对比', { screen: 'stemCompare', sub: 'Part 5 · 单双子叶茎' });
        A.go('stemCompare');
      });
    }
  }

  /* 单子叶植物茎 */
  function renderMonocot() {
    addCards(['monocot']);
    ST.seenMonocot = true;
    var box = $('#stemMonocotInner');
    box.innerHTML = head5('PART 5 · 单子叶植物茎', '单子叶植物的茎', '维管束散生；没有皮层和中柱的分界；主要结构是表皮、机械组织和基本组织。')
      + flatCards(['monocot'])
      + '<div class="stem-gallery">'
      +   '<figure class="stem-gallery__i">' + origBlock('stem-monocot-1', '') + '</figure>'
      +   '<figure class="stem-gallery__i">' + origBlock('stem-monocot-2', '') + '</figure>'
      +   '<figure class="stem-gallery__i">' + origBlock('stem-monocot-3', '') + '</figure>'
      + '</div>'
      + '<div class="p3__end" id="stemMonocotOps"></div>';
    drawMonocotOps();
  }

  function drawMonocotOps() {
    var ops = $('#stemMonocotOps');
    if (!ops) return;
    if (ST.seenDicot) {
      ops.innerHTML = btn('stemMonocotNext', '进入单双子叶茎的对比');
      $('#stemMonocotNext').addEventListener('click', function () { A.go('stemCompare'); });
    } else {
      ops.innerHTML = '<button class="btn btn--quiet" id="stemMonocotSkip">直接看对比</button>'
        + btn('stemMonocotNext', '查看双子叶植物的茎秆结构');
      $('#stemMonocotNext').addEventListener('click', function () {
        A.logEvent('choice', '茎：单子叶看完，查看双子叶茎', { screen: 'stemDicotPrimary', sub: 'Part 5 · 单双子叶茎' });
        A.go('stemDicotPrimary');
      });
      $('#stemMonocotSkip').addEventListener('click', function () {
        A.logEvent('choice', '茎：单子叶看完，直接看单双子叶对比', { screen: 'stemCompare', sub: 'Part 5 · 单双子叶茎' });
        A.go('stemCompare');
      });
    }
  }

  /* 单双子叶茎的对比 + 完成一轮 */
  function renderCompare() {
    addCards(['compare']);
    var box = $('#stemCompareInner');
    box.innerHTML = head5('PART 5 · 对比', '单子叶与双子叶的茎，差在哪', '把两者的维管束排列、边界、髓腔、中柱鞘和形成层放在一起比较。')
      + table(['结构', '单子叶', '双子叶'], [
        ['维管束排列方式', '散生', '环状'],
        ['皮层和中柱分界', '无', '有'],
        ['髓腔', '有些有、无髓', '有髓、无髓腔'],
        ['中柱鞘', '有', '无'],
        ['束中形成层', '无', '有'],
        ['气腔', '有', '无']
      ])
      + flatCards(['compare'])
      + '<div class="p3__end">'
      +   '<button class="btn btn--ghost" id="stemReview">复习知识卡</button>'
      +   btn('stemToLeaf', '进入 Part 6 · 叶')
      + '</div>';
    $('#stemReview').addEventListener('click', function () { A.openNotes(); });
    $('#stemToLeaf').addEventListener('click', function () { A.go('leafStart'); });
  }

  /* ---------------- 渲染入口 ---------------- */
  function render(name) {
    if (name === 'stemIntro') renderIntro();
    if (name === 'stemBasic') renderBasic();
    if (name === 'stemBud') renderBud();
    if (name === 'stemBudTypes') renderBudTypes();
    if (name === 'stemTerms') renderTerms();
    if (name === 'stemTip') renderTip();
    if (name === 'stemTunica') renderTunica();
    if (name === 'stemPrimary') renderPrimaryGrowth();
    if (name === 'stemDicotPrimary') renderDicotPrimary();
    if (name === 'stemDicotVascular') renderDicotVascular();
    if (name === 'stemDicotSecondary') renderDicotSecondary();
    if (name === 'stemDicotCambium') renderCambium();
    if (name === 'stemDicotPhellogen') renderPhellogen();
    if (name === 'stemWoody') renderWoody();
    if (name === 'stemMonocot') renderMonocot();
    if (name === 'stemCompare') renderCompare();
  }

  global.PART5 = { render: render, reset: reset, state: ST };
})(window);
