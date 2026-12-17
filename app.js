const LOGO=`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="64" height="64" rx="15" fill="#D3EBD9"/><rect x="18" y="14" width="34" height="23" rx="5" fill="#FAF8F2"/><rect x="11" y="24" width="36" height="26" rx="6" fill="#2F5D45"/><path d="M21 37l6 6 11-12" fill="none" stroke="#FAF8F2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
for(const [b,l] of Object.entries(LIST))for(const n of l.split('|'))CARDS.push(C(ALIAS[n]||(b+'-'+n).toLowerCase().replace(/[^a-z0-9+₹]+/g,'-'),b,n));
CARDS.sort((a,b)=>!!b.rewards-!!a.rewards||a.name.localeCompare(b.name));
const KEY='cardperks-v1';
let S={name:'',banks:[],picked:[],done:{}};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
let ui={screen:S.name&&S.picked.length?'wallet':S.name?'pick':'name',open:'',sel:null,tab:'rewards',cat:'Dining',err:''};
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
function deadlines(){
 const n=new Date(),y=n.getFullYear(),m=n.getMonth(),q=Math.floor(m/3),out=[],has=i=>S.picked.includes(i);
 if(has('amex')){const e=new Date(y,q*3+3,0);out.push({id:'amex'+ymd(e),card:'amex',title:'Spend ₹1 lakh on Amex',note:'This quarter’s spend unlocks lounge visits next quarter',end:e,lounge:true})}
 if(has('sapphiro')){const e=new Date(y,q*3+3,0);out.push({id:'sapphiro'+ymd(e),card:'sapphiro',title:'Spend ₹75,000 on Sapphiro',note:'This quarter’s spend unlocks domestic lounge access next quarter',end:e,lounge:true})}
 if(has('scapia')){const e=new Date(y,m+1,0);out.push({id:'scapia'+ymd(e),card:'scapia',title:'Spend ₹20,000 on Scapia',note:'This month’s spend unlocks lounge access next month',end:e,lounge:true})}
 for(const o of OFFERS)if(has(o.card)&&live(o))out.push({...o,end:day(o.until)});
 return out.filter(d=>daysTo(d.end)>=0).sort((a,b)=>a.end-b.end);
}
const nav=on=>`<nav>${[['wallet','Wallet'],['best','Which card?'],['dates','Deadlines']].map(([k,t])=>`<button data-go="${k}" ${k===on?'aria-current="page"':''}>${t}</button>`).join('')}</nav>`;
const rowBtn=c=>`<button class="card" data-card="${c.id}"><i style="background:${c.color}"></i><span><b>${c.name}</b><small>${c.line||'Benefits not added yet'}</small></span><em aria-hidden="true">›</em></button>`;
const V={
name:()=>`<main class="welcome">${LOGO}<h1>Welcome to cardperks</h1><p class="mute">See every perk on every card you own.</p>
<form id="f"><label for="uname">What’s your name?</label><input id="uname" autocomplete="given-name" maxlength="30" value="${esc(S.name)}"><p class="err" role="alert">${ui.err}</p><button class="primary">Continue</button></form></main>`,
pick:()=>{const n=mine().length;return `<header><button class="link" data-go="name">‹ Back</button><h1>Choose your banks</h1><p class="mute">Then pick your cards from each list.</p></header>
<main><label for="addbank"><b>Add a bank</b></label><select id="addbank"><option value="">Select a bank</option>${Object.keys(BANKS).filter(b=>!S.banks.includes(b)).map(b=>`<option value="${b}">${NAMES[b]}</option>`).join('')}</select>
${S.banks.filter(b=>BANKS[b]).map(b=>{const o=ui.open===b,all=CARDS.filter(c=>c.bank===b),sub=all.filter(c=>S.picked.includes(c.id)).map(c=>c.name);
return `<div class="bankrow"><button class="drop" data-open="${b}" aria-expanded="${o}" style="border-left-color:${BANKS[b]}"><span><b>${NAMES[b]}</b><small>${sub.join(', ')||'Select cards'}</small></span><em>${o?'▲':'▼'}</em></button><button class="x" data-bank="${b}" aria-label="Remove ${NAMES[b]}">×</button></div>
${o?`<div class="options">${all.length>8?`<input id="q" type="search" placeholder="Search ${all.length} cards" aria-label="Search cards" value="${esc(ui.q||'')}">`:''}${all.map(c=>{const on=S.picked.includes(c.id);return `<button class="opt" data-pick="${c.id}" aria-pressed="${on}" ${paint(c,on)}><span>${c.name}${c.rewards?'<small>Benefits included</small>':''}</span><span>${on?'✓':''}</span></button>`}).join('')}</div>`:''}`}).join('')}
<p class="mute credit">Card names partly from <a href="https://cardadvisor.in/data" target="_blank" rel="noopener">CardAdvisor</a> (CC BY 4.0).</p></main>
<footer><button class="primary" data-go="wallet" ${n?'':'disabled'}>${n?`Show my ${n} card${n>1?'s':''}`:'Select at least one card'}</button></footer>`},
wallet:()=>{const l=deadlines().filter(d=>d.lounge&&!S.done[d.id]);return `<header class="bar">${LOGO}<div><p class="mute">Hi, ${esc(S.name)}</p><h1>My cards</h1></div><button class="round" data-go="pick" aria-label="Add or remove cards">+</button></header>
<main>${l.length?`<button class="banner" data-go="dates"><b>${daysTo(l[0].end)} days left to unlock lounge access</b><br>${l.map(d=>d.title).join(' · ')} ›</button>`:''}${mine().map(rowBtn).join('')}</main>${nav('wallet')}`},
card:()=>{const c=CARDS.find(x=>x.id===ui.sel);return `<header><button class="link" data-go="wallet">‹ My cards</button></header><main>
<div class="hero" style="background:${c.color};color:${c.ink}"><h1>${c.name}</h1><p>${c.fee||'Benefits not added yet'}</p></div>
${c.rewards?`<div class="grid">${[['rewards','Rewards'],['perks','Perks'],['fees','Charges']].map(([k,t])=>`<button class="chip" data-tab="${k}" aria-pressed="${ui.tab===k}" ${paint(c,ui.tab===k)}>${t}</button>`).join('')}</div>
<div class="sheet"><dl>${c[ui.tab].filter(x=>live(x[2])).map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl><p class="mute">Checked ${c.checked||CHECKED}. <a href="${c.source[1]}" target="_blank" rel="noopener">Source: ${c.source[0]}</a></p></div>`
:`<p class="mute">Check the bank’s website for this card. It is left out of “Which card?” until its details are added.</p>`}</main>${nav('wallet')}`},
best:()=>{const [col,ink,list]=SPEND[ui.cat];
const r=list.filter(x=>S.picked.includes(x[0])&&live(x[2])).map(x=>({c:CARDS.find(c=>c.id===x[0]),why:x[1]+(x[2]&&x[2].until?` Until ${nice(day(x[2].until))}.`:'')}));
return `<header><h1>What are you paying for?</h1></header><main><div class="grid">${Object.entries(SPEND).map(([k,v])=>`<button class="chip" data-cat="${k}" aria-pressed="${ui.cat===k}" ${paint({color:v[0],ink:v[1]},ui.cat===k)}>${k}</button>`).join('')}</div>
${r[0]?`<div class="hero" style="background:${r[0].c.color};color:${r[0].c.ink}"><p>Use this card</p><h2>${r[0].c.name}</h2><p>${r[0].why}</p></div>`:`<div class="sheet"><p>None of your cards has a listed benefit here.</p></div>`}
${r[1]?`<div class="sheet"><p class="mute">Next best</p><p><b>${r[1].c.name}.</b> ${r[1].why}</p></div>`:''}</main>${nav('best')}`},
dates:()=>{const l=deadlines();return `<header><h1>Deadlines</h1><p class="mute">What to do, and by when</p></header><main>
${l.map(d=>{const c=CARDS.find(x=>x.id===d.card),on=!!S.done[d.id];return `<div class="due" ${paint(c,on)}><span><b>${d.title}</b><small>${d.note}. ${nice(d.end)}, ${daysTo(d.end)} days left.</small></span><button data-done="${d.id}" aria-pressed="${on}">${on?'Done ✓':'Mark done'}</button></div>`}).join('')||'<p>Nothing due for your cards.</p>'}
<a class="primary" href="reminders.ics">Add reminders to Calendar</a></main>${nav('dates')}`}};
let last='';
function filter(){const q=(ui.q||'').toLowerCase();document.querySelectorAll('.opt').forEach(o=>o.hidden=!o.textContent.toLowerCase().includes(q))}
function draw(){
 const app=document.getElementById('app'),m=app.querySelector('main'),top=m&&last===ui.screen?m.scrollTop:0;
 app.innerHTML=(ui.saveFail?'<p class="err">This browser isn’t saving your choices.</p>':'')+V[ui.screen]();
 if(document.getElementById('q'))filter();app.querySelector('main').scrollTop=top;last=ui.screen;
}
document.addEventListener('input',e=>{if(e.target.id==='q'){ui.q=e.target.value;filter()}});
document.addEventListener('change',e=>{if(e.target.id==='addbank'&&e.target.value){S.banks.push(e.target.value);ui.open=e.target.value;ui.q='';save();draw()}});
document.addEventListener('submit',e=>{e.preventDefault();const v=document.getElementById('uname').value.trim();
 if(!v){ui.err='Enter your name to continue.'}else{S.name=v;ui.err='';save();ui.screen=S.picked.length?'wallet':'pick'}draw()});
document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const d=t.dataset;
 if(d.go){ui.screen=d.go}
 else if(d.bank){const on=S.banks.includes(d.bank);S.banks=flip(S.banks,d.bank);if(on)S.picked=S.picked.filter(i=>CARDS.find(c=>c.id===i).bank!==d.bank);ui.open=on?'':d.bank}
 else if(d.open){ui.open=ui.open===d.open?'':d.open;ui.q=''}
 else if(d.pick){S.picked=flip(S.picked,d.pick)}
 else if(d.card){ui.sel=d.card;ui.tab='rewards';ui.screen='card'}
 else if(d.tab){ui.tab=d.tab}
 else if(d.cat){ui.cat=d.cat}
 else if(d.done){S.done[d.done]=!S.done[d.done]}
 else return;
 save();draw()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&ui.screen!=='name')draw()});
draw();
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
