// Extras: portal visibility, position/topper printing, term-result upload.
(function(){
const vis=()=>getN(DB,['settings','portalVis'])||{};
const isHid=(g,k)=>!!(vis()[g]||{})[k];
const wrap=(name,fn)=>{const o=window[name];if(o)window[name]=fn(o);};

// which category each class belongs to (chosen by the admin; new classes are no longer stuck in High)
['getSchoolLevel','getSchoolLevelLocal'].forEach(n=>wrap(n,o=>function(c){const r=o(c),set=getN(DB,['settings','classLevel','c'+c]);
  return {...r,level:set||(/prep|nursery|play|kg/i.test((CLASSES[c]||{}).name||'')?'primary':r.level)};}));

if(!document.querySelector('.nav-tabs')){ // ───── PARENT PORTAL
  wrap('applyBranding',o=>function(){o.apply(this,arguments);
    const btns=[...document.querySelectorAll('.ntab[data-tab]')];
    btns.forEach(b=>{if(isHid('tabs',b.dataset.tab))b.style.display='none';else if(b.dataset.tab!=='school-toppers')b.style.display='';});
    const a=btns.find(b=>b.classList.contains('active')),f=btns.find(b=>b.style.display!=='none');
    if(a&&f&&a.style.display==='none')setTimeout(()=>switchTab(f.dataset.tab),0);});
  const lock=id=>{const e=document.getElementById(id);if(e)e.innerHTML='<div class="no-data"><h3>Results not published yet</h3></div>';};
  const gate=(fn,sel,group,boxes)=>wrap(fn,o=>function(){const s=document.getElementById(sel);
    if(s)[...s.options].forEach(x=>{if(isHid(group,x.value))x.remove();});
    if(s&&!s.options.length&&TERMS.every(t=>isHid(group,t.id)))return boxes.forEach(lock);
    return o.apply(this,arguments);});
  gate('renderSchoolToppers','portalTermSel','topTerms',['schoolToppersBoys','schoolToppersGirls']);
  gate('renderPortalClasswiseToppers','cwPortalTermSel','resTerms',['cwPortalContent']);
  wrap('loadResults',o=>function(cls,tid){const open=TERMS.filter(t=>!isHid('resTerms',t.id));
    if(cls&&!open.length){document.getElementById('resTabs').style.display='none';return lock('resContent');}
    if(cls&&isHid('resTerms',tid))tid=open[0].id;
    o.call(this,cls,tid);
    document.querySelectorAll('#resTabs button').forEach(b=>{if(TERMS.some(t=>isHid('resTerms',t.id)&&b.getAttribute('onclick').includes("'"+t.id+"'")))b.remove();});});
  return;
}

// ───── ADMIN: settings card
window.xVis=cb=>{const v=JSON.parse(JSON.stringify(vis()));v[cb.dataset.g]=v[cb.dataset.g]||{};
  if(cb.checked)delete v[cb.dataset.g][cb.dataset.k];else v[cb.dataset.g][cb.dataset.k]=true;
  setN(DB,['settings','portalVis'],v);markDirty('settings/portalVis',v);};
const chips=(g,list)=>'<div class="x-row">'+list.map(([k,l])=>`<label class="x-chip"><input type="checkbox" data-g="${g}" data-k="${k}" ${isHid(g,k)?'':'checked'} onchange="xVis(this)"> ${esc(l)}</label>`).join('')+'</div>';
wrap('renderSettings',o=>function(){o.apply(this,arguments);
  const sec=document.getElementById('sec-settings');let c=document.getElementById('xVisCard');
  if(!c){c=document.createElement('div');c.id='xVisCard';c.className='x-card';sec.prepend(c);}
  const terms=TERMS.map(t=>[t.id,t.label]);
  c.innerHTML='<h3>👁 What parents can see</h3><p>Ticked = visible. Saves automatically.</p><b>Portal tabs</b>'+chips('tabs',DEFAULT_PORTAL_TABS.map(k=>[k,PORTAL_TAB_LABELS[k]||k]))+
    '<b>Term results &amp; class positions</b>'+chips('resTerms',terms)+'<b>School toppers</b>'+chips('topTerms',terms);});

// ───── ADMIN: print / PDF centre
const val=id=>document.getElementById(id).value;
const table=(title,rows,withClass)=>`<div style="page-break-inside:avoid;margin-bottom:16px"><h3 style="margin:0;padding:6px 10px;background:#1e3a8a;color:#fff;font-size:14px">${esc(title)}</h3><table style="width:100%;border-collapse:collapse;font-size:12px"><tr>${['Position','Student','Father','Roll',...(withClass?['Class']:[]),'Marks','%'].map(h=>`<th style="border:1px solid #999;padding:5px">${h}</th>`).join('')}</tr>${rows.map(s=>`<tr>${[s.rank,s.name,s.father,s.rollNo||'—',...(withClass?[s.className]:[]),s.totalObt+'/'+s.maxObt,s.pct+'%'].map(x=>`<td style="border:1px solid #999;padding:5px">${esc(String(x))}</td>`).join('')}</tr>`).join('')}</table></div>`;
function output(title,body,pdf){
  if(!body)return showToast('No results found for this selection','info');
  const html=`<div style="font-family:Arial,sans-serif;color:#000;background:#fff;padding:8px"><h2 style="text-align:center;margin:0">${esc(SCHOOL.name||'IQRA PUBLIC SCHOOL')}</h2><p style="text-align:center;margin:4px 0 14px">${esc(title)}</p>${body}</div>`;
  if(pdf&&window.html2pdf)return html2pdf().set({margin:8,filename:title.replace(/[^\w]+/g,'-')+'.pdf',html2canvas:{scale:2},jsPDF:{format:'a4'},pagebreak:{mode:['css','legacy']}}).from(html).save();
  const w=window.open('','_blank');if(!w)return showToast('Allow pop-ups to print','err');
  w.document.write('<title>'+esc(title)+'</title>'+html);w.document.close();setTimeout(()=>w.print(),400);
}
const termName=id=>(TERMS.find(t=>t.id===id)||{}).label||'';
window.xClasses=pdf=>{const ids=[...document.querySelectorAll('.x-cls:checked')].map(c=>+c.value),n=+val('xTop'),t=val('xTerm');
  if(!ids.length)return showToast('Tick at least one class','info');
  const body=ids.map(c=>{const d=calcClassToppers(999,c,t)[0];return d?table(d.className,d.allStudents.filter(s=>s.rank<=n)):'';}).join('');
  output(`Top ${n} Position Holders - ${termName(t)}`,body,pdf);};
window.xSchool=(section,pdf)=>{const n=+val('xTop'),t=val('xTerm');
  const body=Object.keys(LEVEL_MAP).filter(k=>LEVEL_MAP[k].section===section).map(k=>{const r=calcToppers(k,t).filter(s=>s.rank<=n);return r.length?table(LEVEL_MAP[k].label,r,true):'';}).join('');
  output(`School Toppers (${section==='girls'?'Girls':'Boys'}) - ${termName(t)}`,body,pdf);};
window.xPick=s=>document.querySelectorAll('.x-cls').forEach(c=>c.checked=s==='all'||c.dataset.s===s);
function printCard(){
  const tabs=document.getElementById('topperAdminTabs');if(!tabs)return;
  let c=document.getElementById('xPrint');if(!c){c=document.createElement('div');c.id='xPrint';c.className='x-card';tabs.before(c);}
  c.innerHTML=`<h3>🖨 Print &amp; PDF centre</h3><div class="x-row"><select id="xTerm" class="s-inp">${TERMS.map(t=>`<option value="${t.id}">${esc(t.label)}</option>`).join('')}</select><select id="xTop" class="s-inp"><option value="3">Top 3 positions</option><option value="5">Top 5 positions</option><option value="10">Top 10 positions</option></select></div>
  <b>Class position holders</b><div class="x-row">${[['boys','All boys'],['girls','All girls'],['all','All'],['none','Clear']].map(([k,l])=>`<button class="x-btn alt" onclick="xPick('${k}')">${l}</button>`).join('')}</div>
  <div class="x-row">${getClassIds().map(i=>`<label class="x-chip"><input type="checkbox" class="x-cls" value="${i}" data-s="${CLASSES[i].section==='girls'?'girls':'boys'}"> ${esc(CLASSES[i].name)}</label>`).join('')}</div>
  <div class="x-row"><button class="x-btn" onclick="xClasses(false)">Print selected</button><button class="x-btn" onclick="xClasses(true)">PDF selected</button></div>
  <b>All school toppers</b><div class="x-row">${['boys','girls'].map(s=>`<button class="x-btn" onclick="xSchool('${s}',false)">Print ${s}</button><button class="x-btn" onclick="xSchool('${s}',true)">PDF ${s}</button>`).join('')}</div>`;
}
wrap('switchSec',o=>function(id){o.apply(this,arguments);if(id==='toppers-admin')printCard();});

// ───── ADMIN: term result CSV upload
const subsOf=c=>getSubs(c).map(n=>({key:fbKey(n),name:n,total:getSubjectTM(c,n)}));
window.xTemplate=c=>{const q=v=>'"'+String(v).replace(/"/g,'""')+'"';
  const lines=[['Roll No','Name','Father',...getSubs(c)],...wkRosterFrom(getStudents(c)).map(r=>[r.roll,r.name,r.father])].map(l=>l.map(q).join(','));
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\uFEFF'+lines.join('\r\n')],{type:'text/csv'}));a.download=`results-class-${c}.csv`;a.click();};
window.xUpload=async(inp,c,t)=>{const f=inp.files[0];inp.value='';if(!f||!canEdit(c))return;
  try{const p=wkImportPlan(await wkReadRows(f),wkRosterFrom(getStudents(c)),subsOf(c));
    if(!p.ok)return alert(p.error);
    p.updates.forEach(u=>{const path=['results','c'+c,t,'s'+u.sid.slice(1)];const m=Object.assign({},getN(DB,path),u.marks);setN(DB,path,m);markDirty(path.join('/'),m);});
    renderTermResult(c,t);
    const bad=[...p.skipped.map(s=>`Row ${s.row}: ${s.reason}`),...p.newStudents.map(s=>`Not in class list: ${s.name}`),...p.missing.map(s=>`No column for ${s}`)];
    bad.length?alert(`Imported ${p.updates.length} students.\n\n`+bad.slice(0,15).join('\n')):showToast(`Imported ${p.updates.length} students`,'ok');
  }catch(e){alert(e.message);}};
wrap('renderTermResult',o=>function(c,t){o.apply(this,arguments);const el=document.getElementById(`si-${c}-${t}`);
  if(el&&canEdit(c))el.insertAdjacentHTML('afterbegin',`<div class="x-row x-card"><b>📥 Upload results (CSV / Excel)</b><label class="x-btn">Choose file<input type="file" hidden accept=".csv,.xlsx,.xls" onchange="xUpload(this,${+c},'${t}')"></label><button class="x-btn alt" onclick="xTemplate(${+c})">Download template</button></div>`);});

// ───── ADMIN: themes (school-wide) and frozen name column
const LOOKS=[['midnight','🌌 Midnight'],['ocean','🌊 Ocean'],['emerald','🌿 Emerald'],['plum','🍇 Plum'],['soft','☁️ Soft light']];
const look=()=>getN(DB,['settings','adminTheme'])||localStorage.getItem('xLook')||'midnight';
const paint=()=>{document.documentElement.dataset.look=look();try{localStorage.setItem('xLook',look());}catch(e){}};
window.xLook=k=>{setN(DB,['settings','adminTheme'],k);markDirty('settings/adminTheme',k);paint();renderSettings();};
wrap('applySettings',o=>function(){o.apply(this,arguments);paint();});
wrap('renderSettings',o=>function(){o.apply(this,arguments);
  let c=document.getElementById('xLookCard');
  if(!c){c=document.createElement('div');c.id='xLookCard';c.className='x-card';document.getElementById('sec-settings').prepend(c);}
  c.innerHTML='<h3>🎨 Admin panel appearance</h3><div class="x-row">'+LOOKS.map(([k,l])=>`<button class="x-btn${k===look()?'':' alt'}" onclick="xLook('${k}')">${l}</button>`).join('')+'</div>';});
paint();
// keep the student / subject name visible while sliding sideways
const freeze=()=>document.querySelectorAll('table').forEach(t=>{const h=t.rows[0];if(!h)return;
  const i=[...h.cells].findIndex(c=>/^(student|name|subject)/i.test(c.textContent.trim()));if(i<0)return;
  [...t.rows].forEach(r=>{const c=r.cells[i];if(c&&c.colSpan===1&&!c.classList.contains('x-stick'))c.classList.add('x-stick');});});
let due=0;new MutationObserver(()=>{if(!due)due=requestAnimationFrame(()=>{due=0;freeze();});}).observe(document.body,{childList:true,subtree:true});
freeze();

// ───── ADMIN: choose classes for each topper category
window.xLevel=(cb,key)=>{const v=cb.checked?LEVEL_MAP[key].levels[0]:'none';setN(DB,['settings','classLevel','c'+cb.value],v);markDirty('settings/classLevel/c'+cb.value,v);renderTopperAdminPanel(key);};
wrap('renderTopperAdminPanel',o=>function(key){o.apply(this,arguments);const m=LEVEL_MAP[key];
  const ids=getClassIds().filter(c=>(CLASSES[c].section==='girls'?'girls':'boys')===m.section);
  document.getElementById('topperAdminPanel').insertAdjacentHTML('afterbegin',`<div class="x-card"><b>Classes counted in ${esc(m.label)}</b><div class="x-row">${ids.map(c=>`<label class="x-chip"><input type="checkbox" value="${c}" ${getSchoolLevel(c).level===m.levels[0]?'checked':''} onchange="xLevel(this,'${key}')"> ${esc(CLASSES[c].name)}</label>`).join('')}</div></div>`);});

// ───── ADMIN: overall school toppers (all classes of one section ranked together)
window.xOverall=(section,pdf)=>{const n=+val('xTop'),t=val('xTerm');
  const ids=getClassIds().filter(c=>(CLASSES[c].section==='girls'?'girls':'boys')===section);
  const r=calcToppers('primary_'+section,t,ids).filter(s=>s.rank<=n),title=`Overall School Toppers (${section==='girls'?'Girls':'Boys'}) - ${termName(t)}`;
  output(title,r.length?table(title,r,true):'',pdf);};
wrap('switchSec',o=>function(id){o.apply(this,arguments);
  if(id==='toppers-admin'&&!document.getElementById('xOverallRow'))document.getElementById('xPrint').insertAdjacentHTML('beforeend','<div id="xOverallRow"><b>Overall school toppers</b><div class="x-row">'+['boys','girls'].map(s=>`<button class="x-btn" onclick="xOverall('${s}',false)">Print ${s}</button><button class="x-btn" onclick="xOverall('${s}',true)">PDF ${s}</button>`).join('')+'</div></div>');
  if(id==='xresults')resultsTab();});

// ───── ADMIN ONLY: Results tab (result printing lives here, not under Students)
wrap('renderTermResult',o=>function(){const r=o.apply(this,arguments);document.querySelectorAll('[id^="trPrintSel-"]').forEach(e=>e.parentElement.remove());return r;});
document.querySelectorAll('[id^="trPrintSel-"]').forEach(e=>e.parentElement.remove());
function resultsTab(){
  const el=document.getElementById('sec-xresults');if(!currentTeacher||currentTeacher.role!=='admin'){el.innerHTML='';return;}
  el.innerHTML=`<div class="x-card"><h3>📑 Term result printing</h3><div class="x-row"><select id="xrTerm" class="s-inp">${TERMS.map(t=>`<option value="${t.id}">${esc(t.label)}</option>`).join('')}</select>${[['boys','All boys'],['girls','All girls'],['all','All classes'],['none','Clear']].map(([k,l])=>`<button class="x-btn alt" onclick="xrPick('${k}')">${l}</button>`).join('')}</div>
  <div class="x-row">${getClassIds().map(i=>`<label class="x-chip"><input type="checkbox" class="xr-cls" value="${i}" data-s="${CLASSES[i].section==='girls'?'girls':'boys'}"> ${esc(CLASSES[i].name)}</label>`).join('')}</div>
  <div class="x-row"><button class="x-btn" onclick="xrOut(false)">Print</button><button class="x-btn" onclick="xrOut(true)">Download PDF</button></div></div>`;
}
window.xrPick=s=>document.querySelectorAll('.xr-cls').forEach(c=>c.checked=s==='all'||c.dataset.s===s);
window.xrOut=pdf=>{const ids=[...document.querySelectorAll('.xr-cls:checked')].map(c=>+c.value),t=val('xrTerm');
  if(!ids.length)return showToast('Tick at least one class','info');
  const html=_buildTermResultHTML(ids,t);
  if(pdf&&window.html2pdf)return html2pdf().set({margin:6,filename:`Results-${termName(t)}.pdf`,html2canvas:{scale:2},jsPDF:{format:'legal',orientation:'landscape'},pagebreak:{mode:['css','legacy']}}).from(html).save();
  const w=window.open('','_blank');if(!w)return showToast('Allow pop-ups to print','err');w.document.write(html);w.document.close();setTimeout(()=>w.print(),400);};
})();
