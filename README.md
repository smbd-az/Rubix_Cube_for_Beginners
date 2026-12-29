# Rubik’s Cube Solve for Beginners

**A visual, step-by-step course that takes a complete beginner to a solved 3×3 Rubik’s Cube — in English and বাংলা.**

[English](#english) · [বাংলা](#bangla)

---

<a id="english"></a>

## Overview

The course explains each idea in plain language and shows it on an animated 3D cube. It is a static website built with plain HTML, CSS and JavaScript, with no account, server or installation.

## Course outline

| Unit | Lessons | What you learn |
|---|---|---|
| Know your cube | Start here · Notation · Piece names · Combining moves | The pieces, the letters for each turn, and how moves cancel or add up |
| First layer | Step 1: White cross · Step 2: White corners | Solving by understanding, then the first formula |
| Middle layer | Step 3: Middle layer edges | Placing the four side edges |
| Last layer | Steps 4 – 7 | Yellow cross, yellow edges, then the yellow corners |
| Extras | More useful things to know · Try your own formula · Solve from photos · Faster methods | Practice habits, free experimenting, help with your own cube, what comes next |
| Quiz practice | Quiz practice · Analysis | Testing yourself and seeing your progress |

Every step includes goal pictures, cases ordered from hardest to easiest, animated demonstrations, common mistakes, shortcuts, the reason it works and a self-check.

## Tools

### Animated 3D cube
Play a formula or move through it one turn at a time, change the speed, drag to look around, and grey out the pieces that do not matter. Glowing outlines show which pieces to watch.

### Move calculator
Type any notation and see the shortest form found, with real before-and-after cubes.

### Solve from photos
Photograph the six sides, or choose the colours by hand, to get a solution for your own cube:
- step by step with the formulas taught in the course, or as one continuous animation;
- an alternative last layer using more advanced formulas;
- a short computer solution, normally 20 moves or fewer (the search stops after about 25 seconds).

## Practice and review

- **Quiz practice:** notation and directions, cube pictures, layer names, formula building, formula names and uses, combining moves, cube knowledge and your most-missed questions. Six choices per question, optional timer, up to 100 questions, and an explanation after every answer. Questions you miss come back more often.
- **Analysis:** accuracy and speed over time, a practice calendar, mistakes sorted by urgency, and mastery of each notation and formula.
- **Practice solve:** a timed run through all seven steps on your real cube.
- **Progress and cheatsheet:** always available from the top bar.

On-screen practice builds understanding. Speed and confidence come from practising with a real cube.

## Languages and devices
Visitors in Bangladesh start in Bangla and everyone else in English; the language can be changed in Settings. The layout adapts to phones, tablets and computers, including a phone’s “Desktop site” mode. Use an up-to-date Chrome, Edge, Firefox, Samsung Internet or Safari. The camera needs your permission and an HTTPS address.

## Privacy and your data
- Progress and quiz history stay in your own browser.
- Photos are read on your device and are never saved or uploaded.
- The only outside request is for Google Fonts.
- Browsers can clear stored data, so export a backup from **Progress** from time to time.

## Project structure

| File | Role |
|---|---|
| `index.html` · `style.css` | Page and design |
| `app.js` · `player.js` | 3D cube and animation player |
| `data.js` · `data-bn1.js` · `data-bn2.js` | Lesson text |
| `lang.js` · `nav.js` · `course.js` | Language, navigation and course layout |
| `lessons.js` · `combine.js` · `methods.js` | Lesson visuals and additional lessons |
| `playground.js` · `progress.js` · `extras.js` | Formula playground, progress, cheatsheet and settings |
| `camera.js` · `solver.js` · `short.js` | Photo input and solving |
| `quiz.js` | Quiz, analysis and backup |
| `desktop.js` | Phone layout in “Desktop site” mode |

---

<a id="bangla"></a>

# নতুনদের জন্য Rubik’s Cube সমাধান

**একদম নতুন কেউ যেন ধাপে ধাপে, চোখে দেখে 3×3 Rubik’s Cube মেলাতে শেখেন — English ও বাংলায়।**

## পরিচিতি
প্রতিটি বিষয় সহজ ভাষায় বোঝানো আর animated 3D cube-এ দেখানো হয়েছে। এটি সাধারণ HTML, CSS ও JavaScript দিয়ে বানানো static website; কোনো account, server বা install লাগে না।

## Course-এর রূপরেখা

| Unit | পাঠ | যা শিখবেন |
|---|---|---|
| Cube চিনুন | এখান থেকে শুরু করুন · Notation · Piece-এর নাম · একাধিক move জুড়ে দেওয়া | Piece, প্রতিটি চালের অক্ষর, চাল কীভাবে কাটে বা যোগ হয় |
| প্রথম layer | Step 1: White cross · Step 2: White corners | আগে বুঝে সমাধান, তারপর প্রথম formula |
| মাঝের layer | Step 3: মাঝের layer-এর edge | চার পাশের edge বসানো |
| শেষ layer | Step 4 – 7 | Yellow cross, yellow edge, তারপর yellow corner |
| বাড়তি | আরও কিছু জেনে রাখুন · নিজের formula চেষ্টা করুন · ছবি তুলে সমাধান · দ্রুততর method | অনুশীলনের অভ্যাস, ইচ্ছামতো পরীক্ষা, নিজের cube-এ সাহায্য, এরপরের পথ |
| কুইজ অনুশীলন | কুইজ অনুশীলন · বিশ্লেষণ | নিজেকে যাচাই করা আর অগ্রগতি দেখা |

প্রতিটি ধাপে আছে লক্ষ্যের ছবি, কঠিন থেকে সহজ ক্রমে case, animation, সাধারণ ভুল, shortcut, কেন কাজ করে তার ব্যাখ্যা আর নিজেকে যাচাই করার জায়গা।

## Tools

### Animated 3D cube
Formula চালিয়ে বা এক চাল করে দেখুন, গতি বদলান, টেনে সব পাশ দেখুন, আর অপ্রয়োজনীয় piece ধূসর করুন। জ্বলজ্বলে দাগ দেখায় কোন piece খেয়াল করতে হবে।

### Move calculator
যেকোনো notation বসিয়ে দেখুন কত ছোট করা যায়, আর আসল cube-এর আগে-পরের ছবি মিলিয়ে নিন।

### ছবি তুলে সমাধান
ছয় পাশের ছবি তুলে বা হাতে রং বেছে নিজের cube-এর সমাধান দেখুন:
- course-এ শেখানো formula দিয়ে ধাপে ধাপে, অথবা একটানা animation-এ;
- উন্নত formula দিয়ে শেষ layer-এর বিকল্প পথ;
- computer-এর ছোট সমাধান, সাধারণত 20 চাল বা তার কম (প্রায় 25 সেকেন্ড পর খোঁজা থামে)।

## অনুশীলন ও পর্যালোচনা
- **কুইজ অনুশীলন:** notation ও দিক, cube-এর ছবি, layer-এর নাম, formula সাজানো, formula-র নাম ও ব্যবহার, move জোড়া, cube সম্পর্কে জ্ঞান আর বারবার ভুল হওয়া প্রশ্ন। প্রতি প্রশ্নে 6টি option, ইচ্ছা হলে timer, 100টি পর্যন্ত প্রশ্ন, প্রতিটি উত্তরের পর ব্যাখ্যা। ভুল হওয়া প্রশ্ন বেশি ফিরে আসে।
- **বিশ্লেষণ:** সময়ের সাথে সঠিকতা ও গতি, অনুশীলনের calendar, জরুরি অনুযায়ী সাজানো ভুল, আর প্রতিটি notation ও formula-য় দক্ষতা।
- **অনুশীলন সমাধান:** আসল cube-এ সাত ধাপের সময় মাপা।
- **অগ্রগতি ও চিটশীট:** উপরের বার থেকে সবসময় পাওয়া যায়।

Screen-এর অনুশীলন বোঝাটা তৈরি করে। গতি আর আত্মবিশ্বাস আসে আসল cube হাতে নিয়ে অনুশীলনে।

## ভাষা ও device
বাংলাদেশ থেকে খুললে প্রথমে বাংলা, বাকিদের English; সেটিংস থেকে বদলানো যায়। Phone, tablet ও computer-এ layout মানিয়ে নেয়, phone-এর “Desktop site” mode-এও। হালনাগাদ Chrome, Edge, Firefox, Samsung Internet বা Safari ব্যবহার করুন। Camera-র জন্য আপনার অনুমতি আর HTTPS ঠিকানা লাগে।

## Privacy ও আপনার data
- অগ্রগতি আর কুইজের ইতিহাস আপনার নিজের browser-এই থাকে।
- ছবি আপনার device-এই পড়া হয়; কোথাও save বা upload হয় না।
- বাইরে থেকে শুধু Google Fonts আনা হয়।
- Browser নিজে থেকে data মুছতে পারে, তাই মাঝে মাঝে **অগ্রগতি** থেকে backup export করুন।

প্রতিটি file-এর কাজ উপরে [Project structure](#project-structure) অংশে দেওয়া আছে।
