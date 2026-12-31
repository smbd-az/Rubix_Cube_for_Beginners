// Guide text. ## section, ### case, - point, ! caution, + correction, = formula (=w white on top, | demo setup)
const GUIDE = `
## Start here
This is a complete step-by-step guide to solving the 3x3 Rubik's Cube. The shortcuts are placed inside the exact steps where you use them, and every case, caution and handling tip is included.
- You will solve the cube in **7 steps**:
- **Step 1:** Make the white cross
- **Step 2:** Place the white corners
- **Step 3:** Place the middle-layer edges
- **Step 4:** Make the yellow cross
- **Step 5:** Align the yellow edges
- **Step 6:** Place the yellow corners
- **Step 7:** Twist the last corners
- You need only **six core move sequences**. Each name is explained in the Notation lesson:
- **Right-hand trigger**
= R U R' U'
- **Left-hand trigger**
= L' U' L U
- **Cross sandwich**
= F R U R' U' F'
- **Sune**
= R U R' U R U2 R'
- **Niklas**
= U R U' L' U R' U' L
- **Corner turner**
= R' D' R D
- There are also **two shortcuts**. A shortcut does the same job as a longer set of moves, with fewer turns. Learn the normal way first. Use a shortcut only when your cube looks exactly like its picture in Step 2, 4 or 7.
- **Corner shortcut:** in Step 7, when yellow faces the front, these moves replace 16 moves with 8. Step 2 has its own 4-move version for white facing the front.
= D' R' D R x2
- **L-shape shortcut:** in Step 4, when the two yellow edges are at the left and the back. It takes 6 moves instead of 12.
= F U R U' R' F'
- Always **anchor on the centre pieces**. Do not turn the whole cube when turning U or D is enough. Never skip the final U' of R U R' U' when twisting corners.
- If the cube refuses to solve, check for pieces that are physically twisted or flipped.
! Do this physical flipped-piece check only when the cube cannot be solved by these rules **even though you made no mistake**.
## Notation
Each letter means one quarter turn (90°) of that face. **Without a prime, when you look straight at that face, its top goes to your right.**
### Basic necessary notations
- **R (Right):** the right side goes up (away from you).
- **L (Left):** the left side comes down (towards you).
- **U (Up):** the top layer turns to your left.
- **D (Down):** the bottom layer turns to your right.
- **F (Front):** the front face turns to your right, like turning a steering wheel to the right.
- **B (Back):** seen from the front, the top of the back face goes to your left.
- **Prime ('):** the same quarter turn the opposite way. R' goes down, U' goes to your right and F' turns to your left.
- **Number 2:** turn the face twice (180°), in either direction, for example R2, U2 or F2.
**Memory aids** (a prime reverses each one):
- **R** rises and **L** lowers.
- **U** goes left and **D** goes right.
- **F** turns to your right, and at the top **B** goes to your left (as seen from the front).
Tap any turn to see it on the cube.
@turns
### Whole-cube rotations
- **y:** turn the whole cube to your left. The right face comes to the front and the front moves to the left.
- **y':** the opposite. The left face comes to the front and the front moves to the right.
### Right-hand trigger
A trigger is a short move that you repeat quickly with one hand, like pulling a trigger. This one is done with the right hand: right up, top left, right down, top right.
= R U R' U'
### Left-hand trigger
The mirror image of the right-hand trigger, done with the left hand: left up, top right, left down, top left.
= L' U' L U
### Cross sandwich
The right-hand trigger sits between F and F', like a filling between two slices of bread. That is why it is called a sandwich. You use it to make the yellow cross: front turns to your right, right-hand trigger, front turns back to your left.
= F R U R' U' F'
### Sune (edge cycle)
Sune is a traditional nickname from the cubing community, like a person's name. It describes nothing, so simply learn it as a label. You use it to align the yellow edges: right up, top left, right down, top left, right up, top twice, right down.
= R U R' U R U2 R'
### Niklas (corner cycle)
Niklas is another traditional cubing nickname, learned as a label in the same way. You use it to place the yellow corners: top left, right up, top right, left up, top left, right down, top right, left down.
= U R U' L' U R' U' L
### Corner turner
It twists the corner at the front-right-top while the other layers move away and come back. You use it in Step 7: repeat it until the yellow sticker faces up. The name simply says what it does.
= R' D' R D
### Advanced notations
You do not need these to finish this guide. Faster methods and other algorithm lists use them, so you can learn them later.
- **x, y, z (cube rotations):** x turns the whole cube like R, y like U and z like F.
- **M, E, S (middle layers):** M is the layer between L and R and turns like L. E is the layer between U and D and turns like D. S is the layer between F and B and turns like F. E and S are rarely used, because other turns can replace them.
- **u, d, l, r, f, b (two-layer turns):** turn the face and the middle layer next to it together, in the same direction as the capital letter.
Try a famous pattern: turn every face twice, in this order, to make a checkerboard.
= F2 B2 U2 D2 L2 R2
### Shortcut: four triggers in eight moves
When a white or yellow corner needs R U R' U' four times, do U R U' R' twice instead: top left, right up, top right, right down. That is 8 moves instead of 16.
Use it in Step 7 when yellow faces Front.
= U R U' R' x2
### Shortcut: yellow cross from the L-shape
With the L in the back-left, run this once instead of the cross sandwich twice.
= F U R U' R' F'
## Piece names
A standard 3x3 cube has **26 physical pieces** of three types. Every step depends on knowing which type you are looking at. You can recognise each type by where it sits and by how many coloured stickers it has.
@pieces
- **Centres (6, one sticker each):** exactly in the middle of each face (Up, Down, Left, Right, Front and Back). Centres **never move** relative to each other, so a centre tells you the colour of its whole face. In the standard colour scheme, white is opposite yellow, red is opposite orange and blue is opposite green.
- **Edges (12, two stickers each):** in the middle of each of the 12 edges, between two neighbouring centres. An edge never touches a corner. It belongs between the two centres that match its stickers: a red-blue edge goes between the red centre and the blue centre.
- **Corners (8, three stickers each):** at the 8 outer corners, where three faces meet. A corner belongs where its three matching centres meet: a white-red-blue corner goes where the white, red and blue centres meet.
### Why piece type matters in every step
- **Step 1:** white edges (2 colours) go around the white centre, matching the side centres.
- **Step 2:** white corners (3 colours) go between their 3 matching centres.
- **Step 3:** top edges with no yellow go to the middle layer, between the 2 matching centres.
- **Step 4:** look only at the 4 top edges. Ignore all corners.
- **Step 5:** match the side colour of each yellow edge with the centre below it.
- **Step 6:** check each top corner sits between its 3 centres. Yellow may face any way.
- **Step 7:** turn yellow up, one corner at a time, at front-right-top.
## Step 1: White cross
Your goal is to place the 4 white edges around the white centre. The side colour of each edge must also match the centre next to it (red, blue, orange or green). There is no formula to memorise here. Work on one edge at a time.
### Before you start
- **Hold:** white centre at the bottom, yellow centre on top. Centres never move, so they show where everything belongs.
- **An edge** has 2 stickers. You need the 4 edges that have white.
- **Home:** the white-blue edge belongs at the bottom, under the blue centre. The other three work the same way.
- Bring the edge above or beside the place where it belongs, and match its side colour with that centre.
- **For each edge:** find it, see which way white faces, do the matching case below, then check both colours.
### 1A. Right spot but flipped (hardest)
The edge is in the correct place, but white is on the side and the other colour is underneath. Turn that face twice (F2) to bring the edge to the top, then do U' R' F R to put it back the right way round.
= F2 U' R' F R
### 1B. Top layer, white facing sideways
Hold the edge directly above its home. If a white edge is sitting in the wrong place at the bottom, first turn that face twice to bring it up, then solve it from the top.
= U' R' F R
### 1C. White edge in the middle layer
Turn the face that shows the other colour (not white) once (90°), in the direction that sends the white sticker down to the white centre. White on the right: F. White on the left: F'.
= F
= F'
If its home is under a different centre: turn D to bring that home under the face you will turn, make the one turn, then turn D back. Your finished edges stay safe.
= D' F D
### 1D. White at the bottom, under the wrong centre
If it is your first white edge, just turn D until it sits under its own centre.
= D'
If other white edges are already correct, do not turn D alone. Turn that face twice to lift the edge up, turn U until it is above its home, then turn the home face twice.
= R2 U F2
### 1E. Top layer, white facing up (easiest)
Turn U until the side colour matches the centre below it, then turn that face twice (180°).
= F2
! Always match pieces to the **centres**, because centres never move. Never match them to corners or edges, which can still move.
## Step 2: White corners
Keep white on the bottom. Now place the 4 white corners, one at a time, so that white faces down and both side colours match their centres. This completes your first layer.
### 2A. Corner stuck in the bottom layer (wrong spot or twisted)
Hold that corner at the front-right and do R U R' U' once. This lifts it into the top layer. Then turn U to bring it above its correct place, and finish with 2B, just below.
Read the three colours of the corner before you move it. They tell you exactly where it belongs.
= R U R' U' | U R U' R' x2
### 2B. Corner in the top layer
First, turn U until the corner sits directly above the place where its three colours belong. Then check which way its white sticker faces.
**If the white sticker faces Top:** do this three times.
= R U R' U' x3
**If the white sticker faces Front:** do this once.
= U R U' R'
**If the white sticker faces Right:** do this once.
= R U R' U'
Not sure which case you have? Repeat R U R' U' (1 to 5 times) until the corner drops in with white facing straight down. This always works.
Why the counts differ: each round of R U R' U' turns the corner a little, so the number of rounds depends on where its white sticker starts. Right needs 1 round, Top needs 3 rounds and Front needs 5 rounds. For Front there is a faster way: do U R U' R' once. It does the same work in the opposite direction.
! **Finish all 4 moves every time.** Do not stop halfway just because you can already see white. This applies to the shortcut too.
## Step 3: Middle layer edges
- Keep white on the bottom.
- Look only at the 4 edges in the top layer (ignore the corners). Pick one that has **no yellow** on either sticker.
- Turn U until the front colour of the edge matches the front centre. You will see an upside-down "T" on the front.
- Now look at its top colour. Does it match the right centre or the left centre?
- **Check the middle layer too:** if an edge is stuck there, do the three Stuck cases first. **All three use the one 3A formula shown further down, so there is nothing new to memorise.** Their animations are only examples: the turns in between depend on your colours.
### Stuck 1: two middle edges need to swap
First take one of the two wrong edges out with the 3A formula. Insert it where it belongs (this pushes the second edge up to the top). Then insert the second edge into its own place.
= U R U R' U' y L' U' L U
### Stuck 2: wrong middle slot
The edge belongs to a different slot, so its colours do not match the two centres beside it. Hold that slot at the front-right and do the formula with any top edge. The wrong edge comes out. Turn U until its front colour matches the centre, then use 3A or 3B again, whichever is needed.
= U R U R' U' y L' U' L U
### Stuck 3: right slot but flipped
The edge is in the right slot, but its colours are the wrong way round. Hold that slot at the front-right and do the formula with any yellow edge on top. Your edge pops up into the top layer. Turn U until its front colour matches the centre, then use 3A or 3B again, whichever is needed.
= U R U R' U' y L' U' L U
### 3A. The edge piece must go to the RIGHT
First, move the edge away from where it needs to go (U, top to the left). Do the right trigger. Turn the whole cube so the right face comes to the front (y). Then do the left trigger.
= U R U R' U' y L' U' L U
### 3B. The edge piece must go to the LEFT
First, move the edge away from where it needs to go (U', top to the right). Do the left trigger. Turn the whole cube so the left face comes to the front (y'). Then do the right trigger.
= U' L' U' L U y' R U R' U'
**Memory rule:** move it away, use the trigger on that side, turn the cube towards that side, then use the trigger of the other hand.
! Pick only top edges with **no yellow at all**. You cannot swap two middle edges in one go: always take one out first.
## Step 4: Yellow cross
White stays on the bottom and yellow is on top. Look straight down and **ignore all 4 corners**. Look only at the yellow centre and the 4 edges around it. You will see one of four shapes. If you see anything else, check Steps 1 to 3 again.
### Shape 1: If there's a yellow Dot:
**No yellow edges face up.** Hold any side in front and do the cross sandwich. This turns the Dot into an L-shape. Then turn U until the L-shape sits at 9 and 12 o'clock, and continue with Shape 2.
= F R U R' U' F' | F R U R' U' F' U2 F R U R' U' F' F R U R' U' F'
### Shape 2: If there's a yellow L-shape:
**Two neighbouring yellow edges face up.** Turn U until the two yellow edges sit at 9 and 12 o'clock (pointing left and back, not front-right). Then choose one of two paths.
**Shortcut (quickest):** first check that the two yellow edges are at the left and the back. Then do these 6 moves one time. The full yellow cross appears, and you can go to Step 5.
= F U R U' R' F'
**Without the shortcut you need more moves: two rounds instead of one.** Round 1: do the cross sandwich once. You get a Line, not the cross yet (if it does not run left to right, turn U until it does). Round 2: do the cross sandwich again, and now you have the Cross. The shortcut reaches the Cross in one round: 6 moves instead of 12.
= F R U R' U' F' | F R U R' U' F' x2
### Shape 3: If there's a yellow Line:
**Two opposite yellow edges face up.** Turn U until the line runs from left to right (9 to 3 o'clock), then do the cross sandwich once.
= F R U R' U' F'
### Shape 4: If there's a yellow Cross:
**All 4 yellow edges face up.** This step is complete. Go to Step 5.
! **Wrong L-shape angle:** if the L-shape is at the front-right instead of the back-left, neither formula will make the cross cleanly, and you can end up back at the Dot. Turn U first.
! **Vertical line:** if the line runs from front to back (12 to 6 o'clock), the cross sandwich will not make the cross. Turn U once first.
! **Forgetting F':** if you stop after the last U', the front face stays turned and the white layer is broken. Always finish with F'.
! **1 or 3 yellow edges:** this is impossible on a standard cube, which always shows 0, 2 or 4. One edge was flipped by hand: take it out, flip it the right way and put it back.
## Step 5: Align yellow edges
Keep yellow on top and ignore the 4 top corners. Match only the side colour of each yellow edge with the centre below it. Turn U one click at a time and count the matches. At least two edges will always match.
### 5A. 2 opposite edges match
Hold the cube so one matching edge is at the front and the other at the back. Do Sune once. This gives you 2 matching edges next to each other. Hold them at the back and right, do Sune again, then turn U until all 4 match. The demo shows this second, adjacent case.
= R U R' U R U2 R' U
### 5B. 2 adjacent edges match
Hold the cube so one matching edge is at the back and the other is on the right (the two that do not match are at the front and left). **Do Sune, then turn U, U' or U2 until all 4 edges match.**
= R U R' U R U2 R' U
### 5C. All 4 match
Do nothing. Go to Step 6.
! Do not worry about the corner colours here. The corners will move while the edges cycle.
! Do not turn the whole cube in the middle of a formula. Fix your starting position, finish the formula, then adjust with U.
! Sune moves 3 edges at a time and shifts the corners as well. That is why opposite edges need two rounds: first make them adjacent, then place them at the back and right and do it again.
## Step 6: Position yellow corners
Keep yellow on top and keep the 4 yellow edges aligned. A corner is **home** when its three colours match the three centres around it (yellow plus two side colours), even if its yellow sticker faces sideways. You will find 4, 1 or 0 corners home. If you count exactly 2, turn U and check that all 4 edges are still aligned.
### 6A. 0 corners are home
Hold any side in front and do Niklas once. After this, at least 1 corner will be home. Move that corner to the front-right-top and follow 6B. The demo shows the 6B case.
= U R U' L' U R' U' L
### 6B. 1 corner is home
Hold the cube so that corner is at the front-right-top and do Niklas. If the other 3 corners are still not home (they need to cycle the other way), keep the same corner there and do Niklas once more.
= U R U' L' U R' U' L
### 6C. All 4 corners are home
Do nothing. Go to Step 7.
! ⚠️ Do not leave U turned after you look for matching corners. A turned U breaks the edges you aligned in Step 5.
! Never twist corners with your fingers while solving.
! Niklas moves 3 corners and can also twist them. That is fine. Turning the yellow stickers up is the job of Step 7.
## Step 7: Twist the final corners
Keep yellow on top and keep your front colour. **Do not turn the whole cube during this step.** Look at the corner at the front-right-top. You will fix the corners one at a time with the Corner turner.
! **Do not panic, your cube is fine:** after the first corner the lower layers will look completely scrambled. This is normal. Keep doing the correct formula and do not try to repair them. When every corner is done, everything comes back.
### 1. Choose the corner
If the yellow sticker of the front-right-top corner already faces up, turn U until a corner that is not yet right sits there. If all 4 yellow stickers already face up, go to the final alignment.
### 2. Turn the corner the right way
Do R' D' R D in full 4-move cycles until the yellow sticker faces up (it takes 2 or 4 cycles). Look at the top after each full cycle. If you lose count, simply keep doing full cycles and stop as soon as yellow faces up after the last D.
**If yellow faces Right:** do this for 2 cycles.
= R' D' R D x2
**If yellow faces Front, use the shortcut:** do D' R' D R two times. It gives the same result as doing R' D' R D four times, with half the moves.
= D' R' D R x2
One cycle of the shortcut is 4 moves: D', R', D, R.
Always finish the last move (R). Only after that, turn the top layer (the U move).
### 3. Next corner
Turn **only the top layer (U)** to bring the next unfinished corner to the front-right-top. If the corner that arrives already has yellow on top, leave it and turn U again, until a corner without yellow on top arrives. Repeat until all four show yellow on top. The lower layers come back by then; if the top layer is only shifted, turn U to finish the whole cube.
### 4. Final alignment
When the last corner is done, the lower layers fall back into place by themselves. Turn U once more if needed so all the colours line up.
! **Stopping before the cycle is complete:** even if yellow already faces up after R' D' R, do the 4th move (D) before you turn U. If you skip it, the cube will scramble.
! **Rotating the cube:** never turn the whole cube in your hands between corners. Keep the front colour locked and use U.
! **Only 1 twisted corner at the very end:** no formula can fix this. That corner was physically twisted. Gently twist it by hand until yellow faces up.
## More useful things to know
### Handling habits
- Always anchor on the centre pieces, never on corners or edges, which can move.
- Use finger tricks instead of gripping the whole cube when you can: left thumb on the front centre, left middle or ring finger on the back centre, right index finger flicks U and left index finger flicks U'.
- Hold lightly: thumbs on the front, middle or ring fingers on the back, index fingers free above the top.
- R and R': turn the right layer with your right wrist. L and L': use your left wrist.
- U2: flick with the right index finger, then the right middle finger.
- D: push the bottom layer at the back with the right ring finger. D': use the left ring finger.
- Line up each turn fully before the next one, so the cube does not jam.
### Never do
- Do not stop R' D' R D after 3 moves (at R) in Step 7. Always finish the D.
- Do not rotate the whole cube between corners in Step 7. Turn only U.
- Do not leave U turned in Step 6 after you check the corner positions.
- Do not mix up clockwise turns and prime turns, especially L going down and L' going up.
- Do not force the cube or twist corners with your fingers during normal turns.
### Impossible cube fixes (physical piece errors)
- **1 yellow edge flipped in Step 4:** take that edge out, flip it and put it back.
- **2 edges swapped in Step 5:** this is normal, so do not take anything apart. Sune solves it (case 5B).
! The real warning sign of two pieces swapped by hand is exactly 2 corners home in Step 6 while all 4 edges are aligned.
- **1 corner twisted in Step 7:** gently twist it by hand until yellow faces up.
! **Careful!** Use these physical fixes only after you have followed every step carefully and the cube still cannot be solved. In 99% of cases an "impossible" state is just a missed U turn, or a corner or edge in the wrong place.
## Try your own formula
Not sure yet which way each notation turns? Build your own sequence here, then press the OK button. The cube will show every move for you, starting from a solved cube. Use the undo button to see how to go back.
@playground
## Solve from photos
Stuck? Take six photos of your cube and this page will read the colours and check them with you. Your photos are never saved or sent anywhere: only 54 colour values are kept in this page while you use it, and they disappear when you close it. Please try the lessons yourself first. You will learn much more by solving the cube yourself, step by step.
@camera
`;
