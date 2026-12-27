// cardperks data: card facts, best-card picks and time-limited offers.
// Edit this file when a card or offer changes. app.js holds no card facts.
//
// Anything time-limited carries {until:'YYYY-MM-DD'} (last valid day) or {from:'YYYY-MM-DD'} (first valid day):
//  - a benefit row:   ['Forex markup','0% to 31 Jan 2027',{until:'2027-01-31'}]
//  - a best-card pick: ['rupay','0% forex...',{until:'2027-01-31'}]
//  - an offer in OFFERS, which also shows on Deadlines until its last day.
// `tag` is the few words shown on a card in the Cards stack. `row` in OFFERS and TARGETS is the
// [title, second line] shown on Deadlines; without it the title and note are used.
//
// Once the date passes, the app hides it by itself. No code change needed.
const W='#FFFFFF',K='#14161A';
const BANKS={"Amex": "#006FCF", "AU": "#6B2D8B", "Axis": "#97144D", "BOB": "#C2410C", "CUB": "#1E4E9E", "CSB": "#1B3F8B", "Federal": "#004C8F", "HDFC": "#004C8F", "HSBC": "#DB0011", "ICICI": "#AE282E", "IDFC": "#9C1D26", "IndusInd": "#8B2331", "Kotak": "#C4121A", "RBL": "#21357A", "SBI": "#22409A", "SBM": "#00529B", "slice": "#6E2BC8", "SC": "#0567CE", "Unity": "#5A2D82", "Utkarsh": "#0B5394", "YES": "#00518F"};
const NAMES={"Amex": "American Express", "AU": "AU Small Finance Bank", "Axis": "Axis Bank", "BOB": "Bank of Baroda", "CUB": "City Union Bank", "CSB": "CSB Bank", "Federal": "Federal Bank", "HDFC": "HDFC Bank", "HSBC": "HSBC", "ICICI": "ICICI Bank", "IDFC": "IDFC FIRST Bank", "IndusInd": "IndusInd Bank", "Kotak": "Kotak Mahindra Bank", "RBL": "RBL Bank", "SBI": "SBI Card", "SBM": "SBM Bank India", "slice": "slice", "SC": "Standard Chartered", "Unity": "Unity Small Finance Bank", "Utkarsh": "Utkarsh Small Finance Bank", "YES": "YES Bank"};
const C=(id,bank,name,color,ink,info)=>({id,bank,name,color:color||BANKS[bank],ink:ink||W,...(info||{})});
const CARDS=[
C('flipkart','Axis','Axis Flipkart',0,0,{tag:'7.5% Myntra',line:'7.5% Myntra · 5% Flipkart, Cleartrip',fee:'₹500 + GST a year · waived at ₹3.5 lakh spend',source:['Axis','https://www.axis.bank.in/cards/credit-card/flipkart-axisbank-credit-card'],
 rewards:[['Myntra','7.5%, max ₹4,000 a quarter'],['Flipkart, Cleartrip','5%, max ₹4,000 a quarter each'],['Swiggy, Uber, PVR','4%'],['Other eligible spends','1%']],
 perks:[['Fuel surcharge','1% waived'],['Airport lounge','None']],fees:[['Interest','3.75% a month'],['Cash withdrawal','2.5%, min ₹500'],['Late payment','₹500 to ₹1,300'],['Forex markup','3.5%, also when paying in rupees abroad']]}),

C('amazon','ICICI','ICICI Amazon Pay','#FF9900',K,{tag:'5% Amazon',line:'5% on Amazon with Prime',fee:'Lifetime free',source:['Brief','https://getbrief.cards/cards/amazon-pay-icici'],
 rewards:[['Amazon, with Prime','5%'],['Amazon, without Prime','3%'],['Flights, hotels on Amazon Pay','5% Prime, 3% others'],['Bills, gift cards on Amazon Pay','2%'],['Other eligible spends','1%']],
 perks:[['Airport lounge','None']],fees:[['Forex markup','1.99% + GST'],['Earns nothing on','Fuel, rent, EMI, tax']]}),
C('sapphiro','ICICI','ICICI Sapphiro',0,0,{tag:'Movies, golf',line:'Lounge, movies and golf, spend-linked',fee:'₹3,500 + GST a year · waived above ₹6 lakh spend',checked:'14 Dec 2026',source:['ICICI','https://www.icici.bank.in/personal-banking/cards/credit-card/sapphiro-card'],
 rewards:[['International spends','4 points per ₹100'],['Domestic spends','2 points per ₹100'],['Utilities, insurance','1 point per ₹100'],['Fuel, rent','No points'],['₹4 lakh in a card year','4,000 bonus points'],['Each further ₹1 lakh','2,000 points, max 20,000 a year'],['Point value','About ₹0.25 (estimate)']],
 perks:[['Domestic lounge','After ₹75,000 last quarter'],['International lounge','2 a year, Priority Pass'],['BookMyShow','Buy 1 get 1, up to ₹500, twice a month'],['Movie condition','₹25,000 last quarter'],['Golf','1 per ₹50,000 last month, max 4'],['Fuel surcharge','1% waived, up to ₹4,000']],
 fees:[['Joining fee','₹6,500 + GST'],['Forex markup','3.5%'],['Interest','3.75% a month'],['Late payment','₹100 to ₹1,300']]}),
C('travelone','HSBC','HSBC TravelOne',0,0,{tag:'10 lounge visits',line:'Lounge visits · 4x points on travel',fee:'₹4,999 + GST a year · waived at ₹8 lakh spend',source:['HSBC','https://www.hsbc.bank.in/credit-cards/products/travelone/'],
 rewards:[['Flights, travel sites, forex','4 points per ₹100'],['Other eligible spends','2 points per ₹100'],['Spend over ₹12 lakh a year','10,000 bonus points'],['Point value','About ₹0.25 to ₹2']],
 perks:[['Domestic lounge','6 a year'],['International lounge','4 a year']],fees:[['Forex markup','3.5%'],['Interest','3.75% a month']]}),
C('rupay','HSBC','HSBC RuPay Cashback',0,0,{tag:'10% dining',line:'10% dining and grocery, capped',fee:'₹499 a year · waived above ₹2 lakh spend',source:['HSBC','https://www.hsbc.bank.in/credit-cards/products/rupay-cashback-credit-card/'],
 rewards:[['Dining, food delivery, grocery','10%'],['Other eligible spends','1%'],['Cashback cap','₹400 a month'],['International, to 31 Jan 2027','5%',{until:'2027-01-31'}]],
 perks:[['Domestic lounge','2 a quarter'],['International lounge','2 a year']],fees:[['Forex markup','0% to 31 Jan 2027',{until:'2027-01-31'}],['Forex markup','Standard rate after the offer, check HSBC',{from:'2027-02-01'}]]}),

C('amex','Amex','Amex Platinum Travel',0,0,{tag:'Taj voucher',line:'Milestone points and Taj voucher',fee:'₹5,000 + taxes a year',source:['American Express','https://www.americanexpress.com/in/credit-cards/platinum-travel-credit-card/'],
 rewards:[['Eligible spends','1 point per ₹50'],['₹4 lakh in a year','10,000 points'],['₹7 lakh in a year','₹20,000 Taj e-gift card'],['No points on','Fuel, insurance, utilities']],
 perks:[['Domestic lounge','2 a quarter'],['To qualify','₹1 lakh last quarter']],fees:[['Annual fee waiver','None listed'],['HPCL fuel under ₹5,000','No fee'],['Forex markup','3.5%']]}),

C('scapia','Federal','Scapia Federal','#5B3FD1',W,{tag:'Zero forex',line:'Zero forex · coins on spends',fee:'Lifetime free',source:['Monzy, not the bank','https://monzy.co/cards/scapia-credit-card'],
 rewards:[['Visa spends','10% coins (about 2%)'],['RuPay spends','5% coins (about 1%)'],['Scapia app travel','20% coins (about 4%)'],['Coin value','5 coins = ₹1']],
 perks:[['Domestic lounge','Spend-linked'],['To qualify','₹20,000 last month']],fees:[['Forex markup','Zero']]}),

];
const LIST={"Amex": "American Express Centurion Card|American Express Gold Card|American Express Membership Rewards|American Express Platinum Card|American Express Platinum Reserve|American Express SmartEarn", "AU": "AU Altura|AU Altura Plus|AU Ananta|AU CA|AU CS|AU InstaPay|ixigo AU|AU Kosmo|AU Laksya|AU LIT|AU NOMO|Paytm AU|AU Prathama|AU SPONT|AU Tejas|AU Traverse|AU Bank Vetta|AU Bank Xcite|AU Xcite Ace|AU Xcite Ultra|AU Zenith|AU Zenith Plus|CheQ AU", "Axis": "Axis Bank ACE|Axis Bank Airtel|Axis Bank Atlas|Axis Bank Burgundy Private|Axis Bank Cashback|Fibe Axis Bank|Flipkart Axis Bank Super Elite|Axis Bank Freecharge|Axis Bank Freecharge Plus|Google Pay Flex Axis Bank|Axis Bank Horizon|IndianOil Axis Bank|IndianOil Axis Bank Premium|IndiGo Axis Bank|IndiGo Axis Bank Premium|LIC Axis Bank Signature|Axis Bank Magnus|Miles & More Axis Bank World|Miles & More Axis Bank World Select|Axis Bank MyZone|Axis Bank Neo|Axis Bank Olympus|Axis Bank Primus|Axis Bank Privilege|Axis Bank Reserve|Axis Bank Rewards|Samsung Axis Bank Infinite|Samsung Axis Bank Signature|Axis Bank Select|Axis Bank Shoppers Stop|SpiceJet Axis Bank Voyage|SpiceJet Axis Bank Voyage Black|Axis Bank SUPERMONEY RuPay", "BOB": "BOBCARD Cashback|CMA One BOBCARD|BOBCARD Easy|Bank of Baroda Eterna|BOBCARD Etihad Guest|BOBCARD Etihad Guest Premium|HPCL ENERGIE BOBCARD|ICAI Exclusive BOBCARD|ICSI Diamond BOBCARD|IRCTC BOBCARD RuPay|Bank of Baroda Premier|BOBCARD Prime|BOBCARD Select|Snapdeal BOBCARD|Bank of Baroda Tiara|OneCard|BOBCARD Uni GoldX", "CUB": "CUB SalarySe Level Up", "CSB": "Jupiter Edge+ CSB Bank RuPay", "Federal": "Federal Bank Celesta|Federal Bank Imperio|Federal Bank Signet", "HDFC": "HDFC Diners Club Black Metal Edition|HDFC Bank Diners Club Privilege|HDFC Bank Freedom|IndianOil HDFC Bank|HDFC Bank Infinia Metal|IRCTC HDFC Bank|Marriott Bonvoy HDFC Bank|HDFC Millennia|HDFC MoneyBack+|PhonePe HDFC Bank Ultimo|PhonePe HDFC Bank Uno|HDFC PIXEL Go|HDFC PIXEL Play|HDFC Regalia Gold|Shoppers Stop HDFC Bank|Shoppers Stop Black HDFC Bank|Swiggy HDFC Bank|Swiggy BLCK HDFC Bank|Swiggy Ornge HDFC Bank|Tata Neu Infinity HDFC Bank|Tata Neu Plus HDFC Bank|HDFC Bank UPI RuPay", "HSBC": "HSBC Live+|HSBC Visa Platinum|HSBC Premier World Mastercard|HSBC RuPay Platinum|HSBC Taj", "ICICI": "Adani One ICICI Bank Platinum|Adani One ICICI Bank Signature|ICICI Bank Coral|ICICI Bank Emeralde (Metal)|ICICI Bank Emeralde Private Metal|Emirates Skywards ICICI Bank Emeralde|Emirates Skywards ICICI Bank Rubyx|Emirates Skywards ICICI Bank Sapphiro|ICICI Bank Expressions|ICICI Bank HPCL Coral|ICICI HPCL Super Saver|MakeMyTrip ICICI Bank|ICICI Bank Platinum Chip|ICICI Bank Rubyx|Times Black ICICI Bank", "IDFC": "IDFC FIRST Ashva|IDFC FIRST Diamond Reserve|IDFC FIRST Digital RuPay|IDFC FIRST EA₹N|IDFC FIRST Classic|IDFC FIRST Private|IDFC FIRST Wealth|IDFC FIRST Gaj|IDFC FIRST Hello Cashback|IDFC FIRST HPCL Power+|IndiGo IDFC FIRST|LIC Classic|LIC Select|IDFC FIRST Mayura|IDFC FIRST Millennia|IDFC FIRST Power|IDFC FIRST Select|IDFC FIRST SWYP|IDFC FIRST WOW!|IDFC FIRST WOW! Black", "IndusInd": "CRED Sovereign|IndusInd Bank Avios Visa Infinite|IndusInd Bank Celesta|CRED IndusInd Bank RuPay|IndusInd Bank Crest|IndusInd Bank EazyDiner Signature|EazyDiner IndusInd Bank Platinum|IndusInd Bank ePay Amex|IndusInd Bank Indulge|IndusInd Bank Jio-bp Mobility+|IndusInd Bank Legend|IndusInd Bank Nexxt|IndusInd Bank Pinnacle|IndusInd Bank Pioneer Heritage|IndusInd Bank Pioneer Legacy|IndusInd Bank Pioneer Private|IndusInd Bank Platinum|IndusInd Bank Platinum Aura Edge|IndusInd Bank Platinum RuPay|IndusInd Bank Samman|IndusInd Bank Indus Solitaire|IndusInd Bank Tiger", "Kotak": "Kotak 811 #DreamDifferent|Kotak Air|Kotak Air+ Prime|Kotak Cashback+ Prime|IndianOil Kotak|IndiGo Kotak|IndiGo Kotak Premium|Kotak League Platinum|PVR INOX Kotak|Kotak Solitaire|Kotak UPI RuPay|Kotak White|Kotak White Reserve|Kotak Zen Signature", "RBL": "RBL Bank Apex|RBL Bank BankBazaar SaveMax|RBL Bank BankBazaar SaveMax Pro|RBL Bank Binge|RBL Bank Blockbuster|RBL Bank Cookies|RBL Bank DMI Finance|RBL Bank Icon|RBL Bank IndianOil|RBL Bank IndianOil XTRA|RBL Bank IRCTC|RBL Bank Lumière|RBL Bank Nova|RBL Bank Paisabazaar Duet|RBL Bank Paisabazaar Duet Plus|RBL Bank Patanjali Swarn|RBL Bank Patanjali Vishisht|RBL Bank Platinum Maxima Plus|RBL Bank Play|RBL Bank SalarySe UP|RBL Bank ShopRite|RBL Bank TVS|RBL Bank TVS Gold|RBL Bank World Safari|RBL Bank World Safari Lite", "SBI": "Apollo SBI Card|Apollo SBI Card SELECT|SBI Card AURUM|BPCL SBI Card|BPCL SBI Card Octane|SBI Cashback|Doctor’s SBI Card|Doctor’s SBI Card (with IMA)|SBI Card ELITE|ETERNAL SBI Card|Flipkart SBI Card|IndiGo SBI Card|IndiGo SBI Card ELITE|IRCTC SBI Platinum Card|IRCTC SBI Card Premier|KrisFlyer SBI Card|KrisFlyer SBI Card Apex|Landmark Rewards SBI Card|Landmark Rewards SBI Card PRIME|Landmark Rewards SBI Card SELECT|SBI Card MILES|SBI Card Miles Elite|SBI Card MILES PRIME|Paytm SBI Card|Paytm SBI Card SELECT|PhonePe SBI Card PURPLE|PhonePe SBI Card SELECT BLACK|SBI Card PRIME|SBI Card PULSE|Reliance SBI Card|Reliance SBI Card PRIME|Shaurya SBI Card|Shaurya Select SBI Card|SBI SimplyCLICK|SBI SimplySAVE|Tata Card|Tata Neu Infinity SBI Card|Tata Neu Plus SBI Card|Tata Card SELECT|Titan SBI Card|SBI Card Unnati", "SBM": "SBM ZET", "slice": "slice UPI", "SC": "Standard Chartered Beyond|Standard Chartered DigiSmart|Standard Chartered EaseMyTrip|Standard Chartered Manhattan Platinum|Standard Chartered Platinum Rewards|Standard Chartered Priority Visa Infinite|Standard Chartered Rewards|Standard Chartered Smart|Standard Chartered Super Value Titanium|Standard Chartered Ultimate", "Unity": "Unity Bank BharatPe|Roarbank RuPay", "Utkarsh": "super.money superCard", "YES": "Kiwi RuPay|YES Bank POP-CLUB|YES Bank Ace|YES Bank Elite+|YES Bank Essence|YES Bank RESERV (was First Exclusive)|YES Bank Marquee|YES Private|YES Private Prime|YES Bank Select|YES Bank Wellness Plus|YES Bank Zagg"};
const ALIAS={"Axis Bank Atlas": "atlas", "Axis Bank ACE": "ace", "ICICI Bank Coral": "coral", "HSBC Live+": "live", "American Express Membership Rewards": "amexmr", "American Express SmartEarn": "smartearn", "HDFC Millennia": "millennia", "HDFC Regalia Gold": "regalia", "SBI Cashback": "sbicash", "SBI SimplyCLICK": "click"};
const CHECKED='13 Dec 2026';
// Best card per spend: ranked [card, reason, about % back, optional {until} or {from}].
// The % is a rough value per ₹100 spent, used to place these cards among the CardAdvisor cards that rank.js adds.
// Cards with the same % keep the order written here.
const SC=['scapia','About 2% in coins on Visa, spent on travel.',2],AZ1=['amazon','1% cashback.',1],FK1=['flipkart','1% cashback.',1],RP1=['rupay','1% cashback.',1];
const SP=['sapphiro','2 points per ₹100, about 0.5%.',0.5];
const SPEND={
Amazon:['#FF9900',K,[['amazon','5% with Prime, 3% without.',5],SC,FK1,RP1,SP]],
Flipkart:['#1F6AE0',W,[['flipkart','5% cashback, up to ₹4,000 a quarter.',5],SC,AZ1,RP1,SP]],
Myntra:['#FF3F6C',K,[['flipkart','7.5% cashback, up to ₹4,000 a quarter.',7.5],SC,AZ1,RP1,SP]],
// A category whose list is {merchant: ranked list} shows a "Where?" dropdown. The first merchant is the default.
Dining:['#DB0011',W,{
 Swiggy:[['rupay','10% back as food delivery, up to ₹400 a month, shared with grocery.',10],['flipkart','4% cashback on Swiggy.',4],SC,AZ1,SP],
 Zomato:[['rupay','10% back as food delivery, up to ₹400 a month, shared with grocery.',10],SC,AZ1,FK1,SP],
 'Restaurant, paying at the table':[['rupay','10% back on dining, up to ₹400 a month, shared with grocery.',10],SC,AZ1,FK1,SP]}],
Grocery:['#DB0011',W,{
 Blinkit:[['rupay','10% back on grocery, up to ₹400 a month, shared with dining.',10],SC,AZ1,FK1,SP],
 Zepto:[['rupay','10% back on grocery, up to ₹400 a month, shared with dining.',10],SC,AZ1,FK1,SP],
 'Swiggy Instamart':[['rupay','10% back on grocery, up to ₹400 a month, shared with dining.',10],SC,AZ1,FK1,SP],
 BigBasket:[['rupay','10% back on grocery, up to ₹400 a month, shared with dining.',10],SC,AZ1,FK1,SP],
 'Amazon Fresh':[['amazon','5% with Prime, 3% without, as an Amazon order.',5],SC,FK1,RP1,SP],
 'Local store':[['rupay','10% back on grocery, up to ₹400 a month, shared with dining.',10],SC,AZ1,FK1,SP]}],
Flights:['#FF6B2C',K,{
 Cleartrip:[['flipkart','5% cashback, up to ₹4,000 a quarter.',5],SC,['travelone','4 points per ₹100.',1],AZ1,RP1,SP],
 MakeMyTrip:[SC,['travelone','4 points per ₹100.',1],AZ1,FK1,RP1,SP],
 Goibibo:[SC,['travelone','4 points per ₹100.',1],AZ1,FK1,RP1,SP],
 'Amazon Pay':[['amazon','5% on flights with Prime, 3% without.',5],SC,FK1,RP1,SP],
 'Scapia app':[['scapia','About 4% in coins when booked in the Scapia app.',4],AZ1,FK1,RP1,SP],
 'Airline website':[SC,['travelone','4 points per ₹100.',1],AZ1,FK1,RP1,SP]}],
Cabs:['#000000',W,{
 Uber:[['flipkart','4% cashback.',4],SC,AZ1,RP1,SP],
 Ola:[SC,AZ1,FK1,RP1,SP],
 Rapido:[SC,AZ1,FK1,RP1,SP]}],
// Abroad the % is what you get back minus the forex markup with GST, so it can be below zero.
'Foreign Travel':['#DB0011',W,[['rupay','0% forex and 5% back, where RuPay is accepted.',5,{until:'2027-01-31'}],['scapia','Zero forex markup.',2],['amazon','1.99% forex markup and no cashback.',-2.35],['travelone','4 points per ₹100, 3.5% forex markup.',-3.13],['sapphiro','4 points per ₹100, 3.5% forex markup.',-3.13]]],
Shopping:['#5B3FD1',W,[SC,AZ1,FK1,RP1,['travelone','2 points per ₹100.',0.5],['sapphiro','2 points per ₹100, about 0.5%.',0.5],['amex','1 point per ₹50.',0.5]]],
Movies:['#1E3329',W,{
 BookMyShow:[['sapphiro','Buy 1 get 1, up to ₹500 off, twice a month. Needs ₹25,000 spend last quarter.',50],SC,AZ1,FK1,RP1],
 'PVR INOX':[['flipkart','4% cashback at PVR.',4],SC,AZ1,RP1,SP],
 District:[SC,AZ1,FK1,RP1,SP]}]};
// Time-limited offers. Each shows on Deadlines for people holding the card, until its last day.
// Keep an offer's id unchanged once published: it remembers "Mark done".
// The calendar reminder lands {remind} days before the last day (default 7).
const OFFERS=[
{id:'rupayoffers',card:'rupay',title:'HSBC RuPay Paytm and Cleartrip offers',row:['Paytm and Cleartrip offers','On HSBC RuPay Cashback'],note:'Offers end',until:'2026-12-31',remind:2},
{id:'rupayfx',card:'rupay',title:'HSBC 0% forex on RuPay card',row:['0% forex ends','On HSBC RuPay Cashback'],note:'Offer ends',until:'2027-01-31'},
];

// Spend targets that reset each month or quarter. Each shows on Deadlines for people holding the card,
// and the calendar file reminds on the 24th of the month (or of each quarter's last month).
const TARGETS=[
{card:'amex',every:'quarter',title:'Spend ₹1 lakh on Amex',row:['Spend ₹1 lakh on Amex','Lounge visits next quarter'],note:'This quarter’s spend unlocks lounge visits next quarter',cal:'Check Amex spend: ₹1 lakh by quarter end',lounge:true},
{card:'sapphiro',every:'quarter',title:'Spend ₹75,000 on Sapphiro',row:['Spend ₹75,000 on Sapphiro','Domestic lounges next quarter'],note:'This quarter’s spend unlocks domestic lounge access next quarter',cal:'Check Sapphiro spend: ₹75,000 by quarter end',lounge:true},
{card:'scapia',every:'month',title:'Spend ₹20,000 on Scapia',row:['Spend ₹20,000 on Scapia','Lounge access next month'],note:'This month’s spend unlocks lounge access next month',cal:'Check Scapia spend: ₹20,000 by month end',lounge:true},
];
