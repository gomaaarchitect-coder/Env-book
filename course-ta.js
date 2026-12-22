/* ============================================================
   COURSE TA — staff-only gradebook page of the instructor dashboard.
   Data: courseTA of the open class (iedbook/courseTA or iedbook/classes/$id/courseTA), read and written by the instructor and the class assistants, see database.rules.json.
   No student data is stored in this file. Uses the dashboard's globals:
   db, rows, attendance, access, attTaken, WEEK_MAP, COURSE_CONTENT, prepItems, setItems, starterMax, APP_KEY, gid, esc.
   ============================================================ */
window.CTA=(()=>{
const ROOT=()=>`${BASE}/courseTA`;
const clone=o=>JSON.parse(JSON.stringify(o));
const fmt=(x,d=2)=>x==null||x===''||isNaN(x)?'':String(+(+x).toFixed(d));
const num=v=>{v=parseFloat(v);return isFinite(v)?v:0;};
const q=s=>esc(s).replace(/'/g,'&#39;');
const WEEKS=Array.from({length:15},(_,i)=>i+1);
const COMPS={p7:{name:'7th week',ar:'الأسبوع السابع'},p12:{name:'12th week',ar:'الأسبوع الثاني عشر'},pre:{name:'Pre-final',ar:'أعمال السنة'},fin:{name:'Final exam',ar:'النهائي'}};
const compOfWeek=w=>w<=S.cut.p7?'p7':w<=S.cut.p12?'p12':'pre';
const DAYS=['SUN','MON','TUE','WED','THU','FRI','SAT'];
const LETTERS=[['A+',97],['A',93],['A-',89],['B+',84],['B',80],['B-',76],['C+',73],['C',70],['C-',67],['D+',64],['D',60],['F',-1e9]];
const DEF={course:{code:'',title:'',group:'',term:'',instructor:'',coordinator:'',file:'',dept:'',start:'2026-09-20'},
 rules:{p7:{max:30,parts:[{kind:'best',n:3,of:'all',worth:15}],exam:{max:30,worth:15}},p12:{max:20,parts:[{kind:'best',n:3,of:'all',worth:15}],exam:{max:15,worth:5}},pre:{max:10,parts:[{kind:'avg',n:3,of:'all',worth:10}]},fin:{max:40,parts:[],exam:{max:40,worth:40}}}};

/* ---------- data ---------- */
let S=null,ref=null,writing=false,ready=false;
function norm(v){v=v||{};const o={};
 o.course=Object.assign({},DEF.course,v.course);
 o.roster=Object.entries(v.roster||{}).map(([id,r])=>Object.assign({id,name:'',status:'',o:0},r)).sort((a,b)=>a.o-b.o);
 o.asg=Object.entries(v.asg||{}).map(([id,a])=>Object.assign({title:'',type:'cw',src:'board',task:'',week:1,date:'',max:10,link:'',o:0},a,{id,pools:a.pools||{}}));
 o.marks=v.marks||{};o.exams=v.exams||{};o.bonus=v.bonus||{};o.cancelled=v.cancelled||{};o.abs=v.abs||{};
 o.bookWeek=v.bookWeek||Object.fromEntries(WEEKS.map(n=>['s'+n,n]));
 o.rules={};for(const p in COMPS){const r=clone((v.rules||{})[p]||DEF.rules[p]);r.parts=Object.values(r.parts||{});o.rules[p]=r;}
 o.cut=Object.assign({p7:7,p12:12},v.cut);
 o.round=v.round||'halfup';o.absRate=v.absRate==null?3:+v.absRate;o.blankZero=v.blankZero!==false;return o;}
function start(){stop();ref=db.ref(ROOT());ref.on('value',s=>{S=norm(s.val());ready=true;const a=document.querySelector('.page-nav a[data-page="ta"]');if(a)a.hidden=false;if(!writing)refresh();renderAccess();},
  e=>{ready=false;gid('taBody').innerHTML=`<p class="muted">Course TA could not load: ${esc(e.message)}</p>`;});}
function stop(){if(ref){ref.off();ref=null;}S=null;ready=false;const a=document.querySelector('.page-nav a[data-page="ta"]');if(a)a.hidden=true;if(D.open)D.close();D.innerHTML='';B.innerHTML='';}
/* one write per change, so two staff members never overwrite each other's marks */
function put(upd,okText){writing=true;let pr;try{const log=role==='staff'?describe(upd):null,full={};Object.keys(upd).forEach(k=>full['courseTA/'+k]=upd[k]);pr=save(full,log);}catch(e){pr=Promise.reject(e);}writing=false;
 say('Saving…','');return Promise.resolve(pr).then(()=>{say(okText||'Saved.','good');return true;},e=>{say('Not saved: '+e.message,'bad');return false;});}

/* the log line for an assistant's change: what it was, and what it is now */
function describe(upd){const out=[];let act='Course TA';const val=v=>v==null||v===''?'blank':typeof v==='number'?fmt(v):String(v),st=id=>{const x=S.roster.find(r=>r.id===id);return x?`${x.name} (${id})`:id;},at=id=>(S.asg.find(a=>a.id===id)||{title:'assignment'}).title;
 const asgT=a=>`${a.title}, ${a.type==='cw'?'class work':'home work'}, week ${a.week}, out of ${a.max}, counts in ${['p7','p12','pre'].filter(p=>(a.pools||{})[p]).map(p=>COMPS[p].name).join(', ')||'nothing'}`;
 const ruleT=(p,R)=>{const o=S.rules[p];S.rules[p]=Object.assign({},R,{parts:Object.values(R.parts||{})});const t=`${ruleText(p)||'no parts'}, total ${R.max}`+(R.exam?`, exam marked out of ${R.exam.max}`:'');S.rules[p]=o;return t;};
 for(const [p,v] of Object.entries(upd)){const k=p.split('/');
  if(k[0]==='marks'&&k[2]){act='Marks';out.push(`${at(k[1])} · ${st(k[2])}: ${val((S.marks[k[1]]||{})[k[2]])} → ${val(v)}`);}
  else if(k[0]==='marks')out.push(`All ${Object.keys(S.marks[k[1]]||{}).length} marks removed: `+Object.entries(S.marks[k[1]]||{}).map(([i,m])=>`${st(i)} ${val(m)}`).join(', '));
  else if(k[0]==='exams'){act='Marks';out.push(`${COMPS[k[1]].name} exam · ${st(k[2])}: ${val((S.exams[k[1]]||{})[k[2]])} → ${val(v)}`);}
  else if(k[0]==='bonus'){act='Marks';out.push(`Bonus · ${st(k[1])}: ${val(S.bonus[k[1]])} → ${val(v)}`);}
  else if(k[0]==='asg'){act='Assignments';const o=S.asg.find(a=>a.id===k[1]);if(k[2])out.push(`${at(k[1])}: moved to another part of the course`);else out.push(!v?`Deleted: ${asgT(o)}`:o?`Changed: ${asgT(o)} → ${asgT(v)}`:`Added: ${asgT(v)}`);}
  else if(k[0]==='rules'){act='Weighting';out.push(`${COMPS[k[1]].name}: ${ruleT(k[1],S.rules[k[1]])} → ${ruleT(k[1],v)}`);}
  else if(k[0]==='cut'){act='Weighting';out.push(`${COMPS[k[1]].name} part, last week: ${S.cut[k[1]]} → ${v}`);}
  else if(k[0]==='abs'){act='Attendance';out.push(`Class week ${k[1].slice(1)} ${k[3]==='lec'?'lecture':'section'} · ${st(k[2])}: ${v?'marked absent':'absence removed'}`);}
  else if(k[0]==='bookWeek'){act='Attendance';out.push(`Class week ${k[1].slice(1)}: book week ${val(S.bookWeek[k[1]])} → ${v||'none'}`);}
  else if(k[0]==='cancelled'){if(!!v!==!!S.cancelled[k[1]]){act='Attendance';out.push(`Class week ${k[1].slice(1)}: ${v?'cancelled':'not cancelled'}`);}}
  else if(k[0]==='roster'){act='Class list';const o=S.roster.find(x=>x.id===k[1]);out.push(k[2]==='status'?`${st(k[1])}: ${v==='W'?'withdrawn':'active'}`:k[2]==='name'?`${k[1]}: name ${o?o.name:''} → ${v}`:`Added ${v.name} (${k[1]})`);}
  else if(k[0]==='course'){act='Course details';out.push(`${k[1]}: ${val(S.course[k[1]])} → ${val(v)}`);}
  else {act='Weighting';out.push(`${({round:'Rounding',absRate:'Absence per missed session, %',blankZero:'Blank mark counts as 0'})[p]||p}: ${val(S[p])} → ${val(v)}`);}}
 return {act,text:out.join('\n')||'Course TA change'};}

/* ---------- attendance: from the dashboard's Attendance page ---------- */
const weekDate=n=>{const d=new Date(S.course.start+'T00:00:00Z');d.setUTCDate(d.getUTCDate()+7*(n-1));return d;};
const dmy=d=>String(d.getUTCDate()).padStart(2,'0')+'/'+String(d.getUTCMonth()+1).padStart(2,'0')+'/'+d.getUTCFullYear();
const isoDmy=s=>s?s.split('-').reverse().join('/'):'';
const idn=s=>normId(s);
/* a student can have more than one account (an old one and a new one): all accounts with this ID count */
function uids(sid){const a=rows.filter(r=>idn(r.studentId)===sid).map(r=>r.uid);Object.entries(access.requests||{}).forEach(([u,x])=>{if(x&&idn(access.links[u]||x.studentId)===sid&&!a.includes(u))a.push(u);});return a;}
const account=sid=>rows.find(r=>idn(r.studentId)===sid&&!access.denied[r.uid])||rows.find(r=>idn(r.studentId)===sid);
const cancelled=n=>!!S.cancelled['s'+n];
const bookWk=n=>+S.bookWeek['s'+n]||0;
function fromBook(n,sid,k){const b=bookWk(n);return !cancelled(n)&&b&&attTaken(b,k)&&uids(sid).length>0;}
function attState(n,sid,k){if(cancelled(n))return 'off';if(fromBook(n,sid,k))return uids(sid).some(u=>((attendance['w'+bookWk(n)]||{})[u]||{})[k])?'p':'x';return ((S.abs['s'+n]||{})[sid]||{})[k]?'x':'';}
function absPct(sid,to){let c=0;WEEKS.forEach(n=>{if(n<=to)['lec','sec'].forEach(k=>{if(attState(n,sid,k)==='x')c++;});});return +(c*S.absRate).toFixed(4);}

/* ---------- book scores ---------- */
function tasks(){const TASKS=[];const seen=new Set();WEEK_MAP.forEach(w=>{const lb='book week '+w.n;
  w.chapters.forEach(ch=>{if(seen.has(ch))return;seen.add(ch);const c=ch.slice(2);if(COURSE_CONTENT.prep[ch])TASKS.push({id:'prep-'+ch,w:w.n,l:`Prep quiz, chapter ${c}`,score:1});if((COURSE_CONTENT.challenges||{})[ch])TASKS.push({id:'hyp-'+ch,w:w.n,l:`Opening challenge, chapter ${c}`});if((COURSE_CONTENT.exits||{})[ch])TASKS.push({id:'exit-'+ch,w:w.n,l:`Exit ticket, chapter ${c}`});});
  if(w.starterKey)TASKS.push({id:'starter-'+w.starterKey,w:w.n,l:`Retrieval starter, ${lb}`,score:1});if(w.setKey)TASKS.push({id:'set-'+w.setKey,w:w.n,l:`Practice set, ${lb}`,score:1});});return TASKS;}
const task=id=>tasks().find(t=>t.id===id);
function bookScore(sid,tid){const r=account(sid),d=r&&r.data;if(!d||!tid)return null;const i=tid.indexOf('-'),k=tid.slice(0,i),key=tid.slice(i+1);
 if(k==='prep'){const p=d.prep&&d.prep[key];if(!p)return null;const it=prepItems(key,p);return it.length?{got:it.filter(x=>x.firstOk).length,max:it.length}:null;}
 if(k==='starter'){const s=d.starter&&d.starter[key];return s&&typeof s.total==='number'?{got:s.total,max:starterMax(key)}:null;}
 if(k==='set'){const s=d.setp&&d.setp[key],set=COURSE_CONTENT.sets[key];if(!s||!set)return null;const max=set.problems.filter(x=>x.type==='mcq'||x.type==='short').length;return max?{got:Math.min(max,setItems(key,s).filter(x=>x.result==='Correct').length),max}:{done:true};}
 if(k==='hyp'){const h=d.hyp&&d.hyp[key];return h&&h.text?{done:true}:null;}
 if(k==='exit'){const e=d.exit&&d.exit[key];return e&&(e.transfer||e.muddiest)?{done:true}:null;}return null;}

/* ---------- grades ---------- */
const roster=()=>S.roster;
const asgOf=p=>S.asg.filter(a=>compOfWeek(a.week)===p).sort((a,b)=>a.week-b.week||(a.type<b.type?-1:a.type>b.type?1:0)||a.o-b.o);
const rawMark=(a,sid)=>{const v=(S.marks[a.id]||{})[sid];return v==null||v===''?null:+v;};
const started=a=>Object.values(S.marks[a.id]||{}).some(v=>v!=null&&v!=='');
function mark10(a,sid){const r=rawMark(a,sid);if(r==null)return S.blankZero&&started(a)?0:null;return r/a.max*10;}
const round1=x=>{x=+(+x).toFixed(6);switch(S.round){case'halfup':return Math.ceil(x*2)/2;case'half':return Math.round(x*2)/2;case'whole':return Math.ceil(x);default:return x;}};
const inPart=(a,x)=>x.of==='all'||a.type===x.of;
const pool=(p,x)=>S.asg.filter(a=>a.pools[p]&&started(a)&&inPart(a,x));
function partCalc(p,x,sid){const vals=pool(p,x).map(a=>({a,v:mark10(a,sid)})).filter(o=>o.v!=null);if(!vals.length)return{pts:null,used:[],n:0,short:true};
 let used=vals;if(x.kind==='best')used=vals.slice().sort((a,b)=>b.v-a.v).slice(0,Math.max(1,x.n));
 const avg=used.reduce((s,o)=>s+o.v,0)/used.length;return{avg,pts:avg/10*x.worth,used:used.map(o=>o.a.id),n:vals.length,short:x.kind==='best'&&vals.length<x.n};}
function calc(p,sid){const R=S.rules[p],parts=R.parts.map(x=>partCalc(p,x,sid)),any=parts.some(x=>x.pts!=null),cw=any?parts.reduce((s,x)=>s+(x.pts||0),0):null;
 let ex=null,exPts=null;if(R.exam){const v=(S.exams[p]||{})[sid];if(v!=null&&v!==''){ex=+v;exPts=ex/R.exam.max*R.exam.worth;}}
 const rough=(R.exam?ex!=null:any)?(cw||0)+(exPts||0):null;return{parts,cw,ex,exPts,rough,grade:rough==null?null:round1(rough),short:parts.some(x=>x.short)};}
function total(st){const g={};let t=0;for(const p in COMPS){g[p]=calc(p,st.id).grade;t+=g[p]||0;}g.bonus=num(S.bonus[st.id]);g.total=+(t+g.bonus).toFixed(6);g.letter=st.status==='W'?'W':g.fin==null?'':LETTERS.find(l=>g.total>=l[1])[0];return g;}
const partText=x=>(x.kind==='best'?'Best '+x.n+' of the ':'Average of the ')+(x.of==='all'?'assignments':x.of==='cw'?'class work':'home work')+' ('+fmt(x.worth)+')';
function ruleText(p){const R=S.rules[p],a=R.parts.map(partText);if(R.exam)a.push('Exam ('+fmt(R.exam.worth)+')');return a.join(' + ');}
const ruleSum=p=>S.rules[p].parts.reduce((s,x)=>s+num(x.worth),0)+(S.rules[p].exam?num(S.rules[p].exam.worth):0);
const partsWorth=p=>fmt(S.rules[p].parts.reduce((s,x)=>s+num(x.worth),0));

/* ---------- page ---------- */
const TABS={marks:'Marks',absence:'Absence',weights:'Weighting',final:'Final report',print:'Print & Excel',setup:'Course setup'};
let tab='marks',per=null,msg={t:'',c:''},noPrint={},exSid=null;
const visible=()=>!gid('page-ta').hidden;
function say(t,c){msg={t,c:c||''};['taSt','taErr'].forEach(id=>{const s=gid(id);if(s){s.textContent=t;s.className='ta-status '+(c||'');}});}
const todayWeek=()=>{const d=Math.floor((Date.now()-Date.parse(S.course.start+'T00:00:00Z'))/6048e5)+1;return Math.min(15,Math.max(1,d));};
function render(){if(!ready)return;if(!per)per=compOfWeek(todayWeek());const c=S.course;
 gid('taBody').innerHTML=`<p class="muted np" style="margin:0">${[q(c.code),q(c.title)].filter(Boolean).join(' ')}${c.group?' · Class '+q(c.group):''}${c.term?' · '+q(c.term):''} · ${roster().length} students</p>
 <div class="ta-sub np" role="group" aria-label="Course TA sections">${Object.entries(TABS).map(([k,v])=>`<button type="button" aria-current="${k===tab}" data-do="tab" data-a="${k}">${v}</button>`).join('')}</div>`+({marks:vMarks,absence:vAbsence,weights:vWeights,final:vFinal,print:vPrint,setup:vSetup}[tab])()+`<div class="ta-status np ${msg.c}" id="taSt" role="status" aria-live="polite">${esc(msg.t)}</div>`;
 if(tab==='print')renderSheets();}
/* redraw but keep the focus, the scroll position and anything half typed */
function redraw(){const ae=document.activeElement,f=ae&&ae.closest&&ae.closest('#taBody')&&ae.dataset.f,sc=document.querySelector('#taBody .ta-scroll'),x=sc?sc.scrollLeft:0,y=sc?sc.scrollTop:0;render();const n=document.querySelector('#taBody .ta-scroll');if(n){n.scrollLeft=x;n.scrollTop=y;}
 if(f){const el=document.querySelector(`#taBody [data-f="${f}"]`);if(el){el.focus({preventScroll:true});if(el.select&&el.classList.contains('mk'))el.select();}}}
function refresh(){if(!ready||!visible())return;const ae=document.activeElement;if(gid('taDlg').open)return;if(ae&&ae.closest&&ae.closest('#taBody')&&'defaultValue'in ae&&ae.type!=='checkbox'&&ae.value!==ae.defaultValue)return;redraw();}
function show(){msg={t:'',c:''};render();}

/* ---------- marks ---------- */
const nm=r=>`<th scope="row" class="nm" dir="auto">${esc(r.name)}<small dir="ltr">${r.id}${r.status==='W'?' · Withdrawn':''}</small></th>`;
const exIn=(p,r,max)=>`<input class="mk" inputmode="decimal" aria-label="${COMPS[p].name} exam out of ${max}, ${q(r.name)}" value="${q((S.exams[p]||{})[r.id]??'')}" data-f="e:${p}:${r.id}" data-col="e:${p}" data-do="exam" data-a="${p}|${r.id}">`;
function vMarks(){
 let h=`<div class="ta-row np"><div class="ta-seg" role="group" aria-label="Part of the course">${Object.entries(COMPS).map(([k,c])=>`<button type="button" aria-pressed="${k===per}" data-do="per" data-a="${k}">${c.name}${k==='fin'?' and bonus':''}</button>`).join('')}</div><span class="grow"></span>${per!=='fin'?'<button type="button" class="b p" data-do="asg">+ Add assignment</button>':''}</div>`;
 if(!roster().length)return h+'<p>Add your students in Course setup first.</p>';
 if(per==='fin'){const R=S.rules.fin.exam;return h+`<p class="small muted">Type the final exam mark out of ${R.max}. Bonus is added on top of the total.</p><div class="ta-scroll" tabindex="0" role="region" aria-label="Final exam marks"><table class="g"><thead><tr><th scope="col" class="nm">Student</th><th scope="col">Final exam<br>out of ${R.max}</th><th scope="col">Final grade /${R.worth}</th><th scope="col">Bonus</th><th scope="col">Total so far</th></tr></thead><tbody>${roster().map(r=>{const g=total(r);return `<tr>${nm(r)}<td>${exIn('fin',r,R.max)}</td><td class="res grade">${fmt(g.fin)}</td><td><input class="mk" inputmode="decimal" aria-label="Bonus, ${q(r.name)}" value="${q(S.bonus[r.id]??'')}" data-f="b:${r.id}" data-col="b" data-do="bonus" data-a="${r.id}"></td><td class="res">${fmt(g.total)}</td></tr>`;}).join('')}</tbody></table></div>`;}
 const A=asgOf(per),R=S.rules[per],not=A.filter(a=>!started(a));
 h+=`<p class="small muted"><b>${COMPS[per].name} rule:</b> ${esc(ruleText(per))}. Green boxes are the marks that count. Type a mark like 7, or a fraction like 2/3. Press Enter to go down to the next student.${S.blankZero?' A blank counts as 0 once you have marked anyone in that column.':' A blank is ignored.'}</p>`;
 if(per==='pre'&&R.parts.length)h+=`<p class="small muted">This grade also uses the earlier assignments ticked for Pre-final. ${S.asg.filter(a=>a.pools.pre&&started(a)).length} assignments count now.</p>`;
 h+=`<div class="ta-scroll" tabindex="0" role="region" aria-label="${COMPS[per].name} marks"><table class="g"><thead><tr><th scope="col" class="nm">Student</th>${A.map(a=>`<th scope="col" class="ah"><span class="tag">${a.type==='cw'?'Class work':'Home work'}</span> <span class="tag ${a.src==='book'?'b':''}">${a.src==='book'?'Book':'Board'}</span><span class="t" dir="auto">${esc(a.title)}</span><span class="small muted">Week ${a.week} · out of ${a.max}</span><br>${Object.keys(a.pools).some(k=>a.pools[k])?'':'<span class="tag w">Counts nowhere</span><br>'}<span class="acts"><button type="button" class="b s" data-do="asg" data-a="${a.id}">Edit<span class="sr"> ${esc(a.title)}</span></button>${a.src==='book'&&(task(a.task)||{}).score?`<button type="button" class="b s" data-do="useBook" data-a="${a.id}">Fill from book<span class="sr">: ${esc(a.title)}</span></button>`:''}</span></th>`).join('')}
 <th scope="col">Assignments<br>/${partsWorth(per)}</th>${R.exam?`<th scope="col">Exam<br>out of ${R.exam.max}</th><th scope="col">Exam<br>/${R.exam.worth}</th>`:''}<th scope="col">Before rounding</th><th scope="col">Grade<br>/${R.max}</th></tr></thead><tbody>`+roster().map(r=>rowHtml(r,A,R)).join('')+'</tbody></table></div>';
 if(!A.length)h+='<p class="muted">No assignments in these weeks yet.</p>';
 if(not.length)h+=`<p class="small"><span class="tag w">Not marked yet</span> ${not.map(a=>esc(a.title)).join(', ')}. ${not.length>1?'They do':'It does'} not affect grades until you enter a mark.</p>`;
 return h;}
function rowHtml(r,A,R){const c=calc(per,r.id),used=new Set(c.parts.flatMap(x=>x.used));
 return `<tr>${nm(r)}${A.map(a=>{const raw=rawMark(a,r.id),b=a.src==='book'?bookScore(r.id,a.task):null,sc=mark10(a,r.id),u=used.has(a.id);
  return `<td><input class="mk ${u?'used':''}" inputmode="decimal" aria-label="${q(a.title)} out of ${a.max}, ${q(r.name)}" value="${raw==null?'':fmt(raw)}" placeholder="${b&&b.max&&raw==null?'book '+fmt(b.got/b.max*a.max,1):''}" data-f="m:${a.id}:${r.id}" data-col="m:${a.id}" data-do="mark" data-a="${a.id}|${r.id}"><span class="note ${u?'u':''}">${u?'✓ ':''}${a.max!==10&&sc!=null?fmt(sc)+'/10':u?'counts':raw==null&&sc===0?'0':''}${b&&b.done&&raw==null?' handed in':''}</span></td>`;}).join('')}
 <td class="res">${fmt(c.cw)}${c.short&&c.cw!=null?'<span class="note">so far</span>':''}</td>${R.exam?`<td>${exIn(per,r,R.exam.max)}</td><td class="res">${fmt(c.exPts)}</td>`:''}<td class="res">${c.rough==null?(R.exam?'<span class="note">needs exam</span>':''):fmt(c.rough)}</td><td class="res grade">${fmt(c.grade)}</td></tr>`;}
function parse(t,max){t=String(t).trim().replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[٫,]/g,'.');if(t==='')return{v:null};const m=t.match(/^(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)$/);let v;
 if(m){if(+m[2]===0)return{e:'You cannot divide by 0.'};v=+m[1]/+m[2]*max;}else if(/^\d+(\.\d+)?$/.test(t))v=+t;else return{e:'Type a number such as 7.5, or a fraction such as 2/3.'};
 if(v>max+1e-9)return{e:'That is more than the full mark of '+max+'.'};return{v:+v.toFixed(6)};}
function cell(el,path,max){const r=parse(el.value,max);if(r.e){el.setAttribute('aria-invalid','true');say(r.e+' The old mark is kept.','bad');return;}el.defaultValue=el.value;put({[path]:r.v});redraw();}
function useBook(id){const a=S.asg.find(x=>x.id===id),L=roster().map(r=>({r,b:bookScore(r.id,a.task)})).filter(o=>o.b&&o.b.max&&rawMark(a,o.r.id)==null);
 if(!L.length){say('No blank boxes to fill, or no book scores for this task yet.','');return;}
 if(!confirm(`Fill ${L.length} blank box${L.length>1?'es':''} with the book score? Marks you already typed stay as they are.`))return;
 const u={};L.forEach(o=>u[`marks/${id}/${o.r.id}`]=+(o.b.got/o.b.max*a.max).toFixed(2));put(u,`Filled ${L.length} marks from the book. Check them, you can change any.`);redraw();}

/* add / edit assignment */
function openAsg(id){const w=per===compOfWeek(todayWeek())?todayWeek():{p7:7,p12:12,pre:13}[per]||todayWeek();
 const a=id?clone(S.asg.find(x=>x.id===id)):{id:'',title:'',type:'cw',src:'board',task:'',week:w,date:'',max:10,link:'',pools:{p7:per==='p7',p12:per==='p12',pre:true}};
 gid('taDlg').innerHTML=`<form data-id="${a.id}"><h2 id="taDlgT">${id?'Edit assignment':'Add assignment'}</h2>
 <fieldset><legend>Where was it given?</legend><label class="chk"><input type="radio" name="taSrc" value="board" ${a.src==='board'?'checked':''}> Board or paper</label> &nbsp; <label class="chk"><input type="radio" name="taSrc" value="book" ${a.src==='book'?'checked':''}> Course book</label>
 <div id="taTaskBox" ${a.src==='book'?'':'hidden'}><label class="lb">Book task<select class="f" id="taTask"><option value="">Choose a task</option>${tasks().map(t=>`<option value="${t.id}" ${t.id===a.task?'selected':''}>${t.l}</option>`).join('')}</select></label></div></fieldset>
 <div class="frm"><label class="wide">Title<input class="f" id="taTitle" required dir="auto" maxlength="90" value="${q(a.title)}"></label>
 <label>Type<select class="f" id="taType"><option value="cw" ${a.type==='cw'?'selected':''}>Class work</option><option value="hw" ${a.type==='hw'?'selected':''}>Home work</option></select></label>
 <label>Class week<select class="f" id="taWeek">${WEEKS.map(n=>`<option value="${n}" ${n===a.week?'selected':''}>Week ${n}, ${dmy(weekDate(n))}</option>`).join('')}</select></label>
 <label>Marked out of<input class="f" id="taMax" type="number" min="0.5" step="0.5" required value="${a.max}"></label>
 <label>Date given<input class="f" id="taDate" type="date" value="${q(a.date)}"></label>
 <label class="wide">Link to the assignment sheet (optional)<input class="f" id="taLink" type="url" placeholder="https://drive.google.com/…" value="${q(a.link)}"></label></div>
 <fieldset><legend>Counts in</legend>${['p7','p12','pre'].map(p=>`<label class="chk"><input type="checkbox" id="ta-${p}" ${a.pools[p]?'checked':''}> ${COMPS[p].name}</label>`).join(' ')}</fieldset>
 <div class="ta-row">${id?`<button type="button" class="b d" data-do="delAsg" data-a="${id}">Delete</button>`:''}<span class="grow"></span><button type="button" class="b" data-do="closeDlg">Cancel</button><button type="submit" class="b p">Save</button></div><div class="ta-status bad" id="taDlgErr" role="alert"></div></form>`;gid('taDlg').showModal();gid('taTitle').focus();}
const dSrc=()=>document.querySelector('#taDlg [name=taSrc]:checked').value;
function dWeek(){const c=compOfWeek(+gid('taWeek').value);gid('ta-p7').checked=c==='p7';gid('ta-p12').checked=c==='p12';}
function dlgChange(e){const t=e.target;if(t.name==='taSrc')gid('taTaskBox').hidden=dSrc()!=='book';
 else if(t.id==='taTask'){const k=task(t.value);if(!k)return;if(!gid('taTitle').value)gid('taTitle').value=k.l;const n=WEEKS.find(n=>bookWk(n)===k.w&&!cancelled(n));if(n){gid('taWeek').value=n;dWeek();}}
 else if(t.id==='taWeek')dWeek();}
async function saveAsg(id){const max=num(gid('taMax').value),src=dSrc(),er=t=>{gid('taDlgErr').textContent=t;};if(!gid('taTitle').value.trim())return er('Give it a title.');if(max<=0)return er('"Marked out of" must be more than 0.');if(src==='book'&&!gid('taTask').value)return er('Choose the book task.');
 const link=gid('taLink').value.trim();if(link&&!/^https?:\/\//i.test(link))return er('The link must start with https://');
 const week=+gid('taWeek').value,cur=id&&S.asg.find(x=>x.id===id);
 if(cur){const top=Math.max(0,...Object.values(S.marks[id]||{}).map(Number));if(top>max)return er(`One student already has ${fmt(top)}. "Marked out of" cannot be lower.`);}
 const same=S.asg.filter(x=>x.id!==id&&compOfWeek(x.week)===compOfWeek(week)).length,room={p7:13,p12:13,pre:6}[compOfWeek(week)];if(same>=room)return er(`The Excel sheet has room for ${room} assignments in this part of the course.`);
 const key=id||db.ref(ROOT()+'/asg').push().key,o={o:cur?cur.o:Date.now(),title:gid('taTitle').value.trim(),type:gid('taType').value,src,task:src==='book'?gid('taTask').value:'',week,date:gid('taDate').value,max,link,pools:{p7:gid('ta-p7').checked,p12:gid('ta-p12').checked,pre:gid('ta-pre').checked}};
 const ok=await put({['asg/'+key]:o},'Assignment saved.');if(!ok)return er(msg.t);per=compOfWeek(week);gid('taDlg').close();render();}
async function delAsg(id){const a=S.asg.find(x=>x.id===id),n=Object.keys(S.marks[id]||{}).length;if(!confirm(`Delete "${a.title}"${n?` and its ${n} marks`:''}? This cannot be undone.`))return;if(await put({['asg/'+id]:null,['marks/'+id]:null},'Assignment deleted.')){gid('taDlg').close();render();}}

/* ---------- absence ---------- */
const flag=p=>p>20?'<span class="tag r">Over 20%</span>':p>15?'<span class="tag r">Over 15%</span>':'';
function vAbsence(){const maxB=15;
 return `<p class="muted small">This fills itself from the <a href="#attendance">Attendance page</a>. L = lecture, S = section, x = absent, ✓ = present. Each x adds ${fmt(S.absRate)}%. A box with a border has no attendance in the book: press it to add or remove an x.</p>
 <div class="ta-scroll" tabindex="0" role="region" aria-label="Absence sheet"><table class="g"><thead><tr><th scope="col" class="nm">Student</th>${WEEKS.map(n=>`<th scope="col">W${n}<br><span class="small lt">${dmy(weekDate(n)).slice(0,5)}</span><br><select class="bw" aria-label="Book week taught in class week ${n}" data-f="bw:${n}" data-do="bookWk" data-a="${n}"><option value="off" ${cancelled(n)?'selected':''}>Cancelled</option><option value="0" ${!cancelled(n)&&!bookWk(n)?'selected':''}>No book</option>${Array.from({length:maxB},(_,i)=>i+1).map(b=>`<option value="${b}" ${!cancelled(n)&&bookWk(n)===b?'selected':''}>Book ${b}</option>`).join('')}</select></th>${n===S.cut.p7?'<th scope="col">By 7th</th>':n===S.cut.p12?'<th scope="col">By 12th</th>':''}`).join('')}<th scope="col">All</th><th scope="col">Alert</th></tr></thead><tbody>${roster().map(r=>`<tr>${nm(r)}${WEEKS.map(n=>`<td class="${cancelled(n)?'off':''}">${cancelled(n)?'off':['lec','sec'].map(k=>{const s=attState(n,r.id,k),l=k==='lec'?'L':'S';return fromBook(n,r.id,k)?`<span class="at">${l} ${s==='x'?'<b class="abs">x</b>':'✓'}</span>`:`<button type="button" class="at" aria-pressed="${s==='x'}" aria-label="${k==='lec'?'Lecture':'Section'} week ${n}, ${q(r.name)}: ${s==='x'?'absent':'no record'}" data-f="ab:${n}:${r.id}:${k}" data-do="abs" data-a="${n}|${r.id}|${k}">${l} ${s==='x'?'<b class="abs">x</b>':'·'}</button>`;}).join('')}</td>${n===S.cut.p7||n===S.cut.p12?`<td class="res">${fmt(absPct(r.id,n))}%</td>`:''}`).join('')}<td class="res">${fmt(absPct(r.id,15))}%</td><td>${flag(absPct(r.id,15))}</td></tr>`).join('')}</tbody></table></div>
 <p class="small muted">The menu under each date says which book week was taught that day, because book weeks run behind the class dates. Alerts use the Academy rule: over 15% without an excuse, over 20% with an accepted excuse.</p>`;}

/* ---------- weighting ---------- */
function vWeights(){const tot=Object.keys(COMPS).reduce((s,p)=>s+num(S.rules[p].max),0);if(!roster().some(r=>r.id===exSid))exSid=(roster()[0]||{}).id;
 return `<p class="muted small">Set how each grade is made. Every mark, print page and Excel formula follows these rules at once.</p>
 <div class="ta-row"><b>Whole course: ${Object.keys(COMPS).map(p=>S.rules[p].max).join(' + ')} = ${fmt(tot)}</b> ${tot===100?'<span class="tag ok">Adds up to 100</span>':'<span class="tag r">Must add up to 100</span>'}<span class="grow"></span>${roster().length?`<label class="bold">Show the sums for <select class="f" data-f="exSid" data-do="exSid">${roster().map(r=>`<option value="${r.id}" ${r.id===exSid?'selected':''}>${esc(r.name)}</option>`).join('')}</select></label>`:''}</div>
 <div class="rules">${Object.keys(COMPS).map(ruleCard).join('')}</div>
 <h2>Rules for the whole course</h2><div class="card frm"><label>Rounding<select class="f" data-f="round" data-do="set" data-a="round">${[['halfup','Up to the next half mark'],['half','To the nearest half mark'],['whole','Up to the next whole mark'],['none','No rounding']].map(o=>`<option value="${o[0]}" ${S.round===o[0]?'selected':''}>${o[1]}</option>`).join('')}</select></label>
 <label>Absence for each missed lecture or section (%)<input class="f" type="number" min="0" max="100" step="0.01" value="${S.absRate}" data-f="absRate" data-do="setNum" data-a="absRate"></label>
 <label>Last week of the 7th week part<select class="f" data-f="cut7" data-do="cut" data-a="p7">${WEEKS.filter(n=>n<S.cut.p12).map(n=>`<option ${n===S.cut.p7?'selected':''}>${n}</option>`).join('')}</select></label>
 <label>Last week of the 12th week part<select class="f" data-f="cut12" data-do="cut" data-a="p12">${WEEKS.filter(n=>n>S.cut.p7&&n<15).map(n=>`<option ${n===S.cut.p12?'selected':''}>${n}</option>`).join('')}</select></label>
 <label class="chk"><input type="checkbox" ${S.blankZero?'checked':''} data-f="bz" data-do="blankZero"> A blank mark counts as 0</label></div>`;}
function ruleCard(p){const R=S.rules[p],s=ruleSum(p),ok=Math.abs(s-R.max)<1e-9,c=exSid?calc(p,exSid):null,n=(v,path,l,min)=>`<input class="f" type="number" min="${min||0}" step="${path.endsWith('|n')?1:0.5}" aria-label="${COMPS[p].name}: ${l}" value="${v}" data-f="r:${p}|${path}" data-do="rule" data-a="${p}|${path}">`,sel=(v,path,l,o)=>`<select class="f" aria-label="${COMPS[p].name}: ${l}" data-f="r:${p}|${path}" data-do="rule" data-a="${p}|${path}">${o.map(x=>`<option value="${x[0]}" ${x[0]===v?'selected':''}>${x[1]}</option>`).join('')}</select>`;
 return `<section class="card" aria-label="${COMPS[p].name} rule"><h3>${COMPS[p].name}</h3><label class="small bold">Total ${n(R.max,'max','total')}</label>
 ${R.parts.map((x,i)=>`<div class="part">${sel(x.kind,`parts|${i}|kind`,'how to pick',[['best','Best'],['avg','Average']])}${x.kind==='best'?n(x.n,`parts|${i}|n`,'how many',1):''} of ${sel(x.of,`parts|${i}|of`,'which assignments',[['all','all assignments'],['cw','class work'],['hw','home work']])} worth ${n(x.worth,`parts|${i}|worth`,'worth')} <button type="button" class="b s d" data-do="delPart" data-a="${p}|${i}">Remove</button><span class="small muted full">${pool(p,x).length} marked assignments to pick from now.</span></div>`).join('')}
 ${p!=='fin'?`<button type="button" class="b s" data-do="addPart" data-a="${p}">+ Add assignments part</button> <label class="chk"><input type="checkbox" ${R.exam?'checked':''} data-f="ex:${p}" data-do="examOn" data-a="${p}"> This part has an exam</label>`:''}
 ${R.exam?`<div class="part">Exam worth ${n(R.exam.worth,'exam|worth','exam worth')} marked out of ${n(R.exam.max,'exam|max','exam marked out of',1)}</div>`:''}
 <p class="sum">${esc(ruleText(p))||'No parts'} = ${fmt(s)} ${ok?'<span class="tag ok">OK</span>':`<span class="tag r">Should be ${R.max}</span>`}</p>
 ${c?`<div class="ex">${R.parts.map((x,i)=>{const k=c.parts[i];return k.pts==null?`${partText(x)}: no marks yet`:`${partText(x)}: average of ${k.used.map(id=>fmt(mark10(S.asg.find(a=>a.id===id),exSid))).join(', ')} is ${fmt(k.avg)}, so <b>${fmt(k.pts)}</b>${k.short?` (only ${k.n} of ${x.n} so far)`:''}`;}).join('<br>')}${R.exam?`${R.parts.length?'<br>':''}Exam: ${c.ex==null?'not entered':`${fmt(c.ex)} of ${R.exam.max} gives <b>${fmt(c.exPts)}</b>`}`:''}<br>Grade: <b>${c.grade==null?'waiting':fmt(c.rough)+' → '+fmt(c.grade)}</b></div>`:''}</section>`;}
function putRule(p,R){put({['rules/'+p]:R});redraw();}
/* an exam that is switched off keeps its marks, they just stop counting */
function examOn(el,p){const R=clone(S.rules[p]);if(el.checked){const left=Math.max(0,num(R.max)-R.parts.reduce((s,x)=>s+num(x.worth),0)),top=Math.max(0,...Object.values(S.exams[p]||{}).map(Number));R.exam={max:Math.max(top,left||num(R.max),1),worth:left};}
 else{const n=Object.keys(S.exams[p]||{}).length;if(n&&!confirm(`${COMPS[p].name}: ${n} exam marks are already in. They will be kept but will not count. Continue?`))return redraw();delete R.exam;}
 putRule(p,R);}
function cut(el,p){const v=+el.value,old=S.cut,next=Object.assign({},old,{[p]:v}),part=(w,c)=>w<=c.p7?'p7':w<=c.p12?'p12':'pre',mv=S.asg.filter(a=>part(a.week,old)!==part(a.week,next)),u={['cut/'+p]:v};
 if(mv.length&&!confirm(`${mv.length} assignment${mv.length>1?'s':''} will move to another part of the course:\n${mv.map(a=>a.title).join('\n')}\n\nGrades will change. Continue?`))return redraw();
 mv.forEach(a=>{const f=part(a.week,old),t=part(a.week,next);if(f!=='pre'&&a.pools[f]){u[`asg/${a.id}/pools`]=Object.assign({},a.pools,{[f]:false},{[t]:true});}});
 put(u);redraw();}
function rule(el,p,...path){const R=clone(S.rules[p]);let o=R;const last=path[path.length-1];path.slice(0,-1).forEach(k=>o=o[k]);let v=el.value;
 if(el.type==='number'){v=num(v);if(last==='n')v=Math.max(1,Math.round(v));
  if(last==='max'&&path[0]==='exam'){const top=Math.max(0,...Object.values(S.exams[p]||{}).map(Number));if(v<Math.max(1,top)){say(top?`A student already has ${fmt(top)} in this exam, so it cannot be marked out of less.`:'An exam must be marked out of 1 or more.','bad');render();return;}}}
 o[last]=v;if(last==='kind'&&v==='best'&&!o.n)o.n=3;el.defaultValue=el.value;putRule(p,R);}

/* ---------- final report ---------- */
function vFinal(){const G=roster().map(r=>({r,g:total(r)})),cnt=l=>G.filter(o=>o.g.letter===l).length;
 return `<p class="muted small">The letter appears after the final exam mark is in. Until then the total is “so far”.</p><div class="ta-scroll" tabindex="0" role="region" aria-label="Final report"><table class="g"><thead><tr><th scope="col" class="nm">Student</th><th scope="col">Absence</th>${Object.keys(COMPS).map(p=>`<th scope="col">${COMPS[p].name}<br>/${S.rules[p].max}</th>`).join('')}<th scope="col">Bonus</th><th scope="col">Total</th><th scope="col">Grade</th></tr></thead><tbody>${G.map(({r,g})=>`<tr>${nm(r)}<td>${fmt(absPct(r.id,15))}% ${flag(absPct(r.id,15))}</td>${Object.keys(COMPS).map(p=>`<td>${fmt(g[p])||'<span class="muted">waiting</span>'}</td>`).join('')}<td>${g.bonus?fmt(g.bonus):''}</td><td class="res">${fmt(g.total)}</td><td class="res grade">${g.letter}</td></tr>`).join('')}</tbody></table></div>
 <h2>Students per grade</h2><div class="ta-scroll" tabindex="0" role="region" aria-label="Students per grade"><table class="g"><thead><tr>${LETTERS.map(l=>`<th scope="col">${l[0]}</th>`).join('')}<th scope="col">W</th></tr></thead><tbody><tr>${LETTERS.map(l=>`<td>${cnt(l[0])}</td>`).join('')}<td>${cnt('W')}</td></tr></tbody></table></div>`;}
function checks(){const L=[],act=roster().filter(r=>r.status!=='W'),add=(ok,t)=>L.push({ok,t}),tot=Object.keys(COMPS).reduce((s,p)=>s+num(S.rules[p].max),0);add(tot===100,`Course total is ${fmt(tot)} of 100.`);
 for(const p in COMPS)if(Math.abs(ruleSum(p)-S.rules[p].max)>1e-9)add(false,`${COMPS[p].name}: the parts add up to ${fmt(ruleSum(p))}, not ${S.rules[p].max}.`);
 for(const p in COMPS){const R=S.rules[p];if(R.exam){const n=act.filter(r=>(S.exams[p]||{})[r.id]==null).length,e=COMPS[p].name+(p==='fin'?'':' exam');add(!n,n?`${e}: ${n} of ${act.length} marks missing.`:`${e}: all marks in.`);}
  R.parts.forEach(x=>{if(x.kind==='best'){const n=pool(p,x).length;if(n<x.n)add(false,`${COMPS[p].name}: only ${n} marked assignments, the rule needs ${x.n}.`);}});}
 S.asg.forEach(a=>{const n=act.filter(r=>rawMark(a,r.id)==null).length;if(!started(a))add(false,`${a.title}: not marked yet.`);else if(n)add(false,`${a.title}: ${n} blank${S.blankZero?', counted as 0':''}.`);});
 const now=todayWeek(),un=WEEKS.filter(n=>n<=now&&!cancelled(n)&&bookWk(n)&&['lec','sec'].some(k=>!attTaken(bookWk(n),k)));add(!un.length,un.length?`No full attendance in the book for class week${un.length>1?'s':''} ${un.join(', ')}. Absences there are only what you pressed by hand.`:'Attendance is in the book for every week so far.');
 const ov=act.filter(r=>absPct(r.id,15)>15);if(ov.length)add(false,`Over 15% absence: ${ov.map(r=>r.name).join('، ')}.`);
 const nb=act.filter(r=>!account(r.id));add(!nb.length,nb.length?`No book account found for ${nb.map(r=>r.name).join('، ')}.`:'Every student is matched to a book account by ID.');return L;}

/* ---------- print ---------- */
const PG={cover:'Cover',abs:'Absence',p7:'7th week',p12:'12th week',fin:'Final report',cas:'Continuous assessment sheet',log:'Assignment log'};
function vPrint(){const C=checks(),b=C.filter(c=>!c.ok).length;
 return `<div class="np"><details class="card" ${b?'':'open'}><summary>Checks: ${b?b+' things still open':'all complete'}</summary><ul class="checks">${C.map(c=>`<li><span class="tag ${c.ok?'ok':'w'}">${c.ok?'Done':'Open'}</span><span dir="auto">${esc(c.t)}</span></li>`).join('')}</ul></details>
 <fieldset><legend>Pages to print</legend>${Object.entries(PG).map(([k,v])=>`<label class="chk"><input type="checkbox" ${noPrint[k]?'':'checked'} data-f="pg:${k}" data-do="pg" data-a="${k}"> ${v}</label>`).join(' ')}</fieldset>
 <div class="ta-row"><button type="button" class="b p" data-do="print">Print / save as PDF</button><button type="button" class="b x" data-do="excel">Download Excel bluebook</button><span class="small muted">The Excel file is your own template with live formulas.</span></div></div><div class="sheets" id="taSheets" tabindex="0" role="region" aria-label="Print preview"></div>`;}
function head(t){const c=S.course;return `<div class="hd"><table><tr><th>القسم</th><td>${esc(c.dept)}</td><th>الفصل الدراسي</th><td>${esc(c.term)}</td></tr><tr><th>المقرر</th><td>${esc(c.title)}</td><th>رمز المقرر</th><td>${esc(c.code)}</td></tr><tr><th>المحاضر</th><td>${esc(c.instructor)}</td><th>الفصل</th><td>${esc(c.group)}</td></tr></table><div class="big">${t}</div></div>`;}
const idc=(r,i)=>`<td>${i+1}</td><td class="n">${esc(r.name)}</td><td>${r.id}</td>`,idh=n=>`<th rowspan="${n}">الرقم</th><th rowspan="${n}">الأسم</th><th rowspan="${n}">رقم التسجيل</th>`;
const sig='<div class="sig"><span>توقيع المحاضر: ____________________</span><span>رئيس المادة: ____________________</span><span>رئيس القسم: ____________________</span></div>';
const sl=v=>`<span dir="ltr" style="unicode-bidi:isolate">/${fmt(v)}</span>`;
function pageP(p){const A=asgOf(p),R=S.rules[p],cw=A.filter(a=>a.type==='cw'),hw=A.filter(a=>a.type==='hw'),T=p==='p7'?'7TH':'12TH',H=a=>`<th class="v"><div>W${a.week}</div><div dir="auto">${esc(a.title)}</div>${a.date?`<div>${isoDmy(a.date)}</div>`:''}</th>`;
 return `<section class="sheet" dir="rtl">${head(COMPS[p].ar)}<table><thead><tr>${idh(2)}${cw.length?`<th colspan="${cw.length}">Class Work /10</th>`:''}${hw.length?`<th colspan="${hw.length}">Home Work /10</th>`:''}<th rowspan="2">Total<br>${sl(partsWorth(p))}</th>${R.exam?`<th rowspan="2">${T} Exam<br>${sl(R.exam.max)}</th>`:''}<th rowspan="2">Rough Total<br>${R.max}</th><th rowspan="2">${T} Grade<br>${sl(R.max)}</th></tr><tr>${cw.concat(hw).map(H).join('')}</tr></thead><tbody>${roster().map((r,i)=>{const c=calc(p,r.id);return `<tr>${idc(r,i)}${cw.concat(hw).map(a=>`<td>${fmt(mark10(a,r.id))}</td>`).join('')}<td>${fmt(c.cw)}</td>${R.exam?`<td>${fmt(c.ex)}</td>`:''}<td>${fmt(c.rough)}</td><td class="g1">${fmt(c.grade)}</td></tr>`;}).join('')}</tbody></table><p dir="ltr" style="text-align:left">${esc(ruleText(p))}</p>${sig}</section>`;}
function renderSheets(){const c=S.course,G=roster().map(r=>({r,g:total(r)})),out={};
 out.cover=`<section class="sheet cover"><img src="aast-logo.png" alt="AASTMT logo"><div>ARAB ACADEMY FOR SCIENCE, TECHNOLOGY AND MARITIME TRANSPORT</div><div>COLLEGE OF ENGINEERING AND TECHNOLOGY</div><div>DEPARTMENT OF ARCHITECTURAL ENGINEERING AND ENVIRONMENTAL DESIGN</div><div>ALEXANDRIA CAMPUS</div><div class="code">${esc(c.code)}</div><div class="ti">${esc(c.title)}</div><div class="bb" dir="rtl">دفتر تسجيل الدرجات والمواظبة</div><div class="bb">COURSE BLUEBOOK</div><table><tr><th>Semester</th><td>${esc(c.term)} (Class ${esc(c.group)})</td></tr><tr><th>Instructor</th><td>${esc(c.instructor)}</td></tr><tr><th>Course coordinator</th><td>${esc(c.coordinator)}</td></tr><tr><th>File responsibility</th><td>${esc(c.file)}</td></tr></table></section>`;
 out.abs=`<section class="sheet" dir="rtl">${head('الغياب')}<table><thead><tr>${idh(3)}${WEEKS.map(n=>`<th colspan="2">${cancelled(n)?'ملغاة':DAYS[weekDate(n).getUTCDay()]}</th>${n===S.cut.p7||n===S.cut.p12?`<th rowspan="3">غياب<br>${n===S.cut.p7?'7TH':'12TH'}</th>`:''}`).join('')}<th rowspan="3">اجمالى الغياب</th></tr><tr>${WEEKS.map(n=>`<th colspan="2" style="font-size:8.5px">${dmy(weekDate(n)).slice(0,5)}</th>`).join('')}</tr><tr>${WEEKS.map(n=>`<th colspan="2">${n}</th>`).join('')}</tr></thead><tbody>${roster().map((r,i)=>`<tr>${idc(r,i)}${WEEKS.map(n=>['lec','sec'].map(k=>`<td style="min-width:15px;${cancelled(n)?'background:#eee':''}">${attState(n,r.id,k)==='x'?'x':''}</td>`).join('')+(n===S.cut.p7||n===S.cut.p12?`<td class="g1">${fmt(absPct(r.id,n))}%</td>`:'')).join('')}<td class="g1">${fmt(absPct(r.id,15))}%</td></tr>`).join('')}</tbody></table>${sig}</section>`;
 out.p7=pageP('p7');out.p12=pageP('p12');
 out.fin=`<section class="sheet" dir="rtl">${head('التقرير النهائي')}<div class="two"><table><thead><tr>${idh(1)}<th>اجمالى الغياب</th><th>7TH Grade<br>${sl(S.rules.p7.max)}</th><th>12TH Grade<br>${sl(S.rules.p12.max)}</th><th>Pre Final<br>${sl(S.rules.pre.max)}</th><th>Final<br>${sl(S.rules.fin.max)}</th><th>Bonus</th><th>Total<br>${sl(100)}</th><th>Grade</th></tr></thead><tbody>${G.map(({r,g},i)=>`<tr>${idc(r,i)}<td>${fmt(absPct(r.id,15))}%</td><td>${fmt(g.p7)}</td><td>${fmt(g.p12)}</td><td>${fmt(g.pre)}</td><td>${fmt(g.fin)}</td><td>${g.bonus?fmt(g.bonus):''}</td><td class="g1">${fmt(g.total)}</td><td class="g1" dir="ltr">${g.letter}</td></tr>`).join('')}</tbody></table>
 <div><table dir="ltr"><thead><tr><th colspan="2">Grading Rubric</th></tr></thead><tbody>${Object.keys(COMPS).map(p=>`<tr><td><b>${COMPS[p].name}</b></td><td>${esc(ruleText(p))}</td></tr>`).join('')}</tbody></table><br><table dir="ltr"><thead><tr><th>Letter</th><th>Range</th><th># Students</th></tr></thead><tbody>${LETTERS.map((l,i)=>`<tr><td>${l[0]}</td><td>${i===0?'97 and up':i===11?'below 60':l[1]+' to below '+LETTERS[i-1][1]}</td><td>${G.filter(o=>o.g.letter===l[0]).length}</td></tr>`).join('')}<tr><td>W</td><td>withdrawal</td><td>${G.filter(o=>o.g.letter==='W').length}</td></tr></tbody></table></div></div>${sig}</section>`;
 out.cas=`<section class="sheet" dir="rtl">${head('كشف أعمال السنة')}<table><thead><tr>${idh(2)}<th colspan="2">الأسبوع السابع</th><th colspan="2">الأسبوع الثاني عشر</th><th>أعمال السنة</th><th>النهائي</th><th>Bonus</th><th>المجموع الكلي</th><th rowspan="2">ملاحظات</th></tr><tr><th>${S.rules.p7.max}%</th><th>غياب</th><th>${S.rules.p12.max}%</th><th>غياب</th><th>${S.rules.pre.max}%</th><th>${S.rules.fin.max}%</th><th></th><th>100%</th></tr></thead><tbody>${G.map(({r,g},i)=>`<tr>${idc(r,i)}<td>${fmt(g.p7)}</td><td>${absPct(r.id,S.cut.p7)?fmt(absPct(r.id,S.cut.p7))+'%':''}</td><td>${fmt(g.p12)}</td><td>${absPct(r.id,S.cut.p12)?fmt(absPct(r.id,S.cut.p12))+'%':''}</td><td>${fmt(g.pre)}</td><td>${fmt(g.fin)}</td><td>${g.bonus?fmt(g.bonus):''}</td><td class="g1">${g.fin==null?'':fmt(g.total)}</td><td>${r.status==='W'?'منسحب':absPct(r.id,15)>15?'تجاوز 15% غياب':''}</td></tr>`).join('')}</tbody></table>${sig}</section>`;
 const all=S.asg.slice().sort((a,b)=>a.week-b.week||a.o-b.o),L=[];WEEKS.forEach(n=>{if(cancelled(n))L.push(`<tr><td>${n}</td><td>${dmy(weekDate(n))}</td><td colspan="6">Class cancelled</td></tr>`);all.filter(a=>a.week===n).forEach(a=>{const v=roster().map(r=>mark10(a,r.id)).filter(x=>x!=null);L.push(`<tr><td>${n}</td><td>${isoDmy(a.date)}</td><td style="text-align:left" dir="auto">${esc(a.title)}</td><td>${a.type==='cw'?'Class work':'Home work'}</td><td>${a.src==='book'?'Course book':'Board or paper'}</td><td>${a.max}</td><td>${['p7','p12','pre'].filter(p=>a.pools[p]).map(p=>COMPS[p].name).join(', ')}</td><td>${v.length?fmt(v.reduce((x,y)=>x+y,0)/v.length)+'/10':'not marked'}</td></tr>`);});});
 out.log=`<section class="sheet">${head('Assignment log')}<table><thead><tr><th>Week</th><th>Date given</th><th>Assignment</th><th>Type</th><th>Given in</th><th>Out of</th><th>Counts in</th><th>Class average</th></tr></thead><tbody>${L.join('')}</tbody></table></section>`;
 gid('taSheets').innerHTML=Object.keys(PG).filter(k=>!noPrint[k]).map(k=>out[k]).join('');}
/* landscape pages only while Course TA is what is being printed (Reports stays portrait) */
window.addEventListener('beforeprint',()=>{if(!visible()||gid('taPage'))return;const s=document.createElement('style');s.id='taPage';s.textContent='@page{size:A4 landscape;margin:8mm}html,body{background:#fff!important}';document.head.appendChild(s);});
window.addEventListener('afterprint',()=>{const s=gid('taPage');if(s)s.remove();});

/* ---------- Excel: fill bluebook-template.xlsx, with formulas ---------- */
function L(n){let s='';while(n){const m=(n-1)%26;s=String.fromCharCode(65+m)+s;n=(n-1-m)/26;}return s;}
const BLK={p7:{cw:[40,46,1],hw:[48,53,1]},p12:{cw:[62,67,8],hw:[69,75,8]},pre:{cw:[82,84,13],hw:[86,88,13]}};
function columns(){const map={};for(const p in BLK){const A=asgOf(p),over=[];for(const t of ['cw','hw']){const[a,b,w0]=BLK[p][t],X=A.filter(x=>x.type===t),keep=X.slice(0,b-a+1);let prev=a-1;over.push(...X.slice(b-a+1));keep.forEach((x,i)=>{const c=Math.min(Math.max(prev+1,a+(x.week-w0)),b-(keep.length-1-i));map[x.id]=c;prev=c;});}
 const used=new Set(Object.values(map)),free=[];['cw','hw'].forEach(t=>{for(let c=BLK[p][t][0];c<=BLK[p][t][1];c++)if(!used.has(c))free.push(c);});over.forEach(x=>{map[x.id]=free.shift();});}return map;}
function partFormula(p,x,r,map){const cs=pool(p,x).map(a=>map[a.id]).sort((a,b)=>a-b).map(c=>L(c)+r);if(!cs.length)return null;const args=cs.join(',');if(x.kind==='avg')return `IFERROR(AVERAGE(${args}),0)/10*${x.worth}`;
 const u=cs.length>1?`(${args})`:args,n=Math.min(x.n,cs.length),t=[];for(let k=1;k<=n;k++)t.push(`IF(COUNT(${args})>=${k},LARGE(${u},${k}),0)`);return `IF(COUNT(${args})=0,0,(${t.join('+')})/MIN(${n},COUNT(${args})))/10*${x.worth}`;}
const roundF=c=>{const x=`ROUND(${c},6)`;return `IF(${c}="","",${S.round==='halfup'?`CEILING(${x},0.5)`:S.round==='half'?`ROUND(${x}*2,0)/2`:S.round==='whole'?`ROUNDUP(${x},0)`:c})`;};
function loadJs(u){return new Promise((ok,no)=>{if(window.ExcelJS)return ok();const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>no(new Error('Could not load the Excel library. Check the internet connection.'));document.head.appendChild(s);});}
async function getFile(f){const r=await fetch(f);if(!r.ok)throw new Error('Could not load '+f+'.');return r.arrayBuffer();}
async function buildExcel(){await loadJs('https://cdnjs.cloudflare.com/ajax/libs/exceljs/4.4.0/exceljs.min.js');
 const [tpl,logo]=await Promise.all([getFile('bluebook-template.xlsx'),getFile('aast-logo.png')]);const wb=new ExcelJS.Workbook();await wb.xlsx.load(tpl);const cv=wb.worksheets[0],ws=wb.worksheets[1],c=S.course;
 cv.getCell('H15').value=c.code.replace(/^([A-Z]+)(\d)/,'$1 $2');cv.getCell('H16').value=c.title;cv.getCell('F21').value=`${c.term.toUpperCase()} (Class ${c.group})`;cv.getCell('F22').value=c.instructor;cv.getCell('F23').value=c.coordinator;cv.getCell('F24').value=c.file;
 cv.addImage(wb.addImage({buffer:logo,extension:'png'}),{tl:{col:8,row:6},ext:{width:100,height:109},editAs:'oneCell'});
 ws.name='Class '+(c.group||'A').replace(/[\\/*?:\[\]]/g,'');const set=(a,v)=>{ws.getCell(a).value=v;},F=(a,f,res)=>{ws.getCell(a).value={formula:f,result:res==null?'':res};};
 set('E2',c.dept);set('E3',c.title);set('T3',c.code);set('E4',c.term);set('T4',`${c.group} / ${c.instructor}`);
 ['AO2','BK2','CV2'].forEach(a=>F(a,'E2',c.dept));['AO3','BK3','CV3'].forEach(a=>F(a,'E3',c.title));['AO4','BK4','CV4'].forEach(a=>F(a,'E4',c.term));['AZ3','CA3','DJ3'].forEach(a=>F(a,'T3',c.code));['AY4','CA4','DJ4'].forEach(a=>F(a,'T4',`${c.group} / ${c.instructor}`));['AZ2','CA2','DJ2'].forEach(a=>set(a,null));
 const sCol=n=>n<=7?5+2*(n-1):n<=12?20+2*(n-8):31+2*(n-13);
 WEEKS.forEach(n=>{const k=L(sCol(n));set(k+6,cancelled(n)?'Cancelled':DAYS[weekDate(n).getUTCDay()]);set(k+7,weekDate(n));ws.getCell(k+7).numFmt='dd/mm/yyyy';});
 const map=columns();for(const p in BLK)for(const t of ['cw','hw'])for(let x=BLK[p][t][0];x<=BLK[p][t][1];x++){set(L(x)+7,null);set(L(x)+8,null);}
 S.asg.forEach(a=>{const k=L(map[a.id]);set(k+7,a.week);set(k+8,a.title+(a.date?' '+a.date.slice(8)+'/'+a.date.slice(5,7):'')+(a.max!==10?` (/${a.max}, scaled to /10)`:''));});
 const R=S.rules;set('BC8',R.p7.parts.map(partText).join(' + '));set('BD8',R.p7.exam?'7th Week Exam /'+R.p7.exam.max:'No exam');set('BE6','Rough Total '+R.p7.max);set('BF8','/'+R.p7.max);
 set('BY8',R.p12.parts.map(partText).join(' + '));set('BZ8',R.p12.exam?'Exam/'+R.p12.exam.max:'No exam');set('CA6','Rough Total '+R.p12.max);set('CB8','/'+R.p12.max);
 set('CL6','Rough Total '+R.pre.max);set('CM8',ruleText('pre'));set('CO6','Rough total /'+R.fin.max);set('CP8','Exam/'+R.fin.max);set('CW8','/'+R.p7.max);set('CY8','/'+R.p12.max);set('DA8','/'+R.pre.max);set('DC8','/'+R.fin.max);
 ws.getColumn(108).width=6;[6,7,8].forEach(r=>{ws.getCell('DD'+r).style=clone(ws.getCell('DC6').style);});try{ws.mergeCells('DD6:DD7');}catch(e){}set('DD6','Bonus');
 const last=Math.max(55,8+roster().length);
 roster().forEach((s,i)=>{const r=9+i,g=total(s);if(r>15)for(let x=1;x<=110;x++)ws.getCell(r,x).style=clone(ws.getCell(9,x).style);
  set('A'+r,i+1);set('B'+r,s.name);set('C'+r,+s.id);
  WEEKS.forEach(w=>['lec','sec'].forEach((k,j)=>set(L(sCol(w)+j)+r,attState(w,s.id,k)==='x'?'x':null)));
  const a1=S.absRate/100,cnt=(a,b)=>`COUNTA(${[[1,7],[8,12],[13,15]].map(([x,y])=>[Math.max(a,x),Math.min(b,y)]).filter(([x,y])=>x<=y).map(([x,y])=>`${L(sCol(x))}${r}:${L(sCol(y)+1)}${r}`).join(',')})*${a1}`,c7=S.cut.p7,c12=S.cut.p12;F('S'+r,cnt(1,c7),absPct(s.id,c7)/100);F('AD'+r,`${cnt(c7+1,c12)}+S${r}`,absPct(s.id,c12)/100);F('CU'+r,`${cnt(c12+1,15)}+AD${r}`,absPct(s.id,15)/100);['S','AD','CU'].forEach(k=>ws.getCell(k+r).numFmt='0.0%');
  F('AK'+r,'A'+r,i+1);F('AL'+r,'B'+r,s.name);F('AM'+r,'C'+r,+s.id);F('BG'+r,'A'+r,i+1);F('BH'+r,'AL'+r,s.name);F('BI'+r,'AM'+r,+s.id);F('CQ'+r,'A'+r,i+1);F('CR'+r,'BH'+r,s.name);F('CS'+r,'BI'+r,+s.id);
  S.asg.forEach(a=>{const k=L(map[a.id])+r,m=rawMark(a,s.id),v=mark10(a,s.id);if(m!=null&&a.max!==10)F(k,`${fmt(m,4)}/${a.max}*10`,v);else set(k,v);});
  const cells={p7:['BC','BD','BE','BF'],p12:['BY','BZ','CA','CB']};
  for(const p in cells){const[a,b,d,e]=cells[p],k=calc(p,s.id),fs=R[p].parts.map(x=>partFormula(p,x,r,map)).filter(Boolean);if(fs.length)F(a+r,fs.join('+'),k.cw);else set(a+r,null);set(b+r,k.ex);F(d+r,R[p].exam?`IF(${b}${r}="","",${b}${r}/${R[p].exam.max}*${R[p].exam.worth}+N(${a}${r}))`:`IF(${a}${r}="","",N(${a}${r}))`,k.rough);F(e+r,roundF(d+r),k.grade);}
  const kp=calc('pre',s.id),fp=R.pre.parts.map(x=>partFormula('pre',x,r,map)).filter(Boolean);if(R.pre.exam){if(kp.ex!=null)F('CL'+r,[...fp,`${fmt(kp.ex,4)}/${R.pre.exam.max}*${R.pre.exam.worth}`].join('+'),kp.rough);}else if(fp.length)F('CL'+r,fp.join('+'),kp.rough);F('CM'+r,roundF('CL'+r),kp.grade);
  const kf=calc('fin',s.id),fe=R.fin.exam;if(kf.ex!=null){if(fe.max===fe.worth)set('CO'+r,kf.ex);else F('CO'+r,`${fmt(kf.ex,4)}/${fe.max}*${fe.worth}`,kf.rough);}F('CP'+r,roundF('CO'+r),kf.grade);
  F('CW'+r,'BF'+r,g.p7);F('CY'+r,'CB'+r,g.p12);F('DA'+r,'CM'+r,g.pre);F('DC'+r,'CP'+r,g.fin);ws.getCell('DD'+r).style=clone(ws.getCell('DC'+r).style);set('DD'+r,g.bonus||null);F('DE'+r,`SUM(CW${r},CY${r},DA${r},DC${r},DD${r})`,g.total);
  if(s.status==='W')set('DF'+r,'W');else F('DF'+r,`IF(DC${r}="","",`+LETTERS.slice(0,-1).map(l=>`IF(DE${r}>=${l[1]},"${l[0]}",`).join('')+'"F"'+')'.repeat(12),g.letter);});
 LETTERS.map(l=>l[0]).concat('W').forEach((l,i)=>F('DN'+(10+i+(i>9?1:0)),`COUNTIF(DF9:DF${last},"${l}")`,roster().filter(s=>total(s).letter===l).length));
 set('DN20',null);for(let r=34;r<=39;r++)set('DG'+r,null);['DI13','DI14','DI18','DI19','DI25','DI31'].forEach(a=>set(a,null));
 const rub=(p,at)=>{const t=R[p].parts.map(partText);if(R[p].exam)t.push('Exam ('+R[p].exam.worth+')');if(t.length>at.length)t.splice(at.length-1,9,t.slice(at.length-1).join(' + '));t.forEach((x,i)=>set('DI'+at[i],x));};rub('p7',[11,12,13,14]);rub('p12',[16,17,18,19]);rub('pre',[22,23,24,25]);rub('fin',[31]);
 const lg=wb.addWorksheet('Assignment log');lg.columns=[['Week',7],['Date given',13],['Assignment',42],['Type',13],['Given in',16],['Out of',8],['Counts in',26],['Sheet link',34]].map(x=>({header:x[0],width:x[1]}));lg.getRow(1).font={bold:true};lg.getRow(1).fill={type:'pattern',pattern:'solid',fgColor:{argb:'FFDDDDDD'}};
 WEEKS.forEach(w=>{if(cancelled(w))lg.addRow([w,dmy(weekDate(w)),'Class cancelled']);S.asg.filter(a=>a.week===w).forEach(a=>lg.addRow([w,isoDmy(a.date),a.title,a.type==='cw'?'Class work':'Home work',a.src==='book'?'Course book':'Board or paper',a.max,['p7','p12','pre'].filter(p=>a.pools[p]).map(p=>COMPS[p].name).join(', '),a.link||'']));});
 return wb.xlsx.writeBuffer();}
async function toExcel(btn){btn.disabled=true;say('Making the Excel file…');try{const buf=await buildExcel(),u=URL.createObjectURL(new Blob([buf],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})),a=document.createElement('a');a.href=u;a.download=`${S.course.code}_${S.course.title.replace(/\W+/g,'_')}_Class_${S.course.group}_${S.course.term.replace(/\W+/g,'_')}.xlsx`;a.click();setTimeout(()=>URL.revokeObjectURL(u),4000);say('Excel file downloaded.','good');}catch(e){say(e.message,'bad');}btn.disabled=false;}

/* ---------- setup ---------- */
function vSetup(){const c=S.course,f=(k,l,t)=>`<label>${l}<input class="f" type="${t||'text'}" dir="auto" value="${q(c[k])}" data-f="c:${k}" data-do="course" data-a="${k}"></label>`;
 return `<div class="card"><h3>Course details on the cover and page heads</h3><div class="frm">${f('code','Course code')}${f('title','Course title')}${f('group','Class')}${f('term','Semester')}${f('instructor','Instructor')}${f('coordinator','Course coordinator')}${f('file','File responsibility')}${f('dept','Department')}${f('start','First class day (week 1)','date')}</div></div>
 <h2>Class list</h2><p class="small muted">Each student is matched to their book account by student ID. The same list is used here and to approve accounts for the book.</p>
 <div class="card"><h3>Upload the class list from Excel</h3><p class="small muted">Use the registration file (.xls, .xlsx or .csv). You check everything before it is saved. Nobody is deleted and no marks change.</p><div class="ta-row"><input class="f" type="file" id="taFile" accept=".xls,.xlsx,.csv" aria-label="Registration file" data-do="file"></div></div><div class="ta-scroll" tabindex="0" role="region" aria-label="Class list"><table class="g"><thead><tr><th scope="col">No.</th><th scope="col" class="nm">Official name</th><th scope="col">Student ID</th><th scope="col">Book account</th><th scope="col">Status</th></tr></thead><tbody>${roster().map((r,i)=>{const a=account(r.id);return `<tr><td>${i+1}</td><th scope="row" class="nm" dir="auto">${esc(r.name)}</th><td>${r.id}</td><td>${a?`<span class="tag ok">Matched</span> <span dir="auto">${esc(a.name)}</span>`:'<span class="tag w">No account yet</span>'}</td><td><select class="f" aria-label="Status, ${q(r.name)}" data-f="st:${r.id}" data-do="status" data-a="${r.id}"><option value="">Active</option><option value="W" ${r.status==='W'?'selected':''}>Withdrawn (W)</option></select></td></tr>`;}).join('')}</tbody></table></div>
 <div class="card" style="margin-top:16px"><h3>Add a student</h3><div class="ta-row"><input class="f" id="taNName" dir="auto" placeholder="Official name" aria-label="Official name"><input class="f" id="taNId" inputmode="numeric" placeholder="Student ID" aria-label="Student ID"><button type="button" class="b" data-do="addStu">Add</button></div></div>`;}
function addStu(){const n=gid('taNName').value.trim(),id=normId(gid('taNId').value);if(!n||!/^\d{5,}$/.test(id))return say('Type a name and a student ID made of digits.','bad');if(roster().some(r=>r.id===id))return say('This student ID is already in the list.','bad');put({['roster/'+id]:{name:n,status:'',o:Date.now()}},'Student added.');render();}

/* ---------- class list from the registration file ---------- */
const XL='https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js',XLH='sha384-EnyY0/GSHQGSxSgMwaIPzSESbqoOLSexfnSMN2AP+39Ckmn92stwABZynq1JyzdT';
const loadXl=()=>window.XLSX&&XLSX.version==='0.20.3'?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src=XL;s.integrity=XLH;s.crossOrigin='anonymous';s.onload=ok;s.onerror=()=>no(new Error('Could not load the Excel reader. Check the internet connection.'));document.head.appendChild(s);});
const plain=s=>String(s==null?'':s).normalize('NFKC').replace(/[\u064B-\u0652\u0640\u200E\u200F]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/\s+/g,' ').trim().toLowerCase();
const tidy=s=>String(s==null?'':s).replace(/[\u200E\u200F]/g,'').replace(/\s+/g,' ').trim();
const ID_H=/^(رقم التسجيل|رقم الطالب|الرقم الجامعي|رقم القيد|registration( (no|number|id))?\.?|(student )?(id|no|number|code)\.?|student id( number)?)$/,NAME_H=/^(الاسم|اسم الطالب|اسماء الطلبه|الاسم بالكامل|name|full name|student name|official name)$/;
function readRows(buf,name){let wb;if(/\.csv$/i.test(name)){let t;try{t=new TextDecoder('utf-8',{fatal:true}).decode(buf);}catch(e){t=new TextDecoder('windows-1256').decode(buf);}wb=XLSX.read(t,{type:'string',raw:true});}else wb=XLSX.read(buf,{type:'array'});
 return wb.SheetNames.flatMap(n=>XLSX.utils.sheet_to_json(wb.Sheets[n],{header:1,defval:'',raw:true}).concat([[]]));}
function readList(rows){let ic=-1,nc=-1;const list=[],bad=[],seen=new Set(),dup=[];const isId=v=>/^\d{5,15}$/.test(normId(v)),isNm=v=>/[A-Za-z\u0600-\u06FF]{2}/.test(tidy(v))&&!isId(v);
 for(const w of rows){const i=w.findIndex(v=>ID_H.test(plain(v))),n=w.findIndex(v=>NAME_H.test(plain(v)));if(i>=0&&n>=0){ic=i;nc=n;continue;}if(ic<0)continue;take(w);}
 if(ic<0){ // no headers: the column with most ID-like numbers, and the text column beside those rows with the longest names
  const cnt={},len={};rows.forEach(w=>w.forEach((v,j)=>{if(/^\d{7,15}$/.test(normId(v)))cnt[j]=(cnt[j]||0)+1;}));ic=+(Object.entries(cnt).sort((a,b)=>b[1]-a[1])[0]||[-1])[0];
  if(ic>=0){rows.filter(w=>isId(w[ic])).forEach(w=>w.forEach((v,j)=>{if(isNm(v))len[j]=(len[j]||0)+tidy(v).length;}));nc=+(Object.entries(len).sort((a,b)=>b[1]-a[1])[0]||[-1])[0];if(nc>=0)rows.forEach(take);}}
 function take(w){const id=normId(w[ic]),name=tidy(w[nc]);if(!id&&!name)return;if(!isId(id)||!isNm(name)){if(isId(id)||(id&&isNm(name)))bad.push([name,id].filter(Boolean).join(' · '));return;}if(seen.has(id)){dup.push(name+' · '+id);return;}seen.add(id);list.push({id,name:name.slice(0,150)});}
 const info={},cells=rows.map(w=>w.map(tidy).filter(Boolean));cells.forEach((c,r)=>c.forEach(v=>{const m=v.match(/^([A-Z]{2,5}) ?(\d{3,5})$/);if(m&&!info.code)info.code=m[1]+m[2];const k=plain(v);if(k==='الفصل'&&!info.group){const g=c.find(x=>/^[A-Z]\d?$/i.test(x));if(g)info.group=g;}}));
 return{list,bad,dup,info,found:ic>=0&&nc>=0};}
let imp=null;
async function file(el){const f=el.files[0];if(!f)return;say('Reading the file…','');try{if(f.size>8e6)throw new Error('This file is too big for a class list.');await loadXl();const res=readList(readRows(await f.arrayBuffer(),f.name));el.value='';
  if(!res.found||!res.list.length)throw new Error('No students found. The file needs a column for the name (الاسم) and a column for the student ID (رقم التسجيل).');say('','');preview(res,f.name);}catch(e){el.value='';say(e.message,'bad');}}
function preview(res,fname){const cur=new Map(roster().map(r=>[r.id,r])),inF=new Set(res.list.map(x=>x.id)),neu=res.list.filter(x=>!cur.has(x.id)),diff=res.list.filter(x=>cur.has(x.id)&&tidy(cur.get(x.id).name)!==x.name),same=res.list.length-neu.length-diff.length,miss=roster().filter(r=>!inF.has(r.id)&&r.status!=='W'),c=S.course,warn=[];
 const cc=s=>String(s||'').replace(/\s/g,'').toUpperCase();if(res.info.code&&c.code&&cc(res.info.code)!==cc(c.code))warn.push(`The file is for course ${res.info.code}, but this class is ${c.code}.`);if(res.info.group&&c.group&&cc(res.info.group)!==cc(c.group))warn.push(`The file is for class ${res.info.group}, but this is class ${c.group}.`);if(cur.size&&res.list.length&&same+diff.length===0)warn.push('Nobody in this file is in this class yet. Check that the right class is open.');
 imp={neu,diff,miss};const row=(x,t,k)=>`<tr><th scope="row" class="nm" dir="auto">${esc(x.name)}</th><td>${esc(x.id)}</td><td><span class="tag ${k}">${t}</span></td></tr>`;
 gid('taDlg').innerHTML=`<h2 id="taDlgT">Check the class list</h2><p class="small"><bdi>${esc(fname)}</bdi> → <b dir="auto">${esc(className(CLASS))}</b></p>
 ${warn.map(w=>`<p class="ta-status bad" role="alert"><b>Check:</b> ${esc(w)}</p>`).join('')}
 <p><b>${neu.length}</b> new · <b>${same}</b> already listed · <b>${diff.length}</b> with a different name · <b>${miss.length}</b> listed here but not in the file</p>
 <div class="ta-scroll" tabindex="0" role="region" aria-label="Students in the file" style="max-height:38vh"><table class="g" style="width:100%;font-size:.88rem"><thead><tr><th scope="col">Name</th><th scope="col">Student ID</th><th scope="col">Result</th></tr></thead><tbody>${neu.map(x=>row(x,'Will be added','ok')).join('')}${diff.map(x=>row(x,'Name differs: '+esc(cur.get(x.id).name),'w')).join('')}${res.list.filter(x=>cur.has(x.id)&&!diff.includes(x)).map(x=>row(x,'Already listed','')).join('')}</tbody></table></div>
 ${diff.length?`<label class="chk"><input type="checkbox" id="taImpN"> Replace ${diff.length} name${diff.length>1?'s':''} with the name in the file</label>`:''}
 ${miss.length?`<fieldset><legend>Not in the file. Tick anyone who withdrew (they stay listed as W, with their marks):</legend>${miss.map(r=>`<label class="chk" style="display:flex"><input type="checkbox" name="taImpW" value="${q(r.id)}"> <span><bdi>${esc(r.name)}</bdi> · ${r.id}</span></label>`).join('')}</fieldset>`:''}
 ${res.dup.length?`<p class="small">Repeated in the file, used once: ${res.dup.map(esc).join('; ')}</p>`:''}${res.bad.length?`<p class="ta-status bad">Skipped, the name or ID is not valid: ${res.bad.slice(0,10).map(esc).join('; ')}${res.bad.length>10?` and ${res.bad.length-10} more`:''}</p>`:''}
 <div class="ta-row"><span class="grow"></span><button type="button" class="b" data-do="closeDlg">Cancel</button><button type="button" class="b p" data-do="impSave">Save the class list</button></div><div class="ta-status bad" id="taDlgErr" role="alert"></div>`;gid('taDlg').showModal();}
async function impSave(el){const u={},t=Date.now(),nm=gid('taImpN');imp.neu.forEach((x,i)=>{u['roster/'+x.id]={name:x.name,status:'',o:t+i};});if(nm&&nm.checked)imp.diff.forEach(x=>{u[`roster/${x.id}/name`]=x.name;});
 document.querySelectorAll('#taDlg [name=taImpW]:checked').forEach(b=>{u[`roster/${b.value}/status`]='W';});if(!Object.keys(u).length){gid('taDlg').close();return say('The class list is already up to date.','good');}
 el.disabled=true;const n=imp.neu.length;if(await put(u,`Class list saved: ${n} student${n===1?'':'s'} added.`)){gid('taDlg').close();render();}else{el.disabled=false;gid('taDlgErr').textContent=msg.t;}}

/* ---------- events ---------- */
const CLICK={tab:(el,k)=>{tab=k;msg={t:'',c:''};render();const b=document.querySelector('#taBody .ta-sub [aria-current=true]');if(b)b.focus();},per:(el,k)=>{per=k;msg={t:'',c:''};render();const b=document.querySelector('#taBody .ta-seg [aria-pressed=true]');if(b)b.focus();},asg:(el,id)=>openAsg(id),useBook:(el,id)=>useBook(id),delAsg:(el,id)=>delAsg(id),closeDlg:()=>gid('taDlg').close(),impSave,print:()=>window.print(),excel:el=>toExcel(el),addStu,
 abs:(el,n,sid,k)=>{const on=attState(+n,sid,k)==='x';put({[`abs/s${n}/${sid}/${k}`]:on?null:true});redraw();},
 addPart:(el,p)=>{const R=clone(S.rules[p]);R.parts.push({kind:'best',n:3,of:'all',worth:5});putRule(p,R);},delPart:(el,p,i)=>{const R=clone(S.rules[p]);R.parts.splice(+i,1);putRule(p,R);}};
const CHANGE={file,mark:(el,id,sid)=>cell(el,`marks/${id}/${sid}`,S.asg.find(a=>a.id===id).max),exam:(el,p,sid)=>cell(el,`exams/${p}/${sid}`,S.rules[p].exam.max),bonus:(el,sid)=>cell(el,`bonus/${sid}`,100),
 bookWk:(el,n)=>{put(el.value==='off'?{['cancelled/s'+n]:true}:{['cancelled/s'+n]:null,['bookWeek/s'+n]:+el.value});redraw();},exSid:el=>{exSid=el.value;redraw();},set:(el,k)=>{put({[k]:el.value});redraw();},setNum:(el,k)=>{el.defaultValue=el.value;put({[k]:Math.max(0,num(el.value))});redraw();},blankZero:el=>{put({blankZero:el.checked});redraw();},rule,
 examOn,cut,pg:(el,k)=>{noPrint[k]=!el.checked;renderSheets();},course:(el,k)=>{const v=el.value.trim();if(k==='start'&&!v)return say('Choose a date.','bad');el.defaultValue=el.value;put({['course/'+k]:v});redraw();},status:(el,id)=>{put({[`roster/${id}/status`]:el.value});redraw();}};
function run(M,e){const el=e.target.closest('[data-do]');if(!el||!M[el.dataset.do])return;const a=el.dataset.a;M[el.dataset.do](el,...(a==null?[]:a.split('|')));}
function enter(e){if(e.key!=='Enter'||!e.target.classList.contains('mk'))return;e.preventDefault();const all=[...document.querySelectorAll(`#taBody [data-col="${e.target.dataset.col}"]`)],n=all[all.indexOf(e.target)+(e.shiftKey?-1:1)];const f=n&&n.dataset.f;e.target.blur();if(f){const el=document.querySelector(`#taBody [data-f="${f}"]`);if(el&&!document.querySelector('#taBody [aria-invalid=true]')){el.focus();el.select();}}}
const B=document.getElementById('taBody'),D=document.getElementById('taDlg');
B.addEventListener('click',e=>run(CLICK,e));B.addEventListener('change',e=>run(CHANGE,e));B.addEventListener('keydown',enter);
D.addEventListener('click',e=>run(CLICK,e));D.addEventListener('change',dlgChange);D.addEventListener('submit',e=>{e.preventDefault();saveAsg(e.target.dataset.id);});
return {start,stop,show,refresh,list:()=>S?S.roster:[],openTab:k=>{tab=k;if(ready&&visible())render();},_t:{readList,readRows,describe,calc,total,absPct,attState,buildExcel,state:()=>S,bookScore,uids,checks}};
})();
