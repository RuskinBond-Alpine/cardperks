/*
  WORD DATA. Add a word by adding a line under a heading:

    word | century | path | story (optional)

  century : when the word reached English. 0 means Old English (before about 1100).
  path    : oldest step first, steps separated by ">", each  lang:form=meaning
  "## key" starts a group. Words whose paths share a step become cousins.
  A meaning only has to be written once per form.
*/

// code: [name, distance from the centre (0 = oldest, 1 = modern English)]
window.LANGS = {
  ine: ["Proto-Indo-European", 0.17], sem: ["Phoenician", 0.32], egy: ["Ancient Egyptian", 0.27],
  akk: ["Akkadian", 0.29], ave: ["Avestan", 0.34], peo: ["Old Persian", 0.36], sa: ["Sanskrit", 0.36],
  he: ["Hebrew", 0.38], gem: ["Proto-Germanic", 0.38], grc: ["Ancient Greek", 0.44], arc: ["Aramaic", 0.46],
  cel: ["Gaulish", 0.42], la: ["Latin", 0.52], zh: ["Chinese", 0.52], ta: ["Tamil", 0.55],
  fa: ["Persian", 0.56], ar: ["Arabic", 0.63], ang: ["Old English", 0.68], non: ["Old Norse", 0.68],
  ml: ["Medieval Latin", 0.68], fro: ["Old French", 0.76], goh: ["Old High German", 0.68],
  nah: ["Nahuatl", 0.64], tnq: ["Taíno", 0.64], qu: ["Quechua", 0.64], tup: ["Tupi", 0.64],
  alg: ["Algonquian", 0.68], iu: ["Inuit", 0.7], ms: ["Malay", 0.72], nan: ["Hokkien", 0.64],
  yue: ["Cantonese", 0.76], ja: ["Japanese", 0.76], tr: ["Turkish", 0.75], hi: ["Hindi/Urdu", 0.76],
  mr: ["Marathi", 0.76], sw: ["Swahili", 0.8], it: ["Italian", 0.82], es: ["Spanish", 0.84],
  pt: ["Portuguese", 0.84], ca: ["Catalan", 0.84], fr: ["French", 0.86], nl: ["Dutch", 0.84], de: ["German", 0.84],
  yi: ["Yiddish", 0.84], ga: ["Irish", 0.76], gd: ["Scottish Gaelic", 0.76], cy: ["Welsh", 0.76],
  ru: ["Russian", 0.8], cs: ["Czech", 0.8], hu: ["Hungarian", 0.8], pl: ["Polish", 0.8],
  sh: ["Serbo-Croatian", 0.76], fi: ["Finnish", 0.8], sv: ["Swedish", 0.84], no: ["Norwegian", 0.84],
  is: ["Icelandic", 0.8], enm: ["Middle English", 0.86], to: ["Tongan", 0.72], ty: ["Tahitian", 0.72],
  haw: ["Hawaiian", 0.76], mi: ["Māori", 0.74], aus: ["Aboriginal Australian", 0.7], tl: ["Tagalog", 0.76],
  afr: ["West African", 0.66], kg: ["Bantu", 0.66], khi: ["Khoekhoe", 0.66], af: ["Afrikaans", 0.86],
  nen: ["Nenets", 0.72], en: ["English", 0.8]
};

// key: [label, colour, one line about the group]
window.GROUPS = {
  latin: ["Latin", "#f08fae", "Carried by Roman roads, then by the Church, then by science."],
  greek: ["Greek", "#a39cf0", "Where English goes when it needs a word for an idea."],
  english: ["Old English", "#85cb98", "The words that were here first. Short, plain and used every day."],
  norse: ["Norse", "#7fb9f0", "Viking settlers left words, not only ruins."],
  french: ["French", "#eb98d8", "After 1066, the language of courts, kitchens and paperwork."],
  romance: ["Italian & Iberian", "#f8ab7c", "Music and money from Italy, sea words from Spain and Portugal."],
  arabic: ["Arabic, Persian & Turkish", "#f0bd55", "Trade routes and medieval science, often with al- still attached."],
  india: ["South Asia", "#f58d7e", "Some came on ancient spice routes, others through the British Raj."],
  asia: ["China & Japan", "#c592ee", "Tea came by sea. Emoji came by phone."],
  pacific: ["Malay & Pacific", "#66cbcb", "Picked up by sailors, island by island."],
  americas: ["The Americas", "#adc95f", "Names for foods, animals and storms that Europe had never seen."],
  africa: ["Africa", "#dda46a", "From the brickmakers of ancient Egypt to the plains of the south."],
  levant: ["Hebrew & Near East", "#93aedb", "Some of the oldest words that English still uses."],
  dutch: ["Dutch & German", "#f49a9a", "Ships, snacks and very long nouns."],
  celtic: ["Celtic", "#62caa6", "Few in number, and mostly about whiskey, weather and war."],
  east: ["Eastern Europe", "#8b9ff2", "Coaches, cravats and one famous vampire."],
  coined: ["People & inventions", "#c9a99b", "Named after someone, somewhere, or made up on the spot."]
};

// Each word links to the Wiktionary page of the same name. List a word here only if its origin is explained on another page.
window.SOURCE_PAGES = {
  "gung-ho": "gung ho", boondocks: "boondock", chilli: "chili", sabbath: "Sabbath",
  kaiser: "Kaiser", mesmerise: "mesmerize", whiskey: "whisky"
};

window.WORD_DATA = String.raw`
## latin
salary|14|ine:*sal-=salt>la:salarium=stipend, linked to salt>fro:salarie|You may hear that Roman soldiers were paid in salt. The link to salt is real, but no ancient source proves the story.
salad|14|ine:*sal->la:sal=salt>fro:salade=something salted|
sauce|14|ine:*sal->la:sal>la:salsa=salted things>fro:sauce|Spanish salsa is the same word.
sausage|15|ine:*sal->la:sal>la:salsicia=seasoned with salt>fro:saussiche|
muscle|14|ine:*muHs=mouse>la:musculus=little mouse>fr:muscle|A flexing biceps looked, to someone, like a mouse running under the skin.
candidate|17|ine:*kand-=to shine>la:candidus=bright white>la:candidatus=dressed in white|Romans running for office whitened their togas with chalk.
candid|17|ine:*kand->la:candidus|It meant white, then pure, then frank.
candle|0|ine:*kand->la:candela=a light>ang:candel|
companion|13|la:companio=someone you share bread with>fro:compaignon|Com is "with" and panis is "bread".
company|13|la:companio>fro:compagnie|
rival|16|la:rivus=stream>la:rivalis=one who shares a stream|Neighbours who drew water from the same stream had plenty to argue about.
calculate|16|la:calculus=pebble>la:calculare=to count with pebbles|
digit|14|la:digitus=finger or toe|
nice|13|la:nescius=ignorant>fro:nice=foolish|It moved from foolish to fussy to precise, and only then to pleasant.
villain|14|la:villa=country house>ml:villanus=farmhand>fro:vilain=peasant|Pure snobbery. A farm worker slowly turned into a scoundrel.
village|14|la:villa>fro:village|
trivial|15|la:trivium=where three roads meet>la:trivialis=commonplace|
cancel|14|la:cancelli=lattice bars>la:cancellare=to cross out>fro:canceler|Crossing out lines of text leaves a lattice pattern.
chancellor|11|la:cancelli>la:cancellarius=usher at the barrier>fro:chancelier|
sinister|15|la:sinister=on the left|
vaccine|18|la:vacca=cow>la:vaccinus=from a cow|Edward Jenner used cowpox to protect people from smallpox.
auspicious|16|la:auspex=watcher of birds>la:auspicium=omen|Roman priests read the future in the way birds flew.
pupil|14|la:pupa=doll or girl>la:pupilla=little doll>fro:pupille|Look into someone's eye and you see a tiny reflection of yourself.
library|14|la:liber=bark, then book>la:librarium=bookcase>fro:librairie|
ambition|14|la:ambire=to go around>la:ambitio=canvassing for votes>fro:ambition|
arena|17|la:harena=sand|Sand covered the floor to soak up the blood.
explode|16|la:explodere=to clap off the stage|Roman crowds clapped bad actors out of the theatre.
decimate|16|la:decimare=to take one in ten|
insult|16|la:insultare=to leap upon|
manure|14|la:manu operari=to work by hand>fro:manouvrer|It meant working the land before it meant what you put on it.
manoeuvre|18|la:manu operari>fr:manœuvre|
money|13|la:Moneta=a title of the goddess Juno>fro:moneie|Rome's mint stood beside the temple of Juno Moneta.
mint|0|la:Moneta>ang:mynet=coin|The place that makes coins. The herb is a different word.
street|0|la:strata=paved road>ang:stræt|
wine|0|la:vinum=wine>ang:win|
vinegar|14|la:vinum>fro:vinaigre=sour wine|
cheese|0|la:caseus=cheese>ang:cese|
peculiar|15|ine:*peḱu-=livestock>la:peculium=private property>la:peculiaris=one's own|Cattle were wealth. What was yours alone became what was odd about you.
pecuniary|16|ine:*peḱu->la:pecunia=money|
hospital|13|ine:*gʰostis=stranger or guest>la:hospes=host or guest>ml:hospitale=guest house>fro:hospital|
hotel|17|ine:*gʰostis>la:hospes>ml:hospitale>fr:hôtel|
hostile|16|ine:*gʰostis>la:hostis=enemy>la:hostilis|The same ancient word for a stranger gave us both hospitality and hostility.
capital|13|ine:*kaput=head>la:caput=head>la:capitalis=of the head|
captain|14|ine:*kaput>la:caput>la:capitaneus=chief>fro:capitaine|
chapter|13|ine:*kaput>la:caput>la:capitulum=little head>fro:chapitre|
cattle|13|ine:*kaput>la:caput>ml:capitale=property>fro:catel=property|Once it meant everything you owned. Your animals were most of it.
maternal|15|ine:*méh₂tēr=mother>la:mater=mother>la:maternus|
noun|14|ine:*h₁nómn̥=name>la:nomen=name>fro:nom|
courage|14|ine:*ḱerd-=heart>la:cor=heart>fro:corage|
pedal|17|ine:*pṓds=foot>la:pes=foot>la:pedalis=of the foot|
beef|13|ine:*gʷṓws=cow>la:bos=ox>fro:buef|English farmers kept the cow. Norman diners ate the beef.
video|20|ine:*weyd-=to see, to know>la:videre=to see|Video is Latin for "I see".
lettuce|13|ine:*ǵlákts=milk>la:lac=milk>la:lactuca=milky plant>fro:laitue|Snap a lettuce stem and it leaks white sap. Linguists still argue over how the Latin and Greek words for milk are related.
oval|16|ine:*h₂ōwyóm=egg>la:ovum=egg>ml:ovalis|
join|13|ine:*yewg-=to yoke together>la:iungere=to join>fro:joindre|
plant|0|la:planta=shoot, cutting>ang:plante|
dentist|18|ine:*h₃dónts=tooth>la:dens=tooth>fr:dentiste|

## greek
disaster|16|ine:*h₂stḗr=star>grc:astḗr=star>grc:ástron=star>la:astrum=star>it:disastro=ill-starred>fr:désastre|Bad luck was blamed on badly placed stars.
asterisk|14|ine:*h₂stḗr>grc:astḗr>grc:asterískos=little star|
astronaut|20|ine:*h₂stḗr>grc:astḗr>grc:ástron|Star plus nautes, sailor.
cycle|14|ine:*kʷékʷlos=wheel>grc:kýklos=wheel, circle>la:cyclus|
synonym|15|ine:*h₁nómn̥>grc:ónoma=name>grc:synṓnymon=having the same name|
anonymous|16|ine:*h₁nómn̥>grc:ónoma>grc:anṓnymos=without a name|
cardiac|15|ine:*ḱerd->grc:kardía=heart>grc:kardiakós|
octopus|18|ine:*pṓds>grc:poús=foot>grc:oktṓpous=eight-footed|Since it is Greek, the learned plural would be octopodes.
butter|0|ine:*gʷṓws>grc:boûs=cow>grc:boútyron=cow cheese>la:butyrum>ang:butere|
idea|14|ine:*weyd->grc:idéa=form, the look of a thing|
history|14|ine:*weyd->grc:historía=finding out by asking>la:historia|
story|13|ine:*weyd->grc:historía>la:historia>fro:estorie|History and story were one word until they split.
pyre|17|ine:*péh₂wr̥=fire>grc:pŷr=fire>grc:pyrá=hearth|
hydrogen|18|ine:*wódr̥=water>grc:hýdōr=water>fr:hydrogène=water-maker|Burn it and you get water.
galaxy|14|ine:*ǵlákts>grc:gála=milk>grc:galaxías=milky circle|Every galaxy is a milky way.
pentagon|16|ine:*pénkʷe=five>grc:pénte=five>grc:pentágōnon|
school|0|grc:skholḗ=leisure>la:schola>ang:scol|Greeks with free time spent it on learning. Or said they did.
planet|12|grc:planḗtēs=wanderer>la:planeta|Planets are the lights that do not keep their place among the stars.
sarcasm|16|grc:sárx=flesh>grc:sarkázein=to tear flesh|
sarcophagus|17|grc:sárx>grc:sarkophágos=flesh-eating|Coffins were made of a limestone thought to consume the body.
hippopotamus|16|grc:hippopótamos=river horse>la:hippopotamus|
philosophy|14|grc:philosophía=love of wisdom>la:philosophia|
music|13|grc:Moûsa=Muse>grc:mousikḗ=art of the Muses>la:musica|
museum|17|grc:Moûsa>grc:mouseîon=shrine of the Muses>la:museum|
panic|17|grc:Pā́n=the god Pan>grc:panikós=of Pan>fr:panique|Pan was blamed for sudden fear in lonely places.
echo|14|grc:ēkhṓ=sound|In myth, Echo was a nymph who faded until only her voice was left.
nausea|15|grc:naûs=ship>grc:nausía=seasickness>la:nausea|
nautical|16|grc:naûs>grc:nautikós=of sailors|
democracy|16|grc:dēmokratía=rule by the people>fr:démocratie|
dinosaur|19|grc:deinós=terrible|Richard Owen joined it to sauros, lizard, in the 1840s.
telephone|19|grc:phōnḗ=voice, sound|Tele means "far".
symphony|13|grc:phōnḗ>grc:symphōnía=sounding together>la:symphonia|
marathon|19|grc:márathon=fennel>grc:Marathṓn=a Greek town|The town was probably named for the fennel growing there. The race is named for the messenger legend.
atom|15|grc:átomos=uncuttable>la:atomus|A fine name until 1917 or so.
comet|0|grc:komḗtēs=long-haired>la:cometa|
crocodile|14|grc:krokódilos=lizard>la:crocodilus|
rhinoceros|14|grc:rhinókerōs=nose horn>la:rhinoceros|
gymnasium|16|grc:gymnós=naked>grc:gymnásion=training ground>la:gymnasium|Greek athletes trained with nothing on.
idiot|14|grc:idiṓtēs=private citizen>la:idiota|Someone who took no part in public life.
tragedy|14|grc:tragōidía=goat song>la:tragoedia|No one is certain where the goat came in.
treasure|12|grc:thēsaurós=storehouse>la:thesaurus>fro:tresor|
thesaurus|19|grc:thēsaurós>la:thesaurus|A treasury, but of words.
cemetery|14|grc:koimētḗrion=sleeping place>la:coemeterium|
church|0|grc:kȳriakón=of the Lord>ang:cirice|
bishop|0|grc:epískopos=overseer>la:episcopus>ang:biscop|
angel|0|grc:ángelos=messenger>la:angelus|
devil|0|grc:diábolos=slanderer>la:diabolus>ang:deofol|
clinic|17|grc:klī́nē=bed>grc:klīnikós=at the bedside|
helicopter|19|grc:hélix=spiral>fr:hélicoptère=spiral wing|It splits as helico + pter, not heli + copter.
utopia|16|grc:tópos=place|Thomas More combined "not" and "place". It means nowhere.
grammar|14|grc:grámma=letter>grc:grammatikḗ=art of letters>la:grammatica>fro:gramaire|
glamour|18|grc:grámma>grc:grammatikḗ>la:grammatica|A Scots twist on grammar. Book learning looked like magic, and magic looked good.
cybernetics|20|grc:kybernân=to steer>grc:kybernḗtēs=steersman|
govern|13|grc:kybernân>la:gubernare=to steer>fro:governer|Government and cybernetics share the same hand on the tiller.
sycophant|16|grc:sȳkophántēs=one who shows the fig>la:sycophanta|The fig may have been a rude gesture. Even the Greeks were unsure.

## english
mouse|0|ine:*muHs>gem:*mūs>ang:mus|
head|0|ine:*kaput>gem:*haubudą>ang:heafod|
guest|0|ine:*gʰostis>gem:*gastiz>ang:giest|
wheel|0|ine:*kʷékʷlos>gem:*hwehwlaz>ang:hweol|
star|0|ine:*h₂stḗr>gem:*sternǭ>ang:steorra|
mother|0|ine:*méh₂tēr>gem:*mōdēr>ang:modor|
tooth|0|ine:*h₃dónts>gem:*tanþs>ang:toþ|
name|0|ine:*h₁nómn̥>gem:*namô>ang:nama|
heart|0|ine:*ḱerd->gem:*hertô>ang:heorte|
foot|0|ine:*pṓds>gem:*fōts>ang:fot|
cow|0|ine:*gʷṓws>gem:*kōz>ang:cu|
wit|0|ine:*weyd->gem:*witją=knowledge>ang:witt|
fire|0|ine:*péh₂wr̥>gem:*fōr>ang:fyr|
water|0|ine:*wódr̥>gem:*watōr>ang:wæter|
otter|0|ine:*wódr̥>gem:*utraz=water animal>ang:otor|
milk|0|gem:*meluks>ang:meolc|
five|0|ine:*pénkʷe>gem:*fimf>ang:fif|
yoke|0|ine:*yewg->gem:*juką>ang:geoc|
moon|0|ine:*mḗh₁n̥s=moon, month>gem:*mēnô=moon>ang:mona|
month|0|ine:*mḗh₁n̥s>gem:*mēnōþs=month>ang:monaþ|
short|0|ine:*(s)ker-=to cut>gem:*skurtaz=cut off>ang:sceort|
shirt|0|ine:*(s)ker->gem:*skurtijǭ=short garment>ang:scyrte|
lord|0|gem:*hlaibaz=bread>ang:hlaf=loaf>ang:hlaford=loaf guardian|
lady|0|gem:*hlaibaz>ang:hlaf>ang:hlæfdige=loaf kneader|
daisy|0|ang:dæges eage=day's eye|The flower opens in the morning and closes at dusk.
world|0|gem:*weraz=man>ang:weorold=age of man|
werewolf|0|gem:*weraz>ang:werewulf=man-wolf|
gospel|0|ang:godspel=good news|
barn|0|ang:bereærn=barley house|
starboard|0|ang:steorbord=steering side|Boats were steered with an oar on the right.
sheriff|0|ang:scirgerefa=shire officer|
stirrup|0|ang:stigrap=climbing rope|
cobweb|14|ang:atorcoppe=poison head, a spider>enm:coppe=spider|
weird|0|ang:wyrd=fate|Shakespeare's weird sisters were fateful, not strange.
silly|0|ang:gesælig=blessed, happy|It slid from blessed to innocent to pitiable to foolish.
deer|0|gem:*deuzą=animal>ang:deor=any animal|
garlic|0|ang:garleac=spear leek|
walnut|0|gem:*walhaz=foreigner>ang:wealhhnutu=foreign nut|
Welsh|0|gem:*walhaz>ang:wælisc=foreign|The Welsh call themselves Cymry, roughly "fellow countrymen".
bonfire|15|enm:bonefire=fire of bones|
neighbour|0|ang:neahgebur=near dweller|
goodbye|16|enm:God be with ye=a blessing|
woman|0|ang:wif=woman>ang:wifmann=female person|
wife|0|ang:wif|
midwife|14|ang:wif>enm:midwif=with the woman|
Wednesday|0|ang:Wodnesdæg=Woden's day|
Friday|0|ang:Frigedæg=Frigg's day|
elbow|0|ang:elnboga=arm bend|
eleven|0|gem:*ainalif=one left>ang:endleofan|One left over after you have counted ten.
nostril|0|ang:nosþyrl=nose hole|
bridal|0|ang:brydealo=bride ale|A wedding party, named for the drinks.
gossip|0|ang:godsibb=godparent|Close friends who had things to tell each other.
yard|0|gem:*gardaz=enclosure>ang:geard=fenced ground|

## norse
fellow|0|ine:*peḱu->non:fé=cattle, money>non:félagi=one who puts down money|A business partner, long before he was jolly good.
egg|14|ine:*h₂ōwyóm>non:egg|It pushed out the native English word, which was ey.
skirt|13|ine:*(s)ker->gem:*skurtijǭ>non:skyrta=shirt|Shirt and skirt began as the same garment.
window|13|non:vindauga=wind eye|
husband|0|non:húsbóndi=householder|
sky|13|non:ský=cloud|
knife|0|non:knífr|
happy|14|non:happ=luck>enm:hap=chance|Perhaps, mishap and happen all come from the same word.
ugly|13|non:uggr=fear>non:uggligr=dreadful|
berserk|19|non:berserkr=bear shirt|Warriors said to fight in bearskin, or in the shape of bears.
ransack|13|non:rannsaka=to search a house|
law|0|non:lag=something laid down|
anger|13|non:angr=grief|
cake|13|non:kaka|
gift|13|non:gipt|
they|12|non:þeir|Even the pronouns were borrowed.
steak|15|non:steik=roasted on a stick|
reindeer|14|non:hreindýri|
awkward|14|non:ǫfugr=turned backwards|
geyser|18|is:geysir=gusher|Named after one hot spring in Iceland, Geysir.
saga|18|non:saga=something said|
troll|17|non:troll|
ski|18|non:skíð=split wood>no:ski|
fjord|17|non:fjǫrðr>no:fjord|
krill|20|no:krill=young fish|
tungsten|18|sv:tungsten=heavy stone|
ombudsman|20|non:umboðsmaðr=commissioned man>sv:ombudsman|
smorgasbord|19|sv:smörgåsbord=sandwich table|

## french
dandelion|14|ine:*h₃dónts>la:dens>fro:dent de lion=lion's tooth|Look at the jagged leaves. This map is shaped like its seed head.
chief|13|ine:*kaput>la:caput>fro:chief=head|
chef|19|ine:*kaput>la:caput>fro:chief>fr:chef=head of the kitchen|Borrowed twice, 500 years apart.
achieve|14|ine:*kaput>la:caput>fro:achever=to bring to a head|
cabbage|15|fro:caboche=head|
pedigree|15|ine:*pṓds>la:pes>fro:pied de grue=crane's foot|The branching lines on a family tree looked like a bird's footprint.
garden|13|gem:*gardaz>fro:gardin|Yard stayed in England. Its cousin went to France and came back as garden.
mortgage|14|fro:mort gage=dead pledge|
curfew|14|fro:cuevrefeu=cover the fire|An evening bell told people to put out their hearths.
sabotage|20|fr:sabot=wooden shoe>fr:saboter=to bungle|The tale of clogs thrown into machines is probably a later invention.
bureau|17|fro:burel=coarse cloth>fr:bureau=desk|The cloth covered a desk, the desk filled an office, the office ran a government.
denim|17|fr:serge de Nîmes=cloth from Nîmes|
mayday|20|fr:m'aidez=help me|
etiquette|18|fro:estiquette=label>fr:étiquette|
ticket|16|fro:estiquette|
restaurant|19|fr:restaurant=restoring|First a restoring broth, then the place that sold it.
puny|16|fro:puisné=born later|
toilet|16|fr:toile=cloth>fr:toilette=little cloth|The cloth on a dressing table, then dressing, then the room, then the fixture.
biscuit|14|fro:bescuit=twice cooked|
souvenir|18|fr:souvenir=to remember|
parachute|18|fr:parachute=guard against a fall|
camouflage|20|fr:camoufler=to disguise|
jeopardy|14|fro:jeu parti=divided game|An evenly balanced game could go either way.
silhouette|18|fr:Silhouette=a finance minister|Étienne de Silhouette was known for penny-pinching. A cheap paper portrait took his name.

## romance
alarm|14|it:all'arme=to arms!>fro:alarme|
quarantine|17|it:quaranta=forty>it:quarantina=forty days|Ships waited offshore of Venice during outbreaks of plague.
bankrupt|16|it:banca=bench>it:banca rotta=broken bench|Moneylenders worked from a bench.
bank|15|it:banca|
volcano|17|la:Vulcanus=god of fire>it:vulcano|
influenza|18|it:influenza=influence|Epidemics were put down to the influence of the stars.
fiasco|19|it:fiasco=flask|Why a bottle came to mean a flop on stage is still a mystery.
vermicelli|17|it:vermicelli=little worms|
piano|18|it:piano e forte=soft and loud|Unlike a harpsichord, it could play both.
ballot|16|it:ballotta=little ball|Venetians voted by dropping balls into a box.
graffiti|19|it:graffio=scratch>it:graffiti=scratchings|
confetti|19|it:confetti=sweets|Italian carnival crowds threw sugared almonds, then paper.
zany|16|it:Zanni=a stock clown|A Venetian form of Gianni, or Johnny.
umbrella|17|la:umbra=shade>it:ombrello=little shade|Made for sun, not rain.
ghetto|17|it:ghetto=probably a foundry|The Jewish quarter of Venice was set up near an old foundry.
canyon|19|akk:qanû=reed>grc:kánna=reed>la:canna=reed, tube>es:cañón=tube|
cannon|15|akk:qanû>grc:kánna>la:canna>it:cannone=big tube|
mosquito|16|es:mosca=fly>es:mosquito=little fly|
siesta|17|la:sexta=sixth hour>es:siesta|Six hours after dawn is noon.
vanilla|17|la:vagina=sheath>es:vainilla=little pod|
armadillo|16|es:armadillo=little armoured one|
alligator|16|la:lacertus=lizard>es:el lagarto=the lizard|
cockroach|17|es:cucaracha|English speakers reshaped it into two words that they knew.
guerrilla|19|es:guerra=war>es:guerrilla=little war|
cargo|17|cel:*karros=wagon>la:carrus=wagon>es:cargar=to load|
marmalade|16|grc:melímēlon=honey apple>pt:marmelada=quince jam|
flamingo|16|pt:flamengo|
fetish|17|la:facticius=made by art>pt:feitiço=charm|
cobra|17|la:colubra=snake>pt:cobra de capello=hooded snake|

## arabic
coffee|16|ar:qahwa>tr:kahve>nl:koffie|From Yemen to Istanbul to Amsterdam to London, changing a little at each port.
alcohol|15|ar:al-kuḥl=powdered eye make-up>ml:alcohol=fine essence|It meant a fine powder, then a refined spirit.
algebra|16|ar:al-jabr=mending of broken parts>ml:algebra|In Spain an algebrista could also be a bonesetter.
algorithm|17|ar:al-Khwārizmī=a mathematician>ml:algorismus|He worked in Baghdad in the 9th century.
zero|16|ar:ṣifr=empty>ml:zephirum>it:zero|
cipher|14|ar:ṣifr>fro:cifre=zero|Zero and cipher are the same word, by two roads.
sofa|17|ar:ṣuffa=stone bench>tr:sofa|
cotton|14|ar:quṭn>fro:coton|
magazine|16|ar:makhāzin=storehouses>it:magazzino>fr:magasin|First a warehouse, then a store of ammunition, then a store of articles.
admiral|13|ar:amīr=commander>fro:amirail|
assassin|16|ar:ḥashīshī=hashish user>ml:assassinus|An insult used by enemies of a medieval sect. It is not evidence that they took the drug.
giraffe|16|ar:zarāfa>it:giraffa|
lemon|14|fa:līmū=citrus>ar:laymūn>fro:limon|
syrup|14|ar:shariba=to drink>ar:sharāb=a drink>ml:siropus|
sherbet|17|ar:shariba>ar:sharba=a drink>tr:şerbet|
sorbet|16|ar:shariba>ar:sharba>tr:şerbet>it:sorbetto|
mattress|13|ar:maṭraḥ=place where something is thrown>it:materasso>fro:materas|Cushions thrown on the floor.
tariff|16|ar:taʿrīf=notification>it:tariffa|
safari|19|ar:safar=journey>sw:safari|
monsoon|16|ar:mawsim=season>pt:monção|
ghoul|18|ar:ghūl=desert demon|
artichoke|16|ar:al-kharshūf>es:alcarchofa>it:articiocco|
apricot|16|la:praecox=early ripe>grc:praikókion>ar:al-barqūq>ca:abrecoc|Latin to Greek to Arabic to Catalan, and home again.
alcove|17|ar:al-qubba=the vault>es:alcoba|
elixir|14|grc:xḗrion=drying powder>ar:al-iksīr>ml:elixir|
alchemy|14|grc:khymeía=mixing metals>ar:al-kīmiyāʾ>ml:alchimia|
chemistry|17|grc:khymeía>ar:al-kīmiyāʾ>ml:alchimia|Drop the al- and it becomes a science.
jar|16|ar:jarra=clay pot>fr:jarre|
carat|15|grc:kerátion=carob seed>ar:qīrāṭ>it:carato|Carob seeds were used as tiny weights.
checkmate|14|peo:xšāyaθiya=king>fa:shāh=king>fa:shāh māt=the king is helpless>ar:shāh māta>fro:eschec mat|
chess|13|peo:xšāyaθiya>fa:shāh>fro:eschecs|
paradise|12|ave:pairidaēza=walled enclosure>grc:parádeisos=park>la:paradisus|A walled garden, before it was heaven.
bazaar|16|fa:bāzār=market|
caravan|16|fa:kārvān=group of travellers>fr:caravane|
van|19|fa:kārvān>fr:caravane|Just the end of caravan.
kiosk|17|fa:kūshk=pavilion>tr:köşk>it:chiosco>fr:kiosque|
shawl|17|fa:shāl>hi:śāl|
turban|16|fa:dulband>tr:tülbent=gauze, turban>fr:turbant|
tulip|16|fa:dulband>tr:tülbent>fr:tulipe|The flower looked like a turban.
yogurt|17|tr:yoğurt=thickened|
magic|14|peo:maguš=priest>grc:mágos=Persian priest>la:magica|
azure|14|fa:lājward=a place where lapis was mined>ar:lāzaward>fro:azur|
peach|14|grc:persikón=Persian fruit>la:persicum>fro:pesche|
tabby|17|ar:ʿattābī=striped silk>fr:tabis|A silk named for a district of Baghdad. Cats got the name later.
horde|16|tr:ordu=camp>pl:horda|

## india
yoga|19|ine:*yewg->sa:yoga=union, yoking|
chakra|19|ine:*kʷékʷlos>sa:cakra=wheel|
punch|17|ine:*pénkʷe>sa:pañca=five>hi:pā̃c=five|The drink, probably for its five ingredients. The other punch is unrelated.
pyjamas|19|ine:*pṓds>fa:pāy=foot, leg>hi:pāy-jāma=leg garment|
sugar|13|sa:śarkarā=grit, gravel>fa:shakar>ar:sukkar>fro:sucre|
candy|14|sa:khaṇḍa=broken piece>fa:qand>ar:qandī>fro:sucre candi|
orange|14|sa:nāraṅga=orange tree>fa:nārang>ar:nāranj>fro:orenge|The fruit came first. Before it arrived, English called the colour yellow-red.
ginger|0|sa:śṛṅgavera>grc:zingíberis>la:zingiber>ang:gingifer|The Sanskrit reshapes an older Dravidian word, related to Tamil iñci, ginger.
pepper|0|sa:pippalī=long pepper>grc:péperi>la:piper>ang:pipor|
crimson|15|sa:kṛmi=worm>ar:qirmiz=red dye insect>es:cremesín|
lilac|17|sa:nīla=dark blue>fa:nīlak=bluish>ar:līlak>fr:lilac|
aniline|19|sa:nīla>ar:an-nīl=indigo>pt:anil=indigo>de:Anilin|
opal|16|sa:upala=stone>grc:opállios>la:opalus|
shampoo|18|hi:cāmpo=press! massage!|It was a head massage before it was a soap.
bungalow|17|hi:banglā=in the Bengal style|
jungle|18|sa:jaṅgala=dry land>hi:jaṅgal=wild land|
loot|18|hi:lūṭ=plunder|
thug|19|hi:ṭhag=swindler|Where the Hindi word came from is uncertain.
juggernaut|17|sa:Jagannātha=lord of the world>hi:Jagannāth|A god whose huge chariot is pulled through the streets of Puri.
avatar|18|sa:avatāra=descent of a god|
karma|18|sa:karman=action|
nirvana|19|sa:nirvāṇa=blown out|As with a flame.
guru|17|sa:guru=heavy, weighty|
bandana|18|sa:bandhana=tying>hi:bāndhnū=tie-dye|
cot|17|hi:khāṭ=bedstead|
chutney|19|hi:caṭnī=something licked|
dinghy|19|hi:ḍīṅgī=small boat|
khaki|19|fa:khāk=dust>hi:khākī=dusty|
catamaran|17|ta:kaṭṭumaram=tied wood|
curry|16|ta:kaṟi=sauce for rice|
mango|16|ta:māṅkāy>ms:mangga>pt:manga|The stop in Malay is possible, not certain.
pariah|17|ta:paṟaiyar=drummers|
mongoose|17|mr:muṅgūs|No relation to goose. More than one are mongooses.
Zen|18|sa:dhyāna=meditation>zh:chán>ja:zen|India to China to Japan, along with the practice itself.

## asia
tea|17|zh:chá=tea>nan:tê>ms:teh>nl:thee|Countries supplied by sea from Fujian mostly say tea.
chai|20|zh:chá>fa:chāy>hi:cāy=tea|Countries supplied overland mostly say chai.
ketchup|17|nan:kê-tsiap=fish brine>ms:kecap=soy sauce|The route is probable, not proven. It had no tomatoes for its first hundred years or so in English.
tycoon|19|zh:dàjūn=great lord>ja:taikun|A title used for the shogun when writing to foreigners.
tsunami|19|ja:tsunami=harbour wave|
emoji|20|ja:emoji=picture character|Any likeness to emotion is a coincidence.
karaoke|20|ja:karaoke=empty orchestra|
origami|20|ja:origami=folded paper|
futon|19|ja:futon|
soy|17|zh:jiàngyóu=sauce oil>ja:shōyu>nl:soja|
honcho|20|zh:bānzhǎng=squad leader>ja:hanchō|
tofu|18|zh:dòufu=fermented beans>ja:tōfu|
rickshaw|19|ja:jinrikisha=person-powered vehicle|
sushi|19|ja:sushi=sour|It names the vinegared rice, not the fish.
haiku|19|ja:haiku=light verse|
ninja|20|ja:ninja=one who endures|
kung fu|20|zh:gōngfu=skill gained by effort|
gung-ho|20|zh:gōnghé=work together|Cut down from the name of the Chinese Industrial Cooperatives, then taken up by US Marines in the Second World War.
wok|20|yue:wohk=pan|
ginkgo|18|zh:yínxìng=silver apricot>ja:ginkyō|The odd -kg- spelling is thought to be an old copying slip.
lychee|16|yue:laihjī|
feng shui|18|zh:fēngshuǐ=wind and water|
kowtow|19|zh:kòutóu=to knock the head|
brainwash|20|zh:xǐnǎo=to wash the brain|Translated piece by piece.
dim sum|20|yue:dím sām=touch the heart|

## pacific
orangutan|17|ms:orang hutan=person of the forest|
amok|17|ms:amuk=frenzied attack|
gong|16|ms:gong|Named for the sound it makes.
bamboo|16|ms:bambu>pt:bambu>nl:bamboe|
compound|17|ms:kampung=enclosure, village|The walled kind, probably. The chemical kind is Latin.
cockatoo|17|ms:kakatua>nl:kaketoe|
sarong|19|ms:sarung=sheath|
gecko|18|ms:gekoq|An imitation of its call.
rattan|17|ms:rotan|
paddy|17|ms:padi=rice in the husk|
boondocks|20|tl:bundok=mountain|
taboo|18|to:tapu=sacred, forbidden|Noted down by James Cook in Tonga.
tattoo|18|ty:tatau=mark|The military drumbeat kind is Dutch.
ukulele|19|haw:ʻukulele=jumping flea|
wiki|20|haw:wikiwiki=quick|Named after the Wiki Wiki bus at Honolulu airport.
aloha|19|haw:aloha=love, greeting|
hula|19|haw:hula=dance|
kiwi|19|mi:kiwi|The bird first, then the people, then the fruit.
kangaroo|18|aus:gangurru=a large grey kangaroo|From Guugu Yimithirr. It never meant "I don't know".
boomerang|19|aus:bumarang|Probably from a language of the Sydney area, though the early records are unclear.
koala|18|aus:gula|
wombat|18|aus:wambad|
dingo|18|aus:dingu=tame dog|
budgerigar|19|aus:gidjirrigaa|Probably from Gamilaraay.

## americas
chocolate|17|nah:chocolātl=cacao drink>es:chocolate|
cocoa|18|nah:cacahuatl=cacao bean>es:cacao|
tomato|17|nah:tomatl=swelling fruit>es:tomate|
avocado|17|nah:āhuacatl>es:aguacate|
guacamole|20|nah:āhuacatl>nah:āhuacamōlli=avocado sauce>es:guacamole|
chilli|17|nah:chīlli>es:chile|
coyote|18|nah:coyōtl>es:coyote|
ocelot|18|nah:ōcēlōtl=jaguar>fr:ocelot|
hurricane|16|tnq:hurakán=storm>es:huracán|
barbecue|17|tnq:barbakoa=raised wooden frame>es:barbacoa|
hammock|16|tnq:hamaka>es:hamaca|
canoe|16|tnq:kanoa>es:canoa|
potato|16|tnq:batata=sweet potato>es:patata|
tobacco|16|tnq:tabako>es:tabaco|
maize|16|tnq:mahiz>es:maíz|
iguana|16|tnq:iwana>es:iguana|
savanna|16|tnq:zabana=treeless plain>es:sabana|
llama|17|qu:llama>es:llama|
condor|17|qu:kuntur>es:cóndor|
puma|18|qu:puma>es:puma|
quinoa|17|qu:kinwa>es:quinua|
jerky|19|qu:ch'arki=dried meat>es:charqui|
jaguar|17|tup:jaguara=beast of prey>pt:jaguar|
piranha|19|tup:piranha=tooth fish>pt:piranha|
toucan|16|tup:tukana>fr:toucan|
cashew|16|tup:akaîu>pt:caju|
petunia|19|tup:petyma=tobacco>fr:petun|Petunias are relatives of tobacco.
raccoon|17|alg:aroughcun=one that scratches with its hands|From Powhatan, written down in early Virginia.
moose|17|alg:moos=one that strips off bark|
skunk|17|alg:seganku=one that squirts|
opossum|17|alg:apasum=white animal|
squash|17|alg:askutasquash=eaten green|The vegetable, from Narragansett.
moccasin|17|alg:makasin=shoe|
pecan|18|alg:pakan=nut you crack with a stone>fr:pacane|
toboggan|19|alg:topaghan=sledge>fr:tabaganne|
chipmunk|19|alg:ajidamoo=one that comes down trees headfirst|
kayak|18|iu:qajaq|It reads the same in both directions.
igloo|19|iu:iglu=house|Any house, not only a snow one.
anorak|20|iu:annoraaq|

## africa
adobe|18|egy:ḏbt=brick>ar:aṭ-ṭūb=the brick>es:adobe|It has meant a mud brick for more than 4,000 years.
ebony|14|egy:hbny>grc:ébenos>la:ebenus|
ivory|13|egy:ꜣbw=elephant, ivory>la:ebur>fro:ivurie|
oasis|17|egy:wḥꜣt>grc:óasis>la:oasis|
pharaoh|0|egy:pr-ꜥꜣ=great house>he:parʿōh>grc:pharaṓ>la:pharao|The palace stood for the person in it, as when we say "the White House said".
gum|13|egy:qmyt>grc:kómmi>la:gummi>fro:gome|The sticky sort. The gums in your mouth are Old English.
paper|14|grc:pápyros=papyrus reed>la:papyrus>fro:papier|The Greek word may itself be Egyptian.
banana|16|afr:banaana>pt:banana|Probably from Wolof or a neighbouring language.
yam|16|afr:nyami=to eat>pt:inhame|From Wolof, Fula or a close relative.
okra|17|afr:ọ́kụ̀rụ̀|From Igbo.
zombie|18|kg:nzumbi=spirit, fetish|Kikongo and Kimbundu both have close matches. It came by way of Haiti.
chimpanzee|18|kg:ci-mpenzi=ape>fr:chimpanzé|
tsetse|19|kg:tsetse=fly|From Tswana.
impala|19|kg:impala|From Zulu.
gnu|18|khi:gnu>nl:gnoe|
aardvark|18|nl:aarde=earth>af:aardvark=earth pig|
trek|19|nl:trekken=to pull>af:trek=ox-wagon journey|

## levant
cane|14|akk:qanû>grc:kánna>la:canna>fro:cane|
canal|15|akk:qanû>grc:kánna>la:canna>la:canalis=pipe, groove|
channel|13|akk:qanû>grc:kánna>la:canna>la:canalis>fro:chanel|
canon|0|akk:qanû>grc:kánna>grc:kanṓn=measuring rod, rule>la:canon|A straight reed made a ruler. A ruler made a rule.
alphabet|16|sem:ʾālep=ox>grc:álpha=the letter A>grc:alphábētos>la:alphabetum|Turn a capital A upside down to see the ox's head and horns.
cider|13|he:šēkār=strong drink>grc:síkera>la:sicera>fro:cidre|The Hebrew word is a relative of Akkadian šikaru, beer.
sack|0|he:śaq=sackcloth>grc:sákkos>la:saccus>ang:sacc|The Greeks took it from a Semitic language, most likely Phoenician. The Hebrew form is a close relative, and Akkadian had saqqu.
cumin|0|akk:kamūnu>grc:kýminon>la:cuminum>ang:cymen|
sabbath|0|he:šabbāt=rest>grc:sábbaton>la:sabbatum|
sabbatical|17|he:šabbāt>grc:sábbaton>grc:sabbatikós=of the sabbath|
amen|0|he:ʾāmēn=truly>grc:amḗn>la:amen|
jubilee|14|he:yōḇēl=ram's horn>grc:iōbēlaîos>la:jubilaeus>fro:jubile|A ram's horn trumpet announced the fiftieth year.
messiah|14|he:māšîaḥ=anointed>grc:messías|
hallelujah|16|he:hallelū-yāh=praise God|
camel|0|he:gāmāl=camel>grc:kámēlos>la:camelus|The Greek came from a Semitic language, though perhaps not Hebrew itself.
cinnamon|14|he:qinnāmôn>grc:kinnámōmon>la:cinnamomum>fro:cinamone|Greek writers credited the Phoenicians. The Hebrew word is a close relative.
sapphire|13|he:sappîr>grc:sáppheiros>la:sapphirus>fro:safir|
behemoth|14|he:bəhēmôt=beasts|
leviathan|14|he:liwyāṯān=sea monster>la:leviathan|
shibboleth|14|he:šibbōleṯ=ear of corn|In the Book of Judges, enemies were caught because they could not say it.
kosher|19|he:kāšēr=fit, proper>yi:kosher|
chutzpah|19|he:ḥuṣpā=insolence>yi:khutspe|
abbot|0|arc:ʾabbā=father>grc:abbâs>la:abbas>ang:abbod|

## dutch
kindergarten|19|de:Kindergarten=children's garden|
hamster|17|goh:hamastro>de:Hamster|
noodle|18|de:Nudel|
poodle|18|de:Pudelhund=puddle dog|Poodles were bred to fetch from water.
dollar|16|de:Joachimsthaler=coin from Joachim's valley>nl:daler|
cobalt|17|de:Kobold=goblin>de:Kobalt|Miners blamed goblins for ore that made them ill.
nickel|18|de:Kupfernickel=copper demon>sv:nickel|It looked like copper ore, but no copper came out.
quartz|18|de:Quarz|
poltergeist|19|de:Poltergeist=noisy ghost|
rucksack|19|de:Rucksack=back sack|
wanderlust|20|de:Wanderlust=desire to hike|
glitch|20|yi:glitsh=a slip|
bagel|20|yi:beygl=ring|
klutz|20|yi:klots=wooden block|
cookie|18|nl:koek=cake>nl:koekje=little cake|
boss|17|nl:baas=master|
yacht|16|nl:jacht=hunt>nl:jachtschip=chasing ship|
landscape|16|nl:landschap=region|Dutch painters made it a kind of picture.
easel|16|nl:ezel=donkey|It carries the load.
coleslaw|18|nl:koolsla=cabbage salad|
frolic|16|nl:vrolijk=cheerful|
Santa Claus|18|nl:Sinterklaas=Saint Nicholas|
walrus|17|nl:walrus=whale horse|
gin|18|la:juniperus=juniper>nl:jenever=juniper>nl:genever|
brandy|17|nl:brandewijn=burnt wine|
iceberg|18|nl:ijsberg=ice mountain|
poppycock|19|nl:pappekak=soft dung|
skipper|14|nl:schip=ship>nl:schipper|
wildebeest|19|nl:wild beest=wild beast>af:wildebees|

## celtic
whiskey|18|ine:*wódr̥>ga:uisce=water>ga:uisce beatha=water of life|
clan|15|la:planta>ga:cland=offspring>gd:clann=children|A Latin plant took root in Gaelic, and grew a family.
car|14|cel:*karros>la:carrus>fro:carre=wheeled vehicle|
carry|14|cel:*karros>la:carrus>fro:carier=to move by cart|
career|16|cel:*karros>la:carrus>fr:carrière=racecourse|
chariot|14|cel:*karros>la:carrus>fro:chariot|
charge|13|cel:*karros>la:carrus>la:carricare=to load a wagon>fro:chargier|
slogan|16|gd:sluagh-ghairm=battle cry|
galore|17|ga:go leór=enough, plenty|
smithereens|19|ga:smidiríní=little bits|Probably Irish, although the Irish word is recorded later than the English one.
bog|14|ga:bog=soft|
trousers|17|ga:triubhas=close-fitting shorts|Its earlier history is uncertain, and may lead back to Old French.
loch|14|gd:loch=lake|
glen|15|gd:gleann=valley|
cairn|16|gd:càrn=heap of stones|
banshee|18|ga:bean sídhe=woman of the fairy mound|
bard|15|gd:bàrd=poet|
leprechaun|17|ga:leipreachán=small body|
penguin|16|cy:pen gwyn=white head|A likely guess, not a certainty. Penguins have black heads, but the name seems to have belonged first to the great auk.
corgi|20|cy:corgi=dwarf dog|
flannel|14|cy:gwlân=wool|

## east
vodka|19|ine:*wódr̥>ru:voda=water>ru:vodka=little water|Whiskey, vodka and water are one word.
tsar|16|la:Caesar=family name of Julius Caesar>ru:tsar'|
kaiser|19|la:Caesar>de:Kaiser|
robot|20|cs:robota=forced labour|From Karel Čapek's play R.U.R. His brother Josef suggested the word.
pistol|16|cs:píšťala=pipe>de:Pistole>fr:pistole|The Czech pipe is the leading theory, not a settled one.
howitzer|17|cs:houfnice=catapult>de:Haubitze>nl:houwitser|
vampire|18|sh:vampir>de:Vampir>fr:vampire|
cravat|17|sh:Hrvat=a Croat>fr:cravate|Croatian soldiers wore scarves, and Paris copied them.
coach|16|hu:kocsi=from the village of Kocs>de:Kutsche>fr:coche|A tutor "carries" a student through an exam, hence the sports kind.
hussar|16|hu:huszár=light horseman|
goulash|19|hu:gulyás=herdsman|
paprika|19|sh:papar=pepper>hu:paprika|
mammoth|17|ru:mamont|
sputnik|20|ru:sputnik=travelling companion|
steppe|17|ru:step'|
sable|13|ru:sobol'>fro:sable|
babushka|19|ru:babushka=grandmother|
polka|19|cs:polka|
slave|13|ml:Sclavus=a Slav>fro:esclave|So many Slavic people were enslaved in the early Middle Ages that their name became the word.
sauna|19|fi:sauna|
parka|18|nen:parka=skin coat>ru:parka|

## coined
sandwich|18|en:Earl of Sandwich=John Montagu, 1718 to 1792|He is said to have wanted a meal that he could eat with one hand.
serendipity|18|en:Serendip=old name for Sri Lanka|Horace Walpole coined it in 1754, after a tale of three lucky princes.
boycott|19|en:Captain Boycott=a land agent in Ireland|His neighbours refused to deal with him in 1880.
cardigan|19|en:Earl of Cardigan=James Brudenell|
quark|20|en:Three quarks for Muster Mark=a line in Finnegans Wake|Murray Gell-Mann had the sound first, then found the spelling in Joyce.
chortle|19|en:chuckle + snort=Lewis Carroll's blend|
gas|17|grc:kháos=void>nl:gas|The chemist Jan Baptist van Helmont wrote down chaos as a Dutch speaker heard it.
jeans|19|en:Gene fustian=cloth from Genoa|
bikini|20|en:Bikini Atoll=nuclear test site|The swimsuit appeared days after the first test there in 1946.
nicotine|19|fr:Jean Nicot=ambassador who sent tobacco to Paris>fr:nicotine|
dunce|16|en:Duns Scotus=a brilliant philosopher|His rivals mocked his followers, and the insult stuck to the wrong man.
maverick|19|en:Samuel Maverick=a Texan who left his cattle unbranded|
mesmerise|19|de:Franz Mesmer=a physician|
saxophone|19|fr:Adolphe Sax=an instrument maker|
scuba|20|en:S.C.U.B.A.=self-contained underwater breathing apparatus|
laser|20|en:L.A.S.E.R.=light amplification by stimulated emission of radiation|
radar|20|en:R.A.D.A.R.=radio detection and ranging|
meme|20|grc:mímēma=something imitated|Richard Dawkins trimmed it to rhyme with gene, in 1976.
tuxedo|19|alg:Tuxedo=a place name in New York|
pixel|20|en:pix + element=picture element|
smog|20|en:smoke + fog=a blend|
brunch|19|en:breakfast + lunch=a blend|
blurb|20|en:Miss Belinda Blurb=an invented woman|Gelett Burgess put her on a joke book jacket in 1907.
nerd|20|en:nerd=a creature in Dr. Seuss, 1950|The creature is the first in print. Whether it is the source is unproven.
`;
