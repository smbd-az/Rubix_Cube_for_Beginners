// Marks, practice solves, mistake log, analysis, backup. Saved in this browser only.
(() => {
const KEY = "cube-progress";
let db = { marks:{}, runs:[], current:null };
try { Object.assign(db, JSON.parse(localStorage.getItem(KEY))); } catch {}
if (db.current && Date.now() - db.current.last > 36e5) db.current = null; // forget a solve idle for over an hour
for (const k of Object.keys(db.marks)) { const n = k.replace(/Shape (\d): .*/, (_, d) => `Shape ${d}: If there's a yellow ${["Dot", "L-shape", "Line", "Cross"][d - 1]}:`); if (n !== k) { db.marks[n] = db.marks[k]; delete db.marks[k]; } }
const REN = { "1A. White edge in the top or middle layer":"1C. White edge in the middle layer", "1B. Right spot but flipped":"1A. Right spot but flipped (hardest)", "Extra case: top edge with white facing sideways":"1B. Top layer, white facing sideways", "2A. Corner in the top layer":"2B. Corner in the top layer", "2B. Corner stuck in the bottom layer (wrong spot or twisted)":"2A. Corner stuck in the bottom layer (wrong spot or twisted)", "3C. Stuck: right middle slot but flipped":"Stuck 3: right slot but flipped", "3D. Stuck: wrong middle slot":"Stuck 2: wrong middle slot", "3E. Two middle edges need to swap":"Stuck 1: two middle edges need to swap" };
db.marks = Object.fromEntries(Object.entries(db.marks).map(([k, v]) => { const [a, b] = k.split(" / "); return [REN[b] ? a + " / " + REN[b] : k, v]; }));
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch {} };
const T = (en, bn) => `<span class="ui has-bn"><span class="en">${en}</span><span class="bn">${bn}</span></span>`;
const pick = (en, bn) => document.body.dataset.lang === "bn" ? bn : en;
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
const clock = s => { const n = Math.round(s); return `${Math.floor(n/60)}:${String(n % 60).padStart(2,"0")}`; };
const avg = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0;
const make = (tag, cls, html, parent = document.body) => { const el = document.createElement(tag); el.className = cls; el.innerHTML = html || ""; parent.append(el); return el; };
const btn = (parent, label, run, cls = "") => { const b = make("button", cls, label, parent); b.type = "button"; b.onclick = run; return b; };

const MARKS = { learned:["Learned","শিখেছি"], practice:["Needs practice","অনুশীলন দরকার"], easy:["Easy","সহজ"], hard:["Hard","কঠিন"] };
const WHY = {
  way: ["Turned a side the wrong way", "কোনো পাশ ভুল দিকে ঘুরিয়েছি", "Watch the demo at slow speed. R rises, L lowers.", "ধীর গতিতে ডেমো দেখুন। R ওঠে, L নামে।"],
  last: ["Missed the last U' or F'", "শেষ U' বা F' বাদ গেছে", "Count each formula aloud and finish on its last move.", "সূত্রের চাল জোরে গুনুন এবং শেষ চাল পর্যন্ত যান।"],
  rotate: ["Rotated the whole cube by mistake", "ভুলে পুরো কিউব ঘুরিয়েছি", "Keep one colour facing you. Use U or D instead.", "একটি রং নিজের দিকে রাখুন। বদলে U বা D ঘোরান।"],
  case: ["Picked the wrong case", "ভুল ক্ষেত্র বেছেছি", "Open that step and tap each case to compare them.", "ধাপটি খুলে প্রতিটি ক্ষেত্র চেপে তুলনা করুন।"],
  forgot: ["Forgot the formula", "সূত্র ভুলে গেছি", "Repeat that one formula ten times with the demo.", "ডেমোর সঙ্গে ওই সূত্রটি দশবার করুন।"],
  lost: ["Lost my place mid-formula", "সূত্রের মাঝে খেই হারিয়েছি", "Use Back and Next to go one move at a time.", "আগের চাল ও পরের চাল দিয়ে একটি একটি করে করুন।"],
  piece: ["A piece was twisted or flipped by hand", "কোনো পিস হাতে ভুলভাবে ঘোরানো বা উল্টানো ছিল", "Read the impossible-cube fixes in More useful things to know.", "“আরও কিছু জেনে রাখুন” অংশে অসম্ভব কিউবের সমাধান পড়ুন।"],
  unsure: ["Not sure", "নিশ্চিত নই", "Go slowly and check the cube after every formula.", "ধীরে করুন, প্রতিটি সূত্রের পরে কিউব মিলিয়ে দেখুন।"]
};

// Collect steps and cases, and put mark buttons under each heading
const items = [], steps = [];
let step;
[...guide.querySelectorAll("section > *")].forEach((el, k) => {
  const line = enLines[k];
  if (!/^###? /.test(line)) return;
  const en = line.slice(line.indexOf(" ") + 1), bn = BN[k] ? BN[k].slice(BN[k].indexOf(" ") + 1) : en, top = line.startsWith("## ");
  if (top) { step = { title:en, bn, box:el.parentNode, cases:[] }; if (en.startsWith("Step ")) steps.push(step); }
  if (!/^(Step|Notation|Piece)/.test(step.title)) return;
  const item = { key: top ? en : `${step.title} / ${en}`, en, bn, el };
  if (top) step.item = item; else step.cases.push(item);
  items.push(item);
});
// One lesson check at the END of each lesson, after studying and trying it
const RATE = { learned:["I know it","পারি"], practice:["Still learning","শিখছি"], cannot:["I can’t yet","এখনো পারি না"] };
const lessons = items.filter(i => i.key === i.en);
lessons.forEach(l => {
  const box = make("div", "check", `<strong>${T("Lesson check: try it on your own cube first","পাঠ যাচাই: আগে নিজের cube-এ চেষ্টা করুন")}</strong>`, l.el.parentNode);
  items.filter(c => c !== l && c.key.startsWith(l.en + " / ")).forEach(c => {
    c.tick = make("input", "", "", make("label", "", "", box)); c.tick.type = "checkbox";
    c.tick.parentNode.insertAdjacentHTML("beforeend", T(c.en, c.bn));
    c.tick.onchange = () => { db.marks[c.key] = { status: c.tick.checked ? "learned" : undefined }; save(); paint(); };
  });
  make("p", "", T("How did this lesson go?","পাঠটি কেমন হলো?"), box);
  l.row = make("div", "marks", "", box);
  Object.entries(RATE).forEach(([id, label]) => { btn(l.row, T(...label), () => { db.marks[l.key] = { status:id }; save(); paint(); }).dataset.m = id; });
});
function paint() {
  items.forEach(it => {
    const st = db.marks[it.key]?.status;
    if (it.tick) it.tick.checked = st === "learned";
    if (!it.row) return;
    [...it.row.children].forEach(b => b.setAttribute("aria-pressed", st === b.dataset.m));
    const tab = toc.querySelector(`a[href="#${it.el.parentNode.id}"]`);
    if (tab) tab.dataset.s = st || "";
  });
  if (lessons.length && lessons.every(l => db.marks[l.key]?.status === "learned") && !db.done) { db.done = true; save(); celebrate(); }
}
function celebrate() {
  open(T("Congratulations", "অভিনন্দন"));
  make("p", "", T("You have completed every lesson, from the basics to the last twisted corner. You now know the whole method. Keep practising: accuracy first, speed later.", "আপনি মূল ধারণা থেকে শেষ corner সঠিকভাবে বসানো পর্যন্ত প্রতিটি পাঠ শেষ করেছেন। এখন পুরো পদ্ধতিটি আপনার জানা। অনুশীলন চালিয়ে যান: আগে accuracy, পরে speed।"), sheet);
  btn(make("div", "actions", "", sheet), T("Start a practice solve", "অনুশীলন সমাধান শুরু করুন"), () => { close(); start(); }, "main");
}

// Practice solve bar: one run through all seven steps
const runBar = make("div", "runbar", "");
const go = el => { window.showTab?.(el.closest("section")); el.scrollIntoView?.({ behavior:"smooth" }); };
function start() {
  db.current = { n:0, begun:Date.now(), last:Date.now(), splits:[] };
  save(); stage.classList.remove("open"); renderRun(); go(steps[0].box);
}
function renderRun(message) {
  const r = db.current;
  runBar.innerHTML = ""; runBar.hidden = !r && !message;
  if (message) {
    make("strong", "", message, runBar);
    btn(runBar, T("Start another","আরেকবার শুরু"), start, "main");
    btn(runBar, T("Close","বন্ধ"), () => renderRun());
    return;
  }
  if (!r) return;
  const s = steps[r.n];
  make("strong", "", T(s.title, s.bn), runBar);
  make("span", "clock", "", runBar);
  btn(runBar, T("Step done","ধাপ শেষ"), stepDone, "main");
  btn(runBar, T("Open step","ধাপটি দেখুন"), () => go(s.box));
  btn(runBar, T("Something went wrong","কিছু ভুল হয়েছে"), () => wrongForm(r.n), "bad");
  const stop = btn(runBar, T("Stop","বাতিল"), () => {
    if (stop.dataset.armed) { db.current = null; save(); renderRun(); }
    else { stop.dataset.armed = 1; stop.innerHTML = T("Press again to discard","বাতিল করতে আবার চাপুন"); }
  });
  tick();
}
function tick() { const c = runBar.querySelector(".clock"); if (c && db.current) c.textContent = clock((Date.now() - db.current.begun) / 1000); }
setInterval(tick, 1000);
function stepDone() {
  const r = db.current, now = Date.now();
  r.splits.push((now - r.last) / 1000); r.last = now; r.n++;
  if (r.n < steps.length) { save(); renderRun(); go(steps[r.n].box); return; }
  const total = (now - r.begun) / 1000;
  db.runs.push({ at:now, ok:true, total, splits:r.splits }); db.current = null; save();
  renderRun(T(`Solved in ${clock(total)}. One complete practice saved.`, `${clock(total)} সময়ে সমাধান। একটি পূর্ণ অনুশীলন সংরক্ষিত হলো।`));
}

// Side sheet used by the mistake form and the progress report
const veil = make("div", "veil", ""); veil.hidden = true;
const sheet = make("div", "sheet", "", veil);
sheet.setAttribute("role", "dialog"); sheet.setAttribute("aria-modal", "true");
const close = () => veil.hidden = true;
function open(title) {
  veil.hidden = false; sheet.innerHTML = ""; sheet.scrollTop = 0;
  btn(sheet, T("Close","বন্ধ"), close, "x").focus();
  make("h3", "", title, sheet);
}
veil.addEventListener("click", e => { if (e.target === veil) close(); });
veil.addEventListener("keydown", e => { if (e.key !== "Escape") e.stopPropagation(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });

function wrongForm(n = 0) {
  open(T("Something went wrong","কিছু ভুল হয়েছে"));
  const field = (tag, label) => make(tag, "", "", make("label", "field", label, sheet));
  const sStep = field("select", T("Which step?","কোন ধাপে?"));
  steps.forEach((s, k) => sStep.add(new Option(pick(s.title, s.bn), k)));
  sStep.value = n;
  const sCase = field("select", T("Which case?","কোন ক্ষেত্রে?"));
  const fill = () => {
    sCase.innerHTML = ""; sCase.add(new Option(pick("Not sure","নিশ্চিত নই"), ""));
    steps[sStep.value].cases.forEach(c => sCase.add(new Option(pick(c.en, c.bn), c.en)));
  };
  sStep.onchange = fill; fill();
  const sWhy = field("select", T("What happened?","কী হয়েছিল?"));
  Object.entries(WHY).forEach(([k, v]) => sWhy.add(new Option(pick(v[0], v[1]), k)));
  const note = field("textarea", T("Note (optional)","নোট (ঐচ্ছিক)"));
  const keep = again => {
    const r = db.current;
    db.runs.push({ at:Date.now(), ok:false, step:+sStep.value, case:sCase.value, why:sWhy.value, note:note.value.trim(), total: r ? (Date.now() - r.begun) / 1000 : 0, splits: r ? r.splits : [] });
    db.current = null; save(); close();
    if (again) start(); else renderRun();
  };
  const row = make("div", "actions", "", sheet);
  btn(row, T("Save and start again","সংরক্ষণ করে নতুন করে শুরু"), () => keep(true), "main");
  btn(row, T("Save and stop","সংরক্ষণ করে থামুন"), () => keep(false));
}

function report() {
  open(T("My progress","আমার অগ্রগতি"));
  const runs = db.runs, done = runs.filter(r => r.ok), bad = runs.filter(r => !r.ok), times = done.map(r => r.total);
  const stats = make("div", "stats", "", sheet);
  [[done.length, T("Complete solves","পূর্ণ সমাধান")], [bad.length, T("Went wrong","ভুল হয়েছে")],
   [runs.length ? Math.round(done.length * 100 / runs.length) + "%" : "–", T("Success rate","সাফল্যের হার")],
   [times.length ? clock(Math.min(...times)) : "–", T("Best time","সেরা সময়")], [times.length ? clock(avg(times)) : "–", T("Average time","গড় সময়")],
   [`${items.filter(i => db.marks[i.key]?.status === "learned").length}/${items.length}`, T("Marked learned","শেখা হয়েছে")]
  ].forEach(([v, label]) => make("div", "", `<b>${v}</b>${label}`, stats));
  if (runs.length) make("p", "dots", runs.slice(-12).map(r => `<i class="${r.ok ? "" : "no"}">${r.ok ? "✓" : "✕"}</i>`).join(""), sheet);

  const per = steps.map((s, k) => {
    const marks = [s.item, ...s.cases].map(x => db.marks[x.key] || {});
    return { s, time: avg(runs.map(r => r.splits?.[k]).filter(Number.isFinite)), fails: bad.slice(-20).filter(r => r.step === k).length,
      weak: marks.filter(m => /practice|cannot/.test(m.status)).length, hard: marks.filter(m => m.level === "hard").length };
  });
  const slow = Math.max(...per.map(p => p.time));
  per.forEach(p => p.score = p.fails * 3 + p.weak * 2 + p.hard + (slow && p.time === slow ? 1 : 0));
  const why = p => T(`Mistakes: ${p.fails} · Needs practice: ${p.weak} · Average: ${p.time ? clock(p.time) : "–"}`,
                     `ভুল: ${p.fails} · অনুশীলন দরকার: ${p.weak} · গড় সময়: ${p.time ? clock(p.time) : "–"}`);

  make("h3", "", T("Practise these next","এরপর এগুলো অনুশীলন করুন"), sheet);
  const next3 = per.filter(p => p.score).sort((a, b) => b.score - a.score).slice(0, 3);
  if (!next3.length) make("p", "", T("Mark some steps or finish a practice solve to see advice.","পরামর্শ পেতে কিছু ধাপ চিহ্নিত করুন বা একটি অনুশীলন শেষ করুন।"), sheet);
  next3.forEach(p => btn(sheet, `<strong>${T(p.s.title, p.s.bn)}</strong><br>${why(p)}`, () => { close(); go(p.s.box); }, "wide"));

  const counts = {};
  bad.forEach(r => counts[r.why] = (counts[r.why] || 0) + 1);
  const top = Object.keys(counts).filter(k => WHY[k]).sort((a, b) => counts[b] - counts[a])[0];
  if (top) make("div", "row", `<strong>${T("Most common mistake","সবচেয়ে বেশি ভুল")}: ${T(WHY[top][0], WHY[top][1])} (${counts[top]})</strong><br>${T(WHY[top][2], WHY[top][3])}`, sheet);

  make("h3", "", T("Step by step","ধাপভিত্তিক বিশ্লেষণ"), sheet);
  per.forEach(p => make("div", "row", `<strong>${T(p.s.title, p.s.bn)}</strong><br>${why(p)}<div class="meter" style="width:${slow ? p.time * 100 / slow : 0}%"></div>`, sheet));

  const marked = items.filter(i => /practice|cannot/.test(db.marks[i.key]?.status) || db.marks[i.key]?.level === "hard");
  if (marked.length) make("h3", "", T("Your weak or hard cases","আপনার দুর্বল বা কঠিন ক্ষেত্র"), sheet);
  marked.forEach(i => btn(sheet, T(i.en, i.bn), () => { close(); go(i.el); }, "wide"));

  if (runs.length) make("h3", "", T("Recent history","সাম্প্রতিক ইতিহাস"), sheet);
  runs.slice(-10).reverse().forEach(r => {
    const s = steps[r.step], c = s?.cases.find(x => x.en === r.case), w = WHY[r.why];
    const text = r.ok ? `✓ ${clock(r.total)}` : `✕ ${s ? T(s.title, s.bn) : ""}<br>${c ? T(c.en, c.bn) + "<br>" : ""}${w ? T(w[0], w[1]) : ""}${r.note ? `<br>“${esc(r.note)}”` : ""}`;
    const row = make("div", "row", `<small>${new Date(r.at).toLocaleString(pick("en-GB","bn-BD"))}</small><br>${text}<br>`, sheet);
    btn(row, T("Delete","মুছুন"), () => { db.runs.splice(db.runs.indexOf(r), 1); save(); report(); });
  });

  const row = make("div", "actions", "", sheet), msg = make("p", "", "", sheet), file = make("input", "", "", sheet);
  file.type = "file"; file.accept = ".json"; file.hidden = true;
  btn(row, T("Log a mistake","ভুল লিখে রাখুন"), () => wrongForm(0));
  btn(row, T("Export backup","ব্যাকআপ নামান"), () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(db)], { type:"application/json" }));
    a.download = "cube-progress.json"; a.click();
  });
  btn(row, T("Import backup","ব্যাকআপ আনুন"), () => file.click());
  const reset = btn(row, T("Erase all","সব মুছুন"), () => {
    if (!reset.dataset.armed) { reset.dataset.armed = 1; reset.innerHTML = T("Press again to erase all","সব মুছতে আবার চাপুন"); return; }
    db = { marks:{}, runs:[], current:null }; save(); paint(); renderRun(); report();
  }, "bad");
  file.onchange = async () => {
    try {
      const d = JSON.parse(await file.files[0].text());
      if (!Array.isArray(d.runs) || !d.marks) throw 0;
      const seen = new Set(db.runs.map(r => r.at));
      db.runs.push(...d.runs.filter(r => r && Number.isFinite(r.at) && !seen.has(r.at)));
      db.runs.sort((a, b) => a.at - b.at);
      Object.assign(db.marks, d.marks); save(); paint(); report();
    } catch { msg.textContent = pick("That file could not be read.","ফাইলটি পড়া যায়নি।"); }
  };
}

const dock = make("div", "dock", "");
btn(dock, T("Practice solve","অনুশীলন সমাধান"), () => db.current ? go(steps[db.current.n].box) : start(), "main");
btn(dock, T("My progress","আমার অগ্রগতি"), report);
paint(); renderRun();
})();
