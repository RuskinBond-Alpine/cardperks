// Logos for banks and the sites named in card benefits.
// Bank marks: logos/banks/<BANKS key>.svg, from github.com/praveenpuglia/indian-banks (Amex from Simple Icons).
// Site marks: logos/sites/<name>.svg, from Simple Icons (CC0). Brands without one there get a lettered badge.
// Logos are the trademarks of their owners and are shown only to identify them.
const SITES=[
 [/amazon/i,'amazon'],[/flipkart/i,'flipkart'],[/swiggy|instamart|dineout/i,'swiggy'],[/zomato/i,'zomato'],[/\buber\b/i,'uber'],
 [/bigbasket/i,'bigbasket'],[/bookmyshow/i,'bookmyshow'],[/\btata\b/i,'tata'],[/paytm/i,'paytm'],[/google pay/i,'googlepay'],[/phonepe/i,'phonepe'],
 [/indigo/i,'indigo'],[/air india/i,'airindia'],[/airtel/i,'airtel'],[/\bjio/i,'jio'],[/netflix/i,'netflix'],[/spotify/i,'spotify'],
 [/marriott/i,'marriott'],[/airbnb/i,'airbnb'],[/booking\.com/i,'bookingdotcom'],[/starbucks/i,'starbucks'],[/samsung/i,'samsung'],[/\bapple\b/i,'apple']];
// Lettered badges: [match, letters, background, text colour].
const BADGES=[[/myntra/i,'M','#FF3F6C','#fff'],[/cleartrip/i,'C','#FF6F00','#fff'],[/blinkit/i,'b','#F8CB46','#1A1A1A'],[/\bola\b/i,'O','#1C1C1C','#CDDC39'],[/rapido/i,'R','#F9C933','#1A1A1A'],[/zepto/i,'Z','#5A1E96','#fff'],[/goibibo/i,'go','#2276E3','#fff'],[/district/i,'D','#1C1C1C','#fff'],
 [/nykaa/i,'N','#FC2779','#fff'],[/ajio/i,'A','#2C4152','#fff'],[/croma/i,'C','#00A99D','#fff'],[/irctc/i,'IR','#1B3B8C','#fff'],[/makemytrip/i,'mmt','#E3242B','#fff'],
 [/\bpvr\b/i,'PVR','#EDC21B','#1A1A1A'],[/hpcl|hindustan petroleum/i,'HP','#0C3C8C','#fff'],[/iocl|indian ?oil/i,'IO','#F37022','#fff'],[/bpcl|bharat petroleum/i,'BP','#0B5FA5','#FFD200'],
 [/scapia/i,'S','#5B3FD1','#fff'],[/smartbuy/i,'SB','#004C8F','#fff'],[/urban company/i,'UC','#1C1C1C','#fff'],[/\bcred\b/i,'C','#1C1C1C','#fff']];
const bankLogo=(b,cls='')=>`<img class="bl ${cls}" src="logos/banks/${b}.svg" alt="" width="40" height="40" loading="lazy" decoding="async">`;
function siteLogo(label){
 const s=SITES.find(([r])=>r.test(label));if(s)return `<img class="sl" src="logos/sites/${s[1]}.svg" alt="" width="20" height="20" loading="lazy" decoding="async">`;
 const b=BADGES.find(([r])=>r.test(label));return b?`<i class="sl badge" style="background:${b[2]};color:${b[3]}" aria-hidden="true">${b[1]}</i>`:'';
}
// Line icons for the spend categories in "Which card?" that are not a brand.
const CAT_ICON={
 Dining:'<path d="M7 3v8a2 2 0 0 0 2 2v8M11 3v6M7 3v6M17 21V3c-2 1-3 4-3 7s1 4 3 4"/>',
 Grocery:'<path d="M4 7h16l-1.5 11a2 2 0 0 1-2 1.7h-9a2 2 0 0 1-2-1.7zM9 7l3-4 3 4"/>',
 Flights:'<path d="M21 4 3 11l7 2.5L12.5 21z"/><path d="m10 13.5 4.5-4.5"/>',
 'Foreign Travel':'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.5-3.5-9s1-6.5 3.5-9"/>',
 Shopping:'<path d="M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2"/>',
 Cabs:'<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM5 11h14"/><circle cx="7.5" cy="14" r=".6"/><circle cx="16.5" cy="14" r=".6"/>',
 Movies:'<path d="M4 8a2 2 0 0 0 0 4v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4a2 2 0 0 0 0-4V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2zM14 4v2M14 10v2M14 16v2"/>'};
const catIcon=k=>CAT_ICON[k]?`<svg class="ci" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${CAT_ICON[k]}</svg>`:siteLogo(k);
// Rounded tile for a category in "Which Card?": a brand's own mark on white, or a white line icon on colour.
const CAT_TINT={Dining:'#C93400',Grocery:'#1F7A35',Flights:'#0B63F6',Cabs:'#3A3A3C','Foreign Travel':'#0B7285',Shopping:'#5B3FD1',Movies:'#A3195B'};
const catTile=k=>`<i class="cat" ${CAT_TINT[k]?`style="background:${CAT_TINT[k]}"`:''}>${catIcon(k)}</i>`;
