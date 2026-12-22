/* ============================================================
   CLASSES, ASSISTANTS AND ACTIVITY LOG — instructor dashboard.
   Classes:    iedbook/classList/$classId = {name,term,group,code,title,status,created}
               The first class ("main") keeps its data at iedbook/ itself; later classes live at iedbook/classes/$classId.
   Assistants: iedbook/staff/$uid = {name,email,classes:{$classId:true},removed}
   Log:        iedbook/log/$classId/$id = {uid,name,ts,act,text}. The database refuses an assistant's change unless the
               same save adds a log entry, and nobody can edit or delete an entry (see database.rules.json).
   ============================================================ */
const MAIN_CLASS={name:'Fall 2026-2027 · Class B',term:'Fall 2026-2027',group:'B',code:'',title:'Introduction to Environmental Design',status:'open',created:0};
const ADMIN_PAGES=['editor','classes','staff'];
let BASE=APP_KEY, CLASS='main', classList={}, role=null, myClassIds=[], staffList={}, staffReqs={}, logData={}, logShow=200, staffRefs=[];
const classBase=c=>c==='main'?APP_KEY:`${APP_KEY}/classes/${c}`;
const classClosed=c=>(classList[c]||{}).status==='closed';
const courseCode=()=>(classList[CLASS]||{}).code||'EAR3301';
const classIds=()=>Object.keys(classList).sort((a,b)=>(classList[b].created||0)-(classList[a].created||0));
const className=c=>(classList[c]||{}).name||c;
const bookUrl=c=>'https://gomaaarchitect-coder.github.io/Env-book/'+(c==='main'?'':'?class='+encodeURIComponent(c));
const normId=s=>String(s==null?'':s).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).trim();

/* Every change to class data goes through here. log={act,text} says what changed; for an assistant it is saved in the same step. */
async function save(upd,log){
  if(classClosed(CLASS))throw new Error('This class is closed. Reopen it on the Classes page to change anything.');
  const full={}; Object.entries(upd).forEach(([k,v])=>{full[`${BASE}/${k}`]=v;});
  if(role==='staff'){
    const id=db.ref().push().key;
    full[`${APP_KEY}/log/${CLASS}/${id}`]={uid:me.uid,name:String(staffList[me.uid]&&staffList[me.uid].name||me.email||'').slice(0,200),ts:firebase.database.ServerValue.TIMESTAMP,act:log.act,text:String(log.text).slice(0,5900)};
    full[`${APP_KEY}/staffLast/${me.uid}`]=id;
  }
  await db.ref().update(full);
}

/* ---------- who is signed in, and which class is open ---------- */
async function openDashboard(){
  const get=p=>db.ref(`${APP_KEY}/${p}`).once('value').then(s=>s.val());
  const notice=gid('authNotice'); role=null;
  try{
    const [adm,st,list]=await Promise.all([get('admins/'+me.uid),get('staff/'+me.uid),get('classList')]);
    classList=Object.assign({},list||{}); classList.main=Object.assign({},MAIN_CLASS,classList.main);
    if(adm){role='admin';myClassIds=classIds();}
    else if(st&&!st.removed&&Object.values(st.classes||{}).includes(true)){role='staff';staffList={[me.uid]:st};myClassIds=classIds().filter(c=>(st.classes||{})[c]===true);}
    if(!role||!myClassIds.length){ role=null; const asked=st?null:await get('staffRequests/'+me.uid); return noAccess(st,asked); }
  }catch(e){ gid('tbody').innerHTML='<tr><td colspan="10" class="loading">Could not open the dashboard.</td></tr>'; notice.innerHTML='<div class="notice">Could not check your account: '+esc(e.message)+' <button type="button" class="btn btn-ghost" onclick="openDashboard()">Try again</button></div>'; return; }
  const want=new URLSearchParams(location.search).get('class'); let was=null; try{was=localStorage.getItem('iedbook.dashClass');}catch(e){}
  CLASS=[want,was,'main'].find(c=>c&&myClassIds.includes(c))||myClassIds[0]; BASE=classBase(CLASS);
  try{localStorage.setItem('iedbook.dashClass',CLASS);}catch(e){}
  document.body.classList.add('role-'+role); gid('app').querySelector('.page-nav').hidden=false;
  const sel=gid('classSel');
  sel.innerHTML=myClassIds.map(c=>`<option value="${esc(c)}" ${c===CLASS?'selected':''}>${esc(className(c))}${classClosed(c)?' (closed)':''}</option>`).join('');
  gid('classBox').hidden=false; gid('closedNote').hidden=!classClosed(CLASS);
  document.querySelectorAll('[data-course-code]').forEach(e=>{e.textContent=courseCode();});
  gid('lnkStudent').href='./?class='+encodeURIComponent(CLASS); gid('lnkFull').href='./?view=full&class='+encodeURIComponent(CLASS);
  gid('who').textContent=(me.email||me.displayName||'')+(role==='staff'?' · Assistant':'');
  document.querySelectorAll('.page-nav a').forEach(a=>{if(ADMIN_PAGES.includes(a.dataset.page))a.hidden=role!=='admin';});
  if(role==='admin')startStaff();
  showPage(false); load();
}
function noAccess(st,asked){
  gid('app').querySelector('.page-nav').hidden=true; gid('classBox').hidden=true;
  Object.keys(PAGES).forEach(k=>{gid('page-'+k).hidden=k!=='dashboard';});
  gid('tbody').innerHTML='<tr><td colspan="10" class="loading">No access.</td></tr>';
  gid('authNotice').innerHTML=st?`<div class="notice"><b>No class is open to you.</b><br>Ask your instructor to choose a class for you on the Assistants page.</div>`
    :asked?`<div class="notice"><b>Your request was sent.</b><br>Your instructor has to accept it and choose your classes. Reload this page afterwards.</div>`
    :`<div class="notice"><b>This account can’t open the dashboard yet.</b><br>If you are a teaching assistant, ask the instructor for access.
      <div class="sched-form" style="margin-top:10px"><div><label class="lbl" for="srName">Your name</label><input id="srName" dir="auto" maxlength="120" value="${esc(me.displayName||'')}"></div><button type="button" class="btn btn-primary" style="min-height:44px" onclick="askStaff()">Ask for assistant access</button></div>
      <div class="cmp-status" id="srStatus" role="status"></div><p style="font-size:.8rem">Instructor account ID, for setup only: <code>${esc(me.uid)}</code></p></div>`;
}
async function askStaff(){
  const n=gid('srName').value.trim(); if(!n){gid('srStatus').textContent='Type your name first.';gid('srName').focus();return;}
  try{ await db.ref(`${APP_KEY}/staffRequests/${me.uid}`).set({name:n,email:me.email||'',ts:Date.now()}); noAccess(null,true); }
  catch(e){ gid('srStatus').textContent='Could not send: '+e.message; }
}
function pickClass(c){
  if(c===CLASS)return;
  if(edDirtyAny()&&!confirm('You have unsaved changes in the Editor. Leave without saving them?')){gid('classSel').value=CLASS;return;}
  edPanels.forEach(P=>{P.dirty=false;});
  location.href=location.pathname+'?class='+encodeURIComponent(c)+location.hash;
}

/* ---------- Classes page ---------- */
function clsMsg(t,c){const s=gid('clsStatus');s.textContent=t;s.className='cmp-status'+(c?' '+c:'');}
function renderClasses(){
  if(role!=='admin')return;
  gid('clsList').innerHTML=classIds().map(c=>{const k=classList[c],cl=classClosed(c);
    return `<li><div class="acc-who"><b dir="auto">${esc(k.name)}</b> ${c===CLASS?'<span class="cls-tag on">Open on this dashboard</span>':''} <span class="cls-tag ${cl?'off':''}">${cl?'Closed, read-only':'Active'}</span>
      <div class="muted" style="font-size:.84rem">${[k.code||'EAR3301',k.term].filter(Boolean).map(esc).join(' · ')}</div><div style="font-size:.84rem;overflow-wrap:anywhere">Student link: <a href="${esc(bookUrl(c))}" target="_blank" rel="noopener">${esc(bookUrl(c))}</a></div></div>
      <div class="acc-btns" style="flex-wrap:wrap">${c===CLASS?'':`<button type="button" class="btn btn-primary" data-c="${esc(c)}" onclick="pickClass(this.dataset.c)">Open</button>`}
      <button type="button" class="btn btn-ghost" data-c="${esc(c)}" onclick="copyLink(this.dataset.c)">Copy link</button><button type="button" class="btn btn-ghost" data-c="${esc(c)}" onclick="editClass(this.dataset.c)">Rename</button>
      ${cl?`<button type="button" class="btn btn-ghost" data-c="${esc(c)}" onclick="reopenClass(this.dataset.c)">Reopen</button>`:c===CLASS?`<button type="button" class="btn btn-ghost" onclick="closeClass(this)">Close class</button>`:''}</div></li>`;}).join('');
  const opts=classIds().map(c=>`<option value="${esc(c)}">${esc(className(c))}</option>`).join('');
  const a=gid('ncContent'),b=gid('ncRules'),va=a.value,vb=b.value;
  a.innerHTML=opts+'<option value="">The original book, without my edits</option>'; b.innerHTML=opts+'<option value="">The standard rules</option>';
  a.value=va||CLASS; b.value=vb||CLASS;
}
async function copyLink(c){ try{await navigator.clipboard.writeText(bookUrl(c));clsMsg('Link for '+className(c)+' copied.','good');}catch(e){clsMsg('Copy this link: '+bookUrl(c));} }
async function editClass(c){
  const k=classList[c], n=prompt('Class name, as students see it:',k.name); if(n==null)return; if(!n.trim())return clsMsg('The name cannot be empty.','bad');
  const code=prompt('Course code shown in the book:',k.code||'EAR3301'); if(code==null)return;
  const v=Object.assign({},k,{name:n.trim().slice(0,120),code:code.trim().slice(0,30)});
  try{ await db.ref(`${APP_KEY}/classList/${c}`).set(v); classList[c]=v; renderClasses(); gid('classSel').querySelectorAll('option').forEach(o=>{if(o.value===c)o.textContent=v.name+(classClosed(c)?' (closed)':'');});
    document.querySelectorAll('[data-course-code]').forEach(e=>{e.textContent=courseCode();}); clsMsg('Saved.','good'); }catch(e){clsMsg('Could not save: '+e.message,'bad');}
}
async function closeClass(btn){
  if(!edLoaded||edLessonsErr)return clsMsg('The book content is still loading. Try again in a moment.','bad');
  if(edDirtyAny())return clsMsg('Save or discard your changes in the Editor first.','bad');
  if(!confirm(`Close ${className(CLASS)}?\n\nStudents can still open the book and read their work, but nobody can add or change anything, including marks. You can reopen it later.`))return;
  btn.disabled=true;
  const v=Object.assign({},classList[CLASS],{status:'closed',closed:Date.now()});
  // keep a full copy of the questions as they are now, so later changes to the book never alter this class
  try{ const now=(await db.ref(`${BASE}/settings/content`).once('value')).val()||{}, full=edClone(CONTENT_DEFAULTS);
    Object.entries(now).forEach(([sec,items])=>{if(full[sec])Object.assign(full[sec],items);});
    await db.ref().update({[`${APP_KEY}/classList/${CLASS}`]:v,[`${BASE}/settings/frozen`]:full}); location.reload(); }
  catch(e){ btn.disabled=false; clsMsg('Could not close: '+e.message,'bad'); }
}
async function reopenClass(c){
  if(!confirm(`Reopen ${className(c)}? Students and assistants can make changes again.`))return;
  const v=Object.assign({},classList[c],{status:'open'}); delete v.closed;
  try{ await db.ref(`${APP_KEY}/classList/${c}`).set(v); if(c===CLASS)location.reload(); else{classList[c]=v;renderClasses();clsMsg('Reopened.','good');} }catch(e){clsMsg('Could not reopen: '+e.message,'bad');}
}
async function createClass(btn){
  const val=id=>gid(id).value.trim(), name=val('ncName'), start=val('ncStart');
  if(!name){gid('ncName').focus();return clsMsg('Give the class a name.','bad');}
  if(!start){gid('ncStart').focus();return clsMsg('Choose the first class day.','bad');}
  if(classIds().some(c=>className(c).toLowerCase()===name.toLowerCase()))return clsMsg('There is already a class with this name.','bad');
  btn.disabled=true; clsMsg('Creating the class…');
  try{
    const get=p=>db.ref(p).once('value').then(s=>s.val()), from=val('ncContent'), rf=val('ncRules');
    let content=null; if(from)content=(classClosed(from)?await get(classBase(from)+'/settings/frozen'):null)||await get(classBase(from)+'/settings/content');
    const src=rf?(await get(classBase(rf)+'/courseTA'))||{}:{}, k=src.course||{}, ta={};
    ['rules','round','absRate','blankZero','cut'].forEach(x=>{if(src[x]!=null)ta[x]=src[x];});
    ta.course={code:val('ncCode'),title:val('ncTitle'),group:val('ncGroup'),term:val('ncTerm'),start,instructor:k.instructor||'',coordinator:k.coordinator||'',file:k.file||'',dept:k.dept||''};
    const id='c'+Date.now().toString(36), b=classBase(id);
    const rec={name:name.slice(0,120),term:val('ncTerm'),group:val('ncGroup'),code:val('ncCode'),title:val('ncTitle'),status:'open',created:Date.now()};
    const settings={approvalOn:true}; if(content)settings.content=content;
    await db.ref().update({[`${APP_KEY}/classList/${id}`]:rec,[`${b}/settings`]:settings,[`${b}/courseTA`]:ta});
    classList[id]=rec; myClassIds=classIds(); location.href=location.pathname+'?class='+id+'#classes';
  }catch(e){ clsMsg('Could not create the class: '+e.message,'bad'); }
  btn.disabled=false;
}

/* ---------- Assistants ---------- */
function stfMsg(t,c){const s=gid('stfStatus');s.textContent=t;s.className='cmp-status'+(c?' '+c:'');}
function startStaff(){
  stopStaff();
  const on=(p,f)=>{const r=db.ref(`${APP_KEY}/${p}`);staffRefs.push(r);r.on('value',s=>{f(s.val()||{});renderStaff();renderLog();},e=>stfMsg('Could not load: '+e.message,'bad'));};
  on('staff',v=>{staffList=v;}); on('staffRequests',v=>{staffReqs=v;}); on('log',v=>{logData=v;});
}
function stopStaff(){staffRefs.forEach(r=>r.off());staffRefs=[];}
function renderStaff(){
  const boxes=(u,s)=>`<fieldset class="cls-pick"><legend>Classes ${esc(s.name)} can open</legend>${classIds().map(c=>`<label class="att-hit"><input type="checkbox" data-u="${esc(u)}" data-c="${esc(c)}" ${(s.classes||{})[c]===true?'checked':''} onchange="staffClass(this)"> <span dir="auto">${esc(className(c))}</span></label>`).join('')}</fieldset>`;
  const req=Object.entries(staffReqs).filter(([u])=>!staffList[u]), all=Object.entries(staffList), act=all.filter(([,s])=>!s.removed), gone=all.filter(([,s])=>s.removed);
  const b=gid('stfBadge'); b.textContent=req.length; b.hidden=!req.length;
  const who=x=>`<div class="acc-who"><b dir="auto">${esc(x.name)}</b> · ${esc(x.email||'no email')}</div>`;
  gid('stfList').innerHTML=`<h3>Asking for access (${req.length})</h3>`+(req.length?'<ul class="acc-list">'+req.map(([u,q])=>`<li>${who(q)}<div class="acc-btns"><button type="button" class="btn btn-primary" data-u="${esc(u)}" onclick="staffAdd(this.dataset.u)">Accept for ${esc(className(CLASS))}</button><button type="button" class="btn btn-ghost" data-u="${esc(u)}" onclick="staffReject(this.dataset.u)">Reject</button></div></li>`).join('')+'</ul>':'<p class="muted">No requests waiting.</p>')+
    `<h3>Assistants (${act.length})</h3>`+(act.length?'<ul class="acc-list">'+act.map(([u,s])=>`<li>${who(s)}<div class="acc-btns"><button type="button" class="btn btn-ghost" data-u="${esc(u)}" onclick="staffRemove(this.dataset.u)">Remove access</button></div>${boxes(u,s)}</li>`).join('')+'</ul>':'<p class="muted">No assistants yet.</p>')+
    (gone.length?`<h3>Removed (${gone.length})</h3><ul class="acc-list">`+gone.map(([u,s])=>`<li>${who(s)}<div class="acc-btns"><button type="button" class="btn btn-ghost" data-u="${esc(u)}" onclick="staffAdd(this.dataset.u)">Give access again</button></div></li>`).join('')+'</ul>':'');
}
async function staffWrite(upd,ok){try{await db.ref(APP_KEY).update(upd);stfMsg(ok,'good');}catch(e){stfMsg('Could not save: '+e.message,'bad');renderStaff();}}
function staffAdd(u){const q=staffList[u]||staffReqs[u];staffWrite({['staff/'+u]:{name:q.name,email:q.email||'',since:Date.now(),classes:{[CLASS]:true}},['staffRequests/'+u]:null},`${q.name} can now open ${className(CLASS)}.`);}
function staffReject(u){staffWrite({['staffRequests/'+u]:null},'Request rejected.');}
function staffRemove(u){const s=staffList[u];if(!confirm(`Remove ${s.name}'s access to every class? Their log stays.`))return;staffWrite({[`staff/${u}/classes`]:null,[`staff/${u}/removed`]:true},s.name+' no longer has access.');}
function staffClass(cb){staffWrite({[`staff/${cb.dataset.u}/classes/${cb.dataset.c}`]:cb.checked?true:null},'Saved.');}

/* ---------- Activity log (instructor only) ---------- */
function logRows(){
  const c=gid('lgClass').value,u=gid('lgWho').value,a=gid('lgAct').value,f=gid('lgFrom').value,t=gid('lgTo').value;
  const from=f?new Date(f+'T00:00:00').getTime():0,to=t?new Date(t+'T23:59:59.999').getTime():Infinity,out=[];
  Object.entries(logData).forEach(([k,v])=>{if(c&&k!==c)return;Object.values(v||{}).forEach(e=>{if((!u||e.uid===u)&&(!a||e.act===a)&&e.ts>=from&&e.ts<=to)out.push(Object.assign({cls:k},e));});});
  return out.sort((x,y)=>y.ts-x.ts);
}
const logWho=e=>(staffList[e.uid]||{}).name||e.name||e.uid;
function renderLog(){
  if(role!=='admin')return;
  const all=Object.values(logData).flatMap(v=>Object.values(v||{})), fill=(id,first,list)=>{const s=gid(id),v=s.value;s.innerHTML=`<option value="">${first}</option>`+list.map(([k,n])=>`<option value="${esc(k)}">${esc(n)}</option>`).join('');s.value=v;if(s.value!==v)s.value='';};
  fill('lgClass','All classes',classIds().map(c=>[c,className(c)]));
  fill('lgWho','All assistants',[...new Map(all.map(e=>[e.uid,logWho(e)])).entries()]);
  fill('lgAct','All kinds',[...new Set(all.map(e=>e.act))].sort().map(x=>[x,x]));
  const L=logRows();
  gid('lgCount').textContent=`${L.length} entr${L.length===1?'y':'ies'}`;
  gid('lgBody').innerHTML=L.slice(0,logShow).map(e=>`<tr><td style="white-space:nowrap">${esc(new Date(e.ts).toLocaleString())}</td><td dir="auto">${esc(logWho(e))}</td><td dir="auto">${esc(className(e.cls))}</td><td>${esc(e.act)}</td><td dir="auto" style="white-space:pre-wrap;overflow-wrap:anywhere">${esc(e.text)}</td></tr>`).join('')||'<tr><td colspan="5" class="muted">Nothing recorded for this choice.</td></tr>';
  gid('lgMore').hidden=L.length<=logShow;
}
function exportLog(){
  const L=logRows(); if(!L.length)return alert('There is nothing to export for this choice.');
  const ws=XLSX.utils.json_to_sheet(L.map(e=>({Time:new Date(e.ts),Assistant:logWho(e),Class:className(e.cls),Kind:e.act,'What changed':e.text})),{cellDates:true,dateNF:'yyyy-mm-dd hh:mm'}); ws['!cols']=[18,24,26,18,90].map(wch=>({wch}));
  const wb=XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb,ws,'Assistant log'); XLSX.writeFile(wb,`assistant_log_${new Date().toISOString().slice(0,10)}.xlsx`);
}
