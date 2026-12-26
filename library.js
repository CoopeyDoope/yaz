/* Muscle map artwork: half-bodies in a 100 x 212 box, mirrored about x = 50. */
const BODY = {
  skin: 'M50 22L54.4 23C54.6 34 57 36.6 63 38.2C70 39.4 74.6 43 75.6 50C76.6 58 78 66 79.6 74C81.6 82 83.6 91 85.4 100C87.6 104 87.8 110 85.4 113.6C82.6 113.6 80.8 108 80.4 102C77.8 93.6 74 84.6 72.6 76.4C71 69 69.8 63 68 57C67.2 65 64.6 72 63.4 79.4C63.6 87 68.8 93 70.4 102.6C72 114 70 128 66.6 141C65.2 147 65.6 151 66.2 156C67.4 165 65 177 62.8 189C62.2 195 62.6 199 64.6 203.4C65.6 207 61 208.6 57 208C55.4 207 56 200 56 195C55 181 54 169 54.4 157C54.6 150 54 143 53 134C52 126 51.2 118 50 112Z',
  head: 'M50 2.6C56 2.6 59.4 7 59.2 13.4C59 20.4 55 26.6 50 26.6Z',
  bun: 'M50 -6.4C53.4 -6.4 55.6 -4 55.6 -1.2C55.6 1.8 53.4 4 50 4Z',
  front: {
    shoulders: 'M64.4 39.4C70 40.4 74 43.8 74.8 50C75.2 53.6 74.6 56 73.6 57.4C70.6 54.8 67.6 48.6 64.4 39.4Z',
    chest: 'M50.8 42.6C55 40 60.6 39.8 63.6 42.6C66.6 47 68.2 52 66.4 55.6C62 60 54.6 59.6 50.8 56.4Z',
    biceps: 'M69.4 57C71.4 58.8 73.6 59 75.6 58.4C76.6 63.6 77.4 68.4 78.2 72.8C76.8 75.2 74.6 75.4 73.4 74.2C71.8 68 70.6 62.6 69.4 57Z',
    core: 'M50.8 61C55 62.6 60 62.4 65 60.2C64 67 62.4 73 61.8 79.6C62 86 63.6 89.6 64.4 92.6C60 97 55 103 50.8 107.6Z',
    inner: 'M51.2 111.6C53.6 113.6 56 119 56.8 126C57.2 132 56.6 138 55.4 142C54 134 52.6 122 51.2 111.6Z',
    quads: 'M54.4 109.6C58.6 103.6 64.4 99 68.6 99.4C70.8 112 68.8 127.4 65.6 140C63 144 59.4 144.6 57.2 142.6C58.8 134 59.2 120 54.4 109.6Z',
    calves: 'M62.6 156C64.4 154.6 65.4 156 65.6 159C66 167 64.2 176 62.2 183C61.2 175 61.4 164 62.6 156Z',
  },
  back: {
    shoulders: 'M64.4 39.4C70 40.4 74 43.8 74.8 50C75.2 53.6 74.6 56 73.6 57.4C70.6 54.8 67.6 48.6 64.4 39.4Z',
    upperback: 'M50.8 30L53.6 31C54.2 36 57.6 38.4 63 39.6C65 44 65 47.6 62.4 51C57.6 54.6 53.6 60 50.8 66Z',
    lats: 'M51.6 67.4C54 61.6 58.6 56 65 50.6C66.4 52.4 67.2 54.6 67.2 57C66.4 65 63.8 72 62.6 79C58.4 82.6 54.6 86 51.6 90Z',
    triceps: 'M69.4 57C71.4 58.8 73.6 59 75.6 58.4C76.6 63.6 77.4 68.4 78.2 72.8C76.8 75.2 74.6 75.4 73.4 74.2C71.8 68 70.6 62.6 69.4 57Z',
    glutes: 'M50.8 95.6C56 91.6 63.6 91.4 67.4 95.6C71 101.6 71 110 66 114.4C60.4 118.4 53.6 117 50.8 112Z',
    hamstrings: 'M53 118.6C58 120.6 64.6 119.8 69.4 114.8C69.2 124 67.6 133 65.6 140.6C62.4 144.4 58 144.4 55.6 141.6C54.8 134 54 126 53 118.6Z',
    calves: 'M55.6 156C58 151.4 63.2 151.4 65.4 156C66.6 165 64.4 174.6 61.8 180.6C60 182.6 57.8 181.6 57 178.6C55.6 170.6 55.2 163 55.6 156Z',
  },
};

const MUSCLES = {
  glutes: 'Glutes', quads: 'Quads', hamstrings: 'Hamstrings', inner: 'Inner thighs', calves: 'Calves', core: 'Core',
  chest: 'Chest', shoulders: 'Shoulders', triceps: 'Triceps', biceps: 'Biceps', upperback: 'Upper back', lats: 'Lats',
};

/* Exercise library: main muscles, helpers, how to do it, the one thing to remember.
   kind: 'w' weight and reps (default), 'bw' reps only, 'timed' seconds only. */
const LIB = {};
const lib = (name, p, s, how, tip, o = {}) => { LIB[name.toLowerCase()] = { name, p: p.split(' '), s: s ? s.split(' ') : [], how, tip, ...o }; };

// Legs and glutes
lib('Barbell back squats', 'quads glutes', 'hamstrings core', ['Set the bar just below shoulder height and rest it across your upper back, not your neck.', 'Feet about shoulder width, toes turned out slightly.', 'Breathe in, then sit down between your hips with your chest up.', 'Push the floor away to stand.'], 'Set the safety bars just below your lowest point.', { bar: true });
lib('Hack squat', 'quads', 'glutes', ['Back and hips flat on the pad, feet shoulder width on the plate.', 'Release the safety handles.', 'Lower slowly until your thighs are about level with the plate.', 'Push through your whole foot without snapping your knees straight.'], 'Feet higher on the plate brings in more glutes.');
lib('V-squat machine', 'quads glutes', 'hamstrings', ['Shoulders under the pads, back against the support.', 'Feet a little forward and shoulder width.', 'Sit down and back, keeping your heels planted.', 'Drive up, stopping just short of locked knees.'], 'If your heels lift, move your feet further forward.');
lib('Leg press', 'quads glutes', 'hamstrings', ['Sit with your lower back and hips flat on the seat.', 'Feet shoulder width in the middle of the plate.', 'Bring your knees towards your chest under control.', 'Push away, keeping a slight bend at the top.'], 'Stop lowering if your hips start to curl off the seat.');
lib('Leg extensions', 'quads', '', ['Line your knees up with the machine’s pivot.', 'Pad rests just above your feet.', 'Straighten your legs and squeeze for a second.', 'Lower for a slow count of three.'], 'Hold the handles so your hips stay down.');
lib('Leg curls', 'hamstrings', 'calves', ['Line your knees up with the machine’s pivot.', 'Pad sits just above your heels.', 'Curl your heels towards you without lifting your hips.', 'Return slowly, all the way.'], 'The slow way back is where most of the work happens.');
lib('Bulgarian split squats', 'glutes quads', 'hamstrings', ['Rest the top of your back foot on a bench behind you.', 'Step the front foot far enough forward to keep the heel down.', 'Drop straight down until the front thigh is about level.', 'Drive up through the front heel.'], 'Lean forward slightly to feel it more in your glutes.', { side: true });
lib('Calf raises', 'calves', '', ['Balls of your feet on the edge, heels hanging off.', 'Lower until you feel a stretch.', 'Rise as high as you can and pause.', 'Lower slowly.'], 'Pause at the top and bottom so you’re not bouncing.');
lib('Hip abductor', 'glutes', '', ['Sit back with the pads on the outside of your knees.', 'Push your knees apart as far as is comfortable.', 'Hold for a second.', 'Let them return slowly without the stack touching down.'], 'Leaning forward a little shifts it further into the glutes.');
lib('Hip adductor', 'inner', '', ['Set the start width to a gentle stretch, no more.', 'Pads on the inside of your knees.', 'Squeeze your knees together and hold for a second.', 'Open slowly.'], 'Start narrower than you think and widen over time.');
lib('Hip thrust machine', 'glutes', 'hamstrings', ['Upper back on the pad, belt or bar across your hips.', 'Feet flat, so your shins are upright at the top.', 'Drive your hips up until your body is level from shoulders to knees.', 'Squeeze, then lower with control.'], 'Keep your chin tucked and ribs down so your back doesn’t arch.');
lib('Standing hip thrust machine', 'glutes', 'hamstrings', ['Stand with the pad across the front of your hips.', 'Soft knees, hinge back at the hips.', 'Push your hips forward and squeeze hard.', 'Go back slowly for the stretch.'], 'Move from your hips, not your lower back.');
lib('Cable glute kickbacks', 'glutes', 'hamstrings', ['Clip the ankle strap to the lowest pulley and hold the frame.', 'Lean forward slightly with a soft standing knee.', 'Sweep your leg back until your glute is tight.', 'Return slowly, then swap legs after the set.'], 'Small and controlled beats high and swinging.');
lib('Goblet squats', 'quads glutes', 'core', ['Hold one dumbbell upright against your chest.', 'Feet shoulder width, toes slightly out.', 'Sit down between your knees with your chest tall.', 'Stand by pushing the floor away.'], 'The weight in front helps keep you upright.');
lib('Dumbbell Romanian deadlifts', 'hamstrings glutes', 'upperback core', ['Stand tall with dumbbells in front of your thighs.', 'Soft knees, then push your hips straight back.', 'Slide the weights down your legs until your hamstrings feel tight.', 'Bring your hips forward to stand.'], 'Back stays flat. Stop at the stretch, not at the floor.');
lib('Walking lunges', 'glutes quads', 'hamstrings', ['Stand tall, dumbbells by your sides.', 'Take a long step and lower the back knee towards the floor.', 'Push through the front heel into the next step.', 'Keep your chest up.'], 'Longer steps work your glutes, shorter steps your quads.', { side: true });
lib('Glute bridges', 'glutes', 'hamstrings', ['Lie on your back, knees bent, feet flat.', 'Tuck your hips under slightly.', 'Lift until your body is level from shoulders to knees.', 'Squeeze for two seconds, then lower.'], 'If your hamstrings take over, bring your feet closer.');
lib('Seated calf raises', 'calves', '', ['Pads across your lower thighs, balls of your feet on the step.', 'Lower your heels into a stretch.', 'Press up and pause.', 'Lower slowly.'], 'Full range matters more than weight here.');

// Chest, shoulders, triceps
lib('Chest press machine', 'chest', 'shoulders triceps', ['Set the seat so the handles line up with mid-chest.', 'Shoulder blades back against the pad.', 'Press until your arms are nearly straight.', 'Come back slowly until you feel a stretch.'], 'Keep your shoulders down, away from your ears.');
lib('Incline press (Smith machine)', 'chest shoulders', 'triceps', ['Set the bench to a low incline, about 30 degrees.', 'Line the bar up with your upper chest.', 'Twist to unhook, then lower under control.', 'Press up and re-hook when finished.'], 'Set the safety stops just above your chest first.');
lib('Pec deck', 'chest', '', ['Seat height so your arms are level with your chest.', 'Slight bend in your elbows throughout.', 'Bring the handles together and squeeze.', 'Open slowly to a comfortable stretch.'], 'Think about hugging a big tree.');
lib('Cable chest fly', 'chest', 'shoulders', ['Pulleys at about shoulder height, one foot forward.', 'Arms wide with soft elbows.', 'Sweep your hands together in front of your chest.', 'Return slowly.'], 'Elbows stay at the same bend the whole time.');
lib('Shoulder press', 'shoulders', 'triceps', ['Hands start level with your ears or chin.', 'Back flat on the pad, ribs down.', 'Press overhead without shrugging.', 'Lower with control to the start.'], 'If your lower back arches, drop the weight a little.');
lib('Lateral raises', 'shoulders', '', ['Dumbbells by your sides, slight bend in your elbows.', 'Lift out to the sides to shoulder height.', 'Pause briefly.', 'Lower for a count of three.'], 'Lead with your elbows. Light weight works well here.');
lib('Upright rows', 'shoulders', 'upperback biceps', ['Hold the bar or cable with hands shoulder width apart.', 'Pull up close to your body, elbows leading.', 'Stop when your elbows reach shoulder height.', 'Lower slowly.'], 'Going no higher than your shoulders keeps it comfortable.');
lib('Tricep pushdowns', 'triceps', '', ['Pulley high, elbows tucked by your sides.', 'Push down until your arms are straight.', 'Squeeze for a second.', 'Let it rise until your forearms are about level.'], 'Only your forearms move.');
lib('Overhead tricep extensions', 'triceps', '', ['Hold the rope or dumbbell behind your head.', 'Elbows point forwards and stay close together.', 'Straighten your arms overhead.', 'Lower slowly for a deep stretch.'], 'Brace your middle so your back stays still.');
lib('Tricep machine', 'triceps', '', ['Line your elbows up with the machine’s pivot.', 'Upper arms flat on the pad.', 'Press until your arms are straight.', 'Return slowly.'], 'Pause at the bottom of each rep.');
lib('Assisted dips', 'triceps chest', 'shoulders', ['Set the assistance, then kneel on the pad.', 'Arms straight, shoulders down.', 'Lower until your elbows reach about 90 degrees.', 'Press back up.'], 'More weight on the stack means more help.', { assisted: true });
lib('Dumbbell chest press', 'chest', 'shoulders triceps', ['Lie on a flat bench, dumbbells above your chest.', 'Lower until your elbows are just below the bench.', 'Press up and slightly together.', 'Keep both feet planted.'], 'Bring your knees up to help you sit up at the end.');
lib('Press-ups', 'chest', 'triceps core', ['Hands just wider than your shoulders.', 'Body in one straight line.', 'Lower your chest towards the floor.', 'Push away without letting your hips sag.'], 'Hands on a bench makes it easier.', { kind: 'bw' });
lib('Cable lateral raises', 'shoulders', '', ['Low pulley, handle in the hand furthest from it.', 'Soft elbow, stand tall.', 'Lift out to shoulder height.', 'Lower slowly and swap sides after the set.'], 'The cable keeps tension on all the way down.', { side: true });
lib('Dumbbell shoulder press', 'shoulders', 'triceps', ['Sit with back support, dumbbells at ear height.', 'Press up until your arms are nearly straight.', 'Don’t let the weights drift behind you.', 'Lower under control.'], 'Turning your palms in slightly can feel nicer on the shoulders.');

// Back and biceps
lib('Assisted pull-ups', 'lats', 'biceps upperback', ['Set the assistance, then kneel on the pad.', 'Start with straight arms and pull your shoulders down.', 'Drive your elbows towards your ribs until your chin reaches the bar.', 'Lower all the way.'], 'More weight on the stack means more help.', { assisted: true });
lib('Lat pulldowns', 'lats', 'biceps upperback', ['Thigh pad snug, hands wider than your shoulders.', 'Lean back very slightly.', 'Pull the bar to your upper chest, elbows down.', 'Let it rise slowly to a full stretch.'], 'Pull with your elbows, not your hands.');
lib('Close-grip lat pulldowns', 'lats', 'biceps', ['Use the close V-handle, palms facing each other.', 'Chest up, slight lean back.', 'Pull the handle to the top of your chest.', 'Return slowly to straight arms.'], 'Keep your body still so your back does the work.');
lib('Seated cable rows', 'upperback lats', 'biceps', ['Feet on the plates, knees soft, sit tall.', 'Start with arms straight and shoulders relaxed forward.', 'Pull the handle to your stomach and squeeze your shoulder blades.', 'Return slowly.'], 'Don’t rock back and forth to move the weight.');
lib('Supinated cable rows', 'lats upperback', 'biceps', ['Hold a straight bar with palms facing up.', 'Sit tall with soft knees.', 'Pull low, towards your waist, elbows close.', 'Return slowly.'], 'Palms up brings your biceps in to help.');
lib('Chest-supported rows', 'upperback', 'lats biceps', ['Chest on the pad, feet planted.', 'Let your arms hang for a stretch.', 'Row up and squeeze your shoulder blades together.', 'Lower with control.'], 'Keep your chest on the pad the whole set.');
lib('Reverse pec deck', 'shoulders upperback', '', ['Face the pad with the handles at shoulder height.', 'Slight bend in your elbows.', 'Sweep your arms out and back.', 'Return slowly.'], 'Stop when your arms are level with your body.');
lib('Cable face pulls', 'upperback shoulders', 'biceps', ['Rope at about face height, take a step back.', 'Pull towards your forehead, hands moving apart.', 'Finish with your elbows high and wide.', 'Return slowly.'], 'Light and controlled. Great for posture.');
lib('Straight-arm cable pulldowns', 'lats', 'core', ['High pulley, step back, slight lean forward.', 'Arms nearly straight.', 'Sweep the bar down to your thighs.', 'Let it rise until you feel a stretch.'], 'Think about pushing the bar down and back.');
lib('Cable bicep curls', 'biceps', '', ['Low pulley, elbows by your sides.', 'Curl up without letting your elbows move forward.', 'Squeeze at the top.', 'Lower for a count of three.'], 'If you’re swinging, take a plate off.');
lib('Hammer curls', 'biceps', '', ['Dumbbells by your sides, palms facing in.', 'Curl up keeping your thumbs on top.', 'Pause.', 'Lower slowly.'], 'Elbows stay pinned to your sides.');
lib('Dumbbell rows', 'lats upperback', 'biceps', ['One hand and knee on a bench, back flat.', 'Let the dumbbell hang under your shoulder.', 'Pull it towards your hip.', 'Lower slowly, then swap sides after the set.'], 'Elbow goes to your back pocket.', { side: true });
lib('Dumbbell curls', 'biceps', '', ['Stand tall, dumbbells by your sides.', 'Curl up, turning your palms to face you.', 'Squeeze at the top.', 'Lower slowly.'], 'Alternate arms if both together is awkward.');

// Core
lib('Dead bugs', 'core', '', ['Lie on your back, arms up, knees over your hips.', 'Press your lower back gently into the floor.', 'Lower the opposite arm and leg together.', 'Come back to the middle and swap.'], 'Only go as low as you can with your back staying flat.', { kind: 'bw', side: true });
lib('Plank', 'core', 'shoulders glutes', ['Elbows under your shoulders, legs out behind.', 'Squeeze your glutes and brace your stomach.', 'Hold a straight line from head to heels.', 'Keep breathing.'], 'Drop to your knees if your hips start to sag.', { kind: 'timed' });
lib('Side plank', 'core', 'shoulders', ['Elbow under your shoulder, feet stacked.', 'Lift your hips into a straight line.', 'Hold, breathing steadily.', 'Swap sides.'], 'Bend your knees to make it easier.', { kind: 'timed', side: true });
lib('Cable crunches', 'core', '', ['Kneel facing a high pulley, rope by your ears.', 'Curl your ribs towards your hips.', 'Squeeze for a second.', 'Uncurl slowly.'], 'Your hips stay still. Only your middle bends.');

/* Which muscle, when the name isn’t in the library */
const GUESS = [[/adduct|inner/, 'inner'], [/calf/, 'calves'], [/curl.*leg|leg curl|hamstring|deadlift|rdl/, 'hamstrings'], [/glute|hip|kickback|bridge|abduct/, 'glutes'], [/squat|leg|lunge|step.?up/, 'quads'], [/tricep|dip|pushdown/, 'triceps'], [/curl|bicep/, 'biceps'], [/pulldown|pull.?up|chin.?up|lat /, 'lats'], [/row|face pull|shrug/, 'upperback'], [/chest|bench|fly|pec|press.?up|push.?up/, 'chest'], [/shoulder|lateral|delt|overhead/, 'shoulders'], [/plank|crunch|ab|core|sit.?up|twist|bug/, 'core']];

const WARMUPS = {
  lower: ['3 to 5 minutes on the bike or treadmill', '10 leg swings each side', '10 bodyweight squats', '10 glute bridges'],
  upper: ['3 to 5 minutes on the rower or cross-trainer', '10 arm circles each way', '10 wall slides', '10 light band or cable pull-aparts'],
  full: ['3 to 5 minutes on the cross-trainer', '10 arm circles each way', '10 bodyweight squats', '10 glute bridges'],
};

/* Sunday: one of each movement, 2 sets each. Mostly machines she already knows,
   so weights carry over, plus core work that the rest of the week doesn’t have. */
const SUNDAY = [['Leg press', 2, 12, 12], ['Chest press machine', 2, 10, 12], ['Seated cable rows', 2, 10, 12], ['Hip thrust machine', 2, 12, 12], ['Shoulder press', 2, 10, 12], ['Lat pulldowns', 2, 10, 12], ['Dead bugs', 2, 10, 10], ['Plank', 2, 30, 45]];
