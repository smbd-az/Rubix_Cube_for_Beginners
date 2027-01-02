// One lesson per tab, compact top bar, settings, side cheatsheet, hidden advanced section.
(() => {
const T = (en, bn) => `<span class="ui has-bn"><span class="en">${en}</span><span class="bn">${bn}</span></span>`;
const make = (tag, cls, html, parent) => { const el = document.createElement(tag); el.className = cls; el.innerHTML = html || ""; parent?.append(el); return el; };
const sections = [...guide.querySelectorAll(":scope > section")], tabs = [...toc.children];

// Physical fixes are for advanced users only: tuck them away at the very end
const last = document.getElementById("s11"), adv = make("details", "adv", `<summary>${T("Advanced only (not for beginners): a cube that cannot be solved","শুধু অভিজ্ঞদের জন্য: যে cube সমাধান হয় না")}</summary>`, last);
const kids = [...last.children], from = kids.findIndex(e => e.tagName === "H3" && /Impossible cube/.test(e.textContent));
const hide = [...guide.querySelectorAll("section > p")].filter(e => /physically twisted or flipped|flipped-piece|1 or 3 yellow edges|Trap 4|[Tt]wisted corner at the very/.test(e.textContent));
[...hide, ...(from < 0 ? [] : kids.slice(from).filter(e => e !== adv && !e.classList.contains("check")))].forEach(e => adv.append(e));

// Tabs with Back and Next
const pager = make("div", "pager"); guide.after(pager);
const back = make("button", "", T("← Back","← আগের পাঠ"), pager), count = make("span", "", "", pager), next = make("button", "main", T("Next lesson →","পরের পাঠ →"), pager);
let cur = 0;
function show(k, jump = true) {
  cur = Math.max(0, Math.min(sections.length - 1, k));
  sections.forEach((s, j) => s.hidden = j !== cur);
  tabs.forEach((a, j) => a.setAttribute("aria-current", j === cur));
  $(".hero").hidden = cur !== 0;
  back.disabled = !cur; next.disabled = cur === sections.length - 1;
  count.textContent = `${cur + 1} / ${sections.length}`;
  const t = tabs[cur]; toc.scrollTo?.({ left: t.offsetLeft - Math.max(12, (toc.clientWidth - t.clientWidth) / 2), behavior: "smooth" }); // keep the current tab in view
  try { localStorage.setItem("cube-tab", cur); } catch {}
  if (jump) window.scrollTo(0, 0);
}
window.showTab = s => show(sections.indexOf(s), false);
window.addTab = (s, a, at = sections.length) => { sections.splice(at, 0, s); tabs.splice(at, 0, a); if (at < sections.length - 1 || saved === sections.length - 1) show(saved || 0, false); };
tabs.forEach(a => a.onclick = e => { e.preventDefault(); show(tabs.indexOf(a)); });
back.onclick = () => show(cur - 1); next.onclick = () => show(cur + 1);
$(".hero .main").onclick = () => show(1);
[$(".logo"), $("h1")].forEach(el => { el.style.cursor = "pointer"; el.onclick = () => show(0); });
let saved = 0; try { saved = +localStorage.getItem("cube-tab") || 0; } catch {}
show(saved, false);

// Top bar: tools, day/night, settings
const header = $("header"), bar = $(".switch"), dock = $(".dock"), icons = ["▶", "📊", "📖"];
[...dock.children].forEach((b, k) => b.innerHTML = `<i>${icons[k]}</i><small>${k === 0 ? T("Practice","অনুশীলন") : k === 1 ? T("Progress","অগ্রগতি") : T("Cheatsheet","চিটশীট")}</small>`);
header.append(dock);
const night = make("button", "", "<i>🌓</i><small>" + T("Day / Night","দিন / রাত") + "</small>", dock);
night.onclick = () => $(`.swatches [title="${["midnight","forest","plum","graphite"].includes(document.body.dataset.theme) ? "Ivory" : "Midnight"}"]`).click();
const panel = make("div", "settings", "", header); panel.hidden = true;
const group = (title, ...els) => make("div", "row2", "", make("div", "", `<small>${title}</small>`, panel)).append(...els);
group(T("Language", "ভাষা"), ...bar.querySelectorAll("[data-l]"));
group(T("Font", "ফন্ট"), $("#font"));
group(T("Colour theme", "রঙের থিম"), $(".swatches"));
// How the cube marks the pieces to watch
const styles = make("div", "hlpick"), picks = [["loop", "Red-green colour loop"], ["loopfade", "Red-green edge loop"], ["ripple", "Red-green ripple"], ["aura", "Red-green outer aura"], ["corners", "Red-green focus corners"], ["fade", "Red-green edge fade"], ["rim", "Soft rim"], ["dot", "Centre dot"], ["frame", "Still frame"], ["classic", "Red-green glow with outline"]].map(([k, label]) => { const b = make("button", "hlb", `<i class="ring"></i>`, styles); b.type = "button"; b.dataset.hl = k; b.title = label; b.setAttribute("aria-label", label); b.onclick = () => { useStyle(k); try { localStorage.setItem("cube-hl3", k); } catch {} }; return b; });
function useStyle(k) { if (!picks.some(b => b.dataset.hl === k)) k = "loop"; document.body.dataset.hl = k; picks.forEach(b => b.setAttribute("aria-pressed", b.dataset.hl === k)); }
let style = "loop"; try { style = localStorage.getItem("cube-hl3") || style; } catch {}
useStyle(style);
group(T("Highlight style", "হাইলাইট style"), styles);
bar.hidden = true;
make("button", "", "<i>⚙</i><small>" + T("Settings","সেটিংস") + "</small>", dock).onclick = () => panel.hidden = !panel.hidden;

// The cheatsheet sits beside the lesson instead of covering it
const cheat = $(".cheat");
new MutationObserver(() => document.body.classList.toggle("cheat-open", !cheat.hidden)).observe(cheat, { attributes:true });
document.addEventListener("click", e => { if (!cheat.hidden && !e.target.closest(".cheat, .dock, .stage")) cheat.hidden = true; });
document.addEventListener("click", e => {
  if (!panel.hidden && !e.target.closest(".settings, .dock")) panel.hidden = true;
  if (adv.open && !e.target.closest(".adv")) adv.open = false;
});
let lastY = 0;
addEventListener("scroll", () => { header.classList.toggle("tuck", scrollY > lastY && scrollY > 140 && panel.hidden); lastY = scrollY; }, { passive:true });
})();
