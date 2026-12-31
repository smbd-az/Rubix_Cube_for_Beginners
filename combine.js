// Lesson: combining moves. Loaded last, placed after "Piece names" in Unit 1.
(() => {
const T = (en, bn) => `<span class="ui has-bn"><span class="en">${en}</span><span class="bn">${bn}</span></span>`;
const mk = (tag, cls, html, parent) => { const el = document.createElement(tag); el.className = cls; el.innerHTML = html || ""; parent?.append(el); return el; };
const AXIS = m => "UEDudy".includes(m[0]) ? 0 : "RMLrlx".includes(m[0]) ? 1 : 2, amount = m => m.endsWith("2") ? 2 : m.endsWith("'") ? 3 : 1;
window.simplifyMoves = list => { const out = []; for (const m of list) { let i = out.length - 1; while (i >= 0 && out[i][0] !== m[0] && AXIS(out[i]) === AXIS(m)) i--; // opposite layers never disturb each other
  if (i >= 0 && out[i][0] === m[0]) { const t = (amount(out[i]) + amount(m)) % 4; t ? out[i] = m[0] + ["", "", "2", "'"][t] : out.splice(i, 1); } else out.push(m); } return out; };
const DIR = [["Goes down","নিচে নামে","L R'","M l r' x'"], ["Goes up","উপরে উঠে","L' R","M' l' r x"], ["Turns left","বাম দিকে ঘুরে","U D' F' B y","u d' E' f' b S' z'"], ["Turns right","ডান দিকে ঘুরে","U' D F B' y'","u' d E f b' S z"]];
const rows = col => `<div class="dirs">${DIR.map((d, n) => `<div class="d${n}"><b>${T(d[0], d[1])}</b><span>${d[col].split(" ").map(m => `<i>${m}</i>`).join("")}</span></div>`).join("")}</div>`;
const summary = (col, en, bn) => `<strong>${T(en, bn)}</strong>${rows(col)}`, SIMPLE = summary(2, "Quick summary: which way does each move go?", "এক নজরে: কোন চাল কোন দিকে"), ADV = summary(3, "Advanced moves: which way?", "Advanced চাল কোন দিকে");
window.dirLists = advanced => SIMPLE + (advanced ? ADV : "");
window.dirGroup = m => { const n = DIR.findIndex(d => `${d[2]} ${d[3]}`.split(" ").includes(m)); return n < 0 ? "" : `<p class="group d${n}"><b>${T(DIR[n][0], DIR[n][1])}:</b> ${DIR[n][m === m.toLowerCase() && !/^[xyz]/.test(m) || /^[MESxz]/.test(m) ? 3 : 2].split(" ").map(x => `<b class="qm">${x}</b>`).join(" ")}</p>`; };
const chips = a => a ? a.split(" ").map(m => chip(m)).join("") : T("nothing", "কিছুই না");
const sec = mk("section", ""); sec.id = "s17"; sec.hidden = true; sec.style.setProperty("--u", "#1f5fd0");
document.querySelector("#s3").after(sec);
mk("h2", "", T("Combining moves: feel the solve", "একাধিক move জুড়ে দেওয়া: solving-টা অনুভব করুন"), sec);
mk("p", "fill", T("Formulas are not random, strange or magical. When you see how moves add up and cancel, you make fewer moves and start to understand the cube instead of only remembering it.", "Formula-গুলো অযৌক্তিক বা আবোলতাবোল বা ম্যাজিকাল কিছু না। চালগুলো কীভাবে যোগ হয় আর কাটাকাটি হয় সেটা বুঝলে move কম লাগে, আর cube শুধু মুখস্থ না থেকে বোঝা হয়ে যায়।"), sec);
const COL = { U:"#f7c81b", D:"#f4f5f2", F:"#1f5fd0", B:"#159a55", R:"#cf2f38", L:"#f07d16" };
const after = seq => CubeSolver.run(CubeSolver.solvedLabels(), seq);
function mini(seq) { // the real cube after these moves, seen from front, top and right
  const C = CubeSolver, lab = after(seq), pt = ([x, y, z]) => { const X = x*.825 - z*.565, Z = x*.565 + z*.825, Y = -y*.878 - Z*.479, k = 27 * 12 / (12 + y*.479 - Z*.878); return (X*k).toFixed(1) + "," + (-Y*k).toFixed(1); };
  return `<svg viewBox="-78 -70 156 146">${C.S.map(([p, n], i) => { if (!(n[2] === 1 || n[1] === -1 || n[0] === 1)) return "";
    const c = p.map((v, k) => v + n[k] * .5), [a, b] = [0, 1, 2].filter(k => !n[k]);
    return `<polygon points="${[[-1,-1],[1,-1],[1,1],[-1,1]].map(([s, t]) => { const q = c.slice(); q[a] += s * .48; q[b] += t * .48; return pt(q); }).join(" ")}" fill="${COL[lab[i]]}" stroke="#16181d" stroke-width="2.6" stroke-linejoin="round"/>`; }).join("")}</svg>`;
}
const play = (seq, done) => { const C = CubeSolver, map = {}; C.S.forEach(([p, n], i) => map[C.K(p, n)] = COL[C.solvedLabels()[i]]);
  customStart({ ops:[], map, level:0, quiet:true, done }); load(seq); stage.classList.add("open"); };
function proof(parent, long, short) { // two real results side by side, and a button to watch each way
  const same = after(long).join() === after(short).join(), label = a => a ? a : T("no moves", "কোনো চাল নেই");
  mk("div", "pair", `<figure>${mini(long)}<figcaption>${long.split(" ").length > 8 ? long.split(" ").slice(0, 4).join(" ") + " ×6" : long}</figcaption></figure><span class="verdictmark ${same ? "" : "no"}">${same ? "✓ " + T("same cube", "একই cube") : "✕ " + T("not the same", "এক না")}</span><figure>${mini(short)}<figcaption>${label(short)}</figcaption></figure>`, parent);
  const button = (text, alg, done) => { const b = mk("button", "cta", text, parent); b.type = "button"; b.onclick = () => play(alg, done); };
  button(short ? T("Watch the long way", "লম্বা পথ দেখুন") : T("Watch these moves", "চালগুলো দেখুন"), long, same
    ? (short ? ["End of the long way. The short way gives exactly this cube.", "লম্বা পথ শেষ। ছোট পথেও হুবহু এই cube হয়।"] : ["Back exactly where it started: the moves cancel out.", "ঠিক শুরুর অবস্থায় ফিরে এসেছে: চালগুলো একে অপরকে কেটে দিয়েছে।"])
    : ["The cube is not back to where it started, so these moves do not cancel.", "Cube শুরুর অবস্থায় ফেরেনি, তাই এই চালগুলো কাটে না।"]);
  if (short) button(T("Watch the short way", "ছোট পথ দেখুন"), short, same ? ["End of the short way. It matches the long way.", "ছোট পথ শেষ। লম্বা পথের সঙ্গে হুবহু মিলে গেছে।"] : ["End of this way.", "এই পথ শেষ।"]);
}
const rule = (title, text, from, to) => { mk("h3", "", T(...title), sec); const c = mk("div", "card rule", `<p>${T(...text)}</p><div class="seq">${chips(from)} <b>=</b> ${chips(to)}</div>`, sec);
  proof(c, from, to); };
rule(["1. Opposites cancel", "১. উল্টো চাল কেটে যায়"], ["A move followed by its opposite changes nothing. Skip both.", "কোনো চালের ঠিক পরে তার উল্টো চাল দিলে কিছুই বদলায় না। দুটোই বাদ দিন।"], "R R'", "");
rule(["2. Same layer adds up", "২. একই layer-এর চাল যোগ হয়"], ["U U is one U2. Three of the same turn equal one turn the other way, so U U U is just U'.", "U U মানে একটা U2। একই চাল তিনবার মানে উল্টো দিকে একবার, তাই U U U মানে শুধু U'।"], "U U U", "U'");
rule(["3. Opposite layers can swap places", "৩. বিপরীত layer-এর চাল আগে-পরে করা যায়"], ["U and D never touch each other. So in U D U', the U and U' still meet and cancel.", "U আর D একে অপরকে ছোঁয় না। তাই U D U'-এ U আর U' আসলে কেটে যায়।"], "U D U'", "D");
rule(["4. Look where two formulas meet", "৪. দুই formula যেখানে মেলে সেখানে দেখুন"], ["If one formula ends with U' and the next begins with U, leave out both. Sometimes this starts a chain: here all eight moves disappear.", "একটা formula U' দিয়ে শেষ আর পরেরটা U দিয়ে শুরু হলে দুটোই বাদ দিন। কখনো একটার পর একটা কাটতে থাকে: এখানে আটটা move-ই উধাও।"], "R U R' U' U R U' R'", "");
rule(["5. Turn the face, not the whole cube", "৫. পুরো cube না ঘুরিয়ে সেই পাশ ঘোরান"], ["Turning the cube with y, doing R and turning back with y' is the same as one B.", "y দিয়ে cube ঘুরিয়ে, R করে, y' দিয়ে ফিরলে আসলে একটাই B হয়।"], "y R y'", "B");
mk("h3", "", T("6. Undo anything", "৬. যেকোনো কিছু ফেরত নেওয়া"), sec);
mk("div", "card", `<p>${T("Go through the moves from last to first and flip each one. R U R' is undone by R U' R'. This is why most formulas can set something up, do one small job and then put everything back.", "শেষ চাল থেকে প্রথম চালে যান আর প্রতিটা উল্টে দিন। R U R' ফেরত যায় R U' R' দিয়ে। এজন্যই বেশিরভাগ formula আগে জায়গা বানায়, ছোট একটা কাজ করে, তারপর সব আগের মতো করে দেয়।")}</p>`, sec);
// which layers can pass each other
const btn = (parent, label, run) => { const b = mk("button", "cta", label, parent); b.type = "button"; b.onclick = () => { run(); stage.classList.add("open"); }; return b; };
const fresh = seq => () => load(seq, "y y'"); // starts from a solved cube
const flow = (seq, wall = []) => `<div class="flow">${seq.split(" ").map((m, n) => `<span class="${wall.includes(n) ? "wall" : ""}">${chip(m)}</span>`).join("")}</div>`;
const card = (html, cls = "rule") => mk("div", "card " + cls, html, sec);
mk("h3", "", T("7. Which layers never get in each other’s way?", "৭. কোন layer একে অপরকে বাধা দেয় না?"), sec);
card(`<p>${T("Layers that turn around the same line share no pieces, so their order does not matter.", "যে layer-গুলো একই অক্ষ ধরে ঘোরে, তাদের কোনো piece common থাকে না। তাই কোনটা আগে দিলেন তাতে কিছু যায় আসে না।")}</p><div class="axes"><span>U, E, D</span><span>L, M, R</span><span>F, S, B</span></div><p>${T("Layers from different groups, such as R and D, share pieces. Their order can never be swapped.", "আলাদা দলের layer, যেমন R আর D, কিছু piece ভাগাভাগি করে। তাদের আগে-পরে বদলানো যায় না।")}</p>`);
const shared = card(`<p><b>${T("See it", "নিজে দেখুন")}</b></p>`);
btn(shared, T("U and D: nothing shared", "U আর D: common কিছু নেই"), () => look("", s => s.p[1] === -1 ? "ok" : s.p[1] === 1 ? "ring" : false, ["Green is the U layer and red is the D layer. No piece belongs to both.", "সবুজটা U layer, লালটা D layer। কিন্তু এদের এমন কোনো কমন piece নেই যা দুটোতেই আছে।"], 4, false, null, null, false, { force:true }));
btn(shared, T("R and D: 3 pieces shared", "R আর D: ৩টি piece common"), () => look("", s => s.p[0] === 1 && s.p[1] === 1 ? "no" : s.p[0] === 1 ? "ok" : s.p[1] === 1 ? "ring" : false, ["The pieces marked ✕ belong to both R and D, so these two moves affect each other.", "✕ দেওয়া piece-গুলো R আর D দুটোতেই আছে, তাই এই দুই চাল একে অপরকে প্রভাবিত করে।"], 4, false, null, null, false, { force:true }));
const dd = card(`<p>${T("Worked example. D U2 U' D: first U2 U' becomes U, which leaves D U D. It is tempting to stop here. But U and D share nothing, so U can slide past D. Now the two D turns meet: D2 U.", "উদাহরণ: D U2 U' D। প্রথমে U2 U' মিলে U হয়, থাকে D U D। এখানেই থেমে যেতে ইচ্ছা হয়। কিন্তু U আর D-এর কিছু common নেই, তাই U-কে D-এর ওপাশে সরানো যায়। তখন দুটো D পাশাপাশি আসে: D2 U।")}</p>${flow("D U2 U' D")}<b>=</b>${flow("D2 U")}<p>${T("Watch both: they end in exactly the same cube.", "দুটোই চালিয়ে দেখুন: শেষে হুবহু একই cube।")}</p>`);
proof(dd, "D U2 U' D", "D2 U");
mk("h3", "", T("8. The trap: it looks like it should cancel", "৮. ফাঁদ: দেখে মনে হয় কেটে যাবে"), sec);
const t1 = card(`<p>${T("In R' D' R D you can see R' with R, and D' with D. Yet nothing cancels, because they are not neighbours. The move between them (shown in red) shares pieces with them, like a wall.", "R' D' R D-তে R'-এর সাথে R, আর D'-এর সাথে D দেখা যায়। তবু কিছুই কাটে না, কারণ এরা পাশাপাশি নেই। মাঝের চালটা (লাল) এদের সাথে piece ভাগ করে, তাই দেয়ালের মতো দাঁড়িয়ে থাকে।")}</p>${flow("R' D' R D", [1, 2])}<p>${T("By the time R comes, D' has already brought different pieces into the right layer. R does not return what R' took; it moves the new pieces.", "R আসার আগেই D' ডান layer-এ অন্য piece এনে দিয়েছে। তাই R আগের জিনিস ফেরত দেয় না, নতুন piece সরায়।")}</p>`);
proof(t1, "R' R", ""); proof(t1, "R' D' R D", "");
const t2 = card(`<p>${T("The same is true for Niklas. U and U' have R between them, R and R' have U' L' U between them, and L' and L have moves of other groups between them. No pair is able to meet, so every move is needed.", "Niklas-এও একই ব্যাপার। U আর U'-এর মাঝে R, R আর R'-এর মাঝে U' L' U, আবার L' আর L-এর মাঝেও অন্য দলের চাল। কোনো জোড়াই পাশাপাশি আসতে পারে না, তাই প্রতিটা move দরকার।")}</p>${flow("U R U' L' U R' U' L")}<p class="fill">${T("Safe rule: cancel two moves only if they are on the same layer and every move between them is from the same group. If in doubt, do not cancel.", "নিরাপদ নিয়ম: দুটো চাল কাটবেন শুধু তখনই, যখন তারা একই layer-এর, আর মাঝের সব চাল একই দলের। সন্দেহ থাকলে কাটবেন না।")}</p>`);
proof(t2, "U R U' L' U R' U' L", "");
mk("h3", "", T("9. Growing from beginner to advanced", "৯. Beginner থেকে Advanced"), sec);
[["#12805c", ["Level 1: Beginner", "ধাপ ১: Beginner"], ["See what is already there", "চোখের সামনে যা আছে সেটা দেখা"], [["Cancel and add up neighbouring moves.", "পাশাপাশি চাল কাটুন আর যোগ করুন।"], ["Learn formulas in small chunks: trigger, then trigger.", "Formula ছোট ছোট টুকরায় শিখুন: একটা trigger, তারপর আরেকটা।"], ["Drill: do R U R' U' six times and notice the cube returns.", "অনুশীলন: R U R' U' ছয়বার করুন, দেখবেন cube আগের মতো হয়ে যায়।"]], ["R U R' U' ".repeat(6).trim(), ""]],
 ["#a56a00", ["Level 2: Intermediate", "ধাপ ২: Intermediate"], ["Think one formula ahead", "এক formula আগে ভাবা"], [["While your hands finish one formula, let your eyes find the next piece.", "হাত যখন একটা formula শেষ করছে, চোখ তখন পরের piece খুঁজবে।"], ["Turn U the short way: never U U U, always U'.", "U ছোট পথে ঘোরান: U U U নয়, সবসময় U'।"], ["Turn the face you need instead of turning the whole cube: y R y' is just B.", "পুরো cube না ঘুরিয়ে দরকারি পাশ ঘোরান: y R y' আসলে শুধু B।"]], ["y R y'", "B"]],
 ["#7040b8", ["Level 3: Advanced", "ধাপ ৩: Advanced"], ["Design the solve", "Solve আগে থেকে সাজানো"], [["Plan the whole white cross before the first turn.", "প্রথম চালের আগেই পুরো white cross ভেবে নিন।"], ["Place a corner and its middle edge together as one pair.", "Corner আর তার মাঝের edge-কে জোড়া বানিয়ে একসাথে বসান।"], ["Pick the formula that leaves the easiest next case, then learn last-layer formulas a few at a time.", "এমন formula বাছুন যাতে পরের case সহজ হয়, তারপর শেষ layer-এর formula অল্প অল্প করে শিখুন।"]], null]].forEach(([colour, name, aim, steps, seq]) => { const c = card(`<strong>${T(...name)}</strong><em>${T(...aim)}</em><ul>${steps.map(x => `<li>${T(...x)}</li>`).join("")}</ul>`, "level"); c.style.setProperty("--m", colour); if (seq) proof(c, seq[0], seq[1]); });
mk("h3", "", T("10. Play: build any sequence and watch it shrink", "১০. নিজে চেষ্টা করুন: চাল বসান, ছোট হতে দেখুন"), sec);
const inv = m => m.endsWith("2") ? m : m.endsWith("'") ? m[0] : m + "'", plain = m => !m.endsWith("2") && "URFDLB".includes(m[0]);
// a four-move trigger a b a' b' does nothing after 6 rounds, so 4 or 5 rounds are shorter done backwards
function trigger(list) { for (let i = 0; i + 16 <= list.length; i++) { const [a, b, c, d] = list.slice(i, i + 4);
    if (!plain(a) || !plain(b) || AXIS(a) === AXIS(b) || c !== inv(a) || d !== inv(b)) continue;
    let n = 1; while (list.slice(i + 4*n, i + 4*n + 4).join(" ") === [a, b, c, d].join(" ")) n++;
    if (n % 6 === 0 || n % 6 > 3) return { at:i, length:4*n, rounds:n, block:[a, b, c, d].join(" "), by:n % 6 ? Array(6 - n % 6).fill([b, a, d, c]).flat() : [] }; } return null; }
const shorten = list => { let out = simplifyMoves(list); const used = []; for (let k = 0, f; k < 5 && (f = trigger(out)); k++) { used.push(f); out = simplifyMoves([...out.slice(0, f.at), ...f.by, ...out.slice(f.at + f.length)]); } return { out, used }; };
const tool = mk("div", "card tool", "", sec), screen = mk("div", "toolscreen", "", tool), keys = mk("div", "kb", "", tool), result = mk("div", "toolresult", "", tool); let seq = [];
const key = (parent, label, run, cls = "mini") => { const b = mk("button", cls, label, parent); b.type = "button"; b.onclick = () => { run(); paint(); }; };
const paint = () => {
  const { out, used } = shorten(seq), faces = out.length > 4 && out.every(m => "URFDLB".includes(m[0]));
  screen.innerHTML = seq.length ? `<small>${T("Your moves", "আপনার চাল")} (${seq.length})</small><div class="seq">${chips(seq.join(" "))}</div>` : `<p>${T("Tap moves below. Try R U U R', U D U', or R' D' R D four times.", "নিচের চাল চাপুন। যেমন R U U R', U D U', বা R' D' R D চারবার।")}</p>`;
  screen.scrollTop = screen.scrollHeight;
  result.innerHTML = seq.length ? `<p><b>${T("Shortest form found", "যত ছোট করা গেল")} (${out.length})</b></p><div class="seq">${chips(out.join(" "))}</div>${used.map(f => `<p class="same">${T(`${f.block} was repeated ${f.rounds} times. Six rounds do nothing, so ${f.by.length ? `it equals ${f.by.length / 4} round(s) done the reverse way.` : "it all disappears."}`, `${f.block} ${f.rounds} বার করা হয়েছে। ৬ বারে cube আগের মতো হয়, তাই ${f.by.length ? `এটি উল্টো দিক থেকে ${f.by.length / 4} বার করার সমান।` : "পুরোটাই কেটে যায়।"}`)}</p>`).join("")}` : "";
  if (!seq.length) return;
  const actions = mk("div", "toolrun", "", result), watch = (label, alg, done) => { const b = mk("button", "cta", label, actions); b.type = "button"; b.onclick = () => play(alg.join(" "), done); };
  watch(T("Watch your moves", "আপনার চাল দেখুন"), seq, ["This is the cube after your moves.", "আপনার চালগুলোর পর cube এমন হয়।"]);
  if (out.length) watch(T("Watch the short form", "ছোটটা দেখুন"), out, ["The short form ends in the same cube as your moves.", "ছোট রূপেও আপনার চালের মতো হুবহু একই cube হয়।"]);
  if (faces) { const b = mk("button", "cta", T("Ask the computer for a shorter way", "Computer দিয়ে আরও ছোট খুঁজুন"), actions); b.type = "button"; b.onclick = () => { b.disabled = true; b.innerHTML = T("Searching…", "খোঁজা হচ্ছে…"); setTimeout(() => {
    const same = CubeShort(after(out.join(" "))).reverse().map(inv);
    b.replaceWith(mk("div", "same", same.length < out.length ? `${T(`The same cube in ${same.length} moves:`, `একই cube হবে ${same.length} চালে:`)}<div class="seq">${chips(same.join(" "))}</div>` : T("The computer found nothing shorter.", "Computer আরও ছোট কিছু পায়নি।"))); }, 40); }; }
};
[["Faces", "পাশ", "U D R L F B"], ["Whole cube", "পুরো cube", "x y z"], ["Middle layers", "মাঝের layer", "M E S"], ["Two layers together", "দুই layer একসঙ্গে", "u d r l f b"]].forEach(([en, bn, list]) => { const g = mk("div", "pggroup", `<small>${T(en, bn)}</small>`, keys), row = mk("div", "defbtns", "", g); list.split(" ").forEach(m => key(row, chip(m), () => seq.length < 60 && seq.push(m))); });
const mods = mk("div", "pgmods", `<small>${T("Then change the last letter", "তারপর শেষ অক্ষরটি বদলান")}</small>`, keys), change = end => () => { if (!seq.length) return; const last = seq.pop(); seq.push(last[0] + (last.endsWith(end) ? "" : end)); };
key(mods, "′ Prime", change("'")); key(mods, "×2", change("2"));
const acts = mk("div", "pgacts", "", keys); key(acts, T("⌫ Delete last", "⌫ শেষটি মুছুন"), () => seq.pop(), "danger"); key(acts, T("Clear all", "সব মুছুন"), () => seq = [], "danger solid");
paint();

// ---------- place it in Unit 1 ----------
const link = mk("a", "has-bn", T("Combining moves", "একাধিক move জুড়ে দেওয়া")); link.href = "#s17"; link.style.setProperty("--u", "#1f5fd0");
toc.querySelector('a[href="#s3"]').after(link);
const go = s => { showTab(s); scrollTo(0, 0); }; link.onclick = e => { e.preventDefault(); go(sec); };
const next = (from, to) => { let b = from.querySelector(":scope > .upnext"); if (!b) { b = mk("button", "upnext", "", from); b.type = "button"; } b.innerHTML = `<small>${T("Up next", "এরপর")}</small><span class="has-bn">${to.querySelector(":scope > h2").innerHTML}</span>`; b.onclick = () => go(to); };
next(document.querySelector("#s3"), sec); next(sec, document.querySelector("#s4"));
const map = document.querySelector(".coursemap details.mapunit");
if (map) { const b = mk("button", "", `<i class="plain"></i>${T("Combining moves", "একাধিক move জুড়ে দেওয়া")}`, map); b.type = "button"; b.onclick = () => go(sec); }
sec.prepend(mk("p", "crumb", T("Unit 1: Know your cube, lesson 4 of 17", "ইউনিট ১: Cube চিনুন, পাঠ ৪/১৭")));
const all = [...guide.querySelectorAll(":scope > section")];
all.forEach((s, k) => { const c = s.querySelector(":scope > .crumb"); if (c) c.innerHTML = c.innerHTML.replace(/lesson \d+ of \d+/, `lesson ${k + 1} of ${all.length}`).replace(/পাঠ [০-৯]+\/[০-৯]+/, `পাঠ ${(k + 1).toLocaleString("bn-BD")}/${all.length.toLocaleString("bn-BD")}`); });
addTab(sec, link, 3);
// quick direction lists: Notation, its folded Advanced part, and the cheatsheet
const note = document.querySelector("#s2"), folded = [...note.querySelectorAll("details.fold")].find(d => /Advanced/.test(d.querySelector("summary").textContent));
(folded?.closest("details") || note.querySelector(":scope > .check"))?.before(mk("div", "card", SIMPLE));
folded?.append(mk("div", "card", ADV));
const sheet = document.querySelector(".cheat"); if (sheet) (sheet.querySelector(":scope > h3") || sheet.firstChild).before(mk("div", "cheatdirs", SIMPLE + ADV));
const walk = [...document.querySelectorAll("#s4 > .card")].find(c => c.querySelector("ol"));
walk?.querySelector("ol").after(mk("p", "same", T("Moves can join here: Edge 3 ends with L and Edge 4 begins with L2. Back to back they equal L', so the animation simply plays L'.", "এখানে চাল জোড়া লাগে: Edge ৩ শেষ হয় L দিয়ে, আর Edge ৪ শুরু হয় L2 দিয়ে। পাশাপাশি এ দুটো মিলে L' হয়, তাই animation-এ সরাসরি L' চলে।")));
const example = mk("div", "card rule", `<p>${T("Example: put R' D' R D four times into the calculator above.", "উদাহরণ: উপরের input-এ R' D' R D চারবার বসিয়ে দেখুন।")}</p>`);
tool.after(example);
const fill = mk("button", "cta", T("Load R' D' R D ×4", "R' D' R D ×4 বসান"), example); fill.type = "button";
fill.onclick = () => { seq = Array(4).fill(["R'", "D'", "R", "D"]).flat(); paint(); tool.scrollIntoView({ behavior:"smooth" }); };

// full-screen input: what you typed, every key and every button on one screen that does not scroll
const fullInput = (box, title) => {
  if (!box) return;
  const keys = box.querySelector(".kb"), rest = mk("div", "fullrest"); while (keys.nextSibling) rest.append(keys.nextSibling); keys.after(rest);
  const bar = mk("div", "fullbar", `<b>${title}</b>`), close = mk("button", "", T("✕ Close", "✕ বন্ধ করুন"), bar); close.type = "button"; box.prepend(bar);
  const open = mk("button", "fullopen", T("⛶ Full-screen input", "⛶ পুরো screen-এ input")); open.type = "button"; keys.before(open);
  const set = on => { box.classList.toggle("full", on); document.body.classList.toggle("inputfull", on); if (on) fit(); else { box.classList.remove("spill"); box.style.removeProperty("--s"); box.scrollIntoView({ block:"nearest" }); } };
  close.onclick = () => set(false);
  box.addEventListener("click", e => { if (!box.classList.contains("full") && e.target.closest(".kb button, .fullopen")) set(true); });
  // shrink just enough for everything to fit; scrolling comes back only if it cannot fit even with very small text
  const fit = () => { if (!box.classList.contains("full")) return; let s = 1; box.classList.remove("spill"); box.style.setProperty("--s", s);
    while (box.scrollHeight > box.clientHeight + 1 && s > .45) box.style.setProperty("--s", s = +(s - .05).toFixed(2));
    box.classList.toggle("spill", box.scrollHeight > box.clientHeight + 1); };
  new MutationObserver(fit).observe(box, { childList:true, subtree:true }); addEventListener("resize", fit); document.fonts?.ready.then(fit);
  addEventListener("keydown", e => { if (e.key === "Escape" && box.classList.contains("full") && !stage.classList.contains("open")) set(false); });
};
fullInput(tool, T("Move calculator", "Move calculator"));
fullInput(document.querySelector(".pg"), T("Your own formula", "নিজের formula"));

// a real clock over the top face, so 3, 6, 9 and 12 o'clock are easy to read in Steps 4 and 5
const clock = `<svg viewBox="-42 0 304 220"><circle cx="110" cy="110" r="82" fill="#fff" stroke="#1d2433" stroke-width="7"/>${[...Array(12)].map((_, k) => { const a = (k + 1) * Math.PI / 6, main = (k + 1) % 3 === 0; return `<text x="${110 + 66 * Math.sin(a)}" y="${110 - 66 * Math.cos(a) + (main ? 6 : 4)}" text-anchor="middle" font-size="${main ? 18 : 11}" font-weight="800" fill="${main ? "#c4343b" : "#1d2433"}">${k + 1}</text>`; }).join("")}${[...Array(9)].map((_, k) => `<rect x="${83 + (k % 3) * 18}" y="${83 + (k / 3 | 0) * 18}" width="17" height="17" rx="3" fill="${k === 4 ? "#f7c81b" : "#a3a9b4"}" stroke="#16181d" stroke-width="1.5"/>`).join("")}<path d="M110 110L78 91M110 110L156 84" stroke="#1d2433" stroke-width="3.5" stroke-linecap="round" opacity=".55"/><circle cx="110" cy="110" r="4.5" fill="#c4343b"/>${[["Back", 110, 17], ["Front", 110, 215], ["Left", -10, 115], ["Right", 231, 115]].map(([t, x, y]) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="15" font-weight="800" fill="currentColor">${t}</text>`).join("")}</svg>`;
["#s7", "#s8"].forEach(id => document.querySelector(`${id} .looks .br`)?.after(mk("figure", "o-clock", `${clock}<figcaption>${T("Look at the cube from above, like a clock: 12 is the back, 3 the right, 6 the front and 9 the left.", "Cube-টিকে উপর থেকে ঘড়ির মতো দেখুন: 12 মানে পেছনে, 3 মানে ডানে, 6 মানে সামনে আর 9 মানে বামে।")}</figcaption>`)));
})();
// Piece names tab: what each layer is called, shown on the cube
(() => {
const T = (en, bn) => `<span class="ui has-bn"><span class="en">${en}</span><span class="bn">${bn}</span></span>`;
const mk = (tag, cls, html, parent) => { const el = document.createElement(tag); el.className = cls; el.innerHTML = html || ""; parent?.append(el); return el; };
const page = document.querySelector("#s3"); if (!page) return;
const box = mk("div", "card", `<h3>${T("Layer names", "Layer-এর নাম")}</h3><p>${T("A layer is a whole slice of pieces, not only the colours on one face. Tap a name to see it, then drag the cube to look around.", "Layer মানে শুধু এক পাশের রং না, পুরো এক স্তর piece। নাম চাপুন, তারপর cube টেনে চারপাশ থেকে দেখুন।")}</p>`);
page.querySelector(":scope > .check, :scope > details.why, :scope > .upnext") ? page.querySelector(":scope > .check, :scope > details.why, :scope > .upnext").before(box) : page.append(box);
const nine = ["9 pieces: 1 centre, 4 edges, 4 corners.", "৯টি piece: ১টি center, ৪টি edge, ৪টি corner।"], slice = ["4 edges and 4 centres, no corners.", "৪টি edge আর ৪টি center, কোনো corner নেই।"];
[[["By the letters used for moves", "চালের অক্ষর অনুযায়ী"], [["U: Top", "U: উপরের", 1, -1, nine], ["D: Bottom", "D: নিচের", 1, 1, nine, [32, -20]], ["R: Right", "R: ডানের", 0, 1, nine, [-28, -40]], ["L: Left", "L: বামের", 0, -1, nine, [-28, 45]], ["F: Front", "F: সামনের", 2, 1, nine], ["B: Back", "B: পেছনের", 2, -1, nine, [-28, 155]]]],
 [["Middle slices", "মাঝের slice"], [["M: between L and R", "M: L আর R-এর মাঝে", 0, 0, slice], ["E: between U and D", "E: U আর D-এর মাঝে", 1, 0, slice], ["S: between F and B", "S: F আর B-এর মাঝে", 2, 0, slice]]],
 [["As this course solves them", "এই course যে ক্রমে মেলায়"], [["First layer", "প্রথম layer", 1, 1, ["The white layer, at the bottom (Steps 1 and 2).", "নিচের white layer (ধাপ ১ ও ২)।"], [-18, -30]], ["Middle layer", "মাঝের layer", 1, 0, ["The layer between white and yellow (Step 3).", "White আর yellow-এর মাঝের layer (ধাপ ৩)।"]], ["Last layer", "শেষ layer", 1, -1, ["The yellow layer, on top (Steps 4 to 7).", "উপরের yellow layer (ধাপ ৪ থেকে ৭)।"]]]]
].forEach(([title, list]) => {
  mk("p", "", `<b>${T(...title)}</b>`, box); const row = mk("div", "layers", "", box);
  list.forEach(([en, bn, axis, at, info, view]) => { const b = mk("button", "", T(en, bn), row); b.type = "button"; b.onclick = () => { if (busy) return; document.querySelectorAll("#guide button.on").forEach(x => x.classList.remove("on")); b.classList.add("on");
    const inside = s => s.p[axis] === at;
    look("", inside, [`${en}. ${info[0]}`, `${bn}। ${info[1]}`], 0, false, null, view, false, { force:true });
    stickers.forEach(s => s.dim = !inside(s)); draw(); stage.classList.add("open"); }; });
});
})();

// Step 3: the stuck cases come after 3A and 3B have been taught
(() => {
const page = document.querySelector("#s6"), from = page?.querySelector(":scope > p.same"), end = page?.querySelector(":scope > details.why");
if (!from || !end) return;
const kids = [...page.children], stop = kids.findIndex((e, k) => k > kids.indexOf(from) && e.tagName === "H3" && e.textContent.trim().startsWith("3A"));
if (stop < 0) return;
end.before(...kids.slice(kids.indexOf(from), stop));
[...page.querySelectorAll(".outline button")].filter(b => b.textContent.trim().startsWith("Stuck")).forEach(b => b.parentElement.append(b));
})();
