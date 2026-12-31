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
const clock = flip => svg([0,1,2,3,4,5,6,7,8].map(k => `<rect x="${26 + (k%3)*17}" y="${38 + (k/3|0)*17}" width="15" height="15" rx="3" fill="#8a909c"/>`).join("") +
  `<g ${flip ? 'transform="matrix(-1 0 0 1 100 0)"' : ""}><path d="M16 38A36 36 0 0 1 84 38M85.8 28.2L84 38L76.4 31.5"/></g>`);
const topView = on => svg([0,1,2,3,4,5,6,7,8].map(k => `<rect x="${23 + (k%3)*19}" y="${23 + (k/3|0)*19}" width="17" height="17" rx="3" fill="${k === 4 || on.includes(k) ? "#f7c81b" : "#666c78"}"/>`).join("") +
  `<text x="50" y="14">12 Back</text><text x="50" y="94">6 Front</text><text x="11" y="53">9 L</text><text x="90" y="53">3 R</text>`);
let row = make("div", "figs"); top("s2", row);
figure(row, clock(false), T("Normal letter: the top goes to your right", "সাধারণ অক্ষর: উপরের অংশ আপনার ডান দিকে"));
figure(row, clock(true), T("Prime ('): the top goes to your left", "Prime ('): উপরের অংশ আপনার বাম দিকে"));
const tip = make("p", "card", T("Look straight at the face you are turning. The arrow shows which way its top goes. U2, R2 and F2 are two turns: do them one after the other until they feel easy. Accuracy first, speed later.", "যে পাশ ঘোরাচ্ছেন সেদিকে সোজা তাকান। তীরচিহ্ন দেখায় তার উপরের অংশ কোন দিকে যাবে। আর, U2, R2, F2 এগুলোর মানে একসাথে দুইটি চাল: সহজ না হওয়া পর্যন্ত একটার পরে আরেকটা করুন। আগে accuracy, পরে speed।"), null);
row.after(tip);
row = make("div", "figs"); top("s7", row);
[[[], "Dot: two formulas", "Dot: দুইটি formula"], [[1,3], "L-shape at 9 and 12: one shortcut", "L-shape, ৯টা ও ১২টায়: একটি shortcut"], [[3,5], "Line from 9 to 3: one formula", "Line, ৯টা থেকে ৩টা: একটি formula"], [[1,3,5,7], "Cross: done", "Cross: হয়ে গেছে"]].forEach(([on, en, bn]) => figure(row, topView(on), T(en, bn)));
row = make("div", "figs"); top("s8", row);
figure(row, topView([1,5]), T("Matches next to each other: keep them at 12 and 3", "পাশাপাশি মিল: এগুলো ১২টা ও ৩টার জায়গায় রাখুন"));
figure(row, topView([1,7]), T("Matches opposite: 12 and 6", "বিপরীত মিল: ১২টা ও ৬টা"));

// How much work is left: best, more, most
const WORK = {
  s4: [["A white edge in the top layer with white facing up: one double turn puts it in place.", "উপরের layer-এ white edge, white উপরমুখী: একটি double turn-এই বসে যায়।"], ["A white edge in the middle layer: one careful quarter turn.", "মাঝের layer-এ white edge: সাবধানে একটি quarter turn।"], ["White facing sideways, or the edge flipped in place: 4 to 5 moves.", "White অন্য পাশমুখী বা edge জায়গায় থেকেই উল্টানো: ৪ (চার) থেকে ৫টি চাল।"]],
  s5: [["White faces Right or Front: 4 moves.", "White ডানে বা সামনে: ৪ (চার)টি চাল।"], ["White faces Top: 12 moves (three rounds).", "White উপরে: ১২টি চাল (তিন round)।"], ["Corner stuck in the bottom layer: lift it out first, then place it.", "Corner নিচের layer-এ আটকে: আগে তুলে আনুন, তারপর বসান।"]],
  s6: [["A top edge with no yellow: one formula puts it in.", "যে edge-এ yellow নেই: একটি formula-তেই বসে যায়।"], ["An edge stuck or flipped in the middle layer: take it out first, then insert it.", "মাঝের layer-এ আটকে বা উল্টে থাকা edge: আগে বের করুন, তারপর বসান।"], ["Two middle edges need to swap: three insertions in total.", "মাঝের দুটি edge জায়গা বদলাবে: মোট তিনবার বসাতে হবে।"]],
  s7: [["Cross already made: nothing to do.", "Cross আগেই হয়ে আছে: কিছু করতে হবে না।"], ["Line or L-shape: one formula (the shortcut handles the L-shape).", "Line বা L-shape: একটি formula (L-shape-এ shortcut কাজে লাগে)।"], ["Dot: two formulas.", "Dot: দুইটি formula।"]],
  s8: [["All 4 match: nothing to do.", "৪ (চার)টিই মিলেছে: কিছু করতে হবে না।"], ["2 edges next to each other: Sune once.", "পাশাপাশি ২টি edge মিলেছে: Sune একবার।"], ["2 edges opposite each other: Sune twice.", "বিপরীত ২টি edge মিলেছে: Sune দুইবার।"]],
  s9: [["All 4 corners home: nothing to do.", "৪ (চার)টি corner-ই ঘরে: কিছু করতে হবে না।"], ["1 corner home: Niklas once or twice.", "১টি corner ঘরে: Niklas একবার বা দুইবার।"], ["No corner home: Niklas two or three times.", "কোনো corner-ই ঘরে নেই: Niklas দুই বা তিনবার।"]],
  s10: [["2 corners to fix: 2 rounds of 8 moves.", "২টি corner ঠিক করতে হবে: ৮ চালের ২ round।"], ["3 corners to fix: 3 rounds of 8 moves.", "৩টি corner ঠিক করতে হবে: ৮ চালের ৩ round।"], ["4 corners to fix: 4 rounds of 8 moves.", "৪ (চার)টি corner ঠিক করতে হবে: ৮ চালের ৪ (চার) round।"]]
};
const LEVEL = [["Hardest", "সবচেয়ে কঠিন"], ["Easier", "তুলনামূলক সহজ"], ["Easiest", "সবচেয়ে সহজ"]];
const CASE = { s8: ["5A", "5B", "5C"], s9: ["6A", "6B", "6C"] };
Object.entries(WORK).forEach(([id, list]) => top(id, make("div", "luck work", `<strong>${T("Which situation is easiest or hardest to solve right now?", "আপাতত কোন্ অবস্থাটা কিউব মেলাতে সবচেয়ে সুবিধাজনক বা অসুবিধাজনক?")}</strong><p>${T("Compare your cube with the cases below. The hardest case comes first and the easiest last, so you can see how much work is ahead. You will do only the one case that matches your cube. After that, if it tells you to do another task here, do that. Otherwise, go on to the next step.", "নিচের অবস্থাগুলোর সঙ্গে আপনার cube মিলিয়ে দেখুন। সবচেয়ে কঠিনটি আগে আর সবচেয়ে সহজটি শেষে, যাতে বুঝতে পারেন সামনে কতটা কাজ। আপনার cube যেটার সঙ্গে মেলে, শুধু সেই একটি অবস্থার কাজই করবেন। এরপর সেটা যদি এখানের অন্য কোনো কাজ করতে বলে সেটা করবেন। নয়তো পরের ধাপে চলে যাবেন।")}</p>${["s4", "s5", "s6"].includes(id) ? `<p>${T("The hardest case comes first. If it uses a formula from an easier case, it says so.", "সবচেয়ে কঠিন কেস আগে আছে। সহজ কেসের formula লাগলে সেখানে বলা আছে।")}</p>` : ""}` + list.slice().reverse().map((t, k) => `<div><b>${T(...LEVEL[k])}</b>: ${CASE[id] ? T("Case " + CASE[id][k] + ": ", "Case " + CASE[id][k] + ": ") : ""}${T(...t)}</div>`).join(""))));

// Look-here cubes
function looks(id, list) {
  const box = make("div", "looks", "");
  list.forEach(([label, text, setup, show, white, twist, view, moved, extra]) => {
    const g = label[0] === "Show the goal", L3 = "F R U R' U' F' U R U R' U R U2 R' U2 U R U' L' U R' U' L", MID = "U R U' R' U' F' U F";
    const G = { s4:`${MID} ${L3} R U R' U' L' U' L U`, s5:`${MID} ${L3}`, s6:L3, s7:"R U R' U R U2 R' U", s8:"U R U' L' U R' U' L" }; // goals never show more solved than that step
    const st = g && G[id] || setup, tw = g && id === "s9" ? ["1,-1,1", "-1,-1,1", "-1,-1,-1", "1,-1,-1"].map((p, k) => [p, 1 + k % 2]) : twist;
    const b = button(box, "cta" + (g ? " goal" : ""), T(...label), () => look(st, show, text, +id.slice(1) - 3, white, tw, view, moved, extra));
    if (g) box.prepend(b, make("span", "br", "", box));
  });
  sec(id).querySelector(".luck").after(box);
}
const RIGHT = "U R U' R' U' F' U F", LEFT = "U' L' U L U F U' F'", low = s => s.p[1] >= 0 || size(s) === 2, frontRow = s => s.n[2] === 1 && s.p[2] === 1 && s.p[1] === 1;
const ALL = { force: true }, OK = { mark: "ok" }, NO = { mark: "no" };
const TP = { "0,-1,1|0,-1,0":"#cf2f38", "1,-1,0|0,-1,0":"#159a55", "0,-1,-1|0,-1,0":"#f07d16", "-1,-1,0|0,-1,0":"#1f5fd0", "1,0,1|0,0,1":"#f7c81b", "1,0,-1|1,0,0":"#f7c81b", "-1,0,-1|0,0,-1":"#f7c81b", "-1,0,1|-1,0,0":"#f7c81b" };
const SWAP = { "1,1,1|0,0,1":"#f07d16", "1,1,1|1,0,0":"#1f5fd0", "-1,1,1|0,0,1":"#cf2f38", "-1,1,1|-1,0,0":"#1f5fd0" };
const goal = (en, bn, text, show, view, white) => [[en, bn], text, "", show, white, null, view, false, ALL];
const BELOW = [34, -20];
looks("s4", [
  [["Find the 4 white edges", "৪টি white edge খুঁজুন"], ["On a mixed-up cube, the white edges can be anywhere. Drag the cube to see all of them.", "এলোমেলো cube-এ white edge যেকোনো জায়গায় থাকতে পারে। Cube টেনে সবগুলো দেখুন।"], "R U F D' L B2", s => size(s) === 2 && stickers.some(t => String(t.p) === String(s.p) && t.el.style.background.includes("244, 245, 242")), false, null, null, false, { force: true, after: true }],
  [["Wrong cross: sides do not match", "ভুল cross: পাশ মেলে না"], ["White is at the bottom, but the side colours do not match the centres. This cross is not finished.", "White নিচে আছে, কিন্তু পাশের রং center-এর সঙ্গে মেলে না। এই cross এখনো শেষ হয়নি।"], "D", s => s.p[1] === 1 && size(s) === 2 && (s.n[1] ? "ring" : "no"), false, null, BELOW, false, { force: true, mark: "no", after: true }],goal("Show the goal", "লক্ষ্য দেখুন", ["The goal: a white cross on the bottom, and each edge's side colour matches its centre.", "লক্ষ্য: নিচে white cross, আর প্রতিটি edge-এর পাশের রং তার center-এর সঙ্গে মেলে।"], s => s.p[1] === 1 && size(s) === 2, BELOW),
  [["Side colours must match", "পাশের রং মিলতে হবে"], ["Each white edge's side colour sits next to the centre of the same colour.", "প্রতিটি white edge-এর পাশের রং ঠিক একই রঙের center-এর পাশে বসে।"], "", s => (s.p[1] === 1 && size(s) === 2) || (size(s) === 1 && s.n[1] !== -1), false, null, BELOW, false, { force: true, mark: "ok" }]]);
looks("s5", [goal("Show the goal", "লক্ষ্য দেখুন", ["The goal: the whole white layer is finished: the cross and all 4 white corners, with white facing down.", "লক্ষ্য: পুরো white layer শেষ: cross আর ৪ (চার)টি white corner, সবগুলোতে white নিচমুখী।"], s => s.p[1] === 1 && size(s) >= 2, BELOW),
  [["Wrong: white down, sides do not match", "ভুল: white নিচে, কিন্তু পাশের রং মেলে না"], ["White faces down, but the other two colours do not match the two centres. These corners are in the wrong place.", "White নিচে আছে, কিন্তু বাকি দুই রং দুই center-এর সঙ্গে মেলে না। Corner দুটি ভুল জায়গায়।"], "", s => s.p[1] === 1 && s.p[2] === 1 && size(s) === 3 && (s.n[1] ? "ring" : "no"), false, null, [28, -35], false, { force: true, mark: "no", paint: SWAP }],
  [["Wrong: right place, but twisted", "ভুল: জায়গা ঠিক, কিন্তু ঘুরে আছে"], ["The three colours belong here, but white is not facing down.", "তিনটি রং এই জায়গারই, কিন্তু white নিচের দিকে নেই।"], "", s => String(s.p) === "1,1,1", false, ["1,1,1", 1], [-15, -35], false, { force: true, mark: "no" }],
  [["Correct corner", "সঠিক corner"], ["White faces down and both side colours match their centres.", "White নিচে, আর পাশের দুটি রং center-এর সঙ্গে মেলে।"], "", s => String(s.p) === "1,1,1", false, null, [-15, -35], false, { force: true, mark: "ok" }]]);
looks("s6", [goal("Show the goal", "লক্ষ্য দেখুন", ["The goal: the first two layers are complete: the white layer and all 4 middle edges.", "লক্ষ্য: প্রথম দুই layer সম্পূর্ণ: white layer আর মাঝের ৪ (চার)টি edge।"], s => s.p[1] >= 0 && size(s) >= 2),
  [["Which edge do I pick?", "কোন্ edge নেব?"], ["Pick this edge: neither of its stickers is yellow.", "এই edge-টি নিন: এর কোনো sticker-ই yellow নয়।"], RIGHT, s => at(s, "1,0,1"), false, null, null, false, OK],
  [["Which edges do I NOT pick?", "কোন্ edge নেব না?"], ["Do not pick these: every one of them has a yellow sticker.", "এগুলো নেবেন না: প্রতিটিতেই yellow sticker আছে।"], RIGHT, s => s.p[1] === -1 && size(s) === 2, false, null, null, false, NO],
  [["The upside-down T", "উল্টো T"], ["The upside-down T may form on any of the four sides, or may not form at all. Only the side of the edge you are placing matters here.", "উল্টো T চার পাশের যেকোনোটিতেই তৈরি হতে পারে, আবার তৈরি নাও হতে পারে। শুধু যে edge-টি বসাচ্ছেন তার পাশটিই দরকার; এই ধাপে বাকিগুলো নিয়ে আলাদা কিছু করতে হবে না।"], "", s => s.n[1] === 0 && (s.p[1] === 1 || (s.p[1] === 0 && size(s) === 1) || (s.p[1] === -1 && size(s) === 2)), false, null, null, false, { force: true, mark: "ok", paint: TP, orbit: true }],
  [["Matches the RIGHT centre", "ডান center-এর সঙ্গে মেলে"], ["The top sticker has the colour of the right centre: use 3A.", "উপরের sticker-টি ডান center-এর রঙের: 3A করুন।"], RIGHT, s => at(s, "1,0,1") || at(s, "0,0,1") || at(s, "1,0,0"), false, null, null, false, OK],
  [["Matches the LEFT centre", "বাম center-এর সঙ্গে মেলে"], ["The top sticker has the colour of the left centre: use 3B.", "উপরের sticker-টি বাম center-এর রঙের: 3B করুন।"], LEFT, s => at(s, "-1,0,1") || at(s, "0,0,1") || at(s, "-1,0,0"), false, null, [-28, 35], false, OK]]);
looks("s7", [goal("Show the goal", "লক্ষ্য দেখুন", ["The goal: the 4 yellow edges and the yellow centre make a cross on top.", "লক্ষ্য: উপরে yellow center আর ৪ (চার)টি yellow edge মিলে একটি cross।"], s => s.p[1] === -1 && s.n[1] === -1 && size(s) === 2)]);
looks("s8", [goal("Show the goal", "লক্ষ্য দেখুন", ["The goal: every yellow edge has its side colour matching the centre below it.", "লক্ষ্য: প্রতিটি yellow edge-এর পাশের রং তার নিচের center-এর সঙ্গে মেলে।"], s => (s.p[1] === -1 && size(s) === 2) || (size(s) === 1 && s.n[1] === 0)),
  [["Which edges match?", "কোন্ edge মিলেছে?"], ["The ✓ edges match their centres (shown at the front and right so you can see them); the ✕ edges do not. Before Sune, hold the matched pair at the back and right.", "✓ দেওয়া edge দুটি center-এর সঙ্গে মিলেছে (দেখার সুবিধায় সামনে ও ডানে দেখানো), ✕ দুটি মেলেনি। Sune করার আগে মিলে যাওয়া দুটি পেছনে ও ডানে রাখুন।"], "y' R U R' U R U2 R' U", s => s.p[1] === -1 && size(s) === 2 && (s.p[2] === 1 || s.p[0] === 1 ? "ok" : "no"), false, null, null, false, { force: true, after: true }],
  [["Which edges do NOT match?", "কোন্ edge মিলেনি?"], ["The front and left edges do not match the centres below them.", "সামনের আর বামের edge নিচের center-এর সঙ্গে মেলেনি।"], "R U R' U R U2 R' U", s => s.p[1] === -1 && size(s) === 2 && (s.p[2] === 1 || s.p[0] === -1), false, null, null, false, { force: true, mark: "no", after: true }]]);
looks("s9", [goal("Show the goal", "লক্ষ্য দেখুন", ["The goal: all 4 yellow corners sit in their own homes, even if a yellow sticker faces sideways.", "লক্ষ্য: ৪ (চার)টি yellow corner-ই নিজের ঘরে, yellow sticker অন্য পাশমুখী হলেও।"], s => s.p[1] === -1 && size(s) === 3),
  [["What does ‘home’ look like?", "‘নিজের ঘরে’ থাকা কেমন দেখায়?"], ["This corner is home. Its three colours belong to these three centres, even though yellow faces sideways.", "এই corner নিজের ঘরে আছে। এর তিনটি রং এই তিন center-এর, yellow অন্য পাশমুখী হলেও।"], "", s => at(s, "1,-1,1"), false, ["1,-1,1", 1]],
  [["The upside-down T", "উল্টো T"], ["The upside-down T will be there on all four sides.", "উল্টো T cube-এর চার পাশেই তৈরি হবে।"], "U R U' L' U R' U' L", s => s.n[1] === 0 && (s.p[1] === 1 || (s.p[1] === 0 && size(s) === 1) || (s.p[1] === -1 && size(s) === 2)), false, null, null, false, { force:true, mark:"ok", orbit:true }],
  [["What does NOT look ‘home’?", "কেমন দেখালে ‘নিজের ঘরে’ নেই?"], ["These three corners are not home. Each one sits between centres that are not its own colours.", "এই তিনটি corner নিজের ঘরে নেই। প্রতিটি এমন center-এর মাঝে বসে আছে যেগুলো তার নিজের রঙের নয়।"], "U R U' L' U R' U' L", s => true, false, null, null, true]]);
looks("s10", [goal("Show the goal", "লক্ষ্য দেখুন", ["The goal: every corner has its yellow sticker facing up. Then the whole cube is solved.", "লক্ষ্য: প্রতিটি corner-এর yellow sticker উপরমুখী। তখন পুরো cube সমাধান হয়ে যায়।"], s => s.p[1] === -1 && size(s) === 3 && s.n[1] === -1),
  ...[["Yellow faces Front", "Yellow সামনে", 2], ["Yellow faces Right", "Yellow ডানে", 1]].map(([en, bn, k]) => [[en, bn], ["Look only at the corner at the front-right-top.", "শুধু সামনে-ডান-উপরের corner-টি দেখুন।"], "", s => at(s, "1,-1,1"), false, ["1,-1,1", k]])]);

// Shortcut cards, written for complete beginners: check the picture, do the moves, check the result
const WORD = { U:["top layer to your left","উপরের layer বাম দিকে"], "U'":["top layer to your right","উপরের layer ডান দিকে"], R:["right side up","ডান পাশ উপরে"], "R'":["right side down","ডান পাশ নিচে"], D:["bottom layer to your right","নিচের layer ডান দিকে"], "D'":["bottom layer to your left","নিচের layer বাম দিকে"], F:["front face turns to your right","সামনের পাশ ডান দিকে"], "F'":["front face turns to your left","সামনের পাশ বাম দিকে"] };
const atFront = s => String(s.p) === "1,-1,1";
[["s5", 2, ["White faces the front","White সামনের দিকে"], "R U R' U' x5", "U R U' R'", "U R U' R'", atFront,
  ["The corner is at the front-right-top, right above its home, and its white sticker looks at you.","Corner-টি সামনে-ডান-উপরে, ঠিক তার ঘরের উপরে, আর white sticker আপনার দিকে।"],
  ["The corner is now at the bottom with white facing down. Go to your next white corner.","Corner এখন নিচে, white নিচমুখী। পরের white corner-এ যান।"]],
 ["s7", 4, ["L-shape at the left and back","L-shape বামে ও পেছনে"], "F R U R' U' F' x2", "F U R U' R' F'", "F U R U' R' F'", s => s.p[1] === -1 && size(s) === 2 && s.n[1] === -1 && s.el.style.background.includes("247, 200, 27"),
  ["On top, only two yellow edges show: one on the left and one at the back. Ignore the corners.","উপরে শুধু দুটি yellow edge: একটি বামে, একটি পেছনে। Corner দেখবেন না।"],
  ["You now see the full yellow cross. Go to Step 5.","এখন পুরো yellow cross দেখা যাবে। ধাপ ৫-এ যান।"]],
 ["s10", 7, ["Yellow faces the front","Yellow সামনের দিকে"], "R' D' R D x4", "D' R' D R x2", "D' R' D R D' R' D R", atFront,
  ["Look at the front-right-top corner. Its yellow sticker looks at you.","সামনে-ডান-উপরের corner দেখুন। তার yellow sticker আপনার দিকে।"],
  ["Yellow now faces up. The lower layers may look mixed up: that is normal. Turn only U to bring the next corner.","Yellow এখন উপরমুখী। নিচের layer এলোমেলো দেখাতে পারে: এটা স্বাভাবিক। পরের corner আনতে শুধু U ঘোরান।"]]
].forEach(([id, step, name, long, short, setup, show, see, done]) => {
  const [moves, times] = short.split(" x"), n = a => { const [m, t] = a.split(" x"); return m.split(" ").length * (+t || 1); };
  const card = make("div", "card", `<strong>${T("Shortcut: " + name[0], "Shortcut: " + name[1])}</strong><p>${T("A shortcut is a shorter set of moves that does the same job. It works only for the one picture below. If your cube looks different, do not use it.", "Shortcut হলো কম চালে একই কাজ। এটি শুধু নিচের এই একটি অবস্থায় কাজ করে। আপনার cube অন্য রকম দেখালে এটি করবেন না।")}</p><p><b>${T("1. Check the picture.", "১. ছবিটি মিলিয়ে নিন।")}</b> ${T(...see)}</p>`, sec(id));
  button(card, "cta", T("Show me the picture", "অবস্থাটি দেখান"), () => look(setup, show, see, step, false, null, null, false, { force: true, mark: "ok", after: true }));
  make("p", "", `<b>${T("2. Do these moves slowly, in this order.", "২. এই চালগুলো ধীরে, এই ক্রমে করুন।")}</b>`, card);
  make("ol", "", moves.split(" ").map(m => `<li>${chip(m)} ${T(...WORD[m])}</li>`).join(""), card);
  if (times) make("p", "", T(`Then do the whole list once more (${times} times in total).`, `তারপর পুরো তালিকাটি আরেকবার করুন (মোট ${times} বার)।`), card);
  button(card, "formula", seq(short) + `<span class="go">${T("Watch the shortcut", "Shortcut দেখুন")}</span>`, () => load(short));
  make("p", "", `<b>${T("3. Check the result.", "৩. ফল মিলিয়ে নিন।")}</b> ${T(...done)}`, card);
  make("p", "", `${T(`The long way it replaces is ${n(long)} moves. The shortcut is ${n(short)}.`, `লম্বা পথে ${n(long)}টি চাল, shortcut-এ ${n(short)}টি।`)}<br><s>${seq(long)}</s>`, card);
});
// The older general shortcut notes are replaced by these cards
const old = [...sec("s2").children], from = old.findIndex(e => e.tagName === "H3" && /Shortcut/.test(e.textContent));
if (from >= 0) old.slice(from).filter(e => !e.classList.contains("check")).forEach(e => e.hidden = true);
make("p", "card", T("Shortcuts are explained inside Step 2, Step 4 and Step 7, exactly where you use them.", "Shortcut-গুলো ধাপ ২, ৪ (চার) ও ৭-এ, যেখানে লাগে ঠিক সেখানেই বোঝানো আছে।"), sec("s2"));
sec("s2").append(sec("s2").querySelector(".check"));

const lower = (s, d) => d && s.p[1] >= 0;
const ONLY = { "R U R' U' R U": lower, "U' R U R' U' y L' U' L U": lower, "F R U R' U'": lower, "R' D' R D R' D' R U": lower,
  "F U R U' R' F'": (s, d) => d && s.p[1] === -1 && size(s) === 2 && s.n[1] === -1,
  "R U R' U y R U2 R'": (s, d) => d && low(s),
  "U R U' L' U R' U' L U": (s, d) => d && s.p[1] === -1 && size(s) === 2 && s.n[1] === 0,
  "R' D' R D R' D' R D y": s => String(s.p) === "0,0,1" };
// What not to do: plays the mistake, then shows a cross
[["s5", "R U R' U' R U", "R U R' U' x3", "Stopping in the middle of a round leaves the right side turned, so your white cross is broken. Always finish all four moves.", "Round-এর মাঝখানে থেমে গেলে ডান পাশ ঘুরেই থাকে, তাই white cross ভেঙে যায়। সবসময় ৪টি চালই শেষ করুন।"],
 ["s6", "U' R U R' U' y L' U' L U", "U R U R' U' y L' U' L U", "Moving the edge towards its slot, instead of away, sends it to the wrong place.", "Edge-টিকে ঘরের দিকে সরালে সেটি ভুল জায়গায় যায়। আগে দূরে সরাতে হবে।"],
 ["s7", "F R U R' U'", "F R U R' U' F'", "Forgetting F' leaves the front face turned and breaks the white layer.", "F' ভুলে গেলে front face ঘোরানো থেকে যায় আর white layer ভেঙে যায়।"],
 ["s7", "F U R U' R' F'", "U2 F U R U' R' F'", "Wrong L-shape angle: turn U2 first, so the L-shape sits at the back-left.", "L-shape-এর কোণ ভুল: আগে U2 করে L-shape পেছনে-বামে আনুন।"],
 ["s8", "R U R' U y R U2 R'", "R U R' U R U2 R'", "Turning the whole cube in the middle of a formula ruins it.", "Formula-র মাঝখানে পুরো cube ঘোরালে সব নষ্ট হয়।"],
 ["s9", "U R U' L' U R' U' L U", "U R U' L' U R' U' L", "Leaving U turned breaks the edges you already aligned.", "U ঘোরানো অবস্থায় রেখে দিলে আগে মেলানো edge নষ্ট হয়ে যায়।"],
].forEach(([id, wrong, right, en, bn, white]) => button(sec(id), "formula bad", `<strong>❌ ${T("What not to do", "যা করবেন না")}</strong>${seqMark(wrong, right)}<span>${T(en, bn)}</span>`, () => load(wrong, right, white, [en, bn, ONLY[wrong]])));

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
sec("s1").querySelectorAll(".li").forEach(e => { if (/six core|two shortcuts/.test(e.textContent)) e.classList.add("newblock"); });
let adv = false;
[...sec("s2").children].forEach(e => { if (e.tagName === "H3") adv = /Advanced/.test(e.textContent); else if (adv && e.classList.contains("li")) e.classList.add("advx"); });
// Demos that start from an exact real position, worked backwards from the solution
const COL = { U:"#f7c81b", D:"#f4f5f2", F:"#1f5fd0", B:"#159a55", R:"#cf2f38", L:"#f07d16" };
const LAST = "F R U R' U' F' U R U R' U R U2 R' U2 U R U' L' U R' U' L";
const demo = (alg, ring, done, level, pre = "", parts) => {
  const tagged = CubeSolver.tidy(parts ? parts.flatMap(([m, label]) => m.split(" ").map(x => [x, label])) : alg.split(" ").map(m => [m]));
  alg = tagged.map(x => x[0]).join(" ");
  const C = CubeSolver, undo = alg.split(" ").reverse().map(m => m.endsWith("2") ? m : m.endsWith("'") ? m.slice(0, -1) : m + "'").join(" ");
  const back = alg.split(" ").filter(m => m[0] === "y").join(" ") + " " + undo, arr = C.run(C.solvedLabels(), LAST + " " + pre + " " + back), map = {};
  C.S.forEach(([p, n], i) => map[C.K(p, n)] = COL[arr[i]]);
  if (ring === "cross") { const at = C.run(C.S.map((_, i) => i), back); ring = [[0,1,1], [1,1,0], [0,1,-1], [-1,1,0]].map(g => String(C.S[at.indexOf(C.IDX[C.K(g, [0,1,0])])][0])); }
  customStart({ ops: [], map, ring, done, level, solve: parts ? { phase: tagged.map(x => x[1][document.querySelector('[data-lang="bn"]') ? 1 : 0]), quiet:true } : null }); load(alg); stage.classList.add("open");
};
const h3 = (id, re) => [...sec(id).querySelectorAll("h3")].find(e => re.test(e.textContent));
const walk = make("div", "card", `<strong>${T("Watch a whole white cross, edge by edge", "পুরো white cross দেখুন, একটি একটি edge")}</strong><ol>${[
  ["Edge 1, on top with white up: F2", "Edge ১, উপরে white উপরমুখী: F2"], ["Edge 2, in the middle layer: R'", "Edge ২, মাঝের layer-এ: R'"],
  ["Edge 3, on top with white sideways: U' L' B L", "Edge ৩, উপরে white পাশে: U' L' B L"], ["Edge 4, in its place but flipped: L2 U' F' L F", "Edge ৪, জায়গায় কিন্তু উল্টো: L2 U' F' L F"]].map(t => `<li>${T(...t)}</li>`).join("")}</ol>`);
h3("s4", /^1A/).before(walk);
button(walk, "cta", T("Play all four edges", "চারটি edge চালিয়ে দেখুন"), () => demo("F2 R' U' L' B L L2 U' F' L F", "cross", ["All four white edges are in place.", "চারটি white edge-ই নিজের জায়গায়।"], 1));
const A = "U R U R' U' y L' U' L U", Bf = "U' L' U' L U y' R U R' U'";
[[/^Stuck 1/, `${A} U2 y' ${Bf} U2 y2 ${Bf}`, "Take one out, insert it, then insert the other.", "একটি বের করুন, বসান, তারপর অন্যটি বসান।"],
 [/^Stuck 2/, `${A} U2 y' ${Bf}`, "Take the wrong edge out, then insert it where it belongs.", "ভুল edge-টি বের করুন, তারপর তার ঠিক জায়গায় বসান।"],
 [/^Stuck 3/, `${A} U2 y' ${A}`, "Take the flipped edge out, then insert it the right way round.", "উল্টো edge-টি বের করুন, তারপর সোজা করে বসান।"]].forEach(([re, alg, en, bn]) => {
  let b = h3("s6", re).nextElementSibling; while (!b.classList.contains("formula")) b = b.nextElementSibling;
  b.querySelector(".go").innerHTML = T("Watch the whole fix", "পুরো সমাধান দেখুন");
  const P = { [A]:["Same as 3A", "এটা 3A formula-ই"], [Bf]:["Same as 3B", "এটা 3B formula-ই"] }, turn = ["Only turning to line up", "শুধু ঘুরিয়ে মেলানো"];
  const parts = alg.split(/(U2 y'|U2 y2)/).map(x => x.trim()).filter(Boolean).map(x => [x, P[x] || turn]);
  b.onclick = () => { if (!busy) demo(alg, "1,0,1", ["The middle layer is now correct.", "মাঝের layer এখন ঠিক হয়েছে।"], 3, "", parts); };
});
h3("s6", /^Stuck 1/).before(make("p", "same", T("The three “Stuck” situations below have quite long formulas, but they are not new ones. They are almost entirely the main 3A and 3B formulas, so there is nothing new to memorise.", "নিচের তিনটি “আটকে আছে” situation এ formula বেশ লম্বা দেখায়, তবে এগুলো কিন্তু নতুন কোনো formula না। প্রায়, মূল 3A আর 3B formula-ই। তাই নতুন কোনো formula মুখস্থ করতে হচ্ছে না।")));
[["R2 U F2", ["1,1,0", "-1,1,0", "0,1,-1"], "", ["The two finished edges stayed in their places.", "আগে বসানো edge দুটি নিজের জায়গাতেই আছে।"]],
 ["D'", "1,1,0", "L2 B2 R2", ["This was the only white edge at the bottom, so turning D was safe.", "নিচে শুধু এই একটি white edge ছিল, তাই D ঘোরানো নিরাপদ।"]]].forEach(([alg, ring, pre, done]) => {
  const b = [...sec("s4").querySelectorAll(".formula")].find(x => [...x.querySelectorAll(".m")].map(m => m.textContent).join(" ") === alg);
  if (b) b.onclick = () => { if (!busy) demo(alg, ring, done, 1, pre); };
});
})();
