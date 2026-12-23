// Try-your-own-formula tab: build a sequence from any notation, watch it, and watch how to undo it.
(() => {
const T = (en, bn) => `<span class="ui has-bn"><span class="en">${en}</span><span class="bn">${bn}</span></span>`;
const make = (tag, cls, html, parent) => { const el = document.createElement(tag); el.className = cls; el.innerHTML = html || ""; parent?.append(el); return el; };
const holder = [...document.querySelectorAll("#guide p")].find(p => p.textContent.trim() === "@playground");
if (!holder) return;
const box = make("div", "pg"); holder.replaceWith(box);
let seq = [];
const GROUPS = [[T("Faces", "পাশ"), "U D L R F B"], [T("Turn the whole cube", "পুরো cube ঘোরানো"), "x y z"], [T("Middle layers", "মাঝের layer"), "M E S"], [T("Two layers together", "দুই layer একসঙ্গে"), "u d l r f b"]];
// x2 is written as two x moves, because "x2" would be read as "repeat x times 2"
const tokens = () => seq.flatMap(m => m === "x2" ? ["x", "x"] : m === "y2" ? ["y", "y"] : m === "z2" ? ["z", "z"] : [m]);
const inverse = list => [...list].reverse().map(t => t.endsWith("2") ? t : t.endsWith("'") ? t.slice(0, -1) : t + "'");
const chips = list => list.map(m => chip(m)).join("") || `<em>${T("Nothing yet. Tap a letter below.", "এখনো কিছু নেই। নিচের একটি অক্ষর চাপুন।")}</em>`;

const view = make("div", "pgview", "", box);
const mods = make("div", "pgmods", "", box);
GROUPS.forEach(([title, letters]) => {
  const g = make("div", "pggroup", `<small>${title}</small>`, box), row = make("div", "defbtns", "", g);
  letters.split(" ").forEach(l => { const b = make("button", "mini", chip(l), row); b.type = "button"; b.onclick = () => { seq.push(l); paint(); }; });
});
mods.innerHTML = `<small>${T("Then change the last letter", "তারপর শেষ অক্ষরটি বদলান")}</small>`; box.append(mods);
[["'", "′ Prime"], ["2", "×2"]].forEach(([m, label]) => { const b = make("button", "mini", label, mods); b.type = "button"; b.onclick = () => { if (!seq.length) return; const l = seq.pop(), base = l.replace(/['2]$/, ""); seq.push(l.endsWith(m) ? base : base + m); paint(); }; });
const acts = make("div", "pgacts", "", box);
const btn = (html, cls, run) => { const b = make("button", cls, html, acts); b.type = "button"; b.onclick = run; return b; };
btn(T("⌫ Delete last", "⌫ শেষটি মুছুন"), "danger", () => { seq.pop(); paint(); });
btn(T("Clear all", "সব মুছুন"), "danger solid", () => { seq = []; paint(); });
const ok = btn(T("OK, show it on the cube", "ঠিক আছে, cube-এ দেখান"), "cta", () => { if (busy || !seq.length) return; customStart({ ops: [], level: 0, quiet: true }); load(tokens().join(" ")); stage.classList.add("open"); });
const undoBox = make("div", "pgundo", "", box);
const undo = make("button", "cta alt", T("↶ Show how to undo these moves", "↶ এই চালগুলো ফেরত নেওয়া দেখান"), undoBox); undo.type = "button";
undo.onclick = () => { if (busy || !seq.length) return; customStart({ ops: [], moves: tokens(), level: 0, quiet: true }); load(inverse(tokens()).join(" ")); stage.classList.add("open"); };
const undoText = make("div", "pgview", "", undoBox);

function paint() {
  view.innerHTML = `<small>${T("Your sequence", "আপনার sequence")}</small><div class="seq">${seq.length ? seq.map((m, k) => `<button type="button" class="mini" data-k="${k}">${chip(m)}</button>`).join("") : chips([])}</div>`;
  view.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { seq.splice(+b.dataset.k, 1); paint(); });
  undoText.innerHTML = `<small>${T("To go back, do these moves", "ফিরে যেতে এই চালগুলো করুন")}</small><div class="seq">${chips(inverse(tokens()))}</div>`;
  ok.disabled = undo.disabled = !seq.length;
}
const kb = make("div", "kb"); view.after(kb); kb.append(...box.querySelectorAll(":scope > .pggroup"), mods, acts);
ok.classList.add("pgok"); kb.after(ok);
paint();
})();
