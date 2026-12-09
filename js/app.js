// ============================================================
// CODEMAP — Interactive Student Studio Logic (Zero-Backend)
// ============================================================

const STORAGE_KEY  = "codemap_progress_v1";
const BOOKMARK_KEY = "codemap_bookmarks_v1";
const NOTES_KEY    = "codemap_notes_v1";
const LAST_KEY     = "codemap_last_v1";

const LABEL_MAP = { c: "C", python: "Python", javascript: "JavaScript" };

const LANG_GOALS = {
  c:          { tags: ["systems", "beginner"], badge: "Core CS & Systems" },
  cpp:        { tags: ["systems"],             badge: "Games & Performance" },
  java:       { tags: ["web", "mobile"],       badge: "Enterprise & Android" },
  python:     { tags: ["beginner", "ai"],      badge: "Best First Language" },
  javascript: { tags: ["beginner", "web"],     badge: "Web & Interactive UI" },
  typescript: { tags: ["web"],                 badge: "Scalable Web Apps" },
  csharp:     { tags: ["web", "systems"],      badge: "Unity & .NET" },
  go:         { tags: ["systems", "web"],      badge: "Cloud & Backends" },
  rust:       { tags: ["systems"],             badge: "Safe High-Speed Systems" },
  swift:      { tags: ["mobile"],              badge: "iOS & macOS Apps" },
  kotlin:     { tags: ["mobile"],              badge: "Modern Android" },
  php:        { tags: ["web"],                 badge: "Server Web & CMS" },
  ruby:       { tags: ["beginner", "web"],     badge: "Readable Web & Rails" },
  r:          { tags: ["ai"],                  badge: "Stats & Data Science" },
  sql:        { tags: ["web", "ai"],           badge: "Databases & Queries" },
  dart:       { tags: ["mobile", "web"],       badge: "Flutter Cross-Platform" },
  scala:      { tags: ["systems", "ai"],       badge: "JVM Functional & Big Data" },
  perl:       { tags: ["systems"],             badge: "Text & Automation" },
  lua:        { tags: ["beginner", "systems"], badge: "Game Scripting & Embedded" },
  assembly:   { tags: ["systems"],             badge: "Hardware & CPU Level" },
};

const VIZ_LABELS = {
  "timeline": "Timeline",
  "pipeline": "Execution Pipeline",
  "flowchart": "Flowchart",
  "memory-boxes": "Memory Boxes",
  "operators": "Operator Trace",
  "io-flow": "I/O Stream",
  "readability": "Code Structure",
  "type-cast": "Type Transform",
  "branch": "Decision Branch",
  "loop-counter": "Loop Stepper",
  "grid": "2D Grid",
  "call-stack": "Call Stack",
  "array-boxes": "Indexed Array",
  "struct-box": "Struct Layout",
  "pointer-arrow": "Memory Pointer",
  "function-box": "Function I/O",
  "scope-boxes": "Scope Frames",
  "modules": "Module Graph",
  "class-diagram": "Class Blueprint",
  "tree-diagram": "Inheritance Tree",
  "growth-chart": "Big-O Curves",
  "linked-list": "Linked Nodes",
  "stack": "LIFO Stack",
  "queue": "FIFO Queue",
  "binary-tree": "Binary Tree",
  "graph": "Graph Traversal",
  "hash-buckets": "Hash Buckets",
  "sorting-bars": "Sorting Bars",
  "binary-search": "Binary Search",
  "dp-table": "DP Memo Table",
  "greedy": "Greedy Choice",
  "try-catch": "Error Catch",
  "threads": "Multi-Thread",
  "memory-stack-heap": "Stack vs Heap",
  "generics": "Generic Box<T>",
  "async-timeline": "Async Timeline",
  "database-table": "SQL Table",
  "api-flow": "Request/Response",
  "git-branches": "Git Branches",
  "test-pass-fail": "Test Runner",
  "network-packets": "Packet Flow",
  "lock-shield": "Security Shield",
  "client-server": "Client ↔ Server",
  "mobile-screen": "Mobile UI",
  "neural-network": "Neural Net",
  "iot-devices": "IoT Mesh",
};

// ================= STORAGE HELPERS =================
function readStore(key) {
  try { return JSON.parse(localStorage.getItem(key)) || {}; }
  catch (e) { return {}; }
}
function writeStore(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
}

function getProgress() { return readStore(STORAGE_KEY); }
function isDone(id) { return !!getProgress()[id]; }
function toggleDone(id) {
  const p = getProgress();
  if (p[id]) delete p[id]; else p[id] = true;
  writeStore(STORAGE_KEY, p);
  return !!p[id];
}
function doneCount() { return Object.keys(getProgress()).length; }

function getBookmarks() { return readStore(BOOKMARK_KEY); }
function isBookmarked(id) { return !!getBookmarks()[id]; }
function toggleBookmark(id) {
  const b = getBookmarks();
  if (b[id]) delete b[id]; else b[id] = true;
  writeStore(BOOKMARK_KEY, b);
  return !!b[id];
}

function getNote(id) { return readStore(NOTES_KEY)[id] || ""; }
function saveNote(id, text) {
  const notes = readStore(NOTES_KEY);
  if (text.trim()) notes[id] = text; else delete notes[id];
  writeStore(NOTES_KEY, notes);
}

function getLastVisited() { return readStore(LAST_KEY); }
function setLastVisited(conceptId, langId) {
  writeStore(LAST_KEY, { conceptId, langId: langId || null, at: Date.now() });
}

function qs(name) { return new URLSearchParams(window.location.search).get(name); }

function getMasteryRank(done) {
  if (done >= 60) return "CS Master";
  if (done >= 45) return "Architect";
  if (done >= 25) return "Builder";
  if (done >= 10) return "Explorer";
  if (done >= 1)  return "Apprentice";
  return "Starter";
}

function updateProgressPill() {
  const pill = document.getElementById("progressPill");
  if (!pill) return;
  const total = CONCEPTS.length;
  const done = doneCount();
  const pct = Math.round((done / total) * 100);
  const rank = getMasteryRank(done);
  pill.innerHTML = `
    <span class="rank-dot"></span>
    <span>${rank} · ${done}/${total}</span>
    <span class="bar"><i style="width:${pct}%"></i></span>
  `;

  const statMastered = document.getElementById("statMastered");
  if (statMastered) statMastered.textContent = `${pct}%`;
}

// ================= SYNTAX HIGHLIGHTING & CLIPBOARD =================
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function highlightCode(rawCode) {
  const tokenRe = /(\/\/[^\n]*|#[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)|\b(include|define|int|float|double|char|void|return|if|else|for|while|do|break|continue|switch|case|default|struct|class|public|private|static|const|let|var|function|async|await|try|catch|throw|new|import|from|def|print|elif|True|False|None|true|false|null|fn|println|using|namespace|package|fmt|func|echo|console|printf|scanf)\b|\b(\d+(?:\.\d+)?)\b/g;

  const lines = String(rawCode).split("\n");
  return lines.map((line) => {
    let out = "";
    let lastIdx = 0;
    tokenRe.lastIndex = 0;
    let m;
    while ((m = tokenRe.exec(line)) !== null) {
      if (m.index > lastIdx) out += escapeHtml(line.slice(lastIdx, m.index));
      const full = m[0];
      if (m[1])      out += `<span class="tok-com">${escapeHtml(full)}</span>`;
      else if (m[2]) out += `<span class="tok-str">${escapeHtml(full)}</span>`;
      else if (m[3]) out += `<span class="tok-kw">${escapeHtml(full)}</span>`;
      else if (m[4]) out += `<span class="tok-num">${escapeHtml(full)}</span>`;
      lastIdx = tokenRe.lastIndex;
    }
    if (lastIdx < line.length) out += escapeHtml(line.slice(lastIdx));
    return `<span class="code-line">${out || " "}</span>`;
  }).join("");
}

function attachCopyHandler(btn, getText) {
  if (!btn) return;
  btn.addEventListener("click", async () => {
    const text = getText();
    try {
      await navigator.clipboard.writeText(text);
    } catch (e) {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    const orig = btn.innerHTML;
    btn.innerHTML = "✓ Copied!";
    btn.classList.add("done-state");
    setTimeout(() => {
      btn.innerHTML = orig;
      btn.classList.remove("done-state");
    }, 1500);
  });
}

// ================= CELEBRATION CONFETTI =================
function burstConfetti(originEl) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let layer = document.querySelector(".confetti-layer");
  if (!layer) {
    layer = document.createElement("div");
    layer.className = "confetti-layer";
    document.body.appendChild(layer);
  }
  const rect = originEl ? originEl.getBoundingClientRect() : { left: window.innerWidth / 2, top: window.innerHeight / 3, width: 0, height: 0 };
  const ox = rect.left + rect.width / 2;
  const oy = rect.top + rect.height / 2;
  const colors = ["#5EEAD4", "#7DD3FC", "#A5B4FC", "#F0ABFC", "#FCD34D", "#34D399"];

  for (let i = 0; i < 22; i++) {
    const bit = document.createElement("span");
    bit.className = "confetti-bit";
    const angle = (Math.PI * 2 * i) / 22 + (Math.random() - 0.5) * 0.4;
    const dist = 55 + Math.random() * 110;
    bit.style.left = `${ox}px`;
    bit.style.top = `${oy}px`;
    bit.style.background = colors[i % colors.length];
    bit.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
    bit.style.setProperty("--ty", `${Math.sin(angle) * dist - 20}px`);
    bit.style.setProperty("--rot", `${Math.round((Math.random() - 0.5) * 540)}deg`);
    layer.appendChild(bit);
    setTimeout(() => bit.remove(), 1200);
  }
}

// ================= SPOTLIGHT CARD TRACKING =================
function enableCardSpotlights(selector) {
  document.querySelectorAll(selector).forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });
}

// ================= GLOBAL COMMAND PALETTE (Ctrl+K) =================
function initCommandPalette() {
  const modal = document.createElement("div");
  modal.className = "modal-backdrop";
  modal.id = "cmdModal";
  modal.innerHTML = `
    <div class="modal-card" role="dialog" aria-modal="true" aria-label="Quick Jump">
      <div class="cmd-input-wrap">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <input id="cmdInput" type="text" placeholder="Search 12 languages &amp; 60 concepts… (e.g. Python, Binary Search, Recursion)">
        <button class="modal-close" id="cmdCloseBtn" type="button">Esc</button>
      </div>
      <div class="cmd-list" id="cmdList"></div>
    </div>
  `;
  document.body.appendChild(modal);

  const input = document.getElementById("cmdInput");
  const listEl = document.getElementById("cmdList");
  const currentLang = qs("lang");
  let activeItems = [];
  let selectedIdx = 0;

  function open() {
    modal.classList.add("open");
    input.value = "";
    renderList("");
    setTimeout(() => input.focus(), 20);
  }
  function close() {
    modal.classList.remove("open");
  }

  function renderList(query) {
    const q = query.trim().toLowerCase();
    const matchedLangs = LANGUAGES.filter((l) =>
      l.name.toLowerCase().includes(q) || l.tagline.toLowerCase().includes(q) || l.paradigm.toLowerCase().includes(q)
    ).slice(0, q ? 6 : 4);

    const matchedConcepts = CONCEPTS.filter((c) => {
      const tier = TIERS.find((t) => t.id === c.tier);
      return c.title.toLowerCase().includes(q) ||
        c.difficulty.toLowerCase().includes(q) ||
        (tier && tier.name.toLowerCase().includes(q));
    }).slice(0, q ? 12 : 8);

    activeItems = [];
    let html = "";

    if (matchedLangs.length) {
      html += `<div class="cmd-group-lbl">Languages</div>`;
      matchedLangs.forEach((l) => {
        const idx = activeItems.length;
        activeItems.push(`language.html?lang=${l.id}`);
        html += `
          <div class="cmd-item ${idx === 0 ? "selected" : ""}" data-idx="${idx}">
            <div class="cmd-item-left">
              <span class="cmd-badge" style="color:${l.color};border-color:${l.color}55">${l.name.slice(0, 2).toUpperCase()}</span>
              <div>
                <div style="font-weight:600;font-size:0.92rem;">${l.name}</div>
                <div class="cmd-sub">${l.tagline}</div>
              </div>
            </div>
            <span class="cmd-sub">Roadmap →</span>
          </div>
        `;
      });
    }

    if (matchedConcepts.length) {
      html += `<div class="cmd-group-lbl">Concepts${currentLang ? ` (in ${currentLang.toUpperCase()})` : ""}</div>`;
      matchedConcepts.forEach((c) => {
        const tier = TIERS.find((t) => t.id === c.tier);
        const idx = activeItems.length;
        const langQS = currentLang ? `&lang=${currentLang}` : "";
        activeItems.push(`concept.html?id=${c.id}${langQS}`);
        html += `
          <div class="cmd-item ${idx === 0 ? "selected" : ""}" data-idx="${idx}">
            <div class="cmd-item-left">
              <span class="cmd-badge">T${c.tier}</span>
              <div>
                <div style="font-weight:600;font-size:0.92rem;">${c.title} ${isDone(c.id) ? '<span style="color:var(--emerald)">✓</span>' : ""}</div>
                <div class="cmd-sub">${tier ? tier.name : ""} · ${c.difficulty}</div>
              </div>
            </div>
            <span class="cmd-sub">Open →</span>
          </div>
        `;
      });
    }

    if (!activeItems.length) {
      html = `<div style="padding:26px;text-align:center;color:var(--text-faint);font-family:var(--mono);font-size:0.84rem;">No languages or concepts match "${escapeHtml(query)}"</div>`;
    }

    selectedIdx = 0;
    listEl.innerHTML = html;
    listEl.querySelectorAll(".cmd-item").forEach((el) => {
      el.addEventListener("click", () => {
        const url = activeItems[Number(el.dataset.idx)];
        if (url) window.location.href = url;
      });
    });
  }

  function moveSelection(delta) {
    if (!activeItems.length) return;
    selectedIdx = (selectedIdx + delta + activeItems.length) % activeItems.length;
    listEl.querySelectorAll(".cmd-item").forEach((el) => {
      const on = Number(el.dataset.idx) === selectedIdx;
      el.classList.toggle("selected", on);
      if (on) el.scrollIntoView({ block: "nearest" });
    });
  }

  input.addEventListener("input", (e) => renderList(e.target.value));
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); moveSelection(1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); moveSelection(-1); }
    else if (e.key === "Enter" && activeItems[selectedIdx]) {
      e.preventDefault();
      window.location.href = activeItems[selectedIdx];
    } else if (e.key === "Escape") {
      close();
    }
  });

  document.getElementById("cmdCloseBtn").addEventListener("click", close);
  modal.addEventListener("click", (e) => { if (e.target === modal) close(); });

  const openBtn = document.getElementById("openCmdBtn");
  if (openBtn) openBtn.addEventListener("click", open);

  const pill = document.getElementById("progressPill");
  if (pill) pill.addEventListener("click", open);

  // On concept.html, clicking the readonly searchbox opens Quick Jump
  const conceptSearch = document.getElementById("search");
  if (conceptSearch && conceptSearch.hasAttribute("readonly")) {
    conceptSearch.addEventListener("click", open);
  }

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (modal.classList.contains("open")) close(); else open();
    }
  });
}

// ================= LANGUAGE FINDER MODAL (index.html) =================
function initLanguageFinder() {
  const openBtn = document.getElementById("openFinderBtn");
  if (!openBtn) return;

  const modal = document.createElement("div");
  modal.className = "modal-backdrop";
  modal.id = "finderModal";
  modal.innerHTML = `
    <div class="modal-card" role="dialog" aria-modal="true" aria-label="Language Finder">
      <div class="modal-head">
        <h3>✦ 10-Second Language Finder</h3>
        <button class="modal-close" id="finderCloseBtn" type="button">Close</button>
      </div>
      <div class="finder-body" id="finderBody"></div>
    </div>
  `;
  document.body.appendChild(modal);

  const body = document.getElementById("finderBody");

  function renderStart() {
    body.innerHTML = `
      <div class="finder-q">What excites you most to build first?</div>
      <div class="finder-opts">
        <button class="finder-opt" data-pick="python" type="button">
          <b>AI, Data &amp; Fast Learning</b>
          <span>Clean English-like syntax, huge ML libraries, great first language.</span>
        </button>
        <button class="finder-opt" data-pick="javascript" type="button">
          <b>Interactive Websites &amp; Apps</b>
          <span>Runs right in your browser, powers React, Node.js, and modern web UIs.</span>
        </button>
        <button class="finder-opt" data-pick="c" type="button">
          <b>How Computers Truly Work</b>
          <span>Memory, pointers, OS kernels, and rock-solid CS foundations.</span>
        </button>
        <button class="finder-opt" data-pick="cpp" type="button">
          <b>3D Games &amp; High Speed</b>
          <span>Unreal Engine, competitive programming, and ultra-fast execution.</span>
        </button>
        <button class="finder-opt" data-pick="java" type="button">
          <b>Software Engineering &amp; DSA</b>
          <span>Classic OOP, backend systems, and widely used in university courses.</span>
        </button>
        <button class="finder-opt" data-pick="swift" type="button">
          <b>Mobile Apps (iOS / Android)</b>
          <span>Build real phone apps with modern safety and sleek UI frameworks.</span>
        </button>
      </div>
    `;
    body.querySelectorAll(".finder-opt").forEach((btn) => {
      btn.addEventListener("click", () => showMatch(btn.dataset.pick));
    });
  }

  function showMatch(langId) {
    const lang = LANGUAGES.find((l) => l.id === langId) || LANGUAGES[0];
    body.innerHTML = `
      <div class="finder-result">
        <div class="mono" style="font-size:0.72rem;color:var(--cyan);margin-bottom:6px;">RECOMMENDED STARTING TRACK</div>
        <h3 style="margin:0 0 6px;font-size:1.45rem;">${lang.name} <span style="font-size:0.85rem;color:var(--text-dim);font-weight:500;">(${lang.year} · ${lang.paradigm})</span></h3>
        <p style="margin:0 0 14px;color:var(--text-dim);font-size:0.92rem;">${lang.tagline} ${lang.basics}</p>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <a class="btn primary" href="language.html?lang=${lang.id}">Start ${lang.name} Roadmap →</a>
          <button class="btn" id="finderRetry" type="button">← Pick another goal</button>
        </div>
      </div>
    `;
    document.getElementById("finderRetry").addEventListener("click", renderStart);
  }

  openBtn.addEventListener("click", () => {
    renderStart();
    modal.classList.add("open");
  });
  document.getElementById("finderCloseBtn").addEventListener("click", () => modal.classList.remove("open"));
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("open"); });
}

// ================= LANGUAGE HOME (index.html) =================
function initLanguageHome() {
  const root = document.getElementById("langGrid");
  if (!root) return;

  // Hero Live Showcase
  const heroCanvas = document.getElementById("heroViz");
  if (heroCanvas) {
    const previewMeta = {
      "sorting": "Live canvas preview: Selection & comparison sorting",
      "searching": "Live canvas preview: Binary search halving the array",
      "recursion": "Live canvas preview: Recursive call stack frames",
      "ai-ml-foundations": "Live canvas preview: Multi-layer neural network",
    };
    const initial = CONCEPTS.find((c) => c.id === "sorting") || CONCEPTS[0];
    const heroCtrl = mountViz(heroCanvas, initial);
    const capEl = document.getElementById("heroVizCaption");
    const linkEl = document.getElementById("heroVizLink");

    document.querySelectorAll("#heroVizTabs .showcase-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        document.querySelectorAll("#heroVizTabs .showcase-tab").forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        const c = CONCEPTS.find((x) => x.id === tab.dataset.id) || initial;
        heroCtrl.setConcept(c);
        if (capEl) capEl.textContent = previewMeta[c.id] || `Live canvas preview: ${c.title}`;
        if (linkEl) linkEl.href = `concept.html?id=${c.id}`;
      });
    });
  }

  // Resume Banner if student visited a concept before
  const resumeSlot = document.getElementById("resumeBannerSlot");
  const last = getLastVisited();
  if (resumeSlot && last && last.conceptId) {
    const c = CONCEPTS.find((x) => x.id === last.conceptId);
    const l = LANGUAGES.find((x) => x.id === last.langId);
    if (c) {
      const href = `concept.html?id=${c.id}${l ? `&lang=${l.id}` : ""}`;
      resumeSlot.innerHTML = `
        <div class="resume-banner reveal" style="--d: 200ms">
          <div class="rb-left">
            <span class="rb-dot"></span>
            <div>
              <div class="rb-lbl">Continue where you left off</div>
              <div class="rb-title">${c.title}${l ? ` · ${l.name} Track` : ""}</div>
            </div>
          </div>
          <a class="btn primary btn-sm" href="${href}">Resume Lesson →</a>
        </div>
      `;
    }
  }

  const state = { q: "", goal: "all" };

  function renderGrid() {
    const filtered = LANGUAGES.filter((l) => {
      const goalInfo = LANG_GOALS[l.id] || { tags: [], badge: l.paradigm };
      const goalMatch = state.goal === "all" || goalInfo.tags.includes(state.goal);
      const q = state.q.trim().toLowerCase();
      const qMatch = !q ||
        l.name.toLowerCase().includes(q) ||
        l.tagline.toLowerCase().includes(q) ||
        l.paradigm.toLowerCase().includes(q) ||
        goalInfo.badge.toLowerCase().includes(q);
      return goalMatch && qMatch;
    });

    const countMeta = document.getElementById("langCountMeta");
    if (countMeta) countMeta.textContent = `Showing ${filtered.length} of ${LANGUAGES.length} languages`;

    if (!filtered.length) {
      root.innerHTML = `<div style="grid-column:1/-1;padding:48px 0;text-align:center;color:var(--text-faint);font-family:var(--mono);">No languages match "${escapeHtml(state.q)}".</div>`;
      return;
    }

    root.innerHTML = filtered.map((l, idx) => {
      const info = LANG_GOALS[l.id] || { badge: l.paradigm };
      return `
        <a class="lang-card reveal" href="language.html?lang=${l.id}" style="--lc:${l.color};--d:${Math.min(idx * 35, 320)}ms">
          <div class="lang-card-top">
            <div class="badge">${l.name.slice(0, 2).toUpperCase()}</div>
            <span class="arrow">↗</span>
          </div>
          <h3>${l.name}</h3>
          <div class="lang-meta">${l.year} · ${l.paradigm}</div>
          <p class="tagline">${l.tagline}</p>
          <div class="lang-card-foot">
            <span class="lang-tag">${info.badge}</span>
            <span class="lang-start">60 concepts →</span>
          </div>
        </a>
      `;
    }).join("");

    enableCardSpotlights(".lang-card");
  }

  const langSearch = document.getElementById("langSearch");
  if (langSearch) {
    langSearch.addEventListener("input", (e) => {
      state.q = e.target.value;
      renderGrid();
    });
  }

  document.querySelectorAll("#goalFilterBar .chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll("#goalFilterBar .chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      state.goal = chip.dataset.goal;
      renderGrid();
    });
  });

  const total = document.getElementById("statLangTotal");
  if (total) total.textContent = LANGUAGES.length;

  renderGrid();
  initLanguageFinder();
}

// ================= LANGUAGE ROADMAP PAGE (language.html) =================
function initLanguagePage() {
  const mount = document.getElementById("langRoot");
  if (!mount) return;

  const langId = qs("lang") || "c";
  const lang = LANGUAGES.find((l) => l.id === langId) || LANGUAGES[0];
  document.title = `${lang.name} Roadmap — CODEMAP`;
  document.documentElement.style.setProperty("--tier-color", lang.color);

  const done = doneCount();
  const total = CONCEPTS.length;
  const pct = Math.round((done / total) * 100);
  const circ = 2 * Math.PI * 26;
  const offset = circ - (pct / 100) * circ;
  const nextUnlearned = CONCEPTS.find((c) => !isDone(c.id)) || CONCEPTS[0];

  const langSwitcher = LANGUAGES.map((l) => `
    <a class="lang-pill ${l.id === lang.id ? "active" : ""}" href="language.html?lang=${l.id}" style="--pc:${l.color}">${l.name}</a>
  `).join("");

  mount.innerHTML = `
    <header class="lang-hero">
      <div class="wrap">
        <div class="crumb">
          <a href="index.html">← All Languages</a>
          <span>/</span>
          <span>${lang.name} Roadmap</span>
        </div>

        <div class="lang-hero-layout">
          <div>
            <div class="lang-hero-top">
              <div class="badge-lg" style="--tier-color:${lang.color}">${lang.name.slice(0, 2).toUpperCase()}</div>
              <div>
                <h1>${lang.name}</h1>
                <p class="lang-sub">${lang.tagline}</p>
              </div>
            </div>
            <div class="lang-hero-meta">
              <div class="m">RELEASED<b>${lang.year}</b></div>
              <div class="m">PARADIGM<b>${lang.paradigm}</b></div>
              <div class="m">ROADMAP<b>${total} concepts</b></div>
            </div>
          </div>

          <div class="mastery-card">
            <div class="ring-wrap">
              <svg viewBox="0 0 66 66">
                <circle class="ring-bg" cx="33" cy="33" r="26"></circle>
                <circle class="ring-fg" cx="33" cy="33" r="26" stroke-dasharray="${circ.toFixed(2)}" stroke-dashoffset="${offset.toFixed(2)}"></circle>
              </svg>
              <div class="ring-pct">${pct}%</div>
            </div>
            <div class="mastery-info">
              <div class="m-title">Your CS Mastery</div>
              <div class="m-val">${done} of ${total} learned</div>
              <a class="btn primary btn-sm" href="concept.html?id=${nextUnlearned.id}&lang=${lang.id}">
                ${done > 0 ? `Next: ${nextUnlearned.title} →` : `Start Tier 0 →`}
              </a>
            </div>
          </div>
        </div>

        <div class="lang-strip" aria-label="Switch language">${langSwitcher}</div>
      </div>
    </header>

    <section class="wrap dna-section">
      <div class="dna-header">
        <div class="dna-tabs" id="dnaTabs">
          <button class="dna-tab active" data-tab="overview" type="button">Overview &amp; Basics</button>
          <button class="dna-tab" data-tab="uses" type="button">Where Used &amp; Pros</button>
          <button class="dna-tab" data-tab="security" type="button">Security Notes</button>
          <button class="dna-tab" data-tab="hello" type="button">Hello, World!</button>
        </div>
      </div>
      <div id="dnaContent"></div>
    </section>

    <div class="wrap">
      <div class="section-toolbar">
        <div class="filterbar" id="diffFilters">
          <button class="chip active" data-diff="all" type="button">All Levels</button>
          <button class="chip" data-diff="Foundation" type="button">Foundation</button>
          <button class="chip" data-diff="Easy" type="button">Easy</button>
          <button class="chip" data-diff="Medium" type="button">Medium</button>
          <button class="chip" data-diff="Hard" type="button">Hard</button>
        </div>
        <div class="filterbar" id="statusFilters">
          <button class="chip active" data-status="all" type="button">All</button>
          <button class="chip" data-status="todo" type="button">To Learn</button>
          <button class="chip" data-status="done" type="button">✓ Learned</button>
          <button class="chip" data-status="saved" type="button">★ Bookmarked</button>
        </div>
      </div>
    </div>

    <div class="wrap">
      <div id="roadmap" class="roadmap"></div>
    </div>
  `;

  // Language DNA Tabs (supports both rich languages-data.js objects & plain strings)
  const dnaContent = document.getElementById("dnaContent");
  const historyText = typeof lang.history === "string" ? lang.history : (lang.history && lang.history.content) || "";
  const basicsText = lang.basics || `${lang.typed || "Typed"} · ${lang.compiled ? "Compiled" : "Interpreted"} · Created by ${lang.creator || "industry pioneers"} (${lang.year}).`;
  const renderListItems = (arr) => (arr || []).map((item) =>
    typeof item === "string"
      ? `<li>${item}</li>`
      : `<li><strong>${item.title || item.name || ""}:</strong> ${item.desc || item.description || ""}</li>`
  ).join("");
  const securityHtml = typeof lang.security === "string"
    ? `<p>${lang.security}</p>`
    : `<ul>${((lang.security && lang.security.features) || []).map((f) =>
        `<li><strong>${f.feature}</strong> ${f.risk ? `<span class="lang-tag" style="margin-left:6px;">${f.risk}</span>` : ""}<br><span style="color:var(--text-dim)">${f.desc}</span></li>`
      ).join("")}</ul>`;
  const helloCode = lang.hello || `// Hello, World! in ${lang.name}\n// Ready to explore ${total} concepts`;

  function renderDna(tab) {
    if (tab === "overview") {
      dnaContent.innerHTML = `
        <div class="dna-body reveal">
          <div class="panel"><h2>History &amp; Origin</h2><p style="white-space:pre-line">${historyText}</p></div>
          <div class="panel"><h2>Language Basics</h2><p>${basicsText}</p></div>
        </div>
      `;
    } else if (tab === "uses") {
      dnaContent.innerHTML = `
        <div class="dna-body reveal">
          <div class="panel"><h2>Where It's Used</h2><ul>${renderListItems(lang.applications)}</ul></div>
          <div class="panel"><h2>Why Students Learn It</h2><ul>${renderListItems(lang.advantages)}</ul></div>
        </div>
      `;
    } else if (tab === "security") {
      dnaContent.innerHTML = `
        <div class="dna-body reveal">
          <div class="panel analogy wide"><h2>Security &amp; Safety Notes</h2>${securityHtml}</div>
        </div>
      `;
    } else {
      dnaContent.innerHTML = `
        <div class="dna-body reveal">
          <div class="panel wide">
            <div class="code-header">
              <h2 style="margin:0;">Hello, World! in ${lang.name}</h2>
              <div style="display:flex;gap:8px;">
                <button class="btn btn-sm" id="runHelloBtn" type="button">▶ Run Preview</button>
                <button class="btn btn-sm" id="copyHelloBtn" type="button">Copy Code</button>
              </div>
            </div>
            <div class="code-wrap">
              <pre class="code-block">${highlightCode(helloCode)}</pre>
            </div>
            <div class="terminal-output" id="helloOutput">&gt; Hello, World!<br><span style="color:var(--text-faint);font-size:0.72rem;">Process exited with status 0</span></div>
          </div>
        </div>
      `;
      attachCopyHandler(document.getElementById("copyHelloBtn"), () => helloCode);
      document.getElementById("runHelloBtn").addEventListener("click", () => {
        document.getElementById("helloOutput").classList.add("show");
      });
    }
  }
  renderDna("overview");
  document.querySelectorAll("#dnaTabs .dna-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#dnaTabs .dna-tab").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderDna(btn.dataset.tab);
    });
  });

  initRoadmap({ lang: lang.id, tierColor: lang.color });
}

// ================= ROADMAP GRID (language.html) =================
function initRoadmap(opts = {}) {
  const root = document.getElementById("roadmap");
  if (!root) return;
  const langParam = opts.lang ? `&lang=${opts.lang}` : "";
  const params = { q: "", diff: "all", status: "all" };

  function render() {
    root.innerHTML = "";
    TIERS.forEach((tier, tIdx) => {
      const tierAll = CONCEPTS.filter((c) => c.tier === tier.id);
      const tierDoneCount = tierAll.filter((c) => isDone(c.id)).length;
      const tierPct = tierAll.length ? Math.round((tierDoneCount / tierAll.length) * 100) : 0;

      const items = tierAll
        .filter((c) => params.diff === "all" || c.difficulty === params.diff)
        .filter((c) => {
          if (params.status === "done") return isDone(c.id);
          if (params.status === "todo") return !isDone(c.id);
          if (params.status === "saved") return isBookmarked(c.id);
          return true;
        })
        .filter((c) => c.title.toLowerCase().includes(params.q.toLowerCase()));

      if (items.length === 0) return;

      const row = document.createElement("div");
      row.className = "tier-row reveal";
      row.style.setProperty("--tier-color", opts.tierColor || tier.color);
      row.style.setProperty("--d", `${Math.min(tIdx * 45, 280)}ms`);

      const head = document.createElement("div");
      head.className = "tier-head";
      head.innerHTML = `
        <div class="tier-head-left">
          <span class="num">TIER ${tier.id}</span>
          <h2>${tier.name}</h2>
          <span class="count">${items.length} concepts</span>
        </div>
        <div class="tier-progress">
          <span>${tierDoneCount}/${tierAll.length}</span>
          <span class="tbar"><i style="width:${tierPct}%"></i></span>
        </div>
      `;
      row.appendChild(head);

      const grid = document.createElement("div");
      grid.className = "node-grid";
      items.forEach((c) => {
        const done = isDone(c.id);
        const saved = isBookmarked(c.id);
        const globalNum = CONCEPTS.findIndex((x) => x.id === c.id) + 1;
        const a = document.createElement("a");
        a.href = `concept.html?id=${c.id}${langParam}`;
        a.className = "node" + (done ? " done" : "");
        a.style.setProperty("--tier-color", opts.tierColor || tier.color);
        a.innerHTML = `
          <div class="node-top">
            <span class="diff">${c.difficulty}</span>
            <span class="node-badges">
              ${saved ? '<span class="node-bm" title="Bookmarked">★</span>' : ""}
              ${done ? '<span class="node-check" title="Learned">✓</span>' : `<span style="color:var(--text-faint);font-size:0.68rem">#${String(globalNum).padStart(2, "0")}</span>`}
            </span>
          </div>
          <h3>${c.title}</h3>
          <div class="node-foot">
            <span>${VIZ_LABELS[c.viz] || "Interactive"}</span>
            <span>Open →</span>
          </div>
        `;
        grid.appendChild(a);
      });
      row.appendChild(grid);
      root.appendChild(row);
    });

    if (root.children.length === 0) {
      root.innerHTML = `<p style="color:var(--text-faint);font-family:var(--mono);padding:46px 0;text-align:center;">No concepts match your current filter.</p>`;
    }
    updateProgressPill();
  }

  const search = document.getElementById("search");
  if (search) search.addEventListener("input", (e) => { params.q = e.target.value; render(); });

  document.querySelectorAll("#diffFilters .chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll("#diffFilters .chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      params.diff = chip.dataset.diff;
      render();
    });
  });

  document.querySelectorAll("#statusFilters .chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll("#statusFilters .chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      params.status = chip.dataset.status;
      render();
    });
  });

  render();
}

// ================= CONCEPT PAGE (concept.html) =================
function initConceptPage() {
  const mount = document.getElementById("conceptRoot");
  if (!mount) return;

  const id = qs("id");
  const langId = qs("lang");
  const lang = LANGUAGES.find((l) => l.id === langId);
  const idx = CONCEPTS.findIndex((c) => c.id === id);
  const concept = CONCEPTS[idx];

  if (!concept) {
    mount.innerHTML = `<div class="wrap" style="padding:70px 0;text-align:center;"><h2>Concept not found</h2><p><a href="index.html" class="btn primary">← Back to Languages</a></p></div>`;
    return;
  }

  setLastVisited(concept.id, lang ? lang.id : null);

  const tier = TIERS.find((t) => t.id === concept.tier);
  const tierColor = (lang && lang.color) || tier.color;
  document.title = `${concept.title} — CODEMAP`;
  document.documentElement.style.setProperty("--tier-color", tierColor);

  const backHref = lang ? `language.html?lang=${lang.id}` : "index.html";
  const backLabel = lang ? `← ${lang.name} Roadmap` : "← All Languages";
  const langQS = lang ? `&lang=${lang.id}` : "";
  const prev = CONCEPTS[idx - 1];
  const next = CONCEPTS[idx + 1];

  const complexity = (typeof COMPLEXITY !== "undefined") ? COMPLEXITY[concept.id] : null;
  const complexityHtml = complexity ? `
    <div class="complexity-badges">
      <span class="cbadge" style="--tier-color:${tierColor}"><b>Time</b>${complexity.time}</span>
      <span class="cbadge" style="--tier-color:${tierColor}"><b>Space</b>${complexity.space}</span>
    </div>` : "";

  const doneNow = isDone(concept.id);
  const savedNow = isBookmarked(concept.id);

  mount.innerHTML = `
    <header class="concept-header">
      <div class="wrap">
        <div class="crumb">
          <a href="${backHref}">${backLabel}</a>
          <span>/</span>
          <span>Tier ${tier.id}: ${tier.name}</span>
          <span>/</span>
          <span>Lesson ${idx + 1} of ${CONCEPTS.length}</span>
        </div>
        <span class="tag" style="--tier-color:${tierColor}">${concept.difficulty} · Tier ${tier.id}</span>
        <h1>${concept.title}</h1>
        <div class="header-actions">
          <button class="btn ${doneNow ? "done-state" : "primary"}" id="doneBtn" type="button">
            ${doneNow ? "✓ Learned" : "Mark as Learned"}
          </button>
          <button class="btn ${savedNow ? "bookmark-active" : ""}" id="bookmarkBtn" type="button">
            ${savedNow ? "★ Bookmarked" : "☆ Bookmark for Review"}
          </button>
          <div class="shortcut-bar" aria-hidden="true">
            <span><kbd>←</kbd> <kbd>→</kbd> Navigate</span>
            <span><kbd>Space</kbd> Pause Viz</span>
            <span><kbd>M</kbd> Mark Learned</span>
          </div>
        </div>
      </div>
    </header>

    <div class="wrap concept-body">
      <div class="grid-2">
        <div>
          <div class="panel reveal" style="--d:30ms"><h2>History &amp; Origin</h2><p>${concept.history}</p></div>
          <div class="panel reveal" style="--d:70ms"><h2>Core Definition</h2><p>${concept.definition}</p></div>
          <div class="panel analogy reveal" style="--d:110ms"><h2>Aha! Real-World Analogy</h2><p>${concept.analogy}</p></div>

          <div class="panel reveal" style="--d:150ms">
            <div class="code-header">
              <h2 style="margin:0;">Code Example</h2>
              <button class="btn btn-sm" id="copyCodeBtn" type="button">Copy Code</button>
            </div>
            <div class="code-tabs" id="codeTabs"></div>
            <div class="code-wrap">
              <pre class="code-block" id="codeBlock"></pre>
            </div>
            <div id="codeNote" class="viz-caption" style="text-align:left;margin-top:8px;"></div>
          </div>

          <div class="panel reveal" style="--d:190ms"><h2>Where It's Used in the Real World</h2><p>${concept.application}</p></div>

          <div class="panel reveal" style="--d:230ms" id="quizPanel">
            <h2>Quick Check Quiz</h2>
            <div id="quizArea"></div>
          </div>

          <div class="panel reveal" style="--d:270ms">
            <h2>My Study Notes</h2>
            <textarea class="notes-textarea" id="studentNotes" placeholder="Jot down a personal reminder, exam tip, or mnemonic for ${concept.title}…"></textarea>
            <div class="notes-status">
              <span>Saved locally in your browser</span>
              <span id="notesSavedState">Ready</span>
            </div>
          </div>
        </div>

        <div>
          <div class="viz-panel reveal" style="--d:90ms">
            <div class="viz-head">
              <h2>Interactive Visualization</h2>
              <span class="live-badge" id="vizLiveBadge">● LIVE</span>
            </div>
            ${complexityHtml}
            <canvas id="viz"></canvas>
            <div class="viz-controls">
              <div class="viz-btn-group">
                <button class="viz-ctrl-btn" id="vizPlayBtn" type="button">⏸ Pause</button>
                <button class="viz-ctrl-btn" id="vizRestartBtn" type="button">↺ Restart</button>
              </div>
              <div class="viz-btn-group" id="vizSpeedGroup">
                <button class="viz-ctrl-btn" data-speed="0.5" type="button">0.5×</button>
                <button class="viz-ctrl-btn active" data-speed="1" type="button">1×</button>
                <button class="viz-ctrl-btn" data-speed="2" type="button">2×</button>
              </div>
            </div>
            <div class="viz-caption">${VIZ_LABELS[concept.viz] || "Animation"} — ${concept.title.toLowerCase()} in motion</div>
          </div>
        </div>
      </div>

      <div class="pn-nav">
        ${prev ? `<a class="pn-card prev" id="prevLink" href="concept.html?id=${prev.id}${langQS}"><div class="lbl">← Previous Lesson</div><div class="ttl">${prev.title}</div></a>` : `<div></div>`}
        ${next ? `<a class="pn-card next" id="nextLink" href="concept.html?id=${next.id}${langQS}"><div class="lbl">Next Lesson →</div><div class="ttl">${next.title}</div></a>` : `<div></div>`}
      </div>
    </div>
  `;

  // Done button
  const doneBtn = document.getElementById("doneBtn");
  function handleToggleDone() {
    const done = toggleDone(concept.id);
    doneBtn.textContent = done ? "✓ Learned" : "Mark as Learned";
    doneBtn.classList.toggle("done-state", done);
    doneBtn.classList.toggle("primary", !done);
    updateProgressPill();
    if (done) burstConfetti(doneBtn);
  }
  doneBtn.addEventListener("click", handleToggleDone);

  // Bookmark button
  const bmBtn = document.getElementById("bookmarkBtn");
  bmBtn.addEventListener("click", () => {
    const saved = toggleBookmark(concept.id);
    bmBtn.textContent = saved ? "★ Bookmarked" : "☆ Bookmark for Review";
    bmBtn.classList.toggle("bookmark-active", saved);
  });

  // Code tabs + syntax highlight + copy
  const langs = Object.keys(concept.code).filter((l) => concept.code[l]);
  const tabsEl = document.getElementById("codeTabs");
  const blockEl = document.getElementById("codeBlock");
  const noteEl = document.getElementById("codeNote");
  let activeLang = (lang && langs.includes(lang.id)) ? lang.id : langs[0];
  if (lang && !langs.includes(lang.id)) {
    noteEl.textContent = `Showing ${LABEL_MAP[activeLang]} example — the exact same ${concept.title.toLowerCase()} logic applies in ${lang.name}.`;
  }
  function renderCode() {
    tabsEl.innerHTML = langs.map((l) => `<button class="code-tab ${l === activeLang ? "active" : ""}" data-lang="${l}" type="button">${LABEL_MAP[l] || l}</button>`).join("");
    blockEl.innerHTML = highlightCode(concept.code[activeLang]);
    tabsEl.querySelectorAll(".code-tab").forEach((btn) => {
      btn.addEventListener("click", () => { activeLang = btn.dataset.lang; renderCode(); });
    });
  }
  renderCode();
  attachCopyHandler(document.getElementById("copyCodeBtn"), () => concept.code[activeLang] || "");

  // Personal Study Notes
  const notesEl = document.getElementById("studentNotes");
  const notesStatus = document.getElementById("notesSavedState");
  notesEl.value = getNote(concept.id);
  let noteTimer = null;
  notesEl.addEventListener("input", () => {
    notesStatus.textContent = "Saving…";
    clearTimeout(noteTimer);
    noteTimer = setTimeout(() => {
      saveNote(concept.id, notesEl.value);
      notesStatus.textContent = notesEl.value.trim() ? "✓ Saved" : "Cleared";
    }, 250);
  });

  // Visualization Studio controls
  const vizCtrl = mountViz(document.getElementById("viz"), concept);
  const playBtn = document.getElementById("vizPlayBtn");
  const liveBadge = document.getElementById("vizLiveBadge");
  function syncPlayState(paused) {
    playBtn.textContent = paused ? "▶ Play" : "⏸ Pause";
    liveBadge.textContent = paused ? "❚❚ PAUSED" : "● LIVE";
    liveBadge.classList.toggle("paused", paused);
  }
  playBtn.addEventListener("click", () => syncPlayState(vizCtrl.togglePlay()));
  document.getElementById("vizRestartBtn").addEventListener("click", () => vizCtrl.restart());
  document.querySelectorAll("#vizSpeedGroup .viz-ctrl-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#vizSpeedGroup .viz-ctrl-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      vizCtrl.setSpeed(Number(btn.dataset.speed));
    });
  });

  // Quick Check Quiz
  function renderQuiz() {
    const others = CONCEPTS.filter((c) => c.id !== concept.id);
    const shuffled = others.slice().sort(() => Math.random() - 0.5).slice(0, 2);
    const options = [{ text: concept.definition, correct: true }, ...shuffled.map((o) => ({ text: o.definition, correct: false }))]
      .sort(() => Math.random() - 0.5);
    const letters = ["A", "B", "C"];
    const quizArea = document.getElementById("quizArea");
    quizArea.innerHTML = `
      <div class="quiz-q">Which definition accurately explains <strong>${concept.title}</strong>?</div>
      <div class="quiz-opts">
        ${options.map((o, i) => `
          <button class="quiz-opt" data-correct="${o.correct}" type="button">
            <span class="opt-letter">${letters[i]}</span>
            <span>${o.text}</span>
          </button>
        `).join("")}
      </div>
      <div class="quiz-foot">
        <div class="quiz-feedback" id="quizFeedback">Pick an option to check your understanding.</div>
        <button class="btn btn-sm" id="quizRetryBtn" type="button">↻ New Mix</button>
      </div>
    `;
    quizArea.querySelectorAll(".quiz-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        const correct = btn.dataset.correct === "true";
        quizArea.querySelectorAll(".quiz-opt").forEach((b) => { b.disabled = true; });
        btn.classList.add(correct ? "correct" : "wrong");
        const fb = document.getElementById("quizFeedback");
        if (correct) {
          fb.style.color = "var(--emerald)";
          fb.textContent = "✓ Spot on! Great understanding.";
          burstConfetti(btn);
        } else {
          fb.style.color = "var(--rose)";
          fb.textContent = "✗ Close — review the highlighted green answer.";
          quizArea.querySelectorAll(".quiz-opt").forEach((b) => {
            if (b.dataset.correct === "true") b.classList.add("correct");
          });
        }
      });
    });
    document.getElementById("quizRetryBtn").addEventListener("click", renderQuiz);
  }
  renderQuiz();

  // Keyboard shortcuts for study flow
  document.addEventListener("keydown", (e) => {
    const tag = (e.target && e.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA" || e.ctrlKey || e.metaKey || e.altKey) return;
    if (document.querySelector(".modal-backdrop.open")) return;

    if (e.key === "ArrowLeft" && prev) {
      window.location.href = `concept.html?id=${prev.id}${langQS}`;
    } else if (e.key === "ArrowRight" && next) {
      window.location.href = `concept.html?id=${next.id}${langQS}`;
    } else if (e.code === "Space") {
      e.preventDefault();
      syncPlayState(vizCtrl.togglePlay());
    } else if (e.key.toLowerCase() === "m") {
      handleToggleDone();
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initCommandPalette();
  initLanguageHome();
  initLanguagePage();
  if (!document.getElementById("langRoot") && document.getElementById("roadmap")) {
    initRoadmap();
  }
  initConceptPage();
  updateProgressPill();
});
