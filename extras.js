// Logo, themes, hero, notation cheatsheet, and highlighted formulas inside sentences.
(() => {
const T = (en, bn) => `<span class="ui has-bn"><span class="en">${en}</span><span class="bn">${bn}</span></span>`;
const make = (tag, cls, html, parent) => { const el = document.createElement(tag); el.className = cls; el.innerHTML = html || ""; parent?.append(el); return el; };

// Logo and matching browser icon
const facets = (m, color) => `<g transform="matrix(${m})" fill="${color}">${[0,1,2].flatMap(x => [0,1,2].map(y => `<rect x="${x*10+1}" y="${y*10+1}" width="8" height="8" rx="2"/>`)).join("")}</g>`;
const logo = body => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M32 1 59 16.5v31L32 63 5 47.5v-31Z" fill="${body}"/>${facets(".866,.5,-.866,.5,32,2","#f7c81b")}${facets(".866,.5,0,1,6,17","#1f5fd0")}${facets(".866,-.5,0,1,32,32","#cf2f38")}</svg>`;
const mark = make("span", "logo");
$("h1").before(mark);
function paintLogo() {
  const svg = logo(getComputedStyle(document.body).getPropertyValue("--logo").trim() || "#16181d");
  mark.innerHTML = svg;
  $('link[rel="icon"]').href = "data:image/svg+xml," + encodeURIComponent(svg);
}

// Theme swatches
const SWATCH = { ivory:["#eef1f6","#24478f"], sand:["#f4ecdf","#9c4221"], ocean:["#e6f4f3","#00737a"], midnight:["#0f1526","#f0bd4f"], forest:["#10261f","#8ed6ac"], plum:["#21142b","#ff9e8a"], graphite:["#0c0d0f","#4fd6e0"] };
const swatches = make("div", "swatches", "", $(".switch"));
const pressed = () => [...swatches.children].forEach(b => b.setAttribute("aria-pressed", b.title.toLowerCase() === document.body.dataset.theme));
Object.entries(SWATCH).forEach(([name, [bg, accent]]) => {
  const b = make("button", "", "", swatches);
  b.title = name[0].toUpperCase() + name.slice(1); b.setAttribute("aria-label", `${b.title} theme`);
  b.style.background = `linear-gradient(135deg, ${bg} 50%, ${accent} 50%)`;
  b.onclick = () => { document.body.dataset.theme = name; try { localStorage.setItem("cube-theme", name); } catch {} pressed(); paintLogo(); };
});
pressed(); paintLogo();

// Hero: stickers fly in and assemble, then the cube turns slowly. Tap to replay.
const hero = make("section", "hero", `<div class="hero-scene"><div class="hero-cube"></div></div><div><h2>${T("Solve it, one calm turn at a time.","শান্তভাবে, একটি একটি চালে সমাধান করুন।")}</h2><p>${T("7 steps · 6 core sequences · 2 shortcuts","৭টি ধাপ · ৬টি মূল ক্রম · ২টি শর্টকাট")}</p><div class="actions"></div></div>`);
$("#toc").before(hero);
const heroCube = hero.querySelector(".hero-cube"), stickersIn = [];
[[[1,0,0],"#cf2f38"],[[-1,0,0],"#f07d16"],[[0,-1,0],"#f7c81b"],[[0,1,0],"#f4f5f2"],[[0,0,1],"#1f5fd0"],[[0,0,-1],"#159a55"]].forEach(([n, color], f) => {
  for (const a of [-1,0,1]) for (const b of [-1,0,1]) {
    const p = [a, b]; p.splice(n.findIndex(v => v), 0, n.find(v => v));
    const el = make("i", "", "", heroCube), to = `translate3d(${p.map((x, j) => (x + n[j]*.5)*46 + "px")}) ${FACE[n]}`;
    el.style.background = color; el.style.transform = to;
    stickersIn.push({ el, to, from:`translate3d(${n.map(v => v*200 + "px")}) ${to}`, delay: f*110 + (a+b+2)*90 });
  }
});
function assemble() {
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
  stickersIn.forEach(s => s.el.animate?.([{ transform:s.from, opacity:0 }, { transform:s.to, opacity:1 }], { duration:1300, delay:s.delay, easing:"cubic-bezier(.2,.8,.2,1)", fill:"backwards" }));
}
hero.querySelector(".hero-scene").onclick = assemble; assemble();
const actions = hero.querySelector(".actions");
make("button", "main", T("Start learning","শেখা শুরু করুন"), actions).onclick = () => $("#guide").scrollIntoView?.({ behavior:"smooth" });
make("button", "", T("Practice solve","অনুশীলন সমাধান"), actions).onclick = () => $(".dock button").click();

// Notation cheatsheet drawer
const cheat = make("aside", "cheat", "", document.body); cheat.hidden = true; cheat.setAttribute("aria-label", "Notation cheatsheet");
const toggleCheat = () => cheat.hidden = !cheat.hidden;
const cheatbar = make("div", "cheatbar", `<b>${T("Cheatsheet","চিটশিট")}</b>`, cheat);
[["en", "English", "Download the print sheet in English (PDF)"], ["bn", "বাংলা", "বাংলা প্রিন্ট শিট ডাউনলোড করুন (PDF)"]].forEach(([code, name, label]) => { const a = make("a", "cheatpdf", `PDF ${name}`, cheatbar); a.href = `rubiks-cube-sheet-${code}.pdf`; a.download = `rubiks-cube-sheet-${code}.pdf`; a.title = label; a.setAttribute("aria-label", label); });
[["↑", "Go to top", () => cheat.scrollTo({ top:0, behavior:"smooth" })], ["↓", "Jump to bottom", () => cheat.scrollTo({ top:cheat.scrollHeight, behavior:"smooth" })], ["✕", "Close", toggleCheat]].forEach(([icon, label, run]) => { const b = make("button", "", icon, cheatbar); b.type = "button"; b.title = label; b.setAttribute("aria-label", label); b.onclick = run; });
make("h3", "", T("Notation cheatsheet","চালের সংকেত"), cheat);
make("p", "", T("R rises, L lowers. A prime (') reverses. 2 means twice.","R ওঠে, L নামে। প্রাইম (') থাকলে উল্টো। 2 মানে দুইবার।"), cheat);
function entry(parent, alg, en, bn, white) {
  const [seq, n] = alg.split(" x");
  make("button", "", `<span class="seq">${seq.split(" ").map(chip).join("")}${n ? ` × ${n}` : ""}</span><small>${T(en, bn)}</small>`, parent).onclick = () => {
    if (busy) return;
    load(alg, undefined, white); stage.classList.add("open");
    if (innerWidth <= 820) cheat.hidden = true;
  };
}
const turns = make("div", "turns", "", cheat);
[["U","Top layer left","উপরের স্তর বামে"],["U'","Top layer right","উপরের স্তর ডানে"],["D","Bottom layer right","নিচের স্তর ডানে"],["D'","Bottom layer left","নিচের স্তর বামে"],
 ["R","Right side up","ডান পাশ উপরে"],["R'","Right side down","ডান পাশ নিচে"],["L","Left side down","বাম পাশ নিচে"],["L'","Left side up","বাম পাশ উপরে"],
 ["F","Front: top goes right","সামনের উপরের অংশ ডানে"],["F'","Front: top goes left","সামনের উপরের অংশ বামে"],["B","Top-back edge left","পেছনের উপরের ধার বামে"],["B'","Top-back edge right","পেছনের উপরের ধার ডানে"],
 ["y","Right face comes front","ডান পাশ সামনে আসে"],["y'","Left face comes front","বাম পাশ সামনে আসে"]].forEach(t => entry(turns, ...t));
const group = (title, list) => { make("h3", "", title, cheat); list.forEach(x => entry(cheat, ...x)); };
group(T("Sequences","চালের ক্রম"), [["R U R' U'","Right trigger","ডান ট্রিগার"],["L' U' L U","Left trigger","বাম ট্রিগার"],["F R U R' U' F'","Cross sandwich","ক্রস স্যান্ডউইচ"],["R U R' U R U2 R'","Sune: yellow edges","সুনে: হলুদ এজ"],["U R U' L' U R' U' L","Niklas: yellow corners","নিকলাস: হলুদ কর্নার"],["R' D' R D","Corner turner","Corner turner"],["D' R' D R x2","Shortcut: four corner turns in eight moves","চারটি corner turn আট চালে"],["F U R U' R' F'","L-shape to cross","L-আকৃতি থেকে ক্রস"]]);
group(T("Step 2: where does white face?","ধাপ ২: সাদা কোন দিকে?"), [["R U R' U'","Right","ডানে"],["U R U' R'","Front","সামনে"],["R U R' U' x3","Top","উপরে"]]);
group(T("Step 7: where does yellow face?","ধাপ ৭: হলুদ কোন দিকে?"), [["R' D' R D x2","Right","ডানে"],["D' R' D R x2","Front","সামনে"]]);
make("button", "", T("Cheatsheet","চিটশীট"), $(".dock")).onclick = toggleCheat;
document.addEventListener("keydown", e => {
  if (e.target.matches?.("input,textarea,select") || e.ctrlKey || e.metaKey) return;
  if (e.key === "c") toggleCheat(); else if (e.key === "Escape") cheat.hidden = true;
});

// Give formulas inside sentences their own space
const MOVES = /(?<![A-Za-z0-9'-])[RLUDFBMESxyz][2']?(?: +\(?[RLUDFBMESxyz][2']?\)?)*(?![A-Za-z0-9'])/g;
const walker = document.createTreeWalker($("#guide"), 4), texts = [];
while (walker.nextNode()) if (!walker.currentNode.parentElement.closest("button,h2")) texts.push(walker.currentNode);
texts.forEach(node => {
  const html = node.data.replace(/[&<>]/g, c => `&#${c.charCodeAt(0)};`).replace(MOVES, (m, at, all) => m === "L" && /^-/.test(all.slice(at + 1)) ? m : `<span class="inl">${m}</span>`);
  if (!html.includes('class="inl"')) return;
  const t = document.createElement("template"); t.innerHTML = html; node.replaceWith(t.content);
});
})();
