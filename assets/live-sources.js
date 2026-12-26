/* Runtime question sources. No bundled factual question bank. */
const CATEGORIES2=['Scotland','UK & Ireland','Geography','Science','History','Sport','Music','Film & TV','Food & Drink','Arts & Words','General knowledge'];
const LIVE_CAT2={
 'Scotland':['Scottish castles','Cities in Scotland','Scottish inventions','Scottish novelists','Scottish islands'],
 'UK & Ireland':['Cities in England','Cities in Wales','Cities in Ireland','British inventors','British landmarks','British novels'],
 'Geography':['Capital cities','Islands of the Atlantic Ocean','Mountains of Europe','National parks of the United States','World Heritage Sites in Europe'],
 'Science':['Chemical elements','Bird families','Mammal genera','Planets of the Solar System','Physics concepts','Space telescopes'],
 'History':['Former monarchies of Europe','Ancient Greek cities','World Heritage Sites in Asia','History of technology','Historical buildings and structures'],
 'Sport':['Olympic sports','Sports originating in England','Olympic medalists in athletics (track and field)','English football clubs','Scottish football clubs'],
 'Music':['British rock music groups','American jazz musicians','Musical instruments','English composers','Scottish musicians'],
 'Film & TV':['British television sitcoms','British films','American comedy films','Animated films','Film directors from the United Kingdom'],
 'Food & Drink':['Italian cuisine','British cuisine','French cuisine','Cheeses by country','Cocktails'],
 'Arts & Words':['English novels','Scottish novels','Paintings by Claude Monet','English-language poets','Art movements'],
 'General knowledge':['Inventions','Board games','Chemical elements','Musical instruments','World Heritage Sites in Europe']
};
const TRIVIA_CAT2={'Geography':'geography','Science':'science','History':'history','Sport':'sport_and_leisure','Music':'music','Film & TV':'film_and_tv','Food & Drink':'food_and_drink','Arts & Words':'arts_and_literature','General knowledge':'general_knowledge'};
const OTD_CAT2={'Geography':22,'Science':17,'History':23,'Sport':21,'Music':12,'Film & TV':11,'Arts & Words':10,'General knowledge':9};
const wikiList2=async(cat,limit=40)=>{
 const query={list:'categorymembers',cmtitle:'Category:'+cat,cmnamespace:0,cmtype:'page',cmlimit:limit,cmsort:'sortkey',cmstartsortkeyprefix:pick('ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''))};
 const read=async q=>{const d=await getJSON(WAPI+'&'+new URLSearchParams(q),7500);return (d.query?.categorymembers||[]).map(p=>p.title).filter(t=>!/^List of |^Outline of |^Index of |\(disambiguation\)/i.test(t))};
 let out=await read(query);if(out.length<8){delete query.cmstartsortkeyprefix;out=out.concat(await read(query))}return [...new Set(out)];
};
async function liveWiki2(n,ctx,onlyCategories){
 const labels=onlyCategories?.length?onlyCategories:ctx.categories?.length?ctx.categories:CATEGORIES2;
 const sample=shuffle(labels).slice(0,Math.min(4,labels.length));
 const groups=sample.flatMap(label=>shuffle(LIVE_CAT2[label]||LIVE_CAT2['General knowledge']).slice(0,2).map(cat=>({label,cat})));
 const sets=await Promise.allSettled(groups.map(async g=>{
   const titles=await wikiList2(g.cat);
   const nameSet=shuffle(titles).slice(0,Math.min(20,Math.max(10,n*3)));
   const pages=await wiki(nameSet,['extracts','description']);
   const good=nameSet.filter(t=>pages[t]?.extract&&pages[t].extract.length>70&&softOK(pages[t].extract.slice(0,500))&&!/disambiguation|list of/i.test(pages[t].description||''));
   return good.map(t=>{
     const p=pages[t],body=clue(p,t,ctx.difficulty==='hard'||ctx.difficulty==='expert');
     if(!body||!body.includes('_____')||plain(body).includes(plain(noBr(t)))||good.length<4)return null;
     return mc('Which is being described?',noBr(t),shuffle(good.filter(x=>x!==t)).map(noBr),{body,key:'livewiki:'+p.title,category:g.label,src:wsrc(p.title)});
   }).filter(Boolean)
 }));
 return shuffle(sets.flatMap(r=>r.status==='fulfilled'?r.value:[])).slice(0,n*2);
}
async function liveTrivia2(n,ctx,onlyCategories){
 const cats=onlyCategories?.length?onlyCategories:ctx.categories||[];
 const special=cats.filter(x=>!TRIVIA_CAT2[x]);
 const wanted=cats.map(x=>TRIVIA_CAT2[x]).filter(Boolean);
 const difficulty=ctx.family||ctx.difficulty==='easy'?'easy':ctx.difficulty==='medium'?'medium':['hard','expert'].includes(ctx.difficulty)?'hard':'';
 const jobs=[];
 if(!cats.length||wanted.length){
   const p={limit:Math.min(50,Math.max(10,n*3)),region:'GB'};
   if(difficulty)p.difficulties=difficulty;if(wanted.length)p.categories=wanted.join(',');
   jobs.push(getJSON('https://the-trivia-api.com/v2/questions?'+new URLSearchParams(p),7500).then(d=>(Array.isArray(d)?d:[]).filter(q=>q.type==='text_choice'&&!q.isNiche&&q.incorrectAnswers?.length>=3&&q.question?.text&&typeof q.correctAnswer==='string').map(q=>mc(q.question.text,q.correctAnswer,q.incorrectAnswers,{key:'ta:'+q.id,category:Object.keys(TRIVIA_CAT2).find(k=>TRIVIA_CAT2[k]===q.category)||'General knowledge',note:q.explanation||'',src:{name:'The Trivia API',url:'https://the-trivia-api.com'}}))));
   // Independent source, no browser-side key needed.
   const compatible=cats.filter(c=>OTD_CAT2[c]),category=compatible.length===1?compatible[0]:null;
   if(!cats.length||category){
     const q={amount:Math.min(50,Math.max(10,n*2)),type:'multiple',encode:'url3986'};if(category)q.category=OTD_CAT2[category];if(difficulty)q.difficulty=difficulty;
     jobs.push(getJSON('https://opentdb.com/api.php?'+new URLSearchParams(q),7500).then(d=>(d.results||[]).map(q=>{const u=decodeURIComponent;return mc(u(q.question),u(q.correct_answer),q.incorrect_answers.map(u),{key:'ot:'+plain(u(q.question)),category:category||'General knowledge',src:{name:'Open Trivia Database',url:'https://opentdb.com'}})})));
   }
 }
 if(special.length)jobs.push(liveWiki2(n,ctx,special));
 const results=await Promise.allSettled(jobs),out=shuffle(results.flatMap(r=>r.status==='fulfilled'?r.value:[]));
 if(out.length<n)out.push(...await liveWiki2(n,ctx,cats.length?cats:undefined).catch(()=>[]));
 return out;
}
const COUNTRY_SRC2={name:'REST Countries',url:'https://restcountries.com/'};
async function liveCountries2(){
 const a=await getJSON('https://restcountries.com/v3.1/all?fields=name,capital,region,subregion,area,population,flags,cca3,independent,capitalInfo',8500);
 if(!Array.isArray(a))throw Error('Country source unavailable');
 return a.filter(x=>x.independent!==false&&x.name?.common&&x.region&&x.cca3&&x.population>0&&x.area>0).map(x=>({...x,n:x.name.common}));
}
const countryKey2=(kind,items)=>kind+':'+items.map(x=>x.cca3).sort().join('-');
async function liveCountryRound2(type,n,c){
 const all=await liveCountries2(),regions=shuffle([...new Set(all.map(x=>x.region))].filter(r=>r!=='Antarctic')),out=[];
 const group=r=>all.filter(x=>x.region===r);
 if(type==='top10'){
   const subsets=[['the world',all],...regions.map(r=>[r,group(r)]),...shuffle([...new Set(all.map(x=>x.subregion).filter(Boolean))]).map(r=>[r,all.filter(x=>x.subregion===r)])];
   for(const [label,list] of shuffle(subsets))for(const prop of shuffle(['population','area'])){
     if(list.length<10)continue;const top=[...list].sort((a,b)=>b[prop]-a[prop]).slice(0,10);
     out.push({type:'list',text:'Name the ten countries in '+label+' with the largest '+(prop==='area'?'land and water area':'population')+'.',answers:top.map(x=>[x.n,x.name.official].filter(Boolean).join('|').toLowerCase()),note:'Ranked using the country data available now.',key:'top:'+label+':'+prop,src:COUNTRY_SRC2,category:'Geography'});
   }
 }else if(type==='higher'){
   for(let i=0;i<n*4;i++){const [a,b]=shuffle(all).slice(0,2),prop=pick(['population','area']);if(a[prop]===b[prop])continue;const w=a[prop]>b[prop]?a:b,l=w===a?b:a;out.push(mc('Which country has the larger '+(prop==='area'?'total area':'population')+'?',w.n,[l.n],{key:countryKey2('higher:'+prop,[a,b]),category:'Geography',note:w.n+': '+w[prop].toLocaleString('en-GB')+'; '+l.n+': '+l[prop].toLocaleString('en-GB')+(prop==='area'?' km²':''),src:COUNTRY_SRC2}))}
 }else if(type==='connection'||type==='eliminator'){
   for(let i=0;i<n*4;i++){
     const r=pick(regions),list=shuffle(group(r));if(list.length<4||regions.length<4)continue;
     if(type==='connection'){const four=list.slice(0,4);out.push(mc('Which region connects these four countries?',r,shuffle(regions.filter(x=>x!==r)),{body:four.map(x=>x.n).join(' • '),key:countryKey2('connection',four),category:'Geography',src:COUNTRY_SRC2}))}
     else{const yes=list.slice(0,3),no=shuffle(all.filter(x=>x.region!==r)).slice(0,3),options=shuffle([...yes,...no]);out.push({type:'multi',text:'Select every country in '+r+'.',opts:options.map(x=>x.n),corrects:options.map((x,i)=>yes.includes(x)?i:-1).filter(i=>i>=0),key:countryKey2('eliminator:'+r,options),note:'Region classifications from REST Countries.',category:'Geography',src:COUNTRY_SRC2})}
   }
 }else if(type==='world'){
   for(const a of shuffle(all)){
     const near=shuffle(all.filter(x=>x!==a&&x.region===a.region)).concat(shuffle(all.filter(x=>x!==a&&x.region!==a.region))),mode=out.length%3;
     if(mode===0&&a.flags?.png)out.push(mc('Whose flag is this?',a.n,near.map(x=>x.n),{media:{img:a.flags.png,flag:1},key:'liveflag:'+a.cca3,src:COUNTRY_SRC2,category:'Geography'}));
     else if(mode===1&&shapeOf(a.cca3))out.push(mc('Which country is this shape?',a.n,near.map(x=>x.n),{media:{shape:shapeOf(a.cca3)},key:'liveshape:'+a.cca3,src:COUNTRY_SRC2,category:'Geography'}));
     else if(a.capital?.length===1)out.push(mc('What is the capital of '+a.n+'?',a.capital[0],near.flatMap(x=>x.capital||[]),{key:'livecapital:'+a.cca3,src:COUNTRY_SRC2,category:'Geography'}));
     if(out.length>=n*3)break;
   }
 }else if(type==='map'){
   for(const a of shuffle(all)){const ll=a.capitalInfo?.latlng;if(!ll||a.capital?.length!==1)continue;out.push({type:'pin',text:'Where in the world is '+a.capital[0]+'?',lat:ll[0],lon:ll[1],place:a.capital[0],key:'livepin:'+a.cca3,category:'Geography',src:COUNTRY_SRC2});if(out.length>=n*3)break}
 }
 return shuffle(out);
}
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
 const history=new Set([...(ctx.used||[]),...seen]);
 const freshCandidates=shuffle(candidate).filter(x=>!history.has('pic:'+x.t)&&!history.has('article:'+plain('Wikipedia: '+x.t)));
 const batch=freshCandidates.slice(0,Math.max(25,Math.min(60,n*4)));
 const data=await wiki(batch.map(x=>x.t),['pageimages','extracts']);
 return batch.filter(x=>data[x.t]?.thumbnail?.source).map(({k,t})=>{const p=data[t];return mc(POOLS[k].q,noBr(t),others(poolOf(k,ctx),t),{media:{img:p.thumbnail.source,fx:mode},key:'pic:'+t,category:'Picture',src:wsrc(p.title),note:sentences(p.extract||'')[0]?.slice(0,200)||''})});
}
async function liveFilms2(n,ctx){
 const yr=1980+rnd(Math.max(1,NOW-1980)),cats=[yr+' films',(yr+1)+' films','British films','American comedy films'];
 const lists=await Promise.allSettled(shuffle(cats).slice(0,2).map(c=>wikiList2(c,45)));
 const discovered=lists.flatMap(r=>r.status==='fulfilled'?r.value:[]),pool=[...new Set([...shuffle(discovered).slice(0,30),...shuffle(poolOf('film',ctx)).slice(0,24)])];
 const data=await wiki(pool,['description','extracts']);
 const entries=pool.filter(t=>data[t]?.description?.match(/\bfilm\b/i)&&(!ctx.family||!FAMILY_SKIP.has(t)));
 const director=t=>{const m=data[t].description.match(/film (?:directed )?by (.+)$/i);return m?.[1]||''};
 const dirs=[...new Set(entries.map(director).filter(Boolean))],out=[];
 for(const t of entries){
   const p=data[t],name=noBr(t),src=wsrc(p.title),key='film:'+p.title,year=Number(p.description.match(/\b(18\d{2}|19\d{2}|20\d{2})\b/)?.[1]),d=director(t),cast=castOf(p,t),c=clue(p,t,true),choices=[];
   if(year&&year<=NOW){const opts=yearOpts(year);choices.push({type:'mc',text:'In which year was '+name+' released?',opts:opts.map(String),c:opts.indexOf(year),src,key,category:'Film & TV'})}
   if(d&&dirs.length>=4)choices.push(mc('Who directed '+name+'?',d,shuffle(dirs.filter(x=>x!==d)),{src,key,category:'Film & TV'}));
   if(c&&c.includes('_____')&&entries.length>=4)choices.push(mc('Which film is being described?',name,others(entries,t),{body:c,src,key,category:'Film & TV'}));
   if(cast&&entries.length>=4)choices.push(mc('Which film features '+cast.join(' and ')+'?',name,others(entries,t),{src,key,category:'Film & TV'}));
   if(choices.length)out.push(pick(choices));
 }return shuffle(out);
}
async function liveBluff2(n,ctx){
 const categories=['Unusual words','English words','English-language idioms','English words and phrases'],titles=(await Promise.allSettled(shuffle(categories).slice(0,2).map(x=>wikiList2(x,35)))).flatMap(x=>x.status==='fulfilled'?x.value:[]);
 const targets=[...new Set([...titles,...shuffle(ODD).slice(0,30)])].slice(0,40);
 const data=await wiki(targets,['description']);
 const entries=targets.filter(t=>data[t]?.description?.length>16&&softOK(data[t].description)&&!plain(data[t].description).includes(plain(noBr(t))));
 return entries.map(t=>({type:'bluff',text:'Wikipedia has an article called “'+noBr(t)+'”. What is it?',ask:'Invent a believable description',truth:cap(data[t].description),decoys:shuffle(entries.filter(x=>x!==t)).slice(0,4).map(x=>cap(data[x].description)),key:'blufflive:'+data[t].title,src:wsrc(data[t].title),category:'General knowledge'})).filter(q=>q.decoys.length>=3);
}
const surveyTopics2=[
 ['Which meal would your group choose?', ['Pizza','Curry','Pasta','Fish and chips','Tacos','Noodles','Burgers','Sushi','Steak','Roast dinner']],
 ['Which day out would your group choose?', ['Theme park','Cinema','Beach','Football match','Museum','Hiking','Spa','Concert','Shopping','Zoo']],
 ['Which superpower would your group choose?', ['Flight','Invisibility','Teleportation','Time travel','Super strength','Mind reading','Talking to animals','Breathing underwater']],
 ['Which would your group rather win?', ['A holiday','A car','Cinema tickets for a year','Concert tickets','A new kitchen','A home gym','Free coffee for a year','Festival passes']],
 ['Which pet would your group choose?', ['Dog','Cat','Rabbit','Parrot','Hamster','Tortoise','Guinea pig','Goldfish']],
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
async function liveConnections2(n,ctx){
 const groups=shuffle(Object.entries(LIVE_CAT2).flatMap(([label,values])=>values.map(cat=>({label,cat})))).slice(0,Math.min(8,n+2));
 const result=await Promise.allSettled(groups.map(async g=>{
   const names=shuffle(await wikiList2(g.cat,35)).slice(0,4);if(names.length!==4)return null;
   const alternatives=shuffle(groups.filter(x=>x.label!==g.label)).map(x=>x.cat);
   if(alternatives.length<3)return null;
   return mc('Which category links these four Wikipedia articles?',g.cat,alternatives,{body:names.map(noBr).join(' • '),key:'liveconnection:'+g.cat+':'+names.map(plain).sort().join('|'),category:g.label,src:wsrc('Category:'+g.cat)})
 }));
 return result.flatMap(x=>x.status==='fulfilled'&&x.value?[x.value]:[]);
}
async function liveEliminator2(n,ctx){
 const qs=(await liveTrivia2(n*2,ctx)).filter(q=>q.type==='mc'&&q.opts?.length>=4),out=[];
 while(qs.length>=2&&out.length<n*2){
   const a=qs.shift(),b=qs.shift(),yes=[a.opts[a.c],b.opts[b.c]],no=shuffle([...a.opts.filter((_,i)=>i!==a.c),...b.opts.filter((_,i)=>i!==b.c)]).filter(x=>!yes.includes(x)).slice(0,4);
   const opts=shuffle([...new Set([...yes,...no])]);if(new Set(yes).size!==2||opts.length<5)continue;
   out.push({type:'multi',text:'Select both correct answers, one for each question.',body:a.text+' • '+b.text,opts,corrects:opts.map((x,i)=>yes.includes(x)?i:-1).filter(i=>i>=0),key:'liveeliminator:'+a.key+'|'+b.key,category:'General knowledge',src:a.src,note:'Correct: '+yes.join(' and ')+'.'})
 }return out;
}
