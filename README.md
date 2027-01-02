# Rubik’s Cube Solve for Beginners

**A visual, step-by-step course that takes a complete beginner to a solved 3×3 Rubik’s Cube, in English and বাংলা.**

[**Open the live site**](https://smbd-az.github.io/Rubix_Cube_for_Beginners/) · [English](#english) · [বাংলা](#bangla) · [MIT License](LICENSE)

---

<a id="english"></a>

## Introduction

Welcome. This project teaches the beginner’s layer-by-layer method with plain explanations and an animated 3D cube, so that every instruction can be seen as well as read. It is a static website built with HTML, CSS and JavaScript. No account, installation or application server is required.

## Course outline

The lessons are arranged to be followed in order, from the first look at the cube to regular practice.

| Unit | Lessons | What you learn |
|---|---|---|
| Know your cube | Start here · Notation · Piece names · Combining moves | Pieces, layers, move letters, and how moves combine or cancel |
| First layer | Step 1: White cross · Step 2: White corners | Solving by understanding, then the first formula |
| Middle layer | Step 3: Middle layer edges | Placing the four side edges |
| Last layer | Steps 4–7 | Yellow cross, yellow edges and yellow corners |
| Extras | More useful things to know · Try your own formula · Solve from photos · Faster methods | Practice habits, experimenting, help with your own cube, and what comes next |
| Quiz practice | Quiz practice · Analysis | Testing yourself and reviewing progress |
| Keep going | Print sheet and keep practising | Printable sheets, a daily routine and next goals |

## Features

Alongside the lessons, the site provides tools for learning, checking and practising.

- **Animated 3D cube:** play a formula or step through it, change the speed, turn the cube to view any side, and grey out unrelated pieces.
- **Highlighting:** ten selectable styles, with a calm red–green loop as the default. Completed goals turn green, and wrong pieces are marked with a dashed outline and a ✕.
- **Move calculator and formula playground:** enter notation, compare shorter forms and watch the result.
- **Solve from photos:** capture the six faces, or enter the colours by hand, to receive a solution for your own cube.
- **Quiz, analysis and timed practice:** explanations after every answer, progress history and backup export.
- **Personal settings:** English, বাংলা or both, font, colour theme, day or night mode and highlight style.

## Printable solution sheets

For practice away from the screen, each two-page A4 sheet collects the move directions and the formulas for all seven steps.

- [Download the English sheet (PDF)](rubiks-cube-sheet-en.pdf)
- [বাংলা শিট ডাউনলোড করুন (PDF)](rubiks-cube-sheet-bn.pdf)

## Privacy and camera use

We value your privacy. **Camera permission is requested only when it is genuinely needed:** that is, when you choose to start the camera in *Solve from photos*. It is optional, because you can always enter the colours by hand.

- Only video is requested; the microphone is never used.
- Pictures are processed on your device. Only the sticker colour readings are kept for solving, and the picture is discarded. Nothing is uploaded.
- The camera is released after the sixth face, or when you stop it, switch to manual entry or leave the section.
- Progress, quiz history and preferences are stored in your own browser. The project has no accounts, advertising or analytics, and sets no cookies.
- The page loads fonts from Google Fonts, so Google receives standard request information such as your IP address. Hosting by GitHub Pages is subject to GitHub’s privacy statement.

Browsers may clear stored data, so please export a backup from **Progress** from time to time.

## Running locally

Download or clone the repository and open `index.html`. To use the camera locally, serve the folder instead, for example with `python3 -m http.server`, and visit `http://localhost:8000`. A current version of Chrome, Edge, Firefox, Samsung Internet or Safari is recommended.

## Project structure

| File | Role |
|---|---|
| `index.html` · `style.css` | Page and design |
| `app.js` · `player.js` | 3D cube and animation player |
| `data.js` · `data-bn1.js` · `data-bn2.js` | Lesson text |
| `lang.js` · `nav.js` · `course.js` | Language, navigation, settings and course layout |
| `lessons.js` · `combine.js` · `methods.js` | Lesson visuals and additional lessons |
| `playground.js` · `progress.js` · `extras.js` | Formula playground, progress and cheatsheet |
| `camera.js` · `solver.js` · `short.js` | Photo input and solving |
| `quiz.js` | Quiz, analysis, backup and the final practice lesson |
| `desktop.js` | Phone layout in “Desktop site” mode |
| `rubiks-cube-sheet-en.pdf` · `rubiks-cube-sheet-bn.pdf` | Printable sheets |

## Closing note

Thank you for taking the time to explore this project. Corrections and suggestions are welcome through [GitHub Issues](https://github.com/smbd-az/Rubix_Cube_for_Beginners/issues). We hope it helps you reach your first solved cube, and many more after it.

Released under the [MIT License](LICENSE). *Rubik’s Cube is a trademark of its respective owner; this independent educational project is not affiliated with or endorsed by that owner.*

---

<a id="bangla"></a>

# নতুনদের জন্য Rubik’s Cube সমাধান

**একদম নতুন শিক্ষার্থীও যেন ধাপে ধাপে, চোখে দেখে 3×3 Rubik’s Cube মেলাতে শিখতে পারেন, English ও বাংলায়।**

## ভূমিকা

স্বাগতম। এই project-এ layer-by-layer পদ্ধতি সহজ ভাষায় ব্যাখ্যা করা হয়েছে এবং animated 3D cube-এ দেখানো হয়েছে। এটি HTML, CSS ও JavaScript দিয়ে তৈরি একটি static website। কোনো account বা install প্রয়োজন হয় না।

## যা যা রয়েছে

পাঠগুলো ক্রমানুসারে সাজানো: cube পরিচিতি, সাত ধাপের সমাধান, তারপর অনুশীলন। সাথে রয়েছে:

- গতি নিয়ন্ত্রণসহ animated 3D cube এবং দশটি highlight style।
- Move calculator, নিজের formula পরীক্ষা এবং ছবি তুলে বা হাতে রং বসিয়ে সমাধান।
- কুইজ, বিশ্লেষণ, সময় মেপে অনুশীলন ও backup।
- দুই পাতার প্রিন্ট শিট: [বাংলা (PDF)](rubiks-cube-sheet-bn.pdf) · [English (PDF)](rubiks-cube-sheet-en.pdf)

## গোপনীয়তা ও camera ব্যবহার

আপনার গোপনীয়তা আমাদের কাছে গুরুত্বপূর্ণ। **একান্ত প্রয়োজন ছাড়া camera-র অনুমতি চাওয়া হয় না।** কেবল “ছবি তুলে সমাধান” অংশে আপনি নিজে camera চালু করলে অনুমতি চাওয়া হয়, এবং চাইলে camera ছাড়াই হাতে রং বসানো যায়।

- শুধু video ব্যবহার হয়; microphone কখনো ব্যবহার হয় না।
- ছবি আপনার device-এই পড়া হয়। সমাধানের জন্য শুধু রঙের তথ্য রাখা হয়, ছবিটি মুছে ফেলা হয়; কিছুই upload হয় না।
- অগ্রগতি ও পছন্দগুলো আপনার browser-এই থাকে। কোনো account, বিজ্ঞাপন, analytics বা cookie নেই।
- বাইরের Google Fonts ব্যবহার করা হয়; hosting হিসেবে GitHub Pages-এর ক্ষেত্রে GitHub-এর privacy statement প্রযোজ্য।

## সমাপনী

আমাদের project দেখার জন্য ধন্যবাদ। কোনো ভুল বা পরামর্শ থাকলে [GitHub Issues](https://github.com/smbd-az/Rubix_Cube_for_Beginners/issues)-এ জানাতে পারেন। আশা করি, প্রথমবার cube মেলানোর আনন্দটা আপনি খুব শিগগিরই পাবেন।
