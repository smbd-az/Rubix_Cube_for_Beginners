// Lesson: combining moves. Loaded last, placed after "Piece names" in Unit 1.
(() => {
const T = (en, bn) => `<span class="ui has-bn"><span class="en">${en}</span><span class="bn">${bn}</span></span>`;
const mk = (tag, cls, html, parent) => { const el = document.createElement(tag); el.className = cls; el.innerHTML = html || ""; parent?.append(el); return el; };
const OPP = { U:"D", D:"U", R:"L", L:"R", F:"B", B:"F" }, amount = m => m.endsWith("2") ? 2 : m.endsWith("'") ? 3 : 1;
window.simplifyMoves = list => { const out = []; for (const m of list) { let i = out.length - 1; while (i >= 0 && out[i][0] === OPP[m[0]]) i--; // opposite layers never disturb each other
  if (i >= 0 && out[i][0] === m[0]) { const t = (amount(out[i]) + amount(m)) % 4; t ? out[i] = m[0] + ["", "", "2", "'"][t] : out.splice(i, 1); } else out.push(m); } return out; };
const chips = a => a ? a.split(" ").map(m => chip(m)).join("") : T("nothing", "কিছুই না");
const sec = mk("section", ""); sec.id = "s17"; sec.hidden = true; sec.style.setProperty("--u", "#1f5fd0");
document.querySelector("#s3").after(sec);
mk("h2", "", T("Combining moves: feel the solve", "Move জোড়া লাগানো: solving-টা অনুভব করুন"), sec);
mk("p", "fill", T("Formulas are not separate islands. When you see how moves add up and cancel, you make fewer moves and start to understand the cube instead of only remembering it.", "Formula-গুলো আলাদা আলাদা দ্বীপ না। চালগুলো কীভাবে যোগ হয় আর কাটাকাটি হয় সেটা বুঝলে move কম লাগে, আর cube শুধু মুখস্থ না থেকে বোঝা হয়ে যায়।"), sec);
const rule = (title, text, from, to) => { mk("h3", "", T(...title), sec); const c = mk("div", "card rule", `<p>${T(...text)}</p><div class="seq">${chips(from)} <b>=</b> ${chips(to)}</div>`, sec);
  const b = mk("button", "cta", T("Watch on the cube", "Cube-এ দেখুন"), c); b.type = "button"; b.onclick = () => { load(from); stage.classList.add("open"); }; };
rule(["1. Opposites cancel", "১. উল্টো চাল কেটে যায়"], ["A move followed by its opposite changes nothing. Skip both.", "কোনো চালের ঠিক পরে তার উল্টো চাল দিলে কিছুই বদলায় না। দুটোই বাদ দিন।"], "R R'", "");
rule(["2. Same layer adds up", "২. একই layer-এর চাল যোগ হয়"], ["U U is one U2. Three of the same turn equal one turn the other way, so U U U is just U'.", "U U মানে একটা U2। একই চাল তিনবার মানে উল্টো দিকে একবার, তাই U U U মানে শুধু U'।"], "U U U", "U'");
rule(["3. Opposite layers can swap places", "৩. বিপরীত layer-এর চাল আগে-পরে করা যায়"], ["U and D never touch each other. So in U D U', the U and U' still meet and cancel.", "U আর D একে অপরকে ছোঁয় না। তাই U D U'-এ U আর U' আসলে কেটে যায়।"], "U D U'", "D");
rule(["4. Look where two formulas meet", "৪. দুই formula যেখানে মেলে সেখানে দেখুন"], ["If one formula ends with U' and the next begins with U, leave out both. Sometimes this starts a chain: here all eight moves disappear.", "একটা formula U' দিয়ে শেষ আর পরেরটা U দিয়ে শুরু হলে দুটোই বাদ দিন। কখনো একটার পর একটা কাটতে থাকে: এখানে আটটা move-ই উধাও।"], "R U R' U' U R U' R'", "");
rule(["5. Turn the face, not the whole cube", "৫. পুরো cube না ঘুরিয়ে সেই পাশ ঘোরান"], ["Turning the cube with y, doing R and turning back with y' is the same as one B.", "y দিয়ে cube ঘুরিয়ে, R করে, y' দিয়ে ফিরলে আসলে একটাই B হয়।"], "y R y'", "B");
mk("h3", "", T("6. Undo anything", "৬. যেকোনো কিছু ফেরত নেওয়া"), sec);
mk("div", "card", `<p>${T("Go through the moves from last to first and flip each one. R U R' is undone by R U' R'. This is why most formulas can set something up, do one small job and then put everything back.", "শেষ চাল থেকে প্রথম চালে যান আর প্রতিটা উল্টে দিন। R U R' ফেরত যায় R U' R' দিয়ে। এজন্যই বেশিরভাগ formula আগে জায়গা বানায়, ছোট একটা কাজ করে, তারপর সব আগের মতো করে দেয়।")}</p>`, sec);
mk("h3", "", T("7. Growing from beginner to advanced", "৭. Beginner থেকে Advanced"), sec);
[["Beginner", ["Cancel and add up the moves you already see. Learn formulas as small chunks, such as the right-hand trigger.", "চোখের সামনে যা কাটে বা যোগ হয় সেটা করুন। Formula-কে ছোট ছোট অংশে শিখুন, যেমন right-hand trigger।"]],
 ["Intermediate", ["While finishing one formula, look for the next piece. Turn U the short way, and let the joins cancel.", "একটা formula শেষ করতে করতেই পরের piece খুঁজুন। U ছোট পথে ঘোরান, আর জোড়ার জায়গার চাল কাটতে দিন।"]],
 ["Advanced", ["Plan the whole cross before the first turn, place a corner and edge together, and choose the formula that leaves the next case easiest.", "প্রথম চালের আগেই পুরো cross ভেবে নিন, corner আর edge একসাথে বসান, আর এমন formula বাছুন যাতে পরের কাজটা সহজ হয়।"]]].forEach(([n, t]) => mk("div", "card", `<strong>${n}</strong><p>${T(...t)}</p>`, sec));
mk("h3", "", T("8. Play: build any sequence and watch it shrink", "৮. নিজে চেষ্টা করুন: চাল বসান, ছোট হতে দেখুন"), sec);
const tool = mk("div", "card tool", "", sec), view = mk("div", "", "", tool), bank = mk("div", "toolbank", "", tool); let seq = [];
const paint = () => { const s = simplifyMoves(seq); view.innerHTML = seq.length ? `<p>${T("Your moves", "আপনার চাল")} (${seq.length})</p><div class="seq">${chips(seq.join(" "))}</div><p>${T("Shortest form", "ছোট করে")} (${s.length})</p><div class="seq">${chips(s.join(" "))}</div>` : `<p>${T("Tap moves below. Try R U U R' or U D U'.", "নিচের চাল চাপুন। যেমন R U U R' বা U D U'।")}</p>`; };
["R","R'","U","U'","F","F'","L","L'","D","D'","B","B'", "⌫", "✕"].forEach(m => { const b = mk("button", "", m, bank); b.type = "button"; b.onclick = () => { m === "⌫" ? seq.pop() : m === "✕" ? seq = [] : seq.length < 24 && seq.push(m); paint(); }; }); paint();

// ---------- place it in Unit 1 ----------
const link = mk("a", "has-bn", T("Combining moves", "Move জোড়া লাগানো")); link.href = "#s17"; link.style.setProperty("--u", "#1f5fd0");
toc.querySelector('a[href="#s3"]').after(link);
const go = s => { showTab(s); scrollTo(0, 0); }; link.onclick = e => { e.preventDefault(); go(sec); };
const next = (from, to) => { let b = from.querySelector(":scope > .upnext"); if (!b) { b = mk("button", "upnext", "", from); b.type = "button"; } b.innerHTML = `<small>${T("Up next", "এরপর")}</small><span class="has-bn">${to.querySelector(":scope > h2").innerHTML}</span>`; b.onclick = () => go(to); };
next(document.querySelector("#s3"), sec); next(sec, document.querySelector("#s4"));
const map = document.querySelector(".coursemap details.mapunit");
if (map) { const b = mk("button", "", `<i class="plain"></i>${T("Combining moves", "Move জোড়া লাগানো")}`, map); b.type = "button"; b.onclick = () => go(sec); }
sec.prepend(mk("p", "crumb", T("Unit 1: Know your cube, lesson 4 of 17", "ইউনিট ১: Cube চিনুন, পাঠ ৪/১৭")));
const all = [...guide.querySelectorAll(":scope > section")];
all.forEach((s, k) => { const c = s.querySelector(":scope > .crumb"); if (c) c.innerHTML = c.innerHTML.replace(/lesson \d+ of \d+/, `lesson ${k + 1} of ${all.length}`).replace(/পাঠ [০-৯]+\/[০-৯]+/, `পাঠ ${(k + 1).toLocaleString("bn-BD")}/${all.length.toLocaleString("bn-BD")}`); });
addTab(sec, link, 3);
})();
