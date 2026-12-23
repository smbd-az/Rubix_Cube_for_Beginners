// Course layout: units, mastery marks, lesson outline and "Up next", organised like an online course.
(() => {
const T = (en, bn) => `<span class="ui has-bn"><span class="en">${en}</span><span class="bn">${bn}</span></span>`;
const make = (tag, cls, html, parent) => { const el = document.createElement(tag); el.className = cls; el.innerHTML = html || ""; parent?.append(el); return el; };
const button = (parent, cls, html, run) => { const b = make("button", cls, html, parent); b.type = "button"; b.onclick = run; return b; };
const sections = [...guide.querySelectorAll(":scope > section")], links = [...toc.children];
const UNITS = [["Unit 1: Know your cube", "ইউনিট ১: Cube চিনুন", "#1f5fd0", 0, 3], ["Unit 2: First layer", "ইউনিট ২: প্রথম layer", "#5b6b86", 3, 5], ["Unit 3: Middle layer", "ইউনিট ৩: মাঝের layer", "#12805c", 5, 6],
  ["Unit 4: Last layer", "ইউনিট ৪: শেষ layer", "#a56a00", 6, 10], ["Extras", "বাড়তি", "#7040b8", 10, sections.length]];
const num = n => n.toLocaleString("bn-BD");
const name = k => `<span class="has-bn">${sections[k].querySelector(":scope > h2").innerHTML}</span>`;
const go = k => { showTab(sections[k]); scrollTo(0, 0); };
const map = make("div", "coursemap");
UNITS.forEach(([en, bn, colour, a, z]) => {
  links[a].before(make("div", "unit", T(en, bn)));
  const box = make("div", "mapunit", `<strong>${T(en, bn)}</strong>`, map); box.style.setProperty("--u", colour);
  for (let k = a; k < z; k++) {
    links[k].style.setProperty("--u", colour); sections[k].style.setProperty("--u", colour);
    if (k) button(box, "", `<i data-k="${k}"></i>${name(k)}`, () => go(k));
  }
});
sections.forEach((s, k) => {
  const u = UNITS.find(x => k >= x[3] && k < x[4]), h2 = s.querySelector(":scope > h2"), heads = [...s.querySelectorAll(":scope > h3")];
  s.prepend(make("p", "crumb", T(`${u[0]}, lesson ${k + 1} of ${sections.length}`, `${u[1]}, পাঠ ${num(k + 1)}/${num(sections.length)}`)));
  if (heads.length > 2) {
    const box = make("nav", "outline", `<b>${T("In this lesson", "এই পাঠে যা আছে")}</b>`); h2.after(box);
    heads.forEach(h => button(box, "", `<span class="has-bn">${h.innerHTML}</span>`, () => h.scrollIntoView({ behavior:"smooth" })));
  }
  const check = s.querySelector(":scope > .check"); if (check) s.append(check); // learn, practise, then check
  if (k < sections.length - 1) button(s, "upnext", `<small>${T("Up next", "এরপর")}</small>${name(k + 1)}`, () => go(k + 1));
});
sections[0].querySelector(":scope > h2").after(map);
const total = make("div", "progress"); toc.prepend(total);
const rated = sections.map((s, k) => s.querySelector(":scope > .check") ? k : -1).filter(k => k >= 0);
const paint = () => {
  const n = rated.filter(k => links[k].dataset.s === "learned").length;
  total.innerHTML = `<b>${T("Course progress", "কোর্সের অগ্রগতি")}</b><small>${T(`${n} of ${rated.length} lessons learned`, `${num(rated.length)}টির মধ্যে ${num(n)}টি পাঠ শেখা`)}</small><progress max="${rated.length}" value="${n}"></progress>`;
  map.querySelectorAll("[data-k]").forEach(i => i.dataset.s = links[+i.dataset.k].dataset.s || "");
};
const plain = k => !rated.includes(k); links.forEach((a, k) => a.classList.toggle("plain", plain(k))); map.querySelectorAll("[data-k]").forEach(i => i.classList.toggle("plain", plain(+i.dataset.k)));
new MutationObserver(paint).observe(toc, { attributes:true, subtree:true, attributeFilter:["data-s"] }); paint();
const ICON = ['<path d="M8 5l11 7-11 7z"/>', '<path d="M5 20V11M12 20V4M19 20v-6"/>', '<path d="M4 5h6a2 2 0 012 2v13a2 2 0 00-2-2H4zM20 5h-6a2 2 0 00-2 2v13a2 2 0 012-2h6z"/>',
  '<path d="M20 14A8 8 0 1110 4a7 7 0 0010 10z"/>', '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>'];
document.querySelectorAll(".dock i").forEach((el, k) => el.innerHTML = `<svg viewBox="0 0 24 24">${ICON[k]}</svg>`);
const wrap = make("div", "course"); toc.before(wrap); wrap.append(toc, document.querySelector("main"));
})();
