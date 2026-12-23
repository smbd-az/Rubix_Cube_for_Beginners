// Extra teaching visuals: clocks, work-left guides, look-here cubes, shortcut cards, wrong moves, practice plan.
(() => {
const T = (en, bn) => `<span class="ui has-bn"><span class="en">${en}</span><span class="bn">${bn}</span></span>`;
const make = (tag, cls, html, parent) => { const el = document.createElement(tag); el.className = cls; el.innerHTML = html || ""; parent?.append(el); return el; };
const sec = id => document.getElementById(id);
const top = (id, el) => { const h = sec(id).querySelector("h2"); (h.nextElementSibling?.classList.contains("marks") ? h.nextElementSibling : h).after(el); };
const button = (parent, cls, html, run) => { const b = make("button", cls, html, parent); b.type = "button"; b.onclick = () => { if (busy) return; run(); stage.classList.add("open"); }; return b; };
const seq = alg => { const [s, n] = alg.split(" x"); return `<span class="seq">${s.split(" ").map(chip).join("")}${n ? ` × ${n}` : ""}</span>`; };
const seqMark = (wrong, right) => { const ex = expand(right); return `<span class="seq">${wrong.split(" ").map((m, c) => chip(m).replace("class=\"m\"", `class="m${ex[c] !== m ? " x" : ""}"`)).join("")}</span>`; };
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
const tip = make("p", "card", T("Imagine this clock fixed on the face you are turning, and look straight at that face. U2, R2 and F2 are two turns: do them one after the other until they feel easy. Accuracy first, speed later.", "ভাবুন এই ঘড়িটি আপনার ঘোরানো পাশে লাগানো, আর আপনি সেই পাশের দিকে সোজা তাকিয়ে আছেন। আর, U2, R2, F2 এগুলোর মানে একসাথে দুইটি চাল: সহজ না হওয়া পর্যন্ত একটার পরে আরেকটা করুন। আগে accuracy, পরে speed।"), null);
row.after(tip);
row = make("div", "figs"); top("s7", row);
[[[], "Dot: two formulas", "Dot: দুইটি formula"], [[1,3], "L-shape at 9 and 12: one shortcut", "L-shape, ৯টা ও ১২টায়: একটি shortcut"], [[3,5], "Line from 9 to 3: one formula", "Line, ৯টা থেকে ৩টা: একটি formula"], [[1,3,5,7], "Cross: done", "Cross: হয়ে গেছে"]].forEach(([on, en, bn]) => figure(row, topView(on), T(en, bn)));
row = make("div", "figs"); top("s8", row);
figure(row, topView([1,5]), T("Matches next to each other: keep them at 12 and 3", "পাশাপাশি মিল: এগুলো ১২টা ও ৩টার জায়গায় রাখুন"));
figure(row, topView([1,7]), T("Matches opposite: 12 and 6", "বিপরীত মিল: ১২টা ও ৬টা"));

// How much work is left: best, more, most
const WORK = {
  s4: [["A white edge in the top layer with white facing up: one double turn puts it in place.", "উপরের layer-এ white edge, white উপরমুখী: একটি double turn-এই বসে যায়।"], ["A white edge in the middle layer: one careful quarter turn.", "মাঝের layer-এ white edge: সাবধানে একটি quarter turn।"], ["White facing sideways, or the edge flipped in place: 4 to 5 moves.", "White পাশমুখী বা edge জায়গায় থেকেই উল্টানো: ৪ (চার) থেকে ৫টি চাল।"]],
  s5: [["White faces Right or Front: 4 moves.", "White ডানে বা সামনে: ৪ (চার)টি চাল।"], ["White faces Top: 12 moves (three rounds).", "White উপরে: ১২টি চাল (তিন round)।"], ["Corner stuck in the bottom layer: lift it out first, then place it.", "Corner নিচের layer-এ আটকে: আগে তুলে আনুন, তারপর বসান।"]],
  s6: [["A top edge with no yellow: one formula puts it in.", "যে edge-এ yellow নেই: একটি formula-তেই বসে যায়।"], ["An edge stuck or flipped in the middle layer: take it out first, then insert it.", "মাঝের layer-এ আটকে বা উল্টে থাকা edge: আগে বের করুন, তারপর বসান।"], ["Two middle edges need to swap: three insertions in total.", "মাঝের দুটি edge জায়গা বদলাবে: মোট তিনবার বসাতে হবে।"]],
  s7: [["Cross already made: nothing to do.", "Cross আগেই হয়ে আছে: কিছু করতে হবে না।"], ["Line or L-shape: one formula (the shortcut handles the L-shape).", "Line বা L-shape: একটি formula (L-shape-এ shortcut কাজে লাগে)।"], ["Dot: two formulas.", "Dot: দুইটি formula।"]],
  s8: [["All 4 match: nothing to do.", "৪ (চার)টিই মিলেছে: কিছু করতে হবে না।"], ["2 edges next to each other: Sune once.", "পাশাপাশি ২টি edge মিলেছে: Sune একবার।"], ["2 edges opposite each other: Sune twice.", "বিপরীত ২টি edge মিলেছে: Sune দুইবার।"]],
  s9: [["All 4 corners home: nothing to do.", "৪ (চার)টি corner-ই ঘরে: কিছু করতে হবে না।"], ["1 corner home: Niklas once or twice.", "১টি corner ঘরে: Niklas একবার বা দুইবার।"], ["No corner home: Niklas two or three times.", "কোনো corner-ই ঘরে নেই: Niklas দুই বা তিনবার।"]],
  s10: [["2 corners to fix: 2 rounds of 8 moves.", "২টি corner ঠিক করতে হবে: ৮ চালের ২ round।"], ["3 corners to fix: 3 rounds of 8 moves.", "৩টি corner ঠিক করতে হবে: ৮ চালের ৩ round।"], ["4 corners to fix: 4 rounds of 8 moves.", "৪ (চার)টি corner ঠিক করতে হবে: ৮ চালের ৪ (চার) round।"]]
};
const LEVEL = [["Hardest", "সবচেয়ে কঠিন"], ["Easier", "তুলনামূলক সহজ"], ["Easiest", "সবচেয়ে সহজ"]];
const CASE = { s8: ["5A", "5B", "5C"], s9: ["6A", "6B", "6C"] };
Object.entries(WORK).forEach(([id, list]) => top(id, make("div", "luck work", `<strong>${T("Which situation is easiest or hardest to solve right now?", "আপাতত কোন্ অবস্থাটা কিউব মেলাতে সবচেয়ে সুবিধাজনক বা অসুবিধাজনক?")}</strong><p>${T("Compare your cube with the cases below. The hardest case comes first and the easiest last, so you can see how much work is ahead. You will do only the one case that matches your cube. After that, if it tells you to do another task here, do that. Otherwise, go on to the next step.", "নিচের অবস্থাগুলোর সঙ্গে আপনার cube মিলিয়ে দেখুন। সবচেয়ে কঠিনটি আগে আর সবচেয়ে সহজটি শেষে, যাতে বুঝতে পারেন সামনে কতটা কাজ। আপনার cube যেটার সঙ্গে মেলে, শুধু সেই একটি অবস্থার কাজই করবেন। এরপর সেটা যদি এখানের অন্য কোনো কাজ করতে বলে সেটা করবেন। নয়তো পরের ধাপে চলে যাবেন।")}</p>${["s4", "s5", "s6"].includes(id) ? `<p>${T("Read the cases in order: the harder cases use formulas that are taught in the easier ones.", "কেসগুলো ক্রমানুসারে পড়ুন: কঠিন কেসগুলোতে সহজ কেসে শেখানো formula-ই ব্যবহার হয়।")}</p>` : ""}` + list.slice().reverse().map((t, k) => `<div><b>${T(...LEVEL[k])}</b>: ${CASE[id] ? T("Case " + CASE[id][k] + ": ", "Case " + CASE[id][k] + ": ") : ""}${T(...t)}</div>`).join(""))));

// Look-here cubes
function looks(id, list) {
  const box = make("div", "looks", "");
  list.forEach(([label, text, setup, show, white, twist, view, moved, extra]) => {
    const g = label[0] === "Show the goal", b = button(box, "cta" + (g ? " goal" : ""), T(...label), () => look(setup, show, text, +id.slice(1) - 3, white, twist, view, moved, extra));
    if (g) make("span", "br", "", box);
  });
  sec(id).querySelector(".luck").after(box);
}
const RIGHT = "U R U' R' U' F' U F", LEFT = "U' L' U L U F U' F'", low = s => s.p[1] >= 0 || size(s) === 2, frontRow = s => s.n[2] === 1 && s.p[2] === 1 && s.p[1] === 1;
const ALL = { force: true }, OK = { mark: "ok" }, NO = { mark: "no" };
const TP = { "0,-1,1|0,-1,0":"#cf2f38", "1,-1,0|0,-1,0":"#159a55", "0,-1,-1|0,-1,0":"#f07d16", "-1,-1,0|0,-1,0":"#1f5fd0", "1,0,1|0,0,1":"#f7c81b", "1,0,-1|1,0,0":"#f7c81b", "-1,0,-1|0,0,-1":"#f7c81b", "-1,0,1|-1,0,0":"#f7c81b" };
const SWAP = { "1,1,1|0,0,1":"#f07d16", "1,1,1|1,0,0":"#1f5fd0", "-1,1,1|0,0,1":"#cf2f38", "-1,1,1|-1,0,0":"#1f5fd0" };
const goal = (en, bn, text, show, view, white) => [[en, bn], text, "", show, white, null, view, false, ALL];
const BELOW = [34, -20];
looks("s4", [goal("Show the goal", "লক্ষ্য দেখুন", ["The goal: a white cross on the bottom, and each edge's side colour matches its centre.", "লক্ষ্য: নিচে white cross, আর প্রতিটি edge-এর পাশের রং তার center-এর সঙ্গে মেলে।"], s => s.p[1] === 1 && size(s) === 2, BELOW),
  [["Side colours must match", "পাশের রং মিলতে হবে"], ["Each white edge's side colour sits next to the centre of the same colour.", "প্রতিটি white edge-এর পাশের রং ঠিক একই রঙের center-এর পাশে বসে।"], "", s => (s.p[1] === 1 && size(s) === 2 && s.n[1] === 0) || (size(s) === 1 && s.n[1] === 0), false, null, BELOW, false, { force: true, mark: "ok" }]]);
looks("s5", [goal("Show the goal", "লক্ষ্য দেখুন", ["The goal: the whole white layer is finished: the cross and all 4 white corners, with white facing down.", "লক্ষ্য: পুরো white layer শেষ: cross আর ৪ (চার)টি white corner, সবগুলোতে white নিচমুখী।"], s => s.p[1] === 1 && size(s) >= 2, BELOW),
  [["Wrong: white down, sides do not match", "ভুল: white নিচে, কিন্তু পাশের রং মেলে না"], ["White faces down, but the other two colours do not match the two centres. These corners are in the wrong place.", "White নিচে আছে, কিন্তু বাকি দুই রং দুই center-এর সঙ্গে মেলে না। Corner দুটি ভুল জায়গায়।"], "", s => s.p[1] === 1 && s.p[2] === 1 && size(s) === 3 && s.n[1] === 0, false, null, [-15, -35], false, { force: true, mark: "no", paint: SWAP }],
  [["Wrong: right place, but twisted", "ভুল: জায়গা ঠিক, কিন্তু ঘুরে আছে"], ["The three colours belong here, but white is not facing down.", "তিনটি রং এই জায়গারই, কিন্তু white নিচের দিকে নেই।"], "", s => String(s.p) === "1,1,1", false, ["1,1,1", 1], [-15, -35], false, { force: true, mark: "no" }],
  [["Correct corner", "সঠিক corner"], ["White faces down and both side colours match their centres.", "White নিচে, আর পাশের দুটি রং center-এর সঙ্গে মেলে।"], "", s => String(s.p) === "1,1,1", false, null, [-15, -35], false, { force: true, mark: "ok" }]]);
looks("s6", [goal("Show the goal", "লক্ষ্য দেখুন", ["The goal: the first two layers are complete: the white layer and all 4 middle edges.", "লক্ষ্য: প্রথম দুই layer সম্পূর্ণ: white layer আর মাঝের ৪ (চার)টি edge।"], s => s.p[1] >= 0 && size(s) >= 2),
  [["Which edge do I pick?", "কোন্ edge নেব?"], ["Pick this edge: neither of its stickers is yellow.", "এই edge-টি নিন: এর কোনো sticker-ই yellow নয়।"], RIGHT, s => at(s, "1,0,1"), false, null, null, false, OK],
  [["Which edges do I NOT pick?", "কোন্ edge নেব না?"], ["Do not pick these: every one of them has a yellow sticker.", "এগুলো নেবেন না: প্রতিটিতেই yellow sticker আছে।"], RIGHT, s => s.p[1] === -1 && size(s) === 2, false, null, null, false, NO],
  [["The upside-down T", "উল্টো T"], ["The upside-down T can be on any of the four sides. Watch the cube turn and find it on each one, then hold that side in front.", "উল্টো T চার পাশের যেকোনোটিতে হতে পারে। Cube ঘুরে প্রতিটি পাশ দেখাবে; যে পাশে পাবেন সেটি সামনে ধরুন।"], "", s => s.n[1] === 0 && (s.p[1] === 1 || (s.p[1] === 0 && size(s) === 1) || (s.p[1] === -1 && size(s) === 2)), false, null, null, false, { force: true, mark: "ok", paint: TP, orbit: true }],
  [["Matches the RIGHT centre", "ডান center-এর সঙ্গে মেলে"], ["The top sticker has the colour of the right centre: use 3A.", "উপরের sticker-টি ডান center-এর রঙের: 3A করুন।"], RIGHT, s => at(s, "1,0,1") || at(s, "0,0,1") || at(s, "1,0,0"), false, null, null, false, OK],
  [["Matches the LEFT centre", "বাম center-এর সঙ্গে মেলে"], ["The top sticker has the colour of the left centre: use 3B.", "উপরের sticker-টি বাম center-এর রঙের: 3B করুন।"], LEFT, s => at(s, "-1,0,1") || at(s, "0,0,1") || at(s, "-1,0,0"), false, null, null, false, OK]]);
looks("s7", [goal("Show the goal", "লক্ষ্য দেখুন", ["The goal: the 4 yellow edges and the yellow centre make a cross on top.", "লক্ষ্য: উপরে yellow center আর ৪ (চার)টি yellow edge মিলে একটি cross।"], s => s.p[1] === -1 && s.n[1] === -1 && size(s) === 2)]);
looks("s8", [goal("Show the goal", "লক্ষ্য দেখুন", ["The goal: every yellow edge has its side colour matching the centre below it.", "লক্ষ্য: প্রতিটি yellow edge-এর পাশের রং তার নিচের center-এর সঙ্গে মেলে।"], s => s.p[1] === -1 && size(s) === 2),
  [["Which edges match?", "কোন edge মিলেছে?"], ["Here the back and right edges match their centres. Keep them in these places and do Sune.", "এখানে পেছনের আর ডানের edge নিজেদের center-এর সঙ্গে মিলেছে। এগুলো এই জায়গায় রেখে Sune করুন।"], "R U R' U R U2 R' U", low],
  [["Which edges do NOT match?", "কোন্ edge মিলেনি?"], ["The front and left edges do not match the centres below them.", "সামনের আর বামের edge নিচের center-এর সঙ্গে মেলেনি।"], "R U R' U R U2 R' U", s => s.p[1] === -1 && size(s) === 2 && (s.p[2] === 1 || s.p[0] === -1), false, null, null, false, { force: true, mark: "no", after: true }]]);
looks("s9", [goal("Show the goal", "লক্ষ্য দেখুন", ["The goal: all 4 yellow corners sit in their own homes, even if a yellow sticker faces sideways.", "লক্ষ্য: ৪ (চার)টি yellow corner-ই নিজের ঘরে, yellow sticker পাশমুখী হলেও।"], s => s.p[1] === -1 && size(s) === 3),
  [["What does ‘home’ look like?", "‘নিজের ঘরে’ থাকা কেমন দেখায়?"], ["This corner is home. Its three colours belong to these three centres, even though yellow faces sideways.", "এই corner নিজের ঘরে আছে। এর তিনটি রং এই তিন center-এর, yellow পাশমুখী হলেও।"], "", s => at(s, "1,-1,1"), false, ["1,-1,1", 1]],
  [["What does NOT look ‘home’? (1)", "কেমন দেখালে ‘নিজের ঘরে’ নেই? (১)"], ["These three corners are not home. Each one sits between centres that are not its own colours.", "এই তিনটি corner নিজের ঘরে নেই। প্রতিটি এমন center-এর মাঝে বসে আছে যেগুলো তার নিজের রঙের নয়।"], "U R U' L' U R' U' L", s => true, false, null, null, true],
  [["What does NOT look ‘home’? (2)", "কেমন দেখালে ‘নিজের ঘরে’ নেই? (২)"], ["Another example: a different set of three corners is out of place.", "আরেকটি উদাহরণ: অন্য তিনটি corner নিজের জায়গায় নেই।"], "U R U' L' U R' U' L U R U' L' U R' U' L", s => true, false, null, null, true]]);
looks("s10", [goal("Show the goal", "লক্ষ্য দেখুন", ["The goal: every corner has its yellow sticker facing up. Then the whole cube is solved.", "লক্ষ্য: প্রতিটি corner-এর yellow sticker উপরমুখী। তখন পুরো cube সমাধান হয়ে যায়।"], s => s.p[1] === -1 && size(s) === 3 && s.n[1] === -1),
  ...[["Yellow faces Front", "Yellow সামনে", 2], ["Yellow faces Right", "Yellow ডানে", 1]].map(([en, bn, k]) => [[en, bn], ["Look only at the corner at the front-right-top.", "শুধু সামনে-ডান-উপরের corner-টি দেখুন।"], "", s => at(s, "1,-1,1"), false, ["1,-1,1", k]])]);

// Step 3 stuck cases: the same 3A formula, started from the real situation
const F3A = "U R U R' U' y L' U' L U";
const stuck = (re, ops, ring, done) => {
  const h = [...sec("s6").querySelectorAll("h3")].find(e => re.test(e.textContent)); if (!h) return;
  let b = h.nextElementSibling;
  while (b && b.tagName !== "H3" && !(b.classList.contains("formula") && !b.classList.contains("bad"))) b = b.nextElementSibling;
  if (!b || b.tagName === "H3") { b = make("button", "formula", ""); b.type = "button"; h.nextElementSibling.after(b); }
  if (!h.parentNode.querySelector(`[data-same="${ring}${done[0]}"]`)) b.insertAdjacentElement("beforebegin", make("p", "same", T("Same formula as 3A. Nothing new to memorise.", "এটি 3A-এর সেই একই formula। নতুন কিছু মুখস্থ করতে হবে না।"))).dataset.same = ring + done[0];
  b.innerHTML = `<span class="seq">${F3A.split(" ").map(chip).join("")}</span><span class="go">${T("Show on cube", "Cube-এ দেখুন")}</span>`;
  b.onclick = () => { if (busy) return; document.querySelectorAll("#guide button.on").forEach(x => x.classList.remove("on")); b.classList.add("on"); customStart({ ops, ring, done, level: 3 }); load(F3A); stage.classList.add("open"); };
};
stuck(/^3C/, [{ flip: "1,0,1" }], "1,0,1", ["The flipped edge popped up into the top layer. Now insert it with 3A or 3B.", "উল্টে থাকা edge-টি উপরের layer-এ উঠে এসেছে। এখন 3A বা 3B দিয়ে বসান।"]);
stuck(/^3D/, [{ cycle: ["1,0,1", "-1,0,1", "-1,0,-1"] }], "1,0,1", ["The wrong edge popped out of its slot. Now insert it with 3A or 3B.", "ভুল জায়গার edge-টি বেরিয়ে এসেছে। এখন 3A বা 3B দিয়ে বসান।"]);
stuck(/^3E/, [{ cycle: ["1,0,1", "-1,0,1"] }], "1,0,1", ["One of the two wrong edges is out. Insert it, then insert the second.", "ভুল জায়গার দুটি edge-এর একটি বেরিয়ে এসেছে। এটি বসান, তারপর দ্বিতীয়টি বসান।"]);

// Shortcut cards: replace the long way only in this one situation
const HOWTO = {
  s5: [["Turn U until the corner sits directly above its slot.", "U ঘুরিয়ে corner-টিকে তার slot-এর ঠিক উপরে আনুন।"], ["Look at the white sticker. It must face the front.", "White sticker দেখুন। সেটি সামনের দিকে মুখ করে থাকতে হবে।"], ["Do the shortcut below once. The corner drops in with white facing down. Then go to the next corner.", "নিচের shortcut একবার করুন। White নিচমুখী হয়ে corner বসে যাবে। তারপর পরের corner-এ যান।"]],
  s7: [["Turn U until the two yellow edges sit at 9 and 12 o'clock.", "U ঘুরিয়ে দুটি yellow edge-কে ৯টা ও ১২টার জায়গায় আনুন।"], ["Do the shortcut below once. You get the whole yellow cross.", "নিচের shortcut একবার করুন। পুরো yellow cross পেয়ে যাবেন।"], ["Do not do the cross sandwich twice. The shortcut replaces both rounds.", "Cross sandwich দুইবার করবেন না। Shortcut-টি দুই round-এর কাজই করে দেয়।"]],
  s10: [["Turn U until a corner that is not yet right sits at the front-right-top, with yellow facing the front.", "U ঘুরিয়ে এখনো ঠিক হয়নি এমন একটি corner সামনে-ডান-উপরে আনুন, যার yellow সামনের দিকে মুখ করে আছে।"], ["Do the shortcut below twice. Finish the last R of each round.", "নিচের shortcut দুইবার করুন। প্রতিটি round-এর শেষ R সম্পূর্ণ করুন।"], ["Yellow now faces up. Turn only U to bring the next corner.", "Yellow এখন উপরমুখী। পরের corner আনতে শুধু U ঘোরান।"]] };
const HOW = id => `<ol>${HOWTO[id].map(t => `<li>${T(...t)}</li>`).join("")}</ol>`;
const count = alg => { const [m, n] = alg.split(" x"); return m.split(" ").length * (+n || 1); };
[["s5", ["White faces Front", "White সামনের দিকে"], "R U R' U' x5", "U R U' R'"],
 ["s7", ["L-shape at the back-left", "L-shape পেছনে-বামে"], "F R U R' U' F' x2", "F U R U' R' F'"],
 ["s10", ["Yellow faces Front", "Yellow সামনের দিকে"], "R' D' R D x4", "D' R' D R x2"]].forEach(([id, when, long, short, white]) => {
  const card = make("div", "card", `<strong>${T("Shortcut. Use it only when:", "Shortcut - শুধু এই ক্ষেত্রে ব্যবহার করুন: যখন")} ${T(...when)}</strong>${HOW(id)}<p>${T("Do not take this long way", "এই লম্বা পথে যাবেন না")} (${count(long)} ${T("moves", "চাল")}):</p><s>${seq(long)}</s><p>${T("Do only this instead", "এর বদলে শুধু এটি করুন")} (${count(short)} ${T("moves", "চাল")}), ${T("then carry on as normal:", "তারপর আগের মতো এগিয়ে যান:")}</p>`, sec(id));
  button(card, "formula", seq(short), () => load(short, undefined, white));
});
// The older general shortcut notes are replaced by these cards
const old = [...sec("s2").children], from = old.findIndex(e => e.tagName === "H3" && /Shortcut/.test(e.textContent));
if (from >= 0) old.slice(from).filter(e => !e.classList.contains("check")).forEach(e => e.hidden = true);
make("p", "card", T("Shortcuts are explained inside Step 2, Step 4 and Step 7, exactly where you use them.", "Shortcut-গুলো ধাপ ২, ৪ (চার) ও ৭-এ, যেখানে লাগে ঠিক সেখানেই বোঝানো আছে।"), sec("s2"));
sec("s2").append(sec("s2").querySelector(".check"));

// What not to do: plays the mistake, then shows a cross
[["s5", "R U R' U' R", "R U R' U' x3", "Stopping as soon as you see white leaves the job half done. Finish every cycle.", "White দেখেই থেমে গেলে কাজ অর্ধেক থেকে যায়। প্রতিটি cycle শেষ করুন।"],
 ["s6", "U' R U R' U' y L' U' L U", "U R U R' U' y L' U' L U", "Moving the edge towards its slot, instead of away, sends it to the wrong place.", "Edge-টিকে ঘরের দিকে সরালে সেটি ভুল জায়গায় যায়। আগে দূরে সরাতে হবে।"],
 ["s7", "F R U R' U'", "F R U R' U' F'", "Forgetting F' leaves the front face turned and breaks the white layer.", "F' ভুলে গেলে front face ঘোরানো থেকে যায় আর white layer ভেঙে যায়।"],
 ["s7", "F U R U' R' F'", "U2 F U R U' R' F'", "Wrong L-shape angle: turn U2 first, so the L-shape sits at the back-left.", "L-shape-এর কোণ ভুল: আগে U2 করে L-shape পেছনে-বামে আনুন।"],
 ["s8", "R U R' U y R U2 R'", "R U R' U R U2 R'", "Turning the whole cube in the middle of a formula ruins it.", "Formula-র মাঝখানে পুরো cube ঘোরালে সব নষ্ট হয়।"],
 ["s9", "U R U' L' U R' U' L U", "U R U' L' U R' U' L", "Leaving U turned breaks the edges you already aligned.", "U ঘোরানো অবস্থায় রেখে দিলে আগে মেলানো edge নষ্ট হয়ে যায়।"],
 ["s10", "R' D' R D R' D' R U", "R' D' R D R' D' R D U", "Stopping before the last D leaves the cube scrambled. Finish every cycle.", "শেষ D না করে থেমে গেলে cube এলোমেলো থেকে যায়। প্রতিটি cycle শেষ করুন।"],
 ["s10", "R' D' R D R' D' R D y", "R' D' R D R' D' R D U", "Do not turn the whole cube. Turn only U.", "পুরো cube ঘোরাবেন না। শুধু U ঘোরান।"]
].forEach(([id, wrong, right, en, bn, white]) => button(sec(id), "formula bad", `<strong>❌ ${T("What not to do", "যা করবেন না")}</strong>${seqMark(wrong, right)}<span>${T(en, bn)}</span>`, () => load(wrong, right, white, [en, bn])));

// Practice plan and possible last-layer journeys
const plan = make("div", "card", `<strong>${T("Practise one step at a time", "একবারে একটি ধাপ অনুশীলন করুন")}</strong><p>${T("Do not try to solve the whole cube on your first day. Repeat Step 1 until it feels easy, then add Step 2, then Step 3. Start the yellow steps only when the first two layers feel natural. Speed comes later.", "প্রথম দিনেই পুরো cube সমাধানের চেষ্টা করবেন না। ধাপ ১ সহজ না হওয়া পর্যন্ত বারবার করুন, তারপর ধাপ ২, তারপর ধাপ ৩ যোগ করুন। প্রথম দুই layer স্বাভাবিক লাগলে তবেই yellow ধাপগুলো শুরু করুন। গতি আসবে পরে।")}</p>`);
[["Lucky solve", "ভাগ্য ভালো হলে", "Line → all 4 edges match → all 4 corners home → 2 twisted corners", "Line → ৪ (চার)টি edge-ই মেলে → ৪ (চার)টি corner-ই ঘরে → ২টি corner ভুলভাবে বসা"],
 ["Usual solve", "সাধারণত", "L-shape → Sune once → 1 corner home → 3 twisted corners", "L-shape → Sune একবার → ১টি corner ঘরে → ৩টি corner ভুলভাবে বসা"],
 ["Hard solve", "কঠিন হলে", "Dot → Sune twice → no corner home → 4 twisted corners", "Dot → Sune দুইবার → কোনো corner ঘরে নেই → ৪ (চার)টি corner ভুলভাবে বসা"]].forEach(([en, bn, path, pathBn], k) => make("div", "luck", `<div class="l${k}"><b>${T(en, bn)}</b><br>${T(path, pathBn)}</div>`, plan));
top("s11", plan);
const yLine = [...sec("s2").querySelectorAll(".li")].find(e => /y':/.test(e.textContent));
const yRow = make("div", "grid", ""); yLine.after(yRow);
["y", "y'"].forEach(m => button(yRow, "", chip(m), () => load(m)));
const pieceRow = sec("s3").querySelector(".grid");
pieceRow.querySelectorAll("button").forEach(b => b.classList.add("cta"));
pieceRow.after(make("p", "tip", T("Tap a button, then drag the cube with your finger or mouse to see every side.", "একটি button চাপুন, তারপর আঙুল বা mouse দিয়ে cube টেনে সব পাশ দেখুন।")));
const after = (id, re, items) => {
  const h = [...sec(id).querySelectorAll("h3")].find(e => re.test(e.textContent)); if (!h) return;
  const row = make("div", "figs"); h.nextElementSibling.after(row);
  items.forEach(([on, en, bn]) => figure(row, topView(on), T(en, bn)));
};
after("s7", /^Shape 1/, [[[5,7], "After the sandwich: the L-shape sits at 3 and 6 o'clock", "Sandwich-এর পর: L-shape ৩টা ও ৬টায়"], [[1,3], "Turn U until it sits at 9 and 12 o'clock", "U ঘুরিয়ে ৯টা ও ১২টায় আনুন"]]);
after("s7", /^Shape 2/, [[[1,3], "L-shape at 9 and 12 o'clock", "L-shape ৯টা ও ১২টায়"], [[3,5], "After one sandwich: a line from 9 to 3 o'clock", "একবার sandwich-এর পর: ৯টা থেকে ৩টা বরাবর line"]]);
after("s7", /^Shape 3/, [[[3,5], "Line from 9 to 3 o'clock", "৯টা থেকে ৩টা বরাবর line"]]);
after("s8", /^5A/, [[[1,7], "Opposite matches: 12 and 6 o'clock", "বিপরীত মিল: ১২টা ও ৬টা"]]);
after("s8", /^5B/, [[[1,5], "Adjacent matches: hold them at 12 and 3 o'clock", "পাশাপাশি মিল: ১২টা ও ৩টায় ধরুন"]]);
const ex1 = make("div", "card", `<strong>${T("Three quick examples", "তিনটি দ্রুত উদাহরণ")}</strong><p>${T("Tap each one and watch the glowing white edge travel to its place.", "প্রতিটি চাপুন আর দেখুন glow করা white edge-টি কীভাবে নিজের জায়গায় যায়।")}</p>`);
[["White sticker on top, directly above its place: turn the front face twice.", "White sticker উপরে, ঠিক নিজের জায়গার উপরে: সামনের পাশটি দুইবার ঘোরান।", "F2"],
 ["White edge in the middle layer, white facing right: turn the front face once.", "White edge মাঝের layer-এ, white ডান দিকে মুখ করে: সামনের পাশটি একবার ঘোরান।", "F"],
 ["White edge in the bottom layer but under the wrong centre: turn D until it sits under its own centre.", "White edge নিচের layer-এ, কিন্তু ভুল center-এর নিচে: D ঘোরান যতক্ষণ না সেটি নিজের center-এর নিচে আসে।", "D'"]].forEach(([en, bn, f]) => {
  make("p", "", T(en, bn), ex1); button(ex1, "formula", seq(f) + `<span class="go">${T("Show on cube", "Cube-এ দেখুন")}</span>`, () => load(f));
});
sec("s4").querySelector(":scope > p").after(ex1);
const miniRow = (li, list) => { const row = make("div", "defbtns", ""); li.after(row); list.forEach(m => button(row, "mini", chip(m), () => load(m))); };
sec("s2").querySelectorAll(".li").forEach(li => {
  const t = li.textContent, f = t.match(/^([RLUDFB]) \(/);
  if (f) miniRow(li, [f[1], f[1] + "'", f[1] + "2"]);
  else if (/^Prime/.test(t)) miniRow(li, ["R'", "U'", "F'"]);
  else if (/^Number 2/.test(t)) miniRow(li, ["R2", "U2", "F2"]);
  else if (/^x, y, z/.test(t)) miniRow(li, ["x", "y", "z", "x'", "y'", "z'"]);
  else if (/^M, E, S/.test(t)) miniRow(li, ["M", "E", "S", "M'", "E'", "S'"]);
  else if (/^u, d, l, r, f, b/.test(t)) miniRow(li, ["u", "d", "l", "r", "f", "b", "u'", "d'", "l'", "r'", "f'", "b'"]);
});
const h1a = [...sec("s4").querySelectorAll("h3")].find(e => /^1A/.test(e.textContent));
if (h1a) { const box = make("div", "card", ""); h1a.nextElementSibling.after(box);
  [["F2", "From the top layer: two turns", "উপরের layer থেকে: দুইবার"], ["F", "From the middle layer: one turn", "মাঝের layer থেকে: একবার"]].forEach(([f, en, bn]) => button(box, "formula", seq(f) + `<span class="go">${T(en, bn)}</span>`, () => load(f))); }
sec("s1").querySelectorAll(".li").forEach(e => { if (/six core|two shortcuts/.test(e.textContent)) e.classList.add("newblock"); });
let adv = false;
[...sec("s2").children].forEach(e => { if (e.tagName === "H3") adv = /Advanced/.test(e.textContent); else if (adv && e.classList.contains("li")) e.classList.add("advx"); });
})();
