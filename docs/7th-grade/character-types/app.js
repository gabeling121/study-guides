(() => {
  "use strict";
  // ================================================================ CONTENT -- edit this block for each new study guide
  // Everything the kid sees comes from here. Copy the study sheet EXACTLY (confirm with the parent first).
  const GUIDE = {"title": "Types of Characters", "storageKey": "character_types_stats"};
  const TOPICS = [{"id": "t0", "name": "Characters", "color": "#c4c4c4", "facts": ["Characters are the people, animals, or imaginary creatures who take part in the action of a work of literature."]}, {"id": "t1", "name": "Main character", "color": "#c4c4c4", "facts": ["The most important character(s) in literary works. Generally, the plot of a short story focuses on one main character (protagonist), but a novel may have several main characters."]}, {"id": "t2", "name": "Protagonist", "color": "#c4c4c4", "facts": ["The main character in a story, play or novel. The protagonist is involved in the main conflict of the story. Usually the protagonist undergoes changes as the plot runs its course."]}, {"id": "t3", "name": "Minor characters", "color": "#c4c4c4", "facts": ["The less important characters in a literary work are known as minor characters. The story is not centered on them, but they help carry out the action of the story and help the reader learn more about the main character."]}, {"id": "t4", "name": "Dynamic character", "color": "#c4c4c4", "facts": ["One who undergoes important changes as a plot unfolds. The changes occur because of the character\u2019s actions and experiences in the story. The changes are usually internal and may be good or bad. Main characters are usually, though not always, dynamic."]}, {"id": "t5", "name": "Round character", "color": "#c4c4c4", "facts": ["Anyone who has a complex personality; he or she is often portrayed as conflicted and sometimes has contradictory traits."]}, {"id": "t6", "name": "Static character", "color": "#c4c4c4", "facts": ["One who remains the same throughout a story. The character may experience events and have interactions with other characters, but he or she is not changed because of them."]}, {"id": "t7", "name": "Flat character", "color": "#c4c4c4", "facts": ["The opposite of a round character. This literary character is notable for one kind of personality trait or characteristic."]}, {"id": "t8", "name": "Foil", "color": "#c4c4c4", "facts": ["A character who provides a striking contrast to another character. By using a foil, a writer can call attention to certain traits possessed by a main character or simply enhance a character by contrast."]}];
  const KEYWORDS = [];
  const Q = [{"id": "quiz0", "mode": "quiz", "prompt": "The people, animals, or imaginary creatures who take part in the action of a work of literature.", "answer": "Characters", "bank": ["Characters", "Main character", "Protagonist", "Minor characters", "Dynamic character", "Round character", "Static character", "Flat character", "Foil"], "topic": "t0"}, {"id": "quiz1", "mode": "quiz", "prompt": "The most important character(s). A short story generally focuses on one, but a novel may have several. Match the worksheet heading for this description.", "answer": "Main character", "bank": ["Characters", "Main character", "Protagonist", "Minor characters", "Dynamic character", "Round character", "Static character", "Flat character", "Foil"], "topic": "t1"}, {"id": "quiz2", "mode": "quiz", "prompt": "The main character who is involved in the main conflict and usually undergoes changes as the plot runs its course. Match the worksheet heading for this description.", "answer": "Protagonist", "bank": ["Characters", "Main character", "Protagonist", "Minor characters", "Dynamic character", "Round character", "Static character", "Flat character", "Foil"], "topic": "t2"}, {"id": "quiz3", "mode": "quiz", "prompt": "Less important characters. The story is not centered on them, but they help carry out the action and help the reader learn about the main character.", "answer": "Minor characters", "bank": ["Characters", "Main character", "Protagonist", "Minor characters", "Dynamic character", "Round character", "Static character", "Flat character", "Foil"], "topic": "t3"}, {"id": "quiz4", "mode": "quiz", "prompt": "Undergoes important internal changes because of actions and experiences. Changes may be good or bad.", "answer": "Dynamic character", "bank": ["Characters", "Main character", "Protagonist", "Minor characters", "Dynamic character", "Round character", "Static character", "Flat character", "Foil"], "topic": "t4"}, {"id": "quiz5", "mode": "quiz", "prompt": "Has a complex personality, often conflicted, with sometimes contradictory traits.", "answer": "Round character", "bank": ["Characters", "Main character", "Protagonist", "Minor characters", "Dynamic character", "Round character", "Static character", "Flat character", "Foil"], "topic": "t5"}, {"id": "quiz6", "mode": "quiz", "prompt": "Remains the same despite events and interactions with other characters.", "answer": "Static character", "bank": ["Characters", "Main character", "Protagonist", "Minor characters", "Dynamic character", "Round character", "Static character", "Flat character", "Foil"], "topic": "t6"}, {"id": "quiz7", "mode": "quiz", "prompt": "Notable for one kind of personality trait or characteristic; the opposite of a round character.", "answer": "Flat character", "bank": ["Characters", "Main character", "Protagonist", "Minor characters", "Dynamic character", "Round character", "Static character", "Flat character", "Foil"], "topic": "t7"}, {"id": "quiz8", "mode": "quiz", "prompt": "Provides a striking contrast to another character, drawing attention to traits through contrast.", "answer": "Foil", "bank": ["Characters", "Main character", "Protagonist", "Minor characters", "Dynamic character", "Round character", "Static character", "Flat character", "Foil"], "topic": "t8"}, {"id": "spell0", "mode": "spell", "prompt": "The people, animals, or imaginary creatures who take part in the action of a work of literature.", "answer": "Characters", "bank": ["Characters", "Main character", "Protagonist", "Minor characters", "Dynamic character", "Round character", "Static character", "Flat character", "Foil"], "topic": "t0"}, {"id": "spell1", "mode": "spell", "prompt": "The most important character(s). A short story generally focuses on one, but a novel may have several. Match the worksheet heading for this description.", "answer": "Main character", "bank": ["Characters", "Main character", "Protagonist", "Minor characters", "Dynamic character", "Round character", "Static character", "Flat character", "Foil"], "topic": "t1"}, {"id": "spell2", "mode": "spell", "prompt": "The main character who is involved in the main conflict and usually undergoes changes as the plot runs its course. Match the worksheet heading for this description.", "answer": "Protagonist", "bank": ["Characters", "Main character", "Protagonist", "Minor characters", "Dynamic character", "Round character", "Static character", "Flat character", "Foil"], "topic": "t2"}, {"id": "spell3", "mode": "spell", "prompt": "Less important characters. The story is not centered on them, but they help carry out the action and help the reader learn about the main character.", "answer": "Minor characters", "bank": ["Characters", "Main character", "Protagonist", "Minor characters", "Dynamic character", "Round character", "Static character", "Flat character", "Foil"], "topic": "t3"}, {"id": "spell4", "mode": "spell", "prompt": "Undergoes important internal changes because of actions and experiences. Changes may be good or bad.", "answer": "Dynamic character", "bank": ["Characters", "Main character", "Protagonist", "Minor characters", "Dynamic character", "Round character", "Static character", "Flat character", "Foil"], "topic": "t4"}, {"id": "spell5", "mode": "spell", "prompt": "Has a complex personality, often conflicted, with sometimes contradictory traits.", "answer": "Round character", "bank": ["Characters", "Main character", "Protagonist", "Minor characters", "Dynamic character", "Round character", "Static character", "Flat character", "Foil"], "topic": "t5"}, {"id": "spell6", "mode": "spell", "prompt": "Remains the same despite events and interactions with other characters.", "answer": "Static character", "bank": ["Characters", "Main character", "Protagonist", "Minor characters", "Dynamic character", "Round character", "Static character", "Flat character", "Foil"], "topic": "t6"}, {"id": "spell7", "mode": "spell", "prompt": "Notable for one kind of personality trait or characteristic; the opposite of a round character.", "answer": "Flat character", "bank": ["Characters", "Main character", "Protagonist", "Minor characters", "Dynamic character", "Round character", "Static character", "Flat character", "Foil"], "topic": "t7"}, {"id": "spell8", "mode": "spell", "prompt": "Provides a striking contrast to another character, drawing attention to traits through contrast.", "answer": "Foil", "bank": ["Characters", "Main character", "Protagonist", "Minor characters", "Dynamic character", "Round character", "Static character", "Flat character", "Foil"], "topic": "t8"}];
  // ================================================================ end of CONTENT

  const MASTER = 3;
  const panel = document.getElementById("panel");
  const byTopic = Object.fromEntries(TOPICS.map(t => [t.id, t]));
  const qById = Object.fromEntries(Q.map(q => [q.id, q]));
  document.title = GUIDE.title;
  document.getElementById("title").textContent = GUIDE.title;

  let stats = {};
  try { stats = JSON.parse(localStorage.getItem(GUIDE.storageKey) || "{}"); } catch {}
  const stat = id => stats[id] || { box: 0 };
  function record(id, firstTry) {
    const s = stats[id] ||= { box: 0, right: 0, wrong: 0 };
    if (firstTry) { s.right++; s.box = Math.min(MASTER, s.box + 1); } else { s.wrong++; s.box = Math.max(0, s.box - 1); }
    try { localStorage.setItem(GUIDE.storageKey, JSON.stringify(stats)); } catch {}
  }

  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const stars = id => "★".repeat(stat(id).box) + "☆".repeat(MASTER - stat(id).box);
  const ofMode = m => Q.filter(q => q.mode === m);
  const weakFirst = qs => shuffle([...qs]).sort((a, b) => stat(a.id).box - stat(b.id).box);
  const card = id => { const t = byTopic[id]; return t ? `<div class="card" style="--c:${t.color}"><h3>${esc(t.name)}</h3><ul>${t.facts.map(f => `<li>${esc(f)}</li>`).join("")}</ul></div>` : ""; };
  const header = r => `<div class="row"><span class="muted">Question ${Math.min(r.i + 1, r.qs.length)} of ${r.qs.length}</span>
    <span class="muted" style="margin-left:auto">Score: ${r.score}</span></div><div class="bar"><div style="width:${100 * r.i / r.qs.length}%"></div></div>`;
  const INFO = { quiz: ["Quiz", "Match each clue to its worksheet heading. The complete word bank stays available."], spell: ["Spelling ★", "Optional practice: type the character term, not the whole definition. Spelling counts; capitals and spaces do not."] };

  function startScreen(mode) {
    const all = ofMode(mode), weak = all.filter(q => stat(q.id).box < MASTER), size = Math.min(10, all.length);
    panel.innerHTML = `<h2>${INFO[mode][0]}</h2><p>${INFO[mode][1]}</p>
      <button class="btn primary" id="go">Start (${size} questions)</button>
      <button class="btn" id="go-all">All ${all.length} questions</button>
      ${all.some(q => stats[q.id]) && weak.length ? `<button class="btn" id="go-weak">Practice weak spots (${weak.length})</button>` : ""}`;
    panel.querySelector("#go").onclick = () => modeObj.begin(weakFirst(all).slice(0, size));
    panel.querySelector("#go-all").onclick = () => modeObj.begin(weakFirst(all));
    const gw = panel.querySelector("#go-weak"); if (gw) gw.onclick = () => modeObj.begin(weakFirst(weak));
  }
  function endScreen(mode, r) {
    const n = r.qs.length, pct = Math.round(100 * r.score / n);
    panel.innerHTML = `<h2>Round complete!</h2><div class="big">${r.score} / ${n}</div>
      <p>${pct === 100 ? "Perfect score! 🎉" : pct >= 80 ? "Great job! ⭐" : pct >= 50 ? "Good work -- keep practicing!" : "Nice try -- practice makes perfect!"}</p>
      ${r.missed.length ? `<p class="muted">To review:</p><ul>${r.missed.map(id => `<li>${esc(qById[id].prompt)} <b>${esc(qById[id].answer)}</b></li>`).join("")}</ul>
      <button class="btn primary" id="again-miss">Practice these ${r.missed.length}</button>` : ""}
      <button class="btn" id="again">Play again</button>`;
    const am = panel.querySelector("#again-miss"); if (am) am.onclick = () => modeObj.begin(shuffle(r.missed.map(id => qById[id])));
    panel.querySelector("#again").onclick = () => startScreen(mode);
  }

  const modes = {};
  modes.learn = {
    enter() {
      panel.innerHTML = `<h2>Learn</h2><p class="muted">Read each card. Then try Match!</p>
        <label><input type="checkbox" id="hide"> Hide definitions</label>${TOPICS.map(t => `<details class="card" open><summary>${esc(t.name)}</summary><p>${esc(t.facts[0])}</p></details>`).join("")}
        <p class="muted">Study tip added: main character and protagonist overlap. In matching, use the heading that matches the worksheet's specific description. Dynamic/static describe change; round/flat describe personality complexity.</p>
        ${KEYWORDS.length ? `<div class="wordbox"><b>Key words</b><br>${KEYWORDS.map(([w, d]) => `<b>${esc(w)}</b> = ${esc(d)}`).join("<br>")}</div>` : ""}
        <div class="row"><button class="btn small" id="print-blank">Print worksheet</button><button class="btn small" id="print-key">Print answer key</button></div>`;
      panel.querySelector("#hide").onchange = e => panel.querySelectorAll("details.card").forEach(d => d.open = !e.target.checked);
      panel.querySelector("#print-blank").onclick = () => printSheet(false);
      panel.querySelector("#print-key").onclick = () => printSheet(true);
    },
  };
  modes.quiz = {
    enter() { startScreen("quiz"); },
    begin(qs) { this.r = { qs, i: 0, score: 0, missed: [] }; this.ask(); },
    ask() {
      const r = this.r; if (r.i >= r.qs.length) return endScreen("quiz", r);
      const q = r.qs[r.i], bank = shuffle([...q.bank]);
      panel.innerHTML = `${header(r)}<div class="big">${esc(q.prompt)}</div><p class="muted">Word bank:</p>
        <div class="bank ${bank.some(b => b.length > 22) ? "wide" : ""}">${bank.map(b => `<button class="btn" data-a="${esc(b)}">${esc(b)}</button>`).join("")}</div>
        <div class="fb" id="fb" role="status"></div><div id="after"></div>`;
      panel.querySelectorAll("[data-a]").forEach(b => b.onclick = () => this.answer(b, q));
    },
    answer(btn, q) {
      const r = this.r, ok = btn.dataset.a === q.answer;
      record(q.id, ok); if (ok) r.score++; else r.missed.push(q.id);
      panel.querySelectorAll("[data-a]").forEach(b => { b.disabled = true; if (b.dataset.a === q.answer) b.classList.add("right"); else if (b === btn) b.classList.add("nope"); });
      const fb = panel.querySelector("#fb"); fb.className = "fb " + (ok ? "good" : "bad"); fb.textContent = ok ? "Correct!" : `The answer is: ${q.answer}`;
      const next = () => { r.i++; this.ask(); };
      if (ok) { panel.querySelector("#after").innerHTML = `<button class="btn primary" id="next">Next</button>`; panel.querySelector("#next").onclick = next; }
      else { panel.querySelector("#after").innerHTML = `${card(q.topic)}<button class="btn primary" id="next">Next</button>`; panel.querySelector("#next").onclick = next; }
    },
  };
  // Preserve letters, accents, digits, and meaningful symbols. Ignore spacing and case.
  // Put confirmed equivalent wordings in q.accepted; keep q.answer as the sheet's answer.
  const norm = s => s.normalize("NFC").toLowerCase().replace(/\s+/g, "").replace(/[.,!?;:'"’()]/g, "");
  function acceptsWritten(q, value) { return (q.accepted || [q.answer]).some(v => norm(v) === norm(value)); }
  const diffHtml = (want, got) => {
    const clean = norm(got); let i = 0;
    return [...want].map(c => /\s/.test(c) ? esc(c) : clean[i++] === c.toLowerCase() ? esc(c) : `<span class="x">${esc(c)}</span>`).join("");
  };
  modes.spell = {
    enter() { startScreen("spell"); },
    begin(qs) { this.r = { qs, i: 0, score: 0, missed: [] }; this.ask(); },
    ask() {
      const r = this.r; if (r.i >= r.qs.length) return endScreen("spell", r);
      const q = r.qs[r.i]; r.wrong = false; r.done = false;
      panel.innerHTML = `${header(r)}<div class="big">${esc(q.prompt)}</div>
        <label for="ans">Your spelling</label><input class="answer" id="ans" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done">
        <button class="btn primary" id="check">Check</button><div class="fb" id="fb" role="status"></div><div id="after"></div>`;
      const inp = panel.querySelector("#ans");
      inp.addEventListener("keydown", e => { if (e.key === "Enter") this.check(); });
      panel.querySelector("#check").onclick = () => this.check();
      if (window.matchMedia("(pointer: fine)").matches) inp.focus();
    },
    check() {
      const r = this.r, q = r.qs[r.i]; if (r.done) return;
      const inp = panel.querySelector("#ans"), fb = panel.querySelector("#fb"), v = inp.value; if (!v.trim()) return;
      if (acceptsWritten(q, v)) {
        r.done = true; const first = !r.wrong; record(q.id, first); if (first) r.score++; else r.missed.push(q.id);
        fb.className = "fb good"; fb.textContent = first ? `Correct! ${q.answer}` : "Now you've got it!";
        panel.querySelector("#after").innerHTML = ""; inp.blur();
        panel.querySelector("#after").innerHTML = `<button class="btn primary" id="next">Next</button>`; panel.querySelector("#next").onclick = () => { r.i++; this.ask(); };
      } else {
        r.wrong = true; fb.className = "fb bad"; fb.textContent = "Not quite. The right spelling is:";
        panel.querySelector("#after").innerHTML = `<p class="diff">${diffHtml(q.answer, v.trim().replace(/^the /i, ""))}</p><p class="muted">Type it correctly to keep going.</p>`;
        inp.select();
      }
    },
  };
  modes.progress = {
    enter() {
      const mastered = Q.filter(q => stat(q.id).box >= MASTER).length;
      panel.innerHTML = `<h2>Your stars</h2><div class="big">${mastered} / ${Q.length} mastered</div>
        <div class="bar"><div style="width:${100 * mastered / Q.length}%"></div></div>
        <p class="muted">Right on the first try = +1 star. A miss = -1 star. 3 stars = mastered!</p>
        <table class="prog">${[...Q].sort((a, b) => stat(a.id).box - stat(b.id).box).map(q => `<tr><td>${esc(q.prompt)} <span class="muted">${esc(q.answer)}</span></td><td class="stars">${stars(q.id)}</td></tr>`).join("")}</table>
        <p><button class="btn small" id="reset">Reset stars</button></p>`;
      panel.querySelector("#reset").onclick = () => { if (confirm("Erase all stars and start over?")) { stats = {}; localStorage.removeItem(GUIDE.storageKey); this.enter(); } };
    },
  };

  // Printable worksheet: every quiz question with a blank line (or the answer, for the key)
  function printSheet(withAnswers) {
    const sheet = document.getElementById("worksheet");
    const bank = [...new Set(ofMode("quiz").flatMap(q => q.bank))];
    sheet.innerHTML = `<h2>${esc(GUIDE.title)}${withAnswers ? " -- Answer key" : ""}</h2><p>Name: ____________________</p>
      <div class="wsbank"><b>Word bank:</b> ${bank.map(esc).join(" &middot; ")}</div>
      <ol>${ofMode("quiz").map(q => `<li>${esc(q.prompt)}<div class="ans">${withAnswers ? esc(q.answer) : "____________________"}</div></li>`).join("")}</ol>`;
    if (!new URLSearchParams(location.search).has("pdf")) setTimeout(() => window.print(), 60);
  }

  let modeObj = {};
  function setMode(m) {
    modeObj = modes[m];
    document.querySelectorAll("#modes button").forEach(b => b.classList.toggle("on", b.dataset.mode === m));
    modeObj.enter();
  }
  document.querySelectorAll("#modes button").forEach(b => b.onclick = () => setMode(b.dataset.mode));
  setMode("learn");
  const ph = new URLSearchParams(location.hash.slice(1)).get("print");   // index.html#print=blank or #print=key
  if (ph) printSheet(ph === "key");
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "127.0.0.1")) navigator.serviceWorker.register("sw.js").catch(() => {});
})();
