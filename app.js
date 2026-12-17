const LOGO=`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="64" height="64" rx="15" fill="#D3EBD9"/><rect x="18" y="14" width="34" height="23" rx="5" fill="#FAF8F2"/><rect x="11" y="24" width="36" height="26" rx="6" fill="#2F5D45"/><path d="M21 37l6 6 11-12" fill="none" stroke="#FAF8F2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const W='#FFFFFF',K='#14161A';
const BANKS={"Amex": "#006FCF", "AU": "#6B2D8B", "Axis": "#97144D", "BOB": "#C2410C", "Canara": "#0067A8", "CUB": "#1E4E9E", "CSB": "#1B3F8B", "Federal": "#004C8F", "HDFC": "#004C8F", "HSBC": "#DB0011", "ICICI": "#AE282E", "IDBI": "#00755F", "IDFC": "#9C1D26", "IndusInd": "#8B2331", "Kotak": "#C4121A", "PNB": "#A20E37", "RBL": "#21357A", "SBI": "#22409A", "SBM": "#00529B", "slice": "#6E2BC8", "SC": "#0567CE", "Union": "#C8102E", "Unity": "#5A2D82", "Utkarsh": "#0B5394", "YES": "#00518F"};
const NAMES={"Amex": "American Express", "AU": "AU Small Finance Bank", "Axis": "Axis Bank", "BOB": "Bank of Baroda", "Canara": "Canara Bank", "CUB": "City Union Bank", "CSB": "CSB Bank", "Federal": "Federal Bank", "HDFC": "HDFC Bank", "HSBC": "HSBC", "ICICI": "ICICI Bank", "IDBI": "IDBI Bank", "IDFC": "IDFC FIRST Bank", "IndusInd": "IndusInd Bank", "Kotak": "Kotak Mahindra Bank", "PNB": "Punjab National Bank", "RBL": "RBL Bank", "SBI": "SBI Card", "SBM": "SBM Bank India", "slice": "slice", "SC": "Standard Chartered", "Union": "Union Bank of India", "Unity": "Unity Small Finance Bank", "Utkarsh": "Utkarsh Small Finance Bank", "YES": "YES Bank"};
const C=(id,bank,name,color,ink,info)=>({id,bank,name,color:color||BANKS[bank],ink:ink||W,...(info||{})});
const CARDS=[
C('flipkart','Axis','Axis Flipkart',0,0,{line:'7.5% Myntra · 5% Flipkart, Cleartrip',fee:'₹500 + GST a year · waived at ₹3.5 lakh spend',source:['Axis','https://www.axis.bank.in/cards/credit-card/flipkart-axisbank-credit-card'],
 rewards:[['Myntra','7.5%, max ₹4,000 a quarter'],['Flipkart, Cleartrip','5%, max ₹4,000 a quarter each'],['Swiggy, Uber, PVR','4%'],['Other eligible spends','1%']],
 perks:[['Fuel surcharge','1% waived'],['Airport lounge','None']],fees:[['Interest','3.75% a month'],['Cash withdrawal','2.5%, min ₹500'],['Late payment','₹500 to ₹1,300'],['Forex markup','Not confirmed']]}),

C('amazon','ICICI','ICICI Amazon Pay','#FF9900',K,{line:'5% on Amazon with Prime',fee:'Lifetime free',source:['Brief','https://getbrief.cards/cards/amazon-pay-icici'],
 rewards:[['Amazon, with Prime','5%'],['Amazon, without Prime','3%'],['Flights, hotels on Amazon Pay','5% Prime, 3% others'],['Bills, gift cards on Amazon Pay','2%'],['Other eligible spends','1%']],
 perks:[['Airport lounge','None']],fees:[['Forex markup','1.99% + GST'],['Earns nothing on','Fuel, rent, EMI, tax']]}),
C('sapphiro','ICICI','ICICI Sapphiro',0,0,{line:'Lounge, movies and golf, spend-linked',fee:'₹3,500 + GST a year · waived above ₹6 lakh spend',checked:'14 Dec 2026',source:['ICICI','https://www.icici.bank.in/personal-banking/cards/credit-card/sapphiro-card'],
 rewards:[['International spends','4 points per ₹100'],['Domestic spends','2 points per ₹100'],['Utilities, insurance','1 point per ₹100'],['Fuel, rent','No points'],['₹4 lakh in a card year','4,000 bonus points'],['Each further ₹1 lakh','2,000 points, max 20,000 a year'],['Point value','About ₹0.25 (estimate)']],
 perks:[['Domestic lounge','After ₹75,000 last quarter'],['International lounge','2 a year, Priority Pass'],['BookMyShow','Buy 1 get 1, up to ₹500, twice a month'],['Movie condition','₹25,000 last quarter'],['Golf','1 per ₹50,000 last month, max 4'],['Fuel surcharge','1% waived, up to ₹4,000']],
 fees:[['Joining fee','₹6,500 + GST'],['Forex markup','3.5%'],['Interest','3.75% a month'],['Late payment','₹100 to ₹1,300']]}),
C('travelone','HSBC','HSBC TravelOne',0,0,{line:'Lounge visits · 4x points on travel',fee:'₹4,999 + GST a year · waived at ₹8 lakh spend',source:['HSBC','https://www.hsbc.bank.in/credit-cards/products/travelone/'],
 rewards:[['Flights, travel sites, forex','4 points per ₹100'],['Other eligible spends','2 points per ₹100'],['Spend over ₹12 lakh a year','10,000 bonus points'],['Point value','About ₹0.25 to ₹2']],
 perks:[['Domestic lounge','6 a year'],['International lounge','4 a year']],fees:[['Forex markup','3.5%'],['Interest','3.75% a month']]}),
C('rupay','HSBC','HSBC RuPay Cashback',0,0,{line:'10% dining and grocery, capped',fee:'₹499 a year · waived above ₹2 lakh spend',source:['HSBC','https://www.hsbc.bank.in/credit-cards/products/rupay-cashback-credit-card/'],
 rewards:[['Dining, food delivery, grocery','10%'],['Other eligible spends','1%'],['Cashback cap','₹400 a month'],['International, to 31 Jan 2027','5%']],
 perks:[['Domestic lounge','2 a quarter'],['International lounge','2 a year']],fees:[['Forex markup','0% to 31 Jan 2027']]}),

C('amex','Amex','Amex Platinum Travel',0,0,{line:'Milestone points and Taj voucher',fee:'₹5,000 + taxes a year',source:['American Express','https://www.americanexpress.com/in/credit-cards/platinum-travel-credit-card/'],
 rewards:[['Eligible spends','1 point per ₹50'],['₹4 lakh in a year','10,000 points'],['₹7 lakh in a year','₹20,000 Taj e-gift card'],['No points on','Fuel, insurance, utilities']],
 perks:[['Domestic lounge','2 a quarter'],['To qualify','₹1 lakh last quarter']],fees:[['Annual fee waiver','None listed'],['HPCL fuel under ₹5,000','No fee'],['Forex markup','Not confirmed']]}),

C('scapia','Federal','Scapia Federal','#5B3FD1',W,{line:'Zero forex · coins on spends',fee:'Lifetime free',source:['Monzy, not the bank','https://monzy.co/cards/scapia-credit-card'],
 rewards:[['Visa spends','10% coins (about 2%)'],['RuPay spends','5% coins (about 1%)'],['Scapia app travel','20% coins (about 4%)'],['Coin value','5 coins = ₹1']],
 perks:[['Domestic lounge','Spend-linked'],['To qualify','₹20,000 last month']],fees:[['Forex markup','Zero']]}),

];
const LIST={"Amex": "American Express Centurion Card|American Express Gold Card|American Express Membership Rewards|American Express Platinum Card|American Express Platinum Reserve|American Express SmartEarn", "AU": "AU Altura|AU Altura Plus|AU Ananta|AU CA|AU CS|AU InstaPay|ixigo AU|AU Kosmo|AU Laksya|AU LIT|AU NOMO|Paytm AU|AU Prathama|AU SPONT|AU Tejas|AU Traverse|AU Bank Vetta|AU Bank Xcite|AU Xcite Ace|AU Xcite Ultra|AU Zenith|AU Zenith Plus|CheQ AU", "Axis": "Axis Bank ACE|Axis Bank Airtel|Axis Bank Atlas|Axis Bank Burgundy Private|Axis Bank Cashback|Fibe Axis Bank|Flipkart Axis Bank Super Elite|Axis Bank Freecharge|Axis Bank Freecharge Plus|Google Pay Flex Axis Bank|Axis Bank Horizon|IndianOil Axis Bank|IndianOil Axis Bank Premium|IndiGo Axis Bank|IndiGo Axis Bank Premium|LIC Axis Bank Signature|Axis Bank Magnus|Miles & More Axis Bank World|Miles & More Axis Bank World Select|Axis Bank MyZone|Axis Bank Neo|Axis Bank Olympus|Axis Bank Primus|Axis Bank Privilege|Axis Bank Reserve|Axis Bank Rewards|Samsung Axis Bank Infinite|Samsung Axis Bank Signature|Axis Bank Select|Axis Bank Shoppers Stop|SpiceJet Axis Bank Voyage|SpiceJet Axis Bank Voyage Black|Axis Bank SUPERMONEY RuPay", "BOB": "BOBCARD Cashback|CMA One BOBCARD|BOBCARD Easy|Bank of Baroda Eterna|BOBCARD Etihad Guest|BOBCARD Etihad Guest Premium|HPCL ENERGIE BOBCARD|ICAI Exclusive BOBCARD|ICSI Diamond BOBCARD|IRCTC BOBCARD RuPay|Bank of Baroda Premier|BOBCARD Prime|BOBCARD Select|Snapdeal BOBCARD|Bank of Baroda Tiara|OneCard|BOBCARD Uni GoldX", "Canara": "Canara RuPay Select|Canara RuPay Platinum|Canara RuPay Classic|Canara Mastercard World|Canara Mastercard Platinum|Canara Mastercard Gold|Canara Mastercard Standard|Canara Visa Signature|Canara Visa Platinum|Canara Visa Gold|Canara Visa Classic", "CUB": "CUB SalarySe Level Up", "CSB": "Jupiter Edge+ CSB Bank RuPay", "Federal": "Federal Bank Celesta|Federal Bank Imperio|Federal Bank Signet", "HDFC": "HDFC Diners Club Black Metal Edition|HDFC Bank Diners Club Privilege|HDFC Bank Freedom|IndianOil HDFC Bank|HDFC Bank Infinia Metal|IRCTC HDFC Bank|Marriott Bonvoy HDFC Bank|HDFC Millennia|HDFC MoneyBack+|PhonePe HDFC Bank Ultimo|PhonePe HDFC Bank Uno|HDFC PIXEL Go|HDFC PIXEL Play|HDFC Regalia Gold|Shoppers Stop HDFC Bank|Shoppers Stop Black HDFC Bank|Swiggy HDFC Bank|Swiggy BLCK HDFC Bank|Swiggy Ornge HDFC Bank|Tata Neu Infinity HDFC Bank|Tata Neu Plus HDFC Bank|HDFC Bank UPI RuPay", "HSBC": "HSBC Live+|HSBC Visa Platinum|HSBC Premier World Mastercard|HSBC RuPay Platinum|HSBC Taj", "ICICI": "Adani One ICICI Bank Platinum|Adani One ICICI Bank Signature|ICICI Bank Coral|ICICI Bank Emeralde (Metal)|ICICI Bank Emeralde Private Metal|Emirates Skywards ICICI Bank Emeralde|Emirates Skywards ICICI Bank Rubyx|Emirates Skywards ICICI Bank Sapphiro|ICICI Bank Expressions|ICICI Bank HPCL Coral|ICICI HPCL Super Saver|MakeMyTrip ICICI Bank|ICICI Bank Platinum Chip|ICICI Bank Rubyx|Times Black ICICI Bank", "IDBI": "IDBI Royale Signature|IDBI Aspire Platinum|IDBI Imperium Platinum|IDBI Winnings", "IDFC": "IDFC FIRST Ashva|IDFC FIRST Diamond Reserve|IDFC FIRST Digital RuPay|IDFC FIRST EA₹N|IDFC FIRST Classic|IDFC FIRST Private|IDFC FIRST Wealth|IDFC FIRST Gaj|IDFC FIRST Hello Cashback|IDFC FIRST HPCL Power+|IndiGo IDFC FIRST|LIC Classic|LIC Select|IDFC FIRST Mayura|IDFC FIRST Millennia|IDFC FIRST Power|IDFC FIRST Select|IDFC FIRST SWYP|IDFC FIRST WOW!|IDFC FIRST WOW! Black", "IndusInd": "CRED Sovereign|IndusInd Bank Avios Visa Infinite|IndusInd Bank Celesta|CRED IndusInd Bank RuPay|IndusInd Bank Crest|IndusInd Bank EazyDiner Signature|EazyDiner IndusInd Bank Platinum|IndusInd Bank ePay Amex|IndusInd Bank Indulge|IndusInd Bank Jio-bp Mobility+|IndusInd Bank Legend|IndusInd Bank Nexxt|IndusInd Bank Pinnacle|IndusInd Bank Pioneer Heritage|IndusInd Bank Pioneer Legacy|IndusInd Bank Pioneer Private|IndusInd Bank Platinum|IndusInd Bank Platinum Aura Edge|IndusInd Bank Platinum RuPay|IndusInd Bank Samman|IndusInd Bank Indus Solitaire|IndusInd Bank Tiger", "Kotak": "Kotak 811 #DreamDifferent|Kotak Air|Kotak Air+ Prime|Kotak Cashback+ Prime|IndianOil Kotak|IndiGo Kotak|IndiGo Kotak Premium|Kotak League Platinum|PVR INOX Kotak|Kotak Solitaire|Kotak UPI RuPay|Kotak White|Kotak White Reserve|Kotak Zen Signature", "PNB": "PNB RuPay Platinum|PNB RuPay Select|PNB RuPay Millennial|PNB Rakshak RuPay Platinum|PNB Rakshak RuPay Select|PNB Visa Classic|PNB Visa Gold|PNB Visa Platinum|PNB Visa Signature|PNB Wave & Pay|PNB Bliss|PNB Salary RuPay Platinum|PNB Salary RuPay Select|PNB RuPay Metal Luxura|PNB Visa Metal Luxura|PNB Patanjali RuPay Select|PNB Patanjali RuPay Platinum|PNB EMT RuPay", "RBL": "RBL Bank Apex|RBL Bank BankBazaar SaveMax|RBL Bank BankBazaar SaveMax Pro|RBL Bank Binge|RBL Bank Blockbuster|RBL Bank Cookies|RBL Bank DMI Finance|RBL Bank Icon|RBL Bank IndianOil|RBL Bank IndianOil XTRA|RBL Bank IRCTC|RBL Bank Lumière|RBL Bank Nova|RBL Bank Paisabazaar Duet|RBL Bank Paisabazaar Duet Plus|RBL Bank Patanjali Swarn|RBL Bank Patanjali Vishisht|RBL Bank Platinum Maxima Plus|RBL Bank Play|RBL Bank SalarySe UP|RBL Bank ShopRite|RBL Bank TVS|RBL Bank TVS Gold|RBL Bank World Safari|RBL Bank World Safari Lite", "SBI": "Apollo SBI Card|Apollo SBI Card SELECT|SBI Card AURUM|BPCL SBI Card|BPCL SBI Card Octane|SBI Cashback|Doctor’s SBI Card|Doctor’s SBI Card (with IMA)|SBI Card ELITE|ETERNAL SBI Card|Flipkart SBI Card|IndiGo SBI Card|IndiGo SBI Card ELITE|IRCTC SBI Platinum Card|IRCTC SBI Card Premier|KrisFlyer SBI Card|KrisFlyer SBI Card Apex|Landmark Rewards SBI Card|Landmark Rewards SBI Card PRIME|Landmark Rewards SBI Card SELECT|SBI Card MILES|SBI Card Miles Elite|SBI Card MILES PRIME|Paytm SBI Card|Paytm SBI Card SELECT|PhonePe SBI Card PURPLE|PhonePe SBI Card SELECT BLACK|SBI Card PRIME|SBI Card PULSE|Reliance SBI Card|Reliance SBI Card PRIME|Shaurya SBI Card|Shaurya Select SBI Card|SBI SimplyCLICK|SBI SimplySAVE|Tata Card|Tata Neu Infinity SBI Card|Tata Neu Plus SBI Card|Tata Card SELECT|Titan SBI Card|SBI Card Unnati", "SBM": "SBM ZET", "slice": "slice UPI", "SC": "Standard Chartered Beyond|Standard Chartered DigiSmart|Standard Chartered EaseMyTrip|Standard Chartered Manhattan Platinum|Standard Chartered Platinum Rewards|Standard Chartered Priority Visa Infinite|Standard Chartered Rewards|Standard Chartered Smart|Standard Chartered Super Value Titanium|Standard Chartered Ultimate", "Union": "Union Bank Usecure|Union Bank Classic|Union Bank Gold|Union Bank RuPay Select|Union Bank RuPay Platinum|Union Bank Signature", "Unity": "Unity Bank BharatPe|Roarbank RuPay", "Utkarsh": "super.money superCard", "YES": "Kiwi RuPay|YES Bank POP-CLUB|YES Bank Ace|YES Bank Elite+|YES Bank Essence|YES Bank RESERV (was First Exclusive)|YES Bank Marquee|YES Private|YES Private Prime|YES Bank Select|YES Bank Wellness Plus|YES Bank Zagg"};
const ALIAS={"Axis Bank Atlas": "atlas", "Axis Bank ACE": "ace", "ICICI Bank Coral": "coral", "HSBC Live+": "live", "American Express Membership Rewards": "amexmr", "American Express SmartEarn": "smartearn", "HDFC Millennia": "millennia", "HDFC Regalia Gold": "regalia", "SBI Cashback": "sbicash", "SBI SimplyCLICK": "click"};
for(const [b,l] of Object.entries(LIST))for(const n of l.split('|'))CARDS.push(C(ALIAS[n]||(b+'-'+n).toLowerCase().replace(/[^a-z0-9+₹]+/g,'-'),b,n));
CARDS.sort((a,b)=>!!b.rewards-!!a.rewards||a.name.localeCompare(b.name));
const CHECKED='13 Dec 2026';
// Best card per spend: ranked [card, reason, last valid day]
const SC=['scapia','About 2% in coins on Visa, spent on travel.'],AZ1=['amazon','1% cashback.'],FK1=['flipkart','1% cashback.'],RP1=['rupay','1% cashback.'];
const SP=['sapphiro','2 points per ₹100, about 0.5%.'];
const SPEND={
Amazon:['#FF9900',K,[['amazon','5% with Prime, 3% without.'],SC,FK1,RP1,SP]],
Flipkart:['#1F6AE0',W,[['flipkart','5% cashback, up to ₹4,000 a quarter.'],SC,AZ1,RP1,SP]],
Myntra:['#FF3F6C',K,[['flipkart','7.5% cashback, up to ₹4,000 a quarter.'],SC,AZ1,RP1,SP]],
Dining:['#DB0011',W,[['rupay','10% back, up to ₹400 a month, shared with grocery.'],['flipkart','4% on Swiggy, 1% elsewhere.'],SC,AZ1,SP]],
Grocery:['#DB0011',W,[['rupay','10% back, up to ₹400 a month, shared with dining.'],SC,AZ1,FK1,SP]],
Flights:['#FF6B2C',K,[['flipkart','5% on Cleartrip. Compare fares first.'],['amazon','5% on Amazon Pay with Prime, 3% without.'],['scapia','About 4% in coins when booked in the Scapia app.'],['travelone','4 points per ₹100.'],RP1,SP]],
Uber:['#000000',W,[['flipkart','4% cashback.'],SC,AZ1,RP1,SP]],
Abroad:['#DB0011',W,[['rupay','0% forex and 5% back, where RuPay is accepted.','2027-01-31'],['scapia','Zero forex markup.'],['amazon','1.99% forex markup and no cashback.'],['travelone','4 points per ₹100, 3.5% forex markup.'],['sapphiro','4 points per ₹100, 3.5% forex markup.']]],
Other:['#5B3FD1',W,[SC,AZ1,FK1,RP1,['travelone','2 points per ₹100.'],['sapphiro','2 points per ₹100, about 0.5%.'],['amex','1 point per ₹50.']]],
Movies:['#1E3329',W,[['sapphiro','BookMyShow buy 1 get 1, up to ₹500 off, twice a month. Needs ₹25,000 spend last quarter.'],['flipkart','4% at PVR.']]]};

const KEY='cardperks-v1';
let S={name:'',banks:[],picked:[],done:{}};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
let ui={screen:S.name&&S.picked.length?'wallet':S.name?'pick':'name',open:'',sel:null,tab:'rewards',cat:'Dining',err:''};
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));ui.saveFail=false}catch(e){ui.saveFail=true}}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mine=()=>CARDS.filter(c=>S.picked.includes(c.id));
const flip=(a,x)=>a.includes(x)?a.filter(v=>v!==x):[...a,x];
const paint=(c,on)=>on?`style="background:${c.color};border-color:${c.color};color:${c.ink}"`:'';
const ymd=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const nice=d=>d.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});
const daysTo=d=>{const n=new Date();return Math.round((d-new Date(n.getFullYear(),n.getMonth(),n.getDate()))/864e5)};
// Deadlines for the picked cards. every: spend window that resets ('month' or 'quarter'); else a fixed end date.
// remind: days before a fixed end date that the calendar alert lands. Spend windows remind on the 24th.
const DUE=[
 {card:'amex',every:'quarter',title:'Spend ₹1 lakh on Amex',note:'This quarter’s spend unlocks lounge visits next quarter',cal:'Check Amex spend: ₹1 lakh by quarter end',lounge:true},
 {card:'sapphiro',every:'quarter',title:'Spend ₹75,000 on Sapphiro',note:'This quarter’s spend unlocks domestic lounge access next quarter',cal:'Check Sapphiro spend: ₹75,000 by quarter end',lounge:true},
 {card:'scapia',every:'month',title:'Spend ₹20,000 on Scapia',note:'This month’s spend unlocks lounge access next month',cal:'Check Scapia spend: ₹20,000 by month end',lounge:true},
 {card:'rupay',id:'rupayoffers',end:'2026-12-31',remind:2,title:'HSBC RuPay Paytm and Cleartrip offers',note:'Offers end',cal:'HSBC RuPay Paytm and Cleartrip offers end 31 Dec'},
 {card:'rupay',id:'rupayfx',end:'2027-01-31',remind:7,title:'HSBC 0% forex on RuPay card',note:'Offer ends',cal:'HSBC RuPay 0% forex ends 31 Jan'}];
const windowEnd=(every,n)=>{const m=n.getMonth(),q=every==='quarter'?3:1;return new Date(n.getFullYear(),Math.floor(m/q)*q+q,0)};
const mineDue=()=>DUE.filter(d=>S.picked.includes(d.card));
function deadlines(){
 const n=new Date();
 return mineDue().map(d=>{const end=d.every?windowEnd(d.every,n):new Date(d.end+'T00:00');return {...d,id:d.id||d.card+ymd(end),end}})
  .filter(d=>daysTo(d.end)>=0).sort((a,b)=>a.end-b.end);
}
// A calendar file of reminders for the picked cards only.
function ics(){
 const n=new Date(),today=new Date(n.getFullYear(),n.getMonth(),n.getDate()),add=(d,k)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+k);
 const day=d=>ymd(d).replace(/-/g,''),txt=s=>s.replace(/[\\;,]/g,c=>'\\'+c).replace(/\n/g,'\\n');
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
   const end=new Date(d.end+'T00:00');if(end<today)continue;
   start=add(end,-d.remind);if(start<today)start=today;
  }
  ev.push(['BEGIN:VEVENT',`UID:${d.id||d.card}@cardperks`,`DTSTAMP:${stamp}`,`DTSTART;VALUE=DATE:${day(start)}`,`DTEND;VALUE=DATE:${day(add(start,1))}`,
   `SUMMARY:${txt(d.cal)}`,`DESCRIPTION:${txt(d.note+'.')}`,rule,'BEGIN:VALARM','ACTION:DISPLAY',`DESCRIPTION:${txt(d.cal)}`,'TRIGGER:PT10H','END:VALARM','END:VEVENT'].filter(Boolean));
 }
 if(!ev.length)return '';
 return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//cardperks//EN','CALSCALE:GREGORIAN','METHOD:PUBLISH',...ev.flat(),'END:VCALENDAR'].map(fold).join('\r\n')+'\r\n';
}
const calHref=()=>{const c=ics();return c&&'data:text/calendar;charset=utf-8,'+encodeURIComponent(c)};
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
<div class="sheet"><dl>${c[ui.tab].map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl><p class="mute">Checked ${c.checked||CHECKED}. <a href="${c.source[1]}" target="_blank" rel="noopener">Source: ${c.source[0]}</a></p></div>`
:`<p class="mute">Check the bank’s website for this card. It is left out of “Which card?” until its details are added.</p>`}</main>${nav('wallet')}`},
best:()=>{const [col,ink,list]=SPEND[ui.cat],today=ymd(new Date());
const r=list.filter(x=>S.picked.includes(x[0])&&(!x[2]||today<=x[2])).map(x=>({c:CARDS.find(c=>c.id===x[0]),why:x[1]+(x[2]?` Until ${nice(new Date(x[2]+'T00:00'))}.`:'')}));
return `<header><h1>What are you paying for?</h1></header><main><div class="grid">${Object.entries(SPEND).map(([k,v])=>`<button class="chip" data-cat="${k}" aria-pressed="${ui.cat===k}" ${paint({color:v[0],ink:v[1]},ui.cat===k)}>${k}</button>`).join('')}</div>
${r[0]?`<div class="hero" style="background:${r[0].c.color};color:${r[0].c.ink}"><p>Use this card</p><h2>${r[0].c.name}</h2><p>${r[0].why}</p></div>`:`<div class="sheet"><p>None of your cards has a listed benefit here.</p></div>`}
${r[1]?`<div class="sheet"><p class="mute">Next best</p><p><b>${r[1].c.name}.</b> ${r[1].why}</p></div>`:''}</main>${nav('best')}`},
dates:()=>{const l=deadlines(),cal=calHref();return `<header><h1>Deadlines</h1><p class="mute">What to do, and by when</p></header><main>
${l.map(d=>{const c=CARDS.find(x=>x.id===d.card),on=!!S.done[d.id];return `<div class="due" ${paint(c,on)}><span><b>${d.title}</b><small>${d.note}. ${nice(d.end)}, ${daysTo(d.end)} days left.</small></span><button data-done="${d.id}" aria-pressed="${on}">${on?'Done ✓':'Mark done'}</button></div>`}).join('')||'<p>Nothing due for your cards.</p>'}
${cal?`<a class="primary" href="${cal}" download="cardperks-reminders.ics">Add reminders to Calendar</a>`:''}</main>${nav('dates')}`}};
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
