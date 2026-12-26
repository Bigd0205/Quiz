/* Subjects a room will have heard of. The questions about them are still written live from Wikipedia. */
const KNOWN3={
 scotPlace:{q:'Which Scottish place is this?',t:['Edinburgh Castle','Stirling Castle','Loch Ness','Loch Lomond','Ben Nevis','Arthur\'s Seat','Isle of Skye','Isle of Arran','Ailsa Craig','St Andrews','Glen Coe','Forth Bridge','Falkirk Wheel','The Kelpies','Glenfinnan Viaduct','Eilean Donan','Skara Brae','Iona','Staffa','Orkney','Shetland','Tobermory, Mull','Oban','Inverness','Dundee','Aberdeen','Paisley, Renfrewshire','Kilmarnock','Ayr','John o\' Groats','Cairngorms','Balmoral Castle','Culzean Castle','Rosslyn Chapel','Royal Mile','Kelvingrove Art Gallery and Museum','Hampden Park','Celtic Park','Ibrox Stadium','Murrayfield Stadium','Gretna Green','Glasgow Subway']},
 scotPerson:{q:'Which Scot is this?',t:['Robert Burns','Walter Scott','Robert Louis Stevenson','Arthur Conan Doyle','J. M. Barrie','William Wallace','Robert the Bruce','Mary, Queen of Scots','Charles Edward Stuart','Rob Roy MacGregor','Flora MacDonald','Alexander Graham Bell','John Logie Baird','Alexander Fleming','James Watt','Adam Smith','David Livingstone','Andrew Carnegie','John Muir','Charles Rennie Mackintosh','Sean Connery','Billy Connolly','Ewan McGregor','David Tennant','Gerard Butler','James McAvoy','Robbie Coltrane','Annie Lennox','Lewis Capaldi','Susan Boyle','Andy Murray','Chris Hoy','Alex Ferguson','Kenny Dalglish','Jackie Stewart','Stephen Hendry','Irvine Welsh','Ian Rankin','Lorraine Kelly','Gordon Ramsay']},
 scotCulture:{q:'What is being described?',t:['Haggis','Irn-Bru','Shortbread','Cullen skink','Cranachan','Tablet (confectionery)','Arbroath smokie','Scotch whisky','Scotch pie','Kilt','Sporran','Tartan','Ceilidh','Hogmanay','Burns supper','Highland games','Caber toss','Shinty','Curling','Up Helly Aa','Loch Ness Monster','Selkie','Greyfriars Bobby','Stone of Scone','Flower of Scotland','Auld Lang Syne','Highland cattle','Still Game','Taggart','Rab C. Nesbitt','Deep-fried Mars bar','Edinburgh Festival Fringe','Old Firm','Scottish Gaelic','Munro']},
 ukPlace:{q:'Which place is this?',t:['Big Ben','Tower of London','Buckingham Palace','Stonehenge','Hadrian\'s Wall','Windsor Castle','White Cliffs of Dover','Lake District','Angel of the North','Blackpool Tower','Cheddar Gorge','Snowdon','Cardiff Castle','Portmeirion','Giant\'s Causeway','Titanic Belfast','Blarney Stone','Cliffs of Moher','Guinness Storehouse','River Thames','Canterbury Cathedral','York Minster','Land\'s End','Wembley Stadium','Old Trafford','Eden Project','Alton Towers','Hampton Court Palace','Jurassic Coast','Cavern Club']},
 ukPerson:{q:'Who is this?',t:['Winston Churchill','Florence Nightingale','Isambard Kingdom Brunel','Queen Victoria','Henry VIII','Guy Fawkes','Emmeline Pankhurst','Charles Darwin','Isaac Newton','Alan Turing','Stephen Hawking','William Shakespeare','Charles Dickens','Jane Austen','Agatha Christie','Roald Dahl','Beatrix Potter','J. K. Rowling','J. R. R. Tolkien','David Attenborough','James Cook','Francis Drake','Horatio Nelson','Oscar Wilde','C. S. Lewis','George Best','Mo Farah','Bobby Moore','Tim Berners-Lee','Michael Faraday','Rosalind Franklin','Banksy','Terry Wogan','Mary Berry']},
 ukCulture:{q:'What is being described?',t:['Fish and chips','Yorkshire pudding','Sunday roast','Cornish pasty','Marmite','Full breakfast','Guinness','Irish stew','Welsh rarebit','Eton mess','Morris dance','Pantomime','Guy Fawkes Night','Shrove Tuesday','Trooping the Colour','Grand National','The Boat Race','Glastonbury Festival','The Beano','Punch and Judy','Premier League','Coronation Street','EastEnders','Blue Peter','Doctor Who','The Archers','Mini','Red telephone box','Riverdance','Saint Patrick\'s Day','Shipping Forecast','Sticky toffee pudding']},
 people:{q:'Who is this?',t:['Walt Disney','Steven Spielberg','Cleopatra','Julius Caesar','Napoleon','Joan of Arc','Leonardo da Vinci','Michelangelo','Wolfgang Amadeus Mozart','Ludwig van Beethoven','Galileo Galilei','Nikola Tesla','Thomas Edison','Henry Ford','Steve Jobs','Bill Gates','Arnold Schwarzenegger','Harrison Ford','Morgan Freeman','Julia Roberts','Will Smith','Michael Jackson','Madonna','Bob Marley','John Lennon','Paul McCartney','Tina Turner','Diana Ross','Michael Jordan','Tiger Woods','Roger Federer','Diego Maradona','Cristiano Ronaldo','Jesse Owens','Buzz Aldrin','Yuri Gagarin','Rosa Parks','Mother Teresa','Coco Chanel','Salvador Dalí','Andy Warhol','Alfred Hitchcock','Bruce Lee','Robin Williams','Eddie Murphy','Whoopi Goldberg','Cher','Bruce Springsteen']}
};
const SEASON3={
 christmas:['Christmas tree','Mistletoe','Christmas pudding','Mince pie','Advent calendar','Christmas cracker','The Nutcracker','Santa Claus','Rudolph the Red-Nosed Reindeer','Christmas card','Boxing Day','Yule log','Eggnog','Gingerbread house','Brussels sprout','Poinsettia','Tinsel','The Snowman','Elf (film)','Home Alone','Candy cane','Snowman','Royal Christmas Message','Christmas jumper','Secret Santa','Pantomime','A Christmas Carol','Panettone','Stollen','Mulled wine','Nativity play','Krampus','Fairytale of New York','Last Christmas','Christmas stocking'],
 halloween:['Jack-o\'-lantern','Trick-or-treating','Apple bobbing','Witch','Vampire','Werewolf','Zombie','Ghost','Dracula','Frankenstein','Mummy','Samhain','Banshee','Guising','Candy apple','Day of the Dead','Black cat','Haunted house','Cauldron','Ouija','Poltergeist','Scarecrow','Halloween costume','Bat','Pumpkin','Thriller (song)','Ghostbusters','Hocus Pocus (1993 film)','Tarantula','Loch Ness Monster'],
 hogmanay:['Hogmanay','Auld Lang Syne','First-foot','Black bun','Up Helly Aa','Stonehaven','New Year\'s resolution','Champagne','Fireworks','Shortbread','Scotch whisky','Ceilidh','Jools\' Annual Hootenanny','Times Square Ball','Still Game','Haggis','Burning of the Clavie','New Year\'s Day','Big Ben','Bagpipes','Edinburgh Castle','Royal Mile','Hangover','Calendar','Only an Excuse?','Rod Stewart','January','Old Firm'],
 burns:['Robert Burns','Burns supper','Tam o\' Shanter (poem)','Auld Lang Syne','To a Mouse','Haggis','Address to a Haggis','Ae Fond Kiss','A Red, Red Rose','Alloway','Burns Cottage','Brig o\' Doon','Dumfries','Mauchline','Ellisland Farm','Rutabaga','Scots language','Bagpipes','Kilt','Scotch whisky','Poems, Chiefly in the Scottish Dialect','Jean Armour','Scots Wha Hae','Cutty-sark (witch)','Kilmarnock','Ayr','Cock a leekie','Cranachan','Tartan']
};
const wikiSrc3=p=>wsrc(p.title);
/* builds clue and fill-the-year questions about a set of named subjects */
async function knownRound3(groups,n,ctx,opts={}){
 const used=new Set(ctx.used||[]),cand=fresh(groups.flatMap(g=>g.t.map(t=>({g,t}))),x=>'cl:'+x.t).filter(x=>!used.has('cl:'+x.t)&&!(ctx.family&&FAMILY_SKIP.has(x.t))).slice(0,Math.max(20,Math.ceil(n*1.8)));
 const data=await wiki(cand.map(x=>x.t),['extracts']),out=[],hard=ctx.difficulty==='hard'||ctx.difficulty==='expert';
 for(const {g,t} of cand){
  if(out.length>=n)break;const p=data[t];if(!p)continue;
  let q=out.length%4===3?cloze(p,t):null;
  if(q)q.key='cl:'+t;
  else{const c=clue(p,t,hard);if(!c||!c.includes('_____')&&!hard)continue;q=mc(g.q,noBr(t),others(g.t,t),{body:c,key:'cl:'+t,src:wikiSrc3(p)})}
  q.category=opts.category||g.c||'General knowledge';out.push(q);
 }
 return out;
}
const pool3=(k,c)=>({...POOLS[k],c});
/* which subjects answer to which category tick box */
const CATEGORY3={
 'Scotland':()=>[KNOWN3.scotPlace,KNOWN3.scotPerson,KNOWN3.scotCulture],
 'UK & Ireland':()=>[KNOWN3.ukPlace,KNOWN3.ukPerson,KNOWN3.ukCulture],
 'Geography':()=>[pool3('landmark')],'Science':()=>[pool3('space'),pool3('invention'),pool3('animal')],
 'History':()=>[KNOWN3.ukPerson,KNOWN3.people],'Sport':()=>[pool3('sport')],'Music':()=>[pool3('instrument')],
 'Film & TV':()=>[pool3('tv')],'Food & Drink':()=>[pool3('food')],'Arts & Words':()=>[pool3('book'),pool3('painting')],
 'General knowledge':()=>[pool3('invention'),pool3('animal'),pool3('food'),KNOWN3.people]
};
async function liveWiki2(n,ctx,only){
 const labels=only?.length?only:ctx.categories?.length?ctx.categories:CATEGORIES2;
 const groups=labels.flatMap(l=>(CATEGORY3[l]||CATEGORY3['General knowledge'])().map(g=>({...g,c:l})));
 return knownRound3(groups,n,ctx);
}
async function seasonalRound3(n,c){
 let k=c.season3;if(!SEASON3[k])k=Object.keys(seasons3).find(x=>seasons3[x]===seasonName3('auto'));
 return knownRound3([{q:'What or who is being described?',t:SEASON3[k]}],n,c,{category:seasons3[k]});
}
async function peopleRound3(type,n,ctx){
 const prefix=type==='before'?'before3:':'person3:',names=[...new Set([...POOLS.famous.t,...KNOWN3.people.t,...KNOWN3.scotPerson.t,...KNOWN3.ukPerson.t,...CELEBS])];
 const cand=fresh(names,t=>prefix+t).filter(t=>!(ctx.used||[]).includes(prefix+t)).slice(0,60),data=await wiki(cand,['extracts','description']),ok=cand.filter(t=>data[t]?.extract),out=[];
 for(const t of ok){
  if(out.length>=n)break;const p=data[t],job=jobOf(p),name=noBr(t);
  const lines=sentences(p.extract).map(x=>redact(x,t)).filter(x=>x.length>30&&x.length<250&&!GRIM.test(x)&&!plain(x).includes(plain(name)));
  const wrong=[...shuffle(ok.filter(x=>x!==t&&jobOf(data[x])===job)),...shuffle(ok.filter(x=>x!==t))].map(noBr);if(new Set(wrong).size<3)continue;
  if(type==='before'){
   const early=lines.find(x=>/\b(?:began|started|early (?:career|life)|grew up|raised|childhood|first (?:job|worked|appeared|role)|debut|attended|studied|educated|trained|apprentice|before (?:becoming|turning)|left school|born (?:in|into|to))\b/i.test(x));if(!early)continue;
   out.push(mc('Who does this early life or career belong to?',name,wrong,{body:early,key:prefix+t,category:'People',src:wikiSrc3(p)}));
  }else{
   const desc=redact(p.description||'',t).replace(/\s*\([^)]*\)/g,'').trim(),born=((p.description||'').match(/\bborn (\d{4})|\((?:c\. )?(\d{4})\s*[–-]/)||[]).slice(1).find(Boolean),rest=lines.slice(1);
   const clues=[desc&&cap(desc)+'.',born?'Born in '+born+'.':'',...rest.sort((a,b)=>a.length-b.length)].filter(Boolean).slice(0,3);if(clues.length<3)continue;
   out.push(mc('Who is the mystery person?',name,wrong,{clues3:clues,body:clues[0],key:prefix+t,category:'People',src:wikiSrc3(p)}));
  }
 }
 return out;
}
async function countryChallenge3(type,n,c){
 const all=wellKnown3(await liveCountries2(),c),out=[],rows=fresh(all,a=>'tourist3:'+a.cca3);
 for(let i=0;i<n*5;i++){
  const a=type==='tourist'?rows[i]:pick(all);if(!a)break;const near=shuffle(all.filter(x=>x!==a&&x.region===a.region)),far=shuffle(all.filter(x=>x.region!==a.region));
  if(type==='impostor'){if(near.length<2||!far.length)continue;const set=[a,...near.slice(0,2),far[0]];out.push(mc('Three of these are in the same part of the world. Which one is the impostor?',far[0].n,set.slice(0,3).map(x=>x.n),{key:countryKey2('impostor3',set),note:'Three are in '+(a.region==='Americas'?'the Americas':a.region)+'. '+far[0].n+' is in '+(far[0].region==='Americas'?'the Americas':far[0].region)+'.',src:COUNTRY_SRC2,category:'Geography'}))}
  else if(type==='real'){const b=pick(all),prop=pick(['area','population']),hi=Math.max(a[prop],b[prop]),lo=Math.min(a[prop],b[prop]);if(a===b||hi<lo*1.12)continue;const yes=a[prop]>b[prop];out.push(mc('Real or ridiculous?',yes?'Real':'Ridiculous',[yes?'Ridiculous':'Real'],{body:a.n+(prop==='area'?' is bigger than ':' has more people than ')+b.n+'.',key:countryKey2('real3:'+prop,[a,b]),note:a.n+': '+a[prop].toLocaleString('en-GB')+'. '+b.n+': '+b[prop].toLocaleString('en-GB')+(prop==='area'?'. Square kilometres.':' people.'),src:COUNTRY_SRC2,category:'Geography'}))}
  else if(type==='tourist'&&a.capital?.length&&near.length>=3){
   const mil=a.population>=1e6?(a.population/1e6>=10?Math.round(a.population/1e6):Math.round(a.population/1e5)/10)+' million':Math.round(a.population/1e4)*10+' thousand',same=near.filter(x=>x.subregion===a.subregion);
   out.push(mc('Where has our lost tourist ended up?',a.n,[...same,...near.filter(x=>!same.includes(x))].map(x=>x.n),{clues3:['I am somewhere in '+a.subregion+'.','About '+mil+' people live here.','The capital is '+a.capital[0]+'.'],body:'I am somewhere in '+a.subregion+'.',key:'tourist3:'+a.cca3,src:COUNTRY_SRC2,category:'Geography'}))}
 }return out;
}
/* film money comes from the article itself, so it needs no extra service */
function filmMoney3(p){
 const t=clean(p.extract||''),num=(a,u)=>parseFloat(a.replace(/,/g,''))*(/b/i.test(u)?1000:1);
 let m=t.match(/gross(?:ed|ing)\s+(?:(?:over|more than|approximately|about|around|nearly|almost|just over|an estimated)\s+)?(?:US)?\$([\d.,]+)\s*(million|billion)/i);if(m)return{kind:'take at the box office',a:num(m[1],m[2])};
 m=t.match(/(?:US)?\$([\d.,]+)[ -]million(?: production)? budget/i)||t.match(/budget of (?:(?:about|around|approximately|roughly)\s+)?(?:US)?\$([\d.,]+)[ -]?(million)/i);return m?{kind:'cost to make',a:num(m[1],'million')}:null;
}
async function costRound3(n,c){
 const cand=fresh(poolOf('film',c),t=>'money3:'+t).slice(0,40),[data,extra]=await Promise.all([wiki(cand,['extracts']),landmarkCosts3(n,c).catch(()=>[])]),out=[];
 for(const t of cand){const p=data[t],m=p&&filmMoney3(p);if(!m||!(m.a>=2&&m.a<=3500))continue;
  const max=[50,100,200,500,1000,2000,3000,4000].filter(x=>x>m.a*1.25)[rnd(2)]||4000;
  out.push({type:'num',text:'How much did '+noBr(t)+' '+m.kind+'?',body:'Answer in millions of US dollars.',a:m.a,min:0,max,step:max/100,unit:'million dollars',scale:Math.max(m.a/2,max/14),key:'money3:'+t,category:'Hollywood films',src:wikiSrc3(p),note:'Figures as given in the film’s Wikipedia article, not adjusted for inflation.'})}
 return shuffle([...out.slice(0,n),...extra.slice(0,Math.ceil(n/3))]);
}
/* four things, one link. Any four can be drawn, so each set makes many different questions */
const LINKS3=[['James Bond actors',['Sean Connery','George Lazenby','Roger Moore','Timothy Dalton','Pierce Brosnan','Daniel Craig','David Niven']],['Monopoly stations and streets (London board)',['Old Kent Road','Mayfair','Park Lane','Bow Street','Vine Street','Fenchurch Street','Pall Mall','The Angel Islington']],['Cluedo characters',['Miss Scarlett','Colonel Mustard','Mrs Peacock','Reverend Green','Professor Plum','Mrs White']],['Scottish islands',['Skye','Mull','Arran','Islay','Jura','Tiree','Barra','Rum']],['Shakespeare plays',['Hamlet','Macbeth','Othello','The Tempest','King Lear','Twelfth Night','Cymbeline','Coriolanus']],['Characters in Peter Pan',['Wendy','Smee','Tinker Bell','Tiger Lily','Nana','John','Michael']],['Types of pasta',['Penne','Farfalle','Orzo','Rigatoni','Linguine','Fusilli','Conchiglie','Tagliatelle']],['Moons of planets',['Titan','Europa','Ganymede','Callisto','Triton','Phobos','Io','Enceladus']],['Roman gods',['Mars','Mercury','Jupiter','Neptune','Vulcan','Bacchus','Cupid','Janus']],['Doctor Who actors',['Tom Baker','Matt Smith','David Tennant','Peter Capaldi','Jodie Whittaker','Christopher Eccleston','Sylvester McCoy','Jon Pertwee']],['Types of knot',['Reef','Granny','Bowline','Half Windsor','Sheepshank','Clove hitch','Figure of eight']],['Snooker ball colours',['Yellow','Green','Brown','Blue','Pink','Black','Red','White']],['Santa’s reindeer',['Dasher','Dancer','Prancer','Vixen','Comet','Cupid','Blitzen','Rudolph']],['Snow White’s dwarfs',['Doc','Grumpy','Happy','Sleepy','Bashful','Sneezy','Dopey']],['Mr Men',['Tickle','Bump','Greedy','Happy','Strong','Messy','Nosey','Topsy-Turvy']],['Beers and ciders’ rivals: whisky brands',['Glenfiddich','Laphroaig','Lagavulin','Talisker','Ardbeg','Bowmore','Macallan','Highland Park']],['Queen songs',['Radio Ga Ga','Killer Queen','Under Pressure','Don’t Stop Me Now','Somebody to Love','Flash','Innuendo']],['ABBA songs',['Fernando','Chiquitita','Waterloo','Voulez-Vous','Super Trouper','Money, Money, Money','S.O.S.','Take a Chance on Me']],['Spice Girls nicknames',['Baby','Ginger','Posh','Scary','Sporty']],['Teenage Mutant Ninja Turtles and their friends',['Leonardo','Donatello','Raphael','Michelangelo','Splinter','April O’Neil']],['Dances',['Tango','Foxtrot','Waltz','Quickstep','Salsa','Rumba','Charleston','Gay Gordons']],['Scottish football clubs’ second names',['Rovers','Thistle','Athletic','Academical','Rangers','County','United']],['Cheeses',['Brie','Stilton','Gouda','Feta','Edam','Manchego','Halloumi','Wensleydale']],['Bones in the body',['Femur','Tibia','Radius','Ulna','Scapula','Patella','Sternum','Clavicle']],['Hats',['Fedora','Trilby','Bowler','Fez','Beret','Boater','Stetson','Deerstalker']],['Words that follow “Fire”',['Work','Place','Fly','Engine','Man','Wall','Arm','Side']],['Words that follow “Butter”',['Fly','Cup','Milk','Scotch','Nut','Fingers','Bean']],['Words that follow “Sun”',['Flower','Glasses','Day','Set','Burn','Light','Tan','Rise']],['Words that follow “Rain”',['Bow','Coat','Fall','Drop','Forest','Check','Water']],['Words that follow “Snow”',['Man','Ball','Board','White','Drop','Flake','Plough','Patrol']],['Breeds of dog',['Boxer','Pointer','Pug','Beagle','Whippet','Collie','Poodle','Husky']],['Members of Take That and Oasis',['Gary','Robbie','Howard','Mark','Liam','Noel','Bonehead']],['Trees',['Oak','Ash','Beech','Rowan','Elm','Willow','Sycamore','Hazel']],['Birds of prey',['Kestrel','Buzzard','Osprey','Harrier','Merlin','Hobby','Goshawk','Red kite']],['London Underground lines',['Victoria','Jubilee','Circle','Northern','Piccadilly','Bakerloo','District','Central']],['Greek letters',['Alpha','Delta','Omega','Sigma','Gamma','Omicron','Epsilon','Lambda']],['NATO alphabet',['Tango','Golf','Hotel','Oscar','Romeo','Whiskey','Foxtrot','Sierra']],['Currencies',['Rand','Baht','Real','Rupee','Krona','Dirham','Forint','Yen']],['Gems',['Ruby','Emerald','Opal','Garnet','Topaz','Sapphire','Amethyst','Pearl']],['Pixar films',['Up','Cars','Coco','Brave','Soul','Luca','Ratatouille','Elemental']],['Friends characters',['Ross','Rachel','Monica','Chandler','Joey','Phoebe','Gunther','Janice']],['Only Fools and Horses characters',['Del Boy','Rodney','Uncle Albert','Trigger','Boycie','Marlene','Raquel','Denzil']],['Hitchcock films',['Psycho','The Birds','Vertigo','Rear Window','Rope','Notorious','Marnie','Frenzy']],['Roald Dahl books',['Matilda','The Twits','The BFG','The Witches','Boy','Esio Trot','Danny, the Champion of the World']]];
LINKS3.find(x=>x[0].startsWith('Beers'))[0]='Whisky brands';
LINKS3.find(x=>x[0].startsWith('Members of Take'))[0]='Members of Take That or Oasis';
LINKS3.find(x=>x[0].startsWith('Scottish football'))[0]='Endings of Scottish football club names';
LINKS3.find(x=>x[0].startsWith('Monopoly'))[0]='Places on the London Monopoly board';
LINKS3.find(x=>x[0].startsWith('Teenage'))[0]='Teenage Mutant Ninja Turtles characters';
async function liveConnections2(n,ctx){
 const sets=fresh(LINKS3,x=>'link:'+x[0]).slice(0,n+4),out=[];
 for(const [link,items] of sets){const four=shuffle(items).slice(0,4);
  const clash=l=>four.filter(x=>l[1].includes(x)).length>1;
  out.push(mc('What links these four?',link,shuffle(LINKS3.filter(l=>l[0]!==link&&!clash(l))).map(l=>l[0]),{body:four.join(' • '),key:'link:'+link,category:'Connections',src:{name:'Full Marks connections'}}))}
 return out;
}
/* Bluff mixes odd words with odd Wikipedia articles. Descriptions that give nothing away are left out. */
async function liveBluff2(n,ctx){return (await genBluff(n,ctx)).filter(q=>!/^(?:English|Scottish|British)?[- ]?(?:language )?(?:idiom|phrase|word|term|saying)\b/i.test(q.truth)).map(q=>({...q,src:q.src||{name:'Full Marks word list'},category:'Bluff'}))}
/* recognisable history alongside today's live entries */
const withSrc3=(qs,name,category)=>qs.map(q=>({...q,src:q.src||{name},category:q.category||category}));
async function closestRound3(n,ctx){return withSrc3(await genClosest(n,ctx),'Full Marks fact list','History and numbers')}
async function orderRound3(n,ctx){return withSrc3(await genOrder(n,ctx),'Full Marks timeline and Wikipedia','History')}
async function mapRound3(n,ctx){return withSrc3(await genMap(n,ctx),'Full Marks atlas','Geography')}
async function worldRound3(n,ctx){return withSrc3(await genWorld(n,ctx),'Full Marks atlas','Geography')}
/* actor links people can work out, with Wikidata credits mixed in when that service answers */
const ACTORS3=[['Tom Hanks',['Forrest Gump','Cast Away','Big','Toy Story','Saving Private Ryan','Apollo 13','Philadelphia']],['Harrison Ford',['Star Wars','Raiders of the Lost Ark','Blade Runner','The Fugitive','Witness','Air Force One']],['Leonardo DiCaprio',['Titanic','Inception','The Revenant','Catch Me If You Can','The Departed','Shutter Island']],['Julia Roberts',['Pretty Woman','Notting Hill','Erin Brockovich','Ocean’s Eleven','My Best Friend’s Wedding','Steel Magnolias']],['Tom Cruise',['Top Gun','Jerry Maguire','Rain Man','Minority Report','A Few Good Men','Mission: Impossible']],['Sandra Bullock',['Speed','Gravity','Miss Congeniality','The Blind Side','Bird Box','While You Were Sleeping']],['Robin Williams',['Mrs. Doubtfire','Jumanji','Aladdin','Good Will Hunting','Dead Poets Society','Hook']],['Samuel L. Jackson',['Pulp Fiction','Jurassic Park','Snakes on a Plane','Unbreakable','Django Unchained','The Incredibles']],['Arnold Schwarzenegger',['The Terminator','Predator','Twins','Total Recall','Kindergarten Cop','True Lies']],['Bruce Willis',['Die Hard','The Sixth Sense','Armageddon','Twelve Monkeys','Unbreakable','Sin City']],['Sean Connery',['Goldfinger','The Hunt for Red October','Highlander','The Rock','The Untouchables','Dr. No']],['Meryl Streep',['Mamma Mia!','The Devil Wears Prada','Kramer vs. Kramer','Out of Africa','The Iron Lady','Death Becomes Her']],['Jim Carrey',['The Mask','Dumb and Dumber','The Truman Show','Liar Liar','Bruce Almighty','Ace Ventura: Pet Detective']],['Will Smith',['Men in Black','Independence Day','I Am Legend','Hitch','Bad Boys','King Richard']],['Whoopi Goldberg',['Ghost','Sister Act','The Color Purple','The Lion King','Jumpin’ Jack Flash']],['Matt Damon',['The Martian','The Bourne Identity','Good Will Hunting','Saving Private Ryan','Ocean’s Eleven','Oppenheimer']],['Emma Stone',['La La Land','Easy A','The Help','Zombieland','Cruella','Poor Things']],['Brad Pitt',['Fight Club','Se7en','Ocean’s Eleven','Troy','Moneyball','Thelma & Louise']],['Bill Murray',['Ghostbusters','Groundhog Day','Lost in Translation','Scrooged','Caddyshack','Stripes']],['Dustin Hoffman',['Tootsie','Rain Man','The Graduate','Kramer vs. Kramer','Hook','Marathon Man']],['Keanu Reeves',['The Matrix','Speed','John Wick','Point Break','Toy Story 4','Bill & Ted’s Excellent Adventure']],['Sigourney Weaver',['Alien','Ghostbusters','Avatar','Working Girl','Gorillas in the Mist','Galaxy Quest']],['Hugh Jackman',['The Greatest Showman','X-Men','Les Misérables','The Prestige','Logan','Kate & Leopold']],['Anne Hathaway',['The Devil Wears Prada','Les Misérables','The Princess Diaries','Interstellar','The Dark Knight Rises','One Day']],['Morgan Freeman',['The Shawshank Redemption','Driving Miss Daisy','Se7en','Million Dollar Baby','Bruce Almighty','Invictus']],['Jamie Lee Curtis',['Halloween','Freaky Friday','A Fish Called Wanda','Trading Places','True Lies','Knives Out']]];
async function actorLinks3(n,c){
 const own=fresh(ACTORS3,x=>'actor3:'+x[0]).filter(x=>!(c.used||[]).includes('actor3:'+x[0])).slice(0,n).map(([a,films])=>{const f=shuffle(films).slice(0,3),also=ACTORS3.filter(x=>x[0]!==a&&f.every(y=>x[1].includes(y))).map(x=>x[0]);
  return mc('Which actor links these films?',a,shuffle(ACTORS3.filter(x=>x[0]!==a&&!also.includes(x[0]))).map(x=>x[0]),{body:f.join(' • '),key:'actor3:'+a,category:'Hollywood films',src:{name:'Full Marks film credits'}})});
 const live=await Promise.race([linkFilms3(n,c).catch(()=>[]),wait(15000).then(()=>[])]),out=[];
 while(own.length||live.length){if(own.length)out.push(own.shift());if(own.length)out.push(own.shift());if(live.length)out.push(live.shift())}
 return out;
}
