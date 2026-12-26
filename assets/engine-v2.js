/* Full Marks 2: additional rounds and shared game rules. */
const VERSION2='2.0.0', clone2=v=>JSON.parse(JSON.stringify(v));
const token2=(n=24)=>{const a=new Uint8Array(n);if(window.crypto&&crypto.getRandomValues)crypto.getRandomValues(a);else for(let i=0;i<n;i++)a[i]=rnd(256);return [...a].map(x=>x.toString(16).padStart(2,'0')).join('')};
const code2=()=>{const a=new Uint8Array(6);if(window.crypto&&crypto.getRandomValues)crypto.getRandomValues(a);else for(let i=0;i<6;i++)a[i]=rnd(256);return [...a].map(x=>LETTERS[x%LETTERS.length]).join('')};
const RECONNECT2=(()=>{let t=store.get('resume-token-v2','');if(!/^[a-f0-9]{48}$/.test(t)){t=token2();store.set('resume-token-v2',t)}return t})();
const day2=()=>new Date().toISOString().slice(0,10);
function seeded2(text){let h=2166136261;for(const c of text)h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h=(Math.imul(1664525,h)+1013904223)|0;return (h>>>0)/4294967296}}
function sh2(a,random=Math.random){a=[...a];for(let i=a.length-1;i;i--){let j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const bankQ2=(b,random=Math.random)=>{const opts=sh2(b.slice(3,7),random);return{type:'mc',category:b[0],difficulty:b[1],text:b[2],opts,c:opts.indexOf(b[3]),note:b[7],key:'bank:'+plain(b[2]),src:{name:'Full Marks question bank'}}};
function bankPick2(n,ctx={},cats=null,seed=null){
  const random=seed?seeded2(seed):Math.random;
  let a=BANK2.filter(b=>!cats||cats.includes(b[0]));
  const desired=ctx.difficulty==='easy'||ctx.family?1:ctx.difficulty==='medium'?2:ctx.difficulty==='hard'?3:ctx.difficulty==='expert'?4:0;
  const seenSet=new Set(ctx.used||[]);
  a=sh2(a,random).filter(b=>!seenSet.has('bank:'+plain(b[2]))&&!seenSet.has('txt:'+plain(b[2])));
  if(desired)a.sort((x,y)=>Math.abs(x[1]-desired)-Math.abs(y[1]-desired));
  if(!seed){const histories=new Set(seen);a.sort((x,y)=>Number(histories.has('bank:'+plain(x[2])))-Number(histories.has('bank:'+plain(y[2]))))}
  return a.slice(0,n).map(b=>bankQ2(b,random));
}
function daily2(n=10,day=day2()){
  const random=seeded2('Full Marks daily '+day),cats=sh2(CATEGORIES2,random);
  return cats.slice(0,n).map(c=>bankQ2(sh2(BANK2.filter(b=>b[0]===c),random)[0],random));
}
const round2=(t,i,b,g,min)=>({t,i,b,g,min});
const memoryItems2=['🍎','🍐','🍌','🍇','🍓','🥝','🍋','🍊','☕','📕','🧸','⌚','🔑','🎩','🎈','🧩','🧦','🖍️','🏀','🎸','🧭','🕶️','🪁','🪴'];
const memoryNames2=['Apple','Pear','Banana','Grapes','Strawberry','Kiwi','Lemon','Orange','Cup','Book','Teddy bear','Watch','Key','Hat','Balloon','Jigsaw','Sock','Crayon','Basketball','Guitar','Compass','Sunglasses','Kite','Plant'];
const memoryRound2=async n=>Array.from({length:n},(_,i)=>{const ids=shuffle(memoryItems2.map((_,x)=>x)).slice(0,9),pos=rnd(9),correct=memoryNames2[ids[pos]],missing=memoryNames2.filter((_,x)=>!ids.includes(x));const opts=shuffle([correct,...shuffle(missing).slice(0,3)]);return{type:'mc',memory:ids.map(x=>memoryItems2[x]),text:'Which object appeared in '+(['the top left','the top middle','the top right','the middle left','the centre','the middle right','the bottom left','the bottom middle','the bottom right'][pos])+'?',opts,c:opts.indexOf(correct),note:'The correct object was '+correct+'.',key:'mem:'+ids.join('-')+':'+pos,category:'Memory'}});
const custom2=()=>store.get('custom-v2',[]);
const BANKROUND2={
 connection:round2('The Connection','🔗','Find what links the four clues.',async n=>shuffle(CONNECTION2).slice(0,n).map(b=>mc('What connects these clues?',b[1],b.slice(2,5),{body:b[0].join('  •  '),note:b[5],key:'con:'+b[0].join(''),category:'Connections'}))),
 top10:round2('Top Ten','🔟','Enter as many of the ten answers as you can, separated by commas. Earn a bonus for answers only you found.',async n=>shuffle(TOP10_2).slice(0,n).map(b=>({type:'list',text:b[0],answers:b[1],note:b[2],key:'ten:'+b[0],category:'General knowledge'}))),
 memory:round2('Memory Test','🧠','Study nine objects for 15 seconds. Then answer a question without seeing the display.',memoryRound2),
 zoom:round2('Extreme Close-Up','🔍','A picture gradually zooms out. Identify it.',(n,c)=>pics(n,c,'zoom')),
 higher:round2('Higher or Lower','↕','Compare two things and choose the correct one.',async n=>shuffle(HIGH2.filter(b=>!b[4])).slice(0,n).map(b=>mc(b[0],b[1],[b[2]],{note:b[3],key:'hl:'+b[1],category:'General knowledge'}))),
 survey:round2('The People’s Choice','🗳','Predict the most popular answer in this room. Ties count for everyone who chose a top answer.',async n=>shuffle(SURVEY2).slice(0,n).map(b=>({type:'survey',text:b[0],opts:b[1],note:'The real vote in this room decides the result.',key:'sv:'+b[0],category:'Party'})),2),
 eliminator:round2('The Eliminator','⚡','Select every correct option. Any incorrect selection loses all points for that question.',async n=>shuffle(MULTI2).slice(0,n).map(b=>({type:'multi',text:b[0],opts:b[1],corrects:b[2],note:b[3],key:'el:'+b[0],category:'General knowledge'}))),
 custom:round2('Your questions','✍','Questions written by the quizmaster.',async(n,c)=>shuffle(c.custom||[]).slice(0,n)),
 daily:round2('Daily challenge','📅','Ten questions, the same for everyone on today’s UTC date.',async(n,c)=>daily2(10,c.day||day2())),
 finale:round2('The Final Wager','🏆','Wager 0%, 10% or 25% of your score before a single final question.',async(n,c)=>bankPick2(1,{...c,difficulty:'hard'})),
 practice:round2('Practice question','🎯','Try the controls. No points count for this question.',async()=>[mc('How many sides does a triangle have?','3',['4','5','6'],{note:'This question does not affect your score.',key:'practice-v2',category:'Practice'})]),
 curated:round2('General Knowledge','📚','A balanced round from the Full Marks question bank.',async(n,c)=>bankPick2(n,c,c.categories?.length?c.categories:null)),
 scotland:round2('Scotland','🏴','Questions about Scotland, from geography to history.',async(n,c)=>bankPick2(n,c,['Scotland'])),
 british:round2('British & Irish','🇬🇧','Questions about the UK and Ireland.',async(n,c)=>bankPick2(n,c,['UK & Ireland','Scotland']))
};
Object.assign(ROUNDS,BANKROUND2);
Object.assign(DEFAULTS,{gameMode:'classic',difficulty:'mixed',categories:[],counts:{},tactics:false,finale:false,practice:false,league:'',theme:'pub',vibration:false,locked:false,offlineBank:false});
const PUBLIC_ROUNDS2=Object.keys(ROUNDS).filter(r=>!['daily','practice','finale'].includes(r));
function questionValid2(q){
  if(!q||typeof q.text!=='string'||!q.type)return false;
  if(q.type==='mc')return Array.isArray(q.opts)&&q.opts.length>=2&&q.opts.length<=6&&q.opts.every(x=>typeof x==='string'&&x.trim())&&Number.isInteger(q.c)&&q.c>=0&&q.c<q.opts.length&&new Set(q.opts.map(plain)).size===q.opts.length;
  if(q.type==='num')return Number.isFinite(q.a)&&Number.isFinite(q.min)&&Number.isFinite(q.max)&&q.min<q.max;
  if(q.type==='order')return q.items?.length===4&&q.right?.length===4;
  if(q.type==='multi')return q.opts?.length>=3&&q.corrects?.length>0;
  if(q.type==='list')return q.answers?.length>0;
  if(q.type==='survey')return q.opts?.length>1;
  return ['pin','draw','bluff'].includes(q.type);
}
const roundCats2={music:['Music'],celeb:['Film & TV','Music'],movie:['Film & TV'],picture:['Geography','Science','Arts & Words'],reveal:['Geography','Science'],zoom:['Geography','Science'],world:['Geography','UK & Ireland','Scotland'],map:['Geography'],scotland:['Scotland'],british:['UK & Ireland','Scotland'],news:['History','General knowledge'],views:['General knowledge'],wiki:['General knowledge','Arts & Words','Science']};
const questionIdentity2=q=>q.type==='order'?'order:'+q.items.join('|'):q.type==='draw'?q.key:q.memory?'memory:'+q.memory.join('')+q.text:q.media?.emoji?'emoji:'+q.media.emoji:q.media?.shape?'shape:'+q.media.shape.d:q.key?.startsWith('hl:')?q.key:q.media?.img?'img:'+q.media.img.split('?')[0]:(q.type==='mc'&&q.src?.name?.startsWith('Wikipedia:')?'article:'+plain(q.src.name):'txt:'+plain(q.text+(q.body||'')));
async function backup2(type,n,ctx){
  if(n<=0)return [];
  const cat=roundCats2[type]||((ctx.categories||[]).length?ctx.categories:null);
  if(type==='closest')return fresh(FACTS,f=>'fa:'+f[0]).slice(0,n).map(f=>({type:'num',text:f[0],a:f[1],min:f[2],max:f[3],step:f[4],unit:f[5],scale:(f[3]-f[2])/9,key:'fa:'+f[0],category:'General knowledge'}));
  if(type==='map')return fresh(Object.keys(CAPITALS),c=>'mp:'+c).slice(0,n).map(c=>({type:'pin',text:'Where in the world is '+c+'?',lat:CAPITALS[c][0],lon:CAPITALS[c][1],place:c,key:'mp:'+c,category:'Geography'}));
  if(type==='order'){let copy=fresh(EVENTS.filter(e=>e[0]>=1800),e=>'or:'+e[1]);return Array.from({length:Math.min(n,Math.floor(copy.length/4))},()=>{const a=copy.splice(0,4);return{type:'order',text:'Put these in order, earliest first',items:a.map(e=>e[1]),years:a.map(e=>e[0]),right:a.map((_,i)=>i).sort((i,j)=>a[i][0]-a[j][0]),key:'or:'+a[0][1],category:'History'}})}
  if(type==='emoji')return genEmoji(n);
  if(type==='bluff'){return fresh(WORDS.filter(w=>!ctx.family||!WORDS_ADULT.has(w[0])),w=>'bl:'+w[0]).slice(0,n).map(w=>({type:'bluff',text:'What does “'+w[0]+'” mean?',ask:'Invent a believable meaning',truth:cap(w[1]),decoys:shuffle(WORDS.filter(x=>x[0]!==w[0]&&(!ctx.family||!WORDS_ADULT.has(x[0])))).slice(0,4).map(x=>cap(x[1])),key:'bl:'+w[0]}))}
  if(type==='draw')return genDraw(n,ctx);
  if(type==='world')return genWorld(n,ctx,true);
  return bankPick2(n,ctx,cat);
}
const oldGenTrivia2=genTrivia;
ROUNDS.trivia.g=async(n,c)=>{
  if(c.offlineBank)return bankPick2(n,c,c.categories?.length?c.categories:null);
  if(c.categories?.length){return bankPick2(n,c,c.categories)}
  let arr=[];try{const d=await getJSON('https://the-trivia-api.com/v2/questions?'+new URLSearchParams({limit:Math.min(50,n*4),difficulties:c.family||c.difficulty==='easy'?'easy':c.difficulty==='medium'?'medium':c.difficulty==='hard'||c.difficulty==='expert'?'hard':'easy,medium,hard',region:'GB'}),5500);arr=d.filter(q=>q.type==='text_choice'&&!q.isNiche&&q.incorrectAnswers.length>=3).map(q=>mc(q.question.text,q.correctAnswer,q.incorrectAnswers,{key:'ta:'+q.id,category:(q.category||'General knowledge').replaceAll('_',' '),note:q.explanation||'',src:{name:'The Trivia API',url:'https://the-trivia-api.com'}}))}catch(e){}
  if(arr.length<n)try{arr.push(...await oldGenTrivia2(n,c))}catch(e){}
  return fresh(arr,q=>q.key);
};
makeRound=async function(type,n,ctx){
  const R=ROUNDS[type];let title=type==='topic'&&ctx.topic?cap(ctx.topic):R.t,qs=[],warn='';
  const existing=new Set(ctx.used||[]),accept=q=>{
    if(!questionValid2(q))return false;
    const ident=questionIdentity2(q);
    if(type!=='daily'&&(existing.has(q.key)||existing.has(ident)))return false;
    if(ctx.family&&q.type==='mc'&&GRIM.test([q.text,q.body,...q.opts].join(' ')))return false;
    q.category=String(q.category||roundCats2[type]?.[0]||R.t).slice(0,60);if(['__proto__','constructor','prototype'].includes(q.category))q.category='General knowledge';
    if(!q.note&&q.type==='mc')q.note='Correct answer: '+q.opts[q.c]+'.';
    existing.add(q.key);existing.add(ident);qs.push(q);return true;
  };
  const localOnly=ctx.offlineBank&&['trivia','wiki','topic','picture','reveal','zoom','music','news','views','celeb','movie','closest','order','map','bluff','world'].includes(type);
  try{const raw=localOnly?[]:await Promise.race([R.g(n,ctx),wait(13000).then(()=>[])]);const candidates=Array.isArray(raw)?raw:[];const history=new Set(seen);if(type!=='daily')candidates.sort((a,b)=>Number(history.has(questionIdentity2(a)))-Number(history.has(questionIdentity2(b))));for(const q of candidates){if(qs.length>=n)break;accept(q)}}catch(e){console.warn('Round source unavailable',type,e)}
  if(qs.length<n&&!['draw','custom','practice','finale','daily','top10','survey','eliminator'].includes(type)){
    const missing=n-qs.length;
    try{for(const q of await backup2(type,missing*3,{...ctx,used:[...existing]})){if(qs.length>=n)break;accept(q)}}catch(e){}
    if(qs.length<n){for(const q of bankPick2(n*2,{...ctx,used:[...existing]})){if(qs.length>=n)break;accept(q)}}
    if(missing&&type!=='trivia')warn=(type==='news'?'Live news unavailable. Timeless knowledge questions included.':type==='music'?'Some audio clips are unavailable. Music knowledge questions included.':type==='topic'?'The live topic source could not supply enough questions. General knowledge backups are included.':'Some questions use the offline question bank.');
  }
  if(!qs.length&&!['custom','draw'].includes(type))for(const q of bankPick2(n,{...ctx,used:[...existing]}))accept(q);
  if(type!=='daily')qs.forEach(q=>{markSeen(q.key);markSeen(questionIdentity2(q))});
  return{type,title,blurb:R.b,icon:R.i,qs,warn,at:Date.now()};
};
const CARD2={double:['Double Down','Double positive points; lose up to 500 if wrong.'],fifty:['50/50','Remove up to two wrong multiple-choice options.'],second:['Second Chance','One retry after an incorrect multiple-choice answer.'],extra:['Extra Time','Add ten seconds to this question for everyone.'],bank:['Bank It','Protect your score from a wrong final wager.'],comeback:['Comeback','Earn 50% more points if you are trailing and get it right.']};
const baseHostRoutes2=Host.prototype.openRoutes;
Host.prototype.openRoutes=function(){if(this.G.settings.mode==='solo'){this.online=true;return}baseHostRoutes2.call(this)};
const baseHostEnd2=Host.prototype.end;
Host.prototype.end=function(){if(this.G.settings.mode==='solo'){clearInterval(this.timer);clearInterval(this.sweeper);clearTimeout(this.sv);try{sessionStorage.removeItem('fullmarks-game')}catch(e){};return}this.closed=true;baseHostEnd2.call(this)};
Host.prototype.ctx=function(){const g=this.G,s=g.settings;return{family:s.audience==='family',topic:(s.topic||'').trim(),eras:s.eras,players:this.active().map(p=>p.id),difficulty:s.difficulty,categories:s.categories,custom:s.custom||custom2(),used:[...(g.sessionUsed||[])],offlineBank:s.offlineBank||s.mode==='solo'&&s.gameMode==='daily',day:g.day}};
Host.prototype.start=function(){
  const g=this.G,s=g.settings;
  if(g.phase!=='lobby')return;
  g.gameId=token2(12);g.day=day2();g.sessionUsed=[];g.effects={};g.history=[];g.reports=[];g.locked=!!s.locked;
  g.topicByRound={};g.plan=s.rounds.filter(r=>ROUNDS[r]&&(r!=='topic'||(s.topic||'').trim())&&(r!=='custom'||(s.custom||custom2()).length));
  if(s.gameMode==='daily')g.plan=['daily'];
  if(s.gameMode==='specialist'){const nominations=[...new Set(Object.values(g.players).map(p=>p.subject).filter(Boolean))].slice(0,6);if(!nominations.length)nominations.push((s.topic||'Scotland').trim());g.plan=nominations.map(()=> 'topic').concat('curated');g.specialistTopics=nominations}else g.specialistTopics=[];

  if(s.practice&&s.gameMode!=='daily')g.plan.unshift('practice');
  if(s.finale&&s.gameMode!=='daily'&&s.gameMode!=='survival')g.plan.push('finale');
  if(g.specialistTopics.length)g.specialistTopics.forEach((t,i)=>g.topicByRound[i+(s.practice?1:0)]=t);
  g.locked=s.mode!=='solo';
  if(!g.plan.length)return toast('Choose at least one round with questions.');
  g.data={};this.pending={};g.ri=-1;g.drawings=[];g.notice='';g.previewed=false;
  for(const [i,p] of Object.values(g.players).entries()){p.score=0;p.joker=null;p.lives=3;if(!p.teamPref)p.team=i%2?'B':'A';else p.team=p.teamPref;p.cards=[];p.wager=0;p.stats={right:0,fooled:0,fast:0,n:0,attempted:0,categories:{}}}
  this.nextRound();
};
Host.prototype.prep=function(i){
  const g=this.G,t=g.plan[i],run=g.gameId;if(!t)return Promise.resolve();
  if(g.data[i])return Promise.resolve(g.data[i]);
  const n=t==='daily'?10:['practice','finale'].includes(t)?1:Math.max(1,Math.min(15,Number(g.settings.counts?.[t]||g.settings.per)||5));
  if(!this.pending[i])this.pending[i]=makeRound(t,n,{...this.ctx(),...(g.topicByRound?.[i]?{topic:g.topicByRound[i]}:{})}).then(r=>{if(this.G.gameId!==run)return r;delete this.pending[i];g.data[i]=r;g.sessionUsed=[...(g.sessionUsed||[]),...r.qs.flatMap(q=>[q.key,questionIdentity2(q)])];this.save();return r});
  return this.pending[i];
};
Host.prototype.nextRound=async function(){
  const g=this.G,s=g.settings;g.ri++;g.qi=-1;g.res=null;
  while(g.plan[g.ri]&&(ROUNDS[g.plan[g.ri]].min||0)>this.active().length)g.ri++;
  if(g.ri>=g.plan.length)return this.finish();
  const i=g.ri,t=g.plan[i],run=g.gameId;g.roundStart=Object.fromEntries(Object.values(g.players).map(p=>[p.id,p.score]));
  if((t==='music'&&g.data[i]&&Date.now()-g.data[i].at>360000)||t==='draw')delete g.data[i];
  if(!g.data[i]){this.enter('loading');await Promise.all([this.prep(i),wait(220)]);if(g.gameId!==run||g.ri!==i||g.phase!=='loading')return}
  if(!g.data[i]?.qs?.length){g.notice='Round skipped: no questions available.';return this.nextRound()}
  if(t==='finale')for(const p of Object.values(g.players))p.wager=0;
  this.enter('intro',s.auto?(t==='finale'?20:g.data[i].warn?14:10):0);
  if(g.plan[i+1]&&g.plan[i+1]!=='draw')this.prep(i+1);
};
const oldSecs2=Host.prototype.secs;
Host.prototype.secs=function(q){const g=this.G;if(g.settings.gameMode==='quickfire')return Math.max(8,Math.round((q.type==='mc'?12:oldSecs2.call(this,q)||30)*g.settings.pace));return ['list','multi','survey'].includes(q.type)?Math.round(({list:50,multi:28,survey:18}[q.type])*g.settings.pace):oldSecs2.call(this,q)};
Host.prototype.nextQ=function(){
  const g=this.G,r=this.round();g.qi++;g.ans={};g.res=null;g.opts=null;g.word='';g.strokes=[];g.guesses=[];g.hint=0;g.effects={};g.extraGranted=false;
  if(!r||g.qi>=r.qs.length){if(g.ri>=g.plan.length-1)return this.finish();return this.enter('board',g.settings.auto?12:0)}
  if(g.settings.gameMode==='survival'&&(!this.active().some(p=>p.lives>0)||(Object.keys(g.players).length>1&&this.active().filter(p=>p.lives>0).length<=1&&g.history?.length)))return this.finish();
  const q=this.q();
  if(q.type==='draw'){const p=g.players[q.drawer];if(!p||!p.on)return this.nextQ();return this.enter('pick',15)}
  if(q.memory)return this.enter('memory',15);
  this.enter('ask',this.secs(q));
};
const baseAdvance2=Host.prototype.advance;
Host.prototype.advance=function(){if(this.G.phase==='memory')return this.enter('ask',this.secs(this.q()));return baseAdvance2.call(this)};
const origJoin2=Host.prototype.join;
Host.prototype.join=function(id,m){
  const g=this.G;
  if(!g.players[id]&&(g.locked||g.phase!=='lobby')&&id!=='host'){this.send(id,{t:'denied',reason:'This room is locked or already playing.'});return}
  if(g.players[id]&&g.phase!=='lobby')m={...m,junior:g.players[id].junior};origJoin2.call(this,id,m);
  const p=g.players[id];if(!p)return;
  if(p.team===undefined)p.team=(Object.keys(g.players).length%2?'A':'B');p.lives=p.lives??3;p.cards=p.cards||[];p.wager=p.wager||0;
  p.avatar=String(m.avatar||p.avatar||'').slice(0,16);this.push();
};
Host.prototype.recv=function(c,m){
  if(!m||typeof m!=='object'||this.closed)return;
  const g=this.G;
  if(m.t==='hello'){
    const id=String(m.pid||'').slice(0,40),token=String(m.token||'');
    if(!/^[a-zA-Z0-9]+$/.test(id)||id==='host'||!(/^[a-f0-9]{48}$/.test(token)))return c.send({t:'denied',reason:'Please refresh to use Full Marks 2.'});
    const known=g.players[id];if(known&&known.token!==token)return c.send({t:'denied',reason:'This player identity belongs to another device.'});
    if(!known&&(g.locked||g.phase!=='lobby'||Object.keys(g.players).length>=24))return c.send({t:'denied',reason:'This room is locked, full, or already playing.'});
    const old=this.links[id];if(old&&old!==c)try{old.close()}catch(e){}
    c.pid=id;this.links[id]=c;c.seen=Date.now();this.join(id,m);if(g.players[id])g.players[id].token=token;this.save();return;
  }
  if(!c.pid||this.links[c.pid]!==c||!g.players[c.pid])return;
  c.seen=Date.now();if(m.t==='ping'){c.send({t:'pong'});const p=g.players[c.pid];if(!p.on){p.on=true;this.push()}else if(m.s!==this.vs)c.send({t:'v',v:this.view(c.pid)});return}
  this.msg(c.pid,m);
};
const oldHostMsg2=Host.prototype.msg;
Host.prototype.msg=function(id,m){
  const g=this.G,p=g.players[id],q=this.q();if(!p||!m)return;
  if(m.t==='subject'&&g.phase==='lobby'){p.subject=String(m.subject||'').trim().slice(0,50);return this.push()}
  if(m.t==='wager'&&g.phase==='intro'&&g.plan[g.ri]==='finale'&&[0,10,25].includes(+m.v)){p.wager=+m.v;return this.push()}
  if(m.t==='set'&&g.phase!=='lobby'){p.here=!!m.here;return this.push()}
  if(m.t==='joker'&&(g.settings.gameMode==='daily'||g.plan[g.ri]==='practice'||g.plan[g.ri]==='finale'))return;
  if(m.t==='card'){
    if(!g.settings.tactics||g.phase!=='ask'||g.paused||m.k!==g.k||g.ans[id]||g.plan[g.ri]==='practice'||g.settings.gameMode==='daily'||(g.settings.gameMode==='survival'&&p.lives<=0))return;
    const card=m.card;if(!CARD2[card]||p.cards?.includes(card)||(p.cards||[]).length>=3||g.effects[id])return;
    if(['fifty','second'].includes(card)&&(q.type!=='mc'||q.opts.length<3))return;
    if(card==='bank'&&g.plan[g.ri]!=='finale')return;
    if(card==='comeback'&&p.score>=Math.max(...Object.values(g.players).map(x=>x.score)))return;
    if(card==='extra'&&g.extraGranted)return;
    const ef={card};g.effects[id]=ef;(p.cards|| (p.cards=[])).push(card);
    if(card==='fifty')ef.hide=shuffle(q.opts.map((_,i)=>i).filter(i=>i!==q.c)).slice(0,Math.min(2,q.opts.length-2));
    if(card==='extra'){g.extraGranted=true;g.deadline+=10000;g.dur+=10000}
    return this.push();
  }
  if(m.t==='report'&&g.phase==='reveal'&&m.k===g.k){const a=g.reports||(g.reports=[]);if(!a.some(x=>x.key===q.key&&x.player===id))a.push({key:q.key,question:q.text,player:id,name:p.name,reason:String(m.reason||'Ambiguous or incorrect').slice(0,140)});this.save();return this.send(id,{t:'toast',m:'Question flagged for the quizmaster.'})}
  if((m.t==='ans'||m.t==='guess'||m.t==='st')&&g.settings.gameMode==='survival'&&p.lives<=0)return;
  if(m.t==='ans'&&['ask','vote'].includes(g.phase)){
    if(m.k!==g.k||g.paused||g.ans[id]||Date.now()>g.deadline+150)return;
    let v=m.v,ef=g.effects?.[id];
    if(q.type==='mc'&&g.phase==='ask'){
      v=+v;if(!Number.isInteger(v)||v<0||v>=q.opts.length)return;
      if(ef?.hide?.includes(v)||ef?.retry===v)return;
      if(ef?.card==='second'&&v!==q.c&&ef.retry===undefined){ef.retry=v;this.send(id,{t:'toast',m:'Second Chance! Choose another answer.'});return this.push()}
    }
    if(g.phase==='vote'&&!Number.isInteger(+v))return;
    if(q.type==='order'&&(!Array.isArray(v)||v.length!==4||v.some(x=>!Number.isInteger(+x)||+x<0||+x>3)))return;
    if(q.type==='num'&&(!Number.isFinite(+v)||+v<q.min||+v>q.max))return;
    if(q.type==='list'||q.type==='multi'||q.type==='survey'){
      if(q.type==='list'){if(typeof v!=='string'||!v.trim())return;v=v.slice(0,350)}
      else if(q.type==='multi'){if(!Array.isArray(v)||!v.length||v.length>q.opts.length||new Set(v).size!==v.length||v.some(x=>!Number.isInteger(x)||x<0||x>=q.opts.length))return}
      else {v=+v;if(!Number.isInteger(v)||v<0||v>=q.opts.length)return}
      g.ans[id]={v,at:this.at()};this.push();this.done();return;
    }
  }
  oldHostMsg2.call(this,id,m);
};
Host.prototype.done=function(){const g=this.G;if(!['ask','vote'].includes(g.phase)||g.paused)return;const q=this.q(),need=this.active().filter(p=>!(q.type==='draw'&&p.id===q.drawer)&&(g.settings.gameMode!=='survival'||p.lives>0));if(need.length&&need.every(p=>g.ans[p.id])&&g.deadline-Date.now()>900)g.deadline=Date.now()+700};
Host.prototype.reveal=function(){
  const g=this.G,q=this.q(),R={},A=g.ans,pl=Object.values(g.players),s=g.settings,typ=q.type;
  const sp=(at,p)=>s.speed?(p.junior?800:Math.round(600+400*(1-at))):1000;
  for(const p of pl){const a=A[p.id];if(!a)continue;const r=R[p.id]={v:a.v,ok:false,pts:0};
    if(typ==='mc'){r.ok=a.v===q.c;r.pts=r.ok?sp(a.at,p):0}
    if(typ==='num'||typ==='pin'){r.e=typ==='num'?Math.abs(a.v-q.a):miles([a.v.lat,a.v.lon],[q.lat,q.lon]);const sc=(typ==='num'?q.scale:1100)*(p.junior?2:1);r.pts=Math.round(800*Math.exp(-r.e/(sc||1)));r.exact=typ==='num'&&r.e<1e-9}
    if(typ==='order'){r.n=a.v.filter((x,i)=>q.years[x]===q.years[q.right[i]]).length;r.ok=r.n===4;r.pts=r.n*200+(r.ok?200:0)}
    if(typ==='draw'){r.ok=true;r.pts=Math.round(500+500*(1-a.at))}
    if(typ==='bluff'){const o=g.opts?.[a.v];r.ok=!!o?.truth;r.pts=r.ok?1000:0}
    if(typ==='multi'){const correct=new Set(q.corrects);r.n=a.v.filter(x=>correct.has(x)).length;r.wrong=a.v.some(x=>!correct.has(x));r.ok=!r.wrong&&r.n===correct.size;r.pts=r.wrong?0:Math.round(1000*r.n/correct.size)}
    if(typ==='list'){const guess=String(a.v).split(/[,;\n]+/).map(plain).filter(Boolean);r.matches=q.answers.filter(x=>x.split('|').some(y=>guess.includes(plain(y)))).map(x=>x.split('|')[0]);r.n=r.matches.length;r.ok=r.n===q.answers.length;r.pts=Math.round(1000*r.n/q.answers.length)}
  }
  if(typ==='num'||typ==='pin'){const best=Math.min(...Object.values(R).map(r=>r.e));for(const r of Object.values(R)){r.best=r.e===best;r.ok=r.best;if(r.best)r.pts+=200}}
  if(typ==='draw'){const n=pl.filter(p=>p.on&&p.id!==q.drawer).length||1,got=Object.keys(R).length;R[q.drawer]={drew:true,ok:got>0,pts:Math.min(800,Math.round(800*got/n))};if(g.strokes.length)g.drawings.push({w:g.word,by:g.players[q.drawer]?.name||'',s:g.strokes})}
  if(typ==='bluff'){for(const id in A){const o=g.opts?.[A[id].v];for(const by of o?.by||[]){if(by===id)continue;const r=R[by]||(R[by]={pts:0,ok:false});r.fool=(r.fool||0)+1;r.pts+=Math.round(600/Math.max(1,pl.filter(p=>p.on).length-1)/(o.by.length||1))}}}
  if(typ==='survey'){const counts=q.opts.map((_,i)=>Object.values(A).filter(a=>a.v===i).length),max=Math.max(0,...counts);q.counts=counts;q.winners=counts.flatMap((c,i)=>c===max&&max>0?[i]:[]);for(const r of Object.values(R)){r.ok=q.winners.includes(r.v);r.pts=r.ok?1000:0}}
  if(typ==='list'&&pl.length>1){const hits={};for(const r of Object.values(R))for(const a of r.matches||[])hits[a]=(hits[a]||0)+1;for(const r of Object.values(R)){r.rare=(r.matches||[]).filter(a=>hits[a]===1).length;r.pts+=Math.min(150,25*r.rare)}}
  const practice=g.plan[g.ri]==='practice',finale=g.plan[g.ri]==='finale',eligible=pl.filter(p=>p.on&&(s.gameMode!=='survival'||p.lives>0));g.lastScores=Object.fromEntries(pl.map(p=>[p.id,p.score]));
  for(const p of pl){
    let r=R[p.id],e=g.effects?.[p.id];if(!r&&(eligible.includes(p)&&(s.gameMode==='survival'||finale)))r=R[p.id]={pts:0,ok:false};
    if(!r)continue;let original=r.pts;
    if(p.joker===g.ri&&!practice&&!finale){r.pts*=2;r.x2=true}
    if(e?.card==='double'){r.pts=r.ok?r.pts*2:r.pts-500;r.card='Double Down'}
    if(e?.card==='comeback'&&r.ok){r.pts=Math.round(r.pts*1.5);r.card='Comeback'}
    if(finale){const bet=Math.round(p.score*(p.wager||0)/100);r.pts+=r.ok?bet:e?.card==='bank'?0:-bet;r.bet=bet}
    if(practice){r.pts=0}else{r.pts=Math.max(-p.score,Math.round(r.pts));p.score+=r.pts;
      if(s.gameMode==='survival'&&eligible.includes(p)&&!r.ok)p.lives=Math.max(0,p.lives-1);
      const st=p.stats||(p.stats={right:0,fooled:0,fast:0,n:0});st.categories=st.categories||{};
      if(eligible.includes(p)||A[p.id]){st.attempted=(st.attempted||0)+1;const c=q.category||this.round()?.title||'General knowledge',ct=st.categories[c]||(st.categories[c]={n:0,right:0});ct.n++;if(r.ok){ct.right++;st.right++}}
      if(r.fool)st.fooled+=r.fool;if(A[p.id]&&typ==='mc'){st.fast+=A[p.id].at;st.n++}
    }
    r.original=original;
  }
  g.res=R;g.history=(g.history||[]).concat({key:q.key,text:q.text,category:q.category,round:g.ri,results:clone2(R)}).slice(-150);
  this.enter('reveal',s.auto?(typ==='bluff'||typ==='order'||typ==='list'?13:9):0);
};
const oldView2=Host.prototype.view;
Host.prototype.view=function(id){
  const g=this.G,p=g.players[id],q=this.q(),v=oldView2.call(this,id);
  if(id!=='host'&&id!=='screen')delete v.pre;v.gameId=g.gameId;if(g.phase==='loading'&&g.topicByRound?.[g.ri])v.title=g.topicByRound[g.ri];v.day=g.day;v.gameMode=g.settings.gameMode;v.tactics=!!g.settings.tactics;v.roomLocked=!!g.locked;v.league=g.settings.league||'';
  v.players.forEach(x=>{const z=g.players[x.id];x.lives=z.lives??3;x.team=z.team||'A';x.avatar=z.avatar||'';x.subject=g.phase==='lobby'?z.subject:undefined;x.stats=g.phase==='final'?z.stats:undefined});
  if(p){const ef=g.effects?.[id];v.cards=p.cards||[];v.card=ef?.card;v.retry=ef?.retry;v.hiddenChoices=ef?.hide||[];v.wager=p.wager||0;v.eliminated=g.settings.gameMode==='survival'&&p.lives<=0}
  if(g.phase==='intro'&&g.plan[g.ri]==='finale')v.wagerRound=true;
  if(g.phase==='memory'){v.q={type:'memory',memory:q.memory};delete v.pre}
  if(v.q){v.q.category=q.category;v.q.memory=g.phase==='reveal'||g.phase==='memory'?q.memory:undefined;if(g.phase==='reveal'){v.q.answers=q.answers;v.q.corrects=q.corrects;v.q.counts=q.counts;v.q.winners=q.winners;v.q.key=q.key}}
  if(g.phase==='final'){v.history=(g.history||[]).map(x=>({text:x.text,category:x.category,result:x.results[id]}));v.reportCount=(g.reports||[]).length}
  return v;
};
const oldFinish2=Host.prototype.finish;
Host.prototype.finish=function(){if(this.G.phase==='final')return;oldFinish2.call(this);saveLeague2(this.G)};
const oldLobby2=Host.prototype.lobby;
Host.prototype.lobby=function(){this.G.locked=false;this.G.settings.locked=false;oldLobby2.call(this)};


