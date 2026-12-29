/* ============================================================
   图形层：四种种子矢量重绘 + Part2 场景
   全部为示意重绘，仅供参考
   ============================================================ */
(function (global) {
  'use strict';

  var BEAN = "M66,22 C136,10 210,58 212,134 C214,210 144,254 70,248 C46,246 34,230 38,212 C42,194 70,192 82,178 C92,166 92,150 86,134 C80,116 70,80 62,58 C56,42 58,28 66,22 Z";

  var CSS = ''
  + '.fig-svg{font-family:"PingFang SC","Microsoft YaHei",sans-serif}'
  + '.fig-svg text{fill:#3A3428}'
  + '.fig-svg .ln{fill:none;stroke:#3A3428;stroke-width:2.1;stroke-linejoin:round}'
  + '.fig-svg .ln-thin{fill:none;stroke:#3A3428;stroke-width:1.3}'
  + '.fig-svg .lead{fill:none;stroke:#7A6A4A;stroke-width:1.1}'
  + '.fig-svg .lbl{font-size:19px;fill:#3A3428}'
  + '.fig-svg .cap{font-size:21px;font-weight:600;fill:#4C5B4A}'
  + '.fig-svg .tex{fill:url(#stip)}';

  function defs(extra) {
    return '<defs>'
      + '<pattern id="stip" width="8" height="8" patternUnits="userSpaceOnUse">'
      + '<circle cx="2.5" cy="2.5" r="1.05" fill="#8B7B55" opacity=".2"/></pattern>'
      + '<linearGradient id="gSeed" x1="0" y1="0" x2=".25" y2="1">'
      + '<stop offset="0" stop-color="#F7EDD5"/><stop offset="55%" stop-color="#EEE0BE"/><stop offset="100%" stop-color="#E1CEA5"/></linearGradient>'
      + '<linearGradient id="gCot" x1="0" y1="0" x2="1" y2="1">'
      + '<stop offset="0" stop-color="#FDF6E2"/><stop offset="100%" stop-color="#EFE1BE"/></linearGradient>'
      + '<linearGradient id="gCoat" x1="0" y1="0" x2="0" y2="1">'
      + '<stop offset="0" stop-color="#E6D8B8"/><stop offset="100%" stop-color="#D3C29E"/></linearGradient>'
      + (extra || '') + '</defs>';
  }

  function svg(vb, inner, cls) {
    return '<svg class="fig-svg ' + (cls || '') + '" viewBox="' + vb + '" role="img">'
      + '<style>' + CSS + '</style>' + defs() + inner + '</svg>';
  }

  /* ============================================================
     蚕豆：A 侧面观 / B 切去一半子叶 / C 顶面观
     ============================================================ */
  function bean() {
    var tags = [
      ['胚根', 108,104, 200,84,  236,84],
      ['胚轴', 110,150, 200,128, 236,128],
      ['胚芽', 86,186,  200,172, 236,172],
      ['子叶', 148,206, 200,210, 236,210],
      ['种皮', 120,240, 196,236, 236,236]
    ];
    var lead = tags.map(function (l) {
      return '<path class="lead" d="M' + l[1] + ',' + l[2] + ' L' + l[3] + ',' + l[4] + ' L' + l[5] + ',' + l[6] + '"/>';
    }).join('');
    var txt = tags.map(function (l) {
      return '<text class="lbl" x="242" y="' + (l[6] + 6) + '">' + l[0] + '</text>';
    }).join('');

    var inner = ''
      + '<g transform="translate(50,26)">'
      +   '<path d="' + BEAN + '" fill="url(#gSeed)" stroke="#3A3428" stroke-width="2.4"/>'
      +   '<path class="tex" d="' + BEAN + '"/>'
      +   '<ellipse cx="84" cy="150" rx="7" ry="22" transform="rotate(-8 84 150)" fill="#FFFDF3" stroke="#3A3428" stroke-width=".9"/>'
      +   '<circle cx="80" cy="128" r="2.4" fill="#8B7B55" opacity=".45"/>'
      +   '<text class="cap" x="112" y="300" text-anchor="middle">A</text>'
      + '</g>'
      + '<g transform="translate(310,26)">'
      +   '<path d="' + BEAN + '" fill="url(#gCoat)" stroke="#3A3428" stroke-width="2.2"/>'
      +   '<path class="tex" d="' + BEAN + '"/>'
      +   '<g transform="translate(126,136) scale(.955) translate(-126,-136)">'
      +     '<path d="' + BEAN + '" fill="url(#gCot)" stroke="#3A3428" stroke-width="1.4"/>'
      +     '<path class="tex" d="' + BEAN + '" opacity=".9"/>'
      +   '</g>'
      +   '<g stroke-linejoin="round">'
      +     '<path d="M90,152 C92,130 96,112 104,102 C111,106 115,118 115,130 C115,142 110,152 104,158 Z" fill="#F8EDD2" stroke="#3A3428" stroke-width="1.5"/>'
      +     '<path d="M92,152 C100,146 110,146 112,152 C112,160 104,166 94,164 Z" fill="#F2E3BE" stroke="#3A3428" stroke-width="1.5"/>'
      +     '<path d="M96,162 C92,172 88,182 86,190 C94,190 102,182 106,172 C108,166 104,162 96,162 Z" fill="#B9D0A0" stroke="#3A3428" stroke-width="1.5"/>'
      +     '<path d="M96,164 C92,172 89,180 87,187" stroke="#5F7B4E" stroke-width="1" fill="none" opacity=".5"/>'
      +   '</g>'
      +   '<g>' + lead + '</g><g>' + txt + '</g>'
      +   '<text class="cap" x="112" y="300" text-anchor="middle">B</text>'
      + '</g>'
      + '<g transform="translate(730,38)">'
      +   '<ellipse cx="52" cy="108" rx="40" ry="100" fill="url(#gSeed)" stroke="#3A3428" stroke-width="2.2"/>'
      +   '<ellipse class="tex" cx="52" cy="108" rx="40" ry="100"/>'
      +   '<ellipse cx="56" cy="112" rx="7.5" ry="58" transform="rotate(-4 56 112)" fill="#F8ECCE" stroke="#3A3428" stroke-width="1.2"/>'
      +   '<ellipse cx="56" cy="112" rx="3" ry="46" transform="rotate(-4 56 112)" fill="#D9C29A" opacity=".45"/>'
      +   '<circle cx="52" cy="30" r="4" fill="#FFFDF3" stroke="#3A3428" stroke-width="1.1"/>'
      +   '<path class="lead" d="M56,30 L106,30 L138,30"/><path class="lead" d="M64,104 L106,98 L138,98"/>'
      +   '<text class="lbl" x="144" y="36">种孔</text><text class="lbl" x="144" y="104">种脐</text>'
      +   '<text class="cap" x="48" y="252" text-anchor="middle">C</text>'
      + '</g>';
    return svg('0 0 1000 400', inner);
  }

  /* ============================================================
     慈姑：瘦果纵切
     ============================================================ */
  function arrowhead() {
    var fruit = 'M330,18 C392,42 432,120 434,214 C436,318 396,392 330,392 C264,392 226,318 228,214 C230,120 268,42 330,18 Z';
    var inner = '<g>'
      + '<path d="' + fruit + '" fill="url(#gCoat)" stroke="#3A3428" stroke-width="2.4"/>'
      + '<path d="' + fruit + '" fill="none" stroke="#3A3428" stroke-width="1" opacity=".4" transform="translate(330,205) scale(.95) translate(-330,-205)"/>'
      + '<path d="' + fruit + '" fill="url(#gSeed)" stroke="#3A3428" stroke-width="1.6" transform="translate(330,205) scale(.9) translate(-330,-205)"/>'
      + '<path class="tex" d="' + fruit + '" transform="translate(330,205) scale(.9) translate(-330,-205)"/>'
      /* 子叶：一条粗厚的弯带，贴着胚乳 */
      + '<path d="M318,126 C346,176 348,268 322,322 C300,290 286,214 292,150 C296,132 306,124 318,126 Z" fill="#FBF1D8" stroke="#3A3428" stroke-width="2"/>'
      + '<path d="M318,150 C338,190 340,254 322,300 C308,270 300,212 304,164 C306,152 312,148 318,150 Z" fill="#F3E4BE" stroke="#3A3428" stroke-width="1.2"/>'
      /* 生长点与初生叶 */
      + '<circle cx="322" cy="326" r="8" fill="#B9D0A0" stroke="#3A3428" stroke-width="1.4"/>'
      + '<path d="M322,318 C317,308 317,302 322,297 C327,302 327,308 322,318 Z" fill="#B9D0A0" stroke="#3A3428" stroke-width="1.2"/>'
      /* 短轴（胚根 + 下胚轴） */
      + '<path d="M330,120 C338,110 348,106 356,110 L352,124 C344,120 338,122 334,130 Z" fill="#F1E2BC" stroke="#3A3428" stroke-width="1.4"/>'
      /* 标签 */
      + '<path class="lead" d="M292,196 L196,196"/><text class="lbl" x="188" y="202" text-anchor="end">子叶</text>'
      + '<path class="lead" d="M300,330 L196,330"/><text class="lbl" x="188" y="336" text-anchor="end">生长点和初生叶</text>'
      + '<path class="lead" d="M356,114 L500,96 L560,96"/><text class="lbl" x="568" y="102">由胚根和下胚轴合成的短轴</text>'
      + '<path class="lead" d="M414,300 L500,312 L560,312"/><text class="lbl" x="568" y="318">种皮</text>'
      + '<path class="lead" d="M432,346 L500,372 L560,372"/><text class="lbl" x="568" y="378">果皮</text>'
      + '</g>';
    return svg('0 0 900 430', inner);
  }

  /* ============================================================
     蓖麻：A 侧面观 / B 腹面观 / C 纵切
     ============================================================ */
  function castor() {
    var seedPath = 'M110,20 C150,20 176,64 176,120 C176,180 150,224 110,224 C70,224 44,180 44,120 C44,64 70,20 110,20 Z';
    var marble = '<g fill="#6B5A44">'
      + '<ellipse cx="74" cy="56" rx="27" ry="11" transform="rotate(-24 74 56)" opacity=".5"/>'
      + '<ellipse cx="128" cy="98" rx="23" ry="9" transform="rotate(16 128 98)" opacity=".46"/>'
      + '<ellipse cx="76" cy="140" rx="29" ry="10" transform="rotate(18 76 140)" opacity=".48"/>'
      + '<ellipse cx="124" cy="188" rx="21" ry="8" transform="rotate(-14 124 188)" opacity=".44"/>'
      + '<ellipse cx="96" cy="104" rx="6" ry="3" transform="rotate(-30 96 104)" opacity=".4"/>'
      + '<ellipse cx="112" cy="164" rx="5" ry="2.6" transform="rotate(20 112 164)" opacity=".4"/>'
      + '</g>';
    var inner = ''
      + '<defs><clipPath id="clipSeed"><path d="' + seedPath + '"/></clipPath></defs>'
      /* A */
      + '<g transform="translate(40,20)">'
      +   '<path d="' + seedPath + '" fill="url(#gCoat)" stroke="#3A3428" stroke-width="2.2"/>'
      +   '<g clip-path="url(#clipSeed)">' + marble + '</g>'
      +   '<path d="M110,20 C120,50 120,190 110,224" stroke="#8B7B55" stroke-width="1.4" fill="none" opacity=".55"/>'
      +   '<ellipse cx="110" cy="232" rx="21" ry="14" fill="#D8C7A2" stroke="#3A3428" stroke-width="1.6"/>'
      +   '<path class="lead" d="M178,120 L222,120"/><text class="lbl" x="230" y="126">种脊</text>'
      +   '<path class="lead" d="M110,232 L222,232"/><text class="lbl" x="230" y="238">种阜</text>'
      +   '<text class="cap" x="110" y="286" text-anchor="middle">A</text>'
      + '</g>'
      /* B */
      + '<g transform="translate(300,20)">'
      +   '<path d="' + seedPath + '" fill="url(#gCoat)" stroke="#3A3428" stroke-width="2.2"/>'
      +   '<g clip-path="url(#clipSeed)">' + marble + '</g>'
      +   '<path d="M110,26 C116,70 116,180 110,218" stroke="#8B7B55" stroke-width="2" fill="none" opacity=".65"/>'
      +   '<ellipse cx="110" cy="232" rx="21" ry="14" fill="#D8C7A2" stroke="#3A3428" stroke-width="1.6"/>'
      +   '<text class="cap" x="110" y="286" text-anchor="middle">B</text>'
      + '</g>'
      /* C 纵切 */
      + '<g transform="translate(600,20)">'
      +   '<path d="' + seedPath + '" fill="url(#gCoat)" stroke="#3A3428" stroke-width="2.2"/>'
      +   '<path d="' + seedPath + '" fill="url(#gSeed)" stroke="#3A3428" stroke-width="1.3" transform="translate(110,122) scale(.92) translate(-110,-122)"/>'
      +   '<path class="tex" d="' + seedPath + '" transform="translate(110,122) scale(.92) translate(-110,-122)"/>'
      +   /* 两片薄子叶 */
      +   '<path d="M100,54 C92,90 90,124 90,154 C90,186 94,210 100,220 C104,210 106,186 106,154 C106,124 104,90 100,54 Z" fill="#FBF2D8" stroke="#3A3428" stroke-width="1.2"/>'
      +   '<path d="M120,54 C128,90 130,124 130,154 C130,186 126,210 120,220 C116,210 114,186 114,154 C114,124 116,90 120,54 Z" fill="#FBF2D8" stroke="#3A3428" stroke-width="1.2"/>'
      +   /* 胚芽 / 胚轴 / 胚根 */
      +   '<circle cx="110" cy="46" r="8" fill="#B9D0A0" stroke="#3A3428" stroke-width="1.3"/>'
      +   '<path d="M104,220 L116,220 L114,228 L106,228 Z" fill="#E3D3A6" stroke="#3A3428" stroke-width="1.1"/>'
      +   '<path d="M106,228 C104,238 108,246 112,248 C116,240 116,232 114,228 Z" fill="#F1E2BC" stroke="#3A3428" stroke-width="1.2"/>'
      +   '<ellipse cx="110" cy="238" rx="21" ry="14" fill="none" stroke="#3A3428" stroke-width="1.2" opacity=".55"/>'
      +   '<path class="lead" d="M130,150 L200,142"/><text class="lbl" x="208" y="148">子叶</text>'
      +   '<path class="lead" d="M166,100 L200,96"/><text class="lbl" x="208" y="102">胚乳</text>'
      +   '<path class="lead" d="M176,180 L200,178"/><text class="lbl" x="208" y="184">种皮</text>'
      +   '<path class="lead" d="M118,46 L200,40"/><text class="lbl" x="208" y="46">胚芽</text>'
      +   '<path class="lead" d="M118,236 L200,232"/><text class="lbl" x="208" y="238">胚根</text>'
      +   '<text class="cap" x="110" y="286" text-anchor="middle">C</text>'
      + '</g>';
    return svg('0 0 900 320', inner);
  }

  /* ============================================================
     小麦：籽粒纵切
     ============================================================ */
  function wheat() {
    var grain = 'M450,34 C524,52 566,146 568,252 C570,364 522,448 450,458 C378,448 330,364 332,252 C334,146 376,52 450,34 Z';
    var inner = '<g>'
      + '<path d="' + grain + '" fill="url(#gCoat)" stroke="#3A3428" stroke-width="2.4"/>'
      /* 糊粉层 */
      + '<path d="' + grain + '" fill="none" stroke="#8B7B55" stroke-width="10" opacity=".5" transform="translate(450,246) scale(.93) translate(-450,-246)"/>'
      + '<path d="' + grain + '" fill="url(#gSeed)" stroke="#3A3428" stroke-width="1.3" transform="translate(450,246) scale(.885) translate(-450,-246)"/>'
      + '<path class="tex" d="' + grain + '" transform="translate(450,246) scale(.885) translate(-450,-246)"/>'
      /* 盾片 */
      + '<path d="M420,296 C440,306 452,338 448,376 C444,408 428,432 408,440 C416,410 420,372 418,340 C417,320 418,306 420,296 Z" fill="#E8D8B2" stroke="#3A3428" stroke-width="1.6"/>'
      /* 胚芽鞘 */
      + '<path d="M398,306 C382,316 374,338 376,360 C378,380 388,394 400,400 C392,380 390,344 398,306 Z" fill="#DCE8C8" stroke="#3A3428" stroke-width="1.5"/>'
      /* 幼叶 */
      + '<path d="M394,322 C384,334 382,352 386,368 C392,352 394,336 394,322 Z" fill="#B9D0A0" stroke="#3A3428" stroke-width="1.3"/>'
      /* 生长点 */
      + '<circle cx="400" cy="392" r="6" fill="#B9D0A0" stroke="#3A3428" stroke-width="1.2"/>'
      /* 胚轴 */
      + '<path d="M400,400 C406,410 412,416 418,420 L412,432 C404,426 398,418 394,410 Z" fill="#E3D3A6" stroke="#3A3428" stroke-width="1.3"/>'
      /* 胚根 + 胚根鞘 */
      + '<path d="M418,424 C428,432 432,446 428,456 C422,450 416,440 412,432 Z" fill="#F1E2BC" stroke="#3A3428" stroke-width="1.3"/>'
      + '<path d="M424,426 C436,434 442,450 438,462 C430,454 424,442 420,434 Z" fill="none" stroke="#3A3428" stroke-width="1.2" opacity=".75"/>'
      /* 左侧标签 */
      + '<path class="lead" d="M336,120 L268,110 L216,110"/><text class="lbl" x="208" y="116" text-anchor="end">果皮和种皮</text>'
      + '<path class="lead" d="M348,190 L268,182 L216,182"/><text class="lbl" x="208" y="188" text-anchor="end">糊粉层</text>'
      + '<path class="lead" d="M420,262 L268,262 L216,262"/><text class="lbl" x="208" y="268" text-anchor="end">胚乳</text>'
      /* 右侧标签 */
      + '<path class="lead" d="M446,352 L560,340"/><text class="lbl" x="568" y="346">盾片（子叶）</text>'
      + '<path class="lead" d="M384,344 L560,378"/><text class="lbl" x="568" y="384">胚芽鞘</text>'
      + '<path class="lead" d="M388,356 L560,412"/><text class="lbl" x="568" y="418">幼叶</text>'
      + '<path class="lead" d="M400,392 L560,446"/><text class="lbl" x="568" y="452">胚芽生长点</text>'
      + '<path class="lead" d="M416,424 L560,480"/><text class="lbl" x="568" y="486">胚轴</text>'
      + '<path class="lead" d="M428,448 L560,514"/><text class="lbl" x="568" y="520">胚根</text>'
      + '<path class="lead" d="M438,456 L560,548"/><text class="lbl" x="568" y="554">胚根鞘</text>'
      + '</g>';
    return svg('0 0 760 580', inner);
  }

  /* ============================================================
     Q1：种子轮廓（可交互）
     ============================================================ */
  function seedOutline() {
    var inner = '<defs>'
      + '<pattern id="endoPat" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">'
      + '<rect width="9" height="9" fill="#F5EACD"/><circle cx="2.4" cy="2.4" r="1.15" fill="#C9A24E" opacity=".7"/></pattern>'
      + '<radialGradient id="embryoGlow" cx="50%" cy="50%" r="50%">'
      + '<stop offset="0" stop-color="#C1663C" stop-opacity=".4"/><stop offset="100%" stop-color="#C1663C" stop-opacity="0"/></radialGradient>'
      + '</defs>'
      + '<g transform="translate(26,30)">'
      +   '<g transform="translate(124,132) scale(.88) translate(-124,-132)">'
      +     '<path class="s-endo" d="' + BEAN + '"/></g>'
      +   '<path class="s-ring" d="' + BEAN + '"/>'
      +   '<path class="s-outer" d="' + BEAN + '"/>'
      +   '<g class="s-embryo">'
      +     '<ellipse class="s-embryo-glow" cx="104" cy="158" rx="42" ry="38" fill="url(#embryoGlow)"/>'
      +     '<path d="M96,150 C98,136 100,126 106,120 C111,124 114,132 114,140 C114,148 110,154 105,158 Z" fill="#F8EDD2" stroke="#C1663C" stroke-width="1.4"/>'
      +     '<path d="M96,152 C102,148 110,148 112,153 C112,159 105,163 98,161 Z" fill="#F2E3BE" stroke="#C1663C" stroke-width="1.3"/>'
      +     '<path d="M99,160 C95,168 92,175 90,181 C96,181 102,175 105,167 C107,163 104,159 99,160 Z" fill="#A8BE8E" stroke="#5F7B4E" stroke-width="1.2"/>'
      +   '</g>'
      +   '<text class="s-lbl" x="140" y="0" text-anchor="middle">种皮</text>'
      +   '<path d="M140,6 L140,18" stroke="#7E8B77" stroke-width="1" opacity=".6"/>'
      +   '<text class="s-lbl s-lbl--warm s-endo-label" x="250" y="122" text-anchor="start">胚乳</text>'
      +   '<text class="s-lbl s-noendo-label" x="250" y="114" text-anchor="start">无胚乳</text>'
      +   '<text class="s-lbl s-lbl--sm s-noendo-label" x="250" y="136" text-anchor="start">养料在子叶里</text>'
      +   '<path class="s-endo-label" d="M244,118 L200,126" stroke="#C1663C" stroke-width="1" opacity=".55" fill="none"/>'
      +   '<path class="s-noendo-label" d="M244,110 L200,118" stroke="#7E8B77" stroke-width="1" opacity=".55" fill="none"/>'
      +   '<text class="s-lbl s-lbl--warm" x="150" y="222" text-anchor="middle" style="font-size:14px">胚</text>'
      + '</g>';
    return '<svg class="seed-art" id="seedArt" viewBox="0 0 340 330" role="img" aria-label="一颗种子的轮廓示意图">' + inner + '</svg>';
  }

  /* ============================================================
     Part 2：土壤横切面（1000 × 560）
     ============================================================ */
  function soilScene() {
    var inner = ''
      + '<defs>'
      + '<linearGradient id="skyP2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FCF9F0"/><stop offset="100%" stop-color="#EFE9D6"/></linearGradient>'
      + '<linearGradient id="soilP2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A37E58"/><stop offset="45%" stop-color="#7E5B3C"/><stop offset="100%" stop-color="#4E3521"/></linearGradient>'
      + '<radialGradient id="sunP2" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#F0DFAE"/><stop offset="100%" stop-color="#F0DFAE" stop-opacity="0"/></radialGradient>'
      + '<radialGradient id="growGlow" cx="50%" cy="60%" r="50%"><stop offset="0" stop-color="#F3E3B8" stop-opacity=".75"/><stop offset="100%" stop-color="#F3E3B8" stop-opacity="0"/></radialGradient>'
      + '<radialGradient id="haloG" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#F7E7B8" stop-opacity=".9"/><stop offset="70%" stop-color="#EBD9AE" stop-opacity=".35"/><stop offset="100%" stop-color="#EBD9AE" stop-opacity="0"/></radialGradient>'
      + '<radialGradient id="vign" cx="50%" cy="45%" r="72%"><stop offset="55%" stop-color="#3C2C1A" stop-opacity="0"/><stop offset="100%" stop-color="#3C2C1A" stop-opacity=".2"/></radialGradient>'
      + '</defs>'
      + '<rect width="1000" height="560" fill="url(#skyP2)"/>'
      + '<ellipse id="p2Sun" cx="800" cy="96" rx="150" ry="120" fill="url(#sunP2)" opacity="0"/>'
      /* 土面 */
      + '<path d="M0,300 C120,292 240,304 360,298 C480,292 600,302 720,296 C820,291 920,299 1000,294 L1000,560 L0,560 Z" fill="url(#soilP2)"/>'
      + '<path d="M0,300 C120,292 240,304 360,298 C480,292 600,302 720,296 C820,291 920,299 1000,294" stroke="#3E2A18" stroke-width="2.4" fill="none" opacity=".5"/>'
      /* 草叶 */
      + '<g stroke="#7E9A69" stroke-width="3.4" stroke-linecap="round" fill="none" opacity=".9">'
      + '<path d="M120,298 C118,278 110,266 104,258"/><path d="M132,298 C136,280 146,268 154,262"/>'
      + '<path d="M880,294 C878,274 870,262 864,254"/><path d="M892,294 C896,276 906,264 914,258"/>'
      + '</g>'
      /* 土壤纹理 */
      + '<g fill="#2E1F12" opacity=".2">'
      + '<circle cx="120" cy="370" r="2.6"/><circle cx="220" cy="440" r="2"/><circle cx="330" cy="390" r="2.4"/>'
      + '<circle cx="430" cy="490" r="3"/><circle cx="640" cy="410" r="2"/><circle cx="740" cy="480" r="2.6"/>'
      + '<circle cx="860" cy="390" r="2.2"/><circle cx="930" cy="450" r="2.8"/><circle cx="200" cy="520" r="2.4"/>'
      + '<circle cx="600" cy="530" r="2.6"/><circle cx="820" cy="524" r="2.2"/>'
      + '</g>'
      /* 生长暖光 */
      + '<ellipse class="g-glow" cx="500" cy="300" rx="150" ry="120" fill="url(#growGlow)" opacity="0"/>'
      /* 种子 */
      + '<g class="g-seed">'
      +   '<ellipse class="g-halo" cx="500" cy="374" rx="70" ry="56" fill="url(#haloG)" opacity="0"/>'
      +   '<g transform="translate(500,378) rotate(-10) scale(.5) translate(-124,-132)">'
      +     '<g class="g-seed-body">'
      +       '<path d="' + BEAN + '" fill="#EBD9AE" stroke="#4A3B28" stroke-width="5"/>'
      +       '<path d="M96,150 C100,138 102,128 107,121 C112,125 115,133 115,141 C115,149 111,155 106,159 Z" fill="#FBF0D6" stroke="#8A6B45" stroke-width="3"/>'
      +       '<path d="M99,160 C95,168 92,175 90,181 C96,181 102,175 105,167 C107,163 104,159 99,160 Z" fill="#B9D0A0" stroke="#5F7B4E" stroke-width="3"/>'
      +     '</g>'
      +   '</g>'
      + '</g>'
      /* 胚根 */
      + '<g class="g-root">'
      +   '<path class="g-main" pathLength="1" d="M498,428 C493,458 489,486 489,512 C489,528 491,540 494,552" fill="none" stroke="#C08A5E" stroke-width="5.5" stroke-linecap="round"/>'
      +   '<path class="g-lat g-lat1" pathLength="1" d="M492,468 C481,479 471,489 463,501" fill="none" stroke="#C08A5E" stroke-width="3" stroke-linecap="round"/>'
      +   '<path class="g-lat g-lat2" pathLength="1" d="M490,496 C503,507 514,518 522,532" fill="none" stroke="#C08A5E" stroke-width="3" stroke-linecap="round"/>'
      +   '<path class="g-lat g-lat3" pathLength="1" d="M490,522 C480,532 473,540 467,550" fill="none" stroke="#C08A5E" stroke-width="2.6" stroke-linecap="round"/>'
      +   '<g class="g-hairs" stroke="#C08A5E" stroke-width="1.6" stroke-linecap="round" opacity="0" fill="none">'
      +     '<path d="M494,446 L480,442"/><path d="M496,452 L509,447"/>'
      +     '<path d="M490,478 L476,476"/><path d="M489,486 L503,482"/>'
      +     '<path d="M489,510 L476,512"/><path d="M489,520 L502,518"/>'
      +     '<path d="M491,534 L479,538"/><path d="M492,542 L504,540"/>'
      +   '</g>'
      + '</g>'
      /* 芽 */
      + '<g class="g-shoot">'
      +   '<path class="g-stem" pathLength="1" d="M500,330 C507,312 507,292 502,272 C499,258 498,248 499,240" fill="none" stroke="#6E8B5A" stroke-width="6" stroke-linecap="round"/>'
      +   '<g class="g-leaves">'
      +     '<path class="g-leaf g-leaf-l" d="M499,240 C485,225 468,220 454,224 C462,243 479,250 497,247 Z" fill="#A8BE8E" stroke="#4E6B40" stroke-width="2"/>'
      +     '<path class="g-leaf g-leaf-r" d="M499,240 C513,225 530,220 544,224 C536,243 519,250 501,247 Z" fill="#BBD0A2" stroke="#4E6B40" stroke-width="2"/>'
      +   '</g>'
      + '</g>'
      /* 顶破土面的土堆与碎屑 */
      + '<g class="g-mound" opacity="0">'
      +   '<path d="M462,303 C474,293 487,289 500,289 C513,289 526,293 538,303 C516,308 484,308 462,303 Z" fill="#A9855E"/>'
      +   '<path d="M462,303 C474,293 487,289 500,289 C513,289 526,293 538,303" stroke="#7A5A3C" stroke-width="1.4" fill="none" opacity=".45"/>'
      +   '<circle cx="478" cy="300" r="1.8" fill="#7A5A3C" opacity=".5"/>'
      +   '<circle cx="508" cy="299" r="1.5" fill="#7A5A3C" opacity=".45"/>'
      +   '<circle cx="524" cy="301" r="1.9" fill="#7A5A3C" opacity=".4"/>'
      + '</g>'
      + '<g class="g-crumbs" fill="#8A6647">'
      +   '<circle class="g-crumb" cx="486" cy="300" r="3.2" style="--dx:-30px;--dy:-26px"/>'
      +   '<circle class="g-crumb" cx="500" cy="299" r="2.6" style="--dx:-8px;--dy:-38px"/>'
      +   '<circle class="g-crumb" cx="512" cy="300" r="3" style="--dx:18px;--dy:-30px"/>'
      +   '<circle class="g-crumb" cx="520" cy="301" r="2.2" style="--dx:38px;--dy:-18px"/>'
      +   '<circle class="g-crumb" cx="492" cy="302" r="2" style="--dx:-44px;--dy:-8px"/>'
      + '</g>'
      /* 空气里的微尘与暗角，增加层次 */
      + '<g class="g-dust" fill="#C9A87E" opacity="0">'
      +   '<circle cx="420" cy="230" r="2.2"/><circle cx="470" cy="180" r="1.6"/>'
      +   '<circle cx="560" cy="210" r="2"/><circle cx="610" cy="160" r="1.4"/>'
      +   '<circle cx="530" cy="120" r="1.8"/><circle cx="660" cy="240" r="1.6"/>'
      + '</g>'
      + '<rect width="1000" height="560" fill="url(#vign)" pointer-events="none"/>'
      /* 水 */
      + '<g id="p2Water" class="p2-water" opacity="0">'
      +   '<path d="M448,120 C432,120 424,108 430,96 C432,84 446,78 456,84 C460,70 478,66 488,76 C500,68 516,74 518,88 C532,90 536,106 524,114 Z" fill="#B8D2DE" opacity=".55"/>'
      +   '<path d="M440,150 C438,162 432,170 432,178 C432,186 438,192 446,192 C454,192 460,186 460,178 C460,170 454,162 452,150 Z" fill="#7FAFC6"/>'
      +   '<path d="M470,164 C468,174 463,181 463,187 C463,194 468,199 475,199 C482,199 487,194 487,187 C487,181 482,174 480,164 Z" fill="#7FAFC6"/>'
      +   '<path d="M500,150 C498,162 492,170 492,178 C492,186 498,192 506,192 C514,192 520,186 520,178 C520,170 514,162 512,150 Z" fill="#7FAFC6"/>'
      +   '<path d="M530,164 C528,174 523,181 523,187 C523,194 528,199 535,199 C542,199 547,194 547,187 C547,181 542,174 540,164 Z" fill="#7FAFC6"/>'
      + '</g>'
      /* 温度 */
      + '<g id="p2Warm" class="p2-warm" opacity="0">'
      +   '<circle cx="800" cy="96" r="44" fill="#F2D79A" stroke="#D8A94E" stroke-width="2"/>'
      +   '<g stroke="#D8A94E" stroke-width="3" stroke-linecap="round" fill="none">'
      +   '<path d="M800,32 L800,18"/><path d="M800,160 L800,174"/><path d="M736,96 L722,96"/><path d="M864,96 L878,96"/>'
      +   '<path d="M755,51 L745,41"/><path d="M845,141 L855,151"/><path d="M845,51 L855,41"/><path d="M755,141 L745,151"/>'
      +   '</g>'
      +   '<rect x="890" y="200" width="18" height="92" rx="9" fill="#F7F2E5" stroke="#8A6B45" stroke-width="2"/>'
      +   '<rect x="894" y="246" width="10" height="40" rx="5" fill="#C1663C"/>'
      +   '<circle cx="899" cy="290" r="14" fill="#C1663C"/>'
      + '</g>'
      /* 氧气 */
      + '<g id="p2Oxy" class="p2-oxy" opacity="0">'
      +   '<circle cx="596" cy="300" r="19" fill="#EAF2F5" stroke="#8FB4C4" stroke-width="2" opacity=".92"/>'
      +   '<circle cx="626" cy="272" r="12" fill="#EAF2F5" stroke="#8FB4C4" stroke-width="1.8" opacity=".92"/>'
      +   '<circle cx="612" cy="326" r="8" fill="#EAF2F5" stroke="#8FB4C4" stroke-width="1.6" opacity=".92"/>'
      +   '<circle cx="591" cy="295" r="2" fill="#3D5F45"/><circle cx="599" cy="295" r="2" fill="#3D5F45"/>'
      +   '<path d="M586,301 C590,306 596,306 600,301" stroke="#3D5F45" stroke-width="1.6" fill="none" stroke-linecap="round"/>'
      + '</g>';
    return '<svg class="p2-svg" viewBox="0 0 1000 560" preserveAspectRatio="xMidYMid meet" role="img" aria-label="土壤横切面示意">' + inner + '</svg>';
  }

  /* ============================================================
     Part 2：幼苗两种类型（1000 × 560）
     ============================================================ */
  function seedling(type) {
    var epi = type === 'epigeal';
    var inner = ''
      + '<defs>'
      + '<linearGradient id="skyP3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FCF9F0"/><stop offset="100%" stop-color="#EFE9D6"/></linearGradient>'
      + '<linearGradient id="soilP3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A37E58"/><stop offset="45%" stop-color="#7E5B3C"/><stop offset="100%" stop-color="#4E3521"/></linearGradient>'
      + '</defs>'
      + '<rect width="1000" height="560" fill="url(#skyP3)"/>'
      + '<path d="M0,330 C120,322 240,334 360,328 C480,322 600,332 720,326 C820,321 920,329 1000,324 L1000,560 L0,560 Z" fill="url(#soilP3)"/>'
      + '<path d="M0,330 C120,322 240,334 360,328 C480,322 600,332 720,326 C820,321 920,329 1000,324" stroke="#3E2A18" stroke-width="2.4" fill="none" opacity=".5"/>'
      + '<g fill="#2E1F12" opacity=".2"><circle cx="160" cy="420" r="2.6"/><circle cx="320" cy="480" r="2"/><circle cx="700" cy="450" r="2.4"/><circle cx="860" cy="500" r="2.8"/><circle cx="200" cy="510" r="2"/></g>'
      + '<g stroke="#7E9A69" stroke-width="3.4" stroke-linecap="round" fill="none" opacity=".85">'
      + '<path d="M180,328 C178,308 170,296 164,288"/><path d="M192,328 C196,310 206,298 214,292"/>'
      + '<path d="M820,324 C818,304 810,292 804,284"/><path d="M832,324 C836,306 846,294 854,288"/>'
      + '</g>';

    if (epi) {
      inner += '<g class="sd-plant">'
        + '<path pathLength="1" class="sd-root" d="M500,438 C500,470 500,500 500,536" fill="none" stroke="#C08A5E" stroke-width="6" stroke-linecap="round"/>'
        + '<path pathLength="1" class="sd-root2" d="M500,470 C486,486 478,500 474,514" fill="none" stroke="#C08A5E" stroke-width="3" stroke-linecap="round"/>'
        + '<path pathLength="1" class="sd-hypo" d="M500,436 C500,392 500,340 500,292" fill="none" stroke="#7E9A69" stroke-width="8" stroke-linecap="round"/>'
        + '<g class="sd-cotyl">'
        +   '<path d="M500,292 C480,278 456,274 436,284 C450,304 478,310 498,302 Z" fill="#A8BE8E" stroke="#4E6B40" stroke-width="2"/>'
        +   '<path d="M500,292 C520,278 544,274 564,284 C550,304 522,310 502,302 Z" fill="#BBD0A2" stroke="#4E6B40" stroke-width="2"/>'
        + '</g>'
        + '<path pathLength="1" class="sd-epi" d="M500,288 C500,258 500,232 500,210" fill="none" stroke="#6E8B5A" stroke-width="5" stroke-linecap="round"/>'
        + '<g class="sd-leaves">'
        +   '<path d="M500,210 C486,196 472,192 460,196 C466,212 480,218 496,216 Z" fill="#8FA97A" stroke="#4E6B40" stroke-width="1.6"/>'
        +   '<path d="M500,210 C514,196 528,192 540,196 C534,212 520,218 504,216 Z" fill="#A8BE8E" stroke="#4E6B40" stroke-width="1.6"/>'
        + '</g>'
        + '</g>';
    } else {
      inner += '<g class="sd-plant">'
        + '<path pathLength="1" class="sd-root" d="M500,470 C500,500 500,520 500,546" fill="none" stroke="#C08A5E" stroke-width="6" stroke-linecap="round"/>'
        + '<path pathLength="1" class="sd-root2" d="M500,496 C486,510 478,520 474,532" fill="none" stroke="#C08A5E" stroke-width="3" stroke-linecap="round"/>'
        + '<g class="sd-cotyl">'
        +   '<path d="M500,462 C480,450 456,450 440,460 C454,478 480,482 498,472 Z" fill="#CBB98E" stroke="#6B5A3A" stroke-width="2"/>'
        +   '<path d="M500,462 C520,450 544,450 560,460 C546,478 520,482 502,472 Z" fill="#DCCBA0" stroke="#6B5A3A" stroke-width="2"/>'
        + '</g>'
        + '<path pathLength="1" class="sd-epi" d="M500,458 C500,400 500,330 500,264" fill="none" stroke="#7E9A69" stroke-width="8" stroke-linecap="round"/>'
        + '<g class="sd-leaves">'
        +   '<path d="M500,264 C484,248 466,242 450,246 C458,264 476,272 496,270 Z" fill="#8FA97A" stroke="#4E6B40" stroke-width="2"/>'
        +   '<path d="M500,264 C516,248 534,242 550,246 C542,264 524,272 504,270 Z" fill="#A8BE8E" stroke="#4E6B40" stroke-width="2"/>'
        +   '<path d="M500,228 C488,216 474,212 462,216 C468,230 482,236 496,234 Z" fill="#A8BE8E"/>'
        +   '<path d="M500,228 C512,216 526,212 538,216 C532,230 518,236 504,234 Z" fill="#BBD0A2"/>'
        + '</g>'
        + '</g>';
    }
    return '<svg class="p2-svg" viewBox="0 0 1000 560" preserveAspectRatio="xMidYMid meet" role="img">' + inner + '</svg>';
  }

  /* 首页剪影背景 */
  function homeBg() {
    return '<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice">'
      + '<defs>'
      + '<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FCF9F0"/><stop offset="42%" stop-color="#F4EEDC"/><stop offset="100%" stop-color="#D4DCC0"/></linearGradient>'
      + '<filter id="b18" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="12"/></filter>'
      + '<filter id="b9" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="7"/></filter>'
      + '<filter id="b4" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3"/></filter>'
      + '</defs>'
      + '<rect width="1600" height="900" fill="url(#sky)"/>'
      + '<g class="bg-far" filter="url(#b18)" fill="#1F3A26" opacity=".3">'
      + '<path d="M-60,700 C160,588 320,640 470,610 C640,576 760,520 930,540 C1110,562 1240,620 1420,596 C1520,582 1600,600 1660,616 L1660,900 L-60,900 Z"/>'
      + '<path d="M-40,764 C120,722 250,762 400,744 C560,724 660,692 820,714 C980,736 1100,772 1260,754 C1400,738 1520,744 1640,764 L1640,900 L-40,900 Z" opacity=".85"/>'
      + '<ellipse cx="250" cy="470" rx="152" ry="122"/><ellipse cx="168" cy="522" rx="102" ry="82"/><ellipse cx="334" cy="516" rx="106" ry="84"/>'
      + '<path d="M242,558 L262,558 L272,764 L232,764 Z"/>'
      + '<ellipse cx="1362" cy="430" rx="182" ry="142"/><ellipse cx="1250" cy="502" rx="120" ry="98"/><ellipse cx="1472" cy="492" rx="128" ry="102"/>'
      + '<path d="M1350,540 L1374,540 L1386,784 L1338,784 Z"/>'
      + '</g>'
      + '<g class="bg-mid" filter="url(#b9)" fill="#1F3A26" opacity=".32">'
      + '<g transform="translate(96,900)"><path d="M0,0 C-6,-120 -26,-220 -70,-320 C-30,-268 -8,-190 6,-70 Z"/><path d="M0,0 C18,-116 52,-206 106,-292 C64,-238 34,-160 12,-56 Z"/><path d="M2,-60 C-40,-96 -70,-146 -86,-196 C-52,-160 -22,-120 4,-78 Z"/></g>'
      + '<g transform="translate(1500,900)"><path d="M0,0 C-4,-140 -18,-250 -58,-352 C-18,-292 0,-200 8,-80 Z"/><path d="M0,0 C22,-130 60,-228 118,-312 C70,-252 36,-166 14,-62 Z"/><path d="M4,-70 C-36,-104 -66,-152 -82,-200 C-48,-164 -18,-126 6,-86 Z"/></g>'
      + '</g>'
      + '<g class="bg-near" filter="url(#b4)" fill="none" stroke="#1F3A26" stroke-width="8" stroke-linecap="round" opacity=".48">'
      + '<path d="M60,900 C56,830 34,790 30,742"/><path d="M110,900 C112,838 128,800 152,764"/><path d="M170,900 C162,824 136,788 118,742"/>'
      + '<path d="M250,900 C252,844 274,806 300,778"/><path d="M330,900 C324,838 300,800 286,764"/><path d="M420,900 C424,846 448,810 476,786"/>'
      + '<path d="M520,900 C514,840 492,806 480,772"/><path d="M640,900 C646,850 668,816 696,794"/><path d="M740,900 C734,842 712,808 700,776"/>'
      + '<path d="M900,900 C906,848 928,814 956,792"/><path d="M1000,900 C994,842 972,808 960,776"/><path d="M1120,900 C1126,850 1148,816 1176,794"/>'
      + '<path d="M1230,900 C1224,842 1202,808 1190,776"/><path d="M1350,900 C1356,848 1378,814 1406,792"/><path d="M1460,900 C1454,842 1432,808 1420,776"/>'
      + '<path d="M1550,900 C1556,850 1578,816 1600,796"/><path d="M30,900 C34,852 52,820 76,798"/>'
      + '</g>'
      + '</svg>';
  }

  global.FIG = {
    bean: bean, arrowhead: arrowhead, castor: castor, wheat: wheat,
    seedOutline: seedOutline, soilScene: soilScene, seedling: seedling, homeBg: homeBg
  };
})(window);
