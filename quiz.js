// Quiz Practice and Analysis tabs, plus quiz history and backup inside "My progress"
(() => {
const T = (en, bn) => `<span class="ui has-bn"><span class="en">${en}</span><span class="bn">${bn}</span></span>`, P = x => Array.isArray(x) ? T(...x) : x;
const $$ = (s, r = document) => [...r.querySelectorAll(s)], R = n => Math.random() * n | 0, pick = a => a[R(a.length)], sh = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
let store = { log:[], ses:[], pref:{ cats:["n2d","d2n","pic"], levels:["simple"], opts:4, time:0, count:10 } };
try { Object.assign(store, JSON.parse(localStorage.getItem("cube-quiz"))); } catch {}
const save = () => { store.log = store.log.slice(-3000); try { localStorage.setItem("cube-quiz", JSON.stringify(store)); } catch {} };

// [slices turned, direction, part, part in Bangla]
const MV = { U:["r0",-1,"top layer","উপরের layer"], D:["r2",1,"bottom layer","নিচের layer"], R:["c2",-1,"right layer","ডান layer"], L:["c0",1,"left layer","বাম layer"], F:["z0",1,"front face","সামনের পাশ"], B:["z2",-1,"back face","পেছনের পাশ"],
  M:["c1",1,"middle layer between left and right","ডান-বামের মাঝের layer"], E:["r1",1,"middle layer between top and bottom","উপর-নিচের মাঝের layer"], S:["z1",1,"middle layer between front and back","সামনে-পেছনের মাঝের layer"],
  u:["r0 r1",-1,"top two layers","উপরের দুই layer"], d:["r1 r2",1,"bottom two layers","নিচের দুই layer"], r:["c1 c2",-1,"right two layers","ডান দুই layer"], l:["c0 c1",1,"left two layers","বাম দুই layer"], f:["z0 z1",1,"front two layers","সামনের দুই layer"], b:["z1 z2",-1,"back two layers","পেছনের দুই layer"],
  x:["c0 c1 c2",-1,"whole cube","পুরো cube"], y:["r0 r1 r2",-1,"whole cube","পুরো cube"], z:["z0 z1 z2",1,"whole cube","পুরো cube"] };
const WAY = { "r-1":["goes to your left","আপনার বাম দিকে যায়"], r1:["goes to your right","আপনার ডান দিকে যায়"], "c-1":["goes up","উপরে ওঠে"], c1:["goes down","নিচে নামে"], z1:["turns with its top going right","ঘোরে, উপরের অংশ ডানে যায়"], "z-1":["turns with its top going left","ঘোরে, উপরের অংশ বামে যায়"] };
const LEVEL = { simple:"UDRLFB".split(""), advanced:"MESudrlfbxyz".split("") };
const moves = () => store.pref.levels.flatMap(k => LEVEL[k]).flatMap(m => [m, m + "'"]);
const dirOf = m => MV[m[0]][1] * (m.length > 1 ? -1 : 1), way = m => MV[m[0]][0][0] + dirOf(m);
const desc = m => T(`The ${MV[m[0]][2]} ${WAY[way(m)][0]}`, `${MV[m[0]][3]} ${WAY[way(m)][1]}`);
const mv = m => `<b class="qm">${m}</b>`, alg = a => `<span class="qa">${a.split(" ").map(mv).join("")}</span>`;

function picture(m) { // cube seen from front-top-right: the turning layer is bright, arrows show the way
  const on = MV[m[0]][0].split(" "), dir = dirOf(m);
  const face = (o, u, v, colour, where) => [0,1,2].flatMap(i => [0,1,2].map(j => { const at = (a, b) => [o[0] + u[0]*a + v[0]*b, o[1] + u[1]*a + v[1]*b];
    return `<polygon points="${[at(i,j), at(i+1,j), at(i+1,j+1), at(i,j+1)]}" fill="${colour}" fill-opacity="${where(i,j).some(s => on.includes(s)) ? 1 : .18}" stroke="#16181d" stroke-width="1.8"/>`; })).join("");
  const arrows = on.map(s => { const n = +s[1]; let a, b;
    if (s[0] === "r") { a = [80, 63 + 26*n]; b = [14, 63 + 26*n]; if (dir > 0) [a, b] = [b, a]; }
    else if (s[0] === "c") { a = [21 + 26*n, 122]; b = [21 + 26*n, 56]; if (dir > 0) [a, b] = [b, a]; }
    else { const d = n + .5, x = 8 + 12*d, y = 50 - 13*d; a = [x + 6, y]; b = [x + 72, y]; if (dir < 0) [a, b] = [b, a]; }
    const t = Math.atan2(b[1] - a[1], b[0] - a[0]), h = k => [b[0] - 9 * Math.cos(t + k), b[1] - 9 * Math.sin(t + k)];
    const path = `M${a} L${b} M${h(.55)} L${b} L${h(-.55)}`;
    return `<path d="${path}" stroke="#fff" stroke-width="6.5"/><path d="${path}" stroke="#111" stroke-width="3"/>`; }).join("");
  return `<svg class="qpic" viewBox="0 0 132 134">${face([8,50], [26,0], [0,26], "#1f5fd0", (i, j) => ["c"+i, "r"+j, "z0"])}${face([8,50], [26,0], [12,-13], "#f7c81b", (i, j) => ["c"+i, "r0", "z"+j])}${face([86,50], [12,-13], [0,26], "#cf2f38", (i, j) => ["c2", "r"+j, "z"+i])}<g fill="none" stroke-linecap="round" stroke-linejoin="round">${arrows}</g></svg>`;
}

const FM = [["Right-hand trigger","R U R' U'","Step 2: place a white corner","ধাপ ২: white corner বসানো"], ["Left-hand trigger","L' U' L U","Step 3: the left-hand part of an insert","ধাপ ৩: insert-এর বাম হাতের অংশ"],
  ["Cross sandwich","F R U R' U' F'","Step 4: build the yellow cross","ধাপ ৪: yellow cross বানানো"], ["Sune","R U R' U R U2 R'","Step 5: match the yellow edges","ধাপ ৫: yellow edge মেলানো"], ["Niklas","U R U' L' U R' U' L","Step 6: move yellow corners home","ধাপ ৬: yellow corner ঘরে আনা"],
  ["Corner turner","R' D' R D","Step 7: turn the last corners","ধাপ ৭: শেষ corner ঘোরানো"], ["3A right insert","U R U R' U' y L' U' L U","Step 3: middle edge goes right","ধাপ ৩: মাঝের edge ডানে"], ["3B left insert","U' L' U' L U y' R U R' U'","Step 3: middle edge goes left","ধাপ ৩: মাঝের edge বামে"],
  ["L-shape shortcut","F U R U' R' F'","Step 4: L-shape straight to the cross","ধাপ ৪: L-shape থেকে সরাসরি cross"], ["Corner shortcut","U R U' R'","Step 2: white facing the front","ধাপ ২: white সামনের দিকে"]];
const BANK = ["R","R'","U","U'","U2","F","F'","L","L'","D","D'","y","y'"];
const yes = ["Yes","হ্যাঁ"], no = ["No","না"];
const KNOW = [["How many centre pieces are there?","Center piece কয়টি?",["6"],["4",["8","8 (আট)"],"12","9","26"]], ["How many edge pieces are there?","Edge piece কয়টি?",["12"],["6",["8","8 (আট)"],"10","16","24"]], ["How many corner pieces are there?","Corner piece কয়টি?",[["8","8 (আট)"]],["4","6","12","10"]],
  ["Which piece has 3 stickers?","কোন piece-এ ৩টি sticker?",["Corner"],["Edge","Center","Middle layer edge","White edge","Yellow center"]], ["Which pieces never move relative to each other?","কোন piece একে অপরের সাপেক্ষে সরে না?",["Center"],["Edge","Corner","White edge","Yellow corner","Middle layer edge"]],
  ["Which colour is opposite white?","White-এর বিপরীত দিকে কোন রং?",["yellow"],["red","blue","green","orange"]], ["Which colour is opposite blue?","Blue-এর বিপরীত দিকে কোন রং?",["green"],["red","yellow","white","orange"]], ["Which colour is opposite red?","Red-এর বিপরীত দিকে কোন রং?",["orange"],["blue","green","white","yellow"]],
  ["Choose every yellow shape you may see before the cross.","Cross-এর আগে যে yellow shape দেখা যেতে পারে, সব বাছুন।",["Dot","L-shape","Line"],["Three edges","One edge"]], ["What do you build in Step 1?","ধাপ ১-এ কী বানান?",["White cross"],["Yellow cross","White corners","Middle edges","Yellow corners"]],
  ["What comes right after the white cross?","White cross-এর ঠিক পরে কী?",["White corners"],["Middle edges","Yellow cross","Yellow corners","Yellow edges"]], ["In Step 7, what do you turn to bring the next corner?","ধাপ ৭-এ পরের corner আনতে কী ঘোরান?",["U"],["y","R","D","F"]],
  ["A corner is in its own place but twisted. Is it solved?","Corner নিজের ঘরে আছে কিন্তু ঘুরে আছে। সমাধান হয়েছে?",[no],[yes, ["Yes, if white shows","হ্যাঁ, white দেখা গেলে"], ["Yes, after U","হ্যাঁ, U-এর পরে"], ["Yes, in Step 7","হ্যাঁ, ধাপ ৭-এ"]]]];
const CATS = { n2d:["Notation → direction","Notation → দিক"], d2n:["Direction → notation","দিক → notation"], way:["Pick all that match","মিলে যায় সব বাছুন"], pic:["Cube picture → notation","Cube ছবি → notation"], build:["Build the formula","Formula সাজান"], name:["Formula ↔ name","Formula ↔ নাম"], use:["Which step uses it","কোন ধাপে লাগে"], know:["Cube knowledge","Cube জ্ঞান"] };

function options(q, right, wrong) { // 4 or 6 choices, the last always "None of these"
  const n = store.pref.opts || pick([4, 6]), multi = right.length > 1;
  let good = sh(right).slice(0, n - 1); if (!multi && !R(8) && wrong.length >= n - 1) good = [];
  q.o = sh([...good.map(h => ({ h, ok:true })), ...sh(wrong).slice(0, n - 1 - good.length).map(h => ({ h, ok:false }))]);
  q.o.push({ h:T("None of these", "এর কোনোটিই নয়"), ok:!q.o.some(o => o.ok), none:true });
  q.multi = multi; q.ans = good.length || multi ? right.join(", ") : `${right.join(", ")} (${T("not listed, so None of these", "তালিকায় নেই, তাই এর কোনোটিই নয়")})`;
  return q;
}
function make(cat, item) {
  const q = { cat };
  if (cat === "n2d") { const m = item ?? pick(moves()); Object.assign(q, { item:m, q:T(`What does ${m} do?`, `${m} চাল দিলে কী হয়?`) }); return options(q, [desc(m)], moves().filter(x => x !== m).map(desc)); }
  if (cat === "d2n") { const m = item ?? pick(moves()); Object.assign(q, { item:m, q:T("Which move is this?", "এটি কোন চাল?") + `<em>${desc(m)}</em>` }); return options(q, [mv(m)], moves().filter(x => x !== m).map(mv)); }
  if (cat === "pic") { const m = item ?? pick(moves()); Object.assign(q, { item:m, q:T("Which move does the picture show?", "ছবিতে কোন চাল দেখানো হয়েছে?"), pic:picture(m) }); return options(q, [mv(m)], moves().filter(x => x !== m).map(mv)); }
  if (cat === "way") { const w = item ?? way(pick(moves())), n = (store.pref.opts || pick([4, 6])) - 1, all = sh(moves()), fit = all.filter(m => way(m) === w), rest = all.filter(m => way(m) !== w);
    const good = R(8) ? fit.slice(0, 1 + R(Math.min(3, fit.length))) : [];
    q.o = sh([...good.map(m => ({ h:mv(m), ok:true })), ...rest.slice(0, n - good.length).map(m => ({ h:mv(m), ok:false }))]); q.o.push({ h:T("None of these", "এর কোনোটিই নয়"), ok:!good.length, none:true });
    return Object.assign(q, { item:w, multi:true, ans:good.length ? good.join(", ") : T("None of these", "এর কোনোটিই নয়"), q:T("Choose every move where the turning part", "যে সব চালে ঘোরা অংশটি") + `<em>${T(...WAY[w])}</em>` }); }
  if (cat === "know") { const k = item ?? R(KNOW.length), [en, bn, right, wrong] = KNOW[k]; Object.assign(q, { item:k, q:T(en, bn) }); return options(q, right.map(P), wrong.map(P)); }
  const k = item ?? R(FM.length), [name, a, en, bn] = FM[k]; q.item = k;
  if (cat === "build") return Object.assign(q, { q:T("Build this formula, one move at a time", "একটি একটি চাল বেছে formula-টি সাজান") + `<em>${name}: ${T(en, bn)}</em>`, build:a.split(" "), got:[], ans:alg(a) });
  if (cat === "use") { q.q = T("Where do you use this?", "এটি কোথায় ব্যবহার করেন?") + alg(a); return options(q, [T(en, bn)], FM.filter((f, i) => i !== k).map(f => T(f[2], f[3]))); }
  if (R(2)) { q.q = T("What is this formula called?", "এই formula-র নাম কী?") + alg(a); return options(q, [name], FM.filter((f, i) => i !== k).map(f => f[0])); }
  q.q = T("Which formula is", "কোনটি সেই formula") + `<em>${name}</em>`; return options(q, [alg(a)], FM.filter((f, i) => i !== k).map(f => alg(f[1])));
}

// ---------- quiz screen ----------
const scr = document.createElement("div"); scr.className = "qz"; scr.hidden = true; document.body.append(scr);
let S = null, timer;
const close = () => { clearInterval(timer); S = null; scr.hidden = true; document.body.classList.remove("quizzing"); render(); };
const weak = () => { const last = {}; store.log.forEach(l => (last[l[1] + "|" + JSON.stringify(l[2])] ||= []).push(l[3]));
  return Object.entries(last).filter(([, v]) => v.slice(-3).includes(0)).map(([k]) => { const [c, i] = k.split("|"); return [c, JSON.parse(i)]; }); };
function start(list) {
  const cats = store.pref.cats, bad = weak().filter(w => cats.includes(w[0]) && (!"n2d d2n pic".includes(w[0]) || moves().includes(w[1])));
  const qs = list ? sh(list).slice(0, 40).map(([c, i]) => make(c, i)) : [];
  if (!list) for (let k = 0, prev = ""; k < store.pref.count; k++) { let q, tries = 0; do q = bad.length && R(4) === 0 ? make(...pick(bad)) : make(pick(cats)); while (q.cat + q.item === prev && tries++ < 9); prev = q.cat + q.item; qs.push(q); }
  S = { qs, i:0, res:[], id:Date.now() }; scr.hidden = false; document.body.classList.add("quizzing"); show();
}
function show() {
  const q = S.qs[S.i]; clearInterval(timer); q.done = false; q.sel = new Set(); S.t0 = Date.now();
  scr.innerHTML = `<div class="qzh"><button class="qx">${T("End", "শেষ")}</button><progress max="${S.qs.length}" value="${S.i}"></progress><span>${S.i + 1}/${S.qs.length}</span><b class="qt"></b></div>
  <div class="qzm"><div class="qzq"><div class="qtx">${q.q}</div>${q.pic || ""}${q.build ? `<div class="qslots"></div>` : ""}<p class="qhint">${q.multi ? T("More than one may be right.", "একাধিক উত্তর সঠিক হতে পারে।") : ""}</p></div>
  <div class="${q.build ? "qbank" : "qzo n" + q.o.length}">${q.build ? BANK.map(m => `<button data-b="${m}">${m}</button>`).join("") : q.o.map((o, k) => `<button data-o="${k}">${o.h}</button>`).join("")}</div></div>
  <div class="qzf"><button class="qskip">${T("I don’t know", "জানি না")}</button><button class="qgo">${T("Check answer", "উত্তর দেখুন")}</button></div>`;
  scr.querySelector(".qx").onclick = () => S.res.length ? result() : close();
  scr.querySelector(".qskip").onclick = () => grade(true);
  const go = scr.querySelector(".qgo"); go.hidden = !q.multi && !q.build;
  go.onclick = () => q.done ? (++S.i < S.qs.length ? show() : result()) : grade();
  const slots = () => { const el = scr.querySelector(".qslots"); el.innerHTML = q.build.map((_, k) => `<button data-s="${k}">${q.got[k] || "?"}</button>`).join(""); $$("button", el).forEach(b => b.onclick = () => { if (!q.done) { q.got.splice(+b.dataset.s, 1); slots(); } }); };
  if (q.build) { q.got = []; slots(); $$("[data-b]", scr).forEach(b => b.onclick = () => { if (!q.done && q.got.length < q.build.length) { q.got.push(b.dataset.b); slots(); } }); }
  $$("[data-o]", scr).forEach(b => b.onclick = () => { if (q.done) return; const k = +b.dataset.o;
    if (q.multi) { if (q.o[k].none) q.sel.clear(); else q.sel.delete(q.o.length - 1); q.sel.has(k) ? q.sel.delete(k) : q.sel.add(k); $$("[data-o]", scr).forEach((x, n) => x.classList.toggle("sel", q.sel.has(n))); }
    else { q.sel = new Set([k]); grade(); } });
  if (store.pref.time) { let left = store.pref.time * (q.build ? 3 : 1); const t = scr.querySelector(".qt"); t.textContent = left + "s"; timer = setInterval(() => { t.textContent = --left + "s"; if (left <= 0) grade(true); }, 1000); }
}
function grade(skip) {
  const q = S.qs[S.i]; if (q.done) return; if (!skip && ((q.multi && !q.sel.size) || (q.build && q.got.length < q.build.length))) return;
  q.done = true; clearInterval(timer);
  const ok = !skip && (q.build ? q.got.join(" ") === q.build.join(" ") : q.o.every((o, k) => o.ok === q.sel.has(k)));
  if (!q.build) $$("[data-o]", scr).forEach((b, k) => { const o = q.o[k], s = q.sel.has(k); b.classList.remove("sel"); b.classList.add(o.ok ? (s ? "ok" : "miss") : (s ? "bad" : "off")); });
  else $$(".qslots button", scr).forEach((b, k) => b.classList.add(q.got[k] === q.build[k] ? "ok" : "bad"));
  scr.querySelector(".qhint").innerHTML = ok ? `<b class="good">✓ ${T("Correct", "সঠিক")}</b>` : `<b class="wrong">✕ ${T("Answer", "সঠিক উত্তর")}:</b> ${q.ans}`;
  const picked = q.build ? q.got.join(" ") : [...q.sel].map(k => q.o[k].h).join(" + ");
  S.res.push({ q, ok }); store.log.push([Date.now(), q.cat, q.item, ok ? 1 : 0, Date.now() - S.t0, S.id, ok ? "" : picked]);
  let e = store.ses.find(x => x.id === S.id); if (!e) store.ses.push(e = { id:S.id, n:S.qs.length, ans:0, ok:0, cats:[...new Set(S.qs.map(x => x.cat))] }); e.ans++; e.ok += ok; save();
  scr.querySelector(".qskip").hidden = true; const go = scr.querySelector(".qgo"); go.hidden = false; go.innerHTML = S.i + 1 < S.qs.length ? T("Next question", "পরের প্রশ্ন") : T("See result", "ফল দেখুন");
}
const bars = rows => rows.map(([label, ok, all]) => `<div class="qbar"><span>${label}</span><progress max="${all}" value="${ok}"></progress><b>${ok}/${all}</b></div>`).join("");
const note = () => `<p class="fill">${T("This on-screen practice builds theory only. To truly get good at solving, practise on a real Rubik’s Cube so your hands build muscle memory.", "Screen-এর এই অনুশীলন শুধু তত্ত্বের জ্ঞান বাড়ায়। সত্যিকার দক্ষতার জন্য হাতে আসল Rubik’s Cube নিয়ে অনুশীলন করুন, যাতে হাতে muscle memory তৈরি হয়।")}</p>`;
function result() {
  clearInterval(timer); const res = S.res, ok = res.filter(r => r.ok).length, pc = Math.round(ok * 100 / res.length), miss = res.filter(r => !r.ok);
  scr.innerHTML = `<div class="qres"><div class="qring" style="--p:${pc}"><b>${pc}%</b><small>${ok}/${res.length}</small></div>${bars(Object.keys(CATS).map(c => [T(...CATS[c]), res.filter(r => r.q.cat === c && r.ok).length, res.filter(r => r.q.cat === c).length]).filter(r => r[2]))}${note()}
  ${miss.map(r => `<div class="qmiss"><div>${r.q.q}</div>${r.q.pic || ""}<div><b class="good">✓</b> ${r.q.ans}</div></div>`).join("")}
  <div class="qzf">${miss.length ? `<button class="qagain">${T("Practise the missed ones", "ভুলগুলো আবার করুন")}</button>` : ""}<button class="qgo">${T("Done", "শেষ করুন")}</button></div></div>`;
  scr.querySelector(".qgo").onclick = close; const again = scr.querySelector(".qagain"); if (again) again.onclick = () => start(miss.map(r => [r.q.cat, r.q.item]));
}
document.addEventListener("keydown", e => { if (scr.hidden) return; const b = e.key === "Enter" ? scr.querySelector(".qgo:not([hidden])") : scr.querySelector(`[data-o="${e.key - 1}"]`); if (b) { e.preventDefault(); b.click(); } });

// ---------- tabs ----------
const tab = (id, en, bn) => { const sec = document.createElement("section"); sec.id = id; sec.hidden = true; sec.innerHTML = `<h2>${T(en, bn)}</h2><div class="qbody"></div>`; guide.append(sec);
  const a = document.createElement("a"); a.href = "#" + id; a.className = "has-bn"; a.innerHTML = T(en, bn); a.onclick = e => { e.preventDefault(); showTab(sec); scrollTo(0, 0); }; toc.append(a); return [sec, a]; };
const [quizSec, quizTab] = tab("s15", "Quiz practice", "কুইজ অনুশীলন"), [anaSec, anaTab] = tab("s16", "Analysis", "বিশ্লেষণ");
const chips = (name, list, chosen) => `<div class="qchips" data-n="${name}">${list.map(([v, label]) => `<button type="button" data-v="${v}" aria-pressed="${chosen.includes(v)}">${label}</button>`).join("")}</div>`;
function setup() {
  const p = store.pref, body = quizSec.querySelector(".qbody");
  body.innerHTML = `${note()}<div class="card qset"><strong>${T("Question types (pick one or mix several)", "প্রশ্নের ধরন (একটি বা একাধিক বাছুন)")}</strong>${chips("cats", Object.entries(CATS).map(([k, v]) => [k, T(...v)]), p.cats)}
  <strong>${T("Notation level", "Notation-এর স্তর")}</strong>${chips("levels", [["simple", T("Simple: U D R L F B", "সহজ: U D R L F B")], ["advanced", T("Advanced: M E S, x y z, small letters", "Advanced: M E S, x y z, ছোট হাতের")]], p.levels)}
  <strong>${T("Choices per question", "প্রতি প্রশ্নে কয়টি option")}</strong>${chips("opts", [[4, "4"], [6, "6"], [0, T("Mixed", "মিশ্র")]], [p.opts])}
  <strong>${T("Time per question", "প্রতি প্রশ্নে সময়")}</strong>${chips("time", [[0, T("No timer", "Timer ছাড়া")], [10, "10s"], [15, "15s"], [20, "20s"], [30, "30s"]], [p.time])}
  <strong>${T("Questions", "প্রশ্ন সংখ্যা")}</strong>${chips("count", [5, 10, 20, 40].map(n => [n, String(n)]), [p.count])}
  <button type="button" class="cta solvebtn qstart">${T("Start quiz", "কুইজ শুরু করুন")}</button></div>`;
  $$(".qchips button", body).forEach(b => b.onclick = () => { const n = b.parentNode.dataset.n, v = isNaN(b.dataset.v) ? b.dataset.v : +b.dataset.v;
    if (Array.isArray(p[n])) { const next = p[n].includes(v) ? p[n].filter(x => x !== v) : [...p[n], v]; if (next.length) p[n] = next; } else p[n] = v; save(); setup(); });
  body.querySelector(".qstart").onclick = () => start();
}
function analysis() {
  const body = anaSec.querySelector(".qbody"), log = store.log;
  if (!log.length) { body.innerHTML = `<div class="card"><p>${T("No answers yet. Take a quiz and your strengths, weak moves and progress will appear here.", "এখনো কোনো উত্তর নেই। কুইজ দিন, তারপর আপনার শক্তি, দুর্বল চাল আর অগ্রগতি এখানে দেখা যাবে।")}</p></div>`; return; }
  const pct = l => l.length ? Math.round(l.filter(x => x[3]).length * 100 / l.length) : 0, all = pct(log), grade = all >= 90 ? "A" : all >= 75 ? "B" : all >= 60 ? "C" : "D";
  const tone = l => !l.length ? "none" : pct(l) >= 80 ? "good" : pct(l) >= 50 ? "mid" : "low", byMove = m => log.filter(l => "n2d d2n pic".includes(l[1]) && l[2] === m);
  const wrong = {}; log.filter(l => !l[3]).forEach(l => { const k = l[1] + "|" + JSON.stringify(l[2]); (wrong[k] ||= []).push(l); });
  const label = (c, i) => ["build", "name", "use"].includes(c) ? FM[i][0] : c === "know" ? T(KNOW[i][0], KNOW[i][1]) : c === "way" ? T(...WAY[i]) : mv(i);
  const w = weak();
  body.innerHTML = `<div class="card qhero"><div class="qring" style="--p:${all}"><b>${grade}</b><small>${all}%</small></div><p>${T(`${log.length} answers, ${(log.reduce((s, l) => s + l[4], 0) / log.length / 1000).toFixed(1)} seconds each on average.`, `${log.length}টি উত্তর, গড়ে প্রতিটিতে ${(log.reduce((s, l) => s + l[4], 0) / log.length / 1000).toFixed(1)} সেকেন্ড।`)}</p></div>
  <div class="card"><strong>${T("Recent quizzes", "সাম্প্রতিক কুইজ")}</strong><div class="qtrend">${store.ses.slice(-12).map(s => `<i style="height:${Math.max(4, s.ok * 100 / s.ans)}%" title="${s.ok}/${s.ans}"></i>`).join("")}</div></div>
  <div class="card"><strong>${T("By question type", "প্রশ্নের ধরন অনুযায়ী")}</strong>${bars(Object.keys(CATS).map(c => { const l = log.filter(x => x[1] === c); return [T(...CATS[c]), l.filter(x => x[3]).length, l.length]; }).filter(r => r[2]))}</div>
  <div class="card"><strong>${T("Notation mastery", "Notation দক্ষতা")}</strong><p>${T("Green: solid. Amber: shaky. Red: weak. Grey: not asked yet.", "সবুজ: পাকা। হলুদ: নড়বড়ে। লাল: দুর্বল। ধূসর: এখনো আসেনি।")}</p><div class="qmap">${[...LEVEL.simple, ...LEVEL.advanced].flatMap(m => [m, m + "'"]).map(m => `<i class="${tone(byMove(m))}">${m}</i>`).join("")}</div></div>
  <div class="card"><strong>${T("Formula mastery", "Formula দক্ষতা")}</strong><div class="qmap">${FM.map((f, k) => `<i class="${tone(log.filter(l => ["build", "name", "use"].includes(l[1]) && l[2] === k))}">${f[0]}</i>`).join("")}</div></div>
  <div class="card"><strong>${T("Most missed, and what you chose", "সবচেয়ে বেশি ভুল, আর কী বেছেছিলেন")}</strong>${Object.values(wrong).sort((a, b) => b.length - a.length).slice(0, 6).map(l => `<p class="qrow">${label(l[0][1], l[0][2])} <b>×${l.length}</b><small>${T("Last choice", "শেষ উত্তর")}: ${l.at(-1)[6] || T("no answer", "উত্তর দেননি")}</small></p>`).join("") || `<p>${T("No mistakes so far.", "এখনো কোনো ভুল নেই।")}</p>`}</div>
  ${w.length ? `<button type="button" class="cta solvebtn qweak">${T("Practise my weak spots", "দুর্বল জায়গাগুলো অনুশীলন করুন")}</button>` : ""}${note()}`;
  const b = body.querySelector(".qweak"); if (b) b.onclick = () => start(w.filter(([c, i]) => !"n2d d2n pic".includes(c) || MV[i[0]]));
}
const render = () => { if (!quizSec.hidden) setup(); if (!anaSec.hidden) analysis(); };
new MutationObserver(render).observe(quizSec, { attributes:true, attributeFilter:["hidden"] });
new MutationObserver(render).observe(anaSec, { attributes:true, attributeFilter:["hidden"] });
addTab(quizSec, quizTab); addTab(anaSec, anaTab); setup();

// ---------- history and backup inside "My progress" ----------
const read = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const unique = (list, key) => [...new Map(list.map(x => [key(x), x])).values()];
document.querySelectorAll(".dock button")[1].addEventListener("click", () => {
  const sheet = document.querySelector(".sheet"); if (!sheet || sheet.querySelector(".qdata")) return;
  const box = document.createElement("div"); box.className = "qdata"; sheet.append(box);
  box.innerHTML = `<h3>${T("Quiz history", "কুইজের ইতিহাস")}</h3>${store.ses.slice(-15).reverse().map(s => `<p class="qrow">${new Date(s.id).toLocaleString()} <b>${s.ok}/${s.ans}</b></p>`).join("") || `<p>${T("No quizzes yet.", "এখনো কোনো কুইজ নেই।")}</p>`}
  <h3>${T("Backup and restore", "Backup ও restore")}</h3><p>${T("Save your progress and quiz history as a file, or bring one from another device. Importing adds to what is here.", "অগ্রগতি আর কুইজের ইতিহাস file হিসেবে রাখুন, বা অন্য device থেকে আনুন। Import করলে আগের তথ্যের সঙ্গে যোগ হয়।")}</p>
  <button type="button" class="qex">${T("Export backup", "Backup export")}</button> <label class="qim">${T("Import backup", "Backup import")}<input type="file" accept=".json,application/json" hidden></label> <button type="button" class="qclear">${T("Clear quiz history", "কুইজ ইতিহাস মুছুন")}</button><p class="qmsg"></p>`;
  box.querySelector(".qex").onclick = () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify({ app:"cube-guide", progress:read("cube-progress"), quiz:store })], { type:"application/json" })); a.download = "rubiks-cube-backup.json"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); };
  box.querySelector("input").onchange = async e => { try {
    const d = JSON.parse(await e.target.files[0].text()); if (d.app !== "cube-guide") throw 0;
    // only accept well-formed entries: a backup file must never be able to inject markup
    const clean = x => String(x || "").replace(/&(?!lt;|amp;)/g, "&amp;").replace(/</g, "&lt;").replace(/&lt;(\/?(?:span|b))( class="(?:ui has-bn|en|bn|qa|qm)")?>/g, "<$1$2>");
    const valid = l => Array.isArray(l) && CATS[l[1]] && (["n2d","d2n","pic"].includes(l[1]) ? MV[String(l[2])[0]] && /^[A-Za-z]'?$/.test(l[2]) : l[1] === "way" ? !!WAY[l[2]] : Number.isInteger(l[2]) && !!(l[1] === "know" ? KNOW : FM)[l[2]]);
    store.log = unique([...store.log, ...(d.quiz?.log || []).filter(valid).map(l => [+l[0], l[1], l[2], l[3] ? 1 : 0, +l[4] || 0, +l[5] || 0, clean(l[6])])], l => l[0] + l[1]).sort((a, b) => a[0] - b[0]);
    store.ses = unique([...store.ses, ...(d.quiz?.ses || []).filter(x => +x.id && +x.ans > 0).map(x => ({ id:+x.id, n:+x.n, ans:+x.ans, ok:+x.ok, cats:[] }))], x => x.id).sort((a, b) => a.id - b.id); save();
    const mine = read("cube-progress") || { marks:{}, runs:[], current:null }, p = d.progress && JSON.parse(JSON.stringify(d.progress).replace(/</g, ""));
    if (p) localStorage.setItem("cube-progress", JSON.stringify({ marks:{ ...p.marks, ...mine.marks }, runs:unique([...(p.runs || []), ...(mine.runs || [])], r => JSON.stringify(r)), current:mine.current }));
    location.reload();
  } catch { box.querySelector(".qmsg").innerHTML = T("That file is not a backup from this site.", "এই file-টি এই site-এর backup নয়।"); } };
  let armed = false; box.querySelector(".qclear").onclick = e => { if (!armed) { armed = true; e.currentTarget.innerHTML = T("Tap again to erase", "মুছতে আবার চাপুন"); return; } store.log = []; store.ses = []; save(); e.currentTarget.innerHTML = T("History cleared", "ইতিহাস মোছা হয়েছে"); box.querySelectorAll(".qrow").forEach(x => x.remove()); render(); };
});
})();
