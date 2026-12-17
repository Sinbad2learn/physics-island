(function () {
  "use strict";

  var DATA = window.PHYSICS_CARDS;
  var STORAGE_KEY = "physics-island-progress-v1";
  var app = document.getElementById("app");

  var books = [];
  if (DATA.books && DATA.books.length) {
    books = DATA.books.slice();
  } else if (DATA.chapters) {
    books = [{ id: "bixiu1", title: "必修第一册", chapters: DATA.chapters }];
  }
  if (window.PHYSICS_BOOK2) books.push(window.PHYSICS_BOOK2);
  if (window.PHYSICS_BOOK3) books.push(window.PHYSICS_BOOK3);
  if (window.PHYSICS_BOOK4) books.push(window.PHYSICS_BOOK4);
  if (window.PHYSICS_BOOK5) books.push(window.PHYSICS_BOOK5);
  if (window.PHYSICS_BOOK6) books.push(window.PHYSICS_BOOK6);

  var SHORT_TITLES = {
    bixiu1: "必修一",
    bixiu2: "必修二",
    bixiu3: "必修三",
    xuanxiu1: "选必一",
    xuanxiu2: "选必二",
    xuanxiu3: "选必三"
  };
  books.forEach(function (book) {
    book.shortTitle = book.shortTitle || SHORT_TITLES[book.id] || book.title;
  });

  var cards = [];
  books.forEach(function (book) {
    var bookIndex = 0;
    book.chapters.forEach(function (chapter) {
      chapter.book = book;
      chapter.cards.forEach(function (card) {
        cards.push({
          id: card.id,
          title: card.title,
          subtitle: card.subtitle,
          badge: card.badge,
          scene: card.scene,
          sceneEmoji: card.sceneEmoji,
          explain: card.explain,
          formula: card.formula,
          symbols: card.symbols,
          conditions: card.conditions,
          mnemonic: card.mnemonic,
          visual: card.visual,
          quiz: card.quiz,
          source: card.source,
          chapter: chapter,
          book: book,
          bookIndex: bookIndex,
          index: cards.length
        });
        bookIndex++;
      });
    });
    book.cardCount = bookIndex;
  });

  var state = loadState();

  function emptyState() {
    return { lastCardId: null, seen: {}, confused: {}, quiz: {}, filter: "all", collapsed: {}, bookId: null };
  }

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return emptyState();
      var parsed = JSON.parse(raw);
      var filter = ["all", "confused", "unseen", "seen"].indexOf(parsed.filter) >= 0 ? parsed.filter : "all";
      return {
        lastCardId: parsed.lastCardId || null,
        seen: parsed.seen || {},
        confused: parsed.confused || {},
        quiz: parsed.quiz || {},
        filter: filter,
        collapsed: parsed.collapsed || {},
        bookId: parsed.bookId || null
      };
    } catch (e) {
      return emptyState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      /* 隐私模式下存储可能被禁用，页面仍可正常看。 */
    }
  }

  function esc(value) {
    return String(value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  var INLINE_MATH_RE = /(^|[^A-Za-z0-9])((?:T_?1\/2|[A-Za-zα-ωΑ-Ω]+\_[\u4e00-\u9fa5]+|[A-Za-zα-ωΑ-Ω]+\_[A-Za-z0-9]+|[A-Za-zα-ωΑ-Ω][0-9]+′|[A-Za-zα-ωΑ-Ω][0-9]+(?![A-Za-z0-9])|[A-Za-zα-ωΑ-Ω][0-9]+(?=[A-Za-z])|[A-Za-z][₀-₉]|[A-Za-z][\u4e00-\u9fa5]+|[ΔΣΩ][A-Za-z]+|[ΔΣΩθαβγλμωφρσενπ][A-Za-z]+|[θαβγλμωφρσενπ]|[A-Za-z]∞))(?![A-Za-z0-9′])/g;

  function normalizeMath(value) {
    var s = String(value);
    var groups = [];

    function stash(html) {
      var key = "\uE200" + groups.length + "\uE201";
      groups.push(html);
      return key;
    }

    s = s.replace(/\\text\{[^}]*\}/g, stash);
    s = s.replace(/([A-Za-z])([\u4e00-\u9fa5]+)/g, function (_, base, sub) {
      return stash(base + "_{\\text{" + sub + "}}");
    });

    var subMap = { "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4", "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9" };
    s = s.replace(/[₀₁₂₃₄₅₆₇₈₉]/g, function (ch) { return "_" + subMap[ch]; });

    var supMap = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9" };
    s = s.replace(/[⁻⁺]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, function (m) {
      var sign = m.charAt(0) === "⁻" ? "-" : (m.charAt(0) === "⁺" ? "+" : "");
      var digits = m.replace(/[⁻⁺]/g, "").split("").map(function (ch) { return supMap[ch]; }).join("");
      return "^{" + sign + digits + "}";
    });

    s = s.replace(/T_?1\/2/g, "T_{1/2}");
    s = s.replace(/′/g, "'");
    s = s.replace(/([A-Za-z])∞/g, "$1_{\\infty}");
    s = s.replace(/_max/g, "_{\\text{max}}");
    s = s.replace(/_min/g, "_{\\text{min}}");
    s = s.replace(/_合/g, "_{\\text{合}}");
    s = s.replace(/(^|[^A-Za-z0-9])([A-Za-z])_([A-Za-z0-9]+)/g, "$1$2_{$3}");
    s = s.replace(/(^|[^A-Za-z0-9_{])([A-Za-z])([0-9]+)(?![A-Za-z0-9}])/g, "$1$2_{$3}");
    s = s.replace(/(^|[^A-Za-z0-9_{])([A-Za-z])([0-9]+)(?=[A-Za-z])/g, "$1$2_{$3}");
    s = s.replace(/(cos|sin|tan)(?![A-Za-z])/g, "\\$1 ");
    s = s.replace(/[ΔΣΩθαβγλμωφρσενπ]/g, function (ch) {
      return { "Δ": "\\Delta ", "Σ": "\\Sigma ", "Ω": "\\Omega ", "θ": "\\theta ", "α": "\\alpha ", "β": "\\beta ", "γ": "\\gamma ", "λ": "\\lambda ", "μ": "\\mu ", "ω": "\\omega ", "φ": "\\phi ", "ρ": "\\rho ", "σ": "\\sigma ", "ε": "\\varepsilon ", "ν": "\\nu ", "π": "\\pi " }[ch];
    });
    s = s.replace(/(sqrt|√)\(([^()]*)\)/g, "\\sqrt{$2}");
    s = s.replace(/½/g, "\\frac{1}{2}");
    s = s.replace(/·/g, "\\cdot ");
    s = s.replace(/×/g, "\\times ");
    s = s.replace(/≈/g, "\\approx ");
    s = s.replace(/≤/g, "\\le ");
    s = s.replace(/≥/g, "\\ge ");
    s = s.replace(/→/g, "\\to ");
    s = s.replace(/↔/g, "\\leftrightarrow ");
    s = s.replace(/°/g, "^{\\circ}");
    s = s.replace(/…/g, "\\dots ");
    s = s.replace(/∞/g, "\\infty ");
    s = s.replace(/[\u4e00-\u9fa5]+/g, function (run) { return "\\text{" + run + "}"; });
    s = s.replace(/\uE200(\d+)\uE201/g, function (_, i) { return groups[+i]; });
    return s;
  }

  function symbolHtml(value) {
    var s = esc(String(value));
    s = s.replace(/T_?1\/2/g, "T<sub>1/2</sub>");
    s = s.replace(/([A-Za-zα-ωΑ-Ω])_\{([^}]*)\}/g, "$1<sub>$2</sub>");
    s = s.replace(/_max/g, "<sub>max</sub>");
    s = s.replace(/_min/g, "<sub>min</sub>");
    s = s.replace(/_合/g, "<sub>合</sub>");
    s = s.replace(/([A-Za-zα-ωΑ-Ω])_([A-Za-z0-9]+)/g, "$1<sub>$2</sub>");
    s = s.replace(/([A-Za-zα-ωΑ-Ω])∞/g, "$1<sub>∞</sub>");
    s = s.replace(/([A-Za-zα-ωΑ-Ω])([0-9]+)/g, "$1<sub>$2</sub>");
    s = s.replace(/([A-Za-zα-ωΑ-Ω])([\u4e00-\u9fa5]+)/g, "$1<sub>$2</sub>");
    var subMap = { "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4", "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9" };
    s = s.replace(/[₀₁₂₃₄₅₆₇₈₉]/g, function (ch) { return "<sub>" + subMap[ch] + "</sub>"; });
    return s;
  }

  function unitHtml(value) {
    var s = esc(String(value));
    var supMap = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9" };
    s = s.replace(/[⁻⁺]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, function (m) {
      var sign = m.charAt(0) === "⁻" ? "−" : (m.charAt(0) === "⁺" ? "+" : "");
      var digits = m.replace(/[⁻⁺]/g, "").split("").map(function (ch) { return supMap[ch]; }).join("");
      return "<sup>" + sign + digits + "</sup>";
    });
    return s;
  }

  function renderInlineMath(value) {
    var raw = String(value);
    if (!raw.trim()) return "";
    if (/^[\u4e00-\u9fa5]+$/.test(raw.trim())) return esc(raw);
    if (window.katex && typeof window.katex.renderToString === "function") {
      try {
        return window.katex.renderToString(normalizeMath(raw), {
          displayMode: false,
          throwOnError: true
        });
      } catch (e) {
        /* 落到下面的源码显示，保证页面还能看。 */
      }
    }
    return '<code class="inline-formula-fallback">' + esc(raw) + '</code>';
  }

  function fmt(value) {
    var text = String(value);
    var groups = [];

    function stash(html) {
      var key = "\uE100" + groups.length + "\uE101";
      groups.push(html);
      return key;
    }

    text = text.replace(/`([^`]+)`/g, function (_, body) {
      return stash(renderInlineMath(body));
    });
    text = text.replace(INLINE_MATH_RE, function (_, prefix, token) {
      return prefix + stash(renderInlineMath(token));
    });
    text = esc(text).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    return text.replace(/\uE100(\d+)\uE101/g, function (_, i) { return groups[+i]; });
  }

  function renderFormula(latex) {
    if (window.katex && typeof window.katex.renderToString === "function") {
      try {
        return window.katex.renderToString(latex, {
          displayMode: true,
          throwOnError: false
        });
      } catch (e) {
        /* 落到下面的源码显示，保证页面还能看。 */
      }
    }
    return '<code class="formula-fallback">' + esc(latex) + '</code>';
  }

  function pad(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function findCard(id) {
    for (var i = 0; i < cards.length; i++) {
      if (cards[i].id === id) return cards[i];
    }
    return null;
  }

  function markSeen(card) {
    state.seen[card.id] = true;
    state.lastCardId = card.id;
    saveState();
  }

  function matchesFilter(card) {
    if (state.filter === "confused") return !!state.confused[card.id];
    if (state.filter === "unseen") return !state.seen[card.id];
    if (state.filter === "seen") return !!state.seen[card.id];
    return true;
  }

  function chapterCollapsed(chapter, last) {
    if (state.collapsed[chapter.id] !== undefined) return state.collapsed[chapter.id];
    if (state.filter !== "all") return false;
    if (last) return chapter.id !== last.chapter.id;
    return chapter.id !== chapter.book.chapters[0].id;
  }

  var visuals = {
    train: function () {
      return '<svg viewBox="0 0 340 170" role="img" aria-label="高铁可以缩成一个小点">' +
        '<path d="M8 132 H332" stroke="#e8ddc9" stroke-width="3" stroke-linecap="round"/>' +
        '<rect x="18" y="52" width="180" height="62" rx="20" fill="#fff" stroke="#2f3a3a" stroke-width="4"/>' +
        '<path d="M18 78 H198" stroke="#2f3a3a" stroke-width="3"/>' +
        '<rect x="38" y="64" width="38" height="18" rx="6" fill="#8ed1e8"/>' +
        '<rect x="84" y="64" width="38" height="18" rx="6" fill="#8ed1e8"/>' +
        '<rect x="130" y="64" width="38" height="18" rx="6" fill="#8ed1e8"/>' +
        '<circle cx="60" cy="116" r="10" fill="#2f3a3a"/>' +
        '<circle cx="156" cy="116" r="10" fill="#2f3a3a"/>' +
        '<path d="M206 84 H270" stroke="#2f3a3a" stroke-width="3" stroke-dasharray="7 7"/>' +
        '<circle cx="292" cy="84" r="11" fill="#ff9b71" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="262" y="58" font-size="12" fill="#6f7d7b">缩成一个点</text>' +
        '<circle class="run-dot" cx="214" cy="84" r="5" fill="#ffd166"/>' +
        '</svg>';
    },
    track: function () {
      return '<svg viewBox="0 0 340 170" role="img" aria-label="位移只看起点到终点">' +
        '<ellipse cx="170" cy="88" rx="120" ry="52" fill="none" stroke="#2f3a3a" stroke-width="4"/>' +
        '<ellipse cx="170" cy="88" rx="92" ry="30" fill="none" stroke="#e8ddc9" stroke-width="3" stroke-dasharray="6 6"/>' +
        '<circle cx="60" cy="88" r="9" fill="#8fd3b0" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="40" y="120" font-size="12" fill="#6f7d7b">起点</text>' +
        '<circle cx="280" cy="88" r="9" fill="#ff9b71" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="264" y="120" font-size="12" fill="#6f7d7b">终点</text>' +
        '<path d="M68 68 H272" stroke="#8ed1e8" stroke-width="4" stroke-dasharray="2 8" stroke-linecap="round"/>' +
        '<text x="118" y="56" font-size="12" fill="#2a6d84">位移：只看起点到终点</text>' +
        '</svg>';
    },
    speedup: function () {
      return '<svg viewBox="0 0 340 170" role="img" aria-label="小汽车和火车速度变化一样，小汽车用时短">' +
        '<defs><marker id="arrow-speed" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill="#2f3a3a"/></marker></defs>' +
        '<text x="18" y="28" font-size="12" fill="#6f7d7b">都从 0 到 100 km/h</text>' +
        '<rect x="18" y="44" width="64" height="30" rx="10" fill="#ff9b71" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="50" y="64" font-size="11" text-anchor="middle" fill="#2f3a3a">小汽车</text>' +
        '<path d="M92 59 H246" stroke="#2f3a3a" stroke-width="3" marker-end="url(#arrow-speed)"/>' +
        '<text x="254" y="63" font-size="12" fill="#2f3a3a">10 s</text>' +
        '<rect x="18" y="104" width="104" height="34" rx="10" fill="#8ed1e8" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="70" y="126" font-size="11" text-anchor="middle" fill="#2f3a3a">火车</text>' +
        '<path d="M132 121 H190" stroke="#2f3a3a" stroke-width="3" marker-end="url(#arrow-speed)"/>' +
        '<text x="198" y="125" font-size="12" fill="#2f3a3a">300 s</text>' +
        '<text x="18" y="160" font-size="12" fill="#6f7d7b">时间短的，加速度大</text>' +
        '</svg>';
    },
    "vt-line": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="匀变速直线运动的 v-t 图像是一条斜线">' +
        '<path d="M46 18 V146 H318" fill="none" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="30" y="26" font-size="12" fill="#6f7d7b">v</text>' +
        '<text x="310" y="166" font-size="12" fill="#6f7d7b">t</text>' +
        '<path d="M60 132 L280 48" stroke="#ff9b71" stroke-width="5" stroke-linecap="round"/>' +
        '<circle cx="60" cy="132" r="5" fill="#2f3a3a"/>' +
        '<text x="34" y="136" font-size="12" fill="#2f3a3a">v₀</text>' +
        '<path d="M220 132 V71" stroke="#8ed1e8" stroke-width="3" stroke-dasharray="5 5"/>' +
        '<text x="228" y="104" font-size="12" fill="#2a6d84">at</text>' +
        '<text x="230" y="150" font-size="12" fill="#6f7d7b">t</text>' +
        '<text x="70" y="38" font-size="13" fill="#2f3a3a">斜率 = 加速度</text>' +
        '</svg>';
    },
    "vt-area": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="v-t 图线下的梯形面积表示位移">' +
        '<path d="M46 18 V146 H318" fill="none" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M60 132 L280 48 L280 132 Z" fill="#ffd166" opacity="0.55"/>' +
        '<path d="M60 132 L280 48" stroke="#ff9b71" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M60 132 H280" stroke="#2f3a3a" stroke-width="2" stroke-dasharray="5 5"/>' +
        '<text x="128" y="116" font-size="13" fill="#8a5a00">面积 = 位移</text>' +
        '<text x="34" y="136" font-size="12" fill="#2f3a3a">v₀</text>' +
        '<text x="286" y="136" font-size="12" fill="#2f3a3a">v</text>' +
        '<text x="286" y="166" font-size="12" fill="#6f7d7b">t</text>' +
        '</svg>';
    },
    "time-axis": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="时刻是点，时间间隔是段，位移只看起点到终点">' +
        '<defs><marker id="arrow-time" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill="#ff9b71"/></marker></defs>' +
        '<path d="M30 42 H310" stroke="#2f3a3a" stroke-width="3"/>' +
        '<circle cx="90" cy="42" r="7" fill="#8fd3b0" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="64" y="26" font-size="12" fill="#2f3a3a">8:00</text>' +
        '<circle cx="250" cy="42" r="7" fill="#ff9b71" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="230" y="26" font-size="12" fill="#2f3a3a">8:45</text>' +
        '<path d="M90 62 H250" stroke="#8ed1e8" stroke-width="4"/>' +
        '<text x="132" y="82" font-size="12" fill="#2a6d84">45 min（时间间隔）</text>' +
        '<path d="M46 132 q60 -34 120 0" stroke="#e8ddc9" stroke-width="4" fill="none" stroke-dasharray="6 6"/>' +
        '<path d="M46 132 H166" stroke="#ff9b71" stroke-width="4" marker-end="url(#arrow-time)"/>' +
        '<text x="44" y="162" font-size="12" fill="#6f7d7b">位移：只看起点到终点</text>' +
        '</svg>';
    },
    "v2x": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="动车从起点到站台，速度由 v0 变为 v，位移为 x">' +
        '<defs><marker id="arrow-v2x" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#ff9b71"/></marker></defs>' +
        '<rect x="274" y="30" width="44" height="64" rx="8" fill="#fff" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M274 48 H318" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="296" y="72" font-size="11" text-anchor="middle" fill="#6f7d7b">站台</text>' +
        '<rect x="24" y="48" width="118" height="50" rx="14" fill="#fff" stroke="#2f3a3a" stroke-width="4"/>' +
        '<rect x="38" y="60" width="24" height="16" rx="4" fill="#8ed1e8"/>' +
        '<rect x="70" y="60" width="24" height="16" rx="4" fill="#8ed1e8"/>' +
        '<circle cx="48" cy="98" r="7" fill="#2f3a3a"/>' +
        '<circle cx="118" cy="98" r="7" fill="#2f3a3a"/>' +
        '<text x="83" y="88" font-size="12" text-anchor="middle" fill="#2f3a3a">动车</text>' +
        '<path d="M150 73 H264" stroke="#ff9b71" stroke-width="4" marker-end="url(#arrow-v2x)"/>' +
        '<text x="154" y="60" font-size="12" fill="#2f3a3a">v₀</text>' +
        '<text x="250" y="60" font-size="12" fill="#2f3a3a">v</text>' +
        '<path d="M24 118 H274" stroke="#2f3a3a" stroke-width="2" stroke-dasharray="5 5"/>' +
        '<path d="M24 112 V124 M274 112 V124" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="149" y="140" font-size="12" text-anchor="middle" fill="#2f3a3a">位移 x</text>' +
        '<text x="24" y="168" font-size="12" fill="#2a6d84">已知 v₀、v、x，求 a，不用先求 t</text>' +
        '</svg>';
    },
    spring: function () {
      return '<svg viewBox="0 0 340 190" role="img" aria-label="弹簧悬挂重物，重力向下，弹力向上">' +
        '<defs>' +
        '<marker id="arrow-spring-down" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#2f3a3a"/></marker>' +
        '<marker id="arrow-spring-up" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#ff9b71"/></marker>' +
        '</defs>' +
        '<path d="M110 18 H230" stroke="#2f3a3a" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M170 18 V34" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M170 34 l-16 8 l32 8 l-32 8 l32 8 l-32 8 l32 8 l-32 8 l32 8 L170 102" fill="none" stroke="#8ed1e8" stroke-width="4" stroke-linejoin="round"/>' +
        '<rect x="136" y="102" width="68" height="40" rx="9" fill="#ff9b71" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="170" y="128" font-size="15" text-anchor="middle" fill="#2f3a3a">m</text>' +
        '<path d="M170 146 V180" stroke="#2f3a3a" stroke-width="4" marker-end="url(#arrow-spring-down)"/>' +
        '<text x="182" y="174" font-size="12" fill="#2f3a3a">G = mg</text>' +
        '<path d="M212 122 V82" stroke="#ff9b71" stroke-width="4" marker-end="url(#arrow-spring-up)"/>' +
        '<text x="222" y="104" font-size="12" fill="#b45f3a">F = kx</text>' +
        '<text x="18" y="62" font-size="12" fill="#6f7d7b">弹簧被拉长</text>' +
        '<path d="M96 58 H150" stroke="#6f7d7b" stroke-width="2" stroke-dasharray="4 4"/>' +
        '</svg>';
    },
    friction: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="箱子受到拉力和摩擦力，摩擦力阻碍相对运动">' +
        '<defs>' +
        '<marker id="arrow-friction-pull" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#ff9b71"/></marker>' +
        '<marker id="arrow-friction-f" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#2f3a3a"/></marker>' +
        '</defs>' +
        '<path d="M20 140 H320" stroke="#2f3a3a" stroke-width="3" stroke-linecap="round"/>' +
        '<rect x="88" y="78" width="120" height="62" rx="10" fill="#fff" stroke="#2f3a3a" stroke-width="4"/>' +
        '<text x="148" y="116" font-size="14" text-anchor="middle" fill="#2f3a3a">箱子</text>' +
        '<path d="M208 104 H300" stroke="#ff9b71" stroke-width="4" marker-end="url(#arrow-friction-pull)"/>' +
        '<text x="226" y="92" font-size="12" fill="#b45f3a">拉力</text>' +
        '<path d="M88 122 H30" stroke="#2f3a3a" stroke-width="4" marker-end="url(#arrow-friction-f)"/>' +
        '<text x="36" y="112" font-size="12" fill="#2f3a3a">摩擦力</text>' +
        '<text x="20" y="174" font-size="12" fill="#2a6d84">摩擦力总是阻碍相对运动（或趋势）</text>' +
        '</svg>';
    },
    "third-law": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="A 推 B，B 同时推 A，两个力大小相等方向相反">' +
        '<defs>' +
        '<marker id="arrow-third-right" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#ff9b71"/></marker>' +
        '<marker id="arrow-third-left" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#2f3a3a"/></marker>' +
        '</defs>' +
        '<rect x="36" y="58" width="70" height="56" rx="12" fill="#fff" stroke="#2f3a3a" stroke-width="4"/>' +
        '<text x="71" y="92" font-size="16" text-anchor="middle" fill="#2f3a3a">A</text>' +
        '<rect x="234" y="58" width="70" height="56" rx="12" fill="#fff" stroke="#2f3a3a" stroke-width="4"/>' +
        '<text x="269" y="92" font-size="16" text-anchor="middle" fill="#2f3a3a">B</text>' +
        '<path d="M110 78 H226" stroke="#ff9b71" stroke-width="4" marker-end="url(#arrow-third-right)"/>' +
        '<text x="130" y="66" font-size="12" fill="#b45f3a">A 对 B 的力</text>' +
        '<path d="M226 104 H110" stroke="#2f3a3a" stroke-width="4" marker-end="url(#arrow-third-left)"/>' +
        '<text x="130" y="126" font-size="12" fill="#2f3a3a">B 对 A 的力</text>' +
        '<text x="30" y="160" font-size="12" fill="#2a6d84">等大、反向、同一直线，作用在两个物体上</text>' +
        '</svg>';
    },
    parallelogram: function () {
      return '<svg viewBox="0 0 340 190" role="img" aria-label="平行四边形定则，F1 和 F2 的合力是对角线 F">' +
        '<defs><marker id="arrow-par" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#2f3a3a"/></marker></defs>' +
        '<path d="M50 150 L170 70" stroke="#ff9b71" stroke-width="4" marker-end="url(#arrow-par)"/>' +
        '<text x="82" y="76" font-size="13" fill="#b45f3a">F₁</text>' +
        '<path d="M50 150 H190" stroke="#8ed1e8" stroke-width="4" marker-end="url(#arrow-par)"/>' +
        '<text x="196" y="168" font-size="13" fill="#2a6d84">F₂</text>' +
        '<path d="M170 70 H310" stroke="#6f7d7b" stroke-width="2" stroke-dasharray="6 5"/>' +
        '<path d="M190 150 L310 70" stroke="#6f7d7b" stroke-width="2" stroke-dasharray="6 5"/>' +
        '<path d="M50 150 L310 70" stroke="#2f3a3a" stroke-width="4" marker-end="url(#arrow-par)"/>' +
        '<text x="178" y="94" font-size="13" fill="#2f3a3a">F</text>' +
        '<text x="30" y="184" font-size="12" fill="#2a6d84">以 F₁、F₂ 为邻边，对角线就是合力 F</text>' +
        '</svg>';
    },
    equilibrium: function () {
      return '<svg viewBox="0 0 340 190" role="img" aria-label="吊灯受两根绳的拉力和重力，合力为 0">' +
        '<defs>' +
        '<marker id="arrow-eq-up" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#8ed1e8"/></marker>' +
        '<marker id="arrow-eq-down" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#2f3a3a"/></marker>' +
        '</defs>' +
        '<path d="M80 30 H260" stroke="#2f3a3a" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M170 108 L110 30" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M170 108 L230 30" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M170 108 L112 42" stroke="#8ed1e8" stroke-width="4" marker-end="url(#arrow-eq-up)"/>' +
        '<path d="M170 108 L228 42" stroke="#8ed1e8" stroke-width="4" marker-end="url(#arrow-eq-up)"/>' +
        '<path d="M170 120 V178" stroke="#2f3a3a" stroke-width="4" marker-end="url(#arrow-eq-down)"/>' +
        '<circle cx="170" cy="114" r="18" fill="#ffd166" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="170" y="120" font-size="14" text-anchor="middle" fill="#2f3a3a">灯</text>' +
        '<text x="96" y="54" font-size="12" fill="#2a6d84">F₁</text>' +
        '<text x="232" y="54" font-size="12" fill="#2a6d84">F₂</text>' +
        '<text x="182" y="160" font-size="12" fill="#2f3a3a">G</text>' +
        '<text x="24" y="184" font-size="12" fill="#2a6d84">三个力合力为 0，灯保持静止</text>' +
        '</svg>';
    },
    inertia: function () {
      return '<svg viewBox="0 0 340 190" role="img" aria-label="公交车急刹车，乘客保持原来的速度向前倾">' +
        '<defs><marker id="arrow-inertia-brake" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#ff9b71"/></marker></defs>' +
        '<rect x="36" y="56" width="220" height="82" rx="16" fill="#fff" stroke="#2f3a3a" stroke-width="4"/>' +
        '<rect x="52" y="72" width="72" height="32" rx="6" fill="#8ed1e8"/>' +
        '<rect x="140" y="72" width="72" height="32" rx="6" fill="#8ed1e8"/>' +
        '<circle cx="84" cy="146" r="10" fill="#2f3a3a"/>' +
        '<circle cx="208" cy="146" r="10" fill="#2f3a3a"/>' +
        '<circle cx="118" cy="88" r="9" fill="#ff9b71" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M118 97 l14 20 M118 104 l-12 14" stroke="#2f3a3a" stroke-width="3" stroke-linecap="round"/>' +
        '<text x="42" y="46" font-size="12" fill="#6f7d7b">公交车</text>' +
        '<path d="M300 96 H258" stroke="#ff9b71" stroke-width="4" marker-end="url(#arrow-inertia-brake)"/>' +
        '<text x="276" y="84" font-size="12" fill="#b45f3a">急刹车</text>' +
        '<text x="30" y="180" font-size="12" fill="#2a6d84">人要保持原来的速度，所以身体往前倾</text>' +
        '</svg>';
    },
    "newton-second": function () {
      return '<svg viewBox="0 0 340 190" role="img" aria-label="同样的力，质量越小加速度越大">' +
        '<defs>' +
        '<marker id="arrow-n2-force" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#ff9b71"/></marker>' +
        '<marker id="arrow-n2-a" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#8ed1e8"/></marker>' +
        '</defs>' +
        '<rect x="24" y="46" width="64" height="42" rx="8" fill="#fff" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="56" y="71" font-size="11" text-anchor="middle" fill="#2f3a3a">m 小</text>' +
        '<path d="M88 60 H138" stroke="#ff9b71" stroke-width="4" marker-end="url(#arrow-n2-force)"/>' +
        '<text x="100" y="50" font-size="11" fill="#b45f3a">F</text>' +
        '<path d="M88 78 H154" stroke="#8ed1e8" stroke-width="4" marker-end="url(#arrow-n2-a)"/>' +
        '<text x="112" y="94" font-size="11" fill="#2a6d84">a 大</text>' +
        '<rect x="184" y="46" width="96" height="42" rx="8" fill="#fff" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="232" y="71" font-size="11" text-anchor="middle" fill="#2f3a3a">m 大</text>' +
        '<path d="M280 60 H330" stroke="#ff9b71" stroke-width="4" marker-end="url(#arrow-n2-force)"/>' +
        '<text x="292" y="50" font-size="11" fill="#b45f3a">F</text>' +
        '<path d="M280 78 H310" stroke="#8ed1e8" stroke-width="4" marker-end="url(#arrow-n2-a)"/>' +
        '<text x="286" y="94" font-size="11" fill="#2a6d84">a 小</text>' +
        '<text x="24" y="150" font-size="12" fill="#2a6d84">同样的力，质量越小，加速度越大</text>' +
        '<text x="24" y="174" font-size="12" fill="#6f7d7b">a 和 F 同方向</text>' +
        '</svg>';
    },
    elevator: function () {
      return '<svg viewBox="0 0 340 190" role="img" aria-label="电梯加速上升超重，加速下降失重">' +
        '<defs>' +
        '<marker id="arrow-elevator-up" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#ff9b71"/></marker>' +
        '<marker id="arrow-elevator-down" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#8ed1e8"/></marker>' +
        '</defs>' +
        '<rect x="30" y="36" width="110" height="104" rx="10" fill="#fff" stroke="#2f3a3a" stroke-width="3"/>' +
        '<rect x="46" y="52" width="78" height="72" rx="6" fill="#e3f5fb" stroke="#2f3a3a" stroke-width="2"/>' +
        '<circle cx="85" cy="76" r="8" fill="#ff9b71" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M85 84 v22 M85 92 l-12 10 M85 92 l12 10" stroke="#2f3a3a" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M105 126 V86" stroke="#ff9b71" stroke-width="4" marker-end="url(#arrow-elevator-up)"/>' +
        '<text x="112" y="112" font-size="11" fill="#b45f3a">a 向上</text>' +
        '<text x="42" y="160" font-size="13" fill="#2f3a3a">超重：N &gt; mg</text>' +
        '<rect x="200" y="36" width="110" height="104" rx="10" fill="#fff" stroke="#2f3a3a" stroke-width="3"/>' +
        '<rect x="216" y="52" width="78" height="72" rx="6" fill="#fff1c9" stroke="#2f3a3a" stroke-width="2"/>' +
        '<circle cx="255" cy="76" r="8" fill="#ff9b71" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M255 84 v22 M255 92 l-12 10 M255 92 l12 10" stroke="#2f3a3a" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M275 86 V126" stroke="#8ed1e8" stroke-width="4" marker-end="url(#arrow-elevator-down)"/>' +
        '<text x="282" y="112" font-size="11" fill="#2a6d84">a 向下</text>' +
        '<text x="212" y="160" font-size="13" fill="#2f3a3a">失重：N &lt; mg</text>' +
        '<text x="30" y="184" font-size="12" fill="#2a6d84">看加速度方向，不看速度方向</text>' +
        '</svg>';
    },
    units: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="基本单位米、千克、秒推出力的单位牛顿">' +
        '<defs><marker id="arrow-units" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#2f3a3a"/></marker></defs>' +
        '<rect x="20" y="50" width="62" height="48" rx="10" fill="#e2f6ea" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="51" y="80" font-size="18" text-anchor="middle" fill="#2f3a3a">m</text>' +
        '<text x="51" y="116" font-size="11" text-anchor="middle" fill="#6f7d7b">长度</text>' +
        '<rect x="94" y="50" width="62" height="48" rx="10" fill="#fff1c9" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="125" y="80" font-size="18" text-anchor="middle" fill="#2f3a3a">kg</text>' +
        '<text x="125" y="116" font-size="11" text-anchor="middle" fill="#6f7d7b">质量</text>' +
        '<rect x="168" y="50" width="62" height="48" rx="10" fill="#e3f5fb" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="199" y="80" font-size="18" text-anchor="middle" fill="#2f3a3a">s</text>' +
        '<text x="199" y="116" font-size="11" text-anchor="middle" fill="#6f7d7b">时间</text>' +
        '<path d="M238 74 H268" stroke="#2f3a3a" stroke-width="4" marker-end="url(#arrow-units)"/>' +
        '<rect x="276" y="44" width="50" height="60" rx="12" fill="#ffe8de" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="301" y="72" font-size="18" text-anchor="middle" fill="#2f3a3a">N</text>' +
        '<text x="301" y="94" font-size="10" text-anchor="middle" fill="#6f7d7b">导出</text>' +
        '<text x="20" y="152" font-size="12" fill="#2a6d84">基本单位：m、kg、s</text>' +
        '<text x="20" y="172" font-size="12" fill="#2a6d84">导出单位：1 N = 1 kg·m/s²</text>' +
        '</svg>';
    },
    "force-motion": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="受力情况通过加速度这座桥决定运动情况">' +
        '<defs><marker id="arrow-fm" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#2f3a3a"/></marker></defs>' +
        '<rect x="18" y="56" width="92" height="56" rx="12" fill="#e2f6ea" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="64" y="80" font-size="13" text-anchor="middle" fill="#2f3a3a">受力情况</text>' +
        '<text x="64" y="98" font-size="11" text-anchor="middle" fill="#6f7d7b">F合</text>' +
        '<rect x="230" y="56" width="92" height="56" rx="12" fill="#e3f5fb" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="276" y="80" font-size="13" text-anchor="middle" fill="#2f3a3a">运动情况</text>' +
        '<text x="276" y="98" font-size="11" text-anchor="middle" fill="#6f7d7b">v、x、t</text>' +
        '<path d="M110 84 H222" stroke="#2f3a3a" stroke-width="4" marker-end="url(#arrow-fm)"/>' +
        '<rect x="140" y="62" width="60" height="44" rx="10" fill="#fff1c9" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="170" y="79" font-size="11" text-anchor="middle" fill="#2f3a3a">a =</text>' +
        '<text x="170" y="96" font-size="11" text-anchor="middle" fill="#2f3a3a">F合 / m</text>' +
        '<text x="170" y="52" font-size="11" text-anchor="middle" fill="#b45f3a">桥梁</text>' +
        '<text x="20" y="170" font-size="12" fill="#2a6d84">加速度是受力与运动之间的桥梁</text>' +
        '</svg>';
    },
    "multi-process": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="多过程问题按阶段分段，每段加速度不同">' +
        '<path d="M50 20 V150 H310" fill="none" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M60 140 L140 60 L220 60 L300 140" fill="none" stroke="#ff9b71" stroke-width="4" stroke-linejoin="round"/>' +
        '<path d="M140 60 V150 M220 60 V150" stroke="#8ed1e8" stroke-width="2" stroke-dasharray="5 4"/>' +
        '<text x="38" y="30" font-size="12" fill="#6f7d7b">v</text>' +
        '<text x="300" y="168" font-size="12" fill="#6f7d7b">t</text>' +
        '<text x="74" y="102" font-size="11" fill="#b45f3a">加速 a₁</text>' +
        '<text x="154" y="46" font-size="11" fill="#2a6d84">匀速 a=0</text>' +
        '<text x="238" y="102" font-size="11" fill="#b45f3a">减速 a₂</text>' +
        '<text x="50" y="174" font-size="12" fill="#2a6d84">上一段末速度 = 下一段初速度，分段列式</text>' +
        '</svg>';
    },
    "curve-motion": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="曲线运动某点的速度沿切线方向">' +
        '<defs><marker id="arrow-curve-v" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#ff9b71"/></marker></defs>' +
        '<path d="M24 142 Q150 32 316 92" fill="none" stroke="#2f3a3a" stroke-width="4"/>' +
        '<circle cx="170" cy="68" r="7" fill="#8fd3b0" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M170 68 L256 50" stroke="#ff9b71" stroke-width="4" marker-end="url(#arrow-curve-v)"/>' +
        '<text x="232" y="38" font-size="12" fill="#b45f3a">速度沿切线</text>' +
        '<text x="24" y="168" font-size="12" fill="#2a6d84">曲线运动的速度方向一直在变</text>' +
        '</svg>';
    },
    "curve-force": function () {
      return '<svg viewBox="0 0 340 190" role="img" aria-label="曲线运动中合力指向轨迹内侧，速度沿切线">' +
        '<defs>' +
        '<marker id="arrow-cf-v" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#ff9b71"/></marker>' +
        '<marker id="arrow-cf-f" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#8ed1e8"/></marker>' +
        '</defs>' +
        '<path d="M24 150 Q150 34 316 100" fill="none" stroke="#2f3a3a" stroke-width="4"/>' +
        '<circle cx="176" cy="68" r="7" fill="#8fd3b0" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M176 68 L258 50" stroke="#ff9b71" stroke-width="4" marker-end="url(#arrow-cf-v)"/>' +
        '<text x="232" y="38" font-size="12" fill="#b45f3a">v 切线</text>' +
        '<path d="M176 68 L220 118" stroke="#8ed1e8" stroke-width="4" marker-end="url(#arrow-cf-f)"/>' +
        '<text x="212" y="136" font-size="12" fill="#2a6d84">F 指向内侧</text>' +
        '<text x="24" y="178" font-size="12" fill="#2a6d84">力与速度不共线，轨迹才弯</text>' +
        '</svg>';
    },
    boat: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="小船渡河，船速、水速与合速度">' +
        '<defs>' +
        '<marker id="arrow-boat-up" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#ff9b71"/></marker>' +
        '<marker id="arrow-boat-right" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#8ed1e8"/></marker>' +
        '</defs>' +
        '<path d="M20 28 H320" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M20 152 H320" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="24" y="24" font-size="11" fill="#6f7d7b">对岸</text>' +
        '<rect x="120" y="96" width="64" height="28" rx="8" fill="#fff" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="152" y="115" font-size="11" text-anchor="middle" fill="#2f3a3a">船</text>' +
        '<path d="M152 96 V44" stroke="#ff9b71" stroke-width="4" marker-end="url(#arrow-boat-up)"/>' +
        '<text x="160" y="60" font-size="12" fill="#b45f3a">v船</text>' +
        '<path d="M184 110 H286" stroke="#8ed1e8" stroke-width="4" marker-end="url(#arrow-boat-right)"/>' +
        '<text x="232" y="102" font-size="12" fill="#2a6d84">v水</text>' +
        '<path d="M152 110 L260 58" stroke="#6f7d7b" stroke-width="2" stroke-dasharray="5 5"/>' +
        '<text x="222" y="58" font-size="12" fill="#6f7d7b">v合</text>' +
        '</svg>';
    },
    projectile: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="平抛运动轨迹和水平、竖直分运动">' +
        '<defs><marker id="arrow-proj-v" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#ff9b71"/></marker></defs>' +
        '<path d="M40 24 V150 H318" fill="none" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M40 42 Q180 42 300 142" fill="none" stroke="#2f3a3a" stroke-width="4"/>' +
        '<path d="M40 42 H120" stroke="#ff9b71" stroke-width="4" marker-end="url(#arrow-proj-v)"/>' +
        '<text x="76" y="32" font-size="12" fill="#b45f3a">v₀ 水平</text>' +
        '<text x="300" y="166" font-size="12" fill="#6f7d7b">x</text>' +
        '<text x="26" y="70" font-size="12" fill="#6f7d7b">y</text>' +
        '<text x="170" y="170" font-size="12" fill="#2a6d84">水平匀速，竖直自由落体</text>' +
        '</svg>';
    },
    "projectile-time": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="同一高度平抛球和自由落体球同时落地">' +
        '<path d="M20 34 H320" stroke="#6f7d7b" stroke-width="2" stroke-dasharray="5 5"/>' +
        '<circle cx="110" cy="46" r="10" fill="#ff9b71" stroke="#2f3a3a" stroke-width="2"/>' +
        '<circle cx="240" cy="46" r="10" fill="#8ed1e8" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M110 58 V142" stroke="#ff9b71" stroke-width="2" stroke-dasharray="5 5"/>' +
        '<path d="M240 46 Q292 78 306 142" stroke="#8ed1e8" stroke-width="2" stroke-dasharray="5 5"/>' +
        '<path d="M20 142 H320" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="62" y="26" font-size="12" fill="#b45f3a">自由落体</text>' +
        '<text x="248" y="26" font-size="12" fill="#2a6d84">平抛</text>' +
        '<text x="128" y="166" font-size="12" fill="#2a6d84">同一高度，同时落地</text>' +
        '</svg>';
    },
    "projectile-velocity": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="平抛运动某点的速度分解为水平分速度和竖直分速度">' +
        '<defs>' +
        '<marker id="arrow-pv-x" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#8ed1e8"/></marker>' +
        '<marker id="arrow-pv-y" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#2f3a3a"/></marker>' +
        '<marker id="arrow-pv-v" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#ff9b71"/></marker>' +
        '</defs>' +
        '<path d="M24 34 Q170 34 306 142" fill="none" stroke="#2f3a3a" stroke-width="4"/>' +
        '<circle cx="220" cy="84" r="7" fill="#8fd3b0" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M220 84 H300" stroke="#8ed1e8" stroke-width="4" marker-end="url(#arrow-pv-x)"/>' +
        '<path d="M220 84 V144" stroke="#2f3a3a" stroke-width="4" marker-end="url(#arrow-pv-y)"/>' +
        '<path d="M220 84 L288 132" stroke="#ff9b71" stroke-width="4" marker-end="url(#arrow-pv-v)"/>' +
        '<text x="252" y="74" font-size="12" fill="#2a6d84">vx = v₀</text>' +
        '<text x="228" y="132" font-size="12" fill="#2f3a3a">vy = gt</text>' +
        '<text x="288" y="132" font-size="12" fill="#b45f3a">v</text>' +
        '</svg>';
    },
    "projectile-displacement": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="平抛运动的位移偏角和速度偏角不同">' +
        '<path d="M30 34 Q180 34 306 142" fill="none" stroke="#2f3a3a" stroke-width="4"/>' +
        '<path d="M30 34 L306 142" stroke="#6f7d7b" stroke-width="2" stroke-dasharray="5 5"/>' +
        '<circle cx="30" cy="34" r="5" fill="#2f3a3a"/>' +
        '<circle cx="306" cy="142" r="6" fill="#ff9b71" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="42" y="26" font-size="12" fill="#6f7d7b">O</text>' +
        '<text x="282" y="164" font-size="12" fill="#b45f3a">P</text>' +
        '<text x="118" y="106" font-size="12" fill="#6f7d7b">位移 α</text>' +
        '<text x="226" y="70" font-size="12" fill="#2a6d84">速度 θ</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">tanθ = 2tanα</text>' +
        '</svg>';
    },
    oblique: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="斜抛运动轨迹，水平分速度不变，竖直分速度先减小后增大">' +
        '<defs><marker id="arrow-oblique-v" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#ff9b71"/></marker></defs>' +
        '<path d="M20 150 H320" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M40 150 Q170 18 300 150" fill="none" stroke="#2f3a3a" stroke-width="4"/>' +
        '<path d="M40 150 L104 106" stroke="#ff9b71" stroke-width="4" marker-end="url(#arrow-oblique-v)"/>' +
        '<text x="56" y="132" font-size="12" fill="#b45f3a">v₀</text>' +
        '<text x="112" y="148" font-size="12" fill="#2a6d84">θ</text>' +
        '<text x="150" y="40" font-size="12" fill="#6f7d7b">最高点 vy = 0</text>' +
        '</svg>';
    },
    experiment: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="斜槽末端水平，小球做平抛运动">' +
        '<path d="M30 36 L140 112" stroke="#2f3a3a" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M140 112 H200" stroke="#2f3a3a" stroke-width="4" stroke-linecap="round"/>' +
        '<circle cx="150" cy="106" r="8" fill="#ff9b71" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M158 106 Q240 106 300 150" fill="none" stroke="#8ed1e8" stroke-width="3" stroke-dasharray="5 5"/>' +
        '<path d="M20 158 H320" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="30" y="26" font-size="12" fill="#6f7d7b">斜槽</text>' +
        '<text x="150" y="134" font-size="12" fill="#2a6d84">末端水平</text>' +
        '<text x="220" y="170" font-size="12" fill="#2a6d84">轨迹是抛物线</text>' +
        '</svg>';
    },
    "circle-motion": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="圆周运动的线速度沿切线，半径指向圆心">' +
        '<defs><marker id="arrow-cm-v" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#ff9b71"/></marker></defs>' +
        '<circle cx="160" cy="92" r="58" fill="none" stroke="#2f3a3a" stroke-width="4"/>' +
        '<circle cx="218" cy="92" r="7" fill="#8fd3b0" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M160 92 H218" stroke="#6f7d7b" stroke-width="2" stroke-dasharray="5 5"/>' +
        '<path d="M218 92 L282 56" stroke="#ff9b71" stroke-width="4" marker-end="url(#arrow-cm-v)"/>' +
        '<text x="166" y="84" font-size="12" fill="#6f7d7b">r</text>' +
        '<text x="252" y="44" font-size="12" fill="#b45f3a">v 切线</text>' +
        '<text x="24" y="170" font-size="12" fill="#2a6d84">线速度沿切线，角速度看转过的角度</text>' +
        '</svg>';
    },
    gear: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="皮带传动边缘线速度相同，同轴转动角速度相同">' +
        '<circle cx="108" cy="92" r="44" fill="none" stroke="#2f3a3a" stroke-width="4"/>' +
        '<circle cx="242" cy="92" r="28" fill="none" stroke="#2f3a3a" stroke-width="4"/>' +
        '<path d="M108 48 L242 64" stroke="#8ed1e8" stroke-width="3" stroke-dasharray="6 5"/>' +
        '<path d="M108 136 L242 120" stroke="#8ed1e8" stroke-width="3" stroke-dasharray="6 5"/>' +
        '<text x="78" y="96" font-size="12" fill="#2f3a3a">ω₁</text>' +
        '<text x="230" y="96" font-size="12" fill="#2f3a3a">ω₂</text>' +
        '<text x="132" y="34" font-size="12" fill="#2a6d84">边缘 v 相同</text>' +
        '<text x="24" y="170" font-size="12" fill="#2a6d84">同轴 ω 相同；皮带传动边缘 v 相同</text>' +
        '</svg>';
    },
    centripetal: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="向心力和向心加速度指向圆心">' +
        '<defs>' +
        '<marker id="arrow-cp-f" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#ff9b71"/></marker>' +
        '<marker id="arrow-cp-v" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#8ed1e8"/></marker>' +
        '</defs>' +
        '<circle cx="170" cy="92" r="58" fill="none" stroke="#2f3a3a" stroke-width="4"/>' +
        '<circle cx="228" cy="92" r="7" fill="#8fd3b0" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M228 92 L178 92" stroke="#ff9b71" stroke-width="4" marker-end="url(#arrow-cp-f)"/>' +
        '<path d="M228 92 L292 56" stroke="#8ed1e8" stroke-width="4" marker-end="url(#arrow-cp-v)"/>' +
        '<text x="182" y="84" font-size="12" fill="#b45f3a">F 向心</text>' +
        '<text x="258" y="44" font-size="12" fill="#2a6d84">v</text>' +
        '<text x="24" y="170" font-size="12" fill="#2a6d84">向心力、向心加速度都指向圆心</text>' +
        '</svg>';
    },
    "centripetal-source": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="绳的拉力提供向心力">' +
        '<defs><marker id="arrow-cs-f" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#ff9b71"/></marker></defs>' +
        '<circle cx="150" cy="92" r="6" fill="#2f3a3a"/>' +
        '<circle cx="260" cy="92" r="14" fill="#8fd3b0" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M236 92 H160" stroke="#ff9b71" stroke-width="4" marker-end="url(#arrow-cs-f)"/>' +
        '<text x="180" y="82" font-size="12" fill="#b45f3a">绳的拉力</text>' +
        '<text x="138" y="116" font-size="12" fill="#6f7d7b">圆心</text>' +
        '<path d="M260 78 V46" stroke="#8ed1e8" stroke-width="3" stroke-dasharray="5 5"/>' +
        '<text x="270" y="52" font-size="12" fill="#2a6d84">v</text>' +
        '<text x="24" y="170" font-size="12" fill="#2a6d84">向心力由实际存在的力提供，不是额外画的力</text>' +
        '</svg>';
    },
    turn: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="汽车水平转弯，静摩擦力提供向心力">' +
        '<defs><marker id="arrow-turn-f" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#ff9b71"/></marker></defs>' +
        '<path d="M40 140 Q170 40 300 140" fill="none" stroke="#2f3a3a" stroke-width="4" stroke-dasharray="6 5"/>' +
        '<rect x="190" y="54" width="52" height="28" rx="7" fill="#fff" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="216" y="73" font-size="11" text-anchor="middle" fill="#2f3a3a">汽车</text>' +
        '<path d="M204 82 L160 112" stroke="#ff9b71" stroke-width="4" marker-end="url(#arrow-turn-f)"/>' +
        '<text x="120" y="126" font-size="12" fill="#b45f3a">静摩擦</text>' +
        '<text x="40" y="166" font-size="12" fill="#2a6d84">转弯半径越小，需要的向心力越大</text>' +
        '</svg>';
    },
    conical: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="圆锥摆，绳拉力与重力的合力提供向心力">' +
        '<path d="M170 20 V44" stroke="#2f3a3a" stroke-width="4"/>' +
        '<path d="M170 44 L236 124" stroke="#2f3a3a" stroke-width="3"/>' +
        '<ellipse cx="206" cy="124" rx="52" ry="14" fill="none" stroke="#8ed1e8" stroke-width="2" stroke-dasharray="5 5"/>' +
        '<circle cx="236" cy="124" r="10" fill="#ff9b71" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M170 44 V150" stroke="#6f7d7b" stroke-width="2" stroke-dasharray="5 5"/>' +
        '<path d="M236 136 V166" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="178" y="152" font-size="12" fill="#2f3a3a">mg</text>' +
        '<text x="184" y="86" font-size="12" fill="#b45f3a">T</text>' +
        '<text x="180" y="60" font-size="12" fill="#6f7d7b">θ</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">竖直平衡，水平分量提供向心力</text>' +
        '</svg>';
    },
    "vertical-circle": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="竖直面圆周运动最高点和最低点的受力">' +
        '<circle cx="170" cy="90" r="58" fill="none" stroke="#2f3a3a" stroke-width="4"/>' +
        '<circle cx="170" cy="32" r="8" fill="#ff9b71" stroke="#2f3a3a" stroke-width="2"/>' +
        '<circle cx="170" cy="148" r="8" fill="#8fd3b0" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M170 40 V68" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M170 140 V112" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="184" y="52" font-size="11" fill="#2f3a3a">mg</text>' +
        '<text x="184" y="132" font-size="11" fill="#2f3a3a">N</text>' +
        '<text x="50" y="36" font-size="12" fill="#b45f3a">最高点</text>' +
        '<text x="50" y="160" font-size="12" fill="#2a6d84">最低点</text>' +
        '<text x="24" y="176" font-size="12" fill="#2a6d84">最高点重力也向下，最低点支持力向上</text>' +
        '</svg>';
    },
    centrifugal: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="向心力不足时物体做离心运动">' +
        '<defs><marker id="arrow-cf-out" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#ff9b71"/></marker></defs>' +
        '<circle cx="160" cy="92" r="58" fill="none" stroke="#2f3a3a" stroke-width="4" stroke-dasharray="5 5"/>' +
        '<circle cx="218" cy="92" r="8" fill="#8fd3b0" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M218 92 L298 48" stroke="#ff9b71" stroke-width="4" marker-end="url(#arrow-cf-out)"/>' +
        '<text x="246" y="38" font-size="12" fill="#b45f3a">沿切线飞出</text>' +
        '<text x="24" y="170" font-size="12" fill="#2a6d84">向心力不足，物体向外跑</text>' +
        '</svg>';
    },
    "circular-life": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="汽车过拱桥最高点，支持力小于重力">' +
        '<path d="M30 140 Q170 30 310 140" fill="none" stroke="#2f3a3a" stroke-width="4"/>' +
        '<rect x="144" y="64" width="52" height="26" rx="7" fill="#fff" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M170 90 V130" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M170 64 V42" stroke="#ff9b71" stroke-width="3"/>' +
        '<text x="184" y="120" font-size="11" fill="#2f3a3a">mg</text>' +
        '<text x="184" y="54" font-size="11" fill="#b45f3a">N</text>' +
        '<text x="30" y="166" font-size="12" fill="#2a6d84">拱桥最高点 N &lt; mg，失重</text>' +
        '</svg>';
    },
    orbit: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="行星绕太阳的椭圆轨道，太阳在焦点上">' +
        '<ellipse cx="170" cy="92" rx="112" ry="56" fill="none" stroke="#2f3a3a" stroke-width="4"/>' +
        '<circle cx="132" cy="92" r="18" fill="#ffd166" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="132" y="97" font-size="11" text-anchor="middle" fill="#2f3a3a">太阳</text>' +
        '<circle cx="274" cy="63" r="8" fill="#8ed1e8" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="286" y="58" font-size="11" fill="#2a6d84">行星</text>' +
        '<text x="24" y="170" font-size="12" fill="#2a6d84">轨道是椭圆，太阳在焦点上</text>' +
        '</svg>';
    },
    gravity: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="两个物体之间的万有引力大小相等方向相反">' +
        '<defs>' +
        '<marker id="arrow-g-left" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#ff9b71"/></marker>' +
        '<marker id="arrow-g-right" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#8ed1e8"/></marker>' +
        '</defs>' +
        '<circle cx="74" cy="90" r="26" fill="#ffd166" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="74" y="96" font-size="13" text-anchor="middle" fill="#2f3a3a">m₁</text>' +
        '<circle cx="266" cy="90" r="34" fill="#8ed1e8" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="266" y="96" font-size="13" text-anchor="middle" fill="#2f3a3a">m₂</text>' +
        '<path d="M100 82 H178" stroke="#ff9b71" stroke-width="4" marker-end="url(#arrow-g-left)"/>' +
        '<path d="M240 100 H162" stroke="#8ed1e8" stroke-width="4" marker-end="url(#arrow-g-right)"/>' +
        '<text x="136" y="66" font-size="12" fill="#b45f3a">F</text>' +
        '<text x="166" y="120" font-size="12" fill="#2a6d84">F</text>' +
        '<text x="24" y="170" font-size="12" fill="#2a6d84">万有引力大小相等、方向相反</text>' +
        '</svg>';
    },
    earth: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="地球质量与半径，地面物体重力近似等于万有引力">' +
        '<defs><marker id="arrow-earth-g" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#2f3a3a"/></marker></defs>' +
        '<circle cx="170" cy="110" r="54" fill="#8ed1e8" stroke="#2f3a3a" stroke-width="4"/>' +
        '<text x="170" y="116" font-size="15" text-anchor="middle" fill="#2f3a3a">地球 M</text>' +
        '<circle cx="170" cy="30" r="7" fill="#ff9b71" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M170 42 V78" stroke="#2f3a3a" stroke-width="3" marker-end="url(#arrow-earth-g)"/>' +
        '<text x="180" y="66" font-size="12" fill="#2f3a3a">mg</text>' +
        '<text x="226" y="92" font-size="12" fill="#6f7d7b">R</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">mg ≈ GMm/R²，可求地球质量</text>' +
        '</svg>';
    },
    rocket: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="火箭发射与三个宇宙速度">' +
        '<path d="M170 24 Q190 60 190 100 H150 Q150 60 170 24Z" fill="#fff" stroke="#2f3a3a" stroke-width="3"/>' +
        '<circle cx="170" cy="62" r="8" fill="#8ed1e8" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M150 100 L136 124 H164 Z" fill="#ff9b71" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M190 100 L204 124 H176 Z" fill="#ff9b71" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M170 124 V154" stroke="#ff9b71" stroke-width="4"/>' +
        '<text x="24" y="40" font-size="12" fill="#b45f3a">7.9 km/s 绕地</text>' +
        '<text x="24" y="62" font-size="12" fill="#2a6d84">11.2 km/s 离地</text>' +
        '<text x="24" y="84" font-size="12" fill="#6f7d7b">16.7 km/s 出太阳系</text>' +
        '<text x="224" y="166" font-size="12" fill="#2a6d84">速度越大，飞得越远</text>' +
        '</svg>';
    },
    "transfer-orbit": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="卫星从低轨道加速进入高轨道">' +
        '<circle cx="170" cy="92" r="30" fill="none" stroke="#2f3a3a" stroke-width="3"/>' +
        '<circle cx="170" cy="92" r="64" fill="none" stroke="#8ed1e8" stroke-width="3" stroke-dasharray="6 5"/>' +
        '<circle cx="170" cy="92" r="9" fill="#ffd166" stroke="#2f3a3a" stroke-width="2"/>' +
        '<circle cx="234" cy="92" r="7" fill="#ff9b71" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M218 76 L244 56" stroke="#ff9b71" stroke-width="3"/>' +
        '<text x="250" y="54" font-size="12" fill="#b45f3a">加速</text>' +
        '<text x="24" y="170" font-size="12" fill="#2a6d84">低轨道加速，进入高轨道</text>' +
        '</svg>';
    },
    relativity: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="高速运动时时间变慢、长度缩短">' +
        '<circle cx="110" cy="92" r="46" fill="#fff" stroke="#2f3a3a" stroke-width="4"/>' +
        '<path d="M110 92 V62 M110 92 H134" stroke="#2f3a3a" stroke-width="3" stroke-linecap="round"/>' +
        '<text x="84" y="156" font-size="12" fill="#2f3a3a">钟慢</text>' +
        '<path d="M210 62 H300 M210 92 H270" stroke="#8ed1e8" stroke-width="4" stroke-linecap="round"/>' +
        '<text x="220" y="126" font-size="12" fill="#2a6d84">尺缩</text>' +
        '<text x="24" y="176" font-size="12" fill="#2a6d84">接近光速时，时间和空间都会变</text>' +
        '</svg>';
    },
    work: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="力与位移成夹角时做功">' +
        '<defs>' +
        '<marker id="arrow-work-f" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#ff9b71"/></marker>' +
        '<marker id="arrow-work-l" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#2f3a3a"/></marker>' +
        '</defs>' +
        '<path d="M20 142 H320" stroke="#2f3a3a" stroke-width="3"/>' +
        '<rect x="76" y="96" width="100" height="46" rx="8" fill="#fff" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="126" y="124" font-size="12" text-anchor="middle" fill="#2f3a3a">箱子</text>' +
        '<path d="M176 110 L260 66" stroke="#ff9b71" stroke-width="4" marker-end="url(#arrow-work-f)"/>' +
        '<text x="232" y="58" font-size="12" fill="#b45f3a">F</text>' +
        '<path d="M176 124 H286" stroke="#2f3a3a" stroke-width="3" marker-end="url(#arrow-work-l)"/>' +
        '<text x="226" y="140" font-size="12" fill="#2f3a3a">l</text>' +
        '<text x="184" y="104" font-size="12" fill="#6f7d7b">α</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">W = Flcosα，力和位移夹角很关键</text>' +
        '</svg>';
    },
    power: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="起重机做功，功率等于功除以时间">' +
        '<path d="M70 24 V130" stroke="#2f3a3a" stroke-width="5"/>' +
        '<path d="M70 30 H240" stroke="#2f3a3a" stroke-width="4"/>' +
        '<path d="M220 30 V84" stroke="#8ed1e8" stroke-width="3"/>' +
        '<rect x="196" y="84" width="48" height="34" rx="6" fill="#ff9b71" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="220" y="106" font-size="12" text-anchor="middle" fill="#2f3a3a">货物</text>' +
        '<text x="80" y="54" font-size="12" fill="#6f7d7b">起重机</text>' +
        '<text x="24" y="168" font-size="12" fill="#2a6d84">P = W/t，做功越快功率越大</text>' +
        '</svg>';
    },
    potential: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="物体在高度 h 处具有重力势能">' +
        '<path d="M30 146 H310" stroke="#2f3a3a" stroke-width="3"/>' +
        '<rect x="150" y="58" width="56" height="40" rx="7" fill="#ffd166" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M226 58 V146" stroke="#6f7d7b" stroke-width="2" stroke-dasharray="5 5"/>' +
        '<path d="M220 58 H232 M220 146 H232" stroke="#6f7d7b" stroke-width="2"/>' +
        '<text x="238" y="106" font-size="12" fill="#6f7d7b">h</text>' +
        '<text x="170" y="82" font-size="12" text-anchor="middle" fill="#2f3a3a">m</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">Ep = mgh，h 相对零势能面</text>' +
        '</svg>';
    },
    "spring-energy": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="弹簧形变具有弹性势能">' +
        '<path d="M30 96 H80" stroke="#2f3a3a" stroke-width="4"/>' +
        '<path d="M80 96 l14 -14 l14 28 l14 -28 l14 28 l14 -28 l14 28 l14 -28 l14 28" fill="none" stroke="#8ed1e8" stroke-width="4" stroke-linejoin="round"/>' +
        '<rect x="210" y="78" width="70" height="36" rx="7" fill="#ff9b71" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="245" y="101" font-size="12" text-anchor="middle" fill="#2f3a3a">m</text>' +
        '<path d="M280 114 H316" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="24" y="158" font-size="12" fill="#2a6d84">形变量越大，弹性势能越大</text>' +
        '</svg>';
    },
    kinetic: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="运动的汽车具有动能">' +
        '<defs><marker id="arrow-kinetic-v" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#ff9b71"/></marker></defs>' +
        '<path d="M20 140 H320" stroke="#2f3a3a" stroke-width="3"/>' +
        '<rect x="80" y="78" width="130" height="44" rx="12" fill="#fff" stroke="#2f3a3a" stroke-width="3"/>' +
        '<circle cx="112" cy="126" r="10" fill="#2f3a3a"/>' +
        '<circle cx="180" cy="126" r="10" fill="#2f3a3a"/>' +
        '<path d="M210 100 H300" stroke="#ff9b71" stroke-width="4" marker-end="url(#arrow-kinetic-v)"/>' +
        '<text x="146" y="104" font-size="12" text-anchor="middle" fill="#2f3a3a">m</text>' +
        '<text x="244" y="90" font-size="12" fill="#b45f3a">v</text>' +
        '<text x="24" y="170" font-size="12" fill="#2a6d84">Ek = ½mv²，速度平方</text>' +
        '</svg>';
    },
    conservation: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="过山车下滑时重力势能转化为动能">' +
        '<path d="M24 140 Q100 30 180 84 Q250 132 316 72" fill="none" stroke="#2f3a3a" stroke-width="4"/>' +
        '<circle cx="96" cy="58" r="9" fill="#ff9b71" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="72" y="42" font-size="12" fill="#b45f3a">重力势能大</text>' +
        '<circle cx="254" cy="112" r="9" fill="#8ed1e8" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="232" y="140" font-size="12" fill="#2a6d84">动能大</text>' +
        '<text x="24" y="172" font-size="12" fill="#2a6d84">只有重力做功，机械能守恒</text>' +
        '</svg>';
    },
    "experiment-energy": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="重物自由下落，验证机械能守恒">' +
        '<path d="M70 24 V150" stroke="#2f3a3a" stroke-width="5"/>' +
        '<path d="M70 40 H160" stroke="#2f3a3a" stroke-width="4"/>' +
        '<rect x="142" y="56" width="36" height="28" rx="5" fill="#ff9b71" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M160 84 V140" stroke="#8ed1e8" stroke-width="2" stroke-dasharray="5 5"/>' +
        '<path d="M196 40 V150" stroke="#6f7d7b" stroke-width="2"/>' +
        '<path d="M190 60 H202 M190 100 H202 M190 140 H202" stroke="#6f7d7b" stroke-width="2"/>' +
        '<text x="208" y="98" font-size="12" fill="#6f7d7b">h</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">验证 gh = ½v²，质量可以约掉</text>' +
        '</svg>';
    },
    energy: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="能量在不同形式之间转化，总量不变">' +
        '<circle cx="76" cy="86" r="26" fill="#ffd166" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="76" y="92" font-size="12" text-anchor="middle" fill="#2f3a3a">光</text>' +
        '<circle cx="170" cy="86" r="26" fill="#ff9b71" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="170" y="92" font-size="12" text-anchor="middle" fill="#2f3a3a">热</text>' +
        '<circle cx="264" cy="86" r="26" fill="#8ed1e8" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="264" y="92" font-size="12" text-anchor="middle" fill="#2f3a3a">动</text>' +
        '<path d="M104 86 H142 M198 86 H236" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="24" y="156" font-size="12" fill="#2a6d84">能量会转化或转移，总量不变</text>' +
        '</svg>';
    },
    "xt-graph": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="位移时间图像，斜率表示速度">' +
        '<path d="M40 24 V146 H318" fill="none" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M52 138 L286 50" stroke="#ff9b71" stroke-width="4" stroke-linecap="round"/>' +
        '<text x="26" y="34" font-size="12" fill="#6f7d7b">x</text>' +
        '<text x="306" y="164" font-size="12" fill="#6f7d7b">t</text>' +
        '<text x="170" y="82" font-size="12" fill="#b45f3a">斜率 = 速度</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">水平线表示静止，图线不是轨迹</text>' +
        '</svg>';
    },
    ticker: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="打点计时器纸带，点距越来越大">' +
        '<rect x="20" y="74" width="300" height="34" rx="6" fill="#fff" stroke="#2f3a3a" stroke-width="3"/>' +
        '<circle cx="48" cy="91" r="4" fill="#2f3a3a"/>' +
        '<circle cx="88" cy="91" r="4" fill="#2f3a3a"/>' +
        '<circle cx="140" cy="91" r="4" fill="#2f3a3a"/>' +
        '<circle cx="204" cy="91" r="4" fill="#2f3a3a"/>' +
        '<circle cx="280" cy="91" r="4" fill="#2f3a3a"/>' +
        '<path d="M48 116 V140 M88 116 V140 M140 116 V140 M204 116 V140 M280 116 V140" stroke="#8ed1e8" stroke-width="2"/>' +
        '<text x="24" y="58" font-size="12" fill="#6f7d7b">纸带</text>' +
        '<text x="24" y="166" font-size="12" fill="#2a6d84">点距越大，速度越大；T=0.02 s</text>' +
        '</svg>';
    },
    "vt-mid": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="匀变速直线运动中间时刻速度等于平均速度">' +
        '<path d="M40 24 V146 H318" fill="none" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M52 132 L286 54" stroke="#ff9b71" stroke-width="4"/>' +
        '<path d="M169 132 V94" stroke="#8ed1e8" stroke-width="3" stroke-dasharray="5 5"/>' +
        '<circle cx="169" cy="94" r="6" fill="#8fd3b0" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="34" y="136" font-size="12" fill="#2f3a3a">v₀</text>' +
        '<text x="290" y="58" font-size="12" fill="#2f3a3a">v</text>' +
        '<text x="174" y="86" font-size="11" fill="#2a6d84">v(t/2)</text>' +
        '<text x="220" y="150" font-size="12" fill="#6f7d7b">t/2</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">中间时刻速度 = 平均速度</text>' +
        '</svg>';
    },
    ratio: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="初速度为零的匀加速运动位移比 1 比 3 比 5">' +
        '<path d="M40 146 H310" stroke="#2f3a3a" stroke-width="3"/>' +
        '<rect x="60" y="126" width="48" height="20" fill="#8ed1e8" stroke="#2f3a3a" stroke-width="2"/>' +
        '<rect x="130" y="86" width="48" height="60" fill="#8fd3b0" stroke="#2f3a3a" stroke-width="2"/>' +
        '<rect x="200" y="46" width="48" height="100" fill="#ff9b71" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="74" y="164" font-size="12" fill="#6f7d7b">第1段</text>' +
        '<text x="144" y="164" font-size="12" fill="#6f7d7b">第2段</text>' +
        '<text x="214" y="164" font-size="12" fill="#6f7d7b">第3段</text>' +
        '<text x="286" y="80" font-size="12" fill="#b45f3a">1:3:5</text>' +
        '</svg>';
    },
    brake: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="汽车刹车后停下，先求刹车时间">' +
        '<path d="M20 140 H320" stroke="#2f3a3a" stroke-width="3"/>' +
        '<rect x="50" y="88" width="100" height="36" rx="10" fill="#fff" stroke="#2f3a3a" stroke-width="3"/>' +
        '<circle cx="76" cy="128" r="8" fill="#2f3a3a"/>' +
        '<circle cx="124" cy="128" r="8" fill="#2f3a3a"/>' +
        '<path d="M150 106 H280" stroke="#ff9b71" stroke-width="4" stroke-dasharray="6 5"/>' +
        '<path d="M280 88 V124" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="258" y="82" font-size="12" fill="#2f3a3a">停</text>' +
        '<text x="46" y="80" font-size="12" fill="#6f7d7b">v₀</text>' +
        '<text x="24" y="166" font-size="12" fill="#2a6d84">先算刹车时间 t_s=v₀/|a|</text>' +
        '</svg>';
    },
    chase: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="后车追前车，速度相等时距离取极值">' +
        '<path d="M20 140 H320" stroke="#2f3a3a" stroke-width="3"/>' +
        '<rect x="42" y="92" width="78" height="32" rx="9" fill="#ff9b71" stroke="#2f3a3a" stroke-width="3"/>' +
        '<rect x="210" y="92" width="78" height="32" rx="9" fill="#8ed1e8" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M128 108 H198" stroke="#2f3a3a" stroke-width="2" stroke-dasharray="5 5"/>' +
        '<text x="148" y="98" font-size="12" fill="#6f7d7b">距离</text>' +
        '<text x="48" y="82" font-size="12" fill="#b45f3a">后车</text>' +
        '<text x="220" y="82" font-size="12" fill="#2a6d84">前车</text>' +
        '<text x="24" y="166" font-size="12" fill="#2a6d84">速度相等时，距离最大或最小</text>' +
        '</svg>';
    },
    "force-analysis": function () {
      return '<svg viewBox="0 0 340 190" role="img" aria-label="斜面上物体的受力分析，重力竖直向下，支持力垂直斜面，摩擦力沿斜面">' +
        '<defs>' +
        '<marker id="arrow-fa-g" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#2f3a3a"/></marker>' +
        '<marker id="arrow-fa-n" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#8ed1e8"/></marker>' +
        '<marker id="arrow-fa-f" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#b45f3a"/></marker>' +
        '</defs>' +
        '<path d="M30 150 H310" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M50 150 L300 60 L300 150 Z" fill="#fff8e3" stroke="#2f3a3a" stroke-width="3"/>' +
        '<rect x="132" y="76" width="56" height="32" rx="6" fill="#ff9b71" stroke="#2f3a3a" stroke-width="3" transform="rotate(-20 160 92)"/>' +
        '<path d="M160 92 V148" stroke="#2f3a3a" stroke-width="3" marker-end="url(#arrow-fa-g)"/>' +
        '<path d="M160 92 L140 37" stroke="#8ed1e8" stroke-width="3" marker-end="url(#arrow-fa-n)"/>' +
        '<path d="M160 92 L212 73" stroke="#b45f3a" stroke-width="3" marker-end="url(#arrow-fa-f)"/>' +
        '<text x="166" y="144" font-size="12" fill="#2f3a3a">G</text>' +
        '<text x="118" y="32" font-size="12" fill="#2a6d84">N</text>' +
        '<text x="218" y="70" font-size="12" fill="#b45f3a">f</text>' +
        '<text x="206" y="132" font-size="11" fill="#6f7d7b">斜面</text>' +
        '<text x="24" y="184" font-size="12" fill="#2a6d84">N 垂直斜面，f 沿斜面，G 竖直向下</text>' +
        '</svg>';
    },
    "dynamic-balance": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="三力平衡构成封闭三角形">' +
        '<defs><marker id="arrow-db" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#2f3a3a"/></marker></defs>' +
        '<path d="M70 140 L170 46 L286 120 Z" fill="none" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M70 140 L170 46" stroke="#ff9b71" stroke-width="4" marker-end="url(#arrow-db)"/>' +
        '<path d="M170 46 L286 120" stroke="#8ed1e8" stroke-width="4" marker-end="url(#arrow-db)"/>' +
        '<path d="M286 120 L70 140" stroke="#8fd3b0" stroke-width="4" marker-end="url(#arrow-db)"/>' +
        '<text x="96" y="76" font-size="12" fill="#b45f3a">F₁</text>' +
        '<text x="228" y="70" font-size="12" fill="#2a6d84">F₂</text>' +
        '<text x="166" y="142" font-size="12" fill="#2e7d5b">G</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">三力首尾相接，合力为 0</text>' +
        '</svg>';
    },
    "friction-critical": function () {
      return '<svg viewBox="0 0 340 190" role="img" aria-label="推力指向物块，静摩擦力反向，刚要滑动时达到最大静摩擦力">' +
        '<defs>' +
        '<marker id="arrow-fc-p" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#ff9b71"/></marker>' +
        '<marker id="arrow-fc-f" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#2f3a3a"/></marker>' +
        '</defs>' +
        '<path d="M20 140 H320" stroke="#2f3a3a" stroke-width="3"/>' +
        '<rect x="110" y="80" width="100" height="60" rx="8" fill="#fff" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M300 104 H214" stroke="#ff9b71" stroke-width="4" marker-end="url(#arrow-fc-p)"/>' +
        '<path d="M160 140 H252" stroke="#2f3a3a" stroke-width="4" marker-end="url(#arrow-fc-f)"/>' +
        '<text x="232" y="94" font-size="12" fill="#b45f3a">推力 F</text>' +
        '<text x="170" y="160" font-size="12" fill="#2f3a3a">静摩擦 f</text>' +
        '<text x="136" y="116" font-size="12" fill="#6f7d7b">物块</text>' +
        '<text x="24" y="182" font-size="12" fill="#2a6d84">刚要滑动：f<tspan baseline-shift="sub" font-size="9">max</tspan> = μN</text>' +
        '</svg>';
    },
    "experiment-newton": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="探究加速度与力、质量关系的实验装置">' +
        '<path d="M30 120 H240" stroke="#2f3a3a" stroke-width="4"/>' +
        '<rect x="70" y="92" width="70" height="28" rx="7" fill="#fff" stroke="#2f3a3a" stroke-width="3"/>' +
        '<circle cx="88" cy="122" r="7" fill="#2f3a3a"/>' +
        '<circle cx="124" cy="122" r="7" fill="#2f3a3a"/>' +
        '<path d="M140 106 H210" stroke="#6f7d7b" stroke-width="2"/>' +
        '<circle cx="226" cy="106" r="10" fill="none" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M226 116 V146" stroke="#6f7d7b" stroke-width="2"/>' +
        '<rect x="214" y="146" width="26" height="22" rx="4" fill="#ff9b71" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="60" y="82" font-size="12" fill="#6f7d7b">小车</text>' +
        '<text x="242" y="160" font-size="12" fill="#b45f3a">砝码</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">先平衡摩擦力；砝码质量远小于小车质量</text>' +
        '</svg>';
    },
    connected: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="两个物体用绳连接，一起加速">' +
        '<defs><marker id="arrow-conn-f" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#ff9b71"/></marker></defs>' +
        '<path d="M20 140 H320" stroke="#2f3a3a" stroke-width="3"/>' +
        '<rect x="52" y="92" width="68" height="40" rx="8" fill="#fff" stroke="#2f3a3a" stroke-width="3"/>' +
        '<rect x="176" y="92" width="68" height="40" rx="8" fill="#fff" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M120 112 H176" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M244 112 H308" stroke="#ff9b71" stroke-width="4" marker-end="url(#arrow-conn-f)"/>' +
        '<text x="78" y="118" font-size="12" fill="#2f3a3a">m₁</text>' +
        '<text x="202" y="118" font-size="12" fill="#2f3a3a">m₂</text>' +
        '<text x="252" y="100" font-size="12" fill="#b45f3a">F</text>' +
        '<text x="24" y="170" font-size="12" fill="#2a6d84">整体求加速度，隔离求绳的拉力</text>' +
        '</svg>';
    },
    conveyor: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="物体放在传送带上，先加速后同速">' +
        '<defs><marker id="arrow-conv-v" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#ff9b71"/></marker></defs>' +
        '<rect x="30" y="96" width="280" height="14" rx="7" fill="#8ed1e8" stroke="#2f3a3a" stroke-width="2"/>' +
        '<circle cx="48" cy="118" r="12" fill="#fff" stroke="#2f3a3a" stroke-width="3"/>' +
        '<circle cx="292" cy="118" r="12" fill="#fff" stroke="#2f3a3a" stroke-width="3"/>' +
        '<rect x="140" y="66" width="56" height="30" rx="6" fill="#ff9b71" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M196 80 H276" stroke="#ff9b71" stroke-width="4" marker-end="url(#arrow-conv-v)"/>' +
        '<text x="154" y="58" font-size="12" fill="#2f3a3a">行李</text>' +
        '<text x="220" y="70" font-size="12" fill="#b45f3a">传送带 v</text>' +
        '<text x="24" y="170" font-size="12" fill="#2a6d84">同速前有摩擦，同速后一起匀速</text>' +
        '</svg>';
    },
    orthogonal: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="把斜向上的力分解为水平和竖直两个分力">' +
        '<defs>' +
        '<marker id="arrow-orth-f" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#ff9b71"/></marker>' +
        '<marker id="arrow-orth-c" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#8ed1e8"/></marker>' +
        '</defs>' +
        '<path d="M50 140 H310 M50 140 V34" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M50 140 L220 66" stroke="#ff9b71" stroke-width="4" marker-end="url(#arrow-orth-f)"/>' +
        '<path d="M50 140 H220" stroke="#8ed1e8" stroke-width="3" stroke-dasharray="5 5"/>' +
        '<path d="M220 140 V66" stroke="#8ed1e8" stroke-width="3" stroke-dasharray="5 5"/>' +
        '<text x="228" y="62" font-size="12" fill="#b45f3a">F</text>' +
        '<text x="126" y="132" font-size="12" fill="#2a6d84">Fx = Fcosθ</text>' +
        '<text x="228" y="112" font-size="12" fill="#2a6d84">Fy = Fsinθ</text>' +
        '<path d="M88 140 A38 38 0 0 0 85 125" fill="none" stroke="#6f7d7b" stroke-width="2"/>' +
        '<text x="68" y="130" font-size="12" fill="#6f7d7b">θ</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">平衡时 x、y 两个方向合力都为 0</text>' +
        '</svg>';
    },
    "board-block": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="木板上的滑块，可能相对滑动或一起运动">' +
        '<defs>' +
        '<marker id="arrow-bb-pull" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#ff9b71"/></marker>' +
        '<marker id="arrow-bb-f" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#2f3a3a"/></marker>' +
        '</defs>' +
        '<path d="M20 146 H320" stroke="#2f3a3a" stroke-width="3"/>' +
        '<rect x="50" y="108" width="240" height="26" rx="5" fill="#fff1c9" stroke="#2f3a3a" stroke-width="3"/>' +
        '<rect x="120" y="72" width="70" height="36" rx="6" fill="#ff9b71" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M190 88 H276" stroke="#ff9b71" stroke-width="4" marker-end="url(#arrow-bb-pull)"/>' +
        '<path d="M120 98 H60" stroke="#2f3a3a" stroke-width="3" marker-end="url(#arrow-bb-f)"/>' +
        '<text x="136" y="96" font-size="12" fill="#2f3a3a">滑块</text>' +
        '<text x="90" y="126" font-size="12" fill="#6f7d7b">木板</text>' +
        '<text x="222" y="78" font-size="11" fill="#b45f3a">拉力 F</text>' +
        '<text x="44" y="114" font-size="11" fill="#2f3a3a">摩擦力 f</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">先判断是否相对滑动，再分别列方程</text>' +
        '</svg>';
    },
    charge: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="同种电荷相斥">' +
        '<defs><marker id="arrow-charge" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#ff9b71"/></marker></defs>' +
        '<circle cx="110" cy="90" r="24" fill="#ffd166" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="110" y="98" font-size="20" text-anchor="middle" fill="#2f3a3a">+</text>' +
        '<circle cx="230" cy="90" r="24" fill="#ffd166" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="230" y="98" font-size="20" text-anchor="middle" fill="#2f3a3a">+</text>' +
        '<path d="M86 90 H34" stroke="#ff9b71" stroke-width="4" marker-end="url(#arrow-charge)"/>' +
        '<path d="M254 90 H306" stroke="#ff9b71" stroke-width="4" marker-end="url(#arrow-charge)"/>' +
        '<text x="24" y="166" font-size="12" fill="#2a6d84">同种电荷相斥，异种电荷相吸</text>' +
        '</svg>';
    },
    coulomb: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="两个点电荷之间的库仑力">' +
        '<defs><marker id="arrow-coulomb" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#ff9b71"/></marker></defs>' +
        '<circle cx="90" cy="90" r="22" fill="#8ed1e8" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="90" y="96" font-size="13" text-anchor="middle" fill="#2f3a3a">q₁</text>' +
        '<circle cx="250" cy="90" r="22" fill="#ff9b71" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="250" y="96" font-size="13" text-anchor="middle" fill="#2f3a3a">q₂</text>' +
        '<path d="M112 90 H190" stroke="#ff9b71" stroke-width="4" marker-end="url(#arrow-coulomb)"/>' +
        '<path d="M228 90 H150" stroke="#ff9b71" stroke-width="4" marker-end="url(#arrow-coulomb)"/>' +
        '<path d="M112 126 H228" stroke="#6f7d7b" stroke-width="2" stroke-dasharray="5 5"/>' +
        '<text x="160" y="146" font-size="12" fill="#6f7d7b">r</text>' +
        '<text x="24" y="170" font-size="12" fill="#2a6d84">F = kq₁q₂/r²，同斥异吸</text>' +
        '</svg>';
    },
    efield: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="正点电荷周围的电场方向向外">' +
        '<defs><marker id="arrow-ef" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#ff9b71"/></marker></defs>' +
        '<circle cx="170" cy="90" r="22" fill="#ffd166" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="170" y="97" font-size="18" text-anchor="middle" fill="#2f3a3a">+</text>' +
        '<path d="M194 90 H276" stroke="#ff9b71" stroke-width="3" marker-end="url(#arrow-ef)"/>' +
        '<path d="M146 90 H64" stroke="#ff9b71" stroke-width="3" marker-end="url(#arrow-ef)"/>' +
        '<path d="M170 66 V18" stroke="#ff9b71" stroke-width="3" marker-end="url(#arrow-ef)"/>' +
        '<path d="M170 114 V162" stroke="#ff9b71" stroke-width="3" marker-end="url(#arrow-ef)"/>' +
        '<text x="220" y="80" font-size="12" fill="#b45f3a">E</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">正电荷电场向外，负电荷电场向内</text>' +
        '</svg>';
    },
    "field-lines": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="正负电荷之间的电场线">' +
        '<circle cx="80" cy="90" r="20" fill="#ffd166" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="80" y="96" font-size="18" text-anchor="middle" fill="#2f3a3a">+</text>' +
        '<circle cx="260" cy="90" r="20" fill="#8ed1e8" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="260" y="96" font-size="18" text-anchor="middle" fill="#2f3a3a">−</text>' +
        '<path d="M100 90 H240" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M100 70 Q170 30 240 70" fill="none" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M100 110 Q170 150 240 110" fill="none" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="24" y="170" font-size="12" fill="#2a6d84">电场线从正电荷出发，到负电荷终止</text>' +
        '</svg>';
    },
    superposition: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="两个电场强度的矢量和">' +
        '<defs><marker id="arrow-sup" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#2f3a3a"/></marker></defs>' +
        '<path d="M50 140 H200" stroke="#ff9b71" stroke-width="4" marker-end="url(#arrow-sup)"/>' +
        '<path d="M50 140 L130 60" stroke="#8ed1e8" stroke-width="4" marker-end="url(#arrow-sup)"/>' +
        '<path d="M50 140 L230 60" stroke="#2f3a3a" stroke-width="3" stroke-dasharray="6 5"/>' +
        '<text x="150" y="132" font-size="12" fill="#b45f3a">E₁</text>' +
        '<text x="96" y="72" font-size="12" fill="#2a6d84">E₂</text>' +
        '<text x="208" y="52" font-size="12" fill="#2f3a3a">E</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">总场强是各场强的矢量和</text>' +
        '</svg>';
    },
    electrostatic: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="空腔导体内部场强为零，实现静电屏蔽">' +
        '<rect x="90" y="46" width="160" height="94" rx="16" fill="#fff" stroke="#2f3a3a" stroke-width="4"/>' +
        '<rect x="110" y="66" width="120" height="54" rx="10" fill="#e2f6ea" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="170" y="98" font-size="14" text-anchor="middle" fill="#2e7d5b">内部 E = 0</text>' +
        '<path d="M30 70 H80" stroke="#8ed1e8" stroke-width="3"/>' +
        '<path d="M30 92 H80" stroke="#8ed1e8" stroke-width="3"/>' +
        '<path d="M260 70 H310" stroke="#8ed1e8" stroke-width="3"/>' +
        '<path d="M260 92 H310" stroke="#8ed1e8" stroke-width="3"/>' +
        '<text x="24" y="166" font-size="12" fill="#2a6d84">外部电场进不到空腔内部</text>' +
        '</svg>';
    },
    "static-app": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="避雷针利用尖端放电">' +
        '<path d="M80 140 H260" stroke="#2f3a3a" stroke-width="4"/>' +
        '<path d="M120 140 V96 H220 V140" fill="#fff" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M170 96 V34" stroke="#2f3a3a" stroke-width="4"/>' +
        '<path d="M170 34 L156 18 M170 34 L184 18" stroke="#ff9b71" stroke-width="3"/>' +
        '<path d="M250 26 L224 64 H248 L220 104" fill="#ffd166" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="184" y="58" font-size="12" fill="#b45f3a">避雷针</text>' +
        '<text x="24" y="170" font-size="12" fill="#2a6d84">尖端放电：把雷电引向自身并导入大地</text>' +
        '</svg>';
    },
    "work-electric": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="电荷在电场中从 A 移到 B，电场力做功与路径无关">' +
        '<path d="M60 30 V150 M280 30 V150" stroke="#2f3a3a" stroke-width="4"/>' +
        '<text x="54" y="24" font-size="12" fill="#2f3a3a">+</text>' +
        '<text x="274" y="24" font-size="12" fill="#2f3a3a">−</text>' +
        '<path d="M80 60 Q170 20 260 110" fill="none" stroke="#8ed1e8" stroke-width="2" stroke-dasharray="5 5"/>' +
        '<path d="M80 60 L260 110" stroke="#ff9b71" stroke-width="3" stroke-dasharray="7 5"/>' +
        '<circle cx="80" cy="60" r="7" fill="#ffd166" stroke="#2f3a3a" stroke-width="2"/>' +
        '<circle cx="260" cy="110" r="7" fill="#8fd3b0" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="68" y="52" font-size="12" fill="#2f3a3a">A</text>' +
        '<text x="268" y="126" font-size="12" fill="#2f3a3a">B</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">W_AB = qU_AB，与路径无关</text>' +
        '</svg>';
    },
    "potential-energy": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="电荷在电场中具有电势能">' +
        '<path d="M40 30 V150 M300 30 V150" stroke="#2f3a3a" stroke-width="4"/>' +
        '<text x="34" y="24" font-size="12" fill="#2f3a3a">+</text>' +
        '<text x="294" y="24" font-size="12" fill="#2f3a3a">−</text>' +
        '<circle cx="170" cy="90" r="12" fill="#ff9b71" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="170" y="96" font-size="12" text-anchor="middle" fill="#2f3a3a">q</text>' +
        '<text x="188" y="82" font-size="12" fill="#b45f3a">φ</text>' +
        '<text x="188" y="104" font-size="12" fill="#2a6d84">Ep = qφ</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">电场力做正功，电势能减少</text>' +
        '</svg>';
    },
    equipotential: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="等势面与电场线垂直">' +
        '<path d="M40 30 V150 M300 30 V150" stroke="#2f3a3a" stroke-width="4"/>' +
        '<path d="M60 90 H280" stroke="#ff9b71" stroke-width="3"/>' +
        '<path d="M60 60 H280" stroke="#ff9b71" stroke-width="3"/>' +
        '<path d="M60 120 H280" stroke="#ff9b71" stroke-width="3"/>' +
        '<path d="M90 34 V146" stroke="#8ed1e8" stroke-width="2" stroke-dasharray="6 5"/>' +
        '<path d="M150 34 V146" stroke="#8ed1e8" stroke-width="2" stroke-dasharray="6 5"/>' +
        '<path d="M210 34 V146" stroke="#8ed1e8" stroke-width="2" stroke-dasharray="6 5"/>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">等势面（虚线）与电场线（实线）垂直</text>' +
        '</svg>';
    },
    capacitor: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="平行板电容器，两极板带等量异种电荷">' +
        '<path d="M110 30 V150 M230 30 V150" stroke="#2f3a3a" stroke-width="5"/>' +
        '<text x="90" y="26" font-size="12" fill="#2f3a3a">+ + +</text>' +
        '<text x="216" y="26" font-size="12" fill="#2f3a3a">− − −</text>' +
        '<path d="M60 90 H110 M230 90 H280" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M60 74 V106 M280 74 V106" stroke="#2f3a3a" stroke-width="4"/>' +
        '<text x="160" y="92" font-size="12" text-anchor="middle" fill="#2a6d84">E</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">C = Q/U，平行板电容 C = εS/(4πkd)</text>' +
        '</svg>';
    },
    "particle-accelerate": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="带电粒子在电场中加速">' +
        '<defs><marker id="arrow-accel" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#ff9b71"/></marker></defs>' +
        '<path d="M80 34 V146" stroke="#2f3a3a" stroke-width="5"/>' +
        '<path d="M260 34 V146" stroke="#2f3a3a" stroke-width="5"/>' +
        '<text x="60" y="28" font-size="12" fill="#2f3a3a">+</text>' +
        '<text x="252" y="28" font-size="12" fill="#2f3a3a">−</text>' +
        '<circle cx="140" cy="90" r="10" fill="#8fd3b0" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M150 90 H232" stroke="#ff9b71" stroke-width="4" marker-end="url(#arrow-accel)"/>' +
        '<text x="120" y="72" font-size="12" fill="#2f3a3a">q</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">qU = ½mv²，电场力做正功</text>' +
        '</svg>';
    },
    "particle-deflect": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="带电粒子在平行板电场中偏转">' +
        '<path d="M80 34 H260 M80 146 H260" stroke="#2f3a3a" stroke-width="4"/>' +
        '<text x="70" y="30" font-size="12" fill="#2f3a3a">+</text>' +
        '<text x="70" y="162" font-size="12" fill="#2f3a3a">−</text>' +
        '<path d="M30 90 H100" stroke="#8ed1e8" stroke-width="3"/>' +
        '<path d="M100 90 Q180 90 250 122" fill="none" stroke="#ff9b71" stroke-width="3"/>' +
        '<circle cx="100" cy="90" r="5" fill="#2f3a3a"/>' +
        '<text x="120" y="80" font-size="12" fill="#2a6d84">v₀</text>' +
        '<text x="220" y="140" font-size="12" fill="#b45f3a">偏转</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">水平匀速，竖直匀加速，轨迹是抛物线</text>' +
        '</svg>';
    },
    "energy-electric": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="电场中动能和电势能相互转化">' +
        '<rect x="70" y="46" width="200" height="88" rx="14" fill="#fff8e3" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="170" y="78" font-size="13" text-anchor="middle" fill="#2f3a3a">电场力做正功</text>' +
        '<path d="M120 100 H220" stroke="#ff9b71" stroke-width="4"/>' +
        '<text x="100" y="122" font-size="12" fill="#b45f3a">Ep 减少</text>' +
        '<text x="210" y="122" font-size="12" fill="#2a6d84">Ek 增加</text>' +
        '<text x="24" y="164" font-size="12" fill="#2a6d84">只有电场力做功时，Ep + Ek 守恒</text>' +
        '</svg>';
    },
    oscilloscope: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="示波管中电子先加速再偏转，打在荧光屏上">' +
        '<rect x="30" y="36" width="130" height="100" rx="10" fill="#fff" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="48" y="60" font-size="12" fill="#6f7d7b">电子枪</text>' +
        '<path d="M80 86 H140" stroke="#8ed1e8" stroke-width="3"/>' +
        '<rect x="170" y="56" width="60" height="22" rx="4" fill="#fff1c9" stroke="#2f3a3a" stroke-width="2"/>' +
        '<rect x="170" y="98" width="60" height="22" rx="4" fill="#fff1c9" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M140 86 Q210 86 290 52" fill="none" stroke="#ff9b71" stroke-width="3"/>' +
        '<rect x="290" y="36" width="26" height="100" rx="4" fill="#e3f5fb" stroke="#2f3a3a" stroke-width="3"/>' +
        '<circle cx="303" cy="52" r="4" fill="#ff9b71"/>' +
        '<text x="24" y="164" font-size="12" fill="#2a6d84">加速 → 偏转 → 打在荧光屏上</text>' +
        '</svg>';
    },
    circuit: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="电源、电阻和电流方向">' +
        '<defs><marker id="arrow-circuit" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#ff9b71"/></marker></defs>' +
        '<path d="M70 40 V140 H270 V40 H70" fill="none" stroke="#2f3a3a" stroke-width="3"/>' +
        '<rect x="140" y="30" width="60" height="20" rx="4" fill="#fff" stroke="#2f3a3a" stroke-width="2"/>' +
        '<rect x="140" y="130" width="60" height="20" rx="4" fill="#fff1c9" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="170" y="45" font-size="11" text-anchor="middle" fill="#2f3a3a">电源</text>' +
        '<text x="170" y="145" font-size="11" text-anchor="middle" fill="#2f3a3a">电阻</text>' +
        '<path d="M250 90 H190" stroke="#ff9b71" stroke-width="3" marker-end="url(#arrow-circuit)"/>' +
        '<text x="208" y="80" font-size="12" fill="#b45f3a">I</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">电流方向规定为正电荷定向移动方向</text>' +
        '</svg>';
    },
    "micro-current": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="导线中自由电荷定向移动形成电流">' +
        '<defs><marker id="arrow-micro" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#ff9b71"/></marker></defs>' +
        '<rect x="30" y="62" width="280" height="56" rx="28" fill="#fff" stroke="#2f3a3a" stroke-width="3"/>' +
        '<circle cx="80" cy="90" r="5" fill="#8ed1e8"/><circle cx="120" cy="82" r="5" fill="#8ed1e8"/>' +
        '<circle cx="160" cy="98" r="5" fill="#8ed1e8"/><circle cx="200" cy="86" r="5" fill="#8ed1e8"/>' +
        '<circle cx="240" cy="94" r="5" fill="#8ed1e8"/><circle cx="280" cy="84" r="5" fill="#8ed1e8"/>' +
        '<path d="M60 124 H280" stroke="#ff9b71" stroke-width="3" marker-end="url(#arrow-micro)"/>' +
        '<text x="24" y="58" font-size="12" fill="#6f7d7b">导线</text>' +
        '<text x="24" y="170" font-size="12" fill="#2a6d84">I = nqSv，导线越粗、电荷越快，电流越大</text>' +
        '</svg>';
    },
    resistor: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="导体的长度和横截面积影响电阻">' +
        '<rect x="60" y="66" width="220" height="48" rx="20" fill="#fff1c9" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M60 130 H280" stroke="#6f7d7b" stroke-width="2" stroke-dasharray="5 5"/>' +
        '<path d="M60 124 V136 M280 124 V136" stroke="#6f7d7b" stroke-width="2"/>' +
        '<text x="168" y="154" font-size="12" fill="#6f7d7b">l</text>' +
        '<text x="286" y="94" font-size="12" fill="#6f7d7b">S</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">R = ρl/S，越长电阻越大，越粗电阻越小</text>' +
        '</svg>';
    },
    series: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="两个电阻串联">' +
        '<path d="M50 40 V140 H290 V40 H50" fill="none" stroke="#2f3a3a" stroke-width="3"/>' +
        '<rect x="110" y="30" width="50" height="20" rx="4" fill="#fff" stroke="#2f3a3a" stroke-width="2"/>' +
        '<rect x="190" y="30" width="50" height="20" rx="4" fill="#fff1c9" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="135" y="45" font-size="10" text-anchor="middle" fill="#2f3a3a">R1</text>' +
        '<text x="215" y="45" font-size="10" text-anchor="middle" fill="#2f3a3a">R2</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">串联：I 相同，U、R 相加</text>' +
        '</svg>';
    },
    parallel: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="两个电阻并联">' +
        '<path d="M70 40 V140 H270 V40 H70" fill="none" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M170 40 V70 M170 110 V140" stroke="#2f3a3a" stroke-width="3"/>' +
        '<rect x="150" y="70" width="40" height="40" rx="5" fill="#fff1c9" stroke="#2f3a3a" stroke-width="2"/>' +
        '<rect x="210" y="70" width="40" height="40" rx="5" fill="#e3f5fb" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="170" y="94" font-size="11" text-anchor="middle" fill="#2f3a3a">R1</text>' +
        '<text x="230" y="94" font-size="11" text-anchor="middle" fill="#2f3a3a">R2</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">并联：U 相同，I 相加，总电阻更小</text>' +
        '</svg>';
    },
    meter: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="电压表和电流表的改装">' +
        '<rect x="40" y="54" width="110" height="70" rx="12" fill="#fff" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="95" y="88" font-size="22" text-anchor="middle" fill="#2f3a3a">V</text>' +
        '<text x="95" y="110" font-size="11" text-anchor="middle" fill="#6f7d7b">串联大电阻</text>' +
        '<rect x="190" y="54" width="110" height="70" rx="12" fill="#fff" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="245" y="88" font-size="22" text-anchor="middle" fill="#2f3a3a">A</text>' +
        '<text x="245" y="110" font-size="11" text-anchor="middle" fill="#6f7d7b">并联小电阻</text>' +
        '<text x="24" y="160" font-size="12" fill="#2a6d84">电压表串大电阻，电流表并小电阻</text>' +
        '</svg>';
    },
    multimeter: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="多用电表测电压电流电阻">' +
        '<rect x="110" y="28" width="120" height="110" rx="14" fill="#fff" stroke="#2f3a3a" stroke-width="3"/>' +
        '<circle cx="170" cy="74" r="24" fill="#e3f5fb" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M170 74 L186 60" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="170" y="116" font-size="11" text-anchor="middle" fill="#6f7d7b">多用电表</text>' +
        '<path d="M130 138 V162 M210 138 V162" stroke="#ff9b71" stroke-width="3"/>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">测电阻用欧姆档，换档后重新欧姆调零</text>' +
        '</svg>';
    },
    rheostat: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="滑动变阻器的限流和分压接法">' +
        '<rect x="60" y="74" width="220" height="34" rx="6" fill="#fff1c9" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M170 52 V108" stroke="#2f3a3a" stroke-width="4"/>' +
        '<path d="M150 52 H190" stroke="#2f3a3a" stroke-width="4"/>' +
        '<text x="60" y="60" font-size="12" fill="#6f7d7b">滑动变阻器</text>' +
        '<text x="24" y="160" font-size="12" fill="#2a6d84">限流串联；分压并联，电压可从 0 调</text>' +
        '</svg>';
    },
    fault: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="电路断路和短路的判断">' +
        '<path d="M40 50 V140 H300 V50 H210" fill="none" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M150 50 H110" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M150 50 L170 70 M150 50 L170 30" stroke="#ff9b71" stroke-width="3"/>' +
        '<text x="96" y="36" font-size="12" fill="#b45f3a">断路</text>' +
        '<path d="M230 90 H280" stroke="#8ed1e8" stroke-width="3" stroke-dasharray="5 5"/>' +
        '<text x="228" y="82" font-size="12" fill="#2a6d84">短路</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">断路有电压，短路无电压</text>' +
        '</svg>';
    },
    "circuit-energy": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="电流做功，电能转化为其他形式的能">' +
        '<path d="M60 40 V140 H280 V40 H60" fill="none" stroke="#2f3a3a" stroke-width="3"/>' +
        '<rect x="130" y="30" width="60" height="20" rx="4" fill="#fff" stroke="#2f3a3a" stroke-width="2"/>' +
        '<rect x="130" y="130" width="60" height="20" rx="4" fill="#fff1c9" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="160" y="45" font-size="10" text-anchor="middle" fill="#2f3a3a">电源</text>' +
        '<text x="160" y="145" font-size="10" text-anchor="middle" fill="#2f3a3a">用电器</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">W=UIt，P=UI</text>' +
        '</svg>';
    },
    joule: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="电流通过电阻产生热量">' +
        '<rect x="100" y="70" width="140" height="40" rx="12" fill="#ff9b71" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="170" y="96" font-size="13" text-anchor="middle" fill="#2f3a3a">R</text>' +
        '<path d="M170 60 q-12 -18 0 -32 M170 60 q12 -18 0 -32" stroke="#ff9b71" stroke-width="3" fill="none"/>' +
        '<path d="M170 120 q-12 18 0 32 M170 120 q12 18 0 32" stroke="#ff9b71" stroke-width="3" fill="none"/>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">Q=I²Rt，电流越大、电阻越大，发热越多</text>' +
        '</svg>';
    },
    "closed-circuit": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="闭合电路包括外电路和电源内阻">' +
        '<path d="M60 40 V140 H280 V40 H60" fill="none" stroke="#2f3a3a" stroke-width="3"/>' +
        '<rect x="120" y="30" width="100" height="20" rx="4" fill="#fff" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="170" y="45" font-size="10" text-anchor="middle" fill="#2f3a3a">E，r</text>' +
        '<rect x="130" y="130" width="80" height="20" rx="4" fill="#fff1c9" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="170" y="145" font-size="10" text-anchor="middle" fill="#2f3a3a">外电阻 R</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">I=E/(R+r)，U=E−Ir</text>' +
        '</svg>';
    },
    "ui-graph": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="电源的 U-I 图像，纵截距是电动势，斜率是内阻">' +
        '<path d="M40 24 V146 H318" fill="none" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M60 60 L280 132" stroke="#ff9b71" stroke-width="4"/>' +
        '<circle cx="60" cy="60" r="5" fill="#2f3a3a"/>' +
        '<circle cx="280" cy="132" r="5" fill="#2f3a3a"/>' +
        '<text x="26" y="52" font-size="12" fill="#6f7d7b">E</text>' +
        '<text x="286" y="146" font-size="12" fill="#6f7d7b">I短</text>' +
        '<text x="24" y="170" font-size="12" fill="#2a6d84">U=E−Ir，截距是 E，斜率绝对值是 r</text>' +
        '</svg>';
    },
    "experiment-emf": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="测量电池电动势和内阻的实验电路">' +
        '<path d="M40 46 V140 H300 V46 H40" fill="none" stroke="#2f3a3a" stroke-width="3"/>' +
        '<rect x="110" y="36" width="70" height="20" rx="4" fill="#fff" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="145" y="51" font-size="10" text-anchor="middle" fill="#2f3a3a">电池</text>' +
        '<rect x="120" y="130" width="80" height="20" rx="4" fill="#fff1c9" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="160" y="145" font-size="10" text-anchor="middle" fill="#2f3a3a">滑动变阻器</text>' +
        '<circle cx="240" cy="90" r="20" fill="#fff" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="240" y="95" font-size="12" text-anchor="middle" fill="#2f3a3a">A</text>' +
        '<circle cx="80" cy="90" r="20" fill="#fff" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="80" y="95" font-size="12" text-anchor="middle" fill="#2f3a3a">V</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">改变 R，记录多组 U、I，画 U-I 图</text>' +
        '</svg>';
    },
    "magnetic-field": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="条形磁铁周围的磁感线">' +
        '<rect x="120" y="76" width="100" height="32" rx="4" fill="#ff9b71" stroke="#2f3a3a" stroke-width="3"/>' +
        '<rect x="120" y="76" width="50" height="32" fill="#8ed1e8" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="145" y="98" font-size="13" text-anchor="middle" fill="#2f3a3a">S</text>' +
        '<text x="195" y="98" font-size="13" text-anchor="middle" fill="#2f3a3a">N</text>' +
        '<path d="M210 76 Q270 30 300 60 M210 108 Q270 150 300 120" fill="none" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M120 76 Q60 30 30 60 M120 108 Q60 150 30 120" fill="none" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="24" y="170" font-size="12" fill="#2a6d84">外部磁感线从 N 极出发，回到 S 极</text>' +
        '</svg>';
    },
    "ampere-rule": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="直线电流的安培定则">' +
        '<defs><marker id="arrow-ampere" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#ff9b71"/></marker></defs>' +
        '<path d="M170 24 V150" stroke="#2f3a3a" stroke-width="4" marker-end="url(#arrow-ampere)"/>' +
        '<ellipse cx="170" cy="90" rx="58" ry="22" fill="none" stroke="#8ed1e8" stroke-width="3" stroke-dasharray="6 5"/>' +
        '<path d="M228 90 L216 74" stroke="#8ed1e8" stroke-width="3"/>' +
        '<path d="M112 90 L124 106" stroke="#8ed1e8" stroke-width="3"/>' +
        '<text x="184" y="60" font-size="12" fill="#b45f3a">I</text>' +
        '<text x="236" y="80" font-size="12" fill="#2a6d84">B</text>' +
        '<text x="24" y="170" font-size="12" fill="#2a6d84">右手握导线，拇指电流，四指磁场</text>' +
        '</svg>';
    },
    "magnetic-flux": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="磁感线穿过线圈，磁通量等于 B 乘面积">' +
        '<defs><marker id="arrow-flux" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#8ed1e8"/></marker></defs>' +
        '<rect x="100" y="46" width="140" height="90" rx="12" fill="none" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M60 70 H280 M60 92 H280 M60 114 H280" stroke="#8ed1e8" stroke-width="2" marker-end="url(#arrow-flux)"/>' +
        '<text x="170" y="158" font-size="12" text-anchor="middle" fill="#2a6d84">Φ = BS（B 与面积垂直）</text>' +
        '</svg>';
    },
    induction: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="磁铁插入线圈，电流表指针偏转">' +
        '<rect x="80" y="56" width="90" height="68" rx="10" fill="none" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M80 70 H170 M80 86 H170 M80 102 H170" stroke="#ff9b71" stroke-width="2"/>' +
        '<rect x="200" y="66" width="34" height="48" rx="4" fill="#ff9b71" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="217" y="94" font-size="12" text-anchor="middle" fill="#2f3a3a">N</text>' +
        '<path d="M242 90 H286" stroke="#2f3a3a" stroke-width="2"/>' +
        '<circle cx="300" cy="90" r="14" fill="#fff" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="300" y="95" font-size="11" text-anchor="middle" fill="#2f3a3a">G</text>' +
        '<text x="24" y="170" font-size="12" fill="#2a6d84">磁铁插入或拔出，线圈中产生感应电流</text>' +
        '</svg>';
    },
    lenz: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="楞次定律，感应磁场阻碍磁通量变化">' +
        '<defs><marker id="arrow-lenz" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#2f3a3a"/></marker></defs>' +
        '<rect x="100" y="52" width="90" height="72" rx="10" fill="none" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M100 66 H190 M100 82 H190 M100 98 H190 M100 114 H190" stroke="#ff9b71" stroke-width="2"/>' +
        '<rect x="220" y="64" width="34" height="48" rx="4" fill="#ff9b71" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="237" y="92" font-size="12" text-anchor="middle" fill="#2f3a3a">N</text>' +
        '<path d="M212 88 H198" stroke="#2f3a3a" stroke-width="3" marker-end="url(#arrow-lenz)"/>' +
        '<text x="24" y="170" font-size="12" fill="#2a6d84">增反减同：感应磁场阻碍原磁通量变化</text>' +
        '</svg>';
    },
    faraday: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="法拉第电磁感应定律，磁通量变化产生感应电动势">' +
        '<defs><marker id="arrow-faraday" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#ff9b71"/></marker></defs>' +
        '<rect x="110" y="46" width="120" height="82" rx="12" fill="none" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M110 66 H230 M110 86 H230 M110 106 H230" stroke="#8ed1e8" stroke-width="2"/>' +
        '<path d="M260 60 L300 88" stroke="#ff9b71" stroke-width="4" marker-end="url(#arrow-faraday)"/>' +
        '<text x="250" y="50" font-size="12" fill="#b45f3a">Φ 变化</text>' +
        '<text x="24" y="164" font-size="12" fill="#2a6d84">E = nΔΦ/Δt；切割磁感线 E=BLv</text>' +
        '</svg>';
    },
    "em-wave": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="电磁波中电场和磁场互相垂直，传播方向为 c">' +
        '<path d="M40 100 Q85 40 130 100 T220 100 T310 100" fill="none" stroke="#ff9b71" stroke-width="3"/>' +
        '<path d="M40 100 Q85 150 130 100 T220 100 T310 100" fill="none" stroke="#8ed1e8" stroke-width="3"/>' +
        '<path d="M40 100 H310" stroke="#2f3a3a" stroke-width="2" stroke-dasharray="5 5"/>' +
        '<text x="300" y="80" font-size="12" fill="#b45f3a">E</text>' +
        '<text x="300" y="132" font-size="12" fill="#2a6d84">B</text>' +
        '<text x="140" y="170" font-size="12" fill="#2a6d84">c=λf，真空中 c=3.0×10⁸ m/s</text>' +
        '</svg>';
    },
    quantum: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="能量量子化，能级之间跃迁吸收或放出能量子">' +
        '<defs><marker id="arrow-quantum" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#ff9b71"/></marker></defs>' +
        '<path d="M70 40 H260 M70 90 H260 M70 140 H260" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="40" y="46" font-size="12" fill="#6f7d7b">高</text>' +
        '<text x="40" y="146" font-size="12" fill="#6f7d7b">低</text>' +
        '<path d="M150 140 V90" stroke="#ff9b71" stroke-width="4" marker-end="url(#arrow-quantum)"/>' +
        '<text x="166" y="116" font-size="12" fill="#b45f3a">吸收 hν</text>' +
        '<text x="70" y="174" font-size="12" fill="#2a6d84">能量一份一份，E=hν</text>' +
        '</svg>';
    },
    momentum: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="运动的卡车具有动量">' +
        '<defs><marker id="arrow-momentum" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#ff9b71"/></marker></defs>' +
        '<path d="M20 140 H320" stroke="#2f3a3a" stroke-width="3"/>' +
        '<rect x="70" y="78" width="140" height="46" rx="10" fill="#fff" stroke="#2f3a3a" stroke-width="3"/>' +
        '<circle cx="100" cy="126" r="10" fill="#2f3a3a"/>' +
        '<circle cx="180" cy="126" r="10" fill="#2f3a3a"/>' +
        '<path d="M210 100 H300" stroke="#ff9b71" stroke-width="4" marker-end="url(#arrow-momentum)"/>' +
        '<text x="126" y="106" font-size="12" text-anchor="middle" fill="#2f3a3a">m</text>' +
        '<text x="244" y="90" font-size="12" fill="#b45f3a">v</text>' +
        '<text x="24" y="170" font-size="12" fill="#2a6d84">p=mv，方向与速度相同</text>' +
        '</svg>';
    },
    impulse: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="力在时间上的积累叫冲量">' +
        '<defs><marker id="arrow-impulse" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#ff9b71"/></marker></defs>' +
        '<circle cx="100" cy="90" r="20" fill="#8fd3b0" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M120 90 H220" stroke="#ff9b71" stroke-width="4" marker-end="url(#arrow-impulse)"/>' +
        '<text x="164" y="80" font-size="12" fill="#b45f3a">F</text>' +
        '<path d="M80 134 H220" stroke="#2f3a3a" stroke-width="2" stroke-dasharray="5 5"/>' +
        '<text x="144" y="152" font-size="12" fill="#6f7d7b">t</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">I=Ft，冲量是矢量</text>' +
        '</svg>';
    },
    collision: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="两个物体碰撞前后动量守恒">' +
        '<circle cx="80" cy="70" r="20" fill="#8ed1e8" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="80" y="76" font-size="12" text-anchor="middle" fill="#2f3a3a">m₁</text>' +
        '<circle cx="230" cy="70" r="20" fill="#ff9b71" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="230" y="76" font-size="12" text-anchor="middle" fill="#2f3a3a">m₂</text>' +
        '<path d="M105 70 H200" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M80 120 H140 M230 120 H170" stroke="#ff9b71" stroke-width="3"/>' +
        '<text x="24" y="166" font-size="12" fill="#2a6d84">碰前总动量 = 碰后总动量</text>' +
        '</svg>';
    },
    recoil: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="反冲现象，两部分向相反方向运动">' +
        '<defs><marker id="arrow-recoil" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#ff9b71"/></marker></defs>' +
        '<rect x="120" y="72" width="80" height="36" rx="8" fill="#fff" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="160" y="95" font-size="12" text-anchor="middle" fill="#2f3a3a">炮身</text>' +
        '<circle cx="230" cy="90" r="10" fill="#ff9b71" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M120 90 H50" stroke="#ff9b71" stroke-width="4" marker-end="url(#arrow-recoil)"/>' +
        '<path d="M240 90 H300" stroke="#ff9b71" stroke-width="4" marker-end="url(#arrow-recoil)"/>' +
        '<text x="24" y="166" font-size="12" fill="#2a6d84">0=m₁v₁+m₂v₂，方向相反</text>' +
        '</svg>';
    },
    rocket: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="火箭向下喷气获得反冲推力">' +
        '<defs><marker id="arrow-rocket" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#ff9b71"/></marker></defs>' +
        '<path d="M170 24 Q190 58 190 100 H150 Q150 58 170 24Z" fill="#fff" stroke="#2f3a3a" stroke-width="3"/>' +
        '<circle cx="170" cy="62" r="8" fill="#8ed1e8" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M150 100 L136 124 H164 Z" fill="#ff9b71" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M190 100 L204 124 H176 Z" fill="#ff9b71" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M170 124 V164" stroke="#ff9b71" stroke-width="4" marker-end="url(#arrow-rocket)"/>' +
        '<text x="184" y="150" font-size="12" fill="#b45f3a">喷气</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">向下喷气，向上飞；真空也能飞</text>' +
        '</svg>';
    },
    "experiment-momentum": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="气垫导轨上两辆小车碰撞验证动量守恒">' +
        '<path d="M30 120 H310" stroke="#2f3a3a" stroke-width="4"/>' +
        '<rect x="70" y="82" width="70" height="30" rx="7" fill="#8ed1e8" stroke="#2f3a3a" stroke-width="3"/>' +
        '<rect x="200" y="82" width="70" height="30" rx="7" fill="#ff9b71" stroke="#2f3a3a" stroke-width="3"/>' +
        '<circle cx="88" cy="114" r="7" fill="#2f3a3a"/>' +
        '<circle cx="126" cy="114" r="7" fill="#2f3a3a"/>' +
        '<circle cx="218" cy="114" r="7" fill="#2f3a3a"/>' +
        '<circle cx="256" cy="114" r="7" fill="#2f3a3a"/>' +
        '<rect x="160" y="56" width="10" height="38" fill="#fff1c9" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="60" y="74" font-size="11" fill="#6f7d7b">光电门</text>' +
        '<text x="24" y="166" font-size="12" fill="#2a6d84">测质量与速度，验证 m₁v₁+m₂v₂ 不变</text>' +
        '</svg>';
    },
    "spring-oscillator": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="弹簧振子在平衡位置附近振动">' +
        '<path d="M50 30 V150" stroke="#2f3a3a" stroke-width="5"/>' +
        '<path d="M50 90 l18 -12 l18 24 l18 -24 l18 24 l18 -24 l18 24 l18 -24 l18 24 H220" fill="none" stroke="#8ed1e8" stroke-width="4" stroke-linejoin="round"/>' +
        '<rect x="220" y="70" width="54" height="40" rx="8" fill="#ff9b71" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="247" y="95" font-size="13" text-anchor="middle" fill="#2f3a3a">m</text>' +
        '<path d="M80 132 H300" stroke="#6f7d7b" stroke-width="2" stroke-dasharray="5 5"/>' +
        '<text x="80" y="150" font-size="12" fill="#6f7d7b">平衡位置</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">F=-kx，回复力指向平衡位置</text>' +
        '</svg>';
    },
    "shm-graph": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="简谐运动的位移时间图像是正弦曲线">' +
        '<path d="M40 24 V150 H318" fill="none" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M60 90 Q95 30 130 90 T200 90 T270 90" fill="none" stroke="#ff9b71" stroke-width="4"/>' +
        '<path d="M60 40 H130" stroke="#8ed1e8" stroke-width="2" stroke-dasharray="5 5"/>' +
        '<text x="26" y="46" font-size="12" fill="#6f7d7b">A</text>' +
        '<text x="128" y="164" font-size="12" fill="#6f7d7b">T</text>' +
        '<text x="24" y="176" font-size="12" fill="#2a6d84">x-t 图像是正弦/余弦曲线</text>' +
        '</svg>';
    },
    pendulum: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="单摆在平衡位置附近摆动">' +
        '<path d="M80 30 H260" stroke="#2f3a3a" stroke-width="5"/>' +
        '<path d="M170 30 L230 124" stroke="#2f3a3a" stroke-width="3"/>' +
        '<circle cx="230" cy="124" r="16" fill="#ff9b71" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M170 30 V150" stroke="#6f7d7b" stroke-width="2" stroke-dasharray="5 5"/>' +
        '<text x="180" y="74" font-size="12" fill="#6f7d7b">l</text>' +
        '<text x="184" y="54" font-size="12" fill="#b45f3a">θ</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">小角度单摆做简谐运动，T=2π√(l/g)</text>' +
        '</svg>';
    },
    "energy-oscillation": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="简谐运动中动能和势能相互转化">' +
        '<rect x="50" y="48" width="240" height="80" rx="14" fill="#fff8e3" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="170" y="76" font-size="13" text-anchor="middle" fill="#2f3a3a">平衡位置：动能最大</text>' +
        '<text x="170" y="100" font-size="13" text-anchor="middle" fill="#2f3a3a">最大位移：势能最大</text>' +
        '<text x="24" y="160" font-size="12" fill="#2a6d84">动能和势能相互转化，总机械能守恒</text>' +
        '</svg>';
    },
    "experiment-pendulum": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="用单摆测量重力加速度">' +
        '<path d="M70 30 H220" stroke="#2f3a3a" stroke-width="4"/>' +
        '<path d="M145 30 L185 112" stroke="#2f3a3a" stroke-width="2"/>' +
        '<circle cx="185" cy="112" r="12" fill="#ff9b71" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M220 30 V150" stroke="#6f7d7b" stroke-width="2"/>' +
        '<path d="M214 70 H226 M214 110 H226 M214 150 H226" stroke="#6f7d7b" stroke-width="2"/>' +
        '<text x="230" y="112" font-size="12" fill="#6f7d7b">l</text>' +
        '<rect x="270" y="70" width="30" height="22" rx="4" fill="#fff" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="285" y="85" font-size="10" text-anchor="middle" fill="#2f3a3a">秒表</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">g=4π²l/T²，测多次全振动取平均</text>' +
        '</svg>';
    },
    resonance: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="共振曲线，驱动力频率等于固有频率时振幅最大">' +
        '<path d="M40 24 V150 H318" fill="none" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M60 140 Q130 136 170 60 Q210 136 280 140" fill="none" stroke="#ff9b71" stroke-width="4"/>' +
        '<path d="M170 60 V150" stroke="#8ed1e8" stroke-width="2" stroke-dasharray="5 5"/>' +
        '<text x="166" y="166" font-size="12" fill="#6f7d7b">f₀</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">驱动力频率等于固有频率，共振振幅最大</text>' +
        '</svg>';
    },
    "wave-shape": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="横波的形成，波峰和波谷">' +
        '<path d="M30 96 Q70 36 110 96 T190 96 T270 96 T330 96" fill="none" stroke="#ff9b71" stroke-width="4"/>' +
        '<path d="M30 96 H330" stroke="#6f7d7b" stroke-width="2" stroke-dasharray="5 5"/>' +
        '<text x="82" y="42" font-size="12" fill="#b45f3a">波峰</text>' +
        '<text x="150" y="136" font-size="12" fill="#2a6d84">波谷</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">横波：振动方向与传播方向垂直</text>' +
        '</svg>';
    },
    "wave-graph": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="波的图像，一个完整波形对应一个波长">' +
        '<path d="M40 24 V150 H318" fill="none" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M60 92 Q95 30 130 92 T200 92 T270 92" fill="none" stroke="#ff9b71" stroke-width="4"/>' +
        '<path d="M60 48 H130" stroke="#8ed1e8" stroke-width="2" stroke-dasharray="5 5"/>' +
        '<text x="84" y="42" font-size="12" fill="#2a6d84">λ</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">y-x 图像：某一时刻的波形</text>' +
        '</svg>';
    },
    "wave-direction": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="波向右传播，质点上下振动">' +
        '<defs><marker id="arrow-wave-right" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#ff9b71"/></marker></defs>' +
        '<path d="M30 96 Q70 36 110 96 T190 96 T270 96" fill="none" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M120 24 H260" stroke="#ff9b71" stroke-width="4" marker-end="url(#arrow-wave-right)"/>' +
        '<path d="M150 96 V60 M190 96 V60" stroke="#8ed1e8" stroke-width="3"/>' +
        '<path d="M230 96 V132" stroke="#8ed1e8" stroke-width="3"/>' +
        '<text x="184" y="46" font-size="12" fill="#b45f3a">波传播方向</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">质点只在平衡位置附近振动，不随波迁移</text>' +
        '</svg>';
    },
    reflection: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="波的反射，入射角等于反射角">' +
        '<path d="M30 140 H310" stroke="#2f3a3a" stroke-width="4"/>' +
        '<path d="M170 140 V40" stroke="#6f7d7b" stroke-width="2" stroke-dasharray="5 5"/>' +
        '<path d="M80 60 L170 140" stroke="#ff9b71" stroke-width="3"/>' +
        '<path d="M170 140 L260 60" stroke="#8ed1e8" stroke-width="3"/>' +
        '<text x="96" y="96" font-size="12" fill="#b45f3a">入射</text>' +
        '<text x="214" y="96" font-size="12" fill="#2a6d84">反射</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">入射角 = 反射角</text>' +
        '</svg>';
    },
    refraction: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="波的折射，进入不同介质方向改变">' +
        '<path d="M20 100 H320" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M80 40 L170 100" stroke="#ff9b71" stroke-width="3"/>' +
        '<path d="M170 100 L240 160" stroke="#8ed1e8" stroke-width="3"/>' +
        '<path d="M170 100 V30" stroke="#6f7d7b" stroke-width="2" stroke-dasharray="5 5"/>' +
        '<text x="180" y="80" font-size="12" fill="#6f7d7b">法线</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">折射时频率不变，波速和波长改变</text>' +
        '</svg>';
    },
    diffraction: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="波通过小孔发生衍射">' +
        '<path d="M20 40 H120 M20 140 H120" stroke="#2f3a3a" stroke-width="4"/>' +
        '<path d="M120 30 V78 M120 102 V150" stroke="#2f3a3a" stroke-width="4"/>' +
        '<path d="M120 92 Q200 40 300 40 M120 92 Q200 92 300 92 M120 92 Q200 144 300 144" fill="none" stroke="#8ed1e8" stroke-width="3"/>' +
        '<text x="126" y="156" font-size="12" fill="#6f7d7b">小孔</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">孔或障碍物尺寸与波长差不多时，衍射明显</text>' +
        '</svg>';
    },
    interference: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="两个波源产生的干涉图样">' +
        '<circle cx="90" cy="90" r="8" fill="#ff9b71" stroke="#2f3a3a" stroke-width="2"/>' +
        '<circle cx="250" cy="90" r="8" fill="#8ed1e8" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M90 90 Q170 30 250 90 M90 90 Q170 150 250 90" fill="none" stroke="#2f3a3a" stroke-width="2" stroke-dasharray="5 5"/>' +
        '<path d="M90 90 Q150 60 250 90 M90 90 Q150 120 250 90" fill="none" stroke="#ff9b71" stroke-width="2"/>' +
        '<text x="60" y="70" font-size="12" fill="#b45f3a">S₁</text>' +
        '<text x="258" y="70" font-size="12" fill="#2a6d84">S₂</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">同频率、恒相差，形成稳定干涉</text>' +
        '</svg>';
    },
    doppler: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="多普勒效应，波源靠近时波前变密">' +
        '<defs><marker id="arrow-doppler" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#ff9b71"/></marker></defs>' +
        '<circle cx="150" cy="90" r="10" fill="#ff9b71" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M150 90 H250" stroke="#ff9b71" stroke-width="4" marker-end="url(#arrow-doppler)"/>' +
        '<path d="M120 50 Q90 90 120 130 M150 40 Q120 90 150 140 M180 36 Q150 90 180 144" fill="none" stroke="#8ed1e8" stroke-width="2"/>' +
        '<text x="260" y="84" font-size="12" fill="#b45f3a">运动</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">靠近频率变高，远离频率变低</text>' +
        '</svg>';
    },
    refraction: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="光从空气斜射入水中发生折射">' +
        '<path d="M20 90 H320" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M170 30 V150" stroke="#6f7d7b" stroke-width="2" stroke-dasharray="5 5"/>' +
        '<path d="M90 40 L170 90" stroke="#ff9b71" stroke-width="3"/>' +
        '<path d="M170 90 L230 150" stroke="#8ed1e8" stroke-width="3"/>' +
        '<text x="186" y="56" font-size="12" fill="#b45f3a">入射</text>' +
        '<text x="204" y="134" font-size="12" fill="#2a6d84">折射</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">光从空气进入水中，折射角变小</text>' +
        '</svg>';
    },
    "total-reflection": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="光从光密介质射向光疏介质发生全反射">' +
        '<path d="M20 80 H320" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M170 80 V30" stroke="#6f7d7b" stroke-width="2" stroke-dasharray="5 5"/>' +
        '<path d="M80 140 L170 80" stroke="#ff9b71" stroke-width="3"/>' +
        '<path d="M170 80 L260 140" stroke="#ff9b71" stroke-width="3"/>' +
        '<text x="72" y="126" font-size="12" fill="#b45f3a">入射</text>' +
        '<text x="230" y="126" font-size="12" fill="#b45f3a">反射</text>' +
        '<text x="24" y="170" font-size="12" fill="#2a6d84">入射角 ≥ 临界角，折射光消失</text>' +
        '</svg>';
    },
    fiber: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="光在光导纤维中不断全反射">' +
        '<path d="M20 70 H320 M20 120 H320" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M40 95 L80 74 L120 116 L160 74 L200 116 L240 74 L280 116 L310 95" fill="none" stroke="#ff9b71" stroke-width="3"/>' +
        '<text x="24" y="58" font-size="12" fill="#6f7d7b">外套</text>' +
        '<text x="24" y="150" font-size="12" fill="#6f7d7b">内芯</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">内芯折射率大，光在界面全反射向前传</text>' +
        '</svg>';
    },
    "double-slit": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="双缝干涉实验，屏上出现等间距条纹">' +
        '<path d="M100 30 V80 M100 100 V150" stroke="#2f3a3a" stroke-width="4"/>' +
        '<path d="M180 30 V150" stroke="#2f3a3a" stroke-width="4"/>' +
        '<path d="M100 90 L180 60 M100 90 L180 120" stroke="#ff9b71" stroke-width="2"/>' +
        '<path d="M180 48 H196 M180 68 H196 M180 88 H196 M180 108 H196 M180 128 H196" stroke="#8ed1e8" stroke-width="4"/>' +
        '<text x="72" y="24" font-size="12" fill="#6f7d7b">双缝</text>' +
        '<text x="200" y="90" font-size="12" fill="#2a6d84">屏</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">Δx=Lλ/d，条纹等间距</text>' +
        '</svg>';
    },
    "thin-film": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="薄膜前后表面反射光叠加产生干涉">' +
        '<path d="M60 70 H280" stroke="#8ed1e8" stroke-width="3"/>' +
        '<path d="M60 110 H280" stroke="#8ed1e8" stroke-width="3"/>' +
        '<path d="M100 30 L140 70 L140 110 L180 150" stroke="#ff9b71" stroke-width="2"/>' +
        '<path d="M140 70 L200 30" stroke="#ff9b71" stroke-width="2"/>' +
        '<path d="M140 110 L200 150" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="200" y="54" font-size="12" fill="#b45f3a">反射 1</text>' +
        '<text x="200" y="140" font-size="12" fill="#2a6d84">反射 2</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">前后表面反射光叠加，形成薄膜干涉</text>' +
        '</svg>';
    },
    "diffraction-single": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="单缝衍射，中央亮纹最宽最亮">' +
        '<path d="M90 30 V78 M90 102 V150" stroke="#2f3a3a" stroke-width="4"/>' +
        '<path d="M90 90 Q180 40 300 40 M90 90 Q180 90 300 90 M90 90 Q180 140 300 140" fill="none" stroke="#8ed1e8" stroke-width="3"/>' +
        '<path d="M300 70 H316 M300 84 H316 M300 96 H316 M300 110 H316" stroke="#ff9b71" stroke-width="4"/>' +
        '<text x="60" y="24" font-size="12" fill="#6f7d7b">单缝</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">中央亮纹最宽最亮，两侧不等间距</text>' +
        '</svg>';
    },
    polarization: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="光通过偏振片，只有特定方向振动通过">' +
        '<path d="M40 90 H120" stroke="#ff9b71" stroke-width="3"/>' +
        '<rect x="120" y="40" width="20" height="100" rx="4" fill="#e3f5fb" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M140 90 H220" stroke="#ff9b71" stroke-width="3"/>' +
        '<rect x="220" y="40" width="20" height="100" rx="4" fill="#e3f5fb" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M240 90 H300" stroke="#ff9b71" stroke-width="3"/>' +
        '<text x="116" y="32" font-size="11" fill="#6f7d7b">偏振片</text>' +
        '<text x="216" y="32" font-size="11" fill="#6f7d7b">偏振片</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">偏振说明光是横波</text>' +
        '</svg>';
    },
    laser: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="激光器发出平行、相干的光束">' +
        '<rect x="50" y="70" width="70" height="40" rx="8" fill="#fff1c9" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="85" y="95" font-size="12" text-anchor="middle" fill="#2f3a3a">激光器</text>' +
        '<path d="M120 90 H300" stroke="#ff9b71" stroke-width="4"/>' +
        '<path d="M120 82 H300" stroke="#ff9b71" stroke-width="2"/>' +
        '<path d="M120 98 H300" stroke="#ff9b71" stroke-width="2"/>' +
        '<text x="220" y="72" font-size="12" fill="#b45f3a">平行、相干、高亮</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">激光方向性好，能量集中</text>' +
        '</svg>';
    },
    "ampere-force": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="通电导线在磁场中受安培力">' +
        '<defs>' +
        '<marker id="arrow-af-i" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#8ed1e8"/></marker>' +
        '<marker id="arrow-af-f" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#ff9b71"/></marker>' +
        '</defs>' +
        '<path d="M50 90 H290" stroke="#2f3a3a" stroke-width="4"/>' +
        '<path d="M170 120 H170" stroke="#8ed1e8" stroke-width="3"/>' +
        '<path d="M120 90 H220" stroke="#8ed1e8" stroke-width="3" marker-end="url(#arrow-af-i)"/>' +
        '<path d="M170 90 V40" stroke="#ff9b71" stroke-width="4" marker-end="url(#arrow-af-f)"/>' +
        '<text x="226" y="84" font-size="12" fill="#2a6d84">I</text>' +
        '<text x="180" y="52" font-size="12" fill="#b45f3a">F</text>' +
        '<text x="24" y="170" font-size="12" fill="#2a6d84">F=BIL，方向用左手定则</text>' +
        '</svg>';
    },
    "left-hand": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="左手定则判断安培力方向">' +
        '<defs><marker id="arrow-lh" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#ff9b71"/></marker></defs>' +
        '<rect x="30" y="46" width="280" height="88" rx="14" fill="#fff" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="60" y="76" font-size="12" fill="#6f7d7b">磁感线穿入手心</text>' +
        '<path d="M90 110 H210" stroke="#8ed1e8" stroke-width="3"/>' +
        '<text x="146" y="130" font-size="12" fill="#2a6d84">四指：电流 I</text>' +
        '<path d="M240 100 V54" stroke="#ff9b71" stroke-width="4" marker-end="url(#arrow-lh)"/>' +
        '<text x="250" y="80" font-size="12" fill="#b45f3a">拇指：F</text>' +
        '<text x="24" y="170" font-size="12" fill="#2a6d84">左手定则：磁线穿心，四指电流，拇指受力</text>' +
        '</svg>';
    },
    lorentz: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="运动电荷在磁场中受洛伦兹力">' +
        '<defs><marker id="arrow-lz-v" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#8ed1e8"/></marker>' +
        '<marker id="arrow-lz-f" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#ff9b71"/></marker></defs>' +
        '<rect x="40" y="36" width="260" height="108" rx="14" fill="#e3f5fb" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="60" y="60" font-size="12" fill="#6f7d7b">B 垂直纸面向里</text>' +
        '<circle cx="150" cy="96" r="10" fill="#ff9b71" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M160 96 H230" stroke="#8ed1e8" stroke-width="3" marker-end="url(#arrow-lz-v)"/>' +
        '<path d="M150 86 V40" stroke="#ff9b71" stroke-width="3" marker-end="url(#arrow-lz-f)"/>' +
        '<text x="238" y="90" font-size="12" fill="#2a6d84">v</text>' +
        '<text x="158" y="50" font-size="12" fill="#b45f3a">F</text>' +
        '<text x="24" y="172" font-size="12" fill="#2a6d84">F=qvB，洛伦兹力垂直于 v 和 B</text>' +
        '</svg>';
    },
    "circular-motion": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="带电粒子在匀强磁场中做匀速圆周运动">' +
        '<rect x="40" y="30" width="260" height="120" rx="14" fill="#e3f5fb" stroke="#2f3a3a" stroke-width="3"/>' +
        '<circle cx="170" cy="90" r="46" fill="none" stroke="#ff9b71" stroke-width="4"/>' +
        '<circle cx="216" cy="90" r="8" fill="#ff9b71" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M170 90 H216" stroke="#2f3a3a" stroke-width="2" stroke-dasharray="5 5"/>' +
        '<text x="188" y="84" font-size="12" fill="#6f7d7b">r</text>' +
        '<text x="24" y="170" font-size="12" fill="#2a6d84">r=mv/(qB)，T=2πm/(qB)</text>' +
        '</svg>';
    },
    "mass-spectrometer": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="质谱仪先加速再在磁场中偏转">' +
        '<path d="M30 70 H120" stroke="#2f3a3a" stroke-width="3"/>' +
        '<rect x="120" y="40" width="20" height="60" rx="4" fill="#fff1c9" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M140 70 H190" stroke="#8ed1e8" stroke-width="3"/>' +
        '<path d="M190 70 Q250 40 280 90" fill="none" stroke="#ff9b71" stroke-width="3"/>' +
        '<rect x="250" y="90" width="50" height="50" rx="8" fill="#e3f5fb" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="100" y="60" font-size="11" fill="#6f7d7b">加速电场</text>' +
        '<text x="250" y="82" font-size="11" fill="#2a6d84">磁场</text>' +
        '<text x="24" y="170" font-size="12" fill="#2a6d84">qU=½mv²，r=mv/(qB)</text>' +
        '</svg>';
    },
    cyclotron: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="回旋加速器的两个 D 形盒和螺旋轨迹">' +
        '<path d="M80 40 A50 50 0 0 0 80 140 Z" fill="#e3f5fb" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M180 40 A50 50 0 0 1 180 140 Z" fill="#e3f5fb" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M130 90 Q150 60 170 90 Q190 120 210 90 Q230 60 250 90" fill="none" stroke="#ff9b71" stroke-width="3"/>' +
        '<text x="100" y="92" font-size="12" fill="#2f3a3a">D1</text>' +
        '<text x="180" y="92" font-size="12" fill="#2f3a3a">D2</text>' +
        '<text x="24" y="170" font-size="12" fill="#2a6d84">磁场拐弯，交变电场加速</text>' +
        '</svg>';
    },
    "right-hand": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="右手定则判断导体棒切割的感应电流方向">' +
        '<defs><marker id="arrow-rh-v" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#8ed1e8"/></marker>' +
        '<marker id="arrow-rh-i" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#ff9b71"/></marker></defs>' +
        '<rect x="40" y="36" width="260" height="108" rx="14" fill="#e3f5fb" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M120 50 V130" stroke="#2f3a3a" stroke-width="6"/>' +
        '<path d="M120 90 H220" stroke="#8ed1e8" stroke-width="3" marker-end="url(#arrow-rh-v)"/>' +
        '<path d="M120 60 V120" stroke="#ff9b71" stroke-width="3" marker-end="url(#arrow-rh-i)"/>' +
        '<text x="228" y="84" font-size="12" fill="#2a6d84">v</text>' +
        '<text x="132" y="58" font-size="12" fill="#b45f3a">I</text>' +
        '<text x="24" y="170" font-size="12" fill="#2a6d84">右手：磁线穿心，拇指 v，四指 I</text>' +
        '</svg>';
    },
    "rod-cut": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="导体棒在导轨上切割磁感线">' +
        '<defs><marker id="arrow-rc-v" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#8ed1e8"/></marker></defs>' +
        '<path d="M50 60 H290 M50 120 H290" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M160 52 V128" stroke="#ff9b71" stroke-width="5"/>' +
        '<path d="M170 90 H260" stroke="#8ed1e8" stroke-width="3" marker-end="url(#arrow-rc-v)"/>' +
        '<text x="168" y="44" font-size="12" fill="#b45f3a">导体棒</text>' +
        '<text x="220" y="80" font-size="12" fill="#2a6d84">v</text>' +
        '<text x="24" y="170" font-size="12" fill="#2a6d84">E=BLv，L 是有效长度</text>' +
        '</svg>';
    },
    eddy: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="块状导体中的涡流">' +
        '<rect x="100" y="50" width="140" height="80" rx="10" fill="#fff1c9" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M140 70 Q180 60 200 90 Q180 120 140 110 Q110 90 140 70" fill="none" stroke="#ff9b71" stroke-width="3"/>' +
        '<path d="M160 82 Q180 76 190 90 Q180 104 160 98" fill="none" stroke="#ff9b71" stroke-width="2"/>' +
        '<text x="24" y="170" font-size="12" fill="#2a6d84">变化磁场中的涡旋感应电流会发热</text>' +
        '</svg>';
    },
    damping: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="电磁阻尼使磁场中的摆片迅速停下">' +
        '<path d="M170 24 V50" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M170 50 L220 110" stroke="#2f3a3a" stroke-width="3"/>' +
        '<rect x="210" y="108" width="24" height="34" rx="4" fill="#ff9b71" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M250 90 H300 M250 130 H300" stroke="#8ed1e8" stroke-width="3"/>' +
        '<text x="24" y="170" font-size="12" fill="#2a6d84">感应电流受安培力，阻碍摆片运动</text>' +
        '</svg>';
    },
    driving: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="旋转磁场带动金属盘转动">' +
        '<circle cx="170" cy="90" r="36" fill="#fff1c9" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M170 54 V126" stroke="#ff9b71" stroke-width="3"/>' +
        '<path d="M134 90 H206" stroke="#ff9b71" stroke-width="3"/>' +
        '<circle cx="170" cy="90" r="58" fill="none" stroke="#8ed1e8" stroke-width="3" stroke-dasharray="6 5"/>' +
        '<path d="M228 90 L260 60" stroke="#8ed1e8" stroke-width="3"/>' +
        '<text x="24" y="170" font-size="12" fill="#2a6d84">变化磁场带动导体盘转动</text>' +
        '</svg>';
    },
    mutual: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="两个线圈之间的互感">' +
        '<path d="M70 50 V130 M110 50 V130 M130 50 V130 M170 50 V130" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M200 50 V130 M220 50 V130 M240 50 V130 M280 50 V130" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M90 90 H190" stroke="#ff9b71" stroke-width="2" stroke-dasharray="5 5"/>' +
        '<text x="90" y="40" font-size="12" fill="#6f7d7b">线圈 1</text>' +
        '<text x="220" y="40" font-size="12" fill="#6f7d7b">线圈 2</text>' +
        '<text x="24" y="170" font-size="12" fill="#2a6d84">一个线圈电流变化，另一个线圈产生感应电动势</text>' +
        '</svg>';
    },
    "self-induction": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="线圈自感现象，灯泡逐渐变亮或闪亮后熄灭">' +
        '<path d="M40 50 V140 H300 V50 H40" fill="none" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M90 50 V90 M110 50 V90 M130 50 V90 M150 50 V90" stroke="#ff9b71" stroke-width="3"/>' +
        '<circle cx="220" cy="50" r="16" fill="#ffd166" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="220" y="55" font-size="11" text-anchor="middle" fill="#2f3a3a">L</text>' +
        '<text x="80" y="26" font-size="11" fill="#6f7d7b">线圈</text>' +
        '<text x="24" y="170" font-size="12" fill="#2a6d84">自感电动势阻碍电流变化</text>' +
        '</svg>';
    },
    "ac-wave": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="正弦交流电的波形，峰值和有效值">' +
        '<path d="M40 24 V150 H318" fill="none" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M60 90 Q95 30 130 90 T200 90 T270 90" fill="none" stroke="#ff9b71" stroke-width="4"/>' +
        '<path d="M60 48 H130" stroke="#8ed1e8" stroke-width="2" stroke-dasharray="5 5"/>' +
        '<text x="26" y="52" font-size="12" fill="#6f7d7b">峰值</text>' +
        '<text x="128" y="166" font-size="12" fill="#6f7d7b">T</text>' +
        '<text x="24" y="176" font-size="12" fill="#2a6d84">正弦交流电，有效值=峰值/√2</text>' +
        '</svg>';
    },
    "ac-generator": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="线圈在磁场中转动产生交流电">' +
        '<rect x="60" y="36" width="30" height="108" fill="#8ed1e8" stroke="#2f3a3a" stroke-width="2"/>' +
        '<rect x="250" y="36" width="30" height="108" fill="#ff9b71" stroke="#2f3a3a" stroke-width="2"/>' +
        '<rect x="140" y="60" width="60" height="60" rx="6" fill="#fff" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M170 60 V120" stroke="#2f3a3a" stroke-width="2" stroke-dasharray="5 5"/>' +
        '<text x="76" y="92" font-size="12" fill="#2f3a3a">N</text>' +
        '<text x="266" y="92" font-size="12" fill="#2f3a3a">S</text>' +
        '<text x="140" y="150" font-size="12" fill="#6f7d7b">线圈转动</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">线圈在磁场中匀速转动，产生正弦交流电</text>' +
        '</svg>';
    },
    transformer: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="变压器由原线圈、副线圈和铁芯组成">' +
        '<rect x="120" y="36" width="100" height="108" rx="10" fill="#fff1c9" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M90 50 V130 M110 50 V130" stroke="#ff9b71" stroke-width="3"/>' +
        '<path d="M230 50 V130 M250 50 V130" stroke="#8ed1e8" stroke-width="3"/>' +
        '<text x="80" y="36" font-size="11" fill="#6f7d7b">原线圈</text>' +
        '<text x="230" y="36" font-size="11" fill="#6f7d7b">副线圈</text>' +
        '<text x="150" y="94" font-size="12" fill="#2f3a3a">铁芯</text>' +
        '<text x="24" y="170" font-size="12" fill="#2a6d84">U1/U2=n1/n2，I1/I2=n2/n1</text>' +
        '</svg>';
    },
    transmission: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="远距离高压输电，升压后降压使用">' +
        '<rect x="30" y="60" width="50" height="50" rx="6" fill="#fff" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="55" y="90" font-size="11" text-anchor="middle" fill="#2f3a3a">电厂</text>' +
        '<rect x="130" y="60" width="50" height="50" rx="6" fill="#fff1c9" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="155" y="90" font-size="11" text-anchor="middle" fill="#2f3a3a">升压</text>' +
        '<rect x="250" y="60" width="50" height="50" rx="6" fill="#e3f5fb" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="275" y="90" font-size="11" text-anchor="middle" fill="#2f3a3a">降压</text>' +
        '<path d="M80 84 H130 M180 84 H250" stroke="#ff9b71" stroke-width="3"/>' +
        '<text x="24" y="160" font-size="12" fill="#2a6d84">高压送电，减小电流和线路损耗</text>' +
        '</svg>';
    },
    "lc-circuit": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="LC 振荡电路由电容和线圈组成">' +
        '<path d="M70 50 V130 H270 V50 H70" fill="none" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M120 50 V80 M140 50 V80" stroke="#2f3a3a" stroke-width="4"/>' +
        '<path d="M120 100 V130 M140 100 V130" stroke="#2f3a3a" stroke-width="4"/>' +
        '<path d="M200 50 q-12 10 0 20 q12 10 0 20 q-12 10 0 20 q12 10 0 20" fill="none" stroke="#ff9b71" stroke-width="3"/>' +
        '<text x="116" y="40" font-size="12" fill="#6f7d7b">C</text>' +
        '<text x="210" y="40" font-size="12" fill="#b45f3a">L</text>' +
        '<text x="24" y="170" font-size="12" fill="#2a6d84">电场能和磁场能来回转化</text>' +
        '</svg>';
    },
    "oscillation-graph": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="LC 振荡中电荷和电流周期性变化">' +
        '<path d="M40 24 V150 H318" fill="none" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M60 90 Q95 30 130 90 T200 90 T270 90" fill="none" stroke="#ff9b71" stroke-width="3"/>' +
        '<path d="M60 90 Q95 150 130 90 T200 90 T270 90" fill="none" stroke="#8ed1e8" stroke-width="3"/>' +
        '<text x="80" y="30" font-size="12" fill="#b45f3a">电荷</text>' +
        '<text x="80" y="160" font-size="12" fill="#2a6d84">电流</text>' +
        '<text x="24" y="176" font-size="12" fill="#2a6d84">电荷最大时电流为零，电流最大时电荷为零</text>' +
        '</svg>';
    },
    "radio-tx": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="无线电波的发射，信号调制到高频载波上">' +
        '<path d="M70 140 V50 M60 140 H80" stroke="#2f3a3a" stroke-width="4"/>' +
        '<path d="M70 50 q-30 -20 -60 0 M70 50 q30 -20 60 0 M70 50 q-50 -40 -100 0 M70 50 q50 -40 100 0" fill="none" stroke="#ff9b71" stroke-width="2"/>' +
        '<rect x="160" y="70" width="80" height="40" rx="8" fill="#fff1c9" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="200" y="95" font-size="12" text-anchor="middle" fill="#2f3a3a">调制</text>' +
        '<path d="M100 90 H160" stroke="#8ed1e8" stroke-width="3"/>' +
        '<text x="24" y="170" font-size="12" fill="#2a6d84">声音信号加载到高频载波上发射</text>' +
        '</svg>';
    },
    "radio-rx": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="无线电波的接收，调谐选台并检波">' +
        '<path d="M90 140 V60 M80 140 H100" stroke="#2f3a3a" stroke-width="4"/>' +
        '<path d="M90 60 q-30 -20 -60 0 M90 60 q30 -20 60 0" fill="none" stroke="#8ed1e8" stroke-width="2"/>' +
        '<rect x="160" y="80" width="110" height="50" rx="10" fill="#fff" stroke="#2f3a3a" stroke-width="3"/>' +
        '<circle cx="190" cy="105" r="12" fill="#ffd166" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="220" y="110" font-size="12" fill="#2f3a3a">收音机</text>' +
        '<path d="M120 100 H160" stroke="#8ed1e8" stroke-width="3"/>' +
        '<text x="24" y="170" font-size="12" fill="#2a6d84">调谐选频率，检波取信号</text>' +
        '</svg>';
    },
    spectrum: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="电磁波谱从无线电波到伽马射线">' +
        '<rect x="30" y="60" width="280" height="40" rx="8" fill="#fff" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M30 60 H90 V100 H30Z" fill="#8ed1e8"/>' +
        '<path d="M90 60 H140 V100 H90Z" fill="#8fd3b0"/>' +
        '<path d="M140 60 H190 V100 H140Z" fill="#ffd166"/>' +
        '<path d="M190 60 H235 V100 H190Z" fill="#ff9b71"/>' +
        '<path d="M235 60 H275 V100 H235Z" fill="#c7b8ea"/>' +
        '<path d="M275 60 H310 V100 H275Z" fill="#e8ddc9"/>' +
        '<text x="36" y="126" font-size="10" fill="#6f7d7b">无线电</text>' +
        '<text x="96" y="126" font-size="10" fill="#6f7d7b">红外</text>' +
        '<text x="146" y="126" font-size="10" fill="#6f7d7b">可见光</text>' +
        '<text x="196" y="126" font-size="10" fill="#6f7d7b">紫外</text>' +
        '<text x="238" y="126" font-size="10" fill="#6f7d7b">X</text>' +
        '<text x="280" y="126" font-size="10" fill="#6f7d7b">γ</text>' +
        '<text x="24" y="166" font-size="12" fill="#2a6d84">频率从左到右越来越高，波长越来越短</text>' +
        '</svg>';
    },
    "sensor-basic": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="传感器把非电学量转换成电学量">' +
        '<rect x="70" y="56" width="70" height="60" rx="10" fill="#e2f6ea" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="105" y="82" font-size="12" text-anchor="middle" fill="#2f3a3a">敏感</text>' +
        '<text x="105" y="100" font-size="12" text-anchor="middle" fill="#2f3a3a">元件</text>' +
        '<rect x="180" y="56" width="70" height="60" rx="10" fill="#fff1c9" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="215" y="82" font-size="12" text-anchor="middle" fill="#2f3a3a">转换</text>' +
        '<text x="215" y="100" font-size="12" text-anchor="middle" fill="#2f3a3a">元件</text>' +
        '<path d="M140 86 H180" stroke="#ff9b71" stroke-width="3"/>' +
        '<path d="M30 86 H70" stroke="#8ed1e8" stroke-width="3"/>' +
        '<path d="M250 86 H310" stroke="#ff9b71" stroke-width="3"/>' +
        '<text x="24" y="70" font-size="11" fill="#2a6d84">非电学量</text>' +
        '<text x="258" y="70" font-size="11" fill="#b45f3a">电信号</text>' +
        '<text x="24" y="170" font-size="12" fill="#2a6d84">传感器：感受被测量，输出电信号</text>' +
        '</svg>';
    },
    photoresistor: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="光敏电阻，光照越强电阻越小">' +
        '<rect x="110" y="60" width="120" height="60" rx="10" fill="#fff1c9" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M130 75 H210 M130 90 H210 M130 105 H210" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M60 40 L100 70 M60 70 L100 90 M60 100 L100 110" stroke="#ff9b71" stroke-width="2"/>' +
        '<text x="140" y="140" font-size="12" fill="#2f3a3a">光敏电阻 R↓</text>' +
        '<text x="24" y="170" font-size="12" fill="#2a6d84">光照越强，电阻越小</text>' +
        '</svg>';
    },
    thermistor: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="热敏电阻，NTC 温度升高电阻减小">' +
        '<path d="M80 30 V130" stroke="#2f3a3a" stroke-width="3"/>' +
        '<circle cx="80" cy="136" r="10" fill="#ff9b71" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M80 60 H140" stroke="#ff9b71" stroke-width="3"/>' +
        '<text x="146" y="64" font-size="12" fill="#b45f3a">T↑</text>' +
        '<path d="M180 130 Q210 90 240 60" fill="none" stroke="#8ed1e8" stroke-width="3"/>' +
        '<text x="190" y="150" font-size="11" fill="#2a6d84">NTC：R↓</text>' +
        '<text x="24" y="170" font-size="12" fill="#2a6d84">温度升高，NTC 电阻减小，PTC 电阻增大</text>' +
        '</svg>';
    },
    hall: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="霍尔元件，磁场和电流垂直，两侧产生霍尔电压">' +
        '<rect x="100" y="50" width="140" height="80" rx="8" fill="#e3f5fb" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M120 90 H220" stroke="#8ed1e8" stroke-width="3"/>' +
        '<path d="M170 40 V160" stroke="#ff9b71" stroke-width="3"/>' +
        '<text x="232" y="86" font-size="12" fill="#2a6d84">I</text>' +
        '<text x="184" y="46" font-size="12" fill="#b45f3a">B</text>' +
        '<text x="100" y="146" font-size="12" fill="#2f3a3a">U_H</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">U_H=kIB/d</text>' +
        '</svg>';
    },
    "capacitive-sensor": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="电容式传感器，极板间距变化引起电容变化">' +
        '<path d="M110 40 V140 M200 40 V140" stroke="#2f3a3a" stroke-width="5"/>' +
        '<path d="M200 90 H280" stroke="#ff9b71" stroke-width="3"/>' +
        '<text x="236" y="80" font-size="12" fill="#b45f3a">位移</text>' +
        '<text x="146" y="94" font-size="12" fill="#6f7d7b">d</text>' +
        '<text x="24" y="170" font-size="12" fill="#2a6d84">间距 d 变化，电容 C 变化</text>' +
        '</svg>';
    },
    "force-sensor": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="力传感器把压力转换成电信号">' +
        '<rect x="100" y="90" width="140" height="40" rx="8" fill="#fff1c9" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M170 30 V86" stroke="#ff9b71" stroke-width="4"/>' +
        '<text x="180" y="56" font-size="12" fill="#b45f3a">F</text>' +
        '<path d="M240 110 H300" stroke="#8ed1e8" stroke-width="3"/>' +
        '<text x="246" y="100" font-size="11" fill="#2a6d84">电信号</text>' +
        '<text x="24" y="170" font-size="12" fill="#2a6d84">受力形变，电阻变化，输出电信号</text>' +
        '</svg>';
    },
    "auto-control": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="自动控制装置由传感器、控制器和执行器组成">' +
        '<rect x="40" y="64" width="70" height="46" rx="8" fill="#e2f6ea" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="75" y="92" font-size="12" text-anchor="middle" fill="#2f3a3a">传感器</text>' +
        '<rect x="135" y="64" width="70" height="46" rx="8" fill="#fff1c9" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="170" y="92" font-size="12" text-anchor="middle" fill="#2f3a3a">控制器</text>' +
        '<rect x="230" y="64" width="70" height="46" rx="8" fill="#e3f5fb" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="265" y="92" font-size="12" text-anchor="middle" fill="#2f3a3a">执行器</text>' +
        '<path d="M110 87 H135 M205 87 H230" stroke="#ff9b71" stroke-width="3"/>' +
        '<text x="24" y="170" font-size="12" fill="#2a6d84">传感器采集，控制器判断，执行器动作</text>' +
        '</svg>';
    },
    "molecule-basic": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="物体由大量分子组成，分子之间有间隙">' +
        '<rect x="26" y="24" width="288" height="118" rx="18" fill="#fff9ef" stroke="#2f3a3a" stroke-width="4"/>' +
        '<circle cx="62" cy="56" r="7" fill="#ff9b71" stroke="#2f3a3a" stroke-width="2"/>' +
        '<circle cx="100" cy="82" r="6" fill="#8ed1e8" stroke="#2f3a3a" stroke-width="2"/>' +
        '<circle cx="136" cy="52" r="8" fill="#8fd3b0" stroke="#2f3a3a" stroke-width="2"/>' +
        '<circle cx="170" cy="86" r="6" fill="#ffd166" stroke="#2f3a3a" stroke-width="2"/>' +
        '<circle cx="206" cy="54" r="7" fill="#c9b6e4" stroke="#2f3a3a" stroke-width="2"/>' +
        '<circle cx="244" cy="80" r="6" fill="#ff9b71" stroke="#2f3a3a" stroke-width="2"/>' +
        '<circle cx="282" cy="54" r="8" fill="#8ed1e8" stroke="#2f3a3a" stroke-width="2"/>' +
        '<circle cx="70" cy="112" r="6" fill="#ffd166" stroke="#2f3a3a" stroke-width="2"/>' +
        '<circle cx="110" cy="118" r="8" fill="#c9b6e4" stroke="#2f3a3a" stroke-width="2"/>' +
        '<circle cx="152" cy="116" r="6" fill="#ff9b71" stroke="#2f3a3a" stroke-width="2"/>' +
        '<circle cx="196" cy="120" r="7" fill="#8fd3b0" stroke="#2f3a3a" stroke-width="2"/>' +
        '<circle cx="238" cy="114" r="6" fill="#8ed1e8" stroke="#2f3a3a" stroke-width="2"/>' +
        '<circle cx="280" cy="120" r="7" fill="#ffd166" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="26" y="168" font-size="12" fill="#2a6d84">物体由大量分子组成，分子之间还有空隙</text>' +
        '</svg>';
    },
    "molecule-size": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="分子直径约十的负十次方米">' +
        '<circle cx="64" cy="76" r="30" fill="#e3f5fb" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="64" y="82" font-size="12" text-anchor="middle" fill="#2f3a3a">水珠</text>' +
        '<path d="M102 76 H156" stroke="#6f7d7b" stroke-width="3" stroke-dasharray="6 5"/>' +
        '<path d="M156 70 l8 6 l-8 6 z" fill="#6f7d7b"/>' +
        '<circle cx="216" cy="76" r="16" fill="#ff9b71" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="216" y="112" font-size="12" text-anchor="middle" fill="#b45f3a">1 个分子</text>' +
        '<path d="M176 44 H262" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M176 38 V50 M262 38 V50" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="182" y="34" font-size="12" fill="#2a6d84">约 10⁻¹⁰ m</text>' +
        '<text x="26" y="166" font-size="12" fill="#2a6d84">多数分子直径约 0.1 nm，光学显微镜看不到</text>' +
        '</svg>';
    },
    "oil-film": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="单分子油膜厚度等于分子直径">' +
        '<rect x="34" y="34" width="272" height="90" rx="14" fill="#eaf8fd" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M34 104 H306" stroke="#8ed1e8" stroke-width="3"/>' +
        '<circle cx="150" cy="96" r="7" fill="#ff9b71" stroke="#2f3a3a" stroke-width="2"/>' +
        '<circle cx="170" cy="96" r="7" fill="#ff9b71" stroke="#2f3a3a" stroke-width="2"/>' +
        '<circle cx="190" cy="96" r="7" fill="#ff9b71" stroke="#2f3a3a" stroke-width="2"/>' +
        '<circle cx="210" cy="96" r="7" fill="#ff9b71" stroke="#2f3a3a" stroke-width="2"/>' +
        '<circle cx="230" cy="96" r="7" fill="#ff9b71" stroke="#2f3a3a" stroke-width="2"/>' +
        '<circle cx="250" cy="96" r="7" fill="#ff9b71" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M148 104 V80 H252 V104" fill="none" stroke="#2f3a3a" stroke-width="2" stroke-dasharray="4 4"/>' +
        '<path d="M286 80 V104" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M280 80 H292 M280 104 H292" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="296" y="96" font-size="13" fill="#2f3a3a">d</text>' +
        '<text x="178" y="72" font-size="12" fill="#2a6d84">单分子层</text>' +
        '<text x="34" y="148" font-size="12" fill="#2a6d84">S：油膜面积（方格法）</text>' +
        '<text x="34" y="170" font-size="12" fill="#b45f3a">d = V / S，油膜厚度就是分子直径</text>' +
        '</svg>';
    },
    "avogadro-bridge": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="阿伏加德罗常数连接宏观量和微观量">' +
        '<rect x="20" y="56" width="112" height="60" rx="12" fill="#fff1c9" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="76" y="80" font-size="12" text-anchor="middle" fill="#2f3a3a">1 mol 水</text>' +
        '<text x="76" y="100" font-size="12" text-anchor="middle" fill="#6f7d7b">18 g（宏观）</text>' +
        '<rect x="208" y="56" width="112" height="60" rx="12" fill="#e3f5fb" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="264" y="80" font-size="12" text-anchor="middle" fill="#2f3a3a">6.02×10²³ 个</text>' +
        '<text x="264" y="100" font-size="12" text-anchor="middle" fill="#6f7d7b">分子（微观）</text>' +
        '<path d="M132 74 Q170 40 208 74" fill="none" stroke="#ff9b71" stroke-width="3" stroke-dasharray="6 5"/>' +
        '<text x="160" y="42" font-size="13" fill="#b45f3a">NA</text>' +
        '<text x="20" y="150" font-size="12" fill="#2a6d84">NA 把摩尔、质量这些宏观量</text>' +
        '<text x="20" y="170" font-size="12" fill="#2a6d84">和分子个数、分子大小连起来</text>' +
        '</svg>';
    },
    diffusion: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="酱油分子扩散进入蛋清">' +
        '<rect x="70" y="30" width="200" height="112" rx="16" fill="#fff7ea" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M70 62 H270" stroke="#e8ddc9" stroke-width="3"/>' +
        '<circle cx="170" cy="46" r="9" fill="#8a5a00" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="186" y="50" font-size="11" fill="#8a5a00">酱油</text>' +
        '<circle cx="130" cy="84" r="4" fill="#8a5a00" opacity="0.85"/>' +
        '<circle cx="170" cy="94" r="4" fill="#8a5a00" opacity="0.75"/>' +
        '<circle cx="210" cy="82" r="4" fill="#8a5a00" opacity="0.7"/>' +
        '<circle cx="150" cy="112" r="4" fill="#8a5a00" opacity="0.55"/>' +
        '<circle cx="196" cy="118" r="4" fill="#8a5a00" opacity="0.5"/>' +
        '<circle cx="242" cy="104" r="4" fill="#8a5a00" opacity="0.45"/>' +
        '<circle cx="112" cy="122" r="4" fill="#8a5a00" opacity="0.35"/>' +
        '<text x="70" y="166" font-size="12" fill="#2a6d84">不是对流，是分子无规则运动的结果</text>' +
        '</svg>';
    },
    brownian: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="悬浮微粒的布朗运动轨迹无规则">' +
        '<path d="M48 126 L82 72 L112 116 L146 60 L180 104 L212 52 L248 100 L292 62" fill="none" stroke="#ff9b71" stroke-width="3" stroke-linejoin="round"/>' +
        '<circle cx="48" cy="126" r="5" fill="#2f3a3a"/>' +
        '<circle cx="292" cy="62" r="9" fill="#8fd3b0" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="258" y="44" font-size="12" fill="#2a6d84">微粒</text>' +
        '<path d="M232 118 L258 92" stroke="#6f7d7b" stroke-width="2"/>' +
        '<path d="M258 100 l-2 -10 l10 2 z" fill="#6f7d7b"/>' +
        '<path d="M306 96 L282 82" stroke="#6f7d7b" stroke-width="2"/>' +
        '<path d="M288 92 l-8 -8 l10 -2 z" fill="#6f7d7b"/>' +
        '<text x="26" y="166" font-size="12" fill="#2a6d84">液体分子从各方向撞击，微粒走得不规则</text>' +
        '</svg>';
    },
    "thermal-motion": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="温度越高分子热运动越剧烈">' +
        '<path d="M44 58 H170 V120 Q170 140 150 140 H64 Q44 140 44 120 Z" fill="#eaf8fd" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M50 96 H164" stroke="#8ed1e8" stroke-width="3"/>' +
        '<circle cx="76" cy="108" r="6" fill="#ff9b71" stroke="#2f3a3a" stroke-width="2"/>' +
        '<circle cx="112" cy="120" r="6" fill="#8fd3b0" stroke="#2f3a3a" stroke-width="2"/>' +
        '<circle cx="146" cy="106" r="6" fill="#ffd166" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M88 100 l12 -10 M126 112 l12 -10 M158 98 l10 -8" stroke="#6f7d7b" stroke-width="2"/>' +
        '<rect x="228" y="28" width="18" height="104" rx="9" fill="#fff" stroke="#2f3a3a" stroke-width="3"/>' +
        '<circle cx="237" cy="136" r="13" fill="#ff9b71" stroke="#2f3a3a" stroke-width="3"/>' +
        '<rect x="233" y="70" width="8" height="58" fill="#ff9b71"/>' +
        '<text x="256" y="60" font-size="12" fill="#b45f3a">温度↑</text>' +
        '<text x="256" y="82" font-size="12" fill="#b45f3a">运动更剧烈</text>' +
        '<text x="26" y="168" font-size="12" fill="#2a6d84">分子永不停息的无规则运动叫热运动</text>' +
        '</svg>';
    },
    "molecule-force": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="分子间引力和斥力同时存在，r0处平衡">' +
        '<defs><marker id="mf-in" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill="#2a6d84"/></marker>' +
        '<marker id="mf-out" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill="#b45f3a"/></marker></defs>' +
        '<circle cx="112" cy="86" r="24" fill="#8ed1e8" stroke="#2f3a3a" stroke-width="3"/>' +
        '<circle cx="228" cy="86" r="24" fill="#ff9b71" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M144 60 H196" stroke="#2a6d84" stroke-width="3" marker-end="url(#mf-in)"/>' +
        '<path d="M196 112 H144" stroke="#2a6d84" stroke-width="3" marker-end="url(#mf-in)"/>' +
        '<text x="152" y="50" font-size="12" fill="#2a6d84">引力</text>' +
        '<text x="152" y="132" font-size="12" fill="#b45f3a">斥力</text>' +
        '<path d="M136 152 H204" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M136 146 V158 M204 146 V158" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="160" y="174" font-size="12" fill="#2f3a3a">r0</text>' +
        '<text x="26" y="30" font-size="12" fill="#2a6d84">r0 处：引力 = 斥力，合力为 0</text>' +
        '</svg>';
    },
    "force-curve": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="分子力随距离变化，r0处为零，近斥远引">' +
        '<path d="M50 20 V150 H312" fill="none" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M70 34 C112 46, 138 88, 150 108 C166 130, 182 146, 206 146 C246 146, 276 122, 306 112" fill="none" stroke="#ff9b71" stroke-width="4"/>' +
        '<path d="M150 20 V150" stroke="#8ed1e8" stroke-width="2" stroke-dasharray="5 5"/>' +
        '<text x="36" y="28" font-size="12" fill="#6f7d7b">F</text>' +
        '<text x="300" y="168" font-size="12" fill="#6f7d7b">r</text>' +
        '<text x="142" y="168" font-size="12" fill="#2f3a3a">r0</text>' +
        '<text x="70" y="28" font-size="12" fill="#b45f3a">斥力</text>' +
        '<text x="214" y="166" font-size="12" fill="#2a6d84">引力</text>' +
        '</svg>';
    },
    "potential-curve": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="分子势能在r0处最小">' +
        '<path d="M50 18 V150 H312" fill="none" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M62 26 C110 60, 142 100, 150 140 C158 105, 210 94, 306 94" fill="none" stroke="#8fd3b0" stroke-width="4"/>' +
        '<path d="M150 20 V150" stroke="#8ed1e8" stroke-width="2" stroke-dasharray="5 5"/>' +
        '<text x="26" y="28" font-size="12" fill="#6f7d7b">Ep</text>' +
        '<text x="300" y="168" font-size="12" fill="#6f7d7b">r</text>' +
        '<text x="142" y="168" font-size="12" fill="#2f3a3a">r0</text>' +
        '<text x="160" y="142" font-size="12" fill="#8a5a00">Ep 最小</text>' +
        '<text x="62" y="46" font-size="12" fill="#2a6d84">越近越大</text>' +
        '</svg>';
    },
    "temperature-energy": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="温度越高分子平均动能越大">' +
        '<rect x="44" y="26" width="16" height="92" rx="8" fill="#fff" stroke="#2f3a3a" stroke-width="3"/>' +
        '<circle cx="52" cy="130" r="12" fill="#ff9b71" stroke="#2f3a3a" stroke-width="3"/>' +
        '<rect x="48" y="66" width="8" height="64" fill="#ff9b71"/>' +
        '<path d="M70 84 H104" stroke="#b45f3a" stroke-width="3"/>' +
        '<path d="M104 78 l8 6 l-8 6 z" fill="#b45f3a"/>' +
        '<circle cx="146" cy="62" r="7" fill="#8ed1e8" stroke="#2f3a3a" stroke-width="2"/>' +
        '<circle cx="192" cy="98" r="7" fill="#8fd3b0" stroke="#2f3a3a" stroke-width="2"/>' +
        '<circle cx="238" cy="58" r="7" fill="#ffd166" stroke="#2f3a3a" stroke-width="2"/>' +
        '<circle cx="286" cy="96" r="7" fill="#c9b6e4" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M158 54 l14 -12 M204 90 l14 -12 M250 50 l14 -12 M298 88 l12 -10" stroke="#6f7d7b" stroke-width="2"/>' +
        '<text x="118" y="146" font-size="12" fill="#2a6d84">温度↑ ⇒ 分子平均动能↑</text>' +
        '<text x="44" y="170" font-size="12" fill="#6f7d7b">同一温度下，不同气体分子平均动能相同</text>' +
        '</svg>';
    },
    "speed-distribution": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="分子速率中间多两头少，温度升高峰值右移">' +
        '<path d="M50 20 V150 H312" fill="none" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M62 148 C105 148, 115 62, 145 62 C175 62, 190 148, 240 148" fill="none" stroke="#8ed1e8" stroke-width="4"/>' +
        '<path d="M70 148 C120 148, 150 45, 195 45 C235 45, 245 148, 300 148" fill="none" stroke="#ff9b71" stroke-width="4"/>' +
        '<text x="104" y="54" font-size="12" fill="#2a6d84">0 ℃</text>' +
        '<text x="196" y="38" font-size="12" fill="#b45f3a">100 ℃</text>' +
        '<text x="292" y="168" font-size="12" fill="#6f7d7b">速率</text>' +
        '<text x="50" y="30" font-size="12" fill="#6f7d7b">比例</text>' +
        '<text x="60" y="176" font-size="12" fill="#2a6d84">中间多、两头少，温度一高峰右跑</text>' +
        '</svg>';
    },
    "gas-pressure": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="大量气体分子撞击器壁产生压强">' +
        '<rect x="56" y="34" width="226" height="104" rx="10" fill="#eaf8fd" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M56 34 V138" stroke="#2f3a3a" stroke-width="6"/>' +
        '<text x="26" y="92" font-size="12" fill="#2a6d84">器壁</text>' +
        '<circle cx="96" cy="60" r="6" fill="#ff9b71" stroke="#2f3a3a" stroke-width="2"/>' +
        '<circle cx="140" cy="108" r="6" fill="#8fd3b0" stroke="#2f3a3a" stroke-width="2"/>' +
        '<circle cx="184" cy="66" r="6" fill="#ffd166" stroke="#2f3a3a" stroke-width="2"/>' +
        '<circle cx="228" cy="112" r="6" fill="#8ed1e8" stroke="#2f3a3a" stroke-width="2"/>' +
        '<circle cx="264" cy="58" r="6" fill="#c9b6e4" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M96 60 L62 60 M140 108 L62 108 M184 66 L62 66" stroke="#b45f3a" stroke-width="2" stroke-dasharray="4 4"/>' +
        '<path d="M70 60 l8 -4 v8 z M70 108 l8 -4 v8 z M70 66 l8 -4 v8 z" fill="#b45f3a"/>' +
        '<text x="56" y="166" font-size="12" fill="#2a6d84">大量分子不断撞击器壁，宏观上表现为压强</text>' +
        '</svg>';
    },
    "internal-energy": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="内能是所有分子动能与分子势能的总和">' +
        '<rect x="40" y="28" width="260" height="104" rx="16" fill="#fff9ef" stroke="#2f3a3a" stroke-width="3"/>' +
        '<circle cx="90" cy="62" r="8" fill="#ff9b71" stroke="#2f3a3a" stroke-width="2"/>' +
        '<circle cx="150" cy="94" r="8" fill="#8ed1e8" stroke="#2f3a3a" stroke-width="2"/>' +
        '<circle cx="212" cy="58" r="8" fill="#8fd3b0" stroke="#2f3a3a" stroke-width="2"/>' +
        '<circle cx="262" cy="98" r="8" fill="#ffd166" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M98 66 l24 22 M158 92 l46 -28 M220 64 l34 28" stroke="#c9b6e4" stroke-width="3" stroke-dasharray="3 4"/>' +
        '<text x="102" y="112" font-size="11" fill="#b45f3a">动能</text>' +
        '<text x="180" y="82" font-size="11" fill="#7a5aa0">势能</text>' +
        '<text x="40" y="158" font-size="12" fill="#2a6d84">U = ΣEk + ΣEp（对物体内所有分子求和）</text>' +
        '<text x="40" y="176" font-size="12" fill="#6f7d7b">任何物体都有内能</text>' +
        '</svg>';
    },
    "state-params": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="气体的状态参量压强体积温度">' +
        '<rect x="46" y="38" width="170" height="104" rx="16" fill="#eaf8fd" stroke="#2f3a3a" stroke-width="3"/>' +
        '<circle cx="88" cy="70" r="5" fill="#ff9b71"/><circle cx="126" cy="96" r="5" fill="#8fd3b0"/>' +
        '<circle cx="166" cy="64" r="5" fill="#ffd166"/><circle cx="102" cy="118" r="5" fill="#c9b6e4"/>' +
        '<circle cx="154" cy="116" r="5" fill="#8ed1e8"/>' +
        '<circle cx="258" cy="62" r="22" fill="#fff" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M258 62 L270 50" stroke="#ff9b71" stroke-width="3"/>' +
        '<text x="252" y="98" font-size="12" fill="#2a6d84">p</text>' +
        '<text x="74" y="58" font-size="12" fill="#2a6d84">V</text>' +
        '<text x="74" y="132" font-size="12" fill="#2a6d84">T</text>' +
        '<path d="M46 28 H216" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M46 22 V34 M216 22 V34" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="118" y="20" font-size="12" fill="#6f7d7b">体积 V</text>' +
        '<text x="34" y="172" font-size="12" fill="#2a6d84">p、V、T 三个参量描述气体状态</text>' +
        '</svg>';
    },
    "thermal-equilibrium": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="两个系统达到热平衡温度相同">' +
        '<rect x="28" y="52" width="118" height="76" rx="14" fill="#fff1c9" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="87" y="82" font-size="13" text-anchor="middle" fill="#2f3a3a">系统 A</text>' +
        '<text x="87" y="106" font-size="13" text-anchor="middle" fill="#b45f3a">T</text>' +
        '<rect x="194" y="52" width="118" height="76" rx="14" fill="#e3f5fb" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="253" y="82" font-size="13" text-anchor="middle" fill="#2f3a3a">系统 B</text>' +
        '<text x="253" y="106" font-size="13" text-anchor="middle" fill="#2a6d84">T</text>' +
        '<path d="M146 90 H194" stroke="#ff9b71" stroke-width="3" stroke-dasharray="6 5"/>' +
        '<text x="157" y="80" font-size="12" fill="#b45f3a">传热</text>' +
        '<text x="28" y="162" font-size="12" fill="#2a6d84">达到热平衡：两个系统温度相同</text>' +
        '</svg>';
    },
    "thermometer-scale": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="摄氏温度与热力学温度的换算">' +
        '<rect x="76" y="22" width="18" height="104" rx="9" fill="#fff" stroke="#2f3a3a" stroke-width="3"/>' +
        '<circle cx="85" cy="138" r="13" fill="#ff9b71" stroke="#2f3a3a" stroke-width="3"/>' +
        '<rect x="81" y="72" width="8" height="62" fill="#ff9b71"/>' +
        '<path d="M100 36 H120 M100 52 H120 M100 68 H120" stroke="#6f7d7b" stroke-width="2"/>' +
        '<text x="126" y="40" font-size="12" fill="#2a6d84">100 ℃</text>' +
        '<text x="126" y="72" font-size="12" fill="#2a6d84">0 ℃</text>' +
        '<text x="126" y="106" font-size="12" fill="#b45f3a">-273.15 ℃</text>' +
        '<text x="214" y="40" font-size="12" fill="#2a6d84">373 K</text>' +
        '<text x="214" y="72" font-size="12" fill="#2a6d84">273 K</text>' +
        '<text x="214" y="106" font-size="12" fill="#b45f3a">0 K</text>' +
        '<path d="M76 120 H260" stroke="#e8ddc9" stroke-width="3" stroke-dasharray="5 5"/>' +
        '<text x="26" y="170" font-size="12" fill="#2a6d84">T = t + 273.15 K</text>' +
        '</svg>';
    },
    "boyle-law": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="等温压缩气体，体积减小压强增大">' +
        '<rect x="40" y="58" width="180" height="64" rx="10" fill="#eaf8fd" stroke="#2f3a3a" stroke-width="3"/>' +
        '<rect x="210" y="50" width="14" height="80" rx="4" fill="#ffd166" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M268 90 H232" stroke="#ff9b71" stroke-width="4"/>' +
        '<path d="M240 84 l-10 6 l10 6 z" fill="#ff9b71"/>' +
        '<text x="252" y="76" font-size="12" fill="#b45f3a">压</text>' +
        '<circle cx="78" cy="78" r="5" fill="#ff9b71"/><circle cx="112" cy="98" r="5" fill="#8fd3b0"/>' +
        '<circle cx="146" cy="76" r="5" fill="#ffd166"/><circle cx="178" cy="100" r="5" fill="#c9b6e4"/>' +
        '<text x="64" y="140" font-size="12" fill="#2a6d84">V 变小</text>' +
        '<text x="150" y="140" font-size="12" fill="#b45f3a">p 变大</text>' +
        '<text x="40" y="170" font-size="12" fill="#2a6d84">温度不变：pV = C，p₁V₁ = p₂V₂</text>' +
        '</svg>';
    },
    "isotherm-graph": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="等温变化的p-V图像是双曲线">' +
        '<path d="M50 20 V150 H312" fill="none" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M66 40 C130 46, 150 110, 168 146" fill="none" stroke="#8ed1e8" stroke-width="4"/>' +
        '<path d="M92 32 C180 40, 210 104, 232 146" fill="none" stroke="#ff9b71" stroke-width="4"/>' +
        '<text x="38" y="28" font-size="12" fill="#6f7d7b">p</text>' +
        '<text x="300" y="168" font-size="12" fill="#6f7d7b">V</text>' +
        '<text x="146" y="40" font-size="12" fill="#2a6d84">T₁</text>' +
        '<text x="218" y="40" font-size="12" fill="#b45f3a">T₂</text>' +
        '<text x="238" y="70" font-size="12" fill="#b45f3a">离原点越远，T 越高</text>' +
        '<text x="50" y="176" font-size="12" fill="#2a6d84">p-V 是双曲线；p-1/V 是过原点直线</text>' +
        '</svg>';
    },
    "gay-lussac": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="等压变化体积与热力学温度成正比">' +
        '<path d="M50 20 V150 H312" fill="none" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M52 148 L286 34" stroke="#ff9b71" stroke-width="4"/>' +
        '<text x="38" y="28" font-size="12" fill="#6f7d7b">V</text>' +
        '<text x="300" y="168" font-size="12" fill="#6f7d7b">T</text>' +
        '<text x="236" y="56" font-size="12" fill="#b45f3a">V/T = C</text>' +
        '<ellipse cx="286" cy="34" rx="18" ry="22" fill="#8fd3b0" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="50" y="176" font-size="12" fill="#2a6d84">压强不变：V 与 T 成正比，V-T 图线过原点</text>' +
        '</svg>';
    },
    "charles": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="等容变化压强与热力学温度成正比">' +
        '<path d="M50 20 V150 H312" fill="none" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M52 148 L286 34" stroke="#8ed1e8" stroke-width="4"/>' +
        '<text x="38" y="28" font-size="12" fill="#6f7d7b">p</text>' +
        '<text x="300" y="168" font-size="12" fill="#6f7d7b">T</text>' +
        '<text x="236" y="56" font-size="12" fill="#2a6d84">p/T = C</text>' +
        '<rect x="266" y="82" width="46" height="52" rx="8" fill="#fff1c9" stroke="#2f3a3a" stroke-width="3"/>' +
        '<circle cx="289" cy="98" r="10" fill="#fff" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M289 98 L296 92" stroke="#b45f3a" stroke-width="2"/>' +
        '<text x="50" y="176" font-size="12" fill="#2a6d84">体积不变：p 与 T 成正比，p-T 图线过原点</text>' +
        '</svg>';
    },
    "ideal-gas": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="理想气体忽略分子大小和分子间作用力">' +
        '<rect x="46" y="40" width="248" height="100" rx="16" fill="#eaf8fd" stroke="#2f3a3a" stroke-width="3"/>' +
        '<circle cx="90" cy="70" r="5" fill="#ff9b71"/><circle cx="132" cy="106" r="5" fill="#8fd3b0"/>' +
        '<circle cx="174" cy="66" r="5" fill="#ffd166"/><circle cx="216" cy="110" r="5" fill="#c9b6e4"/>' +
        '<circle cx="258" cy="72" r="5" fill="#8ed1e8"/>' +
        '<text x="46" y="158" font-size="12" fill="#2a6d84">分子大小忽略、分子间作用力忽略，碰撞完全弹性</text>' +
        '<text x="46" y="176" font-size="12" fill="#6f7d7b">现实中没有完全理想的气体，它是理想化模型</text>' +
        '</svg>';
    },
    "kinetic-gas-laws": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="用分子撞击解释气体实验定律">' +
        '<rect x="46" y="40" width="186" height="96" rx="12" fill="#eaf8fd" stroke="#2f3a3a" stroke-width="3"/>' +
        '<rect x="232" y="34" width="14" height="108" rx="4" fill="#ffd166" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M288 88 H254" stroke="#ff9b71" stroke-width="4"/>' +
        '<path d="M262 82 l-10 6 l10 6 z" fill="#ff9b71"/>' +
        '<circle cx="80" cy="66" r="5" fill="#ff9b71"/><circle cx="118" cy="104" r="5" fill="#8fd3b0"/>' +
        '<circle cx="154" cy="70" r="5" fill="#ffd166"/><circle cx="192" cy="108" r="5" fill="#c9b6e4"/>' +
        '<path d="M118 104 L238 84 M154 70 L240 66 M192 108 L240 100" stroke="#b45f3a" stroke-width="2" stroke-dasharray="4 3"/>' +
        '<text x="46" y="158" font-size="12" fill="#2a6d84">温度 → 撞得猛不猛；体积 → 撞得密不密</text>' +
        '<text x="46" y="176" font-size="12" fill="#6f7d7b">两者一起决定压强大小</text>' +
        '</svg>';
    },
    "state-equation": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="理想气体状态方程连接两个状态">' +
        '<rect x="24" y="46" width="88" height="58" rx="12" fill="#fff1c9" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="68" y="70" font-size="12" text-anchor="middle" fill="#2f3a3a">状态 1</text>' +
        '<text x="68" y="90" font-size="12" text-anchor="middle" fill="#6f7d7b">p₁ V₁ T₁</text>' +
        '<rect x="228" y="46" width="88" height="58" rx="12" fill="#e3f5fb" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="272" y="70" font-size="12" text-anchor="middle" fill="#2f3a3a">状态 2</text>' +
        '<text x="272" y="90" font-size="12" text-anchor="middle" fill="#6f7d7b">p₂ V₂ T₂</text>' +
        '<path d="M112 76 H228" stroke="#ff9b71" stroke-width="3" stroke-dasharray="6 5"/>' +
        '<path d="M220 70 l10 6 l-10 6 z" fill="#ff9b71"/>' +
        '<text x="118" y="66" font-size="11" fill="#b45f3a">状态变化</text>' +
        '<text x="24" y="142" font-size="13" fill="#2a6d84">p₁V₁ / T₁ = p₂V₂ / T₂</text>' +
        '<text x="24" y="168" font-size="12" fill="#6f7d7b">一定质量理想气体，T 用热力学温度</text>' +
        '</svg>';
    },
    "crystal-noncrystal": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="晶体有规则外形，非晶体没有规则外形">' +
        '<path d="M64 44 L118 44 L118 98 L64 98 Z" fill="#8ed1e8" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M150 42 L186 66 L172 104 L136 80 Z" fill="#ffd166" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="74" y="122" font-size="12" fill="#2a6d84">晶体：有规则外形</text>' +
        '<path d="M232 44 C266 38, 296 58, 300 84 C304 110, 274 122, 248 114 C222 106, 210 78, 218 60 C222 50, 226 46, 232 44 Z" fill="#c9b6e4" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="218" y="142" font-size="12" fill="#7a5aa0">非晶体：没有规则外形</text>' +
        '<text x="24" y="170" font-size="12" fill="#6f7d7b">晶体有确定熔点，非晶体没有</text>' +
        '</svg>';
    },
    "single-polycrystal": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="单晶体与多晶体的区别">' +
        '<path d="M46 44 L136 44 L136 134 L46 134 Z" fill="#e3f5fb" stroke="#2f3a3a" stroke-width="3"/>' +
        '<circle cx="66" cy="64" r="4" fill="#2a6d84"/><circle cx="90" cy="64" r="4" fill="#2a6d84"/>' +
        '<circle cx="114" cy="64" r="4" fill="#2a6d84"/><circle cx="66" cy="88" r="4" fill="#2a6d84"/>' +
        '<circle cx="90" cy="88" r="4" fill="#2a6d84"/><circle cx="114" cy="88" r="4" fill="#2a6d84"/>' +
        '<circle cx="66" cy="112" r="4" fill="#2a6d84"/><circle cx="90" cy="112" r="4" fill="#2a6d84"/>' +
        '<circle cx="114" cy="112" r="4" fill="#2a6d84"/>' +
        '<text x="52" y="154" font-size="12" fill="#2a6d84">单晶体：各向异性</text>' +
        '<path d="M184 44 L228 44 L228 88 L184 88 Z" fill="#fff1c9" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M228 44 L266 52 L266 96 L228 88 Z" fill="#ffe3b0" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M184 88 L228 88 L266 96 L222 98 Z" fill="#ffd166" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M236 52 L274 60 L274 104 L236 96 Z" fill="#ffefc9" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M196 96 L236 96 L274 104 L234 108 Z" fill="#ffe3b0" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="184" y="134" font-size="12" fill="#8a5a00">多晶体：许多小晶粒</text>' +
        '<text x="184" y="154" font-size="12" fill="#8a5a00">各向同性，但有熔点</text>' +
        '</svg>';
    },
    "crystal-lattice": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="晶体微粒按规则排列，石墨与金刚石排列不同">' +
        '<path d="M50 44 H160 M50 74 H160 M50 104 H160 M50 134 H160" stroke="#e8ddc9" stroke-width="2"/>' +
        '<path d="M50 44 V134 M86 44 V134 M122 44 V134 M160 44 V134" stroke="#e8ddc9" stroke-width="2"/>' +
        '<circle cx="50" cy="44" r="4" fill="#2a6d84"/><circle cx="86" cy="44" r="4" fill="#2a6d84"/>' +
        '<circle cx="122" cy="44" r="4" fill="#2a6d84"/><circle cx="160" cy="44" r="4" fill="#2a6d84"/>' +
        '<circle cx="50" cy="74" r="4" fill="#2a6d84"/><circle cx="86" cy="74" r="4" fill="#2a6d84"/>' +
        '<circle cx="122" cy="74" r="4" fill="#2a6d84"/><circle cx="160" cy="74" r="4" fill="#2a6d84"/>' +
        '<circle cx="50" cy="104" r="4" fill="#2a6d84"/><circle cx="86" cy="104" r="4" fill="#2a6d84"/>' +
        '<circle cx="122" cy="104" r="4" fill="#2a6d84"/><circle cx="160" cy="104" r="4" fill="#2a6d84"/>' +
        '<circle cx="50" cy="134" r="4" fill="#2a6d84"/><circle cx="86" cy="134" r="4" fill="#2a6d84"/>' +
        '<circle cx="122" cy="134" r="4" fill="#2a6d84"/><circle cx="160" cy="134" r="4" fill="#2a6d84"/>' +
        '<text x="52" y="158" font-size="12" fill="#2a6d84">微粒按规则排列，具有空间周期性</text>' +
        '<text x="200" y="60" font-size="12" fill="#8a5a00">石墨：层状，松软</text>' +
        '<text x="200" y="86" font-size="12" fill="#8a5a00">金刚石：网状，很硬</text>' +
        '<text x="200" y="112" font-size="12" fill="#6f7d7b">同种碳原子</text>' +
        '<text x="200" y="132" font-size="12" fill="#6f7d7b">排列不同，性质不同</text>' +
        '</svg>';
    },
    "surface-tension": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="液面像绷紧的膜，表面张力使液面收缩">' +
        '<path d="M40 100 H300" stroke="#8ed1e8" stroke-width="6"/>' +
        '<path d="M40 100 H300" stroke="#2f3a3a" stroke-width="2" stroke-dasharray="6 6"/>' +
        '<path d="M96 84 l-6 -14 M128 82 l-4 -15 M160 82 l0 -16 M192 82 l4 -15 M224 84 l6 -14" stroke="#ff9b71" stroke-width="2"/>' +
        '<ellipse cx="160" cy="78" rx="16" ry="7" fill="#8fd3b0" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="124" y="62" font-size="12" fill="#2a6d84">水黾</text>' +
        '<path d="M40 120 H300" stroke="#e8ddc9" stroke-width="2"/>' +
        '<text x="40" y="142" font-size="12" fill="#2a6d84">表面层分子稀疏 → 分子力表现为引力</text>' +
        '<text x="40" y="164" font-size="12" fill="#b45f3a">表面张力沿液面，使液面绷紧、想收缩</text>' +
        '</svg>';
    },
    "wetting": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="水在玻璃上浸润，在蜡面上不浸润">' +
        '<path d="M40 120 H160" stroke="#2f3a3a" stroke-width="4"/>' +
        '<path d="M70 120 Q100 78 130 120 Z" fill="#8ed1e8" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="52" y="144" font-size="12" fill="#2a6d84">玻璃：浸润，摊开</text>' +
        '<path d="M188 120 H308" stroke="#2f3a3a" stroke-width="4"/>' +
        '<ellipse cx="248" cy="106" rx="24" ry="18" fill="#c9b6e4" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="196" y="144" font-size="12" fill="#7a5aa0">蜡面：不浸润，成珠</text>' +
        '<text x="40" y="170" font-size="12" fill="#6f7d7b">水银不浸润玻璃，但浸润铅</text>' +
        '</svg>';
    },
    "capillarity": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="毛细现象，细管中浸润液体上升，不浸润液体下降">' +
        '<rect x="46" y="76" width="248" height="66" rx="10" fill="#eaf8fd" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M46 96 H294" stroke="#8ed1e8" stroke-width="3"/>' +
        '<path d="M96 40 V134 M118 40 V134" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M98 100 V62 Q107 50 116 62 V100 Z" fill="#8ed1e8" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="80" y="30" font-size="11" fill="#2a6d84">水：上升</text>' +
        '<path d="M210 40 V134 M232 40 V134" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M212 96 V118 Q221 128 230 118 V96 Z" fill="#c9b6e4" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="196" y="30" font-size="11" fill="#7a5aa0">水银：下降</text>' +
        '<text x="46" y="166" font-size="12" fill="#2a6d84">管越细，毛细现象越明显</text>' +
        '</svg>';
    },
    "liquid-crystal": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="液晶显示利用电场改变分子排列来改变透光">' +
        '<path d="M70 30 H270" stroke="#2f3a3a" stroke-width="5"/>' +
        '<path d="M70 140 H270" stroke="#2f3a3a" stroke-width="5"/>' +
        '<path d="M170 20 V42" stroke="#ff9b71" stroke-width="3"/>' +
        '<path d="M170 138 V158" stroke="#8ed1e8" stroke-width="3"/>' +
        '<text x="178" y="30" font-size="11" fill="#b45f3a">光</text>' +
        '<path d="M96 62 l24 10 M136 58 l24 10 M176 62 l24 10 M216 58 l24 10" stroke="#8fd3b0" stroke-width="4"/>' +
        '<path d="M96 104 l24 -10 M136 108 l24 -10 M176 104 l24 -10 M216 108 l24 -10" stroke="#8fd3b0" stroke-width="4" stroke-dasharray="4 3"/>' +
        '<text x="70" y="126" font-size="11" fill="#2a6d84">加电场：分子竖起，透光改变</text>' +
        '<text x="70" y="174" font-size="12" fill="#6f7d7b">液晶既有流动性，又有一定规则排列</text>' +
        '</svg>';
    },
    "joule-paddle": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="焦耳实验，重物下落带动叶片搅拌水，水温升高">' +
        '<rect x="48" y="62" width="130" height="86" rx="12" fill="#eaf8fd" stroke="#2f3a3a" stroke-width="5"/>' +
        '<path d="M113 62 V126" stroke="#2f3a3a" stroke-width="4"/>' +
        '<path d="M92 92 H134 M92 110 H134" stroke="#6f7d7b" stroke-width="4"/>' +
        '<circle cx="216" cy="36" r="14" fill="#fff1c9" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M216 22 V12 H160" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M216 50 V66" stroke="#2f3a3a" stroke-width="2"/>' +
        '<rect x="204" y="66" width="24" height="30" rx="4" fill="#c9b6e4" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M216 104 V122" stroke="#ff9b71" stroke-width="2"/>' +
        '<path d="M210 114 l6 10 l6 -10 z" fill="#ff9b71"/>' +
        '<rect x="58" y="76" width="8" height="56" rx="4" fill="#fff" stroke="#2f3a3a" stroke-width="2"/>' +
        '<circle cx="62" cy="136" r="7" fill="#ff9b71" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="256" y="84" font-size="11" fill="#6f7d7b">重物下落</text>' +
        '<text x="256" y="104" font-size="11" fill="#6f7d7b">搅拌水</text>' +
        '<text x="256" y="124" font-size="11" fill="#b45f3a">水温升高</text>' +
        '<text x="30" y="172" font-size="12" fill="#2a6d84">绝热过程：不与外界交换热量</text>' +
        '</svg>';
    },
    "work-internal": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="绝热压缩气体，外界做功，内能增加温度升高">' +
        '<rect x="86" y="38" width="130" height="102" rx="10" fill="#eaf8fd" stroke="#2f3a3a" stroke-width="6"/>' +
        '<rect x="92" y="52" width="118" height="16" rx="4" fill="#ffd166" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M151 16 V48" stroke="#ff9b71" stroke-width="4"/>' +
        '<path d="M145 38 l6 10 l6 -10 z" fill="#ff9b71"/>' +
        '<path d="M100 90 q12 -10 24 0 q12 10 24 0 q12 -10 24 0 q12 10 24 0" fill="none" stroke="#8fd3b0" stroke-width="3"/>' +
        '<path d="M120 124 q10 -14 20 0 q10 14 20 0 q10 -14 20 0" fill="none" stroke="#ff9b71" stroke-width="3"/>' +
        '<text x="240" y="60" font-size="12" fill="#b45f3a">迅速下压</text>' +
        '<text x="240" y="82" font-size="12" fill="#2a6d84">W &gt; 0</text>' +
        '<text x="240" y="104" font-size="12" fill="#2a6d84">ΔU &gt; 0</text>' +
        '<text x="30" y="168" font-size="12" fill="#2a6d84">绝热压缩：外界做功，内能增加、温度升高</text>' +
        '</svg>';
    },
    "heat-internal": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="单纯传热使内能改变，吸热内能增加">' +
        '<path d="M110 56 H220 V116 Q220 132 204 132 H126 Q110 132 110 116 Z" fill="#eaf8fd" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M116 92 H214" stroke="#8ed1e8" stroke-width="3"/>' +
        '<path d="M146 150 q-8 -12 0 -22 q8 10 0 22 M170 154 q-8 -14 0 -26 q8 12 0 26 M194 150 q-8 -12 0 -22 q8 10 0 22" fill="#ff9b71"/>' +
        '<path d="M64 94 H104" stroke="#b45f3a" stroke-width="3"/>' +
        '<path d="M96 88 l10 6 l-10 6 z" fill="#b45f3a"/>' +
        '<text x="40" y="82" font-size="12" fill="#b45f3a">Q &gt; 0</text>' +
        '<text x="226" y="96" font-size="12" fill="#2a6d84">ΔU &gt; 0</text>' +
        '<text x="30" y="174" font-size="12" fill="#2a6d84">单纯传热：ΔU = Q，吸热内能增加</text>' +
        '</svg>';
    },
    "first-law": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="热力学第一定律，内能变化等于吸热加外界做功">' +
        '<rect x="108" y="46" width="124" height="84" rx="14" fill="#fff9ef" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="170" y="82" font-size="14" text-anchor="middle" fill="#2f3a3a">系统</text>' +
        '<text x="170" y="106" font-size="13" text-anchor="middle" fill="#2a6d84">ΔU</text>' +
        '<path d="M52 88 H100" stroke="#ff9b71" stroke-width="4"/>' +
        '<path d="M92 82 l10 6 l-10 6 z" fill="#ff9b71"/>' +
        '<text x="40" y="74" font-size="12" fill="#b45f3a">Q</text>' +
        '<path d="M288 88 H240" stroke="#8ed1e8" stroke-width="4"/>' +
        '<path d="M248 82 l-10 6 l10 6 z" fill="#2a6d84"/>' +
        '<text x="284" y="74" font-size="12" fill="#2a6d84">W</text>' +
        '<text x="30" y="162" font-size="13" fill="#2a6d84">ΔU = Q + W</text>' +
        '<text x="30" y="176" font-size="11" fill="#6f7d7b">吸热为正，外界做功为正</text>' +
        '</svg>';
    },
    "sign-rules": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="热力学第一定律的正负号规则">' +
        '<rect x="24" y="24" width="138" height="52" rx="12" fill="#fff1c9" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="93" y="48" font-size="12" text-anchor="middle" fill="#b45f3a">吸热</text>' +
        '<text x="93" y="66" font-size="12" text-anchor="middle" fill="#2f3a3a">Q &gt; 0</text>' +
        '<rect x="178" y="24" width="138" height="52" rx="12" fill="#e3f5fb" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="247" y="48" font-size="12" text-anchor="middle" fill="#2a6d84">放热</text>' +
        '<text x="247" y="66" font-size="12" text-anchor="middle" fill="#2f3a3a">Q &lt; 0</text>' +
        '<rect x="24" y="94" width="138" height="52" rx="12" fill="#e2f6ea" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="93" y="118" font-size="12" text-anchor="middle" fill="#2a6d84">外界对系统做功</text>' +
        '<text x="93" y="136" font-size="12" text-anchor="middle" fill="#2f3a3a">W &gt; 0</text>' +
        '<rect x="178" y="94" width="138" height="52" rx="12" fill="#f3e8ff" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="247" y="118" font-size="12" text-anchor="middle" fill="#7a5aa0">系统对外做功</text>' +
        '<text x="247" y="136" font-size="12" text-anchor="middle" fill="#2f3a3a">W &lt; 0</text>' +
        '<text x="24" y="172" font-size="12" fill="#6f7d7b">ΔU 为正表示内能增加，为负表示减少</text>' +
        '</svg>';
    },
    "energy-forms": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="不同形式的能量可以相互转化，总量守恒">' +
        '<circle cx="170" cy="88" r="30" fill="#ffd166" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="170" y="93" font-size="12" text-anchor="middle" fill="#2f3a3a">能量</text>' +
        '<circle cx="66" cy="42" r="22" fill="#e3f5fb" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="66" y="46" font-size="10" text-anchor="middle" fill="#2a6d84">机械能</text>' +
        '<circle cx="274" cy="42" r="22" fill="#f3e8ff" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="274" y="46" font-size="10" text-anchor="middle" fill="#7a5aa0">电能</text>' +
        '<circle cx="66" cy="136" r="22" fill="#e2f6ea" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="66" y="140" font-size="10" text-anchor="middle" fill="#2a6d84">内能</text>' +
        '<circle cx="274" cy="136" r="22" fill="#fff1c9" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="274" y="140" font-size="10" text-anchor="middle" fill="#b45f3a">化学能</text>' +
        '<path d="M88 54 L144 76 M252 54 L196 76 M88 124 L144 100 M252 124 L196 100" stroke="#6f7d7b" stroke-width="2" stroke-dasharray="4 4"/>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">能量转化或转移时，总量保持不变</text>' +
        '</svg>';
    },
    "perpetual-motion": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="第一类永动机不可能制成">' +
        '<circle cx="140" cy="88" r="46" fill="none" stroke="#2f3a3a" stroke-width="4"/>' +
        '<path d="M140 42 V134 M94 88 H186 M108 56 L172 120 M172 56 L108 120" stroke="#6f7d7b" stroke-width="2"/>' +
        '<circle cx="140" cy="88" r="10" fill="#ffd166" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M198 88 H232" stroke="#ff9b71" stroke-width="3"/>' +
        '<path d="M224 82 l10 6 l-10 6 z" fill="#ff9b71"/>' +
        '<text x="198" y="76" font-size="11" fill="#b45f3a">输出功</text>' +
        '<circle cx="274" cy="58" r="24" fill="none" stroke="#ff9b71" stroke-width="4"/>' +
        '<path d="M258 42 L290 74 M290 42 L258 74" stroke="#ff9b71" stroke-width="4"/>' +
        '<text x="232" y="112" font-size="11" fill="#b45f3a">没有能量输入</text>' +
        '<text x="24" y="162" font-size="12" fill="#2a6d84">第一类永动机违背能量守恒，不可能制成</text>' +
        '</svg>';
    },
    "energy-history": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="能量守恒定律的发现历程">' +
        '<path d="M30 98 H310" stroke="#2f3a3a" stroke-width="3"/>' +
        '<circle cx="62" cy="98" r="7" fill="#ff9b71" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="44" y="78" font-size="11" fill="#b45f3a">1798</text>' +
        '<text x="32" y="124" font-size="10" fill="#2f3a3a">伦福德</text>' +
        '<circle cx="138" cy="98" r="7" fill="#8ed1e8" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="120" y="78" font-size="11" fill="#2a6d84">1841</text>' +
        '<text x="120" y="124" font-size="10" fill="#2f3a3a">迈尔</text>' +
        '<circle cx="214" cy="98" r="7" fill="#8fd3b0" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="196" y="78" font-size="11" fill="#2a6d84">1843</text>' +
        '<text x="188" y="124" font-size="10" fill="#2f3a3a">焦耳</text>' +
        '<circle cx="286" cy="98" r="7" fill="#c9b6e4" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="268" y="78" font-size="11" fill="#7a5aa0">1847</text>' +
        '<text x="252" y="124" font-size="10" fill="#2f3a3a">亥姆霍兹</text>' +
        '<text x="30" y="156" font-size="11" fill="#6f7d7b">热是运动 → 能量守恒思想 → 精确测量 → 理论总结</text>' +
        '</svg>';
    },
    "clausius": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="热量不能自发从低温物体传到高温物体">' +
        '<rect x="36" y="44" width="96" height="62" rx="12" fill="#ffe3d6" stroke="#b45f3a" stroke-width="3"/>' +
        '<text x="84" y="72" font-size="12" text-anchor="middle" fill="#b45f3a">高温物体</text>' +
        '<text x="84" y="92" font-size="11" text-anchor="middle" fill="#6f7d7b">T 高</text>' +
        '<rect x="208" y="44" width="96" height="62" rx="12" fill="#e3f5fb" stroke="#2a6d84" stroke-width="3"/>' +
        '<text x="256" y="72" font-size="12" text-anchor="middle" fill="#2a6d84">低温物体</text>' +
        '<text x="256" y="92" font-size="11" text-anchor="middle" fill="#6f7d7b">T 低</text>' +
        '<path d="M136 66 H204" stroke="#ff9b71" stroke-width="4"/>' +
        '<path d="M196 60 l10 6 l-10 6 z" fill="#ff9b71"/>' +
        '<text x="142" y="56" font-size="11" fill="#b45f3a">自发</text>' +
        '<path d="M204 108 H136" stroke="#b45f3a" stroke-width="2" stroke-dasharray="5 4"/>' +
        '<path d="M144 102 l-10 6 l10 6 z" fill="#b45f3a"/>' +
        '<path d="M160 100 L182 116 M182 100 L160 116" stroke="#c0392b" stroke-width="3"/>' +
        '<text x="208" y="132" font-size="11" fill="#6f7d7b">冰箱要做功才行</text>' +
        '<text x="30" y="168" font-size="12" fill="#2a6d84">热量不能自发地从低温物体传到高温物体</text>' +
        '</svg>';
    },
    "heat-engine": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="热机从高温热库吸热，一部分做功，一部分放给低温热库">' +
        '<rect x="108" y="14" width="124" height="34" rx="10" fill="#ffe3d6" stroke="#b45f3a" stroke-width="3"/>' +
        '<text x="170" y="36" font-size="12" text-anchor="middle" fill="#b45f3a">高温热库 Q</text>' +
        '<rect x="130" y="70" width="80" height="40" rx="10" fill="#fff1c9" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="170" y="95" font-size="12" text-anchor="middle" fill="#2f3a3a">热机</text>' +
        '<path d="M170 48 V66" stroke="#ff9b71" stroke-width="3"/>' +
        '<path d="M164 58 l6 10 l6 -10 z" fill="#ff9b71"/>' +
        '<path d="M210 90 H258" stroke="#8fd3b0" stroke-width="3"/>' +
        '<path d="M250 84 l10 6 l-10 6 z" fill="#2a6d84"/>' +
        '<text x="246" y="80" font-size="11" fill="#2a6d84">W</text>' +
        '<path d="M170 110 V130" stroke="#ff9b71" stroke-width="3"/>' +
        '<path d="M164 122 l6 10 l6 -10 z" fill="#ff9b71"/>' +
        '<rect x="108" y="132" width="124" height="30" rx="10" fill="#e3f5fb" stroke="#2a6d84" stroke-width="3"/>' +
        '<text x="170" y="152" font-size="11" text-anchor="middle" fill="#2a6d84">低温热库 Q′</text>' +
        '<text x="30" y="176" font-size="12" fill="#2a6d84">W &lt; Q：吸来的热不可能全部变成功</text>' +
        '</svg>';
    },
    "energy-dissipation": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="能量耗散，能量变成环境中的内能，品质下降">' +
        '<path d="M30 126 H310" stroke="#e8ddc9" stroke-width="4"/>' +
        '<rect x="54" y="92" width="76" height="26" rx="8" fill="#8ed1e8" stroke="#2f3a3a" stroke-width="3"/>' +
        '<circle cx="74" cy="122" r="9" fill="#2f3a3a"/><circle cx="112" cy="122" r="9" fill="#2f3a3a"/>' +
        '<text x="56" y="84" font-size="11" fill="#2a6d84">汽车</text>' +
        '<path d="M140 96 q12 -14 24 0 q12 14 24 0 q12 -14 24 0 q12 14 24 0" fill="none" stroke="#ff9b71" stroke-width="3"/>' +
        '<text x="236" y="92" font-size="11" fill="#b45f3a">热散到空气</text>' +
        '<path d="M154 60 H236" stroke="#ff9b71" stroke-width="3" stroke-dasharray="5 4"/>' +
        '<path d="M228 54 l10 6 l-10 6 z" fill="#ff9b71"/>' +
        '<text x="144" y="48" font-size="11" fill="#b45f3a">单向，回不去</text>' +
        '<text x="30" y="158" font-size="12" fill="#2a6d84">能量还在，但品质下降，很难再用来做功</text>' +
        '</svg>';
    },
    "entropy": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="孤立系统自发从有序走向无序，熵增加">' +
        '<rect x="30" y="46" width="26" height="26" rx="4" fill="#8ed1e8" stroke="#2f3a3a" stroke-width="2"/>' +
        '<rect x="60" y="46" width="26" height="26" rx="4" fill="#8ed1e8" stroke="#2f3a3a" stroke-width="2"/>' +
        '<rect x="90" y="46" width="26" height="26" rx="4" fill="#8ed1e8" stroke="#2f3a3a" stroke-width="2"/>' +
        '<rect x="30" y="76" width="26" height="26" rx="4" fill="#8ed1e8" stroke="#2f3a3a" stroke-width="2"/>' +
        '<rect x="60" y="76" width="26" height="26" rx="4" fill="#8ed1e8" stroke="#2f3a3a" stroke-width="2"/>' +
        '<rect x="90" y="76" width="26" height="26" rx="4" fill="#8ed1e8" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="42" y="124" font-size="11" fill="#2a6d84">有序</text>' +
        '<path d="M134 76 H188" stroke="#ff9b71" stroke-width="3"/>' +
        '<path d="M180 70 l10 6 l-10 6 z" fill="#ff9b71"/>' +
        '<text x="144" y="64" font-size="11" fill="#b45f3a">自发</text>' +
        '<rect x="210" y="36" width="24" height="24" rx="4" fill="#c9b6e4" stroke="#2f3a3a" stroke-width="2" transform="rotate(14 222 48)"/>' +
        '<rect x="252" y="58" width="24" height="24" rx="4" fill="#ffd166" stroke="#2f3a3a" stroke-width="2" transform="rotate(-18 264 70)"/>' +
        '<rect x="292" y="42" width="24" height="24" rx="4" fill="#8fd3b0" stroke="#2f3a3a" stroke-width="2" transform="rotate(24 304 54)"/>' +
        '<rect x="220" y="92" width="24" height="24" rx="4" fill="#8ed1e8" stroke="#2f3a3a" stroke-width="2" transform="rotate(-24 232 104)"/>' +
        '<rect x="264" y="108" width="24" height="24" rx="4" fill="#ff9b71" stroke="#2f3a3a" stroke-width="2" transform="rotate(12 276 120)"/>' +
        '<rect x="300" y="88" width="24" height="24" rx="4" fill="#c9b6e4" stroke="#2f3a3a" stroke-width="2" transform="rotate(-10 312 100)"/>' +
        '<text x="238" y="150" font-size="11" fill="#7a5aa0">无序，熵更大</text>' +
        '<text x="30" y="172" font-size="12" fill="#2a6d84">孤立系统自发过程：ΔS ≥ 0</text>' +
        '</svg>';
    },
    "gas-processes": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="理想气体四个特殊过程的功与热">' +
        '<rect x="20" y="20" width="144" height="60" rx="12" fill="#eaf8fd" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="92" y="42" font-size="12" text-anchor="middle" fill="#2a6d84">等温</text>' +
        '<text x="92" y="62" font-size="11" text-anchor="middle" fill="#2f3a3a">T 不变，ΔU = 0</text>' +
        '<rect x="176" y="20" width="144" height="60" rx="12" fill="#e2f6ea" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="248" y="42" font-size="12" text-anchor="middle" fill="#2a6d84">等容</text>' +
        '<text x="248" y="62" font-size="11" text-anchor="middle" fill="#2f3a3a">V 不变，W = 0</text>' +
        '<rect x="20" y="92" width="144" height="60" rx="12" fill="#fff1c9" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="92" y="114" font-size="12" text-anchor="middle" fill="#b45f3a">等压</text>' +
        '<text x="92" y="134" font-size="11" text-anchor="middle" fill="#2f3a3a">W = -pΔV</text>' +
        '<rect x="176" y="92" width="144" height="60" rx="12" fill="#f3e8ff" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="248" y="114" font-size="12" text-anchor="middle" fill="#7a5aa0">绝热</text>' +
        '<text x="248" y="134" font-size="11" text-anchor="middle" fill="#2f3a3a">Q = 0，ΔU = W</text>' +
        '<text x="20" y="174" font-size="12" fill="#6f7d7b">W 为外界对气体做的功，对外做功时 W 为负</text>' +
        '</svg>';
    },
    "blackbody-cavity": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="带小孔的空腔近似黑体，黑体辐射强度随波长变化">' +
        '<rect x="24" y="40" width="150" height="96" rx="14" fill="#3a3a3a" stroke="#2f3a3a" stroke-width="4"/>' +
        '<circle cx="150" cy="88" r="10" fill="#0f0f0f" stroke="#ffd166" stroke-width="2"/>' +
        '<path d="M70 88 H138" stroke="#ffd166" stroke-width="2" stroke-dasharray="5 4"/>' +
        '<path d="M130 82 l10 6 l-10 6 z" fill="#ffd166"/>' +
        '<text x="52" y="66" font-size="11" fill="#fff9ef">空腔</text>' +
        '<text x="130" y="122" font-size="11" fill="#ffd166">小孔</text>' +
        '<path d="M198 120 V58 H320" fill="none" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M206 112 C232 104, 236 66, 258 60 C280 56, 292 92, 314 108" fill="none" stroke="#ff9b71" stroke-width="3"/>' +
        '<path d="M206 118 C238 112, 246 84, 268 78 C290 74, 300 100, 314 112" fill="none" stroke="#8ed1e8" stroke-width="3"/>' +
        '<text x="204" y="46" font-size="10" fill="#6f7d7b">辐射强度</text>' +
        '<text x="300" y="136" font-size="10" fill="#6f7d7b">λ</text>' +
        '<text x="24" y="164" font-size="12" fill="#2a6d84">温度升高：强度增大，峰值向短波移动</text>' +
        '</svg>';
    },
    "energy-quantum": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="微观能量是一份一份的，宏观能量可以连续变化">' +
        '<path d="M34 136 H130 V112 H166 V88 H202 V64 H238" fill="none" stroke="#ff9b71" stroke-width="4" stroke-linejoin="round"/>' +
        '<text x="62" y="156" font-size="11" fill="#b45f3a">微观：ε、2ε、3ε…</text>' +
        '<path d="M246 136 C270 120, 282 78, 314 40" fill="none" stroke="#8ed1e8" stroke-width="4"/>' +
        '<text x="246" y="156" font-size="11" fill="#2a6d84">宏观：连续</text>' +
        '<text x="34" y="38" font-size="13" fill="#2f3a3a">ε = hν</text>' +
        '<text x="34" y="56" font-size="11" fill="#6f7d7b">h = 6.626×10⁻³⁴ J·s</text>' +
        '<text x="34" y="172" font-size="11" fill="#6f7d7b">普朗克：微观振子能量只能取分立值</text>' +
        '</svg>';
    },
    "photoelectric-effect": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="紫外线照射锌板，电子逸出，验电器指针变化">' +
        '<rect x="46" y="70" width="88" height="62" rx="10" fill="#e3f5fb" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="90" y="106" font-size="12" text-anchor="middle" fill="#2f3a3a">锌板</text>' +
        '<path d="M134 100 H176" stroke="#2f3a3a" stroke-width="3"/>' +
        '<rect x="176" y="64" width="52" height="72" rx="10" fill="#fff1c9" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M202 128 V84" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M202 84 L218 100" stroke="#ff9b71" stroke-width="3"/>' +
        '<text x="184" y="154" font-size="10" fill="#6f7d7b">验电器</text>' +
        '<path d="M52 28 L76 62 M78 24 L94 60 M104 22 L110 58" stroke="#b45f3a" stroke-width="3"/>' +
        '<text x="40" y="18" font-size="11" fill="#b45f3a">紫外线</text>' +
        '<circle cx="120" cy="52" r="4" fill="#2a6d84"/><circle cx="142" cy="38" r="4" fill="#2a6d84"/>' +
        '<path d="M116 48 L104 38 M138 34 L126 24" stroke="#2a6d84" stroke-width="2"/>' +
        '<text x="120" y="30" font-size="10" fill="#2a6d84">电子</text>' +
        '<text x="246" y="84" font-size="11" fill="#6f7d7b">光一照</text>' +
        '<text x="246" y="104" font-size="11" fill="#6f7d7b">电子飞出</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">频率低于截止频率时，光再强也不出电子</text>' +
        '</svg>';
    },
    "stopping-voltage": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="加反向电压使光电流为零，遏止电压与最大初动能的关系">' +
        '<rect x="28" y="46" width="140" height="70" rx="12" fill="#eaf8fd" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M52 56 V106" stroke="#2f3a3a" stroke-width="4"/>' +
        '<path d="M144 56 V106" stroke="#2f3a3a" stroke-width="4"/>' +
        '<text x="44" y="126" font-size="11" fill="#2a6d84">K</text>' +
        '<text x="142" y="126" font-size="11" fill="#2a6d84">A</text>' +
        '<path d="M52 96 L92 82" stroke="#6f7d7b" stroke-width="2"/>' +
        '<circle cx="92" cy="82" r="3" fill="#2a6d84"/>' +
        '<path d="M92 132 H144" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M104 124 V140 M132 124 V140" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="70" y="152" font-size="11" fill="#b45f3a">反向电压</text>' +
        '<path d="M192 120 V48 H318" fill="none" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M200 60 C230 60, 248 96, 266 112 C286 126, 300 120, 314 118" fill="none" stroke="#ff9b71" stroke-width="3"/>' +
        '<path d="M266 112 V120" stroke="#8ed1e8" stroke-width="2" stroke-dasharray="4 3"/>' +
        '<text x="260" y="136" font-size="11" fill="#2a6d84">Uc</text>' +
        '<text x="188" y="40" font-size="10" fill="#6f7d7b">I</text>' +
        '<text x="304" y="136" font-size="10" fill="#6f7d7b">U</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">eUc = ½mvc² = 最大初动能</text>' +
        '</svg>';
    },
    "classical-difficulty": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="经典波动说与光电效应实验的矛盾">' +
        '<path d="M24 80 q14 -26 28 0 q14 26 28 0 q14 -26 28 0" fill="none" stroke="#8ed1e8" stroke-width="3"/>' +
        '<text x="32" y="46" font-size="11" fill="#2a6d84">经典：连续波</text>' +
        '<circle cx="120" cy="110" r="18" fill="#fff" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M120 98 V110 L130 116" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="86" y="146" font-size="11" fill="#6f7d7b">要慢慢积累能量</text>' +
        '<path d="M148 88 L186 88" stroke="#c0392b" stroke-width="4"/>' +
        '<path d="M154 76 L180 100 M180 76 L154 100" stroke="#c0392b" stroke-width="4"/>' +
        '<path d="M198 80 H236" stroke="#ff9b71" stroke-width="3"/>' +
        '<path d="M228 74 l10 6 l-10 6 z" fill="#ff9b71"/>' +
        '<circle cx="270" cy="80" r="7" fill="#2a6d84"/>' +
        '<path d="M262 70 L250 58 M278 70 L290 58" stroke="#2a6d84" stroke-width="2"/>' +
        '<text x="230" y="104" font-size="11" fill="#b45f3a">实验：立刻飞出</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">经典理论解释不了截止频率、遏止电压和瞬时性</text>' +
        '</svg>';
    },
    "photoelectric-equation": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="光子能量等于逸出功加最大初动能">' +
        '<rect x="40" y="44" width="260" height="34" rx="8" fill="#ffd166" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="170" y="66" font-size="12" text-anchor="middle" fill="#2f3a3a">光子能量 hν</text>' +
        '<rect x="40" y="96" width="120" height="34" rx="8" fill="#ff9b71" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="100" y="118" font-size="11" text-anchor="middle" fill="#2f3a3a">逸出功 W0</text>' +
        '<rect x="164" y="96" width="136" height="34" rx="8" fill="#8fd3b0" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="232" y="118" font-size="11" text-anchor="middle" fill="#2f3a3a">最大初动能 Ek</text>' +
        '<text x="40" y="160" font-size="13" fill="#2a6d84">hν = W0 + Ek</text>' +
        '<text x="40" y="176" font-size="11" fill="#6f7d7b">只有 hν &gt; W0 才有光电子</text>' +
        '</svg>';
    },
    compton: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="康普顿效应，光子与电子碰撞后波长变长">' +
        '<path d="M24 70 H118" stroke="#ff9b71" stroke-width="4"/>' +
        '<path d="M110 64 l10 6 l-10 6 z" fill="#ff9b71"/>' +
        '<text x="40" y="58" font-size="11" fill="#b45f3a">入射光子 λ0</text>' +
        '<circle cx="140" cy="70" r="10" fill="#8ed1e8" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="126" y="94" font-size="10" fill="#2a6d84">电子</text>' +
        '<path d="M150 78 L242 120" stroke="#ff9b71" stroke-width="4"/>' +
        '<path d="M234 112 l12 10 l-2 -14 z" fill="#ff9b71"/>' +
        '<text x="196" y="140" font-size="11" fill="#b45f3a">散射光子 λ &gt; λ0</text>' +
        '<path d="M150 82 L196 112" stroke="#8fd3b0" stroke-width="3" stroke-dasharray="5 4"/>' +
        '<text x="240" y="70" font-size="11" fill="#2a6d84">p = h/λ</text>' +
        '<text x="24" y="172" font-size="12" fill="#2a6d84">光子把部分动量给电子，自己波长变长</text>' +
        '</svg>';
    },
    "wave-particle": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="光既有波动性又有粒子性">' +
        '<rect x="30" y="30" width="126" height="92" rx="12" fill="#eaf8fd" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M54 40 V112 M90 40 V112" stroke="#2f3a3a" stroke-width="4"/>' +
        '<path d="M54 76 q18 -22 36 0 q18 22 36 0" fill="none" stroke="#8ed1e8" stroke-width="3"/>' +
        '<path d="M96 116 V52 M110 116 V60 M124 116 V72" stroke="#ff9b71" stroke-width="2"/>' +
        '<text x="50" y="142" font-size="11" fill="#2a6d84">干涉衍射 → 波动性</text>' +
        '<rect x="184" y="30" width="126" height="92" rx="12" fill="#fffef7" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M206 76 H250" stroke="#ff9b71" stroke-width="3"/>' +
        '<circle cx="266" cy="76" r="8" fill="#8ed1e8" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M274 70 L288 58 M274 82 L288 94" stroke="#2a6d84" stroke-width="2"/>' +
        '<text x="204" y="108" font-size="11" fill="#b45f3a">光子打出电子 → 粒子性</text>' +
        '<text x="30" y="172" font-size="12" fill="#2a6d84">光具有波粒二象性</text>' +
        '</svg>';
    },
    "electron-discovery": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="阴极射线在电场中偏转，汤姆孙发现电子">' +
        '<rect x="28" y="48" width="250" height="70" rx="12" fill="#eaf8fd" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M50 58 V108" stroke="#2f3a3a" stroke-width="4"/>' +
        '<path d="M86 58 V108" stroke="#2f3a3a" stroke-width="4"/>' +
        '<text x="42" y="126" font-size="11" fill="#2a6d84">阴极 K</text>' +
        '<text x="80" y="126" font-size="11" fill="#2a6d84">阳极 A</text>' +
        '<path d="M90 86 H170" stroke="#ff9b71" stroke-width="3"/>' +
        '<path d="M170 86 Q210 70 250 84" fill="none" stroke="#ff9b71" stroke-width="3"/>' +
        '<path d="M180 54 V114 M220 54 V114" stroke="#6f7d7b" stroke-width="2"/>' +
        '<text x="192" y="48" font-size="10" fill="#6f7d7b">偏转板</text>' +
        '<path d="M250 84 L286 84" stroke="#ff9b71" stroke-width="2" stroke-dasharray="4 3"/>' +
        '<circle cx="292" cy="84" r="6" fill="#ffd166" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="278" y="108" font-size="10" fill="#6f7d7b">荧光屏</text>' +
        '<text x="28" y="164" font-size="12" fill="#2a6d84">汤姆孙：阴极射线是带负电的电子流</text>' +
        '</svg>';
    },
    "alpha-scattering": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="α粒子散射，大多数穿过金箔，少数大角度偏转">' +
        '<rect x="150" y="24" width="8" height="132" fill="#ffd166" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="136" y="18" font-size="11" fill="#8a5a00">金箔</text>' +
        '<path d="M28 90 H148" stroke="#ff9b71" stroke-width="3"/>' +
        '<path d="M140 84 l10 6 l-10 6 z" fill="#ff9b71"/>' +
        '<path d="M166 90 H312" stroke="#8fd3b0" stroke-width="3"/>' +
        '<path d="M166 90 Q210 52 246 34" fill="none" stroke="#8ed1e8" stroke-width="3"/>' +
        '<path d="M166 90 Q214 120 244 146" fill="none" stroke="#8ed1e8" stroke-width="3"/>' +
        '<path d="M166 90 Q140 60 112 50" fill="none" stroke="#c0392b" stroke-width="3"/>' +
        '<circle cx="154" cy="90" r="4" fill="#2f3a3a"/>' +
        '<text x="260" y="28" font-size="10" fill="#2a6d84">少数偏转</text>' +
        '<text x="252" y="160" font-size="10" fill="#2a6d84">极少数弹回</text>' +
        '<text x="240" y="104" font-size="10" fill="#2a6d84">大多数直行</text>' +
        '<text x="28" y="174" font-size="12" fill="#2a6d84">大角度偏转说明原子中心有很小的正电核</text>' +
        '</svg>';
    },
    "nuclear-model": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="原子核很小，电子在核外运动，原子内部很空旷">' +
        '<circle cx="110" cy="84" r="58" fill="none" stroke="#8ed1e8" stroke-width="2" stroke-dasharray="5 5"/>' +
        '<circle cx="110" cy="84" r="6" fill="#ff9b71" stroke="#2f3a3a" stroke-width="2"/>' +
        '<circle cx="168" cy="84" r="5" fill="#2a6d84"/>' +
        '<circle cx="80" cy="40" r="5" fill="#2a6d84"/>' +
        '<circle cx="64" cy="120" r="5" fill="#2a6d84"/>' +
        '<text x="96" y="108" font-size="10" fill="#b45f3a">原子核</text>' +
        '<text x="176" y="88" font-size="10" fill="#2a6d84">电子</text>' +
        '<text x="204" y="60" font-size="12" fill="#2a6d84">核半径 ~10⁻¹⁵ m</text>' +
        '<text x="204" y="82" font-size="12" fill="#2a6d84">原子半径 ~10⁻¹⁰ m</text>' +
        '<text x="204" y="104" font-size="12" fill="#b45f3a">相差十万倍</text>' +
        '<text x="204" y="126" font-size="11" fill="#6f7d7b">原子内部很空旷</text>' +
        '<text x="24" y="174" font-size="12" fill="#2a6d84">核带 +Ze，核外有 Z 个电子</text>' +
        '</svg>';
    },
    spectrum: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="棱镜把光展开成光谱，连续谱和线状谱">' +
        '<path d="M128 36 L176 118 L80 118 Z" fill="#e3f5fb" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M40 76 H122" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M176 84 L300 52" stroke="#ff9b71" stroke-width="4"/>' +
        '<path d="M176 88 L300 74" stroke="#ffd166" stroke-width="4"/>' +
        '<path d="M176 92 L300 96" stroke="#8fd3b0" stroke-width="4"/>' +
        '<path d="M176 96 L300 118" stroke="#8ed1e8" stroke-width="4"/>' +
        '<path d="M176 100 L300 138" stroke="#c9b6e4" stroke-width="4"/>' +
        '<text x="30" y="66" font-size="11" fill="#6f7d7b">白光</text>' +
        '<text x="250" y="42" font-size="10" fill="#6f7d7b">连续谱</text>' +
        '<path d="M40 158 H92 M104 158 H120 M132 158 H168 M180 158 H196 M208 158 H250" stroke="#ff9b71" stroke-width="5"/>' +
        '<text x="256" y="162" font-size="10" fill="#b45f3a">线状谱</text>' +
        '<text x="24" y="178" font-size="11" fill="#2a6d84">不同原子的特征谱线位置不同</text>' +
        '</svg>';
    },
    "hydrogen-spectrum": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="氢原子可见光谱的四条谱线">' +
        '<rect x="30" y="44" width="280" height="34" rx="8" fill="#1f2a2a"/>' +
        '<path d="M96 44 V78" stroke="#ff6b6b" stroke-width="5"/>' +
        '<path d="M154 44 V78" stroke="#8ed1e8" stroke-width="5"/>' +
        '<path d="M212 44 V78" stroke="#c9b6e4" stroke-width="5"/>' +
        '<path d="M270 44 V78" stroke="#b8e986" stroke-width="5"/>' +
        '<text x="90" y="98" font-size="11" fill="#b45f3a">Hα</text>' +
        '<text x="148" y="98" font-size="11" fill="#2a6d84">Hβ</text>' +
        '<text x="206" y="98" font-size="11" fill="#7a5aa0">Hγ</text>' +
        '<text x="264" y="98" font-size="11" fill="#5a8a00">Hδ</text>' +
        '<text x="30" y="132" font-size="12" fill="#2a6d84">1/λ = R∞(1/2² − 1/n²)</text>' +
        '<text x="30" y="152" font-size="11" fill="#6f7d7b">n = 3，4，5，…；R∞ ≈ 1.10×10⁷ m⁻¹</text>' +
        '<text x="30" y="172" font-size="11" fill="#b45f3a">氢原子只能发出特定波长的光</text>' +
        '</svg>';
    },
    "bohr-model": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="玻尔模型中电子在分立轨道上跃迁并发光">' +
        '<circle cx="116" cy="90" r="6" fill="#ff9b71" stroke="#2f3a3a" stroke-width="2"/>' +
        '<circle cx="116" cy="90" r="28" fill="none" stroke="#8ed1e8" stroke-width="2"/>' +
        '<circle cx="116" cy="90" r="48" fill="none" stroke="#8ed1e8" stroke-width="2"/>' +
        '<circle cx="116" cy="90" r="68" fill="none" stroke="#8ed1e8" stroke-width="2" stroke-dasharray="5 4"/>' +
        '<circle cx="184" cy="90" r="5" fill="#2a6d84"/>' +
        '<circle cx="138" cy="56" r="5" fill="#2a6d84"/>' +
        '<circle cx="76" cy="50" r="5" fill="#2a6d84"/>' +
        '<text x="190" y="94" font-size="10" fill="#2a6d84">n=3</text>' +
        '<text x="144" y="50" font-size="10" fill="#2a6d84">n=2</text>' +
        '<text x="62" y="42" font-size="10" fill="#2a6d84">n=1</text>' +
        '<path d="M180 84 L146 64" stroke="#ff9b71" stroke-width="2" stroke-dasharray="4 3"/>' +
        '<path d="M186 60 L226 44" stroke="#ffd166" stroke-width="3"/>' +
        '<text x="226" y="40" font-size="11" fill="#b45f3a">hν = E3 − E2</text>' +
        '<text x="24" y="170" font-size="12" fill="#2a6d84">轨道量子化、定态、跃迁发光</text>' +
        '</svg>';
    },
    "hydrogen-levels": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="氢原子能级图，巴耳末系跃迁到n等于2">' +
        '<path d="M50 20 V152 H316" fill="none" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M64 132 H262" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M64 96 H262" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M64 64 H262" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M64 34 H262" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="270" y="136" font-size="10" fill="#6f7d7b">n=1  −13.6 eV</text>' +
        '<text x="270" y="100" font-size="10" fill="#6f7d7b">n=2  −3.4 eV</text>' +
        '<text x="270" y="68" font-size="10" fill="#6f7d7b">n=3  −1.51 eV</text>' +
        '<text x="270" y="38" font-size="10" fill="#6f7d7b">n=4  −0.85 eV</text>' +
        '<path d="M150 64 L150 96" stroke="#ff9b71" stroke-width="3"/>' +
        '<path d="M144 88 l6 10 l6 -10 z" fill="#ff9b71"/>' +
        '<path d="M210 34 L210 96" stroke="#8ed1e8" stroke-width="3"/>' +
        '<path d="M204 88 l6 10 l6 -10 z" fill="#8ed1e8"/>' +
        '<text x="96" y="44" font-size="11" fill="#b45f3a">巴耳末系 → n=2</text>' +
        '<text x="50" y="172" font-size="11" fill="#2a6d84">能级差决定光子频率：hν = En − Em</text>' +
        '</svg>';
    },
    "electron-cloud": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="电子云用点的疏密表示电子出现的概率">' +
        '<circle cx="130" cy="88" r="6" fill="#ff9b71" stroke="#2f3a3a" stroke-width="2"/>' +
        '<circle cx="112" cy="72" r="3" fill="#2a6d84"/><circle cx="146" cy="70" r="3" fill="#2a6d84"/>' +
        '<circle cx="100" cy="94" r="3" fill="#2a6d84"/><circle cx="160" cy="96" r="3" fill="#2a6d84"/>' +
        '<circle cx="124" cy="108" r="3" fill="#2a6d84"/><circle cx="146" cy="112" r="3" fill="#2a6d84"/>' +
        '<circle cx="94" cy="62" r="2" fill="#8ed1e8"/><circle cx="170" cy="66" r="2" fill="#8ed1e8"/>' +
        '<circle cx="86" cy="112" r="2" fill="#8ed1e8"/><circle cx="176" cy="108" r="2" fill="#8ed1e8"/>' +
        '<circle cx="108" cy="40" r="2" fill="#8ed1e8"/><circle cx="156" cy="38" r="2" fill="#8ed1e8"/>' +
        '<circle cx="72" cy="84" r="2" fill="#8ed1e8"/><circle cx="190" cy="88" r="2" fill="#8ed1e8"/>' +
        '<text x="208" y="76" font-size="12" fill="#2a6d84">点的疏密</text>' +
        '<text x="208" y="98" font-size="12" fill="#2a6d84">表示电子出现的概率</text>' +
        '<text x="208" y="120" font-size="12" fill="#b45f3a">不是确定轨道</text>' +
        '<text x="24" y="172" font-size="12" fill="#2a6d84">量子力学用电子云描述核外电子</text>' +
        '</svg>';
    },
    "de-broglie": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="电子束穿过晶体产生衍射，证明实物粒子具有波动性">' +
        '<path d="M28 88 H120" stroke="#ff9b71" stroke-width="3"/>' +
        '<path d="M112 82 l10 6 l-10 6 z" fill="#ff9b71"/>' +
        '<text x="32" y="76" font-size="11" fill="#b45f3a">电子束</text>' +
        '<rect x="120" y="40" width="16" height="96" fill="#e8ddc9" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="112" y="32" font-size="10" fill="#6f7d7b">晶体</text>' +
        '<circle cx="232" cy="88" r="40" fill="none" stroke="#8ed1e8" stroke-width="3"/>' +
        '<circle cx="232" cy="88" r="24" fill="none" stroke="#8ed1e8" stroke-width="3"/>' +
        '<circle cx="232" cy="88" r="8" fill="#ffd166" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="278" y="76" font-size="11" fill="#2a6d84">衍射环</text>' +
        '<text x="278" y="98" font-size="11" fill="#2a6d84">→ 波动性</text>' +
        '<text x="28" y="158" font-size="12" fill="#2a6d84">λ = h/p，ν = ε/h</text>' +
        '<text x="28" y="176" font-size="11" fill="#6f7d7b">宏观物体波长太短，观察不到波动性</text>' +
        '</svg>';
    },
    "three-rays": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="三种射线在磁场中分裂成三束">' +
        '<rect x="24" y="58" width="70" height="64" rx="10" fill="#e8ddc9" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M94 90 H132" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="34" y="146" font-size="11" fill="#6f7d7b">放射源</text>' +
        '<path d="M132 90 Q190 50 268 34" fill="none" stroke="#ff9b71" stroke-width="3"/>' +
        '<path d="M132 90 H292" stroke="#8fd3b0" stroke-width="3" stroke-dasharray="6 4"/>' +
        '<path d="M132 90 Q190 130 268 146" fill="none" stroke="#8ed1e8" stroke-width="3"/>' +
        '<text x="272" y="30" font-size="12" fill="#b45f3a">α</text>' +
        '<text x="296" y="94" font-size="12" fill="#2a6d84">γ</text>' +
        '<text x="272" y="156" font-size="12" fill="#2a6d84">β</text>' +
        '<text x="168" y="78" font-size="11" fill="#6f7d7b">磁场 B</text>' +
        '<text x="24" y="174" font-size="11" fill="#2a6d84">α 带正电、β 带负电、γ 不带电</text>' +
        '</svg>';
    },
    "nucleus-composition": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="原子核由质子和中子组成">' +
        '<circle cx="150" cy="88" r="58" fill="#fff1c9" stroke="#2f3a3a" stroke-width="3"/>' +
        '<circle cx="128" cy="70" r="14" fill="#ff9b71" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="128" y="75" font-size="11" text-anchor="middle" fill="#2f3a3a">p</text>' +
        '<circle cx="170" cy="70" r="14" fill="#c9b6e4" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="170" y="75" font-size="11" text-anchor="middle" fill="#2f3a3a">n</text>' +
        '<circle cx="128" cy="106" r="14" fill="#c9b6e4" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="128" y="111" font-size="11" text-anchor="middle" fill="#2f3a3a">n</text>' +
        '<circle cx="170" cy="106" r="14" fill="#ff9b71" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="170" y="111" font-size="11" text-anchor="middle" fill="#2f3a3a">p</text>' +
        '<text x="224" y="66" font-size="12" fill="#b45f3a">质子 p：带正电</text>' +
        '<text x="224" y="90" font-size="12" fill="#7a5aa0">中子 n：不带电</text>' +
        '<text x="224" y="114" font-size="12" fill="#2a6d84">统称核子</text>' +
        '<text x="24" y="172" font-size="12" fill="#2a6d84">电荷数 Z = 质子数，质量数 A = 质子数 + 中子数</text>' +
        '</svg>';
    },
    isotopes: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="氢的三种同位素氕氘氚">' +
        '<circle cx="66" cy="76" r="30" fill="#eaf8fd" stroke="#2f3a3a" stroke-width="3"/>' +
        '<circle cx="66" cy="76" r="9" fill="#ff9b71" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="66" y="80" font-size="9" text-anchor="middle" fill="#2f3a3a">p</text>' +
        '<text x="48" y="124" font-size="11" fill="#2a6d84">氕 ¹₁H</text>' +
        '<circle cx="166" cy="76" r="30" fill="#eaf8fd" stroke="#2f3a3a" stroke-width="3"/>' +
        '<circle cx="158" cy="70" r="9" fill="#ff9b71" stroke="#2f3a3a" stroke-width="2"/>' +
        '<circle cx="176" cy="86" r="9" fill="#c9b6e4" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="148" y="124" font-size="11" fill="#2a6d84">氘 ²₁H</text>' +
        '<circle cx="266" cy="76" r="30" fill="#eaf8fd" stroke="#2f3a3a" stroke-width="3"/>' +
        '<circle cx="256" cy="68" r="8" fill="#ff9b71" stroke="#2f3a3a" stroke-width="2"/>' +
        '<circle cx="276" cy="70" r="8" fill="#c9b6e4" stroke="#2f3a3a" stroke-width="2"/>' +
        '<circle cx="266" cy="90" r="8" fill="#c9b6e4" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="248" y="124" font-size="11" fill="#2a6d84">氚 ³₁H</text>' +
        '<text x="24" y="160" font-size="12" fill="#2a6d84">质子数都是 1，中子数不同：0、1、2</text>' +
        '<text x="24" y="176" font-size="11" fill="#6f7d7b">质子数相同、中子数不同的原子互称同位素</text>' +
        '</svg>';
    },
    "alpha-decay": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="铀238发生α衰变生成钍234和氦核">' +
        '<rect x="24" y="56" width="96" height="66" rx="14" fill="#fff1c9" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="72" y="84" font-size="12" text-anchor="middle" fill="#2f3a3a">²³⁸₉₂U</text>' +
        '<text x="72" y="104" font-size="11" text-anchor="middle" fill="#6f7d7b">铀 238</text>' +
        '<path d="M126 88 H176" stroke="#ff9b71" stroke-width="3"/>' +
        '<path d="M168 82 l10 6 l-10 6 z" fill="#ff9b71"/>' +
        '<text x="138" y="76" font-size="11" fill="#b45f3a">α 衰变</text>' +
        '<rect x="184" y="56" width="86" height="66" rx="14" fill="#e3f5fb" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="227" y="84" font-size="12" text-anchor="middle" fill="#2f3a3a">²³⁴₉₀Th</text>' +
        '<text x="227" y="104" font-size="11" text-anchor="middle" fill="#6f7d7b">钍 234</text>' +
        '<circle cx="300" cy="88" r="18" fill="#e2f6ea" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="300" y="92" font-size="11" text-anchor="middle" fill="#2a6d84">⁴₂He</text>' +
        '<text x="24" y="154" font-size="12" fill="#2a6d84">质量数减 4，电荷数减 2</text>' +
        '<text x="24" y="174" font-size="11" fill="#6f7d7b">衰变方程两边质量数、电荷数都守恒</text>' +
        '</svg>';
    },
    "beta-decay": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="β衰变实质是中子转化为质子和电子">' +
        '<circle cx="70" cy="76" r="24" fill="#c9b6e4" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="70" y="81" font-size="12" text-anchor="middle" fill="#2f3a3a">n</text>' +
        '<path d="M100 76 H154" stroke="#ff9b71" stroke-width="3"/>' +
        '<path d="M146 70 l10 6 l-10 6 z" fill="#ff9b71"/>' +
        '<circle cx="184" cy="56" r="22" fill="#ff9b71" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="184" y="61" font-size="12" text-anchor="middle" fill="#2f3a3a">p</text>' +
        '<circle cx="184" cy="112" r="18" fill="#8ed1e8" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="184" y="117" font-size="12" text-anchor="middle" fill="#2a6d84">e</text>' +
        '<text x="220" y="60" font-size="11" fill="#b45f3a">质子留在核内</text>' +
        '<text x="220" y="116" font-size="11" fill="#2a6d84">电子发射出去</text>' +
        '<text x="24" y="154" font-size="12" fill="#2a6d84">β 衰变：质量数不变，电荷数加 1</text>' +
        '<text x="24" y="174" font-size="11" fill="#6f7d7b">电子来自核内中子转变，不是核外电子</text>' +
        '</svg>';
    },
    "half-life": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="半衰期曲线，每过一个半衰期剩一半">' +
        '<path d="M50 20 V148 H312" fill="none" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M56 30 C100 34, 126 74, 150 92 C176 112, 208 128, 240 134 C270 138, 292 140, 306 141" fill="none" stroke="#ff9b71" stroke-width="4"/>' +
        '<path d="M150 92 V148 M240 134 V148" stroke="#8ed1e8" stroke-width="2" stroke-dasharray="5 4"/>' +
        '<path d="M50 92 H150 M50 134 H240" stroke="#e8ddc9" stroke-width="2" stroke-dasharray="4 4"/>' +
        '<text x="38" y="36" font-size="10" fill="#6f7d7b">N0</text>' +
        '<text x="30" y="96" font-size="10" fill="#6f7d7b">N0/2</text>' +
        '<text x="24" y="138" font-size="10" fill="#6f7d7b">N0/4</text>' +
        '<text x="144" y="166" font-size="10" fill="#2a6d84">T</text>' +
        '<text x="234" y="166" font-size="10" fill="#2a6d84">2T</text>' +
        '<text x="50" y="174" font-size="11" fill="#2a6d84">每过一个半衰期，剩余未衰变核数减半</text>' +
        '</svg>';
    },
    "nuclear-reaction": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="α粒子轰击氮核产生氧和质子">' +
        '<circle cx="60" cy="76" r="22" fill="#e3f5fb" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="60" y="81" font-size="11" text-anchor="middle" fill="#2a6d84">¹⁴N</text>' +
        '<text x="48" y="42" font-size="12" fill="#2f3a3a">+</text>' +
        '<circle cx="108" cy="76" r="18" fill="#e2f6ea" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="108" y="81" font-size="10" text-anchor="middle" fill="#2a6d84">⁴He</text>' +
        '<path d="M132 76 H180" stroke="#ff9b71" stroke-width="3"/>' +
        '<path d="M172 70 l10 6 l-10 6 z" fill="#ff9b71"/>' +
        '<circle cx="212" cy="56" r="22" fill="#fff1c9" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="212" y="61" font-size="11" text-anchor="middle" fill="#b45f3a">¹⁷O</text>' +
        '<circle cx="212" cy="112" r="18" fill="#ff9b71" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="212" y="117" font-size="11" text-anchor="middle" fill="#2f3a3a">¹H</text>' +
        '<text x="250" y="60" font-size="11" fill="#8a5a00">氧 17</text>' +
        '<text x="250" y="116" font-size="11" fill="#b45f3a">质子</text>' +
        '<text x="24" y="154" font-size="12" fill="#2a6d84">人类第一次人工核转变</text>' +
        '<text x="24" y="174" font-size="11" fill="#6f7d7b">核反应中质量数、电荷数守恒</text>' +
        '</svg>';
    },
    "four-forces": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="四种基本相互作用">' +
        '<rect x="20" y="30" width="140" height="50" rx="10" fill="#e3f5fb" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="90" y="50" font-size="12" text-anchor="middle" fill="#2a6d84">引力</text>' +
        '<text x="90" y="68" font-size="10" text-anchor="middle" fill="#6f7d7b">长程</text>' +
        '<rect x="180" y="30" width="140" height="50" rx="10" fill="#fff1c9" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="250" y="50" font-size="12" text-anchor="middle" fill="#b45f3a">电磁相互作用</text>' +
        '<text x="250" y="68" font-size="10" text-anchor="middle" fill="#6f7d7b">长程</text>' +
        '<rect x="20" y="96" width="140" height="50" rx="10" fill="#e2f6ea" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="90" y="116" font-size="12" text-anchor="middle" fill="#2a6d84">强相互作用</text>' +
        '<text x="90" y="134" font-size="10" text-anchor="middle" fill="#6f7d7b">约 10⁻¹⁵ m</text>' +
        '<rect x="180" y="96" width="140" height="50" rx="10" fill="#f3e8ff" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="250" y="116" font-size="12" text-anchor="middle" fill="#7a5aa0">弱相互作用</text>' +
        '<text x="250" y="134" font-size="10" text-anchor="middle" fill="#6f7d7b">约 10⁻¹⁸ m</text>' +
        '<text x="20" y="172" font-size="11" fill="#2a6d84">核力属于强相互作用，是短程力</text>' +
        '</svg>';
    },
    "binding-energy": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="比结合能曲线，中等质量核最稳定">' +
        '<path d="M46 20 V148 H316" fill="none" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M58 138 C86 92, 110 48, 140 40 C174 32, 194 46, 220 54 C246 62, 270 82, 306 112" fill="none" stroke="#ff9b71" stroke-width="4"/>' +
        '<path d="M140 40 V148" stroke="#8ed1e8" stroke-width="2" stroke-dasharray="5 4"/>' +
        '<text x="130" y="164" font-size="10" fill="#2a6d84">中等质量</text>' +
        '<text x="34" y="28" font-size="11" fill="#6f7d7b">比结合能</text>' +
        '<text x="300" y="164" font-size="10" fill="#6f7d7b">A</text>' +
        '<text x="150" y="34" font-size="10" fill="#b45f3a">最稳定</text>' +
        '<text x="46" y="174" font-size="11" fill="#2a6d84">比结合能越大，原子核越稳定</text>' +
        '</svg>';
    },
    "mass-defect": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="质量亏损对应结合能，E等于mc平方">' +
        '<rect x="30" y="44" width="28" height="28" rx="5" fill="#ff9b71" stroke="#2f3a3a" stroke-width="2"/>' +
        '<rect x="66" y="44" width="28" height="28" rx="5" fill="#c9b6e4" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="46" y="64" font-size="10" text-anchor="middle" fill="#2f3a3a">p</text>' +
        '<text x="80" y="64" font-size="10" text-anchor="middle" fill="#2f3a3a">n</text>' +
        '<text x="30" y="92" font-size="11" fill="#6f7d7b">核子质量之和</text>' +
        '<path d="M112 72 H158" stroke="#ff9b71" stroke-width="3"/>' +
        '<path d="M150 66 l10 6 l-10 6 z" fill="#ff9b71"/>' +
        '<circle cx="198" cy="72" r="24" fill="#fff1c9" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="198" y="77" font-size="11" text-anchor="middle" fill="#2f3a3a">原子核</text>' +
        '<text x="182" y="112" font-size="11" fill="#6f7d7b">质量小一点</text>' +
        '<text x="236" y="58" font-size="12" fill="#b45f3a">质量亏损 Δm</text>' +
        '<text x="236" y="82" font-size="12" fill="#2a6d84">ΔE = Δm c²</text>' +
        '<text x="30" y="148" font-size="13" fill="#2a6d84">E = mc²</text>' +
        '<text x="30" y="172" font-size="11" fill="#6f7d7b">1 u 对应 931.5 MeV</text>' +
        '</svg>';
    },
    "fission-chain": function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="核裂变链式反应，一个中子引发多次裂变">' +
        '<circle cx="60" cy="88" r="20" fill="#fff1c9" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="60" y="93" font-size="10" text-anchor="middle" fill="#2f3a3a">²³⁵U</text>' +
        '<circle cx="26" cy="88" r="6" fill="#8ed1e8" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M34 88 H40" stroke="#2a6d84" stroke-width="2"/>' +
        '<path d="M80 88 Q120 60 150 48 M80 88 Q120 116 150 128" fill="none" stroke="#ff9b71" stroke-width="2"/>' +
        '<circle cx="160" cy="46" r="12" fill="#8fd3b0" stroke="#2f3a3a" stroke-width="2"/>' +
        '<circle cx="160" cy="130" r="12" fill="#8fd3b0" stroke="#2f3a3a" stroke-width="2"/>' +
        '<circle cx="196" cy="88" r="6" fill="#8ed1e8" stroke="#2f3a3a" stroke-width="2"/>' +
        '<path d="M176 54 L214 80 M176 122 L214 96" stroke="#6f7d7b" stroke-width="2" stroke-dasharray="4 3"/>' +
        '<circle cx="238" cy="66" r="16" fill="#fff1c9" stroke="#2f3a3a" stroke-width="2"/>' +
        '<circle cx="270" cy="110" r="16" fill="#fff1c9" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="232" y="40" font-size="10" fill="#2a6d84">新裂变</text>' +
        '<text x="286" y="114" font-size="10" fill="#2a6d84">继续</text>' +
        '<text x="24" y="168" font-size="11" fill="#2a6d84">裂变放出的中子继续引发裂变，就是链式反应</text>' +
        '</svg>';
    },
    reactor: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="核反应堆用慢化剂减速、控制棒调节反应速度">' +
        '<rect x="24" y="40" width="150" height="100" rx="12" fill="#eaf8fd" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M50 52 V128 M74 52 V128 M98 52 V128 M122 52 V128 M146 52 V128" stroke="#ff9b71" stroke-width="6"/>' +
        '<path d="M62 44 V136 M86 44 V136 M110 44 V136" stroke="#2f3a3a" stroke-width="4"/>' +
        '<text x="34" y="156" font-size="10" fill="#b45f3a">铀棒</text>' +
        '<text x="84" y="156" font-size="10" fill="#2f3a3a">控制棒</text>' +
        '<path d="M174 90 H220" stroke="#8ed1e8" stroke-width="4"/>' +
        '<text x="178" y="80" font-size="10" fill="#2a6d84">热</text>' +
        '<rect x="220" y="58" width="42" height="64" rx="8" fill="#fff1c9" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="241" y="94" font-size="10" text-anchor="middle" fill="#2f3a3a">热交换</text>' +
        '<path d="M262 76 H300" stroke="#ff9b71" stroke-width="3"/>' +
        '<circle cx="310" cy="76" r="12" fill="#e2f6ea" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="292" y="58" font-size="10" fill="#6f7d7b">汽轮机</text>' +
        '<text x="24" y="174" font-size="11" fill="#2a6d84">慢化剂减速，控制棒吸收中子，水泥层屏蔽射线</text>' +
        '</svg>';
    },
    fusion: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="氘核与氚核聚变成氦核并放出中子">' +
        '<circle cx="54" cy="78" r="20" fill="#e3f5fb" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="54" y="83" font-size="10" text-anchor="middle" fill="#2a6d84">²H</text>' +
        '<circle cx="106" cy="78" r="22" fill="#f3e8ff" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="106" y="83" font-size="10" text-anchor="middle" fill="#7a5aa0">³H</text>' +
        '<path d="M132 78 H176" stroke="#ff9b71" stroke-width="3"/>' +
        '<path d="M168 72 l10 6 l-10 6 z" fill="#ff9b71"/>' +
        '<circle cx="210" cy="66" r="22" fill="#fff1c9" stroke="#2f3a3a" stroke-width="3"/>' +
        '<text x="210" y="71" font-size="10" text-anchor="middle" fill="#b45f3a">⁴He</text>' +
        '<circle cx="210" cy="120" r="9" fill="#8ed1e8" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="210" y="142" font-size="10" text-anchor="middle" fill="#2a6d84">n</text>' +
        '<text x="244" y="70" font-size="11" fill="#b45f3a">+ 17.6 MeV</text>' +
        '<circle cx="298" cy="48" r="20" fill="#ffd166" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="298" y="52" font-size="11" text-anchor="middle" fill="#8a5a00">太阳</text>' +
        '<text x="24" y="166" font-size="12" fill="#2a6d84">轻核聚变需要极高温度，又叫热核反应</text>' +
        '</svg>';
    },
    particles: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="粒子分类与夸克模型">' +
        '<rect x="20" y="24" width="140" height="52" rx="10" fill="#fff1c9" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="90" y="44" font-size="12" text-anchor="middle" fill="#b45f3a">强子</text>' +
        '<text x="90" y="62" font-size="10" text-anchor="middle" fill="#6f7d7b">质子、中子</text>' +
        '<rect x="180" y="24" width="140" height="52" rx="10" fill="#e3f5fb" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="250" y="44" font-size="12" text-anchor="middle" fill="#2a6d84">轻子</text>' +
        '<text x="250" y="62" font-size="10" text-anchor="middle" fill="#6f7d7b">电子、中微子</text>' +
        '<rect x="20" y="88" width="140" height="52" rx="10" fill="#e2f6ea" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="90" y="108" font-size="12" text-anchor="middle" fill="#2a6d84">规范玻色子</text>' +
        '<text x="90" y="126" font-size="10" text-anchor="middle" fill="#6f7d7b">光子、W/Z、胶子</text>' +
        '<rect x="180" y="88" width="140" height="52" rx="10" fill="#f3e8ff" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="250" y="108" font-size="12" text-anchor="middle" fill="#7a5aa0">希格斯玻色子</text>' +
        '<text x="250" y="126" font-size="10" text-anchor="middle" fill="#6f7d7b">赋予质量</text>' +
        '<text x="20" y="164" font-size="11" fill="#2a6d84">强子由夸克组成：质子 = uud，中子 = udd</text>' +
        '<text x="20" y="176" font-size="10" fill="#6f7d7b">夸克带分数电荷，且不能单独自由存在</text>' +
        '</svg>';
    },
    apple: function () {
      return '<svg viewBox="0 0 340 180" role="img" aria-label="苹果只受重力下落，羽毛受空气阻力下落慢">' +
        '<path d="M30 24 V150" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M30 150 H310" stroke="#2f3a3a" stroke-width="3"/>' +
        '<circle class="fall-apple" cx="120" cy="46" r="16" fill="#ff9b71" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M120 30 q6 -12 16 -12" fill="none" stroke="#2f3a3a" stroke-width="3"/>' +
        '<path d="M120 62 V132" stroke="#8ed1e8" stroke-width="3" stroke-dasharray="6 6"/>' +
        '<path d="M120 142 l-6 -10 h12 z" fill="#2f3a3a"/>' +
        '<text x="142" y="100" font-size="13" fill="#2a6d84">只受重力</text>' +
        '<path d="M230 50 q14 -18 28 0 q-14 18 -28 0" fill="#fff" stroke="#2f3a3a" stroke-width="2"/>' +
        '<text x="222" y="92" font-size="12" fill="#6f7d7b">羽毛：空气阻力大</text>' +
        '<text x="222" y="114" font-size="12" fill="#6f7d7b">下落得慢</text>' +
        '</svg>';
    }
  };

  var islandArt =
    '<div class="island-art" aria-hidden="true">' +
    '<svg viewBox="0 0 200 140">' +
    '<ellipse cx="100" cy="122" rx="82" ry="11" fill="#e8ddc9" opacity=".55"/>' +
    '<path d="M28 102 Q100 62 172 102 Q100 132 28 102Z" fill="#8fd3b0" stroke="#2f3a3a" stroke-width="4"/>' +
    '<path d="M78 78 V52" stroke="#2f3a3a" stroke-width="4"/>' +
    '<path d="M78 52 q-22 -2 -28 -18 q22 -2 28 18" fill="#ffd166" stroke="#2f3a3a" stroke-width="3"/>' +
    '<circle cx="124" cy="74" r="17" fill="#ff9b71" stroke="#2f3a3a" stroke-width="4"/>' +
    '<text x="124" y="82" font-size="18" text-anchor="middle" fill="#2f3a3a">v</text>' +
    '<path d="M40 112 q10 -10 20 0" stroke="#2f3a3a" stroke-width="3" fill="none"/>' +
    '<path d="M146 112 q10 -10 20 0" stroke="#2f3a3a" stroke-width="3" fill="none"/>' +
    '</svg></div>';

  function renderHome() {
    document.title = "物理小岛 · 一张一张来";
    var last = state.lastCardId ? findCard(state.lastCardId) : null;
    var activeBook = null;
    for (var bi = 0; bi < books.length; bi++) {
      if (books[bi].id === state.bookId) activeBook = books[bi];
    }
    if (!activeBook) {
      activeBook = last ? last.book : books[0];
      state.bookId = activeBook.id;
      saveState();
    }

    var bookCards = cards.filter(function (card) {
      return card.book.id === activeBook.id;
    });
    var bookTotal = bookCards.length;
    var seenCount = bookCards.filter(function (card) { return state.seen[card.id]; }).length;
    var confusedCount = bookCards.filter(function (card) { return state.confused[card.id]; }).length;
    var unseenCount = bookTotal - seenCount;
    var target = last || bookCards[0] || cards[0];
    var continueLabel = last ? "继续上次：" + last.title : "从第一张开始";

    var progressBits = esc(activeBook.title) + "：已看 <b>" + seenCount + "</b> / " + bookTotal + " 张";
    if (confusedCount) progressBits += " · 待再看 <b>" + confusedCount + "</b> 张";

    var bookTabs = books.map(function (book) {
      var active = book.id === activeBook.id;
      return '<button class="book-tab' + (active ? " active" : "") + '" type="button" data-book="' + esc(book.id) + '" aria-pressed="' + (active ? "true" : "false") + '">' +
        esc(book.shortTitle) + ' <b>' + book.cardCount + '</b>' +
        '</button>';
    }).join("");

    var filters = [
      { id: "all", label: "全部", count: bookTotal },
      { id: "confused", label: "待再看", count: confusedCount },
      { id: "unseen", label: "没看过", count: unseenCount },
      { id: "seen", label: "看过", count: seenCount }
    ];

    var filterHtml = filters.map(function (item) {
      var active = state.filter === item.id;
      return '<button class="filter-chip' + (active ? " active" : "") + '" type="button" data-filter="' + item.id + '" aria-pressed="' + (active ? "true" : "false") + '">' +
        esc(item.label) + ' <b>' + item.count + '</b>' +
        '</button>';
    }).join("");

    var chaptersHtml = activeBook.chapters.map(function (chapter) {
      var chapterCards = chapter.cards.map(function (raw) {
        return findCard(raw.id);
      }).filter(function (card) {
        return card && matchesFilter(card);
      });
      if (!chapterCards.length) return "";

      var open = !chapterCollapsed(chapter, last);
      var chapterConfused = chapterCards.filter(function (card) {
        return state.confused[card.id];
      }).length;
      var meta = chapterCards.length + " 张";
      if (chapterConfused) meta += " · 待再看 " + chapterConfused;

      var rows = chapterCards.map(function (card) {
        var tagText = card.badge;
        var tagClass = "";
        if (state.confused[card.id]) {
          tagText = "待再看";
          tagClass = "confused";
        } else if (state.seen[card.id]) {
          tagText = "看过";
          tagClass = "done";
        }
        return '<a class="card-row" href="#/card/' + encodeURIComponent(card.id) + '">' +
          '<span class="card-num">' + pad(card.bookIndex + 1) + '</span>' +
          '<span class="card-row-main"><strong>' + esc(card.title) + '</strong><span>' + esc(card.subtitle) + '</span></span>' +
          '<span class="tag ' + tagClass + '">' + esc(tagText) + '</span>' +
          '</a>';
      }).join("");

      return '<details class="chapter-card" data-chapter="' + esc(chapter.id) + '"' + (open ? " open" : "") + '>' +
        '<summary class="chapter-head">' +
        '<span class="chapter-dot ' + esc(chapter.color) + '"></span>' +
        '<span class="chapter-title"><span class="chapter-name">' + esc(chapter.number + " " + chapter.title) + '</span><span class="chapter-blurb">' + esc(chapter.blurb) + '</span></span>' +
        '<span class="chapter-count">' + esc(meta) + '</span>' +
        '<span class="chapter-caret" aria-hidden="true">▾</span>' +
        '</summary>' +
        '<div class="card-list">' + rows + '</div>' +
        '</details>';
    }).join("");

    var emptyHtml = '<div class="empty-state">这一栏还没有卡片。换个筛选看看，或者继续往下学。</div>';

    app.innerHTML = '<section class="hero">' +
      islandArt +
      '<p class="eyebrow">人教版 · 高中物理</p>' +
      '<h1>物理小岛</h1>' +
      '<p class="hero-sub">从今天开始，一张一张来。先看懂，再记住。</p>' +
      '<div class="continue-wrap">' +
      '<button class="btn btn-primary btn-wide" id="continue-btn">' + esc(continueLabel) + '</button>' +
      '<span class="continue-hint">每次打开，都会从上次那张接着看</span>' +
      '</div>' +
      '<div class="progress-note">' + progressBits + '</div>' +
      '</section>' +
      '<section class="book-tabs" role="group" aria-label="选择教材">' + bookTabs + '</section>' +
      '<section class="filter-row" role="group" aria-label="按状态筛选">' + filterHtml + '</section>' +
      '<section class="chapters">' + (chaptersHtml || emptyHtml) + '</section>';

    document.getElementById("continue-btn").addEventListener("click", function () {
      location.hash = "#/card/" + encodeURIComponent(target.id);
    });

    app.querySelectorAll(".book-tab").forEach(function (button) {
      button.addEventListener("click", function () {
        state.bookId = button.getAttribute("data-book");
        saveState();
        renderHome();
      });
    });

    app.querySelectorAll(".filter-chip").forEach(function (button) {
      button.addEventListener("click", function () {
        setFilter(button.getAttribute("data-filter"));
      });
    });

    app.querySelectorAll(".chapter-card").forEach(function (details) {
      details.addEventListener("toggle", function () {
        state.collapsed[details.getAttribute("data-chapter")] = !details.open;
        saveState();
      });
    });
  }

  function setFilter(filter) {
    var previous = state.filter;
    state.filter = filter;
    if (filter === "all") {
      if (previous !== "all") state.collapsed = {};
    } else {
      books.forEach(function (book) {
        book.chapters.forEach(function (chapter) {
          var hasMatch = chapter.cards.some(function (raw) {
            var card = findCard(raw.id);
            return card && matchesFilter(card);
          });
          if (hasMatch) state.collapsed[chapter.id] = false;
        });
      });
    }
    saveState();
    renderHome();
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.left = "-9999px";
      document.body.appendChild(area);
      area.select();
      try {
        var ok = document.execCommand("copy");
        document.body.removeChild(area);
        if (ok) resolve();
        else reject(new Error("copy failed"));
      } catch (e) {
        document.body.removeChild(area);
        reject(e);
      }
    });
  }

  function renderCard(id) {
    var card = findCard(id);
    if (!card) {
      renderHome();
      return;
    }

    state.bookId = card.book.id;
    markSeen(card);
    document.title = card.title + " · 物理小岛";

    var total = cards.length;
    var bookTotal = cards.filter(function (item) {
      return item.book.id === card.book.id;
    }).length;
    var pct = Math.round(((card.bookIndex + 1) / bookTotal) * 100);
    var prev = card.index > 0 ? cards[card.index - 1] : null;
    var next = card.index < total - 1 ? cards[card.index + 1] : null;

    var explainHtml = card.explain.map(function (paragraph) {
      return "<p>" + fmt(paragraph) + "</p>";
    }).join("");

    var visualHtml = visuals[card.visual] ? '<div class="visual">' + visuals[card.visual]() + '</div>' : "";

    var formulaHtml = "";
    if (card.formula) {
      formulaHtml = '<section class="block">' +
        '<h2><span class="icon">🧮</span>公式</h2>' +
        '<div class="formula-box">' + renderFormula(card.formula.latex) + '</div>' +
        '<p class="formula-note">' + fmt(card.formula.note) + '</p>' +
        '</section>';
    }

    var symbolsHtml = "";
    if (card.symbols && card.symbols.length) {
      symbolsHtml = '<section class="block">' +
        '<h2><span class="icon">🔤</span>符号和单位</h2>' +
        '<div class="symbol-grid">' +
        card.symbols.map(function (row) {
          return '<div class="symbol"><b>' + symbolHtml(row[0]) + '</b><span>' + esc(row[1]) + '</span><em>' + unitHtml(row[2]) + '</em></div>';
        }).join("") +
        '</div></section>';
    }

    var conditionsHtml = '<section class="block">' +
      '<h2><span class="icon">✅</span>什么时候能用</h2>' +
      '<ul class="condition-list">' +
      card.conditions.map(function (item) { return "<li>" + fmt(item) + "</li>"; }).join("") +
      '</ul></section>';

    var quizHtml = card.quiz.map(function (quiz, qi) {
      return '<div class="quiz-item" data-type="choice" data-qi="' + qi + '">' +
        '<p class="quiz-q">' + (qi + 1) + '. ' + fmt(quiz.q) + '</p>' +
        '<div class="quiz-options">' +
        quiz.options.map(function (option) {
          return '<button class="quiz-option" type="button" data-option="' + esc(option) + '">' + fmt(option) + '</button>';
        }).join("") +
        '</div>' +
        '<p class="feedback" aria-live="polite"></p>' +
        '</div>';
    }).join("");

    var prevHtml = prev
      ? '<button class="back-btn" id="prev-btn" type="button">← 上一张：' + esc(prev.title) + '</button>'
      : "";

    var confusedOn = !!state.confused[card.id];

    app.innerHTML = '<article class="card-page">' +
      '<div class="card-top">' +
      '<button class="back-btn" id="back-btn" type="button">← 回目录</button>' +
      '<span class="card-progress-text">第 ' + (card.bookIndex + 1) + ' / ' + bookTotal + ' 张</span>' +
      '</div>' +
      '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
      '<header class="card-head">' +
      '<p class="card-kicker">' + esc(card.book.title + " · " + card.chapter.number) + '</p>' +
      '<span class="badge">' + esc(card.badge) + '</span>' +
      '<h1>' + esc(card.title) + '</h1>' +
      '<p class="card-sub">' + fmt(card.subtitle) + '</p>' +
      '</header>' +
      '<section class="scene"><span class="scene-emoji">' + esc(card.sceneEmoji) + '</span><p>' + fmt(card.scene) + '</p></section>' +
      visualHtml +
      '<section class="block explain">' +
      '<h2><span class="icon">💬</span>先说人话</h2>' +
      explainHtml +
      '</section>' +
      formulaHtml +
      symbolsHtml +
      conditionsHtml +
      '<section class="block">' +
      '<h2><span class="icon">🎵</span>口诀</h2>' +
      '<div class="mnemonic">' + fmt(card.mnemonic) + '</div>' +
      '</section>' +
      '<section class="block quiz">' +
      '<h2><span class="icon">✏️</span>10 秒自测</h2>' +
      quizHtml +
      '</section>' +
      '<div class="source-row">' +
      '<p class="source">' + esc(card.source) + '</p>' +
      '<button class="report-link" id="report-btn" type="button">内容报错</button>' +
      '</div>' +
      '<div class="report-panel" id="report-panel" hidden>' +
      '<p class="report-title">这张卡哪里不对？</p>' +
      '<textarea class="report-text" id="report-text" rows="3" placeholder="比如公式写错了、适用条件不对、图看不懂……"></textarea>' +
      '<div class="report-actions">' +
      '<button class="btn btn-ghost" id="report-cancel" type="button">取消</button>' +
      '<button class="btn btn-primary" id="report-copy" type="button">复制报错信息</button>' +
      '</div>' +
      '<textarea class="report-text report-fallback" id="report-fallback" rows="5" readonly hidden></textarea>' +
      '<p class="report-status" id="report-status" aria-live="polite"></p>' +
      '</div>' +
      '<div class="card-actions">' +
      '<button class="btn btn-ghost confused-btn' + (confusedOn ? ' is-on' : '') + '" id="confused-btn" type="button">' + (confusedOn ? "已标记：待再看" : "我还没懂") + '</button>' +
      '<button class="btn btn-primary" id="next-btn" type="button">' + (next ? "看完了，下一张 →" : "这一批看完啦，回目录") + '</button>' +
      '</div>' +
      prevHtml +
      '</article>';

    document.getElementById("back-btn").addEventListener("click", function () {
      location.hash = "#/";
    });

    document.getElementById("next-btn").addEventListener("click", function () {
      location.hash = next ? "#/card/" + encodeURIComponent(next.id) : "#/";
    });

    if (prev) {
      document.getElementById("prev-btn").addEventListener("click", function () {
        location.hash = "#/card/" + encodeURIComponent(prev.id);
      });
    }

    var confusedBtn = document.getElementById("confused-btn");
    confusedBtn.addEventListener("click", function () {
      state.confused[card.id] = !state.confused[card.id];
      saveState();
      confusedBtn.classList.toggle("is-on", !!state.confused[card.id]);
      confusedBtn.textContent = state.confused[card.id] ? "已标记：待再看" : "我还没懂";
    });

    var reportBtn = document.getElementById("report-btn");
    var reportPanel = document.getElementById("report-panel");
    var reportText = document.getElementById("report-text");
    var reportStatus = document.getElementById("report-status");
    var reportFallback = document.getElementById("report-fallback");

    reportBtn.addEventListener("click", function () {
      reportPanel.hidden = false;
      reportBtn.hidden = true;
      reportText.focus();
    });

    document.getElementById("report-cancel").addEventListener("click", function () {
      reportPanel.hidden = true;
      reportBtn.hidden = false;
      reportStatus.textContent = "";
      reportStatus.className = "report-status";
      reportFallback.hidden = true;
    });

    document.getElementById("report-copy").addEventListener("click", function () {
      var issue = reportText.value.trim();
      var report = [
        "物理小岛 · 内容报错",
        "卡片：" + card.title + "（" + card.id + "）",
        "位置：" + card.book.title + " · " + card.chapter.number + " " + card.chapter.title,
        "链接：" + location.href,
        "问题：" + (issue || "（还没写具体问题）")
      ].join("\n");

      copyText(report).then(function () {
        reportStatus.className = "report-status";
        reportStatus.textContent = "已复制，去微信发给哥哥就行。";
        reportFallback.hidden = true;
      }).catch(function () {
        reportStatus.className = "report-status error";
        reportStatus.textContent = "自动复制没成功，请长按下面的文字手动复制：";
        reportFallback.value = report;
        reportFallback.hidden = false;
        reportFallback.focus();
        reportFallback.select();
      });
    });

    bindQuiz(card);
  }

  function bindQuiz(card) {
    var items = app.querySelectorAll(".quiz-item");
    items.forEach(function (item, qi) {
      var quiz = card.quiz[qi];
      var feedback = item.querySelector(".feedback");
      var quizKey = card.id + ":" + qi;
      var buttons = item.querySelectorAll(".quiz-option");

      buttons.forEach(function (button) {
        button.addEventListener("click", function () {
          var picked = button.getAttribute("data-option");
          buttons.forEach(function (b) {
            b.disabled = true;
            if (b.getAttribute("data-option") === quiz.answer) {
              b.classList.add("correct");
            }
          });
          if (picked === quiz.answer) {
            feedback.className = "feedback ok";
            feedback.innerHTML = "对了！" + fmt(quiz.why);
            state.quiz[quizKey] = "ok";
          } else {
            button.classList.add("wrong");
            feedback.className = "feedback retry";
            feedback.innerHTML = "再看一眼上面的解释，不丢人。" + fmt(quiz.why);
            state.quiz[quizKey] = "retry";
          }
          saveState();
        });
      });
    });
  }

  function route() {
    var hash = location.hash || "#/";
    var match = hash.match(/^#\/card\/(.+)$/);
    if (match) {
      renderCard(decodeURIComponent(match[1]));
    } else {
      renderHome();
    }
    window.scrollTo(0, 0);
  }

  window.addEventListener("hashchange", route);
  route();
})();