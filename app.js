const LOGO=`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="64" height="64" rx="15" fill="#fff"/><rect x="14" y="12" width="36" height="24" rx="5" fill="#E7EFFE" transform="rotate(-12 32 24)"/><rect x="14" y="18" width="36" height="24" rx="5" fill="#7FAEFB" transform="rotate(-5 32 30)"/><rect x="13" y="26" width="38" height="25" rx="5.5" fill="#0B63F6"/><rect x="18" y="32" width="8" height="6" rx="1.5" fill="#fff" opacity=".9"/><rect x="18" y="43" width="18" height="3" rx="1.5" fill="#fff" opacity=".7"/></svg>`;
for(const [b,l] of Object.entries(LIST))for(const n of l.split('|'))CARDS.push(C(ALIAS[n]||(b+'-'+n).toLowerCase().replace(/[^a-z0-9+₹]+/g,'-'),b,n,0,0,typeof MORE==='object'?MORE[n]:0));
CARDS.sort((a,b)=>!!b.rewards-!!a.rewards||a.name.localeCompare(b.name));
const KEY='cardperks-v1';
let S={name:'',banks:[],picked:[],done:{}};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
// Drop saved banks and cards that are no longer listed.
S.banks=S.banks.filter(b=>BANKS[b]);S.picked=S.picked.filter(i=>CARDS.some(c=>c.id===i));
let ui={screen:S.name&&S.picked.length?'wallet':S.name?'pick':'name',open:'',sel:null,tab:'rewards',cat:'Dining',at:{},drop:false,err:''};
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));ui.saveFail=false}catch(e){ui.saveFail=true}}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mine=()=>CARDS.filter(c=>S.picked.includes(c.id));
const flip=(a,x)=>a.includes(x)?a.filter(v=>v!==x):[...a,x];
const paint=(c,on)=>on?`style="background:${c.color};border-color:${c.color};color:${c.ink}"`:'';
const live=(x,t=ymd(new Date()))=>!x||((!x.from||t>=x.from)&&(!x.until||t<=x.until));
const day=s=>new Date(s+'T00:00');
const ymd=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const nice=d=>d.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});
const daysTo=d=>{const n=new Date();return Math.round((d-new Date(n.getFullYear(),n.getMonth(),n.getDate()))/864e5)};
const windowEnd=(every,n)=>{const m=n.getMonth(),q=every==='quarter'?3:1;return new Date(n.getFullYear(),Math.floor(m/q)*q+q,0)};
// Spend targets and offers for the picked cards. Both feed Deadlines and the calendar file.
const mineDue=()=>[...TARGETS,...OFFERS].filter(d=>S.picked.includes(d.card));
const calTitle=d=>d.cal||`${d.title}: last day ${day(d.until).toLocaleDateString('en-GB',{day:'numeric',month:'short'})}`;
function deadlines(){
 const n=new Date();
 return mineDue().filter(d=>d.every||live(d)).map(d=>{const end=d.every?windowEnd(d.every,n):day(d.until);return {...d,id:d.id||d.card+ymd(end),end}})
  .filter(d=>daysTo(d.end)>=0).sort((a,b)=>a.end-b.end);
}
// A calendar file of reminders for the picked cards only.
function ics(){
 const n=new Date(),today=new Date(n.getFullYear(),n.getMonth(),n.getDate()),add=(d,k)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+k);
 const dt=d=>ymd(d).replace(/-/g,''),txt=s=>s.replace(/[\\;,]/g,c=>'\\'+c).replace(/\n/g,'\\n');
 const fold=l=>{const out=[];let cur='',len=0;for(const ch of l){const b=new TextEncoder().encode(ch).length;if(len+b>(out.length?74:75)){out.push(cur);cur='';len=0}cur+=ch;len+=b}out.push(cur);return out.join('\r\n ')};
 const stamp=n.toISOString().replace(/[-:]/g,'').replace(/\.\d+/,'');
 const ev=[];
 for(const d of mineDue()){
  let start,rule='';
  if(d.every){
   // Remind on the 24th of each month, or of each quarter's last month.
   const months=d.every==='quarter'?[3,6,9,12]:null,ok=m=>!months||months.includes(m+1);
   start=new Date(today.getFullYear(),today.getMonth(),24);
   while(start<today||!ok(start.getMonth()))start=new Date(start.getFullYear(),start.getMonth()+1,24);
   rule=months?'RRULE:FREQ=YEARLY;BYMONTH=3,6,9,12;BYMONTHDAY=24':'RRULE:FREQ=MONTHLY;BYMONTHDAY=24';
  }else{
   if(!live(d))continue;
   start=add(day(d.until),-(d.remind||7));if(start<today)start=today;
  }
  ev.push(['BEGIN:VEVENT',`UID:${d.id||d.card}@cardperks`,`DTSTAMP:${stamp}`,`DTSTART;VALUE=DATE:${dt(start)}`,`DTEND;VALUE=DATE:${dt(add(start,1))}`,
   `SUMMARY:${txt(calTitle(d))}`,`DESCRIPTION:${txt(d.note+'.')}`,rule,'BEGIN:VALARM','ACTION:DISPLAY',`DESCRIPTION:${txt(calTitle(d))}`,'TRIGGER:PT10H','END:VALARM','END:VEVENT'].filter(Boolean));
 }
 if(!ev.length)return '';
 return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//cardperks//EN','CALSCALE:GREGORIAN','METHOD:PUBLISH',...ev.flat(),'END:VCALENDAR'].map(fold).join('\r\n')+'\r\n';
}
const calHref=()=>{const c=ics();return c&&'data:text/calendar;charset=utf-8,'+encodeURIComponent(c)};
const NAV_ICON={wallet:'<rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M3 10h18M15 15h2"/>',best:'<circle cx="12" cy="12" r="8.5"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',dates:'<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'};
const nav=on=>`<nav style="view-transition-name:nav">${[['wallet','Wallet'],['best','Which card?'],['dates','Deadlines']].map(([k,t])=>`<button data-go="${k}" ${k===on?'aria-current="page"':''}>${k===on?'<b class="pill"></b>':''}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${NAV_ICON[k]}</svg><span>${t}</span></button>`).join('')}</nav>`;
const vt=id=>'c-'+id.replace(/[^a-z0-9-]/gi,'_');
const rowBtn=c=>`<button class="card" data-card="${c.id}" style="--c:${c.color};--k:${c.ink}"><i class="tile" ${c.id===ui.sel?`style="view-transition-name:${vt(c.id)}"`:''}>${bankLogo(c.bank)}</i><span><b>${c.name}</b><small>${c.line||'Benefits not added yet'}</small></span><em aria-hidden="true">›</em></button>`;
const V={
name:()=>`<main class="welcome">${LOGO}<h1>Welcome to cardperks</h1><p class="mute">See every perk on every card you own.</p>
<form id="f"><label for="who">What’s your name?</label><input id="who" autocomplete="off" autocorrect="off" spellcheck="false" data-1p-ignore data-lpignore="true" maxlength="30" value="${esc(S.name)}"><p class="err" role="alert">${ui.err}</p><button class="primary">Continue</button></form></main>`,
pick:()=>{const n=mine().length;return `<header><button class="link" data-go="name">‹ Back</button><h1>Choose your banks</h1><p class="mute">Tap a bank, then pick your cards.</p></header>
<main>
${S.banks.filter(b=>BANKS[b]).map(b=>{const o=ui.open===b,all=CARDS.filter(c=>c.bank===b),sub=all.filter(c=>S.picked.includes(c.id)).map(c=>c.name);
return `<div class="bankrow"><button class="drop" data-open="${b}" aria-expanded="${o}" style="--c:${BANKS[b]}"><i class="tile">${bankLogo(b)}</i><span><b>${NAMES[b]}</b><small>${sub.join(', ')||'Select cards'}</small></span><em class="chev" aria-hidden="true">›</em></button><button class="x" data-bank="${b}" aria-label="Remove ${NAMES[b]}">×</button></div>
${o?`<div class="options">${all.length>8?`<input id="q" type="search" placeholder="Search ${all.length} cards" aria-label="Search cards" value="${esc(ui.q||'')}">`:''}${all.map(c=>{const on=S.picked.includes(c.id);return `<button class="opt" data-pick="${c.id}" aria-pressed="${on}" ${paint(c,on)}><span>${c.name}${c.rewards?'<small>Benefits included</small>':''}</span><span>${on?'✓':''}</span></button>`}).join('')}</div>`:''}`}).join('')}
${(r=>r.length?`<h2 class="sub">${S.banks.length?'Add another bank':'Add your banks'}</h2><div class="banks">${r.map(b=>`<button class="bank" data-bank="${b}" style="--c:${BANKS[b]}">${bankLogo(b)}<small>${NAMES[b].replace(/ (Bank|Small Finance Bank|Card|Mahindra Bank)$/,'')}</small></button>`).join('')}</div>`:'')(Object.keys(BANKS).filter(b=>!S.banks.includes(b)))}
<p class="mute credit">Card names partly from <a href="https://cardadvisor.in/data" target="_blank" rel="noopener">CardAdvisor</a> (CC BY 4.0).</p></main>
<footer><button class="primary" data-go="wallet" ${n?'':'disabled'}>${n?`Show my ${n} card${n>1?'s':''}`:'Select at least one card'}</button></footer>`},
wallet:()=>{const l=deadlines().filter(d=>d.lounge&&!S.done[d.id]);return `<header class="bar">${LOGO}<div><p class="mute">Hi, ${esc(S.name)}</p><h1>My cards</h1></div><button class="round" data-go="pick" aria-label="Add or remove cards">+</button></header>
<main>${l.length?`<button class="banner" data-go="dates"><b>${daysTo(l[0].end)} days left to unlock lounge access</b><br>${l.map(d=>d.title).join(' · ')} ›</button>`:''}${mine().map(rowBtn).join('')}</main>${nav('wallet')}`},
card:()=>{const c=CARDS.find(x=>x.id===ui.sel);return `<header><button class="link" data-go="wallet">‹ My cards</button></header><main>
<div class="hero plastic" style="--c:${c.color};--k:${c.ink}"><i class="tile" style="view-transition-name:${vt(c.id)}">${bankLogo(c.bank)}</i><h1>${c.name}</h1><p>${c.fee||'Benefits not added yet'}</p><small>${NAMES[c.bank]}</small></div>
${c.rewards?`<div class="grid">${[['rewards','Rewards'],['perks','Perks'],['fees','Charges']].map(([k,t])=>`<button class="chip" data-tab="${k}" aria-pressed="${ui.tab===k}" ${paint(c,ui.tab===k)}>${t}</button>`).join('')}</div>
<div class="sheet"><dl>${c[ui.tab].filter(x=>live(x[2])).map(([a,b])=>`<div><dt>${siteLogo(a)}<span>${a}</span></dt><dd>${b}</dd></div>`).join('')}</dl><p class="mute">Checked ${c.checked||CHECKED}. <a href="${c.source[1]}" target="_blank" rel="noopener">Source: ${c.source[0]}</a>${Object.values(SPEND).some(v=>v[2].some(x=>x[0]===c.id))?'':'. Confirm on the bank’s site before you rely on it. Not yet ranked in “Which card?”.'}</p></div>`
:`<p class="mute">Check the bank’s website for this card. It is left out of “Which card?” until its details are added.</p>`}</main>${nav('wallet')}`},
best:()=>{const [col,ink,all]=SPEND[ui.cat],where=Array.isArray(all)?null:Object.keys(all),at=where&&(where.includes(ui.at[ui.cat])?ui.at[ui.cat]:where[0]),list=at?all[at]:all;
const r=list.filter(x=>S.picked.includes(x[0])&&live(x[2])).map(x=>({c:CARDS.find(c=>c.id===x[0]),why:x[1]+(x[2]&&x[2].until?` Until ${nice(day(x[2].until))}.`:'')}));
// The "Where?" dropdown sits right under the row of the chosen category, across the grid.
const keys=Object.keys(SPEND),row=Math.min(Math.ceil((keys.indexOf(ui.cat)+1)/3)*3,keys.length)-1,mark=m=>siteLogo(m)||catIcon(ui.cat);
const drop=where?`<div class="where" style="--vn:where"><button class="drop" data-drop aria-expanded="${!!ui.drop}"><span class="mute">Where?</span>${mark(at)}<b>${esc(at)}</b><em class="chev" aria-hidden="true">›</em></button>
${ui.drop?`<div class="options">${where.map(m=>`<button class="opt" data-at="${esc(m)}" aria-pressed="${m===at}"><span class="m">${mark(m)}${esc(m)}</span><span>${m===at?'✓':''}</span></button>`).join('')}</div>`:''}</div>`:'';
return `<header><h1>What are you paying for?</h1></header><main><div class="grid">${keys.map((k,i)=>`<button class="chip" data-cat="${k}" style="--vn:chip${i}" aria-pressed="${ui.cat===k}" ${paint({color:SPEND[k][0],ink:SPEND[k][1]},ui.cat===k)}>${catIcon(k)}<span>${k}</span></button>${i===row?drop:''}`).join('')}</div>
${r[0]?`<div class="hero plastic" style="--vn:pick;--c:${r[0].c.color};--k:${r[0].c.ink}"><i class="tile">${bankLogo(r[0].c.bank)}</i><p>Use this card</p><h2>${r[0].c.name}</h2><p>${r[0].why}</p></div>`:`<div class="sheet"><p>None of your cards has a listed benefit here.</p></div>`}
${r[1]?`<div class="sheet next" style="--vn:next">${bankLogo(r[1].c.bank)}<span><p class="mute">Next best</p><p><b>${r[1].c.name}.</b> ${r[1].why}</p></span></div>`:''}</main>${nav('best')}`},
dates:()=>{const l=deadlines(),cal=calHref();return `<header><h1>Deadlines</h1><p class="mute">What to do, and by when</p></header><main>
${l.map(d=>{const c=CARDS.find(x=>x.id===d.card),on=!!S.done[d.id];return `<div class="due" ${paint(c,on)}>${bankLogo(c.bank)}<span><b>${d.title}</b><small>${d.note}. ${nice(d.end)}, ${daysTo(d.end)} days left.</small></span><button data-done="${d.id}" aria-pressed="${on}">${on?'Done ✓':'Mark done'}</button></div>`}).join('')||'<p>Nothing due for your cards.</p>'}
${cal?`<a class="primary" href="${cal}" download="cardperks-reminders.ics">Add reminders to Calendar</a>`:''}</main>${nav('dates')}`}};
let last='';
function filter(){const q=(ui.q||'').toLowerCase();document.querySelectorAll('.opt').forEach(o=>o.hidden=!o.textContent.toLowerCase().includes(q))}
// Screens in order, so moving to a later one slides forward and an earlier one slides back.
const ORDER={name:0,pick:1,wallet:2,best:2,dates:2,card:3};
const calm=()=>!!(typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches);
function render(fx){
 const app=document.getElementById('app'),m=app.querySelector('main'),top=m&&last===ui.screen?m.scrollTop:0,was=app.querySelector('.pill')?.getBoundingClientRect();
 app.innerHTML=(ui.saveFail?'<p class="err">This browser isn’t saving your choices.</p>':'')+V[ui.screen]();
 app.dataset.fx=fx||'';if(fx)app.addEventListener('animationend',()=>{if(app.dataset.fx===fx)app.dataset.fx=''},{once:true});
 if(document.getElementById('q'))filter();app.querySelector('main').scrollTop=top;last=ui.screen;
 // Slide the tab bar highlight from the old tab to the new one.
 const pill=app.querySelector('.pill'),now=pill?.getBoundingClientRect();
 if(was&&now&&was.left!==now.left&&fx&&pill.animate)pill.animate([{transform:`translateX(${was.left-now.left}px) scaleX(${was.width/now.width})`},{transform:'none'}],{duration:420,easing:'cubic-bezier(.3,1.25,.5,1)'});
}
// fx names what just changed, so only that part animates: a new screen, an opened bank list, or a new tab or category.
function draw(fx=''){
 const was=last,root=document.documentElement;
 if(!fx||calm()||!document.startViewTransition||!was)return render(calm()?'':fx);
 const dir=fx!=='screen'?'swap':ORDER[ui.screen]>ORDER[was]?'fwd':ORDER[ui.screen]<ORDER[was]?'back':'tab';
 root.dataset.vt=dir;
 const t=document.startViewTransition(()=>render(fx));
 t.finished.finally(()=>{if(root.dataset.vt===dir)delete root.dataset.vt});
}
document.addEventListener('input',e=>{if(e.target.id==='q'){ui.q=e.target.value;filter()}});
document.addEventListener('submit',e=>{e.preventDefault();const v=document.getElementById('who').value.trim();
 let fx='';if(!v){ui.err='Enter your name to continue.'}else{S.name=v;ui.err='';save();ui.screen=S.picked.length?'wallet':'pick';fx='screen'}draw(fx)});
document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const d=t.dataset;let fx='';
 if(d.go){if(d.go===ui.screen)return;ui.screen=d.go;fx='screen'}
 else if(d.bank){const on=S.banks.includes(d.bank);S.banks=flip(S.banks,d.bank);if(on)S.picked=S.picked.filter(i=>CARDS.find(c=>c.id===i).bank!==d.bank);ui.open=on?'':d.bank;ui.q='';fx='open'}
 else if(d.open){ui.open=ui.open===d.open?'':d.open;ui.q='';fx='open'}
 else if(d.pick){S.picked=flip(S.picked,d.pick)}
 else if(d.card){ui.sel=d.card;const i=t.querySelector('.tile');if(i)i.style.viewTransitionName=vt(d.card);ui.tab='rewards';ui.screen='card';fx='screen'}
 else if(d.tab){if(d.tab===ui.tab)return;ui.tab=d.tab;fx='tab'}
 else if(d.cat){if(d.cat===ui.cat)return;ui.cat=d.cat;ui.drop=false;fx='cat'}
 else if('drop' in d){ui.drop=!ui.drop;fx='open'}
 else if('at' in d){ui.drop=false;fx=ui.at[ui.cat]===d.at?'open':'at';ui.at[ui.cat]=d.at}
 else if(d.done){S.done[d.done]=!S.done[d.done]}
 else return;
 save();draw(fx)});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&ui.screen!=='name')draw()});
draw();
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
