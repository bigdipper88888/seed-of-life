/* ============================================================
   Part 4：营养器官 · 根
   根尖分区（填空 / 四区可点）→ 初生结构 → 对比
   ============================================================ */
(function (global) {
  'use strict';

  var A = global.APP;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------------- 数据 ---------------- */
  var ZONES = [
    {
      id: 'cap', name: '根冠', y: 640,
      points: ['细胞较大，覆盖在分生区外面，起<b>保护</b>作用',
               '细胞内含<b>淀粉粒</b>，能感受重力（向地性）',
               '最外层有<b>黏液</b>覆盖，减少在土中推进的摩擦'],
      img: 'rootcap'
    },
    {
      id: 'meri', name: '分生区', y: 545,
      points: ['属于<b>顶端分生组织</b>，是促进根尖生长的主要部位',
               '细胞小、排列紧密、壁薄、核大、质浓',
               '中央有<b>不活动中心</b>：分裂活动弱，受伤时可重新分裂'],
      img: 'meristem'
    },
    {
      id: 'elong', name: '伸长区', y: 450,
      points: ['细胞<b>纵向伸长</b>，给扎根提供推力',
               '开始初步分化，出现<b>环纹导管</b>与筛管',
               '细胞基本丧失分裂能力'],
      img: ''
    },
    {
      id: 'mature', name: '成熟区（根毛区）', y: 240,
      points: ['各种成熟组织已分化完成',
               '表皮细胞外突形成<b>根毛</b>，吸收面积最大',
               '是根尖<b>吸收能力最强</b>的部位'],
      img: ''
    }
  ];

  var P4CARDS = [
    { id: 'p4-root-function', t: '根的主要生理功能', b: '吸收（尤其是<b>根尖</b>）、固着、输导、贮藏与合成。' },
    { id: 'p4-root-types', t: '定根与不定根', b: '<b>定根</b>：发生在特定位置的主根与侧根。<b>不定根</b>：从茎、叶、老根和胚轴上产生，位置不固定。' },
    { id: 'p4-root-systems', t: '直根系与须根系', b: '<b>直根系</b>：由胚根发育成的粗壮主根及其各级侧根组成。<b>须根系</b>：由大量粗细相近的不定根组成、无明显主根，是大多数单子叶植物（小麦、水稻、玉米）的典型根系。' }
  ];

  var ROOT_PRIMARY_CARD = {
    id: 'root-primary-structure',
    title: '根的初生结构',
    rows: [
      ['表皮', '由一层细胞组成，外壁角质化，部分细胞外突形成根毛；主要起保护作用。'],
      ['皮层', '位于表皮与维管柱之间，主要由薄壁细胞组成；内皮层具凯氏带，单子叶植物后期外皮层木栓化。'],
      ['维管柱', '由中柱鞘、初生木质部和初生韧皮部等组成；初生木质部与初生韧皮部相间排列，单子叶植物常有髓。']
    ],
    foot: '由外到内：表皮 → 皮层 → 维管柱。'
  };

  var COMPARE = [
    { k: '内皮层', d: '双子叶：径向壁与横向壁<b>木质化、栓化</b>，形成凯氏带。', m: '单子叶：<b>马蹄形（五面）加厚</b>，只有通道细胞保留凯氏带加厚，负责皮层与维管柱之间的运输。', target: 'endodermis' },
    { k: '皮层', d: '双子叶：皮层不脱落，表皮保持到生长后期。', m: '单子叶：生长后期<b>表皮脱落</b>，皮层外方形成木栓化的<b>外皮层</b>。', target: 'cortex' },
    { k: '髓', d: '双子叶：<b>无髓</b>（大多数，蚕豆等少数例外）。', m: '单子叶：<b>有髓</b>，由薄壁细胞组成。', target: 'pith' },
    { k: '辐射角', d: '双子叶：初生木质部辐射角常在<b>六个以下</b>。', m: '单子叶：辐射角常在<b>六个以上</b>。', target: 'xylem' },
    { k: '次生生长', d: '双子叶：中柱鞘与薄壁细胞具分裂潜能，可<b>次生生长</b>。', m: '单子叶：<b>不产生次生生长</b>，后期维管柱内变成厚壁组织。', target: 'pericycle' }
  ];

  /* ---------------- 根尖 SVG ---------------- */
  function rootTip() {
    var css = '<style>'
      + '.rt text{font-family:"PingFang SC","Microsoft YaHei",sans-serif}'
      + '.rt .band{transition:opacity .25s}'
      + '.rt .num{font-size:19px;font-weight:600;fill:#FBF8EE}'
      + '.rt .dot{fill:#C1663C}'
      + '.rt .lead{stroke:#7A6A4A;stroke-width:1.2;fill:none}'
      + '.rt .lbl{font-size:19px;fill:#3A3428}'
      + '.rt .zone-hit{fill:transparent;cursor:pointer}'
      + '.rt .zone-hit:hover + .zone-fill,.rt .zone-hit.on + .zone-fill{opacity:.16}'
      + '.rt .zone-fill{fill:#C1663C;opacity:0;pointer-events:none;transition:opacity .25s}'
      + '</style>';
    var defs = '<defs>'
      + '<pattern id="cellSmall" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#F4EAD3"/><path d="M0,0H12M0,0V12" stroke="#B9A57E" stroke-width="1"/></pattern>'
      + '<pattern id="cellTall" width="14" height="26" patternUnits="userSpaceOnUse"><rect width="14" height="26" fill="#F7EEDC"/><path d="M0,0H14M0,0V26" stroke="#BCA981" stroke-width="1"/></pattern>'
      + '<pattern id="cellBig" width="26" height="30" patternUnits="userSpaceOnUse"><rect width="26" height="30" fill="#FAF2E2"/><path d="M0,0H26M0,0V30" stroke="#C4B28B" stroke-width="1"/></pattern>'
      + '<pattern id="cellLoose" width="18" height="18" patternUnits="userSpaceOnUse"><rect width="18" height="18" fill="#F1E4C8"/><circle cx="9" cy="9" r="7" fill="none" stroke="#BFA97E" stroke-width="1.2"/></pattern>'
      + '</defs>';

    var body = '<g class="band">'
      /* 成熟区 40..410，两侧根毛 */
      + '<path d="M140,40 L140,410 L300,410 L300,40 Z" fill="url(#cellBig)"/>'
      + '<g stroke="#8A6B45" stroke-width="1.7" fill="none" opacity=".9" stroke-linecap="round">'
      +   '<path d="M140,80 C114,74 98,60 92,40"/><path d="M140,124 C112,120 96,106 88,86"/>'
      +   '<path d="M140,168 C112,166 94,152 86,132"/><path d="M140,212 C114,212 96,200 88,180"/>'
      +   '<path d="M140,256 C114,258 96,246 88,226"/><path d="M140,300 C114,302 96,290 88,270"/>'
      +   '<path d="M140,344 C116,346 100,336 92,318"/><path d="M140,382 C118,384 104,376 96,360"/>'
      +   '<path d="M300,80 C326,74 342,60 348,40"/><path d="M300,124 C328,120 344,106 352,86"/>'
      +   '<path d="M300,168 C328,166 346,152 354,132"/><path d="M300,212 C326,212 344,200 352,180"/>'
      +   '<path d="M300,256 C326,258 344,246 352,226"/><path d="M300,300 C326,302 344,290 352,270"/>'
      +   '<path d="M300,344 C324,346 340,336 348,318"/><path d="M300,382 C322,384 336,376 344,360"/>'
      + '</g>'
      /* 伸长区 410..512 */
      + '<path d="M148,410 L148,512 L292,512 L292,410 Z" fill="url(#cellTall)"/>'
      /* 分生区 512..618 */
      + '<path d="M156,512 L156,618 L284,618 L284,512 Z" fill="url(#cellSmall)"/>'
      /* 根冠：比轴略粗的帽状 */
      + '<path d="M146,618 L146,652 C146,700 178,730 220,736 C262,730 294,700 294,652 L294,618 Z" fill="url(#cellLoose)"/>'
      /* 外形轮廓 */
      + '<path d="M140,40 L140,652 C140,700 172,732 220,738 C268,732 300,700 300,652 L300,40" fill="none" stroke="#3A3428" stroke-width="2.6"/>'
      + '<path d="M140,410 L300,410" stroke="#8A6B45" stroke-width="1.2" stroke-dasharray="5 5" opacity=".5"/>'
      + '<path d="M148,512 L292,512" stroke="#8A6B45" stroke-width="1.2" stroke-dasharray="5 5" opacity=".5"/>'
      + '<path d="M146,618 L294,618" stroke="#8A6B45" stroke-width="1.2" stroke-dasharray="5 5" opacity=".5"/>'
      + '</g>';

    /* 可点击热区 + 编号 */
    var zones = ZONES.map(function (z, i) {
      var rects = {
        cap: 'M140,600 L300,600 L300,745 L140,745 Z',
        meri: 'M148,505 L300,505 L300,600 L148,600 Z',
        elong: 'M140,402 L300,402 L300,505 L140,505 Z',
        mature: 'M84,40 L356,40 L356,402 L84,402 Z'
      };
      var dot = { cap: [352, 690], meri: [352, 560], elong: [352, 455], mature: [352, 190] }[z.id];
      return '<g>'
        + '<path class="zone-hit" data-zone="' + z.id + '" d="' + rects[z.id] + '"/>'
        + '<path class="zone-fill" d="' + rects[z.id] + '"/>'
        + '<line class="lead" x1="' + (z.id === 'cap' ? 296 : 302) + '" y1="' + dot[1] + '" x2="' + (dot[0] - 15) + '" y2="' + dot[1] + '"/>'
        + '<circle class="dot" cx="' + dot[0] + '" cy="' + dot[1] + '" r="15"/>'
        + '<text class="num" x="' + dot[0] + '" y="' + (dot[1] + 7) + '" text-anchor="middle">' + (i + 1) + '</text>'
        + '</g>';
    }).join('');

    return '<svg class="rt fig-svg" viewBox="0 0 440 790" role="img" aria-label="根尖纵切示意">'
      + css + defs + body + zones + '</svg>';
  }

  /* ---------------- 根初生结构（横切） ---------------- */
  function rootCross(type, opts) {
    opts = opts || {};
    var mono = type === 'mono';
    var compact = !!opts.compact;
    var W = 500, H = 470;
    var cx = W / 2, cy = 238;
    var armsCount = mono ? 9 : 4;
    var css = '<style>'
      + '.rc text{font-family:"PingFang SC","Microsoft YaHei",sans-serif}'
      + '.rc .lbl{font-size:17px;fill:#3A3428}'
      + '.rc .lead{stroke:#7A6A4A;stroke-width:1.1;fill:none}'
      + '.rc .cell{fill:none;stroke:#BFAE88;stroke-width:.9;opacity:.55}'
      + '.rc .hl{transition:opacity .25s;opacity:0;pointer-events:none}'
      + '.rc .hl.on{opacity:1}'
      + '</style>';
    var uid = mono ? 'mono' : 'di';
    var defs = '<defs>'
      + '<pattern id="cortexCells-' + uid + '" width="24" height="24" patternUnits="userSpaceOnUse"><rect width="24" height="24" fill="#F8EFDC"/><path d="M0,0H24M0,0V24" stroke="#CDBA90" stroke-width="1.1"/></pattern>'
      + '</defs>';

    var R_EPI = 190, R_COR = 158, R_ENDO = 128, R_PERI = 116, R_STELE = 108;

    /* 木质部：中心圆盘 + 放射臂，合成一个整体星芒 */
    var armLen = mono ? 104 : 100;
    var innerR = mono ? 52 : 18;
    var arms = '';
    for (var i = 0; i < armsCount; i++) {
      var a = (Math.PI * 2 / armsCount) * i - Math.PI / 2;
      var w = Math.PI / armsCount * 0.62;
      var tipX = cx + Math.cos(a) * armLen, tipY = cy + Math.sin(a) * armLen;
      var p1x = cx + Math.cos(a - w) * innerR, p1y = cy + Math.sin(a - w) * innerR;
      var p2x = cx + Math.cos(a + w) * innerR, p2y = cy + Math.sin(a + w) * innerR;
      arms += 'M' + p1x.toFixed(1) + ',' + p1y.toFixed(1) + ' L' + tipX.toFixed(1) + ',' + tipY.toFixed(1) + ' L' + p2x.toFixed(1) + ',' + p2y.toFixed(1) + ' Z ';
    }
    var xylemShape = '<path d="' + arms + '" fill="#D9B461" stroke="#8A6B45" stroke-width="1.4" stroke-linejoin="round"/>'
      + (mono ? '' : '<circle cx="' + cx + '" cy="' + cy + '" r="24" fill="#D9B461" stroke="#8A6B45" stroke-width="1.4"/>');

    /* 韧皮部：臂与臂之间 */
    var phloem = '';
    for (var j = 0; j < armsCount; j++) {
      var a2 = (Math.PI * 2 / armsCount) * j - Math.PI / 2 + Math.PI / armsCount;
      var pr = mono ? 86 : 80;
      var px = cx + Math.cos(a2) * pr, py = cy + Math.sin(a2) * pr;
      phloem += '<ellipse cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" rx="14" ry="9.5" transform="rotate(' + (a2 * 180 / Math.PI).toFixed(1) + ' ' + px.toFixed(1) + ' ' + py.toFixed(1) + ')" fill="#A8BE8E" stroke="#5F7B4E" stroke-width="1.2"/>';
    }

    var pith = mono ? '<circle cx="' + cx + '" cy="' + cy + '" r="46" fill="#F3E7C8" stroke="#C3AF86" stroke-width="1.4"/>' : '';

    /* 编号标记：不再画引线，避免线条交叉 */
    function mark(n, x, y) {
      return '<g class="mk"><circle cx="' + x + '" cy="' + y + '" r="13" fill="#C1663C" stroke="#FFFDF6" stroke-width="2"/>'
        + '<text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle" font-size="14" font-weight="600" fill="#fff">' + n + '</text></g>';
    }
    var dots = compact ? '' : ''
      + mark(1, cx + Math.cos(-2.36) * R_EPI, cy + Math.sin(-2.36) * R_EPI)
      + mark(2, cx + Math.cos(-0.72) * (R_EPI + R_ENDO) / 2, cy + Math.sin(-0.72) * (R_EPI + R_ENDO) / 2)
      + mark(3, cx + Math.cos(3.35) * R_ENDO, cy + Math.sin(3.35) * R_ENDO)
      + mark(4, cx + Math.cos(2.5) * R_PERI * 0.94, cy + Math.sin(2.5) * R_PERI * 0.94)
      + mark(5, cx + 68, cy)
      + (mono ? mark(6, cx, cy - 2) : '');
    var inner = ''
      + '<rect width="' + W + '" height="' + H + '" fill="#FFFDF6"/>'
      /* 表皮 + 皮层 */
      + '<circle cx="' + cx + '" cy="' + cy + '" r="' + R_EPI + '" fill="url(#cortexCells-' + uid + ')" stroke="#3A3428" stroke-width="2.2"/>'
      + '<circle class="hl" data-part="epidermis" cx="' + cx + '" cy="' + cy + '" r="' + R_EPI + '" fill="none" stroke="#C1663C" stroke-width="9"/>'
      + '<circle class="hl" data-part="cortex" cx="' + cx + '" cy="' + cy + '" r="' + R_COR + '" fill="#C1663C" opacity="0"/>'
      /* 内皮层 */
      + '<circle cx="' + cx + '" cy="' + cy + '" r="' + R_ENDO + '" fill="#FBF3DF" stroke="#3A3428" stroke-width="1.8"/>'
      + '<circle class="hl" data-part="endodermis" cx="' + cx + '" cy="' + cy + '" r="' + R_ENDO + '" fill="none" stroke="#C1663C" stroke-width="8"/>'
      + (mono
        ? '<circle cx="' + cx + '" cy="' + cy + '" r="' + R_ENDO + '" fill="none" stroke="#8A6B45" stroke-width="8" stroke-dasharray="30 12" opacity=".5"/>'
        : '<circle cx="' + cx + '" cy="' + cy + '" r="' + R_ENDO + '" fill="none" stroke="#8A6B45" stroke-width="3.4" stroke-dasharray="2 8"/>')
      /* 中柱鞘 */
      + '<circle cx="' + cx + '" cy="' + cy + '" r="' + R_PERI + '" fill="#F7EDD5" stroke="#3A3428" stroke-width="1.3"/>'
      + '<circle class="hl" data-part="pericycle" cx="' + cx + '" cy="' + cy + '" r="' + R_PERI + '" fill="none" stroke="#C1663C" stroke-width="7"/>'
      /* 维管柱内容 */
      + phloem
      + '<g class="hl" data-part="xylem">' + xylemShape + '</g>'
      + xylemShape
      + pith
      + '<g class="hl" data-part="phloem">' + phloem + '</g>'
      + (mono ? '<circle class="hl" data-part="pith" cx="' + cx + '" cy="' + cy + '" r="46" fill="none" stroke="#C1663C" stroke-width="9"/>' : '')
      + dots;

    return '<svg class="rc fig-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img">' + css + defs + inner + '</svg>';
  }

  /* ---------------- 渲染 ---------------- */
  function renderIntro() {
    P4CARDS.forEach(function (c) {
      A.addCard({ id: c.id, title: c.t, rows: [['要点', c.b]] }, true);
    });
    $('#p4Intro').innerHTML = ''
      + '<div class="p3__head">'
      +   '<p class="p3__eyebrow">PART 4 · 营养器官</p>'
      +   '<h2 class="p3__title">根</h2>'
      +   '<p class="p3__lead">看它生长之前，先认识它的根。<br>点开每一张卡，看完后继续。</p>'
      + '</div>'
      + '<div class="p4cards">' + P4CARDS.map(function (c, i) {
        return '<article class="kcard" data-i="' + i + '"><button class="kcard__hd" type="button">'
          + '<span class="kcard__t">' + c.t + '</span>'
          + '<span class="kcard__x"><svg viewBox="0 0 24 24" width="14" height="14"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></span></button>'
          + '<div class="kcard__body"><div class="kcard__in"><div class="kcard__txt">' + c.b + '</div></div></div></article>';
      }).join('') + '</div>'
      + '<div class="p3__end"><button class="btn btn--primary" id="p4GoRoots">点击下方按钮继续</button></div>';
    $$('.kcard__hd', $('#p4Intro')).forEach(function (h) {
      h.addEventListener('click', function () { h.closest('.kcard').classList.toggle('is-open'); });
    });
    $('#p4GoRoots').addEventListener('click', function () { A.go('roots'); });
  }

  /* 根尖：填空 → 变原图 → 四区可点 */
  var tipState = { stage: 'label', visited: {} };
  var lateralsPending = null;

  function renderRoots() {
    var box = $('#rootsInner');
    if (tipState.stage === 'label') {
      box.innerHTML = ''
        + '<div class="p4head">'
        +   '<p class="ex__eyebrow">PART 4 · 根尖</p>'
        +   '<h2 class="ex__title">给根尖的四个分区写上名字</h2>'
        +   '<p class="p4hint">图上的 ①—④ 是四个分区，在右侧填上名称（根冠 / 分生区 / 伸长区 / 成熟区）。全对后，矢量图会变成课本原图。</p>'
        + '</div>'
        + '<div class="p4split">'
        +   '<div class="p4draw">' + rootTip() + '</div>'
        +   '<div class="p4form">'
        +     ZONES.map(function (z, i) {
          return '<label class="p4field"><span class="p4field__n">' + (i + 1) + '</span>'
            + '<input type="text" data-zone-input="' + z.id + '" autocomplete="off" placeholder="填写分区名称">'
            + '<em class="p4field__ok">✓</em></label>';
        }).join('')
        +     '<div class="p4form__ops"><button class="btn btn--primary" id="p4Check">检查</button>'
        +     '<button class="btn btn--quiet" id="p4Answer">看答案</button></div>'
        +     '<p class="p4feedback" id="p4Fb"></p>'
        +   '</div>'
        + '</div>';
      $('#p4Check').addEventListener('click', checkLabels);
      $('#p4Answer').addEventListener('click', function () {
        ZONES.forEach(function (z) {
          var inp = $('[data-zone-input="' + z.id + '"]');
          inp.value = z.name.replace('（根毛区）', '');
        });
        tipState.reveal = true;
      });
      $$('[data-zone-input]').forEach(function (inp) {
        inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') checkLabels(); });
      });
      return;
    }

    if (tipState.stage === 'explore') {
      var visitedCount = Object.keys(tipState.visited).length;
      box.innerHTML = ''
        + '<div class="p4head">'
        +   '<p class="ex__eyebrow">PART 4 · 根尖</p>'
        +   '<h2 class="ex__title">根尖的结构与四个分区</h2>'
        +   '<p class="p4hint">所有知识卡都平铺在下面：先读「结构与功能」，再逐个读四个分区（点卡片标为已读）。四个都读完，继续。</p>'
        + '</div>'
        + '<div class="p4split">'
        +   '<div class="p4draw p4draw--orig">'
        +     '<div class="fig__orig" data-orig="roottip"><img src="img/orig-roottip.png" alt="根尖分区（课本原图）"></div>'
        +     '<p class="fig__note">图 4-1　根尖分区 · 来源：强胜《植物学》第二版</p>'
        +   '</div>'
        +   '<div class="p4form">'
        +     '<article class="zonecard zonecard--sum"><div class="zonecard__body">'
        +       '<div class="kc">'
        +         '<div class="kc__row"><span class="kc__k">结构</span><span class="kc__v"><b>根冠</b> → <b>分生区</b> → <b>伸长区</b> → <b>成熟区（根毛区）</b></span></div>'
        +         '<div class="kc__row"><span class="kc__k">功能</span><span class="kc__v">根尖是实现<b>吸收</b>的主要部位，标志是<b>根毛</b>。</span></div>'
        +       '</div>'
        +     '</div></article>'
        +     '<p class="p4feedback is-on" id="p4Fb2">已读 ' + visitedCount + ' / 4 个分区</p>'
        +   '</div>'
        + '</div>'
        + '<div class="zonegrid">'
        +     ZONES.map(function (z, i) {
          var done = tipState.visited[z.id];
          return '<article class="zonecard' + (done ? ' is-done' : '') + '" data-zone="' + z.id + '">'
            + '<button class="zonecard__hd" type="button"><span class="p4field__n">' + (i + 1) + '</span><b>' + z.name + '</b>'
            + '<span class="zonecard__state">' + (done ? '已读 ✓' : '点击标记已读') + '</span></button>'
            + '<div class="zonecard__body"><ul>'
            + z.points.map(function (p) { return '<li>' + p + '</li>'; }).join('')
            + '</ul>'
            + (z.img && A.ORIGINALS[z.img]
              ? '<div class="fig__orig" data-orig="' + z.img + '" style="margin-top:.6em"><img src="' + A.ORIGINALS[z.img].src + '" alt="' + A.ORIGINALS[z.img].cap + '"></div>'
                + '<p class="fig__note">' + A.ORIGINALS[z.img].cap + ' · 强胜《植物学》第二版</p>'
              : '')
            + '</div></article>';
        }).join('')
        + '</div>'
        + '<div class="p3__end"><button class="btn btn--primary" id="p4Next" ' + (visitedCount === 4 ? '' : 'disabled') + '>继续</button></div>';
      $$('.zonecard__hd', box).forEach(function (h) {
        h.addEventListener('click', function () {
          var card = h.closest('.zonecard');
          if (card.classList.contains('zonecard--sum')) return;
          var zid = card.dataset.zone;
          var wasDone = !!tipState.visited[zid];
          tipState.visited[zid] = true;
          card.classList.add('is-done');
          card.querySelector('.zonecard__state').textContent = '已读 ✓';
          var n = Object.keys(tipState.visited).length;
          $('#p4Fb2').textContent = '已读 ' + n + ' / 4 个分区';
          if (n === 4) $('#p4Next').disabled = false;
          if (!wasDone && A.logEvent) {
            var z = ZONES.filter(function (x) { return x.id === zid; })[0];
            if (z) {
              A.logEvent('knowledge', '根尖 · ' + z.name, {
                screen: 'roots',
                sub: '根尖四区 · 知识卡',
                restore: function () { tipState.stage = 'explore'; tipState.visited[zid] = true; },
                focus: (function (id) {
                  return function () {
                    var c = document.querySelector('.zonecard[data-zone="' + id + '"]');
                    if (c) setTimeout(function () {
                      c.scrollIntoView({ block: 'center', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
                    }, 80);
                  };
                })(zid)
              });
            }
          }
        });
      });
      if (visitedCount === 4) $('#p4Next').disabled = false;
      $('#p4Next').addEventListener('click', function () { A.go('rootprimary'); });
      A.hydrate(box);
      return;
    }
  }

  function checkLabels() {
    var all = true;
    ZONES.forEach(function (z) {
      var inp = $('[data-zone-input="' + z.id + '"]');
      var v = (inp.value || '').replace(/\s/g, '');
      var ok = v === z.name || v === z.name.replace('（根毛区）', '') || (z.id === 'mature' && v === '根毛区');
      inp.classList.toggle('is-ok', ok);
      inp.classList.toggle('is-bad', !ok);
      if (!ok) all = false;
    });
    var fb = $('#p4Fb');
    if (!all) {
      fb.textContent = '还有写错或没写的，再想想：最下面是护着分生区的那一层，往上是细胞最小的、细胞变长的、长根毛的。';
      fb.classList.add('is-on');
      return;
    }
    fb.textContent = '全对！矢量图换成课本原图。';
    fb.classList.add('is-on');
    $('#rootsInner').classList.add('is-revealing');
    /* 不再弹知识卡：直接进入平铺的分区页 */
    setTimeout(function () {
      tipState.stage = 'explore';
      A.addCard({ id: 'root-tip', title: '根尖的结构与功能',
        rows: [['结构', '根冠 → 分生区 → 伸长区 → 成熟区（根毛区）'], ['功能', '根尖是实现吸收的主要部位，标志是根毛']] });
      renderRoots();
    }, 700);
  }

  /* 初生结构 */
  function renderPrimary() {
    var mono = A.getCotyledon() === '单子叶';
    var key = mono ? 'root-monocot' : 'root-dicot';
    var orig = A.ORIGINALS[key];
    A.addCard(ROOT_PRIMARY_CARD, true);
    $('#rootPrimary').innerHTML = ''
      + '<div class="p4head">'
      +   '<p class="ex__eyebrow">PART 4 · 根的初生结构</p>'
      +   '<h2 class="ex__title">' + (mono ? '单子叶' : '双子叶') + '植物根的初生结构</h2>'
      +   '<p class="p4hint">你前面种下的是' + (mono ? '单子叶' : '双子叶') + '种子，所以这里画的是' + (mono ? '单子叶' : '双子叶') + '的根。由外到内：表皮 → 皮层 → 维管柱。</p>'
      + '</div>'
      + '<article class="kcard is-open" style="margin:0 0 16px">'
      +   '<div class="kcard__hd"><span class="kcard__t">' + ROOT_PRIMARY_CARD.title + '</span></div>'
      +   '<div class="kcard__body"><div class="kcard__in"><div class="kcard__txt"><div class="kc">'
      +     ROOT_PRIMARY_CARD.rows.map(function (r) {
            return '<div class="kc__row"><span class="kc__k">' + r[0] + '</span><span class="kc__v">' + r[1] + '</span></div>';
          }).join('')
      +     '</div><p class="kc__foot">' + ROOT_PRIMARY_CARD.foot + '</p></div></div></div>'
      + '</article>'
      + '<figure class="fig" style="margin:0">'
      +   '<div class="fig__grid">'
      +     '<div class="fig__pane">'
      +       '<p class="fig__label"><b>矢量重绘</b><span class="fig__badge">仅供参考</span></p>'
      +       '<div class="fig__svg" data-vec4="' + (mono ? 'mono' : 'di') + '" role="button" tabindex="0">' + rootCross(mono ? 'mono' : 'di') + '</div>'
      +     '</div>'
      +     '<div class="fig__pane">'
      +       '<p class="fig__label"><b>课本原图</b><span class="fig__badge fig__badge--src">强胜《植物学》第二版</span></p>'
      +       '<div class="fig__orig" data-orig="' + key + '" role="button" tabindex="0"><img src="' + orig.src + '" alt="' + orig.cap + '"></div>'
      +     '</div>'
      +   '</div>'
      +   '<p class="fig__note">' + orig.cap + '</p>'
      + '</figure>'
      + '<div class="p4legend">'
      +   [['1', '表皮'], ['2', '皮层'], ['3', '内皮层'], ['4', '中柱鞘'], ['5', '初生木质部']].concat(mono ? [['6', '髓']] : []).map(function (x) {
        return '<span class="p4legend__i"><b>' + x[0] + '</b>' + x[1] + '</span>';
      }).join('')
      + '</div>'
      + '<div class="p3__end"><button class="btn btn--primary" id="p4ToMat">接着看：木质部为什么外始式</button></div>';

    $('#p4ToMat').addEventListener('click', function () { A.go('rootmat'); });
    hydrateRootTerms();
  }

  /* ---------------- 外始式 / 内始式 ---------------- */
  function matDiagram(kind, step) {
    var cx = 150, cy = 150, arms = 4;
    var shapes = '';
    for (var i = 0; i < arms; i++) {
      var a = (Math.PI * 2 / arms) * i - Math.PI / 2;
      var tipX = cx + Math.cos(a) * 84, tipY = cy + Math.sin(a) * 84;
      var w = Math.PI / arms * 0.55;
      var p1x = cx + Math.cos(a - w) * 18, p1y = cy + Math.sin(a - w) * 18;
      var p2x = cx + Math.cos(a + w) * 18, p2y = cy + Math.sin(a + w) * 18;
      shapes += 'M' + p1x.toFixed(1) + ',' + p1y.toFixed(1) + ' L' + tipX.toFixed(1) + ',' + tipY.toFixed(1) + ' L' + p2x.toFixed(1) + ',' + p2y.toFixed(1) + ' Z ';
    }
    /* 原生/后生木质部的位置：根=外始（原生在外），茎=内始（原生在内） */
    var proto = '', meta = '';
    for (var j = 0; j < arms; j++) {
      var a2 = (Math.PI * 2 / arms) * j - Math.PI / 2;
      var rP = kind === 'root' ? 74 : 26;
      var rM = kind === 'root' ? 44 : 58;
      proto += '<circle cx="' + (cx + Math.cos(a2) * rP).toFixed(1) + '" cy="' + (cy + Math.sin(a2) * rP).toFixed(1) + '" r="9"/>';
      meta += '<circle cx="' + (cx + Math.cos(a2) * rM).toFixed(1) + '" cy="' + (cy + Math.sin(a2) * rM).toFixed(1) + '" r="14"/>';
    }
    return '<svg class="mat-svg" viewBox="0 0 300 300" role="img">'
      + '<style>.mat-svg .hub{fill:#F3E7C8;stroke:#C3AF86;stroke-width:1.4}'
      + '.mat-svg .arm{fill:#EADFC2;stroke:#B39B6E;stroke-width:1.4}'
      + '.mat-svg .proto{fill:#C1663C;opacity:0;transform-box:fill-box;transform-origin:center;transition:opacity .4s,transform .4s}'
      + '.mat-svg .meta{fill:#D9B461;stroke:#8A6B45;stroke-width:1.2;opacity:0;transform-box:fill-box;transform-origin:center;transition:opacity .4s,transform .4s}'
      + '.mat-svg.s1 .proto{opacity:1}'
      + '.mat-svg.s2 .proto{opacity:1}'
      + '.mat-svg.s2 .meta{opacity:1}'
      + '.mat-svg .arrow{opacity:0;transition:opacity .4s}'
      + '.mat-svg.s2 .arrow{opacity:1}'
      + '</style>'
      + '<circle cx="' + cx + '" cy="' + cy + '" r="118" fill="#FBF3DF" stroke="#3A3428" stroke-width="1.6"/>'
      + '<path d="' + shapes + '" class="arm"/>'
      + '<circle cx="' + cx + '" cy="' + cy + '" r="16" class="hub"/>'
      + '<g class="meta">' + meta + '</g>'
      + '<g class="proto">' + proto + '</g>'
      + (kind === 'root'
        ? '<g class="arrow"><path d="M' + (cx + 100) + ',' + (cy - 46) + ' L' + (cx + 46) + ',' + (cy - 12) + '" stroke="#7E9A69" stroke-width="2.4" fill="none" marker-end="url(#ah)"/></g>'
        : '<g class="arrow"><path d="M' + (cx + 34) + ',' + (cy - 8) + ' L' + (cx + 92) + ',' + (cy - 44) + '" stroke="#7E9A69" stroke-width="2.4" fill="none" marker-end="url(#ah)"/></g>')
      + '<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 Z" fill="#7E9A69"/></marker></defs>'
      + '</svg>';
  }

  var matStep = { root: 0, stem: 0 };

  function renderMat() {
    $('#rootMat').innerHTML = ''
      + '<div class="p4head">'
      +   '<p class="ex__eyebrow">PART 4 · 初生木质部</p>'
      +   '<h2 class="ex__title">外始式与内始式：谁先成熟</h2>'
      +   '<p class="p4hint">点「播一遍」，看原生木质部与后生木质部的成熟顺序。根是<b>外始式</b>（原生在外），茎是<b>内始式</b>（原生在内）。</p>'
      + '</div>'
      + '<div class="mat">'
      +   '<div class="mat__card">'
      +     '<p class="mat__t">根 · 外始式 <span>exarch</span></p>'
      +     '<div id="matRoot">' + matDiagram('root', 0) + '</div>'
      +     '<p class="mat__cap" id="capRoot">点击播放</p>'
      +     '<button class="btn btn--ghost btn--sm" data-mat="root">播一遍</button>'
      +   '</div>'
      +   '<div class="mat__card">'
      +     '<p class="mat__t">茎 · 内始式 <span>endarch</span></p>'
      +     '<div id="matStem">' + matDiagram('stem', 0) + '</div>'
      +     '<p class="mat__cap" id="capStem">点击播放</p>'
      +     '<button class="btn btn--ghost btn--sm" data-mat="stem">播一遍</button>'
      +   '</div>'
      + '</div>'
      + '<div class="ex__note" style="margin-top:18px"><span>✳</span><span><b>为什么：</b>原生木质部口径小、先成熟，后生木质部口径大、后成熟。根里原生在外、后生在内，水从皮层进来先经过细的、再进入粗的，疏导效率更高；茎里则相反。</span></div>'
      + '<div class="p3__end"><button class="btn btn--primary" id="matNext">看单／双子叶的对比</button></div>';

    $$('[data-mat]').forEach(function (b) {
      b.addEventListener('click', function () { playMat(b.dataset.mat); });
    });
    $('#matNext').addEventListener('click', function () { A.go('rootcompare'); });
  }

  function playMat(kind) {
    var box = kind === 'root' ? $('#matRoot') : $('#matStem');
    var cap = kind === 'root' ? $('#capRoot') : $('#capStem');
    var svg = $('.mat-svg', box);
    svg.classList.remove('s1', 's2');
    void svg.offsetWidth;
    svg.classList.add('s1');
    cap.textContent = '① 原生木质部先成熟（口径小，靠' + (kind === 'root' ? '外' : '内') + '）';
    setTimeout(function () {
      svg.classList.add('s2');
      cap.textContent = '② 后生木质部后成熟（口径大，靠' + (kind === 'root' ? '内' : '外') + '），疏导效率更高';
    }, 1000);
  }

  function hydrateRootTerms() {
    var box = $('#rootPrimary');
    if (!box) return;
    A.hydrate(box);
  }

  /* 对比页 */
  function renderCompare() {
    $('#rootCompare').innerHTML = ''
      + '<div class="p4head">'
      +   '<p class="ex__eyebrow">PART 4 · 对比</p>'
      +   '<h2 class="ex__title">双子叶与单子叶的根，差在哪</h2>'
      +   '<p class="p4hint">指到（或点到）右边任意一条对比，左边的两张切面图会高亮对应的结构。</p>'
      + '</div>'
      + '<div class="cmp">'
      +   '<div class="cmp__draws">'
      +     '<div class="cmp__draw"><p class="fig__label"><b>双子叶</b></p>' + rootCross('di', {compact:true}) + '</div>'
      +     '<div class="cmp__draw"><p class="fig__label"><b>单子叶</b></p>' + rootCross('mono', {compact:true}) + '</div>'
      +   '</div>'
      +   '<div class="cmp__list">'
      +     COMPARE.map(function (c, i) {
        return '<button class="cmp__row" data-target="' + c.target + '"><span class="cmp__k">' + c.k + '</span>'
          + '<span class="cmp__v"><b>双子叶</b>' + c.d + '<br><b>单子叶</b>' + c.m + '</span></button>';
      }).join('')
      +   '</div>'
      + '</div>'
      + '<div class="p3__end">'
      +   '<button class="btn btn--ghost" id="p4Back">回到初生结构</button>'
      +   '<button class="btn btn--quiet" id="p4Review">复习知识卡</button>'
      +   '<button class="btn btn--primary" id="p4Done">完成这一节</button>'
      + '</div>';

    var hi = function (target, on) {
      $$('.cmp__draw .hl').forEach(function (el) {
        if (el.dataset.part === target) el.classList.toggle('on', on);
      });
    };
    $$('.cmp__row').forEach(function (row) {
      row.addEventListener('mouseenter', function () { hi(row.dataset.target, true); });
      row.addEventListener('mouseleave', function () { hi(row.dataset.target, false); });
      row.addEventListener('click', function () {
        var on = row.classList.toggle('is-on');
        hi(row.dataset.target, on);
      });
    });
    $('#p4Back').addEventListener('click', function () { A.go('rootprimary'); });
    $('#p4Review').addEventListener('click', function () { A.openNotes(); });
    $('#p4Done').addEventListener('click', function () {
      if (A.getCotyledon() === '单子叶') {
        A.openModal({
          kicker: 'PART 4 · 次生生长',
          title: '单子叶植物没有次生生长',
          html: '<p>你前面种下的是<b>单子叶</b>种子。单子叶植物的根一般<b>不产生次生生长</b>，发育后期维管柱内的组织会转变成厚壁组织。</p>'
            + '<p style="margin-top:10px">要不要看<b>双子叶</b>植物根的次生生长演示？</p>',
          ok: '看一下',
          alt: '回首页重种',
          onDone: function () {
            if (A.logEvent) A.logEvent('choice', '单子叶：查看双子叶根的次生生长', { screen: 'secondary', sub: 'Part 4 · 次生生长' });
            A.go('secondary');
          },
          onAlt: function () {
            if (A.logEvent) A.logEvent('choice', '单子叶：回首页重新选种', { screen: 'home', sub: 'Part 4 · 次生生长' });
            A.go('home');
            A.tip('已回到首页，可以重新选一颗种子');
          }
        });
        return;
      }
      A.go('secondary');
    });
  }

  /* ============================================================
     次生生长：维管形成层 片段 → 曲线 → 圆环
     ============================================================ */
  var CAM = { w: 560, h: 560, cx: 280, cy: 280, R_OUT: 256, R_PERI: 214, R_ENDO: 204, R_CAM: 130, AMP: 76, ARM: 118, ARM_IN: 32, R_PH: 206 };
  var camStep = 0;
  /* 形成层初始形态：臂顶凹进去（152），凹处鼓出去（152+34=186） */
  function st0() { return { base: CAM.R_CAM, amp: CAM.AMP, span: 0 }; }

  /* 形成层是四芒星：芒尖正对木质部辐射角（0/90/180/270，伸到 base+amp），
     芒与芒之间的弯处（对角线）缩到 base */
  function camR(th, base, amp) {
    var t = Math.abs(Math.cos(2 * th));
    return base + amp * Math.pow(t, 2.2);
  }

  function camSegs(st) {
    var out = [], N = 26;
    for (var k = 0; k < 4; k++) {
      var c = -Math.PI / 4 + k * Math.PI / 2;
      var d = '';
      for (var i = 0; i <= N; i++) {
        var th = c - st.span + (2 * st.span) * (i / N);
        var r = camR(th, st.base, st.amp);
        var x = CAM.cx + Math.cos(th) * r, y = CAM.cy + Math.sin(th) * r;
        d += (i ? 'L' : 'M') + x.toFixed(1) + ',' + y.toFixed(1);
      }
      out.push(d);
    }
    return out;
  }

  /* 与形成层同形的整圈路径：offset 为负=内侧（次生木质部），为正=外侧（次生韧皮部） */
  function ringPath(st, offset) {
    var d = '', N = 120;
    for (var i = 0; i <= N; i++) {
      var th = (Math.PI * 2) * (i / N) - Math.PI / 2;
      var r = camR(th, st.base, st.amp) + offset;
      var x = CAM.cx + Math.cos(th) * r, y = CAM.cy + Math.sin(th) * r;
      d += (i ? 'L' : 'M') + x.toFixed(1) + ',' + y.toFixed(1);
    }
    return d + 'Z';
  }

  function secDiagram() {
    var cx = CAM.cx, cy = CAM.cy;
    var css = '<style>'
      + '.sc text{font-family:"PingFang SC","Microsoft YaHei",sans-serif}'
      + '.sc .pline{fill:none;stroke:#C1663C;stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round}'
      + '.sc .camfill{opacity:0;transition:opacity .8s ease}'
      + '.sc.is-cover .camfill{opacity:.6}'
      + '.sc.is-sec .camfill{opacity:1}'
      + '.sc .secph{opacity:0;transition:opacity .8s ease}'
      + '.sc.is-sec .secph{opacity:1}'
      + '.sc .peridot{opacity:0;transition:opacity .45s ease}'
      + '.sc.is-cover .peridot{opacity:1}'
      + '.sc .div-arrow{opacity:0;transition:opacity .6s ease}'
      + '.sc.is-div .div-arrow{opacity:1}'
      + '.sc .prim-ph{transition:opacity .7s ease}'
      + '.sc.is-sec .prim-ph{opacity:.75}'
      + '</style>';
    var defs = '<defs>'
      + '<pattern id="secCortex" width="22" height="22" patternUnits="userSpaceOnUse">'
      + '<rect width="22" height="22" fill="#F8EFDC"/><path d="M0,0H22M0,0V22" stroke="#CDBA90" stroke-width="1"/></pattern>'
      + '</defs>';

    /* 初生木质部：四臂星芒，臂尖 r=ARM */
    var arms = '';
    for (var i = 0; i < 4; i++) {
      var a = -Math.PI / 2 + i * Math.PI / 2;
      var w = Math.PI / 4 * 0.55;
      var tx = cx + Math.cos(a) * CAM.ARM, ty = cy + Math.sin(a) * CAM.ARM;
      var p1x = cx + Math.cos(a - w) * CAM.ARM_IN, p1y = cy + Math.sin(a - w) * CAM.ARM_IN;
      var p2x = cx + Math.cos(a + w) * CAM.ARM_IN, p2y = cy + Math.sin(a + w) * CAM.ARM_IN;
      arms += 'M' + p1x.toFixed(1) + ',' + p1y.toFixed(1) + ' L' + tx.toFixed(1) + ',' + ty.toFixed(1)
        + ' L' + p2x.toFixed(1) + ',' + p2y.toFixed(1) + ' Z ';
    }

    /* 初生韧皮部：凹处的小块，紧贴形成层外侧 */
    var ph = '';
    for (var j = 0; j < 4; j++) {
      var a2 = -Math.PI / 4 + j * Math.PI / 2;
      var px = cx + Math.cos(a2) * CAM.R_PH, py = cy + Math.sin(a2) * CAM.R_PH;
      ph += '<ellipse class="prim-ph" cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" rx="13" ry="8" transform="rotate('
        + (a2 * 180 / Math.PI).toFixed(1) + ' ' + px.toFixed(1) + ' ' + py.toFixed(1)
        + ')" fill="#6F8C5A" stroke="#42582F" stroke-width="1.2"/>';
    }

    /* 中柱鞘恢复分裂的位置：臂顶外侧 */
    var dots = '';
    for (var m = 0; m < 4; m++) {
      var ad = -Math.PI / 2 + m * Math.PI / 2;
      var dx = cx + Math.cos(ad) * CAM.R_PERI, dy = cy + Math.sin(ad) * CAM.R_PERI;
      dots += '<circle class="peridot" cx="' + dx.toFixed(1) + '" cy="' + dy.toFixed(1)
        + '" r="7" fill="#C1663C" stroke="#FFFDF6" stroke-width="2"/>';
    }

    var camPaths = camSegs(st0()).map(function (d) {
      return '<path class="pline" d="' + d + '"/>';
    }).join('');

    var inner = ''
      + '<rect width="' + CAM.w + '" height="' + CAM.h + '" fill="#FFFDF6"/>'
      + '<circle cx="' + cx + '" cy="' + cy + '" r="' + CAM.R_OUT + '" fill="url(#secCortex)" stroke="#3A3428" stroke-width="2.2"/>'
      + '<circle cx="' + cx + '" cy="' + cy + '" r="' + CAM.R_PERI + '" fill="#FBF3DF" stroke="#3A3428" stroke-width="1.6"/>'
      + '<circle cx="' + cx + '" cy="' + cy + '" r="' + CAM.R_ENDO + '" fill="none" stroke="#3A3428" stroke-width="1.3"/>'
      + '<path class="secph" d="' + ringPath(st0(), 9) + '" fill="none" stroke="#A9C289" stroke-width="12"/>'
      + '<path class="camfill" d="' + ringPath(st0(), -12) + '" fill="#F2DC9E"/>'
      + ph
      + '<path d="' + arms + '" fill="#D9B461" stroke="#8A6B45" stroke-width="1.4" stroke-linejoin="round"/>'
      + '<circle cx="' + cx + '" cy="' + cy + '" r="18" fill="#D9B461" stroke="#8A6B45" stroke-width="1.4"/>'
      + camPaths + dots;

    return '<svg class="fig-svg sc" viewBox="0 0 ' + CAM.w + ' ' + CAM.h + '" role="img" aria-label="维管形成层的发生过程">'
      + css + defs + inner + '</svg>';
  }

  function applyCam(st) {
    var segs = camSegs(st);
    var paths = $$('#camFig .pline');
    for (var i = 0; i < paths.length && i < segs.length; i++) paths[i].setAttribute('d', segs[i]);
    var grow = st.grow || 0;
    var fill = $('#camFig .camfill');
    if (fill) fill.setAttribute('d', ringPath(st, -12 - grow));
    var sph = $('#camFig .secph');
    if (sph) sph.setAttribute('d', ringPath(st, 9 + grow * 0.5));
  }

  function tweenCam(from, to, dur, done) {
    var t0 = performance.now();
    function frame(now) {
      var p = Math.min(1, (now - t0) / dur);
      var e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      var lerp = function (a, b) { return (a || 0) + ((b || 0) - (a || 0)) * e; };
      applyCam({
        base: lerp(from.base, to.base),
        amp: lerp(from.amp, to.amp),
        span: lerp(from.span, to.span),
        grow: lerp(from.grow, to.grow)
      });
      if (p < 1) requestAnimationFrame(frame);
      else if (done) done();
    }
    requestAnimationFrame(frame);
  }

  var CAM_STEPS = [
    { n: '① 片段', cap: '初生组织中提及的<b>薄壁细胞</b>（位于初生木质部与初生韧皮部之间）<b>恢复分裂能力</b>，成为维管形成层的一部分。' },
    { n: '② 扩展相连', cap: '这些细胞向<b>中柱鞘</b>方向扩展，直至彼此相连；正对<b>原生木质部辐射角</b>的中柱鞘细胞也恢复分生能力，与它相连——形成<b>波浪形</b>环状维管形成层。' },
    { n: '③ 圆环', cap: '形成层同时向<b>内</b>（次生木质部）和向<b>外</b>（次生韧皮部）分裂，但<b>向内明显多于向外</b>：内层越积越厚，各段速度趋于一致，波浪就闭合成<b>圆环</b>。' },
    { n: '④ 切向分裂', cap: '维管形成层主要进行<b>切向分裂</b>：向内产生<b>次生木质部</b>（在初生木质部外侧），向外产生<b>次生韧皮部</b>（在初生韧皮部内方）。' }
  ];

  function camSetStep(n, silent) {
    camStep = n;
    $$('#cambiumInner .cam__step').forEach(function (el) {
      el.classList.toggle('is-on', Number(el.dataset.k) <= n);
    });
    var cap = $('#camCap');
    if (cap && n >= 1) cap.innerHTML = CAM_STEPS[n - 1].cap;
    var svg = $('#camFig .sc');
    if (svg) {
      svg.classList.toggle('is-cover', n >= 2);
      svg.classList.toggle('is-sec', n >= 3);
      svg.classList.toggle('is-div', n >= 3);
    }
    var btn = $('#camNext');
    if (btn && !silent) {
      btn.textContent = n === 0 ? '开始演示'
        : n === 1 ? '下一阶段：向中柱鞘扩展'
        : n === 2 ? '怎样变成圆环？'
        : n === 3 ? '看它怎么让根变粗'
        : '完成这一节';
    }
  }

  function playStage(n) {
    if (n === 1) { tweenCam({ base: CAM.R_CAM, amp: CAM.AMP, span: 0 }, { base: CAM.R_CAM, amp: CAM.AMP, span: 0.40 }, 620); camSetStep(1); }
    if (n === 2) { tweenCam({ base: CAM.R_CAM, amp: CAM.AMP, span: 0.40 }, { base: CAM.R_CAM, amp: CAM.AMP, span: Math.PI / 4 }, 800); camSetStep(2); }
    /* 闭合成圆环：半径撑大、波浪拉平；向内堆得比向外快（grow 0→7，外侧只吃一半） */
    if (n === 3) { tweenCam({ base: CAM.R_CAM, amp: CAM.AMP, span: Math.PI / 4, grow: 0 }, { base: 184, amp: 2, span: Math.PI / 4, grow: 7 }, 1000); camSetStep(3); }
    if (n === 4) { tweenCam({ base: 184, amp: 2, span: Math.PI / 4, grow: 7 }, { base: 184, amp: 2, span: Math.PI / 4, grow: 15 }, 950); camSetStep(4); }
  }

  function renderSecondary() {
    var mono = A.getCotyledon() === '单子叶';
    var el = $('#secondaryInner');
    el.innerHTML = ''
      + '<div class="p4head">'
      +   '<p class="ex__eyebrow">PART 4 · 次生生长</p>'
      +   '<h2 class="ex__title">根还能变粗：两层形成层</h2>'
      +   '<p class="p4hint">初生结构建成之后，根还能继续加粗——靠的是一批<b>恢复分裂能力</b>的细胞。先挑一条看。</p>'
      + '</div>'
      + (mono ? '<div class="sec__warn">你前面种下的是<b>单子叶</b>种子。单子叶植物一般<b>没有次生生长</b>，下面的演示按<b>双子叶</b>根绘制。</div>' : '')
      + '<div class="sec__grid">'
      +   '<button class="sec__card" data-sec="cambium">'
      +     '<span class="sec__tag">01 · 让轴加粗</span>'
      +     '<b>维管形成层</b><em>vascular cambium</em>'
      +     '<p>在木质部与韧皮部之间形成一圈不断分裂的细胞：向内产生次生木质部，向外产生次生韧皮部。</p>'
      +     '<span class="sec__go">看三阶段动画 →</span>'
      +   '</button>'
      +   '<button class="sec__card" data-sec="phellogen">'
      +     '<span class="sec__tag">02 · 换一层皮</span>'
      +     '<b>木栓形成层</b><em>cork cambium</em>'
      +     '<p>由中柱鞘细胞恢复分裂而来，向外产生木栓层、向内产生栓内层，三者合称周皮。</p>'
      +     '<span class="sec__go">看要点 →</span>'
      +   '</button>'
      + '</div>'
      + '<div class="p3__end">'
      +   '<button class="btn btn--quiet" id="secBack">回对比页</button>'
      +   '<button class="btn btn--ghost" id="secReview">复习知识卡</button>'
      +   '<button class="btn btn--primary" id="secGo">进入维管形成层</button>'
      + '</div>';
    A.hydrate(el);

    $$('#secondaryInner .sec__card').forEach(function (card) {
      card.addEventListener('click', function () {
        if (card.dataset.sec === 'cambium') { A.go('cambium'); return; }
        A.go('phellogen');
      });
    });
    $('#secBack').addEventListener('click', function () { A.go('rootcompare'); });
    $('#secGo').addEventListener('click', function () { A.go('cambium'); });
    $('#secReview').addEventListener('click', function () { A.openModal({ kicker: '复习', title: '这一节的三句话', html: '<p>1. <b>维管形成层</b>：片段 → 曲线 → 圆环，向内产次生木质部、向外产次生韧皮部。</p><p style="margin-top:8px">2. <b>木栓形成层</b>：向外木栓层、向内栓内层，三者＝周皮。</p><p style="margin-top:8px">3. 只有<b>双子叶</b>植物普遍有次生生长。</p>', ok: '好' }); });
  }

  function renderCambium() {
    camStep = 0;
    $('#cambiumInner').innerHTML = ''
      + '<div class="p4head">'
      +   '<p class="ex__eyebrow">PART 4 · 维管形成层</p>'
      +   '<h2 class="ex__title">片段，到波浪，再到圆环</h2>'
      +   '<p class="p4hint">维管形成层的发生分三步，之后它靠<b>切向分裂</b>让根变粗。点右边的按钮，一步一步看。</p>'
      + '</div>'
      + '<div class="cam">'
      +   '<div class="cam__left">'
      +   '<div class="cam__fig" id="camFig">'
      +     '<p class="fig__label"><b>矢量重绘</b><span class="fig__badge">仅供参考</span></p>'
      +     secDiagram()
      +     '<div class="cam__legend">'
      +       '<span><i style="background:#C1663C"></i>形成层</span>'
      +       '<span><i style="background:#D9B461"></i>初生木质部</span>'
      +       '<span><i style="background:#F2DC9E"></i>次生木质部</span>'
      +       '<span><i style="background:#6F8C5A"></i>初生韧皮部</span>'
      +       '<span><i style="background:#A9C289"></i>次生韧皮部</span>'
      +       '<span><i class="is-ring"></i>中柱鞘 / 内皮层</span>'
      +     '</div>'
      +   '</div>'
      +   '<div class="cam__orig">'
      +     '<p class="fig__label"><b>课本原图</b><span class="fig__badge fig__badge--src">强胜《植物学》第二版</span></p>'
      +     '<div class="fig__orig" data-orig="cambium" role="button" tabindex="0" aria-label="放大查看课本原图">'
      +       '<img src="' + A.ORIGINALS.cambium.src + '" alt="根的次生生长 A-D">'
      +     '</div>'
      +     '<p class="cam__origcap">A 片段　B 波浪　C 圆环　D 次生结构</p>'
      +     '<div class="fig__orig" data-orig="cambium-b" role="button" tabindex="0" aria-label="放大查看 B 图">'
      +       '<img src="' + A.ORIGINALS['cambium-b'].src + '" alt="形成层呈波浪状环形（B）">'
      +     '</div>'
      +     '<p class="cam__origcap">局部放大 B：波浪状形成层，箭头所指为残留的形成层</p>'
      +   '</div>'
      +   '</div>'
      +   '<div class="cam__side">'
      +     '<p class="cam__know"><b>课本原话</b>：初生组织中的<b>薄壁细胞</b>恢复分裂能力，成为维管形成层一部分，向<b>中柱鞘</b>扩展直至相连；正对<b>原生木质部辐射角</b>的中柱鞘细胞也恢复分生能力，与原先的形成层相连，形成<b>波浪形</b>环状维管形成层。</p>'
      +     '<ol class="cam__steps">'
      +       CAM_STEPS.map(function (s, i) {
              return '<li class="cam__step" data-k="' + (i + 1) + '">' + s.n + '</li>';
            }).join('')
      +     '</ol>'
      +     '<p class="cam__cap" id="camCap">按下面的按钮开始：先看薄壁细胞在哪儿恢复分裂。</p>'
      +     '<button class="btn btn--primary" id="camNext">开始演示</button>'
      +   '</div>'
      + '</div>'
      + '<div class="p3__end">'
      +   '<button class="btn btn--ghost" id="camBack">回到次生生长</button>'
      +   '<button class="btn btn--quiet" id="camToPhell">去看木栓形成层</button>'
      + '</div>';
    A.hydrate($('#cambiumInner'));
    camSetStep(0, true);

    $('#camNext').addEventListener('click', function () {
      if (camStep === 0) { playStage(1); return; }
      if (camStep === 1) { playStage(2); return; }
      if (camStep === 2) {
        A.openModal({
          kicker: '想一想',
          title: '怎样让波浪变成圆环？',
          html: '<p>波浪已经连成一圈。要变成整齐的圆环，靠的是这些细胞<b>分裂速度</b>的三条规律：</p>'
            + '<p style="margin-top:10px">1. <b>先恢复的，先分裂、也分裂得快</b>；</p>'
            + '<p>2. <b>向外</b>分裂产生的细胞数量<b>远远少于向内</b>的；</p>'
            + '<p>3. 圆环形成时，各处的分裂速度<b>趋于一致</b>——但第 2 条特性保留。</p>',
          ok: '看它闭合成圆环',
          onDone: function () { playStage(3); }
        });
        camSetStep(2, true);
        var btn = $('#camNext');
        btn.textContent = '看它闭合成圆环';
        return;
      }
      if (camStep === 3) { playStage(4); return; }
      if (camStep === 4) {
        A.openModal({
          kicker: 'PART 4 · 次生生长',
          title: '维管形成层这一段看完了',
          ok: '好',
          alt: '去看木栓形成层',
          onAlt: function () { A.go('secondary'); }
        });
      }
    });
    $('#camBack').addEventListener('click', function () { A.go('secondary'); });
    $('#camToPhell').addEventListener('click', function () { A.go('secondary'); });
  }

  /* ============================================================
     木栓形成层 / 侧根 / 根际微生物
     ============================================================ */
  function phellogenArt() {
    var W = 620, H = 380;
    var css = '<style>'
      + '.ph text{font-family:"PingFang SC","Microsoft YaHei",sans-serif}'
      + '.ph .lb{font-size:16px;fill:#3A3428}'
      + '.ph .ld{stroke:#7A6A4A;stroke-width:1;fill:none;stroke-dasharray:3 3}'
      + '.ph .row{fill:none;stroke:#B9A279;stroke-width:1}'
      + '</style>';
    function bricks(x, y, w, h, cols, rows, fill, stroke) {
      var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.4"/>';
      var cw = w / cols, rh = h / rows;
      for (var r = 1; r < rows; r++) s += '<line x1="' + x + '" y1="' + (y + r * rh) + '" x2="' + (x + w) + '" y2="' + (y + r * rh) + '" class="row"/>';
      for (var r2 = 0; r2 < rows; r2++) {
        for (var c = 1; c < cols; c++) {
          var off = (r2 % 2) ? cw / 2 : 0;
          var xx = x + c * cw + off;
          if (xx < x + w - 1) s += '<line x1="' + xx + '" y1="' + (y + r2 * rh) + '" x2="' + xx + '" y2="' + (y + (r2 + 1) * rh) + '" class="row"/>';
        }
      }
      return s;
    }
    var lbl = function (y, t) { return '<text class="lb" x="430" y="' + y + '">' + t + '</text>'; };
    var lead = function (y1, y2) { return '<path class="ld" d="M330,' + y1 + ' L410,' + y2 + ' L424,' + y2 + '"/>'; };

    var inner = ''
      + '<rect width="' + W + '" height="' + H + '" fill="#FFFDF6"/>'
      /* 外层：正在死亡脱落的表皮与皮层 */
      + bricks(40, 24, 290, 52, 6, 2, '#F0E6D2', '#C9B894')
      /* 木栓层 */
      + bricks(40, 92, 290, 62, 6, 3, '#C9A97A', '#8A6B45')
      /* 木栓形成层 */
      + '<rect x="40" y="162" width="290" height="26" fill="#F2D9C6" stroke="#C1663C" stroke-width="2"/>'
      + '<g stroke="#C1663C" stroke-width="1.6">' + [0,1,2,3,4,5,6,7,8,9].map(function (i) {
          return '<line x1="' + (40 + 29 * (i + 0.5)) + '" y1="162" x2="' + (40 + 29 * (i + 0.5)) + '" y2="188"/>';
        }).join('') + '</g>'
      /* 栓内层 */
      + bricks(40, 196, 290, 58, 6, 3, '#D8E3C6', '#7E9A69')
      /* 内侧皮层 */
      + bricks(40, 262, 290, 86, 5, 3, '#F6EEDC', '#C9B894')

      /* 箭头：向外 / 向内 */
      + '<g stroke="#2C4A36" stroke-width="2.2" fill="none" stroke-linecap="round">'
      + '<path d="M392,175 L392,120" marker-end="url(#phA)"/>'
      + '<path d="M392,175 L392,240" marker-end="url(#phA)"/>'
      + '</g>'
      + '<text class="lb" x="400" y="118" fill="#2C4A36">向外</text>'
      + '<text class="lb" x="400" y="252" fill="#2C4A36">向内</text>'
      + '<defs><marker id="phA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 Z" fill="#2C4A36"/></marker></defs>'

      /* 右侧标注 */
      + lead(50, 70) + lbl(74, '表皮、皮层相继死亡脱落')
      + lead(120, 150) + lbl(154, '木栓层 phellem')
      + lead(175, 210) + lbl(214, '木栓形成层 cork cambium')
      + lead(225, 270) + lbl(274, '栓内层 phelloderm')
      + lbl(332, '皮层 parenchyma');

    return '<svg class="fig-svg ph" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="周皮的三层结构">' + css + inner + '</svg>';
  }

  function renderPhellogen() {
    $('#phellogenInner').innerHTML = ''
      + '<div class="p4head">'
      +   '<p class="ex__eyebrow">PART 4 · 木栓形成层</p>'
      +   '<h2 class="ex__title">给根换一层皮：周皮</h2>'
      +   '<p class="p4hint">根变粗时，表皮被撑破。<b>中柱鞘</b>细胞形成<b>木栓形成层</b>，它切向分裂产生新的保护层。</p>'
      + '</div>'
      + '<div class="cam">'
      +   '<div class="cam__left">'
      +     '<div class="cam__fig">'
      +       '<p class="fig__label"><b>矢量重绘</b><span class="fig__badge">仅供参考</span></p>'
      +       phellogenArt()
      +       '<div class="cam__legend">'
      +         '<span><i style="background:#C9A97A"></i>木栓层</span>'
      +         '<span><i style="background:#C1663C"></i>木栓形成层</span>'
      +         '<span><i style="background:#D8E3C6"></i>栓内层</span>'
      +         '<span><i style="background:#F6EEDC"></i>皮层</span>'
      +       '</div>'
      +     '</div>'
      +     '<div class="cam__orig">'
      +       '<p class="fig__label"><b>课本原图</b><span class="fig__badge fig__badge--src">强胜《植物学》第二版</span></p>'
      +       '<div class="fig__orig" data-orig="phellogen" role="button" tabindex="0" aria-label="放大查看课本原图">'
      +         '<img src="' + A.ORIGINALS.phellogen.src + '" alt="棉根次生生长过程与次生结构">'
      +       '</div>'
      +       '<p class="cam__origcap">图 4-13　A 形成层片段　B 波浪状　C–D 圆环状　E 次生结构（可见木栓层、木栓形成层、栓内层）</p>'
      +       '<div class="fig__orig" data-orig="periderm-cd" role="button" tabindex="0" aria-label="放大查看 C–D 局部">'
      +         '<img src="' + A.ORIGINALS['periderm-cd'].src + '" alt="形成层呈圆环状（C、D）">'
      +       '</div>'
      +       '<p class="cam__origcap">局部放大：C 圆环状形成层；D 示皮层被撑破</p>'
      +     '</div>'
      +   '</div>'
      +   '<div class="cam__side">'
      +     '<p class="cam__know"><b>课本原话</b>：中柱鞘细胞形成<b>木栓形成层</b>，其进行<b>切向分裂</b>——向外产生<b>木栓层</b>，向内产生<b>栓内层</b>；三层合称<b>周皮</b>。周皮形成后，表皮和皮层相继死亡脱落。</p>'
      +     '<ul class="phlist">'
      +       '<li><b>木栓层</b> phellem：高度栓化的死细胞，起主要保护作用</li>'
      +       '<li><b>木栓形成层</b> cork cambium：向外、向内分裂的那一层</li>'
      +       '<li><b>栓内层</b> phelloderm：含叶绿体的生活细胞</li>'
      +     '</ul>'
      +     '<button class="btn btn--primary" id="phNext">接着看：侧根怎么长出来</button>'
      +   '</div>'
      + '</div>'
      + '<div class="p3__end">'
      +   '<button class="btn btn--ghost" id="phBack">回到次生生长</button>'
      +   '<button class="btn btn--quiet" id="phReview">复习知识卡</button>'
      + '</div>';
    A.hydrate($('#phellogenInner'));
    $('#phNext').addEventListener('click', function () { A.go('laterals'); });
    $('#phBack').addEventListener('click', function () { A.go('secondary'); });
    $('#phReview').addEventListener('click', function () {
      A.openModal({ kicker: '复习', title: '周皮的三层', html: '<p><b>木栓层</b>（外，死）→ <b>木栓形成层</b>（中，分裂）→ <b>栓内层</b>（内，活）。三者＝<b>周皮</b>，取代失去作用的表皮与皮层。</p>', ok: '好' });
    });
  }

  /* ---------------- 侧根 ---------------- */
  function rootSystemArt() {
    var W = 560, H = 520;
    var css = '<style>'
      + '.lr text{font-family:"PingFang SC","Microsoft YaHei",sans-serif}'
      + '.lr .main{fill:none;stroke:#C08A5A;stroke-width:7;stroke-linecap:round}'
      + '.lr .lat{fill:none;stroke:#C08A5A;stroke-width:4.5;stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset 1.1s ease}'
      + '.lr.is-grown .lat{stroke-dashoffset:0}'
      + '.lr .hair{stroke:#C9A97A;stroke-width:1.2;opacity:.75}'
      + '.lr .soil{stroke:#7A6A4A;stroke-width:1.5;stroke-dasharray:6 5}'
      + '</style>';
    var hairs = '';
    [[-1, 120], [1, 150], [-1, 190], [1, 230], [-1, 270], [1, 310], [-1, 350]].forEach(function (p) {
      var y = p[1], x = 280 + p[0] * 6;
      for (var k = 0; k < 3; k++) {
        hairs += '<line class="hair" x1="' + (x + p[0] * 2) + '" y1="' + (y + k * 8) + '" x2="' + (x + p[0] * 16) + '" y2="' + (y + k * 8 - 6) + '"/>';
      }
    });
    var laterals = '';
    [[150, -1, 0], [210, 1, .12], [275, -1, .24], [335, 1, .36]].forEach(function (L) {
      var y = L[0], dir = L[1], dl = L[2];
      laterals += '<path class="lat" style="transition-delay:' + dl + 's" pathLength="1" d="M280,' + y
        + ' C' + (280 + dir * 40) + ',' + (y + 6) + ' ' + (280 + dir * 80) + ',' + (y + 18) + ' ' + (280 + dir * 118) + ',' + (y + 54) + '"/>';
    });
    return '<svg class="fig-svg lr" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="主根与侧根">'
      + css
      + '<rect width="' + W + '" height="' + H + '" fill="#FFFDF6"/>'
      + '<line class="soil" x1="40" y1="86" x2="' + (W - 40) + '" y2="86"/>'
      + '<text x="46" y="78" font-size="12" fill="#8A7A5A">土面</text>'
      + '<path d="M272,86 C266,190 264,330 276,472 L286,472 C296,332 294,190 288,86 Z" fill="#C08A5A" stroke="#A06A3E" stroke-width="1.4"/>'
      + hairs
      + laterals
      + '</svg>';
  }

  function renderLaterals() {
    $('#lateralsInner').innerHTML = ''
      + '<div class="p4head">'
      +   '<p class="ex__eyebrow">PART 4 · 侧根</p>'
      +   '<h2 class="ex__title">侧根是从哪儿长出来的</h2>'
      +   '<p class="p4hint">主根在土里长着长着，会从两侧冒出新的根。先猜一猜：这些侧根是<b>从外面</b>发生，还是<b>从里面</b>发生？</p>'
      + '</div>'
      + '<div class="lrwrap">'
      +   '<div class="lrfig" id="lrFig">' + rootSystemArt() + '</div>'
      +   '<div class="lrside">'
      +     '<p class="lrq">侧根发生时，起源在<b>内</b>还是<b>外</b>？</p>'
      +     '<div class="lrop">'
      +       '<button class="btn btn--ghost" data-origin="out">外起源</button>'
      +       '<button class="btn btn--primary" data-origin="in">内起源</button>'
      +     '</div>'
      +     '<p class="lrcap" id="lrCap">选一个看看。</p>'
      +   '</div>'
      + '</div>'
      + '<div class="p3__end">'
      +   '<button class="btn btn--ghost" id="lrBack">回到木栓形成层</button>'
      +   '<button class="btn btn--quiet" id="lrNext" disabled>接着看：根际微生物</button>'
      + '</div>';
    A.hydrate($('#lateralsInner'));

    function showLateralsResult(kind, withModal) {
      var cap = $('#lrCap');
      if (!cap) return;
      if (kind !== 'in') {
        cap.innerHTML = '<b style="color:#C1663C">不对。</b>侧根不是从表面长出来的——它来自根<b>内部</b>的中柱鞘。再选一次。';
        return;
      }
      cap.innerHTML = '对了，<b>内起源</b>。主根一定部位的<b>中柱鞘细胞脱分化</b>（细胞质变浓、液泡化程度低），恢复分裂能力，进行<b>平周分裂</b>，形成三层组织——侧根原分生组织；这些细胞再向各个方向分裂，<b>侧根原基</b>形成，最后顶破皮层伸出来。';
      var lr = $('#lrFig .lr');
      if (lr) lr.classList.add('is-grown');
      var next = $('#lrNext');
      if (next) next.disabled = false;
      if (withModal) {
        A.openModal({
          kicker: 'PART 4 · 侧根',
          title: '内起源：从里面顶出来',
          html: '<p>侧根起源于<b>中柱鞘</b>（内起源）。过程：中柱鞘细胞<b>脱分化</b> → <b>平周分裂</b>成三层 → <b>侧根原分生组织</b> → 向各方向分裂 → <b>侧根原基</b> → 顶破皮层伸出。</p>'
            + '<p style="margin-top:10px"><b>不定根</b>的起源方式相同，但发生的<b>部位不固定</b>（茎、叶、老根、胚轴上都可能）。</p>',
          ok: '明白'
        });
      }
    }

    $$('#lateralsInner [data-origin]').forEach(function (b) {
      b.addEventListener('click', function () {
        var kind = b.dataset.origin;
        var isIn = kind === 'in';
        if (A.logEvent) {
          A.logEvent('choice', isIn ? '侧根起源：内起源' : '侧根起源：外起源（不对）', {
            screen: 'laterals',
            sub: 'Part 4 · 侧根',
            restore: function () { lateralsPending = kind; }
          });
        }
        showLateralsResult(kind, isIn);
      });
    });
    if (lateralsPending) {
      var pending = lateralsPending;
      lateralsPending = null;
      showLateralsResult(pending, false);
    }
    $('#lrBack').addEventListener('click', function () { A.go('phellogen'); });
    $('#lrNext').addEventListener('click', function () { A.go('microbes'); });
  }

  /* ---------------- 根际微生物 ---------------- */
  function noduleArt() {
    var W = 300, H = 200;
    return '<svg class="fig-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="根瘤">'
      + '<path d="M20,120 C90,100 210,140 280,110" fill="none" stroke="#C08A5A" stroke-width="12" stroke-linecap="round"/>'
      + [[90, 96], [150, 122], [214, 108]].map(function (p) {
          return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="26" ry="22" fill="#E4B7B0" stroke="#A85A50" stroke-width="2"/>'
            + '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="15" ry="12" fill="#C98078" opacity=".65"/>';
        }).join('')
      + '</svg>';
  }

  function mycorrhizaArt() {
    var W = 300, H = 200;
    var hyphae = '';
    for (var i = 0; i < 22; i++) {
      var a = (Math.PI * 2 / 22) * i;
      var x1 = 150 + Math.cos(a) * 62, y1 = 100 + Math.sin(a) * 52;
      var x2 = 150 + Math.cos(a + 0.12) * 84, y2 = 100 + Math.sin(a + 0.12) * 72;
      hyphae += '<path d="M' + x1.toFixed(1) + ',' + y1.toFixed(1) + ' Q' + ((x1 + x2) / 2 + 6).toFixed(1) + ',' + ((y1 + y2) / 2 - 8).toFixed(1) + ' ' + x2.toFixed(1) + ',' + y2.toFixed(1) + '"/>';
    }
    return '<svg class="fig-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="外生菌根">'
      + '<g stroke="#8B7BA8" stroke-width="1.6" fill="none" opacity=".85">' + hyphae + '</g>'
      + '<ellipse cx="150" cy="100" rx="60" ry="50" fill="#F6EEDC" stroke="#3A3428" stroke-width="2"/>'
      + '<ellipse cx="150" cy="100" rx="60" ry="50" fill="none" stroke="#8B7BA8" stroke-width="6" opacity=".35"/>'
      + '<ellipse cx="150" cy="100" rx="34" ry="28" fill="#D8E3C6" stroke="#7E9A69" stroke-width="1.6"/>'
      + '</svg>';
  }

  function renderMicrobes() {
    $('#microbesInner').innerHTML = ''
      + '<div class="p4head">'
      +   '<p class="ex__eyebrow">PART 4 · 根际微生物</p>'
      +   '<h2 class="ex__title">根身边的两个伙伴</h2>'
      +   '<p class="p4hint">根在土里不是孤零零的：细菌能进到根里长成<b>根瘤</b>，真菌能和根结成<b>菌根</b>。</p>'
      + '</div>'
      + '<div class="mic">'
      +   '<div class="mic__card">'
      +     '<p class="mic__t">根瘤 <span>root nodule</span></p>'
      +     '<div class="mic__fig">' + noduleArt() + '</div>'
      +     '<p class="mic__p"><b>根瘤细菌</b>或放线菌等入侵植物根部细胞，形成的<b>瘤状共生结构</b>。细菌在其中固氮，植物供给有机养料。</p>'
      +   '</div>'
      +   '<div class="mic__card">'
      +     '<p class="mic__t">菌根 <span>mycorrhiza</span></p>'
      +     '<div class="mic__fig">' + mycorrhizaArt() + '</div>'
      +     '<p class="mic__p">高等植物与某些真菌的<b>共生体</b>：真菌扩大根对<b>水和无机盐</b>的吸收，植物把<b>有机物</b>供给真菌。</p>'
      +   '</div>'
      + '</div>'
      + '<div class="mic__list">'
      +   '<p><b>内生菌根</b>：菌丝经表皮进入<b>皮层细胞腔内</b>，促进根内物质运输、加强吸收（小麦：镰刀菌）。</p>'
      +   '<p><b>外生菌根</b>：菌丝大部分长在幼根表面，形成<b>菌根鞘</b>，只有少数穿入表皮和皮层细胞<b>间隙</b>、不进入细胞内；菌丝代替根毛，所以这类根通常<b>没有根毛</b>。</p>'
      +   '<p><b>内外生菌根</b>：两者兼具。</p>'
      + '</div>'
      + '<div class="mic__orig">'
      +   '<div class="mic__ocard">'
      +     '<p class="fig__label"><b>课本原图</b><span class="fig__badge fig__badge--src">强胜《植物学》第二版</span></p>'
      +     '<div class="fig__orig" data-orig="nodule-form" role="button" tabindex="0" aria-label="放大查看根瘤形成过程">'
      +       '<img src="' + A.ORIGINALS['nodule-form'].src + '" alt="根瘤的形成过程">'
      +     '</div>'
      +     '<p class="cam__origcap">图 4-17　A 根瘤菌　B 根瘤菌进入根毛　C 根瘤菌进入根内　D 蚕豆根通过根瘤的切面</p>'
      +   '</div>'
      +   '<div class="mic__ocard">'
      +     '<p class="fig__label"><b>课本原图</b><span class="fig__badge fig__badge--src">强胜《植物学》第二版</span></p>'
      +     '<div class="fig__orig" data-orig="nodule" role="button" tabindex="0" aria-label="放大查看根的根瘤">'
      +       '<img src="' + A.ORIGINALS.nodule.src + '" alt="根的根瘤">'
      +     '</div>'
      +     '<p class="cam__origcap">图 4-16　左：皮层细胞、有根瘤菌的根瘤细胞、维管束；右：根瘤纵切</p>'
      +   '</div>'
      + '</div>'
      + '<div class="p3__end">'
      +   '<button class="btn btn--ghost" id="mbBack">回到侧根</button>'
      +   '<button class="btn btn--primary" id="mbDone">根的这一部分看完了</button>'
      + '</div>';
    A.hydrate($('#microbesInner'));
    $('#mbBack').addEventListener('click', function () { A.go('laterals'); });
    $('#mbDone').addEventListener('click', function () {
      A.openModal({
        kicker: 'PART 4 · 根',
        title: '根的部分到这里',
        html: '<p>根尖四区 → 初生结构 → 单双子叶对比 → 次生生长（维管形成层、木栓形成层）→ 侧根 → 根际微生物。</p>'
          + '<p style="margin-top:10px">接下来进入 <b>Part 5 · 茎</b>，看看茎如何支撑植物、运输水分和养料。</p>',
        ok: '进入 Part 5 · 茎',
        onDone: function () {
          if (window.PART5) window.PART5.reset();
          A.go('stemIntro');
        },
        alt: '回首页',
        onAlt: function () { A.go('home'); }
      });
    });
  }

  function render(name) {
    if (name === 'p4intro') renderIntro();
    if (name === 'roots') renderRoots();
    if (name === 'rootprimary') renderPrimary();
    if (name === 'rootmat') renderMat();
    if (name === 'rootcompare') renderCompare();
    if (name === 'secondary') renderSecondary();
    if (name === 'cambium') renderCambium();
    if (name === 'phellogen') renderPhellogen();
    if (name === 'laterals') renderLaterals();
    if (name === 'microbes') renderMicrobes();
  }

  function reset() { tipState = { stage: 'label', visited: {} }; lateralsPending = null; }

  global.PART4 = { render: render, reset: reset };
})(window);
