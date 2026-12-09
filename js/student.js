/* Student study tools: progress, favorites, quiz, copy, toasts.
   Stored only in this browser (localStorage). */
(function () {
  var KEY = "codemap_study_v1";

  var PATHS = [
    {
      id: "first",
      title: "Your first language",
      blurb: "Start here if you have never written a program. Python is readable, JavaScript runs in the browser, SQL teaches data.",
      ids: ["python", "javascript", "sql"],
      accent: "#5EEAD4"
    },
    {
      id: "web",
      title: "Web developer",
      blurb: "Build sites and APIs. Learn the browser language, then types, a server language, and the database behind them.",
      ids: ["javascript", "typescript", "php", "sql"],
      accent: "#F0ABFC"
    },
    {
      id: "systems",
      title: "Systems & performance",
      blurb: "How computers actually run code. Memory, compilers, and languages used for engines, kernels, and services.",
      ids: ["c", "cpp", "rust", "go"],
      accent: "#7DD3FC"
    },
    {
      id: "mobile",
      title: "Mobile apps",
      blurb: "Android, iOS, and cross-platform. Pick the track that matches the phone you want to ship for.",
      ids: ["kotlin", "swift", "dart", "java"],
      accent: "#FCD34D"
    },
    {
      id: "data",
      title: "Data & machine learning",
      blurb: "The languages labs and data teams actually use for analysis, statistics, and large-scale pipelines.",
      ids: ["python", "r", "sql", "scala"],
      accent: "#A5B4FC"
    }
  ];

  function load() {
    try {
      var data = JSON.parse(localStorage.getItem(KEY)) || {};
      data.learned = data.learned || {};
      data.checks = data.checks || {};
      data.favorites = data.favorites || {};
      data.last = data.last || null;
      return data;
    } catch (e) {
      return { learned: {}, checks: {}, favorites: {}, last: null };
    }
  }

  function save(data) {
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) {}
  }

  function conceptKey(langId, conceptId) {
    return langId + ":" + conceptId;
  }

  function isLearned(langId, conceptId) {
    return !!load().learned[conceptKey(langId, conceptId)];
  }

  function toggleLearned(langId, conceptId) {
    var data = load();
    var k = conceptKey(langId, conceptId);
    if (data.learned[k]) delete data.learned[k];
    else data.learned[k] = Date.now();
    save(data);
    return !!data.learned[k];
  }

  function learnedIn(lang) {
    var data = load();
    var n = 0;
    (lang.concepts || []).forEach(function (c) {
      if (data.learned[conceptKey(lang.id, c.id)]) n++;
    });
    return n;
  }

  function totalConcepts() {
    if (typeof LANGUAGES === "undefined") return 0;
    return LANGUAGES.reduce(function (n, l) { return n + (l.concepts ? l.concepts.length : 0); }, 0);
  }

  function learnedTotal() {
    var data = load();
    if (typeof LANGUAGES === "undefined") return Object.keys(data.learned).length;
    var n = 0;
    LANGUAGES.forEach(function (l) {
      (l.concepts || []).forEach(function (c) {
        if (data.learned[conceptKey(l.id, c.id)]) n++;
      });
    });
    return n;
  }

  function isFav(langId) { return !!load().favorites[langId]; }

  function toggleFav(langId) {
    var data = load();
    if (data.favorites[langId]) delete data.favorites[langId];
    else data.favorites[langId] = Date.now();
    save(data);
    return !!data.favorites[langId];
  }

  function setLast(entry) {
    var data = load();
    data.last = entry;
    save(data);
  }

  function getLast() { return load().last; }

  function isChecked(langId, conceptId, idx) {
    return !!load().checks[conceptKey(langId, conceptId) + ":" + idx];
  }

  function toggleCheck(langId, conceptId, idx) {
    var data = load();
    var k = conceptKey(langId, conceptId) + ":" + idx;
    if (data.checks[k]) delete data.checks[k];
    else data.checks[k] = true;
    save(data);
    return !!data.checks[k];
  }

  function toast(message) {
    var el = document.querySelector(".toast");
    if (!el) {
      el = document.createElement("div");
      el.className = "toast";
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.classList.remove("show"); }, 2200);
  }

  function enhanceCode(root) {
    (root || document).querySelectorAll("pre.code-block").forEach(function (pre) {
      if (pre.parentElement && pre.parentElement.classList.contains("code-wrap")) return;
      var wrap = document.createElement("div");
      wrap.className = "code-wrap";
      pre.parentNode.insertBefore(wrap, pre);
      wrap.appendChild(pre);
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "copy-btn";
      btn.textContent = "Copy";
      btn.addEventListener("click", function () {
        var text = pre.textContent || "";
        function done() {
          btn.textContent = "Copied";
          btn.classList.add("copied");
          setTimeout(function () {
            btn.textContent = "Copy";
            btn.classList.remove("copied");
          }, 1400);
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done).catch(function () { fallback(); });
        } else fallback();
        function fallback() {
          var ta = document.createElement("textarea");
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand("copy"); done(); } catch (e) {}
          ta.remove();
        }
      });
      wrap.appendChild(btn);
    });
  }

  function bindSearchHotkey() {
    document.addEventListener("keydown", function (e) {
      var tag = (e.target.tagName || "").toLowerCase();
      if (e.key === "/" && tag !== "input" && tag !== "textarea") {
        var input = document.getElementById("search");
        if (!input || input.readOnly) return;
        e.preventDefault();
        input.focus();
      }
    });
  }

  function nextUnlearned(lang) {
    var list = lang.concepts || [];
    for (var i = 0; i < list.length; i++) {
      if (!isLearned(lang.id, list[i].id)) return list[i];
    }
    return list[0] || null;
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function mountQuiz(container, concept, siblings) {
    var points = concept.keyPoints || [];
    if (!points.length || !container) return;
    var pool = [];
    (siblings || []).forEach(function (c) {
      if (c.id === concept.id) return;
      (c.keyPoints || []).forEach(function (p) { pool.push(p); });
    });
    pool = shuffle(pool).filter(function (p, i, all) {
      return points.indexOf(p) === -1 && all.indexOf(p) === i;
    });
    var correct = points[Math.floor(Math.random() * points.length)];
    var options = shuffle([correct].concat(pool.slice(0, 3)));
    container.innerHTML =
      '<div class="quiz-q">Which statement is true about <strong>' + esc(concept.title) + '</strong>?</div>' +
      '<div class="quiz-opts">' +
        options.map(function (o) {
          return '<button type="button" class="quiz-opt" data-correct="' + (o === correct) + '">' + esc(o) + '</button>';
        }).join("") +
      '</div>' +
      '<div class="quiz-feedback" id="quizFeedback"></div>';
    container.querySelectorAll(".quiz-opt").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var ok = btn.getAttribute("data-correct") === "true";
        container.querySelectorAll(".quiz-opt").forEach(function (b) { b.disabled = true; });
        btn.classList.add(ok ? "correct" : "wrong");
        var fb = document.getElementById("quizFeedback");
        fb.textContent = ok ? "Correct. That idea belongs to this topic." : "Not this one. The right statement is highlighted.";
        if (!ok) {
          container.querySelectorAll(".quiz-opt").forEach(function (b) {
            if (b.getAttribute("data-correct") === "true") b.classList.add("correct");
          });
        }
      });
    });
  }

  function updateStudyPill() {
    var pill = document.getElementById("studyPill");
    if (!pill || typeof LANGUAGES === "undefined") return;
    var total = totalConcepts();
    var done = learnedTotal();
    var pct = total ? Math.round((done / total) * 100) : 0;
    pill.innerHTML = '<span>' + done + '/' + total + ' learned</span><span class="bar"><i style="width:' + pct + '%"></i></span>';
  }

  window.Study = {
    PATHS: PATHS,
    load: load,
    conceptKey: conceptKey,
    isLearned: isLearned,
    toggleLearned: toggleLearned,
    learnedIn: learnedIn,
    totalConcepts: totalConcepts,
    learnedTotal: learnedTotal,
    isFav: isFav,
    toggleFav: toggleFav,
    setLast: setLast,
    getLast: getLast,
    isChecked: isChecked,
    toggleCheck: toggleCheck,
    toast: toast,
    enhanceCode: enhanceCode,
    bindSearchHotkey: bindSearchHotkey,
    nextUnlearned: nextUnlearned,
    mountQuiz: mountQuiz,
    updateStudyPill: updateStudyPill
  };
})();
