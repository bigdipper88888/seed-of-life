/* ============================================================
   Part 8：营养器官的变态
   名词解释与总览 → 肉质直根的增粗（萝卜、胡萝卜、甜菜）
   ============================================================ */
(function (global) {
  'use strict';

  var A = global.APP, D = global.DATA;
  var O = A.ORIGINALS || D.ORIGINALS;
  var $ = function (s, r) { return (r || document).querySelector(s); };

  var META_DEFS = [
    {
      en: 'MODIFICATION',
      t: '营养器官的变态',
      b: '为执行特定生理功能，植物在形态结构上发生显著变异，呈现为异常的生长结构的现象称为“变态”。'
    },
    {
      en: 'HOMOLOGOUS ORGAN',
      t: '同源器官',
      b: '因为不同环境，来源相同的器官表现出不同外观和功能。'
    },
    {
      en: 'ANALOGOUS ORGAN',
      t: '同功器官',
      b: '为适应相似环境趋同演化，功能、外观相同，但是来源不同。'
    }
  ];

  var META_TYPES = [
    {
      en: 'ROOT',
      t: '根的变态',
      groups: [
        { k: '贮藏根', v: ['肉质直根', '块根'] },
        { k: '气生根', v: ['支持根', '攀援根', '呼吸根', '附生根'] },
        { k: '寄生根', v: [] }
      ]
    },
    {
      en: 'UNDERGROUND STEM',
      t: '茎的变态（地下茎）',
      groups: [
        { k: '', v: ['根状茎', '块茎', '鳞茎', '球茎'] }
      ]
    },
    {
      en: 'AERIAL STEM',
      t: '茎的变态（地上茎）',
      groups: [
        { k: '', v: ['茎卷须', '肉质茎', '匍匐茎', '茎刺', '叶状茎'] }
      ]
    },
    {
      en: 'LEAF',
      t: '叶的变态',
      groups: [
        { k: '', v: ['鳞叶', '叶卷须', '叶刺', '叶捕虫器'] }
      ]
    }
  ];

  function head8(kicker, title, lead) {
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

  function refFig(key) {
    var tall = key === 'meta-root-sections' || key === 'meta-beet-sections';
    return '<figure class="fig meta-fig' + (tall ? ' meta-fig--tall' : '') + '"><div class="fig__pane">' + origBlock(key) + '</div></figure>';
  }

  function typeTags(groups) {
    return groups.map(function (g) {
      return '<div class="meta-tags-row">'
        + (g.k ? '<span class="meta-tags-k">' + g.k + '</span>' : '')
        + '<span class="meta-tags">' + g.v.map(function (v) { return '<span>' + v + '</span>'; }).join('') + '</span>'
        + '</div>';
    }).join('');
  }

  function renderIntro() {
    A.addCard(D.CARDS.metaTerms, true);
    A.addCard(D.CARDS.metaTypes, true);
    var box = $('#metaIntroInner');
    box.innerHTML = head8(
      'PART 8 · 营养器官的变态',
      '营养器官的变态',
      '根、茎、叶为了贮藏、支持、攀援或捕虫，会变得和原来不太一样。先分清同源器官与同功器官，再把各类变态放在一起看。'
    )
      + '<div class="meta-defs">' + META_DEFS.map(function (x, i) {
        return '<article class="meta-def">'
          + '<p class="meta-def__en">' + x.en + '</p>'
          + '<h3 class="kcard__t meta-def__t">' + x.t + '</h3>'
          + '<p>' + x.b + '</p>'
          + '</article>';
      }).join('') + '</div>'
      + '<div class="meta-memory"><b>记一记</b>　同源看来源，同功看功能。</div>'
      + '<div class="meta-types">' + META_TYPES.map(function (x, i) {
        return '<article class="meta-type">'
          + '<div class="meta-type__head"><span class="meta-type__n">0' + (i + 1) + '</span><div><p class="meta-type__en">' + x.en + '</p><h3 class="kcard__t meta-type__t">' + x.t + '</h3></div></div>'
          + typeTags(x.groups)
          + '</article>';
      }).join('') + '</div>'
      + '<div class="p3__end">'
      +   '<button class="btn btn--ghost" id="metaReview">复习知识卡</button>'
      +   '<button class="btn btn--primary" id="metaNext">下一页：肉质直根怎样增粗</button>'
      + '</div>';
    $('#metaReview').addEventListener('click', function () { A.openNotes(); });
    $('#metaNext').addEventListener('click', function () { A.go('metaStorage'); });
  }

  function renderStorage() {
    A.addCard(D.CARDS.metaStorage, true);
    var box = $('#metaStorageInner');
    box.innerHTML = head8(
      'PART 8 · 贮藏根',
      '肉质直根：萝卜、胡萝卜与甜菜',
      '贮藏根分为肉质直根和块根；这一页以肉质直根为例，看看它的来源，以及三生生长怎样让它不断增粗。'
    )
      + '<div class="meta-origin">'
      +   '<p class="meta-origin__k">肉质直根从哪里来</p>'
      +   '<p class="meta-origin__b">上半部分来源于<b>下胚轴</b>，下半部分来源于<b>主根</b>的基部。</p>'
      + '</div>'
      + '<div class="meta-storage-grid">'
      +   '<section class="meta-panel">'
      +     '<p class="meta-panel__en">RADISH / CARROT</p>'
      +     '<h3 class="kcard__t meta-panel__t">萝卜与胡萝卜</h3>'
      +     refFig('meta-root-compare')
      +     '<div class="meta-panel__text">'
      +       '<p>肉质直根的增粗归功于<b>三生生长</b>。以萝卜为例，其次生木质部中导管周围的薄壁细胞会脱分化形成三生（副）形成层，再分化产生薄壁细胞，也就是三生结构。</p>'
      +       '<p>而胡萝卜是在<b>次生韧皮部</b>发生这一过程。</p>'
      +     '</div>'
      +     refFig('meta-root-sections')
      +   '</section>'
      +   '<section class="meta-panel">'
      +     '<p class="meta-panel__en">SUGAR BEET</p>'
      +     '<h3 class="kcard__t meta-panel__t">甜菜</h3>'
      +     refFig('meta-beet-formation')
      +     '<div class="meta-panel__text">'
      +       '<p>其副形成层来源于分裂多层的中柱鞘：外推形成三生韧皮部，内推形成三生木质部。</p>'
      +       '<p>其中三生薄壁细胞会再次脱分化形成副形成层，形成循环，最终形成 8–12 层，完成增粗。</p>'
      +     '</div>'
      +     refFig('meta-beet-sections')
      +   '</section>'
      + '</div>'
      + '<div class="p3__end">'
      +   '<button class="btn btn--ghost" id="metaStorageReview">复习知识卡</button>'
      +   '<button class="btn btn--primary" id="metaFinish">下一页：花</button>'
      + '</div>';
    $('#metaStorageReview').addEventListener('click', function () { A.openNotes(); });
    $('#metaFinish').addEventListener('click', function () { A.go('flowerStart'); });
  }

  function render(name) {
    if (name === 'metaIntro') renderIntro();
    if (name === 'metaStorage') renderStorage();
  }

  global.PART8 = { render: render };
})(window);
