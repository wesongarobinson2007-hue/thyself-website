/* Run: node smart-timetable-tests.js */
const fs=require('fs'),vm=require('vm'),assert=require('assert');
const source=fs.readFileSync(__dirname+'/smart-timetable.js','utf8');
function engine(settings={}){const store=new Map([['thyself-smart-timetable-v1',JSON.stringify(settings)]]);const context={localStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v)},window:{},console,Date,Math,Intl,Blob:function(){},URL:{},setInterval,clearInterval};vm.runInNewContext(source,context);return context.window.ThyselfSmartTimetable;}
const base={wake:'07:00',bed:'23:00',maxFocused:5,breakEvery:90,breakLength:15,buffer:15,mealLunch:'13:00',mealDinner:'19:00',profile:'balanced',energy:'morning',fixed:'',activities:'Study|Academic|60|5|High|Morning\nExercise|Health|45|3|Medium|Afternoon'};
const normal=engine(base).generate();
assert.equal(Object.keys(normal.schedule).length,7,'generates all seven days');
assert(normal.summary.sessions>0,'places flexible sessions');
for(const events of Object.values(normal.schedule))for(let i=1;i<events.length;i++)assert(events[i].start>=events[i-1].start,'sorts events by start time');
const overlap=engine({...base,fixed:'Monday|08:00|10:00|Class\nMonday|09:00|11:00|Meeting'}).generate();
assert(overlap.warnings.some(x=>x.includes('overlap')),'detects overlapping fixed commitments');
assert.throws(()=>engine({...base,activities:'Broken|Academic|10|5|High|Morning'}).generate(),/invalid duration/,'rejects too-short activity sessions');
assert.throws(()=>engine({...base,bed:'06:00'}).generate(),/Bedtime must be later/,'rejects invalid waking window');
console.log('THYSELF Smart Timetable tests passed: 5 checks.');
