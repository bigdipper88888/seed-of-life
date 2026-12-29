/* ============================================================
   Part 10：种子与果实
   特殊生殖 → 种子发育 → 胚与胚乳 → 种子附属物 → 果实 → 传播 → 回环
   ============================================================ */
(function (global) {
  'use strict';

  var A = global.APP, D = global.DATA;
  var O = A.ORIGINALS || D.ORIGINALS;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var finaleRingTimer = null;
  var finaleClosing = false;

  function head10(kicker, title, lead) {
    return '<div class="p4head">'
      + '<p class="ex__eyebrow">' + kicker + '</p>'
      + '<h2 class="ex__title">' + title + '</h2>'
      + (lead ? '<p class="p4hint">' + lead + '</p>' : '')
      + '</div>';
  }

  function origBlock(key) {
    var o = O[key];
    if (!o) return '';
    return '<div class="fig__orig" data-orig="' + key + '" role="button" tabindex="0" aria-label="放大查看' + o.cap + '">'
      + '<img src="' + o.src + '" alt="' + o.cap + '"></div>'
      + '<p class="fig__note">' + o.cap + '</p>';
  }

  function refFig(key, label) {
    return '<figure class="fig bot-fig">'
      + '<div class="fig__pane">'
      + (label ? '<p class="fig__label"><b>' + label + '</b><span class="fig__badge fig__badge--src">策划案参考</span></p>' : '')
      + origBlock(key)
      + '</div></figure>';
  }

  function flow(items) {
    return '<div class="bot-flow">' + items.map(function (x, i) {
      return (i ? '<span class="bot-flow__arrow">→</span>' : '') + '<span class="bot-flow__item">' + x + '</span>';
    }).join('') + '</div>';
  }

  function nextBtn(id, label) {
    return '<div class="p3__end"><button class="btn btn--primary" id="' + id + '">' + label + '</button></div>';
  }

  var C10 = {
    seedExtra: {
      id: 'seed-extra-reproduction',
      title: '不经过常规受精的种子与果实',
      rows: [
        ['无融合生殖', '有些被子植物不经过雌雄性细胞融合（受精）而产生有胚的种子。'],
        ['多胚现象', '一粒种子（胚珠）中产生两个或两个以上胚的现象。'],
        ['胚状体', '离体培养中由非合子细胞分化形成、类似胚的结构。由体细胞产生胚状体称体细胞胚发生。'],
        ['人工种子', '用有机化合物和营养物质制成人工种皮，包裹组织培养产生的胚状体，形成可播种的颗粒体。'],
        ['单性结实与无籽果实', '不经受精也能结实称单性结实；它必然产生无籽果实，但无籽果实不一定都由单性结实产生。']
      ],
      foot: '有些无籽果实来自胚珠发育受阻，三倍体植物所结果实一般也是无籽果实。'
    },
    seedDev: {
      id: 'seed-dev-mapping',
      title: '胚珠怎样变成种子？',
      rows: [
        ['胚珠', '发育成种子。'],
        ['珠被', '发育成种皮。'],
        ['合子', '发育成胚。'],
        ['受精极核', '发育成胚乳。']
      ],
      foot: '种子的结构，是胚珠在受精之后留下的“发育地图”。'
    },
    embryo: {
      id: 'seed-embryo',
      title: '胚的发育',
      rows: [
        ['双子叶植物（荠菜为例）', '合子极性建立 → 不等横裂为顶细胞和基细胞；基细胞形成胚柄；顶细胞经球形胚、心形胚、鱼雷形胚、马蹄形胚，最终成为成熟胚。'],
        ['单子叶植物', '合子极性建立 → 不等斜向横裂为顶细胞和基细胞 → 梨形胚 → 顶端凹陷 → 成熟胚并分区。'],
        ['单子叶种子的补充结构', '盾片（子叶）、胚芽鞘、外胚叶、胚根鞘、胚轴、胚根、胚芽。']
      ],
      foot: '胚芽、胚轴、胚根、子叶，是成熟胚的四个基本部分。'
    },
    endosperm: {
      id: 'endosperm-types',
      title: '胚乳的发育类型',
      rows: [
        ['核型', '单子叶、双子叶都有；第一次和后续核分裂不形成细胞壁，经历游离核时期，发育到一定阶段才形成细胞壁。'],
        ['细胞型', '双子叶植物；没有游离核时期，细胞分裂后马上形成细胞壁。'],
        ['沼生目型', '单子叶、双子叶都有；第一次分裂为细胞型，之后为核型。']
      ],
      foot: '三型的区别，核心在于核分裂和细胞壁形成的时间关系。'
    },
    fruit: {
      id: 'fruit-structure',
      title: '果实：果皮与种子',
      rows: [
        ['真果', '完全由子房发育而来。例：水稻、小麦、玉米。'],
        ['假果', '除子房外，还有花托、花萼、花冠或整个花序参与形成。例：苹果、梨、菠萝。'],
        ['果皮', '果实成熟后，子房壁成为果皮，可分外果皮、中果皮和内果皮。'],
        ['果实', '果皮 + 种子；果皮由子房壁发育而来。']
      ],
      foot: '果实由子房发育而来；受精后胚珠发育成种子，子房壁发育成果皮。'
    },
    dispersal: {
      id: 'seed-dispersal',
      title: '果实和种子的传播方式',
      rows: [
        ['风力传播', '果实和种子一般小而轻，常有翅或毛等附属物。'],
        ['水力传播', '水生、沼泽植物的果实或种子多形成有利漂浮的结构。'],
        ['人类和动物活动传播', '有刺、钩、黏液、被吞食后经粪便排出等适应。'],
        ['果实弹力传播', '果皮各层细胞含水量不同，成熟干燥后收缩程度不同，可发生爆裂弹出种子。']
      ],
      foot: '植物不像动物那样行走，却把种子交给了风、水、动物和人类。'
    }
  };

  function renderTerms() {
    A.addCard(C10.seedExtra, true);
    var box = $('#seedTermsInner');
    box.innerHTML = head10(
      'PART 10 · 种子与果实的起点',
      '不经过常规受精的种子与果实',
      '有性生殖之外，植物还有一些特殊的生殖与结实方式。它们提示我们：种子和果实的含义，比“受精以后”更宽。'
    )
      + '<div class="bot-grid">'
      +   defCard('无融合生殖', 'APOMIXIS', '有些被子植物不经过雌雄性细胞的融合（受精），也能产生有胚的种子。')
      +   defCard('多胚现象', 'POLYEMBRYONY', '一粒种子（胚珠）中产生两个或两个以上胚的现象。')
      +   defCard('胚状体', 'EMBRYOID', '在植物细胞、组织或器官的离体培养过程中，产生类似胚的结构。由非合子细胞分化形成；从体细胞产生胚状体的过程称为体细胞胚发生。')
      +   defCard('人工种子', 'ARTIFICIAL SEED', '用有机化合物和营养物质制作人工种皮，包裹组织培养产生的胚状体，形成可以播种繁殖的颗粒体；也称体细胞种子。')
      +   defCard('单性结实', 'PARTHENOCARPY', '有些植物可以不经受精作用也能结实。单性结实必然产生无籽果实。')
      +   defCard('无籽果实', 'SEEDLESS FRUIT', '无籽果实并非全由单性结实产生：有些植物的胚珠在发育为种子的过程中受到阻碍，也可形成无籽果实；三倍体植物所结果实一般也为无籽果实。')
      + '</div>'
      + nextBtn('seedTermsNext', '下一页：种子的发育');
    $('#seedTermsNext').addEventListener('click', function () { A.go('seedDev'); });
  }

  function defCard(t, en, b) {
    return '<article class="bot-card"><p class="bot-card__kick">' + en + '</p><h3 class="bot-card__t">' + t + '</h3><p>' + b + '</p></article>';
  }

  function renderSeedDev() {
    A.addCard(C10.seedDev, true);
    var box = $('#seedDevInner');
    box.innerHTML = head10(
      'PART 10 · 种子的发育',
      '胚珠—种子',
      '受精之后，胚珠的各个部分开始各就各位，最终成为一粒种子。点击“胚”，进入胚的发育。'
    )
      + '<div class="bot-grid">'
      +   '<article class="bot-card bot-card--green"><p class="bot-card__kick">DEVELOPMENT MAP</p><h3 class="bot-card__t">胚珠 → 种子</h3>'
      +     mapping('胚珠', '种子') + mapping('珠被', '种皮') + mapping('合子', '胚') + mapping('受精极核', '胚乳')
      +   '</article>'
      +   '<article class="bot-card bot-card--rose"><p class="bot-card__kick">EMBRYO</p><h3 class="bot-card__t">点击胚，进入胚的发育</h3>'
      +     '<p>合子怎样变成一个具有胚芽、胚轴、胚根和子叶的成熟胚？双子叶和单子叶走的是两条不同的路。</p>'
      +     '<button class="btn btn--primary" id="seedEmbryoGo" type="button" style="margin-top:14px">点击胚 → 胚的发育</button></article>'
      + '</div>'
      + '<div class="bot-note"><b>一条发育链</b><span>珠被 → 种皮；合子 → 胚；受精极核 → 胚乳。胚珠最终发育为种子。</span></div>'
      + '<div class="bot-fig-row" style="margin-top:14px">'
      +   '<article class="bot-card"><h3 class="bot-card__t">种皮</h3><p>由珠被发育而来，包在胚和胚乳之外，起保护作用。</p></article>'
      +   '<article class="bot-card"><h3 class="bot-card__t">胚与胚乳</h3><p>合子发育成胚，受精极核发育成胚乳；在无胚乳种子中，胚乳的养分最终被子叶吸收。</p></article>'
      + '</div>'
      + nextBtn('seedDevNext', '下一页：胚的发育');
    $('#seedEmbryoGo').addEventListener('click', function () { A.go('seedEmbryo'); });
    $('#seedDevNext').addEventListener('click', function () { A.go('seedEmbryo'); });
  }

  function mapping(a, b) {
    return '<div class="bot-flow" style="margin-bottom:8px"><span class="bot-flow__item">' + a + '</span><span class="bot-flow__arrow">→</span><span class="bot-flow__item">' + b + '</span></div>';
  }

  function renderEmbryo() {
    A.addCard(C10.embryo, true);
    var box = $('#seedEmbryoInner');
    box.innerHTML = head10(
      'PART 10 · 胚的发育',
      '一枚胚，怎样长成植株的雏形？',
      '双子叶植物以荠菜为例，单子叶植物走另一条路；但都要先建立极性，再经过一系列有规律的细胞分裂与分化。'
    )
      + '<section class="bot-card" style="margin-bottom:14px">'
      +   '<p class="bot-card__kick">DICOT · 荠菜</p><h3 class="bot-card__t">双子叶植物胚的发育</h3>'
      +   '<p>合子建立极性 → 不等横裂为顶细胞和基细胞；基细胞不断横裂发育为胚柄；顶细胞经历纵裂和多个方向分裂，形成球形胚 → 心形胚 → 鱼雷形胚 → 马蹄形胚。</p>'
      +   '<div class="bot-anim" data-bot-steps>'
      +     '<div class="bot-steps"><span class="bot-step">合子</span><span class="bot-step">顶细胞 / 基细胞</span><span class="bot-step">球形胚</span><span class="bot-step">心形胚</span><span class="bot-step">鱼雷形胚</span><span class="bot-step">马蹄形胚 / 成熟胚</span></div>'
      +     '<div class="bot-anim__bar"><i></i></div>'
      +     '<button class="bot-anim__play" type="button">▶ 播放</button>'
      +   '</div>'
      +   '<p class="bot-small">成熟胚含子叶、胚芽、胚轴、胚根。</p>'
      + '</section>'
      + refFig('seed-embryo-dicot', '双子叶植物胚的发育（荠菜）')
      + '<section class="bot-card" style="margin-top:18px">'
      +   '<p class="bot-card__kick">MONOCOT</p><h3 class="bot-card__t">单子叶植物胚的发育</h3>'
      +   '<p>合子极性建立 → 不等斜向横裂为顶细胞和基细胞 → 分裂形成梨形胚 → 顶端一处凹陷，形成成熟胚并分区。</p>'
      +   flow(['合子', '顶细胞 / 基细胞', '梨形胚', '顶端凹陷', '成熟胚'])
      +   '<div class="bot-note"><b>单子叶种子结构补充</b><span>盾片（子叶）、胚芽鞘、外胚叶、胚根鞘、胚轴、胚根、胚芽。</span></div>'
      + '</section>'
      + refFig('seed-embryo-monocot', '单子叶植物胚的发育')
      + nextBtn('seedEmbryoNext', '下一页：胚乳的发育类型');
    bindStepAnimations(box);
    $('#seedEmbryoNext').addEventListener('click', function () { A.go('seedEndosperm'); });
  }

  function renderEndosperm() {
    A.addCard(C10.endosperm, true);
    var box = $('#seedEndospermInner');
    box.innerHTML = head10(
      'PART 10 · 胚乳',
      '胚乳的发育类型',
      '受精极核发育成胚乳。不同植物中，核分裂和细胞壁形成的时间关系不同，于是出现三种类型。'
    )
      + '<div class="bot-table-wrap">'
      +   '<table class="bot-table"><thead><tr><th>类型</th><th>分布</th><th>特点</th></tr></thead><tbody>'
      +     '<tr><td>核型</td><td>单子叶、双子叶都有</td><td>第一次及后续核分裂不产生细胞壁，经历游离核时期；发育到一定时期才形成细胞壁</td></tr>'
      +     '<tr><td>细胞型</td><td>双子叶植物</td><td>没有游离核时期，细胞分裂后马上形成细胞壁</td></tr>'
      +     '<tr><td>沼生目型</td><td>单子叶、双子叶都有</td><td>第一次分裂为细胞型，之后为核型</td></tr>'
      +   '</tbody></table>'
      + '</div>'
      + '<div class="bot-grid" style="margin-top:14px">'
      +   '<article class="bot-card"><h3 class="bot-card__t">看什么？</h3><p>看第一次核分裂是否伴随细胞壁形成，以及后续分裂是游离核式还是细胞式。</p></article>'
      +   '<article class="bot-card"><h3 class="bot-card__t">记忆抓手</h3><p>核型先“ nuclei ”后“cells”；细胞型一开始就有细胞壁；沼生目型是“先细胞、后核”。</p></article>'
      + '</div>'
      + nextBtn('seedEndospermNext', '下一页：种子上的附属物');
    $('#seedEndospermNext').addEventListener('click', function () { A.go('seedAppendages'); });
  }

  function renderAppendages() {
    var box = $('#seedAppendagesInner');
    box.innerHTML = head10(
      'PART 10 · 种子的表面',
      '种子上的附属物',
      '种脐、种孔、种脊、种毛、种阜：它们是胚珠留在种子上的路标，也是传播与识别的小工具。'
    )
      + refFig('seed-appendages', '种子上的附属物')
      + '<div class="bot-grid" style="margin-top:14px">'
      +   '<article class="bot-card"><h3 class="bot-card__t">种脐</h3><p>种子从珠柄上脱落后留下的痕迹，是种子与珠柄相连的位置。</p></article>'
      +   '<article class="bot-card"><h3 class="bot-card__t">种孔</h3><p>来自胚珠的珠孔；花粉管曾由此进入胚珠，种子萌发时也常是胚根突破的位置。</p></article>'
      +   '<article class="bot-card"><h3 class="bot-card__t">种脊</h3><p>在倒生胚珠中，由外珠被与珠柄愈合形成的一条纵脊。</p></article>'
      +   '<article class="bot-card"><h3 class="bot-card__t">种毛与种阜</h3><p>种毛是种皮表皮毛，如棉纤维；种阜是靠近种脐或珠孔的肉质突起，可来自珠柄、外珠被或珠孔区。</p></article>'
      + '</div>'
      + nextBtn('seedAppendagesNext', '下一页：果实');
    $('#seedAppendagesNext').addEventListener('click', function () { A.go('fruit'); });
  }

  function renderFruit() {
    A.addCard(C10.fruit, true);
    var box = $('#fruitInner');
    box.innerHTML = head10(
      'PART 10 · 果实',
      '果实：子房留下的形状',
      '受精之后，子房发育成果实，胚珠发育成种子。被子房壁形成的果皮分三层；如果还有花托、花萼等参与，就成了假果。'
    )
      + '<div class="bot-fig-row">'
      +   refFig('fruit-types', '真果与假果')
      +   refFig('fruit-pericarp', '果皮与种子')
      + '</div>'
      + '<div class="bot-table-wrap" style="margin-top:14px">'
      +   '<table class="bot-table"><thead><tr><th>概念</th><th>含义</th><th>举例</th></tr></thead><tbody>'
      +     '<tr><td>真果</td><td>完全由子房发育而来</td><td>水稻、小麦、玉米</td></tr>'
      +     '<tr><td>假果</td><td>除子房外，还有花托、花萼、花冠或整个花序参与形成</td><td>苹果、梨、菠萝</td></tr>'
      +     '<tr><td>果皮</td><td>子房壁发育而来；分外果皮、中果皮、内果皮</td><td>桃、苹果、柑橘等</td></tr>'
      +     '<tr><td>果实</td><td>果皮 + 种子</td><td>所有被子植物的果实</td></tr>'
      +   '</tbody></table>'
      + '</div>'
      + '<div class="bot-note"><b>从花到果</b><span>子房壁 → 果皮；胚珠 → 种子。受精是大多数植物结实的起点，而单性结实、无籽果实是例外。</span></div>'
      + nextBtn('fruitNext', '下一页：果实和种子的传播');
    $('#fruitNext').addEventListener('click', function () { A.go('dispersal'); });
  }

  function renderDispersal() {
    A.addCard(C10.dispersal, true);
    var box = $('#dispersalInner');
    box.innerHTML = head10(
      'PART 10 · 传播',
      '把下一代，交给远方',
      '植物不能行走，却把种子交给了风、水、动物和人类。果实和种子的形状，常常就是它们的旅行方式。'
    )
      + refFig('dispersal', '果实和种子的传播方式')
      + '<div class="bot-grid" style="margin-top:14px">'
      +   '<article class="bot-card bot-card--green"><h3 class="bot-card__t">风力传播</h3><p>果实和种子一般小而轻，常有翅或毛等附属物。如蒲公英的冠毛、榆和槭的翅果、柳的种毛。</p></article>'
      +   '<article class="bot-card"><h3 class="bot-card__t">水力传播</h3><p>水生、沼泽植物的果实或种子多形成有利漂浮的结构，如莲的莲蓬、椰子的海绵状中果皮。</p></article>'
      +   '<article class="bot-card bot-card--gold"><h3 class="bot-card__t">人类和动物活动传播</h3><p>有刺、钩、黏液，或被吞食后经粪便排出；人类活动是最广泛的一种传播途径。</p></article>'
      +   '<article class="bot-card bot-card--rose"><h3 class="bot-card__t">果实弹力传播</h3><p>果皮各层细胞含水量不同，成熟干燥后收缩程度不同，可发生爆裂弹出种子。如大豆、绿豆的荚果。</p></article>'
      + '</div>'
      + '<div class="bot-note"><b>至此，所有部分结束</b><span>从种子到种子，植物的一生完成了闭环。现在回到 3D 花园，看看你种下的植物。</span></div>'
      + '<div class="p3__end">'
      +   '<button class="btn btn--ghost" id="dispersalReview">复习知识卡</button>'
      +   '<button class="btn btn--primary" id="dispersalNext">进入回环</button>'
      + '</div>';
    $('#dispersalReview').addEventListener('click', function () { A.openNotes(); });
    $('#dispersalNext').addEventListener('click', function () { A.go('finale'); });
  }

  function treeRingSVG() {
    var cx = 600, cy = 400, pts = 120;
    var s = '<svg class="finaleRings__svg" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">';
    s += '<defs><radialGradient id="finaleHeartwood" cx="50%" cy="50%" r="56%">'
      + '<stop offset="0%" stop-color="#6A4E27" stop-opacity=".26"/>'
      + '<stop offset="48%" stop-color="#3A331E" stop-opacity=".17"/>'
      + '<stop offset="100%" stop-color="#0B1510" stop-opacity="0"/>'
      + '</radialGradient></defs>';
    s += '<ellipse cx="600" cy="400" rx="760" ry="590" fill="url(#finaleHeartwood)"/>';
    for (var i = 0; i < 46; i++) {
      var base = 38 + i * 18.2;
      var ox = cx + Math.sin(i * 0.31) * 10 + Math.cos(i * 0.13) * 4;
      var oy = cy + Math.cos(i * 0.27) * 8 + Math.sin(i * 0.11) * 3;
      var major = i % 5 === 0 || i % 9 === 0;
      var d = '';
      for (var k = 0; k < pts; k++) {
        var a = k / pts * Math.PI * 2;
        var wob = 1
          + 0.015 * Math.sin(a * 3 + i * 0.57)
          + 0.010 * Math.sin(a * 5 - i * 0.29)
          + 0.006 * Math.sin(a * 9 + i * 0.91)
          + 0.004 * Math.sin(a * 13 - i * 1.17);
        var rr = base * wob;
        var x = ox + Math.cos(a) * rr * 1.10;
        var y = oy + Math.sin(a) * rr * 0.82;
        d += (k ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
      }
      d += 'Z';
      s += '<path d="' + d + '" fill="none" stroke="'
        + (major ? 'rgba(216,179,100,.30)' : 'rgba(201,162,78,.15)')
        + '" stroke-width="' + (major ? 1.45 : 0.8) + '"/>';
    }
    var cracks = [[-0.28, 190, 520], [2.28, 150, 390], [3.82, 120, 330], [5.25, 210, 400]];
    cracks.forEach(function (c) {
      var d = '';
      for (var j = 0; j <= 12; j++) {
        var t = j / 12;
        var rr = c[1] + t * c[2];
        var a = c[0] + 0.022 * Math.sin(j * 1.5 + c[0] * 2.1) + (j % 2 ? 0.005 : -0.005);
        var x = cx + Math.cos(a) * rr * 1.10;
        var y = cy + Math.sin(a) * rr * 0.82;
        d += (j ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
      }
      s += '<path d="' + d + '" fill="none" stroke="rgba(4,10,7,.55)" stroke-width="2.1" stroke-linecap="round"/>';
    });
    s += '<circle cx="600" cy="400" r="29" fill="rgba(216,180,103,.055)" stroke="rgba(216,179,100,.30)" stroke-width="1.1"/>';
    s += '</svg>';
    return s;
  }

  function renderFinale() {
    finaleClosing = false;
    if (A.completeRound) A.completeRound();
    var growth = $('#finaleGrowth');
    if (growth) {
      growth.innerHTML = treeRingSVG();
      growth.style.animation = 'none';
      void growth.offsetWidth;
      growth.style.animation = '';
    }
    var box = $('#finaleInner');    box.innerHTML = '<div class="finale__ring" id="finaleRing"></div>'
      + '<div class="finale__stage"><div class="finale__canvas" id="finale3dCanvas"></div></div>'
      + '<div class="finale__credits">'
      +   '<blockquote class="finale__quote">'
      +     '<p class="finale__qline">“当一棵树被锯倒，它裸露的致命伤口暴晒在日光下的时候，</p>'
      +     '<p class="finale__qline">可以在它的树桩——墓碑的清晰的剖面上读到它一生的历史：</p>'
      +     '<p class="finale__qline">它的年轮和畸形长势忠实地记录了全部斗争、苦难、病痛，全部好运和兴盛，</p>'
      +     '<p class="finale__qline">也忠实地记下了歉年与丰年、它顶住的侵害、经受住的风暴。”</p>'
      +     '<cite>—— 赫尔曼·黑塞《树木礼赞》</cite>'
      +   '</blockquote>'
      +   '<p class="finale__fin">—— 完 ——</p>'
      + '</div>'
      + '<div class="finale__end"><button class="btn btn--primary" id="finaleHome" type="button">返回首页</button></div>';
    var ring = $('#finaleRing');
    if (ring && A.lifeRingSVG) {
      ring.innerHTML = A.lifeRingSVG();
      animateFinaleRing(ring);
    }
    var host = $('#finale3dCanvas');
    if (host && global.GARDEN3D && global.GARDEN3D.preview) global.GARDEN3D.preview(host);
    $('#finaleHome').addEventListener('click', function () {
      if (finaleClosing) return;
      finaleClosing = true;
      var btn = this;
      btn.disabled = true;
      var curtain = $('#curtain');
      var reduce = global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!curtain || reduce) { A.go('home'); return; }
      curtain.classList.remove('is-closing');
      void curtain.offsetWidth;
      curtain.classList.add('is-closing');
      setTimeout(function () {
        A.go('home');
        curtain.classList.remove('is-closing');
        curtain.classList.add('is-opening');
        setTimeout(function () {
          curtain.classList.remove('is-opening');
          finaleClosing = false;
        }, 1580);
      }, 1780);
    });
  }

  function animateFinaleRing(ring) {
    if (finaleRingTimer) { clearInterval(finaleRingTimer); finaleRingTimer = null; }
    var nodes = $$('.life-node', ring);
    var arc = $('.life-ring-big__arc', ring);
    var num = $('.life-ring-big__num', ring);
    var cap = $('.life-ring-big__cap', ring);
    var N = nodes.length;
    if (!N) return;
    var R = arc ? parseFloat(arc.getAttribute('r')) || 118 : 118;
    var C = 2 * Math.PI * R;
    function paint(n, done) {
      nodes.forEach(function (node, i) {
        node.classList.toggle('is-done', i < n);
        node.classList.toggle('is-on', i === n - 1);
      });
      if (arc) arc.style.strokeDashoffset = C * (1 - n / N);
      if (num) num.textContent = done ? String(N) : String(n);
      if (cap) cap.textContent = done ? '闭环' : '回到种子';
    }
    function finish() {
      nodes.forEach(function (node) { node.classList.add('is-done'); node.classList.remove('is-on'); });
      if (nodes[N - 1]) nodes[N - 1].classList.add('is-on');
      if (arc) arc.style.strokeDashoffset = '0';
      if (num) num.textContent = String(N);
      if (cap) cap.textContent = '闭环';
    }
    var reduce = global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { finish(); return; }
    paint(0, false);
    var i = 0;
    finaleRingTimer = setInterval(function () {
      if (document.body.dataset.screen !== 'finale' || !document.body.contains(ring)) {
        clearInterval(finaleRingTimer);
        finaleRingTimer = null;
        return;
      }
      i++;
      if (i >= N) {
        finish();
        clearInterval(finaleRingTimer);
        finaleRingTimer = null;
        return;
      }
      paint(i, false);
    }, 420);
  }

  /* ---------------- 动画 ---------------- */
  function bindStepAnimations(root) {
    $$('[data-bot-steps]', root).forEach(function (wrap) {
      var steps = $$('.bot-step', wrap);
      var bar = $('.bot-anim__bar i', wrap);
      var btn = $('.bot-anim__play', wrap);
      if (!steps.length) return;
      var timer = null;
      function stop() { if (timer) { clearInterval(timer); timer = null; } }
      function show(n) {
        steps.forEach(function (s, i) { s.classList.toggle('is-on', i <= n); });
        if (bar) bar.style.width = ((n + 1) / steps.length * 100).toFixed(1) + '%';
      }
      function play() {
        stop();
        var i = 0;
        steps.forEach(function (s) { s.classList.remove('is-on'); });
        if (bar) bar.style.width = '0%';
        show(0);
        timer = setInterval(function () {
          if (!document.body.contains(wrap)) { stop(); return; }
          i++;
          if (i >= steps.length) {
            show(steps.length - 1);
            stop();
            if (btn) btn.innerHTML = '↻ 重播';
            return;
          }
          show(i);
        }, 760);
      }
      if (btn) btn.addEventListener('click', play);
      setTimeout(function () { if (document.body.contains(wrap)) play(); }, 650);
    });
  }

  function render(name) {
    if (name === 'seedTerms') renderTerms();
    if (name === 'seedDev') renderSeedDev();
    if (name === 'seedEmbryo') renderEmbryo();
    if (name === 'seedEndosperm') renderEndosperm();
    if (name === 'seedAppendages') renderAppendages();
    if (name === 'fruit') renderFruit();
    if (name === 'dispersal') renderDispersal();
    if (name === 'finale') renderFinale();
  }

  global.PART10 = { render: render };
})(window);
