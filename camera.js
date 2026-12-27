// Photo tab: reads the colours of six faces, lets you fix them, checks them, and shows the cube in 3D.
// Photos are never stored or sent: only the average colour of each sticker is kept, in memory.
(() => {
const T = (en, bn) => `<span class="ui has-bn"><span class="en">${en}</span><span class="bn">${bn}</span></span>`;
const make = (tag, cls, html, parent) => { const el = document.createElement(tag); el.className = cls; el.innerHTML = html || ""; parent?.append(el); return el; };
const holder = [...document.querySelectorAll("#guide p")].find(p => p.textContent.trim() === "@camera");
if (!holder) return;
const box = make("div", "cam"); holder.replaceWith(box);
const section = box.closest("section"), say = (en, bn) => document.body.dataset.lang === "bn" ? bn : en;

const ORDER = ["F", "R", "B", "L", "U", "D"], LABELS = "URFDLB";
const SHOW = { U:"#f7c81b", D:"#f4f5f2", F:"#1f5fd0", B:"#159a55", R:"#cf2f38", L:"#f07d16" };
const NAME = { F:["Front", "সামনে"], R:["Right", "ডান"], B:["Back", "পেছন"], L:["Left", "বাম"], U:["Top", "উপর"], D:["Bottom", "নিচ"] };
const HOW = {
  F: ["Hold the cube with the yellow centre on top and the blue centre facing the camera.", "Cube এমনভাবে ধরুন যাতে yellow center উপরে আর blue center camera-র দিকে থাকে।"],
  R: ["Keep yellow on top. Turn the whole cube to the left, so the face that was on your right now faces the camera (red centre).", "Yellow উপরে রাখুন। পুরো cube বাঁ দিকে ঘোরান, যাতে যে পাশটি আপনার ডানে ছিল সেটি এখন camera-র দিকে থাকে (red center)।"],
  B: ["Keep yellow on top. Turn the whole cube to the left once more (green centre).", "Yellow উপরে রাখুন। পুরো cube আরেকবার বাঁ দিকে ঘোরান (green center)।"],
  L: ["Keep yellow on top. Turn the whole cube to the left once more (orange centre).", "Yellow উপরে রাখুন। পুরো cube আরেকবার বাঁ দিকে ঘোরান (orange center)।"],
  U: ["Go back to blue facing the camera. Then tip the top of the cube toward the camera, so the yellow centre faces you. The blue side must be at the bottom of the picture.", "আবার blue camera-র দিকে নিন। তারপর cube-এর উপরের অংশ camera-র দিকে কাত করুন, যাতে yellow center আপনার দিকে থাকে। Blue পাশটি ছবির নিচে থাকতে হবে।"],
  D: ["Go back to blue facing the camera. Then tip the bottom of the cube toward the camera, so the white centre faces you. The blue side must be at the top of the picture.", "আবার blue camera-র দিকে নিন। তারপর cube-এর নিচের অংশ camera-র দিকে কাত করুন, যাতে white center আপনার দিকে থাকে। Blue পাশটি ছবির উপরে থাকতে হবে।"]
};
// where each sticker of a photographed face sits on the cube (same coordinates as the 3D cube)
const CELL = { F:(r,c) => [[c-1, r-1, 1], [0,0,1]], R:(r,c) => [[1, r-1, 1-c], [1,0,0]], B:(r,c) => [[1-c, r-1, -1], [0,0,-1]],
               L:(r,c) => [[-1, r-1, c-1], [-1,0,0]], U:(r,c) => [[c-1, -1, r-1], [0,-1,0]], D:(r,c) => [[c-1, 1, 1-r], [0,1,0]] };
let samples = {}, net = null, cur = 0, stream = null;

make("p", "tip", T("Good light, no shadows and no reflections work best. Fill the square with the face. You can retake any face, and fix any sticker by tapping it.", "ভালো আলো, ছায়া আর প্রতিফলন ছাড়া হলে সবচেয়ে ভালো। Face-টি দিয়ে square ভরিয়ে নিন। যেকোনো face আবার তোলা যায়, আর ভুল sticker চাপ দিয়ে ঠিক করা যায়।"), box);
make("p", "fill", T("Centres never move relative to each other, so a centre’s colour tells you the colour of that whole side. While taking photos, watch only the centre colours and ignore the other pieces.", "Center একে অপরের সাপেক্ষে কখনো সরে না, তাই center-এর রংই বলে দেয় ওই পুরো পাশের রং কী। তাই ছবি তোলার সময় শুধু center-এর রং দেখুন, বাকি piece-এর রং নিয়ে ভাববেন না।"), box);
const stepBox = make("div", "camstep", "", box), wrap = make("div", "camwrap", "<div class='camgrid'></div>", box);
const video = make("video", "", "", wrap); video.setAttribute("playsinline", ""); video.muted = true; wrap.prepend(video);
const solveBox = make("div", "camsolve", "", box), msg = make("p", "tip", "", box), bar = make("div", "pgacts", "", box), strip = make("div", "camstrip", "", box), netBox = make("div", "camnet", "", box), result = make("div", "camresult", "", box);
const btn = (html, cls, run) => { const b = make("button", cls, html, bar); b.type = "button"; b.onclick = run; return b; };
const startB = btn(T("Start camera", "Camera চালু করুন"), "cta", start), snapB = btn(T("Take photo", "ছবি তুলুন"), "cta", snap), stopB = btn(T("Stop camera", "Camera বন্ধ করুন"), "mini", stop);
const handB = btn(T("Enter colours by hand", "ম্যানুয়ালি কিউবের রং বসান"), "mini", () => { stop(); net = Object.fromEntries(ORDER.map(f => [f, Array.from({ length: 9 }, (_, i) => i === 4 ? f : "?")])); drawNet(); });
snapB.hidden = stopB.hidden = true; wrap.hidden = true;

function guideCube(front, top) {
  const side = (o, u, v, centre) => [0,1,2].flatMap(i => [0,1,2].map(j => { const P = (a, b) => [o[0] + u[0]*a + v[0]*b, o[1] + u[1]*a + v[1]*b];
    return `<polygon points="${[P(i,j), P(i+1,j), P(i+1,j+1), P(i,j+1)]}" fill="${i === 1 && j === 1 && centre ? centre : "#8a909c"}" stroke="#16181d" stroke-width="2.5" stroke-linejoin="round"/>`; })).join("");
  return `<svg viewBox="0 0 130 136">${side([8,50], [26,0], [0,26], front)}${side([8,50], [26,0], [12,-13], top)}${side([86,50], [12,-13], [0,26])}</svg>`;
}
function steps() {
  const f = ORDER[Math.min(cur, 5)];
  stepBox.innerHTML = cur > 5 ? `<strong>${T("All six faces are done", "ছয়টি face-ই হয়ে গেছে")}</strong>` : `<strong>${T(`Photo ${cur + 1} of 6: ${NAME[f][0]}`, `ছবি ${"১২৩৪৫৬"[cur]}/৬: ${NAME[f][1]}`)}</strong><p>${T(...HOW[f])}</p><div class="cguide"><small>${T("Centre that stays on top (not in the photo)", "উপরে থাকবে এই center (ছবিতে আসবে না)")}</small><i style="background:${SHOW[{ U:"B", D:"F" }[f] || "U"]}"></i><div>${Array.from({ length:9 }, (_, k) => `<b${k === 4 ? ` style="background:${SHOW[f]}"` : ""}></b>`).join("")}</div><small>${T("Photograph only this one side", "শুধু এই একটি পাশের ছবি তুলুন")}</small><small>${T("Only centre colours matter for holding the cube", "Cube ধরার জন্য শুধু center-এর রং দেখুন")}</small></div><p class="fill">${T("Fill the 9 squares with the 9 stickers of one side only. Keep other sides, fingers and background out of the squares, or colours may be read wrongly. Red, orange and yellow need bright, white light.", "৯টি ঘরে শুধু একটি পাশের ৯টি sticker মিলিয়ে বসান। অন্য পাশ, আঙুল বা background ঘরের ভেতরে আনবেন না, নাহলে রং ভুল পড়তে পারে। Red, orange আর yellow ঠিকভাবে চিনতে সাদা ও উজ্জ্বল আলো দরকার।")}</p>`;
}
async function start(keep) {
  if (!navigator.mediaDevices?.getUserMedia) { msg.innerHTML = T("This browser cannot use the camera here. Use “Enter colours by hand”. The camera needs the https address of your site.", "এই browser-এ এখানে camera ব্যবহার করা যাচ্ছে না। “ম্যানুয়ালি কিউবের রং বসান” ব্যবহার করুন। Camera-র জন্য আপনার site-এর https ঠিকানা লাগে।"); return; }
  try {
    stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" }, width: { ideal: 1280 } }, audio: false });
    document.body.classList.add("shooting"); wrap.classList.add("viewfinder"); msg.classList.add("camnote"); stopB.classList.add("stopcam"); video.srcObject = stream; await video.play(); wrap.hidden = false; snapB.hidden = stopB.hidden = false; startB.hidden = true; msg.textContent = ""; if (keep !== true) { samples = {}; cur = 0; } net = null; steps(); drawStrip(); netBox.innerHTML = result.innerHTML = "";
  } catch { msg.innerHTML = T("The camera was not allowed. You can allow it in your browser settings, or use “Enter colours by hand”.", "Camera-র অনুমতি দেওয়া হয়নি। Browser settings থেকে অনুমতি দিতে পারেন, অথবা “ম্যানুয়ালি কিউবের রং বসান” ব্যবহার করুন।"); }
}
function stop() { document.body.classList.remove("shooting"); stream?.getTracks().forEach(t => t.stop()); stream = null; video.srcObject = null; wrap.hidden = snapB.hidden = stopB.hidden = true; startB.hidden = false; }
new MutationObserver(() => { if (section.hidden) stop(); }).observe(section, { attributes: true, attributeFilter: ["hidden"] });

function snap() { // keep only the 9 average colours, then wipe the picture
  const vw = video.videoWidth, vh = video.videoHeight; if (!vw) return;
  const c = document.createElement("canvas"); c.width = vw; c.height = vh; const g = c.getContext("2d", { willReadFrequently: true }); g.drawImage(video, 0, 0);
  const S = Math.min(vw, vh) * .8, x0 = (vw - S) / 2, y0 = (vh - S) / 2, cell = S / 3, h = cell * .2, out = [], spread = [];
  for (let r = 0; r < 3; r++) for (let k = 0; k < 3; k++) {
    const d = g.getImageData(x0 + k*cell + cell/2 - h, y0 + r*cell + cell/2 - h, 2*h, 2*h).data, n = d.length / 4, s = [0, 0, 0];
    for (let q = 0; q < d.length; q += 4) { s[0] += d[q]; s[1] += d[q+1]; s[2] += d[q+2]; }
    out.push(s.map(v => v / n));
    let m = 0, m2 = 0; for (let q = 0; q < d.length; q += 4) { const l = (d[q] + d[q+1] + d[q+2]) / 3; m += l; m2 += l * l; } spread.push(Math.sqrt(Math.max(0, m2 / n - (m / n) ** 2)));
  }
  c.width = c.height = 0;
  const f = ORDER[Math.min(cur, 5)], mine = lab(out[4]), got = seen(mine);
  if (got !== f && samples[got] && Math.hypot(...lab(samples[got][4]).map((v, k) => v - mine[k])) < 16) { // the same side twice: discard it
    document.querySelector(".toast")?.remove();
    const chipNote = make("div", "toast", T(`You already photographed the ${INK[got][0]} side, so this photo was removed. Now show the ${INK[f][0]} centre.`, `${INK[got][1]} পাশের ছবি আগেই তোলা হয়েছে, তাই এটি বাদ দেওয়া হলো। এবার ${INK[f][1]} center দেখান।`), document.body);
    return setTimeout(() => chipNote.remove(), 5000);
  }
  const why = poor(out, spread, f);
  if (!why) return accept(f, out);
  msg.innerHTML = `<span class="warn retake"><b>${T("Please take this photo again.", "এই ছবিটি আবার তুলুন।")}</b> ${why}</span>`;
  const b = make("button", "mini", T("I checked it, use this photo", "মিলিয়ে দেখেছি, এই ছবিই নিন"), msg); b.type = "button"; b.onclick = () => accept(f, out);
  msg.scrollIntoView({ block:"nearest", behavior:"smooth" });
}
const INK = { F:["blue","নীল"], R:["red","লাল"], B:["green","সবুজ"], L:["orange","কমলা"], U:["yellow","হলুদ"], D:["white","সাদা"] };
const seen = ([, a, b]) => { if (Math.hypot(a, b) < 25) return "D"; const h = (Math.atan2(b, a) * 180 / Math.PI + 360) % 360; return h < 45 || h >= 330 ? "R" : h < 75 ? "L" : h < 115 ? "U" : h < 210 ? "B" : "F"; };
function poor(out, spread, f) { // why a photo cannot be trusted, or nothing
  const all = out.map(lab), mid = all.map(x => x[0]).sort((a, b) => a - b)[4], got = seen(all[4]);
  if (mid < 22) return T("It is too dark. Move to brighter light.", "খুব অন্ধকার। বেশি আলোতে যান।");
  if (spread.filter(v => v > 48).length > 2) return T("The squares are not on the stickers, or light is reflecting. Line up the cube and hold it still.", "Square-গুলো sticker-এর উপর ঠিকমতো নেই, বা আলো প্রতিফলিত হচ্ছে। Cube মিলিয়ে স্থির রাখুন।");
  if (got !== f) return T(`The middle sticker looks ${INK[got][0]}, but this photo needs the ${INK[f][0]} centre. Compare with the guide picture and avoid coloured lamps.`, `মাঝের sticker ${INK[got][1]} দেখাচ্ছে, কিন্তু এই ছবিতে ${INK[f][1]} center দরকার। নমুনা ছবির সঙ্গে মিলিয়ে দেখুন, রঙিন আলো এড়ান।`);
}
function accept(f, out) {
  msg.textContent = ""; samples[f] = out;
  const k = ORDER.findIndex(x => !samples[x]); cur = k < 0 ? 6 : k; if (k < 0) stop();
  steps(); drawStrip(); if (k < 0) classify();
}
function drawStrip() {
  strip.innerHTML = ORDER.map(f => `<div class="camface"><small>${T(...NAME[f])}</small><div class="cf3">${(samples[f] || Array(9).fill(null)).map(v => `<i style="background:${v ? `rgb(${v.map(Math.round)})` : "transparent"}"></i>`).join("")}</div>${samples[f] ? `<button type="button" class="mini" data-f="${f}">${T("Retake", "আবার তুলুন")}</button>` : ""}</div>`).join("");
  strip.querySelectorAll("[data-f]").forEach(b => b.onclick = async () => { cur = ORDER.indexOf(b.dataset.f); net = null; netBox.innerHTML = result.innerHTML = ""; delete samples[b.dataset.f]; steps(); drawStrip(); if (!stream) await start(true); cur = ORDER.indexOf(b.dataset.f); steps(); });
}
// colours are matched to the six centre stickers, so any colour scheme works
const lab = ([r, g, b]) => { const f = v => { v /= 255; return v > .04045 ? ((v + .055) / 1.055) ** 2.4 : v / 12.92; }, [R, G, B] = [f(r), f(g), f(b)],
  X = (R*.4124 + G*.3576 + B*.1805) / .95047, Y = R*.2126 + G*.7152 + B*.0722, Z = (R*.0193 + G*.1192 + B*.9505) / 1.08883, h = t => t > .008856 ? Math.cbrt(t) : 7.787*t + 16/116;
  return [116*h(Y) - 16, 500*(h(X) - h(Y)), 200*(h(Y) - h(Z))]; };
function classify(rgb = samples) { // every colour appears exactly 9 times, which separates red, orange and yellow far better
  const ref = ORDER.map(f => lab(rgb[f][4])), cells = [], left = ORDER.map(() => 8);
  ORDER.forEach(f => rgb[f].forEach((v, i) => { if (i === 4) return; const l = lab(v); cells.push({ f, i, cost:ref.map(r => Math.hypot((r[0] - l[0]) * .5, r[1] - l[1], r[2] - l[2])) }); }));
  cells.flatMap(c => c.cost.map((d, k) => [d, c, k])).sort((a, b) => a[0] - b[0]).forEach(([, c, k]) => { if (c.k === undefined && left[k]) { c.k = k; left[k]--; } });
  for (let n = 0, again = true; again && n < 20; n++) { again = false; cells.forEach(a => cells.forEach(b => { if (a.cost[b.k] + b.cost[a.k] < a.cost[a.k] + b.cost[b.k] - .01) { [a.k, b.k] = [b.k, a.k]; again = true; } })); }
  net = Object.fromEntries(ORDER.map(f => [f, Array(9).fill(f)])); cells.forEach(c => net[c.f][c.i] = ORDER[c.k]);
  drawNet();
}
const keyOf = (f, i) => { const [p, n] = CELL[f](i / 3 | 0, i % 3); return [p.join(","), n.join(",")]; };
const faceOfAxis = (p) => [p[0] ? (p[0] > 0 ? "R" : "L") : "", p[1] ? (p[1] > 0 ? "D" : "U") : "", p[2] ? (p[2] > 0 ? "F" : "B") : ""].join("");
function check() {
  solveBox.innerHTML = "";
  const counts = Object.fromEntries(LABELS.split("").map(l => [l, 0])), pieces = {}, problems = [];
  ORDER.forEach(f => net[f].forEach((l, i) => { if (l === "?") return; counts[l]++; const [p] = keyOf(f, i); (pieces[p] = pieces[p] || []).push([f, i, l]); }));
  if (ORDER.some(f => net[f].includes("?"))) problems.push(T("Some stickers have no colour yet. Tap them to choose.", "কিছু sticker-এ এখনো রং দেওয়া হয়নি। চাপ দিয়ে বেছে নিন।"));
  const wrong = LABELS.split("").filter(l => counts[l] !== 9);
  if (wrong.length && !ORDER.some(f => net[f].includes("?"))) problems.push(T("Each colour must appear exactly 9 times. Check: " + wrong.map(l => `${l} ${counts[l]}`).join(", ") + ".", "প্রতিটি রং ঠিক 9 বার থাকতে হবে। দেখুন: " + wrong.map(l => `${l} ${counts[l]}`).join(", ") + "।"));
  const solvedSets = new Set(Object.keys(pieces).map(p => faceOfAxis(p.split(",").map(Number)).split("").sort().join("")));
  const seen = new Set(), bad = new Set();
  Object.entries(pieces).forEach(([p, list]) => { const set = list.map(x => x[2]).sort().join(""); if (list.length > 1 && (!solvedSets.has(set) || seen.has(set))) list.forEach(x => bad.add(x[0] + x[1])); seen.add(set); });
  if (bad.size) problems.push(T("Some small pieces have colour combinations that cannot exist. The marked stickers are probably wrong.", "কিছু ছোট piece-এ এমন রঙের জোড়া আছে যা বাস্তবে হয় না। দাগ দেওয়া sticker-গুলো সম্ভবত ভুল।"));
  netBox.querySelectorAll("[data-c]").forEach(e => e.classList.toggle("bad", bad.has(e.dataset.c)));
  result.innerHTML = problems.length ? `<div class="warn">${problems.map(p => `<p>${p}</p>`).join("")}</div>` : `<div class="card"><strong>${T("Your cube looks valid.", "আপনার cube ঠিক আছে বলে মনে হচ্ছে।")}</strong><p>${T("Compare the 3D cube with the real one. If they match, you have read it correctly.", "3D cube-টি আসল cube-এর সঙ্গে মিলিয়ে দেখুন। মিললে বোঝা যাবে সঠিকভাবে পড়া হয়েছে।")}</p></div>`;
  if (!problems.length) { const b = make("button", "cta", T("Show my cube in 3D", "আমার cube 3D-তে দেখান"), result); b.type = "button"; b.onclick = show3D;
    const sb = make("button", "cta solvebtn", T("Show me how to solve it", "কীভাবে সমাধান করব দেখান"), result); sb.type = "button"; sb.onclick = solveIt; }
  return !problems.length;
}
function show3D() {
  const map = {}; ORDER.forEach(f => net[f].forEach((l, i) => { const [p, n] = keyOf(f, i); map[p + "|" + n] = SHOW[l]; }));
  showCube(map, ["Your cube, as you photographed it. Drag it to see every side.", "আপনার ছবি-তোলা cube। সব পাশ দেখতে টেনে ঘোরান।"]); stage.classList.add("open");
}
let brush = null;
function drawNet() {
  setTimeout(() => netBox.querySelectorAll("[data-p]").forEach(b => b.onclick = () => { brush = b.dataset.p; netBox.querySelectorAll("[data-p]").forEach(x => x.setAttribute("aria-pressed", x === b)); }));
  const pos = { U:[1, 4], L:[4, 1], F:[4, 4], R:[4, 7], B:[4, 10], D:[7, 4] };
  netBox.innerHTML = `<small>${Object.values(net).flat().includes("?") ? T("Pick a colour, then tap each square that has it.", "একটি রং বেছে নিন, তারপর যে ঘরগুলোতে সেই রং আছে সেগুলো চাপুন।") : T("Compare with your real cube. If every square is already right, change nothing. Only if a square is wrong, pick the right colour and tap that square.", "আপনার cube-এর সঙ্গে মিলিয়ে দেখুন। সব ঘর ঠিক উঠে থাকলে কিছুই বদলাতে হবে না। শুধু কোনো ঘর ভুল হলে সঠিক রং বেছে সেই ঘরটি চাপুন।")}</small><div class="palette">${[...LABELS].map(l => `<button type="button" data-p="${l}" aria-pressed="${l === brush}"><i style="background:${SHOW[l]}"></i>${T(...INK[l])}</button>`).join("")}</div><div class="net">${ORDER.map(f => `<div class="nf" data-n="${say(...NAME[f])}" style="grid-row:${pos[f][0]} / span 3;grid-column:${pos[f][1]} / span 3">${net[f].map((l, i) => `<button type="button" data-c="${f}${i}" style="background:${SHOW[l] || "#9aa0aa"}">${l === "?" ? "?" : ""}</button>`).join("")}</div>`).join("")}</div>`;
  netBox.querySelectorAll("[data-c]").forEach(b => b.onclick = () => { const f = b.dataset.c[0], i = +b.dataset.c.slice(1); if (i === 4) return; net[f][i] = brush || LABELS[(LABELS.indexOf(net[f][i]) + 1) % 6]; b.style.background = SHOW[net[f][i]]; b.textContent = ""; check(); });
  check();
}
const STAGE = [["Yellow cross","Yellow cross"], ["Turn all yellow up","সব yellow উপরে আনা"], ["Place the corners","Corner জায়গায় বসানো"], ["Place the edges","Edge জায়গায় বসানো"]];
const STEPS = [["White cross", "White Cross"], ["White corners", "White Corners"], ["Middle layer edges", "মাঝের Layer-এর Edge"], ["Yellow cross", "Yellow Cross"], ["Align yellow edges", "Yellow Edge মেলানো"], ["Position yellow corners", "Yellow Corner-গুলো নিজের সঠিক স্থানে বসানো"], ["Finish the last corners", "শেষ Corner-গুলো সঠিকভাবে বসানো"]];
const stateMap = arr => Object.fromEntries(CubeSolver.S.map(([p, n], i) => [CubeSolver.K(p, n), SHOW[arr[i]]]));
function solveIt() {
  const labels = Array(54); ORDER.forEach(f => net[f].forEach((l, i) => { const [p, n] = keyOf(f, i); labels[CubeSolver.IDX[p + "|" + n]] = l; }));
  let plan; try { plan = CubeSolver.solve(labels); } catch { solveBox.innerHTML = `<div class="warn">${T("Sorry, this cube could not be solved. Please check the colours again.", "দুঃখিত, এই cube সমাধান করা গেল না। রংগুলো আবার মিলিয়ে দেখুন।")}</div>`; solveBox.scrollIntoView({ behavior:"smooth" }); return; }
  const ok = plan.pop().solved, total = plan.reduce((n, c) => n + c.moves.length, 0);
  const basic = plan.slice();
  if (ok && !total) { solveBox.innerHTML = `<div class="card"><strong>${T("Your cube is already solved. 0 moves needed.", "আপনার cube আগে থেকেই সমাধান করা। কোনো চাল লাগবে না।")}</strong><p>${T("Mix it up well, then press Start again and take six new photos to practise.", "ভালোভাবে এলোমেলো করুন, তারপর “আবার শুরু করুন” চেপে ছয়টি নতুন ছবি তুলে অনুশীলন করুন।")}</p></div>`; solveBox.scrollIntoView({ behavior:"smooth" }); return; }
  const all = CubeSolver.tidy(basic.flatMap((c, k) => c.moves.map(m => [m, k])));
  let html = `<p class="tip">${T("Try each step on your own cube first. Use this only when you are stuck. Each step has a button that plays it from your own cube's position.", "আগে প্রতিটি ধাপ নিজের cube-এ চেষ্টা করুন। আটকে গেলেই শুধু এটি দেখুন। প্রতিটি ধাপে একটি button আছে, যা আপনার cube-এর অবস্থান থেকে ধাপটি চালিয়ে দেখায়।")}</p>`;
  STEPS.forEach(([en, bn], k) => {
    const list = plan.filter(c => c.step === k + 1); if (!list.length) return;
    html += `<h3>${T(`Step ${k + 1}: ${en}`, `ধাপ ${"১২৩৪৫৬৭"[k]}: ${bn}`)}</h3>` + list.map((c, j) => `<div class="solvechunk"><strong>${T(...c.title)}</strong><div class="seq">${c.moves.map(m => chip(m)).join("")}</div><button type="button" class="cta" data-s="${plan.indexOf(c)}">${T("Show on my cube", "আমার cube-এ দেখান")}</button></div>`).join("");
  });
  html += `<div class="card"><strong>${T(`Total: ${total} moves`, `মোট: ${total}টি চাল`)}</strong><p>${total <= 25
    ? T("Very few moves are needed: your cube was already close to solved.", "খুব অল্প চাল লাগবে: আপনার cube আগে থেকেই প্রায় সমাধান করা ছিল।")
    : T("This is a long way, because this guide teaches the clearest method, not the shortest. Faster methods need many more formulas. Experts using CFOP often finish in roughly 50 to 60 moves, and computer solvers need at most 20 moves for any cube. Learn this basic method first. Then advanced methods will work best for you.", "এটি অনেক বেশি মুভ-এর মাধ্যমে পাওয়া একটি সলভ; কারণ এই গাইড সবচেয়ে ছোট সলভ নয়, বরং সবচেয়ে নিশ্চিন্ত ও একটা নির্দিষ্ট নিয়মবদ্ধ method শেখায়। দ্রুততর method শিখতে আরও বেশি formula লাগে। CFOP ব্যবহার করে বিশেষজ্ঞরা সাধারণত মোটামুটি 50 থেকে 60 চালে শেষ করেন, আর computer solver যেকোনো cube সর্বোচ্চ 20 চালে সমাধান করে। আগে এখানকার মূল পদ্ধতি শিখুন। তারপর উন্নত method-গুলো আপনার জন্য সবচেয়ে ভালো কাজ করবে।")}</p></div>
    <button type="button" class="cta solvebtn" id="allb">${T(`Watch the whole solve, start to finish (${all.length} moves)`, `শুরু থেকে শেষ পর্যন্ত পুরো সমাধান দেখুন (${all.length}টি চাল)`)}</button>`;
  const base = plan.find(c => c.step > 3), fast = base && CubeSolver.advanced(base.from);
  if (fast) {
    const sum = list => list.reduce((n, c) => n + c.moves.length, 0), before = sum(plan.filter(c => c.step > 3)), after = sum(fast);
    html += `<h3>${T("Another way, with harder formulas", "আরেকটি পথ, কঠিন formula দিয়ে")}</h3><p class="tip">${T("Steps 1 to 3 stay the same. These formulas then finish the last layer.", "ধাপ ১ থেকে ৩ একই থাকবে। তারপর এই formula-গুলো শেষ layer শেষ করে।")} ${T(`Last layer: ${after} moves this way, ${before} moves the basic way.`, `শেষ layer: এই পথে ${after}টি চাল, মূল পথে ${before}টি।`)} ${T(`Whole cube in total: ${total - before + after} moves this way, ${total} moves the basic way.`, `পুরো cube মিলিয়ে মোট: এই পথে ${total - before + after}টি চাল, মূল পথে ${total}টি।`)}</p>`
      + fast.map(c => `<div class="solvechunk"><strong>${T(...STAGE[c.stage])}: ${c.name}</strong><div class="seq">${c.moves.map(m => chip(m)).join("")}</div><button type="button" class="cta" data-s="${plan.push(c) - 1}">${T("Show on my cube", "আমার cube-এ দেখান")}</button></div>`).join("")
      + `<p class="card">${T("Learn the basic method perfectly first and get a feel for how pieces move. Then advanced formulas will work best for you.", "আগে মূল পদ্ধতি পুরোপুরি শিখুন এবং piece কীভাবে সরে তা বুঝুন। তারপর উন্নত formula সবচেয়ে ভালো কাজ করবে।")}</p>`;
  }
  html += `<h3>${T("The computer's short answer", "Computer-এর ছোট সমাধান")}</h3><p class="tip">${T("Any cube can be solved in at most 20 moves: not always exactly 20, often fewer. This computer searches until it finds such a way. This is not a method to memorise. Try solving it yourself first.", "যেকোনো cube সর্বোচ্চ 20 চালে সমাধান করা যায়: সবসময় ঠিক 20টি নয়, প্রায়ই তার কম। এই computer সেই পথ না পাওয়া পর্যন্ত খোঁজে। এটি মুখস্থ করার method নয়। আগে নিজে সমাধানের চেষ্টা করুন।")}</p><button type="button" class="cta" id="shortb">${T("Work it out (a few seconds)", "হিসাব করুন (কয়েক সেকেন্ড)")}</button><div id="shortbox"></div>`;
  solveBox.innerHTML = ok ? html : `<div class="warn">${T("Something went wrong while solving. Please check the colours again.", "সমাধান করার সময় কিছু ভুল হয়েছে। রংগুলো আবার মিলিয়ে দেখুন।")}</div>`;
  solveBox.scrollIntoView({ behavior:"smooth" });
  const sb = solveBox.querySelector("#shortb"), out = solveBox.querySelector("#shortbox");
  if (sb) sb.onclick = () => { sb.disabled = true; sb.innerHTML = T("Calculating…", "হিসাব চলছে…"); setTimeout(() => {
    const m = CubeShort(labels); sb.hidden = true;
    out.innerHTML = `<div class="solvechunk"><strong>${T(`${m.length} moves`, `${m.length}টি চাল`)}</strong><div class="seq">${m.map(x => chip(x)).join("")}</div><button type="button" class="cta">${T("Show on my cube", "আমার cube-এ দেখান")}</button></div>`;
    out.querySelector("button").onclick = () => { customStart({ ops:[], map:stateMap(labels), level:0, quiet:true }); load(m.join(" ")); stage.classList.add("open"); };
  }, 60); };
  const begin = (from, moves, solve) => { customStart({ ops:[], map:stateMap(from), level:0, quiet:true, solve }); load(moves.join(" ")); stage.classList.add("open"); };
  const allb = solveBox.querySelector("#allb");
  if (allb) allb.onclick = () => begin(labels, all.map(x => x[0]), { phase:all.map(([, k]) => { const c = basic[k]; return say(`Step ${c.step}: ${c.title[0]}`, `ধাপ ${"১২৩৪৫৬৭"[c.step - 1]}: ${c.title[1]}`); }) });
  const btns = [...solveBox.querySelectorAll("[data-s]")];
  btns.forEach((b, n) => { const c = plan[+b.dataset.s], d = btns[n + 1] && plan[+btns[n + 1].dataset.s]; if (!d || !c.step !== !d.step) return;
    const a = c.moves.at(-1), z = d.moves[0]; if (a[0] !== z[0]) return; const one = CubeSolver.tidy([[a], [z]]).map(x => x[0]).join("");
    b.closest(".solvechunk").insertAdjacentHTML("afterend", `<p class="same">${T(`Joining tip: this part ends with ${a} and the next begins with ${z}. Together they are ${one || "nothing, so skip both"}.`, `জোড়া লাগানোর tip: এই অংশ ${a} দিয়ে শেষ আর পরেরটা ${z} দিয়ে শুরু। দুটো মিলে ${one || "কিছুই না, তাই দুটোই বাদ দিন"}।`)}</p>`); });
  btns.forEach((b, n) => b.onclick = () => { const c = plan[+b.dataset.s], d = btns[n + 1] && plan[+btns[n + 1].dataset.s];
    begin(c.from, c.moves, { next:d && !c.step === !d.step ? () => btns[n + 1].click() : null }); });
}
box.feed = rgb => { samples = rgb; classify(rgb); }; // used by the automatic tests
box.append(solveBox);
const again = make("button", "mini again", T("Start again (new photos)", "আবার শুরু করুন (নতুন ছবি)"), bar); again.type = "button";
again.onclick = () => { stop(); samples = {}; net = null; cur = 0; netBox.innerHTML = result.innerHTML = solveBox.innerHTML = msg.innerHTML = ""; steps(); drawStrip(); box.scrollIntoView({ behavior:"smooth" }); };
steps();
})();
