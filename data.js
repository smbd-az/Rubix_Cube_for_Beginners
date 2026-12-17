// Guide text. ## section, ### case, - point, ! caution, + correction, = formula (=w white on top, | demo setup)
const GUIDE = `
## Start here
The complete step-by-step walkthrough with the shortcuts placed in the exact steps where they apply, keeping every scenario, caution and handling habit.
- Solve a 3x3 Rubik's Cube in **7 steps**, grouped into bottom and middle layers, the yellow cross, and three final-layer stages.
- Use **five core move sequences**: R U R' U' (paired with L' U' L U), F (R U R' U') F', R U R' U R U2 R', and U R U' L' U R' U' L.
- Add **two shortcuts**: U R U' R' twice in place of R U R' U' four times, and F U R U' R' F' to jump from the L-shape straight to the yellow cross.
- Always **anchor on centre pieces**. Avoid rotating the whole cube when D or U is enough. Never skip the final U' in R U R' U' while twisting corners.
- Check for physically twisted or flipped pieces if a cube refuses to solve.
! Do the physical flipped-piece check only when it is impossible to solve the cube by these rules **without making any mistake**.
## Notation
Every letter means turning that face **90° clockwise, as if looking directly at that face**.
- **R (Right):** clockwise looking at the right face (away from you, up).
- **L (Left):** clockwise looking at the left face (toward you, down).
- **U (Up):** clockwise looking at the top face. The top-front edge moves to the left.
- **D (Down):** clockwise looking at the bottom face. The bottom-front edge moves to the right.
- **F (Front):** clockwise looking at the front face, like turning a steering wheel to the right.
- **B (Back):** clockwise looking at the back face. Seen from the front, the top-back edge moves left.
- **Prime ('):** turn 90° counter-clockwise, the opposite way. R' goes down, U' goes right, F' turns left.
- **Number 2:** turn that face twice (180°), in either direction, such as R2, U2, F2.
**Memory aids: R rises, L lowers. U goes left, D goes right. F follows the clock, B goes against it (as seen from the front).** A prime reverses each one.
Tap any turn to see it on the cube.
@turns
### Whole-cube rotations
- **y:** rotate the whole cube clockwise looking from the top. The right face moves to the front, and the front moves to the left.
- **y':** the reverse. The left face moves to the front, and the front moves to the right.
### Right-hand trigger
Right up, top left, right down, top right.
= R U R' U'
### Left-hand trigger
Left up, top right, left down, top left.
= L' U' L U
### Cross sandwich
Front clockwise, right trigger, front counter-clockwise.
= F R U R' U' F'
### Sune (edge cycle)
Right up, top left, right down, top left, right up, top twice, right down.
= R U R' U R U2 R'
### Niklas (corner cycle)
Top left, right up, top right, left up, top left, right down, top right, left down.
= U R U' L' U R' U' L
### Shortcut: four triggers in eight moves
When a white or yellow corner needs R U R' U' four times, do U R U' R' twice instead: top left, right up, top right, right down. That is 8 moves instead of 16.
Use it in Step 7 when yellow faces Front.
= U R U' R' x2
### Shortcut: yellow cross from the L-shape
With the L in the back-left, run this once instead of the cross sandwich twice.
= F U R U' R' F'
## Piece names
A standard 3x3 has **26 physical pieces** of three types. Every step depends on knowing which type you are looking at. Recognise each by where it sits and how many stickers it carries.
@pieces
- **Centres (6, one sticker each):** dead centre of each face (Up, Down, Left, Right, Front, Back). They **never move** relative to each other, so a centre tells you the colour of that whole face. Standard colours: white is opposite yellow, red opposite orange, blue opposite green.
- **Edges (12, two stickers each):** in the middle of each of the 12 edges, between two adjacent centres, never touching a corner. An edge belongs between the two centres that match its stickers: a red-blue edge goes between the red and blue centres.
- **Corners (8, three stickers each):** on the 8 outer corners, where three faces meet. A corner belongs where its three matching centres meet: a white-red-blue corner goes where those centres meet.
### Why piece type matters in every step
- **Step 1:** move white edges (2 stickers) to match the white centre and each side centre.
- **Step 2:** move white corners (3 stickers) into the slots between their 3 matching centres.
- **Step 3:** take top-layer edges with no yellow and place them into the middle-layer slot between the two matching side centres.
- **Step 4:** ignore all 8 corners (especially the 4 top ones). Look only at the yellow centre and the 4 top edges touching it.
- **Step 5:** still ignore the top corners. Check only the side sticker of each yellow edge against the centre below it.
- **Step 6:** check whether each of the 4 top corners sits between its 3 matching centres, ignoring which way yellow faces.
- **Step 7:** twist corners one by one in the bottom-front-right slot until each yellow sticker faces down.
## Step 1: White cross
Your goal is to place the 4 white edges around the white centre. The side colour of each edge must also match the centre next to it (red, blue, orange or green). There is no formula to memorise here. Work on one edge at a time.
### 1A. White edge in the top or middle layer
Bring the edge above or beside the place where it belongs, and match its side colour with that centre. From the top layer, turn that face twice (180°). From the middle layer, turn it once (90°), in the direction that sends the white sticker down to the white centre.
### 1B. Right spot but flipped
The edge is in the correct place, but white is on the side and the other colour is underneath. Turn that face twice (F2) to bring the edge to the top, then do U' R' F R to put it back the right way round.
= F2 U' R' F R
### Extra case: top edge with white facing sideways
Hold the edge directly above its home. If a white edge is sitting in the wrong place at the bottom, first turn that face twice to bring it up, then solve it from the top.
= U' R' F R
! Always match pieces to the **centres**, because centres never move. Never match them to corners or edges, which can still move.
## Step 2: White corners
Keep white on the bottom. Now place the 4 white corners, one at a time, so that white faces down and both side colours match their centres. This completes your first layer.
### 2A. Corner in the top layer
First, turn U until the corner sits directly above the place where its three colours belong. Then check which way its white sticker faces.
**White faces Right:** do this once.
= R U R' U'
**White faces Front:** do this once.
= U R U' R'
**White faces Top:** do this three times.
= R U R' U' x3
Not sure which case you have? Repeat R U R' U' (1 to 5 times) until the corner drops in with white facing straight down. This always works.
How many times to do R U R' U': Right = 1, Top = 3, Front = 5 (or simply do U R U' R' once).
### 2B. Corner stuck in the bottom layer (wrong spot or twisted)
Hold that corner at the front-right and do R U R' U' once. This lifts it into the top layer. Then turn U to bring it above its correct place, and finish with 2A.
Read the three colours of the corner before you move it. They tell you exactly where it belongs.
= R U R' U' | U R U' R' x2
! **Finish all 4 moves every time.** Do not stop halfway just because you can already see white. This applies to the shortcut too.
## Step 3: Middle layer edges
- Keep white on the bottom.
- Look only at the 4 edges in the top layer (ignore the corners). Pick one that has **no yellow** on either sticker.
- Turn U until the front colour of the edge matches the front centre. You will see an upside-down "T" on the front.
- Now look at its top colour. Does it match the right centre or the left centre?
### 3A. Target slot is on the right
First, move the edge away from where it needs to go (U, top to the left). Do the right trigger. Turn the whole cube so the right face comes to the front (y). Then do the left trigger.
= U R U R' U' y L' U' L U
### 3B. Target slot is on the left
First, move the edge away from where it needs to go (U', top to the right). Do the left trigger. Turn the whole cube so the left face comes to the front (y'). Then do the right trigger.
= U' L' U' L U y' R U R' U'
**Memory rule:** move it away, use the trigger on that side, turn the cube towards that side, then use the trigger of the other hand.
### 3C. Stuck: right middle slot but flipped
Use this when every top edge has yellow on it. Keep the flipped edge at the front-right and do 3A with any yellow edge on top. Your edge comes up to the top layer. Turn U until its front colour matches the centre, then insert it with 3A or 3B.
= U R U R' U' y L' U' L U
### 3D. Stuck: wrong middle slot
Hold the wrong slot at the front-right and do 3A with any top edge. The trapped edge comes out. Turn U until its front colour matches the centre, then insert it with 3A or 3B.
= U R U R' U' y L' U' L U
### 3E. Two middle edges need to swap
Take one out with 3A and insert it where it belongs. This pushes the second edge up to the top. Now insert the second edge into its own place.
! Pick only top edges with **no yellow at all**. You cannot swap two middle edges in one go: always take one out first.
## Step 4: Yellow cross
White on the bottom, yellow on top. Look straight down. **Ignore all 4 corners** and look only at the yellow centre and its 4 edges. You will see one of four shapes.
### Shape 1: Dot (no yellow edges up)
Hold any side in front and run the cross sandwich. This turns the Dot into an L-shape.
= F R U R' U' F' | F R U R' U' F' U2 F R U R' U' F' F R U R' U' F'
### Shape 2: L-shape (2 adjacent edges)
Turn U until the two yellow edges sit at 9 and 12 o'clock (pointing left and back, not front-right). Then choose a path.
**Shortcut, straight to the cross:**
= F U R U' R' F'
**Standard path:** run the sandwich once to get the line, turn U so it runs from 9 to 3 o'clock, then run it again.
= F R U R' U' F' | F R U R' U' F' x2
### Shape 3: Line (2 opposite edges)
Turn U until the line runs left to right (9 to 3 o'clock), then run the sandwich.
= F R U R' U' F'
### Shape 4: Cross (all 4 edges up)
This step is complete. Go to Step 5.
! **Wrong L angle:** if the L is front-right instead of back-left, either formula will not set up the cross cleanly and can bounce you back to the Dot.
! **Vertical line:** if the line runs front to back (12 to 6 o'clock), the sandwich will not make the cross. Turn U once first.
! **Forgetting F':** stopping after U' leaves the white layer broken. Always finish with F'.
! **1 or 3 yellow edges:** impossible on a standard cube, which shows 0, 2 or 4. One edge was physically flipped: pop it out, flip it right side up and snap it back.
## Step 5: Align yellow edges
Yellow on top. Ignore the top corners and match only the side stickers of the 4 yellow edges to the centres below. Turn U one click at a time and count matches. At least two will match.
### 5A. All 4 match
Do nothing. Go to Step 6.
### 5B. 2 adjacent edges match
Put one matching edge at the back and the other on the right (non-matching at front and left). Run Sune, then turn U, U' or U2 until all 4 match.
= R U R' U R U2 R' | R U R' U R U2 R' U
### 5C. 2 opposite edges match
Put one match at the front and one at the back. Run Sune once to get 2 adjacent matches, place them back and right, run Sune again, then turn U until all match. The demo shows the second, adjacent case.
= R U R' U R U2 R' | R U R' U R U2 R' U
! Do not worry about corner colours here. Corners shift as edges cycle.
! Do not rotate the whole cube mid-formula. Lock your starting angle, finish, then adjust with U.
! Sune cycles 3 edges at a time and shifts corners. So for opposite edges, run it, reposition to back and right, and run it again.
## Step 6: Position yellow corners
Keep yellow on top and the 4 yellow edges aligned. A corner is **home** when its three colours match the three centres around it (yellow plus two sides), even if yellow faces sideways.
### 6A. All 4 corners are home
Do nothing. Go to Step 7.
### 6B. 1 corner is home
Hold it at front-right-top and run Niklas. If the other 3 are still wrong (they need to cycle the other way), keep the same corner there and run it once more.
= U R U' L' U R' U' L
### 6C. 0 corners are home
Hold any side in front and run Niklas once. At least 1 corner will now be home. Move it to front-right-top and follow 6B. The demo shows the 6B case.
= U R U' L' U R' U' L
! ⚠️ Do not leave U turned after hunting for matches; it breaks the aligned edges from Step 5.
! Do not physically twist corners with your fingers during normal solving.
! Niklas moves 3 corners and can also twist them. Leave the yellow-side-down twisting for Step 7.
## Step 7: Twist the final corners
Flip the cube so **white is on top and yellow on the bottom**. Pick one front colour (for example blue) and **keep it facing you** until the cube is finished. Look only at the bottom-front-right corner.
### 1. Set up
If that corner's yellow already faces down, turn only D until an unsolved corner sits there.
### 2. Twist the corner
Run R U R' U' in full 4-move cycles until yellow faces down (2 or 4 cycles). Check underneath after each completed U'. If counting feels tricky, just do this.
**Yellow faces Right:** two cycles.
=w R U R' U' x2
**Yellow faces Front, shortcut:** U R U' R' twice, instead of R U R' U' four times.
=w U R U' R' x2
With the shortcut, always finish the final R' before turning D.
### 3. Next corner
Turn **only D** to bring the next unsolved corner to the front-right. Repeat for all remaining twisted corners (2, 3 or 4).
### 4. Final alignment
After the last corner, the upper layers restore automatically. Turn D once more if needed so all colours line up.
! **Trap 1, skipping the final U':** even if yellow faces down right after R', do the 4th move (U') before turning D, or the cube will scramble.
! **Trap 2, rotating the cube:** never rotate it in your hands between corners. Keep the front locked and use D.
! **Trap 3, temporary scramble:** top and middle layers look scrambled after the first corner. Ignore them; they resolve when all twisted corners are done.
! **Trap 4, only 1 twisted corner at the very end:** no move sequence can fix it. That corner was physically twisted. Gently twist it by hand until yellow faces down.
## Quick reference
### Handling habits
- Always anchor on centre pieces, never movable corners or edges.
- Use finger tricks rather than whole-hand grabs when possible: left thumb on front centre, left middle or ring finger on back centre, right index flicks U, left index flicks U'.
### Never do
- Do not stop R U R' U' after 3 moves (at R') in Step 7; always finish U'.
- Do not rotate the whole cube between corners in Step 7; turn only D.
- Do not leave U displaced in Step 6 after checking corner positions.
- Do not confuse clockwise turns with prime turns, especially L going down and L' going up.
- Do not force or physically twist corners during normal turns.
### Impossible cube fixes (physical piece errors)
- **1 yellow edge flipped in Step 4:** pop that edge out, flip it and reinsert it.
- **2 edges swapped in Step 5:** this is normal. Sune solves it (case 5B).
! The real warning sign is exactly 2 corners home in Step 6 while all edges are aligned.
- **1 corner twisted in Step 7:** gently twist it by hand until yellow faces down.
! **Careful!** Use physical fixes only after following every step carefully and the cube still cannot be solved. 99% of the time an "impossible" state is just a missed U turn or a corner or edge in the wrong spot.
`;
