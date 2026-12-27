const LOGO=`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="64" height="64" rx="15" fill="#fff"/><rect x="14" y="12" width="36" height="24" rx="5" fill="#E7EFFE" transform="rotate(-12 32 24)"/><rect x="14" y="18" width="36" height="24" rx="5" fill="#7FAEFB" transform="rotate(-5 32 30)"/><rect x="13" y="26" width="38" height="25" rx="5.5" fill="#0B63F6"/><rect x="18" y="32" width="8" height="6" rx="1.5" fill="#fff" opacity=".9"/><rect x="18" y="43" width="18" height="3" rx="1.5" fill="#fff" opacity=".7"/></svg>`;
for(const [b,l] of Object.entries(LIST))for(const n of l.split('|'))CARDS.push(C(ALIAS[n]||(b+'-'+n).toLowerCase().replace(/[^a-z0-9+₹]+/g,'-'),b,n,0,0,typeof MORE==='object'?MORE[n]:0));
CARDS.sort((a,b)=>!!b.rewards-!!a.rewards||a.name.localeCompare(b.name));
rankMore(CARDS);
const KEY='cardperks-v1';
let S={name:'',picked:[],done:{}};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
// Drop saved cards that are no longer listed, and the bank list older versions kept.
delete S.banks;S.picked=S.picked.filter(i=>CARDS.some(c=>c.id===i));
let ui={screen:S.name&&S.picked.length?'wallet':'name',sel:null,back:'wallet',tab:'rewards',cat:'Dining',at:{},q:'',err:''};
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));ui.saveFail=false}catch(e){ui.saveFail=true}}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Your cards, in the order you keep them in the stack.
const mine=()=>S.picked.map(i=>CARDS.find(c=>c.id===i));
const flip=(a,x)=>a.includes(x)?a.filter(v=>v!==x):[...a,x];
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
const PATHS={
 wallet:'<rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M3 10h18M15 15h2"/>',
 best:'<circle cx="12" cy="12" r="8.5"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
 dates:'<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
 lounge:'<path d="M6 11V7a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v4M4 11a2 2 0 0 1 2 2v2h12v-2a2 2 0 1 1 2 2v4H4v-4M7 19v2M17 19v2"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',plus:'<path d="M12 5v14M5 12h14"/>',back:'<path d="m14.5 5-7 7 7 7"/>',
 next:'<path d="m9 5 7 7-7 7"/>',down:'<path d="m6 9.5 6 6 6-6"/>',check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>'};
const icon=(n,cls='')=>`<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PATHS[n]}</svg>`;
const nav=on=>`<nav aria-label="Main">${[['wallet','Cards'],['best','Which Card?'],['dates','Deadlines']].map(([k,t])=>`<button data-go="${k}" ${k===on?'aria-current="page"':''}>${k===on?'<b class="pill"></b>':''}${icon(k)}<span>${t}</span></button>`).join('')}</nav>`;
const vt=id=>'c-'+id.replace(/[^a-z0-9-]/gi,'_');
const tile=b=>`<i class="tile">${bankLogo(b)}</i>`;
const plural=(n,w)=>`${n} ${w}${n===1?'':'s'}`;
const left=d=>{const n=daysTo(d);return n===0?'Last day today':`${plural(n,'day')} left`};
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
// Splits a reason such as "10% back on dining, up to ₹400 a month." into the figure shown large and the rest.
function headline(why){
 let m;
 if(/^zero forex/i.test(why))return ['0% forex',why];
 if((m=/^([\d.]+% forex)\b/.exec(why)))return [m[1],why];
 if((m=/^((?:About )?[\d.]+%|Buy 1 get 1|[\d.]+ points?)[,.]?\s*/.exec(why)))return [m[1],cap(why.slice(m[0].length))];
 return ['',why];
}
const big=t=>`<strong class="big">${t.replace(/^About /,'<small>About</small> ')}</strong>`;
// The top reward as [what it is on, figure], when that reward is a percentage. "10% coins (about 2%)" counts as about 2%.
const topRate=c=>{const r=(c.rewards||[]).find(x=>live(x[2])),m=r&&/^(?:About )?[\d.]+%/.exec(r[1]),worth=r&&/\(about ([\d.]+%)\)/.exec(r[1]);return m?[r[0],worth?'About '+worth[1]:m[0]]:null};
const tagOf=c=>c.tag||(topRate(c)||['',''])[1];
const faceStyle=c=>`--c:${c.color};--k:${c.ink}`;
const V={
name:()=>`<main class="welcome">${LOGO}<h1>Welcome to CardPerks</h1>
<ul>${[['best','The right card, every time','See which of your cards pays back most.'],['lounge','Lounges you can use','What each card needs before you fly.'],['dates','No missed deadlines','Offers and spend targets, with reminders.']].map(([i,a,b])=>`<li>${icon(i)}<span><b>${a}</b><small>${b}</small></span></li>`).join('')}</ul>
<form id="f"><label for="who">Your name</label><input id="who" autocomplete="off" autocorrect="off" spellcheck="false" data-1p-ignore data-lpignore="true" maxlength="30" value="${esc(S.name)}"><p class="err" role="alert">${ui.err}</p><button class="primary">Continue</button></form></main>`,
pick:()=>`<div class="modal" role="dialog" aria-label="Add Cards"><header><button class="round" data-cancel aria-label="${S.name&&ui.before.length?'Cancel':'Back'}">${icon('x')}</button><h1>Add Cards</h1><button class="round go" data-go="wallet" aria-label="Done" ${S.picked.length?'':'disabled'}>${icon('check')}</button></header>
<main><label class="search">${icon('search')}<input id="q" type="search" placeholder="Search ${CARDS.length} cards" aria-label="Search cards" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="search" value="${esc(ui.q)}"></label>
<div id="found">${found()}</div></main></div>`,
wallet:()=>{const all=deadlines().filter(d=>d.lounge&&!S.done[d.id]),l=all.filter(d=>+d.end===+all[0].end),n=l.length&&daysTo(l[0].end),cards=mine();
return `<main><header><div><button class="link" data-go="name" aria-label="Change your name">Hi, ${esc(S.name)}</button><h1>Cards</h1></div><button class="round" data-add aria-label="Add or remove cards">${icon('plus')}</button></header>
${l.length?`<button class="notice" data-go="dates">${icon('lounge')}<b>${plural(l.length,'lounge target')} end${l.length===1?'s':''} ${n===0?'today':n===1?'tomorrow':`in ${n} days`}</b>${icon('next','chev')}</button>`:''}
<div class="stack">${cards.map((c,i)=>{const front=i===cards.length-1,t=topRate(c);return `<button class="face${front?' front':''}" data-card="${c.id}" style="${faceStyle(c)};${c.id===ui.sel?`view-transition-name:${vt(c.id)}`:''}"><span class="top">${tile(c.bank)}<b>${c.name}</b>${front?'':`<em>${tagOf(c)}</em>`}</span>${front?`<span class="foot"><span>${t?t[0]:c.line}</span>${t?big(t[1]):''}</span>`:''}</button>`}).join('')}</div>${cards.length>1&&!S.moved?'<p class="note hint">Hold a card and drag to change the order.</p>':''}</main>${nav('wallet')}`},
card:()=>{const c=CARDS.find(x=>x.id===ui.sel),t=topRate(c),[fee,...rest]=c.fee.split(' · ');
return `<main><header><button class="round" data-go="${ui.back}" aria-label="Back">${icon('back')}</button>${S.picked.at(-1)===c.id||!S.picked.includes(c.id)?'':`<button class="link" data-front="${c.id}">Move to Front</button>`}</header>
<div class="face front open" style="${faceStyle(c)};view-transition-name:${vt(c.id)}"><span class="top">${tile(c.bank)}<h1>${c.name}</h1></span><span class="foot"><span>${fee}${rest.length?`<br>${cap(rest.join(' · '))}`:''}</span>${t?big(t[1]):''}</span></div>
<div class="seg">${[['rewards','Rewards'],['perks','Perks'],['fees','Charges']].map(([k,l])=>`<button data-tab="${k}" aria-pressed="${ui.tab===k}">${l}</button>`).join('')}</div>
<dl class="group">${c[ui.tab].filter(x=>live(x[2])).map(([a,b])=>`<div><dt>${siteLogo(a)}<span>${a}</span></dt><dd>${b}</dd></div>`).join('')}</dl>
<p class="note">Checked ${c.checked||CHECKED}. Source: <a href="${c.source[1]}" target="_blank" rel="noopener">${c.source[0]}</a>.${c.earn?' Confirm on the bank’s site before you rely on it.':''}</p></main>${nav('wallet')}`},
best:()=>{const all=SPEND[ui.cat][2],where=Array.isArray(all)?null:Object.keys(all),at=where&&(where.includes(ui.at[ui.cat])?ui.at[ui.cat]:where[0]),list=at?all[at]:all;
const r=list.filter(x=>S.picked.includes(x[0])&&live(x[3])).slice(0,3).map(x=>({c:CARDS.find(c=>c.id===x[0]),h:headline(x[1]+(x[3]&&x[3].until?` Until ${nice(day(x[3].until))}.`:''))}));
// Merchants open the phone's own menu: a real select sits over the label.
const paying=where?`<label class="where">Use this card at ${siteLogo(at)}<b>${esc(at)}</b>${icon('down')}<select id="at" aria-label="Where are you paying?">${where.map(m=>`<option ${m===at?'selected':''}>${esc(m)}</option>`).join('')}</select></label>`:`<p class="where">${CAT_TINT[ui.cat]?`Use this card for ${ui.cat.toLowerCase()}`:`Use this card on ${ui.cat}`}</p>`;
return `<main class="which"><header><h1>Which Card?</h1></header>
<div class="cats" role="group" aria-label="What are you paying for?">${Object.keys(SPEND).map(k=>`<button data-cat="${k}" aria-pressed="${ui.cat===k}">${catTile(k)}<span>${k}</span></button>`).join('')}</div>
${paying}
${r[0]?`<div class="answer" aria-live="polite">${r.slice(1).reverse().map((x,i,a)=>`<i class="peek p${a.length-i}" style="${faceStyle(x.c)}"></i>`).join('')}<button class="face front" data-card="${r[0].c.id}" style="${faceStyle(r[0].c)};view-transition-name:${vt(r[0].c.id)}"><span class="top">${tile(r[0].c.bank)}<b>${r[0].c.name}</b></span><span class="why">${r[0].h[0]?big(r[0].h[0]):''}<span>${r[0].h[1]}</span></span></button></div>
${r[1]?`<div class="group others">${r.slice(1).map(x=>`<button class="line" data-card="${x.c.id}">${tile(x.c.bank)}<span>${x.c.name}</span><em>${x.h[0]}</em></button>`).join('')}</div>`:''}`:`<p class="group empty">None of your cards has a listed benefit here.</p>`}</main>${nav('best')}`},
dates:()=>{const l=deadlines(),cal=calHref(),days=[...new Set(l.map(d=>+d.end))];
return `<main><header><h1>Deadlines</h1></header>
${days.map(e=>{const end=new Date(e);return `<section><div class="when"><h2>${end.toLocaleDateString('en-GB',{day:'numeric',month:'long'})}</h2><span class="${daysTo(end)<=7?'soon':''}">${left(end)}</span></div>
<div class="group">${l.filter(d=>+d.end===e).map(d=>{const on=!!S.done[d.id],[a,b]=d.row||[d.title,d.note];return `<button class="line task" role="checkbox" aria-checked="${on}" data-done="${d.id}"><i class="box">${icon('check')}</i><span>${a}<small>${b}</small></span>${tile(CARDS.find(c=>c.id===d.card).bank)}</button>`}).join('')}</div></section>`}).join('')||'<p class="group empty">Nothing due for your cards.</p>'}
${cal?`<a class="primary" href="${cal}" download="cardperks-reminders.ics">Add Reminders to Calendar</a>`:''}</main>${nav('dates')}`}};
// The list under the search field in Add Cards: search results, or your cards and then every bank.
// Your cards are the ones you had when it opened, so ticking a card further down never moves the list under your finger.
// Cards inside an opened bank are indented and leave out the bank's mark, which the row above already shows.
const pickRow=(c,inBank)=>`<button class="line" data-pick="${esc(c.id)}" role="checkbox" aria-checked="${S.picked.includes(c.id)}">${inBank===true?'':tile(c.bank)}<span>${c.name}</span>${icon('check','tick')}</button>`;
function found(){
 const words=ui.q.toLowerCase().split(/\s+/).filter(Boolean);
 if(words.length){
  const hits=CARDS.filter(c=>{const t=(c.name+' '+NAMES[c.bank]).toLowerCase();return words.every(w=>t.includes(w))});
  return hits.length?`<div class="group">${hits.map(pickRow).join('')}</div>`:`<p class="group empty">No cards match “${esc(ui.q.trim())}”. Try the bank’s name.</p>`;
 }
 const of=b=>CARDS.filter(c=>c.bank===b),had=ui.before.map(i=>CARDS.find(c=>c.id===i));
 return (had.length?`<section><div class="when"><h2>Your cards</h2><span>${S.picked.length} added</span></div><div class="group">${had.map(pickRow).join('')}</div></section>`:'')
 +`<section><div class="when"><h2>${had.length?'Add from a bank':'Choose your bank'}</h2></div><div class="group">${Object.keys(BANKS).map(b=>{const open=ui.open.includes(b),n=of(b).filter(c=>S.picked.includes(c.id)).length;
  return `<button class="line bank" data-open="${b}" aria-expanded="${open}">${tile(b)}<span>${NAMES[b]}</span>${n?`<em>${n} added</em>`:''}${icon('next','chev')}</button>${open?`<div class="sub">${of(b).map(c=>pickRow(c,true)).join('')}</div>`:''}`}).join('')}</div></section>
 <p class="note">Card names partly from <a href="https://cardadvisor.in/data" target="_blank" rel="noopener">CardAdvisor</a> (CC BY 4.0).</p>`;
}
let last='';
// Screens in order, so moving to a later one slides forward and an earlier one slides back. Add Cards is a sheet: it slides up and down.
const ORDER={name:0,wallet:2,best:2,dates:2,card:3};
const calm=()=>!!(typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches);
// Finds the control that had focus again after a redraw, so keyboard and VoiceOver users keep their place.
const same=e=>e&&e.id?'#'+e.id:e&&e.dataset&&Object.keys(e.dataset).length?Object.entries(e.dataset).map(([k,v])=>`[data-${k}="${CSS.escape(v)}"]`).join(''):'';
function render(fx){
 const app=document.getElementById('app'),m=app.querySelector('main'),top=m&&last===ui.screen?m.scrollTop:0,was=app.querySelector('.pill')?.getBoundingClientRect(),key=app.contains(document.activeElement)&&same(document.activeElement);
 app.innerHTML=(ui.saveFail?'<p class="err" role="alert">This browser isn’t saving your choices.</p>':'')+V[ui.screen]();
 app.dataset.fx=fx||'';if(fx)app.addEventListener('animationend',()=>{if(app.dataset.fx===fx)app.dataset.fx=''},{once:true});
 app.querySelector('main').scrollTop=top;last=ui.screen;
 if(key)app.querySelector(key)?.focus({preventScroll:true});
 // Slide the tab bar highlight from the old tab to the new one.
 const pill=app.querySelector('.pill'),now=pill?.getBoundingClientRect();
 if(was&&now&&was.left!==now.left&&fx&&pill.animate)pill.animate([{transform:`translateX(${was.left-now.left}px) scaleX(${was.width/now.width})`},{transform:'none'}],{duration:420,easing:'cubic-bezier(.3,1.25,.5,1)'});
}
// fx names what just changed, so only that part animates: a new screen, or a new tab or category.
function draw(fx=''){
 const was=last,root=document.documentElement,moves=was&&fx&&!calm()&&!!root.animate;
 if(moves&&fx==='cat')return swapAnswer();
 if(moves&&was==='wallet'&&ui.screen==='card')return openCard();
 if(moves&&was==='card'&&ui.screen==='wallet')return closeCard();
 if(!fx||calm()||!document.startViewTransition||!was)return render(calm()?'':fx);
 const to=ui.screen,dir=fx!=='screen'?'swap':to==='pick'?'up':was==='pick'?'down':ORDER[to]>ORDER[was]?'fwd':ORDER[to]<ORDER[was]?'back':'tab';
 root.dataset.vt=dir;
 const t=document.startViewTransition(()=>render(fx));
 t.finished.finally(()=>{if(root.dataset.vt===dir)delete root.dataset.vt});
}
// Opens or closes a bank in Add Cards: the list grows or shrinks, and on opening its cards flow in one after another.
function unfold(row){
 const key=same(row),ease='cubic-bezier(.32,.72,0,1)',opening=row.getAttribute('aria-expanded')==='false',turn=(el,a,b)=>el.querySelector('.chev').animate([{transform:a},{transform:b}],{duration:360,easing:ease,fill:'forwards'});
 if(calm()||!row.animate)return draw();
 if(opening){
  draw();
  const now=document.querySelector(key),sub=now.nextElementSibling;
  turn(now,'none','rotate(90deg)');
  sub.animate([{height:'0px'},{height:sub.offsetHeight+'px'}],{duration:420,easing:ease});
  [...sub.children].slice(0,14).forEach((el,i)=>el.animate([{opacity:0,transform:'translateY(-14px)'},{opacity:1,transform:'none'}],{duration:340,delay:40+i*28,easing:ease,fill:'backwards'}));
 }else{
  const sub=row.nextElementSibling;
  row.setAttribute('aria-expanded','false');turn(row,'rotate(90deg)','none');
  // Redraw once closed, unless another tap has already redrawn the list.
  sub.animate([{height:sub.offsetHeight+'px',opacity:1},{height:'0px',opacity:0}],{duration:320,easing:ease,fill:'forwards'}).onfinish=()=>{if(sub.isConnected)draw()};
 }
}
// Opens Add Cards. `before` lets Cancel put the cards back as they were.
function openPick(){Object.assign(ui,{screen:'pick',before:[...S.picked],open:[],q:''})}
function cancelPick(){S.picked=ui.before;ui.screen=S.picked.length?'wallet':'name'}
document.addEventListener('input',e=>{
 if(e.target.id==='q'){ui.q=e.target.value;document.getElementById('found').innerHTML=found()}
 else if(e.target.id==='at'){ui.at[ui.cat]=e.target.value;draw('cat')}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&ui.screen==='pick'){cancelPick();save();draw('screen')}});
document.addEventListener('submit',e=>{e.preventDefault();const v=document.getElementById('who').value.trim();
 let fx='';if(!v){ui.err='Enter your name to continue.'}else{S.name=v;ui.err='';save();if(S.picked.length)ui.screen='wallet';else openPick();fx='screen'}draw(fx)});
document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const d=t.dataset;let fx='';
 if(d.go){if(d.go===ui.screen)return;ui.screen=d.go;fx='screen'}
 else if('add' in d){openPick();fx='screen'}
 else if('cancel' in d){cancelPick();fx='screen'}
 else if(d.open){ui.open=flip(ui.open,d.open);return unfold(t)}
 else if(d.pick){S.picked=flip(S.picked,d.pick)}
 else if(d.card){ui.sel=d.card;ui.back=ui.screen;t.style.viewTransitionName=vt(d.card);ui.tab='rewards';ui.screen='card';fx='screen'}
 else if(d.tab){if(d.tab===ui.tab)return;ui.tab=d.tab;fx='tab'}
 else if(d.cat){if(d.cat===ui.cat)return;ui.cat=d.cat;fx='cat'}
 else if(d.front){S.picked=[...S.picked.filter(x=>x!==d.front),d.front];ui.screen='wallet';fx='screen'}
 else if(d.done){S.done[d.done]=!S.done[d.done]}
 else return;
 save();draw(fx)});
// Coming back to the app refreshes the dates.
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!hold&&ui.screen!=='name'&&ui.screen!=='pick')draw()});
// --- Motion. Each of these redraws first and then animates from where things were, so a tap never waits for an animation.
const EASE='cubic-bezier(.32,.72,0,1)';
const play=(el,frames,ms,more)=>el&&el.animate(frames,{duration:ms,easing:EASE,fill:'backwards',...more});
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
// Opening a card from the stack: it rises into place while the other cards drop away.
function openCard(){
 const app=$('#app'),box=app.getBoundingClientRect(),faces=$$('.stack .face'),at=faces.findIndex(f=>f.dataset.card===ui.sel),from=faces[at].getBoundingClientRect(),fall=innerHeight;
 ui.scroll=$('main').scrollTop;
 const layers=[document.createElement('div'),document.createElement('div')];
 faces.forEach((f,i)=>{const r=f.getBoundingClientRect();if(i===at||r.bottom<0||r.top>innerHeight)return;
  const g=f.cloneNode(true);g.removeAttribute('data-card');g.style.cssText+=`;position:absolute;margin:0;top:${r.top-box.top}px;left:${r.left-box.left}px;width:${r.width}px;height:${r.height}px;view-transition-name:none`;
  layers[i<at?0:1].append(g)});
 render();
 layers.forEach((l,i)=>{l.className='ghosts';l.setAttribute('aria-hidden','true');l.inert=true;if(i)app.append(l);else app.prepend(l);
  [...l.children].forEach((g,k)=>play(g,[{transform:'none'},{transform:`translateY(${fall}px)`}],460,{delay:k*18,fill:'both'}))});
 const face=$('.face.open'),to=face.getBoundingClientRect();
 play(face,[{transform:`translateY(${from.top-to.top}px)`},{transform:'none'}],440);
 $$('main>:not(.face)').forEach(e=>play(e,[{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],300,{delay:160}));
 setTimeout(()=>layers.forEach(l=>l.remove()),800);
}
// Putting it back: the card settles into its place in the stack while the others rise around it.
function closeCard(){
 const from=$('.face.open').getBoundingClientRect();
 render();$('main').scrollTop=ui.scroll||0;
 $$('.stack .face').forEach((f,i)=>{
  if(f.dataset.card!==ui.sel)return play(f,[{transform:`translateY(${innerHeight}px)`},{transform:'none'}],460,{delay:Math.min(i,8)*14});
  const to=f.getBoundingClientRect(),h=to.height;
  play(f,[{transform:`translateY(${from.top-to.top}px)`,height:from.height+'px',marginBottom:h-from.height+'px'},{transform:'none',height:h+'px',marginBottom:'0px'}],440)});
 $$('main>:not(.stack)').forEach(e=>play(e,[{opacity:0},{opacity:1}],300,{delay:120}));
}
// A new answer in Which Card?: the new card slides out from the ones behind and covers the old one.
function swapAnswer(){
 const old=$('.answer .face'),ghost=old&&old.cloneNode(true),was=old&&old.dataset.card,h=old&&old.offsetHeight;
 render();
 const now=$('.answer .face');
 if(ghost&&now&&was!==now.dataset.card){
  ghost.removeAttribute('data-card');ghost.setAttribute('aria-hidden','true');ghost.inert=true;ghost.style.cssText+=`;position:absolute;left:0;bottom:auto;top:${now.offsetTop}px;height:${h}px;view-transition-name:none`;
  now.before(ghost);
  play(ghost,[{transform:'none',opacity:1},{transform:'translateY(14px) scale(.96)',opacity:0}],380,{fill:'both'}).onfinish=()=>ghost.remove();
  play(now,[{transform:'translateY(-28px) scale(.9)'},{transform:'none'}],460);
  $$('.peek').forEach(p=>play(p,[{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}],360,{delay:120}));
 }else play($('.answer .why'),[{opacity:0},{opacity:1}],260);
 play($('.others'),[{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],300,{delay:80});
}
// Moves a card to another place in the stack. The order is the order of S.picked; the last one is in front.
function reorder(id,to){
 const was=new Map($$('.stack .face').map(f=>[f.dataset.card,f.getBoundingClientRect().top]));
 S.picked=S.picked.filter(x=>x!==id);S.picked.splice(to,0,id);S.moved=true;save();render();
 if(!calm())$$('.stack .face').forEach(f=>{const d=was.get(f.dataset.card)-f.getBoundingClientRect().top;if(Math.abs(d)>1)play(f,[{transform:`translateY(${d}px)`},{transform:'none'}],380)});
}
// --- Gestures. In the stack: hold a card (or just drag it with a mouse) to move it. On an open card: pull it down to put it back.
let hold=null,ended=0;
function liftCard(){
 const g=hold;if(!g)return;
 const faces=$$('.stack .face'),i=faces.indexOf(g.el),main=$('main');
 Object.assign(g,{on:true,faces,i,to:i,tops:faces.map(f=>f.offsetTop),scroll:main.scrollTop});
 g.step=i<faces.length-1?g.tops[i+1]-g.tops[i]:i?g.tops[i]-g.tops[i-1]:0;
 g.el.classList.add('lifted');g.el.parentNode.classList.add('sorting');
 try{g.el.setPointerCapture(g.id)}catch(e){}
 if(navigator.vibrate)navigator.vibrate(10);
 const tick=()=>{if(hold!==g)return;
  // Near the top or bottom edge the stack scrolls along.
  const r=main.getBoundingClientRect(),speed=g.y<r.top+70?-7:g.y>r.bottom-120?7:0;if(speed)main.scrollTop+=speed;
  dragTo(g,main);requestAnimationFrame(tick)};
 tick();
}
function dragTo(g,main){
 const dy=g.y-g.y0+main.scrollTop-g.scroll,top=g.tops[g.i]+dy,{i,step,tops,faces}=g;let to=i;
 while(to<faces.length-1&&top>tops[to+1]-step/2)to++;
 while(to>0&&top<tops[to-1]+step/2)to--;
 g.to=to;g.el.style.transform=`translateY(${dy}px) scale(1.03)`;
 faces.forEach((f,k)=>{if(k!==i)f.style.transform=k>i&&k<=to?`translateY(${-step}px)`:k<i&&k>=to?`translateY(${step}px)`:''});
}
document.addEventListener('pointerdown',e=>{
 if(e.button||hold||!e.isPrimary)return;
 const el=e.target.closest('.stack .face,.face.open');if(!el)return;
 hold={el,id:e.pointerId,x0:e.clientX,y0:e.clientY,y:e.clientY,t:e.timeStamp,pull:el.matches('.open')};
 if(!hold.pull&&S.picked.length>1&&e.pointerType!=='mouse')hold.timer=setTimeout(liftCard,320);
});
document.addEventListener('pointermove',e=>{
 const g=hold;if(!g||e.pointerId!==g.id)return;
 const dx=e.clientX-g.x0,dy=e.clientY-g.y0;g.y=e.clientY;
 if(g.pull){
  if(!g.on&&dy>5&&dy>Math.abs(dx)&&$('main').scrollTop<=0){g.on=true;try{g.el.setPointerCapture(g.id)}catch(err){}}
  if(g.on)g.el.style.transform=`translateY(${Math.max(0,dy)}px)`;
 }else if(!g.on&&Math.hypot(dx,dy)>8){
  // Moving before the hold is up means scrolling. A mouse has no such hold.
  if(e.pointerType==='mouse'&&S.picked.length>1)liftCard();else drop();
 }
});
function drop(){if(hold){clearTimeout(hold.timer);hold=null}}
function release(e,cancelled){
 const g=hold;if(!g||e.pointerId!==g.id)return;drop();if(!g.on)return;
 ended=performance.now();
 if(g.pull){
  const dy=g.y-g.y0,fast=dy/Math.max(1,e.timeStamp-g.t)>.5;
  if(!cancelled&&(dy>90||dy>30&&fast)){ui.screen=ui.back;return draw('screen')}
  g.el.style.transform='';if(!calm())play(g.el,[{transform:`translateY(${Math.max(0,dy)}px)`},{transform:'none'}],320);
 }else reorder(g.el.dataset.card,cancelled?g.i:g.to);
}
document.addEventListener('pointerup',e=>release(e));
document.addEventListener('pointercancel',e=>release(e,true));
document.addEventListener('touchmove',e=>{if(hold&&hold.on&&e.cancelable)e.preventDefault()},{passive:false});
document.addEventListener('contextmenu',e=>{if(e.target.closest('.stack'))e.preventDefault()});
// The tap that ends a drag must not also open the card.
document.addEventListener('click',e=>{if(performance.now()-ended<300){e.stopPropagation();e.preventDefault()}},true);
// Keyboard: Alt with the up or down arrow moves the focused card.
document.addEventListener('keydown',e=>{
 const f=e.altKey&&/^Arrow(Up|Down)$/.test(e.key)&&e.target.closest('.stack .face');if(!f)return;
 e.preventDefault();const i=S.picked.indexOf(f.dataset.card),to=i+(e.key==='ArrowUp'?-1:1);if(to>=0&&to<S.picked.length)reorder(f.dataset.card,to)});
draw();
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
