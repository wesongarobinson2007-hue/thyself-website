/* THYSELF Adaptive Intelligence Foundation v1.0
   Local-first, date-aware activity history. Recommendations are advisory only. */
(function () {
  'use strict';
  const KEY = 'thyself-adaptive-foundation-v1';
  const DAYS = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
  const pad = n => String(n).padStart(2,'0');
  const dateKey = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
  const today = () => dateKey(new Date());
  const parse = () => { try { return JSON.parse(localStorage.getItem(KEY)) || null; } catch (_) { return null; } };
  const fresh = () => ({ schemaVersion:1, occurrences:{}, events:[], checkins:{}, feedback:[] });
  let store = Object.assign(fresh(), parse() || {});
  store.occurrences = store.occurrences || {}; store.events = store.events || [];
  store.checkins = store.checkins || {}; store.feedback = store.feedback || [];
  const persist = () => { localStorage.setItem(KEY, JSON.stringify(store)); };
  const uid = () => window.crypto?.randomUUID?.() || `a_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,9)}`;
  const weekDate = day => {
    const d = new Date(); d.setHours(0,0,0,0);
    d.setDate(d.getDate() - ((d.getDay()+6)%7) + DAYS.indexOf(day));
    return d;
  };
  const minutes = n => `${pad(Math.floor(n/60)%24)}:${pad(n%60)}`;
  function logEvent(type, occurrence, extra={}) {
    store.events.push({id:uid(), type, occurrenceId:occurrence.id, date:occurrence.date,
      title:occurrence.title, at:new Date().toISOString(), ...extra});
    if (store.events.length > 5000) store.events = store.events.slice(-5000);
  }
  function syncPlanned() {
    const api = window.ThyselfSmartTimetable;
    const backup = api?.backupData?.();
    const schedule = backup?.settings?.result?.schedule;
    if (!schedule) return;
    const legacyProgress = backup?.progress || {};
    DAYS.forEach(day => {
      const date = dateKey(weekDate(day));
      (schedule[day] || []).filter(e => e.kind === 'activity').forEach(e => {
        const id = `${date}:${e.id}`;
        const old = store.occurrences[id];
        const legacy = legacyProgress[id];
        const legacyStatus = legacy?.status === 'done' ? 'completed' : legacy?.status === 'skipped' ? 'skipped' : null;
        const overdue = date < today() && !old && !legacyStatus;
        store.occurrences[id] = {
          id, date, scheduleId:e.id, title:e.title, category:e.category || 'Personal',
          plannedStart:minutes(e.start), plannedEnd:minutes(e.end),
          plannedDuration:Math.max(0,e.end-e.start), status:old?.status || legacyStatus || (overdue ? 'missed' : 'planned'),
          createdAt:old?.createdAt || new Date().toISOString(),
          updatedAt:old?.updatedAt || new Date().toISOString()
        };
      });
    });
    persist();
  }
  function record(day, eventId, status, extra={}) {
    const date = dateKey(weekDate(day));
    const id = `${date}:${eventId}`;
    const occ = store.occurrences[id] || {id,date,scheduleId:eventId,title:extra.title || 'Scheduled activity',
      category:extra.category || 'Personal',status:'planned'};
    occ.status = status; occ.updatedAt = new Date().toISOString();
    if (status === 'completed') { occ.completedAt = occ.updatedAt; occ.actualCompletionAt = occ.updatedAt; }
    if (extra.actualStart) occ.actualStart = extra.actualStart;
    if (extra.actualEnd) occ.actualEnd = extra.actualEnd;
    if (extra.reason) occ.reason = extra.reason;
    store.occurrences[id] = occ; logEvent(status, occ, extra); persist();
  }
  function recordReschedule(day, eventId, newDay, extra={}) {
    record(day,eventId,'rescheduled',{...extra,newDay});
  }
  function list() { return Object.values(store.occurrences).sort((a,b)=>(a.date+a.plannedStart).localeCompare(b.date+b.plannedStart)); }
  function stats() {
    const all=list(), past=all.filter(o=>o.date<=today());
    const completed=past.filter(o=>o.status==='completed').length;
    const skipped=past.filter(o=>o.status==='skipped').length;
    const missed=past.filter(o=>o.status==='missed').length;
    const eligible=completed+skipped+missed;
    return {total:all.length,tracked:eligible,completed,skipped,missed,
      completionRate:eligible?Math.round(completed/eligible*100):0,
      upcoming:all.filter(o=>o.date>today() || (o.date===today()&&o.status==='planned')).length};
  }
  function insights() {
    const s=stats(), notes=[];
    if (!s.tracked) notes.push({kind:'start',title:'Build your baseline',body:'Record a few real outcomes. THYSELF needs activity history before it can identify reliable patterns.'});
    else if (s.completionRate>=80) notes.push({kind:'positive',title:'Your current rhythm is holding',body:`You completed ${s.completionRate}% of tracked activities. Keep the structure stable before adding more commitments.`});
    else if (s.completionRate<50) notes.push({kind:'gentle',title:'Make the plan lighter',body:`Completion is ${s.completionRate}%. Consider reducing session length or weekly frequency instead of relying on willpower alone.`});
    else notes.push({kind:'steady',title:'Look for friction',body:`Completion is ${s.completionRate}%. Review skipped and missed activities to identify what needs adjusting.`});
    const recent=list().filter(o=>o.date>=dateKey(new Date(Date.now()-6*86400000)));
    const misses=recent.filter(o=>o.status==='missed'||o.status==='skipped').length;
    if (recent.length>=4 && misses/recent.length>=.4) notes.push({kind:'review',title:'Review workload and timing',body:'A sizeable share of recent sessions were skipped or missed. Check whether the timing, duration or workload fits your real week.'});
    const checkins=Object.values(store.checkins).filter(c=>c.date>=dateKey(new Date(Date.now()-6*86400000)));
    if(checkins.length>=3){
      const low=checkins.filter(c=>Number(c.energy)<=2).length;
      if(low>=2) notes.push({kind:'care',title:'Protect recovery',body:'Several recent check-ins recorded low energy. Consider protecting rest and moving demanding work to a more suitable time.'});
    }
    return notes;
  }
  function exportData() { return JSON.parse(JSON.stringify(store)); }
  function importData(data) {
    if(!data || typeof data!=='object') throw new Error('Invalid adaptive history backup.');
    store=Object.assign(fresh(),data);
    store.occurrences=store.occurrences||{};store.events=store.events||[];
    store.checkins=store.checkins||{};store.feedback=store.feedback||[];
    persist();
  }
  function render() {
    syncPlanned();
    const s=stats(), rows=list().filter(o=>o.date<=today()).slice(-8).reverse();
    const insightsHtml=insights().map(x=>`<article class="adaptive-insight"><span class="adaptive-dot ${x.kind}"></span><div><strong>${x.title}</strong><p>${x.body}</p></div></article>`).join('');
    return `<section class="adaptive-hero"><div><div class="eyebrow">THYSELF INTELLIGENCE · FOUNDATION V1</div><h2>Understand your patterns.<br><em>Shape your next chapter.</em></h2><p>Adaptive Intelligence learns from your real timetable outcomes. It offers transparent suggestions; you remain in control.</p></div><div class="adaptive-score"><span>${s.completionRate}%</span><small>tracked completion</small></div></section>
    <div class="grid grid-4 adaptive-metrics"><div class="card"><div class="metric">${s.tracked}</div><div class="metric-label">OUTCOMES TRACKED</div></div><div class="card"><div class="metric">${s.completed}</div><div class="metric-label">COMPLETED</div></div><div class="card"><div class="metric">${s.skipped+s.missed}</div><div class="metric-label">SKIPPED / MISSED</div></div><div class="card"><div class="metric">${s.upcoming}</div><div class="metric-label">UPCOMING / PLANNED</div></div></div>
    <div class="grid grid-2 adaptive-grid"><section class="card">${ch('Your emerging patterns','Suggestions are based on recorded outcomes, not assumptions.')}${insightsHtml}</section><section class="card">${ch('Daily check-in','Optional. Your notes stay in your THYSELF data.') }
      <form id="adaptiveCheckin" class="form-grid"><div class="field"><label>ENERGY (1–5)</label><select id="adaptiveEnergy"><option value="3">3 · Balanced</option><option value="1">1 · Very low</option><option value="2">2 · Low</option><option value="4">4 · Good</option><option value="5">5 · High</option></select></div><div class="field"><label>WORKLOAD (1–5)</label><select id="adaptiveLoad"><option value="3">3 · Manageable</option><option value="1">1 · Light</option><option value="2">2 · Low</option><option value="4">4 · Heavy</option><option value="5">5 · Overloaded</option></select></div><div class="field full"><label>HOW DID TODAY FEEL? (1–5)</label><select id="adaptiveSatisfaction"><option value="3">3 · Okay</option><option value="1">1 · Difficult</option><option value="2">2 · Below expectations</option><option value="4">4 · Good</option><option value="5">5 · Excellent</option></select></div><div class="field full"><label>OPTIONAL NOTE</label><textarea id="adaptiveNote" rows="2" placeholder="What helped? What got in the way?"></textarea></div><button class="btn">Save check-in</button></form></section></div>
    <section class="card" style="margin-top:18px">${ch('Recent activity history','The record compares your planned timetable with the outcomes you mark.') }<div class="table-wrap"><table><thead><tr><th>Date</th><th>Activity</th><th>Planned</th><th>Outcome</th></tr></thead><tbody>${rows.map(o=>`<tr><td>${o.date}</td><td>${escapeHtml(o.title)}</td><td>${o.plannedStart||'—'}–${o.plannedEnd||'—'}</td><td><span class="adaptive-status ${o.status}">${o.status}</span></td></tr>`).join('')||'<tr><td colspan="4">No outcomes recorded yet. Use your timetable to mark activities completed or skipped.</td></tr>'}</tbody></table></div></section>
    <section class="card adaptive-controls" style="margin-top:18px">${ch('Your data, your control')}<p>Adaptive history is stored locally and included in your existing THYSELF cloud backup and JSON export. It is not used to change your timetable automatically.</p><button class="btn outline small" id="adaptiveExport">Export adaptive history</button> <button class="btn outline small" id="adaptiveClear">Delete adaptive history</button></section>`;
  }
  function escapeHtml(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
  function bind() {
    const form=document.getElementById('adaptiveCheckin');
    if(form) form.onsubmit=e=>{e.preventDefault();store.checkins[today()]={date:today(),energy:Number(document.getElementById('adaptiveEnergy').value),workload:Number(document.getElementById('adaptiveLoad').value),satisfaction:Number(document.getElementById('adaptiveSatisfaction').value),note:document.getElementById('adaptiveNote').value.trim(),updatedAt:new Date().toISOString()};persist();window.render();};
    document.getElementById('adaptiveExport')?.addEventListener('click',()=>{const blob=new Blob([JSON.stringify(exportData(),null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='thyself-adaptive-history.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);});
    document.getElementById('adaptiveClear')?.addEventListener('click',()=>{if(!confirm('Delete all adaptive activity history and check-ins from this browser? This does not delete your timetable.'))return;store=fresh();persist();window.render();});
  }
  window.ThyselfAdaptive={render,bind,record,recordReschedule,stats,insights,exportData,importData,syncPlanned};
})();
