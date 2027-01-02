// Quiz Practice and Analysis tabs, plus quiz history and backup inside "My progress"
(() => {
const T = (en, bn) => `<span class="ui has-bn"><span class="en">${en}</span><span class="bn">${bn}</span></span>`, P = x => Array.isArray(x) ? T(...x) : x;
const $$ = (s, r = document) => [...r.querySelectorAll(s)], R = n => Math.random() * n | 0, pick = a => a[R(a.length)], sh = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
let store = { log:[], ses:[], pref:{ cats:["n2d","d2n","pic"], levels:["simple"], opts:4, time:0, count:10 } };
try { Object.assign(store, JSON.parse(localStorage.getItem("cube-quiz"))); } catch {}
const save = () => { while (store.log.length > 4000) { store.old ||= {}; store.log.splice(0, 1000).forEach(l => { const m = new Date(l[0]).toISOString().slice(0, 7), k = l[1] + "|" + JSON.stringify(l[1] === "combine" ? "R R" : l[2]), v = ((store.old[m] ||= {})[k] ||= [0, 0, 0]); v[0] += l[3]; v[1]++; v[2] += l[4]; }); } try { localStorage.setItem("cube-quiz", JSON.stringify(store)); } catch {} };

// [slices turned, direction, name, Bangla name, look-alike layers]
const MV = { U:["r0",-1,"Top layer","Top layer","U u E D"], D:["r2",1,"Bottom layer","Bottom layer","D d E U"], R:["c2",-1,"Right layer","Right layer","R r M L"], L:["c0",1,"Left layer","Left layer","L l M R"], F:["z0",1,"Front face","Front face","F f S B"], B:["z2",-1,"Back face","Back face","B b S F"],
  M:["c1",1,"Middle layer (Left-Right)","মাঝের layer (Left-Right)","M R L r"], E:["r1",1,"Middle layer (Top-Bottom)","মাঝের layer (Top-Bottom)","E U D u"], S:["z1",1,"Middle layer (Front-Back)","মাঝের layer (Front-Back)","S F B f"],
  u:["r0 r1",-1,"Top two layers","Top-এর দুই layer","u U d E"], d:["r1 r2",1,"Bottom two layers","Bottom-এর দুই layer","d D u E"], r:["c1 c2",-1,"Right two layers","Right-এর দুই layer","r R l M"], l:["c0 c1",1,"Left two layers","Left-এর দুই layer","l L r M"], f:["z0 z1",1,"Front two layers","Front-এর দুই layer","f F b S"], b:["z1 z2",-1,"Back two layers","Back-এর দুই layer","b B f S"],
  x:["c0 c1 c2",-1,"Whole cube","পুরো cube","x R r M"], y:["r0 r1 r2",-1,"Whole cube","পুরো cube","y U u E"], z:["z0 z1 z2",1,"Whole cube","পুরো cube","z F f S"] };
const WAY = { "r-1":["goes to your left","আপনার বাম দিকে যায়"], r1:["goes to your right","আপনার ডান দিকে যায়"], "c-1":["goes up","উপরে যায়"], c1:["goes down","নিচে যায়"], z1:["turns to your right","আপনার ডান দিকে ঘোরে"], "z-1":["turns to your left","আপনার বাম দিকে ঘোরে"] };
const TILT = { z1:["tips over to your right","আপনার ডান দিকে কাত হয়"], "z-1":["tips over to your left","আপনার বাম দিকে কাত হয়"] };
const WQ = { left:["Which moves turn towards your left?","কোন কোন চালে আপনার বাম দিকে ঘোরে?"], right:["Which moves turn towards your right?","কোন কোন চালে আপনার ডান দিকে ঘোরে?"], up:["Which moves go up?","কোন কোন চালে layer উপরে যায়?"], down:["Which moves go down?","কোন কোন চালে layer নিচে যায়?"] };
const LEVEL = { simple:"UDRLFB".split(""), advanced:"MESudrlfbxyz".split("") };
const advancedOn = () => store.pref.levels.includes("advanced");
const moves = () => store.pref.levels.flatMap(k => LEVEL[k]).flatMap(m => [m, m + "'"]);
const dirOf = m => MV[m[0]][1] * (m.length > 1 ? -1 : 1), code = m => MV[m[0]][0][0] + dirOf(m);
const side = m => code(m)[0] === "c" ? (dirOf(m) < 0 ? "up" : "down") : (dirOf(m) > 0 ? "right" : "left");
const phrase = (k, c) => { const w = (k === "z" ? TILT : WAY)[c]; return T(`${MV[k][2]} ${w[0]}`, `${MV[k][3]} ${w[1]}`); };
const desc = m => phrase(m[0], code(m)), part = k => T(MV[k][2], MV[k][3]);
const mv = m => `<b class="qm">${m}</b>`, alg = a => `<span class="qa">${a.split(" ").map(mv).join("")}</span>`;
// wrong choices that look and sound like the right one
const likeWords = m => { const base = m[0], t = MV[base][0][0], list = [phrase(base, t + -dirOf(m)), T(`${MV[base][2]} turns twice (180°)`, `${MV[base][3]} দুইবার ঘোরে (180°)`)];
  MV[base][4].split(" ").slice(1).forEach(k => { const u = MV[k][0][0]; list.push(phrase(k, u + dirOf(m)), phrase(k, u + -dirOf(m))); }); return list; };
const likeMoves = m => { const fam = MV[m[0]][4].split(" "), ks = advancedOn() ? fam : [m[0], fam.at(-1)];
  return ks.flatMap(k => [k + "'", k, k + "2"]).filter(x => x !== m); };

function picture(m, arrow = true) { // a real 3D cube seen from front-right-above; the turning layer keeps its colours
  const on = MV[m[0]][0].split(" "), dir = dirOf(m), ca = Math.cos(.6), sa = Math.sin(.6), cb = Math.cos(.5), sb = Math.sin(.5);
  const pt = ([x, y, z]) => { const X = x*ca - z*sa, Z = x*sa + z*ca, Y = y*cb - Z*sb, f = 12 / (12 - y*sb - Z*cb); return [(X*f*27).toFixed(1), (-Y*f*27).toFixed(1)]; };
  const poly = (pts, c) => `<polygon points="${pts.map(pt).join(" ")}" fill="${c}" stroke="${c}" stroke-width="2.4" stroke-linejoin="round"/>`;
  const face = (at, colour, where) => poly([at(-1.5,-1.5), at(1.5,-1.5), at(1.5,1.5), at(-1.5,1.5)], "#15171c") + [0,1,2].flatMap(i => [0,1,2].map(j => {
    const a = i - 1.5 + .09, b = i - .5 - .09, c = 1.5 - j - .09, d = .5 - j + .09;
    return poly([at(a,c), at(b,c), at(b,d), at(a,d)], where(i, j).some(s => on.includes(s)) ? colour : "#a3a9b4"); })).join("");
  const arrows = arrow ? on.map(s => { const n = +s[1], t = 1 - n, x = n - 1, e = 1.58, k = 1.45;
    const p = s[0] === "r" ? [[-1.2,t,e], [k,t,e], [e,t,k], [e,t,-1.1]] : s[0] === "c" ? [[x,-1.2,e], [x,k,e], [x,e,k], [x,e,-1.1]] : [[-1.2,e,t], [k,e,t], [e,k,t], [e,-1.1,t]];
    if (s[0] === "c" ? dir > 0 : dir < 0) p.reverse();
    const q = p.map(pt).map(v => v.map(Number)), [a, b] = q.slice(-2), g = Math.atan2(b[1] - a[1], b[0] - a[0]), h = o => [b[0] - 10 * Math.cos(g + o), b[1] - 10 * Math.sin(g + o)];
    const d = `M${q.join(" L")} M${h(.55)} L${b} L${h(-.55)}`;
    return `<path d="${d}" stroke="#fff" stroke-width="7"/><path d="${d}" stroke="#111" stroke-width="3.2"/>`; }).join("") : "";
  return `<svg class="qpic" viewBox="-78 -70 156 146">${face((u, v) => [u, v, 1.5], "#1f5fd0", (i, j) => ["c"+i, "r"+j, "z0"])}${face((u, v) => [u, 1.5, -v], "#f7c81b", (i, j) => ["c"+i, "r0", "z"+(2-j)])}${face((u, v) => [1.5, v, -u], "#cf2f38", (i, j) => ["c2", "r"+j, "z"+i])}<g fill="none" stroke-linecap="round" stroke-linejoin="round">${arrows}</g></svg>`;
}

// name, moves, where it is used (English, Bangla), step, memory tip (English, Bangla)
const FM = [["Right-hand trigger","R U R' U'","Step 2: placing a white corner","Step 2: white corner বসাতে",2,"Right up, top left, right down, top right.","Right উপরে, Top বামে, Right নিচে, Top ডানে।"],
  ["Left-hand trigger","L' U' L U","Step 3: left-hand part while placing a middle edge","Step 3: মাঝের edge বসাতে বাম হাতের trigger",3,"Left up, top right, left down, top left.","Left উপরে, Top ডানে, Left নিচে, Top বামে।"],
  ["Cross sandwich","F R U R' U' F'","Step 4: making the yellow cross","Step 4: yellow cross বানাতে",4,"F opens, the right-hand trigger works inside, F' closes.","F দিয়ে খোলা, মাঝে right-hand trigger, F' দিয়ে বন্ধ।"],
  ["Sune","R U R' U R U2 R'","Step 5: matching the yellow edges","Step 5: yellow edge মেলাতে",5,"R U R' U first, then R U2 R'.","আগে R U R' U, তারপর R U2 R'।"],
  ["Niklas","U R U' L' U R' U' L","Step 6: bringing yellow corners home","Step 6: yellow corner নিজের জায়গায় আনতে",6,"Right and left take turns.","Right আর left পালা করে চলে।"],
  ["Corner turner","R' D' R D","Step 7: fixing the last yellow corners","Step 7: শেষ yellow corner ঠিক করতে",7,"Repeat until yellow is up, then turn only U.","Yellow উপরে না আসা পর্যন্ত করুন, তারপর শুধু U।"],
  ["3A right insert","U R U R' U' y L' U' L U","Step 3: placing a middle edge on the right","Step 3: মাঝের edge ডান পাশে বসাতে",3,"Move the edge away, right trigger, turn the cube (y), left trigger.","Edge সরান, right trigger, cube ঘোরান (y), left trigger।"],
  ["3B left insert","U' L' U' L U y' R U R' U'","Step 3: placing a middle edge on the left","Step 3: মাঝের edge বাম পাশে বসাতে",3,"The mirror of 3A: it starts with U'.","3A-এর উল্টো দিক: শুরু হয় U' দিয়ে।"],
  ["L-shape shortcut","F U R U' R' F'","Step 4: from the L-shape straight to the cross","Step 4: L-shape থেকে সরাসরি cross করতে",4,"Like the cross sandwich, but U and R swap places.","Cross sandwich-এর মতোই, শুধু U আর R জায়গা বদলায়।"],
  ["Corner shortcut","U R U' R'","Step 2: white sticker facing the front","Step 2: white sticker সামনে থাকলে",2,"Four moves instead of five rounds.","পাঁচ round-এর বদলে মাত্র চার চাল।"]];
const BANK = ["R","R'","U","U'","U2","F","F'","L","L'","D","D'","y","y'"];
const mutate = a => { const t = a.split(" "), i = R(t.length), j = (i + 1) % t.length; if (R(2)) [t[i], t[j]] = [t[j], t[i]]; else t[i] = t[i].length > 1 ? t[i][0] : t[i] + "'"; return t.join(" "); };
const yes = ["Yes","হ্যাঁ"], no = ["No","না"], opp = ["White and yellow, blue and green, red and orange are opposites.","White-Yellow, Blue-Green আর Red-Orange একে অপরের উল্টো পাশে থাকে।"];
const KNOW = [["How many centre pieces are there?","Center piece কয়টি?",["6"],["4",["8","8 (আট)"],"12","9","26"],["One in the middle of each of the 6 faces.","৬টি পাশের প্রতিটির মাঝখানে একটি করে।"]],
  ["How many edge pieces are there?","Edge piece কয়টি?",["12"],["6",["8","8 (আট)"],"10","16","24"],["An edge has 2 stickers and sits between two centres.","Edge-এ ২টি sticker থাকে, দুই center-এর মাঝে বসে।"]],
  ["How many corner pieces are there?","Corner piece কয়টি?",[["8","8 (আট)"]],["4","6","12","10","24"],["One at each corner of the cube, with 3 stickers.","Cube-এর প্রতি কোণায় একটি, তাতে ৩টি sticker।"]],
  ["Which piece has 3 stickers?","কোন piece-এ ৩টি sticker থাকে?",["Corner"],["Edge","Center","Middle layer edge","White edge","Yellow center"],["Three faces meet at a corner.","কোণায় তিনটি পাশ মিলে।"]],
  ["Which pieces never change places with each other?","কোন piece-গুলো একে অপরের থেকে কখনো জায়গা বদলায় না?",["Center"],["Edge","Corner","White edge","Yellow corner","Middle layer edge"],["A centre only spins where it is.","Center নিজের জায়গাতেই ঘোরে।"]],
  ["Which colour is opposite white?","White-এর উল্টো পাশে কোন রং থাকে?",["yellow"],["red","blue","green","orange"],opp], ["Which colour is opposite blue?","Blue-এর উল্টো পাশে কোন রং থাকে?",["green"],["red","yellow","white","orange"],opp], ["Which colour is opposite red?","Red-এর উল্টো পাশে কোন রং থাকে?",["orange"],["blue","green","white","yellow"],opp],
  ["Choose every yellow shape you may see before the cross.","Yellow cross হওয়ার আগে কোন কোন shape দেখা যেতে পারে?",["Dot","L-shape","Line"],["Three edges","One edge"],["Step 4 starts from a Dot, L-shape or Line.","Step 4 শুরু হয় Dot, L-shape বা Line থেকে।"]],
  ["What do you build in Step 1?","Step 1-এ কী বানাতে হয়?",["White cross"],["Yellow cross","White corners","Middle edges","Yellow corners"],["Four white edges around the white centre.","White center-এর চারপাশে ৪টি white edge।"]],
  ["What comes right after the white cross?","White cross-এর ঠিক পরে কী করবেন?",["White corners"],["Middle edges","Yellow cross","Yellow corners","Yellow edges"],["Step 2 completes the first layer.","Step 2-এ প্রথম layer পুরো হয়।"]],
  ["In Step 7, what do you turn to bring the next corner?","Step 7-এ পরের corner আনতে কী ঘোরাবেন?",["U"],["y","R","D","F"],["Turning the whole cube would spoil it.","পুরো cube ঘোরালে সব নষ্ট হয়ে যাবে।"]],
  ["A corner is in its own place but twisted. Is it solved?","Corner নিজের ঘরে আছে কিন্তু ঘুরে আছে। এটা কি solve হয়েছে?",[no],[yes, ["Yes, if white shows","হ্যাঁ, white দেখা গেলে"], ["Yes, after U","হ্যাঁ, U-এর পরে"], ["Yes, in Step 7","হ্যাঁ, Step 7-এ"]],["It needs the right place and the right way round.","সঠিক ঘর আর সঠিক দিক, দুটোই লাগে।"]]];
const CATS = { n2d:["Notation → direction","Notation দেখে দিক"], d2n:["Direction → notation","দিক দেখে Notation"], way:["Multiple answers possible","একাধিক উত্তর সম্ভব"], pic:["Cube picture → notation","ছবি দেখে Notation"], layer:["Layer name","Layer-এর নাম"], build:["Build the formula","Formula সাজান"], name:["Formula ↔ name","Formula আর নাম"], use:["Which step uses it","কোন Step-এ লাগে"], know:["Cube knowledge","Cube Knowledge"], combine:["Combining moves","একাধিক move জুড়ে দেওয়া"], mix:["My most-missed (mix)","বারবার ভুল হওয়া প্রশ্ন"] };

function comboSeq() { const F = "RULFD", s = () => pick(["", "'", "2"]);
  for (;;) { const a = pick(F), b = pick(F), x = [a + s(), b + s(), b + s(), pick([a, b, pick(F)]) + s()].join(" "); if (simplifyMoves(x.split(" ")).length < 3) return x; } }
function options(q, right, wrong) { // 4 or 6 choices, the last always "None of these"; earlier wrong choices are the trickiest
  const n = 6, multi = right.length > 1;
  let good = sh(right).slice(0, n - 1); if (!multi && !R(8) && wrong.length >= n - 1) good = [];
  q.o = sh([...good.map(h => ({ h, ok:true })), ...wrong.slice(0, n - 1 - good.length).map(h => ({ h, ok:false }))]);
  q.o.push({ h:T("None of these", "এর কোনোটিই না"), ok:!q.o.some(o => o.ok), none:true });
  q.multi = multi; q.ans = good.length || multi ? right.join(", ") : `${right.join(", ")} (${T("not listed, so None of these", "option-এ নেই, তাই “এর কোনোটিই না”")})`;
  return q;
}
function make(cat, item) {
  const q = { cat };
  if (cat === "n2d") { const m = item ?? pick(moves()); Object.assign(q, { item:m, q:T(`What does ${m} do?`, `${m} দিলে কী হয়?`) }); return options(q, [desc(m)], likeWords(m)); }
  if (cat === "d2n") { const m = item ?? pick(moves()); Object.assign(q, { item:m, q:T("Which notation is this?", "এটা কোন Notation?") + `<em>${desc(m)}</em>` }); return options(q, [mv(m)], likeMoves(m).map(mv)); }
  if (cat === "pic") { const m = item ?? pick(moves()); Object.assign(q, { item:m, q:T("Which move does the picture show?", "ছবিতে কোন চাল দেখাচ্ছে?"), pic:picture(m) }); return options(q, [mv(m)], likeMoves(m).map(mv)); }
  if (cat === "layer") { const all = advancedOn() ? "UDRLFBMES" : "UDRLFB", k = item ?? pick(all.split("")); Object.assign(q, { item:k, q:T("Which layer is coloured?", "ছবিতে কোন layer-টা রঙিন?"), pic:picture(k, false) });
    const near = MV[k][4].split(" ").slice(1), rest = sh("UDRLFBMES".split("").filter(x => x !== k && !near.includes(x))); return options(q, [part(k)], [...near, ...rest].map(part)); }
  if (cat === "way") { const w = item ?? side(pick(moves())), n = 5, all = sh(moves()), fit = all.filter(m => side(m) === w), rest = all.filter(m => side(m) !== w);
    const near = [...fit.map(m => m.length > 1 ? m[0] : m + "'").filter(m => rest.includes(m)), ...rest], good = R(8) ? fit.slice(0, 1 + R(Math.min(3, fit.length))) : [];
    q.o = sh([...good.map(m => ({ h:mv(m), ok:true })), ...[...new Set(near)].slice(0, n - good.length).map(m => ({ h:mv(m), ok:false }))]); q.o.push({ h:T("None of these", "এর কোনোটিই না"), ok:!good.length, none:true });
    return Object.assign(q, { item:w, multi:true, ans:good.length ? good.join(", ") : T("None of these", "এর কোনোটিই না"), q:T(...WQ[w]) }); }
  if (cat === "know") { const k = item ?? R(KNOW.length), [en, bn, right, wrong] = KNOW[k]; Object.assign(q, { item:k, q:T(en, bn) }); return options(q, right.map(P), sh(wrong).map(P)); }
  if (cat === "combine") { const s = item ?? comboSeq(), short = x => simplifyMoves(x.split(" ").filter(Boolean)).join(" "), r = short(s), view = x => x ? alg(x) : T("No moves at all", "কোনো move-ই লাগে না");
    Object.assign(q, { item:s, q:T("What is the shortest way to do this?", "এটা সবচেয়ে ছোট করে করলে কী হবে?") + alg(s) });
    const wrong = [...new Set([mutate(r || s), mutate(r || s), mutate(s), "", "U2", "R2", "F'", "U R", "R U'"])].filter(x => short(x) !== r); return options(q, [view(r)], wrong.map(view)); }
  const k = item ?? R(FM.length), [name, a, en, bn, step] = FM[k]; q.item = k;
  if (cat === "build") return Object.assign(q, { q:T("Build this formula, one move at a time", "একটা একটা করে চাল বেছে formula-টা সাজান") + `<em>${name}: ${T(en, bn)}</em>`, build:a.split(" "), got:[], ans:alg(a) });
  const others = sh(FM.filter((f, i) => i !== k)).sort((x, y) => (y[4] === step) - (x[4] === step)), fakes = [...new Set([mutate(a), mutate(a), mutate(a)])].filter(x => !FM.some(f => f[1] === x));
  if (cat === "use") { q.q = T("When do you use this formula?", "এই formula কখন ব্যবহার করবেন?") + alg(a); return options(q, [T(en, bn)], others.map(f => T(f[2], f[3]))); }
  if (R(2)) { q.q = T("What is this formula called?", "এই formula-র নাম কী?") + alg(a); return options(q, [name], others.map(f => f[0])); }
  q.q = T("Which one is", "নিচের কোনটা") + `<em>${name}?</em>`; return options(q, [alg(a)], [...fakes, ...others.map(f => f[1])].map(alg));
}
function explain(q) { // the teaching part of the feedback card
  const k = q.item;
  if (["n2d","d2n","pic","layer"].includes(q.cat)) return `<div class="qfx">${picture(k, q.cat !== "layer")}<p>${q.cat === "layer" ? `${mv(k)} = ${part(k)}` : `${mv(k)} = ${desc(k)}`}<br>${T("A prime (') reverses the direction; 2 means turn twice.", "Prime (') দিলে দিক উল্টে যায়, আর 2 মানে দুইবার।")}</p></div>${q.cat === "layer" ? "" : dirGroup(k)}`;
  if (q.cat === "way") return dirLists(advancedOn()) + `<p>${T("Remember: R goes up, L goes down, U goes left, D goes right, F turns right. A prime reverses each.", "মনে রাখুন: R উপরে, L নিচে, U বামে, D ডানে, F ডান দিকে ঘোরে। Prime দিলে প্রতিটা উল্টে যায়।")}</p>`;
  if (q.cat === "combine") { const r = simplifyMoves(k.split(" ")).join(" "); return `<p>${alg(k)} = ${r ? alg(r) : T("nothing", "কিছুই না")}</p><p><b>${T("Tip", "মনে রাখার উপায়")}:</b> ${T("Add up turns of the same layer. Opposite layers may swap places.", "একই layer-এর চাল যোগ করুন। বিপরীত layer-এর চাল আগে-পরে করা যায়।")}</p>`; }
  if (q.cat === "know") return `<p>${T(...KNOW[k][4])}</p>`;
  const f = FM[k]; return `<p><b>${f[0]}</b> ${alg(f[1])}</p><p>${T(f[2], f[3])}</p><p><b>${T("Tip", "মনে রাখার উপায়")}:</b> ${T(f[5], f[6])}</p>`;
}

// ---------- quiz screen ----------
const scr = document.createElement("div"); scr.className = "qz"; scr.hidden = true; document.body.append(scr);
let S = null, timer;
const close = () => { clearInterval(timer); S = null; scr.hidden = true; document.body.classList.remove("quizzing"); render(); };
const weak = () => { const last = {}; store.log.forEach(l => (last[l[1] + "|" + JSON.stringify(l[2])] ||= []).push(l[3]));
  return Object.entries(last).filter(([, v]) => v.slice(-3).includes(0)).map(([k]) => { const [c, i] = k.split("|"); return [c, JSON.parse(i)]; }).filter(([c, i]) => CATS[c] && (c !== "way" || WQ[i])); };
const STEPS = { 2:[0,9], 3:[1,6,7], 4:[2,8], 5:[3], 6:[4], 7:[5] };
function lessonWeak() { // lessons the learner marked as "still learning" or "can't yet"
  let marks = {}; try { marks = JSON.parse(localStorage.getItem("cube-progress")).marks || {}; } catch {}
  return Object.entries(marks).filter(([, v]) => v === "cannot" || v === "practice").flatMap(([k]) => { const n = /Step (\d)/.exec(k)?.[1];
    return n ? (STEPS[n] || []).flatMap(i => [["use", i], ["build", i]]) : /^Notation/.test(k) ? [["n2d", pick(moves())], ["d2n", pick(moves())]] : /^Piece/.test(k) ? [["know", 3], ["know", 4]] : []; });
}
function pool(c, missed) { // every different question a type can ask
  if (c === "mix") return missed;
  const items = ["n2d","d2n","pic"].includes(c) ? moves() : c === "layer" ? (advancedOn() ? "UDRLFBMES" : "UDRLFB").split("") : c === "way" ? Object.keys(WQ) : c === "know" ? [...KNOW.keys()] : c === "combine" ? [...new Set(Array.from({ length:60 }, comboSeq))] : [...FM.keys()];
  return items.map(i => [c, i]);
}
// no repeats in a session: often-missed questions come first (and may return once), well-known ones come last
function plan(cats, count, missed) {
  const hist = {}; store.log.forEach(l => (hist[l[1] + "|" + JSON.stringify(l[2])] ||= []).push(l[3]));
  const past = x => hist[x[0] + "|" + JSON.stringify(x[1])] || [], bad = x => past(x).slice(-3).filter(v => !v).length;
  const weight = x => !past(x).length ? 3 : bad(x) >= 2 ? 14 : bad(x) ? 8 : past(x).length >= 3 ? .2 : 1;
  const fill = () => sh(cats).map(c => pool(c, missed).map(x => [Math.pow(Math.random(), 1 / weight(x)), x]).sort((a, b) => b[0] - a[0]).map(v => v[1])).filter(l => l.length);
  let queues = fill(); const out = [], seen = new Set();
  for (let k = 0; queues.length && out.length < count && k < 2000; k++) {
    const x = queues[k % queues.length].shift();
    if (x && !seen.has(x.join("|"))) { seen.add(x.join("|")); out.push(x); }
    if (queues.every(l => !l.length)) { queues = fill(); seen.clear(); } // only after every question has been used
  }
  const res = sh(out);
  res.filter(x => bad(x) >= 2).slice(0, Math.floor(count / 6)).forEach(r => { const at = res.indexOf(r), i = res.findIndex((x, n) => Math.abs(n - at) >= 4 && !bad(x)); if (i >= 0) res[i] = r; });
  return res;
}
function start(list) {
  const cats = store.pref.cats, others = cats.filter(c => c !== "mix"), missed = [...weak(), ...lessonWeak()];
  if (!list && !others.length && !missed.length) { quizSec.querySelector(".qwarn").innerHTML = T("No mistakes recorded yet. Choose another type as well.", "এখনো কোনো ভুল জমা হয়নি। সঙ্গে আরেকটা ধরন বেছে নিন।"); return; }
  const qs = (list ? sh(list).slice(0, 40) : plan(cats, store.pref.count, missed)).map(([c, i]) => make(c, i));
  S = { qs, i:0, res:[], id:Date.now() }; scr.hidden = false; document.body.classList.add("quizzing"); show();
}
function show() {
  const q = S.qs[S.i]; clearInterval(timer); q.done = false; q.sel = new Set(); S.t0 = Date.now();
  scr.classList.remove("graded"); scr.innerHTML = `<div class="qzh"><button class="qx">${T("End", "শেষ")}</button><progress max="${S.qs.length}" value="${S.i}"></progress><span>${S.i + 1}/${S.qs.length}</span><b class="qt"></b></div>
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
  if (store.pref.time) { let left = store.pref.time * (q.build ? 3 : 1); const t = scr.querySelector(".qt"); t.textContent = left + "s"; timer = setInterval(() => { t.textContent = --left + "s"; if (left <= 0) grade("time"); }, 1000); }
}
function grade(skip) {
  const q = S.qs[S.i]; if (q.done) return; if (!skip && ((q.multi && !q.sel.size) || (q.build && q.got.length < q.build.length))) return;
  q.done = true; clearInterval(timer);
  const ok = !skip && (q.build ? q.got.join(" ") === q.build.join(" ") : q.o.every((o, k) => o.ok === q.sel.has(k)));
  if (!q.build) $$("[data-o]", scr).forEach((b, k) => { const o = q.o[k], s = q.sel.has(k); b.classList.remove("sel"); b.classList.add(o.ok ? (s ? "ok" : "miss") : (s ? "bad" : "off")); });
  else $$(".qslots button", scr).forEach((b, k) => b.classList.add(q.got[k] === q.build[k] ? "ok" : "bad"));
  const picked = q.build ? q.got.join(" ") : [...q.sel].map(k => q.o[k].h).join(" + ");
  S.res.push({ q, ok }); store.log.push([Date.now(), q.cat, q.item, ok ? 1 : 0, Date.now() - S.t0, S.id, ok ? "" : picked]);
  let e = store.ses.find(x => x.id === S.id); if (!e) store.ses.push(e = { id:S.id, n:S.qs.length, ans:0, ok:0, cats:[...new Set(S.qs.map(x => x.cat))] }); e.ans++; e.ok += ok; save();
  const missed = store.log.filter(l => l[1] === q.cat && l[2] === q.item && !l[3]).length, card = document.createElement("div"); card.className = "qfb " + (ok ? "yes" : "nope");
  card.innerHTML = `<strong>${ok ? "✓ " + T("Correct", "সঠিক হয়েছে") : skip === "time" ? "⏱ " + T("Time is up", "সময় শেষ") : "✕ " + T("Not quite", "হয়নি")}</strong>${ok ? "" : `${picked ? `<p class="yours"><b>${T("Your answer", "আপনার উত্তর")}:</b> ${picked}</p>` : ""}<p class="right"><b>${T("Correct answer", "সঠিক উত্তর")}:</b> ${q.ans}</p>`}<div class="qwhy">${explain(q)}</div><small>${T(`${((Date.now() - S.t0) / 1000).toFixed(1)} s${missed ? `. Missed ${missed} time(s) so far.` : ""}`, `${((Date.now() - S.t0) / 1000).toFixed(1)} সেকেন্ড${missed ? `। এ পর্যন্ত ${missed} বার ভুল।` : ""}`)}</small>`;
  scr.querySelector(".qzf").before(card); scr.classList.add("graded"); scr.querySelector(".qhint").textContent = "";
  scr.querySelector(".qskip").hidden = true; const go = scr.querySelector(".qgo"); go.hidden = false; go.innerHTML = S.i + 1 < S.qs.length ? T("Next question", "পরের প্রশ্ন") : T("See result", "ফল দেখুন");
}
const bars = rows => rows.map(([label, ok, all]) => `<div class="qbar"><span>${label}</span><progress max="${all}" value="${ok}"></progress><b>${ok}/${all}</b></div>`).join("");
const note = () => `<p class="fill">${T("This on-screen practice builds theoretical knowledge only. To become truly skilled, practise with a real Rubik’s Cube in your hands, so that muscle memory slowly builds up.", "Screen-এর এই প্র্যাকটিস শুধুই থিওরিটিকাল জ্ঞান বাড়ায়। সত্যিকার দক্ষতার জন্য আপনার হাতে আসল Rubik’s Cube নিয়ে প্র্যাকটিস করা উচিৎ, যাতে ধীরে ধীরে আপনার হাতে muscle memory তৈরি হয়।")}</p>`;
function result() {
  clearInterval(timer); const res = S.res, ok = res.filter(r => r.ok).length, pc = Math.round(ok * 100 / res.length), miss = res.filter(r => !r.ok);
  scr.innerHTML = `<div class="qres"><div class="qring" style="--p:${pc}"><b>${pc}%</b><small>${ok}/${res.length}</small></div>${bars(Object.keys(CATS).map(c => [T(...CATS[c]), res.filter(r => r.q.cat === c && r.ok).length, res.filter(r => r.q.cat === c).length]).filter(r => r[2]))}
  ${miss.map(r => `<div class="qmiss"><div>${r.q.q}</div>${r.q.pic || ""}<div><b class="good">✓</b> ${r.q.ans}</div></div>`).join("")}
  <div class="qzf">${miss.length ? `<button class="qagain">${T("Practise the missed ones", "ভুলগুলো আবার করুন")}</button>` : ""}<button class="qgo">${T("Done", "শেষ করুন")}</button></div></div>`;
  scr.querySelector(".qgo").onclick = close; const again = scr.querySelector(".qagain"); if (again) again.onclick = () => start(miss.map(r => [r.q.cat, r.q.item]));
}
document.addEventListener("keydown", e => { if (scr.hidden) return; const b = e.key === "Enter" ? scr.querySelector(".qgo:not([hidden])") : scr.querySelector(`[data-o="${e.key - 1}"]`); if (b) { e.preventDefault(); b.click(); } });

// ---------- tabs ----------
const tab = (id, en, bn) => { const sec = document.createElement("section"); sec.id = id; sec.hidden = true; sec.innerHTML = `<h2>${T(en, bn)}</h2><div class="qbody"></div>`; guide.append(sec);
  const a = document.createElement("a"); a.href = "#" + id; a.className = "has-bn"; a.innerHTML = T(en, bn); a.onclick = e => { e.preventDefault(); showTab(sec); scrollTo(0, 0); }; toc.append(a); return [sec, a]; };
const [quizSec, quizTab] = tab("s15", "Quiz practice", "কুইজ অনুশীলন"), [anaSec, anaTab] = tab("s16", "Analysis", "বিশ্লেষণ");
const [endSec, endTab] = tab("s18", "Print sheet and keep practising", "প্রিন্ট শিট ও নিয়মিত অনুশীলন"), endBody = endSec.querySelector(".qbody");
endBody.className = "finish"; endBody.innerHTML = `<div class="card"><p>${T("Well done! You have seen the whole method. Now the real work is doing it with a cube in your hands until your fingers remember it.", "অভিনন্দন! পুরো পদ্ধতিটা আপনি দেখে ফেলেছেন। এখন আসল কাজ হলো হাতে cube নিয়ে বারবার করা, যতদিন না formula-গুলো আঙুলে বসে যায়।")}</p></div>
<div class="card"><h3>${T("Printable solution sheet (PDF)", "প্রিন্ট করার সমাধান শিট (PDF)")}</h3><p>${T("Two A4 pages: which way each move goes, and every step with its formulas. Print both sides to use one sheet of paper, and keep it beside your cube.", "A4 মাপের দুই পাতা: কোন চাল কোন দিকে, আর প্রতিটা ধাপের formula। দুই পিঠে প্রিন্ট করলে একটাই কাগজ লাগবে। Cube-এর পাশে রেখে অনুশীলন করুন।")}</p><div class="dl"><a href="rubiks-cube-sheet-bn.pdf" download>⬇ বাংলা শিট (PDF)</a><a href="rubiks-cube-sheet-en.pdf" download>⬇ English sheet (PDF)</a></div></div>
<div class="card"><h3>${T("15 minutes a day", "প্রতিদিন ১৫ মিনিট")}</h3><ul><li>${T("2 minutes: refresh the move letters.", "২ মিনিট: চালের অক্ষরগুলো ঝালিয়ে নিন।")}</li><li>${T("8 minutes: solve the whole cube once. Where you get stuck, revisit only that step.", "৮ মিনিট: পুরো cube একবার মেলান। যেখানে আটকাবেন, শুধু সেই ধাপটা আবার দেখুন।")}</li><li>${T("5 minutes: do your weakest formula 10 times, slowly and correctly.", "৫ মিনিট: যে formula-টা সবচেয়ে কম পারেন, সেটা ধীরে ও ঠিকভাবে ১০ বার করুন।")}</li></ul></div>
<div class="card"><h3>${T("Your next goals", "সামনের লক্ষ্য")}</h3><ul><li>${T("First: solve the cube while looking at the sheet.", "প্রথমে: শিট দেখে পুরো cube মেলানো।")}</li><li>${T("Then: solve the first two layers without it.", "তারপর: শিট না দেখে প্রথম দুই layer।")}</li><li>${T("Finally: solve it all from memory, and time yourself if you like.", "শেষে: পুরোটা মুখস্থ থেকে। চাইলে সময় ধরেও দেখতে পারেন।")}</li></ul><div class="dl"><button type="button" data-go="quiz">${T("Go to quiz practice", "কুইজ অনুশীলনে যান")}</button><button type="button" data-go="start">${T("Start again from the beginning", "শুরু থেকে আবার দেখুন")}</button></div></div>
<div class="card"><p>${T("Mistakes are part of learning. It gets a little easier every time. Happy cubing!", "ভুল হওয়াটা শেখারই অংশ। প্রতিবার একটু একটু করে সহজ লাগবে। Happy cubing!")}</p></div>`;
endBody.querySelector('[data-go="quiz"]').onclick = () => quizTab.click();
endBody.querySelector('[data-go="start"]').onclick = () => toc.querySelector("a").click();
const chips = (name, list, chosen) => `<div class="qchips" data-n="${name}">${list.map(([v, label]) => `<button type="button" data-v="${v}" aria-pressed="${chosen.includes(v)}">${label}</button>`).join("")}</div>`;
function setup() {
  const p = store.pref, body = quizSec.querySelector(".qbody");
  body.innerHTML = `${note()}<div class="card qset"><strong>${T("Question types (pick one or mix several)", "প্রশ্নের ধরন (একটি বা একাধিক বাছুন)")}</strong>${chips("cats", Object.entries(CATS).map(([k, v]) => [k, T(...v)]), p.cats)}
  <strong>${T("Notation level", "Notation-এর স্তর")}</strong>${chips("levels", [["simple", T("Simple: U D R L F B", "সহজ: U D R L F B")], ["advanced", T("Advanced: M E S, x y z, small letters", "Advanced: M E S, x y z, ছোট হাতের")]], p.levels)}
  <strong>${T("Time per question", "প্রতি প্রশ্নে সময়")}</strong>${chips("time", [[0, T("No timer", "Timer ছাড়া")], [10, "10s"], [15, "15s"], [20, "20s"], [30, "30s"]], [p.time])}
  <strong>${T("Questions", "প্রশ্ন সংখ্যা")}</strong>${chips("count", [5, 10, 15, 20, 25, 30].map(n => [n, String(n)]), [p.count])}<label class="qcus">${T("Custom number", "নিজের মতো সংখ্যা")}<input type="number" min="1" max="100" inputmode="numeric" value="${[5,10,15,20,25,30].includes(p.count) ? "" : p.count}"></label><p class="qwarn"></p>
  <button type="button" class="cta solvebtn qstart">${T("Start quiz", "কুইজ শুরু করুন")}</button></div>`;
  $$(".qchips button", body).forEach(b => b.onclick = () => { const n = b.parentNode.dataset.n, v = isNaN(b.dataset.v) ? b.dataset.v : +b.dataset.v;
    if (Array.isArray(p[n])) { const next = p[n].includes(v) ? p[n].filter(x => x !== v) : [...p[n], v]; if (next.length) p[n] = next; } else p[n] = v; save(); setup(); });
  body.querySelector(".qstart").onclick = () => start();
  body.querySelector(".qcus input").oninput = e => { const n = Math.min(100, Math.max(0, Math.round(+e.target.value))); if (!n) return; p.count = n; save(); $$('[data-n="count"] button', body).forEach(b => b.setAttribute("aria-pressed", +b.dataset.v === n)); };
}
let range = 0;
const records = () => [...Object.entries(store.old || {}).flatMap(([m, keys]) => Object.entries(keys).map(([k, v]) => { const [c, i] = k.split("|"); return [+new Date(m + "-15"), c, JSON.parse(i), v[0], v[1], v[2]]; })), ...store.log.map(l => [l[0], l[1], l[2], l[3], 1, l[4]])].sort((a, b) => a[0] - b[0]);
function analysis() {
  const body = anaSec.querySelector(".qbody"), every = records();
  if (!every.length) { body.innerHTML = `<div class="card"><p>${T("No answers yet. Take a quiz and your progress will appear here.", "এখনো কোনো উত্তর নেই। একটা কুইজ দিন, আপনার অগ্রগতি এখানে দেখা যাবে।")}</p></div>${note()}`; return; }
  const data = every.filter(r => !range || r[0] >= Date.now() - range * 864e5);
  const sum = l => l.reduce((s, r) => [s[0] + r[3], s[1] + r[4], s[2] + r[5]], [0, 0, 0]), pct = l => { const [o, n] = sum(l); return n ? Math.round(o * 100 / n) : 0; };
  const [ok, n, ms] = sum(data), acc = pct(data), grade = acc >= 90 ? "A" : acc >= 75 ? "B" : acc >= 60 ? "C" : "D", day = t => new Date(t).toDateString();
  const perDay = {}; store.ses.forEach(s => perDay[day(s.id)] = (perDay[day(s.id)] || 0) + s.ans);
  let streak = 0; for (let t = perDay[day(Date.now())] ? Date.now() : Date.now() - 864e5; perDay[day(t)]; t -= 864e5) streak++;
  const label = (c, i) => ["build", "name", "use"].includes(c) ? FM[i][0] : c === "know" ? T(KNOW[i][0], KNOW[i][1]) : c === "way" ? T(...(WQ[i] || ["", ""])) : c === "combine" ? alg(i) : mv(i);
  const groups = {}; data.forEach(r => (groups[r[1] + "|" + JSON.stringify(r[2])] ||= []).push(r));
  const items = Object.values(groups).map(l => { const [o, t] = sum(l), recent = l.slice(-3), slips = recent.reduce((s, r) => s + r[4] - r[3], 0), last = l.filter(r => r[3] < r[4]).at(-1)?.[0];
    return { c:l[0][1], i:l[0][2], wrong:t - o, total:t, last, level:t === o ? "" : slips >= 2 ? "urgent" : recent.at(-1)[3] < recent.at(-1)[4] ? "slipping" : "recovered" }; })
    .filter(x => x.level).sort((a, b) => b.wrong / b.total - a.wrong / a.total || b.wrong - a.wrong);
  const LV = { urgent:["Needs work now", "এখনই অনুশীলন দরকার"], slipping:["Missed last time", "শেষবার ভুল হয়েছে"], recovered:["Recovered, keep an eye on it", "ঠিক হয়েছে, তবে খেয়াল রাখুন"] };
  const months = {}; every.forEach(r => (months[new Date(r[0]).toISOString().slice(0, 7)] ||= []).push(r));
  const tone = l => !l.length ? "none" : pct(l) >= 80 ? "good" : pct(l) >= 50 ? "mid" : "low", tile = (v, en, bn) => `<div><b>${v}</b><small>${T(en, bn)}</small></div>`, box = (en, bn, html) => `<div class="card"><strong>${T(en, bn)}</strong>${html}</div>`;
  body.innerHTML = `${chips("range", [[7, T("7 days", "৭ দিন")], [30, T("30 days", "৩০ দিন")], [365, T("1 year", "১ বছর")], [0, T("All time", "শুরু থেকে")]], [range])}
  <div class="card qhero"><div class="qring" style="--p:${acc}"><b>${n ? grade : "–"}</b><small>${acc}%</small></div><div class="qtiles">${tile(n, "answers", "উত্তর")}${tile(n - ok, "mistakes", "ভুল")}${tile(Object.keys(perDay).length, "days practised", "দিন অনুশীলন")}${tile(streak, "day streak", "টানা দিন")}${tile(n ? (ms / n / 1000).toFixed(1) + "s" : "–", "per answer", "প্রতি উত্তরে")}</div></div>
  ${box("Month by month", "মাস অনুযায়ী", `<div class="qmonths">${Object.entries(months).map(([m, l]) => `<div><b>${pct(l)}%</b><i style="height:${Math.max(3, pct(l) * .7)}px"></i><small>${m.slice(5)}/${m.slice(2, 4)}</small></div>`).join("")}</div>`)}
  ${box("Last 12 weeks", "শেষ ১২ সপ্তাহ", `<div class="qheat">${[...Array(84)].map((_, k) => { const t = Date.now() - (83 - k) * 864e5, c = perDay[day(t)] || 0; return `<i style="opacity:${c ? Math.min(1, .35 + c / 60) : .12}" title="${day(t)}: ${c}"></i>`; }).join("")}</div>`)}
  ${box("By question type: score and speed", "প্রশ্নের ধরন: score আর গতি", bars(Object.keys(CATS).map(c => { const l = data.filter(r => r[1] === c), [o, t, time] = sum(l); return [`${T(...CATS[c])} <small>${t ? (time / t / 1000).toFixed(1) + "s" : ""}</small>`, o, t]; }).filter(r => r[2])))}
  ${Object.entries(LV).map(([key, title]) => { const l = items.filter(x => x.level === key); return l.length ? `<div class="card qlv ${key}"><strong>${T(...title)} (${l.length})</strong>${l.slice(0, 8).map(x => { const chose = store.log.filter(g => g[1] === x.c && g[2] === x.i && !g[3]).at(-1)?.[6]; return `<div class="qrow">${label(x.c, x.i)}<b>${x.wrong}/${x.total} ✕</b><progress max="${x.total}" value="${x.wrong}"></progress><small>${T("Last missed", "শেষ ভুল")}: ${new Date(x.last).toLocaleDateString()}${chose ? ` | ${T("you chose", "বেছেছিলেন")} ${chose}` : ""}</small></div>`; }).join("")}<button type="button" class="cta qweak" data-l="${key}">${T("Practise these", "এগুলো অনুশীলন করুন")}</button></div>` : ""; }).join("")}
  ${box("Notation mastery (green strong, amber shaky, red weak, grey not asked)", "Notation দক্ষতা (সবুজ ভালো, হলুদ মোটামুটি, লাল দুর্বল, ধূসর এখনো আসেনি)", `<div class="qmap">${[...LEVEL.simple, ...LEVEL.advanced].flatMap(m => [m, m + "'"]).map(m => `<i class="${tone(data.filter(r => ["n2d","d2n","pic"].includes(r[1]) && r[2] === m))}">${m}</i>`).join("")}</div>`)}
  ${box("Formula mastery", "Formula দক্ষতা", `<div class="qmap">${FM.map((f, k) => `<i class="${tone(data.filter(r => ["build","name","use"].includes(r[1]) && r[2] === k))}">${f[0]}</i>`).join("")}</div>`)}${note()}`;
  const chart = body.querySelector(".qmonths"); chart.scrollLeft = chart.scrollWidth;
  $$('[data-n="range"] button', body).forEach(b => b.onclick = () => { range = +b.dataset.v; analysis(); });
  $$(".qweak", body).forEach(b => b.onclick = () => start(items.filter(x => x.level === b.dataset.l && !(x.c === "combine" && x.i === "R R") && (!"n2d d2n pic layer".includes(x.c) || MV[x.i[0]])).map(x => [x.c, x.i])));
}
const render = () => { if (!quizSec.hidden) setup(); if (!anaSec.hidden) analysis(); };
new MutationObserver(render).observe(quizSec, { attributes:true, attributeFilter:["hidden"] });
new MutationObserver(render).observe(anaSec, { attributes:true, attributeFilter:["hidden"] });
addTab(quizSec, quizTab); addTab(anaSec, anaTab); addTab(endSec, endTab); setup();

// ---------- history and backup inside "My progress" ----------
const read = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const unique = (list, key) => [...new Map(list.map(x => [key(x), x])).values()];
document.querySelectorAll(".dock button")[1].addEventListener("click", () => {
  const sheet = document.querySelector(".sheet"); if (!sheet || sheet.querySelector(".qdata")) return;
  const box = document.createElement("div"); box.className = "qdata"; sheet.append(box);
  box.innerHTML = `<h3>${T("Quiz history", "কুইজের ইতিহাস")}</h3>${store.ses.slice(-15).reverse().map(s => `<p class="qrow">${new Date(s.id).toLocaleString()} <b>${s.ok}/${s.ans}</b></p>`).join("") || `<p>${T("No quizzes yet.", "এখনো কোনো কুইজ নেই।")}</p>`}
  <h3>${T("Backup and restore", "Backup ও restore")}</h3><p>${T("Save your progress and quiz history as a file, or bring one from another device. Importing adds to what is here.", "অগ্রগতি আর কুইজের ইতিহাস file হিসেবে রাখুন, বা অন্য device থেকে আনুন। Import করলে আগের তথ্যের সঙ্গে যোগ হয়।")}</p>
  <button type="button" class="qex">${T("Export backup", "Backup export")}</button> <label class="qim">${T("Import backup", "Backup import")}<input type="file" accept=".json,application/json" hidden></label> <button type="button" class="qclear">${T("Clear quiz history", "কুইজ ইতিহাস মুছুন")}</button><p class="qmsg"></p><p class="fill">${T(`Last backup: ${store.backup ? new Date(store.backup).toLocaleDateString() : "never"}. Browsers can clear saved data, especially iPhone Safari after a long break, so export a backup every few weeks and keep the file safe.`, `শেষ backup: ${store.backup ? new Date(store.backup).toLocaleDateString() : "কখনো না"}। Browser নিজে থেকে data মুছে ফেলতে পারে, বিশেষ করে iPhone-এর Safari অনেকদিন না খুললে। তাই কয়েক সপ্তাহ পরপর backup export করে file-টা যত্নে রাখুন।`)}</p>`;
  navigator.storage?.persist?.();
  box.querySelector(".qex").onclick = () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify({ app:"cube-guide", progress:read("cube-progress"), quiz:store })], { type:"application/json" })); a.download = `rubiks-cube-backup-${new Date().toISOString().slice(0, 10)}.json`; store.backup = Date.now(); save(); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); };
  box.querySelector("input").onchange = async e => { try {
    const d = JSON.parse(await e.target.files[0].text()); if (d.app !== "cube-guide") throw 0;
    // only accept well-formed entries: a backup file must never be able to inject markup
    const clean = x => String(x || "").replace(/&(?!lt;|amp;)/g, "&amp;").replace(/</g, "&lt;").replace(/&lt;(\/?(?:span|b))( class="(?:ui has-bn|en|bn|qa|qm)")?>/g, "<$1$2>");
    const valid = l => Array.isArray(l) && CATS[l[1]] && (l[1] === "combine" ? /^[RULDFB]['2]?( [RULDFB]['2]?)*$/.test(l[2]) : ["n2d","d2n","pic","layer"].includes(l[1]) ? MV[String(l[2])[0]] && /^[A-Za-z]'?$/.test(l[2]) : l[1] === "way" ? !!WQ[l[2]] : Number.isInteger(l[2]) && !!(l[1] === "know" ? KNOW : FM)[l[2]]);
    for (const [m, keys] of Object.entries(d.quiz?.old || {})) for (const [k, v] of Object.entries(keys)) { const [c, i] = k.split("|"); if (!/^\d{4}-\d\d$/.test(m) || !valid([0, c, JSON.parse(i)])) continue; const mine = ((store.old ||= {})[m] ||= {}); if (!mine[k] || mine[k][1] < +v[1]) mine[k] = [+v[0] || 0, +v[1] || 0, +v[2] || 0]; }
    store.log = unique([...store.log, ...(d.quiz?.log || []).filter(valid).map(l => [+l[0], l[1], l[2], l[3] ? 1 : 0, +l[4] || 0, +l[5] || 0, clean(l[6])])], l => l[0] + l[1]).sort((a, b) => a[0] - b[0]);
    store.ses = unique([...store.ses, ...(d.quiz?.ses || []).filter(x => +x.id && +x.ans > 0).map(x => ({ id:+x.id, n:+x.n, ans:+x.ans, ok:+x.ok, cats:[] }))], x => x.id).sort((a, b) => a.id - b.id); save();
    const mine = read("cube-progress") || { marks:{}, runs:[], current:null }, p = d.progress && JSON.parse(JSON.stringify(d.progress).replace(/</g, ""));
    if (p) localStorage.setItem("cube-progress", JSON.stringify({ marks:{ ...p.marks, ...mine.marks }, runs:unique([...(p.runs || []), ...(mine.runs || [])], r => JSON.stringify(r)), current:mine.current }));
    location.reload();
  } catch { box.querySelector(".qmsg").innerHTML = T("That file is not a backup from this site.", "এই file-টি এই site-এর backup নয়।"); } };
  let armed = false; box.querySelector(".qclear").onclick = e => { if (!armed) { armed = true; e.currentTarget.innerHTML = T("Tap again to erase", "মুছতে আবার চাপুন"); return; } store.log = []; store.ses = []; save(); e.currentTarget.innerHTML = T("History cleared", "ইতিহাস মোছা হয়েছে"); box.querySelectorAll(".qrow").forEach(x => x.remove()); render(); };
});
})();
