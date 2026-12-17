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
const clock = flip => svg(`<circle cx="50" cy="50" r="46"/><text x="50" y="15">12</text><text x="87" y="53">3</text><text x="50" y="92">6</text><text x="13" y="53">9</text><g ${flip ? 'transform="matrix(-1 0 0 1 100 0)"' : ""}><path d="M28 37A26 26 0 1 1 72 63M72 63V49M72 63L59 59"/></g>`);
const topView = on => svg([0,1,2,3,4,5,6,7,8].map(k => `<rect x="${23 + (k%3)*19}" y="${23 + (k/3|0)*19}" width="17" height="17" rx="3" fill="${k === 4 || on.includes(k) ? "#f7c81b" : "#666c78"}"/>`).join("") +
  `<text x="50" y="14">12 Back</text><text x="50" y="94">6 Front</text><text x="11" y="53">9 L</text><text x="90" y="53">3 R</text>`);
let row = make("div", "figs"); top("s2", row);
figure(row, clock(false), T("Clockwise: the way clock hands move", "Clockwise: ঘড়ির কাঁটা যেদিকে ঘোরে"));
figure(row, clock(true), T("Anti-clockwise: the prime (') move", "Anti-clockwise: প্রাইম (') চাল"));
const tip = make("p", "card", T("Imagine this clock stuck on the face you are turning, while you look straight at that face. U2, R2 and F2 are two turns: do them one after the other until they feel easy. Accuracy first, speed later.", "যে পাশ ঘোরাচ্ছেন, সেদিকে সোজা তাকিয়ে ভাবুন এই ঘড়িটা ওই পাশে লাগানো। U2, R2, F2 মানে দুইটি চাল: সহজ লাগা পর্যন্ত একটার পর একটা করুন। আগে নির্ভুলতা, পরে গতি।"), null);
row.after(tip);
row = make("div", "figs"); top("s7", row);
[[[], "Dot: most work", "Dot: সবচেয়ে বেশি কাজ"], [[1,3], "L at 9 and 12: one shortcut", "L, ৯টা ও ১২টায়: একটি shortcut"], [[3,5], "Line, 9 to 3: one formula", "Line, ৯টা থেকে ৩টা: একটি formula"], [[1,3,5,7], "Cross: done", "Cross: হয়ে গেছে"]].forEach(([on, en, bn]) => figure(row, topView(on), T(en, bn)));
row = make("div", "figs"); top("s8", row);
figure(row, topView([1,5]), T("Matches next to each other: keep them at 12 and 3", "পাশাপাশি মিল: ১২টা ও ৩টায় রাখুন"));
figure(row, topView([1,7]), T("Matches opposite: 12 and 6", "বিপরীত মিল: ১২টা ও ৬টা"));

// How much work is left: best, more, most
const WORK = {
  s4: [["White edge on top, white facing up: one double turn.", "উপরে edge, সাদা উপরমুখী: একটি double turn।"], ["Edge in the middle layer: turn it into place with care.", "মাঝের স্তরে edge: সাবধানে ঘুরিয়ে বসান।"], ["White faces sideways or the edge is flipped: 4 to 5 moves.", "সাদা পাশমুখী বা edge উল্টানো: ৪ থেকে ৫টি চাল।"]],
  s5: [["White faces Right or Front: 4 moves.", "সাদা ডানে বা সামনে: ৪টি চাল।"], ["White faces Top: 12 moves.", "সাদা উপরে: ১২টি চাল।"], ["Corner stuck at the bottom: lift it out first, then solve it.", "কর্নার নিচে আটকে: আগে তুলুন, তারপর বসান।"]],
  s6: [["A top edge without yellow: one formula.", "হলুদ ছাড়া উপরের edge আছে: একটি formula।"], ["Edge wrong or flipped in the middle: take it out, then insert.", "মাঝে ভুল বা উল্টা edge: বের করে আবার বসান।"], ["Two middle edges swapped: three insertions.", "মাঝের দুই edge অদলবদল: তিনবার বসাতে হবে।"]],
  s7: [["Line or L-shape: one formula (L uses the shortcut).", "Line বা L: একটি formula (L-এ shortcut)।"], ["L-shape without the shortcut: two formulas.", "Shortcut ছাড়া L: দুইটি formula।"], ["Dot: two formulas with the shortcut.", "Dot: shortcut সহ দুইটি formula।"]],
  s8: [["All 4 match: nothing to do.", "৪টিই মিলেছে: কিছু করতে হবে না।"], ["2 next to each other: Sune once.", "পাশাপাশি ২টি: Sune একবার।"], ["2 opposite: Sune twice.", "বিপরীত ২টি: Sune দুইবার।"]],
  s9: [["All 4 home: nothing to do.", "৪টিই ঘরে: কিছু করতে হবে না।"], ["1 home: Niklas once or twice.", "১টি ঘরে: Niklas একবার বা দুইবার।"], ["None home: Niklas two or three times.", "কোনোটিই ঘরে নেই: Niklas দুই বা তিনবার।"]],
  s10: [["2 twisted corners.", "২টি কর্নার ঘোরানো।"], ["3 twisted corners.", "৩টি কর্নার ঘোরানো।"], ["4 twisted corners.", "৪টি কর্নার ঘোরানো।"]]
};
const LEVEL = [["Best", "সবচেয়ে ভালো"], ["More work", "একটু বেশি কাজ"], ["Most work", "সবচেয়ে বেশি কাজ"]];
Object.entries(WORK).forEach(([id, list]) => top(id, make("div", "luck", `<strong>${T("How much work is left?", "আর কতটা কাজ বাকি?")}</strong>` + list.map((t, k) => `<div><b>${T(...LEVEL[k])}</b>: ${T(...t)}</div>`).join(""))));

// Look-here cubes
function looks(id, list) {
  const box = make("div", "looks", "");
  list.forEach(([label, text, setup, show, white, twist]) => button(box, "", "👁 " + T(...label), () => look(setup, show, text, +id.slice(1) - 3, white, twist)));
  sec(id).querySelector(".luck").after(box);
}
const RIGHT = "U R U' R' U' F' U F", LEFT = "U' L' U L U F U' F'", low = s => s.p[1] >= 0 || size(s) === 2, frontRow = s => s.n[2] === 1 && s.p[2] === 1 && s.p[1] === 1;
looks("s4", [[["Show the white cross goal", "সাদা cross দেখুন"], ["The goal: a white cross underneath, side colours matching the centres.", "লক্ষ্য: নিচে সাদা cross, পাশের রং center-এর সঙ্গে মিলবে।"], "", s => s.p[1] === 1 && size(s) === 2]]);
looks("s6", [
  [["Which edge do I pick?", "কোন edge নেব?"], ["The front top edge has no yellow. The other top edges do, so pick this one.", "সামনের উপরের edge-এ হলুদ নেই। অন্যগুলোতে আছে, তাই এটিই নিন।"], RIGHT, low],
  [["The upside-down T", "উল্টো T"], ["The front colours make an upside-down T.", "সামনের রংগুলো মিলে একটি উল্টো T হয়েছে।"], RIGHT, s => frontRow(s) || (at(s, "1,0,1") && s.n[2] === 1)],
  [["Matches the RIGHT centre", "ডান center-এর সঙ্গে মিল"], ["The top sticker is the right centre’s colour: use 3A.", "উপরের sticker ডান center-এর রঙের: 3A করুন।"], RIGHT, s => frontRow(s) || at(s, "1,0,1")],
  [["Matches the LEFT centre", "বাম center-এর সঙ্গে মিল"], ["The top sticker is the left centre’s colour: use 3B.", "উপরের sticker বাম center-এর রঙের: 3B করুন।"], LEFT, s => frontRow(s) || at(s, "-1,0,1")]]);
looks("s8", [[["Which edges match?", "কোন edge মিলেছে?"], ["Here the back and right edges match their centres. Keep them there and run Sune.", "এখানে পেছনের ও ডানের edge center-এর সঙ্গে মিলেছে। ওভাবে রেখেই Sune করুন।"], "R U R' U R U2 R' U", low]]);
looks("s9", [[["What does ‘home’ look like?", "‘নিজের ঘর’ দেখতে কেমন?"], ["This corner is home: its three colours belong to these three centres, even though yellow faces sideways.", "এই কর্নার নিজের ঘরে আছে: তিনটি রং এই তিন center-এর, হলুদ পাশমুখী হলেও।"], "", s => at(s, "1,-1,1"), false, ["1,-1,1", 1]]]);
looks("s10", [["Yellow faces Front", "হলুদ সামনে", 2], ["Yellow faces Right", "হলুদ ডানে", 1]].map(([en, bn, k]) => [[en, bn], ["Look only at the bottom-front-right corner.", "শুধু নিচের সামনের ডান কর্নারটি দেখুন।"], "", s => at(s, "1,1,1"), true, ["1,1,1", k]]));

// Shortcut cards: replace the long way only in this one situation
[["s5", ["White faces Front", "সাদা সামনের দিকে"], "R U R' U' x5", "U R U' R'"],
 ["s7", ["L-shape at the back-left", "L-shape পেছনে-বামে"], "F R U R' U' F' x2", "F U R U' R' F'"],
 ["s10", ["Yellow faces Front", "হলুদ সামনের দিকে"], "R U R' U' x4", "U R U' R' x2", true]].forEach(([id, when, long, short, white]) => {
  const card = make("div", "card", `<strong>${T("Shortcut. Use it only when:", "Shortcut. শুধু তখনই:")} ${T(...when)}</strong><p>${T("Do not do this long way:", "এই লম্বা পথটি করবেন না:")}</p><s>${seq(long)}</s><p>${T("Do only this instead, then carry on as normal:", "এর বদলে শুধু এটি করুন, তারপর আগের মতোই চলুন:")}</p>`, sec(id));
  button(card, "formula", seq(short), () => load(short, undefined, white));
});
// The older general shortcut notes are replaced by these cards
const old = [...sec("s2").children], from = old.findIndex(e => e.tagName === "H3" && /Shortcut/.test(e.textContent));
if (from >= 0) old.slice(from).forEach(e => e.hidden = true);
make("p", "card", T("Shortcuts are explained inside Step 2, Step 4 and Step 7, exactly where you use them.", "Shortcut-গুলো ধাপ ২, ৪ ও ৭-এ, যেখানে লাগে ঠিক সেখানেই বোঝানো আছে।"), sec("s2"));

// What not to do: plays the mistake, then shows a cross
[["s5", "R U R' U' R", "R U R' U' x3", "Stopping when you first see white leaves the job half done.", "সাদা দেখেই থামলে কাজ অর্ধেক থেকে যায়।"],
 ["s6", "U' R U R' U' y L' U' L U", "U R U R' U' y L' U' L U", "Pushing toward the slot, not away, sends the edge to the wrong place.", "ঘরের দিকে ঠেলে দিলে edge ভুল জায়গায় যায়। দূরে সরান।"],
 ["s7", "F R U R' U'", "F R U R' U' F'", "Forgetting F' breaks the white layer.", "F' ভুলে গেলে সাদা স্তর ভেঙে যায়।"],
 ["s7", "F U R U' R' F'", "U2 F U R U' R' F'", "Wrong L angle: turn U2 first so the L sits back-left.", "L-এর ভুল কোণ: আগে U2 করে L পেছনে-বামে আনুন।"],
 ["s8", "R U R' U y R U2 R'", "R U R' U R U2 R'", "Turning the whole cube mid-formula ruins it.", "Formula-র মাঝে পুরো cube ঘোরালে সব নষ্ট হয়।"],
 ["s9", "U R U' L' U R' U' L U", "U R U' L' U R' U' L", "Leaving U turned breaks your matched edges.", "U ঘোরানো রেখে দিলে মেলানো edge নষ্ট হয়।"],
 ["s10", "R U R' U' R U R' D", "R U R' U' R U R' U' D", "Skipping the last U' before D scrambles the cube.", "D-এর আগে শেষ U' বাদ দিলে cube এলোমেলো হয়।", true],
 ["s10", "R U R' U' R U R' U' y", "R U R' U' R U R' U' D", "Do not turn the whole cube. Turn only D.", "পুরো cube ঘোরাবেন না। শুধু D ঘোরান।", true]
].forEach(([id, wrong, right, en, bn, white]) => button(sec(id), "formula bad", `<strong>❌ ${T("What not to do", "যা করবেন না")}</strong>${seq(wrong)}<span>${T(en, bn)}</span>`, () => load(wrong, right, white, [en, bn])));

// Practice plan and possible last-layer journeys
const plan = make("div", "card", `<strong>${T("Practise one step at a time", "একবারে একটি ধাপ অনুশীলন করুন")}</strong><p>${T("Do not try the whole cube on day one. Repeat Step 1 until it is easy, then add Step 2, then Step 3. Start the yellow steps only when the first two layers feel natural.", "প্রথম দিনেই পুরো cube চেষ্টা করবেন না। ধাপ ১ সহজ হলে ধাপ ২, তারপর ধাপ ৩ যোগ করুন। প্রথম দুই স্তর স্বাভাবিক লাগলে তবেই হলুদ ধাপ শুরু করুন।")}</p>`);
[["Lucky solve", "ভাগ্য ভালো হলে", "Line → all edges match → all corners home → 2 twisted corners", "Line → সব edge মিলেছে → সব কর্নার ঘরে → ২টি কর্নার ঘোরানো"],
 ["Usual solve", "সাধারণত", "L-shape → Sune once → 1 corner home → 3 twisted corners", "L → Sune একবার → ১টি কর্নার ঘরে → ৩টি কর্নার ঘোরানো"],
 ["Hard solve", "কঠিন হলে", "Dot → Sune twice → no corner home → 4 twisted corners", "Dot → Sune দুইবার → কোনো কর্নার ঘরে নেই → ৪টি কর্নার ঘোরানো"]].forEach(([en, bn, path, pathBn], k) => make("div", "luck", `<div class="l${k}"><b>${T(en, bn)}</b><br>${T(path, pathBn)}</div>`, plan));
top("s11", plan);
})();
