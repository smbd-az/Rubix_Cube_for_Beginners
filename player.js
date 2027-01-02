// Show-on-cube window: fixed camera, arrows always on top, one goal per step, repeat rounds, two-part double turns.
(() => {
const scene = $(".scene");
let cam = [-30, -20], focusOnly = false, settling = false, shown = false, played = false, quiet = false, expected = null, pending = null, doneText = null, winTimer;
try { focusOnly = localStorage.getItem("cube-focus") === "1"; } catch {}
const NOTE = { "R U R' U'":2, "L' U' L U":2, "F R U R' U' F'":4, "R U R' U R U2 R'":5, "U R U' L' U R' U' L":6, "U R U' R' x2":2, "F U R U' R' F'":4, "R' D' R D":7, "R' D' R D x2":7, "D' R' D R x2":7 };
// What the rest of the cube looks like at this stage, so a demo never ends on a solved cube
const PRE = { 1: "L2 B2 R2 U L2 B2 U' R2", 3: "F R U R' U' F' U R U R' U R U2 R' U2 U R U' L' U R' U' L", 4: "U R U' L' U R' U' L U", 5: "U R U' L' U R' U' L" };
const DONE = { 1: ["The white edge is now in its place.", "White edge-টি এখন নিজের জায়গায় বসেছে।"], 2: ["The white corner is now in its place.", "White corner-টি এখন নিজের জায়গায় বসেছে।"],
  3: ["The middle-layer edge is now in its place.", "মাঝের layer-এর edge-টি এখন নিজের জায়গায় বসেছে।"], 4: ["The yellow cross is made.", "Yellow cross তৈরি হয়েছে।"],
  5: ["The yellow edges now match their centres.", "Yellow edge-গুলো এখন নিজেদের center-এর সঙ্গে মিলেছে।"], 6: ["The yellow corners are now in their homes.", "Yellow corner-গুলো এখন নিজের ঘরে এসেছে।"], 7: ["The cube is solved.", "Cube সমাধান হয়েছে।"] };
const svg = scene.appendChild(document.createElementNS("http://www.w3.org/2000/svg", "svg")); svg.id = "arrows";
const inset = scene.appendChild(document.createElement("div")); inset.id = "under";
const hold = stage.insertBefore(document.createElement("div"), scene); hold.id = "hold";
const say = (en, bn) => document.body.dataset.lang === "bn" ? bn : en;
const size = p => p.reduce((t, v) => t + Math.abs(v), 0);
let chips = [], rounds = 1, steps = [], level = 0, pieces = 0, last = null, mistake = null;
const badMark = scene.appendChild(document.createElement("div")); badMark.id = "bad"; badMark.textContent = "✕"; badMark.hidden = true;

// Colour only what the current step cares about, so the cube never looks finished too early.
function mask(alg) {
  const target = level === 1 ? (alg === "D' F D" ? "1,1,0" : "0,1,1") : level === 2 ? (alg.startsWith("L'") ? "-1,1,1" : "1,1,1") : level === 3 ? (alg.includes("y'") ? "-1,0,1" : "1,0,1") : level >= 6 ? "1,-1,1" : "";
  if (level <= 5) stickers.forEach(s => {
    const y = s.p[1], edge = size(s.p) === 2;
    const show = size(s.p) === 1 || String(s.p) === target || (level === 2 && y === 1 && edge) || (level === 3 && y === 1) ||
      (level === 4 && (y >= 0 || (edge && s.n[1] === -1))) || (level === 5 && (y >= 0 || edge));
    if (!show) s.dim = true;
  });
  stickers.forEach(s => {
    const y = s.p[1], z = size(s.p);
    s.ring = !!target && String(s.p) === target;
    s.win = (level <= 3 && s.ring) || (level === 4 && y === -1 && z === 2 && s.n[1] === -1) || (level === 5 && y === -1 && z === 2) || (level === 6 && y === -1 && z === 3) || (level === 7 && y === -1 && z === 3 && s.n[1] === -1);
  });
  if (level === 6) ["-1,-1,1", "1,-1,-1"].forEach((pos, k) => { // corners end in place but still twisted
    const c = stickers.filter(s => String(s.p) === pos), colours = c.map(s => s.el.style.background);
    c.forEach((s, j) => s.el.style.background = colours[(j + k + 1) % 3]);
  });
}

load = function (alg, setup, white, bad) {
  if (busy) return;
  keep = pending; solving = pending?.solve || null;
  clearInterval(spin); clearTimeout(timer); playing = false; pieces = 0; i = 0; current = [alg, setup, white, bad]; mistake = bad || null; cam = [-30, -20]; shown = false; settling = false; played = false; doneText = null; quiet = false; expected = null; clearVerdict();
  if (last?.closest("#guide, .cheat")) {
    const id = last.closest("#guide .formula")?.closest("section")?.id;
    level = id ? Math.max(0, +id.slice(1) - 3) : 0; if (NOTE[alg] && (!id || +id.slice(1) < 4)) level = NOTE[alg]; last = null;
  }
  const [seq, n] = alg.split(/ x(?=\d)/); chips = seq.split(" "); rounds = +n || 1; steps = [];
  for (let r = 0; r < rounds; r++) chips.forEach((m, c) => {
    if (m.includes("2")) [1, 2].forEach(half => steps.push({ m: m[0], c, r, half }));
    else steps.push({ m, c, r });
  });
  moves = steps.map(s => s.m); build(white);
  if (pending) custom();
  else if (level) {
    mask(alg);
    const undo = expand(setup || alg), pre = level === 2 ? (alg.startsWith("L'") ? "R U R' U' B U B' U'" : "L' U' L U B' U' B U") : PRE[level];
    if (pre) pre.split(" ").forEach(m => apply(m, info(m).deg));
    undo.filter(m => m[0] === "y").forEach(m => apply(m, info(m).deg));
    undo.reverse().forEach(m => apply(m, -info(m).deg));
  }
  draw();
};

next = function () {
  if (busy || i >= moves.length) return;
  if (cam[0] !== -30 || cam[1] !== -20) { // glide back to the normal view before a formula starts
    settling = true; cam = [-30, -20]; cube.style.transition = "transform .45s"; draw();
    setTimeout(() => { cube.style.transition = ""; settling = false; draw(); next(); }, 480);
    return;
  }
  played = true;
  turn(moves[i], false, () => {
    i++; if (i >= moves.length) playing = false;
    draw();
    if (playing) timer = setTimeout(next, (steps[i-1].half === 1 ? 750 : 450) / $("#speed").value);
  });
};

// Arrows are projected onto a flat layer above the cube, so a turning layer can never hide them.
function project(p, k) {
  const r = Math.PI / 180, cy = Math.cos(cam[1]*r), sy = Math.sin(cam[1]*r), cx = Math.cos(cam[0]*r), sx = Math.sin(cam[0]*r);
  let [x, y, z] = p.map(v => v * S);
  [x, z] = [x*cy + z*sy, -x*sy + z*cy]; [y, z] = [y*cx - z*sx, y*sx + z*cx];
  const f = 1000 / (1000 - z*k);
  return [scene.clientWidth/2 + x*k*f, scene.clientHeight/2 + y*k*f];
}
const H = 1.57;
const column = x => [[x,1.3,H], [x,-1.1,H], [x,-H,1.1], [x,-H,-1]];
const row = y => [[H,y,-1], [H,y,1.1], [1.1,y,H], [-1.3,y,H]];
const ring = Array.from({ length: 12 }, (_, k) => { const a = (160 + k*20) * Math.PI / 180; return [1.15*Math.cos(a), 1.15*Math.sin(a), H]; });
const over = z => [[-1.2,-H,z], [1.1,-H,z], [H,-1.1,z], [H,1.2,z]];
let spin;
const yTurnsIn = list => list.reduce((t, m) => m[0] === "y" ? t + (m.includes("2") ? 2 : m.includes("'") ? 3 : 1) : t, 0);
const BACK = [[1.3,-H,-1], [0,-H,-1], [-1.3,-H,-1]];
const paths = m => ({ R:[column(1)], L:[column(-1).reverse()], U:[row(-1)], D:[row(1).reverse()], F:[ring], B:[BACK], y:[row(-1), row(0), row(1)],
  x:[column(1), column(0), column(-1)], z:[ring, over(0), over(-1)], M:[column(0).reverse()], E:[row(0).reverse()], S:[ring],
  r:[column(1), column(0)], l:[column(-1).reverse(), column(0).reverse()], u:[row(-1), row(0)], d:[row(1).reverse(), row(0).reverse()], f:[ring, over(0)], b:[BACK, BACK.map(q => [q[0], q[1], 0])] })[m[0]].map(p => m.includes("'") ? [...p].reverse() : p);
function arrows(m, k) {
  svg.innerHTML = !m ? "" : paths(m).map(points => {
    const q = points.map(p => project(p, k)), [a, b] = q.slice(-2), t = Math.atan2(b[1]-a[1], b[0]-a[0]);
    const head = [2.6, -2.6].map(d => [b[0] + 15*Math.cos(t+d), b[1] + 15*Math.sin(t+d)]);
    const mid = (u, v) => [(u[0]+v[0])/2, (u[1]+v[1])/2];
    let line = `M${q[0]}`; for (let k = 1; k < q.length - 1; k++) line += `Q${q[k]} ${mid(q[k], q[k+1])}`;
    const d = `${line}L${b}M${head[0]}L${b}L${head[1]}`;
    return `<path class="halo" d="${d}"/><path d="${d}"/>`;
  }).join("");
}

const TEXT = {
  R:["Right side goes up","ডান পাশটা উপরে উঠবে","Right side comes down","ডান পাশটা নিচে নামবে"],
  L:["Left side comes down","বাম পাশটা নিচে নামবে","Left side goes up","বাম পাশটা উপরে উঠবে"],
  U:["Top layer moves left","উপরের layer বাম দিকে যাবে","Top layer moves right","উপরের layer ডান দিকে যাবে"],
  D:["Bottom layer moves right","নিচের layer ডান দিকে যাবে","Bottom layer moves left","নিচের layer বাম দিকে যাবে"],
  F:["Front face: top goes to your right","সামনের পাশ আপনার ডান দিকে ঘুরবে","Front face: top goes to your left","সামনের পাশ আপনার বাম দিকে ঘুরবে"],
  B:["Back layer: top part moves left","পেছনের layer-এর উপরের অংশ বামে যাবে","Back layer: top part moves right","পেছনের layer-এর উপরের অংশ ডানে যাবে"],
  y:["Turn the whole cube: right face comes to the front","পুরো cube ঘোরান: ডান পাশ সামনে আসবে","Turn the whole cube: left face comes to the front","পুরো cube ঘোরান: বাম পাশ সামনে আসবে"]
};
const PIECES = [["Centre pieces: 6, one colour each","Center piece: ৬টি, প্রতিটিতে ১টি রং"], ["Edge pieces: 12, two colours each","Edge piece: ১২টি, প্রতিটিতে ২টি রং"], ["Corner pieces: 8, three colours each","Corner piece: ৮টি, প্রতিটিতে ৩টি রং"]];

draw = function () {
  const k = Math.min(1, scene.clientHeight/360 || 1, scene.clientWidth/([1,2,3].includes(level) ? 440 : 330) || 1);
  dimPaint(); fb.textContent = say("Show unneeded pieces in grey", "অপ্রয়োজনীয় পিস ধূসর দেখান"); fb.setAttribute("aria-pressed", focusOnly);
  if (pieces) solving = null;
  fb.hidden = !!solving; nextStep.hidden = !solving?.next; hint.hidden = !solving?.phase || !!solving.quiet; stage.classList.toggle("solving", !!solving);
  nextStep.textContent = say("Go to next step ›", "পরের ধাপে যান ›");
  cube.style.transform = `scale3d(${k},${k},${k}) rotateX(${cam[0]}deg) rotateY(${cam[1]}deg)`; // the camera moves only when you drag a still view
  stage.classList.toggle("static", !!pieces);
  inset.hidden = (![1, 2, 3].includes(level) && !(mistake && level === 4)) || cam[0] > 0; badMark.hidden = !(mistake && i >= steps.length && !pieces);
  inset.innerHTML = gridHtml(stickers);
  if (pieces) { arrows(null, k); $("#now").textContent = say(...pieces); return; }
  const s = steps[Math.min(i, steps.length-1)], done = i >= steps.length;
  if (!s) return;
  arrows(done || settling || cam[0] !== -30 || cam[1] !== -20 ? null : s.m, k);
  const pills = rounds < 2 ? "" : `<div class="rounds">${say(`Same formula, ${rounds} times`, `একই formula, ${rounds} বার`)} ${Array.from({ length: rounds }, (_, r) => `<u class="${done || r < s.r ? "done" : r === s.r ? "on" : ""}">${r+1}</u>`).join("")}</div>`;
  const ex = mistake && current[1] ? expand(current[1]) : [], bad = new Set();
  if (mistake) { chips.forEach((m, c) => { if (ex[c] !== m) bad.add(c); }); if (chips.length < ex.length) bad.add(chips.length - 1); }
  $("#moves").innerHTML = pills + `<div class="group${chips.length > 14 ? " long" : ""}">${chips.map((m, c) => `<span class="m${!done && c === s.c ? " on" : ""}${bad.has(c) ? " x" : ""}" style="--face:${COLOR[m[0]]}">${m}${m.includes("2") ? `<em>${!done && c === s.c ? s.half : 2}/2</em>` : ""}</span>`).join("")}</div>`;
  const t = TEXT[s.m[0]] || NEW(s.m), way = s.m.includes("'") ? 2 : 0;
  $("#now").textContent = done
    ? mistake ? "❌ " + say(...mistake) + say(" The ✕ marks show what went wrong. Drag the cube to see the other sides.", " ✕ চিহ্নগুলো দেখায় কী ভুল হয়েছে। অন্য পাশ দেখতে cube টেনে ঘোরান।") : ((doneText || DONE[level]) ? say(...(doneText || DONE[level])) + remind() : say("Done", "হয়ে গেছে"))
    : `${s.m}${s.half ? ` (${s.half}/2)` : ""}: ${say(t[way], t[way+1])}${s.half ? say(". Two turns for now: accuracy before speed.", "। আপাতত দুইটি আলাদা চাল: আগে নির্ভুলতা, পরে গতি।") : ""}`;
  if (mistake && current[1] && !expected && i === 0) { // what the cube would look like after the CORRECT moves
    const V = stickers.map(s => ({ p: s.p, n: s.n, bg: s.el.style.background }));
    [...expand(current[1]), ...Array(((yTurnsIn(chips) - yTurnsIn(expand(current[1]))) % 4 + 4) % 4).fill("y")].forEach(m => { const { a, deg } = info(m); V.forEach(v => { if (inMove(m, v, a)) { v.p = rotate(v.p, a, deg); v.n = rotate(v.n, a, deg); } }); });
    expected = Object.fromEntries(V.map(v => [v.p + "|" + v.n, v.bg]));
  }
  hold.hidden = true;
  $("#play").textContent = playing ? say("Pause", "থামান") : say("Play", "চালিয়ে দেখুন");
  if (done && (steps.length > 1 || level) && !shown && played && !quiet) {
    shown = true; flash(!mistake);
    if (mistake && expected) { stickers.forEach(s => { const d = s.el.style.background !== expected[s.p + "|" + s.n]; s.no = mistake[2] ? mistake[2](s, d) : d; }); dimPaint(); }
    if (!mistake) { stickers.forEach(s => s.el.classList.toggle("win", !!s.win && (level !== 4 || s.el.style.background.includes("247, 200, 27")))); clearTimeout(winTimer); winTimer = setTimeout(() => stickers.forEach(s => s.el.classList.remove("win")), 12400); }
  }
  if (level === 4 && !pieces && !quiet && !mistake && !solving && steps.length && i >= steps.length) {
    const up = stickers.filter(s => s.n[1] === -1 && s.p[1] === -1 && s.p.filter(Boolean).length === 2 && s.el.style.background.includes("247, 200, 27"));
    const line = up.length === 2 && up[0].p[0] + up[1].p[0] === 0 && up[0].p[2] + up[1].p[2] === 0;
    $("#now").textContent = up.length === 4 ? say("The yellow cross is done.", "Yellow cross সম্পূর্ণ হয়েছে।")
      : up.length === 0 ? say("This is the yellow Dot, not the cross yet. Follow Shape 1.", "এটি yellow Dot, cross এখনো হয়নি। Shape 1 দেখুন।")
      : line ? say("You now have a yellow Line, not the cross yet. Turn U until it runs left to right, then follow Shape 3.", "এখন yellow Line পেলেন, cross এখনো হয়নি। U ঘুরিয়ে আড়াআড়ি করে Shape 3 করুন।")
      : say("You now have a yellow L-shape, not the cross yet. Follow Shape 2.", "এখন yellow L-shape পেলেন, cross এখনো হয়নি। Shape 2 করুন।");
    stickers.forEach(s => { const on = s.n[1] === -1 && s.p[1] === -1 && s.p.filter(Boolean).length < 3 && s.el.style.background.includes("247, 200, 27"); s.el.classList.toggle("ring", on); if (!on) s.el.classList.remove("win"); });
  }
  // success turns every marked piece green together; stepping back or restarting clears the green
  const marks = stickers.map(s => s.el.classList);
  if (marks.some(c => c.contains("win"))) {
    if (i < steps.length) { marks.forEach(c => c.remove("win")); clearTimeout(winTimer); shown = false; }
    else marks.forEach(c => { if (c.contains("ring") || c.contains("ok")) c.add("win"); });
  }
  if (solving?.phase && steps.length) {
    const c = steps[Math.min(i, steps.length - 1)].c;
    hint.textContent = say("Hold your cube as in photo 1: yellow centre on top, blue centre facing you. Copy each move, one at a time. For y, turn the whole cube.", "ছবি ১-এর মতো ধরুন: yellow center উপরে, blue center আপনার দিকে। একটি একটি করে প্রতিটি চাল অনুকরণ করুন। y হলে পুরো cube ঘোরান।");
    $("#now").textContent = (i >= steps.length ? (solving.quiet ? "" : say("Your cube is solved.", "আপনার cube সমাধান হয়ে গেছে।")) : solving.phase[c]) + " | " + $("#now").textContent;
  }
  const strip = $("#moves"), now = strip.querySelector(".m.on");
  strip.scrollLeft = now ? now.offsetLeft - (strip.clientWidth - now.offsetWidth) / 2 : steps.length && i >= steps.length ? strip.scrollWidth : 0;
};

highlight = function (count) {
  clearInterval(spin);
  clearTimeout(timer); playing = false; clearVerdict(); pieces = PIECES[count-1]; mistake = null; level = 0; cam = [-30, -20]; i = 0; moves = []; steps = []; build();
  stickers.forEach(s => { s.dim = size(s.p) !== count; s.ring = size(s.p) === count; });
  draw();
};

// A still cube that only shows what to look at
window.look = (setup, show, text, stepNo, white, twist, view, moved, extra) => {
  clearInterval(spin); clearTimeout(timer); playing = false; clearVerdict(); pieces = text; mistake = null; level = stepNo; i = 0; moves = []; steps = []; build(white); cam = view || [-30, -20];
  const ex = extra || {}, mk = ex.mark || "";
  stickers.forEach(s => { s.home = s.p; s.dim = size(s.p) !== 1 && !show(s); });
  const focus = ex.force || stickers.filter(s => size(s.p) !== 1 && show(s)).length <= 12;
  stickers.forEach(s => { const on = focus && show(s); const k = on === true ? mk || "ring" : on; s.ring = k === "ring"; s.ok = k === "ok"; s.no = k === "no"; });
  for (const tw of twist ? (Array.isArray(twist[0]) ? twist : [twist]) : []) {
    const c = stickers.filter(s => String(s.p) === tw[0]), colours = c.map(s => s.el.style.background);
    c.forEach((s, j) => s.el.style.background = colours[(j + tw[1]) % colours.length]);
  }
  if (setup) expand(setup).reverse().forEach(m => apply(m, -info(m).deg));
  if (ex.paint) stickers.forEach(s => { s.el.style.background = ex.paint[s.p + "|" + s.n] || s.el.style.background; });
  if (ex.after) stickers.forEach(s => { const on = show(s); const k = on === true ? mk || "ring" : on; s.ring = k === "ring"; s.ok = k === "ok"; s.no = k === "no"; s.dim = size(s.p) !== 1 && !on; });
  if (ex.orbit) spin = setInterval(() => { cam = [-25, cam[1] - .7]; draw(); }, 50);
  if (moved) stickers.forEach(s => { s.ring = size(s.p) === 3 && String(s.p) !== String(s.home); s.dim = size(s.p) !== 1 && !s.ring; });
  draw();
};
const remind = () => level === 5 && / U$/.test(current[1] || "") ? say(" Now turn U, U' or U2 until all 4 edges match.", " এখন U, U' বা U2 ঘুরিয়ে ৪ (চার)টি edge-ই মেলান।") : "";
window.customStart = p => { pending = p; };
function custom() { // a hand-made starting position: flipped, wrong-slot or swapped middle edges
  const p = pending; pending = null; level = p.level ?? level; quiet = !!p.quiet;
  const at = pos => stickers.filter(s => String(s.p) === pos);
  if (p.map) stickers.forEach(s => { s.el.style.background = p.map[s.p + "|" + s.n] || s.el.style.background; });
  p.ops.forEach(op => {
    if (op.flip) { const c = at(op.flip), col = c.map(s => s.el.style.background); c.forEach((s, j) => s.el.style.background = col[(j + 1) % col.length]); }
    if (op.cycle) { const col = op.cycle.map(pos => at(pos).map(s => s.el.style.background)); op.cycle.forEach((pos, k) => at(pos).forEach((s, j) => s.el.style.background = col[(k + col.length - 1) % col.length][j])); }
  });
  stickers.forEach(s => { s.ring = [].concat(p.ring).includes(String(s.p)); s.win = s.ring; });
  (p.moves || []).forEach(m => apply(m, info(m).deg));
  doneText = p.done;
}
Object.assign(COLOR, { x:"#8251c4", z:"#8251c4", M:"#2a9d8f", E:"#2a9d8f", S:"#2a9d8f", r:COLOR.R, l:COLOR.L, u:COLOR.U, d:COLOR.D, f:COLOR.F, b:COLOR.B });
const LIKE = { x:"R", y:"U", z:"F", M:"L", E:"D", S:"F", r:"R", l:"L", u:"U", d:"D", f:"F", b:"B" };
const WHAT = { x:["the whole cube", "পুরো cube"], z:["the whole cube", "পুরো cube"], M:["the middle slice between L and R", "L আর R-এর মাঝের slice"], E:["the middle slice between U and D", "U আর D-এর মাঝের slice"], S:["the middle slice between F and B", "F আর B-এর মাঝের slice"],
  r:["the right two layers", "ডানের দুইটি layer"], l:["the left two layers", "বামের দুইটি layer"], u:["the top two layers", "উপরের দুইটি layer"], d:["the bottom two layers", "নিচের দুইটি layer"], f:["the front two layers", "সামনের দুইটি layer"], b:["the back two layers", "পেছনের দুইটি layer"] };
const NEW = m => { const c = m[0], p = m.includes("'"), w = WHAT[c], l = LIKE[c] + (p ? "'" : "");
  return [`Turn ${w[0]} like ${l}`, `${w[1]} ${l}-এর মতো ঘোরান`, `Turn ${w[0]} like ${l}`, `${w[1]} ${l}-এর মতো ঘোরান`]; };
function clearVerdict() { verdict.className = ""; verdict.textContent = ""; }
const verdict = scene.appendChild(document.createElement("div")); verdict.id = "verdict";
function flash(good) { verdict.textContent = good ? "✅" : "👎"; verdict.className = ""; void verdict.offsetWidth; verdict.className = "show"; }
const gridHtml = list => `<small>${say("Underneath", "নিচের দিক")}</small><div>${[1,0,-1].flatMap(z => [-1,0,1].map(x => `<i style="background:${list.find(q => q.n[1] === 1 && q.p[0] === x && q.p[2] === z)?.el.style.background}"></i>`)).join("")}</div>`;
const turnOrig = turn;
turn = function (m, back, done) { // the underneath picture changes halfway through every move
  turnOrig(m, back, done);
  if (inset.hidden) return;
  const { a, deg } = info(m), d = back ? -deg : deg;
  setTimeout(() => { inset.innerHTML = gridHtml(stickers.map(s => inMove(m, s, a) ? { el: s.el, p: rotate(s.p, a, d), n: rotate(s.n, a, d) } : s)); }, 375 / $("#speed").value);
};
function dimPaint() {
  stickers.forEach(s => {
    s.el.style.opacity = 1;
    s.el.style.filter = s.dim && focusOnly ? "grayscale(1) brightness(.7)" : "";
    s.el.classList.toggle("ring", !!s.ring); s.el.classList.toggle("ok", !!s.ok); s.el.classList.toggle("no", !!s.no);
  });
}
const fb = document.createElement("button"); fb.id = "focusbtn"; fb.type = "button"; $(".stage .controls").append(fb);
fb.onclick = () => { focusOnly = !focusOnly; try { localStorage.setItem("cube-focus", focusOnly ? "1" : "0"); } catch {} draw(); };
// Still views can be turned by dragging, so every side can be seen
let drag = null;
scene.addEventListener("pointerdown", e => { clearInterval(spin); if (!playing && !busy) { drag = [e.clientX, e.clientY]; scene.setPointerCapture?.(e.pointerId); } });
scene.addEventListener("pointermove", e => {
  if (!drag) return;
  cam = [Math.max(-80, Math.min(80, cam[0] - (e.clientY - drag[1]) * .5)), cam[1] + (e.clientX - drag[0]) * .5];
  drag = [e.clientX, e.clientY]; draw();
});
scene.addEventListener("pointerup", () => drag = null);
window.showCube = (map, text) => {
  clearInterval(spin); // a still cube in the colours you give it
  clearTimeout(timer); playing = false; clearVerdict(); pieces = text; mistake = null; level = 0; i = 0; moves = []; steps = []; build(false); cam = [-30, -20];
  stickers.forEach(s => { s.el.style.background = map[s.p + "|" + s.n] || s.el.style.background; s.dim = false; s.ring = false; });
  draw();
};
let keep = null, solving = null;
const nextStep = document.createElement("button"); nextStep.type = "button"; nextStep.id = "nextstep"; nextStep.hidden = true; $(".stage .controls").append(nextStep);
nextStep.onclick = () => { const go = solving?.next; if (go) { shut(); go(); } };
const hint = document.createElement("p"); hint.id = "solvehint"; hint.hidden = true; stage.prepend(hint);
$("#reset").onclick = () => { pending = keep; load(...current); };
const shut = () => { clearInterval(spin); stage.classList.remove("open"); pause(); clearVerdict(); };
document.addEventListener("click", e => {
  last = e.target;
  if (stage.classList.contains("open") && !stage.contains(e.target) && !e.target.closest(".cheat")) { e.preventDefault(); e.stopPropagation(); shut(); }
}, true);
document.addEventListener("keydown", e => { if (e.key === "Escape") shut(); });
$("#close").onclick = shut;
$("#close").textContent = "✕";
window.ResizeObserver && new ResizeObserver(() => draw()).observe(scene);
load("R");
})();
