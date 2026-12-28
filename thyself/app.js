const modules=[
['routine','Daily Routine','◷','FOUNDATION','A deliberate rhythm for mornings, focused work, evenings and rest.','Build a realistic day around your priorities, energy and commitments.',['Wake at your chosen time and make the bed','Prayer, gratitude or quiet reflection','Hydrate and complete morning hygiene','Movement, workout or mobility','Eat a nourishing first meal when hungry','Review the three most important priorities','Attend classes or complete focused work','Take mindful breaks and walk','Eat a balanced main meal','Complete a practical learning session','Make room for hobbies and relationships','Read and reflect','Prepare tomorrow and wind down','Protect a consistent sleep window']],
['challenge','100-Day Challenge','✦','FOUNDATION','Turn intentions into repeatable habits and visible progress.','A 100-day commitment to consistency, not perfection.',['Wake up at the planned time','Prayer and gratitude','Make the bed','Hydrate throughout the day','Complete movement or workout','Shower and personal hygiene','Morning skincare','Eat nourishing meals','Complete priority work','Take a mindful walk','Choose nutritious food','Learn something practical','Enjoy intentional recreation','Reduce unnecessary screen time','Plan tomorrow','Read for 20 minutes','Complete evening skincare','Reflect on the day','Prepare the environment','Protect sleep']],
['care','Skincare & Grooming','✧','HEALTH','Personal care tailored to your skin and needs.','Start with a gentle routine. Add targeted treatments only when your skin needs them.',['Identify skin type and main concerns','Choose a gentle facial cleanser','Choose a suitable moisturiser','Choose broad-spectrum SPF 30+ sunscreen','Patch-test new products','Cleanse face in the evening','Moisturise after cleansing','Reapply sunscreen when outdoors','Brush teeth twice daily with fluoride toothpaste','Clean between teeth daily','Maintain clean nails and hair','Wash towels and pillowcases regularly','Clean grooming tools','Review skin response before adding products']],
['fitness','Fitness & Movement','↗','HEALTH','Strength, mobility, cardiovascular health and recovery.','Build a balanced movement plan that develops gradually and leaves room for recovery.',['Set a realistic starting baseline','Plan weekly strength sessions','Include aerobic movement','Warm up before training','Use safe exercise technique','Record sets, repetitions or duration','Progress gradually','Include mobility work','Schedule recovery days','Stay hydrated around activity','Use suitable footwear and clothing','Review energy, soreness and progress']],
['nutrition','Nutrition & Hydration','◉','HEALTH','Affordable, varied and nourishing food.','Prioritise consistency, food variety and adequate energy rather than restrictive rules.',['Plan affordable meals for the week','Include a protein source in main meals','Include vegetables regularly','Eat fruit regularly','Choose suitable whole-food carbohydrates','Keep safe drinking water accessible','Carry a refillable bottle','Prepare food safely','Store leftovers safely','Notice hunger, energy and recovery','Limit sugary drinks and frequent ultra-processed snacks','Create a shopping and replenishment list']],
['sleep','Sleep & Recovery','☾','HEALTH','Protect the recovery that makes the rest of life possible.','A regular sleep window and calm environment support energy, learning and wellbeing.',['Set a consistent bedtime','Allow 7–9 hours for sleep','Keep the bedroom dark and comfortable','Reduce stimulating screen use before bed','Avoid late caffeine','Prepare tomorrow before winding down','Keep bedding clean','Use a calming wind-down routine','Review sleep quality and daytime energy']],
['spirit','Spiritual Growth','✺','GROWTH','Prayer, scripture, gratitude, reflection and community.','Make space for faith, values, gratitude and the character you want to build.',['Create a quiet place for reflection','Set a realistic prayer rhythm','Follow a Bible or devotional reading plan','Record a meaningful lesson','Write three things you are grateful for','Reflect on values and actions','Pray for others','Connect with a supportive faith community','Make time for deeper weekly study']],
['academics','Academics','⌂','GROWTH','Manage lectures, assignments, revision and academic performance.','Turn each course into a clear system of learning, practice and review.',['Keep course outlines and learning outcomes','Record lecture timetable and deadlines','Organise notes by course and topic','Review lectures within 24 hours','Identify concepts that need clarification','Practise questions and past papers','Maintain formula and key-concept notes','Start assignments before deadlines','Schedule weekly revision','Back up academic files','Review progress in every course']],
['career','Skills & Career','⌘','GROWTH','Build practical skills, projects and a credible professional profile.','Choose a focused learning track and create evidence of what you can do.',['Choose one primary skill for this cycle','Set a practical learning outcome','Use trusted documentation and courses','Practise through small exercises','Build a portfolio project','Use Git and version control where relevant','Document what you learn','Request feedback or code review','Update portfolio and professional profile','Review next career milestone']],
['business','Business','◇','GROWTH','Organise offers, prospects, delivery, client relationships and operations.','A business grows through a clear offer, consistent outreach and dependable delivery.',['Define target customer and problem','Write a clear service offer','Maintain a portfolio and case studies','Keep proposal and quotation templates','Track prospects and follow-ups','Record client requirements','Use agreements and clear scope','Track delivery milestones','Request feedback and testimonials','Record revenue and expenses','Review leads, conversions and client satisfaction']],
['finance','Finance','◎','GROWTH','Budget, save, prepare for emergencies and review your money.','Give every shilling a purpose and review your decisions regularly.',['Set a monthly spending plan','Record daily expenses','Separate business and personal money','Set an emergency savings target','Schedule savings where possible','Review subscriptions and recurring costs','Keep receipts and financial records','Research investments before committing','Track portfolio contributions and performance','Complete a monthly money review']],
['reading','Reading & Knowledge','▤','GROWTH','Build a reading practice and turn ideas into useful knowledge.','Read with curiosity, capture ideas and apply what matters.',['Choose a book or trusted reading source','Set a daily reading window','Keep a reading journal','Record key ideas and vocabulary','Write a short summary','Identify one practical application','Rotate subjects intentionally','Review previous notes','Share or discuss an idea']],
['digital','Digital Wellness','⌁','LIFESTYLE','Make technology serve your attention, privacy and goals.','Design a digital environment that supports focus instead of constant interruption.',['Disable unnecessary notifications','Set reasonable entertainment limits','Keep phone away during deep work','Organise files and folders','Back up important information','Use strong unique passwords','Enable multi-factor authentication','Update devices and applications','Review app permissions','Clear downloads and duplicate files','Set a screen-free wind-down period']],
['environment','Lifestyle & Environment','⌂','LIFESTYLE','Keep your room, wardrobe, tools and surroundings in order.','A clean, prepared environment reduces friction and supports calm execution.',['Make the bed each morning','Keep the desk clear','Put items back in their designated places','Wash dishes after use','Dispose of rubbish appropriately','Sweep and clean regularly','Do laundry on a planned day','Change bedsheets regularly','Prepare clothes for tomorrow','Check cleaning and household supplies','Deep-clean storage areas monthly']],
['relationships','Relationships','♡','LIFESTYLE','Nurture meaningful relationships, communication and community.','Build a life that includes people, kindness, boundaries and belonging.',['Check in with someone you care about','Listen without interrupting','Communicate honestly and respectfully','Keep promises and commitments','Set healthy boundaries','Make time for family and friends','Connect with mentors and peers','Practise gratitude and appreciation','Resolve misunderstandings constructively']],
['recreation','Recreation & Hobbies','☼','LIFESTYLE','Make room for creativity, movement, joy and memorable experiences.','Rest and recreation are part of a balanced life, not a failure of discipline.',['Schedule one creative activity','Make time for a physical hobby','Practise a skill such as calligraphy or dance','Spend some time outdoors','Plan a social or cultural experience','Set a realistic recreation budget','Try one new experience this month','Enjoy screen-free leisure']],
['goals','Goals & Insights','↗','MANAGEMENT','Connect daily actions to weekly, monthly and 100-day outcomes.','Review the evidence, learn from setbacks and decide what comes next.',['Write a clear 100-day intention','Choose three measurable outcomes','Break outcomes into weekly actions','Review progress every Sunday','Record wins and obstacles','Adjust unrealistic commitments','Celebrate meaningful progress','Choose the next improvement']],
['settings','Settings & Preferences','⚙','MANAGEMENT','Personalise your workspace, profile and planning preferences.','Make THYSELF reflect your real life, not an unrealistic ideal.',['Set your display name','Choose wake-up and sleep times','Set your preferred week start','Choose theme preference','Review your personal goals','Export or back up important records']]
];
const routine=[['05:00','Wake, make bed and hydrate','Foundation'],['05:15','Prayer, gratitude and reflection','Spiritual'],['05:30','Meditation, warm-up and movement','Health'],['06:05','Shower, grooming and skincare','Care'],['06:40','First meal and prepare for the day','Nutrition'],['07:00','Review priorities and prepare workspace','Planning'],['07:30','Lectures, focused study or deep work','Academics'],['09:30','Short break and hydration','Recovery'],['09:45','Continue focused work','Academics'],['11:45','Skill development or practical learning','Career'],['12:30','Lunch and reset','Nutrition'],['13:15','Mindful walk','Movement'],['13:30','Classes, assignments or business execution','Work'],['16:00','Project work and professional development','Career'],['17:30','Hobbies, social time or recreation','Lifestyle'],['18:30','Dinner and personal time','Nutrition'],['19:30','Reading and knowledge building','Growth'],['20:00','Plan tomorrow and tidy environment','Planning'],['20:30','Evening hygiene and skincare','Care'],['21:00','Wind down and sleep','Recovery']];
const state=(()=>{try{return JSON.parse(localStorage.getItem('thyself-state'))||{}}catch{return{}}})();let page=location.hash.slice(1)||'dashboard';const key=()=>new Date().toISOString().slice(0,10);const save=()=>localStorage.setItem('thyself-state',JSON.stringify(state));const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));const today=()=>new Intl.DateTimeFormat('en',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(new Date());const habits=()=>state.habits?.[key()]||[];const done=()=>habits().length;function toast(s){let t=document.getElementById('toast');t.textContent=s;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2200)}function title(id){return id==='smart-timetable'?'Smart Timetable':id==='adaptive-intelligence'?'Adaptive Intelligence':modules.find(m=>m[0]===id)?.[1]||({home:'Home',dashboard:'Dashboard'}[id]||'THYSELF')}
const groups=[['OVERVIEW',['home','dashboard','routine','smart-timetable','adaptive-intelligence','challenge']],['HEALTH & WELLBEING',['care','fitness','nutrition','sleep','spirit']],['GROWTH & AMBITION',['academics','career','business','finance','reading']],['LIFESTYLE',['digital','environment','relationships','recreation','goals']]];function nav(){document.getElementById('navigation').innerHTML=groups.map(([g,ids])=>`<div class="side-label">${g}</div>${ids.map(id=>{let m=modules.find(x=>x[0]===id);let names={home:'Home',dashboard:'Dashboard','smart-timetable':'Smart Timetable','adaptive-intelligence':'Adaptive Intelligence'};return `<button class="nav-link ${page===id?'active':''}" data-page="${id}"><span class="nav-icon">${m?.[2]||'▦'}</span>${names[id]||m?.[1]}</button>`}).join('')}`).join('');document.querySelectorAll('[data-page]').forEach(b=>b.onclick=()=>go(b.dataset.page))}function go(id){page=id;location.hash=id;document.getElementById('sidebar')?.classList.remove('open');document.getElementById('menuToggle')?.setAttribute('aria-expanded','false');document.getElementById('menuToggle')?.setAttribute('aria-label','Open navigation');nav();render();scrollTo(0,0)}function head(k,t,d,extra=''){return `<div class="page-heading"><div><div class="eyebrow">${k}</div><h1>${t}</h1><p>${d}</p></div>${extra}</div>`}function ch(t,d=''){return `<div class="card-head"><div><h3>${t}</h3>${d?`<p>${d}</p>`:''}</div></div>`}function bar(n,total){return `<div class="progress"><span style="width:${total?100*n/total:0}%"></span></div>`}function card(m){return `<a class="card module-card" href="#${m[0]}"><div class="module-top"><span class="module-icon">${m[2]}</span><span class="tag">${m[3]}</span></div><h3>${m[1]}</h3><p>${m[4]}</p><span class="module-link">Open workspace →</span></a>`}function challengeRows(limit=20){return modules.find(m=>m[0]==='challenge')[6].slice(0,limit).map((x,i)=>`<div class="habit-row"><input class="check" type="checkbox" data-habit="${i}" ${habits().includes(i)?'checked':''}><div class="row-main"><strong>${x}</strong><small>Daily commitment</small></div><span class="tag">${i+1}/20</span></div>`).join('')}
function home(){return `<section class="hero"><div class="hero-content"><div class="eyebrow">THE ART OF BECOMING · ${today()}</div><h2>Become intentional.<br><span style="color:#d0b17e">Become exceptional.</span></h2><p>Build a life by design. THYSELF brings your habits, health, learning, work and ambitions into one thoughtful space.</p><div class="hero-actions"><button class="btn gold" data-go="dashboard">Enter your dashboard →</button><button class="btn light" data-go="challenge">Begin the 100-day journey</button></div></div></section><div class="grid grid-4" style="margin-top:18px"><div class="card"><div class="metric-icon">✦</div><div class="metric">${done()}<small> / 20</small></div><div class="metric-label">DAILY HABITS COMPLETED</div>${bar(done(),20)}</div><div class="card"><div class="metric-icon">◷</div><div class="metric">100</div><div class="metric-label">DAYS OF INTENTIONAL GROWTH</div></div><div class="card"><div class="metric-icon">◎</div><div class="metric">18</div><div class="metric-label">LIFE MANAGEMENT AREAS</div></div><div class="card"><div class="metric-icon">↗</div><div class="metric">1%</div><div class="metric-label">BETTER, EVERY DAY</div></div></div><div class="grid grid-2" style="margin-top:18px"><section class="card">${ch('Today’s intention')}<div class="quote-card">“Your life does not change by chance. It changes by design.”</div><p style="margin-top:13px">${done()} of 20 habits completed today.</p>${bar(done(),20)}<button class="btn small" style="margin-top:14px" data-go="challenge">Open daily checklist</button></section><section class="card">${ch('Start with the essentials')}<div class="grid grid-2">${modules.slice(2,6).map(m=>card(m)).join('')}</div></section></div><h2 class="section-title">Explore your personal operating system</h2><div class="grid grid-3">${modules.map(card).join('')}</div>`}
function dashboard() {
  const tasks = state.tasks || [];
  const goals = state.goals || [];
  const completedGoals = goals.filter(goal => goal.done).length;
  const pendingTasks = tasks.filter(task => !task.done);
  const startedAreas = Object.values(state.moduleChecks || {})
    .filter(items => Array.isArray(items) && items.length > 0).length;
  const reflectionSaved = Boolean(state.reflection?.[key()]);
  const focus = state.mainFocus || "Intentional living";
  const goalProgress = goals.length ? Math.round((completedGoals / goals.length) * 100) : 0;

  let intelligenceStats = null;
  let intelligenceInsights = [];
  try {
    if (window.ThyselfAdaptive) {
      intelligenceStats = window.ThyselfAdaptive.stats();
      intelligenceInsights = window.ThyselfAdaptive.insights() || [];
    }
  } catch (error) {
    console.warn("Dashboard intelligence summary unavailable:", error);
  }

  const goalPreview = goals.slice(0, 4).map(goal => `
    <div class="dashboard-goal">
      <div class="dashboard-goal-copy">
        <strong>${esc(goal.text)}</strong>
        <small>${esc(goal.area || "Personal growth")}${goal.date ? ` · Target ${esc(goal.date)}` : ""}</small>
      </div>
      <span class="dashboard-goal-status">${goal.done ? "Completed" : "In progress"}</span>
    </div>
  `).join("");

  const insightPreview = intelligenceInsights.slice(0, 3).map(item => `
    <article class="dashboard-insight">
      <span class="dashboard-insight-label">${esc(item.kind || "Observation")}</span>
      <strong>${esc(item.title)}</strong>
      <p>${esc(item.body)}</p>
    </article>
  `).join("");

  const adaptiveSummary = intelligenceStats
    ? `${intelligenceStats.tracked} recorded outcomes · ${intelligenceStats.completionRate}% tracked completion`
    : "Start using your timetable to build a history of your progress.";

  return `
    <section class="dashboard-welcome">
      <div>
        <div class="eyebrow">YOUR PERSONAL OPERATING SYSTEM · ${today()}</div>
        <h1>Make today count.</h1>
        <p>Your life is built through the decisions you repeat. Use this space to focus on what matters and make steady progress.</p>
        <div class="dashboard-welcome-actions">
          <button class="btn gold" data-go="smart-timetable">Open my timetable →</button>
          <button class="btn outline" data-go="challenge">Daily commitments</button>
        </div>
      </div>
    </section>

    <section class="dashboard-stats">
      <div class="card dashboard-stat">
        <div class="metric-icon">✦</div>
        <div class="metric">${done()} / 20</div>
        <div class="metric-label">DAILY COMMITMENTS</div>
        ${bar(done(), 20)}
      </div>
      <div class="card dashboard-stat">
        <div class="metric-icon">◎</div>
        <div class="metric">${completedGoals} / ${goals.length}</div>
        <div class="metric-label">GOALS COMPLETED</div>
        ${bar(completedGoals, goals.length)}
      </div>
      <div class="card dashboard-stat">
        <div class="metric">${pendingTasks.length}</div>
        <div class="metric-label">OPEN ACTIONS</div>
        <p class="muted">Across your personal workspace</p>
      </div>
      <div class="card dashboard-stat">
        <div class="metric">${reflectionSaved ? "✓" : "—"}</div>
        <div class="metric-label">DAILY REFLECTION</div>
        <p class="muted">${reflectionSaved ? "Reflection recorded today" : "Not recorded yet"}</p>
      </div>
    </section>

    <section class="dashboard-layout">
      <div class="dashboard-stack">
        <section class="card dashboard-panel">
          ${ch("Today's commitments", "Small actions. Consistent execution.")}
          <div class="dashboard-section-heading">
            <span class="muted">${done()} of 20 completed</span>
            <button class="dashboard-link" data-go="challenge">View all →</button>
          </div>
          ${bar(done(), 20)}
          ${challengeRows(7)}
          <button class="btn small" data-go="challenge">Open full checklist</button>
        </section>

        <section class="card dashboard-panel">
          ${ch("Your next actions", "Capture the next meaningful thing you need to do.")}
          <form id="taskForm" class="form-grid">
            <div class="field full">
              <label for="taskInput">NEW ACTION</label>
              <input id="taskInput" placeholder="e.g. Complete a project milestone" required>
            </div>
            <div class="field">
              <label for="taskArea">LIFE AREA</label>
              <select id="taskArea">${modules.slice(2).map(module => `<option>${esc(module[1])}</option>`).join("")}</select>
            </div>
            <div class="field" style="align-self:end">
              <button class="btn" type="submit">Add action +</button>
            </div>
          </form>
          <div id="taskList">${taskList()}</div>
        </section>

        <section class="card dashboard-panel">
          ${ch("Your goals", "Keep your longer-term direction visible.")}
          <div class="dashboard-section-heading">
            <span class="muted">${goals.length} recorded · ${goalProgress}% completed</span>
            <button class="dashboard-link" data-go="goals">Manage goals →</button>
          </div>
          ${bar(completedGoals, goals.length)}
          ${goalPreview || `<div class="dashboard-empty">You have not created a goal yet. Add a meaningful outcome and break it into smaller actions.</div>`}
          <button class="btn small outline" data-go="goals">Open goal architecture</button>
        </section>
      </div>

      <div class="dashboard-stack">
        <section class="card dashboard-panel">
          ${ch("Your current direction", "The focus guiding this chapter.")}
          <div class="metric-icon">✧</div>
          <h3>${esc(focus)}</h3>
          <p>Keep your daily commitments connected to the outcomes that matter most.</p>
          <button class="btn small outline" data-go="settings">Update your focus</button>
        </section>

        <section class="card dashboard-panel">
          ${ch("Adaptive Intelligence", "Evidence-based observations from your activity.")}
          <div class="dashboard-insight">
            <span class="dashboard-insight-label">YOUR ACTIVITY</span>
            <strong>Progress record</strong>
            <p>${esc(adaptiveSummary)}</p>
          </div>
          ${insightPreview || `<div class="dashboard-empty">Your personal insights will become more useful as you record timetable outcomes and optional daily check-ins.</div>`}
          <button class="btn small outline" data-go="adaptive-intelligence">Explore intelligence →</button>
        </section>

        <section class="card dashboard-panel">
          ${ch("Your life areas", "Your growth is bigger than one metric.")}
          <div class="dashboard-section-heading">
            <strong class="metric">${startedAreas} / ${modules.length}</strong>
            <span class="muted">Areas started</span>
          </div>
          ${bar(startedAreas, modules.length)}
          <p>Your system includes health, learning, relationships, finances, work, personal development and more.</p>
          <button class="btn small outline" data-go="home">Explore all life areas</button>
        </section>

        <section class="card dashboard-panel">
          ${ch("A moment to reflect", "Awareness is part of meaningful progress.")}
          <p>What is one thing you can do today that your future self will appreciate?</p>
          <button class="btn small" data-go="challenge">Record today's reflection</button>
        </section>
      </div>
    </section>
  `;
}
function taskList(){return (state.tasks||[]).map((t,i)=>`<div class="task-row"><input type="checkbox" class="check" data-task="${i}" ${t.done?'checked':''}><div class="row-main"><strong>${esc(t.text)}</strong><small>${esc(t.area)}</small></div><button class="icon-button" data-deltask="${i}">×</button></div>`).join('')||'<div class="empty">No tasks yet. Add one above.</div>'}
function routinePage(){return `${head('DESIGN YOUR DAY','Daily routine','A flexible rhythm for spiritual grounding, health, focused work, relationships and rest.')}<div class="note">Use this as a starting framework. On university days, replace study and work blocks with your actual lecture timetable. Protect sleep and adapt the schedule to real commitments.</div><div class="grid grid-2" style="margin-top:18px"><section class="card">${ch('Your daily rhythm','Suggested time blocks')}${routine.map(r=>`<div class="routine-row"><span class="time">${r[0]}</span><div class="row-main"><strong>${r[1]}</strong></div><span class="tag">${r[2]}</span></div>`).join('')}</section><section class="card">${ch('Routine standards')}<p>Set a consistent sleep window, prepare in advance, choose three priorities, use focused work blocks, include movement, leave room for recreation and review the schedule weekly.</p><div class="quote-card" style="margin-top:16px">A routine should support your life, not become a cage.</div></section></div><section class="card" style="margin-top:18px">${ch('A weekly rhythm')}<div class="table-wrap"><table><thead><tr><th>Day</th><th>Focus</th><th>Suggested action</th></tr></thead><tbody>${[['Monday','Weekly direction','Set academic and personal priorities'],['Tuesday','Technical growth','Build or improve a project'],['Wednesday','Health','Review movement and recovery'],['Thursday','Business','Prospecting and client delivery'],['Friday','Learning','Review courses and pending work'],['Saturday','Environment','Laundry, cleaning and recreation'],['Sunday','Reflection','Spiritual growth and weekly review']].map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div></section>`}
function challenge(){return `${head('100 DAYS · ONE PROMISE AT A TIME','The 100-day challenge','Track the 20 daily commitments. Build consistency through evidence, reflection and steady improvement.',`<span class="date-chip">${done()} / 20 today</span>`)}<div class="grid grid-4"><div class="card"><div class="metric">${done()}</div><div class="metric-label">COMPLETED TODAY</div></div><div class="card"><div class="metric">${20-done()}</div><div class="metric-label">REMAINING</div></div><div class="card"><div class="metric">${Math.round(done()/20*100)}%</div><div class="metric-label">COMPLETION</div></div><div class="card"><div class="metric">100</div><div class="metric-label">DAYS IN THE JOURNEY</div></div></div><section class="card" style="margin-top:18px">${ch('Today’s 20 commitments','Tick each item only after completing it.')}${bar(done(),20)}${challengeRows()}<div class="note">Checklist data is saved in this browser. Export a backup before clearing browser storage.</div></section><section class="card" style="margin-top:18px">${ch('Daily reflection')}<form id="reflectionForm" class="form-grid"><div class="field full"><label>WHAT WENT WELL?</label><textarea id="reflection" placeholder="Record your wins...">${esc(state.reflection?.[key()]||'')}</textarea></div><div class="field full"><label>WHAT WILL YOU IMPROVE TOMORROW?</label><textarea id="improve" placeholder="One adjustment...">${esc(state.improve?.[key()]||'')}</textarea></div><button class="btn">Save reflection</button></form></section>`}
function modulePage(m){let checks=state.moduleChecks?.[m[0]]||[];let list=m[6];let extra=m[0]==='care'?'<div class="note">AM: gentle cleanse if needed, moisturiser, broad-spectrum SPF 30+. PM: cleanse, optional suitable treatment, moisturiser. Patch-test new products and introduce one active at a time.</div>':m[0]==='fitness'?'<div class="note">Combine strength, aerobic activity, mobility and recovery. Build towards 150 minutes of moderate activity weekly and strength work on at least two days, as appropriate.</div>':m[0]==='finance'?'<div class="note">Track essentials, savings, emergency reserves, education, business capital, investments and personal enjoyment separately.</div>':m[0]==='academics'?'<div class="note">Prepare → attend → review within 24 hours → practise → test understanding → revise → reflect.</div>':'<div class="note">Start small, make actions repeatable, review progress and improve the system as you learn.</div>';return `${head(m[3],m[1],m[4],`<span class="date-chip">${checks.length} / ${list.length} actions</span>`)}<div class="module-detail"><section class="card">${ch('Your action checklist','Mark each action when you have put it in place or completed it.')}<div class="metric">${Math.round(checks.length/list.length*100)}%</div>${bar(checks.length,list.length)}${list.map((x,i)=>`<div class="checklist-item"><input type="checkbox" data-module="${m[0]}" data-index="${i}" ${checks.includes(i)?'checked':''}><label>${x}</label></div>`).join('')}</section><aside class="grid" style="align-content:start"><section class="card"><div class="module-icon">${m[2]}</div><h3 style="margin-top:13px">The intention</h3><p>${m[5]}</p></section><section class="card">${ch('Useful guidance')}${extra}</section><section class="card">${ch('Your personal note')}<textarea id="moduleNote" style="width:100%;min-height:100px;border:1px solid var(--line);border-radius:10px;padding:11px;background:var(--surface);color:var(--ink)" placeholder="Capture a preference, target or reminder...">${esc(state.notes?.[m[0]]||'')}</textarea><button class="btn small" id="saveNote" style="margin-top:10px">Save note</button></section></aside></div>`}
function goals(){return `${head('REFLECT · REVIEW · REALIGN','Goals & insights','Connect everyday behaviour to outcomes that matter over the next 100 days.')}<div class="grid grid-2"><section class="card">${ch('Your 100-day outcomes')}<form id="goalForm" class="form-grid"><div class="field full"><label>GOAL</label><input id="goalText" placeholder="e.g. Publish a portfolio project" required></div><div class="field"><label>AREA</label><select id="goalArea">${modules.slice(2).map(m=>`<option>${m[1]}</option>`).join('')}</select></div><div class="field"><label>TARGET DATE</label><input id="goalDate" type="date"></div><button class="btn">Add goal +</button></form><div id="goalList">${goalList()}</div></section><section class="card">${ch('Weekly review')}<form id="weeklyForm" class="form-grid">${[['weekWin','BIGGEST WIN'],['weekChallenge','BIGGEST CHALLENGE'],['weekChange','ONE CHANGE FOR NEXT WEEK']].map(([id,label])=>`<div class="field full"><label>${label}</label><textarea id="${id}">${esc(state[id]||'')}</textarea></div>`).join('')}<button class="btn">Save weekly review</button></form></section></div>`}function goalList(){return (state.goals||[]).map((g,i)=>`<div class="task-row"><input type="checkbox" class="check" data-goal="${i}" ${g.done?'checked':''}><div class="row-main"><strong>${esc(g.text)}</strong><small>${esc(g.area)} · ${g.date||'No target date'}</small></div><button class="icon-button" data-delgoal="${i}">×</button></div>`).join('')||'<div class="empty">Your goals will appear here.</div>'}
function finance(){let ex=state.expenses||[],sum=ex.reduce((a,e)=>a+Number(e.amount),0);return `${head('MONEY WITH INTENTION','Finance','Give your money direction. Track spending, savings and decisions with clarity.',`<span class="date-chip">Currency: KSh</span>`)}<div class="grid grid-3"><div class="card"><div class="metric">KSh ${sum.toLocaleString('en-KE')}</div><div class="metric-label">RECORDED EXPENSES</div></div><div class="card"><div class="metric">${ex.length}</div><div class="metric-label">TRANSACTIONS LOGGED</div></div><div class="card"><div class="metric">Monthly</div><div class="metric-label">REVIEW RHYTHM</div></div></div><div class="grid grid-2" style="margin-top:18px"><section class="card">${ch('Record an expense')}<form id="expenseForm" class="form-grid"><div class="field"><label>DESCRIPTION</label><input id="expenseName" required></div><div class="field"><label>AMOUNT (KSH)</label><input id="expenseAmount" type="number" min="1" required></div><div class="field"><label>CATEGORY</label><select id="expenseCategory"><option>Food</option><option>Education</option><option>Personal care</option><option>Entertainment</option><option>Business</option><option>Other</option></select></div><div class="field"><label>DATE</label><input id="expenseDate" type="date" value="${key()}"></div><button class="btn">Save expense</button></form></section><section class="card">${ch('Financial principles')}<p>Separate personal and business finances. Build an emergency reserve. Track spending before setting savings targets. Understand risk, fees and time horizon before investing. Review monthly.</p></section></div><section class="card" style="margin-top:18px">${ch('Expense history')}<div class="table-wrap"><table><thead><tr><th>Date</th><th>Description</th><th>Category</th><th>Amount</th><th></th></tr></thead><tbody>${ex.map((e,i)=>`<tr><td>${e.date}</td><td>${esc(e.name)}</td><td>${esc(e.category)}</td><td>KSh ${Number(e.amount).toLocaleString('en-KE')}</td><td><button class="btn outline small" data-delex="${i}">Delete</button></td></tr>`).join('')||'<tr><td colspan="5">No expenses recorded yet.</td></tr>'}</tbody></table></div></section>`}
function settings() {
  const preference = window.ThyselfTheme?.getPreference?.() || "system";
  return `
    ${head("MAKE IT YOURS", "Settings & preferences", "Personalise your workspace and protect your information.")}
    <div class="grid grid-2">
      <section class="card">
        ${ch("Your profile")}
        <form id="settingsForm" class="form-grid">
          <div class="field full">
            <label for="displayName">DISPLAY NAME</label>
            <input id="displayName" value="${esc(state.displayName || "Your journey")}">
          </div>
          <div class="field">
            <label for="wakeTime">WAKE-UP TIME</label>
            <input type="time" id="wakeTime" value="${state.wakeTime || "05:00"}">
          </div>
          <div class="field">
            <label for="bedTime">BEDTIME</label>
            <input type="time" id="bedTime" value="${state.bedTime || "21:00"}">
          </div>
          <div class="field full">
            <label for="mainFocus">MAIN FOCUS THIS CYCLE</label>
            <input id="mainFocus" value="${esc(state.mainFocus || "Intentional living")}">
          </div>
          <button class="btn" type="submit">Save preferences</button>
        </form>
      </section>

      <section class="card">
        ${ch("Appearance", "Choose how THYSELF looks across your devices.")}
        <div class="field">
          <label for="themePreference">DISPLAY THEME</label>
          <select id="themePreference" data-theme-preference>
            <option value="system" ${preference === "system" ? "selected" : ""}>Follow device settings</option>
            <option value="light" ${preference === "light" ? "selected" : ""}>Light appearance</option>
            <option value="dark" ${preference === "dark" ? "selected" : ""}>Dark appearance</option>
          </select>
        </div>
        <p class="muted">Your preference is saved in this browser. Choosing system allows THYSELF to follow your operating-system appearance.</p>
      </section>

      <section class="card">
        ${ch("Data and privacy")}
        <p>Most workspace entries are stored in this browser. Timetable progress and Adaptive Intelligence history are included in the Supabase cloud snapshot only when you choose Cloud Save. Your account authentication is handled by Supabase.</p>
        <div class="settings-row">
          <div><strong>Export your data</strong><small>Download a JSON backup.</small></div>
          <button class="btn small" id="exportData" type="button">Export JSON</button>
        </div>
        <div class="settings-row">
          <div><strong>Import a backup</strong><small>Restore an exported JSON file.</small></div>
          <button class="btn small outline" id="importButton" type="button">Import JSON</button>
          <input id="importFile" type="file" accept="application/json" hidden>
        </div>
        <div class="settings-row">
          <div><strong>Reset local data</strong><small>Delete saved data from this browser.</small></div>
          <button class="btn small outline" id="resetData" type="button">Reset</button>
        </div>
      </section>
    </div>

    <section class="card" style="margin-top:18px">
      ${ch("THYSELF's product direction")}
      <p>A trustworthy personal growth platform built around intentional living, personal understanding and continuous improvement.</p>
      <div class="grid grid-3">
        ${[
          "Secure user accounts", "Cloud database and cross-device sync", "Mobile-first experience",
          "Reminders and calendar integration", "Subscription infrastructure", "Admin dashboard and analytics",
          "Accessibility and localisation", "Privacy and user control", "Reliable deployment"
        ].map(item => `<div class="checklist-item"><span class="metric-icon">✦</span><label>${item}</label></div>`).join("")}
      </div>
    </section>
  `;
}
function render(){let m=modules.find(x=>x[0]===page);let welcome=document.getElementById('userWelcome');if(welcome)welcome.textContent=state.displayName||'Your journey';let html=page==='home'?home():page==='dashboard'?dashboard():page==='routine'?routinePage():page==='smart-timetable'?window.ThyselfSmartTimetable.render():page==='adaptive-intelligence'?window.ThyselfAdaptive.render():page==='challenge'?challenge():page==='goals'?goals():page==='finance'?finance():page==='settings'?settings():m?modulePage(m):home();document.getElementById('pageContent').innerHTML=html;document.getElementById('currentSection').textContent=title(page);bind();if(page==='smart-timetable')window.ThyselfSmartTimetable.bind();if(page==='adaptive-intelligence')window.ThyselfAdaptive.bind()}
function bind(){document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));document.querySelectorAll('[data-habit]').forEach(c=>c.onchange=()=>{state.habits=state.habits||{};let a=habits().filter(x=>x!==Number(c.dataset.habit));if(c.checked)a.push(Number(c.dataset.habit));state.habits[key()]=a;save();render()});document.querySelectorAll('[data-module]').forEach(c=>c.onchange=()=>{state.moduleChecks=state.moduleChecks||{};let id=c.dataset.module,i=Number(c.dataset.index),a=(state.moduleChecks[id]||[]).filter(x=>x!==i);if(c.checked)a.push(i);state.moduleChecks[id]=a;save();render()});let n=document.getElementById('saveNote');if(n)n.onclick=()=>{state.notes=state.notes||{};state.notes[page]=document.getElementById('moduleNote').value;save();toast('Note saved.')};let f=document.getElementById('taskForm');if(f)f.onsubmit=e=>{e.preventDefault();state.tasks=state.tasks||[];state.tasks.push({text:taskInput.value,area:taskArea.value,done:false});save();render();toast('Task added.')};document.querySelectorAll('[data-task]').forEach(c=>c.onchange=()=>{state.tasks[+c.dataset.task].done=c.checked;save();render()});document.querySelectorAll('[data-deltask]').forEach(b=>b.onclick=()=>{state.tasks.splice(+b.dataset.deltask,1);save();render()});let r=document.getElementById('reflectionForm');if(r)r.onsubmit=e=>{e.preventDefault();state.reflection=state.reflection||{};state.improve=state.improve||{};state.reflection[key()]=reflection.value;state.improve[key()]=improve.value;save();toast('Reflection saved.')};let g=document.getElementById('goalForm');if(g)g.onsubmit=e=>{e.preventDefault();state.goals=state.goals||[];state.goals.push({text:goalText.value,area:goalArea.value,date:goalDate.value,done:false});save();render();toast('Goal added.')};document.querySelectorAll('[data-goal]').forEach(c=>c.onchange=()=>{state.goals[+c.dataset.goal].done=c.checked;save();render()});document.querySelectorAll('[data-delgoal]').forEach(b=>b.onclick=()=>{state.goals.splice(+b.dataset.delgoal,1);save();render()});let w=document.getElementById('weeklyForm');if(w)w.onsubmit=e=>{e.preventDefault();['weekWin','weekChallenge','weekChange'].forEach(id=>state[id]=document.getElementById(id).value);save();toast('Weekly review saved.')};let ex=document.getElementById('expenseForm');if(ex)ex.onsubmit=e=>{e.preventDefault();state.expenses=state.expenses||[];state.expenses.unshift({name:expenseName.value,amount:expenseAmount.value,category:expenseCategory.value,date:expenseDate.value});save();render();toast('Expense recorded.')};document.querySelectorAll('[data-delex]').forEach(b=>b.onclick=()=>{state.expenses.splice(+b.dataset.delex,1);save();render()});let s=document.getElementById('settingsForm');if(s)s.onsubmit=e=>{e.preventDefault();['displayName','wakeTime','bedTime','mainFocus'].forEach(id=>state[id]=document.getElementById(id).value);save();toast('Preferences saved.')};let exportBtn=document.getElementById('exportData');if(exportBtn)exportBtn.onclick=()=>{let blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='thyself-backup.json';a.click();URL.revokeObjectURL(a.href)};let ib=document.getElementById('importButton');if(ib)ib.onclick=()=>document.getElementById('importFile').click();let fi=document.getElementById('importFile');if(fi)fi.onchange=async()=>{try{let parsed=JSON.parse(await fi.files[0].text());Object.keys(state).forEach(k=>delete state[k]);Object.assign(state,parsed);save();render();toast('Backup imported.')}catch{toast('Could not read that backup file.')}};let reset=document.getElementById('resetData');if(reset)reset.onclick=()=>{if(confirm('Delete all THYSELF data saved in this browser? Export a backup first if needed.')){localStorage.removeItem('thyself-state');Object.keys(state).forEach(k=>delete state[k]);render();toast('Local data reset.')}}}
const menuToggle=document.getElementById('menuToggle');const sidebar=document.getElementById('sidebar');if(menuToggle&&sidebar){menuToggle.addEventListener('click',()=>{sidebar.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(sidebar.classList.contains('open')));menuToggle.setAttribute('aria-label',sidebar.classList.contains('open')?'Close navigation':'Open navigation')})}document.getElementById('todayLabel').textContent=today();document.getElementById('year').textContent=new Date().getFullYear();window.addEventListener('hashchange',()=>{page=location.hash.slice(1)||'dashboard';sidebar?.classList.remove('open');menuToggle?.setAttribute('aria-expanded','false');menuToggle?.setAttribute('aria-label','Open navigation');nav();render()});nav();render();
