// Expert tab: choosing a faster method after the beginner method
(() => {
const T = (en, bn) => `<span class="ui has-bn"><span class="en">${en}</span><span class="bn">${bn}</span></span>`;
const STORY = {
  CFOP:[["The popular choice", "সবচেয়ে প্রচলিত"], ["Most lessons and cubers use it, so help is easy to find.", "বেশিরভাগ tutorial আর cuber এটি ব্যবহার করেন, তাই সাহায্য সহজে পাওয়া যায়।"]],
  Roux:[["Fewer moves, more thinking", "কম চাল, বেশি ভাবনা"], ["You build a block on each side first, then finish the top corners and the last edges.", "আগে দুই পাশে দুটি block গড়া হয়, তারপর উপরের corner আর বাকি edge দিয়ে শেষ।"]],
  ZZ:[["Plan first, flow later", "আগে পরিকল্পনা, পরে সাবলীলতা"], ["It starts by setting the direction of every edge, which makes the rest smoother.", "শুরুতেই সব edge-এর দিক ঠিক করে নেওয়া হয়, তাই বাকি ধাপগুলো সহজে চলে।"]],
  Petrus:[["Block by block", "block ধরে ধরে"], ["It grows one small block into two layers using very few moves.", "একটি ছোট block থেকে ধাপে ধাপে দুই layer গড়া হয়, খুব কম চালে।"]] };
const sec = document.createElement("section"); sec.id = "s14"; sec.hidden = true;
const row = c => `<tr style="--m:${c[0]}">${c.slice(1).map(x => `<td>${Array.isArray(x) ? T(...x) : x}</td>`).join("")}</tr>`;
const ul = items => `<ul>${items.map(x => `<li>${T(...x)}</li>`).join("")}</ul>`;
const card = (colour, name, plus, minus) => `<div class="mcard" style="--m:${colour}"><strong>${name}</strong><em>${T(...STORY[name][0])}</em><p>${T(...STORY[name][1])}</p><p>✓ ${T(...plus)}</p><p>✕ ${T(...minus)}</p></div>`;
sec.innerHTML = `<h2>${T("After the basics: choose a faster method", "মূল পদ্ধতির পর: দ্রুততর method বেছে নিন")}</h2>
<p class="fill">${T("For experienced solvers only. Come here once you can solve the cube with the beginner method without looking anything up.", "শুধু অভিজ্ঞদের জন্য। কিছু না দেখে beginner method-এ cube সমাধান করতে পারার পরেই এখানে আসুন।")}</p>
<p>${T("Solving the cube with the beginner method is a real achievement. If you now want fewer moves or more speed, these are the main methods people use.", "beginner method-এ cube সমাধান করতে পারা সত্যিই একটা অর্জন। এবার আরও কম চালে বা আরও দ্রুত সমাধান করতে চাইলে, cuber-রা সাধারণত নিচের method-গুলো ব্যবহার করেন।")}</p>
<h3>${T("Methods by average move count", "গড় চাল অনুযায়ী method")}</h3>
<div class="mtable"><table><tr>${[["Method","Method"], ["Average moves","গড় চাল"], ["Formulas","Formula"], ["Main trade-off","প্রধান সুবিধা-অসুবিধা"]].map(h => `<th>${T(...h)}</th>`).join("")}</tr>${[
["#12805c", "1. Roux", "45–50", "~42", ["Many middle-slice (M) turns; harder to carry to 4×4 and bigger.", "মাঝের layer (M) অনেক ঘোরাতে হয়; 4×4 বা বড় cube-এ নেওয়া কঠিন।"]],
["#7040b8", "2. Petrus", "45–55", ["Moderate", "মাঝারি"], ["Great for fewest-moves solving; harder to plan ahead at speed.", "কম চালে সমাধানে দারুণ; দ্রুত গতিতে আগাম ভাবা কঠিন।"]],
["#1f5fd0", "3. ZZ", "45–55", "28–493", ["No cube rotations in the first two layers, but the opening step is hard to plan.", "প্রথম দুই layer-এ পুরো cube ঘোরাতে হয় না, কিন্তু শুরুর ধাপ পরিকল্পনা করা কঠিন।"]],
["#a56a00", "4. CFOP", "55–60", ["78 (full)", "78 (সম্পূর্ণ)"], ["Most moves of these four, but very fast finger moves.", "এই চারটির মধ্যে সবচেয়ে বেশি চাল, কিন্তু আঙুলে খুব দ্রুত করা যায়।"]],
["#5b6b86", ["5. Beginner (layer by layer)", "5. Beginner (layer ধরে)"], "80–110+", "~7", ["Easy to remember, but uses many moves.", "মনে রাখা সহজ, কিন্তু অনেক চাল লাগে।"]]].map(row).join("")}</table></div>
<p class="fill">${T("The camera solver on this site places one piece at a time exactly as taught, so it often needs about 150 moves.", "এই site-এর camera solver শেখানো নিয়মে একটি একটি করে piece বসায়, তাই প্রায়ই 150-এর মতো চাল লাগে।")}</p>
<h3>${T("Why fewer moves is not always faster", "কম চাল মানেই দ্রুত নয় কেন")}</h3><p>${T("A shorter solution is not always a faster one. How easily your fingers can do the moves matters too.", "চাল কম হলেই সমাধান দ্রুত হবে, এমন নয়। আঙুল কত সহজে চালগুলো করতে পারে, সেটিও বড় বিষয়।")}</p>${ul([
["Turning speed: CFOP uses more moves, yet leads the speed records, because its right, left and top turns flow quickly.", "হাতের গতি: CFOP-এ চাল বেশি, তবু speed record-এ এগিয়ে, কারণ ডান, বাম আর উপরের চালগুলো দ্রুত করা যায়।"],
["Middle slices: Roux saves moves with M turns, which take more practice to flick quickly.", "মাঝের slice: Roux M চাল দিয়ে চাল বাঁচায়, তবে সেগুলো দ্রুত করতে বেশি অনুশীলন লাগে।"],
["Formula load: ZZ gets close to 45 moves only if you memorise hundreds of last-layer formulas (called ZBLL).", "Formula-র বোঝা: শেষ layer-এর কয়েকশো formula (ZBLL) মুখস্থ থাকলেই ZZ প্রায় 45 চালে নামে।"]])}
<h3>${T("The four methods compared", "চারটি method-এর তুলনা")}</h3><div class="mcards">
${card("#a56a00", "CFOP", ["Most popular, most lessons, a clear path to improve, strong on big cubes.", "সবচেয়ে জনপ্রিয়, প্রচুর শেখার উপকরণ, উন্নতির পরিষ্কার পথ, বড় cube-এ শক্তিশালী।"], ["More moves and cube rotations, many formulas, less suited to one hand.", "চাল ও cube ঘোরানো বেশি, অনেক formula, এক হাতে কম উপযোগী।"])}
${card("#12805c", "Roux", ["Few moves, no cube rotations, excellent one-handed, fewer formulas.", "কম চাল, cube ঘোরাতে হয় না, এক হাতে চমৎকার, formula কম।"], ["You build blocks by thinking, so speed comes slowly and the next step is less obvious.", "ভেবে ভেবে block গড়তে হয়, তাই গতি ধীরে আসে আর পরের উন্নতির পথ কম স্পষ্ট।"])}
${card("#1f5fd0", "ZZ", ["Sets all edge directions first, so the rest flows without rotations; fast finish.", "শুরুতেই সব edge-এর দিক ঠিক করে, তাই বাকিটা cube না ঘুরিয়ে চলে; শেষটা দ্রুত।"], ["The opening is hard to plan and the strongest version needs many formulas.", "শুরুটা পরিকল্পনা করা কঠিন, আর সেরা রূপে অনেক formula লাগে।"])}
${card("#7040b8", "Petrus", ["Very efficient block building with a style of its own.", "খুব কম চালের block গড়া, নিজস্ব ধরন।"], ["Few lessons available and less proven at the top level.", "শেখার উপকরণ কম, সর্বোচ্চ পর্যায়ে কম পরীক্ষিত।"])}</div>
<h3>${T("Which one suits you?", "কোনটি আপনার জন্য?")}</h3>${ul([
["You want many lessons and a clear path: CFOP.", "প্রচুর শেখার উপকরণ আর পরিষ্কার পথ চাইলে: CFOP।"], ["You enjoy working things out, or solving one-handed: Roux.", "নিজে ভেবে বের করতে বা এক হাতে সমাধান করতে ভালো লাগলে: Roux।"],
["You like planning and dislike turning the whole cube: ZZ.", "পরিকল্পনা পছন্দ, পুরো cube ঘোরাতে অপছন্দ হলে: ZZ।"], ["You like saving moves and experimenting: Petrus.", "চাল বাঁচানো আর পরীক্ষা-নিরীক্ষা পছন্দ হলে: Petrus।"],
["Still unsure? Try two of them for a week each and keep the one that feels natural.", "এখনো নিশ্চিত নন? দুটি method এক সপ্তাহ করে চেষ্টা করুন, যেটি স্বাভাবিক লাগে সেটি রাখুন।"]])}<p class="fill">${T("Whichever you choose, do not forget the beginner method: the understanding you built there carries over. Speed comes with practice.", "যে method-ই বেছে নিন, beginner method ভুলবেন না: সেখানে যা বুঝেছেন, তা নতুন method-এও কাজে লাগবে। গতি আসে অনুশীলনে।")}</p>`;
guide.append(sec);
const link = document.createElement("a"); link.href = "#s14"; link.className = "has-bn"; link.innerHTML = T("Faster methods (experts)", "দ্রুততর method (অভিজ্ঞ)");
link.onclick = e => { e.preventDefault(); showTab(sec); scrollTo(0, 0); };
toc.append(link); addTab(sec, link);
})();
