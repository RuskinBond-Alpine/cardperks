// Ranks the CardAdvisor cards (cards-more.js) in "Which card?", next to the hand-written picks in data.js SPEND.
// app.js calls rankMore(CARDS) once the card list is built.
//
// Each card from cards-more.js carries earn rows: [category, % back, reward type, monthly cap in ₹, merchants, short label].
// The % is CardAdvisor's estimate of cash value, so cashback, points and miles compare directly.
// For each category (or merchant in a "Where?" dropdown) a card scores its best matching row:
//  - a row with no merchants counts if its category is listed in `cats` below;
//  - a row with merchants counts if its merchant text matches `re` (text after "excludes", "except" or "not" is ignored);
//  - otherwise the card's base rate (DEFAULT) applies.
// Foreign Travel scores what you get back on international spends minus the forex markup with 18% GST.
// Cards that earn nothing in a category are left out of it, and cards with no earn rows at all are left out abroad too.
const AGG=/travel aggregators/,CAB=/(^|, )(local )?cabs\b|taxis|local commute/;
const MATCH={
 Amazon:{cats:['ONLINE_SHOPPING'],re:/\bamazon\b(?! fresh| now)/},
 Flipkart:{cats:['ONLINE_SHOPPING'],re:/flipkart/},
 Myntra:{cats:['ONLINE_SHOPPING'],re:/myntra/},
 Dining:{
  Swiggy:{cats:['DINING'],re:/swiggy|online food/},
  Zomato:{cats:['DINING'],re:/zomato|online food/},
  'Restaurant, paying at the table':{cats:['DINING'],re:/restaurant dining|dining merchants|weekend dining|eazydiner|dineout/}},
 Grocery:{
  Blinkit:{cats:['GROCERY'],re:/blinkit/},
  Zepto:{cats:['GROCERY'],re:/zepto/},
  'Swiggy Instamart':{cats:['GROCERY'],re:/instamart/},
  BigBasket:{cats:['GROCERY'],re:/bigbasket/},
  'Amazon Fresh':{cats:['GROCERY'],re:/\bamazon\b/},
  'Local store':{cats:['GROCERY'],re:/^all grocery|^grocery, supermarket/}},
 Flights:{
  Cleartrip:{cats:['TRAVEL'],re:/cleartrip|travel aggregators/},
  MakeMyTrip:{cats:['TRAVEL'],re:/makemytrip(?! hotels)|travel aggregators/},
  Goibibo:{cats:['TRAVEL'],re:/goibibo|travel aggregators/},
  'Amazon Pay':{cats:['TRAVEL'],re:/amazon pay/},
  'Scapia app':{cats:['TRAVEL'],re:/scapia app/},
  'Airline website':{cats:['TRAVEL'],re:/airline|indigo|spicejet|etihad|british airways|qatar|air india/}},
 Cabs:{
  Uber:{cats:[],re:new RegExp('uber|'+CAB.source)},
  Ola:{cats:[],re:new RegExp('\\bola\\b|'+CAB.source)},
  Rapido:{cats:[],re:new RegExp('rapido|'+CAB.source)}},
 Shopping:{cats:[],re:null},
 Movies:{
  BookMyShow:{cats:[],re:/bookmyshow/},
  'PVR INOX':{cats:[],re:/\bpvr\b/},
  District:{cats:[],re:/district/}}};
const EARN_CAT={ONLINE_SHOPPING:'online shopping',TRAVEL:'travel',DINING:'dining',GROCERY:'grocery',INTERNATIONAL:'international spends',DEFAULT:'all spends'};
const earnKind=t=>({CASHBACK:'cashback',AIRLINE_MILES:'in miles',HOTEL_POINTS:'in hotel points'})[t]||'in points';
const rupees=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const plain=n=>+(+n).toFixed(2);
// Text after an exclusion names merchants that do NOT earn the rate.
const scope=m=>m.toLowerCase().split(/\b(?:excludes?|except|not)\b/)[0];
// A long merchant list is cut to "A, B, C and more"; if that hides the merchant asked about, name it instead.
function earnWhy(r,slot){
 const [cat,pct,type,cap,m,label]=r,l=label||m;
 const where=!m?EARN_CAT[cat]||cat.toLowerCase():/ and more$/.test(l)&&!l.toLowerCase().includes(slot.toLowerCase())?`${slot}, among other merchants`:l;
 return `${type==='CASHBACK'?'':'About '}${plain(pct)}% ${earnKind(type)} on ${where}${cap?`, up to ${rupees(cap)} a month`:''}. CardAdvisor estimate.`;
}
function bestEarn(c,rule){
 let best=null;
 for(const r of c.earn){
  const [cat,pct,,,m]=r;
  if(!(pct>0))continue;
  const ok=m?rule.re&&rule.re.test(scope(m)):cat==='DEFAULT'||rule.cats.includes(cat);
  if(ok&&(!best||pct>best[1]))best=r;
 }
 return best;
}
function abroad(c){
 const base=c.earn.find(r=>r[0]==='DEFAULT'&&!r[4]),intl=c.earn.find(r=>r[0]==='INTERNATIONAL'&&!r[4]),r=intl||base,back=r?r[1]:0;
 const fx=c.forex,cost=fx==null?3.5*1.18:fx*1.18;
 const mark=fx==null?'Forex markup not published, assumed 3.5%':fx===0?'Zero forex markup':`${plain(fx)}% forex markup + GST`;
 return [c.id,`${mark}, ${back?`about ${plain(back)}% back ${earnKind(r[2])}`:'nothing back'}. CardAdvisor estimate.`,+(back-cost).toFixed(2)];
}
// Adds every card with earn rows to each ranking, then orders each ranking by % (ties keep the written order).
function rankMore(cards){
 const more=cards.filter(c=>Array.isArray(c.earn));
 const fill=(list,rule,away,slot)=>{
  // A category with no rule here keeps only its written picks.
  if(!rule&&!away)return;
  const add=away?more.filter(c=>c.earn.length).map(abroad):more.map(c=>{const r=bestEarn(c,rule);return r&&[c.id,earnWhy(r,slot),r[1]]}).filter(Boolean);
  const all=[...list,...add].map((x,i)=>({x,i}));
  all.sort((a,b)=>b.x[2]-a.x[2]||a.i-b.i);
  list.splice(0,list.length,...all.map(a=>a.x));
 };
 for(const [cat,[, ,all]] of Object.entries(SPEND)){
  if(Array.isArray(all))fill(all,MATCH[cat],cat==='Foreign Travel',cat);
  else for(const m of Object.keys(all))fill(all[m],(MATCH[cat]||{})[m],false,m);
 }
}
