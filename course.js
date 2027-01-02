// Course layout: units, mastery marks, lesson outline and "Up next", organised like an online course.
(() => {
const T = (en, bn) => `<span class="ui has-bn"><span class="en">${en}</span><span class="bn">${bn}</span></span>`;
const make = (tag, cls, html, parent) => { const el = document.createElement(tag); el.className = cls; el.innerHTML = html || ""; parent?.append(el); return el; };
const button = (parent, cls, html, run) => { const b = make("button", cls, html, parent); b.type = "button"; b.onclick = run; return b; };
const sections = [...guide.querySelectorAll(":scope > section")], links = [...toc.children];
const UNITS = [["Unit 1: Know your cube", "ইউনিট ১: Cube চিনুন", "#1f5fd0", 0, 3], ["Unit 2: First layer", "ইউনিট ২: প্রথম layer", "#5b6b86", 3, 5], ["Unit 3: Middle layer", "ইউনিট ৩: মাঝের layer", "#12805c", 5, 6],
  ["Unit 4: Last layer", "ইউনিট ৪: শেষ layer", "#a56a00", 6, 10], ["Extras", "বাড়তি", "#7040b8", 10, 14], ["Quiz practice", "কুইজ অনুশীলন", "#0f7a8a", 14, sections.length - 1], ["Keep going", "চালিয়ে যান", "#b0306a", sections.length - 1, sections.length]];
const num = n => n.toLocaleString("bn-BD");
const name = k => `<span class="has-bn">${sections[k].querySelector(":scope > h2").innerHTML}</span>`;
const go = k => { showTab(sections[k]); scrollTo(0, 0); };
const map = make("div", "coursemap");
UNITS.forEach(([en, bn, colour, a, z]) => {
  links[a].before(make("div", "unit", T(en, bn)));
  const box = make("div", "mapunit", `<strong>${T(en, bn)}</strong>`, map); box.style.setProperty("--u", colour);
  for (let k = a; k < z; k++) {
    links[k].style.setProperty("--u", colour); sections[k].style.setProperty("--u", colour);
    if (k) button(box, "", `<i data-k="${k}"></i>${name(k)}`, () => go(k));
  }
});
sections.forEach((s, k) => {
  const u = UNITS.find(x => k >= x[3] && k < x[4]), h2 = s.querySelector(":scope > h2"), heads = [...s.querySelectorAll(":scope > h3")];
  s.prepend(make("p", "crumb", T(`${u[0]}, lesson ${k + 1} of ${sections.length}`, `${u[1]}, পাঠ ${num(k + 1)}/${num(sections.length)}`)));
  if (heads.length > 2) {
    const box = make("nav", "outline", `<b>${T("In this lesson", "এই পাঠে যা আছে")}</b>`); h2.after(box);
    heads.forEach(h => button(box, "", `<span class="has-bn">${h.innerHTML}</span>`, () => setTimeout(() => { const d = h.closest("details"); if (d) d.open = true; h.scrollIntoView({ behavior:"smooth" }); })));
  }
  const check = s.querySelector(":scope > .check"); if (check) s.append(check); // learn, practise, then check
  if (k < sections.length - 1) button(s, "upnext", `<small>${T("Up next", "এরপর")}</small>${name(k + 1)}`, () => go(k + 1));
});
sections[0].querySelector(":scope > h2").after(map);
const total = make("div", "progress"); map.prepend(total);
const rated = sections.map((s, k) => s.querySelector(":scope > .check") ? k : -1).filter(k => k >= 0);
const paint = () => {
  const n = rated.filter(k => links[k].dataset.s === "learned").length;
  total.innerHTML = `<b>${T("Course progress", "কোর্সের অগ্রগতি")}</b><small>${T(`${n} of ${rated.length} lessons learned`, `${num(rated.length)}টির মধ্যে ${num(n)}টি পাঠ শেখা`)}</small><progress max="${rated.length}" value="${n}"></progress>`;
  map.querySelectorAll("[data-k]").forEach(i => i.dataset.s = links[+i.dataset.k].dataset.s || "");
};
const plain = k => !rated.includes(k); links.forEach((a, k) => a.classList.toggle("plain", plain(k))); map.querySelectorAll("[data-k]").forEach(i => i.classList.toggle("plain", plain(+i.dataset.k)));
new MutationObserver(paint).observe(toc, { attributes:true, subtree:true, attributeFilter:["data-s"] }); paint();
const ICON = ['<path d="M8 5l11 7-11 7z"/>', '<path d="M5 20V11M12 20V4M19 20v-6"/>', '<path d="M4 5h6a2 2 0 012 2v13a2 2 0 00-2-2H4zM20 5h-6a2 2 0 00-2 2v13a2 2 0 012-2h6z"/>',
  '<path d="M20 14A8 8 0 1110 4a7 7 0 0010 10z"/>', '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>'];
document.querySelectorAll(".dock i").forEach((el, k) => el.innerHTML = `<svg viewBox="0 0 24 24">${ICON[k]}</svg>`);
const wrap = make("div", "course"); toc.before(wrap); wrap.append(toc, document.querySelector("main"));

// Folding sections: tap to open, tap anywhere outside to close
const fold = (title, nodes, cls = "") => { const d = make("details", "fold " + cls, `<summary>${title}</summary>`); nodes[0].before(d); d.append(...nodes); return d; };
document.querySelectorAll(".outline").forEach(n => { const b = n.querySelector("b"); fold(b.innerHTML, [n]); b.remove(); });
map.querySelectorAll(".mapunit").forEach(m => { const t = m.querySelector("strong"), d = make("details", "fold mapunit", `<summary>${t.innerHTML}</summary>`); d.style.cssText = m.style.cssText; t.remove(); d.append(...m.childNodes); m.replaceWith(d); });
document.querySelectorAll(".luck.work").forEach(w => { const ps = [...w.querySelectorAll(":scope > p")]; if (ps.length) fold(T("How to use these cases", "কেসগুলো কীভাবে ব্যবহার করবেন"), ps); });
const adv = [...sections[1].querySelectorAll(":scope > h3")].find(h => /Advanced/.test(h.textContent));
if (adv) { const rest = []; for (let e = adv.nextElementSibling; e && e.tagName !== "H3" && !e.matches(".check,.upnext"); e = e.nextElementSibling) rest.push(e); const d = fold("", [adv]); d.firstChild.append(adv); d.append(...rest); }
document.addEventListener("click", e => { if (e.target.closest(".stage, .cheat, .toast")) return; document.querySelectorAll("details.fold[open]").forEach(d => { if (!d.contains(e.target)) d.open = false; }); });

// Clock pictures for clockwise and anti-clockwise
const dial = ccw => `<svg viewBox="0 0 120 112"><circle cx="60" cy="62" r="42" fill="#fff" stroke="#1d2433" stroke-width="4"/>${[...Array(12)].map((_, k) => { const a = (k + 1) * Math.PI / 6; return `<text x="${60 + 33 * Math.sin(a)}" y="${65 - 33 * Math.cos(a)}" font-size="9" font-weight="700" text-anchor="middle" fill="#1d2433">${k + 1}</text>`; }).join("")}<path d="M60 62L44 52M60 62L83 49" stroke="#1d2433" stroke-width="3.5" stroke-linecap="round"/><circle cx="60" cy="62" r="3.5" fill="#c4343b"/><g ${ccw ? 'transform="matrix(-1 0 0 1 120 0)"' : ""} fill="none" stroke="${ccw ? "#c4343b" : "#12805c"}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 32A48 48 0 0 1 98 32M99 20L98 32L86 28"/></g></svg>`;
const figs = sections[1].querySelector(".figs");
if (figs) figs.before(make("div", "dials", [[false, "Clockwise (like a clock): a plain letter such as R, U, F", "Clockwise (ঘড়ির দিকে): সাধারণ অক্ষর, যেমন R, U, F"], [true, "Anti-clockwise (against the clock): with a prime, such as R', U', F'", "Anti-clockwise (ঘড়ির উল্টো দিকে): prime সহ, যেমন R', U', F'"]].map(([c, en, bn]) => `<figure>${dial(c)}<figcaption>${T(en, bn)}</figcaption></figure>`).join("") + `<p>${T("Imagine this clock on the face you are turning, while you look straight at that face.", "যে পাশ ঘোরাচ্ছেন সেদিকে সোজা তাকিয়ে ভাবুন, এই ঘড়িটি সেই পাশে লাগানো।")}</p>`));

// Why it works
const why = (k, title, points, open, top) => {
  const s = sections[k], head = T(...title), list = `<ul>${points.map(p => `<li>${T(...p)}</li>`).join("")}</ul>`;
  const d = make(open ? "div" : "details", "why" + (open ? "" : " fold"), open ? `<strong>${head}</strong>${list}` : `<summary>${head}</summary>${list}`);
  const check = s.querySelector(":scope > .check");
  if (top) s.querySelector(":scope > h2").after(d); else if (check) check.before(d); else s.append(d);
};
why(2, ["Understand the cube: why formulas work", "Cube বুঝুন: formula কেন কাজ করে"], [
  ["Centres never move apart. They show where every piece belongs.", "Center-গুলো একে অপরের সাপেক্ষে সরে না। প্রতিটি piece-এর ঠিকানা এরাই দেখায়।"],
  ["You turn whole layers, never one sticker. An edge stays an edge, a corner stays a corner.", "আপনি পুরো layer ঘোরান, একটি sticker নয়। Edge সবসময় edge, corner সবসময় corner।"],
  ["Most formulas mean “open, place, close”: make room, bring the piece in, then turn those layers back so finished work returns.", "বেশিরভাগ formula মানে “খুলুন, বসান, বন্ধ করুন”: জায়গা করুন, piece আনুন, তারপর সেই layer ফিরিয়ে দিন, তাহলে আগের কাজ ফিরে আসে।"],
  ["Every move has an opposite: R' undoes R.", "প্রতিটি চালের উল্টো চাল আছে: R' দিলে R বাতিল হয়।"],
  ["Repeat one sequence enough times and the cube comes back. R U R' U' does so after 6 rounds.", "একই ক্রম বারবার করলে cube আগের অবস্থায় ফেরে। R U R' U' ৬ round-এ ফিরে আসে।"],
  ["The steps come in this order because each new one uses moves that give back what you already built.", "ধাপগুলো এই ক্রমে, কারণ প্রতিটি নতুন ধাপের চাল আগের গড়া অংশ ফিরিয়ে দেয়।"],
  ["To get faster: spot the pattern, recall its formula, then practise until your hands know it.", "দ্রুত হতে: pattern চিনুন, তার formula মনে করুন, তারপর অনুশীলন করুন যতক্ষণ হাত নিজে থেকে চলে।"]], true);
why(3, ["Think here, do not memorise", "এই ধাপে মুখস্থ নয়, বুঝে করুন"], [
  ["Learn no formula in this step. Every move list here is only an example of the thinking.", "এই ধাপে কোনো formula মুখস্থ করবেন না। এখানের প্রতিটি চালের তালিকা শুধু ভাবনার উদাহরণ।"],
  ["Ask: Where is my edge? Where is its home? Which turns take it there with white facing down?", "নিজেকে প্রশ্ন করুন: আমার edge কোথায়? তার ঘর কোথায়? কোন চালে white নিচমুখী হয়ে সেখানে যাবে?"],
  ["If a turn would move a finished edge away, move that edge aside first, make your turn, then bring it back.", "কোনো চালে বসানো edge নড়লে আগে সেটি সরিয়ে রাখুন, আপনার চাল দিন, তারপর ফিরিয়ে আনুন।"],
  ["If white faces sideways, a straight double turn keeps it sideways. Come in from the side instead.", "White পাশের দিকে থাকলে সোজা দুইবার ঘোরালেও পাশেই থাকে। তাই পাশ দিয়ে ঢোকাতে হয়।"]], true, true);
[[4, [["R lifts the slot, U brings a corner over it, R' puts the side back, U' restores the top. So only that corner work happens and the white cross returns.", "R ঘরটাকে উপরে তোলে, U corner বদলে দেয়, R' পাশটা নামিয়ে আনে, U' উপরের layer ফেরত দেয়। তাই White cross যেমন ছিল তেমনই থাকে।"], ["One round moves the corner into the slot. Two more rounds take it out and bring it back, twisted differently.", "এক round-এ corner ঘরে ঢোকে। আরও দুই round দিলে সেটা একবার বের হয়ে আবার ঢোকে, কিন্তু এবার রং অন্যদিকে ঘুরে।"], ["So you never need a new formula: repeat until white faces down (1, 3 or 5 rounds).", "তাই নতুন কোনো formula লাগে না। White নিচে না আসা পর্যন্ত একই জিনিস করুন (১, ৩ বা ৫ বার)।"]]],
 [5, [["A middle edge cannot drop in alone: the white corner under its place has to come out for a moment.", "মাঝের edge একা একা ঢুকতে পারে না। তার নিচের white corner-কে একটু সময়ের জন্য বের করতেই হয়।"], ["The first half lifts that corner and pairs it with the edge. After y, the second half puts both back together.", "প্রথম অংশে corner-টা উপরে উঠে edge-এর সাথে জোড়া বাঁধে। y-এর পরের অংশে দুটো একসাথে নিজের ঘরে নামে।"], ["3B is the mirror image of 3A, so understand one and you know both.", "3B আসলে 3A-এরই আয়নার মতো উল্টো রূপ। একটা বুঝলে দুটোই বোঝা হয়ে যায়।"]]],
 [6, [["F tips the front face so that new edge places come into play on top.", "F দিয়ে সামনের পাশটা কাত করি, যাতে অন্য edge-গুলোও কাজের জায়গায় আসে।"], ["R U R' U' flips edges there, and F' puts the front back, keeping the two solved layers safe.", "R U R' U' সেখানে edge উল্টে দেয়, আর F' সামনের পাশ আগের জায়গায় ফেরায়। নিচের দুই layer তাই ঠিক থাকে।"], ["Edges flip only in pairs, so you can only ever see 0, 2 or 4 yellow edges on top.", "Edge সবসময় জোড়ায় উল্টায়। তাই উপরে yellow edge দেখবেন ০, ২ বা ৪টা, কখনো ১টা বা ৩টা না।"]]],
 [7, [["This formula keeps both lower layers and the yellow cross.", "এই formula নিচের দুই layer আর yellow cross নষ্ট করে না।"], ["It mainly moves three top edges round in a circle while one stays, which fixes their side colours.", "উপরের তিনটা edge চক্রাকারে জায়গা বদলায়, একটা বসে থাকে। এভাবেই পাশের রং মেলে।"], ["Corners move too, but that is fine: they are solved in the next steps.", "Corner-গুলোও নড়ে, তবে চিন্তা নেই। ওগুলো পরের ধাপে মেলানো হবে।"]]],
 [8, [["Right and left turns take turns, and every turn is undone later.", "ডান আর বাম পাশ পালা করে ঘোরে, আর প্রতিটা চাল পরে আবার ফেরত আসে।"], ["What is left over: three top corners swap places in a circle while the edges return.", "শেষে ফল দাঁড়ায়: তিনটা উপরের corner নিজেদের মধ্যে জায়গা বদলায়, edge-গুলো আগের জায়গাতেই ফিরে আসে।"], ["The front-right-top corner stays, so hold your correct corner there. Colours may still be twisted; Step 7 fixes that.", "সামনে-ডান-উপরের corner নড়ে না, তাই ঠিক জায়গার corner-টা ওখানে রাখুন। রং ঘুরে থাকতে পারে, সেটা ধাপ ৭-এ ঠিক হবে।"]]],
 [9, [["Doing R' D' R D twice brings the corner back to its place, turned by one third.", "R' D' R D দুইবার দিলে corner নিজের জায়গাতেই ফেরে, শুধু এক ধাপ ঘুরে যায়।"], ["The lower layers look messed up meanwhile. Turning only U brings the next corner without disturbing that pattern.", "এর মাঝে নিচের অংশ এলোমেলো দেখায়। শুধু U ঘোরালে সেই হিসাব নষ্ট না করেই পরের corner চলে আসে।"], ["All the twists add up so that your total is a multiple of 6, and 6 rounds change nothing below. So everything returns.", "সব corner মিলিয়ে মোট বার সবসময় ৬-এর গুণিতক হয়, আর ৬ বার দিলে নিচে কিছুই বদলায় না। তাই শেষে সব আবার মিলে যায়।"]]]
].forEach(([k, points]) => why(k, ["Why does this formula work?", "এই formula কেন কাজ করে?"], points));

// Example animations are not formulas to learn
const walk = [...sections[3].querySelectorAll(":scope > .card")].find(c => c.querySelector("ol"));
walk?.querySelector("strong").after(make("p", "same", T("Example only, for one particular scramble. Do not memorise these moves: your cube will be different.", "এটি শুধু একটি নির্দিষ্ট এলোমেলো cube-এর উদাহরণ। এই চালগুলো মুখস্থ করবেন না: আপনার cube অন্য রকম হবে।")));

// Piece situations: its place and its direction are two separate questions
const SIT = [
  ["ok", ["Right place, right way", "ঠিক ঘরে, ঠিকভাবে"], ["The piece is at home and every colour matches. It is solved.", "Piece নিজের ঘরে আছে আর সব রং মেলে। এটি সমাধান হয়ে গেছে।"], [""], [""]],
  ["no", ["Right place, wrong way", "ঠিক ঘরে, কিন্তু ভুলভাবে"], ["It is at home but turned: a corner is twisted, an edge is flipped.", "নিজের ঘরে আছে কিন্তু ঘুরে আছে: corner twist হয়ে, edge উল্টে।"], ["", ["1,-1,1", 1]], ["", null, { "0,-1,1|0,-1,0":"#1f5fd0", "0,-1,1|0,0,1":"#f7c81b" }]],
  ["ring", ["Wrong place, facing the right way", "ভুল ঘরে, কিন্তু রং সঠিক দিকে"], ["Yellow faces up as it should, but this is not its home.", "Yellow ঠিকই উপরমুখী, কিন্তু এটি তার নিজের ঘর নয়।"], ["U"], ["U"]],
  ["no", ["Wrong place, wrong way", "ভুল ঘরে, ভুলভাবে"], ["It is away from home and turned as well.", "নিজের ঘরেও নেই, দিকও ঠিক নেই।"], ["R"], ["F'"]]];
const situ = make("div", "situ", `<strong>${T("Is it at home? Is it the right way round?", "নিজের ঘরে আছে কি? সঠিকভাবে বসেছে কি?")}</strong>`);
SIT.forEach(([mark, title, text, corner, edge]) => {
  const box = make("div", "sit sit-" + mark, `<b>${T(...title)}</b><p>${T(...text)}</p>`, situ);
  [["See a corner", "Corner দেখুন", corner, "1,-1,1"], ["See an edge", "Edge দেখুন", edge, "0,-1,1"]].forEach(([en, bn, [setup, twist, paint], at]) =>
    button(box, "cta", T(en, bn), () => { look(setup, s => String(s.p) === at, text, 4, false, twist || null, null, false, { force:true, mark, paint }); stage.classList.add("open"); }));
});
(sections[2].querySelector(":scope > .why") || sections[2].querySelector(":scope > .check")).before(make("h3", "", T("From names to positions", "নাম চেনা হলো, এবার অবস্থান চিনুন")),
  make("p", "", T("You now know the three kinds of pieces. Next, ask when a piece is really solved. Being in the right spot is not enough.", "এতক্ষণে আপনি center, edge আর corner চিনে ফেলেছেন। এবার বুঝতে হবে, একটি piece কখন সত্যিই সমাধান হয়। শুধু ঠিক জায়গায় থাকলেই কিন্তু হয় না।")),
  make("p", "", T("Think of a student in a classroom. They may sit at their own desk or someone else’s, and they may face the board or the wrong way. Those are two separate questions.", "ভাবুন একটি শ্রেণিকক্ষের কথা। একজন ছাত্র নিজের বেঞ্চে বসতে পারে, আবার অন্যের বেঞ্চেও বসতে পারে। সে board-এর দিকে মুখ করে থাকতে পারে, আবার অন্য দিকেও। এ দুটি আলাদা প্রশ্ন।")),
  make("p", "", T("Every edge and corner has the same two: is it in its own place (between the centres of its colours), and is it turned the right way? Below are all four answers. Tap a button and watch the glowing piece.", "প্রতিটি edge আর corner-এরও এই দুটি প্রশ্ন: সে কি নিজের ঘরে (নিজের রঙের center-গুলোর মাঝে) আছে? আর সে কি সঠিকভাবে ঘুরে বসেছে? নিচে চার রকম উত্তরই দেখানো হলো। বোতাম চাপুন, আর জ্বলজ্বলে piece-টি দেখুন।")), situ);
[...sections[9].querySelectorAll(":scope > .warn")].find(p => /Do not panic/.test(p.textContent))?.classList.add("calm");
// In Bangla text the digit 8 can be mistaken for ৪, so spell it out beside it
const eight = root => { const fix = n => { if (!n.parentElement || !(n.parentElement.closest(".bn") || /[\u0985-\u09B9]/.test(n.data))) return; const t = n.data.replace(/(^|[^0-9০-৯])8(?![0-9০-৯])(?! \(আট\))/g, "$18 (আট)"); if (t !== n.data) n.data = t; };
  if (root.nodeType === 3) return fix(root); const w = document.createTreeWalker(root, 4); for (let n; (n = w.nextNode());) fix(n); };
eight(document.body);
new MutationObserver(list => list.forEach(m => m.type === "characterData" ? eight(m.target) : m.addedNodes.forEach(eight))).observe(document.body, { childList:true, characterData:true, subtree:true });
})();

// Keep the screen awake while the learner is copying moves: cube popup, camera or practice run
(() => {
let lock = null, asking = false;
const needed = () => !document.hidden && (stage.classList.contains("open") || document.body.classList.contains("shooting") || !!document.querySelector(".runbar:not([hidden]) .clock"));
const sync = async () => {
  if (!navigator.wakeLock || asking) return;
  if (!needed()) { const old = lock; lock = null; old?.release().catch(() => {}); return; }
  if (lock && !lock.released) return;
  asking = true;
  try { lock = await navigator.wakeLock.request("screen"); } catch { lock = null; } // e.g. battery saver: try again at the next tap
  asking = false;
  if (lock && !needed()) sync();
};
const watch = new MutationObserver(sync);
[stage, document.body].forEach(el => watch.observe(el, { attributes:true, attributeFilter:["class"] }));
new MutationObserver(sync).observe(document.body, { attributes:true, attributeFilter:["hidden"], subtree:true });
document.addEventListener("visibilitychange", sync); // the phone drops the lock when you switch apps
document.addEventListener("pointerup", sync);
})();

// highlight the word সঠিকভাবে in the Step 7 title wherever it appears
(() => { const w = document.createTreeWalker(document.body, 4), hits = []; for (let n; (n = w.nextNode());) if (n.data.includes("স্থানে সঠিকভাবে") && !n.parentElement.closest("script,.stage")) hits.push(n);
hits.forEach(n => { const mid = n.splitText(n.data.indexOf("সঠিকভাবে")); mid.splitText("সঠিকভাবে".length); const b = document.createElement("b"); b.className = "hl"; mid.before(b); b.append(mid); }); })();

// on opening the site, bring the current lesson's tab into view
setTimeout(() => { const a = toc.querySelector('[aria-current="true"]'); if (a) toc.scrollLeft = a.offsetLeft - toc.offsetLeft - Math.max(12, (toc.clientWidth - a.offsetWidth) / 2); }, 350);
