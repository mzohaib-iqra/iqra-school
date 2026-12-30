// ═══════════════════════════════════════════════════════════════
//  DEFAULT SETTINGS — all editable by admin in-app
// ═══════════════════════════════════════════════════════════════
const DEFAULT_SETTINGS = {
  sessionYear: "2025-26",
  totalMarks: 100,            // global fallback
  terms: [
    { id:'t1', label:'Term 1', exam:'2025-09-04', syllabus:'2025-07-18' },
    { id:'t2', label:'Term 2', exam:'2025-12-11', syllabus:'2025-11-14' },
    { id:'t3', label:'Term 3', exam:'2026-03-15', syllabus:'2026-02-06' }
  ],
  months: [
    { key:'apr25', label:'April',     yr:2025, term:'t1' },
    { key:'may25', label:'May',       yr:2025, term:'t1' },
    { key:'jun25', label:'June',      yr:2025, term:'t1' },
    { key:'jul25', label:'July',      yr:2025, term:'t1' },
    { key:'aug25', label:'August',    yr:2025, term:'t1' },
    { key:'sep25', label:'September', yr:2025, term:'t1' },
    { key:'oct25', label:'October',   yr:2025, term:'t2' },
    { key:'nov25', label:'November',  yr:2025, term:'t2' },
    { key:'dec25', label:'December',  yr:2025, term:'t2' },
    { key:'jan26', label:'January',   yr:2026, term:'t3' },
    { key:'feb26', label:'February',  yr:2026, term:'t3' },
    { key:'mar26', label:'March',     yr:2026, term:'t3' }
  ],
  classes: {
    // ── BOYS SECTION ──────────────────────────────────────
    1:  { name:'Class 1 (Boys)',   section:'boys', subjects:['English','Maths','Urdu','Islamiat','General Knowledge','Grammar'], totalMarks:100 },
    2:  { name:'Class 2 (Boys)',   section:'boys', subjects:['English','Maths','Urdu','Islamiat','General Knowledge','Grammar'], totalMarks:100 },
    3:  { name:'Class 3 (Boys)',   section:'boys', subjects:['English','Maths','Urdu','Islamiat','General Knowledge','Grammar'], totalMarks:100 },
    4:  { name:'Class 4 (Boys)',   section:'boys', subjects:['English','Maths','Urdu','Islamiat','General Knowledge','Grammar'], totalMarks:100 },
    5:  { name:'Class 5 (Boys)',   section:'boys', subjects:['English','Urdu','Maths','Islamiat','Science','Social Studies','Grammar'], totalMarks:100 },
    6:  { name:'Class 6 (Boys)',   section:'boys', subjects:['English','Urdu','Maths','Islamiat','Science','History','Geography','Grammar'], totalMarks:100 },
    7:  { name:'Class 7 (Boys)',   section:'boys', subjects:['English','Urdu','Maths','Islamiat','Science','History','Geography','Grammar'], totalMarks:100 },
    8:  { name:'Class 8 (Boys)',   section:'boys', subjects:['English','Urdu','Maths','Islamiat','Pak Study','MQH','Physics','Chemistry','Biology'], totalMarks:100, subjectMarks:{'English':75,'Urdu':75,'Maths':75,'Islamiat':75,'Pak Study':75,'MQH':75,'Physics':75,'Chemistry':75,'Biology':75} },
    9:  { name:'Class 9 (Boys)',   section:'boys', subjects:['English','Urdu','Maths','Islamiat','Pak Study','MQH','Physics','Chemistry','Biology'], totalMarks:100, subjectMarks:{'English':75,'Urdu':75,'Maths':75,'Islamiat':75,'Pak Study':75,'MQH':75,'Physics':75,'Chemistry':75,'Biology':75} },
    10: { name:'Class 10 (Boys)',  section:'boys', subjects:['English','Urdu','Maths','Islamiat','Pak Study','MQH','Physics','Chemistry','Biology'], totalMarks:100, subjectMarks:{'English':75,'Urdu':75,'Maths':75,'Islamiat':75,'Pak Study':75,'MQH':75,'Physics':75,'Chemistry':75,'Biology':75} },
    11: { name:'Class 11 (Boys)',  section:'boys', subjects:['English','Urdu','Maths','Islamiat','Pak Study','MQH','Physics','Chemistry','Biology'], totalMarks:100, subjectMarks:{'English':75,'Urdu':75,'Maths':75,'Islamiat':75,'Pak Study':75,'MQH':75,'Physics':75,'Chemistry':75,'Biology':75} },
    12: { name:'Class 12 (Boys)',  section:'boys', subjects:['English','Urdu','Maths','Islamiat','Pak Study','MQH','Physics','Chemistry','Biology'], totalMarks:100, subjectMarks:{'English':75,'Urdu':75,'Maths':75,'Islamiat':75,'Pak Study':75,'MQH':75,'Physics':75,'Chemistry':75,'Biology':75} },
    // ── GIRLS SECTION ─────────────────────────────────────
    104: { name:'Class 4 (Girls)',  section:'girls', subjects:['English','Maths','Urdu','Islamiat','General Knowledge','Grammar'], totalMarks:100 },
    105: { name:'Class 5 (Girls)',  section:'girls', subjects:['English','Urdu','Maths','Islamiat','Science','Social Studies','Grammar'], totalMarks:100 },
    106: { name:'Class 6 (Girls)',  section:'girls', subjects:['English','Urdu','Maths','Islamiat','Science','History','Geography','Grammar'], totalMarks:100 },
    107: { name:'Class 7 (Girls)',  section:'girls', subjects:['English','Urdu','Maths','Islamiat','Science','History','Geography','Grammar'], totalMarks:100 },
    108: { name:'Class 8 (Girls)',  section:'girls', subjects:['English','Urdu','Maths','Islamiat','Pak Study','MQH','Physics','Chemistry','Biology'], totalMarks:100, subjectMarks:{'English':75,'Urdu':75,'Maths':75,'Islamiat':75,'Pak Study':75,'MQH':75,'Physics':75,'Chemistry':75,'Biology':75} },
    109: { name:'Class 9 (Girls)',  section:'girls', subjects:['English','Urdu','Maths','Islamiat','Pak Study','MQH','Physics','Chemistry','Biology'], totalMarks:100, subjectMarks:{'English':75,'Urdu':75,'Maths':75,'Islamiat':75,'Pak Study':75,'MQH':75,'Physics':75,'Chemistry':75,'Biology':75} },
    110: { name:'Class 10 (Girls)', section:'girls', subjects:['English','Urdu','Maths','Islamiat','Pak Study','MQH','Physics','Chemistry','Biology'], totalMarks:100, subjectMarks:{'English':75,'Urdu':75,'Maths':75,'Islamiat':75,'Pak Study':75,'MQH':75,'Physics':75,'Chemistry':75,'Biology':75} },
    111: { name:'Class 11 (Girls)', section:'girls', subjects:['English','Urdu','Maths','Islamiat','Pak Study','MQH','Physics','Chemistry','Biology'], totalMarks:100, subjectMarks:{'English':75,'Urdu':75,'Maths':75,'Islamiat':75,'Pak Study':75,'MQH':75,'Physics':75,'Chemistry':75,'Biology':75} },
    112: { name:'Class 12 (Girls)', section:'girls', subjects:['English','Urdu','Maths','Islamiat','Pak Study','MQH','Physics','Chemistry','Biology'], totalMarks:100, subjectMarks:{'English':75,'Urdu':75,'Maths':75,'Islamiat':75,'Pak Study':75,'MQH':75,'Physics':75,'Chemistry':75,'Biology':75} }
  },
  school: {
    name:        'IQRA PUBLIC SCHOOL AND COLLEGE',
    city:        'DARA PEZU (Boys & Girls)',
    phone1:      '03471575196',
    phone2:      '03701575196',
    socials: [
      { label:'Facebook', url:'', icon:'📘' },
      { label:'TikTok',   url:'tiktok.com/ipscpezu', icon:'🎵' }
    ],
    founderName: 'Principal Abdul Qayyum Khan (Late)',
    founderDesc: 'IQRA is an educational institute founded by Principal Abdul Qayyum Khan (Late) in 1999. His vision of excellence in education lives on in every student.'
  },
  // ── Portal appearance ────────────────────────────────────
  portal: {
    fontSize:   'md',        // sm | md | lg | xl
    fontFamily: 'DM Sans',   // DM Sans | Georgia | Arial | Roboto
    accentColor:'#6366f1',   // any hex
    boldHeaders: true
  },
  // ── Planner year range ───────────────────────────────────
  plannerYear: { start: 2025, end: 2026 },
  // ── Class display order (array of class IDs) ─────────────
  classOrder: [],
  // ── Announcements ────────────────────────────────────────
  announcements: [],          // [{id, text, color, active, createdAt}]
  // ── School toppers (manual overrides) ────────────────────
  toppers: {
    // auto-calculated from term results, but can be overridden
    // format: { primary_boys: [{rank,name,father,cls,pct,override}], ... }
  }
};

// Live settings (loaded from Firebase)
let SETTINGS = JSON.parse(JSON.stringify(DEFAULT_SETTINGS));
let TERMS     = SETTINGS.terms;
let MONTHS    = SETTINGS.months;
let CLASSES   = SETTINGS.classes;
let SCHOOL    = SETTINGS.school;

function getClassIds(){
  const all=Object.keys(CLASSES).map(Number);
  // If classOrder is set in SETTINGS, use it; otherwise sort Boys(1-99) then Girls(100+)
  const order=(SETTINGS.classOrder||[]).map(Number).filter(id=>all.includes(id));
  const rest=all.filter(id=>!order.includes(id))
    .sort((a,b)=>{
      // Boys first (1-99), then Girls (100+), each sorted numerically
      const aG=a>=100,bG=b>=100;
      if(aG!==bG) return aG?1:-1;
      return a-b;
    });
  return [...order,...rest];
}
function getSubs(cls){
  const subs=CLASSES[cls]?.subjects;
  if(!subs) return [];
  // Firebase sometimes returns arrays as numeric-keyed objects {0:'English',1:'Maths',...}
  if(Array.isArray(subs)) return subs;
  return Object.keys(subs).sort((a,b)=>+a-+b).map(k=>subs[k]);
}
function getClassTM(cls){ return parseFloat(CLASSES[cls]?.totalMarks || SETTINGS.totalMarks || 100); }
// Get total marks for a specific subject in a class (falls back to class total)
function getSubjectTM(cls, sub){
  const subMarks = CLASSES[cls]?.subjectMarks;
  if(subMarks && subMarks[sub] !== undefined) return parseFloat(subMarks[sub]);
  return getClassTM(cls);
}
// Check if class uses per-subject marks (class 8–12 and girls 8–12)
function hasPerSubjectMarks(cls){ return !!(CLASSES[cls]?.subjectMarks); }

// ── Class ordering ────────────────────────────────────────────
function getOrderedClassIds(){ return getClassIds(); } // alias

// ── School level groupings ────────────────────────────────────
function getSchoolLevel(cls){
  const c=CLASSES[cls];
  const section=c?.section||'boys';
  const num=cls>100?cls-100:cls;
  const level=num<=5?'primary':num<=8?'middle':'high';
  return {level,section,label:level.charAt(0).toUpperCase()+level.slice(1)};
}

// ── Generate months from planner year ──────────────────────────
function generateMonthsFromYear(startYear, endYear, terms){
  const sy=parseInt(startYear)||2025;
  const ey=parseInt(endYear)||sy+1;
  const allMonths=[
    {month:3,label:'April'},  {month:4,label:'May'},   {month:5,label:'June'},
    {month:6,label:'July'},   {month:7,label:'August'},{month:8,label:'September'},
    {month:9,label:'October'},{month:10,label:'November'},{month:11,label:'December'},
    {month:0,label:'January'},{month:1,label:'February'},{month:2,label:'March'}
  ];
  const t=terms||TERMS;
  const t1End=t[0]?.syllabus||`${sy}-07-18`;
  const t2End=t[1]?.syllabus||`${sy}-11-14`;
  return allMonths.map((m,i)=>{
    const yr=m.month>=3?sy:ey;
    const mon=String(m.month+1).padStart(2,'0');
    const key=(m.label.slice(0,3).toLowerCase())+(String(yr).slice(2));
    // Assign term based on month position
    const term=i<=5?'t1':i<=8?'t2':'t3';
    return{key,label:m.label,yr,term};
  });
}

const TC   = { t1:'#f97316', t2:'#3b82f6', t3:'#22c55e' };
const TLbl = { t1:'Term 1',  t2:'Term 2',  t3:'Term 3'  };

// ── Helpers ──────────────────────────────────────────────────
function esc(s){ return String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function pct(o,t){ return (t&&t>0) ? ((o/t)*100).toFixed(1) : '0.0'; }

function grade(p){
  if(p===null||p===undefined||isNaN(p)) return {l:'—',c:'#8a7f72'};
  p=parseFloat(p);
  if(p>=90) return {l:'A+',c:'#16a34a'};
  if(p>=75) return {l:'A', c:'#65a30d'};
  if(p>=60) return {l:'B', c:'#d97706'};
  if(p>=45) return {l:'C', c:'#ea580c'};
  if(p>=33) return {l:'D', c:'#dc2626'};
  return {l:'F',c:'#9f1239'};
}
function gradeMsg(p){
  if(p==null) return '';
  p=parseFloat(p);
  if(p>=90) return 'Excellent 🌟';
  if(p>=75) return 'Very Good 👍';
  if(p>=60) return 'Good ✔';
  if(p>=45) return 'Satisfactory';
  if(p>=33) return 'Needs Improvement';
  return 'Needs Attention ⚠';
}
function getN(obj,keys){
  let c=obj;
  for(const k of keys){ if(!c||c[k]===undefined) return undefined; c=c[k]; }
  return c;
}
function setN(obj,keys,v){
  let c=obj;
  for(let i=0;i<keys.length-1;i++){
    if(!c[keys[i]]||typeof c[keys[i]]!=='object') c[keys[i]]={};
    c=c[keys[i]];
  }
  c[keys[keys.length-1]]=v;
}
function fbKey(s){ return String(s).replace(/[.#$\/\[\]\s]/g,'_'); }
function daysTo(ds){ const n=new Date(); n.setHours(0,0,0,0); return Math.ceil((new Date(ds)-n)/86400000); }
function fmtDate(ds){ return new Date(ds).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'}); }
function todayKey(){ const d=new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; }
function fmtDay(k){ return new Date(k+'T00:00:00').toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long',year:'numeric'}); }

// Get school week range: Monday→Saturday (school closed Sunday)
function getWeekRange(dateStr){
  const d = new Date(dateStr+'T00:00:00');
  const day = d.getDay(); // 0=Sun,1=Mon,...,6=Sat
  // If Sunday, move to next Monday
  const diffToMon = (day===0)?1:(1-day);
  const mon = new Date(d); mon.setDate(d.getDate()+diffToMon);
  const sat = new Date(mon); sat.setDate(mon.getDate()+5); // Mon+5=Sat
  function fmt(dt){ return `${dt.getFullYear()}-${String(dt.getMonth()+1).padStart(2,'0')}-${String(dt.getDate()).padStart(2,'0')}`; }
  return { start: fmt(mon), end: fmt(sat) };
}

// Get only FULLY COMPLETED Mon-Sat weeks in a month
// A week is "complete" if its Saturday is before today
function getCompletedWeeksInMonth(year, month){ // month 0-indexed
  const today = new Date(); today.setHours(0,0,0,0);
  const allWeeks = getWeeksInMonth(year, month);
  // A week is complete if its last date (Saturday) < today
  const completed = allWeeks.filter(wk => {
    const lastDate = wk.dates[wk.dates.length - 1];
    const sat = new Date(lastDate + 'T00:00:00');
    return sat < today;
  });
  // If no week is complete yet (e.g. first day of month), use last 4 completed weeks from previous months
  if(completed.length === 0){
    // Walk back up to 4 weeks from today
    const fallback = [];
    const d = new Date(today);
    // Go to last Saturday
    while(d.getDay() !== 6) d.setDate(d.getDate() - 1);
    for(let w = 0; w < 4; w++){
      const sat = new Date(d);
      const mon = new Date(d); mon.setDate(d.getDate() - 5);
      function fmt(dt){ return `${dt.getFullYear()}-${String(dt.getMonth()+1).padStart(2,'0')}-${String(dt.getDate()).padStart(2,'0')}`; }
      const dates = [];
      for(let i = 0; i < 6; i++){
        const dd = new Date(mon); dd.setDate(mon.getDate() + i);
        dates.push(fmt(dd));
      }
      fallback.unshift({ start: fmt(mon), end: fmt(sat), dates });
      d.setDate(d.getDate() - 7);
    }
    return fallback;
  }
  return completed;
}

// Generate Mon→Sat (6 days, no Sunday)
function getWeekDates(startStr){
  const dates=[];
  const start=new Date(startStr+'T00:00:00');
  for(let i=0;i<6;i++){ // 6 days: Mon-Sat
    const d=new Date(start); d.setDate(start.getDate()+i);
    dates.push(`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`);
  }
  return dates;
}

// Get all Mon-Sat weeks in a given month
function getWeeksInMonth(year, month){ // month 0-indexed
  const weeks=[];
  const firstDay=new Date(year,month,1);
  const lastDay=new Date(year,month+1,0);
  // Find first Monday
  let cur=new Date(firstDay);
  const dow=cur.getDay();
  if(dow!==1) cur.setDate(cur.getDate()+(dow===0?1:8-dow));
  while(cur<=lastDay){
    const mon=new Date(cur);
    const sat=new Date(cur); sat.setDate(cur.getDate()+5);
    function fmt(dt){return `${dt.getFullYear()}-${String(dt.getMonth()+1).padStart(2,'0')}-${String(dt.getDate()).padStart(2,'0')}`;}
    weeks.push({start:fmt(mon),end:fmt(sat<=lastDay?sat:lastDay),dates:[]});
    for(let i=0;i<6;i++){const d=new Date(mon);d.setDate(mon.getDate()+i);if(d<=lastDay)weeks[weeks.length-1].dates.push(fmt(d));}
    cur.setDate(cur.getDate()+7);
  }
  return weeks;
}


// ══════════════════════════════════════════════════════════════
//  WEEKLY TEST ENGINE
//  Shared by the admin panel and the parent portal so both always
//  calculate marks, pass/fail and positions the same way.
//  Pure functions: no DOM, no database access (data is passed in).
//
//  Data layout (under iqra/weeklyTests):
//    {weekId}: { name, order, date,
//                classes: { c9: { subjects: { <key>: {name,total,order} },
//                                 students: { s0: {marks:{<key>:n}},        // s<n> = position in class list
//                                             x1abc: {name,father,roll,marks:{..}} } } } } }  // x… = added by hand
// ══════════════════════════════════════════════════════════════
const WK_PASS_PCT = 60;   // a weekly test is passed at 60% or more

const WK_GROUPS = [
  { key:'matric_boys',  label:'Class 9 & 10 · Boys',   short:'9 & 10 Boys',   section:'boys',  nums:[9,10],  level:'matric' },
  { key:'matric_girls', label:'Class 9 & 10 · Girls',  short:'9 & 10 Girls',  section:'girls', nums:[9,10],  level:'matric' },
  { key:'fsc_boys',     label:'Class 11 & 12 · Boys',  short:'11 & 12 Boys',  section:'boys',  nums:[11,12], level:'fsc' },
  { key:'fsc_girls',    label:'Class 11 & 12 · Girls', short:'11 & 12 Girls', section:'girls', nums:[11,12], level:'fsc' }
];

function wkClassNum(cls){ const n=+cls; return n>100 ? n-100 : n; }
function wkClassSection(cls, classesMap){
  const s = classesMap && classesMap[cls] && classesMap[cls].section;
  return s || (+cls>100 ? 'girls' : 'boys');
}
// Which class ids belong to a group (boys and girls are always kept apart)
function wkGroupClassIds(group, allIds, classesMap){
  return (allIds||[]).filter(c => group.nums.includes(wkClassNum(c)) && wkClassSection(c, classesMap)===group.section)
                     .sort((a,b)=>(+a)-(+b));
}

function wkNum(v){
  if(v===null||v===undefined||v==='') return null;
  const n = typeof v==='number' ? v : parseFloat(v);
  return Number.isFinite(n) ? n : null;
}
function wkRound2(n){ return Math.round(n*100)/100; }
function wkFmt(p){ return (p===null||p===undefined) ? '—' : String(wkRound2(p)); }

// Class list as stored in Firebase → [{sid,name,father,roll,extra:false}]
// sid is 's'+position, the same convention the term results use.
function wkRosterFrom(raw){
  const out=[];
  if(!raw) return out;
  const push=(v,i)=>{
    if(v && typeof v==='object')
      out.push({ sid:'s'+i, name:String(v.name||'').trim(), father:String(v.father||'').trim(),
                 roll:String(v.roll!==undefined&&v.roll!==null ? v.roll : (v.rollNo||'')).trim(), extra:false });
  };
  if(Array.isArray(raw)) raw.forEach((v,i)=>push(v,i));
  else Object.keys(raw).filter(k=>/^\d+$/.test(k)).sort((a,b)=>a-b).forEach(k=>push(raw[k],+k));
  return out;
}

// Subjects chosen for one class in one week → [{key,name,total,order}]
function wkSubjectList(classNode){
  const subs = (classNode && classNode.subjects) || {};
  return Object.keys(subs).map(k=>{
    const s = subs[k] || {};
    const order = wkNum(s.order);
    return { key:k, name:String(s.name||k), total:wkNum(s.total)||0, order: order===null?0:order };
  }).filter(s=>s.total>0).sort((a,b)=>a.order-b.order || a.name.localeCompare(b.name));
}

// Positions. Only students who sat the test AND passed (>= 60%) are ranked.
// Equal percentages share a position and the next percentage takes the very next
// position, e.g. 96.7, 96.7, 92.3 -> 1st, 1st, 2nd.
function wkAssignRanks(rows){
  const elig = rows.filter(r=>r.appeared && r.pass).sort((a,b)=>b.pct-a.pct);
  let rank=0, prev=null;
  elig.forEach(r=>{ if(prev===null || r.pct!==prev) rank++; r.rank=rank; prev=r.pct; });
  const size={}; elig.forEach(r=>{ size[r.rank]=(size[r.rank]||0)+1; });
  elig.forEach(r=>{ r.tied = size[r.rank]>1; });
  rows.forEach(r=>{ if(!(r.appeared && r.pass)){ r.rank=null; r.tied=false; } });
}

// Everything for one class in one week: columns, per-student totals, %, status, class position.
// Rows keep class-list order (so a grid doesn't jump around while marks are typed in).
function wkComputeClass(classNode, roster){
  const subjects = wkSubjectList(classNode);
  const maxTotal = subjects.reduce((a,s)=>a+s.total,0);
  const entries = (classNode && classNode.students) || {};
  const rows = [];
  const build=(sid, base, extra)=>{
    const ent = entries[sid] || {};
    const marks = ent.marks || {};
    const cells = {}; let obtained=0, appeared=false;
    subjects.forEach(s=>{
      const v = wkNum(marks[s.key]);
      cells[s.key] = v;
      if(v!==null){ obtained+=v; appeared=true; }   // a blank subject counts as 0 once the student has sat any paper
    });
    const pct = (appeared && maxTotal>0) ? wkRound2(obtained/maxTotal*100) : null;
    rows.push({
      sid, extra,
      name:   extra ? String(ent.name||'').trim()   : base.name,
      father: extra ? String(ent.father||'').trim() : base.father,
      roll:   extra ? String(ent.roll||'').trim()   : base.roll,
      cells, obtained: wkRound2(obtained), maxTotal, appeared, pct,
      pass: pct!==null && pct>=WK_PASS_PCT, rank:null, tied:false
    });
  };
  (roster||[]).forEach(r=>build(r.sid, r, false));
  Object.keys(entries).filter(k=>k.charAt(0)==='x').sort().forEach(k=>build(k, null, true));
  wkAssignRanks(rows);
  return { subjects, maxTotal, rows };
}

// Display order: ranked students first, then those below the pass mark, then those who didn't sit.
function wkSortRows(rows){
  const grp = r => r.rank!==null ? 0 : (r.appeared ? 1 : 2);
  return rows.slice().sort((a,b)=> grp(a)-grp(b) || (grp(a)<2 ? (b.pct-a.pct) : 0) || a.name.localeCompare(b.name));
}

// One group (e.g. Class 9 & 10 Boys) for one week: per-class results plus the overall
// ranking across ALL classes of the group, ranked by percentage.
function wkComputeGroup(weekNode, classIds, rosterOf, classesMap){
  const classes = (classIds||[]).map(cls=>{
    const cn = weekNode && weekNode.classes ? weekNode.classes['c'+cls] : null;
    const nm = classesMap && classesMap[cls] && classesMap[cls].name;
    return { cls, name: nm || ('Class '+cls), data: wkComputeClass(cn, rosterOf(cls)) };
  });
  const overall = [];
  classes.forEach(c=>c.data.rows.forEach(r=>{
    overall.push(Object.assign({}, r, { cls:c.cls, className:c.name, classRank:r.rank, classTied:r.tied }));
  }));
  wkAssignRanks(overall);                       // overall rank replaces the class rank on these copies
  return {
    classes,
    overall: wkSortRows(overall),
    toppers: overall.filter(r=>r.rank===1),     // every student sharing the top % is an overall topper
    hasData: overall.some(r=>r.appeared)
  };
}

function wkWeekList(all){
  return Object.keys(all||{}).map(id=>{
    const w = all[id] || {};
    const o = wkNum(w.order);
    return { id, name:String(w.name||id), order:o===null?0:o, date:w.date||'' };
  }).sort((a,b)=>a.order-b.order || a.id.localeCompare(b.id));
}
function wkWeekHasData(weekNode){
  const cls = (weekNode && weekNode.classes) || {};
  return Object.keys(cls).some(k=>{
    const st = cls[k] && cls[k].students;
    return !!st && Object.keys(st).some(sid=>{
      const m = st[sid] && st[sid].marks;
      return !!m && Object.keys(m).some(sk=>wkNum(m[sk])!==null);
    });
  });
}

// ── File import ─────────────────────────────────────────────
// Reads CSV text into rows of cells. Handles quotes, commas inside quotes,
// Excel's UTF-8 marker, and comma / semicolon / tab separated files.
function wkParseCSV(text){
  text = String(text||'').replace(/^\uFEFF/,'');
  const first = text.split(/\r?\n/)[0] || '';
  const counts = { ',':0, ';':0, '\t':0 };
  let inQ=false;
  for(const ch of first){ if(ch==='"') inQ=!inQ; else if(!inQ && counts[ch]!==undefined) counts[ch]++; }
  const best = Object.keys(counts).sort((a,b)=>counts[b]-counts[a])[0];
  const d = counts[best]>0 ? best : ',';
  const rows=[]; let row=[], cell='', q=false;
  for(let i=0;i<text.length;i++){
    const c=text[i];
    if(q){
      if(c==='"'){ if(text[i+1]==='"'){ cell+='"'; i++; } else q=false; }
      else cell+=c;
    }
    else if(c==='"') q=true;
    else if(c===d){ row.push(cell); cell=''; }
    else if(c==='\n' || c==='\r'){ if(c==='\r' && text[i+1]==='\n') i++; row.push(cell); cell=''; rows.push(row); row=[]; }
    else cell+=c;
  }
  if(cell!=='' || row.length){ row.push(cell); rows.push(row); }
  return rows.filter(r=>r.some(c=>String(c).trim()!==''));
}

// Lower-case, drop "(50)" style notes and punctuation so "Roll No.", "roll no" and "ROLL NO" all match.
function wkNorm(s){
  return String(s===null||s===undefined?'':s).toLowerCase().replace(/\(.*?\)/g,' ')
    .replace(/[^a-z0-9\u0600-\u06FF]+/g,' ').trim();
}

// Works out what an uploaded table would change, WITHOUT changing anything.
// rows: array of arrays (header row + student rows) from CSV / Excel / Word.
// roster: wkRosterFrom() result. subjects: wkSubjectList() result (the ones chosen for this week).
function wkImportPlan(rows, roster, subjects){
  const NAME=['name','student name','student','students name','full name','candidate name','student s name'];
  const FATHER=['father','father name','fathers name','father s name','guardian','parent'];
  const ROLL=['roll','roll no','rollno','roll number','roll num','reg no','registration no'];
  const SKIP=['s no','sr','sr no','serial','no','sno','total','obtained','obtained marks','percentage','percent','status','position','rank','grade','remarks','class'];

  let hi=-1;
  for(let i=0;i<Math.min(rows.length,8);i++){
    if(rows[i].some(c=>NAME.includes(wkNorm(c)))){ hi=i; break; }
  }
  if(hi<0) return { ok:false, error:'Could not find a header row with a "Name" column.' };
  const head = rows[hi].map(wkNorm);
  const find = list => head.findIndex(h=>list.includes(h));
  const nameCol=find(NAME), fatherCol=find(FATHER), rollCol=find(ROLL);

  const subCols=[]; const missing=[];
  subjects.forEach(s=>{
    const c = head.findIndex(h=>h===wkNorm(s.name));
    if(c>=0) subCols.push({ col:c, key:s.key, name:s.name, total:s.total }); else missing.push(s.name);
  });
  if(!subCols.length) return { ok:false, error:'None of the selected subjects were found as column headings ('+subjects.map(s=>s.name).join(', ')+').' };
  const used = new Set([nameCol, fatherCol, rollCol, ...subCols.map(s=>s.col)]);
  const ignored = rows[hi].map((h,i)=>({h:String(h).trim(), i}))
    .filter(x=>x.h && !used.has(x.i) && !SKIP.includes(wkNorm(x.h))).map(x=>x.h);

  const cell = (r,c) => (c>=0 && r[c]!==undefined && r[c]!==null) ? String(r[c]).trim() : '';
  const updatesBySid = {};     // sid -> {key: value}
  const newByKey = {};         // normalised name|father -> {name,father,roll,marks}
  const skipped = [];
  let rowsRead=0;

  rows.slice(hi+1).forEach((r,ri)=>{
    const rowNo = hi+ri+2;
    const name=cell(r,nameCol), father=cell(r,fatherCol), roll=cell(r,rollCol);
    if(!name && !roll) return;
    rowsRead++;

    let hit=null;
    if(roll){
      const m = roster.filter(x=>x.roll && wkNorm(x.roll)===wkNorm(roll));
      if(m.length===1) hit=m[0];
    }
    if(!hit && name){
      let m = roster.filter(x=>wkNorm(x.name)===wkNorm(name));
      if(m.length>1 && father) m = m.filter(x=>wkNorm(x.father)===wkNorm(father));
      if(m.length===1) hit=m[0];
      else if(m.length>1){ skipped.push({ row:rowNo, reason:'"'+name+'" matches more than one student — add the roll number' }); return; }
    }

    const marks={};
    subCols.forEach(sc=>{
      const raw = cell(r, sc.col);
      if(raw==='') return;
      if(!/^-?\d+(\.\d+)?$/.test(raw)){ skipped.push({ row:rowNo, reason:'"'+raw+'" in '+sc.name+' is not a number' }); return; }
      const v = parseFloat(raw);
      if(v<0 || v>sc.total){ skipped.push({ row:rowNo, reason:raw+' in '+sc.name+' is outside 0–'+sc.total }); return; }
      marks[sc.key]=v;
    });

    if(hit){
      updatesBySid[hit.sid] = Object.assign(updatesBySid[hit.sid]||{}, marks);
    } else if(name){
      const k = wkNorm(name)+'|'+wkNorm(father);
      if(!newByKey[k]) newByKey[k] = { name, father, roll, marks:{} };
      Object.assign(newByKey[k].marks, marks);
    }
  });

  const updates = Object.keys(updatesBySid).map(sid=>({ sid, marks:updatesBySid[sid] }));
  const newStudents = Object.keys(newByKey).map(k=>newByKey[k]);
  const cellsCount = updates.reduce((a,u)=>a+Object.keys(u.marks).length,0) + newStudents.reduce((a,u)=>a+Object.keys(u.marks).length,0);
  return { ok:true, updates, newStudents, skipped, missing, ignored, stats:{ rows:rowsRead, matched:updates.length, added:newStudents.length, cells:cellsCount } };
}

// "D/O" for girls, "S/O" for boys
function xSO(o,cls){
  o=o||{};const c=cls||o.cls;
  if(c&&CLASSES[c])return CLASSES[c].section==='girls'?'D/O':'S/O';
  if(o.className)return /girls/i.test(o.className)?'D/O':'S/O';
  const girl=Object.keys(CLASSES).some(k=>CLASSES[k].section==='girls'&&Object.values(getN(DB,['students','c'+k])||{}).some(s=>s&&s.name===o.name&&(s.father||'')===(o.father==='—'?'':o.father||'')));
  return girl?'D/O':'S/O';
}
