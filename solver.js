// Solves a cube with the same seven steps taught in this guide. Works on 54 colour labels (U R F D L B order is not needed:
// each sticker is addressed by its position and the direction it faces, the same way as the 3D cube).
(() => {
const CN = { U:"yellow", D:"white", R:"red", F:"blue", B:"green", L:"orange" };
const AX = { R:[1,0,0], L:[-1,0,0], U:[0,-1,0], D:[0,1,0], F:[0,0,1], B:[0,0,-1], y:[0,-1,0] };
const FACEN = { U:[0,-1,0], D:[0,1,0], F:[0,0,1], B:[0,0,-1], R:[1,0,0], L:[-1,0,0] }, NORMALS = Object.values(FACEN);
const dot = (a, b) => a[0]*b[0] + a[1]*b[1] + a[2]*b[2];
const cross = (a, b) => [a[1]*b[2] - a[2]*b[1], a[2]*b[0] - a[0]*b[2], a[0]*b[1] - a[1]*b[0]];
const rot = (v, a, deg) => { const t = deg * Math.PI / 180, c = Math.round(Math.cos(t)), s = Math.round(Math.sin(t)), k = cross(a, v), q = dot(a, v); return v.map((x, j) => x*c + k[j]*s + a[j]*q*(1 - c) + 0); };
const K = (p, n) => p.join() + "|" + n.join(), same = (a, b) => a.join() === b.join();
const S = [], IDX = {};
for (const x of [-1,0,1]) for (const y of [-1,0,1]) for (const z of [-1,0,1]) for (const n of NORMALS) if (dot([x,y,z], n) === 1) { IDX[K([x,y,z], n)] = S.length; S.push([[x,y,z], n]); }
const TO = {}, to = m => TO[m] ||= S.map(([p, n]) => { const a = AX[m[0]], d = m.endsWith("2") ? 180 : m.endsWith("'") ? -90 : 90, inL = m[0] === "y" || dot(p, a) === 1; return IDX[K(inL ? rot(p, a, d) : p, inL ? rot(n, a, d) : n)]; });
const run = (arr, seq) => { for (const m of seq.split(" ")) { if (!m) continue; const t = to(m), nx = arr.slice(); for (let i = 0; i < 54; i++) nx[t[i]] = arr[i]; arr = nx; } return arr; };
const inv = s => s.split(" ").reverse().map(m => m.endsWith("2") ? m : m.endsWith("'") ? m.slice(0, -1) : m + "'").join(" ");
const POS = S.map(s => s[0]).filter((p, i, all) => all.findIndex(q => same(p, q)) === i).filter(p => { const c = p.filter(Boolean).length; return c >= 2; });
const solvedLabels = () => S.map(([, n]) => Object.keys(FACEN).find(l => same(FACEN[l], n)));
const isSolved = arr => NORMALS.every(n => { const l = new Set(S.map((s, i) => same(s[1], n) ? arr[i] : null).filter(Boolean)); return l.size === 1; });

function tidy(list) { // U U' cancels out, U U becomes U2
  const out = [], amount = m => m.endsWith("2") ? 2 : m.endsWith("'") ? 3 : 1;
  for (const [m, k] of list) { const last = out[out.length - 1];
    if (last && last[0][0] === m[0]) { out.pop(); const t = (amount(last[0]) + amount(m)) % 4; if (t) out.push([m[0] + ["", "", "2", "'"][t], k]); } else out.push([m, k]); }
  return out;
}
function solve(labels) {
  let st = labels.slice(), cur = null; const out = [];
  const lab = (p, n, a = st) => a[IDX[K(p, n)]];
  const play = seq => { st = run(st, seq); cur.moves.push(...seq.split(" ")); };
  const chunk = (step, en, bn) => { cur = { step, title: [en, bn], moves: [], from: st.slice() }; out.push(cur); };
  const cen = l => NORMALS.find(n => lab(n, n) === l);
  const norms = p => NORMALS.filter(n => dot(n, p) === 1);
  const at = (p, a = st) => norms(p).map(n => [n, lab(p, n, a)]);
  const solvedPiece = (p, a = st) => at(p, a).every(([n, l]) => l === lab(n, n, a));
  const find = (ls, a = st) => POS.find(p => { const c = at(p, a).map(x => x[1]); return c.length === ls.length && [...c].sort().join() === [...ls].sort().join(); });
  const slot = ls => ls.map(cen).reduce((a, b) => a.map((v, j) => v + b[j]));
  const pick = (opts, ok) => { for (const o of opts) if (ok(run(st, o), o)) return o; return null; };
  const U4 = ["", "U", "U2", "U'"], Y4 = ["", "y", "y2", "y'"], yTurns = k => Y4[k];
  const UN = [0,-1,0], Y = lab(UN, UN);
  const TOPE = [[0,-1,1], [1,-1,0], [0,-1,-1], [-1,-1,0]], TOPC = [[1,-1,1], [-1,-1,1], [-1,-1,-1], [1,-1,-1]];
  const sideN = p => NORMALS.find(n => n[1] === 0 && dot(n, p) === 1);
  const sides = ["R", "F", "L", "B"];

  // Step 1: white cross (plain turns, searched move by move so earlier edges stay put)
  const MV = ["U","U'","U2","F","F'","F2","R","R'","R2","L","L'","L2","B","B'","B2"], goals = [];
  for (const X of ["F", "R", "B", "L"]) {
    const p = cen("D").map((v, j) => v + cen(X)[j]); goals.push([IDX[K(p, cen("D"))], "D"], [IDX[K(p, cen(X))], X]);
    if (goals.slice(-2).every(([i, l]) => st[i] === l)) continue;
    chunk(1, `Place the white-${CN[X]} edge`, `White-${CN[X]} edge বসান`);
    const path = [], dfs = (arr, d, last) => { if (goals.every(([i, l]) => arr[i] === l)) return true; if (!d) return false; for (const m of MV) { if (m[0] === last) continue; path.push(m); if (dfs(run(arr, m), d - 1, m[0])) return true; path.pop(); } return false; };
    let ok = false; for (let d = 1; d <= 7 && !ok; d++) { path.length = 0; ok = dfs(st, d, ""); }
    if (!ok) throw new Error("cross"); play(path.join(" "));
  }
  // Step 2: turn the whole cube so the slot is front-right, then use only the taught formulas
  const SEXY = "R U R' U'", toFR = pos => { let p = pos, r = 0; while (!(p[0] === 1 && p[2] === 1) && r < 4) { p = rot(p, AX.y, 90); r++; } if (r) play(yTurns(r)); };
  for (const [a, b] of [["R","F"], ["F","L"], ["L","B"], ["B","R"]]) {
    const ls = ["D", a, b]; if (solvedPiece(slot(ls))) continue;
    if (find(ls)[1] === 1) { chunk(2, `Lift the white-${CN[a]}-${CN[b]} corner out of the bottom layer`, `White-${CN[a]}-${CN[b]} corner নিচের layer থেকে তুলুন`); toFR(find(ls)); play(SEXY); }
    chunk(2, `Place the white-${CN[a]}-${CN[b]} corner`, `White-${CN[a]}-${CN[b]} corner বসান`);
    toFR(slot(ls));
    const u = pick(U4, s => String(find(ls, s)) === "1,-1,1"); if (u) play(u);
    const o = pick([SEXY, "U R U' R'", `${SEXY} ${SEXY} ${SEXY}`], s => solvedPiece([1,1,1], s)); if (!o) throw new Error("corner"); play(o);
  }
  // Step 3: middle edges with the two insertion formulas
  const F3A = "U R U R' U' y L' U' L U", F3B = "U' L' U' L U y' R U R' U'";
  for (const [a, b] of [["R","F"], ["F","L"], ["L","B"], ["B","R"]]) {
    for (let g = 0; g < 6; g++) {
      const e = find([a, b]); if (solvedPiece(e)) break;
      if (e[1] === 0) {
        let p = e, r = 0; while (!same(p, [1,0,1]) && r < 4) { p = rot(p, AX.y, 90); r++; }
        chunk(3, `Take the stuck ${CN[a]}-${CN[b]} edge out (same formula as 3A)`, `আটকে থাকা ${CN[a]}-${CN[b]} edge বের করুন (3A-এর একই formula)`);
        if (r) play(yTurns(r)); play(F3A); continue;
      }
      const [[sn, s], [, t]] = at(e).sort((x, y) => (y[0][1] === 0) - (x[0][1] === 0)).map(x => x);
      chunk(3, `Place the ${CN[a]}-${CN[b]} edge`, `${CN[a]}-${CN[b]} edge বসান`);
      const side = at(e).find(x => x[0][1] === 0), top = at(e).find(x => x[0][1] !== 0);
      let p = e, n = side[0], k = 0; while (!same(n, cen(side[1])) && k < 4) { p = rot(p, AX.U, 90); n = rot(n, AX.U, 90); k++; }
      if (k) play(["", "U", "U2", "U'"][k]);
      let r = 0, c = cen(side[1]); while (!same(c, [0,0,1]) && r < 4) { c = rot(c, AX.y, 90); r++; }
      if (r) play(yTurns(r));
      play(same(cen(top[1]), [1,0,0]) ? F3A : F3B);
    }
  }
  // Step 4: yellow cross
  const SAND = "F R U R' U' F'", SHORT = "F U R U' R' F'";
  for (let g = 0; g < 6; g++) {
    const on = (arr = st) => TOPE.map(p => lab(p, UN, arr) === Y), n = on().filter(Boolean).length; if (n === 4) break;
    chunk(4, "Make the yellow cross", "Yellow cross বানান");
    if (n === 0) { play(SAND); continue; }
    const oppo = on()[0] === on()[2];
    if (oppo) { const u = pick(U4, s => on(s)[1] && on(s)[3]); if (u) play(u); play(SAND); }
    else { const u = pick(U4, s => on(s)[2] && on(s)[3]); if (u) play(u); play(SHORT); }
  }
  // Step 5: line up the yellow edges with Sune
  const SUNE = "R U R' U R U2 R'", match = (arr = st) => TOPE.map(p => lab(p, sideN(p), arr) === lab(sideN(p), sideN(p), arr));
  for (let g = 0; g < 4; g++) {
    const full = pick(U4, s => match(s).every(Boolean)); if (full !== null) { if (full) { chunk(5, "Line up the yellow edges", "Yellow edge মেলান"); play(full); } break; }
    chunk(5, "Line up the yellow edges", "Yellow edge মেলান");
    let done = false;
    for (const u of U4) for (const r of Y4) { if (done) break; const m = match(run(st, `${u} ${r}`)); if (m.filter(Boolean).length === 2 && m[2] && m[1]) { if (u) play(u); if (r) play(r); play(SUNE); done = true; } }
    if (!done) play(SUNE);
  }
  // Step 6: move the yellow corners home
  const NIK = "U R U' L' U R' U' L", home = (p, arr = st) => { const x = at(p, arr).map(q => q[1]).sort().join(), y = norms(p).map(n => lab(n, n, arr)).sort().join(); return x === y; };
  for (let g = 0; g < 4; g++) {
    const hs = TOPC.filter(p => home(p)); if (hs.length === 4) break;
    chunk(6, "Move the yellow corners to their homes", "Yellow corner নিজের ঘরে আনুন");
    if (hs.length === 1) { let p = hs[0], r = 0; while (!same(p, [1,-1,1]) && r < 4) { p = rot(p, AX.y, 90); r++; } if (r) play(yTurns(r)); }
    play(NIK);
  }
  // Step 7: turn the last corners with the corner turner
  for (let g = 0; g < 12; g++) {
    const bad = TOPC.filter(p => lab(p, UN) !== Y);
    if (!bad.length) { const u = pick(U4, s => isSolved(s)); if (u) { chunk(7, "Turn the top layer to finish", "শেষে উপরের layer ঘুরিয়ে মেলান"); play(u); } break; }
    chunk(7, "Turn a corner the right way", "Corner সঠিকভাবে বসান");
    const u = pick(U4, s => lab([1,-1,1], UN, s) !== Y); if (u) play(u);
    play(lab([1,-1,1], [1,0,0]) === Y ? "R' D' R D R' D' R D" : "D' R' D R D' R' D R");
  }
  return out.map(c => ({ ...c, moves:tidy(c.moves.map(m => [m])).map(x => x[0]) })).filter(c => c.moves.length).map(c => ({ ...c, to: run(c.from, c.moves.join(" ")) })).concat([{ solved: isSolved(st) }]);
}
const U4a = ["", "U", "U2", "U'"];
const ALG = { sand:["Cross sandwich","F R U R' U' F'"], ell:["L-shape formula","F U R U' R' F'"], sune:["Sune","R U R' U R U2 R'"], anti:["Anti-Sune","R U2 R' U' R U' R'"], h:["H formula","R U R' U R U' R' U R U2 R'"], pi:["Pi formula","R U2 R2 U' R2 U' R2 U2 R"], t:["T swap","R U R' U' R' F R2 U' R' U' R U R' F'"], y:["Y swap","F R U' R' U' R U R' F' R U R' U' R' F R F'"], ua:["Ua edge cycle","R U' R U R U R U' R' U' R2"], ub:["Ub edge cycle","R2 U R U R' U' R' U' R' U R'"] };
// A faster last layer (2-look OLL and PLL), starting once the first two layers are done
function advanced(st) {
  const top = S.map((s, i) => s[1][1] === -1 ? i : -1).filter(i => i >= 0), edges = top.filter(i => S[i][0].filter(Boolean).length === 2);
  const corners = a => [[1,0,0], [-1,0,0], [0,0,1], [0,0,-1]].every(n => new Set(S.map((s, i) => s[0][1] === -1 && s[0].filter(Boolean).length === 3 && same(s[1], n) ? a[i] : null).filter(Boolean)).size === 1);
  const stages = [[a => edges.every(i => a[i] === "U"), ["sand", "ell"]], [a => top.every(i => a[i] === "U"), ["sune", "anti", "h", "pi"]], [corners, ["t", "y"]], [a => U4a.some(u => isSolved(run(a, u))), ["ua", "ub"]]];
  const out = [];
  for (let k = 0; k < 4; k++) {
    const [goal, names] = stages[k];
    const find = (a, d) => { if (goal(a)) return []; if (!d) return null; for (const u of U4a) for (const n of names) { const q = (u + " " + ALG[n][1]).trim(), r = find(run(a, q), d - 1); if (r) return [[n, q], ...r]; } return null; };
    let path = null; for (let d = 0; d <= 2 && !path; d++) path = find(st, d);
    if (!path) return null;
    path.forEach(([n, q]) => { out.push({ stage:k, name:ALG[n][0], moves:q.split(" "), from:st.slice() }); st = run(st, q); });
  }
  const u = U4a.find(v => isSolved(run(st, v))); if (u) out.push({ stage:3, name:"U", moves:[u], from:st.slice() });
  return out;
}
const api = { tidy, advanced, solve, solvedLabels, run, isSolved, S, IDX, K };
(typeof window !== "undefined" ? window : module.exports).CubeSolver = api;
if (typeof module !== "undefined") module.exports = api;
})();
