/* Full Marks 3: fresh source-driven challenges. No factual banks. */
const srcWD3={name:'Wikidata',url:'https://www.wikidata.org/'};
async function films3(){
 const sets=await Promise.allSettled(shuffle(HOLLYWOOD_STUDIOS2).slice(0,4).map(x=>wikiList2(x,45)));
 const titles=[...new Set([...shuffle(POOLS.film.t).slice(0,50),...sets.flatMap(x=>x.status==='fulfilled'?shuffle(x.value).slice(0,20):[])])];
 const data=await hollywoodPages2(titles),seen3=new Set(),reads=p=>Object.values(p.pageviews||{}).reduce((x,y)=>x+(Number(y)||0),0);
 return titles.filter(t=>{const p=data[t];if(!hollywoodEvidence2(p)||seen3.has(p.title))return false;seen3.add(p.title);return true}).map(t=>({t,p:data[t]})).sort((a,b)=>reads(b.p)-reads(a.p));
}
async function badMovies3(n,c){
 const films=fresh((await films3()).slice(0,45),x=>'pitch3:'+x.p.title),out=[];
 for(const {t,p} of films){
  if(c.family&&FAMILY_SKIP.has(t))continue;
  const line=sentences(p.extract||'').find(s=>/\b(?:follows|centres|centers|revolves around|tells the story of|focuses on|plot involves)\b/i.test(s)&&s.length<300&&softOK(s));
  const clue3=line?redact(line,t).replace(/^The film follows/i,'For reasons that become clear later, we follow').replace(/^The story follows/i,'So we follow'):clue(p,t,true);
  if(!clue3||clue3.length<35||plain(clue3).includes(plain(noBr(t))))continue;
  const wrong=shuffle(films.filter(x=>x.t!==t).map(x=>noBr(x.t)));if(new Set(wrong).size<3)continue;
  out.push(mc('Which Hollywood film got this terrible pitch?',noBr(t),wrong,{body:pick(['Picture this: ','A producer walks into a meeting and says: ','Someone got paid to pitch this: '])+clue3,key:'pitch3:'+p.title,category:'Hollywood films',src:wsrc(p.title),note:'Based on the film’s Wikipedia synopsis.'}));
 }return out;
}
async function entities3(ids,props='claims|labels'){
 const results=await Promise.allSettled(Array.from({length:Math.ceil(ids.length/35)},(_,i)=>getJSON('https://www.wikidata.org/w/api.php?'+new URLSearchParams({action:'wbgetentities',ids:ids.slice(i*35,i*35+35).join('|'),props,languages:'en',format:'json',origin:'*'}),8500)));
 return Object.assign({},...results.filter(x=>x.status==='fulfilled').map(x=>x.value.entities||{}));
}
async function linkFilms3(n,c){
 const films=(await films3()).filter(x=>!c.family||!FAMILY_SKIP.has(x.t)).slice(0,45),pages=await wiki(films.map(x=>x.t),['pageprops']);
 const ids=films.map(x=>pages[x.t]?.pageprops?.wikibase_item).filter(x=>/^Q\d+$/.test(x||'')),entities=await entities3([...new Set(ids)]);
 const casts=films.map(x=>({...x,id:pages[x.t]?.pageprops?.wikibase_item,cast:(entities[pages[x.t]?.pageprops?.wikibase_item]?.claims?.P161||[]).map(y=>y.mainsnak?.datavalue?.value?.id).filter(Boolean).slice(0,6)}));
 const groups=new Map();for(const x of casts)for(const id of x.cast){if(!groups.has(id))groups.set(id,[]);groups.get(id).push(x)}
 const links=shuffle([...groups]).filter(([,a])=>a.length>=2).slice(0,Math.max(20,n*3));
 const names=await entities3([...new Set([...links.map(([id])=>id),...shuffle([...groups.keys()]).slice(0,65)])],'labels');
 const label=id=>names[id]?.labels?.en?.value;
 return links.flatMap(([id,a])=>{const pair=shuffle(a).slice(0,Math.min(3,a.length)),right=label(id),wrong=Object.keys(names).filter(k=>k!==id&&!pair.every(f=>f.cast.includes(k))).map(label).filter(Boolean);if(!right||new Set(wrong).size<3)return[];return[mc('Which actor links these Hollywood films?',right,wrong,{body:pair.map(f=>noBr(f.t)).join(' • '),key:'link3:'+id+':'+pair.map(f=>f.id).sort().join('-'),category:'Hollywood films',src:{name:'Wikidata: film cast credits',url:'https://www.wikidata.org/wiki/'+pair[0].id},note:'Cast connection based on live Wikidata credits.'})]});
}
async function yearRound3(n,c){
 const days=Array.from({length:7},()=>[1+rnd(12),1+rnd(28)]),rr=await Promise.allSettled(days.map(([m,d])=>getJSON('https://en.wikipedia.org/api/rest_v1/feed/onthisday/events/'+pad(m)+'/'+pad(d),9500)));
 const groups={};for(const e of rr.flatMap(r=>r.status==='fulfilled'?r.value.events||[]:[])){if(e.year<1900||e.year>NOW||!e.text||e.text.length>180||e.text.length<28||!softOK(e.text)||GRIM.test(e.text)||/\b\d{4}\b/.test(e.text))continue;const list=groups[e.year]|| (groups[e.year]=[]);if(!list.includes(e.text))list.push(e.text)}
 return shuffle(Object.entries(groups)).filter(([,x])=>x.length>=2).map(([y,x])=>{const top=shuffle(x).slice(0,3),year=+y,opts=yearOpts(year);return{type:'mc',text:'What was the year?',body:top.join(' • '),opts:opts.map(String),c:opts.indexOf(year),src:{name:'Wikipedia On This Day',url:'https://en.wikipedia.org/wiki/Wikipedia:On_this_day/Today'},key:'year3:'+y+':'+top.map(plain).sort().join('|'),category:'History'}});
}
async function landmarkCosts3(n,c){
 const titles=shuffle(POOLS.landmark.t).slice(0,55),data=await wiki(titles,['pageprops']),pairs=titles.map(t=>[t,data[t]?.pageprops?.wikibase_item]).filter(([,id])=>/^Q\d+$/.test(id||''));
 const ents=await entities3([...new Set(pairs.map(x=>x[1]))]),out=[];
 for(const [t,id] of pairs){const val=(ents[id]?.claims?.P2130||[]).find(x=>x.rank!=='deprecated'&&x.mainsnak?.datavalue?.value?.amount)?.mainsnak?.datavalue?.value;if(!val)continue;const amount=Number(val.amount),currency=({'Q4917':'USD','Q25224':'GBP','Q4916':'EUR'})[String(val.unit).split('/').pop()];if(!currency||!Number.isFinite(amount)||amount<1000||amount>1e13)continue;
  const factor=amount>=1e9?1e9:amount>=1e6?1e6:1000,unit=currency+' '+(factor===1e9?'billion':factor===1e6?'million':'thousand'),a=amount/factor,step=10**Math.floor(Math.log10(a))/10,max=pick([2,5,10,20,50].map(x=>x*10**Math.floor(Math.log10(a))).filter(x=>x>a*1.4));
  out.push({type:'num',text:'Estimate the recorded cost of '+noBr(t)+'.',body:'Use '+unit+' (historical amount, not adjusted for inflation).',a,min:0,max,step,scale:a/3,unit:' '+unit,key:'cost3:'+id,category:'Money',src:{name:'Wikidata: cost record',url:'https://www.wikidata.org/wiki/'+id},note:'Recorded amount: '+currency+' '+amount.toLocaleString('en-GB')+'. Estimates depend on the source’s definition of cost.'});
 }return out;
}
const sounds3=['Rain on a window','Knocking on a door','Computer keyboard','Footsteps','Wind gust','Water dripping','Fire crackling','Radio static','Hand claps','A ticking clock','A door creaking','A running shower'];
function soundRound3(n){return shuffle(sounds3.map((name,kind)=>{const seed=rnd(2147483647);return mc('Identify the sound effect',name,shuffle(sounds3.filter(x=>x!==name)),{media:{sound3:{kind,seed}},key:'sound3:'+kind+':'+seed,src:{name:'Full Marks: generated sound effect'},category:'Sound Detective'})})).slice(0,n)}
const seasons3={auto:'Automatic (by date)',christmas:'Christmas',halloween:'Halloween',hogmanay:'Hogmanay',burns:'Burns Night'};
function seasonName3(k){if(k==='auto'||!seasons3[k]){const d=new Date(),m=d.getMonth()+1;k=m===10?'halloween':m===12&&d.getDate()<29?'christmas':m===1&&d.getDate()>=15&&d.getDate()<=31?'burns':'hogmanay'}return seasons3[k]}

