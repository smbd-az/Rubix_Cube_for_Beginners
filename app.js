const $ = s => document.querySelector(s), cube = $("#cube"), S = 62;
const AXIS = { R:[1,0,0], L:[-1,0,0], U:[0,-1,0], D:[0,1,0], F:[0,0,1], B:[0,0,-1], y:[0,-1,0], x:[1,0,0], z:[0,0,1], M:[-1,0,0], E:[0,1,0], S:[0,0,1] };
// Which pieces a move turns: one face layer, a middle slice, two layers (lower case) or the whole cube (x y z)
function inMove(m, s, a) {
  const c = m[0], w = dot(s.p, a);
  if ("xyz".includes(c)) return true;
  if ("MES".includes(c)) return w === 0;
  return c === c.toLowerCase() ? w >= 0 : w === 1;
}
const FACE = { "1,0,0":"rotateY(90deg)", "-1,0,0":"rotateY(-90deg)", "0,-1,0":"rotateX(90deg)", "0,1,0":"rotateX(-90deg)", "0,0,1":"", "0,0,-1":"rotateY(180deg)" };
const COLOR = { R:"#cf2f38", L:"#f07d16", U:"#d9a900", D:"#8b93a3", F:"#1f5fd0", B:"#159a55", y:"#8251c4" };
let stickers = [], arrow, moves = [], i = 0, current = 0, playing = false, busy = false, timer;

const dot = (a,b) => a[0]*b[0] + a[1]*b[1] + a[2]*b[2];
const cross = (a,b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
const info = m => ({ a: AXIS["xyz".includes(m[0]) ? m[0] : m[0].toUpperCase()], deg: m.includes("2") ? 180 : m.includes("'") ? -90 : 90 });
const rotate = (v,a,d) => {
  const t = d*Math.PI/180, c = Math.round(Math.cos(t)), s = Math.round(Math.sin(t)), k = cross(a,v), q = dot(a,v);
  return v.map((x,j) => x*c + k[j]*s + a[j]*q*(1-c));
};
const base = s => `translate3d(${s.p.map((x,j) => (x + s.n[j]*.5)*S + "px")}) ${FACE[s.n]}`;

let under = false;
function build(whiteTop) {
  under = !!whiteTop;
  cube.innerHTML = ""; stickers = [];
  const white = "#f4f5f2", yellow = "#f7c81b", red = "#cf2f38", orange = "#f07d16";
  const colors = { "0,-1,0": whiteTop ? white : yellow, "0,1,0": whiteTop ? yellow : white,
    "1,0,0": whiteTop ? orange : red, "-1,0,0": whiteTop ? red : orange, "0,0,1":"#1f5fd0", "0,0,-1":"#159a55" };
  for (const x of [-1,0,1]) for (const y of [-1,0,1]) for (const z of [-1,0,1])
    for (const n of Object.values(AXIS).slice(0,6)) {
      const p = [x,y,z];
      if (dot(p,n) !== 1) continue;
      const el = document.createElement("i"), s = { p, n, el };
      el.style.background = colors[n];
      el.style.transform = base(s);
      cube.append(el); stickers.push(s);
    }
  arrow = document.createElement("b"); cube.append(arrow);
}

function draw() {
  const m = moves[i];
  $("#moves").innerHTML = moves.map((x,j) => `<span class="m${j===i?" on":""}" style="--face:${COLOR[x[0]]}">${x}</span>`).join("");
  $("#play").textContent = playing ? "Pause" : "Play";
  // Tilt the view so the turning face can be seen; blue stays in front.
  cube.style.transform = `rotateX(${under || (m && m[0]==="D") ? 28 : -28}deg) rotateY(${m && m[0]==="L" ? 35 : -35}deg)`;
  arrow.hidden = !m;
  if (!m) { $("#now").textContent = "Sequence complete"; return; }
  const { a, deg } = info(m), sign = Math.sign(deg), whole = m[0]==="y";
  const d = cross(a, [a[0], a[1], 1]).map(v => v*sign);
  const x = whole ? 0 : a[0]*S, y = whole ? 0 : a[1]*S;
  let angle = Math.atan2(d[1], d[0])*180/Math.PI, path = "M8 58Q46 36 88 50M66 30L90 50 68 70", mirror = 1, words;
  if (m[0]==="F") {
    angle = 0; mirror = sign;
    path = "M22 72C0 38 24 12 50 12S100 38 78 72M76 48L77 74 99 63";
    words = sign > 0 ? "Front face turns clockwise" : "Front face turns counter-clockwise";
  } else {
    const way = Math.abs(d[0]) ? (d[0] > 0 ? "right" : "left") : (d[1] > 0 ? "down" : "up");
    const part = { R:"Right layer", L:"Left layer", U:"Top layer", D:"Bottom layer", y:"Whole cube" }[m[0]];
    words = `${part} moves ${way}${whole ? "" : " (seen from the front)"}`;
  }
  if (Math.abs(deg)===180) words += ", twice";
  $("#now").textContent = `${m}: ${words}`;
  if (m[0]==="B") words = `Back layer: the top-back edge moves ${sign > 0 ? "left" : "right"} (seen from the front)`;
  $("#now").textContent = `${m}: ${words}`;
  arrow.innerHTML = `<svg viewBox="0 0 100 100"><path d="${path}"/></svg>`;
  arrow.style.transform = `translate3d(${x}px,${y}px,${1.5*S+4}px) rotate(${angle}deg) scaleX(${mirror})`;
  if (m[0]==="B") arrow.style.transform = `translate3d(0px,${-1.5*S-4}px,${-S}px) rotateX(90deg) rotate(${sign > 0 ? 180 : 0}deg)`;
}

function turn(m, back, done) {
  const { a, deg } = info(m), d = back ? -deg : deg, T = 750 / $("#speed").value, start = performance.now();
  const layer = stickers.filter(s => inMove(m, s, a));
  busy = true;
  requestAnimationFrame(function frame(now) {
    const k = Math.min(1, Math.max(0, (now-start)/T)), e = k*k*(3-2*k);
    layer.forEach(s => s.el.style.transform = `rotate3d(${a},${d*e}deg) ${base(s)}`);
    if (k < 1) return requestAnimationFrame(frame);
    layer.forEach(s => { s.p = rotate(s.p,a,d); s.n = rotate(s.n,a,d); s.el.style.transform = base(s); });
    busy = false; done();
  });
}

function pause() { playing = false; clearTimeout(timer); draw(); }
function next() {
  if (busy || i >= moves.length) return;
  turn(moves[i], false, () => {
    i++;
    if (i >= moves.length) playing = false;
    draw();
    if (playing) timer = setTimeout(next, 450 / $("#speed").value);
  });
}
function prev() {
  if (busy || i === 0) return;
  pause();
  turn(moves[i-1], true, () => { i--; draw(); });
}
function apply(m, d) {
  const a = info(m).a;
  stickers.filter(s => inMove(m, s, a)).forEach(s => { s.p = rotate(s.p,a,d); s.n = rotate(s.n,a,d); s.el.style.transform = base(s); });
}
const expand = t => { const [x,n] = t.trim().split(/ x(?=\d)/); return Array(+n || 1).fill(x).join(" ").split(" "); };
// Formulas start from the case they solve (the sequence undone), so playing them ends solved.
function load(alg, setup, white) {
  if (busy) return;
  clearTimeout(timer); playing = false; i = 0; current = [alg, setup, white];
  moves = expand(alg); build(white);
  if (moves.length > 1) {
    const s = expand(setup || alg);
    s.filter(m => m[0]==="y").forEach(m => apply(m, info(m).deg));
    s.reverse().forEach(m => apply(m, -info(m).deg));
  }
  draw();
}
function toggle() {
  if (playing) return pause();
  if (busy) return;
  if (i >= moves.length) load(...current);
  playing = true; draw(); next();
}

$("#play").onclick = toggle;
$("#next").onclick = () => { pause(); next(); };
$("#prev").onclick = prev;
$("#reset").onclick = () => load(...current);
document.addEventListener("keydown", e => {
  if (e.target.matches("input,button") && e.key === " ") return;
  if (e.target.matches("input")) return;
  if (e.key === "ArrowRight") { pause(); next(); }
  else if (e.key === "ArrowLeft") prev();
  else if (e.key === " ") { e.preventDefault(); toggle(); }
});

const THEMES = ["ivory","midnight","forest"];
try { document.body.dataset.theme = localStorage.getItem("cube-theme") || "ivory"; } catch {}
$("#theme").onclick = () => {
  const t = THEMES[(THEMES.indexOf(document.body.dataset.theme || "ivory") + 1) % THEMES.length];
  document.body.dataset.theme = t;
  try { localStorage.setItem("cube-theme", t); } catch {}
};

// Build the guide page from data.js
const guide = $("#guide"), toc = $("#toc"), stage = $(".stage");
const bold = t => t.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
const chip = m => `<span class="m" style="--face:${COLOR[m[0]]}">${m}</span>`;
let box;
function add(tag, cls, html, parent = box) {
  const el = document.createElement(tag); el.className = cls; el.innerHTML = html; parent.append(el); return el;
}
function action(parent, cls, html, run) {
  const b = add("button", cls, html, parent);
  b.onclick = () => {
    if (busy) return;
    document.querySelectorAll("#guide button.on").forEach(x => x.classList.remove("on"));
    b.classList.add("on"); run(); stage.classList.add("open");
  };
}
function highlight(count, name) {
  clearTimeout(timer); playing = false; i = 0; moves = []; build(); draw();
  stickers.forEach(s => { if (s.p.reduce((t,v) => t + Math.abs(v), 0) !== count) s.el.style.background = "#3a3f4b"; });
  $("#now").textContent = `${name} are shown in colour`;
}
GUIDE.trim().split("\n").forEach(line => {
  const rest = line.slice(line.indexOf(" ") + 1);
  if (line.startsWith("## ")) {
    box = add("section", "", `<h2>${rest}</h2>`, guide); box.id = "s" + guide.children.length;
    toc.insertAdjacentHTML("beforeend", `<a href="#${box.id}">${rest}</a>`);
  } else if (line === "@turns") {
    const row = add("div", "grid", "");
    "U U' D D' R R' L L' F F' B B' U2 R2 F2".split(" ").forEach(m => action(row, "", chip(m), () => load(m)));
  } else if (line === "@pieces") {
    const row = add("div", "grid", "");
    [[1,"Centres"],[2,"Edges"],[3,"Corners"]].forEach(([n,name]) => action(row, "", `Show ${name.toLowerCase()}`, () => highlight(n, name)));
  } else if (line.startsWith("=")) {
    const [alg, setup] = rest.split("|").map(t => t.trim()), [seq, n] = alg.split(/ x(?=\d)/);
    action(box, "formula", `<span class="seq">${seq.split(" ").map(chip).join("")}${n ? ` × ${n}` : ""}</span><span class="go">Show on cube</span>`, () => load(alg, setup, line.startsWith("=w")));
  } else if (line.startsWith("### ")) add("h3", "", rest);
  else if (line.startsWith("- ")) add("p", "li", bold(rest));
  else if (line.startsWith("! ")) add("p", "warn", bold(rest));
  else if (line.startsWith("+ ")) add("p", "fix", bold(rest));
  else add("p", "", bold(line));
});
$("#close").onclick = () => stage.classList.remove("open");
load("R");
