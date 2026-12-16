// Language and font switching. Bangla lines in data-bn1.js match data.js line for line.
const say = (el, bn) => { el.innerHTML = `<span class="en" lang="en">${el.innerHTML}</span><span class="bn" lang="bn">${bn}</span>`; el.classList.add("has-bn"); };
const enLines = GUIDE.trim().split("\n");
let headingNo = 0;
guide.querySelectorAll("section > *").forEach((el, k) => {
  const link = enLines[k].startsWith("## ") ? toc.children[headingNo++] : null;
  const t = BN[k];
  if (!t || /^[=@]/.test(enLines[k])) return;
  const text = bold(/^(##|###|-|!|\+) /.test(t) ? t.slice(t.indexOf(" ") + 1) : t);
  say(el, text);
  if (link) say(link, text);
});
guide.querySelectorAll(".go").forEach(el => say(el, "কিউবে দেখুন"));
["সেন্টার দেখান", "এজ দেখান", "কর্নার দেখান"].forEach((t, k) => say(guide.querySelectorAll(".grid")[1].children[k], t));

const UI = [["h1", "নতুনদের জন্য রুবিক্স কিউব সমাধান"], ["#theme", "থিম বদলান"], ["#reset", "আবার শুরু"], ["#prev", "আগের চাল"], ["#next", "পরের চাল"], ["#close", "কিউব বন্ধ করুন"],
  [".hint", "নীল পাশ সামনে রাখুন। প্রতিটি সূত্র তার ক্ষেত্র থেকে শুরু হয়ে সমাধানে গিয়ে শেষ হয়। কিবোর্ড: বাম ও ডান তীর দিয়ে চাল, স্পেস দিয়ে চালু।"],
  [".jump button:first-child", "উপরে"], [".jump button:last-child", "নিচে"]];
UI.forEach(u => u.push($(u[0]).textContent));
const speed = $("#speed").parentNode.firstChild, speedEn = speed.textContent;

const PART = { "Right layer":"ডান স্তর", "Left layer":"বাম স্তর", "Top layer":"উপরের স্তর", "Bottom layer":"নিচের স্তর", "Whole cube":"পুরো কিউব" };
const WAY = { up:"উপরে", down:"নিচে", left:"বামে", right:"ডানে" };
const PIECE = { Centres:"সেন্টার", Edges:"এজ", Corners:"কর্নার" };
const bnCaption = t => t
  .replace(/(Right layer|Left layer|Top layer|Bottom layer|Whole cube) moves (up|down|left|right)/, (_, p, w) => `${PART[p]} ${WAY[w]} যাবে`)
  .replace(/Front face turns (counter-)?clockwise/, (_, c) => `সামনের পাশ ঘড়ির কাঁটার ${c ? "উল্টো দিকে" : "দিকে"} ঘুরবে`)
  .replace(/Back layer: the top-back edge moves (left|right)/, (_, w) => `পেছনের স্তর: উপরের পেছনের ধার ${WAY[w]} যাবে`)
  .replace(" (seen from the front)", " (সামনে থেকে দেখলে)")
  .replace(", twice", ", দুইবার")
  .replace("Sequence complete", "সব চাল শেষ")
  .replace(/(Centres|Edges|Corners) are shown in colour/, (_, n) => `${PIECE[n]} পিসগুলো রঙিন দেখানো হচ্ছে`);

let lang = "en", serif = false, caption = $("#now").textContent;
function localize() {
  $("#now").textContent = lang === "bn" ? bnCaption(caption) : caption;
  if (lang === "bn") $("#play").textContent = playing ? "থামান" : "চালু করুন";
}
const drawEn = draw, highlightEn = highlight;
draw = () => { drawEn(); caption = $("#now").textContent; localize(); };
highlight = (n, name) => { highlightEn(n, name); caption = $("#now").textContent; localize(); };

const bar = document.createElement("div");
bar.className = "switch";
bar.innerHTML = `<button data-l="en">English</button><button data-l="bn">বাংলা</button><button data-l="both">English + বাংলা</button><button id="font"></button>`;
bar.append($("#theme"));
$("header").append(bar);

function refresh() {
  const bn = lang === "bn";
  document.documentElement.lang = bn ? "bn" : "en";
  document.body.dataset.lang = lang;
  document.body.dataset.font = serif ? "serif" : "sans";
  UI.forEach(([sel, t, en]) => $(sel).textContent = bn ? t : en);
  speed.textContent = bn ? "গতি " : speedEn;
  $("#font").textContent = serif ? (bn ? "সান্স ফন্ট" : "Sans font") : (bn ? "সেরিফ ফন্ট" : "Serif font");
  document.title = $("h1").textContent;
  bar.querySelectorAll("[data-l]").forEach(b => b.setAttribute("aria-pressed", b.dataset.l === lang));
  $("#play").textContent = playing ? "Pause" : "Play";
  localize();
}
const store = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
bar.addEventListener("click", e => {
  const l = e.target.dataset.l;
  if (l) { lang = l; store("cube-lang", l); }
  else if (e.target.id === "font") { serif = !serif; store("cube-font", serif ? "serif" : "sans"); }
  else return;
  refresh();
});
try { lang = localStorage.getItem("cube-lang") || "en"; serif = localStorage.getItem("cube-font") === "serif"; } catch {}
refresh();
