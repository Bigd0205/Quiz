/* Runtime question sources. No bundled factual question bank. */
const CATEGORIES2=['Scotland','UK & Ireland','Geography','Science','History','Sport','Music','Film & TV','Food & Drink','Arts & Words','General knowledge'];
// Restrict factual film discovery to major Hollywood production/distribution studio categories.
const HOLLYWOOD_STUDIOS2=[
 'Warner Bros. films','Universal Pictures films','Paramount Pictures films','Columbia Pictures films',
 '20th Century Fox films','20th Century Studios films','Walt Disney Pictures films',
 'Metro-Goldwyn-Mayer films','New Line Cinema films','DreamWorks Pictures films',
 'TriStar Pictures films','Pixar films','Lionsgate films'
];
const US_FILM_CATEGORIES2=['American films','English-language American films',...Array.from({length:13},(_,i)=>(1910+i*10)+'s American films')];
const TRIVIA_CAT2={'Geography':'geography','Science':'science','History':'history','Sport':'sport_and_leisure','Music':'music','Food & Drink':'food_and_drink','Arts & Words':'arts_and_literature','General knowledge':'general_knowledge'};
const OTD_CAT2={'Geography':22,'Science':17,'History':23,'Sport':21,'Music':12,'Arts & Words':10,'General knowledge':9};
const wikiList2=async(cat,limit=40)=>{
 const query={list:'categorymembers',cmtitle:'Category:'+cat,cmnamespace:0,cmtype:'page',cmlimit:limit,cmsort:'sortkey',cmstartsortkeyprefix:pick('ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''))};
 const read=async q=>{const d=await getJSON(WAPI+'&'+new URLSearchParams(q),7500);return (d.query?.categorymembers||[]).map(p=>p.title).filter(t=>!/^List of |^Outline of |^Index of |\(disambiguation\)/i.test(t))};
 let out=await read(query);if(out.length<8){delete query.cmstartsortkeyprefix;out=out.concat(await read(query))}return [...new Set(out)];
};
async function liveTrivia2(n,ctx,onlyCategories){
 const cats=onlyCategories?.length?onlyCategories:ctx.categories||[];
 const special=cats.filter(x=>!TRIVIA_CAT2[x]);
 const wanted=cats.map(x=>TRIVIA_CAT2[x]).filter(Boolean);
 const difficulty=ctx.family||ctx.difficulty==='easy'?'easy':ctx.difficulty==='medium'?'medium':['hard','expert'].includes(ctx.difficulty)?'hard':'';
 const jobs=[];
 if(!cats.length||wanted.length){
   const p={limit:Math.min(50,Math.max(10,n*3)),region:'GB'};
   if(difficulty)p.difficulties=difficulty;p.categories=(wanted.length?wanted:Object.values(TRIVIA_CAT2)).join(',');
   jobs.push(getJSON('https://the-trivia-api.com/v2/questions?'+new URLSearchParams(p),7500).then(d=>(Array.isArray(d)?d:[]).filter(q=>q.type==='text_choice'&&q.category!=='film_and_tv'&&!q.isNiche&&q.incorrectAnswers?.length>=3&&q.question?.text&&typeof q.correctAnswer==='string').map(q=>mc(q.question.text,q.correctAnswer,q.incorrectAnswers,{key:'ta:'+q.id,category:Object.keys(TRIVIA_CAT2).find(k=>TRIVIA_CAT2[k]===q.category)||'General knowledge',note:q.explanation||'',src:{name:'The Trivia API',url:'https://the-trivia-api.com'}}))));
   // Independent source, no browser-side key needed.
   const compatible=cats.filter(c=>OTD_CAT2[c]),category=compatible.length===1?compatible[0]:null;
   if(!cats.length||category){
     const q={amount:Math.min(50,Math.max(10,n*2)),type:'multiple',encode:'url3986'};if(category)q.category=OTD_CAT2[category];if(difficulty)q.difficulty=difficulty;
     jobs.push(getJSON('https://opentdb.com/api.php?'+new URLSearchParams(q),7500).then(d=>(d.results||[]).filter(q=>!/^Entertainment: Film$/i.test(decodeURIComponent(q.category||''))).map(q=>{const u=decodeURIComponent;return mc(u(q.question),u(q.correct_answer),q.incorrect_answers.map(u),{key:'ot:'+plain(u(q.question)),category:category||'General knowledge',src:{name:'Open Trivia Database',url:'https://opentdb.com'}})})));
   }
 }
 if(special.includes('Film & TV'))jobs.push(liveFilms2(n,{...ctx,filmMedia:false}));
 const wikiSpecial=special.filter(x=>x!=='Film & TV');if(wikiSpecial.length)jobs.push(liveWiki2(n,ctx,wikiSpecial));
 const results=await Promise.allSettled(jobs),out=shuffle(results.flatMap(r=>r.status==='fulfilled'?r.value:[]));
 if(out.length<n)out.push(...await liveWiki2(n,ctx,cats.length?cats:undefined).catch(()=>[]));
 return out;
}
const countryKey2=(kind,items)=>kind+':'+items.map(x=>x.cca3).sort().join('-');
async function liveEvents2(n,ctx,order=false){
 const days=Array.from({length:Math.min(5,Math.max(2,Math.ceil(n/3)))},()=>[1+rnd(12),1+rnd(28)]);
 const results=await Promise.allSettled(days.map(([m,d])=>getJSON('https://en.wikipedia.org/api/rest_v1/feed/onthisday/events/'+pad(m)+'/'+pad(d),9500)));
 const rows=shuffle(results.flatMap(r=>r.status==='fulfilled'?r.value.events||[]:[])).filter(e=>e.year>=1800&&e.year<=NOW&&e.text?.length>28&&e.text.length<180&&softOK(e.text)&&!(/\b\d{4}\b/.test(e.text)));
 const seenText=new Set(),unique=rows.filter(x=>{if(seenText.has(x.text))return false;seenText.add(x.text);return true});
 const dateSrc={name:'Wikipedia On This Day',url:'https://en.wikipedia.org/wiki/Wikipedia:On_this_day/Today'};
 if(!order)return unique.slice(0,n*3).map(e=>({...evQ([e.year,e.text]),key:'liveevent:'+plain(e.text),src:e.pages?.[0]?.titles?.normalized?wsrc(e.pages[0].titles.normalized):dateSrc,category:'History'}));
 const out=[],pool=[...unique];for(let i=0;i<n*2;i++){
   const set=[];while(pool.length&&set.length<4){const e=pool.shift();if(set.every(x=>Math.abs(x.year-e.year)>=5))set.push(e)}if(set.length!==4)break;
   const entries=shuffle(set);out.push({type:'order',text:'Put these events in order, earliest first',items:entries.map(e=>e.text),years:entries.map(e=>e.year),right:entries.map((_,i)=>i).sort((a,b)=>entries[a].year-entries[b].year),key:'liveorder:'+entries.map(e=>plain(e.text)).sort().join('|'),src:dateSrc,category:'History'})
 }return out;
}
// A live photo must remain a photo. Seed titles select Wikipedia articles, not answers in a question bank.
async function livePictures2(n,ctx,mode=''){
 const cats=Object.keys(POOLS).filter(k=>POOLS[k].pic&&(!ctx.family||k!=='painting'));
 const candidate=cats.flatMap(k=>poolOf(k,ctx).map(t=>({k,t})));
 const used=new Set(ctx.used||[]);
 const freshCandidates=fresh(candidate,x=>'pic:'+x.t).filter(x=>!used.has('pic:'+x.t));
 const batch=freshCandidates.slice(0,Math.max(25,Math.min(60,n*4)));
 const data=await wiki(batch.map(x=>x.t),['pageimages','extracts']);
 return batch.filter(x=>data[x.t]?.thumbnail?.source).map(({k,t})=>{const p=data[t];return mc(POOLS[k].q,noBr(t),others(poolOf(k,ctx),t),{media:{img:p.thumbnail.source,fx:mode},key:'pic:'+t,category:'Picture',src:wsrc(p.title),note:sentences(p.extract||'')[0]?.slice(0,200)||''})});
}
function hollywoodEvidence2(p){
 if(!p?.description||!/\bfilm\b/i.test(p.description)||/\b(?:short film|television film|TV film|documentary|pornographic|upcoming|unreleased)\b/i.test(p.description+' '+(p.extract||'').slice(0,200)))return false;
 // Studio membership alone can include films merely distributed internationally.
 // Require American production evidence from the film article's categories or its introduction.
 const american=(p.categories||[]).some(x=>US_FILM_CATEGORIES2.includes(String(x.title||'').replace(/^Category:/,'')));
 const intro=String(p.extract||'').slice(0,240),description=p.description;
 const americanIntro=/\bAmerican(?:[-–]\w+)?(?:[ ,/-]+[\w-]+){0,5}\s+film\b/i.test(description)||/\bis (?:an?|the) (?:\d{4} )?(?:[\w-]+[-–])?American(?:[-–]\w+)?(?:[ ,/-]+[\w-]+){0,5}\s+film\b/i.test(intro);
 // Ignore clearly identified non-English-language local productions, even if a US studio distributed them.
 const localLanguage=/\b(?:Hindi|Tamil|Telugu|Bengali|Korean|Japanese|Mandarin|Cantonese|Chinese|French|Spanish|Italian|German|Russian|Thai|Indonesian|Portuguese|Turkish|Polish|Swedish|Danish|Norwegian|Arabic|Persian|Malayalam|Marathi)[- ]language\b/i.test(description+' '+intro);
 return (american||americanIntro)&&!localLanguage;
}
async function hollywoodPages2(titles){
 const out={};
 const params={redirects:1,prop:'description|extracts|pageviews|categories',exintro:1,explaintext:1,exlimit:20,pvipdays:30,cllimit:100,clcategories:US_FILM_CATEGORIES2.map(c=>'Category:'+c).join('|')};
 const jobs=[];
 for(let i=0;i<titles.length;i+=20){
   const part=titles.slice(i,i+20);
   jobs.push(wikiRun({...params,titles:part.join('|')}).then(({pages,alias})=>{
     for(const t of part){let key=t;for(let j=0;j<3&&alias[key];j++)key=alias[key];if(pages[key])out[t]=pages[key]}
   }));
 }
 await Promise.allSettled(jobs);return out;
}
async function liveFilms2(n,ctx){
 // Random studio/letter sampling keeps live discovery varied. No unverified list or international fallback.
 const lists=await Promise.allSettled(shuffle(HOLLYWOOD_STUDIOS2).slice(0,5).map(c=>wikiList2(c,45)));
 const discovered=lists.flatMap(r=>r.status==='fulfilled'?shuffle(r.value).slice(0,18):[]);
 const pool=[...new Set([...fresh(POOLS.film.t,t=>'film:'+t).slice(0,36),...discovered])],data=await hollywoodPages2(pool);
 const prior=new Set([...(ctx.used||[]),...seen]);
 const qualified=shuffle(pool.filter(t=>hollywoodEvidence2(data[t])&&(!ctx.family||!FAMILY_SKIP.has(t))));
 const canon=new Set(),entries=qualified.filter(t=>{
   const key=plain(data[t].title||t);
   if(canon.has(key))return false;canon.add(key);return true;
 });
 // Prioritise familiar, currently read films and skip previously used titles across games.
 const popularity=t=>Object.values(data[t].pageviews||{}).reduce((a,b)=>a+(Number(b)||0),0);
 const byFame=(a,b)=>popularity(b)-popularity(a),left=entries.filter(t=>!(ctx.used||[]).includes('film:'+data[t].title));
 const freshTitles=[...left.filter(t=>!prior.has('film:'+data[t].title)).sort(byFame),...left.filter(t=>prior.has('film:'+data[t].title)).sort(byFame)];
 const chosen=shuffle(freshTitles.slice(0,Math.max(n*2,20)));
 const director=t=>{const p=data[t],m=p.description.match(/film (?:directed )?by (.+)$/i)||String(p.extract||'').slice(0,400).match(/\bdirected by ([^.,;]+?)(?= and (?:written|produced)|[,.;])/i);return m?.[1]||''};
 const dirs=[...new Set(entries.map(director).filter(Boolean))],out=[];
 for(const t of chosen){
   const p=data[t],name=noBr(t),src=wsrc(p.title),key='film:'+p.title,year=Number(p.description.match(/\b(18\d{2}|19\d{2}|20\d{2})\b/)?.[1]),d=director(t),cast=castOf(p,t),c=clue(p,t,true),choices=[],category='Hollywood films';
   if(year&&year<=NOW){const opts=yearOpts(year);choices.push({type:'mc',text:'In which year was '+name+' released?',opts:opts.map(String),c:opts.indexOf(year),src,key,category})}
   if(d&&dirs.length>=4)choices.push(mc('Who directed '+name+'?',d,shuffle(dirs.filter(x=>x!==d)),{src,key,category}));
   const alternatives=others(entries,t);
   if(c&&c.includes('_____')&&entries.length>=4)choices.push(mc('Which film is being described?',name,alternatives,{body:c,src,key,category}));
   if(cast&&entries.length>=4)choices.push(mc('Which film features '+cast.join(' and ')+'?',name,alternatives,{src,key,category}));
   if(choices.length)out.push(pick(choices));
 }
 return shuffle(out);
}
const surveyTopics2=[
 ['Which meal would your group choose?', ['Pizza','Curry','Pasta','Fish and chips','Tacos','Noodles','Burgers','Sushi','Steak','Roast dinner']],
 ['Which day out would your group choose?', ['Theme park','Cinema','Beach','Football match','Museum','Hiking','Spa','Concert','Shopping','Zoo']],
 ['Which superpower would your group choose?', ['Flight','Invisibility','Teleportation','Time travel','Super strength','Mind reading','Talking to animals','Breathing underwater']],
 ['Which would your group rather win?', ['A holiday','A car','Cinema tickets for a year','Concert tickets','A new kitchen','A home gym','Free coffee for a year','Festival passes']],
 ['Which pet would your group choose?', ['Dog','Cat','Rabbit','Parrot','Hamster','Tortoise','Guinea pig','Goldfish']],
 ['What would your group save first from a flooded kitchen?', ['The biscuits','The kettle','The air fryer','The wine','The dog’s bowl','The good knives']],
 ['Which chore would your group pay someone to do?', ['Ironing','Cleaning the oven','Bins','Hoovering','Washing up','Cleaning the toilet','Changing the bed']],
 ['What is the worst thing to forget on holiday?', ['Passport','Phone charger','Pants','Sun cream','Toothbrush','Medication','Bank card']],
 ['Which takeaway night would win the vote?', ['Chinese','Indian','Chippy','Pizza','Kebab','Thai','Burgers']],
 ['What makes a pub quiz team lose?', ['Changing the right answer','Sport questions','Too much drink','Arguing','Nobody listening','Bad handwriting']],
 ['Which biscuit belongs in the tin?', ['Chocolate digestive','Custard cream','Shortbread','Hobnob','Jammie Dodger','Bourbon','Caramel wafer']],
 ['Which job would your group be worst at?', ['Surgeon','Pilot','Chef','Nursery teacher','Spy','Bomb disposal','Wedding planner']],
 ['What is the best bit of Christmas?', ['The food','Presents','Time off work','Family','Films','Going home again']],
 ['Which weather would your group pick for a wedding?', ['Blazing sun','Crisp and cold','Snow','Warm and cloudy','Light drizzle']],
 ['What annoys your group most?', ['Loud chewing','Slow walkers','Queue jumping','Speakerphone calls','Late replies','Cold tea']],
 ['Which decade had the best music?', ['60s','70s','80s','90s','00s','10s']],
 ['Which film night snack wins?', ['Popcorn','Crisps','Chocolate','Ice cream','Nachos','Sweets','Cheese board']],
 ['Which treat would your group choose?', ['Ice cream','Chocolate','Cake','Doughnuts','Popcorn','Biscuits','Brownies','Crisps']]
];
async function surveyLive2(n){return Array.from({length:n*3},()=>{const [text,choices]=pick(surveyTopics2),opts=shuffle(choices).slice(0,4);return{type:'survey',text,opts,note:'The votes in this room decide the result.',key:'survey:'+plain(text)+':'+[...opts].sort().join('|'),category:'Party'}})}
async function movieStill2(title){
 const term=noBr(title).replace(/["\\]/g,' ').trim();if(term.length<4)return null;
 const p={action:'query',format:'json',formatversion:2,origin:'*',generator:'search',gsrnamespace:6,gsrsearch:'intitle:"'+term+'" (still OR screenshot OR frame) filetype:bitmap',gsrlimit:10,prop:'imageinfo',iiprop:'url|extmetadata',iiurlwidth:640};
 try{
   const d=await getJSON('https://commons.wikimedia.org/w/api.php?'+new URLSearchParams(p),6000);
   for(const f of d.query?.pages||[]){
     const info=f.imageinfo?.[0],m=info?.extmetadata||{},license=m.LicenseShortName?.value||'';
     if(!info?.thumburl||!/^https:\/\//.test(info.thumburl)||!/(public domain|cc0|cc by|cc-by)/i.test(license)||!/still|screenshot|frame/i.test(f.title)||/poster|title card|logo/i.test(f.title)||!plain(f.title).includes(plain(term)))continue;
     return {img:info.thumburl,src:{name:'Wikimedia Commons · '+license+(m.Artist?.value?' · '+m.Artist.value.replace(/<[^>]*>/g,'').replace(/\s+/g,' ').trim().slice(0,120):''),url:info.descriptionurl||'https://commons.wikimedia.org/wiki/'+encodeURIComponent(f.title.replaceAll(' ','_'))}};
   }
 }catch(e){}return null;
}
const filmSource2=liveFilms2;
liveFilms2=async function(n,ctx){
 const qs=await filmSource2(n,ctx),selected=qs.slice(0,Math.min(qs.length,Math.max(n*2,6)));
 if(ctx.filmMedia===false)return selected;
 // Only ask for artwork on questions where the movie's title is already stated.
 const candidates=selected.filter(q=>/^In which year was |^Who directed /.test(q.text)).slice(0,Math.min(n,5));
 await Promise.allSettled(candidates.map(async q=>{
   const title=q.src.name.replace(/^Wikipedia: /,'');
   const still=await movieStill2(title);
   if(still){q.media={img:still.img};q.mediaCredit=still.src;return}
   // Use the film's existing Wikipedia thumbnail for release-year questions.
   // Do not use a poster to reveal a movie-identification answer or director credit.
   if(/^In which year was /.test(q.text)){
     const data=await wiki([title],['pageimages']).catch(()=>({})),img=data[title]?.thumbnail?.source;
     if(img){q.media={img};q.mediaCredit=wsrc(title)}
   }
 }));
 return selected;
};
async function liveEliminator2(n,ctx){
 const qs=(await liveTrivia2(n*2,ctx)).filter(q=>q.type==='mc'&&q.opts?.length>=4&&q.text.length<120&&q.opts.every(o=>o.length<42)),out=[];
 while(qs.length>=2&&out.length<n*2){
   const a=qs.shift(),b=qs.shift(),yes=[a.opts[a.c],b.opts[b.c]],no=shuffle([...a.opts.filter((_,i)=>i!==a.c),...b.opts.filter((_,i)=>i!==b.c)]).filter(x=>!yes.includes(x)).slice(0,4);
   const opts=shuffle([...new Set([...yes,...no])]);if(new Set(yes).size!==2||opts.length<5)continue;
   out.push({type:'multi',text:'Select both correct answers, one for each question.',body:a.text+' • '+b.text,opts,corrects:opts.map((x,i)=>yes.includes(x)?i:-1).filter(i=>i>=0),key:'liveeliminator:'+a.key+'|'+b.key,category:'General knowledge',src:a.src,note:'Correct: '+yes.join(' and ')+'.'})
 }return out;
}
