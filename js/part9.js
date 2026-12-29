/* ============================================================
   Part 9：花 · 被子植物的有性生殖
   花的结构 → 花芽分化 → 花药与花粉 → 雌蕊与胚囊 → 传粉 → 双受精
   ============================================================ */
(function (global) {
  'use strict';

  var A = global.APP, D = global.DATA;
  var O = A.ORIGINALS || D.ORIGINALS;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function head9(kicker, title, lead) {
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

  function refFig(key, label, cls) {
    return '<figure class="fig bot-fig ' + (cls || '') + '">'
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

  var C9 = {
    repro: {
      id: 'flower-reproduction-modes',
      title: '植物的繁殖方式',
      rows: [
        ['营养繁殖', '营养体的一部分直接从母体分离形成独立个体。'],
        ['无性生殖 / 孢子生殖', '形成具有繁殖能力的孢子，适宜条件下脱离母体并萌发为新个体。'],
        ['有性生殖', '产生精、卵细胞，两者结合形成合子；后代具有双亲遗传特性，生活力和适应性更广。']
      ],
      foot: '有性生殖器官系统是花、果实、种子；生殖转变以花的形成为标志。'
    },
    flowerParts: {
      id: 'flower-parts',
      title: '花由哪些部分组成？',
      rows: [
        ['花梗（花柄）', '着生花的长轴状结构，输送物质。'],
        ['花托', '花柄顶端，花的各部分着生其上，有分类学意义。'],
        ['花萼', '最外层，由若干萼片组成，保护幼花、幼果，可进行光合作用。'],
        ['花冠', '花萼内侧，由若干花瓣组成；颜色、芳香与昆虫传粉有关，并保护内部幼小雄蕊和雌蕊。'],
        ['雄蕊群', '一朵花内所有雄蕊的总称；每枚雄蕊由花药和花丝组成。'],
        ['雌蕊群', '一朵花内所有雌蕊的总称；每个雌蕊包括柱头、花柱、子房。']
      ],
      foot: '完全花：花萼、花冠、雄蕊、雌蕊齐全。'
    },
    anther: {
      id: 'flower-anther-wall',
      title: '花药的壁层与绒毡层',
      rows: [
        ['表皮', '最外层，保护；有气孔，外面有角质膜。'],
        ['纤维层', '成熟时失水，使花药开裂、散发花粉；与保护、营养和开裂有关。'],
        ['中层', '保护、提供养分，后期解体。'],
        ['绒毡层', '保护并提供营养后解体；合成分泌胼胝质酶；合成蛋白质，构成花粉外壁蛋白质，被柱头识别。']
      ],
      foot: '未成熟花粉囊由外至内：表皮、纤维层、中层、绒毡层（壁层）→ 花粉母细胞。'
    },
    embryoSac: {
      id: 'flower-embryo-sac',
      title: '成熟胚囊：7 细胞 8 核',
      rows: [
        ['卵细胞', '受精后形成胚。卵细胞和助细胞合称卵器。'],
        ['助细胞 ×2', '有丝状器，传递营养；花粉管到达前其中一个解体，为花粉管提供空间；分泌向化性物质引导花粉管。'],
        ['中央细胞 ×1', '有两个极核；受精后形成胚乳。'],
        ['反足细胞 ×3', '吸收、转运营养。']
      ],
      foot: '雌性生殖单位：卵细胞、助细胞、中央细胞；完成接受花粉管、释放精子并实现雌雄配子融合。'
    },
    pollination: {
      id: 'flower-pollination',
      title: '传粉方式与异花传粉的适应',
      rows: [
        ['自花传粉', '花粉落在同一朵花雌蕊的柱头上；往往闭花授粉。例：豌豆、小麦、大麦、番茄、豆类。'],
        ['异花传粉', '花粉落到另一朵花雌蕊的柱头上；后代生活力和适应性更强。例：向日葵、玉米、瓜类、苹果。'],
        ['异花传粉的适应', '单性花、雌雄异熟、雌雄异长、自花不孕。']
      ],
      foot: '传粉是成熟花粉借外力传到雌蕊柱头上的过程。'
    },
    fertilization: {
      id: 'flower-double-fertilization',
      title: '双受精',
      rows: [
        ['受精', '卵细胞和精细胞相互融合的过程。'],
        ['双受精', '花粉管释放出两个精子：一个与卵细胞融合形成二倍体受精卵，另一个与两个极核融合形成三倍体初生胚乳核。'],
        ['意义', '双受精是被子植物特有的现象。']
      ],
      foot: '卵细胞、极核同时和两个精子分别完成融合。'
    }
  };

  /* ---------------- 页面 ---------------- */
  function renderRepro() {
    A.addCard(C9.repro, true);
    var box = $('#flowerReproInner');
    box.innerHTML = head9(
      'PART 9 · 花的开始',
      '先了解一些繁殖方式',
      '植物怎样把一个自己，变成更多的自己？先看营养繁殖、无性生殖和有性生殖，再进入花的世界。'
    )
      + '<div class="bot-grid bot-grid--3">'
      +   '<article class="bot-card bot-card--green"><p class="bot-card__kick">VEGETATIVE</p><h3 class="bot-card__t">营养繁殖</h3><p>营养体的一部分直接从母体分离形成独立个体。</p></article>'
      +   '<article class="bot-card bot-card--gold"><p class="bot-card__kick">ASEXUAL / SPORE</p><h3 class="bot-card__t">无性生殖 / 孢子生殖</h3><p>形成具有繁殖能力的孢子；适宜条件下脱离母体并萌发为新个体。</p></article>'
      +   '<article class="bot-card bot-card--rose"><p class="bot-card__kick">SEXUAL</p><h3 class="bot-card__t">有性生殖</h3><p>精、卵细胞结合形成合子；后代具有双亲遗传特性，生活力和适应性更广。</p></article>'
      + '</div>'
      + '<div class="bot-note"><b>有性生殖器官系统</b><span>花、果实、种子。生殖转变以花的形成为标志；感受态机制由外界环境和内部因子共同作用，诱导开花。</span></div>'
      + '<figure class="fig" style="max-width:760px;margin-left:auto;margin-right:auto"><div class="fig__pane"><p class="fig__label"><b>繁殖方式的三种路径</b></p>'
      +   flow(['营养体的一部分', '新个体']) + '<div style="height:10px"></div>' + flow(['孢子', '新个体']) + '<div style="height:10px"></div>' + flow(['精 + 卵', '合子', '新个体'])
      + '</div></figure>'
      + nextBtn('flowerReproNext', '下一页：花的结构');
    $('#flowerReproNext').addEventListener('click', function () { A.go('flowerIntro'); });
  }

  function renderIntro() {
    A.addCard(C9.flowerParts, true);
    var box = $('#flowerIntroInner');
    box.innerHTML = head9(
      'PART 9 · 花的结构',
      '花：适应生殖的变态短枝',
      '花是适应生殖的变态短枝。先看花梗、花托、花萼、花冠、雄蕊群和雌蕊群，再理解什么是一朵完全花。'
    )
      + '<div class="bot-grid bot-grid--3">'
      +   partsCard('花梗（花柄）', 'PEDICEL', '着生花的长轴状结构，输送物质。', 'green')
      +   partsCard('花托', 'RECEPTACLE', '花柄顶端，花的各部分着生其上，有分类学意义。', 'green')
      +   partsCard('花萼', 'CALYX', '最外层，由若干萼片组成；保护幼花、幼果，并可进行光合作用。', 'gold')
      +   partsCard('花冠', 'COROLLA', '花萼内侧，由若干花瓣组成；颜色、芳香与昆虫传粉有关，保护内部雌雄蕊群。', 'rose')
      +   partsCard('雄蕊群', 'ANDROECIUM', '一朵花内所有雄蕊的总称，位于花冠内；每枚雄蕊由花药和花丝组成。', 'gold')
      +   partsCard('雌蕊群', 'GYNOECIUM', '一朵花内所有雌蕊的总称；每个雌蕊包括柱头、花柱和子房。', 'rose')
      + '</div>'
      + '<div class="bot-note"><b>完全花</b><span>花萼、花冠、雄蕊、雌蕊齐全。缺少其中任一部分，就不是完全花。</span></div>'
      + '<div class="bot-split" style="margin-top:16px">'
      +   '<article class="bot-card"><p class="bot-card__kick">FLOWER FORMULA</p><h3 class="bot-card__t">花的四个轮</h3>'
      +     flow(['花萼', '花冠', '雄蕊群', '雌蕊群'])
      +     '<p class="bot-small" style="margin-top:8px">从外到内：萼片 → 花瓣 → 雄蕊 → 雌蕊。</p></article>'
      +   '<article class="bot-card"><p class="bot-card__kick">COMPLETE FLOWER</p><h3 class="bot-card__t">完全花的四个部分</h3>'
      +     '<ul class="bot-list"><li><b>花萼</b><span>若干萼片，保护幼花、幼果。</span></li><li><b>花冠</b><span>若干花瓣，吸引昆虫并保护内部。</span></li><li><b>雄蕊</b><span>花药 + 花丝。</span></li><li><b>雌蕊</b><span>柱头 + 花柱 + 子房。</span></li></ul></article>'
      + '</div>'
      + nextBtn('flowerIntroNext', '下一页：花芽分化');
    $('#flowerIntroNext').addEventListener('click', function () { A.go('flowerBud'); });
  }

  function partsCard(t, en, b, tone) {
    return '<article class="bot-card bot-card--' + tone + '"><p class="bot-card__kick">' + en + '</p><h3 class="bot-card__t">' + t + '</h3><p>' + b + '</p></article>';
  }

  function renderBud() {
    var box = $('#flowerBudInner');
    box.innerHTML = head9(
      'PART 9 · 花芽分化',
      '生长锥的另一条路',
      '花芽分化：生长锥不再产生叶原基，而开始分化各花部原基，最终发育为花或花序。'
    )
      + '<div class="bot-note"><b>生殖转变</b><span>花的形成是植物从营养生长转向生殖生长的标志；外界环境和内部因子共同作用，诱导开花。</span></div>'
      + '<div class="bot-grid">'
      +   '<article class="bot-card bot-card--rose"><p class="bot-card__kick">PEACH · 单花</p><h3 class="bot-card__t">桃：单花的花芽分化</h3>'
      +     flow(['萼片原基', '花瓣原基', '雄蕊原基', '雌蕊原基'])
      +     '<p style="margin-top:10px">没有副萼，花部原基按萼片 → 花瓣 → 雄蕊 → 雌蕊的顺序发生。</p></article>'
      +   '<article class="bot-card bot-card--gold"><p class="bot-card__kick">COTTON · 单花 + 副萼</p><h3 class="bot-card__t">棉花：有副萼的单花</h3>'
      +     flow(['副萼原基', '花萼原基', '花瓣 + 雄蕊原基', '雌蕊原基'])
      +     '<p style="margin-top:10px">先出现副萼原基，再出现花萼、花瓣与雄蕊、雌蕊原基。</p></article>'
      +   '<article class="bot-card bot-card--green" style="grid-column:1/-1"><p class="bot-card__kick">RAPESEED · 花序</p><h3 class="bot-card__t">油菜：花序的分化</h3>'
      +     flow(['花序原基', '花序轴伸长', '基部小花原基', '花萼 → 雌蕊 → 雄蕊 → 花瓣'])
      +     '<p style="margin-top:10px">花序原基基部着生小花原基；花序原基伸长生长形成花序轴。小花原基的分化顺序是花萼 → 雌蕊 → 雄蕊 → 花瓣。</p></article>'
      + '</div>'
      + nextBtn('flowerBudNext', '下一页：花药的结构');
    $('#flowerBudNext').addEventListener('click', function () { A.go('flowerAnther'); });
  }

  function renderAnther() {
    A.addCard(C9.anther, true);
    var box = $('#flowerAntherInner');
    box.innerHTML = head9(
      'PART 9 · 雄蕊',
      '花药的结构',
      '花药由花粉囊和药隔组成。花粉囊通常 4 个，少数 2 个；从外到内，是表皮、纤维层、中层、绒毡层和花粉母细胞。'
    )
      + refFig('flower-anther', '花药的结构与发育', 'bot-fig--tall')
      + '<div class="bot-table-wrap">'
      +   '<table class="bot-table"><thead><tr><th>壁层</th><th>位置 / 特点</th><th>功能</th></tr></thead><tbody>'
      +     '<tr><td>表皮</td><td>最外层</td><td>保护；有气孔，外面有角质膜</td></tr>'
      +     '<tr><td>纤维层</td><td>表皮内，又称药室内壁</td><td>成熟时失水，使花药开裂、散发花粉；与保护、营养、开裂有关</td></tr>'
      +     '<tr><td>中层</td><td>纤维层和绒毡层之间</td><td>保护、提供养分；后期解体</td></tr>'
      +     '<tr><td>绒毡层</td><td>壁层最内层</td><td>保护、提供营养后解体；合成分泌胼胝质酶；合成蛋白质，构成花粉外壁蛋白质（被柱头识别）</td></tr>'
      +   '</tbody></table>'
      + '</div>'
      + '<div class="bot-split" style="margin-top:16px">'
      +   '<article class="bot-card"><h3 class="bot-card__t">未成熟花粉囊</h3><p>由外至内：单层表皮 → 单层纤维层 → 多层中层 → 单层绒毡层（以上为壁层）→ 花粉母细胞。</p></article>'
      +   '<article class="bot-card"><h3 class="bot-card__t">成熟花粉囊</h3><p>表层 → 纤维层（药室内壁）→ 花粉粒；中层和绒毡层此时已成为营养物质被吸收。</p></article>'
      + '</div>'
      + nextBtn('flowerAntherNext', '下一页：花粉粒的发生');
    $('#flowerAntherNext').addEventListener('click', function () { A.go('flowerPollen'); });
  }

  function renderPollen() {
    var box = $('#flowerPollenInner');
    box.innerHTML = head9(
      'PART 9 · 花粉',
      '花粉粒的发生',
      '从孢原细胞到成熟花粉粒：造孢细胞、花粉母细胞、减数分裂、四分体、单核花粉粒，最后形成雄配子体。'
    )
      + '<div class="bot-grid">'
      +   '<article class="bot-card bot-card--gold"><p class="bot-card__kick">MICROSPOROGENESIS</p><h3 class="bot-card__t">从造孢细胞到花粉粒</h3>'
      +     '<div class="bot-anim" data-bot-steps>'
      +       '<div class="bot-steps"><span class="bot-step">造孢细胞</span><span class="bot-step">花粉母细胞</span><span class="bot-step">减数分裂</span><span class="bot-step">四分体</span><span class="bot-step">单核花粉粒</span><span class="bot-step">二细胞 / 三细胞花粉</span></div>'
      +       '<div class="bot-anim__bar"><i></i></div>'
      +       '<button class="bot-anim__play" type="button">▶ 播放</button>'
      +     '</div></article>'
      +   '<article class="bot-card"><p class="bot-card__kick">MICROGAMETOGENESIS</p><h3 class="bot-card__t">二细胞型与三细胞型花粉</h3>'
      +     '<ul class="bot-list"><li><b>二细胞型</b><span>散粉时含一个生殖细胞和一个营养细胞；花粉萌发后，生殖细胞再分裂形成两个精子。桃、李、苹果等多数被子植物。</span></li>'
      +       '<li><b>三细胞型</b><span>含一个营养细胞和两个精细胞；生殖细胞在花药开裂前再分裂一次。水稻、小麦、向日葵等。</span></li></ul>'
      +     '<p class="bot-small" style="margin-top:10px">精细胞是雄配子。</p></article>'
      + '</div>'
      + '<div class="bot-note"><b>花药与花粉粒的发育</b><span>幼小花药由一团分裂细胞组成 → 四棱形 → 四个角隅表皮内形成孢原细胞 → 孢原细胞平周分裂为周缘细胞和造孢细胞 → 周缘细胞形成纤维层、中层、绒毡层；造孢细胞形成花粉母细胞 → 减数分裂产生四分体 → 花粉粒；花药中部形成药隔维管束与薄壁细胞。</span></div>'
      + refFig('flower-pollen-dev', '花粉粒的发生（手写笔记）', 'bot-fig--tall')
      + '<div class="p3__end">'
      +   '<button class="btn btn--ghost" id="flowerPollenCard">复习知识卡</button>'
      +   '<button class="btn btn--primary" id="flowerPollenNext">下一页：花粉败育与雄性不育</button>'
      + '</div>';
    bindStepAnimations(box);
    $('#flowerPollenCard').addEventListener('click', function () { A.openNotes(); });
    $('#flowerPollenNext').addEventListener('click', function () { A.go('flowerMaleTerms'); });
  }

  function renderMaleTerms() {
    var box = $('#flowerMaleTermsInner');
    box.innerHTML = head9(
      'PART 9 · 雄蕊概念',
      '花粉败育与雄性不育',
      '花药成熟后，花粉并不一定能正常发育。两个概念都和雄蕊、花粉的可育性有关。'
    )
      + '<div class="bot-grid">'
      +   '<article class="bot-card bot-card--rose"><p class="bot-card__kick">POLLEN ABORTION</p><h3 class="bot-card__t">花粉败育</h3>'
      +     '<p>花药成熟后，由于内在和外在因素的影响，散出的花粉没有经过正常的发育，不能起到生殖作用，称为花粉败育。</p></article>'
      +   '<article class="bot-card bot-card--gold"><p class="bot-card__kick">MALE STERILITY</p><h3 class="bot-card__t">雄性不育</h3>'
      +     '<p>植物由于内在生理、遗传原因，在正常自然条件下也会产生花药或花粉不能正常发育，成为畸形或完全退化的情况。</p></article>'
      + '</div>'
      + '<div class="bot-note"><b>区别</b><span>花粉败育强调花粉本身未正常发育；雄性不育强调植物在正常条件下花药或花粉不能正常发育、呈现畸形或退化的整体现象。</span></div>'
      + nextBtn('flowerMaleNext', '下一页：雌蕊的结构');
    $('#flowerMaleNext').addEventListener('click', function () { A.go('flowerPistil'); });
  }

  function renderPistil() {
    A.addCard(C9.embryoSac, true);
    var box = $('#flowerPistilInner');
    box.innerHTML = head9(
      'PART 9 · 雌蕊',
      '雌蕊、子房与胚珠',
      '雌蕊由柱头、花柱和子房组成。子房里有胎座、子房室和胚珠；胚珠里将发育出胚囊。'
    )
      + '<div class="bot-split">'
      +   '<article class="bot-card"><h3 class="bot-card__t">雌蕊的结构</h3>'
      +     '<ul class="bot-list"><li><b>柱头</b><span>雌蕊顶端，膨大或扩展成各种形状，是接收花粉的部位。</span></li>'
      +       '<li><b>花柱</b><span>柱头和子房之间的连接部分，是花粉管进入子房的通道。</span></li>'
      +       '<li><b>子房</b><span>雌蕊基部膨大部分，内含胚珠。</span></li></ul></article>'
      +   '<article class="bot-card"><h3 class="bot-card__t">子房的结构</h3>'
      +     '<p>子房由子房壁、胎座、子房室和胚珠组成。胚珠着生在胎座上，子房室是胚珠所在的腔室。</p></article>'
      + '</div>'
      + '<div class="bot-fig-row" style="margin-top:14px">'
      +   refFig('flower-ovary', '子房结构')
      +   refFig('flower-ovule', '胚珠结构与成熟胚囊')
      + '</div>'
      + '<div class="bot-note"><b>胚珠与成熟胚囊</b><span>胚珠由珠孔、珠心、珠被、珠柄、合点构成；成熟胚囊由胚性珠心发育而来，包含 7 个细胞、8 个核。</span></div>'
      + '<div class="bot-table-wrap" style="margin-top:14px">'
      +   '<table class="bot-table"><thead><tr><th>胚囊细胞</th><th>数量</th><th>特点与功能</th></tr></thead><tbody>'
      +     '<tr><td>卵细胞</td><td>1</td><td>受精形成胚；与助细胞合称卵器</td></tr>'
      +     '<tr><td>助细胞</td><td>2</td><td>细胞壁内突形成丝状器，传递营养；花粉管到达前其中一个解体，为花粉管提供空间；分泌向化性物质引导花粉管定向生长</td></tr>'
      +     '<tr><td>中央细胞</td><td>1</td><td>含两个极核；受精后形成胚乳</td></tr>'
      +     '<tr><td>反足细胞</td><td>3</td><td>吸收、转运营养</td></tr>'
      +   '</tbody></table>'
      + '</div>'
      + '<div class="bot-note"><b>雌性生殖单位</b><span>卵细胞、助细胞、中央细胞：完成接受花粉管、释放精子到雌配子体接收部分，实现雌雄配子融合；是胚囊成熟前才组成的暂时性单位。</span></div>'
      + nextBtn('flowerPistilNext', '下一页：胚珠与胚囊的发育');
    $('#flowerPistilNext').addEventListener('click', function () { A.go('flowerOvuleDev'); });
  }

  function renderOvuleDev() {
    var box = $('#flowerOvuleDevInner');
    box.innerHTML = head9(
      'PART 9 · 胚珠与胚囊',
      '一粒胚珠，怎样长成胚囊？',
      '胚珠原基从胎座表皮下层发生；珠被从珠心基部向上包围珠心；珠心内的大孢子母细胞减数分裂，最终形成 7 细胞 8 核的成熟胚囊。'
    )
      + '<div class="bot-grid">'
      +   '<article class="bot-card"><h3 class="bot-card__t">胚珠的发育</h3>'
      +     '<ol class="bot-list">'
      +       '<li><b>①</b><span>胎座表皮下层细胞平周分裂，产生突起，形成胚珠原基；原基前端成为珠心，基部成为珠柄。</span></li>'
      +       '<li><b>②</b><span>珠心基部表皮层细胞分裂较快，产生环状突起并向上伸展，包围珠心形成珠被；珠心前端留下珠孔。</span></li>'
      +       '<li><b>③</b><span>珠心表皮下的孢原细胞平周分裂为周缘细胞和造孢细胞；造孢细胞转化为大孢子母细胞。</span></li>'
      +     '</ol></article>'
      +   '<article class="bot-card"><h3 class="bot-card__t">胚囊的发育</h3>'
      +     '<ol class="bot-list">'
      +       '<li><b>①</b><span>大孢子母细胞减数分裂形成四个单倍体子细胞，珠孔端三个退化，合点端一个成为功能大孢子。</span></li>'
      +       '<li><b>②</b><span>功能大孢子经 3 次核分裂产生 8 个游离核；每端 4 个，各有一核向中央移动，组成含两个核的中央细胞。</span></li>'
      +       '<li><b>③</b><span>近珠孔端三个核分化为 1 个卵细胞和 2 个助细胞；近合点端三个核分化为 3 个反足细胞；逐渐形成细胞壁，成为 7 细胞 8 核成熟胚囊。</span></li>'
      +     '</ol></article>'
      + '</div>'
      + '<div class="bot-fig-row" style="margin-top:14px">'
      +   refFig('flower-ovule-dev', '胚珠的发育过程')
      +   refFig('flower-ovule-dev-notes', '胚珠发育的步骤笔记')
      + '</div>'
      + '<div style="margin-top:14px">' + refFig('flower-embryo-sac-dev', '胚囊的发育：从孢原细胞到成熟胚囊') + '</div>'
      + '<div class="p3__end">'
      +   '<button class="btn btn--ghost" id="flowerOvuleReview">复习知识卡</button>'
      +   '<button class="btn btn--primary" id="flowerOvuleNext">下一页：开花与传粉</button>'
      + '</div>';
    $('#flowerOvuleReview').addEventListener('click', function () { A.openNotes(); });
    $('#flowerOvuleNext').addEventListener('click', function () { A.go('flowerPollination'); });
  }

  function renderPollination() {
    A.addCard(C9.pollination, true);
    var box = $('#flowerPollinationInner');
    box.innerHTML = head9(
      'PART 9 · 开花与传粉',
      '花粉，怎样抵达柱头？',
      '开花时，花被展开，雄蕊和雌蕊露出；成熟花粉借外力传到雌蕊柱头上的过程，就是传粉。'
    )
      + '<div class="bot-grid">'
      +   '<article class="bot-card bot-card--gold"><h3 class="bot-card__t">自花传粉</h3><p>一朵花雄蕊产生的花粉粒落在同一朵花雌蕊的柱头上。自花授粉往往为闭花授粉。</p><p class="bot-small">例：豌豆、小麦、大麦、番茄、豆类。</p></article>'
      +   '<article class="bot-card bot-card--rose"><h3 class="bot-card__t">异花传粉</h3><p>借外力作用，一朵花的花粉落在另一朵花雌蕊的柱头上；后代生活能力和适应性更强。</p><p class="bot-small">例：向日葵、玉米、瓜类、苹果。</p></article>'
      + '</div>'
      + '<div class="bot-note"><b>植物对异花传粉的适应</b><span>单性花、雌雄异熟、雌雄异长、自花不孕。</span></div>'
      + '<div class="bot-table-wrap">'
      +   '<table class="bot-table"><thead><tr><th>适应方式</th><th>含义</th><th>例子</th></tr></thead><tbody>'
      +     '<tr><td>单性花</td><td>一朵花只有雄蕊或只有雌蕊；可雌雄同株或雌雄异株</td><td>雌雄同株：玉米、瓜类、蓖麻、胡桃；雌雄异株：菠菜、大麻、桑、杨、柳</td></tr>'
      +     '<tr><td>雌雄异熟</td><td>同一植株上雌花和雄花成熟时间不同</td><td>雄蕊先熟：向日葵、苹果、梨；雌蕊先熟：油菜、柑橘、甜菜、车前</td></tr>'
      +     '<tr><td>雌雄异长</td><td>雌雄蕊长度不同，异长的雌雄蕊之间传粉不能完成受精</td><td>荠菜有高柱头型和低柱头型两种植株</td></tr>'
      +     '<tr><td>自花不孕</td><td>花粉落到同一朵花或同一植株花的柱头上，不能萌发或花粉管生长缓慢，达不到受精结果</td><td>油菜、白菜、苹果、梨等</td></tr>'
      +   '</tbody></table>'
      + '</div>'
      + '<div class="bot-fig-row" style="margin-top:14px">'
      +   refFig('flower-cross-1', '雌雄同株 / 雌雄异株')
      +   refFig('flower-cross-2', '雄蕊先熟 / 雌蕊先熟')
      +   refFig('flower-cross-3', '雌雄异长')
      +   refFig('flower-cross-4', '自花不孕')
      + '</div>'
      + nextBtn('flowerPollinationNext', '下一页：风媒花与虫媒花');
    $('#flowerPollinationNext').addEventListener('click', function () { A.go('flowerPollinationTypes'); });
  }

  function renderPollinationTypes() {
    var box = $('#flowerPollinationTypesInner');
    box.innerHTML = head9(
      'PART 9 · 传粉方式',
      '风媒花与虫媒花',
      '花借助什么媒介传粉，就会长成什么样子。风媒花和虫媒花，是两种截然不同的适应策略。'
    )
      + '<div class="bot-table-wrap">'
      +   '<table class="bot-table"><thead><tr><th>传粉方式</th><th>花 / 花粉特征</th><th>举例</th></tr></thead><tbody>'
      +     '<tr><td>风媒花</td><td>花小而不显著，花被常消失，无芳香味、无色泽；花粉质轻、表皮光滑、数量很多；多为穗状花序、柔荑花序或花丝细长，随风摆动</td><td>玉米、小麦、水稻、杨、柳等</td></tr>'
      +     '<tr><td>虫媒花</td><td>花大而显著，颜色鲜艳；有气味吸引昆虫，多数能产生蜜汁；有适应昆虫传粉的结构，花粉粗糙、有粘液</td><td>桃花、油菜、向日葵、瓜类等</td></tr>'
      +   '</tbody></table>'
      + '</div>'
      + '<div class="bot-grid" style="margin-top:14px">'
      +   '<article class="bot-card bot-card--green"><h3 class="bot-card__t">风媒花</h3><ul class="bot-list"><li><b>花被</b><span>退化或消失，不靠颜色和气味吸引传粉者。</span></li><li><b>花粉</b><span>轻、光滑、量大，容易被风带走。</span></li><li><b>花序</b><span>穗状或柔荑花序，花丝细长，随风摆动。</span></li></ul></article>'
      +   '<article class="bot-card bot-card--rose"><h3 class="bot-card__t">虫媒花</h3><ul class="bot-list"><li><b>花被</b><span>大而鲜艳，有气味，常有蜜汁。</span></li><li><b>花粉</b><span>粗糙、有粘液，容易粘附在昆虫体上。</span></li><li><b>结构</b><span>有适应昆虫传粉的结构，蜜腺常位于花冠深处。</span></li></ul></article>'
      + '</div>'
      + nextBtn('flowerPollinationTypesNext', '下一页：双受精');
    $('#flowerPollinationTypesNext').addEventListener('click', function () { A.go('flowerFertilization'); });
  }

  function renderFertilization() {
    A.addCard(C9.fertilization, true);
    var box = $('#flowerFertilizationInner');
    box.innerHTML = head9(
      'PART 9 · 双受精',
      '两个精子，两条路',
      '花粉管到达胚囊后释放出两个精子：一个与卵细胞融合，另一个与两个极核融合。这是被子植物特有的双受精。'
    )
      + '<div class="bot-split">'
      +   '<article class="bot-card"><h3 class="bot-card__t">受精</h3><p>卵细胞和精细胞相互融合的过程。</p>'
      +     '<h3 class="bot-card__t" style="margin-top:16px">双受精</h3><p>花粉管到达胚囊后，末端破裂，释放出 2 个精子：一个与卵细胞融合，成为二倍体的受精卵；另一个与两个极核融合，形成三倍体的初生胚乳核。</p>'
      +     '<p class="bot-small">卵细胞、极核同时和 2 个精子分别完成融合，是被子植物特有的现象。</p></article>'
      +   refFig('flower-double-fert', '双受精与胚乳发育')
      + '</div>'
      + '<div class="bot-note"><b>花部分完成</b><span>花、传粉和双受精讲完，被子植物的有性生殖就进入了种子和果实的发育阶段。</span></div>'
      + '<div class="p3__end">'
      +   '<button class="btn btn--ghost" id="flowerFertReview">复习知识卡</button>'
      +   '<button class="btn btn--primary" id="flowerFertNext">下一页：种子与果实</button>'
      + '</div>';
    $('#flowerFertReview').addEventListener('click', function () { A.openNotes(); });
    $('#flowerFertNext').addEventListener('click', function () { A.go('fruitStart'); });
  }

  /* ---------------- 动画 ---------------- */
  function bindStepAnimations(root) {
    $$('[data-bot-steps]', root).forEach(function (wrap) {
      var steps = $$('.bot-step', wrap);
      var bar = $('.bot-anim__bar i', wrap);
      var btn = $('.bot-anim__play', wrap);
      if (!steps.length) return;
      var timer = null;
      function stop() {
        if (timer) { clearInterval(timer); timer = null; }
      }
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
      setTimeout(function () {
        if (document.body.contains(wrap)) play();
      }, 650);
    });
  }

  /* ---------------- 对外接口 ---------------- */
  function render(name) {
    if (name === 'flowerRepro') renderRepro();
    if (name === 'flowerIntro') renderIntro();
    if (name === 'flowerBud') renderBud();
    if (name === 'flowerAnther') renderAnther();
    if (name === 'flowerPollen') renderPollen();
    if (name === 'flowerMaleTerms') renderMaleTerms();
    if (name === 'flowerPistil') renderPistil();
    if (name === 'flowerOvuleDev') renderOvuleDev();
    if (name === 'flowerPollination') renderPollination();
    if (name === 'flowerPollinationTypes') renderPollinationTypes();
    if (name === 'flowerFertilization') renderFertilization();
  }

  global.PART9 = { render: render };
})(window);
