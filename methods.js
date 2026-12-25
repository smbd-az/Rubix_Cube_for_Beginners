// Expert tab: choosing a faster method after the beginner method
(() => {
const T = (en, bn) => `<span class="ui has-bn"><span class="en">${en}</span><span class="bn">${bn}</span></span>`;
const STORY = {
  CFOP:[["The well-lit highway", "আলো-ঝলমলে রাজপথ"], ["So many people travel it that you are rarely lost: someone has already met your problem and solved it.", "এত মানুষ এই পথে হাঁটে যে হারিয়ে যাওয়ার ভয় কম: আপনার সমস্যার সমাধান কেউ না কেউ আগেই বের করে রেখেছে।"]],
  Roux:[["The craftsman’s workshop", "কারিগরের কর্মশালা"], ["You shape blocks piece by piece and watch them grow under your hands.", "এখানে আপনি একটু একটু করে block গড়েন, আর হাতের নিচে সেটিকে বড় হতে দেখেন।"]],
  ZZ:[["The planner’s blueprint", "পরিকল্পনাকারীর নকশা"], ["A little thought at the start buys a calm, flowing finish.", "শুরুতে একটু ভাবলে শেষটা হয় শান্ত আর সাবলীল।"]],
  Petrus:[["The quiet side road", "নিরিবিলি মেঠোপথ"], ["Few walk here, and that is exactly why some people love it.", "এ পথে লোক কম, আর ঠিক সে কারণেই কেউ কেউ একে ভালোবাসে।"]] };
const sec = document.createElement("section"); sec.id = "s14"; sec.hidden = true;
const row = c => `<tr style="--m:${c[0]}">${c.slice(1).map(x => `<td>${Array.isArray(x) ? T(...x) : x}</td>`).join("")}</tr>`;
const ul = items => `<ul>${items.map(x => `<li>${T(...x)}</li>`).join("")}</ul>`;
const card = (colour, name, plus, minus) => `<div class="mcard" style="--m:${colour}"><strong>${name}</strong><em>${T(...STORY[name][0])}</em><p>${T(...STORY[name][1])}</p><p>✓ ${T(...plus)}</p><p>✕ ${T(...minus)}</p></div>`;
sec.innerHTML = `<h2>${T("After the basics: choose a faster method", "মূল পদ্ধতির পর: দ্রুততর method বেছে নিন")}</h2>
<p class="fill">${T("For experienced solvers only. Come here once you can solve the cube with the beginner method without looking anything up.", "শুধু অভিজ্ঞদের জন্য। কিছু না দেখে beginner method-এ cube সমাধান করতে পারার পরেই এখানে আসুন।")}</p>
<p>${T("Remember the first time your cube came together? You passed the hardest door right there. Now a new curiosity appears: can it be done with fewer moves and more flow?", "প্রথমবার cube মিলিয়ে ফেলার মুহূর্তটা মনে আছে? সবচেয়ে কঠিন দরজাটা আপনি তখনই পার হয়েছেন। এবার নতুন এক কৌতূহল: আরও কম চালে, আরও সাবলীলভাবে কি করা যায়?")}</p><p>${T("Cubers around the world have answered this in different ways, and each way has a character of its own. Come and meet them.", "নানা দেশের cuber-রা এর উত্তর খুঁজেছেন নিজেদের মতো করে, আর প্রতিটি পথের আছে নিজস্ব একটা স্বভাব। চলুন, পরিচিত হই।")}</p>
<h3>${T("Methods by average move count", "গড় চাল অনুযায়ী method")}</h3>
<div class="mtable"><table><tr>${[["Method","Method"], ["Average moves","গড় চাল"], ["Formulas","Formula"], ["Main trade-off","প্রধান সুবিধা-অসুবিধা"]].map(h => `<th>${T(...h)}</th>`).join("")}</tr>${[
["#12805c", "1. Roux", "45–50", "~42", ["Many middle-slice (M) turns; harder to carry to 4×4 and bigger.", "মাঝের layer (M) অনেক ঘোরাতে হয়; 4×4 বা বড় cube-এ নেওয়া কঠিন।"]],
["#7040b8", "2. Petrus", "45–55", ["Moderate", "মাঝারি"], ["Great for fewest-moves solving; harder to plan ahead at speed.", "কম চালে সমাধানে দারুণ; দ্রুত গতিতে আগাম ভাবা কঠিন।"]],
["#1f5fd0", "3. ZZ", "45–55", "28–493", ["No cube rotations in the first two layers, but the opening step is hard to plan.", "প্রথম দুই layer-এ পুরো cube ঘোরাতে হয় না, কিন্তু শুরুর ধাপ পরিকল্পনা করা কঠিন।"]],
["#a56a00", "4. CFOP", "55–60", ["78 (full)", "78 (সম্পূর্ণ)"], ["Most moves of these four, but very fast finger moves.", "এই চারটির মধ্যে সবচেয়ে বেশি চাল, কিন্তু আঙুলে খুব দ্রুত করা যায়।"]],
["#5b6b86", ["5. Beginner (layer by layer)", "5. Beginner (layer ধরে)"], "80–110+", "~7", ["Easy to remember, but uses many moves.", "মনে রাখা সহজ, কিন্তু অনেক চাল লাগে।"]]].map(row).join("")}</table></div>
<p class="fill">${T("The camera solver on this site places one piece at a time exactly as taught, so it often needs about 150 moves.", "এই site-এর camera solver শেখানো নিয়মে একটি একটি করে piece বসায়, তাই প্রায়ই 150-এর মতো চাল লাগে।")}</p>
<h3>${T("Why fewer moves is not always faster", "কম চাল মানেই দ্রুত নয় কেন")}</h3><p>${T("It sounds odd, but picture two roads: a short one full of bends and a longer straight one. Distance alone does not decide who arrives first.", "শুনতে অদ্ভুত লাগে, কিন্তু দুটি রাস্তার কথা ভাবুন: একটি ছোট কিন্তু আঁকাবাঁকা, অন্যটি লম্বা কিন্তু সোজা। কে আগে পৌঁছাবে, তা শুধু দূরত্ব ঠিক করে না।")}</p>${ul([
["Turning speed: CFOP uses more moves, yet leads the speed records, because its right, left and top turns flow quickly.", "হাতের গতি: CFOP-এ চাল বেশি, তবু speed record-এ এগিয়ে, কারণ ডান, বাম আর উপরের চালগুলো দ্রুত করা যায়।"],
["Middle slices: Roux saves moves with M turns, which take more practice to flick quickly.", "মাঝের slice: Roux M চাল দিয়ে চাল বাঁচায়, তবে সেগুলো দ্রুত করতে বেশি অনুশীলন লাগে।"],
["Formula load: ZZ gets close to 45 moves only if you memorise hundreds of last-layer formulas (called ZBLL).", "Formula-র বোঝা: শেষ layer-এর কয়েকশো formula (ZBLL) মুখস্থ থাকলেই ZZ প্রায় 45 চালে নামে।"]])}
<h3>${T("Four paths, four personalities", "চারটি পথ, চারটি স্বভাব")}</h3><div class="mcards">
${card("#a56a00", "CFOP", ["Most popular, most lessons, a clear path to improve, strong on big cubes.", "সবচেয়ে জনপ্রিয়, প্রচুর শেখার উপকরণ, উন্নতির পরিষ্কার পথ, বড় cube-এ শক্তিশালী।"], ["More moves and cube rotations, many formulas, less suited to one hand.", "চাল ও cube ঘোরানো বেশি, অনেক formula, এক হাতে কম উপযোগী।"])}
${card("#12805c", "Roux", ["Few moves, no cube rotations, excellent one-handed, fewer formulas.", "কম চাল, cube ঘোরাতে হয় না, এক হাতে চমৎকার, formula কম।"], ["You build blocks by thinking, so speed comes slowly and the next step is less obvious.", "ভেবে ভেবে block গড়তে হয়, তাই গতি ধীরে আসে আর পরের উন্নতির পথ কম স্পষ্ট।"])}
${card("#1f5fd0", "ZZ", ["Sets all edge directions first, so the rest flows without rotations; fast finish.", "শুরুতেই সব edge-এর দিক ঠিক করে, তাই বাকিটা cube না ঘুরিয়ে চলে; শেষটা দ্রুত।"], ["The opening is hard to plan and the strongest version needs many formulas.", "শুরুটা পরিকল্পনা করা কঠিন, আর সেরা রূপে অনেক formula লাগে।"])}
${card("#7040b8", "Petrus", ["Very efficient block building with a style of its own.", "খুব কম চালের block গড়া, নিজস্ব ধরন।"], ["Few lessons available and less proven at the top level.", "শেখার উপকরণ কম, সর্বোচ্চ পর্যায়ে কম পরীক্ষিত।"])}</div>
<h3>${T("Which of these sounds like you?", "এর মধ্যে কোনটা আপনার মতো?")}</h3>${ul([
["You want many lessons and a clear path: CFOP.", "প্রচুর শেখার উপকরণ আর পরিষ্কার পথ চাইলে: CFOP।"], ["You enjoy working things out, or solving one-handed: Roux.", "নিজে ভেবে বের করতে বা এক হাতে সমাধান করতে ভালো লাগলে: Roux।"],
["You like planning and dislike turning the whole cube: ZZ.", "পরিকল্পনা পছন্দ, পুরো cube ঘোরাতে অপছন্দ হলে: ZZ।"], ["You like saving moves and experimenting: Petrus.", "চাল বাঁচানো আর পরীক্ষা-নিরীক্ষা পছন্দ হলে: Petrus।"],
["Still unsure? Try two of them for a week each and keep the one that feels natural.", "এখনো নিশ্চিত নন? দুটি method এক সপ্তাহ করে চেষ্টা করুন, যেটি স্বাভাবিক লাগে সেটি রাখুন।"]])}<p class="fill">${T("Whichever you choose, the beginner method is not left behind. It is the ground you stand on. Go gently, enjoy the new patterns, and let speed arrive in its own time.", "যে পথই বেছে নিন, beginner method ফেলে আসার জিনিস নয়; এটিই আপনার পায়ের নিচের মাটি। ধীরে এগোন, নতুন pattern-গুলো উপভোগ করুন; গতি সময়মতো নিজেই আসবে।")}</p>`;
guide.append(sec);
const link = document.createElement("a"); link.href = "#s14"; link.className = "has-bn"; link.innerHTML = T("Faster methods (experts)", "দ্রুততর method (অভিজ্ঞ)");
link.onclick = e => { e.preventDefault(); showTab(sec); scrollTo(0, 0); };
toc.append(link); addTab(sec, link);
})();
