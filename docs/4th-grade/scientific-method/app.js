(() => {
  "use strict";
  // ================================================================ CONTENT (from her Scientific Method notetaking guide)
  // [word] marks a blank. kind "step" = one of the 6 steps (long phrase).
  const LINES = [
    { t: "The Scientific Method is a [systematic] approach to answering a question by [experiment]." },
    { t: "The 6 steps of the scientific method are:", head: true },
    { t: "Step 1: [Make observations & ask a question]", step: 1 },
    { t: "Step 2: [Gather information / conduct research]", step: 2 },
    { t: "Step 3: [Form a hypothesis]", step: 3 },
    { t: "Step 4: [Test my hypothesis]", step: 4 },
    { t: "Step 5: [Results: Analyze my data]", step: 5 },
    { t: "Step 6: [Make conclusions and share results]", step: 6 },
    { t: "In Step 1, scientists begin by [paying] close [attention] to things around them, and thinking of [questions] based on what they observe." },
    { t: "A [hypothesis] is a statement that can be [proven] by experiment." },
    { t: "In an experiment, variables are [factors] that are subject to change." },
    { t: "The goal of an experiment is to test for the [relationship] between two [variables]." },
    { t: "There are 3 types of variables:", head: true },
    { t: "[Independent] variables: These are intentionally changed by the scientist.", vt: true },
    { t: "[Dependent] variables: These are expected to change when we change the [independent] variable.", vt: true },
    { t: "[Controlled] variables: These should never change in an experiment.", vt: true },
    { t: "Experiments must always follow procedures that are: [Measurable], [Reliable], and [Repeatable].", proc: true },
    { t: "During the Analyze Results step of the scientific method, scientists create a [table] and [graphs] to compare their results." },
    { t: "A [conclusion] is where a scientist states if his or her [hypothesis] was proven correct." },
    { t: "Scientists always [share] [their] [findings] with other people after completing an experiment." },
  ];
  // Typing a whole step: accept it if it has these key words (spelled right). Official wording is shown after.
  const STEP_KEYS = { 1: [["observ"], ["question"]], 2: [["research", "information", "info"]], 3: [["hypothesis"]], 4: [["test"]], 5: [["analy", "data", "result"]], 6: [["conclusion"], ["share"]] };

  // EXTRA (not on the sheet): simple experiments to practice the 3 types of variables
  const EXPERIMENTS = [
    { name: "Plant experiment", q: "Does the amount of water change how tall a bean plant grows?",
      v: [["the amount of water each plant gets", "Independent"], ["how tall the plant grows", "Dependent"], ["the type of seed, the pot size, and the sunlight", "Controlled"]] },
    { name: "Paper airplane experiment", q: "Do bigger wings make a paper airplane fly farther?",
      v: [["the size of the wings", "Independent"], ["how far the airplane flies", "Dependent"], ["the kind of paper and the person throwing it", "Controlled"]] },
    { name: "Ice cube experiment", q: "Does salt make an ice cube melt faster?",
      v: [["whether salt is added to the ice cube", "Independent"], ["how long the ice cube takes to melt", "Dependent"], ["the size of the ice cubes and the room temperature", "Controlled"]] },
  ];
  // ================================================================ end of CONTENT

  // Parse blanks
  const BLANKS = [];
  LINES.forEach((ln, li) => {
    ln.parts = ln.t.split(/(\[[^\]]+\])/).filter(Boolean).map(s => {
      if (s[0] !== "[") return s;
      const b = { id: "b" + (BLANKS.length + 1), word: s.slice(1, -1), line: li, step: ln.step };
      BLANKS.push(b);
      return b;
    });
  });
  const STEPS = BLANKS.filter(b => b.step).map(b => b.word);
  const VTYPES = ["Independent", "Dependent", "Controlled"];
  const SINGLE = [...new Set(BLANKS.filter(b => !b.step).map(b => b.word.toLowerCase()))];

  // Questions
  const Q = [];
  for (const b of BLANKS) {
    Q.push({ id: "wb-" + b.id, mode: "bank", blank: b, answer: b.word });
    Q.push({ id: "ty-" + b.id, mode: "type", blank: b, answer: b.word });
  }
  const ORDER_ID = "order-steps";
  EXPERIMENTS.forEach((e, ei) => e.v.forEach(([thing, type], vi) =>
    Q.push({ id: `var-${ei}-${vi}`, mode: "vars", exp: e, thing, answer: type })));
  const ALLIDS = [...Q.map(q => q.id), ORDER_ID];

  const MASTER = 3, KEY = "scimethod_stats";
  const panel = document.getElementById("panel");
  let stats = {};
  try { stats = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch {}
  const stat = id => stats[id] || { box: 0 };
  function record(id, firstTry) {
    const s = stats[id] ||= { box: 0, right: 0, wrong: 0 };
    if (firstTry) { s.right++; s.box = Math.min(MASTER, s.box + 1); } else { s.wrong++; s.box = Math.max(0, s.box - 1); }
    try { localStorage.setItem(KEY, JSON.stringify(stats)); } catch {}
  }
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const weakFirst = qs => shuffle([...qs]).sort((a, b) => stat(a.id).box - stat(b.id).box);
  const header = r => `<div class="row"><span class="muted">Question ${Math.min(r.i + 1, r.qs.length)} of ${r.qs.length}</span>
    <span class="muted" style="margin-left:auto">Score: ${r.score}</span></div><div class="bar"><div style="width:${100 * r.i / r.qs.length}%"></div></div>`;

  // Sentence with one blank as the gap, the other blanks filled in
  function sentenceHtml(b, filled) {
    return `<div class="sentence">${LINES[b.line].parts.map(p => typeof p === "string" ? esc(p)
      : p === b ? `<span class="gap ${filled ? "filled" : ""}">${filled ? esc(p.word) : "?"}</span>` : `<span class="other">${esc(p.word)}</span>`).join("")}</div>`;
  }
  function choicesFor(b) {
    const ln = LINES[b.line];
    if (b.step) return shuffle([b.word, ...shuffle(STEPS.filter(s => s !== b.word)).slice(0, 3)]);
    if (ln.vt) return shuffle([...VTYPES]).map(w => b.word === b.word.toLowerCase() ? w.toLowerCase() : w);
    if (ln.proc) return shuffle([b.word, ...["Random", "Secret", "Quick"]]);
    const others = shuffle(SINGLE.filter(w => w !== b.word.toLowerCase() && !VTYPES.map(v => v.toLowerCase()).includes(w)
      && !LINES[b.line].parts.some(p => typeof p !== "string" && p.word.toLowerCase() === w))).slice(0, 3);
    return shuffle([b.word, ...others]);
  }

  function startScreen(mode, title, intro) {
    const all = Q.filter(q => q.mode === mode), weak = all.filter(q => stat(q.id).box < MASTER);
    const size = Math.min(10, all.length);
    panel.innerHTML = `<h2>${title}</h2><p>${intro}</p>
      <button class="btn primary" id="go">Start (${size} questions)</button>
      <button class="btn" id="go-all">All ${all.length} in order</button>
      ${all.some(q => stats[q.id]) && weak.length && weak.length < all.length ? `<button class="btn" id="go-weak">Practice weak spots (${weak.length})</button>` : ""}
      <p class="muted">Quick rounds ask the ones you know least first.</p>`;
    panel.querySelector("#go").onclick = () => modeObj.begin(weakFirst(all).slice(0, size));
    panel.querySelector("#go-all").onclick = () => modeObj.begin([...all]);
    const gw = panel.querySelector("#go-weak"); if (gw) gw.onclick = () => modeObj.begin(weakFirst(weak));
  }
  function endScreen(r, mode, title, intro) {
    const n = r.qs.length, pct = Math.round(100 * r.score / n);
    panel.innerHTML = `<h2>Round complete!</h2><div class="big">${r.score} / ${n}</div>
      <p>${pct === 100 ? "Perfect score! 🔬" : pct >= 80 ? "Great job! ⭐" : pct >= 50 ? "Good work -- keep practicing!" : "Nice try -- practice makes perfect!"}</p>
      ${r.missed.length ? `<p class="muted">To review:</p><ul>${r.missed.map(id => { const q = Q.find(x => x.id === id); return `<li><b>${esc(q.answer)}</b>${q.thing ? " -- " + esc(q.thing) : ""}</li>`; }).join("")}</ul>
      <button class="btn primary" id="again-miss">Practice these ${r.missed.length}</button>` : ""}
      <button class="btn" id="again">Play again</button>`;
    const am = panel.querySelector("#again-miss"); if (am) am.onclick = () => modeObj.begin(r.missed.map(id => Q.find(q => q.id === id)));
    panel.querySelector("#again").onclick = () => startScreen(mode, title, intro);
  }

  const modes = {};
  function sheetHtml(hide) {
    return `<div class="sheet ${hide ? "hideans" : ""}"><h3>The Scientific Method Notes</h3>${LINES.map(ln =>
      `<p class="${ln.step ? "step" : ""}">${ln.head ? "<b>" : ""}${ln.parts.map(p => typeof p === "string" ? esc(p) : `<span class="fill">${esc(p.word)}</span>`).join("")}${ln.head ? "</b>" : ""}</p>`).join("")}</div>`;
  }
  modes.learn = {
    enter() {
      panel.innerHTML = `<h2>Learn</h2>
        <label style="display:flex;gap:8px;align-items:center;font-size:17px;margin:6px 0;cursor:pointer"><input type="checkbox" id="hide" style="width:22px;height:22px;flex:none"> Hide the answers (tap a blank to check it)</label>
        <div id="sheet">${sheetHtml(false)}</div>
        <div class="row"><button class="btn small" id="p-bank">Print worksheet (with word bank)</button>
          <button class="btn small" id="p-blank">Print worksheet (no word bank)</button>
          <button class="btn small" id="p-key">Print answer key</button></div>`;
      const hide = panel.querySelector("#hide");
      hide.onchange = () => { panel.querySelector("#sheet").innerHTML = sheetHtml(hide.checked); };
      panel.querySelector("#sheet").addEventListener("click", e => { const f = e.target.closest(".fill"); if (f) f.classList.toggle("shown"); });
      panel.querySelector("#p-bank").onclick = () => printSheet("bank");
      panel.querySelector("#p-blank").onclick = () => printSheet("blank");
      panel.querySelector("#p-key").onclick = () => printSheet("key");
    },
  };

  const BANK_INFO = ["Fill in the blank (word bank)", "Read the sentence and tap the missing word from the word bank."];
  modes.bank = {
    enter() { startScreen("bank", ...BANK_INFO); },
    begin(qs) { this.r = { qs, i: 0, score: 0, missed: [] }; this.ask(); },
    ask() {
      const r = this.r; if (r.i >= r.qs.length) return endScreen(r, "bank", ...BANK_INFO);
      const q = r.qs[r.i], opts = choicesFor(q.blank);
      panel.innerHTML = `${header(r)}${sentenceHtml(q.blank, false)}<p class="muted">Word bank:</p>
        <div class="bank ${opts.some(o => o.length > 20) ? "wide" : ""}">${opts.map(o => `<button class="btn" data-a="${esc(o)}">${esc(o)}</button>`).join("")}</div>
        <div class="fb" id="fb"></div><div id="after"></div>`;
      panel.querySelectorAll("[data-a]").forEach(b => b.onclick = () => this.answer(b, q));
    },
    answer(btn, q) {
      const r = this.r, ok = btn.dataset.a.toLowerCase() === q.answer.toLowerCase();
      record(q.id, ok); if (ok) r.score++; else r.missed.push(q.id);
      panel.querySelectorAll("[data-a]").forEach(b => { b.disabled = true; if (b.dataset.a.toLowerCase() === q.answer.toLowerCase()) b.classList.add("right"); else if (b === btn) b.classList.add("nope"); });
      panel.querySelector(".sentence").outerHTML = sentenceHtml(q.blank, true);
      const fb = panel.querySelector("#fb"); fb.className = "fb " + (ok ? "good" : "bad"); fb.textContent = ok ? "Correct!" : `The answer is: ${q.answer}`;
      const next = () => { r.i++; this.ask(); };
      if (ok) setTimeout(next, 1100);
      else { panel.querySelector("#after").innerHTML = `<button class="btn primary" id="next">Next</button>`; panel.querySelector("#next").onclick = next; }
    },
  };

  // Typing: strict spelling (capitals don't matter; graph/graphs both OK). Whole steps: key words must be there.
  const norm = s => s.toLowerCase().replace(/&/g, " and ").replace(/[^a-z ]/g, " ").replace(/\s+/g, " ").trim();
  function typedOk(b, v) {
    const t = norm(v);
    if (b.step) return STEP_KEYS[b.step].every(alts => alts.some(k => t.includes(k)));
    const w = norm(b.word);
    return t === w || t === w + "s" || t + "s" === w;
  }
  const diffHtml = (want, got) => [...want].map((c, i) => got[i] !== undefined && got[i].toLowerCase() === c.toLowerCase() ? esc(c) : `<span class="x">${esc(c)}</span>`).join("");
  const TYPE_INFO = ["Fill in the blank (no word bank) ★", "The harder round! Type the missing word. Spelling counts (capital letters don't). For the 6 steps, use the key words, like \"Form a hypothesis.\""];
  modes.type = {
    enter() { startScreen("type", ...TYPE_INFO); },
    begin(qs) { this.r = { qs, i: 0, score: 0, missed: [] }; this.ask(); },
    ask() {
      const r = this.r; if (r.i >= r.qs.length) return endScreen(r, "type", ...TYPE_INFO);
      const q = r.qs[r.i]; r.wrong = false; r.done = false;
      panel.innerHTML = `${header(r)}${sentenceHtml(q.blank, false)}
        <input class="answer" id="ans" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" placeholder="Type the missing ${q.blank.step ? "step" : "word"}">
        <button class="btn primary" id="check">Check</button><div class="fb" id="fb"></div><div id="after"></div>`;
      const inp = panel.querySelector("#ans");
      inp.addEventListener("keydown", e => { if (e.key === "Enter") this.check(); });
      panel.querySelector("#check").onclick = () => this.check();
      if (window.matchMedia("(pointer: fine)").matches) inp.focus();
    },
    check() {
      const r = this.r, q = r.qs[r.i]; if (r.done) return;
      const inp = panel.querySelector("#ans"), fb = panel.querySelector("#fb"), v = inp.value; if (!v.trim()) return;
      if (typedOk(q.blank, v)) {
        r.done = true; const first = !r.wrong; record(q.id, first); if (first) r.score++; else r.missed.push(q.id);
        panel.querySelector(".sentence").outerHTML = sentenceHtml(q.blank, true);
        fb.className = "fb good"; fb.textContent = first ? "Correct!" : "Now you've got it!";
        panel.querySelector("#after").innerHTML = q.blank.step && norm(v) !== norm(q.answer) ? `<p class="muted">The notes say: <b>${esc(q.answer)}</b></p>` : "";
        inp.blur();
        setTimeout(() => { r.i++; this.ask(); }, first ? 1200 : 1500);
      } else {
        r.wrong = true; fb.className = "fb bad"; fb.textContent = "Not quite. The answer is:";
        panel.querySelector("#after").innerHTML = q.blank.step
          ? `<p class="diff" style="font-size:19px">${esc(q.answer)}</p><p class="muted">Type it (or its key words) to keep going.</p>`
          : `<p class="diff">${diffHtml(q.answer, v.trim())}</p><p class="muted">Type it correctly to keep going.</p>`;
        inp.select();
      }
    },
  };

  // Steps in order: tap the 6 steps from first to last, against the clock
  modes.order = {
    enter() {
      const best = localStorage.getItem("scimethod_order_best");
      panel.innerHTML = `<h2>Steps in Order</h2><p>Tap the 6 steps of the scientific method in the right order, from Step 1 to Step 6. Go as fast as you can!</p>
        ${best ? `<p class="muted">Your best time: <b>${(best / 1000).toFixed(1)} seconds</b></p>` : ""}
        <button class="btn primary" id="go">Start</button>`;
      panel.querySelector("#go").onclick = () => this.begin();
    },
    begin() {
      this.g = { next: 1, misses: 0, t0: performance.now() };
      const cards = shuffle(STEPS.map((s, i) => ({ s, n: i + 1 })));
      panel.innerHTML = `<div class="row"><b>Tap Step <span id="nextn">1</span></b><span class="muted" style="margin-left:auto" id="clock">0.0 s</span></div>
        <div class="order">${cards.map(c => `<button class="ocard" data-n="${c.n}">${esc(c.s)}</button>`).join("")}</div><div class="fb" id="fb"></div>`;
      clearInterval(this.timer);
      this.timer = setInterval(() => { const c = document.getElementById("clock"); if (c) c.textContent = ((performance.now() - this.g.t0) / 1000).toFixed(1) + " s"; else clearInterval(this.timer); }, 100);
      panel.querySelectorAll(".ocard").forEach(b => b.onclick = () => this.pick(b));
    },
    pick(b) {
      const g = this.g; if (b.classList.contains("done")) return;
      if (+b.dataset.n === g.next) {
        b.classList.add("done");
        b.parentNode.insertBefore(b, [...b.parentNode.children].find(x => !x.classList.contains("done")) || null);
        g.next++;
        const nn = document.getElementById("nextn"); if (nn) nn.textContent = Math.min(g.next, 6);
        if (g.next > 6) this.finish();
      } else {
        g.misses++;
        b.classList.add("wrong"); setTimeout(() => b.classList.remove("wrong"), 500);
        const fb = panel.querySelector("#fb"); fb.className = "fb bad"; fb.textContent = "Not that one yet!";
        setTimeout(() => { if (fb.textContent === "Not that one yet!") fb.textContent = ""; }, 900);
      }
    },
    finish() {
      clearInterval(this.timer);
      const ms = performance.now() - this.g.t0, best = +localStorage.getItem("scimethod_order_best") || Infinity, rec = ms < best;
      if (rec) localStorage.setItem("scimethod_order_best", Math.round(ms));
      record(ORDER_ID, this.g.misses === 0);
      const fb = panel.querySelector("#fb"); fb.className = "fb good";
      fb.innerHTML = `${rec ? "🏆 New best time! " : "All 6 in order! "}${(ms / 1000).toFixed(1)} seconds, ${this.g.misses} miss${this.g.misses === 1 ? "" : "es"}.
        <br><button class="btn primary" id="again">Play again</button>`;
      panel.querySelector("#again").onclick = () => this.begin();
    },
  };

  const VARS_INFO = ["Variables <span class=\"tag\">extra practice</span>", "Practice the 3 types of variables with some simple experiments. (These experiments aren't on your notes sheet -- they help you use what you learned.)"];
  modes.vars = {
    enter() { startScreen("vars", ...VARS_INFO); },
    begin(qs) { this.r = { qs, i: 0, score: 0, missed: [] }; this.ask(); },
    ask() {
      const r = this.r; if (r.i >= r.qs.length) return endScreen(r, "vars", ...VARS_INFO);
      const q = r.qs[r.i];
      panel.innerHTML = `${header(r)}<div class="expbox"><b>${esc(q.exp.name)}:</b> ${esc(q.exp.q)}</div>
        <div class="big">What kind of variable is <u>${esc(q.thing)}</u>?</div>
        <div class="bank wide">${VTYPES.map(o => `<button class="btn" data-a="${o}">${o}</button>`).join("")}</div>
        <div class="fb" id="fb"></div><div id="after"></div>`;
      panel.querySelectorAll("[data-a]").forEach(b => b.onclick = () => this.answer(b, q));
    },
    answer(btn, q) {
      const r = this.r, ok = btn.dataset.a === q.answer;
      record(q.id, ok); if (ok) r.score++; else r.missed.push(q.id);
      panel.querySelectorAll("[data-a]").forEach(b => { b.disabled = true; if (b.dataset.a === q.answer) b.classList.add("right"); else if (b === btn) b.classList.add("nope"); });
      const why = { Independent: "the scientist changes it on purpose", Dependent: "it changes because of the independent variable -- it's what we measure", Controlled: "it stays the same so the test is fair" }[q.answer];
      const fb = panel.querySelector("#fb"); fb.className = "fb " + (ok ? "good" : "bad");
      fb.textContent = (ok ? "Correct! " : `It's ${q.answer}: `) + (ok ? `${q.answer}: ${why}.` : `${why}.`);
      const next = () => { r.i++; this.ask(); };
      if (ok) setTimeout(next, 1500);
      else { panel.querySelector("#after").innerHTML = `<button class="btn primary" id="next">Next</button>`; panel.querySelector("#next").onclick = next; }
    },
  };

  modes.progress = {
    enter() {
      const m = id => stat(id).box >= MASTER;
      const mastered = ALLIDS.filter(m).length;
      const part = (title, ids, label) => `<p style="margin-top:14px"><b>${title}</b>: ${ids.filter(m).length} / ${ids.length} mastered</p>
        <table class="prog">${ids.map(id => `<tr><td>${esc(label(id))}</td><td class="stars">${"★".repeat(stat(id).box)}${"☆".repeat(MASTER - stat(id).box)}</td></tr>`).join("")}</table>`;
      const byId = Object.fromEntries(Q.map(q => [q.id, q]));
      const best = localStorage.getItem("scimethod_order_best");
      panel.innerHTML = `<h2>Your stars</h2><div class="big">${mastered} / ${ALLIDS.length} mastered</div>
        <div class="bar"><div style="width:${100 * mastered / ALLIDS.length}%"></div></div>
        <p class="muted">Right on the first try = +1 star. A miss = -1 star. 3 stars = mastered!</p>
        <p>Steps in Order: ${"★".repeat(stat(ORDER_ID).box)}${"☆".repeat(MASTER - stat(ORDER_ID).box)} ${best ? `(best time ${(best / 1000).toFixed(1)} s)` : ""}</p>
        ${part("Fill in (word bank)", Q.filter(q => q.mode === "bank").map(q => q.id), id => byId[id].answer)}
        ${part("Fill in (no word bank) ★", Q.filter(q => q.mode === "type").map(q => q.id), id => byId[id].answer)}
        ${part("Variables", Q.filter(q => q.mode === "vars").map(q => q.id), id => `${byId[id].thing}: ${byId[id].answer}`)}
        <p><button class="btn small" id="reset">Reset stars</button></p>`;
      panel.querySelector("#reset").onclick = () => { if (confirm("Erase all stars and start over?")) { stats = {}; localStorage.removeItem(KEY); this.enter(); } };
    },
  };

  // Worksheet: "bank" (with word bank), "blank" (no word bank), "key" (answers filled in)
  function printSheet(kind) {
    const sheet = document.getElementById("worksheet");
    const words = shuffle([...new Set(BLANKS.filter(b => !b.step).map(b => b.word.toLowerCase()))]);
    const steps = shuffle([...STEPS]);
    sheet.innerHTML = `<h2>The Scientific Method Notes${kind === "key" ? " -- Answer key" : kind === "bank" ? " (with word bank)" : ""}</h2>
      <p>Name: ____________________</p>
      ${kind === "bank" ? `<div class="wsbank"><b>Word bank:</b> ${words.map(esc).join(" &middot; ")}<br><b>Steps (put them in order):</b> ${steps.map(esc).join(" &middot; ")}</div>` : ""}
      ${LINES.map(ln => `<div class="line ${ln.step ? "step" : ""}">${ln.head ? "<b>" : ""}${ln.parts.map(p => typeof p === "string" ? esc(p)
        : `<span class="bl ${p.step ? "long" : ""}">${kind === "key" ? esc(p.word) : "&nbsp;"}</span>`).join("")}${ln.head ? "</b>" : ""}</div>`).join("")}`;
    setTimeout(() => window.print(), 60);
  }

  let modeObj = {};
  function setMode(m) {
    if (modes.order.timer) clearInterval(modes.order.timer);
    modeObj = modes[m];
    document.querySelectorAll("#modes button").forEach(b => b.classList.toggle("on", b.dataset.mode === m));
    modeObj.enter(); panel.scrollTop = 0;
  }
  document.querySelectorAll("#modes button").forEach(b => b.onclick = () => setMode(b.dataset.mode));
  setMode("learn");
  const ph = new URLSearchParams(location.hash.slice(1)).get("print");   // #print=bank | blank | key
  if (ph) printSheet(ph);
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
})();
