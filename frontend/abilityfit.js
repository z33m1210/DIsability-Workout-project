/* AbilityFit — Main Application Logic */
(function(){
'use strict';
let selectedCondition = null;
let selectedLevel = null;
let activeDay = 0;
let userToken = null;
let disabilityProfileId = null;
let activeWorkoutPlan = null;
let activeNutritionPlan = [];
let activeMealPlan = {};
let activeSupplements = [];
let activeRecovery = [];

const API_BASE = 'http://localhost:3000/api';

// Create user and profile quietly to get a token and backend profile id
async function initializeBackendUser(conditionId, severity, levelStr) {
  try {
    const email = `temp_${Date.now()}@abilityfit.com`;
    // Register temporary user
    const regRes = await fetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password: 'password123', name: 'Guest User' })
    });
    const regData = await regRes.json();
    if (!regData.success) {
        console.error('Registration failed:', regData.message);
        return false;
    }
    userToken = regData.data.accessToken;

    // Update fitness level
    await fetch(`${API_BASE}/users/me`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${userToken}` },
      body: JSON.stringify({ fitnessLevel: levelStr })
    });

    // Create profile
    let mappedType = 'OTHER';
    if(conditionId === 'c1') mappedType = 'LOWER_LIMB';
    if(conditionId === 'c2') mappedType = 'UPPER_LIMB';
    if(conditionId === 'c3') mappedType = 'SPINAL';
    if(conditionId === 'c4') mappedType = 'VISUAL';
    if(conditionId === 'c5') mappedType = 'CHRONIC_PAIN';
    if(conditionId === 'c6') mappedType = 'NEURO';
    if(conditionId === 'c7') mappedType = 'HEARING';

    const profRes = await fetch(`${API_BASE}/disability-profiles`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${userToken}` },
      body: JSON.stringify({ disabilityType: mappedType, severity: severity })
    });
    const profData = await profRes.json();
    disabilityProfileId = profData.data.id;

    // Generate Plan
    const genRes = await fetch(`${API_BASE}/workouts/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${userToken}` },
      body: JSON.stringify({ disabilityProfileId })
    });
    const genData = await genRes.json();
    activeWorkoutPlan = genData.data;

    // Fetch Nutrition
    const nutRes = await fetch(`${API_BASE}/nutrition?disability_type=${mappedType}`);
    activeNutritionPlan = (await nutRes.json()).data;
    
    const mealRes = await fetch(`${API_BASE}/nutrition/meal-plan?disability_type=${mappedType}`);
    activeMealPlan = (await mealRes.json()).data;

    const suppRes = await fetch(`${API_BASE}/nutrition/supplements?disability_type=${mappedType}`);
    activeSupplements = (await suppRes.json()).data;

    // Fetch Recovery
    const recRes = await fetch(`${API_BASE}/recovery?disability_type=${mappedType}`);
    activeRecovery = (await recRes.json()).data;
    
    return true;

  } catch (err) {
    console.error('Backend initialization failed:', err);
    alert('Connecting to backend failed. Make sure port 3000 is running.');
    return false;
  }
}


// Build onboarding cards
const grid = document.getElementById('conditionGrid');
CONDITIONS.forEach(c => {
  const card = document.createElement('button');
  card.className = 'card-option';
  card.setAttribute('role','radio');
  card.setAttribute('aria-checked','false');
  card.setAttribute('aria-label', c.label);
  card.dataset.id = c.id;
  card.innerHTML = `<div class="card-icon"><i class="fas ${c.icon}" aria-hidden="true"></i></div><span class="card-label">${c.label}</span><span class="card-desc">${c.desc}</span>`;
  card.addEventListener('click', () => selectCondition(c.id));
  grid.appendChild(card);
});

function selectCondition(id){
  selectedCondition = id;
  grid.querySelectorAll('.card-option').forEach(c => {
    const sel = c.dataset.id === id;
    c.classList.toggle('selected', sel);
    c.setAttribute('aria-checked', sel);
  });
  document.getElementById('fitnessSection').classList.add('show');
  checkReady();
}

// Fitness level pills
document.getElementById('fitnessPills').addEventListener('click', e => {
  const pill = e.target.closest('.pill');
  if(!pill) return;
  selectedLevel = pill.dataset.level;
  document.querySelectorAll('.pill').forEach(p => {
    const sel = p.dataset.level === selectedLevel;
    p.classList.toggle('selected', sel);
    p.setAttribute('aria-checked', sel);
  });
  checkReady();
});

function checkReady(){
  const btn = document.getElementById('startBtn');
  if(selectedCondition && selectedLevel) btn.classList.add('show');
  else btn.classList.remove('show');
}

// Start button
document.getElementById('startBtn').addEventListener('click', async () => {
  const btn = document.getElementById('startBtn');
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating Plan...';
  btn.style.pointerEvents = 'none';

  let severity = 'MODERATE';
  if(selectedLevel === 'beginner') severity = 'SEVERE'; // Maps loosely for demo
  if(selectedLevel === 'active') severity = 'MILD';

  const success = await initializeBackendUser(selectedCondition, severity, selectedLevel.toUpperCase());

  btn.innerHTML = 'Get My Plan <i class="fas fa-arrow-right"></i>';
  btn.style.pointerEvents = 'auto';

  if (!success || !activeWorkoutPlan) return; // Stop if failed

  document.getElementById('onboarding').style.display = 'none';
  document.getElementById('dashboard').classList.add('visible');
  document.getElementById('navbar').classList.add('visible');
  document.getElementById('footer').style.display = 'block';
  renderDashboard();
  setTimeout(() => revealSections(), 200);
  window.scrollTo({top:0,behavior:'smooth'});
});

// Reset buttons
['resetBtn','resetBtnMobile'].forEach(id => {
  document.getElementById(id).addEventListener('click', () => {
    document.getElementById('onboarding').style.display = '';
    document.getElementById('dashboard').classList.remove('visible');
    document.getElementById('navbar').classList.remove('visible');
    document.getElementById('footer').style.display = 'none';
    document.getElementById('mobileNav').classList.remove('open');
    window.scrollTo({top:0,behavior:'smooth'});
  });
});

// Mobile menu
document.getElementById('mobileMenuBtn').addEventListener('click', () => {
  document.getElementById('mobileNav').classList.toggle('open');
});

// Nav link smooth scroll + close mobile
document.querySelectorAll('[data-section]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const target = document.getElementById(a.dataset.section);
    if(target) target.scrollIntoView({behavior:'smooth',block:'start'});
    document.getElementById('mobileNav').classList.remove('open');
  });
});

// Render dashboard
function renderDashboard(){
  renderWorkout();
  renderTraining();
  renderNutrition();
  renderRecovery();
}

// Workout section
function renderWorkout(){
  const data = activeWorkoutPlan;
  if(!data) return;
  const tabs = document.getElementById('dayTabs');
  const content = document.getElementById('dayContent');
  tabs.innerHTML = '';

  data.workoutDays.forEach((d,i) => {
    const btn = document.createElement('button');
    btn.className = 'day-tab' + (i===0?' active':'') + (d.isRestDay ? ' rest' : '');
    btn.setAttribute('role','tab');
    btn.setAttribute('aria-selected', i===0);
    btn.textContent = d.dayLabel;
    
    btn.addEventListener('click', () => { 
      activeDay = i; 
      updateDayContent(data); 
      tabs.querySelectorAll('.day-tab').forEach((t,j) => { t.classList.toggle('active',j===i); t.setAttribute('aria-selected',j===i); });
    });
    tabs.appendChild(btn);
  });
  
  activeDay = 0;
  updateDayContent(data);
}

function updateDayContent(data){
  const content = document.getElementById('dayContent');
  const day = data.workoutDays[activeDay];
  if(!day){content.innerHTML='';return;}

  if (day.isRestDay) {
      content.innerHTML = `<div class="rest-day-card"><i class="fas fa-leaf" aria-hidden="true"></i><h3>${day.dayLabel}</h3><p>Focus on mobility, breathing, and recovering your body today.</p></div>`;
      return;
  }

  let html = `<h3 style="font-family:var(--font-display);margin-bottom:20px;color:var(--teal)">${day.dayLabel}</h3><div class="exercise-list">`;
  day.exercises.forEach(wde => {
    const ex = wde.exercise;
    const diffClass = ex.difficulty==='EASY'?'badge-easy':ex.difficulty==='MODERATE'?'badge-moderate':'badge-challenging';
    html += `<div class="exercise-card">
      <div class="exercise-header">
        <span class="exercise-name">${ex.name}</span>
        <div class="exercise-meta">
           <span class="badge badge-easy">${wde.sets} Sets x ${wde.reps || wde.holdSeconds+'s'}</span>
          <span class="badge ${diffClass}">${ex.difficulty}</span>
          <span class="exercise-duration"><i class="fas fa-clock" aria-hidden="true"></i> ${ex.durationSeconds}s</span>
        </div>
      </div>
      <div class="exercise-targets">${ex.muscleGroups.map(t=>`<span class="target-tag">${t}</span>`).join('')}</div>
      <div class="exercise-steps"><ol>${ex.instructions.map(s=>`<li>${s}</li>`).join('')}</ol></div>
      <div class="mod-tip"><i class="fas fa-lightbulb" aria-hidden="true"></i><span><strong>Modification tip:</strong> ${wde.modifications}</span></div>
    </div>`;
  });
  html += '</div>';
  content.innerHTML = html;
}

// Training fundamentals
function renderTraining(){
  const acc = document.getElementById('accordion');
  acc.innerHTML = '';
  TRAINING_FUNDAMENTALS.forEach((item,i) => {
    const div = document.createElement('div');
    div.className = 'accordion-item';
    div.innerHTML = `<button class="accordion-btn" aria-expanded="false" aria-controls="acc-body-${i}"><span style="display:flex;align-items:center"><i class="fas ${item.icon} icon" aria-hidden="true"></i>${item.title}</span><i class="fas fa-chevron-down chevron" aria-hidden="true"></i></button><div class="accordion-body" id="acc-body-${i}" role="region"><div class="accordion-body-inner">${item.content}</div></div>`;
    const btn = div.querySelector('.accordion-btn');
    btn.addEventListener('click', () => {
      const open = div.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
      const body = div.querySelector('.accordion-body');
      body.style.maxHeight = open ? body.scrollHeight+'px' : '0';
    });
    acc.appendChild(div);
  });
}

// Nutrition
function renderNutrition(){
  const recData = activeNutritionPlan || [];
  const meals = activeMealPlan || {};
  const supps = activeSupplements || [];

  const avoid = [...new Set(recData.flatMap(r => r.foodsToAvoid))];

  const el = document.getElementById('nutritionContent');
  el.innerHTML = `
    <div class="nutrition-grid">
      <div class="nutri-card"><h4><i class="fas fa-check-circle" aria-hidden="true"></i>Recommended Foods</h4><ul>${recData.map(r=>`<li>${r.foodName}</li>`).join('')}</ul></div>
      <div class="nutri-card avoid"><h4><i class="fas fa-times-circle" aria-hidden="true"></i>Foods to Avoid or Minimize</h4><ul>${avoid.map(a=>`<li>${a}</li>`).join('')}</ul></div>
    </div>
    <div class="meal-plan"><h4><i class="fas fa-utensils" aria-hidden="true"></i>Sample Daily Meal Plan</h4>
      <div class="meal-grid">
        <div class="meal-item"><h5>☀️ Breakfast</h5><p>${meals.breakfast?.foodName || 'Oatmeal'} - ${meals.breakfast?.description || ''}</p></div>
        <div class="meal-item"><h5>🌤️ Lunch</h5><p>${meals.lunch?.foodName || 'Salad'} - ${meals.lunch?.description || ''}</p></div>
        <div class="meal-item"><h5>🌙 Dinner</h5><p>${meals.dinner?.foodName || 'Protein'} - ${meals.dinner?.description || ''}</p></div>
        <div class="meal-item"><h5>🍎 Snacks</h5><p>${meals.snack?.foodName || 'Fruit'} - ${meals.snack?.description || ''}</p></div>
      </div>
    </div>
    <div class="hydration-box"><h4><i class="fas fa-tint" aria-hidden="true"></i>Hydration</h4><p>${recData[0]?.hydration || 'Drink at least 8 glasses of water daily.'}</p></div>
    <div class="supplement-box"><h4><i class="fas fa-capsules" aria-hidden="true"></i>Supplement Tips</h4><ul>${supps.map(s=>`<li>${s}</li>`).join('')}</ul></div>`;
}

// Recovery
function renderRecovery(){
  const data = activeRecovery || [];
  if(!data.length) return;
  const el = document.getElementById('recoveryContent');
  
  const categories = {};
  data.forEach(item => {
      if(!categories[item.category]) categories[item.category] = [];
      categories[item.category].push(`<strong>${item.title}:</strong> ${item.content}`);
  });

  el.innerHTML = `<div class="recovery-cards">
    ${categories.PHYSICAL_CARE ? `<div class="recovery-card"><h4><i class="fas fa-hand-holding-medical" aria-hidden="true"></i>Physical Care</h4><ul>${categories.PHYSICAL_CARE.map(b=>`<li>${b}</li>`).join('')}</ul></div>` : ''}
    ${categories.THERAPY ? `<div class="recovery-card"><h4><i class="fas fa-user-md" aria-hidden="true"></i>Therapy & Rehab</h4><ul>${categories.THERAPY.map(t=>`<li>${t}</li>`).join('')}</ul></div>` : ''}
    ${categories.MINDSET ? `<div class="recovery-card"><h4><i class="fas fa-heart" aria-hidden="true"></i>Mindset & Mental Wellness</h4><ul>${categories.MINDSET.map(m=>`<li>${m}</li>`).join('')}</ul></div>` : ''}
    ${categories.WARNING_SIGNS ? `<div class="recovery-card"><h4><i class="fas fa-exclamation-triangle" aria-hidden="true"></i>Warning Signs</h4><ul>${categories.WARNING_SIGNS.map(o=>`<li>${o}</li>`).join('')}</ul></div>` : ''}
  </div>`;
}

// Intersection Observer for section reveals
function revealSections(){
  const sections = document.querySelectorAll('.section');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('revealed');
      }
    });
  }, {threshold:0.1, rootMargin:'0px 0px -50px 0px'});
  sections.forEach(s => observer.observe(s));
  // Reveal first section immediately
  if(sections.length) sections[0].classList.add('revealed');
}

// Active nav link on scroll
window.addEventListener('scroll', () => {
  const sections = ['workout','training','nutrition','recovery'];
  let current = '';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if(el && el.getBoundingClientRect().top <= 120) current = id;
  });
  document.querySelectorAll('[data-section]').forEach(a => {
    a.classList.toggle('active', a.dataset.section === current);
  });
});

})();
