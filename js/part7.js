/* ============================================================
   Part 7：植物对环境的适应
   环境因素 → 中生植物 → 旱生植物 → 水生植物（挺水 / 沉水）
   ============================================================ */
(function (global) {
  'use strict';

  var A = global.APP, D = global.DATA;
  var $ = function (s, r) { return (r || document).querySelector(s); };

  var XERO = [
    { t: '贮水', b: '有丰富的贮水细胞。' },
    { t: '叶小', b: '叶片小，以减少蒸腾面积、保存水分。' },
    { t: '厚表皮', b: '多层表皮，有厚角质层。' },
    { t: '气孔窝', b: '有下陷的气孔窝，表皮毛覆盖。' }
  ];

  function head7(kicker, title, lead) {
    return '<div class="p4head">'
      + '<p class="ex__eyebrow">' + kicker + '</p>'
      + '<h2 class="ex__title">' + title + '</h2>'
      + (lead ? '<p class="p4hint">' + lead + '</p>' : '')
      + '</div>';
  }

  function adaptIcon(kind) {
    if (kind === 'meso') {
      return '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="17" cy="7" r="2.7" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M5 18c3-7 8-10 14-10-1 7-5 12-11 12-1 0-2 0-3-2Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M7 16c2-3 5-5 9-7" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>';
    }
    if (kind === 'xero') {
      return '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="10" r="3.2" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M12 2v2M12 16v2M4 10h2M18 10h2M6.3 4.3l1.4 1.4M16.3 14.3l1.4 1.4M17.7 4.3l-1.4 1.4M7.7 14.3l-1.4 1.4" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/><path d="M6 21h12" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';
    }
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17c2.5-2 4.5-2 7 0s4.5 2 7 0 4.5-2 7 0" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><path d="M3 21c2.5-2 4.5-2 7 0s4.5 2 7 0 4.5-2 7 0" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" opacity=".55"/><path d="M12 15V7" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M12 11c-2.5-2.5-5-3-7.5-2.6C5.4 11 8 13.3 12 13Z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M12 9c2.2-2.2 4.5-2.8 6.8-2.5C18 9 15.5 11 12 11Z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>';
  }

  function renderIntro() {
    A.addCard(D.CARDS.adapt, true);
    var box = $('#adaptIntroInner');
    box.innerHTML = head7(
      'PART 7 · 植物对环境的适应',
      '植物对环境的适应',
      '植物不能移动，却能用形态和结构回应环境。先看水这个环境因素，再看看旱生植物和水生植物各自的办法。'
    )
      + '<div class="adapt-note">'
      +   '<span class="adapt-note__k">环境因素</span>'
      +   '<p class="adapt-note__b"><b>水</b>直接影响植物的形态结构。在光照这个环境因素下，旱生植物与阳生植物相似，水生植物与阴生植物相似。</p>'
      + '</div>'
      + '<div class="adapt-grid">'
      +   '<article class="adapt-card adapt-card--meso">'
      +     '<div class="adapt-card__head">'
      +       '<span class="adapt-card__ico">' + adaptIcon('meso') + '</span>'
      +       '<div><p class="adapt-card__en">MESOPHYTE</p><h3 class="kcard__t adapt-card__t">中生植物</h3></div>'
      +     '</div>'
      +     '<p class="adapt-card__tag">中等湿度</p>'
      +     '<p>生活在中等湿度环境中的植物，形态结构介于旱生植物和水生植物之间；大多数农作物和常见陆生植物都属于这一类。</p>'
      +   '</article>'
      +   '<article class="adapt-card adapt-card--xero">'
      +     '<div class="adapt-card__head">'
      +       '<span class="adapt-card__ico">' + adaptIcon('xero') + '</span>'
      +       '<div><p class="adapt-card__en">XEROPHYTE</p><h3 class="kcard__t adapt-card__t">旱生植物</h3></div>'
      +     '</div>'
      +     '<p class="adapt-card__tag">适应干旱</p>'
      +     '<ul class="adapt-list">' + XERO.map(function (x) {
              return '<li><b>' + x.t + '</b><span>' + x.b + '</span></li>';
            }).join('') + '</ul>'
      +   '</article>'
      +   '<article class="adapt-card adapt-card--hydro">'
      +     '<div class="adapt-card__head">'
      +       '<span class="adapt-card__ico">' + adaptIcon('water') + '</span>'
      +       '<div><p class="adapt-card__en">HYDROPHYTE</p><h3 class="kcard__t adapt-card__t">水生植物</h3></div>'
      +     '</div>'
      +     '<p class="adapt-card__tag">按与水面关系分</p>'
      +     '<div class="adapt-sub">'
      +       '<p class="adapt-sub__t">挺水植物</p>'
      +       '<p class="adapt-sub__b">叶大而宽扁；角质层薄或没有；气腔丰富。</p>'
      +     '</div>'
      +     '<div class="adapt-sub">'
      +       '<p class="adapt-sub__t">沉水植物</p>'
      +       '<p class="adapt-sub__b">输导组织、机械组织、保护组织退化；表皮细胞富含叶绿素。</p>'
      +     '</div>'
      +   '</article>'
      + '</div>'
      + '<div class="p3__end">'
      +   '<button class="btn btn--ghost" id="adaptReview">复习知识卡</button>'
      +   '<button class="btn btn--primary" id="adaptNext">下一页：营养器官的变态</button>'
      + '</div>';
    $('#adaptReview').addEventListener('click', function () { A.openNotes(); });
    $('#adaptNext').addEventListener('click', function () { A.go('metaStart'); });
  }

  function render(name) {
    if (name === 'adaptIntro') renderIntro();
  }

  global.PART7 = { render: render };
})(window);
