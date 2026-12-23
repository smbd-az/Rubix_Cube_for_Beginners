// Short computer solution (two-phase search). Uses the same move definitions as the rest of the site.
(() => {
const C = typeof window !== "undefined" ? window.CubeSolver : require("./solver.js");
const N = { U:[0,-1,0], D:[0,1,0], F:[0,0,1], B:[0,0,-1], R:[1,0,0], L:[-1,0,0] };
const CN = ["URF","UFL","ULB","UBR","DFR","DLF","DBL","DRB"], EN = ["UR","UF","UL","UB","DR","DF","DL","DB","FR","FL","BL","BR"];
const read = (st, name) => { const ns = [...name].map(x => N[x]), p = ns.reduce((a, b) => a.map((v, j) => v + b[j])); return ns.map(n => st[C.IDX[C.K(p, n)]]); };
const key = a => [...a].sort().join(""), num = a => a.reduce((t, v) => t * 12 + v, 0), face = m => "URFDLB".indexOf(m[0]);
const cubie = st => { const c = [], o = [], e = [], f = [];
  CN.forEach((n, i) => { const l = read(st, n); c[i] = CN.findIndex(x => key(x) === key(l)); o[i] = l.findIndex(v => v === "U" || v === "D"); });
  EN.forEach((n, i) => { const l = read(st, n); e[i] = EN.findIndex(x => key(x) === key(l)); f[i] = l[0] === EN[e[i]][0] ? 0 : 1; });
  return { c, o, e, f }; };
const mul = (a, m) => ({ c:m.c.map(i => a.c[i]), o:m.c.map((i, k) => (a.o[i] + m.o[k]) % 3), e:m.e.map(i => a.e[i]), f:m.e.map((i, k) => a.f[i] ^ m.f[k]) });
let T;
function init() {
  const all = [..."URFDLB"].flatMap(f => ["", "2", "'"].map(p => f + p)), two = all.filter(m => "UD".includes(m[0]) || m.endsWith("2"));
  const cubes = Object.fromEntries(all.map(m => [m, cubie(C.run(C.solvedLabels(), m))])), one = cubie(C.solvedLabels());
  const table = (coord, moves) => { const id = new Map([[coord(one), 0]]), reps = [one], t = [];
    for (let i = 0; i < reps.length; i++) t.push(moves.map(m => { const x = mul(reps[i], cubes[m]), k = coord(x); let j = id.get(k); if (j === undefined) { j = reps.length; id.set(k, j); reps.push(x); } return j; }));
    return { id, t }; };
  const prune = (A, B) => { const n = B.t.length, d = new Int8Array(A.t.length * n).fill(-1); d[0] = 0;
    for (let front = [0], depth = 1; front.length; depth++) { const next = []; for (const x of front) { const a = A.t[x / n | 0], b = B.t[x % n]; for (let m = 0; m < a.length; m++) { const y = a[m] * n + b[m]; if (d[y] < 0) { d[y] = depth; next.push(y); } } } front = next; }
    return d; };
  const coords = { tw:x => num(x.o), fl:x => num(x.f), sl:x => x.e.reduce((t, v) => t * 2 + (v > 7), 0), cp:x => num(x.c), ep:x => num(x.e.slice(0, 8)), sp:x => num(x.e.slice(8)) };
  const r = { all, two, cubes, coords };
  for (const k in coords) r[k] = table(coords[k], ["tw", "fl", "sl"].includes(k) ? all : two);
  return Object.assign(r, { ptw:prune(r.tw, r.sl), pfl:prune(r.fl, r.sl), pc:prune(r.cp, r.sp), pe:prune(r.ep, r.sp) });
}
function solveShort(labels, ms = 1500) {
  T ||= init();
  const start = cubie(labels), until = Date.now() + ms, path = [], id = (k, x) => T[k].id.get(T.coords[k](x));
  let best = null;
  const two = (a, b, s, left, last, out) => { if (!left) return !a && !b && !s;
    for (let m = 0; m < 10; m++) { const f = face(T.two[m]); if (f === last || last === f + 3) continue;
      const a2 = T.cp.t[a][m], b2 = T.ep.t[b][m], s2 = T.sp.t[s][m]; if (Math.max(T.pc[a2*24 + s2], T.pe[b2*24 + s2]) >= left) continue;
      out.push(T.two[m]); if (two(a2, b2, s2, left - 1, f, out)) return true; out.pop(); }
    return false; };
  const finish = () => { const x = path.reduce((c, m) => mul(c, T.cubes[m]), start), a = id("cp", x), b = id("ep", x), s = id("sp", x);
    const last = path.length ? face(path[path.length - 1]) : -9, max = Math.min(12, (best ? best.length : 40) - path.length - 1);
    for (let n = Math.max(T.pc[a*24 + s], T.pe[b*24 + s]); n <= max; n++) { const out = []; if (two(a, b, s, n, last, out)) { best = path.concat(out); return; } } };
  const one = (t, f0, s, left, last) => {
    if (best && Date.now() > until) return true;
    if (!left) { if (!t && !f0 && !s && !(path.length && T.two.includes(path[path.length - 1]))) finish(); return false; }
    for (let m = 0; m < 18; m++) { const f = face(T.all[m]); if (f === last || last === f + 3) continue;
      const t2 = T.tw.t[t][m], f2 = T.fl.t[f0][m], s2 = T.sl.t[s][m]; if (Math.max(T.ptw[t2*495 + s2], T.pfl[f2*495 + s2]) >= left) continue;
      path.push(T.all[m]); const stop = one(t2, f2, s2, left - 1, f); path.pop(); if (stop) return true; }
    return false; };
  const t = id("tw", start), f = id("fl", start), s = id("sl", start);
  for (let n = 0; n <= 20 && !one(t, f, s, n, -9); n++) if (best && (Date.now() > until || n >= best.length)) break;
  return best;
}
if (typeof window !== "undefined") window.CubeShort = solveShort; else module.exports = solveShort;
})();
