/* AbilityFit — Condition Data */
const CONDITIONS = [
  {id:'lower_limb',label:'Lower Limb Disability',desc:'Leg amputation, paralysis, knee injury',icon:'fa-wheelchair-move'},
  {id:'upper_limb',label:'Upper Limb Disability',desc:'Arm amputation, limited arm mobility',icon:'fa-hand'},
  {id:'spinal',label:'Spinal Cord Injury',desc:'Wheelchair user, spinal injury',icon:'fa-wheelchair'},
  {id:'visual',label:'Visual Impairment',desc:'Low vision or blindness',icon:'fa-eye-low-vision'},
  {id:'chronic_pain',label:'Chronic Pain / Fibromyalgia',desc:'Persistent pain conditions',icon:'fa-bolt'},
  {id:'neuro',label:'Neurological Condition',desc:'MS, Parkinson\'s, Stroke recovery',icon:'fa-brain'},
  {id:'hearing',label:'Hearing Impairment',desc:'Deaf or hard of hearing',icon:'fa-ear-deaf'},
  {id:'other',label:'Other / Multiple',desc:'Multiple or unlisted conditions',icon:'fa-puzzle-piece'}
];

const WORKOUTS = {
lower_limb: {
  days:[
    {day:'Day 1',title:'Upper Body Strength',exercises:[
      {name:'Seated Shoulder Press',duration:'3 sets × 10 reps',difficulty:'Moderate',targets:['Shoulders','Triceps'],steps:['Sit upright in a sturdy chair with feet flat or secured.','Hold a weight in each hand at shoulder height, palms facing forward.','Press both arms straight up until they are fully extended.','Lower slowly back to shoulder height and repeat.'],mod:'If balance is a concern, use a chair with back support. Start with light weights or water bottles.'},
      {name:'Resistance Band Chest Pull',duration:'3 sets × 12 reps',difficulty:'Easy',targets:['Chest','Upper Back'],steps:['Hold a resistance band with both hands at shoulder width.','Extend arms in front of you at chest height.','Pull the band apart by squeezing shoulder blades together.','Slowly return to start and repeat.'],mod:'Anchor the band to a door handle if grip strength allows. Use a lighter band to start.'},
      {name:'Seated Bicep Curls',duration:'3 sets × 12 reps',difficulty:'Easy',targets:['Biceps','Forearms'],steps:['Sit tall with a weight in each hand, arms at your sides.','Curl both weights up toward your shoulders, keeping elbows close.','Squeeze at the top, then lower slowly.','Repeat for all reps.'],mod:'Use one arm at a time if needed for stability. Rest the non-working arm on your thigh.'}
    ]},
    {day:'Day 2',title:'Core & Stability',exercises:[
      {name:'Seated Torso Rotation',duration:'3 sets × 15 reps per side',difficulty:'Easy',targets:['Obliques','Core'],steps:['Sit upright with hands clasped at chest height.','Rotate your torso slowly to the right, keeping hips stable.','Return to center, then rotate left.','One twist to each side counts as one rep.'],mod:'Hold a light weight or medicine ball for added resistance. Keep movement slow and controlled.'},
      {name:'Seated Leg Raises (if possible)',duration:'3 sets × 10 reps',difficulty:'Moderate',targets:['Core','Hip Flexors'],steps:['Sit at the edge of a chair, holding the sides for support.','Lift one knee toward your chest slowly.','Hold for 2 seconds at the top.','Lower and switch legs if applicable.'],mod:'If only one leg is mobile, focus on that side. Use a strap if help is needed to lift the leg.'},
      {name:'Dead Bug Modified',duration:'3 sets × 8 reps per side',difficulty:'Moderate',targets:['Deep Core','Lower Back'],steps:['Lie on your back with arms pointing to the ceiling.','Bend knees to 90 degrees (or as far as comfortable).','Slowly extend your right arm overhead while keeping core tight.','Return to start and switch sides.'],mod:'Skip the leg component if not possible. Focus entirely on arm movements while engaging your core.'}
    ]},
    {day:'Day 3',title:'Cardio & Endurance',exercises:[
      {name:'Seated Arm Ergometer / Arm Circles',duration:'10 minutes',difficulty:'Moderate',targets:['Shoulders','Cardiovascular'],steps:['Sit upright in your chair.','Extend arms to the sides at shoulder height.','Make large, controlled circles forward for 30 seconds.','Reverse direction for 30 seconds. Rest 15 seconds. Repeat.'],mod:'If shoulder mobility is limited, reduce range of motion. Use small hand weights to increase difficulty.'},
      {name:'Boxing Punches (Seated)',duration:'3 rounds × 1 minute',difficulty:'Easy',targets:['Shoulders','Core','Cardio'],steps:['Sit tall, fists at chin level.','Alternate punching forward — jab with left, cross with right.','Keep your core engaged and breathe steadily.','Rest 30 seconds between rounds.'],mod:'Add light wrist weights for extra challenge. Focus on speed and control.'}
    ]},
    {day:'Day 4',title:'Flexibility & Mobility',exercises:[
      {name:'Seated Forward Fold',duration:'Hold 30 seconds × 3',difficulty:'Easy',targets:['Lower Back','Hamstrings'],steps:['Sit at the edge of a chair.','Slowly fold forward from the hips, reaching toward the floor.','Let your head and neck relax.','Hold the stretch and breathe deeply.'],mod:'Only fold as far as comfortable. Place hands on your knees if the floor is too far.'},
      {name:'Upper Body Stretch Sequence',duration:'5 minutes',difficulty:'Easy',targets:['Shoulders','Chest','Neck'],steps:['Cross one arm across your chest and hold for 20 seconds. Switch.','Reach both hands behind your head and gently pull elbows back.','Tilt your head to each side, holding 15 seconds per side.','Roll shoulders backward 10 times slowly.'],mod:'Perform all stretches seated. Skip any movement that causes pain.'}
    ]},
    {day:'Day 5',title:'Strength Circuit',exercises:[
      {name:'Wheelchair Push-Ups / Chair Dips',duration:'3 sets × 8 reps',difficulty:'Challenging',targets:['Triceps','Chest','Shoulders'],steps:['Place hands on armrests or seat edge.','Lower your body by bending elbows to about 90 degrees.','Push back up to the starting position.','Keep movements slow and controlled.'],mod:'Only lower as far as comfortable. Use a spotter or wall for support if needed.'},
      {name:'Lateral Raises',duration:'3 sets × 12 reps',difficulty:'Easy',targets:['Shoulders','Upper Traps'],steps:['Hold light weights at your sides while seated.','Raise arms out to the sides until parallel with shoulders.','Hold for 1 second at the top.','Lower slowly back down.'],mod:'Use resistance bands if gripping weights is difficult. Reduce range if shoulder mobility is limited.'}
    ]}
  ],rest:{title:'Active Rest Days',desc:'Focus on gentle stretching, deep breathing, and hydration. Take a short roll outside if weather permits. Listen to your body — rest is when your muscles repair and grow stronger.'}
},
upper_limb: {
  days:[
    {day:'Day 1',title:'Lower Body Strength',exercises:[
      {name:'Bodyweight Squats',duration:'3 sets × 12 reps',difficulty:'Moderate',targets:['Quads','Glutes','Hamstrings'],steps:['Stand with feet shoulder-width apart.','Lower your hips back and down as if sitting in a chair.','Keep your chest up and knees over toes.','Push through your heels to stand back up.'],mod:'Use a wall or railing for balance if needed. Reduce depth if uncomfortable.'},
      {name:'Lunges (Stationary)',duration:'3 sets × 10 per leg',difficulty:'Moderate',targets:['Quads','Glutes','Calves'],steps:['Step one foot forward about 2 feet.','Lower your back knee toward the floor.','Keep your front knee over your ankle.','Push back up and alternate legs.'],mod:'Hold onto a counter for balance. Step width can be adjusted to comfort.'},
      {name:'Glute Bridges',duration:'3 sets × 15 reps',difficulty:'Easy',targets:['Glutes','Hamstrings','Core'],steps:['Lie on your back with knees bent, feet flat on the floor.','Press through your heels to lift hips toward the ceiling.','Squeeze your glutes at the top for 2 seconds.','Lower slowly and repeat.'],mod:'Place arms at your sides for stability. Use a pillow under your head for comfort.'}
    ]},
    {day:'Day 2',title:'Core Focus',exercises:[
      {name:'Plank Hold',duration:'3 sets × 20–30 seconds',difficulty:'Moderate',targets:['Core','Shoulders'],steps:['Start on your forearms and toes (or knees).','Keep body in a straight line from head to heels.','Engage your core and breathe steadily.','Hold as long as you can with good form.'],mod:'If forearm support is difficult, do a wall plank standing. Use a foam pad under forearms if pressure is an issue.'},
      {name:'Bicycle Crunches (Modified)',duration:'3 sets × 12 per side',difficulty:'Moderate',targets:['Obliques','Core'],steps:['Lie on your back with knees bent.','Place hands behind your head or at your sides.','Bring one knee toward your chest while twisting torso.','Alternate sides in a pedaling motion.'],mod:'Keep hands at your sides if arm placement is difficult. Focus on the leg and torso movement.'}
    ]},
    {day:'Day 3',title:'Cardio & Endurance',exercises:[
      {name:'Walking / Brisk Walk',duration:'20–30 minutes',difficulty:'Easy',targets:['Cardiovascular','Legs'],steps:['Find a safe, flat route.','Start at a comfortable pace for 5 minutes as warm-up.','Increase to a brisk pace you can sustain.','Cool down with a slow walk for the last 3 minutes.'],mod:'Use a treadmill if outdoor terrain is challenging. Focus on consistent pace rather than speed.'},
      {name:'Step-Ups',duration:'3 sets × 10 per leg',difficulty:'Moderate',targets:['Quads','Glutes','Cardio'],steps:['Stand in front of a sturdy step or low bench.','Step up with one foot, pressing through the heel.','Bring the other foot up to stand on the step.','Step back down and alternate leading legs.'],mod:'Use a lower step height. Hold onto a railing for support.'}
    ]},
    {day:'Day 4',title:'Flexibility & Stretch',exercises:[
      {name:'Standing Hamstring Stretch',duration:'Hold 30 sec × 3 per leg',difficulty:'Easy',targets:['Hamstrings','Lower Back'],steps:['Place one heel on a low step or the ground in front of you.','Keep that leg straight and hinge at the hips.','Reach toward your toes until you feel a stretch.','Hold and breathe. Switch legs.'],mod:'Bend the standing knee slightly for balance. Use a doorframe for support.'},
      {name:'Hip Flexor Stretch',duration:'Hold 30 sec × 3 per side',difficulty:'Easy',targets:['Hip Flexors','Quads'],steps:['Kneel on one knee with the other foot in front.','Lean forward gently until you feel a stretch in the back hip.','Keep your torso upright.','Hold and switch sides.'],mod:'Place a pillow under the kneeling knee. Hold a chair for balance.'}
    ]},
    {day:'Day 5',title:'Full Body Circuit',exercises:[
      {name:'Wall Sit',duration:'3 sets × 20–30 seconds',difficulty:'Moderate',targets:['Quads','Glutes','Core'],steps:['Stand with your back against a wall.','Slide down until thighs are parallel to the floor.','Keep your back flat against the wall.','Hold as long as possible, then stand up.'],mod:'Don\'t slide as deep if it\'s too intense. Focus on keeping breathing steady.'},
      {name:'Calf Raises',duration:'3 sets × 15 reps',difficulty:'Easy',targets:['Calves','Ankles'],steps:['Stand with feet hip-width apart near a wall for balance.','Rise up onto your toes as high as possible.','Hold for 1 second at the top.','Lower slowly back down.'],mod:'Hold onto the wall with your available hand. Do single-leg calf raises to increase difficulty.'}
    ]}
  ],rest:{title:'Active Rest Days',desc:'Focus on gentle walking, leg stretches, and relaxation. Practice deep breathing exercises. Stay hydrated and prioritize sleep for optimal recovery.'}
},
spinal: {
  days:[
    {day:'Day 1',title:'Upper Body Strength',exercises:[
      {name:'Seated Overhead Press',duration:'3 sets × 10 reps',difficulty:'Moderate',targets:['Shoulders','Triceps'],steps:['Sit in your wheelchair with hips pressed back against the chair.','Hold weights at shoulder height.','Press upward until arms are fully extended.','Lower slowly to shoulder height.'],mod:'Use lighter weights to start. Ensure wheelchair brakes are locked. Use a seatbelt for trunk stability if needed.'},
      {name:'Lat Pull-Down with Band',duration:'3 sets × 12 reps',difficulty:'Moderate',targets:['Lats','Biceps','Upper Back'],steps:['Attach a resistance band overhead (to a door anchor).','Grip the band with both hands wider than shoulder width.','Pull down toward your chest, squeezing shoulder blades.','Slowly release back up.'],mod:'Adjust band tension by gripping higher or lower. Keep hips pressed back against the chair throughout.'}
    ]},
    {day:'Day 2',title:'Core & Trunk Stability',exercises:[
      {name:'Seated Trunk Twists',duration:'3 sets × 12 per side',difficulty:'Easy',targets:['Obliques','Core'],steps:['Sit tall with a medicine ball or clasped hands.','Rotate torso to the right, keeping hips facing forward.','Return to center, then rotate left.','Move slowly and with control.'],mod:'Start without weight. Use a seatbelt to stabilize your lower body if needed.'},
      {name:'Seated Crunch',duration:'3 sets × 12 reps',difficulty:'Moderate',targets:['Abs','Core'],steps:['Sit at the edge of your seat (if safe).','Place hands on thighs.','Lean back slightly, engaging your core.','Return to upright position. That\'s one rep.'],mod:'Only lean back as far as you feel safe. Have someone spot you if needed.'}
    ]},
    {day:'Day 3',title:'Cardio — Arm Based',exercises:[
      {name:'Wheelchair Sprints / Arm Cycling',duration:'10–15 minutes interval',difficulty:'Challenging',targets:['Cardiovascular','Shoulders','Arms'],steps:['Push your wheelchair quickly for 30 seconds (or use an arm ergometer).','Rest for 30 seconds.','Repeat for 10–15 minutes total.','Focus on maintaining steady breathing.'],mod:'Reduce sprint time to 15 seconds if needed. Use flat terrain. Have a companion nearby for safety.'}
    ]},
    {day:'Day 4',title:'Flexibility & Range of Motion',exercises:[
      {name:'Neck & Shoulder Release',duration:'5 minutes',difficulty:'Easy',targets:['Neck','Shoulders','Upper Back'],steps:['Tilt your head to the right, hold 15 seconds.','Tilt to the left, hold 15 seconds.','Roll shoulders forward 10 times, then backward 10 times.','Clasp hands behind head and gently open your chest.'],mod:'Only stretch within comfortable range. Avoid any sharp or sudden movements.'},
      {name:'Wrist & Forearm Stretches',duration:'5 minutes',difficulty:'Easy',targets:['Wrists','Forearms'],steps:['Extend one arm forward, palm up.','Gently pull fingers down with your other hand.','Hold 15 seconds, then switch.','Make 10 slow wrist circles in each direction.'],mod:'Essential for wheelchair users to prevent repetitive strain. Do these daily, not just on workout days.'}
    ]},
    {day:'Day 5',title:'Strength Endurance',exercises:[
      {name:'Chest Press with Band',duration:'3 sets × 12 reps',difficulty:'Moderate',targets:['Chest','Triceps','Shoulders'],steps:['Wrap a band behind your back at chest level.','Hold each end at chest height.','Press forward until arms are extended.','Slowly return to start.'],mod:'Adjust tension by overlapping the band more or less. Keep locked in your chair.'},
      {name:'Seated Rows with Band',duration:'3 sets × 12 reps',difficulty:'Moderate',targets:['Upper Back','Biceps','Rear Delts'],steps:['Anchor a band at chest height in front of you.','Pull toward your chest, squeezing shoulder blades.','Hold for 1 second.','Release slowly.'],mod:'Use a lighter band if needed. Focus on scapular retraction for posture benefits.'}
    ]}
  ],rest:{title:'Active Rest Days',desc:'Focus on gentle stretching — especially shoulders, wrists, and neck. Practice pressure relief exercises. Consider a gentle wheelchair roll in nature for mental wellness.'}
},
visual: {
  days:[
    {day:'Day 1',title:'Full Body Strength',exercises:[
      {name:'Bodyweight Squats',duration:'3 sets × 12 reps',difficulty:'Moderate',targets:['Quads','Glutes','Core'],steps:['Stand with feet shoulder-width apart. Touch a wall or chair for reference.','Lower your hips back and down, keeping chest lifted.','Go as deep as comfortable.','Push through heels to stand. Count each rep aloud.'],mod:'Always have a wall or stable surface nearby for orientation. Count reps aloud to track progress.'},
      {name:'Push-Ups (Wall or Floor)',duration:'3 sets × 10 reps',difficulty:'Moderate',targets:['Chest','Triceps','Shoulders'],steps:['Place hands shoulder-width apart on a wall or floor.','Lower your body toward the surface by bending elbows.','Push back to start.','Maintain a straight body line throughout.'],mod:'Wall push-ups are an excellent starting point. Ensure the area is clear of obstacles before starting.'},
      {name:'Resistance Band Rows',duration:'3 sets × 12 reps',difficulty:'Easy',targets:['Upper Back','Biceps'],steps:['Anchor a band to a door handle at chest height.','Step back to create tension while holding both ends.','Pull toward your chest, squeezing shoulder blades.','Return slowly to start.'],mod:'Use tactile cues — tie a knot in the band where your hand grip should be for consistent positioning.'}
    ]},
    {day:'Day 2',title:'Balance & Core',exercises:[
      {name:'Single-Leg Stand',duration:'3 sets × 20 sec per leg',difficulty:'Moderate',targets:['Balance','Ankles','Core'],steps:['Stand near a wall with fingertips touching for safety.','Lift one foot off the ground a few inches.','Hold your balance, engaging your core.','Switch legs after each hold.'],mod:'Always keep a hand on the wall. Progress to light fingertip touch as balance improves.'},
      {name:'Dead Bug (Floor)',duration:'3 sets × 8 per side',difficulty:'Moderate',targets:['Deep Core','Coordination'],steps:['Lie on your back with arms pointing up and knees at 90°.','Slowly extend your right arm back and left leg forward.','Return to start.','Alternate sides, counting aloud.'],mod:'Use a mat for orientation. Extend only the arm if leg coordination is challenging.'}
    ]},
    {day:'Day 3',title:'Cardio',exercises:[
      {name:'Marching in Place',duration:'15–20 minutes',difficulty:'Easy',targets:['Cardiovascular','Legs'],steps:['Stand in an open area, clear of obstacles.','Lift knees alternately in a marching motion.','Pump arms alongside for added intensity.','Maintain a steady rhythm. Use a metronome app if helpful.'],mod:'Ensure the space is clear. Use an audio guide or music with a steady beat to maintain pace.'},
      {name:'Seated Arm Cycling',duration:'10 minutes',difficulty:'Easy',targets:['Cardiovascular','Shoulders'],steps:['Sit on a sturdy chair.','Extend arms in front and make large circular motions.','Alternate forward and backward directions every minute.','Breathe steadily throughout.'],mod:'Great for days when standing cardio feels unsafe. Use a textured mat under the chair to prevent sliding.'}
    ]},
    {day:'Day 4',title:'Flexibility',exercises:[
      {name:'Full Body Stretch Routine',duration:'15 minutes',difficulty:'Easy',targets:['All Major Muscles'],steps:['Neck: Tilt head side to side, hold 15 sec each.','Shoulders: Cross one arm across chest, hold 20 sec. Switch.','Hamstrings: Sit on floor, reach toward toes, hold 30 sec.','Hips: Sit cross-legged and lean forward gently.'],mod:'Perform in a familiar space. Use a yoga mat as a tactile boundary for floor exercises.'}
    ]},
    {day:'Day 5',title:'Strength & Power',exercises:[
      {name:'Goblet Squat',duration:'3 sets × 10 reps',difficulty:'Challenging',targets:['Quads','Glutes','Core'],steps:['Hold a weight close to your chest with both hands.','Squat down, keeping the weight against your body.','Push through heels to stand.','Keep chest up throughout.'],mod:'Use a kettlebell or dumbbell. Stand near a wall for spatial reference.'},
      {name:'Plank Hold',duration:'3 sets × 20 sec',difficulty:'Moderate',targets:['Core','Shoulders'],steps:['Start in a forearm plank on a mat.','Keep body in a straight line.','Engage core and breathe.','Use a timer with audio cues.'],mod:'A beeping timer is essential. Use tactile floor reference points for hand and elbow placement.'}
    ]}
  ],rest:{title:'Active Rest Days',desc:'Focus on guided audio stretching routines, gentle walking in familiar areas, and deep breathing. Hydrate well and prioritize quality sleep.'}
},
chronic_pain: {
  days:[
    {day:'Day 1',title:'Gentle Strength',exercises:[
      {name:'Wall Push-Ups',duration:'2 sets × 8 reps',difficulty:'Easy',targets:['Chest','Shoulders','Triceps'],steps:['Stand arm\'s length from a wall.','Place hands on the wall at shoulder height.','Bend elbows to bring chest toward the wall.','Push back slowly to start.'],mod:'This ultra-low impact movement builds strength without straining joints. Stop if pain increases beyond mild discomfort.'},
      {name:'Seated Arm Raises',duration:'2 sets × 10 reps',difficulty:'Easy',targets:['Shoulders','Upper Back'],steps:['Sit in a comfortable chair.','Slowly raise both arms forward to shoulder height.','Hold for 2 seconds.','Lower slowly back down.'],mod:'Use no weight initially. Add 0.5–1 lb weights only when comfortable. Move through pain-free range only.'}
    ]},
    {day:'Day 2',title:'Gentle Mobility',exercises:[
      {name:'Cat-Cow Stretch',duration:'10 slow reps',difficulty:'Easy',targets:['Spine','Core','Neck'],steps:['Get on hands and knees (use padding if needed).','Arch your back up like a cat, tucking chin.','Then drop belly down, lifting chest and head.','Move slowly, coordinating with breath.'],mod:'If kneeling is painful, do this seated: round forward, then arch back. Focus on breath-movement connection.'},
      {name:'Ankle Circles & Wrist Circles',duration:'2 minutes each',difficulty:'Easy',targets:['Ankles','Wrists','Joints'],steps:['Sit comfortably.','Rotate ankles slowly: 10 circles each direction per foot.','Then do wrist circles: 10 each direction per hand.','Keep movements smooth and pain-free.'],mod:'Joint mobility is essential for pain management. Do these throughout the day, not only during workouts.'}
    ]},
    {day:'Day 3',title:'Low-Impact Cardio',exercises:[
      {name:'Gentle Walking',duration:'10–15 minutes',difficulty:'Easy',targets:['Cardiovascular','Legs','Mood'],steps:['Walk at a comfortable pace indoors or outdoors.','Focus on steady breathing — in through nose, out through mouth.','If pain increases, slow down or stop.','Gradually increase duration by 1 minute per week.'],mod:'Use a flat, even surface. Indoor walking is fine on bad pain days. Even 5 minutes counts.'},
      {name:'Seated March',duration:'5 minutes',difficulty:'Easy',targets:['Cardio','Hip Flexors'],steps:['Sit in a sturdy chair.','Lift one knee, then the other, in a marching motion.','Maintain a comfortable pace.','Swing arms gently if it feels good.'],mod:'This is your go-to on high-pain days when standing is too much. Any movement is better than none.'}
    ]},
    {day:'Day 4',title:'Restorative Stretch',exercises:[
      {name:'Lying Knee-to-Chest',duration:'Hold 30 sec × 3 per side',difficulty:'Easy',targets:['Lower Back','Hips','Glutes'],steps:['Lie on your back on a comfortable surface.','Pull one knee gently toward your chest.','Hold and breathe deeply.','Release and switch sides.'],mod:'Use a pillow under your head and behind the held knee for support. Only pull as far as comfortable.'},
      {name:'Child\'s Pose',duration:'Hold 1–2 minutes',difficulty:'Easy',targets:['Back','Shoulders','Hips'],steps:['Kneel on a soft surface and sit back onto your heels.','Reach arms forward on the floor.','Rest your forehead on the ground or a pillow.','Breathe deeply and relax.'],mod:'Place a pillow between your thighs and calves if knees are sensitive. Widen knees for more comfort.'}
    ]},
    {day:'Day 5',title:'Mind-Body Connection',exercises:[
      {name:'Deep Breathing Exercise',duration:'5 minutes',difficulty:'Easy',targets:['Nervous System','Core','Mental Wellness'],steps:['Sit or lie in a comfortable position.','Inhale slowly for 4 counts through your nose.','Hold for 4 counts.','Exhale slowly for 6 counts through your mouth. Repeat.'],mod:'This activates your parasympathetic nervous system, reducing pain perception. Practice daily for best results.'},
      {name:'Body Scan Relaxation',duration:'10 minutes',difficulty:'Easy',targets:['Full Body','Nervous System'],steps:['Lie down comfortably.','Starting from your toes, consciously relax each muscle group.','Move up through legs, hips, belly, chest, arms, face.','Notice tension without judgment and release it.'],mod:'Use a guided audio recording if helpful. This is therapeutic exercise — it counts as a workout for pain conditions.'}
    ]}
  ],rest:{title:'Active Rest Days',desc:'Listen to your body above all else. Gentle stretching, warm baths, and mindfulness are excellent for rest days. Keep a pain journal to identify patterns and triggers.'}
},
neuro: {
  days:[
    {day:'Day 1',title:'Functional Strength',exercises:[
      {name:'Sit-to-Stand',duration:'2 sets × 8 reps',difficulty:'Moderate',targets:['Quads','Glutes','Balance'],steps:['Sit at the edge of a sturdy chair.','Lean forward slightly, shifting weight to your feet.','Push through your heels to stand up.','Lower slowly back to seated.'],mod:'Place the chair against a wall for safety. Use armrests to help push up. A caregiver can assist.'},
      {name:'Seated Marching',duration:'2 sets × 10 per leg',difficulty:'Easy',targets:['Hip Flexors','Coordination','Core'],steps:['Sit upright in a chair.','Lift one knee up as high as comfortable.','Lower it back down.','Alternate legs in a marching pattern.'],mod:'Go at your own pace — speed doesn\'t matter, controlled movement does. Hold the chair seat for stability.'}
    ]},
    {day:'Day 2',title:'Balance & Coordination',exercises:[
      {name:'Heel-to-Toe Walk',duration:'3 passes of 10 steps',difficulty:'Moderate',targets:['Balance','Ankles','Coordination'],steps:['Stand near a wall or countertop for support.','Place one foot directly in front of the other, heel to toe.','Walk in a straight line slowly.','Turn around carefully and repeat.'],mod:'Always have a support surface within reach. Have someone walk beside you if balance is significantly impaired.'},
      {name:'Ball Squeeze',duration:'3 sets × 15 squeezes',difficulty:'Easy',targets:['Hand Strength','Forearms','Dexterity'],steps:['Hold a soft stress ball or tennis ball.','Squeeze firmly and hold for 3 seconds.','Release slowly.','Repeat, then switch hands.'],mod:'Use a softer ball if hand strength is limited. This helps with fine motor control and grip strength.'}
    ]},
    {day:'Day 3',title:'Gentle Cardio',exercises:[
      {name:'Seated Cycling Motion',duration:'10 minutes',difficulty:'Easy',targets:['Cardio','Legs','Coordination'],steps:['Sit in a chair and hold the sides.','Move legs in a cycling/pedaling motion.','Keep the movement smooth and rhythmic.','Rest when needed, then continue.'],mod:'A mini pedal exerciser can be placed on the floor for actual resistance. Start with 5 minutes.'},
      {name:'Arm Swings',duration:'3 sets × 1 minute',difficulty:'Easy',targets:['Shoulders','Cardio'],steps:['Stand or sit with arms at sides.','Swing both arms forward and up, then back.','Keep movement smooth and controlled.','Breathe rhythmically with the motion.'],mod:'Reduce range if shoulder mobility is limited. Use this as a warm-up or standalone cardio.'}
    ]},
    {day:'Day 4',title:'Flexibility & Range of Motion',exercises:[
      {name:'Seated Spinal Twist',duration:'Hold 20 sec × 3 per side',difficulty:'Easy',targets:['Spine','Obliques','Mobility'],steps:['Sit tall in a chair.','Place your right hand on your left knee.','Twist gently to the left, looking over your left shoulder.','Hold, breathe, then switch sides.'],mod:'Only twist as far as comfortable. Keep both hips on the seat throughout.'},
      {name:'Finger & Hand Exercises',duration:'5 minutes',difficulty:'Easy',targets:['Hands','Fingers','Dexterity'],steps:['Spread all fingers wide, hold 5 seconds, then make a fist.','Touch each fingertip to your thumb, one at a time.','Make circles with each wrist.','Repeat the sequence 3 times.'],mod:'These exercises improve fine motor skills. Do them daily for best neurological benefit.'}
    ]},
    {day:'Day 5',title:'Functional Movement',exercises:[
      {name:'Wall Push-Ups',duration:'2 sets × 8 reps',difficulty:'Easy',targets:['Chest','Arms','Core'],steps:['Stand arm\'s length from a wall.','Place hands at shoulder height on the wall.','Bend elbows to lean in.','Push back to standing.'],mod:'Stand closer to the wall for less resistance. Ensure feet are stable and won\'t slip.'},
      {name:'Standing Hip Abduction',duration:'2 sets × 10 per leg',difficulty:'Moderate',targets:['Hips','Glutes','Balance'],steps:['Stand next to a wall, holding it for support.','Lift your outer leg to the side, keeping it straight.','Hold for 2 seconds.','Lower slowly and repeat. Switch sides.'],mod:'Don\'t lift high — even a few inches is effective. Use an ankle weight as you progress.'}
    ]}
  ],rest:{title:'Active Rest Days',desc:'Focus on gentle range of motion exercises, breathing exercises, and activities you enjoy. Fatigue is expected — plan rest days strategically after harder sessions.'}
},
hearing: {
  days:[
    {day:'Day 1',title:'Upper Body Strength',exercises:[
      {name:'Dumbbell Shoulder Press',duration:'3 sets × 10 reps',difficulty:'Moderate',targets:['Shoulders','Triceps'],steps:['Sit or stand with a dumbbell in each hand at shoulder height.','Press weights overhead until arms are fully extended.','Lower slowly back to shoulders.','Keep core engaged throughout.'],mod:'Use a mirror to check form since audio cues aren\'t available. Visual form checks replace verbal coaching.'},
      {name:'Bent-Over Rows',duration:'3 sets × 12 reps',difficulty:'Moderate',targets:['Upper Back','Biceps','Lats'],steps:['Hinge forward at the hips, back flat, knees slightly bent.','Hold weights hanging below your shoulders.','Pull weights up to your ribcage, squeezing shoulder blades.','Lower and repeat.'],mod:'Watch tutorial videos with captions beforehand. Use a mirror to ensure proper back alignment.'},
      {name:'Push-Ups',duration:'3 sets × 10 reps',difficulty:'Moderate',targets:['Chest','Triceps','Core'],steps:['Start in plank position with hands shoulder-width apart.','Lower chest toward the floor by bending elbows.','Push back up to full extension.','Keep body in a straight line throughout.'],mod:'Start on knees if needed. Use a visual rep counter app to track sets.'}
    ]},
    {day:'Day 2',title:'Lower Body Power',exercises:[
      {name:'Goblet Squats',duration:'3 sets × 12 reps',difficulty:'Moderate',targets:['Quads','Glutes','Core'],steps:['Hold a dumbbell or kettlebell at chest height.','Squat down keeping chest up and weight in heels.','Go as deep as comfortable.','Drive up through heels to standing.'],mod:'Use a mirror to check knee alignment and depth. Set a visual timer for rest periods between sets.'},
      {name:'Romanian Deadlifts',duration:'3 sets × 10 reps',difficulty:'Challenging',targets:['Hamstrings','Glutes','Lower Back'],steps:['Stand with weights in front of thighs.','Hinge at hips, pushing them back, lowering weights along legs.','Feel a stretch in your hamstrings.','Drive hips forward to return to standing.'],mod:'Light weight to start. Film yourself to check form if training alone.'}
    ]},
    {day:'Day 3',title:'Cardio & HIIT',exercises:[
      {name:'Jump Squats or Fast Squats',duration:'4 sets × 12 reps',difficulty:'Challenging',targets:['Quads','Glutes','Cardio'],steps:['Stand with feet shoulder-width apart.','Squat down, then explosively jump up (or rise quickly).','Land softly and immediately go into the next squat.','Rest 30 seconds between sets.'],mod:'Use a visual countdown timer. Replace jumps with fast bodyweight squats if joint-friendly is needed.'},
      {name:'Mountain Climbers',duration:'3 sets × 30 seconds',difficulty:'Challenging',targets:['Core','Cardio','Shoulders'],steps:['Start in plank position.','Drive one knee toward your chest.','Quickly switch legs in a running motion.','Keep hips level and core tight.'],mod:'Use a vibrating timer watch to track intervals. Go at your own pace — form over speed.'}
    ]},
    {day:'Day 4',title:'Active Recovery & Mobility',exercises:[
      {name:'Yoga Flow Sequence',duration:'20 minutes',difficulty:'Easy',targets:['Full Body','Flexibility','Mental Wellness'],steps:['Start in Mountain Pose, arms overhead. Hold 5 breaths.','Forward fold, let arms hang. Hold 5 breaths.','Step back to Downward Dog. Hold 5 breaths.','Flow through Cat-Cow on hands and knees. 10 reps.'],mod:'Follow along with captioned yoga videos. Visual demonstration is key — many yoga resources are visual by nature.'}
    ]},
    {day:'Day 5',title:'Full Body Circuit',exercises:[
      {name:'Dumbbell Thrusters',duration:'3 sets × 10 reps',difficulty:'Challenging',targets:['Full Body','Shoulders','Legs'],steps:['Hold dumbbells at shoulders. Squat down.','As you stand, press dumbbells overhead in one fluid motion.','Lower weights back to shoulders as you squat again.','Keep core tight throughout.'],mod:'Start with light weight to learn the movement pattern. Use a mirror for form feedback.'},
      {name:'Plank to Push-Up',duration:'3 sets × 8 reps',difficulty:'Challenging',targets:['Core','Chest','Triceps','Shoulders'],steps:['Start in a forearm plank.','Push up to a full plank one arm at a time.','Lower back to forearms one arm at a time.','Alternate which arm leads each rep.'],mod:'Do from knees to reduce intensity. Focus on keeping hips stable.'}
    ]}
  ],rest:{title:'Active Rest Days',desc:'Focus on stretching, foam rolling, and light walking. Use visual workout tracking apps to log your progress. Rest allows your muscles time to rebuild stronger.'}
},
other: {
  days:[
    {day:'Day 1',title:'Adaptive Full Body',exercises:[
      {name:'Seated or Standing Squats',duration:'3 sets × 10 reps',difficulty:'Moderate',targets:['Quads','Glutes'],steps:['Choose seated (chair squat) or standing based on your ability.','Lower down in a controlled manner.','Push through heels to return to start.','Focus on form and range you can manage.'],mod:'Adapt depth and support based on your specific needs. Every rep at any range counts toward progress.'},
      {name:'Resistance Band Pull-Aparts',duration:'3 sets × 12 reps',difficulty:'Easy',targets:['Upper Back','Shoulders','Rear Delts'],steps:['Hold a band at shoulder width in front of you.','Pull the band apart until arms are wide.','Squeeze shoulder blades together.','Return slowly to start.'],mod:'Choose band resistance based on your ability. Can be done seated or standing.'},
      {name:'Core Hold (Your Choice)',duration:'3 sets × 15–20 seconds',difficulty:'Moderate',targets:['Core'],steps:['Choose: plank, seated crunch hold, or lying knee tuck.','Engage your core and hold the position.','Breathe steadily.','Rest between sets.'],mod:'Select whichever variation works best for your body. Consistency matters more than intensity.'}
    ]},
    {day:'Day 2',title:'Mobility & Joint Health',exercises:[
      {name:'Joint Rotation Sequence',duration:'10 minutes',difficulty:'Easy',targets:['All Joints','Mobility'],steps:['Start from the top: neck circles (5 each direction).','Shoulder circles, elbow circles, wrist circles.','Hip circles, knee circles, ankle circles.','Move smoothly and within pain-free range.'],mod:'Skip any joints that are affected by your condition. Focus on the joints you can move comfortably.'},
      {name:'Gentle Stretch Flow',duration:'10 minutes',difficulty:'Easy',targets:['Full Body','Flexibility'],steps:['Perform seated or lying stretches for major muscle groups.','Hold each stretch 20–30 seconds.','Breathe deeply into each stretch.','Never force a stretch — mild tension only.'],mod:'Customize the routine for your specific needs. Any stretch that feels good is the right one.'}
    ]},
    {day:'Day 3',title:'Cardio Adapted',exercises:[
      {name:'Your Best Cardio',duration:'15–20 minutes',difficulty:'Moderate',targets:['Cardiovascular','Endurance'],steps:['Choose: walking, arm cycling, seated marching, swimming, or wheeling.','Start at a comfortable pace for 3 minutes warm-up.','Increase intensity to moderate for the session.','Cool down for 2 minutes at easy pace.'],mod:'Any movement that raises your heart rate counts. Choose what works for YOUR body. Consistency is key.'}
    ]},
    {day:'Day 4',title:'Gentl Strength',exercises:[
      {name:'Wall or Knee Push-Ups',duration:'2 sets × 8 reps',difficulty:'Easy',targets:['Chest','Shoulders','Triceps'],steps:['Place hands on wall or get on knees in push-up position.','Lower chest toward the surface.','Push back up.','Move slowly and with control.'],mod:'Wall push-ups are accessible from a wheelchair. Knee push-ups suit those who can get to the floor.'},
      {name:'Bicep Curls (Seated/Standing)',duration:'3 sets × 10 reps',difficulty:'Easy',targets:['Biceps','Forearms'],steps:['Hold weights (or water bottles) at your sides.','Curl up toward your shoulders.','Squeeze at the top.','Lower slowly.'],mod:'Use whatever weight feels right — even 1 lb makes a difference when done consistently.'}
    ]},
    {day:'Day 5',title:'Balance & Coordination',exercises:[
      {name:'Seated Weight Shifts',duration:'3 sets × 10 per side',difficulty:'Easy',targets:['Core','Balance','Trunk Stability'],steps:['Sit tall in a chair.','Shift your weight to the right, leaning slightly.','Return to center.','Shift to the left. Alternate sides.'],mod:'This improves trunk stability and proprioception. Hold onto the chair if needed for safety.'},
      {name:'Hand-Eye Coordination Drill',duration:'5 minutes',difficulty:'Easy',targets:['Coordination','Reaction Time'],steps:['Toss a soft ball from one hand to the other.','Gradually increase the distance between hands.','Try catching with alternating hands.','If seated, bounce the ball on a table.'],mod:'Use a balloon instead of a ball for slower movement. This is also great for neurological conditions.'}
    ]}
  ],rest:{title:'Active Rest Days',desc:'Complete rest or very gentle activity. Focus on what brings you joy — gardening, gentle music, crafting, or simply sitting outdoors. Your wellness includes your happiness.'}
}
};
