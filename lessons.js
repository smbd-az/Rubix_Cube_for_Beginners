// Extra teaching visuals: clocks, work-left guides, look-here cubes, shortcut cards, wrong moves, practice plan.
(() => {
const T = (en, bn) => `<span class="ui has-bn"><span class="en">${en}</span><span class="bn">${bn}</span></span>`;
const make = (tag, cls, html, parent) => { const el = document.createElement(tag); el.className = cls; el.innerHTML = html || ""; parent?.append(el); return el; };
const sec = id => document.getElementById(id);
const top = (id, el) => { const h = sec(id).querySelector("h2"); (h.nextElementSibling?.classList.contains("marks") ? h.nextElementSibling : h).after(el); };
const button = (parent, cls, html, run) => { const b = make("button", cls, html, parent); b.type = "button"; b.onclick = () => { if (busy) return; run(); stage.classList.add("open"); }; return b; };
const seq = alg => { const [s, n] = alg.split(" x"); return `<span class="seq">${s.split(" ").map(chip).join("")}${n ? ` × ${n}` : ""}</span>`; };
const size = s => s.p.reduce((t, v) => t + Math.abs(v), 0), at = (s, p) => String(s.p) === p;

// Clock pictures
const svg = body => `<svg viewBox="0 0 100 100">${body}</svg>`;
const figure = (row, picture, label) => make("figure", "", picture + `<figcaption>${label}</figcaption>`, row);
const clock = flip => svg(`<circle cx="50" cy="50" r="45" fill="var(--card)" stroke="var(--ink)" stroke-width="2.5"/>` +
  Array.from({ length: 12 }, (_, k) => { const a = k * Math.PI / 6, r = k % 3 ? 38 : 34; return `<line x1="${50 + Math.sin(a)*r}" y1="${50 - Math.cos(a)*r}" x2="${50 + Math.sin(a)*42}" y2="${50 - Math.cos(a)*42}"/>`; }).join("") +
  `<text x="50" y="30">12</text><text x="72" y="54">3</text><text x="50" y="79">6</text><text x="28" y="54">9</text><path class="hands" d="M50 50V34M50 50L63 57"/><circle cx="50" cy="50" r="3" fill="var(--ink)"/>` +
  `<g ${flip ? 'transform="matrix(-1 0 0 1 100 0)"' : ""}><path d="M16 38A36 36 0 0 1 84 38M85.8 28.2L84 38L76.4 31.5"/></g>`);
const topView = on => svg([0,1,2,3,4,5,6,7,8].map(k => `<rect x="${23 + (k%3)*19}" y="${23 + (k/3|0)*19}" width="17" height="17" rx="3" fill="${k === 4 || on.includes(k) ? "#f7c81b" : "#666c78"}"/>`).join("") +
  `<text x="50" y="14">12 Back</text><text x="50" y="94">6 Front</text><text x="11" y="53">9 L</text><text x="90" y="53">3 R</text>`);
let row = make("div", "figs"); top("s2", row);
figure(row, clock(false), T("Clockwise: the way clock hands move", "Clockwise: ঘড়ির কাঁটা যেদিকে ঘোরে"));
figure(row, clock(true), T("Anti-clockwise: the prime (') move", "Anti-clockwise: প্রাইম (') চাল"));
const tip = make("p", "card", T("Imagine this clock fixed on the face you are turning, and look straight at that face. U2, R2 and F2 are two turns: do them one after the other until they feel easy. Accuracy first, speed later.", "ভাবুন এই ঘড়িটি আপনার ঘোরানো পাশে লাগানো, আর আপনি সেই পাশের দিকে সোজা তাকিয়ে আছেন। U2, R2, F2 মানে দুইটি চাল: সহজ না হওয়া পর্যন্ত একটার পর একটা করুন। আগে accuracy, পরে speed।"), null);
row.after(tip);
row = make("div", "figs"); top("s7", row);
[[[], "Dot: two formulas", "Dot: দুইটি formula"], [[1,3], "L-shape at 9 and 12: one shortcut", "L-shape, ৯টা ও ১২টায়: একটি shortcut"], [[3,5], "Line from 9 to 3: one formula", "Line, ৯টা থেকে ৩টা: একটি formula"], [[1,3,5,7], "Cross: done", "Cross: হয়ে গেছে"]].forEach(([on, en, bn]) => figure(row, topView(on), T(en, bn)));
row = make("div", "figs"); top("s8", row);
figure(row, topView([1,5]), T("Matches next to each other: keep them at 12 and 3", "পাশাপাশি মিল: এগুলো ১২টা ও ৩টার জায়গায় রাখুন"));
figure(row, topView([1,7]), T("Matches opposite: 12 and 6", "বিপরীত মিল: ১২টা ও ৬টা"));

// How much work is left: best, more, most
const WORK = {
  s4: [["A white edge in the top layer with white facing up: one double turn puts it in place.", "উপরের layer-এ white edge, white উপরমুখী: একটি double turn-এই বসে যায়।"], ["A white edge in the middle layer: one careful quarter turn.", "মাঝের layer-এ white edge: সাবধানে একটি quarter turn।"], ["White facing sideways, or the edge flipped in place: 4 to 5 moves.", "White পাশমুখী বা edge জায়গায় থেকেই উল্টানো: ৪ থেকে ৫টি চাল।"]],
  s5: [["White faces Right or Front: 4 moves.", "White ডানে বা সামনে: ৪টি চাল।"], ["White faces Top: 12 moves (three rounds).", "White উপরে: ১২টি চাল (তিন round)।"], ["Corner stuck in the bottom layer: lift it out first, then place it.", "Corner নিচের layer-এ আটকে: আগে তুলে আনুন, তারপর বসান।"]],
  s6: [["A top edge with no yellow: one formula puts it in.", "যে edge-এ yellow নেই: একটি formula-তেই বসে যায়।"], ["An edge stuck or flipped in the middle layer: take it out first, then insert it.", "মাঝের layer-এ আটকে বা উল্টে থাকা edge: আগে বের করুন, তারপর বসান।"], ["Two middle edges need to swap: three insertions in total.", "মাঝের দুটি edge জায়গা বদলাবে: মোট তিনবার বসাতে হবে।"]],
  s7: [["Cross already made: nothing to do.", "Cross আগেই হয়ে আছে: কিছু করতে হবে না।"], ["Line or L-shape: one formula (the shortcut handles the L-shape).", "Line বা L-shape: একটি formula (L-shape-এ shortcut কাজে লাগে)।"], ["Dot: two formulas.", "Dot: দুইটি formula।"]],
  s8: [["All 4 match: nothing to do.", "৪টিই মিলেছে: কিছু করতে হবে না।"], ["2 edges next to each other: Sune once.", "পাশাপাশি ২টি edge মিলেছে: Sune একবার।"], ["2 edges opposite each other: Sune twice.", "বিপরীত ২টি edge মিলেছে: Sune দুইবার।"]],
  s9: [["All 4 corners home: nothing to do.", "৪টি corner-ই ঘরে: কিছু করতে হবে না।"], ["1 corner home: Niklas once or twice.", "১টি corner ঘরে: Niklas একবার বা দুইবার।"], ["No corner home: Niklas two or three times.", "কোনো corner-ই ঘরে নেই: Niklas দুই বা তিনবার।"]],
  s10: [["2 twisted corners: 2 rounds of 8 moves.", "২টি corner মোচড়ানো: ৮ চালের ২ round।"], ["3 twisted corners: 3 rounds of 8 moves.", "৩টি corner মোচড়ানো: ৮ চালের ৩ round।"], ["4 twisted corners: 4 rounds of 8 moves.", "৪টি corner মোচড়ানো: ৮ চালের ৪ round।"]]
};
const LEVEL = [["Best", "সবচেয়ে ভালো"], ["More work", "একটু বেশি কাজ"], ["Most work", "সবচেয়ে বেশি কাজ"]];
Object.entries(WORK).forEach(([id, list]) => top(id, make("div", "luck", `<strong>${T("How much work is left?", "আর কতটা কাজ বাকি?")}</strong>` + list.map((t, k) => `<div><b>${T(...LEVEL[k])}</b>: ${T(...t)}</div>`).join(""))));

// Look-here cubes
function looks(id, list) {
  const box = make("div", "looks", "");
  list.forEach(([label, text, setup, show, white, twist, view]) => button(box, "cta", "👁 " + T(...label), () => look(setup, show, text, +id.slice(1) - 3, white, twist, view)));
  sec(id).querySelector(".luck").after(box);
}
const RIGHT = "U R U' R' U' F' U F", LEFT = "U' L' U L U F U' F'", low = s => s.p[1] >= 0 || size(s) === 2, frontRow = s => s.n[2] === 1 && s.p[2] === 1 && s.p[1] === 1;
looks("s4", [[["Show the white cross", "White cross দেখুন"], ["The goal: a white cross on the bottom, and each edge's side colour matches its centre.", "লক্ষ্য: নিচে white cross, আর প্রতিটি edge-এর পাশের রং তার center-এর সঙ্গে মেলে।"], "", s => s.p[1] === 1 && size(s) === 2, false, null, [34, -20]]]);
looks("s6", [
  [["Which edge do I pick?", "কোন edge নেব?"], ["Only the front top edge has no yellow. Pick this one. The other top edges all have yellow.", "শুধু সামনের উপরের edge-এ yellow নেই। এটিই নিন। অন্য উপরের edge-গুলোতে yellow আছে।"], RIGHT, low],
  [["The upside-down T", "উল্টো T"], ["The front stickers form an upside-down T.", "সামনের sticker-গুলো মিলে একটি উল্টো T বানিয়েছে।"], RIGHT, s => frontRow(s) || (at(s, "1,0,1") && s.n[2] === 1)],
  [["Matches the RIGHT centre", "ডান center-এর সঙ্গে মেলে"], ["The top sticker has the colour of the right centre: use 3A.", "উপরের sticker-টি ডান center-এর রঙের: 3A করুন।"], RIGHT, s => frontRow(s) || at(s, "1,0,1")],
  [["Matches the LEFT centre", "বাম center-এর সঙ্গে মেলে"], ["The top sticker has the colour of the left centre: use 3B.", "উপরের sticker-টি বাম center-এর রঙের: 3B করুন।"], LEFT, s => frontRow(s) || at(s, "-1,0,1")]]);
looks("s8", [[["Which edges match?", "কোন edge মিলেছে?"], ["Here the back and right edges match their centres. Keep them in these places and do Sune.", "এখানে পেছনের আর ডানের edge নিজেদের center-এর সঙ্গে মিলেছে। এগুলো এই জায়গায় রেখে Sune করুন।"], "R U R' U R U2 R' U", low]]);
looks("s9", [[["What does 'home' look like?", "‘নিজের ঘরে’ থাকা কেমন দেখায়?"], ["This corner is home. Its three colours belong to these three centres, even though yellow faces sideways.", "এই corner নিজের ঘরে আছে। এর তিনটি রং এই তিন center-এর, yellow পাশমুখী হলেও।"], "", s => at(s, "1,-1,1"), false, ["1,-1,1", 1]]]);
looks("s10", [["Yellow faces Front", "Yellow সামনে", 2], ["Yellow faces Right", "Yellow ডানে", 1]].map(([en, bn, k]) => [[en, bn], ["Look only at the corner at the bottom-front-right.", "শুধু নিচে-সামনে-ডানের corner-টি দেখুন।"], "", s => at(s, "1,1,1"), true, ["1,1,1", k]]));

// Shortcut cards: replace the long way only in this one situation
const count = alg => { const [m, n] = alg.split(" x"); return m.split(" ").length * (+n || 1); };
[["s5", ["White faces Front", "White সামনের দিকে"], "R U R' U' x5", "U R U' R'"],
 ["s7", ["L-shape at the back-left", "L-shape পেছনে-বামে"], "F R U R' U' F' x2", "F U R U' R' F'"],
 ["s10", ["Yellow faces Front", "Yellow সামনের দিকে"], "R U R' U' x4", "U R U' R' x2", true]].forEach(([id, when, long, short, white]) => {
  const card = make("div", "card", `<strong>${T("Shortcut. Use it only when:", "Shortcut। শুধু এই ক্ষেত্রে ব্যবহার করুন:")} ${T(...when)}</strong><p>${T("Do not take this long way", "এই লম্বা পথে যাবেন না")} (${count(long)} ${T("moves", "চাল")}):</p><s>${seq(long)}</s><p>${T("Do only this instead", "এর বদলে শুধু এটি করুন")} (${count(short)} ${T("moves", "চাল")}), ${T("then carry on as normal:", "তারপর আগের মতো এগিয়ে যান:")}</p>`, sec(id));
  button(card, "formula", seq(short), () => load(short, undefined, white));
});
// The older general shortcut notes are replaced by these cards
const old = [...sec("s2").children], from = old.findIndex(e => e.tagName === "H3" && /Shortcut/.test(e.textContent));
if (from >= 0) old.slice(from).filter(e => !e.classList.contains("check")).forEach(e => e.hidden = true);
make("p", "card", T("Shortcuts are explained inside Step 2, Step 4 and Step 7, exactly where you use them.", "Shortcut-গুলো ধাপ ২, ৪ ও ৭-এ, যেখানে লাগে ঠিক সেখানেই বোঝানো আছে।"), sec("s2"));
sec("s2").append(sec("s2").querySelector(".check"));

// What not to do: plays the mistake, then shows a cross
[["s5", "R U R' U' R", "R U R' U' x3", "Stopping as soon as you see white leaves the job half done. Finish every cycle.", "White দেখেই থেমে গেলে কাজ অর্ধেক থেকে যায়। প্রতিটি cycle শেষ করুন।"],
 ["s6", "U' R U R' U' y L' U' L U", "U R U R' U' y L' U' L U", "Moving the edge towards its slot, instead of away, sends it to the wrong place.", "Edge-টিকে ঘরের দিকে সরালে সেটি ভুল জায়গায় যায়। আগে দূরে সরাতে হবে।"],
 ["s7", "F R U R' U'", "F R U R' U' F'", "Forgetting F' leaves the front face turned and breaks the white layer.", "F' ভুলে গেলে front face ঘোরানো থেকে যায় আর white layer ভেঙে যায়।"],
 ["s7", "F U R U' R' F'", "U2 F U R U' R' F'", "Wrong L-shape angle: turn U2 first, so the L-shape sits at the back-left.", "L-shape-এর কোণ ভুল: আগে U2 করে L-shape পেছনে-বামে আনুন।"],
 ["s8", "R U R' U y R U2 R'", "R U R' U R U2 R'", "Turning the whole cube in the middle of a formula ruins it.", "Formula-র মাঝখানে পুরো cube ঘোরালে সব নষ্ট হয়।"],
 ["s9", "U R U' L' U R' U' L U", "U R U' L' U R' U' L", "Leaving U turned breaks the edges you already aligned.", "U ঘোরানো অবস্থায় রেখে দিলে আগে মেলানো edge নষ্ট হয়ে যায়।"],
 ["s10", "R U R' U' R U R' D", "R U R' U' R U R' U' D", "Skipping the last U' before turning D scrambles the cube.", "D ঘোরানোর আগে শেষ U' বাদ দিলে cube এলোমেলো হয়ে যায়।", true],
 ["s10", "R U R' U' R U R' U' y", "R U R' U' R U R' U' D", "Do not turn the whole cube. Turn only D.", "পুরো cube ঘোরাবেন না। শুধু D ঘোরান।", true]
].forEach(([id, wrong, right, en, bn, white]) => button(sec(id), "formula bad", `<strong>❌ ${T("What not to do", "যা করবেন না")}</strong>${seq(wrong)}<span>${T(en, bn)}</span>`, () => load(wrong, right, white, [en, bn])));

// Practice plan and possible last-layer journeys
const plan = make("div", "card", `<strong>${T("Practise one step at a time", "একবারে একটি ধাপ অনুশীলন করুন")}</strong><p>${T("Do not try to solve the whole cube on your first day. Repeat Step 1 until it feels easy, then add Step 2, then Step 3. Start the yellow steps only when the first two layers feel natural. Speed comes later.", "প্রথম দিনেই পুরো cube সমাধানের চেষ্টা করবেন না। ধাপ ১ সহজ না হওয়া পর্যন্ত বারবার করুন, তারপর ধাপ ২, তারপর ধাপ ৩ যোগ করুন। প্রথম দুই layer স্বাভাবিক লাগলে তবেই yellow ধাপগুলো শুরু করুন। গতি আসবে পরে।")}</p>`);
[["Lucky solve", "ভাগ্য ভালো হলে", "Line → all 4 edges match → all 4 corners home → 2 twisted corners", "Line → ৪টি edge-ই মেলে → ৪টি corner-ই ঘরে → ২টি corner মোচড়ানো"],
 ["Usual solve", "সাধারণত", "L-shape → Sune once → 1 corner home → 3 twisted corners", "L-shape → Sune একবার → ১টি corner ঘরে → ৩টি corner মোচড়ানো"],
 ["Hard solve", "কঠিন হলে", "Dot → Sune twice → no corner home → 4 twisted corners", "Dot → Sune দুইবার → কোনো corner ঘরে নেই → ৪টি corner মোচড়ানো"]].forEach(([en, bn, path, pathBn], k) => make("div", "luck", `<div class="l${k}"><b>${T(en, bn)}</b><br>${T(path, pathBn)}</div>`, plan));
top("s11", plan);
const yLine = [...sec("s2").querySelectorAll(".li")].find(e => /y':/.test(e.textContent));
const yRow = make("div", "grid", ""); yLine.after(yRow);
["y", "y'"].forEach(m => button(yRow, "", chip(m), () => load(m)));
const pieceRow = sec("s3").querySelector(".grid");
pieceRow.querySelectorAll("button").forEach(b => b.classList.add("cta"));
pieceRow.after(make("p", "tip", T("Tap a button, then drag the cube with your finger or mouse to see every side.", "একটি button চাপুন, তারপর আঙুল বা mouse দিয়ে cube টেনে সব পাশ দেখুন।")));
})();
