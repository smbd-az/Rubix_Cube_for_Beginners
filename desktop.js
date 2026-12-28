// A phone set to "Desktop site" pretends to be a wide screen. Give it back the phone layout, at a readable size.
(() => {
const coarse = matchMedia("(pointer:coarse)"), styles = new Map(), medias = new Map();
function apply() {
  styles.forEach((text, rule) => rule.style.cssText = text); medias.forEach((text, rule) => rule.media.mediaText = text); styles.clear(); medias.clear();
  const root = document.documentElement; root.style.zoom = "";
  const short = Math.min(screen.width, screen.height), land = innerWidth > innerHeight, width = land ? Math.max(screen.width, screen.height) : short, k = innerWidth / width;
  if (!coarse.matches || short > 600 || k < 1.25) return;
  root.style.zoom = k;
  const probe = document.body.appendChild(document.createElement("div")); probe.style.width = "100vw";
  const zoomsUnits = probe.getBoundingClientRect().width > innerWidth * 1.2; probe.remove(); // some browsers enlarge screen units too
  const units = css => css.replace(/(-?\d*\.?\d+)(dvh|dvw|vmin|vh|vw)\b/g, (_, n, u) => `calc(${n}${u} / ${k.toFixed(3)})`);
  const walk = rules => [...rules].forEach(rule => {
    if (rule.media) { const text = rule.media.mediaText;
      if (/width|height|orientation/.test(text)) { const fits = [...text.matchAll(/(max|min)-(width|height):\s*(\d+)px/g)].every(([, m, side, v]) => { const x = side === "width" ? width : innerHeight / k; return m === "max" ? x <= v : x >= v; }) && (!/landscape/.test(text) || land);
        medias.set(rule, text); rule.media.mediaText = fits ? "all" : "not all"; }
      walk(rule.cssRules); }
    else if (rule.style && zoomsUnits && /\d(dv|v)(w|h|min)/.test(rule.style.cssText)) { styles.set(rule, rule.style.cssText); rule.style.cssText = units(rule.style.cssText); }
    else if (rule.cssRules) walk(rule.cssRules);
  });
  [...document.styleSheets].forEach(sheet => { try { walk(sheet.cssRules); } catch {} });
}
let last = "";
const check = () => { const size = innerWidth + "x" + (innerWidth > innerHeight); if (size !== last) { last = size; apply(); dispatchEvent(new Event("phonefit")); } };
check(); addEventListener("resize", check);
})();
