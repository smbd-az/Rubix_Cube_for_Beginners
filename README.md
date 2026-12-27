# Rubik’s Cube Solve for Beginners

A visual, step-by-step course that teaches a complete beginner to solve the 3×3 Rubik’s Cube, in English and Bangla. It is a static website: no server, no account, no installation and no build step.

## What you can do

**Learn (in order)**
1. *Know your cube:* Start here, Notation (with clock pictures), Piece names (including right/wrong place and direction), Combining moves (how moves cancel and add up).
2. *First layer:* Step 1 White cross (by understanding, not memorising), Step 2 White corners.
3. *Middle layer:* Step 3 Middle layer edges.
4. *Last layer:* Step 4 Yellow cross, Step 5 Match yellow edges, Step 6 Position yellow corners, Step 7 Twist the last corners.

Every step has goal pictures, cases from hardest to easiest, animated 3D demonstrations, common mistakes, cautions, beginner-friendly shortcuts, a “why does this work?” explanation and a self-check.

**Extras**
- *More useful things to know:* practice advice and hand habits.
- *Try your own formula:* tap any notation and watch it on the cube, then undo it.
- *Solve from photos:* photograph the six sides (or set the colours manually) to get a solution for your own cube:
  - step by step with the taught formulas, or the whole solve in one animation;
  - a second route using harder last-layer formulas;
  - a short computer solution, normally 20 moves or fewer (the search stops after about 25 seconds, so a rare case may be longer).
- *Faster methods:* for experienced solvers, comparing Roux, Petrus, ZZ and CFOP.

**Practise**
- *Quiz practice:* notation to direction and back, multiple-answer questions, cube pictures, layer names, building formulas by tapping, formula names and uses, combining moves, cube knowledge, and your most-missed questions. Choose simple or advanced notation, 4 or 6 choices, a timer and any number of questions up to 100. Every answer gets an explanation.
- *Analysis:* accuracy and speed over 7 days, 30 days, a year or all time; monthly trend; 12-week practice calendar; mistakes grouped by urgency; notation and formula mastery.
- *Practice solve* (top bar) times a real solve through all seven steps.

The top bar also has **Progress** (lesson progress, quiz history, backup), **Cheatsheet**, **Day / Night** and **Settings**.

On-screen practice builds understanding only. Real skill comes from practising with a real cube until your hands remember the moves.

## Your data and privacy
- Progress and quiz history are stored only in your own browser.
- Camera photos are read on your device and are never saved or uploaded.
- The only outside request is for fonts from Google Fonts.
- Old quiz answers are summarised into monthly totals, so years of history fit in the browser.
- **Browsers can delete stored data** (for example when you clear site data, or iPhone Safari after a long break). Export a backup from **Progress** every few weeks. **Import** adds a backup to what is already there, including on another device.

## Language
Visitors whose device time zone is Dhaka, Kolkata or Karachi see Bangla first; others see English. It can be changed at any time in Settings.

## Browser notes
Use an up-to-date Chrome, Edge, Firefox, Samsung Internet or Safari. The camera needs HTTPS (GitHub Pages provides it) and your permission. The screen is kept awake during animations, photos and timed practice where the browser supports it. In-app browsers (Facebook, Messenger) may block some features.

## Put it online with GitHub Pages
1. Upload all files to the top level of your repository (**Add file → Upload files → Commit changes**).
2. Open **Settings → Pages**, choose **Deploy from a branch**, then **main** and **/(root)**, and save.
3. After a few minutes your site appears at the address shown on that page.

## Files
| File | Purpose |
|---|---|
| `index.html`, `style.css` | Page and design |
| `app.js`, `player.js` | 3D cube and animation popup |
| `data.js`, `data-bn1.js`, `data-bn2.js` | Lesson text (English, Bangla) |
| `lang.js`, `nav.js`, `course.js` | Language, tabs, units and course layout |
| `lessons.js`, `combine.js`, `methods.js` | Lesson visuals and extra lessons |
| `playground.js`, `extras.js`, `progress.js` | Formula playground, cheatsheet and settings, progress |
| `camera.js`, `solver.js`, `short.js` | Photo solver and both solving engines |
| `quiz.js` | Quiz, analysis and backup |

---

# নতুনদের জন্য Rubik’s Cube সমাধান

একদম নতুন কেউ যেন দেখে দেখে, ধাপে ধাপে 3×3 Rubik’s Cube মেলানো শিখতে পারেন, সেজন্য English ও বাংলায় বানানো একটি course। এটি সাধারণ static website: কোনো server, account, install বা build করার ঝামেলা নেই।

## এখানে কী কী আছে

**শেখার অংশ (ক্রম অনুযায়ী)**
1. *Cube চেনা:* এখান থেকে শুরু করুন, Notation (ঘড়ির ছবিসহ), Piece-এর নাম (ঠিক বা ভুল ঘর আর দিকসহ), Move জোড়া লাগানো (কোন চাল কেটে যায়, কোনটা যোগ হয়)।
2. *প্রথম layer:* Step 1 White cross (মুখস্থ না করে বুঝে করা), Step 2 White corners।
3. *মাঝের layer:* Step 3 মাঝের layer-এর edge।
4. *শেষ layer:* Step 4 Yellow cross, Step 5 Yellow edge মেলানো, Step 6 Yellow corner নিজের জায়গায় বসানো, Step 7 শেষ corner ঠিক করা।

প্রতিটি ধাপে আছে লক্ষ্যের ছবি, কঠিন থেকে সহজ ক্রমে সব case, 3D animation, সাধারণ ভুল, সতর্কতা, সহজ shortcut, “এটি কেন কাজ করে?” ব্যাখ্যা আর নিজেকে যাচাই করার জায়গা।

**বাড়তি অংশ**
- *আরও কিছু জেনে রাখুন:* অনুশীলনের পরামর্শ আর হাতের অভ্যাস।
- *নিজের formula চেষ্টা করুন:* যেকোনো notation চেপে cube-এ দেখুন, চাইলে ফেরতও নিন।
- *ছবি তুলে সমাধান:* ছয় পাশের ছবি তুলে (বা ম্যানুয়ালি রং বসিয়ে) নিজের cube-এর সমাধান দেখুন:
  - শেখানো formula দিয়ে ধাপে ধাপে, অথবা পুরো সমাধান এক animation-এ;
  - শেষ layer-এর জন্য কঠিন formula দিয়ে আরেকটি পথ;
  - computer-এর ছোট সমাধান, সাধারণত 20 চাল বা তার কম (প্রায় 25 সেকেন্ড পর খোঁজা থামে, তাই খুব বিরল ক্ষেত্রে বেশি হতে পারে)।
- *দ্রুততর method:* অভিজ্ঞদের জন্য Roux, Petrus, ZZ আর CFOP-এর তুলনা।

**প্র্যাকটিস**
- *কুইজ অনুশীলন:* notation থেকে দিক আর দিক থেকে notation, একাধিক উত্তরের প্রশ্ন, cube-এর ছবি, layer-এর নাম, চেপে চেপে formula সাজানো, formula-র নাম ও ব্যবহার, move কমানো, cube সম্পর্কে জ্ঞান, আর যেগুলো বারবার ভুল হয়। Simple বা advanced notation, 4 বা 6টি option, timer আর 100টি পর্যন্ত যেকোনো সংখ্যক প্রশ্ন বেছে নেওয়া যায়। প্রতিটি উত্তরের সঙ্গে ব্যাখ্যা থাকে।
- *বিশ্লেষণ:* 7 দিন, 30 দিন, 1 বছর বা শুরু থেকে সঠিকতা ও গতি; মাসভিত্তিক অগ্রগতি; 12 সপ্তাহের অনুশীলন calendar; জরুরি অনুযায়ী ভুলের তালিকা; notation ও formula দক্ষতা।
- *অনুশীলন সমাধান* (উপরের বার) সাতটি ধাপ ধরে আসল solve-এর সময় মাপে।

উপরের বারে আরও আছে **অগ্রগতি** (পাঠের অগ্রগতি, কুইজের ইতিহাস, backup), **চিটশীট**, **দিন / রাত** আর **সেটিংস**।

Screen-এর প্র্যাকটিস শুধু থিওরিটিকাল জ্ঞান বাড়ায়। সত্যিকার দক্ষতা আসে হাতে আসল cube নিয়ে প্র্যাকটিস করলে, যখন হাত নিজে থেকেই চালগুলো মনে রাখে।

## আপনার data ও privacy
- অগ্রগতি আর কুইজের ইতিহাস শুধু আপনার নিজের browser-এ থাকে।
- Camera-র ছবি আপনার device-এই পড়া হয়; কোথাও save বা upload হয় না।
- বাইরে থেকে শুধু Google Fonts-এর font আনা হয়।
- পুরোনো কুইজের উত্তর মাসভিত্তিক হিসাবে গুছিয়ে রাখা হয়, তাই কয়েক বছরের ইতিহাসও browser-এ ধরে যায়।
- **Browser কিন্তু data মুছে ফেলতে পারে** (যেমন site data clear করলে, বা iPhone-এর Safari অনেকদিন না খুললে)। তাই কয়েক সপ্তাহ পরপর **অগ্রগতি** থেকে backup export করুন। **Import** করলে আগের তথ্যের সঙ্গে যোগ হয়, অন্য device-এও করা যায়।

## ভাষা
Device-এর time zone ঢাকা, কলকাতা বা করাচি হলে প্রথমে বাংলা দেখায়, অন্যদের English। সেটিংস থেকে যেকোনো সময় বদলানো যায়।

## Browser সম্পর্কে
হালনাগাদ Chrome, Edge, Firefox, Samsung Internet বা Safari ব্যবহার করুন। Camera-র জন্য HTTPS (GitHub Pages-এ আছে) আর আপনার অনুমতি লাগে। Animation, ছবি তোলা আর timed অনুশীলনের সময় screen জ্বালিয়ে রাখা হয় (যে browser-এ সম্ভব)। Facebook বা Messenger-এর ভেতরের browser-এ কিছু সুবিধা কাজ নাও করতে পারে।

## GitHub Pages-এ online করা
1. সব file repository-র একদম উপরের স্তরে upload করুন (**Add file → Upload files → Commit changes**)।
2. **Settings → Pages**-এ গিয়ে **Deploy from a branch**, তারপর **main** ও **/(root)** বেছে save করুন।
3. কয়েক মিনিট পর ওই পাতায় দেখানো ঠিকানায় site চালু হবে।

উপরের English অংশের **Files** তালিকায় প্রতিটি file-এর কাজ দেওয়া আছে।
